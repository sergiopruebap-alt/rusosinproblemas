import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE III · УРОК 2 (Дорога в Россию 3, сертификационный B2 / ТРКИ-2)
//  PDF: «Дорога в Россию 3» (первый уровень - II), Урок 2 (págs. 36–61).
//  Тема: «Биография человека, его семья, его интересы и увлечения
//  (продолжение)».
//  Речевые образцы (verbatim del libro):
//    «Мне часто звонит друг, живущий в Калуге. (= который живёт в Калуге.)
//     Мне понравился артист, читавший стихи на концерте. (= который читал.)»
//  Грамматический материал del урока (verbatim del índice del libro):
//    I.  Действительные (активные) причастия настоящего времени
//        (от глаголов НСВ).
//    II. Действительные (активные) причастия прошедшего времени
//        (от глаголов НСВ и СВ).
//  Тексты del урока: «Семейные традиции», В.А. Гиляровский (фрагмент
//    биографии), А.П. Чехов (биография), биографии Тютчева, Набокова,
//    Рошаля.
//  Es la SEGUNDA lección del Libro 3: introduce el sistema de los
//  ПРИЧАСТИЯ (adjetivos verbales) por su vertiente ACTIVA — las
//  действительные причастия. Presente: del НСВ, sufijos -ущ-/-ющ- (I спр.)
//  y -ащ-/-ящ- (II спр.) — «живущий», «читающий», «любящий», «говорящий».
//  Pasado: del НСВ y СВ, sufijos -вш- (от -л: знавший, написавший) y
//  -ш- (от consonante: росший, шедший). Equivalen a «который + verbo»:
//  «друг, живущий в Калуге» = «друг, который живёт в Калуге». Se declinan
//  por género, número y caso, concordando con el sustantivo. Registro
//  escrito (prensa, libros), raro en habla. Gramática secundaria: preposiciones
//  de causa благодаря + Д.(3) / из-за + Р.(2) y aspecto con tiempo
//  (НСВ duración «рисовал 30 минут» / СВ «нарисовал за 30 минут»).
// ============================================================

