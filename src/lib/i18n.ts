"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Lang = "es" | "en";

interface LangState {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
}

export const useLang = create<LangState>()(
  persist(
    (set) => ({
      lang: "es",
      setLang: (l) => set({ lang: l }),
      toggle: () => set((s) => ({ lang: s.lang === "es" ? "en" : "es" })),
    }),
    {
      name: "ruso-lang",
      skipHydration: true,
    }
  )
);

// ============================================================
//  DICCIONARIO DE STRINGS DE UI (es / en)
// ============================================================

export const UI = {
  // App general
  appTitle: { es: "Русский без проблем", en: "Russian Made Easy" },
  appSubtitle: {
    es: "Gramática rusa interactiva · casos, verbos y minijuegos",
    en: "Interactive Russian grammar · cases, verbs and mini-games",
  },
  siteName: {
    es: "Русский без проблем · Gramática rusa interactiva",
    en: "Russian Made Easy · Interactive Russian grammar",
  },
  siteDescription: {
    es: "Aprende ruso: los 6 casos, aspectos verbales НСВ/СВ, flashcards inteligentes con repetición espaciada, minijuegos de vocabulario, conjugación, ordenar oraciones y lectura. Todo con traducción al español.",
    en: "Learn Russian: the 6 cases, verb aspects НСВ/СВ, smart flashcards with spaced repetition, mini-games for vocabulary, conjugation, sentence ordering and reading. All with English translation.",
  },

  // Header
  streak: { es: "racha", en: "streak" },
  reviewed: { es: "repasadas", en: "reviewed" },
  switchTheme: { es: "Cambiar tema", en: "Toggle theme" },

  // Voice input (Fase 1 — speech recognition)
  voiceMode: { es: "Voz", en: "Voice" },
  voiceSpeak: { es: "Hablar", en: "Speak" },
  voiceListening: { es: "Escuchando…", en: "Listening…" },
  voiceReady: { es: "Listo", en: "Ready" },
  voiceSaid: { es: "Dijiste:", en: "You said:" },
  voiceTryAgain: { es: "Repetir", en: "Try again" },
  voiceNoMatch: { es: "No te escuché. Intenta de nuevo.", en: "I didn't hear you. Try again." },
  voiceNotSupported: { es: "Tu navegador no soporta voz. Usa Chrome o Edge.", en: "Your browser doesn't support voice. Use Chrome or Edge." },
  voiceCountdown: { es: "seg", en: "sec" },
  voiceHint: { es: "Pulsa y di la frase en ruso", en: "Press and say the phrase in Russian" },

  // Sidebar
  navHome: { es: "Inicio", en: "Home" },
  navTheory: { es: "Teoría", en: "Theory" },
  navFlashcards: { es: "Flashcards SRS", en: "SRS Flashcards" },
  navGames: { es: "Minijuegos", en: "Mini-games" },
  navReading: { es: "Lectura", en: "Reading" },
  recommended: { es: "Recomendado", en: "Recommended" },
  resetProgress: { es: "Reiniciar progreso", en: "Reset progress" },
  resetConfirm: {
    es: "¿Borrar todo tu progreso (flashcards, racha, récords)?",
    en: "Erase all your progress (flashcards, streak, records)?",
  },

  // Aspect theory nav
  navAspects: { es: "Aspectos НСВ / СВ", en: "Aspects НСВ / СВ" },

  // Advanced grammar nav
  navGrammar: { es: "Gramática", en: "Grammar" },
  navGrammarExam: { es: "ТРКИ · Экзамены", en: "ТРКИ · Exams" },
  navLearningPath: { es: "Ruta de aprendizaje", en: "Learning path" },
  learningPathTitle: { es: "Ruta de aprendizaje", en: "Learning path" },
  learningPathDesc: {
    es: "Recorre 15 etapas temáticas con 450 frases. Cada frase pasa por un ciclo de memoria fading: estudio, copia difuminada, copia muy difuminada, producción desde la traducción y dictado.",
    en: "Travel through 15 themed stages with 450 phrases. Each phrase goes through a fading memory cycle: study, blurred copy, very blurred, production from translation, and dictation.",
  },
  grammarExamTitle: { es: "ТРКИ · Экзамены", en: "ТРКИ · Exams" },
  grammarExamDesc: {
    es: "Симулятор официального государственного экзамена ТРКИ (СПбГУ). Формат, таймер и порог 66% — как на реальном экзамене. Уровни A1–B2, субтесты: Лексика.Грамматика, Чтение, Аудирование, Письмо, Говорение.",
    en: "Simulator of the official state TRKI exam (St. Petersburg State University). Format, timer and 66% threshold — as in the real exam. Levels A1–B2, subtests: Vocabulary.Grammar, Reading, Listening, Writing, Speaking.",
  },

  // Games nav
  gameAspect: { es: "Pares НСВ/СВ", en: "НСВ/СВ pairs" },
  gameVocab: { es: "Vocabulario por caso", en: "Vocabulary by case" },
  gameConjug: { es: "Conjugaciones", en: "Conjugations" },
  gameFill: { es: "Completar oraciones", en: "Fill in the blanks" },
  gameOrder: { es: "Ordenar oraciones", en: "Order sentences" },
  gameCase: { es: "¿Qué caso es?", en: "Which case is it?" },
  gameQuestion: { es: "¿A qué pregunta?", en: "Which question?" },
  gameQuestionForm: { es: "Formar Preguntas", en: "Form Questions" },
  gameMatch: { es: "Relacionar palabras", en: "Match words" },
  gameListening: { es: "Escucha y responde", en: "Listen and answer" },
  gameReadingComp: { es: "Comprensión lectora", en: "Reading comprehension" },
  gameNarrate: { es: "Narrar y contar", en: "Retell" },
  gameWrite: { es: "Escribir", en: "Write" },
  gameDescribe: { es: "Describir", en: "Describe" },
  gameDialogue: { es: "Diálogos", en: "Dialogues" },
  gamePicture: { es: "Señalar imágenes", en: "Picture match" },
  gameMotion: { es: "Verbos de movimiento", en: "Motion verbs" },
  gameAspectContext: { es: "Aspecto НСВ/СВ", en: "Aspect НСВ/СВ" },
  gameReflexive: { es: "Verbos reflexivos", en: "Reflexive verbs" },

  // Home
  heroBadge: { es: "Aprende ruso jugando", en: "Learn Russian by playing" },
  heroDesc: {
    es: "Domina los 6 casos rusos y los aspectos verbales НСВ / СВ con flashcards inteligentes de repetición espaciada, minijuegos y textos con traducción al español.",
    en: "Master the 6 Russian cases and the НСВ / СВ verb aspects with smart spaced repetition flashcards, mini-games and texts with English translation.",
  },
  startFlashcards: { es: "Empezar flashcards", en: "Start flashcards" },
  studyTheory: { es: "Estudiar teoría", en: "Study theory" },
  pending: { es: "pendientes", en: "due" },
  statStreak: { es: "Racha actual", en: "Current streak" },
  statBestStreak: { es: "Mejor racha", en: "Best streak" },
  statReviewed: { es: "Tarjetas repasadas", en: "Cards reviewed" },
  statAccuracy: { es: "Precisión", en: "Accuracy" },
  progressTitle: {
    es: "Tu progreso de memorización",
    en: "Your memorization progress",
  },
  progressDesc: {
    es: "tarjetas aprendidas",
    en: "cards learned",
  },
  of: { es: "de", en: "of" },
  todayDue: { es: "pendientes de repasar hoy", en: "due for review today" },
  start: { es: "Inicio", en: "Start" },
  mastery: { es: "Maestría", en: "Mastery" },

  // Home sections
  secTheoryTitle: { es: "Teoría de los 6 casos", en: "Theory of the 6 cases" },
  secTheoryDesc: {
    es: "Explicación clara de cada caso ruso con sus preguntas, terminaciones, verbos detonantes y ejemplos resaltados en rojo.",
    en: "Clear explanation of each Russian case with its questions, endings, trigger verbs and examples highlighted in red.",
  },
  secAspectsTitle: {
    es: "Aspectos verbales НСВ / СВ",
    en: "Verb aspects НСВ / СВ",
  },
  secAspectsDesc: {
    es: "Aprende la diferencia entre el aspecto imperfectivo y perfectivo, cómo se forman y cuándo se usan.",
    en: "Learn the difference between the imperfective and perfective aspect, how they are formed and when they are used.",
  },
  secFlashcardsTitle: {
    es: "Flashcards inteligentes (SRS)",
    en: "Smart flashcards (SRS)",
  },
  secFlashcardsDesc: {
    es: "Sistema de repetición espaciada tipo Anki: la app decide cuándo volver a preguntarte cada tarjeta según tu memoria.",
    en: "Anki-style spaced repetition system: the app decides when to ask you each card again based on your memory.",
  },
  secReadingTitle: {
    es: "Lectura con vocabulario",
    en: "Reading with vocabulary",
  },
  secReadingDesc: {
    es: "Textos cortos en ruso con traducción al español frase por frase y listas de vocabulario temático.",
    en: "Short Russian texts with English translation sentence by sentence and thematic vocabulary lists.",
  },
  gamesTitle: { es: "Minijuegos", en: "Mini-games" },
  gamesDesc: {
    es: "Practica lo aprendido con 8 minijuegos diferentes. Tu mejor puntuación se guarda automáticamente.",
    en: "Practice what you learned with 8 different mini-games. Your best score is saved automatically.",
  },
  phrasesTitle: {
    es: "Frases para empezar",
    en: "Phrases to start with",
  },
  viewTheory: { es: "Ver teoría completa", en: "View full theory" },

  // Aspects cards
  aspectsNSV: { es: "Imperfectivo", en: "Imperfective" },
  aspectsSV: { es: "Perfectivo", en: "Perfective" },
  aspectsIntro: {
    es: "En ruso, casi cada verbo tiene dos formas o «aspectos»: el imperfectivo (НСВ) y el perfectivo (СВ). No existe un equivalente directo en español; se entiende por el matiz de la acción.",
    en: "In Russian, almost every verb has two forms or «aspects»: the imperfective (НСВ) and the perfective (СВ). There is no direct equivalent in English; it is understood through the nuance of the action.",
  },
  aspectsNSVidea: {
    es: "Acción en proceso, repetida o sin resultado concreto.",
    en: "Action in progress, repeated or without a concrete result.",
  },
  aspectsSVidea: {
    es: "Acción completada, con resultado, realizada una vez.",
    en: "Completed action, with a result, performed once.",
  },
  aspectsNSVwhen1: {
    es: "¿Qué está haciendo / qué hacía? (proceso)",
    en: "What is he doing / what was he doing? (process)",
  },
  aspectsNSVwhen2: {
    es: "Acción habitual, repetida",
    en: "Habitual, repeated action",
  },
  aspectsNSVwhen3: {
    es: "Acción sin énfasis en el resultado",
    en: "Action without emphasis on the result",
  },
  aspectsSVwhen1: {
    es: "¿Qué hizo? (acción acabada)",
    en: "What did he do? (completed action)",
  },
  aspectsSVwhen2: {
    es: "Acción puntual, una sola vez",
    en: "Punctual action, a single time",
  },
  aspectsSVwhen3: {
    es: "Énfasis en el resultado obtenido",
    en: "Emphasis on the obtained result",
  },
  formationTitle: {
    es: "¿Cómo se forman los pares aspectuales?",
    en: "How are aspectual pairs formed?",
  },
  pairsTitle: {
    es: "Pares aspectuales y conjugaciones",
    en: "Aspectual pairs and conjugations",
  },
  pairsDesc: {
    es: "Compara el imperfectivo (НСВ) y el perfectivo (СВ) con sus conjugaciones en presente y futuro simple.",
    en: "Compare the imperfective (НСВ) and the perfective (СВ) with their conjugations in present and future simple.",
  },
  nsvLabel: { es: "Imperfectivo · proceso / repetición", en: "Imperfective · process / repetition" },
  svLabel: { es: "Perfectivo · resultado / una vez", en: "Perfective · result / once" },
  pronoun: { es: "Pronombre", en: "Pronoun" },
  form: { es: "Forma", en: "Form" },

  // Theory view
  caseOf: { es: "Caso", en: "Case" },
  of6: { es: "de 6", en: "of 6" },
  answersTo: { es: "Responde a", en: "Answers to" },
  tabUsos: { es: "Usos", en: "Uses" },
  tabEndings: { es: "Terminaciones", en: "Endings" },
  tabVerbs: { es: "Verbos", en: "Verbs" },
  tabExamples: { es: "Ejemplos", en: "Examples" },
  tabAdjectives: { es: "Adjetivos", en: "Adjectives" },
  tabPronouns: { es: "Pronombres", en: "Pronouns" },
  tabRules: { es: "Reglas", en: "Rules" },
  typeCol: { es: "Tipo", en: "Type" },
  singularCol: { es: "Singular", en: "Singular" },
  pluralCol: { es: "Plural", en: "Plural" },
  exampleCol: { es: "Ejemplo", en: "Example" },
  endingCol: { es: "Terminación", en: "Ending" },
  combinedCol: { es: "Combinado", en: "Combined" },
  pronounCol: { es: "Pronombre", en: "Pronoun" },
  formCol: { es: "Forma", en: "Form" },
  translationCol: { es: "Traducción", en: "Translation" },
  demonstrativeTitle: {
    es: "Pronombre demostrativo este",
    en: "Demonstrative pronoun este",
  },
  masculineLabel: { es: "Masculino", en: "Masculine" },
  feminineLabel: { es: "Femenino", en: "Feminine" },
  neuterLabel: { es: "Neutro", en: "Neuter" },
  pluralLabel: { es: "Plural", en: "Plural" },
  noteEnding: {
    es: "Las terminaciones en rojo indican el cambio respecto al nominativo. Algunas terminaciones pueden variar por reglas ortográficas.",
    en: "Endings in red indicate the change from the nominative. Some endings may vary due to spelling rules.",
  },
  noteAdjective: {
    es: "Las terminaciones de los adjetivos concuerdan en género, número y caso con el sustantivo. Las formas blandas (ий, яя, ее, ие) se usan tras consonantes blandas y después de к, г, х.",
    en: "Adjective endings agree with the noun in gender, number and case. Soft forms (ий, яя, ее, ие) are used after soft consonants and after к, г, х.",
  },
  triggerVerbsTitle: {
    es: "Verbos que rigen este caso",
    en: "Verbs that govern this case",
  },
  triggerPrepsTitle: {
    es: "Preposiciones que rigen este caso",
    en: "Prepositions that govern this case",
  },
  prevBtn: { es: "Anterior", en: "Previous" },
  nextBtn: { es: "Siguiente", en: "Next" },

  // Gender labels
  genderM: { es: "Masculino", en: "Masculine" },
  genderF: { es: "Femenino", en: "Feminine" },
  genderN: { es: "Neutro", en: "Neuter" },
  genderPl: { es: "Plural", en: "Plural" },

  // Flashcards
  flashcardsTitle: {
    es: "Flashcards inteligentes",
    en: "Smart flashcards",
  },
  flashcardsDesc: {
    es: "Repetición espaciada (SRS): la app decide cuándo volver a preguntarte según tu memoria.",
    en: "Spaced repetition (SRS): the app decides when to ask you again based on your memory.",
  },
  filterDue: { es: "Pendientes", en: "Due" },
  filterAll: { es: "Todas", en: "All" },
  filterVocab: { es: "Vocabulario", en: "Vocabulary" },
  filterForms: { es: "Formas declinadas", en: "Declined forms" },
  filterVerbs: { es: "Verbos НСВ/СВ", en: "НСВ/СВ verbs" },
  filterSentences: { es: "Frases", en: "Sentences" },
  cardOf: { es: "Tarjeta", en: "Card" },
  sessionScore: { es: "Sesión", en: "Session" },
  tapToFlip: { es: "Toca para ver la respuesta", en: "Tap to see the answer" },
  tapToFlipBack: { es: "Toca para volver", en: "Tap to flip back" },
  again: { es: "Otra vez", en: "Again" },
  hard: { es: "Difícil", en: "Hard" },
  good: { es: "Bien", en: "Good" },
  easy: { es: "Fácil", en: "Easy" },
  skip: { es: "Saltar", en: "Skip" },
  sessionComplete: { es: "¡Sesión completada!", en: "Session complete!" },
  sessionCompleteDesc: {
    es: "Has repasado",
    en: "You reviewed",
  },
  withHits: { es: "aciertos", en: "correct" },
  repeatSession: { es: "Repetir sesión", en: "Repeat session" },
  noCardsTitle: {
    es: "No hay tarjetas pendientes",
    en: "No cards due",
  },
  noCardsDesc: {
    es: "¡Felicidades! Has repasado todas las tarjetas de esta categoría. Vuelve más tarde o cambia el filtro.",
    en: "Congratulations! You have reviewed all cards in this category. Come back later or change the filter.",
  },
  reviewAll: { es: "Repasar todas", en: "Review all" },
  reps: { es: "Repeticiones", en: "Reps" },
  nextReview: { es: "Próxima", en: "Next" },
  today: { es: "hoy", en: "today" },
  tomorrow: { es: "mañana", en: "tomorrow" },
  inDays: { es: "en", en: "in" },
  days: { es: "días", en: "days" },

  // Type badges
  typeVocab: { es: "Vocabulario", en: "Vocabulary" },
  typeForm: { es: "Forma declinada", en: "Declined form" },
  typeVerb: { es: "Verbo НСВ/СВ", en: "НСВ/СВ verb" },
  typeSentence: { es: "Frase", en: "Sentence" },

  // Reading
  readingTitle: { es: "Lectura", en: "Reading" },
  readingDesc: {
    es: "Textos cortos en ruso con traducción frase por frase. Familiarízate con la lectura del alfabeto cirílico y los casos en contexto real.",
    en: "Short Russian texts with sentence-by-sentence translation. Get familiar with reading the Cyrillic alphabet and cases in real context.",
  },
  showTranslation: { es: "Mostrar traducción", en: "Show translation" },
  hideTranslation: { es: "Ocultar traducción", en: "Hide translation" },
  showVocab: { es: "Mostrar vocabulario", en: "Show vocabulary" },
  hideVocab: { es: "Ocultar vocabulario", en: "Hide vocabulary" },
  textVocabTitle: {
    es: "Vocabulario del texto",
    en: "Text vocabulary",
  },
  textLabel: { es: "Texto", en: "Text" },
  readingBadge: { es: "Lectura", en: "Reading" },

  // Games
  questionOf: { es: "Pregunta", en: "Question" },
  of2: { es: "de", en: "of" },
  hits: { es: "Aciertos", en: "Correct" },
  restart: { es: "Reiniciar", en: "Restart" },
  record: { es: "Récord", en: "Best" },
  plays: { es: "jugadas", en: "plays" },
  best: { es: "Mejor", en: "Best" },
  loading: { es: "Cargando…", en: "Loading…" },
  check: { es: "Comprobar", en: "Check" },
  empty: { es: "Vaciar", en: "Clear" },
  continue: { es: "Continuar", en: "Continue" },
  correct2: { es: "Correcto", en: "Correct" },

  // Game results
  excellent: { es: "¡Excelente!", en: "Excellent!" },
  wellDone: { es: "¡Bien hecho!", en: "Well done!" },
  keepPracticing: { es: "Sigue practicando", en: "Keep practicing" },
  review: { es: "¡A repasar!", en: "Review time!" },
  excellentDesc: {
    es: "Dominas el tema. Prueba con otro juego o sube el nivel.",
    en: "You master the topic. Try another game or raise the level.",
  },
  wellDoneDesc: {
    es: "Vas por buen camino, repasa las que fallaste.",
    en: "You're on the right track, review the ones you missed.",
  },
  keepPracticingDesc: {
    es: "Vas mejorando, repasa la teoría y vuelve a intentarlo.",
    en: "You're improving, review the theory and try again.",
  },
  reviewDesc: {
    es: "Te conviene repasar la teoría antes de seguir.",
    en: "You should review the theory before continuing.",
  },
  playAgain: { es: "Jugar otra vez", en: "Play again" },
  of3: { es: "de", en: "of" },
  hits2: { es: "aciertos", en: "correct" },

  // Vocab game
  vocabTitle: {
    es: "Vocabulario por caso",
    en: "Vocabulary by case",
  },
  vocabDesc: {
    es: "Elige la forma correcta del sustantivo en el caso indicado.",
    en: "Choose the correct form of the noun in the indicated case.",
  },
  dictForm: { es: "Forma del diccionario (nominativo):", en: "Dictionary form (nominative):" },
  howSayIn: { es: "¿Cómo se dice en", en: "How do you say it in" },
  vocabFeedbackTip: {
    es: "Consejo: repasa la pestaña «Terminaciones» de cada caso en la sección de Teoría.",
    en: "Tip: review the «Endings» tab of each case in the Theory section.",
  },

  // Conjug game
  conjugTitle: { es: "Conjugaciones", en: "Conjugations" },
  conjugDesc: {
    es: "Completa la conjugación del verbo en presente (НСВ) o futuro simple (СВ).",
    en: "Complete the conjugation of the verb in present (НСВ) or future simple (СВ).",
  },
  verbLabel: { es: "Verbo:", en: "Verb:" },
  conjugatedWith: {
    es: "Conjugado con el pronombre:",
    en: "Conjugated with pronoun:",
  },
  chooseForm: {
    es: "Elige la forma correcta del verbo:",
    en: "Choose the correct form of the verb:",
  },
  conjugFeedback: {
    es: "Consejo: aprende los verbos НСВ / СВ en pares. La mayoría de verbos en -ать son regulares (1ª conjugación).",
    en: "Tip: learn НСВ / СВ verbs in pairs. Most -ать verbs are regular (1st conjugation).",
  },

  // Fill blank
  fillTitle: { es: "Completar oraciones", en: "Fill in the blanks" },
  fillDesc: {
    es: "Elige la forma declinada correcta para completar la oración.",
    en: "Choose the correct declined form to complete the sentence.",
  },
  nominativeHint: {
    es: "Nominativo:",
    en: "Nominative:",
  },
  answerQ: { es: "Respuesta:", en: "Answer:" },
  fillFeedback: {
    es: "Consejo: identifica primero qué palabra rige el caso (verbo, preposición, construcción) y luego aplica la terminación.",
    en: "Tip: first identify which word governs the case (verb, preposition, construction) and then apply the ending.",
  },

  // Order game
  orderTitle: { es: "Ordenar oraciones", en: "Order sentences" },
  orderDesc: {
    es: "Coloca las palabras en el orden correcto para formar la oración.",
    en: "Place the words in the correct order to form the sentence.",
  },
  translation: { es: "Traducción:", en: "Translation:" },
  caseLabel: { es: "Caso:", en: "Case:" },
  placeHere: {
    es: "Toca las palabras de abajo para colocarlas aquí en orden…",
    en: "Tap the words below to place them here in order…",
  },
  orderFeedback: {
    es: "Consejo: en ruso el orden SVO (Sujeto-Verbo-Objeto) es el más neutro, pero es flexible: el énfasis cambia según el orden.",
    en: "Tip: in Russian the SVO (Subject-Verb-Object) order is the most neutral, but it is flexible: emphasis changes with order.",
  },

  // Case game
  caseGameTitle: { es: "¿Qué caso es?", en: "Which case is it?" },
  caseGameDesc: {
    es: "Lee la oración y decide a qué caso gramatical pertenece la palabra resaltada.",
    en: "Read the sentence and decide which grammatical case the highlighted word belongs to.",
  },
  whichCase: {
    es: "¿A qué caso gramatical pertenece la palabra resaltada?",
    en: "Which grammatical case does the highlighted word belong to?",
  },

  // Question game
  questionGameTitle: {
    es: "¿A qué pregunta responde?",
    en: "Which question does it answer?",
  },
  questionGameDesc: {
    es: "Cada caso responde a una pregunta: ¿Кто? ¿Что? ¿Кому? ¿С кем? Decide cuál.",
    en: "Each case answers a question: Кто? Что? Кому? С кем? Decide which.",
  },
  whichQuestion: {
    es: "¿A qué pregunta responde la palabra resaltada?",
    en: "Which question does the highlighted word answer?",
  },
  questionFeedback: {
    es: "Consejo: memoriza las preguntas de cada caso (¿Кто? ¿Что? = nominativo / acusativo animado, ¿Кому? = dativo, ¿С кем? = instrumental…).",
    en: "Tip: memorize the questions of each case (Кто? Что? = nominative / animate accusative, Кому? = dative, С кем? = instrumental…).",
  },

  // Question formation game (Formar Preguntas)
  questionFormTitle: {
    es: "Formar Preguntas",
    en: "Form Questions",
  },
  questionFormDesc: {
    es: "A partir de la respuesta, forma la pregunta correcta ordenando las palabras (o escribiéndola en ruso).",
    en: "From the answer, form the correct question by arranging the words (or typing it in Russian).",
  },
  questionFormFeedback: {
    es: "Consejo: observa qué información de la respuesta falta en la pregunta (lugar, tiempo, persona, objeto) y usa la pregunta correspondiente (Где? Когда? Кто? Что? Куда?…).",
    en: "Tip: notice which information from the answer is missing in the question (place, time, person, object) and use the matching question word (Где? Когда? Кто? Что? Куда?…).",
  },

  // Match game
  matchTitle: { es: "Relacionar palabras", en: "Match words" },
  matchDesc: {
    es: "Empareja cada palabra rusa con su traducción.",
    en: "Match each Russian word with its translation.",
  },
  round: { es: "Ronda", en: "Round" },
  of4: { es: "de", en: "of" },
  matched: { es: "emparejados", en: "matched" },
  selectStart: {
    es: "Toca una palabra rusa para empezar a emparejar.",
    en: "Tap a Russian word to start matching.",
  },
  selected: { es: "Has seleccionado", en: "You selected" },
  tapTranslation: {
    es: "Ahora toca su traducción.",
    en: "Now tap its translation.",
  },
  roundComplete: {
    es: "¡Ronda completada! Has acertado",
    en: "Round complete! You got",
  },
  words: { es: "palabras", en: "words" },
  nextRound: { es: "Siguiente ronda", en: "Next round" },
  seeResults: { es: "Ver resultados", en: "See results" },
  matchFeedback: {
    es: "Hiciste",
    en: "You made",
  },
  attempts: { es: "intentos", en: "attempts" },
  attemptsTotal: {
    es: "en total. Cuantos menos intentos, mejor. Pregunta todas las tarjetas del nominativo hasta que las domines.",
    en: "total. The fewer attempts, the better. Drill all the nominative cards until you master them.",
  },

  // Aspect game
  aspectGameTitle: {
    es: "Pares aspectuales НСВ / СВ",
    en: "Aspectual pairs НСВ / СВ",
  },
  aspectGameDesc: {
    es: "Dado un verbo, elige su pareja aspectual (la otra forma del mismo verbo).",
    en: "Given a verb, choose its aspectual partner (the other form of the same verb).",
  },
  verbGiven: { es: "Verbo dado:", en: "Given verb:" },
  whichPartner: {
    es: "¿Cuál es su pareja en",
    en: "Which is its partner in",
  },
  aspectFeedback: {
    es: "Consejo: los pares aspectuales se forman con prefijos (на-, вы-, по-…), sufijos (-ну-, -и-) o son supletivos (разные корни: говорить/сказать, брать/взять).",
    en: "Tip: aspectual pairs are formed with prefixes (на-, вы-, по-…), suffixes (-ну-, -и-) or are suppletive (different roots: говорить/сказать, брать/взять).",
  },

  // Footer
  footer: {
    es: "Русский без проблем · gramática rusa interactiva · todos los ejemplos con traducción al español",
    en: "Russian Made Easy · interactive Russian grammar · all examples with English translation",
  },

  // Time
  morning: { es: "mañana", en: "morning" },
  afternoon: { es: "día", en: "afternoon" },
  evening: { es: "noche", en: "evening" },
  night: { es: "noche", en: "night" },

  // Categories
  catPersonas: { es: "Personas", en: "People" },
  catEstudio: { es: "Estudio", en: "Study" },
  catLugares: { es: "Lugares", en: "Places" },
  catComida: { es: "Comida", en: "Food" },
  catTiempo: { es: "Tiempo", en: "Time" },
  catProfesiones: { es: "Profesiones", en: "Professions" },
  catFamilia: { es: "Familia", en: "Family" },
  catTransporte: { es: "Transporte", en: "Transport" },
  catAnimales: { es: "Animales", en: "Animals" },

  // Translation toggle
  toggleTranslations: { es: "Subtítulos", en: "Subtitles" },
  translationsOn: { es: "Subtítulos ON", en: "Subtitles ON" },
  translationsOff: { es: "Subtítulos OFF", en: "Subtitles OFF" },

  // Input mode toggle
  toggleInputMode: { es: "Modo", en: "Mode" },
  inputModeOptions: { es: "Opciones", en: "Options" },
  inputModeTyping: { es: "Escritura", en: "Typing" },
  inputModeVoice: { es: "Voz", en: "Voice" },
  typeAnswer: { es: "Escribe tu respuesta…", en: "Type your answer…" },
  typingChallenge: { es: "Desafío de escritura", en: "Typing challenge" },
  typeTheWord: { es: "Escribe la palabra en ruso:", en: "Type the word in Russian:" },
  typeTheWordHint: { es: "Ya la acertaste antes — demuestra que la recuerdas", en: "You got it right before — prove you remember it" },

  // Mistakes section
  navMistakes: { es: "Mis errores", en: "My mistakes" },
  mistakesTitle: { es: "Mis errores", en: "My mistakes" },
  mistakesDesc: {
    es: "Aquí se guardan todas las preguntas que has fallado. Practícalas de nuevo para no volver a equivocarte (active recall).",
    en: "All the questions you got wrong are saved here. Practice them again to avoid making the same mistakes (active recall).",
  },
  noMistakes: { es: "¡Sin errores! Sigue practicando.", en: "No mistakes! Keep practicing." },
  noMistakesDesc: {
    es: "Cuando falles en algún minijuego, los errores aparecerán aquí para que los repases.",
    en: "When you get something wrong in a mini-game, mistakes will appear here for review.",
  },
  practiceMistakes: { es: "Practicar errores", en: "Practice mistakes" },
  clearMistakes: { es: "Borrar errores", en: "Clear mistakes" },
  clearReviewed: { es: "Borrar repasados", en: "Clear reviewed" },
  mistakeCount: { es: "errores", en: "mistakes" },
  yourAnswer: { es: "Tu respuesta", en: "Your answer" },
  correctAnswer2: { es: "Respuesta correcta", en: "Correct answer" },
  reviewedMistake: { es: "repasado", en: "reviewed" },
  pending2: { es: "pendiente", en: "pending" },

  // Spelling game
  navSpelling: { es: "Ortografía", en: "Spelling" },
  spellingTitle: { es: "Ortografía y escritura", en: "Spelling & writing" },
  spellingDesc: {
    es: "Escribe la palabra rusa correctamente. Aprende a deletrear en cirílico.",
    en: "Type the Russian word correctly. Learn to spell in Cyrillic.",
  },
  typeWord: { es: "Escribe la palabra:", en: "Type the word:" },
  typeHere: { es: "Escribe aquí…", en: "Type here…" },
  check2: { es: "Comprobar", en: "Check" },
  hint2: { es: "Pista", en: "Hint" },
  showAnswer: { es: "Mostrar respuesta", en: "Show answer" },
  correct3: { es: "¡Correcto!", en: "Correct!" },
  incorrect2: { es: "Incorrecto", en: "Incorrect" },
  spellingFeedback: {
    es: "Consejo: aprende el alfabeto cirílico y practica escribir cada letra a mano.",
    en: "Tip: learn the Cyrillic alphabet and practice writing each letter by hand.",
  },
  lettersHint: { es: "letras", en: "letters" },
  revealLetter: { es: "Revelar letra", en: "Reveal letter" },

  // Red Kalinka exercises
  navExercises: { es: "Ejercicios Red Kalinka", en: "Red Kalinka exercises" },
  exercisesTitle: { es: "Ejercicios de casos · Red Kalinka", en: "Case exercises · Red Kalinka" },
  exercisesDesc: {
    es: "Cientos de ejercicios extraídos de los libros de Red Kalinka (A1-A2 y B1-B2). Practica cada caso con ejercicios graduados.",
    en: "Hundreds of exercises from Red Kalinka books (A1-A2 and B1-B2). Practice each case with graded exercises.",
  },
  levelA1A2: { es: "A1-A2 · Principiante", en: "A1-A2 · Beginner" },
  levelB1B2: { es: "B1-B2 · Intermedio", en: "B1-B2 · Intermediate" },
  exerciseOf: { es: "Ejercicio", en: "Exercise" },
  fillBlank2: { es: "Completa el hueco:", en: "Fill the blank:" },
} as const;

export type UIKey = keyof typeof UI;

// Helper: get UI string in current language
export function t(key: UIKey, lang: Lang): string {
  return UI[key][lang];
}
