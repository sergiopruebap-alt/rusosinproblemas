import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 3 — «Это мой друг. А это его семья.»
//  PDF: «Дорога в Россию 1», Урок 3 (pág. ~15).
//  Речевые образцы (verbatim del índice del libro):
//    «Это мой друг. А это его семья.»
//  Грамматический материал del урок (del índice del libro):
//    • Притяжательные местоимения: dos grupos. (1) Los que se
//      DECLINAN por género/número/caso del sustantivo poseído:
//      мой (m), моя (ж), моё (с), мои (pl) — «mi»; твой/твоя/
//      твоё/твои — «tu» (de tú); наш/наша/наше/наши — «nuestro»;
//      ваш/ваша/ваше/ваши — «su» (de usted/ustedes). (2) Los de
//      3.ª persona INVARIABLES: его (su, de él), её (su, de
//      ella), их (su, de ellos) — NO cambian de forma sea cual
//      sea el género o número del sustantivo: «его книга» (libro
//      fem., pero его sin cambio). Regla clave: el posesivo
//      concuerda con el SUSTANTIVO POSEÍDO, no con el poseedor.
//    • Личные местоимения всех лиц: el Урок 1 dio la 3.ª persona
//      (он/она/оно/они); el Урок 3 completa el paradigma con
//      я (yo), ты (tú, informal), мы (nosotros), вы (usted /
//      ustedes, formal o plural). Oposición ты/вы: tú informal
//      singular ↔ вы formal-singular o plural. Vínculo posesivo:
//      я→мой, ты→твой, он→его, она→её, мы→наш, вы→ваш, они→их.
//    • Союз «А»: conjunción CONTRASTIVA/SECUENCIAL que presenta
//      un nuevo tema o contraste: «Это Иван, а это Анна.»
//      (Esto es Iván, y esto es Ana [otra persona]). Se opone a
//      «И» (copulativa, simple «y»): «Иван и Анна» (Iván y Ana).
//      «А» también introduce el «¿y tú/usted?»: «А вас?» (¿y
//      usted?), «А это кто?» (¿y este quién es?).
//    • Vocabulario de familia: друг (amigo, м), подруга (amiga,
//      ж), семья (familia, ж), мама (ж), папа (м, EXCEPCIÓN -а),
//      брат (м), сестра (ж), сын (м), дочь (ж, -ь), дедушка (м,
//      EXCEPCIÓN -а), бабушка (ж), дядя (м, EXCEPCIÓN -я), тётя
//      (ж). Los varones en -а/-я (папа, дедушка, дядя) son м
//      por sexo, no por terminación (regla del Урок 2).
//  Prerrequisito: Урок 2 (род существительных + animacidad +
//  «Это» del Урок 1).
// ============================================================

