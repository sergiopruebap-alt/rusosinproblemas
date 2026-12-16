import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE III · УРОК 1 (Дорога в Россию 3, сертификационный B2 / ТРКИ-2)
//  PDF: «Дорога в Россию 3» (первый уровень - II), Урок 1 (págs. 2–35).
//  Тема: «Биография человека, его семья, его интересы и увлечения».
//  Речевые образцы (verbatim del libro):
//    «Московский университет был основан М.В. Ломоносовым в 1755 году.
//     Коллекция картин собиралась им долгие годы.»
//  Грамматический материал del урока (verbatim del índice del libro):
//    I.  Активные и пассивные конструкции с глаголами НСВ и СВ.
//    II. Употребление глаголов с частицей -СЯ.
//  Тексты del урока: «Проблемы семьи», фрагмент биографии А.П. Чехова
//    (о пьесе «Чайка»), «Открытие» (по рассказу А.П. Чехова),
//    биографии Третьякова, Бехтерева, Шостаковича, Ломоносова, Васнецова,
//    Эйнштейна, Менделеева.
//  Es la PRIMERA lección del Libro 3 (сертификационный B2): introduce el
//  contraste АКТИВ ↔ ПАСИВ en sus dos realizaciones — НСВ con -ся
//  («изучается студентом», proceso) y СВ con краткие причастия
//  («был основан Ломоносовым», resultado) — y el sistema completo de los
//  5 usos de la partícula -СЯ (pasivo, reflexivo, recíproco, involuntario,
//  sin-par). El agente pasivo va en творительный (5): «кем?».
// ============================================================

