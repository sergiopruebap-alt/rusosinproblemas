// Tipos compartidos del corpus didáctico de Dictado.
//
// Las frases son originales: se crean para practicar escucha y ortografía.
// No copian libros ni exámenes; el nivel sigue criterios pedagógicos,
// no la procedencia. Sin este archivo el validador no puede transpilar
// los módulos del corpus de forma aislada.

export type DictadoLevel = "A1" | "A2" | "B1" | "B2";

export const DICTADO_LEVELS: readonly DictadoLevel[] = ["A1", "A2", "B1", "B2"];

/**
 * Extensión del dictado por nivel: número de frases (casillas) por unidad.
 * Todos los niveles practican de verdad; el aumento entre niveles es ligero.
 * El tamaño de cada frase se mantiene; crece solo el número de casillas.
 */
export const DICTADO_PHRASE_TARGETS: Record<DictadoLevel, number> = {
  A1: 8,
  A2: 9,
  B1: 10,
  B2: 11,
};

export type DictadoVocabCategory =
  | "sustantivos"
  | "verbos"
  | "adjetivos"
  | "preposiciones"
  | "conectores"
  | "pronombres"
  | "tiempo"
  | "gramatica"
  | "ortografia"
  | "funciones";

export const DICTADO_VOCAB_CATEGORIES: readonly DictadoVocabCategory[] = [
  "sustantivos",
  "verbos",
  "adjetivos",
  "preposiciones",
  "conectores",
  "pronombres",
  "tiempo",
  "gramatica",
  "ortografia",
  "funciones",
];

export type DictadoFocusKey =
  | "greetings"
  | "nominative"
  | "pronouns"
  | "present"
  | "questions"
  | "family"
  | "adjectives"
  | "numbers"
  | "time"
  | "accusative"
  | "movement"
  | "genitive"
  | "dative"
  | "instrumental"
  | "prepositional"
  | "aspect"
  | "imperative"
  | "reflexive"
  | "connectors"
  | "opinions"
  | "narrative"
  | "conditionals"
  | "passive"
  | "participles"
  | "discourse"
  | "publicSpeech"
  | "abstractNouns"
  | "subordinateClauses"
  | "spellingVowels"
  | "spellingSibilants"
  | "spellingSigns"
  | "punctuation"
  | "funciones"
  | "comparatives"
  | "directions"
  | "culture"
  | "study";

export const DICTADO_FOCUS_KEYS: readonly DictadoFocusKey[] = [
  "greetings", "nominative", "pronouns", "present", "questions", "family", "adjectives",
  "numbers", "time", "accusative", "movement", "genitive", "dative", "instrumental",
  "prepositional", "aspect", "imperative", "reflexive", "connectors", "opinions",
  "narrative", "conditionals", "passive", "participles", "discourse", "publicSpeech",
  "abstractNouns", "subordinateClauses", "spellingVowels", "spellingSibilants",
  "spellingSigns", "punctuation", "funciones", "comparatives", "directions",
  "culture", "study",
];

export interface DictadoPhrase {
  phraseId: string;
  text: string;
}

export interface DictadoVocabItem {
  /** Forma que aparece en el dictado; se muestra sin traducir al ruso. */
  word: string;
  es: string;
  en: string;
  category: DictadoVocabCategory;
}

export interface DictadoSource {
  label: string;
  filePath: string;
  kind: "original-didactic";
  official: false;
}

export interface DictadoText {
  id: string;
  level: DictadoLevel;
  title: string;
  /** Etiqueta legible, sin ruta interna. */
  sourceLabel: string;
  /** Identificador interno del lote didáctico; no se muestra en la UI. */
  sourcePath: string;
  source: DictadoSource;
  provenanceNote: string;
  phrases: DictadoPhrase[];
  contentVersion: number;
  /** Punto gramatical u ortográfico que se practica en esta unidad. */
  focus: DictadoFocusKey;
  /** Vocabulario nuevo que se consolida al aprobar la unidad con 85 %. */
  targetWords: DictadoVocabItem[];
}

export const DICTADO_ORIGIN_LABEL = "Contenido didáctico original";
export const DICTADO_PROVENANCE_LABEL = "creado para práctica";
export const DICTADO_BOOKS = [DICTADO_ORIGIN_LABEL] as const;

export type DictadoVocabTuple = readonly [word: string, es: string, en: string, category: DictadoVocabCategory];

export function w(
  word: string,
  es: string,
  en: string,
  category: DictadoVocabCategory
): DictadoVocabTuple {
  return [word, es, en, category];
}

interface DictadoInput {
  id: string;
  level: DictadoLevel;
  title: string;
  focus: DictadoFocusKey;
  targetWords: DictadoVocabTuple[];
  phrases: string[];
}

