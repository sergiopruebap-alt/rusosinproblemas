import type { DraftPos, DraftVocabEntry } from "./types";

/** Forma normativa que sustituye a una lectura defectuosa del PDF. */
export interface OcrTarget {
  ru: string;
  sense: string;
  pos?: DraftPos;
}

/** Corrección documentada de una forma literal del inventario. */
export interface OcrFix {
  /** Forma tal como la leyó el escáner. */
  from: string;
  /** Una o varias formas normativas; las fusiones se separan en varias. */
  targets: readonly OcrTarget[];
  /** Explicación bilingüe que se guarda como nota de origen del ejemplo. */
  es: string;
  en: string;
  /** Evita corregir palabras legítimas con la misma grafía (Ван, ка…). */
  onlyWhen?: (entry: DraftVocabEntry) => boolean;
  /** Si se define, solo estos sentidos se trasladan; los demás se conservan. */
  splitSense?: RegExp;
  /** Forma canónica de los sentidos conservados, si difiere de la del PDF. */
  keepAs?: string;
}

/**
 * Lecturas corregidas del piloto. La tarjeta Study muestra siempre la forma
 * normativa; la forma del PDF queda como nota de origen en el ejemplo, de modo
 * que se pueda rastrear sin duplicar vocabulario ni enseñar el error.
 */
