import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE II · УРОК 14 — «Когда я отдыхаю, я читаю.»
//  PDF: «Дорога в Россию 1», Урок 14.
//  Грамматический материал del урок (del índice del libro):
//    • Oraciones subordinadas temporales con «когда» (cuando):
//        «Когда я отдыхаю, я читаю» = cuando descanso, leo.
//        La subordinada con «когда» y la principal CONCORDAN en tiempo:
//        presente+presente (habitual), pasado+pasado, futuro+futuro.
//        Posición: «Когда..., ...» (coma después) o «..., когда ...».
//    • Presente habitual (НСВ): el presente describe rutinas y costumbres,
//        no solo el momento actual. «Я читаю каждый вечер» = leo cada tarde.
//    • Adverbios de frecuencia: всегда (siempre), обычно (normalmente),
//        часто (a menudo), иногда (a veces), редко (rara vez),
//        никогда не (nunca, con «не» obligatorio).
//    • Expresiones de rutina/recurrencia:
//        – каждый + nominativo (каждый день, каждое утро, каждая неделя);
//        – по + dativo plural distributivo (по утрам, по вечерам, по средам)
//          = «las mañanas / los miércoles» (recurrente).
//    • Otras conjunciones subordinantes A1: «если» (si, condicional),
//        «потому что» (porque, causal) — introducen subordinada con verbo
//        conjugado.
//  Continúa el hilo: presente НСВ (Урок 3-5, 8), pasado (Урок 9), aspecto
//  (Урок 11), futuro (Урок 13); aquí se consolidan en oraciones COMPLEJAS
//  y en la descripción de rutinas. Los verbos de movimiento (идти/ехать/
//  ходить/ездить) y el transporte (на автобусе) ya se vieron en Урок 9-10.
// ============================================================