/** Frases de cierre: alargan el dictado sin cambiar el vocabulario objetivo. */
const LEVEL_CLOSERS: Record<"A1" | "A2", readonly string[]> = {
  A1: [
    "Я повторяю новые слова каждый день.",
    "Это слово легко запомнить.",
    "Мы пишем упражнение в тетради.",
    "Урок начинается вовремя.",
    "Я знаю это правило.",
    "Слова помогают мне говорить.",
    "Я читаю короткий текст вслух.",
    "Буква в слове пишется ясно.",
    "Мы отвечаем на вопрос вместе.",
    "У меня есть ручка и тетрадь.",
    "Он работает в небольшой библиотеке.",
    "Она идёт домой после занятия.",
    "Дети играют во дворе дома.",
    "На столе лежит свежая газета.",
    "Вопрос кажется простым и понятным.",
    "Правило повторяется на уроке снова.",
    "Я пишу адрес на конверте.",
    "Сегодня погода тёплая и солнечная.",
    "Вот мой новый друг.",
    "Её имя Мария.",
    "Мы живём в большом городе.",
    "Утро начинается с зарядки.",
    "Я пью чай с молоком.",
    "Хлеб лежит на столе.",
    "Брат читает журнал вечером.",
    "Сестра рисует карандашом.",
    "Мама готовит суп.",
    "Отец смотрит новости.",
    "Собака спит под столом.",
    "Кошка пьёт молоко.",
    "Ручка пишет хорошо.",
    "Книга стоит на полке.",
    "Я иду в школу пешком.",
    "Автобус останавливается у дома.",
    "Почта работает до вечера.",
    "Погода сегодня прохладная.",
  ],
  A2: [
    "Мы повторяем слова после урока.",
    "Это слово я уже слышал раньше.",
    "Тема сегодняшнего урока полезная.",
    "Упражнение помогает запомнить форму слова.",
    "Я записываю новые выражения в блокнот.",
    "После повторения отвечать стало легче.",
    "Поезд прибывает на вокзал вовремя.",
    "Я покупаю билет на автобус.",
    "Врач рекомендует отдых после работы.",
    "Мы обсуждаем план на неделю.",
    "Магазин открывается рано утром.",
    "Дорога к дому короткая и удобная.",
    "Он изучает историю города.",
    "Погода меняется вечером.",
    "Сын помогает матери дома.",
    "Я звоню другу по телефону.",
    "Мы покупаем продукты в магазине.",
    "Доктор спрашивает о самочувствии.",
    "Городской транспорт ходит часто.",
    "Он работает в маленькой компании.",
    "Она изучает иностранный язык.",
    "Вечером мы смотрим фильм.",
    "Тетрадь и учебник лежат рядом.",
    "Вопрос задан учителем на уроке.",
    "Ответ записан аккуратно в тетради.",
    "Дом стоит у большой дороги.",
    "Сад цветёт весной.",
    "Я обычно встаю рано.",
    "После работы он отдыхает дома.",
    "Я проверяю ответ перед отправкой.",
  ],
};

const FOCUS_CLOSERS: Partial<Record<DictadoFocusKey, readonly string[]>> = {
  publicSpeech: [
    "Выступление должно быть кратким и понятным.",
    "Аудитория внимательно выслушала заключение.",
    "После выступления начались вопросы.",
  ],
  abstractNouns: [
    "Такое понятие трудно перевести одним словом.",
    "Значение этого термина зависит от контекста.",
    "В научном тексте смысл уточняется примером.",
  ],
  discourse: [
    "В целом позиция автора кажется убедительной.",
    "Этот вывод логически следует из предыдущего.",
    "Далее рассуждение переходит к следствиям.",
  ],
  subordinateClauses: [
    "Причина стала ясна после дополнительных объяснений.",
    "Условие было указано в первом предложении.",
    "Вывод зависит от точного понимания условия.",
  ],
  opinions: [
    "Автор объясняет свою позицию примерами.",
    "Разные мнения помогают увидеть проблему шире.",
    "Это мнение стоит обсудить подробнее.",
  ],
  connectors: [
    "Союз связывает две части предложения.",
    "Слово «поэтому» показывает причину.",
    "Связка делает текст более понятным.",
  ],
  funciones: [
    "Эта фраза помогает вежливо начать разговор.",
    "Просьба звучит мягко и понятно.",
    "Ответ прозвучал вежливо и кратко.",
  ],
  study: [
    "Регулярные занятия помогают запомнить материал.",
    "Повторение делает правило более прочным.",
    "Новый пример закрепляет пройденную тему.",
  ],
  culture: [
    "Традиции связаны с историей города.",
    "Культурные обычаи меняются медленно.",
    "Этот праздник известен всей стране.",
  ],
  narrative: [
    "После этой встречи события развивались быстро.",
    "История закончилась неожиданно.",
    "Рассказ сохранил внимание слушателей.",
  ],
  family: [
    "Семья собирается вместе по выходным.",
    "Дома всех ждал ужин.",
  ],
  conditionals: [
    "Если погода изменится, план скорректируют.",
    "При другом условии ответ был бы иным.",
    "Условие выполнения задачи осталось прежним.",
  ],
  passive: [
    "Решение было принято после обсуждения.",
    "Документ подготовлен к публикации.",
    "Отчёт проверен преподавателем.",
  ],
  participles: [
    "Прочитанный текст помог понять тему.",
    "Написанное письмо отправлено сегодня.",
    "Проверенная работа возвращается вовремя.",
  ],
  spellingVowels: [
    "Правильное написание слова нужно запомнить.",
    "В безударной позиции гласная проверяется подбором слова.",
    "Проверочное слово помогает выбрать букву.",
  ],
  punctuation: [
    "Запятая отделяет часть сложного предложения.",
    "Точка ставится в конце законченной мысли.",
    "Знак препинания выбран по смыслу фразы.",
  ],
};

