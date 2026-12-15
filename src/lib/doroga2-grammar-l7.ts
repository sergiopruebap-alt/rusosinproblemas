import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 7 (Дорога в Россию 2, базовый B1)
//  PDF: «Дорога в Россию 2» (базовый уровень), Урок 7 (págs. 226–256).
//  Речевые образцы (verbatim del libro):
//    «Тест базового уровня (TRKI-B1).»
//  Грамматический материал: Урок 7 NO introduce gramática nueva. Es el
//  ТЕСТ БАЗОВЫЙ УРОВЕНЬ — el examen de certificación TRKI-B1 (ТРКИ-B1) que
//  evalúa integralmente todo el Libro 2. Se compone de CINCO субтесты:
//    Субтест 1 · Лексика. Грамматика (multiple choice А/Б/В/Г/Д, 100 items).
//    Субтест 2 · Аудирование (audición + matriz, 30 items).
//    Субтест 3 · Чтение (lectura, 4 partes, 40 items, 50 min, con diccionario).
//    Субтест 4 · Письмо (redacción, no menos de 20 oraciones).
//    Субтест 5 · Говорение (expresión oral, 4 tareas).
//  La tabla final del libro (стр. 254-256) resume el Грамматический материал
//  de cada урок, confirmando que el sistema del Libro 2 es:
//    Урок 1 — предложный падеж (6) + свой + который П.;
//    Урок 2 — винительный падеж (4) + свой + глаголы движения + косвенная речь + который В.;
//    Урок 3 — родительный падеж (2, 6 valores) + свой + который Р. + чтобы;
//    Урок 4 — дательный падеж (3, 6 valores) + глаголы движения приставки + свой + который Д. + косвенная (продолж.);
//    Урок 5 — творительный падеж (5, 7 valores) + который Т. + косвенная (продолж.);
//    Урок 6 — declinación PLURAL (6 casos) + обобщённо-личное + который pl + если + хотя.
//  Este módulo CONSOLIDA todo ese sistema en un repaso integral: los SEIS
//  casos del singular y del plural vistos como UN paradigma, свой y который
//  en los seis casos, los verbos de movimiento con sus aspectos, las
//  oraciones complejas (который/косвенная/если/хотя/чтобы), el mapa
//  preposicional y la estrategia para el ТРКИ-B1.
//  El hispanohablante llega aquí con TODO el aparato gramatical del ruso
//  básico montado: declinación completa (sg+pl), aspecto verbal, posesivos
//  reflexivos, relativos, subordinadas. El reto final es INTEGRARLO en
//  producción libre — redactar 20 frases cohesionadas, hablar 4 tareas,
//  elegir la forma correcta entre 100 ítems — sin tropezar con las trampas
//  acumuladas (acusativo animado, ser+Т. en pasado, с+Т. vs Т. instrumento,
//  бы+pasado en ambas cláusulas, свой obligatorio en 3.ª).
// ============================================================

