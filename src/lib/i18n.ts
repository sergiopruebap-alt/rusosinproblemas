"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DictadoFocusKey } from "./dictado-corpus-types";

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
  voiceRequesting: { es: "Pidiendo permiso para el micrófono…", en: "Requesting microphone permission…" },
  voiceReady: { es: "Listo", en: "Ready" },
  voiceSaid: { es: "Dijiste:", en: "You said:" },
  voiceTryAgain: { es: "Repetir", en: "Try again" },
  voiceNoMatch: { es: "No te escuché. Intenta de nuevo.", en: "I didn't hear you. Try again." },
  voiceNotSupported: { es: "Tu navegador no soporta voz. Usa Chrome o Edge.", en: "Your browser doesn't support voice. Use Chrome or Edge." },
  voicePermissionDeniedTitle: { es: "Micrófono bloqueado", en: "Microphone blocked" },
  voicePermissionDenied: {
    es: "Este sitio no tiene permiso para usar el micrófono. Pulsa el icono de candado o micrófono en la barra de direcciones, permite el micrófono y recarga la página. En la app de escritorio, abre el proyecto en Chrome o Edge.",
    en: "This site is not allowed to use the microphone. Click the lock or microphone icon in the address bar, allow the microphone and reload the page. In the desktop app, open the project in Chrome or Edge.",
  },
  voicePermissionRetry: { es: "Comprobar de nuevo", en: "Check again" },
  voicePermissionReload: { es: "Recargar página", en: "Reload page" },
  voiceNoMicrophone: { es: "No se encontró un micrófono conectado.", en: "No microphone was found." },
  voiceMicBusy: { es: "No se pudo abrir el micrófono. Puede estar en uso por otra aplicación.", en: "Could not open the microphone. Another app may be using it." },
  voiceNetworkError: { es: "El reconocimiento de voz no pudo conectar con el servicio. Revisa tu conexión o usa Chrome/Edge.", en: "Speech recognition could not reach the service. Check your connection or use Chrome/Edge." },
  voiceAudioCapture: { es: "No se pudo capturar audio del micrófono.", en: "Could not capture audio from the microphone." },
  voiceErrorGeneric: { es: "No se pudo iniciar el reconocimiento de voz. Intenta de nuevo.", en: "Could not start speech recognition. Try again." },
  voiceStartTimeout: {
    es: "El navegador no inició el reconocimiento de voz. Usa Chrome o Edge, o marca la frase manualmente.",
    en: "The browser did not start speech recognition. Use Chrome or Edge, or mark the phrase manually.",
  },
  voiceSelfAssess: { es: "He dicho la frase", en: "I said the phrase" },
  voiceSelfAssessHint: {
    es: "¿El micrófono no funciona? Marca la tarea como hecha y continúa practicando.",
    en: "Microphone not working? Mark the task as done and keep practicing.",
  },
  voiceSelfAssessDone: { es: "Autoevaluación registrada", en: "Self-assessment recorded" },
  voiceSelfAssessDoneHint: {
    es: "Has marcado esta frase como dicha. No se usó el micrófono.",
    en: "You marked this phrase as said. The microphone was not used.",
  },
  voiceCountdown: { es: "seg", en: "sec" },
  voiceHint: { es: "Pulsa y di la frase en ruso", en: "Press and say the phrase in Russian" },

  // Sidebar
  navHome: { es: "Inicio", en: "Home" },
  navTheory: { es: "Teoría", en: "Theory" },
  navFlashcards: { es: "Flashcards SRS", en: "SRS Flashcards" },
  navGames: { es: "Minijuegos", en: "Mini-games" },
  navMenu: { es: "Menú", en: "Menu" },
  navClose: { es: "Cerrar menú", en: "Close menu" },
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
  navDictado: { es: "Dictado", en: "Dictation" },
  navEscucha: { es: "Escucha", en: "Listening" },
  navLectura: { es: "Lectura", en: "Reading" },
  navFlashcard: { es: "Flashcard", en: "Flashcard" },

  // Escucha
  escuchaTitle: { es: "Escucha", en: "Listening" },
  escuchaSubtitle: {
    es: "Comprende audios rusos reales. Escucha completo, elige entre cinco opciones y aprende la trampa.",
    en: "Understand real Russian audio. Listen to the end, choose among five options and learn the trap."
  },
  escuchaSessionOnly: {
    es: "Progreso solo de sesión: se reinicia al salir o recargar.",
    en: "Session-only progress: it resets when you leave or reload."
  },
  escuchaLevel: { es: "Nivel", en: "Level" },
  escuchaContext: { es: "Contexto", en: "Context" },
  escuchaContexts: { es: "Contextos", en: "Contexts" },
  escuchaLocked: { es: "Bloqueado", en: "Locked" },
  escuchaUnlockHint: {
    es: "Se abre al superar el 80 % del contexto anterior.",
    en: "Opens after reaching 80% in the previous context."
  },
  escuchaListen: { es: "Escuchar", en: "Listen" },
  escuchaReplay: { es: "Repetir audio", en: "Replay audio" },
  escuchaPlaying: { es: "Reproduciendo…", en: "Playing…" },
  escuchaPlayFirst: {
    es: "Escucha el audio completo antes de responder.",
    en: "Listen to the whole audio before answering."
  },
  escuchaStory: { es: "Historia", en: "Story" },
  escuchaStoryHelp: {
    es: "Escucha la historia completa o un fragmento. Las preguntas se abren cuando termina toda la historia.",
    en: "Play the whole story or a single segment. Questions open when the whole story ends."
  },
  escuchaStoryHelpV3: {
    es: "Un solo relato: el narrador cuenta qué pasa y los personajes hablan en diálogos breves. El audio va en seis tramos con pausas para elegir paráfrasis; al final llegan doce preguntas.",
    en: "One continuous story: the narrator tells what happens and the characters speak in brief dialogues. The audio comes in six stretches with pauses to choose a paraphrase, followed by twelve final questions."
  },
  escuchaPlayStory: { es: "Escuchar historia completa", en: "Play full story" },
  escuchaPlayingStory: { es: "Reproduciendo historia…", en: "Playing story…" },
  escuchaSegmentsHeard: { es: "Fragmentos escuchados", en: "Segments heard" },
  escuchaSegment: { es: "Fragmento", en: "Segment" },
  escuchaSegments: { es: "Fragmentos", en: "Segments" },
  escuchaStoryReady: { es: "Historia escuchada", en: "Story completed" },
  escuchaResetStory: { es: "Reiniciar escucha", en: "Reset listening" },
  escuchaQuestion: { es: "Pregunta", en: "Question" },
  escuchaParaphraseInstruction: {
    es: "Ahora elige",
    en: "Now choose"
  },
  escuchaPlayStoryFirst: {
    es: "Escucha la historia completa antes de responder.",
    en: "Listen to the whole story before answering."
  },
  escuchaTextLater: {
    es: "El texto de los fragmentos aparece al terminar la historia.",
    en: "Segment text appears when the story ends."
  },
  escuchaAudioError: {
    es: "No se pudo reproducir una voz rusa. Prueba otra voz o vuelve a intentarlo.",
    en: "A Russian voice could not be played. Try another voice or try again."
  },
  escuchaCorrect: { es: "Correcto", en: "Correct" },
  escuchaIncorrect: { es: "Incorrecto", en: "Incorrect" },
  escuchaCorrectAnswer: { es: "Respuesta correcta", en: "Correct answer" },
  escuchaWhyWrong: { es: "Por qué falla", en: "Why it is wrong" },
  escuchaContinue: { es: "Continuar", en: "Continue" },
  escuchaNextContext: { es: "Siguiente contexto", en: "Next context" },
  escuchaRepeatContext: { es: "Repetir contexto", en: "Repeat context" },
  escuchaContextPassed: { es: "Contexto superado", en: "Context passed" },
  escuchaContextPending: { es: "Sigue practicando", en: "Keep practising" },
  escuchaProgress: { es: "Progreso", en: "Progress" },
  escuchaAnswered: { es: "Respondidas", en: "Answered" },
  escuchaHits: { es: "Aciertos", en: "Correct" },
  escuchaNonOfficial: { es: "Contenido adaptado, no oficial", en: "Adapted content, not official" },
  escuchaVoice: { es: "Voz", en: "Voice" },
  escuchaVoiceGoogle: { es: "Google · femenina", en: "Google · female" },
  escuchaVoiceDmitry: { es: "Microsoft Edge · Dmitry ♂", en: "Microsoft Edge · Dmitry (male)" },
  escuchaVoiceSvetlana: { es: "Microsoft Edge · Svetlana ♀", en: "Microsoft Edge · Svetlana (female)" },
  escuchaVoiceMaxim: { es: "Amazon Polly · Maxim ♂", en: "Amazon Polly · Maxim (male)" },
  escuchaVoiceTatyana: { es: "Amazon Polly · Tatyana ♀", en: "Amazon Polly · Tatyana (female)" },
  escuchaVoiceHint: {
    es: "Todas son rusas y gratuitas. Para voz masculina elige Dmitry (neural) o Maxim; los proveedores no controlan la velocidad.",
    en: "All are Russian and free. Choose Dmitry (neural) or Maxim for the male voice; the providers do not control speed."
  },
  escuchaPart: { es: "Parte", en: "Part" },
  escuchaFinalQuestion: { es: "Pregunta final", en: "Final question" },
  escuchaOption: { es: "Opción", en: "Option" },
  escuchaListenOption: { es: "Escuchar opción", en: "Listen to option" },
  escuchaLoading: { es: "Cargando audio…", en: "Loading audio…" },
  escuchaReady: { es: "Listo", en: "Ready" },
  escuchaYourAnswer: { es: "Tu respuesta", en: "Your answer" },
  escuchaNotChosen: { es: "No elegida", en: "Not chosen" },
  escuchaPartNext: { es: "Siguiente", en: "Next" },
  escuchaPartDone: { es: "Respondida", en: "Answered" },
  escuchaConfirmChoice: { es: "Confirmar respuesta", en: "Confirm answer" },
  escuchaChoiceSelected: {
    es: "Opción escuchada. Confirma cuando decidas tu respuesta final.",
    en: "Option heard. Confirm when you decide your final answer."
  },
  escuchaWaitingChoice: {
    es: "Escucha una opción para poder confirmar.",
    en: "Listen to an option before confirming."
  },
  escuchaRetryVoice: { es: "Reintentar voz", en: "Retry voice" },
  escuchaTextAvailable: {
    es: "Texto disponible tras responder.",
    en: "Text available after answering."
  },
  escuchaNewAttempt: { es: "Nuevo intento", en: "New attempt" },
  escuchaNewAttemptHint: {
    es: "Borra la nota de este contexto en memoria.",
    en: "Clears this context score in memory."
  },
  escuchaPracticeMode: { es: "Modo práctica", en: "Practice mode" },
  escuchaPracticeHint: {
    es: "Muestra la transcripción antes de responder. No cuenta nota.",
    en: "Shows the transcript before answering. It does not count toward the score."
  },
  escuchaAudioErrorV3: {
    es: "No se pudo sintetizar la voz asignada. Reintentar voz no cambia la nota.",
    en: "The assigned voice could not be synthesised. Retrying the voice does not change the score."
  },
  escuchaPlayPartFirst: {
    es: "Escucha la parte completa antes de abrir las opciones.",
    en: "Listen to the whole part before opening the options."
  },
  escuchaPlayQuestionFirst: {
    es: "Escucha la pregunta antes de abrir las opciones.",
    en: "Listen to the question before opening the options."
  },
  escuchaGateHint: {
    es: "18 respondidas y 15 aciertos; permites 3 fallos.",
    en: "18 answered and 15 correct; you may miss 3."
  },
  escuchaGateHintGeneric: {
    es: "Responde todo y acierta al menos el 80 %.",
    en: "Answer everything and score at least 80%."
  },
  escuchaTranscript: { es: "Transcripción", en: "Transcript" },
  escuchaStoryTranscript: {
    es: "Relato · texto continuo",
    en: "Story · continuous text"
  },
  escuchaExercise: { es: "Ejercicio", en: "Exercise" },
  escuchaOf: { es: "de", en: "of" },
  escuchaDone: { es: "Bloque completado", en: "Block completed" },
  escuchaRestart: { es: "Reiniciar sesión", en: "Restart session" },
  escuchaLevelDone: { es: "Nivel completado", en: "Level completed" },
  escuchaBackToContexts: { es: "Ver contextos", en: "View contexts" },

  // Lectura
  lecturaTitle: { es: "Lectura · biografías", en: "Reading · biographies" },
  lecturaIntro: {
    es: "Textos completos de «Дорога в Россию» y «Спутник». Lee el texto ordenado, confirma que lo terminaste y responde 18 preguntas: comprensión, inferencia y evidencia.",
    en: "Complete texts from “Дорога в Россию” and “Спутник”. Read the ordered text, confirm you finished it, and answer 18 questions: comprehension, inference and evidence."
  },
  lecturaLevel: { es: "Nivel", en: "Level" },
  lecturaCatalog: { es: "Textos", en: "Texts" },
  lecturaLocked: { es: "Bloqueado", en: "Locked" },
  lecturaStart: { es: "Leer texto", en: "Read text" },
  lecturaContinue: { es: "Continuar", en: "Continue" },
  lecturaRepeat: { es: "Repetir", en: "Repeat" },
  lecturaReadConfirm: {
    es: "Ya leí el texto · empezar preguntas",
    en: "I finished reading · start questions"
  },
  lecturaReadingDone: {
    es: "El texto se oculta al confirmar. Las preguntas aparecen una por una.",
    en: "The text is hidden once confirmed. Questions appear one at a time."
  },
  lecturaBackToCatalog: { es: "Volver a textos", en: "Back to texts" },
  lecturaSource: { es: "Fuente", en: "Source" },
  lecturaOpenSource: { es: "Abrir original", en: "Open original" },
  lecturaQuestion: { es: "Pregunta", en: "Question" },
  lecturaOf: { es: "de", en: "of" },
  lecturaPhaseDirect: {
    es: "Comprensión directa",
    en: "Direct comprehension"
  },
  lecturaPhaseInference: { es: "Inferencia y criterio", en: "Inference and judgement" },
  lecturaPhaseEvidence: { es: "Evidencia del texto", en: "Text evidence" },
  lecturaChooseOption: {
    es: "Elige la opción que responda mejor. Después verás el análisis de las cinco.",
    en: "Choose the best answer. You will then see an analysis of all five options."
  },
  lecturaOption: { es: "Opción", en: "Option" },
  lecturaCorrect: { es: "Correcto", en: "Correct" },
  lecturaIncorrect: { es: "No es correcto", en: "Not correct" },
  lecturaCorrectAnswer: { es: "Respuesta correcta", en: "Correct answer" },
  lecturaYourAnswer: { es: "Tu respuesta", en: "Your answer" },
  lecturaAnalysis: { es: "Análisis de opciones", en: "Option analysis" },
  lecturaEvidence: { es: "Dato que la justifica", en: "Supporting fact" },
  lecturaParagraph: { es: "Párrafo", en: "Paragraph" },
  lecturaNextQuestion: { es: "Siguiente pregunta", en: "Next question" },
  lecturaSeeResults: { es: "Ver resultado", en: "See result" },
  lecturaResult: { es: "Resultado", en: "Result" },
  lecturaPassed: { es: "Texto superado", en: "Text passed" },
  lecturaPending: { es: "Sigue practicando", en: "Keep practising" },
  lecturaScore: { es: "Aciertos", en: "Correct" },
  lecturaAnswered: { es: "Respondidas", en: "Answered" },
  lecturaNextContext: { es: "Siguiente texto", en: "Next text" },
  lecturaGateHint: {
    es: "18 respondidas y 15 aciertos; permites 3 fallos.",
    en: "18 answered and 15 correct; you may miss 3."
  },
  lecturaNonOfficial: {
    es: "Adaptación didáctica; no es texto oficial ni transcripción literal.",
    en: "Teaching adaptation; not official text or a literal transcript."
  },
  lecturaRestartSession: { es: "Reiniciar sesión", en: "Restart session" },
  lecturaNoReadYet: {
    es: "Confirma primero que terminaste de leer el texto.",
    en: "Confirm first that you finished reading the text."
  },
  // Flashcard borrador (vocabulario completo + verbos por frecuencia)
  flashDraftTitle: { es: "Flashcard · vocabulario en contexto", en: "Flashcard · vocabulary in context" },
  flashDraftIntro: {
    es: "Vocabulario completo de los libros por nivel y capítulo, con todos los usos de cada palabra en ruso. La subcategoría de verbos sigue la lista de frecuencia del PDF «Глаголы».",
    en: "Complete vocabulary from the textbooks by level and chapter, with every use of each word in Russian. The verb subcategory follows the frequency list in the “Глаголы” PDF."
  },
  flashDraftPilot: { es: "Piloto: Урок 1–3 y verbos 1–100", en: "Pilot: Lessons 1–3 and verbs 1–100" },
  flashDraftTabVocab: { es: "Vocabulario por capítulo", en: "Vocabulary by chapter" },
  flashDraftTabVerbs: { es: "Verbos por frecuencia", en: "Verbs by frequency" },
  flashDraftVocabIntro: {
    es: "Cada entrada muestra la forma literal del capítulo, su lema y varios sentidos. Los ejemplos en ruso proceden del libro o se han redactado para aclarar un matiz.",
    en: "Each entry shows the literal form from the chapter, its lemma and several senses. Russian examples come from the book or were written to clarify a nuance."
  },
  flashDraftVerbsIntro: {
    es: "Los verbos avanzan por rango de uso, no por nivel. Cada tarjeta indica el aspecto, las formas más usadas y ejemplos en contexto.",
    en: "Verbs advance by usage rank, not by level. Each card shows the aspect, the most common forms and examples in context."
  },
  flashDraftLevel: { es: "Nivel", en: "Level" },
  flashDraftGenderM: { es: "masculino", en: "masculine" },
  flashDraftGenderF: { es: "femenino", en: "feminine" },
  flashDraftGenderN: { es: "neutro", en: "neuter" },
  flashDraftGenderPl: { es: "plural", en: "plural" },
  flashDraftRange: { es: "Rango", en: "Range" },
  flashDraftCards: { es: "tarjetas", en: "cards" },
  flashDraftVerbsLabel: { es: "verbos", en: "verbs" },
  flashDraftOf: { es: "de", en: "of" },
  flashDraftFlip: { es: "Girar y ver traducción", en: "Flip to translation" },
  flashDraftFlipHint: {
    es: "Gira la tarjeta para ver la traducción.",
    en: "Flip the card to see the translation."
  },
  flashDraftTranslation: { es: "Traducción", en: "Translation" },
  flashDraftDetails: { es: "Detalles", en: "Details" },
  flashDraftBackToRussian: { es: "Volver al ruso", en: "Back to Russian" },
  flashDraftPrevious: { es: "Anterior", en: "Previous" },
  flashDraftNext: { es: "Siguiente", en: "Next" },
  flashDraftSense: { es: "Uso", en: "Sense" },
  flashDraftUsage: { es: "Cómo se usa", en: "How it's used" },
  flashDraftUsageGeneral: { es: "Fórmula general", en: "General pattern" },
  flashDraftUsagePatterns: { es: "Aplicaciones", en: "Applications" },
  flashDraftUsageDetails: { es: "En detalle", en: "In detail" },
  flashDraftUsageContext: { es: "En contexto", en: "In context" },
  flashDraftUsageNote: { es: "Ojo", en: "Note" },
  flashDraftExample: { es: "Ejemplo", en: "Example" },
  flashDraftAspect: { es: "Aspecto", en: "Aspect" },
  flashDraftConjugations: { es: "Formas más usadas", en: "Most common forms" },
  flashDraftRank: { es: "Puesto", en: "Rank" },
  flashDraftSource: { es: "Fuente", en: "Source" },
  flashDraftSearch: { es: "Buscar palabra o verbo…", en: "Search word or verb…" },
  flashDraftNoResults: { es: "No hay tarjetas que coincidan con la búsqueda.", en: "No cards match this search." },
  flashDraftEmpty: {
    es: "Este bloque todavía no tiene tarjetas. El piloto cubre Урок 1–3 de Дорога 1 y los verbos 1–100.",
    en: "This block has no cards yet. The pilot covers Lessons 1–3 of Дорога 1 and verbs 1–100."
  },
  flashDraftProgress: { es: "Tarjetas vistas", en: "Cards seen" },
  flashDraftSessionOnly: {
    es: "El avance es solo de sesión: se reinicia al recargar.",
    en: "Progress is session-only: it resets on reload."
  },
  flashDraftNote: {
    es: "«redactado» indica una frase creada para mostrar otro uso; no es una cita del libro.",
    en: "“written” marks a sentence created to show another use; it is not a quote from the book."
  },
  flashDraftForma: { es: "Forma", en: "Form" },
  flashDraftFormaDe: { es: "Forma de", en: "Form of" },
  flashDraftKeyData: { es: "Dato clave", en: "Key data" },
  flashDraftPanel: { es: "Panel de uso", en: "Usage panel" },
  flashDraftFormula: { es: "Fórmula de uso", en: "Usage pattern" },
  flashDraftParallel: { es: "Paralelo en español", en: "Spanish parallel" },
  flashDraftReccion: { es: "Rección", en: "Government" },
  flashDraftAspectTense: { es: "Aspecto y tiempo", en: "Aspect and tense" },
  flashDraftPolarity: { es: "Polaridad", en: "Polarity" },
  flashDraftContexts: { es: "Contextos", en: "Contexts" },
  flashDraftCollocations: { es: "Colocaciones", en: "Collocations" },
  flashDraftTraps: { es: "Trampas", en: "Traps" },
  flashDraftRelations: { es: "Relaciones", en: "Relations" },
  flashDraftSynonyms: { es: "Sinónimos", en: "Synonyms" },
  flashDraftAntonyms: { es: "Antónimos", en: "Antonyms" },
  flashDraftFamily: { es: "Familia", en: "Family" },
  flashDraftConfusables: { es: "Confundibles", en: "Confusables" },
  flashDraftPronunciation: { es: "Pronunciación", en: "Pronunciation" },
  flashDraftMnemonic: { es: "Mnemotecnia", en: "Mnemonic" },
  flashDraftCulture: { es: "Cultura", en: "Culture" },
  flashDraftExercises: { es: "Ejercicios", en: "Exercises" },
  flashDraftExerciseCloze: { es: "Completa la frase", en: "Complete the sentence" },
  flashDraftExerciseEsRu: { es: "Traduce al ruso", en: "Translate into Russian" },
  flashDraftExerciseChoice: { es: "Elige el significado", en: "Choose the meaning" },
  flashDraftAnswer: { es: "Respuesta", en: "Answer" },
  flashDraftHint: { es: "Pista", en: "Hint" },
  flashDraftShowAnswers: { es: "Ver respuestas", en: "Show answers" },
  flashDraftHideAnswers: { es: "Ocultar respuestas", en: "Hide answers" },
  flashDraftLinks: { es: "Enlaces", en: "Links" },
  flashDraftLemma: { es: "Lema", en: "Lemma" },
  flashDraftAspectPair: { es: "Pareja aspectual", en: "Aspectual pair" },
  flashDraftRelatedForms: { es: "Formas relacionadas", en: "Related forms" },
  flashDraftQuality: { es: "Calidad", en: "Quality" },
  flashDraftConfidence: { es: "Confianza", en: "Confidence" },
  flashDraftReview: { es: "Revisar", en: "To review" },
  flashDraftNoReview: { es: "Sin avisos de revisión", en: "No review flags" },
  flashDraftOriginNote: { es: "Del PDF", en: "From PDF" },
  flashDraftFrequency: { es: "Frecuencia", en: "Frequency" },
  flashDraftRegister: { es: "Registro", en: "Register" },
  flashDraftDifficulty: { es: "Dificultad para hispanohablantes", en: "Difficulty for Spanish speakers" },
  flashDraftType: { es: "Tipo", en: "Type" },
  flashDraftSubtype: { es: "Subtipo", en: "Subtype" },
  flashDraftTheme: { es: "Tema", en: "Theme" },
  flashDraftAlerts: { es: "Alertas", en: "Alerts" },
  flashDraftBasicExample: { es: "Ejemplo básico", en: "Basic example" },
  flashDraftReviewer: { es: "Modo revisor", en: "Reviewer mode" },
  flashDraftVerdict: { es: "Veredicto", en: "Verdict" },
  flashDraftVerdictOk: { es: "ok", en: "ok" },
  flashDraftVerdictFix: { es: "corregir", en: "fix" },
  flashDraftVerdictReject: { es: "rechazar", en: "reject" },
  flashDraftYes: { es: "sí", en: "yes" },
  flashDraftNo: { es: "no", en: "no" },

  blankBadge: { es: "BORRADOR · Sin contenido", en: "DRAFT · No content yet" },
  blankHint: { es: "Espacio reservado para trabajar su contenido más adelante.", en: "Reserved space to work on its content later." },
  navLearningPath: { es: "Práctica de frases", en: "Phrase practice" },
  learningPathTitle: { es: "Práctica de frases", en: "Phrase practice" },
  learningPathDesc: {
    es: "Recorre 15 etapas temáticas con 450 frases. Cada frase pasa por un ciclo de memoria fading: estudio, copia difuminada, copia muy difuminada, producción desde la traducción y dictado.",
    en: "Travel through 15 themed stages with 450 phrases. Each phrase goes through a fading memory cycle: study, blurred copy, very blurred, production from translation, and dictation.",
  },
  grammarExamTitle: { es: "ТРКИ · Экзамены", en: "ТРКИ · Exams" },
  grammarExamDesc: {
    es: "Preparación ТРКИ basada en los materiales abiertos del СПбГУ / «Златоуст» (2023). En A1 el симулакро usa la Variante 2 oficial: 124 заданий y 160 min, 5 субтестов en orden Чтение → Лексика.Грамматика → Аудирование → Письмо → Говорение, con las cuotas por parte del PDF. La práctica por categoría tiene 947 ítems etiquetados (211 Лексика.Грамматика, 210 Чтение, 200 Аудирование, 161 Письмо, 165 Говорение; 150 ejercicios inspirados en los PDF por cada uno de los cuatro últimos, NO oficiales) y nunca entra en el симулакро. Umbral 66%. Письмо / Говорение se autoevalúan.",
    en: "TRKI preparation based on open SPbSU / Zlatoust materials (2023). In A1 the simulacro uses official Variant 2: 124 tasks and 160 min, 5 subtests in the order Reading → Vocabulary.Grammar → Listening → Writing → Speaking, with the PDF's part quotas. Category practice has 947 labelled items (211 Vocabulary.Grammar, 210 Reading, 200 Listening, 161 Writing, 165 Speaking; 150 PDF-inspired exercises for each of the last four, not official) and never enters the simulacro. Threshold 66%. Writing / Speaking are self-assessed.",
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
  kalinkaTitle: { es: "Ejercicios Red Kalinka", en: "Red Kalinka exercises" },
  kalinkaDesc: { es: "Banco trazable por ítem: cada ejercicio enlaza al PDF, la clave y la regla.", en: "Traceable item bank: each exercise links to the PDF, answer key and rule." },
  kalinkaBookA1A2: { es: "A1–A2", en: "A1–A2" },
  kalinkaBookB1B2: { es: "B1–B2", en: "B1–B2" },
  kalinkaCaseNominative: { es: "Nominativo", en: "Nominative" },
  kalinkaCaseMixed: { es: "Mixto / repaso", en: "Mixed / review" },
  kalinkaAttempted: { es: "Intentados", en: "Attempted" },
  kalinkaMastered: { es: "Dominados", en: "Mastered" },
  kalinkaPending: { es: "Pendientes", en: "Pending" },
  kalinkaFailed: { es: "Fallados", en: "Failed" },
  kalinkaVerified: { es: "Verificado", en: "Verified" },
  kalinkaUnverified: { es: "Sin verificar", en: "Unverified" },
  kalinkaTaskChoice: { es: "Opción múltiple", en: "Multiple choice" },
  kalinkaTaskFill: { es: "Completar", en: "Fill in" },
  kalinkaTaskSort: { es: "Clasificar", en: "Sort" },
  kalinkaTaskCorrectError: { es: "Corregir error", en: "Correct error" },
  kalinkaTaskOrder: { es: "Ordenar", en: "Order" },
  kalinkaTaskOpen: { es: "Respuesta abierta", en: "Open answer" },
  kalinkaShowModel: { es: "Ver respuesta modelo", en: "Show model answer" },
  kalinkaSelfCorrect: { es: "Lo hice bien", en: "I got it right" },
  kalinkaSelfReview: { es: "Para repasar", en: "Needs review" },
  kalinkaRule: { es: "Regla", en: "Rule" },
  kalinkaNote: { es: "Nota", en: "Note" },
  kalinkaCheck: { es: "Comprobar", en: "Check" },
  kalinkaNext: { es: "Siguiente", en: "Next" },
  kalinkaExit: { es: "Salir", en: "Exit" },
  kalinkaContentError: { es: "No se pudo cargar este contenido.", en: "Could not load this content." },
  // Legacy exercises view keys (kept for fallback)
  exercisesComplete: { es: "Ejercicios completados", en: "Exercises complete" },
  backToMenu: { es: "Volver al menú", en: "Back to menu" },
  retry: { es: "Reintentar", en: "Retry" },
  points: { es: "puntos", en: "points" },
  completeBlank: { es: "Completa el hueco con la forma correcta", en: "Fill the blank with the correct form" },
  correct: { es: "Correcto", en: "Correct" },
  incorrect: { es: "Incorrecto", en: "Incorrect" },
  correctAnswerWas: { es: "La respuesta correcta era", en: "The correct answer was" },
  viewResults: { es: "Ver resultados", en: "View results" },
  next: { es: "Siguiente", en: "Next" },
  levelA1A2: { es: "A1-A2 · Principiante", en: "A1-A2 · Beginner" },
  levelB1B2: { es: "B1-B2 · Intermedio", en: "B1-B2 · Intermediate" },
  exerciseOf: { es: "Ejercicio", en: "Exercise" },
  fillBlank2: { es: "Completa el hueco:", en: "Fill the blank:" },

  // Dictado · catálogo
  dictCatalogDesc: {
    es: "Unidades {level} originales. Escucha cada frase y escribe lo que oyes.",
    en: "Original {level} units. Listen to each sentence and write what you hear.",
  },
  dictFidelityNote: {
    es: "Contenido didáctico original creado para practicar escucha y ortografía; no procede de libros ni de exámenes.",
    en: "Original learning content created for listening and spelling practice; it does not come from books or exams.",
  },
  dictA1Order: {
    es: "Orden A1: secuencia pedagógica progresiva fijada en el corpus.",
    en: "A1 order: a fixed progressive teaching sequence in the corpus.",
  },
  dictTitleLevel: { es: "Dictado {level}", en: "Dictation {level}" },
  dictBreadcrumbAll: { es: "Todos los textos", en: "All texts" },
  dictBreadcrumbLevel: {
    es: "Todos los dictados {level}",
    en: "All {level} dictations",
  },
  dictBeginner: { es: "Principiante", en: "Beginner" },
  dictLevels: { es: "Niveles", en: "Levels" },
  dictChooseLevel: {
    es: "Cada nivel se abre al aprobar todos los textos del anterior.",
    en: "Each level opens after passing every text in the previous one.",
  },
  dictLevelA1: { es: "Elemental", en: "Elementary" },
  dictLevelA2: { es: "Básico", en: "Basic" },
  dictLevelB1: { es: "Intermedio", en: "Intermediate" },
  dictLevelB2: { es: "Avanzado", en: "Advanced" },
  dictLevelProgress: { es: "{done}/{total} aprobados", en: "{done}/{total} approved" },
  dictLevelLocked: {
    es: "Aprueba todos los textos del nivel anterior con 85 % para abrir este nivel.",
    en: "Pass every text in the previous level with 85% to unlock this level.",
  },
  dictTempUnlockNotice: {
    es: "Modo revisión temporal: todos los niveles y textos están abiertos. Los intentos no guardan progreso.",
    en: "Temporary review mode: all levels and texts are open. Attempts do not save progress.",
  },
  dictAllLevelsNote: {
    es: "Cuatro niveles · A1, A2, B1 y B2 · contenido didáctico original, no material oficial.",
    en: "Four levels · A1, A2, B1 and B2 · original learning content, not official material.",
  },
  dictLengthProgression: {
    es: "Extensión progresiva: A1 8 frases · A2 9 · B1 10 · B2 11. El tamaño de cada frase se mantiene.",
    en: "Progressive length: A1 8 sentences · A2 9 · B1 10 · B2 11. Each sentence keeps its length.",
  },
  dictLevelVocab: { es: "vocabulario del nivel", en: "level vocabulary" },
  dictLevelVocabHint: {
    es: "Palabras nuevas cubiertas por este nivel. Se consolidan al aprobar la unidad que las presenta.",
    en: "New words covered by this level. They are consolidated when the unit that introduces them is approved.",
  },
  dictVocabGrowthNote: {
    es: "Cada nivel aporta más de 500 palabras nuevas. Se consolidan al aprobar las unidades que las presentan.",
    en: "Each level adds more than 500 new words. They are consolidated when the units that introduce them are approved.",
  },
  dictMastery: { es: "precisión de palabras", en: "word accuracy" },
  dictMasteryHint: {
    es: "Cada acierto seguido suma un tercio; con 3 la palabra queda fijada. Un error la reinicia.",
    en: "Each correct answer in a row adds one third; 3 secure the word. One mistake resets it.",
  },
  dictMasteryTitle: { es: "Palabras fijadas en este nivel", en: "Words secured in this level" },
  dictMasteryNote: {
    es: "El porcentaje sube con cada acierto seguido y baja si fallas. Al tercer acierto la palabra queda fijada. Es en vivo y no guarda progreso.",
    en: "The percentage rises with each correct answer in a row and drops after a mistake. Three in a row secure the word. It is live and saves no progress.",
  },
  dictHowItWorks: { es: "Cómo funciona", en: "How it works" },
  dictInstructions: {
    es: "Escribe lo que oyes. Cada frase suena por separado: escúchala hasta el final, escríbela y pasa a la siguiente.",
    en: "Write what you hear. Each sentence plays separately: listen to the end, write it, then move to the next one.",
  },
  dictProvenanceLabel: { es: "creado para práctica", en: "created for practice" },
  dictProvenanceTooltip: {
    es: "Contenido didáctico original creado para practicar escucha y ortografía. El audio se genera con TTS; no es una grabación original ni material oficial.",
    en: "Original learning content created for listening and spelling practice. Audio is generated with TTS; it is not an original recording or official material.",
  },
  dictAudioNote: {
    es: "Audio generado con TTS · no es grabación original",
    en: "TTS-generated audio · not an original recording",
  },
  dictSource: { es: "Origen", en: "Source" },
  dictPage: { es: "pág.", en: "p." },
  dictLevel: { es: "Nivel", en: "Level" },
  dictAll: { es: "Todos", en: "All" },
  dictTextCount: { es: "textos", en: "texts" },
  dictAction: { es: "Empezar dictado", en: "Start dictation" },
  dictSentences: { es: "frases", en: "sentences" },
  dictWords: { es: "palabras", en: "words" },
  dictUniqueWords: { es: "palabras únicas", en: "unique words" },
  dictUniqueWordsHint: {
    es: "Palabras diferentes de este texto, sin contar repeticiones. Ё y Е cuentan como una misma palabra.",
    en: "Different words in this text, without repeats. Ё and Е count as the same word.",
  },
  dictUniqueWordsTotalHint: {
    es: "Palabras diferentes de este nivel: cada palabra cuenta una sola vez aunque aparezca en varios textos.",
    en: "Different words in this level: each word counts once even if it appears in several texts.",
  },

  // Dictado · panel de vocabulario y práctica de palabras
  dictOpenVocabPanel: { es: "Panel de vocabulario", en: "Vocabulary panel" },
  dictVocabPanelTitle: { es: "Vocabulario de Dictado", en: "Dictation vocabulary" },
  dictVocabPanelDesc: {
    es: "Palabras nuevas de cada unidad, agrupadas por categoría. Se consolidan al aprobar la unidad con 85 %.",
    en: "New words from each unit, grouped by category. They are consolidated when you pass the unit with 85%.",
  },
  dictVocabBack: { es: "Volver al catálogo", en: "Back to catalog" },
  dictVocabAllCategories: { es: "Todas", en: "All" },
  dictVocabCategories: { es: "Categorías", en: "Categories" },
  dictVocabFocus: { es: "Enfoque de la unidad", en: "Unit focus" },
  dictVocabFocusLabel: { es: "Enfoque: {focus}", en: "Focus: {focus}" },
  dictVocabTargetLabel: { es: "Objetivo de la unidad", en: "Unit target" },
  dictVocabTargetWords: { es: "{count} palabras objetivo", en: "{count} target words" },
  dictVocabConsolidated: { es: "Consolidada", en: "Consolidated" },
  dictVocabPending: { es: "Pendiente", en: "Pending" },
  dictVocabConsolidatedHint: {
    es: "Una palabra se consolida al aprobar con 85 % la unidad donde aparece como objetivo, sin palabras extra y con audio ruso válido.",
    en: "A word is consolidated when you pass its target unit with 85%, with no extra words and valid Russian audio.",
  },
  dictVocabListenWord: { es: "Escuchar palabra", en: "Listen to word" },
  dictVocabPractice: { es: "Practicar palabras", en: "Practice words" },
  dictVocabPracticeTitle: { es: "Práctica de palabras", en: "Word practice" },
  dictVocabPracticeHint: {
    es: "Escucha la palabra y escríbela. Este ejercicio no guarda progreso.",
    en: "Listen to the word and type it. This exercise does not save progress.",
  },
  dictVocabTranslation: { es: "Traducción", en: "Translation" },
  dictVocabTypeWord: { es: "Escribe la palabra en ruso", en: "Type the word in Russian" },
  dictVocabCheck: { es: "Comprobar", en: "Check" },
  dictVocabCorrect: { es: "Correcto", en: "Correct" },
  dictVocabIncorrect: { es: "Revisa la escritura", en: "Check the spelling" },
  dictVocabNext: { es: "Siguiente palabra", en: "Next word" },
  dictVocabPrev: { es: "Palabra anterior", en: "Previous word" },
  dictVocabPracticeExit: { es: "Salir de la práctica", en: "Exit practice" },
  dictVocabNoWords: { es: "No hay palabras en esta categoría", en: "No words in this category" },
  dictCatSustantivos: { es: "Sustantivos", en: "Nouns" },
  dictCatVerbos: { es: "Verbos", en: "Verbs" },
  dictCatAdjetivos: { es: "Adjetivos", en: "Adjectives" },
  dictCatPreposiciones: { es: "Preposiciones", en: "Prepositions" },
  dictCatConectores: { es: "Conectores", en: "Connectives" },
  dictCatPronombres: { es: "Pronombres", en: "Pronouns" },
  dictCatTiempo: { es: "Tiempo y números", en: "Time and numbers" },
  dictCatGramatica: { es: "Gramática", en: "Grammar" },
  dictCatOrtografia: { es: "Ortografía", en: "Spelling" },
  dictCatFunciones: { es: "Funciones comunicativas", en: "Communicative functions" },
  dictMinApprox: { es: "min aprox.", en: "min approx." },
  dictEmptyTitle: { es: "No hay textos en este nivel", en: "No texts at this level" },
  dictEmptyHint: {
    es: "Prueba con otro filtro. El lote cubre A1, A2, B1 y B2.",
    en: "Try another filter. The set covers A1, A2, B1 and B2.",
  },

  // Dictado · ejercicio
  dictBack: { es: "Volver al catálogo", en: "Back to catalog" },
  dictBackToList: { es: "Volver a la lista", en: "Back to list" },
  dictNextDictation: { es: "Siguiente dictado", en: "Next dictation" },
  dictRepeat: { es: "Repetir", en: "Repeat" },
  dictListenPhrase: { es: "Escuchar frase", en: "Listen to sentence" },
  dictAudioHint: {
    es: "Pulsa para oírla. Puedes repetirla las veces que necesites.",
    en: "Tap to play it. You can repeat it as many times as you need.",
  },
  dictAudioHintHeard: {
    es: "Ya suena esta frase. Pulsa para repetirla.",
    en: "This sentence has played. Tap to repeat it.",
  },
  dictAudioShortcut: { es: "Atajo: Ctrl / ⌘ + Enter", en: "Shortcut: Ctrl / ⌘ + Enter" },
  dictHeard: { es: "Escuchada", en: "Heard" },
  dictAnswered: { es: "Respondida", en: "Answered" },
  dictWordLeft: { es: "palabra más por escribir", en: "word left to write" },
  dictWordsLeft: { es: "palabras más por escribir", en: "words left to write" },
  dictLineComplete: { es: "Completa", en: "Complete" },
  dictKeyboardTitle: { es: "Teclado cirílico", en: "Cyrillic keyboard" },
  dictKeyboardHint: {
    es: "Pulsa una tecla para añadirla a la frase activa. El cursor se queda donde estaba.",
    en: "Tap a key to add it to the active sentence. The cursor stays where it was.",
  },
  dictKeyboardShift: { es: "Mayúsculas", en: "Capital letters" },
  dictKeyboardBackspace: { es: "Borrar última letra", en: "Delete last letter" },
  dictKeyboardSpace: { es: "Espacio", en: "Space" },
  dictKeyboardClose: { es: "Cerrar teclado", en: "Close keyboard" },
  dictYourAnswers: { es: "Tus respuestas", en: "Your answers" },
  dictCorrection: { es: "Corrección", en: "Correction" },
  dictProgress: { es: "Progreso", en: "Progress" },
  dictTimer: { es: "Tiempo", en: "Time" },
  dictEstimated: { es: "duración estimada", en: "estimated duration" },
  dictPhrase: { es: "Frase", en: "Sentence" },
  dictOf: { es: "de", en: "of" },
  dictTabPhrase: { es: "Frase por frase", en: "Phrase by phrase" },
  dictTabFull: { es: "Texto completo", en: "Full text" },
  dictTabLocked: {
    es: "Disponible después de Corrección",
    en: "Available after Correction",
  },
  dictListen: { es: "Escuchar", en: "Listen" },
  dictListening: { es: "Reproduciendo…", en: "Playing…" },
  dictPrevious: { es: "Anterior", en: "Previous" },
  dictNext: { es: "Siguiente", en: "Next" },
  dictHowToWrite: { es: "Cómo escribir", en: "How to type" },
  dictRuleLabel: { es: "Regla de corrección", en: "Correction rule" },
  dictRuleIgnore: {
    es: "Ignorar mayúsculas y puntuación",
    en: "Ignore capitals and punctuation",
  },
  dictRuleCase: { es: "Las mayúsculas importan", en: "Capital letters matter" },
  dictRuleFull: { es: "Mayúsculas y puntuación importan", en: "Capitals and punctuation matter" },
  dictPending: { es: "palabras pendientes", en: "words pending" },
  dictReview: { es: "Corrección", en: "Correction" },
  dictRestart: { es: "Borrar y empezar de nuevo", en: "Clear and start over" },
  dictReviewTitle: { es: "Revisión palabra por palabra", en: "Word-by-word review" },
  dictReviewHint: {
    es: "La alineación compara palabras, no posiciones: una palabra ausente no desplaza las demás.",
    en: "Alignment compares words, not positions: a missing word does not shift the rest.",
  },
  dictFullReview: { es: "Revisión completa", en: "Full review" },
  dictExactPhrases: { es: "frases exactas", en: "exact sentences" },
  dictBreakdown: { es: "Desglose", en: "Breakdown" },
  dictTokenCorrect: { es: "correcta", en: "correct" },
  dictTokenWrong: { es: "incorrecta", en: "wrong" },
  dictTokenMissing: { es: "falta", en: "missing" },
  dictTokenExtra: { es: "añadida", en: "extra" },
  dictResult: { es: "Resultado", en: "Score" },
  dictCorrectWords: { es: "palabras correctas", en: "correct words" },
  dictIncorrectWords: { es: "palabras incorrectas", en: "incorrect words" },
  dictOmitted: { es: "omitidas", en: "omitted" },
  dictWritten: { es: "LO QUE ESCRIBISTE", en: "WHAT YOU WROTE" },
  dictOriginal: { es: "EL ORIGINAL", en: "THE ORIGINAL" },
  dictNoAnswer: { es: "Sin respuesta", en: "No answer" },
  dictAudioError: {
    es: "No se pudo generar el audio ruso. Inténtalo de nuevo.",
    en: "Russian audio could not be generated. Try again.",
  },
  dictAudioVoiceError: {
    es: "El audio no usa una voz rusa. Esta frase no se puntúa como dictado válido.",
    en: "The audio does not use a Russian voice. This sentence is not scored as a valid dictation.",
  },
  dictStatusAvailable: { es: "Disponible", en: "Available" },
  dictStatusLocked: { es: "Bloqueado", en: "Locked" },
  dictStatusNotApproved: {
    es: "No aprobado · necesitas 85 %",
    en: "Not approved · you need 85%",
  },
  dictStatusApproved: { es: "Aprobado", en: "Approved" },
  dictChainTitle: { es: "Cadena de aprobación", en: "Approval chain" },
  dictChainStep: { es: "Paso {current} de {total}", en: "Step {current} of {total}" },
  dictChainProgress: {
    es: "{done} de {total} aprobados",
    en: "{done} of {total} approved",
  },
  dictChainHint: {
    es: "Cada texto abre el siguiente cuando alcanzas 85 % en el anterior.",
    en: "Each text unlocks the next one when you reach 85% on the previous text.",
  },
  dictChainNext: { es: "Objetivo actual: {title}", en: "Current target: {title}" },
  dictRuleRequired: { es: "Regla exigida", en: "Required rule" },
  dictBestMatch: {
    es: "Mejor coincidencia actual: {title}",
    en: "Current best match: {title}",
  },
  dictNoParent: {
    es: "Sin texto de origen compartido",
    en: "No shared source text",
  },
  dictAlwaysAvailable: { es: "Siempre disponible", en: "Always available" },
  dictPath: { es: "Ruta: {titles}", en: "Path: {titles}" },
  dictLockedReason: {
    es: "Aprueba el texto anterior con 85 % para abrir este.",
    en: "Pass the previous text with 85% to unlock this one.",
  },
  dictRepeatPractice: {
    es: "Repetir sin cambiar el progreso",
    en: "Repeat without changing progress",
  },
  dictPracticeNotice: {
    es: "Este repaso no cambia tu nivel, tu porcentaje guardado ni tus desbloqueos.",
    en: "This practice does not change your level, your saved score, or your unlocked texts.",
  },
  dictAttemptPractice: {
    es: "Repaso: no afecta a tu progreso",
    en: "Practice: does not affect your progress",
  },
  dictAttemptNormal: { es: "Intento normal", en: "Real attempt" },
  dictPracticeUnavailable: {
    es: "No hay textos aprobados para repasar.",
    en: "No approved texts to practice.",
  },
  dictRelockNotice: {
    es: "Ya no está aprobado: sacaste menos del 85 % en {title}. Necesitas 85 % para conservarlo.",
    en: "No longer approved: you scored below 85% on {title}. You need 85% to keep it.",
  },
  dictRelockKeptLevel: {
    es: "Conservas el nivel que alcanzaste.",
    en: "You keep the level you reached.",
  },
  dictStillUnlocked: {
    es: "Sigue desbloqueado por la cadena de aprobación.",
    en: "It stays unlocked through the approval chain.",
  },
  dictNoOtherChange: { es: "Ningún otro texto cambió.", en: "No other texts changed." },
  dictExtraWords: {
    es: "Hay palabras añadidas: no se guarda el resultado.",
    en: "There are extra words: the result was not saved.",
  },
  dictNextTitle: { es: "Siguiente: {title}", en: "Next: {title}" },
  dictNoNextText: {
    es: "No hay más textos desbloqueados",
    en: "No more unlocked texts",
  },
  dictSeenProgress: {
    es: "{seen} de {total} palabras en textos aprobados",
    en: "{seen} of {total} words in texts you passed",
  },
  dictCorrectCount: {
    es: "{correct} de {total} palabras correctas",
    en: "{correct} of {total} correct words",
  },
  dictClearAction: { es: "Borrar progreso de Dictado", en: "Clear Dictado progress" },
  dictClearConfirm: {
    es: "¿Borrar solo el progreso de Dictado? No afecta a flashcards ni estadísticas.",
    en: "Clear only Dictado progress? Flashcards and statistics are not affected.",
  },
  dictClearNotice: {
    es: "Este progreso no se incluye en exportar/importar ni en reiniciar todo.",
    en: "This progress is not included in export/import or global reset.",
  },
  dictHelpSeen: {
    es: "Las palabras se cuentan por los textos que aprobaste, aunque las hayas escrito mal.",
    en: "Words are counted from texts you passed, even if you spelled them wrong.",
  },
  dictHelpParent: {
    es: "La mejor coincidencia se calcula entre textos aprobados anteriores y puede cambiar.",
    en: "The best match is computed from earlier approved texts and can change.",
  },
} as const;

