import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE III · УРОК 4 (Дорога в Россию 3, сертификационный B2 / ТРКИ-2)
//  PDF: «Дорога в Россию 3» (первый уровень - II), Урок 4 (págs. 92–121).
//  Тема: «Система образования, учёба, наука, работа (продолжение)».
//  Речевые образцы (verbatim del libro):
//    «М.В. Ломоносов писал, что в университете тот студент лучше и умнее,
//     который больше научился.
//     Московский университет считается старейшим российским университетом.
//     Уже много лет Татьянин день — это самый любимый праздник студентов.
//     Чем больше иностранных языков знает человек, тем легче и быстрее он
//     изучает каждый следующий иностранный язык.»
//  Грамматический материал del урока (verbatim del índice del libro):
//    Имя прилагательное:
//      I.  Степени сравнения прилагательных и наречий.
//      II. Полная и краткая форма прилагательных.
//    Выражение определительных отношений в простом и сложном
//    предложениях.
//  Тексты del урока: «О языке», «Конкурс», «Татьянин день» (история +
//    медовуха), песня «Татьянин день» (Ю. Саульский), «2005 год — 250 лет
//    МГУ» (биография Ломоносова, Демидовы, Шувалов), А.С. Пушкин
//    («Евгений Онегин», epígrafe), Читаем газеты и журналы.
//  Es la CUARTA lección del Libro 3: tras el sistema de los ПРИЧАСТИЯ
//  (уроки 2-3), el libro vuelve al ИМЯ ПРИЛАГААТЕЛЬНО para completar dos
//  fronteras que el B1 dejó abiertas: las СТЕПЕНИ СРАВНЕНИЯ (comparativo
//  y superlativo, simples y compuestos, con sus mutaciones consonánticas
//  e irregulares) y la oposición ПОЛНАЯ / КРАТКАЯ форма (la краткая es
//  predicado, como la краткая форма participial del урок 3, pero aquí
//  aplicada al adjetivo léxico: «город красив», «девушка красива»). El
//  tercer bloque cierra la sintaxis determinativa: TODAS las vías de
//  expresar «какой?» en простое предложение (Таблица 3: adjetivos,
//  pronombres, numerales, причастия, sustantivo en Р.(2)/Д.(3)/Т.(5)/П.(6),
//  preposiciones из/с/без/для+Р.(2), по+Д.(3), с+Т.(5), в/на/о+П.(6),
//  sustantivo+infinitivo) y su expansión al СЛОЖНОЕ предложение con
//  relativas: «который» con preposición (на который, в который, с которого,
//  из которой) y sus sinónimos adverbiales где=в котором, куда=в который,
//  откуда=из которого, когда=в которое. Es el урок más sintético del
//  libro: tres bloques que cierran la morfología adjetival y abren la
//  sintaxis de la subordinación relativa plena.
// ============================================================