export const B2L7_MODULE: DorogaModule = {
  id: "b2-l7",
  book: 2,
  lesson: 7,
  fase: "I",
  urokTitleRu: "Тест базового уровня (TRKI-B1).",
  urokTitleEs: "Examen de nivel básico (TRKI-B1).",
  skill: {
    es: "Consolidar INTEGRALMENTE el sistema gramatical del Libro 2 (Уроки 1-6) para el examen ТРКИ-B1. Los SEIS casos del singular Y plural como un paradigma unificado: И.(1) -ø/-ы, Р.(2) -а/-ов, Д.(3) -у/-ам, В.(4) anim=Р./inanim=И., Т.(5) -ом/-ами, П.(6) -е/-ах; con pronombres (я→меня/мне/меня/мной/мне), adjetivos (m -ый/-ого/-ому/-ым/-ом, f -ая/-ой/-ой/-ой/-ой, pl -ые/-ых/-ым/-ыми/-ых) y свой en los seis casos.\nсвой (reflexivo, obligatorio en 3.ª) + который (relativo, declinado por FUNCIÓN) en los seis casos sg+pl. Verbos de movimiento (идти/ехать НСВ + ходить/ездить multidireccionales + приставки СВ при-/у-/вы-/по-) + aspecto НСВ/СВ (proceso vs resultado) + обобщённо-личное (3.ª pl. impersonal = «se»).\nOraciones complejas: который (todos los casos), косвенная речь (что/ли/повелительное con cambio deíctico), condicional «если…, то…» (real futuro / irreal бы+pasado en ambas), concesivo «хотя…» (indicativo), final «чтобы…» (subjuntivo pasado). Mapa preposicional: в/на (В./П.), к/по (Д.), с/от/из/для/без (Р.), под/над/перед/за/между/рядом с/с (Т.), о/об (П.), перед/после (Т./Р.).\nEstrategia ТРКИ-B1: 5 субтестов (Лексика/Грамматика 100 ítems, Аудирование 30, Чтение 40, Письмо ≥20 oraciones, Говорение 4 tareas).",
    en: "Consolidate the entire Book 2 grammar system (Lessons 1-6) for the TRKI-B1 exam. The SIX cases of singular AND plural as a unified paradigm. свой + который in all six cases. Motion verbs + aspect НСВ/СВ + generalized-personal. Complex sentences: который, reported speech, если (real/irreal), хотя, чтобы. Prepositional map. TRKI-B1 strategy: 5 subtests.",
  },
  requires: ["b2-l1", "b2-l2", "b2-l3", "b2-l4", "b2-l5", "b2-l6"], // todo el Libro 2.

  // ---------- 1. SUB-TARJETAS DE REPASO INTEGRAL ----------
  subCards: [
    // ---- 7.1 Los SEIS casos del singular Y plural: paradigma maestro ----
    {
      id: "b2l7-review-cases-paradigm",
      title: {
        es: "Repaso · los SEIS casos (singular + plural) como paradigma unificado",
        en: "Review · the SIX cases (singular + plural) as a unified paradigm",
      },
      ruleStructured: {
        lead: {
          es: "El ruso declina sustantivos, adjetivos y pronombres en SEIS casos, tanto en singular como en plural. И.(1) sujeto; Р.(2) posesión/negación/cantidad; Д.(3) destinatario/dirección; В.(4) objeto directo (anim=Р., inanim=И.); Т.(5) instrumento/compañía/posición; П.(6) tema/lugar. Terminaciones sg: m -ø/-а/-у/-ø/-ом/-е, f -а/-ы/-е/-у/-ой/-е, n -о/-а/-у/-о/-ом/-е. Pl: -ы/-ов/-ам/-ы/-ами/-ах. El paradigma maestro consolida Уроки 1-6.",
          en: "Russian declines nouns, adjectives, and pronouns in SIX cases, singular and plural. Nom subject; Gen possession/negation/quantity; Dat recipient/direction; Acc direct object (animate=Gen, inanimate=Nom); Instr instrument/company/position; Prep theme/location.",
        },
        points: [
          { tag: { es: "И. (1)", en: "Nom (1)" }, text: { es: "sujeto/predicado presente. sg: город, улица, окно; pl: города, улицы, окна. кто? что?", en: "subject. sg: город; pl: города." } },
          { tag: { es: "Р. (2)", en: "Gen (2)" }, text: { es: "posesión «нет/из/от/для/до» + cantidad. sg: города, улицы, окна; pl: городов, улиц, окон. кого? чего?", en: "possession + quantity. sg: города; pl: городов." } },
          { tag: { es: "Д. (3)", en: "Dat (3)" }, text: { es: "destinatario «к» + dirección «по» + necesidad «надо». sg: городу, улице, окну; pl: городам, улицам, окнам. кому? чему?", en: "recipient «к» + direction «по». sg: городу; pl: городам." } },
          { tag: { es: "В. (4)", en: "Acc (4)" }, text: { es: "objeto directo + dirección «в/на». anim=Р. (друга, друзей); inanim=И. (город, города). кого? что?", en: "direct object + direction. animate=Gen; inanimate=Nom." } },
          { tag: { es: "Т. (5)", en: "Instr (5)" }, text: { es: "instrumento «чем?» + compañía «с кем?» + lugar «под/над/перед/за/между». sg: городом, улицей; pl: городами, улицами.", en: "instrument + company «с» + place. sg: городом; pl: городами." } },
          { tag: { es: "П. (6)", en: "Prep (6)" }, text: { es: "tema «о/об» + lugar estancia «в/на». sg: городе, улице, окне; pl: городах, улицах, окнах. о ком? о чём?", en: "theme «о» + location «в/на». sg: городе; pl: городах." } },
          { tag: { es: "pron sg", en: "pron sg" }, text: { es: "я→меня/мне/меня/мной/мне; он→его/ему/его/им/нём; она→её/ей/её/ей/ней.", en: "я→меня/мне/меня/мной/мне." } },
          { tag: { es: "pron pl", en: "pron pl" }, text: { es: "мы→нас/нам/нас/нами/нас; они→их/им/их/ими/них.", en: "мы→нас/нам/нас/нами/нас; они→их/им/них." } },
        ],
      },
      rule: {
        es: "El repaso maestro consolida los SEIS casos del ruso en singular y plural, cubiertos a lo largo de los Уроки 1-6 del Libro 2. Cada caso responde a una pregunta funcional y tiene terminaciones propias para sustantivo, adjetivo y pronombre, distintas en singular y plural. NOMINATIVO (1, И.): sujeto de la oración o predicado en presente («Мой друг — врач»); pregunta «кто? что?» (¿quién? ¿qué?); sg m -ø (город), f -а (улица), n -о (окно); pl -ы/-и/-а/-я (города, улицы, окна). GENITIVO (2, Р.): posesión («книга друга»), negación de existencia («нет времени»), origen/partida («из/от/до»), destinatario «для», cantidad con numerales («5 городов»); pregunta «кого? чего?»; sg m -а/-я (города), f -ы/-и (улицы), n -а (окна); pl m -ов/-ей (городов), f -ø/-ей (улиц), n -ей/-ий (окон). DATIVO (3, Д.): destinatario («к другу»), dirección de movimiento («к метро»), lugar de movimiento extendido («по улице»), expresión de necesidad («мне надо»), estado/edad («мне 20 лет»); pregunta «кому? чему?»; sg m -у/-ю (городу), f -е (улице), n -у (окну); pl -ам/-ям (городам, улицам). ACUSATIVO (4, В.): objeto directo («вижу город/друга») y dirección de movimiento («в/на + В.»); pregunta «кого? что?»; animado = Р. (друга, друзей), inanimado = И. (город, города). ТВОРИТЕЛЬНЫЙ (5, Т.): instrumento («писал пером»), compañía («с другом»), profesión/caracterización con ser pasado/futuro («был врачом»), posición relativa («под/над/перед/за/между + Т.»), tiempo «перед + Т.» (antes); pregunta «кем? чем?»; sg m -ом/-ем (городом), f -ой/-ей (улицей); pl -ами/-ями (городами, улицами). ПРЕДЛОЖНЫЙ (6, П.): tema («о друге») y lugar de estancia («в/на городе»); pregunta «о ком? о чём? где?»; sg -е (городе, улице, окне); pl -ах/-ях (городах, улицах). Los pronombres personales: singular «я→меня/мне/меня/мной/мне», «ты→тебя/тебе/тебя/тобой/тебе», «он→его/ему/его/им/нём», «она→её/ей/её/ей/ней», «оно→его/ему/его/им/нём»; plural «мы→нас/нам/нас/нами/нас», «вы→вас/вам/вас/вами/вас», «они→их/им/их/ими/них». La trampa acumulada del hispanohablante: mezclar las terminaciones entre casos («городом» Т. vs «городу» Д. vs «городе» П.), usar el nominativo tras preposición («в город» В. bien pero «о город» П. mal → «о городе»), y olvidar que el acusativo animado copia al genitivo en ambos números («вижу друга/друзей», no «вижу друг/друзья»).",
        en: "The master review consolidates the SIX Russian cases in singular and plural. Nom: subject, predicate in present; Gen: possession, negation, origin, quantity; Dat: recipient, direction, necessity, age; Acc: direct object, direction (animate=Gen, inanimate=Nom); Instr: instrument, company, profession, position, time; Prep: theme, location. Personal pronouns decline across all six. The trap: mixing endings between cases, nominative after a preposition, forgetting the animate accusative copies the genitive.",
      },
      why: {
        es: "El español no declina: «el amigo, del amigo, al amigo, veo al amigo, con el amigo, sobre el amigo» — el sustantivo «amigo» no cambia, solo la preposición y el artículo. El ruso codifica TODAS esas funciones en la TERMINACIÓN del sustantivo, y el adjetivo y el pronombre se pegan y se declinan con él. Tras Уроки 1-6 el estudiante tiene las seis terminaciones del singular (Уроки 1-5) Y del plural (Урок 6) montadas en memoria.\n\nLo inevitable al llegar al ТРКИ-B1 es la INTEGRACIÓN. Ya no se trata de aprender una terminación nueva, sino de ELEGIR la correcta entre 12 paradigmas (6 casos × 2 números) en producción libre. El examen Субтест 1 (Лексика/Грамматика) presenta 100 frases con un hueco y 4-5 opciones: la trampa es que las opciones difieren en un solo rasgo — «городом/городу/городе/города» — y el estudiante debe reconocer instantáneamente qué caso exige la preposición o el verbo. El mapa mental consolidado es: preposición → caso → terminación. «к» → Д. → -у; «с» → Т. → -ом; «о» → П. → -е; «в/на» → В. (dirección, -ø) o П. (estancia, -е); «от/из/для» → Р. → -а. Y la animacidad decide el acusativo: «вижу город» (inanim, И.) vs «вижу друга» (anim, Р.). Este paradigma maestro es el armazón sobre el que se construye toda la producción del ТРКИ-B1: redactar 20 frases correctas, leer 40 textos, elegir 100 formas.",
        en: "Spanish does not decline. Russian encodes ALL those functions in the noun ENDING, and the adjective and pronoun attach and decline with it. After Lessons 1-6 the student has the six singular and plural endings in memory.\n\nWhat is inevitable at the TRKI-B1 is INTEGRATION. It is no longer about learning a new ending, but CHOOSING the correct one among 12 paradigms in free production. The consolidated mental map is: preposition → case → ending.",
      },
      table: {
        caption: {
          es: "Paradigma maestro · 6 casos × singular/plural: город (m), улица (f), окно (n)",
          en: "Master paradigm · 6 cases × singular/plural",
        },
        headers: [
          { es: "caso", en: "case" },
          { es: "pregunta", en: "question" },
          { es: "sg (m/f/n)", en: "sg (m/f/n)" },
          { es: "pl", en: "pl" },
        ],
        rows: [
          { label: { es: "И. (1)", en: "Nom (1)" }, cells: ["кто? что?", "город/улица/окно", "города/улицы/окна"] },
          { label: { es: "Р. (2)", en: "Gen (2)" }, cells: ["кого? чего?", "города/улицы/окна", "городов/улиц/окон"] },
          { label: { es: "Д. (3)", en: "Dat (3)" }, cells: ["кому? чему?", "городу/улице/окну", "городам/улицам/окнам"] },
          { label: { es: "В. (4)", en: "Acc (4)" }, cells: ["кого? что?", "город/улицу/окно (inanim); друга (anim=Р.)", "города/улицы/окна; друзей (anim=Р.)"] },
          { label: { es: "Т. (5)", en: "Instr (5)" }, cells: ["кем? чем?", "городом/улицей/окном", "городами/улицами/окнами"] },
          { label: { es: "П. (6)", en: "Prep (6)" }, cells: ["о ком? где?", "городе/улице/окне", "городах/улицах/окнах"] },
        ],
      },
      examples: [
        { ru: "Мой друг живёт в этом старинном городе.", es: "Mi amigo vive en esta antigua ciudad.", en: "My friend lives in this old city." },
        { ru: "Я получил письмо от своей школьной подруги.", es: "Recibí una carta de mi amiga del colegio.", en: "I received a letter from my school friend." },
        { ru: "Туристы любят гулять по Тверской улице.", es: "A los turistas les gusta pasear por la calle Tverskaya.", en: "Tourists like to walk along Tverskaya street." },
        { ru: "Я подарил фотоаппарат своему старшему брату.", es: "Le regalé una cámara a mi hermano mayor.", en: "I gave a camera to my older brother." },
        { ru: "Антон танцевал с самой красивой девушкой.", es: "Antón bailó con la chica más guapa.", en: "Anton danced with the most beautiful girl." },
        { ru: "Я люблю читать об улицах, площадях и памятниках Москвы.", es: "Me gusta leer sobre las calles, plazas y monumentos de Moscú.", en: "I like to read about the streets, squares and monuments of Moscow." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «amigo».", en: "Complete with 'friend'." },
          ru: "письмо от ___",
          options: ["друга", "друг", "другу", "друге"],
          answer: "друга",
          explanation: { es: "от → Р. sg m: «друга» (-а).", en: "от → gen. sg m: «друга»." },
          trap: { es: "Trampa: «друге» (П.); от → Р. -а.", en: "Trap: «друге» (prep.); от → gen." },
        },
        {
          prompt: { es: "Completa con «calle».", en: "Complete with 'street'." },
          ru: "гулять по ___",
          options: ["улице", "улица", "улицу", "улицей"],
          answer: "улице",
          explanation: { es: "по → Д. sg f: «улице» (-е).", en: "по → dat. sg f: «улице»." },
          trap: { es: "Trampa: «улицу» (В.); по → Д. -е.", en: "Trap: «улицу» (acc.); по → dat." },
        },
        {
          prompt: { es: "Completa con «ciudades».", en: "Complete with 'cities'." },
          ru: "читать об ___",
          options: ["городах", "города", "городам", "городов"],
          answer: "городах",
          explanation: { es: "П. pl: «городах» (-ах); об + П.", en: "Prep pl: «городах»; об + prep." },
          trap: { es: "Trampa: «города» (И. pl); П. pl -ах.", en: "Trap: «города» (nom.); prep. pl -ах." },
        },
      ],
    },

    // ---- 7.2 свой + который en los 6 casos (sg + pl) ----
    {
      id: "b2l7-review-svoj-kotoryj",
      title: {
        es: "Repaso · свой (reflexivo, 6 casos) + который (relativo, por función)",
        en: "Review · свой (reflexive, 6 cases) + который (relative, by function)",
      },
      ruleStructured: {
        lead: {
          es: "Dos pronombres-clave del Libro 2. СВОЙ (reflexivo): se declina con el sujeto de la frase y es OBLIGATORIO en 3.ª persona (он любит СВОЮ девушку, no «его девушку» que sería de otra persona). Se declina en los 6 casos sg+pl: свой/своего/своему/свой(своего)/своим/своём (m), своя/своей/своей/свою/своей/своей (f), свои/своих/своим/свои(своих)/своими/своих (pl). КОТОРЫЙ (relativo): toma género/número del ANTECEDENTE, pero el CASO lo decide su FUNCIÓN en la subordinada. «друг, который пришёл» (И.), «друга, которого знаю» (В.=Р. anim), «другу, которому пишу» (Д.), «другом, с которым говорил» (Т.), «друге, о котором думаю» (П.).",
          en: "Two key pronouns. СВОЙ (reflexive): obligatory in 3rd person, declines with the subject. КОТОРЫЙ (relative): takes gender/number from the antecedent, case by FUNCTION.",
        },
        points: [
          { tag: { es: "свой → функция", en: "свой → function" }, text: { es: "reflexivo: remite al SUJETO de la frase. Obligatorio en 3.ª: «он читает свою книгу» (no «его»).", en: "reflexive: refers to the SUBJECT. Obligatory in 3rd." } },
          { tag: { es: "свой m sg", en: "свой m sg" }, text: { es: "свой/своего/своему/свой/своим/своём (И./Р./Д./В./Т./П.).", en: "свой/своего/своему/свой/своим/своём." } },
          { tag: { es: "свой f sg", en: "свой f sg" }, text: { es: "своя/своей/своей/свою/своей/своей.", en: "своя/своей/своей/свою/своей/своей." } },
          { tag: { es: "свой pl", en: "свой pl" }, text: { es: "свои/своих/своим/свои(своих)/своими/своих.", en: "свои/своих/своим/свои(своих)/своими/своих." } },
          { tag: { es: "который → antecedente", en: "который → antecedent" }, text: { es: "género/número del antecedente; CASO por FUNCIÓN en la subordinada.", en: "gender/number from antecedent; case by FUNCTION." } },
          { tag: { es: "который m sg", en: "который m sg" }, text: { es: "который/которого/которому/который(которого)/которым/котором.", en: "который/которого/которому/которым/котором." } },
          { tag: { es: "который pl", en: "который pl" }, text: { es: "которые/которых/которым/которые(которых)/которыми/которых.", en: "которые/которых/которым/которыми/которых." } },
          { tag: { es: "preposición + который", en: "preposition + который" }, text: { es: "от/из/для + которого(Р.); к/по + которому(Д.); с/перед + которым(Т.); о + котором(П.).", en: "от + которого(gen.); к + которому(dat.); с + которым(instr.); о + котором(prep.)." } },
        ],
      },
      rule: {
        es: "Dos pronombres centrales del Libro 2, consolidados aquí. СВОЙ (posesivo reflexivo): se diferencia de мой/твой/наш/ваш en que «свой» remite siempre al SUJETO de la oración, sea este de la persona que sea. Por eso es OBLIGATORIO en 3.ª persona: «Антон любит свою девушку» (Antón quiere a SU chica — suya, de Antón); si dijéramos «Антон любит его девушку» significaría que quiere a la chica de OTRA persona (de él, de otro hombre). En 1.ª y 2.ª persona «свой» y «мой/твой» son intercambiables («я читаю свою книгу» = «я читаю мою книгу»), pero en 3.ª «свой» es obligatorio. Se declina en los seis casos: masculino sg свой/своего/своему/свой(anim своего)/своим/своём; femenino sg своя/своей/своей/свою/своей/своей; neutro sg своё/своего/своему/своё/своим/своём; plural свои/своих/своим/свои(anim своих)/своими/своих. КОТОРЫЙ (pronombre relativo): introduce una subordinada que retoma un antecedente. Toma el GÉNERO y NÚMERO del antecedente (la palabra a la que se refiere), pero el CASO lo decide su FUNCIÓN dentro de la subordinada — no la del antecedente. Así, «друг, который пришёл» (el amigo QUE vino — m sg, sujeto de la subordinada → И. «который»); «друг, которого я знаю» (el amigo A QUIEN conozco — m sg, objeto directo animado → В.=Р. «которого»); «друг, которому я пишу» (el amigo A QUIEN escribo → Д. «которому»); «друг, с которым я говорил» (el amigo CON QUIEN hablé → Т. «которым»); «друг, о котором я думаю» (el amigo SOBRE QUIEN pienso → П. «котором»). Las formas pl: которые/которых/которым/которые(anim которых)/которыми/которых. Cuando una preposición rige un caso, este se aplica a «который»: «от которого» (от+Р.), «к которому» (к+Д.), «с которым» (с+Т.), «о котором» (о+П.). La trampa acumulada: (1) usar «его/её/их» en 3.ª persona posesiva cuando corresponde «свой» («он читает его книгу» → «свою книгу»); (2) dejar «который» en nominativo sin declinar según su función («друг, от который» → «от которого»); (3) confundir las terminaciones de свой y который entre casos.",
        en: "Two central pronouns. СВОЙ (reflexive possessive): refers to the SUBJECT, obligatory in the 3rd person («он любит свою девушку», not «его»). Declines in all six cases sg+pl. КОТОРЫЙ (relative): takes gender/number from the antecedent, case by FUNCTION in the subordinate. Forms: m sg который/которого/которому/который(anim которого)/которым/котором; pl которые/которых/которым/которые(anim которых)/которыми/которых. Prepositions apply their case to который. The trap: (1) «его» instead of «свой» in 3rd person; (2) undeclined который; (3) confusing endings.",
      },
      why: {
        es: "El español usa «su» para la 3.ª persona posesiva sin distinguir si se refiere al sujeto o a otra persona: «Antón quiere a su novia» — «su» puede ser de Antón o de otro, el contexto lo decide. El ruso elimina la ambigüedad: «свой» marca posesión del SUJETO (de Antón), «его/её/их» marca posesión de OTRA persona. Es una distinción que el español resuelve con el contexto y el ruso con la gramática.\n\nLo inevitable es la declinación completa de ambos pronombres. «свой» se comporta como un adjetivo posesivo (como мой/твой) y se declina con el sustantivo en los seis casos: «Антон подарил своей бабушке» (Д. f), «Маша читает о своём друге» (П. m), «они любят своих детей» (В. anim pl=Р.). Y «который» es un camaleón con dos amos: el antecedente le dicta género/número, la subordinada le dicta caso. «дом, в котором я живу»: antecedente «дом» (m sg), pero en la subordinada который hace de «где?» (¿dónde?, con «в» → П.6), así que va en «в котором» (П. m sg). La utilidad del relativo es COMPRIMIR dos frases en una, y el Урок 7 (ТРКИ-B1) lo examina constantemente: «Это город, в котором я родился» (donde nací), «человек, с которым я познакомился» (con quien me conocí), «книга, которую я хочу купить» (que quiero comprar). Cada preposición arrastra a «который» a su caso, igual que a un sustantivo. La integración de свой + который en los seis casos es uno de los pilares del examen: el Субтест 1 pregunta sistemáticamente la forma correcta de estos dos pronombres en contextos que mezclan casos, géneros y números.",
        en: "Spanish uses 'su' for the 3rd person possessive without distinguishing whether it refers to the subject or another person. Russian eliminates the ambiguity: «свой» marks possession by the SUBJECT, «его/её/их» possession by ANOTHER person.\n\nWhat is inevitable is the full declension of both pronouns. «свой» behaves like a possessive adjective. And «который» is a chameleon with two masters. The integration of свой + который in the six cases is one of the pillars of the exam.",
      },
      table: {
        caption: {
          es: "свой (6 casos sg+pl) + который (m sg + pl, por función)",
          en: "свой (6 cases sg+pl) + который (by function)",
        },
        headers: [
          { es: "caso", en: "case" },
          { es: "свой m sg", en: "свой m sg" },
          { es: "свой pl", en: "свой pl" },
          { es: "который m/pl", en: "который m/pl" },
        ],
        rows: [
          { label: { es: "И. (1)", en: "Nom (1)" }, cells: ["свой", "свои", "который / которые"] },
          { label: { es: "Р. (2)", en: "Gen (2)" }, cells: ["своего", "своих", "которого / которых"] },
          { label: { es: "Д. (3)", en: "Dat (3)" }, cells: ["своему", "своим", "которому / которым"] },
          { label: { es: "В. (4)", en: "Acc (4)" }, cells: ["свой(anim своего)", "свои(anim своих)", "который(anim которого) / которые(anim которых)"] },
          { label: { es: "Т. (5)", en: "Instr (5)" }, cells: ["своим", "своими", "которым / которыми"] },
          { label: { es: "П. (6)", en: "Prep (6)" }, cells: ["своём", "своих", "котором / которых"] },
        ],
      },
      examples: [
        { ru: "Антон любит свою девушку, с которой он танцевал.", es: "Antón quiere a su chica, con la que bailó.", en: "Anton loves his girl, with whom he danced." },
        { ru: "Я получил письмо от своей школьной подруги.", es: "Recibí una carta de mi amiga del colegio.", en: "I received a letter from my school friend." },
        { ru: "Я встретил друга, которого давно не видел.", es: "Encontré a un amigo a quien hacía tiempo no veía.", en: "I met a friend whom I hadn't seen for a long time." },
        { ru: "Это книга, которую я хочу купить.", es: "Es un libro que quiero comprar.", en: "This is a book that I want to buy." },
        { ru: "Расскажи мне о друге, которому ты пишешь письмо.", es: "Háblame del amigo a quien le escribes una carta.", en: "Tell me about the friend to whom you are writing a letter." },
        { ru: "Они пригласили своих друзей, с которыми отдыхали на море.", es: "Invitaron a sus amigos, con los que descansaban en el mar.", en: "They invited their friends, with whom they vacationed at the sea." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el posesivo («su» propio).", en: "Complete with the possessive (one's own)." },
          ru: "любит ___ девушку.",
          options: ["свою", "свой", "своего", "своей"],
          answer: "свою",
          explanation: { es: "свой В. f sg: «свою» (-ю); concordancia con «девушку».", en: "свой acc. f sg: «свою»." },
          trap: { es: "Trampa: «свой» (m); f → свою.", en: "Trap: «свой» (m); f → свою." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "друг, с ___ говорил.",
          options: ["которым", "который", "которого", "которому"],
          answer: "которым",
          explanation: { es: "с → Т. m sg: «с которым» (-ым).", en: "с → instr. m sg: «с которым»." },
          trap: { es: "Trampa: «с который» (И.); с → Т. -ым.", en: "Trap: «с который» (nom.); с → instr." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "подруга, от ___ письмо.",
          options: ["которой", "которая", "которую", "которое"],
          answer: "которой",
          explanation: { es: "от → Р. f sg: «от которой» (-ой).", en: "от → gen. f sg: «от которой»." },
          trap: { es: "Trampa: «от которая» (И.); от → Р. f -ой.", en: "Trap: «от которая» (nom.); от → gen." },
        },
      ],
    },

    // ---- 7.3 Verbos de movimiento + aspecto НСВ/СВ + обобщённо-личное ----
    {
      id: "b2l7-review-movement-aspects",
      title: {
        es: "Repaso · verbos de movimiento + aspecto НСВ/СВ + обобщённо-личное",
        en: "Review · motion verbs + aspect НСВ/СВ + generalized-personal",
      },
      ruleStructured: {
        lead: {
          es: "Tres temas verbales del Libro 2 consolidados. VERBOS DE MOVIMIENTO: unidireccionales НСВ идти/ехать (ahora, en este momento) vs multidireccionales ходить/ездить (ida y vuelta, habitual); + приставки СВ при-/у-/вы-/по-/под- (прийти, уйти, войти, выйти, прилететь). ASPECTO НСВ/СВ: НСВ (несовершенный) = proceso/duración/hábito (читал, читаю, буду читать); СВ (совершенный) = resultado puntual (прочитал, прочитаю). ОБОБЩЁННО-ЛИЧНОЕ: 3.ª pers. pl. sin sujeto (= «se»): «строят метро, пишут в газетах, основали в 1755», SIN partícula -ся.",
          en: "Three verbal topics. MOTION VERBS: unidirectional НСВ идти/ехать vs multidirectional ходить/ездить + СВ prefixes. ASPECT: НСВ process/habit; СВ concrete result. GENERALIZED-PERSONAL: 3rd pl. without subject (= se), without -ся.",
        },
        points: [
          { tag: { es: "идти/ехать", en: "идти/ехать" }, text: { es: "НСВ unidireccional: acción en curso, una dirección. «Я иду в университет».", en: "НСВ unidirectional: in progress. «Я иду»." } },
          { tag: { es: "ходить/ездить", en: "ходить/ездить" }, text: { es: "НСВ multidireccional: ida y vuelta, hábito. «Я хожу в бассейн каждую неделю».", en: "НСВ multidirectional: round trip, habit." } },
          { tag: { es: "приставки СВ", en: "СВ prefixes" }, text: { es: "при-/у-/вы-/по-/под-: прийти, уйти, войти, выйти, прилететь. resultado puntual.", en: "при-/у-/вы-/по-/под-: concrete result." } },
          { tag: { es: "НСВ proceso", en: "НСВ process" }, text: { es: "читал/читаю/буду читать: duración, hábito, sin foco en el final.", en: "read/read/will read: duration, habit." } },
          { tag: { es: "СВ resultado", en: "СВ result" }, text: { es: "прочитал/прочитаю: acción completada, resultado concreto.", en: "have read/will have read: completed." } },
          { tag: { es: "обобщённо-личн.", en: "generalized-pers." }, text: { es: "«строят метро» (НСВ), «построили в 1755» (СВ past), «построят» (СВ fut). 3.ª pl. sin sujeto, sin -ся.", en: "«строят», «построили». 3rd pl. no subject, no -ся." } },
          { tag: { es: "уже / ещё не", en: "уже / ещё не" }, text: { es: "«уже прочитал» (СВ + ya), «ещё не читал» (СВ + todavía no).", en: "«уже прочитал» (СВ + already)." } },
        ],
      },
      rule: {
        es: "El repaso verbal consolida tres temas del Libro 2. PRIMERO, los VERBOS DE MOVIMIENTO. El ruso distingue DOS pares НСВ: «идти» (ir a pie, en este momento, una dirección) vs «ходить» (ir a pie, ida y vuelta o habitual); «ехать» (ir en transporte, en este momento) vs «ездить» (ir en transporte, ida y vuelta o habitual). «Я иду в университет» (voy ahora, a pie); «Я хожу в бассейн каждую неделю» (voy cada semana, ida y vuelta); «В каникулы Джон поедет к своему другу» (irá en transporte, puntual futuro СВ «поедет»); «Мы ездили в Петербург» (fuimos en transporte, ida y vuelta). Las приставки (prefijos) convierten estos verbos en perfectivos (СВ) y matizan la dirección: «прийти» (llegar a pie), «приехать» (llegar en transporte), «уйти» (irse), «войти» (entrar), «выйти» (salir), «прилететь» (llegar volando), «поехать» (partir en transporte). SEGUNDO, el ASPECTO del verbo (вид). Cada verbo ruso tiene DOS formas: НСВ (несовершенный вид, imperfectivo) presenta la acción como PROCESO, duración o hábito — «читал» (leía, proceso pasado), «читаю» (leo, ahora o habitual), «буду читать» (leeré, proceso futuro); СВ (совершенный вид, perfectivo) presenta la acción como RESULTADO concreto y puntual — «прочитал» (leí, terminé de leer), «прочитаю» (leeré y terminaré). El futuro НСВ es compuesto «буду + infinitivo» (буду читать), el futuro СВ es simple (прочитаю). Las marcas «уже» (ya) y «ещё не» (todavía no) suelen ir con СВ: «я уже прочитал книгу» (ya he leído el libro), «я ещё не читал эту книгу» (todavía no he leído este libro). TERCERO, la ОБОБЩЁННО-ЛИЧНОЕ ПРЕДЛОЖЕНИЕ (oración impersonal generalizada): verbo en 3.ª pers. pl. SIN sujeto explícito, equivalente al «se» español — «Каждый год в Москве строят новые станции метро» (cada año se construyen estaciones), «МГУ основали в 1755 году» (se fundó en 1755), «в газетах пишут о проблемах» (en los periódicos se escribe). El impersonal ruso NO usa la partícula -ся (a diferencia del español «se construye» que es reflexivo). La trampa acumulada: (1) confundir идти/ходить y ехать/ездить («я иду в бассейн каждую неделю» mal → «хожу»); (2) usar НСВ donde el contexto puntual exige СВ («я читал книгу вчера вечером» proceso vs «я прочитал книгу вчера» resultado); (3) añadir -ся al impersonal («строятся метро» mal → «строят метро»).",
        en: "The verbal review consolidates three topics. FIRST, MOTION VERBS: идти (on foot, now) vs ходить (round trip/habit); ехать (by transport, now) vs ездить (round trip). Prefixes make them perfective (СВ): прийти, приехать, уйти, войти, выйти. SECOND, ASPECT: НСВ (process/habit: читал/читаю/буду читать) vs СВ (concrete result: прочитал/прочитаю). «уже/ещё не» go with СВ. THIRD, GENERALIZED-PERSONAL: 3rd pl. without subject (= se), WITHOUT -ся. The trap: (1) идти/ходить confusion; (2) НСВ where СВ is needed; (3) -ся on the impersonal.",
      },
      why: {
        es: "El español usa un solo verbo «ir» para todos los matices: «voy a la universidad» (ahora), «voy a la piscina cada semana» (hábito), «fui a Petersburgo» (una vez). El ruso divide «ir» en CUATRO verbos según dos ejes: medio (a pie «идти/ходить» vs en transporte «ехать/ездить») y direccionalidad (unidireccional «идти/ехать» vs multidireccional «ходить/ездить»). Y el aspecto duplica cada verbo en proceso (НСВ) y resultado (СВ).\n\nLo inevitable es la doble elección medio+direccionalidad y la oposición aspecto. «Вчера я ездил в Петербург» combina: pasado, en transporte (ездить, no идти porque es lejos), ida y vuelta (ездить no ехать porque ya volvió). Y el aspecto rige la narración: una serie de acciones consecutivas en pasado usa СВ («я встал, позавтракал, пошёл в университет» — me levanté, desayuné, fui), mientras que una descripción de proceso usa НСВ («весь вечер я читал книгу» — toda la tarde estuve leyendo). El обобщённо-личное cierra el sistema: cuando el agente es irrelevante o desconocido, el ruso recurre a la 3.ª pers. pl. sin sujeto («строят», «пишут», «основали»), una construcción que el español cubre con el reflexivo «se» pero que el ruso marca solo con la forma verbal. El Урок 7 (ТРКИ-B1) evalúa estos tres temas en el Субтест 1 (elegir el verbo correcto entre НСВ/СВ y entre los cuatro de movimiento) y en el Субтест 4 (redactar 20 frases con verbos bien aspectuados). La integración de movimiento+aspecto+impersonal es lo que permite narrar una historia coherente en ruso: «Когда я приехал в Москву, я увидел, что там строят новые районы, и решил, что буду там жить».",
        en: "Spanish uses a single verb 'ir' for all nuances. Russian splits 'ir' into FOUR verbs by medium (on foot vs by transport) and directionality (unidirectional vs multidirectional). And the aspect duplicates each verb in process and result.\n\nWhat is inevitable is the double choice medium+directionality and the aspect opposition. The generalized-personal closes the system. The integration of motion+aspect+impersonal is what allows narrating a coherent story in Russian.",
      },
      table: {
        caption: {
          es: "Movimiento (идти/ходить/ехать/ездить + приставки) + aspecto НСВ/СВ + обобщённо-личное",
          en: "Motion + aspect НСВ/СВ + generalized-personal",
        },
        headers: [
          { es: "tema", en: "topic" },
          { es: "forma", en: "form" },
          { es: "sentido", en: "meaning" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "идти НСВ", en: "идти НСВ" }, cells: ["a pie, 1 dirección", "en curso", "Я иду в университет"] },
          { label: { es: "ходить НСВ", en: "ходить НСВ" }, cells: ["a pie, ida/vuelta", "hábito", "хожу в бассейн каждую неделю"] },
          { label: { es: "ехать/ездить", en: "ехать/ездить" }, cells: ["en transporte", "1 dir / ida-vuelta", "еду в метро; ездили в Петербург"] },
          { label: { es: "приставки СВ", en: "СВ prefixes" }, cells: ["при-/у-/вы-/по-", "resultado puntual", "пришёл, уехал, вошёл"] },
          { label: { es: "НСВ vs СВ", en: "НСВ vs СВ" }, cells: ["читал / прочитал", "proceso / resultado", "читал весь вечер / прочитал вчера"] },
          { label: { es: "обобщённо-личн.", en: "generalized-pers." }, cells: ["3.ª pl. sin sujeto", "= se, sin -ся", "строят метро, основали в 1755"] },
        ],
      },
      examples: [
        { ru: "Я иду в университет, а вечером поеду к своему другу.", es: "Voy a la universidad, y por la tarde iré a casa de mi amigo.", en: "I am going to the university, and in the evening I will go to my friend." },
        { ru: "Каждую неделю я хожу в бассейн и езжу в центр.", es: "Cada semana voy a la piscina y voy al centro.", en: "Every week I go to the pool and go to the center." },
        { ru: "Вчера я прочитал книгу, которую давно хотел прочитать.", es: "Ayer leí el libro que hacía tiempo quería leer.", en: "Yesterday I read the book I had wanted to read for a long time." },
        { ru: "Каждый год в Москве строят новые станции метро.", es: "Cada año se construyen nuevas estaciones de metro en Moscú.", en: "Every year new metro stations are built in Moscow." },
        { ru: "Московский университет основали в 1755 году.", es: "La Universidad de Moscú fue fundada en 1755.", en: "Moscow University was founded in 1755." },
        { ru: "Антон спросил Тома, куда он пойдёт сегодня вечером.", es: "Antón le preguntó a Tom adónde iría esa noche.", en: "Anton asked Tom where he would go that evening." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el verbo de movimiento.", en: "Complete with the motion verb." },
          ru: "___ в бассейн каждую неделю.",
          options: ["хожу", "иду", "прихожу", "ухожу"],
          answer: "хожу",
          explanation: { es: "hábito + a pie → ходить НСВ: «хожу».", en: "habit + on foot → ходить: «хожу»." },
          trap: { es: "Trampa: «иду» (una dirección, ahora); «прихожу» = llegar y «ухожу» = irse; hábito → хожу.", en: "Trap: «иду» (one direction, now); «прихожу» = arrive and «ухожу» = leave; habit → хожу." },
        },
        {
          prompt: { es: "Completa con «прочитать».", en: "Complete with 'to finish reading'." },
          ru: "вчера ___ книгу.",
          options: ["прочитал", "читал", "буду читать", "прочитаю"],
          answer: "прочитал",
          explanation: { es: "resultado puntual → СВ past: «прочитал».", en: "concrete result → СВ past: «прочитал»." },
          trap: { es: "Trampa: «читал» (НСВ proceso); ayer + resultado → СВ.", en: "Trap: «читал» (НСВ); result → СВ." },
        },
        {
          prompt: { es: "Completa con «escribir».", en: "Complete with 'to write'." },
          ru: "в газетах ___ о проблемах.",
          options: ["пишут", "пишется", "написали", "напишут"],
          answer: "пишут",
          explanation: { es: "impersonal НСВ 3.ª pl. sin -ся: «пишут».", en: "impersonal НСВ 3rd pl. no -ся: «пишут»." },
          trap: { es: "Trampa: «пишется» (-ся) ❌; «напишут» sería СВ futuro.", en: "Trap: «пишется» (-ся) ❌." },
        },
      ],
    },

    // ---- 7.4 Oraciones complejas: который + косвенная речь + если + хотя + чтобы ----
    {
      id: "b2l7-review-complex-sentences",
      title: {
        es: "Repaso · oraciones complejas: который + косвенная речь + если + хотя + чтобы",
        en: "Review · complex sentences: который + reported speech + если + хотя + чтобы",
      },
      ruleStructured: {
        lead: {
          es: "Cinco tipos de oración compleja del Libro 2 consolidados. КОТОРЫЙ: relativo declinado por función (Уроки 1-6). КОСВЕННАЯ РЕЧЬ: «сказал, что…» (afirmativa), «спросил, ли…» (interrogativa total), «спросил, куда…» (interrogativa parcial), «попросил, чтобы…» (повелительное), con cambio deíctico (я→он, мой→его, здесь→там). КОНДИЦИОНАЛ «если…, то…»: real (futuro en ambas) / irreal (бы+pasado en ambas). КОНЧЕСИВО «хотя…» + indicativo. ФИНАЛ «чтобы…» + pasado subjuntivo (желание/цель/necesidad).",
          en: "Five complex sentence types. КОТОРЫЙ (by function). REPORTED SPEECH (что/ли/повелительное with deictic shift). CONDITIONAL «если» (real future / irreal бы+past). CONCESSIVE «хотя» + indicative. PURPOSIVE «чтобы» + past subjunctive.",
        },
        points: [
          { tag: { es: "который", en: "который" }, text: { es: "relativo por función: «дом, в котором живу», «друг, с которым говорил».", en: "relative by function." } },
          { tag: { es: "косвенная: что", en: "reported: что" }, text: { es: "afirmativa: «сказал, что придёт» (я→он, мой→его, завтра→на следующий день).", en: "affirmative: «said that...» with shift." } },
          { tag: { es: "косвенная: ли", en: "reported: ли" }, text: { es: "interrogativa total: «спросил, придёт ли он» (¿vendrá? → preguntó si vendría).", en: "yes/no question: «asked whether...»" } },
          { tag: { es: "косвенная: куда", en: "reported: куда" }, text: { es: "interrogativa parcial: «спросил, куда он пойдёт» (¿adónde? → preguntó adónde).", en: "wh-question: «asked where...»" } },
          { tag: { es: "повелительное", en: "imperative" }, text: { es: "«попросил, чтобы он пришёл» (¡ven! → pidió que viniera) + pasado.", en: "«asked that he come» + past." } },
          { tag: { es: "если real", en: "если real" }, text: { es: "«Если сдаст, то поступит» (futuro en ambas).", en: "«If passes, will enter» (future both)." } },
          { tag: { es: "если irreal", en: "если irreal" }, text: { es: "«Если бы занимался, сдал бы» (бы+pasado en AMBAS).", en: "«If had studied, would have passed» (бы+past both)." } },
          { tag: { es: "хотя", en: "хотя" }, text: { es: "concesivo + indicativo: «Заблудились, хотя знали город».", en: "concessive + indicative." } },
          { tag: { es: "чтобы", en: "чтобы" }, text: { es: "final/deseo + pasado: «хочу, чтобы ты приехал», «Чтобы много знать, надо учиться».", en: "purposive + past: «want you to come»." } },
        ],
      },
      rule: {
        es: "El repaso de oraciones complejas consolida CINCO construcciones subordinadas del Libro 2. PRIMERA, КОТОРЫЙ (Уроки 1-6): pronombre relativo que retoma un antecedente, declinado por género/número del antecedente y caso por su función en la subordinada: «Это книга, которую я хочу купить» (В. f anim=Р.), «дом, в котором я живу» (П. m), «друг, с которым я говорил» (Т. m), «улица, по которой мы гуляли» (Д. f). SEGUNDA, КОСВЕННАЯ РЕЧЬ (Уроки 2/4/5): transformar el discurso directo en indirecto. Afirmativa con «что»: «Антон сказал: «Я приду завтра» → «Антон сказал, что он придёт на следующий день» (cambio deíctico: я→он, мой→его, завтра→на следующий день, здесь→там). Interrogativa TOTAL con «ли»: «Том спросил: «Ты придёшь?» → «Том спросил, придёшь ли ты» (¿vendrás? → preguntó si vendrías). Interrogativa PARCIAL con el pronombre interrogativo: «Антон спросил: «Куда ты пойдёшь?» → «Антон спросил, куда он пойдёт» (¿adónde irás? → preguntó adónde iría). Повелительное con «чтобы» + pasado: «Родители сказали: «Учись хорошо!» → «Родители сказали, чтобы он учился хорошо» (¡estudia! → dijeron que estudiara). TERCERA, КОНДИЦИОНАЛ «если…, то…» (Урок 6): real posible con futuro en ambas cláusulas («Если друг сдаст экзамены, то он поступит в институт»), real cumplido con pasado en ambas («Если сдал, то поступил»), irreal con «бы + pasado» en AMBAS («Если бы вы занимались, то вы сдали бы»). CUARTA, КОНЧЕСИВО «хотя…» (Урок 6): presenta un obstáculo real que no impide la principal, verbo en indicativo: «Мы заблудились, хотя уже неплохо знали город», «Хотя билеты стоят дорого, там не бывает свободных мест». QUINTA, ФИНАЛ «чтобы…» (Урок 3): expresa deseo, objetivo o necesidad; el verbo de la subordinada va en PASADO (subjuntivo): «Мой отец хочет, чтобы я получил высшее образование» (mi padre quiere que yo reciba educación superior), «Чтобы много знать, надо много учиться» (para saber mucho, hay que estudiar mucho), «Я пришёл, чтобы поговорить с тобой» (vine para hablar contigo). La trampa acumulada: (1) dejar «который» sin declinar; (2) olvidar el cambio deíctico en косвенная («сказал, что я приду» sin cambiar я→он); (3) usar futuro en el irreal («если бы сдаст» → «если бы сдал»); (4) usar presente en «чтобы» («чтобы он приходит» → «чтобы он пришёл»); (5) usar subjuntivo tras «хотя» («хотя бы было» → «хотя было» indicativo).",
        en: "The complex-sentence review consolidates FIVE constructions. FIRST, КОТОРЫЙ (by function). SECOND, REPORTED SPEECH: affirmative «что» with deictic shift, yes/no «ли», wh-question, imperative «чтобы»+past. THIRD, CONDITIONAL «если…, то…»: real (future in both) / irreal (бы+past in both). FOURTH, CONCESSIVE «хотя» + indicative. FIFTH, PURPOSIVE «чтобы» + past subjunctive. The trap: (1) undeclined который; (2) missing deictic shift; (3) future in irreal; (4) present with чтобы; (5) subjunctive with хотя.",
      },
      why: {
        es: "El español usa «que» (relativo invariable), «que/dijo que» (indirecta con cambio de tiempos), «si» (condicional e interrogativa), «aunque» (concesivo) y «para que» (final con subjuntivo). El ruso distribuye estas relaciones con marcadores propios y reglas de tiempo/modo distintas. La косвенная речь rusa es más sistemática que la española en los cambios deícticos: el ruso cambia SIEMPRE los pronombres y los deícticos temporales/espaciales («завтра»→«на следующий день», «здесь»→«там»), mientras el español los cambia solo a veces.\n\nLo inevitable es la integración de los cinco conectores en producción libre. Una frase del ТРКИ-B1 puede combinar varios: «Мой друг, который приехал из Петербурга, сказал мне, что если я буду в Москве, он покажет мне улицы, о которых так красиво пишут в книгах, хотя там всегда много людей, чтобы я мог почувствовать атмосферу старого города». Aquí encadenamos: который (И. m, sujeto), косвенная «что», condicional real «если буду», который (П. pl «о которых»), обобщённо-личное «пишут», concesivo «хотя», final «чтобы я мог». El Урок 7 evalúa esta integración en el Субтест 1 (elegir el conector y la forma correcta) y sobre todo en el Субтест 4 (Письмо: redactar 20 oraciones cohesionadas) y Субтест 5 (Говорение: producir discurso coherente con subordinadas). La diferencia entre «что» (afirmativa), «ли» (sí/no) y «чтобы» (final/повелительное) es una de las distinciones más examinadas: «сказал, что придёт» (que vendrá) vs «спросил, придёт ли» (si vendrá) vs «попросил, чтобы пришёл» (que venga).",
        en: "Spanish uses 'que', 'que/dijo que', 'si', 'aunque', 'para que'. Russian distributes these relations with its own markers and different tense/mood rules. Russian reported speech is more systematic in deictic shifts.\n\nWhat is inevitable is the integration of the five connectors in free production. A TRKI-B1 sentence can combine several. The difference between «что», «ли», and «чтобы» is one of the most examined distinctions.",
      },
      table: {
        caption: {
          es: "Oraciones complejas: который + косвенная (что/ли/чтобы) + если + хотя + чтобы",
          en: "Complex sentences: который + reported + если + хотя + чтобы",
        },
        headers: [
          { es: "tipo", en: "type" },
          { es: "conector", en: "connector" },
          { es: "forma subord.", en: "subord. form" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "relativa", en: "relative" }, cells: ["который (por función)", "declinado", "дом, в котором живу"] },
          { label: { es: "indirecta afirm.", en: "reported affirm." }, cells: ["что + frase", "indic.", "сказал, что придёт"] },
          { label: { es: "indirecta s/no", en: "reported yes/no" }, cells: ["ли", "indic.", "спросил, придёт ли"] },
          { label: { es: "indirecta imper.", en: "reported imper." }, cells: ["чтобы + pasado", "subjunt.", "попросил, чтобы пришёл"] },
          { label: { es: "condicional real", en: "conditional real" }, cells: ["если…, то…", "futuro", "Если сдаст, поступит"] },
          { label: { es: "condicional irreal", en: "irreal" }, cells: ["если бы…, … бы", "бы+pasado", "Если бы сдал, поступил бы"] },
          { label: { es: "concesiva", en: "concessive" }, cells: ["хотя", "indic.", "Заблудились, хотя знали"] },
          { label: { es: "final", en: "purposive" }, cells: ["чтобы + pasado", "subjunt.", "хочу, чтобы ты приехал"] },
        ],
      },
      examples: [
        { ru: "Это книга, которую я хочу купить, и друг, с которым я говорил о ней.", es: "Es un libro que quiero comprar, y un amigo con quien hablé de él.", en: "This is a book I want to buy, and a friend I spoke with about it." },
        { ru: "Антон спросил Тома, куда он пойдёт сегодня вечером.", es: "Antón le preguntó a Tom adónde iría esa noche.", en: "Anton asked Tom where he would go that evening." },
        { ru: "Если друг сдаст экзамены, то он поступит в институт.", es: "Si mi amigo aprueba los exámenes, entrará en el instituto.", en: "If my friend passes the exams, he will enter the institute." },
        { ru: "Если бы я приехал в Москву, я бы гулял по её улицам.", es: "Si yo llegara a Moscú, pasearía por sus calles.", en: "If I came to Moscow, I would walk along its streets." },
        { ru: "Мы заблудились, хотя уже неплохо знали город.", es: "Nos perdimos, aunque ya conocíamos bien la ciudad.", en: "We got lost, although we already knew the city well." },
        { ru: "Мой отец хочет, чтобы я получил высшее образование.", es: "Mi padre quiere que yo reciba una educación superior.", en: "My father wants me to get a higher education." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con la partícula de la pregunta indirecta.", en: "Complete with the particle of the indirect question." },
          ru: "спросил, ___ придёт.",
          options: ["ли", "что", "чтобы", "если"],
          answer: "ли",
          explanation: { es: "interrogativa total → «ли»: «спросил, придёт ли».", en: "yes/no question → «ли»." },
          trap: { es: "Trampa: «что» (afirmativa); pregunta s/no → ли.", en: "Trap: «что» (affirm.); yes/no → ли." },
        },
        {
          prompt: { es: "Completa con «приехать».", en: "Complete with 'приехать' (to arrive)." },
          ru: "Если бы я ___ в Москву.",
          options: ["приехал", "приеду", "приезжает", "приезжал бы"],
          answer: "приехал",
          explanation: { es: "irreal → бы + pasado: «если бы приехал».", en: "irreal → бы + past: «приехал»." },
          trap: { es: "Trampa: «приеду» (fut); irreal → pasado.", en: "Trap: «приеду» (fut); irreal → past." },
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "хочу, ___ ты приехал.",
          options: ["чтобы", "что", "ли", "если"],
          answer: "чтобы",
          explanation: { es: "deseo → «чтобы» + pasado: «чтобы ты приехал».", en: "desire → «чтобы» + past." },
          trap: { es: "Trampa: «что» (afirm.); deseo → чтобы.", en: "Trap: «что»; desire → чтобы." },
        },
      ],
    },

    // ---- 7.5 Mapa preposicional: preposición → caso ----
    {
      id: "b2l7-review-prepositions",
      title: {
        es: "Repaso · mapa preposicional: preposición → caso (в/на, к/по, с/от/из, под/над/перед, о)",
        en: "Review · prepositional map: preposition → case",
      },
      ruleStructured: {
        lead: {
          es: "Cada preposición rusa rige un caso fijo (o dos). MAPA: В/НА + В.4 (dirección, ¿adónde?) o П.6 (estancia, ¿dónde?); К + Д.3 (destinatario, dirección); ПО + Д.3 (movimiento extendido, tema); С/СО + Т.5 (compañía, instrumento) o Р.2 (от); ОТ/ИЗ/ДЛЯ/БЕЗ/ДО + Р.2 (origen, destinatario, ausencia); ПОД/НАД/ПЕРЕД/ЗА/МЕЖДУ/РЯДОМ С + Т.5 (posición relativa); О/ОБ + П.6 (tema); ПЕРЕД + Т.5 (antes) / ПОСЛЕ + Р.2 (después).",
          en: "Each Russian preposition governs a fixed case (or two). В/НА + acc. (direction) or prep. (location); К + dat.; ПО + dat.; С + instr. (company) or gen.; ОТ/ИЗ/ДЛЯ/БЕЗ + gen.; ПОД/НАД/ПЕРЕД/ЗА/МЕЖДУ + instr.; О + prep.; ПЕРЕД + instr. / ПОСЛЕ + gen.",
        },
        points: [
          { tag: { es: "в/на + В.4", en: "в/на + acc." }, text: { es: "dirección «куда?»: «в город, на урок». movimiento hacia dentro.", en: "direction: «в город»." } },
          { tag: { es: "в/на + П.6", en: "в/на + prep." }, text: { es: "estancia «где?»: «в городе, на уроке». lugar de permanencia.", en: "location: «в городе»." } },
          { tag: { es: "к + Д.3", en: "к + dat." }, text: { es: "destinatario/dirección «к кому?»: «к другу, к метро».", en: "recipient: «к другу»." } },
          { tag: { es: "по + Д.3", en: "по + dat." }, text: { es: "movimiento extendido «по чему?»: «по улице, по реке» + tema «по литературе».", en: "extended motion: «по улице»." } },
          { tag: { es: "с/со + Т.5", en: "с/со + instr." }, text: { es: "compañía «с кем?»: «с другом»; instrumento Т. sin prep.", en: "company: «с другом»." } },
          { tag: { es: "от/из/для/без + Р.2", en: "от/из/для/без + gen." }, text: { es: "«от друга, из города, для брата, без денег».", en: "«от друга, из города»." } },
          { tag: { es: "под/над/перед/за + Т.5", en: "под/над/перед/за + instr." }, text: { es: "posición «где?»: «перед домом, за домом, под домом, над домом».", en: "position: «перед домом»." } },
          { tag: { es: "о/об + П.6", en: "о/об + prep." }, text: { es: "tema «о ком? о чём?»: «о друге, об учителе».", en: "theme: «о друге»." } },
          { tag: { es: "перед/после", en: "перед/после" }, text: { es: "tiempo: перед + Т.5 (antes), после + Р.2 (después): «перед уроком / после урока».", en: "time: перед + instr. (before), после + gen. (after)." } },
        ],
      },
      rule: {
        es: "El mapa preposicional consolida qué caso rige cada preposición rusa — una de las destrezas más examinadas en el Субтест 1 del ТРКИ-B1. La regla cardinal: la preposición FIJA la relación (dirección, estancia, compañía, origen, tema, posición, tiempo), y el CASO codifica esa relación en la terminación del sustantivo. В/НА son las preposiciones más flexibles: con ACUSATIVO (В.4) expresan DIRECCIÓN «куда?» (¿adónde?): «Я иду в университет» (voy a la universidad), «Поехал на выставку» (fue a la exposición); con PREPOSICIVO (П.6) expresan ESTANCIA «где?» (¿dónde?): «Я живу в Москве» (vivo en Moscú), «Был на уроке» (estuvo en la clase). La diferencia es la pregunta: «куда?» → В.+В. (movimiento), «где?» → П.6 (estancia). К rige DATIVO (Д.3): destinatario «к кому?» o dirección hacia una persona/lugar «к метро»: «подошёл к другу» (se acercó al amigo), «поеду к брату» (iré a casa de mi hermano). ПО rige DATIVO (Д.3): movimiento extendido por una superficie «по чему?»: «гулять по улице» (pasear por la calle), «плыть по реке» (navegar por el río), y también tema de una asignatura: «учебник по литературе» (libro de literatura). С/СО rige ТВОРИТЕЛЬНЫЙ (Т.5) para la compañía «с кем?»: «с другом, с сестрой»; el instrumento va en Т. SIN preposición. ОТ/ИЗ/ДЛЯ/БЕЗ/ДО rigen GENITIVO (Р.2): «от друга» (del amigo, procedencia), «из города» (de la ciudad, origen interior), «для брата» (para el hermano, destinatario), «без денег» (sin dinero, ausencia), «до утра» (hasta la mañana). ПОД/НАД/ПЕРЕД/ЗА/МЕЖДУ/РЯДОМ С rigen ТВОРИТЕЛЬНЫЙ (Т.5) para la POSICIÓN RELATIVA «где?»: «перед домом бассейн» (delante), «за домом сад» (detrás), «под домом гараж» (debajo), «над домом солнце» (encima), «между домом и лесом» (entre), «рядом с домом парк» (al lado). О/ОБ rige PREPOSICIVO (П.6) para el TEMA «о ком? о чём?»: «о друге» (del amigo), «об учителе» (del profesor, «об» ante vocal). ПЕРЕД + Т.5 (antes de) y ПОСЛЕ + Р.2 (después de) forman la pareja temporal: «перед уроком / после урока» (antes/después de la clase), «перед Новым годом / после Нового года». La trampa acumulada: (1) usar П.6 tras «к» («к друге» mal → «к другу» Д.); (2) confundir в+В. (dirección) con в+П. (estancia) — la misma preposición con casos opuestos; (3) mezclar перед+Т. con после+Р. («перед урока» mal → «перед уроком»).",
        en: "The prepositional map consolidates which case each Russian preposition governs. В/НА + acc. (direction «куда?») or + prep. (location «где?»); К + dat. (recipient/direction); ПО + dat. (extended motion/theme); С + instr. (company); ОТ/ИЗ/ДЛЯ/БЕЗ/ДО + gen.; ПОД/НАД/ПЕРЕД/ЗА/МЕЖДУ/РЯДОМ С + instr. (position); О/ОБ + prep. (theme); ПЕРЕД + instr. (before) / ПОСЛЕ + gen. (after). The trap: (1) prep. after «к»; (2) confusing в+acc. with в+prep.; (3) mixing перед+instr. with после+gen.",
      },
      why: {
        es: "El español usa preposiciones sin que el sustantivo cambie: «voy a la universidad, vivo en la universidad, hablo del amigo, cerca de la casa, antes de la clase». El ruso parte el trabajo: la preposición fija la relación, el caso marca la terminación. Y como cada preposición rige un caso, el estudiante debe memorizar la dupla preposición→caso como una unidad: «в+В.» (dirección), «в+П.» (estancia), «к+Д.», «по+Д.», «с+Т.», «от/из/для+Р.», «о+П.», «перед/за/под/над+Т.».\n\nLo inevitable es la pregunta «куда?» vs «где?» para в/на. La misma preposición «в» rige DOS casos según sea movimiento (В.4, «в город» voy a la ciudad) o estancia (П.6, «в городе» estoy en la ciudad). La pregunta discriminante es «куда?» (¿adónde? → В.+acusativo) vs «где?» (¿dónde? → П.+preposicional). Y el mapa preposicional revela una simetría: las preposiciones espaciales se agrupan por caso — las de POSICIÓN RELATIVA (под/над/перед/за/между/рядом с) rigen todas Т.5; las de ORIGEN/PARTIDA (от/из) rigen Р.2; las de DESTINATARIO/DIRECCIÓN (к/по) rigen Д.3; las de TEMA/ESTANCIA (о/в/на) rigen П.6. La pareja temporal перед+Т./после+Р. refleja una división del trabajo entre casos: «antes» se asocia al творительный (posición previa), «después» al genitivo (posterioridad como «pertenencia temporal»). El Субтест 1 del ТРКИ-B1 examina este mapa constantemente: 100 ítems donde la preposición está dada y el estudiante elige la terminación del sustantivo, o viceversa. Dominar el mapa preposicional es responder instantáneamente «к → Д. -у», «с → Т. -ом», «о → П. -е», «от → Р. -а».",
        en: "Spanish uses prepositions without the noun changing. Russian splits the work: the preposition fixes the relation, the case marks the ending. The student must memorize the preposition→case pair as a unit.\n\nWhat is inevitable is the «куда?» vs «где?» question for в/на. The same preposition «в» governs TWO cases depending on motion (acc.) or location (prep.). The prepositional map reveals a symmetry: position prepositions all govern the instrumental; origin prepositions the genitive; recipient/direction the dative; theme/location the prepositional.",
      },
      table: {
        caption: {
          es: "Mapa preposicional: preposición → caso (в/на, к/по, с/от/из/для, под/над/перед/за, о, перед/после)",
          en: "Prepositional map: preposition → case",
        },
        headers: [
          { es: "preposición", en: "preposition" },
          { es: "caso", en: "case" },
          { es: "pregunta", en: "question" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "в/на (direc.)", en: "в/на (dir.)" }, cells: ["В.4", "куда?", "иду в университет"] },
          { label: { es: "в/на (estancia)", en: "в/на (loc.)" }, cells: ["П.6", "где?", "живу в университете"] },
          { label: { es: "к", en: "к" }, cells: ["Д.3", "к кому?", "подошёл к другу"] },
          { label: { es: "по", en: "по" }, cells: ["Д.3", "по чему?", "гуляю по улице"] },
          { label: { es: "с/со", en: "с/со" }, cells: ["Т.5", "с кем?", "танцую с другом"] },
          { label: { es: "от/из/для/без", en: "от/из/для/без" }, cells: ["Р.2", "от кого? из чего?", "от друга, из города, для брата"] },
          { label: { es: "под/над/перед/за", en: "под/над/перед/за" }, cells: ["Т.5", "где?", "перед домом, за домом"] },
          { label: { es: "о/об", en: "о/об" }, cells: ["П.6", "о ком? о чём?", "о друге, об учителе"] },
          { label: { es: "перед/после", en: "перед/после" }, cells: ["Т.5 / Р.2", "когда?", "перед уроком / после урока"] },
        ],
      },
      examples: [
        { ru: "Я иду в университет, где живу в общежитии.", es: "Voy a la universidad, donde vivo en la residencia.", en: "I am going to the university, where I live in the dorm." },
        { ru: "Туристы любят гулять по Тверской улице и подходить к памятникам.", es: "A los turistas les gusta pasear por la calle Tverskaya y acercarse a los monumentos.", en: "Tourists like to walk along Tverskaya street and approach the monuments." },
        { ru: "Я получил письмо от своей подруги из Петербурга.", es: "Recibí una carta de mi amiga de Petersburgo.", en: "I received a letter from my friend from Petersburg." },
        { ru: "Перед нашим домом бассейн, а за домом фруктовый сад.", es: "Delante de nuestra casa hay una piscina, y detrás un huerto.", en: "In front of our house is a pool, and behind it an orchard." },
        { ru: "Мой друг рассказал мне о своём новом учителе.", es: "Mi amigo me habló de su nuevo profesor.", en: "My friend told me about his new teacher." },
        { ru: "Перед уроком повторите грамматику, а после урока отдохните.", es: "Antes de la clase repasad la gramática, y después descansad.", en: "Before the lesson review the grammar, and after rest." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «ciudad».", en: "Complete with 'city'." },
          ru: "живу в ___",
          options: ["городе", "город", "городу", "городом"],
          answer: "городе",
          explanation: { es: "в + П.6 (где?): «в городе» (-е).", en: "в + prep. (where?): «в городе»." },
          trap: { es: "Trampa: «в город» (В. dirección); estancia → П. -е.", en: "Trap: «в город» (acc.); location → prep." },
        },
        {
          prompt: { es: "Completa con «amiga».", en: "Complete with 'friend'." },
          ru: "письмо от ___",
          options: ["подруги", "подруга", "подруге", "подругой"],
          answer: "подруги",
          explanation: { es: "от → Р.2 f: «от подруги» (-и).", en: "от → gen. f: «от подруги»." },
          trap: { es: "Trampa: «от подруге» (Д.); от → Р. -и.", en: "Trap: «от подруге» (dat.); от → gen." },
        },
        {
          prompt: { es: "Completa con «lección».", en: "Complete with 'lesson'." },
          ru: "после ___ отдыхать.",
          options: ["урока", "урок", "уроку", "уроке"],
          answer: "урока",
          explanation: { es: "после → Р.2 m: «после урока» (-а).", en: "после → gen. m: «после урока»." },
          trap: { es: "Trampa: «после уроком» (Т.); после → Р. -а.", en: "Trap: «после уроком» (instr.); после → gen." },
        },
      ],
    },

    // ---- 7.6 Estrategia ТРКИ-B1: 5 субтестов + errores típicos ----
    {
      id: "b2l7-review-trki-strategy",
      title: {
        es: "Estrategia ТРКИ-B1 · 5 субтестов + errores típicos del hispanohablante",
        en: "TRKI-B1 strategy · 5 subtests + typical Spanish-speaker errors",
      },
      ruleStructured: {
        lead: {
          es: "El Урок 7 es el examen de certificación ТРКИ-B1 (Test of Russian as a Foreign Language, nivel básico). CINCO субтесты: 1) Лексика/Грамматика (100 ítems multiple-choice А/Б/В/Г/Д, 50 min); 2) Аудирование (30 ítems, audición + matriz); 3) Чтение (40 ítems, 4 partes, 50 min, con diccionario); 4) Письмо (redacción ≥20 oraciones); 5) Говорение (4 tareas orales). Errores típicos del hispanohablante: acusativo animado, ser+Т. en pasado, с+Т. vs Т. instrumento, бы+pasado en ambas cláusulas, свой obligatorio en 3.ª, cual caso rige cada preposición.",
          en: "Lesson 7 is the TRKI-B1 certification exam. FIVE subtests: 1) Lexicon/Grammar (100 multiple-choice); 2) Listening (30); 3) Reading (40, with dictionary); 4) Writing (≥20 sentences); 5) Speaking (4 tasks). Typical Spanish-speaker errors: animate accusative, ser+instr. in past, бы+past in both clauses, свой obligatory, preposition→case.",
        },
        points: [
          { tag: { es: "Субтест 1", en: "Subtest 1" }, text: { es: "Лексика/Грамматика: 100 ítems choice, 50 min. Casos, свой, который, aspecto, preposiciones, vocabulario.", en: "Lexicon/Grammar: 100 items, 50 min." } },
          { tag: { es: "Субтест 2", en: "Subtest 2" }, text: { es: "Аудирование: 30 ítems, audición + matriz. Diálogos y mensajes, anotar información.", en: "Listening: 30 items, audio + matrix." } },
          { tag: { es: "Субтест 3", en: "Subtest 3" }, text: { es: "Чтение: 40 ítems, 4 partes, 50 min, con diccionario. Textos auténticos.", en: "Reading: 40 items, 4 parts, 50 min, with dictionary." } },
          { tag: { es: "Субтест 4", en: "Subtest 4" }, text: { es: "Письмо: redacción ≥20 oraciones. Carta, descripción, narración con subordinadas.", en: "Writing: ≥20 sentences." } },
          { tag: { es: "Субтест 5", en: "Subtest 5" }, text: { es: "Говорение: 4 tareas orales. Presentación, diálogo, descripción de lámina, discusión.", en: "Speaking: 4 oral tasks." } },
          { tag: { es: "error: В. animado", en: "error: acc. animate" }, text: { es: "«вижу друзей» (anim=Р.), no «вижу друзья» (И.). Calco del español «veo amigos».", en: "«вижу друзей», not «вижу друзья»." } },
          { tag: { es: "error: ser+Т.", en: "error: ser+instr." }, text: { es: "«был врачом» (pasado→Т.), presente «— врач». Calco «era médico» sin declinar.", en: "«был врачом» (past→instr.)." } },
          { tag: { es: "error: бы una cláus.", en: "error: бы one clause" }, text: { es: "«если бы занимался, сдал бы» (бы en AMBAS), no «если бы занимался, сдал».", en: "«бы» in BOTH clauses." } },
        ],
      },
      rule: {
        es: "El Урок 7 NO enseña gramática nueva: es el examen de certificación ТРКИ-B1 (Тест по русскому языку как иностранному, базовый уровень), que evalúa integralmente todo el Libro 2. Se compone de CINCO субтесты con formato y destrezas distintas. СУБТЕСТ 1 · Лексика. Грамматика: 100 ítems de elección múltiple (А/Б/В/Г/Д) que evalúan casos, свой, который, aspecto НСВ/СВ, verbos de movimiento, preposiciones, vocabulario y formación de palabras; 50 minutos. Es la parte más «gramatical» y la que más se prepara con los Уроки 1-6. СУБТЕСТ 2 · Аудирование: 30 ítems; se escuchan diálogos y mensajes y se anota información en una matriz; evalúa comprensión oral de números, horas, nombres, relaciones. СУБТЕСТ 3 · Чтение: 40 ítems en 4 partes, 50 minutos, con diccionario permitido; textos auténticos (anuncios, artículos, fragmentos literarios) con preguntas de comprensión, vocabulario y estructura. СУБТЕСТ 4 · Письмо: redacción de no menos de 20 oraciones; suele ser una carta, una descripción o una narración con exigencia de subordinadas (который, чтобы, если, хотя). СУБТЕСТ 5 · Говорение: 4 tareas orales — presentación personal, diálogo, descripción de una lámina y discusión de un tema. Los ERRORES TÍPICOS del hispanohablante, acumulados en los Уроки 1-6 y que el ТРКИ-B1 penaliza: (1) ACUSATIVO ANIMADO: «вижу друзей» (animado=Р. pl -ей), no «вижу друзья» (И. pl) — calco del español «veo amigos» sin declinar; (2) SER + ТВОРИТЕЛЬНЫЙ en pasado/futuro: «был врачом» (pasado→Т.), «будет сильным» (futuro→Т.), mientras el presente omite «быть» y usa nominativo «— врач» — calco del español «era médico» donde «médico» no se declina; (3) С + Т. (compañía/definición) vs Т. SIN PREP. (instrumento): «танцевал с девушкой» (con) pero «писал пером» (con pluma, sin «с») — el español usa «con» para ambos; (4) БЫ en AMBAS cláusulas del irreal: «если бы занимался, сдал бы» (бы en prótasis y apódosis), no «если бы занимался, сдал» — calco del español «si hubiera estudiado, habría aprobado» con dos tiempos distintos; (5) СВОЙ obligatorio en 3.ª persona: «он любит свою девушку» (no «его девушку» que sería de otra persona) — el español «quiere a su chica» es ambiguo; (6) PREPOSICIÓN → CASO: cada preposición rige un caso fijo, «к→Д.», «с→Т.», «о→П.», «от→Р.», «в+В. (dirección) vs в+П. (estancia)» — el español no marca esto en el sustantivo. La estrategia: en el Субтест 1, identificar primero la preposición/verbo y el caso que rige antes de mirar las opciones; en el Субтест 4, usar subordinadas (который, чтобы, если) para demostrar dominio; en el Субтест 5, estructurar la respuesta en 3 partes (introducción, desarrollo, cierre).",
        en: "Lesson 7 does NOT teach new grammar: it is the TRKI-B1 certification exam. FIVE subtests: 1) Lexicon/Grammar (100 multiple-choice, 50 min); 2) Listening (30); 3) Reading (40, with dictionary, 50 min); 4) Writing (≥20 sentences); 5) Speaking (4 tasks). Typical Spanish-speaker errors: (1) animate accusative; (2) ser+instr. in past/future; (3) с+instr. (company) vs instr. without prep. (instrument); (4) бы in BOTH clauses of the irreal; (5) свой obligatory in 3rd person; (6) preposition→case. Strategy: in Subtest 1 identify the preposition/verb and its case first; in Subtest 4 use subordinates; in Subtest 5 structure in 3 parts.",
      },
      why: {
        es: "El ТРКИ-B1 es el primer nivel certificable de ruso como lengua extranjera (equivalente al B1 del MCER). Mide si el estudiante puede FUNCIONAR en ruso en situaciones cotidianas: entender anuncios y diálogos, leer textos auténticos, redactar una carta coherente, sostener una conversación. No basta con saber la gramática: hay que PRODUCIRLA bajo presión de tiempo y formato.\n\nLo inevitable es la integración de los Уроки 1-6 en cinco destrezas. El Субтест 1 (Лексика/Грамматика) es el más directamente preparable con las reglas: 100 ítems donde el estudiante elige la forma correcta entre 4-5 opciones que difieren en un caso, un aspecto o un pronombre. La estrategia clave es «preposición/verbo → caso → terminación»: antes de mirar las opciones, identificar qué caso rige la preposición o el verbo de la frase, y luego buscar la opción con esa terminación. El Субтест 4 (Письмо) es donde los errores típicos del hispanohablante salen a la luz: la tentación de escribir «был врач» (sin Т.), «вижу друзья» (sin Р. animado), «если бы занимался, сдал» (sin бы en la apódosis), «он любит его девушку» (sin свой). La redacción de 20 oraciones exige encadenar subordinadas correctamente: «Я хочу рассказать вам о своём друге, который приехал из Петербурга, и о городе, в котором он теперь живёт, хотя там всегда много дождей, но он очень нравится ему, потому что...». El Субтест 5 (Говорение) añade la presión de la producción oral en tiempo real, donde la declinación debe ser automática. Por eso el Урок 7, aunque no introduce gramática nueva, es el más exigente: consolida TODO y lo examina en cinco formatos distintos. La preparación óptima es haber dominado los Уроки 1-6 (los seis casos, свой, который, movimiento, aspecto, косвенная речь, если/хотя/чтобы) y luego practicar el formato del examen con cronómetro.",
        en: "The TRKI-B1 is the first certifiable level of Russian as a foreign language (equivalent to CEFR B1). It measures whether the student can FUNCTION in Russian. It is not enough to know the grammar: you must PRODUCE it under time and format pressure.\n\nWhat is inevitable is the integration of Lessons 1-6 in five skills. Subtest 1 is the most directly preparable. Subtest 4 is where the typical Spanish-speaker errors surface. Subtest 5 adds real-time oral production pressure.",
      },
      table: {
        caption: {
          es: "ТРКИ-B1 · 5 субтестов + errores típicos del hispanohablante",
          en: "TRKI-B1 · 5 subtests + typical errors",
        },
        headers: [
          { es: "субтест", en: "subtest" },
          { es: "formato", en: "format" },
          { es: "tiempo", en: "time" },
          { es: "errores típicos", en: "typical errors" },
        ],
        rows: [
          { label: { es: "1 Лексика/Грамм.", en: "1 Lexicon/Gram." }, cells: ["100 ítems choice", "50 min", "caso, свой, который, aspecto, prep."] },
          { label: { es: "2 Аудирование", en: "2 Listening" }, cells: ["30 ítems + matriz", "—", "números, horas, nombres"] },
          { label: { es: "3 Чтение", en: "3 Reading" }, cells: ["40 ítems, 4 partes", "50 min (dicc.)", "comprensión, vocab."] },
          { label: { es: "4 Письмо", en: "4 Writing" }, cells: ["≥20 oraciones", "—", "ser+Т., В. animado, бы обе, свой"] },
          { label: { es: "5 Говорение", en: "5 Speaking" }, cells: ["4 tareas orales", "—", "declinación automática"] },
          { label: { es: "errores top", en: "top errors" }, cells: ["—", "—", "вижу друзья❌, был врач❌, сдал (sin бы)❌, его (sin свой)❌"] },
        ],
      },
      examples: [
        { ru: "Вчера я встретил своих старых школьных друзей, с которыми давно не виделся.", es: "Ayer encontré a mis viejos amigos del colegio, con los que hacía tiempo no me veía.", en: "Yesterday I met my old school friends, whom I hadn't seen for a long time." },
        { ru: "Если бы я лучше знал грамматику, я бы сдал экзамен на отлично.", es: "Si yo conociera mejor la gramática, aprobaría el examen con sobresaliente.", en: "If I knew the grammar better, I would pass the exam with distinction." },
        { ru: "Мой друг, который работает врачом, сказал, что хочет, чтобы я поступил в институт.", es: "Mi amigo, que trabaja como médico, dijo que quiere que yo entre en el instituto.", en: "My friend, who works as a doctor, said he wants me to enter the institute." },
        { ru: "Хотя экзамен был трудным, я ответил на все вопросы.", es: "Aunque el examen fue difícil, respondí a todas las preguntas.", en: "Although the exam was difficult, I answered all the questions." },
        { ru: "Чтобы хорошо сдать тест, надо повторить все падежи и виды глагола.", es: "Para aprobar bien el examen, hay que repasar todos los casos y los aspectos verbales.", en: "To pass the test well, one must review all the cases and verb aspects." },
        { ru: "В Москве строят новые станции метро, о которых так красиво пишут в книгах.", es: "En Moscú se construyen nuevas estaciones de metro, de las que se escribe tan bonito en los libros.", en: "In Moscow new metro stations are built, which are so beautifully written about in books." },
      ],
      microCheck: [
        {
          prompt: { es: "Corrige el error.", en: "Correct the error." },
          ru: "вижу свои старые друзья.",
          options: ["вижу своих старых друзей", "вижу свои старые друзья", "вижу свои старых друзей", "вижу своим старым друзьям"],
          answer: "вижу своих старых друзей",
          explanation: { es: "В. animado pl = Р.: «своих старых друзей» (-их/-ых/-ей).", en: "Acc. animate pl = gen.: «своих старых друзей»." },
          trap: { es: "Trampa: «свои старые друзья» (И.); animado → Р.", en: "Trap: nom.; animate → gen." },
        },
        {
          prompt: { es: "Corrige el error.", en: "Correct the error." },
          ru: "Если бы занимался, сдал экзамен.",
          options: ["Если бы занимался, сдал бы экзамен", "Если бы занимался, сдал экзамен", "Если занимался, сдал бы экзамен", "Если бы занимался, сдаст экзамен"],
          answer: "Если бы занимался, сдал бы экзамен",
          explanation: { es: "irreal → бы en AMBAS: «если бы занимался, сдал бы».", en: "irreal → бы in BOTH." },
          trap: { es: "Trampa: falta бы en apódosis; irreal exige бы en ambas.", en: "Trap: missing бы in apodosis." },
        },
        {
          prompt: { es: "Corrige el error.", en: "Correct the error." },
          ru: "Антон любит его девушку.",
          options: ["Антон любит свою девушку", "Антон любит его девушку", "Антон любит её девушку", "Антон любит их девушку"],
          answer: "Антон любит свою девушку",
          explanation: { es: "3.ª pers. → свой obligatorio: «свою девушку» (no «его» = de otro).", en: "3rd person → свой obligatory: «свою»." },
          trap: { es: "Trampa: «его» = de otro hombre; suya de Antón → свою.", en: "Trap: «его» = another's; → свою." },
        },
      ],
    },
  ],

  // ---------- 2. FÓRMULAS (consolidación del Libro 2) ----------
  formulas: [
    {
      id: "b2l7-f1",
      title: { es: "«6 casos × sg/pl» — paradigma maestro + preposición→caso", en: "«6 cases × sg/pl» — master paradigm + preposition→case" },
      patternRu: "{И./Р./Д./В./Т./П.} × {sg/pl} | {prep → caso}: в+В./П., к+Д., с+Т., от+Р., о+П.",
      pattern: {
        es: "paradigma maestro: 6 casos × singular/plural con terminaciones; mapa preposición→caso (в/на+В./П., к/по+Д., с+Т., от/из/для+Р., о+П., под/над/перед/за+Т.)",
        en: "master paradigm: 6 cases × singular/plural; preposition→case map",
      },
      slots: [
        { es: "6 casos sg+pl", en: "6 cases sg+pl" },
        { es: "prep → caso", en: "prep → case" },
      ],
      examples: [
        { ru: "Я живу в Москве и гуляю по её улицам, площадям и бульварам.", es: "Vivo en Moscú y paseo por sus calles, plazas y bulevares.", en: "I live in Moscow and walk along its streets, squares and boulevards." },
        { ru: "Я получил письмо от своего друга из Петербурга.", es: "Recibí una carta de mi amigo de Petersburgo.", en: "I received a letter from my friend from Petersburg." },
        { ru: "Перед нашим домом бассейн, а за домом фруктовый сад.", es: "Delante de nuestra casa hay una piscina, y detrás un huerto.", en: "In front of our house is a pool, and behind an orchard." },
      ],
    },
    {
      id: "b2l7-f2",
      title: { es: "«свой + который» (6 casos por función) + «движение+aspecto»", en: "«свой + который» + «motion+aspect»" },
      patternRu: "{свой oblig. 3.ª} | {который por función} | {идти/ходить, ехать/ездить + приставки СВ} | {НСВ proceso / СВ resultado}",
      pattern: {
        es: "свой obligatorio en 3.ª persona; который declinado por función (от которого, с которым, о котором); verbos de movimiento (идти/ходить, ехать/ездить + приставки при-/у-/вы-); aspecto НСВ proceso / СВ resultado",
        en: "свой obligatory in 3rd; который by function; motion verbs; aspect НСВ/СВ",
      },
      slots: [
        { es: "свой (3.ª oblig.)", en: "свой (3rd oblig.)" },
        { es: "который por función", en: "который by function" },
        { es: "movimiento + aspecto", en: "motion + aspect" },
      ],
      examples: [
        { ru: "Антон любит свою девушку, с которой танцевал на вечере.", es: "Antón quiere a su chica, con la que bailó en la fiesta.", en: "Anton loves his girl, with whom he danced at the party." },
        { ru: "Вчера я приехал в Москву и встретил друга, которого давно не видел.", es: "Ayer llegué a Moscú y encontré a un amigo a quien hacía tiempo no veía.", en: "Yesterday I arrived in Moscow and met a friend I hadn't seen for a long time." },
        { ru: "Каждую неделю я хожу в бассейн, а вчера прочитал книгу о Москве.", es: "Cada semana voy a la piscina, y ayer leí un libro sobre Moscú.", en: "Every week I go to the pool, and yesterday I read a book about Moscow." },
      ],
    },
    {
      id: "b2l7-f3",
      title: { es: "«oraciones complejas»: который + косвенная + если + хотя + чтобы", en: "«complex sentences»: который + reported + если + хотя + чтобы" },
      patternRu: "{который por función} | {косвенная: что/ли/чтобы} | {если real/irreal} | {хотя + indic.} | {чтобы + past}",
      pattern: {
        es: "который (por función); косвенная речь (что afirmativa, ли s/no, чтобы повелительное + cambio deíctico); condicional если (real futuro / irreal бы+pasado en ambas); concesivo хотя (+ indicativo); final чтобы (+ pasado subjuntivo)",
        en: "который; reported speech (что/ли/чтобы); conditional если; concessive хотя; purposive чтобы",
      },
      slots: [
        { es: "который / косвенная", en: "который / reported" },
        { es: "если / хотя / чтобы", en: "если / хотя / чтобы" },
      ],
      examples: [
        { ru: "Антон спросил Тома, куда он пойдёт сегодня вечером.", es: "Antón le preguntó a Tom adónde iría esa noche.", en: "Anton asked Tom where he would go that evening." },
        { ru: "Если бы я приехал в Москву, я бы гулял по улицам, хотя там всегда много людей.", es: "Si yo llegara a Moscú, pasearía por las calles, aunque siempre haya mucha gente.", en: "If I came to Moscow, I would walk along the streets, although there are always many people." },
        { ru: "Мой отец хочет, чтобы я получил высшее образование, чтобы потом хорошо работать.", es: "Mi padre quiere que yo reciba una educación superior, para después trabajar bien.", en: "My father wants me to get a higher education, to then work well." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 7 · consolidación integral del Libro 2 para el ТРКИ-B1",
      en: "Lesson 7 synthesis · integral consolidation of Book 2 for TRKI-B1",
    },
    paragraphs: [
      {
        es: "El Урок 7 es el ТЕСТ БАЗОВЫЙ УРОВЕНЬ (ТРКИ-B1): no introduce gramática nueva, sino que EXAMINA integralmente todo el sistema del Libro 2 (Уроки 1-6). El sistema completo: los SEIS casos del singular (Уроки 1-5) y del plural (Урок 6) como un paradigma unificado; свой (reflexivo, obligatorio en 3.ª) y который (relativo, declinado por función) en los seis casos; los verbos de movimiento (идти/ехать vs ходить/ездить + приставки СВ) con el aspecto НСВ/СВ (proceso vs resultado) y la oración обобщённо-личная (3.ª pl. = «se»); cinco tipos de oración compleja (который, косвенная речь что/ли/чтобы, condicional если real/irreal, concesivo хотя, final чтобы); y el mapa preposicional (preposición → caso).",
        en: "Lesson 7 is the TRKI-B1: no new grammar, but an integral EXAM of the entire Book 2 system. The complete system: the SIX cases (singular Lessons 1-5 + plural Lesson 6); свой and который in all six cases; motion verbs with aspect and generalized-personal; five complex sentence types; and the prepositional map.",
      },
      {
        es: "La idea-clave es la INTEGRACIÓN: ya no se aprenden terminaciones nuevas, sino que se ELIGE la correcta entre 12 paradigmas (6 casos × 2 números) en producción libre bajo presión de examen. El ТРКИ-B1 tiene cinco субтестов (Лексика/Грамматика 100 ítems, Аудирование 30, Чтение 40, Письмо ≥20 oraciones, Говорение 4 tareas) que evalúan todas las destrezas. Los errores típicos del hispanohablante a evitar: «вижу друзья» (debe «вижу друзей» В. animado=Р.), «был врач» (debe «был врачом» pasado→Т.), «писал с пером» (debe «писал пером» instrumento sin с), «если бы занимался, сдал» (falta «бы» en la apódosis), «он любит его девушку» (debe «свою» свой 3.ª obligatorio). Dominar el Libro 2 significa producir frases como «Если бы я приехал в Москву, я бы гулял по улицам, о которых так красиво пишут в книгах, хотя там всегда много людей, чтобы почувствовать атмосферу старого города».",
        en: "The key idea is INTEGRATION: no new endings, but CHOOSING the correct one among 12 paradigms in free production under exam pressure. The TRKI-B1 has five subtests. Typical Spanish-speaker errors to avoid: animate accusative, ser+instr. in past, instrument without с, бы in both clauses, свой obligatory in 3rd.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo ТРКИ-B1 · ¿qué caso, qué pronombre, qué aspecto, qué subordinada?", en: "TRKI-B1 algorithm · which case, pronoun, aspect, subordinate?" },
      intro: {
        es: "Sigue los 5 pasos para resolver cualquier ítem del Субтест 1 o construir cualquier frase del Урок 7.",
        en: "Follow the 5 steps to solve any Subtest 1 item or build any sentence.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Qué caso exige la preposición/verbo/pregunta?", en: "Which case does the preposition/verb/question require?" },
          guidance: { es: "Mapa preposición→caso: в/на+В.(dirección)/П.(estancia), к/по+Д., с+Т., от/из/для/без+Р., о+П., под/над/перед/за+Т., перед+Т./после+Р.", en: "Preposition→case map." },
          branches: [
            { id: "a1b1", label: { es: "preposición rige caso", en: "preposition governs" }, leadsTo: { es: "→ в+П., к+Д., с+Т., о+П.", en: "→ в+prep., к+dat., с+instr., о+prep." } },
            { id: "a1b2", label: { es: "verbo rige caso", en: "verb governs" }, leadsTo: { es: "→ В. (видеть), Д. (помочь), Р. (нет)", en: "→ acc./dat./gen." } },
          ],
          validation: { es: "✓ к→Д. «к другу»; с→Т. «с другом»; о→П. «о друге».", en: "✓ к→dat.; с→instr.; о→prep." },
        },
        {
          id: "a2", num: 2,
          question: { es: "Si es acusativo: ¿animado o inanimado?", en: "If accusative: animate or inanimate?" },
          guidance: { es: "Animado (personas/animales) → В.=Р. («друзей, москвичей»); inanimado (cosas) → В.=И. («города, улицы»).", en: "Animate → acc.=gen.; inanimate → acc.=nom." },
          branches: [
            { id: "a2b1", label: { es: "animado → Р.", en: "animate → gen." }, leadsTo: { es: "→ кого? каких? друзей", en: "→ друзей" } },
            { id: "a2b2", label: { es: "inanimado → И.", en: "inanimate → nom." }, leadsTo: { es: "→ что? какие? города", en: "→ города" } },
          ],
          validation: { es: "✓ «вижу друзей» (anim) vs «вижу города» (inanim).", en: "✓ «вижу друзей» vs «вижу города»." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Es posesivo de 3.ª persona o relativo?", en: "Is it a 3rd-person possessive or a relative?" },
          guidance: { es: "3.ª pers. posesivo → свой OBLIGATORIO («он любит свою девушку», no «его»); relativo → который por FUNCIÓN («с которым», «от которого»).", en: "3rd possessive → свой obligatory; relative → который by function." },
          branches: [
            { id: "a3b1", label: { es: "posesivo 3.ª", en: "possessive 3rd" }, leadsTo: { es: "→ свой (свою/своего/своих)", en: "→ свой" } },
            { id: "a3b2", label: { es: "relativo", en: "relative" }, leadsTo: { es: "→ который por función (с которым/от которого)", en: "→ который by function" } },
          ],
          validation: { es: "✓ «свою девушку»; «с которым говорил».", en: "✓ «свою»; «с которым»." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Qué aspecto (НСВ/СВ) y qué verbo de movimiento?", en: "Which aspect (НСВ/СВ) and which motion verb?" },
          guidance: { es: "Proceso/hábito → НСВ (читал, хожу); resultado puntual → СВ (прочитал, пришёл). Movimiento: идти/ехать (1 dir. ahora) vs ходить/ездить (ida/vuelta, hábito) + приставки СВ (при-/у-/вы-).", en: "Process/habit → НСВ; result → СВ. Motion: идти/ехать vs ходить/ездить + СВ prefixes." },
          branches: [
            { id: "a4b1", label: { es: "proceso/hábito", en: "process/habit" }, leadsTo: { es: "→ НСВ: читал, хожу", en: "→ НСВ" } },
            { id: "a4b2", label: { es: "resultado", en: "result" }, leadsTo: { es: "→ СВ: прочитал, пришёл", en: "→ СВ" } },
          ],
          validation: { es: "✓ «хожу каждую неделю» (НСВ) / «прочитал вчера» (СВ).", en: "✓ «хожу» (НСВ) / «прочитал» (СВ)." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Es subordinada? ¿Qué conector?", en: "Is it a subordinate? Which connector?" },
          guidance: { es: "Relativa → который (por función); косвенная → что (afirm.)/ли (s/no)/чтобы (повелит.); condicional → если real (fut.)/irreal (бы+past ambas); concesivo → хотя+indic.; final → чтобы+past.", en: "Relative → который; reported → что/ли/чтобы; conditional → если; concessive → хотя; purposive → чтобы." },
          branches: [
            { id: "a5b1", label: { es: "relativa/indirecta", en: "relative/reported" }, leadsTo: { es: "→ который / что·ли·чтобы", en: "→ который / что·ли·чтобы" } },
            { id: "a5b2", label: { es: "cond./conces./final", en: "cond./concess./purp." }, leadsTo: { es: "→ если / хотя / чтобы", en: "→ если / хотя / чтобы" } },
          ],
          validation: { es: "✓ «спросил, ли»; «если бы... бы»; «хотя знал»; «чтобы пришёл».", en: "✓ «ли»; «если бы... бы»; «хотя»; «чтобы»." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: 6 casos + preposición — «гулять по улицам Москвы»", en: "Basic: 6 cases + preposition" },
        level: "basic",
        steps: [
          { ru: "Туристы", es: "Los turistas", en: "Tourists" },
          { ru: "любят", es: "gustan de", en: "like" },
          { ru: "гулять", es: "pasear", en: "to walk" },
          { ru: "по", es: "por (Д.)", en: "along (dat.)" },
          { ru: "Тверской улице", es: "la calle Tverskaya (Д. f -е),", en: "Tverskaya street (dat.)," },
          { ru: "и читать", es: "y leer", en: "and to read" },
          { ru: "о", es: "sobre (П.)", en: "about (prep.)" },
          { ru: "памятниках Москвы.", es: "los monumentos de Moscú (П. pl -ах).", en: "the monuments of Moscow (prep. pl)." },
          { ru: "Туристы любят гулять по Тверской улице и читать о памятниках Москвы.", es: "A los turistas les gusta pasear por la calle Tverskaya y leer sobre los monumentos de Moscú.", en: "Tourists like to walk along Tverskaya street and read about the monuments of Moscow." },
        ],
        coloredExample: [
          { role: "noun", ru: "Туристы", gloss: { es: "los turistas (И. pl)", en: "tourists (nom. pl)" } },
          { role: "verb", ru: "любят", gloss: { es: "gustan de", en: "like" } },
          { role: "verb", ru: "гулять", gloss: { es: "pasear (inf.)", en: "to walk" } },
          { role: "prep", ru: "по", gloss: { es: "por (Д.)", en: "along (dat.)" } },
          { role: "noun", ru: "Тверской улице", gloss: { es: "calle Tverskaya (Д. f -е)", en: "Tverskaya (dat. f)" } },
          { role: "prep", ru: "о", gloss: { es: "sobre (П.)", en: "about (prep.)" } },
          { role: "noun", ru: "памятниках", gloss: { es: "monumentos (П. pl -ах)", en: "monuments (prep. pl)" } },
          { role: "noun", ru: "Москвы", gloss: { es: "de Moscú (Р. sg)", en: "of Moscow (gen.)" } },
        ],
        coloredExampleGloss: { es: "A los turistas les gusta pasear por la calle Tverskaya y leer sobre los monumentos de Moscú.", en: "Tourists like to walk along Tverskaya street and read about the monuments of Moscow." },
      },
      {
        id: "bc2",
        title: { es: "Medio: свой + который + movimiento + aspecto", en: "Medium: свой + который + motion + aspect" },
        level: "medium",
        steps: [
          { ru: "Вчера я приехал в Москву", es: "Ayer llegué a Moscú (СВ, приставка при- + в+В.),", en: "Yesterday I arrived in Moscow (СВ + в+acc.)," },
          { ru: "и встретил своего старого друга,", es: "y encontré a mi viejo amigo (В. anim=Р. + свой 3.ª),", en: "and met my old friend (acc. animate + свой)," },
          { ru: "которого давно не видел.", es: "a quien hacía tiempo no veía (который В.=Р. anim).", en: "whom I hadn't seen for a long time (который acc.=gen.)." },
          { ru: "Каждую неделю он ходит в бассейн,", es: "Cada semana él va a la piscina (ходить НСВ multidir., hábito),", en: "Every week he goes to the pool (ходить НСВ habit)," },
          { ru: "а вчера прочитал книгу о Москве.", es: "y ayer leyó un libro sobre Moscú (СВ resultado + о+П.).", en: "and yesterday read a book about Moscow (СВ result + о+prep.)." },
          { ru: "Вчера я приехал в Москву и встретил своего старого друга, которого давно не видел. Каждую неделю он ходит в бассейн, а вчера прочитал книгу о Москве.", es: "Ayer llegué a Moscú y encontré a mi viejo amigo, a quien hacía tiempo no veía. Cada semana él va a la piscina, y ayer leyó un libro sobre Moscú.", en: "Yesterday I arrived in Moscow and met my old friend whom I hadn't seen for a long time. Every week he goes to the pool, and yesterday read a book about Moscow." },
        ],
        coloredExample: [
          { role: "verb", ru: "приехал", gloss: { es: "llegué (СВ, при- + в+В.)", en: "arrived (СВ)" } },
          { role: "prep", ru: "в Москву", gloss: { es: "a Moscú (в + В.)", en: "to Moscow (в + acc.)" } },
          { role: "verb", ru: "встретил", gloss: { es: "encontré (СВ)", en: "met" } },
          { role: "pron", ru: "своего старого друга", gloss: { es: "a mi viejo amigo (В. anim=Р. + свой 3.ª)", en: "my old friend (acc.=gen. + свой)" } },
          { role: "prep", ru: "которого", gloss: { es: "a quien (который В.=Р. anim)", en: "whom (который acc.=gen.)" } },
          { role: "verb", ru: "ходит", gloss: { es: "va (ходить НСВ multidir., hábito)", en: "goes (ходить НСВ)" } },
          { role: "prep", ru: "в бассейн", gloss: { es: "a la piscina (в + В.)", en: "to the pool" } },
          { role: "verb", ru: "прочитал", gloss: { es: "leyó (СВ resultado)", en: "read (СВ)" } },
          { role: "prep", ru: "о Москве", gloss: { es: "sobre Moscú (о + П.)", en: "about Moscow (о + prep.)" } },
        ],
        coloredExampleGloss: { es: "Ayer llegué a Moscú y encontré a mi viejo amigo, a quien hacía tiempo no veía. Cada semana él va a la piscina, y ayer leyó un libro sobre Moscú.", en: "Yesterday I arrived in Moscow and met my old friend whom I hadn't seen for a long time. Every week he goes to the pool, and yesterday read a book about Moscow." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: который + косвенная + irreal + хотя + чтобы (cierre del Libro 2)", en: "Advanced: который + reported + irreal + хотя + чтобы" },
        level: "advanced",
        steps: [
          { ru: "Мой друг,", es: "Mi amigo,", en: "My friend," },
          { ru: "который работает врачом,", es: "que trabaja como médico (который И. + работать+Т.),", en: "who works as a doctor," },
          { ru: "сказал мне,", es: "me dijo (косвенная),", en: "told me," },
          { ru: "что если бы я приехал в Москву,", es: "que si yo llegara a Moscú (что + если бы+past irreal),", en: "that if I came to Moscow," },
          { ru: "я бы гулял по улицам,", es: "pasearía por las calles (бы+past + по+Д. pl),", en: "I would walk along the streets," },
          { ru: "о которых так красиво пишут в книгах,", es: "de las que se escribe tan bonito en los libros (который П. pl + обобщ.-личн.),", en: "which are so beautifully written about in books," },
          { ru: "хотя там всегда много людей,", es: "aunque siempre haya mucha gente (хотя + indic.),", en: "although there are always many people," },
          { ru: "чтобы почувствовать атмосферу старого города.", es: "para sentir la atmósfera de la ciudad vieja (чтобы + inf. final).", en: "to feel the atmosphere of the old city." },
          { ru: "Мой друг, который работает врачом, сказал мне, что если бы я приехал в Москву, я бы гулял по улицам, о которых так красиво пишут в книгах, хотя там всегда много людей, чтобы почувствовать атмосферу старого города.", es: "Mi amigo, que trabaja como médico, me dijo que si yo llegara a Moscú, pasearía por las calles de las que se escribe tan bonito en los libros, aunque siempre haya mucha gente, para sentir la atmósfera de la ciudad vieja.", en: "My friend, who works as a doctor, told me that if I came to Moscow, I would walk along the streets that are so beautifully written about in books, although there are always many people, to feel the atmosphere of the old city." },
        ],
        coloredExample: [
          { role: "noun", ru: "Мой друг", gloss: { es: "mi amigo (И.)", en: "my friend" } },
          { role: "prep", ru: "который работает врачом", gloss: { es: "que trabaja como médico (который И. + работать+Т.)", en: "who works as a doctor" } },
          { role: "verb", ru: "сказал", gloss: { es: "dijo (косвенная)", en: "told" } },
          { role: "connector", ru: "что", gloss: { es: "que (косвенная)", en: "that (reported)" } },
          { role: "connector", ru: "если бы я приехал", gloss: { es: "si yo llegara (если бы + past irreal)", en: "if I came (irreal)" } },
          { role: "prep", ru: "в Москву", gloss: { es: "a Moscú (в + В.)", en: "to Moscow" } },
          { role: "verb", ru: "я бы гулял", gloss: { es: "pasearía (бы + past)", en: "I would walk" } },
          { role: "prep", ru: "по улицам", gloss: { es: "por las calles (по + Д. pl)", en: "along the streets" } },
          { role: "prep", ru: "о которых", gloss: { es: "de las que (который П. pl)", en: "about which (который prep. pl)" } },
          { role: "verb", ru: "пишут", gloss: { es: "se escribe (обобщ.-личн. НСВ)", en: "are written (generalized)" } },
          { role: "prep", ru: "в книгах", gloss: { es: "en los libros (в + П. pl)", en: "in books" } },
          { role: "connector", ru: "хотя", gloss: { es: "aunque (concesivo)", en: "although" } },
          { role: "connector", ru: "чтобы почувствовать", gloss: { es: "para sentir (чтобы + inf. final)", en: "to feel (purposive)" } },
        ],
        coloredExampleGloss: { es: "Mi amigo, que trabaja como médico, me dijo que si yo llegara a Moscú, pasearía por las calles de las que se escribe tan bonito en los libros, aunque siempre haya mucha gente, para sentir la atmósfera de la ciudad vieja.", en: "My friend, who works as a doctor, told me that if I came to Moscow, I would walk along the streets that are so beautifully written about in books, although there are always many people, to feel the atmosphere of the old city." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (repaso integral por temas) ----------
  exercises: {
    themes: [
      {
        id: "ex-review-cases",
        title: { es: "Repaso · 6 casos (sg+pl) + preposición → caso", en: "Review · 6 cases + preposition → case" },
        desc: { es: "Paradigma maestro: И./Р./Д./В./Т./П. en sg y pl; mapa preposición→caso.", en: "Master paradigm + preposition→case map." },
        items: [
          {
            kind: "choice", id: "ex-rc-c1",
            context: { es: "Calle de Moscú (Д. sg f).", en: "Street of Moscow (dat. sg f)." },
            sentenceRu: "Туристы любят гулять по Тверской ___.",
            sentence: { es: "A los turistas les gusta pasear por la Tverskaya ___.", en: "Tourists like to walk along the Tverskaya ___." },
            options: ["улице", "улица", "улицу", "улицей"],
            answer: "улице",
            explanation: { es: "по → Д. singular femenino: «улице» (-е).", en: "по → dative singular feminine: «улице»." },
          },
          {
            kind: "fill", id: "ex-rc-f1",
            ruTemplate: "Я живу в ___, который называется Москва. (город, П. sg m)",
            answer: "городе",
            hint: { es: "в + П. (estancia): «в городе» (-е).", en: "в + prepositional: «в городе»." },
            options: ["городе", "город", "городу", "городом"],
          },
          {
            kind: "choice", id: "ex-rc-c2",
            context: { es: "Sobre los monumentos (П. pl).", en: "About the monuments (prep. pl)." },
            sentenceRu: "Я люблю читать о памятниках и ___.",
            sentence: { es: "Me gusta leer sobre monumentos y ___.", en: "I like to read about monuments and ___." },
            options: ["площадях", "площади", "площадей", "площадям"],
            answer: "площадях",
            explanation: { es: "П. plural: «площадях» (-ях); о + П.", en: "Prep plural: «площадях»; о + prepositional" },
          },
          {
            kind: "error", id: "ex-rc-e1",
            sentenceRu: "Я получил письмо от свой школьной подруги.",
            errorWord: "от свой",
            fixWord: "от своей",
            explanation: { es: "от → Р. singular femenino: «от своей» (-ей); свой se declina.", en: "от → genitive singular feminine: «от своей»." },
          },
          {
            kind: "translate", id: "ex-rc-t1",
            es: "Vivo en Moscú y paseo por sus calles, plazas y bulevares.",
            answer: "Я живу в Москве и гуляю по её улицам, площадям и бульварам.",
            accept: ["я живу в москве и гуляю по её улицам, площадям и бульварам", "я живу в москве и гуляю по её улицам, площадям и бульварам."],
            hint: { es: "в+П. «в Москве» + по+Д. plural «по улицам, площадям, бульварам».", en: "в+prepositional + по+dative plural." },
          },
          {
            kind: "order", id: "ex-rc-o1",
            words: ["Я", "получил", "письмо", "от", "своей", "подруги"],
            sentence: { es: "Recibí una carta de mi amiga.", en: "I received a letter from my friend." },
          },
        ],
      },
      {
        id: "ex-review-svoj-kotoryj",
        title: { es: "Repaso · свой (3.ª oblig.) + который (por función)", en: "Review · свой + который" },
        desc: { es: "свой obligatorio en 3.ª; который declinado por función.", en: "свой obligatory in 3rd; который by function." },
        items: [
          {
            kind: "choice", id: "ex-rs-c1",
            context: { es: "Antón quiere a su chica (свой, В. anim f).", en: "Anton loves his girl (свой, acc. anim f)." },
            sentenceRu: "Антон любит ___ девушку.",
            sentence: { es: "Antón quiere a ___ chica.", en: "Anton loves ___ girl." },
            options: ["свою", "свой", "его", "своего"],
            answer: "свою",
            explanation: { es: "свой В. femenino singular (3.ª oblig.): «свою» (-ю).", en: "свой accusative feminine singular (3rd oblig.): «свою»." },
          },
          {
            kind: "fill", id: "ex-rs-f1",
            ruTemplate: "Это друг, с ___ я говорил вчера. (который, Т. m sg)",
            answer: "которым",
            hint: { es: "с → Т. masculino singular: «с которым» (-ым).", en: "с → instrumental masculine singular: «с которым»." },
            options: ["которым", "который", "которого", "которому"],
          },
          {
            kind: "choice", id: "ex-rs-c2",
            context: { es: "Amigo a quien escribo (который Д. m).", en: "Friend to whom I write (который dat. m)." },
            sentenceRu: "Расскажи мне о друге, ___ ты пишешь письмо.",
            sentence: { es: "Háblame del amigo a ___ que escribes.", en: "Tell me about the friend ___ you write to." },
            options: ["которому", "который", "которого", "которым"],
            answer: "которому",
            explanation: { es: "кому? → Д. masculino singular: «которому» (-ому).", en: "кому? → dative masculine singular: «которому»." },
          },
          {
            kind: "error", id: "ex-rs-e1",
            sentenceRu: "Антон читает его книгу о Москве.",
            errorWord: "его",
            fixWord: "свою",
            explanation: { es: "3.ª pers. → свой oblig.: «свою книгу» (no «его» = de otro).", en: "3rd person → свой: «свою»." },
          },
          {
            kind: "translate", id: "ex-rs-t1",
            es: "Antón quiere a su chica, con la que bailó en la fiesta.",
            answer: "Антон любит свою девушку, с которой он танцевал на вечере.",
            accept: ["антон любит свою девушку, с которой он танцевал на вечере", "антон любит свою девушку, с которой он танцевал на вечере."],
            hint: { es: "свой В. femenino «свою» + с+Т. femenino «с которой».", en: "свой accusative feminine + с+instrumental feminine." },
          },
        ],
      },
      {
        id: "ex-review-movement-aspect",
        title: { es: "Repaso · movimiento + aspecto НСВ/СВ + обобщённо-личное", en: "Review · motion + aspect + generalized-personal" },
        desc: { es: "идти/ходить, ехать/ездить + приставки СВ; НСВ proceso / СВ resultado; 3.ª pl. impersonal.", en: "Motion verbs + aspect + impersonal." },
        items: [
          {
            kind: "choice", id: "ex-rm-c1",
            context: { es: "Cada semana voy a la piscina (hábito, a pie).", en: "Every week I go to the pool (habit, on foot)." },
            sentenceRu: "Каждую неделю я ___ в бассейн.",
            sentence: { es: "Cada semana ___ a la piscina.", en: "Every week I ___ to the pool." },
            options: ["хожу", "иду", "прихожу", "езжу"],
            answer: "хожу",
            explanation: { es: "hábito + a pie → ходить НСВ: «хожу».", en: "habit + on foot → ходить: «хожу»." },
          },
          {
            kind: "fill", id: "ex-rm-f1",
            ruTemplate: "Вчера я ___ книгу о Москве. (прочитать, СВ past m)",
            answer: "прочитал",
            hint: { es: "resultado puntual → СВ past: «прочитал».", en: "concrete result → СВ past: «прочитал»." },
            options: ["прочитал", "читал", "буду читать", "прочитаю"],
          },
          {
            kind: "choice", id: "ex-rm-c2",
            context: { es: "En los periódicos se escribe (обобщённо-личн.).", en: "In newspapers it is written (generalized-personal)." },
            sentenceRu: "В газетах ___ о проблемах города.",
            sentence: { es: "En los periódicos ___ sobre los problemas de la ciudad.", en: "In newspapers ___ about the city's problems." },
            options: ["пишут", "пишется", "написали", "напишут"],
            answer: "пишут",
            explanation: { es: "impersonal НСВ 3.ª persona plural sin -ся: «пишут».", en: "impersonal НСВ 3rd person plural no -ся: «пишут»." },
          },
          {
            kind: "error", id: "ex-rm-e1",
            sentenceRu: "Вчера я читал книгу и прочитал её весь вечер.",
            errorWord: "читал книгу и прочитал её",
            fixWord: "читал книгу весь вечер",
            explanation: { es: "proceso durativo «весь вечер» → НСВ «читал» (no «прочитал» СВ resultado).", en: "durative process «all evening» → НСВ «читал»." },
          },
          {
            kind: "translate", id: "ex-rm-t1",
            es: "Ayer llegué a Moscú y encontré a un amigo a quien hacía tiempo no veía.",
            answer: "Вчера я приехал в Москву и встретил друга, которого давно не видел.",
            accept: ["вчера я приехал в москву и встретил друга, которого давно не видел", "вчера я приехал в москву и встретил друга, которого давно не видел."],
            hint: { es: "приехать СВ + в+В. + В. anim «друга» + который В.=Р.", en: "СВ + в+accusative + accusative animate + который accusative=genitive" },
          },
        ],
      },
      {
        id: "ex-review-complex-sentences",
        title: { es: "Repaso · oraciones complejas (который + косвенная + если + хотя + чтобы)", en: "Review · complex sentences" },
        desc: { es: "который por función; косвенная что/ли/чтобы; если real/irreal; хотя; чтобы+past.", en: "который; reported что/ли/чтобы; если; хотя; чтобы." },
        items: [
          {
            kind: "choice", id: "ex-rk-c1",
            context: { es: "Antón preguntó a Tom si vendría (косвенная s/no).", en: "Anton asked Tom if he would come (reported yes/no)." },
            sentenceRu: "Антон спросил Тома, ___ он придёт вечером.",
            sentence: { es: "Antón preguntó a Tom ___ vendría por la tarde.", en: "Anton asked Tom ___ he would come in the evening." },
            options: ["ли", "что", "чтобы", "если"],
            answer: "ли",
            explanation: { es: "interrogativa total → «ли».", en: "yes/no question → «ли»." },
          },
          {
            kind: "fill", id: "ex-rk-f1",
            ruTemplate: "Если бы я ___ в Москву, я бы гулял по улицам. (приехать, past m)",
            answer: "приехал",
            hint: { es: "irreal → бы + pasado: «если бы приехал».", en: "irreal → бы + past: «приехал»." },
            options: ["приехал", "приеду", "приезжает", "приезжал бы"],
          },
          {
            kind: "choice", id: "ex-rk-c2",
            context: { es: "Mi padre quiere que yo reciba educación (deseo).", en: "My father wants me to get education (desire)." },
            sentenceRu: "Мой отец хочет, ___ я получил высшее образование.",
            sentence: { es: "Mi padre quiere ___ yo reciba educación superior.", en: "My father wants ___ I get higher education." },
            options: ["чтобы", "что", "ли", "если"],
            answer: "чтобы",
            explanation: { es: "deseo → «чтобы» + pasado: «чтобы я получил».", en: "desire → «чтобы» + past." },
          },
          {
            kind: "error", id: "ex-rk-e1",
            sentenceRu: "Мы заблудились, что уже неплохо знали город.",
            errorWord: "что",
            fixWord: "хотя",
            explanation: { es: "concesivo → «хотя» + indic.: «, хотя знали».", en: "concessive → «хотя»." },
          },
          {
            kind: "translate", id: "ex-rk-t1",
            es: "Si yo llegara a Moscú, pasearía por las calles, aunque siempre haya gente.",
            answer: "Если бы я приехал в Москву, я бы гулял по улицам, хотя там всегда много людей.",
            accept: ["если бы я приехал в москву, я бы гулял по улицам, хотя там всегда много людей", "если бы я приехал в москву, я бы гулял по улицам, хотя там всегда много людей."],
            hint: { es: "irreal «если бы приехал... бы гулял» + concesivo «хотя».", en: "irreal + concessive хотя." },
          },
        ],
      },
      {
        id: "ex-review-trki-errors",
        title: { es: "Repaso · errores típicos del hispanohablante (ТРКИ-B1)", en: "Review · typical Spanish-speaker errors (TRKI-B1)" },
        desc: { es: "В. animado, ser+Т., instrumento sin с, бы ambas, свой 3.ª.", en: "Animate acc., ser+instr., instrument without с, бы both, свой 3rd." },
        items: [
          {
            kind: "choice", id: "ex-rt-c1",
            context: { es: "Corrige: «вижу свои старые друзья» (В. animado).", en: "Fix: «вижу свои старые друзья» (acc. animate)." },
            sentenceRu: "Я вижу свои старые школьные ___.",
            sentence: { es: "Veo a mis viejos ___ del colegio.", en: "I see my old school ___." },
            options: ["друзей", "друзья", "друзьям", "друзьях"],
            answer: "друзей",
            explanation: { es: "В. animado plural = Р.: «друзей» (-ей).", en: "Acc animate plural = genitive: «друзей»." },
          },
          {
            kind: "fill", id: "ex-rt-f1",
            ruTemplate: "Мой друг был ___, а теперь работает инженером. (студент, Т. m)",
            answer: "студентом",
            hint: { es: "был → Т. masculino: «студентом» (-ом); presente «— студент».", en: "был → instrumental masculine: «студентом»." },
            options: ["студентом", "студент", "студента", "студенту"],
          },
          {
            kind: "choice", id: "ex-rt-c2",
            context: { es: "Corrige: «писал с пером» (instrumento).", en: "Fix: «писал с пером» (instrument)." },
            sentenceRu: "Пушкин писал стихи ___ гусиным пером.",
            sentence: { es: "Pushkin escribía los poemas ___ pluma de ganso.", en: "Pushkin wrote poems ___ a goose quill." },
            options: ["—", "с", "со", "из"],
            answer: "—",
            explanation: { es: "instrumento → Т. sin «с»: «писал гусиным пером».", en: "instrument → instrumental without «с»." },
          },
          {
            kind: "error", id: "ex-rt-e1",
            sentenceRu: "Если бы я занимался, я сдал экзамен.",
            errorWord: "я сдал экзамен",
            fixWord: "я сдал бы экзамен",
            explanation: { es: "irreal → бы en AMBAS: «если бы занимался, сдал бы».", en: "irreal → бы in BOTH." },
          },
          {
            kind: "translate", id: "ex-rt-t1",
            es: "Antón quiere a su chica (suya, de Antón).",
            answer: "Антон любит свою девушку.",
            accept: ["антон любит свою девушку", "антон любит свою девушку."],
            hint: { es: "3.ª pers. → свой oblig. «свою» (no «его»).", en: "3rd person → свой obligatory." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas — repaso integral del Libro 2) ----------
  lessonTest: {
    title: { es: "Test Урок 7 · ТРКИ-B1 (repaso integral del Libro 2)", en: "Lesson 7 Test · TRKI-B1 (integral review of Book 2)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado) que mezclan TODA la gramática del Libro 2: 6 casos (sg+pl), свой, который, movimiento, aspecto НСВ/СВ, обобщённо-личное, косвенная речь, если/хотя/чтобы. Ordenadas por dificultad. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions mixing ALL the grammar of Book 2. Ordered by difficulty. At the end, a diagnosis.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (casos, свой, который, movimiento, aspecto, conectores) ═══════
      { id: "t1", difficulty: "easy", category: "gen",
        prompt: { es: "Р. sg m: «письмо от ___» (друг).", en: "Gen sg m: «письмо от ___» (друг)." },
        answer: "друга",
        trap: { es: "от → Р. singular masculino: «друга» (-а).", en: "от → genitive singular masculine: «друга»." } },
      { id: "t2", difficulty: "easy", category: "dat",
        prompt: { es: "Д. sg f: «гулять по ___» (улица).", en: "Dat sg f: «гулять по ___» (улица)." },
        answer: "улице",
        trap: { es: "по → Д. singular femenino: «улице» (-е).", en: "по → dative singular feminine: «улице»." } },
      { id: "t3", difficulty: "easy", category: "prep",
        prompt: { es: "П. sg m (estancia): «жить в ___» (город).", en: "Prep sg m (location): «жить в ___» (город)." },
        answer: "городе",
        trap: { es: "в + П. (где?): «в городе» (-е).", en: "в + prepositional: «в городе»." } },
      { id: "t4", difficulty: "easy", category: "acc",
        prompt: { es: "В. animado sg m: «вижу ___» (друг).", en: "Acc animate sg m: «вижу ___» (друг)." },
        answer: "друга",
        trap: { es: "В. animado = Р. singular masculino: «друга» (-а).", en: "Acc animate = genitive: «друга»." } },
      { id: "t5", difficulty: "easy", category: "instr",
        prompt: { es: "Т. sg f: «танцевал с ___» (девушка).", en: "Instr sg f: «танцевал с ___» (девушка)." },
        answer: "девушкой",
        trap: { es: "с → Т. singular femenino: «девушкой» (-ой).", en: "с → instrumental singular feminine: «девушкой»." } },
      { id: "t6", difficulty: "easy", category: "svoj",
        prompt: { es: "свой В. f sg (3.ª): «любит ___ девушку».", en: "свой acc. f sg (3rd): «любит ___ девушку»." },
        answer: "свою",
        trap: { es: "3.ª → свой oblig.: «свою» (-ю); no «его».", en: "3rd → свой: «свою»." } },
      { id: "t7", difficulty: "easy", category: "kotoryj",
        prompt: { es: "с + который Т. m sg: «друг, с ___ говорил».", en: "с + который instr. m sg: «друг, с ___ говорил»." },
        answer: "которым",
        trap: { es: "с → Т. masculino singular: «с которым» (-ым).", en: "с → instrumental: «с которым»." } },
      { id: "t8", difficulty: "easy", category: "motion",
        prompt: { es: "movimiento hábito (a pie): «___ в бассейн каждую неделю» (ходить).", en: "motion habit (on foot): «___ в бассейн каждую неделю» (ходить)." },
        answer: "хожу",
        trap: { es: "hábito + a pie → ходить НСВ: «хожу».", en: "habit + on foot → ходить: «хожу»." } },
      { id: "t9", difficulty: "easy", category: "aspect",
        prompt: { es: "СВ past resultado: «вчера ___ книгу» (прочитать).", en: "СВ past result: «вчера ___ книгу» (прочитать)." },
        answer: "прочитал",
        trap: { es: "resultado puntual → СВ past: «прочитал».", en: "result → СВ past: «прочитал»." } },
      { id: "t10", difficulty: "easy", category: "connector",
        prompt: { es: "косвенная s/no: «спросил, ___ придёт» (¿vendrá?).", en: "reported yes/no: «спросил, ___ придёт» (will he come?)." },
        answer: "ли",
        trap: { es: "interrogativa total → «ли».", en: "yes/no → «ли»." } },
      { id: "t11", difficulty: "easy", category: "connector",
        prompt: { es: "irreal: «Если бы я ___ в Москву» (приехать, past m).", en: "irreal: «Если бы я ___ в Москву» (приехать, past m)." },
        answer: "приехал",
        trap: { es: "irreal → бы + pasado: «приехал».", en: "irreal → бы + past: «приехал»." } },
      { id: "t12", difficulty: "easy", category: "connector",
        prompt: { es: "concesivo: «Заблудились, ___ знали город».", en: "concessive: «Заблудились, ___ знали город»." },
        answer: "хотя",
        trap: { es: "concesiva 2.ª pos.: «, хотя знали».", en: "concessive 2nd pos.: «, хотя»." } },

      // ═══════ 13‑25 · MEDIO (translate, corrección, contraste) ═══════
      { id: "t13", difficulty: "medium", category: "gen",
        prompt: { es: "Traduce: «Recibí una carta de mi amiga del colegio.»", en: "Translate: «I received a letter from my school friend.»" },
        answer: "Я получил письмо от своей школьной подруги.",
        accept: ["я получил письмо от своей школьной подруги", "я получил письмо от своей школьной подруги."],
        trap: { es: "от → Р. femenino: «от своей школьной подруги» (-ей/-ой/-и).", en: "от → genitive feminine." } },
      { id: "t14", difficulty: "medium", category: "plural",
        prompt: { es: "П. pl m: «читать о ___ Москвы» (памятники).", en: "Prep pl m: «читать о ___ Москвы» (памятники)." },
        answer: "памятниках",
        trap: { es: "П. plural: «памятниках» (-ах); о + П.", en: "Prep plural: «памятниках»." } },
      { id: "t15", difficulty: "medium", category: "acc",
        prompt: { es: "В. animado pl: «встретил своих старых ___» (друзья).", en: "Acc animate pl: «встретил своих старых ___» (друзья)." },
        answer: "друзей",
        trap: { es: "В. animado = Р. plural: «друзей» (-ей).", en: "Acc animate = genitive plural: «друзей»." } },
      { id: "t16", difficulty: "medium", category: "acc",
        prompt: { es: "Corrige (В. animado): «Я вижу свои старые школьные друзья.»", en: "Fix (acc. animate): «Я вижу свои старые школьные друзья.»" },
        answer: "Я вижу своих старых школьных друзей.",
        accept: ["я вижу своих старых школьных друзей", "я вижу своих старых школьных друзей."],
        trap: { es: "В. animado plural = Р.: «своих старых друзей».", en: "Acc animate plural = genitive" } },
      { id: "t17", difficulty: "medium", category: "instr",
        prompt: { es: "Corrige (ser+Т.): «Мой друг был врач, а теперь работает инженер.»", en: "Fix (ser+instr.): «Мой друг был врач, а теперь работает инженер.»" },
        answer: "Мой друг был врачом, а теперь работает инженером.",
        accept: ["мой друг был врачом, а теперь работает инженером", "мой друг был врачом, а теперь работает инженером."],
        trap: { es: "был/работать → Т.: «врачом», «инженером».", en: "был/работать → instrumental" } },
      { id: "t18", difficulty: "medium", category: "instr",
        prompt: { es: "Corrige (instrumento): «Пушкин писал стихи с гусиным пером.»", en: "Fix (instrument): «Пушкин писал стихи с гусиным пером.»" },
        answer: "Пушкин писал стихи гусиным пером.",
        accept: ["пушкин писал стихи гусиным пером", "пушкин писал стихи гусиным пером."],
        trap: { es: "instrumento → Т. sin «с»: «гусиным пером».", en: "instrument → instrumental without «с»." } },
      { id: "t19", difficulty: "medium", category: "svoj",
        prompt: { es: "Traduce: «Antón quiere a su chica, con la que bailó en la fiesta.»", en: "Translate: «Anton loves his girl, with whom he danced at the party.»" },
        answer: "Антон любит свою девушку, с которой он танцевал на вечере.",
        accept: ["антон любит свою девушку, с которой он танцевал на вечере", "антон любит свою девушку, с которой он танцевал на вечере."],
        trap: { es: "свой В. femenino «свою» + с+Т. femenino «с которой».", en: "свой accusative feminine + с+instrumental feminine." } },
      { id: "t20", difficulty: "medium", category: "motion",
        prompt: { es: "Traduce: «Cada semana voy a la piscina y al centro.»", en: "Translate: «Every week I go to the pool and to the center.»" },
        answer: "Каждую неделю я хожу в бассейн и езжу в центр.",
        accept: ["каждую неделю я хожу в бассейн и езжу в центр", "каждую неделю я хожу в бассейн и езжу в центр."],
        trap: { es: "hábito a pie → хожу; hábito en transporte → езжу.", en: "habit on foot → хожу; by transport → езжу." } },
      { id: "t21", difficulty: "medium", category: "aspect",
        prompt: { es: "Corrige (impersonal): «В газетах пишется о проблемах.»", en: "Fix (impersonal): «В газетах пишется о проблемах.»" },
        answer: "В газетах пишут о проблемах.",
        accept: ["в газетах пишут о проблемах", "в газетах пишут о проблемах."],
        trap: { es: "impersonal sin -ся: «пишут».", en: "impersonal without -ся: «пишут»." } },
      { id: "t22", difficulty: "medium", category: "connector",
        prompt: { es: "Traduce: «Antón le preguntó a Tom adónde iría esa noche.»", en: "Translate: «Anton asked Tom where he would go that evening.»" },
        answer: "Антон спросил Тома, куда он пойдёт сегодня вечером.",
        accept: ["антон спросил тома, куда он пойдёт сегодня вечером", "антон спросил тома, куда он пойдёт сегодня вечером."],
        trap: { es: "косвенная parcial: «спросил, куда он пойдёт».", en: "reported wh: «спросил, куда»." } },
      { id: "t23", difficulty: "medium", category: "connector",
        prompt: { es: "Traduce: «Si mi amigo aprueba los exámenes, entrará en el instituto.»", en: "Translate: «If my friend passes the exams, he will enter the institute.»" },
        answer: "Если мой друг сдаст экзамены, то он поступит в институт.",
        accept: ["если мой друг сдаст экзамены, то он поступит в институт", "если мой друг сдаст экзамены, то он поступит в институт."],
        trap: { es: "cond. real → futuro en ambas: «сдаст... поступит».", en: "real cond. → future in both." } },
      { id: "t24", difficulty: "medium", category: "connector",
        prompt: { es: "deseo: «хочу, ___ ты приехал» (conector).", en: "desire: «хочу, ___ ты приехал» (connector)." },
        answer: "чтобы",
        trap: { es: "deseo → «чтобы» + pasado.", en: "desire → «чтобы» + past." } },
      { id: "t25", difficulty: "medium", category: "kotoryj",
        prompt: { es: "от + который Р. pl: «друзья, от ___ письма».", en: "от + который gen. pl: «друзья, от ___ письма»." },
        answer: "которых",
        trap: { es: "от → Р. plural: «от которых» (-их).", en: "от → genitive plural: «от которых»." } },

      // ═══════ 26‑35 · AVANZADO (cadenas, translate completos, orden) ═══════
      { id: "t26", difficulty: "hard", category: "gen",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Я получил письмо от своей школьной подруги.",
        accept: ["я получил письмо от своей школьной подруги", "я получил письмо от своей школьной подруги."],
        words: ["Я", "получил", "письмо", "от", "своей", "школьной", "подруги"],
        trap: { es: "от → Р. femenino: «от своей школьной подруги».", en: "от → genitive feminine." } },
      { id: "t27", difficulty: "hard", category: "acc",
        prompt: { es: "Traduce: «Ayer llegué a Moscú y encontré a un amigo a quien hacía tiempo no veía.»", en: "Translate: «Yesterday I arrived in Moscow and met a friend I hadn't seen for a long time.»" },
        answer: "Вчера я приехал в Москву и встретил друга, которого давно не видел.",
        accept: ["вчера я приехал в москву и встретил друга, которого давно не видел", "вчера я приехал в москву и встретил друга, которого давно не видел."],
        trap: { es: "приехать СВ + в+В. + В. anim «друга» + который В.=Р. «которого».", en: "СВ + в+accusative + accusative animate + который accusative=genitive" } },
      { id: "t28", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Si yo llegara a Moscú, pasearía por sus calles y plazas.»", en: "Translate: «If I came to Moscow, I would walk along its streets and squares.»" },
        answer: "Если бы я приехал в Москву, я бы гулял по её улицам и площадям.",
        accept: ["если бы я приехал в москву, я бы гулял по её улицам и площадям", "если бы я приехал в москву, я бы гулял по её улицам и площадям."],
        trap: { es: "irreal бы+past ambas + по+Д. plural «по улицам, площадям».", en: "irreal бы+past both + по+dative plural." } },
      { id: "t29", difficulty: "hard", category: "connector",
        prompt: { es: "Corrige (irreal, falta бы): «Если бы занимался, сдал экзамен хорошо.»", en: "Fix (irreal, missing бы): «Если бы занимался, сдал экзамен хорошо.»" },
        answer: "Если бы занимался, то сдал бы экзамен хорошо.",
        accept: ["если бы занимался, то сдал бы экзамен хорошо", "если бы занимался, то сдал бы экзамен хорошо.", "если бы занимался, сдал бы экзамен хорошо", "если бы занимался, сдал бы экзамен хорошо."],
        trap: { es: "irreal → бы en AMBAS: «если бы... сдал бы».", en: "irreal → бы in BOTH." } },
      { id: "t30", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Mi amigo, que trabaja como médico, me dijo que si yo llegara a Moscú, pasearía por las calles que se describen en los libros.»", en: "Translate: «My friend, who works as a doctor, told me that if I came to Moscow, I would walk along the streets described in books.»" },
        answer: "Мой друг, который работает врачом, сказал мне, что если бы я приехал в Москву, я бы гулял по улицам, которые описывают в книгах.",
        accept: ["мой друг, который работает врачом, сказал мне, что если бы я приехал в москву, я бы гулял по улицам, которые описывают в книгах", "мой друг, который работает врачом, сказал мне, что если бы я приехал в москву, я бы гулял по улицам, которые описывают в книгах."],
        trap: { es: "который И. + работать+Т. «врачом» + косвенная «что» + irreal «если бы... бы» + который И. + обобщ.-личн. «описывают».", en: "который + работать+instrumental + reported + irreal + который + generalized." } },
      { id: "t31", difficulty: "hard", category: "aspect",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Московский университет основали в 1755 году.",
        accept: ["московский университет основали в 1755 году", "московский университет основали в 1755 году."],
        words: ["Московский", "университет", "основали", "в", "1755", "году"],
        trap: { es: "impersonal СВ past: «основали» (-ли).", en: "impersonal СВ past: «основали»." } },
      { id: "t32", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Aunque hacía frío y llovía, se reunió mucha gente en el estadio.»", en: "Translate: «Although it was cold and rainy, many people gathered at the stadium.»" },
        answer: "Хотя была холодная и дождливая погода, на стадионе собралось много народа.",
        accept: ["хотя была холодная и дождливая погода, на стадионе собралось много народа", "хотя была холодная и дождливая погода, на стадионе собралось много народа."],
        trap: { es: "concesiva «Хотя была...» + indicativo.", en: "concessive «Хотя была...»" } },
      { id: "t33", difficulty: "hard", category: "svoj",
        prompt: { es: "Corrige (свой 3.ª): «Антон читает его книгу о Москве.»", en: "Fix (свой 3rd): «Антон читает его книгу о Москве.»" },
        answer: "Антон читает свою книгу о Москве.",
        accept: ["антон читает свою книгу о москве", "антон читает свою книгу о москве."],
        trap: { es: "3.ª pers. → свой oblig.: «свою книгу» (no «его»).", en: "3rd person → свой: «свою»." } },
      { id: "t34", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Para aprobar bien el examen, hay que repasar todos los casos y los aspectos verbales.»", en: "Translate: «To pass the exam well, one must review all the cases and verb aspects.»" },
        answer: "Чтобы хорошо сдать экзамен, надо повторить все падежи и виды глагола.",
        accept: ["чтобы хорошо сдать экзамен, надо повторить все падежи и виды глагола", "чтобы хорошо сдать экзамен, надо повторить все падежи и виды глагола."],
        trap: { es: "final «чтобы» + inf. «сдать, повторить».", en: "purposive «чтобы» + inf." } },
      { id: "t35", difficulty: "hard", category: "plural",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Я люблю читать об улицах, площадях и памятниках Москвы.",
        accept: ["я люблю читать об улицах, площадях и памятниках москвы", "я люблю читать об улицах, площадях и памятниках москвы."],
        words: ["Я", "люблю", "читать", "об", "улицах", "площадях", "и", "памятниках", "Москвы"],
        trap: { es: "П. plural: «об улицах, площадях, памятниках» (-ах).", en: "Prep plural: «об улицах...»" } },
    ],
  },
};
