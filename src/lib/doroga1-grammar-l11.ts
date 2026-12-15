import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE II · УРОК 11 — «Ты прочитал книгу? Сколько сейчас времени?»
//  PDF: «Дорога в Россию 1», Урок 10 (pág. 199 del libro).
//  Грамматический материал del урок (verbatim del índice del PDF):
//    • Виды глагола: НСВ (несовершенный вид) vs СВ (совершенный вид).
//      НСВ = proceso / duración / hábito (читал — leía / estaba leyendo).
//      СВ  = resultado / acción completada (прочитал — leyó y terminó).
//    • Образование СВ: prefijos (на-, про-, вы-, по-, с-, за-), sufijos
//      (-и-/-ить), cambios vocálicos (собирать→собрать) y suppletivos
//      (говорить→сказать, брать→взять, есть→съесть).
//    • Pasado de СВ: -л / -ла / -ло / -ли (прочитал / прочитала /
//      прочитало / прочитали) — concordancia de género con el sujeto.
//    • уже / ещё не + СВ pasado: «Я уже прочитал» (ya leí) /
//      «Я ещё не прочитал» (todavía no leí).
//    • Который час? / Сколько сейчас времени? — la hora: час / два часа
//      / пять часов (gen. sg. tras 2-4, gen. pl. tras 5+); половина (пол)
//      + ordinal genitivo (полвторого = 1:30); четверть (четверть
//      третьего = 2:15); без (без четверти три = 2:45); части del día
//      en genitivo (утра / дня / вечера / ночи).
//  Mismo nivel y estructura que L7 / L8 / L9 / L10 (5 subCards,
//  4 fórmulas, síntesis con algoritmo + formulaBlock + 4 buildChains,
//  6 temas de ejercicios mixtos y lessonTest de 35 preguntas).
//  NOTA: continúa el hilo del pasado: Урок 9 introdujo был/была y el
//  pasado de НСВ; Урок 11 añade el aspecto perfectivo СВ (el resultado)
//  y la lectura del reloj. La teoría de apoyo (EXTRA) trae «виды
//  глаголов» completo, y la sección de Teoría de la app contiene
//  «aspect-formation» y «numbers-time».
// ============================================================

