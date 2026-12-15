import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE II · УРОК 15 — «Повторение (уроки 7–14)»
//  PDF: «Дорога в Россию 1», Урок 15 (lección de repaso y control).
//  Es la ÚLTIMA lección del Libro 1: consolida los уроки 7–14 y cierra
//  el nivel A1. No introduce gramática nueva, sino que RETICULA lo
//  aprendido en cinco ejes:
//    1. Los SEIS CASOS de un vistazo (nominativo, genitivo, dativo,
//       acusativo, instrumental, preposicional) — cuándo se usa cada uno.
//       Fuentes: acusativo (Урок 8), instrumental (Урок 10), genitivo
//       (Урок 12), dativo (Урок 7 «нравится» + Урок 13 «Мне 20 лет»),
//       preposicional (Урок 8 «в Москве»).
//    2. ASPECTO × TIEMPO: la rejilla 2×3 (НСВ/СВ × presente/pasado/
//       futuro). El СВ no tiene presente; el НСВ reparte presente y
//       futuro compuesto. Fuentes: presente НСВ (Урок 8), pasado
//       (Урок 9), aspecto (Урок 11), futuro (Урок 13).
//    3. EXISTENCIA Y ATRIBUCIÓN (la familia «sin sujeto»): У меня
//       есть/нет (Урок 12), Мне нравится (Урок 7), Мне 20 лет (Урок 13),
//       БЫТЬ + instrumental (Урок 10). El «experimentador/poseedor» no
//       es el sujeto gramatical, sino dativo o genitivo.
//    4. ORACIONES COMPLEJAS: что (Урок 7), потому что/поэтому (Урок 7),
//       когда/если (Урок 14), и/а/но. Combinar cláusulas.
//    5. PRODUCCIÓN INTEGRADA: una narración A1 que combina casos,
//       aspectos, tiempos y subordinadas + autoevaluación.
//  Con esto el alumno dispone del cuadro completo del A1: seis casos,
//  dos aspectos en tres tiempos, posesión/edad/gusto, y oraciones
//  complejas. Es el cierre del Дорога в Россию 1.
// ============================================================