export const B3L4_MODULE: DorogaModule = {
  id: "b3-l4",
  book: 3,
  lesson: 4,
  fase: "III",
  urokTitleRu:
    "В университете тот студент лучше и умнее, который больше научился. МГУ считается старейшим российским университетом. Чем больше языков знает человек, тем легче изучает следующий.",
  urokTitleEs:
    "En la universidad, el estudiante mejor y más listo es el que más ha aprendido. La Universidad Estatal de Moscú es considerada la universidad rusa más antigua. Cuantos más idiomas conoce una persona, más fácil le resulta aprender el siguiente.",
  skill: {
    es: "Dominar las СТЕПЕНИ СРАВНЕНИЯ (tres grados del adjetivo y del adverbio). Сравнительная степень (comparativo): simple con sufijos -ее/-ей (важный→важнее, новый→новее) y -е con MUTACIÓN consonántica tras ж/ш/щ/ч (богатый→богаче, лёгкий→легче, близкий→ближе, дорогой→дороже, тонкий→тоньше); IRREGULARES: хороший→лучше, плохой→хуже, маленький→меньше, большой→больше; compuesta con более/менее + adj/adv (более важный, менее интересно) — para adjetivos largos sin mutación. Превосходная степень (superlativo): simple con -ейший (важнейший) y -айший tras ж/ш/щ/ч (богатейший, величайший, строжайший); compuesta con самый + adj (самый важный) y наиболее/наименее; irregulares наилучший, наихудший, наименьший, наибольший.\nUsar el comparativo en dos esquemas: «что?(1) + сравн. + чем + что?(1)» (Ночь длиннее, чем день) ≡ «что?(1) + сравн. + чего?(2)» (Ночь длиннее дня — el segundo término en GENITIVO Р.(2)). La construcción correlativa «Чем..., тем...» en сложное предложение: «Чем больше занимаешься спортом, тем лучше себя чувствуешь».\nDistinguir ПОЛНАЯ forma (atributo, declinada: красивый город) de КРАТКАЯ forma (predicado, solo nominativo, género+número sin caso: Город красив / был красив / будет красив, каков?; Девушка красива, какова?; Озеро красиво, каково?; Цветы красивы, каковы?). La краткая rige complementos en casos fijos: богат/беден чем?(5), известен кому?(3)/чем?(5), доволен кем?/чем?(5), равен чему?(3), нужен/должен кому?(3).\nConstruir TODAS las vías de expresar «какой?» en простое предложение (Таблица 3: adjetivos, местоимения, порядковые числительные, причастия, sustantivo en Р.(2)/Д.(3)/Т.(5)/П.(6), из/с/без/для+Р.(2), по+Д.(3), с+Т.(5), в/на/о+П.(6), sustantivo+infinitivo). Expandir al СЛОЖНОЕ предложение con relativas: «который» concordado en género+número con el antecedente pero declinado por su función en la subordinada, con preposición si la rige (на который поступают, в котором учатся, с которого открывается вид, из которой переходят). Sustituir «который + prep.» por los adverbios relativos: где=в котором, куда=в который, откуда=из которого, когда=в которое. Transformar bidireccionalmente: «факультет, на который поступают» = «факультет, куда поступают»; «лаборатории, в которых проводят эксперименты» = «лаборатории, где проводят эксперименты».",
    en: "Master the three DEGREES of the adjective and adverb. Comparative: simple suffixes -ее/-ей (важнее) and -е with consonant mutation after ж/ш/щ/ч (богаче, легче, ближе, дороже, тоньше); IRREGULAR: хороший→лучше, плохой→хуже, маленький→меньше, большой→больше; compound более/менее + adj. Superlative: simple -ейший/-айший (важнейший, богатейший); compound самый + adj; irregular наилучший, наихудший.\nTwo comparative schemas: «что?(1) + сравн. + чем + что?(1)» (Ночь длиннее, чем день) ≡ «что?(1) + сравн. + чего?(2)» (Ночь длиннее дня — genitive). Correlative «Чем..., тем...»: «Чем больше занимаешься, тем лучше себя чувствуешь».\nDistinguish FULL form (attribute, declined: красивый город) from SHORT form (predicate, nominative only: Город красив / был красив). Short form governs fixed cases: богат чем?(5), известен кому?(3)/чем?(5), доволен чем?(5), равен чему?(3).\nBuild all ways to express «какой?» in a simple sentence (Table 3: adjectives, pronouns, numerals, participles, noun in Р.(2)/Д.(3)/Т.(5)/П.(6), prepositions, noun+infinitive). Expand to complex sentence with relative clauses: «который» (agreed in gender+number, declined by role, with preposition if governed). Substitute «который + prep.» with adverbial relatives: где=в котором, куда=в который, откуда=из которого, когда=в которое.",
  },
  requires: ["b3-l3"], // tras las страдательные причастия + краткая форма del Урок 3.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 4.1 Степени сравнения: tres grados + сравнительная simple (-ее/-е + mutaciones) ----
    {
      id: "b3l4-comparative-simple",
      title: {
        es: "Степени сравнения: tres grados + сравнительная simple (-ее/-е con mutaciones)",
        en: "Degrees of comparison: three grades + simple comparative (-ее/-е with mutations)",
      },
      ruleStructured: {
        lead: {
          es: "El adjetivo y el adverbio rusos tienen TRES степени сравнения (grados): положительная (positivo: «важный», «важно»), сравнительная (comparativo: «важнее», «более важный») y превосходная (superlativo: «важнейший», «самый важный»). La сравнительная SIMPLE se forma con sufijos: -ее/-ей (tras vocal o сонорные: важный→важнее, новый→новее, интересный→интереснее) y -е con MUTACIÓN consonántica cuando el adjetivo termina en -гий/-кий/-хий/-жий/-ший/-щий/-чий o en consonante + к/г/х (богатый→богаче, лёгкий→легче, близкий→ближе, дорогой→дороже, тонкий→тоньше). La mutación sigue el esquema de las conjugaciones II: к→ч, г→ж, х→ш, ст→щ, дк→ж, тк→ч, ск→щ.",
          en: "Russian adjectives and adverbs have THREE degrees: positive (важный), comparative (важнее, более важный), superlative (важнейший, самый важный). The SIMPLE comparative is formed with suffixes -ее/-ей (важный→важнее, новый→новее) and -е with consonant mutation after к/г/х/ст (богатый→богаче, лёгкий→легче, близкий→ближе, дорогой→дороже, тонкий→тоньше). Mutation: к→ч, г→ж, х→ш, ст→щ.",
        },
        points: [
          { tag: { es: "tres grados", en: "three degrees" }, text: { es: "Положительная (важный, важно) · Сравнительная (важнее, более важный) · Превосходная (важнейший, самый важный). El comparativo simple es el MISMO para adjetivo y adverbio: «быстрее» = «más rápido» (adj.) o «más rápidamente» (adv.).", en: "Positive · Comparative · Superlative. The simple comparative is the SAME for adjective and adverb: «быстрее» = faster." } },
          { tag: { es: "-ее/-ей (sin mutación)", en: "-ее/-ей (no mutation)" }, text: { es: "Tras vocal, сонорные (н, м, р, л, й) o -жий/-ший/-щий/-щий ya palatalizadas: важный→важнее, новый→новее, длинный→длиннее, интересный→интереснее, современный→современнее. -ей es variante coloquial: важней ≈ важнее.", en: "After vowel, sonorants, or already palatal: важный→важнее, новый→новее, интересный→интереснее. -ей is a colloquial variant." } },
          { tag: { es: "-е + mutación", en: "-е + mutation" }, text: { es: "Cuando el adjetivo tiene raíz en -кий/-гий/-хий o consonante + к/г/х/ст: к→ч (лёгкий→легче, яркий→ярче, короткий→короче), г→ж (дорогой→дороже), х→ш (тихий→тише), ст→щ (простой→проще, частый→чаще, толстый→толще), дк→ж (редкий→реже), зк→ж (близкий→ближе).", en: "When the root has к/г/х/ст: к→ч (лёгкий→легче, короткий→короче), г→ж (дорогой→дороже), ст→щ (простой→проще, частый→чаще), дк→ж (редкий→реже), зк→ж (близкий→ближе)." } },
          { tag: { es: "irregulares", en: "irregulars" }, text: { es: "хороший→лучше (adj. y adv. хорошо→лучше), плохой→хуже (плохо→хуже), маленький→меньше (мало→меньше), большой→больше (много→больше). El superlativo de estos se forma con наи-: наилучший, наихудший, наименьший, наибольший.", en: "хороший→лучше, плохой→хуже, маленький→меньше, большой→больше. Their superlatives with наи-: наилучший, наихудший." } },
          { tag: { es: "adj. = adv.", en: "adj. = adv." }, text: { es: "La сравнительная simple es UNA para ambos: «программа лучше» (adj., cómo es) y «работает лучше» (adv., cómo funciona). La книга ilustra el paralelo: «Эта программа лучше» (какая?) / «Она работает лучше» (как?).", en: "The simple comparative is ONE for both: «программа лучше» (adj.) and «работает лучше» (adv.)." } },
        ],
      },
      rule: {
        es: "Las степени сравнения comparan al adjetivo o al adverbio con un punto de referencia. El ruso distingue TRES grados: положительная (el positivo base: «важный, важно»), сравнительная (comparativo: «важнее, более важный») y превосходная (superlativo: «важнейший, самый важный»). La сравнительная SIMPLE se construye añadiendo sufijos al radical del adjetivo: el sufijo productivo es -ее (con su variante coloquial -ей): «важный → важнее», «новый → новее», «интересный → интереснее», «современный → современнее», «красивый → красивее», «эффективный → эффективнее». Pero cuando el adjetivo tiene un radical terminado en consonante velar (к, г, х) o en grupo consonántico con -ст-, el sufijo es -е y la consonante final MUTA siguiendo el esquema de las conjugaciones II: к → ч («лёгкий → легче», «яркий → ярче», «короткий → короче», «глубокий → глубже»), г → ж («дорогой → дороже», «строгий → строже»), х → ш («тихий → тише», «сухой → суше»), ст → щ («простой → проще», «частый → чаще», «толстый → толще», «чистый → чище»), дк → ж («редкий → реже»), зк → ж («близкий → ближе»), тк → ч («короткий → короче»). La Таблица 1 del libro fija estos pares: «тонкий → тоньше» frente a «толстый → толще»; «редкий → реже» frente a «частый → чаще»; «дорогой → дороже» frente a «дешёвый → дешевле» (este último con в → вл, excepción); «простой → проще» frente a «сложный → сложнее» (sin mutación, porque -жный no la exige); «лёгкий → легче» frente a «трудный → труднее» (sin mutación); «близкий → ближе» frente a «далёкий → дальше» (con к → ш, otra irregularidad). CUATRO adjetivos freqüentísimos son totalmente IRREGULARES y hay que memorizarlos: «хороший → лучше» (y su adverbio «хорошо → лучше»), «плохой → хуже» («плохо → хуже»), «маленький → меньше» («мало → меньше»), «большой → больше» («много → больше»). La pista decisiva: la сравнительная simple es la MISMA forma para el adjetivo y para el adverbio — «программа БЫСТРЕЕ» (adjetivo, qué tipo de programa) y «программа работает БЫСТРЕЕ» (adverbio, cómo funciona) usan la misma palabra «быстрее». El libro construye la Таблица 1 sobre este paralelo: «Эта новая компьютерная программа быстрее, лучше, эффективнее, чем старая» (adjetivos) y «Эта программа работает быстрее, лучше, эффективнее» (adverbios). La trampa del hispanohablante: el español usa «más + adjetivo» de forma regular («más importante, más fácil, más caro»), y solo cuatro irregularidades («mejor, peor, mayor, menor»). El ruso invierte la proporción: el sufijo -ее/-е es productivo pero hay unas TREINTA mutaciones consonánticas que memorizar, y los cuatro irregulares coinciden casualmente con los cuatro españoles (mejor=лучше, peor=хуже, menor=меньше, mayor=больше).",
        en: "Russian degrees of comparison have three grades: positive, comparative, superlative. The SIMPLE comparative is built with suffixes: the productive -ее (-ей colloquial): важный→важнее, новый→новее, интересный→интереснее. When the root ends in a velar (к, г, х) or -ст-, the suffix is -е with consonant mutation: к→ч (лёгкий→легче, короткий→короче), г→ж (дорогой→дороже), ст→щ (простой→проще, частый→чаще), дк→ж (редкий→реже), зк→ж (близкий→ближе). Four IRREGULAR: хороший→лучше, плохой→хуже, маленький→меньше, большой→больше. The simple comparative is the SAME for adjective and adverb: «программа быстрее» (adj.) / «работает быстрее» (adv.). Trap: Spanish uses «más + adj» regularly with only four irregulars; Russian inverts the proportion — the suffix is productive but there are ~30 consonant mutations to memorize, and the four irregulars happen to coincide with the Spanish four.",
      },
      why: {
        es: "El español forma el comparativo con el adverbio «más» antepuesto a casi cualquier adjetivo: «más importante, más fácil, más caro, más interesante, más moderno». Solo cuatro adjetivos tienen una forma comparativa sintética irregular: «mejor» (de bueno), «peor» (de malo), «mayor» (de grande, en ciertos contextos), «menor» (de pequeño). El ruso invierte esta proporción: el comparativo sintético (con sufijo) es la regla, y hay que añadir el sufijo correcto al radical. El sufijo productivo es -ее, pero el rus tiene una restricción fonética heredada de las conjugaciones II: después de consonantes velares (к, г, х) el sufijo -е obliga a la consonante a mutar a su correspondiente palatal (к→ч, г→ж, х→ш), porque la secuencia *ке, *ге, *хе es fonéticamente inestable en ruso. Lo mismo ocurre con los grupos -ст- → -щ-, -дк- → -ж-, -зк- → -ж-, -тк- → -ч-. Por eso «лёгкий» no da *лёгкее sino «легче» (к→ч), «простой» no da *простее sino «проще» (ст→щ), «близкий» no da *близкее sino «ближе» (зк→ж). El hispanohablante debe memorizar estas ~30 mutaciones porque no hay regla que las genere desde el español: la única estrategia es asociarlas a las conjugaciones II de los verbos (к→ч en -ишь: «плакать→плачу», «искать→ищу»; г→ж en -ишь: «бегать→бегу»; ст→щ en «искиать→ищу», «сказать→скажу» no, mejor «пустить→пущу»). La otra trampa es la coincidencia engañosa de los cuatro irregulares: «лучше» = «mejor», «хуже» = «peor», «меньше» = «menor», «больше» = «mayor/más». Pero el ruso distingue «большой→больше» (de tamaño/cantidad) del español «mayor», que sirve también para edad («el mayor de los hermanos» = «старший», no «больше»). Y «меньше» sirve para cantidad («меньше денег») y para tamaño («меньше дом»), mientras el español distingue «menos» (cantidad) y «menor» (tamaño/edad). El punto de apoyo: la сравнительная simple es la misma palabra para adjetivo y adverbio, así que aprender una forma («быстрее») sirve para dos contextos («быстрее поезд» = tren más rápido, «поезд едет быстрее» = el tren va más rápido).",
        en: "Spanish forms the comparative with «más + adjective» for almost any adjective, with only four irregulars (mejor, peor, mayor, menor). Russian inverts this: the synthetic comparative (with suffix) is the rule, and the productive suffix is -ее, but Russian has a phonetic restriction inherited from conjugation II: after velar consonants (к, г, х) the suffix -е forces the consonant to mutate to its palatal correspondent (к→ч, г→ж, х→ш), because the sequence *ке, *ге, *хе is phonetically unstable. Hence «лёгкий» does not give *лёгкее but «легче» (к→ч), «простой» does not give *простее but «проще» (ст→щ), «близкий» gives «ближе» (зк→ж). The learner must memorize these ~30 mutations because no Spanish rule generates them. The other trap is the deceptive coincidence of the four irregulars: «лучше» = mejor, «хуже» = peor, «меньше» = menor, «больше» = mayor. But Russian distinguishes «большой→больше» (size/quantity) from Spanish «mayor», which also serves for age («el mayor de los hermanos» = «старший», not «больше»). The support point: the simple comparative is the same word for adjective and adverb, so learning one form («быстрее») serves two contexts.",
      },
      table: {
        caption: {
          es: "Таблица 1 · Сравнительная simple: sufijos -ее/-ей y -е con mutación consonántica",
          en: "Table 1 · Simple comparative: suffixes -ее/-ей and -е with consonant mutation",
        },
        headers: [
          { es: "tipo", en: "type" },
          { es: "adjetivo (положительная)", en: "adjective (positive)" },
          { es: "сравнительная simple", en: "simple comparative" },
          { es: "mutación", en: "mutation" },
        ],
        rows: [
          { label: { es: "-ее (sin mutación)", en: "-ее (no mutation)" }, cells: ["важный, новый, длинный", "важнее, новее, длиннее", "—"] },
          { label: { es: "-ее (largo)", en: "-ее (long)" }, cells: ["интересный, красивый, современный", "интереснее, красивее, современнее", "—"] },
          { label: { es: "к → ч", en: "к → ч" }, cells: ["лёгкий, яркий, короткий", "легче, ярче, короче", "к → ч"] },
          { label: { es: "г → ж", en: "г → ж" }, cells: ["дорогой, строгий", "дороже, строже", "г → ж"] },
          { label: { es: "х → ш", en: "х → ш" }, cells: ["тихий, сухой", "тише, суше", "х → ш"] },
          { label: { es: "ст → щ", en: "ст → щ" }, cells: ["простой, частый, толстый, чистый", "проще, чаще, толще, чище", "ст → щ"] },
          { label: { es: "дк → ж", en: "дк → ж" }, cells: ["редкий", "реже", "дк → ж"] },
          { label: { es: "зк → ж", en: "зк → ж" }, cells: ["близкий", "ближе", "зк → ж"] },
          { label: { es: "к → ш (irreg.)", en: "к → ш (irr.)" }, cells: ["далёкий, тихий", "дальше, тише", "к → ш"] },
          { label: { es: "irregulares", en: "irregulars" }, cells: ["хороший, плохой, маленький, большой", "лучше, хуже, меньше, больше", "irregular total"] },
        ],
      },
      examples: [
        { ru: "Эта новая компьютерная программа быстрее, лучше, эффективнее, чем старая.", es: "Este nuevo programa informático es más rápido, mejor y más eficaz que el viejo.", en: "This new computer program is faster, better and more efficient than the old one." },
        { ru: "Эта программа работает быстрее, лучше, эффективнее.", es: "Este programa funciona más rápido, mejor y con mayor eficacia.", en: "This program works faster, better and more efficiently." },
        { ru: "Зимой в России ночь длиннее, чем день. / Ночь длиннее дня.", es: "En invierno en Rusia la noche es más larga que el día. / La noche es más larga que el día.", en: "In winter in Russia the night is longer than the day." },
        { ru: "Алмаз твёрже, чем стекло. / Дерево мягче, чем металл.", es: "El diamante es más duro que el vidrio. / La madera es más blanda que el metal.", en: "Diamond is harder than glass. / Wood is softer than metal." },
        { ru: "Золото дороже, чем серебро. / Мёд полезнее, чем сахар.", es: "El oro es más caro que la plata. / La miel es más sana que el azúcar.", en: "Gold is more expensive than silver. / Honey is healthier than sugar." },
        { ru: "Чем больше иностранных языков знает человек, тем легче и быстрее он изучает каждый следующий язык.", es: "Cuantos más idiomas extranjeros conoce una persona, más fácil y rápido aprende cada siguiente idioma.", en: "The more foreign languages a person knows, the easier and faster they learn each next language." },
      ],
      microCheck: [
        {
          prompt: { es: "Forma el comparativo simple.", en: "Form the simple comparative." },
          ru: "лёгкий → ___",
          options: ["легче", "лёгче", "лёгкее", "более лёгкий"],
          answer: "легче",
          explanation: { es: "Radical en -кий → sufijo -е con mutación к→ч: «легче».", en: "Root in -кий → suffix -е with mutation к→ч: «легче»." },
          trap: { es: "Trampa: no es *лёгче (la ё desaparece tras la mutación) ni *лёгкее.", en: "Trap: not *лёгче nor *лёгкее." },
        },
        {
          prompt: { es: "Forma el comparativo simple.", en: "Form the simple comparative." },
          ru: "хороший → ___",
          options: ["лучше", "хорошее", "более хороший", "хороше"],
          answer: "лучше",
          explanation: { es: "Irregular total: «хороший → лучше» (y «хорошо → лучше»).", en: "Fully irregular: «хороший → лучше»." },
          trap: { es: "Trampa: no se forma con sufijo, hay que memorizarlo.", en: "Trap: not formed with a suffix, must be memorized." },
        },
        {
          prompt: { es: "Forma el comparativo simple.", en: "Form the simple comparative." },
          ru: "простой → ___",
          options: ["проще", "простее", "более проще", "более простой"],
          answer: "проще",
          explanation: { es: "Radical en -ст- → sufijo -е con mutación ст→щ: «проще».", en: "Root in -ст- → suffix -е with mutation ст→щ: «проще»." },
          trap: { es: "Trampa: «сложный → сложнее» (sin mutación, porque -жный no la exige), pero «простой → проще» sí muta.", en: "Trap: «сложный → сложнее» (no mutation), but «простой → проще» mutates." },
        },
      ],
    },

    // ---- 4.2 Превосходная степень (simple -ейший/-айший + compound самый) + compound сравнительная ----
    {
      id: "b3l4-superlative-compound",
      title: {
        es: "Превосходная степень (simple -ейший/-айший + compuesta самый) + сравн. compuesta (более/менее)",
        en: "Superlative (simple -ейший/-айший + compound самый) + compound comparative (более/менее)",
      },
      ruleStructured: {
        lead: {
          es: "La СРАВНИТЕЛЬНАЯ COMPUESTA se forma con более (más) o менее (menos) + adjetivo/adverbio en positivo: «более важный», «менее интересно», «более эффективно». Se usa con adjetivos LARGOS (de 3+ sílabas: «более сложный», «более современный») o cuando se quiere evitar la mutación consonántica. La ПРЕВОСХОДНАЯ SIMPLE se forma con sufijos: -ейший (важный→важнейший, новый→новейший, великий→величайший) y -айший tras ж/ш/щ/ч con la MISMA mutación consonántica que el comparativo -е (богатый→богатейший, великий→величайший, строгий→строжайший, тихий→тишайший). La ПРЕВОСХОДНАЯ COMPUESTA se forma con самый (el más) + adjetivo: «самый важный», «самый любимый», «самый большой»; también наиболее/наименее + adj (más formal). Los irregulares forman el superlativo con наи-: наилучший, наихудший, наименьший, наибольший.",
          en: "The COMPOUND COMPARATIVE is formed with более (more) or менее (less) + positive adj/adv: «более важный», «менее интересно». Used with long adjectives (3+ syllables) or to avoid consonant mutation. The SIMPLE SUPERLATIVE is formed with suffixes -ейший (важный→важнейший) and -айший after ж/ш/щ/ч with the SAME mutation as the comparative -е (богатый→богатейший, великий→величайший, строгий→строжайший). The COMPOUND SUPERLATIVE is formed with самый (the most) + adj: «самый важный», «самый любимый»; also наиболее/наименее. Irregulars form the superlative with наи-: наилучший, наихудший, наименьший, наибольший.",
        },
        points: [
          { tag: { es: "сравн. compuesta", en: "compound comp." }, text: { es: "более/менее + прил./нареч. (sin sufijo, sin mutación): «более важный», «менее интересный», «более эффективно». Sirve para adjetivos LARGOS («более современный») o para evitar la mutación cuando se duda.", en: "более/менее + adj/adv (no suffix, no mutation): «более важный», «менее интересный». For long adjectives or to avoid mutation." } },
          { tag: { es: "превосх. simple -ейший", en: "superl. simple -ейший" }, text: { es: "Sufijo -ейший al radical: важный→важнейший, новый→новейший, интересный→интереснейший, сильный→сильнейший. Registro LIBROSO, formal, literario.", en: "Suffix -ейший: важный→важнейший, новый→новейший, сильный→сильнейший. Bookish, formal register." } },
          { tag: { es: "превосх. simple -айший", en: "superl. simple -айший" }, text: { es: "Tras ж/ш/щ/ч con la MISMA mutación que el comparativo -е: богатый→богатейший (т→щ), великий→величайший (к→ч), строгий→строжайший (г→ж), тихий→тишайший (х→ш), высокий→высочайший (к→ч).", en: "After ж/ш/щ/ч with the SAME mutation as comparative -е: богатый→богатейший (т→щ), великий→величайший (к→ч), строгий→строжайший (г→ж)." } },
          { tag: { es: "превосх. compuesta", en: "superl. compound" }, text: { es: "самый + прил. (la vía MÁS FRECUENTE en habla y prensa): «самый важный», «самый любимый праздник», «самый большой». También наиболее/наименее + прил. (formal, escrito): «наиболее важный», «наименее известный».", en: "самый + adj (the MOST FREQUENT in speech and press): «самый важный», «самый любимый». Also наиболее/наименее + adj (formal): «наиболее важный»." } },
          { tag: { es: "irregulares наи-", en: "irregulars наи-" }, text: { es: "хороший→наилучший (o «самый лучший»), плохой→наихудший («самый худший»), маленький→наименьший («самый маленький»), большой→наибольший («самый большой»). наи- = prefijo superlativo esdrúcolo-literario.", en: "хороший→наилучший (or «самый лучший»), плохой→наихудший, маленький→наименьший, большой→наибольший. наи- = bookish superlative prefix." } },
        ],
      },
      rule: {
        es: "La СРАВНИТЕЛЬНАЯ COMPUESTA es la vía analítica: «более» (más) o «менее» (menos) + el adjetivo o adverbio en su forma positiva, sin sufijo y sin mutación consonántica: «более важный», «менее важный», «более интересно», «менее эффективно». Se prefiere para los adjetivos LARGOS (de tres o más sílabas: «более современный», «более интеллигентный», «более ответственный»), donde el comparativo sintético sonaría pesado (*современнее es posible pero largo), o cuando el hablante quiere evitar la incertidumbre sobre la mutación consonántica («более лёгкий» en lugar de dudar entre *лёгче y «легче»). La ПРЕВОСХОДНАЯ SIMPLE se forma con dos sufijos: el productivo -ейший, añadido al radical del adjetivo — «важный → важнейший», «новый → новейший», «сильный → сильнейший», «интересный → интереснейший», «красивый → красивейший»; y el sufijo -айший, que aparece tras las consonantes ж, ш, щ, ч con la MISMA mutación consonántica que rige el comparativo en -е: así como «богатый → богаче» (т→щ), el superlativo es «богатый → богатейший»; así como «великий → величе» no existe pero «великий → величайший» (к→ч); «строгий → строжайший» (г→ж); «тихий → тишайший» (х→ш); «высокий → высочайший» (к→ч); «короткий → кратчайший» (тк→ч, con cambio supletivo de raíz). La превосходная simple tiene registro LIBROSO, literario, formal: «старейший университет» (el libro lo usa en «МГУ считается старейшим российским университетом»), «величайший учёный», «кратчайший путь», «строжайший запрет». La ПРЕВОСХОДНАЯ COMPUESTA es la vía MÁS FRECUENTE en el habla cotidiana y en la prensa: «самый» (el más) + adjetivo en positivo — «самый важный», «самый любимый праздник», «самый большой город», «самый известный учёный». El libro la ilustra en «Уже много лет Татьянин день — это самый любимый праздник российских студентов». Existe una variante más formal, «наиболее / наименее + adj»: «наиболее важный», «наименее известный» (registro científico-administrativo). Los CUATRO irregulares del comparativo forman su superlativo con el prefijo esdrújulo «наи-»: «хороший → наилучший» (o, más frecuente, «самый лучший» o «самый хороший»), «плохой → наихудший» («самый худший», «самый плохой»), «маленький → наименьший» («самый маленький»), «большой → наибольший» («самый большой»). El prefijo «наи-» es literario y aparece en contextos solemnes: «наилучшие пожелания» (los mejores deseos), «наивысший уровень» (el nivel más alto), «наименьшая цена». La triple elección (simple -ейший / compuesta самый / formal наиболее) permite tres registros para el mismo contenido: «важнейший» = «самый важный» = «наиболее важный»; la elección depende del registro, no del significado. La trampa del hispanohablante: el español usa «el más + adjetivo» de forma casi exclusiva («el más importante, el más grande, el mejor»), y solo usa el sufijo -ísimo («importantísimo, grandísimo») en registro enfático. El ruso reparte el trabajo: «самый» para el habla, «-ейший» para la literatura y la solemnidad, «наи-» para los irregulares solemnes. Y el adjetivo en la compuesta CONCUERDA en género, número y caso con el sustantivo: «самый любимый праздник» (M.), «самая красивая девушка» (F.), «самое высокое здание» (N.), «самые известные учёные» (Pl.).",
        en: "The COMPOUND COMPARATIVE is analytical: более/менее + positive adj/adv, no suffix, no mutation: «более важный», «менее эффективно». Preferred for long adjectives (3+ syllables: «более современный») or to avoid mutation uncertainty. The SIMPLE SUPERLATIVE has two suffixes: -ейший (важный→важнейший, новый→новейший, сильный→сильнейший) and -айший after ж/ш/щ/ч with the SAME mutation as the comparative -е: «богатый → богаче» → «богатейший»; «великий → величайший» (к→ч); «строгий → строжайший» (г→ж); «высокий → высочайший» (к→ч). The simple superlative has a bookish, literary register: «старейший университет» (the book: «МГУ считается старейшим российским университетом»). The COMPOUND SUPERLATIVE is the MOST FREQUENT in speech and press: «самый + adj» — «самый любимый праздник» (the book: «Татьянин день — это самый любимый праздник»). Variant: «наиболее/наименее + adj» (formal). The four irregulars form the superlative with «наи-»: «наилучший», «наихудший», «наименьший», «наибольший». Triple choice: «важнейший» = «самый важный» = «наиболее важный» (register, not meaning). Trap: Spanish uses «el más + adj» almost exclusively with -ísimo as emphatic; Russian splits: «самый» for speech, «-ейший» for literature, «наи-» for solemn irregulars. The adjective in the compound AGREES in gender/number/case: «самый любимый праздник» (M), «самая красивая девушка» (F).",
      },
      why: {
        es: "El español tiene una sola estrategia dominante para el superlativo: «el más + adjetivo» («el más importante, el más alto, el más famoso, el más difícil»), con una variante sufijal -ísimo («importantísimo, altísimo, dificilísimo») que es enfática y culta, y cuatro irregulares («el mejor, el peor, el mayor, el menor»). El ruso reparte el mismo trabajo entre TRES estrategias distintas, y el hispanohablante debe aprender a elegir la adecuada al registro. La primera es la compuesta con «самый» (literalmente «el mismo/más» + adjetivo concordado): «самый важный», «самый большой», «самая красивая». Es la vía del habla cotidiana y de la prensa, la equivalente exacta del español «el más + adj». La segunda es la simple con sufijo -ейший/-айший, que es la equivalente del español -ísimo pero MÁS frecuente en ruso: «важнейший» = «importantísimo» = «el más importante»; «высочайший» = «altísimo»; «красивейший» = «hermosísimo». Tiene registro literario y solemne, y aparece en contextos donde el español usaría «el más» o «-ísimo»: «старейший университет» (la universidad más antigua), «величайший учёный» (el más grande científico), «кратчайший путь» (el camino más corto). La tercera, con el prefijo «наи-» sobre los irregulares («наилучший», «наихудший», «наименьший», «наибольший»), es la más solemne de todas y equivale al español «óptimo/pésimo/mínimo/máximo» o «el mejor/peor posible»: «наилучшие пожелания» (los mejores deseos), «наивысший уровень» (el nivel máximo). La mutación consonántica del superlativo -айший es la MISMA que la del comparativo -е, así que aprender una es aprender la otra: «богатый → богаче / богатейший» (т→щ), «строгий → строже / строжайший» (г→ж), «великий → величе (no) / величайший» (к→ч), «тихий → тише / тишайший» (х→ш), «высокий → выше (irreg.) / высочайший» (к→ч). La trampa concreta: el hispanohablante dice «el más fácil» y quiere calcar con «самый лёгкий» (correcto) o con «лёгчайший» (también correcto pero literario), pero NO puede decir *«более лёгче» (doble comparativo, error que el español evita pero que es tentador al mezclar las dos vías rusas: más + sufijo). El ruso es estricto: o la vía sintética (sufijo) o la analítica (более/самый), NUNCA ambas a la vez. «Более лучше» es un error tan grave en ruso como «más mejor» en español. Y la concordancia: «самый» se declina como adjetivo y concuerda con el sustantivo en género, número y caso — «в самом красивом городе» (en la ciudad más bonita, П.(6)), «к самому известному учёному» (al científico más famoso, Д.(3)).",
        en: "Spanish has one dominant superlative strategy: «el más + adjective», with an emphatic -ísimo variant and four irregulars (mejor, peor, mayor, menor). Russian splits the same work among THREE strategies. First: compound with «самый» + agreed adjective — «самый важный», «самая красивая» — the speech/press route, equivalent to «el más + adj». Second: simple with suffix -ейший/-айший, equivalent to Spanish -ísimo but MORE frequent: «важнейший» = «importantísimo» = «el más importante»; «высочайший» = «altísimo». Literary, solemn register: «старейший университет». Third: prefix «наи-» on irregulars («наилучший», «наихудший») — the most solemn, like «óptimo/máximo». The mutation of -айший is the SAME as the comparative -е: «богатый → богаче / богатейший» (т→щ), «строгий → строже / строжайший» (г→ж). Concrete trap: the learner must choose EITHER the synthetic (suffix) OR the analytical (более/самый), NEVER both: «более лучше» is as wrong in Russian as «más mejor» in Spanish. And «самый» agrees in gender/number/case: «в самом красивом городе» (П.(6)), «к самому известному учёному» (Д.(3)).",
      },
      table: {
        caption: {
          es: "Таблица · Сравнительная compuesta + Превосходная (simple, compuesta, irregular)",
          en: "Table · Compound comparative + Superlative (simple, compound, irregular)",
        },
        headers: [
          { es: "adjetivo", en: "adjective" },
          { es: "сравн. compuesta", en: "compound comp." },
          { es: "превосх. simple", en: "simple superl." },
          { es: "превосх. compuesta", en: "compound superl." },
        ],
        rows: [
          { label: { es: "важный", en: "важный" }, cells: ["более/менее важный", "важнейший", "самый важный / наиболее важный"] },
          { label: { es: "новый", en: "новый" }, cells: ["более новый", "новейший", "самый новый"] },
          { label: { es: "интересный", en: "интересный" }, cells: ["более интересный", "интереснейший", "самый интересный"] },
          { label: { es: "богатый (-айший)", en: "богатый (-айший)" }, cells: ["более богатый", "богатейший (т→щ)", "самый богатый"] },
          { label: { es: "великий (-айший)", en: "великий (-айший)" }, cells: ["более великий", "величайший (к→ч)", "самый великий"] },
          { label: { es: "строгий (-айший)", en: "строгий (-айший)" }, cells: ["более строгий", "строжайший (г→ж)", "самый строгий"] },
          { label: { es: "современный (largo)", en: "современный (long)" }, cells: ["более современный", "современнейший", "самый современный"] },
          { label: { es: "хороший (irreg.)", en: "хороший (irr.)" }, cells: ["более хороший", "наилучший", "самый лучший / самый хороший"] },
          { label: { es: "плохой (irreg.)", en: "плохой (irr.)" }, cells: ["более плохой", "наихудший", "самый худший / самый плохой"] },
          { label: { es: "большой (irreg.)", en: "большой (irr.)" }, cells: ["более большой", "наибольший", "самый большой"] },
          { label: { es: "маленький (irreg.)", en: "маленький (irr.)" }, cells: ["более маленький", "наименьший", "самый маленький"] },
        ],
      },
      examples: [
        { ru: "Московский университет имени М.В. Ломоносова считается старейшим российским университетом.", es: "La Universidad Estatal de Moscú «M.V. Lomonósov» es considerada la universidad rusa más antigua.", en: "Moscow State University named after M.V. Lomonosov is considered the oldest Russian university." },
        { ru: "Уже много лет Татьянин день — это самый любимый праздник российских студентов.", es: "Desde hace muchos años, el Día de Tatiana es la fiesta más querida de los estudiantes rusos.", en: "For many years now, Tatiana's Day has been the most beloved holiday of Russian students." },
        { ru: "В Италии находится старейший театр в мире, который называется «Олимпико».", es: "En Italia se encuentra el teatro más antiguo del mundo, llamado «Olímpico».", en: "In Italy there is the oldest theater in the world, called «Olimpico»." },
        { ru: "М.В. Ломоносов — один из величайших учёных-энциклопедистов России.", es: "M.V. Lomonósov es uno de los más grandes científicos enciclopedistas de Rusia.", en: "M.V. Lomonosov is one of the greatest encyclopedist scientists of Russia." },
        { ru: "Эта статья более интересная, чем та. / Это самый интересный роман, который я читал.", es: "Este artículo es más interesante que aquel. / Es la novela más interesante que he leído.", en: "This article is more interesting than that one. / This is the most interesting novel I have read." },
        { ru: "Желаю вам наилучших успехов в учёбе!", es: "¡Les deseo los mejores éxitos en sus estudios!", en: "I wish you the best success in your studies!" },
      ],
      microCheck: [
        {
          prompt: { es: "Forma el superlativo simple.", en: "Form the simple superlative." },
          ru: "великий → ___",
          options: ["величайший", "великейший", "самый великий", "великийший"],
          answer: "величайший",
          explanation: { es: "Radical en -кий → sufijo -айший con mutación к→ч: «величайший».", en: "Root in -кий → suffix -айший with mutation к→ч: «величайший»." },
          trap: { es: "Trampa: no es *великейший; la velar к obliga a -айший + mutación.", en: "Trap: not *великейший; velar к requires -айший + mutation." },
        },
        {
          prompt: { es: "Forma el superlativo compuesto.", en: "Form the compound superlative." },
          ru: "важный → ___",
          options: ["самый важный", "важнейший", "более важный", "самый важнейший"],
          answer: "самый важный",
          explanation: { es: "Regla: el superlativo compuesto se forma con «самый» delante del adjetivo, que concuerda con el sustantivo: «самый важный».\nAsí se ve: «важный → самый важный»", en: "Rule: the compound superlative is formed with «самый» before the adjective, which agrees with the noun: «самый важный».\nLike this: 'важный → самый важный'" },
          trap: { es: "Ojo: «важнейший» es el superlativo simple, «более важный» es comparativo y «самый важнейший» junta las dos formas.", en: "Watch out: «важнейший» is the simple superlative, «более важный» is a comparative and «самый важнейший» puts both forms together." },
        },
        {
          prompt: { es: "Elige la forma que no es correcta para «el más importante».", en: "Pick the form that is not correct for “the most important”." },
          ru: "___",
          options: ["самый важнейший", "самый важный", "наиболее важный", "важнейший"],
          answer: "самый важнейший",
          explanation: { es: "Regla: el superlativo se marca una sola vez: con «самый» o «наиболее» delante del adjetivo, o con el sufijo «-ейший»; «самый важнейший» lo marca dos veces.\nAsí se ve: «самый важный = наиболее важный = важнейший»", en: "Rule: the superlative is marked once: with «самый» or «наиболее» before the adjective, or with the suffix «-ейший»; «самый важнейший» marks it twice.\nLike this: 'самый важный = наиболее важный = важнейший'" },
          trap: { es: "Ojo: «самый важный», «наиболее важный» y «важнейший» son las tres vías correctas; la errónea es la que las junta.", en: "Watch out: «самый важный», «наиболее важный» and «важнейший» are the three correct routes; the wrong one is the one that joins them." },
        },
      ],
    },

    // ---- 4.3 Употребление степеней: чем + И.(1) / Р.(2), чем...тем..., proverbios ----
    {
      id: "b3l4-comparative-usage",
      title: {
        es: "Употребление: comparativo con чем + И.(1) / Р.(2) + конструкция чем…тем…",
        en: "Usage: comparative with чем + nom.(1) / gen.(2) + чем...тем... construction",
      },
      ruleStructured: {
        lead: {
          es: "El comparativo se usa en DOS esquemas sinónimos para comparar dos objetos. Esquema 1 (con «чем»): «что?(1) + сравн. + чем + что?(1)» — ambos términos en NOMINATIVO И.(1): «Ночь длиннее, чем день». Esquema 2 (sin «чем», con genitivo): «что?(1) + сравн. + чего?(2)» — el segundo término en GENITIVO Р.(2): «Ночь длиннее дня». Ambos son equivalentes y frecuentes; el genitivo es más comprimido. La CONSTRUCCIÓN CORRELATIVA «Чем..., тем...» forma un СЛОЖНОЕ предложение y expresa proporcionalidad: ambos miembros llevan comparativo, «чем» en la subordinada y «тем» en la principal: «Чем больше занимаешься спортом, тем лучше себя чувствуешь». El libro ilustra con proverbios: «Тише едешь — дальше будешь», «Старый друг лучше новых двух», «В гостях хорошо, а дома лучше».",
          en: "The comparative is used in TWO synonymous schemas to compare two objects. Schema 1 (with «чем»): «что?(1) + comp. + чем + что?(1)» — both terms in nominative: «Ночь длиннее, чем день». Schema 2 (without «чем», with genitive): «что?(1) + comp. + чего?(2)» — the second term in genitive: «Ночь длиннее дня». The CORRELATIVE «Чем..., тем...» forms a complex sentence and expresses proportionality: both members carry a comparative, «чем» in the subordinate and «тем» in the main: «Чем больше занимаешься спортом, тем лучше себя чувствуешь».",
        },
        points: [
          { tag: { es: "esquema con чем", en: "schema with чем" }, text: { es: "«что?(1) + сравн. + чем + что?(1)»: ambos en nominativo И.(1). «Ночь длиннее, чем день», «Алмаз твёрже, чем стекло», «Золото дороже, чем серебро».", en: "«что?(1) + comp. + чем + что?(1)»: both in nominative. «Ночь длиннее, чем день», «Алмаз твёрже, чем стекло»." } },
          { tag: { es: "esquema con Р.(2)", en: "schema with gen.(2)" }, text: { es: "«что?(1) + сравн. + чего?(2)»: el 2º término en genitivo Р.(2), sin «чем». «Ночь длиннее дня», «Алмаз твёрже стекла», «Золото дороже серебра», «Мёд полезнее сахара».", en: "«что?(1) + comp. + чего?(2)»: the 2nd term in genitive, without «чем». «Ночь длиннее дня», «Алмаз твёрже стекла»." } },
          { tag: { es: "sinónimos", en: "synonymous" }, text: { es: "Ambos esquemas son equivalentes: «Ночь длиннее, чем день» = «Ночь длиннее дня». El genitivo es más comprimido y formal; el «чем» es más explícito y frecuente en habla.", en: "Both schemas are equivalent: «Ночь длиннее, чем день» = «Ночь длиннее дня». Genitive is more compressed; «чем» is more explicit." } },
          { tag: { es: "чем...тем...", en: "чем...тем..." }, text: { es: "Construcción correlativa en сложное предложение: «Чем + сравн. + ..., тем + сравн. + ...». Expresa proporcionalidad (a más X, más Y). «Чем больше знаешь, тем интереснее разговаривать», «Чем лучше знаешь язык, тем легче переводишь».", en: "Correlative construction in complex sentence: «Чем + comp. + ..., тем + comp. + ...». Expresses proportionality. «Чем больше знаешь, тем интереснее разговаривать»." } },
          { tag: { es: "proverbios", en: "proverbs" }, text: { es: "El comparativo saturan el folklore: «Старый друг лучше новых двух» (un viejo amigo vale por dos nuevos), «В гостях хорошо, а дома лучше» (en casa se está mejor), «Тише едешь — дальше будешь» (quien va despacio llega lejos), «Лучше один раз увидеть, чем сто раз услышать».", en: "Comparatives saturate folklore: «Старый друг лучше новых двух», «В гостях хорошо, а дома лучше», «Тише едешь — дальше будешь», «Лучше один раз увидеть, чем сто раз услышать»." } },
        ],
      },
      rule: {
        es: "El comparativo ruso admite DOS esquemas sinónimos para comparar dos objetos, y el hispanohablante debe dominar ambos porque el ruso los alterna con libertad según el ritmo de la frase. El ESQUEMA 1 usa la conjunción «чем» (que) entre los dos términos, ambos en NOMINATIVO И.(1) cuando son sujetos de la comparación: «Зимой в России ночь длиннее, чем день», «Алмаз твёрже, чем стекло», «Золото дороже, чем серебро», «Мёд полезнее, чем сахар», «Самолёт быстрее, чем поезд». El ESQUEMA 2 suprime «чем» y pone el segundo término en GENITIVO Р.(2): «Зимой в России ночь длиннее дня», «Алмаз твёрже стекла», «Золото дороже серебра», «Мёд полезнее сахара», «Самолёт быстрее поезда». Ambos son totalmente equivalentes y correctos; el genitivo es más comprimido y tiene un registro algo más cuidado, mientras que el esquema con «чем» es más explícito y más frecuente en el habla espontánea. El libro (pág 96) fija la dualidad con la fórmula: «кто?/что?(1) больше/меньше, чем кто?/что?(1)» ≡ «кто?/что?(1) больше/меньше кого?/чего?(2)», y la ejercita con transformaciones: «Планета Земля больше, чем Венера» → «Планета Земля больше Венеры»; «Луна меньше, чем Земля» → «Луна меньше Земли». La CONSTRUCCIÓN CORRELATIVA «Чем..., тем...» (cuanto más..., tanto más...) forma un СЛОЖНОЕ предложение y expresa PROPORCIONALIDAD: ambos miembros llevan un comparativo, «чем» abre la subordinada y «тем» abre la principal. El patrón fijo es «Чем + сравнительная + [cláusula], тем + сравнительная + [cláusula]». Los ejemplos del libro son programáticos: «Чем больше вы занимаетесь спортом, тем лучше вы себя чувствуете» (cuanto más deporte haces, mejor te sientes); «Чем больше человек знает, тем интереснее разговаривать с ним» (cuanto más sabe uno, más interesante es hablar con él); «Чем лучше человек знает язык, тем легче и быстрее он переводит» (cuanto mejor conoce el idioma, más fácil y rápido traduce); «Чем больше иностранных языков знает человек, тем легче и быстрее он изучает cada следующий язык» (cuantos más idiomas conoce, más fácil le resulta aprender el siguiente). Obsérvese que «чем» y «тем» pueden ir seguidos directamente del comparativo sin verbo en la subordinada si el contexto lo permite: «Чем больше, тем лучше» (cuanto más, mejor). El libro cierra con proverbios que condensan la sabiduría comparativa del folklore ruso: «Старый друг лучше новых двух» (un viejo amigo es mejor que dos nuevos), «В гостях хорошо, а дома лучше» (en casa de otros se está bien, pero en la propia mejor), «Ум хорошо, а два лучше» (un entendimiento está bien, pero dos mejor), «Лучше один раз увидеть, чем сто раз услышать» (mejor ver una vez que oír cien), «Тише едешь — дальше будешь» (quien va más despacio llega más lejos), «Рыба ищет, где глубже, а человек — где лучше» (el pez busca lo más hondo, el hombre lo mejor). La trampa del hispanohablante: el español usa «que» para el comparativo («más alto que», «mejor que») y el segundo término en nominativo, sin la variante del genitivo. El ruso ofrece la doble vía, y el genitivo Р.(2) es obligatorio cuando se suprime «чем»: no se puede decir *«Ночь длиннее день» (sin «чем» el segundo término DEBE ir en genitivo: «Ночь длиннее дня»). Y en la correlativa «чем...тем...», el hispanohablante tiende a calcar «cuanto más... tanto más...» con el comparativo en español (que no tiene forma específica), pero el ruso EXIGE el comparativo en -ее/-е (o más/меньше) en AMBOS miembros: «Чем больше, тем лучше» no se puede construir sin las formas comparativas.",
        en: "The Russian comparative admits TWO synonymous schemas to compare two objects. SCHEMA 1 uses «чем» between both terms, both in nominative: «Ночь длиннее, чем день», «Алмаз твёрже, чем стекло». SCHEMA 2 suppresses «чем» and puts the second term in GENITIVE: «Ночь длиннее дня», «Алмаз твёрже стекла», «Золото дороже серебра». Both are equivalent; genitive is more compressed, «чем» more explicit. The CORRELATIVE «Чем..., тем...» forms a complex sentence and expresses PROPORTIONALITY: both members carry a comparative, «чем» opens the subordinate, «тем» the main: «Чем больше занимаешься спортом, тем лучше себя чувствуешь». Proverbs: «Старый друг лучше новых двух», «В гостях хорошо, а дома лучше», «Тише едешь — дальше будешь». Trap: Spanish uses «que» with nominative and has no genitive variant; Russian offers both, and genitive is OBLIGATORY when «чем» is suppressed: *«Ночь длиннее день» is wrong (must be «Ночь длиннее дня»). And in «чем...тем...», the comparative is REQUIRED in BOTH members.",
      },
      why: {
        es: "El español forma el comparativo con una sola conjunción, «que», y el segundo término en nominativo (o el caso que exija la preposición anterior): «la noche es más larga que el día», «el diamante es más duro que el vidrio», «el oro es más caro que la plata». No existe la variante con genitivo: no se dice *«la noche es más larga del día». El ruso, en cambio, ofrece DOS esquemas sinónimos, y el hispanohablante debe aprender a alternarlos porque el ruso los usa con libertad según el ritmo y el registro. El esquema con «чем» (más explícito, más frecuente en habla) y el esquema con genitivo Р.(2) (más comprimido, más formal) son ambas correctas y el hablante nativo pasa de una a otra sin pensar: «Золото дороже, чем серебро» y «Золото дороже серебра» son intercambiables. La razón histórica del genitivo es que el comparativo ruso desciende del antiguo genitivo partitivo de comparación, heredado del eslavo eclesiástico y del indoeuropeo (el latín tenía el mismo ablativo de comparación: «major Petro» = más grande que Pedro). El español perdió esa construcción y la sustituyó por «que» + nominativo. Por eso el genitivo comparativo ruso puede parecer «invisible» al hispanohablante, pero es un rasgo vivo y productivo. La CONSTRUCCIÓN CORRELATIVA «чем...тем...» es la otra frontera: el español la expresa con «cuanto más..., tanto más...» o, más frecuentemente, con «cuanto más..., más...» (suprimiendo «tanto»): «cuanto más estudias, mejor te va». El ruso no admite la supresión de «тем»: ambos miembros DEBEN llevar «чем» y «тем» respectivamente, y ambos DEBEN llevar un comparativo: «Чем больше, тем лучше» (cuanto más, mejor). La ausencia del comparativo en uno de los miembros produce agramaticalidad: *«Чем больше занимаешься, тем хорошо» es incorrecto (falta el comparativo en el segundo miembro: «тем ЛУЧШЕ»). Los proverbios del libro son una mina de comparativos condensados: «Тише едешь — дальше будешь» usa dos comparativos («тише», «дальше») sin «чем...тем...» explícito, pero con la misma lógica proporcional (es una forma elíptica de «чем тише едешь, тем дальше будешь»). «Старый друг лучше новых двух» compara un viejo amigo con dos nuevos, con el genitivo partitivo «новых двух» (de los nuevos dos). «В гостях хорошо, а дома лучше» usa el comparativo «лучше» sin segundo término explícito: se sobreentiende «(чем в гостях)». La trampa concreta: el hispanohablante tiende a poner el segundo término de la comparación en nominativo incluso cuando suprime «чем» (*«Ночь длиннее день»), calco literal del español «la noche es más larga (que) el día». La regla es mecánica: si hay «чем», nominativo; si no hay «чем», genitivo Р.(2).",
        en: "Spanish forms the comparative with a single conjunction «que» and the second term in nominative: «la noche es más larga que el día». There is no genitive variant. Russian offers TWO synonymous schemas: «чем» (more explicit, frequent in speech) and genitive Р.(2) (more compressed, formal): «Золото дороже, чем серебро» = «Золото дороже серебра». The historical reason for the genitive is that the Russian comparative descends from the old partitive genitive of comparison, inherited from Church Slavonic and Indo-European (Latin had the same ablative of comparison: «major Petro»). Spanish lost that construction and substituted «que» + nominative. The CORRELATIVE «чем...тем...» is the other frontier: Spanish expresses it with «cuanto más..., tanto/más...». Russian does not allow the suppression of «тем»: both members MUST carry «чем» and «тем» respectively, and both MUST carry a comparative: «Чем больше, тем лучше». Proverbs: «Тише едешь — дальше будешь» (elliptic form of «чем тише едешь, тем дальше будешь»). Concrete trap: the learner tends to put the second term in nominative even when suppressing «чем» (*«Ночь длиннее день»), literal calque of Spanish. The rule is mechanical: if «чем» is present, nominative; if «чем» is absent, genitive Р.(2).",
      },
      table: {
        caption: {
          es: "Таблица · Dos esquemas comparativos + correlativa чем...тем...",
          en: "Table · Two comparative schemas + correlative чем...тем...",
        },
        headers: [
          { es: "esquema", en: "schema" },
          { es: "fórmula", en: "formula" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "con чем (И.(1))", en: "with чем (nom.(1))" }, cells: ["что?(1) + сравн. + чем + что?(1)", "Ночь длиннее, чем день"] },
          { label: { es: "con Р.(2)", en: "with gen.(2)" }, cells: ["что?(1) + сравн. + чего?(2)", "Ночь длиннее дня"] },
          { label: { es: "con чем (И.(1))", en: "with чем (nom.(1))" }, cells: ["что?(1) + сравн. + чем + что?(1)", "Алмаз твёрже, чем стекло"] },
          { label: { es: "con Р.(2)", en: "with gen.(2)" }, cells: ["что?(1) + сравн. + чего?(2)", "Алмаз твёрже стекла"] },
          { label: { es: "con чем (И.(1))", en: "with чем (nom.(1))" }, cells: ["что?(1) + сравн. + чем + что?(1)", "Золото дороже, чем серебро"] },
          { label: { es: "con Р.(2)", en: "with gen.(2)" }, cells: ["что?(1) + сравн. + чего?(2)", "Золото дороже серебра"] },
          { label: { es: "чем...тем...", en: "чем...тем..." }, cells: ["Чем + сравн. + ..., тем + сравн. + ...", "Чем больше знаешь, тем интереснее разговаривать"] },
          { label: { es: "чем...тем...", en: "чем...тем..." }, cells: ["Чем + сравн. + ..., тем + сравн. + ...", "Чем лучше знаешь язык, тем легче переводишь"] },
          { label: { es: "proverbio", en: "proverb" }, cells: ["сравн. sin 2º término", "В гостях хорошо, а дома лучше"] },
          { label: { es: "proverbio", en: "proverb" }, cells: ["сравн. + Р.(2) partitivo", "Старый друг лучше новых двух"] },
        ],
      },
      examples: [
        { ru: "Зимой в России ночь длиннее, чем день. / Ночь длиннее дня.", es: "En invierno en Rusia la noche es más larga que el día. / La noche es más larga que el día.", en: "In winter in Russia the night is longer than the day." },
        { ru: "Алмаз твёрже, чем стекло. Дерево мягче, чем металл.", es: "El diamante es más duro que el vidrio. La madera es más blanda que el metal.", en: "Diamond is harder than glass. Wood is softer than metal." },
        { ru: "Золото дороже серебра. Мёд полезнее сахара. Самолёт быстрее поезда.", es: "El oro es más caro que la plata. La miel es más sana que el azúcar. El avión es más rápido que el tren.", en: "Gold is more expensive than silver. Honey is healthier than sugar. The plane is faster than the train." },
        { ru: "Чем больше вы занимаетесь спортом, тем лучше вы себя чувствуете.", es: "Cuantos más deportes practica, mejor se siente.", en: "The more sports you do, the better you feel." },
        { ru: "Чем больше человек знает, тем интереснее разговаривать с ним.", es: "Cuanto más sabe una persona, más interesante es hablar con ella.", en: "The more a person knows, the more interesting it is to talk with them." },
        { ru: "Тише едешь — дальше будешь. / Старый друг лучше новых двух.", es: "Quien va más despacio, llega más lejos. / Un viejo amigo vale por dos nuevos.", en: "The slower you go, the further you get. / An old friend is better than two new ones." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «plata».", en: "Complete with 'silver'." },
          ru: "Золото дороже ___",
          options: ["серебра", "серебро", "серебру", "серебром"],
          answer: "серебра",
          explanation: { es: "Sin «чем», el 2º término va en genitivo Р.(2): «серебра».", en: "Without «чем», the 2nd term is in genitive Р.(2): «серебра»." },
          trap: { es: "Trampa: «серебро» (nominativo) sería correcto SOLO con «чем»: «дороже, чем серебро».", en: "Trap: «серебро» (nominative) is correct ONLY with «чем»." },
        },
        {
          prompt: { es: "Completa con la partícula correlativa.", en: "Complete with the correlating particle." },
          ru: "Чем больше занимаешься, ___ лучше себя чувствуешь",
          options: ["тем", "чем", "то", "так"],
          answer: "тем",
          explanation: { es: "La correlativa es «Чем..., тем...»: ambos miembros llevan comparativo.", en: "The correlative is «Чем..., тем...»: both members carry a comparative." },
          trap: { es: "Trampa: no se puede suprimir «тем» (el español sí suprime «tanto»).", en: "Trap: «тем» cannot be suppressed (Spanish does suppress «tanto»)." },
        },
        {
          prompt: { es: "Completa: «La noche es más larga que el día».", en: "Complete: 'The night is longer than the day'." },
          ru: "Ночь ___.",
          options: ["длиннее дня", "длиннее день", "длиннее дню", "длинная дня"],
          answer: "длиннее дня",
          explanation: { es: "Sin «чем», el 2º término DEBE ir en Р.(2): «длиннее дня». Con «чем» sería «длиннее, чем день».", en: "Without «чем», the 2nd term MUST be in gen.(2): «длиннее дня». With «чем» it would be «длиннее, чем день»." },
          trap: { es: "Trampa: el calco del español «más larga (que) el día» produce *«длиннее день», incorrecto.", en: "Trap: the Spanish calque «más larga (que) el día» produces *«длиннее день», wrong." },
        },
      ],
    },

    // ---- 4.4 Полная и краткая форма прилагательных ----
    {
      id: "b3l4-full-short",
      title: {
        es: "Полная и краткая форма прилагательных (полная=определение, краткая=сказуемое)",
        en: "Full and short form of adjectives (full=attribute, short=predicate)",
      },
      ruleStructured: {
        lead: {
          es: "Todo adjetivo cualitativo ruso tiene DOS formas. La ПОЛНАЯ forma es la declinada (con terminaciones -ый/-ий/-ая/-ое/-ые): «красивый город», «красивая девушка», «красивое озеро», «красивые цветы»; funciona sobre todo como ОПРЕДЕЛЕНИЕ (atributo, antes o después del sustantivo, concordada en género/número/caso). La КРАТКАЯ forma se obtiene SUPRIMIENDO la terminación de la plena: m → cero (красивый → красив), f → -а (красивая → красива), n → -о (красивое → красиво), pl → -ы/-и (красивые → красивы); SOLO existe en nominativo (no se declina), concuerda solo en género+número (sin caso), y funciona como СКАЗУЕМОЕ (predicado): «Город красив» (каков?), «Девушка красива» (какова?), «Озеро красиво» (каково?), «Цветы красивы» (каковы?). Para los tiempos pasado y futuro se añade «был/была/было/были» y «будет/будут»: «Город был красив», «Город будет красив». La краткая forma rige complementos en casos FIJOS: богат/беден чем?(5), известен кому?(3)/чем?(5), доволен кем?/чем?(5), равен чему?(3), нужен/должен кому?(3).",
          en: "Every qualitative Russian adjective has TWO forms. The FULL form is declined (-ый/-ая/-ое/-ые): «красивый город»; functions as an ATTRIBUTE (attribute, agrees in gender/number/case). The SHORT form is obtained by DROPPING the full ending: m → zero (красив), f → -а (красива), n → -о (красиво), pl → -ы (красивы); exists ONLY in nominative (not declined), agrees only in gender+number (no case), and functions as a PREDICATE: «Город красив» (каков?), «Девушка красива» (какова?). For past/future add «был/будет»: «Город был красив». Short form governs FIXED cases: богат чем?(5), известен кому?(3)/чем?(5), доволен чем?(5), равен чему?(3).",
        },
        points: [
          { tag: { es: "полная = определение", en: "full = attribute" }, text: { es: "Declinada, concordada en género/número/caso: «красивый город» (M.И.), «красивому городу» (M.Д.), «красивую девушку» (F.В.). Funciona como atributo: «Москва — очень красивый город», «Мне нравится эта красивая девушка».", en: "Declined, agreed in gender/number/case: «красивый город». Functions as attribute." } },
          { tag: { es: "краткая = сказуемое", en: "short = predicate" }, text: { es: "Solo nominativo, género+número sin caso: «Город красив» (каков?), «Девушка красива» (какова?), «Озеро красиво» (каково?), «Цветы красивы» (каковы?). Como predicado: «Вечером этот город очень красив».", en: "Nominative only, gender+number no case: «Город красив» (каков?). As predicate: «Вечером этот город очень красив»." } },
          { tag: { es: "formación", en: "formation" }, text: { es: "Suprimir la terminación plena: -ый/-ий → ∅ (красивый→красив, великий→велик), -ая → -а (красивая→красива), -ое → -о (красивое→красиво), -ые/-ие → -ы/-и (красивые→красивы, синие→сини). Adjetivos en -нн- pierden una -н-: длинный→длинен, умный→умен, свободный→свободен.", en: "Drop the full ending: -ый/-ий → ∅ (красивый→красив), -ая → -а (красивая→красива), -ое → -о (красивое→красиво), -ые/-ие → -ы/-и. -нн- adjectives lose one -н-: длинный→длинен, умный→умен." } },
          { tag: { es: "tiempos", en: "tenses" }, text: { es: "Presente: la краткая sola («Город красив»). Pasado: был/была/было/были + краткая («Город был красив»). Futuro: будет/будут + краткая («Город будет красив»). El ruso NO usa «ser» en presente: «Город красив» = «la ciudad es bonita» (sin verbo).", en: "Present: short form alone («Город красив»). Past: был + short («Город был красив»). Future: будет + short («Город будет красив»). Russian uses NO «ser» in present: «Город красив» = «the city is beautiful» (no verb)." } },
          { tag: { es: "régimen fijo", en: "fixed government" }, text: { es: "La краткая rige casos: богат/беден чем?(5) («богата нефтью»), известен кому?(3)/чем?(5) («известен миру открытием»), доволен кем?/чем?(5) («доволен ответами»), равен чему?(3) («равен миллиону»), нужен/должен кому?(3) («нужен студенту»). La полная NO rige estos casos como predicado.", en: "Short form governs cases: богат чем?(5), известен кому?(3)/чем?(5), доволен чем?(5), равен чему?(3), нужен кому?(3)." } },
        ],
      },
      rule: {
        es: "El adjetivo cualitativo ruso vive en DOS formas que reparten el trabajo sintáctico. La ПОЛНАЯ forma es la declinada, con sus seis casos y sus tres géneros y dos números: «красивый город» (M.И.), «красивого города» (M.Р.), «красивому городу» (M.Д.), «красивый город» (M.В.), «красивым городом» (M.Т.), «красивом городе» (M.П.); «красивая девушка» (F.И.), «красивую девушку» (F.В.); «красивое озеро» (N.И.); «красивые цветы» (Pl.И.). Funciona sobre todo como ОПРЕДЕЛЕНИЕ (atributo), antes o después del sustantivo, concordada en género, número y caso: «Москва — очень красивый город», «Мне нравится эта красивая девушка», «В комнату вошла высокая, стройная, красивая девушка». La КРАТКАЯ forma se obtiene SUPRIMIENDO la terminación de la plena: el masculino queda con terminación CERO (красивый → красив, новый → нов, великий → велик, свободный → свободен), el femenino añade -а (красивая → красива, новая → нова, великая → велика), el neutro añade -о (красивое → красиво, новое → ново), el plural añade -ы/-и (красивые → красивы, новые → новы, синие → сини). Los adjetivos con sufijo -нн- pierden una -н- en la краткая masculina: «длинный → длинен», «умный → умен», «болезненный → болезнен», «современный → современен», «мужественный → мужествен». La краткая forma SOLO existe en NOMINATIVO: no se declina, concuerda solo en género y número (sin caso), y funciona como СКАЗУЕМОЕ (predicado). La Таблица 2 del libro fija el contraste: полная «красивый город» (какой? — atributo) frente a краткая «Город красив / Город был красив / Город будет красив» (каков? — predicado). La pregunta determina la forma: «какой?» pide полная; «каков? / какова? / каково? / каковы?» pide краткая. Para los tiempos pasado y futuro se añade el verbo «быть» (que en presente NO se usa): «Город был красив» (pasado), «Город будет красив» (futuro), pero «Город красив» (presente, sin verbo). El libro subraya el contraste con ejemplos paralelos: полная como atributo — «Москва — очень красивый город», «Мне нравится эта красивая девушка», «В комнату вошла высокая, стройная, красивая девушка»; краткая como predicado — «Вечером этот город очень красив», «На фотографии девушка была очень красива», «Девушка была высока, стройна, красива». La краткая forma, además, RIGE complementos en casos FIJOS, cosa que la полная como atributo no hace: «Эта страна богата (чем? 5) нефтью и газом» (rica EN petróleo), «Этот учёный известен (кому? 3) всему миру (чем? 5) своим открытием» (conocido PARA el mundo POR su descubrimiento), «Приз был равен (чему? 3) миллиону евро» (igual A un millón), «Преподаватель был доволен (чем? 5) ответами студентов» (contento CON las respuestas). Esta lista de adjetivos con régimen fijo (богат/беден чем?5, известен кому?3/чем?5, доволен кем?/чем?5, равен чему?3, нужен/должен кому?3, согласен с кем?5, похож на кого?4) es la continuación natural de la краткая форма participial del Урок 3 («книга написана», «дом построен»), pero aplicada al adjetivo LÉXICO. La frontera entre полная y краткая es estilística y sintáctica a la vez: la полная puede ser predicado en estilo antiguo o poético («Он был красивый» en lugar de «Он был красив»), pero el ruso moderno prefiere la краткая como predicado. Y algunos adjetivos SOLO tienen краткая forma en predicado: «рад» (contento, «Я рад вас видеть»), «должен» (deudor/obligado, «Я должен идти»), «нужен» (necesario), «готов» (listo). La trampa del hispanohablante: el español usa el adjetivo invariable en su forma «plena» para ambos usos, atributo y predicado («una ciudad bonita» / «la ciudad es bonita»), con el verbo «ser» explícito en presente. El ruso exige: (1) elegir la forma correcta según la función (полная para atributo, краткая para predicado), (2) suprimir el verbo «ser» en presente («Город красив», no *«Город есть красивый» ni *«Город красивый» con predicado pleno, que suena arcaico o poético), (3) memorizar el régimen fijo de las краткие con complemento. El epígrafe de Pushkin del libro lo condensa: «Дика, печальна, молчалива, Как лань лесная боязлива, Она в семье своей родной Казалась девочкой чужой» (Евгений Онегин) — cuatro краткие femeninas seguidas («дика, печальна, молчалива, боязлива») como predicados poéticos.",
        en: "The Russian qualitative adjective lives in TWO forms that split the syntactic work. The FULL form is declined (six cases, three genders, two numbers): «красивый город» (M.И.), «красивого города» (M.Р.); «красивая девушка» (F.И.); «красивые цветы» (Pl.И.). Functions mainly as an ATTRIBUTE, agreed in gender/number/case: «Москва — очень красивый город». The SHORT form is obtained by DROPPING the full ending: m → zero (красивый → красив), f → -а (красивая → красива), n → -о (красивое → красиво), pl → -ы (красивые → красивы). -нн- adjectives lose one -н-: «длинный → длинен», «умный → умен». The short form exists ONLY in NOMINATIVE: not declined, agrees only in gender+number, functions as a PREDICATE: «Город красив» (каков?), «Девушка красива» (какова?), «Озеро красиво» (каково?), «Цветы красивы» (каковы?). For past/future add «был/будет»: «Город был красив». The question determines the form: «какой?» asks full; «каков?» asks short. Short form governs FIXED cases: «богата чем?(5) нефтью», «известен кому?(3) миру», «доволен чем?(5) ответами», «равен чему?(3) миллиону». The full-as-predicate is archaic/poetic; modern Russian prefers the short. Some adjectives have ONLY short form as predicate: «рад», «должен», «нужен», «готов». Trap: Spanish uses the invariable adjective for both uses with explicit «ser» in present; Russian requires: (1) choosing the form by function, (2) suppressing «ser» in present, (3) memorizing the fixed government. Pushkin epigraph: «Дика, печальна, молчалива, боязлива» — four short feminine predicates.",
      },
      why: {
        es: "El español reparte el adjetivo entre dos funciones con la MISMA forma: «una ciudad bonita» (atributo) y «la ciudad es bonita» (predicado). La diferencia es sintáctica (posición y verbo «ser»), no morfológica. El ruso, en cambio, marca la diferencia MORFOLÓGICAMENTE: la полная forma (declinada, con terminación plena) sirve para el atributo; la краткая forma (sin declinar, solo nominativo, con terminación cero o -а/-о/-ы) sirve para el predicado. Es como si el español tuviera una forma especial «*bonit-» para el predicado: «la ciudad *bonit» frente a «la ciudad bonita». La razón histórica es que el ruso conservó la distinción indoeuropea entre el adjetivo atributivo (declinado, concordado en caso) y el adjetivo predicativo (no declinado, solo nominativo), que el latín aún tenía («bonus vir» vs «vir est bonus», aunque el latín ya no distinguía la forma) y que las lenguas romances perdieron al unificar las dos formas en el adjetivo declinado (que el español ya no decline es otra historia, pero la forma es la misma). El ruso conservó la distinción y la hizo productiva: TODO adjetivo cualitativo tiene las dos formas. La otra frontera es el verbo «ser». El español lo exige en presente («la ciudad ES bonita», «él ES alto»), el portugués también («a cidade É bonita»), el inglés también («the city IS beautiful»). El ruso LO SUPRIME en presente: «Город красив» = literalmente «ciudad bonita» (sin verbo), y el oyente entiende «la ciudad es bonita» por el contexto. Solo en pasado («был») y futuro («будет») aparece el verbo «быть». Esto desconcierta al hispanohablante, que siente la frase «Город красив» como incompleta (¿dónde está el verbo?). La respuesta es que la краткая forma del adjetivo, al funcionar como predicado en nominativo, YA marca la predicación: no hace falta verbo. La trampa concreta: el hispanohablante tiende a usar la полная forma como predicado con el verbo «ser» calquado del español: *«Город есть красивый» (el «есть» es arcaico, se reserva para la definición filosófica «Бог есть любовь»), o peor *«Город красивый» (la полная como predicado sin verbo suena a infantil o a poesía arcaizante: «Он красивый» se oye en habla descuidada o en registro infantil, pero la norma es «Он красив»). La regla práctica: para el predicado en presente, краткая sin verbo («Город красив»); para el predicado en pasado/futuro, был/будет + краткая («Город был красив / будет красив»). Y la tercera trampa: el régimen fijo de las краткие. El español rige sus complementos con preposiciones («rico EN», «contento CON», «igual A», «conocido POR»); el ruso rige con casos sin preposición (богат чем? Т.(5) — instrumental sin «en»; доволен чем? Т.(5) — sin «con»; равен чему? Д.(3) — sin «a»; известен кому? Д.(3) — sin «a») o con preposición + caso (похож на кого? В.(4) — «parecido A», согласен с кем? Т.(5) — «de acuerdo CON»). Hay que memorizar cada adjetivo con su caso, porque el español no predice el caso ruso: «rico en» → Т.(5) (богат чем?), no Д.(3); «contento con» → Т.(5) (доволен чем?), no «с + Т.(5)»; «igual a» → Д.(3) (равен чему?), no «к + Д.(3)». La lista del libro es: богат/беден чем?(5), известен кому?(3)/чем?(5), доволен кем?/чем?(5), равен чему?(3). El texto «Татьянин день» del libro satura el uso de краткие en la narración: «студенты были уже свободны от занятий, веселы и беззаботны» (tres краткие plurales como predicados coordinados), «московские улицы не были так шумны и веселы, как в этот день» (dos краткие con «так... как» comparativo), «напиток экологически чист, недорог, вкусен и очень полезен» (cuatro краткие como predicados publicitarios). El epígrafe de Pushkin «Дика, печальна, молчалива, боязлива» es la condensación literaria del mismo mecanismo.",
        en: "Spanish splits the adjective between two functions with the SAME form: «una ciudad bonita» (attribute) and «la ciudad es bonita» (predicate). The difference is syntactic (position and verb «ser»), not morphological. Russian marks the difference MORPHOLOGICALLY: the full form (declined) serves the attribute; the short form (not declined, nominative only) serves the predicate. The historical reason is that Russian preserved the Indo-European distinction between the attributive adjective (declined, agreed in case) and the predicative adjective (not declined, nominative only), which Romance languages lost by unifying the two forms. The other frontier is the verb «ser». Spanish requires it in present («la ciudad ES bonita»); Russian SUPPRESSES it: «Город красив» = literally «city beautiful» (no verb). This disconcerts the Spanish speaker, who feels the sentence as incomplete. The answer is that the short form of the adjective, functioning as a predicate in nominative, already marks predication: no verb needed. Concrete trap: the learner tends to use the full form as predicate with the verb «ser» calqued: *«Город есть красивый» (archaic) or *«Город красивый» (sounds childish/archaic-poetic); the norm is «Город красив». Practical rule: for present predicate, short without verb; for past/future, был/будет + short. Third trap: the fixed government of short adjectives. Spanish governs with prepositions («rico EN», «contento CON»); Russian governs with cases without preposition (богат чем? Т.(5), доволен чем? Т.(5), равен чему? Д.(3)). Must memorize each adjective with its case. The «Татьянин день» text saturates short forms: «студенты были свободны, веселы и беззаботны», «напиток чист, недорог, вкусен и полезен».",
      },
      table: {
        caption: {
          es: "Таблица 2 · Полная forma (определение) ↔ Краткая forma (сказуемое)",
          en: "Table 2 · Full form (attribute) ↔ Short form (predicate)",
        },
        headers: [
          { es: "género/número", en: "gender/number" },
          { es: "полная (какой?)", en: "full (какой?)" },
          { es: "краткая (каков?)", en: "short (каков?)" },
          { es: "ejemplo predicado", en: "predicate example" },
        ],
        rows: [
          { label: { es: "masc.", en: "masc." }, cells: ["красивый город", "красив", "Город красив. / был красив. / будет красив."] },
          { label: { es: "fem.", en: "fem." }, cells: ["красивая девушка", "красива", "Девушка красива. / была красива."] },
          { label: { es: "neut.", en: "neut." }, cells: ["красивое озеро", "красиво", "Озеро красиво. / было красиво."] },
          { label: { es: "plural", en: "plural" }, cells: ["красивые цветы", "красивы", "Цветы красивы. / будут красивы."] },
          { label: { es: "-нн- → -н-", en: "-нн- → -н-" }, cells: ["длинный, умный, свободный", "длинен, умен, свободен", "Путь длинен. Студент умен."] },
          { label: { es: "régimen чем?(5)", en: "government чем?(5)" }, cells: ["богатая (страна)", "богата", "Страна богата нефтью и газом."] },
          { label: { es: "régimen кому?(3)", en: "government кому?(3)" }, cells: ["известный (учёный)", "известен", "Учёный известен всему миру."] },
          { label: { es: "régimen чем?(5)", en: "government чем?(5)" }, cells: ["довольный (преподаватель)", "доволен", "Преподаватель доволен ответами."] },
          { label: { es: "régimen чему?(3)", en: "government чему?(3)" }, cells: ["равный (приз)", "равен", "Приз был равен миллиону евро."] },
          { label: { es: "solo краткая", en: "short only" }, cells: ["— (рад, должен, нужен, готов)", "рад, должен, нужен, готов", "Я рад вас видеть. Я должен идти."] },
        ],
      },
      examples: [
        { ru: "Город красив. / Город был красив. / Город будет красив.", es: "La ciudad es bonita. / La ciudad era bonita. / La ciudad será bonita.", en: "The city is beautiful. / The city was beautiful. / The city will be beautiful." },
        { ru: "Девушка была высока, стройна, красива. (Что можно сказать об этой девушке?)", es: "La chica era alta, esbelta y bonita. (¿Qué se puede decir de esta chica?)", en: "The girl was tall, slim and beautiful. (What can be said about this girl?)" },
        { ru: "Эта страна богата нефтью и газом. / Этот учёный известен всему миру своим открытием.", es: "Este país es rico en petróleo y gas. / Este científico es conocido en todo el mundo por su descubrimiento.", en: "This country is rich in oil and gas. / This scientist is known to the whole world for his discovery." },
        { ru: "Приз, который получил победитель, был равен миллиону евро. / Преподаватель был доволен ответами студентов.", es: "El premio que recibió el ganador era igual a un millón de euros. / El profesor estaba contento con las respuestas de los estudiantes.", en: "The prize the winner received was equal to a million euros. / The teacher was satisfied with the students' answers." },
        { ru: "Дика, печальна, молчалива, как лань лесная боязлива, она в семье своей родной казалась девочкой чужой. (А.С. Пушкин)", es: "Salvaje, triste, silenciosa, tímida como una corza del bosque, en su propia familia parecía una niña ajena. (A.S. Pushkin)", en: "Wild, sad, silent, timid as a forest doe, in her own family she seemed a stranger girl. (A.S. Pushkin)" },
        { ru: "Студенты были уже свободны от занятий, веселы и беззаботны. / Напиток экологически чист, недорог, вкусен и очень полезен.", es: "Los estudiantes ya estaban libres de clases, alegres y despreocupados. / La bebida es ecológicamente pura, barata, sabrosa y muy sana.", en: "The students were already free from classes, cheerful and carefree. / The drink is ecologically pure, inexpensive, tasty and very healthy." },
      ],
      microCheck: [
        {
          prompt: { es: "Forma la forma corta.", en: "Form the short form." },
          ru: "длинный → ___",
          options: ["длинен", "длинн", "длинный", "длиненый"],
          answer: "длинен",
          explanation: { es: "Los adjetivos en -нн- pierden una -н-: «длинный → длинен», «умный → умен».", en: "-нн- adjectives lose one -н-: «длинный → длинен», «умный → умен»." },
          trap: { es: "Trampa: no es *длинн (quedan dos consonantes seguidas) ni *длинный (eso es la полная).", en: "Trap: not *длинн nor *длинный (that is the full form)." },
        },
        {
          prompt: { es: "Completa: «La ciudad es bonita».", en: "Complete: 'The city is beautiful'." },
          ru: "Город ___",
          options: ["красив", "красивый", "есть красивый", "красивый есть"],
          answer: "красив",
          explanation: { es: "Predicado en presente = краткая sin verbo: «Город красив» (no «есть», no полная).", en: "Present predicate = short form without verb: «Город красив»." },
          trap: { es: "Trampa: «Город красивый» suena infantil/poético; «Город есть красивый» es arcaico.", en: "Trap: «Город красивый» sounds childish/poetic; «Город есть красивый» is archaic." },
        },
        {
          prompt: { es: "Completa con «mundo» y «descubrimiento».", en: "Complete with 'world' and 'discovery'." },
          ru: "Учёный известен ___.",
          options: ["миру / открытием", "мир / открытие", "мира / открытия", "миру / открытия"],
          answer: "миру / открытием",
          explanation: { es: "«известен кому?(3) / чем?(5)»: «известен миру открытием» = conocido por el mundo por su descubrimiento.", en: "«известен кому?(3) / чем?(5)»: «известен миру открытием»." },
          trap: { es: "Trampa: el español «conocido POR» no es «по + П.(6)»; es caso directo Д.(3) (a quién) y Т.(5) (por qué).", en: "Trap: Spanish «conocido POR» is not «по + П.(6)»; it is dative Д.(3) and instrumental Т.(5)." },
        },
      ],
    },

    // ---- 4.5 Выражение определительных отношений в простом предложении (Таблица 3) ----
    {
      id: "b3l4-attribute-simple",
      title: {
        es: "Выражение определительных отношений в простом предложении (Таблица 3: TODAS las vías de «какой?»)",
        en: "Attributive relations in a simple sentence (Table 3: ALL ways to express «какой?»)",
      },
      ruleStructured: {
        lead: {
          es: "El ruso dispone de MÚLTIPLES vías para expresar «какой? / какая? / какое? / какие?» (el atributo de un sustantivo) en una simple frase, sin recurrir a la subordinada. La Таблица 3 del libro las cataloga: (1) adjetivos concordados («современная наука»), (2) местоимения («вся группа, каждый человек»), (3) порядковые числительные («первый, второй курс»), (4) причастия действительные/страдательные («любящие родители, написанное письмо»); (5) otro sustantivo en Р.(2) («библиотека университета, факультет генетики»); (6) preposición + Р.(2): из («упражнение из учебника, фото из альбома»), с («девушка с картины, книга с выставки»), без («книга без картинок, стихи без перевода»), для («альбом для фотографий, книга для чтения»); (7) sustantivo en Д.(3) («памятник А.С. Пушкину, подарок другу») y по + Д.(3) («учебники по русскому языку, книга по искусству»); (8) с + Т.(5) («статья с фотографиями, девушка с голубыми глазами, человек с бородой»); (9) в + П.(6) («книга в мягкой обложке, торт в большой коробке»), на + П.(6) («девушки на фотографии, книга на русском языке»), о + П.(6) («стихотворение о любви, сообщение о погоде»); (10) sustantivo + infinitivo («традиция собираться всей семьёй, привычка курить трубку, предложение поехать на море»).",
          en: "Russian has MULTIPLE ways to express «какой?» (the attribute of a noun) in a single sentence, without subordination. Table 3 catalogs them: (1) agreed adjectives («современная наука»), (2) pronouns («вся группа»), (3) ordinal numerals («первый курс»), (4) participles («любящие родители»); (5) another noun in genitive Р.(2) («библиотека университета»); (6) preposition + Р.(2): из, с, без, для; (7) noun in dative Д.(3) and по + Д.(3); (8) с + instrumental Т.(5) («девушка с голубыми глазами»); (9) в/на/о + prepositional П.(6) («книга на русском языке»); (10) noun + infinitive («традиция собираться всей семьёй»).",
        },
        points: [
          { tag: { es: "concordadas", en: "agreed" }, text: { es: "Adjetivos, pronombres, numerales ordinales y причастия CONCUERDAN con el sustantivo en género, número y caso: «современная наука» (F.И.), «каждому человеку» (Д.3), «первого курса» (Р.2), «любящих родителей» (Р.2).", en: "Adjectives, pronouns, ordinals and participles AGREE with the noun in gender/number/case." } },
          { tag: { es: "sust. en Р.(2)", en: "noun in gen.(2)" }, text: { es: "Sin preposición: «библиотека университета» (la biblioteca DE la universidad), «факультет генетики», «улицы Москвы». Equivale al español «de + sust.» posesivo/cualitativo.", en: "Without preposition: «библиотека университета» (the university's library). Equals Spanish «de + noun»." } },
          { tag: { es: "из/с/без/для + Р.(2)", en: "из/с/без/для + gen.(2)" }, text: { es: "из = procedencia/material («упражнение из учебника, фото из альбома»); с = procedencia/origen («девушка с картины, книга с выставки»); без = ausencia («книга без картинок, стихи без перевода»); для = destinatario («альбом для фотографий, книга для чтения»).", en: "из = source/material; с = origin; без = absence; для = destination." } },
          { tag: { es: "Д.(3) / по+Д.(3)", en: "dat.(3) / по+dat.(3)" }, text: { es: "Sust. en Д.(3) sin preposición: «памятник А.С. Пушкину» (el monumento A Pushkin), «подарок другу». по + Д.(3) = tema/ámbito: «учебники по русскому языку, книга по искусству, статья по экономике».", en: "Noun in dat.(3): «памятник А.С. Пушкину». по + Д.(3) = topic: «учебники по русскому языку»." } },
          { tag: { es: "с + Т.(5)", en: "с + instr.(5)" }, text: { es: "Portador/apariencia/composición: «девушка с голубыми глазами» (de ojos azules), «человек с бородой» (con barba), «человек с сильным характером», «статья с фотографиями». Equivale al español «con + sust.» descriptivo.", en: "Bearer/appearance: «девушка с голубыми глазами» (with blue eyes), «человек с бородой», «статья с фотографиями»." } },
          { tag: { es: "в/на/о + П.(6)", en: "в/на/о + prep.(6)" }, text: { es: "в = formato/contenedor («книга в мягкой обложке, торт в большой коробке»); на = soporte/idioma («девушки на фотографии, книга на русском языке»); о = tema («стихотворение о любви, сообщение о погоде, статья о космосе»).", en: "в = format/container; на = support/language («книга на русском языке»); о = topic («стихотворение о любви»)." } },
          { tag: { es: "суст. + infinitivo", en: "noun + infinitive" }, text: { es: "Sustantivos abstractos + infinitivo: «традиция собираться всей семьёй» (la tradición DE reunirse), «привычка курить трубку», «предложение поехать на море», «желание учиться», «умение слушать».", en: "Abstract noun + infinitive: «традиция собираться всей семьёй» (the tradition of gathering), «привычка курить трубку», «предложение поехать на море»." } },
        ],
      },
      rule: {
        es: "La Таблица 3 del Урок 4 es el inventario más completo de las vías que tiene el ruso para decir «какой?» (qué tipo de) sin recurrir a una subordinada relativa. Es la respuesta a la pregunta: «¿cómo describo un sustantivo en una simple frase?». El ruso ofrece DIEZ estrategias, que el hispanohablante debe conocer todas porque el ruso las alterna según el matiz. La PRIMERA familia son las formas CONCORDADAS, que concuerdan con el sustantivo en género, número y caso: el adjetivo cualitativo o relativo («современная наука», «новая станция метро», «выдающийся учёный»), el pronombre determinativo («вся группа», «каждый человек», «любой факультет», «все книги»), el numeral ordinal («первый, второй курс», «XXI век», «1755 год»), y el причастие действительное o страдательное («любящие родители», «написанное письмо», «построенный университет», «изучаемая проблема»). Las formas concordadas se declinan con el sustantivo y pueden ir antes o después. La SEGUNDA familia es el segundo sustantivo en GENITIVO Р.(2) sin preposición: «библиотека университета» (la biblioteca de la universidad), «факультет генетики» (la facultad de genética), «улицы Москвы» (las calles de Moscú), «здание университета» (el edificio de la universidad). Equivale al español «de + sust.» posesivo, cualitativo o localizador, y es la vía MÁS frecuente para expresar pertenencia o relación sustantivo-a-sustantivo. La TERCERA familia son las preposiciones que rigen Р.(2): «из» (de, procedencia material o local: «упражнение из учебника», «фото из альбома», «студенты из разных стран»); «с» (de, procedencia de una superficie o un evento: «девушка с картины» — la chica del cuadro—, «книга с выставки» — el libro de la exposición—); «без» (sin, ausencia: «книга без картинок» — libro sin ilustraciones—, «стихи без перевода» — poemas sin traducción—); «для» (para, destinatario o finalidad: «альбом для фотографий», «книга для чтения», «подготовительные курсы для молодых людей»). La CUARTA familia es el DATIVO Д.(3) sin preposición, que expresa el destinatario o la persona a quien se dedica algo: «памятник А.С. Пушкину» (el monumento A Pushkin), «подарок другу» (el regalo al amigo), «помощь студентам» (la ayuda a los estudiantes). Y su variante con «по + Д.(3)», que expresa el TEMA o ámbito: «учебники по русскому языку» (manuales DE ruso), «книга по искусству» (libro SOBRE arte), «статья по экономике» (artículo DE economía). La QUINTA familia es «с + Т.(5)» (con + instrumental), que describe al portador de una característica física o la composición: «девушка с голубыми глазами» (chica de ojos azules), «человек с бородой» (hombre con barba), «человек с сильным характером» (hombre de carácter fuerte), «статья с фотографиями» (artículo con fotos), «девушка с картины» podría ser también «с + Т.(5)» si se entiende «con el cuadro», pero el libro lo da como «с + Р.(2)» (procedencia). La SEXTA familia son las preposiciones que rigen П.(6) locativo o temático: «в + П.(6)» (formato, contenedor: «книга в мягкой обложке» — libro de tapa blanda—, «торт в большой коробке» — pastel en una caja grande—); «на + П.(6)» (soporte, idioma: «девушки на фотографии» — las chicas de la foto—, «книга на русском языке» — libro en ruso—, «лекция на английском» — clase en inglés—); «о + П.(6)» (tema: «стихотворение о любви» — poema sobre el amor—, «сообщение о погоде» — boletín sobre el tiempo—, «статья о космосе» — artículo sobre el cosmos—). La SÉPTIMA familia es el sustantivo + INFINITIVO, que expresa la acción propia o el contenido del sustantivo abstracto: «традиция собираться всей семьёй» (la tradición de reunirse toda la familia), «привычка курить трубку» (la costumbre de fumar en pipa), «предложение поехать на море» (la propuesta de ir al mar), «желание учиться» (el deseo de estudiar), «умение слушать» (la habilidad de escuchar), «способность работать» (la capacidad de trabajar). La trampa del hispanohablante es doble. Primera: el español usa «de + sust.» para casi todas estas relaciones («la biblioteca de la universidad», «el manual de ruso», «el poema sobre el amor», «el libro en ruso», «la chica de ojos azules»), y el hispanohablante tiende a calcar con «+ Р.(2)» o con una sola preposición. Pero el ruso DISTINGUE: «de» puede ser Р.(2) sin preposición (библиотека университета), из+Р.(2) (упражнение из учебника), с+Р.(2) (девушка с картины), о+П.(6) (стихотворение о любви), по+Д.(3) (учебники по русскому языку), на+П.(6) (книга на русском языке) — seis vías distintas para el mismo «de» español. La elección depende del matiz: posesivo/cualitativo = Р.(2) sin preposición; procedencia material = из+Р.(2); procedencia de superficie/evento = с+Р.(2); tema = о+П.(6) o по+Д.(3); idioma/soporte = на+П.(6); contenedor = в+П.(6); apariencia/composición = с+Т.(5). Segunda trampa: el español «sobre» (tema) se divide en ruso entre «о + П.(6)» (стихотворение о любви, para temas humanos/afectivos) y «по + Д.(3)» (книга по искусству, для temas académicos/disciplinarios): «libro sobre arte» = «книга по искусству» (no *«о искусстве»), pero «poema sobre el amor» = «стихотворение о любви» (no *«по любви»). Y el español «en» (idioma) = «на + П.(6)» (книга на русском языке), pero «en» (contenedor/formato) = «в + П.(6)» (книга в мягкой обложке): el mismo «en» se divide entre «в» y «на» según el matiz. El ejercicio 19 del libro es la consolidación: «Какие книги тебе нравятся?» admite TODAS las respuestas del catálogo: «все книги, любые книги, книги русских писателей, книги без иллюстраций, книги из букинистического магазина, книги в твёрдой обложке, книги для детей, книги по искусству, книги о природе, книги на русском языке, книги с автографами авторов, книги, написанные современными писателями».",
        en: "Table 3 is the most complete inventory of Russian ways to say «какой?» (what kind of) without subordination. TEN strategies: (1) AGREED forms — adjectives, pronouns, ordinals, participles («современная наука», «вся группа», «первый курс», «любящие родители»); (2) noun in genitive Р.(2) («библиотека университета»); (3) prepositions + Р.(2): из (source), с (origin), без (absence), для (destination); (4) dative Д.(3) («памятник Пушкину») and по + Д.(3) (topic: «учебники по русскому языку»); (5) с + Т.(5) (appearance/composition: «девушка с голубыми глазами»); (6) в/на/о + П.(6): в (format/container), на (support/language), о (topic); (7) noun + infinitive («традиция собираться всей семьёй»). Trap: Spanish «de» splits into six Russian routes — Р.(2) (posesivo), из+Р.(2) (material), с+Р.(2) (surface), о+П.(6) (tema humano), по+Д.(3) (tema académico), на+П.(6) (idioma). Spanish «sobre» splits into о+П.(6) (human) vs по+Д.(3) (academic). Spanish «en» splits into в+П.(6) (container) vs на+П.(6) (language).",
      },
      why: {
        es: "El español describe un sustantivo con una batería limitada de recursos: el adjetivo concordado («una ciencia moderna»), el sintagma preposicional «de + sustantivo» («la biblioteca de la universidad», «el manual de ruso», «el poema sobre el amor», «la chica de ojos azules», «el libro en ruso») y, ocasionalmente, el adjetivo relativo pospuesto («la universidad estatal»). El ruso, en cambio, dispone de DIEZ estrategias morfológicamente marcadas, cada una con una preposición o un caso específico, porque el ruso EXPRESA EN LA FORMA la relación semántica exacta entre el sustantivo núcleo y su atributo. La razón es estructural: el ruso tiene seis casos y un sistema preposicional denso, y los emplea para DISTINGUIR matices que el español confunde en «de», «sobre», «en», «con». El «de» español es el caballo de batalla: el español dice «de» para posesión (la biblioteca DE la universidad), procedencia material (el ejercicio DEL manual), procedencia de superficie (la chica DEL cuadro), tema académico (el manual DE ruso), tema afectivo (el poema DE/sobre el amor), idioma (el libro EN ruso, que ya no es «de»), contenedor (el libro DE tapa blanda). El ruso marca cada uno con una forma distinta: posesivo/cualitativo = Р.(2) sin preposición (библиотека университета); procedencia material = из + Р.(2) (упражнение из учебника); procedencia de superficie/evento = с + Р.(2) (девушка с картины); tema académico/disciplina = по + Д.(3) (учебник по русскому языку); tema afectivo/humano = о + П.(6) (стихотворение о любви); idioma/soporte = на + П.(6) (книга на русском языке); contenedor/formato = в + П.(6) (книга в мягкой обложке); apariencia física = с + Т.(5) (девушка с голубыми глазами). El hispanohablante debe aprender a DESCATEGORIZAR el «de» español y recategorizar en ruso según el matiz: la pregunta clave es «¿qué relación expresa el de?». Si es posesión (A tiene B), Р.(2) sin preposición. Si es procedencia material (hecho de/sacado de), из+Р.(2). Si es procedencia de una superficie o un evento (puesto de/sacado de), с+Р.(2). Si es tema académico o disciplina (sobre, del campo de), по+Д.(3). Si es tema afectivo o narrativo (sobre, acerca de), о+П.(6). Si es idioma o soporte físico (en, sobre), на+П.(6). Si es formato o contenedor (en, de), в+П.(6). Si es apariencia o posesión de característica (con, de), с+Т.(5). La otra trampa es el «con» español descriptivo: «una chica con ojos azules» = «девушка с голубыми глазами» (с + Т.(5)), pero «un hombre con barba» = «человек с бородой» (с + Т.(5)), y «un artículo con fotos» = «статья с фотографиями» (с + Т.(5)). El «con» descriptivo ruso SIEMPRE es с + Т.(5). Pero el «con» instrumental (la herramienta con la que se hace algo) también es Т.(5), con o sin «с»: «писать карандашом» / «писать с карандашом» (escribir con lápiz) — ese es otro uso del Т.(5), no atributivo. Y el «con» acompañante («футбол с друзьями») también es с + Т.(5). Así que с + Т.(5) es polifuncional, y el contexto decide. La tercera trampa es el sustantivo + infinitivo: el español usa «de + infinitivo» («la tradición de reunirse», «la costumbre de fumar»), pero el ruso NO usa preposición: une directamente el sustantivo abstracto y el infinitivo — «традиция собираться», «привычка курить», «предложение поехать», «желание учиться», «умение слушать». La lista de sustantivos que rigen infinitivo directo es larga: традиция, привычка, предложение, желание, умение, способность, решение, необходимость, готовность, возможность. La cuarta trampa es el numeral ordinal: el español usa «primer curso, segundo año» sin concordancia visible (el ordinal es invariable salvo género), pero el ruso CONCUERDA en género, número y caso: «первого курса» (M.Р.2), «первому курсу» (M.Д.3), «пятого января» (M.Р.2 de дата). El ejercicio 20 del libro consolida: «Какой факультет?» → «любой факультет» (pronombre), «Какие учебники?» → «учебники по русскому языку и по математике» (по+Д.3), «Какой компьютер?» → «компьютер с большим монитором» (с+Т.5), «Какой памятник?» → «памятник основателю Ломоносову» (Д.3), «Какую статью?» → «статью об изучении космоса» (о+П.6).",
        en: "Spanish describes a noun with a limited battery: the agreed adjective, the prepositional phrase «de + noun», and occasionally the relative adjective. Russian has TEN morphologically marked strategies, each with a specific preposition or case, because Russian EXPRESSES IN THE FORM the exact semantic relation. The reason is structural: Russian has six cases and a dense prepositional system, and uses them to DISTINGUISH nuances that Spanish confuses in «de», «sobre», «en», «con». The «de» Spanish is the battleground: possession (Р.(2)), material source (из+Р.(2)), surface source (с+Р.(2)), academic topic (по+Д.(3)), affective topic (о+П.(6)), language (на+П.(6)), container (в+П.(6)), appearance (с+Т.(5)). The learner must learn to DECATEGORIZE Spanish «de» and recategorize in Russian by nuance. Other traps: descriptive «con» = с+Т.(5) («девушка с голубыми глазами»); noun + infinitive uses NO preposition («традиция собираться», not *«традиция собираться»); ordinal agrees («первого курса» M.Р.2).",
      },
      table: {
        caption: {
          es: "Таблица 3 · TODAS las vías de expresar «какой?» en простое предложение",
          en: "Table 3 · ALL ways to express «какой?» in a simple sentence",
        },
        headers: [
          { es: "vía", en: "route" },
          { es: "forma", en: "form" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "adjetivo", en: "adjective" }, cells: ["concordado (género/número/caso)", "современная наука, новая станция"] },
          { label: { es: "местоимение", en: "pronoun" }, cells: ["concordado", "вся группа, каждый человек, любой факультет"] },
          { label: { es: "числительное", en: "numeral" }, cells: ["ordinal concordado", "первый, второй курс; XXI век"] },
          { label: { es: "причастие", en: "participle" }, cells: ["concordado действ./страд.", "любящие родители, написанное письмо"] },
          { label: { es: "сущ. Р.(2)", en: "noun gen.(2)" }, cells: ["sin preposición", "библиотека университета, факультет генетики"] },
          { label: { es: "из + Р.(2)", en: "из + gen.(2)" }, cells: ["procedencia material", "упражнение из учебника, фото из альбома"] },
          { label: { es: "с + Р.(2)", en: "с + gen.(2)" }, cells: ["procedencia de superficie/evento", "девушка с картины, книга с выставки"] },
          { label: { es: "без + Р.(2)", en: "без + gen.(2)" }, cells: ["ausencia", "книга без картинок, стихи без перевода"] },
          { label: { es: "для + Р.(2)", en: "для + gen.(2)" }, cells: ["destinatario/finalidad", "альбом для фотографий, книга для чтения"] },
          { label: { es: "сущ. Д.(3)", en: "noun dat.(3)" }, cells: ["destinatario (a quién)", "памятник А.С. Пушкину, подарок другу"] },
          { label: { es: "по + Д.(3)", en: "по + dat.(3)" }, cells: ["tema académico/disciplina", "учебники по русскому языку, книга по искусству"] },
          { label: { es: "с + Т.(5)", en: "с + instr.(5)" }, cells: ["apariencia/composición", "девушка с голубыми глазами, человек с бородой"] },
          { label: { es: "в + П.(6)", en: "в + prep.(6)" }, cells: ["formato/contenedor", "книга в мягкой обложке, торт в большой коробке"] },
          { label: { es: "на + П.(6)", en: "на + prep.(6)" }, cells: ["soporte/idioma", "девушки на фотографии, книга на русском языке"] },
          { label: { es: "о + П.(6)", en: "о + prep.(6)" }, cells: ["tema afectivo/narrativo", "стихотворение о любви, сообщение о погоде"] },
          { label: { es: "сущ. + инф.", en: "noun + inf." }, cells: ["acción propia del sustantivo abstracto", "традиция собираться всей семьёй, привычка курить трубку"] },
        ],
      },
      examples: [
        { ru: "Мне нравятся книги русских писателей, книги без иллюстраций, книги по искусству, книги на русском языке.", es: "Me gustan los libros de escritores rusos, los libros sin ilustraciones, los libros de arte, los libros en ruso.", en: "I like books by Russian writers, books without illustrations, art books, books in Russian." },
        { ru: "В библиотеке университета есть учебники по русскому языку и по математике.", es: "En la biblioteca de la universidad hay manuales de ruso y de matemáticas.", en: "The university library has textbooks on Russian and mathematics." },
        { ru: "Я хотел бы купить компьютер с большим монитором.", es: "Quisiera comprar un ordenador con un monitor grande.", en: "I would like to buy a computer with a large monitor." },
        { ru: "Это памятник основателю Московского университета Ломоносову.", es: "Es el monumento al fundador de la Universidad de Moscú, Lomonósov.", en: "This is the monument to the founder of Moscow University, Lomonosov." },
        { ru: "Традиция собираться всей семьёй в Татьянин день появилась много лет назад.", es: "La tradición de reunirse toda la familia en el Día de Tatiana surgió hace muchos años.", en: "The tradition of the whole family gathering on Tatiana's Day appeared many years ago." },
        { ru: "Девушка с картины смотрела на нас голубыми глазами. / Книга в мягкой обложке лежала на столе.", es: "La chica del cuadro nos miraba con ojos azules. / El libro de tapa blanda estaba sobre la mesa.", en: "The girl from the painting looked at us with blue eyes. / The soft-cover book lay on the table." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «libro de tapa blanda».", en: "Complete: 'soft-cover book'." },
          ru: "книга ___",
          options: ["в мягкой обложке", "из мягкой обложки", "с мягкой обложкой", "по мягкой обложке"],
          answer: "в мягкой обложке",
          explanation: { es: "Formato/contenedor = в + П.(6): «в мягкой обложке».", en: "Format/container = в + prep.(6): «в мягкой обложке»." },
          trap: { es: "Trampa: «de tapa blanda» no es Р.(2) ni с+Т.(5); el formato físico exige в+П.(6).", en: "Trap: physical format requires в + prep.(6)." },
        },
        {
          prompt: { es: "Completa: «manual de ruso».", en: "Complete: 'Russian textbook'." },
          ru: "учебник ___",
          options: ["по русскому языку", "из русского языка", "о русском языке", "русского языка"],
          answer: "по русскому языку",
          explanation: { es: "Tema/disciplina académica = по + Д.(3): «по русскому языку». «о русском языке» sería tema afectivo/narrativo (un libro sobre el idioma ruso).", en: "Academic topic = по + dat.(3). «о русском языке» would be a narrative topic." },
          trap: { es: "Trampa: «de ruso» no es Р.(2) aquí; la disciplina exige по+Д.(3).", en: "Trap: discipline requires по + dat.(3)." },
        },
        {
          prompt: { es: "Completa: «la tradición de reunirse toda la familia».", en: "Complete: 'the tradition of the whole family gathering'." },
          ru: "традиция ___",
          options: ["собираться всей семьёй", "собирания всей семьёй", "к собиранию всей семьёй", "о собирании всей семьёй"],
          answer: "собираться всей семьёй",
          explanation: { es: "Sustantivo abstracto + INFINITIVO directo, sin preposición: «традиция собираться всей семьёй».", en: "Abstract noun + INFINITIVE directly, no preposition: «традиция собираться всей семьёй»." },
          trap: { es: "Trampa: el español usa «de + infinitivo», pero el ruso NO usa preposición entre el sustantivo y el infinitivo.", en: "Trap: Spanish uses «de + infinitive», Russian uses NO preposition." },
        },
      ],
    },

    // ---- 4.6 Выражение определительных отношений в сложном предложении: который + где/куда/откуда/когда ----
    {
      id: "b3l4-attribute-complex",
      title: {
        es: "Определительные в сложном предложении: который (+prep.) + где/куда/откуда/когда",
        en: "Attributive in complex sentence: который (+prep.) + где/куда/откуда/когда",
      },
      ruleStructured: {
        lead: {
          es: "Cuando el atributo es demasiado complejo para una simple frase, el ruso recurre a la ORACIÓN DE RELATIVO con «который» (que). «Который» CONCUERDA con el antecedente en GÉNERO y NÚMERO (feminino si el antecedente es femenino, plural si es plural), pero su CASO lo determina su FUNCIÓN en la subordinada. Así, «который» puede ir en cualquier caso y con cualquier preposición que su función exija: «факультет, на который поступают» (В.4 con «на», porque «поступать на что? В.(4)»), «лаборатории, в которых проводят эксперименты» (П.6 con «в», porque «проводить в чём? П.(6)»), «Воробьёвы горы, с которых открывается вид» (Р.2 con «с», porque «открываться с чего? Р.(2)»), «школа, из которой переходят» (Р.2 con «из», porque «переходить из чего? Р.(2)»). Además, «который + preposición» tiene CUATRO sinónimos adverbiales: ГДЕ = в котором (donde, en el cual), КУДА = в который (adonde, al cual), ОТКУДА = из которого (de donde, del cual), КОГДА = в которое (cuando, en el cual, para tiempo). El libro los ejercita con transformaciones bidireccionales: «факультет, на который поступают» = «факультет, куда поступают»; «лаборатории, в которых учатся» = «лаборатории, где учатся».",
          en: "When the attribute is too complex for a simple phrase, Russian uses the RELATIVE CLAUSE with «который» (that/which). «Который» AGREES with the antecedent in GENDER and NUMBER, but its CASE is determined by its FUNCTION in the subordinate clause. It can take any case and any preposition: «факультет, на который поступают» (В.4 with «на»), «лаборатории, в которых проводят эксперименты» (П.6 with «в»), «Воробьёвы горы, с которых открывается вид» (Р.2 with «с»). Additionally, «который + preposition» has FOUR adverbial synonyms: ГДЕ = в котором (where), КУДА = в который (to where), ОТКУДА = из которого (from where), КОГДА = в которое (when, for time). Bidirectional transformations: «факультет, на который поступают» = «факультет, куда поступают».",
        },
        points: [
          { tag: { es: "concordancia género+número", en: "agreement gender+number" }, text: { es: "«который» concuerda con el antecedente en género y número: «девушка, которАЯ...» (F.), «город, которЫЙ...» (M.), «озеро, которОЕ...» (N.), «цветы, которЫЕ...» (Pl.).", en: "«который» agrees with the antecedent in gender and number: «девушка, которАЯ...» (F), «город, которЫЙ...» (M)." } },
          { tag: { es: "caso por función", en: "case by function" }, text: { es: "El CASO de «который» lo decide su función en la subordinada, NO el antecedente: «книга, которую я читаю» (В.4, objeto directo), «книга, о которой я говорю» (П.6 con «о»), «книга, которой я доволен» (Т.5 con «доволен чем?»).", en: "The CASE of «который» is decided by its function in the subordinate, NOT the antecedent: «книга, которую я читаю» (В.4), «книга, о которой я говорю» (П.6)." } },
          { tag: { es: "+ preposición", en: "+ preposition" }, text: { es: "Si la función exige preposición, va antes de «который»: «на который» (поступать на что? В.4), «в котором» (учиться в чём? П.6), «с которого» (открыться с чего? Р.2), «из которой» (перейти из чего? Р.2), «для которого» (работать для кого? Р.2).", en: "If the function requires a preposition, it goes before «который»: «на который», «в котором», «с которого», «из которой», «для которого»." } },
          { tag: { es: "где = в котором", en: "где = в котором" }, text: { es: "«где» (donde) sustituye a «в котором / в которой / в которых» (locación): «город, где основал фабрику» = «город, в котором основал фабрику»; «лаборатории, где проводят эксперименты» = «в которых».", en: "«где» (where) replaces «в котором» (location): «город, где основал фабрику» = «в котором»." } },
          { tag: { es: "куда = в который", en: "куда = в который" }, text: { es: "«куда» (adonde) sustituye a «в который / в которую» (destino locativo, В.4 con «в»): «университет, куда поехал» = «в который поехал»; «факультет, куда поступают» = «на который поступают» (nota: «куда» cubre también «на который»).", en: "«куда» (to where) replaces «в который» (locative destination): «университет, куда поехал» = «в который»." } },
          { tag: { es: "откуда = из которого", en: "откуда = из которого" }, text: { es: "«откуда» (de donde) sustituye a «из которого / из которой» (procedencia, Р.2 con «из»): «деревня, откуда ушёл Ломоносов» = «из которой ушёл»; «школа, из которой переходят» = «откуда переходят».", en: "«откуда» (from where) replaces «из которого» (origin): «деревня, откуда ушёл Ломоносов» = «из которой»." } },
          { tag: { es: "когда = в которое", en: "когда = в которое" }, text: { es: "«когда» (cuando) sustituye a «в которое / в которую» para antecedentes TEMPORALES (день, время, год, век): «день, когда познакомился» = «в который познакомился»; «в то время, когда жил в Германии» = «в которое жил».", en: "«когда» (when) replaces «в которое» for TEMPORAL antecedents (день, время, год): «день, когда познакомился» = «в который»." } },
        ],
      },
      rule: {
        es: "La oración de relativo rusa con «который» es la herramienta universal para expandir un atributo más allá de lo que una simple frase puede contener. «Который» es un pronombre relativo que funciona como NEXO entre la oración principal y la subordinada, y su comportamiento morfológico tiene DOS reglas que el hispanohablante debe fijar mecánicamente. PRIMERA: «который» CONCUERDA con el antecedente en GÉNERO y NÚMERO. Si el antecedente es «девушка» (F.И.), el relativo es «которАЯ»; si es «город» (M.И.), «которЫЙ»; si es «озеро» (N.И.), «которОЕ»; si es «цветы» (Pl.И.), «которЫЕ». Esta concordancia es de género y número, y es FIJA: no cambia por más que el caso varíe. SEGUNDA: el CASO de «который» lo determina su FUNCIÓN dentro de la subordinada, NO el antecedente. Este es el punto donde el hispanohablante falla, porque el español «que» es invariable. El ruso declina «который» según su papel en la subordinada: «книга, КОТОРУЮ я читаю» (acusativo В.(4), porque es objeto directo de «читать»); «книга, О КОТОРОЙ я говорю» (preposicional П.(6) con «о», porque «говорить о чём? П.(6)»); «книга, КОТОРОЙ я доволен» (instrumental Т.(5), porque «доволен чем? Т.(5)»); «книга, КОТОРАЯ лежит на столе» (nominativo И.(1), porque es sujeto de «лежит»); «книга, ОТ КОТОРОЙ я получил информацию» (genitivo Р.(2) con «от», porque «получить от чего? Р.(2)»); «книга, ДЛЯ КОТОРОЙ я работаю» (genitivo Р.(2) con «для»). Cuando la función en la subordinada exige una preposición, esta va SIEMPRE antes de «который» en el caso correspondiente: «на который» (поступать на что? В.(4)), «в котором» (учиться в чём? П.(6)), «с которого» (открыться с чего? Р.(2)), «из которой» (перейти из чего? Р.(2)), «о котором» (говорить о ком? П.(6)), «для которого» (работать для кого? Р.(2)), «к которому» (подойти к кому? Д.(3)). El libro ilustra el mecanismo con cinco frases-modelo sobre Ломоносов (pág 110): «Маленькая деревня, ОТКУДА (=из которой) Ломоносов ушёл учиться, находилась на Севере»; «Университет, КУДА (=в который) поехал Ломоносов, находился в Марбурге»; «Город, ГДЕ (=в котором) Ломоносов основал фабрику, переименовали в Ломоносов»; «В то время, КОГДА (=в которое) Ломоносов жил в Германии, он познакомился со своей будущей женой»; «Первая химическая лаборатория, КОТОРУЮ создал Ломоносов, начала работать в Петербурге». Estas cinco frases muestran los CUATRO sinónimos adverbiales que pueden sustituir a «который + preposición»: ГДЕ = в/на котором (donde, locación en П.(6)), КУДА = в/на который (adonde, destino en В.(4) con «в» o «на»), ОТКУДА = из/с которого (de donde, procedencia en Р.(2) con «из» o «с»), КОГДА = в которое (cuando, para antecedentes temporales como «день, время, год, век, эпоха»). La transformación bidireccional es el ejercicio central del libro (pág 111): sustituir «который + prep.» por el adverbio y viceversa. «Центр международного образования МГУ — это факультет, НА КОТОРЫЙ поступают студенты» → «...факультет, КУДА поступают студенты». «Курсы, НА КОТОРЫХ будут учиться молодые люди» → «...ГДЕ будут учиться». «Места, НА КОТОРЫЕ поступили школьники» → «...КУДА поступили». «Лаборатории, В КОТОРЫХ проводят эксперименты» → «...ГДЕ проводят». «День открытых дверей — это день, В КОТОРЫЙ получают информацию» → «...КОГДА получают». «Главное здание находится на Воробьёвых горах, С КОТОРЫХ открывается вид» (no sustituible por adverbio, porque «с» no es locativa simple). «Сессия — это время, В КОТОРОЕ сдают экзамены» → «...КОГДА сдают». Y la transformación inversa: «дом, ГДЕ жил Васнецов» → «дом, В КОТОРОМ жил»; «магазины, ГДЕ можно купить продукты» → «В КОТОРЫХ»; «город, ОТКУДА приехала семья Чехова» → «ИЗ КОТОРОГО»; «сад, ГДЕ было много цветов» → «В КОТОРОМ»; «дом, КУДА приезжали друзья» → «В КОТОРЫЙ» o «К КОТОРОМУ» (según el matiz: «в» = entrar en, «к» = llegar a). La trampa del hispanohablante es triple. PRIMERA: el español «que» es invariable, y el hispanohablante tiende a dejar «который» sin declinar: *«книга, который я читаю» (debe ser «которую», В.(4) F.). La regla mecánica es: identificar la función del relativo en la subordinada (sujeto, objeto directo, objeto preposicional, etc.) y poner el caso correspondiente, concordando género+número con el antecedente. SEGUNDA: la preposición va ANTES de «который», no después como en español («la casa en que vivo» = «дом, в котором я живу», no *«дом, который в я живу» ni *«дом, в который я живу» si el verbo rige П.(6)). La preposición y el caso deben COINCIDIR con el régimen del verbo de la subordinada. TERCERA: la elección entre «который + prep.» y el adverbio (где/куда/откуда/когда) es estilística y semántica: el adverbio es más comprimido y más frecuente en habla; «который + prep.» es más explícito y se prefiere en registro escrito cuando se necesita precisar el caso. Pero hay CONTEXTOS donde solo «который» es posible: cuando la preposición no es locativa (с = «de la superficie», но «открывается с гор» no se sustituye por «откуда»), o cuando el antecedente es persona y el verbo rige Д.(3) con «к» («человек, к которому я обратился» no se sustituye por adverbio). Los cuatro adverbios где/куда/откуда/когда son estrictamente locativos (los tres primeros) o temporales (el cuarto), y solo sustituyen a «в/на + который (П.6 o В.4)», «из/с + который (Р.2)» y «в + который (П.6 temporal)». La frontera entre «который» y «который + prep. = adverbio» es la frontera entre la sintaxis precisa (caso marcado) y la sintaxis comprimida (adverbio invariable).",
        en: "The Russian relative clause with «который» is the universal tool to expand an attribute beyond a simple phrase. «Который» has TWO morphological rules. FIRST: it AGREES with the antecedent in GENDER and NUMBER: «девушка, которАЯ...» (F), «город, которЫЙ...» (M), «озеро, которОЕ...» (N), «цветы, которЫЕ...» (Pl). SECOND: its CASE is determined by its FUNCTION in the subordinate clause, NOT the antecedent: «книга, КОТОРУЮ я читаю» (В.4, direct object), «книга, О КОТОРОЙ я говорю» (П.6 with «о»), «книга, КОТОРОЙ я доволен» (Т.5). Preposition goes BEFORE «который»: «на который», «в котором», «с которого», «из которой». Four adverbial synonyms: ГДЕ=в котором, КУДА=в/на который, ОТКУДА=из/с которого, КОГДА=в которое (temporal). Bidirectional transformations: «факультет, на который поступают» = «куда поступают»; «лаборатории, в которых учатся» = «где учатся»; «день, в который получают информацию» = «когда получают». Triple trap: (1) Spanish «que» is invariable, learner leaves «который» undeclined (*«книга, который я читаю» → must be «которую»); (2) preposition goes BEFORE «который», not after; (3) adverb (где/куда/откуда/когда) is more compressed, but only replaces locative/temporal «в/на/из/с + который» — non-locative prepositions (с «de superficie», к, о, для) require «который + prep.».",
      },
      why: {
        es: "El español tiene un pronombre relativo invariable, «que», que sirve para todas las funciones y todos los antecedentes: «el libro QUE leo», «la chica QUE vino», «la casa EN QUE vivo», «el tema DE QUE hablo», «el amigo CON QUE salgo» (o «con el que», más explícito). La única variación es el relativo «cuyo» para la posesión («el amigo cuyo hermano vino») y los relativos «donde, adonde, de donde, cuando» para el lugar y el tiempo. El ruso tiene un sistema MÁS RIGUROSO: el pronombre relativo «который» se declina por género, número y caso, y su caso refleja EXACTAMENTE su función en la subordinada, mientras que el español «que» deja la función implícita. La razón es estructural: el ruso marcó en el relativo la doble información (concordancia con el antecedente en género+número + caso por función en la subordinada), mientras que el español perdió la declinación y dejó el relativo invariable, descargando la información en el verbo y el contexto. Por eso el hispanohablante debe aprender a DECLINAR «который» en cada frase: la pregunta clave es «¿qué función hace el relativo en la subordinada?». Si es sujeto (la casa que está en la colina), nominativo И.(1): «дом, который стоит на холме». Si es objeto directo (el libro que leo), acusativo В.(4): «книгу, которую я читаю». Si es objeto preposicional (el tema del que hablo), preposicional П.(6) con «о»: «тема, о которой я говорю». Si es complemento de instrumento (el libro con el que estoy contento), instrumental Т.(5): «книга, которой я доволен». Si es complemento de destinatario (el amigo al que me acerco), dativo Д.(3) con «к»: «человек, к которому я подошёл». La segunda frontera es la preposición: el español puede posponerla al relativo («la casa en que vivo», «el tema de que hablo», «el amigo con que salgo») o anteponerla al relativo enfático («la casa en la que vivo», «el amigo con el que salgo»). El ruso SIEMPRE antepone la preposición: «дом, в котором я живу» (no *«дом, который в я живу»), «человек, с которым я дружу» (no *«человек, который с я дружу»). La preposición y el caso de «который» deben coincidir con el régimen del verbo de la subordinada: «жить в чём? П.(6)» → «в котором»; «дружить с кем? Т.(5)» → «с которым»; «подойти к кому? Д.(3)» → «к которому»; «говорить о ком? П.(6)» → «о котором»; «работать для кого? Р.(2)» → «для которого»; «получить от кого? Р.(2)» → «от которого». La tercera frontera es la sustitución por adverbios. El español usa «donde, adonde, de donde, cuando» para el lugar y el tiempo, y «que» para todo lo demás. El ruso tiene exactamente los cuatro adverbios equivalents: ГДЕ (donde = en el cual, locativo П.(6) con «в/на»), КУДА (adonde = al cual, direccional В.(4) con «в/на»), ОТКУДА (de donde = del cual, procedente Р.(2) con «из/с»), КОГДА (cuando = en el cual, temporal П.(6) con «в» para antecedentes como «день, время, год, век, эпоха»). Estos cuatro adverbios son IN VARIABLES (no se declinan) y sustituyen a «который + preposición locativa/temporal» cuando el contexto lo permite. La elección entre «который + prep.» y el adverbio es estilística: el adverbio es más comprimido y frecuente en habla; «который + prep.» es más explícito y se prefiere en registro escrito o cuando se necesita precisión. PERO hay contextos donde solo «который» es posible: cuando la preposición NO es locativa/temporal (с «de superficie» en «открыться с гор», к «a persona» en «подойти к человеку», о «sobre tema» en «говорить о теме», для «para» en «работать для факультета»), el adverbio NO sirve y hay que usar «который + prep.». La trampa concreta: el hispanohablante dice «la casa donde vivo» y quiere decir «дом, где я живу» (correcto) o «дом, в котором я живу» (también correcto), pero NO puede decir *«дом, который я живу» (sin preposición) ni *«дом, в что я живу». Y «el amigo con quien hablo» = «друг, с которым я говорю» (no *«друг, где я говорю» — «donde» no vale para persona ni para «con»). Los cinco ejemplos del libro sobre Ломоносов son la consolidación perfecta porque cubren los cuatro adverbios y el «который» en acusativo: «деревня, ОТКУДА ушёл» (= «из которой»), «университет, КУДА поехал» (= «в который»), «город, ГДЕ основал фабрику» (= «в котором»), «время, КОГДА жил» (= «в которое»), «лаборатория, КОТОРУЮ создал» (acusativo, sin adverbio posible).",
        en: "Spanish has an invariable relative pronoun «que» for all functions and antecedents, with «cuyo» for possession and «donde, adonde, cuando» for place/time. Russian has a MORE RIGOROUS system: «который» is declined by gender, number and case, and its case reflects EXACTLY its function in the subordinate. The reason is structural: Russian marked in the relative the double information (agreement with antecedent in gender+number + case by function), while Spanish lost declension and left the relative invariable. The learner must learn to DECLINE «который» in each sentence: the key question is «what function does the relative play in the subordinate?». Subject → nominative; direct object → accusative; prepositional object → П.(6) with «о»; instrumental complement → Т.(5). Second frontier: the preposition ALWAYS goes before «который» (Spanish can postpone it: «la casa en que vivo»). Third frontier: substitution by adverbs. Russian has exactly four: ГДЕ (where = в котором), КУДА (to where = в/на который), ОТКУДА (from where = из/с которого), КОГДА (when = в которое, for temporal antecedents). They are INVARIABLE and replace «который + locative/temporal preposition». The choice is stylistic: adverb is more compressed, «который + prep.» is more explicit. BUT only «который» is possible when the preposition is NOT locative/temporal (с, к, о, для). Concrete trap: «la casa donde vivo» = «дом, где я живу» or «дом, в котором я живу», but NOT *«дом, который я живу» (no preposition). The five Lomonosov examples consolidate: «деревня, ОТКУДА ушёл» (= «из которой»), «университет, КУДА поехал» (= «в который»), «город, ГДЕ основал» (= «в котором»), «время, КОГДА жил» (= «в которое»), «лаборатория, КОТОРУЮ создал» (accusative, no adverb).",
      },
      table: {
        caption: {
          es: "Таблица · «который» declinado por función + sinónimos adverbiales где/куда/откуда/когда",
          en: "Table · «который» declined by function + adverbial synonyms где/куда/откуда/когда",
        },
        headers: [
          { es: "función en subordinada", en: "function in subordinate" },
          { es: "forma de который", en: "form of который" },
          { es: "adverbio sinonónimo", en: "adverbial synonym" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "locación (в чём? П.6)", en: "location (П.6)" }, cells: ["в котором / в которой / в которых", "где", "город, в котором основал фабрику = город, где основал"] },
          { label: { es: "destino (во что? В.4)", en: "destination (В.4)" }, cells: ["в который / в которую / на который", "куда", "университет, в который поехал = университет, куда поехал"] },
          { label: { es: "procedencia (из чего? Р.2)", en: "origin (Р.2)" }, cells: ["из которого / из которой / с которого", "откуда", "деревня, из которой ушёл = деревня, откуда ушёл"] },
          { label: { es: "tiempo (в какое? П.6)", en: "time (П.6)" }, cells: ["в которое / в которую", "когда", "день, в которое познакомился = день, когда познакомился"] },
          { label: { es: "objeto directo (что? В.4)", en: "direct object (В.4)" }, cells: ["которую / который / которое / которые", "(ninguno)", "лаборатория, которую создал"] },
          { label: { es: "sujeto (кто? И.1)", en: "subject (И.1)" }, cells: ["который / которая / которое / которые", "(ninguno)", "книга, которая лежит на столе"] },
          { label: { es: "tema (о чём? П.6)", en: "topic (П.6)" }, cells: ["о котором / о которой / о которых", "(ninguno)", "книга, о которой я говорю"] },
          { label: { es: "destinatario (к кому? Д.3)", en: "addressee (Д.3)" }, cells: ["к которому / к которой / к которым", "(ninguno)", "человек, к которому я подошёл"] },
          { label: { es: "instrumento (чем? Т.5)", en: "instrument (Т.5)" }, cells: ["которым / которой / которыми", "(ninguno)", "книга, которой я доволен"] },
          { label: { es: "finalidad (для кого? Р.2)", en: "purpose (Р.2)" }, cells: ["для которого / для которой", "(ninguno)", "факультет, для которого работаю"] },
        ],
      },
      examples: [
        { ru: "Маленькая деревня, откуда (= из которой) Ломоносов ушёл учиться в Москву, находилась на Севере.", es: "El pequeño pueblo de donde (= del cual) Lomonósov salió a estudiar a Moscú estaba en el Norte.", en: "The small village from which Lomonosov left to study in Moscow was in the North." },
        { ru: "Университет, куда (= в который) поехал Ломоносов, находился в немецком городе Марбурге.", es: "La universidad adonde (= a la cual) fue Lomonósov estaba en la ciudad alemana de Marburgo.", en: "The university to which Lomonosov went was in the German city of Marburg." },
        { ru: "Город, где (= в котором) Ломоносов основал фабрику, переименовали в город Ломоносов.", es: "La ciudad donde (= en la cual) Lomonósov fundó una fábrica fue rebautizada como Lomonósov.", en: "The city where Lomonosov founded a factory was renamed Lomonosov." },
        { ru: "Центр международного образования МГУ — это факультет, на который (= куда) поступают студенты из разных стран.", es: "El Centro de Educación Internacional de la MSU es la facultad a la que (= adonde) ingresan estudiantes de distintos países.", en: "The International Education Center of MSU is the faculty to which students from different countries apply." },
        { ru: "В лабораториях, в которых (= где) студенты проводят эксперименты, работает новейшее оборудование.", es: "En los laboratorios donde (= en los cuales) los estudiantes hacen experimentos funciona el equipo más moderno.", en: "In the laboratories where students conduct experiments, the newest equipment operates." },
        { ru: "Сессия — это время, в которое (= когда) все студенты сдают экзамены. / Первая лаборатория, которую создал Ломоносов, начала работать в Петербурге.", es: "La sesión de exámenes es el tiempo en el que (= cuando) todos los estudiantes hacen exámenes. / El primer laboratorio que creó Lomonósov empezó a funcionar en San Petersburgo.", en: "The exam session is the time when all students take exams. / The first laboratory that Lomonosov created began operating in Petersburg." },
      ],
      microCheck: [
        {
          prompt: { es: "Reescribe con adverbio: «лаборатории, в которых проводят эксперименты».", en: "Rewrite with adverb: «лаборатории, в которых проводят эксперименты»." },
          ru: "лаборатории, ___ проводят эксперименты",
          options: ["где", "куда", "откуда", "когда"],
          answer: "где",
          explanation: { es: "«в котором» (locación П.6) → «где» = en las cuales.", en: "«в котором» (location П.6) → «где» = in which." },
          trap: { es: "Trampa: «куда» sería destino (В.4), no locación; «когда» es temporal.", en: "Trap: «куда» is destination, not location; «когда» is temporal." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "книга, ___ я читаю",
          options: ["которую", "который", "которой", "о которой"],
          answer: "которую",
          explanation: { es: "Objeto directo de «читать» → В.(4) femenino: «которую».", en: "Direct object of «читать» → В.(4) feminine: «которую»." },
          trap: { es: "Trampa: «который» (И.1) sería sujeto; aquí «книгу» es leída, no lee.", en: "Trap: «который» (И.1) would be subject; here the book is read, not reading." },
        },
        {
          prompt: { es: "Reescribe con «который»: «дом, где жил Васнецов».", en: "Rewrite with «который»: «дом, где жил Васнецов»." },
          ru: "дом, ___ жил Васнецов",
          options: ["в котором", "в который", "который", "из которого"],
          answer: "в котором",
          explanation: { es: "«где» = «в котором» (locación П.6 con «в»): «жить в чём? П.(6)».", en: "«где» = «в котором» (location П.6 with «в»)." },
          trap: { es: "Trampa: «в который» (В.4) sería destino («entrar en»), no locación («vivir en»).", en: "Trap: «в который» (В.4) would be destination, not location." },
        },
      ],
    },
  ], // fin subCards

  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b3l4-f1",
      title: { es: "Сравнительная simple: «что?(1) + сравн. (-ее/-е) + [чем + что?(1) | чего?(2)]»", en: "Simple comparative: «noun(1) + comp. (-ее/-е) + [чем + noun(1) | noun(2)]»" },
      patternRu: "{ что?(1) } + { сравн. simple -ее/-е (irreg. лучше/хуже/меньше/больше) } + { чем + что?(1) } ≡ { чего?(2) }",
      pattern: {
        es: "{sustantivo en nominativo И.(1)} + {comparativo simple: -ее/-ей, o -е con mutación (к→ч, г→ж, ст→щ), o irregular (лучше/хуже/меньше/больше)} + {conjunción «чем» + segundo término en И.(1)} ≡ {segundo término en genitivo Р.(2) sin «чем»}",
        en: "{noun in nominative} + {simple comparative: -ее/-ей, or -е with mutation, or irregular} + {«чем» + second term in nominative} ≡ {second term in genitive without «чем»}",
      },
      slots: [
        { es: "что?(1) sustantivo: ночь, день, золото, серебро, алмаз, стекло", en: "noun: ночь, день, золото, серебро, алмаз, стекло" },
        { es: "сравн. simple -ее/-ей: длиннее, важнее, новее, интереснее, быстрее, лучше", en: "comparative -ее/-ей: длиннее, важнее, новее, быстрее, лучше" },
        { es: "сравн. simple -е + mutación: богаче (т→щ), легче (к→ч), ближе (зк→ж), дороже (г→ж), проще (ст→щ), реже (дк→ж), тоньше (к→ш)", en: "comparative -е + mutation: богаче, легче, ближе, дороже, проще" },
        { es: "irregulares: лучше (хороший), хуже (плохой), меньше (маленький), больше (большой)", en: "irregulars: лучше, хуже, меньше, больше" },
        { es: "esquema con чем: «чем + что?(1)» — Ночь длиннее, чем день. (ambos nominativo)", en: "schema with чем: «чем + noun(1)» — Ночь длиннее, чем день." },
        { es: "esquema con Р.(2): «чего?(2)» sin чем — Ночь длиннее дня. (genitivo)", en: "schema with gen.(2): «noun(2)» without чем — Ночь длиннее дня." },
      ],
      examples: [
        { ru: "Зимой в России ночь длиннее, чем день. / Ночь длиннее дня.", es: "En invierno en Rusia la noche es más larga que el día. / La noche es más larga que el día.", en: "In winter in Russia the night is longer than the day." },
        { ru: "Алмаз твёрже, чем стекло. / Алмаз твёрже стекла.", es: "El diamante es más duro que el vidrio. / El diamante es más duro que el vidrio.", en: "Diamond is harder than glass." },
        { ru: "Золото дороже серебра. Мёд полезнее сахара. Самолёт быстрее поезда.", es: "El oro es más caro que la plata. La miel es más sana que el azúcar. El avión es más rápido que el tren.", en: "Gold is more expensive than silver. Honey is healthier than sugar. The plane is faster than the train." },
      ],
    },
    {
      id: "b3l4-f2",
      title: { es: "Превосходная: «самый + прил. | прил. + -ейший/-айший | наи- + irreg.»", en: "Superlative: «самый + adj | adj + -ейший/-айший | наи- + irreg.»" },
      patternRu: "{ самый + прил. (concordado) } | { прил. + -ейший (tras сонор.) / -айший (tras ж/ш/щ/ч + mutación) } | { наи- + irreg. (наилучший, наихудший) }",
      pattern: {
        es: "Tres vías para el superlativo: (a) compuesta con «самый» + adjetivo concordado en género/número/caso (la más frecuente, habla y prensa); (b) simple con sufijo -ейший (tras sonorantes: важнейший, новейший) o -айший con mutación tras ж/ш/щ/ч (богатейший т→щ, величайший к→ч, строжайший г→ж, высочайший к→ч) — registro literario/solemne; (c) prefijo наи- sobre los irregulares (наилучший, наихудший, наименьший, наибольший) — registro solemne.",
        en: "Three routes for the superlative: (a) compound with «самый» + agreed adjective (most frequent); (b) simple with suffix -ейший or -айший with mutation after ж/ш/щ/ч (literary); (c) prefix наи- on irregulars (solemn).",
      },
      slots: [
        { es: "самый + прил. (concordado): самый важный / самая красивая / самое высокое / самые известные", en: "самый + adj (agreed): самый важный / самая красивая / самое высокое" },
        { es: "-ейший (tras sonorantes): важнейший, новейший, сильнейший, интереснейший, красивейший", en: "-ейший: важнейший, новейший, сильнейший, красивейший" },
        { es: "-айший (tras ж/ш/щ/ч + mutación): богатейший (т→щ), величайший (к→ч), строжайший (г→ж), тишайший (х→ш), высочайший (к→ч), кратчайший", en: "-айший with mutation: богатейший, величайший, строжайший, высочайший" },
        { es: "наи- + irreg.: наилучший (хороший), наихудший (плохой), наименьший (маленький), наибольший (большой)", en: "наи- + irreg.: наилучший, наихудший, наименьший, наибольший" },
        { es: "variante formal: наиболее / наименее + прил. (наиболее важный, наименее известный)", en: "formal variant: наиболее / наименее + adj" },
      ],
      examples: [
        { ru: "МГУ считается старейшим российским университетом. (старый → старейший, -ейший)", es: "La Universidad de Moscú es considerada la universidad rusa más antigua.", en: "Moscow University is considered the oldest Russian university." },
        { ru: "Татьянин день — это самый любимый праздник российских студентов. (самый + прил.)", es: "El Día de Tatiana es la fiesta más querida de los estudiantes rusos.", en: "Tatiana's Day is the most beloved holiday of Russian students." },
        { ru: "Ломоносов — один из величайших учёных России. (великий → величайший, -айший к→ч)", es: "Lomonósov es uno de los más grandes científicos de Rusia.", en: "Lomonosov is one of the greatest scientists of Russia." },
        { ru: "Желаю вам наилучших успехов в учёбе! (наи- + лучший)", es: "¡Les deseo los mejores éxitos en sus estudios!", en: "I wish you the best success in your studies!" },
      ],
    },
    {
      id: "b3l4-f3",
      title: { es: "Краткая forma predicado: «сущ.(И.1) + краткая (каков?) + [был/будет] + [чем?(5) | кому?(3)]»", en: "Short form predicate: «noun(1) + short (каков?) + [был/будет] + [instr.(5) | dat.(3)]»" },
      patternRu: "{ сущ.(И.1) } + { краткая форма (какой?→каков?: -ый→∅ / -ая→-а / -ое→-о / -ые→-ы; -нн-→-н-) } + [ был/была/было/были | будет/будут ] + [ чем?(Т.5) | кому?(Д.3) | чему?(Д.3) ]",
      pattern: {
        es: "{sustantivo en nominativo И.(1)} + {forma corta del adjetivo (predicado, solo nominativo, género+número sin caso): m cero (красив→красив), f -а (красива), n -о (красиво), pl -ы (красивы); -нн- pierde una -н- (длинный→длинен, умный→умен)} + [verbo «был/будет» solo en pasado/futuro, NO en presente] + [complemento regido: богат чем? Т.(5), известен кому? Д.(3)/чем? Т.(5), доволен чем? Т.(5), равен чему? Д.(3), нужен кому? Д.(3)]",
        en: "{noun in nominative} + {short adjective form (predicate, nominative only): m zero, f -а, n -о, pl -ы; -нн- loses one -н-} + [«был/будет» only in past/future, NOT present] + [governed complement: богат instr.(5), известен dat.(3)/instr.(5), доволен instr.(5), равен dat.(3)]",
      },
      slots: [
        { es: "сущ. И.(1): Город, Девушка, Озеро, Цветы, Страна, Учёный, Приз, Напиток", en: "noun: Город, Девушка, Озеро, Цветы, Страна, Учёный, Приз" },
        { es: "краткая m (∅): красив, велик, длинен (-нн-→-н-), умен, свободен, богат, известен, доволен, равен, нужен, готов, должен, рад", en: "short m (zero): красив, велик, длинен, умен, богат, известен, доволен" },
        { es: "краткая f (-а): красива, велика, длинна, умна, богата, известна, довольна, равна", en: "short f (-а): красива, велика, длинна, богата, известна" },
        { es: "краткая n (-о): красиво, велико, длинно, богато, известно, довольно, равно", en: "short n (-о): красиво, велико, богато, известно" },
        { es: "краткая pl (-ы): красивы, велики, длинны, богаты, известны, довольны, равны", en: "short pl (-ы): красивы, велики, богаты, известны" },
        { es: "tiempos: presente = краткая sola («Город красив»); pasado = был + краткая («был красив»); futuro = будет + краткая («будет красив»)", en: "tenses: present = short alone; past = был + short; future = будет + short" },
        { es: "régimen fijo: богат/беден чем?(5); известен кому?(3)/чем?(5); доволен кем?/чем?(5); равен чему?(3); нужен/должен кому?(3)", en: "fixed government: богат чем?(5); известен кому?(3)/чем?(5); доволен чем?(5); равен чему?(3)" },
      ],
      examples: [
        { ru: "Город красив. / Город был красив. / Город будет красив.", es: "La ciudad es bonita. / La ciudad era bonita. / La ciudad será bonita.", en: "The city is beautiful. / The city was beautiful. / The city will be beautiful." },
        { ru: "Эта страна богата нефтью и газом. (богата + чем? Т.5)", es: "Este país es rico en petróleo y gas.", en: "This country is rich in oil and gas." },
        { ru: "Учёный известен всему миру своим открытием. (кому? Д.3 + чем? Т.5)", es: "El científico es conocido en todo el mundo por su descubrimiento.", en: "The scientist is known to the whole world for his discovery." },
        { ru: "Приз был равен миллиону евро. / Напиток экологически чист, недорог, вкусен и очень полезен.", es: "El premio era igual a un millón de euros. / La bebida es pura, barata, sabrosa y muy sana.", en: "The prize was equal to a million euros. / The drink is pure, inexpensive, tasty and very healthy." },
      ],
    },
    {
      id: "b3l4-f4",
      title: { es: "Relativa: «сущ., где/куда/откуда/когда (= который + prep. loc./temp.)»", en: "Relative: «noun, где/куда/откуда/когда (= который + loc./temp. prep.)»" },
      patternRu: "{ сущ. (lugar o tiempo) }, { где = в/на котором (П.6) | куда = в/на который (В.4) | откуда = из/с которого (Р.2) | когда = в которое (П.6, temporal) }",
      pattern: {
        es: "{antecedente sustantivo (lugar o tiempo)} + {adverbio relativo invariable}: «где» = «в/на + котором» (locación, П.(6)); «куда» = «в/на + который» (destino, В.(4)); «откуда» = «из/с + которого» (procedencia, Р.(2)); «когда» = «в/на + которое» (tiempo, П.(6), para antecedentes como «день, время, год, век, эпоха»). El adverbio sustituye a «который + preposición locativa/temporal» y es más comprimido y frecuente en habla.",
        en: "{antecedent noun (place or time)} + {invariable relative adverb}: «где» = «в/на + котором» (location); «куда» = «в/на + который» (destination); «откуда» = «из/с + которого» (origin); «когда» = «в/на + которое» (time, for antecedents like «день, время, год»). The adverb replaces «который + locative/temporal preposition».",
      },
      slots: [
        { es: "antecedente lugar: город, университет, деревня, лаборатория, дом, школа, факультет, магазин", en: "place antecedent: город, университет, деревня, лаборатория, дом, школа" },
        { es: "где = в/на котором (П.6): город, где основал фабрику = в котором основал; лаборатории, где проводят эксперименты", en: "где = в/на котором: город, где основал = в котором основал" },
        { es: "куда = в/на который (В.4): университет, куда поехал = в который поехал; факультет, куда поступают = на который поступают", en: "куда = в/на который: университет, куда поехал = в который поехал" },
        { es: "откуда = из/с которого (Р.2): деревня, откуда ушёл = из которой ушёл; школа, откуда переходят = из которой переходят", en: "откуда = из/с которого: деревня, откуда ушёл = из которой ушёл" },
        { es: "antecedente tiempo: день, время, год, век, эпоха, минута", en: "time antecedent: день, время, год, век, эпоха" },
        { es: "когда = в/на которое (П.6 temporal): день, когда познакомился = в который познакомился; время, когда жил в Германии = в которое жил", en: "когда = в/на которое: день, когда познакомился = в который познакомился" },
        { es: "no sustituible por adverbio (preposición no loc./temp.): с которого (открыться с гор), к которому (подойти к человеку), о котором (говорить о теме), для которого (работать для факультета)", en: "not replaceable by adverb: с которого, к которому, о котором, для которого" },
      ],
      examples: [
        { ru: "Маленькая деревня, откуда (= из которой) Ломоносов ушёл учиться, находилась на Севере.", es: "El pequeño pueblo de donde (= del cual) Lomonósov salió a estudiar estaba en el Norte.", en: "The small village from which Lomonosov left to study was in the North." },
        { ru: "Университет, куда (= в который) поехал Ломоносов, находился в Марбурге.", es: "La universidad adonde (= a la cual) fue Lomonósov estaba en Marburgo.", en: "The university to which Lomonosov went was in Marburg." },
        { ru: "Город, где (= в котором) Ломоносов основал фабрику, переименовали в Ломоносов.", es: "La ciudad donde (= en la cual) Lomonósov fundó una fábrica fue rebautizada Lomonósov.", en: "The city where Lomonosov founded a factory was renamed Lomonosov." },
        { ru: "В то время, когда (= в которое) Ломоносов жил в Германии, он познакомился со своей будущей женой.", es: "En la época cuando (= en la cual) Lomonósov vivía en Alemania conoció a su futura esposa.", en: "At the time when Lomonosov lived in Germany he met his future wife." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 4: степени сравнения + полная/краткая форма + определительные отношения",
      en: "Lesson 4 synthesis: degrees of comparison + full/short form + attributive relations",
    },
    paragraphs: [
      {
        es: "El Урок 4 es el урок más SINTÉTICO del Libro 3: cierra la morfología adjetival (степени сравнения + полная/краткая forma) y abre la sintaxis determinativa plena (определительные отношения en простое y сложное предложение). Las СТЕПЕНИ СРАВНЕНИЯ tienen tres grados (положительная, сравнительная, превосходная) y cada uno admite una vía SIMPLE (con sufijo) y una COMPUESTA (con более/самый). La сравнительная simple se forma con -ее/-ей (важнее, новее) o -е con mutación consonántica tras velares y grupos -ст- (богаче, легче, ближе, дороже, проще), más cuatro irregulares totales (лучше, хуже, меньше, больше); la compuesta es более/менее + adj (более важный). La превосходная simple es -ейший/-айший (важнейший, богатейший, величайший), la compuesta es самый + adj (самый важный, самый любимый), y los irregulares forman el superlativo con наи- (наилучший, наихудший). El comparativo se usa en dos esquemas sinónimos: «чем + И.(1)» (Ночь длиннее, чем день) o genitivo Р.(2) sin «чем» (Ночь длиннее дня); y la correlativa «Чем..., тем...» expresa proporcionalidad en сложное предложение. La mutación consonántica del comparativo -е es la misma que la del superlativo -айший: aprender una es aprender la otra (богатый → богаче / богатейший, строгий → строже / строжайший).",
        en: "Lesson 4 is the most SYNTHETIC lesson of Book 3: it closes adjective morphology (degrees of comparison + full/short form) and opens full determinative syntax. Degrees of comparison have three grades, each with a SIMPLE (suffix) and a COMPOUND (более/самый) route. Comparative simple: -ее/-ей or -е with mutation (богаче, легче, ближе, дороже, проще) + four irregulars (лучше, хуже, меньше, больше); compound: более/менее + adj. Superlative simple: -ейший/-айший; compound: самый + adj; irregulars with наи-. Two comparative schemas: «чем + nom.» or genitive without «чем»; correlative «Чем..., тем...». The mutation of comparative -е is the same as superlative -айший.",
      },
      {
        es: "La segunda frontera es la oposición ПОЛНАЯ / КРАТКАЯ forma del adjetivo léxico, paralela a la краткая forma participial del Урок 3 pero aplicada al adjetivo. La полная (declinada, concordada en género/número/caso) es ОПРЕДЕЛЕНИЕ (atributo: «красивый город»); la краткая (solo nominativo, género+número sin caso) es СКАЗУЕМОЕ (predicado: «Город красив», sin verbo «ser» en presente). La краткая se forma suprimiendo la terminación plena (-ый→∅, -ая→-а, -ое→-о, -ые→-ы; -нн-→-н-: длинный→длинен) y rige complementos en casos fijos (богат чем?5, известен кому?3/чем?5, доволен чем?5, равен чему?3). La tercera frontera es la SINTAXIS DETERMINATIVA: la Таблица 3 inventaría DIEZ vías de expresar «какой?» en простое предложение (adjetivos, местоимения, numerales, причастия, sustantivo en Р.(2)/Д.(3)/Т.(5)/П.(6), preposiciones из/с/без/для+Р.(2), по+Д.(3), с+Т.(5), в/на/о+П.(6), sustantivo+infinitivo), y su expansión al СЛОЖНОЕ предложение con relativas: «который» declinado por su función en la subordinada (con preposición si la rige) y sus cuatro sinónimos adverbiales donde=в котором, куда=в который, de donde=из которого, cuando=в которое. El hispanohablante debe vencer tres trampas: (1) el «de» español se divide en seis vías rusas (Р.(2), из+Р.(2), с+Р.(2), о+П.(6), по+Д.(3), на+П.(6)); (2) el verbo «ser» se suprime en presente con la краткая («Город красив», no «Город есть красивый»); (3) «который» se declina por su función, no es invariable como el «que» español. El algoritmo decide el grado y la forma; las tres cadenas muestran cómo comparar dos cosas, describir con краткая + régimen, y construir una biografía de Ломоносов con todas las estructuras del урок.",
        en: "The second frontier is the FULL/SHORT opposition of the lexical adjective, parallel to the short participial form of Lesson 3. Full (declined) = attribute; short (nominative only) = predicate without «ser» in present. Short governs fixed cases (богат instr.5, известен dat.3/instr.5, доволен instr.5, равен dat.3). The third frontier is determinative syntax: Table 3 inventories TEN ways to express «какой?» in a simple sentence, and its expansion to complex sentence with relatives: «который» declined by function + four adverbial synonyms где/куда/откуда/когда. Three traps: (1) Spanish «de» splits into six Russian routes; (2) «ser» is suppressed in present with the short form; (3) «который» is declined by function, not invariable like Spanish «que».",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿comparar o describir? ¿qué grado/forma? ¿который o adverbio?", en: "Algorithm: compare or describe? which degree/form? который or adverb?" },
      intro: {
        es: "Sigue los 5 pasos para elegir el grado, la forma adjetival o la vía determinativa correcta.",
        en: "Follow the 5 steps to choose the degree, the adjective form or the determinative route.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Comparar (grado) o describir (atributo)?", en: "Compare (degree) or describe (attribute)?" },
          guidance: { es: "Si comparas el sustantivo con un punto de referencia → степени сравнения (paso 2). Si describes qué tipo de sustantivo es → определительные отношения (paso 4).", en: "If you compare the noun with a reference → degrees of comparison (step 2). If you describe what kind of noun → attributive relations (step 4)." },
          branches: [
            { id: "a1b1", label: { es: "comparar (grado)", en: "compare (degree)" }, leadsTo: { es: "→ paso 2: comparativo o superlativo", en: "→ step 2: comparative or superlative" } },
            { id: "a1b2", label: { es: "describir (atributo)", en: "describe (attribute)" }, leadsTo: { es: "→ paso 4: полная/краткая o determinativa", en: "→ step 4: full/short or determinative" } },
          ],
          validation: { es: "✓ Comparar = «más/más que/el más»; describir = «qué tipo de».", en: "✓ Compare = «more/more than/the most»; describe = «what kind of»." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Comparativo o superlativo? ¿simple o compuesto?", en: "Comparative or superlative? simple or compound?" },
          guidance: { es: "Comparativo (más X): simple con sufijo -ее/-е + mutación (важнее, легче, ближе) o irregular (лучше, хуже, меньше, больше); compuesto con более/менее (более важный). Superlativo (el más X): simple -ейший/-айший (важнейший, величайший) o irregular наи- (наилучший); compuesto самый + adj (самый важный).", en: "Comparative (more X): simple suffix -ее/-е + mutation or irregular; compound более/менее. Superlative (most X): simple -ейший/-айший or irregular наи-; compound самый + adj." },
          branches: [
            { id: "a2b1", label: { es: "comparativo simple (-ее/-е)", en: "comparative simple (-ее/-е)" }, leadsTo: { es: "→ fórmula f1: что?(1) + сравн. + чем/чего?(2)", en: "→ formula f1" } },
            { id: "a2b2", label: { es: "comparativo compuesto (более)", en: "comparative compound (более)" }, leadsTo: { es: "→ более + прил. (para adj. largos o sin mutación)", en: "→ более + adj (long adjectives)" } },
            { id: "a2b3", label: { es: "superlativo", en: "superlative" }, leadsTo: { es: "→ fórmula f2: самый / -ейший / наи-", en: "→ formula f2: самый / -ейший / наи-" } },
          ],
          validation: { es: "✓ NUNCA mezclar: *«более лучше» = doble comparativo (como «más mejor»).", en: "✓ NEVER mix: *«более лучше» = double comparative." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Esquema comparativo: «чем + И.(1)» o Р.(2)? ¿correlativa чем...тем...?", en: "Comparative schema: «чем + nom.» or genitive? correlative чем...тем...?" },
          guidance: { es: "Con «чем»: ambos términos en nominativo И.(1) («Ночь длиннее, чем день»). Sin «чем»: segundo término en genitivo Р.(2) («Ночь длиннее дня»). Correlativa: «Чем + сравн. + ..., тем + сравн. + ...» («Чем больше знаешь, тем лучше»).", en: "With «чем»: both terms in nominative. Without «чем»: second term in genitive. Correlative: «Чем + comp. + ..., тем + comp. + ...»." },
          branches: [
            { id: "a3b1", label: { es: "con чем (И.1)", en: "with чем (nom.)" }, leadsTo: { es: "→ «что?(1) + сравн. + чем + что?(1)»", en: "→ «noun(1) + comp. + чем + noun(1)»" } },
            { id: "a3b2", label: { es: "sin чем (Р.2)", en: "without чем (gen.)" }, leadsTo: { es: "→ «что?(1) + сравн. + чего?(2)»", en: "→ «noun(1) + comp. + noun(2)»" } },
            { id: "a3b3", label: { es: "correlativa чем...тем...", en: "correlative чем...тем..." }, leadsTo: { es: "→ «Чем + сравн., тем + сравн.»", en: "→ «Чем + comp., тем + comp.»" } },
          ],
          validation: { es: "✓ Sin «чем», el 2º término DEBE ir en Р.(2): *«длиннее день» es error.", en: "✓ Without «чем», the 2nd term MUST be in genitive." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Полная (atributo) o краткая (predicado)? ¿determinativa simple o relativa?", en: "Full (attribute) or short (predicate)? simple determinative or relative?" },
          guidance: { es: "Полная (declinada) = atributo: «красивый город» (какой?). Краткая (solo nominativo) = predicado: «Город красив» (каков?), sin «ser» en presente, con был/будет en pasado/futuro; rige casos fijos (богат чем?5). Determinativa simple = Таблица 3 (10 vías de «какой?»). Relativa = «который» o adverbio (где/куда/откуда/когда).", en: "Full (declined) = attribute. Short (nominative only) = predicate, no «ser» in present, fixed government. Simple determinative = Table 3 (10 ways). Relative = «который» or adverb." },
          branches: [
            { id: "a4b1", label: { es: "полная (atributo)", en: "full (attribute)" }, leadsTo: { es: "→ adjetivo concordado o Таблица 3 (simple)", en: "→ agreed adjective or Table 3 (simple)" } },
            { id: "a4b2", label: { es: "краткая (predicado)", en: "short (predicate)" }, leadsTo: { es: "→ fórmula f3: сущ. + краткая (каков?) + régimen", en: "→ formula f3" } },
            { id: "a4b3", label: { es: "relativa (сложное)", en: "relative (complex)" }, leadsTo: { es: "→ paso 5: который o adverbio", en: "→ step 5: который or adverb" } },
          ],
          validation: { es: "✓ Predicado presente = краткая sin verbo («Город красив», no «есть красивый»).", en: "✓ Present predicate = short without verb." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿«который + prep.» o adverbio (где/куда/откуда/когда)?", en: "«который + prep.» or adverb (где/куда/откуда/когда)?" },
          guidance: { es: "«который» concuerda con el antecedente en género+número, pero su CASO lo decide su función en la subordinada (con preposición si la rige: на который, в котором, с которого). Si la preposición es locativa (в/на) o de procedencia (из/с) y el antecedente es lugar, se puede sustituir por adverbio: где=в котором, куда=в/на который, откуда=из/с которого. Si el antecedente es tiempo y la prep. es «в», se sustituye por «когда». Preposiciones no loc./temp. (с «de superficie», к, о, для) NO se sustituyen.", en: "«который» agrees with antecedent in gender+number, but its CASE is decided by its function. Locative (в/на) or origin (из/с) + place antecedent → adverb: где/куда/откуда. Time antecedent + «в» → когда. Non-locative prepositions (с, к, о, для) are NOT replaced." },
          branches: [
            { id: "a5b1", label: { es: "locación (в/на + П.6)", en: "location (в/на + prep.6)" }, leadsTo: { es: "→ где = в/на котором", en: "→ где = в/на котором" } },
            { id: "a5b2", label: { es: "destino (в/на + В.4)", en: "destination (в/на + acc.4)" }, leadsTo: { es: "→ куда = в/на который", en: "→ куда = в/на который" } },
            { id: "a5b3", label: { es: "procedencia (из/с + Р.2)", en: "origin (из/с + gen.2)" }, leadsTo: { es: "→ откуда = из/с которого", en: "→ откуда = из/с которого" } },
            { id: "a5b4", label: { es: "tiempo (в + П.6)", en: "time (в + prep.6)" }, leadsTo: { es: "→ когда = в которое", en: "→ когда = в которое" } },
            { id: "a5b5", label: { es: "no loc./temp. (с/к/о/для)", en: "non-loc./temp." }, leadsTo: { es: "→ solo который + prep. (sin adverbio)", en: "→ only который + prep." } },
          ],
          validation: { es: "✓ Adverbio solo para loc./temp.; caso de который por su función, no por el antecedente.", en: "✓ Adverb only for loc./temp.; case of который by function, not antecedent." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: comparar dos cosas — сравнительная simple con чем ≡ Р.(2)", en: "Basic: compare two things — simple comparative with чем ≡ genitive" },
        level: "basic",
        steps: [
          { ru: "Сравните ночь и день зимой в России.", es: "Compara la noche y el día en invierno en Rusia.", en: "Compare night and day in winter in Russia." },
          { ru: "длинный → длиннее (-ее, sin mutación).", es: "largo → más largo (сравн. simple -ее, sin mutación).", en: "long → longer (simple comparative -ее)." },
          { ru: "→ Зимой ночь длиннее, чем день. (esquema con чем, ambos И.1)", es: "→ En invierno la noche es más larga que el día (esquema con «чем», ambos nominativo).", en: "→ In winter the night is longer than the day (schema with чем)." },
          { ru: "→ Зимой ночь длиннее дня. (esquema con Р.2, sin чем)", es: "→ En invierno la noche es más larga que el día (esquema con genitivo Р.(2), sin «чем»).", en: "→ In winter the night is longer than the day (schema with genitive)." },
        ],
        coloredExample: [
          { role: "noun", ru: "Ночь", gloss: { es: "la noche (И.1, primer término)", en: "the night (nom., first term)" } },
          { role: "adj", ru: "длиннее", gloss: { es: "más larga (сравн. simple -ее)", en: "longer (simple comparative -ее)" } },
          { role: "noun", ru: "дня", gloss: { es: "que el día (Р.2, segundo término sin чем)", en: "than the day (gen., second term without чем)" } },
        ],
        coloredExampleGloss: { es: "la noche es más larga que el día.", en: "the night is longer than the day." },
      },
      {
        id: "bc2",
        title: { es: "Medio: краткая forma predicado + régimen fijo (богат чем?5)", en: "Medium: short form predicate + fixed government" },
        level: "medium",
        steps: [
          { ru: "Опишите страну, где добывают нефть и газ.", es: "Describe un país donde se extrae petróleo y gas.", en: "Describe a country where oil and gas are extracted." },
          { ru: "богатый → богата (краткая f -а, predicado, без «ser»).", es: "rico → rica (краткая femenina -а, predicado, sin «ser» en presente).", en: "rich → rich (short feminine -а, predicate, no «ser»)." },
          { ru: "богата + чем? Т.(5) → нефтью и газом.", es: "rica + ¿en qué? Т.(5) → en petróleo y gas (régimen fijo: богат чем? Т.(5)).", en: "rich + in what? instr.(5) → in oil and gas." },
          { ru: "→ Эта страна богата нефтью и газом. (краткая predicado, presente sin verbo)", es: "→ Este país es rico en petróleo y gas (краткая como predicado en presente, sin verbo «ser»).", en: "→ This country is rich in oil and gas (short predicate in present, no verb)." },
        ],
        coloredExample: [
          { role: "noun", ru: "Эта страна", gloss: { es: "este país (И.1, sujeto del predicado)", en: "this country (nom., subject)" } },
          { role: "adj", ru: "богата", gloss: { es: "es rica (краткая f -а, predicado, sin «ser»)", en: "is rich (short f -а, predicate)" } },
          { role: "noun", ru: "нефтью и газом", gloss: { es: "en petróleo y gas (Т.5, régimen fijo de «богат чем?»)", en: "in oil and gas (instr., fixed government)" } },
        ],
        coloredExampleGloss: { es: "este país es rico en petróleo y gas.", en: "this country is rich in oil and gas." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: biografía de Ломоносов — comparativo + superlativo + краткая + relativa con donde", en: "Advanced: Lomonosov biography — comparative + superlative + short + relative with donde" },
        level: "advanced",
        steps: [
          { ru: "Ломоносов родился в деревне на Севере.", es: "Lomonósov nació en un pueblo del Norte.", en: "Lomonosov was born in a village in the North." },
          { ru: "→ Маленькая деревня, откуда (= из которой) он ушёл учиться, находилась на берегу Белого моря. (relativa con adverbio)", es: "→ El pequeño pueblo de donde (= del cual) salió a estudiar estaba en la costa del Mar Blanco (relativa con adverbio «откуда» = «из которой»).", en: "→ The small village from which he left to study was on the White Sea coast." },
          { ru: "→ Он поехал в Москву, а потом в университет, куда (= в который) отправился продолжить образование. (relativa con «куда»)", es: "→ Fue a Moscú y luego a una universidad adonde (= a la cual) fue a continuar su formación (relativa con «куда» = «в который»).", en: "→ He went to Moscow and then to a university to which he went to continue his education." },
          { ru: "→ Ломоносов — один из величайших учёных России. (превосх. simple -айший, к→ч)", es: "→ Lomonósov es uno de los más grandes científicos de Rusia (превосходная simple «величайший», -айший con mutación к→ч).", en: "→ Lomonosov is one of the greatest scientists of Russia." },
          { ru: "→ МГУ, который он основал, считается старейшим российским университетом. (превосх. simple -ейший)", es: "→ La Universidad de Moscú, que él fundó, es considerada la universidad rusa más antigua (превосходная simple «старейший», -ейший; relativa con «который» В.4).", en: "→ Moscow University, which he founded, is considered the oldest Russian university." },
          { ru: "→ В Университете тот студент лучше, который больше научился. (сравн. simple + relativa con «который»)", es: "→ En la Universidad, el estudiante mejor es el que más ha aprendido (сравнительная simple «лучше» + relativa con «который» И.1 sujeto).", en: "→ At the University, the better student is the one who has learned more." },
        ],
        coloredExample: [
          { role: "noun", ru: "Маленькая деревня", gloss: { es: "el pequeño pueblo (antecedente, И.1 f)", en: "the small village (antecedent, nom. f)" } },
          { role: "adj", ru: "откуда", gloss: { es: "de donde (adverbio relativo = «из которой»)", en: "from where (relative adverb = «из которой»)" } },
          { role: "noun", ru: "он ушёл учиться", gloss: { es: "él salió a estudiar (subordinada)", en: "he left to study (subordinate)" } },
        ],
        coloredExampleGloss: { es: "el pequeño pueblo de donde él salió a estudiar.", en: "the small village from where he left to study." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-comparative",
        title: { es: "Степени сравнения: сравнительная + превосходная (simple/compuesta)", en: "Degrees of comparison: comparative + superlative (simple/compound)" },
        desc: { es: "Sufijos -ее/-е con mutación, irregulares, más/меньше, самый/-ейший/наи-; esquemas чем/Р.(2).", en: "Suffixes -ее/-е with mutation, irregulars, самый/-ейший/наи-; schemas чем/genitive." },
        items: [
          {
            kind: "choice", id: "ex-co-c1",
            context: { es: "Esta tarea es más fácil que aquella", en: "This task is easier than that one" },
            sentenceRu: "Эта задача ___ , чем та. (лёгкий)",
            sentence: { es: "Esta tarea es ___ que aquella.", en: "This task is ___ than that one." },
            options: ["легче", "лёгче", "лёгкее", "более лёгкий"],
            answer: "легче",
            explanation: { es: "-кий → sufijo -е con mutación к→ч: «легче» (la ё desaparece tras la mutación).", en: "-кий → suffix -е with mutation к→ч: «легче»." },
          },
          {
            kind: "fill", id: "ex-co-f1",
            ruTemplate: "Наш дом ___ к центру, чем ваш. (близкий)",
            answer: "ближе",
            hint: { es: "Radical en -зкий → sufijo -е con mutación зк→ж: «ближе».", en: "Root in -зкий → -е with mutation зк→ж: «ближе»." },
            options: ["ближе", "близже", "близкее", "более близкий"],
          },
          {
            kind: "choice", id: "ex-co-c2",
            context: { es: "Comparativo IRREGULAR de «хороший».", en: "IRREGULAR comparative of «хороший»." },
            sentenceRu: "Эта программа ___ , чем старая. (хороший)",
            sentence: { es: "Este programa es ___ que el viejo.", en: "This program is ___ than the old one." },
            options: ["лучше", "хорошее", "более хороший", "хороше"],
            answer: "лучше",
            explanation: { es: "Irregular total: «хороший → лучше» (y «хорошо → лучше»). No se forma con sufijo.", en: "Fully irregular: «хороший → лучше»." },
          },
          {
            kind: "choice", id: "ex-co-c3",
            context: { es: "Superlativo SIMPLE de «великий».", en: "SIMPLE superlative of «великий»." },
            sentenceRu: "Ломоносов — один из ___ учёных России. (великий)",
            sentence: { es: "Lomonósov es uno de los ___ científicos de Rusia.", en: "Lomonosov is one of the ___ scientists of Russia." },
            options: ["величайших", "великейших", "самых великих", "великихших"],
            answer: "величайших",
            explanation: { es: "-кий → sufijo -айший con mutación к→ч: «величайший» (Р.2 plural: «величайших»).", en: "-кий → suffix -айший with mutation к→ч: «величайший»." },
          },
          {
            kind: "fill", id: "ex-co-f2",
            ruTemplate: "Татьянин день — это ___ праздник студентов. (любимый)",
            answer: "самый любимый",
            hint: { es: "Superlativo compuesta (más frecuente en habla): «самый + прил.» concordado.", en: "Compound superlative: «самый + adjective»." },
            options: ["самый любимый", "более любимый", "любимее", "самый любимейший"],
          },
          {
            kind: "error", id: "ex-co-e1",
            sentenceRu: "Эта программа более лучше, чем старая.",
            errorWord: "более лучше",
            fixWord: "лучше",
            explanation: { es: "Doble comparativo prohibido: «более + лучше» = como «más mejor». Se usa O la vía simple («лучше») O la compuesta («более хороший»), NUNCA ambas.", en: "Double comparative forbidden: use EITHER simple («лучше») OR compound («более хороший»)." },
          },
          {
            kind: "translate", id: "ex-co-t1",
            es: "El oro es más caro que la plata.",
            answer: "Золото дороже серебра.",
            accept: ["золото дороже серебра", "золото дороже серебра.", "золото дороже, чем серебро"],
            hint: { es: "дорогой → дороже (г→ж); sin «чем» el 2º término en Р.(2): «серебра».", en: "дорогой → дороже; without «чем» genitive: «серебра»." },
          },
        ],
      },
      {
        id: "ex-full-short",
        title: { es: "Полная и краткая форма: predicado vs atributo + régimen", en: "Full and short form: predicate vs attribute + government" },
        desc: { es: "Полная=определение (declinada); краткая=сказуемое (solo nominativo, sin «ser» en presente); régimen fijo чем?5/кому?3.", en: "Full=attribute; short=predicate (nominative only, no «ser»); fixed government." },
        items: [
          {
            kind: "choice", id: "ex-fs-c1",
            context: { es: "Por la tarde esta ciudad es muy bonita", en: "In the evening this city is very beautiful" },
            sentenceRu: "Вечером этот город очень ___. (красивый)",
            sentence: { es: "Por la tarde esta ciudad es muy ___.", en: "In the evening this city is very ___." },
            options: ["красив", "красивый", "есть красивый", "красивый есть"],
            answer: "красив",
            explanation: { es: "Predicado presente = краткая sin verbo: «Город красив» (no «есть», no полная).", en: "Present predicate = short without verb: «Город красив»." },
          },
          {
            kind: "fill", id: "ex-fs-f1",
            ruTemplate: "Путь был очень ___. (длинный)",
            answer: "длинен",
            hint: { es: "Regla: en predicado con «был» se usa la forma corta del adjetivo: el masculino termina en «-ен» y «-нн-» pasa a «-н-».\nAsí se ve: «Путь был очень длинен.»", en: "Rule: as a predicate after «был» the short form of the adjective is used: the masculine ends in «-ен» and «-нн-» becomes «-н-».\nLike this: 'Путь был очень длинен.'" },
            options: ["длинен", "длинн", "длинна", "длиненый"],
          },
          {
            kind: "choice", id: "ex-fs-c2",
            context: { es: "Este país es rico en petróleo y gas", en: "This country is rich in oil and gas" },
            sentenceRu: "Эта страна богата ___ и газом. (нефть)",
            sentence: { es: "Este país es rico en ___ y gas.", en: "This country is rich in ___ and gas." },
            options: ["нефтью", "нефть", "нефти", "нефту"],
            answer: "нефтью",
            explanation: { es: "«богат чем? Т.(5)»: «нефтью» (-ю). El español «en» = Т.(5) sin preposición.", en: "«богат instrumental(5)»: «нефтью». Spanish «en» = instrumental(5)." },
          },
          {
            kind: "fill", id: "ex-fs-f2",
            ruTemplate: "Девушка ___ очень красива. (era)",
            answer: "была",
            hint: { es: "Pasado: «была» (femenino) + краткая «красива»; presente sería solo «красива».", en: "Past: «была» (feminine) + short «красива»." },
            options: ["была", "был", "есть", "будет"],
          },
          {
            kind: "error", id: "ex-fs-e1",
            sentenceRu: "Город есть красивый.",
            errorWord: "есть красивый",
            fixWord: "красив",
            explanation: { es: "El presente ruso NO usa «есть» (es arcaico, reservado para definiciones filosóficas); el predicado va en краткая sin verbo: «Город красив».", en: "Russian present does NOT use «есть»; the predicate is the short form without verb: «Город красив»." },
          },
          {
            kind: "translate", id: "ex-fs-t1",
            es: "El científico es conocido en todo el mundo por su descubrimiento.",
            answer: "Учёный известен всему миру своим открытием.",
            accept: ["учёный известен всему миру своим открытием", "учёный известен всему миру своим открытием."],
            hint: { es: "известен кому?(3) миру / чем?(5) открытием; краткая predicado sin «ser».", en: "известен dative(3) миру / instrumental(5) открытием; short predicate." },
          },
        ],
      },
      {
        id: "ex-attribute-simple",
        title: { es: "Определительные отношения в простом предложении (Таблица 3)", en: "Attributive relations in a simple sentence (Table 3)" },
        desc: { es: "Diez vías de «какой?»: adjetivo, сущ. Р.(2), из/с/без/для+Р.(2), Д.(3), по+Д.(3), с+Т.(5), в/на/о+П.(6), сущ.+инф.", en: "Ten ways to express «какой?»: cases and prepositions." },
        items: [
          {
            kind: "choice", id: "ex-as-c1",
            context: { es: "Necesito un libro de tapa blanda", en: "I need a soft-cover book" },
            sentenceRu: "Мне нужна книга ___.",
            sentence: { es: "Necesito un libro ___.", en: "I need a ___ book." },
            options: ["в мягкой обложке", "из мягкой обложки", "с мягкой обложкой", "по мягкой обложке"],
            answer: "в мягкой обложке",
            explanation: { es: "Formato/contenedor = в + П.(6): «в мягкой обложке».", en: "Format/container = в + prepositional(6)." },
          },
          {
            kind: "choice", id: "ex-as-c2",
            context: { es: "Compré un manual de ruso", en: "I bought a Russian textbook" },
            sentenceRu: "Я купил учебник ___.",
            sentence: { es: "Compré un manual ___.", en: "I bought a ___ textbook." },
            options: ["по русскому языку", "из русского языка", "о русском языке", "русского языка"],
            answer: "по русскому языку",
            explanation: { es: "Tema/disciplina = по + Д.(3): «по русскому языку». «о русском языке» sería un libro SOBRE el idioma (tema narrativo), no un manual de la disciplina.", en: "Academic topic = по + dative(3). «о русском языке» would be a book ABOUT the language." },
          },
          {
            kind: "fill", id: "ex-as-f1",
            ruTemplate: "Я познакомился с девушкой ___. (de ojos azules)",
            answer: "с голубыми глазами",
            hint: { es: "Apariencia física = с + Т.(5): «с голубыми глазами» (de ojos azules).", en: "Physical appearance = с + instrumental(5)." },
            options: ["с голубыми глазами", "из голубых глаз", "в голубых глазах", "голубыми глазами"],
          },
          {
            kind: "fill", id: "ex-as-f2",
            ruTemplate: "Это памятник ___ Ломоносову. (основатель)",
            answer: "основателю",
            hint: { es: "Destinatario (a quién) = Д.(3) sin preposición: «основателю» (al fundador).", en: "Addressee = dative(3) without preposition: «основателю»." },
            options: ["основателю", "основателя", "основатель", "основателем"],
          },
          {
            kind: "choice", id: "ex-as-c3",
            context: { es: "Quiero leer libros en ruso", en: "I want to read books in Russian" },
            sentenceRu: "Я хочу читать книги ___.",
            sentence: { es: "Quiero leer libros ___.", en: "I want to read ___ books." },
            options: ["на русском языке", "в русском языке", "по русскому языку", "русского языка"],
            answer: "на русском языке",
            explanation: { es: "Idioma/soporte = на + П.(6): «на русском языке».", en: "Language = на + prepositional(6)." },
          },
          {
            kind: "error", id: "ex-as-e1",
            sentenceRu: "Я купил учебник русского языка по математике.",
            errorWord: "русского языка",
            fixWord: "по русскому языку",
            explanation: { es: "Para disciplina académica se usa «по + Д.(3)»: «учебник по русскому языку». «русского языка» sería posesivo (el manual que pertenece al idioma ruso), no la disciplina.", en: "For academic discipline use «по + dative(3)»: «по русскому языку»." },
          },
        ],
      },
      {
        id: "ex-relative",
        title: { es: "Определительные в сложном: который (caso por función) + где/куда/откуда/когда", en: "Attributive in complex: который (case by function) + где/куда/откуда/когда" },
        desc: { es: "«который» concuerda en género+número, caso por función; adverbios sustituyen loc./temp.", en: "«который» agrees in gender+number, case by function; adverbs replace locative/temporal." },
        items: [
          {
            kind: "choice", id: "ex-re-c1",
            context: { es: "Reescribe con adverbio: «лаборатории, в которых проводят эксперименты».", en: "Rewrite with adverb: «лаборатории, в которых...»." },
            sentenceRu: "лаборатории, ___ проводят эксперименты",
            sentence: { es: "laboratorios ___ hacen experimentos (= en los cuales).", en: "laboratories ___ experiments are conducted." },
            options: ["где", "куда", "откуда", "когда"],
            answer: "где",
            explanation: { es: "«в которых» (locación П.6) → «где» = en las cuales.", en: "«в которых» (location) → «где»." },
          },
          {
            kind: "choice", id: "ex-re-c2",
            context: { es: "El libro que leo cada noche", en: "The book I read every night" },
            sentenceRu: "книга, ___ я читаю каждый вечер",
            sentence: { es: "el libro que leo cada noche.", en: "the book I read every night." },
            options: ["которую", "который", "которой", "о которой"],
            answer: "которую",
            explanation: { es: "Objeto directo de «читать» → В.(4) femenino: «которую» (la concordancia F viene de «книга»).", en: "Direct object → В.(4) feminine: «которую»." },
          },
          {
            kind: "fill", id: "ex-re-f1",
            ruTemplate: "дом, ___ жил Васнецов (= где)",
            answer: "в котором",
            hint: { es: "«где» = «в котором» (locación П.6 con «в»): «жить в чём? П.(6)».", en: "«где» = «в котором» (location П.6 with «в»)." },
            options: ["в котором", "в который", "который", "из которого"],
          },
          {
            kind: "choice", id: "ex-re-c3",
            context: { es: "Sinónimo de «откуда»:", en: "Synonym of «откуда»:" },
            sentenceRu: "деревня, откуда (= ___) ушёл Ломоносов",
            sentence: { es: "pueblo de donde (= ___) salió Lomonósov.", en: "village from where (= ___)." },
            options: ["из которой", "в который", "в которой", "с которой"],
            answer: "из которой",
            explanation: { es: "«откуда» = «из которого/из которой» (procedencia Р.(2) con «из»).", en: "«откуда» = «из которого» (origin Р.(2) with «из»)." },
          },
          {
            kind: "fill", id: "ex-re-f2",
            ruTemplate: "день, ___ (= в которое) познакомился Ломоносов с женой",
            answer: "когда",
            hint: { es: "Antecedente temporal «день» + «в которое» (П.6) → «когда» = en el cual (tiempo).", en: "Temporal antecedent «день» + «в которое» → «когда»." },
            options: ["когда", "где", "куда", "откуда"],
          },
          {
            kind: "error", id: "ex-re-e1",
            sentenceRu: "Книга, который я читаю, очень интересная.",
            errorWord: "который",
            fixWord: "которую",
            explanation: { es: "«книга» es F., y el relativo es objeto directo de «читать» → В.(4) F.: «которую». «который» (И.1 M.) sería sujeto masculino.", en: "«книга» is F. and the relative is direct object → В.(4) F.: «которую»." },
          },
        ],
      },
      {
        id: "ex-mixed",
        title: { es: "Integración: чем...тем..., proverbios, краткая solo, biografía de Ломоносов", en: "Integration: чем...тем..., proverbs, short-only, Lomonosov biography" },
        desc: { es: "Correlativa, proverbios comparativos, adjetivos solo en forma breve (рад, должен, нужен), síntesis del урок.", en: "Correlative, comparative proverbs, short-only adjectives, lesson synthesis." },
        items: [
          {
            kind: "choice", id: "ex-mi-c1",
            context: { es: "Correlativa: «Чем больше, ___ mejor».", en: "Correlative: «Чем больше, ___ better»." },
            sentenceRu: "Чем больше занимаешься спортом, ___ лучше себя чувствуешь.",
            sentence: { es: "Cuantos más deportes haces, ___ mejor te sientes.", en: "The more sports you do, ___ better you feel." },
            options: ["тем", "чем", "то", "так"],
            answer: "тем",
            explanation: { es: "La correlativa es «Чем..., тем...»: ambos miembros llevan comparativo; «тем» no se puede suprimir.", en: "The correlative is «Чем..., тем...»; «тем» cannot be suppressed." },
          },
          {
            kind: "translate", id: "ex-mi-t1",
            es: "Cuantos más idiomas extranjeros conoce una persona, más fácil y rápido aprende cada siguiente idioma.",
            answer: "Чем больше иностранных языков знает человек, тем легче и быстрее он изучает каждый следующий язык.",
            accept: ["чем больше иностранных языков знает человек, тем легче и быстрее он изучает каждый следующий язык"],
            hint: { es: "Correlativa «Чем + сравн., тем + сравн.»: «больше», «легче и быстрее».", en: "Correlative «Чем + comp., тем + comp.»." },
          },
          {
            kind: "choice", id: "ex-mi-c2",
            context: { es: "Proverbio: en casa de otro se está bien, pero en la propia, mejor", en: "Proverb: it is good to be a guest, but at home it is better" },
            sentenceRu: "В гостях хорошо, а дома ___.",
            sentence: { es: "En casa de otros se está bien, pero en casa ___.", en: "Away is good, but home is ___." },
            options: ["лучше", "хуже", "больше", "меньше"],
            answer: "лучше",
            explanation: { es: "Comparativo sin 2º término explícito (sobreentendido «чем в гостях»): «дома лучше».", en: "Comparative without explicit second term: «дома лучше»." },
          },
          {
            kind: "fill", id: "ex-mi-f1",
            ruTemplate: "Я ___ вас видеть! (contento de veros)",
            answer: "рад",
            hint: { es: "«рад» (contento) existe SOLO en краткая como predicado; no tiene полная (*«радый» no existe).", en: "«рад» exists ONLY as short predicate; no full form." },
            options: ["рад", "радый", "радо", "рады"],
          },
          {
            kind: "translate", id: "ex-mi-t2",
            es: "Lomonósov es uno de los más grandes científicos enciclopedistas de Rusia.",
            answer: "Ломоносов — один из величайших учёных-энциклопедистов России.",
            accept: ["ломоносов — один из величайших учёных-энциклопедистов россии", "ломоносов - один из величайших учёных-энциклопедистов россии"],
            hint: { es: "«великий → величайший» (-айший, к→ч); «один из + Р.2 plural»: «величайших учёных».", en: "«великий → величайший»; «один из + genitive plural»." },
          },
          {
            kind: "error", id: "ex-mi-e1",
            sentenceRu: "Это самый важнейший факт из всей биографии.",
            errorWord: "самый важнейший",
            fixWord: "самый важный",
            explanation: { es: "Mezcla prohibida: «самый» (compuesta) + «важнейший» (simple) = doble superlativo. Se usa O «самый важный» O «важнейший», no ambos.", en: "Forbidden mix: «самый» + «важнейший» = double superlative. Use EITHER «самый важный» OR «важнейший»." },
          },
        ],
      },
    ],
  },

  // ---------- 5. LESSON TEST (35 preguntas, respuesta libre por teclado) ----------
  lessonTest: {
    title: { es: "Test Урок 4 · Дорога в Россию 3 (сертификационный B2)", en: "Lesson 4 Test · Дорога в Россию 3 (certification B2)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (sufijos -ее/-е, irregulares, краткая formation, определит. básico) ═══════
      { id: "t1", difficulty: "easy", category: "comparative",
        prompt: { es: "Сравнительная simple (-ее): «новый → ___».", en: "Simple comparative (-ее): «новый → ___»." },
        answer: "новее",
        trap: { es: "-ее tras sonorante: «новый → новее» (sin mutación).", en: "-ее after sonorant: «новее»." } },
      { id: "t2", difficulty: "easy", category: "comparative",
        prompt: { es: "Сравн. simple con mutación к→ч: «лёгкий → ___».", en: "Comparative with mutation к→ч: «лёгкий → ___»." },
        answer: "легче",
        trap: { es: "-кий → -е con mutación к→ч: «легче» (la ё desaparece).", en: "-кий → -е with mutation к→ч: «легче»." } },
      { id: "t3", difficulty: "easy", category: "comparative",
        prompt: { es: "Сравн. IRREGULAR: «хороший → ___».", en: "IRREGULAR comparative: «хороший → ___»." },
        answer: "лучше",
        trap: { es: "Irregular total: «хороший → лучше» (igual que «хорошо → лучше»).", en: "Fully irregular: «лучше»." } },
      { id: "t4", difficulty: "easy", category: "superlative",
        prompt: { es: "Превосходная compuesta: «___ любимый праздник».", en: "Compound superlative: «___ любимый праздник»." },
        answer: "самый",
        trap: { es: "Vía más frecuente en habla: «самый + прил.» concordado.", en: "Most frequent in speech: «самый + adjective»." } },
      { id: "t5", difficulty: "easy", category: "full-short",
        prompt: { es: "Краткая forma predicado m: «красивый → Город ___» (sin verbo en presente).", en: "Short predicate m: «красивый → Город ___» (no verb in the present)." },
        answer: "красив",
        trap: { es: "Predicado presente = краткая sin verbo: «красив» (no «красивый», no «есть»).", en: "Present predicate = short without verb: «красив»." } },
      { id: "t6", difficulty: "easy", category: "full-short",
        prompt: { es: "Краткая f: «красивая → Девушка ___».", en: "Short f: «красивая → Девушка ___»." },
        answer: "красива",
        trap: { es: "-ая → -а: «красива» (какова?).", en: "-ая → -а: «красива»." } },
      { id: "t7", difficulty: "easy", category: "full-short",
        prompt: { es: "Краткая pl: «красивые → Цветы ___».", en: "Short pl: «красивые → Цветы ___»." },
        answer: "красивы",
        trap: { es: "-ые → -ы: «красивы» (каковы?).", en: "-ые → -ы: «красивы»." } },
      { id: "t8", difficulty: "easy", category: "full-short",
        prompt: { es: "Краткая m con -нн-→-н-: «длинный → Путь ___».", en: "Short m with -нн-→-н-: «длинный → Путь ___»." },
        answer: "длинен",
        trap: { es: "-нн- pierde una -н- en la краткая masculino: «длинный → длинен», «умный → умен».", en: "-нн- loses one -н-: «длинен»." } },
      { id: "t9", difficulty: "easy", category: "attribute",
        prompt: { es: "Определит. с+Т.(5): «девушка с ___ глазами» (голубые).", en: "Attributive с+instr.(5): «девушка с ___ глазами» (голубые)." },
        answer: "голубыми",
        trap: { es: "Apariencia física = с + Т.(5): «голубыми» (plural. Т.5).", en: "Appearance = с + instrumental(5): «голубыми»." } },
      { id: "t10", difficulty: "easy", category: "relative",
        prompt: { es: "Adverbio = «в котором» (locación): «город, ___ основал фабрику».", en: "Adverb = «в котором» (location): «город, ___ основал фабрику»." },
        answer: "где",
        trap: { es: "«в котором» (П.6 locación) → «где» = en el cual.", en: "«в котором» → «где»." } },
      { id: "t11", difficulty: "easy", category: "relative",
        prompt: { es: "Adverbio = «в который» (destino): «университет, ___ поехал».", en: "Adverb = «в который» (destination): «университет, ___ поехал»." },
        answer: "куда",
        trap: { es: "«в который» (В.4 destino) → «куда» = adonde.", en: "«в который» → «куда»." } },
      { id: "t12", difficulty: "easy", category: "attribute",
        prompt: { es: "Определит. Д.(3) sin preposición: «памятник ___» (Пушкин).", en: "Attributive dat.(3): «памятник ___» (Пушкин)." },
        answer: "Пушкину",
        trap: { es: "Destinatario (a quién) = Д.(3): «Пушкину» (-у).", en: "Addressee = dative(3): «Пушкину»." } },

      // ═══════ 13‑24 · MEDIO (mutaciones, -ейший/-айший, наи-, Р.(2), régimen, по+Д.3, который В.4) ═══════
      { id: "t13", difficulty: "medium", category: "comparative",
        prompt: { es: "Сравн. simple con mutación ст→щ: «простой → ___».", en: "Comparative with mutation ст→щ: «простой → ___»." },
        answer: "проще",
        trap: { es: "-ст- → -е con mutación ст→щ: «проще» (no *простее).", en: "-ст- → -е with mutation ст→щ: «проще»." } },
      { id: "t14", difficulty: "medium", category: "comparative",
        prompt: { es: "Сравн. simple con mutación г→ж: «дорогой → ___».", en: "Comparative with mutation г→ж: «дорогой → ___»." },
        answer: "дороже",
        trap: { es: "-гий → -е con mutación г→ж: «дороже».", en: "-гий → -е with mutation г→ж: «дороже»." } },
      { id: "t15", difficulty: "medium", category: "superlative",
        prompt: { es: "Превосх. simple -ейший: «важный → ___».", en: "Superlative simple -ейший: «важный → ___»." },
        answer: "важнейший",
        trap: { es: "-ейший tras sonorante (н): «важнейший» (registro literario).", en: "-ейший after sonorant: «важнейший»." } },
      { id: "t16", difficulty: "medium", category: "superlative",
        prompt: { es: "Превосх. simple -айший con mutación к→ч: «великий → ___».", en: "Superlative -айший with mutation к→ч: «великий → ___»." },
        answer: "величайший",
        trap: { es: "-кий → -айший con mutación к→ч: «величайший» (no *великейший).", en: "-кий → -айший with mutation к→ч: «величайший»." } },
      { id: "t17", difficulty: "medium", category: "superlative",
        prompt: { es: "Превосх. IRREGULAR con наи-: «хороший → ___» (solemne).", en: "IRREGULAR superlative with наи-: «хороший → ___» (solemn)." },
        answer: "наилучший",
        trap: { es: "Prefijo наи- sobre el irregular: «наилучший» (en habla: «самый лучший»).", en: "Prefix наи- on irregular: «наилучший»." } },
      { id: "t18", difficulty: "medium", category: "comparative",
        prompt: { es: "Comparativo con Р.(2) (sin чем): «Золото дороже ___» (серебро).", en: "Comparative with genitive (no чем): «Золото дороже ___» (серебро)." },
        answer: "серебра",
        trap: { es: "Sin «чем», el 2º término DEBE ir en Р.(2): «серебра» (no «серебро»).", en: "Without «чем», 2nd term MUST be genitive: «серебра»." } },
      { id: "t19", difficulty: "medium", category: "correlative",
        prompt: { es: "Correlativa: «Чем больше знаешь, ___ лучше переводишь».", en: "Correlative: «Чем больше знаешь, ___ лучше переводишь»." },
        answer: "тем",
        trap: { es: "«Чем..., тем...»: ambos miembros llevan comparativo; «тем» no se suprime.", en: "«Чем..., тем...»; «тем» is not suppressed." } },
      { id: "t20", difficulty: "medium", category: "full-short",
        prompt: { es: "Predicado presente (sin «ser»): «Город ___» (красивый).", en: "Present predicate (no «ser»): «Город ___» (красивый)." },
        answer: "красив",
        trap: { es: "Presente = краткая sola sin verbo: «красив» (no «красивый», no «есть красивый»).", en: "Present = short alone: «красив»." } },
      { id: "t21", difficulty: "medium", category: "full-short",
        prompt: { es: "Régimen краткой: «Страна богата ___» (нефть, чем? Т.5).", en: "Short government: «Страна богата ___» (нефть, with what? instr.5)." },
        answer: "нефтью",
        trap: { es: "«богат чем? Т.(5)»: «нефтью» (-ю). El «en» español = Т.(5).", en: "«богат instrumental(5)»: «нефтью»." } },
      { id: "t22", difficulty: "medium", category: "full-short",
        prompt: { es: "Régimen краткой: «Учёный известен ___» (мир, кому? Д.3).", en: "Short government: «Учёный известен ___» (мир, to whom? dat.3)." },
        answer: "миру",
        trap: { es: "«известен кому? Д.(3)»: «миру» (-у).", en: "«известен dative(3)»: «миру»." } },
      { id: "t23", difficulty: "medium", category: "attribute",
        prompt: { es: "Определит. по+Д.(3) (disciplina): «учебник ___» (русский язык).", en: "Attributive по+dat.(3) (discipline): «учебник ___» (русский язык)." },
        answer: "по русскому языку",
        trap: { es: "Tema/disciplina = по + Д.(3): «по русскому языку» (no «русского языка», no «о русском языке»).", en: "Topic = по + dative(3): «по русскому языку»." } },
      { id: "t24", difficulty: "medium", category: "relative",
        prompt: { es: "Caso de «который» (objeto directo, F.): «книга, ___ я читаю».", en: "Case of «который» (direct object, fem.): «книга, ___ я читаю»." },
        answer: "которую",
        trap: { es: "Objeto directo de «читать» → В.(4) F.: «которую» (género F. de «книга», caso por función).", en: "Direct object → В.(4) F.: «которую»." } },

      // ═══════ 25‑35 · DIFÍCIL (Р.2 sin чем, mutación -айший, был+краткая, régimen Т.5/Д.3, о+П.6 vs по+Д.3, adverbios, который Д.3/Р.2 no sustituible) ═══════
      { id: "t25", difficulty: "hard", category: "comparative",
        prompt: { es: "Comparativo con Р.(2) sin чем: «Алмаз твёрже ___» (стекло).", en: "Comparative with genitive (no чем): «Алмаз твёрже ___» (стекло)." },
        answer: "стекла",
        trap: { es: "Sin «чем», 2º término en Р.(2): «стекла». Con «чем» sería «чем стекло».", en: "Without «чем», genitive: «стекла»." } },
      { id: "t26", difficulty: "hard", category: "superlative",
        prompt: { es: "Превосх. simple -айший con mutación г→ж: «строгий → ___».", en: "Superlative -айший with mutation г→ж: «строгий → ___»." },
        answer: "строжайший",
        trap: { es: "-гий → -айший con mutación г→ж: «строжайший» (no *строгейший).", en: "-гий → -айший with mutation г→ж: «строжайший»." } },
      { id: "t27", difficulty: "hard", category: "full-short",
        prompt: { es: "Predicado pasado (m): «Город ___ красив» (был/было/были).", en: "Past predicate (m): «Город ___ красив» (был/было/были)." },
        answer: "был",
        trap: { es: "Pasado masculino: «был» + краткая «красив»; presente sería solo «красив», futuro «будет красив».", en: "Past masculine: «был» + short «красив»." } },
      { id: "t28", difficulty: "hard", category: "full-short",
        prompt: { es: "Régimen краткой: «Преподаватель доволен ___» (ответы, чем? Т.5).", en: "Short government: «Преподаватель доволен ___» (ответы, with what? instr.5)." },
        answer: "ответами",
        trap: { es: "«доволен чем? Т.(5)»: «ответами» (-ами). El «con» español = Т.(5) sin preposición.", en: "«доволен instrumental(5)»: «ответами»." } },
      { id: "t29", difficulty: "hard", category: "full-short",
        prompt: { es: "Régimen краткой: «Приз был равен ___» (миллион, чему? Д.3).", en: "Short government: «Приз был равен ___» (миллион, to what? dat.3)." },
        answer: "миллиону",
        trap: { es: "«равен чему? Д.(3)»: «миллиону» (-у). El «a» español = Д.(3) sin preposición.", en: "«равен dative(3)»: «миллиону»." } },
      { id: "t30", difficulty: "hard", category: "attribute",
        prompt: { es: "Определит. о+П.(6) (tema afectivo): «стихотворение ___» (любовь).", en: "Attributive о+prep.(6) (affective topic): «стихотворение ___» (любовь)." },
        answer: "о любви",
        trap: { es: "Tema afectivo/narrativo = о + П.(6): «о любви». El «sobre» académico sería «по + Д.(3)» (*«по любви» es error aquí).", en: "Affective topic = о + prepositional(6): «о любви»." } },
      { id: "t31", difficulty: "hard", category: "relative",
        prompt: { es: "Reescribe con adverbio: «деревня, из которой ушёл» → «деревня, ___ ушёл».", en: "Rewrite with adverb: «деревня, из которой ушёл» → «деревня, ___ ушёл»." },
        answer: "откуда",
        trap: { es: "«из которой» (Р.2 procedencia con «из») → «откуда» = de donde.", en: "«из которой» → «откуда»." } },
      { id: "t32", difficulty: "hard", category: "relative",
        prompt: { es: "Reescribe con adverbio: «время, в которое жил» → «время, ___ жил».", en: "Rewrite with adverb: «время, в которое жил» → «время, ___ жил»." },
        answer: "когда",
        trap: { es: "Antecedente temporal + «в которое» (П.6) → «когда» = cuando.", en: "Temporal antecedent + «в которое» → «когда»." } },
      { id: "t33", difficulty: "hard", category: "relative",
        prompt: { es: "Caso de «который» (destinatario, к+Д.3): «человек, к ___ я подошёл».", en: "Case of «который» (addressee, к+dat.3): «человек, к ___ я подошёл»." },
        answer: "которому",
        trap: { es: "«подойти к кому? Д.(3)» → «к которому» (Д.3 masculino, concordancia con «человек»). No sustituible por adverbio (к no es locativo).", en: "«подойти к кому? dative(3)» → «к которому». Not replaceable by adverb." } },
      { id: "t34", difficulty: "hard", category: "relative",
        prompt: { es: "Sin adverbio (с=«de superficie» no locativa): «Воробьёвы горы, с ___ открывается вид».", en: "No adverb (с = «of surface», not locative): «Воробьёвы горы, с ___ открывается вид»." },
        answer: "которых",
        trap: { es: "«открыться с чего? Р.(2)» → «с которых» (Р.2 plural). «с» aquí es procedencia de superficie, NO locativa → no se sustituye por «откуда».", en: "«открыться с чего? genitive(2)» → «с которых». Not «откуда» (с is surface, not locative)." } },
      { id: "t35", difficulty: "hard", category: "superlative",
        prompt: { es: "Превосх. simple del libro: «старый → ___ университет» (МГУ — el más antiguo).", en: "Superlative from the book: «старый → ___ университет» (МГУ — the oldest one)." },
        answer: "старейший",
        trap: { es: "-ый tras sonorante (р) → -ейший: «старейший». El libro: «МГУ считается старейшим российским университетом».", en: "-ый after sonorant → -ейший: «старейший»." } },
    ],
  },
};