export const L11_MODULE: DorogaModule = {
  id: "l11",
  book: 1,
  lesson: 11,
  fase: "II",
  urokTitleRu: "Ты прочитал книгу? Сколько сейчас времени?",
  urokTitleEs: "¿Terminaste de leer el libro? ¿Qué hora es ahora?",
  skill: {
    es: "Distinguir el aspecto perfectivo СВ (прочитал, написал) del imperfectivo НСВ (читал, писал).\nFormar el pasado de СВ: -л/-ла/-ло/-ли.\nUsar уже / ещё не.\nDecir la hora: час / два часа / пять часов, половина, четверть, без + parte del día en genitivo.",
    en: "Distinguish the perfective aspect СВ (прочитал, написал) from the imperfective НСВ (читал, писал).\nForm the СВ past: -л/-ла/-ло/-ли.\nUse уже / ещё не.\nTell the time: час / два часа / пять часов, половина, четверть, без + part of day in genitive.",
  },
  requires: ["l7", "l8", "l9", "l10"], // adjetivos (L7), conjugación (L8), pasado НСВ (L9), instrumental tiempo (L10)

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    /* __L11_SUBCARDS__ */
    // ---- 1.1 Виды глагола: НСВ vs СВ (proceso vs resultado) ----
    {
      id: "l11-aspect",
      ruleStructured: {
        lead: { es: "Casi cada verbo ruso tiene DOS aspectos: НСВ (несовершенный вид, el proceso) y СВ (совершенный вид, el resultado). НСВ mira la acción en curso o habitual; СВ mira el punto final, el logro.", en: "Almost every Russian verb has TWO aspects: НСВ (imperfective, the process) and СВ (perfective, the result). НСВ looks at the action in progress or habitual; СВ looks at the endpoint, the achievement." },
        points: [
          { tag: { es: "НСВ", en: "НСВ" }, text: { es: "несовершенный вид = proceso, duración, hábito, simultaneidad: читать (leer — en curso), делать (hacer), писать (escribir), есть (comer)", en: "imperfective = process, duration, habit, simultaneity: читать (read — ongoing), делать (do), писать (write), есть (eat)" } },
          { tag: { es: "СВ", en: "СВ" }, text: { es: "совершенный вид = resultado, acción completada, puntual, secuencia: прочитать (leer hasta el final), сделать (haber hecho), написать (haber escrito), съесть (comer entero)", en: "perfective = result, completed action, punctual, sequence: прочитать (read to the end), сделать (have done), написать (have written), съесть (eat up)" } },
          { tag: { es: "pregunta clave", en: "key question" }, text: { es: "«¿La acción tiene un límite / un resultado alcanzado?» → СВ. «¿Se describe el proceso sin importar el final?» → НСВ.", en: "'Does the action have a limit / an achieved result?' → СВ. 'Does it describe the process regardless of the end?' → НСВ." } },
          { tag: { es: "pasado", en: "past" }, text: { es: "читал = leía / estuve leyendo (НСВ); прочитал = leyó y terminó (СВ). Es la diferencia clave del Урок 11.", en: "читал = was reading / used to read (НСВ); прочитал = read and finished (СВ). This is the key contrast of Lesson 11." } },
          { tag: { es: "presente", en: "present" }, text: { es: "Solo НСВ tiene presente: «Я читаю» (ahora). СВ no existe en presente: se usa el futuro simple (Я прочитаю — leeré / habré leído), que se verá en Урок 13.", en: "Only НСВ has a present: 'Я читаю' (now). СВ has no present: it uses the simple future (Я прочитаю — I will read), seen in Lesson 13." } },
          { tag: { es: "tronco común", en: "shared root" }, text: { es: "Los dos comparten la raíz: читать / прочитать, делать / сделать. La diferencia es un prefijo o un sufijo, no la raíz entera (salvo supletivos).", en: "Both share the root: читать / прочитать, делать / сделать. The difference is a prefix or suffix, not the whole root (except suppletives)." } },
        ],
      },
      title: {
        es: "Виды глагола: НСВ (proceso) vs СВ (resultado)",
        en: "Verb aspects: НСВ (process) vs СВ (result)",
      },
      rule: {
        es: "El ruso reparte casi cada verbo en DOS aspectos. El НСВ (несовершенный вид, «no perfeccionado») describe la acción como proceso, duración, costumbre o acción simultánea a otra: «Я читал книгу» = yo leía el libro (estuve leyendo, sin decir si terminé). El СВ (совершенный вид, «perfeccionado») describe la acción como un punto, un resultado alcanzado o un evento en secuencia: «Я прочитал книгу» = yo leí el libro (y lo terminé). La pregunta clave para elegir es: «¿hay un límite, un resultado concreto?» → СВ; «¿se describe el proceso en sí?» → НСВ. En pasado, la diferencia es nítida: «читал» puede no haber acabado, «прочитал» siempre acabó. Importante: el СВ no tiene presente — «Я прочитаю» es futuro (Урок 13); el presente solo existe en НСВ («Я читаю» = ahora estoy leyendo). Los dos aspectos comparten la raíz y se diferencian por un prefijo (про-, на-, вы-, с-), un sufijo (-и-/-ить) o un cambio vocálico; unos pocos cambian la raíz entera (говорить → сказать).",
        en: "Russian splits almost every verb into TWO aspects. The НСВ (imperfective, 'not perfected') describes the action as process, duration, custom or an action simultaneous with another: 'Я читал книгу' = I was reading the book (was reading it, without saying whether I finished). The СВ (perfective, 'perfected') describes the action as a point, an achieved result or an event in sequence: 'Я прочитал книгу' = I read the book (and finished it). The key question to choose is: 'is there a limit, a concrete result?' → СВ; 'is the process itself described?' → НСВ. In the past the difference is sharp: 'читал' may not have finished, 'прочитал' always did. Important: СВ has no present — 'Я прочитаю' is future (Lesson 13); only НСВ has a present ('Я читаю' = I am reading now). The two aspects share the root and differ by a prefix (про-, на-, вы-, с-), a suffix (-и-/-ить) or a vowel change; a few change the whole root (говорить → сказать).",
      },
      why: {
        es: "El español marca este mismo contraste en sus TIEMPOS, no en la raíz del verbo. Tú ya dices «leía el libro toda la tarde» (imperfecto = proceso, duración, en curso) y «leí el libro en una tarde» (indefinido = cerrado, completado). El НСВ ruso «читал» es tu «leía» y el СВ ruso «прочитал» es tu «leí»: mismo corte cognitivo, misma decisión del hablante — ¿describo el hacer o el hecho? El español une ambos en un verbo «leer» y elige el tiempo; el ruso guarda un tiempo (el pasado -л) y elige la forma del verbo (читать vs прочитать). La pregunta aspectual «¿proceso o resultado?» es la misma que respondes cada vez que eliges entre imperfecto e indefinido.\n\nPor eso «Я читал книгу» y «Я прочитал книгу» no se confunden, igual que «leía» y «leí»: el СВ (прочитал) cierra la acción como el indefinido; el НСВ (читал) la deja abierta como el imperfecto. Y por eso «¿terminaste?» pide СВ (¿прочитал?) y «¿has leído alguna vez?» pide НСВ (читал?): son «¿leíste y acabaste?» frente a «¿leías en algún momento?».",
        en: "Spanish marks this same contrast in its TENSES, not in the verb root. You already say 'leía el libro toda la tarde' (imperfecto = process, duration, in progress) and 'leí el libro en una tarde' (indefinido = closed, completed). The Russian НСВ 'читал' is your 'leía' and the Russian СВ 'прочитал' is your 'leí': same cognitive cut, same speaker decision — am I describing the doing, or the done? Spanish folds both into one verb 'leer' and picks the tense; Russian keeps one tense (the past -л) and picks the verb form (читать vs прочитать). The aspect question 'process or result?' is the same question you answer every time you choose between imperfecto and indefinido.\n\nThat is why 'Я читал книгу' and 'Я прочитал книгу' don't get confused, just as 'leía' and 'leí' don't: the СВ (прочитал) closes the action like the indefinido; the НСВ (читал) leaves it open like the imperfecto. And that is why 'did you finish?' takes СВ (прочитал?) and 'have you ever read it?' takes НСВ (читал?): they are 'did you read and finish?' vs 'were you reading at some point?'.",
      },
      table: {
        caption: {
          es: "Pares aspectuales НСВ ↔ СВ (proceso ↔ resultado)",
          en: "Aspectual pairs НСВ ↔ СВ (process ↔ result)",
        },
        headers: [
          { es: "НСВ (proceso)", en: "НСВ (process)" },
          { es: "СВ (resultado)", en: "СВ (result)" },
          { es: "glosa", en: "gloss" },
        ],
        rows: [
          { label: { es: "leer", en: "read" }, cells: ["читать", "прочитать", "leer → leer hasta el final"] },
          { label: { es: "hacer", en: "do" }, cells: ["делать", "сделать", "hacer → haber hecho"] },
          { label: { es: "escribir", en: "write" }, cells: ["писать", "написать", "escribir → haber escrito"] },
          { label: { es: "mirar", en: "look" }, cells: ["смотреть", "посмотреть", "mirar → echar un vistazo"] },
          { label: { es: "preparar", en: "prepare" }, cells: ["готовить", "приготовить", "preparar → haber preparado"] },
          { label: { es: "estudiar", en: "study" }, cells: ["учить", "выучить", "estudiar → aprender de memoria"] },
          { label: { es: "decidir", en: "decide" }, cells: ["решать", "решить", "decidir → haber decidido"] },
          { label: { es: "decir", en: "say" }, cells: ["говорить", "сказать", "hablar → decir un acto (suppletivo)"] },
          { label: { es: "tomar", en: "take" }, cells: ["брать", "взять", "tomar (habitual) → tomar una vez (suppletivo)"] },
          { label: { es: "comer", en: "eat" }, cells: ["есть", "съесть", "comer → comer entero"] },
        ],
      },
      examples: [
        { ru: "Я читал книгу весь вечер. (НСВ)", es: "Estuve leyendo el libro toda la tarde. (proceso)", en: "I was reading the book all evening. (process)" },
        { ru: "Я прочитал книгу за вечер. (СВ)", es: "Leí el libro en una tarde. (resultado: lo terminé)", en: "I read the book in an evening. (result: I finished it)" },
        { ru: "Она писала письмо. (НСВ)", es: "Ella escribía una carta. (en curso)", en: "She was writing a letter. (in progress)" },
        { ru: "Она написала письмо. (СВ)", es: "Ella escribió una carta. (la terminó)", en: "She wrote a letter. (she finished it)" },
        { ru: "Что ты делал вчера? — Я смотрел фильм. (НСВ)", es: "¿Qué hacías ayer? — Veía una película. (proceso)", en: "What were you doing yesterday? — I was watching a film. (process)" },
        { ru: "Ты прочитал книгу? — Да, прочитал. (СВ)", es: "¿Terminaste de leer el libro? — Sí, lo terminé. (resultado)", en: "Did you finish reading the book? — Yes, I finished it. (result)" },
      ],
      microCheck: [
        {
          prompt: { es: "Elige el aspecto: «Leí el libro y lo terminé».", en: "Pick the aspect: 'I read the book and finished it'." },
          ru: "Я ___ книгу. (terminé)",
          options: ["прочитал", "читал", "читаю", "прочитаю"],
          answer: "прочитал",
          explanation: { es: "Resultado alcanzado → СВ: прочитал.", en: "Achieved result → СВ: прочитал." },
          trap: { es: "Trampa: «читал» (НСВ) no dice si terminaste; «прочитаю» es futuro. Solo «прочитал» cierra la acción en pasado.", en: "Trap: 'читал' (НСВ) doesn't say whether you finished; 'прочитаю' is future. Only 'прочитал' closes the action in the past." },
        },
        {
          prompt: { es: "Elige el aspecto: «Estuve leyendo toda la tarde».", en: "Pick the aspect: 'I was reading all evening'." },
          ru: "Я ___ книгу весь вечер.",
          options: ["читал", "прочитал", "читаю", "прочитаю"],
          answer: "читал",
          explanation: { es: "Proceso, duración (весь вечер) → НСВ: читал.", en: "Process, duration (весь вечер) → НСВ: читал." },
          trap: { es: "Trampa: «весь вечер» marca duración → НСВ; «прочитал» cerraría la acción, contradictoria con «toda la tarde».", en: "Trap: 'весь вечер' marks duration → НСВ; 'прочитал' would close the action, contradicting 'all evening'." },
        },
        {
          prompt: { es: "Completa: «Ella escribió (terminó) la carta».", en: "Complete: 'She wrote (finished) the letter'." },
          ru: "Она ___ письмо.",
          options: ["написала", "писала", "пишет", "напишет"],
          answer: "написала",
          explanation: { es: "СВ de писать → написать (prefijo на-); f → написала.", en: "СВ of писать → написать (prefix на-); f → написала." },
          trap: { es: "Trampa: «писала» es НСВ (proceso); «напишет» es futuro СВ. Solo «написала» es pasado СВ.", en: "Trap: 'писала' is НСВ (process); 'напишет' is future СВ. Only 'написала' is past СВ." },
        },
        {
          prompt: { es: "Completa: «¿Has leído el libro alguna vez?».", en: "Complete: 'Have you ever read the book?'." },
          ru: "Ты ___ эту книгу? (algún día)",
          options: ["читал", "прочитал", "читаешь", "прочитаешь"],
          answer: "читал",
          explanation: { es: "Pregunta de experiencia («algún día») → НСВ: читал. No pregunta si terminaste ahora.", en: "Experience question ('ever') → НСВ: читал. It doesn't ask whether you finished it now." },
          trap: { es: "TRAMPA: «прочитал» pregunta por el resultado de hoy; «читал» pregunta por la experiencia en general. El español «has leído» es ambiguo y calca mal.", en: "TRAP: 'прочитал' asks about today's result; 'читал' asks about general experience. Spanish 'has leído' is ambiguous and calques poorly." },
        },
        {
          prompt: { es: "Completa con el verbo «делать».", en: "Complete with the verb 'делать' (to do)." },
          ru: "Я ___ уроки. (terminé)",
          options: ["сделал", "делал", "делаю", "сделаю"],
          answer: "сделал",
          explanation: { es: "СВ de делать → сделать (prefijo с-); m → сделал.", en: "СВ of делать → сделать (prefix с-); m → сделал." },
          trap: { es: "Trampa: el prefijo es с- (consonante sola), no «сделал/сделать» mal cortado; «делал» es НСВ.", en: "Trap: the prefix is с- (a single consonant), not a mis-split 'сделал'; 'делал' is НСВ." },
        },
        {
          prompt: { es: "Completa con «comer».", en: "Complete with 'to eat'." },
          ru: "Он ___ яблоко. (entero)",
          options: ["съел", "ел", "ест", "съест"],
          answer: "съел",
          explanation: { es: "СВ de есть → съесть (prefijo с-); m → съел.", en: "СВ of есть → съесть (prefix с-); m → съел." },
          trap: { es: "Trampa: «ел» es НСВ (comía); «съест» es futuro. El perfectivo pasado es съел (с- + -ел).", en: "Trap: 'ел' is НСВ (was eating); 'съест' is future. The perfective past is съел (с- + -ел)." },
        },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "aspect-formation",
        anchor: "aspect-formation-prefixes",
        label: { es: "Formación de pares aspectuales (НСВ/СВ) en Teoría", en: "Formation of aspectual pairs (НСВ/СВ) in Theory" },
      },
    },

    /* __L11_SC2__ */
    // ---- 1.2 Образование СВ: prefijos, sufijos y suppletivos ----
    {
      id: "l11-perf-formation",
      ruleStructured: {
        lead: { es: "El СВ se forma sobre el НСВ de tres maneras: (1) PREFIJO — на-, про-, вы-, с-, по- (написать, прочитать, выпить, сделать, посмотреть); (2) SUFIJO -и-/-ить (решать→решить, повторять→повторить); (3) SUPPLETIVO — raíz distinta (говорить→сказать, брать→взять, есть→съесть).", en: "The СВ is built on the НСВ in three ways: (1) PREFIX — на-, про-, вы-, с-, по- (написать, прочитать, выпить, сделать, посмотреть); (2) SUFFIX -и-/-ить (решать→решить, повторять→повторить); (3) SUPPLETIVE — different root (говорить→сказать, брать→взять, есть→съесть)." },
        points: [
          { tag: { es: "prefijo на-", en: "prefix на-" }, text: { es: "escribir: писать → написать (forma y completa el objeto)", en: "write: писать → написать (forms and completes the object)" } },
          { tag: { es: "prefijo про-", en: "prefix про-" }, text: { es: "leer de cabo a rabo: читать → прочитать (atravesar todo el objeto)", en: "read cover to cover: читать → прочитать (go through the whole object)" } },
          { tag: { es: "prefijo вы-", en: "prefix вы-" }, text: { es: "sacar un resultado: учить → выучить (aprender de memoria), готовить → приготовить (no, este es при-)", en: "extract a result: учить → выучить (learn by heart)" } },
          { tag: { es: "prefijo с-", en: "prefix с-" }, text: { es: "hacer de golpe: делать → сделать, comer entero: есть → съесть", en: "do at once: делать → сделать, eat up: есть → съесть" } },
          { tag: { es: "prefijo по-", en: "prefix по-" }, text: { es: "acción limitada («un poco»): смотреть → посмотреть, слушать → послушать, почитать = leer un rato", en: "limited action ('a bit'): смотреть → посмотреть, слушать → послушать, почитать = read for a while" } },
          { tag: { es: "sufijo -и-", en: "suffix -и-" }, text: { es: "cambio sufijal: решать → решить, повторять → повторить, отвечать → ответить, изучать → изучить", en: "suffix change: решать → решить, повторять → повторить, отвечать → ответить, изучать → изучить" } },
          { tag: { es: "supletivos", en: "suppletive" }, text: { es: "raíz distinta: говорить → сказать, брать → взять, есть → съесть, ловить → поймать, садиться → сесть", en: "different root: говорить → сказать, брать → взять, есть → съесть, ловить → поймать, садиться → сесть" } },
        ],
      },
      title: {
        es: "Образование СВ: prefijos (на-/про-/вы-/с-/по-), sufijos y supletivos",
        en: "Formation of СВ: prefixes (на-/про-/вы-/с-/по-), suffixes and suppletives",
      },
      rule: {
        es: "El aspecto perfectivo (СВ) no es un verbo nuevo: se construye SOBRE el imperfectivo (НСВ) por tres caminos. El más común es el PREFIJO: на- añade la idea de formar/completar un objeto (писать → написать una carta); про- significa atravesar algo de cabo a rabo (читать → прочитать un libro entero); вы- extrae un resultado (учить → выучить = aprender de memoria, повторять no usa вы-); с- hace la acción de golpe (делать → сделать, есть → съесть); по- marca una acción limitada en el tiempo, un «un poco» (смотреть → посмотреть = echar un vistazo, слушать → послушать = escuchar un rato). El segundo camino es el SUFIJO -и-/-ить: cambia -а-/-я- por -и- (решать → решить, повторять → повторить, отвечать → ответить, изучать → изучить). El tercero es el SUPPLETIVO: el СВ tiene otra raíz, sin relación formal con el НСВ (говорить → сказать, брать → взять, есть → съесть, ловить → поймать, садиться → сесть). Hay que aprenderlos de memoria porque ninguna regla los predice. Atención: по- tiene doble cara — con verbos de actividad significa «un poco» (НСВ: читать → СВ: почитать), pero con verbos de movimiento significa «poner rumbo» (идти → пойти = ponerse en marcha, ver Урок 9).",
        en: "The perfective aspect (СВ) is not a new verb: it is built ON the imperfective (НСВ) by three routes. The most common is the PREFIX: на- adds the idea of forming/completing an object (писать → написать a letter); про- means going through something end to end (читать → прочитать a whole book); вы- extracts a result (учить → выучить = learn by heart, повторять does not use вы-); с- does the action in one stroke (делать → сделать, есть → съесть); по- marks a time-limited action, a 'a bit' (смотреть → посмотреть = take a look, слушать → послушать = listen for a bit). The second route is the SUFFIX -и-/-ить: it changes -а-/-я- to -и- (решать → решить, повторять → повторить, отвечать → ответить, изучать → изучить). The third is the SUPPLETIVE: the СВ has a different root, with no formal relation to the НСВ (говорить → сказать, брать → взять, есть → съесть, ловить → поймать, садиться → сесть). These must be memorized because no rule predicts them. Note: по- has two faces — with activity verbs it means 'a bit' (НСВ: читать → СВ: почитать), but with motion verbs it means 'set off' (идти → пойти = start moving, see Lesson 9).",
      },
      why: {
        es: "El español también construye variantes de un mismo verbo añadiendo una pieza delante o cambiando la raíz, y tú lo haces sin darte cuenta. «Comer» se vuelve «comerse» cuando quieres decir «entero, hasta el final»: «me comí la manzana» cierra la acción, «comí la manzana» no. Eso es exactamente el prefijo ruso «съесть»: el se español y el с- ruso hacen el mismo trabajo, convertir un proceso en resultado. Igual que «leer → releer», «hacer → deshacer»: español añade prefijos (re-, des-) para crear verbos con sentido nuevo, igual que ruso añade про-, на-, вы-, по-. Y cuando no hay puente formal, español también cambia la raíz entera: «ir» tiene «voy», «fui», «iré» — tres raíces para un verbo. Eso es el supletivo ruso «говорить → сказать».\n\nPor eso los tres caminos rusos (prefijo, sufijo -и-, supletivo) no son exotismos: son las tres cosas que tú ya haces con comer/comerse, rehacer, ir/voy/fui. La diferencia es que ruso los usa de manera sistemática para cada par proceso-resultado, mientras que español los reparte entre verbos sueltos.",
        en: "Spanish also builds variants of one verb by adding a piece in front or changing the root, and you do it without noticing. 'Comer' becomes 'comerse' when you mean 'whole, to the end': 'me comí la manzana' closes the action, 'comí la manzana' does not. That is exactly the Russian prefix 'съесть': the Spanish se and the Russian с- do the same job, turning a process into a result. Just like 'leer → releer', 'hacer → deshacer': Spanish adds prefixes (re-, des-) to create verbs with new meaning, just as Russian adds про-, на-, вы-, по-. And when there is no formal bridge, Spanish also changes the whole root: 'ir' has 'voy', 'fui', 'iré' — three roots for one verb. That is the Russian suppletive 'говорить → сказать'.\n\nThat is why the three Russian routes (prefix, suffix -и-, suppletive) are not exotic: they are the three things you already do with comer/comerse, rehacer, ir/voy/fui. The difference is that Russian uses them systematically for every process-result pair, while Spanish spreads them across scattered verbs.",
      },
      table: {
        caption: {
          es: "Tres caminos para formar el СВ a partir del НСВ",
          en: "Three routes to form the СВ from the НСВ",
        },
        headers: [
          { es: "camino", en: "route" },
          { es: "НСВ", en: "НСВ" },
          { es: "СВ", en: "СВ" },
          { es: "marca", en: "mark" },
        ],
        rows: [
          { label: { es: "prefijo", en: "prefix" }, cells: ["писать", "написать", "на-"] },
          { label: { es: "prefijo", en: "prefix" }, cells: ["читать", "прочитать", "про-"] },
          { label: { es: "prefijo", en: "prefix" }, cells: ["учить", "выучить", "вы-"] },
          { label: { es: "prefijo", en: "prefix" }, cells: ["делать", "сделать", "с-"] },
          { label: { es: "prefijo", en: "prefix" }, cells: ["смотреть", "посмотреть", "по-"] },
          { label: { es: "sufijo", en: "suffix" }, cells: ["решать", "решить", "-и-"] },
          { label: { es: "sufijo", en: "suffix" }, cells: ["повторять", "повторить", "-и-"] },
          { label: { es: "sufijo", en: "suffix" }, cells: ["отвечать", "ответить", "-и-"] },
          { label: { es: "supletivo", en: "suppletive" }, cells: ["говорить", "сказать", "raíz nueva"] },
          { label: { es: "supletivo", en: "suppletive" }, cells: ["брать", "взять", "raíz nueva"] },
          { label: { es: "supletivo", en: "suppletive" }, cells: ["есть", "съесть", "raíz nueva"] },
        ],
      },
      examples: [
        { ru: "Я написал письмо и отправил его. (СВ, на-)", es: "Escribí la carta y la envié. (resultado)", en: "I wrote the letter and sent it. (result)" },
        { ru: "Антон прочитал роман за два дня. (СВ, про-)", es: "Antón leyó la novela en dos días. (la terminó)", en: "Anton read the novel in two days. (finished it)" },
        { ru: "Студенты выучили новые слова. (СВ, вы-)", es: "Los estudiantes aprendieron de memoria las palabras nuevas. (resultado)", en: "The students learned the new words by heart. (result)" },
        { ru: "Что ты сделал вчера? (СВ, с-)", es: "¿Qué hiciste ayer? (acto completado)", en: "What did you do yesterday? (completed act)" },
        { ru: "Мы посмотрели фильм и пошли гулять. (СВ, по-)", es: "Vimos una película y fuimos a pasear. (un vistazo + secuencia)", en: "We watched a film and went for a walk. (a look + sequence)" },
        { ru: "Она решила задачу. (СВ, sufijo -и-)", es: "Ella resolvió el problema. (resultado)", en: "She solved the problem. (result)" },
        { ru: "Он сказал правду. (СВ, suppletivo)", es: "Él dijo la verdad. (un acto de decir)", en: "He told the truth. (one act of saying)" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el verbo entre paréntesis.", en: "Complete with the verb in brackets." },
          ru: "Я ___ книгу. (прочитать)",
          options: ["прочитал", "читал", "начитал", "вычитал"],
          answer: "прочитал",
          explanation: { es: "читать + про- → прочитать (leer de cabo a rabo).", en: "читать + про- → прочитать (read end to end)." },
          trap: { es: "Trampa: «на-» va con писать (написать); con читать es про- (прочитать).", en: "Trap: 'на-' goes with писать (написать); with читать it is про- (прочитать)." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis.", en: "Complete with the verb in brackets." },
          ru: "Она ___ письмо. (написать)",
          options: ["написала", "писала", "прописала", "выписала"],
          answer: "написала",
          explanation: { es: "писать + на- → написать; f → написала.", en: "писать + на- → написать; f → написала." },
          trap: { es: "Trampa: «прописала» y «выписала» existen pero significan otra cosa (recetar / copiar). El par neutro es написать.", en: "Trap: 'прописала' and 'выписала' exist but mean something else (prescribe / copy out). The neutral pair is написать." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis.", en: "Complete with the verb in brackets." },
          ru: "Что ты ___? (сделать)",
          options: ["сделал", "делал", "наделал", "выделал"],
          answer: "сделал",
          explanation: { es: "делать + с- → сделать.", en: "делать + с- → сделать." },
          trap: { es: "Trampa: с- es un prefijo consonante solo (no «сде-» cortado). Se pronuncia «с-де-лал».", en: "Trap: с- is a single-consonant prefix (not a mis-split 'сде-'). Pronounced 'с-де-лал'." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis.", en: "Complete with the verb in brackets." },
          ru: "Я ___ задачу. (решить)",
          options: ["решил", "решал", "нарешил", "вырешил"],
          answer: "решил",
          explanation: { es: "решать → решить (-а- → -и-); m → решил.", en: "решать → решить (-а- → -и-); m → решил." },
          trap: { es: "Trampa: aquí NO hay prefijo, solo cambio de sufijo: решать (НСВ) ↔ решить (СВ).", en: "Trap: here there is NO prefix, only a suffix change: решать (НСВ) ↔ решить (СВ)." },
        },
        {
          prompt: { es: "Completa: «Me dijo la verdad».", en: "Complete: 'He told me the truth'." },
          ru: "Он ___ мне правду.",
          options: ["сказал", "говорил", "выговорил", "наговорил"],
          answer: "сказал",
          explanation: { es: "говорить → сказать (raíz nueva, supletivo); m → сказал.", en: "говорить → сказать (new root, suppletive); m → сказал." },
          trap: { es: "TRAMPA: «сказать» no lleva prefijo de «говорить»; es un verbo aparte. «выговорил/наговорил» existen pero significan otra cosa.", en: "TRAP: 'сказать' carries no prefix from 'говорить'; it is a separate verb. 'выговорил/наговорил' exist but mean something else." },
        },
        {
          prompt: { es: "Completa: «echó un vistazo».", en: "Complete: 'he glanced'." },
          ru: "Он ___ на часы.",
          options: ["посмотрел", "смотрел", "высмотрел", "насмотрел"],
          answer: "посмотрел",
          explanation: { es: "смотреть + по- → посмотреть (acción limitada, «un rato»).", en: "смотреть + по- → посмотреть (limited action, 'a bit')." },
          trap: { es: "Trampa: «смотрел» (НСВ) es miraba; «посмотрел» (СВ, по-) es echó un vistazo y pasó a otra cosa.", en: "Trap: 'смотрел' (НСВ) is was looking; 'посмотрел' (СВ, по-) is took a look and moved on." },
        },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "aspect-formation",
        anchor: "aspect-formation-suffixes",
        label: { es: "Formación de СВ: sufijos y supletivos en Teoría", en: "Formation of СВ: suffixes and suppletives in Theory" },
      },
    },

    /* __L11_SC3__ */
    // ---- 1.3 Pasado de СВ: -л / -ла / -ло / -ли ----
    {
      id: "l11-perf-past",
      ruleStructured: {
        lead: { es: "El pasado de СВ se forma igual que el de НСВ: tema + -л (m) / -ла (f) / -ло (n) / -ли (plural). La diferencia NO está en la desinencia, sino en el ASPECTO: «прочитал» cierra la acción, «читал» la deja abierta.", en: "The СВ past is formed just like the НСВ past: stem + -л (m) / -ла (f) / -ло (n) / -ли (plural). The difference is NOT in the ending, but in the ASPECT: 'прочитал' closes the action, 'читал' leaves it open." },
        points: [
          { tag: { es: "m", en: "m" }, text: { es: "-л: он прочитал, он написал, он сделал, он съел", en: "-л: он прочитал, он написал, он сделал, он съел" } },
          { tag: { es: "f", en: "f" }, text: { es: "-ла: она прочитала, она написала, она сделала, она съела", en: "-ла: она прочитала, она написала, она сделала, она съела" } },
          { tag: { es: "n", en: "n" }, text: { es: "-ло: оно прочитало (raro con personas; común con «это» neutro o sujetos neutros)", en: "-ло: оно прочитало (rare with people; common with neuter 'это' or neuter subjects)" } },
          { tag: { es: "pl", en: "pl" }, text: { es: "-ли: они прочитали, они написали, они сделали, они съели", en: "-ли: они прочитали, они написали, они сделали, они съели" } },
          { tag: { es: "concordancia", en: "agreement" }, text: { es: "El género lo da el SUJETO, no el objeto: «Антон (m) прочитал», «Анна (f) прочитала», «дети (pl) прочитали».", en: "Gender comes from the SUBJECT, not the object: 'Антон (m) прочитал', 'Анна (f) прочитала', 'дети (pl) прочитали'." } },
          { tag: { es: "НСВ vs СВ", en: "НСВ vs СВ" }, text: { es: "читал (НСВ) = leía / estuve leyendo; прочитал (СВ) = leí y acabé. Misma desinencia -л, distinto aspecto.", en: "читал (НСВ) = was reading / used to read; прочитал (СВ) = read and finished. Same -л ending, different aspect." } },
          { tag: { es: "sin presente", en: "no present" }, text: { es: "El СВ no tiene presente. «Я прочитаю» es futuro (Урок 13). En presente solo НСВ: «Я читаю».", en: "СВ has no present. 'Я прочитаю' is future (Lesson 13). In the present only НСВ: 'Я читаю'." } },
        ],
      },
      title: {
        es: "Pasado de СВ: -л / -ла / -ло / -ли (concordancia de género)",
        en: "СВ past: -л / -ла / -ло / -ли (gender agreement)",
      },
      rule: {
        es: "El pasado del perfectivo se conjuga EXACTAMENTE igual que el pasado del imperfectivo: se toma el tema del verbo y se añade -л para el masculino, -ла para el femenino, -ло para el neutro y -ли para el plural. Así, del СВ «прочитать»: он прочитал (m), она прочитала (f), оно прочитало (n), они прочитали (pl). Del СВ «написать»: написал / написала / написало / написали. Del СВ «сделать»: сделал / сделала / сделало / сделали. La concordancia es con el SUJETO, no con el objeto: «Антон прочитал книгу» (Антон es m → прочитал), «Анна прочитала книгу» (Анна es f → прочитала), «Дети прочитали книгу» (дети es pl → прочитали). El libro (книга, f) no cambia el género del verbo. La trampa habitual del Урок 11 es pensar que «прочитал» y «читал» son formas distintas: comparten la desinencia -л / -ла / -ло / -ли; lo que cambia es el ASPECTO (про- cierra la acción). Por eso «Я читал книгу» = estaba leyéndola (НСВ), y «Я прочитал книгу» = la leí entera (СВ). Recuerda además que el СВ carece de presente: «Я прочитаю» es futuro simple (Урок 13), y «Я прочитал» solo puede ser pasado.",
        en: "The perfective past is conjugated EXACTLY like the imperfective past: take the verb stem and add -л for masculine, -ла for feminine, -ло for neuter and -ли for plural. So, from the СВ 'прочитать': он прочитал (m), она прочитала (f), оно прочитало (n), они прочитали (pl). From the СВ 'написать': написал / написала / написало / написали. From the СВ 'сделать': сделал / сделала / сделало / сделали. The agreement is with the SUBJECT, not the object: 'Антон прочитал книгу' (Антон is m → прочитал), 'Анна прочитала книгу' (Анна is f → прочитала), 'Дети прочитали книгу' (дети is pl → прочитали). The book (книга, f) does not change the verb's gender. The usual trap of Lesson 11 is to think that 'прочитал' and 'читал' are different forms: they share the ending -л / -ла / -ло / -ли; what changes is the ASPECT (про- closes the action). That is why 'Я читал книгу' = I was reading it (НСВ), and 'Я прочитал книгу' = I read it whole (СВ). Remember too that СВ has no present: 'Я прочитаю' is the simple future (Lesson 13), and 'Я прочитал' can only be past.",
      },
      why: {
        es: "El pasado ruso hace lo que el español hace en los adjetivos, no en los verbos. Tú dices «estoy cansado» si eres hombre y «estoy cansada» si eres mujer: el adjetivo cambia con el género del sujeto. Pues el pasado ruso es exactamente eso — un adjetivo que se congeló como verbo. «Он читал / она читала» funciona como «él está cansado / ella está cansada»: la palabra del verbo lleva la marca del sujeto, igual que «cansado / cansada». El español perdió esa marca en los verbos (él comió = ella comió), pero la conservó intacta en los adjetivos — y por eso el pasado ruso no te es ajeno: es tu «cansado/cansada» promocionado a verbo.\n\nPor eso también marca el número en plural («они читали») y existe la forma neutra: el adjetivo ruso acordaba en género, número y caso, y el pasado heredó todo. No es un verbo raro: es un adjetivo que sigue haciendo lo que los adjetivos hacen — igual que tus «cansado / cansada / cansados / contenta».",
        en: "The Russian past does what Spanish does in adjectives, not in verbs. You say 'estoy cansado' if you are male and 'estoy cansada' if you are female: the adjective changes with the subject's gender. Well, the Russian past is exactly that — an adjective that froze into a verb. 'Он читал / она читала' works like 'él está cansado / ella está cansada': the verb word carries the subject's mark, just as 'cansado / cansada'. Spanish lost that mark in verbs (él comió = ella comió), but kept it intact in adjectives — and that is why the Russian past is not alien to you: it is your 'cansado/cansada' promoted to verb.\n\nThat is why it also marks number in the plural ('они читали') and has a neuter form: the Russian adjective agreed in gender, number and case, and the past inherited all of it. It is not a weird verb: it is an adjective that keeps doing what adjectives do — just like your 'cansado / cansada / cansados / contenta'.",
      },
      table: {
        caption: {
          es: "Pasado de СВ: concordancia de género (-л / -ла / -ло / -ли)",
          en: "СВ past: gender agreement (-л / -ла / -ло / -ли)",
        },
        headers: [
          { es: "sujeto", en: "subject" },
          { es: "прочитать", en: "прочитать" },
          { es: "написать", en: "написать" },
          { es: "сделать", en: "сделать" },
        ],
        rows: [
          { label: { es: "он (m)", en: "он (m)" }, cells: ["прочитал", "написал", "сделал"] },
          { label: { es: "она (f)", en: "она (f)" }, cells: ["прочитала", "написала", "сделала"] },
          { label: { es: "оно (n)", en: "оно (n)" }, cells: ["прочитало", "написало", "сделало"] },
          { label: { es: "они (pl)", en: "они (pl)" }, cells: ["прочитали", "написали", "сделали"] },
        ],
      },
      examples: [
        { ru: "Антон прочитал книгу. (m)", es: "Antón leyó el libro. (lo terminó)", en: "Anton read the book. (finished it)" },
        { ru: "Анна прочитала книгу. (f)", es: "Ana leyó el libro. (lo terminó)", en: "Anna read the book. (finished it)" },
        { ru: "Дети прочитали книгу. (pl)", es: "Los niños leyeron el libro. (lo terminaron)", en: "The children read the book. (finished it)" },
        { ru: "Она написала письмо маме.", es: "Ella escribió una carta a mamá. (la terminó)", en: "She wrote a letter to mom. (finished it)" },
        { ru: "Что ты сделал вчера?", es: "¿Qué hiciste ayer? (acto completado)", en: "What did you do yesterday? (completed act)" },
        { ru: "Мы посмотрели новый фильм.", es: "Vimos una película nueva. (un vistazo)", en: "We watched a new film. (a look)" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Ana leyó (terminó) el libro».", en: "Complete: 'Anna read (finished) the book'." },
          ru: "Анна ___ книгу.",
          options: ["прочитала", "прочитал", "читала", "прочитало"],
          answer: "прочитала",
          explanation: { es: "Анна (f) + СВ → прочитала (-ла).", en: "Анна (f) + СВ → прочитала (-ла)." },
          trap: { es: "Trampa: «прочитал» (m) no concuerda con Анна; «читала» es НСВ (proceso).", en: "Trap: 'прочитал' (m) doesn't agree with Анна; 'читала' is НСВ (process)." },
        },
        {
          prompt: { es: "Completa: «Los niños leyeron (terminaron) el libro».", en: "Complete: 'The children read (finished) the book'." },
          ru: "Дети ___ книгу.",
          options: ["прочитали", "прочитал", "читали", "прочитала"],
          answer: "прочитали",
          explanation: { es: "дети (pl) + СВ → прочитали (-ли).", en: "дети (pl) + СВ → прочитали (-ли)." },
          trap: { es: "Trampa: «читали» es НСВ (estaban leyendo); «прочитали» cierra la acción.", en: "Trap: 'читали' is НСВ (were reading); 'прочитали' closes the action." },
        },
        {
          prompt: { es: "Completa: «Antón escribió (terminó) una carta».", en: "Complete: 'Anton wrote (finished) a letter'." },
          ru: "Антон ___ письмо.",
          options: ["написал", "написала", "писал", "написали"],
          answer: "написал",
          explanation: { es: "Антон (m) + СВ написать → написал (-л).", en: "Антон (m) + СВ написать → написал (-л)." },
          trap: { es: "Trampa: «писал» es НСВ (escribía); «написала» es f. El m СВ es написал.", en: "Trap: 'писал' is НСВ (was writing); 'написала' is f. The m СВ is написал." },
        },
        {
          prompt: { es: "Completa: «Mi hermana resolvió el problema».", en: "Complete: 'My sister solved the problem'." },
          ru: "Моя сестра ___ задачу.",
          options: ["решила", "решил", "решала", "решило"],
          answer: "решила",
          explanation: { es: "сестра (f) + СВ решить → решила (-ла).", en: "сестра (f) + СВ решить → решила (-ла)." },
          trap: { es: "TRAMPA: «задача» es f pero el género del verbo lo da el SUJETO (сестра, f) → решила, no «решил» por el objeto.", en: "TRAP: 'задача' is f but the verb's gender comes from the SUBJECT (сестра, f) → решила, not 'решил' because of the object." },
        },
        {
          prompt: { es: "Completa: «¿Qué lograste ayer?».", en: "Complete: 'What did you get done yesterday?'." },
          ru: "Что ты ___ вчера?",
          options: ["сделал", "делал", "делаю", "сделаю"],
          answer: "сделал",
          explanation: { es: "Pregunta por un acto concreto completado → СВ: сделал.", en: "Question about a concrete completed act → СВ: сделал." },
          trap: { es: "Trampa: «делал» (НСВ) responde a «¿qué hacías?» (proceso); «сделал» (СВ) a «¿qué lograste?» (resultado).", en: "Trap: 'делал' (НСВ) answers 'what were you doing?' (process); 'сделал' (СВ) answers 'what did you get done?' (result)." },
        },
        {
          prompt: { es: "Elige: «¿Terminaste de leer el libro?».", en: "Pick: 'Did you finish reading the book?'." },
          ru: "Ты ___ книгу?",
          options: ["прочитал", "читал", "читаешь", "прочитаешь"],
          answer: "прочитал",
          explanation: { es: "Pregunta por el resultado (terminar) → СВ: прочитал.", en: "Question about the result (finishing) → СВ: прочитал." },
          trap: { es: "Trampa: «читал» (НСВ) pregunta «¿has leído (algún día)?», no «¿terminaste hoy?». El Урок 11 distingue las dos.", en: "Trap: 'читал' (НСВ) asks 'have you read (ever)?', not 'did you finish today?'. Lesson 11 distinguishes the two." },
        },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "verb-tenses",
        anchor: "verb-tenses-past",
        label: { es: "Tiempos verbales: pasado en Teoría", en: "Verb tenses: past in Theory" },
      },
    },

    /* __L11_SC4__ */
    // ---- 1.4 уже / ещё не + СВ: «ya» / «todavía no» ----
    {
      id: "l11-already",
      ruleStructured: {
        lead: { es: "уже (ya) y ещё не (todavía no) acompañan al СВ pasado para marcar si el resultado se alcanzó o no. «Я уже прочитал» = ya leí (y terminé). «Я ещё не прочитал» = todavía no leí (no he terminado).", en: "уже (already) and ещё не (not yet) accompany the СВ past to mark whether the result was reached. 'Я уже прочитал' = I have already read (and finished). 'Я ещё не прочитал' = I haven't read it yet (haven't finished)." },
        points: [
          { tag: { es: "уже + СВ", en: "уже + СВ" }, text: { es: "resultado alcanzado: «Я уже написал письмо», «Она уже сделала уроки», «Мы уже посмотрели фильм»", en: "achieved result: 'Я уже написал письмо', 'Она уже сделала уроки', 'Мы уже посмотрели фильм'" } },
          { tag: { es: "ещё не + СВ", en: "ещё не + СВ" }, text: { es: "resultado pendiente: «Я ещё не прочитал книгу», «Он ещё не решил задачу»", en: "pending result: 'Я ещё не прочитал книгу', 'Он ещё не решил задачу'" } },
          { tag: { es: "orden fijo", en: "fixed order" }, text: { es: "«ещё не» (nunca «не ещё»). «уже» va antes del verbo; con negación, «не» se pega al verbo: ещё не + verbo.", en: "'ещё не' (never 'не ещё'). 'уже' goes before the verb; with negation, 'не' sticks to the verb: ещё не + verb." } },
          { tag: { es: "¿СВ o НСВ?", en: "СВ or НСВ?" }, text: { es: "Con ya / todavía no se prefiere el СВ (mira el resultado). Con НСВ expresa proceso: «Я ещё читаю» = sigo leyendo (ahora).", en: "With already / not yet the СВ is preferred (looks at the result). With НСВ it expresses process: 'Я ещё читаю' = I'm still reading (now)." } },
          { tag: { es: "pregunta", en: "question" }, text: { es: "«Ты уже прочитал книгу?» — «Да, уже прочитал» / «Нет, ещё не прочитал».", en: "'Ты уже прочитал книгу?' — 'Yes, already read it' / 'No, haven't read it yet'." } },
          { tag: { es: "sin «был»", en: "no «был»" }, text: { es: "No se usa «был» aquí: «Я уже прочитал» (no «Я был уже прочитал»). El pasado lo lleva el verbo СВ.", en: "No 'был' here: 'Я уже прочитал' (not 'Я был уже прочитал'). The past is carried by the СВ verb." } },
        ],
      },
      title: {
        es: "уже / ещё не + СВ: «ya» / «todavía no»",
        en: "уже / ещё не + СВ: 'already' / 'not yet'",
      },
      rule: {
        es: "Los adverbios уже (ya) y ещё не (todavía no) se combinan con el pasado perfectivo (СВ) para indicar si un resultado se ha alcanzado o sigue pendiente. «Я уже прочитал книгу» significa que el resultado «leer el libro entero» ya se cumplió; «Я ещё не прочитал книгу» significa que el resultado aún no se ha cumplido. El orden es fijo: «ещё не» siempre va junto (nunca «не ещё»), y «уже» se coloca antes del verbo. Con la negación, «не» se pega al verbo: «ещё не прочитал» (ещё + не + прочитал). La elección del aspecto es importante: con ya / todavía no se prefiere el СВ porque lo que importa es el resultado; si se usa el НСВ, el sentido cambia a proceso: «Я ещё читаю книгу» = sigo leyéndola ahora (no he terminado, pero estoy en ello). En las preguntas, «Ты уже прочитал книгу?» espera «Да, уже прочитал» o «Нет, ещё не прочитал». Atención: no se usa «был» con estos adverbios — el pasado lo marca el propio verbo СВ (прочитал), no un auxiliar.",
        en: "The adverbs уже (already) and ещё не (not yet) combine with the perfective past (СВ) to indicate whether a result has been reached or is still pending. 'Я уже прочитал книгу' means the result 'read the whole book' has been fulfilled; 'Я ещё не прочитал книгу' means the result has not yet been fulfilled. The order is fixed: 'ещё не' always goes together (never 'не ещё'), and 'уже' is placed before the verb. With negation, 'не' sticks to the verb: 'ещё не прочитал' (ещё + не + прочитал). The choice of aspect matters: with already / not yet the СВ is preferred because what matters is the result; if the НСВ is used, the sense shifts to process: 'Я ещё читаю книгу' = I'm still reading it now (haven't finished, but I'm on it). In questions, 'Ты уже прочитал книгу?' expects 'Да, уже прочитал' or 'Нет, ещё не прочитал'. Note: no 'был' is used with these adverbs — the past is marked by the СВ verb itself (прочитал), not an auxiliary.",
      },
      why: {
        es: "El español ya empareja «ya» y «todavía no» con un tiempo que mira el RESULTADO, no el proceso: el pretérito perfecto. Tú dices «ya he leído el libro» (lo terminé y el resultado cuenta ahora) y «todavía no he leído el libro» (no he llegado al final). Ese «haber + participio» es exactamente el trabajo del СВ ruso: «уже прочитал» cierra la acción como tu «he leído», «ещё не прочитал» la deja pendiente como tu «no he leído». La pieza que tú atas con el auxiliar «haber», el ruso la ata con el prefijo «про-»: ambos marcan que el resultado es lo que importa, no el proceso.\n\nPor eso «уже читал» suena raro: es como decir «ya leía» en español — el «ya» pide perfecto, no imperfecto, porque pregunta por el cumplimiento. Y por eso estos dos adverbios son tu detector de aspecto: cuando en español te sale «ya he…» o «todavía no he…», en ruso casi siempre va СВ. El orden fijo «ещё не» (no «не ещё») es el único detalle sin espejo español.",
        en: "Spanish already pairs 'ya' and 'todavía no' with a tense that looks at the RESULT, not the process: the present perfect. You say 'ya he leído el libro' (I finished it and the result matters now) and 'todavía no he leído el libro' (I haven't reached the end). That 'haber + participle' is exactly the job of the Russian СВ: 'уже прочитал' closes the action like your 'he leído', 'ещё не прочитал' leaves it pending like your 'no he leído'. The piece you tie with the auxiliary 'haber', Russian ties with the prefix 'про-': both mark that the result is what matters, not the process.\n\nThat is why 'уже читал' sounds odd: it is like saying 'ya leía' in Spanish — 'ya' asks for the perfect, not the imperfect, because it asks about fulfillment. And that is why these two adverbs are your aspect detector: whenever in Spanish 'ya he…' or 'todavía no he…' comes out, in Russian it almost always takes СВ. The fixed order 'ещё не' (not 'не ещё') is the only detail with no Spanish mirror.",
      },
      examples: [
        { ru: "Я уже прочитал книгу.", es: "Ya leí el libro. (lo terminé)", en: "I have already read the book. (finished it)" },
        { ru: "Я ещё не прочитал книгу.", es: "Todavía no leí el libro. (no he terminado)", en: "I haven't read the book yet. (haven't finished)" },
        { ru: "Она уже написала письмо.", es: "Ella ya escribió la carta.", en: "She has already written the letter." },
        { ru: "Мы ещё не посмотрели фильм.", es: "Todavía no vimos la película.", en: "We haven't watched the film yet." },
        { ru: "Ты уже сделал уроки? — Да, уже сделал.", es: "¿Ya hiciste los deberes? — Sí, ya los hice.", en: "Have you already done your homework? — Yes, I have." },
        { ru: "Антон ещё не решил задачу.", es: "Antón todavía no resolvió el problema.", en: "Anton hasn't solved the problem yet." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Ya leí el libro».", en: "Complete: 'I have already read the book'." },
          ru: "Я ___ прочитал книгу.",
          options: ["уже", "ещё не", "был", "тоже"],
          answer: "уже",
          explanation: { es: "Resultado alcanzado → уже + СВ.", en: "Achieved result → уже + СВ." },
          trap: { es: "Trampa: «ещё не» marcaría pendiente; «был» no se usa con СВ pasado.", en: "Trap: 'ещё не' would mark pending; 'был' is not used with СВ past." },
        },
        {
          prompt: { es: "Elige: «Todavía no leí el libro».", en: "Pick: 'I haven't read the book yet'." },
          ru: "Я ___ прочитал книгу.",
          options: ["ещё не", "уже", "не ещё", "не был"],
          answer: "ещё не",
          explanation: { es: "Resultado pendiente → ещё не + СВ. Orden fijo: ещё не (no «не ещё»).", en: "Pending result → ещё не + СВ. Fixed order: ещё не (not 'не ещё')." },
          trap: { es: "Trampa: «не ещё» es orden incorrecto; siempre «ещё не».", en: "Trap: 'не ещё' is the wrong order; always 'ещё не'." },
        },
        {
          prompt: { es: "Completa: «Ya hice los deberes».", en: "Complete: 'I have already done the homework'." },
          ru: "Я уже ___ уроки.",
          options: ["сделал", "делал", "делаю", "был делал"],
          answer: "сделал",
          explanation: { es: "уже + СВ: сделать → сделал (m).", en: "уже + СВ: сделать → сделал (m)." },
          trap: { es: "Trampa: «делал» (НСВ) no expresa resultado; con «уже» se prefiere СВ. «был делал» no existe.", en: "Trap: 'делал' (НСВ) expresses no result; with 'уже' СВ is preferred. 'был делал' does not exist." },
        },
        {
          prompt: { es: "Completa con el verbo en pasado.", en: "Complete with the verb in the past." },
          ru: "Она ещё не ___ письмо.",
          options: ["написала", "написал", "писала", "напишет"],
          answer: "написала",
          explanation: { es: "ещё не + СВ написать; f → написала.", en: "ещё не + СВ написать; f → написала." },
          trap: { es: "TRAMPA: «писала» (НСВ) no encaja con «ещё не» que mira el resultado; «написал» (m) no concuerda con она.", en: "TRAP: 'писала' (НСВ) doesn't fit 'ещё не' which looks at the result; 'написал' (m) doesn't agree with она." },
        },
        {
          prompt: { es: "Completa: «¿Ya vieron la película?».", en: "Complete: 'Have you already seen the film?'." },
          ru: "Вы уже ___ фильм?",
          options: ["посмотрели", "смотрели", "смотрим", "посмотрим"],
          answer: "посмотрели",
          explanation: { es: "уже + СВ посмотреть; pl → посмотрели (-ли).", en: "уже + СВ посмотреть; pl → посмотрели (-ли)." },
          trap: { es: "Trampa: «смотрели» (НСВ) = veían; «посмотрели» (СВ, по-) = vieron (un vistazo / la terminaron).", en: "Trap: 'смотрели' (НСВ) = were watching; 'посмотрели' (СВ, по-) = watched (a look / finished it)." },
        },
        {
          prompt: { es: "Elige el orden correcto: «Todavía no resolvió».", en: "Pick the right order: 'Hasn't solved yet'." },
          ru: "Он ___ задачу.",
          options: ["ещё не решил", "не ещё решил", "уже не решил", "ещё решил не"],
          answer: "ещё не решил",
          explanation: { es: "Orden fijo: ещё не + verbo СВ. m → решил.", en: "Fixed order: ещё не + СВ verb. m → решил." },
          trap: { es: "Trampa: «не ещё» invierte el orden; «уже не» significa «ya no» (otra idea, dejar de hacer).", en: "Trap: 'не ещё' reverses the order; 'уже не' means 'no longer' (a different idea, stop doing)." },
        },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "verb-tenses",
        anchor: "verb-tenses-perfective",
        label: { es: "Tiempos verbales: perfectivo + ya/todavía no en Teoría", en: "Verb tenses: perfective + already/not yet in Theory" },
      },
    },

    /* __L11_SC5__ */
    // ---- 1.5 Который час? Сколько времени? — la hora ----
    {
      id: "l11-clock",
      ruleStructured: {
        lead: { es: "Para preguntar la hora: «Который час?» o «Сколько сейчас времени?». Para responder: número + час (1) / часа (2-4, gen. sg.) / часов (5+, gen. pl.), más la parte del día en genitivo (утра / дня / вечера / ночи).", en: "To ask the time: 'Который час?' or 'Сколько сейчас времени?'. To answer: number + час (1) / часа (2-4, gen. sg.) / часов (5+, gen. pl.), plus the part of the day in the genitive (утра / дня / вечера / ночи)." },
        points: [
          { tag: { es: "1:00", en: "1:00" }, text: { es: "час (nominativo sg.): «Сейчас час»", en: "час (nominative sg.): 'Сейчас час'" } },
          { tag: { es: "2-4", en: "2-4" }, text: { es: "часа (genitivo sg.): «два часа», «три часа», «четыре часа»", en: "часа (genitive sg.): 'два часа', 'три часа', 'четыре часа'" } },
          { tag: { es: "5-12", en: "5-12" }, text: { es: "часов (genitivo pl.): «пять часов», «восемь часов», «двенадцать часов»", en: "часов (genitive pl.): 'пять часов', 'восемь часов', 'двенадцать часов'" } },
          { tag: { es: "x:30", en: "x:30" }, text: { es: "половина / пол + ordinal genitivo: полвторого (1:30), полтретьего (2:30), полчетвёртого (3:30)", en: "половина / пол + ordinal genitive: полвторого (1:30), полтретьего (2:30), полчетвёртого (3:30)" } },
          { tag: { es: "x:15", en: "x:15" }, text: { es: "четверть + ordinal genitivo: четверть третьего (2:15), четверть четвёртого (3:15)", en: "четверть + ordinal genitive: четверть третьего (2:15), четверть четвёртого (3:15)" } },
          { tag: { es: "x:45", en: "x:45" }, text: { es: "без + genitivo + siguiente hora: без четверти три (2:45), без пяти три (2:55), без десяти три (2:50)", en: "без + genitive + next hour: без четверти три (2:45), без пяти три (2:55), без десяти три (2:50)" } },
          { tag: { es: "parte del día", en: "part of day" }, text: { es: "утра (mañana) / дня (mediodía-tarde) / вечера (tarde-noche) / ночи (noche), en genitivo: «семь часов утра», «три часа дня»", en: "утра (morning) / дня (noon-afternoon) / вечера (evening) / ночи (night), in the genitive: 'семь часов утра', 'три часа дня'" } },
        ],
      },
      title: {
        es: "Который час? Сколько времени? — la hora",
        en: "Который час? Сколько времени? — telling time",
      },
      rule: {
        es: "La hora se pregunta de dos maneras: «Который час?» (¿qué hora es?, más coloquial) o «Сколько сейчас времени?» (¿cuánto tiempo es ahora?, más formal). La respuesta sigue la regla del numeral: tras 1 va час en nominativo singular («сейчас час» = es la una); tras 2, 3 y 4 va часа en genitivo singular («два часа», «три часа», «четыре часа»); tras 5 y mayores va часов en genitivo plural («пять часов», «восемь часов», «двенадцать часов»). Para las medias horas se usa половина o su forma reducida пол más el ordinal siguiente en genitivo: «полвторого» = la una y media (literalmente «la mitad del segundo»), «полтретьего» = las dos y media, «полчетвёртого» = las tres y media. Los cuartos se expresan con четверть más el ordinal en genitivo: «четверть третьего» = las dos y cuarto. Para los minutos antes de la hora en punto se usa без (sin) más el genitivo de los minutos y la hora siguiente en nominativo: «без четверти три» = menos cuarto para las tres (2:45), «без пяти три» = cinco para las tres (2:55), «без десяти три» = diez para las tres (2:50). Por último, la parte del día se añade en genitivo: утра (mañana, hasta ~12), дня (mediodía-tarde), вечера (tarde-noche), ночи (noche): «семь часов утра» = las siete de la mañana, «три часа дня» = las tres de la tarde, «восемь часов вечера» = las ocho de la tarde, «двенадцать часов ночи» = las doce de la noche.",
        en: "The time is asked in two ways: 'Который час?' (what time is it?, more colloquial) or 'Сколько сейчас времени?' (how much time is it now?, more formal). The answer follows the numeral rule: after 1 час is in the nominative singular ('сейчас час' = it is one); after 2, 3 and 4 часа is in the genitive singular ('два часа', 'три часа', 'четыре часа'); after 5 and above часов is in the genitive plural ('пять часов', 'восемь часов', 'двенадцать часов'). For half hours use половина or its reduced form пол plus the next ordinal in the genitive: 'полвторого' = half past one (literally 'the half of the second'), 'полтретьего' = half past two, 'полчетвёртого' = half past three. Quarters are expressed with четверть plus the ordinal in the genitive: 'четверть третьего' = quarter past two. For minutes before the hour use без (without) plus the genitive of the minutes and the next hour in the nominative: 'без четверти три' = a quarter to three (2:45), 'без пяти три' = five to three (2:55), 'без десяти три' = ten to three (2:50). Finally, the part of the day is added in the genitive: утра (morning, until ~12), дня (noon-afternoon), вечера (evening), ночи (night): 'семь часов утра' = seven in the morning, 'три часа дня' = three in the afternoon, 'восемь часов вечера' = eight in the evening, 'двенадцать часов ночи' = twelve at night.",
      },
      why: {
        es: "Tú ya dices la hora con la misma arquitectura que el ruso, solo que con piezas distintas. «Las dos y media», «las tres y cuarto», «las tres menos cuarto»: ahí tienes el numeral, la media, el cuarto y el «menos» para los minutos previos. El ruso «полтретьего» es tu «dos y media», «четверть третьего» es tu «dos y cuarto», «без четверти три» es tu «tres menos cuarto» — palabra por palabra, «sin cuarto tres». La única pieza que te falta es la declinación del sustantivo «час» según el numeral: 1 → час (nom.sg), 2-4 → часа (gen.sg), 5+ → часов (gen.pl). En español es más simple: «la una» (singular) frente a «las dos / las cinco» (plural) — el artículo y el verbo cambian de singular a plural.\n\nLo inevitable del ruso: como «час» es un sustantivo contable, sigue la MISMA regla que «год / года / лет» (Урок 8) y que cualquier numeral + sustantivo (Урок 12). Una sola regla rige la hora, la edad y cualquier conteo. Y los cuartos y medias usan el ordinal siguiente en genitivo («полтретьего» = «la mitad del tercero») porque conceptualmente apuntan a la hora que viene, no a la que pasa — igual que «las dos y media» ya mira hacia las tres.",
        en: "You already tell the time with the same architecture as Russian, only with different pieces. 'Las dos y media', 'las tres y cuarto', 'las tres menos cuarto': there you have the numeral, the half, the quarter and the 'menos' for the preceding minutes. The Russian 'полтретьего' is your 'dos y media', 'четверть третьего' is your 'dos y cuarto', 'без четверти три' is your 'tres menos cuarto' — word for word, 'sin cuarto tres'. The only piece you lack is the declension of the noun 'час' by the numeral: 1 → час (nom.sg), 2-4 → часа (gen.sg), 5+ → часов (gen.pl). In Spanish it is simpler: 'la una' (singular) vs 'las dos / las cinco' (plural) — the article and the verb switch from singular to plural.\n\nWhat is inevitable in Russian: since 'час' is a countable noun, it follows the SAME rule as 'год / года / лет' (Lesson 8) and as any numeral + noun (Lesson 12). A single rule governs the clock, age and any count. And the quarters and halves use the next ordinal in the genitive ('полтретьего' = 'the half of the third') because conceptually they point to the coming hour, not the passing one — just as 'las dos y media' already looks toward three.",
      },
      table: {
        caption: {
          es: "La hora: numeral + час/часа/часов, medias, cuartos y «без»",
          en: "The clock: numeral + час/часа/часов, halves, quarters and 'без'",
        },
        headers: [
          { es: "hora", en: "time" },
          { es: "forma", en: "form" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "1:00", en: "1:00" }, cells: ["час (nom. sg.)", "сейчас час"] },
          { label: { es: "2:00", en: "2:00" }, cells: ["часа (gen. sg.)", "два часа"] },
          { label: { es: "5:00", en: "5:00" }, cells: ["часов (gen. pl.)", "пять часов"] },
          { label: { es: "1:30", en: "1:30" }, cells: ["пол + ordinal gen.", "полвторого"] },
          { label: { es: "2:30", en: "2:30" }, cells: ["пол + ordinal gen.", "полтретьего"] },
          { label: { es: "2:15", en: "2:15" }, cells: ["четверть + ordinal gen.", "четверть третьего"] },
          { label: { es: "2:45", en: "2:45" }, cells: ["без + gen. + hora", "без четверти три"] },
          { label: { es: "7:00 a.m.", en: "7:00 a.m." }, cells: ["часов + утра (gen.)", "семь часов утра"] },
          { label: { es: "3:00 p.m.", en: "3:00 p.m." }, cells: ["часа + дня (gen.)", "три часа дня"] },
        ],
      },
      examples: [
        { ru: "Который час? — Сейчас два часа.", es: "¿Qué hora es? — Son las dos.", en: "What time is it? — It's two o'clock." },
        { ru: "Сколько сейчас времени? — Пять часов вечера.", es: "¿Qué hora es? — Las cinco de la tarde.", en: "What time is it? — Five in the afternoon." },
        { ru: "Сейчас полтретьего.", es: "Son las dos y media.", en: "It's half past two." },
        { ru: "Без четверти три.", es: "Menos cuarto para las tres. (2:45)", en: "A quarter to three. (2:45)" },
        { ru: "Урок начинается в восемь часов утра.", es: "La clase empieza a las ocho de la mañana.", en: "The class starts at eight in the morning." },
        { ru: "Мы ужинаем в семь часов вечера.", es: "Cenamos a las siete de la tarde.", en: "We have dinner at seven in the evening." },
      ],
      microCheck: [
        {
          prompt: { es: "Elige: «Son las dos».", en: "Pick: 'It's two o'clock'." },
          ru: "Сейчас два ___.",
          options: ["часа", "час", "часов", "часы"],
          answer: "часа",
          explanation: { es: "Tras 2,3,4 → gen. sg.: часа.", en: "After 2,3,4 → gen. sg.: часа." },
          trap: { es: "Trampa: «час» va con 1; «часов» con 5+. Con 2 → часа.", en: "Trap: 'час' goes with 1; 'часов' with 5+. With 2 → часа." },
        },
        {
          prompt: { es: "Elige: «Son las cinco».", en: "Pick: 'It's five o'clock'." },
          ru: "Сейчас пять ___.",
          options: ["часов", "час", "часа", "часы"],
          answer: "часов",
          explanation: { es: "Tras 5+ → gen. pl.: часов.", en: "After 5+ → gen. pl.: часов." },
          trap: { es: "Trampa: «часа» (gen. sg.) es para 2-4; con 5 → часов.", en: "Trap: 'часа' (gen. sg.) is for 2-4; with 5 → часов." },
        },
        {
          prompt: { es: "Completa: «Las dos y media» (una palabra).", en: "Complete: 'Two thirty' (one word)." },
          ru: "Сейчас ___.",
          options: ["полтретьего", "полвторого", "два с половиной", "два часа половина"],
          answer: "полтретьего",
          explanation: { es: "пол + ordinal gen. siguiente: 2:30 = полтретьего («la mitad del tercero»).", en: "пол + next ordinal gen.: 2:30 = полтретьего ('the half of the third')." },
          trap: { es: "Trampa: «полвторого» es 1:30 (la mitad del segundo). Para 2:30 se avanza al tercero: полтретьего.", en: "Trap: 'полвторого' is 1:30 (the half of the second). For 2:30 advance to the third: полтретьего." },
        },
        {
          prompt: { es: "Completa: «Las tres menos cuarto».", en: "Complete: 'Quarter to three'." },
          ru: "Сейчас ___.",
          options: ["без четверти три", "четверть три", "без три четверти", "три без четверти"],
          answer: "без четверти три",
          explanation: { es: "без + gen. (четверти) + hora siguiente (три): «menos cuarto para las tres».", en: "без + gen. (четверти) + next hour (три): 'a quarter to three'." },
          trap: { es: "Trampa: el orden es без + minutos en gen. + hora en nom. «четверть три» no tiene sentido; «без три четверти» invierte el orden.", en: "Trap: the order is без + minutes in gen. + hour in nom. 'четверть три' makes no sense; 'без три четверти' reverses the order." },
        },
        {
          prompt: { es: "Completa: «Las siete de la mañana».", en: "Complete: 'Seven in the morning'." },
          ru: "Сейчас семь часов ___.",
          options: ["утра", "утро", "утром", "утру"],
          answer: "утра",
          explanation: { es: "Parte del día en genitivo: утра (mañana).", en: "Part of the day in the genitive: утра (morning)." },
          trap: { es: "TRAMPA: «утром» es adverbio instrumental (por la mañana, Урок 9); aquí, tras «часов», va el genitivo утра.", en: "TRAP: 'утром' is an adverbial instrumental (in the morning, Lesson 9); here, after 'часов', the genitive утра goes." },
        },
        {
          prompt: { es: "Completa la pregunta: «¿Qué hora es?».", en: "Complete the question: 'What time is it?'." },
          ru: "___?",
          options: ["Который час", "Сколько время", "Какой час", "Час сколько"],
          answer: "Который час",
          explanation: { es: "Pregunta coloquial: Который час? (o formal: Сколько сейчас времени?).", en: "Colloquial question: Который час? (or formal: Сколько сейчас времени?)." },
          trap: { es: "Trampa: «Сколько время» es error de caso (debe ser времени, gen.); «Какой час» no se usa.", en: "Trap: 'Сколько время' is a case error (it must be времени, gen.); 'Какой час' is not used." },
        },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "numbers-time",
        anchor: "numbers-time-clock",
        label: { es: "Números y la hora en Teoría", en: "Numbers and the clock in Theory" },
      },
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    /* __L11_FORMULAS_PART2__ */
    {
      id: "l11-f-aspect",
      title: {
        es: "¿Terminaste de leer el libro? — Sí, lo leí entero / Lo estaba leyendo.",
        en: "Did you finish reading the book? — Yes, I read it whole / I was reading it.",
      },
      patternRu: "Ты {НСВ / СВ} + {objeto}? — Я {СВ: прочитал} / {НСВ: читал}.",
      pattern: {
        es: "¿Tú + НСВ (читал, proceso / experiencia) o СВ (прочитал, resultado)? — La pregunta con СВ pregunta «¿terminaste?»; la pregunta con НСВ pregunta «¿has leído alguna vez? / ¿estabas leyendo?». La respuesta replica el aspecto de la pregunta.",
        en: "You + НСВ (читал, process / experience) or СВ (прочитал, result)? — The СВ question asks 'did you finish?'; the НСВ question asks 'have you ever read it? / were you reading?'. The answer mirrors the question's aspect.",
      },
      slots: [
        { es: "Aspecto: НСВ (читал = leía / estaba leyendo) o СВ (прочитал = leí y terminé) — Урок 11", en: "Aspect: НСВ (читал = was reading) or СВ (прочитал = read and finished) — Lesson 11" },
        { es: "Concordancia de género: m → -л, f → -ла, pl → -ли (igual en НСВ y СВ)", en: "Gender agreement: m → -л, f → -ла, pl → -ли (same for НСВ and СВ)" },
      ],
      examples: [
        { ru: "— Ты прочитал книгу? — Да, прочитал. (СВ: resultado)", es: "— ¿Terminaste el libro? — Sí, lo terminé. (resultado)", en: "— Did you finish the book? — Yes, I did. (result)" },
        { ru: "— Ты читал эту книгу? — Да, читал. (НСВ: experiencia)", es: "— ¿Has leído este libro? — Sí, lo he leído. (experiencia)", en: "— Have you read this book? — Yes, I have. (experience)" },
        { ru: "— Что ты делал вчера? — Я читал книгу. (НСВ: proceso)", es: "— ¿Qué hacías ayer? — Leía un libro. (proceso)", en: "— What were you doing yesterday? — I was reading a book. (process)" },
        { ru: "— Что ты сделал вчера? — Я прочитал книгу. (СВ: resultado)", es: "— ¿Qué hiciste ayer? — Leí un libro. (lo terminé)", en: "— What did you do yesterday? — I read a book. (finished it)" },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "aspect-formation",
        anchor: "aspect-formation-prefixes",
        label: { es: "Pares aspectuales НСВ/СВ en Teoría", en: "НСВ/СВ aspectual pairs in Theory" },
      },
    },
    {
      id: "l11-f-perf-past",
      title: {
        es: "¿Qué hiciste ayer? — Escribí una carta / Hice los deberes / Aprendí las palabras.",
        en: "What did you do yesterday? — I wrote a letter / did my homework / learned the words.",
      },
      patternRu: "Что + {pronombre} + сделал (СВ, m/f/pl)? — Я + {СВ pasado} + {objeto}.",
      pattern: {
        es: "¿Qué + pronombre + СВ pasado (сделал m / сделала f / сделали pl)? — Yo + СВ pasado (написал / написал / выучил / сделал) + objeto. El género del verbo lo da el sujeto, no el objeto.",
        en: "What + pronoun + СВ past (сделал m / сделала f / сделали pl)? — I + СВ past (написал / написал / выучил / сделал) + object. The verb's gender comes from the subject, not the object.",
      },
      slots: [
        { es: "Pregunta con СВ: «Что ты сделал?» (acto completado), no «Что ты делал?» (proceso — Урок 9)", en: "СВ question: 'Что ты сделал?' (completed act), not 'Что ты делал?' (process — Lesson 9)" },
        { es: "Respuesta СВ pasado: написал (m) / написала (f) / написали (pl); сделал, выучил, прочитал — Урок 11", en: "СВ past answer: написал (m) / написала (f) / написали (pl); сделал, выучил, прочитал — Lesson 11" },
      ],
      examples: [
        { ru: "— Что ты сделал вчера? — Я написал письмо.", es: "— ¿Qué hiciste ayer? — Escribí una carta.", en: "— What did you do yesterday? — I wrote a letter." },
        { ru: "— Что она сделала? — Она выучила новые слова.", es: "— ¿Qué hizo ella? — Aprendió las palabras nuevas.", en: "— What did she do? — She learned the new words." },
        { ru: "— Что вы сделали? — Мы посмотрели фильм.", es: "— ¿Qué hicieron? — Vimos una película.", en: "— What did you do? — We watched a film." },
        { ru: "— Антон прочитал роман? — Да, прочитал.", es: "— ¿Antón leyó la novela? — Sí, la leyó.", en: "— Did Anton read the novel? — Yes, he did." },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "verb-tenses",
        anchor: "verb-tenses-past",
        label: { es: "Pasado perfectivo СВ en Teoría", en: "Perfective past СВ in Theory" },
      },
    },
    {
      id: "l11-f-already",
      title: {
        es: "¿Ya hiciste los deberes? — Sí, ya los hice / No, todavía no los hice.",
        en: "Have you already done your homework? — Yes, I've done it / No, I haven't done it yet.",
      },
      patternRu: "Ты уже + {СВ pasado}? — Да, уже + {СВ} / Нет, ещё не + {СВ}.",
      pattern: {
        es: "¿Ya + СВ pasado (сделал m / сделала f)? — Sí, ya + СВ (уже сделал); No, todavía no + СВ (ещё не сделал). Orden fijo: ещё не (nunca «не ещё»). Sin «был».",
        en: "Already + СВ past (сделал m / сделала f)? — Yes, already + СВ (уже сделал); No, not yet + СВ (ещё не сделал). Fixed order: ещё не (never 'не ещё'). No 'был'.",
      },
      slots: [
        { es: "уже (ya) + СВ pasado → resultado alcanzado; ещё не (todavía no) + СВ → resultado pendiente — Урок 11", en: "уже (already) + СВ past → achieved result; ещё не (not yet) + СВ → pending result — Lesson 11" },
        { es: "Orden fijo «ещё не» (no «не ещё»); «не» se pega al verbo. El pasado lo lleva el СВ, sin auxiliar «был»", en: "Fixed order 'ещё не' (not 'не ещё'); 'не' sticks to the verb. The past is on the СВ, no auxiliary 'был'" },
      ],
      examples: [
        { ru: "— Ты уже сделал уроки? — Да, уже сделал.", es: "— ¿Ya hiciste los deberes? — Sí, ya los hice.", en: "— Have you already done your homework? — Yes, I have." },
        { ru: "— Ты уже прочитал книгу? — Нет, ещё не прочитал.", es: "— ¿Ya leíste el libro? — No, todavía no lo leí.", en: "— Have you already read the book? — No, not yet." },
        { ru: "— Анна уже написала письмо? — Да, уже написала.", es: "— ¿Ana ya escribió la carta? — Sí, ya la escribió.", en: "— Has Anna already written the letter? — Yes, she has." },
        { ru: "— Вы уже посмотрели фильм? — Нет, ещё не посмотрели.", es: "— ¿Ya vieron la película? — No, todavía no.", en: "— Have you already watched the film? — No, not yet." },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "verb-tenses",
        anchor: "verb-tenses-perfective",
        label: { es: "Perfectivo + уже / ещё не en Teoría", en: "Perfective + уже / ещё не in Theory" },
      },
    },
    {
      id: "l11-f-clock",
      title: {
        es: "¿Qué hora es? — Son las dos / las dos y media / menos cuarto para las tres.",
        en: "What time is it? — It's two / half past two / a quarter to three.",
      },
      patternRu: "Который час? / Сколько сейчас времени? — {número} час / часа / часов (+ утра / дня / вечера / ночи).",
      pattern: {
        es: "¿Qué hora es? — número + час (1) / часа (2-4) / часов (5+); medias: пол + ordinal gen. (полвторого = 1:30); cuartos: четверть + ordinal gen. (четверть третьего = 2:15); antes: без + gen. + hora (без четверти три = 2:45); parte del día en genitivo (утра / дня / вечера / ночи).",
        en: "What time is it? — number + час (1) / часа (2-4) / часов (5+); halves: пол + ordinal gen. (полвторого = 1:30); quarters: четверть + ordinal gen. (четверть третьего = 2:15); before: без + gen. + hour (без четверти три = 2:45); part of day in genitive (утра / дня / вечера / ночи).",
      },
      slots: [
        { es: "Numeral + час / часа / часов: 1 → час, 2-4 → часа, 5+ → часов (regla del genitivo, Урок 8)", en: "Numeral + час / часа / часов: 1 → час, 2-4 → часа, 5+ → часов (genitive rule, Lesson 8)" },
        { es: "Medias / cuartos / antes: полвторого (1:30), четверть третьего (2:15), без четверти три (2:45); + parte del día genitivo (утра/дня/вечера/ночи)", en: "Halves / quarters / before: полвторого (1:30), четверть третьего (2:15), без четверти три (2:45); + part of day genitive (утра/дня/вечера/ночи)" },
      ],
      examples: [
        { ru: "— Который час? — Сейчас два часа.", es: "— ¿Qué hora es? — Son las dos.", en: "— What time is it? — It's two." },
        { ru: "— Сколько сейчас времени? — Пять часов вечера.", es: "— ¿Qué hora es? — Las cinco de la tarde.", en: "— What time is it? — Five in the afternoon." },
        { ru: "— Который час? — Полтретьего.", es: "— ¿Qué hora es? — Las dos y media.", en: "— What time is it? — Half past two." },
        { ru: "— Который час? — Без четверти три.", es: "— ¿Qué hora es? — Menos cuarto para las tres.", en: "— What time is it? — A quarter to three." },
        { ru: "Урок начинается в восемь часов утра.", es: "La clase empieza a las ocho de la mañana.", en: "The class starts at eight in the morning." },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "numbers-time",
        anchor: "numbers-time-clock",
        label: { es: "La hora (números + час/часа/часов) en Teoría", en: "The clock (numerals + час/часа/часов) in Theory" },
      },
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 11: el aspecto perfecto (СВ) y la hora",
      en: "Synthesis — Lesson 11: the perfective aspect (СВ) and the clock",
    },
    paragraphs: [
      {
        es: "El Урок 11 introduce la pieza que faltaba al pasado del Урок 9: el ASPECTO. Hasta ahora el alumno sabía decir «Я читал книгу» (estaba leyendo / leía), pero no podía distinguir «lo leí entero» de «estuve leyéndolo». Aquí aparece el segundo aspecto, el perfectivo СВ (совершенный вид), que cierra la acción y marca el resultado: «Я прочитал книгу» = lo leí y lo terminé. Los dos aspectos comparten raíz y desinencia de pasado (-л/-ла/-ло/-ли); lo que los separa es un prefijo (про-, на-, с-, вы-, по-), un sufijo (-и-/-ить) o, en unos pocos, una raíz nueva (говорить→сказать, брать→взять, есть→съесть). Así, del par «читать/прочитать», basta cambiar el verbo por su СВ y conjugarlo igual que el НСВ: он прочитал, она прочитала, они прочитали.",
        en: "Lesson 11 introduces the piece missing from the past of Lesson 9: ASPECT. Until now the learner could say 'Я читал книгу' (was reading / used to read) but could not distinguish 'I read it whole' from 'I was reading it'. Here appears the second aspect, the perfective СВ (совершенный вид), which closes the action and marks the result: 'Я прочитал книгу' = I read it and finished it. The two aspects share the root and the past ending (-л/-ла/-ло/-ли); what separates them is a prefix (про-, на-, с-, вы-, по-), a suffix (-и-/-ить) or, in a few, a new root (говорить→сказать, брать→взять, есть→съесть). So, from the pair 'читать/прочитать', just swap the verb for its СВ and conjugate it like the НСВ: он прочитал, она прочитала, они прочитали.",
      },
      {
        es: "El segundo eje del урок son los adverbios уже (ya) y ещё не (todavía no), que se ligan al СВ porque miran el resultado: «Я уже прочитал» = ya lo terminé; «Я ещё не прочитал» = todavía no lo he terminado. El orden es fijo: «ещё не» (nunca «не ещё»), y «не» se pega al verbo. Aquí conviene recordar la trampa más común del hispanohablante: usar siempre НСВ («читал») y perder la diferencia «terminé / estaba leyendo». El detector más fiable del aspecto es precisamente la pregunta «¿terminaste?» — si la respuesta es «sí», el ruso exige СВ; si la pregunta es «¿has leído alguna vez?», va НСВ. Así, «Ты прочитал книгу?» (¿terminaste?) y «Ты читал эту книгу?» (¿la has leído alguna vez?) son dos preguntas distintas con dos aspectos distintos, aunque el español las confunda en «¿leíste el libro?».",
        en: "The second axis of the lesson is the adverbs уже (already) and ещё не (not yet), which bind to the СВ because they look at the result: 'Я уже прочитал' = I already finished it; 'Я ещё не прочитал' = I haven't finished it yet. The order is fixed: 'ещё не' (never 'не ещё'), and 'не' sticks to the verb. Here it is worth recalling the most common trap for the Spanish speaker: always using НСВ ('читал') and losing the 'I finished / I was reading' distinction. The most reliable aspect detector is precisely the question 'did you finish?' — if the answer is 'yes', Russian requires СВ; if the question is 'have you ever read it?', НСВ goes. Thus 'Ты прочитал книгу?' (did you finish?) and 'Ты читал эту книгу?' (have you ever read it?) are two different questions with two different aspects, even though Spanish conflates them into '¿leíste el libro?'.",
      },
      {
        es: "El tercer eje es la hora: «Который час?» o «Сколько сейчас времени?». La regla central es la del genitivo con los numerales: tras 1 va час (nominativo), tras 2-4 va часа (genitivo singular), tras 5+ va часов (genitivo plural) — la misma regla que el alumno ya vio con годы/лет (Урок 8). Las medias horas usan пол + el ordinal siguiente en genitivo («полтретьего» = las dos y media, «la mitad del tercero»), los cuartos usan четверть + ordinal genitivo («четверть третьего» = las dos y cuarto), y los minutos antes de la hora usan без + genitivo + la hora siguiente («без четверти три» = menos cuarto para las tres). Sumando la parte del día en genitivo (утра/дня/вечера/ночи), cualquier hora queda anclada: «семь часов утра», «три часа дня», «восемь часов вечера». Dominar СВ (resultado) + уже/ещё не + la hora permite cerrar el círculo del pasado: «Вчера я прочитал книгу, уже сделал уроки, а в семь часов вечера посмотрел фильм».",
        en: "The third axis is the clock: 'Который час?' or 'Сколько сейчас времени?'. The central rule is the genitive with numerals: after 1 goes час (nominative), after 2-4 goes часа (genitive singular), after 5+ goes часов (genitive plural) — the same rule the learner already saw with годы/лет (Lesson 8). Half hours use пол + the next ordinal in the genitive ('полтретьего' = half past two, 'the half of the third'), quarters use четверть + ordinal genitive ('четверть третьего' = quarter past two), and minutes before the hour use без + genitive + the next hour ('без четверти три' = a quarter to three). Adding the part of the day in the genitive (утра/дня/вечера/ночи), any time is anchored: 'семь часов утра', 'три часа дня', 'восемь часов вечера'. Mastering СВ (result) + уже/ещё не + the clock closes the circle of the past: 'Вчера я прочитал книгу, уже сделал уроки, а в семь часов вечера посмотрел фильм'.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: qué aspecto usar, con qué adverbio y a qué hora", en: "Algorithm: which aspect, with which adverb, and at what time" },
      intro: {
        es: "Cinco pasos para ensamblar una frase del Урок 11: ¿proceso o resultado? → elige НСВ o СВ → conjuga el pasado (-л/-ла/-ло/-ли) → añade ya/todavía no si procede → sitúa la hora si la frase la pide.",
        en: "Five steps to assemble a Lesson 11 sentence: process or result? → pick НСВ or СВ → conjugate the past (-л/-ла/-ло/-ли) → add already/not yet if needed → place the time if the sentence calls for it.",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿La acción busca un RESULTADO o describe un PROCESO?", en: "Does the action seek a RESULT or describe a PROCESS?" },
          guidance: { es: "Si la frase implica «terminé / logré / hice (de golpe)» → СВ. Si implica «estaba haciendo / hacía (hábito) / hacía simultáneo» → НСВ.", en: "If the sentence implies 'I finished / achieved / did (at once)' → СВ. If it implies 'I was doing / used to do / did simultaneously' → НСВ." },
          branches: [
            { id: "b1", label: { es: "Resultado / completado", en: "Result / completed" }, leadsTo: { es: "→ paso 2 con СВ (прочитать, написать, сделать…)", en: "→ step 2 with СВ (прочитать, написать, сделать…)" } },
            { id: "b2", label: { es: "Proceso / duración / hábito", en: "Process / duration / habit" }, leadsTo: { es: "→ paso 2 con НСВ (читать, писать, делать…)", en: "→ step 2 with НСВ (читать, писать, делать…)" } },
          ],
          validation: { es: "✓ La pregunta «Ты прочитал?» (¿terminaste?) → СВ; «Ты читал?» (¿has leído alguna vez?) → НСВ.", en: "✓ The question 'Ты прочитал?' (did you finish?) → СВ; 'Ты читал?' (have you ever read?) → НСВ." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Qué verbo СВ (o НСВ) corresponde?", en: "Which СВ (or НСВ) verb fits?" },
          guidance: { es: "Busca el par aspectual: читать→прочитать, писать→написать, делать→сделать, учить→выучить, решать→решить, говорить→сказать (supletivo).", en: "Find the aspectual pair: читать→прочитать, писать→написать, делать→сделать, учить→выучить, решать→решить, говорить→сказать (suppletive)." },
          branches: [
            { id: "b3", label: { es: "prefijo (про-/на-/с-/вы-/по-)", en: "prefix (про-/на-/с-/вы-/по-)" }, leadsTo: { es: "→ прочитать, написать, сделать, выучить, посмотреть", en: "→ прочитать, написать, сделать, выучить, посмотреть" } },
            { id: "b4", label: { es: "sufijo -и- o supletivo", en: "suffix -и- or suppletive" }, leadsTo: { es: "→ решить, повторить; сказать, взять, съесть", en: "→ решить, повторить; сказать, взять, съесть" } },
          ],
          validation: { es: "✓ СВ no tiene presente: «Я прочитаю» es futuro (Урок 13). En presente solo НСВ.", en: "✓ СВ has no present: 'Я прочитаю' is future (Lesson 13). In the present only НСВ." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Qué género y número tiene el sujeto?", en: "What gender and number is the subject?" },
          guidance: { es: "El pasado lleva -л (m) / -ла (f) / -ло (n) / -ли (pl), igual en НСВ y СВ. El género lo da el SUJETO, no el objeto: «Анна (f) прочитала», «дети (pl) прочитали».", en: "The past takes -л (m) / -ла (f) / -ло (n) / -ли (pl), same for НСВ and СВ. Gender comes from the SUBJECT, not the object: 'Анна (f) прочитала', 'дети (pl) прочитали'." },
          validation: { es: "✓ «Моя сестра (f) решила задачу» (no «решил» por el objeto задача, que también es f).", en: "✓ 'Моя сестра (f) решила задачу' (not 'решил' because of the object задача, which is also f)." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Lleva «ya» o «todavía no»? (ya / ещё не)", en: "Does it carry 'already' or 'not yet'? (уже / ещё не)" },
          guidance: { es: "Если el resultado ya se alcanzó → уже + СВ: «Я уже прочитал». Si está pendiente → ещё не + СВ: «Я ещё не прочитал». Orden fijo: ещё не (no «не ещё»). Sin «был».", en: "If the result is already achieved → уже + СВ: 'Я уже прочитал'. If pending → ещё не + СВ: 'Я ещё не прочитал'. Fixed order: ещё не (not 'не ещё'). No 'был'." },
          branches: [
            { id: "b5", label: { es: "ya (resultado alcanzado)", en: "already (result achieved)" }, leadsTo: { es: "→ уже + СВ pasado", en: "→ уже + СВ past" } },
            { id: "b6", label: { es: "todavía no (pendiente)", en: "not yet (pending)" }, leadsTo: { es: "→ ещё не + СВ pasado", en: "→ ещё не + СВ past" } },
            { id: "b7", label: { es: "sin adverbio", en: "no adverb" }, leadsTo: { es: "→ directo al paso 5", en: "→ straight to step 5" } },
          ],
          validation: { es: "✓ Con НСВ, «ещё» significa «sigo»: «Я ещё читаю» = sigo leyendo (ahora), no «todavía no leí».", en: "✓ With НСВ, 'ещё' means 'I'm still': 'Я ещё читаю' = I'm still reading (now), not 'haven't read yet'." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿A qué hora? (opcional)", en: "At what time? (optional)" },
          guidance: { es: "Hora + час/часа/часов + parte del día genitivo: «в семь часов утра». Medias: полтретьего (2:30). Cuartos: четверть третьего (2:15). Antes: без четверти три (2:45).", en: "Hour + час/часа/часов + part of day genitive: 'в семь часов утра'. Halves: полтретьего (2:30). Quarters: четверть третьего (2:15). Before: без четверти три (2:45)." },
          validation: { es: "✓ 1 → час; 2-4 → часа; 5+ → часов. «утра/дня/вечера/ночи» van en genitivo, no en instrumental («утром» = por la mañana, Урок 9).", en: "✓ 1 → час; 2-4 → часа; 5+ → часов. 'утра/дня/вечера/ночи' go in the genitive, not the instrumental ('утром' = in the morning, Lesson 9)." },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "noun", label: { es: "Sujeto (nominativo)", en: "Subject (nominative)" } },
        { role: "verb", symbol: "+", label: { es: "уже / ещё не (opcional) + СВ pasado (-л/-ла/-ли)", en: "уже / ещё не (optional) + СВ past (-л/-ла/-ли)" } },
        { role: "noun", symbol: "+", label: { es: "Objeto (acusativo) — opcional", en: "Object (accusative) — optional" } },
        { role: "connector", symbol: "+", label: { es: "Hora (час/часа/часов + утра/дня/…)", en: "Time (час/часа/часов + утра/дня/…)" } },
      ],
      message: {
        es: "Cada pieza encaja: el sujeto va en nominativo y fija el género del verbo (-л m / -ла f / -ли pl); el aspecto СВ cierra la acción (прочитал = leyó y terminó); уже / ещё не marcan si el resultado ya se alcanzó; y la hora se construye con numeral + час/часа/часов + parte del día en genitivo.",
        en: "Each piece fits: the subject is in the nominative and fixes the verb's gender (-л m / -ла f / -ли pl); the СВ aspect closes the action (прочитал = read and finished); уже / ещё не mark whether the result is already achieved; and the time is built with numeral + час/часа/часов + part of day in the genitive.",
      },
      example: [
        { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
        { role: "adv", ru: "уже", gloss: { es: "ya", en: "already" } },
        { role: "verb", ru: "прочитал", gloss: { es: "leí (СВ)", en: "read (pfv)" } },
        { role: "noun", ru: "книгу", gloss: { es: "el libro (acus., f -а→-у)", en: "the book (acc., f -а→-у)" } },
        { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
        { role: "num", ru: "два", gloss: { es: "dos", en: "two" } },
        { role: "noun", ru: "часа", gloss: { es: "horas (gen.sg)", en: "hours (gen.sg)" } },
        { role: "noun", ru: "дня", gloss: { es: "día (gen.)", en: "day (gen.)" } },
      ],
      exampleGloss: { es: "Ya leí el libro a las dos de la tarde.", en: "I already read the book at two in the afternoon." },
    },
    buildChains: [
      /* __L11_CHAINS_PART3__ */
      {
        id: "bc-basic",
        title: { es: "Frase mínima: sujeto + СВ pasado + objeto", en: "Minimal sentence: subject + СВ past + object" },
        level: "basic",
        steps: [
          { ru: "Антон", es: "Antón (sujeto, m, nominativo)", en: "Anton (subject, m, nominative)" },
          { ru: "прочитал", es: "leyó (y terminó) — СВ читать→прочитать, m → -л", en: "read (and finished) — СВ читать→прочитать, m → -л" },
          { ru: "книгу", es: "el libro — acusativo f -а→-у", en: "the book — accusative f -а→-у" },
          { ru: "Антон прочитал книгу.", es: "Antón leyó el libro. (lo terminó)", en: "Anton read the book. (finished it)" },
        ],
        coloredExample: [
          { role: "noun", ru: "Антон", gloss: { es: "Antón", en: "Anton" } },
          { role: "verb", ru: "прочитал", gloss: { es: "leyó (СВ, m)", en: "read (СВ, m)" } },
          { role: "noun", ru: "книгу", gloss: { es: "el libro (acus.)", en: "the book (acc.)" } },
        ],
        coloredExampleGloss: { es: "Antón leyó el libro.", en: "Anton read the book." },
      },
      {
        id: "bc-medium",
        title: { es: "ya / todavía no + СВ: «¿Terminaste? — Sí, ya / No, todavía no»", en: "already / not yet + СВ: 'Did you finish? — Yes, already / No, not yet'" },
        level: "medium",
        steps: [
          { ru: "Ты", es: "Tú (sujeto, m, pregunta)", en: "You (subject, m, question)" },
          { ru: "уже прочитал", es: "ya leíste (¿ya?) — уже + СВ, m → -л", en: "already read (already?) — уже + СВ, m → -л" },
          { ru: "книгу?", es: "¿el libro? — acus. f -а→-у", en: "the book? — acc. f -а→-у" },
          { ru: "— Да, уже прочитал. / — Нет, ещё не прочитал.", es: "— Sí, ya la leí. / — No, todavía no la leí.", en: "— Yes, I already did. / — No, not yet." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "adv", ru: "ещё", gloss: { es: "todavía", en: "still" } },
          { role: "adv", ru: "не", gloss: { es: "no (part.)", en: "not (part.)" } },
          { role: "verb", ru: "прочитал", gloss: { es: "leí (СВ)", en: "read (pfv)" } },
          { role: "noun", ru: "книгу", gloss: { es: "el libro (acus.)", en: "the book (acc.)" } },
        ],
        coloredExampleGloss: { es: "Todavía no leí el libro.", en: "I haven't read the book yet." },
      },
      {
        id: "bc-adv1",
        title: { es: "Producción: sujeto f + СВ + objeto + hora", en: "Production: f subject + СВ + object + time" },
        level: "advanced",
        steps: [
          { ru: "Моя сестра", es: "Mi hermana (sujeto, f, nominativo)", en: "My sister (subject, f, nominative)" },
          { ru: "написала", es: "escribió (la terminó) — СВ писать→написать, f → -ла", en: "wrote (finished it) — СВ писать→написать, f → -ла" },
          { ru: "письмо", es: "una carta — acus. n (inanimado, sin cambio)", en: "a letter — acc. n (inanimate, no change)" },
          { ru: "в три часа дня", es: "a las tres de la tarde — 3 + часа (gen. sg.) + дня (gen.)", en: "at three in the afternoon — 3 + часа (gen. sg.) + дня (gen.)" },
          { ru: "Моя сестра написала письмо в три часа дня.", es: "Mi hermana escribió una carta a las tres de la tarde.", en: "My sister wrote a letter at three in the afternoon." },
        ],
        coloredExample: [
          { role: "pron", ru: "Моя", gloss: { es: "mi (f)", en: "my (f)" } },
          { role: "noun", ru: "сестра", gloss: { es: "hermana (nom.)", en: "sister (nom.)" } },
          { role: "verb", ru: "написала", gloss: { es: "escribió (СВ, f)", en: "wrote (СВ, f)" } },
          { role: "noun", ru: "письмо", gloss: { es: "una carta (acus.)", en: "a letter (acc.)" } },
          { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
          { role: "num", ru: "три", gloss: { es: "tres", en: "three" } },
          { role: "noun", ru: "часа", gloss: { es: "horas (gen.sg)", en: "hours (gen.sg)" } },
          { role: "noun", ru: "дня", gloss: { es: "día (gen.)", en: "day (gen.)" } },
        ],
        coloredExampleGloss: { es: "Mi hermana escribió una carta a las tres de la tarde.", en: "My sister wrote a letter at three in the afternoon." },
      },
      {
        id: "bc-adv2",
        title: { es: "Producción: ya + СВ + objeto + media hora", en: "Production: already + СВ + object + half hour" },
        level: "advanced",
        steps: [
          { ru: "Мы", es: "Nosotros (sujeto, pl, nominativo)", en: "We (subject, pl, nominative)" },
          { ru: "уже посмотрели", es: "ya vimos (un vistazo) — уже + СВ смотреть→посмотреть, pl → -ли", en: "already watched (a look) — уже + СВ смотреть→посмотреть, pl → -ли" },
          { ru: "фильм", es: "la película — acus. m inanimado (sin cambio)", en: "the film — acc. m inanimate (no change)" },
          { ru: "в полвосьмого вечера", es: "a las siete y media de la tarde — пол + 8.º ordinal gen. + вечера (gen.)", en: "at half past seven in the evening — пол + 8th ordinal gen. + вечера (gen.)" },
          { ru: "Мы уже посмотрели фильм в полвосьмого вечера.", es: "Ya vimos la película a las siete y media de la tarde.", en: "We already watched the film at half past seven in the evening." },
        ],
        coloredExample: [
          { role: "pron", ru: "Мы", gloss: { es: "nosotros (pl)", en: "we (pl)" } },
          { role: "adv", ru: "уже", gloss: { es: "ya", en: "already" } },
          { role: "verb", ru: "посмотрели", gloss: { es: "vimos (СВ)", en: "watched (pfv)" } },
          { role: "noun", ru: "фильм", gloss: { es: "la película (acus.)", en: "the film (acc.)" } },
          { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
          { role: "num", ru: "полвосьмого", gloss: { es: "las 7:30", en: "7:30" } },
          { role: "noun", ru: "вечера", gloss: { es: "tarde (gen.)", en: "evening (gen.)" } },
        ],
        coloredExampleGloss: { es: "Ya vimos la película a las siete y media de la tarde.", en: "We already watched the film at half past seven in the evening." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      /* __L11_EX_PART2__ */
      {
        id: "l11-ex-aspect",
        title: { es: "Виды глагола: НСВ (proceso) vs СВ (resultado)", en: "Verb aspects: НСВ (process) vs СВ (result)" },
        desc: { es: "Elige el aspecto correcto según el matiz: proceso/duración → НСВ; resultado/completado → СВ.", en: "Pick the right aspect by nuance: process/duration → НСВ; result/completed → СВ." },
        items: [
          {
            kind: "choice",
            id: "l11-a1",
            context: { es: "«Leí el libro y lo terminé»", en: "'I read the book and finished it'" },
            sentenceRu: "Я ___ книгу. (terminé)",
            sentence: { es: "Leí el libro. (lo terminé)", en: "I read the book. (finished it)" },
            options: ["прочитал", "читал", "читаю", "прочитаю"],
            answer: "прочитал",
            explanation: { es: "Resultado alcanzado → СВ: прочитал.", en: "Achieved result → СВ: прочитал." },
          },
          {
            kind: "fill",
            id: "l11-a2",
            ruTemplate: "Я ___ книгу весь вечер. (proceso, НСВ)",
            answer: "читал",
            hint: { es: "«весь вечер» marca duración → НСВ: читать → читал.", en: "'весь вечер' marks duration → НСВ: читать → читал." },
            options: ["читал", "прочитал", "читаю", "прочитаю"],
          },
          {
            kind: "error",
            id: "l11-a3",
            sentenceRu: "Я прочитал книгу весь вечер.",
            errorWord: "прочитал",
            fixWord: "читал",
            explanation: { es: "«весь вечер» (duración) pide НСВ: читал. «прочитал» cierra la acción y contradice «toda la tarde».", en: "'весь вечер' (duration) calls for НСВ: читал. 'прочитал' closes the action and contradicts 'all evening'." },
          },
          {
            kind: "translate",
            id: "l11-a4",
            es: "Escribí la carta (y la terminé).",
            answer: "Я написал письмо.",
            accept: ["Я написал письмо", "Написал письмо"],
            hint: { es: "Resultado → СВ: писать → написать (на-); masculino → написал.", en: "Result → СВ: писать → написать (на-); masculine → написал." },
          },
          {
            kind: "match",
            id: "l11-a5",
            adjRu: "читать",
            nounRu: "прочитать",
            gender: "m",
            gloss: { es: "leer (proceso) → leer hasta el final (resultado)", en: "read (process) → read to the end (result)" },
          },
          {
            kind: "qa",
            id: "l11-a6",
            qRu: "Ты читал эту книгу?",
            aRu: "Да, читал.",
            qGloss: { es: "¿Has leído este libro? (algún día)", en: "Have you read this book? (ever)" },
            aGloss: { es: "Sí, lo he leído.", en: "Yes, I have." },
          },
        ],
      },
      {
        id: "l11-ex-formation",
        title: { es: "Образование СВ: prefijos, sufijos y supletivos", en: "Formation of СВ: prefixes, suffixes and suppletives" },
        desc: { es: "Forma el СВ a partir del НСВ: prefijo (на-/про-/с-/вы-/по-), sufijo -и- o supletivo.", en: "Form the СВ from the НСВ: prefix (на-/про-/с-/вы-/по-), suffix -и- or suppletive." },
        items: [
          {
            kind: "choice",
            id: "l11-f1",
            context: { es: "СВ de «читать»", en: "СВ of 'читать'" },
            sentenceRu: "Я ___ книгу. (СВ)",
            sentence: { es: "Leí el libro. (СВ)", en: "I read the book. (СВ)" },
            options: ["прочитал", "читал", "начитал", "вычитал"],
            answer: "прочитал",
            explanation: { es: "читать + про- → прочитать (atravesar el libro entero).", en: "читать + про- → прочитать (go through the whole book)." },
          },
          {
            kind: "fill",
            id: "l11-f2",
            ruTemplate: "Она ___ письмо. (СВ de писать)",
            answer: "написала",
            hint: { es: "писать + на- → написать; femenino → написала.", en: "писать + на- → написать; feminine → написала." },
            options: ["написала", "писала", "прописала", "выписала"],
          },
          {
            kind: "error",
            id: "l11-f3",
            sentenceRu: "Я вычитал роман.",
            errorWord: "вычитал",
            fixWord: "прочитал",
            explanation: { es: "El par neutro de читать es прочитать (про-). «вычитать» existe pero significa «averiguar/deducir», no «leer entero».", en: "The neutral pair of читать is прочитать (про-). 'вычитать' exists but means 'to find out/deduce', not 'to read whole'." },
          },
          {
            kind: "translate",
            id: "l11-f4",
            es: "Él resolvió el problema. (СВ de решать)",
            answer: "Он решил задачу.",
            accept: ["Он решил задачу", "Решил задачу"],
            hint: { es: "решать → решить (-и-); masculino → решил.", en: "решать → решить (-и-); masculine → решил." },
          },
          {
            kind: "match",
            id: "l11-f5",
            adjRu: "говорить",
            nounRu: "сказать",
            gender: "m",
            gloss: { es: "hablar/decir (НСВ) → decir un acto (СВ supletivo)", en: "speak/say (НСВ) → say one act (СВ suppletive)" },
          },
          {
            kind: "qa",
            id: "l11-f6",
            qRu: "Что Антон сделал вчера?",
            aRu: "Он сделал уроки.",
            qGloss: { es: "¿Qué hizo Antón ayer?", en: "What did Anton do yesterday?" },
            aGloss: { es: "Hizo los deberes.", en: "He did his homework." },
          },
        ],
      },
      {
        id: "l11-ex-past",
        title: { es: "Pasado de СВ: -л / -ла / -ло / -ли (género)", en: "СВ past: -л / -ла / -ло / -ли (gender)" },
        desc: { es: "Conjuga el СВ en pasado concordando con el sujeto (m/f/n/pl), no con el objeto.", en: "Conjugate the СВ in the past agreeing with the subject (m/f/n/pl), not the object." },
        items: [
          {
            kind: "choice",
            id: "l11-p1",
            context: { es: "f, СВ", en: "f, СВ" },
            sentenceRu: "Анна ___ книгу.",
            sentence: { es: "Ana leyó el libro. (lo terminó)", en: "Anna read the book. (finished it)" },
            options: ["прочитала", "прочитал", "читала", "прочитало"],
            answer: "прочитала",
            explanation: { es: "Анна (femenino) + СВ → прочитала (-ла).", en: "Анна (feminine) + СВ → прочитала (-ла)." },
          },
          {
            kind: "fill",
            id: "l11-p2",
            ruTemplate: "Дети ___ книгу. (pl, СВ)",
            answer: "прочитали",
            hint: { es: "дети (plural) + СВ → прочитали (-ли).", en: "дети (plural) + СВ → прочитали (-ли)." },
            options: ["прочитали", "прочитал", "читали", "прочитала"],
          },
          {
            kind: "error",
            id: "l11-p3",
            sentenceRu: "Моя сестра написал письмо.",
            errorWord: "написал",
            fixWord: "написала",
            explanation: { es: "сестра (femenino) → написала (-ла). El género lo da el sujeto, no el objeto «письмо» (neutro).", en: "сестра (feminine) → написала (-ла). Gender comes from the subject, not the object 'письмо' (neuter)." },
          },
          {
            kind: "translate",
            id: "l11-p4",
            es: "Escribí una carta (y la terminé). (m)",
            answer: "Я написал письмо.",
            accept: ["Я написал письмо", "Написал письмо"],
            hint: { es: "masculino + СВ написать → написал (-л); письмо (neutro, inanimado, sin cambio).", en: "masculine + СВ написать → написал (-л); письмо (neuter, inanimate, no change)." },
          },
          {
            kind: "match",
            id: "l11-p5",
            adjRu: "он",
            nounRu: "сделал",
            gender: "m",
            gloss: { es: "él → hizo (СВ, m)", en: "he → did (СВ, m)" },
          },
          {
            kind: "qa",
            id: "l11-p6",
            qRu: "Что ты сделал вчера?",
            aRu: "Я прочитал книгу.",
            qGloss: { es: "¿Qué hiciste ayer?", en: "What did you do yesterday?" },
            aGloss: { es: "Leí el libro. (lo terminé)", en: "I read the book. (finished it)" },
          },
        ],
      },
      {
        id: "l11-ex-already",
        title: { es: "уже / ещё не + СВ: «ya» / «todavía no»", en: "уже / ещё не + СВ: 'already' / 'not yet'" },
        desc: { es: "Combina уже / ещё не con el СВ pasado; cuida el orden fijo «ещё не» y la ausencia de «был».", en: "Combine уже / ещё не with the СВ past; mind the fixed order 'ещё не' and the absence of 'был'." },
        items: [
          {
            kind: "choice",
            id: "l11-r1",
            context: { es: "«Todavía no leí»", en: "'I haven't read it yet'" },
            sentenceRu: "Я ___ прочитал книгу.",
            sentence: { es: "Todavía no leí el libro.", en: "I haven't read the book yet." },
            options: ["ещё не", "уже", "не ещё", "был не"],
            answer: "ещё не",
            explanation: { es: "Resultado pendiente → ещё не + СВ. Orden fijo: ещё не.", en: "Pending result → ещё не + СВ. Fixed order: ещё не." },
          },
          {
            kind: "fill",
            id: "l11-r2",
            ruTemplate: "Я ___ сделал уроки. (ya, m)",
            answer: "уже",
            hint: { es: "Resultado alcanzado → уже + СВ.", en: "Achieved result → уже + СВ." },
            options: ["уже", "ещё не", "был", "тоже"],
          },
          {
            kind: "error",
            id: "l11-r3",
            sentenceRu: "Я не ещё прочитал книгу.",
            errorWord: "не ещё",
            fixWord: "ещё не",
            explanation: { es: "El orden fijo es «ещё не» (no «не ещё»). «не» se pega al verbo: ещё не + прочитал.", en: "The fixed order is 'ещё не' (not 'не ещё'). 'не' sticks to the verb: ещё не + прочитал." },
          },
          {
            kind: "translate",
            id: "l11-r4",
            es: "Ana todavía no escribió la carta. (f)",
            answer: "Анна ещё не написала письмо.",
            accept: ["Анна ещё не написала письмо", "Ещё не написала письмо", "Анна ещё не написала письмо."],
            hint: { es: "ещё не + СВ написать; femenino → написала; письмо (neutro, sin cambio).", en: "ещё не + СВ написать; feminine → написала; письмо (neuter, no change)." },
          },
          {
            kind: "match",
            id: "l11-r5",
            adjRu: "уже",
            nounRu: "прочитал",
            gender: "m",
            gloss: { es: "ya → leyó (СВ, m)", en: "already → read (СВ, m)" },
          },
          {
            kind: "qa",
            id: "l11-r6",
            qRu: "Ты уже прочитал книгу?",
            aRu: "Нет, ещё не прочитал.",
            qGloss: { es: "¿Ya leíste el libro?", en: "Have you already read the book?" },
            aGloss: { es: "No, todavía no lo leí.", en: "No, not yet." },
          },
        ],
      },
      {
        id: "l11-ex-clock",
        title: { es: "Который час? — la hora (час / часа / часов)", en: "Который час? — the clock (час / часа / часов)" },
        desc: { es: "Construye la hora: numeral + час/часа/часов; medias (пол), cuartos (четверть), antes (без); parte del día en genitivo.", en: "Build the time: numeral + час/часа/часов; halves (пол), quarters (четверть), before (без); part of day in the genitive." },
        items: [
          {
            kind: "choice",
            id: "l11-c1",
            context: { es: "«Son las cinco»", en: "'It's five o'clock'" },
            sentenceRu: "Сейчас пять ___.",
            sentence: { es: "Son las cinco.", en: "It's five o'clock." },
            options: ["часов", "час", "часа", "часы"],
            answer: "часов",
            explanation: { es: "Tras 5+ → genitivo plural: часов.", en: "After 5+ → genitive plural: часов." },
          },
          {
            kind: "fill",
            id: "l11-c2",
            ruTemplate: "Сейчас два ___. (2:00)",
            answer: "часа",
            hint: { es: "Tras 2-4 → genitivo singular: часа.", en: "After 2-4 → genitive singular: часа." },
            options: ["часа", "час", "часов", "часы"],
          },
          {
            kind: "error",
            id: "l11-c3",
            sentenceRu: "Сейчас пять часа.",
            errorWord: "часа",
            fixWord: "часов",
            explanation: { es: "Tras 5+ va genitivo plural часов (no genitivo singular часа, que es para 2-4).", en: "After 5+ goes genitive plural часов (not genitive singular часа, which is for 2-4)." },
          },
          {
            kind: "translate",
            id: "l11-c4",
            es: "Son las dos y media.",
            answer: "Сейчас полтретьего.",
            accept: ["Сейчас полтретьего", "Полтретьего", "Сейчас полтретьего."],
            hint: { es: "2:30 = пол + ordinal genitivo siguiente (третьего): полтретьего.", en: "2:30 = пол + next ordinal genitive (третьего): полтретьего." },
          },
          {
            kind: "match",
            id: "l11-c5",
            adjRu: "три",
            nounRu: "часа",
            gender: "m",
            gloss: { es: "tres → horas (gen. sg., 2-4)", en: "three → hours (gen. sg., 2-4)" },
          },
          {
            kind: "qa",
            id: "l11-c6",
            qRu: "Который час?",
            aRu: "Сейчас без четверти три.",
            qGloss: { es: "¿Qué hora es?", en: "What time is it?" },
            aGloss: { es: "Menos cuarto para las tres. (2:45)", en: "A quarter to three. (2:45)" },
          },
        ],
      },
      {
        id: "l11-ex-prod",
        title: { es: "Producción: СВ + ya/todavía no + hora + objeto", en: "Production: СВ + already/not yet + time + object" },
        desc: { es: "Cadenas multi-pieza que integran el aspecto СВ, los adverbios ya/todavía no, el objeto en acusativo y la hora.", en: "Multi-piece chains integrating the СВ aspect, the already/not-yet adverbs, the accusative object and the time." },
        items: [
          {
            kind: "translate",
            id: "l11-x1",
            es: "Ayer leí el libro entero y lo terminé. (m)",
            answer: "Вчера я прочитал книгу.",
            accept: ["Вчера я прочитал книгу", "Я вчера прочитал книгу", "Вчера я прочитал книгу."],
            hint: { es: "вчера (L9) + СВ прочитать (masculino → прочитал) + книгу (acusativo femenino -а→-у).", en: "вчера (L9) + СВ прочитать (masculine → прочитал) + книгу (accusative feminine -а→-у)." },
          },
          {
            kind: "translate",
            id: "l11-x2",
            es: "Mi hermana ya escribió la carta a las tres de la tarde. (f)",
            answer: "Моя сестра уже написала письмо в три часа дня.",
            accept: ["Моя сестра уже написала письмо в три часа дня", "Сестра уже написала письмо в три часа дня"],
            hint: { es: "уже + СВ написать (femenino → написала) + письмо (neutro) + в три часа дня (3 + часа genitivo singular + дня genitivo).", en: "уже + СВ написать (feminine → написала) + письмо (neuter) + в три часа дня (3 + часа genitive singular + дня genitive)." },
          },
          {
            kind: "order",
            id: "l11-x3",
            words: ["Мы", "ещё", "не", "посмотрели", "фильм", "в", "полвосьмого", "вечера"],
            sentence: { es: "Todavía no vimos la película a las siete y media de la tarde.", en: "We haven't watched the film at half past seven in the evening yet." },
          },
          {
            kind: "error",
            id: "l11-x4",
            sentenceRu: "Я уже был прочитал книгу.",
            errorWord: "был прочитал",
            fixWord: "прочитал",
            explanation: { es: "Con СВ no se usa «был»: el pasado lo lleva el propio verbo (прочитал). «Я уже прочитал».", en: "With СВ no 'был' is used: the past is on the verb itself (прочитал). 'Я уже прочитал'." },
          },
          {
            kind: "translate",
            id: "l11-x5",
            es: "¿Qué hora es? — Menos cinco para las tres.",
            answer: "Который час? — Без пяти три.",
            accept: ["Который час? — Без пяти три", "Который час? Без пяти три", "Сколько сейчас времени? — Без пяти три"],
            hint: { es: "без + genitivo (пяти) + hora (три): «menos cinco para las tres» (2:55).", en: "без + genitive (пяти) + hour (три): 'five to three' (2:55)." },
          },
          {
            kind: "qa",
            id: "l11-x6",
            qRu: "Ты уже сделал уроки?",
            aRu: "Да, уже сделал, в два часа дня.",
            qGloss: { es: "¿Ya hiciste los deberes?", en: "Have you already done your homework?" },
            aGloss: { es: "Sí, ya los hice, a las dos de la tarde.", en: "Yes, I did, at two in the afternoon." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК ----------
  lessonTest: {
    title: { es: "Test — Урок 11: el aspecto perfecto (СВ) y la hora", en: "Test — Lesson 11: the perfective aspect (СВ) and the clock" },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "35 free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      /* __L11_TEST_PART2__ */
      // --- FÁCIL (1-12): formas aisladas ---
      { id: "l11-q1", difficulty: "easy", category: "aspect", prompt: { es: "СВ de «читать» (infinitivo).", en: "СВ of 'читать' (infinitive)." }, answer: "прочитать", trap: { es: "Prefijo про- (atravesar el libro): прочитать (no «начитать»).", en: "Prefix про- (go through the book): прочитать (not 'начитать')." } },
      { id: "l11-q2", difficulty: "easy", category: "aspect", prompt: { es: "СВ de «писать» (infinitivo).", en: "СВ of 'писать' (infinitive)." }, answer: "написать", trap: { es: "Prefijo на- (formar el objeto): написать.", en: "Prefix на- (form the object): написать." } },
      { id: "l11-q3", difficulty: "easy", category: "aspect", prompt: { es: "СВ de «делать» (infinitivo).", en: "СВ of 'делать' (infinitive)." }, answer: "сделать", trap: { es: "Prefijo с- (de golpe): сделать.", en: "Prefix с- (at once): сделать." } },
      { id: "l11-q4", difficulty: "easy", category: "aspect", prompt: { es: "СВ supletivo de «говорить» (infinitivo).", en: "Suppletive СВ of 'говорить' (infinitive)." }, answer: "сказать", trap: { es: "Raíz nueva (supletivo): сказать, no «наговорить».", en: "New root (suppletive): сказать, not 'наговорить'." } },
      { id: "l11-q5", difficulty: "easy", category: "perf", prompt: { es: "Pasado СВ, m: «él leyó (terminó)» — прочитать.", en: "СВ past, m: 'he read (finished)' — прочитать." }, answer: "прочитал" },
      { id: "l11-q6", difficulty: "easy", category: "perf", prompt: { es: "Pasado СВ, f: «ella leyó (terminó)» — прочитать.", en: "СВ past, f: 'she read (finished)' — прочитать." }, answer: "прочитала", trap: { es: "femenino → -ла: прочитала (no «прочитал»).", en: "feminine → -ла: прочитала (not 'прочитал')." } },
      { id: "l11-q7", difficulty: "easy", category: "perf", prompt: { es: "Pasado СВ, pl: «ellos leyeron (terminaron)» — прочитать.", en: "СВ past, pl: 'they read (finished)' — прочитать." }, answer: "прочитали" },
      { id: "l11-q8", difficulty: "easy", category: "perf", prompt: { es: "Pasado СВ, f: «ella escribió (terminó)» — написать.", en: "СВ past, f: 'she wrote (finished)' — написать." }, answer: "написала" },
      { id: "l11-q9", difficulty: "easy", category: "clock", prompt: { es: "«Son la una» (1:00).", en: "'It's one o'clock' (1:00)." }, answer: "час", trap: { es: "Tras 1 → nominativo singular: час (no «часа»).", en: "After 1 → nominative singular: час (not 'часа')." } },
      { id: "l11-q10", difficulty: "easy", category: "clock", prompt: { es: "«Son las dos» (forma de «час»).", en: "'It's two o'clock' (form of 'час')." }, answer: "часа", trap: { es: "Tras 2-4 → genitivo singular: часа.", en: "After 2-4 → genitive singular: часа." } },
      { id: "l11-q11", difficulty: "easy", category: "clock", prompt: { es: "«Son las cinco» (forma de «час»).", en: "'It's five o'clock' (form of 'час')." }, answer: "часов", trap: { es: "Tras 5+ → genitivo plural: часов.", en: "After 5+ → genitive plural: часов." } },
      { id: "l11-q12", difficulty: "easy", category: "clock", prompt: { es: "«Las dos y media» (una palabra).", en: "'Half past two' (one word)." }, answer: "полтретьего", trap: { es: "пол + ordinal genitivo siguiente: 2:30 = полтретьего («la mitad del tercero»).", en: "пол + next ordinal genitive: 2:30 = полтретьего ('the half of the third')." } },
      // --- MEDIO (13-26): completar / traducir corto ---
      { id: "l11-q13", difficulty: "medium", category: "aspect", prompt: { es: "Elige el aspecto: «Leí el libro y lo terminé» — forma verbal.", en: "Pick the aspect: 'I read the book and finished it' — verb form." }, answer: "прочитал", trap: { es: "Resultado → СВ: прочитал (no «читал» НСВ).", en: "Result → СВ: прочитал (not 'читал' НСВ)." } },
      { id: "l11-q14", difficulty: "medium", category: "aspect", prompt: { es: "Elige el aspecto: «Estuve leyendo toda la tarde» — forma verbal.", en: "Pick the aspect: 'I was reading all evening' — verb form." }, answer: "читал", trap: { es: "Duración (весь вечер) → НСВ: читал.", en: "Duration (весь вечер) → НСВ: читал." } },
      { id: "l11-q15", difficulty: "medium", category: "perf", prompt: { es: "Completa: «Анна ___ книгу» (f, СВ прочитать).", en: "Fill in: 'Анна ___ книгу' (f, СВ прочитать)." }, answer: "прочитала", trap: { es: "Анна (femenino) → прочитала (-ла).", en: "Анна (feminine) → прочитала (-ла)." } },
      { id: "l11-q16", difficulty: "medium", category: "perf", prompt: { es: "Completa: «Дети ___ книгу» (pl, СВ прочитать).", en: "Fill in: 'Дети ___ книгу' (pl, СВ прочитать)." }, answer: "прочитали", trap: { es: "дети (plural) → прочитали (-ли).", en: "дети (plural) → прочитали (-ли)." } },
      { id: "l11-q17", difficulty: "medium", category: "perf", prompt: { es: "Completa: «Антон ___ письмо» (m, СВ написать).", en: "Fill in: 'Антон ___ письмо' (m, СВ написать)." }, answer: "написал", trap: { es: "Антон (masculino) → написал (-л); писать + на- → написать.", en: "Антон (masculine) → написал (-л); писать + на- → написать." } },
      { id: "l11-q18", difficulty: "medium", category: "perf", prompt: { es: "Completa: «Моя сестра ___ задачу» (f, СВ решить).", en: "Fill in: 'Моя сестра ___ задачу' (f, СВ решить)." }, answer: "решила", trap: { es: "сестра (femenino) → решила (-ла); решать→решить (-и-). El género lo da el sujeto, no «задача» (también femenino).", en: "сестра (feminine) → решила (-ла); решать→решить (-и-). Gender from the subject, not 'задача' (also feminine)." } },
      { id: "l11-q19", difficulty: "medium", category: "already", prompt: { es: "Completa: «Я ___ прочитал книгу» (ya, m).", en: "Fill in: 'Я ___ прочитал книгу' (already, m)." }, answer: "уже", trap: { es: "Resultado alcanzado → уже + СВ.", en: "Achieved result → уже + СВ." } },
      { id: "l11-q20", difficulty: "medium", category: "already", prompt: { es: "Completa: «Я ___ прочитал книгу» (todavía no, m).", en: "Fill in: 'Я ___ прочитал книгу' (not yet, m)." }, answer: "ещё не", trap: { es: "Orden fijo: ещё не (no «не ещё»).", en: "Fixed order: ещё не (not 'не ещё')." } },
      { id: "l11-q21", difficulty: "medium", category: "already", prompt: { es: "Completa: «Она ___ написала письмо» (ya, f).", en: "Fill in: 'Она ___ написала письмо' (already, f)." }, answer: "уже" },
      { id: "l11-q22", difficulty: "medium", category: "clock", prompt: { es: "Completa: «Сейчас пять ___» (5:00).", en: "Fill in: 'Сейчас пять ___' (5:00)." }, answer: "часов", trap: { es: "Tras 5+ → genitivo plural: часов.", en: "After 5+ → genitive plural: часов." } },
      { id: "l11-q23", difficulty: "medium", category: "clock", prompt: { es: "Completa: «Сейчас три ___» (3:00).", en: "Fill in: 'Сейчас три ___' (3:00)." }, answer: "часа", trap: { es: "Tras 2-4 → genitivo singular: часа.", en: "After 2-4 → genitive singular: часа." } },
      { id: "l11-q24", difficulty: "medium", category: "clock", prompt: { es: "Completa: «Сейчас семь часов ___» (de la mañana).", en: "Fill in: 'Сейчас семь часов ___' (in the morning)." }, answer: "утра", trap: { es: "Parte del día en genitivo: утра (no «утром» instrumental).", en: "Part of day in the genitive: утра (not 'утром' instrumental)." } },
      { id: "l11-q25", difficulty: "medium", category: "clock", prompt: { es: "Traduce la hora: «Menos cuarto para las tres» (2:45).", en: "Translate the time: 'A quarter to three' (2:45)." }, answer: "без четверти три", accept: ["без четверти три", "Без четверти три"], trap: { es: "без + genitivo (четверти) + hora (три): «без четверти три».", en: "без + genitive (четверти) + hour (три): 'без четверти три'." } },
      { id: "l11-q26", difficulty: "medium", category: "clock", prompt: { es: "Traduce la hora: «Las dos y cuarto» (2:15).", en: "Translate the time: 'Quarter past two' (2:15)." }, answer: "четверть третьего", accept: ["четверть третьего", "Четверть третьего"], trap: { es: "четверть + ordinal genitivo siguiente (третьего): 2:15.", en: "четверть + next ordinal genitive (третьего): 2:15." } },
      // --- DIFÍCIL (27-35): frases multi-pieza (СВ + objeto + hora + adverbio) ---
      { id: "l11-q27", difficulty: "hard", category: "perf", prompt: { es: "Traduce: «Antón leyó el libro (lo terminó).»", en: "Translate: 'Anton read the book (finished it).'" }, answer: "Антон прочитал книгу.", accept: ["Антон прочитал книгу", "Антон прочитал книгу."], trap: { es: "СВ прочитать (masculino → прочитал) + книгу (acusativo femenino -а→-у).", en: "СВ прочитать (masculine → прочитал) + книгу (accusative feminine -а→-у)." } },
      { id: "l11-q28", difficulty: "hard", category: "perf", prompt: { es: "Traduce: «Mi hermana escribió una carta (la terminó).»", en: "Translate: 'My sister wrote a letter (finished it).'" }, answer: "Моя сестра написала письмо.", accept: ["Моя сестра написала письмо", "Сестра написала письмо", "Моя сестра написала письмо."], trap: { es: "сестра (femenino) → написала (-ла); писать + на- → написать; письмо (neutro, sin cambio).", en: "сестра (feminine) → написала (-ла); писать + на- → написать; письмо (neuter, no change)." } },
      { id: "l11-q29", difficulty: "hard", category: "clock", prompt: { es: "Traduce: «La clase empieza a las ocho de la mañana.»", en: "Translate: 'The class starts at eight in the morning.'" }, answer: "Урок начинается в восемь часов утра.", accept: ["Урок начинается в восемь часов утра", "Урок начинается в восемь часов утра."], trap: { es: "в + 8 + часов (genitivo plural) + утра (genitivo): «в восемь часов утра».", en: "в + 8 + часов (genitive plural) + утра (genitive): 'в восемь часов утра'." } },
      { id: "l11-q30", difficulty: "hard", category: "already", prompt: { es: "Traduce: «Todavía no leí el libro.» (m)", en: "Translate: 'I haven't read the book yet.' (m)" }, answer: "Я ещё не прочитал книгу.", accept: ["Я ещё не прочитал книгу", "Ещё не прочитал книгу", "Я ещё не прочитал книгу."], trap: { es: "ещё не + СВ прочитать (masculino → прочитал) + книгу (acusativo). Orden fijo «ещё не», sin «был».", en: "ещё не + СВ прочитать (masculine → прочитал) + книгу (accusative). Fixed order 'ещё не', no 'был'." } },
      { id: "l11-q31", difficulty: "hard", category: "already", prompt: { es: "Traduce: «Ana ya resolvió el problema.» (f)", en: "Translate: 'Anna has already solved the problem.' (f)" }, answer: "Анна уже решила задачу.", accept: ["Анна уже решила задачу", "Уже решила задачу", "Анна уже решила задачу."], trap: { es: "уже + СВ решить (femenino → решила) + задачу (acusativo femenino -а→-у).", en: "уже + СВ решить (feminine → решила) + задачу (accusative feminine -а→-у)." } },
      { id: "l11-q32", difficulty: "hard", category: "clock", prompt: { es: "Traduce: «Cenamos a las siete y media de la tarde.»", en: "Translate: 'We have dinner at half past seven in the evening.'" }, answer: "Мы ужинаем в полвосьмого вечера.", accept: ["Мы ужинаем в полвосьмого вечера", "Ужинаем в полвосьмого вечера", "Мы ужинаем в полвосьмого вечера."], trap: { es: "пол + 8.º ordinal genitivo (восьмого) + вечера (genitivo): 7:30 de la tarde", en: "пол + 8th ordinal genitive (восьмого) + вечера (genitive): 7:30 in the evening" } },
      { id: "l11-q33", difficulty: "hard", category: "aspect", prompt: { es: "Traduce: «Ayer hice los deberes y leí el libro entero.» (m)", en: "Translate: 'Yesterday I did my homework and read the whole book.' (m)" }, answer: "Вчера я сделал уроки и прочитал книгу.", accept: ["Вчера я сделал уроки и прочитал книгу", "Я вчера сделал уроки и прочитал книгу", "Вчера я сделал уроки и прочитал книгу."], trap: { es: "вчера (L9) + СВ сделать (masculino) + СВ прочитать (masculino): dos resultados encadenados → СВ en ambos.", en: "вчера (L9) + СВ сделать (masculine) + СВ прочитать (masculine): two chained results → СВ in both." } },
      { id: "l11-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Моя сестра уже написала письмо в три часа дня.", accept: ["Моя сестра уже написала письмо в три часа дня", "Моя сестра уже написала письмо в три часа дня."], words: ["Моя", "сестра", "уже", "написала", "письмо", "в", "три", "часа", "дня"], trap: { es: "Sujeto (femenino) + ya + СВ (написала, femenino) + objeto (письмо) + hora (в три часа дня).", en: "Subject (feminine) + already + СВ (написала, feminine) + object (письмо) + time (в три часа дня)." } },
      { id: "l11-q35", difficulty: "hard", category: "perf", prompt: { es: "Traduce: «Ayer leí el libro, ya hice los deberes, y a las siete y media de la tarde vi una película.» (m)", en: "Translate: 'Yesterday I read the book, already did my homework, and at half past seven in the evening I watched a film.' (m)" }, answer: "Вчера я прочитал книгу, уже сделал уроки, а в полвосьмого вечера посмотрел фильм.", accept: ["Вчера я прочитал книгу, уже сделал уроки, а в полвосьмого вечера посмотрел фильм", "Вчера я прочитал книгу, уже сделал уроки, а в полвосьмого вечера посмотрел фильм."], trap: { es: "3× СВ (прочитал, сделал, посмотрел) encadenados; hora полвосьмого вечера (7:30 de la tarde).", en: "3× СВ (прочитал, сделал, посмотрел) chained; time полвосьмого вечера (7:30 in the evening)." } },
    ],
  },
};