export const OCR_FIXES: readonly OcrFix[] = [
  {
    from: "ван",
    targets: [{ ru: "Иван", sense: "Iván, nombre masculino" }],
    es: "El PDF separó «И ван»; la forma correcta es «Иван». El apellido chino «Ван» es otra entrada y no se corrige.",
    en: "The PDF split «И ван»; the correct form is «Иван». The Chinese surname «Ван» is a separate entry and is not corrected.",
    onlyWhen: (entry) => entry.lemma.toLowerCase() === "иван",
  },
  {
    from: "длла",
    targets: [{ ru: "Алла", sense: "Ala, nombre femenino" }],
    es: "El PDF leyó «длла»; la forma correcta es «Алла».",
    en: "The PDF reads «длла»; the correct form is «Алла».",
  },
  {
    from: "ив",
    targets: [{ ru: "Иван", sense: "Iván, nombre masculino" }],
    es: "El PDF dejó «Ив^н»; la forma correcta es «Иван».",
    en: "The PDF has «Ив^н»; the correct form is «Иван».",
  },
  {
    from: "антбн",
    targets: [{ ru: "Антон", sense: "Antón, nombre masculino" }],
    es: "El PDF leyó «Антбн»; la forma correcta es «Антон».",
    en: "The PDF reads «Антбн»; the correct form is «Антон».",
  },
  {
    from: "ивйн",
    targets: [{ ru: "Иван", sense: "Iván, nombre masculino" }],
    es: "El PDF leyó «Ивйн»; la forma correcta es «Иван».",
    en: "The PDF reads «Ивйн»; the correct form is «Иван».",
  },
  {
    from: "хнна",
    targets: [{ ru: "Инна", sense: "Ina / Inna, nombre femenino" }],
    es: "El PDF leyó «Хнна»; la forma correcta es «Инна».",
    en: "The PDF reads «Хнна»; the correct form is «Инна».",
  },
  {
    from: "ка",
    targets: [{ ru: "как", sense: "cómo" }],
    es: "El PDF separó «Ка к»; la forma correcta es «Как». La partícula «ка» conserva su propia tarjeta.",
    en: "The PDF split «Ка к»; the correct form is «Как». The particle «ка» keeps its own card.",
    splitSense: /fragmento/i,
    keepAs: "ка",
  },
  {
    from: "карт",
    targets: [{ ru: "карта", sense: "mapa" }],
    es: "El PDF partió «карт | а»; la forma correcta es «карта».",
    en: "The PDF split «карт | а»; the correct form is «карта».",
  },
  {
    from: "ком",
    targets: [{ ru: "комната", sense: "habitación" }],
    es: "El PDF partió «ком нат а»; la forma correcta es «комната».",
    en: "The PDF split «ком нат а»; the correct form is «комната».",
  },
  {
    from: "лам",
    targets: [{ ru: "лампа", sense: "lámpara" }],
    es: "El PDF partió «лам па»; la forma correcta es «лампа».",
    en: "The PDF split «лам па»; the correct form is «лампа».",
  },
  {
    from: "мск",
    targets: [{ ru: "Омск", sense: "Omsk, ciudad de Rusia", pos: "sustantivo" }],
    es: "El PDF separó «О мск»; la forma correcta es «Омск».",
    en: "The PDF split «О мск»; the correct form is «Омск».",
  },
  {
    from: "осква",
    targets: [{ ru: "Москва", sense: "Moscú" }],
    es: "El PDF separó «М осква»; la forma correcta es «Москва».",
    en: "The PDF split «М осква»; the correct form is «Москва».",
  },
  {
    from: "ото",
    targets: [{ ru: "фото", sense: "foto (palabra invariable)" }],
    es: "El PDF separó «ф ото»; la forma correcta es «фото».",
    en: "The PDF split «ф ото»; the correct form is «фото».",
  },
  {
    from: "пап",
    targets: [{ ru: "папа", sense: "papá" }],
    es: "El PDF partió «пап [а]»; la forma correcta es «папа».",
    en: "The PDF split «пап [а]»; the correct form is «папа».",
  },
  {
    from: "собйка",
    targets: [{ ru: "собака", sense: "perro" }],
    es: "El PDF leyó «собйка»; la forma correcta es «собака».",
    en: "The PDF reads «собйка»; the correct form is «собака».",
  },
  {
    from: "сум",
    targets: [{ ru: "сумка", sense: "bolsa" }],
    es: "El PDF partió «сум ка»; la forma correcta es «сумка».",
    en: "The PDF split «сум ка»; the correct form is «сумка».",
  },
  {
    from: "гброд",
    targets: [{ ru: "город", sense: "ciudad" }],
    es: "El PDF leyó «гброд»; la forma correcta es «город».",
    en: "The PDF reads «гброд»; the correct form is «город».",
  },
  {
    from: "домаш",
    targets: [
      {
        ru: "Домашнее",
        sense: "de casa / casero (en «Домашнее задание» = tarea para casa)",
      },
    ],
    es: "El PDF partió «Домаш нее»; la forma correcta es «Домашнее».",
    en: "The PDF split «Домаш нее»; the correct form is «Домашнее».",
  },
  {
    from: "комнат",
    targets: [{ ru: "комната", sense: "habitación" }],
    es: "El PDF partió «комнат а»; la forma correcta es «комната».",
    en: "The PDF split «комнат а»; the correct form is «комната».",
  },
  {
    from: "онй",
    targets: [{ ru: "они", sense: "ellos, ellas" }],
    es: "El PDF leyó «онй»; la forma correcta es «они». En presente se omite «есть»: «Они дома».",
    en: "The PDF reads «онй»; the correct form is «они». In the present, «есть» is omitted: «Они дома».",
  },
  {
    from: "подруг",
    targets: [{ ru: "подруга", sense: "amiga" }],
    es: "El PDF partió «подруг а»; la forma correcta es «подруга».",
    en: "The PDF split «подруг а»; the correct form is «подруга».",
  },
  {
    from: "стран",
    targets: [{ ru: "страна", sense: "país" }],
    es: "El PDF partió «стран а»; la forma correcta es «страна».",
    en: "The PDF split «стран а»; the correct form is «страна».",
  },
  {
    from: "тум",
    targets: [{ ru: "тут", sense: "aquí" }],
    es: "El PDF leyó «тум»; la forma correcta es «тут». Se opone a «там» (allí).",
    en: "The PDF reads «тум»; the correct form is «тут». It contrasts with «там» (there).",
  },
  {
    from: "яблок",
    targets: [{ ru: "яблоко", sense: "manzana" }],
    es: "El PDF partió «яблок о»; la forma correcta es «яблоко». «Много яблок» sí es un genitivo plural válido.",
    en: "The PDF split «яблок о»; the correct form is «яблоко». «Много яблок» is a valid genitive plural.",
  },
  {
    from: "нее",
    targets: [
      {
        ru: "Домашнее",
        sense: "de casa / casero (en «Домашнее задание» = tarea para casa)",
      },
    ],
    es: "El PDF partió «Домаш нее задание»; la forma correcta es «Домашнее». Aquí «нее» no es un pronombre suelto.",
    en: "The PDF split «Домаш нее задание»; the correct form is «Домашнее». Here «нее» is not a standalone pronoun.",
  },
  {
    from: "повтоияйте",
    targets: [
      {
        ru: "повторяйте",
        sense: "repitan (imperativo de повторять)",
        pos: "verbo",
      },
    ],
    es: "El PDF duplicó una «и»: «повтоияйте». La forma correcta es «повторяйте».",
    en: "The PDF doubled an «и»: «повтоияйте». The correct form is «повторяйте».",
  },
  {
    from: "спасйбо",
    targets: [{ ru: "Спасибо", sense: "gracias" }],
    es: "El PDF leyó «Спасйбо»; la forma correcta es «Спасибо».",
    en: "The PDF reads «Спасйбо»; the correct form is «Спасибо».",
  },
  {
    from: "молококак",
    targets: [
      { ru: "молоко", sense: "leche", pos: "sustantivo" },
      { ru: "как", sense: "cómo", pos: "adverbio" },
    ],
    es: "El OCR unió «молоко» (leche) y «как» (cómo / como). Son dos palabras vecinas, no una sola unidad.",
    en: "OCR joined «молоко» (milk) and «как» (how / like). They are two neighbouring words, not a single unit.",
  },
  {
    from: "пишитеслушайте",
    targets: [
      { ru: "Пишите", sense: "escriban (imperativo de писать)", pos: "verbo" },
      { ru: "Слушайте", sense: "escuchen (imperativo de слушать)", pos: "verbo" },
    ],
    es: "El OCR unió dos órdenes independientes: «Пишите!» y «Слушайте!». Al leer el ejercicio, sepárelas.",
    en: "OCR joined two separate commands: «Пишите!» and «Слушайте!». Split them when reading the exercise.",
  },
];

/** Nota bilingüe que deja rastro de la forma literal del PDF. */
export function ocrExampleNote(es: string, en: string): string {
  return `Del PDF: ${es} | From PDF: ${en}`;
}

/** Busca la corrección que corresponde a una entrada literal del PDF. */
export function findOcrFix(entry: DraftVocabEntry): OcrFix | undefined {
  return OCR_FIXES.find(
    (fix) =>
      fix.from === entry.ru.toLowerCase() && (!fix.onlyWhen || fix.onlyWhen(entry))
  );
}
