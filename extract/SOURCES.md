# 📚 Base de datos de fuentes — Apprusosinproblemas

> Actualizado: 26/11/2026 · Texto extraído de los PDFs originales con `pypdf`.
> Cada `text.txt` conserva marcadores `===== PAGE n =====` para localizar la página original.
> **No se modificó ningún archivo de código de la app.**

## 1. Fuentes nuevas (texto completo en `extract/`)

| Carpeta | Obra | Págs | Caracteres | Contenido |
|---|---|---:|---:|---|
| `sputnik_full` | **Спутник v1.0** (МГТУ им. Баумана) — libro completo | 464 | 614.896 | 25 уроков + «Ключи к заданиям» (pp. 429–451) |
| `trki-a1-oficial` | **Тесты по русскому языку: А1. Открытые экзаменационные материалы СПбГУ** (Златоуст, 2023) | 117 | 96.649 | Варианты 1 и 2 · 5 субтестов · контрольные матрицы |
| `trki-a2-oficial` | **Тесты по русскому языку: А2** (СПбГУ, Златоуст, 2020) | 132 | 124.888 | Варианты 1 и 2 · 5 субтестов · матрицы |
| `trki-b1-oficial` | **Тесты по русскому языку: B1** (СПбГУ, Златоуст, 2020) | 140 | 152.949 | Варианты 1 и 2 · 5 субтестов · матрицы |
| `trki-b2-oficial` | **Тесты по русскому языку: B2** (СПбГУ, Златоуст, 2021, 2-е изд.) | 156 | 166.298 | Варианты 1 и 2 · 5 субтестов · матрицы |
| `trenirovochnye-1` | **Тренировочные тесты по РКИ. I сертификационный уровень** (Андрюшина, Макова, Пращук; 8-е изд., 2020) | 121 | 139.573 | 2 варианта × 5 субтестов · контрольные матрицы |
| `trenirovochnye-2` | **Тренировочные тесты по РКИ. II сертификационный уровень** (Андрюшина, Макова; 2-е изд., 2008) | 140 | 157.319 | 2 варианта × 5 субтестов · ключи |
| `grammaticheskiy-trening` | **Грамматический тренинг. Практикум** (Даниелян М.Г., Коверина М.С.; НИУ МГСУ, 2022) | 167 | 370.019 | Практикум по грамматике РКИ |
| `glagoly-1000-az` | **Глаголы.pdf** — 1000 глаголов русского языка | 20 | 32.292 | 1000 pares numerados (columna rusa + azerí). **Al integrarlo: traducción al ESPAÑOL** (la azerí no se usa) |

## 2. Fuentes ya integradas en el código (referencia)

| Fuente | Archivos | Estado |
|---|---|---|
| Дорога в Россию 1 | `doroga1-grammar*.ts` | ✅ 15 уроков |
| Дорога в Россию 2 | `doroga2-grammar*.ts` | ✅ 7 уроков |
| Дорога в Россию 3 | `doroga3-grammar*.ts` | ✅ 9 уроков |
| СПбГУ A1 (Варианты 1 и 2) | `trki-a1-bank.ts`, `trki-a1-bank-v2.ts` + bancos de чтение/аудирование/письмо/говорение | ✅ integrado |
| Спутник v1.0 | `trki-a1-bank-sputnik.ts` | ⚠️ parcial (уроки 2, 7, 8, 9 — 29 preguntas). El libro completo ya está en `sputnik_full` |
| Red Kalinka (casos A1–A2 y B1–B2) | `redkalinka-data.ts` | ✅ integrado (texto base en `extract/extra`) |
| Teoría de casos, aspectos y conjugación | `russian-data.ts` | ✅ |

## 3. Notas de calidad

- `extract/glagoly/` es un OCR antiguo y ruidoso de la **misma** lista de 1000 verbos; `glagoly-1000-az` es la extracción limpia y lo reemplaza.
- `extract/sputnik/` es la versión parcial antigua; `sputnik_full` es la completa.
- Los libros de examen incluyen **контрольные матрицы**, pero en los PDF A1 revisados están vacías: no publican claves de respuestas. Las claves usadas en la app son derivadas por experto y se presentan como orientativas.
- Todos los archivos tienen 0 páginas vacías, salvo 1 página en B1 (probablemente en blanco) y 1 página corta en A2.
- Pendiente de integrar en código: A2, B1, B2, Тренировочные I/II, Грамматический тренинг, 1000 verbos y Спутник completo.
  - Los 1000 verbos se integrarán con **traducción al español** (el original solo trae azerí; la columna azerí se descarta).