export const L15_MODULE: DorogaModule = {
  id: "l15",
  book: 1,
  lesson: 15,
  fase: "II",
  urokTitleRu: "Повторение (уроки 7–14)",
  urokTitleEs: "Repaso (уроки 7–14)",
  skill: {
    es: "Reconocer y usar los SEIS casos rusos por su función (sujeto, objeto, posesión, etc.).\nConjugar la rejilla aspecto×tiempo (НСВ/СВ × presente/pasado/futuro) eligiendo el aspecto por proceso-vs-resultado.\nConstruir las cuatro estructuras sin sujeto: У меня есть/нет, Мне нравится, Мне 20 лет, был студентом.\nCombinar cláusulas con что/потому что/когда/если.\nRedactar una narración A1 integrando todo el Fase II.",
    en: "Recognize and use the SIX Russian cases by function (subject, object, possession, etc.).\nConjugate the aspect×tense grid (НСВ/СВ × present/past/future) choosing aspect by process-vs-result.\nBuild the four subjectless structures: У меня есть/нет, Мне нравится, Мне 20 лет, был студентом.\nCombine clauses with что/потому что/когда/если.\nWrite an A1 narrative integrating all of Phase II.",
  },
  requires: ["l7", "l8", "l9", "l10", "l11", "l12", "l13", "l14"], // todo el bloque 7-14

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 1.1 Los seis casos de un vistazo ----
    {
      id: "l15-cases-review",
      ruleStructured: {
        lead: { es: "El ruso tiene SEIS casos. Cada caso responde a una pregunta clave y marca la función del sustantivo en la frase: nominativo (¿qué? sujeto), genitivo (¿de quién? posesión/ausencia/cantidad), dativo (¿a quién? experimentador/receptor), acusativo (¿qué/a quién? objeto/dirección), instrumental (¿con qué/con quién? medio/compañía/predicado), preposicional (¿dónde/de qué? lugar/tema).", en: "Russian has SIX cases. Each case answers a key question and marks the noun's function in the sentence: nominative (what? subject), genitive (whose? possession/absence/quantity), dative (to whom? experiencer/recipient), accusative (what/whom? object/direction), instrumental (with what/whom? means/company/predicate), prepositional (where/about what? location/topic)." },
        points: [
          { tag: { es: "nom", en: "nom" }, text: { es: "Sujeto y «1» en numerales: «Студент читает» (sujeto), «Мне 21 год» (1→год nom.sg). Урок 8.", en: "Subject and '1' in numerals: 'Студент читает' (subject), 'Мне 21 год' (1→год nom.sg). Lesson 8." } },
          { tag: { es: "gen", en: "gen" }, text: { es: "Posesión, ausencia, cantidad 5+: «книга Анны» (de Ana), «нет книги» (no hay), «5 книг». Урок 12.", en: "Possession, absence, quantity 5+: 'книга Анны' (Ana's), 'нет книги' (there isn't), '5 книг'. Lesson 12." } },
          { tag: { es: "dat", en: "dat" }, text: { es: "Experimentador y receptor: «Мне нравится» (a mí me gusta, Урок 7), «Мне 20 лет» (tengo 20, Урок 13), «позвоню тебе» (a ti).", en: "Experiencer and recipient: 'Мне нравится' (I like, Lesson 7), 'Мне 20 лет' (I'm 20, Lesson 13), 'позвоню тебе' (to you)." } },
          { tag: { es: "acc", en: "acc" }, text: { es: "Objeto directo y dirección: «читать книгу» (Урок 8), «в школу» (В+acc dirección, Урок 9).", en: "Direct object and direction: 'читать книгу' (Lesson 8), 'в школу' (В+acc direction, Lesson 9)." } },
          { tag: { es: "instr", en: "instr" }, text: { es: "Medio, compañía, predicado: «с другом» (con, Урок 10), «на автобусе» (en autobús), «был студентом» (predicado, Урок 10).", en: "Means, company, predicate: 'с другом' (with, Lesson 10), 'на автобусе' (by bus), 'был студентом' (predicate, Lesson 10)." } },
          { tag: { es: "prep", en: "prep" }, text: { es: "Lugar y tema (con В/НА/О): «в Москве» (en Moscú, Урок 8), «о книге» (sobre el libro). Siempre con preposición.", en: "Location and topic (with В/НА/О): 'в Москве' (in Moscow, Lesson 8), 'о книге' (about the book). Always with a preposition." } },
        ],
      },
      title: {
        es: "Los seis casos de un vistazo: función y pregunta clave",
        en: "The six cases at a glance: function and key question",
      },
      rule: {
        es: "El ruso reparte cada sustantivo, adjetivo y pronombre en seis casos, y cada caso codifica una función gramatical distinta. La manera más rápida de identificar un caso es por la PREGUNTA que responde: el nominativo responde «кто? что?» (¿quién? ¿qué?) y marca el sujeto —«Студент читает» (el estudiante lee)— y también la forma tras «1» en los numerales —«Мне 21 год» (1→nom.sg). El genitivo responde «кого? чего?» (¿de quién? ¿de qué?) y marca posesión —«книга Анны» (el libro de Ana)—, ausencia —«У меня нет книги» (no tengo libro)— y cantidad a partir de 5 —«5 книг» (cinco libros). El dativo responde «кому? чему?» (¿a quién? ¿a qué?) y marca al experimentador o receptor: «Мне нравится город» (a mí me gusta la ciudad, Урок 7), «Мне 20 лет» (tengo 20 años, Урок 13), «Я позвоню тебе» (te llamaré a ti). El acusativo responde «кого? что?» (¿a quién? ¿qué?) y marca el objeto directo —«Я читаю книгу»— y la dirección de movimiento —«Я иду в школу» (В + acusativo, Урок 9). El instrumental responde «кем? чем?» (¿con quién? ¿con qué?) y marca el medio —«на автобусе» (en autobús)—, la compañía —«с другом» (con un amigo)— y el predicado nominal en pasado —«Он был студентом» (él era estudiante, Урок 10). El preposicional responde «о ком? о чём?» / «где?» y marca siempre el lugar o el tema con una preposición —«в Москве» (en Moscú), «о книге» (sobre el libro). La regla práctica del A1: si el sustantivo va solo como sujeto → nominativo; si es objeto directo o destino de movimiento → acusativo; si es posesor o ausente o contado a partir de 5 → genitivo; si es el que siente o recibe → dativo; si va con «с»/«на»(transporte) o es predicado → instrumental; si va con В/НА/О de lugar o tema → preposicional.",
        en: "Russian distributes each noun, adjective and pronoun into six cases, and each case encodes a different grammatical function. The quickest way to identify a case is by the QUESTION it answers: the nominative answers 'кто? что?' (who? what?) and marks the subject —'Студент читает' (the student reads)— and also the form after '1' in numerals —'Мне 21 год' (1→nom.sg). The genitive answers 'кого? чего?' (whose? of what?) and marks possession —'книга Анны' (Ana's book)—, absence —'У меня нет книги' (I have no book)— and quantity from 5 on —'5 книг' (five books). The dative answers 'кому? чему?' (to whom? to what?) and marks the experiencer or recipient: 'Мне нравится город' (I like the city, Lesson 7), 'Мне 20 лет' (I'm 20, Lesson 13), 'Я позвоню тебе' (I'll call you). The accusative answers 'кого? что?' (whom? what?) and marks the direct object —'Я читаю книгу'— and the direction of movement —'Я иду в школу' (В + accusative, Lesson 9). The instrumental answers 'кем? чем?' (with whom? with what?) and marks the means —'на автобусе' (by bus)—, the company —'с другом' (with a friend)— and the nominal predicate in the past —'Он был студентом' (he was a student, Lesson 10). The prepositional answers 'о ком? о чём?' / 'где?' and always marks location or topic with a preposition —'в Москве' (in Moscow), 'о книге' (about the book). The practical A1 rule: if the noun stands alone as the subject → nominative; if it is a direct object or movement destination → accusative; if it is a possessor or absent or counted from 5 → genitive; if it is the one who feels or receives → dative; if it goes with 'с'/'на'(transport) or is a predicate → instrumental; if it goes with В/НА/О of place or topic → prepositional.",
      },
      why: {
        es: "Cada caso ruso es la cara visible de algo que en español hace una preposición. El genitivo es tu «de»: «книга Анны» = «el libro de Ana»; «нет книги» = «no hay libro de». El dativo es tu «a» del objeto indirecto: «позвоню тебе» = «llamaré a ti», «мне нравится» = «a mí me gusta». El instrumental es tu «con» y tu «en» de transporte: «с другом» = «con un amigo», «на автобусе» = «en autobús». El preposicional es tu «en/sobre» de lugar y tema: «в Москве» = «en Moscú», «о книге» = «sobre el libro». El nominativo es el sujeto, sin preposición, como en español.\n\nLo inevitable es que el acusativo también tenga cara española: es la «a personal». Tú dices «veo al pintor» (animado, con «a») pero «veo la casa» (inanimado, sin «a»); el ruso marca igual esa distinción animado/inanimado. Y como el ruso carga la función en la desinencia y no en la preposición, el orden de palabras queda libre: «Анна читает книгу» y «Книгу читает Анна» significan lo mismo. Seis casos = seis trabajos que el español reparte entre «a/de/con/en» y el orden.",
        en: "Each Russian case is the visible face of something Spanish does with a preposition. The genitive is your 'de': 'книга Анны' = 'el libro de Ana'; 'нет книги' = 'no hay libro de'. The dative is your 'a' of the indirect object: 'позвоню тебе' = 'llamaré a ti', 'мне нравится' = 'a mí me gusta'. The instrumental is your 'con' and your 'en' of transport: 'с другом' = 'con un amigo', 'на автобусе' = 'en autobús'. The prepositional is your 'en/sobre' of place and topic: 'в Москве' = 'en Moscú', 'о книге' = 'sobre el libro'. The nominative is the subject, with no preposition, as in Spanish.\n\nThe inevitable part is that the accusative also has a Spanish face: it is the 'a personal'. You say 'veo al pintor' (animate, with 'a') but 'veo la casa' (inanimate, without 'a'); Russian marks that same animate/inanimate distinction. And since Russian loads the function onto the ending rather than the preposition, word order becomes free: 'Анна читает книгу' and 'Книгу читает Анна' mean the same. Six cases = six jobs that Spanish distributes among 'a/de/con/en' and word order.",
      },
      table: {
        caption: {
          es: "Los seis casos: pregunta clave, función y ejemplo (con el урок de origen)",
          en: "The six cases: key question, function and example (with the source lesson)",
        },
        headers: [
          { es: "caso", en: "case" },
          { es: "pregunta", en: "question" },
          { es: "función", en: "function" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "nominativo", en: "nominative" }, cells: ["кто? что?", "sujeto; «1»", "Студент читает. / Мне 21 год (L8)"] },
          { label: { es: "genitivo", en: "genitive" }, cells: ["кого? чего?", "posesión/ausencia/5+", "книга Анны; нет книги; 5 книг (L12)"] },
          { label: { es: "dativo", en: "dative" }, cells: ["кому? чему?", "experimentador/receptor", "Мне нравится; Мне 20 лет (L7/L13)"] },
          { label: { es: "acusativo", en: "accusative" }, cells: ["кого? что?", "objeto/dirección", "читать книгу; в школу (L8/L9)"] },
          { label: { es: "instrumental", en: "instrumental" }, cells: ["кем? чем?", "medio/compañía/predicado", "с другом; был студентом (L10)"] },
          { label: { es: "preposicional", en: "prepositional" }, cells: ["где? о чём?", "lugar/tema (+prep)", "в Москве; о книге (L8)"] },
        ],
      },
      examples: [
        { ru: "Студент читает книгу в библиотеке.", es: "El estudiante lee un libro en la biblioteca. (nom + acc + prep)", en: "The student reads a book in the library. (nom + acc + prep)" },
        { ru: "У меня нет времени.", es: "No tengo tiempo. (gen: нет + времени)", en: "I have no time. (gen: нет + времени)" },
        { ru: "Мне нравится этот город.", es: "Me gusta esta ciudad. (dat + nom)", en: "I like this city. (dat + nom)" },
        { ru: "Я иду в школу с другом.", es: "Voy al colegio con un amigo. (acc + instr)", en: "I go to school with a friend. (acc + instr)" },
        { ru: "Он был студентом.", es: "Él era estudiante. (instr predicado)", en: "He was a student. (instr predicate)" },
        { ru: "Книга Анны лежит на столе.", es: "El libro de Ana está sobre la mesa. (gen + prep)", en: "Ana's book lies on the table. (gen + prep)" },
      ],
      microCheck: [
        {
          prompt: { es: "¿En qué caso va «Анны»?", en: "What case is 'Анны' in?" },
          ru: "книга Анны",
          options: ["genitivo", "dativo", "acusativo", "instrumental"],
          answer: "genitivo",
          explanation: { es: "«Анны» responde «кого?» (¿de quién?) → genitivo de posesión (L12).", en: "'Анны' answers 'кого?' (whose?) → genitive of possession (L12)." },
          trap: { es: "Trampa: el posesor va en genitivo, no en dativo; el dativo es para el receptor/experimentador.", en: "Trap: the possessor goes in the genitive, not the dative; the dative is for the recipient/experiencer." },
        },
        {
          prompt: { es: "¿En qué caso va «Мне»?", en: "What case is 'Мне' in?" },
          ru: "Мне нравится город",
          options: ["dativo", "nominativo", "genitivo", "acusativo"],
          answer: "dativo",
          explanation: { es: "«Мне» responde «кому?» (¿a quién?) → dativo experimentador (L7).", en: "'Мне' answers 'кому?' (to whom?) → dative experiencer (L7)." },
          trap: { es: "Trampa: «Мне» es dativo (a mí), no nominativo; el sujeto es «город» (lo que gusta).", en: "Trap: 'Мне' is dative (to me), not nominative; the subject is 'город' (what is pleasing)." },
        },
        {
          prompt: { es: "¿En qué caso va «школу»?", en: "What case is 'школу' in?" },
          ru: "Я иду в школу",
          options: ["acusativo", "preposicional", "genitivo", "instrumental"],
          answer: "acusativo",
          explanation: { es: "В + acusativo = dirección (a dónde); В + preposicional = lugar (dónde). «в школу» es dirección → acusativo (L9).", en: "В + accusative = direction (where to); В + prepositional = location (where). 'в школу' is direction → accusative (L9)." },
          trap: { es: "Trampa: «в школе» (preposicional) = en el colegio (lugar); «в школу» (acusativo) = al colegio (dirección).", en: "Trap: 'в школе' (prepositional) = in school (location); 'в школу' (accusative) = to school (direction)." },
        },
        {
          prompt: { es: "¿En qué caso va «студентом»?", en: "What case is 'студентом' in?" },
          ru: "Он был студентом",
          options: ["instrumental", "nominativo", "dativo", "acusativo"],
          answer: "instrumental",
          explanation: { es: "El predicado nominal tras БЫТЬ (pasado) va en instrumental: был студентом (L10).", en: "The nominal predicate after БЫТЬ (past) goes in the instrumental: был студентом (L10)." },
          trap: { es: "Trampa: en presente el predicado va en nominativo (он студент); en pasado, en instrumental (был студентом).", en: "Trap: in the present the predicate goes in the nominative (он студент); in the past, in the instrumental (был студентом)." },
        },
        {
          prompt: { es: "¿En qué caso va «Москве»?", en: "What case is 'Москве' in?" },
          ru: "Я живу в Москве",
          options: ["preposicional", "acusativo", "genitivo", "dativo"],
          answer: "preposicional",
          explanation: { es: "В + preposicional = lugar (¿dónde?): в Москве (L8).", en: "В + prepositional = location (where?): в Москве (L8)." },
          trap: { es: "Trampa: «в Москву» (acusativo) = a Moscú (dirección); «в Москве» (preposicional) = en Moscú (lugar).", en: "Trap: 'в Москву' (accusative) = to Moscow (direction); 'в Москве' (prepositional) = in Moscow (location)." },
        },
        {
          prompt: { es: "¿En qué caso va «книги»?", en: "What case is 'книги' in?" },
          ru: "У меня нет книги",
          options: ["genitivo", "nominativo", "acusativo", "preposicional"],
          answer: "genitivo",
          explanation: { es: "Tras «нет» (ausencia) → genitivo: нет книги (L12).", en: "After 'нет' (absence) → genitive: нет книги (L12)." },
          trap: { es: "TRAMPA: el hispanohablante tiende a dejar «книга» en nominativo; pero «нет» exige genitivo: нет книги.", en: "TRAP: the Spanish speaker tends to leave 'книга' in the nominative; but 'нет' requires the genitive: нет книги." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "cases",
        anchor: "six-cases-review",
        label: { es: "Los seis casos en Teoría", en: "The six cases in Theory" },
      },
    },

    // ---- 1.2 Aspecto × tiempo: la rejilla 2×3 ----
    {
      id: "l15-aspect-tenses",
      ruleStructured: {
        lead: { es: "El ruso conjuga DOS aspectos (НСВ proceso / СВ resultado) en TRES tiempos (presente, pasado, futuro), pero la rejilla no es completa: el СВ NO tiene presente. Resultado: 2×3 = 6 casillas, pero una está vacía (СВ + presente = futuro simple).", en: "Russian conjugates TWO aspects (НСВ process / СВ result) in THREE tenses (present, past, future), but the grid is not complete: СВ has NO present. Result: 2×3 = 6 cells, but one is empty (СВ + present = simple future)." },
        points: [
          { tag: { es: "presente", en: "present" }, text: { es: "SOLO НСВ: «Я читаю» (leo ahora / suelo leer). El СВ no existe en presente.", en: "ONLY НСВ: 'Я читаю' (I read now / I usually read). СВ does not exist in the present." } },
          { tag: { es: "pasado", en: "past" }, text: { es: "AMBOS: «Я читал» (НСВ, leía) / «Я прочитал» (СВ, leí y terminé). L9 + L11.", en: "BOTH: 'Я читал' (НСВ, I was reading) / 'Я прочитал' (СВ, I read and finished). L9 + L11." } },
          { tag: { es: "futuro НСВ", en: "НСВ future" }, text: { es: "COMPUESTO: «быть» conj. + infinitivo: «Я буду читать» (estaré leyendo). L13.", en: "COMPOUND: conj. 'быть' + infinitive: 'Я буду читать' (I'll be reading). L13." } },
          { tag: { es: "futuro СВ", en: "СВ future" }, text: { es: "SIMPLE: forma conjugada del perfectivo: «Я прочитаю» (habré leído). El СВ «libera» su presente para el futuro. L13.", en: "SIMPLE: conjugated form of the perfective: 'Я прочитаю' (I'll have read). СВ 'frees' its present for the future. L13." } },
          { tag: { es: "= 1 lógica", en: "= 1 logic" }, text: { es: "La elección proceso-vs-resultado es la MISMA en pasado y futuro (L11): una sola pregunta decide el aspecto en cualquier tiempo.", en: "The process-vs-result choice is the SAME in past and future (L11): a single question decides the aspect in any tense." } },
          { tag: { es: "casilla vacía", en: "empty cell" }, text: { es: "СВ + presente = Ø. Por eso «Я прочитаю» (СВ) es futuro, no presente: el prefijo «про-» marca el СВ, que carece de presente.", en: "СВ + present = Ø. That is why 'Я прочитаю' (СВ) is future, not present: the prefix 'про-' marks СВ, which lacks a present." } },
        ],
      },
      title: {
        es: "Aspecto × tiempo: la rejilla 2×3 (НСВ/СВ × presente/pasado/futuro)",
        en: "Aspect × tense: the 2×3 grid (НСВ/СВ × present/past/future)",
      },
      rule: {
        es: "El sistema verbal del ruso se organiza en una rejilla de dos dimensiones: el aspecto (НСВ imperfectivo = proceso, frente a СВ perfectivo = resultado) y el tiempo (presente, pasado, futuro). En principio son 2×3 = 6 casillas, pero el sistema tiene una asimetría estructural: el aspecto perfectivo (СВ) NO tiene presente. Esto deja la rejilla así: en PRESENTE solo existe el НСВ («Я читаю» = leo ahora, o suelo leer; el СВ no aparece); en PASADO ambos aspectos son posibles y se oponen («Я читал» НСВ = estaba leyendo / leía, sin compromiso de fin; «Я прочитал» СВ = leí y terminé); en FUTURO ambos aspectos son posibles pero con formas distintas: el НСВ forma un futuro COMPUESTO con el auxiliar «быть» conjugado más el infinitivo («Я буду читать» = estaré leyendo / voy a leer), mientras que el СВ forma un futuro SIMPLE con su propia forma conjugada («Я прочитаю» = habré leído / terminaré de leer). La casilla vacía —СВ + presente— es la clave de todo el sistema: como el СВ no tiene presente, su forma conjugada «se convierte» en futuro, y por eso «Я прочитаю» se conjuga con desinencias que se parecen a las del presente НСВ pero se lee como futuro. La lógica de elección es única y se introdujo en el Урок 11: ¿describo el proceso (НСВ) o el resultado (СВ)? Esa misma pregunta decide el aspecto en pasado y en futuro, lo que ahorra memoria: una lógica, dos tiempos. El presente es el único tiempo que no exige elegir, porque solo permite el НСВ.",
        en: "The Russian verbal system is organized in a two-dimensional grid: aspect (НСВ imperfective = process, vs СВ perfective = result) and tense (present, past, future). In principle there are 2×3 = 6 cells, but the system has a structural asymmetry: the perfective aspect (СВ) has NO present. This leaves the grid as follows: in the PRESENT only НСВ exists ('Я читаю' = I read now, or I usually read; СВ does not appear); in the PAST both aspects are possible and oppose each other ('Я читал' НСВ = I was reading / I read, with no commitment to finishing; 'Я прочитал' СВ = I read and finished); in the FUTURE both aspects are possible but with different forms: НСВ forms a COMPOUND future with the conjugated auxiliary 'быть' plus the infinitive ('Я буду читать' = I'll be reading / I'm going to read), while СВ forms a SIMPLE future with its own conjugated form ('Я прочитаю' = I'll have read / I'll finish reading). The empty cell —СВ + present— is the key to the whole system: since СВ has no present, its conjugated form 'becomes' the future, and that is why 'Я прочитаю' is conjugated with endings that resemble those of the НСВ present but is read as future. The choice logic is unique and was introduced in Lesson 11: do I describe the process (НСВ) or the result (СВ)? That same question decides the aspect in the past and in the future, which saves memory: one logic, two tenses. The present is the only tense that does not require choosing, because it only allows НСВ.",
      },
      why: {
        es: "El español ya separa proceso de resultado, pero lo hace con tiempos del pasado: el imperfecto es el proceso («leía», «estaba leyendo») y el indefinido es el resultado cumplido («leí»). Esa es exactamente la oposición НСВ/СВ del ruso en pasado: «Я читал» (НСВ, leía) frente a «Я прочитал» (СВ, leí y terminé). Tu «leía/leí» es la misma frontera que «читал/прочитал»: el español la llama tiempos, el ruso la llama aspectos, pero es el mismo corte cognitivo.\n\nLo inevitable es que el ruso extienda ese corte al futuro, donde el español no lo marca. Como el español dice «leeré» sin decidir proceso o resultado, el ruso te obliga a elegir: «буду читать» (НСВ, estaré leyendo, proceso) frente a «прочитаю» (СВ, habré leído, resultado). Y aquí brilla la casilla vacía: el СВ no tiene presente, así que su forma conjugada «cae» en futuro — por eso «прочитаю» se lee como futuro aunque sus desinencias parezcan presentes. Una sola lógica proceso-vs-resultado, dos tiempos donde el español solo la usa en uno.",
        en: "Spanish already separates process from result, but it does so with past tenses: the imperfect is the process ('leía', 'estaba leyendo') and the preterite is the fulfilled result ('leí'). That is exactly the Russian НСВ/СВ opposition in the past: 'Я читал' (НСВ, I was reading) versus 'Я прочитал' (СВ, I read and finished). Your 'leía/leí' is the same frontier as 'читал/прочитал': Spanish calls them tenses, Russian calls them aspects, but it is the same cognitive cut.\n\nThe inevitable part is that Russian extends that cut to the future, where Spanish does not mark it. Since Spanish says 'leeré' without deciding process or result, Russian forces you to choose: 'буду читать' (НСВ, I'll be reading, process) versus 'прочитаю' (СВ, I'll have read, result). And here the empty cell shines: СВ has no present, so its conjugated form 'falls' into the future — that is why 'прочитаю' reads as future even though its endings look present. One process-vs-result logic, two tenses where Spanish uses it in only one.",
      },
      table: {
        caption: {
          es: "Rejilla aspecto × tiempo (2×3, con la casilla СВ+presente vacía)",
          en: "Aspect × tense grid (2×3, with the СВ+present cell empty)",
        },
        headers: [
          { es: "aspecto \\ tiempo", en: "aspect \\ tense" },
          { es: "presente", en: "present" },
          { es: "pasado", en: "past" },
          { es: "futuro", en: "future" },
        ],
        rows: [
          { label: { es: "НСВ (proceso)", en: "НСВ (process)" }, cells: ["Я читаю", "Я читал (leía)", "Я буду читать (estaré leyendo)"] },
          { label: { es: "СВ (resultado)", en: "СВ (result)" }, cells: ["— (sin presente)", "Я прочитал (leí y terminé)", "Я прочитаю (habré leído)"] },
        ],
      },
      examples: [
        { ru: "Я читаю книгу каждый вечер. (НСВ presente, habitual)", es: "Leo un libro cada tarde.", en: "I read a book every evening." },
        { ru: "Я читал книгу, когда он пришёл. (НСВ pasado, proceso)", es: "Leía el libro cuando él llegó.", en: "I was reading the book when he arrived." },
        { ru: "Я прочитал книгу вчера. (СВ pasado, resultado)", es: "Terminé el libro ayer.", en: "I finished the book yesterday." },
        { ru: "Я буду читать журнал весь вечер. (НСВ futuro, proceso)", es: "Estaré leyendo la revista toda la tarde.", en: "I'll be reading the magazine all evening." },
        { ru: "Я прочитаю эту книгу завтра. (СВ futuro, resultado)", es: "Mañana habré leído este libro.", en: "Tomorrow I'll have read this book." },
        { ru: "Что ты будешь делать завтра? (НСВ futuro, plan)", es: "¿Qué harás mañana?", en: "What will you do tomorrow?" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Leo cada tarde».", en: "Complete: 'I read every evening'." },
          ru: "Я ___ книгу каждый вечер.",
          options: ["читаю", "прочитаю", "читал", "буду читать"],
          answer: "читаю",
          explanation: { es: "Presente habitual → solo НСВ: Я читаю.", en: "Habitual present → only НСВ: Я читаю." },
          trap: { es: "Trampa: «прочитаю» es СВ futuro; el presente solo permite НСВ: читаю.", en: "Trap: 'прочитаю' is СВ future; the present only allows НСВ: читаю." },
        },
        {
          prompt: { es: "Completa: «Leía cuando él llegó».", en: "Complete: 'I was reading when he arrived'." },
          ru: "Я ___ книгу, когда он пришёл.",
          options: ["читал", "прочитал", "читаю", "буду читать"],
          answer: "читал",
          explanation: { es: "Proceso simultáneo en pasado → НСВ: Я читал.", en: "Simultaneous process in the past → НСВ: Я читал." },
          trap: { es: "Trampa: «прочитал» (СВ) sería «terminé de leer»; el proceso simultáneo pide НСВ: читал.", en: "Trap: 'прочитал' (СВ) would be 'I finished reading'; the simultaneous process asks for НСВ: читал." },
        },
        {
          prompt: { es: "Completa: «Terminé el libro ayer».", en: "Complete: 'I finished the book yesterday'." },
          ru: "Я ___ книгу вчера.",
          options: ["прочитал", "читал", "читаю", "буду читать"],
          answer: "прочитал",
          explanation: { es: "«вчера» + resultado → СВ: Я прочитал (L11).", en: "'вчера' + result → СВ: Я прочитал (L11)." },
          trap: { es: "Trampa: «читал» (НСВ) dejaría abierto si terminé; el cumplimiento pide СВ: прочитал.", en: "Trap: 'читал' (НСВ) would leave open whether I finished; fulfillment asks for СВ: прочитал." },
        },
        {
          prompt: { es: "Completa: «Estaré leyendo toda la tarde».", en: "Complete: 'I will be reading all evening'." },
          ru: "Я ___ журнал весь вечер.",
          options: ["буду читать", "прочитаю", "читаю", "читал"],
          answer: "буду читать",
          explanation: { es: "«весь вечер» + proceso → НСВ futuro compuesto: буду читать (L13).", en: "'весь вечер' + process → НСВ compound future: буду читать (L13)." },
          trap: { es: "Trampa: «прочитаю» (СВ futuro) sería «terminaré»; el proceso continuo pide НСВ: буду читать.", en: "Trap: 'прочитаю' (СВ future) would be 'I'll finish'; continuous process asks for НСВ: буду читать." },
        },
        {
          prompt: { es: "Completa: «Mañana habré leído este libro».", en: "Complete: 'Tomorrow I will have read this book'." },
          ru: "Я ___ эту книгу завтра.",
          options: ["прочитаю", "буду читать", "читаю", "читал"],
          answer: "прочитаю",
          explanation: { es: "«завтра» + resultado → СВ futuro simple: прочитаю (L13).", en: "'завтра' + result → СВ simple future: прочитаю (L13)." },
          trap: { es: "Trampa: «буду читать» (НСВ) sería «estaré leyendo»; el cumplimiento pide СВ: прочитаю.", en: "Trap: 'буду читать' (НСВ) would be 'I'll be reading'; fulfillment asks for СВ: прочитаю." },
        },
        {
          prompt: { es: "¿Presente o futuro?", en: "Present or future?" },
          ru: "Я прочитаю книгу.",
          options: ["futuro", "presente", "pasado", "condicional"],
          answer: "futuro",
          explanation: { es: "«прочитаю» es СВ (prefijo про-); el СВ no tiene presente → la casilla СВ+presente está vacía → es futuro.", en: "'прочитаю' is СВ (prefix про-); СВ has no present → the СВ+present cell is empty → it is future." },
          trap: { es: "TRAMPA: las desinencias se parecen al presente НСВ, pero el prefijo «про-» marca СВ, que carece de presente.", en: "TRAP: the endings resemble the НСВ present, but the prefix 'про-' marks СВ, which lacks a present." },
        },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "aspect",
        anchor: "aspect-tense-grid",
        label: { es: "Rejilla aspecto×tiempo en Teoría", en: "Aspect×tense grid in Theory" },
      },
    },

    // ---- 1.3 Existencia y atribución (la familia «sin sujeto») ----
    {
      id: "l15-existence-dative",
      ruleStructured: {
        lead: { es: "Cuatro construcciones A1 comparten una lógica: el «experimentador/poseedor» NO es el sujeto gramatical, sino un complemento en dativo o genitivo. У меня есть/нет (L12), Мне нравится (L7), Мне 20 лет (L13), был студентом (L10).", en: "Four A1 constructions share a logic: the 'experiencer/possessor' is NOT the grammatical subject, but a dative or genitive complement. У меня есть/нет (L12), Мне нравится (L7), Мне 20 лет (L13), был студентом (L10)." },
        points: [
          { tag: { es: "У меня есть", en: "У меня есть" }, text: { es: "«У + gen (меня) + есть + nom»: la posesión como existencia localizada. «У меня есть брат». Negativo: «У меня нет + gen» (L12).", en: "'У + gen (меня) + есть + nom': possession as located existence. 'У меня есть брат'. Negative: 'У меня нет + gen' (L12)." } },
          { tag: { es: "Мне нравится", en: "Мне нравится" }, text: { es: "«Dat (мне) + нравится + nom»: el gusto como dativo experimentador. El sujeto es lo que gusta. «Мне нравится город» (L7).", en: "'Dat (мне) + нравится + nom': liking as dative experiencer. The subject is what is pleasing. 'Мне нравится город' (L7)." } },
          { tag: { es: "Мне 20 лет", en: "Мне 20 лет" }, text: { es: "«Dat (мне) + numeral + год/года/лет»: la edad como existencia atribuida, sin verbo. «Мне 20 лет», «Ему 22 года» (L13).", en: "'Dat (мне) + numeral + год/года/лет': age as attributed existence, no verb. 'Мне 20 лет', 'Ему 22 года' (L13)." } },
          { tag: { es: "был студентом", en: "был студентом" }, text: { es: "«БЫТЬ (pasado) + instrumental»: predicado nominal. «Он был студентом» (L10). En presente: «Он студент» (sin verbo, nominativo).", en: "'БЫТЬ (past) + instrumental': nominal predicate. 'Он был студентом' (L10). In the present: 'Он студент' (no verb, nominative)." } },
          { tag: { es: "hilo común", en: "common thread" }, text: { es: "En todas, el «yo» no es sujeto: es genitivo tras «у» (posesión), dativo (gusto/edad), o el predicado va en instrumental. El ruso evita el verbo «tener».", en: "In all of them, the 'I' is not the subject: it is genitive after 'у' (possession), dative (liking/age), or the predicate goes in the instrumental. Russian avoids the verb 'to have'." } },
          { tag: { es: "= existencia", en: "= existence" }, text: { es: "La lógica subyacente es la EXISTENCIA: «a mí hay un hermano», «a mí es agradable la ciudad», «a mí hay 20 años», «él era (existía como) estudiante».", en: "The underlying logic is EXISTENCE: 'by me there is a brother', 'to me the city is pleasant', 'to me there are 20 years', 'he was (existed as) a student'." } },
        ],
      },
      title: {
        es: "Existencia y atribución: У меня есть / Мне нравится / Мне 20 лет / был студентом",
        en: "Existence and attribution: У меня есть / Мне нравится / Мне 20 лет / был студентом",
      },
      rule: {
        es: "Cuatro de las construcciones más frecuentes del A1 ruso comparten una misma arquitectura mental: el que en español sería el sujeto («yo», «él») NO es el sujeto gramatical, sino un complemento en dativo o en genitivo, y el verbo —cuando lo hay— describe una existencia o una atribución, no una posesión transitiva. La primera es la POSESIÓN: «У меня есть брат» = literalmente «cerca de mí (у + genitivo меня) hay (есть) un hermano (брат, nominativo)»; la negación invierte el caso de lo poseído: «У меня нет книги» (no tengo libro) pone «книги» en genitivo porque «нет» rige genitivo (Урок 12). La segunda es el GUSTO: «Мне нравится город» = «a mí (мне, dativo) es agradable (нравится) la ciudad (город, nominativo)»; el sujeto gramatical es «город» (lo que gusta), y el experimentador va en dativo; si gustan varias cosas, el verbo va en plural: «Мне нравятся эти цветы» (Урок 7). La tercera es la EDAD: «Мне 20 лет» = «a mí (мне, dativo) hay 20 años (лет, genitivo plural supletivo de год)», sin verbo; la persona va en dativo y la palabra «год» se declina por el numeral (1→год, 2-4→года, 5+→лет), regla ya vista en los Уроки 8 y 13. La cuarta es el PREDICADO NOMINAL en pasado: «Он был студентом» = «él era (был) estudiante (студентом, instrumental)»; en presente el verbo «быть» desaparece y el predicado va en nominativo: «Он студент» (él es estudiante); en pasado, el predicado nominal va en instrumental (Урок 10). El hilo común: el ruso evita el verbo transitivo «tener» (иметь existe pero es formal y raro) y construye la posesión, el gusto y la edad como EXISTENCIA atribuida a un experimentador en dativo o genitivo; y el predicado nominal en pasado exige instrumental. Memorizar estas cuatro piezas juntas —en vez de verlas dispersas en los уроки 7, 10, 12, 13— fija la lógica «sin sujeto» que les es común y previene el calco del español «tengo / me gusta / soy» con nominativo.",
        en: "Four of the most frequent A1 Russian constructions share the same mental architecture: the one who in Spanish would be the subject ('I', 'he') is NOT the grammatical subject, but a dative or genitive complement, and the verb —when there is one— describes an existence or an attribution, not a transitive possession. The first is POSSESSION: 'У меня есть брат' = literally 'by me (у + genitive меня) there is (есть) a brother (брат, nominative)'; negation inverts the case of what is possessed: 'У меня нет книги' (I have no book) puts 'книги' in the genitive because 'нет' governs the genitive (Lesson 12). The second is LIKING: 'Мне нравится город' = 'to me (мне, dative) is pleasing (нравится) the city (город, nominative)'; the grammatical subject is 'город' (what is pleasing), and the experiencer goes in the dative; if several things are pleasing, the verb goes in the plural: 'Мне нравятся эти цветы' (Lesson 7). The third is AGE: 'Мне 20 лет' = 'to me (мне, dative) there are 20 years (лет, suppletive genitive plural of год)', with no verb; the person goes in the dative and the word 'год' declines by the numeral (1→год, 2-4→года, 5+→лет), a rule already seen in Lessons 8 and 13. The fourth is the NOMINAL PREDICATE in the past: 'Он был студентом' = 'he was (был) a student (студентом, instrumental)'; in the present the verb 'быть' disappears and the predicate goes in the nominative: 'Он студент' (he is a student); in the past, the nominal predicate goes in the instrumental (Lesson 10). The common thread: Russian avoids the transitive verb 'to have' (иметь exists but is formal and rare) and builds possession, liking and age as EXISTENCE attributed to an experiencer in the dative or genitive; and the nominal predicate in the past requires the instrumental. Memorizing these four pieces together —rather than seeing them scattered in Lessons 7, 10, 12, 13— fixes the 'subjectless' logic common to them and prevents the Spanish calque 'tengo / me gusta / soy' with the nominative.",
      },
      why: {
        es: "El español ya tiene una de estas construcciones y la usas cada día: «me gusta». En «a mí me gusta la ciudad», «la ciudad» es el sujeto y «me» es el dativo — el ruso dice lo mismo con el caso marcado en el pronombre: «Мне нравится город». El ruso aquí no inventa nada: tu «a mí me gusta» es literalmente «мне нравится», con el experimentador en dativo. Y como en español el verbo concuerda con lo que gusta («me gustan las flores»), el ruso hace igual: «Мне нравятся цветы».\n\nLo inevitable es que el ruso extienda esa lógica de dativo-experimentador a la edad y la posesión, donde el español usa «tener». Tú dices «tengo 20 años» y «tengo un hermano»; el ruso rehúsa «tener» y construye los dos como existencia atribuida al dativo: «Мне 20 лет» (a mí hay 20 años) y «У меня есть брат» (junto a mí hay un hermano). Y «был студентом» es tu «era estudiante» con el predicado en instrumental: el español lo dejó sin marca, el ruso lo marca con un caso. Cuatro piezas, una arquitectura: el «yo» no es sujeto.",
        en: "Spanish already has one of these constructions and you use it every day: 'me gusta'. In 'a mí me gusta la ciudad', 'la ciudad' is the subject and 'me' is the dative — Russian says the same with the case marked on the pronoun: 'Мне нравится город'. Russian here invents nothing: your 'a mí me gusta' is literally 'мне нравится', with the experiencer in the dative. And since in Spanish the verb agrees with what is pleasing ('me gustan las flores'), Russian does the same: 'Мне нравятся цветы'.\n\nThe inevitable part is that Russian extends that dative-experiencer logic to age and possession, where Spanish uses 'tener'. You say 'tengo 20 años' and 'tengo un hermano'; Russian refuses 'tener' and builds both as existence attributed to the dative: 'Мне 20 лет' (to me there are 20 years) and 'У меня есть брат' (by me there is a brother). And 'был студентом' is your 'era estudiante' with the predicate in the instrumental: Spanish left it unmarked, Russian marks it with a case. Four pieces, one architecture: the 'yo' is not the subject.",
      },
      table: {
        caption: {
          es: "Las cuatro construcciones «sin sujeto»: posesión, gusto, edad, predicado",
          en: "The four 'subjectless' constructions: possession, liking, age, predicate",
        },
        headers: [
          { es: "construcción", en: "construction" },
          { es: "patrón", en: "pattern" },
          { es: "caso del «yo»", en: "case of 'I'" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "posesión", en: "possession" }, cells: ["У + gen + есть/нет + nom/gen", "genitivo (меня)", "У меня есть брат / У меня нет книги (L12)"] },
          { label: { es: "gusto", en: "liking" }, cells: ["Dat + нравится + nom", "dativo (мне)", "Мне нравится город (L7)"] },
          { label: { es: "edad", en: "age" }, cells: ["Dat + numeral + год/года/лет", "dativo (мне)", "Мне 20 лет (L13)"] },
          { label: { es: "predicado", en: "predicate" }, cells: ["БЫТЬ (pasado) + instrumental", "— (sujeto nominativo)", "Он был студентом (L10)"] },
        ],
      },
      examples: [
        { ru: "У меня есть брат и сестра.", es: "Tengo un hermano y una hermana.", en: "I have a brother and a sister." },
        { ru: "У меня нет времени.", es: "No tengo tiempo.", en: "I have no time." },
        { ru: "Мне нравится этот город.", es: "Me gusta esta ciudad.", en: "I like this city." },
        { ru: "Мне 22 года, а моему брату 18 лет.", es: "Tengo 22 años, y mi hermano 18.", en: "I'm 22, and my brother is 18." },
        { ru: "Раньше он был студентом, а теперь он врач.", es: "Antes él era estudiante, y ahora es médico.", en: "He used to be a student, and now he is a doctor." },
        { ru: "Сколько тебе лет? — Мне 20 лет.", es: "¿Cuántos años tienes? — Tengo 20.", en: "How old are you? — I'm 20." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Tengo un hermano».", en: "Complete: 'I have a brother'." },
          ru: "___ есть брат.",
          options: ["У меня", "Я", "Мне", "Меня"],
          answer: "У меня",
          explanation: { es: "У + gen (меня) + есть + nom: У меня есть брат (L12).", en: "У + gen (меня) + есть + nom: У меня есть брат (L12)." },
          trap: { es: "Trampa: «Я имею брат» suena extraño; la posesión es «У меня есть».", en: "Trap: 'Я имею брат' sounds odd; possession is 'У меня есть'." },
        },
        {
          prompt: { es: "Completa con «tiempo».", en: "Complete with 'time'." },
          ru: "У меня нет ___.",
          options: ["времени", "время", "времена", "временем"],
          answer: "времени",
          explanation: { es: "«нет» rige genitivo: нет времени (L12).", en: "'нет' governs the genitive: нет времени (L12)." },
          trap: { es: "Trampa: «нет время» (nominativo) es incorrecto; «нет» exige genitivo: времени.", en: "Trap: 'нет время' (nominative) is wrong; 'нет' requires the genitive: времени." },
        },
        {
          prompt: { es: "Completa con el pronombre («a mí»).", en: "Complete with the pronoun ('to me')." },
          ru: "___ нравится город.",
          options: ["Мне", "Я", "Меня", "У меня"],
          answer: "Мне",
          explanation: { es: "Dat (мне) + нравится + nom: Мне нравится город (L7).", en: "Dat (мне) + нравится + nom: Мне нравится город (L7)." },
          trap: { es: "Trampa: «Я нравится» es incorrecto; el experimentador va en dativo: Мне.", en: "Trap: 'Я нравится' is wrong; the experiencer goes in the dative: Мне." },
        },
        {
          prompt: { es: "Completa con el pronombre («a mí»).", en: "Complete with the pronoun ('to me')." },
          ru: "___ 20 лет.",
          options: ["Мне", "Я", "Меня", "У меня"],
          answer: "Мне",
          explanation: { es: "Dat (мне) + numeral + лет: Мне 20 лет (L13).", en: "Dat (мне) + numeral + лет: Мне 20 лет (L13)." },
          trap: { es: "Trampa: «Я 20 лет» es calco; la persona va en dativo: Мне.", en: "Trap: 'Я 20 лет' is a calque; the person goes in the dative: Мне." },
        },
        {
          prompt: { es: "Completa con «estudiante».", en: "Complete with 'student'." },
          ru: "Он был ___.",
          options: ["студентом", "студент", "студента", "студенту"],
          answer: "студентом",
          explanation: { es: "БЫТЬ (pasado) + instrumental: был студентом (L10).", en: "БЫТЬ (past) + instrumental: был студентом (L10)." },
          trap: { es: "Trampa: en presente es «Он студент» (nominativo); en pasado, instrumental: студентом.", en: "Trap: in the present it is 'Он студент' (nominative); in the past, instrumental: студентом." },
        },
        {
          prompt: { es: "¿«нравится» o «нравятся»?", en: "'нравится' or 'нравятся'?" },
          ru: "Мне ___ эти цветы.",
          options: ["нравятся", "нравится", "нравился", "нравиться"],
          answer: "нравятся",
          explanation: { es: "Si gustan varias → plural: Мне нравятся эти цветы (L7).", en: "If several are pleasing → plural: Мне нравятся эти цветы (L7)." },
          trap: { es: "TRAMPA: aunque «Мне» es singular, el verbo concuerda con lo que gusta («цветы» plural) → нравятся.", en: "TRAP: although 'Мне' is singular, the verb agrees with what is pleasing ('цветы' plural) → нравятся." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "dative",
        anchor: "existence-dative-review",
        label: { es: "Dativo + existencia (me gusta / tengo / edad) en Teoría", en: "Dative + existence (I like / I have / age) in Theory" },
      },
    },

    // ---- 1.4 Oraciones complejas: conectivos y subordinación ----
    {
      id: "l15-sentences",
      ruleStructured: {
        lead: { es: "El A1 combina cláusulas con cinco conectivos clave: что (que, completiva, L7), потому что (porque, causal, L7), поэтому (por eso, consecutivo, L7), когда (cuando, temporal, L14), если (si, condicional, L14); y los coordinantes и / а / но.", en: "A1 combines clauses with five key connectives: что (that, completive, L7), потому что (because, causal, L7), поэтому (so, consecutive, L7), когда (when, temporal, L14), если (if, conditional, L14); and the coordinators и / а / но." },
        points: [
          { tag: { es: "что", en: "что" }, text: { es: "«que» — completiva tras pensar/saber: «Я думаю, что сегодня хорошая погода» (L7). Introduce una cláusula con verbo conjugado.", en: "'that' — completive after think/know: 'Я думаю, что сегодня хорошая погода' (L7). Introduces a clause with a conjugated verb." } },
          { tag: { es: "потому что", en: "потому что" }, text: { es: "«porque» — causal, respuesta a «почему?»: «Я читаю, потому что мне нравится книга» (L7). Va al inicio de la subordinada.", en: "'because' — causal, answer to 'почему?': 'Я читаю, потому что мне нравится книга' (L7). Goes at the start of the subordinate." } },
          { tag: { es: "поэтому", en: "поэтому" }, text: { es: "«por eso» — consecutivo, invierte la lógica: «Мне нравится книга, поэтому я читаю» (L7).", en: "'so' — consecutive, inverts the logic: 'Мне нравится книга, поэтому я читаю' (L7)." } },
          { tag: { es: "когда", en: "когда" }, text: { es: "«cuando» — temporal, concordancia de tiempos: «Когда я отдыхаю, я читаю» (presente+presente habitual, L14).", en: "'when' — temporal, tense agreement: 'Когда я отдыхаю, я читаю' (present+present habitual, L14)." } },
          { tag: { es: "если", en: "если" }, text: { es: "«si» — condicional: «Если будет хорошая погода, я пойду гулять» (L14). Sin subjuntivo.", en: "'if' — conditional: 'Если будет хорошая погода, я пойду гулять' (L14). No subjunctive." } },
          { tag: { es: "и / а / но", en: "и / а / но" }, text: { es: "Coordinantes: и (y), а (y en cambio / pero), но (pero). Sin coma entre cláusulas coordinadas cortas.", en: "Coordinators: и (and), а (and whereas / but), но (but). No comma between short coordinated clauses." } },
        ],
      },
      title: {
        es: "Oraciones complejas: что / потому что / поэтому / когда / если / и-а-но",
        en: "Complex sentences: что / потому что / поэтому / когда / если / и-а-но",
      },
      rule: {
        es: "El A1 ruso combina cláusulas con dos familias de conectivos. Los SUBORDINANTES introducen una cláusula dependiente con verbo conjugado y van siempre al inicio de esa cláusula, separados por coma: «что» (que) introduce una completiva tras verbos de pensamiento y saber («Я думаю, что сегодня хорошая погода» / «Я знаю, что он врач», Урок 7); «потому что» (porque) introduce una causal y responde a la pregunta «почему?» («Я читаю, потому что мне нравится книга», Урок 7); «поэтому» (por eso) introduce una consecutiva e invierte la lógica de «потому что» («Мне нравится книга, поэтому я читаю» — la causa primero, luego la consecuencia, Урок 7); «когда» (cuando) introduce una temporal y exige concordancia de tiempos entre la subordinada y la principal («Когда я отдыхаю, я читаю» presente+presente habitual; «Когда я отдыхал, я читал» pasado+pasado; «Когда я буду отдыхать, я буду читать» futuro+futuro, Урок 14); «если» (si) introduce una condicional sin subjuntivo, con indicativo («Если будет хорошая погода, я пойду гулять», Урок 14). Los COORDINANTES unen dos cláusulas del mismo nivel sin subordinación: «и» (y, simple adición), «а» (y en cambio / pero, contraste suave entre dos hechos distintos: «Я студент, а он врач»), «но» (pero, contraste fuerte con sorpresa: «Я устал, но я работаю»). La diferencia entre «а» y «но» es de matiz: «а» presenta dos hechos como simplemente distintos («Я читаю, а он смотрит телевизор»), mientras que «но» presenta el segundo como una dificultad o sorpresa frente al primero («Я хотел читать, но я устал»). La coma es obligatoria antes de los subordinantes (что, потому что, поэтому, когда, если) y suele omitirse entre coordinantes cortos. La regla práctica: si la segunda cláusula depende de la primera (responde «qué pienso / por qué / cuándo / en qué caso») → subordinante con coma; si las dos cláusulas son independientes → coordinante.",
        en: "A1 Russian combines clauses with two families of connectives. SUBORDINATORS introduce a dependent clause with a conjugated verb and always go at the start of that clause, separated by a comma: 'что' (that) introduces a completive after verbs of thought and knowledge ('Я думаю, что сегодня хорошая погода' / 'Я знаю, что он врач', Lesson 7); 'потому что' (because) introduces a causal and answers the question 'почему?' ('Я читаю, потому что мне нравится книга', Lesson 7); 'поэтому' (so) introduces a consecutive clause and inverts the logic of 'потому что' ('Мне нравится книга, поэтому я читаю' — the cause first, then the consequence, Lesson 7); 'когда' (when) introduces a temporal and requires tense agreement between the subordinate and the main clause ('Когда я отдыхаю, я читаю' present+present habitual; 'Когда я отдыхал, я читал' past+past; 'Когда я буду отдыхать, я буду читать' future+future, Lesson 14); 'если' (if) introduces a conditional without subjunctive, with the indicative ('Если будет хорошая погода, я пойду гулять', Lesson 14). COORDINATORS join two clauses of the same level without subordination: 'и' (and, simple addition), 'а' (and whereas / but, mild contrast between two distinct facts: 'Я студент, а он врач'), 'но' (but, strong contrast with surprise: 'Я устал, но я работаю'). The difference between 'а' and 'но' is one of nuance: 'а' presents two facts as simply different ('Я читаю, а он смотрит телевизор'), while 'но' presents the second as a difficulty or surprise against the first ('Я хотел читать, но я устал'). The comma is obligatory before subordinators (что, потому что, поэтому, когда, если) and is usually omitted between short coordinators. The practical rule: if the second clause depends on the first (answers 'what I think / why / when / in what case') → subordinator with a comma; if the two clauses are independent → coordinator.",
      },
      why: {
        es: "El español ya reparte estos conectivos casi como el ruso: «que» («pienso que»), «porque» («leo porque me gusta»), «por eso» («me gusta, por eso leo»), «cuando», «si». El ruso los traduce uno a uno: «что», «потому что», «поэтому», «когда», «если». Y hay un par inevitable: «потому что» y «поэтому» son tu «porque» y «por eso», pero con orden invertido. Con «потому что» la causa va detrás («leo, потому что me gusta»); con «поэтому» la causa va delante y la consecuencia detrás («me gusta, por eso leo»). Misma lógica causa-consecuencia, dos órdenes.\n\nLo inevitable es donde el ruso ve dos palabras y el español una: «pero». Tú usas «pero» tanto para un contraste neutral («yo leo, él ve la tele») como para una sorpresa («quería leer pero estoy cansado»). El ruso los separa: «а» para el contraste neutral («Я читаю, а он смотрит телевизор») y «но» para la dificultad o sorpresa («Я хотел читать, но я устал»). El español funde ambos en «pero»; el ruso los mantiene distintos. Y «когда/если» sin subjuntivo: siempre indicativo, como en las condiciones reales del español.",
        en: "Spanish already distributes these connectives much like Russian: 'que' ('pienso que'), 'porque' ('leo porque me gusta'), 'por eso' ('me gusta, por eso leo'), 'cuando', 'si'. Russian translates them one to one: 'что', 'потому что', 'поэтому', 'когда', 'если'. And there is an inevitable pair: 'потому что' and 'поэтому' are your 'porque' and 'por eso', but with inverted order. With 'потому что' the cause follows ('leo, потому что me gusta'); with 'поэтому' the cause goes first and the consequence follows ('me gusta, por eso leo'). Same cause-consequence logic, two orders.\n\nThe inevitable part is where Russian sees two words and Spanish sees one: 'pero'. You use 'pero' both for a neutral contrast ('yo leo, él ve la tele') and for a surprise ('quería leer pero estoy cansado'). Russian splits them: 'а' for the neutral contrast ('Я читаю, а он смотрит телевизор') and 'но' for the difficulty or surprise ('Я хотел читать, но я устал'). Spanish fuses both in 'pero'; Russian keeps them distinct. And 'когда/если' take no subjunctive: always indicative, as in Spanish real conditions.",
      },
      table: {
        caption: {
          es: "Conectivos A1: subordinantes (con coma) y coordinantes",
          en: "A1 connectives: subordinators (with comma) and coordinators",
        },
        headers: [
          { es: "conectivo", en: "connective" },
          { es: "tipo", en: "type" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "что", en: "что" }, cells: ["subord. completiva", "Я думаю, что он врач (L7)"] },
          { label: { es: "потому что", en: "потому что" }, cells: ["subord. causal", "Я читаю, потому что мне нравится (L7)"] },
          { label: { es: "поэтому", en: "поэтому" }, cells: ["subord. consecutiva", "Мне нравится, поэтому я читаю (L7)"] },
          { label: { es: "когда", en: "когда" }, cells: ["subord. temporal", "Когда я отдыхаю, я читаю (L14)"] },
          { label: { es: "если", en: "если" }, cells: ["subord. condicional", "Если будет тепло, я пойду гулять (L14)"] },
          { label: { es: "и / а / но", en: "и / а / но" }, cells: ["coordinantes", "Я читаю, а он смотрит / но я устал"] },
        ],
      },
      examples: [
        { ru: "Я знаю, что он врач.", es: "Sé que él es médico.", en: "I know that he is a doctor." },
        { ru: "Я читаю, потому что мне нравится книга.", es: "Leo porque me gusta el libro.", en: "I read because I like the book." },
        { ru: "Мне нравится книга, поэтому я читаю.", es: "Me gusta el libro, por eso leo.", en: "I like the book, so I read." },
        { ru: "Когда я отдыхаю, я читаю.", es: "Cuando descanso, leo.", en: "When I rest, I read." },
        { ru: "Если будет хорошая погода, я пойду гулять.", es: "Si hace buen tiempo, saldré a pasear.", en: "If the weather is good, I'll go for a walk." },
        { ru: "Я студент, а он врач.", es: "Yo soy estudiante y él, médico.", en: "I'm a student and he is a doctor." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el conectivo.", en: "Complete with the connective." },
          ru: "Я читаю, ___ мне нравится книга.",
          options: ["потому что", "поэтому", "что", "когда"],
          answer: "потому что",
          explanation: { es: "Causal responde «почему?» → потому что (L7).", en: "Causal answers 'почему?' → потому что (L7)." },
          trap: { es: "Trampa: «поэтому» es consecutivo (por eso); la causal es «потому что» (porque).", en: "Trap: 'поэтому' is consecutive (so); the causal is 'потому что' (because)." },
        },
        {
          prompt: { es: "Completa con el conectivo.", en: "Complete with the connective." },
          ru: "Мне нравится книга, ___ я читаю.",
          options: ["поэтому", "потому что", "что", "если"],
          answer: "поэтому",
          explanation: { es: "Consecutivo (causa → consecuencia) → поэтому (L7).", en: "Consecutive (cause → consequence) → поэтому (L7)." },
          trap: { es: "Trampa: «потому что» pondría la causa después; «поэтому» pone la causa antes y la consecuencia después.", en: "Trap: 'потому что' would put the cause after; 'поэтому' puts the cause before and the consequence after." },
        },
        {
          prompt: { es: "Completa con el conectivo.", en: "Complete with the connective." },
          ru: "___ я отдыхаю, я читаю.",
          options: ["Когда", "Если", "Что", "Поэтому"],
          answer: "Когда",
          explanation: { es: "Temporal → когда; concordancia presente+presente (L14).", en: "Temporal → когда; present+present agreement (L14)." },
          trap: { es: "Trampa: «Если» es condicional (si); «Когда» es temporal (cuando).", en: "Trap: 'Если' is conditional (if); 'Когда' is temporal (when)." },
        },
        {
          prompt: { es: "Completa con el conectivo.", en: "Complete with the connective." },
          ru: "Я читаю, ___ он смотрит телевизор.",
          options: ["а", "но", "что", "и"],
          answer: "а",
          explanation: { es: "Contraste neutral (dos hechos distintos) → а (L14).", en: "Neutral contrast (two distinct facts) → а (L14)." },
          trap: { es: "Trampa: «но» implica sorpresa/dificultad; el contraste simple es «а».", en: "Trap: 'но' implies surprise/difficulty; the simple contrast is 'а'." },
        },
        {
          prompt: { es: "Completa con el conectivo.", en: "Complete with the connective." },
          ru: "Я хотел читать, ___ я устал.",
          options: ["но", "а", "и", "что"],
          answer: "но",
          explanation: { es: "Contraste con dificultad/sorpresa → но (L14).", en: "Contrast with difficulty/surprise → но (L14)." },
          trap: { es: "Trampa: «а» sería contraste neutral; la dificultad/sorpresa pide «но».", en: "Trap: 'а' would be neutral contrast; difficulty/surprise asks for 'но'." },
        },
        {
          prompt: { es: "Completa con el conectivo.", en: "Complete with the connective." },
          ru: "Я знаю, ___ он врач.",
          options: ["что", "потому что", "когда", "если"],
          answer: "что",
          explanation: { es: "Completiva tras «знать/думать» → что (L7).", en: "Completive after 'знать/думать' → что (L7)." },
          trap: { es: "TRAMPA: «что» (= que) introduce lo que sé; «потому что» sería causal. La completiva usa «что» solo.", en: "TRAP: 'что' (= that) introduces what I know; 'потому что' would be causal. The completive uses 'что' alone." },
        },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "complex-sentences-review",
        label: { es: "Oraciones complejas + conectivos en Teoría", en: "Complex sentences + connectives in Theory" },
      },
    },

    // ---- 1.5 Producción integrada: narración A1 + autoevaluación ----
    {
      id: "l15-production",
      ruleStructured: {
        lead: { es: "El cierre del A1 es producir un texto coherente que combine los seis casos, la rejilla aspecto×tiempo, las construcciones «sin sujeto» y las oraciones complejas. Una narración típica describe un día: rutina (НСВ presente), un evento pasado (СВ pasado), planes futuros (futuro ambos aspectos) y gustos/edad/posesión.", en: "The A1 closure is to produce a coherent text combining the six cases, the aspect×tense grid, the 'subjectless' constructions and complex sentences. A typical narrative describes a day: routine (НСВ present), a past event (СВ past), future plans (both aspect futures) and liking/age/possession." },
        points: [
          { tag: { es: "rutina", en: "routine" }, text: { es: "Presente habitual НСВ + adverbios: «Каждое утро я пью кофе и читаю новости» (L14).", en: "Habitual НСВ present + adverbs: 'Каждое утро я пью кофе и читаю новости' (L14)." } },
          { tag: { es: "pasado", en: "past" }, text: { es: "Un evento concreto con СВ: «Вчера я прочитал интересную статью» (L11).", en: "A concrete event with СВ: 'Вчера я прочитал интересную статью' (L11)." } },
          { tag: { es: "futuro", en: "future" }, text: { es: "Planes con ambos aspectos: «Завтра я буду работать (НСВ), а вечером я позвоню брату (СВ)» (L13).", en: "Plans with both aspects: 'Завтра я буду работать (НСВ), а вечером я позвоню брату (СВ)' (L13)." } },
          { tag: { es: "existencia", en: "existence" }, text: { es: "Gusto/edad/posesión integrados: «Мне 22 года, у меня есть брат, мне нравится русский» (L7/L12/L13).", en: "Integrated liking/age/possession: 'Мне 22 года, у меня есть брат, мне нравится русский' (L7/L12/L13)." } },
          { tag: { es: "subord.", en: "subord." }, text: { es: "Combinar cláusulas: «Когда я отдыхаю, я читаю, потому что мне нравится» (L14+L7).", en: "Combine clauses: 'Когда я отдыхаю, я читаю, потому что мне нравится' (L14+L7)." } },
          { tag: { es: "autoeval.", en: "self-check" }, text: { es: "Lista de control: ¿uso los 6 casos? ¿elijo НСВ/СВ bien? ¿construyo «мне нравится/20 лет/у меня есть» sin calco? ¿combino cláusulas con что/потому что/когда?", en: "Checklist: do I use the 6 cases? do I choose НСВ/СВ well? do I build 'мне нравится/20 лет/у меня есть' without calque? do I combine clauses with что/потому что/когда?" } },
        ],
      },
      title: {
        es: "Producción integrada: una narración A1 + autoevaluación",
        en: "Integrated production: an A1 narrative + self-assessment",
      },
      rule: {
        es: "El Урок 15 no introduce gramática nueva: pide al alumno que PRODUZCA un texto coherente que movilice todo lo aprendido en los уроки 7-14. El modelo más útil es la descripción de un día, porque permite combinar los tres tiempos, los dos aspectos, las construcciones «sin sujeto» y las oraciones complejas en un solo texto. Una narración-tipo se construye así: se abre con la RUTINA en presente habitual НСВ y adverbios de frecuencia («Каждое утро я встаю в 7 часов, пью кофе и читаю новости» — presente НСВ, acusativo «кофе/новости», preposicional implícito); se introduce la EDAD y la POSESIÓN con las construcciones «sin sujeto» («Мне 22 года, у меня есть брат, он живёт в Москве» — dativo + numeral + лет, У + gen + есть + nom, preposicional de lugar); se narra un EVENTO PASADO con СВ para el resultado («Вчера я прочитал интересную статью о Москве» — СВ pasado, acusativo, preposicional de tema con «о»); se expresan GUSTOS con dativo («Мне нравится русский язык, потому что он интересный» — dativo + nom, completiva causal с «потому что»); se cierra con PLANES FUTUROS combinando ambos aspectos («Завтра я буду работать утром, а вечером я позвоню брату, и мы будем говорить о Москве» — НСВ futuro proceso, СВ futuro acción única, coordinación con «и»); y se ancla todo con SUBORDINADAS TEMPORALES («Когда я буду отдыхать, я буду читать книгу» — когда + concordancia futuro+futuro). La AUTOEVALUACIÓN final es una lista de control de cuatro preguntas: (1) ¿uso los seis casos según la función (sujeto nom, objeto acc, posesión gen, experimentador dat, medio instr, lugar prep)?; (2) ¿elijo НСВ (proceso) o СВ (resultado) de forma coherente en pasado y futuro?; (3) ¿construyo «мне нравится», «мне 20 лет», «у меня есть» sin calcar el español «me gusta/tengo» con nominativo?; (4) ¿combino cláusulas con что/потому что/поэтому/когда/если con la coma correcta? Si las cuatro respuestas son «sí», el A1 está consolidado.",
        en: "Lesson 15 introduces no new grammar: it asks the learner to PRODUCE a coherent text that mobilizes everything learned in Lessons 7-14. The most useful model is the description of a day, because it allows combining the three tenses, the two aspects, the 'subjectless' constructions and complex sentences in a single text. A typical narrative is built like this: it opens with the ROUTINE in the habitual НСВ present and frequency adverbs ('Каждое утро я встаю в 7 часов, пью кофе и читаю новости' — НСВ present, accusative 'кофе/новости', implicit prepositional); AGE and POSSESSION are introduced with the 'subjectless' constructions ('Мне 22 года, у меня есть брат, он живёт в Москве' — dative + numeral + лет, У + gen + есть + nom, prepositional of place); a PAST EVENT is narrated with СВ for the result ('Вчера я прочитал интересную статью о Москве' — СВ past, accusative, prepositional of topic with 'о'); LIKING is expressed with the dative ('Мне нравится русский язык, потому что он интересный' — dative + nom, causal completive with 'потому что'); it closes with FUTURE PLANS combining both aspects ('Завтра я буду работать утром, а вечером я позвоню брату, и мы будем говорить о Москве' — НСВ future process, СВ future single action, coordination with 'и'); and everything is anchored with TEMPORAL SUBORDINATES ('Когда я буду отдыхать, я буду читать книгу' — когда + future+future agreement). The final SELF-ASSESSMENT is a checklist of four questions: (1) do I use the six cases by function (subject nom, object acc, possession gen, experiencer dat, means instr, location prep)?; (2) do I choose НСВ (process) or СВ (result) coherently in the past and future?; (3) do I build 'мне нравится', 'мне 20 лет', 'у меня есть' without calquing the Spanish 'me gusta/tengo' with the nominative?; (4) do I combine clauses with что/потому что/поэтому/когда/если with the correct comma? If the four answers are 'yes', the A1 is consolidated.",
      },
      why: {
        es: "Cuando cuentas un día en español, mezclas tiempos con naturalidad: presente para la rutina («por la mañana trabajo»), pretérito para un evento pasado («ayer leí un artículo»), futuro para los planes («mañana llamaré a mi hermano»). El ruso pide esa misma mezcla, pero añade una dimensión que el español no marca de forma obligatoria: el aspecto. Donde tú dices «leí» (evento cumplido), el ruso te obliga a confirmar el resultado con СВ: «Я прочитал статью». Y donde dices «leeré» sin decidir proceso o resultado, el ruso te hace elegir: «буду читать» o «прочитаю».\n\nLo inevitable es que cada segmento arrastra su pieza. La rutina pide presente НСВ con adverbios («обычно», «по утрам»); el evento pasado cumplido pide СВ pasado; el plan futuro pide uno de los dos futuros según proceso o resultado; el gusto y la edad piden dativo («мне нравится», «мне 20 лет»); la causa y la condición pegan «потому что» y «если» con coma. La coherencia entre aspecto y tiempo es la prueba: si las piezas encajan en un día narrado, el A1 está consolidado.",
        en: "When you recount a day in Spanish, you mix tenses naturally: present for the routine ('por la mañana trabajo'), preterite for a past event ('ayer leí un artículo'), future for plans ('mañana llamaré a mi hermano'). Russian asks for that same mix, but adds a dimension Spanish does not mark obligatorily: aspect. Where you say 'leí' (a fulfilled event), Russian forces you to confirm the result with СВ: 'Я прочитал статью'. And where you say 'leeré' without deciding process or result, Russian makes you choose: 'буду читать' or 'прочитаю'.\n\nThe inevitable part is that each segment drags its piece. The routine asks for НСВ present with adverbs ('обычно', 'по утрам'); the fulfilled past event asks for СВ past; the future plan asks for one of the two futures by process or result; liking and age ask for the dative ('мне нравится', 'мне 20 лет'); cause and condition attach 'потому что' and 'если' with a comma. The coherence between aspect and tense is the proof: if the pieces fit in a narrated day, the A1 is consolidated.",
      },
      table: {
        caption: {
          es: "Modelo de narración A1: un día (rutina + pasado + futuro + existencia + subordinadas)",
          en: "A1 narrative model: a day (routine + past + future + existence + subordinates)",
        },
        headers: [
          { es: "segmento", en: "segment" },
          { es: "tiempo + aspecto", en: "tense + aspect" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "rutina", en: "routine" }, cells: ["НСВ presente habitual", "Каждое утро я пью кофе и читаю новости (L14)"] },
          { label: { es: "existencia", en: "existence" }, cells: ["dat/gen + nom (sin verbo)", "Мне 22 года, у меня есть брат (L12/L13)"] },
          { label: { es: "pasado", en: "past" }, cells: ["СВ pasado (resultado)", "Вчера я прочитал статью о Москве (L11)"] },
          { label: { es: "gusto", en: "liking" }, cells: ["dat + nom + потому что", "Мне нравится русский, потому что он интересный (L7)"] },
          { label: { es: "futuro", en: "future" }, cells: ["НСВ proceso + СВ única", "Завтра я буду работать, а вечером я позвоню брату (L13)"] },
          { label: { es: "subord.", en: "subord." }, cells: ["когда + futuro+futuro", "Когда я буду отдыхать, я буду читать книгу (L14)"] },
        ],
      },
      examples: [
        { ru: "Каждое утро я встаю в 7 часов и пью кофе.", es: "Cada mañana me levanto a las 7 y tomo café.", en: "Every morning I get up at 7 and drink coffee." },
        { ru: "Мне 22 года, у меня есть брат, он живёт в Москве.", es: "Tengo 22 años, tengo un hermano, él vive en Moscú.", en: "I'm 22, I have a brother, he lives in Moscow." },
        { ru: "Вчера я прочитал интересную статью о Москве.", es: "Ayer leí (terminé) un artículo interesante sobre Moscú.", en: "Yesterday I read (finished) an interesting article about Moscow." },
        { ru: "Мне нравится русский язык, потому что он интересный.", es: "Me gusta el ruso, porque es interesante.", en: "I like Russian, because it is interesting." },
        { ru: "Завтра я буду работать утром, а вечером я позвоню брату.", es: "Mañana trabajaré por la mañana, y por la tarde llamaré a mi hermano.", en: "Tomorrow I'll work in the morning, and in the evening I'll call my brother." },
        { ru: "Когда я буду отдыхать, я буду читать книгу о Москве.", es: "Cuando descanse, leeré un libro sobre Moscú.", en: "When I rest, I'll read a book about Moscow." },
      ],
      microCheck: [
        {
          prompt: { es: "¿Qué tiempo y aspecto tiene esta frase?", en: "What tense and aspect does this sentence have?" },
          ru: "Каждое утро я пью кофе",
          options: ["НСВ presente", "СВ pasado", "НСВ futuro", "СВ futuro"],
          answer: "НСВ presente",
          explanation: { es: "Rutina → presente habitual НСВ: я пью (L14).", en: "Routine → habitual НСВ present: я пью (L14)." },
          trap: { es: "Trampa: el presente solo permite НСВ; el СВ no tiene presente.", en: "Trap: the present only allows НСВ; СВ has no present." },
        },
        {
          prompt: { es: "¿En qué caso va «Москве»?", en: "What case is 'Москве' in?" },
          ru: "статья о Москве",
          options: ["preposicional", "acusativo", "genitivo", "instrumental"],
          answer: "preposicional",
          explanation: { es: "«о» + preposicional = tema (sobre qué): о Москве (L8).", en: "'о' + prepositional = topic (about what): о Москве (L8)." },
          trap: { es: "Trampa: «о Москве» (prep) = sobre Moscú; «в Москве» (prep) = en Moscú; «в Москву» (acc) = a Moscú.", en: "Trap: 'о Москве' (prep) = about Moscow; 'в Москве' (prep) = in Moscow; 'в Москву' (acc) = to Moscow." },
        },
        {
          prompt: { es: "¿Por qué «брату» y no «брата»?", en: "Why 'брату' and not 'брата'?" },
          ru: "Я позвоню брату",
          options: ["receptor → dativo", "objeto → acusativo", "posesión → genitivo", "medio → instrumental"],
          answer: "receptor → dativo",
          explanation: { es: "«позвонить» rige dativo (¿a quién?): позвоню брату (L13).", en: "'позвонить' governs the dative (to whom?): позвоню брату (L13)." },
          trap: { es: "Trampa: «позвонить» rige dativo, no acusativo: брату (no «брата»).", en: "Trap: 'позвонить' governs the dative, not the accusative: брату (not 'брата')." },
        },
        {
          prompt: { es: "Completa con el auxiliar «быть».", en: "Complete with the auxiliary 'быть'." },
          ru: "Когда ты ___ отдыхать, я буду читать.",
          options: ["будешь", "буду", "будет", "был"],
          answer: "будешь",
          explanation: { es: "Concordancia futuro+futuro: ты будешь отдыхать ... я буду читать (L14+L13).", en: "Future+future agreement: ты будешь отдыхать ... я буду читать (L14+L13)." },
          trap: { es: "Trampa: «когда» exige concordancia de tiempos; con futuro principal → futuro subordinado: будешь.", en: "Trap: 'когда' requires tense agreement; with a future main clause → future subordinate: будешь." },
        },
        {
          prompt: { es: "Completa: «Me gusta el ruso».", en: "Complete: 'I like Russian'." },
          ru: "Мне ___ русский.",
          options: ["нравится", "нравиться", "нравятся", "нравился"],
          answer: "нравится",
          explanation: { es: "Dat (мне) + нравится (sing, «русский») + nom: Мне нравится русский (L7).", en: "Dat (мне) + нравится (sing, 'русский') + nom: Мне нравится русский (L7)." },
          trap: { es: "Trampa: «нравятся» sería plural (varias cosas); «русский» es singular → нравится.", en: "Trap: 'нравятся' would be plural (several things); 'русский' is singular → нравится." },
        },
        {
          prompt: { es: "Elige la forma que dice que la terminó.", en: "Pick the form that says it was finished." },
          ru: "Вчера я прочитал статью.",
          options: ["прочитал (СВ)", "читал (НСВ)", "читаю", "буду читать"],
          answer: "прочитал (СВ)",
          explanation: { es: "«прочитал» (СВ, prefijo про-) = terminé; «читал» (НСВ) = estaba leyendo, sin compromiso de fin (L11).", en: "'прочитал' (СВ, prefix про-) = I finished; 'читал' (НСВ) = I was reading, no commitment to finishing (L11)." },
          trap: { es: "TRAMPA: «читал» deja abierto si terminé; «прочитал» cierra la acción. El prefijo «про-» marca el СВ.", en: "TRAP: 'читал' leaves open whether I finished; 'прочитал' closes the action. The prefix 'про-' marks СВ." },
        },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "production-a1",
        label: { es: "Producción A1 integrada en Teoría", en: "Integrated A1 production in Theory" },
      },
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    {
      id: "l15-f-possession",
      title: {
        es: "Tengo / No tengo. — У меня есть / нет.",
        en: "I have / I don't have. — У меня есть / нет.",
      },
      patternRu: "У {gen: меня / тебя / него / неё / нас / вас / них} {есть + nom | нет + gen}.",
      pattern: {
        es: "Posesión como existencia localizada: У + genitivo del poseedor + есть + nominativo de lo poseído. Negación: У + gen + нет + genitivo de lo poseído. El «yo» no es sujeto, sino genitivo tras «у».",
        en: "Possession as located existence: У + genitive of the possessor + есть + nominative of the possessed. Negation: У + gen + нет + genitive of the possessed. The 'I' is not the subject, but genitive after 'у'.",
      },
      slots: [
        { es: "У + genitivo del poseedor: меня (я), тебя (ты), него (он), неё (она), нас (мы), вас (вы), них (они); Анны, брата", en: "У + genitive of the possessor: меня (я), тебя (ты), него (он), неё (она), нас (мы), вас (вы), них (они); Анны, брата" },
        { es: "есть + nominativo (afirm.) O нет + genitivo (neg.): У меня есть брат / У меня нет книги", en: "есть + nominative (aff.) OR нет + genitive (neg.): У меня есть брат / У меня нет книги" },
      ],
      examples: [
        { ru: "У меня есть брат.", es: "Tengo un hermano.", en: "I have a brother." },
        { ru: "У меня нет времени.", es: "No tengo tiempo.", en: "I have no time." },
        { ru: "У Анны есть машина.", es: "Ana tiene un coche.", en: "Anna has a car." },
        { ru: "У нас нет денег.", es: "No tenemos dinero.", en: "We have no money." },
      ],
      linkTheory: { kind: "case", targetId: "genitive", anchor: "possession-review", label: { es: "Genitivo + posesión «У меня есть/нет» en Teoría", en: "Genitive + possession 'У меня есть/нет' in Theory" } },
    },
    {
      id: "l15-f-experiencer",
      title: {
        es: "Me gusta / Tengo 20 años. — Мне нравится / Мне 20 лет.",
        en: "I like / I'm 20. — Мне нравится / Мне 20 лет.",
      },
      patternRu: "{Dat: мне / тебе / ему / ей / вам / им} {нравится + nom (sing) | нравятся + nom (pl) | numeral + год/года/лет}.",
      pattern: {
        es: "El experimentador va en DATIVO. Gusto: мне + нравится (sing) / нравятся (pl) + nominativo (lo que gusta). Edad: мне + numeral + год (1) / года (2-4) / лет (5+). Sin verbo en la edad.",
        en: "The experiencer goes in the DATIVE. Liking: мне + нравится (sing) / нравятся (pl) + nominative (what is pleasing). Age: мне + numeral + год (1) / года (2-4) / лет (5+). No verb in age.",
      },
      slots: [
        { es: "Dativo del experimentador: мне (я), тебе (ты), ему (он), ей (она), вам (вы), им (они); Анне, брату", en: "Dative of the experiencer: мне (я), тебе (ты), ему (он), ей (она), вам (вы), им (они); Анне, брату" },
        { es: "Gusto: нравится (sing) / нравятся (pl) + nom. Edad: numeral + год(1)/года(2-4)/лет(5+)", en: "Liking: нравится (sing) / нравятся (pl) + nom. Age: numeral + год(1)/года(2-4)/лет(5+)" },
      ],
      examples: [
        { ru: "Мне нравится этот город.", es: "Me gusta esta ciudad.", en: "I like this city." },
        { ru: "Мне нравятся эти цветы.", es: "Me gustan estas flores.", en: "I like these flowers." },
        { ru: "Мне 20 лет.", es: "Tengo 20 años.", en: "I'm 20." },
        { ru: "Ему 22 года, а ей 25 лет.", es: "Él tiene 22 y ella 25.", en: "He's 22 and she's 25." },
      ],
      linkTheory: { kind: "case", targetId: "dative", anchor: "experiencer-review", label: { es: "Dativo experimentador (gusto/edad) en Teoría", en: "Dative experiencer (liking/age) in Theory" } },
    },
    {
      id: "l15-f-aspect-grid",
      title: {
        es: "La rejilla aspecto×tiempo: leo / leía-leí / leeré-estaré leyendo.",
        en: "The aspect×tense grid: I read / I was reading-I read / I'll read-I'll be reading.",
      },
      patternRu: "{НСВ: читаю / читал / буду читать} · {СВ: — / прочитал / прочитаю}.",
      pattern: {
        es: "Presente: solo НСВ (читаю). Pasado: НСВ читал (proceso) / СВ прочитал (resultado). Futuro: НСВ compuesto буду читать (proceso) / СВ simple прочитаю (resultado). El СВ no tiene presente.",
        en: "Present: only НСВ (читаю). Past: НСВ читал (process) / СВ прочитал (result). Future: НСВ compound буду читать (process) / СВ simple прочитаю (result). СВ has no present.",
      },
      slots: [
        { es: "Aspecto: НСВ (proceso/hábito) o СВ (resultado/única)", en: "Aspect: НСВ (process/habit) or СВ (result/single)" },
        { es: "Tiempo: presente (solo НСВ) / pasado (ambos) / futuro (НСВ буду+inf, СВ conjugado)", en: "Tense: present (НСВ only) / past (both) / future (НСВ буду+inf, СВ conjugated)" },
      ],
      examples: [
        { ru: "Я читаю книгу каждый вечер. (НСВ presente)", es: "Leo cada tarde.", en: "I read every evening." },
        { ru: "Я читал книгу, когда он пришёл. (НСВ pasado)", es: "Leía cuando él llegó.", en: "I was reading when he arrived." },
        { ru: "Я прочитал книгу вчера. (СВ pasado)", es: "Terminé el libro ayer.", en: "I finished the book yesterday." },
        { ru: "Я буду читать журнал весь вечер. (НСВ futuro) / Я прочитаю книгу завтра. (СВ futuro)", es: "Estaré leyendo / terminaré mañana.", en: "I'll be reading / I'll finish tomorrow." },
      ],
      linkTheory: { kind: "aspect", targetId: "aspect", anchor: "grid-review", label: { es: "Rejilla aspecto×tiempo en Teoría", en: "Aspect×tense grid in Theory" } },
    },
    {
      id: "l15-f-sentences",
      title: {
        es: "Combino cláusulas: que / porque / por eso / cuando / si.",
        en: "I combine clauses: that / because / so / when / if.",
      },
      patternRu: "{Principal}, {что | потому что | поэтому | когда | если} {subordinada}.",
      pattern: {
        es: "Subordinantes con coma: что (que, completiva), потому что (porque, causal), поэтому (por eso, consecutivo), когда (cuando, temporal), если (si, condicional). Coordinantes: и / а (contraste neutral) / но (sorpresa).",
        en: "Subordinators with a comma: что (that, completive), потому что (because, causal), поэтому (so, consecutive), когда (when, temporal), если (if, conditional). Coordinators: и / а (neutral contrast) / но (surprise).",
      },
      slots: [
        { es: "Subordinante: что (que) / потому что (porque) / поэтому (por eso) / когда (cuando) / если (si) — con coma", en: "Subordinator: что (that) / потому что (because) / поэтому (so) / когда (when) / если (if) — with a comma" },
        { es: "Coordinante (sin coma entre cortas): и (y) / а (en cambio) / но (pero)", en: "Coordinator (no comma between short ones): и (and) / а (whereas) / но (but)" },
      ],
      examples: [
        { ru: "Я знаю, что он врач. (что)", es: "Sé que él es médico.", en: "I know that he is a doctor." },
        { ru: "Я читаю, потому что мне нравится книга. (потому что)", es: "Leo porque me gusta el libro.", en: "I read because I like the book." },
        { ru: "Мне нравится книга, поэтому я читаю. (поэтому)", es: "Me gusta, por eso leo.", en: "I like it, so I read." },
        { ru: "Когда я отдыхаю, я читаю. (когда)", es: "Cuando descanso, leo.", en: "When I rest, I read." },
        { ru: "Если будет тепло, я пойду гулять. (если)", es: "Si hace calor, saldré a pasear.", en: "If it's warm, I'll go for a walk." },
        { ru: "Я студент, а он врач, но мы друзья. (а / но)", es: "Soy estudiante y él médico, pero somos amigos.", en: "I'm a student and he's a doctor, but we're friends." },
      ],
      linkTheory: { kind: "conjugation", targetId: "verb-tenses", anchor: "sentences-review", label: { es: "Oraciones complejas + conectivos en Teoría", en: "Complex sentences + connectives in Theory" } },
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 15: repaso de los уроки 7–14 (seis casos, aspecto×tiempo, existencia sin sujeto, oraciones complejas)",
      en: "Synthesis — Lesson 15: review of Lessons 7–14 (six cases, aspect×tense, subjectless existence, complex sentences)",
    },
    paragraphs: [
      {
        es: "El Урок 15 cierra el Дорога в Россию 1 reticulando en cinco ejes todo lo aprendido en los уроки 7-14. El primer eje son los SEIS CASOS, vistos ahora como un sistema unificado: cada caso responde a una pregunta (¿quién? nominativo; ¿de quién? genitivo; ¿a quién? dativo; ¿qué? acusativo; ¿con qué? instrumental; ¿dónde? preposicional) y marca una función. La pregunta clave es la herramienta más fiable para elegir el caso sin memorizar tablas: si el sustantivo es el que siente o recibe → dativo; si es el poseedor o lo ausente o lo contado a partir de 5 → genitivo; si es el medio o el predicado nominal en pasado → instrumental; si va con В/НА/О de lugar o tema → preposicional. Repasar los seis juntos muestra que el ruso codifica la función en la desinencia, no en la preposición, y por eso el orden de palabras queda libre.",
        en: "Lesson 15 closes Дорога в Россию 1 by reticulating into five axes everything learned in Lessons 7-14. The first axis is the SIX CASES, now seen as a unified system: each case answers a question (who? nominative; whose? genitive; to whom? dative; what? accusative; with what? instrumental; where? prepositional) and marks a function. The key question is the most reliable tool for choosing the case without memorizing tables: if the noun is the one who feels or receives → dative; if it is the possessor or the absent or what is counted from 5 → genitive; if it is the means or the nominal predicate in the past → instrumental; if it goes with В/НА/О of place or topic → prepositional. Reviewing the six together shows that Russian encodes the function in the ending, not in the preposition, and so word order becomes free.",
      },
      {
        es: "El segundo eje es la REJILLA ASPECTO×TIEMPO, una tabla 2×3 con una casilla vacía: el aspecto perfectivo (СВ) no tiene presente. Esto deja el presente solo en НСВ («Я читаю»), el pasado en ambos («Я читал» НСВ / «Я прочитал» СВ) y el futuro en dos formas distintas (НСВ compuesto «Я буду читать» / СВ simple «Я прочитаю»). La casilla vacía es la clave del sistema: como el СВ no tiene presente, su forma conjugada «cae» en el futuro, y por eso «Я прочитаю» es futuro aunque sus desinencias se parezcan a las del presente НСВ. La lógica de elección es única —¿proceso o resultado?— y se aplica igual en pasado y futuro, lo que ahorra memoria: una pregunta, dos tiempos. El tercer eje son las CONSTRUCCIONES «SIN SUJETO»: la posesión «У меня есть/нет» (genitivo tras «у»), el gusto «Мне нравится» (dativo experimentador), la edad «Мне 20 лет» (dativo + numeral + год/года/лет) y el predicado nominal en pasado «был студентом» (instrumental). Las cuatro comparten una arquitectura: el «yo» no es el sujeto gramatical, sino dativo o genitivo, y el verbo —cuando lo hay— es «есть/был», nunca «tener».",
        en: "The second axis is the ASPECT×TENSE GRID, a 2×3 table with one empty cell: the perfective aspect (СВ) has no present. This leaves the present only in НСВ ('Я читаю'), the past in both ('Я читал' НСВ / 'Я прочитал' СВ) and the future in two different forms (НСВ compound 'Я буду читать' / СВ simple 'Я прочитаю'). The empty cell is the key to the system: since СВ has no present, its conjugated form 'falls' into the future, and that is why 'Я прочитаю' is future although its endings resemble those of the НСВ present. The choice logic is unique —process or result?— and applies equally in the past and future, which saves memory: one question, two tenses. The third axis is the 'SUBJECTLESS' CONSTRUCTIONS: possession 'У меня есть/нет' (genitive after 'у'), liking 'Мне нравится' (dative experiencer), age 'Мне 20 лет' (dative + numeral + год/года/лет) and the nominal predicate in the past 'был студентом' (instrumental). All four share an architecture: the 'I' is not the grammatical subject, but dative or genitive, and the verb —when there is one— is 'есть/был', never 'to have'.",
      },
      {
        es: "El cuarto eje son las ORACIONES COMPLEJAS: cinco subordinantes con coma (что completiva, потому что causal, поэтому consecutivo, когда temporal, если condicional) y tres coordinantes (и aditivo, а contraste neutral, но contraste con sorpresa). La diferencia clave es «потому что» vs «поэтому»: el primero pone la causa al final («leo porque me gusta»), el segundo la pone al principio («me gusta, por eso leo»); y «а» vs «но»: «а» presenta dos hechos como distintos, «но» como dificultad o sorpresa. El ruso, además, no usa subjuntivo tras «когда» y «если»: siempre indicativo, con concordancia de tiempos. El quinto eje es la PRODUCCIÓN INTEGRADA: una narración de «un día» que combina rutina (НСВ presente), un evento pasado (СВ), planes futuros (ambos aspectos), edad/gusto/posesión (construcciones sin sujeto) y subordinadas temporales con «когда». La autoevaluación de cuatro preguntas —¿uso los 6 casos por función? ¿elijo НСВ/СВ bien? ¿construyo «мне нравится/20 лет/у меня есть» sin calco? ¿combino cláusulas con coma correcta?— convierte el repaso en diagnóstico: el alumno localiza qué pieza le falla y vuelve al урок correspondiente. Con esto el Libro 1 se cierra no con más reglas, sino con la prueba de que las ya aprendidas bastan para un texto A1 coherente.",
        en: "The fourth axis is COMPLEX SENTENCES: five subordinators with a comma (что completive, потому что causal, поэтому consecutive, когда temporal, если conditional) and three coordinators (и additive, а neutral contrast, но contrast with surprise). The key difference is 'потому что' vs 'поэтому': the former puts the cause at the end ('I read because I like it'), the latter puts it at the beginning ('I like it, so I read'); and 'а' vs 'но': 'а' presents two facts as distinct, 'но' as difficulty or surprise. Russian, moreover, uses no subjunctive after 'когда' and 'если': always indicative, with tense agreement. The fifth axis is INTEGRATED PRODUCTION: a 'one day' narrative combining routine (НСВ present), a past event (СВ), future plans (both aspects), age/liking/possession (subjectless constructions) and temporal subordinates with 'когда'. The four-question self-assessment —do I use the 6 cases by function? do I choose НСВ/СВ well? do I build 'мне нравится/20 лет/у меня есть' without calque? do I combine clauses with the correct comma?— turns the review into a diagnosis: the learner locates which piece is failing and returns to the corresponding lesson. With this Book 1 closes not with more rules, but with the proof that the ones already learned suffice for a coherent A1 text.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo de producción A1: construir una frase compleja paso a paso", en: "A1 production algorithm: building a complex sentence step by step" },
      intro: {
        es: "Cinco pasos: ¿qué caso? → ¿qué aspecto y tiempo? → ¿construcción sin sujeto? → ¿conectivo? → autoevaluación.",
        en: "Five steps: which case? → which aspect and tense? → subjectless construction? → connective? → self-check.",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Qué caso exige cada sustantivo?", en: "Which case does each noun require?" },
          guidance: { es: "Por la función/pregunta: sujeto → nom; objeto/dirección → acc; posesión/ausencia/5+ → gen; experimentador/receptor → dat; medio/compañía/predicado → instr; lugar/tema +prep → prep.", en: "By function/question: subject → nom; object/direction → acc; possession/absence/5+ → gen; experiencer/recipient → dat; means/company/predicate → instr; location/topic +prep → prep." },
          validation: { es: "✓ «Я читаю книгу в библиотеке» (nom + acc + prep); «У меня нет времени» (gen).", en: "✓ 'Я читаю книгу в библиотеке' (nom + acc + prep); 'У меня нет времени' (gen)." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Qué aspecto y tiempo?", en: "Which aspect and tense?" },
          guidance: { es: "Tiempo: presente (solo НСВ) / pasado (ambos) / futuro (НСВ буду+inf, СВ conjugado). Aspecto: proceso/hábito → НСВ; resultado/única → СВ.", en: "Tense: present (НСВ only) / past (both) / future (НСВ буду+inf, СВ conjugated). Aspect: process/habit → НСВ; result/single → СВ." },
          branches: [
            { id: "b1", label: { es: "presente → НСВ", en: "present → НСВ" }, leadsTo: { es: "→ читаю (solo НСВ tiene presente)", en: "→ читаю (only НСВ has a present)" } },
            { id: "b2", label: { es: "proceso → НСВ", en: "process → НСВ" }, leadsTo: { es: "→ читал / буду читать", en: "→ читал / буду читать" } },
            { id: "b3", label: { es: "resultado → СВ", en: "result → СВ" }, leadsTo: { es: "→ прочитал / прочитаю", en: "→ прочитал / прочитаю" } },
          ],
          validation: { es: "✓ presente НСВ «читаю»; СВ pasado «прочитал»; СВ futuro «прочитаю» (la casilla СВ+presente está vacía).", en: "✓ НСВ present 'читаю'; СВ past 'прочитал'; СВ future 'прочитаю' (the СВ+present cell is empty)." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Hay una construcción «sin sujeto»?", en: "Is there a 'subjectless' construction?" },
          guidance: { es: "Posesión: У + gen + есть/нет + nom/gen. Gusto: Dat + нравится/нравятся + nom. Edad: Dat + numeral + год/года/лет. Predicado pasado: БЫТЬ + instrumental.", en: "Possession: У + gen + есть/нет + nom/gen. Liking: Dat + нравится/нравятся + nom. Age: Dat + numeral + год/года/лет. Past predicate: БЫТЬ + instrumental." },
          validation: { es: "✓ «У меня есть брат», «Мне нравится город», «Мне 20 лет», «был студентом».", en: "✓ 'У меня есть брат', 'Мне нравится город', 'Мне 20 лет', 'был студентом'." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Combino cláusulas? ¿Qué conectivo?", en: "Do I combine clauses? Which connective?" },
          guidance: { es: "Subordinante + coma: что (que), потому что (porque), поэтому (por eso), когда (cuando), если (si). Coordinante: и (y), а (en cambio), но (pero).", en: "Subordinator + comma: что (that), потому что (because), поэтому (so), когда (when), если (if). Coordinator: и (and), а (whereas), но (but)." },
          validation: { es: "✓ «Я читаю, потому что мне нравится»; «Когда я отдыхаю, я читаю»; «Я студент, а он врач».", en: "✓ 'Я читаю, потому что мне нравится'; 'Когда я отдыхаю, я читаю'; 'Я студент, а он врач'." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "Autoevaluación: ¿las cuatro piezas encajan?", en: "Self-check: do the four pieces fit?" },
          guidance: { es: "(1) ¿6 casos por función? (2) ¿НСВ/СВ bien elegido? (3) ¿«мне нравится/20 лет/у меня есть» sin calco nominativo? (4) ¿cláusulas con coma correcta?", en: "(1) 6 cases by function? (2) НСВ/СВ well chosen? (3) 'мне нравится/20 лет/у меня есть' without nominative calque? (4) clauses with correct comma?" },
          branches: [
            { id: "b4", label: { es: "sí a las 4", en: "yes to all 4" }, leadsTo: { es: "→ A1 consolidado", en: "→ A1 consolidated" } },
            { id: "b5", label: { es: "algún no", en: "some no" }, leadsTo: { es: "→ vuelve al урок correspondiente (L7/L8/L10/L11/L12/L13/L14)", en: "→ return to the corresponding lesson (L7/L8/L10/L11/L12/L13/L14)" } },
          ],
          validation: { es: "✓ Si las cuatro son «sí», el Libro 1 está cerrado.", en: "✓ If all four are 'yes', Book 1 is closed." },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "noun", label: { es: "sustantivos en el caso correcto (6 casos por función)", en: "nouns in the correct case (6 cases by function)" } },
        { role: "verb", symbol: "+", label: { es: "verbo en aspecto×tiempo (НСВ/СВ × pres/pas/fut)", en: "verb in aspect×tense (НСВ/СВ × pres/past/fut)" } },
        { role: "connector", symbol: "+", label: { es: "construcción sin sujeto (У меня есть / Мне нравится / Мне 20 лет / был ...)", en: "subjectless construction (У меня есть / Мне нравится / Мне 20 лет / был ...)" } },
        { role: "connector", symbol: "+", label: { es: "conectivo (что / потому что / поэтому / когда / si / и-а-но)", en: "connective (что / потому что / поэтому / когда / если / и-а-но)" } },
      ],
      message: {
        es: "El Урок 15 reticula el A1 en cuatro capas: los seis casos (función), la rejilla aspecto×tiempo (forma verbal), las construcciones sin sujeto (existencia/dativo) y los conectivos (oraciones complejas). Cuatro capas que el alumno debe poder combinar en un solo texto.",
        en: "Lesson 15 reticulates A1 into four layers: the six cases (function), the aspect×tense grid (verb form), the subjectless constructions (existence/dative) and the connectives (complex sentences). Four layers that the learner must be able to combine in a single text.",
      },
      example: [
        { role: "connector", ru: "Когда", gloss: { es: "cuando (subord. temporal)", en: "when (temporal subord.)" } },
        { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
        { role: "verb", ru: "буду", gloss: { es: "aux. futuro", en: "future aux." } },
        { role: "verb", ru: "отдыхать", gloss: { es: "descansar (inf.)", en: "to rest (inf.)" } },
        { role: "connector", ru: ",", gloss: { es: "coma (separa cláusulas)", en: "comma (separates clauses)" } },
        { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
        { role: "verb", ru: "буду", gloss: { es: "aux. futuro", en: "future aux." } },
        { role: "verb", ru: "читать", gloss: { es: "leer (inf.)", en: "to read (inf.)" } },
        { role: "noun", ru: "книгу", gloss: { es: "libro (acus.)", en: "book (acc.)" } },
        { role: "prep", ru: "о", gloss: { es: "sobre (prep.)", en: "about (prep.)" } },
        { role: "noun", ru: "Москве", gloss: { es: "Moscú (prep.)", en: "Moscow (prep.)" } },
      ],
      exampleGloss: { es: "Cuando descanse, leeré un libro sobre Moscú.", en: "When I rest, I'll read a book about Moscow." },
    },
    buildChains: [
      {
        id: "bc-basic",
        title: { es: "Frase mínima: caso + presente НСВ", en: "Minimal sentence: case + НСВ present" },
        level: "basic",
        steps: [
          { ru: "Я", es: "yo (nom)", en: "I (nom)" },
          { ru: "читаю", es: "leo (НСВ presente)", en: "I read (НСВ present)" },
          { ru: "книгу", es: "un libro (acusativo, objeto)", en: "a book (accusative, object)" },
          { ru: "в библиотеке", es: "en la biblioteca (preposicional, lugar)", en: "in the library (prepositional, location)" },
          { ru: "Я читаю книгу в библиотеке.", es: "Leo un libro en la biblioteca.", en: "I read a book in the library." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo (nom)", en: "I (nom)" } },
          { role: "verb", ru: "читаю", gloss: { es: "leo (НСВ)", en: "read (НСВ)" } },
          { role: "noun", ru: "книгу", gloss: { es: "libro (acc)", en: "book (acc)" } },
          { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
          { role: "noun", ru: "библиотеке", gloss: { es: "biblioteca (prep.)", en: "library (prep.)" } },
        ],
        coloredExampleGloss: { es: "Leo un libro en la biblioteca.", en: "I read a book in the library." },
      },
      {
        id: "bc-medium",
        title: { es: "Construcción sin sujeto + aspecto pasado (СВ)", en: "Subjectless construction + past aspect (СВ)" },
        level: "medium",
        steps: [
          { ru: "Мне", es: "a mí (dativo experimentador)", en: "to me (dative experiencer)" },
          { ru: "22 года", es: "22 años (2-4 → года)", en: "22 years (2-4 → года)" },
          { ru: "и у меня есть брат", es: "y tengo un hermano (У + gen + есть + nom)", en: "and I have a brother (У + gen + есть + nom)" },
          { ru: "Вчера он прочитал книгу", es: "Ayer él terminó un libro (СВ pasado)", en: "Yesterday he finished a book (СВ past)" },
          { ru: "Мне 22 года, и у меня есть брат. Вчера он прочитал книгу.", es: "Tengo 22 años y tengo un hermano. Ayer terminó un libro.", en: "I'm 22 and I have a brother. Yesterday he finished a book." },
        ],
        coloredExample: [
          { role: "pron", ru: "Мне", gloss: { es: "a mí (dat.)", en: "to me (dat.)" } },
          { role: "num", ru: "22", gloss: { es: "22", en: "22" } },
          { role: "noun", ru: "года", gloss: { es: "años (gen.sg)", en: "years (gen.sg)" } },
          { role: "prep", ru: "у", gloss: { es: "cerca de/en (prep.)", en: "by/at (prep.)" } },
          { role: "pron", ru: "меня", gloss: { es: "me (gen./acus.)", en: "me (gen./acc.)" } },
          { role: "verb", ru: "есть", gloss: { es: "hay/es (poses.)", en: "there is" } },
          { role: "noun", ru: "брат", gloss: { es: "hermano", en: "brother" } },
          { role: "verb", ru: "прочитал", gloss: { es: "terminó (СВ pas.)", en: "finished (СВ past)" } },
        ],
        coloredExampleGloss: { es: "Tengo 22 y un hermano; ayer terminó un libro.", en: "I'm 22 and have a brother; yesterday he finished a book." },
      },
      {
        id: "bc-adv1",
        title: { es: "Oración compleja: когда + futuro+futuro + aspecto", en: "Complex sentence: когда + future+future + aspect" },
        level: "advanced",
        steps: [
          { ru: "Когда", es: "cuando (subord. temporal)", en: "when (temporal subord.)" },
          { ru: "я буду отдыхать", es: "descansaré (НСВ futuro, proceso)", en: "I'll rest (НСВ future, process)" },
          { ru: "я прочитаю эту книгу", es: "terminaré este libro (СВ futuro, resultado)", en: "I'll finish this book (СВ future, result)" },
          { ru: "о Москве", es: "sobre Moscú (preposicional, tema)", en: "about Moscow (prepositional, topic)" },
          { ru: "Когда я буду отдыхать, я прочитаю эту книгу о Москве.", es: "Cuando descanse, terminaré este libro sobre Moscú.", en: "When I rest, I'll finish this book about Moscow." },
        ],
        coloredExample: [
          { role: "connector", ru: "Когда", gloss: { es: "cuando", en: "when" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "буду", gloss: { es: "aux. futuro", en: "future aux." } },
          { role: "verb", ru: "отдыхать", gloss: { es: "descansar (inf.)", en: "to rest (inf.)" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "прочитаю", gloss: { es: "terminaré/leeré (СВ fut.)", en: "will finish/read (pfv fut.)" } },
          { role: "dem", ru: "эту", gloss: { es: "esta (acus.f)", en: "this (acc.f)" } },
          { role: "noun", ru: "книгу", gloss: { es: "libro (acus.)", en: "book (acc.)" } },
          { role: "prep", ru: "о", gloss: { es: "sobre (prep.)", en: "about (prep.)" } },
          { role: "noun", ru: "Москве", gloss: { es: "Moscú (prep.)", en: "Moscow (prep.)" } },
        ],
        coloredExampleGloss: { es: "Cuando descanse, terminaré este libro sobre Moscú.", en: "When I rest, I'll finish this book about Moscow." },
      },
      {
        id: "bc-adv2",
        title: { es: "Producción: narración A1 completa (un día)", en: "Production: complete A1 narrative (a day)" },
        level: "advanced",
        steps: [
          { ru: "Каждое утро я пью кофе и читаю новости.", es: "Cada mañana tomo café y leo las noticias. (НСВ presente habitual)", en: "Every morning I drink coffee and read the news. (habitual НСВ present)" },
          { ru: "Мне 22 года, у меня есть брат, он живёт в Москве.", es: "Tengo 22 años, tengo un hermano, vive en Moscú. (dat + У+gen + prep)", en: "I'm 22, I have a brother, he lives in Moscow. (dat + У+gen + prep)" },
          { ru: "Вчера я прочитал статью о Москве.", es: "Ayer terminé un artículo sobre Moscú. (СВ pasado + acc + prep tema)", en: "Yesterday I finished an article about Moscow. (СВ past + acc + prep topic)" },
          { ru: "Мне нравится русский, потому что он интересный.", es: "Me gusta el ruso, porque es interesante. (dat + nom + потому что)", en: "I like Russian, because it is interesting. (dat + nom + потому что)" },
          { ru: "Завтра я буду работать, а вечером я позвоню брату.", es: "Mañana trabajaré y por la tarde llamaré a mi hermano. (НСВ fut + СВ fut + а + dat)", en: "Tomorrow I'll work and in the evening I'll call my brother. (НСВ fut + СВ fut + а + dat)" },
        ],
        coloredExample: [
          { role: "verb", ru: "я пью / читаю", gloss: { es: "tomo / leo (НСВ pres.)", en: "drink / read (НСВ pres.)" } },
          { role: "noun", ru: "Мне 22 года / у меня есть брат", gloss: { es: "tengo 22 / tengo hermano (dat / gen)", en: "I'm 22 / have brother (dat / gen)" } },
          { role: "verb", ru: "прочитал", gloss: { es: "terminé (СВ pas.)", en: "finished (СВ past)" } },
          { role: "verb", ru: "буду работать / позвоню", gloss: { es: "trabajaré / llamaré (НСВ/СВ fut.)", en: "work / call (НСВ/СВ fut.)" } },
        ],
        coloredExampleGloss: { es: "Rutina, edad/posesión, pasado, gusto y planes: un día en A1.", en: "Routine, age/possession, past, liking and plans: a day in A1." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      {
        id: "l15-ex-cases",
        title: { es: "Los seis casos: identificar y aplicar", en: "The six cases: identify and apply" },
        desc: { es: "Identifica el caso de cada sustantivo por su función y elige la forma correcta (nom/gen/dat/acc/instr/prep).", en: "Identify the case of each noun by its function and pick the correct form (nom/gen/dat/acc/instr/prep)." },
        items: [
          {
            kind: "choice",
            id: "l15-c1",
            context: { es: "¿Qué caso? «книга Анны» (de Ana).", en: "Which case? 'книга Анны' (Ana's)." },
            sentenceRu: "книга Анны",
            sentence: { es: "El libro de Ana.", en: "Ana's book." },
            options: ["genitivo", "dativo", "acusativo", "instrumental"],
            answer: "genitivo",
            explanation: { es: "«Анны» responde «кого?» → genitivo de posesión (L12).", en: "'Анны' answers 'кого?' → genitive of possession (L12)." },
          },
          {
            kind: "fill",
            id: "l15-c2",
            ruTemplate: "Я иду в ___ (школа, dirección).",
            answer: "школу",
            hint: { es: "В + acusativo = dirección (a dónde): в школу.", en: "В + accusative = direction (where to): в школу." },
            options: ["школу", "школе", "школы", "школой"],
          },
          {
            kind: "error",
            id: "l15-c3",
            sentenceRu: "У меня нет время.",
            errorWord: "время",
            fixWord: "времени",
            explanation: { es: "«нет» rige genitivo: нет времени (no «время» nominativo).", en: "'нет' governs the genitive: нет времени (not nominative 'время')." },
          },
          {
            kind: "translate",
            id: "l15-c4",
            es: "Leo un libro en la biblioteca. (nom + acc + prep)",
            answer: "Я читаю книгу в библиотеке.",
            accept: ["Я читаю книгу в библиотеке", "Я читаю книгу в библиотеке."],
            hint: { es: "nom (Я) + acc (книгу) + prep (в библиотеке, lugar).", en: "nom (Я) + acc (книгу) + prep (в библиотеке, location)." },
          },
          {
            kind: "match",
            id: "l15-c5",
            adjRu: "был",
            nounRu: "студентом",
            gender: "m",
            gloss: { es: "predicado nominal pasado → instrumental (был студентом)", en: "past nominal predicate → instrumental (был студентом)" },
          },
          {
            kind: "qa",
            id: "l15-c6",
            qRu: "Где ты живёшь?",
            aRu: "Я живу в Москве.",
            qGloss: { es: "¿Dónde vives?", en: "Where do you live?" },
            aGloss: { es: "Vivo en Moscú. (В + preposicional, lugar)", en: "I live in Moscow. (В + prepositional, location)" },
          },
        ],
      },
      {
        id: "l15-ex-aspect",
        title: { es: "Rejilla aspecto×tiempo", en: "Aspect×tense grid" },
        desc: { es: "Elige la forma correcta según tiempo + aspecto (НСВ proceso / СВ resultado) en la rejilla 2×3.", en: "Pick the correct form by tense + aspect (НСВ process / СВ result) in the 2×3 grid." },
        items: [
          {
            kind: "choice",
            id: "l15-a1",
            context: { es: "«Leo cada tarde» (presente habitual).", en: "'I read every evening' (habitual present)." },
            sentenceRu: "Я ___ книгу каждый вечер.",
            sentence: { es: "Leo cada tarde.", en: "I read every evening." },
            options: ["читаю", "прочитал", "прочитаю", "буду читать"],
            answer: "читаю",
            explanation: { es: "Presente → solo НСВ: читаю (L8/L14).", en: "Present → only НСВ: читаю (L8/L14)." },
          },
          {
            kind: "fill",
            id: "l15-a2",
            ruTemplate: "Вчера я ___ книгу. (СВ, resultado)",
            answer: "прочитал",
            hint: { es: "«вчера» + resultado → СВ pasado: прочитал.", en: "'вчера' + result → СВ past: прочитал." },
            options: ["прочитал", "читал", "читаю", "буду читать"],
          },
          {
            kind: "error",
            id: "l15-a3",
            sentenceRu: "Я буду прочитал книгу завтра.",
            errorWord: "буду прочитал",
            fixWord: "прочитаю",
            explanation: { es: "СВ futuro = forma conjugada simple: прочитаю (no «буду прочитал»).", en: "СВ future = simple conjugated form: прочитаю (not 'буду прочитал')." },
          },
          {
            kind: "translate",
            id: "l15-a4",
            es: "Estaré leyendo toda la tarde. (НСВ futuro, proceso)",
            answer: "Я буду читать весь вечер.",
            accept: ["Я буду читать весь вечер", "Я буду читать весь вечер."],
            hint: { es: "«весь вечер» + proceso → НСВ futuro compuesto: буду читать.", en: "'весь вечер' + process → НСВ compound future: буду читать." },
          },
          {
            kind: "match",
            id: "l15-a5",
            adjRu: "прочитаю",
            nounRu: "futuro",
            gender: "m",
            gloss: { es: "«прочитаю» (СВ, prefijo про-) = futuro (la casilla СВ+presente está vacía)", en: "'прочитаю' (СВ, prefix про-) = future (the СВ+present cell is empty)" },
          },
          {
            kind: "qa",
            id: "l15-a6",
            qRu: "Что ты будешь делать завтра? (НСВ)",
            aRu: "Завтра я буду работать, а вечером я позвоню брату.",
            qGloss: { es: "¿Qué harás mañana?", en: "What will you do tomorrow?" },
            aGloss: { es: "Mañana trabajaré y por la tarde llamaré a mi hermano.", en: "Tomorrow I'll work and in the evening I'll call my brother." },
          },
        ],
      },
      {
        id: "l15-ex-existence",
        title: { es: "Construcciones sin sujeto: tengo / me gusta / edad / predicado", en: "Subjectless constructions: I have / I like / age / predicate" },
        desc: { es: "Practica las cuatro construcciones «sin sujeto» (У меня есть/нет, Мне нравится, Мне 20 лет, был студентом) sin calcar el español.", en: "Practice the four 'subjectless' constructions (У меня есть/нет, Мне нравится, Мне 20 лет, был студентом) without calquing Spanish." },
        items: [
          {
            kind: "choice",
            id: "l15-e1",
            context: { es: "«Tengo un hermano» (posesión).", en: "'I have a brother' (possession)." },
            sentenceRu: "___ есть брат.",
            sentence: { es: "Tengo un hermano.", en: "I have a brother." },
            options: ["У меня", "Я", "Мне", "Меня"],
            answer: "У меня",
            explanation: { es: "У + gen (меня) + есть + nom: У меня есть брат (L12).", en: "У + gen (меня) + есть + nom: У меня есть брат (L12)." },
          },
          {
            kind: "fill",
            id: "l15-e2",
            ruTemplate: "У меня нет ___ (время, gen).",
            answer: "времени",
            hint: { es: "«нет» rige genitivo: нет времени.", en: "'нет' governs the genitive: нет времени." },
            options: ["времени", "время", "времена", "временем"],
          },
          {
            kind: "error",
            id: "l15-e3",
            sentenceRu: "Я нравиться город.",
            errorWord: "Я нравиться город",
            fixWord: "Мне нравится город",
            explanation: { es: "Calco incorrecto: el experimentador va en dativo, no en nominativo: Мне нравится город (L7).", en: "Wrong calque: the experiencer goes in the dative, not the nominative: Мне нравится город (L7)." },
          },
          {
            kind: "translate",
            id: "l15-e4",
            es: "Tengo 22 años. (edad)",
            answer: "Мне 22 года.",
            accept: ["Мне 22 года", "Мне 22 года."],
            hint: { es: "Dat (мне) + 22 (2-4) → года: Мне 22 года (L13).", en: "Dat (мне) + 22 (2-4) → года: Мне 22 года (L13)." },
          },
          {
            kind: "match",
            id: "l15-e5",
            adjRu: "был",
            nounRu: "врачом",
            gender: "m",
            gloss: { es: "predicado nominal pasado → instrumental (был врачом)", en: "past nominal predicate → instrumental (был врачом)" },
          },
          {
            kind: "qa",
            id: "l15-e6",
            qRu: "Сколько тебе лет?",
            aRu: "Мне 20 лет.",
            qGloss: { es: "¿Cuántos años tienes?", en: "How old are you?" },
            aGloss: { es: "Tengo 20 años.", en: "I'm 20." },
          },
        ],
      },
      {
        id: "l15-ex-sentences",
        title: { es: "Oraciones complejas: что / потому что / когда / если", en: "Complex sentences: что / потому что / когда / если" },
        desc: { es: "Elige el conectivo correcto (subordinante con coma / coordinante) y combina cláusulas.", en: "Pick the right connective (subordinator with comma / coordinator) and combine clauses." },
        items: [
          {
            kind: "choice",
            id: "l15-s1",
            context: { es: "«Leo porque me gusta» (causal).", en: "'I read because I like it' (causal)." },
            sentenceRu: "Я читаю, ___ мне нравится книга.",
            sentence: { es: "Leo porque me gusta el libro.", en: "I read because I like the book." },
            options: ["потому что", "поэтому", "что", "когда"],
            answer: "потому что",
            explanation: { es: "Causal (¿por qué?) → потому что (L7).", en: "Causal (why?) → потому что (L7)." },
          },
          {
            kind: "fill",
            id: "l15-s2",
            ruTemplate: "___ я отдыхаю, я читаю. (temporal)",
            answer: "Когда",
            hint: { es: "Temporal (cuando) → Когда; concordancia presente+presente.", en: "Temporal (when) → Когда; present+present agreement." },
            options: ["Когда", "Если", "Что", "Поэтому"],
          },
          {
            kind: "error",
            id: "l15-s3",
            sentenceRu: "Мне нравится книга поэтому я читаю.",
            errorWord: "поэтому",
            fixWord: ", поэтому",
            explanation: { es: "Antes de «поэтому» va coma: «Мне нравится книга, поэтому я читаю».", en: "A comma goes before 'поэтому': 'Мне нравится книга, поэтому я читаю'." },
          },
          {
            kind: "translate",
            id: "l15-s4",
            es: "Si hace buen tiempo, saldré a pasear. (si + condicional)",
            answer: "Если будет хорошая погода, я пойду гулять.",
            accept: ["Если будет хорошая погода, я пойду гулять", "Если будет хорошая погода, я пойду гулять.", "Если будет хорошая погода, я пойду гулять."],
            hint: { es: "если (si) + futuro en ambas cláusulas; sin subjuntivo (L14).", en: "если (if) + future in both clauses; no subjunctive (L14)." },
          },
          {
            kind: "match",
            id: "l15-s5",
            adjRu: "а",
            nounRu: "contraste",
            gender: "m",
            gloss: { es: "«а» = contraste neutral (yo leo, él ve la tele)", en: "'а' = neutral contrast (I read, he watches TV)" },
          },
          {
            kind: "qa",
            id: "l15-s6",
            qRu: "Ты знаешь, что он врач?",
            aRu: "Да, я знаю, что он врач.",
            qGloss: { es: "¿Sabes que él es médico?", en: "Do you know that he is a doctor?" },
            aGloss: { es: "Sí, sé que él es médico.", en: "Yes, I know that he is a doctor." },
          },
        ],
      },
      {
        id: "l15-ex-mixed",
        title: { es: "Repaso mixto: casos + aspecto + existencia", en: "Mixed review: cases + aspect + existence" },
        desc: { es: "Preguntas variadas que combinan los tres primeros ejes (casos, aspecto×tiempo, construcciones sin sujeto).", en: "Varied questions combining the first three axes (cases, aspect×tense, subjectless constructions)." },
        items: [
          {
            kind: "choice",
            id: "l15-m1",
            context: { es: "«Я позвоню брату» — ¿qué caso es «брату»?", en: "'Я позвоню брату' — which case is 'брату'?" },
            sentenceRu: "Я позвоню брату.",
            sentence: { es: "Llamaré a mi hermano.", en: "I'll call my brother." },
            options: ["dativo", "acusativo", "genitivo", "instrumental"],
            answer: "dativo",
            explanation: { es: "«позвонить» rige dativo (¿a quién?): брату (L13).", en: "'позвонить' governs the dative (to whom?): брату (L13)." },
          },
          {
            kind: "fill",
            id: "l15-m2",
            ruTemplate: "Вчера я ___ интересную статью. (СВ, прочитать)",
            answer: "прочитал",
            hint: { es: "«вчера» + СВ resultado → прочитал.", en: "'вчера' + СВ result → прочитал." },
            options: ["прочитал", "читал", "читаю", "буду читать"],
          },
          {
            kind: "error",
            id: "l15-m3",
            sentenceRu: "Мне 22 лет.",
            errorWord: "лет",
            fixWord: "года",
            explanation: { es: "22 acaba en 2 → genitivo singular года: Мне 22 года (no «лет», que es 5+).", en: "22 ends in 2 → genitive singular года: Мне 22 года (not 'лет', which is 5+)." },
          },
          {
            kind: "translate",
            id: "l15-m4",
            es: "Sé que él vivía en Moscú y era estudiante. (pasado; predicado instrumental)",
            answer: "Я знаю, что он жил в Москве и был студентом.",
            accept: ["Я знаю, что он жил в Москве и был студентом", "Я знаю, что он жил в Москве и был студентом."],
            hint: { es: "что (completiva) + жил (НСВ pasado) + в Москве (prep) + был студентом (instr predicado).", en: "что (completive) + жил (НСВ past) + в Москве (prep) + был студентом (instr predicate)." },
          },
          {
            kind: "match",
            id: "l15-m5",
            adjRu: "нет",
            nounRu: "книги",
            gender: "f",
            gloss: { es: "«нет» + genitivo = ausencia (нет книги, L12)", en: "'нет' + genitive = absence (нет книги, L12)" },
          },
          {
            kind: "qa",
            id: "l15-m6",
            qRu: "У тебя есть брат?",
            aRu: "Да, у меня есть брат, ему 18 лет.",
            qGloss: { es: "¿Tienes un hermano?", en: "Do you have a brother?" },
            aGloss: { es: "Sí, tengo un hermano, tiene 18 años.", en: "Yes, I have a brother, he's 18." },
          },
        ],
      },
      {
        id: "l15-ex-prod",
        title: { es: "Producción: narración A1 integrada", en: "Production: integrated A1 narrative" },
        desc: { es: "Cadenas multi-pieza que integran los cinco ejes en un texto coherente (rutina + pasado + futuro + existencia + subordinadas).", en: "Multi-piece chains integrating the five axes into a coherent text (routine + past + future + existence + subordinates)." },
        items: [
          {
            kind: "translate",
            id: "l15-p1",
            es: "Tengo 22 años, tengo un hermano que vive en Moscú, y me gusta el ruso porque es interesante.",
            answer: "Мне 22 года, у меня есть брат, который живёт в Москве, и мне нравится русский, потому что он интересный.",
            accept: ["Мне 22 года, у меня есть брат, который живёт в Москве, и мне нравится русский, потому что он интересный", "Мне 22 года, у меня есть брат, который живёт в Москве, и мне нравится русский, потому что он интересный."],
            hint: { es: "edad (Мне 22 года) + posesión (У меня есть брат) + prep lugar (в Москве) + gusto (Мне нравится) + causal (потому что).", en: "age (Мне 22 года) + possession (У меня есть брат) + prep location (в Москве) + liking (Мне нравится) + causal (потому что)." },
          },
          {
            kind: "translate",
            id: "l15-p2",
            es: "Ayer terminé un artículo sobre Moscú; mañana trabajaré por la mañana y por la tarde llamaré a mi hermano.",
            answer: "Вчера я прочитал статью о Москве; завтра я буду работать утром, а вечером я позвоню брату.",
            accept: ["Вчера я прочитал статью о Москве; завтра я буду работать утром, а вечером я позвоню брату", "Вчера я прочитал статью о Москве; завтра я буду работать утром, а вечером я позвоню брату.", "Вчера я прочитал статью о Москве. Завтра я буду работать утром, а вечером я позвоню брату."],
            hint: { es: "СВ pasado (прочитал) + acc + prep tema (о Москве); НСВ futuro (буду работать); СВ futuro (позвоню) + dat (брату).", en: "СВ past (прочитал) + acc + prep topic (о Москве); НСВ future (буду работать); СВ future (позвоню) + dat (брату)." },
          },
          {
            kind: "order",
            id: "l15-p3",
            words: ["Когда", "я", "буду", "отдыхать,", "я", "прочитаю", "эту", "книгу", "о", "Москве"],
            sentence: { es: "Cuando descanse, terminaré este libro sobre Moscú.", en: "When I rest, I'll finish this book about Moscow." },
          },
          {
            kind: "error",
            id: "l15-p4",
            sentenceRu: "Я имею брат и мне 20 год.",
            errorWord: "Я имею брат и мне 20 год",
            fixWord: "У меня есть брат, и мне 20 лет",
            explanation: { es: "Dos calcos: «Я имею брат» → «У меня есть брат»; «мне 20 год» → «мне 20 лет» (5+ → лет).", en: "Two calques: 'Я имею брат' → 'У меня есть брат'; 'мне 20 год' → 'мне 20 лет' (5+ → лет)." },
          },
          {
            kind: "translate",
            id: "l15-p5",
            es: "Cada mañana tomo café y leo las noticias; me gusta mi rutina, por eso la sigo.",
            answer: "Каждое утро я пью кофе и читаю новости; мне нравится моя рутина, поэтому я её соблюдаю.",
            accept: ["Каждое утро я пью кофе и читаю новости; мне нравится моя рутина, поэтому я её соблюдаю", "Каждое утро я пью кофе и читаю новости; мне нравится моя рутина, поэтому я её соблюдаю."],
            hint: { es: "rutina НСВ (пью, читаю) + acc; gusto (мне нравится) + consecutivo (поэтому).", en: "routine НСВ (пью, читаю) + acc; liking (мне нравится) + consecutive (поэтому)." },
          },
          {
            kind: "qa",
            id: "l15-p6",
            qRu: "Что ты будешь делать завтра, когда будешь отдыхать?",
            aRu: "Когда я буду отдыхать, я прочитаю книгу о Москве и позвоню брату.",
            qGloss: { es: "¿Qué harás mañana cuando descanses?", en: "What will you do tomorrow when you rest?" },
            aGloss: { es: "Cuando descanse, terminaré un libro sobre Moscú y llamaré a mi hermano.", en: "When I rest, I'll finish a book about Moscow and call my brother." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК ----------
  lessonTest: {
    title: { es: "Test — Урок 15: repaso de los уроки 7–14 (seis casos, aspecto×tiempo, existencia sin sujeto, oraciones complejas)", en: "Test — Lesson 15: review of Lessons 7–14 (six cases, aspect×tense, subjectless existence, complex sentences)" },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "35 free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-12): identificación aislada ---
      { id: "l15-q1", difficulty: "easy", category: "gen", prompt: { es: "¿Qué caso? «книга Анны» (de Ana).", en: "Which case? 'книга Анны' (Ana's)." }, answer: "genitivo", trap: { es: "El posesor va en genitivo (кого?), no en dativo.", en: "The possessor goes in the genitive (кого?), not the dative." },
      accept: ["genitive"]
      },
      { id: "l15-q2", difficulty: "easy", category: "like", prompt: { es: "¿Qué caso es «Мне» en «Мне нравится»?", en: "Which case is 'Мне' in 'Мне нравится'?" }, answer: "dativo", trap: { es: "«Мне» es dativo (a mí), el experimentador; el sujeto es lo que gusta.", en: "'Мне' is dative (to me), the experiencer; the subject is what is pleasing." },
      accept: ["dative"]
      },
      { id: "l15-q3", difficulty: "easy", category: "instr", prompt: { es: "¿Qué caso? «был студентом» (predicado pasado).", en: "Which case? 'был студентом' (past predicate)." }, answer: "instrumental", trap: { es: "El predicado nominal tras БЫТЬ (pasado) va en instrumental (L10).", en: "The nominal predicate after БЫТЬ (past) goes in the instrumental (L10)." } },
      { id: "l15-q4", difficulty: "easy", category: "aspect", prompt: { es: "¿Presente o futuro? «Я читаю».", en: "Present or future? 'Я читаю'." }, answer: "presente", trap: { es: "«читаю» (sin prefijo) = НСВ presente; el СВ no tiene presente.", en: "'читаю' (no prefix) = НСВ present; СВ has no present." },
      accept: ["present"]
      },
      { id: "l15-q5", difficulty: "easy", category: "future", prompt: { es: "¿Presente o futuro? «Я прочитаю».", en: "Present or future? 'Я прочитаю'." }, answer: "futuro", trap: { es: "«прочитаю» (prefijo про-) = СВ; el СВ no tiene presente → es futuro.", en: "'прочитаю' (prefix про-) = СВ; СВ has no present → it is future." },
      accept: ["future"]
      },
      { id: "l15-q6", difficulty: "easy", category: "poss", prompt: { es: "Completa: «___ есть брат» (posesión, я).", en: "Fill in: '___ есть брат' (possession, я)." }, answer: "У меня", trap: { es: "У + gen (меня) + есть + nom: У меня есть брат (L12).", en: "У + gen (меня) + есть + nom: У меня есть брат (L12)." } },
      { id: "l15-q7", difficulty: "easy", category: "like", prompt: { es: "Completa: «___ нравится город» (gusto, я).", en: "Fill in: '___ нравится город' (liking, я)." }, answer: "Мне", trap: { es: "Dat (мне) + нравится + nom: Мне нравится (L7).", en: "Dat (мне) + нравится + nom: Мне нравится (L7)." } },
      { id: "l15-q8", difficulty: "easy", category: "age", prompt: { es: "Completa: «___ 20 лет» (edad, я).", en: "Fill in: '___ 20 лет' (age, я)." }, answer: "Мне", trap: { es: "Dat (мне) + numeral + лет: Мне 20 лет (L13).", en: "Dat (мне) + numeral + лет: Мне 20 лет (L13)." } },
      { id: "l15-q9", difficulty: "easy", category: "connector", prompt: { es: "Conectivo causal: «porque».", en: "Causal connective: 'because'." }, answer: "потому что", trap: { es: "Causal (¿por qué?) → потому что; consecutivo → поэтому.", en: "Causal (why?) → потому что; consecutive → поэтому." } },
      { id: "l15-q10", difficulty: "easy", category: "subord", prompt: { es: "Conectivo temporal: «cuando».", en: "Temporal connective: 'when'." }, answer: "когда", trap: { es: "Temporal → когда; condicional → если.", en: "Temporal → когда; conditional → если." } },
      { id: "l15-q11", difficulty: "easy", category: "dir", prompt: { es: "¿Qué caso? «в школу» (dirección).", en: "Which case? 'в школу' (direction)." }, answer: "acusativo", trap: { es: "В + acusativo = dirección (a dónde); В + preposicional = lugar (dónde).", en: "В + accusative = direction (where to); В + prepositional = location (where)." },
      accept: ["accusative"]
      },
      { id: "l15-q12", difficulty: "easy", category: "instr", prompt: { es: "¿Qué caso? «в Москве» (lugar).", en: "Which case? 'в Москве' (location)." }, answer: "preposicional", trap: { es: "В + preposicional = lugar (¿dónde?): в Москве (L8).", en: "В + prepositional = location (where?): в Москве (L8)." },
      accept: ["prepositional"]
      },
      // --- MEDIO (13-26): completar / traducir corto ---
      { id: "l15-q13", difficulty: "medium", category: "acc", prompt: { es: "Completa: «Я читаю ___» (книга, objeto directo).", en: "Fill in: 'Я читаю ___' (книга, direct object)." }, answer: "книгу", trap: { es: "Objeto directo → acusativo: книгу (L8).", en: "Direct object → accusative: книгу (L8)." } },
      { id: "l15-q14", difficulty: "medium", category: "gen", prompt: { es: "Completa: «У меня нет ___» (время, gen).", en: "Fill in: 'У меня нет ___' (время, gen)." }, answer: "времени", trap: { es: "«нет» rige genitivo: нет времени (L12).", en: "'нет' governs the genitive: нет времени (L12)." } },
      { id: "l15-q15", difficulty: "medium", category: "age", prompt: { es: "Completa: «Я позвоню ___» (брат, dativo tras позвонить).", en: "Fill in: 'Я позвоню ___' (брат, dative after позвонить)." }, answer: "брату", trap: { es: "«позвонить» rige dativo: брату (no «брата» acusativo, L13).", en: "'позвонить' governs the dative: брату (not accusative 'брата', L13)." } },
      { id: "l15-q16", difficulty: "medium", category: "predicate", prompt: { es: "Completa: «Он был ___» (студент, predicado pasado).", en: "Fill in: 'Он был ___' (студент, past predicate)." }, answer: "студентом", trap: { es: "Predicado nominal en pasado → instrumental: студентом (L10).", en: "Nominal predicate in the past → instrumental: студентом (L10)." } },
      { id: "l15-q17", difficulty: "medium", category: "past", prompt: { es: "Completa (НСВ proceso): «Я ___ книгу, когда он пришёл» (читать).", en: "Fill in (НСВ process): 'Я ___ книгу, когда он пришёл' (читать)." }, answer: "читал", trap: { es: "Proceso simultáneo en pasado → НСВ: читал (L9/L11).", en: "Simultaneous process in the past → НСВ: читал (L9/L11)." } },
      { id: "l15-q18", difficulty: "medium", category: "perf", prompt: { es: "Completa (СВ resultado): «Вчера я ___ книгу» (прочитать).", en: "Fill in (СВ result): 'Вчера я ___ книгу' (прочитать)." }, answer: "прочитал", trap: { es: "«вчера» + resultado → СВ: прочитал (L11).", en: "'вчера' + result → СВ: прочитал (L11)." } },
      { id: "l15-q19", difficulty: "medium", category: "future", prompt: { es: "Completa (СВ futuro): «Завтра я ___ книгу» (прочитать).", en: "Fill in (СВ future): 'Завтра я ___ книгу' (прочитать)." }, answer: "прочитаю", trap: { es: "СВ conjugado = futuro simple: прочитаю (la casilla СВ+presente está vacía, L13).", en: "Conjugated СВ = simple future: прочитаю (the СВ+present cell is empty, L13)." } },
      { id: "l15-q20", difficulty: "medium", category: "poss", prompt: { es: "Completa: «У Анны ___ машина» (afirmativo).", en: "Fill in: 'У Анны ___ машина' (affirmative)." }, answer: "есть", trap: { es: "Posesión afirmativa: У + gen + есть + nom (L12).", en: "Affirmative possession: У + gen + есть + nom (L12)." } },
      { id: "l15-q21", difficulty: "medium", category: "like", prompt: { es: "Completa: «Мне ___ эти цветы» (varias, plural).", en: "Fill in: 'Мне ___ эти цветы' (several, plural)." }, answer: "нравятся", trap: { es: "Si gustan varias → plural: нравятся (concuerda con «цветы», no con «Мне», L7).", en: "If several are pleasing → plural: нравятся (agrees with 'цветы', not with 'Мне', L7)." } },
      { id: "l15-q22", difficulty: "medium", category: "age", prompt: { es: "Completa: «Мне 22 ___» (2-4).", en: "Fill in: 'Мне 22 ___' (2-4)." }, answer: "года", trap: { es: "22 acaba en 2 → genitivo singular года: Мне 22 года (no «лет», L13).", en: "22 ends in 2 → genitive singular года: Мне 22 года (not 'лет', L13)." } },
      { id: "l15-q23", difficulty: "medium", category: "connector", prompt: { es: "Completa: «Я знаю, ___ он врач» (completiva).", en: "Fill in: 'Я знаю, ___ он врач' (completive)." }, answer: "что", trap: { es: "Completiva tras «знать/думать» → что (L7).", en: "Completive after 'знать/думать' → что (L7)." } },
      { id: "l15-q24", difficulty: "medium", category: "connector", prompt: { es: "Completa: «Мне нравится, ___ я читаю» (consecutivo).", en: "Fill in: 'Мне нравится, ___ я читаю' (consecutive)." }, answer: "поэтому", trap: { es: "Consecutivo (causa → consecuencia) → поэтому (L7).", en: "Consecutive (cause → consequence) → поэтому (L7)." } },
      { id: "l15-q25", difficulty: "medium", category: "subord", prompt: { es: "Completa: «___ я отдыхаю, я читаю» (temporal).", en: "Fill in: '___ я отдыхаю, я читаю' (temporal)." }, answer: "Когда", trap: { es: "Temporal → Когда; condicional → Если (L14).", en: "Temporal → Когда; conditional → Если (L14)." } },
      { id: "l15-q26", difficulty: "medium", category: "subord", prompt: { es: "Completa: «___ будет тепло, я пойду гулять» (condicional).", en: "Fill in: '___ будет тепло, я пойду гулять' (conditional)." }, answer: "Если", trap: { es: "Condicional → Если; sin subjuntivo, indicativo (L14).", en: "Conditional → Если; no subjunctive, indicative (L14)." } },
      // --- DIFÍCIL (27-35): frases multi-pieza ---
      { id: "l15-q27", difficulty: "hard", category: "acc", prompt: { es: "Traduce: «Leo un libro en la biblioteca.» (nom + acc + prep)", en: "Translate: 'I read a book in the library.' (nom + acc + prep)" }, answer: "Я читаю книгу в библиотеке.", accept: ["Я читаю книгу в библиотеке", "Я читаю книгу в библиотеке."], trap: { es: "nom (Я) + acc (книгу) + prep lugar (в библиотеке).", en: "nom (Я) + acc (книгу) + prep location (в библиотеке)." } },
      { id: "l15-q28", difficulty: "hard", category: "perf", prompt: { es: "Traduce: «Ayer terminé un artículo interesante sobre Moscú.» (СВ + acc + prep tema)", en: "Translate: 'Yesterday I finished an interesting article about Moscow.' (СВ + acc + prep topic)" }, answer: "Вчера я прочитал интересную статью о Москве.", accept: ["Вчера я прочитал интересную статью о Москве", "Вчера я прочитал интересную статью о Москве."], trap: { es: "СВ pasado (прочитал) + acc (статью) + prep tema (о Москве).", en: "СВ past (прочитал) + acc (статью) + prep topic (о Москве)." } },
      { id: "l15-q29", difficulty: "hard", category: "poss", prompt: { es: "Traduce: «No tengo tiempo, pero tengo un hermano que vive en Moscú.»", en: "Translate: 'I have no time, but I have a brother who lives in Moscow.'" }, answer: "У меня нет времени, но у меня есть брат, который живёт в Москве.", accept: ["У меня нет времени, но у меня есть брат, который живёт в Москве", "У меня нет времени, но у меня есть брат, который живёт в Москве."], trap: { es: "«нет» + gen (времени); «есть» + nom (брат); «но» coordinante; prep lugar (в Москве).", en: "'нет' + gen (времени); 'есть' + nom (брат); 'но' coordinator; prep location (в Москве)." } },
      { id: "l15-q30", difficulty: "hard", category: "like", prompt: { es: "Traduce: «Me gusta el ruso porque es interesante, y me gustan estos libros.» (sing + plural)", en: "Translate: 'I like Russian because it is interesting, and I like these books.' (sing + plural)" }, answer: "Мне нравится русский, потому что он интересный, и мне нравятся эти книги.", accept: ["Мне нравится русский, потому что он интересный, и мне нравятся эти книги", "Мне нравится русский, потому что он интересный, и мне нравятся эти книги."], trap: { es: "sing → нравится (русский); plural → нравятся (книги); dat (мне) en ambos.", en: "sing → нравится (русский); plural → нравятся (книги); dative (мне) in both." } },
      { id: "l15-q31", difficulty: "hard", category: "future", prompt: { es: "Traduce: «Cuando descanse, leeré (estaré leyendo) un libro sobre Moscú.» (когда + futuro+futuro НСВ)", en: "Translate: 'When I rest, I'll be reading a book about Moscow.' (когда + future+future НСВ)" }, answer: "Когда я буду отдыхать, я буду читать книгу о Москве.", accept: ["Когда я буду отдыхать, я буду читать книгу о Москве", "Когда я буду отдыхать, я буду читать книгу о Москве."], trap: { es: "когда + concordancia futuro+futuro; НСВ proceso (буду читать) + acc + prep tema (о Москве).", en: "когда + future+future agreement; НСВ process (буду читать) + acc + prep topic (о Москве)." } },
      { id: "l15-q32", difficulty: "hard", category: "connector", prompt: { es: "Traduce: «Me gusta la ciudad, por eso vivo aquí, aunque no tengo coche.» (поэтому + aunque=хотя)", en: "Translate: 'I like the city, so I live here, although I have no car.' (поэтому + aunque=хотя)" }, answer: "Мне нравится город, поэтому я живу здесь, хотя у меня нет машины.", accept: ["Мне нравится город, поэтому я живу здесь, хотя у меня нет машины", "Мне нравится город, поэтому я живу здесь, хотя у меня нет машины."], trap: { es: "gusto (Мне нравится) + consecutivo (поэтому) + prep (здесь) + «нет» + gen (машины).", en: "liking (Мне нравится) + consecutive (поэтому) + prep (здесь) + 'нет' + gen (машины)." } },
      { id: "l15-q33", difficulty: "hard", category: "subord", prompt: { es: "Traduce: «Si mañana hace buen tiempo, trabajaré por la mañana y por la tarde llamaré a mi hermano.»", en: "Translate: 'If tomorrow the weather is good, I'll work in the morning and in the evening I'll call my brother.'" }, answer: "Если завтра будет хорошая погода, я буду работать утром, а вечером я позвоню брату.", accept: ["Если завтра будет хорошая погода, я буду работать утром, а вечером я позвоню брату", "Если завтра будет хорошая погода, я буду работать утром, а вечером я позвоню брату."], trap: { es: "если + futuro; НСВ (буду работать) + СВ (позвоню) + dat (брату) + а (contraste).", en: "если + future; НСВ (буду работать) + СВ (позвоню) + dat (брату) + а (contrast)." } },
      { id: "l15-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Когда я буду отдыхать, я прочитаю эту книгу о Москве.", accept: ["Когда я буду отдыхать, я прочитаю эту книгу о Москве", "Когда я буду отдыхать, я прочитаю эту книгу о Москве.", "Я прочитаю эту книгу о Москве, когда я буду отдыхать"], words: ["Когда", "я", "буду", "отдыхать", "я", "прочитаю", "эту", "книгу", "о", "Москве"], trap: { es: "когда + futuro НСВ (буду отдыхать) + СВ (прочитаю) + acc (эту книгу) + prep tema (о Москве).", en: "когда + НСВ future (буду отдыхать) + СВ (прочитаю) + acc (эту книгу) + prep topic (о Москве)." } },
      { id: "l15-q35", difficulty: "hard", category: "routine", prompt: { es: "Traduce: «Cada mañana me levanto a las 7, tomo café y leo las noticias; me gusta mi rutina, por eso la sigo, y cuando descanse llamaré a mi hermano.»", en: "Translate: 'Every morning I get up at 7, drink coffee and read the news; I like my routine, so I follow it, and when I rest I'll call my brother.'" }, answer: "Каждое утро я встаю в 7 часов, пью кофе и читаю новости; мне нравится моя рутина, поэтому я её соблюдаю, и когда я буду отдыхать, я позвоню брату.", accept: ["Каждое утро я встаю в 7 часов, пью кофе и читаю новости; мне нравится моя рутина, поэтому я её соблюдаю, и когда я буду отдыхать, я позвоню брату", "Каждое утро я встаю в 7 часов, пью кофе и читаю новости; мне нравится моя рутина, поэтому я её соблюдаю, и когда я буду отдыхать, я позвоню брату."], trap: { es: "rutina НСВ (встаю, пью, читаю) + acc; gusto (мне нравится) + поэтому + когда+futuro (буду отдыхать) + СВ (позвоню) + dat (брату).", en: "routine НСВ (встаю, пью, читаю) + acc; liking (мне нравится) + поэтому + когда+future (буду отдыхать) + СВ (позвоню) + dat (брату)." } },
    ],
  },
};
