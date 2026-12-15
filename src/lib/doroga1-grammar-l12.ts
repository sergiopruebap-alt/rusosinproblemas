import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE II · УРОК 12 — «У меня есть брат. У Виктора нет сестры.
//  В комнате 2 окна.»
//  PDF: «Дорога в Россию 1», Урок 12 (pág. 229 del libro).
//  Грамматический материал del урок (verbatim del índice del PDF):
//    • Родительный падеж (caso genitivo): declinación de sustantivos
//      m/f/n singular y plural; regla de sibilantes (к/г/х/ж/ш/щ/ч/ц → -и,
//      no -ы); genitivo plural con vocal fugaz (книга→книг, ручка→ручек,
//      окно→окон).
//    • Конструкция «У меня есть / нет»: У + genitivo + есть + nominativo
//      (afirmativo) / У + genitivo + нет + genitivo (negativo). Lo poseído
//      cambia de caso: NOM tras «есть», GEN tras «нет».
//    • Pronombres personales en genitivo: я→меня, ты→тебя, он→него,
//      она→неё, мы→нас, вы→вас, они→их (con н- epentética tras
//      preposición: у него, у неё).
//    • Cantidad con numerales: 1 → nom.sg (один студент), 2-4 → gen.sg
//      (два студента, три окна, четыре книги), 5+ → gen.pl (пять
//      студентов, шесть книг, семь окон). Misma regla que час/часа/часов
//      (Урок 11) y год/года/лет (Урок 8).
//    • «Сколько?», «много», «мало» + genitivo plural: Сколько студентов?
//      Много книг. Мало времени. Сколько вам лет?
//  Continúa el hilo de los casos: nominativo (Урок 1-2), preposicional
//  (Урок 4, 8), acusativo (Урок 8), instrumental (Урок 10). El genitivo
//  es el 2.º de los 6 casos rusos y el más rentable junto con el
//  preposicional: cubre posesión, ausencia, cantidad y procedencia.
// ============================================================