export const L3_MODULE: DorogaModule = {
  id: "l3",
  book: 1,
  lesson: 3,
  fase: "I",
  urokTitleRu: "Это мой друг",
  urokTitleEs: "Este es mi amigo.",
  skill: {
    es: "Usar los posesivos declinables (мой/моя/моё/мои, твой, наш, ваш) concordando con el sustantivo poseído.\nUsar los posesivos invariables de 3.ª persona (его/её/их), que no cambian de género.\nManejar el paradigma de pronombres personales (я/ты/он/она/оно/мы/вы/они) y la oposición ты/вы.\nDistinguir la conjunción «А» (contrastiva) de «И» (copulativa).\nPresentar amigos y familia: «Это мой друг. Его зовут Иван. А это его семья…»\nRespetar las excepciones de género м en -а/-я (папа, дядя → мой папа).",
    en: "Use the declinable possessives (мой/моя/моё/мои, твой, наш, ваш) agreeing with the possessed noun.\nUse the invariable 3rd-person possessives (его/её/их), unchanged by gender.\nHandle the personal pronoun paradigm (я/ты/он/она/оно/мы/вы/они) and the ты/вы opposition.\nTell the conjunction «А» (contrastive) from «И» (copulative).\nIntroduce friends and family: «Это мой друг. Его зовут Иван. А это его семья…»\nRespect the masculine exceptions in -а/-я (папа, дядя → мой папа).",
  },
  requires: ["l2"], // tras el род y la animacidad del Урок 2

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 3.1 Притяжательные declinables: мой/твой/наш/ваш ----
    {
      id: "l3-poss-decl",
      ruleStructured: {
        lead: { es: "Los posesivos мой/твой/наш/ваш se DECLINAN por género y número del SUSTANTIVO POSEÍDO (no del poseedor): м→мой, ж→моя, с→моё, pl→мои. Concuerdan como un adjetivo. Vínculo: я→мой, ты→твой, мы→наш, вы→ваш.", en: "The possessives мой/твой/наш/ваш DECLENE by gender and number of the POSSESSED NOUN (not the possessor): m→мой, f→моя, n→моё, pl→мои. They agree like an adjective. Link: я→мой, ты→твой, мы→наш, вы→ваш." },
        points: [
          { tag: { es: "мой (yo)", en: "мой (I)" }, text: { es: "м→мой (мой друг), ж→моя (моя книга), с→моё (моё окно), pl→мои (мои друзья).", en: "m→мой (мой друг), f→моя (моя книга), n→моё (моё окно), pl→мои (мои друзья)." } },
          { tag: { es: "твой (tú)", en: "твой (you sg)" }, text: { es: "твой брат (m), твоя сестра (ж), твоё окно (с), твои друзья (pl).", en: "твой брат (m), твоя сестра (f), твоё окно (n), твои друзья (pl)." } },
          { tag: { es: "наш (nosotros)", en: "наш (we)" }, text: { es: "наш сын (m), наша дочь (ж), наше окно (с), наши друзья (pl).", en: "наш сын (m), наша дочь (f), наше окно (n), наши друзья (pl)." } },
          { tag: { es: "ваш (usted/uds)", en: "ваш (you pl/formal)" }, text: { es: "ваш папа (m), ваша мама (ж), ваше окно (с), ваши друзья (pl).", en: "ваш папа (m), ваша мама (f), ваше окно (n), ваши друзья (pl)." } },
          { tag: { es: "concordancia", en: "agreement" }, text: { es: "El posesivo concuerda con el SUSTANTIVO POSEÍDO: «моя книга» (libro es ж → моя), no con el poseedor.", en: "The possessive agrees with the POSSESSED NOUN: 'моя книга' (book is f → моя), not with the possessor." } },
          { tag: { es: "trampa", en: "trap" }, text: { es: "El español no cambia «mi» por género (mi amigo/mi amiga); el ruso sí: мой друг / моя подруга.", en: "Spanish does not change 'mi' by gender (mi amigo/mi amiga); Russian does: мой друг / моя подруга." } },
        ],
      },
      title: {
        es: "Притяжательные declinables: мой/твой/наш/ваш por género",
        en: "Declinable possessives: мой/твой/наш/ваш by gender",
      },
      rule: {
        es: "El Урок 3 introduce los pronombres posesivos del primer grupo, los que se DECLINAN por género y número del sustantivo poseído. Hay cuatro: «мой» (mi), «твой» (tu, de tú), «наш» (nuestro) y «ваш» (su, de usted/ustedes). Cada uno tiene cuatro formas en el nominativo que concuerdan con el género y número del sustantivo al que acompañan, como un adjetivo: para «мой» son «мой» (masculino: мой друг, mi amigo), «моя» (femenino: моя книга, mi libro), «моё» (neutro: моё окно, mi ventana) y «мои» (plural: мои друзья, mis amigos); para «твой» son «твой/твоя/твоё/твои» (твой брат, твоя сестра, твоё окно, твои друзья); para «наш» son «наш/наша/наше/наши» (наш сын, наша дочь, наше окно, наши друзья); y para «ваш» son «ваш/ваша/ваше/ваши» (ваш папа, ваша мама, ваше окно, ваши друзья). La regla clave, que diferencia al ruso del español, es que el posesivo concuerda con el SUSTANTIVO POSEÍDO y no con el poseedor: «моя книга» lleva «моя» porque «книга» es femenino, aunque el poseedor sea un hombre; «мой друг» lleva «мой» porque «друг» es masculino, aunque el poseedor sea una mujer. El vínculo entre pronombre personal y posesivo es directo: «я» → «мой» (yo → mi), «ты» → «твой» (tú → tu), «мы» → «наш» (nosotros → nuestro), «вы» → «ваш» (usted/ustedes → su). La trampa principal para el hispanohablante es que el español NO cambia el posesivo por género: decimos «mi amigo» y «mi amiga» con el mismo «mi», y «nuestro amigo»/«nuestra amiga» solo cambia por el artículo; el ruso, en cambio, cambia siempre la forma del posesivo: «мой друг» (m) frente a «моя подруга» (f), de modo que hay que aprender las cuatro formas de cada posesivo y aplicar la concordancia con el sustantivo. Hay que recordar además que las excepciones de género masculino del Урок 2 se aplican también aquí: «папа» (papá) es masculino por ser varón aunque termine en -а, así que se dice «мой папа» y «ваш папа», nunca «моя папа»; lo mismo ocurre con «дедушка» (abuelo) y «дядя» (tío).",
        en: "Lesson 3 introduces the possessive pronouns of the first group, those that DECLENE by gender and number of the possessed noun. There are four: 'мой' (my), 'твой' (your, of tú), 'наш' (our) and 'ваш' (your, of usted/ustedes). Each has four nominative forms that agree with the gender and number of the noun they accompany, like an adjective: for 'мой' they are 'мой' (masculine: мой друг, my friend), 'моя' (feminine: моя книга, my book), 'моё' (neuter: моё окно, my window) and 'мои' (plural: мои друзья, my friends); for 'твой' they are 'твой/твоя/твоё/твои' (твой брат, твоя сестра, твоё окно, твои друзья); for 'наш' they are 'наш/наша/наше/наши' (наш сын, наша дочь, наше окно, наши друзья); and for 'ваш' they are 'ваш/ваша/ваше/ваши' (ваш папа, ваша мама, ваше окно, ваши друзья). The key rule, which differentiates Russian from Spanish, is that the possessive agrees with the POSSESSED NOUN and not with the possessor: 'моя книга' takes 'моя' because 'книга' is feminine, even if the possessor is a man; 'мой друг' takes 'мой' because 'друг' is masculine, even if the possessor is a woman. The link between personal pronoun and possessive is direct: 'я' → 'мой' (I → my), 'ты' → 'твой' (you → your), 'мы' → 'наш' (we → our), 'вы' → 'ваш' (usted/ustedes → your). The main trap for the Spanish speaker is that Spanish does NOT change the possessive by gender: we say 'mi amigo' and 'mi amiga' with the same 'mi', and 'nuestro amigo'/'nuestra amiga' only changes by the article; Russian, on the other hand, always changes the possessive's form: 'мой друг' (m) versus 'моя подруга' (f), so one must learn the four forms of each possessive and apply agreement with the noun. One must also remember that the masculine gender exceptions from Lesson 2 apply here too: 'папа' (dad) is masculine for being male although it ends in -а, so one says 'мой папа' and 'ваш папа', never 'моя папа'; the same happens with 'дедушка' (grandfather) and 'дядя' (uncle).",
      },
      why: {
        es: "Marcas el género del sustantivo poseído hoy mismo en español con «nuestro/nuestra»: dices «nuestro amigo» y «nuestra amiga», y la forma del posesivo mira al sustantivo, no al poseedor — «nuestra casa» aunque «nosotros» sea masculino. Pues el ruso hace lo mismo con todos sus posesivos: «мой друг / моя подруга» funciona exactamente como «nuestro amigo / nuestra amiga». La única diferencia es que el ruso aplica esta concordancia también donde el español la congeló: tu «mi» no cambia («mi amigo/mi amiga»), pero el ruso lo des congela en «мой/моя».\n\nY el «agrees with possessed, not possessor» no es una regla rusa: es la regla que tú ya aplicas con «nuestra casa». Por eso «моя книга» lleva «моя» aunque el dueño sea un hombre: la casa — el libro — es femenino, y el posesivo lo refleja. Las cuatro formas (мой/моя/моё/мои) son el precio de los tres géneros más el plural: como el español tiene dos géneros, «nuestro/nuestra/nuestros/nuestras» ya son cuatro; el ruso añade solo el neutro «моё» que el español perdió.",
        en: "You mark the possessed noun's gender every day in Spanish with 'nuestro/nuestra': you say 'nuestro amigo' and 'nuestra amiga', and the possessive's form looks at the noun, not the possessor — 'nuestra casa' although 'nosotros' is masculine. So Russian does the same with all its possessives: 'мой друг / моя подруга' works exactly like 'nuestro amigo / nuestra amiga'. The only difference is that Russian applies this agreement also where Spanish froze it: your 'mi' does not change ('mi amigo/mi amiga'), but Russian unfreezes it into 'мой/моя'.\n\nAnd 'agrees with possessed, not possessor' is not a Russian rule: it is the rule you already apply with 'nuestra casa'. That is why 'моя книга' takes 'моя' although the owner is a man: the house — the book — is feminine, and the possessive reflects it. The four forms (мой/моя/моё/мои) are the price of three genders plus plural: since Spanish has two genders, 'nuestro/nuestra/nuestros/nuestras' are already four; Russian only adds the neuter 'моё' that Spanish lost.",
      },
      table: {
        caption: {
          es: "Притяжательные declinables: 4 formas (м/ж/с/pl) por posesivo",
          en: "Declinable possessives: 4 forms (m/f/n/pl) per possessive",
        },
        headers: [
          { es: "posesivo", en: "possessive" },
          { es: "м (он)", en: "m (он)" },
          { es: "ж (она)", en: "f (она)" },
          { es: "с (оно)", en: "n (оно)" },
          { es: "pl (они)", en: "pl (они)" },
        ],
        rows: [
          { label: { es: "мой (yo→mi)", en: "мой (I→my)" }, cells: ["мой друг", "моя книга", "моё окно", "мои друзья"] },
          { label: { es: "твой (tú→tu)", en: "твой (you→your)" }, cells: ["твой брат", "твоя сестра", "твоё окно", "твои друзья"] },
          { label: { es: "наш (nosotros)", en: "наш (we→our)" }, cells: ["наш сын", "наша дочь", "наше окно", "наши друзья"] },
          { label: { es: "ваш (usted/uds)", en: "ваш (you pl)" }, cells: ["ваш папа", "ваша мама", "ваше окно", "ваши друзья"] },
        ],
      },
      examples: [
        { ru: "Это мой друг.", es: "Este es mi amigo.", en: "This is my friend." },
        { ru: "Это моя книга.", es: "Este es mi libro.", en: "This is my book." },
        { ru: "Это моё окно.", es: "Esta es mi ventana.", en: "This is my window." },
        { ru: "Это мои друзья.", es: "Estos son mis amigos.", en: "These are my friends." },
        { ru: "Это твоя сестра?", es: "¿Es tu hermana?", en: "Is this your sister?" },
        { ru: "Это наш папа. (папа es m, excep.)", es: "Este es nuestro papá. (папа es m, excepción)", en: "This is our dad. (папа is m, exception)" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el posesivo («mi»).", en: "Complete with the possessive ('my')." },
          ru: "___ друг.",
          options: ["мой", "моя", "моё", "мои"],
          answer: "мой",
          explanation: { es: "Regla: el posesivo concuerda con el sustantivo poseído y no con el poseedor: «mi» es el posesivo de «я», y como «друг» es masculino, la forma delante de él es «мой».\nAsí se ve: «Это мой друг.»", en: "Rule: the possessive agrees with the possessed noun, not with the possessor: 'mi' is the possessive of 'я', and since 'друг' is masculine, the form before it is 'мой'.\nLike this: 'Это мой друг.'" },
          trap: { es: "Ojo: el español usa «mi» sin género («mi amigo», «mi amiga»), pero el ruso marca el género del sustantivo: «моя» solo va delante de un femenino como «книга», «моё» delante de un neutro y «мои» delante de un plural.", en: "Watch out: Spanish uses 'mi' without gender ('mi amigo', 'mi amiga'), but Russian marks the noun's gender: 'моя' only goes before a feminine like 'книга', 'моё' before a neuter and 'мои' before a plural." },
          point: 5,
        },
        {
          prompt: { es: "Completa con el posesivo («mi»).", en: "Complete with the possessive ('my')." },
          ru: "___ книга.",
          options: ["моя", "мой", "моё", "мои"],
          answer: "моя",
          explanation: { es: "Regla: la forma de «mi» delante de un sustantivo femenino es «моя»: «книга» es femenino.\nAsí se ve: «Это моя книга.»", en: "Rule: the form of 'my' before a feminine noun is 'моя': 'книга' is feminine.\nLike this: 'Это моя книга.'" },
          trap: { es: "Ojo: «libro» es masculino en español, pero el posesivo mira al sustantivo ruso, «книга», que es femenino; «мой» no sirve aquí, «моё» es neutro y «мои» plural.", en: "Watch out: 'libro' is masculine in Spanish, but the possessive follows the Russian noun, 'книга', which is feminine; 'мой' does not work here, 'моё' is neuter and 'мои' plural." },
          point: 1,
        },
        {
          prompt: { es: "Completa con el posesivo («mi»).", en: "Complete with the possessive ('my')." },
          ru: "___ окно.",
          options: ["моё", "мой", "моя", "мои"],
          answer: "моё",
          explanation: { es: "Regla: la forma de «mi» delante de un sustantivo neutro es «моё»: «окно» acaba en -о y es neutro.\nAsí se ve: «Это моё окно.»", en: "Rule: the form of 'my' before a neuter noun is 'моё': 'окно' ends in -о and is neuter.\nLike this: 'Это моё окно.'" },
          trap: { es: "Ojo: el neutro también tiene su forma: «мой» es masculino, «моя» femenina y «мои» plural.", en: "Watch out: the neuter has its own form too: 'мой' is masculine, 'моя' feminine and 'мои' plural." },
          point: 1,
        },
        {
          prompt: { es: "Completa con el posesivo («mi»).", en: "Complete with the possessive ('my')." },
          ru: "___ друзья.",
          options: ["мои", "мой", "моя", "моё"],
          answer: "мои",
          explanation: { es: "Regla: la forma de «mi» delante de un sustantivo plural es «мои»: «друзья» es el plural de «друг».\nAsí se ve: «Это мои друзья.»", en: "Rule: the form of 'my' before a plural noun is 'мои': 'друзья' is the plural of 'друг'.\nLike this: 'Это мои друзья.'" },
          trap: { es: "Ojo: el plural tiene forma propia; «мой» solo sirve para el singular masculino («мой друг») y «моя» para el femenino singular.", en: "Watch out: the plural has its own form; 'мой' only works for the masculine singular ('мой друг') and 'моя' for the feminine singular." },
          point: 1,
        },
        {
          prompt: { es: "Completa con el posesivo («mi»).", en: "Complete with the possessive ('my')." },
          ru: "___ папа.",
          options: ["мой", "моя", "моё", "мои"],
          answer: "мой",
          explanation: { es: "Regla: el posesivo mira al género real del sustantivo: «папа» es un varón y acaba en -а, así que es masculino (excepción) y la forma de «mi» delante de él es «мой».\nAsí se ve: «Это мой папа.»", en: "Rule: the possessive follows the noun's real gender: 'папа' is a male ending in -а, so it is masculine (an exception) and the form of 'my' before it is 'мой'.\nLike this: 'Это мой папа.'" },
          trap: { es: "Ojo: «моя» no sirve aunque la terminación -а parezca femenina: «папа» es masculino por ser varón; lo mismo pasa con «дедушка» y «дядя».", en: "Watch out: 'моя' does not work although the -а ending looks feminine: 'папа' is masculine for being male; the same happens with 'дедушка' and 'дядя'." },
          point: 5,
        },
        {
          prompt: { es: "¿Qué posesivo corresponde al pronombre?", en: "Which possessive matches the pronoun?" },
          ru: "мы → ___ (друг)",
          options: ["наш", "мой", "ваш", "твой"],
          answer: "наш",
          explanation: { es: "Regla: el vínculo entre pronombre y posesivo es directo: «мы» (nosotros) lleva «наш», que delante de un masculino como «друг» se queda en «наш».\nAsí se ve: «Это наш сын.»", en: "Rule: the link between pronoun and possessive is direct: 'мы' (we) takes 'наш', which stays 'наш' before a masculine like 'друг'.\nLike this: 'Это наш сын.'" },
          trap: { es: "Ojo: «мой» es el posesivo de «я», «ваш» el de «вы» y «твой» el de «ты»; el de «мы» es «наш», igual que «nosotros» va con «nuestro».", en: "Watch out: 'мой' is the possessive of 'я', 'ваш' the one of 'вы' and 'твой' the one of 'ты'; the one of 'мы' is 'наш', just as 'nosotros' goes with 'nuestro'." },
          point: 3,
        },
        {
          prompt: { es: "Completa con el posesivo («tu»).", en: "Complete with the possessive ('your', informal)." },
          ru: "___ брат.",
          options: ["твой", "твоя", "твоё", "твои"],
          answer: "твой",
          explanation: { es: "Regla: el posesivo de «ты» (tú) es «твой», y delante de un sustantivo masculino como «брат» la forma es «твой».\nAsí se ve: «Это твой брат?»", en: "Rule: the possessive of 'ты' (informal tú) is 'твой', and before a masculine noun like 'брат' the form is 'твой'.\nLike this: 'Это твой брат?'" },
          trap: { es: "Ojo: «твоя» va delante de un sustantivo femenino («твоя сестра»), «твоё» delante de uno neutro y «твои» delante de un plural.", en: "Watch out: 'твоя' goes before a feminine noun ('твоя сестра'), 'твоё' before a neuter one and 'твои' before a plural." },
          point: 2,
        },
        {
          prompt: { es: "Completa con el posesivo («su», de usted).", en: "Complete with the possessive ('your', formal)." },
          ru: "___ мама.",
          options: ["ваша", "ваш", "ваше", "ваши"],
          answer: "ваша",
          explanation: { es: "Regla: el posesivo de «вы» (usted) es «ваш», y delante de un sustantivo femenino como «мама» la forma es «ваша».\nAsí se ve: «Это ваша мама.»", en: "Rule: the possessive of 'вы' (formal usted) is 'ваш', and before a feminine noun like 'мама' the form is 'ваша'.\nLike this: 'Это ваша мама.'" },
          trap: { es: "Ojo: «ваш» es la forma masculina («ваш папа»), «ваше» la neutra y «ваши» la de plural; «мама» es femenino, así que toca «ваша».", en: "Watch out: 'ваш' is the masculine form ('ваш папа'), 'ваше' the neuter one and 'ваши' the plural one; 'мама' is feminine, so 'ваша' is needed." },
          point: 4,
        },
        {
          prompt: { es: "Completa con el posesivo («mi»).", en: "Complete with the possessive ('my')." },
          ru: "Это ___ подруга.",
          options: ["моя", "мой", "моё", "мои"],
          answer: "моя",
          explanation: { es: "Regla: el español no cambia «mi» por género («mi amigo», «mi amiga»), pero el ruso sí: «подруга» es femenino, así que la forma es «моя».\nAsí se ve: «Это моя подруга.»", en: "Rule: Spanish does not change 'mi' by gender ('mi amigo', 'mi amiga'), but Russian does: 'подруга' is feminine, so the form is 'моя'.\nLike this: 'Это моя подруга.'" },
          trap: { es: "Ojo: «мой» es la forma masculina («мой друг»); el posesivo mira al sustantivo ruso, «подруга», que es femenino, y no al español «mi», que nunca cambia.", en: "Watch out: 'мой' is the masculine form ('мой друг'); the possessive follows the Russian noun, 'подруга', which is feminine, not the Spanish 'mi', which never changes." },
          point: 6,
        },
      ],
      // Sin linkTheory: la declinación posesiva en otros casos llega en уроки posteriores
    },

    // ---- 3.2 Притяжательные invariables: его/её/их ----
    {
      id: "l3-poss-invar",
      ruleStructured: {
        lead: { es: "Los posesivos de 3.ª persona — его (su, de él), её (su, de ella), их (su, de ellos) — son INVARIABLES: NO cambian de forma sea cual sea el género o número del sustantivo. «его книга» (libro fem., pero его sin cambio). Se oponen a мой/твой/наш/ваш, que sí se declinan.", en: "The 3rd-person possessives — его (his), её (her), их (their) — are INVARIABLE: they do NOT change form whatever the noun's gender or number. 'его книга' (book fem., but его unchanged). They oppose мой/твой/наш/ваш, which do decline." },
        points: [
          { tag: { es: "его (de él)", en: "его (his)" }, text: { es: "Invariable: его друг (m), его книга (ж), его окно (с), его друзья (pl).", en: "Invariable: его друг (m), его книга (f), его окно (n), его друзья (pl)." } },
          { tag: { es: "её (de ella)", en: "её (her)" }, text: { es: "Invariable: её друг, её книга, её окно, её друзья.", en: "Invariable: её друг, её книга, её окно, её друзья." } },
          { tag: { es: "их (de ellos)", en: "их (their)" }, text: { es: "Invariable: их друг, их книга, их семья, их дети.", en: "Invariable: их друг, их книга, их семья, их дети." } },
          { tag: { es: "invariable", en: "invariable" }, text: { es: "NO concuerdan: «его книга» (no «егокнига»/«егоя»); forma única para м/ж/с/pl.", en: "They do NOT agree: 'его книга' (no change); single form for m/f/n/pl." } },
          { tag: { es: "trampa «su»", en: "trap «su»" }, text: { es: "El español «su» es ambiguo (de él/ella/ellos/usted); el ruso distingue его/её/их/ваш con precisión.", en: "Spanish 'su' is ambiguous (his/her/their/your); Russian distinguishes его/её/их/ваш precisely." } },
          { tag: { es: "asimetría", en: "asymmetry" }, text: { es: "мой/твой/наш/ваш se declinan; его/её/их no. Asimetría clave del sistema posesivo ruso.", en: "мой/твой/наш/ваш decline; его/её/их do not. Key asymmetry of the Russian possessive system." } },
        ],
      },
      title: {
        es: "Притяжательные invariables: его/её/их (3.ª persona)",
        en: "Invariable possessives: его/её/их (3rd person)",
      },
      rule: {
        es: "El segundo grupo de posesivos del Урок 3 lo forman los de tercera persona, «его» (su, de él), «её» (su, de ella) y «их» (su, de ellos), que tienen una particularidad decisiva: son INVARIABLES, es decir, NO cambian de forma sea cual sea el género o número del sustantivo al que acompañan. Así, «его друг» (su amigo, masculino), «его книга» (su libro, femenino), «его окно» (su ventana, neutro) y «его друзья» (sus amigos, plural) llevan todos la misma forma «его»; lo mismo ocurre con «её» (её друг, её книга, её семья, её дети) y con «их» (их друг, их книга, их семья, их дети). Esto crea una asimetría central en el sistema posesivo ruso: los posesivos de 1.ª y 2.ª persona (мой/твой/наш/ваш) se declinan y concuerdan con el sustantivo, pero los de 3.ª persona (его/её/их) no se declinan ni concuerdan. El motivo histórico es que его/её/их son en origen formas del genitivo del pronombre personal (он → его, она → её, они → их), y el genitivo es ya una forma fija que no varía con el género del poseído. La trampa principal para el hispanohablante es doble. Primera, el español «su» es ambiguo: «su libro» puede ser de él, de ella, de ellos o de usted, y el contexto desambigua; el ruso, en cambio, distingue con precisión «его книга» (de él), «её книга» (de ella), «их книга» (de ellos) y «ваша книга» (de usted/ustedes), de modo que hay que elegir el posesivo correcto según el poseedor. Segunda, el hispanohablante tiende a querer declinar его/её/их como a мой/твой (pensando «его книга es femenino, ¿no debería ser «егоя»?»), pero la regla es clara: nunca se declinan, siempre «его/её/их» en todas las formas. Así, «Это его семья» (esta es su familia, de él) usa «его» aunque «семья» sea femenino, y «Это их дом» (esta es su casa, de ellos) usa «их» aunque «дом» sea masculino. El vínculo con los pronombres personales es: он → его, она → её, они → их.",
        en: "The second group of possessives in Lesson 3 is formed by those of the third person, 'его' (his), 'её' (her) and 'их' (their), which have a decisive particularity: they are INVARIABLE, that is, they do NOT change form whatever the gender or number of the noun they accompany. Thus, 'его друг' (his friend, masculine), 'его книга' (his book, feminine), 'его окно' (his window, neuter) and 'его друзья' (his friends, plural) all take the same form 'его'; the same happens with 'её' (её друг, её книга, её семья, её дети) and with 'их' (их друг, их книга, их семья, их дети). This creates a central asymmetry in the Russian possessive system: the 1st- and 2nd-person possessives (мой/твой/наш/ваш) decline and agree with the noun, but the 3rd-person ones (его/её/их) do not decline or agree. The historical reason is that его/её/их are originally genitive forms of the personal pronoun (он → его, она → её, они → их), and the genitive is already a fixed form that does not vary with the possessed's gender. The main trap for the Spanish speaker is twofold. First, Spanish 'su' is ambiguous: 'su libro' can be his, hers, theirs or yours, and context disambiguates; Russian, on the other hand, distinguishes precisely 'его книга' (his), 'её книга' (hers), 'их книга' (theirs) and 'ваша книга' (yours, usted/ustedes), so one must choose the correct possessive according to the possessor. Second, the Spanish speaker tends to want to decline его/её/их like мой/твой (thinking 'его книга is feminine, shouldn't it be «егоя»?'), but the rule is clear: they never decline, always 'его/её/их' in all forms. Thus, 'Это его семья' (this is his family) uses 'его' although 'семья' is feminine, and 'Это их дом' (this is their house) uses 'их' although 'дом' is masculine. The link with personal pronouns is: он → его, она → её, они → их.",
      },
      why: {
        es: "Tu «su» español es invariable: «su amigo», «su amiga», «su casa», «sus hijos» — «su» nunca cambia de género ni de número. Pues «его/её/их» son exactamente lo mismo: «его друг / его книга / его окно / его друзья» llevan todos la misma forma «его», como tu «su». La invariabilidad no es una rareza rusa: es la propiedad del posesivo de tercera persona en las dos lenguas, porque ambas son formas de genitivo (он → его, como «de él»), y el genitivo no concuerda con el sustantivo al que acompaña.\n\nLo que el ruso añade no es la invariabilidad — es la precisión. Tu «su» es ambiguo: «su libro» puede ser de él, de ella, de ellos o de usted, y el contexto desambigua. El ruso te obliga a elegir: «его книга» (de él), «её книга» (de ella), «их книга» (de ellos), «ваша книга» (de usted). Tres formas invariables donde el español tiene una, pero cada una apunta a un poseedor distinto. La trampa inversa — declinar «его» a «егоя» — no existe porque, como tu «su», ya es la forma fija del genitivo.",
        en: "Your Spanish 'su' is invariable: 'su amigo', 'su amiga', 'su casa', 'sus hijos' — 'su' never changes for gender or number. So 'его/её/их' are exactly the same: 'его друг / его книга / его окно / его друзья' all take the same form 'его', like your 'su'. Invariability is not a Russian oddity: it is the property of the third-person possessive in both languages, because both are genitive forms (он → его, like 'de él'), and the genitive does not agree with the noun it accompanies.\n\nWhat Russian adds is not invariability — it is precision. Your 'su' is ambiguous: 'su libro' can be his, hers, theirs or yours, and context disambiguates. Russian forces you to choose: 'его книга' (his), 'её книга' (hers), 'их книга' (theirs), 'ваша книга' (yours). Three invariable forms where Spanish has one, but each points to a different possessor. The reverse trap — declining 'его' to 'егоя' — does not exist because, like your 'su', it already is the fixed genitive form.",
      },
      table: {
        caption: {
          es: "Притяжательные invariables: его/её/их (forma única м/ж/с/pl)",
          en: "Invariable possessives: его/её/их (single form m/f/n/pl)",
        },
        headers: [
          { es: "posesivo", en: "possessive" },
          { es: "de (pronombre)", en: "of (pronoun)" },
          { es: "m / ж / с / pl", en: "m / f / n / pl" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "его", en: "его" }, cells: ["он (de él)", "invariable", "его книга / его друг / его окно"] },
          { label: { es: "её", en: "её" }, cells: ["она (de ella)", "invariable", "её друг / её книга / её семья"] },
          { label: { es: "их", en: "их" }, cells: ["они (de ellos)", "invariable", "их дом / их семья / их дети"] },
        ],
      },
      examples: [
        { ru: "Это его друг.", es: "Este es su amigo (de él).", en: "This is his friend." },
        { ru: "Это его книга.", es: "Este es su libro (de él, fem. gramatical).", en: "This is his book (f. grammatically)." },
        { ru: "Это её семья.", es: "Esta es su familia (de ella).", en: "This is her family." },
        { ru: "Это их дом.", es: "Esta es su casa (de ellos).", en: "This is their house." },
        { ru: "Это её брат.", es: "Este es su hermano (de ella).", en: "This is her brother." },
        { ru: "Это их дети.", es: "Estos son sus hijos (de ellos).", en: "These are their children." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el posesivo («de él»).", en: "Complete with the possessive ('his')." },
          ru: "___ книга.",
          options: ["его", "её", "их", "ваш"],
          answer: "его",
          explanation: { es: "Regla: «su» (de él) es «его», el posesivo de «он», y es invariable: se queda igual aunque «книга» sea femenino.\nAsí se ve: «Это его книга.»", en: "Rule: 'su' (his) is 'его', the possessive of 'он', and it is invariable: it stays the same even though 'книга' is feminine.\nLike this: 'Это его книга.'" },
          trap: { es: "Ojo: «её» es de ella y «их» de ellos; «ваш» es el de usted. La pista dice «de él», así que solo «его» vale, sin cambio ante un femenino.", en: "Watch out: 'её' is hers and 'их' theirs; 'ваш' is yours (usted). The cue says 'his', so only 'его' works, unchanged before a feminine." },
          point: 1,
        },
        {
          prompt: { es: "Completa con el posesivo («de ella»).", en: "Complete with the possessive ('her')." },
          ru: "___ семья.",
          options: ["её", "его", "их", "наш"],
          answer: "её",
          explanation: { es: "Regla: «su» (de ella) es «её», el posesivo de «она», y tiene una sola forma para cualquier sustantivo.\nAsí se ve: «Это её семья.»", en: "Rule: 'su' (her) is 'её', the possessive of 'она', and it has a single form for any noun.\nLike this: 'Это её семья.'" },
          trap: { es: "Ojo: «его» es de él y «их» de ellos; «наш» es de nosotros. La pista dice «de ella», así que la forma es «её», aunque «семья» sea femenino.", en: "Watch out: 'его' is his and 'их' theirs; 'наш' is ours. The cue says 'her', so the form is 'её', even though 'семья' is feminine." },
          point: 2,
        },
        {
          prompt: { es: "Completa con el posesivo («de ellos»).", en: "Complete with the possessive ('their')." },
          ru: "___ дом.",
          options: ["их", "его", "её", "ваш"],
          answer: "их",
          explanation: { es: "Regla: «su» (de ellos) es «их», el posesivo de «они», y no cambia por el género del sustantivo.\nAsí se ve: «Это их дом.»", en: "Rule: 'su' (their) is 'их', the possessive of 'они', and it does not change by the noun's gender.\nLike this: 'Это их дом.'" },
          trap: { es: "Ojo: «его» sería de él y «её» de ella; «ваш» es el de usted. La pista dice «de ellos», así que la forma es «их», aunque «дом» sea masculino.", en: "Watch out: 'его' would be his and 'её' hers; 'ваш' is yours (usted). The cue says 'their', so the form is 'их', although 'дом' is masculine." },
          point: 3,
        },
        {
          prompt: { es: "Completa con el posesivo («de él»).", en: "Complete with the possessive ('his')." },
          ru: "___ окно.",
          options: ["его", "егоё", "егое", "егой"],
          answer: "его",
          explanation: { es: "Regla: его/её/их son invariables: «его» se queda igual delante de cualquier sustantivo, también delante de un neutro como «окно».\nAsí se ve: «Это его окно.»", en: "Rule: 'его/её/их' are invariable: 'его' stays the same before any noun, also before a neuter like 'окно'.\nLike this: 'Это его окно.'" },
          trap: { es: "Ojo: «егоё», «егое» y «егой» no existen: его/её/их nunca se declinan, a diferencia de мой/твой/наш/ваш, que sí tienen cuatro formas.", en: "Watch out: 'егоё', 'егое' and 'егой' do not exist: его/её/их never decline, unlike мой/твой/наш/ваш, which do have four forms." },
          point: 4,
        },
        {
          prompt: { es: "¿Qué posesivo corresponde al pronombre?", en: "Which possessive matches the pronoun?" },
          ru: "она → ___",
          options: ["её", "его", "их", "наш"],
          answer: "её",
          explanation: { es: "Regla: cada poseedor tiene su posesivo: el de «она» (de ella) es «её»; el de «он» es «его» y el de «они» es «их».\nAsí se ve: «Это её брат.»", en: "Rule: each possessor has its own possessive: the one of 'она' (her) is 'её'; the one of 'он' is 'его' and the one of 'они' is 'их'.\nLike this: 'Это её брат.'" },
          trap: { es: "Ojo: «его» es de él y «их» de ellos; «наш» es de nosotros. Los tres son invariables, con una sola forma.", en: "Watch out: 'его' is his and 'их' theirs; 'наш' is ours. All three are invariable, with a single form." },
          point: 2,
        },
        {
          prompt: { es: "Desambigua «su»: «de él» vs «de ella» vs «de ellos».", en: "Disambiguate 'su': 'his' vs 'her' vs 'their'." },
          ru: "его / её / их",
          options: ["его=de él, её=de ella, их=de ellos", "его=de ella, её=de ellos, их=de él", "его=de ellos, её=de él, их=de ella", "его=de ella, её=de él, их=de ellos"],
          answer: "его=de él, её=de ella, их=de ellos",
          explanation: { es: "Regla: el español «su» es ambiguo, pero el ruso distingue: «его» es de él, «её» de ella y «их» de ellos.\nAsí se ve: «его (de él), её (de ella) y их (de ellos).»", en: "Rule: Spanish 'su' is ambiguous, but Russian tells them apart: 'его' is his, 'её' hers and 'их' theirs.\nLike this: 'его (de él), её (de ella) y их (de ellos).'" },
          trap: { es: "Ojo: un solo «su» español cubre los tres poseedores; en ruso hay que elegir según quién posee, y los tres posesivos son invariables.", en: "Watch out: a single Spanish 'su' covers the three possessors; in Russian you must choose by who possesses, and all three possessives are invariable." },
          point: 5,
        },
        {
          prompt: { es: "Completa con el posesivo («de él»).", en: "Complete with the possessive ('his')." },
          ru: "Это твоя сестра, а это ___ брат.",
          options: ["его", "её", "их", "егоя"],
          answer: "его",
          explanation: { es: "Regla: asimetría del sistema: «твой» se declina («твоя» delante de «сестра»), pero «его» es invariable y se queda igual.\nAsí se ve: «Это твоя сестра, а это его брат.»", en: "Rule: the system's asymmetry: 'твой' declines ('твоя' before 'сестра'), but 'его' is invariable and stays the same.\nLike this: 'Это твоя сестра, а это его брат.'" },
          trap: { es: "Ojo: «егоя» no existe: его/её/их nunca se declinan, aunque мой/твой/наш/ваш sí cambien de forma.", en: "Watch out: 'егоя' does not exist: его/её/их never decline, even though мой/твой/наш/ваш do change form." },
          point: 6,
        },
      ],
      // Sin linkTheory: el posesivo con «у + genitivo» (Урок 12) es otra construcción, no un caso de este
    },

    // ---- 3.3 Личные местоимения всех лиц ----
    {
      id: "l3-pronouns",
      ruleStructured: {
        lead: { es: "El Урок 3 completa el paradigma de pronombres personales: я (yo), ты (tú, informal), он (él/ello m), она (ella/ello ж), оно (ello с), мы (nosotros), вы (usted/ustedes), они (ellos). El Урок 1 dio la 3.ª persona; el Урок 3 añade я/ты/мы/вы. Oposición ты/вы: tú informal singular ↔ вы formal-singular o plural.", en: "Lesson 3 completes the personal pronoun paradigm: я (I), ты (you, informal), он (he/it m), она (she/it f), оно (it n), мы (we), вы (usted/ustedes), они (they). Lesson 1 gave the 3rd person; Lesson 3 adds я/ты/мы/вы. ты/вы opposition: informal singular tú ↔ formal-singular or plural вы." },
        points: [
          { tag: { es: "1.ª sg", en: "1st sg" }, text: { es: "я (yo). Vínculo posesivo: я → мой.", en: "я (I). Possessive link: я → мой." } },
          { tag: { es: "2.ª sg", en: "2nd sg" }, text: { es: "ты (tú, informal). Vínculo: ты → твой.", en: "ты (you, informal). Link: ты → твой." } },
          { tag: { es: "1.ª pl", en: "1st pl" }, text: { es: "мы (nosotros). Vínculo: мы → наш.", en: "мы (we). Link: мы → наш." } },
          { tag: { es: "2.ª pl", en: "2nd pl" }, text: { es: "вы (usted formal-sg o ustedes pl). Vínculo: вы → ваш.", en: "вы (formal-sg usted or pl ustedes). Link: вы → ваш." } },
          { tag: { es: "ты/вы", en: "ты/вы" }, text: { es: "ты = tú (informal singular); вы = usted (formal singular) o ustedes (plural). «Как тебя зовут?» (tú) vs «Как вас зовут?» (usted).", en: "ты = tú (informal singular); вы = usted (formal singular) or ustedes (plural). 'Как тебя зовут?' (tú) vs 'Как вас зовут?' (usted)." } },
          { tag: { es: "3.ª (Урок 1)", en: "3rd (Lesson 1)" }, text: { es: "он/она/оно/они (del Урок 1); vínculo: он→его, она→её, они→их.", en: "он/она/оно/они (from Lesson 1); link: он→его, она→её, они→их." } },
        ],
      },
      title: {
        es: "Личные местоимения всех лиц: я/ты/он/она/оно/мы/вы/они",
        en: "Personal pronouns all persons: я/ты/он/она/оно/мы/вы/они",
      },
      rule: {
        es: "El Урок 3 completa el cuadro de los pronombres personales rusos, que el Урок 1 había introducido solo en la tercera persona (он/она/оно/они). El paradigma completo es: «я» (yo, primera persona del singular), «ты» (tú, segunda persona del singular informal), «он» (él o ello masculino), «она» (ella o ello femenino), «оно» (ello neutro, poco frecuente), «мы» (nosotros, primera del plural), «вы» (usted en singular formal o ustedes en plural) y «они» (ellos, tercera del plural). Las novedades del Урок 3 son, pues, «я», «ты», «мы» y «вы», que completan las personas que faltaban. La oposición más importante para el hispanohablante es la de «ты» y «вы»: «ты» es el tuteo informal, dirigido a una persona con la que hay confianza (un amigo, un niño, un familiar), mientras que «вы» es el tratamiento de cortesía en singular (equivalente a «usted», dirigido a un desconocido, un superior o una persona mayor) Y a la vez la forma plural de segunda persona (equivalente a «ustedes» o «vosotros»). Así, «Как тебя зовут?» pregunta el nombre de tú (informal), y «Как вас зовут?» lo pregunta de usted (formal) o de ustedes (plural); «ты студент?» (¿eres estudiante?, de tú) frente a «вы студент?» (¿es usted estudiante?, formal singular) o «вы студенты?» (¿son ustedes estudiantes?, plural). El vínculo entre pronombre personal y posesivo es directo y conviene fijarlo desde el Урок 3: «я» → «мой», «ты» → «твой», «он» → «его», «она» → «её», «оно» → «его» (el neutro usa también его), «мы» → «наш», «вы» → «ваш», «они» → «их». Este vínculo permite pasar sin esfuerzo del pronombre al posesivo correcto: si digo «я», mi posesivo es «мой»; si digo «мы», nuestro posesivo es «наш»; si digo «они», su posesivo (de ellos) es «их». La persona y el posesivo forman un sistema coherente que el Урок 3 pone en pie al completo.",
        en: "Lesson 3 completes the picture of Russian personal pronouns, which Lesson 1 had introduced only in the third person (он/она/оно/они). The complete paradigm is: 'я' (I, first person singular), 'ты' (you, second person singular informal), 'он' (he or it masculine), 'она' (she or it feminine), 'оно' (it neuter, infrequent), 'мы' (we, first plural), 'вы' (usted in formal singular or ustedes in plural) and 'они' (they, third plural). The novelties of Lesson 3 are thus 'я', 'ты', 'мы' and 'вы', completing the missing persons. The most important opposition for the Spanish speaker is that of 'ты' and 'вы': 'ты' is the informal tú, addressed to a person with whom there is familiarity (a friend, a child, a relative), while 'вы' is the courtesy treatment in singular (equivalent to 'usted', addressed to a stranger, a superior or an older person) AND at the same time the plural second-person form (equivalent to 'ustedes' or 'vosotros'). Thus, 'Как тебя зовут?' asks the name with tú (informal), and 'Как вас зовут?' asks it with usted (formal) or ustedes (plural); 'ты студент?' (are you a student?, tú) versus 'вы студент?' (are you a student?, formal singular) or 'вы студенты?' (are you students?, plural). The link between personal pronoun and possessive is direct and worth fixing from Lesson 3: 'я' → 'мой', 'ты' → 'твой', 'он' → 'его', 'она' → 'её', 'оно' → 'его' (the neuter also uses его), 'мы' → 'наш', 'вы' → 'ваш', 'они' → 'их'. This link allows moving effortlessly from the pronoun to the correct possessive: if I say 'я', my possessive is 'мой'; if I say 'мы', our possessive is 'наш'; if I say 'они', their possessive is 'их'. The person and the possessive form a coherent system that Lesson 3 sets up in full.",
      },
      why: {
        es: "El paradigma ruso es el tuyo, casi uno a uno: я=yo, ты=tú, мы=nosotros, они=ellos, он/она=él/ella. La oposición tú/вы es exactamente tu tú/usted: «ты» para confianza, «вы» para cortesía o plural, sin más. Y como en español, el vínculo con el posesivo es directo: я→мой como tu yo→mi, ты→твой como tu tú→tu, мы→наш como tu nosotros→nuestro. La única asimetría es que el ruso colapsa «vosotros» dentro de «вы»: donde el español tiene tres palabras (tú, usted, vosotros/ustedes), el ruso tiene dos (ты, вы), porque «вы» cubre a la vez el formal-singular y el plural.\n\nLo que cambia no es la lógica — es el lugar de la marca. Tú distingues «tú eres / usted es / vosotros sois» en el verbo, y «te llamas / se llama / os llamáis» también en el verbo. El ruso, que en presente no conjuga «ser» ni tiene el bloque «зовут» flexible, marca la cortesía en el pronombre y en el posesivo: «ты студент» / «вы студент», «твой/ваш». Mismo corte tú/usted, distinta pieza que lo lleva.",
        en: "The Russian paradigm is yours, almost one to one: я=yo, ты=tú, мы=nosotros, они=ellos, он/она=él/ella. The ты/вы opposition is exactly your tú/usted: 'ты' for familiarity, 'вы' for courtesy or plural, nothing more. And as in Spanish, the link to the possessive is direct: я→мой like your yo→mi, ты→твой like your tú→tu, мы→наш like your nosotros→nuestro. The only asymmetry is that Russian collapses 'vosotros' into 'вы': where Spanish has three words (tú, usted, vosotros/ustedes), Russian has two (ты, вы), because 'вы' covers both formal-singular and plural.\n\nWhat changes is not the logic — it is where the mark sits. You distinguish 'tú eres / usted es / vosotros sois' on the verb, and 'te llamas / se llama / os llamáis' also on the verb. Russian, which in the present does not conjugate 'ser' and has no flexible 'зовут' block, marks courtesy on the pronoun and on the possessive: 'ты студент' / 'вы студент', 'твой/ваш'. Same tú/usted cut, different piece carrying it.",
      },
      table: {
        caption: {
          es: "Личные местоимения: paradigma completo + vínculo posesivo",
          en: "Personal pronouns: full paradigm + possessive link",
        },
        headers: [
          { es: "persona", en: "person" },
          { es: "pronombre", en: "pronoun" },
          { es: "español", en: "Spanish" },
          { es: "→ posesivo", en: "→ possessive" },
        ],
        rows: [
          { label: { es: "1.ª sg", en: "1st sg" }, cells: ["я", "yo", "→ мой"] },
          { label: { es: "2.ª sg (inf.)", en: "2nd sg (inf.)" }, cells: ["ты", "tú", "→ твой"] },
          { label: { es: "3.ª sg m/ж/с", en: "3rd sg m/f/n" }, cells: ["он/она/оно", "él/ella/ello", "→ его / её / его"] },
          { label: { es: "1.ª pl", en: "1st pl" }, cells: ["мы", "nosotros", "→ наш"] },
          { label: { es: "2.ª pl (form./pl)", en: "2nd pl (form./pl)" }, cells: ["вы", "usted/ustedes", "→ ваш"] },
          { label: { es: "3.ª pl", en: "3rd pl" }, cells: ["они", "ellos", "→ их"] },
        ],
      },
      examples: [
        { ru: "Я студент.", es: "Yo soy estudiante.", en: "I am a student." },
        { ru: "Ты друг.", es: "Tú eres un amigo.", en: "You are a friend." },
        { ru: "Мы друзья.", es: "Nosotros somos amigos.", en: "We are friends." },
        { ru: "Вы студент? (formal sg)", es: "¿Es usted estudiante?", en: "Are you a student? (formal sg)" },
        { ru: "Как тебя зовут? (tú)", es: "¿Cómo te llamas? (tú)", en: "What is your name? (informal)" },
        { ru: "Как вас зовут? (usted)", es: "¿Cómo se llama? (usted)", en: "What is your name? (formal)" },
      ],
      microCheck: [
        {
          prompt: { es: "¿Cómo se dice «yo» en ruso?", en: "How do you say 'I' in Russian?" },
          ru: "___ студент.",
          options: ["я", "ты", "мы", "вы"],
          answer: "я",
          explanation: { es: "Regla: «yo» en ruso es «я», la primera persona del singular, escrita con una sola letra.\nAsí se ve: «Я студент.»", en: "Rule: 'I' in Russian is 'я', the first person singular, written with a single letter.\nLike this: 'Я студент.'" },
          trap: { es: "Ojo: «йа» no existe: la palabra es una sola letra, «я»; «ты» es tú, «мы» nosotros y «вы» usted o ustedes.", en: "Watch out: 'йа' does not exist: the word is a single letter, 'я'; 'ты' is tú, 'мы' we and 'вы' usted or ustedes." },
          point: 1,
        },
        {
          prompt: { es: "¿Es formal o informal?", en: "Is it formal or informal?" },
          ru: "ты",
          options: ["informal (tú)", "formal (usted)", "plural (ustedes)", "neutro"],
          answer: "informal (tú)",
          explanation: { es: "Regla: «ты» es el tuteo informal de una persona de confianza; el trato formal de usted y el plural se hacen con «вы».\nAsí se ve: «ты es informal (tú); вы es formal (usted).»", en: "Rule: 'ты' is the informal tú for a person you are close to; the formal usted address and the plural use 'вы'.\nLike this: 'ты es informal (tú); вы es formal (usted).'" },
          trap: { es: "Ojo: «ты» nunca es formal ni plural: para el usted formal y para ustedes se usa «вы», cuyo posesivo es «ваш».", en: "Watch out: 'ты' is never formal or plural: the formal usted and the plural ustedes are expressed with 'вы', whose possessive is 'ваш'." },
          point: 2,
        },
        {
          prompt: { es: "¿Cómo se dice «nosotros»?", en: "How do you say 'we'?" },
          ru: "___ друзья.",
          options: ["мы", "я", "вы", "они"],
          answer: "мы",
          explanation: { es: "Regla: «nosotros» en ruso es «мы», la primera persona del plural; «я» es singular.\nAsí se ve: «Мы друзья.»", en: "Rule: 'we' in Russian is 'мы', the first person plural; 'я' is singular.\nLike this: 'Мы друзья.'" },
          trap: { es: "Ojo: «я» sería «yo» y pediría el singular; con «мы» el sustantivo va en plural («друзья»), como «nosotros somos amigos».", en: "Watch out: 'я' would be 'I' and would need the singular; with 'мы' the noun goes in the plural ('друзья')." },
          point: 3,
        },
        {
          prompt: { es: "Completa la pregunta (formal).", en: "Complete the question (formal)." },
          ru: "Как ___ зовут?",
          options: ["вас", "тебя", "его", "её"],
          answer: "вас",
          explanation: { es: "Regla: en el trato formal de usted la pregunta es «Как вас зовут?»; «тебя» sería la forma del tuteo informal.\nAsí se ve: «Как вас зовут?»", en: "Rule: in the formal usted the question is 'Как вас зовут?'; 'тебя' would be the informal tú form.\nLike this: 'Как вас зовут?'" },
          trap: { es: "Ojo: «тебя» es la forma de tú («Как тебя зовут?»); «его» y «её» son posesivos (de él, de ella) y no entran en esta pregunta.", en: "Watch out: 'тебя' is the tú form ('Как тебя зовут?'); 'его' and 'её' are possessives (his, hers) and do not belong in this question." },
          point: 5,
        },
        {
          prompt: { es: "¿Qué posesivo corresponde al pronombre?", en: "Which possessive matches the pronoun?" },
          ru: "мы → ___",
          options: ["наш", "мой", "ваш", "твой"],
          answer: "наш",
          explanation: { es: "Regla: el vínculo es directo: el posesivo de «мы» es «наш»; «мой» es el de «я».\nAsí se ve: «Это наш сын.»", en: "Rule: the link is direct: the possessive of 'мы' is 'наш'; 'мой' is the one of 'я'.\nLike this: 'Это наш сын.'" },
          trap: { es: "Ojo: «мой» corresponde a «я» y «ваш» a «вы»; el vínculo de «мы» es «наш», igual que «nosotros» va con «nuestro».", en: "Watch out: 'мой' corresponds to 'я' and 'ваш' to 'вы'; the link of 'мы' is 'наш', just as 'nosotros' goes with 'nuestro'." },
          point: 3,
        },
        {
          prompt: { es: "¿Qué posesivo corresponde al pronombre?", en: "Which possessive matches the pronoun?" },
          ru: "вы → ___",
          options: ["ваш", "наш", "твой", "их"],
          answer: "ваш",
          explanation: { es: "Regla: el posesivo de «вы» (usted o ustedes) es «ваш»; el de «мы» es «наш» y el de «ты» es «твой».\nAsí se ve: «Это ваш друг?»", en: "Rule: the possessive of 'вы' (formal usted or plural ustedes) is 'ваш'; the one of 'мы' is 'наш' and the one of 'ты' is 'твой'.\nLike this: 'Это ваш друг?'" },
          trap: { es: "Ojo: «наш» es de nosotros y «твой» de tú; «их» es de ellos. El vínculo de «вы» es «ваш», igual que «usted» va con «su».", en: "Watch out: 'наш' is ours and 'твой' yours (tú); 'их' is theirs. The link of 'вы' is 'ваш', just as 'usted' goes with 'su'." },
          point: 4,
        },
        {
          prompt: { es: "¿Qué posesivo corresponde al pronombre? (ellos)", en: "Which possessive matches the pronoun? (they)" },
          ru: "Это ___ дети.",
          options: ["их", "его", "её", "наш"],
          answer: "их",
          explanation: { es: "Regla: el vínculo de tercera persona: «они» (de ellos) lleva «их», que es invariable.\nAsí se ve: «Это их дети.»", en: "Rule: the third-person link: 'они' (their) takes 'их', which is invariable.\nLike this: 'Это их дети.'" },
          trap: { es: "Ojo: «его» es de él y «её» de ella; «наш» es de nosotros. Los posesivos de tercera persona no cambian nunca.", en: "Watch out: 'его' is his and 'её' hers; 'наш' is ours. The third-person possessives never change." },
          point: 6,
        },
      ],
      // Sin linkTheory: los casos del pronombre (меня/тебя/ему...) llegan en Урок 12 (genitivo) y ss.
    },

    // ---- 3.4 Союз «А» (contrastivo) vs «И» (copulativo) ----
    {
      id: "l3-conj-a",
      ruleStructured: {
        lead: { es: "«А» es conjunción CONTRASTIVA/SECUENCIAL: presenta un nuevo tema o contraste entre dos frases («Это Иван, а это Анна»). «И» es COPULATIVA: une elementos dentro de una frase («Иван и Анна»). «А» también introduce «¿y...?»: «А вас?» (¿y usted?), «А это кто?» (¿y este quién?).", en: "«А» is a CONTRASTIVE/SEQUENTIAL conjunction: it presents a new topic or contrast between two sentences ('Это Иван, а это Анна'). «И» is COPULATIVE: it joins elements within a sentence ('Иван и Анна'). «А» also introduces 'and...?': 'А вас?' (and you?), 'А это кто?' (and who is this?)." },
        points: [
          { tag: { es: "А (contrastivo)", en: "А (contrastive)" }, text: { es: "Entre dos frases con contraste/nuevo tema: «Это Иван, а это Анна.»", en: "Between two sentences with contrast/new topic: 'Это Иван, а это Анна.'" } },
          { tag: { es: "И (copulativo)", en: "И (copulative)" }, text: { es: "Simple «y», une elementos: «Иван и Анна», «мама и папа».", en: "Simple 'and', joins elements: 'Иван и Анна', 'мама и папа'." } },
          { tag: { es: "А = ¿y...?", en: "А = and...?" }, text: { es: "«А вас?» (¿y usted?), «А тебя?» (¿y tú?), «А это кто?» (¿y este quién?).", en: "'А вас?' (and you?), 'А тебя?' (and you?), 'А это кто?' (and who is this?)." } },
          { tag: { es: "А vs И", en: "А vs И" }, text: { es: "А conecta frases (cláusulas) con contraste; И une nombres dentro de una misma frase.", en: "А connects sentences (clauses) with contrast; И joins nouns within the same sentence." } },
          { tag: { es: "trampa", en: "trap" }, text: { es: "El español «y» cubre ambos; el ruso los reparte: «Это Иван, а это Анна» (no «и это Анна»).", en: "Spanish 'y' covers both; Russian splits them: 'Это Иван, а это Анна' (not 'и это Анна')." } },
          { tag: { es: "= Урок 1", en: "= Lesson 1" }, text: { es: "«Это» invariable (Урок 1) sirve en ambas frases: «Это Иван, а это Анна».", en: "The invariable 'Это' (Lesson 1) serves in both sentences: 'Это Иван, а это Анна'." } },
        ],
      },
      title: {
        es: "Союз «А» (contrastivo) vs «И» (copulativo)",
        en: "Conjunction «А» (contrastive) vs «И» (copulative)",
      },
      rule: {
        es: "El Урок 3 introduce la conjunción «А», que se opone a la «И» ya conocida. La diferencia es de función: «И» es la conjunción copulativa, el simple «y» que une elementos dentro de una misma frase —«Иван и Анна» (Iván y Ana), «мама и папа» (mamá y papá), «студент и студентка» (estudiante y estudiante mujer)—, y suma sin contraste. «А» es la conjunción contrastiva o secuencial, que conecta dos frases (cláusulas) presentando un nuevo tema o un contraste: «Это Иван, а это Анна» (Esto es Iván, y esto es Ana [otra persona distinta]), «Это мой друг, а это его семья» (Este es mi amigo, y esta es su familia [otro tema]). La clave para elegir entre А e И es preguntarse si se unen elementos dentro de una frase (И) o si se enlazan dos frases con un cambio de tema o contraste (А): «Иван и Анна» son dos nombres unidos en una lista (И), pero «Это Иван, а это Анна» son dos frases «Это + nombre» distintas (А). Además, «А» tiene un uso muy frecuente como equivalente de «¿y...?»: cuando se retoma a otra persona o se pregunta por algo nuevo, «А» introduce el nuevo sujeto: «А вас?» (¿y usted?), «А тебя?» (¿y tú?), «А это кто?» (¿y este quién es?), «А как тебя зовут?» (¿y cómo te llamas tú?). Esta función de «А» es típica de los diálogos y conviene practicarla desde el Урок 3. La trampa del hispanohablante es usar «И» donde el ruso pide «А»: decir «Это Иван, и это Анна» suena extraño porque И une elementos, no frases con cambio de tema; lo correcto es «Это Иван, а это Анна». En resumen: И une dentro de la frase (lista, suma); А enlaza entre frases (contraste, nuevo tema) o introduce «¿y...?» en el diálogo.",
        en: "Lesson 3 introduces the conjunction «А», which opposes the already known «И». The difference is functional: «И» is the copulative conjunction, the simple 'and' that joins elements within the same sentence —'Иван и Анна' (Ivan and Anna), 'мама и папа' (mom and dad), 'студент и студентка' (student and female student)—, and adds without contrast. «А» is the contrastive or sequential conjunction, which connects two sentences (clauses) presenting a new topic or a contrast: 'Это Иван, а это Анна' (This is Ivan, and this is Anna [a different person]), 'Это мой друг, а это его семья' (This is my friend, and this is his family [another topic]). The key to choosing between А and И is to ask whether elements are joined within a sentence (И) or whether two sentences are linked with a change of topic or contrast (А): 'Иван и Анна' are two names joined in a list (И), but 'Это Иван, а это Анна' are two distinct 'Это + name' sentences (А). Moreover, «А» has a very frequent use as equivalent to 'and...?': when someone else is taken up or something new is asked about, «А» introduces the new subject: 'А вас?' (and you?), 'А тебя?' (and you?), 'А это кто?' (and who is this?), 'А как тебя зовут?' (and what is your name?). This function of «А» is typical of dialogues and is worth practicing from Lesson 3. The Spanish speaker's trap is to use «И» where Russian requires «А»: saying 'Это Иван, и это Анна' sounds strange because И joins elements, not sentences with a change of topic; the correct form is 'Это Иван, а это Анна'. In short: И joins within the sentence (list, sum); А links between sentences (contrast, new topic) or introduces 'and...?' in dialogue.",
      },
      why: {
        es: "Tu «y» español hace dos trabajos que el ruso reparte en dos palabras. Cuando une elementos dentro de una lista («Iván y Ana», «mamá y papá»), el ruso usa «И»: misma función copulativa, misma posición. Pero cuando enlaza dos frases con cambio de tema («Esto es Iván, y esto es Ana»), el ruso usa «А» — y ahí está la grieta: tu «y» cubre ambos usos, el ruso los separa porque «Это Иван, и это Анна» suena a suma dentro de una lista, no a presentación de dos personas distintas.\n\nY el «А» como «¿y...?» del diálogo («А вас?», «А это кто?») es justo tu «¿y...?» español, idéntico: «¿y tú?», «¿y este quién es?». Ese «y» interrogativo que tú usas sin pensarlo es el «А» ruso en su uso más frecuente. La única trampa es usar «И» entre dos frases «Это...»: recuerda que «И» suma nombres dentro de una frase, «А» enlaza frases enteras, y tu «¿y...?» del diálogo es siempre «А».",
        en: "Your Spanish 'y' does two jobs that Russian splits into two words. When it joins elements within a list ('Iván y Ana', 'mamá y papá'), Russian uses 'И': same copulative function, same position. But when it links two sentences with a change of topic ('Esto es Iván, y esto es Ana'), Russian uses 'А' — and there is the crack: your 'y' covers both uses, Russian separates them because 'Это Иван, и это Анна' sounds like a sum within a list, not like presenting two distinct people.\n\nAnd 'А' as the dialogue's 'and...?' ('А вас?', 'А это кто?') is exactly your Spanish '¿y...?', identical: '¿y tú?', '¿y este quién es?'. That interrogative 'y' you use without thinking is Russian 'А' in its most frequent use. The only trap is using 'И' between two 'Это...' sentences: remember that 'И' sums nouns within a sentence, 'А' links whole sentences, and your dialogue '¿y...?' is always 'А'.",
      },
      table: {
        caption: {
          es: "Союз А vs И: función y ejemplos",
          en: "Conjunction А vs И: function and examples",
        },
        headers: [
          { es: "conjunción", en: "conjunction" },
          { es: "función", en: "function" },
          { es: "uso", en: "use" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "И", en: "И" }, cells: ["copulativa", "une dentro de la frase", "Иван и Анна / мама и папа"] },
          { label: { es: "А", en: "А" }, cells: ["contrastiva/secuencial", "enlaza frases (nuevo tema)", "Это Иван, а это Анна."] },
          { label: { es: "А (¿y...?)", en: "А (and...?)" }, cells: ["diálogo", "introduce nuevo sujeto", "А вас? / А это кто?"] },
        ],
      },
      examples: [
        { ru: "Это Иван, а это Анна.", es: "Esto es Iván, y esto es Ana (contraste).", en: "This is Ivan, and this is Anna (contrast)." },
        { ru: "Иван и Анна тут.", es: "Iván y Ana están aquí (lista).", en: "Ivan and Anna are here (list)." },
        { ru: "Это мой друг, а это его семья.", es: "Este es mi amigo, y esta es su familia.", en: "This is my friend, and this is his family." },
        { ru: "А вас? (¿y usted?)", es: "¿Y usted?", en: "And you?" },
        { ru: "А это кто?", es: "¿Y este quién es?", en: "And who is this?" },
        { ru: "мама и папа", es: "mamá y papá (lista).", en: "mom and dad (list)." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Это Иван, ___ это Анна.",
          options: ["а", "и", "но", "или"],
          answer: "а",
          explanation: { es: "Regla: entre dos frases «Это + nombre» con cambio de tema va la conjunción contrastiva «а»; «и» solo une elementos dentro de una frase.\nAsí se ve: «Это Иван, а это Анна.»", en: "Rule: between two 'Это + name' sentences with a topic change goes the contrastive conjunction 'а'; 'и' only joins elements within a sentence.\nLike this: 'Это Иван, а это Анна.'" },
          trap: { es: "Ojo: «и» sumaría dentro de una lista y suena extraño entre dos frases de presentación; «но» (pero) y «или» (o) traen otros sentidos.", en: "Watch out: 'и' would add within a list and sounds odd between two presentation sentences; 'но' (but) and 'или' (or) bring other meanings." },
          point: 1,
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Иван ___ Анна тут.",
          options: ["и", "а", "но", "или"],
          answer: "и",
          explanation: { es: "Regla: es una lista dentro de la frase, así que los nombres se unen con la copulativa «и».\nAsí se ve: «Иван и Анна тут.»", en: "Rule: it is a list within the sentence, so the names are joined with the copulative 'и'.\nLike this: 'Иван и Анна тут.'" },
          trap: { es: "Ojo: «а» enlaza frases con cambio de tema y aquí no hay dos frases; «но» y «или» añaden contraste o elección.", en: "Watch out: 'а' links sentences with a topic change and there are not two sentences here; 'но' and 'или' add contrast or choice." },
          point: 2,
        },
        {
          prompt: { es: "Completa: «¿y usted?».", en: "Complete: 'and you?'." },
          ru: "___ вас?",
          options: ["А", "И", "Но", "Или"],
          answer: "А",
          explanation: { es: "Regla: «а» introduce «¿y usted?» y «¿y tú?» en el diálogo: «А вас?» es la forma formal.\nAsí se ve: «Меня зовут Иван. А вас?»", en: "Rule: 'а' introduces the 'and you?' follow-up in dialogue: 'А вас?' is the formal usted form.\nLike this: 'Меня зовут Иван. А вас?'" },
          trap: { es: "Ojo: «И вас?» no es natural en ruso: la pregunta que retoma a otra persona se hace con «а»; «но» y «или» no sirven para eso.", en: "Watch out: 'И вас?' is not natural in Russian: the follow-up 'and you?' question uses 'а'; 'но' and 'или' do not work for that." },
          point: 3,
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Это мой друг, ___ это его семья.",
          options: ["а", "и", "но", "или"],
          answer: "а",
          explanation: { es: "Regla: son dos frases «Это + nombre» con cambio de tema, y eso es trabajo de «а»; «и» une nombres dentro de una misma frase.\nAsí se ve: «Это мой друг, а это его семья.»", en: "Rule: these are two 'Это + name' sentences with a topic change, and that is work for 'а'; 'и' joins nouns within one sentence.\nLike this: 'Это мой друг, а это его семья.'" },
          trap: { es: "Ojo: aunque se sume información, el cambio de tema entre dos frases pide «а»; «и» haría sonar la frase como una lista.", en: "Watch out: even though information is added, the topic change between two sentences calls for 'а'; 'и' would make the sentence sound like a list." },
          point: 4,
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "мама ___ папа",
          options: ["и", "а", "но", "или"],
          answer: "и",
          explanation: { es: "Regla: «мама» y «папа» son dos nombres en lista dentro de la misma frase, así que se unen con «и».\nAsí se ve: «мама и папа.»", en: "Rule: 'мама' and 'папа' are two nouns in a list within the same sentence, so they are joined with 'и'.\nLike this: 'мама и папа.'" },
          trap: { es: "Ojo: «а» enlaza frases enteras, no nombres en lista; «но» y «или» traen contraste o elección, y aquí solo se suma.", en: "Watch out: 'а' links whole sentences, not nouns in a list; 'но' and 'или' bring contrast or choice, and here you only add." },
          point: 2,
        },
        {
          prompt: { es: "Distingue: ¿«А» une dentro de la frase o entre frases?", en: "Distinguish: does 'А' join within the sentence or between sentences?" },
          ru: "А",
          options: ["entre frases (contraste/nuevo tema)", "dentro de la frase (lista)", "ambas", "ninguna"],
          answer: "entre frases (contraste/nuevo tema)",
          explanation: { es: "Regla: «а» enlaza frases (cláusulas) con contraste o tema nuevo; «и» une nombres dentro de una misma frase.\nAsí se ve: «а va entre frases: contraste o nuevo tema.»", en: "Rule: 'а' links sentences (clauses) with contrast or a new topic; 'и' joins nouns within one sentence.\nLike this: 'а va entre frases: contraste o nuevo tema.'" },
          trap: { es: "Ojo: el trabajo de lista es de «и»; «а» enlaza frases y además introduce «¿y usted?» y «¿y tú?» en el diálogo.", en: "Watch out: the list job belongs to 'и'; 'а' links sentences and also introduces 'and you?' in dialogue ('А вас?')." },
          point: 4,
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Это мой друг, ___ это моя подруга.",
          options: ["а", "и", "но", "или"],
          answer: "а",
          explanation: { es: "Regla: en español las dos frases van con «y», pero el ruso reparte: entre frases con tema nuevo va «а», y «и» queda para las listas.\nAsí se ve: «Это мой друг, а это моя подруга.»", en: "Rule: in Spanish both sentences take 'and', but Russian splits it: between sentences with a new topic goes 'а', and 'и' is left for lists.\nLike this: 'Это мой друг, а это моя подруга.'" },
          trap: { es: "Ojo: «и» uniría elementos de una lista; aquí hay dos frases de presentación con cambio de tema, y eso es trabajo de «а».", en: "Watch out: 'и' would join items of a list; here there are two presentation sentences with a topic change, and that is work for 'а'." },
          point: 5,
        },
        {
          prompt: { es: "Completa la frase de presentación.", en: "Complete the presentation sentence." },
          ru: "___ мой друг.",
          options: ["Это", "Эта", "Этот", "Эти"],
          answer: "Это",
          explanation: { es: "Regla: «это» es invariable (Урок 1): en las frases de presentación no concuerda con lo que sigue, sea masculino, femenino o plural.\nAsí se ve: «Это мой друг.»", en: "Rule: 'это' is invariable (Lesson 1): in presentation sentences it does not agree with what follows, whether masculine, feminine or plural.\nLike this: 'Это мой друг.'" },
          trap: { es: "Ojo: «Эта», «Этот» y «Эти» no van en las frases de presentación: aunque lo que sigue sea femenino o plural, la palabra es siempre «это».", en: "Watch out: 'Эта', 'Этот' and 'Эти' do not appear in presentation sentences: whatever follows, masculine, feminine or plural, the word is always 'это'." },
          point: 6,
        },
      ],
      // Sin linkTheory: А/И se consolidan en Урок 4 (но, или) y ss.
    },

    // ---- 3.5 «Это мой друг. А это его семья.»: familia + aplicación ----
    {
      id: "l3-family-intro",
      ruleStructured: {
        lead: { es: "Aplicación: presentar a amigos y familia combinando posesivos (declinables + invariables), «А» contrastiva y vocabulario de familia. «Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат.» Excepciones de género m en -а/-я: папа, дедушка, дядя → мой/наш (no моя).", en: "Application: introducing friends and family combining possessives (declinable + invariable), contrastive «А» and family vocabulary. 'Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат.' Masculine gender exceptions in -а/-я: папа, дедушка, дядя → мой/наш (not моя)." },
        points: [
          { tag: { es: "друг m", en: "друг m" }, text: { es: "друг (amigo, m), подруга (amiga, ж). «Это мой друг» / «Это моя подруга».", en: "друг (friend, m), подруга (female friend, f). 'Это мой друг' / 'Это моя подруга'." } },
          { tag: { es: "семья ж", en: "семья f" }, text: { es: "семья (familia, ж). «Это моя семья» / «Это его семья».", en: "семья (family, f). 'Это моя семья' / 'Это его семья'." } },
          { tag: { es: "familia", en: "family" }, text: { es: "мама (ж), папа (м, excep. -а), брат (м), сестра (ж), сын (м), дочь (ж, -ь), дедушка (м, excep. -а), бабушка (ж), дядя (м, excep. -я), тётя (ж).", en: "мама (f), папа (m, excep. -а), брат (m), сестра (f), сын (m), дочь (f, -ь), дедушка (m, excep. -а), бабушка (f), дядя (m, excep. -я), тётя (f)." } },
          { tag: { es: "excepciones m", en: "m exceptions" }, text: { es: "папа, дедушка, дядя son м (varón en -а/-я) → «мой папа», «наш дедушка», «твой дядя» (nunca «моя/наша/твоя»).", en: "папа, дедушка, дядя are m (male in -а/-я) → 'мой папа', 'наш дедушка', 'твой дядя' (never 'моя/наша/твоя')." } },
          { tag: { es: "cadena", en: "chain" }, text: { es: "«Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат.» (posesivos + А + lista con И).", en: "'Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат.' (possessives + А + list with И)." } },
          { tag: { es: "= Уроки 1-2", en: "= Lessons 1-2" }, text: { es: "Reutiliza «Это» (Урок 1), род+animacidad (Урок 2), posesivos+А+pronombres (Урок 3).", en: "Reuses 'Это' (Lesson 1), gender+animacy (Lesson 2), possessives+А+pronouns (Lesson 3)." } },
        ],
      },
      title: {
        es: "«Это мой друг. А это его семья.»: familia, posesivos y А",
        en: "«Это мой друг. А это его семья.»: family, possessives and А",
      },
      rule: {
        es: "La pieza final del Урок 3 es la aplicación conjunta de todas las gramáticas nuevas en el contexto del vocabulario de familia, que es el tema de la lección. El vocabulario familiar se compone de: «друг» (amigo, masculino), «подруга» (amiga, femenino), «семья» (familia, femenino), «мама» (mamá, femenino), «папа» (papá, masculino por ser varón aunque termine en -а, excepción del Урок 2), «брат» (hermano, masculino), «сестра» (hermana, femenino), «сын» (hijo, masculino), «дочь» (hija, femenino, en -ь), «дедушка» (abuelo, masculino por varón en -а, excepción), «бабушка» (abuela, femenino), «дядя» (tío, masculino por varón en -я, excepción) y «тётя» (tía, femenino). La particularidad de este vocabulario es que tres de los varones terminan en -а o -я —папа, дедушка, дядя— y son masculinos por sexo y no por terminación, lo que reactiva la regla de excepción del Урок 2 y tiene consecuencias inmediatas en los posesivos: se dice «мой папа», «наш дедушка», «твой дядя», «его дядя», nunca «моя папа» o «наша дедушка», porque el posesivo concuerda con el género (masculino) del sustantivo. La frase-modelo del Урок 3, «Это мой друг. А это его семья.», condensa todas las piezas: «Это» invariable del Урок 1, «мой друг» con posesivo declinable masculino (Урок 3), «А» conjunción contrastiva que enlaza dos frases con cambio de tema (Урок 3), e «его семья» con posesivo invariable de 3.ª persona sobre un sustantivo femenino (Урок 3). Una presentación más completa encadena todo: «Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат.» Aquí, «его зовут» reutiliza la fórmula fija del Урок 2, «А это его семья» aplica А + Это + его invariable, y «мама, папа и брат» es una lista dentro de la frase unida con И (copulativa). Así, el Урок 3 no introduce una gramática nueva en esta tarjeta, sino que integra las cuatro piezas —posesivos declinables, posesivos invariables, pronombres personales y А/И— en un mini-discurso coherente de presentación familiar, que es ya un acto comunicativo completo A1.",
        en: "The final piece of Lesson 3 is the joint application of all the new grammar in the context of family vocabulary, which is the lesson's theme. The family vocabulary consists of: 'друг' (friend, masculine), 'подруга' (female friend, feminine), 'семья' (family, feminine), 'мама' (mom, feminine), 'папа' (dad, masculine for being male although ending in -а, Lesson 2 exception), 'брат' (brother, masculine), 'сестра' (sister, feminine), 'сын' (son, masculine), 'дочь' (daughter, feminine, in -ь), 'дедушка' (grandfather, masculine for male in -а, exception), 'бабушка' (grandmother, feminine), 'дядя' (uncle, masculine for male in -я, exception) and 'тётя' (aunt, feminine). The particularity of this vocabulary is that three of the males end in -а or -я —папа, дедушка, дядя— and are masculine by sex and not by ending, which reactivates Lesson 2's exception rule and has immediate consequences for possessives: one says 'мой папа', 'наш дедушка', 'твой дядя', 'его дядя', never 'моя папа' or 'наша дедушка', because the possessive agrees with the noun's (masculine) gender. Lesson 3's model sentence, 'Это мой друг. А это его семья.', condenses all the pieces: the invariable 'Это' from Lesson 1, 'мой друг' with a masculine declinable possessive (Lesson 3), 'А' a contrastive conjunction linking two sentences with a topic change (Lesson 3), and 'его семья' with an invariable 3rd-person possessive on a feminine noun (Lesson 3). A fuller presentation chains everything: 'Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат.' Here, 'его зовут' reuses the fixed formula from Lesson 2, 'А это его семья' applies А + Это + invariable его, and 'мама, папа и брат' is a list within the sentence joined with И (copulative). Thus, Lesson 3 introduces no new grammar in this card, but integrates the four pieces —declinable possessives, invariable possessives, personal pronouns and А/И— into a coherent family-presentation mini-discourse, which is already a complete A1 communicative act.",
      },
      why: {
        es: "El vocabulario familiar ruso esconde la misma excepción que tu «papá» español. Tú dices «el papá» — masculino en -á, porque el sexo del varón prevalece sobre la terminación, exactamente como «el mapa» o «el problema». Pues el ruso hace lo mismo con «папа», «дядя», «дедушка»: masculinos en -а/-я por ser varones. Y como el posesivo ruso concuerda con el sustantivo (como tu «nuestro/nuestra»), la consecuencia es inevitable: «мой папа», «наш дедушка», «твой дядя» — nunca «моя папа», porque «папа» es masculino en las dos lenguas.\n\nLa frase-modelo «Это мой друг. А это его семья.» no enseña gramática nueva: consolida las cuatro piezas del Урок 3 en una cadena. «Это» invariable del Урок 1, «мой друг» con posesivo declinable (como tu «nuestro amigo»), «А» que enlaza dos frases con cambio de tema (donde tu «y» haría los dos trabajos), «его семья» con posesivo invariable de tercera persona (como tu «su»). Practicar presentaciones familiares es ejercitar las cuatro piezas a la vez, en el contexto donde el español ya las tiene asentadas — solo que repartidas en sitios distintos.",
        en: "Russian family vocabulary hides the same exception as your Spanish 'papá'. You say 'el papá' — masculine in -á, because the male's sex prevails over the ending, exactly like 'el mapa' or 'el problema'. So Russian does the same with 'папа', 'дядя', 'дедушка': masculine in -а/-я for being male. And since the Russian possessive agrees with the noun (like your 'nuestro/nuestra'), the consequence is inevitable: 'мой папа', 'наш дедушка', 'твой дядя' — never 'моя папа', because 'папа' is masculine in both languages.\n\nThe model sentence 'Это мой друг. А это его семья.' teaches no new grammar: it consolidates the four pieces of Lesson 3 in one chain. The invariable 'Это' from Lesson 1, 'мой друг' with a declinable possessive (like your 'nuestro amigo'), 'А' linking two sentences with a topic change (where your 'y' would do both jobs), 'его семья' with an invariable third-person possessive (like your 'su'). Practicing family presentations exercises the four pieces at once, in the context where Spanish already has them settled — only distributed in different places.",
      },
      table: {
        caption: {
          es: "Vocabulario de familia: sustantivo, género y posesivo",
          en: "Family vocabulary: noun, gender and possessive",
        },
        headers: [
          { es: "sustantivo", en: "noun" },
          { es: "género", en: "gender" },
          { es: "«mi...»", en: "'my...'" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "друг / подруга", en: "друг / подруга" }, cells: ["м / ж", "мой / моя", "Это мой друг. / Это моя подруга."] },
          { label: { es: "семья", en: "семья" }, cells: ["ж", "моя / его", "Это его семья."] },
          { label: { es: "мама / папа", en: "мама / папа" }, cells: ["ж / м (excep.)", "моя / мой", "моя мама / мой папа"] },
          { label: { es: "брат / сестра", en: "брат / сестра" }, cells: ["м / ж", "мой / моя", "мой брат / моя сестра"] },
          { label: { es: "сын / дочь", en: "сын / дочь" }, cells: ["м / ж (-ь)", "мой / моя", "наш сын / наша дочь"] },
          { label: { es: "дедушка / бабушка", en: "дедушка / бабушка" }, cells: ["м (excep.) / ж", "мой / моя", "мой дедушка / моя бабушка"] },
        ],
      },
      examples: [
        { ru: "Это мой друг. А это его семья.", es: "Este es mi amigo. Y esta es su familia.", en: "This is my friend. And this is his family." },
        { ru: "Это моя семья: мама, папа и брат.", es: "Esta es mi familia: mamá, papá y hermano.", en: "This is my family: mom, dad and brother." },
        { ru: "Это его мама, а это его папа.", es: "Esta es su madre (de él), y este es su padre.", en: "This is his mom, and this is his dad." },
        { ru: "Это мой дедушка. (м, excep.)", es: "Este es mi abuelo. (m, excepción)", en: "This is my grandfather. (m, exception)" },
        { ru: "Это её брат, а это её сестра.", es: "Este es su hermano (de ella), y esta su hermana.", en: "This is her brother, and this is her sister." },
        { ru: "Это их сын и их дочь.", es: "Estos son su hijo y su hija (de ellos).", en: "These are their son and their daughter." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el posesivo («mi»).", en: "Complete with the possessive ('my')." },
          ru: "Это ___ друг.",
          options: ["мой", "моя", "моё", "мои"],
          answer: "мой",
          explanation: { es: "Regla: «друг» es masculino y «подруга» femenino: delante de «друг» la forma de «mi» es «мой».\nAsí se ve: «Это мой друг.»", en: "Rule: 'друг' is masculine and 'подруга' feminine: before 'друг' the form of 'my' is 'мой'.\nLike this: 'Это мой друг.'" },
          trap: { es: "Ojo: «моя» va delante de un femenino («моя подруга»), «моё» delante de un neutro y «мои» delante de un plural; «друг» es masculino, así que «мой».", en: "Watch out: 'моя' goes before a feminine ('моя подруга'), 'моё' before a neuter and 'мои' before a plural; 'друг' is masculine, so 'мой'." },
          point: 1,
        },
        {
          prompt: { es: "Completa con el posesivo («de él»).", en: "Complete with the possessive ('his')." },
          ru: "А это ___ семья.",
          options: ["его", "её", "их", "наш"],
          answer: "его",
          explanation: { es: "Regla: la pista dice «de él»: su posesivo es «его», que no cambia aunque «семья» sea femenino.\nAsí se ve: «А это его семья.»", en: "Rule: the cue says 'his': its possessive is 'его', which does not change even though 'семья' is feminine.\nLike this: 'А это его семья.'" },
          trap: { es: "Ojo: «её» es de ella y «их» de ellos; «наш» es de nosotros. Los posesivos de él, de ella y de ellos son invariables.", en: "Watch out: 'её' is hers and 'их' theirs; 'наш' is ours. The his, her and their possessives are invariable." },
          point: 2,
        },
        {
          prompt: { es: "Completa con el posesivo («mi»).", en: "Complete with the possessive ('my')." },
          ru: "Это ___ папа.",
          options: ["мой", "моя", "моё", "мои"],
          answer: "мой",
          explanation: { es: "Regla: «папа» es un varón y acaba en -а, así que es masculino (excepción) y «mi» delante de él es «мой».\nAsí se ve: «Это мой папа.»", en: "Rule: 'папа' is a male ending in -а, so it is masculine (an exception) and 'my' before it is 'мой'.\nLike this: 'Это мой папа.'" },
          trap: { es: "Ojo: «папа» termina en -а pero es un varón, así que es masculino y toca «мой»; «моя» sería para un femenino real, como «моя мама».", en: "Watch out: 'папа' ends in -а but is a male, so it is masculine and 'мой' is needed; 'моя' would be for a real feminine, as in 'моя мама'." },
          point: 4,
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Это Иван, ___ это Анна.",
          options: ["а", "и", "но", "или"],
          answer: "а",
          explanation: { es: "Regla: en la cadena de presentación el tema nuevo se introduce con «а»: dos frases «Это + nombre» con cambio de tema.\nAsí se ve: «Это Иван, а это Анна.»", en: "Rule: in the presentation chain the new topic is introduced with 'а': two 'Это + name' sentences with a topic change.\nLike this: 'Это Иван, а это Анна.'" },
          trap: { es: "Ojo: «и» es para listas dentro de la frase; entre dos frases con tema nuevo va «а»; «но» y «или» no encajan aquí.", en: "Watch out: 'и' is for lists within the sentence; between two sentences with a new topic goes 'а'; 'но' and 'или' do not fit here." },
          point: 5,
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "мама, папа ___ брат",
          options: ["и", "а", "но", "или"],
          answer: "и",
          explanation: { es: "Regla: en la cadena de presentación la lista de familiares se une con «и», dentro de la misma frase.\nAsí se ve: «Это моя семья: мама, папа и брат.»", en: "Rule: in the presentation chain the list of relatives is joined with 'и', within the same sentence.\nLike this: 'Это моя семья: мама, папа и брат.'" },
          trap: { es: "Ojo: tres nombres en lista se unen con «и»; «а» enlazaría frases y «но», «или» traen contraste o elección.", en: "Watch out: three nouns in a list are joined with 'и'; 'а' would link sentences and 'но', 'или' bring contrast or choice." },
          point: 5,
        },
        {
          prompt: { es: "Completa con el posesivo («de él»).", en: "Complete with the possessive ('his')." },
          ru: "Это её сестра, а это ___ брат.",
          options: ["его", "её", "их", "наш"],
          answer: "его",
          explanation: { es: "Regla: la pista dice «de él»: su posesivo es «его», que se queda igual delante de «брат» aunque la primera parte lleve «её».\nAsí se ve: «Это её сестра, а это его брат.»", en: "Rule: the cue says 'his': its possessive is 'его', which stays the same before 'брат' even though the first half carries 'её'.\nLike this: 'Это её сестра, а это его брат.'" },
          trap: { es: "Ojo: la pista contrapone los poseedores: «её» es de ella y «его» de él; «их» es de ellos y «наш» de nosotros.", en: "Watch out: the cue contrasts the possessors: 'её' is hers and 'его' his; 'их' is theirs and 'наш' ours." },
          point: 6,
        },
        {
          prompt: { es: "Completa con la palabra de la familia (la mamá de tu mamá).", en: "Complete with the family word (your mom's mom)." },
          ru: "Это моя ___.",
          options: ["бабушка", "дедушка", "тётя", "сестра"],
          answer: "бабушка",
          explanation: { es: "Regla: la mamá de tu mamá es tu abuela: «бабушка», un sustantivo femenino.\nAsí se ve: «Это моя бабушка.»", en: "Rule: your mom's mom is your grandmother: 'бабушка', a feminine noun.\nLike this: 'Это моя бабушка.'" },
          trap: { es: "Ojo: «дедушка» es el abuelo, «тётя» la tía y «сестра» la hermana; «дедушка» además es un varón en -а, así que sería «мой дедушка».", en: "Watch out: 'дедушка' is the grandfather, 'тётя' the aunt and 'сестра' the sister; 'дедушка' is also a male in -а, so it would be 'мой дедушка'." },
          point: 3,
        },
      ],
      // Sin linkTheory: integra Уроки 1-3; «Чей?/Чья?» (Урок 5) es otra pregunta
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    {
      id: "l3-f-my-friend",
      title: {
        es: "Este es mi amigo. — Это мой друг. (Это + posesivo declinable)",
        en: "This is my friend. — Это мой друг. (Это + declinable possessive)",
      },
      patternRu: "Это + {мой/твой/наш/ваш} + {sustantivo m}.",
      pattern: {
        es: "Identificación con posesivo declinable (m): «Это» invariable (Урок 1) + posesivo мой/твой/наш/ваш que concuerda en género con el sustantivo (m → мой). ИК-1 (declarativa).",
        en: "Identification with a declinable possessive (m): invariable 'Это' (Lesson 1) + possessive мой/твой/наш/ваш agreeing in gender with the noun (m → мой). ИК-1 (declarative).",
      },
      slots: [
        { es: "Это (invariable)", en: "Это (invariable)" },
        { es: "posesivo m: мой / твой / наш / ваш", en: "possessive m: мой / твой / наш / ваш" },
        { es: "sustantivo m: друг, брат, сын, папа (excep.)", en: "noun m: друг, брат, сын, папа (excep.)" },
      ],
      examples: [
        { ru: "Это мой друг.", es: "Este es mi amigo.", en: "This is my friend." },
        { ru: "Это твой брат?", es: "¿Es tu hermano?", en: "Is this your brother?" },
        { ru: "Это наш сын.", es: "Este es nuestro hijo.", en: "This is our son." },
        { ru: "Это ваш друг?", es: "¿Es su amigo? (de usted)", en: "Is this your friend?" },
      ],
      // Sin linkTheory: combina Это (Урок 1) + posesivo declinable (Урок 3)
    },
    {
      id: "l3-f-his-family",
      title: {
        es: "Y esta es su familia. — А это его семья. (А + Это + posesivo invariable)",
        en: "And this is his family. — А это его семья. (А + Это + invariable possessive)",
      },
      patternRu: "А + это + {его/её/их} + {sustantivo (m/ж/с/pl)}.",
      pattern: {
        es: "Contraste con «А» (nuevo tema) + «Это» invariable + posesivo invariable его/её/их (no concuerda, forma única). «А это его семья» aunque «семья» sea ж.",
        en: "Contrast with 'А' (new topic) + invariable 'Это' + invariable possessive его/её/их (no agreement, single form). 'А это его семья' although 'семья' is f.",
      },
      slots: [
        { es: "А (conjunción contrastiva)", en: "А (contrastive conjunction)" },
        { es: "это (invariable)", en: "это (invariable)" },
        { es: "posesivo invariable: его / её / их", en: "invariable possessive: его / её / их" },
        { es: "sustantivo (m/ж/с/pl, cualquier género)", en: "noun (m/f/n/pl, any gender)" },
      ],
      examples: [
        { ru: "А это его семья.", es: "Y esta es su familia (de él).", en: "And this is his family." },
        { ru: "А это её брат.", es: "Y este es su hermano (de ella).", en: "And this is her brother." },
        { ru: "А это их дом.", es: "Y esta es su casa (de ellos).", en: "And this is their house." },
        { ru: "А это его мама, а это его папа.", es: "Y esta es su madre (de él), y este su padre.", en: "And this is his mom, and this is his dad." },
      ],
      // Sin linkTheory: combina А + Это + posesivo invariable (Урок 3)
    },
    {
      id: "l3-f-contrast-a",
      title: {
        es: "Esto es Iván, y esto es Ana. — Это Иван, а это Анна. (А contrastiva)",
        en: "This is Ivan, and this is Anna. — Это Иван, а это Анна. (contrastive А)",
      },
      patternRu: "Это + {nombre 1}, а + это + {nombre 2}.",
      pattern: {
        es: "«А» enlaza dos identificaciones «Это + nombre» con cambio de tema (contraste). No «И» (que une elementos dentro de una frase). «Это» invariable en ambas.",
        en: "'А' links two 'Это + name' identifications with a topic change (contrast). Not 'И' (which joins elements within a sentence). Invariable 'Это' in both.",
      },
      slots: [
        { es: "Это + nombre 1", en: "Это + name 1" },
        { es: "а (contrastiva, entre frases)", en: "а (contrastive, between sentences)" },
        { es: "это + nombre 2", en: "это + name 2" },
      ],
      examples: [
        { ru: "Это Иван, а это Анна.", es: "Esto es Iván, y esto es Ana.", en: "This is Ivan, and this is Anna." },
        { ru: "Это мама, а это папа.", es: "Esta es mamá, y este es papá.", en: "This is mom, and this is dad." },
        { ru: "Это студент, а это студентка.", es: "Este es un estudiante, y esta una estudiante.", en: "This is a student, and this is a female student." },
        { ru: "Это мой друг, а это моя подруга.", es: "Este es mi amigo, y esta mi amiga.", en: "This is my friend, and this is my female friend." },
      ],
      // Sin linkTheory: pieza autocontenida (А contrastiva)
    },
    {
      id: "l3-f-and-you",
      title: {
        es: "¿Y usted? / ¿Y tú? — А вас? / А тебя? (А = ¿y...?)",
        en: "And you? — А вас? / А тебя? (А = and...?)",
      },
      patternRu: "А + {вас/тебя}?",
      pattern: {
        es: "«А» introduce «¿y...?» en el diálogo: retoma a otro interlocutor. Formal: «А вас?» (¿y usted?); informal: «А тебя?» (¿y tú?). «А» + pronombre en acusativo (вас/тебя).",
        en: "'А' introduces 'and...?' in dialogue: takes up another interlocutor. Formal: 'А вас?' (and you?); informal: 'А тебя?' (and you?). 'А' + pronoun in accusative (вас/тебя).",
      },
      slots: [
        { es: "А (¿y...?)", en: "А (and...?)" },
        { es: "вас (formal, usted) / тебя (informal, tú)", en: "вас (formal, usted) / тебя (informal, tú)" },
      ],
      examples: [
        { ru: "Меня зовут Иван. А вас?", es: "Me llamo Iván. ¿Y usted?", en: "My name is Ivan. And you?" },
        { ru: "Меня зовут Анна. А тебя?", es: "Me llamo Ana. ¿Y tú?", en: "My name is Anna. And you?" },
        { ru: "А это кто?", es: "¿Y este quién es?", en: "And who is this?" },
        { ru: "А как тебя зовут?", es: "¿Y cómo te llamas tú?", en: "And what is your name?" },
      ],
      // Sin linkTheory: pieza pragmática autocontenida
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 3: притяжательные (мой/твой/наш/ваш + его/её/их), pronombres personales y союз «А»",
      en: "Synthesis — Lesson 3: possessives (мой/твой/наш/ваш + его/её/их), personal pronouns and conjunction «А»",
    },
    paragraphs: [
      {
        es: "El Урок 3 es la lección de la posesión y se articula en cuatro piezas. La primera son los pronombres posesivos DECLINABLES —мой, твой, наш, ваш— que cambian de forma según el género y número del SUSTANTIVO POSEÍDO y no del poseedor: «мой» tiene cuatro formas (мой друг m, моя книга ж, моё окно с, мои друзья pl), y lo mismo твой/твоя/твоё/твои, наш/наша/наше/наши, ваш/ваша/ваше/ваши. La regla clave es que el posesivo concuerda con el sustantivo al que acompaña, como un adjetivo: «моя книга» lleva «моя» porque «книга» es femenino, aunque el dueño sea un hombre. Esto sorprende al hispanohablante, porque el español no cambia «mi» por género (mi amigo y mi amiga usan el mismo «mi»), mientras el ruso marca siempre el género: «мой друг» frente a «моя подруга». Y las excepciones de varón en -а del Урок 2 se aplican también aquí: «папа» es masculino por ser varón aunque termine en -а, así que se dice «мой папа» y «ваш папа», nunca «моя папа»; lo mismo con «дедушка» y «дядя».",
        en: "Lesson 3 is the lesson on possession and is articulated in four pieces. The first is the DECLENSABLE possessive pronouns —мой, твой, наш, ваш— which change form according to the gender and number of the POSSESSED NOUN and not the possessor: 'мой' has four forms (мой друг m, моя книга f, моё окно n, мои друзья pl), and the same for твой/твоя/твоё/твои, наш/наша/наше/наши, ваш/ваша/ваше/ваши. The key rule is that the possessive agrees with the noun it accompanies, like an adjective: 'моя книга' takes 'моя' because 'книга' is feminine, even if the owner is a man. This surprises the Spanish speaker, because Spanish does not change 'mi' by gender (mi amigo and mi amiga use the same 'mi'), while Russian always marks gender: 'мой друг' versus 'моя подруга'. And the male exceptions in -а from Lesson 2 apply here too: 'папа' is masculine for being male although it ends in -а, so one says 'мой папа' and 'ваш папа', never 'моя папа'; the same with 'дедушка' and 'дядя'.",
      },
      {
        es: "La segunda pieza son los posesivos INVARIABLES de 3.ª persona —его (su, de él), её (su, de ella), их (su, de ellos)— que NO cambian de forma sea cual sea el género o número del sustantivo: «его друг» (m), «его книга» (ж), «его окно» (с), «его друзья» (pl) llevan todos «его». Esto crea una asimetría central del sistema posesivo ruso: мой/твой/наш/ваш se declinan, pero его/её/их no, por su origen de genitivo del pronombre (он→его, она→её, они→их). La trampa del hispanohablante es doble: el español «su» es ambiguo (de él/ella/ellos/usted), y el ruso lo desambigua con его/её/их/ваш; y además el hispanohablante tiende a querer declinar его/её/их como a мой/твой (pensando «его книга es ж, ¿no «егоя»?»), pero la regla es que nunca se declinan. La tercera pieza son los pronombres personales completos: el Урок 1 dio la 3.ª persona (он/она/оно/они), y el Урок 3 añade я (yo), ты (tú, informal), мы (nosotros), вы (usted/ustedes), completando el paradigma. La oposición ты/вы (tú informal ↔ usted formal o ustedes plural) es decisiva y se marca en todo el sistema: pronombre, posesivo (твой/ваш), saludo (Как тебя/вас зовут?). El vínculo posesivo es directo y conviene fijarlo: я→мой, ты→твой, он→его, она→её, мы→наш, вы→ваш, они→их.",
        en: "The second piece is the INVARIABLE 3rd-person possessives —его (his), её (her), их (their)— which do NOT change form whatever the noun's gender or number: 'его друг' (m), 'его книга' (f), 'его окно' (n), 'его друзья' (pl) all take 'его'. This creates a central asymmetry of the Russian possessive system: мой/твой/наш/ваш decline, but его/её/их do not, due to their origin as the pronoun's genitive (он→его, она→её, они→их). The Spanish speaker's trap is twofold: Spanish 'su' is ambiguous (his/her/their/your), and Russian disambiguates it with его/её/их/ваш; and moreover the Spanish speaker tends to want to decline его/её/их like мой/твой (thinking 'его книга is f, isn't it «егоя»?'), but the rule is that they never decline. The third piece is the complete personal pronouns: Lesson 1 gave the 3rd person (он/она/оно/они), and Lesson 3 adds я (I), ты (you, informal), мы (we), вы (usted/ustedes), completing the paradigm. The ты/вы opposition (informal tú ↔ formal usted or plural ustedes) is decisive and is marked throughout the system: pronoun, possessive (твой/ваш), greeting (Как тебя/вас зовут?). The possessive link is direct and worth fixing: я→мой, ты→твой, он→его, она→её, мы→наш, вы→ваш, они→их.",
      },
      {
        es: "La cuarta pieza es la conjunción «А», que se opone a «И»: И es copulativa, el simple «y» que une elementos dentro de una frase («Иван и Анна», «мама и папа»); А es contrastiva o secuencial, que enlaza dos frases presentando un nuevo tema o contraste («Это Иван, а это Анна», «Это мой друг, а это его семья»), y además introduce «¿y...?» en el diálogo («А вас?», «А это кто?»). La clave para elegir es preguntarse si se unen elementos dentro de una frase (И) o si se enlazan dos frases con cambio de tema (А); el español usa «y» para ambos, pero el ruso los reparte, y usar «И» donde va «А» («Это Иван, и это Анна») suena mal. Con estas cuatro piezas, la frase-modelo del Урок 3, «Это мой друг. А это его семья.», condensa todo: «Это» invariable (Урок 1), «мой друг» con posesivo declinable masculino (Урок 3), «А» conjunción contrastiva entre dos frases (Урок 3), e «его семья» con posesivo invariable de 3.ª persona sobre sustantivo femenino (Урок 3). Una presentación completa encadena todo: «Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат.», donde «его зовут» reutiliza la fórmula del Урок 2, «А это его семья» aplica А + Это + его invariable, y «мама, папа и брат» es una lista unida con И. Así, el alumno pasa del «Это Иван» del Урок 1 a presentar amigos y familia con posesivos, pronombres y conjunciones, un acto comunicativo A1 completo.",
        en: "The fourth piece is the conjunction «А», which opposes «И»: И is copulative, the simple 'and' that joins elements within a sentence ('Иван и Анна', 'мама и папа'); А is contrastive or sequential, linking two sentences by presenting a new topic or contrast ('Это Иван, а это Анна', 'Это мой друг, а это его семья'), and also introduces 'and...?' in dialogue ('А вас?', 'А это кто?'). The key to choosing is to ask whether elements are joined within a sentence (И) or whether two sentences are linked with a topic change (А); Spanish uses 'y' for both, but Russian splits them, and using 'И' where 'А' goes ('Это Иван, и это Анна') sounds wrong. With these four pieces, Lesson 3's model sentence, 'Это мой друг. А это его семья.', condenses everything: invariable 'Это' (Lesson 1), 'мой друг' with a masculine declinable possessive (Lesson 3), 'А' a contrastive conjunction between two sentences (Lesson 3), and 'его семья' with an invariable 3rd-person possessive on a feminine noun (Lesson 3). A complete presentation chains everything: 'Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат.', where 'его зовут' reuses the Lesson 2 formula, 'А это его семья' applies А + Это + invariable его, and 'мама, папа и брат' is a list joined with И. Thus, the learner moves from Lesson 1's 'Это Иван' to introducing friends and family with possessives, pronouns and conjunctions, a complete A1 communicative act.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo del Урок 3: posesivo, pronombre, conjunción", en: "Lesson 3 algorithm: possessive, pronoun, conjunction" },
      intro: {
        es: "Cinco pasos: identifica al poseedor → elige el posesivo → ¿declinable o invariable? → concordancia (si declinable) → enlaza con А/И.",
        en: "Five steps: identify the possessor → choose the possessive → declinable or invariable? → agreement (if declinable) → link with А/И.",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Quién posee? (pronombre personal)", en: "Who possesses? (personal pronoun)" },
          guidance: { es: "я→мой, ты→твой, он→его, она→её, мы→наш, вы→ваш, они→их. Identifica al poseedor.", en: "я→мой, ты→твой, он→его, она→её, мы→наш, вы→ваш, они→их. Identify the possessor." },
          branches: [
            { id: "b1", label: { es: "я/ты/мы/вы → declinable", en: "я/ты/мы/вы → declinable" }, leadsTo: { es: "→ paso 3 (concordancia)", en: "→ step 3 (agreement)" } },
            { id: "b2", label: { es: "он/она/они → invariable", en: "он/она/они → invariable" }, leadsTo: { es: "→ его/её/их (sin cambio)", en: "→ его/её/их (no change)" } },
          ],
          validation: { es: "✓ я→мой; мы→наш; он→его; они→их.", en: "✓ я→мой; мы→наш; он→его; они→их." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿El posesivo es declinable o invariable?", en: "Is the possessive declinable or invariable?" },
          guidance: { es: "мой/твой/наш/ваш se declinan (4 formas); его/её/их son invariables (forma única).", en: "мой/твой/наш/ваш decline (4 forms); его/её/их are invariable (single form)." },
          branches: [
            { id: "b3", label: { es: "declinable → concordar", en: "declinable → agree" }, leadsTo: { es: "→ paso 3", en: "→ step 3" } },
            { id: "b4", label: { es: "invariable → forma única", en: "invariable → single form" }, leadsTo: { es: "→ его/её/их (fin)", en: "→ его/её/их (done)" } },
          ],
          validation: { es: "✓ мой→declinable; его→invariable.", en: "✓ мой→declinable; его→invariable." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Género/número del sustantivo poseído? (concordancia)", en: "Gender/number of the possessed noun? (agreement)" },
          guidance: { es: "El posesivo concuerda con el SUSTANTIVO POSEÍDO (no el poseedor): m→мой, ж→моя, с→моё, pl→мои. Excep.: папа/дядя/дедушка son m.", en: "The possessive agrees with the POSSESSED NOUN (not the possessor): m→мой, f→моя, n→моё, pl→мои. Excep.: папа/дядя/дедушка are m." },
          branches: [
            { id: "b5", label: { es: "m → мой/твой/наш/ваш", en: "m → мой/твой/наш/ваш" }, leadsTo: { es: "→ мой друг", en: "→ мой друг" } },
            { id: "b6", label: { es: "ж → моя/твоя/наша/ваша", en: "f → моя/твоя/наша/ваша" }, leadsTo: { es: "→ моя книга", en: "→ моя книга" } },
            { id: "b7", label: { es: "с → моё/твоё/наше/ваше", en: "n → моё/твоё/наше/ваше" }, leadsTo: { es: "→ моё окно", en: "→ моё окно" } },
          ],
          validation: { es: "✓ друг(m)→мой; книга(ж)→моя; окно(с)→моё; папа(m,excep.)→мой.", en: "✓ друг(m)→мой; книга(f)→моя; окно(n)→моё; папа(m,excep.)→мой." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Cómo enlazo? (А vs И)", en: "How do I link? (А vs И)" },
          guidance: { es: "Lista dentro de la frase → И («мама и папа»); cambio de tema entre frases → А («Это Иван, а это Анна»); «¿y...?» → А («А вас?»).", en: "List within the sentence → И ('мама и папа'); topic change between sentences → А ('Это Иван, а это Анна'); 'and...?' → А ('А вас?')." },
          branches: [
            { id: "b8", label: { es: "lista → И", en: "list → И" }, leadsTo: { es: "→ мама и папа", en: "→ мама и папа" } },
            { id: "b9", label: { es: "contraste → А", en: "contrast → А" }, leadsTo: { es: "→ Это Иван, а это Анна", en: "→ Это Иван, а это Анна" } },
          ],
          validation: { es: "✓ «мама и папа» (И) / «Это Иван, а это Анна» (А).", en: "✓ 'мама и папа' (И) / 'Это Иван, а это Анна' (А)." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿Presento a familia/amigo? (cadena completa)", en: "Do I introduce family/friend? (full chain)" },
          guidance: { es: "«Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат.» (Это + posesivo m + А + Это + invariable + lista И).", en: "'Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат.' (Это + possessive m + А + Это + invariable + list И)." },
          validation: { es: "✓ «Это мой друг. А это его семья. Это мой папа, а это моя мама. А вас?»", en: "✓ 'Это мой друг. А это его семья. Это мой папа, а это моя мама. А вас?'" },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "pron", label: { es: "pronombre personal → posesivo (я→мой, он→его)", en: "personal pronoun → possessive (я→мой, он→его)" } },
        { role: "pron", symbol: "+", label: { es: "declinable (мой/твой/наш/ваш concordancia) o invariable (его/её/их)", en: "declinable (мой/твой/наш/ваш agreement) or invariable (его/её/их)" } },
        { role: "noun", symbol: "+", label: { es: "concordancia con el sustantivo poseído (m/ж/с/pl)", en: "agreement with the possessed noun (m/f/n/pl)" } },
        { role: "connector", symbol: "+", label: { es: "союз А (contraste) / И (lista)", en: "conjunction А (contrast) / И (list)" } },
      ],
      message: {
        es: "El Урок 3 se compone de cuatro capas: el vínculo pronombre→posesivo (я→мой, он→его), la división declinables/invariables, la concordancia del posesivo con el sustantivo poseído, y la conjunción А/И. Cuatro capas que prolongan los Уроки 1-2 y permiten presentar a amigos y familia con precisión.",
        en: "Lesson 3 is composed of four layers: the pronoun→possessive link (я→мой, он→его), the declinable/invariable division, the possessive's agreement with the possessed noun, and the А/И conjunction. Four layers that extend Lessons 1-2 and allow introducing friends and family with precision.",
      },
      example: [
        { role: "dem", ru: "Это", gloss: { es: "esto/es", en: "this/is" } },
        { role: "pron", ru: "мой", gloss: { es: "mi (m)", en: "my (m)" } },
        { role: "noun", ru: "друг", gloss: { es: "amigo (m)", en: "friend (m)" } },
        { role: "pron", ru: "Его", gloss: { es: "su (de él, invariable)", en: "his (invariable)" } },
        { role: "verb", ru: "зовут", gloss: { es: "llaman (fijo)", en: "(they) call (fixed)" } },
        { role: "noun", ru: "Иван", gloss: { es: "Iván", en: "Ivan" } },
        { role: "connector", ru: "А", gloss: { es: "y (contraste)", en: "and (contrast)" } },
        { role: "dem", ru: "это", gloss: { es: "esto/es", en: "this/is" } },
        { role: "pron", ru: "его", gloss: { es: "su (invariable)", en: "his (invariable)" } },
        { role: "noun", ru: "семья:", gloss: { es: "familia:", en: "family:" } },
        { role: "noun", ru: "мама,", gloss: { es: "mamá,", en: "mom," } },
        { role: "noun", ru: "папа", gloss: { es: "papá", en: "dad" } },
        { role: "connector", ru: "и", gloss: { es: "y (lista)", en: "and (list)" } },
        { role: "noun", ru: "брат", gloss: { es: "hermano", en: "brother" } },
      ],
      exampleGloss: { es: "Este es mi amigo. Se llama Iván. Y esta es su familia: mamá, papá y hermano.", en: "This is my friend. His name is Ivan. And this is his family: mom, dad and brother." },
    },
    buildChains: [
      {
        id: "bc-basic",
        title: { es: "Posesivo declinable: género del sustantivo → forma", en: "Declinable possessive: noun gender → form" },
        level: "basic",
        steps: [
          { ru: "друг (m)", es: "amigo (m)", en: "friend (m)" },
          { ru: "мой друг", es: "mi amigo (m → мой)", en: "my friend (m → мой)" },
          { ru: "книга (ж) → моя книга", es: "libro (ж) → mi libro (моя)", en: "book (f) → my book (моя)" },
          { ru: "окно (с) → моё окно", es: "ventana (с) → mi ventana (моё)", en: "window (n) → my window (моё)" },
          { ru: "друзья (pl) → мои друзья", es: "amigos (pl) → mis amigos (мои)", en: "friends (pl) → my friends (мои)" },
        ],
        coloredExample: [
          { role: "pron", ru: "моя", gloss: { es: "mi (ж → моя)", en: "my (f → моя)" } },
          { role: "noun", ru: "книга", gloss: { es: "libro (ж)", en: "book (f)" } },
          { role: "pron", ru: "она", gloss: { es: "ella (ж)", en: "she (f)" } },
          { role: "adv", ru: "тут", gloss: { es: "aquí", en: "here" } },
        ],
        coloredExampleGloss: { es: "Mi libro — está aquí.", en: "My book — is here." },
      },
      {
        id: "bc-medium",
        title: { es: "Posesivo invariable: его/её/их (forma única)", en: "Invariable possessive: его/её/их (single form)" },
        level: "medium",
        steps: [
          { ru: "это его друг (m)", es: "este es su amigo (de él)", en: "this is his friend" },
          { ru: "это его книга (ж)", es: "este es su libro (de él, ж)", en: "this is his book (f)" },
          { ru: "это её семья (ж)", es: "esta es su familia (de ella)", en: "this is her family" },
          { ru: "это их дом (m)", es: "esta es su casa (de ellos)", en: "this is their house" },
          { ru: "это их дети (pl)", es: "estos son sus hijos (de ellos)", en: "these are their children" },
        ],
        coloredExample: [
          { role: "connector", ru: "А", gloss: { es: "y (contraste)", en: "and (contrast)" } },
          { role: "dem", ru: "это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "pron", ru: "его", gloss: { es: "su (invariable)", en: "his (invariable)" } },
          { role: "noun", ru: "семья", gloss: { es: "familia", en: "family" } },
          { role: "noun", ru: "мама,", gloss: { es: "mamá,", en: "mom," } },
          { role: "noun", ru: "папа", gloss: { es: "papá", en: "dad" } },
          { role: "connector", ru: "и", gloss: { es: "y (lista)", en: "and (list)" } },
          { role: "noun", ru: "брат", gloss: { es: "hermano", en: "brother" } },
        ],
        coloredExampleGloss: { es: "Y esta es su familia — mamá, papá y hermano.", en: "And this is his family — mom, dad and brother." },
      },
      {
        id: "bc-adv1",
        title: { es: "Contraste con А: dos identificaciones", en: "Contrast with А: two identifications" },
        level: "advanced",
        steps: [
          { ru: "Это Иван.", es: "Esto es Iván.", en: "This is Ivan." },
          { ru: "а это Анна.", es: "y esto es Ana (А contraste).", en: "and this is Anna (А contrast)." },
          { ru: "Это Иван, а это Анна.", es: "Esto es Iván, y esto es Ana.", en: "This is Ivan, and this is Anna." },
          { ru: "Это мой друг, а это моя подруга.", es: "Este es mi amigo, y esta mi amiga.", en: "This is my friend, and this is my female friend." },
          { ru: "Это его мама, а это его папа.", es: "Esta es su madre (de él), y este su padre.", en: "This is his mom, and this is his dad." },
        ],
        coloredExample: [
          { role: "dem", ru: "Это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "noun", ru: "Иван", gloss: { es: "Iván", en: "Ivan" } },
          { role: "connector", ru: "а", gloss: { es: "y (contraste)", en: "and (contrast)" } },
          { role: "dem", ru: "это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "noun", ru: "Анна", gloss: { es: "Ana", en: "Anna" } },
        ],
        coloredExampleGloss: { es: "Esto es Iván, y esto es Ana.", en: "This is Ivan, and this is Anna." },
      },
      {
        id: "bc-adv2",
        title: { es: "Mini-presentación de familia: cadena completa", en: "Family mini-presentation: full chain" },
        level: "advanced",
        steps: [
          { ru: "Это мой друг.", es: "Este es mi amigo.", en: "This is my friend." },
          { ru: "Его зовут Иван.", es: "Se llama Iván.", en: "His name is Ivan." },
          { ru: "А это его семья:", es: "Y esta es su familia:", en: "And this is his family:" },
          { ru: "мама, папа и брат.", es: "mamá, papá y hermano.", en: "mom, dad and brother." },
          { ru: "Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат. А вас?", es: "Este es mi amigo. Se llama Iván. Y esta es su familia: mamá, papá y hermano. ¿Y usted?", en: "This is my friend. His name is Ivan. And this is his family: mom, dad and brother. And you?" },
        ],
        coloredExample: [
          { role: "dem", ru: "Это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "pron", ru: "мой", gloss: { es: "mi (m)", en: "my (m)" } },
          { role: "noun", ru: "друг", gloss: { es: "amigo", en: "friend" } },
          { role: "connector", ru: "А", gloss: { es: "y (contraste)", en: "and (contrast)" } },
          { role: "dem", ru: "это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "pron", ru: "его", gloss: { es: "su (invariable)", en: "his (invariable)" } },
          { role: "noun", ru: "семья:", gloss: { es: "familia:", en: "family:" } },
          { role: "noun", ru: "мама,", gloss: { es: "mamá,", en: "mom," } },
          { role: "noun", ru: "папа", gloss: { es: "papá", en: "dad" } },
          { role: "connector", ru: "и", gloss: { es: "y (lista)", en: "and (list)" } },
          { role: "noun", ru: "брат", gloss: { es: "hermano", en: "brother" } },
          { role: "connector", ru: "А", gloss: { es: "y (¿y...?)", en: "and (and...?)" } },
          { role: "pron", ru: "вас?", gloss: { es: "le/lo?", en: "you?" } },
        ],
        coloredExampleGloss: { es: "Presentación completa de amigo y familia con А, И y posesivos.", en: "Full presentation of friend and family with А, И and possessives." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      {
        id: "l3-ex-poss-decl",
        title: { es: "Притяжательные declinables: мой/твой/наш/ваш por género", en: "Declinable possessives: мой/твой/наш/ваш by gender" },
        desc: { es: "Elige la forma correcta del posesivo declinable según el género del sustantivo: masculino, «мой»; femenino, «моя»; neutro, «моё»; plural, «мои».", en: "Choose the correct declinable possessive form by the noun's gender: masculine, 'мой'; feminine, 'моя'; neuter, 'моё'; plural, 'мои'." },
        items: [
          {
            kind: "choice",
            id: "l3-p1",
            context: { es: "«___ друг» (mi amigo, masculino).", en: "'___ друг' (my friend, masculine)." },
            sentenceRu: "___ друг.",
            sentence: { es: "Mi amigo.", en: "My friend." },
            options: ["мой", "моя", "моё", "мои"],
            answer: "мой",
            explanation: { es: "Regla: el posesivo concuerda con el sustantivo poseído: «друг» es masculino, así que «mi» delante de él es «мой».\nAsí se ve: «Это мой друг.»", en: "Rule: the possessive agrees with the possessed noun: 'друг' is masculine, so 'my' before it is 'мой'.\nLike this: 'Это мой друг.'" },
          },
          {
            kind: "fill",
            id: "l3-p2",
            ruTemplate: "___ книга (mi libro, ж)",
            answer: "моя",
            hint: { es: "Regla: el posesivo concuerda con el sustantivo poseído: «книга» es femenino aunque «libro» sea masculino en español, así que la forma es «моя».\nAsí se ve: «Это моя книга.»", en: "Rule: the possessive agrees with the possessed noun: 'книга' is feminine even though 'libro' is masculine in Spanish, so the form is 'моя'.\nLike this: 'Это моя книга.'" },
            options: ["моя", "мой", "моё", "мои"],
          },
          {
            kind: "error",
            id: "l3-p3",
            sentenceRu: "Это моя папа.",
            errorWord: "моя",
            fixWord: "мой",
            explanation: { es: "Regla: «папа» es un varón y acaba en -а, así que es masculino (excepción): «mi» delante de él es «мой», no «моя».\nAsí se ve: «Это мой папа.»", en: "Rule: 'папа' is a male ending in -а, so it is masculine (an exception): 'my' before it is 'мой', not 'моя'.\nLike this: 'Это мой папа.'" },
          },
          {
            kind: "translate",
            id: "l3-p4",
            es: "Mi ventana (neutro).",
            answer: "моё окно",
            accept: ["моё окно", "мое окно"],
            hint: { es: "Regla: el posesivo concuerda con el sustantivo poseído: «окно» acaba en -о y es neutro, así que «mi» delante de él es «моё».\nAsí se ve: «Это моё окно.»", en: "Rule: the possessive agrees with the possessed noun: 'окно' ends in -о and is neuter, so 'my' before it is 'моё'.\nLike this: 'Это моё окно.'" },
            en: "My window (neuter).",
          },
          {
            kind: "match",
            id: "l3-p5",
            adjRu: "наш сын",
            nounRu: "наш",
            gender: "m",
            gloss: { es: "«наш сын» (masculino): del pronombre «мы» sale el posesivo «наш», y «сын» es masculino", en: "'наш сын' (masculine): from the pronoun 'мы' comes the possessive 'наш', and 'сын' is masculine" },
          },
          {
            kind: "qa",
            id: "l3-p6",
            qRu: "Это твой брат или твоя сестра?",
            aRu: "Это мой брат. А это моя сестра.",
            qGloss: { es: "¿Es tu hermano o tu hermana?", en: "Is this your brother or your sister?" },
            aGloss: { es: "Es mi hermano. Y esta es mi hermana.", en: "This is my brother. And this is my sister." },
          },
        ],
      },
      {
        id: "l3-ex-poss-invar",
        title: { es: "Притяжательные invariables: его/её/их", en: "Invariable possessives: его/её/их" },
        desc: { es: "Elige el posesivo invariable correcto (его de él, её de ella, их de ellos); no cambian por género del sustantivo.", en: "Choose the correct invariable possessive (его his, её her, их their); they do not change by the noun's gender." },
        items: [
          {
            kind: "choice",
            id: "l3-h1",
            context: { es: "«___ книга» (su libro, de él).", en: "'___ книга' (his book)." },
            sentenceRu: "___ книга.",
            sentence: { es: "Su libro (de él).", en: "His book." },
            options: ["его", "её", "их", "ваш"],
            answer: "его",
            explanation: { es: "Regla: «su» (de él) es «его», y es invariable: se queda igual aunque «книга» sea femenino.\nAsí se ve: «Это его книга.»", en: "Rule: 'su' (his) is 'его', and it is invariable: it stays the same even though 'книга' is feminine.\nLike this: 'Это его книга.'" },
          },
          {
            kind: "fill",
            id: "l3-h2",
            ruTemplate: "___ семья (su familia, de ella)",
            answer: "её",
            hint: { es: "Regla: «su» (de ella) es «её», el posesivo de «она», con una sola forma para cualquier sustantivo.\nAsí se ve: «Это её семья.»", en: "Rule: 'su' (her) is 'её', the possessive of 'она', with a single form for any noun.\nLike this: 'Это её семья.'" },
            options: ["её", "его", "их", "наш"],
          },
          {
            kind: "error",
            id: "l3-h3",
            sentenceRu: "Это егоя книга.",
            errorWord: "егоя",
            fixWord: "его",
            explanation: { es: "Regla: его/её/их son invariables: no se declinan nunca, así que delante de «книга» va «его», no «егоя».\nAsí se ve: «Это его книга.»", en: "Rule: 'его/её/их' are invariable: they never decline, so before 'книга' goes 'его', not 'егоя'.\nLike this: 'Это его книга.'" },
          },
          {
            kind: "translate",
            id: "l3-h4",
            es: "Su casa (de ellos).",
            answer: "их дом",
            accept: ["их дом"],
            hint: { es: "Regla: «su» (de ellos) es «их», el posesivo de «они», y no cambia por el género del sustantivo.\nAsí se ve: «Это их дом.»", en: "Rule: 'su' (their) is 'их', the possessive of 'они', and it does not change by the noun's gender.\nLike this: 'Это их дом.'" },
            en: "Their house.",
          },
          {
            kind: "match",
            id: "l3-h5",
            adjRu: "их дети",
            nounRu: "их",
            gender: "m",
            gloss: { es: "«их дети» (plural): del pronombre «они» sale el posesivo «их», que no cambia; «дети» es plural", en: "'их дети' (plural): from the pronoun 'они' comes the possessive 'их', which does not change; 'дети' is plural" },
          },
          {
            kind: "qa",
            id: "l3-h6",
            qRu: "Чей это друг? Его или её?",
            aRu: "Это его друг. (или: Это её друг.)",
            qGloss: { es: "¿De quién es este amigo? ¿De él o de ella?", en: "Whose friend is this? His or hers?" },
            aGloss: { es: "Es su amigo (de él). (o: de ella)", en: "It is his friend. (or: her)" },
          },
        ],
      },
      {
        id: "l3-ex-pronouns",
        title: { es: "Личные местоимения: я/ты/мы/вы + ты/вы", en: "Personal pronouns: я/ты/мы/вы + ты/вы" },
        desc: { es: "Practica el paradigma completo (я/ты/он/она/оно/мы/вы/они) y la oposición ты (informal) / вы (formal/plural), con el vínculo posesivo.", en: "Practice the full paradigm (я/ты/он/она/оно/мы/вы/они) and the ты (informal) / вы (formal/plural) opposition, with the possessive link." },
        items: [
          {
            kind: "choice",
            id: "l3-r1",
            context: { es: "¿«ты» es formal o informal?", en: "Is 'ты' formal or informal?" },
            sentenceRu: "ты",
            sentence: { es: "Palabra «ты».", en: "Word 'ты'." },
            options: ["informal (tú)", "formal (usted)", "plural (ustedes)", "neutro"],
            answer: "informal (tú)",
            explanation: { es: "Regla: «ты» es el tuteo informal (tú); el trato formal de usted y el plural se hacen con «вы».\nAsí se ve: «ты es informal (tú); вы es formal (usted).»", en: "Rule: 'ты' is the informal tú; the formal usted address and the plural use 'вы'.\nLike this: 'ты es informal (tú); вы es formal (usted).'" },
          },
          {
            kind: "fill",
            id: "l3-r2",
            ruTemplate: "Как ___ зовут? (usted, formal)",
            answer: "вас",
            hint: { es: "Regla: en el trato formal de usted el pronombre es «вы» y la pregunta es «Как вас зовут?»; con tú sería «Как тебя зовут?».\nAsí se ve: «Как вас зовут?»", en: "Rule: in the formal usted the pronoun is 'вы' and the question is 'Как вас зовут?'; with tú it would be 'Как тебя зовут?'.\nLike this: 'Как вас зовут?'" },
            options: ["вас", "тебя", "его", "её"],
          },
          {
            kind: "error",
            id: "l3-r3",
            sentenceRu: "Мы студент. (nosotros)",
            errorWord: "студент",
            fixWord: "студенты",
            explanation: { es: "Regla: «мы» es plural, así que el sustantivo también va en plural: «Мы студенты», no «Мы студент».\nAsí se ve: «Мы студенты.»", en: "Rule: 'мы' is plural, so the noun goes in the plural too: 'Мы студенты', not 'Мы студент'.\nLike this: 'Мы студенты.'" },
          },
          {
            kind: "translate",
            id: "l3-r4",
            es: "Nosotros somos amigos.",
            answer: "Мы друзья.",
            accept: ["Мы друзья.", "Мы друзья"],
            hint: { es: "Regla: «мы» es la primera persona del plural y «друзья» es el plural de «друг»: «Мы друзья».\nAsí se ve: «Мы друзья.»", en: "Rule: 'мы' is the first person plural and 'друзья' is the plural of 'друг': 'Мы друзья'.\nLike this: 'Мы друзья.'" },
            en: "We are friends.",
          },
          {
            kind: "match",
            id: "l3-r5",
            adjRu: "я",
            nounRu: "мой",
            gender: "m",
            gloss: { es: "vínculo: я → мой (yo → mi)", en: "link: я → мой (I → my)" },
          },
          {
            kind: "qa",
            id: "l3-r6",
            qRu: "Кто это? — Это мой друг. А как тебя зовут?",
            aRu: "Меня зовут Анна.",
            qGloss: { es: "¿Quién es? — Es mi amigo. ¿Y cómo te llamas tú?", en: "Who is this? — My friend. And what is your name?" },
            aGloss: { es: "Me llamo Ana.", en: "My name is Anna." },
          },
        ],
      },
      {
        id: "l3-ex-conj-a",
        title: { es: "Союз «А» (contrastivo) vs «И» (copulativo)", en: "Conjunction «А» (contrastive) vs «И» (copulative)" },
        desc: { es: "Distingue А (entre frases con cambio de tema / «¿y...?») de И (lista dentro de la frase).", en: "Distinguish А (between sentences with topic change / 'and...?') from И (list within the sentence)." },
        items: [
          {
            kind: "choice",
            id: "l3-a1",
            context: { es: "«Это Иван, ___ это Анна.» (contraste).", en: "'Это Иван, ___ это Анна.' (contrast)." },
            sentenceRu: "Это Иван, ___ это Анна.",
            sentence: { es: "Esto es Iván, ___ esto es Ana.", en: "This is Ivan, ___ this is Anna." },
            options: ["а", "и", "но", "или"],
            answer: "а",
            explanation: { es: "Regla: entre dos frases con cambio de tema va la conjunción contrastiva «а»; «и» solo une elementos dentro de una frase.\nAsí se ve: «Это Иван, а это Анна.»", en: "Rule: between two sentences with a topic change goes the contrastive conjunction 'а'; 'и' only joins elements within a sentence.\nLike this: 'Это Иван, а это Анна.'" },
          },
          {
            kind: "fill",
            id: "l3-a2",
            ruTemplate: "Иван ___ Анна тут (lista)",
            answer: "и",
            hint: { es: "Regla: es una lista dentro de la frase, así que los nombres se unen con la copulativa «и».\nAsí se ve: «Иван и Анна тут.»", en: "Rule: it is a list within the sentence, so the names are joined with the copulative 'и'.\nLike this: 'Иван и Анна тут.'" },
            options: ["и", "а", "но", "или"],
          },
          {
            kind: "error",
            id: "l3-a3",
            sentenceRu: "Это Иван, и это Анна.",
            errorWord: "и",
            fixWord: "а",
            explanation: { es: "Regla: entre dos frases «Это + nombre» con cambio de tema va «а»; «и» uniría elementos de una lista.\nAsí se ve: «Это Иван, а это Анна.»", en: "Rule: between two 'Это + name' sentences with a topic change goes 'а'; 'и' would join items of a list.\nLike this: 'Это Иван, а это Анна.'" },
          },
          {
            kind: "translate",
            id: "l3-a4",
            es: "¿Y usted?",
            answer: "А вас?",
            accept: ["А вас?", "А вас"],
            hint: { es: "Regla: «а» introduce «¿y usted?» en el diálogo, y con el trato formal el pronombre es «вас»: «А вас?».\nAsí se ve: «Меня зовут Иван. А вас?»", en: "Rule: 'а' introduces the 'and you?' follow-up in dialogue, and in the formal address the pronoun is 'вас': 'А вас?'.\nLike this: 'Меня зовут Иван. А вас?'" },
            en: "And you?",
          },
          {
            kind: "match",
            id: "l3-a5",
            adjRu: "мама и папа",
            nounRu: "и",
            gender: "m",
            gloss: { es: "lista dentro de la frase → И (no А)", en: "list within the sentence → И (not А)" },
          },
          {
            kind: "qa",
            id: "l3-a6",
            qRu: "А это кто?",
            aRu: "Это моя сестра.",
            qGloss: { es: "¿Y esta quién es?", en: "And who is this?" },
            aGloss: { es: "Es mi hermana.", en: "This is my sister." },
          },
        ],
      },
      {
        id: "l3-ex-family",
        title: { es: "Familia: vocabulario, género y posesivos", en: "Family: vocabulary, gender and possessives" },
        desc: { es: "Aplica los posesivos al vocabulario de la familia, respetando las excepciones: «папа», «дедушка» y «дядя» acaban en -а o -я pero son masculinos, así que llevan «мой» y no «моя».", en: "Apply possessives to family vocabulary, respecting the exceptions: 'папа', 'дедушка' and 'дядя' end in -а or -я but are masculine, so they take 'мой', not 'моя'." },
        items: [
          {
            kind: "choice",
            id: "l3-f1",
            context: { es: "«___ папа» (mi papá, -а pero varón).", en: "'___ папа' (my dad, -а but male)." },
            sentenceRu: "___ папа.",
            sentence: { es: "Mi papá.", en: "My dad." },
            options: ["мой", "моя", "моё", "мои"],
            answer: "мой",
            explanation: { es: "Regla: «папа» es un varón y acaba en -а, así que es masculino (excepción): «mi» delante de él es «мой».\nAsí se ve: «Это мой папа.»", en: "Rule: 'папа' is a male ending in -а, so it is masculine (an exception): 'my' before it is 'мой'.\nLike this: 'Это мой папа.'" },
          },
          {
            kind: "fill",
            id: "l3-f2",
            ruTemplate: "___ сестра (mi hermana, ж)",
            answer: "моя",
            hint: { es: "Regla: el posesivo concuerda con el sustantivo poseído: «сестра» es femenino, así que la forma de «mi» es «моя».\nAsí se ve: «Это моя сестра.»", en: "Rule: the possessive agrees with the possessed noun: 'сестра' is feminine, so the form of 'my' is 'моя'.\nLike this: 'Это моя сестра.'" },
            options: ["моя", "мой", "моё", "мои"],
          },
          {
            kind: "error",
            id: "l3-f3",
            sentenceRu: "Это моя дедушка.",
            errorWord: "моя",
            fixWord: "мой",
            explanation: { es: "Regla: «дедушка» es un varón y acaba en -а, así que es masculino (excepción): «mi» delante de él es «мой», no «моя».\nAsí se ve: «Это мой дедушка.»", en: "Rule: 'дедушка' is a male ending in -а, so it is masculine (an exception): 'my' before it is 'мой', not 'моя'.\nLike this: 'Это мой дедушка.'" },
          },
          {
            kind: "translate",
            id: "l3-f4",
            es: "Esta es su familia (de él).",
            answer: "Это его семья.",
            accept: ["Это его семья.", "Это его семья"],
            hint: { es: "Regla: «его» (de él) es invariable: no cambia aunque «семья» sea femenino.\nAsí se ve: «Это его семья.»", en: "Rule: 'его' (his) is invariable: it does not change even though 'семья' is feminine.\nLike this: 'Это его семья.'" },
            en: "This is his family.",
          },
          {
            kind: "match",
            id: "l3-f5",
            adjRu: "наш дядя",
            nounRu: "наш",
            gender: "m",
            gloss: { es: "«дядя» (tío) es varón y acaba en -я: es masculino (excepción), así que lleva «наш»", en: "'дядя' (uncle) is male and ends in -я: it is masculine (an exception), so it takes 'наш'" },
          },
          {
            kind: "qa",
            id: "l3-f6",
            qRu: "Кто это? — Это мой друг. А это его семья.",
            aRu: "Это его мама, его папа и его брат.",
            qGloss: { es: "¿Quién es? — Es mi amigo. Y esta es su familia.", en: "Who is this? — My friend. And this is his family." },
            aGloss: { es: "Son su madre, su padre y su hermano (de él).", en: "These are his mom, his dad and his brother." },
          },
        ],
      },
      {
        id: "l3-ex-mixed",
        title: { es: "Repaso mixto: posesivos + pronombres + А/И + familia", en: "Mixed review: possessives + pronouns + А/И + family" },
        desc: { es: "Preguntas variadas que combinan las cuatro piezas del Урок 3 (posesivos, pronombres, А/И, familia).", en: "Varied questions combining the four pieces of Lesson 3 (possessives, pronouns, А/И, family)." },
        items: [
          {
            kind: "choice",
            id: "l3-m1",
            context: { es: "«Это ___ друг?» (tu, informal).", en: "'Это ___ друг?' (your, informal)." },
            sentenceRu: "Это ___ друг?",
            sentence: { es: "¿Es tu amigo?", en: "Is this your friend?" },
            options: ["твой", "ваш", "наш", "мой"],
            answer: "твой",
            explanation: { es: "Regla: el posesivo de «ты» (tú, informal) es «твой»; el de «вы» (formal) sería «ваш».\nAsí se ve: «Это твой брат?»", en: "Rule: the possessive of 'ты' (informal tú) is 'твой'; the one of 'вы' (formal) would be 'ваш'.\nLike this: 'Это твой брат?'" },
          },
          {
            kind: "fill",
            id: "l3-m2",
            ruTemplate: "Это Иван, ___ это Анна. (contraste)",
            answer: "а",
            hint: { es: "Regla: entre dos frases «Это + nombre» con cambio de tema va «а»; «и» solo suma dentro de una frase.\nAsí se ve: «Это Иван, а это Анна.»", en: "Rule: between two 'Это + name' sentences with a topic change goes 'а'; 'и' only adds within a sentence.\nLike this: 'Это Иван, а это Анна.'" },
            options: ["а", "и", "но", "или"],
          },
          {
            kind: "error",
            id: "l3-m3",
            sentenceRu: "Это её брат, а это его сестра. (de ella / de ella)",
            errorWord: "его",
            fixWord: "её",
            explanation: { es: "Regla: la pista dice «de ella» en las dos partes, así que el posesivo es «её» en las dos; «его» significa «de él».\nAsí se ve: «Это её брат, а это её сестра.»", en: "Rule: the cue says 'hers' in both halves, so the possessive is 'её' in both; 'его' means 'his'.\nLike this: 'Это её брат, а это её сестра.'" },
          },
          {
            kind: "translate",
            id: "l3-m4",
            es: "Este es mi amigo. Y esta es su familia (de él): mamá, papá y hermano.",
            answer: "Это мой друг. А это его семья: мама, папа и брат.",
            accept: ["Это мой друг. А это его семья: мама, папа и брат.", "Это мой друг. А это его семья: мама, папа и брат", "Это мой друг, а это его семья: мама, папа и брат."],
            hint: { es: "Regla: «мой» concuerda con «друг» (masculino), «а» introduce el tema nuevo, «его» es invariable y la lista «мама, папа и брат» se une con «и».\nAsí se ve: «Это мой друг. А это его семья: мама, папа и брат.»", en: "Rule: 'мой' agrees with 'друг' (masculine), 'а' introduces the new topic, 'его' is invariable, and the list 'мама, папа и брат' is joined with 'и'.\nLike this: 'Это мой друг. А это его семья: мама, папа и брат.'" },
            en: "This is my friend. And this is his family: mom, dad and brother.",
          },
          {
            kind: "match",
            id: "l3-m5",
            adjRu: "мой папа",
            nounRu: "мой",
            gender: "m",
            gloss: { es: "«папа» es varón y acaba en -а: es masculino (excepción del Урок 2), así que lleva «мой»", en: "'папа' is male and ends in -а: it is masculine (the exception from Lesson 2), so it takes 'мой'" },
          },
          {
            kind: "qa",
            id: "l3-m6",
            qRu: "Это твой брат? А это чья сестра?",
            aRu: "Да, это мой брат. А это моя сестра.",
            qGloss: { es: "¿Es tu hermano? ¿Y de quién es esta hermana?", en: "Is this your brother? And whose sister is this?" },
            aGloss: { es: "Sí, es mi hermano. Y esta es mi hermana.", en: "Yes, my brother. And this is my sister." },
          },
        ],
      },
      {
        id: "l3-ex-frases",
        title: { es: "Compón frases", en: "Build sentences" },
        desc: { es: "Ordena las palabras y traduce frases enteras con lo que enseña la lección.", en: "Put the words in order and translate whole sentences with what the lesson teaches." },
        items: [
          {
            kind: "order",
            id: "l3-o1",
            words: ["Это", "мой", "друг"],
            sentence: { es: "Este es mi amigo.", en: "This is my friend." },
          },
          {
            kind: "order",
            id: "l3-o2",
            words: ["А", "это", "его", "семья"],
            sentence: { es: "Y esta es su familia (de él).", en: "And this is his family." },
          },
          {
            kind: "order",
            id: "l3-o3",
            words: ["Как", "тебя", "зовут"],
            sentence: { es: "¿Cómo te llamas? (tú)", en: "What is your name? (informal)" },
          },
          {
            kind: "order",
            id: "l3-o4",
            words: ["Это", "ваша", "мама"],
            sentence: { es: "Esta es su mamá (de usted).", en: "This is your mom (formal)." },
          },
          {
            kind: "translate",
            id: "l3-t1",
            es: "Este es mi amigo. Se llama Iván.",
            en: "This is my friend. His name is Ivan.",
            answer: "Это мой друг. Его зовут Иван.",
            accept: ["Это мой друг, его зовут Иван"],
            hint: { es: "Regla: «мой» concuerda con «друг» (masculino) y «его зовут» es la fórmula fija para decir el nombre de otra persona.\nAsí se ve: «Это мой друг. Его зовут Иван.»", en: "Rule: 'мой' agrees with 'друг' (masculine) and 'его зовут' is the fixed formula for giving someone's name.\nLike this: 'Это мой друг. Его зовут Иван.'" },
          },
          {
            kind: "translate",
            id: "l3-t2",
            es: "¿Y tú?",
            en: "And you? (informal)",
            answer: "А тебя?",
            hint: { es: "Regla: «а» introduce «¿y tú?» en el diálogo y en el tuteo informal el pronombre es «тебя»; el formal sería «А вас?».\nAsí se ve: «Меня зовут Анна. А тебя?»", en: "Rule: 'а' introduces the 'and you?' question in dialogue and in the informal tú the pronoun is 'тебя'; the formal one would be 'А вас?'.\nLike this: 'Меня зовут Анна. А тебя?'" },
          },
          {
            kind: "translate",
            id: "l3-t3",
            es: "Esta es mi familia.",
            en: "This is my family.",
            answer: "Это моя семья.",
            hint: { es: "Regla: «это» es invariable y «моя» es la forma femenina de «mi»: «семья» es femenino.\nAsí se ve: «Это моя семья.»", en: "Rule: 'это' is invariable and 'моя' is the feminine form of 'my': 'семья' is feminine.\nLike this: 'Это моя семья.'" },
          },
          {
            kind: "translate",
            id: "l3-t4",
            es: "Este es mi amigo, y esta es su hermana (de él).",
            en: "This is my friend, and this is his sister.",
            answer: "Это мой друг, а это его сестра.",
            accept: ["Это мой друг. А это его сестра"],
            hint: { es: "Regla: dos frases con tema nuevo se enlazan con «а», «это» es invariable y «его» no cambia aunque «сестра» sea femenino.\nAsí se ve: «Это мой друг, а это его сестра.»", en: "Rule: two sentences with a new topic are linked with 'а', 'это' is invariable and 'его' does not change even though 'сестра' is feminine.\nLike this: 'Это мой друг, а это его сестра.'" },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК ----------
  lessonTest: {
    title: { es: "Test — Урок 3: притяжательные (мой/твой/наш/ваш + его/её/их), pronombres personales y союз «А»", en: "Test — Lesson 3: possessives (мой/твой/наш/ваш + его/её/их), personal pronouns and conjunction «А»" },
    desc: {
      es: "Preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "Free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-13): identificación aislada ---
      { id: "l3-q1", difficulty: "easy", category: "posspron", prompt: { es: "«___ друг» (mi amigo, masculino).", en: "'___ друг' (my friend, masculine)." }, answer: "мой", trap: { es: "Regla: el posesivo concuerda con el sustantivo poseído: «mi» es el posesivo de «я» y «друг» es masculino, así que la forma es «мой».\nAsí se ve: «Это мой друг.»", en: "Rule: the possessive agrees with the possessed noun: 'mi' is the possessive of 'я' and 'друг' is masculine, so the form is 'мой'.\nLike this: 'Это мой друг.'" } },
      { id: "l3-q2", difficulty: "easy", category: "posspron", prompt: { es: "«___ книга» (mi libro, ж).", en: "'___ книга' (my book, feminine)." }, answer: "моя", trap: { es: "Regla: el posesivo concuerda con el sustantivo poseído: «книга» es femenino aunque «libro» sea masculino en español, así que la forma es «моя».\nAsí se ve: «Это моя книга.»", en: "Rule: the possessive agrees with the possessed noun: 'книга' is feminine even though 'libro' is masculine in Spanish, so the form is 'моя'.\nLike this: 'Это моя книга.'" } },
      { id: "l3-q3", difficulty: "easy", category: "posspron", prompt: { es: "«___ окно» (mi ventana, с).", en: "'___ окно' (my window, neuter)." }, answer: "моё", trap: { es: "Regla: el posesivo concuerda con el sustantivo poseído: «окно» acaba en -о y es neutro, así que la forma es «моё».\nAsí se ve: «Это моё окно.»", en: "Rule: the possessive agrees with the possessed noun: 'окно' ends in -о and is neuter, so the form is 'моё'.\nLike this: 'Это моё окно.'" } },
      { id: "l3-q4", difficulty: "easy", category: "posspron", prompt: { es: "«его» significa… (de él / de ella / de ellos).", en: "'его' means… (his / her / their)." }, answer: "de él", trap: { es: "Regla: «его» es el posesivo de «он»: significa «de él» y su forma no cambia nunca.\nAsí se ve: «su libro (de él) es его книга.»", en: "Rule: 'его' is the possessive of 'он': it means 'his' and its form never changes.\nLike this: 'su libro (de él) es его книга.'" },
      accept: ["his"]
      },
      { id: "l3-q5", difficulty: "easy", category: "posspron", prompt: { es: "«её» significa… (de él / de ella / de ellos).", en: "'её' means… (his / her / their)." }, answer: "de ella", trap: { es: "Regla: «её» es el posesivo de «она»: significa «de ella» y su forma no cambia nunca.\nAsí se ve: «su familia (de ella) es её семья.»", en: "Rule: 'её' is the possessive of 'она': it means 'her' and its form never changes.\nLike this: 'su familia (de ella) es её семья.'" },
      accept: ["her"]
      },
      { id: "l3-q6", difficulty: "easy", category: "pron1", prompt: { es: "¿Cómo se dice «yo» en ruso?", en: "How do you say 'I' in Russian?" }, answer: "я", trap: { es: "Regla: «yo» en ruso es «я», la primera persona del singular, escrita con una sola letra.\nAsí se ve: «Я студент.»", en: "Rule: 'I' in Russian is 'я', the first person singular, written with a single letter.\nLike this: 'Я студент.'" } },
      { id: "l3-q7", difficulty: "easy", category: "pron1", prompt: { es: "¿«ты» es formal o informal?", en: "Is 'ты' formal or informal?" }, answer: "informal", trap: { es: "Regla: «ты» es el tuteo informal; el trato formal de usted se hace con «вы».\nAsí se ve: «ты es informal (tú); вы es formal (usted).»", en: "Rule: 'ты' is the informal tú; the formal usted address uses 'вы'.\nLike this: 'ты es informal (tú); вы es formal (usted).'" } },
      { id: "l3-q8", difficulty: "easy", category: "pron1", prompt: { es: "¿Cómo se dice «nosotros»?", en: "How do you say 'we'?" }, answer: "мы", trap: { es: "Regla: «nosotros» en ruso es «мы», la primera persona del plural.\nAsí se ve: «Мы друзья.»", en: "Rule: 'we' in Russian is 'мы', the first person plural.\nLike this: 'Мы друзья.'" } },
      { id: "l3-q9", difficulty: "easy", category: "pron1", prompt: { es: "«вы» equivale a… (usted / ustedes / tú).", en: "'вы' equals… (usted / ustedes / tú)." }, answer: "usted/ustedes", trap: { es: "Regla: «вы» sirve para el usted formal y también para ustedes; el informal singular es «ты».\nAsí se ve: «вы es usted (formal) o ustedes (plural): Как вас зовут?»", en: "Rule: 'вы' covers both the formal usted and the plural ustedes; the informal singular is 'ты'.\nLike this: 'вы es usted (formal) o ustedes (plural): Как вас зовут?'" } },
      { id: "l3-q10", difficulty: "easy", category: "conj", prompt: { es: "«Это Иван, ___ это Анна.» (contraste entre dos frases).", en: "'Это Иван, ___ это Анна.' (contrast between two sentences)." }, answer: "а", trap: { es: "Regla: entre dos frases con cambio de tema va la conjunción contrastiva «а»; «и» une elementos dentro de una frase.\nAsí se ve: «Это Иван, а это Анна.»", en: "Rule: between two sentences with a topic change goes the contrastive conjunction 'а'; 'и' joins elements within a sentence.\nLike this: 'Это Иван, а это Анна.'" } },
      { id: "l3-q11", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «друг» (amigo)? (masculino, femenino o neutro)", en: "Gender of 'друг' (friend)? (masculine, feminine or neuter)" }, answer: "м", accept: ["m", "masculino", "masculine"], trap: { es: "Regla: «друг» acaba en consonante, así que es masculino.\nAsí se ve: «Это мой друг.»", en: "Rule: 'друг' ends in a consonant, so it is masculine.\nLike this: 'Это мой друг.'" } },
      { id: "l3-q12", difficulty: "easy", category: "eto", prompt: { es: "Traduce: «Este es mi amigo.»", en: "Translate: 'This is my friend.'" }, answer: "Это мой друг.", accept: ["Это мой друг.", "Это мой друг"], trap: { es: "Regla: las frases de presentación empiezan con «это», que es invariable, y «mi» delante de un sustantivo masculino es «мой».\nAsí se ve: «Это мой друг.»", en: "Rule: presentation sentences start with 'это', which is invariable, and 'my' before a masculine noun is 'мой'.\nLike this: 'Это мой друг.'" } },
    { id: "l3-q12c", difficulty: "easy", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Это наш папа.", words: ["Это", "наш", "папа"], trap: { es: "Regla: el posesivo concuerda con el sustantivo poseído: «папа» es un varón en -а, así que es masculino y «nuestro» delante de él es «наш».\nAsí se ve: «Это наш папа.»", en: "Rule: the possessive agrees with the possessed noun: 'папа' is a male ending in -а, so it is masculine and 'our' before it is 'наш'.\nLike this: 'Это наш папа.'" } },
      // --- MEDIO (14-28): completar / traducir corto ---
      { id: "l3-q13", difficulty: "medium", category: "posspron", prompt: { es: "«___ брат» (nuestro hermano, masculino).", en: "'___ брат' (our brother, masculine)." }, answer: "наш", trap: { es: "Regla: «nuestro» es el posesivo de «мы», y delante de un sustantivo masculino como «брат» la forma es «наш».\nAsí se ve: «Это наш сын.»", en: "Rule: 'our' is the possessive of 'мы', and before a masculine noun like 'брат' the form is 'наш'.\nLike this: 'Это наш сын.'" } },
      { id: "l3-q14", difficulty: "medium", category: "posspron", prompt: { es: "«___ сестра» (nuestra hermana, ж).", en: "'___ сестра' (our sister, feminine)." }, answer: "наша", trap: { es: "Regla: «nuestra» es la forma femenina de «наш»: «сестра» es femenino, así que delante de él va «наша».\nAsí se ve: «Это наша дочь.»", en: "Rule: 'nuestra' is the feminine form of 'наш': 'сестра' is feminine, so 'наша' goes before it.\nLike this: 'Это наша дочь.'" } },
      { id: "l3-q15", difficulty: "medium", category: "posspron", prompt: { es: "«___ окно» (tu ventana, с, informal).", en: "'___ окно' (your window, neuter, informal)." }, answer: "твоё", trap: { es: "Regla: «tu» es el posesivo de «ты», y delante de un sustantivo neutro como «окно» la forma es «твоё»; el formal sería «ваше».\nAsí se ve: «Это твоё окно.»", en: "Rule: 'your' (informal) is the possessive of 'ты', and before a neuter noun like 'окно' the form is 'твоё'; the formal one would be 'ваше'.\nLike this: 'Это твоё окно.'" } },
      { id: "l3-q16", difficulty: "medium", category: "posspron", prompt: { es: "«их» significa… (de él / de ella / de ellos).", en: "'их' means… (his / her / their)." }, answer: "de ellos", trap: { es: "Regla: «их» es el posesivo de «они»: significa «de ellos» y su forma no cambia nunca.\nAsí se ve: «su casa (de ellos) es их дом.»", en: "Rule: 'их' is the possessive of 'они': it means 'their' and its form never changes.\nLike this: 'su casa (de ellos) es их дом.'" },
      accept: ["their"]
      },
      { id: "l3-q17", difficulty: "medium", category: "posspron", prompt: { es: "«его книга» (libro ж) — ¿«его» cambia de forma?", en: "'его книга' (feminine noun) — does 'его' change form?" }, answer: "no", trap: { es: "Regla: его/её/их son invariables: delante de un sustantivo femenino como «книга», «его» se queda igual.\nAsí se ve: «его no cambia: Это его книга.»", en: "Rule: 'его/её/их' are invariable: before a feminine noun like 'книга', 'его' stays the same.\nLike this: 'его no cambia: Это его книга.'" } },
      { id: "l3-q18", difficulty: "medium", category: "pron1", prompt: { es: "Vínculo posesivo: «я» → ___ (mi).", en: "Possessive link: 'я' → ___ (my)." }, answer: "мой", trap: { es: "Regla: el vínculo es directo: el posesivo de «я» es «мой».\nAsí se ve: «Это мой друг.»", en: "Rule: the link is direct: the possessive of 'я' is 'мой'.\nLike this: 'Это мой друг.'" } },
      { id: "l3-q19", difficulty: "medium", category: "pron1", prompt: { es: "Vínculo posesivo: «мы» → ___ (nuestro).", en: "Possessive link: 'мы' → ___ (our)." }, answer: "наш", trap: { es: "Regla: el vínculo es directo: el posesivo de «мы» es «наш»; «мой» es el de «я».\nAsí se ve: «Это наш папа.»", en: "Rule: the link is direct: the possessive of 'мы' is 'наш'; 'мой' belongs to 'я'.\nLike this: 'Это наш папа.'" } },
      { id: "l3-q20", difficulty: "medium", category: "pron3", prompt: { es: "Vínculo posesivo: «он» → ___ (de él).", en: "Possessive link: 'он' → ___ (his)." }, answer: "его", trap: { es: "Regla: el posesivo de «он» es «его» y es invariable: una sola forma para cualquier sustantivo.\nAsí se ve: «Это его друг.»", en: "Rule: the possessive of 'он' is 'его' and it is invariable: a single form for any noun.\nLike this: 'Это его друг.'" } },
      { id: "l3-q21", difficulty: "medium", category: "conj", prompt: { es: "Traduce: «Esto es Iván, y esto es Ana.»", en: "Translate: 'This is Ivan, and this is Anna.'" }, answer: "Это Иван, а это Анна.", accept: ["Это Иван, а это Анна.", "Это Иван, а это Анна", "Это Иван,а это Анна."], trap: { es: "Regla: entre dos frases «Это + nombre» con cambio de tema va «а», no «и».\nAsí se ve: «Это Иван, а это Анна.»", en: "Rule: between two 'Это + name' sentences with a topic change goes 'а', not 'и'.\nLike this: 'Это Иван, а это Анна.'" } },
      { id: "l3-q22", difficulty: "medium", category: "conj", prompt: { es: "Traduce: «Iván y Ana.» (lista).", en: "Translate: 'Ivan and Anna.' (list)." }, answer: "Иван и Анна", accept: ["Иван и Анна", "Иван и Анна."], trap: { es: "Regla: en una lista dentro de la frase los nombres se unen con «и», no con «а».\nAsí se ve: «Иван и Анна тут.»", en: "Rule: in a list within the sentence, names are joined with 'и', not 'а'.\nLike this: 'Иван и Анна тут.'" } },
      { id: "l3-q23", difficulty: "medium", category: "eto", prompt: { es: "Traduce: «Y esta es su familia (de él).»", en: "Translate: 'And this is his family.'" }, answer: "А это его семья.", accept: ["А это его семья.", "А это его семья", "А это его семья."], trap: { es: "Regla: «а» presenta el tema nuevo, «это» no cambia y «его» (de él) no varía aunque «семья» sea femenino.\nAsí se ve: «А это его семья.»", en: "Rule: 'а' presents the new topic, 'это' does not change and 'его' (his) stays the same even though 'семья' is feminine.\nLike this: 'А это его семья.'" } },
      { id: "l3-q24", difficulty: "medium", category: "eto", prompt: { es: "Traduce: «Este es mi amigo. Se llama Iván.»", en: "Translate: 'This is my friend. His name is Ivan.'" }, answer: "Это мой друг. Его зовут Иван.", accept: ["Это мой друг. Его зовут Иван.", "Это мой друг. Его зовут Иван", "Это мой друг, его зовут Иван."], trap: { es: "Regla: «это» es invariable, «мой» concuerda con «друг» (masculino) y «его зовут» es la fórmula fija para decir el nombre.\nAsí se ve: «Это мой друг. Его зовут Иван.»", en: "Rule: 'это' is invariable, 'мой' agrees with 'друг' (masculine), and 'его зовут' is the fixed formula for giving a name.\nLike this: 'Это мой друг. Его зовут Иван.'" } },
      { id: "l3-q25", difficulty: "medium", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Это мой друг.", accept: ["Это мой друг.", "Это мой друг"], words: ["Это", "мой", "друг."], trap: { es: "Regla: el orden normal es «это» más posesivo más sustantivo, y «мой» es la forma masculina que concuerda con «друг».\nAsí se ve: «Это мой друг.»", en: "Rule: the normal order is 'это' plus possessive plus noun, and 'мой' is the masculine form agreeing with 'друг'.\nLike this: 'Это мой друг.'" } },
      { id: "l3-q26", difficulty: "medium", category: "greeting", prompt: { es: "Traduce el seguimiento: «¿Y usted?»", en: "Translate the follow-up: 'And you?'" }, answer: "А вас?", accept: ["А вас?", "А вас"], trap: { es: "Regla: «а» introduce «¿y usted?» en el diálogo, y con el trato formal de usted el pronombre es «вас».\nAsí se ve: «Меня зовут Иван. А вас?»", en: "Rule: 'а' introduces the 'and you?' follow-up in dialogue, and in the formal usted the pronoun is 'вас'.\nLike this: 'Меня зовут Иван. А вас?'" } },
    { id: "l3-q26c", difficulty: "medium", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Это мой друг, а это его семья.", words: ["Это", "мой", "друг", "а", "это", "его", "семья"], trap: { es: "Regla: «а» presenta el segundo tema, «это» es invariable y «его» no cambia aunque «семья» sea femenino.\nAsí se ve: «Это мой друг, а это его семья.»", en: "Rule: 'а' presents the second topic, 'это' is invariable, and 'его' does not change even though 'семья' is feminine.\nLike this: 'Это мой друг, а это его семья.'" } },
      // --- DIFÍCIL (29-37): frases multi-pieza / mini-diálogo ---
      { id: "l3-q27", difficulty: "hard", category: "posspron", prompt: { es: "«___ папа» (mi papá, -а pero varón).", en: "'___ папа' (my dad, -а but male)." }, answer: "мой", trap: { es: "Regla: «папа» es un varón y acaba en -а, así que es masculino (excepción): «mi» delante de él es «мой», no «моя».\nAsí se ve: «Это мой папа.»", en: "Rule: 'папа' is a male ending in -а, so it is masculine (an exception): 'my' before it is 'мой', not 'моя'.\nLike this: 'Это мой папа.'" } },
      { id: "l3-q28", difficulty: "hard", category: "pron3", prompt: { es: "Vínculo posesivo: «она» → ___ (de ella).", en: "Possessive link: 'она' → ___ (her)." }, answer: "её", trap: { es: "Regla: el posesivo de «она» es «её» y es invariable: «её друг» se queda igual aunque «друг» sea masculino.\nAsí se ve: «Это её брат.»", en: "Rule: the possessive of 'она' is 'её' and it is invariable: 'её друг' stays the same even though 'друг' is masculine.\nLike this: 'Это её брат.'" } },
      { id: "l3-q29", difficulty: "hard", category: "pron1", prompt: { es: "«Это ___ друг?» (¿Es su amigo?, formal, usted).", en: "'Это ___ друг?' (Is this your friend?, formal, usted)." }, answer: "ваш", trap: { es: "Regla: para el trato formal de usted el posesivo es «ваш»; el informal de tú sería «твой».\nAsí se ve: «Это ваш друг?»", en: "Rule: for the formal usted the possessive is 'ваш'; the informal tú one would be 'твой'.\nLike this: 'Это ваш друг?'" } },
      { id: "l3-q30", difficulty: "hard", category: "conj", prompt: { es: "Traduce: «Este es mi amigo, y este es su hermano (de él).»", en: "Translate: 'This is my friend, and this is his brother.'" }, answer: "Это мой друг, а это его брат.", accept: ["Это мой друг, а это его брат.", "Это мой друг, а это его брат", "Это мой друг. А это его брат."], trap: { es: "Regla: dos frases con cambio de tema se enlazan con «а»; «его» (de él) es invariable y «брат» es masculino.\nAsí se ve: «Это мой друг, а это его брат.»", en: "Rule: two sentences with a topic change are linked with 'а'; 'его' (his) is invariable and 'брат' is masculine.\nLike this: 'Это мой друг, а это его брат.'" } },
      { id: "l3-q31", difficulty: "hard", category: "eto", prompt: { es: "Traduce el mini-diálogo: «—¿Quién es? —Es mi amigo. Se llama Iván. Y esta es su familia.»", en: "Translate the mini-dialogue: '—Who is this? —My friend. His name is Ivan. And this is his family.'" }, answer: "—Кто это? — Это мой друг. Его зовут Иван. А это его семья.", accept: ["—Кто это? — Это мой друг. Его зовут Иван. А это его семья.", "Кто это? Это мой друг. Его зовут Иван. А это его семья.", "—Кто это? — Это мой друг. Его зовут Иван. А это его семья."], trap: { es: "Regla: se pregunta con «Кто это?» y se responde encadenando «это» más posesivo, la fórmula «его зовут» y el tema nuevo con «а» más «его» invariable.\nAsí se ve: «—Кто это? — Это мой друг. Его зовут Иван. А это его семья.»", en: "Rule: the question is 'Кто это?' and the answer chains 'это' plus a possessive, the formula 'его зовут', and the new topic with 'а' plus invariable 'его'.\nLike this: '—Кто это? — Это мой друг. Его зовут Иван. А это его семья.'" } },
      { id: "l3-q32", difficulty: "hard", category: "gender", prompt: { es: "¿Género de «семья» (familia)? (masculino, femenino o neutro)", en: "Gender of 'семья' (family)? (masculine, feminine or neuter)" }, answer: "ж", accept: ["f", "femenino", "feminine"], trap: { es: "Regla: «семья» acaba en -я y es femenino: «моя семья» o «его семья».\nAsí se ve: «Это его семья.»", en: "Rule: 'семья' ends in -я and is feminine: 'моя семья' or 'его семья'.\nLike this: 'Это его семья.'" } },
      { id: "l3-q33", difficulty: "hard", category: "pron3", prompt: { es: "Vínculo posesivo: «они» → ___ (de ellos).", en: "Possessive link: 'они' → ___ (their)." }, answer: "их", trap: { es: "Regla: el posesivo de «они» es «их» y es invariable: «их дом», «их семья» y «их дети» se quedan igual.\nAsí se ve: «Это их дети.»", en: "Rule: the possessive of 'они' is 'их' and it is invariable: 'их дом', 'их семья' and 'их дети' stay the same.\nLike this: 'Это их дети.'" } },
      { id: "l3-q35", difficulty: "hard", category: "eto", prompt: { es: "Traduce la presentación completa: «Este es mi amigo. Se llama Iván. Y esta es su familia: mamá, papá y hermano. ¿Y usted?»", en: "Translate the full presentation: 'This is my friend. His name is Ivan. And this is his family: mom, dad and brother. And you?'" }, answer: "Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат. А вас?", accept: ["Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат. А вас?", "Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат. А вас", "Это мой друг. Его зовут Иван, а это его семья: мама, папа и брат. А вас?"], trap: { es: "Regla: la presentación se encadena: «это» invariable más «мой» (masculino), la fórmula «его зовут», el tema nuevo con «а», «его» invariable, la lista con «и» y el cierre «А вас?».\nAsí se ve: «Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат. А вас?»", en: "Rule: the presentation is chained: invariable 'это' plus 'мой' (masculine), the formula 'его зовут', the new topic with 'а', invariable 'его', the list with 'и', and the closing 'А вас?'.\nLike this: 'Это мой друг. Его зовут Иван. А это его семья: мама, папа и брат. А вас?'" } },
      { id: "l3-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "А это его семья.", accept: ["А это его семья.", "А это его семья"], words: ["А", "это", "его", "семья."], trap: { es: "Regla: el tema nuevo va con «а», «это» no cambia y «его» (de él) no varía aunque «семья» sea femenino.\nAsí se ve: «А это его семья.»", en: "Rule: the new topic goes with 'а', 'это' does not change and 'его' (his) stays the same even though 'семья' is feminine.\nLike this: 'А это его семья.'" } },
    ],
  },
};