export const B3L2_MODULE: DorogaModule = {
  id: "b3-l2",
  book: 3,
  lesson: 2,
  fase: "III",
  urokTitleRu:
    "Мне часто звонит друг, живущий в Калуге. Мне понравился артист, читавший стихи на концерте.",
  urokTitleEs:
    "A menudo me llama un amigo que vive en Kaluga. Me gustó el artista que leía poemas en el concierto.",
  skill: {
    es: "Comprender qué es un причастие: una forma verbal-adjetival que sustituye a una subordinada de relativo con «который» — «друг, живущий в Калуге» = «друг, который живёт в Калуге». Registro escrito (prensa, libros, учебники); en habla rara, se prefiere «который».\nFormar ДЕЙСТВИТЕЛЬНЫЕ ПРИЧАСТИЯ НАСТОЯЩЕГО (от НСВ): I спряжение → -ущ-/-ющ- (жить→живущий, читать→читающий, заниматься→занимающийся); II спряжение → -ащ-/-ящ- (любить→любящий, говорить→говорящий, находиться→находящийся). Equivalen a «который + presente».\nFormar ДЕЙСТВИТЕЛЬНЫЕ ПРИЧАСТИЯ ПРОШЕДШЕГО (от НСВ y СВ): -вш- от la forma en -л (знать→знавший, написать→написавший, учиться→учившийся); -ш- от raíz consonántica sin -л (расти→росший, нести→нёсший, идти→шедший, прийти→пришедший). Equivalen a «который + pasado».\nDeclinar las причастия por género, número y caso, concordando con el sustantivo modificado: работающий (И.1 m) / работающего (Р.2) / работающему (Д.3) / работающим (Т.5) / работающем (П.6). La forma casual depende del papel del sustantivo en la frase, no del причастие.\nColocar el причастный оборот: tras el sustantivo (con comas si va entre medias) o, raramente, antes. Transformar «который + verbo» ↔ причастие en cualquier caso.\nGramática secundaria: expresar causa con благодаря + Д.(3) (positiva) / из-за + Р.(2) (negativa); contrastar НСВ «рисовал картину 30 минут» (duración) con СВ «нарисовал картину за 30 минут» (tiempo necesario para el resultado).",
    en: "Understand what a participle is: a verbal-adjectival form that replaces a relative clause with «который» — «друг, живущий в Калуге» = «друг, который живёт в Калуге». Written register (press, books); in speech «который» is preferred.\nForm ACTIVE PRESENT PARTICIPLES (from imperfective): 1st conjugation → -ущ-/-ющ- (жить→живущий, читать→читающий); 2nd conjugation → -ащ-/-ящ- (любить→любящий, говорить→говорящий). Equal «который + present».\nForm ACTIVE PAST PARTICIPLES (from imperfective and perfective): -вш- from the -л form (знать→знавший, написать→написавший); -ш- from a consonant stem with no -л (расти→росший, нести→нёсший, идти→шедший). Equal «который + past».\nDecline participles by gender, number and case, agreeing with the modified noun. Place the participle phrase after the noun (with commas if medial) or, rarely, before. Transform «который + verb» ↔ participle in any case.\nSecondary: cause with благодаря + dat.(3) (positive) / из-за + gen.(2) (negative); contrast imperfective duration «рисовал 30 минут» with perfective «нарисовал за 30 минут».",
  },
  requires: ["b3-l1"], // tras la voz activa/pasiva del Урок 1.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 2.1 Причастие: qué es, registro, equivalencia con который ----
    {
      id: "b3l2-participle-intro",
      title: {
        es: "Причастие: qué es, equivalencia con «который» y registro",
        en: "Participle: what it is, equivalence with «который» and register",
      },
      ruleStructured: {
        lead: {
          es: "Причастие = forma HÍBRIDA verbo + adjetivo que sustituye a una subordinada de relativo con «который». «друг, живущий в Калуге» = «друг, который живёт в Калуге». Concuerda en género, número y caso como un adjetivo, pero lleva tiempo y aspecto como un verbo. El Урок 2 abre con esta equivalencia porque es la clave de todo el sistema: toda причастие se parafrasea con «который + verbo conjugado».",
          en: "A participle = a HYBRID verb + adjective form that replaces a relative clause with «который». «друг, живущий в Калуге» = «друг, который живёт в Калуге». It agrees like an adjective but carries tense and aspect like a verb. The equivalence with «который» is the key to the whole system.",
        },
        points: [
          { tag: { es: "= который + verbo", en: "= который + verb" }, text: { es: "«студенты, изучающие русский язык» = «студенты, которые изучают русский язык». La причастие condensa la subordinada en un adjetivo.", en: "«студенты, изучающие русский язык» = «студенты, которые изучают русский язык»." } },
          { tag: { es: "registro escrito", en: "written register" }, text: { es: "El libro avisa: «Эти формы глаголов мы видим при чтении газет, журналов и учебников. В разговорной речи эти формы не употребляются или употребляются очень редко». En habla, se usa «который».", en: "The book warns: these forms appear in newspapers, journals, textbooks. In speech they are rare; «который» is used." } },
          { tag: { es: "híbrido", en: "hybrid" }, text: { es: "Tiene rasgos verbales (tiempo, aspecto, voz, puede llevar objeto: «читающий книгу») y adjetivales (género, número, caso, concordancia).", en: "It has verbal traits (tense, aspect, voice, object) and adjectival traits (gender, number, case, agreement)." } },
          { tag: { es: "действительные vs страдательные", en: "active vs passive" }, text: { es: "Este урок trata solo ДЕЙСТВИТЕЛЬНЫЕ (activas): el sujeto HACE la acción. Las страдательные (el sujeto la padece) vienen en уроки 3 y 8.", en: "This lesson covers only ACTIVE participles: the subject DOES the action. Passive ones come in lessons 3 and 8." } },
        ],
      },
      rule: {
        es: "Причастие es una forma de adjetivo verbal que combina propiedades del verbo (tiempo, aspecto, voz, régimen) y del adjetivo (género, número, caso, concordancia con el sustantivo). Su función es comprimir una subordinada de relativo en un modificador: «Мне часто звонит друг, живущий в Калуге» significa exactamente «Мне часто звонит друг, который живёт в Калуге»; «Патриот — это человек, любящий свою родину» = «человек, который любит свою родину»; «Туристы осмотрели собор, находящийся в центре Москвы» = «собор, который находится в центре». El Урок 2 introduce SOLO las действительные (activas): el sustantivo modificado es el AGENTE de la acción del причастие («студент, читающий книгу» — el estudiante lee). Las страдательные (pasivas: «книга, читаемая студентом») se reservan para los уроки 3 y 8. El libro subraya el registro: «Эти формы глаголов мы видим при чтении газет, журналов и учебников. В разговорной речи эти формы глаголов не употребляются или употребляются очень редко». Es decir, la причастие es marca de escrito culto — prensa, biografías, textos académicos —, y en el habla cotidiana el ruso prefiere la perífrasis con «который». Los anuncios de la página de apertura lo ilustran: «Студенты, уезжающие на каникулы, могут получить визу»; «администрация просит всех студентов, проживающих в общежитии»; «купить говорящего попугая»; «Провожающих просят выйти»; «Встречающие могут пройти в зал № 2». La trampa del hispanohablante es doble: (1) el español usa adjetivos verbales con «-nte» («estudiante que lee» → «estudiante lector», «pájaro que habla» → «pájaro hablante») que parecen причастия, pero el ruso los forma con sufijos distintos (-ущ/-ющ/-ащ/-ящ/-вш/-ш), no con un sufijo único; (2) querer usar la причастие en habla: el ruso la reserva al escrito, y meterla en una conversación suena pedante.",
        en: "A participle is a verbal adjective combining verb properties (tense, aspect, voice, government) and adjective properties (gender, number, case, agreement). Its job is to compress a relative clause into a modifier: «друг, живущий в Калуге» = «друг, который живёт в Калуге». This lesson covers only ACTIVE participles: the modified noun is the AGENT. The book stresses the register: these forms appear in newspapers, journals, textbooks; in speech they are rare and «который» is preferred. The trap: Spanish uses «-nte» verbal adjectives («pájaro hablante») that look like participles, but Russian forms them with distinct suffixes (-ущ/-ющ/-ащ/-ящ/-вш/-ш).",
      },
      why: {
        es: "El español tiene adjetivos verbales en «-nte» («el estudiante LEYENTE», «un pájaro HABLANTE», «los DIARIANTES», «comerciantes») que vienen del latín y comprimen «que lee / que habla / que viaja / que comercia». También tiene relativas con «que»: «el amigo que vive en Kaluga». El ruso reproduce esa misma compresión con las причастия, pero su morfología es más rica: distingue presente (-ущ/-ющ/-ащ/-ящ) de pasado (-вш/-ш) y activa de pasiva, mientras que el español «-nte» solo marca presente activo. «живущий» = «que vive» (presente activo); «живший» = «que vivía» (pasado activo) — el español no tiene un adjetivo verbal de pasado activo y debe usar la relativa «que vivía».\n\nLo inevitable es aceptar la doble vida de la причастие: es adjetivo Y verbo a la vez. Como adjetivo, concuerda en género, número y caso con el sustantivo («студент читающий / студентка читающая / студенты читающие»); como verbo, lleva tiempo (presente/pasado), aspecto (НСВ/СВ) y puede tener objeto («читающий книгу студент»). Por eso el Урок 2 insiste en la equivalencia «причастие = который + verbo»: es el puente mental para el hispanohablante. Mientras no se domine la formación de sufijos, se puede siempre reformular con «который» y la frase sigue siendo correcta — solo cambia el registro (más hablado). La причастие es el upgrade estilístico del escrito.",
        en: "Spanish has «-nte» verbal adjectives («pájaro hablante», «estudiante leyente») that compress «que habla / que lee», inherited from Latin. Russian reproduces that compression with participles, but its morphology is richer: it distinguishes present (-ущ/-ющ/-ащ/-ящ) from past (-вш/-ш) and active from passive, whereas Spanish «-nte» marks only present active.\n\nWhat is inevitable is accepting the double life of the participle: it is adjective AND verb at once. As an adjective it agrees in gender, number, case; as a verb it carries tense, aspect and may take an object. Hence the lesson insists on «причастие = который + verb»: the mental bridge for the Spanish speaker. Until the suffix formation is mastered, one can always rephrase with «который» and the sentence stays correct — only the register changes.",
      },
      table: {
        caption: {
          es: "Equivalencia причастие ↔ «который + verbo» (Таблица 1, presente)",
          en: "Equivalence participle ↔ «который + verb» (Table 1, present)",
        },
        headers: [
          { es: "причастие (наст.)", en: "participle (present)" },
          { es: "= который + presente", en: "= который + present" },
          { es: "pregunta", en: "question" },
        ],
        rows: [
          { label: { es: "друг, живущий в Калуге", en: "друг, живущий в Калуге" }, cells: ["= который живёт в Калуге", "какой друг?"] },
          { label: { es: "статья, рассказывающая о природе", en: "статья, рассказывающая" }, cells: ["= которая рассказывает о природе", "какая статья?"] },
          { label: { es: "студенты, изучающие русский", en: "студенты, изучающие" }, cells: ["= которые изучают русский", "какие студенты?"] },
          { label: { es: "человек, любящий родину", en: "человек, любящий" }, cells: ["= который любит родину", "какой человек?"] },
        ],
      },
      examples: [
        { ru: "Студенты, уезжающие на каникулы, могут получить визу в комнате № 9.", es: "Los estudiantes que se van de vacaciones pueden obtener el visado en la habitación 9.", en: "Students leaving for the holidays can get a visa in room 9." },
        { ru: "Администрация просит всех студентов, проживающих в общежитии, сдать паспорта.", es: "La administración pide a todos los estudiantes que residen en la residencia que entreguen los pasaportes.", en: "The administration asks all students living in the dorm to hand in their passports." },
        { ru: "Патриот — это человек, любящий свою родину.", es: "Un patriota es una persona que ama su patria.", en: "A patriot is a person who loves their homeland." },
        { ru: "Туристы осмотрели собор, находящийся в центре Москвы.", es: "Los turistas visitaron la catedral que está en el centro de Moscú.", en: "The tourists visited the cathedral located in the center of Moscow." },
        { ru: "В нашем магазине вы можете купить говорящего попугая.", es: "En nuestra tienda puede comprar un loro que habla.", en: "In our shop you can buy a talking parrot." },
        { ru: "Провожающих просят выйти из вагона.", es: "Se pide a los que despiden (a alguien) que salgan del vagón.", en: "Those seeing someone off are asked to leave the carriage." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el participio activo de «любить».", en: "Complete with the active participle of 'любить'." },
          ru: "человек, ___ свою родину",
          options: ["любящий", "любящийся", "любивший", "любимый"],
          answer: "любящий",
          explanation: { es: "Действ. прич. наст. (II спр): любить→любящий (-ящ-).", en: "Active present participle (2nd conj.): любить→любящий." },
          trap: { es: "Trampa: «любивший» es pasado; «любимый» es pasiva (страдательное); «любящийся» llevaría -ся (reflexivo).", en: "Trap: «любивший» is past; «любимый» is passive." },
        },
        {
          prompt: { es: "En el habla cotidiana se prefiere una de estas formas para decir «que»; ¿cuál?", en: "In everyday speech one of these forms is preferred to say 'that'; which one?" },
          ru: "В разговорной речи чаще говорят: ___.",
          options: ["который", "причастие", "причастный оборот", "деепричастие"],
          answer: "который",
          explanation: { es: "Regla: el participio activo es propio de la lengua escrita (prensa, libros); en el habla se usa «который» con un verbo conjugado.\nAsí se ve: «студенты, изучающие русский язык = студенты, которые изучают русский язык»", en: "Rule: the active participle belongs to written language (press, books); in speech «который» with a conjugated verb is used.\nLike this: 'студенты, изучающие русский язык = студенты, которые изучают русский язык'" },
          trap: { es: "Ojo: en la prensa y en los libros sí se leen «причастие» y «причастный оборот»: no son formas mal construidas, son de otro registro.", en: "Watch out: in the press and in books «причастие» and «причастный оборот» are indeed read: they are not badly built forms, they belong to another register." },
        },
        {
          prompt: { es: "¿La причастие es adjetivo o verbo?", en: "Is the participle an adjective or a verb?" },
          ru: "___",
          options: ["ambos", "solo adjetivo", "solo verbo", "solo sustantivo"],
          answer: "ambos",
          explanation: { es: "Híbrido: adjetivo (género/número/caso) + verbo (tiempo/aspecto).", en: "Hybrid: adjective (gender/number/case) + verb (tense/aspect)." },
          trap: { es: "Trampa: no es solo adjetivo ni solo verbo — combina ambos.", en: "Trap: it is not only one — it combines both." },
        },
      ],
    },

    // ---- 2.2 Действительные причастия настоящего (от НСВ): formación ----
    {
      id: "b3l2-part-pres",
      title: {
        es: "Действительные причастия настоящего (от НСВ): -ущ-/-ющ- / -ащ-/-ящ-",
        en: "Active present participles (from imperfective): -ущ-/-ющ- / -ащ-/-ящ-",
      },
      ruleStructured: {
        lead: {
          es: "Las действительные причастия настоящего se forman SOLO de глаголы НСВ, a partir de la 3.ª persona del plural (они). El sufijo depende de la спряжение: I спр → -ущ-/-ющ- (жить→живут→живущий; читать→читают→читающий); II спр → -ащ-/-ящ- (любить→любят→любящий; говорить→говорят→говорящий). Terminaciones: -ий (m), -ая (f), -ее (n), -ие (pl); con -ся se mantiene al final: занимающийся.",
          en: "Active present participles are formed ONLY from imperfective verbs, from the 3rd person plural (они). The suffix depends on the conjugation: 1st → -ущ-/-ющ- (жить→живущий); 2nd → -ащ-/-ящ- (любить→любящий). Endings: -ий (m), -ая (f), -ее (n), -ие (pl); -ся stays final: занимающийся.",
        },
        points: [
          { tag: { es: "base: 3.ª pl (они)", en: "base: 3rd pl (они)" }, text: { es: "Quitar -т de «они живут / читают / любят / говорят» y añadir el sufijo: живут→жив-ущ-ий, читают→чита-ющ-ий, любят→люб-ящ-ий, говорят→говор-ящ-ий.", en: "Drop -т from «они живут / читают / любят» and add the suffix." } },
          { tag: { es: "I спр: -ущ-/-ющ-", en: "1st conj.: -ущ-/-ющ-" }, text: { es: "жить→живущий, читать→читающий, заниматься→занимающийся, писать→пишущий, искать→ищущий.", en: "жить→живущий, читать→читающий, заниматься→занимающийся." } },
          { tag: { es: "II спр: -ащ-/-ящ-", en: "2nd conj.: -ащ-/-ящ-" }, text: { es: "любить→любящий, говорить→говорящий, находиться→находящийся, смотреть→смотрящий, строить→строящий, курить→курящий.", en: "любить→любящий, говорить→говорящий, находиться→находящийся." } },
          { tag: { es: "terminaciones", en: "endings" }, text: { es: "m -ий (живущий), f -ая (живущая), n -ее (живущее), pl -ие (живущие); -ся se pospone: занимающийся, интересующийся.", en: "m -ий, f -ая, n -ее, pl -ие; -ся is appended: занимающийся." } },
          { tag: { es: "solo НСВ", en: "imperfective only" }, text: { es: "NO hay причастие presente de СВ (los perfectivos no tienen presente). «прочитающий» no existe.", en: "There is NO present participle of perfective verbs. «прочитающий» does not exist." } },
        ],
      },
      rule: {
        es: "La formación de las действительные причастия настоящего sigue un algoritmo limpio que el Урок 2 fija en la Таблица 2. Paso 1: poner el verbo НСВ en la 3.ª persona del plural (они): жить→живут, читать→читают, заниматься→занимаются, любить→любят, говорить→говорят, находиться→находятся. Paso 2: quitar la -т final y añadir el sufijo según la спряжение. Para la I спряжение (verbos en -ать/-еть/-оть/-уть cuya 3.ª pl acaba en -ут/-ют) el sufijo es -ущ- (tras consonante dura) o -ющ- (tras vocal blanda): живут→жив-ущ-ий, читают→чита-ющ-ий, занимаются→занима-ющ-ий-ся. Para la II спряжение (verbos en -ить cuya 3.ª pl acaba en -ат/-ят) el sufijo es -ащ- (tras consonante dura) o -ящ- (tras vocal blanda): любят→люб-ящ-ий, говорят→говор-ящ-ий, находятся→наход-ящ-ий-ся. Paso 3: añadir las terminaciones de género y número del adjetivo: -ий (m), -ая (f), -ее (n), -ие (pl) — живущий / живущая / живущее / живущие. La partícula -ся (si el verbo es reflexivo) se mantiene al final del причастие y no cambia: занимающийся / занимающаяся / занимающееся / занимающиеся. El libro lista причастия para reconocer el infinitivo y la спряжение: работающий, думающий, строящий, курящий, интересующийся, покупающий, учащийся, создающий, повторяющий, объясняющий, трудящийся, занимающийся, спасающий, отмечающий, защищающий, любящий, служащий, начинающийся. La restricción crucial: SOLO verbos НСВ forman причастие de presente — los СВ no tienen presente, así que «прочитающий», «напишущий» NO existen. La trampa del hispanohablante es elegir el sufijo equivocado: como el español no marca la спряжение en los adjetivos verbales («-nte» sirve para todo: amante, viviente, hablante), hay que aprender a distinguir -ущ/-ющ (I) de -ащ/-ящ (II) preguntando por la 3.ª persona del plural: «они любят? люб-ят → II → -ящ- → любящий».",
        en: "The formation of active present participles follows a clean algorithm fixed in Table 2. Step 1: put the imperfective verb in the 3rd person plural (они): жить→живут, читать→читают, любить→любят. Step 2: drop the final -т and add the suffix by conjugation. 1st conjugation (-ут/-ют) → -ущ-/-ющ-: живут→живущий, читают→читающий. 2nd conjugation (-ат/-ят) → -ащ-/-ящ-: любят→любящий, говорят→говорящий. Step 3: add adjective endings: -ий (m), -ая (f), -ее (n), -ие (pl). The -ся particle stays final: занимающийся. Crucial restriction: ONLY imperfective verbs form present participles — perfectives have no present, so «прочитающий» does not exist.",
      },
      why: {
        es: "El español forma adjetivos verbales de presente con el sufijo «-nte» (del latín -ns, -ntis), uniforme para todos los verbos: amar→amante, vivir→viviente, hablar→hablante, estudiar→estudiante, depender→dependiente. Un solo sufijo, sin distinción de conjugación. El ruso REPARTE el trabajo en dos sufijos según la спряжение: -ущ-/-ющ- para la I y -ащ-/-ящ- para la II. La lógica es fonética: el sufijo conserva la vocal temática de la 3.ª persona del plural. Si «они живут» acaba en -ут (vocal у, I спр), el причастие lleva -ущ- (живущий); si «они читают» acaba en -ют (vocal blanda ю, I спр), lleva -ющ- (читающий); si «они любят» acaba en -ят (vocal blanda я, II спр), lleva -ящ- (любящий).\n\nLo inevitable es el paso intermedio: en español «amante» viene directo del infinitivo «amar» + -nte, sin pasar por una persona conjugada. En ruso NO se forma el причастие del infinitivo: se forma de la 3.ª persona del PLURAL. Por eso el algoritmo empieza por «они + verbo»: «они читают?» → quitar -т → «чита-» + «-ющ-ий» = «читающий». Saltarse este paso lleva a errores como «читащий» (confundir I con II) o «живающий» (usar -ющ- donde corresponde -ущ-). La regla mnemotécnica: -ут/-ют → -ущ/-ющ (misma vocal у/ю); -ат/-ят → -ащ/-ящ (misma vocal а/я). La vocal del sufijo repite la vocal de la 3.ª persona del plural.",
        en: "Spanish forms present verbal adjectives with the single suffix «-nte» (from Latin -ns), uniform for all verbs: amar→amante, vivir→viviente, hablar→hablante. One suffix, no conjugation distinction. Russian SPLITS the job into two suffixes by conjugation: -ущ-/-ющ- for 1st, -ащ-/-ящ- for 2nd. The logic is phonetic: the suffix preserves the thematic vowel of the 3rd person plural.\n\nWhat is inevitable is the intermediate step: in Spanish «amante» comes straight from the infinitive + -nte. In Russian one does NOT form the participle from the infinitive: it is formed from the 3rd person PLURAL. Hence the algorithm starts with «они + verb»: «они читают?» → drop -т → «чита-» + «-ющ-ий» = «читающий». Mnemonic: -ут/-ют → -ущ/-ющ (same vowel у/ю); -ат/-ят → -ащ/-ящ (same vowel а/я).",
      },
      table: {
        caption: {
          es: "Таблица 2 · Formación действ. прич. наст. (от 3.ª pl НСВ)",
          en: "Table 2 · Formation of active present participles (from 3rd pl imperfective)",
        },
        headers: [
          { es: "infinitivo НСВ", en: "imperfective infinitive" },
          { es: "3.ª pl (они)", en: "3rd pl (они)" },
          { es: "причастие (m)", en: "participle (m)" },
          { es: "спр.", en: "conj." },
        ],
        rows: [
          { label: { es: "жить", en: "жить" }, cells: ["живут", "живущий", "I (-ущ-)"] },
          { label: { es: "читать", en: "читать" }, cells: ["читают", "читающий", "I (-ющ-)"] },
          { label: { es: "заниматься", en: "заниматься" }, cells: ["занимаются", "занимающийся", "I (-ющ-ся)"] },
          { label: { es: "любить", en: "любить" }, cells: ["любят", "любящий", "II (-ящ-)"] },
          { label: { es: "говорить", en: "говорить" }, cells: ["говорят", "говорящий", "II (-ящ-)"] },
          { label: { es: "находиться", en: "находиться" }, cells: ["находятся", "находящийся", "II (-ящ-ся)"] },
        ],
      },
      examples: [
        { ru: "Мне часто звонит друг, живущий в Калуге.", es: "A menudo me llama un amigo que vive en Kaluga.", en: "A friend living in Kaluga often calls me." },
        { ru: "В журнале напечатана статья, рассказывающая о природе.", es: "En la revista está publicado un artículo que habla de la naturaleza.", en: "An article telling about nature is printed in the journal." },
        { ru: "Патриот — это человек, любящий свою родину.", es: "Un patriota es una persona que ama su patria.", en: "A patriot is a person loving their homeland." },
        { ru: "Фирме нужны переводчики, говорящие на английском языке.", es: "La empresa necesita traductores que hablan inglés.", en: "The firm needs translators speaking English." },
        { ru: "Туристы осмотрели собор, находящийся в центре Москвы.", es: "Los turistas visitaron la catedral que se encuentra en el centro de Moscú.", en: "The tourists saw the cathedral located in central Moscow." },
        { ru: "Рошаль — учёный, занимающийся созданием медицинского центра.", es: "Roshál es un científico que se ocupa de crear un centro médico.", en: "Roshal is a scientist creating a medical center." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el participio activo de «изучать».", en: "Complete with the active participle of 'изучать' (to study)." },
          ru: "студенты, ___ русский язык",
          options: ["изучающие", "изучающий", "изучащие", "изучущие"],
          answer: "изучающие",
          explanation: { es: "I спр -ют → -ющ-: «изучающие» (pl, -ие).", en: "1st conj. -ют → -ющ-: «изучающие» (pl)." },
          trap: { es: "Trampa: «изучащие» confunde I con II; «изучущий» usa -ущ- (sería para -ут).", en: "Trap: «изучащие» confuses 1st with 2nd conjugation." },
        },
        {
          prompt: { es: "Completa con el participio activo de «любить».", en: "Complete with the active participle of 'любить'." },
          ru: "человек, ___ свою родину",
          options: ["любящий", "любущий", "любющий", "любящийся"],
          answer: "любящий",
          explanation: { es: "II спр -ят → -ящ-: «любящий» (m, -ий).", en: "2nd conj. -ят → -ящ-: «любящий»." },
          trap: { es: "Trampa: «любущий/любющий» usan sufijos de I спр; amar es II спр.", en: "Trap: «любущий/любющий» use 1st-conjugation suffixes." },
        },
        {
          prompt: { es: "Completa con el participio activo de «заниматься».", en: "Complete with the active participle of 'заниматься' (to be engaged in)." },
          ru: "учёный, ___ проблемами",
          options: ["занимающийся", "занимающий", "занимающайся", "занимавшийся"],
          answer: "занимающийся",
          explanation: { es: "I спр -ются → -ющ-ся: «занимающийся» (-ся al final).", en: "1st conj. -ются → -ющ-ся: «занимающийся»." },
          trap: { es: "Trampa: «занимающий» pierde -ся; «занимавшийся» es pasado.", en: "Trap: «занимающий» drops -ся; «занимавшийся» is past." },
        },
      ],
    },

    // ---- 2.3 Склонение причастий: concordancia por género/número/caso ----
    {
      id: "b3l2-part-declension",
      title: {
        es: "Склонение причастий: concordancia en género, número y caso",
        en: "Declension of participles: agreement in gender, number and case",
      },
      ruleStructured: {
        lead: {
          es: "La причастие se declina como un adjetivo blando/duro: concuerda en género, número y CASO con el sustantivo al que modifica. La forma casual NO la decide el причастие, sino el papel del sustantivo en la frase (И./Р./Д./В./Т./П.). Таблица 3: «друг, работающий в университете» (И.1) / «нет друга, работающего» (Р.2) / «позвонил другу, работающему» (Д.3) / «встретил друга, работающего» (В.4 anim) / «говорил с другом, работающим» (Т.5) / «расскажу о друге, работающем» (П.6).",
          en: "The participle declines like an adjective: it agrees in gender, number and CASE with the noun it modifies. The case form is not decided by the participle but by the noun's role in the sentence. «друг, работающий» (nom.) / «друга, работающего» (gen.) / «другу, работающему» (dat.) / «другом, работающим» (instr.) / «друге, работающем» (prep.).",
        },
        points: [
          { tag: { es: "concordancia", en: "agreement" }, text: { es: "género + número + caso del sustantivo → mismo en el причастие: «хороший друг, работающий…» / «хорошего друга, работающего…» / «хорошему другу, работающему…».", en: "gender + number + case of the noun → same in the participle." } },
          { tag: { es: "caso del sustantivo", en: "noun's case" }, text: { es: "El caso lo fija la sintaxis (нет + Р.2, позвонил + Д.3, говорил с + Т.5, о + П.6), no el причастие. Este solo lo imita.", en: "The case is fixed by the syntax (нет + gen.2, позвонил + dat.3, о + prep.6), not by the participle." } },
          { tag: { es: "pregunta", en: "question" }, text: { es: "«какой? / какого? / какому? / какого? / каким? / о каком?» — la pregunta incluye el caso: «какого друга?» → Р.2 → «работающего».", en: "«какой? / какого? / какому?» — the question includes the case." } },
          { tag: { es: "m animado В.(4)=Р.(2)", en: "m animate acc.(4)=gen.(2)" }, text: { es: "En masculino animado, В.(4) = Р.(2): «встретил друга, работающего» (igual que Р.).", en: "For animate masculine, acc.(4) = gen.(2)." } },
        ],
      },
      rule: {
        es: "Las причастия son adjetivos y se declinan por los seis casos, concordando en género, número y caso con el sustantivo al que acompañan. La Таблица 3 del libro lo muestra con el par «друг, работающий в университете» en todos los casos: nominativo «У меня есть хороший друг, работающий в университете» (какой друг? — работающий, И.1 m); genitivo «У меня нет хорошего друга, работающего в университете» (какого друга? — работающего, Р.2 m); dativo «Я позвонил своему хорошему другу, работающему в университете» (какому другу? — работающему, Д.3 m); acusativo animado «Я встретил своего хорошего друга, работающего в университете» (какого друга? — работающего, В.4=Р.2 m animado); instrumental «Я говорил со своим хорошим другом, работающим в университете» (с каким другом? — работающим, Т.5 m); preposicional «Я расскажу о своём хорошем друге, работающем в университете» (о каком друге? — работающем, П.6 m). La regla clave: el CASO del причастие lo determina el sustantivo, y el caso del sustantivo lo determina la sintaxis de la frase (нет + Р., позвонить + Д., с + Т., о + П.). El причастие se limita a IMITAR el caso del sustantivo. Lo mismo rige para el femenino («подруга, работающая / работающей / работающую…») y el plural («друзья, работающие / работающих…»). La Таблица 6 aplica el mismo esquema al pasado: «спортсмен, победивший / победившего / победившему / победившим / победившем». La trampa del hispanohablante es dejar el причастие en nominativo siempre, calzando el adjetivo verbal español que no se declina («el amigo que trabaja» no cambia de forma). En ruso, el причастие DEBE flexionar: «Я позвонил другу, работающему» (no «работающий»), «Я говорил с другом, работающим» (no «работающий»).",
        en: "Participles are adjectives and decline through all six cases, agreeing in gender, number and case with the noun they accompany. Table 3 shows «друг, работающий в университете» across all cases: nom. «друг, работающий», gen. «друга, работающего», dat. «другу, работающему», acc. animate «друга, работающего», instr. «другом, работающим», prep. «друге, работающем». The key rule: the CASE of the participle is determined by the noun, and the noun's case by the sentence syntax (нет + gen., позвонить + dat., с + instr., о + prep.). The participle merely IMITATES the noun's case.",
      },
      why: {
        es: "El español no declina los adjetivos verbales ni las relativas: «el amigo que trabaja en la universidad» tiene una sola forma, pase lo que pase — «vi al amigo que trabaja», «hablé con el amigo que trabaja», «pensé en el amigo que trabaja». El verbo «trabaja» no cambia. El ruso SÍ declina: como el причастие es adjetivo, debe llevar la marca casual del sustantivo. «друг, работающий» (И.) se transforma en «друга, работающего» (Р.), «другу, работающему» (Д.), «другом, работающим» (Т.), «друге, работающем» (П.).\n\nLo inevitable es arrastrar el caso del sustantivo al причастие. El hispanohablante debe aprender a hacer la pregunta con el caso correcto: «нет какого друга?» (Р.2) → el причастие va en Р.2 «работающего»; «позвонил какому другу?» (Д.3) → «работающему»; «с каким другом?» (Т.5) → «работающим»; «о каком друге?» (П.6) → «работающем». Es el mismo mecanismo que la concordancia adjetival normal («хороший друг / хорошего друга / хорошему другу»), solo que aplicado a un adjetivo verbal. Por eso el Урок 2 pide construir la propia tabla cambiando «друг» por «подруга» (f) y «друзья» (pl): para fijar que la concordancia cruza género, número y caso a la vez.",
        en: "Spanish does not decline verbal adjectives or relative clauses: «el amigo que trabaja» has one form in every context. Russian DOES decline: since the participle is an adjective, it must carry the noun's case mark. «друг, работающий» (nom.) becomes «друга, работающего» (gen.), «другу, работающему» (dat.), «другом, работающим» (instr.).\n\nWhat is inevitable is dragging the noun's case onto the participle. One must ask the question with the correct case: «нет какого друга?» (gen.) → «работающего»; «позвонил какому другу?» (dat.) → «работающему». It is the same mechanism as normal adjective agreement, applied to a verbal adjective.",
      },
      table: {
        caption: {
          es: "Таблица 3 · Склонение причастия (m «друг, работающий…»)",
          en: "Table 3 · Declension of a participle (m «друг, работающий…»)",
        },
        headers: [
          { es: "caso", en: "case" },
          { es: "sustantivo", en: "noun" },
          { es: "причастие", en: "participle" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "И.(1)", en: "nom.(1)" }, cells: ["друг", "работающий", "есть друг, работающий в ун-те"] },
          { label: { es: "Р.(2)", en: "gen.(2)" }, cells: ["друга", "работающего", "нет друга, работающего"] },
          { label: { es: "Д.(3)", en: "dat.(3)" }, cells: ["другу", "работающему", "позвонил другу, работающему"] },
          { label: { es: "В.(4) anim", en: "acc.(4) anim." }, cells: ["друга", "работающего", "встретил друга, работающего"] },
          { label: { es: "Т.(5)", en: "instr.(5)" }, cells: ["другом", "работающим", "говорил с другом, работающим"] },
          { label: { es: "П.(6)", en: "prep.(6)" }, cells: ["друге", "работающем", "расскажу о друге, работающем"] },
        ],
      },
      examples: [
        { ru: "У меня нет хорошего друга, работающего в университете.", es: "No tengo un buen amigo que trabaja en la universidad.", en: "I have no good friend working at the university." },
        { ru: "Я позвонил своему хорошему другу, работающему в университете.", es: "Llamé por teléfono a mi buen amigo que trabaja en la universidad.", en: "I called my good friend working at the university." },
        { ru: "Я говорил со своим хорошим другом, работающим в университете.", es: "Hablé con mi buen amigo que trabaja en la universidad.", en: "I spoke with my good friend working at the university." },
        { ru: "Я расскажу о своём хорошем друге, работающем в университете.", es: "Hablaré de mi buen amigo que trabaja en la universidad.", en: "I will tell about my good friend working at the university." },
        { ru: "В газетах было много фотографий спортсмена, победившего на Олимпиаде.", es: "En los periódicos había muchas fotos del deportista que ganó en las Olimpiadas.", en: "There were many photos of the athlete who won at the Olympics." },
        { ru: "Журналистов пригласили к спортсмену, победившему на Олимпийских играх.", es: "Invitaron a los periodistas a ver al deportista que ganó en los Juegos Olímpicos.", en: "Journalists were invited to the athlete who won at the Olympic Games." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el participio activo de «работать».", en: "Complete with the active participle of 'работать' (to work)." },
          ru: "позвонил другу, ___ в университете",
          options: ["работающему", "работающий", "работающего", "работающим"],
          answer: "работающему",
          explanation: { es: "Д.(3) m: «работающему» (-ему). El sustantivo «другу» marca Д.(3).", en: "Dat.(3) m: «работающему»." },
          trap: { es: "Trampa: «работающий» es И.(1); el причастие debe imitar el caso del sustantivo.", en: "Trap: «работающий» is nom.; the participle must imitate the noun's case." },
        },
        {
          prompt: { es: "Completa con el participio activo de «работать».", en: "Complete with the active participle of 'работать' (to work)." },
          ru: "говорил с другом, ___",
          options: ["работающим", "работающий", "работающему", "работающем"],
          answer: "работающим",
          explanation: { es: "Т.(5) m: «работающим» (-им). «с другом» marca Т.(5).", en: "Instr.(5) m: «работающим»." },
          trap: { es: "Trampa: «работающем» sería П.(6); Т.(5) acaba en -им.", en: "Trap: «работающем» is prep.(6); instr.(5) ends in -им." },
        },
        {
          prompt: { es: "Completa con el participio activo de «победить».", en: "Complete with the active participle of 'победить' (to win)." },
          ru: "фотографии спортсмена, ___ на Олимпиаде",
          options: ["победившего", "победивший", "победившему", "победившим"],
          answer: "победившего",
          explanation: { es: "Р.(2) m прош.: «победившего» (-его).", en: "Gen.(2) m past: «победившего»." },
          trap: { es: "Trampa: «победивший» es И.(1); Р.(2) acaba en -его.", en: "Trap: «победивший» is nom.; gen.(2) ends in -его." },
        },
      ],
    },

    // ---- 2.4 Причастный оборот: lugar y comas ----
    {
      id: "b3l2-part-oborot",
      title: {
        es: "Причастный оборот: lugar en la frase y comas",
        en: "Participle phrase: position in the sentence and commas",
      },
      ruleStructured: {
        lead: {
          es: "Причастный оборот = причастие + sus palabras dependientes (objeto, circunstancia). Puede ir DETRÁS del sustantivo (lo normal, con comas si está entre medias) o DELANTE (raro, registro elevado, sin comas). El Урок 2 muestra las tres posiciones con la misma frase: «Статья, рассказывающая о природе, напечатана…» / «Статья, рассказывающая о природе, напечатана…» / «Рассказывающая о природе статья напечатана…».",
          en: "A participle phrase = participle + its dependent words (object, adverbial). It can stand AFTER the noun (normal, with commas if medial) or BEFORE it (rare, elevated register, no commas). The lesson shows three positions of the same sentence.",
        },
        points: [
          { tag: { es: "detrás, entre medias", en: "after, medial" }, text: { es: "«Брат, живущий в Калуге, приехал в Москву» — оборот entre el sustantivo y el verbo principal → DOS comas (aisla el оборот).", en: "«Брат, живущий в Калуге, приехал» — phrase between noun and main verb → TWO commas." } },
          { tag: { es: "detrás, al final", en: "after, final" }, text: { es: "«В Москву приехал брат, живущий в Калуге» — оборот al final → UNA coma (lo abre).", en: "«приехал брат, живущий в Калуге» — phrase at the end → ONE comma." } },
          { tag: { es: "delante", en: "before" }, text: { es: "«Живущий в Калуге брат приехал» — оборот delante del sustantivo → SIN comas (raro, elevado).", en: "«Живущий в Калуге брат приехал» — phrase before the noun → NO commas (rare)." } },
          { tag: { es: "regla de comas", en: "comma rule" }, text: { es: "Detrás del sustantivo → se aisla con comas (1 si va al final, 2 si va entre medias). Delante del sustantivo → sin comas.", en: "After the noun → set off with commas (1 if final, 2 if medial). Before the noun → no commas." } },
        ],
      },
      rule: {
        es: "El причастный оборот (la причастие más sus palabras dependientes: «живущий в Калуге», «рассказывающая о природе русского Севера», «занимающиеся сейчас в библиотеке») puede ocupar tres posiciones respecto al sustantivo modificado, y las comas dependen de esa posición. El Урок 2 lo ilustra con dos tríos. Primer trío, con «статья, рассказывающая о природе русского Севера»: (1) «В журнале напечатана статья, рассказывающая о природе русского Севера» — оборот al FINAL, detrás del sustantivo → UNA coma que abre el оборот; (2) «Статья, рассказывающая о природе русского Севера, напечатана в журнале» — оборот ENTRE el sustantivo y el verbo principal → DOS comas que aíslan el оборот; (3) «Рассказывающая о природе русского Севера статья напечатана в журнале» — оборот DELANTE del sustantivo → SIN comas, registro elevado/poético. Segundo trío, con «брат, живущий в Калуге»: «Мой старший брат, живущий в Калуге, приехал в Москву» (dos comas, medial) / «В Москву приехал мой старший брат, живущий в Калуге» (una coma, final) / «Живущий в Калуге старший брат приехал в Москву» (sin comas, delante). La regla mnemotécnica: оборот DETRÁS del sustantivo → se AISLA con comas (una si va al final, dos si va entre medias); оборот DELANTE del sustantivo → SIN comas. La posición delantera es infrecuente y marca registro literario; lo normal es el оборот detrás. La trampa del hispanohablante son las comas: el español también aísla las relativas explicativas («el hermano, que vive en Kaluga, vino a Moscú»), pero el ruso es más estricto — el причастный оборот detrás del sustantivo SIEMPRE se aisla con comas, incluso cuando al español le parecería especificativo («мой брат, живущий в Калуге» lleva comas aunque identifique al hermano).",
        en: "The participle phrase (the participle plus its dependent words) can occupy three positions relative to the modified noun, and commas depend on that position. Lesson 2 illustrates with two trios. «Статья, рассказывающая о природе» can be: (1) at the END, after the noun → ONE comma; (2) MEDIAL, between noun and main verb → TWO commas; (3) BEFORE the noun → NO commas, elevated register. Rule: phrase AFTER the noun → set off with commas (one if final, two if medial); phrase BEFORE the noun → no commas.",
      },
      why: {
        es: "El español distingue relativas explicativas (entre comas, añaden info no restrictiva: «mi hermano, que vive en Kaluga, vino») de especificativas (sin comas, restringen: «el hermano que vive en Kaluga vino»). La coma distingue sentido: con comas hay un solo hermano; sin comas, varios y se especifica cuál. El ruso con los причастные обороты es MÁS sistemático: cuando el оборот va DETRÁS del sustantivo, SIEMPRE se aisla con comas, incluso si parece especificativo. «Брат, живущий в Калуге, приехал» lleva dos comas tanto si hay un solo hermano como si hay varios. La distinción especificativo/explicativo no se marca con la presencia o ausencia de comas, sino con el contexto o, a veces, con la posición del оборот.\n\nLo inevitable es mecanizar la regla de comas: оборот detrás → comas (1 o 2 según medial/final); оборот delante → sin comas. Y aceptar que la posición delantera («Живущий в Калуге брат») es marca de registro elevado, casi poético, que el hispanohablante rara vez producirá. En la práctica, el 90% de los причастные обороты van detrás del sustantivo, entre comas. Por eso el Урок 2 pide transformar обороты en «который»: es la vía de escape cuando las comas o la posición dudas — «студенты, занимающиеся сейчас в библиотеке» = «студенты, которые занимаются сейчас в библиотеке», misma posición, mismas comas.",
        en: "Spanish distinguishes explicative relative clauses (between commas, non-restrictive) from specifying ones (no commas, restrictive). Russian with participle phrases is MORE systematic: when the phrase stands AFTER the noun, it is ALWAYS set off with commas, even if it seems restrictive. «Брат, живущий в Калуге, приехал» takes two commas whether there is one brother or several.\n\nWhat is inevitable is mechanizing the comma rule: phrase after → commas (1 or 2); phrase before → no commas. And accepting that the front position is a mark of elevated, almost poetic register. In practice 90% of participle phrases stand after the noun, between commas.",
      },
      table: {
        caption: {
          es: "Причастный оборот: 3 posiciones y comas (с «статья, рассказывающая о природе»)",
          en: "Participle phrase: 3 positions and commas",
        },
        headers: [
          { es: "posición", en: "position" },
          { es: "comas", en: "commas" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "detrás, al final", en: "after, final" }, cells: ["1 coma", "напечатана статья, рассказывающая о природе."] },
          { label: { es: "detrás, medial", en: "after, medial" }, cells: ["2 comas", "Статья, рассказывающая о природе, напечатана."] },
          { label: { es: "delante", en: "before" }, cells: ["sin comas", "Рассказывающая о природе статья напечатана."] },
        ],
      },
      examples: [
        { ru: "В журнале «Наука и жизнь» напечатана статья, рассказывающая о природе русского Севера.", es: "En la revista «Ciencia y vida» está publicado un artículo que habla de la naturaleza del Norte ruso.", en: "An article telling about the Russian North is printed in the journal." },
        { ru: "Статья, рассказывающая о природе русского Севера, напечатана в журнале «Наука и жизнь».", es: "El artículo, que habla de la naturaleza del Norte ruso, está publicado en la revista «Ciencia y vida».", en: "The article telling about the Russian North is printed in the journal." },
        { ru: "Студенты, занимающиеся сейчас в библиотеке, завтра будут сдавать экзамен.", es: "Los estudiantes que ahora estudian en la biblioteca mañana harán el examen.", en: "The students studying in the library now will take the exam tomorrow." },
        { ru: "Выступающая сейчас по телевизору актриса мне очень нравится.", es: "La actriz que actúa ahora por la televisión me gusta mucho.", en: "The actress performing on TV now I like a lot." },
        { ru: "Кремль всегда посещают туристы, приезжающие в Москву.", es: "El Kremlin siempre lo visitan los turistas que llegan a Moscú.", en: "Tourists arriving in Moscow always visit the Kremlin." },
        { ru: "Мой старший брат, живущий в Калуге, приехал в Москву на каникулы.", es: "Mi hermano mayor, que vive en Kaluga, ha venido a Moscú por las vacaciones.", en: "My elder brother living in Kaluga came to Moscow for the holidays." },
      ],
      microCheck: [
        {
          prompt: { es: "¿Cuántas comas lleva la frase y dónde?", en: "How many commas does the sentence take, and where?" },
          ru: "Студенты занимающиеся сейчас в библиотеке завтра будут сдавать экзамен.",
          options: ["2 comas: delante y detrás del participio", "1 coma: solo delante del participio", "1 coma: solo detrás del participio", "ninguna coma"],
          answer: "2 comas: delante y detrás del participio",
          explanation: { es: "Regla: el participio con palabras dependientes («занимающиеся сейчас в библиотеке») se separa con comas cuando va detrás del sustantivo.\nAsí se ve: «Студенты, занимающиеся сейчас в библиотеке, завтра будут сдавать экзамен.»", en: "Rule: a participle with dependent words («занимающиеся сейчас в библиотеке») is set off by commas when it follows the noun.\nLike this: «Студенты, занимающиеся сейчас в библиотеке, завтра будут сдавать экзамен.»" },
          trap: { es: "Ojo: una coma sola dejaría la frase a medias: el grupo participial se abre y se cierra, delante y detrás.", en: "Watch out: a single comma would leave the phrase half open: the participial group opens and closes, before and after." },
        },
        {
          prompt: { es: "Completa: «Me gusta la actriz que está actuando ahora en la tele».", en: "Complete: 'I like the actress who is performing on TV now'." },
          ru: "___ по телевизору актриса мне нравится",
          options: ["Выступающая сейчас", "Выступающая", "Выступает сейчас", "Выступать сейчас"],
          answer: "Выступающая сейчас",
          explanation: { es: "Regla: quien hace la acción ahora se expresa con el participio activo de presente, que concuerda con el sustantivo: «выступающая актриса».\nAsí se ve: «Выступающая сейчас по телевизору актриса мне нравится.»", en: "Rule: whoever performs the action now is expressed with the present active participle, which agrees with the noun: «выступающая актриса».\nLike this: «Выступающая сейчас по телевизору актриса мне нравится.»" },
          trap: { es: "Ojo: «Выступает сейчас» y «Выступать сейчас» son formas verbales y no pueden ir dentro del grupo del sustantivo; sin «сейчас» se pierde el «ahora».", en: "Watch out: «Выступает сейчас» and «Выступать сейчас» are verb forms and cannot sit inside the noun group; without «сейчас» the “now” is lost." },
        },
        {
          prompt: { es: "Completa con el participio activo de «приезжать».", en: "Complete with the active participle of 'приезжать' (to come)." },
          ru: "туристы, ___ в Москву",
          options: ["приезжающие", "приезжающий", "приезжавшие", "приезжают"],
          answer: "приезжающие",
          explanation: { es: "I спр -ют → -ющ-: «приезжающие» (pl) = «которые приезжают».", en: "1st conj. → -ющ-: «приезжающие» = «которые приезжают»." },
          trap: { es: "Trampa: «приезжают» es verbo finito (sería la relativa con который); «приезжавшие» es pasado.", en: "Trap: «приезжают» is finite; «приезжавшие» is past." },
        },
      ],
    },

    // ---- 2.5 Действительные причастия прошедшего (от НСВ и СВ): -вш- / -ш- ----
    {
      id: "b3l2-part-past",
      title: {
        es: "Действительные причастия прошедшего (от НСВ y СВ): -вш- / -ш-",
        en: "Active past participles (from imperfective and perfective): -вш- / -ш-",
      },
      ruleStructured: {
        lead: {
          es: "Las действительные причастия прошедшего se forman del PASADO en -л (НСВ y СВ) y equivalen a «который + pasado». Dos sufijos: -вш- si el pasado acaba en -л (знать→знал→знавший; написать→написал→написавший; учиться→учился→учившийся); -ш- si el pasado NO acaba en -л, sino en consonante (расти→рос→росший; нести→нёс→нёсший). Caso especial: идти→шёл→шедший, прийти→пришёл→пришедший. Equivalen a «который читал / который прочитал».",
          en: "Active past participles are formed from the -л past (imperfective and perfective) and equal «который + past». Two suffixes: -вш- if the past ends in -л (знать→знал→знавший); -ш- if the past ends in a consonant with no -л (расти→рос→росший). Special: идти→шёл→шедший.",
        },
        points: [
          { tag: { es: "-вш- (de -л)", en: "-вш- (from -л)" }, text: { es: "Quitar -л del pasado y añadir -вш-: знать→зна-→знавший, писать→писа-→писавший, написать→написа-→написавший, учиться→учи-→учившийся.", en: "Drop -л from the past and add -вш-: знать→знавший, писать→писавший." } },
          { tag: { es: "-ш- (de consonante)", en: "-ш- (from consonant)" }, text: { es: "Sin -л: расти→рос→росший, вырасти→вырос→выросший, нести→нёс→нёсший, принести→принёс→принёсший.", en: "No -л: расти→рос→росший, нести→нёс→нёсший." } },
          { tag: { es: "especial идти", en: "special идти" }, text: { es: "идти→шёл→шедший, прийти→пришёл→пришедший (raíz шед-).", en: "идти→шёл→шедший, прийти→пришёл→пришедший." } },
          { tag: { es: "НСВ y СВ", en: "imperfective and perfective" }, text: { es: "A diferencia del presente (solo НСВ), el pasado admite AMBOS aspectos: читавший (НСВ, «que leía») / прочитавший (СВ, «que leyó/ha leído»).", en: "Unlike the present (imperfective only), the past admits BOTH aspects: читавший / прочитавший." } },
          { tag: { es: "= который + pasado", en: "= который + past" }, text: { es: "«артист, читавший стихи» = «который читал»; «студенты, окончившие университет» = «которые окончили».", en: "«артист, читавший стихи» = «который читал»; «студенты, окончившие» = «которые окончили»." } },
        ],
      },
      rule: {
        es: "Las действительные причастия прошедшего se forman del pasado masculino del verbo (la forma en -л o la consonántica) y equivalen a «который + pasado». La Таблица 5 del libro fija dos sufijos. Primer sufijo, -вш-: para los verbos cuyo pasado masculino acaba en -л, se quita la -л y se añade -вш-: знать → знал → зна-вш-ий (знавший); писать → писал → писа-вш-ий (писавший); написать → написал → написа-вш-ий (написавший); учиться → учился → учи-вш-ий-ся (учившийся); научиться → научился → научи-вш-ий-ся (научившийся). Segundo sufijo, -ш-: para los verbos cuyo pasado masculino NO acaba en -л sino en una consonante (los irregulares sin -л), se añade -ш- directamente a la raíz: расти → рос → рос-ш-ий (росший); вырасти → вырос → вырос-ш-ий (выросший); нести → нёс → нёс-ш-ий (нёсший); принести → принёс → принёс-ш-ий (принёсший). Caso especial: el verbo идти y sus derivados forman el pasado en шёл (irregular) y la причастие en шед-ш-ий: идти → шёл → шедший; прийти → пришёл → пришедший. Las terminaciones de género y número son las mismas del adjetivo: -ий (m), -ая (f), -ее (n), -ие (pl) — знавший / знавшая / знавшее / знавшие. La diferencia crucial con el presente: el pasado admite AMBOS aspectos, НСВ y СВ. «читавший» (НСВ, proceso: «que leía / que estaba leyendo») frente a «прочитавший» (СВ, resultado: «que leyó / que ha leído»). El libro lista причастия para reconocer infinitivo y aspecto: построивший (СВ), купивший (СВ), нарисовавший (СВ), выучивший (СВ), находивший (НСВ), учивший (НСВ), приходивший (НСВ), ушедший (СВ), победивший (СВ), друживший (НСВ), выросший (СВ), сохранивший (СВ), отметивший (СВ). La trampa del hispanohablante es triple: (1) confundir -вш- con -ш- — si el pasado acaba en -л, se usa -вш- (знавший), nunca -ш- (sería «знаший», incorrecto); (2) olvidar que los irregulares sin -л (рос, нёс, шёл) llevan -ш- directo (росший, нёсший, шедший); (3) no distinguir aspecto en el pasado — el español «que leyó» no marca si era proceso o resultado, pero el ruso sí: «читавший» vs «прочитавший».",
        en: "Active past participles are formed from the masculine past (the -л form or the consonant form) and equal «который + past». Table 5 fixes two suffixes. First, -вш-: for verbs whose masculine past ends in -л, drop -л and add -вш-: знать→знал→знавший, писать→писавший, написать→написавший. Second, -ш-: for verbs whose masculine past does not end in -л but in a consonant, add -ш- directly: расти→рос→росший, нести→нёс→нёсший. Special: идти→шёл→шедший. The past admits BOTH aspects: читавший (imperfective) / прочитавший (perfective).",
      },
      why: {
        es: "El español NO tiene adjetivos verbales de pasado activo. «el amigo que vivía en Kaluga» solo se puede expresar con la relativa «que vivía»; no existe «*el amigo viviente-pasado». Para el presente sí: «el amigo viviente» = «que vive». El ruso cubre AMBOS tiempos con причастия: presente «живущий» = «que vive», pasado «живший» = «que vivía». Es una asimetría que el hispanohablante debe absorber: donde el español recurre siempre a «que + verbo» para el pasado, el ruso dispone de un adjetivo verbal (-вш-/-ш-) que comprime la relativa.\n\nLo inevitable es el doble sufijo -вш-/-ш-. La lógica es paralela a la del presente, pero más simple: en lugar de mirar la 3.ª persona del plural, se mira el pasado masculino. Si acaba en -л (lo regular: знал, писал, написал), se quita -л y se pone -вш- (знавший, писавший, написавший). Si NO acaba en -л (los irregulares consonánticos: рос, нёс, шёл), se pone -ш- directo sobre la raíz (росший, нёсший, шедший). La partícula -ся se mantiene al final: учившийся, научившийся. Y el aspecto se marca en el infinitivo de partida: de «читать» (НСВ) sale «читавший» (proceso), de «прочитать» (СВ) sale «прочитавший» (resultado). Por eso el Урок 2 puede decir que las причастия прош. se forman «от глаголов НСВ и СВ», mientras las наст. solo «от НСВ»: el presente no existe para los СВ, pero el pasado sí para ambos.",
        en: "Spanish has NO active past verbal adjectives. «the friend who lived in Kaluga» can only be expressed with the relative «who lived»; there is no «*viviente-pasado». For the present yes: «viviente» = «who lives». Russian covers BOTH tenses with participles: present «живущий» = «who lives», past «живший» = «who lived».\n\nWhat is inevitable is the double suffix -вш-/-ш-. The logic is parallel to the present but simpler: instead of looking at the 3rd person plural, one looks at the masculine past. If it ends in -л (regular: знал, писал), drop -л and add -вш-. If it does not end in -л (irregular consonant forms: рос, нёс, шёл), add -ш- directly. And aspect is marked in the source infinitive: «читавший» (imperfective, process) vs «прочитавший» (perfective, result).",
      },
      table: {
        caption: {
          es: "Таблица 5 · Formación действ. прич. прош. (-вш- / -ш-)",
          en: "Table 5 · Formation of active past participles (-вш- / -ш-)",
        },
        headers: [
          { es: "infinitivo", en: "infinitive" },
          { es: "pasado m", en: "masculine past" },
          { es: "причастие", en: "participle" },
          { es: "sufijo / aspecto", en: "suffix / aspect" },
        ],
        rows: [
          { label: { es: "знать", en: "знать" }, cells: ["знал", "знавший", "-вш- / НСВ"] },
          { label: { es: "написать", en: "написать" }, cells: ["написал", "написавший", "-вш- / СВ"] },
          { label: { es: "учиться", en: "учиться" }, cells: ["учился", "учившийся", "-вш-ся / НСВ"] },
          { label: { es: "расти", en: "расти" }, cells: ["рос", "росший", "-ш- / СВ"] },
          { label: { es: "нести", en: "нести" }, cells: ["нёс", "нёсший", "-ш- / НСВ"] },
          { label: { es: "прийти", en: "прийти" }, cells: ["пришёл", "пришедший", "-ш- (шед-) / СВ"] },
        ],
      },
      examples: [
        { ru: "Мне понравился артист, читавший стихи на концерте.", es: "Me gustó el artista que leía poemas en el concierto.", en: "I liked the artist who was reading poems at the concert." },
        { ru: "Мне написала письмо подруга, учившаяся со мной в одной группе.", es: "Me escribió una carta una amiga que estudiaba conmigo en el mismo grupo.", en: "A friend who studied with me in the same group wrote me a letter." },
        { ru: "На вечер пришли студенты, окончившие наш университет.", es: "A la velada vinieron los estudiantes que se graduaron en nuestra universidad.", en: "Students who graduated from our university came to the evening." },
        { ru: "Это российский спортсмен, победивший на Олимпийских играх.", es: "Es un deportista ruso que ganó en los Juegos Olímpicos.", en: "This is a Russian athlete who won at the Olympic Games." },
        { ru: "Гиляровский — человек, написавший самые интересные книги о Москве.", es: "Giliarovski es el hombre que escribió los libros más interesantes sobre Moscú.", en: "Gilyarovsky is the man who wrote the most interesting books about Moscow." },
        { ru: "Набоков — писатель, родившийся в Петербурге и проживший всю жизнь за границей.", es: "Nabókov es un escritor que nació en Petersburgo y vivió toda su vida en el extranjero.", en: "Nabokov is a writer born in Petersburg who lived his whole life abroad." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «El artista que leía poemas».", en: "Complete: 'The artist who read poems'." },
          ru: "артист, ___ стихи",
          options: ["читавший", "читающий", "читавшийся", "читала"],
          answer: "читавший",
          explanation: { es: "Regla: el participio activo de pasado del verbo imperfectivo se forma del pasado cambiando «-л» por «-вш-»: «читал» → «читавший».\nAsí se ve: «артист, читавший стихи»", en: "Rule: the past active participle of an imperfective verb is formed from the past by replacing «-л» with «-вш-»: «читал» → «читавший».\nLike this: «артист, читавший стихи»" },
          trap: { es: "Ojo: «читающий» es presente, «читавшийся» es reflexivo y «читала» es un verbo conjugado: no puede acompañar al sustantivo.", en: "Watch out: «читающий» is present, «читавшийся» is reflexive and «читала» is a conjugated verb: it cannot modify the noun." },
        },
        {
          prompt: { es: "Completa: «La chica que llevaba un ramo de flores».", en: "Complete: 'The girl who was carrying a bouquet'." },
          ru: "девушка, ___ букет цветов",
          options: ["нёсшая", "несшая", "нёсший", "нёсшие"],
          answer: "нёсшая",
          explanation: { es: "-ш- sin -л: нести→нёс→«нёсшая» (f, -ая).", en: "-ш- no -л: нести→нёс→«нёсшая»." },
          trap: { es: "Trampa: la concordancia f exige -ая (no -ий); la raíz conserva ё.", en: "Trap: f agreement needs -ая; the stem keeps ё." },
        },
        {
          prompt: { es: "Completa: «Los estudiantes que terminaron la universidad».", en: "Complete: 'The students who finished university'." },
          ru: "студенты, ___ университет",
          options: ["окончившие", "окончивший", "оканчивающие", "окончившийся"],
          answer: "окончившие",
          explanation: { es: "СВ -вш-: окончить→окончил→«окончившие» (pl, -ие).", en: "Perfective -вш-: «окончившие» (pl)." },
          trap: { es: "Trampa: «оканчивающие» sería НСВ presente (de оканчивать); aquí СВ pasado.", en: "Trap: «оканчивающие» would be imperfective present." },
        },
      ],
    },

    // ---- 2.6 Причастия vs который: transformación + gramática secundaria ----
    {
      id: "b3l2-part-vs-kotoryj",
      title: {
        es: "Причастия vs «который»: transformación + благодаря/из-за + aspecto con tiempo",
        en: "Participles vs «который»: transformation + благодаря/из-за + aspect with time",
      },
      ruleStructured: {
        lead: {
          es: "Cierre del урок: la причастие y «который» son dos formas de lo mismo — la причастие comprime la relativa en un adjetivo (registro escrito), «который» la deja como subordinada (registro hablado). Toda причастие se transforma en «который + verbo conjugado» y viceversa, conservando género/número/caso. Más dos puntos secundarios del урок: preposiciones de causa (благодаря + Д.(3) positiva / из-за + Р.(2) negativa) y aspecto con expresión de tiempo (НСВ «рисовал 30 минут» duración / СВ «нарисовал за 30 минут» tiempo del resultado).",
          en: "Lesson close: the participle and «который» are two forms of the same thing — the participle compresses the relative into an adjective (written), «который» keeps it as a subordinate (spoken). Plus two secondary points: cause prepositions (благодаря + dat.(3) positive / из-за + gen.(2) negative) and aspect with time (imperfective duration / perfective «за + acc.»).",
        },
        points: [
          { tag: { es: "причастие → который", en: "participle → который" }, text: { es: "«человек, написавший книги» → «человек, который написал книги»; «студенты, изучающие» → «которые изучают». Mismo caso, misma posición.", en: "«человек, написавший книги» → «человек, который написал книги»." } },
          { tag: { es: "который → причастие", en: "который → participle" }, text: { es: "«гости, которые пришли» → «гости, пришедшие»; «артист, который читал» → «артист, читавший». Atención al tiempo y aspecto del verbo.", en: "«гости, которые пришли» → «гости, пришедшие»." } },
          { tag: { es: "благодаря + Д.(3)", en: "благодаря + dat.(3)" }, text: { es: "causa POSITIVA: «Благодаря помощи Чехова были построены библиотеки» (gracias a la ayuda).", en: "POSITIVE cause: «Благодаря помощи Чехова» (thanks to)." } },
          { tag: { es: "из-за + Р.(2)", en: "из-за + gen.(2)" }, text: { es: "causa NEGATIVA: «Из-за болезни Чехов не смог приехать» (por culpa de la enfermedad).", en: "NEGATIVE cause: «Из-за болезни Чехов» (because of)." } },
          { tag: { es: "aspecto + tiempo", en: "aspect + time" }, text: { es: "НСВ + duración (sin за): «Он рисовал картину 30 минут». СВ + за + В.(4): «Он нарисовал картину за 30 минут».", en: "imperfective + duration (no за): «рисовал 30 минут». perfective + за + acc.: «нарисовал за 30 минут»." } },
        ],
      },
      rule: {
        es: "El cierre del Урок 2 sintetiza la doble vía причастие ↔ «который» y añade dos puntos gramaticales secundarios que aparecen en los textos. Transformación причастие → который: se sustituye el причастие por «который» (en el género/número/caso correspondiente) + el verbo conjugado en el tiempo y aspecto del причастие. «человек, написавший книги» → «человек, который написал книги» (СВ pasado); «артист, читавший стихи» → «артист, который читал стихи» (НСВ pasado); «студенты, изучающие русский язык» → «студенты, которые изучают русский язык» (настоящее НСВ); «спортсмен, победивший на Олимпиаде» → «который победил». La transformación inversa, который → причастие, exige identificar el tiempo (presente→-ущ/-ющ/-ащ/-ящ, pasado→-вш-/-ш-) y el aspecto (presente solo НСВ; pasado НСВ o СВ) del verbo de la relativa, y luego declinar el причастие en el caso del «который». Los textos del урок están llenos de estas parejas: «Гиляровский — человек, написавший книги о Москве» = «который написал»; «Чехов, друживший с Гиляровским» = «который дружил»; «Ольга Книппер, жившая в Москве» = «которая жила»; «гости, пришедшие на обед» = «которые пришли»; «Вишневский, не знавший причину» = «который не знал». Punto secundario 1, preposiciones de causa: «благодаря» + dativo (3) expresa causa POSITIVA, un factor que ayudó — «Благодаря помощи А.П. Чехова в Мелихове были построены библиотеки и школы»; «из-за» + genitivo (2) expresa causa NEGATIVA, un obstáculo o perjuicio — «Из-за болезни А.П. Чехов не смог приехать в Москву на премьеру своей пьесы». Punto secundario 2, aspecto con expresión de tiempo: el НСВ con duración directa marca el tiempo que duró el PROCESO — «Он рисовал картину 30 минут» (estuvo pintando 30 minutos); el СВ con «за + В.(4)» marca el tiempo necesario para el RESULTADO — «Он нарисовал картину за 30 минут» (terminó el cuadro en 30 minutos). La trampa del hispanohablante: el español «por» sirve para causa buena y mala («por la ayuda» / «por la enfermedad»), pero el ruso las separa en благодаря + Д. (buena) e из-за + Р. (mala); y el español «en 30 minutos» puede ser proceso o resultado, pero el ruso marca el aspecto: «рисовал 30 минут» (НСВ, sin за) vs «нарисовал за 30 минут» (СВ, con за).",
        en: "The close of Lesson 2 synthesizes the two-way participle ↔ «который» path and adds two secondary grammar points. Transformation: substitute the participle with «который» (in the matching gender/number/case) + the verb conjugated in the participle's tense and aspect. Secondary point 1, cause prepositions: «благодаря» + dative (3) = POSITIVE cause («Благодаря помощи Чехова»); «из-за» + genitive (2) = NEGATIVE cause («Из-за болезни Чехов не смог»). Secondary point 2, aspect with time: imperfective + direct duration = «рисовал 30 минут» (process); perfective + «за + acc.» = «нарисовал за 30 минут» (result).",
      },
      why: {
        es: "El español usa «por» para toda causa, buena o mala: «por la ayuda de Chéjov se construyeron bibliotecas» y «por la enfermedad Chéjov no pudo venir» — mismo «por». El ruso las SEPARA semánticamente: «благодаря» (literalmente «agradeciendo a») + dativo para la causa positiva que ayuda, «из-за» (literalmente «de detrás de») + genitivo para la causa negativa que estorba. Es la misma intención, pero el ruso obliga a etiquetar la valencia afectiva de la causa.\n\nLo inevitable en la transformación причастие ↔ который es arrastrar el tiempo y el aspecto. «Студенты, которые изучают» (presente НСВ) → «изучающие» (presente, -ющ-); «Студенты, которые изучали» (pasado НСВ) → «изучавшие» (pasado, -вш-); «Студенты, которые изучили» (pasado СВ) → «изучившие» (pasado СВ, -вш-). El hispanohablante, que no distingue aspecto en las relativas («que estudian / que estudiaban / que estudiaron» se diferencian solo por el tiempo verbal), debe aprender a leer el aspecto del verbo ruso para elegir el sufijo y, en el pasado, decidir entre НСВ (-вш- del tipo «читавший») y СВ (-вш- del tipo «прочитавший»). Y en el aspecto con tiempo, el español «en 30 minutos» no dice si fue proceso o resultado; el ruso lo marca con la presencia/ausencia de «за» y el aspecto del verbo. Por eso el Урок 2 cierra con estas transformaciones: son la prueba de que se ha entendido que причастие y «который» son el mismo contenido en dos registros, y que el aspecto atraviesa todo el sistema verbal.",
        en: "Spanish uses «por» for every cause, good or bad. Russian SEPARATES them semantically: «благодаря» + dative for a positive helping cause, «из-за» + genitive for a negative hindering cause.\n\nWhat is inevitable in the participle ↔ который transformation is dragging tense and aspect. «Студенты, которые изучают» → «изучающие»; «которые изучали» → «изучавшие»; «которые изучили» → «изучившие». And in aspect with time, Spanish «en 30 minutos» does not say process or result; Russian marks it with the presence/absence of «за» and the verb's aspect.",
      },
      table: {
        caption: {
          es: "Transformación причастие ↔ «который» + causa + aspecto-tiempo",
          en: "Transformation participle ↔ «который» + cause + aspect-time",
        },
        headers: [
          { es: "tipo", en: "type" },
          { es: "forma A", en: "form A" },
          { es: "= forma B", en: "= form B" },
        ],
        rows: [
          { label: { es: "прич. наст.", en: "pres. part." }, cells: ["студенты, изучающие", "= которые изучают (НСВ наст.)"] },
          { label: { es: "прич. прош. НСВ", en: "past part. impf." }, cells: ["артист, читавший", "= который читал (НСВ прош.)"] },
          { label: { es: "прич. прош. СВ", en: "past part. pf." }, cells: ["студенты, окончившие", "= которые окончили (СВ прош.)"] },
          { label: { es: "causa +", en: "cause +" }, cells: ["благодаря + Д.(3)", "= gracias a (positiva)"] },
          { label: { es: "causa −", en: "cause −" }, cells: ["из-за + Р.(2)", "= por culpa de (negativa)"] },
          { label: { es: "tiempo НСВ", en: "time impf." }, cells: ["рисовал 30 минут", "= proceso (duración, sin за)"] },
          { label: { es: "tiempo СВ", en: "time pf." }, cells: ["нарисовал за 30 минут", "= resultado (за + В.4)"] },
        ],
      },
      examples: [
        { ru: "Благодаря помощи А.П. Чехова в Мелихове были построены библиотеки и школы.", es: "Gracias a la ayuda de A.P. Chéjov, en Mélijovo se construyeron bibliotecas y escuelas.", en: "Thanks to A.P. Chekhov's help, libraries and schools were built in Melikhovo." },
        { ru: "Из-за болезни А.П. Чехов не смог приехать в Москву на премьеру своей пьесы.", es: "Por culpa de la enfermedad, A.P. Chéjov no pudo ir a Moscú al estreno de su obra.", en: "Because of illness, A.P. Chekhov could not come to Moscow for the premiere of his play." },
        { ru: "Он рисовал картину 30 минут, а потом нарисовал её за 10 минут.", es: "Estuvo pintando el cuadro 30 minutos, y luego lo terminó en 10 minutos.", en: "He was painting the picture for 30 minutes, then finished it in 10 minutes." },
        { ru: "Специалист, окончивший Московский университет, вернулся в родной город. = который окончил…", es: "Un especialista que se graduó en la Universidad de Moscú volvió a su ciudad natal.", en: "A specialist who graduated from Moscow University returned to his home town." },
        { ru: "Люди, регулярно занимающиеся спортом, редко болеют. = которые занимаются…", es: "Las personas que hacen deporte con regularidad rara vez enferman.", en: "People who regularly do sports rarely fall ill." },
        { ru: "Вишневский, не знавший причину праздника, сделал так, как просил Чехов. = который не знал…", es: "Vishnevski, que no sabía el motivo de la fiesta, hizo lo que Chéjov le pidió.", en: "Vishnevsky, who did not know the reason for the party, did as Chekhov asked." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Gracias a la ayuda de Chéjov se construyeron bibliotecas».", en: "Complete: 'Libraries were built thanks to the help of Chekhov'." },
          ru: "___ помощи Чехова построили библиотеки",
          options: ["Благодаря", "Из-за", "От", "По"],
          answer: "Благодаря",
          explanation: { es: "Regla: «благодаря» (gracias a) expresa una causa positiva y va con dativo: «благодаря помощи».\nAsí se ve: «Благодаря помощи Чехова построили библиотеки.»", en: "Rule: «благодаря» (thanks to) expresses a positive cause and takes the dative: «благодаря помощи».\nLike this: «Благодаря помощи Чехова построили библиотеки.»" },
          trap: { es: "Ojo: «из-за» es para causas desagradables, y «от» y «по» no expresan esa causa.", en: "Watch out: «из-за» is for unpleasant causes, and «от» and «по» do not express that cause." },
        },
        {
          prompt: { es: "Completa: «Por culpa de la enfermedad Chéjov no vino».", en: "Complete: 'Because of his illness Chekhov did not come'." },
          ru: "___ болезни Чехов не приехал",
          options: ["Из-за", "Благодаря", "По", "За"],
          answer: "Из-за",
          explanation: { es: "Causa negativa → из-за + Р.(2): «Из-за болезни» (por culpa de).", en: "Negative cause → из-за + gen.(2)." },
          trap: { es: "Trampa: «благодаря» sería positiva; aquí es un obstáculo.", en: "Trap: «благодаря» is positive." },
        },
        {
          prompt: { es: "Completa con «pintar».", en: "Complete with 'to paint'." },
          ru: "Он ___ картину за 30 минут",
          options: ["нарисовал", "рисовал", "рисует", "нарисовать"],
          answer: "нарисовал",
          explanation: { es: "СВ + за + В.(4): «нарисовал за 30 минут» (resultado en ese tiempo).", en: "Perfective + за + acc.: «нарисовал за 30 минут»." },
          trap: { es: "Trampa: «рисовал 30 минут» (sin за) sería НСВ duración (proceso).", en: "Trap: «рисовал 30 минут» (no за) is imperfective duration." },
        },
      ],
    },
  ],
  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b3l2-f1",
      title: { es: "Причастие настоящего: «какой? + причастие = который + наст.»", en: "Present participle: «какой? + participle = который + present»" },
      patternRu: "{ какой? (соглас.) } + { причастие наст. -ущ-/-ющ-/-ащ-/-ящ- } = { который + наст. НСВ }",
      pattern: {
        es: "{sustantivo + pregunta «какой?»} + {причастие de presente concordada} = {subordinada «который + presente НСВ»}",
        en: "{noun + «какой?»} + {agreeing present participle} = {«который + imperfective present» clause}",
      },
      slots: [
        { es: "sustantivo + qué tipo: друг (какой?), статья (какая?), студенты (какие?)", en: "noun + which kind: друг, статья, студенты" },
        { es: "причастие наст. (НСВ, -ущ/-ющ I спр; -ащ/-ящ II спр): живущий, читающий, любящий, говорящий", en: "present participle: живущий, читающий, любящий" },
        { es: "= который + presente НСВ: который живёт, которая читает, которые любят", en: "= который + imperfective present: который живёт, которая читает" },
      ],
      examples: [
        { ru: "Мне часто звонит друг, живущий в Калуге. (= который живёт в Калуге.)", es: "A menudo me llama un amigo que vive en Kaluga.", en: "A friend living in Kaluga often calls me." },
        { ru: "В журнале напечатана статья, рассказывающая о природе. (= которая рассказывает.)", es: "En la revista hay un artículo que habla de la naturaleza.", en: "An article telling about nature is in the journal." },
        { ru: "Фирме нужны переводчики, говорящие на английском языке. (= которые говорят.)", es: "La empresa necesita traductores que hablan inglés.", en: "The firm needs translators speaking English." },
      ],
    },
    {
      id: "b3l2-f2",
      title: { es: "Причастие прошедшего: «какой? + причастие = который + прош.»", en: "Past participle: «какой? + participle = который + past»" },
      patternRu: "{ какой? } + { причастие прош. -вш-/-ш- (НСВ и СВ) } = { который + прош. }",
      pattern: {
        es: "{sustantivo + «какой?»} + {причастие de pasado concordada} = {«который + pasado НСВ/СВ»}",
        en: "{noun + «какой?»} + {agreeing past participle} = {«который + past» clause}",
      },
      slots: [
        { es: "sustantivo + qué tipo: артист, подруга, студенты, спортсмен", en: "noun: артист, подруга, студенты" },
        { es: "причастие прош. (-вш- от -л / -ш- от consonante): читавший, написавший, росший, пришедший", en: "past participle: читавший, написавший, росший, пришедший" },
        { es: "= который + pasado: который читал (НСВ) / который написал (СВ) / который пришёл", en: "= который + past: который читал / который написал" },
      ],
      examples: [
        { ru: "Мне понравился артист, читавший стихи на концерте. (= который читал.)", es: "Me gustó el artista que leía poemas en el concierto.", en: "I liked the artist who was reading poems at the concert." },
        { ru: "На вечер пришли студенты, окончившие наш университет. (= которые окончили.)", es: "Vinieron estudiantes que se graduaron en nuestra universidad.", en: "Students who graduated from our university came." },
        { ru: "Гиляровский — человек, написавший книги о Москве. (= который написал.)", es: "Giliarovski es el hombre que escribió libros sobre Moscú.", en: "Gilyarovsky is the man who wrote books about Moscow." },
      ],
    },
    {
      id: "b3l2-f3",
      title: { es: "Formación наст.: I спр -ущ-/-ющ- · II спр -ащ-/-ящ- (от 3.ª pl НСВ)", en: "Present formation: 1st conj. -ущ-/-ющ- · 2nd conj. -ащ-/-ящ-" },
      patternRu: "{ они + НСВ (−т) } → { I спр: -ущ-/-ющ- ; II спр: -ащ-/-ящ- } + { -ий/-ая/-ее/-ие }",
      pattern: {
        es: "{3.ª persona plural del НСВ sin -т} → sufijo según спряжение (I -ущ-/-ющ-, II -ащ-/-ящ-) + terminaciones adjetivales",
        en: "{3rd plural imperfective minus -т} → suffix by conjugation + adjective endings",
      },
      slots: [
        { es: "base: они живут / читают / занимаются / любят / говорят / находятся", en: "base: они живут / читают / любят / говорят" },
        { es: "I спр -ущ-/-ющ-: живущий, читающий, занимающийся; II спр -ащ-/-ящ-: любящий, говорящий, находящийся", en: "1st -ущ-/-ющ-: живущий, читающий; 2nd -ащ-/-ящ-: любящий, говорящий" },
        { es: "terminaciones: -ий (m), -ая (f), -ее (n), -ие (pl); -ся final: занимающийся", en: "endings: -ий (m), -ая (f), -ее (n), -ие (pl); -ся final" },
      ],
      examples: [
        { ru: "жить → живут → живущий (I, -ущ-)", es: "vivir → viven → viviente (que vive)", en: "to live → they live → living" },
        { ru: "читать → читают → читающий (I, -ющ-)", es: "leer → leen → lector (que lee)", en: "to read → they read → reading" },
        { ru: "любить → любят → любящий (II, -ящ-)", es: "amar → aman → amante (que ama)", en: "to love → they love → loving" },
        { ru: "говорить → говорят → говорящий (II, -ящ-)", es: "hablar → hablan → hablante (que habla)", en: "to speak → they speak → speaking" },
      ],
    },
    {
      id: "b3l2-f4",
      title: { es: "Formación прош.: -вш- (от -л) · -ш- (от consonante)", en: "Past formation: -вш- (from -л) · -ш- (from consonant)" },
      patternRu: "{ pasado m } → { -вш- si acaba en -л ; -ш- si consonante } + { -ий/-ая/-ее/-ие }",
      pattern: {
        es: "{pasado masculino} → si acaba en -л, quitar -л + -вш-; si es consonante (sin -л), + -ш- directo; especial идти→шёл→шедший",
        en: "{masculine past} → if -л, drop -л + -вш-; if consonant, + -ш-; special идти→шёл→шедший",
      },
      slots: [
        { es: "-вш- (de -л): знать→знал→знавший; написать→написал→написавший; учиться→учился→учившийся", en: "-вш-: знать→знавший, написать→написавший" },
        { es: "-ш- (consonante): расти→рос→росший; нести→нёс→нёсший; вырасти→вырос→выросший", en: "-ш-: расти→росший, нести→нёсший" },
        { es: "especial: идти→шёл→шедший; прийти→пришёл→пришедший", en: "special: идти→шёл→шедший, прийти→пришедший" },
      ],
      examples: [
        { ru: "знать → знал → знавший (НСВ, -вш-)", es: "saber → sabía → que sabía", en: "to know → knew → knowing (past)" },
        { ru: "написать → написал → написавший (СВ, -вш-)", es: "escribir → escribió → que escribió", en: "to write → wrote → having written" },
        { ru: "расти → рос → росший (СВ, -ш-)", es: "crecer → creció → que creció", en: "to grow → grew → grown" },
        { ru: "прийти → пришёл → пришедший (СВ, шед-)", es: "llegar → llegó → que llegó", en: "to arrive → came → having come" },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 2: действительные причастия (наст. от НСВ + прош. от НСВ/СВ) = который + verbo",
      en: "Lesson 2 synthesis: active participles (present from imperfective + past from imperfective/perfective) = который + verb",
    },
    paragraphs: [
      {
        es: "El Урок 2 introduce el sistema de los ПРИЧАСТИЯ por su vertiente activa: las действительные причастия, que dicen qué HACE o qué HIZO el sustantivo al que modifican. Hay dos tiempos. Presente (solo de НСВ): se forma de la 3.ª persona del plural, con sufijos -ущ-/-ющ- (I спр) y -ащ-/-ящ- (II спр) — «живущий» (I), «читающий» (I), «любящий» (II), «говорящий» (II); equivalen a «который + presente». Pasado (de НСВ y СВ): se forma del pasado masculino, con -вш- si acaba en -л (знавший, написавший) y -ш- si es consonante (росший, нёсший, шедший); equivalen a «который + pasado». La diferencia con el presente es que el pasado admite AMBOS aspectos — «читавший» (НСВ, «que leía») frente a «прочитавший» (СВ, «que leyó»)—, mientras el presente solo existe para НСВ. Toda причастие se declina por género, número y caso, concordando con el sustantivo; el caso lo fija la sintaxis de la frase (нет + Р., позвонить + Д., с + Т., о + П.), el причастие lo imita.",
        en: "Lesson 2 introduces the participle system through its active side: active participles, which say what the modified noun DOES or DID. Two tenses. Present (imperfective only): from the 3rd plural, suffixes -ущ-/-ющ- (1st) and -ащ-/-ящ- (2nd) — «живущий», «читающий», «любящий». Past (imperfective and perfective): from the masculine past, -вш- if -л (знавший, написавший) and -ш- if consonant (росший, нёсший, шедший). The past admits BOTH aspects — «читавший» (imperfective) vs «прочитавший» (perfective). Every participle declines by gender, number and case, agreeing with the noun.",
      },
      {
        es: "La otra mitad del урок es la equivalencia причастие ↔ «который» y dos puntos secundarios. La причастие es la versión comprimida (adjetivo) de la relativa con «который»: «друг, живущий в Калуге» = «друг, который живёт в Калуге»; «артист, читавший стихи» = «артист, который читал стихи». La причастие es registro escrito (prensa, libros, biografías); «который» es registro hablado. Transformar una en la otra exige arrastrar tiempo, aspecto y caso. El причастный оборот (причастие + sus dependientes) va detrás del sustantivo (con comas: 1 si va al final, 2 si va entre medias) o, raramente, delante (sin comas). Puntos secundarios: causa con благодаря + Д.(3) (positiva, «gracias a») / из-за + Р.(2) (negativa, «por culpa de»); y aspecto con tiempo — НСВ «рисовал 30 минут» (duración del proceso, sin за) / СВ «нарисовал за 30 минут» (tiempo del resultado, con за + В.(4)). El algoritmo decide qué причастие construir; las tres cadenas muestran la transformación «который → причастие» en presente, en pasado declinado, y en una biografía real.",
        en: "The other half is the equivalence participle ↔ «который» and two secondary points. The participle is the compressed (adjective) version of the «который» relative; written register vs spoken. Transforming one into the other drags tense, aspect and case. The participle phrase stands after the noun (with commas) or rarely before. Secondary: cause with благодаря + dat.(3) / из-за + gen.(2); aspect with time — imperfective duration / perfective «за + acc.».",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿причастие o который? ¿qué tiempo/sufijo? ¿qué caso?", en: "Algorithm: participle or который? which tense/suffix? which case?" },
      intro: {
        es: "Sigue los 5 pasos para formar y declinar una действительное причастие o transformarla en «который».",
        en: "Follow the 5 steps to form and decline an active participle or transform it into «который».",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Причастие (escrito) o «который» (hablado)?", en: "Participle (written) or «который» (spoken)?" },
          guidance: { es: "Si el contexto es prensa, libro, biografía, texto académico → причастие. Si es conversación → «который». Ambas son correctas; cambia el registro.", en: "Press, book, biography → participle. Conversation → «который»." },
          branches: [
            { id: "a1b1", label: { es: "причастие (escrito)", en: "participle (written)" }, leadsTo: { es: "→ paso 2: tiempo", en: "→ step 2: tense" } },
            { id: "a1b2", label: { es: "который (hablado)", en: "который (spoken)" }, leadsTo: { es: "→ subordinada «который + verbo conjugado»", en: "→ «который + conjugated verb»" } },
          ],
          validation: { es: "✓ Причастие comprime la relativa en adjetivo; «который» la deja como subordinada.", en: "✓ The participle compresses; «который» keeps the clause." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Presente (de НСВ) o pasado (de НСВ/СВ)?", en: "Present (imperfective) or past (imperfective/perfective)?" },
          guidance: { es: "Si el verbo de la relativa está en presente → причастие наст. (solo НСВ, no hay presente de СВ). Si está en pasado → причастие прош. (НСВ o СВ, según el infinitivo).", en: "Present relative verb → present participle (imperfective only). Past → past participle (imperfective or perfective)." },
          branches: [
            { id: "a2b1", label: { es: "presente (НСВ)", en: "present (imperfective)" }, leadsTo: { es: "→ paso 3a: sufijos -ущ-/-ющ-/-ащ-/-ящ-", en: "→ step 3a: -ущ-/-ющ-/-ащ-/-ящ-" } },
            { id: "a2b2", label: { es: "pasado (НСВ/СВ)", en: "past (imperfective/perfective)" }, leadsTo: { es: "→ paso 3b: sufijos -вш-/-ш-", en: "→ step 3b: -вш-/-ш-" } },
          ],
          validation: { es: "✓ Presente: del НСВ. Pasado: del НСВ (читавший) o del СВ (прочитавший).", en: "✓ Present: from imperfective. Past: from imperfective or perfective." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Qué sufijo? (formación)", en: "Which suffix? (formation)" },
          guidance: { es: "Наст.: mirar 3.ª pl (они) sin -т → I спр -ущ-/-ющ- (живущий, читающий); II спр -ащ-/-ящ- (любящий, говорящий). Прош.: mirar pasado m → si -л, -вш- (знавший, написавший); si consonante, -ш- (росший, нёсший, шедший).", en: "Present: 3rd pl minus -т → 1st -ущ-/-ющ-, 2nd -ащ-/-ящ-. Past: masc. past → if -л, -вш-; if consonant, -ш-." },
          validation: { es: "✓ Mnemotecnia: -ут/-ют→-ущ/-ющ; -ат/-ят→-ащ/-ящ; -л→-вш-; consonante→-ш-.", en: "✓ Mnemonic: -ут/-ют→-ущ/-ющ; -ат/-ят→-ащ/-ящ; -л→-вш-; consonant→-ш-." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Qué género/número/caso? (concordancia)", en: "Which gender/number/case? (agreement)" },
          guidance: { es: "La причастие concuerda con el sustantivo en género (m/f/n), número (sg/pl) y caso (И./Р./Д./В./Т./П.). El caso lo decide el papel del sustantivo en la frase, no el причастие. Terminaciones: m -ий/-его/-ему/-им/-ем; f -ая/-ой/-ую/-ой; pl -ие/-их/-им/-ими/-их.", en: "The participle agrees with the noun in gender, number and case. The case is decided by the noun's role, not the participle." },
          validation: { es: "✓ Pregunta con caso: «какого друга?» → Р. → «работающего»; «какому другу?» → Д. → «работающему».", en: "✓ Ask with case: «какого друга?» → gen. → «работающего»." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Dónde va el оборот y qué comas?", en: "Where does the phrase go and which commas?" },
          guidance: { es: "Оборот detrás del sustantivo → comas (1 si va al final, 2 si va entre medias). Оборот delante → sin comas (raro, registro elevado). La forma casual se mantiene en todo el оборот.", en: "Phrase after the noun → commas (1 if final, 2 if medial). Before → no commas (rare)." },
          validation: { es: "✓ «Статья, рассказывающая о природе, напечатана» (2 comas) = «Статья, которая рассказывает о природе, напечатана».", en: "✓ «Статья, рассказывающая о природе, напечатана» (2 commas)." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: который → причастие наст. (НСВ)", en: "Basic: который → present participle (imperfective)" },
        level: "basic",
        steps: [
          { ru: "Мне часто звонит друг,", es: "A menudo me llama un amigo", en: "A friend often calls me" },
          { ru: "который живёт в Калуге.", es: "que vive en Kaluga (relativa, registro hablado).", en: "who lives in Kaluga (relative, spoken)." },
          { ru: "→ живущий (I спр: живут → -ущ-).", es: "→ причастие наст.: жить → живут → живущий.", en: "→ present participle: жить → живут → живущий." },
          { ru: "→ Мне часто звонит друг, живущий в Калуге.", es: "→ A menudo me llama un amigo que vive en Kaluga (причастие, registro escrito).", en: "→ A friend living in Kaluga often calls me." },
        ],
        coloredExample: [
          { role: "noun", ru: "друг", gloss: { es: "amigo (sustantivo modificado, И.1)", en: "friend (modified noun, nom.)" } },
          { role: "adj", ru: "живущий", gloss: { es: "que vive (причастие наст. I спр -ущ-)", en: "living (present participle, 1st conj.)" } },
          { role: "prep", ru: "в Калуге", gloss: { es: "en Kaluga (П.6, depende del причастие)", en: "in Kaluga (prep., depends on participle)" } },
        ],
        coloredExampleGloss: { es: "un amigo que vive en Kaluga.", en: "a friend living in Kaluga." },
      },
      {
        id: "bc2",
        title: { es: "Medio: который → причастие прош. declinado (Р.2)", en: "Medium: который → past participle declined (gen.2)" },
        level: "medium",
        steps: [
          { ru: "Мне понравился артист,", es: "Me gustó el artista", en: "I liked the artist" },
          { ru: "который читал стихи на концерте.", es: "que leía poemas en el concierto (relativa, НСВ pasado).", en: "who was reading poems at the concert (relative, imperfective past)." },
          { ru: "→ читавший (НСВ: читал → -вш-).", es: "→ причастие прош. НСВ: читать → читал → читавший.", en: "→ past participle imperfective: читать → читал → читавший." },
          { ru: "→ Мне понравился артист, читавший стихи на концерте.", es: "→ Me gustó el artista que leía poemas en el concierto (И.1 m).", en: "→ I liked the artist reading poems at the concert (nom. m)." },
          { ru: "(en Р.2: фотографии артиста, читавшего стихи.)", es: "(en gen.: las fotos del artista que leía poemas → «читавшего» -его).", en: "(in gen.: photos of the artist who read poems → «читавшего»)." },
        ],
        coloredExample: [
          { role: "noun", ru: "артиста", gloss: { es: "del artista (Р.2 m)", en: "of the artist (gen. m)" } },
          { role: "adj", ru: "читавшего", gloss: { es: "que leía (причастие прош. Р.2, -его)", en: "who was reading (past participle gen., -его)" } },
          { role: "noun", ru: "стихи", gloss: { es: "poemas (В.4, objeto del причастие)", en: "poems (acc., object of participle)" } },
          { role: "adv", ru: "на концерте", gloss: { es: "en el concierto (П.6)", en: "at the concert (prep.)" } },
        ],
        coloredExampleGloss: { es: "del artista que leía poemas en el concierto.", en: "of the artist reading poems at the concert." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: biografía de Гиляровский — который → причастие (наст. + прош., cadena)", en: "Advanced: Gilyarovsky biography — который → participle (present + past, chain)" },
        level: "advanced",
        steps: [
          { ru: "Это человек, который написал книги о Москве.", es: "Es un hombre que escribió libros sobre Moscú (relativa, СВ pasado).", en: "He is a man who wrote books about Moscow (relative, perfective past)." },
          { ru: "→ написавший (СВ: написал → -вш-).", es: "→ причастие прош. СВ: написать → написал → написавший.", en: "→ past participle perfective: написать → написал → написавший." },
          { ru: "Это человек, написавший книги о Москве.", es: "Es un hombre que escribió libros sobre Moscú (причастие, И.1 m).", en: "He is a man who wrote books about Moscow (participle, nom. m)." },
          { ru: "Молодой журналист, который писал статьи, нравился читателям.", es: "El joven periodista que escribía artículos gustaba a los lectores (НСВ pasado).", en: "The young journalist who wrote articles was liked by readers (imperfective past)." },
          { ru: "→ Молодой журналист, писавший статьи, нравился читателям.", es: "→ El joven periodista que escribía artículos gustaba a los lectores (причастие НСВ -вш-).", en: "→ The young journalist writing articles was liked by readers." },
        ],
        coloredExample: [
          { role: "noun", ru: "человек", gloss: { es: "hombre (И.1 m)", en: "man (nom. m)" } },
          { role: "adj", ru: "написавший", gloss: { es: "que escribió (прич. прош. СВ -вш-)", en: "who wrote (past participle perfective)" } },
          { role: "noun", ru: "книги", gloss: { es: "libros (В.4, objeto)", en: "books (acc., object)" } },
          { role: "noun", ru: "журналист", gloss: { es: "periodista (И.1 m)", en: "journalist (nom. m)" } },
          { role: "adj", ru: "писавший", gloss: { es: "que escribía (прич. прош. НСВ -вш-)", en: "who was writing (past participle imperfective)" } },
        ],
        coloredExampleGloss: { es: "un hombre que escribió libros; un periodista que escribía artículos.", en: "a man who wrote books; a journalist who was writing articles." },
      },
    ],
  },
  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-part-pres",
        title: { es: "Действительные причастия настоящего (от НСВ): -ущ-/-ющ- / -ащ-/-ящ-", en: "Active present participles (from imperfective): -ущ-/-ющ- / -ащ-/-ящ-" },
        desc: { es: "Formación desde la 3.ª persona del plural; sufijos por спряжение.", en: "Formation from the 3rd person plural; suffixes by conjugation." },
        items: [
          {
            kind: "choice", id: "ex-pp-c1",
            context: { es: "El amigo que vive en Kaluga.", en: "The friend living in Kaluga." },
            sentenceRu: "Мне часто звонит друг, ___ в Калуге.",
            sentence: { es: "A menudo me llama un amigo ___ en Kaluga.", en: "A friend ___ in Kaluga often calls me." },
            options: ["живущий", "живущийся", "живящий", "живший"],
            answer: "живущий",
            explanation: { es: "I спр -ут → -ущ-: «живущий» (настоящее, НСВ).", en: "1st conj. -ут → -ущ-: «живущий»." },
          },
          {
            kind: "choice", id: "ex-pp-c2",
            context: { es: "Los estudiantes que estudian ruso.", en: "Students studying Russian." },
            sentenceRu: "В группе учатся студенты, ___ русский язык.",
            sentence: { es: "En el grupo estudian estudiantes ___ ruso.", en: "Students ___ Russian study in the group." },
            options: ["изучающие", "изучающий", "изучащие", "изучущие"],
            answer: "изучающие",
            explanation: { es: "I спр -ют → -ющ-: «изучающие» (plural, -ие).", en: "1st conj. -ют → -ющ-: «изучающие» (plural)." },
          },
          {
            kind: "choice", id: "ex-pp-c3",
            context: { es: "Un patriota es uno que ama su patria.", en: "A patriot is one who loves their homeland." },
            sentenceRu: "Патриот — это человек, ___ свою родину.",
            sentence: { es: "Un patriota es una persona ___ su patria.", en: "A patriot is a person ___ their homeland." },
            options: ["любящий", "любущий", "любющий", "любящийся"],
            answer: "любящий",
            explanation: { es: "II спр -ят → -ящ-: «любящий» (masculino, -ий).", en: "2nd conj. -ят → -ящ-: «любящий»." },
          },
          {
            kind: "fill", id: "ex-pp-f1",
            ruTemplate: "Фирме нужны переводчики, ___ на английском языке. (говорить)",
            answer: "говорящие",
            hint: { es: "II спр -ят → -ящ-: «говорящие» (plural, -ие).", en: "2nd conj. -ят → -ящ-: «говорящие»." },
            options: ["говорящие", "говорящий", "говорящиеся", "говорувшие"],
          },
          {
            kind: "fill", id: "ex-pp-f2",
            ruTemplate: "Рошаль — учёный, ___ созданием центра. (заниматься)",
            answer: "занимающийся",
            hint: { es: "I спр -ются → -ющ-ся: «занимающийся» (-ся al final, masculino).", en: "1st conj. -ются → -ющ-ся: «занимающийся»." },
            options: ["занимающийся", "занимающий", "занимавшийся", "занимающайся"],
          },
          {
            kind: "error", id: "ex-pp-e1",
            sentenceRu: "Туристы осмотрели собор, находящий в центре.",
            errorWord: "находящий",
            fixWord: "находящийся",
            explanation: { es: "находиться es reflexivo (находятся): el причастие lleva -ся → «находящийся», no «находящий» (que sería del transitivo находить).", en: "находиться is reflexive: the participle needs -ся → «находящийся»." },
          },
        ],
      },
      {
        id: "ex-part-decl",
        title: { es: "Склонение причастий: concordancia género/número/caso", en: "Declension of participles: gender/number/case agreement" },
        desc: { es: "El причастие imita el caso del sustantivo (И./Р./Д./Т./П.).", en: "The participle imitates the noun's case." },
        items: [
          {
            kind: "choice", id: "ex-pd-c1",
            context: { es: "No tengo un amigo que trabaje en la universidad (trabajar)", en: "I have no friend who works at the university (to work)" },
            sentenceRu: "У меня нет друга, ___ в университете.",
            sentence: { es: "No tengo un amigo ___ en la universidad.", en: "I have no friend ___ at the university." },
            options: ["работающего", "работающий", "работающему", "работающим"],
            answer: "работающего",
            explanation: { es: "Р.(2) masculino: «работающего» (-его). El sustantivo «друга» marca Р.(2).", en: "Gen.(2) masculine: «работающего»." },
          },
          {
            kind: "fill", id: "ex-pd-f1",
            ruTemplate: "Я позвонил другу, ___ в университете. (работать)",
            answer: "работающему",
            hint: { es: "Д.(3) masculino: «работающему» (-ему).", en: "Dat.(3) masculine: «работающему»." },
            options: ["работающему", "работающий", "работающего", "работающим"],
          },
          {
            kind: "fill", id: "ex-pd-f2",
            ruTemplate: "Я говорил с другом, ___ в университете. (работать)",
            answer: "работающим",
            hint: { es: "Т.(5) masculino: «работающим» (-им).", en: "Instr.(5) masculine: «работающим»." },
            options: ["работающим", "работающем", "работающий", "работающему"],
          },
          {
            kind: "choice", id: "ex-pd-c2",
            context: { es: "Te hablaré de un amigo que trabaja en la universidad (trabajar)", en: "I will tell you about a friend who works at the university (to work)" },
            sentenceRu: "Я расскажу о друге, ___ в университете.",
            sentence: { es: "Hablaré de un amigo ___ en la universidad.", en: "I will tell about a friend ___ at the university." },
            options: ["работающем", "работающим", "работающему", "работающего"],
            answer: "работающем",
            explanation: { es: "П.(6) masculino: «работающем» (-ем).", en: "Prep.(6) masculine: «работающем»." },
          },
          {
            kind: "fill", id: "ex-pd-f3",
            ruTemplate: "Фотографии спортсмена, ___ на Олимпиаде. (победить)",
            answer: "победившего",
            hint: { es: "Р.(2) masculino прош.: победить→победил→победившего (-его).", en: "Gen.(2) masculine past: «победившего»." },
            options: ["победившего", "победивший", "победившему", "победившим"],
          },
        ],
      },
      {
        id: "ex-part-past",
        title: { es: "Действительные причастия прошедшего: -вш- (от -л) / -ш- (от consonante)", en: "Active past participles: -вш- (from -л) / -ш- (from consonant)" },
        desc: { es: "Formación del pasado; НСВ y СВ; irregulares sin -л.", en: "Past formation; imperfective and perfective; irregulars without -л." },
        items: [
          {
            kind: "choice", id: "ex-past-c1",
            context: { es: "El artista que leía poemas.", en: "The artist who was reading poems." },
            sentenceRu: "Мне понравился артист, ___ стихи на концерте.",
            sentence: { es: "Me gustó el artista ___ poemas en el concierto.", en: "I liked the artist ___ poems at the concert." },
            options: ["читавший", "читающий", "читавшийся", "читав"],
            answer: "читавший",
            explanation: { es: "-вш- del -л: читал → читавший (НСВ прош.).", en: "-вш- from -л: «читавший»." },
          },
          {
            kind: "fill", id: "ex-past-f1",
            ruTemplate: "Студенты, ___ наш университет, пришли на вечер. (окончить)",
            answer: "окончившие",
            hint: { es: "СВ -вш-: окончить→окончил→окончившие (plural, -ие).", en: "Perfective -вш-: «окончившие»." },
            options: ["окончившие", "оканчивающие", "окончивший", "окончившийся"],
          },
          {
            kind: "fill", id: "ex-past-f2",
            ruTemplate: "Гиляровский — человек, ___ книги о Москве. (написать)",
            answer: "написавший",
            hint: { es: "СВ -вш-: написать→написал→написавший (masculino, -ий).", en: "Perfective -вш-: «написавший»." },
            options: ["написавший", "написающий", "написавшийся", "напишущий"],
          },
          {
            kind: "choice", id: "ex-past-c2",
            context: { es: "La chica que llevaba un ramo.", en: "The girl carrying a bouquet." },
            sentenceRu: "Девушка, ___ букет цветов, прошла мимо.",
            sentence: { es: "La chica ___ un ramo de flores pasó por delante.", en: "The girl ___ a bouquet walked past." },
            options: ["нёсшая", "несшая", "нёсший", "несущая"],
            answer: "нёсшая",
            explanation: { es: "-ш- sin -л: нести→нёс→нёсшая (femenino, -ая).", en: "-ш- no -л: «нёсшая»." },
          },
          {
            kind: "translate", id: "ex-past-t1",
            es: "Es un deportista ruso que ganó en los Juegos Olímpicos.",
            answer: "Это российский спортсмен, победивший на Олимпийских играх.",
            accept: ["это российский спортсмен, победивший на олимпийских играх", "это российский спортсмен, победивший на олимпийских играх."],
            hint: { es: "СВ -вш-: победить→победил→победивший (masculino, -ий).", en: "Perfective -вш-: «победивший»." },
          },
        ],
      },
      {
        id: "ex-part-oborot",
        title: { es: "Причастный оборот ↔ «который»: transformación y comas", en: "Participle phrase ↔ «который»: transformation and commas" },
        desc: { es: "Причастие = который + verbo; lugar y comas del оборот.", en: "Participle = который + verb; phrase position and commas." },
        items: [
          {
            kind: "choice", id: "ex-ob-c1",
            context: { es: "Transforma en который: «человек, написавший книги».", en: "Transform to который: «человек, написавший книги»." },
            sentenceRu: "человек, написавший книги = человек, который ___ книги.",
            sentence: { es: "un hombre que ___ libros.", en: "a man who ___ books." },
            options: ["написал", "напишет", "пишет", "написавший"],
            answer: "написал",
            explanation: { es: "прич. СВ прош. → «который написал» (СВ pasado).", en: "Perfective past participle → «который написал»." },
          },
          {
            kind: "choice", id: "ex-ob-c2",
            context: { es: "¿Cuántas comas necesita la frase y dónde van?", en: "How many commas does the sentence need, and where?" },
            sentenceRu: "Студенты занимающиеся сейчас в библиотеке завтра будут сдавать экзамен.",
            sentence: { es: "Los estudiantes que estudian en la biblioteca mañana harán el examen.", en: "Students studying in the library will take the exam tomorrow." },
            options: ["2 comas: delante y detrás del participio", "1 coma: solo delante del participio", "1 coma: solo detrás del participio", "ninguna coma"],
            answer: "2 comas: delante y detrás del participio",
            explanation: { es: "Оборот detrás del sustantivo, entre sustantivo y verbo → 2 comas.", en: "Phrase after the noun, medial → 2 commas." },
          },
          {
            kind: "fill", id: "ex-ob-f1",
            ruTemplate: "Люди, ___ спортом, редко болеют. (заниматься)",
            answer: "занимающиеся",
            hint: { es: "I спр -ются → -ющ-ся: «занимающиеся» (plural, -ие).", en: "1st conj. -ются → -ющ-ся: «занимающиеся»." },
            options: ["занимающиеся", "занимающий", "занимавшийся", "занимающайся"],
          },
          {
            kind: "error", id: "ex-ob-e1",
            sentenceRu: "Вишневский, не знающий причину праздника, сделал так, как просил Чехов.",
            errorWord: "не знающий",
            fixWord: "не знавший",
            explanation: { es: "La acción es pasada (Chejov ya pidió) → причастие прош.: знать→знал→«не знавший» (-вш-), no presente «не знающий».", en: "The action is past → past participle: «не знавший», not present «не знающий»." },
          },
          {
            kind: "translate", id: "ex-ob-t1",
            es: "Un especialista que se graduó en la Universidad de Moscú volvió a su ciudad.",
            answer: "Специалист, окончивший Московский университет, вернулся в родной город.",
            accept: ["специалист, окончивший московский университет, вернулся в родной город", "специалист, окончивший московский университет, вернулся в родной город."],
            hint: { es: "СВ -вш-: окончить→окончил→окончивший (masculino, И.1). Оборот medial → 2 comas.", en: "Perfective -вш-: «окончивший». Medial phrase → 2 commas." },
          },
        ],
      },
      {
        id: "ex-cause-aspect",
        title: { es: "Gramática secundaria: благодаря/из-за + aspecto con tiempo", en: "Secondary grammar: благодаря/из-за + aspect with time" },
        desc: { es: "Causa positiva/negativa; НСВ duración vs СВ за+В.(4).", en: "Positive/negative cause; imperfective duration vs perfective за+acc." },
        items: [
          {
            kind: "choice", id: "ex-ca-c1",
            context: { es: "Gracias a la ayuda de Chéjov se construyeron bibliotecas.", en: "Thanks to Chekhov's help libraries were built." },
            sentenceRu: "___ помощи Чехова в Мелихове были построены библиотеки.",
            sentence: { es: "___ la ayuda de Chéjov se construyeron bibliotecas.", en: "___ Chekhov's help libraries were built." },
            options: ["Благодаря", "Из-за", "Спасибо", "От"],
            answer: "Благодаря",
            explanation: { es: "Causa + → благодаря + Д.(3): «Благодаря помощи».", en: "Cause + → благодаря + dative(3)." },
          },
          {
            kind: "choice", id: "ex-ca-c2",
            context: { es: "Por culpa de la enfermedad Chéjov no pudo venir.", en: "Because of illness Chekhov could not come." },
            sentenceRu: "___ болезни Чехов не смог приехать в Москву.",
            sentence: { es: "___ la enfermedad Chéjov no pudo venir a Moscú.", en: "___ illness Chekhov could not come to Moscow." },
            options: ["Из-за", "Благодаря", "По", "За"],
            answer: "Из-за",
            explanation: { es: "Causa − → из-за + Р.(2): «Из-за болезни».", en: "Cause − → из-за + genitive(2)." },
          },
          {
            kind: "fill", id: "ex-ca-f1",
            ruTemplate: "Он ___ картину за 30 минут. (нарисовать)",
            answer: "нарисовал",
            hint: { es: "СВ + за + В.(4): «нарисовал за 30 минут» (resultado).", en: "Perfective + за + accusative: «нарисовал за 30 минут»." },
            options: ["нарисовал", "рисовал", "рисует", "нарисовать"],
          },
          {
            kind: "choice", id: "ex-ca-c3",
            context: { es: "Estuvo pintando el cuadro 30 minutos.", en: "He was painting the picture for 30 minutes." },
            sentenceRu: "Он ___ картину 30 минут.",
            sentence: { es: "___ el cuadro 30 minutos.", en: "He ___ the picture for 30 minutes." },
            options: ["рисовал", "нарисовал", "рисует", "нарисовать"],
            answer: "рисовал",
            explanation: { es: "НСВ + duración (sin за): «рисовал 30 минут» (proceso).", en: "Imperfective + duration (no за): «рисовал 30 минут»." },
          },
          {
            kind: "translate", id: "ex-ca-t1",
            es: "Por culpa de la enfermedad, Chéjov no pudo ir al estreno de su obra.",
            answer: "Из-за болезни Чехов не смог приехать на премьеру своей пьесы.",
            accept: ["из-за болезни чехов не смог приехать на премьеру своей пьесы", "из-за болезни чехов не смог приехать на премьеру своей пьесы."],
            hint: { es: "Causa − → из-за + Р.(2) «болезни».", en: "Cause − → из-за + genitive(2)." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas progresivas, solo escritura) ----------
  lessonTest: {
    title: { es: "Test Урок 2 · Дорога в Россию 3 (сертификационный B2)", en: "Lesson 2 Test · Дорога в Россию 3 (certification B2)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (sufijos, equivalencia, caso) ═══════
      { id: "t1", difficulty: "easy", category: "participle",
        prompt: { es: "Прич. наст. I спр: «друг, ___ в Калуге» (жить→живут).", en: "Pres. part. 1st conj.: «друг, ___ в Калуге» (жить→живут)." },
        answer: "живущий",
        trap: { es: "I спр -ут → -ущ-: «живущий».", en: "1st conj. -ут → -ущ-: «живущий»." } },
      { id: "t2", difficulty: "easy", category: "participle",
        prompt: { es: "Прич. наст. II спр: «человек, ___ свою родину» (любить→любят).", en: "Pres. part. 2nd conj.: «человек, ___ свою родину» (любить→любят)." },
        answer: "любящий",
        trap: { es: "II спр -ят → -ящ-: «любящий».", en: "2nd conj. -ят → -ящ-: «любящий»." } },
      { id: "t3", difficulty: "easy", category: "participle",
        prompt: { es: "Прич. наст. pl: «студенты, ___ русский язык» (изучать→изучают).", en: "Pres. part. pl: «студенты, ___ русский язык» (изучать→изучают)." },
        answer: "изучающие",
        trap: { es: "I спр -ют → -ющ-: «изучающие» (plural, -ие).", en: "1st conj. -ют → -ющ-: «изучающие»." } },
      { id: "t4", difficulty: "easy", category: "participle",
        prompt: { es: "Equivalencia: «живущий» = который + ___ (presente НСВ).", en: "Equivalence: «живущий» = который + ___ (present НСВ)." },
        answer: "живёт",
        trap: { es: "Прич. наст. = «который + presente»: «который живёт».", en: "Pres. part. = «который + present»." } },
      { id: "t5", difficulty: "easy", category: "participle",
        prompt: { es: "Прич. прош. -вш-: «артист, ___ стихи» (читать→читал, НСВ).", en: "Past part. -вш-: «артист, ___ стихи» (читал)." },
        answer: "читавший",
        trap: { es: "-вш- del -л: читал → читавший.", en: "-вш- from -л: «читавший»." } },
      { id: "t6", difficulty: "easy", category: "participle",
        prompt: { es: "Прич. прош. СВ: «человек, ___ книги» (написать→написал).", en: "Past part. perfective: «человек, ___ книги» (написать→написал)." },
        answer: "написавший",
        trap: { es: "СВ -вш-: написал → написавший.", en: "Perfective -вш-: «написавший»." } },
      { id: "t7", difficulty: "easy", category: "participle",
        prompt: { es: "Прич. прош. -ш-: «девушка, ___ букет» (нести→нёс, sin -л).", en: "Past part. -ш-: «девушка, ___ букет» (нести→нёс)." },
        answer: "нёсшая",
        trap: { es: "-ш- sin -л: нёс → нёсшая (femenino, -ая).", en: "-ш- no -л: «нёсшая»." } },
      { id: "t8", difficulty: "easy", category: "participle",
        prompt: { es: "Equivalencia: «читавший» = который + ___ (pasado НСВ).", en: "Equivalence: «читавший» = который + ___ (past НСВ)." },
        answer: "читал",
        trap: { es: "Прич. прош. НСВ = «который + читал».", en: "Past part. impf. = «который + читал»." } },
      { id: "t9", difficulty: "easy", category: "participle",
        prompt: { es: "Reflexivo -ся наст.: «учёный, ___ проблемами» (заниматься→занимаются).", en: "Reflexive -ся pres.: «учёный, ___ проблемами» (заниматься→занимаются)." },
        answer: "занимающийся",
        trap: { es: "I спр -ются → -ющ-ся: «занимающийся» (-ся al final).", en: "1st conj. -ются → -ющ-ся: «занимающийся»." } },
      { id: "t10", difficulty: "easy", category: "connector",
        prompt: { es: "Causa +: «___ помощи Чехова построили библиотеки» (gracias a).", en: "Cause +: «___ помощи Чехова построили библиотеки» (thanks to)." },
        answer: "Благодаря",
        trap: { es: "Causa + → благодаря + Д.(3).", en: "Cause + → благодаря + dative(3)." } },
      { id: "t11", difficulty: "easy", category: "connector",
        prompt: { es: "Causa −: «___ болезни Чехов не приехал» (por culpa de).", en: "Cause −: «___ болезни Чехов не приехал» (because of)." },
        answer: "Из-за",
        trap: { es: "Causa − → из-за + Р.(2).", en: "Cause − → из-за + genitive(2)." } },
      { id: "t12", difficulty: "easy", category: "aspect",
        prompt: { es: "НСВ duración: «Он ___ картину 30 минут» (рисовать, proceso).", en: "Imperfective duration: «Он ___ картину 30 минут» (рисовать, process)." },
        answer: "рисовал",
        trap: { es: "НСВ + duración (sin за): «рисовал 30 минут».", en: "Impf. + duration: «рисовал 30 минут»." } },

      // ═══════ 13‑25 · MEDIO (declinación, transformaciones,translate) ═══════
      { id: "t13", difficulty: "medium", category: "participle",
        prompt: { es: "Р.(2): «нет друга, ___ в университете» (работать).", en: "Gen.(2): «нет друга, ___ в университете» (работать)." },
        answer: "работающего",
        trap: { es: "Р.(2) masculino: «работающего» (-его).", en: "Gen.(2) masculine: «работающего»." } },
      { id: "t14", difficulty: "medium", category: "participle",
        prompt: { es: "Д.(3): «позвонил другу, ___ в университете» (работать).", en: "Dat.(3): «позвонил другу, ___ в университете» (работать)." },
        answer: "работающему",
        trap: { es: "Д.(3) masculino: «работающему» (-ему).", en: "Dat.(3) masculine: «работающему»." } },
      { id: "t15", difficulty: "medium", category: "participle",
        prompt: { es: "Т.(5): «говорил с другом, ___ в университете» (работать).", en: "Instr.(5): «говорил с другом, ___ в университете» (работать)." },
        answer: "работающим",
        trap: { es: "Т.(5) masculino: «работающим» (-им).", en: "Instr.(5) masculine: «работающим»." } },
      { id: "t16", difficulty: "medium", category: "participle",
        prompt: { es: "П.(6): «расскажу о друге, ___ в университете» (работать).", en: "Prep.(6): «расскажу о друге, ___ в университете» (работать)." },
        answer: "работающем",
        trap: { es: "П.(6) masculino: «работающем» (-ем).", en: "Prep.(6) masculine: «работающем»." } },
      { id: "t17", difficulty: "medium", category: "participle",
        prompt: { es: "Р.(2) прош.: «фотографии спортсмена, ___ на Олимпиаде» (победить).", en: "Gen.(2) past: «фотографии спортсмена, ___ на Олимпиаде» (победить)." },
        answer: "победившего",
        trap: { es: "Р.(2) masculino прош.: победить→победил→победившего (-его).", en: "Gen.(2) masculine past: «победившего»." } },
      { id: "t18", difficulty: "medium", category: "participle",
        prompt: { es: "Transforma en который: «человек, написавший книги» → «человек, который ___ книги».", en: "Transform to который: «человек, написавший книги» → «человек, который ___ книги»." },
        answer: "написал",
        trap: { es: "Прич. СВ прош. → «который написал».", en: "Perfective past part. → «который написал»." } },
      { id: "t19", difficulty: "medium", category: "participle",
        prompt: { es: "Transforma en который: «студенты, изучающие русский» → «которые ___ русский».", en: "Transform to который: «студенты, изучающие русский» → «которые ___ русский»." },
        answer: "изучают",
        trap: { es: "Прич. наст. НСВ → «которые изучают».", en: "Pres. part. → «которые изучают»." } },
      { id: "t20", difficulty: "medium", category: "participle",
        prompt: { es: "Comas: «Статья, рассказывающая о природе, напечатана» → ¿cuántas comas (detrás, medial)?", en: "Commas: «Статья, рассказывающая о природе, напечатана» → how many commas (after, medial)?" },
        answer: "2",
        trap: { es: "Оборот detrás, medial → 2 comas.", en: "Phrase after, medial → 2 commas." } },
      { id: "t21", difficulty: "medium", category: "participle",
        prompt: { es: "Traduce (прич. наст.): «Los estudiantes que estudian ruso leen periódicos.»", en: "Translate (pres. part.): «Students studying Russian read newspapers.»" },
        answer: "Студенты, изучающие русский язык, читают газеты.",
        accept: ["студенты, изучающие русский язык, читают газеты", "студенты, изучающие русский язык, читают газеты."],
        trap: { es: "I спр -ют → -ющ-: «изучающие» (plural). Оборот medial → 2 comas.", en: "1st conj. → -ющ-: «изучающие». Medial → 2 commas." } },
      { id: "t22", difficulty: "medium", category: "participle",
        prompt: { es: "Traduce (прич. прош. СВ): «Giliarovski es el hombre que escribió libros sobre Moscú.»", en: "Translate (past part. perfective): «Gilyarovsky is the man who wrote books about Moscow.»" },
        answer: "Гиляровский — человек, написавший книги о Москве.",
        accept: ["гиляровский — человек, написавший книги о москве", "гиляровский - человек, написавший книги о москве", "гиляровский — человек, написавший книги о москве."],
        trap: { es: "СВ -вш-: написать→написал→написавший (masculino).", en: "Perfective -вш-: «написавший»." } },
      { id: "t23", difficulty: "medium", category: "aspect",
        prompt: { es: "СВ resultado: «Он ___ картину за 30 минут» (нарисовать).", en: "Perfective result: «Он ___ картину за 30 минут» (нарисовать)." },
        answer: "нарисовал",
        trap: { es: "СВ + за + В.(4): «нарисовал за 30 минут».", en: "Perfective + за + accusative: «нарисовал за 30 минут»." } },
      { id: "t24", difficulty: "medium", category: "connector",
        prompt: { es: "Traduce (causa): «Gracias a la ayuda de Chéjov se construyeron bibliotecas.»", en: "Translate (cause): «Thanks to Chekhov's help libraries were built.»" },
        answer: "Благодаря помощи Чехова были построены библиотеки.",
        accept: ["благодаря помощи чехова были построены библиотеки", "благодаря помощи чехова были построены библиотеки."],
        trap: { es: "Causa + → благодаря + Д.(3) «помощи».", en: "Cause + → благодаря + dative(3)." } },
      { id: "t25", difficulty: "medium", category: "participle",
        prompt: { es: "Прич. прош. -ш- especial: «гости, ___ на обед» (прийти→пришёл→пришедший, pl).", en: "Past part. -ш- special: «гости, ___ на обед» (прийти, pl)." },
        answer: "пришедшие",
        trap: { es: "прийти→пришёл→пришедший; plural «пришедшие» (-ие).", en: "прийти→пришедший; plural «пришедшие»." } },

      // ═══════ 26‑35 · AVANZADO (cadenas, biografías, declinación múltiple) ═══════
      { id: "t26", difficulty: "hard", category: "participle",
        prompt: { es: "Traduce (прич. прош., bio de Nabókov): «Nabókov es un escritor que nació en Petersburgo y vivió toda su vida en el extranjero.»", en: "Translate (past part., Nabokov bio): «Nabokov is a writer born in Petersburg who lived his whole life abroad.»" },
        answer: "Набоков — писатель, родившийся в Петербурге и проживший всю жизнь за границей.",
        accept: ["набоков — писатель, родившийся в петербурге и проживший всю жизнь за границей", "набоков - писатель, родившийся в петербурге и проживший всю жизнь за границей", "набоков — писатель, родившийся в петербурге и проживший всю жизнь за границей."],
        trap: { es: "СВ -вш-ся: родиться→родился→родившийся; прожить→прожил→проживший.", en: "Perfective -вш-: «родившийся», «проживший»." } },
      { id: "t27", difficulty: "hard", category: "participle",
        prompt: { es: "Traduce (прич. наст., bio de Рошаль): «Roshál es un médico que cada día salva a sus pequeños pacientes y les ayuda a estar sanos.»", en: "Translate (pres. part., Roshal bio): «Roshal is a doctor who every day saves his little patients and helps them become healthy.»" },
        answer: "Рошаль — доктор, каждый день спасающий своих маленьких пациентов и помогающий им стать здоровыми.",
        accept: ["рошаль — доктор, каждый день спасающий своих маленьких пациентов и помогающий им стать здоровыми", "рошаль - доктор, каждый день спасающий своих маленьких пациентов и помогающий им стать здоровыми", "рошаль — доктор, каждый день спасающий своих маленьких пациентов и помогающий им стать здоровыми."],
        trap: { es: "I спр -ют/-ют → -ющ-: «спасающий», «помогающий».", en: "1st conj. → -ющ-: «спасающий», «помогающий»." } },
      { id: "t28", difficulty: "hard", category: "participle",
        prompt: { es: "Ordena y escribe (прич. прош. НСВ):", en: "Order and write (past part. imperfective):" },
        answer: "Молодой журналист, писавший статьи, нравился читателям.",
        accept: ["молодой журналист, писавший статьи, нравился читателям", "молодой журналист, писавший статьи, нравился читателям."],
        words: ["Молодой", "журналист,", "писавший", "статьи,", "нравился", "читателям."],
        trap: { es: "НСВ -вш-: писать→писал→писавший. Оборот medial → 2 comas.", en: "Impf. -вш-: «писавший»." } },
      { id: "t29", difficulty: "hard", category: "participle",
        prompt: { es: "Transforma en который (cadena bio de Chéjov): «Вишневский, не знавший причину праздника, сделал так, как просил Чехов.» → «Вишневский, который ___ причину…»", en: "Transform to который: «Вишневский, не знавший причину праздника, сделал так, как просил Чехов.» → «Вишневский, который ___ причину…»" },
        answer: "не знал",
        trap: { es: "Прич. прош. НСВ «не знавший» → «который не знал».", en: "Past part. → «который не знал»." } },
      { id: "t30", difficulty: "hard", category: "participle",
        prompt: { es: "Traduce (cadena прич. прош., bio de Chéjov): «Chéjov era un hombre modesto que no amaba las fiestas ruidosas.»", en: "Translate (past part. chain): «Chekhov was a modest man who did not like noisy parties.»" },
        answer: "Чехов был скромным человеком, не любившим большие и шумные праздники.",
        accept: ["чехов был скромным человеком, не любившим большие и шумные праздники", "чехов был скромным человеком, не любившим большие и шумные праздники."],
        trap: { es: "Т.(5) masculino прош.: любить→любил→«не любившим» (-им).", en: "Instr.(5) masculine past: «не любившим»." } },
      { id: "t31", difficulty: "hard", category: "participle",
        prompt: { es: "Corrige (caso del причастие): «Я позвонил другу, работающий в университете.»", en: "Fix (participle case): «Я позвонил другу, работающий в университете.»" },
        answer: "Я позвонил другу, работающему в университете.",
        accept: ["я позвонил другу, работающему в университете", "я позвонил другу, работающему в университете."],
        trap: { es: "Д.(3) masculino: «работающему» (-ему), no И.(1) «работающий».", en: "Dat.(3) masculine: «работающему»." } },
      { id: "t32", difficulty: "hard", category: "participle",
        prompt: { es: "Corrige (sufijo): «Патриот — человек, любущий свою родину.»", en: "Fix (suffix): «Патриот — человек, любущий свою родину.»" },
        answer: "Патриот — человек, любящий свою родину.",
        accept: ["патриот — человек, любящий свою родину", "патриот - человек, любящий свою родину", "патриот — человек, любящий свою родину."],
        trap: { es: "II спр (любят) → -ящ-: «любящий», no -ущ- «любущий».", en: "2nd conj. → -ящ-: «любящий»." } },
      { id: "t33", difficulty: "hard", category: "participle",
        prompt: { es: "Ordena y escribe (прич. прош. СВ, pl):", en: "Order and write (past part. perfective, pl):" },
        answer: "На вечер пришли студенты, окончившие наш университет.",
        accept: ["на вечер пришли студенты, окончившие наш университет", "на вечер пришли студенты, окончившие наш университет."],
        words: ["На", "вечер", "пришли", "студенты,", "окончившие", "наш", "университет."],
        trap: { es: "СВ -вш-: окончить→окончил→окончившие (plural, -ие).", en: "Perfective -вш-: «окончившие»." } },
      { id: "t34", difficulty: "hard", category: "participle",
        prompt: { es: "Traduce (cadena causal + прич.): «Por culpa de la enfermedad, Chéjov no pudo ir al estreno de su obra, que tuvo un éxito enorme.»", en: "Translate (cause chain + participle): «Because of illness, Chekhov could not come to the premiere of his play, which had enormous success.»" },
        answer: "Из-за болезни Чехов не смог приехать на премьеру своей пьесы, имевшей огромный успех.",
        accept: ["из-за болезни чехов не смог приехать на премьеру своей пьесы, имевшей огромный успех", "из-за болезни чехов не смог приехать на премьеру своей пьесы, имевшей огромный успех."],
        trap: { es: "Causa − → из-за + Р.(2) «болезни»; прич. прош. Р.(2) femenino: иметь→имел→имевшей.", en: "Cause − → из-за + genitive; past part. genitive feminine: «имевшей»." } },
      { id: "t35", difficulty: "hard", category: "participle",
        prompt: { es: "Traduce (cadena bio de Тютчев, прич. наст. + прош.): «Tiútchev era un poeta que amaba y comprendía la naturaleza, que escribe poemas extraordinariamente bellos.»", en: "Translate (Tyutchev bio chain, pres. + past part.): «Tyutchev was a poet loving and understanding nature, writing extraordinarily beautiful poems.»" },
        answer: "Тютчев — поэт, любящий и понимающий природу, пишущий необыкновенно красивые стихи о природе.",
        accept: ["тютчев — поэт, любящий и понимающий природу, пишущий необыкновенно красивые стихи о природе", "тютчев - поэт, любящий и понимающий природу, пишущий необыкновенно красивые стихи о природе", "тютчев — поэт, любящий и понимающий природу, пишущий необыкновенно красивые стихи о природе."],
        trap: { es: "Прич. наст. II спр (-ящ-): «любящий», «понимающий»; I спр (-ющ-): «пишущий».", en: "Pres. part. 2nd conj.: «любящий», «понимающий»; 1st conj.: «пишущий»." } },
    ],
  },
};