const GENERIC_CLOSERS: readonly string[] = [
  "Главная мысль стала понятнее после повторения.",
  "Новый пример закрепляет пройденный материал.",
  "Это наблюдение помогает точнее сформулировать вывод.",
  "В конце темы нужно повторить ключевые слова.",
  "Следующий пример продолжает ту же тему.",
  "Пример помогает понять общее правило.",
  "Тема требует дополнительного объяснения.",
  "Читатель замечает важную деталь.",
  "Автор приводит убедительный довод.",
  "Ситуация становится понятнее после анализа.",
  "Запись хранится в рабочей тетради.",
  "Обсуждение продолжается после перерыва.",
  "Вывод записан на доске.",
  "Источник указан в сноске.",
  "Данные проверены перед публикацией.",
  "Комментарий касается нового предложения.",
  "Статья вызвала оживлённые обсуждения.",
  "Эксперимент подтвердил предварительный вывод.",
  "Правило действует в подобных ситуациях.",
  "Читатель сравнивает две позиции.",
  "Решение принято большинством голосов.",
  "Проект обсуждается в рабочей группе.",
  "Информация появилась в официальном отчёте.",
  "Термин объяснён в начале текста.",
  "Следующий этап начинается после паузы.",
  "Результат зависит от точных измерений.",
];

function seedFromId(id: string): number {
  const match = id.match(/(\d+)$/);
  return match ? Number(match[1]) : 0;
}

function completionPhrase(
  input: DictadoInput,
  collected: readonly string[],
  extraIndex: number
): string {
  const pool =
    input.level === "A1" || input.level === "A2"
      ? LEVEL_CLOSERS[input.level]
      : [...(FOCUS_CLOSERS[input.focus] ?? []), ...GENERIC_CLOSERS];
  // Bloques distintos por unidad: los pools tienen al menos tantas frases
  // como unidades del nivel, así que las frases de cierre no se repiten
  // entre unidades vecinas ni elevan la similitud entre ramas.
  const start = ((seedFromId(input.id) - 1) * 11 + extraIndex) % pool.length;
  for (let offset = 0; offset < pool.length; offset += 1) {
    const candidate = pool[(start + offset) % pool.length];
    if (!collected.includes(candidate)) return candidate;
  }
  return GENERIC_CLOSERS[extraIndex % GENERIC_CLOSERS.length];
}

export function makeText(input: DictadoInput): DictadoText {
  const sourceLabel = `${DICTADO_ORIGIN_LABEL} · ${input.level}`;
  const sourcePath = "didactico/original.ts";
  const provenanceNote =
    "Frases originales creadas para practicar escucha y ortografía. Vocabulario y gramática graduados por nivel; no proceden de un libro ni de un examen.";
  const source: DictadoSource = {
    label: sourceLabel,
    filePath: sourcePath,
    kind: "original-didactic",
    official: false,
  };
  const target = DICTADO_PHRASE_TARGETS[input.level];
  const collected: string[] = input.phrases.slice(0, target);
  while (collected.length < target) {
    collected.push(completionPhrase(input, collected, collected.length - input.phrases.length));
  }
  return {
    id: input.id,
    level: input.level,
    title: input.title,
    sourceLabel,
    sourcePath,
    source,
    provenanceNote,
    contentVersion: 5,
    focus: input.focus,
    targetWords: input.targetWords.map(([word, es, en, category]) => ({ word, es, en, category })),
    phrases: collected.map((text, index) => ({
      phraseId: `${input.id}-p${index + 1}`,
      text,
    })),
  };
}