export type UIKey = keyof typeof UI;

// Helper: get UI string in current language
export function t(key: UIKey, lang: Lang): string {
  return UI[key][lang];
}

/** Etiquetas visibles de los focos gramaticales y ortográficos del corpus. */
export const DICTADO_FOCUS_LABELS: Record<DictadoFocusKey, { es: string; en: string }> = {
  greetings: { es: "Saludos y presentaciones", en: "Greetings and introductions" },
  nominative: { es: "Nominativo", en: "Nominative case" },
  pronouns: { es: "Pronombres", en: "Pronouns" },
  present: { es: "Presente", en: "Present tense" },
  questions: { es: "Preguntas", en: "Questions" },
  family: { es: "Familia", en: "Family" },
  adjectives: { es: "Adjetivos", en: "Adjectives" },
  numbers: { es: "Números y edad", en: "Numbers and age" },
  time: { es: "Tiempo", en: "Time" },
  accusative: { es: "Acusativo", en: "Accusative case" },
  movement: { es: "Movimiento", en: "Movement" },
  genitive: { es: "Genitivo", en: "Genitive case" },
  dative: { es: "Dativo", en: "Dative case" },
  instrumental: { es: "Instrumental", en: "Instrumental case" },
  prepositional: { es: "Preposicional", en: "Prepositional case" },
  aspect: { es: "Aspecto verbal", en: "Verb aspect" },
  imperative: { es: "Imperativo", en: "Imperative" },
  reflexive: { es: "Verbos reflexivos", en: "Reflexive verbs" },
  connectors: { es: "Conectores", en: "Connectives" },
  opinions: { es: "Opiniones", en: "Opinions" },
  narrative: { es: "Narración", en: "Narration" },
  conditionals: { es: "Condicionales", en: "Conditionals" },
  passive: { es: "Voz pasiva", en: "Passive voice" },
  participles: { es: "Participios", en: "Participles" },
  discourse: { es: "Discurso y registro", en: "Discourse and register" },
  publicSpeech: { es: "Hablar en público", en: "Public speaking" },
  abstractNouns: { es: "Sustantivos abstractos", en: "Abstract nouns" },
  subordinateClauses: { es: "Oraciones subordinadas", en: "Subordinate clauses" },
  spellingVowels: { es: "Vocales átonas", en: "Unstressed vowels" },
  spellingSibilants: { es: "Sibilantes", en: "Sibilants" },
  spellingSigns: { es: "Signo blando", en: "Soft sign" },
  punctuation: { es: "Puntuación", en: "Punctuation" },
  funciones: { es: "Funciones comunicativas", en: "Communicative functions" },
  comparatives: { es: "Comparativos", en: "Comparatives" },
  directions: { es: "Indicaciones", en: "Directions" },
  culture: { es: "Cultura", en: "Culture" },
  study: { es: "Estudio", en: "Study" },
};