export const L14_MODULE: DorogaModule = {
  id: "l14",
  book: 1,
  lesson: 14,
  fase: "II",
  urokTitleRu: "Когда я отдыхаю, я читаю.",
  urokTitleEs: "Cuando descanso, leo.",
  skill: {
    es: "Construir subordinadas temporales con «когда» concordando los tiempos (pres.+pres., pas.+pas., fut.+fut.).\nDescribir rutinas con el presente habitual НСВ + adverbios (обычно, всегда, никогда).\nUsar expresiones de recurrencia: каждый день, по вечерам, по средам.\nUsar las conjunciones «если» (si) y «потому что» (porque).",
    en: "Build temporal subordinate clauses with «когда» matching tenses (pres.+pres., past+past, fut.+fut.).\nDescribe routines with the habitual НСВ present + adverbs (обычно, всегда, никогда).\nUse recurrence expressions: каждый день, по вечерам, по средам.\nUse the conjunctions «если» (if) and «потому что» (because).",
  },
  requires: ["l8", "l9", "l11", "l13"], // presente НСВ+acusativo (L8), pasado (L9), aspecto НСВ (L11), futuro (L13)

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 1.1 Subordinada temporal con «когда»: estructura y concordancia ----
    {
      id: "l14-kogda",
      ruleStructured: {
        lead: { es: "«когда» introduce una subordinada temporal: «Когда я отдыхаю, я читаю» (cuando descanso, leo). Los tiempos de la subordinada y la principal CONCORDAN: presente+presente (habitual), pasado+pasado, futuro+futuro.", en: "'когда' introduces a temporal subordinate: 'Когда я отдыхаю, я читаю' (when I rest, I read). The tenses of the subordinate and the main clause AGREE: present+present (habitual), past+past, future+future." },
        points: [
          { tag: { es: "estructura", en: "structure" }, text: { es: "«Когда + [subordinada], [principal]» o «[principal], когда + [subordinada]». La coma separa las dos cláusulas.", en: "'Когда + [subordinate], [main]' or '[main], когда + [subordinate]'. The comma separates the two clauses." } },
          { tag: { es: "habitual", en: "habitual" }, text: { es: "Presente + presente: «Когда я отдыхаю, я читаю» (rutina: cuando descanso, suelo leer)", en: "Present + present: 'Когда я отдыхаю, я читаю' (routine: when I rest, I usually read)" } },
          { tag: { es: "pasado", en: "past" }, text: { es: "Pasado + pasado: «Когда я отдыхал, я читал» (cuando descansaba, leía — ambos en pasado)", en: "Past + past: 'Когда я отдыхал, я читал' (when I was resting, I was reading — both in past)" } },
          { tag: { es: "futuro", en: "future" }, text: { es: "Futuro + futuro: «Когда я буду отдыхать, я буду читать» (cuando descanse, leeré — ambos en futuro)", en: "Future + future: 'Когда я буду отдыхать, я буду читать' (when I rest, I'll read — both in future)" } },
          { tag: { es: "posición", en: "position" }, text: { es: "«Когда» puede ir al inicio o tras la principal: «Когда я отдыхаю, я читаю» / «Я читаю, когда я отдыхаю».", en: "'Когда' can go at the start or after the main clause: 'Когда я отдыхаю, я читаю' / 'Я читаю, когда я отдыхаю'." } },
          { tag: { es: "= español", en: "= Spanish" }, text: { es: "Equivalente al español «cuando»: misma concordancia temporal. La única diferencia es que el ruso NO usa subjuntivo tras «когда».", en: "Equivalent to Spanish 'cuando': same tense agreement. The only difference is that Russian does NOT use subjunctive after 'когда'." } },
        ],
      },
      title: {
        es: "Subordinada temporal con «когда»: «Cuando descanso, leo»",
        en: "Temporal subordinate with 'когда': 'When I rest, I read'",
      },
      rule: {
        es: "La conjunción «когда» (cuando) introduce una oración subordinada temporal que sitúa la acción principal en el tiempo. La regla clave del Урок 14 es la CONCORDANCIA de tiempos: la subordinada con «когда» y la cláusula principal llevan el mismo tiempo verbal. Para una rutina o costumbre, ambas van en presente НСВ: «Когда я отдыхаю, я читаю» (cuando descanso, leo — algo que ocurre habitualmente). Para un relato del pasado, ambas van en pasado: «Когда я отдыхал, я читал» (cuando descansaba, leía). Para un plan futuro, ambas van en futuro: «Когда я буду отдыхать, я буду читать» (cuando descanse, leeré). La posición de la subordinada es libre: puede preceder a la principal —«Когда я отдыхаю, я читаю», con coma— o seguirla —«Я читаю, когда я отдыхаю», también con coma—. En ambos casos una coma separa las dos cláusulas. Una diferencia importante con el español: el ruso NO usa el modo subjuntivo después de «когда»; allí donde el español dice «cuando descanse» (subjuntivo futuro), el ruso usa el futuro indicativo «когда я буду отдыхать». La subordinada con «когда» responde a la pregunta «когда?» (¿cuándo?) y describe el marco temporal en que ocurre la acción principal. La trampa habitual del hispanohablante es mezclar tiempos («Когда я отдыхаю, я читал»), calco del español coloquial; el ruso exige paridad: presente con presente, pasado con pasado, futuro con futuro.",
        en: "The conjunction 'когда' (when) introduces a temporal subordinate clause that situates the main action in time. The key rule of Lesson 14 is the AGREEMENT of tenses: the 'когда' subordinate and the main clause take the same tense. For a routine or habit, both go in the НСВ present: 'Когда я отдыхаю, я читаю' (when I rest, I read — something that happens habitually). For a past account, both go in the past: 'Когда я отдыхал, я читал' (when I was resting, I was reading). For a future plan, both go in the future: 'Когда я буду отдыхать, я буду читать' (when I rest, I'll read). The position of the subordinate is free: it can precede the main clause —'Когда я отдыхаю, я читаю', with a comma— or follow it —'Я читаю, когда я отдыхаю', also with a comma—. In both cases a comma separates the two clauses. An important difference with Spanish: Russian does NOT use the subjunctive mood after 'когда'; where Spanish says 'cuando descanse' (future subjunctive), Russian uses the future indicative 'когда я буду отдыхать'. The 'когда' subordinate answers the question 'когда?' (when?) and describes the temporal frame in which the main action occurs. The Spanish speaker's usual trap is to mix tenses ('Когда я отдыхаю, я читал'), a calque of colloquial Spanish; Russian demands parity: present with present, past with past, future with future.",
      },
      why: {
        es: "El ruso hace aquí exactamente lo que tu español hace con «cuando»: emparejar los tiempos de las dos cláusulas. Tú dices «cuando descanso, leo» (presente + presente), «cuando descansaba, leía» (pasado + pasado) y «cuando descanse, leeré» (ambas en futuro). Esa paridad temporal es la regla, y «когда» la copia sin más: «Когда я отдыхаю, я читаю», «Когда я отдыхал, я читал», «Когда я буду отдыхать, я буду читать». Misma lógica, mismo mecanismo de emparejar los dos verbos.\n\nLa única pieza que cambia es el modo. El español, para el futuro, pone subjuntivo tras «cuando» («cuando descanse»); el ruso no tiene ese subjuntivo y por eso dice futuro indicativo puro: «когда я буду отдыхать». Y hay una segunda consecuencia inevitable: la coma. Como el ruso marca la subordinada solo con la conjunción (no con un cambio de modo), la coma es obligatoria también cuando la subordinada va detrás: «Я читаю, когда я отдыхаю».",
        en: "Russian does here exactly what your Spanish does with 'cuando': it matches the tenses of the two clauses. You say 'cuando descanso, leo' (present + present), 'cuando descansaba, leía' (past + past) and 'cuando descanse, leeré' (both in future). That tense parity is the rule, and 'когда' copies it: 'Когда я отдыхаю, я читаю', 'Когда я отдыхал, я читал', 'Когда я буду отдыхать, я буду читать'. Same logic, same device of pairing the two verbs.\n\nThe one piece that changes is the mood. Spanish, for the future, puts the subjunctive after 'cuando' ('cuando descanse'); Russian has no such subjunctive, so it says a plain future indicative: 'когда я буду отдыхать'. And a second inevitable consequence follows: the comma. Since Russian marks the subordinate only with the conjunction (not with a mood change), the comma is obligatory even when the subordinate follows: 'Я читаю, когда я отдыхаю'.",
      },
      table: {
        caption: {
          es: "Concordancia temporal en la subordinada con «когда»",
          en: "Tense agreement in the 'когда' subordinate",
        },
        headers: [
          { es: "contexto", en: "context" },
          { es: "когда + subordinada", en: "когда + subordinate" },
          { es: "principal", en: "main" },
        ],
        rows: [
          { label: { es: "habitual (presente)", en: "habitual (present)" }, cells: ["Когда я отдыхаю", "я читаю"] },
          { label: { es: "pasado", en: "past" }, cells: ["Когда я отдыхал", "я читал"] },
          { label: { es: "futuro", en: "future" }, cells: ["Когда я буду отдыхать", "я буду читать"] },
          { label: { es: "futuro СВ", en: "СВ future" }, cells: ["Когда я закончу работу", "я позвоню тебе"] },
        ],
      },
      examples: [
        { ru: "Когда я отдыхаю, я читаю.", es: "Cuando descanso, leo.", en: "When I rest, I read." },
        { ru: "Когда я был в Москве, я ходил в музей.", es: "Cuando estuve en Moscú, fui al museo.", en: "When I was in Moscow, I went to the museum." },
        { ru: "Когда я буду дома, я позвоню тебе.", es: "Cuando esté en casa, te llamaré.", en: "When I'm home, I'll call you." },
        { ru: "Я читаю, когда я отдыхаю.", es: "Leo cuando descanso.", en: "I read when I rest." },
        { ru: "Когда ты придёшь домой?", es: "¿Cuándo llegarás a casa? (когда interrogativo)", en: "When will you get home? (когда interrogative)" },
        { ru: "Когда я ужинаю, я смотрю телевизор.", es: "Cuando ceno, veo la televisión.", en: "When I have dinner, I watch TV." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el verbo de la principal.", en: "Complete with the verb of the main clause." },
          ru: "Когда я отдыхаю, я ___.",
          options: ["читаю", "читал", "буду читать", "прочитаю"],
          answer: "читаю",
          explanation: { es: "Rutina → presente + presente: Когда я отдыхаю, я читаю.", en: "Routine → present + present: Когда я отдыхаю, я читаю." },
          trap: { es: "Trampa: «читал» (pasado) rompe la concordancia con «отдыхаю» (presente). Rutina → presente.", en: "Trap: 'читал' (past) breaks agreement with 'отдыхаю' (present). Routine → present." },
        },
        {
          prompt: { es: "Completa con el verbo de la principal.", en: "Complete with the verb of the main clause." },
          ru: "Когда я отдыхал, я ___.",
          options: ["читал", "читаю", "буду читать", "прочитаю"],
          answer: "читал",
          explanation: { es: "Pasado + pasado: Когда я отдыхал, я читал.", en: "Past + past: Когда я отдыхал, я читал." },
          trap: { es: "Trampa: «читаю» (presente) no concuerda con «отдыхал» (pasado). Pasado → читал.", en: "Trap: 'читаю' (present) doesn't agree with 'отдыхал' (past). Past → читал." },
        },
        {
          prompt: { es: "Completa con el verbo de la principal.", en: "Complete with the verb of the main clause." },
          ru: "Когда я буду отдыхать, я ___.",
          options: ["буду читать", "читаю", "читал", "прочитал"],
          answer: "буду читать",
          explanation: { es: "Futuro + futuro: Когда я буду отдыхать, я буду читать.", en: "Future + future: Когда я буду отдыхать, я буду читать." },
          trap: { es: "Trampa: el ruso no usa subjuntivo tras «когда»; futuro indicativo en ambas.", en: "Trap: Russian uses no subjunctive after 'когда'; future indicative in both." },
        },
        {
          prompt: { es: "Coloca la coma.", en: "Place the comma." },
          ru: "Когда я отдыхаю ___ я читаю.",
          options: [",", ".", "—", ":"],
          answer: ",",
          explanation: { es: "Coma entre subordinada y principal: Когда я отдыхаю, я читаю.", en: "Comma between subordinate and main: Когда я отдыхаю, я читаю." },
          trap: { es: "Trampa: la coma es obligatoria aunque la subordinada vaya delante.", en: "Trap: the comma is obligatory even when the subordinate precedes." },
        },
        {
          prompt: { es: "«Cuando descanso, leo»: empieza por la conjunción.", en: "'When I rest, I read': start with the conjunction." },
          ru: "___ я отдыхаю, я читаю.",
          options: ["Когда", "Потому что", "Если", "Что"],
          answer: "Когда",
          explanation: { es: "«Когда» delante: Когда я отдыхаю, я читаю.", en: "'Когда' first: Когда я отдыхаю, я читаю." },
          trap: { es: "Trampa: «потому что» y «если» son otras conjunciones; aquí va «когда».", en: "Trap: 'потому что' and 'если' are other conjunctions; here goes 'когда'." },
        },
        {
          prompt: { es: "¿Cómo se dice en ruso «cuando descanse»?", en: "How do you say 'when I rest' in Russian?" },
          ru: "Cuando descanse → Когда я ___ отдыхать.",
          options: ["буду", "бы бы", "отдыхал бы", "—"],
          answer: "буду",
          explanation: { es: "El ruso no usa subjuntivo tras «когда»: futuro indicativo «когда я буду отдыхать».", en: "Russian uses no subjunctive after 'когда': future indicative 'когда я буду отдыхать'." },
          trap: { es: "TRAMPA: «отдыхал бы» (subjuntivo) no existe tras «когда»; se usa el futuro indicativo.", en: "TRAP: 'отдыхал бы' (subjunctive) doesn't exist after 'когда'; the future indicative is used." },
        },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "kogda-clause",
        label: { es: "Concordancia temporal con «когда» en Teoría", en: "Tense agreement with 'когда' in Theory" },
      },
    },

    // ---- 1.2 Presente habitual: НСВ + adverbios de frecuencia ----
    {
      id: "l14-habitual",
      ruleStructured: {
        lead: { es: "El presente НСВ no solo describe el ahora («Я читаю» = ahora leo), sino también RUTINAS y costumbres: «Я читаю каждый вечер» = leo cada tarde. Se combina con adverbios de frecuencia: всегда, обычно, часто, иногда, редко, никогда не.", en: "The НСВ present describes not only the now ('Я читаю' = I'm reading now) but also ROUTINES and habits: 'Я читаю каждый вечер' = I read every evening. It combines with frequency adverbs: всегда, обычно, часто, иногда, редко, никогда не." },
        points: [
          { tag: { es: "всегда", en: "всегда" }, text: { es: "siempre: «Я всегда читаю вечером» (siempre leo por la tarde)", en: "always: 'Я всегда читаю вечером' (I always read in the evening)" } },
          { tag: { es: "обычно", en: "обычно" }, text: { es: "normalmente: «Я обычно работаю дома» (suelo trabajar en casa)", en: "usually: 'Я обычно работаю дома' (I usually work at home)" } },
          { tag: { es: "часто", en: "часто" }, text: { es: "a menudo: «Я часто хожу в кино» (voy a menudo al cine)", en: "often: 'Я часто хожу в кино' (I often go to the cinema)" } },
          { tag: { es: "иногда", en: "иногда" }, text: { es: "a veces: «Я иногда читаю газеты» (a veces leo periódicos)", en: "sometimes: 'Я иногда читаю газеты' (I sometimes read newspapers)" } },
          { tag: { es: "редко", en: "редко" }, text: { es: "rara vez: «Я редко смотрю телевизор» (rara vez veo la tele)", en: "rarely: 'Я редко смотрю телевизор' (I rarely watch TV)" } },
          { tag: { es: "никогда не", en: "никогда не" }, text: { es: "nunca: «Я никогда не курю» (nunca fumo). «не» es OBLIGATORIO tras «никогда».", en: "never: 'Я никогда не курю' (I never smoke). 'не' is OBLIGATORY after 'никогда'." } },
        ],
      },
      title: {
        es: "Presente habitual (НСВ) + adverbios de frecuencia",
        en: "Habitual present (НСВ) + frequency adverbs",
      },
      rule: {
        es: "El presente del aspecto imperfectivo (НСВ) tiene en ruso dos usos que el español cubre con el mismo presente: el presente puntual («Я читаю» = ahora estoy leyendo, leo en este momento) y el presente habitual («Я читаю каждый вечер» = leo cada tarde, costumbre). El Урок 14 consolida este segundo uso, el habitual: el presente НСВ describe acciones que se repiten o que son costumbre, sin necesidad de un tiempo verbal especial. Para matizar la frecuencia se usan adverbios que se colocan normalmente antes del verbo: «всегда» (siempre), «обычно» (normalmente), «часто» (a menudo), «иногда» (a veces), «редко» (rara vez). Ejemplos: «Я всегда читаю вечером» (siempre leo por la tarde), «Обычно я работаю дома» (suelo trabajar en casa), «Я часто хожу в кино» (voy a menudo al cine), «Я иногда читаю газеты» (a veces leo periódicos), «Я редко смотрю телевизор» (rara vez veo la tele). El caso especial es «никогда не» (nunca): el adverbio «никогда» exige la partícula negativa «не» antes del verbo, así que «nunca fumo» se dice «Я никогда не курю» (no «Я никогда курю»). La trampa habitual es olvidar el «не» tras «никогда», calco del inglés «I never smoke» o del español «nunca fumo» (sin negación adicional); el ruso duplica la negación: «никогда не». Otra trampa es usar el СВ en presente para una rutina: el СВ no tiene presente, así que una costumbre solo puede expresarse con НСВ («Я часто читаю», no «Я часто прочитаю»).",
        en: "The present of the imperfective aspect (НСВ) has in Russian two uses that Spanish covers with the same present: the punctual present ('Я читаю' = I'm reading now, I read at this moment) and the habitual present ('Я читаю каждый вечер' = I read every evening, a habit). Lesson 14 consolidates this second use, the habitual: the НСВ present describes actions that repeat or are customs, without needing a special tense. To nuance the frequency, adverbs are used that are normally placed before the verb: 'всегда' (always), 'обычно' (usually), 'часто' (often), 'иногда' (sometimes), 'редко' (rarely). Examples: 'Я всегда читаю вечером' (I always read in the evening), 'Обычно я работаю дома' (I usually work at home), 'Я часто хожу в кино' (I often go to the cinema), 'Я иногда читаю газеты' (I sometimes read newspapers), 'Я редко смотрю телевизор' (I rarely watch TV). The special case is 'никогда не' (never): the adverb 'никогда' requires the negative particle 'не' before the verb, so 'I never smoke' is said 'Я никогда не курю' (not 'Я никогда курю'). The usual trap is to forget the 'не' after 'никогда', a calque of English 'I never smoke' or Spanish 'nunca fumo' (without additional negation); Russian doubles the negation: 'никогда не'. Another trap is to use the СВ in the present for a routine: СВ has no present, so a custom can only be expressed with НСВ ('Я часто читаю', not 'Я часто прочитаю').",
      },
      why: {
        es: "Tu presente del español hace ya los dos trabajos que el ruso pide al presente НСВ: describe el ahora («leo») y describe la costumbre («leo cada tarde»). La diferencia entre uno y otro la dan, en ambas lenguas, los adverbios de frecuencia: «siempre», «normalmente», «a menudo», «a veces», «rara vez». El ruso los traduce casi uno a uno: всегда, обычно, часто, иногда, редко. La arquitectura es la misma: presente + adverbio que gradúa la repetición.\n\nY aquí brilla la pieza inevitable: «nunca». En español coloquial dices «no fumo nunca», con dos negaciones («no» + «nunca»); el ruso hace lo mismo y lo congela como regla fija: «Я никогда не курю», con «никогда» y «не» siempre juntos. Olvidar el «не» rompe el patrón. Por eso solo «никогда» pide la doble negación: «редко» y los demás van solos, igual que en español dices «rara vez fumo» sin negación.",
        en: "Your Spanish present already does the two jobs Russian asks of the НСВ present: it describes the now ('leo') and it describes the habit ('leo cada tarde'). The difference between the two is given, in both languages, by frequency adverbs: 'siempre', 'normalmente', 'a menudo', 'a veces', 'rara vez'. Russian translates them almost one to one: всегда, обычно, часто, иногда, редко. The architecture is the same: present + an adverb that grades the repetition.\n\nAnd here the inevitable piece shines: 'nunca'. In colloquial Spanish you say 'no fumo nunca', with two negations ('no' + 'nunca'); Russian does the same and freezes it as a fixed rule: 'Я никогда не курю', with 'никогда' and 'не' always together. Forgetting the 'не' breaks the pattern. That is why only 'никогда' asks for double negation: 'редко' and the rest go alone, just as in Spanish you say 'rara vez fumo' with no negation.",
      },
      table: {
        caption: {
          es: "Adverbios de frecuencia + presente habitual (НСВ)",
          en: "Frequency adverbs + habitual present (НСВ)",
        },
        headers: [
          { es: "adverbio", en: "adverb" },
          { es: "significado", en: "meaning" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "всегда", en: "всегда" }, cells: ["siempre", "Я всегда читаю"] },
          { label: { es: "обычно", en: "обычно" }, cells: ["normalmente", "Обычно я работаю"] },
          { label: { es: "часто", en: "часто" }, cells: ["a menudo", "Я часто хожу в кино"] },
          { label: { es: "иногда", en: "иногда" }, cells: ["a veces", "Я иногда читаю газеты"] },
          { label: { es: "редко", en: "редко" }, cells: ["rara vez", "Я редко смотрю ТВ"] },
          { label: { es: "никогда не", en: "никогда не" }, cells: ["nunca (+не)", "Я никогда не курю"] },
        ],
      },
      examples: [
        { ru: "Я всегда читаю вечером.", es: "Siempre leo por la tarde.", en: "I always read in the evening." },
        { ru: "Обычно я работаю дома.", es: "Normalmente trabajo en casa.", en: "I usually work at home." },
        { ru: "Я часто хожу в кино.", es: "Voy a menudo al cine.", en: "I often go to the cinema." },
        { ru: "Я иногда читаю газеты.", es: "A veces leo periódicos.", en: "I sometimes read newspapers." },
        { ru: "Я редко смотрю телевизор.", es: "Rara vez veo la televisión.", en: "I rarely watch TV." },
        { ru: "Я никогда не курю.", es: "Nunca fumo.", en: "I never smoke." },
      ],
      microCheck: [
        {
          prompt: { es: "Elige: «Siempre leo por la tarde».", en: "Pick: 'I always read in the evening'." },
          ru: "Я ___ читаю вечером.",
          options: ["всегда", "обычно", "редко", "никогда"],
          answer: "всегда",
          explanation: { es: "siempre → всегда: Я всегда читаю.", en: "always → всегда: Я всегда читаю." },
          trap: { es: "Trampa: «редко» = rara vez; «никогда» = nunca (con «не»).", en: "Trap: 'редко' = rarely; 'никогда' = never (with 'не')." },
        },
        {
          prompt: { es: "Completa: «Nunca fumo».", en: "Complete: 'I never smoke'." },
          ru: "Я ___ ___ курю.",
          options: ["никогда не", "никогда", "редко не", "не всегда"],
          answer: "никогда не",
          explanation: { es: "«никогда» exige «не»: Я никогда не курю.", en: "'никогда' requires 'не': Я никогда не курю." },
          trap: { es: "Trampa: «никогда курю» (sin «не») es incorrecto; el ruso duplica la negación.", en: "Trap: 'никогда курю' (without 'не') is wrong; Russian doubles the negation." },
        },
        {
          prompt: { es: "Elige: «A veces leo periódicos».", en: "Pick: 'I sometimes read newspapers'." },
          ru: "Я ___ читаю газеты.",
          options: ["иногда", "всегда", "никогда", "часто"],
          answer: "иногда",
          explanation: { es: "a veces → иногда: Я иногда читаю газеты.", en: "sometimes → иногда: Я иногда читаю газеты." },
          trap: { es: "Trampa: «часто» = a menudo (más frecuente); «иногда» = a veces.", en: "Trap: 'часто' = often (more frequent); 'иногда' = sometimes." },
        },
        {
          prompt: { es: "Posición del adverbio: «Normalmente trabajo en casa».", en: "Adverb position: 'I usually work at home'." },
          ru: "___ я работаю дома.",
          options: ["Обычно", "Дома обычно", "Работаю обычно", "—"],
          answer: "Обычно",
          explanation: { es: "El adverbio va antes del verbo: Обычно я работаю дома.", en: "The adverb goes before the verb: Обычно я работаю дома." },
          trap: { es: "Trampa: el adverbio de frecuencia precede al verbo, no va al final.", en: "Trap: the frequency adverb precedes the verb, it doesn't go at the end." },
        },
        {
          prompt: { es: "Completa: «Voy a menudo al cine».", en: "Complete: 'I often go to the cinema'." },
          ru: "Я часто ___ в кино.",
          options: ["хожу", "приду", "прочитаю", "сделаю"],
          answer: "хожу",
          explanation: { es: "Rutina → presente НСВ: хожу (el СВ no tiene presente).", en: "Routine → НСВ present: хожу (СВ has no present)." },
          trap: { es: "Trampa: «приду»/«прочитаю» son СВ (sin presente); una costumbre pide НСВ.", en: "Trap: 'приду'/'прочитаю' are СВ (no present); a custom asks for НСВ." },
        },
        {
          prompt: { es: "Completa: «Rara vez veo la tele».", en: "Complete: 'I rarely watch TV'." },
          ru: "Я ___ смотрю телевизор.",
          options: ["редко", "никогда не", "всегда", "часто"],
          answer: "редко",
          explanation: { es: "rara vez → редко (sin «не», a diferencia de «никогда не»): Я редко смотрю.", en: "rarely → редко (without 'не', unlike 'никогда не'): Я редко смотрю." },
          trap: { es: "TRAMPA: «редко» no lleva «не»; solo «никогда» exige la doble negación.", en: "TRAP: 'редко' takes no 'не'; only 'никогда' requires double negation." },
        },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "habitual-present",
        label: { es: "Presente habitual НСВ + frecuencia en Teoría", en: "Habitual НСВ present + frequency in Theory" },
      },
    },

    // ---- 1.3 Expresiones de rutina: каждый + nom. / по + dativo plural ----
    {
      id: "l14-routine-time",
      ruleStructured: {
        lead: { es: "Dos construcciones marcan la recurrencia: «каждый + nominativo» (каждый день, каждое утро, каждая неделя) = cada día/mañana/semana; «по + dativo plural» (по утрам, по вечерам, по средам) = las mañanas / por la tarde / los miércoles (habitual).", en: "Two constructions mark recurrence: 'каждый + nominative' (каждый день, каждое утро, каждая неделя) = every day/morning/week; 'по + dative plural' (по утрам, по вечерам, по средам) = mornings / in the evening / Wednesdays (habitual)." },
        points: [
          { tag: { es: "каждый + nom.", en: "каждый + nom." }, text: { es: "Concuerda en género: каждый день (m), каждое утро (n), каждый вечер (m), каждая неделя (f), каждый год (m)", en: "Agrees in gender: каждый день (m), каждое утро (n), каждый вечер (m), каждая неделя (f), каждый год (m)" } },
          { tag: { es: "по + dat.pl", en: "по + dat.pl" }, text: { es: "Distributivo: по утрам (las mañanas), по вечерам (las tardes), по ночам (las noches), по средам (los miércoles), по понедельникам", en: "Distributive: по утрам (mornings), по вечерам (evenings), по ночам (nights), по средам (Wednesdays), по понедельникам" } },
          { tag: { es: "dat. pl.", en: "dat. pl." }, text: { es: "утро→утрам, вечер→вечерам, среда→средам, понедельник→понедельникам (dativo plural)", en: "утро→утрам, вечер→вечерам, среда→средам, понедельник→понедельникам (dative plural)" } },
          { tag: { es: "= instrumental", en: "= instrumental" }, text: { es: "Contraste: «утром» (una mañana, instrumental) = por la mañana (una vez); «по утрам» (dat.pl) = cada mañana (habitual).", en: "Contrast: 'утром' (one morning, instrumental) = in the morning (once); 'по утрам' (dat.pl) = every morning (habitual)." } },
          { tag: { es: "días", en: "days" }, text: { es: "«по + dat.pl» de días: по понедельникам (los lunes), по вторникам (los martes), по средам (los miércoles), по четвергам, по пятницам, по субботам, по воскресеньям", en: "'по + dat.pl' of days: по понедельникам (Mondays), по вторникам (Tuesdays), по средам (Wednesdays), по четвергам, по пятницам, по субботам, по воскресеньям" } },
          { tag: { es: "uso", en: "usage" }, text: { es: "Ambas van con presente habitual: «Каждый день я работаю», «По вечерам я читаю», «По средам я хожу в кино».", en: "Both go with the habitual present: 'Каждый день я работаю', 'По вечерам я читаю', 'По средам я хожу в кино'." } },
        ],
      },
      title: {
        es: "Expresiones de rutina: «каждый день» / «по вечерам» / «по средам»",
        en: "Routine expressions: 'каждый день' / 'по вечерам' / 'по средам'",
      },
      rule: {
        es: "El ruso marca la recurrencia de una rutina con dos construcciones complementarias. La primera es «каждый + nominativo» (cada...), donde «каждый» concuerda en género y número con el sustantivo: «каждый день» (cada día, m), «каждое утро» (cada mañana, n), «каждый вечер» (cada tarde, m), «каждая неделя» (cada semana, f), «каждый год» (cada año, m). La segunda es «по + dativo plural», una construcción distributiva que equivale a «los/las...» en español: «по утрам» (las mañanas, cada mañana), «по вечерам» (las tardes, cada tarde), «по ночам» (las noches), «по средам» (los miércoles), «по понедельникам» (los lunes), «по воскресеньям» (los domingos). El dativo plural de estos sustantivos se forma así: утро→утрам, вечер→вечерам, ночь→ночам, среда→средам, понедельник→понедельникам, воскресенье→воскресеньям. El contraste clave es con el instrumental de tiempo puntual (Урок 10): «утром» (instrumental, una vez) = por la mañana (un día concreto); «по утрам» (dativo plural, recurrente) = las mañanas (cada mañana, hábito). Así, «Я читал утром» = leí por la mañana (una vez); «Я читаю по утрам» = leo por las mañanas (cada mañana). Ambas construcciones se combinan con el presente habitual НСВ: «Каждый день я работаю» (cada día trabajo), «По вечерам я читаю» (por las tardes leo), «По средам я хожу в кино» (los miércoles voy al cine). La trampa habitual es confundir «по + dat.pl» (recurrente) con «в + acusativo» (un día concreto: «в среду» = el miércoles pasado) o con el instrumental puntual («утром»); la clave es que «по» marca HÁBITO y plural, mientras «в» marca un día específico y singular.",
        en: "Russian marks the recurrence of a routine with two complementary constructions. The first is 'каждый + nominative' (every...), where 'каждый' agrees in gender and number with the noun: 'каждый день' (every day, m), 'каждое утро' (every morning, n), 'каждый вечер' (every evening, m), 'каждая неделя' (every week, f), 'каждый год' (every year, m). The second is 'по + dative plural', a distributive construction equivalent to 'the...' in Spanish: 'по утрам' (the mornings, every morning), 'по вечерам' (the evenings, every evening), 'по ночам' (the nights), 'по средам' (Wednesdays), 'по понедельникам' (Mondays), 'по воскресеньям' (Sundays). The dative plural of these nouns is formed thus: утро→утрам, вечер→вечерам, ночь→ночам, среда→средам, понедельник→понедельникам, воскресенье→воскресеньям. The key contrast is with the instrumental of punctual time (Lesson 10): 'утром' (instrumental, once) = in the morning (a specific day); 'по утрам' (dative plural, recurrent) = mornings (every morning, a habit). Thus, 'Я читал утром' = I read in the morning (once); 'Я читаю по утрам' = I read in the mornings (every morning). Both constructions combine with the habitual НСВ present: 'Каждый день я работаю' (every day I work), 'По вечерам я читаю' (in the evenings I read), 'По средам я хожу в кино' (on Wednesdays I go to the cinema). The usual trap is to confuse 'по + dat.pl' (recurrent) with 'в + accusative' (a specific day: 'в среду' = last Wednesday) or with the punctual instrumental ('утром'); the key is that 'по' marks HABIT and plural, while 'в' marks a specific day and singular.",
      },
      why: {
        es: "El español marca la rutina con el artículo plural: «los miércoles voy al cine» (hábito) frente a «el miércoles fui al cine» (un día concreto). Ese «los/las» es tu cerebro diciendo: esto se repite cada semana. El ruso dice lo mismo, pero en vez de pluralizar el artículo pluraliza el sustantivo con un caso: «по средам» es «среда» (miércoles) en dativo plural. Misma idea de recurrencia, otra herramienta: en español el artículo, en ruso la desinencia del dativo plural tras «по». Y «каждый день» es tu «cada día», palabra por palabra, con «каждый» concordando en género como lo haría en español.\n\nPor eso el contraste inevitable es con «утром» (instrumental, una vez). En español opones «las mañanas leo» (hábito) a «leí por la mañana» (una vez): el plural marcaba hábito, el singular marcaba único. El ruso reparte el mismo contraste entre dos casos: «по утрам» (dativo plural, hábito) frente a «утром» (instrumental, una vez). El plural del dativo es el «los/las» del español disfrazado de caso.",
        en: "Spanish marks routine with the plural article: 'los miércoles voy al cine' (habit) versus 'el miércoles fui al cine' (one specific day). That 'los/las' is your brain saying: this repeats every week. Russian says the same thing, but instead of pluralizing the article it pluralizes the noun with a case: 'по средам' is 'среда' (Wednesday) in the dative plural. Same idea of recurrence, a different tool: in Spanish the article, in Russian the ending of the dative plural after 'по'. And 'каждый день' is your 'cada día', word for word, with 'каждый' agreeing in gender as it would in Spanish.\n\nThat is why the inevitable contrast is with 'утром' (instrumental, once). In Spanish you oppose 'las mañanas leo' (habit) to 'leí por la mañana' (once): the plural marked habit, the singular marked single. Russian distributes the same contrast between two cases: 'по утрам' (dative plural, habit) versus 'утром' (instrumental, once). The plural of the dative is the Spanish 'los/las' disguised as a case.",
      },
      table: {
        caption: {
          es: "Expresiones de recurrencia: каждый + nom. / по + dativo plural",
          en: "Recurrence expressions: каждый + nom. / по + dative plural",
        },
        headers: [
          { es: "construcción", en: "construction" },
          { es: "forma", en: "form" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "каждый + nom.", en: "каждый + nom." }, cells: ["каждый день (m)", "Каждый день я работаю"] },
          { label: { es: "каждый + nom.", en: "каждый + nom." }, cells: ["каждое утро (n)", "Каждое утро я пью чай"] },
          { label: { es: "по + dat.pl", en: "по + dat.pl" }, cells: ["по утрам", "По утрам я работаю"] },
          { label: { es: "по + dat.pl", en: "по + dat.pl" }, cells: ["по вечерам", "По вечерам я читаю"] },
          { label: { es: "по + dat.pl", en: "по + dat.pl" }, cells: ["по средам", "По средам я хожу в кино"] },
          { label: { es: "instrumental (1 vez)", en: "instrumental (once)" }, cells: ["утром", "Я читал утром (una vez)"] },
        ],
      },
      examples: [
        { ru: "Каждый день я работаю.", es: "Cada día trabajo.", en: "Every day I work." },
        { ru: "Каждое утро я пью чай.", es: "Cada mañana tomo té.", en: "Every morning I drink tea." },
        { ru: "По вечерам я читаю книги.", es: "Por las tardes leo libros.", en: "In the evenings I read books." },
        { ru: "По средам я хожу в кино.", es: "Los miércoles voy al cine.", en: "On Wednesdays I go to the cinema." },
        { ru: "Я читал утром. (una vez)", es: "Leí por la mañana. (una vez)", en: "I read in the morning. (once)" },
        { ru: "Я читаю по утрам. (habitual)", es: "Leo por las mañanas. (cada mañana)", en: "I read in the mornings. (every morning)" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «cada».", en: "Complete with 'each'." },
          ru: "___ утро я пью чай.",
          options: ["Каждое", "Каждый", "Каждая", "По"],
          answer: "Каждое",
          explanation: { es: "утро (n) → каждое: Каждое утро.", en: "утро (n) → каждое: Каждое утро." },
          trap: { es: "Trampa: «Каждый» es m; «Каждая» es f. утро es n → каждое.", en: "Trap: 'Каждый' is m; 'Каждая' is f. утро is n → каждое." },
        },
        {
          prompt: { es: "Elige: «Por las tardes leo».", en: "Pick: 'In the evenings I read'." },
          ru: "___ вечерам я читаю.",
          options: ["По", "В", "Каждый", "На"],
          answer: "По",
          explanation: { es: "по + dat.pl (habitual): По вечерам я читаю.", en: "по + dat.pl (habitual): По вечерам я читаю." },
          trap: { es: "Trampa: «В вечерам» no existe; «в среду» (acus.) es un miércoles concreto.", en: "Trap: 'В вечерам' doesn't exist; 'в среду' (acc.) is a specific Wednesday." },
        },
        {
          prompt: { es: "Completa con «miércoles».", en: "Complete with 'Wednesdays'." },
          ru: "По ___ я хожу в кино.",
          options: ["средам", "среду", "среды", "средой"],
          answer: "средам",
          explanation: { es: "среда → dat.pl средам: По средам.", en: "среда → dat.pl средам: По средам." },
          trap: { es: "Trampa: «среду» es acusativo (в среду = el miércoles concreto); «средам» es dat.pl (по средам = los miércoles).", en: "Trap: 'среду' is accusative (в среду = the specific Wednesday); 'средам' is dat.pl (по средам = Wednesdays)." },
        },
        {
          prompt: { es: "Completa con la preposición.", en: "Complete with the preposition." },
          ru: "Я читаю ___ утрам.",
          options: ["по", "в", "утром", "каждый"],
          answer: "по",
          explanation: { es: "Hábito → по + dat.pl: по утрам (no «утром» que es una vez).", en: "Habit → по + dat.pl: по утрам (not 'утром' which is once)." },
          trap: { es: "Trampa: «утром» (instrumental) = una vez; «по утрам» (dat.pl) = cada mañana.", en: "Trap: 'утром' (instrumental) = once; 'по утрам' (dat.pl) = every morning." },
        },
        {
          prompt: { es: "Completa con «cada».", en: "Complete with 'each'." },
          ru: "___ день я работаю.",
          options: ["Каждый", "Каждое", "Каждая", "По"],
          answer: "Каждый",
          explanation: { es: "день (m) → каждый: Каждый день.", en: "день (m) → каждый: Каждый день." },
          trap: { es: "Trampa: «Каждое» es n; «Каждая» es f. день es m → каждый.", en: "Trap: 'Каждое' is n; 'Каждая' is f. день is m → каждый." },
        },
        {
          prompt: { es: "Completa: «Leí por la mañana».", en: "Complete: 'I read in the morning'." },
          ru: "Я читал ___.",
          options: ["утром", "по утрам", "каждое утро", "по вечерам"],
          answer: "утром",
          explanation: { es: "«Leí» (una vez) → instrumental: утром; «по утрам» indicaría repetición habitual.", en: "'I read' (once) → instrumental: утром; 'по утрам' would mark habitual repetition." },
          trap: { es: "TRAMPA: «по утрам» + «читал» es correcto en ruso, pero significa «solía leer por las mañanas» (hábito repetido); para una sola vez («leí») → утром.", en: "TRAP: 'по утрам' + 'читал' is correct Russian, but it means 'I used to read in the mornings' (repeated habit); for a single time ('I read') → утром." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "dative",
        anchor: "distributive-po",
        label: { es: "«по + dativo plural» (по утрам, по средам) en Teoría", en: "'по + dative plural' (по утрам, по средам) in Theory" },
      },
    },

    // ---- 1.4 Otras conjunciones subordinantes A1: если / потому что ----
    {
      id: "l14-connectives",
      ruleStructured: {
        lead: { es: "Además de «когда», el A1 usa dos conjunciones subordinantes: «если» (si, condicional) y «потому что» (porque, causal). Ambas introducen una subordinada con verbo conjugado y se separan con coma.", en: "Besides 'когда', A1 uses two subordinating conjunctions: 'если' (if, conditional) and 'потому что' (because, causal). Both introduce a subordinate with a conjugated verb and are separated by a comma." },
        points: [
          { tag: { es: "если", en: "если" }, text: { es: "si (condicional): «Если я буду дома, я позвоню тебе» (si estoy en casa, te llamaré). Como «когда», no usa subjuntivo.", en: "if (conditional): 'Если я буду дома, я позвоню тебе' (if I'm home, I'll call you). Like 'когда', it uses no subjunctive." } },
          { tag: { es: "потому что", en: "потому что" }, text: { es: "porque (causal): «Я читаю, потому что я люблю книги» (leo porque me gustan los libros). Va siempre tras la principal.", en: "because (causal): 'Я читаю, потому что я люблю книги' (I read because I like books). It always follows the main clause." } },
          { tag: { es: "coma", en: "comma" }, text: { es: "«если» puede ir delante o detrás; «потому что» va detrás de la principal. Siempre coma entre ambas cláusulas.", en: "'если' can go before or after; 'потому что' goes after the main clause. Always a comma between the two clauses." } },
          { tag: { es: "= cuando", en: "= when" }, text: { es: "Estas tres (когда, если, потому что) son las conjunciones subordinantes básicas del A1; preparan «что» (que) y «чтобы» (para que) de A2.", en: "These three (когда, если, потому что) are the basic subordinating conjunctions of A1; they prepare 'что' (that) and 'чтобы' (so that) of A2." } },
          { tag: { es: "sin subj.", en: "no subj." }, text: { es: "Ninguna conjunción rusa rige subjuntivo: «если я буду дома» (futuro indicativo), no «если я был бы».", en: "No Russian conjunction governs the subjunctive: 'если я буду дома' (future indicative), not 'если я был бы'." } },
          { tag: { es: "pregunta", en: "question" }, text: { es: "«Почему?» (¿por qué?) → respuesta con «потому что»: «Почему ты читаешь? — Потому что я люблю книги.»", en: "'Почему?' (why?) → answer with 'потому что': 'Почему ты читаешь? — Потому что я люблю книги.'" } },
        ],
      },
      title: {
        es: "Otras conjunciones subordinantes: «если» (si) / «потому что» (porque)",
        en: "Other subordinating conjunctions: 'если' (if) / 'потому что' (because)",
      },
      rule: {
        es: "Además de «когда», el A1 introduce dos conjunciones subordinantes más: «если» (si) para la condición y «потому что» (porque) para la causa. «Если» funciona como «когда»: introduce una subordinada con verbo conjugado y NO rige subjuntivo. Para una condición futura, la subordinada va en futuro indicativo: «Если я буду дома, я позвоню тебе» (si estoy en casa, te llamaré — con «буду дома» futuro, no subjuntivo «был бы»). La posición de «если» es libre: «Если я буду дома, я позвоню» o «Я позвоню, если я буду дома». «Потому что» (porque) introduce una subordinada causal que explica la principal: «Я читаю, потому что я люблю книги» (leo porque me gustan los libros). A diferencia de «если» y «когда», «потому что» va normalmente DETRÁS de la principal: no se suele empezar una frase con «потому что». Responde a la pregunta «почему?» (¿por qué?): «— Почему ты читаешь? — Потому что я люблю книги» (— ¿por qué lees? — porque me gustan los libros). En los tres casos (когда, если, потому что) una coma separa la subordinada de la principal. La trampa habitual del hispanohablante es usar el subjuntivo tras «если» y «когда», calco del español «si estuviera» o «cuando llegue»; el ruso usa siempre el indicativo: «если я буду дома» (futuro), «когда я приду» (futuro СВ «приду»). Otra trampa es olvidar la coma: «Я читаю потому что я люблю книги» (sin coma) es incorrecto en ruso escrito; la coma es obligatoria antes de «потому что», «если» y «когда».",
        en: "Besides 'когда', A1 introduces two more subordinating conjunctions: 'если' (if) for condition and 'потому что' (because) for cause. 'Если' works like 'когда': it introduces a subordinate with a conjugated verb and does NOT govern the subjunctive. For a future condition, the subordinate goes in the future indicative: 'Если я буду дома, я позвоню тебе' (if I'm home, I'll call you — with 'буду дома' future, not subjunctive 'был бы'). The position of 'если' is free: 'Если я буду дома, я позвоню' or 'Я позвоню, если я буду дома'. 'Потому что' (because) introduces a causal subordinate that explains the main clause: 'Я читаю, потому что я люблю книги' (I read because I like books). Unlike 'если' and 'когда', 'потому что' normally goes AFTER the main clause: one does not usually start a sentence with 'потому что'. It answers the question 'почему?' (why?): '— Почему ты читаешь? — Потому что я люблю книги' (— why do you read? — because I like books). In all three cases (когда, если, потому что) a comma separates the subordinate from the main clause. The Spanish speaker's usual trap is to use the subjunctive after 'если' and 'когда', a calque of Spanish 'si estuviera' or 'cuando llegue'; Russian always uses the indicative: 'если я буду дома' (future), 'когда я приду' (СВ future 'приду'). Another trap is to forget the comma: 'Я читаю потому что я люблю книги' (without comma) is wrong in written Russian; the comma is obligatory before 'потому что', 'если' and 'когда'.",
      },
      why: {
        es: "El español y el ruso coinciden en la base: «si» introduce una condición y «porque» introduce una causa, y ambos van con verbo conjugado. Tú dices «si estoy en casa, te llamo» (condición real, indicativo) y «leo porque me gustan los libros» (causa tras la principal). El ruso calca eso: «если я буду дома, я позвоню» y «Я читаю, потому что я люблю книги». Misma arquitectura mental en las dos lenguas.\n\nLa diferencia inevitable está en el subjuntivo. El español lo usa tras «si» hipotético («si tuviera tiempo, leería») y tras «cuando» futuro («cuando llegue»); el ruso no tiene ese subjuntivo y por eso la condición futura real se construye con futuro indicativo: «если я буду дома». Y como en ruso la subordinada no se marca con un cambio de modo, la coma se vuelve obligatoria antes de «если» y «потому что», incluso cuando van detrás: «Я читаю, потому что люблю книги».",
        en: "Spanish and Russian agree on the base: 'si' introduces a condition and 'porque' introduces a cause, and both go with a conjugated verb. You say 'si estoy en casa, te llamo' (real condition, indicative) and 'leo porque me gustan los libros' (cause after the main clause). Russian calques that: 'если я буду дома, я позвоню' and 'Я читаю, потому что я люблю книги'. Same mental architecture in both languages.\n\nThe inevitable difference lies in the subjunctive. Spanish uses it after hypothetical 'si' ('si tuviera tiempo, leería') and after future 'cuando' ('cuando llegue'); Russian has no such subjunctive, so the real future condition is built with the future indicative: 'если я буду дома'. And since in Russian the subordinate is not marked by a mood change, the comma becomes obligatory before 'если' and 'потому что', even when they follow: 'Я читаю, потому что люблю книги'.",
      },
      table: {
        caption: {
          es: "Conjunciones subordinantes A1: когда / если / потому что",
          en: "A1 subordinating conjunctions: когда / если / потому что",
        },
        headers: [
          { es: "conjunción", en: "conjunction" },
          { es: "significado", en: "meaning" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "когда", en: "когда" }, cells: ["cuando", "Когда я отдыхаю, я читаю"] },
          { label: { es: "если", en: "если" }, cells: ["si", "Если я буду дома, я позвоню"] },
          { label: { es: "потому что", en: "потому что" }, cells: ["porque", "Я читаю, потому что люблю книги"] },
          { label: { es: "почему?", en: "почему?" }, cells: ["¿por qué? (pregunta)", "Почему ты читаешь?"] },
        ],
      },
      examples: [
        { ru: "Если я буду дома, я позвоню тебе.", es: "Si estoy en casa, te llamaré.", en: "If I'm home, I'll call you." },
        { ru: "Я читаю, потому что я люблю книги.", es: "Leo porque me gustan los libros.", en: "I read because I like books." },
        { ru: "Почему ты учишь русский? — Потому что я люблю Россию.", es: "¿Por qué estudias ruso? — Porque me gusta Rusia.", en: "Why do you study Russian? — Because I like Russia." },
        { ru: "Я не пойду в кино, потому что я устал.", es: "No iré al cine porque estoy cansado.", en: "I won't go to the cinema because I'm tired." },
        { ru: "Если у меня будет время, я напишу письмо.", es: "Si tengo tiempo, escribiré una carta.", en: "If I have time, I'll write a letter." },
        { ru: "Когда и если я буду дома, я позвоню.", es: "Cuando y si estoy en casa, llamaré.", en: "When and if I'm home, I'll call." },
      ],
      microCheck: [
        {
          prompt: { es: "Elige: «Si estoy en casa, te llamaré».", en: "Pick: 'If I'm home, I'll call you'." },
          ru: "___ я буду дома, я позвоню тебе.",
          options: ["Если", "Когда", "Потому что", "Что"],
          answer: "Если",
          explanation: { es: "condición → если: Если я буду дома, я позвоню.", en: "condition → если: Если я буду дома, я позвоню." },
          trap: { es: "Trampa: «Когда» = cuando (temporal); «Если» = si (condicional).", en: "Trap: 'Когда' = when (temporal); 'Если' = if (conditional)." },
        },
        {
          prompt: { es: "Elige: «Leo porque me gustan los libros».", en: "Pick: 'I read because I like books'." },
          ru: "Я читаю, ___ я люблю книги.",
          options: ["потому что", "если", "когда", "почему"],
          answer: "потому что",
          explanation: { es: "causa → потому что: Я читаю, потому что люблю книги.", en: "cause → потому что: Я читаю, потому что люблю книги." },
          trap: { es: "Trampa: «почему» es la pregunta (¿por qué?); la respuesta es «потому что».", en: "Trap: 'почему' is the question (why?); the answer is 'потому что'." },
        },
        {
          prompt: { es: "Subjuntivo o indicativo: «Si tengo tiempo».", en: "Subjunctive or indicative: 'If I have time'." },
          ru: "___ у меня будет время",
          options: ["Если", "Если бы", "—", "Если бы был"],
          answer: "Если",
          explanation: { es: "«если» + futuro indicativo: Если у меня будет время (no subjuntivo «бы»).", en: "'если' + future indicative: Если у меня будет время (no subjunctive 'бы')." },
          trap: { es: "Trampa: el ruso no usa «бы» (subjuntivo) tras «если» en condición real; futuro indicativo.", en: "Trap: Russian uses no 'бы' (subjunctive) after 'если' in a real condition; future indicative." },
        },
        {
          prompt: { es: "Coloca la coma: «Leo porque me gustan los libros».", en: "Place the comma: 'I read because I like books'." },
          ru: "Я читаю ___ потому что я люблю книги.",
          options: [",", ".", "—", ":"],
          answer: ",",
          explanation: { es: "Coma antes de «потому что»: Я читаю, потому что я люблю книги.", en: "Comma before 'потому что': Я читаю, потому что я люблю книги." },
          trap: { es: "Trampa: la coma es obligatoria en ruso escrito antes de «потому что».", en: "Trap: the comma is obligatory in written Russian before 'потому что'." },
        },
        {
          prompt: { es: "Pregunta + respuesta: «¿Por qué lees?» → «___ me gustan los libros».", en: "Question + answer: 'Why do you read?' → '___ I like books'." },
          ru: "Почему ты читаешь? — ___ я люблю книги.",
          options: ["Потому что", "Если", "Когда", "Почему"],
          answer: "Потому что",
          explanation: { es: "«почему?» → «потому что»: Porque me gustan los libros.", en: "'почему?' → 'потому что': Because I like books." },
          trap: { es: "Trampa: no se responde «почему» (es la pregunta); se responde «потому что».", en: "Trap: one doesn't answer 'почему' (it's the question); one answers 'потому что'." },
        },
        {
          prompt: { es: "Completa: «No iré al cine porque estoy cansado».", en: "Complete: 'I won't go to the cinema because I'm tired'." },
          ru: "Я не пойду в кино, ___ я устал.",
          options: ["потому что", "если", "когда", "почему"],
          answer: "потому что",
          explanation: { es: "causa → потому что (con coma antes): Я не пойду, потому что я устал.", en: "cause → потому что (with comma before): Я не пойду, потому что я устал." },
          trap: { es: "TRAMPA: «Я не пойду потому что я устал» (sin coma) es incorrecto en ruso escrito.", en: "TRAP: 'Я не пойду потому что я устал' (without comma) is wrong in written Russian." },
        },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "connectives",
        label: { es: "Conjunciones «если/потому что» + indicativo en Teoría", en: "Conjunctions 'если/потому что' + indicative in Theory" },
      },
    },

    // ---- 1.5 Rutina narrada: día típico combinando todo ----
    {
      id: "l14-typical-day",
      ruleStructured: {
        lead: { es: "Un día típico combina las piezas del урок: «Когда я отдыхаю, я обычно читаю книги по вечерам, потому что я люблю читать». Subordinada con «когда» + presente habitual + adverbio de frecuencia + expresión recurrente + causa con «потому что».", en: "A typical day combines the pieces of the lesson: 'Когда я отдыхаю, я обычно читаю книги по вечерам, потому что я люблю читать'. Subordinate with 'когда' + habitual present + frequency adverb + recurrence expression + cause with 'потому что'." },
        points: [
          { tag: { es: "estructura", en: "structure" }, text: { es: "«[когда + sub.] + [sujeto + freq + presente] + [expr. recurrente] + [потому что + causa]»", en: "'[когда + sub.] + [subject + freq + present] + [recurrence expr.] + [потому что + cause]'" } },
          { tag: { es: "mañana", en: "morning" }, text: { es: "«Утром я работаю» / «Каждое утро я пью чай» / «По утрам я читаю газеты»", en: "'Утром я работаю' / 'Каждое утро я пью чай' / 'По утрам я читаю газеты'" } },
          { tag: { es: "tarde", en: "evening" }, text: { es: "«Вечером я отдыхаю» / «По вечерам я читаю» / «Когда я отдыхаю вечером, я смотрю телевизор»", en: "'Вечером я отдыхаю' / 'По вечерам я читаю' / 'Когда я отдыхаю вечером, я смотрю телевизор'" } },
          { tag: { es: "causa", en: "cause" }, text: { es: "«...потому что я устал» / «...потому что я люблю книги» / «...потому что мне нравится музыка»", en: "'...потому что я устал' / '...потому что я люблю книги' / '...потому что мне нравится музыка'" } },
          { tag: { es: "condición", en: "condition" }, text: { es: "«Если у меня есть время, я...» / «Если я не работаю, я отдыхаю»", en: "'Если у меня есть время, я...' / 'Если я не работаю, я отдыхаю'" } },
          { tag: { es: "pregunta", en: "question" }, text: { es: "«Что ты делаешь, когда ты отдыхаешь?» (¿qué haces cuando descansas?)", en: "'Что ты делаешь, когда ты отдыхаешь?' (what do you do when you rest?)" } },
        ],
      },
      title: {
        es: "Rutina narrada: un día típico (когда + habitual + rutina + causa)",
        en: "Narrated routine: a typical day (когда + habitual + routine + cause)",
      },
      rule: {
        es: "El Урок 14 culmina en la descripción de un día típico, que combina todas las piezas vistas: la subordinada temporal con «когда», el presente habitual con adverbios de frecuencia, las expresiones de recurrencia (каждый día / по вечерам) y, opcionalmente, una causa con «потому что» o una condición con «если». Una mañana típica: «Утром я работаю» (por la mañana trabajo) o «Каждое утро я пью чай» (cada mañana tomo té) o «По утрам я читаю газеты» (por las mañanas leo periódicos). Una tarde típica: «Вечером я отдыхаю» (por la tarde descanso), «По вечерам я читаю книги» (por las tardes leo libros), «Когда я отдыхаю вечером, я смотрю телевизор» (cuando descanso por la tarde, veo la tele). Y con causa: «По вечерам я читаю, потому что я люблю книги» (por las tardes leo, porque me gustan los libros). La pregunta-marco del урок es «Что ты делаешь, когда ты отдыхаешь?» (¿qué haces cuando descansas?), que pide una respuesta en presente habitual con subordinada «когда»: «Когда я отдыхаю, я обычно читаю книги или смотрю телевизор» (cuando descanso, suelo leer libros o ver la tele). La narración de un día completo encadena las partes con «а» (y/en cambio) o «потом» (luego): «Утром я работаю, а потом я обедаю, а вечером я отдыхаю» (por la mañana trabajo, luego almuerzo, y por la tarde descanso). La trampa habitual es mezclar tiempos: como se describe una rutina, TODO va en presente habitual НСВ (работаю, обедаю, отдыхаю, читаю); usar el pasado («утром я работал») describiría un día concreto, no una rutina; usar el futuro («утром я буду работать») describiría un plan, no una costumbre.",
        en: "Lesson 14 culminates in the description of a typical day, which combines all the pieces seen: the temporal subordinate with 'когда', the habitual present with frequency adverbs, the recurrence expressions (каждый day / по вечерам) and, optionally, a cause with 'потому что' or a condition with 'если'. A typical morning: 'Утром я работаю' (in the morning I work) or 'Каждое утро я пью чай' (every morning I drink tea) or 'По утрам я читаю газеты' (in the mornings I read newspapers). A typical evening: 'Вечером я отдыхаю' (in the evening I rest), 'По вечерам я читаю книги' (in the evenings I read books), 'Когда я отдыхаю вечером, я смотрю телевизор' (when I rest in the evening, I watch TV). And with cause: 'По вечерам я читаю, потому что я люблю книги' (in the evenings I read, because I like books). The framing question of the lesson is 'Что ты делаешь, когда ты отдыхаешь?' (what do you do when you rest?), which asks for an answer in the habitual present with a 'когда' subordinate: 'Когда я отдыхаю, я обычно читаю книги или смотрю телевизор' (when I rest, I usually read books or watch TV). The narration of a full day chains the parts with 'а' (and/while) or 'потом' (then): 'Утром я работаю, а потом я обедаю, а вечером я отдыхаю' (in the morning I work, then I have lunch, and in the evening I rest). The usual trap is to mix tenses: since a routine is described, EVERYTHING goes in the habitual НСВ present (работаю, обедаю, отдыхаю, читаю); using the past ('утром я работал') would describe a specific day, not a routine; using the future ('утром я буду работать') would describe a plan, not a habit.",
      },
      why: {
        es: "Cuando en español cuentas tu día típico, todo va en presente: «por la mañana trabajo, luego almuerzo, por la tarde leo». No mezclas tiempos, porque el presente es precisamente lo que dice «esto es costumbre, no un día concreto». El ruso hace lo mismo con el presente НСВ: «Утром я работаю, а вечером я отдыхаю». Y como en español usas «suelo leer» para matizar la rutina, el ruso usa los adverbios «обычно», «часто», «по вечерам».\n\nLo inevitable es que el tiempo-base arrastra al resto. En español, si metieras el pasado («por la mañana trabajé») estarías hablando de un día concreto, no de tu rutina; lo mismo en ruso: «утром я работал» sería un día, no la costumbre. Por eso la regla estructural es la coherencia: todo en presente habitual, sin saltar al pasado o al futuro. Y «потому что» y «если» pegan la causa y la condición sin romper el presente.",
        en: "When you tell your typical day in Spanish, everything goes in the present: 'por la mañana trabajo, luego almuerzo, por la tarde leo'. You don't mix tenses, because the present is precisely what says 'this is a habit, not a specific day'. Russian does the same with the НСВ present: 'Утром я работаю, а вечером я отдыхаю'. And just as in Spanish you use 'suelo leer' to nuance the routine, Russian uses the adverbs 'обычно', 'часто', 'по вечерам'.\n\nThe inevitable part is that the base tense drags the rest. In Spanish, if you dropped in the past ('por la mañana trabajé') you'd be talking about a specific day, not your routine; the same in Russian: 'утром я работал' would be one day, not the habit. That is why the structural rule is coherence: everything in the habitual present, without jumping to past or future. And 'потому что' and 'если' attach the cause and the condition without breaking the present.",
      },
      table: {
        caption: {
          es: "Día típico: mañana / tarde + causa (todo en presente habitual)",
          en: "Typical day: morning / evening + cause (all in habitual present)",
        },
        headers: [
          { es: "momento", en: "time" },
          { es: "rutina (presente)", en: "routine (present)" },
          { es: "+ causa", en: "+ cause" },
        ],
        rows: [
          { label: { es: "утро", en: "morning" }, cells: ["По утрам я работаю", "потому что я люблю работу"] },
          { label: { es: "день", en: "midday" }, cells: ["Я обедаю дома", "потому что я голодный"] },
          { label: { es: "вечер", en: "evening" }, cells: ["По вечерам я читаю", "потому что я люблю книги"] },
          { label: { es: "отдых", en: "rest" }, cells: ["Когда я отдыхаю, я смотрю ТВ", "потому что я устал"] },
          { label: { es: "выходные", en: "weekends" }, cells: ["По выходным я гуляю", "потому что мне нравится"] },
        ],
      },
      examples: [
        { ru: "Когда я отдыхаю, я обычно читаю книги.", es: "Cuando descanso, suelo leer libros.", en: "When I rest, I usually read books." },
        { ru: "Утром я работаю, а вечером я отдыхаю.", es: "Por la mañana trabajo, y por la tarde descanso.", en: "In the morning I work, and in the evening I rest." },
        { ru: "По вечерам я читаю, потому что я люблю книги.", es: "Por las tardes leo, porque me gustan los libros.", en: "In the evenings I read, because I like books." },
        { ru: "Если у меня есть время, я пишу письма.", es: "Si tengo tiempo, escribo cartas.", en: "If I have time, I write letters." },
        { ru: "Что ты делаешь, когда ты отдыхаешь?", es: "¿Qué haces cuando descansas?", en: "What do you do when you rest?" },
        { ru: "Каждый день я работаю, а по выходным я гуляю.", es: "Cada día trabajo, y los fines de semana paseo.", en: "Every day I work, and on weekends I walk." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Cuando descanso, suelo leer libros».", en: "Complete: 'When I rest, I usually read books'." },
          ru: "Когда я отдыхаю, я ___ читаю книги.",
          options: ["обычно", "буду", "читал", "прочитал"],
          answer: "обычно",
          explanation: { es: "Rutina → presente + «обычно»: Когда я отдыхаю, я обычно читаю.", en: "Routine → present + 'обычно': Когда я отдыхаю, я обычно читаю." },
          trap: { es: "Trampa: «буду/читал/прочитал» rompen la rutina (futuro/pasado); la rutina pide presente + «обычно».", en: "Trap: 'буду/читал/прочитал' break the routine (future/past); routine asks for present + 'обычно'." },
        },
        {
          prompt: { es: "Completa: «Por la mañana trabajo, por la tarde descanso».", en: "Complete: 'In the morning I work, in the afternoon I rest'." },
          ru: "Утром я ___, а вечером я ___.",
          options: ["работаю ... отдыхаю", "работал ... отдыхал", "буду работать ... буду отдыхать", "прочитаю ... отдохну"],
          answer: "работаю ... отдыхаю",
          explanation: { es: "Rutina → presente en ambas: Утром я работаю, а вечером я отдыхаю.", en: "Routine → present in both: Утром я работаю, а вечером я отдыхаю." },
          trap: { es: "Trampa: «работал/отдыхал» (pasado) describiría un día concreto, no una rutina.", en: "Trap: 'работал/отдыхал' (past) would describe a specific day, not a routine." },
        },
        {
          prompt: { es: "Elige la causa: «Por las tardes leo, porque me gustan los libros».", en: "Pick the cause: 'In the evenings I read, because I like books'." },
          ru: "По вечерам я читаю, ___ я люблю книги.",
          options: ["потому что", "если", "когда", "почему"],
          answer: "потому что",
          explanation: { es: "causa → потому что: По вечерам я читаю, потому что люблю книги.", en: "cause → потому что: По вечерам я читаю, потому что люблю книги." },
          trap: { es: "Trampa: «почему» es pregunta; «потому что» introduce la causa.", en: "Trap: 'почему' is a question; 'потому что' introduces the cause." },
        },
        {
          prompt: { es: "Completa: «Cuando descansaba, leía».", en: "Complete: 'When I rested, I read'." },
          ru: "Когда я ___, я ___. (pasado)",
          options: ["отдыхал ... читал", "отдыхаю ... читаю", "буду отдыхать ... буду читать", "отдыхал ... читаю"],
          answer: "отдыхал ... читал",
          explanation: { es: "Pasado + pasado: Когда я отдыхал, я читал.", en: "Past + past: Когда я отдыхал, я читал." },
          trap: { es: "Trampa: «отдыхал ... читаю» mezcla pasado y presente; la concordancia exige paridad.", en: "Trap: 'отдыхал ... читаю' mixes past and present; agreement demands parity." },
        },
        {
          prompt: { es: "Pregunta-marco: «¿Qué haces cuando descansas?».", en: "Framing question: 'What do you do when you rest?'." },
          ru: "___ ты делаешь, когда ты отдыхаешь?",
          options: ["Что", "Почему", "Когда", "Если"],
          answer: "Что",
          explanation: { es: "«Что?» (¿qué?) + «когда»: Что ты делаешь, когда ты отдыхаешь?", en: "'Что?' (what?) + 'когда': Что ты делаешь, когда ты отдыхаешь?" },
          trap: { es: "Trampa: «Почему» preguntaría la causa; «Когда» el momento. Aquí es «Что» (qué).", en: "Trap: 'Почему' would ask the cause; 'Когда' the moment. Here it's 'Что' (what)." },
        },
        {
          prompt: { es: "Completa con el adverbio de tiempo («por la tarde»).", en: "Complete with the time adverb ('in the afternoon')." },
          ru: "«По вечерам я читаю» vs «Я читал ___»",
          options: ["вечером", "по вечерам", "каждый вечер", "вечера"],
          answer: "вечером",
          explanation: { es: "«Por la tarde» (una vez) → вечером (instrumental); «по вечерам» = «por las tardes» (hábito, con presente).", en: "'In the afternoon' (one time) → вечером (instrumental); 'по вечерам' = 'in the afternoons' (habit, with the present)." },
          trap: { es: "TRAMPA: «по вечерам» significa «por las tardes» (hábito repetido); «Я читал по вечерам» = «leía por las tardes». Para una sola tarde → вечером.", en: "TRAP: 'по вечерам' means 'in the afternoons' (repeated habit); 'Я читал по вечерам' = 'I used to read in the afternoons'. For a single afternoon → вечером." },
        },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "routine-narration",
        label: { es: "Narración de rutina (presente habitual) en Teoría", en: "Routine narration (habitual present) in Theory" },
      },
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    {
      id: "l14-f-kogda",
      title: {
        es: "Cuando descanso, leo. — Когда я отдыхаю, я читаю.",
        en: "When I rest, I read. — Когда я отдыхаю, я читаю.",
      },
      patternRu: "Когда + {subordinada: presente/pasado/futuro}, {principal: MISMO tiempo}.",
      pattern: {
        es: "«когда» introduce una subordinada temporal; los tiempos de subordinada y principal CONCORDAN (presente+presente habitual, pasado+pasado, futuro+futuro). Coma entre ambas. Sin subjuntivo.",
        en: "'когда' introduces a temporal subordinate; the tenses of subordinate and main AGREE (present+present habitual, past+past, future+future). Comma between them. No subjunctive.",
      },
      slots: [
        { es: "«Когда» + subordinada (mismo tiempo que la principal): Cuando я отдыхаю (pres.), отдыхал (past.), буду отдыхать (fut.)", en: "'Когда' + subordinate (same tense as main): Когда я отдыхаю (pres.), отдыхал (past.), буду отдыхать (fut.)" },
        { es: "Principal (mismo tiempo): я читаю (pres.), читал (past.), буду читать (fut.)", en: "Main (same tense): я читаю (pres.), читал (past.), буду читать (fut.)" },
      ],
      examples: [
        { ru: "Когда я отдыхаю, я читаю.", es: "Cuando descanso, leo.", en: "When I rest, I read." },
        { ru: "Когда я был в Москве, я ходил в музей.", es: "Cuando estuve en Moscú, fui al museo.", en: "When I was in Moscow, I went to the museum." },
        { ru: "Когда я буду дома, я позвоню тебе.", es: "Cuando esté en casa, te llamaré.", en: "When I'm home, I'll call you." },
        { ru: "Я читаю, когда я отдыхаю.", es: "Leo cuando descanso.", en: "I read when I rest." },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "kogda-clause",
        label: { es: "Concordancia con «когда» en Teoría", en: "Agreement with 'когда' in Theory" },
      },
    },
    {
      id: "l14-f-freq",
      title: {
        es: "Normalmente leo por la tarde. — Обычно я читаю вечером.",
        en: "I usually read in the evening. — Обычно я читаю вечером.",
      },
      patternRu: "{всегда / обычно / часто / иногда / редко / никогда не} + {presente НСВ}.",
      pattern: {
        es: "Adverbio de frecuencia antes del verbo en presente НСВ. «никогда» exige «не»: никогда не + verbo. Para una rutina solo НСВ (el СВ no tiene presente).",
        en: "Frequency adverb before the verb in the НСВ present. 'никогда' requires 'не': никогда не + verb. For a routine only НСВ (СВ has no present).",
      },
      slots: [
        { es: "Adverbio de frecuencia: всегда (siempre), обычно (normalmente), часто (a menudo), иногда (a veces), редко (rara vez), никогда не (nunca)", en: "Frequency adverb: всегда (always), обычно (usually), часто (often), иногда (sometimes), редко (rarely), никогда не (never)" },
        { es: "Presente НСВ: читаю, работаю, хожу, смотрю (con «не» si «никогда»)", en: "НСВ present: читаю, работаю, хожу, смотрю (with 'не' if 'никогда')" },
      ],
      examples: [
        { ru: "Я всегда читаю вечером.", es: "Siempre leo por la tarde.", en: "I always read in the evening." },
        { ru: "Обычно я работаю дома.", es: "Normalmente trabajo en casa.", en: "I usually work at home." },
        { ru: "Я часто хожу в кино.", es: "Voy a menudo al cine.", en: "I often go to the cinema." },
        { ru: "Я никогда не курю.", es: "Nunca fumo.", en: "I never smoke." },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "habitual-present",
        label: { es: "Presente habitual + frecuencia en Teoría", en: "Habitual present + frequency in Theory" },
      },
    },
    {
      id: "l14-f-recurrence",
      title: {
        es: "Cada mañana tomo té. / Por las tardes leo. — Каждое утро я пью чай. / По вечерам я читаю.",
        en: "Every morning I drink tea. / In the evenings I read. — Каждое утро я пью чай. / По вечерам я читаю.",
      },
      patternRu: "{каждый + nom. (каждый день / каждое утро)} o {по + dat.pl (по утрам / по средам)} + {presente НСВ}.",
      pattern: {
        es: "«каждый + nominativo» (cada, concordando género) o «по + dativo plural» (los/las, distributivo) marcan recurrencia. Van con presente habitual. Contraste: «утром» (instrumental, una vez).",
        en: "'каждый + nominative' (every, agreeing gender) or 'по + dative plural' (the, distributive) mark recurrence. They go with the habitual present. Contrast: 'утром' (instrumental, once).",
      },
      slots: [
        { es: "Recurrencia: каждый день (m), каждое утро (n), каждый вечер (m), каждая неделя (f) — o — по утрам, по вечерам, по средам, по понедельникам (по + dat.pl)", en: "Recurrence: каждый день (m), каждое утро (n), каждый вечер (m), каждая неделя (f) — or — по утрам, по вечерам, по средам, по понедельникам (по + dat.pl)" },
        { es: "Presente НСВ: я работаю, я пью, я читаю, я хожу", en: "НСВ present: я работаю, я пью, я читаю, я хожу" },
      ],
      examples: [
        { ru: "Каждый день я работаю.", es: "Cada día trabajo.", en: "Every day I work." },
        { ru: "Каждое утро я пью чай.", es: "Cada mañana tomo té.", en: "Every morning I drink tea." },
        { ru: "По вечерам я читаю книги.", es: "Por las tardes leo libros.", en: "In the evenings I read books." },
        { ru: "По средам я хожу в кино.", es: "Los miércoles voy al cine.", en: "On Wednesdays I go to the cinema." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "dative",
        anchor: "distributive-po",
        label: { es: "«по + dativo plural» (по вечерам) en Teoría", en: "'по + dative plural' (по вечерам) in Theory" },
      },
    },
    {
      id: "l14-f-connect",
      title: {
        es: "Si estoy en casa, llamaré. / Leo porque me gustan los libros. — Если я буду дома, я позвоню. / Я читаю, потому что люблю книги.",
        en: "If I'm home, I'll call. / I read because I like books. — Если я буду дома, я позвоню. / Я читаю, потому что люблю книги.",
      },
      patternRu: "{principal} + потому что {causa}  |  если + {subordinada}, {principal}. (Coma; sin subjuntivo.)",
      pattern: {
        es: "«если» (si) introduce condición; «потому что» (porque) introduce causa, tras la principal. Ambas con verbo conjugado en indicativo (sin subjuntivo) y coma. «почему?» = ¿por qué? (pregunta).",
        en: "'если' (if) introduces condition; 'потому что' (because) introduces cause, after the main. Both with a conjugated verb in the indicative (no subjunctive) and a comma. 'почему?' = why? (question).",
      },
      slots: [
        { es: "Conjunción: если (si, condición) o потому что (porque, causa, tras la principal); «почему?» = ¿por qué?", en: "Conjunction: если (if, condition) or потому что (because, cause, after main); 'почему?' = why?" },
        { es: "Subordinada con verbo en indicativo: если я буду дома (futuro), потому что я люблю книги (presente). Coma obligatoria.", en: "Subordinate with verb in indicative: если я буду дома (future), потому что я люблю книги (present). Obligatory comma." },
      ],
      examples: [
        { ru: "Если я буду дома, я позвоню тебе.", es: "Si estoy en casa, te llamaré.", en: "If I'm home, I'll call you." },
        { ru: "Я читаю, потому что я люблю книги.", es: "Leo porque me gustan los libros.", en: "I read because I like books." },
        { ru: "Почему ты учишь русский? — Потому что я люблю Россию.", es: "¿Por qué estudias ruso? — Porque me gusta Rusia.", en: "Why do you study Russian? — Because I like Russia." },
        { ru: "Я не пойду в кино, потому что я устал.", es: "No iré al cine porque estoy cansado.", en: "I won't go to the cinema because I'm tired." },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "connectives",
        label: { es: "«если/потому что» + indicativo en Teoría", en: "'если/потому что' + indicative in Theory" },
      },
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 14: subordinadas con «когда» + presente habitual y rutina",
      en: "Synthesis — Lesson 14: subordinate clauses with 'когда' + habitual present and routine",
    },
    paragraphs: [
      {
        es: "El Урок 14 introduce las oraciones COMPLEJAS en ruso mediante la conjunción «когда» (cuando) y consolida, al mismo tiempo, el uso habitual del presente НСВ para describir rutinas. La regla central es la CONCORDANCIA temporal: la subordinada con «когда» y la cláusula principal llevan el mismo tiempo verbal. Para una rutina o costumbre, ambas van en presente НСВ: «Когда я отдыхаю, я читаю» (cuando descanso, leo); para un relato del pasado, ambas en pasado: «Когда я отдыхал, я читал»; para un plan futuro, ambas en futuro: «Когда я буду отдыхать, я буду читать». Una coma separa siempre las dos cláusulas, vaya la subordinada delante o detrás. La diferencia clave con el español es que el ruso NO usa el subjuntivo tras «когда»: allí donde el español dice «cuando descanse» (subjuntivo), el ruso usa el futuro indicativo «когда я буду отдыхать». Esta ausencia de subjuntivo se extiende a las otras dos conjunciones subordinantes del A1: «если» (si) y «потому что» (porque), ninguna de las cuales rige modo subjuntivo.",
        en: "Lesson 14 introduces COMPLEX sentences in Russian through the conjunction 'когда' (when) and consolidates, at the same time, the habitual use of the НСВ present to describe routines. The central rule is temporal AGREEMENT: the 'когда' subordinate and the main clause take the same tense. For a routine or habit, both go in the НСВ present: 'Когда я отдыхаю, я читаю' (when I rest, I read); for a past account, both in the past: 'Когда я отдыхал, я читал'; for a future plan, both in the future: 'Когда я буду отдыхать, я буду читать'. A comma always separates the two clauses, whether the subordinate goes before or after. The key difference with Spanish is that Russian does NOT use the subjunctive after 'когда': where Spanish says 'cuando descanse' (subjunctive), Russian uses the future indicative 'когда я буду отдыхать'. This absence of subjunctive extends to the other two A1 subordinating conjunctions: 'если' (if) and 'потому что' (because), none of which govern the subjunctive mood.",
      },
      {
        es: "El presente НСВ no solo describe el momento actual («Я читаю» = ahora leo), sino también las rutinas y costumbres («Я читаю каждый вечер» = leo cada tarde). Para matizar la frecuencia, el ruso dispone de una serie de adverbios que se colocan antes del verbo: «всегда» (siempre), «обычно» (normalmente), «часто» (a menudo), «иногда» (a veces), «редко» (rara vez) y «никогда не» (nunca). Este último es la pieza que más errores causa, porque exige la doble negación: «никогда» (nunca) requiere siempre «не» (no) antes del verbo, así que «nunca fumo» se dice «Я никогда не курю» (no «Я никогда курю»). Olvidar ese «не» es el error típico del anglófono; el hispanohablante, que ya dice «no fumo nunca», lo tiene más fácil pero debe respetar el orden fijo «никогда не + verbo». La recurrencia se ancla además con dos construcciones: «каждый + nominativo» (каждый día, cada mañana, concordando género) y «по + dativo plural» (по утрам, по вечерам, по средам — las mañanas, las tardes, los miércoles), que se oponen al instrumental puntual «утром» (una vez, Урок 10): «Я читаю по утрам» (leo cada mañana, hábito) frente a «Я читал утром» (leí esta mañana, una vez).",
        en: "The НСВ present describes not only the current moment ('Я читаю' = I'm reading now) but also routines and habits ('Я читаю каждый вечер' = I read every evening). To nuance the frequency, Russian has a series of adverbs placed before the verb: 'всегда' (always), 'обычно' (usually), 'часто' (often), 'иногда' (sometimes), 'редко' (rarely) and 'никогда не' (never). This last one is the piece that causes the most errors, because it requires double negation: 'никогда' (never) always requires 'не' (not) before the verb, so 'I never smoke' is said 'Я никогда не курю' (not 'Я никогда курю'). Forgetting that 'не' is the typical error of the English speaker; the Spanish speaker, who already says 'no fumo nunca', has it easier but must respect the fixed order 'никогда не + verb'. Recurrence is further anchored with two constructions: 'каждый + nominative' (каждый day, every morning, agreeing gender) and 'по + dative plural' (по утрам, по вечерам, по средам — mornings, evenings, Wednesdays), which oppose the punctual instrumental 'утром' (once, Lesson 10): 'Я читаю по утрам' (I read every morning, habit) vs 'Я читал утром' (I read this morning, once).",
      },
      {
        es: "El урок culmina en la descripción de un día típico, que integra todas las piezas: la subordinada con «когда» como marco, el presente habitual como tiempo-base, los adverbios de frecuencia como matiz, las expresiones «по вечерам»/«каждый día» como anclaje recurrente, y «потому что»/«если» como causa y condición. La pregunta-marco del libro es «Что ты делаешь, когда ты отдыхаешь?» (¿qué haces cuando descansas?), y la respuesta-tipo es «Когда я отдыхаю, я обычно читаю книги по вечерам, потому что я люблю читать» (cuando descanso, suelo leer libros por las tardes, porque me gusta leer). La coherencia temporal es la regla estructural que protege del error más común: como se describe una rutina, TODO va en presente habitual НСВ (работаю, обедаю, отдыхаю, читаю); usar el pasado describiría un día concreto y usar el futuro describiría un plan. Con esto el A1 dispone ya de oraciones complejas (когда, если, потому что) sobre las tres tiempos consolidados (presente, pasado, futuro) y los dos aspectos, lo que prepara el salto a las conjunciones de A2 (что, чтобы, хотя).",
        en: "The lesson culminates in the description of a typical day, which integrates all the pieces: the 'когда' subordinate as frame, the habitual present as base tense, frequency adverbs as nuance, the expressions 'по вечерам'/'каждый day' as recurrent anchor, and 'потому что'/'если' as cause and condition. The book's framing question is 'Что ты делаешь, когда ты отдыхаешь?' (what do you do when you rest?), and the typical answer is 'Когда я отдыхаю, я обычно читаю книги по вечерам, потому что я люблю читать' (when I rest, I usually read books in the evenings, because I like to read). Temporal coherence is the structural rule that protects from the most common error: since a routine is described, EVERYTHING goes in the habitual НСВ present (работаю, обедаю, отдыхаю, читаю); using the past would describe a specific day and using the future would describe a plan. With this the A1 already has complex sentences (когда, если, потому что) on the three consolidated tenses (present, past, future) and the two aspects, which prepares the leap to the A2 conjunctions (что, чтобы, хотя).",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: describir una rutina con «когда» y presente habitual", en: "Algorithm: describing a routine with 'когда' and habitual present" },
      intro: {
        es: "Cinco pasos: ¿qué tiempo describe la rutina? → concordo la subordinada «когда» con la principal → añado adverbio de frecuencia → anclo la recurrencia (каждый / по + dat.pl) → añado causa (потому что) o condición (если) si hace falta.",
        en: "Five steps: what tense describes the routine? → I match the 'когда' subordinate with the main → I add a frequency adverb → I anchor recurrence (каждый / по + dat.pl) → I add cause (потому что) or condition (если) if needed.",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Qué tiempo describe la rutina?", en: "What tense describes the routine?" },
          guidance: { es: "Rutina/costumbre → presente НСВ. Día concreto → pasado. Plan → futuro. La subordinada «когда» y la principal deben llevar el MISMO tiempo.", en: "Routine/habit → НСВ present. Specific day → past. Plan → future. The 'когда' subordinate and the main must take the SAME tense." },
          branches: [
            { id: "b1", label: { es: "rutina → presente", en: "routine → present" }, leadsTo: { es: "→ paso 2 (concordar presente)", en: "→ step 2 (match present)" } },
            { id: "b2", label: { es: "pasado / futuro", en: "past / future" }, leadsTo: { es: "→ paso 2 (concordar mismo tiempo)", en: "→ step 2 (match same tense)" } },
          ],
          validation: { es: "✓ Rutina: «Когда я отдыхаю, я читаю» (presente+presente).", en: "✓ Routine: 'Когда я отдыхаю, я читаю' (present+present)." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Concordar los tiempos de «когда» y la principal?", en: "Match the tenses of 'когда' and the main?" },
          guidance: { es: "Presente+presente: «Когда я отдыхаю, я читаю». Pasado+pasado: «Когда я отдыхал, я читал». Futuro+futuro: «Когда я буду отдыхать, я буду читать». Sin subjuntivo.", en: "Present+present: 'Когда я отдыхаю, я читаю'. Past+past: 'Когда я отдыхал, я читал'. Future+future: 'Когда я буду отдыхать, я буду читать'. No subjunctive." },
          validation: { es: "✓ Mismo tiempo en ambas cláusulas; coma entre ellas.", en: "✓ Same tense in both clauses; comma between them." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Adverbio de frecuencia?", en: "Frequency adverb?" },
          guidance: { es: "всегда (siempre), обычно (normalmente), часто (a menudo), иногда (a veces), редко (rara vez), nunca (никогда не, con «не» obligatorio). Antes del verbo.", en: "всегда (always), обычно (usually), часто (often), иногда (sometimes), редко (rarely), never (никогда не, with obligatory 'не'). Before the verb." },
          validation: { es: "✓ «Я обычно читаю»; «Я никогда не курю» (con «не»)." , en: "✓ 'Я обычно читаю'; 'Я никогда не курю' (with 'не')." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Expresión de recurrencia?", en: "Recurrence expression?" },
          guidance: { es: "«каждый + nominativo» (каждый день, каждое утро, cada día/mañana, género) o «по + dativo plural» (по утрам, по вечерам, по средам, las mañanas/los miércoles). Contraste: «утром» (instrumental, una vez).", en: "'каждый + nominative' (каждый день, каждое утро, every day/morning, gender) or 'по + dative plural' (по утрам, по вечерам, по средам, mornings/Wednesdays). Contrast: 'утром' (instrumental, once)." },
          branches: [
            { id: "b3", label: { es: "cada → каждый + nom.", en: "every → каждый + nom." }, leadsTo: { es: "→ Каждый день я работаю", en: "→ Каждый день я работаю" } },
            { id: "b4", label: { es: "los/las → по + dat.pl", en: "the → по + dat.pl" }, leadsTo: { es: "→ По вечерам я читаю", en: "→ По вечерам я читаю" } },
          ],
          validation: { es: "✓ «Каждое утро я пью чай»; «По средам я хожу в кино».", en: "✓ 'Каждое утро я пью чай'; 'По средам я хожу в кино'." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿Causa o condición?", en: "Cause or condition?" },
          guidance: { es: "Causa: «потому что» tras la principal (coma obligatoria): «Я читаю, потому что люблю книги». Condición: «если» + indicativo: «Если я буду дома, я позвоню». «почему?» = ¿por qué? (pregunta).", en: "Cause: 'потому что' after the main (obligatory comma): 'Я читаю, потому что люблю книги'. Condition: 'если' + indicative: 'Если я буду дома, я позвоню'. 'почему?' = why? (question)." },
          validation: { es: "✓ «Я читаю, потому что я люблю книги»; «Если у меня есть время, я пишу».", en: "✓ 'Я читаю, потому что я люблю книги'; 'Если у меня есть время, я пишу'." },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "connector", label: { es: "Когда + subordinada (mismo tiempo)", en: "Когда + subordinate (same tense)" } },
        { role: "verb", symbol: "+", label: { es: "principal (mismo tiempo) + adverbio de frecuencia (обычно, всегда)", en: "main (same tense) + frequency adverb (обычно, всегда)" } },
        { role: "noun", symbol: "+", label: { es: "expresión de recurrencia (каждый день / по вечерам)", en: "recurrence expression (каждый день / по вечерам)" } },
        { role: "connector", symbol: "o", label: { es: "+ потому что (causa) / если (condición)", en: "+ потому что (cause) / если (condition)" } },
      ],
      message: {
        es: "El Урок 14 combina la subordinada temporal «когда» (con concordancia de tiempos y sin subjuntivo) con el presente habitual НСВ, los adverbios de frecuencia, las expresiones de recurrencia (каждый / по + dat.pl) y las conjunciones «потому что»/«если» para narrar un día típico.",
        en: "Lesson 14 combines the temporal subordinate 'когда' (with tense agreement and no subjunctive) with the habitual НСВ present, frequency adverbs, recurrence expressions (каждый / по + dat.pl) and the conjunctions 'потому что'/'если' to narrate a typical day.",
      },
      example: [
        { role: "connector", ru: "Когда", gloss: { es: "cuando (subordinada)", en: "when (subordinate)" } },
        { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
        { role: "verb", ru: "отдыхаю", gloss: { es: "descanso", en: "rest" } },
        { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
        { role: "adv", ru: "обычно", gloss: { es: "normalmente", en: "usually" } },
        { role: "verb", ru: "читаю", gloss: { es: "leo", en: "read" } },
        { role: "prep", ru: "по", gloss: { es: "por (prep.)", en: "by (prep.)" } },
        { role: "noun", ru: "вечерам", gloss: { es: "tardes (dat.pl)", en: "evenings (dat.pl)" } },
      ],
      exampleGloss: { es: "Cuando descanso, suelo leer por las tardes.", en: "When I rest, I usually read in the evenings." },
    },
    buildChains: [
      {
        id: "bc-basic",
        title: { es: "Frase mínima: subordinada con «когда» (presente + presente)", en: "Minimal sentence: subordinate with 'когда' (present + present)" },
        level: "basic",
        steps: [
          { ru: "Когда", es: "cuando", en: "when" },
          { ru: "я", es: "yo", en: "I" },
          { ru: "отдыхаю", es: "descanso (presente НСВ)", en: "rest (НСВ present)" },
          { ru: "я", es: "yo", en: "I" },
          { ru: "читаю", es: "leo (presente НСВ, mismo tiempo)", en: "read (НСВ present, same tense)" },
          { ru: "Когда я отдыхаю, я читаю.", es: "Cuando descanso, leo.", en: "When I rest, I read." },
        ],
        coloredExample: [
          { role: "connector", ru: "Когда", gloss: { es: "cuando", en: "when" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "отдыхаю", gloss: { es: "descanso", en: "rest" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "читаю", gloss: { es: "leo", en: "read" } },
        ],
        coloredExampleGloss: { es: "Cuando descanso, leo.", en: "When I rest, I read." },
      },
      {
        id: "bc-medium",
        title: { es: "Rutina con frecuencia + recurrencia", en: "Routine with frequency + recurrence" },
        level: "medium",
        steps: [
          { ru: "По вечерам", es: "por las tardes (по + dat.pl)", en: "in the evenings (по + dat.pl)" },
          { ru: "я", es: "yo", en: "I" },
          { ru: "обычно", es: "normalmente (frecuencia)", en: "usually (frequency)" },
          { ru: "читаю", es: "leo (presente НСВ)", en: "read (НСВ present)" },
          { ru: "книги", es: "libros (acusativo)", en: "books (accusative)" },
          { ru: "По вечерам я обычно читаю книги.", es: "Por las tardes suelo leer libros.", en: "In the evenings I usually read books." },
        ],
        coloredExample: [
          { role: "prep", ru: "По", gloss: { es: "por (prep.)", en: "by (prep.)" } },
          { role: "noun", ru: "вечерам", gloss: { es: "tardes (dat.pl)", en: "evenings (dat.pl)" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "adv", ru: "обычно", gloss: { es: "normalmente", en: "usually" } },
          { role: "verb", ru: "читаю", gloss: { es: "leo", en: "read" } },
          { role: "noun", ru: "книги", gloss: { es: "libros (acus.)", en: "books (acc.)" } },
        ],
        coloredExampleGloss: { es: "Por las tardes suelo leer libros.", en: "In the evenings I usually read books." },
      },
      {
        id: "bc-adv1",
        title: { es: "Subordinada con «когда» + causa «потому что»", en: "Subordinate with 'когда' + cause 'потому что'" },
        level: "advanced",
        steps: [
          { ru: "Когда", es: "cuando", en: "when" },
          { ru: "я отдыхаю", es: "descanso (presente)", en: "rest (present)" },
          { ru: "я читаю", es: "leo (presente)", en: "read (present)" },
          { ru: "потому что", es: "porque (causa, coma antes)", en: "because (cause, comma before)" },
          { ru: "я люблю книги", es: "me gustan los libros (presente)", en: "I like books (present)" },
          { ru: "Когда я отдыхаю, я читаю, потому что я люблю книги.", es: "Cuando descanso, leo, porque me gustan los libros.", en: "When I rest, I read, because I like books." },
        ],
        coloredExample: [
          { role: "connector", ru: "Когда", gloss: { es: "cuando", en: "when" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "отдыхаю", gloss: { es: "descanso", en: "rest" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "читаю", gloss: { es: "leo", en: "read" } },
          { role: "connector", ru: "потому что", gloss: { es: "porque", en: "because" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "люблю", gloss: { es: "amo/me gusta", en: "love/like" } },
          { role: "noun", ru: "книги", gloss: { es: "libros", en: "books" } },
        ],
        coloredExampleGloss: { es: "Cuando descanso, leo porque me gustan los libros.", en: "When I rest, I read because I like books." },
      },
      {
        id: "bc-adv2",
        title: { es: "Producción: día típico + condición «если» (diálogo)", en: "Production: typical day + condition 'если' (dialogue)" },
        level: "advanced",
        steps: [
          { ru: "— Что ты делаешь, когда ты отдыхаешь?", es: "¿Qué haces cuando descansas?", en: "What do you do when you rest?" },
          { ru: "— Утром я работаю, а вечером я обычно читаю.", es: "Por la mañana trabajo, y por la tarde suelo leer.", en: "In the morning I work, and in the evening I usually read." },
          { ru: "— А по выходным?", es: "¿Y los fines de semana?", en: "And on weekends?" },
          { ru: "— По выходным я гуляю, если хорошая погода.", es: "Los fines de semana paseo, si hace bueno.", en: "On weekends I walk, if the weather is good." },
        ],
        coloredExample: [
          { role: "adv", ru: "Утром", gloss: { es: "por la mañana", en: "in the morning" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "работаю", gloss: { es: "trabajo", en: "work" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "adv", ru: "обычно", gloss: { es: "normalmente", en: "usually" } },
          { role: "verb", ru: "читаю", gloss: { es: "leo", en: "read" } },
          { role: "connector", ru: "если", gloss: { es: "si (condición)", en: "if (condition)" } },
        ],
        coloredExampleGloss: { es: "Por la mañana trabajo, por la tarde suelo leer y los fines de semana paseo si hace bueno.", en: "In the morning I work, in the evening I usually read, and on weekends I walk if the weather is good." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      {
        id: "l14-ex-kogda",
        title: { es: "Subordinada con «когда»: concordancia y coma", en: "Subordinate with 'когда': agreement and comma" },
        desc: { es: "Construye oraciones con «когда» concordando los tiempos (presente/pasado/futuro) y colocando la coma.", en: "Build sentences with 'когда' matching tenses (present/past/future) and placing the comma." },
        items: [
          {
            kind: "choice",
            id: "l14-k1",
            context: { es: "Rutina: «Cuando descanso, ___»", en: "Routine: 'When I rest, ___'" },
            sentenceRu: "Когда я отдыхаю, я ___.",
            sentence: { es: "Cuando descanso, leo.", en: "When I rest, I read." },
            options: ["читаю", "читал", "буду читать", "прочитаю"],
            answer: "читаю",
            explanation: { es: "Rutina → presente+presente: читаю.", en: "Routine → present+present: читаю." },
          },
          {
            kind: "fill",
            id: "l14-k2",
            ruTemplate: "Когда я отдыхал, я ___ (pasado, leer).",
            answer: "читал",
            hint: { es: "Pasado+pasado: Когда я отдыхал, я читал.", en: "Past+past: Когда я отдыхал, я читал." },
            options: ["читал", "читаю", "буду читать", "прочитал"],
          },
          {
            kind: "error",
            id: "l14-k3",
            sentenceRu: "Когда я отдыхаю, я читал.",
            errorWord: "читал",
            fixWord: "читаю",
            explanation: { es: "La concordancia exige mismo tiempo: «отдыхаю» (presente) → «читаю» (presente), no «читал».", en: "Agreement demands same tense: 'отдыхаю' (present) → 'читаю' (present), not 'читал'." },
          },
          {
            kind: "translate",
            id: "l14-k4",
            es: "Cuando esté en casa, te llamaré. (futuro+futuro)",
            answer: "Когда я буду дома, я позвоню тебе.",
            accept: ["Когда я буду дома, я позвоню тебе", "Когда я буду дома, я позвоню тебе."],
            hint: { es: "Futuro indicativo en ambas (sin subjuntivo): буду дома + позвоню.", en: "Future indicative in both (no subjunctive): буду дома + позвоню." },
          },
          {
            kind: "match",
            id: "l14-k5",
            adjRu: "когда",
            nounRu: "cuando",
            gender: "m",
            gloss: { es: "conjunción temporal: Cuando X, Y (mismo tiempo)", en: "temporal conjunction: When X, Y (same tense)" },
          },
          {
            kind: "qa",
            id: "l14-k6",
            qRu: "Что ты делаешь, когда ты отдыхаешь?",
            aRu: "Когда я отдыхаю, я читаю книги.",
            qGloss: { es: "¿Qué haces cuando descansas?", en: "What do you do when you rest?" },
            aGloss: { es: "Cuando descanso, leo libros.", en: "When I rest, I read books." },
          },
        ],
      },
      {
        id: "l14-ex-habitual",
        title: { es: "Presente habitual + adverbios de frecuencia", en: "Habitual present + frequency adverbs" },
        desc: { es: "Combina el presente НСВ con всегда/обычно/часто/иногда/редко/никогда не.", en: "Combine the НСВ present with всегда/обычно/часто/иногда/редко/никогда не." },
        items: [
          {
            kind: "choice",
            id: "l14-h1",
            context: { es: "«Siempre leo por la tarde»", en: "'I always read in the evening'" },
            sentenceRu: "Я ___ читаю вечером.",
            sentence: { es: "Siempre leo por la tarde.", en: "I always read in the evening." },
            options: ["всегда", "редко", "никогда", "иногда"],
            answer: "всегда",
            explanation: { es: "siempre → всегда: Я всегда читаю.", en: "always → всегда: Я всегда читаю." },
          },
          {
            kind: "fill",
            id: "l14-h2",
            ruTemplate: "Я ___ курю. (nunca)",
            answer: "никогда не",
            hint: { es: "«никогда» exige «не»: Я никогда не курю.", en: "'никогда' requires 'не': Я никогда не курю." },
            options: ["никогда не", "никогда", "редко не", "не всегда"],
          },
          {
            kind: "error",
            id: "l14-h3",
            sentenceRu: "Я никогда курю.",
            errorWord: "никогда курю",
            fixWord: "никогда не курю",
            explanation: { es: "«никогда» exige «не»: Я никогда не курю (doble negación).", en: "'никогда' requires 'не': Я никогда не курю (double negation)." },
          },
          {
            kind: "translate",
            id: "l14-h4",
            es: "A veces leo periódicos.",
            answer: "Я иногда читаю газеты.",
            accept: ["Я иногда читаю газеты", "Я иногда читаю газеты.", "Иногда я читаю газеты"],
            hint: { es: "иногда + presente НСВ: Я иногда читаю газеты.", en: "иногда + НСВ present: Я иногда читаю газеты." },
          },
          {
            kind: "match",
            id: "l14-h5",
            adjRu: "обычно",
            nounRu: "normalmente",
            gender: "m",
            gloss: { es: "adverbio de frecuencia antes del verbo: Обычно я работаю", en: "frequency adverb before the verb: Обычно я работаю" },
          },
          {
            kind: "qa",
            id: "l14-h6",
            qRu: "Ты часто ходишь в кино?",
            aRu: "Да, я часто хожу в кино.",
            qGloss: { es: "¿Vas a menudo al cine?", en: "Do you often go to the cinema?" },
            aGloss: { es: "Sí, voy a menudo al cine.", en: "Yes, I often go to the cinema." },
          },
        ],
      },
      {
        id: "l14-ex-time",
        title: { es: "Expresiones de rutina: каждый + nom. / по + dat.pl", en: "Routine expressions: каждый + nom. / по + dat.pl" },
        desc: { es: "Practica «каждый día/утро» (género) y «по утрам/по средам» (dativo plural) frente al instrumental puntual «утром».", en: "Practice 'каждый день/утро' (gender) and 'по утрам/по средам' (dative plural) vs the punctual instrumental 'утром'." },
        items: [
          {
            kind: "choice",
            id: "l14-r1",
            context: { es: "«Cada mañana tomo té» (утро, n)", en: "'Every morning I drink tea' (утро, n)" },
            sentenceRu: "___ утро я пью чай.",
            sentence: { es: "Cada mañana tomo té.", en: "Every morning I drink tea." },
            options: ["Каждое", "Каждый", "Каждая", "По"],
            answer: "Каждое",
            explanation: { es: "утро (neutro) → каждое: Каждое утро.", en: "утро (neuter) → каждое: Каждое утро." },
          },
          {
            kind: "fill",
            id: "l14-r2",
            ruTemplate: "По ___ я хожу в кино. (среда, dat.pl, los miércoles)",
            answer: "средам",
            hint: { es: "среда → dativo plural средам: По средам.", en: "среда → dative plural средам: По средам." },
            options: ["средам", "среду", "среды", "средой"],
          },
          {
            kind: "error",
            id: "l14-r3",
            sentenceRu: "Я читал по утрам. (una sola vez, ayer)",
            errorWord: "по утрам",
            fixWord: "утром",
            explanation: { es: "Pasado (una vez) → instrumental утром, no «по утрам» (dativo plural habitual).", en: "Past (once) → instrumental утром, not 'по утрам' (habitual dative plural)." },
          },
          {
            kind: "translate",
            id: "l14-r4",
            es: "Por las tardes leo libros. (habitual)",
            answer: "По вечерам я читаю книги.",
            accept: ["По вечерам я читаю книги", "По вечерам я читаю книги."],
            hint: { es: "по + dativo plural (вечерам) + presente: По вечерам я читаю.", en: "по + dative plural (вечерам) + present: По вечерам я читаю." },
          },
          {
            kind: "match",
            id: "l14-r5",
            adjRu: "по",
            nounRu: "por/las",
            gender: "m",
            gloss: { es: "по + dativo plural = recurrencia (по утрам, по средам)", en: "по + dative plural = recurrence (по утрам, по средам)" },
          },
          {
            kind: "qa",
            id: "l14-r6",
            qRu: "Что ты делаешь по вечерам?",
            aRu: "По вечерам я обычно читаю или смотрю телевизор.",
            qGloss: { es: "¿Qué haces por las tardes?", en: "What do you do in the evenings?" },
            aGloss: { es: "Por las tardes suelo leer o ver la tele.", en: "In the evenings I usually read or watch TV." },
          },
        ],
      },
      {
        id: "l14-ex-connect",
        title: { es: "Conjunciones «если» / «потому что»", en: "Conjunctions 'если' / 'потому что'" },
        desc: { es: "Construye condicionales con «если» (indicativo) y causales con «потому что» (coma obligatoria).", en: "Build conditionals with 'если' (indicative) and causals with 'потому что' (obligatory comma)." },
        items: [
          {
            kind: "choice",
            id: "l14-c1",
            context: { es: "«Si estoy en casa, te llamaré»", en: "'If I'm home, I'll call you'" },
            sentenceRu: "___ я буду дома, я позвоню тебе.",
            sentence: { es: "Si estoy en casa, te llamaré.", en: "If I'm home, I'll call you." },
            options: ["Если", "Когда", "Потому что", "Что"],
            answer: "Если",
            explanation: { es: "condición → если: Если я буду дома, я позвоню.", en: "condition → если: Если я буду дома, я позвоню." },
          },
          {
            kind: "fill",
            id: "l14-c2",
            ruTemplate: "Я читаю, ___ я люблю книги. (porque)",
            answer: "потому что",
            hint: { es: "causa → потому что (coma antes): Я читаю, потому что люблю книги.", en: "cause → потому что (comma before): Я читаю, потому что люблю книги." },
            options: ["потому что", "если", "когда", "почему"],
          },
          {
            kind: "error",
            id: "l14-c3",
            sentenceRu: "Я читаю потому что я люблю книги.",
            errorWord: "потому что",
            fixWord: ", потому что",
            explanation: { es: "Falta la coma antes de «потому что»: Я читаю, потому что я люблю книги.", en: "Missing comma before 'потому что': Я читаю, потому что я люблю книги." },
          },
          {
            kind: "translate",
            id: "l14-c4",
            es: "No iré al cine porque estoy cansado.",
            answer: "Я не пойду в кино, потому что я устал.",
            accept: ["Я не пойду в кино, потому что я устал", "Я не пойду в кино, потому что я устал."],
            hint: { es: "principal + coma + потому что + causa (presente).", en: "main + comma + потому что + cause (present)." },
          },
          {
            kind: "match",
            id: "l14-c5",
            adjRu: "почему",
            nounRu: "por qué",
            gender: "m",
            gloss: { es: "pregunta «Почему?» (¿por qué?) → respuesta «потому что»", en: "question 'Почему?' (why?) → answer 'потому что'" },
          },
          {
            kind: "qa",
            id: "l14-c6",
            qRu: "Почему ты учишь русский?",
            aRu: "Я учу русский, потому что я люблю Россию.",
            qGloss: { es: "¿Por qué estudias ruso?", en: "Why do you study Russian?" },
            aGloss: { es: "Estudio ruso porque me gusta Rusia.", en: "I study Russian because I like Russia." },
          },
        ],
      },
      {
        id: "l14-ex-tense",
        title: { es: "Concordancia temporal en subordinadas", en: "Tense agreement in subordinates" },
        desc: { es: "Elige el tiempo correcto de la principal según la subordinada «когда»/«если» (presente, pasado o futuro).", en: "Pick the right tense of the main clause by the 'когда'/'если' subordinate (present, past or future)." },
        items: [
          {
            kind: "choice",
            id: "l14-t1",
            context: { es: "«Cuando yo descansaba, yo ___» (pasado)", en: "'When I was resting, I ___' (past)" },
            sentenceRu: "Когда я отдыхал, я ___.",
            sentence: { es: "Cuando descansaba, leía.", en: "When I was resting, I was reading." },
            options: ["читал", "читаю", "буду читать", "прочитаю"],
            answer: "читал",
            explanation: { es: "Pasado+pasado: читал.", en: "Past+past: читал." },
          },
          {
            kind: "fill",
            id: "l14-t2",
            ruTemplate: "Когда я буду отдыхать, я ___ (futuro, leer).",
            answer: "буду читать",
            hint: { es: "Futuro+futuro НСВ: буду читать (mismo tiempo que «буду отдыхать»).", en: "Future+future НСВ: буду читать (same tense as 'буду отдыхать')." },
            options: ["буду читать", "читаю", "читал", "прочитаю"],
          },
          {
            kind: "error",
            id: "l14-t3",
            sentenceRu: "Если я буду дома, я звоню тебе.",
            errorWord: "звоню",
            fixWord: "позвоню",
            explanation: { es: "Condición futura → principal en futuro: Если я буду дома, я позвоню (no «звоню» presente).", en: "Future condition → main in future: Если я буду дома, я позвоню (not 'звоню' present)." },
          },
          {
            kind: "translate",
            id: "l14-t4",
            es: "Cuando termine el trabajo, te llamaré. (СВ futuro + futuro)",
            answer: "Когда я закончу работу, я позвоню тебе.",
            accept: ["Когда я закончу работу, я позвоню тебе", "Когда я закончу работу, я позвоню тебе."],
            hint: { es: "«закончу» (СВ futuro, «приду»-tipo) + «позвоню» (СВ futuro): ambos futuros.", en: "'закончу' (СВ future) + 'позвоню' (СВ future): both future." },
          },
          {
            kind: "match",
            id: "l14-t5",
            adjRu: "буду читать",
            nounRu: "futuro",
            gender: "m",
            gloss: { es: "futuro НСВ: cuando la subordinada es futura, la principal también", en: "НСВ future: when the subordinate is future, the main is too" },
          },
          {
            kind: "qa",
            id: "l14-t6",
            qRu: "Что ты будешь делать, когда ты придёшь домой?",
            aRu: "Когда я приду домой, я буду отдыхать.",
            qGloss: { es: "¿Qué harás cuando llegues a casa?", en: "What will you do when you get home?" },
            aGloss: { es: "Cuando llegue a casa, descansaré.", en: "When I get home, I'll rest." },
          },
        ],
      },
      {
        id: "l14-ex-prod",
        title: { es: "Producción: día típico (когда + habitual + causa)", en: "Production: typical day (когда + habitual + cause)" },
        desc: { es: "Cadenas multi-pieza que integran subordinada «когда», frecuencia, recurrencia y causa en un relato de rutina.", en: "Multi-piece chains integrating 'когда' subordinate, frequency, recurrence and cause in a routine account." },
        items: [
          {
            kind: "translate",
            id: "l14-p1",
            es: "Cada mañana tomo té y por las tardes suelo leer libros, porque me gusta leer.",
            answer: "Каждое утро я пью чай, а по вечерам я обычно читаю книги, потому что я люблю читать.",
            accept: ["Каждое утро я пью чай, а по вечерам я обычно читаю книги, потому что я люблю читать", "Каждое утро я пью чай, а по вечерам я обычно читаю книги, потому что я люблю читать."],
            hint: { es: "каждое утро (neutro) + presente; по вечерам (dativo plural) + обычно + presente; потому что + causa.", en: "каждое утро (neuter) + present; по вечерам (dative plural) + обычно + present; потому что + cause." },
          },
          {
            kind: "translate",
            id: "l14-p2",
            es: "Cuando descanso, suelo leer o ver la tele. Si tengo tiempo, escribo cartas.",
            answer: "Когда я отдыхаю, я обычно читаю или смотрю телевизор. Если у меня есть время, я пишу письма.",
            accept: ["Когда я отдыхаю, я обычно читаю или смотрю телевизор. Если у меня есть время, я пишу письма", "Когда я отдыхаю, я обычно читаю или смотрю телевизор. Если у меня есть время, я пишу письма."],
            hint: { es: "когда + presente+обычно; если + presente (condición real, indicativo).", en: "когда + present+обычно; если + present (real condition, indicative)." },
          },
          {
            kind: "order",
            id: "l14-p3",
            words: ["Когда", "я", "отдыхаю,", "я", "обычно", "читаю", "книги"],
            sentence: { es: "Cuando descanso, suelo leer libros.", en: "When I rest, I usually read books." },
          },
          {
            kind: "error",
            id: "l14-p4",
            sentenceRu: "Каждый утро я пью чай.",
            errorWord: "Каждый утро",
            fixWord: "Каждое утро",
            explanation: { es: "утро es neutro → каждое (no «каждый» masculino): Каждое утро.", en: "утро is neuter → каждое (not 'каждый' masculine): Каждое утро." },
          },
          {
            kind: "translate",
            id: "l14-p5",
            es: "Por la mañana trabajo, luego almuerzo, y por la tarde descanso.",
            answer: "Утром я работаю, потом я обедаю, а вечером я отдыхаю.",
            accept: ["Утром я работаю, потом я обедаю, а вечером я отдыхаю", "Утром я работаю, потом я обедаю, а вечером я отдыхаю."],
            hint: { es: "Todo en presente habitual; «потом» (luego), «а» (y/en cambio).", en: "All in habitual present; 'потом' (then), 'а' (and/while)." },
          },
          {
            kind: "qa",
            id: "l14-p6",
            qRu: "Что ты делаешь каждый день?",
            aRu: "Каждый день я работаю утром, а вечером я обычно читаю книги, потому что я люблю читать.",
            qGloss: { es: "¿Qué haces cada día?", en: "What do you do every day?" },
            aGloss: { es: "Cada día trabajo por la mañana, y por la tarde suelo leer, porque me gusta leer.", en: "Every day I work in the morning, and in the evening I usually read, because I like reading." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК ----------
  lessonTest: {
    title: { es: "Test — Урок 14: subordinadas con «когда» + presente habitual y rutina", en: "Test — Lesson 14: subordinate clauses with 'когда' + habitual present and routine" },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "35 free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-12): formas y adverbios aislados ---
      { id: "l14-q1", difficulty: "easy", category: "subord", prompt: { es: "«cuando» (conjunción temporal).", en: "'when' (temporal conjunction)." }, answer: "когда" },
      { id: "l14-q2", difficulty: "easy", category: "subord", prompt: { es: "«si» (condicional).", en: "'if' (conditional)." }, answer: "если", trap: { es: "«если» = si (condición); «когда» = cuando (tiempo).", en: "'если' = if (condition); 'когда' = when (time)." } },
      { id: "l14-q3", difficulty: "easy", category: "subord", prompt: { es: "«porque» (causal).", en: "'because' (causal)." }, answer: "потому что", trap: { es: "«потому что» = porque; «почему» = ¿por qué? (pregunta).", en: "'потому что' = because; 'почему' = why? (question)." } },
      { id: "l14-q4", difficulty: "easy", category: "routine", prompt: { es: "Adverbio: «siempre».", en: "Adverb: 'always'." }, answer: "всегда" },
      { id: "l14-q5", difficulty: "easy", category: "routine", prompt: { es: "Adverbio: «normalmente».", en: "Adverb: 'usually'." }, answer: "обычно" },
      { id: "l14-q6", difficulty: "easy", category: "routine", prompt: { es: "Adverbio: «a menudo».", en: "Adverb: 'often'." }, answer: "часто" },
      { id: "l14-q7", difficulty: "easy", category: "routine", prompt: { es: "Adverbio: «a veces».", en: "Adverb: 'sometimes'." }, answer: "иногда" },
      { id: "l14-q8", difficulty: "easy", category: "routine", prompt: { es: "Adverbio: «rara vez».", en: "Adverb: 'rarely'." }, answer: "редко" },
      { id: "l14-q9", difficulty: "easy", category: "routine", prompt: { es: "«nunca» (con «не»). Escribe las dos palabras.", en: "'never' (with 'не'). Write the two words." }, answer: "никогда не", trap: { es: "«никогда» exige «не»: никогда не + verbo (doble negación).", en: "'никогда' requires 'не': никогда не + verb (double negation)." } },
      { id: "l14-q10", difficulty: "easy", category: "routine", prompt: { es: "«cada día» (день, m).", en: "'every day' (день, m)." }, answer: "каждый день", trap: { es: "день (masculino) → каждый: Каждый день.", en: "день (masculine) → каждый: Каждый день." } },
      { id: "l14-q11", difficulty: "easy", category: "routine", prompt: { es: "«cada mañana» (утро, n).", en: "'every morning' (утро, n)." }, answer: "каждое утро", trap: { es: "утро (neutro) → каждое (no «каждый» masculino).", en: "утро (neuter) → каждое (not 'каждый' masculine)." } },
      { id: "l14-q12", difficulty: "easy", category: "routine", prompt: { es: "«por las tardes» (по + dat.pl de вечер).", en: "'in the evenings' (по + dat.pl of вечер)." }, answer: "по вечерам", trap: { es: "вечер → dativo plural вечерам: По вечерам (recurrente, no «вечером» que es una vez).", en: "вечер → dative plural вечерам: По вечерам (recurrent, not 'вечером' which is once)." } },
      // --- MEDIO (13-26): completar / traducir corto ---
      { id: "l14-q13", difficulty: "medium", category: "subord", prompt: { es: "Completa (rutina): «Cuando descanso, ___» (leer, presente).", en: "Fill in (routine): 'When I rest, ___' (read, present)." }, answer: "читаю", trap: { es: "Rutina → presente+presente: читаю.", en: "Routine → present+present: читаю." } },
      { id: "l14-q14", difficulty: "medium", category: "subord", prompt: { es: "Completa (pasado): «Cuando descansaba, ___» (leer, pasado).", en: "Fill in (past): 'When I was resting, ___' (read, past)." }, answer: "читал", trap: { es: "Pasado+pasado: читал.", en: "Past+past: читал." } },
      { id: "l14-q15", difficulty: "medium", category: "subord", prompt: { es: "Completa (futuro): «Cuando descanse, ___» (leer, futuro НСВ).", en: "Fill in (future): 'When I rest, ___' (read, НСВ future)." }, answer: "буду читать", trap: { es: "Futuro+futuro (sin subjuntivo): буду читать.", en: "Future+future (no subjunctive): буду читать." } },
      { id: "l14-q16", difficulty: "medium", category: "subord", prompt: { es: "Completa (СВ futuro de прийти, 1.ª sg): «Когда я ___ домой, я позвоню тебе».", en: "Fill in (СВ future of прийти, 1st sg): «Когда я ___ домой, я позвоню тебе»." }, answer: "приду", trap: { es: "СВ «прийти» futuro: приду (no subjuntivo tras «когда»).", en: "СВ 'прийти' future: приду (no subjunctive after 'когда')." } },
      { id: "l14-q17", difficulty: "medium", category: "routine", prompt: { es: "Completa: «Я ___ ___ курю» (nunca fumar, con «не»).", en: "Fill in: 'Я ___ ___ курю' (never smoke, with 'не')." }, answer: "никогда не", trap: { es: "«никогда» exige «не»: никогда не курю.", en: "'никогда' requires 'не': никогда не курю." } },
      { id: "l14-q18", difficulty: "medium", category: "routine", prompt: { es: "Completa: «Я ___ читаю вечером» (siempre).", en: "Fill in: 'Я ___ читаю вечером' (always)." }, answer: "всегда", trap: { es: "siempre → всегда (antes del verbo).", en: "always → всегда (before the verb)." } },
      { id: "l14-q19", difficulty: "medium", category: "routine", prompt: { es: "Completa: «___ утро я пью чай» (cada mañana, n).", en: "Fill in: '___ утро я пью чай' (every morning, n)." }, answer: "Каждое", trap: { es: "утро (neutro) → каждое.", en: "утро (neuter) → каждое." } },
      { id: "l14-q20", difficulty: "medium", category: "routine", prompt: { es: "Completa: «По ___ я хожу в кино» (los miércoles, dat.pl de среда).", en: "Fill in: 'По ___ я хожу в кино' (Wednesdays, dat.pl of среда)." }, answer: "средам", trap: { es: "среда → dativo plural средам: По средам (no «среду» acusativo).", en: "среда → dative plural средам: По средам (not 'среду' accusative)." } },
      { id: "l14-q21", difficulty: "medium", category: "subord", prompt: { es: "Completa: «___ я буду дома, я позвоню тебе» (si).", en: "Fill in: '___ я буду дома, я позвоню тебе' (if)." }, answer: "Если", trap: { es: "condición → если (no «когда»).", en: "condition → если (not 'когда')." } },
      { id: "l14-q22", difficulty: "medium", category: "subord", prompt: { es: "Completa: «Я читаю, ___ я люблю книги» (porque).", en: "Fill in: 'Я читаю, ___ я люблю книги' (because)." }, answer: "потому что", trap: { es: "causa → потому что (coma antes).", en: "cause → потому что (comma before)." } },
      { id: "l14-q23", difficulty: "medium", category: "subord", prompt: { es: "Pregunta: «¿por qué?» (¿por qué?).", en: "Question: 'why?'." }, answer: "почему", trap: { es: "«почему» = ¿por qué? (pregunta); «потому что» = porque (respuesta).", en: "'почему' = why? (question); 'потому что' = because (answer)." } },
      { id: "l14-q24", difficulty: "medium", category: "routine", prompt: { es: "Hábito o una vez: «Leo por las mañanas» (recurrente). Escribe la expresión rusa: «по» + dativo plural de «утро».", en: "Habit or once: 'I read in the mornings' (recurrent). Write the Russian expression: «по» + dative plural of «утро»." }, answer: "по утрам", trap: { es: "hábito → по утрам (dativo plural); una vez → утром (instrumental).", en: "habit → по утрам (dative plural); once → утром (instrumental)." } },
      { id: "l14-q25", difficulty: "medium", category: "routine", prompt: { es: "Completa: «___ день я работаю» (cada día, m).", en: "Fill in: '___ день я работаю' (every day, m)." }, answer: "Каждый", trap: { es: "день (masculino) → каждый.", en: "день (masculine) → каждый." } },
      { id: "l14-q26", difficulty: "medium", category: "subord", prompt: { es: "Completa (СВ futuro) (закончить, 1.ª sg): «Когда я ___ работу, я позвоню».", en: "Fill in (СВ future) (закончить, 1st sg): «Когда я ___ работу, я позвоню»." }, answer: "закончу", trap: { es: "СВ futuro «закончить»: закончу (concordancia con «позвоню» futuro).", en: "СВ future 'закончить': закончу (agreement with 'позвоню' future)." } },
      // --- DIFÍCIL (27-35): frases multi-pieza ---
      { id: "l14-q27", difficulty: "hard", category: "subord", prompt: { es: "Traduce: «Cuando descanso, leo.» (rutina)", en: "Translate: 'When I rest, I read.' (routine)" }, answer: "Когда я отдыхаю, я читаю.", accept: ["Когда я отдыхаю, я читаю", "Когда я отдыхаю, я читаю."], trap: { es: "presente+presente; coma entre cláusulas.", en: "present+present; comma between clauses." } },
      { id: "l14-q28", difficulty: "hard", category: "subord", prompt: { es: "Traduce: «Cuando esté en casa, te llamaré.» (futuro, sin subjuntivo)", en: "Translate: 'When I'm home, I'll call you.' (future, no subjunctive)" }, answer: "Когда я буду дома, я позвоню тебе.", accept: ["Когда я буду дома, я позвоню тебе", "Когда я буду дома, я позвоню тебе."], trap: { es: "futuro indicativo en ambas (no subjuntivo): буду дома + позвоню.", en: "future indicative in both (no subjunctive): буду дома + позвоню." } },
      { id: "l14-q29", difficulty: "hard", category: "routine", prompt: { es: "Traduce: «Por las tardes suelo leer libros, porque me gusta leer.»", en: "Translate: 'In the evenings I usually read books, because I like reading.'" }, answer: "По вечерам я обычно читаю книги, потому что я люблю читать.", accept: ["По вечерам я обычно читаю книги, потому что я люблю читать", "По вечерам я обычно читаю книги, потому что я люблю читать."], trap: { es: "по вечерам (dativo plural) + обычно + presente + потому что (coma).", en: "по вечерам (dative plural) + обычно + present + потому что (comma)." } },
      { id: "l14-q30", difficulty: "hard", category: "routine", prompt: { es: "Traduce: «Nunca fumo y siempre tomo té por las mañanas.»", en: "Translate: 'I never smoke and I always drink tea in the mornings.'" }, answer: "Я никогда не курю и всегда пью чай по утрам.", accept: ["Я никогда не курю и всегда пью чай по утрам", "Я никогда не курю, и всегда пью чай по утрам", "Я никогда не курю и всегда пью чай по утрам."], trap: { es: "никогда не (doble negación) + всегда + по утрам (dativo plural).", en: "никогда не (double negation) + всегда + по утрам (dative plural)." } },
      { id: "l14-q31", difficulty: "hard", category: "subord", prompt: { es: "Traduce: «Si tengo tiempo, escribiré una carta.» (condición real, indicativo)", en: "Translate: 'If I have time, I'll write a letter.' (real condition, indicative)" }, answer: "Если у меня есть время, я напишу письмо.", accept: ["Если у меня есть время, я напишу письмо", "Если у меня есть время, я напишу письмо."], trap: { es: "«если» + presente (condición real) + principal СВ futuro «напишу».", en: "'если' + present (real condition) + main СВ future 'напишу'." } },
      { id: "l14-q32", difficulty: "hard", category: "subord", prompt: { es: "Traduce: «— ¿Por qué estudias ruso? — Porque me gusta Rusia.»", en: "Translate: '— Why do you study Russian? — Because I like Russia.'" }, answer: "— Почему ты учишь русский? — Потому что я люблю Россию.", accept: ["— Почему ты учишь русский? — Потому что я люблю Россию", "Почему ты учишь русский? — Потому что я люблю Россию", "Почему ты учишь русский? Потому что я люблю Россию."], trap: { es: "почему (pregunta) + потому что (respuesta); «Россию» acusativo.", en: "почему (question) + потому что (answer); 'Россию' accusative." } },
      { id: "l14-q33", difficulty: "hard", category: "routine", prompt: { es: "Traduce: «Cada mañana tomo té, por la tarde trabajo y por la noche descanso.» (rutina)", en: "Translate: 'Every morning I drink tea, in the afternoon I work and at night I rest.' (routine)" }, answer: "Каждое утро я пью чай, днём я работаю, а вечером я отдыхаю.", accept: ["Каждое утро я пью чай, днём я работаю, а вечером я отдыхаю", "Каждое утро я пью чай, днём я работаю, а вечером я отдыхаю."], trap: { es: "Todo presente habitual; каждое утро (neutro) + днём/вечером (instrumental puntual en rutina).", en: "All habitual present; каждое утро (neuter) + днём/вечером (punctual instrumental in routine)." } },
      { id: "l14-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras:", en: "Order the words:" }, answer: "Когда я отдыхаю, я обычно читаю книги по вечерам.", accept: ["Когда я отдыхаю, я обычно читаю книги по вечерам", "Когда я отдыхаю, я обычно читаю книги по вечерам.", "Я обычно читаю книги по вечерам, когда я отдыхаю"], words: ["Когда", "я", "отдыхаю", "я", "обычно", "читаю", "книги", "по", "вечерам"], trap: { es: "когда + presente; обычно + presente; по вечерам (dativo plural) al final.", en: "когда + present; обычно + present; по вечерам (dative plural) at the end." } },
      { id: "l14-q35", difficulty: "hard", category: "subord", prompt: { es: "Traduce: «Cuando descanso, suelo leer o ver la tele; si tengo tiempo, escribo cartas, porque me gusta escribir.»", en: "Translate: 'When I rest, I usually read or watch TV; if I have time, I write letters, because I like writing.'" }, answer: "Когда я отдыхаю, я обычно читаю или смотрю телевизор; если у меня есть время, я пишу письма, потому что я люблю писать.", accept: ["Когда я отдыхаю, я обычно читаю или смотрю телевизор; если у меня есть время, я пишу письма, потому что я люблю писать", "Когда я отдыхаю, я обычно читаю или смотрю телевизор; если у меня есть время, я пишу письма, потому что я люблю писать."], trap: { es: "когда + presente; обычно; если + presente; потому что + causa. Todo presente habitual.", en: "когда + present; обычно; если + present; потому что + cause. All habitual present." } },
    ],
  },
};