export const B3L1_MODULE: DorogaModule = {
  id: "b3-l1",
  book: 3,
  lesson: 1,
  fase: "III",
  urokTitleRu:
    "Московский университет был основан М.В. Ломоносовым в 1755 году. Коллекция картин собиралась им долгие годы.",
  urokTitleEs:
    "La Universidad de Moscú fue fundada por M.V. Lomonósov en 1755. La colección de cuadros fue reunida por él durante muchos años.",
  skill: {
    es: "Distinguir глаголы переходные (con objeto en В.(4): «читает книгу») de непереходные (sin objeto: «отдыхает»), base de toda voz pasiva.\nConstruir ПАССИВ con НСВ mediante -ся: el paciente sube a И.(1), el agente baja a Т.(5) «кем?» — «Иностранный язык изучается студентом», «Коллекция собиралась им долгие года» (proceso, presente/pasado/futuro: изучается/изучался/будет изучаться).\nConstruir ПАССИВ con СВ mediante КРАТКИЕ причастия (-н/-ён/-т): «Университет был основан Ломоносовым», «Теория была создана Эйнштейном», «Америка была открыта Колумбом», «Полёт будет совершён Гагариным» — con la formación сделать→сделан, решить→решён, открыть→открыт, принять→принят.\nDominar los CINCO usos de -СЯ: (1) pasivo НСВ (изучается), (2) собственно-возвратные = себя (одевается, умывается), (3) взаимно-возвратные + с кем?(5) (встречаются, ссорятся), (4) непроизвольное (окно открылось, погода меняется), (5) sin -ся no existen (смеяться, бояться, заниматься, ложиться, улыбаться).\nTransformar актив ↔ пассив en ambos aspectos, identificando cuándo el ruso prefiere la pasiva (agente irrelevante/desconocido/general: «в Москве строится новая станция»).",
    en: "Distinguish transitive verbs (with an object in acc.(4): «читает книгу») from intransitive (no object: «отдыхает»), the basis of all passive voice.\nBuild the PASSIVE with imperfective via -ся: the patient rises to nom.(1), the agent drops to instr.(5) «кем?» — «Иностранный язык изучается студентом» (process, present/past/future: изучается/изучался/будет изучаться).\nBuild the PASSIVE with perfective via SHORT-FORM participles (-н/-ён/-т): «Университет был основан Ломоносовым», «Теория была создана Эйнштейном», «Америка была открыта Колумбом» — formation сделать→сделан, решить→решён, открыть→открыт, принять→принят.\nMaster the FIVE uses of -СЯ: (1) passive imperfective, (2) reflexive = себя (одевается), (3) reciprocal + с кем?(5) (встречаются), (4) involuntary (окно открылось), (5) no -ся-less form (смеяться, бояться).\nTransform active ↔ passive in both aspects, spotting when Russian prefers the passive (agent irrelevant/unknown/general: «в Москве строится новая станция»).",
  },
  requires: ["b2-l7"], // entrada al Libro 3: parte del B1 (Libro 2) ya adquirido.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 1.1 Переходные и непереходные глаголы ----
    {
      id: "b3l1-transitive",
      title: {
        es: "Переходные и непереходные глаголы (base de la voz pasiva)",
        en: "Transitive and intransitive verbs (basis of the passive voice)",
      },
      ruleStructured: {
        lead: {
          es: "Solo los глаголы переходные (transitivos) pueden formar pasiva en ruso: son los que llevan objeto directo en винительный (4) «что? / кого?». Los непереходные (intransitivos: отдыхать, работать, заниматься) no tienen objeto y no se pasivizan. El Урок 1 abre con esta oposición porque toda pasiva nace de un verbo transitivo.",
          en: "Only transitive verbs can form the passive in Russian: those that take a direct object in the accusative (4) «что? / кого?». Intransitive verbs (отдыхать, работать, заниматься) have no object and cannot be passivized. Lesson 1 opens with this opposition because every passive is born from a transitive verb.",
        },
        points: [
          { tag: { es: "переходные + В.(4)", en: "transitive + acc.(4)" }, text: { es: "llevan objeto directo: «Виктор читает книгу» (что?), «Анна написала письмо», «Друзья будут изучать химию».", en: "take a direct object: «Виктор читает книгу» (что?), «Анна написала письмо», «Друзья будут изучать химию»." } },
          { tag: { es: "непереходные", en: "intransitive" }, text: { es: "sin objeto: «Виктор отдыхает», «Анна работала», «Друзья будут заниматься». No forman pasiva.", en: "no object: «Виктор отдыхает», «Анна работала», «Друзья будут заниматься». No passive." } },
          { tag: { es: "pregunta-clave", en: "key question" }, text: { es: "«что (с)делать?» + объект (4) → переходный. Si el verbo responde «что делает?» SIN objeto, es непереходный.", en: "«что (с)делать?» + object (4) → transitive. If the verb answers «что делает?» WITHOUT an object, it is intransitive." } },
          { tag: { es: "tronco de la pasiva", en: "trunk of the passive" }, text: { es: "Solo los переходные dan pasiva: «читает книгу» → «книга читается»; «отдыхает» → *(no pasiva).", en: "Only transitives yield a passive: «читает книгу» → «книга читается»; «отдыхает» → *(no passive)." } },
        ],
      },
      rule: {
        es: "El ruso divide los verbos en переходные (transitivos) y непереходные (intransitivos) según admitan objeto directo en винительный падеж (4). Los переходные responden «что (с)делать?» con un объект en acusativo: «Виктор читает книгу» (что? — книгу, В.(4)), «Анна написала письмо», «Друзья будут изучать химию», «Студент изучает иностранный язык». Los непереходные no llevan objeto: «Виктор отдыхает», «Анна работала», «Друзья будут заниматься». Esta distinción es la puerta de la voz pasiva: SOLO los verbos переходные pueden pasivizarse, porque la pasiva consiste en promover el objeto (В.(4)) a sujeto (И.(1)) y degradar el agente a творительный (5). Un verbo sin objeto no tiene nada que promover. Por eso «книга читается» nace de «читает книгу», pero «отдыхает» no tiene pasiva. La trampa del hispanohablante es leve aquí — el concepto «transitivo/intransitivo» existe en español —, pero conviene anclarlo porque el Урок 1 lo usa inmediatamente: toda pasiva del урок parte de un verbo de la columna derecha de la Таблица 1 (читать, написать, изучать, решать, строить, открыть, создать).",
        en: "Russian divides verbs into transitive (переходные) and intransitive (непереходные) by whether they take a direct object in the accusative (4). Transitives answer «что (с)делать?» with an object: «Виктор читает книгу». Intransitives take no object: «Виктор отдыхает». This distinction is the gateway to the passive voice: ONLY transitive verbs can be passivized, because passivization promotes the object (acc.(4)) to subject (nom.(1)) and demotes the agent to the instrumental (5). A verb with no object has nothing to promote. Hence «книга читается» comes from «читает книгу», but «отдыхает» has no passive.",
      },
      why: {
        es: "El español marca el objeto directo con la preposición «a» cuando es persona («veo a María») y con nada cuando es cosa («leo el libro»). El ruso no usa preposición: marca el objeto en la TERMINACIÓN del acusativo (4) — «книгу», «письмо», «химию». Es el mismo trabajo mental (señalar el paciente), empaquetado en la cola del sustantivo.\n\nLo inevitable es aceptar que la pasiva rusa no es un lujo: nace mecánicamente de cualquier verbo transitivo. Donde el español dice «el libro ES LEÍDO POR el estudiante» (ser + participio + por), el ruso dirá «книга читается студентом» (-ся + instrumental) o «книга была прочитана студентом» (краткое причастие + instrumental). Pero ninguna de las dos construcciones existe si el verbo no era transitivo. Por eso el урок empieza por separar переходные de непереходные: es el censo de verbos con derecho a pasiva.",
        en: "Spanish marks the direct object with the preposition «a» for persons («veo a María») and with nothing for things («leo el libro»). Russian uses no preposition: it marks the object in the accusative ENDING — «книгу», «письмо», «химию». Same mental job, packaged in the noun's tail.\n\nWhat is inevitable is accepting that the Russian passive is no luxury: it is born mechanically from any transitive verb. Where Spanish says «el libro ES LEÍDO POR el estudiante», Russian says «книга читается студентом». But neither construction exists if the verb was not transitive. Hence the lesson starts by separating transitives from intransitives: a census of verbs with the right to a passive.",
      },
      table: {
        caption: {
          es: "Таблица 1 · Непереходные (sin objeto) vs Переходные (+ что? В.(4))",
          en: "Table 1 · Intransitive (no object) vs Transitive (+ что? acc.(4))",
        },
        headers: [
          { es: "непереходный", en: "intransitive" },
          { es: "переходный + В.(4)", en: "transitive + acc.(4)" },
          { es: "¿pasiva?", en: "passive?" },
        ],
        rows: [
          { label: { es: "отдыхает", en: "отдыхает" }, cells: ["читает книгу", "да → книга читается"] },
          { label: { es: "работала", en: "работала" }, cells: ["написала письмо", "да → письмо написано"] },
          { label: { es: "будут заниматься", en: "будут заниматься" }, cells: ["будут изучать химию", "да → химия изучается"] },
        ],
      },
      examples: [
        { ru: "Виктор отдыхает. (непереходный)", es: "Víktor descansa. (intransitivo)", en: "Victor is resting. (intransitive)" },
        { ru: "Виктор читает книгу. (переходный + В.(4))", es: "Víktor lee un libro. (transitivo + acc.)", en: "Victor reads a book. (transitive + acc.)" },
        { ru: "Анна работала. (непереходный)", es: "Ana trabajaba. (intransitivo)", en: "Anna was working. (intransitive)" },
        { ru: "Анна написала письмо. (переходный + В.(4))", es: "Ana escribió una carta. (transitivo + acc.)", en: "Anna wrote a letter. (transitive + acc.)" },
        { ru: "Друзья будут заниматься. (непереходный)", es: "Los amigos van a estudiar. (intransitivo)", en: "The friends will study. (intransitive)" },
        { ru: "Друзья будут изучать химию. (переходный + В.(4))", es: "Los amigos van a estudiar química. (transitivo + acc.)", en: "The friends will study chemistry. (transitive + acc.)" },
      ],
      microCheck: [
        {
          prompt: { es: "Elige el verbo transitivo.", en: "Pick the transitive verb." },
          ru: "Анна ___ письмо.",
          options: ["написала", "отдыхала", "работала", "занималась"],
          answer: "написала",
          explanation: { es: "«написала письмо» lleva objeto В.(4) → переходный.", en: "«написала письмо» takes an acc.(4) object → transitive." },
          trap: { es: "Trampa: «отдыхала/работала/занималась» no llevan objeto → непереходные.", en: "Trap: «отдыхала/работала/занималась» take no object → intransitive." },
        },
        {
          prompt: { es: "Completa: «El estudiante estudia un idioma extranjero».", en: "Complete: 'The student studies a foreign language'." },
          ru: "Студент изучает ___ язык.",
          options: ["иностранный", "русский", "трудный", "новый"],
          answer: "иностранный",
          explanation: { es: "Regla: «изучать» es un verbo transitivo: necesita un objeto directo en acusativo, y aquí ese objeto es «иностранный язык».\nAsí se ve: «Студент изучает иностранный язык.»", en: "Rule: «изучать» is a transitive verb: it needs a direct object in the accusative, and here that object is «иностранный язык».\nLike this: 'Студент изучает иностранный язык.'" },
          trap: { es: "Ojo: sin objeto la frase queda incompleta: «изучать» siempre lleva algo que se estudia («изучает язык», «изучает химию»).", en: "Watch out: without an object the sentence is incomplete: «изучать» always takes something that is studied («изучает язык», «изучает химию»)." },
        },
        {
          prompt: { es: "¿Cuál NO forma pasiva?", en: "Which does NOT form a passive?" },
          ru: "___",
          options: ["отдыхать", "читать", "строить", "открыть"],
          answer: "отдыхать",
          explanation: { es: "«отдыхать» es непереходный (sin objeto) → sin pasiva.", en: "«отдыхать» is intransitive (no object) → no passive." },
          trap: { es: "Trampa: «читать/строить/открыть» son переходные (+ В.(4)) y sí se pasivizan.", en: "Trap: «читать/строить/открыть» are transitive and do passivize." },
        },
      ],
    },

    // ---- 1.2 Пассивные конструкции с глаголами НСВ (-ся) ----
    {
      id: "b3l1-passive-ncv",
      title: {
        es: "Пассив НСВ: что?(1) + глагол -ся + кем?(5) (proceso)",
        en: "Imperfective passive: что?(1) + -ся verb + кем?(5) (process)",
      },
      ruleStructured: {
        lead: {
          es: "La voz pasiva con глаголы НСВ se forma con la partícula -СЯ: el PACIENTE sube a sujeto (И.(1), «что?»), el verbo lleva -ся en presente/pasado/futuro (изучается/изучался/будет изучаться), y el AGENTE baja a творительный (5) «кем?». Expresa PROCESO o acción habitual: «Иностранный язык изучается студентом», «Коллекция картин собиралась им долгие годы».",
          en: "The passive with imperfective verbs is formed with the particle -СЯ: the PATIENT rises to subject (nom.(1), «что?»), the verb carries -ся in present/past/future (изучается/изучался/будет изучаться), and the AGENT drops to the instrumental (5) «кем?». It expresses PROCESS or habitual action: «Иностранный язык изучается студентом».",
        },
        points: [
          { tag: { es: "activo → pasivo", en: "active → passive" }, text: { es: "«Студент (кто?1) изучает (НСВ) язык (что?4)» → «Язык (что?1) изучается (НСВ+-ся) студентом (кем?5)».", en: "«Студент (who?1) изучает (НСВ) язык (what?4)» → «Язык (what?1) изучается (НСВ+-ся) студентом (by whom?5)»." } },
          { tag: { es: "tiempos -ся", en: "-ся tenses" }, text: { es: "presente: изучается; pasado: изучался (m)/изучалась (f)/изучалось (n)/изучались (pl); futuro: будет изучаться.", en: "present: изучается; past: изучался/изучалась/изучалось/изучались; future: будет изучаться." } },
          { tag: { es: "agente Т.(5)", en: "agent instr.(5)" }, text: { es: "«студентом», «преподавателями», «им» (он→им), «ею» (она→ею), «ими» (они→ими). Puede omitirse si no importa.", en: "«студентом», «преподавателями», «им» (он→им). May be omitted if irrelevant." } },
          { tag: { es: "valor: proceso", en: "value: process" }, text: { es: "НСВ pasiva = acción en curso/habitual: «строится новая станция» (se está construyendo), «выбирается раз в 4 года» (se elige cada 4 años).", en: "НСВ passive = ongoing/habitual action: «строится новая станция», «выбирается раз в 4 года»." } },
          { tag: { es: "orden", en: "word order" }, text: { es: "«что? изучается кем?» o «кем? изучается что?» — ambas órdenes válidas; la pasiva prefiere paciente primero.", en: "«что? изучается кем?» or «кем? изучается что?» — both valid; passive prefers patient first." } },
        ],
      },
      rule: {
        es: "La voz pasiva con verbos НСВ se construye con la partícula -СЯ añadida al verbo. El mecanismo: el objeto del activo (В.(4)) se PROMUEVE a sujeto en nominativo (И.(1) «что?»); el verbo recibe -ся y conjugan presente/pasado/futuro igual que un verbo normal (изучается / изучался-изучалась-изучалось-изучались / будет изучаться); el sujeto del activo se DEGRADA a творительный падеж (5) «кем?» — «Студент изучает иностранный язык» → «Иностранный язык изучается студентом». El libro ilustra el esquema con tres pares: «Студенты пишут дипломные работы» → «Дипломные работы пишутся студентами»; «Учёные будут решать проблему» → «Проблема будет решаться учёными». El valor semántico es el PROCESO o la acción habitual, no el resultado: por eso se usa НСВ. Los textos del урок lo llenan de ejemplos reales: «Коллекция картин собиралась им долгие годы» (Третьяков), «научная работа продолжалась его дочерью и внуком» (Бехтерев), «Седьмая симфония создавалась композитором в начале войны» (Шостакович), «Лекции читались иностранными преподавателями» (Ломоносов). La trampa del hispanohablante es doble: (1) querer usar «быть + participio» como en español («язык есть изучаем» — no existe en presente); el ruso de proceso usa -ся sin auxiliar; (2) poner el agente en «от» o «из» calzando «por»: el ruso exige творительный sin preposición — «студентом», no «от студента».",
        en: "The passive with imperfective verbs is built with the particle -СЯ added to the verb. The mechanism: the active object (acc.(4)) is PROMOTED to subject in the nominative (nom.(1) «что?»); the verb takes -ся and conjugates present/past/future normally; the active subject is DEMOTED to the instrumental (5) «кем?» — «Студент изучает иностранный язык» → «Иностранный язык изучается студентом». The semantic value is PROCESS or habitual action, not result: hence НСВ. The trap: (1) wanting to use «быть + participle» as in Spanish — Russian process passive uses -ся with no auxiliary; (2) putting the agent in «от/из» calquing «por» — Russian requires the bare instrumental: «студентом».",
      },
      why: {
        es: "El español expresa el proceso pasivo con «ser + gerundio» o «se + verbo»: «el libro ES SIENDO leído», «se lee el libro», «el libro SE LEE». Dos recursos: el perifrástico «ser + participio» y el «se» reflejo-pasivo. El ruso los FUSIONA: la partícula -ся hace el trabajo del «se» español y se engancha al verbo — «книга читается» = «el libro se lee / es leído». Y el agente, que en español va con «por» («por el estudiante»), en ruso va en творительный SIN preposición: «студентом».\n\nLo inevitable es el reordenamiento de papeles. En el activo «студент (1) изучает язык (4)» el agente es sujeto y el paciente es acusativo. Al pasivizar, los papeles se intercambian: «язык (1) изучается студентом (5)». El paciente asciende a nominativo, el agente desciende a instrumental. Es exactamente la misma permuta que en español «el estudiante lee el libro» → «el libro es leído por el estudiante», pero el ruso la marca con -ся + caso en vez de con «ser + por». Por eso el Урок 1 insiste en el esquema А/П: «кто?(1) изучает что?(4)» ↔ «что?(1) изучается кем?(5)».",
        en: "Spanish expresses the passive process with «ser + gerund» or «se + verb»: «se lee el libro», «el libro se lee». Russian FUSES them: the -ся particle does the job of Spanish «se» and attaches to the verb — «книга читается» = «the book is read / is being read». And the agent, which in Spanish goes with «por», in Russian goes in the bare instrumental: «студентом».\n\nWhat is inevitable is the reshuffling of roles. On passivization the patient rises to nominative, the agent drops to instrumental. Exactly the same permutation as Spanish «el estudiante lee el libro» → «el libro es leído por el estudiante», but Russian marks it with -ся + case instead of «ser + por».",
      },
      table: {
        caption: {
          es: "Таблица 2 · Актив (кто?1 НСВ что?4) ↔ Пассив (что?1 НСВ+-ся кем?5)",
          en: "Table 2 · Active (who?1 НСВ what?4) ↔ Passive (what?1 НСВ+-ся by whom?5)",
        },
        headers: [
          { es: "актив", en: "active" },
          { es: "пассив НСВ (-ся)", en: "imperfective passive (-ся)" },
          { es: "tiempo", en: "tense" },
        ],
        rows: [
          { label: { es: "Студент изучает язык", en: "Студент изучает язык" }, cells: ["Язык изучается студентом", "presente"] },
          { label: { es: "Студент изучал язык", en: "Студент изучал язык" }, cells: ["Язык изучался студентом", "pasado"] },
          { label: { es: "Учёные будут решать проблему", en: "Учёные будут решать проблему" }, cells: ["Проблема будет решаться учёными", "futuro"] },
          { label: { es: "Третьяков собирал коллекцию", en: "Третьяков собирал коллекцию" }, cells: ["Коллекция собиралась им долгие годы", "pasado (proceso)"] },
        ],
      },
      examples: [
        { ru: "Иностранный язык изучается / изучался студентом.", es: "El idioma extranjero es/era estudiado por el estudiante.", en: "The foreign language is/was studied by the student." },
        { ru: "Дипломные работы пишутся студентами на пятом курсе.", es: "Los trabajos de grado son escritos por los estudiantes en quinto curso.", en: "The diploma works are written by fifth-year students." },
        { ru: "Эта сложная научная проблема будет решаться учёными.", es: "Este difícil problema científico será resuelto (en proceso) por los científicos.", en: "This difficult scientific problem will be solved by the scientists." },
        { ru: "Коллекция картин собиралась им долгие годы.", es: "La colección de cuadros fue reunida por él durante muchos años.", en: "The collection of paintings was gathered by him over many years." },
        { ru: "Лекции читались иностранными преподавателями.", es: "Las conferencias eran leídas por profesores extranjeros.", en: "The lectures were read by foreign professors." },
        { ru: "Седьмая симфония создавалась композитором в начале войны.", es: "La Séptima sinfonía era creada por el compositor al inicio de la guerra.", en: "The Seventh Symphony was being created by the composer at the start of the war." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «El idioma es estudiado por el estudiante».", en: "Complete: 'The language is studied by the student'." },
          ru: "Язык ___ студентом.",
          options: ["изучается", "изучает", "изучал", "изучить"],
          answer: "изучается",
          explanation: { es: "НСВ пассив presente: «изучается» (-ся) + кем? Т.(5) «студентом».", en: "НСВ passive present: «изучается» (-ся) + instr.(5) «студентом»." },
          trap: { es: "Trampa: «изучает» es activo (sin -ся); la pasiva exige -ся.", en: "Trap: «изучает» is active (no -ся); the passive requires -ся." },
        },
        {
          prompt: { es: "Completa con «estudiantes».", en: "Complete with 'students'." },
          ru: "изучается ___",
          options: ["студентами", "студенты", "студентов", "студентам"],
          answer: "студентами",
          explanation: { es: "Agente → Т.(5) pl: «студентами» (-ами).", en: "Agent → instr.(5) pl: «студентами»." },
          trap: { es: "Trampa: «студентов» es Р.(2); «студентам» Д.(3). El agente pasivo es Т.(5).", en: "Trap: «студентов» is gen.; «студентам» dat. The passive agent is instr.(5)." },
        },
        {
          prompt: { es: "Completa con el auxiliar «быть».", en: "Complete with the auxiliary 'быть'." },
          ru: "Проблема ___ решаться учёными.",
          options: ["будет", "была", "есть", "было"],
          answer: "будет",
          explanation: { es: "Futuro НСВ pasiva: «будет + infinitivo -ся»: «будет решаться».", en: "Future imperfective passive: «будет + -ся infinitive»: «будет решаться»." },
          trap: { es: "Trampa: «была» sería pasado («была решена», СВ); НСВ futuro = «будет решаться».", en: "Trap: «была» would be past; imperfective future = «будет решаться»." },
        },
      ],
    },

    // ---- 1.3 Случаи употребления пассивных конструкций с НСВ ----
    {
      id: "b3l1-passive-ncv-use",
      title: {
        es: "Случаи употребления: cuándo el ruso prefiere la pasiva НСВ",
        en: "Use cases: when Russian prefers the imperfective passive",
      },
      ruleStructured: {
        lead: {
          es: "El ruso prefiere la pasiva НСВ cuando el AGENTE no importa, es desconocido o es general (la gente, se). Entonces se OMITE el творительный y queda «что? + глагол -ся + когда?/где?»: «В Москве строится новая станция метро», «президент выбирается один раз в 4 года». Equivale al «se» impersonal español: «se construye», «se elige».",
          en: "Russian prefers the imperfective passive when the AGENT does not matter, is unknown or is general (people, one). Then the instrumental is OMITTED and what remains is «что? + -ся verb + когда?/где?»: «В Москве строится новая станция метро», «президент выбирается один раз в 4 года». It equals Spanish impersonal «se».",
        },
        points: [
          { tag: { es: "agente omitido", en: "agent omitted" }, text: { es: "«В Москве строится новая станция метро» (sin «кем») = se construye una nueva estación. El agente (los obreros) es irrelevante.", en: "«В Москве строится новая станция метро» (no «кем») = a new station is being built. The agent is irrelevant." } },
          { tag: { es: "general/impersonal", en: "general/impersonal" }, text: { es: "«президент выбирается раз в 4 года» = se elige al presidente cada 4 años. Acción habitual, agente = la sociedad.", en: "«президент выбирается раз в 4 года» = the president is elected every 4 years. Habitual action, agent = society." } },
          { tag: { es: "activo impersonal", en: "active impersonal" }, text: { es: "El activo sin sujeto expresa lo mismo: «в Москве строят станцию» (3.ª pl sin sujeto) = «строится станция». Ambos válidos.", en: "The active without a subject expresses the same: «в Москве строят станцию» (3rd pl, no subject) = «строится станция». Both valid." } },
          { tag: { es: "cuándo se usa", en: "when used" }, text: { es: "Anuncios, noticias, reglamentos: «лекарства продаются по рецепту», «курить запрещается», «билеты продаются водителем».", en: "Announcements, news, rules: «лекарства продаются по рецепту», «курить запрещается»." } },
        ],
      },
      rule: {
        es: "La pasiva НСВ tiene un uso característico que el Урок 1 aísla en la Таблица 3: cuando el AGENTE es irrelevante, desconocido o general (la gente, se), el творительный se OMITe y la frase queda como «когда?/где? + что?(1) + глагол-ся». Los ejemplos del libro son directos: «В России президента выбирают один раз в 4 года» (activo impersonal, 3.ª pl sin sujeto) equivale a «президент выбирается один раз в 4 года» (pasiva НСВ sin agente); «В Москве строят новую станцию метро» equivale a «строится новая станция метро»; «В январе в Кремле проводят новогодние ёлки» equivale a «проводятся новогодние ёлки». Esta pasiva sin agente es el equivalenteexacto del «se» impersonal español: «se elige», «se construye», «se celebran». El урок la ilustra con anuncios reales de la página de apertura: «Лекарства продаются только по рецепту» (se venden solo con receta), «Книги выдаются только по читательским билетам» (se prestan solo con carnet), «В нашем самолёте курить запрещается» (está prohibido fumar), «Проездные билеты продаются водителем» (se venden los abonos por el conductor), «На летние курсы принимаются все желающие» (se acepta a todos los interesados), «В банке обменивается валюта всех стран» (se cambia moneda de todos los países). La trampa del hispanohablante es no reconocer este «se» ruso: al leer «строится» hay que traducir mentalmente «se está construyendo», no «está construyéndose a sí mismo» (que sería el -ся involuntario del tipo 4). El contexto — un anuncio, una noticia, un reglamento — desambigua: si hay un paciente sin agente y el verbo es transitivo НСВ con -ся, es pasiva impersonal.",
        en: "The imperfective passive has a characteristic use that Lesson 1 isolates in Table 3: when the AGENT is irrelevant, unknown or general, the instrumental is OMITTED and the sentence becomes «когда?/где? + что?(1) + -ся verb». «В Москве строится новая станция метро» = «se construye una nueva estación». This agentless passive is the exact equivalent of Spanish impersonal «se». The trap is not recognizing this Russian «se»: reading «строится» one must mentally translate «se está construyendo», not «is building itself». The context — an announcement, news, a rule — disambiguates.",
      },
      why: {
        es: "El español recurre al «se» impersonal cuando el agente no importa: «se vende», «se alquila», «se prohíbe fumar», «se elige presidente cada cuatro años». Ese «se» no es reflexivo (no se vende a sí mismo), es una marca de impersonalidad/pasiva. El ruso NO tiene un pronombre «se» suelto: lo SUSTITUYE por la partícula -ся pegada al verbo transitivo. «продаётся» = «se vende», «выдаются» = «se prestan», «запрещается» = «se prohíbe».\n\nLo inevitable es leer -ся como un CAMALEÓN contextual. La misma partícula -ся vale para pasiva («книга читается»), reflexivo («он одевается») e involuntario («окно открылось»). El Урок 1 los separa en cinco tipos justamente porque la forma es una sola y el sentido lo decide el contexto. Aquí, en el tipo 1 (pasivo НСВ sin agente), la pista es el REGISTRO: anuncios, letreros, noticias, reglamentos — el terreno donde el español despliega su «se».",
        en: "Spanish resorts to impersonal «se» when the agent does not matter: «se vende», «se alquila», «se prohíbe fumar». That «se» is not reflexive, it is a mark of impersonality/passive. Russian has no loose «se» pronoun: it REPLACES it with the -ся particle glued to the transitive verb. «продаётся» = «se vende», «выдаются» = «se prestan».\n\nWhat is inevitable is reading -ся as a contextual CHAMELEON. The same -ся serves passive, reflexive and involuntary. Lesson 1 separates them into five types precisely because the form is one and the sense is decided by context. Here, in type 1 (agentless imperfective passive), the clue is the REGISTER: announcements, signs, news, rules.",
      },
      table: {
        caption: {
          es: "Таблица 3 · Pasiva НСВ sin agente (agente irrelevante/desconocido/general)",
          en: "Table 3 · Agentless imperfective passive (irrelevant/unknown/general agent)",
        },
        headers: [
          { es: "актив impersonal", en: "impersonal active" },
          { es: "пассив НСВ (-ся)", en: "imperfective passive (-ся)" },
          { es: "español «se»", en: "Spanish «se»" },
        ],
        rows: [
          { label: { es: "президента выбирают раз в 4 года", en: "президента выбирают раз в 4 года" }, cells: ["президент выбирается раз в 4 года", "se elige cada 4 años"] },
          { label: { es: "в Москве строят новую станцию", en: "в Москве строят новую станцию" }, cells: ["строится новая станция", "se construye una estación"] },
          { label: { es: "в Кремле проводят новогодние ёлки", en: "в Кремле проводят ёлки" }, cells: ["проводятся новогодние ёлки", "se celebran las fiestas"] },
        ],
      },
      examples: [
        { ru: "В России президент выбирается один раз в 4 года.", es: "En Rusia el presidente se elige una vez cada 4 años.", en: "In Russia the president is elected once every 4 years." },
        { ru: "В Москве строится новая станция метро.", es: "En Moscú se construye una nueva estación de metro.", en: "In Moscow a new metro station is being built." },
        { ru: "Лекарства продаются только по рецепту.", es: "Los medicamentos se venden solo con receta.", en: "Medicines are sold only by prescription." },
        { ru: "Книги выдаются только по читательским билетам.", es: "Los libros se prestan solo con carnet de lector.", en: "Books are issued only against reader cards." },
        { ru: "В нашем самолёте курить запрещается.", es: "En nuestro avión se prohíbe fumar.", en: "Smoking is forbidden on our plane." },
        { ru: "На летние курсы принимаются все желающие.", es: "A los cursos de verano se acepta a todos los interesados.", en: "All those interested are accepted to the summer courses." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «En Moscú se está construyendo una nueva estación de metro».", en: "Complete: 'A new metro station is being built in Moscow'." },
          ru: "В Москве ___ новая станция метро.",
          options: ["строится", "построена", "строилась", "строятся"],
          answer: "строится",
          explanation: { es: "Regla: la pasiva de proceso del verbo imperfectivo se forma con «-ся» y concuerda con lo que sufre la acción: «станция строится».\nAsí se ve: «В Москве строится новая станция метро.»", en: "Rule: the progressive passive of an imperfective verb is formed with «-ся» and agrees with the thing undergoing the action: «станция строится».\nLike this: 'В Москве строится новая станция метро.'" },
          trap: { es: "Ojo: «построена» dice que ya está terminada, «строилась» es pasado y «строятся» es plural: «станция» es singular.", en: "Watch out: «построена» says it is already finished, «строилась» is past and «строятся» is plural: «станция» is singular." },
        },
        {
          prompt: { es: "Completa: «Se venden solo con receta».", en: "Complete: 'They are sold only by prescription'." },
          ru: "Лекарства ___ только по рецепту.",
          options: ["продаются", "продаётся", "проданы", "продавать"],
          answer: "продаются",
          explanation: { es: "Regla: en un aviso se usa la pasiva del verbo imperfectivo con «-ся», igual que el español «se venden»: «лекарства продаются».\nAsí se ve: «Лекарства продаются только по рецепту.»", en: "Rule: an announcement uses the passive of the imperfective verb with «-ся», like Spanish “se venden”: «лекарства продаются».\nLike this: 'Лекарства продаются только по рецепту.'" },
          trap: { es: "Ojo: «продаётся» es singular y «лекарства» es plural; «проданы» dice que ya se vendieron y «продавать» es el infinitivo.", en: "Watch out: «продаётся» is singular and «лекарства» is plural; «проданы» says they have already been sold and «продавать» is the infinitive." },
        },
        {
          prompt: { es: "Completa: «Las entradas las vende el conductor».", en: "Complete: 'The tickets are sold by the driver'." },
          ru: "Билеты продаются ___.",
          options: ["водителем", "водители", "водитель", "водителя"],
          answer: "водителем",
          explanation: { es: "Regla: cuando importa quién hace la acción, el agente va en instrumental: «продаются водителем».\nAsí se ve: «Билеты продаются водителем.»", en: "Rule: when it matters who performs the action, the agent goes in the instrumental: «продаются водителем».\nLike this: 'Билеты продаются водителем.'" },
          trap: { es: "Ojo: «водитель» es nominativo y «водителя» es genitivo o acusativo; «водители» es plural y aquí hay un solo vendedor.", en: "Watch out: «водитель» is nominative and «водителя» is genitive or accusative; «водители» is plural and here there is one seller." },
        },
      ],
    },

    // ---- 1.4 Пассивные конструкции с глаголами СВ (краткие причастия) ----
    {
      id: "b3l1-passive-cv",
      title: {
        es: "Пассив СВ: что?(1) + был/будет + краткое причастие + кем?(5)",
        en: "Perfective passive: что?(1) + был/будет + short participle + кем?(5)",
      },
      ruleStructured: {
        lead: {
          es: "La voz pasiva con глаголы СВ se forma con КРАТКИЕ страдательные причастия (-н/-ён/-т): основан, построен, написан, решён, открыт, принят. El paciente va en И.(1), el tiempo se marca con был/будет (или sin auxiliar = resultado presente), y el agente en Т.(5). Expresa RESULTADO: «Московский университет был основан Ломоносовым в 1755 году», «Америка была открыта Колумбом в 1492 году».",
          en: "The passive with perfective verbs is formed with SHORT-FORM passive participles (-н/-ён/-т): основан, построен, написан, решён, открыт, принят. The patient is in nom.(1), tense is marked with был/будет (or no auxiliary = present result), and the agent in instr.(5). It expresses RESULT: «Московский университет был основан Ломоносовым в 1755 году».",
        },
        points: [
          { tag: { es: "formación -н", en: "formation -н" }, text: { es: "-ать (vocal) → -ан: сделать→сделан, продать→продан, потерять→потерян, основать→основан.", en: "-ать (vowel) → -ан: сделать→сделан, продать→продан, основать→основан." } },
          { tag: { es: "formación -ён/-ен", en: "formation -ён/-ен" }, text: { es: "-ить → -ён(-ённ)/-ен: решить→решён, изучить→изучен, построить→построен.", en: "-ить → -ён/-ен: решить→решён, изучить→изучен, построить→построен." } },
          { tag: { es: "formación -т", en: "formation -т" }, text: { es: "-ыть/-нуть(consonante) → -т: открыть→открыт, забыть→забыт, убить→убит, принять→принят.", en: "-ыть/consonant → -т: открыть→открыт, забыть→забыт, принять→принят." } },
          { tag: { es: "género/número", en: "gender/number" }, text: { es: "m: основан; f: основана; n: основано; pl: основаны. Concuerda con el paciente (И.(1)).", en: "m: основан; f: основана; n: основано; pl: основаны. Agrees with the patient (nom.(1))." } },
          { tag: { es: "tiempo", en: "tense" }, text: { es: "pasado: был основан (m)/была основана (f)/было основано (n)/были основаны (pl); futuro: будет построен; presente-resultado: построен (sin быть).", en: "past: был основан; future: будет построен; present-result: построен (no быть)." } },
        ],
      },
      rule: {
        es: "La voz pasiva con verbos СВ se construye con los КРАТКИЕ страдательные причастия — la forma corta del participio pasivo, que acaba en -н/-ён/-т y concuerda en género y número con el paciente (И.(1)). La formación, que el Урок 1 sistematiza en la Таблица 5, tiene tres patrones: (1) verbos en -ать con raíz vocal añaden -н — сделать→сделан, продать→продан, потерять→потерян, основать→основан; (2) verbos en -ить añaden -ён (con acento) o -ен — решить→решён, изучить→изучен, построить→построен; (3) verbos en -ыть o con raíz consonántica añaden -т — открыть→открыт, забыть→забыт, убить→убит, принять→принят. El tiempo se marca con el auxiliar быть en pasado (был/была/было/были) o futuro (будет/будут), o se SUPRIME en el presente-resultado («дом построен» = la casa está construida / ha sido construida). El agente va en творительный (5) «кем?»: «Московский университет был основан М.В. Ломоносовым в 1755 году», «Теория относительности была создана Эйнштейном», «Опера «Князь Игорь» была написана Бородиным», «Периодический закон был открыт Менделеевым в 1869 году», «Америка была открыта Колумбом 12 октября 1492 года», «Первый полёт в космос был совершён Гагариным в 1961 году», «Здание Большого театра было построено Бове в 1825 году». El contraste con la pasiva НСВ es de ASPECTO: НСВ (-ся) = proceso, СВ (краткое причастие) = resultado. La trampa del hispanohablante es confundir las dos pasivas: donde el español usa una sola «ser + participio» para ambos («era estudiado» / «fue estudiado»), el ruso las separa por aspecto — «изучался» (НСВ, proceso) vs «был изучен» (СВ, resultado).",
        en: "The perfective passive is built with SHORT-FORM passive participles, ending in -н/-ён/-т, agreeing in gender and number with the patient (nom.(1)). Formation (Table 5) has three patterns: (1) -ать verbs with a vowel stem add -н — сделать→сделан, основать→основан; (2) -ить verbs add -ён/-ен — решить→решён, построить→построен; (3) -ыть/consonant-stem verbs add -т — открыть→открыт, принять→принят. Tense is marked with the auxiliary быть in past (был/была/было/были) or future (будет/будут), or SUPPRESSED in present-result. The agent is in the instrumental (5): «Московский университет был основан Ломоносовым в 1755 году». The contrast with the imperfective passive is one of ASPECT: imperfective (-ся) = process, perfective (short participle) = result.",
      },
      why: {
        es: "El español tiene UNA sola voz pasiva: «ser + participio». «La casa fue construida», «el libro es leído», «la teoría será creada» — el mismo mecanismo sirve para proceso y resultado, y el participio concuerda en género («construida», f). El ruso DUPLICA la pasiva según el aspecto: НСВ usa -ся («строилась», proceso) y СВ usa el краткое причастие («была построена», resultado). Y aquí, en la СВ, el краткое причастие hace EXACTAMENTE el trabajo del participio español: «была построена» = «fue construida», «был открыт» = «fue descubierto», «будет написана» = «será escrita».\n\nLo inevitable es la concordancia del краткое причастие en género y número con el paciente, igual que el participio español con el sujeto: «университет был основан» (m), «симфония была создана» (f), «открытие было сделано» (n), «двери были открыты» (pl). Y las tres terminaciones -н/-ён/-т son el equivalente morfológico de nuestro -ado/-ido: -н (сделан, como -ado), -ён (решён, como resuelto — incluso el acento coincide), -т (открыт, como -to de «abierto»). Por eso el Урок 1 llama a esta lección «Активные и пассивные конструкции con глаголами НСВ и СВ»: las dos pasivas son los dos brazos de una misma operación, separados por el aspecto que el español no marca en la pasiva.",
        en: "Spanish has ONE passive voice: «ser + participio». Russian DUPLICATES the passive by aspect: imperfective uses -ся (process) and perfective uses the short participle (result). Here, in the perfective, the short participle does EXACTLY the job of the Spanish participle: «была построена» = «fue construida».\n\nWhat is inevitable is the gender/number agreement of the short participle with the patient, like the Spanish participle with the subject: «университет был основан» (m), «симфония была создана» (f), «открытие было сделано» (n), «двери были открыты» (pl). And the three endings -н/-ён/-т are the morphological equivalent of our -ado/-ido.",
      },
      table: {
        caption: {
          es: "Таблицы 4-5 · Пассив СВ: formación (-н/-ён/-т) + tiempos (был/будет/∅)",
          en: "Tables 4-5 · Perfective passive: formation (-н/-ён/-т) + tenses (был/будет/∅)",
        },
        headers: [
          { es: "infinitivo СВ", en: "perfective infinitive" },
          { es: "краткое причастие", en: "short participle" },
          { es: "patrón", en: "pattern" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "сделать", en: "сделать" }, cells: ["сделан (-а,-о,-ы)", "-н", "Ремонт сделан мастером."] },
          { label: { es: "основать", en: "основать" }, cells: ["основан (-а,-о,-ы)", "-н", "Университет был основан Ломоносовым."] },
          { label: { es: "решить", en: "решить" }, cells: ["решён (-а,-о,-ы)", "-ён", "Задача решена студентом."] },
          { label: { es: "построить", en: "построить" }, cells: ["построен (-а,-о,-ы)", "-ен", "Дом был построен Васнецовым."] },
          { label: { es: "открыть", en: "открыть" }, cells: ["открыт (-а,-о,-ы)", "-т", "Америка была открыта Колумбом."] },
          { label: { es: "принять", en: "принять" }, cells: ["принят (-а,-о,-ы)", "-т", "Теория была принята учёными."] },
        ],
      },
      examples: [
        { ru: "Московский университет был основан М.В. Ломоносовым в 1755 году.", es: "La Universidad de Moscú fue fundada por M.V. Lomonósov en 1755.", en: "Moscow University was founded by M.V. Lomonosov in 1755." },
        { ru: "Дом был построен по проекту самого художника.", es: "La casa fue construida según el proyecto del propio pintor.", en: "The house was built according to the painter's own design." },
        { ru: "Им была создана теория относительности.", es: "Por él fue creada la teoría de la relatividad.", en: "By him was created the theory of relativity." },
        { ru: "Периодический закон был открыт Д.И. Менделеевым в 1869 году.", es: "La ley periódica fue descubierta por D.I. Mendeléyev en 1869.", en: "The periodic law was discovered by D.I. Mendeleev in 1869." },
        { ru: "Америка была открыта Колумбом 12 октября 1492 года.", es: "América fue descubierta por Colón el 12 de octubre de 1492.", en: "America was discovered by Columbus on 12 October 1492." },
        { ru: "Первый полёт в космос был совершён Гагариным в 1961 году.", es: "El primer vuelo al cosmos fue realizado por Gagarin en 1961.", en: "The first space flight was made by Gagarin in 1961." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «crear».", en: "Complete with 'to create'." },
          ru: "Теория была ___ Эйнштейном.",
          options: ["создана", "создан", "создано", "созданный"],
          answer: "создана",
          explanation: { es: "СВ pasiva f: краткое причастие -на: «создана» (concuerda con «теория», f).", en: "Perfective passive f: short participle -на: «создана» (agrees with «теория», f)." },
          trap: { es: "Trampa: «создан» sería m; «созданный» es la forma larga (atributiva), no la breve predicativa.", en: "Trap: «создан» is m; «созданный» is the long (attributive) form, not the short predicative." },
        },
        {
          prompt: { es: "Completa: «La llave fue abierta».", en: "Complete: 'The key was opened'." },
          ru: "Ключ был ___",
          options: ["открыт", "потерян", "закрыт", "сделан"],
          answer: "открыт",
          explanation: { es: "Regla: el participio corto del perfectivo «открыть» termina en «-т» y concuerda en género con el sujeto: «ключ был открыт».\nAsí se ve: «Ключ был открыт.»", en: "Rule: the short participle of the perfective «открыть» ends in «-т» and agrees in gender with the subject: «ключ был открыт».\nLike this: 'Ключ был открыт.'" },
          trap: { es: "Ojo: «потерян», «закрыт» y «сделан» son participios correctos, pero dicen otra cosa (perdida, cerrada, hecha): el español decide.", en: "Watch out: «потерян», «закрыт» and «сделан» are correct participles, but they mean something else (lost, closed, made): the Spanish decides." },
        },
        {
          prompt: { es: "Completa con «hacer».", en: "Complete with 'to do'." },
          ru: "Открытие было ___ Гальвани.",
          options: ["сделано", "сделан", "сделана", "сделают"],
          answer: "сделано",
          explanation: { es: "СВ pasiva n: «сделано» (-но), concuerda con «открытие» (n).", en: "Perfective passive n: «сделано» (-no), agrees with «открытие» (n)." },
          trap: { es: "Trampa: «сделан» m / «сделана» f; el neutro «открытие» pide «сделано».", en: "Trap: «сделан» m / «сделана» f; the neuter «открытие» needs «сделано»." },
        },
      ],
    },

    // ---- 1.5 Собственно-возвратные и взаимно-возвратные глаголы с -СЯ ----
    {
      id: "b3l1-reflexive-reciprocal",
      title: {
        es: "-СЯ tipos 2-3: собственно-возвратные (= себя) y взаимно-возвратные (+ с кем?)",
        en: "-СЯ types 2-3: reflexive (= себя) and reciprocal (+ с кем?)",
      },
      ruleStructured: {
        lead: {
          es: "La partícula -СЯ no es solo pasiva: tiene DOS usos personales más. (2) собственно-возвратные: -ся = «себя», la acción recae sobre el propio sujeto — «одевается» = «одевает себя», «умывается», «причёсывается». (3) взаимно-возвратные: acción recíproca entre dos o más, con «с кем?» en Т.(5) — «встречаются друг с другом», «ссорятся», «мирятся», «целуются».",
          en: "The -СЯ particle is not only passive: it has two more personal uses. (2) reflexive: -ся = «себя», the action falls on the subject itself — «одевается» = «одевает себя». (3) reciprocal: reciprocal action between two or more, with «с кем?» in instr.(5) — «встречаются друг с другом», «ссорятся», «мирятся».",
        },
        points: [
          { tag: { es: "tipo 2 = себя", en: "type 2 = себя" }, text: { es: "одеваться = одевать себя; умываться = умывать себя; причёсываться, бриться, мыться. СВ: одеться, причесаться, умыться.", en: "одеваться = одевать себя; умываться = умывать себя; бриться, мыться. Perfective: одеться, умыться." } },
          { tag: { es: "contraste tipo 2", en: "type 2 contrast" }, text: { es: "«одеваться» (vestirse a sí mismo) vs «одевать кого?(4)» (vestir a otro): «мать одевает ребёнка» vs «ребёнок одевается».", en: "«одеваться» (dress oneself) vs «одевать кого?(4)» (dress another): «мать одевает ребёнка» vs «ребёнок одевается»." } },
          { tag: { es: "tipo 3 + с кем?(5)", en: "type 3 + с кем?(5)" }, text: { es: "встречаться/встретиться с кем?(5); целоваться/поцеловаться; обниматься/обняться; ссориться/поссориться; мириться/помириться; знакомиться/познакомиться; переписываться.", en: "встречаться/встретиться с кем?(5); целоваться; обниматься; ссориться; мириться; знакомиться; переписываться." } },
          { tag: { es: "contraste tipo 3", en: "type 3 contrast" }, text: { es: "«встречать кого?(4)» (recibir a alguien, activo) vs «встречаться с кем?(5)» (encontrarse con alguien, recíproco): «Иван встречает друга» vs «люди встречаются друг с другом».", en: "«встречать кого?(4)» (meet/receive someone) vs «встречаться с кем?(5)» (meet with someone, reciprocal)." } },
        ],
      },
      rule: {
        es: "El segundo y tercer uso de -СЯ son personales. (2) собственно-возвратные: la partícula vale «себя» y la acción del verbo vuelve sobre el sujeto — «одеваться» significa literalmente «одевать себя» (vestirse a sí mismo), «умываться» = «умывать себя», «причёсываться» = «причёсывать себя», «бриться», «мыться». El Урок 1 los presenta con el contraste ў vs ў: «причёсываться» (peinarse a sí mismo) frente a «причёсывать кого?/что? (4)» (peinar a otro); «одеваться» (vestirse) frente a «одевать кого?/что? (4)» (vestir a otro, p. ej. «мать одевает ребёнка»); «раздеваться» frente a «раздевать кого? (4)». (3) взаимно-возвратные: la acción es recíproca, intercambiada entre dos o más sujetos, y el complemento va con «с кем?» en творительный (5) o con «друг с другом»: «встречаться/встретиться с другом», «целоваться/поцеловаться», «обниматься/обняться», «ссориться/поссориться с кем?», «мириться/помириться», «знакомиться/познакомиться», «переписываться с кем?». El contraste es «встречать кого? (4)» (recibir/encontrar a alguien, acción unidireccional) frente a «встречаться с кем? (5)» (encontrarse con alguien, acción mutua). El libro lo ilustra con escenas cotidianas: «Каждое утро друзья встречаются и здороваются», «На вокзале люди встречаются друг с другом», «Мы часто ссоримся с моим другом и не хотим мириться», «мать и дочь встречаются и целуются». La trampa del hispanohablante es calcar el pronombre reflexivo español «se» sin más: funciona para el tipo 2 («se viste» = «одевается»), pero el tipo 3 exige «с кем? (5)» además del -ся — «se encuentra con su amigo» = «встречается со своим другом», donde el «con» español es el «с + Т.(5)» ruso.",
        en: "The second and third uses of -СЯ are personal. (2) reflexive: the particle equals «себя» and the action returns to the subject — «одеваться» = «одевать себя», «умываться» = «умывать себя». (3) reciprocal: the action is mutual, exchanged between two or more subjects, with «с кем?» in the instrumental (5): «встречаться с другом», «целоваться», «ссориться», «мириться», «переписываться». The contrast: «встречать кого? (4)» (meet someone, unidirectional) vs «встречаться с кем? (5)» (meet with someone, mutual). The trap: calquing Spanish «se» works for type 2 («se viste» = «одевается»), but type 3 requires «с кем? (5)» in addition to -ся.",
      },
      why: {
        es: "El español marca el reflexivo con el pronombre «se» delante del verbo: «se viste», «se peina», «se lava». Y el recíproco con «se» + «con»: «se encuentran (el uno con el otro)», «se pelean», «se besan». El ruso FUSIONA ese «se» en la partícula -ся enganchada al verbo: «одевается», «причёсывается», «умывается». Es el mismo «se», pero morfológico, no libre.\n\nLo inevitable es el DOBLE trabajo del -ся recíproco. En el reflexivo (tipo 2), -ся absorbe el «se» y basta: «одевается» = «se viste». Pero en el recíproco (tipo 3), -ся marca la mutualidad Y hace falta añadir el complemento «с кем? (5)»: «встречаются с другом» = «se encuentran con su amigo». Donde el español dice solo «se encuentran» (y el «con» va con el objeto), el ruso reparte el trabajo entre el -ся (mutualidad) y el «с + Т.(5)» (el otro participante). Por eso el Урок 1 insiste en el contraste «встречать кого? (4)» vs «встречаться с кем? (5)»: la frontera entre el verbo transitivo y el recíproco es la presencia del -ся y el cambio de caso del complemento.",
        en: "Spanish marks the reflexive with the pronoun «se» before the verb: «se viste», «se peina». And the reciprocal with «se» + «con»: «se encuentran», «se pelean». Russian FUSES that «se» into the -ся particle glued to the verb: «одевается», «причёсывается».\n\nWhat is inevitable is the DOUBLE job of reciprocal -ся. In the reflexive (type 2), -ся absorbs the «se» and suffices. But in the reciprocal (type 3), -ся marks the mutuality AND one must add «с кем? (5)»: «встречаются с другом». Where Spanish says just «se encuentran», Russian splits the work between -ся (mutuality) and «с + instr.(5)» (the other participant).",
      },
      table: {
        caption: {
          es: "-СЯ tipos 2-3 · собственно-возвратные (=себя) y взаимно-возвратные (+с кем?5)",
          en: "-СЯ types 2-3 · reflexive (=себя) and reciprocal (+с кем?5)",
        },
        headers: [
          { es: "tipo", en: "type" },
          { es: "verbo + -ся", en: "verb + -ся" },
          { es: "contraste sin -ся", en: "contrast without -ся" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "2 reflexivo", en: "2 reflexive" }, cells: ["одеваться = одевать себя", "одевать кого?(4)", "Молодой человек одевается."] },
          { label: { es: "2 reflexivo", en: "2 reflexive" }, cells: ["умываться = умывать себя", "умывать кого?(4)", "Ребёнок умывается."] },
          { label: { es: "3 recíproco", en: "3 reciprocal" }, cells: ["встречаться с кем?(5)", "встречать кого?(4)", "Друзья встретились и обнялись."] },
          { label: { es: "3 recíproco", en: "3 reciprocal" }, cells: ["ссориться с кем?(5)", "ссорить кого?(4) с кем?(5)", "Мы ссоримся и миримся."] },
        ],
      },
      examples: [
        { ru: "Молодой человек одевается.", es: "El joven se viste.", en: "The young man is dressing (himself)." },
        { ru: "Девочка причёсывается.", es: "La niña se peina.", en: "The girl is combing her hair." },
        { ru: "Ребёнок умывается.", es: "El niño se lava.", en: "The child is washing (himself)." },
        { ru: "Каждое утро друзья встречаются и здороваются.", es: "Cada mañana los amigos se encuentran y se saludan.", en: "Every morning the friends meet and greet each other." },
        { ru: "На вокзале люди встречаются друг с другом.", es: "En la estación la gente se encuentra (unos con otros).", en: "At the station people meet each other." },
        { ru: "Мы часто ссоримся с моим другом и не хотим мириться.", es: "A menudo nos peleamos con mi amigo y no queremos reconciliarnos.", en: "We often quarrel with my friend and do not want to make up." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «La niña se peina».", en: "Complete: 'The girl is doing her hair'." },
          ru: "Девочка ___.",
          options: ["причёсывается", "причёсывает", "причесалась", "причёсывала"],
          answer: "причёсывается",
          explanation: { es: "Tipo 2: «причёсывается» = «причёсывает себя» (-ся presente).", en: "Type 2: «причёсывается» = «comb oneself»." },
          trap: { es: "Trampa: «причёсывает» carece de -ся (transitivo, peinar a otro).", en: "Trap: «причёсывает» lacks -ся (transitive, comb another)." },
        },
        {
          prompt: { es: "Completa con la preposición.", en: "Complete with the preposition." },
          ru: "Друзья встречаются ___ другом.",
          options: ["с", "к", "о", "без"],
          answer: "с",
          explanation: { es: "Tipo 3: «встречаться с кем? (5)»: «с другом» (с + Т.).", en: "Type 3: «встречаться с кем? (5)»: «с другом»." },
          trap: { es: "Trampa: «к» rige Д.(3); el recíproco pide «с + Т.(5)».", en: "Trap: «к» governs dat.; reciprocal requires «с + instr.(5)»." },
        },
        {
          prompt: { es: "Completa: «La madre viste al niño».", en: "Complete: 'The mother dresses the child'." },
          ru: "Мать ___ ребёнка.",
          options: ["одевает", "одевается", "оделась", "одеваться"],
          answer: "одевает",
          explanation: { es: "Transitivo «одевать кого? (4)» (sin -ся): la madre viste al niño.", en: "Transitive «одевать кого? (4)» (no -ся): the mother dresses the child." },
          trap: { es: "Trampa: «одевается» sería reflexivo (la madre se viste a sí misma), no al niño.", en: "Trap: «одевается» would be reflexive (the mother dresses herself)." },
        },
      ],
    },

    // ---- 1.6 Глаголы непроизвольного действия + sin -ся не употребляются ----
    {
      id: "b3l1-involuntary-inherent",
      title: {
        es: "-СЯ tipos 4-5: непроизвольное (solo) y sin-ся-no-existen",
        en: "-СЯ types 4-5: involuntary (by itself) and no--ся-form-exists",
      },
      ruleStructured: {
        lead: {
          es: "Los dos últimos usos de -СЯ cierran el sistema. (4) непроизвольное действие: la acción ocurre sola, sin agente voluntario — «окно открылось» (la ventana se abrió sola), «двери закрываются», «погода меняется», «он изменился». (5) глаголы, которые без -ся не употребляются: verbos que existen SOLO con -ся, sin par transitivo — смеяться, заниматься, ложиться, улыбаться, бороться, прощаться, бояться, садиться.",
          en: "The last two uses of -СЯ close the system. (4) involuntary: the action happens by itself, with no voluntary agent — «окно открылось», «двери закрываются», «погода меняется». (5) verbs that exist ONLY with -ся, with no transitive pair — смеяться, заниматься, ложиться, улыбаться, бороться, прощаться, бояться, садиться.",
        },
        points: [
          { tag: { es: "tipo 4 solo", en: "type 4 by itself" }, text: { es: "«Был сильный ветер, и окно открылось»; «Осторожно, двери закрываются!»; «Погода меняется»; «Он очень изменился».", en: "«Был сильный ветер, и окно открылось»; «Осторожно, двери закрываются!»; «Погода меняется»." } },
          { tag: { es: "contraste tipo 4", en: "type 4 contrast" }, text: { es: "«открывать что? (4)» (abrir algo, voluntario) vs «открываться» (abrirse solo); «менять что? (4)» vs «меняться»; «изменить что? (4)» vs «измениться».", en: "«открывать что? (4)» (open something) vs «открываться» (open by itself); «менять что? (4)» vs «меняться»." } },
          { tag: { es: "tipo 5 sin par", en: "type 5 no pair" }, text: { es: "смеяться (reír), заниматься чем? (5), ложиться (спать), улыбаться кому? (3), бороться с кем? (5), прощаться с кем? (5), бояться кого? чего? (2)/что делать?, садиться.", en: "смеяться, заниматься чем? (5), ложиться, улыбаться кому? (3), бороться с кем? (5), прощаться, бояться кого? чего? (2), садиться." } },
          { tag: { es: "por qué -ся", en: "why -ся" }, text: { es: "Estos verbos no son pasivos ni reflexivos: -ся es lexical, parte del verbo. No existe «смеять», «занимать(ся)» es otro verbo (ocupar).", en: "These verbs are neither passive nor reflexive: -ся is lexical, part of the verb. There is no «смеять»." } },
        ],
      },
      rule: {
        es: "Los dos últimos usos de -СЯ cierran el sistema de cinco que el Урок 1 sistematiza. (4) глаголы непроизвольного действия: la acción se produce sin un agente voluntario, como por sí sola. El libro los presenta con escenas físicas: «Был сильный ветер, и окно открылось» (la ventana se abrió — sola, por el viento), «Осторожно, двери закрываются!» (las puertas se cierran — automáticamente), «Осенью погода часто меняется» (el tiempo cambia), «Он очень изменился» (él ha cambiado). El contraste es con el transitivo: «открывать что? (4)» (abrir algo voluntariamente) frente a «открываться» (abrirse solo); «менять что? (4)» frente a «меняться»; «изменить что? (4)» frente a «измениться». (5) глаголы, которые без -ся не употребляются: un grupo de verbos que existen SOLO con -ся, sin par transitivo. No son ni pasivos ni reflexivos: -ся es aquí una marca LEXICAL, parte inseparable del verbo. Los del урок: смеяться (reír), заниматься чем? (5) (estudiar/ocuparse de), ложиться (спать) (acostarse), улыбаться кому? (3) (sonreír), бороться с кем? (5) (luchar), прощаться с кем? (5) (despedirse), бояться кого? чего? (2) / что делать? (temer), садиться (sentarse). El Урок 1 los ilustra con diálogos cotidianos: «Мы смотрели очень весёлый фильм и смеялись», «Я боюсь летать», «В десять я ложусь спать», «Он всегда улыбается», «Никогда не сдавайся, если ничего не делаешь». La trampa del hispanohablante es buscar un sentido «se» donde no lo hay: «смеяться» no es «reírse a alguien» (no es reflexivo ni recíproco), es simplemente «reír», y -ся va fijo. Igual «бояться» no es «temerse a sí mismo»: es «temer», con -ся lexical. Estos verbos hay que aprenderlos como piezas enteras, sin descomponer el -ся.",
        en: "The last two uses of -СЯ close the five-type system. (4) involuntary: the action occurs with no voluntary agent, as if by itself — «окно открылось», «двери закрываются», «погода меняется». The contrast: «открывать что? (4)» (open something) vs «открываться» (open by itself). (5) verbs that exist ONLY with -ся, with no transitive pair — смеяться, заниматься, ложиться, улыбаться, бороться, прощаться, бояться, садиться. They are neither passive nor reflexive: -ся is a LEXICAL mark, an inseparable part of the verb. The trap: looking for a «se» sense where there is none — «смеяться» is simply «reír» with a fixed -ся.",
      },
      why: {
        es: "El español tiene el «se» involuntario/impersonal: «se abrió la ventana», «se cierran las puertas», «el tiempo está cambiando». Ese «se» marca que la cosa pasó sola, sin agente. El ruso lo reproduce con -ся: «окно открылось», «двери закрываются», «погода меняется». Es el mismo «se» del tipo 1 (pasivo), pero aquí el paciente es la cosa misma que cambia, no un objeto de un verbo transitivo.\n\nLo inevitable es aceptar el tipo 5 como una lista cerrada de piezas. Verbos como «смеяться» (reír), «бояться» (temer), «заниматься» (estudiar), «ложиться» (acostarse), «улыбаться» (sonreír) NO descomponen su -ся: no son «reírse a uno mismo» ni «temerse a sí mismo». El -ся es parte de la palabra, como la terminación. El español, que permite «reír» y «reírse» indistintamente, no prepara al alumno para este -ся lexical. Por eso el Урок 1 lo cierra como tipo 5: una lista de verbos que se aprenden enteros, con su -ся pegado y su régimen (бояться кого? чего? (2), улыбаться кому? (3), заниматься чем? (5), бороться с кем? (5)).",
        en: "Spanish has the involuntary/impersonal «se»: «se abrió la ventana», «se cierran las puertas». Russian reproduces it with -ся: «окно открылось», «двери закрываются». It is the same «se» as type 1 (passive), but here the patient is the thing itself that changes.\n\nWhat is inevitable is accepting type 5 as a closed list of pieces. Verbs like «смеяться» (reír), «бояться» (temer), «заниматься» (estudiar) do NOT decompose their -ся: it is part of the word, like an ending. Spanish, which allows «reír» and «reírse» interchangeably, does not prepare the learner for this lexical -ся.",
      },
      table: {
        caption: {
          es: "-СЯ tipos 4-5 · непроизвольное (solo) y sin-par (lexical)",
          en: "-СЯ types 4-5 · involuntary (by itself) and no-pair (lexical)",
        },
        headers: [
          { es: "tipo", en: "type" },
          { es: "verbo + -ся", en: "verb + -ся" },
          { es: "contraste", en: "contrast" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "4 involuntario", en: "4 involuntary" }, cells: ["окно открылось", "открывать что?(4)", "Был ветер, и окно открылось."] },
          { label: { es: "4 involuntario", en: "4 involuntary" }, cells: ["погода меняется", "менять что?(4)", "Осенью погода меняется."] },
          { label: { es: "5 lexical", en: "5 lexical" }, cells: ["смеяться", "(no existe смеять)", "Мы смеялись весь вечер."] },
          { label: { es: "5 lexical", en: "5 lexical" }, cells: ["бояться кого?(2)", "(no existe боять)", "Я боюсь летать."] },
          { label: { es: "5 lexical", en: "5 lexical" }, cells: ["заниматься чем?(5)", "занимать (ocupar, otro verbo)", "Он занимается спортом."] },
        ],
      },
      examples: [
        { ru: "Был сильный ветер, и окно открылось.", es: "Había fuerte viento y la ventana se abrió (sola).", en: "There was a strong wind, and the window opened (by itself)." },
        { ru: "Осторожно, двери закрываются!", es: "¡Cuidado, las puertas se cierran!", en: "Careful, the doors are closing!" },
        { ru: "Осенью погода часто меняется: утром холодно, а днём тепло.", es: "En otoño el tiempo cambia a menudo: por la mañana hace frío y por el día calor.", en: "In autumn the weather often changes: cold in the morning, warm by day." },
        { ru: "Мы смотрели очень весёлый фильм и смеялись.", es: "Vimos una película muy divertida y nos reímos.", en: "We watched a very funny film and laughed." },
        { ru: "Я боюсь летать, да и билеты стоят дорого.", es: "Tengo miedo a volar, y además los billetes son caros.", en: "I am afraid to fly, and besides the tickets are expensive." },
        { ru: "В десять я ложусь спать.", es: "A las diez me acuesto a dormir.", en: "At ten I lie down to sleep." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «abrirse».", en: "Complete with 'to open' (intransitive)." },
          ru: "Был ветер, и окно ___.",
          options: ["открылось", "открыло", "открыл", "открыт"],
          answer: "открылось",
          explanation: { es: "Tipo 4 НСВ/СВ pasado n: «окно открылось» (-лось, sin agente).", en: "Type 4 past n: «окно открылось» (no agent)." },
          trap: { es: "Trampa: «открыло» carece de -ся (transitivo); «открыт» es краткое причастие (pasiva СВ).", en: "Trap: «открыло» lacks -ся; «открыт» is a short participle." },
        },
        {
          prompt: { es: "Completa con «reírse».", en: "Complete with 'to laugh'." },
          ru: "Мы ___ весь вечер.",
          options: ["смеялись", "смеяли", "смеялся", "смеяться"],
          answer: "смеялись",
          explanation: { es: "Regla: «смеяться» (reírse) lleva «-ся», que forma parte del verbo: no existe «смеять»; en pasado de plural es «смеялись».\nAsí se ve: «Мы смеялись весь вечер.»", en: "Rule: «смеяться» (to laugh) has a «-ся» that belongs to the verb: there is no «смеять»; in the past plural it is «смеялись».\nLike this: 'Мы смеялись весь вечер.'" },
          trap: { es: "Ojo: «смеяли» no existe (falta «-ся»), «смеялся» es singular y «смеяться» es el infinitivo: el sujeto es «мы».", en: "Watch out: «смеяли» does not exist («-ся» is missing), «смеялся» is singular and «смеяться» is the infinitive: the subject is «мы»." },
        },
        {
          prompt: { es: "Completa con la preposición si hace falta.", en: "Complete with a preposition if needed." },
          ru: "Я боюсь ___ летать.",
          options: ["—", "с", "о", "на"],
          answer: "—",
          explanation: { es: "«бояться» + infinitivo (o кого?чего? (2)): «боюсь летать», sin preposición.", en: "«бояться» + infinitive (or кого?чего? (2)): «боюсь летать»." },
          trap: { es: "Trampa: «с» sería «с летать» (incorrecto); бояться rige В.(2) o infinitivo directo.", en: "Trap: «с» would be wrong; бояться governs gen.(2) or a bare infinitive." },
        },
      ],
    },
  ],
  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b3l1-f1",
      title: { es: "Пассив НСВ: «что?(1) + глагол-ся + кем?(5)» (proceso)", en: "Imperfective passive: «что?(1) + -ся verb + кем?(5)» (process)" },
      patternRu: "{ что? (1) } + { глагол НСВ + -ся } + { кем? (5) }",
      pattern: {
        es: "{paciente en nominativo (1)} + {verbo НСВ con -ся: изучается/изучался/будет изучаться} + {agente en instrumental (5), omitible}",
        en: "{patient in nominative (1)} + {imperfective verb with -ся} + {agent in instrumental (5), omittable}",
      },
      slots: [
        { es: "paciente (И.(1) «что?»): язык, коллекция, проблема", en: "patient (nom.(1)): язык, коллекция, проблема" },
        { es: "verbo НСВ + -ся (presente/pasado/futuro): изучается / изучался / будет изучаться", en: "imperfective verb + -ся: изучается / изучался / будет изучаться" },
        { es: "agente Т.(5) «кем?»: студентом, им, учёными (se omite si no importa)", en: "agent instr.(5): студентом, им, учёными (omitted if irrelevant)" },
      ],
      examples: [
        { ru: "Иностранный язык изучается студентом.", es: "El idioma extranjero es estudiado por el estudiante.", en: "The foreign language is studied by the student." },
        { ru: "Коллекция картин собиралась им долгие годы.", es: "La colección de cuadros era reunida por él durante muchos años.", en: "The collection of paintings was gathered by him over many years." },
        { ru: "В Москве строится новая станция метро.", es: "En Moscú se construye una nueva estación de metro.", en: "In Moscow a new metro station is being built." },
      ],
    },
    {
      id: "b3l1-f2",
      title: { es: "Пассив СВ: «что?(1) + был/будет + краткое причастие + кем?(5)» (resultado)", en: "Perfective passive: «что?(1) + был/будет + short participle + кем?(5)» (result)" },
      patternRu: "{ что? (1) } + { был / будет / ∅ } + { краткое причастие -н/-ён/-т } + { кем? (5) }",
      pattern: {
        es: "{paciente (И.(1))} + {был/была/было/были o будет/будут o nada} + {participio breve -н/-ён/-т concordado} + {agente Т.(5), omitible}",
        en: "{patient (nom.(1))} + {был/будет/∅} + {short participle -н/-ён/-т agreeing} + {agent instr.(5), omittable}",
      },
      slots: [
        { es: "paciente (И.(1)): университет, теория, Америка, полёт", en: "patient (nom.(1)): университет, теория, Америка" },
        { es: "auxiliar: был/была/было/были (pasado) · будет/будут (futuro) · ∅ (presente-resultado)", en: "auxiliary: был/была/было/были · будет/будут · ∅ (present-result)" },
        { es: "краткое причастие (-н/-ён/-т, concordado en género/número): основан/основана/основано/основаны", en: "short participle (-н/-ён/-т, agreeing): основан/основана/основано/основаны" },
        { es: "agente Т.(5): Ломоносовым, Эйнштейном, Колумбом (omitible)", en: "agent instr.(5): Ломоносовым, Эйнштейном, Колумбом (omittable)" },
      ],
      examples: [
        { ru: "Московский университет был основан Ломоносовым в 1755 году.", es: "La Universidad de Moscú fue fundada por Lomonósov en 1755.", en: "Moscow University was founded by Lomonosov in 1755." },
        { ru: "Америка была открыта Колумбом в 1492 году.", es: "América fue descubierta por Colón en 1492.", en: "America was discovered by Columbus in 1492." },
        { ru: "Первый полёт в космос был совершён Гагариным.", es: "El primer vuelo al cosmos fue realizado por Gagarin.", en: "The first space flight was made by Gagarin." },
      ],
    },
    {
      id: "b3l1-f3",
      title: { es: "Собственно-возвратное: «глагол + -ся = себя» (reflexivo)", en: "Reflexive: «verb + -ся = себя»" },
      patternRu: "{ глагол переходный } + { -ся / -сь } = { глагол + себя }",
      pattern: {
        es: "{verbo transitivo (одевать, умывать, причёсывать)} + {-ся} = la acción recae sobre el sujeto (= одевать себя)",
        en: "{transitive verb (одевать, умывать)} + {-ся} = the action falls on the subject (= одевать себя)",
      },
      slots: [
        { es: "verbo transitivo: одевать / умывать / причёсывать / раздевать", en: "transitive verb: одевать / умывать / причёсывать" },
        { es: "-ся (presente -ся, pasado -ся/-лась, СВ: одеться/умыться)", en: "-ся (present -ся, past -ся/-лась, perfective: одеться)" },
        { es: "= себя: одеваться = одевать себя (vestirse a sí mismo)", en: "= себя: одеваться = одевать себя" },
      ],
      examples: [
        { ru: "Молодой человек одевается. (= одевает себя)", es: "El joven se viste. (= viste a sí mismo)", en: "The young man dresses himself." },
        { ru: "Ребёнок умывается. (= умывает себя)", es: "El niño se lava. (= lava a sí mismo)", en: "The child washes himself." },
        { ru: "Девочка причёсывается.", es: "La niña se peina.", en: "The girl combs her hair." },
      ],
    },
    {
      id: "b3l1-f4",
      title: { es: "Взаимно-возвратное: «глагол + -ся + с кем?(5)» (recíproco)", en: "Reciprocal: «verb + -ся + с кем?(5)»" },
      patternRu: "{ глагол } + { -ся } + { с кем? (5) } / { друг с другом }",
      pattern: {
        es: "{verbo (встречать, целовать, обнимать, ссорить, мирить)} + {-ся} + {с + instrumental (5) / друг с другом}",
        en: "{verb (встречать, целовать)} + {-ся} + {с + instrumental (5) / друг с другом}",
      },
      slots: [
        { es: "verbo base: встречать / целовать / обнимать / ссорить / мирить / знакомить", en: "base verb: встречать / целовать / обнимать / ссорить" },
        { es: "-ся: встречаться / целоваться / обниматься / ссориться / мириться / знакомиться", en: "-ся: встречаться / целоваться / ссориться" },
        { es: "с кем? (5) o друг с другом: с другом, друг с другом", en: "с кем? (5) or друг с другом: с другом" },
      ],
      examples: [
        { ru: "Друзья встретились и обнялись (друг с другом).", es: "Los amigos se encontraron y se abrazaron (el uno al otro).", en: "The friends met and embraced (each other)." },
        { ru: "Мы часто ссоримся с моим другом и миримся.", es: "A menudo nos peleamos con mi amigo y nos reconciliamos.", en: "We often quarrel with my friend and make up." },
        { ru: "На вокзале люди встречаются друг с другом.", es: "En la estación la gente se encuentra (unos con otros).", en: "At the station people meet each other." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 1: актив/пассив (НСВ -ся + СВ краткие причастия) + 5 usos de -СЯ",
      en: "Lesson 1 synthesis: active/passive (imperfective -ся + perfective short participles) + 5 uses of -СЯ",
    },
    paragraphs: [
      {
        es: "El Урок 1 del nivel сертификационный (B2) reorganiza la voz verbal rusa en dos brazos aspectuales y cierra el sistema de la partícula -СЯ. Los dos brazos de la pasiva son: НСВ con -ся («что?(1) изучается кем?(5)», proceso: «Коллекция собиралась им долгие годы») y СВ con краткие причастия («что?(1) был основан кем?(5)», resultado: «Университет был основан Ломоносовым»). El español usa una sola pasiva «ser + participio» para ambos; el ruso los separa por aspecto, igual que separa «leía» (НСВ) de «leyó» (СВ) en el activo. El agente, en ambos brazos, va en творительный (5) sin preposición: «студентом», «Ломоносовым», «Колумбом» — el equivalente del «por» español, pero declinado, no preposicional.",
        en: "Lesson 1 of the certification level (B2) reorganizes the Russian voice into two aspectual arms and closes the -СЯ system. The two passive arms are: imperfective with -ся («что?(1) изучается кем?(5)», process) and perfective with short participles («что?(1) был основан кем?(5)», result). Spanish uses one passive «ser + participio» for both; Russian splits them by aspect. The agent, in both arms, is in the instrumental (5) without a preposition: «студентом», «Ломоносовым».",
      },
      {
        es: "La otra mitad del урок es el sistema de los CINCO usos de -СЯ: (1) pasivo НСВ («изучается», con o sin agente: «строится новая станция» = «se construye»), (2) собственно-возвратные = себя («одевается» = «одевает себя»), (3) взаимно-возвратные + с кем?(5) («встречаются с другом»), (4) непроизвольное («окно открылось», solo), (5) sin-par lexical («смеяться», «бояться», «заниматься»). La partícula -ся es un camaleón: una sola forma, cinco sentidos. La pista para distinguirlos es el contexto y el régimen: pasivo = verbo transitivo + paciente en И.(1); reflexivo = -ся recae sobre el sujeto; recíproco = + с кем?(5); involuntario = la cosa cambia sola; lexical = no existe la forma sin -ся. El algoritmo siguiente decide qué pasiva y qué -ся construir; las tres cadenas muestran cómo encajan activo→pasivo en ambos aspectos y el -ся reflexivo.",
        en: "The other half of the lesson is the FIVE-use system of -СЯ: (1) imperfective passive, (2) reflexive = себя, (3) reciprocal + с кем?(5), (4) involuntary, (5) lexical no-pair. The -ся particle is a chameleon: one form, five senses. The clue to distinguish them is context and government. The algorithm decides which passive and which -ся to build; the three chains show how active→passive fit in both aspects.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿pasiva НСВ (-ся) o pasiva СВ (краткое причастие)? ¿qué -ся?", en: "Algorithm: imperfective passive (-ся) or perfective passive (short participle)? which -ся?" },
      intro: {
        es: "Sigue los 5 pasos para transformar activo↔pasivo y elegir el -ся correcto en cualquier frase del Урок 1.",
        en: "Follow the 5 steps to transform active↔passive and choose the correct -ся in any Lesson 1 sentence.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿El verbo es переходный (lleva objeto В.(4))?", en: "Is the verb transitive (takes an acc.(4) object)?" },
          guidance: { es: "Solo los переходные (читать книгу, изучать язык, строить дом, открыть дверь) pueden pasivizarse. Los непереходные (отдыхать, работать, заниматься) no tienen pasiva.", en: "Only transitives can be passivized. Intransitives have no passive." },
          branches: [
            { id: "a1b1", label: { es: "sí, переходный", en: "yes, transitive" }, leadsTo: { es: "→ paso 2: elegir aspecto de la pasiva", en: "→ step 2: choose passive aspect" } },
            { id: "a1b2", label: { es: "no, непереходный", en: "no, intransitive" }, leadsTo: { es: "→ no hay pasiva; ¿es -ся tipo 4/5? (paso 4)", en: "→ no passive; is it -ся type 4/5? (step 4)" } },
          ],
          validation: { es: "✓ «что (с)делать? + объект (4)» → переходный. Sin objeto → непереходный.", en: "✓ «what + object (4)» → transitive. No object → intransitive." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Proceso (НСВ) o resultado (СВ)?", en: "Process (imperfective) or result (perfective)?" },
          guidance: { es: "Proceso/habitual → НСВ: -ся (изучается/изучался/будет изучаться). Resultado puntual → СВ: краткое причастие (был основан, будет построен, открыт).", en: "Process/habitual → imperfective: -ся. Punctual result → perfective: short participle." },
          branches: [
            { id: "a2b1", label: { es: "proceso (НСВ)", en: "process (imperfective)" }, leadsTo: { es: "→ fórmula f1: что?(1) + глагол-ся + кем?(5)", en: "→ formula f1: что?(1) + -ся verb + кем?(5)" } },
            { id: "a2b2", label: { es: "resultado (СВ)", en: "result (perfective)" }, leadsTo: { es: "→ fórmula f2: что?(1) + был/будет + краткое причастие + кем?(5)", en: "→ formula f2: что?(1) + был/будет + short participle + кем?(5)" } },
          ],
          validation: { es: "✓ НСВ = «se está construyendo / se construye»; СВ = «fue construido / se construyó».", en: "✓ Imperfective = 'is being built'; perfective = 'was built'." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Qué caso y forma toma el paciente y el agente?", en: "What case and form do the patient and agent take?" },
          guidance: { es: "Paciente → И.(1) «что?», concordado en género/número (para СВ: основан m / основана f / основано n / основаны pl). Agente → Т.(5) «кем?»: студентом, Ломоносовым; se omite si no importa («строится станция»).", en: "Patient → nom.(1), agreeing in gender/number. Agent → instr.(5); omitted if irrelevant." },
          validation: { es: "✓ El paciente sube a nominativo; el agente baja a instrumental sin preposición (no «por», no «от»).", en: "✓ Patient rises to nominative; agent drops to instrumental with no preposition." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Es un -ся NO pasivo? (tipos 2-5)", en: "Is it a NON-passive -ся? (types 2-5)" },
          guidance: { es: "Si el verbo lleva -ся pero NO es pasiva: (2) reflexivo = себя (одевается); (3) recíproco + с кем?(5) (встречаются); (4) involuntario, la cosa cambia sola (окно открылось); (5) lexical sin par (смеяться, бояться, заниматься).", en: "If the verb has -ся but is NOT passive: (2) reflexive = себя; (3) reciprocal + с кем?(5); (4) involuntary; (5) lexical no-pair." },
          branches: [
            { id: "a4b1", label: { es: "sobre el sujeto (= себя)", en: "on the subject (= себя)" }, leadsTo: { es: "→ fórmula f3: глагол + -ся = себя (одеваться)", en: "→ formula f3: reflexive" } },
            { id: "a4b2", label: { es: "mutuo (+ с кем?5)", en: "mutual (+ с кем?5)" }, leadsTo: { es: "→ fórmula f4: глагол + -ся + с кем?(5) (встречаться)", en: "→ formula f4: reciprocal" } },
            { id: "a4b3", label: { es: "solo / sin par", en: "by itself / no pair" }, leadsTo: { es: "→ tipo 4 (открылось) o tipo 5 (смеяться, бояться)", en: "→ type 4 or type 5" } },
          ],
          validation: { es: "✓ Reflexivo: -ся = себя, sin «с». Recíproco: -ся + с кем?(5). Involuntario/lexical: -ся va fijo.", en: "✓ Reflexive: -ся = себя. Reciprocal: -ся + с кем?(5). Involuntary/lexical: -ся is fixed." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Construyo la cadena completa activo→pasivo + -ся?", en: "Do I build the full active→passive + -ся chain?" },
          guidance: { es: "Combina: activo (кто?1 НСВ/СВ что?4) → pasivo (что?1 глагол-ся / был основан кем?5). Ej.: «Ломоносов основал университет» → «Университет был основан Ломоносовым»; «Третьяков собирал коллекцию» → «Коллекция собиралась им».", en: "Combine: active → passive in both aspects. E.g.: «Ломоносов основал университет» → «Университет был основан Ломоносовым»." },
          validation: { es: "✓ Cada pasiva nace de un activo transitivo; el aspecto decide -ся vs краткое причастие.", en: "✓ Every passive is born from a transitive active; aspect decides -ся vs short participle." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: пассив НСВ — activo → pasivo con -ся", en: "Basic: imperfective passive — active → passive with -ся" },
        level: "basic",
        steps: [
          { ru: "Студент", es: "el estudiante (agente, И.(1))", en: "the student (agent, nom.)" },
          { ru: "изучает", es: "estudia (НСВ)", en: "studies (imperfective)" },
          { ru: "иностранный язык.", es: "un idioma extranjero (paciente, В.(4)).", en: "a foreign language (patient, acc.)." },
          { ru: "→ Иностранный язык изучается студентом.", es: "→ El idioma extranjero es estudiado por el estudiante (pasiva НСВ -ся).", en: "→ The foreign language is studied by the student." },
        ],
        coloredExample: [
          { role: "noun", ru: "Иностранный язык", gloss: { es: "el idioma extranjero (paciente И.(1))", en: "the foreign language (patient nom.)" } },
          { role: "verb", ru: "изучается", gloss: { es: "es estudiado (НСВ + -ся)", en: "is studied (imperfective + -ся)" } },
          { role: "noun", ru: "студентом", gloss: { es: "por el estudiante (agente Т.(5))", en: "by the student (agent instr.)" } },
        ],
        coloredExampleGloss: { es: "El idioma extranjero es estudiado por el estudiante.", en: "The foreign language is studied by the student." },
      },
      {
        id: "bc2",
        title: { es: "Medio: пассив СВ con agente — краткое причастие -ён", en: "Medium: perfective passive with agent — short participle -ён" },
        level: "medium",
        steps: [
          { ru: "Ломоносов", es: "Lomonósov (agente)", en: "Lomonosov (agent)" },
          { ru: "основал", es: "fundó (СВ)", en: "founded (perfective)" },
          { ru: "Московский университет в 1755 году.", es: "la Universidad de Moscú en 1755.", en: "Moscow University in 1755." },
          { ru: "→ Московский университет был основан Ломоносовым в 1755 году.", es: "→ La Universidad de Moscú fue fundada por Lomonósov en 1755 (pasiva СВ, краткое причастие -ан).", en: "→ Moscow University was founded by Lomonosov in 1755." },
        ],
        coloredExample: [
          { role: "noun", ru: "Московский университет", gloss: { es: "la Universidad de Moscú (paciente И.(1) m)", en: "Moscow University (patient nom. m)" } },
          { role: "verb", ru: "был основан", gloss: { es: "fue fundado (был + краткое причастие -ан, m)", en: "was founded (был + short participle, m)" } },
          { role: "noun", ru: "Ломоносовым", gloss: { es: "por Lomonósov (agente Т.(5))", en: "by Lomonosov (agent instr.)" } },
          { role: "adv", ru: "в 1755 году", gloss: { es: "en 1755", en: "in 1755" } },
        ],
        coloredExampleGloss: { es: "La Universidad de Moscú fue fundada por Lomonósov en 1755.", en: "Moscow University was founded by Lomonosov in 1755." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: пассив НСВ + пассив СВ + -ся reflexivo (cadena biográfica)", en: "Advanced: imperfective passive + perfective passive + reflexive -ся (biographical chain)" },
        level: "advanced",
        steps: [
          { ru: "Третьяков собирал коллекцию долгие годы.", es: "Tretiákov reunía la colección durante muchos años (activo НСВ).", en: "Tretyakov gathered the collection over many years (active imperfective)." },
          { ru: "→ Коллекция картин собиралась им долгие годы.", es: "→ La colección de cuadros era reunida por él durante muchos años (pasiva НСВ -ся).", en: "→ The collection was gathered by him over many years (imperfective passive)." },
          { ru: "Эйнштейн создал теорию в 1905 году.", es: "Einstein creó la teoría en 1905 (activo СВ).", en: "Einstein created the theory in 1905 (active perfective)." },
          { ru: "→ Им была создана теория относительности.", es: "→ Por él fue creada la teoría de la relatividad (pasiva СВ, краткое причастие -ан f).", en: "→ By him was created the theory of relativity (perfective passive)." },
          { ru: "Утром учёный одевается и идёт в лабораторию.", es: "Por la mañana el científico se viste y va al laboratorio (-ся reflexivo, tipo 2).", en: "In the morning the scientist dresses himself and goes to the lab (reflexive -ся)." },
        ],
        coloredExample: [
          { role: "noun", ru: "Коллекция картин", gloss: { es: "la colección de cuadros (paciente И.(1))", en: "the collection (patient nom.)" } },
          { role: "verb", ru: "собиралась", gloss: { es: "era reunida (НСВ -ся, f pasado)", en: "was gathered (imperfective -ся, f past)" } },
          { role: "pron", ru: "им", gloss: { es: "por él (он→им, Т.(5))", en: "by him (instr.)" } },
          { role: "verb", ru: "была создана", gloss: { es: "fue creada (была + краткое причастие -ан f)", en: "was created (short participle f)" } },
          { role: "verb", ru: "одевается", gloss: { es: "se viste (-ся reflexivo = себя)", en: "dresses himself (reflexive -ся)" } },
        ],
        coloredExampleGloss: { es: "La colección era reunida por él durante muchos años; por él fue creada la teoría; por la mañana el científico se viste.", en: "The collection was gathered by him over many years; by him was created the theory; in the morning the scientist dresses himself." },
      },
    ],
  },
  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-passive-ncv",
        title: { es: "Пассив НСВ: что?(1) + глагол-ся + кем?(5) (proceso)", en: "Imperfective passive: что?(1) + -ся verb + кем?(5) (process)" },
        desc: { es: "Activo → pasivo НСВ con -ся; agente en Т.(5) o omitido.", en: "Active → imperfective passive with -ся; agent in instr.(5) or omitted." },
        items: [
          {
            kind: "choice", id: "ex-pn-c1",
            context: { es: "El estudiante estudia el idioma.", en: "The student studies the language." },
            sentenceRu: "Иностранный язык ___ студентом.",
            sentence: { es: "El idioma extranjero ___ por el estudiante.", en: "The foreign language ___ by the student." },
            options: ["изучается", "изучает", "изучал", "изучить"],
            answer: "изучается",
            explanation: { es: "НСВ pasiva presente: «изучается» (-ся) + Т.(5) «студентом».", en: "Imperfective passive present: «изучается» + instrumental(5)." },
          },
          {
            kind: "fill", id: "ex-pn-f1",
            ruTemplate: "Коллекция картин собиралась ___ долгие годы. (por él)",
            answer: "им",
            hint: { es: "agente → Т.(5): он→им, она→ею, они→ими.", en: "agent → instrumental(5): он→им." },
            options: ["им", "его", "он", "ими"],
          },
          {
            kind: "choice", id: "ex-pn-c2",
            context: { es: "Anuncio: se venden solo con receta.", en: "Announcement: sold only by prescription." },
            sentenceRu: "Лекарства ___ только по рецепту.",
            sentence: { es: "Los medicamentos ___ solo con receta.", en: "Medicines ___ only by prescription." },
            options: ["продаются", "продаётся", "проданы", "продавать"],
            answer: "продаются",
            explanation: { es: "Pasiva НСВ sin agente (anuncio): «продаются» (-ся) = se venden.", en: "Agentless imperfective passive: «продаются» = are sold." },
          },
          {
            kind: "error", id: "ex-pn-e1",
            sentenceRu: "Язык изучается студента.",
            errorWord: "студента",
            fixWord: "студентом",
            explanation: { es: "El agente va en Т.(5) «кем?»: «изучается студентом» (-ом), no en Р.(2) «студента».", en: "The agent is in instrumental(5): «студентом», not genitive(2) «студента»." },
          },
          {
            kind: "translate", id: "ex-pn-t1",
            es: "En Moscú se construye una nueva estación de metro.",
            answer: "В Москве строится новая станция метро.",
            accept: ["в москве строится новая станция метро", "в москве строится новая станция метро."],
            hint: { es: "Pasiva НСВ sin agente: «строится» (-ся) + paciente И.(1).", en: "Agentless imperfective passive: «строится» + patient nominative(1)." },
          },
          {
            kind: "order", id: "ex-pn-o1",
            words: ["Иностранный", "язык", "изучается", "студентом"],
            sentence: { es: "El idioma extranjero es estudiado por el estudiante.", en: "The foreign language is studied by the student." },
          },
        ],
      },
      {
        id: "ex-passive-cv",
        title: { es: "Пассив СВ: был/будет + краткое причастие (-н/-ён/-т)", en: "Perfective passive: был/будет + short participle (-н/-ён/-т)" },
        desc: { es: "Pasiva de resultado; краткое причастие concordado en género/número.", en: "Result passive; short participle agreeing in gender/number." },
        items: [
          {
            kind: "choice", id: "ex-pc-c1",
            context: { es: "La teoría fue creada por Einstein.", en: "The theory was created by Einstein." },
            sentenceRu: "Теория была ___ Эйнштейном.",
            sentence: { es: "La teoría fue ___ por Einstein.", en: "The theory was ___ by Einstein." },
            options: ["создана", "создан", "создано", "созданный"],
            answer: "создана",
            explanation: { es: "СВ pasiva femenino: краткое причастие -на: «создана» (concuerda con «теория»).", en: "Perfective passive feminine: short participle -на." },
          },
          {
            kind: "fill", id: "ex-pc-f1",
            ruTemplate: "Америка была ___ Колумбом в 1492 году. (открыть)",
            answer: "открыта",
            hint: { es: "открыть → -т: «открыта» (femenino); concuerda con «Америка».", en: "открыть → -т: «открыта» (feminine)." },
            options: ["открыта", "открыл", "открыло", "открытый"],
          },
          {
            kind: "choice", id: "ex-pc-c2",
            context: { es: "El primer vuelo al cosmos fue realizado por Gagarin.", en: "The first space flight was made by Gagarin." },
            sentenceRu: "Первый полёт был ___ Гагариным.",
            sentence: { es: "El primer vuelo fue ___ por Gagarin.", en: "The first flight was ___ by Gagarin." },
            options: ["совершён", "совершена", "совершено", "совершать"],
            answer: "совершён",
            explanation: { es: "СВ pasiva masculino: -ён (совершить→совершён); concuerda con «полёт» (masculino).", en: "Perfective passive masculine: -ён." },
          },
          {
            kind: "error", id: "ex-pc-e1",
            sentenceRu: "Университет был основан Ломоносов в 1755 году.",
            errorWord: "Ломоносов",
            fixWord: "Ломоносовым",
            explanation: { es: "Agente → Т.(5): «Ломоносовым» (-ым), no nominativo «Ломоносов».", en: "Agent → instrumental(5): «Ломоносовым»." },
          },
          {
            kind: "translate", id: "ex-pc-t1",
            es: "La ley periódica fue descubierta por Mendeléyev en 1869.",
            answer: "Периодический закон был открыт Менделеевым в 1869 году.",
            accept: ["периодический закон был открыт менделеевым в 1869 году", "периодический закон был открыт менделеевым в 1869 году."],
            hint: { es: "СВ pasiva masculino: «был открыт» (-т) + Т.(5) «Менделеевым».", en: "Perfective passive masculine: «был открыт» + instrumental(5)." },
          },
        ],
      },
      {
        id: "ex-reflexive",
        title: { es: "-СЯ tipo 2: собственно-возвратные (= себя)", en: "-СЯ type 2: reflexive (= себя)" },
        desc: { es: "одеваться = одевать себя; contraste con transitivo одевать кого?(4).", en: "одеваться = одевать себя; contrast with transitive одевать кого?(4)." },
        items: [
          {
            kind: "choice", id: "ex-rf-c1",
            context: { es: "El niño se lava (= lava a sí mismo).", en: "The child washes himself." },
            sentenceRu: "Ребёнок ___.",
            sentence: { es: "El niño ___.", en: "The child ___." },
            options: ["умывается", "умывает", "умыл", "умывать"],
            answer: "умывается",
            explanation: { es: "Tipo 2: «умывается» = «умывает себя» (-ся presente).", en: "Type 2: «умывается» = wash oneself." },
          },
          {
            kind: "fill", id: "ex-rf-f1",
            ruTemplate: "Молодой человек ___. (se viste)",
            answer: "одевается",
            hint: { es: "Tipo 2: «одевается» = «одевает себя» (-ся).", en: "Type 2: «одевается»." },
            options: ["одевается", "одевает", "оделся", "одеть"],
          },
          {
            kind: "choice", id: "ex-rf-c2",
            context: { es: "La madre viste al niño.", en: "The mother dresses the child." },
            sentenceRu: "Мать ___ ребёнка.",
            sentence: { es: "La madre ___ al niño.", en: "The mother ___ the child." },
            options: ["одевает", "одевается", "оделась", "одевать"],
            answer: "одевает",
            explanation: { es: "Transitivo «одевать кого?(4)» (sin -ся): viste a otro.", en: "Transitive «одевать кого?(4)» (no -ся): dresses another." },
          },
          {
            kind: "error", id: "ex-rf-e1",
            sentenceRu: "Девочка одевает причёсывается.",
            errorWord: "одевает",
            fixWord: "",
            explanation: { es: "«причёсывается» ya lleva -ся (reflexivo); «одевает» sobra. Solo: «Девочка причёсывается».", en: "«причёсывается» already has -ся; drop «одевает»." },
          },
          {
            kind: "translate", id: "ex-rf-t1",
            es: "La niña se peina.",
            answer: "Девочка причёсывается.",
            accept: ["девочка причёсывается", "девочка причёсывается."],
            hint: { es: "Tipo 2: «причёсывается» = «причёсывает себя».", en: "Type 2: «причёсывается»." },
          },
        ],
      },
      {
        id: "ex-reciprocal",
        title: { es: "-СЯ tipo 3: взаимно-возвратные (+ с кем?(5))", en: "-СЯ type 3: reciprocal (+ с кем?(5))" },
        desc: { es: "встречаться/ссориться/мириться + с кем?(5); contraste con встречать кого?(4).", en: "встречаться/ссориться/мириться + с кем?(5)." },
        items: [
          {
            kind: "choice", id: "ex-rc-c1",
            context: { es: "Los amigos se encuentran (con su amigo).", en: "The friends meet (with their friend)." },
            sentenceRu: "Друзья встречаются ___ другом.",
            sentence: { es: "Los amigos se encuentran ___ su amigo.", en: "The friends meet ___ their friend." },
            options: ["с", "к", "о", "без"],
            answer: "с",
            explanation: { es: "Tipo 3: «встречаться с кем?(5)»: «с другом» (с + Т.).", en: "Type 3: «встречаться с кем?(5)»." },
          },
          {
            kind: "fill", id: "ex-rc-f1",
            ruTemplate: "Мы часто ссоримся и не хотим ___. (hacer las paces)",
            answer: "мириться",
            hint: { es: "Tipo 3 recíproco: «мириться» (-ся, infinitivo).", en: "Type 3 reciprocal: «мириться»." },
            options: ["мириться", "мирить", "помирить", "мир"],
          },
          {
            kind: "choice", id: "ex-rc-c2",
            context: { es: "Iván recibe a su amigo en la estación.", en: "Ivan meets his friend at the station." },
            sentenceRu: "Иван ___ друга на вокзале.",
            sentence: { es: "Iván ___ a su amigo en la estación.", en: "Ivan ___ his friend at the station." },
            options: ["встречает", "встречается", "встретился", "встречать"],
            answer: "встречает",
            explanation: { es: "Transitivo «встречать кого?(4)» (sin -ся): recibe a alguien.", en: "Transitive «встречать кого?(4)» (no -ся)." },
          },
          {
            kind: "error", id: "ex-rc-e1",
            sentenceRu: "Друзья встретились и обнимали.",
            errorWord: "обнимали",
            fixWord: "обнялись",
            explanation: { es: "Recíproco: «обнялись» (-ся, СВ pasado plural), no «обнимали» (transitivo sin -ся).", en: "Reciprocal: «обнялись» (-ся)." },
          },
          {
            kind: "translate", id: "ex-rc-t1",
            es: "A menudo nos peleamos con mi amigo y nos reconciliamos.",
            answer: "Мы часто ссоримся с моим другом и миримся.",
            accept: ["мы часто ссоримся с моим другом и миримся", "мы часто ссоримся с моим другом и миримся."],
            hint: { es: "Tipo 3: «ссоримся с кем?(5)» + «миримся» (-ся recíprocos).", en: "Type 3: «ссоримся с кем?(5)» + «миримся»." },
          },
        ],
      },
      {
        id: "ex-involuntary",
        title: { es: "-СЯ tipos 4-5: непроизвольное (solo) + sin-par (lexical)", en: "-СЯ types 4-5: involuntary (by itself) + no-pair (lexical)" },
        desc: { es: "окно открылось (solo); смеяться/бояться/заниматься (sin -ся no existen).", en: "окно открылось (by itself); смеяться/бояться/заниматься (no -ся-less form)." },
        items: [
          {
            kind: "choice", id: "ex-iv-c1",
            context: { es: "Había viento y la ventana se abrió (sola).", en: "There was wind and the window opened (by itself)." },
            sentenceRu: "Был сильный ветер, и окно ___.",
            sentence: { es: "Había fuerte viento y la ventana ___.", en: "There was a strong wind and the window ___." },
            options: ["открылось", "открыло", "открыл", "открыт"],
            answer: "открылось",
            explanation: { es: "Tipo 4 (solo): «окно открылось» (-лось, neutro, sin agente).", en: "Type 4: «окно открылось» (no agent)." },
          },
          {
            kind: "fill", id: "ex-iv-f1",
            ruTemplate: "Мы смотрели весёлый фильм и ___. (смеяться)",
            answer: "смеялись",
            hint: { es: "Tipo 5 (sin par): «смеялись» (-сь, lexical, no existe «смеяли»).", en: "Type 5: «смеялись» (lexical)." },
            options: ["смеялись", "смеяли", "смеялся", "смех"],
          },
          {
            kind: "choice", id: "ex-iv-c2",
            context: { es: "Tengo miedo a volar.", en: "I am afraid to fly." },
            sentenceRu: "Я ___ летать.",
            sentence: { es: "___ a volar.", en: "I ___ to fly." },
            options: ["боюсь", "боится", "боялся", "бояться"],
            answer: "боюсь",
            explanation: { es: "Tipo 5: «бояться» (1.ª persona singular «боюсь»), + infinitivo «летать».", en: "Type 5: «бояться» (1st person singular «боюсь») + infinitive." },
          },
          {
            kind: "error", id: "ex-iv-e1",
            sentenceRu: "Погода меняет часто осенью.",
            errorWord: "меняет",
            fixWord: "меняется",
            explanation: { es: "Tipo 4 (la cosa cambia sola): «погода меняется» (-ся), no «меняет» (transitivo, requeriría objeto).", en: "Type 4: «погода меняется» (-ся)." },
          },
          {
            kind: "translate", id: "ex-iv-t1",
            es: "A las diez me acuesto a dormir.",
            answer: "В десять я ложусь спать.",
            accept: ["в десять я ложусь спать", "в десять я ложусь спать."],
            hint: { es: "Tipo 5 (sin par): «ложиться» + «спать» (infinitivo).", en: "Type 5: «ложиться» + «спать»." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas progresivas, solo escritura) ----------
  lessonTest: {
    title: { es: "Test Урок 1 · Дорога в Россию 3 (сертификационный B2)", en: "Lesson 1 Test · Дорога в Россию 3 (certification B2)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (terminaciones, -ся, caso del agente) ═══════
      { id: "t1", difficulty: "easy", category: "passive",
        prompt: { es: "Пассив НСВ presente: «Язык ___ студентом» (изучать).", en: "Imperfective passive present: «Язык ___ студентом» (изучать)." },
        answer: "изучается",
        trap: { es: "НСВ pasiva presente: «изучается» (-ся) + Т.(5).", en: "Imperfective passive present: «изучается» + instrumental(5)." } },
      { id: "t2", difficulty: "easy", category: "instr",
        prompt: { es: "Agente Т.(5) pl: «работы пишутся ___» (студенты).", en: "Agent instr.(5) pl: «работы пишутся ___» (студенты)." },
        answer: "студентами",
        trap: { es: "Agente → Т.(5) plural: «студентами» (-ами), no «студентов» (Р.).", en: "Agent → instrumental(5) plural: «студентами»." } },
      { id: "t3", difficulty: "easy", category: "passive",
        prompt: { es: "Pasiva sin agente (anuncio): «лекарства ___ по рецепту» (продавать НСВ).", en: "Agentless passive (announcement): «лекарства ___ по рецепту» (продавать НСВ)." },
        answer: "продаются",
        trap: { es: "НСВ pasiva sin agente: «продаются» (-ся) = se venden.", en: "Agentless imperfective passive: «продаются»." } },
      { id: "t4", difficulty: "easy", category: "passive",
        prompt: { es: "Краткое причастие f: «Теория была ___ Эйнштейном» (создать).", en: "Short participle f: «Теория была ___ Эйнштейном» (создать)." },
        answer: "создана",
        trap: { es: "СВ pasiva femenino: -на: «создана» (concuerda con «теория»).", en: "Perfective passive feminine: -на." } },
      { id: "t5", difficulty: "easy", category: "passive",
        prompt: { es: "Краткое причастие m: «Университет был ___ Ломоносовым» (основать).", en: "Short participle m: «Университет был ___ Ломоносовым» (основать)." },
        answer: "основан",
        trap: { es: "СВ pasiva masculino: -ан: «основан» (concuerda con «университет»).", en: "Perfective passive masculine: -ан." } },
      { id: "t6", difficulty: "easy", category: "passive",
        prompt: { es: "Patrón -т: «Ключ ___» (открыть, presente-resultado).", en: "-т pattern: «Ключ ___» (открыть, present-result)." },
        answer: "открыт",
        trap: { es: "открыть → -т: «открыт» (masculino, sin auxiliar = resultado presente).", en: "открыть → -т: «открыт»." } },
      { id: "t7", difficulty: "easy", category: "sya",
        prompt: { es: "Reflexivo (= себя): «Ребёнок ___» (умываться, presente).", en: "Reflexive (= себя): «Ребёнок ___» (умываться, present)." },
        answer: "умывается",
        trap: { es: "Tipo 2: «умывается» = «умывает себя» (-ся).", en: "Type 2: «умывается»." } },
      { id: "t8", difficulty: "easy", category: "sya",
        prompt: { es: "Recíproco + Т.(5): «встречаются ___ другом» (preposición).", en: "Reciprocal + instr.(5): «встречаются ___ другом» (preposition)." },
        answer: "с",
        trap: { es: "Tipo 3: «встречаться с кем?(5)»: «с другом» (с + Т.).", en: "Type 3: «в + instrumental»." } },
      { id: "t9", difficulty: "easy", category: "sya",
        prompt: { es: "Involuntario (solo): «окно ___» (открыться, n pasado).", en: "Involuntary: «окно ___» (открыться, n past)." },
        answer: "открылось",
        trap: { es: "Tipo 4: «окно открылось» (-лось, neutro, sin agente).", en: "Type 4: «окно открылось»." } },
      { id: "t10", difficulty: "easy", category: "sya",
        prompt: { es: "Tipo 5 (sin par): «Мы ___ весь вечер» (смеяться, pasado pl).", en: "Type 5 (no pair): «Мы ___ весь вечер» (смеяться, past pl)." },
        answer: "смеялись",
        trap: { es: "Tipo 5: «смеялись» (-сь, lexical; no existe «смеяли»).", en: "Type 5: «смеялись»." } },
      { id: "t11", difficulty: "easy", category: "aspect",
        prompt: { es: "¿Pasiva НСВ (-ся) o СВ (краткое причастие)? «строится» = ___ (proceso/resultado).", en: "Imperfective (-ся) or perfective (short participle)? «строится» = ___ (process/result)." },
        answer: "процесс",
        trap: { es: "НСВ -ся = proceso; СВ краткое причастие = resultado.", en: "Imperfective -ся = process; perfective = result." } },
      { id: "t12", difficulty: "easy", category: "passive",
        prompt: { es: "Futuro НСВ pasiva: «проблема ___ решаться учёными» (auxiliar).", en: "Imperfective future passive: «проблема ___ решаться учёными» (auxiliary)." },
        answer: "будет",
        trap: { es: "Futuro НСВ: «будет + inf -ся»: «будет решаться».", en: "Imperfective future: «будет + -ся infinitive»." } },

      // ═══════ 13‑25 · MEDIO (translate, contraste activo↔pasivo, género) ═══════
      { id: "t13", difficulty: "medium", category: "passive",
        prompt: { es: "Traduce (pasiva НСВ): «El idioma extranjero es estudiado por el estudiante.»", en: "Translate (imperfective passive): «The foreign language is studied by the student.»" },
        answer: "Иностранный язык изучается студентом.",
        accept: ["иностранный язык изучается студентом", "иностранный язык изучается студентом."],
        trap: { es: "НСВ pasiva: «изучается» (-ся) + Т.(5) «студентом».", en: "Imperfective passive: «изучается» + instrumental(5)." } },
      { id: "t14", difficulty: "medium", category: "passive",
        prompt: { es: "Traduce (pasiva СВ): «La Universidad de Moscú fue fundada por Lomonósov en 1755.»", en: "Translate (perfective passive): «Moscow University was founded by Lomonosov in 1755.»" },
        answer: "Московский университет был основан Ломоносовым в 1755 году.",
        accept: ["московский университет был основан ломоносовым в 1755 году", "московский университет был основан ломоносовым в 1755 году."],
        trap: { es: "СВ pasiva masculino: «был основан» + Т.(5) «Ломоносовым».", en: "Perfective passive masculine: «был основан» + instrumental(5)." } },
      { id: "t15", difficulty: "medium", category: "instr",
        prompt: { es: "Corrige (agente en Т.(5), no nominativo): «Теория была создана Эйнштейн.»", en: "Fix (agent in instr.(5), not nominative): «Теория была создана Эйнштейн.»" },
        answer: "Теория была создана Эйнштейном.",
        accept: ["теория была создана эйнштейном", "теория была создана эйнштейном."],
        trap: { es: "Agente → Т.(5): «Эйнштейном» (-ом), no nominativo «Эйнштейн».", en: "Agent → instrumental(5): «Эйнштейном»." } },
      { id: "t16", difficulty: "medium", category: "passive",
        prompt: { es: "Краткое причастие n: «Открытие было ___ Гальвани» (сделать).", en: "Short participle n: «Открытие было ___ Гальвани» (сделать)." },
        answer: "сделано",
        trap: { es: "СВ pasiva neutro: -но: «сделано» (concuerda con «открытие»).", en: "Perfective passive neuter: -но." } },
      { id: "t17", difficulty: "medium", category: "passive",
        prompt: { es: "Patrón -ён: «Задача ___ студентом» (решить, presente-resultado).", en: "-ён pattern: «Задача ___ студентом» (решить, present-result)." },
        answer: "решена",
        trap: { es: "решить → -ён: femenino «решена» (concuerda con «задача»).", en: "решить → -ён: feminine «решена»." } },
      { id: "t18", difficulty: "medium", category: "aspect",
        prompt: { es: "Transforma en pasiva СВ (resultado): «Колумб открыл Америку в 1492 году.»", en: "Transform to perfective passive (result): «Колумб открыл Америку в 1492 году.»" },
        answer: "Америка была открыта Колумбом в 1492 году.",
        accept: ["америка была открыта колумбом в 1492 году", "америка была открыта колумбом в 1492 году."],
        trap: { es: "СВ pasiva femenino: «была открыта» (-т) + Т.(5) «Колумбом».", en: "Perfective passive feminine: «была открыта» + instrumental(5)." } },
      { id: "t19", difficulty: "medium", category: "sya",
        prompt: { es: "Traduce (reflexivo): «El joven se viste.»", en: "Translate (reflexive): «The young man dresses himself.»" },
        answer: "Молодой человек одевается.",
        accept: ["молодой человек одевается", "молодой человек одевается."],
        trap: { es: "Tipo 2: «одевается» = «одевает себя».", en: "Type 2: «одевается»." } },
      { id: "t20", difficulty: "medium", category: "sya",
        prompt: { es: "Contraste: «Мать ___ ребёнка» (vestir a otro, transitivo sin -ся).", en: "Contrast: «Мать ___ ребёнка» (dress another, transitive)." },
        answer: "одевает",
        trap: { es: "Transitivo «одевать кого?(4)» (sin -ся).", en: "Transitive «одевать» (no -ся)." } },
      { id: "t21", difficulty: "medium", category: "sya",
        prompt: { es: "Traduce (recíproco): «A menudo nos peleamos con mi amigo y nos reconciliamos.»", en: "Translate (reciprocal): «We often quarrel with my friend and make up.»" },
        answer: "Мы часто ссоримся с моим другом и миримся.",
        accept: ["мы часто ссоримся с моим другом и миримся", "мы часто ссоримся с моим другом и миримся."],
        trap: { es: "Tipo 3: «ссоримся с кем?(5)» + «миримся» (-ся recíprocos).", en: "Type 3: «ссоримся с кем?(5)» + «миримся»." } },
      { id: "t22", difficulty: "medium", category: "sya",
        prompt: { es: "Corrige (recíproco pide -ся): «Друзья встретили и обнимали.»", en: "Fix (reciprocal requires -ся): «Друзья встретили и обнимали.»" },
        answer: "Друзья встретились и обнялись.",
        accept: ["друзья встретились и обнялись", "друзья встретились и обнялись."],
        trap: { es: "Recíproco: «встретились» y «обнялись» (-ся, СВ pasado plural).", en: "Reciprocal: «встретились», «обнялись»." } },
      { id: "t23", difficulty: "medium", category: "sya",
        prompt: { es: "Tipo 5 + régimen: «боюсь ___» (volar, infinitivo).", en: "Type 5 + government: «боюсь ___» (to fly, infinitive)." },
        answer: "летать",
        trap: { es: "«бояться» + infinitivo (o кого?чего? (2)): «боюсь летать».", en: "«бояться» + infinitive." } },
      { id: "t24", difficulty: "medium", category: "passive",
        prompt: { es: "Pasiva НСВ (proceso) del activo: «Третьяков собирал коллекцию долгие годы.»", en: "Imperfective passive (process) of: «Третьяков собирал коллекцию долгие годы.»" },
        answer: "Коллекция собиралась им долгие годы.",
        accept: ["коллекция собиралась им долгие годы", "коллекция собиралась им долгие года"],
        trap: { es: "НСВ pasiva -ся: «собиралась» + Т.(5) «им» (он→им).", en: "Imperfective passive -ся: «собиралась» + instrumental(5) «им»." } },
      { id: "t25", difficulty: "medium", category: "participle",
        prompt: { es: "Forma larga vs breve: «письмо ___» (написать, breve n resultado).", en: "Long vs short form: «письмо ___» (написать, short n result)." },
        answer: "написано",
        trap: { es: "Краткое причастие neutro: «написано» (-но); la larga sería «написанное» (atributiva).", en: "Short participle neuter: «написано»." } },

      // ═══════ 26‑35 · AVANZADO (cadenas, biografías, transformaciones) ═══════
      { id: "t26", difficulty: "hard", category: "passive",
        prompt: { es: "Traduce (pasiva СВ): «El primer vuelo al cosmos fue realizado por Gagarin en 1961.»", en: "Translate (perfective passive): «The first space flight was made by Gagarin in 1961.»" },
        answer: "Первый полёт в космос был совершён Гагариным в 1961 году.",
        accept: ["первый полёт в космос был совершён гагариным в 1961 году", "первый полет в космос был совершен гагариным в 1961 году", "первый полёт в космос был совершён гагариным в 1961 году."],
        trap: { es: "СВ pasiva masculino: «был совершён» (-ён) + Т.(5) «Гагариным».", en: "Perfective passive masculine: «был совершён» + instrumental(5)." } },
      { id: "t27", difficulty: "hard", category: "passive",
        prompt: { es: "Traduce (pasiva СВ): «La ley periódica fue descubierta por Mendeléyev en 1869.»", en: "Translate (perfective passive): «The periodic law was discovered by Mendeleev in 1869.»" },
        answer: "Периодический закон был открыт Менделеевым в 1869 году.",
        accept: ["периодический закон был открыт менделеевым в 1869 году", "периодический закон был открыт менделеевым в 1869 году."],
        trap: { es: "СВ pasiva masculino: «был открыт» (-т) + Т.(5) «Менделеевым».", en: "Perfective passive masculine: «был открыт» + instrumental(5)." } },
      { id: "t28", difficulty: "hard", category: "aspect",
        prompt: { es: "Ordena y escribe (pasiva НСВ futuro):", en: "Order and write (imperfective future passive):" },
        answer: "Проблема будет решаться учёными.",
        accept: ["проблема будет решаться учёными", "проблема будет решаться учеными", "проблема будет решаться учёными."],
        words: ["Проблема", "будет", "решаться", "учёными"],
        trap: { es: "НСВ futuro pasiva: «будет + inf -ся» + Т.(5) «учёными».", en: "Imperfective future passive: «будет + -ся» + instrumental(5)." } },
      { id: "t29", difficulty: "hard", category: "passive",
        prompt: { es: "Transforma en pasiva СВ: «Эйнштейн создал теорию относительности в 1905 году.»", en: "Transform to perfective passive: «Эйнштейн создал теорию относительности в 1905 году.»" },
        answer: "Теория относительности была создана Эйнштейном в 1905 году.",
        accept: ["теория относительности была создана эйнштейном в 1905 году", "теория относительности была создана эйнштейном в 1905 году."],
        trap: { es: "СВ pasiva femenino: «была создана» + Т.(5) «Эйнштейном».", en: "Perfective passive feminine: «была создана» + instrumental(5)." } },
      { id: "t30", difficulty: "hard", category: "passive",
        prompt: { es: "Traduce (pasiva sin agente, anuncio): «En Moscú se construye una nueva estación de metro.»", en: "Translate (agentless passive, announcement): «In Moscow a new metro station is being built.»" },
        answer: "В Москве строится новая станция метро.",
        accept: ["в москве строится новая станция метро", "в москве строится новая станция метро."],
        trap: { es: "Pasiva НСВ sin agente: «строится» (-ся) + paciente И.(1).", en: "Agentless imperfective passive: «строится»." } },
      { id: "t31", difficulty: "hard", category: "sya",
        prompt: { es: "Corrige (involuntario pide -ся): «Осенью погода часто меняет.»", en: "Fix (involuntary requires -ся): «Осенью погода часто меняет.»" },
        answer: "Осенью погода часто меняется.",
        accept: ["осенью погода часто меняется", "осенью погода часто меняется."],
        trap: { es: "Tipo 4 (la cosa cambia sola): «меняется» (-ся), no «меняет» (transitivo).", en: "Type 4: «меняется» (-ся)." } },
      { id: "t32", difficulty: "hard", category: "sya",
        prompt: { es: "Traduce (cadena -ся reflexivo + recíproco): «Por la mañana el niño se lava y se peina, y luego se encuentra con su amigo.»", en: "Translate (reflexive + reciprocal chain): «In the morning the child washes and combs himself, then meets his friend.»" },
        answer: "Утром ребёнок умывается и причёсывается, а потом встречается со своим другом.",
        accept: ["утром ребёнок умывается и причёсывается, а потом встречается со своим другом", "утром ребенок умывается и причесывается, а потом встречается со своим другом", "утром ребёнок умывается и причёсывается, а потом встречается со своим другом."],
        trap: { es: "Tipos 2+2+3: «умывается»/«причёсывается» (reflexivos) + «встречается с кем?(5)» (recíproco).", en: "Types 2+2+3: reflexives + reciprocal." } },
      { id: "t33", difficulty: "hard", category: "passive",
        prompt: { es: "Corrige (calco de «por»): «Университет был основан от Ломоносова.»", en: "Fix (calque of «por»): «Университет был основан от Ломоносова.»" },
        answer: "Университет был основан Ломоносовым.",
        accept: ["университет был основан ломоносовым", "университет был основан ломоносовым."],
        trap: { es: "Agente en Т.(5) sin preposición: «Ломоносовым», no «от Ломоносова».", en: "Agent in bare instrumental(5): «Ломоносовым»." } },
      { id: "t34", difficulty: "hard", category: "passive",
        prompt: { es: "Ordena y escribe (pasiva СВ):", en: "Order and write (perfective passive):" },
        answer: "Здание Большого театра было построено Бове в 1825 году.",
        accept: ["здание большого театра было построено бове в 1825 году", "здание большого театра было построено бове в 1825 году."],
        words: ["Здание", "Большого", "театра", "было", "построено", "Бове", "в", "1825", "году"],
        trap: { es: "СВ pasiva neutro: «было построено» (-но) + Т.(5) «Бове».", en: "Perfective passive neuter: «было построено» + instrumental(5)." } },
      { id: "t35", difficulty: "hard", category: "passive",
        prompt: { es: "Traduce (cadena biográfica НСВ+СВ): «La colección era reunida por él durante muchos años, y la teoría fue creada por Einstein en 1905.»", en: "Translate (biographical chain imperfective+perfective): «The collection was gathered by him over many years, and the theory was created by Einstein in 1905.»" },
        answer: "Коллекция собиралась им долгие годы, а теория была создана Эйнштейном в 1905 году.",
        accept: ["коллекция собиралась им долгие годы, а теория была создана эйнштейном в 1905 году", "коллекция собиралась им долгие года, а теория была создана эйнштейном в 1905 году", "коллекция собиралась им долгие годы, а теория была создана эйнштейном в 1905 году."],
        trap: { es: "Cadena: НСВ -ся «собиралась им» (proceso) + СВ «была создана Эйнштейном» (resultado, -на femenino).", en: "Chain: imperfective -ся + perfective short participle." } },
    ],
  },
};
