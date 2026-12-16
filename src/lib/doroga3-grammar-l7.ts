import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE III · УРОК 7 (Дорога в Россию 3, сертификационный B2 / ТРКИ-2)
//  PDF: «Дорога в Россию 3» (первый уровень - II), Урок 7 (págs. 200–237).
//  Тема: «Россия (общие сведения, история, география)».
//  Речевые образцы (verbatim del libro, Таблица 9):
//    «читая газету, узнаём новости = читаем газету и узнаём новости.
//     прочитав газету, узнали новости = прочитали газету и узнали новости.
//     солнце светило так сильно, как бывает только летом.
//     Байкал казался таким огромным, как будто перед нами было море.»
//  Грамматический материал del урока (verbatim del índice del libro):
//    I.   Числительные (1. Количественные; 2. Порядковые).
//    II.  Деепричастия (1. Образование деепричастий).
//    III. Выражение меры и степени в сложном предложении.
//  Тексты del урока: «Россия (общие сведения, государственное устройство,
//    история, население, языки, природа)», «Урал», «Чудо природы»,
//    «С женой поссорился» (по рассказу А.П. Чехова), «П.П. Бажов
//    (фрагменты биографии)», «Каменный цветок» (по сказке П.П. Бажова).
//  Epígrafe: Л. Афанасьев «Гляжу в озёра синие... Зову тебя Россиею,
//    единственной зову...».
//  Es la SÉPTIMA lección del Libro 3: abre un bloque temático de TRES
//  lecciones (Уроки 7-9) sobre las СЛОЖНЫЕ ПРЕДЛОЖЕНИЯ (oraciones
//  compuestas) y la sintaxis avanzada del B2, tras haber cerrado el
//  sistema de los ГЛАГОЛЫ ДВИЖЕНИЯ en Уроки 5-6. Урок 7 introduce
//  TRES bloques gramaticales nuevos. PRIMERO, los ЧИСЛИТЕЛЬНЫЕ (numerales),
//  que en ruso son una categoría morfológica completa con su propia
//  declinación, muy compleja porque se agrupa en SIETE patrones distintos:
//  (1) один/одна/одно (se declina como этот/эта, con género; одни = plural
//  solo para очки/брюки/сутки); (2) два/две, три, четыре (declinación propia:
//  двух/трёх/четырёх, двум/трём/четырём, двумя/тремя/четырьмя; animado vs
//  inanimado en acusativo); (3) 5-20 y 30 (se declinan como площадь, con -ь:
//  пяти/тридцати, пятью/тридцатью); (4) 40, 90, 100 (¡SOLO DOS formas! И./В.
//  сорок/девяносто/сто, Р./Д./Т./П. сорока/девяноста/ста); (5) 50-80 (las
//  DOS partes se declinan: пятидесяти/пятьюдесятью); (6) 200-900 (las DOS
//  partes se declinan: двухсот/двумстам/двумястами); (7) los compuestos
//  (двадцать шесть → двадцати шести: ambas partes se declinan). El GOBIERNO
//  del sustantivo depende del numeral: 1 → И.ед. (один студент); 2-4 → Р.ед.
//  (два студента); 5+ → Р.мн. (пять студентов). Las FRACCIONES (1/2 = одна
//  вторая = половина; 1,5 = полтора/полторы; пол+ sustantivo: полметра,
//  полчаса, полгода) y las CANTIDADES APROXIMADAS (более/менее/около + Р.(2))
//  completan el sistema cuantitativo. Los ПОРЯДКОВЫЕ (ordinales: первый,
//  второй, третий...) se forman con sufijos -ый/-ий/-ой y se declinan como
//  adjetivos; son esenciales para las FECHAS (12 апреля 1961 года = el 12 de
//  abril de 1961). SEGUNDO, los ДЕЕПРИЧАСТИЯ (gerundios / adverbios verbales):
//  formas que expresan una ACCIÓN SECUNDARIA simultánea o anterior a la
//  acción PRINCIPAL del verbo. El НСВ forma деепричастия con sufijos -а/-я
//  (читать → читая; говорить → говоря) que expresan acciones SIMULTÁNEAS
//  (одновременные действия: «читая газету, узнаём новости = читаем газету и
//  узнаём новости»). El СВ forma деепричастия con sufijos -в/-вши (прочитать
//  → прочитав; решить → решив; вернуться → вернувшись) que expresan acciones
//  SECUENCIALES o ANTERIORES (последовательные действия: «прочитав газету,
//  узнали новости = прочитали газету и узнали новости»). El ДЕЕПРИЧАСТНЫЙ
//  ОБОРОТ (gerundio + sus palabras dependientes) es una construcción que
//  puede SUSTITUIR cuatro tipos de subordinadas: temporales (когда...),
//  condicionales (если...), concesivas (хотя...) y copulativas secuenciales
//  (и...); la regla capital es que el SUJETO del деепричастие debe ser el
//  MISMO que el sujeto del verbo principal. Algunos verbos no forman
//  деепричастия (писать, беречь, петь, бежать...). TERCERO, la ВЫРАЖЕНИЕ МЕРЫ
//  И СТЕПЕНИ в сложном предложении: cuatro construcciones fijas — «так...,
//  как...» (comparación de igualdad: «так сильно, как бывает только летом»);
//  «так..., что...» (grado → consecuencia: «так красиво, что мы решили
//  сфотографироваться»); «такой..., как будто...» (comparación hipotética:
//  «таким огромным, как будто перед нами было море»); «такой..., что...»
//  (grado del adjetivo → consecuencia: «такой холодной, что мы решили не
//  купаться»). La distinción clave: «так» (adverbio) + adverbio («так
//  сильно»); «такой» (adjetivo, concuerda) + adjetivo («такой огромный»,
//  «такое удивительное»). El урок cierra así la frontera cuantitativa y
//  sintáctica del B1: el estudiante que domina Урок 7 sabe declinar los 7
//  grupos de numerales, formar y usar los деепричастия НСВ/СВ con su
//  деепричастный оборот, y construir las 4 estructuras de мер/степени que
//  aparecen en cualquier texto literario o periodístico ruso.
// ============================================================