export const L12_MODULE: DorogaModule = {
  id: "l12",
  book: 1,
  lesson: 12,
  fase: "II",
  urokTitleRu: "У меня есть брат. У Виктора нет сестры. В комнате 2 окна.",
  urokTitleEs: "Tengo un hermano. Víktor no tiene hermana. En la habitación hay 2 ventanas.",
  skill: {
    es: "Declinar sustantivos al genitivo (м/ж/с, sing. y pl.) con la regla de sibilantes.\nConstruir la posesión «У меня есть / нет» (pron. genitivos: меня, тебя, него, неё).\nExpresar cantidad con numerales: 1 nom.sg / 2-4 gen.sg / 5+ gen.pl.\nUsar много / мало / сколько + gen.pl.",
    en: "Decline nouns to the genitive (m/f/n, sing. and pl.) with the sibilant rule.\nBuild possession «У меня есть / нет» (genitive pronouns: меня, тебя, него, неё).\nExpress quantity with numerals: 1 nom.sg / 2-4 gen.sg / 5+ gen.pl.\nUse много / мало / сколько + gen.pl.",
  },
  requires: ["l7", "l8", "l9", "l11"], // adjetivos (L7), preposicional+acusativo (L8), pasado (L9), numeral+hora (L11)

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 1.1 Родительный падеж: declinación singular + regla sibilantes ----
    {
      id: "l12-gen-declension",
      ruleStructured: {
        lead: { es: "El genitivo (родительный падеж) responde a «кого? чего?» (¿de quién? ¿de qué?) y se forma así: m/n añaden -а / -я (стол→стола, окно→окна, музей→музея, море→моря); f cambian -а→-ы, -я→-и, -ь→-и (книга→книги, неделя→недели, тетрадь→тетради). Tras к, г, х, ж, ш, щ, ч, ц se escribe -и, no -ы.", en: "The genitive (родительный падеж) answers 'кого? чего?' (of whom? of what?) and is formed thus: m/n add -а / -я (стол→стола, окно→окна, музей→музея, море→моря); f change -а→-ы, -я→-и, -ь→-и (книга→книги, неделя→недели, тетрадь→тетради). After к, г, х, ж, ш, щ, ч, ц write -и, not -ы." },
        points: [
          { tag: { es: "m cons.", en: "m cons." }, text: { es: "+ -а: стол→стола, брат→брата, студент→студента, город→города", en: "+ -а: стол→стола, брат→брата, студент→студента, город→города" } },
          { tag: { es: "m -й", en: "m -й" }, text: { es: "-й → -я: музей→музея, трамвай→трамвая, герой→героя", en: "-й → -я: музей→музея, трамвай→трамвая, герой→героя" } },
          { tag: { es: "m -ь", en: "m -ь" }, text: { es: "-ь → -я: словарь→словаря, учитель→учителя, день→дня", en: "-ь → -я: словарь→словаря, учитель→учителя, день→дня" } },
          { tag: { es: "n -о", en: "n -о" }, text: { es: "-о → -а: окно→окна, слово→слова, письмо→письма", en: "-о → -а: окно→окна, слово→слова, письмо→письма" } },
          { tag: { es: "n -е", en: "n -е" }, text: { es: "-е → -я: море→моря, упражнение→упражнения, здание→здания", en: "-е → -я: море→моря, упражнение→упражнения, здание→здания" } },
          { tag: { es: "f -а", en: "f -а" }, text: { es: "-а → -ы: книга→книги, школа→школы, газета→газеты (PERO tras к/г/х/ж/ш/щ/ч/ц → -и: книга→книги, ручка→ручки)", en: "-а → -ы: книга→книги, школа→школы, газета→газеты (BUT after к/г/х/ж/ш/щ/ч/ц → -и: книга→книги, ручка→ручки)" } },
          { tag: { es: "f -я / -ь", en: "f -я / -ь" }, text: { es: "-я→-и, -ь→-и: неделя→недели, семья→семьи, тетрадь→тетради, площадь→площади", en: "-я→-и, -ь→-и: неделя→недели, семья→семьи, тетрадь→тетради, площадь→площади" } },
          { tag: { es: "regla 7 letras", en: "7-letter rule" }, text: { es: "Tras к, г, х, ж, ш, щ, ч, ц la f -а hace -и, no -ы: книга→книги (no «книгы»), ручка→ручки, студентка→студентки.", en: "After к, г, х, ж, ш, щ, ч, ц the f -а takes -и, not -ы: книга→книги (not 'книгы'), ручка→ручки, студентка→студентки." } },
        ],
      },
      title: {
        es: "Родительный падеж: declinación singular + regla de sibilantes",
        en: "Genitive case: singular declension + sibilant rule",
      },
      rule: {
        es: "El caso genitivo (родительный падеж) responde a las preguntas «кого?» (¿de quién?) y «чего?» (¿de qué?), y expresa posesión, ausencia, cantidad y procedencia. Su declinación singular es la más regular de los casos rusos: los masculinos y neutros añaden -а (tras consonante) o -я (tras -й o -ь blando): стол → стола, окно → окна, музей → музея, словарь → словаря, море → моря. Los femeninos cambian su terminación: -а se vuelve -ы (книга → книги, школа → школы), -я se vuelve -и (неделя → недели, семья → семьи) y -ь blando se vuelve -и (тетрадь → тетради, площадь → площади). La única trampa ortográfica es la regla de las siete letras: después de к, г, х, ж, ш, щ, ч, ц no se escribe -ы sino -и. Así, aunque la regla general de la f -а sea «-а → -ы», una palabra como «книга» (con -к-) hace «книги», no «книгы»; «ручка» hace «ручки», no «ручкы»; «студентка» hace «студентки». Esta misma regla aparecerá en todos los casos y en las conjugaciones verbales, así que conviene fijarla ya: tras sibilante o velar (к/г/х), la i sustituye a la y. El genitivo es el segundo caso que se aprende (después del preposicional y acusativo) y el más rentable del A1, porque una sola declinación desbloquea posesión, negación, cantidad y procedencia.",
        en: "The genitive case (родительный падеж) answers the questions 'кого?' (of whom?) and 'чего?' (of what?), and expresses possession, absence, quantity and origin. Its singular declension is the most regular of the Russian cases: masculines and neuters add -а (after a consonant) or -я (after -й or soft -ь): стол → стола, окно → окна, музей → музея, словарь → словаря, море → моря. Feminines change their ending: -а becomes -ы (книга → книги, школа → школы), -я becomes -и (неделя → недели, семья → семьи) and soft -ь becomes -и (тетрадь → тетради, площадь → площади). The only spelling trap is the seven-letter rule: after к, г, х, ж, ш, щ, ч, ц one writes -и, not -ы. So, although the general rule for f -а is '-а → -ы', a word like 'книга' (with -к-) makes 'книги', not 'книгы'; 'ручка' makes 'ручки', not 'ручкы'; 'студентка' makes 'студентки'. This same rule will appear in all cases and in verbal conjugations, so it is worth fixing now: after a sibilant or velar (к/г/х), и replaces ы. The genitive is the second case one learns (after the prepositional and accusative) and the most profitable at A1, because a single declension unlocks possession, negation, quantity and origin.",
      },
      why: {
        es: "El español ya marca posesión, procedencia y ausencia con la preposición «de» delante del nombre, no con una terminación pegada al nombre. «El libro de Ana», «la llave del coche»: ese «de» es exactamente el genitivo ruso. «Книга Анны» dice lo mismo que «el libro de Ana»: Ana pasa a genitivo (Анны), igual que en español se le antepone «de». Español pone la marca delante (preposición), ruso la pone detrás (desinencia -а/-я/-ы/-и). Y «no hay libro» y «muchos libros» también rigen genitivo en ruso («нет книги», «много книг»): es el «de» español disfrazado de caso.\n\nLa regla de las siete letras (к/г/х/ж/ш/щ/ч/ц → -и, no -ы) es inevitable por la misma razón que tu «casa» pero «queso», «gesto» pero «guerra»: español también ajusta la grafía ante ciertas vocales para que la pronunciación no se tropiece. La i sustituye a la y tras sibilante o velar — pura comodidad articulatoria, igual que tu c→qu ante e/i.",
        en: "Spanish already marks possession, origin and absence with the preposition 'de' in front of the noun, not with an ending glued to the noun. 'El libro de Ana', 'la llave del coche': that 'de' is exactly the Russian genitive. 'Книга Анны' says the same as 'el libro de Ana': Ana goes to the genitive (Анны), just as in Spanish 'de' is placed before her. Spanish puts the mark in front (preposition), Russian puts it behind (ending -а/-я/-ы/-и). And 'no hay libro' and 'muchos libros' also govern the genitive in Russian ('нет книги', 'много книг'): it is the Spanish 'de' disguised as a case.\n\nThe seven-letter rule (к/г/х/ж/ш/щ/ч/ц → -и, not -ы) is inevitable for the same reason as your 'casa' but 'queso', 'gesto' but 'guerra': Spanish also adjusts the spelling before certain vowels so that pronunciation does not stumble. The и replaces the ы after a sibilant or velar — pure articulatory comfort, just like your c→qu before e/i.",
      },
      table: {
        caption: {
          es: "Declinación genitivo singular: m / n / f + regla de sibilantes",
          en: "Genitive singular declension: m / n / f + sibilant rule",
        },
        headers: [
          { es: "nominativo", en: "nominative" },
          { es: "genitivo", en: "genitive" },
          { es: "tipo", en: "type" },
        ],
        rows: [
          { label: { es: "стол", en: "стол" }, cells: ["стола", "m cons. + -а"] },
          { label: { es: "музей", en: "музей" }, cells: ["музея", "m -й → -я"] },
          { label: { es: "словарь", en: "словарь" }, cells: ["словаря", "m -ь → -я"] },
          { label: { es: "окно", en: "окно" }, cells: ["окна", "n -о → -а"] },
          { label: { es: "море", en: "море" }, cells: ["моря", "n -е → -я"] },
          { label: { es: "книга", en: "книга" }, cells: ["книги", "f -а, regla к→-и"] },
          { label: { es: "ручка", en: "ручка" }, cells: ["ручки", "f -а, regla ч→-и"] },
          { label: { es: "школа", en: "школа" }, cells: ["школы", "f -а → -ы"] },
          { label: { es: "неделя", en: "неделя" }, cells: ["недели", "f -я → -и"] },
          { label: { es: "тетрадь", en: "тетрадь" }, cells: ["тетради", "f -ь → -и"] },
        ],
      },
      examples: [
        { ru: "Это книга Анны. (posesión)", es: "Es el libro de Ana.", en: "It's Anna's book." },
        { ru: "У меня нет словаря. (ausencia)", es: "No tengo diccionario.", en: "I don't have a dictionary." },
        { ru: "В комнате два окна. (cantidad)", es: "En la habitación hay dos ventanas.", en: "There are two windows in the room." },
        { ru: "Где ключ от машины? (procedencia)", es: "¿Dónde está la llave del coche?", en: "Where is the car key?" },
        { ru: "Конец урока. (posesión)", es: "El final de la clase.", en: "The end of the lesson." },
        { ru: "Студенты университета. (posesión)", es: "Los estudiantes de la universidad.", en: "The university students." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «mesa».", en: "Complete with 'table'." },
          ru: "Это ножка ___.",
          options: ["стола", "столу", "столом", "столе"],
          answer: "стола",
          explanation: { es: "m cons. + -а: стола.", en: "m cons. + -а: стола." },
          trap: { es: "Trampa: «столом» es instrumental (Урок 10); «столе» preposicional; «столу» dativo.", en: "Trap: 'столом' is instrumental (Lesson 10); 'столе' prepositional; 'столу' dative." },
        },
        {
          prompt: { es: "Completa con «libro».", en: "Complete with 'book'." },
          ru: "Это страница ___.",
          options: ["книги", "книгы", "книгу", "книге"],
          answer: "книги",
          explanation: { es: "f -а tras -к- → -и (regla 7 letras): книги, no «книгы».", en: "f -а after -к- → -и (7-letter rule): книги, not 'книгы'." },
          trap: { es: "Trampa: la regla general -а→-ы da «книгы», PERO tras к/г/х/ж/ш/щ/ч/ц se escribe -и: книги.", en: "Trap: the general rule -а→-ы gives 'книгы', BUT after к/г/х/ж/ш/щ/ч/ц write -и: книги." },
        },
        {
          prompt: { es: "Completa con «bolígrafo».", en: "Complete with 'pen'." },
          ru: "У меня нет ___.",
          options: ["ручки", "ручкы", "ручку", "ручке"],
          answer: "ручки",
          explanation: { es: "f -а tras -ч- (sibilante) → -и: ручки, no «ручкы».", en: "f -а after -ч- (sibilant) → -и: ручки, not 'ручкы'." },
          trap: { es: "Trampa: «ручкы» aplica -а→-ы sin la regla sibilante; tras -ч- va -и.", en: "Trap: 'ручкы' applies -а→-ы without the sibilant rule; after -ч- goes -и." },
        },
        {
          prompt: { es: "Completa con «museo».", en: "Complete with 'museum'." },
          // «Директор музея»: contexto de genitivo (la frase anterior «Мы были в
          // музея» era incorrecta: allí va preposicional «в музее»).
          ru: "Директор ___.",
          options: ["музея", "музею", "музеем", "музее"],
          answer: "музея",
          explanation: { es: "El poseedor va en genitivo y m -й → -я: «директор музея».", en: "The possessor goes in the genitive and m -й → -я: 'директор музея'." },
          trap: { es: "Trampa: no confundir con el preposicional «в музее» (Урок 8); el genitivo es музея.", en: "Trap: don't confuse with the prepositional 'в музее' (Lesson 8); the genitive is музея." },
        },
        {
          prompt: { es: "Completa con «cuaderno».", en: "Complete with 'notebook'." },
          ru: "Это страница ___.",
          options: ["тетради", "тетрадя", "тетрадью", "тетрадь"],
          answer: "тетради",
          explanation: { es: "f -ь → -и: тетради.", en: "f -ь → -и: тетради." },
          trap: { es: "Trampa: «тетрадью» es instrumental (Урок 10); el genitivo de f -ь es -и: тетради.", en: "Trap: 'тетрадью' is instrumental (Lesson 10); the genitive of f -ь is -и: тетради." },
        },
        {
          prompt: { es: "Completa con «estudiante».", en: "Complete with 'student'." },
          ru: "Это книга ___.",
          options: ["студента", "студенту", "студентом", "студенте"],
          answer: "студента",
          explanation: { es: "m cons. + -а: студента. «de» = genitivo, no preposición.", en: "m cons. + -а: студента. 'of' = genitive, not a preposition." },
          trap: { es: "TRAMPA: el español usa «de» + nominativo; el ruso pone el nombre EN genitivo: студента, sin «от».", en: "TRAP: Spanish uses 'of' + nominative; Russian puts the noun IN the genitive: студента, without 'от'." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "genitive",
        anchor: "genitive-declension",
        label: { es: "Caso genitivo (declinación) en Teoría", en: "Genitive case (declension) in Theory" },
      },
    },

    // ---- 1.2 «У меня есть»: У + genitivo + есть + nominativo ----
    {
      id: "l12-possess-have",
      ruleStructured: {
        lead: { es: "Para decir «tengo / tiene»: У + genitivo (меня, тебя, него, неё, Виктора, Анны) + есть + nominativo (брат, машина, собака). Lo poseído va en NOMINATIVO tras «есть».", en: "To say 'I have / he has': У + genitive (меня, тебя, него, неё, Виктора, Анны) + есть + nominative (брат, машина, собака). The possessed thing is in the NOMINATIVE after 'есть'." },
        points: [
          { tag: { es: "fórmula", en: "formula" }, text: { es: "У + genitivo + есть + nominativo: «У меня есть брат», «У Виктора есть машина»", en: "У + genitive + есть + nominative: 'У меня есть брат', 'У Виктора есть машина'" } },
          { tag: { es: "yo→меня", en: "я→меня" }, text: { es: "я→меня, ты→тебя, мы→нас, вы→нас: «У меня есть», «У тебя есть», «У нас есть»", en: "я→меня, ты→тебя, мы→нас, вы→вас: 'У меня есть', 'У тебя есть', 'У нас есть'" } },
          { tag: { es: "он→него", en: "он→него" }, text: { es: "он→него, она→неё, они→их (con н- tras preposición): «У него есть», «У неё есть», «У них есть»", en: "он→него, она→неё, они→их (with н- after preposition): 'У него есть', 'У неё есть', 'У них есть'" } },
          { tag: { es: "nombres", en: "names" }, text: { es: "Víctor→Виктора, Ana→Анны, estudiante→студента: «У Виктора есть», «У Анны есть»", en: "Viktor→Виктора, Anna→Анны, student→студента: 'У Виктора есть', 'У Анны есть'" } },
          { tag: { es: "есть", en: "есть" }, text: { es: "«есть» es fijo (forma neutra de «быть»); no se conjuga. Lo poseído va en NOMINATIVO: брат, книга, окно.", en: "'есть' is fixed (neuter form of 'быть'); it is not conjugated. The possessed is in the NOMINATIVE: брат, книга, окно." } },
          { tag: { es: "sin «я»", en: "no 'я'" }, text: { es: "NO se dice «Я есть брат» ni «Я имею брат». La construcción es «У меня есть брат» (literalmente «a mí hay hermano»).", en: "One does NOT say 'Я есть брат' or 'Я имею брат'. The construction is 'У меня есть брат' (literally 'by me there is brother')." } },
        ],
      },
      title: {
        es: "«У меня есть»: posesión afirmativa (У + genitivo + есть + nominativo)",
        en: "'У меня есть': affirmative possession (У + genitive + есть + nominative)",
      },
      rule: {
        es: "La posesión afirmativa en ruso se construye con la fórmula «У + genitivo + есть + nominativo»: «У меня есть брат» = tengo un hermano (literalmente «cerca de mí hay un hermano»). El poseedor va en genitivo: los pronombres personales cambian (я → меня, ты → тебя, мы → нас, вы → вас; он → него, она → неё, оно → него, они → их), y los nombres propios o comunes también (Виктор → Виктора, Анна → Анны, студент → студента, мама → мамы). Una particularidad de los pronombres de tercera persona: tras una preposición (у, от, к, с) reciben una н- inicial epentética, así que «он» no da «у ого» sino «у него», «она» da «у неё», «они» da «у них». La palabra «есть» es fija: es la forma neutra del verbo «быть» (ser/haber) y no se conjuga ni por persona ni por tiempo (en presente). Lo más importante: lo POSEÍDO va en NOMINATIVO, no en genitivo: «У меня есть брат» (брат nominativo), «У Виктора есть машина» (машина nominativo), «У Анны есть собака» (собака nominativo). La trampa habitual del hispanohablante es decir «Я имею брат» (calco del inglés «I have») o «Я есть брат» (calco del español «yo soy»): ambas son incorrectas; la única forma natural es «У меня есть брат».",
        en: "Affirmative possession in Russian is built with the formula 'У + genitive + есть + nominative': 'У меня есть брат' = I have a brother (literally 'by me there is a brother'). The possessor goes in the genitive: personal pronouns change (я → меня, ты → тебя, мы → нас, вы → вас; он → него, она → неё, оно → него, они → их), and proper or common nouns too (Виктор → Виктора, Анна → Анны, студент → студента, мама → мамы). A peculiarity of third-person pronouns: after a preposition (у, от, к, с) they receive an initial epenthetic н-, so 'он' gives not 'у ого' but 'у него', 'она' gives 'у неё', 'они' gives 'у них'. The word 'есть' is fixed: it is the neuter form of the verb 'быть' (to be/there is) and is not conjugated by person or tense (in the present). The most important thing: the POSSESSED is in the NOMINATIVE, not the genitive: 'У меня есть брат' (брат nominative), 'У Виктора есть машина' (машина nominative), 'У Анны есть собака' (собака nominative). The usual trap for the Spanish speaker is to say 'Я имею брат' (calque of English 'I have') or 'Я есть брат' (calque of Spanish 'yo soy'): both are wrong; the only natural form is 'У меня есть брат'.",
      },
      why: {
        es: "El español tiene un constructor paralelo que tú usas cada día: «me duele la cabeza», «me gusta el libro», «se me cayó el vaso». En los tres, la persona no es el sujeto gramatical: el sujeto es la cosa (la cabeza, el libro, el vaso), y tú apareces como marca «me» — el experimentador a quien le pasa. Pues «У меня есть брат» es la misma arquitectura: el hermano es el sujeto (nominativo, брат), y «у меня» te sitúa a ti como el punto donde esa existencia ocurre. El verbo «hay» del español, que no tiene sujeto gramatical, es primo hermano del «есть» ruso: ambos dicen «existe» sin atribuirlo a nadie.\n\nLo inevitable: como el ruso no tiene un verbo transitivo «tener», toda la familia de construcciones existenciales del español («hay», «me duele», «me gusta») se vuelve la única puerta para expresar posesión. Por eso «Я имею брат» suena tan raro como sonaría «yo poseo un hermano» en español cotidiano. Y por eso la negación hereda la misma lógica: «У меня нет брата» es «se me da la ausencia de hermano», paralelo a «no me duele nada».",
        en: "Spanish has a parallel constructor that you use every day: 'me duele la cabeza', 'me gusta el libro', 'se me cayó el vaso'. In all three, the person is not the grammatical subject: the subject is the thing (the head, the book, the glass), and you appear as the mark 'me' — the experiencer to whom it happens. Well, 'У меня есть брат' is the same architecture: the brother is the subject (nominative, брат), and 'у меня' places you as the point where that existence happens. The Spanish verb 'hay', which has no grammatical subject, is a first cousin of the Russian 'есть': both say 'there is' without attributing it to anyone.\n\nWhat is inevitable: since Russian has no transitive verb 'to have', the whole family of Spanish existential constructions ('hay', 'me duele', 'me gusta') becomes the only door to express possession. That is why 'Я имею брат' sounds as odd as 'yo poseo un hermano' would in everyday Spanish. And that is why negation inherits the same logic: 'У меня нет брата' is 'to me is given the absence of a brother', parallel to 'no me duele nada'.",
      },
      table: {
        caption: {
          es: "Pronombres personales en genitivo (para «У + ... есть»)",
          en: "Personal pronouns in the genitive (for 'У + ... есть')",
        },
        headers: [
          { es: "pronombre", en: "pronoun" },
          { es: "genitivo", en: "genitive" },
          { es: "con «У»", en: "with 'У'" },
        ],
        rows: [
          { label: { es: "я", en: "я" }, cells: ["меня", "У меня"] },
          { label: { es: "ты", en: "ты" }, cells: ["тебя", "У тебя"] },
          { label: { es: "он", en: "он" }, cells: ["него", "У него"] },
          { label: { es: "она", en: "она" }, cells: ["неё", "У неё"] },
          { label: { es: "оно", en: "оно" }, cells: ["него", "У него"] },
          { label: { es: "мы", en: "мы" }, cells: ["нас", "У нас"] },
          { label: { es: "вы", en: "вы" }, cells: ["вас", "У вас"] },
          { label: { es: "они", en: "они" }, cells: ["их", "У них"] },
        ],
      },
      examples: [
        { ru: "У меня есть брат.", es: "Tengo un hermano.", en: "I have a brother." },
        { ru: "У Виктора есть машина.", es: "Víctor tiene un coche.", en: "Viktor has a car." },
        { ru: "У Анны есть собака.", es: "Ana tiene un perro.", en: "Anna has a dog." },
        { ru: "У него есть время.", es: "Él tiene tiempo.", en: "He has time." },
        { ru: "У них есть дети.", es: "Ellos tienen hijos.", en: "They have children." },
        { ru: "У нас есть новый учитель.", es: "Tenemos un profesor nuevo.", en: "We have a new teacher." },
      ],
      microCheck: [
        {
          prompt: { es: "Elige: «Tengo un hermano».", en: "Pick: 'I have a brother'." },
          ru: "У ___ есть брат.",
          options: ["меня", "я", "мне", "мной"],
          answer: "меня",
          explanation: { es: "я → genitivo меня: У меня есть брат.", en: "я → genitive меня: У меня есть брат." },
          trap: { es: "Trampa: «У я» no existe; tras «У» va el genitivo меня. «У мне» es dativo (Урок 13, edad).", en: "Trap: 'У я' doesn't exist; after 'У' goes the genitive меня. 'У мне' is dative (Lesson 13, age)." },
        },
        {
          prompt: { es: "Completa con el pronombre («él»).", en: "Complete with the pronoun ('he')." },
          ru: "У ___ есть машина.",
          options: ["него", "он", "нём", "ему"],
          answer: "него",
          explanation: { es: "он → него (con н- tras «У»): У него есть машина.", en: "он → него (with н- after 'У'): У него есть машина." },
          trap: { es: "Trampa: «У он» no existe; tras preposición, «он» recibe н-: него. «У него», no «У он».", en: "Trap: 'У он' doesn't exist; after a preposition, 'он' gets н-: него. 'У него', not 'У он'." },
        },
        {
          prompt: { es: "Elige el caso de lo poseído: «Víctor tiene un coche».", en: "Pick the case of the possessed: 'Viktor has a car'." },
          ru: "У Виктора есть ___.",
          options: ["машина", "машины", "машину", "машиной"],
          answer: "машина",
          explanation: { es: "Tras «есть» lo poseído va en NOMINATIVO: машина.", en: "After 'есть' the possessed is in the NOMINATIVE: машина." },
          trap: { es: "Trampa: «машины» (genitivo) iría con «нет»; «машину» (acusativo) es objeto directo. Tras «есть» va nominativo.", en: "Trap: 'машины' (genitive) would go with 'нет'; 'машину' (accusative) is a direct object. After 'есть' goes the nominative." },
        },
        {
          prompt: { es: "Completa con «Ana».", en: "Complete with 'Anna'." },
          ru: "У ___ есть собака.",
          options: ["Анны", "Анна", "Анну", "Анной"],
          answer: "Анны",
          explanation: { es: "Анна (f -а) → genitivo Анны: У Анны есть собака.", en: "Анна (f -а) → genitive Анны: У Анны есть собака." },
          trap: { es: "Trampa: «У Анна» no existe; tras «У» el nombre va en genitivo: Анны.", en: "Trap: 'У Анна' doesn't exist; after 'У' the noun goes in the genitive: Анны." },
        },
        {
          prompt: { es: "Completa con el pronombre («ellos»).", en: "Complete with the pronoun ('they')." },
          ru: "У ___ есть дети.",
          options: ["них", "они", "ним", "их"],
          answer: "них",
          explanation: { es: "они → их (genitivo), PERO tras «У» se refuerza con н-: них. «У них есть дети».", en: "они → их (genitive), BUT after 'У' reinforced with н-: них. 'У них есть дети'." },
          trap: { es: "TRAMPA: «У их» suena mal; tras preposición, «их» se vuelve «них»: У них. (Sin preposición: «я знаю их», sí va «их».)", en: "TRAP: 'У их' sounds wrong; after a preposition, 'их' becomes 'них': У них. (Without preposition: 'я знаю их', 'их' goes.)" },
        },
        {
          prompt: { es: "Completa con el pronombre («tú»).", en: "Complete with the pronoun ('you')." },
          ru: "У ___ есть словарь?",
          options: ["тебя", "ты", "тебе", "тобой"],
          answer: "тебя",
          explanation: { es: "ты → genitivo тебя: У тебя есть словарь?", en: "ты → genitive тебя: У тебя есть словарь?" },
          trap: { es: "Trampa: «У ты» no existe; el genitivo de ты es тебя. «У тебе» sería dativo (Урок 13).", en: "Trap: 'У ты' doesn't exist; the genitive of ты is тебя. 'У тебе' would be dative (Lesson 13)." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "genitive",
        anchor: "genitive-possession",
        label: { es: "Genitivo: posesión «У меня есть» en Teoría", en: "Genitive: possession 'У меня есть' in Theory" },
      },
    },

    // ---- 1.3 «У меня нет»: У + genitivo + нет + genitivo ----
    {
      id: "l12-possess-not",
      ruleStructured: {
        lead: { es: "Para decir «no tengo / no tiene»: У + genitivo (меня, него, Виктора) + нет + genitivo (брата, машины, собаки). Lo que falta va en GENITIVO (no nominativo como con «есть»).", en: "To say 'I don't have / he doesn't have': У + genitive (меня, него, Виктора) + нет + genitive (брата, машины, собаки). What is missing goes in the GENITIVE (not nominative as with 'есть')." },
        points: [
          { tag: { es: "fórmula", en: "formula" }, text: { es: "У + genitivo + нет + genitivo: «У меня нет брата», «У Виктора нет машины»", en: "У + genitive + нет + genitive: 'У меня нет брата', 'У Виктора нет машины'" } },
          { tag: { es: "contraste", en: "contrast" }, text: { es: "AFIRMATIVO: У меня есть брат (NOM). NEGATIVO: У меня нет брата (GEN). Lo poseído cambia de caso.", en: "AFFIRMATIVE: У меня есть брат (NOM). NEGATIVE: У меня нет брата (GEN). The possessed changes case." } },
          { tag: { es: "m→-а", en: "m→-а" }, text: { es: "брат→брата, студент→студента, словарь→словаря: «нет брата», «нет студента»", en: "брат→брата, студент→студента, словарь→словаря: 'нет брата', 'нет студента'" } },
          { tag: { es: "f→-и/-ы", en: "f→-и/-ы" }, text: { es: "книга→книги, машина→машины, собака→собаки, сестра→сестры: «нет книги», «нет машины»", en: "книга→книги, машина→машины, собака→собаки, сестра→сестры: 'нет книги', 'нет машины'" } },
          { tag: { es: "n→-а", en: "n→-а" }, text: { es: "окно→окна, время→времени (especial -мя): «нет окна», «нет времени»", en: "окно→окна, время→времени (special -мя): 'нет окна', 'нет времени'" } },
          { tag: { es: "sin «не есть»", en: "no 'не есть'" }, text: { es: "NO se dice «У меня не есть брат». La negación de «есть» es «нет»: У меня нет брата.", en: "One does NOT say 'У меня не есть брат'. The negation of 'есть' is 'нет': У меня нет брата." } },
        ],
      },
      title: {
        es: "«У меня нет»: posesión negativa (У + genitivo + нет + genitivo)",
        en: "'У меня нет': negative possession (У + genitive + нет + genitive)",
      },
      rule: {
        es: "La posesión negativa se construye con la fórmula «У + genitivo + нет + genitivo»: «У меня нет брата» = no tengo hermano. El poseedor va en genitivo (igual que con «есть»: меня, тебя, него, неё, нас, вас, их, Виктора, Анны), y la palabra «есть» se sustituye por «нет» (no existe «не есть»). La pieza clave es que lo que falta —lo que NO se tiene— va también en GENITIVO, no en nominativo. Así, mientras el afirmativo pone lo poseído en nominativo («У меня есть брат»), el negativo lo pone en genitivo («У меня нет брата»): la misma palabra «брат» aparece como «брат» (nominativo) con «есть» y como «брата» (genitivo) con «нет». Ejemplos: «У Виктора нет машины» (машина → машины), «У Анны нет собаки» (собака → собаки), «У меня нет времени» (время → времени, declinación especial en -мя), «У него нет брата» (брат → брата). La trampa más frecuente es olvidar el cambio de caso y decir «У меня нет брат» (con nominativo) en lugar de «У меня нет брата»; o confundir «нет» con «не» y decir «У меня не есть брат». La regla mnemotécnica: «есть empuja a nominativo, нет empeja a genitivo».",
        en: "Negative possession is built with the formula 'У + genitive + нет + genitive': 'У меня нет брата' = I don't have a brother. The possessor goes in the genitive (same as with 'есть': меня, тебя, него, неё, нас, вас, их, Виктора, Анны), and the word 'есть' is replaced by 'нет' ('не есть' does not exist). The key piece is that what is missing —what one does NOT have— also goes in the GENITIVE, not the nominative. So, while the affirmative puts the possessed in the nominative ('У меня есть брат'), the negative puts it in the genitive ('У меня нет брата'): the same word 'брат' appears as 'брат' (nominative) with 'есть' and as 'брата' (genitive) with 'нет'. Examples: 'У Виктора нет машины' (машина → машины), 'У Анны нет собаки' (собака → собаки), 'У меня нет времени' (время → времени, special -мя declension), 'У него нет брата' (брат → брата). The most frequent trap is forgetting the case change and saying 'У меня нет брат' (with nominative) instead of 'У меня нет брата'; or confusing 'нет' with 'не' and saying 'У меня не есть брат'. The mnemonic rule: 'есть pushes to nominative, нет pushes to genitive'.",
      },
      why: {
        es: "El español marca el objeto negado con una forma distinta, exactamente como el ruso — solo que con palabras, no con casos. Tú dices «tengo algo» pero «no tengo nada», «hay alguien» pero «no hay nadie», «tengo algún libro» pero «no tengo ningún libro». Esa serie n- (nada, nadie, ningún) es tu genitivo de negación: cuando la existencia se niega, el objeto cambia de forma. El ruso hace lo mismo con el caso: «У меня есть брат» (nominativo, como tu «alguno») frente a «У меня нет брата» (genitivo, como tu «ninguno»). La pieza que tú atas con la palabra negativa, el ruso la ata con la desinencia -а.\n\nY la lógica es la misma en los dos idiomas: cuando algo EXISTE, se nombra en su forma plena (nominativo, alguno); cuando NO existe, se vuelve un complemento partitivo (genitivo, ninguno). Por eso «нет брата» significa literalmente «ninguno de los hermanos», como tu «ningún hermano». El cambio nominativo → genitivo no es caprichoso: es tu alguno → ninguno convertido en morfología.",
        en: "Spanish marks the negated object with a distinct form, exactly like Russian — only with words, not cases. You say 'tengo algo' but 'no tengo nada', 'hay alguien' but 'no hay nadie', 'tengo algún libro' but 'no tengo ningún libro'. That n- series (nada, nadie, ningún) is your genitive of negation: when existence is denied, the object changes form. Russian does the same with case: 'У меня есть брат' (nominative, like your 'alguno') vs 'У меня нет брата' (genitive, like your 'ninguno'). The piece you tie with the negative word, Russian ties with the ending -а.\n\nAnd the logic is the same in both languages: when something EXISTS, it is named in its full form (nominative, alguno); when it does NOT exist, it becomes a partitive complement (genitive, ninguno). That is why 'нет брата' literally means 'none of the brothers', like your 'ningún hermano'. The nominative → genitive change is not capricious: it is your alguno → ninguno turned into morphology.",
      },
      table: {
        caption: {
          es: "Contraste: «есть» + nominativo  vs  «нет» + genitivo",
          en: "Contrast: 'есть' + nominative  vs  'нет' + genitive",
        },
        headers: [
          { es: "lo poseído", en: "possessed" },
          { es: "есть + NOM", en: "есть + NOM" },
          { es: "нет + GEN", en: "нет + GEN" },
        ],
        rows: [
          { label: { es: "брат (m)", en: "брат (m)" }, cells: ["У меня есть брат", "У меня нет брата"] },
          { label: { es: "студент (m)", en: "студент (m)" }, cells: ["есть студент", "нет студента"] },
          { label: { es: "книга (f)", en: "книга (f)" }, cells: ["есть книга", "нет книги"] },
          { label: { es: "машина (f)", en: "машина (f)" }, cells: ["есть машина", "нет машины"] },
          { label: { es: "сестра (f)", en: "сестра (f)" }, cells: ["есть сестра", "нет сестры"] },
          { label: { es: "окно (n)", en: "окно (n)" }, cells: ["есть окно", "нет окна"] },
          { label: { es: "время (n, -мя)", en: "время (n, -мя)" }, cells: ["есть время", "нет времени"] },
        ],
      },
      examples: [
        { ru: "У меня нет брата.", es: "No tengo hermano.", en: "I don't have a brother." },
        { ru: "У Виктора нет сестры.", es: "Víctor no tiene hermana.", en: "Viktor doesn't have a sister." },
        { ru: "У Анны нет машины.", es: "Ana no tiene coche.", en: "Anna doesn't have a car." },
        { ru: "У меня нет времени.", es: "No tengo tiempo.", en: "I don't have time." },
        { ru: "У него нет собаки.", es: "Él no tiene perro.", en: "He doesn't have a dog." },
        { ru: "Здесь нет книги. (ubicación)", es: "Aquí no hay libro.", en: "There is no book here." },
      ],
      microCheck: [
        {
          prompt: { es: "Elige el caso tras «нет»: «No tengo hermano».", en: "Pick the case after 'нет': 'I don't have a brother'." },
          ru: "У меня нет ___.",
          options: ["брата", "брат", "брату", "братом"],
          answer: "брата",
          explanation: { es: "Tras «нет» → genitivo: брат→брата.", en: "After 'нет' → genitive: брат→брата." },
          trap: { es: "Trampa: «брат» (nominativo) iría con «есть»; «нет» rige genitivo: брата.", en: "Trap: 'брат' (nominative) would go with 'есть'; 'нет' governs genitive: брата." },
        },
        {
          prompt: { es: "Elige: «Víctor no tiene coche».", en: "Pick: 'Viktor doesn't have a car'." },
          ru: "У Виктора нет ___.",
          options: ["машины", "машина", "машину", "машиной"],
          answer: "машины",
          explanation: { es: "машина (f -а) → genitivo машины: нет машины.", en: "машина (f -а) → genitive машины: нет машины." },
          trap: { es: "Trampa: «машина» (nom) con «есть»; «машину» (acus.) es objeto directo. Con «нет» → машины.", en: "Trap: 'машина' (nom) with 'есть'; 'машину' (acc.) is a direct object. With 'нет' → машины." },
        },
        {
          prompt: { es: "Completa con «hermana».", en: "Complete with 'sister'." },
          ru: "У Анны нет ___.",
          options: ["сестры", "сестра", "сестру", "сестре"],
          answer: "сестры",
          explanation: { es: "сестра (f -а) → genitivo сестры: нет сестры.", en: "сестра (f -а) → genitive сестры: нет сестры." },
          trap: { es: "Trampa: «сестра» (nom) con «есть»; con «нет» → сестры (f -а → -ы).", en: "Trap: 'сестра' (nom) with 'есть'; with 'нет' → сестры (f -а → -ы)." },
        },
        {
          prompt: { es: "Completa con «tiempo».", en: "Complete with 'time'." },
          ru: "У меня нет ___.",
          options: ["времени", "время", "времю", "времем"],
          answer: "времени",
          explanation: { es: "время (n -мя) → genitivo времени (no «время»): нет времени.", en: "время (n -мя) → genitive времени (not 'время'): нет времени." },
          trap: { es: "Trampa: «время» es excepción (declinación en -мя); su genitivo es времени, irregular.", en: "Trap: 'время' is an exception (-мя declension); its genitive is времени, irregular." },
        },
        {
          prompt: { es: "Completa con el pronombre («él»).", en: "Complete with the pronoun ('he')." },
          ru: "У ___ нет брата.",
          options: ["него", "он", "нём", "ему"],
          answer: "него",
          explanation: { es: "он→него (con н- tras «У»): У него нет брата.", en: "он→него (with н- after 'У'): У него нет брата." },
          trap: { es: "TRAMPA: «У он» no existe; tras preposición, он→него. Igual que en el afirmativo «У него есть».", en: "TRAP: 'У он' doesn't exist; after a preposition, он→него. Same as in the affirmative 'У него есть'." },
        },
        {
          prompt: { es: "Completa: «No tengo diccionario».", en: "Complete: 'I don't have a dictionary'." },
          ru: "У меня ___ словаря.",
          options: ["нет", "не", "не есть", "нету"],
          answer: "нет",
          explanation: { es: "La negación de «есть» es «нет» (no «не», no «не есть»): У меня нет словаря.", en: "The negation of 'есть' is 'нет' (not 'не', not 'не есть'): У меня нет словаря." },
          trap: { es: "Trampa: «не» es adverbio de negación, pero con «есть» se usa «нет»; «не есть» no existe en presente; «нету» es coloquial/vulgar.", en: "Trap: 'не' is a negation adverb, but with 'есть' one uses 'нет'; 'не есть' doesn't exist in the present; 'нету' is colloquial/vulgar." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "genitive",
        anchor: "genitive-negation",
        label: { es: "Genitivo de negación «нет» en Teoría", en: "Genitive of negation 'нет' in Theory" },
      },
    },

    // ---- 1.4 Cantidad con numerales: 1 nom.sg / 2-4 gen.sg / 5+ gen.pl ----
    {
      id: "l12-quantity",
      ruleStructured: {
        lead: { es: "Tras los numerales, el sustantivo cambia de caso: 1 → nominativo singular (один студент); 2, 3, 4 → genitivo singular (два студента, три окна, четыре книги); 5+ → genitivo plural (пять студентов, шесть книг, семь окон). Misma regla que час/часа/часов (Урок 11).", en: "After numerals, the noun changes case: 1 → nominative singular (один студент); 2, 3, 4 → genitive singular (два студента, три окна, четыре книги); 5+ → genitive plural (пять студентов, шесть книг, семь окон). Same rule as час/часа/часов (Lesson 11)." },
        points: [
          { tag: { es: "1", en: "1" }, text: { es: "nominativo singular: один студент (m), одна книга (f), одно окно (n)", en: "nominative singular: один студент (m), одна книга (f), одно окно (n)" } },
          { tag: { es: "2-4", en: "2-4" }, text: { es: "genitivo singular: два студента (m/n), две книги (f), три окна, четыре брата", en: "genitive singular: два студента (m/n), две книги (f), три окна, четыре брата" } },
          { tag: { es: "5+", en: "5+" }, text: { es: "genitivo plural: пять студентов, шесть книг, семь окон, десять окон", en: "genitive plural: пять студентов, шесть книг, семь окон, десять окон" } },
          { tag: { es: "два / две", en: "два / две" }, text: { es: "«2» tiene dos formas: два (m/n: два студента, два окна), две (f: две книги, две машины)", en: "'2' has two forms: два (m/n: два студента, два окна), две (f: две книги, две машины)" } },
          { tag: { es: "gen. pl.", en: "gen. pl." }, text: { es: "Genitivo plural clave: студент→студентов, книга→книг, окно→окон, ручка→ручек (vocal fugaz), брат→братьев (irregular)", en: "Key genitive plural: студент→студентов, книга→книг, окно→окон, ручка→ручек (fleeting vowel), брат→братьев (irregular)" } },
          { tag: { es: "= Урок 11", en: "= Lesson 11" }, text: { es: "Es la MISMA regla que час/часа/часов (1 час / 2 часа / 5 часов) y год/года/лет (Урок 8). Una regla, tres aplicaciones.", en: "It is the SAME rule as час/часа/часов (1 час / 2 часа / 5 часов) and год/года/лет (Lesson 8). One rule, three applications." } },
        ],
      },
      title: {
        es: "Cantidad con numerales: 1 nom.sg / 2-4 gen.sg / 5+ gen.pl",
        en: "Quantity with numerals: 1 nom.sg / 2-4 gen.sg / 5+ gen.pl",
      },
      rule: {
        es: "Cuando un sustantivo va precedido de un numeral cardinal (1, 2, 3…), su caso depende del número: con 1 va en nominativo singular y el numeral concuerda en género (один студент m, одна книга f, одно окно n); con 2, 3 y 4 va en genitivo singular (два студента, три окна, четыре книги); con 5 y todos los mayores va en genitivo plural (пять студентов, шесть книг, семь окон, десять окон, сто рублей). El numeral «2» tiene además dos formas: «два» para masculino y neutro (два студента, два окна) y «две» para femenino (две книги, две машины). El genitivo plural es la forma que más cuesta, porque tiene sus propias reglas: los masculinos en consonante añaden -ов (студент → студентов, рубль → рублей), los femeninos en -а pierden la terminación y a veces aparece una vocal fugaz (книга → книг, ручка → ручек — la -о- fugaz reaparece-, студентка → студенток), los neutros en -о pierden la terminación y pueden tener vocal fugaz (окно → окон — la -о- fugaz aparece). Esta regla es EXACTAMENTE la misma que el alumno ya vio con la hora en el Урок 11 (1 час / 2 часа / 5 часов) y con los años en el Урок 8 (1 год / 2 года / 5 лет). Una sola regla, tres aplicaciones: memorizarla una vez desbloquea la hora, la edad y cualquier conteo.",
        en: "When a noun is preceded by a cardinal numeral (1, 2, 3…), its case depends on the number: with 1 it goes in the nominative singular and the numeral agrees in gender (один студент m, одна книга f, одно окно n); with 2, 3 and 4 it goes in the genitive singular (два студента, три окна, четыре книги); with 5 and all larger numbers it goes in the genitive plural (пять студентов, шесть книг, семь окон, десять окон, сто рублей). The numeral '2' additionally has two forms: 'два' for masculine and neuter (два студента, два окна) and 'две' for feminine (две книги, две машины). The genitive plural is the hardest form, because it has its own rules: masculines in a consonant add -ов (студент → студентов, рубль → рублей), feminines in -а lose the ending and sometimes a fleeting vowel appears (книга → книг, ручка → ручек — the fleeting -о- reappears, студентка → студенток), neuters in -о lose the ending and may have a fleeting vowel (окно → окон — the fleeting -о- appears). This rule is EXACTLY the same one the learner already saw with the clock in Lesson 11 (1 час / 2 часа / 5 часов) and with years in Lesson 8 (1 год / 2 года / 5 лет). A single rule, three applications: memorizing it once unlocks the clock, age and any count.",
      },
      why: {
        es: "El español traza la misma frontera que el ruso, solo que con menos buckets. Tú dices «un estudiante» (uno, singular, concordando en género: un libro / una casa) y «dos estudiantes» (plural). Ese corte 1-vs-muchos es el primer tramo de la regla rusa: 1 → nominativo singular (один студент, como tu «un»). Luego el ruso parte el «muchos» en dos: 2-4 → genitivo singular («два студента», unos pocos), 5+ → genitivo plural («пять студентов», muchos de verdad). Tu «dos, tres, cuatro» ya no distinguen caso porque el español perdió la declinación; el ruso la conservó y refleja tres grados en vez de dos.\n\nLa prueba de que es el mismo mecanismo: el español también tiene la excepción del 21. Dices «veintiún libros» y «veintiuna casas» — el numeral «21» concuerda en singular como si fuera «uno», exactamente como el ruso dice «21 год» (nominativo singular) frente a «22 года» y «25 лет». Tu veintiún/veintiuna es la cara visible de la misma regla que el год/года/лет: cuando el numeral acaba en 1, se comporta como «uno».",
        en: "Spanish draws the same boundary as Russian, only with fewer buckets. You say 'un estudiante' (uno, singular, agreeing in gender: un libro / una casa) and 'dos estudiantes' (plural). That 1-vs-many cut is the first stretch of the Russian rule: 1 → nominative singular (один студент, like your 'un'). Then Russian splits the 'many' in two: 2-4 → genitive singular ('два студента', a few), 5+ → genitive plural ('пять студентов', truly many). Your 'dos, tres, cuatro' no longer distinguish case because Spanish lost declension; Russian kept it and reflects three grades instead of two.\n\nThe proof that it is the same mechanism: Spanish also has the 21 exception. You say 'veintiún libros' and 'veintiuna casas' — the numeral '21' agrees in the singular as if it were 'uno', exactly as Russian says '21 год' (nominative singular) vs '22 года' and '25 лет'. Your veintiún/veintiuna is the visible face of the same rule as the Russian год/года/лет: when the numeral ends in 1, it behaves as 'uno'.",
      },
      table: {
        caption: {
          es: "Numeral + sustantivo: 1 (nom.sg) / 2-4 (gen.sg) / 5+ (gen.pl)",
          en: "Numeral + noun: 1 (nom.sg) / 2-4 (gen.sg) / 5+ (gen.pl)",
        },
        headers: [
          { es: "sustantivo", en: "noun" },
          { es: "1 (nom.sg)", en: "1 (nom.sg)" },
          { es: "2-4 (gen.sg)", en: "2-4 (gen.sg)" },
          { es: "5+ (gen.pl)", en: "5+ (gen.pl)" },
        ],
        rows: [
          { label: { es: "студент (m)", en: "студент (m)" }, cells: ["один студент", "два студента", "пять студентов"] },
          { label: { es: "брат (m)", en: "брат (m)" }, cells: ["один брат", "два брата", "пять братьев"] },
          { label: { es: "книга (f)", en: "книга (f)" }, cells: ["одна книга", "две книги", "пять книг"] },
          { label: { es: "машина (f)", en: "машина (f)" }, cells: ["одна машина", "две машины", "пять машин"] },
          { label: { es: "окно (n)", en: "окно (n)" }, cells: ["одно окно", "два окна", "пять окон"] },
          { label: { es: "слово (n)", en: "слово (n)" }, cells: ["одно слово", "два слова", "пять слов"] },
        ],
      },
      examples: [
        { ru: "В комнате два окна.", es: "En la habitación hay dos ventanas.", en: "There are two windows in the room." },
        { ru: "В классе пять студентов.", es: "En la clase hay cinco estudiantes.", en: "There are five students in the class." },
        { ru: "У меня три книги.", es: "Tengo tres libros.", en: "I have three books." },
        { ru: "У Анны две машины.", es: "Ana tiene dos coches.", en: "Anna has two cars." },
        { ru: "Здесь десять столов.", es: "Aquí hay diez mesas.", en: "There are ten tables here." },
        { ru: "Один студент, одна студентка.", es: "Un estudiante (m), una estudiante (f).", en: "One student (m), one student (f)." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «ventana».", en: "Complete with 'window'." },
          ru: "В комнате два ___.",
          options: ["окна", "окно", "окон", "окны"],
          answer: "окна",
          explanation: { es: "Tras 2-4 → gen.sg.: окно→окна.", en: "After 2-4 → gen.sg.: окно→окна." },
          trap: { es: "Trampa: «окно» (nom.sg) va con 1; «окон» (gen.pl) con 5+. Con 2 → окна.", en: "Trap: 'окно' (nom.sg) goes with 1; 'окон' (gen.pl) with 5+. With 2 → окна." },
        },
        {
          prompt: { es: "Completa con «estudiante».", en: "Complete with 'student'." },
          ru: "В классе пять ___.",
          options: ["студентов", "студент", "студента", "студенты"],
          answer: "студентов",
          explanation: { es: "Tras 5+ → gen.pl.: студент→студентов (-ов).", en: "After 5+ → gen.pl.: студент→студентов (-ов)." },
          trap: { es: "Trampa: «студент» (nom) va con 1; «студента» (gen.sg) con 2-4. Con 5 → студентов.", en: "Trap: 'студент' (nom) goes with 1; 'студента' (gen.sg) with 2-4. With 5 → студентов." },
        },
        {
          prompt: { es: "Completa con «libro».", en: "Complete with 'book'." },
          ru: "У меня три ___.",
          options: ["книги", "книга", "книг", "книгу"],
          answer: "книги",
          explanation: { es: "Tras 2-4 → gen.sg.: книга→книги.", en: "After 2-4 → gen.sg.: книга→книги." },
          trap: { es: "Trampa: «книга» (nom) con 1; «книг» (gen.pl) con 5+. Con 3 → книги (gen.sg).", en: "Trap: 'книга' (nom) with 1; 'книг' (gen.pl) with 5+. With 3 → книги (gen.sg)." },
        },
        {
          prompt: { es: "Completa con el numeral («dos»).", en: "Complete with the numeral ('two')." },
          ru: "У меня ___ книги.",
          options: ["две", "два", "двух", "двумя"],
          answer: "две",
          explanation: { es: "книга es f → «2» = две: две книги. (m/n usan два.)", en: "книга is f → '2' = две: две книги. (m/n use два.)" },
          trap: { es: "Trampa: «два» es para m/n (два студента, два окна); para f va две: две книги.", en: "Trap: 'два' is for m/n (два студента, два окна); for f goes две: две книги." },
        },
        {
          prompt: { es: "Completa con «ventana».", en: "Complete with 'window'." },
          ru: "В комнате семь ___.",
          options: ["окон", "окна", "окно", "окны"],
          answer: "окон",
          explanation: { es: "Tras 5+ → gen.pl.: окно→окон (vocal fugaz -о-).", en: "After 5+ → gen.pl.: окно→окон (fleeting vowel -о-)." },
          trap: { es: "Trampa: «окна» (gen.sg) es para 2-4; con 7 → окон (gen.pl, con vocal fugaz).", en: "Trap: 'окна' (gen.sg) is for 2-4; with 7 → окон (gen.pl, with fleeting vowel)." },
        },
        {
          prompt: { es: "Completa con «bolígrafo».", en: "Complete with 'pen'." },
          ru: "У меня десять ___.",
          options: ["ручек", "ручки", "ручка", "ручкам"],
          answer: "ручек",
          explanation: { es: "Tras 5+ → gen.pl.: ручка→ручек (vocal fugaz -е- reaparece: ручк- → ручек).", en: "After 5+ → gen.pl.: ручка→ручек (fleeting vowel -е- reappears: ручк- → ручек)." },
          trap: { es: "TRAMPA: el gen.pl de ручка no es «ручк» (impronunciable): reaparece la vocal fugaz -е- → ручек. Igual que день→дней (-е-); окно→окон hace lo mismo con -о-.", en: "TRAP: the gen.pl of ручка is not 'ручк' (unpronounceable): the fleeting vowel -е- reappears → ручек. Same as день→дней (-е-); окно→окон does the same with -о-." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "genitive",
        anchor: "genitive-quantity",
        label: { es: "Genitivo + numerales en Teoría", en: "Genitive + numerals in Theory" },
      },
    },

    // ---- 1.5 «Сколько?», «много», «мало» + genitivo plural ----
    {
      id: "l12-howmuch",
      ruleStructured: {
        lead: { es: "«Сколько?» (¿cuántos?), «много» (mucho) y «мало» (poco) rigen genitivo PLURAL: Сколько студентов? Много книг. Мало времени. «Сколько вам лет?» → gen.pl лет (год→лет).", en: "'Сколько?' (how many?), 'много' (a lot) and 'мало' (a few) govern the genitive PLURAL: Сколько студентов? Много книг. Мало времени. 'Сколько вам лет?' → gen.pl лет (год→лет)." },
        points: [
          { tag: { es: "Сколько?", en: "Сколько?" }, text: { es: "+ gen.pl.: Сколько студентов? Сколько книг? Сколько окон? Сколько времени? (время→времени, sg especial)", en: "+ gen.pl.: Сколько студентов? Сколько книг? Сколько окон? Сколько времени? (время→времени, sg special)" } },
          { tag: { es: "много", en: "много" }, text: { es: "+ gen.pl.: много книг, много студентов, много друзей, много времени (sg, abstracción)", en: "+ gen.pl.: много книг, много студентов, много друзей, много времени (sg, abstraction)" } },
          { tag: { es: "мало", en: "мало" }, text: { es: "+ gen.pl.: мало книг, мало студентов, мало друзей, мало времени", en: "+ gen.pl.: мало книг, мало студентов, мало друзей, мало времени" } },
          { tag: { es: "edad", en: "age" }, text: { es: "«Сколько вам лет?» — год→лет (gen.pl supletivo, como en Урок 8): Мне 20 лет.", en: "'Сколько вам лет?' — год→лет (suppletive gen.pl, as in Lesson 8): Мне 20 лет." } },
          { tag: { es: "время", en: "время" }, text: { es: "«мало времени», «сколько времени» — tiempo es incontable → gen.sg времени (no gen.pl).", en: "'мало времени', 'сколько времени' — time is uncountable → gen.sg времени (not gen.pl)." } },
          { tag: { es: "singularia", en: "singularia" }, text: { es: "Sustantivos incontables (время, деньги-pl, сахар) van en gen.sg con mucho/poco: много времени, мало сахара.", en: "Uncountable nouns (время, деньги-pl, сахар) go in gen.sg with mucho/poco: много времени, мало сахара." } },
        ],
      },
      title: {
        es: "«Сколько?», «много», «мало» + genitivo plural",
        en: "'Сколько?', 'много', 'мало' + genitive plural",
      },
      rule: {
        es: "Los cuantificadores «сколько» (¿cuántos?), «много» (mucho) y «мало» (poco) rigen genitivo plural cuando el sustantivo es contable: «Сколько студентов?» (¿cuántos estudiantes?), «Много книг» (muchos libros), «Мало друзей» (pocos amigos), «Сколько окон?» (¿cuántas ventanas?). El genitivo plural es el mismo que se usa tras los numerales 5+ (студентов, книг, окон), así que quien domina la cantidad del subCard anterior ya tiene estas formas. Una excepción importante: los sustantivos incontables o de masa van en genitivo SINGULAR con estos cuantificadores, porque no tienen plural: «много времени» (mucho tiempo — время es incontable y su genitivo sg es времени), «мало сахара» (poco azúcar), «много воды» (mucha agua). El caso más útil del A1 es la pregunta de edad: «Сколько вам лет?» (¿cuántos años tienes?), donde «лет» es el genitivo plural supletivo de «год» (año) — la misma forma irregular que se vio en el Урок 8 con «Мне 20 лет». Otra pregunta frecuente: «Сколько времени?» (¿cuánto tiempo? / ¿qué hora es?, variant Урок 11), con «времени» en genitivo singular. La trampa habitual es poner el sustantivo en nominativo plural («много студенты») en lugar del genitivo plural («много студентов»): los cuantificadores rusos siempre rigen genitivo, nunca nominativo.",
        en: "The quantifiers 'сколько' (how many), 'много' (a lot) and 'мало' (a few) govern the genitive plural when the noun is countable: 'Сколько студентов?' (how many students), 'Много книг' (many books), 'Мало друзей' (few friends), 'Сколько окон?' (how many windows). The genitive plural is the same used after numerals 5+ (студентов, книг, окон), so whoever masters the quantity of the previous subCard already has these forms. An important exception: uncountable or mass nouns go in the genitive SINGULAR with these quantifiers, because they have no plural: 'много времени' (much time — время is uncountable and its genitive sg is времени), 'мало сахара' (little sugar), 'много воды' (much water). The most useful A1 case is the age question: 'Сколько вам лет?' (how old are you), where 'лет' is the suppletive genitive plural of 'год' (year) — the same irregular form seen in Lesson 8 with 'Мне 20 лет'. Another frequent question: 'Сколько времени?' (how much time? / what time is it?, variant Lesson 11), with 'времени' in the genitive singular. The usual trap is to put the noun in the nominative plural ('много студенты') instead of the genitive plural ('много студентов'): Russian quantifiers always govern the genitive, never the nominative.",
      },
      why: {
        es: "El español ya construye el partitivo con «de + nombre», y el ruso hace lo mismo sin la preposición. Tú dices «muchos de los estudiantes», «algunos de los libros», «la mayoría de los profesores»: ese «de los / de las» es exactamente el genitivo plural ruso. «Много студентов» dice lo mismo que «muchos de los estudiantes»: ambos tratan al cuantificador como una parte extraída de un conjunto, no como un adjetivo. Cuando dices «muchos estudiantes» (sin «de»), el adjetivo concuerda; cuando dices «muchos DE los estudiantes», cuentas una parte. El ruso siempre elige esta segunda vía: много, мало, сколько son partitivos, no adjetivos, y por eso piden genitivo plural, no nominativo.\n\nLo inevitable del genitivo aquí: es la marca de «pertenencia a un conjunto del que se extrae una cantidad». El mismo caso que dice «книга Анны» (un libro del conjunto de las cosas de Ana) dice «много книг». Y por eso los incontables (время, сахар) van en genitivo singular: no hay conjunto plural del que extraer, solo masa — «много времени» es «mucho de la masa de tiempo».",
        en: "Spanish already builds the partitive with 'de + noun', and Russian does the same without the preposition. You say 'muchos de los estudiantes', 'algunos de los libros', 'la mayoría de los profesores': that 'de los / de las' is exactly the Russian genitive plural. 'Много студентов' says the same as 'muchos de los estudiantes': both treat the quantifier as a part extracted from a set, not as an adjective. When you say 'muchos estudiantes' (without 'de'), the adjective agrees; when you say 'muchos DE los estudiantes', you count a part. Russian always chooses this second route: много, мало, сколько are partitives, not adjectives, and so they take the genitive plural, not the nominative.\n\nWhat is inevitable about the genitive here: it is the mark of 'belonging to a set from which a quantity is extracted'. The same case that says 'книга Анны' (a book from the set of Ana's things) says 'много книг'. And that is why uncountables (время, сахар) go in the genitive singular: there is no plural set to extract from, only mass — 'много времени' is 'much of the mass of time'.",
      },
      table: {
        caption: {
          es: "Cuantificadores + genitivo (plural contable / singular incontable)",
          en: "Quantifiers + genitive (plural countable / singular uncountable)",
        },
        headers: [
          { es: "cuantificador", en: "quantifier" },
          { es: "contable (gen.pl)", en: "countable (gen.pl)" },
          { es: "incontable (gen.sg)", en: "uncountable (gen.sg)" },
        ],
        rows: [
          { label: { es: "Сколько?", en: "Сколько?" }, cells: ["Сколько студентов?", "Сколько времени?"] },
          { label: { es: "много", en: "много" }, cells: ["много книг", "много времени"] },
          { label: { es: "мало", en: "мало" }, cells: ["мало друзей", "мало сахара"] },
          { label: { es: "немного", en: "немного" }, cells: ["немного студентов", "немного воды"] },
          { label: { es: "edad", en: "age" }, cells: ["Сколько лет? (год→лет)", "—"] },
        ],
      },
      examples: [
        { ru: "Сколько студентов в классе?", es: "¿Cuántos estudiantes hay en la clase?", en: "How many students are in the class?" },
        { ru: "У меня много книг.", es: "Tengo muchos libros.", en: "I have many books." },
        { ru: "У него мало времени.", es: "Él tiene poco tiempo.", en: "He has little time." },
        { ru: "Сколько вам лет? — Мне 20 лет.", es: "¿Cuántos años tienes? — Tengo 20 años.", en: "How old are you? — I'm 20." },
        { ru: "В магазине много людей.", es: "En la tienda hay mucha gente.", en: "There are many people in the shop." },
        { ru: "У Анны мало друзей.", es: "Ana tiene pocos amigos.", en: "Anna has few friends." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «estudiante».", en: "Complete with 'student'." },
          ru: "Сколько ___ в классе?",
          options: ["студентов", "студенты", "студент", "студента"],
          answer: "студентов",
          explanation: { es: "Сколько + gen.pl.: студент→студентов.", en: "Сколько + gen.pl.: студент→студентов." },
          trap: { es: "Trampa: «студенты» (nom.pl) es lo que diría un hispanohablante; сколько rige gen.pl: студентов.", en: "Trap: 'студенты' (nom.pl) is what a Spanish speaker would say; сколько governs gen.pl: студентов." },
        },
        {
          prompt: { es: "Completa con «libro».", en: "Complete with 'book'." },
          ru: "У меня много ___.",
          options: ["книг", "книги", "книга", "книгу"],
          answer: "книг",
          explanation: { es: "много + gen.pl.: книга→книг.", en: "много + gen.pl.: книга→книг." },
          trap: { es: "Trampa: «книги» (nom.pl/gen.sg) NO; много rige gen.pl: книг.", en: "Trap: 'книги' (nom.pl/gen.sg) NO; много governs gen.pl: книг." },
        },
        {
          prompt: { es: "Completa con «tiempo».", en: "Complete with 'time'." },
          ru: "У меня мало ___.",
          options: ["времени", "времена", "время", "времён"],
          answer: "времени",
          explanation: { es: "время es incontable → gen.sg времени (no gen.pl).", en: "время is uncountable → gen.sg времени (not gen.pl)." },
          trap: { es: "Trampa: «времён» sería gen.pl, pero время no se pluraliza aquí; va en gen.sg: времени.", en: "Trap: 'времён' would be gen.pl, but время is not pluralized here; it goes in gen.sg: времени." },
        },
        {
          prompt: { es: "Completa con «años».", en: "Complete with 'years'." },
          ru: "Сколько вам ___?",
          options: ["лет", "год", "года", "годы"],
          answer: "лет",
          explanation: { es: "год→лет (gen.pl supletivo): Сколько вам лет? (como en Урок 8: Мне 20 лет).", en: "год→лет (suppletive gen.pl): Сколько вам лет? (as in Lesson 8: Мне 20 лет)." },
          trap: { es: "Trampa: «года» (gen.sg) iría tras 2-4 (два года); con «сколько» va gen.pl: лет.", en: "Trap: 'года' (gen.sg) would go after 2-4 (два года); with 'сколько' goes gen.pl: лет." },
        },
        {
          prompt: { es: "Completa con «amigos».", en: "Complete with 'friends'." },
          ru: "У Анны мало ___.",
          options: ["друзей", "друзья", "друг", "друга"],
          answer: "друзей",
          explanation: { es: "мало + gen.pl.: друг→друзей (irregular, -ей).", en: "мало + gen.pl.: друг→друзей (irregular, -ей)." },
          trap: { es: "TRAMPA: «друзья» (nom.pl) es lo que diría un hispanohablante; мало rige gen.pl: друзей. Кроме того, друг→друзей es irregular.", en: "TRAP: 'друзья' (nom.pl) is what a Spanish speaker would say; мало governs gen.pl: друзей. Besides, друг→друзей is irregular." },
        },
        {
          prompt: { es: "Completa con «ventana».", en: "Complete with 'window'." },
          ru: "Сколько ___ в комнате?",
          options: ["окон", "окна", "окно", "окны"],
          answer: "окон",
          explanation: { es: "Сколько + gen.pl.: окно→окон (vocal fugaz).", en: "Сколько + gen.pl.: окно→окон (fleeting vowel)." },
          trap: { es: "Trampa: «окна» es gen.sg (tras 2-4); con «сколько» va gen.pl: окон.", en: "Trap: 'окна' is gen.sg (after 2-4); with 'сколько' goes gen.pl: окон." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "genitive",
        anchor: "genitive-quantifiers",
        label: { es: "Genitivo + сколько/много/мало en Teoría", en: "Genitive + сколько/много/мало in Theory" },
      },
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    /* __L12_FORMULAS_PART2__ */
    {
      id: "l12-f-have",
      title: {
        es: "Tengo un hermano. — У меня есть брат.",
        en: "I have a brother. — У меня есть брат.",
      },
      patternRu: "У + {genitivo: меня / него / Виктора} + есть + {nominativo: брат / машина}.",
      pattern: {
        es: "У + pronombre/nombre en genitivo (я→меня, он→него, Анна→Анны) + есть + lo poseído en nominativo (брат, машина, собака). «есть» es fijo; lo poseído NO se declina.",
        en: "У + pronoun/noun in the genitive (я→меня, он→него, Анна→Анны) + есть + the possessed in the nominative (брат, машина, собака). 'есть' is fixed; the possessed is NOT declined.",
      },
      slots: [
        { es: "Poseedor en genitivo tras «У»: я→меня, ты→тебя, он→него (con н-), она→неё, мы→нас, вы→вас, они→них; Анна→Анны, Виктор→Виктора", en: "Possessor in the genitive after 'У': я→меня, ты→тебя, он→него (with н-), она→неё, мы→нас, вы→вас, они→них; Анна→Анны, Виктор→Виктора" },
        { es: "«есть» (fijo, forma neutra de «быть», no se conjuga) + lo poseído en NOMINATIVO", en: "'есть' (fixed, neuter form of 'быть', not conjugated) + the possessed in the NOMINATIVE" },
      ],
      examples: [
        { ru: "У меня есть брат.", es: "Tengo un hermano.", en: "I have a brother." },
        { ru: "У Виктора есть машина.", es: "Víctor tiene un coche.", en: "Viktor has a car." },
        { ru: "У Анны есть собака.", es: "Ana tiene un perro.", en: "Anna has a dog." },
        { ru: "У него есть время.", es: "Él tiene tiempo.", en: "He has time." },
        { ru: "У них есть дети.", es: "Ellos tienen hijos.", en: "They have children." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "genitive",
        anchor: "genitive-possession",
        label: { es: "Posesión «У меня есть» en Teoría", en: "Possession 'У меня есть' in Theory" },
      },
    },
    {
      id: "l12-f-not",
      title: {
        es: "No tengo hermana. — У меня нет сестры.",
        en: "I don't have a sister. — У меня нет сестры.",
      },
      patternRu: "У + {genitivo: меня / него / Виктора} + нет + {genitivo: брата / машины / времени}.",
      pattern: {
        es: "У + poseedor en genitivo + нет + lo que falta en GENITIVO (no nominativo). «есть»→«нет»; lo poseído cambia de NOM (con есть) a GEN (con нет).",
        en: "У + possessor in the genitive + нет + what is missing in the GENITIVE (not nominative). 'есть'→'нет'; the possessed changes from NOM (with есть) to GEN (with нет).",
      },
      slots: [
        { es: "Poseedor en genitivo tras «У» (igual que con «есть»: меня, него, Анны)", en: "Possessor in the genitive after 'У' (same as with 'есть': меня, него, Анны)" },
        { es: "«нет» (negación de «есть», no «не есть») + lo que falta en GENITIVO: брат→брата, книга→книги, время→времени", en: "'нет' (negation of 'есть', not 'не есть') + what is missing in the GENITIVE: брат→брата, книга→книги, время→времени" },
      ],
      examples: [
        { ru: "У меня нет брата.", es: "No tengo hermano.", en: "I don't have a brother." },
        { ru: "У Виктора нет сестры.", es: "Víctor no tiene hermana.", en: "Viktor doesn't have a sister." },
        { ru: "У Анны нет машины.", es: "Ana no tiene coche.", en: "Anna doesn't have a car." },
        { ru: "У меня нет времени.", es: "No tengo tiempo.", en: "I don't have time." },
        { ru: "Здесь нет книги.", es: "Aquí no hay libro.", en: "There is no book here." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "genitive",
        anchor: "genitive-negation",
        label: { es: "Negación «У меня нет» + genitivo en Teoría", en: "Negation 'У меня нет' + genitive in Theory" },
      },
    },
    {
      id: "l12-f-quantity",
      title: {
        es: "En la habitación hay 2 ventanas. — В комнате 2 окна.",
        en: "There are 2 windows in the room. — В комнате 2 окна.",
      },
      patternRu: "{lugar: В комнате} + {numeral} + {sustantivo: nom.sg (1) / gen.sg (2-4) / gen.pl (5+)}.",
      pattern: {
        es: "Lugar (в/на + preposicional, Урок 8) + numeral + sustantivo: 1 → nominativo singular (один студент); 2-4 → genitivo singular (два студента, две книги f); 5+ → genitivo plural (пять студентов, семь окон). Misma regla que час/часа/часов (Урок 11).",
        en: "Place (в/на + prepositional, Lesson 8) + numeral + noun: 1 → nominative singular (один студент); 2-4 → genitive singular (два студента, две книги f); 5+ → genitive plural (пять студентов, семь окон). Same rule as час/часа/часов (Lesson 11).",
      },
      slots: [
        { es: "Numeral: 1 (один/одна/одно por género), 2-4 (два m/n, две f; три, четыре), 5+ (пять, шесть…)", en: "Numeral: 1 (один/одна/одно by gender), 2-4 (два m/n, две f; три, четыре), 5+ (пять, шесть…)" },
        { es: "Sustantivo en el caso del numeral: 1→nom.sg, 2-4→gen.sg, 5+→gen.pl (студент/студента/студентов, окно/окна/окон, книга/книги/книг)", en: "Noun in the numeral's case: 1→nom.sg, 2-4→gen.sg, 5+→gen.pl (студент/студента/студентов, окно/окна/окон, книга/книги/книг)" },
      ],
      examples: [
        { ru: "В комнате два окна.", es: "En la habitación hay dos ventanas.", en: "There are two windows in the room." },
        { ru: "В классе пять студентов.", es: "En la clase hay cinco estudiantes.", en: "There are five students in the class." },
        { ru: "У меня три книги.", es: "Tengo tres libros.", en: "I have three books." },
        { ru: "У Анны две машины.", es: "Ana tiene dos coches.", en: "Anna has two cars." },
        { ru: "Здесь десять столов.", es: "Aquí hay diez mesas.", en: "There are ten tables here." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "genitive",
        anchor: "genitive-quantity",
        label: { es: "Genitivo + numerales (2 окна, 5 окон) en Teoría", en: "Genitive + numerals (2 окна, 5 окон) in Theory" },
      },
    },
    {
      id: "l12-f-howmuch",
      title: {
        es: "¿Cuántos estudiantes? Muchos libros. Poco tiempo. — Сколько? много / мало + genitivo.",
        en: "How many students? Many books. Little time. — Сколько? много / мало + genitive.",
      },
      patternRu: "{Сколько? / много / мало} + {genitivo plural: студентов, книг} / {gen.sg incontable: времени}.",
      pattern: {
        es: "Сколько? / много / мало + genitivo PLURAL para contables (студентов, книг, окон) o genitivo SINGULAR para incontables (времени, сахара, воды). «Сколько вам лет?» → gen.pl лет (год→лет, como Урок 8).",
        en: "Сколько? / много / мало + genitive PLURAL for countables (студентов, книг, окон) or genitive SINGULAR for uncountables (времени, сахара, воды). 'Сколько вам лет?' → gen.pl лет (год→лет, as Lesson 8).",
      },
      slots: [
        { es: "Cuantificador: Сколько? (¿cuántos?), много (mucho), мало (poco), немного (un poco)", en: "Quantifier: Сколько? (how many), много (a lot), мало (a few), немного (a bit)" },
        { es: "Sustantivo en genitivo: PLURAL si contable (студентов, книг, друзей, окон, лет); SINGULAR si incontable (времени, сахара, воды)", en: "Noun in the genitive: PLURAL if countable (студентов, книг, друзей, окон, лет); SINGULAR if uncountable (времени, сахара, воды)" },
      ],
      examples: [
        { ru: "Сколько студентов в классе?", es: "¿Cuántos estudiantes hay en la clase?", en: "How many students are in the class?" },
        { ru: "У меня много книг.", es: "Tengo muchos libros.", en: "I have many books." },
        { ru: "У него мало времени.", es: "Él tiene poco tiempo.", en: "He has little time." },
        { ru: "Сколько вам лет? — Мне 20 лет.", es: "¿Cuántos años tienes? — Tengo 20.", en: "How old are you? — I'm 20." },
        { ru: "У Анны мало друзей.", es: "Ana tiene pocos amigos.", en: "Anna has few friends." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "genitive",
        anchor: "genitive-quantifiers",
        label: { es: "Genitivo + сколько/много/мало en Teoría", en: "Genitive + сколько/много/мало in Theory" },
      },
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 12: el caso genitivo (posesión, ausencia, cantidad)",
      en: "Synthesis — Lesson 12: the genitive case (possession, absence, quantity)",
    },
    paragraphs: [
      {
        es: "El Урок 12 introduce el segundo caso de los seis que tiene el ruso: el genitivo (родительный падеж). A diferencia del preposicional y el acusativo (que se vieron en el Урок 8) y del instrumental (Урок 10), el genitivo no se liga a una preposición concreta, sino que EXPRESA relaciones: posesión («книга Анны» = el libro de Ana), ausencia («нет книги» = no hay libro), cantidad («много книг» = muchos libros) y procedencia («ключ от машины» = la llave del coche). Su declinación singular es la más regular: m/n añaden -а/-я (стол→стола, окно→окна, музей→музея, море→моря); f cambian -а→-ы, -я→-и, -ь→-и (книга→книги, неделя→недели, тетрадь→тетради). La única trampa ortográfica es la regla de las siete letras: tras к, г, х, ж, ш, щ, ч, ц se escribe -и y no -ы, así que «книга» hace «книги» (no «книгы») y «ручка» hace «ручки» (no «ручкы»).",
        en: "Lesson 12 introduces the second of the six Russian cases: the genitive (родительный падеж). Unlike the prepositional and accusative (seen in Lesson 8) and the instrumental (Lesson 10), the genitive is not tied to a specific preposition, but rather EXPRESSES relations: possession ('книга Анны' = Ana's book), absence ('нет книги' = there is no book), quantity ('много книг' = many books) and origin ('ключ от машины' = the car key). Its singular declension is the most regular: m/n add -а/-я (стол→стола, окно→окна, музей→музея, море→моря); f change -а→-ы, -я→-и, -ь→-и (книга→книги, неделя→недели, тетрадь→тетради). The only spelling trap is the seven-letter rule: after к, г, х, ж, ш, щ, ч, ц one writes -и and not -ы, so 'книга' makes 'книги' (not 'книгы') and 'ручка' makes 'ручки' (not 'ручкы').",
      },
      {
        es: "El segundo eje del урок es la construcción de posesión «У меня есть / нет», que se apoya enteramente en el genitivo. El poseedor va en genitivo tras «у»: los pronombres personales cambian (я→меня, ты→тебя, мы→нас, вы→вас; он→него, она→неё, они→них con la н- epentética tras preposición), y los nombres también (Виктор→Виктора, Анна→Анны, студент→студента). La pieza clave es el contraste entre el afirmativo y el negativo: con «есть» lo poseído va en NOMINATIVO («У меня есть брат»), pero con «нет» va en GENITIVO («У меня нет брата»). La misma palabra «брат» aparece como «брат» (nominativo) con «есть» y como «брата» (genitivo) con «нет». Esta asimetría refleja una lógica profunda: cuando algo existe, es el sujeto (nominativo); cuando no existe, desaparece como sujeto y se vuelve un complemento partitivo en genitivo. Por eso «У меня есть брат» y «У меня нет брата» no son simétricos en caso, y conviene aprenderlos como un par inseparable.",
        en: "The second axis of the lesson is the possession construction 'У меня есть / нет', which rests entirely on the genitive. The possessor goes in the genitive after 'у': personal pronouns change (я→меня, ты→тебя, мы→нас, вы→вас; он→него, она→неё, они→них with the epenthetic н- after a preposition), and nouns too (Виктор→Виктора, Анна→Анны, студент→студента). The key piece is the contrast between the affirmative and the negative: with 'есть' the possessed is in the NOMINATIVE ('У меня есть брат'), but with 'нет' it is in the GENITIVE ('У меня нет брата'). The same word 'брат' appears as 'брат' (nominative) with 'есть' and as 'брата' (genitive) with 'нет'. This asymmetry reflects a deep logic: when something exists, it is the subject (nominative); when it does not exist, it disappears as a subject and becomes a partitive complement in the genitive. That is why 'У меня есть брат' and 'У меня нет брата' are not symmetrical in case, and they are best learned as an inseparable pair.",
      },
      {
        es: "El tercer eje es la cantidad con numerales, que reutiliza el genitivo de dos maneras. Tras 2, 3 y 4 el sustantivo va en genitivo singular («два студента», «три окна», «четыре книги»); tras 5 y todos los mayores va en genitivo plural («пять студентов», «шесть книг», «семь окон»). Esta regla es EXACTAMENTE la misma que el alumno ya vio con la hora en el Урок 11 (1 час / 2 часа / 5 часов) y con los años en el Урок 8 (1 год / 2 года / 5 лет): una sola regla, tres aplicaciones. Los cuantificadores «сколько», «много» y «мало» rigen también genitivo plural para los contables («много книг», «мало друзей», «сколько студентов?») y genitivo singular para los incontables («много времени», «мало сахара»). La pregunta de edad «Сколько вам лет?» usa el genitivo plural supletivo «лет» de «год», que ya se conoció en el Урок 8. Dominar el genitivo (declinación + «У меня есть/нет» + cantidad + cuantificadores) cierra el círculo del A1 para expresar quién tiene qué, cuántos hay y de quién es cada cosa.",
        en: "The third axis is quantity with numerals, which reuses the genitive in two ways. After 2, 3 and 4 the noun goes in the genitive singular ('два студента', 'три окна', 'четыре книги'); after 5 and all larger numbers it goes in the genitive plural ('пять студентов', 'шесть книг', 'семь окон'). This rule is EXACTLY the same one the learner already saw with the clock in Lesson 11 (1 час / 2 часа / 5 часов) and with years in Lesson 8 (1 год / 2 года / 5 лет): a single rule, three applications. The quantifiers 'сколько', 'много' and 'мало' also govern the genitive plural for countables ('много книг', 'мало друзей', 'сколько студентов?') and the genitive singular for uncountables ('много времени', 'мало сахара'). The age question 'Сколько вам лет?' uses the suppletive genitive plural 'лет' of 'год', already met in Lesson 8. Mastering the genitive (declension + 'У меня есть/нет' + quantity + quantifiers) closes the A1 circle for expressing who has what, how many there are, and whose each thing is.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: qué caso pide el genitivo en cada construcción", en: "Algorithm: which case the genitive calls for in each construction" },
      intro: {
        es: "Cinco pasos para elegir la forma correcta: ¿qué relación expreso? (posesión / ausencia / cantidad / cuantificación) → declino al genitivo → elijo «есть» o «нет» → ajusto el caso del numeral → cierro con cuantificador si procede.",
        en: "Five steps to choose the right form: what relation do I express? (possession / absence / quantity / quantification) → decline to the genitive → pick 'есть' or 'нет' → adjust the numeral's case → close with a quantifier if needed.",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Qué relación quiero expresar?", en: "What relation do I want to express?" },
          guidance: { es: "Posesión afirmativa («tengo») → paso 2 con «есть». Ausencia («no tengo / no hay») → paso 2 con «нет». Cantidad con numeral («hay 2») → paso 4. Cuantificación («mucho/poco/cuántos») → paso 5.", en: "Affirmative possession ('I have') → step 2 with 'есть'. Absence ('I don't have / there isn't') → step 2 with 'нет'. Quantity with numeral ('there are 2') → step 4. Quantification ('much/few/how many') → step 5." },
          branches: [
            { id: "b1", label: { es: "Posesión / ausencia", en: "Possession / absence" }, leadsTo: { es: "→ paso 2 con «У + gen + есть/нет»", en: "→ step 2 with 'У + gen + есть/нет'" } },
            { id: "b2", label: { es: "Cantidad con numeral", en: "Quantity with numeral" }, leadsTo: { es: "→ paso 4 (1 nom.sg / 2-4 gen.sg / 5+ gen.pl)", en: "→ step 4 (1 nom.sg / 2-4 gen.sg / 5+ gen.pl)" } },
            { id: "b3", label: { es: "Cuantificador", en: "Quantifier" }, leadsTo: { es: "→ paso 5 (сколько/много/мало + gen)", en: "→ step 5 (сколько/много/мало + gen)" } },
          ],
          validation: { es: "✓ «de Ana» = genitivo puro (книга Анны); «no hay libro» = нет + genitivo.", en: "✓ 'of Ana' = pure genitive (книга Анны); 'there is no book' = нет + genitive." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿«есть» (afirmativo) o «нет» (negativo)?", en: "'есть' (affirmative) or 'нет' (negative)?" },
          guidance: { es: "«есть» → lo poseído en NOMINATIVO (брат, машина). «нет» → lo que falta en GENITIVO (брата, машины). «есть» y «нет» son mutuamente exclusivos; no existe «не есть».", en: "'есть' → the possessed in the NOMINATIVE (брат, машина). 'нет' → what is missing in the GENITIVE (брата, машины). 'есть' and 'нет' are mutually exclusive; 'не есть' does not exist." },
          branches: [
            { id: "b4", label: { es: "afirmativo «есть»", en: "affirmative 'есть'" }, leadsTo: { es: "→ lo poseído en NOM (У меня есть брат)", en: "→ possessed in NOM (У меня есть брат)" } },
            { id: "b5", label: { es: "negativo «нет»", en: "negative 'нет'" }, leadsTo: { es: "→ lo que falta en GEN (У меня нет брата)", en: "→ what is missing in GEN (У меня нет брата)" } },
          ],
          validation: { es: "✓ «У меня есть брат» (nom) ↔ «У меня нет брата» (gen). Misma palabra, distinto caso.", en: "✓ 'У меня есть брат' (nom) ↔ 'У меня нет брата' (gen). Same word, different case." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Qué genitivo usa el poseedor? (pronombre o nombre)", en: "What genitive does the possessor use? (pronoun or noun)" },
          guidance: { es: "Pronombres: я→меня, ты→тебя, мы→нас, вы→вас; он→него, она→неё, они→них (con н- tras «у»). Nombres: Виктор→Виктора (m), Анна→Анны (f -а→-ы, salvo sibilante→-и).", en: "Pronouns: я→меня, ты→тебя, мы→нас, вы→вас; он→него, она→неё, они→них (with н- after 'у'). Nouns: Виктор→Виктора (m), Анна→Анны (f -а→-ы, except sibilant→-и)." },
          validation: { es: "✓ Tras к/г/х/ж/ш/щ/ч/ц la f -а hace -и: книга→книги, ручка→ручки (no -ы).", en: "✓ After к/г/х/ж/ш/щ/ч/ц the f -а takes -и: книга→книги, ручка→ручки (not -ы)." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Qué numeral acompaña? (1 / 2-4 / 5+)", en: "Which numeral accompanies? (1 / 2-4 / 5+)" },
          guidance: { es: "1 → nominativo singular (один студент m, одна книга f, одно окно n). 2-4 → genitivo singular (два студента m/n, две книги f). 5+ → genitivo plural (пять студентов, семь окон). Misma regla que час/часа/часов.", en: "1 → nominative singular (один студент m, одна книга f, одно окно n). 2-4 → genitive singular (два студента m/n, две книги f). 5+ → genitive plural (пять студентов, семь окон). Same rule as час/часа/часов." },
          branches: [
            { id: "b6", label: { es: "1 → nom.sg", en: "1 → nom.sg" }, leadsTo: { es: "→ один/одна/одно + sustantivo nom.sg", en: "→ один/одна/одно + noun nom.sg" } },
            { id: "b7", label: { es: "2-4 → gen.sg", en: "2-4 → gen.sg" }, leadsTo: { es: "→ два (m/n) / две (f) + sustantivo gen.sg", en: "→ два (m/n) / две (f) + noun gen.sg" } },
            { id: "b8", label: { es: "5+ → gen.pl", en: "5+ → gen.pl" }, leadsTo: { es: "→ cinco+ + sustantivo gen.pl (студентов, книг, окон)", en: "→ five+ + noun gen.pl (студентов, книг, окон)" } },
          ],
          validation: { es: "✓ «два» (m/n) vs «две» (f): два студента, две книги. Gen.pl vocal fugaz: окно→окон, ручка→ручек.", en: "✓ 'два' (m/n) vs 'две' (f): два студента, две книги. Gen.pl fleeting vowel: окно→окон, ручка→ручек." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿Lleva cuantificador? (сколько / много / мало)", en: "Does it carry a quantifier? (сколько / много / мало)" },
          guidance: { es: "Contable → genitivo plural: много книг, мало друзей, сколько студентов?. Incontable → genitivo singular: много времени, мало сахара. Edad: Сколько вам лет? (год→лет).", en: "Countable → genitive plural: много книг, мало друзей, сколько студентов?. Uncountable → genitive singular: много времени, мало сахара. Age: Сколько вам лет? (год→лет)." },
          validation: { es: "✓ Los cuantificadores siempre rigen genitivo, nunca nominativo plural: «много студентов» (no «много студенты»).", en: "✓ Quantifiers always govern the genitive, never the nominative plural: 'много студентов' (not 'много студенты')." },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "prep", label: { es: "У + (poseedor en genitivo)", en: "У + (possessor in genitive)" } },
        { role: "verb", symbol: "+", label: { es: "есть / нет", en: "есть / нет" } },
        { role: "noun", symbol: "+", label: { es: "lo poseído: NOM (con есть) / GEN (con нет)", en: "possessed: NOM (with есть) / GEN (with нет)" } },
        { role: "num", symbol: "o", label: { es: "{numeral} + sustantivo (1 nom.sg / 2-4 gen.sg / 5+ gen.pl)", en: "{numeral} + noun (1 nom.sg / 2-4 gen.sg / 5+ gen.pl)" } },
      ],
      message: {
        es: "El genitivo es el caso pivote del Урок 12: el poseedor va siempre en genitivo tras «у»; lo poseído cambia de caso según «есть» (nominativo) o «нет» (genitivo); y los numerales reparten el sustantivo entre nominativo (1), genitivo singular (2-4) y genitivo plural (5+). Una declinación, tres construcciones.",
        en: "The genitive is the pivot case of Lesson 12: the possessor always goes in the genitive after 'у'; the possessed changes case by 'есть' (nominative) or 'нет' (genitive); and the numerals split the noun between nominative (1), genitive singular (2-4) and genitive plural (5+). One declension, three constructions.",
      },
      example: [
        { role: "prep", ru: "У", gloss: { es: "cerca de / a (preposición)", en: "by / at (preposition)" } },
        { role: "pron", ru: "меня", gloss: { es: "mí (я→меня, genitivo)", en: "me (я→меня, genitive)" } },
        { role: "adv", ru: "нет", gloss: { es: "no hay / no tengo", en: "there is not / I don't have" } },
        { role: "noun", ru: "брата", gloss: { es: "hermano (брат→брата, genitivo tras нет)", en: "brother (брат→брата, genitive after нет)" } },
      ],
      exampleGloss: { es: "No tengo hermano.", en: "I don't have a brother." },
    },
    buildChains: [
      {
        id: "bc-basic",
        title: { es: "Frase mínima: У + gen + есть + nom", en: "Minimal sentence: У + gen + есть + nom" },
        level: "basic",
        steps: [
          { ru: "У", es: "Cerca de / a (preposición fija)", en: "By / at (fixed preposition)" },
          { ru: "меня", es: "mí — я→меня (genitivo)", en: "me — я→меня (genitive)" },
          { ru: "есть", es: "hay (forma fija de «быть»)", en: "there is (fixed form of 'быть')" },
          { ru: "брат", es: "hermano — nominativo tras «есть»", en: "brother — nominative after 'есть'" },
          { ru: "У меня есть брат.", es: "Tengo un hermano.", en: "I have a brother." },
        ],
        coloredExample: [
          { role: "prep", ru: "У", gloss: { es: "a (prep.)", en: "by (prep.)" } },
          { role: "pron", ru: "меня", gloss: { es: "mí (gen.)", en: "me (gen.)" } },
          { role: "verb", ru: "есть", gloss: { es: "hay", en: "there is" } },
          { role: "noun", ru: "брат", gloss: { es: "hermano (nom.)", en: "brother (nom.)" } },
        ],
        coloredExampleGloss: { es: "Tengo un hermano.", en: "I have a brother." },
      },
      {
        id: "bc-medium",
        title: { es: "Negación: У + gen + нет + gen (contraste con «есть»)", en: "Negation: У + gen + нет + gen (contrast with 'есть')" },
        level: "medium",
        steps: [
          { ru: "У Виктора", es: "Víctor — Виктор→Виктора (m, gen.)", en: "Viktor — Виктор→Виктора (m, gen.)" },
          { ru: "нет", es: "no hay / no tiene (negación de «есть»)", en: "there is not / doesn't have (negation of 'есть')" },
          { ru: "сестры", es: "hermana — сестра→сестры (f -а→-ы, gen.)", en: "sister — сестра→сестры (f -а→-ы, gen.)" },
          { ru: "У Виктора нет сестры.", es: "Víctor no tiene hermana.", en: "Viktor doesn't have a sister." },
        ],
        coloredExample: [
          { role: "prep", ru: "У", gloss: { es: "a (prep.)", en: "by (prep.)" } },
          { role: "noun", ru: "Виктора", gloss: { es: "Víctor (gen.)", en: "Viktor (gen.)" } },
          { role: "adv", ru: "нет", gloss: { es: "no hay", en: "there is not" } },
          { role: "noun", ru: "сестры", gloss: { es: "hermana (gen.)", en: "sister (gen.)" } },
        ],
        coloredExampleGloss: { es: "Víctor no tiene hermana.", en: "Viktor doesn't have a sister." },
      },
      {
        id: "bc-adv1",
        title: { es: "Producción: cantidad 5+ (gen.pl) + lugar", en: "Production: quantity 5+ (gen.pl) + place" },
        level: "advanced",
        steps: [
          { ru: "В классе", es: "En la clase — в + preposicional (Урок 8)", en: "In the class — в + prepositional (Lesson 8)" },
          { ru: "пять", es: "cinco (numeral 5+)", en: "five (numeral 5+)" },
          { ru: "студентов", es: "estudiantes — студент→студентов (gen.pl, -ов)", en: "students — студент→студентов (gen.pl, -ов)" },
          { ru: "В классе пять студентов.", es: "En la clase hay cinco estudiantes.", en: "There are five students in the class." },
        ],
        coloredExample: [
          { role: "prep", ru: "В", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
          { role: "noun", ru: "классе", gloss: { es: "clase (prep.)", en: "classroom (prep.)" } },
          { role: "num", ru: "пять", gloss: { es: "cinco", en: "five" } },
          { role: "noun", ru: "студентов", gloss: { es: "estudiantes (gen.pl)", en: "students (gen.pl)" } },
        ],
        coloredExampleGloss: { es: "En la clase hay cinco estudiantes.", en: "There are five students in the class." },
      },
      {
        id: "bc-adv2",
        title: { es: "Producción: cuantificador + gen.pl (contable) / gen.sg (incontable)", en: "Production: quantifier + gen.pl (countable) / gen.sg (uncountable)" },
        level: "advanced",
        steps: [
          { ru: "Сколько", es: "¿Cuántos? (cuantificador)", en: "How many? (quantifier)" },
          { ru: "вам", es: "a usted (вы→вам, dativo — Урок 13)", en: "to you (вы→вам, dative — Lesson 13)" },
          { ru: "лет", es: "años — год→лет (gen.pl supletivo, Урок 8)", en: "years — год→лет (suppletive gen.pl, Lesson 8)" },
          { ru: "— Мне 20 лет.", es: "— Tengo 20 años. (Мне dativo + 20 + лет gen.pl)", en: "— I'm 20 years old. (Мне dative + 20 + лет gen.pl)" },
          { ru: "Сколько вам лет? — Мне 20 лет.", es: "¿Cuántos años tiene? — Tengo 20.", en: "How old are you? — I'm 20." },
        ],
        coloredExample: [
          { role: "num", ru: "Сколько", gloss: { es: "¿cuántos?", en: "how many?" } },
          { role: "noun", ru: "лет", gloss: { es: "años (год→лет, gen.pl)", en: "years (год→лет, gen.pl)" } },
        ],
        coloredExampleGloss: { es: "¿Cuántos años tienes?", en: "How old are you?" },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      {
        id: "l12-ex-declension",
        title: { es: "Родительный падеж: declinación + regla de sibilantes", en: "Genitive case: declension + sibilant rule" },
        desc: { es: "Declina sustantivos al genitivo singular; aplica la regla к/г/х/ж/ш/щ/ч/ц → -и (no -ы).", en: "Decline nouns to the genitive singular; apply the rule к/г/х/ж/ш/щ/ч/ц → -и (not -ы)." },
        items: [
          {
            kind: "choice",
            id: "l12-d1",
            context: { es: "Genitivo de «книга» (f -а, con -к-)", en: "Genitive of 'книга' (f -а, with -к-)" },
            sentenceRu: "Это страница ___.",
            sentence: { es: "Es la página del libro.", en: "It's the book's page." },
            options: ["книги", "книгы", "книгу", "книге"],
            answer: "книги",
            explanation: { es: "femenino -а tras -к- → -и (regla 7 letras): книги.", en: "feminine -а after -к- → -и (7-letter rule): книги." },
          },
          {
            kind: "fill",
            id: "l12-d2",
            ruTemplate: "У меня нет ___ (ручка).",
            answer: "ручки",
            hint: { es: "femenino -а tras -ч- (sibilante) → -и: ручки.", en: "feminine -а after -ч- (sibilant) → -и: ручки." },
            options: ["ручки", "ручкы", "ручку", "ручке"],
          },
          {
            kind: "error",
            id: "l12-d3",
            sentenceRu: "Это страница книгы.",
            errorWord: "книгы",
            fixWord: "книги",
            explanation: { es: "Tras -к- (velar) la femenino -а hace -и, no -ы: книги (regla de las 7 letras).", en: "After -к- (velar) the feminine -а takes -и, not -ы: книги (seven-letter rule)." },
          },
          {
            kind: "translate",
            id: "l12-d4",
            es: "Es el diccionario del estudiante. (словарь, студент)",
            answer: "Это словарь студента.",
            accept: ["Это словарь студента", "Словарь студента", "Это словарь студента."],
            hint: { es: "«de» = genitivo: студент→студента (masculino cons. + -а).", en: "'of' = genitive: студент→студента (masculine cons. + -а)." },
          },
          {
            kind: "match",
            id: "l12-d5",
            adjRu: "тетрадь",
            nounRu: "тетради",
            gender: "f",
            gloss: { es: "cuaderno (f -ь) → genitivo тетради", en: "notebook (f -ь) → genitive тетради" },
          },
          {
            kind: "qa",
            id: "l12-d6",
            qRu: "Чей это словарь?",
            aRu: "Это словарь студента.",
            qGloss: { es: "¿De quién es este diccionario?", en: "Whose dictionary is this?" },
            aGloss: { es: "Es el diccionario del estudiante.", en: "It's the student's dictionary." },
          },
        ],
      },
      {
        id: "l12-ex-have",
        title: { es: "«У меня есть»: posesión afirmativa", en: "'У меня есть': affirmative possession" },
        desc: { es: "Construye У + genitivo + есть + nominativo; usa los pronombres genitivos (меня, него, неё).", en: "Build У + genitive + есть + nominative; use the genitive pronouns (меня, него, неё)." },
        items: [
          {
            kind: "choice",
            id: "l12-h1",
            context: { es: "«Tengo un hermano»", en: "'I have a brother'" },
            sentenceRu: "У ___ есть брат.",
            sentence: { es: "Tengo un hermano.", en: "I have a brother." },
            options: ["меня", "я", "мне", "мной"],
            answer: "меня",
            explanation: { es: "я→меня (genitivo): У меня есть брат.", en: "я→меня (genitive): У меня есть брат." },
          },
          {
            kind: "fill",
            id: "l12-h2",
            ruTemplate: "У ___ есть машина. (он)",
            answer: "него",
            hint: { es: "он→него (con н- tras «У»): У него есть.", en: "он→него (with н- after 'У'): У него есть." },
            options: ["него", "он", "нему", "им"],
          },
          {
            kind: "error",
            id: "l12-h3",
            sentenceRu: "У он есть машина.",
            errorWord: "он",
            fixWord: "него",
            explanation: { es: "Tras preposición, «он» recibe н-: него. «У него есть», no «У он».", en: "After a preposition, 'он' gets н-: него. 'У него есть', not 'У он'." },
          },
          {
            kind: "translate",
            id: "l12-h4",
            es: "Víctor tiene un coche.",
            answer: "У Виктора есть машина.",
            accept: ["У Виктора есть машина", "У Виктора есть машина."],
            hint: { es: "Виктор→Виктора (genitivo); машина (nominativo tras «есть»).", en: "Виктор→Виктора (genitive); машина (nominative after 'есть')." },
          },
          {
            kind: "match",
            id: "l12-h5",
            adjRu: "она",
            nounRu: "неё",
            gender: "f",
            gloss: { es: "ella → genitivo неё (con н- tras У)", en: "she → genitive неё (with н- after У)" },
          },
          {
            kind: "qa",
            id: "l12-h6",
            qRu: "У тебя есть словарь?",
            aRu: "Да, у меня есть словарь.",
            qGloss: { es: "¿Tienes un diccionario?", en: "Do you have a dictionary?" },
            aGloss: { es: "Sí, tengo un diccionario.", en: "Yes, I have a dictionary." },
          },
        ],
      },
      {
        id: "l12-ex-not",
        title: { es: "«У меня нет»: posesión negativa (genitivo tras «нет»)", en: "'У меня нет': negative possession (genitive after 'нет')" },
        desc: { es: "Construye У + gen + нет + gen; lo que falta va en GENITIVO (no nominativo).", en: "Build У + gen + нет + gen; what is missing goes in the GENITIVE (not nominative)." },
        items: [
          {
            kind: "choice",
            id: "l12-n1",
            context: { es: "«No tengo hermano»", en: "'I don't have a brother'" },
            sentenceRu: "У меня нет ___.",
            sentence: { es: "No tengo hermano.", en: "I don't have a brother." },
            options: ["брата", "брат", "брату", "братом"],
            answer: "брата",
            explanation: { es: "Tras «нет» → genitivo: брат→брата.", en: "After 'нет' → genitive: брат→брата." },
          },
          {
            kind: "fill",
            id: "l12-n2",
            ruTemplate: "У Виктора нет ___ (сестра).",
            answer: "сестры",
            hint: { es: "сестра (femenino -а) → genitivo сестры: нет сестры.", en: "сестра (feminine -а) → genitive сестры: нет сестры." },
            options: ["сестры", "сестра", "сестру", "сестре"],
          },
          {
            kind: "error",
            id: "l12-n3",
            sentenceRu: "У меня нет брат.",
            errorWord: "брат",
            fixWord: "брата",
            explanation: { es: "Tras «нет» va genitivo: брата (no nominativo «брат», que iría con «есть»).", en: "After 'нет' goes the genitive: брата (not nominative 'брат', which goes with 'есть')." },
          },
          {
            kind: "translate",
            id: "l12-n4",
            es: "Ana no tiene coche.",
            answer: "У Анны нет машины.",
            accept: ["У Анны нет машины", "У Анны нет машины."],
            hint: { es: "Анна→Анны (genitivo); машина→машины (genitivo tras «нет»).", en: "Анна→Анны (genitive); машина→машины (genitive after 'нет')." },
          },
          {
            kind: "match",
            id: "l12-n5",
            adjRu: "время",
            nounRu: "времени",
            gender: "n",
            gloss: { es: "tiempo (n -мя) → gen. времени (irregular)", en: "time (n -мя) → gen. времени (irregular)" },
          },
          {
            kind: "qa",
            id: "l12-n6",
            qRu: "У Анны есть собака?",
            aRu: "Нет, у Анны нет собаки.",
            qGloss: { es: "¿Ana tiene perro?", en: "Does Anna have a dog?" },
            aGloss: { es: "No, Ana no tiene perro.", en: "No, Anna doesn't have a dog." },
          },
        ],
      },
      {
        id: "l12-ex-quantity",
        title: { es: "Cantidad: 1 nom.sg / 2-4 gen.sg / 5+ gen.pl", en: "Quantity: 1 nom.sg / 2-4 gen.sg / 5+ gen.pl" },
        desc: { es: "Elige la forma del sustantivo según el numeral (1/2-4/5+); cuida «два» (m/n) vs «две» (f) y el gen.pl con vocal fugaz.", en: "Pick the noun's form by the numeral (1/2-4/5+); mind 'два' (m/n) vs 'две' (f) and the gen.pl with a fleeting vowel." },
        items: [
          {
            kind: "choice",
            id: "l12-qn1",
            context: { es: "«dos ventanas» (окно)", en: "'two windows' (окно)" },
            sentenceRu: "В комнате два ___.",
            sentence: { es: "En la habitación hay dos ventanas.", en: "There are two windows in the room." },
            options: ["окна", "окно", "окон", "окны"],
            answer: "окна",
            explanation: { es: "Tras 2-4 → genitivo singular: окно→окна.", en: "After 2-4 → genitive singular: окно→окна." },
          },
          {
            kind: "fill",
            id: "l12-qn2",
            ruTemplate: "В классе пять ___ (студент).",
            answer: "студентов",
            hint: { es: "Tras 5+ → genitivo plural: студент→студентов (-ов).", en: "After 5+ → genitive plural: студент→студентов (-ов)." },
            options: ["студентов", "студент", "студента", "студенты"],
          },
          {
            kind: "error",
            id: "l12-qn3",
            sentenceRu: "В комнате пять окно.",
            errorWord: "окно",
            fixWord: "окон",
            explanation: { es: "Tras 5+ → genitivo plural: окно→окон (vocal fugaz -о-). «окно» es nominativo singular (con 1).", en: "After 5+ → genitive plural: окно→окон (fleeting vowel -о-). 'окно' is nominative singular (with 1)." },
          },
          {
            kind: "translate",
            id: "l12-qn4",
            es: "Tengo tres libros. (книга)",
            answer: "У меня три книги.",
            accept: ["У меня три книги", "Три книги", "У меня три книги."],
            hint: { es: "Tras 3 → genitivo singular: книга→книги.", en: "After 3 → genitive singular: книга→книги." },
          },
          {
            kind: "match",
            id: "l12-qn5",
            adjRu: "две",
            nounRu: "книги",
            gender: "f",
            gloss: { es: "dos (f) → libros (gen.sg)", en: "two (f) → books (gen.sg)" },
          },
          {
            kind: "qa",
            id: "l12-qn6",
            qRu: "Сколько окон в комнате?",
            aRu: "В комнате два окна.",
            qGloss: { es: "¿Cuántas ventanas hay en la habitación?", en: "How many windows are in the room?" },
            aGloss: { es: "En la habitación hay dos ventanas.", en: "There are two windows in the room." },
          },
        ],
      },
      {
        id: "l12-ex-howmuch",
        title: { es: "«Сколько?», «много», «мало» + genitivo", en: "'Сколько?', 'много', 'мало' + genitive" },
        desc: { es: "Combina cuantificadores con gen.pl (contable) o gen.sg (incontable); incluye «Сколько вам лет?».", en: "Combine quantifiers with gen.pl (countable) or gen.sg (uncountable); include 'Сколько вам лет?'." },
        items: [
          {
            kind: "choice",
            id: "l12-m1",
            context: { es: "«muchos libros»", en: "'many books'" },
            sentenceRu: "У меня много ___.",
            sentence: { es: "Tengo muchos libros.", en: "I have many books." },
            options: ["книг", "книги", "книга", "книгу"],
            answer: "книг",
            explanation: { es: "много + genitivo plural: книга→книг.", en: "много + genitive plural: книга→книг." },
          },
          {
            kind: "fill",
            id: "l12-m2",
            ruTemplate: "У него мало ___ (время).",
            answer: "времени",
            hint: { es: "время incontable → genitivo singular времени.", en: "время uncountable → genitive singular времени." },
            options: ["времени", "времена", "время", "времён"],
          },
          {
            kind: "error",
            id: "l12-m3",
            sentenceRu: "У меня много книги.",
            errorWord: "книги",
            fixWord: "книг",
            explanation: { es: "много rige genitivo plural: книг (no genitivo singular «книги», que iría tras 2-4).", en: "много governs genitive plural: книг (not genitive singular 'книги', which goes after 2-4)." },
          },
          {
            kind: "translate",
            id: "l12-m4",
            es: "¿Cuántos años tienes? — Tengo 20 años.",
            answer: "Сколько вам лет? — Мне 20 лет.",
            accept: ["Сколько вам лет? — Мне 20 лет", "Сколько вам лет? Мне 20 лет", "Сколько тебе лет? — Мне 20 лет"],
            hint: { es: "Сколько + лет (год→лет genitivo plural supletivo, Урок 8); Мне (dativo) + 20 + лет.", en: "Сколько + лет (год→лет suppletive genitive plural, Lesson 8); Мне (dative) + 20 + лет." },
          },
          {
            kind: "match",
            id: "l12-m5",
            adjRu: "мало",
            nounRu: "друзей",
            gender: "m",
            gloss: { es: "poco → amigos (друг→друзей, gen.pl irregular)", en: "few → friends (друг→друзей, gen.pl irregular)" },
          },
          {
            kind: "qa",
            id: "l12-m6",
            qRu: "Сколько студентов в классе?",
            aRu: "В классе пять студентов.",
            qGloss: { es: "¿Cuántos estudiantes hay en la clase?", en: "How many students are in the class?" },
            aGloss: { es: "En la clase hay cinco estudiantes.", en: "There are five students in the class." },
          },
        ],
      },
      {
        id: "l12-ex-prod",
        title: { es: "Producción: У меня есть/нет + numeral + cuantificador", en: "Production: У меня есть/нет + numeral + quantifier" },
        desc: { es: "Cadenas multi-pieza que integran posesión, cantidad y cuantificación con el genitivo.", en: "Multi-piece chains integrating possession, quantity and quantification with the genitive." },
        items: [
          {
            kind: "translate",
            id: "l12-x1",
            es: "Víctor tiene dos coches y no tiene hermana.",
            answer: "У Виктора есть две машины и нет сестры.",
            accept: ["У Виктора есть две машины и нет сестры", "У Виктора есть две машины, и нет сестры", "У Виктора есть две машины и нет сестры."],
            hint: { es: "есть + nom (две машины, femenino→две); нет + gen (сестры).", en: "есть + nom (две машины, feminine→две); нет + gen (сестры)." },
          },
          {
            kind: "translate",
            id: "l12-x2",
            es: "En la clase hay cinco estudiantes y muchas ventanas.",
            answer: "В классе пять студентов и много окон.",
            accept: ["В классе пять студентов и много окон", "В классе пять студентов и много окон."],
            hint: { es: "пять + genitivo plural (студентов); много + genitivo plural (окон, vocal fugaz).", en: "пять + genitive plural (студентов); много + genitive plural (окон, fleeting vowel)." },
          },
          {
            kind: "order",
            id: "l12-x3",
            words: ["У", "Анны", "нет", "машины", "и", "нет", "времени"],
            sentence: { es: "Ana no tiene coche y no tiene tiempo.", en: "Anna doesn't have a car and doesn't have time." },
          },
          {
            kind: "error",
            id: "l12-x4",
            sentenceRu: "У меня есть три книга.",
            errorWord: "книга",
            fixWord: "книги",
            explanation: { es: "Tras 3 (2-4) → genitivo singular: книга→книги. «книга» (nom) iría con 1 o tras «есть» sin numeral.", en: "After 3 (2-4) → genitive singular: книга→книги. 'книга' (nom) would go with 1 or after 'есть' without a numeral." },
          },
          {
            kind: "translate",
            id: "l12-x5",
            es: "¿De quién es este diccionario? — Es el diccionario del estudiante.",
            answer: "Чей это словарь? — Это словарь студента.",
            accept: ["Чей это словарь? — Это словарь студента", "Чей это словарь? Это словарь студента", "Чей это словарь? — Это словарь студента."],
            hint: { es: "«de» = genitivo: студент→студента. Чей? = ¿de quién? (Урок 5).", en: "'of' = genitive: студент→студента. Чей? = whose? (Lesson 5)." },
          },
          {
            kind: "qa",
            id: "l12-x6",
            qRu: "Что есть у Виктора?",
            aRu: "У Виктора есть две машины и собака.",
            qGloss: { es: "¿Qué tiene Víctor?", en: "What does Viktor have?" },
            aGloss: { es: "Víctor tiene dos coches y un perro.", en: "Viktor has two cars and a dog." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК ----------
  lessonTest: {
    title: { es: "Test — Урок 12: el caso genitivo (posesión, ausencia, cantidad)", en: "Test — Lesson 12: the genitive case (possession, absence, quantity)" },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "35 free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-12): formas aisladas ---
      { id: "l12-q1", difficulty: "easy", category: "gen", prompt: { es: "Genitivo de «стол» (m cons.).", en: "Genitive of 'стол' (m cons.)." }, answer: "стола" },
      { id: "l12-q2", difficulty: "easy", category: "gen", prompt: { es: "Genitivo de «книга» (f -а, con -к-).", en: "Genitive of 'книга' (f -а, with -к-)." }, answer: "книги", trap: { es: "Tras -к- (velar) → -и, no -ы: книги (no «книгы»).", en: "After -к- (velar) → -и, not -ы: книги (not 'книгы')." } },
      { id: "l12-q3", difficulty: "easy", category: "gen", prompt: { es: "Genitivo de «ручка» (f -а, con -ч-).", en: "Genitive of 'ручка' (f -а, with -ч-)." }, answer: "ручки", trap: { es: "Tras -ч- (sibilante) → -и: ручки (no «ручкы»).", en: "After -ч- (sibilant) → -и: ручки (not 'ручкы')." } },
      { id: "l12-q4", difficulty: "easy", category: "gen", prompt: { es: "Genitivo de «окно» (n -о).", en: "Genitive of 'окно' (n -о)." }, answer: "окна" },
      { id: "l12-q5", difficulty: "easy", category: "gen", prompt: { es: "Genitivo de «тетрадь» (f -ь).", en: "Genitive of 'тетрадь' (f -ь)." }, answer: "тетради", trap: { es: "femenino -ь → -и: тетради (no «тетрадя»).", en: "feminine -ь → -и: тетради (not 'тетрадя')." } },
      { id: "l12-q6", difficulty: "easy", category: "poss", prompt: { es: "Genitivo de «я» (tras «У»).", en: "Genitive of 'я' (after 'У')." }, answer: "меня", trap: { es: "я→меня: У меня есть. (No «У я».)", en: "я→меня: У меня есть. (Not 'У я'.)" } },
      { id: "l12-q7", difficulty: "easy", category: "poss", prompt: { es: "Genitivo de «он» (tras «У», con н-).", en: "Genitive of 'он' (after 'У', with н-)." }, answer: "него", trap: { es: "он→него (н- epentética tras preposición): У него.", en: "он→него (epenthetic н- after preposition): У него." } },
      { id: "l12-q8", difficulty: "easy", category: "poss", prompt: { es: "Genitivo de «она» (tras «У», con н-).", en: "Genitive of 'она' (after 'У', with н-)." }, answer: "неё", trap: { es: "она→неё (н- tras preposición): У неё.", en: "она→неё (н- after preposition): У неё." } },
      { id: "l12-q9", difficulty: "easy", category: "quant", prompt: { es: "«dos ventanas» (окно, tras 2-4).", en: "'two windows' (окно, after 2-4)." }, answer: "окна", trap: { es: "Tras 2-4 → genitivo singular: окно→окна.", en: "After 2-4 → genitive singular: окно→окна." } },
      { id: "l12-q10", difficulty: "easy", category: "quant", prompt: { es: "«cinco estudiantes» (студент, tras 5+).", en: "'five students' (студент, after 5+)." }, answer: "студентов", trap: { es: "Tras 5+ → genitivo plural: студент→студентов (-ов).", en: "After 5+ → genitive plural: студент→студентов (-ов)." } },
      { id: "l12-q11", difficulty: "easy", category: "quant", prompt: { es: "«tres libros» (книга, tras 2-4).", en: "'three books' (книга, after 2-4)." }, answer: "книги", trap: { es: "Tras 3 → genitivo singular: книга→книги.", en: "After 3 → genitive singular: книга→книги." } },
      { id: "l12-q12", difficulty: "easy", category: "quant", prompt: { es: "«siete ventanas» (окно, tras 5+, gen.pl con vocal fugaz).", en: "'seven windows' (окно, after 5+, gen.pl with fleeting vowel)." }, answer: "окон", trap: { es: "Tras 5+ → genitivo plural: окно→окон (vocal fugaz -о-).", en: "After 5+ → genitive plural: окно→окон (fleeting vowel -о-)." } },
      // --- MEDIO (13-26): completar / traducir corto ---
      { id: "l12-q13", difficulty: "medium", category: "gen", prompt: { es: "Completa: «Это книга ___» (Анна).", en: "Fill in: 'Это книга ___' (Анна)." }, answer: "Анны", trap: { es: "Анна (femenino -а) → genitivo Анны: «el libro de Ana».", en: "Анна (feminine -а) → genitive Анны: 'Ana's book'." } },
      { id: "l12-q14", difficulty: "medium", category: "gen", prompt: { es: "Completa: «Это словарь ___» (студент).", en: "Fill in: 'Это словарь ___' (студент)." }, answer: "студента", trap: { es: "студент (masculino cons.) → genitivo студента: «del estudiante».", en: "студент (masculine cons.) → genitive студента: 'of the student'." } },
      { id: "l12-q15", difficulty: "medium", category: "gen", prompt: { es: "Completa: «У меня нет ___» (словарь, m -ь).", en: "Fill in: 'У меня нет ___' (словарь, m -ь)." }, answer: "словаря", trap: { es: "словарь (masculino -ь) → genitivo словаря.", en: "словарь (masculine -ь) → genitive словаря." } },
      { id: "l12-q16", difficulty: "medium", category: "gen", prompt: { es: "Completa: «У меня нет ___» (время, n -мя, irregular).", en: "Fill in: 'У меня нет ___' (время, n -мя, irregular)." }, answer: "времени", trap: { es: "время (neutro -мя) → genitivo времени (irregular, no «время»).", en: "время (neuter -мя) → genitive времени (irregular, not 'время')." } },
      { id: "l12-q17", difficulty: "medium", category: "poss", prompt: { es: "Completa: «У ___ есть брат» (я).", en: "Fill in: 'У ___ есть брат' (я)." }, answer: "меня", trap: { es: "я→меня (genitivo): У меня есть брат.", en: "я→меня (genitive): У меня есть брат." } },
      { id: "l12-q18", difficulty: "medium", category: "poss", prompt: { es: "Completa: «У ___ есть машина» (он).", en: "Fill in: 'У ___ есть машина' (он)." }, answer: "него", trap: { es: "он→него (н- tras «У»): У него есть.", en: "он→него (н- after 'У'): У него есть." } },
      { id: "l12-q19", difficulty: "medium", category: "poss", prompt: { es: "Completa: «У ___ есть собака» (Анна).", en: "Fill in: 'У ___ есть собака' (Анна)." }, answer: "Анны", trap: { es: "Анна→Анны (genitivo): У Анны есть.", en: "Анна→Анны (genitive): У Анны есть." } },
      { id: "l12-q20", difficulty: "medium", category: "poss", prompt: { es: "Completa: «У меня нет ___» (брат).", en: "Fill in: 'У меня нет ___' (брат)." }, answer: "брата", trap: { es: "Tras «нет» → genitivo: брат→брата.", en: "After 'нет' → genitive: брат→брата." } },
      { id: "l12-q21", difficulty: "medium", category: "poss", prompt: { es: "Completa: «У Виктора нет ___» (сестра).", en: "Fill in: 'У Виктора нет ___' (сестра)." }, answer: "сестры", trap: { es: "сестра (femenino -а) → genitivo сестры: нет сестры.", en: "сестра (feminine -а) → genitive сестры: нет сестры." } },
      { id: "l12-q22", difficulty: "medium", category: "poss", prompt: { es: "Completa: «У Анны нет ___» (машина).", en: "Fill in: 'У Анны нет ___' (машина)." }, answer: "машины", trap: { es: "машина (femenino -а) → genitivo машины: нет машины.", en: "машина (feminine -а) → genitive машины: нет машины." } },
      { id: "l12-q23", difficulty: "medium", category: "quant", prompt: { es: "Completa: «В классе пять ___» (студент).", en: "Fill in: 'В классе пять ___' (студент)." }, answer: "студентов", trap: { es: "Tras 5+ → genitivo plural: студент→студентов.", en: "After 5+ → genitive plural: студент→студентов." } },
      { id: "l12-q24", difficulty: "medium", category: "quant", prompt: { es: "Completa: «У меня много ___» (книга).", en: "Fill in: 'У меня много ___' (книга)." }, answer: "книг", trap: { es: "много + genitivo plural: книга→книг (no «книги»).", en: "много + genitive plural: книга→книг (not 'книги')." } },
      { id: "l12-q25", difficulty: "medium", category: "quant", prompt: { es: "Completa: «У него мало ___» (время, incontable).", en: "Fill in: 'У него мало ___' (время, uncountable)." }, answer: "времени", trap: { es: "время incontable → genitivo singular времени (no genitivo plural).", en: "время uncountable → genitive singular времени (not genitive plural)." } },
      { id: "l12-q26", difficulty: "medium", category: "quant", prompt: { es: "Completa: «Сколько вам ___?» (edad, год→gen.pl).", en: "Fill in: 'Сколько вам ___?' (age, год→gen.pl)." }, answer: "лет", trap: { es: "год→лет (genitivo plural supletivo, Урок 8): Сколько вам лет?", en: "год→лет (suppletive genitive plural, Lesson 8): Сколько вам лет?" } },
      // --- DIFÍCIL (27-35): frases multi-pieza ---
      { id: "l12-q27", difficulty: "hard", category: "poss", prompt: { es: "Traduce: «Tengo un hermano.»", en: "Translate: 'I have a brother.'" }, answer: "У меня есть брат.", accept: ["У меня есть брат", "У меня есть брат."], trap: { es: "У + меня (genitivo) + есть + брат (nominativo). No «Я имею брат».", en: "У + меня (genitive) + есть + брат (nominative). Not 'Я имею брат'." } },
      { id: "l12-q28", difficulty: "hard", category: "poss", prompt: { es: "Traduce: «Víctor no tiene hermana.»", en: "Translate: 'Viktor doesn't have a sister.'" }, answer: "У Виктора нет сестры.", accept: ["У Виктора нет сестры", "У Виктора нет сестры."], trap: { es: "Виктор→Виктора (genitivo); нет + сестры (genitivo, femenino -а→-ы).", en: "Виктор→Виктора (genitive); нет + сестры (genitive, feminine -а→-ы)." } },
      { id: "l12-q29", difficulty: "hard", category: "poss", prompt: { es: "Traduce: «Ana tiene un perro, pero él no tiene tiempo.»", en: "Translate: 'Anna has a dog, but he doesn't have time.'" }, answer: "У Анны есть собака, а у него нет времени.", accept: ["У Анны есть собака, а у него нет времени", "У Анны есть собака, но у него нет времени", "У Анны есть собака, а у него нет времени."], trap: { es: "Анна→Анны; он→него (н-); время→времени (genitivo irregular).", en: "Анна→Анны; он→него (н-); время→времени (genitive irregular)." } },
      { id: "l12-q30", difficulty: "hard", category: "quant", prompt: { es: "Traduce: «En la habitación hay dos ventanas y cinco mesas.»", en: "Translate: 'There are two windows and five tables in the room.'" }, answer: "В комнате два окна и пять столов.", accept: ["В комнате два окна и пять столов", "В комнате два окна и пять столов."], trap: { es: "2 → genitivo singular окна; 5 → genitivo plural столов (стол→столов).", en: "2 → genitive singular окна; 5 → genitive plural столов (стол→столов)." } },
      { id: "l12-q31", difficulty: "hard", category: "quant", prompt: { es: "Traduce: «Tengo tres libros y muchos amigos.»", en: "Translate: 'I have three books and many friends.'" }, answer: "У меня три книги и много друзей.", accept: ["У меня три книги и много друзей", "У меня три книги и много друзей."], trap: { es: "3 → genitivo singular книги; много + genitivo plural друзей (друг→друзей, irregular).", en: "3 → genitive singular книги; много + genitive plural друзей (друг→друзей, irregular)." } },
      { id: "l12-q32", difficulty: "hard", category: "gen", prompt: { es: "Traduce: «Es el diccionario del estudiante.» (posesión con «de»)", en: "Translate: 'It's the student's dictionary.' (possession with 'of')" }, answer: "Это словарь студента.", accept: ["Это словарь студента", "Словарь студента", "Это словарь студента."], trap: { es: "«de» = genitivo puro: студент→студента. Sin preposición «от».", en: "'of' = pure genitive: студент→студента. No preposition 'от'." } },
      { id: "l12-q33", difficulty: "hard", category: "quant", prompt: { es: "Traduce: «¿Cuántos años tienes? — Tengo 20 años.»", en: "Translate: 'How old are you? — I'm 20 years old.'" }, answer: "Сколько вам лет? — Мне 20 лет.", accept: ["Сколько вам лет? — Мне 20 лет", "Сколько тебе лет? — Мне 20 лет", "Сколько вам лет? Мне 20 лет", "Сколько вам лет? — Мне 20 лет."], trap: { es: "Сколько + лет (год→лет genitivo plural supletivo); Мне (dativo, Урок 13) + 20 + лет.", en: "Сколько + лет (год→лет suppletive genitive plural); Мне (dative, Lesson 13) + 20 + лет." } },
      { id: "l12-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "У Виктора есть две машины и нет сестры.", accept: ["У Виктора есть две машины и нет сестры", "У Виктора есть две машины и нет сестры."], words: ["У", "Виктора", "есть", "две", "машины", "и", "нет", "сестры"], trap: { es: "У + Виктора (genitivo) + есть + две машины (femenino→две, nominativo); нет + сестры (genitivo).", en: "У + Виктора (genitive) + есть + две машины (feminine→две, nominative); нет + сестры (genitive)." } },
      { id: "l12-q35", difficulty: "hard", category: "poss", prompt: { es: "Traduce: «Aquí no hay libro, pero hay muchos cuadernos y dos ventanas.»", en: "Translate: 'There is no book here, but there are many notebooks and two windows.'" }, answer: "Здесь нет книги, но есть много тетрадей и два окна.", accept: ["Здесь нет книги, но есть много тетрадей и два окна", "Здесь нет книги, но есть много тетрадей и два окна."], trap: { es: "нет + книги (genitivo); много + тетрадей (genitivo plural, тетрадь→тетрадей); два + окна (genitivo singular).", en: "нет + книги (genitive); много + тетрадей (genitive plural, тетрадь→тетрадей); два + окна (genitive singular)." } },
    ],
  },
};