export const B3L7_MODULE: DorogaModule = {
  id: "b3-l7",
  book: 3,
  lesson: 7,
  fase: "III",
  urokTitleRu:
    "Читая газету, узнаём новости = читаем газету и узнаём новости. Прочитав газету, узнали новости = прочитали газету и узнали новости. Солнце светило так сильно, как бывает только летом. Байкал казался таким огромным, как будто перед нами было море.",
  urokTitleEs:
    "Leyendo el periódico, nos enteramos de las noticias = leemos el periódico y nos enteramos. Habiendo leído el periódico, nos enteramos de las noticias = leímos el periódico y nos enteramos. El sol brillaba tan fuerte como solo ocurre en verano. El Baikal parecía tan enorme como si delante de nosotros hubiera un mar.",
  skill: {
    es: "Dominar TRES bloques gramaticales nuevos del B2.\n(I) ЧИСЛИТЕЛЬНЫЕ (numerales): SIETE grupos de declinación — (1) один/одна/одно (como этот/эта, con género; одни = plural solo para очки/брюки/сутки); (2) два/две, три, четыре (двух/трёх/четырёх, двум/трём/четырём, двумя/тремя/четырьмя; animado vs inanimado en В.); (3) 5-20 y 30 (como площадь, con -ь: пяти/тридцати, пятью/тридцатью); (4) 40, 90, 100 (SOLO DOS formas: И./В. сорок/девяносто/сто, Р./Д./Т./П. сорока/девяноста/ста); (5) 50-80 (ambas partes declinan: пятидесяти/пятьюдесятью); (6) 200-900 (ambas partes: двухсот/двумстам/двумястами); (7) compuestos (двадцать шесть → двадцати шести). GOBIERNO del sustantivo: 1 → И.ед. (один студент); 2-4 → Р.ед. (два студента); 5+ → Р.мн. (пять студентов). FRACCIONES: 1/2 = одна вторая = половина; 1,5 = полтора (m/n) / полторы (f); пол+ sustantivo (полметра, полчаса, полгода). APROXIMADAS: более/менее/около + Р.(2). ПОРЯДКОВЫЕ: primer удар Урока (первый, второй, третий...) con -ый/-ий/-ой, se declinan como adjetivos; fechas (12 апреля 1961 года = 12 de abril de 1961).\n(II) ДЕЕПРИЧАСТИЯ (gerundios): formas de ACCIÓN SECUNDARIA simultánea o anterior. НСВ → деепричастия con -а/-я (читать → читая, говорить → говоря; refl. -ась/-ясь: находиться → находясь): acciones SIMULTÁNEAS («читая газету, узнаём новости = читаем и узнаём»). СВ → деепричастия con -в/-вши (прочитать → прочитав, решить → решив; refl. -вшись: вернуться → вернувшись): acciones SECUENCIALES/ANTERIORES («прочитав газету, узнали новости = прочитали и узнали»). Excepciones: прийти → придя, унести → унеся, перевести → переведя; рисовать → рисуя. Algunos verbos NO forman деепричастия (писать, беречь, петь, бежать...). ДЕЕПРИЧАСТНЫЙ ОБОРОТ = gerundio + palabras dependientes; SUSTITUYE cuatro tipos de subordinadas: temporales (когда...: «изучая язык, мы узнаём = когда мы изучаем...»), condicionales (если...: «занимаясь спортом, вы заботитесь = если вы занимаетесь...»), concesivas (хотя...: «находясь за границей, не забывал = хотя находился...»), copulativas (и...: «прочитав текст, ответили = прочитали и ответили»). REGLA CAPITAL: el SUJETO del деепричастие debe ser el MISMO que el del verbo principal («выходя из вагона, не забывайте вещи» = el sujeto de «выходя» y «не забывайте» es el mismo: los pasajeros).\n(III) ВЫРАЖЕНИЕ МЕРЫ И СТЕПЕНИ в сложном предложении: cuatro construcciones — «так..., как...» (comparación de igualdad: «солнце светило так сильно, как бывает только летом»); «так..., что...» (grado → consecuencia: «в горах было так красиво, что мы решили сфотографироваться»); «такой..., как будто...» (comparación hipotética: «Байкал казался таким огромным, как будто перед нами было море»); «такой..., что...» (grado del adjetivo → consecuencia: «вода была такой холодной, что мы решили не купаться»). Distinción: «так» (adverbio) + adverbio («так сильно, так хорошо, так красиво»); «такой» (adjetivo, concuerda con el sustantivo) + adjetivo («такой огромный, такое удивительное, такой холодной»).",
    en: "Master THREE new B2 grammar blocks.\n(I) NUMERALS: SEVEN declension groups — (1) один/одна/одно (like этот, with gender; одни = plural only for glasses/pants/days); (2) two-three-four (двух/трём/двумя; animate vs inanimate); (3) 5-20, 30 (like площадь, with -ь); (4) 40/90/100 (ONLY TWO forms); (5) 50-80 (both parts decline); (6) 200-900 (both parts); (7) compound (both parts). NOUN GOVERNMENT: 1 → nom.sg.; 2-4 → gen.sg.; 5+ → gen.pl. FRACTIONS: 1/2 = одна вторая = половина; 1,5 = полтора/полторы; пол+ noun. APPROXIMATE: более/менее/около + gen.(2). ORDINALS: первый/второй/третий with -ый/-ий/-ой, decline like adjectives; dates (12 апреля 1961 года).\n(II) GERUNDS (деепричастия): forms of SECONDARY action simultaneous or prior. Imperfective → -а/-я (читать → читая): SIMULTANEOUS actions. Perfective → -в/-вши (прочитать → прочитав; вернуться → вернувшись): SEQUENTIAL/PRIOR actions. Exceptions: прийти → придя, унести → унеся. Some verbs do NOT form gerunds (писать, бежать...). GERUND PHRASE (деепричастный оборот) = gerund + dependents; REPLACES four subordinate types: temporal (когда...), conditional (если...), concessive (хотя...), copulative (и...). CAPITAL RULE: the gerund's SUBJECT must be the SAME as the main verb's subject.\n(III) MEASURE AND DEGREE in complex sentences: four constructions — «так..., как...» (equality comparison); «так..., что...» (degree → consequence); «такой..., как будто...» (hypothetical comparison); «такой..., что...» (adjective degree → consequence). Distinction: «так» (adverb) + adverb; «такой» (adjective, agrees) + adjective.",
  },
  requires: ["b3-l4"], // tras adjetivos (declinación como adjetivos de los ordinales) y aspectos del verbo (para НСВ/СВ деепричастий).

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 7.1 Количественные числительные: 7 grupos de declinación + gobierno del sustantivo ----
    {
      id: "b3l7-cardinal-declension",
      title: {
        es: "Количественные числительные: 7 grupos de declinación + gobierno del sustantivo",
        en: "Cardinal numerals: 7 declension groups + noun government",
      },
      ruleStructured: {
        lead: {
          es: "Los numerales cardinales (количественные числительные) se declinan en ruso siguiendo SIETE patrones distintos que el estudiante debe memorizar. (1) ОДИН/ОДНА/ОДНО se declina como этот/эта (con género: одного/одной/одному/одной/одним/одной/об одном); одни = plural SOLO para sustantivos plurales como очки, брюки, сутки, ножницы. (2) ДВА/ДВЕ, ТРИ, ЧЕТЫРЕ tienen declinación propia: И. два(m/n)/две(f)/три/четыре, Р. двух/трёх/четырёх, Д. двум/трём/четырём, В. dos(anim)/dos(inanim), Т. двумя/тремя/четырьмя, П. о двух/о трёх/о четырёх. (3) 5-20 y 30 se declinan como существительное ПЛОЩАДЬ (con -ь): И./В. пять/тридцать, Р./Д./П. пяти/тридцати, Т. пятью/тридцатью. (4) 40, 90, 100 tienen SOLO DOS formas: И./В. сорок/девяносто/сто, Р./Д./Т./П. сорока/девяноста/ста. (5) 50-80: las DOS partes se declinan (пятьдесят → пятидесяти → пятьюдесятью). (6) 200-900: las DOS partes se declinan (двести → двухсот → двумстам → двумястами → о двухстах). (7) Compuestos: ambas partes se declinan (двадцать шесть → двадцати шести). El GOBIERNO del sustantivo depende del numeral: 1 → И.ед. (один студент); 2-4 → Р.ед. (два студента); 5+ → Р.мн. (пять студентов).",
          en: "Cardinal numerals decline in SEVEN distinct patterns. (1) ОДИН/ОДНА/ОДНО declines like этот (with gender); одни = plural only for plural nouns (glasses, pants, days). (2) TWO/THREE/FOUR have their own declension. (3) 5-20, 30 decline like площадь (with -ь). (4) 40/90/100 have ONLY TWO forms. (5) 50-80: BOTH parts decline. (6) 200-900: BOTH parts decline. (7) Compounds: both parts decline. NOUN GOVERNMENT: 1 → nom.sg.; 2-4 → gen.sg.; 5+ → gen.pl.",
        },
        points: [
          { tag: { es: "1. один (como этот)", en: "1. один (like этот)" }, text: { es: "один/одна/одно/одни. Declinación: одного/одной/одному/одной/одним/одной/об одном. Con género y número. одни = plural SOLO para очки/брюки/сутки: «он жил в гостинице одни сутки», «купил одни перчатки».", en: "один/одна/одно/одни. Declines like этот with gender. одни = plural only for plural nouns." } },
          { tag: { es: "2. два/две, три, четыре", en: "2. two/three/four" }, text: { es: "И. два(m/n)/две(f)/три/четыре; Р. двух/трёх/четырёх; Д. двум/трём/четырём; В. (anim: двух/трёх/четырёх) o (inanim: два/две/три/четыре); Т. двумя/тремя/четырьмя; П. о двух/о трёх/о четырёх. Ej.: «пришли два студента / две студентки», «нет двух студентов», «познакомился с двумя студентами».", en: "И. два/две/три/четыре; Р. двух/трёх/четырёх; Д. двум/трём/четырём; В. animate/inanimate; Т. двумя/тремя/четырьмя." } },
          { tag: { es: "3. 5-20, 30 (como площадь)", en: "3. 5-20, 30 (like площадь)" }, text: { es: "Los numerales terminados en -Ь (5-20, 30) se declinan como существительное ПЛОЩАДЬ: И./В. пять/тридцать; Р./Д./П. пяти/тридцати; Т. пятью/тридцатью. Tres formas: -ь (И./В.), -и (Р./Д./П.), -ью (Т.).", en: "Numerals ending in -Ь decline like площадь: И./В. пять; Р./Д./П. пяти; Т. пятью. Three forms." } },
          { tag: { es: "4. 40, 90, 100 (SOLO 2 formas)", en: "4. 40, 90, 100 (ONLY 2 forms)" }, text: { es: "¡Solo DOS formas! И./В. сорок/девяносто/сто; Р./Д./Т./П. сорока/девяноста/ста. Ej.: «прошло сорок минут» (И.), «ему сто лет» (И.), «не хватило сорока минут» (Р.), «скорость равна ста километрам» (Д.).", en: "ONLY TWO forms! И./В. сорок/девяносто/сто; Р./Д./Т./П. сорока/девяноста/ста." } },
          { tag: { es: "5. 50-80 (ambas partes)", en: "5. 50-80 (both parts)" }, text: { es: "Las DOS partes se declinan: пятьдесят (И.) → пятидесяти (Р./Д./П.) → пятьюдесятью (Т.). Igual для 60, 70, 80. Ej.: «нам не хватило пятидесяти пяти минут» (Р.), «уедет двумядесятью днями позже» (Т., raro).", en: "BOTH parts decline: пятьдесят → пятидесяти → пятьюдесятью." } },
          { tag: { es: "6. 200-900 (ambas partes)", en: "6. 200-900 (both parts)" }, text: { es: "Las DOS partes se declinan: двести (И.) → двухсот (Р.) → двумстам (Д.) → двумястами (Т.) → о двухстах (П.). Igual para 300, 400, 500-900 (триста/трёхсот/трёмстам...).", en: "BOTH parts decline: двести → двухсот → двумстам → двумястами → о двухстах." } },
          { tag: { es: "7. compuestos (ambas partes)", en: "7. compounds (both parts)" }, text: { es: "En los numerales compuestos se declinan TODAS las partes: «двадцать шесть килограммов» (И.) → «двадцати шести килограммов» (Р.) → «двадцати шести килограммам» (Д.). Igual: «пятьдесят пять минут» → «пятидесяти пяти минут».", en: "In compound numerals ALL parts decline: двадцать шесть → двадцати шести → двадцати шести." } },
          { tag: { es: "gobierno del sustantivo", en: "noun government" }, text: { es: "1 → И.ед.: «один студент пришёл». 2-4 → Р.ед.: «два студента пришли» (no *двух студентов). 5+ → Р.мн.: «пять студентов пришли». Esta es la regla clave: el numeral determina el CASO y el NÚMERO del sustantivo.", en: "1 → nom.sg.; 2-4 → gen.sg.; 5+ → gen.pl. The numeral determines the CASE and NUMBER of the noun." } },
          { tag: { es: "con adverbios approximados", en: "with approximate adverbs" }, text: { es: "En cantidades approximadas con «более/менее/около», el sustantivo va en Р.(2) y el numeral también: «более двух километров» (Р.), «менее трёх часов» (Р.), «около тысячи человек» (Р.). El verbo va en plural neutro o 3.ª pl.", en: "With «более/менее/около», noun is gen.(2) and numeral too: «более двух километров»." } },
        ],
      },
      rule: {
        es: "Los numerales cardinales (количественные числительные) constituyen en ruso una categoría morfológica completa con su propia declinación, muy compleja porque se agrupa en SIETE patrones distintos que el estudiante debe memorizar uno a uno. El PRIMER grupo es ОДИН/ОДНА/ОДНО/ОДНИ, que se declina como el pronombre demostrativo ЭТОТ/ЭТА/ЭТО/ЭТИ, con concordancia plena de género, número y caso: одного/одной/одному/одну (f. acus.) / одно (n. nom./acus.) / одним (m./n. instr.) / одной (f. instr.) / об одном (m./n. prep.). La particularidad es que «одни» (plural) se usa SOLO con sustantivos que son inherentemente plurales (pluralia tantum): «одни очки» (unas gafas), «одни брюки» (un pantalón), «одни сутки» (un día de 24 horas), «одни перчатки» (unos guantes), «одни ножницы» (unas tijeras). El libro da ejemplos: «он жил в гостинице одни сутки» (vivió en el hotel un día), «купил одни перчатки и два шарфа» (compró unos guantes y dos bufandas). El SEGUNDO grupo es ДВА/ДВЕ, ТРИ, ЧЕТЫРЕ, que tiene una declinación propia (no como ningún adjetivo o sustantivo): nominativo «два» (masculino/neutro) o «две» (femenino), «три», «четыре»; genitivo «двух/трёх/четырёх»; dativo «двум/трём/четырём»; acusativo (para sustantivos animados = como el genitivo: «двух/трёх/четырёх студентов»; para inanimados = como el nominativo: «два дня, две минуты, три книги, четыре раза»); instrumental «двумя/тремя/четырьмя»; preposicional «о двух/о трёх/о четырёх». El libro da la declinación completa con ejemplos: «пришли два студента / две студентки» (И.), «не было двух студентов / студенток» (Р.), «написал письмо двум студентам / студенткам» (Д.), «ждал двух студентов / студенток» (В. animado) / «ждал два дня / две минуты» (В. inanimado), «познакомился с двумя студентами / студентками» (Т.), «рассказал о двух студентах / студентках» (П.). El TERCER grupo son los numerales del 5 al 20 y el 30, que se declinan como el sustantivo femenino ПЛОЩАДЬ (y como todos los sustantivos femeninos en -Ь): tienen SOLO TRES formas — nominativo/acusativo en -Ь («пять, тридцать»), genitivo/dativo/preposicional en -И («пяти, тридцати»), instrumental en -ЬЮ («пятью, тридцатью»). El libro lo formula: «числительные, оканчивающиеся на -Ь (5-20, 30), изменяются, как существительное площадь». El CUARTO grupo es el más notable: 40, 90 y 100 tienen SOLO DOS formas en toda la declinación — nominativo/acusativo «сорок, девяносто, сто» y genitivo/dativo/instrumental/preposicional «сорока, девяноста, ста». El libro da ejemplos: «прошло сорок минут» (И.), «ему уже сто лет» (И.), «не хватило сорока минут» (Р.), «скорость равна ста километрам в час» (Д.). El QUINTO grupo es el de los numerales 50-80 (пятьдесят, шестьдесят, семьдесят, восемьдесят), donde las DOS partes del numeral se declinan: «пятьдесят» (И.) → «пятидесяти» (Р./Д./П.) → «пятьюдесятью» (Т.). El libro da: «у нас есть ещё пятьдесят пять минут» (И.) → «нам не хватило пятидесяти пяти минут» (Р.) → «уедет пятьюдесятью минутами позже» (Т.). El SEXTO grupo es el de los numerales 200-900 (двести, триста, четыреста, пятьсот, шестьсот, семьсот, восемьсот, девятьсот), donde también las DOS partes se declinan: «двести» (И.) → «двухсот» (Р.) → «двумстам» (Д.) → «двумястами» (Т.) → «о двухстах» (П.). El libro da ejemplos: «от Москвы до Калуги двести километров» (И.), «около двухсот метров» (Р.), «дипломы выданы двумстам студентам» (Д.), «с двумястами граммами воды» (Т.), «о двухстах художниках» (П.). El SÉPTIMO grupo es el de los numerales COMPUESTOS (двадцать шесть, пятьдесят пять, двести сорок три...), donde TODAS las partes se declinan independientemente: «двадцать шесть килограммов» (И.) → «двадцати шести килограммов» (Р.) → «двадцати шести килограммам» (Д.). El libro lo destaca: «в составных количественных числительных изменяются обе части числительных». Así, «шестьдесят девять студентов» (И.) → «шестидесяти девяти студентов» (Р.). El GOBIERNO del sustantivo por parte del numeral es la regla sintáctica capital y se basa en el valor cuantitativo: «один» rige nominativo singular («один студент пришёл» — el sustantivo va en nominativo singular y el verbo en singular); «2-4» rigen genitivo singular («два студента пришли» — el sustantivo va en genitivo singular y el verbo en plural); «5 y superior» rigen genitivo plural («пять студентов пришли» — el sustantivo va en genitivo plural y el verbo en plural). La trampa del hispanohablante es triple. Primera: el español NO declina los numerales («dos» es «dos» en todos los casos), mientras que el ruso declina TODAS las partes del numeral en los grupos 5, 6 y 7. Así, «cinquenta y cinco minutos» en español es invariable, pero en ruso «пятьдесят пять минут» (И.) → «пятидесяти пяти минут» (Р.) → «пятидесяти пяти минутам» (Д.). Segunda: el gobierno del sustantivo cambia según el numeral: «un estudiante vino» = «один студент пришёл» (И.ед.); «dos estudiantes vinieron» = «два студента пришли» (Р.ед. + verbo pl.); «cinco estudiantes vinieron» = «пять студентов пришли» (Р.мн. + verbo pl.). El español usa el plural del sustantivo en todos los casos (dos estudiantes, cinco estudiantes), pero el ruso distingue: con 2-4 el sustantivo va en GENITIVO SINGULAR, no plural. Tercera: el grupo 4 (40/90/100) tiene SOLO DOS formas, lo que es una excepción notable: «сорок» sirve para И. y В., y «сорока» para todos los demás casos. La consolidación de los siete grupos permite al estudiante declinar cualquier numeral cardinal en cualquier caso y aplicar el gobierno correcto del sustantivo.",
        en: "Cardinal numerals in Russian form a complete morphological category with their own declension, grouped in SEVEN distinct patterns. Group 1: ОДИН/ОДНА/ОДНО/ОДНИ (like этот, with gender; одни = plural only for pluralia tantum: очки, брюки, сутки). Group 2: ДВА/ДВЕ, ТРИ, ЧЕТЫРЕ (own declension: двух/трём/двумя; animate vs inanimate in accusative). Group 3: 5-20, 30 (like площадь, three forms: -ь/-и/-ью). Group 4: 40, 90, 100 (ONLY TWO forms: сорок/сорока). Group 5: 50-80 (both parts decline: пятьдесят/пятидесяти/пятьюдесятью). Group 6: 200-900 (both parts: двести/двухсот/двумстам/двумястами). Group 7: compounds (all parts decline: двадцать шесть/двадцати шести). NOUN GOVERNMENT: 1 → nom.sg. (один студент); 2-4 → gen.sg. (два студента); 5+ → gen.pl. (пять студентов). With «более/менее/около»: noun in gen.(2). Traps: Spanish does not decline numerals; Russian declines all parts in groups 5-7; with 2-4 the noun is gen.sg. (not plural); group 4 has only 2 forms.",
      },
      why: {
        es: "El español trata los numerales como palabras INVARIABLES: «uno, dos, cinco, veinticinco, cien» no cambian de forma sea cual sea su función sintáctica (sujeto, objeto, complemento). El gobierno del sustantivo es siempre el plural para números mayores que uno: «un estudiante / dos estudiantes / cinco estudiantes». El ruso, en cambio, trata los numerales como una categoría morfológica DECLINABLE con su propio sistema de desinencias, agrupado en siete patrones distintos, y con un gobierno del sustantivo que cambia según el valor cuantitativo. La razón estructural es que el ruso marca la FUNCIÓN SINTÁCTICA del numeral mediante la declinación (como hace con sustantivos y adjetivos), y marca la CANTIDAD mediante el gobierno del sustantivo: «один» es singular y rige nominativo singular; «2-4» es una cantidad pequeña que rige genitivo singular (el llamado «paucal», herencia del dual indoeuropeo); «5+» es una cantidad mayor que rige genitivo plural. Para el hispanohablante, la pista más útil es agrupar los numerales por su patrón de declinación: los terminados en -Ь (5-20, 30) como «площадь» (tres formas); 40/90/100 con solo dos formas; los compuestos de dos partes (50-80, 200-900, y todos los compuestos) donde ambas partes se declinan. La segunda pista es el gobierno del sustantivo: con 2-4, el sustantivo va en GENITIVO SINGULAR (no plural): «два студента» (literalmente «dos del estudiante»), «четыре книги» (cuatro del libro). Con 5+, el sustantivo va en genitivo plural: «пять студентов», «десять книг». La tercera pista es el acusativo animado de 2-4: con sustantivos animados (personas, animales), el acusativo es como el genitivo («вижу двух студентов»), pero con inanimados es como el nominativo («вижу два дома»). La cuarta pista es la concordancia del verbo: con «один» el verbo va en singular («один студент пришёл»); con 2-4 y 5+ el verbo va en plural («два/пять студентов пришли»). La consolidación de los siete grupos de declinación y del gobierno triple (1/2-4/5+) permite al estudiante cuantificar con precisión en cualquier caso y es esencial para las fechas, las medidas, las edades, las cantidades y los porcentajes que aparecen en cualquier texto ruso.",
        en: "Spanish treats numerals as INVARIABLE words and always uses plural noun for quantities > 1 («dos estudiantes, cinco estudiantes»). Russian treats numerals as a DECLINABLE category with seven patterns and noun government that changes with quantity: 1 → nom.sg.; 2-4 → gen.sg. (the «paucal», Indo-European dual heritage); 5+ → gen.pl. Clue 1: group numerals by declension pattern (-Ь like площадь; 40/90/100 with 2 forms; compounds with both parts declining). Clue 2: with 2-4, noun is gen.sg. (not plural). Clue 3: animate accusative of 2-4 = genitive («вижу двух студентов»); inanimate = nominative («вижу два дома»). Clue 4: verb agreement — «один» → singular; 2-4 and 5+ → plural.",
      },
      table: {
        caption: {
          es: "Таблица · 7 grupos de declinación de los numerales cardinales",
          en: "Table · 7 declension groups of cardinal numerals",
        },
        headers: [
          { es: "grupo", en: "group" },
          { es: "numerales", en: "numerals" },
          { es: "patrón", en: "pattern" },
          { es: "ejemplo (И./Р./Д.)", en: "example (Nom./Gen./Dat.)" },
        ],
        rows: [
          { label: { es: "1. один", en: "1. один" }, cells: ["1", "como этот (gén. y núm.)", "один студент / одного студента / одному студенту"] },
          { label: { es: "1. одни", en: "1. одни" }, cells: ["1 (pluralia tantum)", "plural solo (очки/брюки/сутки)", "одни сутки / одних суток / одним суткам"] },
          { label: { es: "2. 2-4", en: "2. 2-4" }, cells: ["2, 3, 4", "declinación propia", "два студента / двух студентов / двум студентам"] },
          { label: { es: "3. 5-20, 30", en: "3. 5-20, 30" }, cells: ["5-20, 30", "como площадь (-ь/-и/-ью)", "пять минут / пяти минут / пяти минутам"] },
          { label: { es: "4. 40, 90, 100", en: "4. 40, 90, 100" }, cells: ["40, 90, 100", "SOLO 2 formas", "сорок минут / сорока минут / сорока минутам"] },
          { label: { es: "5. 50-80", en: "5. 50-80" }, cells: ["50, 60, 70, 80", "ambas partes declinan", "пятьдесят / пятидесяти / пятидесяти"] },
          { label: { es: "6. 200-900", en: "6. 200-900" }, cells: ["200-900", "ambas partes declinan", "двести / двухсот / двумстам"] },
          { label: { es: "7. compuestos", en: "7. compounds" }, cells: ["26, 55, 243...", "todas las partes declinan", "двадцать шесть / двадцати шести / двадцати шести"] },
          { label: { es: "gobierno 1", en: "government 1" }, cells: ["1", "И.ед. + verbo sg.", "один студент пришёл"] },
          { label: { es: "gobierno 2-4", en: "government 2-4" }, cells: ["2, 3, 4", "Р.ед. + verbo pl.", "два студента пришли"] },
          { label: { es: "gobierno 5+", en: "government 5+" }, cells: ["5, 10, 100...", "Р.мн. + verbo pl.", "пять студентов пришли"] },
        ],
      },
      examples: [
        { ru: "Пришли два студента и две студентки. (И.: 2-4 + Р.ед.)", es: "Vinieron dos estudiantes (m.) y dos estudiantes (f.). (И.: 2-4 + gen.sg.)", en: "Two male students and two female students came." },
        { ru: "Нам не хватило пятидесяти пяти минут. (Р.: compuesto, ambas partes)", es: "No nos bastaron cincuenta y cinco minutos. (Р.: compuesto, ambas partes)", en: "We were short fifty-five minutes." },
        { ru: "Ему уже сто лет. (И.: 100, solo 2 formas)", es: "Ya tiene cien años. (И.: 100, solo 2 formas)", en: "He is already a hundred years old." },
        { ru: "Дипломы выданы двумстам студентам. (Д.: 200, ambas partes)", es: "Los diplomas se han entregado a doscientos estudiantes. (Д.: 200, ambas partes)", en: "Diplomas were issued to two hundred students." },
        { ru: "От Москвы до Калуги двести километров. (И.: 200)", es: "De Moscú a Kaluga hay doscientos kilómetros. (И.: 200)", en: "From Moscow to Kaluga is two hundred kilometers." },
        { ru: "Один студент пришёл, два студента пришли, пять студентов пришли. (gobierno 1/2-4/5+)", es: "Vino un estudiante, vinieron dos estudiantes, vinieron cinco estudiantes. (gobierno 1/2-4/5+)", en: "One student came, two students came, five students came." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «cuarenta».", en: "Complete with 'forty'." },
          ru: "Нам не хватило ___ минут.",
          options: ["сорока", "сорок", "сороки", "сороку"],
          answer: "сорока",
          explanation: { es: "40 tiene SOLO 2 formas: И./В. «сорок», Р./Д./Т./П. «сорока». Genitivo → «сорока».", en: "40 has ONLY 2 forms: nom./acc. «сорок», others «сорока»." },
          trap: { es: "Trampa: no existe *«сорока» como forma única de И.; «сорок» es И./В., «сорока» los demás.", en: "Trap: «сорок» is nom./acc.; «сорока» is all others." },
        },
        {
          prompt: { es: "Completa: «Cinco estudiantes vinieron a la clase».", en: "Complete: 'Five students came to the lecture'." },
          ru: "___ студентов пришли.",
          options: ["пять", "пяти", "пятью", "о пяти"],
          answer: "пять",
          explanation: { es: "5+ rige Р.мн.: «пять студентов пришли» (И. «пять» + Р.мн. «студентов» + verbo pl.).", en: "5+ takes gen.pl.: «пять студентов пришли»." },
          trap: { es: "Trampa: con 2-4 sería Р.ед. («два студента»); con 5+ es Р.мн. («пять студентов»).", en: "Trap: 2-4 → gen.sg.; 5+ → gen.pl." },
        },
        {
          prompt: { es: "Completa con «veintiséis».", en: "Complete with 'twenty-six'." },
          ru: "Дипломы выданы ___ студентам.",
          options: ["двадцати шести", "двадцать шесть", "двадцати шестидесяти", "двадцатью шестью"],
          answer: "двадцати шести",
          explanation: { es: "Compuestos: TODAS las partes se declinan. Д.: «двадцати шести студентам».", en: "Compounds: ALL parts decline. Dat.: «двадцати шести»." },
          trap: { es: "Trampa: no se deja la primera en nominativo (*«двадцать шести»); ambas pasan a dativo.", en: "Trap: both parts go to dative." },
        },
      ],
    },

    // ---- 7.2 Fracciones, полтора, пол+ sustantivo y cantidades approximadas ----
    {
      id: "b3l7-fractions",
      title: {
        es: "Fracciones (1/2, полтора), пол+sustantivo y cantidades approximadas (более/около + Р.2)",
        en: "Fractions (1/2, полтора), пол+noun and approximate quantities (более/около + gen.2)",
      },
      ruleStructured: {
        lead: {
          es: "El sistema cuantitativo del ruso incluye TRES construcciones adicionales: las FRACCIONES, el prefijo ПОЛ- + sustantivo, y las cantidades APPROXIMADAS. (1) FRACCIONES: «1/2 = одна вторая = половина» (un medio = la mitad); «0,5 = ноль целых пять десятых» (cero coma cinco); «1 1/2 = одна целая одна вторая = полтора (m/n) / полторы (f)» (uno y medio). «Полтора» se declina: полтора/полутора/полутора/полтора/полутора/о полутора. (2) ПОЛ- + sustantivo (sin sufijo): «полметра» (medio metro), «полкилометра» (medio kilómetro), «полкилограмма = полкило» (medio kilo), «полчаса» (media hora), «полгода» (medio año), «полпроцента» (medio por ciento). (3) APPROXIMADAS: «более/больше + Р.(2)» (más de), «менее/меньше + Р.(2)» (menos de), «около + Р.(2)» (aproximadamente, cerca de). El numeral también se pone en Р.(2).",
          en: "The Russian quantitative system includes THREE additional constructions: FRACTIONS, the prefix ПОЛ- + noun, and APPROXIMATE quantities. (1) FRACTIONS: 1/2 = одна вторая = половина; 1.5 = полтора(m/n)/полторы(f). (2) ПОЛ- + noun: полметра (half meter), полчаса (half hour), полгода (half year). (3) APPROXIMATE: более/менее/около + gen.(2).",
        },
        points: [
          { tag: { es: "1/2 fracciones", en: "1/2 fractions" }, text: { es: "«одна вторая» (un segundo) = «половина» (la mitad). «одна третья» (un tercio), «одна четвёртая» (un cuarto), «три пятых» (tres quintos). El numerador es un numeral cardinal (И.), el denominador es un ordinal (Р.): «две третьих» (dos tercios).", en: "«одна вторая» = «половина». Numerator = cardinal (nom.), denominator = ordinal (gen.)." } },
          { tag: { es: "decimales", en: "decimals" }, text: { es: "«0,5 = ноль целых пять десятых» (cero coma cinco); «1,5 = одна целая пять десятых» (uno coma cinco). La parte entera va en И.fem. (una), la decimal en Р.(2): «ноль целых» (cero enteros) + «пять десятых» (cinco décimos).", en: "«0,5 = ноль целых пять десятых»; «1,5 = одна целых пять десятых»." } },
          { tag: { es: "полтора / полторы", en: "полтора / полторы" }, text: { es: "«1,5 = полтора» (m/n: полтора месяца, полтора метра, полтора часа, полтора года, полтора километра) / «полторы» (f: полторы недели, полторы минуты, полторы страницы). Declinación: полтора(И.)/полутора(Р.)/полутора(Д.)/полтора(В.)/полутора(Т.)/о полутора(П.).", en: "«1,5 = полтора» (m/n) / «полторы» (f). Declension: полтора/полутора/полутора/полтора/полутора/о полутора." } },
          { tag: { es: "пол- + sustantivo", en: "пол- + noun" }, text: { es: "El prefijo ПОЛ- + sustantivo en Р.(2) (sin sufijo): «полметра» (medio metro), «полкилометра», «полкилограмма = полкило», «полчаса» (media hora), «полгода» (medio año), «полпроцента» (medio %), «полдня» (medio día), «полстакана» (medio vaso).", en: "Prefix ПОЛ- + noun in gen.(2): полметра, полчаса, полгода, полкило." } },
          { tag: { es: "approx: более/менее", en: "approx: более/менее" }, text: { es: "«более/больше + Р.(2)» (más de): «он прошёл более двух километров» (recorrió más de dos kilómetros). «менее/меньше + Р.(2)» (menos de): «студент занимался менее трёх часов» (estudió menos de tres horas). El numeral también va en Р.(2).", en: "«более + gen.(2)»: «более двух километров»; «менее + gen.(2)»: «менее трёх часов»." } },
          { tag: { es: "approx: около", en: "approx: около" }, text: { es: "«около + Р.(2)» (aproximadamente, cerca de): «население района составляет около тысячи человек» (la población del distrito es de alrededor de mil personas). «около ста лет назад» (hace alrededor de cien años). El numeral va en Р.(2).", en: "«около + gen.(2)»: «около тысячи человек», «около ста лет»." } },
          { tag: { es: "con sustantivo animado", en: "with animate noun" }, text: { es: "Con «более/менее/около» + sustantivo animado, el verbo va en plural neutro o 3.ª pl.: «около двухсот студентов пришли на лекцию» (alrededor de doscientos estudiantes vinieron a la clase).", en: "With «более/менее/около» + animate, verb is plural: «около двухсот студентов пришли»." } },
        ],
      },
      rule: {
        es: "El sistema cuantitativo del ruso se completa con TRES construcciones adicionales que el libro presenta en la Таблица 3 (pág 205) y en los ejercicios posteriores. La PRIMERA son las FRACCIONES. La fracción básica «1/2» se expresa de tres maneras: «одна вторая» (literalmente «una segunda», un medio), «половина» (la mitad, sustantivo), y «полтора/полторы» (uno y medio, para 1 1/2). Las demás fracciones se construyen con un numeral cardinal (el numerador, en nominativo) y un numeral ordinal (el denominador, en genitivo): «одна третья» (un tercio), «одна четвёртая» (un cuarto), «две третьих» (dos tercios), «три пятых» (tres quintos), «семь десятых» (siete décimos). Los números DECIMALES se leen como fracciones: «0,5 = ноль целых пять десятых» (cero enteros y cinco décimos), «1,5 = одна целая пять десятых» (uno entero y cinco décimos). La palabra «целая/целых» marca la parte entera, y la decimal va en genitivo plural. La forma «полтора» (1,5) es una forma especial para «uno y medio»: «полтора» para masculino/neutro («полтора месяца, полтора метра, полтора часа, полтора года, полтора километра, полтора процента») y «полторы» para femenino («полторы недели, полторы минуты, полторы страницы»). La declinación de «полтора» es: И. полтора/полторы, Р. полутора, Д. полутора, В. полтора/полторы, Т. полутора, П. о полутора. La SEGUNDA construcción es el prefijo ПОЛ- + sustantivo en genitivo (sin sufijo verbal), que significa «medio»: «полметра» (medio metro), «полкилометра» (medio kilómetro), «полкилограмма = полкило» (medio kilo), «полчаса» (media hora), «полгода» (medio año), «полпроцента» (medio por ciento), «полдня» (medio día), «полстакана» (medio vaso), «поллица» (medio rostro). La forma «пол-» se une directamente al sustantivo en genitivo singular, y es una palabra invariable (no se declina; se declina el sustantivo si es necesario: «до получаса», «в течение получаса»). La TERCERA construcción son las cantidades APPROXIMADAS, expresadas con tres adverbios: «более» o «больше» (más de) + genitivo; «менее» o «меньше» (menos de) + genitivo; «около» (alrededor de, cerca de) + genitivo. El libro da ejemplos: «он прошёл более двух километров» (recorrió más de dos kilómetros — el numeral «двух» va en genitivo); «студент занимался менее трёх часов» (el alumno estudió menos de tres horas — «трёх» en genitivo); «население района составляет около тысячи человек» (la población del distrito es de alrededor de mil personas — «тысячи» en genitivo). Otros ejemplos: «около ста лет назад» (hace alrededor de cien años), «более ста сорока километров в час» (más de ciento cuarenta kilómetros por hora), «около двухсот студентов» (alrededor de doscientos estudiantes). La regla es que el adverbio approximado rige el genitivo del numeral Y del sustantivo: «более двух километров» (gen. de «два» = «двух» + gen. de «километр» = «километров»). La trampa del hispanohablante es triple. Primera: el español usa «medio» como adjetivo invariable que se antepone («media hora, medio kilo, medio metro»), pero el ruso distingue tres formas: «половина» (sustantivo, «la mitad»), «полтора/полторы» (1,5, «uno y medio») y «пол-+ genitivo» (prefijo, «medio»). La elección depende del contexto: «la mitad del pastel» = «половина торта»; «una hora y media» = «полтора часа»; «medio kilo» = «полкило» o «полкилограмма»; «media hora» = «полчаса» (no *«половина часа» que significaría «la mitad de una hora», también correcto pero menos idiomático). Segunda: las fracciones se construyen con cardinal + ordinal en genitivo («две третьих» = dos tercios), no con un sustantivo como en español («dos tercios» usa el sustantivo «tercio»). El ruso descompone la fracción en numerador (cardinal) y denominador (ordinal en genitivo). Tercera: las cantidades approximadas rigen el genitivo del numeral Y del sustantivo, mientras que el español las construye con «más de / menos de / alrededor de» + el numeral en su forma normal. La consolidación de las tres construcciones permite al estudiante expresar cantidades no enteras y approximadas con precisión.",
        en: "The Russian quantitative system is completed with THREE additional constructions. FIRST: FRACTIONS. «1/2 = одна вторая = половина»; «1.5 = полтора(m/n)/полторы(f)»; «0.5 = ноль целых пять десятых». Other fractions: cardinal (numerator, nom.) + ordinal (denominator, gen.): «две третьих» (two thirds), «три пятых» (three fifths). Decimals: «целая/целых» marks the integer part. «Полтора» declension: полтора/полутора/полутора/полтора/полутора/о полутора. SECOND: prefix ПОЛ- + noun in gen.: «полметра» (half meter), «полчаса» (half hour), «полгода» (half year), «полкило» (half kilo). THIRD: APPROXIMATE quantities with «более/больше» (more than) + gen., «менее/меньше» (less than) + gen., «около» (about) + gen. Both numeral and noun in genitive: «более двух километров», «около тысячи человек». Traps: Spanish uses «medio» as invariable adjective; Russian distinguishes половина/полтора/пол-. Fractions use cardinal + ordinal (gen.). Approximate quantities take genitive of both numeral and noun.",
      },
      why: {
        es: "El español expresa las cantidades no enteras y approximadas con mecanismos distintos del ruso. Para las fracciones, el español usa sustantivos especializados («un medio, un tercio, un cuarto, tres quintos») o el adjetivo «medio» antepuesto («media hora, medio kilo, medio metro»). Para los decimales, usa la coma y lee «cero coma cinco» o «uno coma cinco». Para las aproximaciones, usa «más de / menos de / alrededor de / unos / aproximadamente» + el numeral en su forma normal. El ruso, en cambio, trata las fracciones como una construcción de DOS palabras (numeral cardinal + numeral ordinal en genitivo: «две третьих» = literalmente «dos del tercio»), los decimales como una lectura fraccional («ноль целых пять десятых» = «cero enteros cinco décimos»), y las aproximaciones como una construcción con adverbio + genitivo del numeral Y del sustantivo («более двух километров» = «más de dos de los kilómetros»). La razón estructural es que el ruso no tiene un sustantivo general para «fracción» (no existe un equivalente único de «tercio, quinto, décimo»); en su lugar, usa el ORDINAL en genitivo como denominador, lo que refleja la lógica matemática: «un tercio» = «una parte tercera» = «одна третья (часть)». Para el hispanohablante, la pista más útil es distinguir las TRES formas de «medio»: «половина» (sustantivo, «la mitad de algo»: «половина торта, половина работы»), «полтора/полторы» (1,5, «uno y medio»: «полтора часа, полтора килограмма»), y «пол-+ genitivo» (prefijo, «medio»: «полчаса, полгода, полметра, полкило»). La elección depende del matiz: si es «la mitad» → «половина»; si es «uno y medio» → «полтора»; si es «medio» (sin artículo) → «пол-». La segunda pista es que las fracciones se construyen como cardinal + ordinal en genitivo: «одна вторая» (1/2), «одна третья» (1/3), «одна четвёртая» (1/4), «две третьих» (2/3), «три пятых» (3/5). El denominador SIEMPRE es un ordinal en genitivo, concordando con el numerador en género y número. La tercera pista es que las cantidades approximadas rigen el genitivo del numeral: «более двух» (no *«более два»), «около тысячи» (no *«около тысяча»), «менее трёх» (no *«менее три»). El numeral pasa a genitivo porque el adverbio approximado lo gobierna. La consolidación de las tres construcciones permite al estudiante expresar cantidades no enteras y approximadas como en cualquier texto científico, periodístico o cotidiano ruso (medidas, edades, porcentajes, distancias, poblaciones).",
        en: "Spanish expresses non-integer and approximate quantities differently from Russian. Fractions use specialized nouns («un tercio, un cuarto») or the adjective «medio» («media hora»). Decimals use «cero coma cinco». Approximations use «más de / menos de / alrededor de» + numeral. Russian treats fractions as cardinal + ordinal in genitive («две третьих»), decimals as fractional reading («ноль целых пять десятых»), and approximations as adverb + genitive of both numeral and noun. Structural reason: Russian has no general noun for «fraction»; it uses the ORDINAL in genitive as denominator (reflecting «una parte tercera»). Clue 1: distinguish три формы de «medio»: половина (noun, «the half of»), полтора/полторы (1.5, «one and a half»), пол-+gen. (prefix, «half»). Clue 2: fractions = cardinal + ordinal in genitive (denominator always ordinal). Clue 3: approximate quantities take genitive of the numeral («более двух», «около тысячи»).",
      },
      table: {
        caption: {
          es: "Таблица · Fracciones, пол-+sustantivo y cantidades approximadas",
          en: "Table · Fractions, пол-+noun and approximate quantities",
        },
        headers: [
          { es: "concepto", en: "concept" },
          { es: "forma rusa", en: "Russian form" },
          { es: "significado", en: "meaning" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "1/2", en: "1/2" }, cells: ["одна вторая = половина", "un medio = la mitad", "половина торта (la mitad del pastel)"] },
          { label: { es: "1/3", en: "1/3" }, cells: ["одна третья", "un tercio", "одна третья часа (un tercio de hora)"] },
          { label: { es: "2/3", en: "2/3" }, cells: ["две третьих", "dos tercios", "две третьих студентов (2/3 de los estudiantes)"] },
          { label: { es: "0,5", en: "0.5" }, cells: ["ноль целых пять десятых", "cero coma cinco", "ноль целых пять десятых метра"] },
          { label: { es: "1,5 m/n", en: "1.5 m/n" }, cells: ["полтора", "uno y medio (m/n)", "полтора часа, полтора метра, полтора года"] },
          { label: { es: "1,5 f", en: "1.5 f" }, cells: ["полторы", "una y media (f)", "полторы недели, полторы минуты, полторы страницы"] },
          { label: { es: "medio (prefijo)", en: "half (prefix)" }, cells: ["пол- + Р.(2)", "medio + sustantivo", "полчаса, полгода, полметра, полкило, полпроцента"] },
          { label: { es: "más de", en: "more than" }, cells: ["более/больше + Р.(2)", "más de", "более двух километров, более ста лет"] },
          { label: { es: "menos de", en: "less than" }, cells: ["менее/меньше + Р.(2)", "menos de", "менее трёх часов, менее ста человек"] },
          { label: { es: "alrededor de", en: "about" }, cells: ["около + Р.(2)", "aproximadamente", "около тысячи человек, около ста лет назад"] },
        ],
      },
      examples: [
        { ru: "1/2 = одна вторая = половина. (fracción)", es: "1/2 = un medio = la mitad. (fracción)", en: "1/2 = one half." },
        { ru: "Полтора часа — это 1 час 30 минут. (1,5 m/n)", es: "Una hora y media son 1 hora 30 minutos. (1,5 m/n)", en: "An hour and a half is 1 hour 30 minutes." },
        { ru: "Я купил полкилограмма масла. (пол- + Р.2)", es: "Compré medio kilo de mantequilla. (пол- + gen.2)", en: "I bought half a kilo of butter." },
        { ru: "Он прошёл более двух километров. (более + Р.2)", es: "Recorrió más de dos kilómetros. (más de + gen.2)", en: "He walked more than two kilometers." },
        { ru: "Студент занимался менее трёх часов. (менее + Р.2)", es: "El estudiante estudió menos de tres horas. (menos de + gen.2)", en: "The student studied less than three hours." },
        { ru: "Население района составляет около тысячи человек. (около + Р.2)", es: "La población del distrito es de alrededor de mil personas. (alrededor de + gen.2)", en: "The district population is about a thousand people." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «una hora y media».", en: "Complete: 'an hour and a half'." },
          ru: "___ часа.",
          options: ["полтора", "полторы", "половина", "полчаса"],
          answer: "полтора",
          explanation: { es: "«час» (часа en Р.) es masculino, así que 1,5 → «полтора часа». (Aunque «часа» parezca femenino por la terminación, el sustantivo «час» es masculino.)", en: "«час» is masculine, so 1.5 → «полтора часа»." },
          trap: { es: "Trampa: aunque «часа» termine en -а, «час» es masculino → «полтора», no «полторы».", en: "Trap: «час» is masculine despite -а ending." },
        },
        {
          prompt: { es: "Completa: «media hora».", en: "Complete: 'half an hour'." },
          ru: "Я подождал ___ в кафе.",
          options: ["полчаса", "полтора часа", "полчас", "полчасов"],
          answer: "полчаса",
          explanation: { es: "Regla: «пол-» se une al sustantivo en genitivo para decir «medio»: «полчаса» es media hora, como «полдня» o «полкило».\nAsí se ve: «Я подождал полчаса в кафе.»", en: "Rule: «пол-» joins the noun in the genitive to say «half»: «полчаса» is half an hour, like «полдня» or «полкило».\nLike this: 'Я подождал полчаса в кафе.'" },
          trap: { es: "Ojo: «полтора часа» es hora y media (1,5), no media hora; y con «пол-» el sustantivo va en genitivo singular: «полчаса».", en: "Watch out: «полтора часа» is an hour and a half (1.5), not half an hour; and after «пол-» the noun stands in the singular genitive: «полчаса»." },
        },
        {
          prompt: { es: "Completa: «más de cien años».", en: "Complete: 'more than a hundred years'." },
          ru: "Это здание было построено ___ ста лет назад.",
          options: ["более", "около", "менее", "до"],
          answer: "более",
          explanation: { es: "Regla: «более» significa «más de» y va seguido de genitivo: «более ста лет».\nAsí se ve: «Это здание было построено более ста лет назад.»", en: "Rule: «более» means «more than» and is followed by the genitive: «более ста лет».\nLike this: 'Это здание было построено более ста лет назад.'" },
          trap: { es: "Ojo: «около» es «alrededor de», «менее» es «menos de» y «до» es «hasta»: las cuatro piden genitivo y se distinguen por el sentido.", en: "Watch out: «около» is «about», «менее» is «less than» and «до» is «up to»: all four take the genitive and differ in meaning." },
        },
      ],
    },

    // ---- 7.3 Порядковые числительные: formación, declinación como adjetivos, fechas ----
    {
      id: "b3l7-ordinal",
      title: {
        es: "Порядковые числительные: formación (-ый/-ий/-ой), declinación como adjetivos, fechas",
        en: "Ordinal numerals: formation (-ый/-ий/-ой), adjective declension, dates",
      },
      ruleStructured: {
        lead: {
          es: "Los numerales ordinales (порядковые числительные: первый, второй, третий, четвёртый, пятый, десятый, сотый...) responden a «КАКОЙ? КОТОРЫЙ?» (¿qué? ¿cuál/qué número?). Se forman del numeral cardinal añadiendo el sufijo adjetival -ЫЙ/-ИЙ/-ОЙ: пять → пятый, шесть → шестой, семь → седьмой, сто → сотый. Los ordinales se declinan COMO ADJETIVOS (primer grupo, en -ый/-ий/-ой): первый/первого/первому/первый/первым/о первом. La forma de acusativo animado = genitivo (первого), inanimado = nominativo (первый). Los compuestos (двадцать первый, сто пятьдесят второй...) declinan SOLO la última parte (el ordinal), mientras que las partes cardinales precedentes quedan en nominativo/invariable: «в тысяча девятьсот шестьдесят первом году» (en 1961). Las FECHAS usan el ordinal: «12 апреля 1961 года = двенадцатого апреля тысяча девятьсот шестьдесят первого года» (el 12 de abril de 1961); los siglos: «XX век = двадцатый век».",
          en: "Ordinal numerals (первый, второй, третий...) answer «КАКОЙ? КОТОРЫЙ?» (which?). Formed from cardinal + adjective suffix -ЫЙ/-ИЙ/-ОЙ: пять → пятый. Decline LIKE ADJECTIVES: первый/первого/первому. Compound ordinals decline only the last part: «в тысяча девятьсот шестьдесят первом году» (in 1961). Dates: «12 апреля 1961 года».",
        },
        points: [
          { tag: { es: "formación", en: "formation" }, text: { es: "Cardinal + sufijo adjetival: пять → пятый, шесть → шестой, семь → седьмой, восемь → восьмой, девять → девятый, десять → десятый, сто → сотый, тысяча → тысячный, миллион → миллионный. Los tres sufijos: -ЫЙ (después de consonante dura: пятый, десятый), -ИЙ (después de consonante blanda: третий, седьмой—forma especial), -ОЙ (con acento en la desinencia: шестой, восьмой).", en: "Cardinal + adjective suffix: пять→пятый, шесть→шестой, сто→сотый. Suffixes: -ЫЙ, -ИЙ, -ОЙ." } },
          { tag: { es: "formas especiales", en: "special forms" }, text: { es: "Formas irregulares: первый (no *одиный, de «один»), второй (no *дваый, de «два»), третий (no *триый, raíz supletiva), четвёртый (de «четыре» con -ёрт-). Estas cuatro formas se memorizan.", en: "Irregular forms: первый, второй, третий (suppletive), четвёртый." } },
          { tag: { es: "declinación como adjetivos", en: "adjective declension" }, text: { es: "Se declinan como adjetivos de la 1.ª clase (en -ый/-ий/-ой): первый (И.м.) / первого (Р.м.) / первому (Д.м.) / первый (В.m.inanim) o первого (В.m.anim) / первым (Т.м.) / о первом (П.м.); первая / первой / первой / первую / первой / о первой (f.); первое / первого / первому / первое / первым / о первом (n.).", en: "Decline like 1st-class adjectives: первый/первого/первому/первым/о первом." } },
          { tag: { es: "compuestos: solo última parte", en: "compounds: last part only" }, text: { es: "En los ordinales compuestos (двадцать первый, сто пятьдесят второй...), SOLO se declina la última parte (el ordinal); las partes cardinales precedentes quedan en nominativo: «двадцать первый ученик» (И.) → «двадцать первого ученика» (Р.) → «двадцать первому ученику» (Д.). La parte cardinal «двадцать» no se declina.", en: "In compound ordinals, ONLY the last (ordinal) part declines: «двадцать первого» (gen.). Cardinal parts stay nominative." } },
          { tag: { es: "fechas: día + месяц + año", en: "dates: day + month + year" }, text: { es: "Fechas: el DÍA en В.(4) numeral cardinal o Р.(2), el MES en Р.(2), el AÑO en ordinal Р.(2) + «год»: «12 апреля 1961 года = двенадцатое апреля тысяча девятьсот шестьдесят первого года» (escrito) o «двенадцатого апреля...» (hablado). El siglo: «XX век = двадцатый век» (И.) / «в двадцатом веке» (П.).", en: "Dates: day + month (gen.) + year (ordinal gen. + год): «12 апреля 1961 года». Century: «XX век = двадцатый век»." } },
          { tag: { es: "en numeración de pasos", en: "step numbering" }, text: { es: "Los ordinales numeran pasos, plantas, cursos, grados: «на пятом этаже» (en el 5.º piso), «в десятом классе» (en 10.º curso), «на третьем курсе» (en 3.º año universitario), «второй раз» (segunda vez), «первый этаж» (primera planta).", en: "Ordinals number steps, floors, grades: «на пятом этаже», «в десятом классе», «второй раз»." } },
        ],
      },
      rule: {
        es: "Los numerales ordinales (порядковые числительные: первый, второй, третий, четвёртый, пятый, шестой, седьмой, восьмой, девятый, десятый, одиннадцатый... двадцатый, тридцатый, пятидесятый, сотый, тысячный, миллионный) responden a las preguntas «КАКОЙ?» (¿qué?) y «КОТОРЫЙ?» (¿cuál/qué número en una serie?). Se forman a partir del numeral cardinal añadiendo el sufijo adjetival -ЫЙ/-ИЙ/-ОЙ. La distribución de los sufijos sigue las reglas de los adjetivos: -ЫЙ después de consonante dura («пятый, десятый, девятый, сотый»), -ОЙ cuando el acento recae en la desinencia («шестой, восьмой, простой»), -ИЙ después de consonante blanda («третий, четвертый—con reducción, седьмой»). Las formas de los cuatro primeros son IRREGULARES y supletivas: «первый» (de «один», no *«одинный»), «второй» (de «два», no *«дваый»), «третий» (de «три», raíz supletiva «трет-»), «четвёртый» (de «четыре», con la sílaba «-ёрт-»). Estas cuatro formas se memorizan. Para los demás, la formación es regular: «пять → пятый, шесть → шестой, семь → седьмой, восемь → восьмой, девять → девятый, десять → десятый, двадцать → двадцатый, тридцать → тридцатый, сорок → сороковой, пятьдесят → пятидесятый, сто → сотый, тысяча → тысячный, миллион → миллионный». Los ordinales se declinan COMO ADJETIVOS de la primera clase (en -ый/-ий/-ой), con concordancia plena de género, número y caso. El libro da la declinación completa de «первый» en la Таблица 7-А: «первый космический полёт сыграл большую роль» (И.м.), «после первого космического полёта» (Р.м.), «посвящено первому космическому полёту» (Д.м.), «совершил первый космический полёт» (В.м.inanim = И.), «следил за первым космическим полётом» (Т.м.), «о первом космическом полёте» (П.м.). La declinación femenina: «первая/первой/первой/первую/первой/о первой»; neutra: «первое/первого/первому/первое/первым/о первом»; plural: «первые/первых/первым/первые(first anim: первых)/первыми/о первых». El acusativo sigue la regla animada: para sustantivos animados, el В. del ordinal es como el Р. («вижу первого ученика»); para inanimados, es como el И. («вижу первый этаж»). En los ordinales COMPUESTOS (двадцать первый, сто пятьдесят второй, тысяча девятьсот шестьдесят первый), SOLO se declina la ÚLTIMA parte (el ordinal); todas las partes cardinales precedentes quedan en NOMINATIVO invariable. El libro no lo explicita en la Таблица 7, pero es la regla general de los ordinales compuestos: «двадцать первый ученик» (И.) → «двадцать первого ученика» (Р.) → «двадцать первому ученику» (Д.) → «двадцать первым учеником» (Т.) → «о двадцать первом ученике» (П.). La parte cardinal «двадцать» no se declina, queda en nominativo. Esta regla es esencial para las FECHAS. Las fechas rusas se construyen así: el DÍA se expresa con un numeral cardinal en acusativo (o genitivo en estilo hablado) + el MES en genitivo + el AÑO en ordinal genitivo + «год» en genitivo. Así, «12 апреля 1961 года» (escrito con números arábigos) se lee «двенадцатое апреля тысяча девятьсот шестьдесят первого года» (escrito/formal: В. del día) o «двенадцатого апреля...» (hablado: Р. del día). El año «1961» se descompone en «тысяча (1000, cardinal, nominativo invariable) + девятьсот (900, cardinal, nominativo) + шестьдесят (60, cardinal, nominativo) + первый (1, ordinal, en genitivo: первого) + года (genitivo de год)». Solo el último componente «первый» se declina al genitivo «первого»; los demás cardinales (тысяча, девятьсот, шестьдесят) quedan en nominativo. Los SIGLOS se expresan con ordinales: «XX век = двадцатый век» (el siglo XX), «в двадцатом веке» (en el siglo XX, П.), «XXI век = двадцать первый век». Los ordinales numeran también plantas («на пятом этаже» = en el 5.º piso), cursos («в десятом классе» = en 10.º curso), años universitarios («на третьем курсе» = en 3.º año), repeticiones («второй раз» = segunda vez), partes («первая часть» = primera parte). La trampa del hispanohablante es triple. Primera: el español usa cardinales para las fechas («el 12 de abril de 1961») y para las plantas («el quinto piso», a veces con «5.º»), mientras que el ruso usa ordinales para el año y el siglo, y cardinales para el día y el mes. Así, «1961» es ordinal («тысяча девятьсот шестьдесят первого года»), pero «12» es cardinal («двенадцатое/двенадцатого апреля»). Segunda: en los ordinales compuestos, solo la última parte se declina; las cardinales precedentes quedan en nominativo. El español, al no declinar, no distingue. Tercera: la declinación de los ordinales es la de los adjetivos, no la de los numerales cardinales. Así, «пять» (cardinal) se declina como «площадь» (пяти, пятью), pero «пятый» (ordinal) se declina como un adjetivo (пятого, пятому, пятым). La consolidación de los ordinales permite al estudiante fechar, ordenar y clasificar con precisión, y es esencial para la lectura de cualquier texto histórico, científico o periodístico.",
        en: "Ordinal numerals (первый, второй, третий...) answer «КАКОЙ? КОТОРЫЙ?». Formed from cardinal + adjective suffix -ЫЙ/-ИЙ/-ОЙ. First four are irregular/suppletive: первый, второй, третий, четвёртый. Decline LIKE ADJECTIVES (1st class): первый/первого/первому/первым/о первом. Animate accusative = genitive; inanimate = nominative. COMPOUND ordinals decline ONLY the last (ordinal) part; cardinal parts stay nominative: «двадцать первого» (gen.). DATES: day (cardinal) + month (gen.) + year (ordinal gen. + год): «12 апреля 1961 года = двенадцатое апреля тысяча девятьсот шестьдесят первого года» — only «первого» (the last component) declines to genitive; «тысяча, девятьсот, шестьдесят» stay nominative. CENTURIES: «XX век = двадцатый век». Traps: Spanish uses cardinals for dates; Russian uses ordinals for year/century. Compound ordinals decline only last part. Ordinal declension = adjective declension (not cardinal).",
      },
      why: {
        es: "El español usa los numerales ordinales de manera mucho más restringida que el ruso. En español, los ordinales («primero, segundo, tercero, cuarto») se usan sobre todo para los primeros elementos («el primer piso, el segundo capítulo, la tercera vez»), pero para números altos se prefieren los cardinales: «el piso cinco» (no *«el quinto piso» en contextos cotidianos), «el año 1961» (no *«el milésimo noningentésimo sexagésimo primer año»), «el siglo XX» (no *«el vigésimo siglo»). Las fechas usan cardinales: «el 12 de abril de 1961». El ruso, en cambio, usa ordinales de manera sistemática para TODA la numeración ordinal: plantas («на пятом этаже»), cursos («в десятом классе»), años universitarios («на третьем курсе»), fechas (el AÑO en ordinal: «тысяча девятьсот шестьдесят первого года»), siglos («двадцатый век»), capítulos, párrafos, repeticiones. La razón estructural es que el ruso trata la ordinalidad como una categoría adjetiva plena: el ordinal es un ADJETIVO que se declina con las mismas desinencias que los adjetivos cualitativos (первый como новый, второй como молодой), y que concuerda en género, número y caso con el sustantivo al que modifica. Para el hispanohablante, la pista más útil es que el AÑO en las fechas rusas es siempre un ORDINAL en genitivo: «в 1961 году = в тысяча девятьсот шестьдесят первом году» (en 1961 — preposicional), «1961 года = тысяча девятьсот шестьдесят первого года» (de 1961 — genitivo). Solo el último componente («первом/первого») se declina; los cardinales precedentes (тысяча, девятьсот, шестьдесят) quedan en nominativo. La segunda pista es que los SIGLOS usan ordinales: «XX век = двадцатый век» (И.), «в XX веке = в двадцатом веке» (П.), «XXI век = двадцать первый век». La tercera pista es que los ordinales se declinan como adjetivos, no como cardinales: «пять» → «пяти» (como площадь), pero «пятый» → «пятого» (como adjetivo). La cuarta pista es que en los compuestos solo se declina la última parte: «двадцать первый» → «двадцать первого» (gen.), «двадцать первому» (dat.), «двадцать первым» (inst.), «о двадцать первом» (prep.) — «двадцать» no cambia. La quinta pista es la numeración de plantas: en Rusia, la «первый этаж» es la planta baja (el 1.º), así que «на пятом этаже» = en el 5.º piso (6.º en España). La consolidación de los ordinales permite al estudiante fechar, ordenar y clasificar con precisión.",
        en: "Spanish uses ordinals much more restrictively than Russian. Spanish prefers cardinals for high numbers («piso cinco», «año 1961», «siglo XX») and uses ordinals mainly for the first elements. Dates use cardinals: «el 12 de abril de 1961». Russian uses ordinals systematically for ALL ordinal numbering: floors, grades, years, dates (the YEAR is ordinal), centuries, chapters. Structural reason: Russian treats ordinality as a full adjective category — the ordinal is an ADJECTIVE declining like qualitative adjectives (первый like новый), agreeing in gender/number/case. Clue 1: the YEAR in dates is always an ordinal in genitive: «в 1961 году = в тысяча девятьсот шестьдесят первом году» — only the last component declines. Clue 2: centuries use ordinals: «двадцатый век». Clue 3: ordinals decline like adjectives, not cardinals («пятого», not «пяти»). Clue 4: compounds decline only last part («двадцать первого»). Clue 5: «первый этаж» = ground floor, so «на пятом этаже» = 5th floor.",
      },
      table: {
        caption: {
          es: "Таблица · Ordinales: formación, declinación (como adjetivos), fechas",
          en: "Table · Ordinals: formation, declension (like adjectives), dates",
        },
        headers: [
          { es: "cardinal", en: "cardinal" },
          { es: "ordinal", en: "ordinal" },
          { es: "declinación (И./Р./Д.)", en: "declension (Nom./Gen./Dat.)" },
          { es: "uso", en: "use" },
        ],
        rows: [
          { label: { es: "один", en: "один" }, cells: ["первый (irreg.)", "первый / первого / первому", "первый этаж (1.º piso = planta baja)"] },
          { label: { es: "два", en: "два" }, cells: ["второй (irreg.)", "второй / второго / второму", "второй раз (2.ª vez)"] },
          { label: { es: "три", en: "три" }, cells: ["третий (irreg.)", "третий / третьего / третьему", "на третьем курсе (3.º año univ.)"] },
          { label: { es: "четыре", en: "четыре" }, cells: ["четвёртый (irreg.)", "четвёртый / четвёртого / четвёртому", "четвёртый этаж (4.º piso)"] },
          { label: { es: "пять", en: "пять" }, cells: ["пятый", "пятый / пятого / пятому", "на пятом этаже (en 5.º piso)"] },
          { label: { es: "десять", en: "десять" }, cells: ["десятый", "десятый / десятого / десятому", "в десятом классе (10.º curso)"] },
          { label: { es: "двадцать", en: "двадцать" }, cells: ["двадцатый", "двадцатый / двадцатого / двадцатому", "двадцатый век (siglo XX)"] },
          { label: { es: "сто", en: "сто" }, cells: ["сотый", "сотый / сотого / сотому", "сотый раз (100.ª vez)"] },
          { label: { es: "compuesto", en: "compound" }, cells: ["двадцать первый", "двадцать первый / первого / первому", "solo última parte declina"] },
          { label: { es: "año 1961", en: "year 1961" }, cells: ["тысяча девятьсот шестьдесят первый", "в 1961 году = ...первом году (П.)", "solo «первом» se declina"] },
        ],
      },
      examples: [
        { ru: "Первый космический полёт сыграл большую роль. (И.м.)", es: "El primer vuelo espacial desempeñó un gran papel. (И.м.)", en: "The first space flight played a great role." },
        { ru: "12 апреля 1961 года Ю.А. Гагарин совершил первый полёт. (fecha)", es: "El 12 de abril de 1961 Y.A. Gagarin realizó el primer vuelo. (fecha)", en: "On April 12, 1961, Gagarin made the first flight." },
        { ru: "Я живу на пятом этаже. (П.: ordinal como adjetivo)", es: "Vivo en el quinto piso. (П.: ordinal como adjetivo)", en: "I live on the fifth floor." },
        { ru: "В двадцатом веке произошли большие изменения. (П.: siglo XX)", es: "En el siglo XX ocurrieron grandes cambios. (П.: siglo XX)", en: "Great changes occurred in the twentieth century." },
        { ru: "В тысяча девятьсот шестьдесят первом году Гагарин полетел в космос. (año en П.)", es: "En 1961 Gagarin voló al cosmos. (año en П.)", en: "In 1961 Gagarin flew into space." },
        { ru: "Двадцать первого ученика наградили грамотой. (Р.: compuesto, solo última parte)", es: "Al vigésimo primer alumno lo premiaron con un diploma. (Р.: compuesto, solo última parte)", en: "The twenty-first student was awarded a diploma." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Vivo en el quinto piso».", en: "Complete: 'I live on the fifth floor'." },
          ru: "Я живу на ___ этаже.",
          options: ["пятом", "пятый", "пяти", "пятью"],
          answer: "пятом",
          explanation: { es: "«пять → пятый» (ordinal, como adjetivo). П.м.: «на пятом этаже». No «пяти» (Р. del cardinal).", en: "«пятый» (ordinal, like adjective). Prep.: «на пятом этаже»." },
          trap: { es: "Trampa: «пяти» es Р. del cardinal «пять»; el ordinal se declina como adjetivo → «пятом».", en: "Trap: «пяти» is gen. of cardinal; ordinal declines like adjective → «пятом»." },
        },
        {
          prompt: { es: "Completa el año («en 1961»).", en: "Complete the year ('in 1961')." },
          ru: "В ___ году Гагарин полетел в космос.",
          options: ["тысяча девятьсот шестьдесят первом", "тысяча девятьсот шестьдесят первый", "тысяче девятисот шестидесяти первом", "тысяча девятьсот шестьдесят один"],
          answer: "тысяча девятьсот шестьдесят первом",
          explanation: { es: "Año = ordinal compuesto en П.: solo la última parte «первом» se declina; los cardinales (тысяча, девятьсот, шестьдесят) quedan en nominativo.", en: "Year = compound ordinal in prep.: only last part «первом» declines; cardinals stay nominative." },
          trap: { es: "Trampa: no se declinan los cardinales (*«тысяче девятисот...»); solo el último ordinal.", en: "Trap: do not decline the cardinal parts." },
        },
        {
          prompt: { es: "Completa con «vigésimo primero».", en: "Complete with 'twenty-first'." },
          ru: "Директор школы познакомился с ___ учеником.",
          options: ["двадцать первым", "двадцати первого", "двадцать первого", "двадцати первым"],
          answer: "двадцать первым",
          explanation: { es: "Т. de ordinal compuesto: solo la última parte «первым» se declina; «двадцать» queda en nominativo: «с двадцать первым учеником».", en: "Inst. of compound ordinal: only last part «первым» declines." },
          trap: { es: "Trampa: «двадцати» sería declinar el cardinal (incorrecto); «двадцать» se queda en И.", en: "Trap: do not decline the cardinal «двадцать»." },
        },
      ],
    },

    // ---- 7.4 Деепричастия: formación НСВ (-а/-я, simultáneo) y СВ (-в/-вши, anterior) ----
    {
      id: "b3l7-gerund-formation",
      title: {
        es: "Деепричастия: formación НСВ (-а/-я, simultáneo) y СВ (-в/-вши, anterior)",
        en: "Gerunds: imperfective formation (-а/-я, simultaneous) and perfective (-в/-вши, prior)",
      },
      ruleStructured: {
        lead: {
          es: "Los ДЕЕПРИЧАСТИЯ (gerundios / adverbios verbales) son formas que expresan una ACCIÓN SECUNDARIA simultánea o anterior a la acción PRINCIPAL del verbo. Son formas INVARIABLES (no se conjugan) y se usan sobre todo en el lenguaje ESCRITO y formal (при чтении газет, журналов, учебников); en el habla coloquial son raros. Hay DOS tipos según el aspecto. НСВ → деепричастия НСВ con sufijos -А/-Я (читать → читая, решать → решая, говорить → говоря, спешить → спеша; refl. -ась/-ясь: находиться → находясь, ложиться → ложась): expresan acciones SIMULTÁNEAS con la acción principal («читая газету, узнаём новости = читаем газету и узнаём новости»). СВ → деепричастия СВ con sufijos -В/-ВШИ (прочитать → прочитав, решить → решив, сказать → сказав; refl. -вшись: вернуться → вернувшись, проснуться → проснувшись): expresan acciones SECUENCIALES o ANTERIORES a la acción principal («прочитав газету, узнали новости = прочитали газету и узнали новости»).",
          en: "Gerunds (деепричастия) express a SECONDARY action simultaneous or prior to the MAIN verb. They are INVARIABLE and used mainly in WRITTEN/formal speech. Two types by aspect. Imperfective → -А/-Я (читать → читая): SIMULTANEOUS actions. Perfective → -В/-ВШИ (прочитать → прочитав; вернуться → вернувшись): SEQUENTIAL/PRIOR actions.",
        },
        points: [
          { tag: { es: "НСВ: -а/-я (simultáneo)", en: "imperfective: -а/-я (simultaneous)" }, text: { es: "Del НСВ, 3.ª persona plural (они) presente, quitar -ут/-ют/-ат/-ят y añadir -А/-Я: читать → читают → читая; решать → решают → решая; говорить → говорят → говоря; спешить → спешат → спеша. Acción SIMULTÁNEA: «читая газету, узнаём новости» = «читаем газету и узнаём новости».", en: "From imperfective, 3rd pl. present, drop -ут/-ют/-ат/-ят, add -А/-Я: читать → читая. Simultaneous action." } },
          { tag: { es: "НСВ reflexivo: -ась/-ясь", en: "imperfective reflexive: -ась/-ясь" }, text: { es: "Con -ся: la -ся se convierte en -сь después del sufijo -а/-я: находиться → находятся → находясь; ложиться → ложатся → ложась; заниматься → занимаясь; встречаться → встречаясь.", en: "With -ся: becomes -сь after -а/-я: находиться → находясь; заниматься → занимаясь." } },
          { tag: { es: "НСВ excepciones", en: "imperfective exceptions" }, text: { es: "Verbos en -овать/-евать forman en -УЯ: рисовать → рисуя, танцевать → танцуя, создавать → создавая (de создавати), исследовать → исследуя. Verbos en -авать conservan -АВА: вставать → вставая, узнавать → узнавая.", en: "Verbs in -овать/-евать form in -УЯ: рисовать → рисуя, танцевать → танцуя. Verbs in -авать keep -АВА: вставать → вставая." } },
          { tag: { es: "СВ: -в/-вши (anterior)", en: "perfective: -в/-вши (prior)" }, text: { es: "Del СВ, pasado masculino, quitar -л y añadir -В (o -ВШИ, más raro/literario): прочитать → прочитал → прочитав; решить → решил → решив; сказать → сказал → сказав; сделать → сделал → сделав. Acción ANTERIOR: «прочитав газету, узнали новости» = «прочитали газету и узнали новости».", en: "From perfective, past masc., drop -л, add -В: прочитать → прочитав; решить → решив. Prior action." } },
          { tag: { es: "СВ reflexivo: -вшись", en: "perfective reflexive: -вшись" }, text: { es: "Con -ся: la -ся se convierte en -ШИСЬ (siempre -вшись): вернуться → вернулся → вернувшись; проснуться → проснулся → проснувшись; встретиться → встретившись; поздороваться → поздоровавшись.", en: "With -ся: becomes -ВШИСЬ: вернуться → вернувшись; проснуться → проснувшись." } },
          { tag: { es: "СВ excepciones", en: "perfective exceptions" }, text: { es: "Algunos verbos СВ forman el деепричастие con -А/-Я (como НСВ) en vez de -В: прийти → придя; унести → унеся; перевести → переведя; привести → приведя; вывести → выведя. Son verbos cuyo pasado masculino no termina en -л (пришёл, нёс, вёл).", en: "Some perfective verbs form with -А/-Я instead of -В: прийти → придя; унести → унеся; перевести → переведя." } },
          { tag: { es: "verbos sin деепричастие", en: "verbs without gerund" }, text: { es: "Algunos verbos NO forman деепричастия: писать, беречь, петь, бежать, ехать, лгать, шить, ждать (a veces), мочь. El libro lo destaca: «от некоторых глаголов деепричастия не образуются: писать, беречь, петь, бежать...».", en: "Some verbs do NOT form gerunds: писать, беречь, петь, бежать, ехать." } },
          { tag: { es: "invariabilidad + tiempo", en: "invariability + tense" }, text: { es: "El деепричастие es INVARIABLE (no marca persona, género ni número). Su TIEMPO depende del verbo principal: «читая газеты, я узнаю / узнавал / будешь узнавать новости» (НСВ: simultáneo en presente, pasado o futuro). «сделав работу, я смогу / он отдохнул / вы отдохнёте» (СВ: anterior al verbo principal, en cualquier tiempo).", en: "The gerund is INVARIABLE. Its TENSE depends on the main verb: НСВ simultaneous in present/past/future; СВ prior to the main verb in any tense." } },
        ],
      },
      rule: {
        es: "Los ДЕЕПРИЧАСТИЯ (gerundios o adverbios verbales) son formas verbales que expresan una ACCIÓN SECUNDARIA que acompaña a la acción PRINCIPAL del verbo de la oración. Su función es describir CÓMO, CUÁNDO o BAJO QUÉ CONDICIÓN se realiza la acción principal, sin recurrir a una subordinada. Son formas INVARIABLES (no se conjugan por persona, género ni número) y se usan sobre todo en el lenguaje ESCRITO y formal — el libro lo dice: «эти формы вы встретите при чтении газет, журналов, учебников. В разговорной речи эти формы не употребляются или употребляются очень редко». En el habla coloquial se evitan y se prefieren construcciones con dos verbos finitos coordinados («читал и узнавал») o subordinadas («когда читал, узнавал»). Hay DOS tipos de деепричастия según el aspecto del verbo del que se forman. Los деепричастия НСВ (несовершенного вида) se forman a partir del verbo НСВ, concretamente de la 3.ª persona del plural del presente (они), quitando la desinencia -ут/-ют/-ат/-ят y añadiendo el sufijo -А/-Я. El libro da los ejemplos en la Таблица 9: «читать → читают → читая», «решать → решают → решая», «говорить → говорят → говоря», «спешить → спешат → спеша». Los деепричастия НСВ expresan acciones SIMULTÁNEAS con la acción principal (одновременные действия): «читая газету, узнаём новости = читаем газету и узнаём новости», «думая о семье, вспоминает детство = думает о семье и вспоминает детство», «объясняя теорему, рисовал схему = объяснял теорему и рисовал схему». Los verbos reflexivos en -ся forman el деепричастие НСВ con -ась/-ясь (la -ся se convierte en -сь después del sufijo): «находиться → находятся → находясь», «ложиться → ложатся → ложась», «заниматься → занимаясь», «встречаться → встречаясь». Los verbos en -ОВАТЬ/-ЕВАТЬ forman el деепричастие en -УЯ: «рисовать → рисуя», «танцевать → танцуя», «исследовать → исследуя», «использовать → используя». Los verbos en -АВАТЬ conservan el grupo -АВА: «вставать → вставая», «узнавать → узнавая», «создавать → создавая». Los деепричастия СВ (совершенного вида) se forman a partir del verbo СВ, concretamente del pasado masculino (él), quitando la desinencia -л y añadiendo el sufijo -В (o -ВШИ, forma más rara y literaria). El libro da: «прочитать → прочитал → прочитав», «решить → решил → решив», «сказать → сказал → сказав», «сделать → сделал → сделав», «заработать → заработав», «увидеть → увидев», «открыть → открыв», «встретиться → встретившись» (con -ся → -вшись: «вернуться → вернулся → вернувшись», «проснуться → проснулся → проснувшись»). Los деепричастия СВ expresan acciones SECUENCIALES o ANTERIORES a la acción principal (последовательные действия): «прочитав газету, узнали новости = прочитали газету и узнали новости», «подумав о семье, вспомнил детство = подумал о семье и вспомнил детство», «объяснив теорему, нарисовал схему = объяснил теорему и нарисовал схему», «прочитав статью, переведёт её = прочитает статью и переведёт её». Algunos verbos СВ forman el деепричастие con el sufijo -А/-Я (como los НСВ) en vez de -В; son los verbos cuyo pasado masculino NO termina en -л (sino en una consonante o raíz supletiva): «прийти → пришёл → придя», «унести → нёс → унеся», «перевести → перевёл → переведя», «привести → привёл → приведя», «вывести → вывел → выведя». El libro los recoge: «прийти → придя, унести → унеся, перевести → переведя». Algunos verbos NO forman деепричастия en absoluto; el libro lo destaca: «от некоторых глаголов деепричастия не образуются: писать, беречь, петь, бежать...». La lista completa incluye: писать, беречь, петь, бежать, ехать, лгать, шить, мочь, ждать (a veces acepta «ожидая» pero no «ждя»). Para estos verbos, la acción secundaria se expresa con una subordinada o con una coordinación. La regla del TIEMPO es capital: el деепричастие es INVARIABLE y no marca tiempo propio; su relación temporal depende del verbo principal. El libro lo muestra en la Таблица 10: con un деепричастие НСВ, la acción secundaria es SIMULTÁNEA al verbo principal, sea cual sea su tiempo: «читая газеты, я узнаю новости (presente), мы узнавали новости (pasado), ты будешь узнавать новости (futuro)» = «я читаю/читал/буду читать газеты и узнаю/узнавал/будешь узнавать». Con un деепричастие СВ, la acción secundaria es ANTERIOR al verbo principal, sea cual sea su tiempo: «сделав работу, я смогу отдохнуть (futuro), он отдохнул (pasado), она отдохнула (pasado), вы отдохнёте (futuro)» = «я сделаю работу и смогу отдохнуть; он сделал y отдохнул; etc.». La trampa del hispanohablante es triple. Primera: el español usa el gerundio (-ando/-iendo, -ado/-ido) de manera mucho más amplia que el ruso, y no distingue entre simultáneo y anterior con la misma precisión. El ruso marca la distinción en la FORMA: НСВ -а/-я = simultáneo; СВ -в/-вши = anterior. Así, «leyendo el periódico, me entero» = «читая газету, узнаю» (НСВ, simultáneo); «habiendo leído el periódico, me enteré» = «прочитав газету, узнал» (СВ, anterior). Segunda: el español usa «gerundio de posterioridad» («salió de casa, yendo al cine»), que el ruso NO admite: el деепричастие СВ debe expresar una acción ANTERIOR, no posterior. Para expresar posterioridad, el ruso usa dos verbos coordinados: «вышел из дома и пошёл в кино» (salió de casa y fue al cine). Tercera: algunos verbos no forman деепричастия, y el hispanohablante debe aprender a evitar el gerundio con esos verbos y usar una subordinada: en vez de *«бегая, он упал» (бежать no tiene деепричастие), se dice «когда он бежал, он упал» o «он бежал и упал». La consolidación de los деепричастия НСВ/СВ permite al estudiante condensar dos acciones en una sola oración con la relación temporal precisa, y es esencial para la lectura y la producción de textos escritos rusos.",
        en: "Gerunds (деепричастия) express a SECONDARY action accompanying the MAIN verb. They are INVARIABLE and used mainly in WRITTEN/formal speech (rare in conversation). Two types by aspect. IMPERFECTIVE gerunds (НСВ) formed from 3rd pl. present + -А/-Я: читать → читая, говорить → говоря. They express SIMULTANEOUS actions: «читая газету, узнаём новости = читаем и узнаём». Reflexive: -ась/-ясь (находясь, занимаясь). Verbs in -овать → -уя (рисуя, танцуя). Verbs in -авать keep -ава (вставая). PERFECTIVE gerunds (СВ) formed from past masc. + -В: прочитать → прочитав, решить → решив. They express PRIOR/SEQUENTIAL actions: «прочитав газету, узнали новости = прочитали и узнали». Reflexive: -вшись (вернувшись, проснувшись). Some perfective verbs use -А/-Я instead of -В: прийти → придя, унести → унеся. Some verbs do NOT form gerunds: писать, беречь, петь, бежать. TENSE: the gerund is invariable; its time relation depends on the main verb (НСВ simultaneous in any tense; СВ prior in any tense). Traps: Spanish uses gerund more broadly; Russian marks simultaneous (НСВ -а/-я) vs prior (СВ -в) in the form. Russian does NOT allow «gerund of posteriority»; use two coordinated verbs. Some verbs have no gerund; use a subordinate.",
      },
      why: {
        es: "El español usa el gerundio (-ando/-iendo para el simultáneo, -ado/-ido con «haber» para el anterior) de manera mucho más amplia y flexible que el ruso. El gerundio español puede expresar simultaneidad («leyendo el periódico, me entero»), anterioridad («habiendo leído el periódico, me enteré»), posterioridad («salió de casa, yendo al cine»), condición («estudiando, aprenderás»), concesión («aunque estudiando mucho, no aprobó») y causa («estudiando mucho, aprobó»). El ruso, en cambio, trata el деепричастие como una forma que marca ÚNICAMENTE la relación temporal de simultaneidad (НСВ) o anterioridad (СВ) con el verbo principal, y distingue los dos matices en la FORMA del sufijo: -а/-я para simultáneo, -в/-вши para anterior. La razón estructural es que el ruso trata el aspecto como una categoría que codifica la PERSPECTIVA TEMPORAL interna del evento: el НСВ ve la acción secundaria como un proceso abierto simultáneo al principal; el СВ la ve como un punto cerrado anterior al principal. Para el hispanohablante, la pista más útil es el SUFIJO: si el деепричастие termina en -а/-я (читая, говоря, находясь), es НСВ y la acción es simultánea; si termina en -в/-вши (прочитав, решив, вернувшись), es СВ y la acción es anterior. La segunda pista es el TIEMPO del verbo del que se forma: si se forma del presente (читают → читая), es НСВ; si se forma del pasado (прочитал → прочитав), es СВ. La tercera pista es que el деепричастие НСВ puede acompañar a un verbo principal en cualquier tiempo (presente, pasado, futuro), pero la relación es siempre de simultaneidad: «читая, я узнаю/узнавал/будешь узнавать». El деепричастие СВ también puede acompañar a un verbo en cualquier tiempo, pero la relación es siempre de anterioridad: «прочитав, он отдохнёт/отдохнул/отдохнёт». La cuarta pista es que el ruso NO admite el «gerundio de posterioridad» tan frecuente en español («salió de casa, cerrando la puerta» = *«выйдя из дома, закрыв дверь» sería incorrecto si la acción de cerrar es POSTERIOR a salir). El ruso exige que la acción del деепричастие sea simultánea o anterior, nunca posterior; para la posterioridad, usa dos verbos coordinados: «вышел из дома и закрыл дверь» (salió y cerró). La quinta pista es que algunos verbos no forman деепричастие (писать, беречь, петь, бежать, ехать) y el hispanohablante debe sustituirlos por subordinadas: «бегая, упал» → «когда бежал, упал» o «бежал и упал». La consolidación de los деепричастия НСВ/СВ permite al estudiante leer y producir textos escritos rusos con la precisión temporal que exige el idioma.",
        en: "Spanish uses the gerund (-ando/-iendo for simultaneous, -ado/-ido with «haber» for prior) much more broadly than Russian. Spanish gerund can express simultaneity, anteriority, posteriority, condition, concession, cause. Russian treats the gerund as marking ONLY simultaneity (imperfective) or priority (perfective) with the main verb, distinguished in the FORM: -а/-я for simultaneous, -в/-вши for prior. Structural reason: Russian treats aspect as encoding the internal temporal perspective. Clue 1: SUFFIX — -а/-я (читая) = imperfective, simultaneous; -в/-вши (прочитав) = perfective, prior. Clue 2: source tense — from present (читают) = imperfective; from past (прочитал) = perfective. Clue 3: imperfective gerund accompanies any-tense main verb but always simultaneous; perfective gerund accompanies any-tense main verb but always prior. Clue 4: Russian does NOT allow «gerund of posteriority» — use two coordinated verbs. Clue 5: some verbs have no gerund (писать, бежать) — use a subordinate.",
      },
      table: {
        caption: {
          es: "Таблица 9 · Formación de los деепричастия НСВ (-а/-я) y СВ (-в/-вши)",
          en: "Table 9 · Formation of imperfective (-а/-я) and perfective (-в/-вши) gerunds",
        },
        headers: [
          { es: "aspecto", en: "aspect" },
          { es: "sufijo", en: "suffix" },
          { es: "formación", en: "formation" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "НСВ (simultáneo)", en: "imperfective (simultaneous)" }, cells: ["-а/-я", "3.ª pl. presente sin -ут/-ют/-ат/-ят", "читать → читают → читая; говорить → говоря"] },
          { label: { es: "НСВ refl.", en: "imperfective refl." }, cells: ["-ась/-ясь", "-ся → -сь después de -а/-я", "находиться → находясь; заниматься → занимаясь"] },
          { label: { es: "НСВ -овать", en: "imperfective -овать" }, cells: ["-уя", "-овать → -уя", "рисовать → рисуя; танцевать → танцуя; исследовать → исследуя"] },
          { label: { es: "НСВ -авать", en: "imperfective -авать" }, cells: ["-авая", "conserva -ава-", "вставать → вставая; узнавать → узнавая; создавать → создавая"] },
          { label: { es: "СВ (anterior)", en: "perfective (prior)" }, cells: ["-в/-вши", "pasado masc. sin -л + -в", "прочитать → прочитал → прочитав; решить → решив; сказать → сказав"] },
          { label: { es: "СВ refl.", en: "perfective refl." }, cells: ["-вшись", "-ся → -вшись", "вернуться → вернувшись; проснуться → проснувшись"] },
          { label: { es: "СВ excepciones", en: "perfective exceptions" }, cells: ["-а/-я (en vez de -в)", "pasado masc. sin -л", "прийти → придя; унести → унеся; перевести → переведя"] },
          { label: { es: "sin деепричастие", en: "no gerund" }, cells: ["—", "verbos sin gerundio", "писать, беречь, петь, бежать, ехать, лгать, шить, мочь"] },
        ],
      },
      examples: [
        { ru: "Читая газету, узнаём новости = читаем газету и узнаём новости. (НСВ, simultáneo)", es: "Leyendo el periódico, nos enteramos de las noticias = leemos el periódico y nos enteramos. (simultáneo)", en: "Reading the newspaper, we learn the news." },
        { ru: "Прочитав газету, узнали новости = прочитали газету и узнали новости. (СВ, anterior)", es: "Habiendo leído el periódico, nos enteramos de las noticias = leímos el periódico y nos enteramos. (anterior)", en: "Having read the newspaper, we learned the news." },
        { ru: "Находясь за границей, он не забывал родной язык. (НСВ refl., simultáneo)", es: "Estando en el extranjero, no olvidaba su lengua materna. (НСВ refl., simultáneo)", en: "Being abroad, he did not forget his native language." },
        { ru: "Вернувшись домой, он позвонил матери. (СВ refl., anterior)", es: "Habiendo vuelto a casa, llamó a su madre. (СВ refl., anterior)", en: "Having returned home, he called his mother." },
        { ru: "Рисуя портрет, художник внимательно смотрел на неё. (НСВ, simultáneo)", es: "Dibujando el retrato, el pintor la miraba atentamente. (simultáneo)", en: "Painting the portrait, the artist looked at her attentively." },
        { ru: "Приехав в Россию, туристы побывали в Москве. (СВ excepción, anterior)", es: "Habiendo llegado a Rusia, los turistas visitaron Moscú. (anterior)", en: "Having arrived in Russia, the tourists visited Moscow." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Hablando con el amigo, se enteró de las noticias».", en: "Complete: 'While talking with his friend, he learned the news'." },
          ru: "___ с другом, он узнал новости.",
          options: ["говоря", "говорив", "говорая", "говоривши"],
          answer: "говоря",
          explanation: { es: "НСВ: 3.ª pl. «говорят» → «говоря» (-я). Simultáneo: «говоря с другом, он узнал новости».", en: "Imperfective: 3rd pl. «говорят» → «говоря». Simultaneous." },
          trap: { es: "Trampa: «говорив» sería СВ (de hablar y acabar); aquí es simultáneo → НСВ «говоря».", en: "Trap: «говорив» would be perfective; here simultaneous → imperfective." },
        },
        {
          prompt: { es: "Completa: «Habiendo leído el libro, el estudiante respondió a las preguntas».", en: "'Having read the book, the student answered the questions'" },
          ru: "___ книгу, студент ответил на вопросы.",
          options: ["прочитав", "читая", "прочитая", "прочитавший"],
          answer: "прочитав",
          explanation: { es: "СВ: pasado «прочитал» → «прочитав» (-в). Anterior: «прочитав книгу, студент ответил».", en: "Perfective: past «прочитал» → «прочитав». Prior." },
          trap: { es: "Trampa: «читая» (НСВ) sería simultáneo (mientras leía); aquí es anterior (después de leer) → СВ «прочитав».", en: "Trap: «читая» (imperfective) would be simultaneous; here prior → perfective." },
        },
        {
          prompt: { es: "Completa: «Al volver a casa, llamó a su madre».", en: "Complete: 'Having returned home, he called his mother'." },
          ru: "___ домой, он позвонил матери.",
          options: ["вернувшись", "вернувшися", "возвращаясь", "вернувши"],
          answer: "вернувшись",
          explanation: { es: "СВ refl.: pasado «вернулся» → «вернувшись» (-вшись, -ся → -сь). Anterior: «вернувшись домой, он позвонил».", en: "Perfective refl.: past «вернулся» → «вернувшись». Prior." },
          trap: { es: "Trampa: «возвращаясь» (НСВ) sería «volviendo» (simultáneo); aquí es «habiendo vuelto» (anterior) → СВ «вернувшись».", en: "Trap: «возвращаясь» (imperfective) would be simultaneous." },
        },
      ],
    },

    // ---- 7.5 Деепричастный оборот: 4 funciones (когда/если/хотя/и) + regla del sujeto común ----
    {
      id: "b3l7-gerund-turn",
      title: {
        es: "Деепричастный оборот: 4 funciones (когда/если/хотя/и) + regla del sujeto común",
        en: "Gerund phrase: 4 functions (when/if/although/and) + common subject rule",
      },
      ruleStructured: {
        lead: {
          es: "El ДЕЕПРИЧАСТНЫЙ ОБОРОТ (gerundio + sus palabras dependientes) es una construcción que condensa dos acciones en una sola oración y puede SUSTITUIR cuatro tipos de subordinadas. (1) TEMPORAL (когда...): «изучая иностранный язык, мы больше узнаём = когда мы изучаем иностранный язык, мы больше узнаём» (simultaneidad, НСВ). «приехав в Россию, туристы побывали = когда туристы приехали в Россию, они побывали» (anterioridad, СВ). (2) CONDICIONAL (если/когда...): «занимаясь спортом, вы заботитесь о здоровье = если вы занимаетесь спортом, вы заботитесь». (3) CONCESIVA (хотя...): «находясь за границей, он не забывал родной язык = хотя он находился за границей»; «прочитав текст несколько раз, я не понял = хотя я прочитал...». (4) COPULATIVA SECUENCIAL (и...): «прочитав текст, студенты ответили = студенты прочитали текст и ответили». La REGLA CAPITAL es que el SUJETO del деепричастие debe ser el MISMO que el sujeto del verbo principal: «выходя из вагона, не забывайте вещи» (el sujeto de «выходя» y «не забывайте» es el mismo: los pasajeros).",
          en: "The GERUND PHRASE (деепричастный оборот = gerund + dependents) condenses two actions in one sentence and can REPLACE four subordinate types. (1) TEMPORAL (когда...): simultaneous (НСВ) or prior (СВ). (2) CONDITIONAL (если...). (3) CONCESSIVE (хотя...). (4) COPULATIVE SEQUENTIAL (и...). CAPITAL RULE: the gerund's SUBJECT must be the SAME as the main verb's subject.",
        },
        points: [
          { tag: { es: "1. temporal (когда)", en: "1. temporal (when)" }, text: { es: "Simultaneidad (НСВ): «изучая язык, мы узнаём = когда мы изучаем язык, мы узнаём»; «рисуя портрет, художник смотрел = когда художник рисовал, он смотрел». Anterioridad (СВ): «приехав в Россию, туристы побывали = когда туристы приехали, они побывали»; «построив Петербург, Пётр I сделал его столицей = когда Пётр I построил, он сделал».", en: "Simultaneity (НСВ): «изучая язык, мы узнаём = когда изучаем». Priority (СВ): «приехав, туристы побывали = когда приехали»." } },
          { tag: { es: "2. condicional (если)", en: "2. conditional (if)" }, text: { es: "«занимаясь спортом, вы заботитесь о здоровье = если вы занимаетесь спортом, вы заботитесь»; «выучив русский язык, вы сможете говорить = если вы выучите русский, вы сможете»; «получив хорошее образование, вы найдёте работу = если получите образование, найдёте».", en: "«занимаясь спортом, вы заботитесь = если занимаетесь». «выучив язык, сможете = если выучите»." } },
          { tag: { es: "3. concesiva (хотя)", en: "3. concessive (although)" }, text: { es: "«находясь за границей, он не забывал родной язык = хотя он находился за границей, не забывал»; «прочитав текст несколько раз, я не понял = хотя я прочитал несколько раз, не понял». La acción del деепричастие no impide la principal.", en: "«находясь за границей, не забывал = хотя находился». «прочитав несколько раз, не понял = хотя прочитал»." } },
          { tag: { es: "4. copulativa (и)", en: "4. copulative (and)" }, text: { es: "«прочитав текст, студенты ответили = студенты прочитали текст и ответили»; «сделав работу, он отдохнул = он сделал работу и отдохнул»; «прочитав статью, он переведёт её = он прочитает статью и переведёт». Acción secuencial anterior (СВ).", en: "«прочитав текст, студенты ответили = прочитали и ответили». «сделав работу, отдохнул = сделал и отдохнул»." } },
          { tag: { es: "regla: sujeto común", en: "rule: common subject" }, text: { es: "El SUJETO del деепричастие debe ser el MISMO que el del verbo principal. «выходя из вагона, не забывайте вещи» (sujeto: los pasajeros — implícito en imperativo «не забывайте»). «уходя из аудитории, выключайте свет» (sujeto: los estudiantes). Si los sujetos son distintos → ERROR: *«подъезжая к станции, у меня слетела шляпа» (el sujeto de «подъезжая» sería «yo», el de «слетела» es «шляпа» — distinto, error clásico).", en: "The gerund's SUBJECT must EQUAL the main verb's subject. «выходя из вагона, не забывайте вещи» (subject: passengers). Different subjects → ERROR: *«подъезжая к станции, у меня слетела шляпа»." } },
          { tag: { es: "posición + puntuación", en: "position + punctuation" }, text: { es: "El оборот puede ir al INICIO («читая газету, я узнаю новости»), en MEDIO («я, читая газету, узнаю новости») o al FINAL («я узнаю новости, читая газету»). Se separa con COMAS del verbo principal. Al inicio o final, una coma; en medio, dos comas.", en: "The phrase can be at START, MIDDLE, or END. Separated by COMMAS. Start/end: one comma; middle: two." } },
          { tag: { es: "estilo formal", en: "formal style" }, text: { es: "El деепричастный оборот es propio del lenguaje ESCRITO y formal (anuncios, instrucciones, textos científicos, literarios): «уважаемые пассажиры! выходя из вагона, не забывайте свои вещи»; «уважаемые пешеходы! переходя улицу, будьте внимательны»; «принимая лекарства, будьте осторожны». En el habla coloquial se evita y se usa «когда...».", en: "The gerund phrase is typical of WRITTEN/formal language (announcements, instructions, scientific/literary texts). Avoided in conversation (use «когда...»)." } },
        ],
      },
      rule: {
        es: "El ДЕЕПРИЧАСТНЫЙ ОБОРОТ (gerundio + sus palabras dependientes) es una construcción sintáctica que condensa dos acciones en una sola oración, sin recurrir a una subordinada, y puede SUSTITUIR cuatro tipos de subordinadas. El libro lo muestra en la Таблица 11 (pág 225) con ejemplos pareados. La PRIMERA función es TEMPORAL: el деепричастный оборот sustituye una subordinada temporal con «когда...». Si el деепричастие es НСВ (-а/-я), expresa SIMULTANEIDAD: «изучая иностранный язык, мы больше узнаём о стране = когда мы изучаем иностранный язык, мы больше узнаём» (mientras estudiamos, conocemos); «рисуя портрет девушки, художник внимательно смотрел на неё = когда художник рисовал портрет, он внимательно смотрел» (mientras pintaba, miraba). Si el деепричастие es СВ (-в/-вши), expresa ANTERIORIDAD: «приехав в Россию, туристы побывали в Москве и Петербурге = когда туристы приехали в Россию, они побывали» (después de llegar, visitaron); «построив Петербург, Пётр I сделал его столицей = когда Пётр I построил Петербург, он сделал su capital» (después de construir, hizo). La SEGUNDA función es CONDICIONAL: el оборот sustituye una subordinada condicional con «если...» (o temporal con «когда...»): «занимаясь спортом, вы заботитесь о своём здоровье = если (когда) вы занимаетесь спортом, вы заботитесь» (si practicais deporte, os cuidáis); «выучив русский язык, вы сможете свободно говорить = если вы выучите русский язык, вы сможете» (si aprendéis, podréis); «получив хорошее образование, вы сможете найти интересную работу = если получите buena educación, podréis». La TERCERA función es CONCESIVA: el оборот sustituye una subordinada concesiva con «хотя...»: «находясь подолгу за границей, он старался не забывать родной язык = хотя он подолгу находился за границей, он старался не забывать» (aunque estaba en el extranjero, intentaba no olvidar); «прочитав текст несколько раз, я так и не понял основной идеи автора = хотя я прочитал текст varias veces, no entendí» (aunque leí varias veces, no comprendí). La CUARTA función es COPULATIVA SECUENCIAL: el оборот sustituye dos verbos coordinados con «и...», expresando una acción anterior (СВ) seguida de la principal: «прочитав текст, студенты ответили на вопросы = студенты прочитали текст и ответили» (los estudiantes leyeron y respondieron); «сделав работу, он отдохнул = он сделал работу и отдохнул» (hizo el trabajo y descansó); «прочитав статью, он переведёт её = он прочитает статью и переведёт» (leerá el artículo y lo traducirá). La REGLA CAPITAL del деепричастного оборота es que el SUJETO del деепричастие debe ser el MISMO que el sujeto del verbo principal. Esta regla es absoluta: si los sujetos son distintos, la frase es INCORRECTA. El libro la ilustra con los anuncios (pág 222): «уважаемые пассажиры! выходя из вагона, не забывайте свои вещи» — el sujeto de «выходя» (el que sale del vagón) y el sujeto de «не забывайте» (el que no olvida las cosas) son el MISMO: los pasajeros (implícito en el imperativo). Igual: «уважаемые пешеходы! переходя улицу, будьте внимательны» (el que cruza y el que está atento son el mismo: los peatones); «уважаемые студенты! уходя из аудитории, выключайте свет» (el que sale y el que apaga la luz son el mismo); «принимая лекарства, будьте осторожны» (el que toma y el que tiene cuidado son el mismo). El error clásico de sujeto distinto es: *«подъезжая к станции, у меня слетела шляпа» — el sujeto de «подъезжая» sería «yo» (me acercaba), pero el sujeto de «слетела» es «шляпа» (se voló el sombrero); los sujetos son distintos, así que la frase es incorrecta. La versión correcta es: «когда я подъезжал к станции, у меня слетела шляпа» (subordinada) o «подъезжая к станции, я потерял шляпу» (haciendo que el sujeto sea el mismo: «yo»). La POSICIÓN del оборота es flexible: puede ir al INICIO («читая газету, я узнаю новости»), en MEDIO («я, читая газету, узнаю новости») o al FINAL («я узнаю новости, читая газету»). La PUNTUACIÓN: el оборот se separa del verbo principal con COMAS; al inicio o al final, una sola coma; en medio, dos comas (una delante y otra detrás). La trampa del hispanohablante es triple. Primera: el español permite el «gerundio de sujeto distinto» en ciertos contextos literarios o periodísticos («al acercarme a la estación, se me voló el sombrero»), pero el ruso lo PROHÍBE absolutamente: los sujetos deben coincidir. Segunda: el español usa el gerundio con valor de posterioridad («salió de casa, cerrando la puerta»), pero el ruso NO admite el деепричастие de posterioridad: la acción del деепричастие debe ser simultánea (НСВ) o anterior (СВ), nunca posterior. Para la posterioridad, se usan dos verbos coordinados: «вышел из дома и закрыл дверь». Tercera: el деепричастный оборот es propio del lenguaje ESCRITO y formal; en el habla coloquial se sustituye por subordinadas con «когда, если, хотя». La consolidación del деепричастного оборота permite al estudiante condensar dos acciones con precisión y elegancia en textos escritos, y es esencial para la lectura de los anuncios, instrucciones y textos literarios rusos.",
        en: "The GERUND PHRASE (деепричастный оборот = gerund + dependents) condenses two actions in one sentence and can REPLACE four subordinate types. FIRST: TEMPORAL (когда...) — simultaneous (НСВ: «изучая язык, узнаём = когда изучаем») or prior (СВ: «приехав, побывали = когда приехали»). SECOND: CONDITIONAL (если...): «занимаясь спортом, заботитесь = если занимаетесь». THIRD: CONCESSIVE (хотя...): «находясь за границей, не забывал = хотя находился». FOURTH: COPULATIVE SEQUENTIAL (и...): «прочитав, ответили = прочитали и ответили». CAPITAL RULE: the gerund's SUBJECT must EQUAL the main verb's subject — «выходя из вагона, не забывайте вещи» (subject: passengers). Different subjects → ERROR: *«подъезжая к станции, у меня слетела шляпа». POSITION: start/middle/end; PUNCTUATION: commas (one at start/end, two in middle). Traps: Spanish allows different-subject gerund; Russian forbids it. Russian does not allow gerund of posteriority (use «и»). Gerund phrase is formal/written; conversation uses «когда/если/хотя».",
      },
      why: {
        es: "El español usa el gerundio con mucha más libertad que el ruso: permite el gerundio de sujeto distinto («al salir yo, se apagó la luz»), el gerundio de posterioridad («salió, cerrando la puerta»), y el gerundio en función especificativa («el niño corriendo se cayó»). El ruso, en cambio, impone DOS reglas absolutas al деепричастный оборот: (1) el SUJETO del деепричастие debe ser el MISMO que el del verbo principal, sin excepción; (2) la acción del деепричастие debe ser SIMULTÁNEA (НСВ) o ANTERIOR (СВ), nunca posterior. La razón estructural es que el ruso trata el деепричастие como una forma que comparte el SUJETO del verbo principal (es una «acción del mismo sujeto»), de modo que si los sujetos son distintos, la frase carece de sujeto para el деепричастие y queda mal formada. Y trata el aspecto del деепричастие como marcador temporal estricto: НСВ = simultaneidad, СВ = anterioridad, sin posibilidad de posterioridad. Para el hispanohablante, la pista más útil es preguntarse SIEMPRE: «¿quién hace la acción del деепричастие? ¿Es el mismo que hace la acción principal?». Si la respuesta es «sí, el mismo sujeto» → el оборот es posible. Si es «no, sujetos distintos» → hay que usar una subordinada con «когда/хотя/если» o reestructurar. La segunda pista es la RELACIÓN TEMPORAL: si la acción del деепричастие es simultánea a la principal → НСВ (-а/-я: «читая»); si es anterior → СВ (-в: «прочитав»); si es posterior → NO se puede usar деепричастие, hay que usar dos verbos coordinados con «и» («прочитал и ответил»). La tercera pista es la FUNCIÓN: el оборот puede sustituir cuatro subordinadas (когда temporal, если condicional, хотя concesiva, и copulativa secuencial); identificar la función ayuda a reconstruir el sentido cuando se lee. La cuarta pista es la PUNTUACIÓN: el оборот siempre se separa con comas, y su posición (inicio/medio/final) es flexible. La quinta pista es el ESTILO: el деепричастный оборот es propio del lenguaje escrito y formal; en el habla coloquial se sustituye por «когда/если/хотя». La consolidación del деепричастного оборота permite al estudiante leer y producir textos rusos con la condensación y la elegancia que exige el idioma escrito, y evita el error capital del sujeto distinto.",
        en: "Spanish uses the gerund much more freely than Russian: it allows different-subject gerund, posteriority gerund, and specifying gerund. Russian imposes TWO absolute rules on the gerund phrase: (1) the SUBJECT must be the SAME as the main verb's; (2) the action must be SIMULTANEOUS (imperfective) or PRIOR (perfective), never posterior. Structural reason: Russian treats the gerund as sharing the main verb's SUBJECT; different subjects leave the gerund without a subject. Aspect marks temporal relation strictly: imperfective = simultaneous, perfective = prior, no posteriority. Clue 1: always ask «who does the gerund's action? same as main verb?». Clue 2: temporal relation — simultaneous → imperfective (-а/-я); prior → perfective (-в); posterior → NOT allowed (use «и»). Clue 3: function — replaces when/if/although/and subordinates. Clue 4: punctuation — always commas. Clue 5: style — formal/written; conversation uses «когда/если/хотя».",
      },
      table: {
        caption: {
          es: "Таблица 11 · Деепричастный оборот: 4 funciones (когда/если/хотя/и)",
          en: "Table 11 · Gerund phrase: 4 functions",
        },
        headers: [
          { es: "función", en: "function" },
          { es: "subordinada equivalente", en: "equivalent subordinate" },
          { es: "деепричастный оборот", en: "gerund phrase" },
          { es: "tipo", en: "type" },
        ],
        rows: [
          { label: { es: "1. temporal", en: "1. temporal" }, cells: ["когда...", "изучая язык, узнаём (когда изучаем)", "НСВ simultáneo"] },
          { label: { es: "1. temporal", en: "1. temporal" }, cells: ["когда...", "приехав в Россию, побывали (когда приехали)", "СВ anterior"] },
          { label: { es: "2. condicional", en: "2. conditional" }, cells: ["если...", "занимаясь спортом, заботитесь (если занимаетесь)", "НСВ"] },
          { label: { es: "2. condicional", en: "2. conditional" }, cells: ["если...", "выучив язык, сможете (если выучите)", "СВ"] },
          { label: { es: "3. concesiva", en: "3. concessive" }, cells: ["хотя...", "находясь за границей, не забывал (хотя находился)", "НСВ"] },
          { label: { es: "3. concesiva", en: "3. concessive" }, cells: ["хотя...", "прочитав несколько раз, не понял (хотя прочитал)", "СВ"] },
          { label: { es: "4. copulativa", en: "4. copulative" }, cells: ["и...", "прочитав текст, ответили (прочитали и ответили)", "СВ secuencial"] },
          { label: { es: "regla sujeto", en: "subject rule" }, cells: ["sujeto деепр. = sujeto verbo pral.", "выходя из вагона, не забывайте (mismo sujeto: pasajeros)", "obligatorio"] },
        ],
      },
      examples: [
        { ru: "Изучая иностранный язык, мы больше узнаём о стране. = Когда мы изучаем иностранный язык, мы больше узнаём. (temporal НСВ)", es: "Estudiando un idioma extranjero, conocemos más el país. = Cuando estudiamos un idioma, conocemos más. (temporal НСВ)", en: "Studying a foreign language, we learn more about the country." },
        { ru: "Приехав в Россию, туристы побывали в Москве. = Когда туристы приехали в Россию, они побывали в Москве. (temporal СВ)", es: "Habiendo llegado a Rusia, los turistas visitaron Moscú. = Cuando llegaron, visitaron. (temporal СВ)", en: "Having arrived in Russia, the tourists visited Moscow." },
        { ru: "Занимаясь спортом, вы заботитесь о здоровье. = Если вы занимаетесь спортом, вы заботитесь. (condicional)", es: "Practicando deporte, os cuidáis. = Si practicáis deporte, os cuidáis. (condicional)", en: "Doing sports, you take care of your health." },
        { ru: "Находясь за границей, он не забывал родной язык. = Хотя он находился за границей, не забывал. (concesiva)", es: "Estando en el extranjero, no olvidaba su lengua. = Aunque estaba, no olvidaba. (concesiva)", en: "Being abroad, he did not forget his native language." },
        { ru: "Прочитав текст, студенты ответили на вопросы. = Студенты прочитали текст и ответили. (copulativa СВ)", es: "Habiendo leído el texto, los estudiantes respondieron. = Leyeron y respondieron. (copulativa СВ)", en: "Having read the text, the students answered." },
        { ru: "Выходя из вагона, не забывайте свои вещи. (sujeto común: los pasajeros)", es: "Al salir del vagón, no olvidéis vuestras cosas. (sujeto común: los pasajeros)", en: "When leaving the car, do not forget your things." },
      ],
      microCheck: [
        {
          prompt: { es: "Las dos frases dicen lo mismo: «Cuando estudiamos un idioma extranjero, conocemos más del país». Elige la palabra con la que empieza la segunda.", en: "The two sentences say the same: 'When we study a foreign language, we learn more about the country'. Choose the word the second one starts with." },
          ru: "Изучая иностранный язык, мы больше узнаём о стране. = ___ мы изучаем иностранный язык, мы больше узнаём о стране.",
          options: ["Когда", "Если", "Хотя", "И"],
          answer: "Когда",
          explanation: { es: "Regla: la frase con gerundio equivale a «cuando estudiamos el idioma, conocemos el país», y «cuando» es «когда».\nAsí se ve: «Изучая иностранный язык, мы узнаём о стране = когда мы изучаем язык, мы узнаём.»", en: "Rule: the gerund sentence means «when we study the language, we learn about the country», and «when» is «когда».\nLike this: 'Изучая иностранный язык, мы узнаём о стране = когда мы изучаем язык, мы узнаём.'" },
          trap: { es: "Ojo: «если» es «si», «хотя» es «aunque» e «и» es «y»: aquí el español dice «cuando».", en: "Watch out: «если» is «if», «хотя» is «although» and «и» is «and»; here the Spanish says «when»." },
        },
        {
          prompt: { es: "Las dos frases dicen lo mismo: «Aunque estaba en el extranjero, no olvidaba su lengua materna». Elige la palabra con la que empieza la segunda.", en: "The two sentences say the same: 'Although he was abroad, he did not forget his native language'. Choose the word the second one starts with." },
          ru: "Находясь за границей, он не забывал родной язык. = ___ он находился за границей, он не забывал родной язык.",
          options: ["Хотя", "Когда", "Если", "И"],
          answer: "Хотя",
          explanation: { es: "Regla: aquí el gerundio expresa un contraste: la frase equivale a «aunque estaba en el extranjero, no olvidaba su lengua materna», y «aunque» es «хотя».\nAsí se ve: «Находясь за границей, он не забывал родной язык = хотя он находился за границей, он не забывал родной язык.»", en: "Rule: here the gerund expresses a contrast: the sentence means «although he was abroad, he did not forget his native language», and «although» is «хотя».\nLike this: 'Находясь за границей, он не забывал родной язык = хотя он находился за границей, он не забывал родной язык.'" },
          trap: { es: "Ojo: «когда» sería «cuando»: cambia el sentido, porque la frase no habla de tiempo sino de un contraste.", en: "Watch out: «когда» would be «when»: it changes the meaning, because the sentence is not about time but about a contrast." },
        },
        {
          prompt: { es: "Valora esta frase.", en: "Judge this sentence." },
          ru: "«Подъезжая к станции, у меня слетела шляпа» — это ___.",
          options: ["incorrecto", "correcto", "coloquial", "literario"],
          answer: "incorrecto",
          explanation: { es: "El sujeto de «подъезжая» sería «yo», el de «слетела» es «шляпа» — distintos. CORRECCIÓN: «когда я подъезжал, у меня слетела шляпа» o «подъезжая к станции, я потерял шляпу» (mismo sujeto).", en: "Subject of «подъезжая» = «I»; of «слетела» = «hat» — different. Incorrect." },
          trap: { es: "Trampa: el español permite «al acercarme, se me voló el sombrero»; el ruso lo prohíbe (sujetos distintos).", en: "Trap: Spanish allows it; Russian forbids it." },
        },
      ],
    },

    // ---- 7.6 Выражение меры и степени: 4 construcciones (так...как/что, такой...как будто/что) ----
    {
      id: "b3l7-measure-degree",
      title: {
        es: "Выражение меры и степени: так...как / так...что / такой...как будто / такой...что",
        en: "Measure and degree: так...as / так...that / такой...as if / такой...that",
      },
      ruleStructured: {
        lead: {
          es: "Урок 7 introduce CUATRO construcciones fijas para expresar MEDIDA y GRADO en oraciones compuestas (сложные предложения). Las dos primeras usan el adverbio ТАК (con un adverbio); las dos últimas usan el adjetivo ТАКОЙ (con un adjetivo, concordando). (1) «ТАК + adverbio..., КАК...» = comparación de igualdad: «солнце светило так сильно, как бывает только летом» (el sol brillaba tan fuerte como solo ocurre en verano). (2) «ТАК + adverbio..., ЧТО...» = grado → consecuencia: «в горах было так красиво, что мы решили сфотографироваться ещё раз» (era tan bonito que decidimos fotografiarnos). (3) «ТАКОЙ + adjetivo..., КАК БУДТО...» = comparación hipotética: «Байкал казался таким огромным, как будто перед нами было море» (parecía tan enorme como si fuera un mar). (4) «ТАКОЙ + adjetivo..., ЧТО...» = grado del adjetivo → consecuencia: «вода в реке была такой холодной, что мы решили не купаться» (el agua era tan fría que decidimos no bañarnos).",
          en: "Lesson 7 introduces FOUR fixed constructions for MEASURE and DEGREE in complex sentences. First two use the adverb ТАК (with an adverb); last two use the adjective ТАКОЙ (with an adjective, agreeing). (1) «ТАК + adv..., КАК...» = equality comparison. (2) «ТАК + adv..., ЧТО...» = degree → consequence. (3) «ТАКОЙ + adj..., КАК БУДТО...» = hypothetical comparison. (4) «ТАКОЙ + adj..., ЧТО...» = adjective degree → consequence.",
        },
        points: [
          { tag: { es: "так... как (igualdad)", en: "так... как (equality)" }, text: { es: "«ТАК + adverbio + КАК + subordinada»: compara el grado de un adverbio con una subordinada. «солнце светило так сильно, как бывает только летом»; «нарисовал портрет так хорошо, как может только художник»; «я хочу говорить по-русски так хорошо, как говорят мои русские друзья».", en: "«ТАК + adverb + КАК + clause»: compares an adverb's degree with a subordinate. «так сильно, как бывает только летом»." } },
          { tag: { es: "так... что (consecuencia)", en: "так... что (consequence)" }, text: { es: "«ТАК + adverbio + ЧТО + subordinada consecutiva»: el grado del adverbio produce una consecuencia. «в горах было так красиво, что мы решили сфотографироваться»; «в лесу было так хорошо, что мы не хотели уходить»; «диктор говорил так быстро, что мы с трудом понимали его».", en: "«ТАК + adverb + ЧТО + consecutive clause»: the adverb's degree produces a consequence. «так красиво, что решили сфотографироваться»." } },
          { tag: { es: "такой... как будто (hipotética)", en: "такой... как будто (hypothetical)" }, text: { es: "«ТАКОЙ + adjetivo (concuerda) + КАК БУДТО + subordinada»: compara el grado de un adjetivo con una situación hipotética. «Байкал казался таким огромным, как будто перед нами было море»; «небо такое тёмное, как будто будет дождь»; «спектакль был таким интересным, как будто играли настоящие артисты».", en: "«ТАКОЙ + adjective (agrees) + КАК БУДТО + clause»: compares an adjective's degree with a hypothetical situation. «таким огромным, как будто перед нами было море»." } },
          { tag: { es: "такой... что (consecuencia)", en: "такой... что (consequence)" }, text: { es: "«ТАКОЙ + adjetivo (concuerda) + ЧТО + subordinada consecutiva»: el grado del adjetivo produce una consecuencia. «Камчатка — такое удивительное место, что туда приезжают туристы»; «вода была такой холодной, что мы решили не купаться»; «работа была такой трудной, что надо было часто отдыхать».", en: "«ТАКОЙ + adjective (agrees) + ЧТО + consecutive clause»: the adjective's degree produces a consequence. «такой холодной, что решили не купаться»." } },
          { tag: { es: "так (adv.) vs такой (adj.)", en: "так (adv.) vs такой (adj.)" }, text: { es: "ТАК es ADVERBIO y modifica a otro adverbio o a un predicado breve: «так сильно, так хорошо, так красиво» (tan fuerte, tan bien, tan bonito). ТАКОЙ es ADJETIVO y concuerda en género/número/caso con el sustantivo/adjetivo: «такой огромный (m.), такое удивительное (n.), такой холодной (f. inst.)» (tan enorme, tan asombroso, tan fría).", en: "ТАК is an ADVERB modifying another adverb: «так сильно». ТАКОЙ is an ADJECTIVE agreeing with the noun/adjective: «такой огромный, такое удивительное, такой холодной»." } },
          { tag: { es: "conectores: как/что/как будто", en: "connectors: как/что/как будто" }, text: { es: "КАК = comparación de igualdad (tan... como). ЧТО = consecuencia (tan... que). КАК БУДТО = comparación hipotética (tan... como si). La elección del conector determina el tipo de relación entre la principal y la subordinada.", en: "КАК = equality comparison (as). ЧТО = consequence (that). КАК БУДТО = hypothetical comparison (as if)." } },
          { tag: { es: "uso enfático", en: "emphatic use" }, text: { es: "Estas construcciones son ENFÁTICAS: intensifican el grado de una cualidad y la conectan con una comparación o una consecuencia. Son frecuentes en textos literarios y descriptivos: «так красиво, что...», «таким огромным, как будто...».", en: "These constructions are EMPHATIC: intensify a quality's degree and connect it with a comparison or consequence. Frequent in literary/descriptive texts." } },
        ],
      },
      rule: {
        es: "Урок 7 introduce CUATRO construcciones fijas para expresar MEDIDA y GRADO en oraciones compuestas (сложные предложения), que el libro presenta en la pág 228 con ejemplos pareados. Las construcciones se dividen en DOS grupos según el modificador: las dos primeras usan el ADVERBIO ТАК (que modifica a otro adverbio o a un predicado breve), y las dos últimas usan el ADJETIVO ТАКОЙ (que concuerda en género, número y caso con el sustantivo o adjetivo al que modifica). La PRIMERA construcción es «ТАК + adverbio..., КАК + subordinada», que expresa COMPARACIÓN DE IGUALDAD: compara el grado de un adverbio con el de una subordinada. El libro da: «в этот зимний день солнце светило так сильно, как бывает только летом» (en este día de invierno el sol brillaba tan fuerte como solo ocurre en verano — el grado de «сильно» se compara con el grado del verbo «бывает» en verano); «мой друг нарисовал мой портрет так хорошо, как может нарисовать только профессиональный художник» (lo pintó tan bien como solo un pintor profesional puede). La subordinada con «как» describe el grado de referencia. La SEGUNDA construcción es «ТАК + adverbio..., ЧТО + subordinada consecutiva», que expresa GRADO → CONSECUENCIA: el grado del adverbio produce una consecuencia. El libro da: «в горах было так красиво, что мы решили сфотографироваться ещё раз» (en las montañas era tan bonito que decidimos fotografiarnos otra vez — la belleza produce la consecuencia de fotografiarse); «в лесу было так хорошо, что мы не хотели уходить» (estaba tan bien que no queríamos irnos). La subordinada con «что» describe la consecuencia del grado. La TERCERA construcción es «ТАКОЙ + adjetivo (concordando)..., КАК БУДТО + subordinada», que expresa COMPARACIÓN HIPOTÉTICA: compara el grado de un adjetivo con una situación hipotética introducida por «как будто» (como si). El libro da: «Байкал казался таким огромным, как будто перед нами было море» (el Baikal parecía tan enorme como si delante de nosotros hubiera un mar — el grado de «огромным» se compara con una situación irreal); «посмотри, небо такое тёмное, как будто будет дождь» (el cielo está tan oscuro como si fuera a llover); «студенческий спектакль был таким интересным, как будто играли настоящие артисты» (la obra de estudiantes era tan interesante como si actuaran artistas profesionales). La CUARTA construcción es «ТАКОЙ + adjetivo (concordando)..., ЧТО + subordinada consecutiva», que expresa GRADO DEL ADJETIVO → CONSECUENCIA. El libro da: «Камчатка — такое удивительное место, что туда с удовольствием приезжают российские и иностранные туристы» (Kamchatka es un lugar tan asombroso que los turistas rusos y extranjeros llegan con placer); «вода в реке была такой холодной, что мы решили не купаться» (el agua del río era tan fría que decidimos no bañarnos); «работа была такой трудной, что надо было часто отдыхать» (el trabajo era tan difícil que había que descansar a menudo). La DISTINCIÓN capital es entre ТАК (adverbio) y ТАКОЙ (adjetivo). ТАК es un ADVERBIO invariable que modifica a otro adverbio o a un predicado breve (corto): «так сильно» (tan fuerte), «так хорошо» (tan bien), «так красиво» (tan bonito), «так быстро» (tan rápido). Nunca concuerda. ТАКОЙ es un ADJETIVO que concuerda en género, número y caso con el sustantivo (o adjetivo) al que modifica: «такой огромный» (m., И.), «такое удивительное» (n., И.), «такой холодной» (f., Т.), «таким огромным» (m., Т.), «такое тёмное» (n., И.). La elección entre ТАК y ТАКОЙ depende de la palabra que se modifica: si es un adverbio → ТАК; si es un adjetivo → ТАКОЙ (concordando). Los CONECTORES son tres: КАК (comparación de igualdad, «tan... como»), ЧТО (consecuencia, «tan... que»), КАК БУДТО (comparación hipotética, «tan... como si»). La combinación del modificador (так/такой) y el conector (как/что/как будто) determina el tipo de construcción: «так... как» = igualdad con adverbio; «так... что» = consecuencia con adverbio; «такой... как будто» = hipotética con adjetivo; «такой... что» = consecuencia con adjetivo. La trampa del hispanohablante es triple. Primera: el español usa «tan» (adverbio) y «tanto/tanta» (adjetivo) con la misma estructura «tan/tanto... como/que», pero el ruso distingue «так» (adverbio, con adverbios) de «такой» (adjetivo, con adjetivos, concordando). Así, «tan bonito» = «так красиво» (adv.), pero «tan bonito (un lugar)» = «такое красивое место» (adj. concordado). Segunda: el español usa «como si» con el subjuntivo («como si fuera un mar»), pero el ruso usa «как будто» con el pasado («как будто перед нами было море») — no hay subjuntivo en ruso, se usa el indicativo pasado para la hipótesis. Tercera: la concordancia de «такой» en género, número y caso es obligatoria: «такой огромный» (m. И.), «таким огромным» (m. Т.), «такое удивительное» (n. И.), «такой холодной» (f. Т.). La consolidación de las cuatro construcciones permite al estudiante expresar comparaciones y consecuencias de grado con precisión, y es esencial para la lectura de textos descriptivos y literarios rusos.",
        en: "Lesson 7 introduces FOUR fixed constructions for MEASURE and DEGREE in complex sentences, divided into TWO groups. First two use the ADVERB ТАК (modifying an adverb); last two use the ADJECTIVE ТАКОЙ (agreeing with an adjective). (1) «ТАК + adv + КАК + clause» = EQUALITY comparison: «солнце светило так сильно, как бывает только летом» (so strongly as only in summer). (2) «ТАК + adv + ЧТО + consecutive clause» = DEGREE → CONSEQUENCE: «так красиво, что мы решили сфотографироваться» (so beautiful that we decided to photograph). (3) «ТАКОЙ + adj (agreeing) + КАК БУДТО + clause» = HYPOTHETICAL comparison: «Байкал казался таким огромным, как будто перед нами было море» (so huge as if it were a sea). (4) «ТАКОЙ + adj (agreeing) + ЧТО + consecutive clause» = ADJECTIVE DEGREE → CONSEQUENCE: «вода была такой холодной, что мы решили не купаться» (so cold that we decided not to swim). DISTINCTION: ТАК = adverb (invariable, modifies adverb: «так сильно»); ТАКОЙ = adjective (agrees in gender/number/case: «такой огромный, такое удивительное, такой холодной»). CONNECTORS: КАК (as), ЧТО (that), КАК БУДТО (as if). Traps: Spanish «tan/tanto» does not distinguish так/такой; Russian «как будто» takes past indicative (no subjunctive); «такой» must agree.",
      },
      why: {
        es: "El español expresa el grado y la comparación con las estructuras «tan + adverbio/adjetivo + como/que» y «tanto/tanta + sustantivo + como/que», usando una sintaxis relativamente unificada. «Tan» puede modificar adverbios («tan fuerte») y adjetivos («tan bonito»), y «como» introduce la comparación de igualdad, «que» la consecuencia, y «como si» la hipotética con subjuntivo. El ruso, en cambio, distingue DOS modificadores: «ТАК» (adverbio invariable, para adverbios) y «ТАКОЙ» (adjetivo concordado, para adjetivos), y usa TRES conectores: «КАК» (igualdad), «ЧТО» (consecuencia) y «КАК БУДТО» (hipotética, con pasado indicativo, no subjuntivo). La razón estructural es que el ruso trata la modificación de grado como una categoría que respeta la CLASE de la palabra modificada: si se modifica un adverbio, se usa un adverbio (так); si se modifica un adjetivo, se usa un adjetivo concordado (такой). Y trata la hipótesis como un uso del pasado indicativo (no del subjuntivo, que el ruso no tiene). Para el hispanohablante, la pista más útil es preguntarse «¿qué palabra modifico?»: si es un adverbio («сильно, хорошо, красиво, быстро») → ТАК (invariable: «так сильно»); si es un adjetivo («огромный, удивительный, холодный, тёмный») → ТАКОЙ (concordando: «такой огромный, такое удивительное, такой холодной»). La segunda pista es el CONECTOR: «как» = comparación de igualdad (tan... como); «что» = consecuencia (tan... que); «как будто» = hipotética (tan... como si). La combinación modifica+conector da la construcción: «так... как», «так... что», «такой... как будто», «такой... что». La tercera pista es la CONCORDANCIA de «такой»: debe concordar en género (такой m. / такая f. / такое n.), número (такие pl.) y caso con el adjetivo al que modifica. Así, «Байкал (m.) казался (requiere Т.) таким (Т.м.) огромным (Т.м.)» — ambos en instrumental porque «казаться» rige Т. del predicado. La cuarta pista es que «как будто» se construye con el PASADO INDICATIVO (no subjuntivo): «как будто перед нами было море» (como si hubiera un mar), «как будто будет дождь» (como si lloviera). El ruso no tiene modo subjuntivo y usa el pasado para la hipótesis irreal. La consolidación de las cuatro construcciones permite al estudiante expresar comparaciones y consecuencias de grado con la precisión formal que exige el ruso escrito, y es esencial para la lectura de textos descriptivos, literarios y periodísticos.",
        en: "Spanish expresses degree and comparison with «tan + adv/adj + como/que» and «tanto + noun + como/que», a relatively unified syntax. «Tan» modifies both adverbs and adjectives; «como» introduces equality, «que» consequence, «como si» hypothetical with subjunctive. Russian distinguishes TWO modifiers: ТАК (adverb, for adverbs) and ТАКОЙ (adjective agreeing, for adjectives), and THREE connectors: КАК (equality), ЧТО (consequence), КАК БУДТО (hypothetical, with past indicative, no subjunctive). Structural reason: Russian respects the WORD CLASS — adverb modified → adverb (так); adjective modified → agreeing adjective (такой); and treats hypothesis as past indicative (no subjunctive). Clue 1: «what word do I modify?» — adverb → ТАК; adjective → ТАКОЙ (agreeing). Clue 2: connector — как (as), что (that), как будто (as if). Clue 3: «такой» must agree in gender/number/case. Clue 4: «как будто» takes past indicative, not subjunctive.",
      },
      table: {
        caption: {
          es: "Таблица · 4 construcciones de меры y степени (так/такой + как/что/как будто)",
          en: "Table · 4 measure and degree constructions",
        },
        headers: [
          { es: "construcción", en: "construction" },
          { es: "modificador", en: "modifier" },
          { es: "conector", en: "connector" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "так... как", en: "так... как" }, cells: ["ТАК (adv., invariable)", "КАК (igualdad)", "солнце светило так сильно, как бывает только летом"] },
          { label: { es: "так... что", en: "так... что" }, cells: ["ТАК (adv., invariable)", "ЧТО (consecuencia)", "в горах было так красиво, что мы решили сфотографироваться"] },
          { label: { es: "такой... как будто", en: "такой... как будто" }, cells: ["ТАКОЙ (adj., concuerda)", "КАК БУДТО (hipotética, pasado)", "Байкал казался таким огромным, как будто перед нами было море"] },
          { label: { es: "такой... что", en: "такой... что" }, cells: ["ТАКОЙ (adj., concuerda)", "ЧТО (consecuencia)", "вода была такой холодной, что мы решили не купаться"] },
          { label: { es: "так (adv.)", en: "так (adv.)" }, cells: ["+ adverbio", "—", "так сильно, так хорошо, так красиво, так быстро"] },
          { label: { es: "такой (adj.)", en: "такой (adj.)" }, cells: ["+ adjetivo (concuerda)", "—", "такой огромный (m.), такое удивительное (n.), такой холодной (f.Т.)"] },
        ],
      },
      examples: [
        { ru: "Солнце светило так сильно, как бывает только летом. (так... как, igualdad)", es: "El sol brillaba tan fuerte como solo ocurre en verano. (tan... como, igualdad)", en: "The sun shone as brightly as only happens in summer." },
        { ru: "В горах было так красиво, что мы решили сфотографироваться ещё раз. (так... что, consecuencia)", es: "En las montañas era tan bonito que decidimos fotografiarnos otra vez. (tan... que)", en: "It was so beautiful in the mountains that we decided to photograph again." },
        { ru: "Байкал казался таким огромным, как будто перед нами было море. (такой... как будто, hipotética)", es: "El Baikal parecía tan enorme como si delante de nosotros hubiera un mar. (tan... como si)", en: "Baikal seemed so huge as if there were a sea before us." },
        { ru: "Вода в реке была такой холодной, что мы решили не купаться. (такой... что, consecuencia)", es: "El agua del río era tan fría que decidimos no bañarnos. (tan... que)", en: "The river water was so cold that we decided not to swim." },
        { ru: "Небо такое тёмное, как будто будет дождь. (такой n. + как будто)", es: "El cielo está tan oscuro como si fuera a llover. (tan + como si)", en: "The sky is so dark as if it will rain." },
        { ru: "Диктор говорил так быстро, что мы с трудом понимали его. (так... что)", es: "El locutor hablaba tan rápido que apenas lo entendíamos. (tan... que)", en: "The announcer spoke so fast that we barely understood him." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Kamchatka es un lugar tan asombroso que los turistas van allí».", en: "Complete: 'Kamchatka is such an amazing place that tourists come there'." },
          ru: "Камчатка — ___ удивительное место, что туда приезжают туристы.",
          options: ["такое", "так", "такая", "такому"],
          answer: "такое",
          explanation: { es: "«удивительное» es adjetivo (n.) → ТАКОЙ concordando: «такое удивительное место» (n. И.). «так» sería para adverbio.", en: "«удивительное» is adjective (n.) → agreeing ТАКОЙ: «такое»." },
          trap: { es: "Trampa: «так» (adv.) va con adverbio («так красиво»); con adjetivo → «такой» concordado.", en: "Trap: «так» goes with adverb; with adjective → agreeing «такой»." },
        },
        {
          prompt: { es: "Completa: «El Baikal parecía tan enorme como si delante de nosotros hubiera un mar».", en: "Complete: 'Lake Baikal seemed so enormous as if there were a sea in front of us'." },
          ru: "Байкал казался таким огромным, ___ перед нами было море.",
          options: ["как будто", "как", "что", "если"],
          answer: "как будто",
          explanation: { es: "Comparación hipotética → КАК БУДТО + pasado: «как будто перед нами было море» (como si hubiera).", en: "Hypothetical comparison → КАК БУДТО + past." },
          trap: { es: "Trampa: «как» sería igualdad (tan... como); «что» sería consecuencia (tan... que); «как будто» es hipotética.", en: "Trap: «как» = equality; «что» = consequence; «как будто» = hypothetical." },
        },
        {
          prompt: { es: "Completa: «En el bosque se estaba tan bien que no nos queríamos ir».", en: "Complete: 'It was so nice in the forest that we did not want to leave'." },
          ru: "В лесу было ___ хорошо, ___ мы не хотели уходить.",
          options: ["так / что", "такой / что", "так / как", "такой / как будто"],
          answer: "так / что",
          explanation: { es: "«хорошо» es adverbio → ТАК (invariable) + ЧТО (consecuencia): «так хорошо, что мы не хотели уходить».", en: "«хорошо» is adverb → ТАК + ЧТО: «так хорошо, что...»." },
          trap: { es: "Trampa: «такой» iría con adjetivo; «хорошо» es adverbio → «так».", en: "Trap: «такой» with adjective; «хорошо» is adverb → «так»." },
        },
      ],
    },
  ], // fin subCards

  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b3l7-f1",
      title: { es: "Gobierno del numeral: «1→И.ед. / 2-4→Р.ед. / 5+→Р.мн.»", en: "Numeral government: «1→nom.sg. / 2-4→gen.sg. / 5+→gen.pl.»" },
      patternRu: "{ один (1) + И.ед. | два/три/четыре (2-4) + Р.ед. | пять+ (5+) + Р.мн. } + { sustantivo + verbo (sg./pl.) }",
      pattern: {
        es: "El numeral determina el CASO y el NÚMERO del sustantivo y la concordancia del verbo. «один» rige nominativo singular + verbo singular: «один студент пришёл». «2-4» rigen genitivo singular + verbo plural: «два студента пришли». «5+» rige genitivo plural + verbo plural: «пять студентов пришли». Con adverbios approximados (более/менее/около), el numeral y el sustantivo van en Р.(2): «более двух километров».",
        en: "The numeral determines the noun's CASE and NUMBER and verb agreement. 1 → nom.sg. + sg. verb; 2-4 → gen.sg. + pl. verb; 5+ → gen.pl. + pl. verb. With approximate adverbs (более/менее/около), numeral and noun in gen.(2).",
      },
      slots: [
        { es: "1 → И.ед. + verbo sg.: один студент пришёл", en: "1 → nom.sg. + sg. verb" },
        { es: "2-4 → Р.ед. + verbo pl.: два/три/четыре студента пришли", en: "2-4 → gen.sg. + pl. verb" },
        { es: "5+ → Р.мн. + verbo pl.: пять/десять/сто студентов пришли", en: "5+ → gen.pl. + pl. verb" },
        { es: "approx: более/менее/около + Р.(2): более двух километров", en: "approx: более/менее/около + gen.(2)" },
        { es: "con animado en В.: вижу двух студентов (anim. = Р.) / два дома (inanim. = И.)", en: "animate accusative: двух студентов / два дома" },
      ],
      examples: [
        { ru: "Один студент пришёл, два студента пришли, пять студентов пришли. (1/2-4/5+)", es: "Vino un estudiante, vinieron dos, vinieron cinco. (1/2-4/5+)", en: "One student came, two came, five came." },
        { ru: "Нам не хватило пятидесяти пяти минут. (Р.: compuesto)", es: "No nos bastaron cincuenta y cinco minutos.", en: "We were short fifty-five minutes." },
        { ru: "Ему уже сто лет. (100, И.: solo 2 formas)", es: "Ya tiene cien años.", en: "He is already a hundred years old." },
        { ru: "Он прошёл более двух километров. (approx + Р.2)", es: "Recorrió más de dos kilómetros.", en: "He walked more than two kilometers." },
      ],
    },
    {
      id: "b3l7-f2",
      title: { es: "Деепричастия НСВ (-а/-я, simultáneo) vs СВ (-в/-вши, anterior)", en: "Gerunds: imperfective (-а/-я, simultaneous) vs perfective (-в/-вши, prior)" },
      patternRu: "{ НСВ: 3.ª pl. presente sin -ут/-ют + -а/-я (читая) = simultáneo | СВ: pasado masc. sin -л + -в/-вши (прочитав) = anterior | refl.: -ась/-ясь (находясь) / -вшись (вернувшись) }",
      pattern: {
        es: "НСВ → деепричастие con -а/-я (de la 3.ª persona plural presente): «читать → читают → читая» = acción SIMULTÁNEA («читая газету, узнаём = читаем и узнаём»). СВ → деепричастие con -в/-вши (del pasado masculino): «прочитать → прочитал → прочитав» = acción ANTERIOR («прочитав газету, узнали = прочитали и узнали»). Reflexivos: НСВ -ась/-ясь (находясь), СВ -вшись (вернувшись). Excepciones СВ con -а/-я: прийти → придя. Algunos verbos no forman деепричастие (писать, бежать).",
        en: "Imperfective → gerund with -а/-я (from 3rd pl. present): «читать → читая» = SIMULTANEOUS. Perfective → gerund with -в/-вши (from past masc.): «прочитать → прочитав» = PRIOR. Reflexive: imperfective -ась/-ясь (находясь), perfective -вшись (вернувшись). Perfective exceptions with -а/-я: прийти → придя. Some verbs have no gerund.",
      },
      slots: [
        { es: "НСВ -а/-я (simultáneo): читать → читая, говорить → говоря", en: "imperfective -а/-я (simultaneous)" },
        { es: "НСВ refl. -ась/-ясь: находиться → находясь, заниматься → занимаясь", en: "imperfective refl. -ась/-ясь" },
        { es: "НСВ -овать → -уя: рисовать → рисуя, танцевать → танцуя", en: "imperfective -овать → -уя" },
        { es: "СВ -в/-вши (anterior): прочитать → прочитав, решить → решив", en: "perfective -в/-вши (prior)" },
        { es: "СВ refl. -вшись: вернуться → вернувшись, проснуться → проснувшись", en: "perfective refl. -вшись" },
        { es: "СВ excepciones -а/-я: прийти → придя, унести → унеся", en: "perfective exceptions -а/-я" },
        { es: "sin деепричастие: писать, беречь, петь, бежать, ехать", en: "no gerund: писать, бежать" },
      ],
      examples: [
        { ru: "Читая газету, узнаём новости = читаем и узнаём. (НСВ, simultáneo)", es: "Leyendo el periódico, nos enteramos = leemos y nos enteramos.", en: "Reading the newspaper, we learn the news." },
        { ru: "Прочитав газету, узнали новости = прочитали и узнали. (СВ, anterior)", es: "Habiendo leído el periódico, nos enteramos = leímos y nos enteramos.", en: "Having read the newspaper, we learned the news." },
        { ru: "Находясь за границей, он не забывал родной язык. (НСВ refl.)", es: "Estando en el extranjero, no olvidaba su lengua.", en: "Being abroad, he did not forget his language." },
        { ru: "Вернувшись домой, он позвонил матери. (СВ refl.)", es: "Habiendo vuelto a casa, llamó a su madre.", en: "Having returned home, he called his mother." },
      ],
    },
    {
      id: "b3l7-f3",
      title: { es: "Деепричастный оборот: 4 funciones (когда/если/хотя/и) + sujeto común", en: "Gerund phrase: 4 functions (when/if/although/and) + common subject" },
      patternRu: "{ деепричастие + dependientes } + { , } + { verbo principal (mismo sujeto) } = { когда... (temporal) | если... (condicional) | хотя... (concesiva) | ... и ... (copulativa) }",
      pattern: {
        es: "El деепричастный оборот (gerundio + dependientes) condensa dos acciones en una oración y sustituye cuatro tipos de subordinadas: (1) TEMPORAL «когда...»: «изучая язык, узнаём = когда изучаем» (НСВ simult.) / «приехав, побывали = когда приехали» (СВ anterior); (2) CONDICIONAL «если...»: «занимаясь спортом, заботитесь = если занимаетесь»; (3) CONCESIVA «хотя...»: «находясь за границей, не забывал = хотя находился»; (4) COPULATIVA «и...»: «прочитав, ответили = прочитали и ответили». REGLA CAPITAL: el sujeto del деепричастие = sujeto del verbo principal.",
        en: "The gerund phrase condenses two actions and replaces four subordinate types: (1) TEMPORAL «когда»: «изучая, узнаём = когда изучаем»; (2) CONDITIONAL «если»: «занимаясь, заботитесь = если занимаетесь»; (3) CONCESSIVE «хотя»: «находясь, не забывал = хотя находился»; (4) COPULATIVE «и»: «прочитав, ответили = прочитали и ответили». CAPITAL RULE: gerund subject = main verb subject.",
      },
      slots: [
        { es: "1. temporal «когда»: изучая язык, узнаём (НСВ simult.) / приехав, побывали (СВ anterior)", en: "1. temporal «когда»" },
        { es: "2. condicional «если»: занимаясь спортом, заботитесь", en: "2. conditional «если»" },
        { es: "3. concesiva «хотя»: находясь за границей, не забывал", en: "3. concessive «хотя»" },
        { es: "4. copulativa «и»: прочитав текст, ответили (прочитали и ответили)", en: "4. copulative «и»" },
        { es: "regla sujeto: sujeto деепр. = sujeto verbo pral. (выходя из вагона, не забывайте)", en: "subject rule: same subject" },
        { es: "error capital: *подъезжая к станции, у меня слетела шляпа (sujetos distintos)", en: "capital error: different subjects" },
        { es: "estilo: lenguaje escrito/formal; coloquial usa cuando/если/хотя", en: "style: written/formal; conversation uses subordinates" },
      ],
      examples: [
        { ru: "Изучая иностранный язык, мы больше узнаём о стране. = Когда мы изучаем..., мы больше узнаём. (temporal НСВ)", es: "Estudiando un idioma, conocemos más el país. = Cuando estudiamos, conocemos.", en: "Studying a language, we learn more." },
        { ru: "Занимаясь спортом, вы заботитесь о здоровье. = Если вы занимаетесь..., вы заботитесь. (condicional)", es: "Practicando deporte, os cuidáis. = Si practicáis, os cuidáis.", en: "Doing sports, you take care." },
        { ru: "Находясь за границей, он не забывал родной язык. = Хотя он находился..., не забывал. (concesiva)", es: "Estando en el extranjero, no olvidaba su lengua. = Aunque estaba, no olvidaba.", en: "Being abroad, he did not forget." },
        { ru: "Прочитав текст, студенты ответили. = Студенты прочитали текст и ответили. (copulativa СВ)", es: "Habiendo leído el texto, los estudiantes respondieron. = Leyeron y respondieron.", en: "Having read, students answered." },
      ],
    },
    {
      id: "b3l7-f4",
      title: { es: "Меры/степени: так...как / так...что / такой...как будто / такой...что", en: "Measure/degree: так...as / так...that / такой...as if / такой...that" },
      patternRu: "{ ТАК + adverbio (invariable) + КАК (igualdad) | ТАК + adverbio + ЧТО (consecuencia) | ТАКОЙ + adjetivo (concuerda) + КАК БУДТО (hipotética) | ТАКОЙ + adjetivo + ЧТО (consecuencia) } + subordinada",
      pattern: {
        es: "CUATRO construcciones: (1) «ТАК + adverbio + КАК + subord.» = igualdad («так сильно, как бывает только летом»); (2) «ТАК + adverbio + ЧТО + subord.» = consecuencia («так красиво, что решили сфотографироваться»); (3) «ТАКОЙ + adjetivo (concuerda) + КАК БУДТО + subord.» = hipotética («таким огромным, как будто было море»); (4) «ТАКОЙ + adjetivo + ЧТО + subord.» = consecuencia («такой холодной, что решили не купаться»). ТАК (adv.) con adverbio; ТАКОЙ (adj.) con adjetivo concordando.",
        en: "FOUR constructions: (1) «ТАК + adv + КАК» = equality; (2) «ТАК + adv + ЧТО» = consequence; (3) «ТАКОЙ + adj (agrees) + КАК БУДТО» = hypothetical; (4) «ТАКОЙ + adj + ЧТО» = consequence. ТАК (adverb) with adverb; ТАКОЙ (adjective) with agreeing adjective.",
      },
      slots: [
        { es: "так... как (igualdad, adv.): так сильно, как бывает только летом", en: "так... как (equality, adv.)" },
        { es: "так... что (consecuencia, adv.): так красиво, что решили сфотографироваться", en: "так... что (consequence, adv.)" },
        { es: "такой... как будто (hipotética, adj.): таким огромным, как будто было море", en: "такой... как будто (hypothetical, adj.)" },
        { es: "такой... что (consecuencia, adj.): такой холодной, что решили не купаться", en: "такой... что (consequence, adj.)" },
        { es: "ТАК (adv., invariable) + adverbio: так сильно, так хорошо, так красиво", en: "ТАК (adverb, invariable) + adverb" },
        { es: "ТАКОЙ (adj., concuerda) + adjetivo: такой огромный (m.), такое удивительное (n.)", en: "ТАКОЙ (adjective, agrees) + adjective" },
        { es: "conectores: КАК (como) / ЧТО (que) / КАК БУДТО (como si + pasado)", en: "connectors: КАК / ЧТО / КАК БУДТО" },
      ],
      examples: [
        { ru: "Солнце светило так сильно, как бывает только летом. (так... как, igualdad)", es: "El sol brillaba tan fuerte como solo en verano.", en: "The sun shone as brightly as only in summer." },
        { ru: "В горах было так красиво, что мы решили сфотографироваться. (так... что)", es: "En las montañas era tan bonito que decidimos fotografiarnos.", en: "It was so beautiful that we photographed." },
        { ru: "Байкал казался таким огромным, как будто перед нами было море. (такой... как будто)", es: "El Baikal parecía tan enorme como si hubiera un mar.", en: "Baikal seemed so huge as if a sea were before us." },
        { ru: "Вода была такой холодной, что мы решили не купаться. (такой... что)", es: "El agua era tan fría que decidimos no bañarnos.", en: "The water was so cold that we decided not to swim." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 7: числительные (7 grupos) + деепричастия НСВ/СВ + деепричастный оборот + меры/степени",
      en: "Lesson 7 synthesis: numerals (7 groups) + gerunds imperfective/perfective + gerund phrase + measure/degree",
    },
    paragraphs: [
      {
        es: "El Урок 7 abre un bloque temático de TRES lecciones (Уроки 7-9) sobre las СЛОЖНЫЕ ПРЕДЛОЖЕНИЯ y la sintaxis avanzada del B2, introduciendo TRES bloques gramaticales nuevos. PRIMERO, los ЧИСЛИТЕЛЬНЫЕ (numerales), que en ruso son una categoría morfológica completa con SIETE grupos de declinación distintos: (1) один/одна/одно (como этот, con género; одни = plural solo para pluralia tantum como очки/брюки/сутки); (2) два/две, три, четыре (declinación propia: двух/трёх/четырёх, двумя/тремя/четырьмя; animado vs inanimado en В.); (3) 5-20 y 30 (como площадь, con -ь: пяти/тридцати, пятью/тридцатью); (4) 40, 90, 100 (SOLO DOS formas: сорок/сорока, девяносто/девяноста, сто/ста); (5) 50-80 (ambas partes: пятидесяти/пятьюдесятью); (6) 200-900 (ambas partes: двухсот/двумстам/двумястами); (7) compuestos (todas las partes: двадцати шести). El GOBIERNO del sustantivo es triple: 1 → И.ед.; 2-4 → Р.ед. (el «paucal»); 5+ → Р.мн. Las FRACCIONES (1/2 = одна вторая = половина; 1,5 = полтора/полторы; пол+ sustantivo: полчаса, полгода) y las APROXIMADAS (более/менее/около + Р.(2)) completan el sistema cuantitativo. Los ПОРЯДКОВЫЕ (первый, второй, третий...) se forman con -ый/-ий/-ой y se declinan como adjetivos; solo la última parte de los compuestos se declina; son esenciales para las FECHAS («12 апреля 1961 года = двенадцатое апреля тысяча девятьсот шестьдесят первого года») y los SIGLOS («двадцатый век»).",
        en: "Lesson 7 opens a three-lesson block (Lessons 7-9) on COMPLEX SENTENCES and advanced B2 syntax, introducing THREE new grammar blocks. FIRST, NUMERALS, with SEVEN declension groups: (1) один (like этот, with gender; одни = plural only for pluralia tantum); (2) 2-4 (own declension); (3) 5-20, 30 (like площадь); (4) 40/90/100 (ONLY TWO forms); (5) 50-80 (both parts decline); (6) 200-900 (both parts); (7) compounds (all parts). NOUN GOVERNMENT: 1 → nom.sg.; 2-4 → gen.sg. (the «paucal»); 5+ → gen.pl. FRACTIONS (1/2 = одна вторая = половина; 1.5 = полтора; пол+ noun) and APPROXIMATE (более/менее/около + gen.) complete the quantitative system. ORDINALS (первый, второй...) decline like adjectives; only the last part of compounds declines; essential for DATES and CENTURIES.",
      },
      {
        es: "SEGUNDO, los ДЕЕПРИЧАСТИЯ (gerundios): formas de ACCIÓN SECUNDARIA. El НСВ forma деепричастия con -а/-я (читать → читая) que expresan acciones SIMULTÁNEAS; el СВ los forma con -в/-вши (прочитать → прочитав; вернуться → вернувшись) que expresan acciones SECUENCIALES/ANTERIORES. Algunos verbos no los forman (писать, бежать). El ДЕЕПРИЧАСТНЫЙ ОБОРОТ sustituye cuatro tipos de subordinadas (temporal «когда», condicional «если», concesiva «хотя», copulativa «и») con la REGLA CAPITAL de que el sujeto del деепричастие debe ser el MISMO que el del verbo principal. TERCERO, la ВЫРАЖЕНИЕ МЕРЫ И СТЕПЕНИ: cuatro construcciones — «так... как» (igualdad con adverbio), «так... что» (consecuencia con adverbio), «такой... как будто» (hipotética con adjetivo, «как будто» + pasado), «такой... что» (consecuencia con adjetivo). La distinción clave: ТАК (adverbio invariable) con adverbio; ТАКОЙ (adjetivo concordado) con adjetivo. El sistema completo del Урок 7 abarca así: la cuantificación precisa (7 grupos de cardinales + ordinales + fracciones), la condensación sintáctica (деепричастия + оборот), y la expresión enfática del grado (мер/степени). La elección en cada contexto depende de CINCO ejes: (1) ¿es un numeral? → aplicar los 7 grupos y el gobierno 1/2-4/5+; (2) ¿es un деепричастие? → НСВ (-а/-я, simultáneo) o СВ (-в/-вши, anterior); (3) ¿es un деепричастный оборот? → verificar el sujeto común y la función (когда/если/хотя/и); (4) ¿es una construcción de мер/степени? → так/такой + как/что/как будто; (5) ¿qué caso del numeral? → aplicar el grupo de declinación correspondiente. El algoritmo de 5 pasos es la herramienta práctica, y las tres cadenas muestran cómo aplicar el gobierno del numeral, cómo formar y usar los деепричастия НСВ/СВ, y cómo construir las estructuras de мер/степени.",
        en: "SECOND, GERUNDS: forms of SECONDARY action. Imperfective forms gerunds with -а/-я (читать → читая) for SIMULTANEOUS actions; perfective with -в/-вши (прочитать → прочитав; вернуться → вернувшись) for SEQUENTIAL/PRIOR actions. Some verbs have no gerund. The GERUND PHRASE replaces four subordinate types (temporal «когда», conditional «если», concessive «хотя», copulative «и») with the CAPITAL RULE that the gerund's subject = the main verb's subject. THIRD, MEASURE AND DEGREE: four constructions — «так... как», «так... что», «такой... как будто», «такой... что». Key distinction: ТАК (adverb) with adverb; ТАКОЙ (adjective) with adjective. The 5-step algorithm is the practical tool.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿qué forma usar? (numeral → деепричастие → оборот → мер/степень → caso)", en: "Algorithm: which form? (numeral → gerund → phrase → measure → case)" },
      intro: {
        es: "Sigue los 5 pasos para elegir la forma correcta entre los múltiples bloques gramaticales del Урок 7.",
        en: "Follow the 5 steps to choose the correct form among the multiple grammar blocks of Lesson 7.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Es un NUMERAL (cardinal, ordinal o fracción)?", en: "Is it a NUMERAL?" },
          guidance: { es: "Si es cardinal → aplicar los 7 grupos de declinación (один como этот; 2-4 propia; 5-20/30 como площадь; 40/90/100 dos formas; 50-80 y 200-900 ambas partes; compuestos todas) + gobierno 1/2-4/5+. Si es ordinal → se declina como adjetivo, solo última parte en compuestos. Si es fracción → полтора/половина/пол-. Si es approximada → более/менее/около + Р.(2).", en: "If cardinal → 7 declension groups + government 1/2-4/5+. If ordinal → like adjective, last part in compounds. If fraction → полтора/половина/пол-. If approximate → более/около + gen." },
          branches: [
            { id: "a1b1", label: { es: "sí, numeral → 7 grupos + gobierno", en: "yes, numeral → 7 groups + government" }, leadsTo: { es: "→ paso 5 (caso del numeral)", en: "→ step 5" } },
            { id: "a1b2", label: { es: "no, no es numeral", en: "no, not a numeral" }, leadsTo: { es: "→ paso 2", en: "→ step 2" } },
          ],
          validation: { es: "✓ Los numerales se declinan en 7 grupos distintos; el gobierno cambia con 1/2-4/5+.", en: "✓ Numerals decline in 7 groups; government changes with 1/2-4/5+." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Es un ДЕЕПРИЧАСТИЕ (acción secundaria)?", en: "Is it a GERUND (secondary action)?" },
          guidance: { es: "Si expresa una acción secundaria simultánea → НСВ con -а/-я (читать → читая). Si expresa una acción anterior → СВ con -в/-вши (прочитать → прочитав). Reflexivos: НСВ -ась/-ясь (находясь), СВ -вшись (вернувшись). Excepciones СВ -а/-я: прийти → придя. Verificar que el verbo forme деепричастие (no писать, бежать).", en: "If simultaneous → imperfective -а/-я (читая). If prior → perfective -в/-вши (прочитав). Reflexive: -ась/-ясь / -вшись." },
          branches: [
            { id: "a2b1", label: { es: "simultáneo → НСВ -а/-я (читая)", en: "simultaneous → imperfective -а/-я" }, leadsTo: { es: "→ forma деепричастие НСВ", en: "→ imperfective gerund" } },
            { id: "a2b2", label: { es: "anterior → СВ -в/-вши (прочитав)", en: "prior → perfective -в/-вши" }, leadsTo: { es: "→ forma деепричастие СВ", en: "→ perfective gerund" } },
            { id: "a2b3", label: { es: "no es деепричастие", en: "not a gerund" }, leadsTo: { es: "→ paso 3", en: "→ step 3" } },
          ],
          validation: { es: "✓ El sufijo marca la relación temporal: -а/-я = simultáneo, -в/-вши = anterior.", en: "✓ Suffix marks temporal relation." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Es un ДЕЕПРИЧАСТНЫЙ ОБОРОТ (gerundio + dependientes)?", en: "Is it a GERUND PHRASE?" },
          guidance: { es: "Si el деепричастие va con palabras dependientes → оборот. Verificar REGLA CAPITAL: sujeto del деепричастие = sujeto del verbo principal (si distintos → error, usar subordinada). Identificar la FUNCIÓN: temporal (когда), condicional (если), concesiva (хотя), copulativa (и). Puntuación: comas (una al inicio/final, dos en medio).", en: "If gerund + dependents → phrase. Verify subject = main verb subject. Identify function: temporal/conditional/concessive/copulative." },
          branches: [
            { id: "a3b1", label: { es: "sí, оборот (mismo sujeto) → 4 funciones", en: "yes, phrase (same subject) → 4 functions" }, leadsTo: { es: "→ construir оборот con función identificada", en: "→ build phrase with identified function" } },
            { id: "a3b2", label: { es: "sujetos distintos → usar subordinada (когда/если/хотя)", en: "different subjects → use subordinate" }, leadsTo: { es: "→ reestructurar con subordinada", en: "→ restructure with subordinate" } },
            { id: "a3b3", label: { es: "no es оборот", en: "not a phrase" }, leadsTo: { es: "→ paso 4", en: "→ step 4" } },
          ],
          validation: { es: "✓ La regla del sujeto común es absoluta; el ruso no admite деепричастие de sujeto distinto.", en: "✓ Common subject rule is absolute." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Es una construcción de МЕРЫ/СТЕПЕНИ?", en: "Is it a MEASURE/DEGREE construction?" },
          guidance: { es: "Si expresa grado/comparación → elegir modificador y conector. ¿Modifica un ADVERBIO? → ТАК (invariable) + КАК (igualdad) o ЧТО (consecuencia). ¿Modifica un ADJETIVO? → ТАКОЙ (concuerda) + КАК БУДТО (hipotética + pasado) o ЧТО (consecuencia). «так сильно, как...»; «такой огромный, как будто...».", en: "If degree/comparison → choose modifier and connector. Modifying adverb? → ТАК + КАК/ЧТО. Modifying adjective? → ТАКОЙ + КАК БУДТО/ЧТО." },
          branches: [
            { id: "a4b1", label: { es: "adverbio → ТАК + КАК/ЧТО", en: "adverb → ТАК + КАК/ЧТО" }, leadsTo: { es: "→ так... как / так... что", en: "→ так... как / так... что" } },
            { id: "a4b2", label: { es: "adjetivo → ТАКОЙ + КАК БУДТО/ЧТО", en: "adjective → ТАКОЙ + КАК БУДТО/ЧТО" }, leadsTo: { es: "→ такой... как будто / такой... что", en: "→ такой... как будто / такой... что" } },
          ],
          validation: { es: "✓ ТАК (adv.) con adverbio; ТАКОЙ (adj.) con adjetivo concordando. «как будто» + pasado (no subjuntivo).", en: "✓ ТАК with adverb; ТАКОЙ with agreeing adjective." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Qué CASO del numeral? (aplicar el grupo de declinación)", en: "Which CASE of the numeral? (apply declension group)" },
          guidance: { es: "Según el grupo: один (como этот); 2-4 (двух/трём/двумя); 5-20/30 (como площадь: пяти/пятью); 40/90/100 (сорока/ста — 2 formas); 50-80 y 200-900 (ambas partes: пятидесяти/двухсот); compuestos (todas las partes: двадцати шести). Con approximadas (более/около) → Р.(2) de todas las partes.", en: "According to group: один (like этот); 2-4 (двух); 5-20/30 (like площадь); 40/90/100 (2 forms); 50-80/200-900 (both parts); compounds (all parts)." },
          branches: [
            { id: "a5b1", label: { es: "caso identificado → declinar según grupo", en: "case identified → decline by group" }, leadsTo: { es: "→ forma final del numeral", en: "→ final numeral form" } },
          ],
          validation: { es: "✓ Cada grupo tiene su patrón; los compuestos declinan todas las partes; 40/90/100 solo 2 formas.", en: "✓ Each group has its pattern." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: gobierno del numeral (1→И.ед. / 2-4→Р.ед. / 5+→Р.мн.)", en: "Basic: numeral government (1→nom.sg. / 2-4→gen.sg. / 5+→gen.pl.)" },
        level: "basic",
        steps: [
          { ru: "Скажите, сколько студентов пришло на лекцию.", es: "Di cuántos estudiantes vinieron a la clase.", en: "Say how many students came to the lecture." },
          { ru: "1 → И.ед. + verbo sg.: «один студент пришёл».", es: "1 → И.ед. + verbo sg.: «vino un estudiante».", en: "1 → nom.sg. + sg. verb: «one student came»." },
          { ru: "2-4 → Р.ед. + verbo pl.: «два/три/четыре студента пришли».", es: "2-4 → Р.ед. + verbo pl.: «vinieron dos/tres/cuatro estudiantes».", en: "2-4 → gen.sg. + pl. verb: «two/three/four students came»." },
          { ru: "5+ → Р.мн. + verbo pl.: «пять/десять студентов пришли».", es: "5+ → Р.мн. + verbo pl.: «vinieron cinco/diez estudiantes».", en: "5+ → gen.pl. + pl. verb: «five/ten students came»." },
          { ru: "→ Один студент пришёл, три студента пришли, десять студентов пришли. (1/2-4/5+)", es: "→ Vino un estudiante, vinieron tres, vinieron diez.", en: "→ One came, three came, ten came." },
        ],
        coloredExample: [
          { role: "verb", ru: "пришли", gloss: { es: "vinieron (verbo pl., concordancia con 5+)", en: "came (pl. verb)" } },
          { role: "num", ru: "пять", gloss: { es: "cinco (И., numeral cardinal)", en: "five (nom.)" } },
          { role: "noun", ru: "студентов", gloss: { es: "estudiantes (Р.мн., gobierno de 5+)", en: "students (gen.pl., government of 5+)" } },
        ],
        coloredExampleGloss: { es: "Vinieron cinco estudiantes.", en: "Five students came." },
      },
      {
        id: "bc2",
        title: { es: "Medio: деепричастия НСВ (читая, simultáneo) y СВ (прочитав, anterior)", en: "Medium: imperfective gerund (читая) and perfective (прочитав)" },
        level: "medium",
        steps: [
          { ru: "Опишите действия студента: читает газету и узнаёт новости; прочитал газету и узнал новости. (НСВ y СВ)", es: "Describe las acciones del estudiante: lee el periódico y se entera; leyó y se enteró.", en: "Describe the student's actions." },
          { ru: "НСВ (simultáneo): читать → читают → читая. «Читая газету, узнаём новости = читаем и узнаём».", es: "НСВ (simultáneo): «Leyendo el periódico, nos enteramos = leemos y nos enteramos».", en: "Imperfective: «Reading, we learn = read and learn»." },
          { ru: "СВ (anterior): прочитать → прочитал → прочитав. «Прочитав газету, узнали новости = прочитали и узнали».", es: "СВ (anterior): «Habiendo leído, nos enteramos = leímos y nos enteramos».", en: "Perfective: «Having read, we learned = read and learned»." },
          { ru: "Refl.: НСВ находясь (находиться); СВ вернувшись (вернуться).", es: "Refl.: НСВ «находясь» (estando); СВ «вернувшись» (habiendo vuelto).", en: "Reflexive: imperfective «находясь»; perfective «вернувшись»." },
          { ru: "→ Читая газету, я узнаю новости (simultáneo). Прочитав газету, я узнал новости (anterior). Вернувшись домой, я позвонил другу.", es: "→ Leyendo el periódico, me entero (simultáneo). Habiendo leído, me enteré (anterior). Habiendo vuelto, llamé a un amigo.", en: "→ Reading, I learn. Having read, I learned. Having returned, I called a friend." },
        ],
        coloredExample: [
          { role: "verb", ru: "Читая", gloss: { es: "leyendo (НСВ, -я, simultáneo)", en: "reading (imperfective, -я)" } },
          { role: "noun", ru: "газету", gloss: { es: "el periódico (В., objeto del деепричастие)", en: "newspaper (acc.)" } },
          { role: "verb", ru: "узнаём", gloss: { es: "nos enteramos (verbo principal, mismo sujeto)", en: "learn (main verb)" } },
          { role: "noun", ru: "новости", gloss: { es: "las noticias (В., objeto del principal)", en: "news (acc.)" } },
        ],
        coloredExampleGloss: { es: "Leyendo el periódico, nos enteramos de las noticias.", en: "Reading the newspaper, we learn the news." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: меры/степени (так... что / такой... как будто) en un texto descriptivo", en: "Advanced: measure/degree (так... что / такой... как будто) in a descriptive text" },
        level: "advanced",
        steps: [
          { ru: "Опишите природу Байкала, используя конструкции меры и степени. (так + adv. / такой + adj.)", es: "Describe la naturaleza del Baikal con construcciones de мер/степени.", en: "Describe Baikal's nature with measure/degree constructions." },
          { ru: "ТАК + adverbio + ЧТО: «На Байкале было так красиво, что мы решили остаться ещё на день».", es: "ТАК + adverbio + ЧТО: «En el Baikal era tan bonito que decidimos quedarnos un día más».", en: "ТАК + adverb + ЧТО: «It was so beautiful that we decided to stay»." },
          { ru: "ТАКОЙ + adjetivo + КАК БУДТО: «Байкал казался таким огромным, как будто перед нами было море».", es: "ТАКОЙ + adjetivo + КАК БУДТО: «El Baikal parecía tan enorme como si hubiera un mar».", en: "ТАКОЙ + adjective + КАК БУДТО: «Baikal seemed so huge as if a sea»." },
          { ru: "ТАК + adverbio + КАК: «Вода в Байкале такая чистая, как бывает только в горных озёрах» (ТАКОЙ + adj. + КАК).", es: "ТАКОЙ + adjetivo + КАК: «El agua del Baikal es tan pura como solo en los lagos de montaña».", en: "ТАКОЙ + adjective + КАК: «The water is as pure as only in mountain lakes»." },
          { ru: "→ На Байкале было так красиво, что мы решили остаться. Байкал казался таким огромным, как будто перед нами было море. Вода такая чистая, как бывает только в горных озёрах.", es: "→ En el Baikal era tan bonito que decidimos quedarnos. Parecía tan enorme como si hubiera un mar. El agua es tan pura como solo en los lagos de montaña.", en: "→ It was so beautiful we stayed. It seemed so huge as if a sea. The water is as pure as only in mountain lakes." },
        ],
        coloredExample: [
          { role: "noun", ru: "Байкал", gloss: { es: "el Baikal (sujeto)", en: "Baikal (subject)" } },
          { role: "verb", ru: "казался", gloss: { es: "parecía (verbo, rige Т. del predicado)", en: "seemed (governs inst.)" } },
          { role: "adj", ru: "таким", gloss: { es: "tan (ТАКОЙ Т.m., concuerda con огромным)", en: "so (ТАКОЙ inst.m., agrees)" } },
          { role: "adj", ru: "огромным", gloss: { es: "enorme (Т.m., predicado de казаться)", en: "huge (inst.m.)" } },
          { role: "connector", ru: "как будто", gloss: { es: "como si (conector hipotético + pasado)", en: "as if (hypothetical + past)" } },
        ],
        coloredExampleGloss: { es: "El Baikal parecía tan enorme como si hubiera un mar.", en: "Baikal seemed so huge as if there were a sea." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-cardinal",
        title: { es: "Cardinales: 7 grupos de declinación + gobierno del sustantivo", en: "Cardinals: 7 declension groups + noun government" },
        desc: { es: "Declina según el grupo (один/2-4/5-20·30/40·90·100/50-80/200-900/compuestos); gobierno 1→И.ед., 2-4→Р.ед., 5+→Р.мн.", en: "Decline by group; government 1→nom.sg., 2-4→gen.sg., 5+→gen.pl." },
        items: [
          {
            kind: "choice", id: "ex-ca-c1",
            context: { es: "Completa: «Cinco estudiantes vinieron a la clase».", en: "Complete: 'Five students came to the lecture'." },
            sentenceRu: "___ студентов пришли на лекцию.",
            sentence: { es: "___ estudiantes vinieron a la clase.", en: "___ students came to the lecture." },
            options: ["пять", "пяти", "пятью", "о пяти"],
            answer: "пять",
            explanation: { es: "5+ rige Р.мн.: «пять студентов пришли» (И. «пять» + Р.мн. «студентов» + verbo plural).", en: "5+ takes genitive plural: «пять студентов пришли»." },
          },
          {
            kind: "choice", id: "ex-ca-c2",
            context: { es: "Completa: «Cuarenta minutos no nos bastaron».", en: "Complete: 'Forty minutes were not enough for us'." },
            sentenceRu: "Нам не хватило ___ минут.",
            sentence: { es: "No nos bastaron ___ minutos.", en: "We were short ___ minutes." },
            options: ["сорока", "сорок", "сороки", "сороку"],
            answer: "сорока",
            explanation: { es: "40: И./В. «сорок», Р./Д./Т./П. «сорока». Genitivo → «сорока».", en: "40: nominative/accusative «сорок», others «сорока»." },
          },
          {
            kind: "fill", id: "ex-ca-f1",
            ruTemplate: "Дипломы выданы двумстам ___.",
            answer: "студентам",
            hint: { es: "200 rige Д. del sustantivo: «двумстам студентам» (200 → Д. «двумстам» + Д. «студентам»); el sustantivo concuerda en caso.", en: "200 takes dative of noun: «двумстам студентам»." },
            options: ["студентам", "студентов", "студента", "студенты"],
          },
          {
            kind: "fill", id: "ex-ca-f2",
            ruTemplate: "Вес чемодана равен двадцати ___ килограммам.",
            answer: "шести",
            hint: { es: "Compuesto en Д.: TODAS las partes se declinan. «двадцати шести килограммам» (Д. de «двадцать» = «двадцати» + Д. de «шесть» = «шести»).", en: "Compound in dative: ALL parts decline: «двадцати шести»." },
            options: ["шести", "шесть", "шестидесяти", "шестью"],
          },
          {
            kind: "choice", id: "ex-ca-c3",
            context: { es: "Completa: «Esperé a dos estudiantes a la entrada».", en: "Complete: 'I waited for two students at the entrance'." },
            sentenceRu: "Я ждал ___ студентов у входа.",
            sentence: { es: "Esperé a ___ estudiantes en la entrada.", en: "I waited for ___ students at the entrance." },
            options: ["двух", "два", "две", "двумя"],
            answer: "двух",
            explanation: { es: "Con sustantivo animado, В. de 2-4 = Р.: «двух студентов» (no «два»). Con inanimado sería «два дня».", en: "With animate noun, accusative = genitive: «двух студентов»." },
          },
          {
            kind: "error", id: "ex-ca-e1",
            sentenceRu: "Нам не хватило пятьдесят пять минут. (Р.: compuesto)",
            errorWord: "пятьдесят пять",
            fixWord: "пятидесяти пяти",
            explanation: { es: "En Р., TODAS las partes del compuesto se declinan: «пятидесяти пяти минут» (Р. de «пятьдесят» = «пятидесяти» + Р. de «пять» = «пяти»).", en: "In genitive, all parts decline: «пятидесяти пяти»." },
          },
          {
            kind: "translate", id: "ex-ca-t1",
            es: "Tres estudiantes vinieron y diez estudiantes llegaron tarde.",
            answer: "Три студента пришли, и десять студентов опоздали.",
            accept: ["три студента пришли, и десять студентов опоздали", "три студента пришли и десять студентов опоздали"],
            hint: { es: "2-4 → Р.ед. (три студента); 5+ → Р.мн. (десять студентов); ambos con verbo plural.", en: "2-4 → genitive singular; 5+ → genitive plural; both plural verb." },
          },
        ],
      },
      {
        id: "ex-fractions",
        title: { es: "Fracciones (полтора, половина, пол-) y cantidades approximadas", en: "Fractions (полтора, половина, пол-) and approximate quantities" },
        desc: { es: "1/2=одна вторая=половина; 1,5=полтора/полторы; пол+Р.2 (полчаса); более/менее/около+Р.2.", en: "1/2=одна вторая=половина; 1.5=полтора; пол+gen.; более/около+gen." },
        items: [
          {
            kind: "choice", id: "ex-fr-c1",
            context: { es: "Completa: «Hora y media son 1 hora y 30 minutos».", en: "Complete: 'An hour and a half is 1 hour 30 minutes'." },
            sentenceRu: "___ часа — это 1 час 30 минут.",
            sentence: { es: "___ hora = 1 hora 30 minutos.", en: "___ hour = 1h 30min." },
            options: ["полтора", "полторы", "половина", "полчаса"],
            answer: "полтора",
            explanation: { es: "«час» es masculino → 1,5 = «полтора часа». (Aunque «часа» termine en -а, el sustantivo «час» es masculino.)", en: "«час» is masculine → «полтора часа»." },
          },
          {
            kind: "choice", id: "ex-fr-c2",
            context: { es: "Completa: «Esperé media hora en la cafetería».", en: "Complete: 'I waited half an hour at the café'." },
            sentenceRu: "Я подождал ___ в кафе.",
            sentence: { es: "Esperé ___ en la cafetería.", en: "I waited ___ at the café." },
            options: ["полчаса", "два часа", "полтора часа", "полчас"],
            answer: "полчаса",
            explanation: { es: "«пол- + Р.(2)» = «полчаса» (media hora). «половину часа» sería «la mitad de una hora» (В. de половина).", en: "«пол- + genitive» = «полчаса»." },
          },
          {
            kind: "fill", id: "ex-fr-f1",
            ruTemplate: "Я купил ___ килограмма масла. (medio kilo)",
            answer: "пол",
            hint: { es: "«пол- + Р.(2)» = «полкилограмма» (medio kilo); también «полкило» (neutro coloquial).", en: "«пол- + genitive» = «полкилограмма»." },
            options: ["пол", "половину", "полтора", "полтор"],
          },
          {
            kind: "fill", id: "ex-fr-f2",
            ruTemplate: "Он прошёл ___ двух километров. (más de)",
            answer: "более",
            hint: { es: "«более» significa «más de» y va seguido de genitivo: «более двух километров» (el genitivo de «два» es «двух»).", en: "«более» means «more than» and is followed by the genitive: «более двух километров» (the genitive of «два» is «двух»)." },
            options: ["более", "около", "менее", "до"],
          },
          {
            kind: "choice", id: "ex-fr-c3",
            context: { es: "Completa: «Este edificio se construyó hace alrededor de cien años».", en: "Complete: 'This building was built about a hundred years ago'." },
            sentenceRu: "Это здание было построено ___ ста лет назад.",
            sentence: { es: "Este edificio se construyó ___ hace cien años.", en: "This building was built ___ a hundred years ago." },
            options: ["около", "более", "менее", "после"],
            answer: "около",
            explanation: { es: "«около + Р.(2)» = alrededor de: «около ста лет» (Р. de «сто» = «ста»). «более» = más de (>100).", en: "«около + genitive» = about: «около ста лет»." },
          },
          {
            kind: "error", id: "ex-fr-e1",
            sentenceRu: "Я ждал полтора минуты. (media minuto — ¡ojo, 0,5 no 1,5!)",
            errorWord: "полтора минуты",
            fixWord: "полминуты",
            explanation: { es: "«media minuto» = «полминуты» (пол- + Р.2). «полтора минуты» = un minuto y medio (1,5), no medio minuto (0,5).", en: "«half a minute» = «полминуты». «полтора» = 1.5." },
          },
          {
            kind: "translate", id: "ex-fr-t1",
            es: "Compré medio kilo de pan y más de dos litros de leche.",
            answer: "Я купил полкилограмма хлеба и более двух литров молока.",
            accept: ["я купил полкилограмма хлеба и более двух литров молока", "я купил полкило хлеба и более двух литров молока"],
            hint: { es: "«пол-+Р.2» (полкилограмма) + «более+Р.2» (более двух литров).", en: "«пол-+genitive» + «более+genitive»." },
          },
        ],
      },
      {
        id: "ex-ordinal",
        title: { es: "Ordinales: formación, declinación (como adjetivos), fechas y siglos", en: "Ordinals: formation, adjective declension, dates and centuries" },
        desc: { es: "первый/второй/третий (irreg.); -ый/-ий/-ой; declinan como adjetivos; compuestos solo última parte; fechas (año en ordinal Р.).", en: "Irregular first four; adjective declension; compounds last part; dates (year ordinal gen.)." },
        items: [
          {
            kind: "choice", id: "ex-or-c1",
            context: { es: "Completa: «Vivo en el quinto piso».", en: "Complete: 'I live on the fifth floor'." },
            sentenceRu: "Я живу на ___ этаже.",
            sentence: { es: "Vivo en el ___ piso.", en: "I live on the ___ floor." },
            options: ["пятом", "пятый", "пяти", "пятью"],
            answer: "пятом",
            explanation: { es: "«пять → пятый» (ordinal, declina como adjetivo). П.м.: «на пятом этаже». No «пяти» (Р. del cardinal).", en: "«пятый» (ordinal, like adjective). Prep.: «на пятом»." },
          },
          {
            kind: "choice", id: "ex-or-c2",
            context: { es: "Completa: «En 1961 Gagarin voló al espacio».", en: "Complete: 'In 1961 Gagarin flew into space'." },
            sentenceRu: "В ___ году Гагарин полетел в космос.",
            sentence: { es: "En ___ Gagarin voló al cosmos.", en: "In ___ Gagarin flew into space." },
            options: ["тысяча девятьсот шестьдесят первом", "тысяча девятьсот шестьдесят первый", "тысяче девятисот шестидесяти первом", "тысяча девятьсот шестьдесят один"],
            answer: "тысяча девятьсот шестьдесят первом",
            explanation: { es: "Año = ordinal compuesto en П.: solo la última parte «первом» se declina; los cardinales (тысяча, девятьсот, шестьдесят) quedan en nominativo.", en: "Year = compound ordinal in prepositional: only last part declines." },
          },
          {
            kind: "fill", id: "ex-or-f1",
            ruTemplate: "Директор познакомился с ___ учеником. (el alumno número 21)",
            answer: "двадцать первым",
            hint: { es: "Т. de ordinal compuesto: solo la última parte «первым» se declina; «двадцать» queda en nominativo: «с двадцать первым учеником».", en: "Inst. of compound ordinal: only last part declines." },
            options: ["двадцать первым", "двадцати первым", "двадцать первого", "двадцать первый"],
          },
          {
            kind: "fill", id: "ex-or-f2",
            ruTemplate: "В ___ веке произошли большие изменения. (el siglo veinte)",
            answer: "двадцатом",
            hint: { es: "Siglo XX = «двадцатый век»; П.: «в двадцатом веке» (ordinal como adjetivo).", en: "Century XX = «двадцатый век»; prepositional: «в двадцатом»." },
            options: ["двадцатом", "двадцати", "двадцать", "двадцатью"],
          },
          {
            kind: "choice", id: "ex-or-c3",
            context: { es: "Completa: «Estoy en el tercer curso de la universidad».", en: "Complete: 'I am in the third year at university'." },
            sentenceRu: "Я учусь на ___ курсе.",
            sentence: { es: "Estudio en el ___ curso.", en: "I study in the ___ year." },
            options: ["третьем", "третьего", "трёх", "третьим"],
            answer: "третьем",
            explanation: { es: "«три → третий» (irregular, raíz supletiva «трет-»). П.м.: «на третьем курсе».", en: "«три → третий» (irregular). Prep.: «на третьем»." },
          },
          {
            kind: "error", id: "ex-or-e1",
            sentenceRu: "Я живу на пяти этаже. (en el 5.º piso)",
            errorWord: "пяти",
            fixWord: "пятом",
            explanation: { es: "El ordinal «пятый» se declina como ADJETIVO: П. «пятом» (no «пяти», que es Р. del cardinal «пять»).", en: "Ordinal «пятый» declines like adjective: prepositional «пятом», not «пяти»." },
          },
          {
            kind: "translate", id: "ex-or-t1",
            es: "Gagarin realizó el primer vuelo espacial el 12 de abril de 1961.",
            answer: "12 апреля 1961 года Гагарин совершил первый космический полёт.",
            accept: ["12 апреля 1961 года гагарин совершил первый космический полёт", "двенадцатого апреля тысяча девятьсот шестьдесят первого года гагарин совершил первый космический полёт"],
            hint: { es: "Día (cardinal) + mes (Р.) + año (ordinal Р. + года): «12 апреля 1961 года»; ordinal «первый» como adjetivo.", en: "Day + month (genitive) + year (ordinal genitive + года)." },
          },
        ],
      },
      {
        id: "ex-gerund",
        title: { es: "Деепричастия: formación НСВ (-а/-я) y СВ (-в/-вши)", en: "Gerunds: imperfective (-а/-я) and perfective (-в/-вши) formation" },
        desc: { es: "НСВ -а/-я (simultáneo, de 3.ª pl.); СВ -в/-вши (anterior, de pasado masc.); refl. -ась/-ясь, -вшись; excepciones.", en: "Imperfective -а/-я (simultaneous); perfective -в (prior); reflexive; exceptions." },
        items: [
          {
            kind: "choice", id: "ex-ge-c1",
            context: { es: "Completa: «Hablando con el amigo, se enteró de las noticias».", en: "Complete: 'Talking with his friend, he learned the news'." },
            sentenceRu: "___ с другом, он узнал новости.",
            sentence: { es: "___ con el amigo, se enteró de las noticias.", en: "___ with a friend, he learned the news." },
            options: ["говоря", "говорив", "говорая", "говоривши"],
            answer: "говоря",
            explanation: { es: "НСВ: 3.ª persona plural «говорят» → «говоря» (-я). Simultáneo: «говоря с другом, узнал».", en: "Imperfective: 3rd person plural «говорят» → «говоря»." },
          },
          {
            kind: "choice", id: "ex-ge-c2",
            context: { es: "Completa: «Habiendo leído el libro, el estudiante respondió a las preguntas».", en: "Complete: 'Having read the book, the student answered the questions'." },
            sentenceRu: "___ книгу, студент ответил на вопросы.",
            sentence: { es: "___ el libro, el estudiante respondió.", en: "___ the book, the student answered." },
            options: ["прочитав", "читая", "прочитая", "прочитавший"],
            answer: "прочитав",
            explanation: { es: "СВ: pasado «прочитал» → «прочитав» (-в). Anterior: «прочитав книгу, ответил».", en: "Perfective: past «прочитал» → «прочитав»." },
          },
          {
            kind: "fill", id: "ex-ge-f1",
            ruTemplate: "___ домой, он позвонил матери. (al volver a casa)",
            answer: "вернувшись",
            hint: { es: "СВ refl.: pasado «вернулся» → «вернувшись» (-вшись, -ся → -сь). Anterior.", en: "Perfective refl.: «вернулся» → «вернувшись»." },
            options: ["вернувшись", "возвращаясь", "вернувшися", "вернув"],
          },
          {
            kind: "fill", id: "ex-ge-f2",
            ruTemplate: "___ за границей, он не забывал родной язык. (estando)",
            answer: "находясь",
            hint: { es: "НСВ refl.: 3.ª persona plural «находятся» → «находясь» (-ясь, -ся → -сь). Simultáneo.", en: "Imperfective refl.: «находятся» → «находясь»." },
            options: ["находясь", "находив", "находя", "находятся"],
          },
          {
            kind: "choice", id: "ex-ge-c3",
            context: { es: "Completa: «Habiendo llegado a Rusia, los turistas visitaron Moscú».", en: "Complete: 'Having arrived in Russia, the tourists visited Moscow'." },
            sentenceRu: "___ в Россию, туристы побывали в Москве.",
            sentence: { es: "___ a Rusia, los turistas visitaron Moscú.", en: "___ to Russia, the tourists visited Moscow." },
            options: ["приехав", "приезжая", "приехать", "приехавши"],
            answer: "приехав",
            explanation: { es: "СВ regular: «приехать → приехал → приехав» (-в). La excepción -а/-я es para verbos cuyo pasado no termina en -л (прийти → придя).", en: "Perfective regular: «приехать → приехав». Exception -а/-я only for non-л past." },
          },
          {
            kind: "error", id: "ex-ge-e1",
            sentenceRu: "Прочитая книгу, студент ответил на вопросы. (habiendo leído, СВ)",
            errorWord: "прочитая",
            fixWord: "прочитав",
            explanation: { es: "СВ regular → -в: «прочитать → прочитал → прочитав». «прочитая» no existe; el sufijo -а/-я es para НСВ (читая) o excepciones СВ (придя).", en: "Perfective regular → -в: «прочитав». «-а/-я» is for imperfective or perfective exceptions." },
          },
          {
            kind: "translate", id: "ex-ge-t1",
            es: "Habiendo vuelto a casa, llamó a su madre; leyendo el periódico, se enteró de las noticias.",
            answer: "Вернувшись домой, он позвонил матери; читая газету, узнал новости.",
            accept: ["вернувшись домой, он позвонил матери; читая газету, узнал новости", "вернувшись домой, он позвонил матери, читая газету, узнал новости"],
            hint: { es: "СВ refl. «вернувшись» (anterior) + НСВ «читая» (simultáneo).", en: "Perfective refl. «вернувшись» + imperfective «читая»." },
          },
        ],
      },
      {
        id: "ex-measure",
        title: { es: "Меры/степени: так...как / так...что / такой...как будто / такой...что", en: "Measure/degree: так...as / так...that / такой...as if / такой...that" },
        desc: { es: "ТАК (adv.) + adverbio + КАК/ЧТО; ТАКОЙ (adj.) + adjetivo + КАК БУДТО/ЧТО; concordancia de такой.", en: "ТАК (adv.) + adv + КАК/ЧТО; ТАКОЙ (adj.) + adj + КАК БУДТО/ЧТО." },
        items: [
          {
            kind: "choice", id: "ex-me-c1",
            context: { es: "Completa: «Kamchatka es un lugar tan asombroso que los turistas van allí».", en: "Complete: 'Kamchatka is such an amazing place that tourists come there'." },
            sentenceRu: "Камчатка — ___ удивительное место, что туда приезжают туристы.",
            sentence: { es: "Kamchatka es ___ lugar asombroso que los turistas llegan.", en: "Kamchatka is ___ amazing place that tourists come." },
            options: ["такое", "так", "такая", "такому"],
            answer: "такое",
            explanation: { es: "«удивительное» es adjetivo (neutro.) → ТАКОЙ concordando: «такое удивительное место» (neutro. И.).", en: "«удивительное» is adjective (neuter.) → agreeing ТАКОЙ: «такое»." },
          },
          {
            kind: "choice", id: "ex-me-c2",
            context: { es: "Completa: «El Baikal parecía tan enorme como si delante de nosotros hubiera un mar».", en: "Complete: 'Lake Baikal seemed so enormous as if there were a sea in front of us'." },
            sentenceRu: "Байкал казался таким огромным, ___ перед нами было море.",
            sentence: { es: "El Baikal parecía tan enorme ___ hubiera un mar.", en: "Baikal seemed so huge ___ there were a sea." },
            options: ["как будто", "как", "что", "если"],
            answer: "как будто",
            explanation: { es: "Comparación hipotética → КАК БУДТО + pasado: «как будто перед нами было море».", en: "Hypothetical → КАК БУДТО + past." },
          },
          {
            kind: "fill", id: "ex-me-f1",
            ruTemplate: "В горах было ___ красиво, что мы решили сфотографироваться.",
            answer: "так",
            hint: { es: "«красиво» es adverbio → ТАК (invariable) + ЧТО: «так красиво, что...».", en: "«красиво» is adverb → ТАК + ЧТО." },
            options: ["так", "такое", "такая", "таким"],
          },
          {
            kind: "fill", id: "ex-me-f2",
            ruTemplate: "Солнце светило так сильно, ___ бывает только летом.",
            answer: "как",
            hint: { es: "Comparación de igualdad con adverbio → ТАК + КАК: «так сильно, как бывает только летом».", en: "Equality with adverb → ТАК + КАК." },
            options: ["как", "что", "как будто", "если"],
          },
          {
            kind: "choice", id: "ex-me-c3",
            context: { es: "Completa: «El agua del río era tan fría que decidimos no bañarnos».", en: "Complete: 'The water in the river was so cold that we decided not to swim'." },
            sentenceRu: "Вода в реке была ___ холодной, что мы решили не купаться.",
            sentence: { es: "El agua del río era ___ fría que decidimos no bañarnos.", en: "The river water was ___ cold that we decided not to swim." },
            options: ["такой", "так", "такая", "такое"],
            answer: "такой",
            explanation: { es: "«холодной» es adjetivo femenino. Т. → ТАКОЙ concordando en Т.femenino.: «такой холодной». (El predicado de «была» va en Т.)", en: "«холодной» is adjective. feminine. instrumental → ТАКОЙ instrumentalf.: «такой»." },
          },
          {
            kind: "error", id: "ex-me-e1",
            sentenceRu: "В лесу было такой хорошо, что мы не хотели уходить. (tan bien que no queríamos irnos)",
            errorWord: "такой хорошо",
            fixWord: "так хорошо",
            explanation: { es: "«хорошо» es ADVERBIO → ТАК (invariable), no «такой». «такой» va con adjetivos: «такой огромный».", en: "«хорошо» is ADVERB → ТАК (invariable), not «такой»." },
          },
          {
            kind: "translate", id: "ex-me-t1",
            es: "El sol brillaba tan fuerte como solo ocurre en verano, y era tan bonito que decidimos quedarnos.",
            answer: "Солнце светило так сильно, как бывает только летом, и было так красиво, что мы решили остаться.",
            accept: ["солнце светило так сильно, как бывает только летом, и было так красиво, что мы решили остаться"],
            hint: { es: "ТАК + adverbio + КАК (igualdad) + ТАК + adverbio + ЧТО (consecuencia).", en: "ТАК + adv + КАК + ТАК + adv + ЧТО." },
          },
        ],
      },
    ],
  },

  // ---------- 5. LESSON TEST (35 preguntas, respuesta libre por teclado) ----------
  lessonTest: {
    title: { es: "Test Урок 7 · Дорога в Россию 3 (сертификационный B2)", en: "Lesson 7 Test · Дорога в Россию 3 (certification B2)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (gobierno básico, ordinales, деепричастия básicos, мер/степень) ═══════
      { id: "t1", difficulty: "easy", category: "quant",
        prompt: { es: "Gobierno 5+: «___ студентов пришли на лекцию» (cinco estudiantes vinieron).", en: "Government 5+: «___ студентов пришли на лекцию» (five students came)." },
        answer: "пять",
        trap: { es: "5+ rige Р.мн.: «пять студентов» (И. + Р.мн. + verbo plural).", en: "5+ takes genitive plural." } },
      { id: "t2", difficulty: "easy", category: "quant",
        prompt: { es: "40 genitivo (solo 2 formas): «Нам не хватило ___ минут» (no bastaron 40 minutos).", en: "40 genitive (only 2 forms): «Нам не хватило ___ минут» (40 minutes were not enough)." },
        answer: "сорока",
        trap: { es: "40: И./В. «сорок», Р./Д./Т./П. «сорока».", en: "40: nominative/accusative «сорок», others «сорока»." } },
      { id: "t3", difficulty: "easy", category: "quant",
        prompt: { es: "Gobierno 2-4: «___ студента пришли» (dos estudiantes vinieron, Р.ед.).", en: "Government 2-4: «___ студента пришли» (two students came, gen.sg.)." },
        answer: "два",
        trap: { es: "2-4 rige Р.ед.: «два студента» (И. + Р.ед. + verbo plural).", en: "2-4 takes genitive singular." } },
      { id: "t4", difficulty: "easy", category: "ord",
        prompt: { es: "Ordinal П.: «Я живу на ___ этаже» (en el 5.º piso).", en: "Ordinal prep: «Я живу на ___ этаже» (on the 5th floor)." },
        answer: "пятом",
        trap: { es: "«пять → пятый» (como adjetivo). П.м.: «на пятом». No «пяти» (Р. del cardinal).", en: "«пятый» like adjective. Prep. «пятом»." } },
      { id: "t5", difficulty: "easy", category: "quant",
        prompt: { es: "1,5 masculino: «___ часа = 1 час 30 минут» (una hora y media).", en: "1.5 masculine: «___ часа = 1 час 30 минут» (an hour and a half)." },
        answer: "полтора",
        trap: { es: "«час» es masculino → «полтора часа». «полторы» sería femenino.", en: "«час» is masculine → «полтора»." } },
      { id: "t6", difficulty: "easy", category: "quant",
        prompt: { es: "пол- + Р.(2): «Я подождал ___ в кафе» (media hora).", en: "пол- + gen: «Я подождал ___ в кафе» (half an hour)." },
        answer: "полчаса",
        trap: { es: "«пол- + Р.(2)» = «полчаса». «полтора часа» = 1,5 (no 0,5).", en: "«пол- + genitive» = «полчаса»." } },
      { id: "t7", difficulty: "easy", category: "gerund",
        prompt: { es: "Деепр. НСВ de «читать»: «___ газету, узнаём новости» (leyendo, simultáneo).", en: "Imperfective gerund of «читать»: «___ газету, узнаём новости» (reading, simultaneous)." },
        answer: "читая",
        trap: { es: "НСВ: 3.ª persona plural «читают» → «читая» (-я). Simultáneo.", en: "Imperfective: «читают» → «читая»." } },
      { id: "t8", difficulty: "easy", category: "gerund",
        prompt: { es: "Деепр. СВ de «прочитать»: «___ книгу, ответил» (habiendo leído, anterior).", en: "Perfective gerund of «прочитать»: «___ книгу, ответил» (having read, prior)." },
        answer: "прочитав",
        trap: { es: "СВ: pasado «прочитал» → «прочитав» (-в). Anterior.", en: "Perfective: «прочитал» → «прочитав»." } },
      { id: "t9", difficulty: "easy", category: "comp",
        prompt: { es: "¿ТАК o ТАКОЙ? «В горах было ___ красиво, что...» (tan bonito que).", en: "ТАК or ТАКОЙ? «В горах было ___ красиво, что...» (so beautiful that)." },
        answer: "так",
        trap: { es: "«красиво» es adverbio → ТАК (invariable). No «такой» (que va con adjetivo).", en: "«красиво» is adverb → ТАК." } },
      { id: "t10", difficulty: "easy", category: "comp",
        prompt: { es: "ТАКОЙ (adj.) + adjetivo: «Байкал казался ___ огромным» (tan enorme).", en: "ТАКОЙ (adjective) + adjective: «Байкал казался ___ огромным» (so enormous)." },
        answer: "таким",
        trap: { es: "«огромным» es adjetivo Т.masculino. (por «казаться») → ТАКОЙ Т.masculino.: «таким».", en: "«огромным» is adjective. instrumentalm. → «таким»." } },
      { id: "t11", difficulty: "easy", category: "connector",
        prompt: { es: "Conector consecuencia: «так красиво, ___ мы решили сфотографироваться» (tan... que).", en: "Consequence connector: «так красиво, ___ мы решили сфотографироваться» (so... that)." },
        answer: "что",
        trap: { es: "ЧТО = consecuencia (tan... que). «как» sería igualdad; «как будто» hipotética.", en: "ЧТО = consequence." } },
      { id: "t12", difficulty: "easy", category: "quant",
        prompt: { es: "Gobierno 1: «___ студент пришёл» (un estudiante vino, И.ед. + verbo sg.).", en: "Government 1: «___ студент пришёл» (one student came, nom.sg. + verb sg.)." },
        answer: "один",
        trap: { es: "1 rige И.ед. + verbo singular: «один студент пришёл».", en: "1 takes nominative singular + singular verb." } },

      // ═══════ 13‑24 · MEDIO (compuestos, approximadas, fechas, оборот, concordancia) ═══════
      { id: "t13", difficulty: "medium", category: "quant",
        prompt: { es: "200 dativo (ambas partes): «Дипломы выданы ___ студентам» (a doscientos estudiantes).", en: "200 dative (both parts): «Дипломы выданы ___ студентам» (to two hundred students)." },
        answer: "двумстам",
        trap: { es: "200: ambas partes en Д.: «двумстам» (Д. de «двести» = «двум» + «стам»).", en: "200: both parts in dative: «двумстам»." } },
      { id: "t14", difficulty: "medium", category: "quant",
        prompt: { es: "Compuesto genitivo: «вес чемодана равен ___ шести килограммам» (26 kg, Д.).", en: "Compound genitive: «вес чемодана равен ___ шести килограммам» (26 kg, dat.)." },
        answer: "двадцати",
        trap: { es: "Compuesto en Д.: TODAS las partes se declinan: «двадцати шести килограммам».", en: "Compound in dative: all parts decline." } },
      { id: "t15", difficulty: "medium", category: "quant",
        prompt: { es: "50-80 genitivo: «не хватило ___ пяти минут» (55 minutos, Р.).", en: "50-80 genitive: «не хватило ___ пяти минут» (55 minutes, gen.)." },
        answer: "пятидесяти",
        trap: { es: "50-80: ambas partes en Р.: «пятидесяти пяти» (Р. de «пятьдесят» = «пятидесяти»).", en: "50-80: both parts in genitive" } },
      { id: "t16", difficulty: "medium", category: "quant",
        prompt: { es: "Approximada «más de»: «Он прошёл ___ двух километров» (más de 2 km).", en: "Approximate «more than»: «Он прошёл ___ двух километров» (more than 2 km)." },
        answer: "более",
        trap: { es: "«более/больше + Р.(2)» = más de: «более двух километров».", en: "«более + genitive» = more than." } },
      { id: "t17", difficulty: "medium", category: "quant",
        prompt: { es: "Approximada «alrededor de»: «около ___ человек» (alrededor de mil personas).", en: "Approximate «about»: «около ___ человек» (about a thousand people)." },
        answer: "тысячи",
        trap: { es: "«около + Р.(2)» = alrededor de: «около тысячи» (Р. de «тысяча» = «тысячи»).", en: "«около + genitive»: «тысячи»." } },
      { id: "t18", difficulty: "medium", category: "ord",
        prompt: { es: "Año en preposicional: «В 1961 году» = «в тысяча девятьсот шестьдесят ___ году».", en: "Year in prepositional: «В 1961 году» = «в тысяча девятьсот шестьдесят ___ году»." },
        answer: "первом",
        trap: { es: "Solo la última parte «первом» se declina (П.); los cardinales (тысяча, девятьсот, шестьдесят) quedan en nominativo.", en: "Only last part «первом» declines." } },
      { id: "t19", difficulty: "medium", category: "ord",
        prompt: { es: "Siglo П.: «в ___ веке произошли изменения» (en el siglo XX).", en: "Century prep: «в ___ веке произошли изменения» (in the 20th century)." },
        answer: "двадцатом",
        trap: { es: "«двадцать → двадцатый» (ordinal). П.: «в двадцатом веке».", en: "«двадцатый». Prep. «двадцатом»." } },
      { id: "t20", difficulty: "medium", category: "gerund",
        prompt: { es: "СВ refl. деепр.: «___ домой, он позвонил матери» (habiendo vuelto, вернуться).", en: "Perfective refl. gerund: «___ домой, он позвонил матери» (having returned, вернуться)." },
        answer: "вернувшись",
        trap: { es: "СВ refl.: «вернулся → вернувшись» (-вшись, -ся → -сь). Anterior.", en: "Perfective refl.: «вернувшись»." } },
      { id: "t21", difficulty: "medium", category: "gerund",
        prompt: { es: "НСВ refl. деепр.: «___ за границей, он не забывал язык» (estando, находиться).", en: "Imperfective refl. gerund: «___ за границей, он не забывал язык» (being, находиться)." },
        answer: "находясь",
        trap: { es: "НСВ refl.: «находятся → находясь» (-ясь). Simultáneo.", en: "Imperfective refl.: «находясь»." } },
      { id: "t22", difficulty: "medium", category: "comp",
        prompt: { es: "Conector hipotético: «таким огромным, ___ перед нами было море» (tan... como si).", en: "Hypothetical connector: «таким огромным, ___ перед нами было море» (so... as if)." },
        answer: "как будто",
        trap: { es: "КАК БУДТО = hipotética + pasado. «как» = igualdad; «что» = consecuencia.", en: "КАК БУДТО = hypothetical + past." } },
      { id: "t23", difficulty: "medium", category: "subord",
        prompt: { es: "Оборот función concesiva: «находясь за границей, не забывал = ___ он находился...» (aunque).", en: "Phrase concessive function: «находясь за границей, не забывал = ___ он находился...» (although)." },
        answer: "хотя",
        trap: { es: "Concesiva → «хотя». «когда» sería temporal; «если» condicional.", en: "Concessive → «хотя»." } },
      { id: "t24", difficulty: "medium", category: "comp",
        prompt: { es: "¿ТАК o ТАКОЙ? «вода была ___ холодной, что...» (tan fría).", en: "ТАК or ТАКОЙ? «вода была ___ холодной, что...» (so cold)." },
        answer: "такой",
        trap: { es: "«холодной» es adjetivo. femenino. Т. → ТАКОЙ Т.femenino.: «такой». No «так» (adv.).", en: "«холодной» adjective. instrumentalf. → «такой»." } },

      // ═══════ 25‑35 · DIFÍCIL (compuestos caso, excepciones, sujeto común, síntesis) ═══════
      { id: "t25", difficulty: "hard", category: "ord",
        prompt: { es: "Compuesto Т.: «познакомился с ___ учеником» (con el 21.º alumno).", en: "Compound inst: «познакомился с ___ учеником» (with the 21st student)." },
        answer: "двадцать первым",
        trap: { es: "Т. de ordinal compuesto: solo la última parte «первым» se declina; «двадцать» queda en nominativo.", en: "Only last part «первым» declines." } },
      { id: "t26", difficulty: "hard", category: "gerund",
        prompt: { es: "СВ excepción con -а/-я: «___ домой, туристы побывали в Москве» (habiendo llegado, прийти).", en: "Perfective exception with -а/-я: «___ домой, туристы побывали в Москве» (having come, прийти)." },
        answer: "придя",
        trap: { es: "«прийти → пришёл → придя» (excepción, pasado sin -л → -а/-я). Regular sería -в.", en: "«прийти → придя» (exception)." } },
      { id: "t27", difficulty: "hard", category: "quant",
        prompt: { es: "50-80 instrumental: «уедет ___ минутами позже» (con 50 minutos, Т.).", en: "50-80 instrumental: «уедет ___ минутами позже» (with 50 minutes, inst.)." },
        answer: "пятьюдесятью",
        trap: { es: "50-80 Т.: ambas partes: «пятьюдесятью» (Т. de «пятьдесят» = «пятью» + «десятью»).", en: "50-80 instrumental: both parts «пятьюдесятью»." } },
      { id: "t28", difficulty: "hard", category: "quant",
        prompt: { es: "200 instrumental: «смешать с ___ граммами воды» (con doscientos gramos, Т.).", en: "200 instrumental: «смешать с ___ граммами воды» (with two hundred grams, inst.)." },
        answer: "двумястами",
        trap: { es: "200 Т.: ambas partes: «двумястами» (Т. de «двести» = «двумя» + «стами»).", en: "200 instrumental: both parts «двумястами»." } },
      { id: "t29", difficulty: "hard", category: "gerund",
        prompt: { es: "Regla sujeto común: «выходя из вагона, не забывайте вещи» — ¿el sujeto de «выходя» y «не забывайте» es el mismo? →", en: "Common subject rule: «выходя из вагона, не забывайте вещи» — is the subject of «выходя» and «не забывайте» the same? →" },
        answer: "да, тот же (пассажиры)",
        trap: { es: "Sí: el sujeto de ambos es el mismo (los pasajeros, implícito en imperativo). El оборот es correcto.", en: "Yes: same subject (passengers). Correct." },
      accept: ["да", "sí", "yes"]
      },
      { id: "t30", difficulty: "hard", category: "gerund",
        prompt: { es: "Error de sujeto: «подъезжая к станции, у меня слетела шляпа» — ¿correcto o incorrecto? →", en: "Subject error: «подъезжая к станции, у меня слетела шляпа» — correct or incorrect? →" },
        answer: "неправильно (разные субъекты)",
        trap: { es: "Sujeto de «подъезжая» = «yo»; de «слетела» = «шляпа» — distintos → incorrecto. Corrección: «когда я подъезжал, у меня слетела шляпа».", en: "Incorrect: different subjects. Fix: «когда я подъезжал...»." },
      accept: ["неправильно", "incorrecto", "incorrect"]
      },
      { id: "t31", difficulty: "hard", category: "ord",
        prompt: { es: "Fecha completa (escrito): «12 апреля 1961 года» = «___ апреля тысяча девятьсот шестьдесят первого года».", en: "Full date (written): «12 апреля 1961 года» = «___ апреля тысяча девятьсот шестьдесят первого года»." },
        answer: "двенадцатое",
        trap: { es: "Día en В. (escrito): «двенадцатое апреля» (В.neutro. del cardinal). El año es ordinal Р.: «первого года».", en: "Day in accusative (written): «двенадцатое»." } },
      { id: "t32", difficulty: "hard", category: "comp",
        prompt: { es: "ТАКОЙ Т.m. por «казаться»: «Байкал казался ___ огромным, как будто...» (tan enorme, Т.m.).", en: "ТАКОЙ inst.m. with «казаться»: «Байкал казался ___ огромным, как будто...» (so huge, inst.m.)." },
        answer: "таким",
        trap: { es: "«казаться» rige Т. del predicado: «таким огромным» (Т.masculino. de ТАКОЙ + Т.masculino. de огромный).", en: "«казаться» governs instrumental: «таким огромным»." } },
      { id: "t33", difficulty: "hard", category: "gerund",
        prompt: { es: "НСВ -овать → -уя: «___ портрет, художник смотрел на неё» (dibujando, рисовать).", en: "Imperfective -овать → -уя: «___ портрет, художник смотрел на неё» (painting, рисовать)." },
        answer: "рисуя",
        trap: { es: "«рисовать → рисуют → рисуя» (verbos en -овать forman en -уя).", en: "«рисовать → рисуя» (-овать → -уя)." } },
      { id: "t34", difficulty: "hard", category: "gerund",
        prompt: { es: "Verbo sin деепричастие: ¿qué forma de «бежать» se usa como деепричастие? →", en: "Verb without gerund: what gerund form of «бежать»?" },
        answer: "не образуется",
        trap: { es: "«бежать» NO forma деепричастие. Se usa una subordinada: «когда бежал, упал» o «бежал и упал».", en: "«бежать» has NO gerund. Use a subordinate." } },
      { id: "t35", difficulty: "hard", category: "comp",
        prompt: { es: "Síntesis мер/степень: «солнце светило ___ сильно, ___ бывает только летом, и было ___ красиво, ___ мы остались» (tan/como/tan/que).", en: "Synthesis measure/degree: «солнце светило ___ сильно, ___ бывает только летом, и было ___ красиво, ___ мы остались» (so/as/so/that)." },
        answer: "так, как, так, что",
        trap: { es: "«так + adv + как» (igualdad) + «так + adv + что» (consecuencia): «так сильно, как... так красиво, что...».", en: "«так + adv + как» + «так + adv + что»." } },
    ],
  },
};
