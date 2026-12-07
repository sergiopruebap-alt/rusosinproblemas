#!/usr/bin/env python3
"""Generate the authored content files from the independent evidence.

Reads:
    extract/kalinka/manifest.jsonl
    extract/kalinka/raw/a1a2.items.jsonl
    extract/kalinka/raw/a1a2.keymap.jsonl
    extract/kalinka/raw/a1a2.exercises.jsonl
    src/data/kalinka/rules.json

Writes:
    extract/kalinka/content/A1-A2/<chapter>/ex<NN>.json

The generator is mechanical: prompts and answers come from the PDF extraction
and the answer key. Human curation (distractors, notes, error tokens) is applied
on top of these drafts in the authored files.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

BOOK = "A1-A2"
CONTENT = Path("extract") / "kalinka" / "content" / BOOK
PUNCT = ".,!?;:!?()[]«»\"'„“…–—"


def norm(value: str) -> str:
    value = value.replace("\u0301", "").replace("\u00b4", "").replace("ё", "е").replace("Ё", "Е")
    value = value.lower()
    value = re.sub(r"\s+", " ", value).strip()
    value = re.sub(r"[.,!?;:!?()\[\]«»\"'„“…–—\s]+$", "", value)
    return value.strip()


def tokens_of(text: str) -> list[str]:
    out = []
    for raw in re.split(r"\s+", text.strip()):
        token = re.sub(r"[^\w\sА-Яа-яёЁ]", "", raw, flags=re.UNICODE)
        token = token.strip("".join(PUNCT)).strip()
        if token:
            out.append(token)
    return out


BLANK_RUN = re.compile(r"[.\-…]{2,}")


def find_blank_index(text: str) -> int | None:
    raw_tokens = [t for t in re.split(r"\s+", (text or "").strip()) if t.strip()]
    for i, tok in enumerate(raw_tokens):
        core = tok.strip("".join(PUNCT)).strip()
        if not core:
            if tok.strip():
                return i
            continue
        if set(core) <= set(" .-…") and core:
            return i
        if BLANK_RUN.search(tok):
            return i
    return None


def err_token_index(sentence_tokens: list[str], key_answer: str) -> int:
    key_tokens = [k for k in re.split(r"\s+", key_answer.strip()) if k.strip(".,!?;:!?()[]\"'«»„…")]
    if len(key_tokens) == 1:
        key = norm(key_tokens[0])
        prefix_len = max(2, int(len(key) * 0.4))
        for i, tok in enumerate(sentence_tokens):
            t = norm(tok)
            if t == key:
                return i
            if len(t) > prefix_len and t.startswith(key[:prefix_len]):
                return i
        return 0
    for i, tok in enumerate(sentence_tokens):
        t = norm(tok)
        if any(norm(k) == t for k in key_tokens):
            continue
        for k in key_tokens:
            kn = norm(k)
            if len(kn) > 2 and t.startswith(kn[: max(2, int(len(kn) * 0.4))]):
                return i
    return 0


def build_item(row: dict, key: dict, raw: dict, override: bool) -> dict:
    source_key = row["sourceKey"]
    task_type = row["taskType"]
    item: dict = {
        "sourceKey": source_key,
        "promptRu": "",
        "taskType": task_type,
        "caseIds": row.get("caseIds") or [row["chapter"]],
        "keyAnswer": key.get("keyAnswer") or "",
        "acceptedAnswers": [key.get("keyAnswer") or ""],
    }
    if task_type == "fill":
        text = raw.get("text") or ""
        item["promptRu"] = text
        blank_index = find_blank_index(text)
        if blank_index is not None:
            item["blankIndex"] = blank_index
    elif task_type == "open":
        # The prompt is what the PDF prints for the item (the sentence to turn
        # into a question, or the words to order); the instruction is shown
        # separately by the view.
        item["promptRu"] = (raw.get("text") or "").strip() or row.get("instruction") or ""
        item["modelAnswer"] = key.get("keyAnswer") or ""
    elif task_type == "correct_error":
        text = raw.get("text") or ""
        toks = tokens_of(text)
        item["promptRu"] = text
        item["tokens"] = toks
        item["errorTokenIndex"] = err_token_index(toks, key.get("keyAnswer") or "")
    elif task_type == "choice":
        text = raw.get("text") or ""
        m = re.match(r"^(.*?)\s*\((.*)\)", text.strip())
        if not m:
            # Options in the middle or at the start: «Переводчику (нужен /
            # нужна) словарь.». The gap goes where the PDF prints the options,
            # so the rest of the sentence is never lost.
            mid = re.search(r"\(([^()]*)\)", text.strip())
            if not mid:
                raise RuntimeError(f"unparsed choice {source_key}: {text}")
            head, tail = text.strip()[:mid.start()], text.strip()[mid.end():]
            if head.strip() and not tail.strip():
                raise RuntimeError(f"unparsed choice {source_key}: {text}")
            stem = (head + " " + "." * 17 + " " + tail).strip()
            group = mid.group(1)
        else:
            stem = m.group(1).strip().rstrip(" -").strip()
            group = m.group(2)
        opts = [
            o.strip().strip(".,!?;:!?()[]\"'«»„…").strip()
            for o in re.split(r"[/,]", group)
            if o.strip()
        ]
        correct = None
        for o in opts:
            if norm(o) == norm(key.get("keyAnswer") or ""):
                correct = o
        deduped: list[str] = []
        for o in opts:
            if any(norm(x) == norm(o) for x in deduped):
                continue
            deduped.append(o)
        item["promptRu"] = stem or row.get("instruction") or ""
        item["options"] = []
        correct_value = None
        for o in deduped:
            if norm(o) == norm(key.get("keyAnswer") or ""):
                correct_value = o
        for o in deduped:
            opt = {"value": o, "correct": o == correct_value, "origin": "pdf"}
            if not opt["correct"]:
                opt["errorTag"] = "number"
            item["options"].append(opt)
    elif task_type == "sort":
        key_answer = key.get("keyAnswer") or ""
        columns: list[str] = []
        by_token: list[int] = []
        tokens: list[str] = []
        label_matches = list(re.finditer(r"([a-zA-Z][a-zA-Zа-яА-ЯёЁ]*):", key_answer))
        for m in label_matches:
            columns.append(m.group(1).strip())
        for i, m in enumerate(label_matches):
            start = m.end()
            nxt = label_matches[i + 1] if i + 1 < len(label_matches) else None
            end = nxt.start() if nxt else len(key_answer)
            for w in re.split(r"[,;]", key_answer[start:end]):
                w = w.strip()
                if not w:
                    continue
                tokens.append(w)
                by_token.append(i)
        item["promptRu"] = row.get("instruction") or ""
        item["tokens"] = tokens
        item["columns"] = columns
        item["columnByToken"] = by_token
    elif task_type == "order":
        raise RuntimeError(f"order needs manual authoring: {source_key}")
    return item

def main() -> int:
    items_raw = []
    for line in open("extract/kalinka/raw/a1a2.items.jsonl", encoding="utf-8"):
        if line.strip():
            items_raw.append(json.loads(line))
    keymap = {}
    for line in open("extract/kalinka/raw/a1a2.keymap.jsonl", encoding="utf-8"):
        if line.strip():
            r = json.loads(line)
            keymap[r["sourceKey"]] = r
    groups: dict[tuple[str, int], list[dict]] = {}
    for r in man:
        groups.setdefault((r["chapter"], r["exercise"]), []).append(r)

    for (chapter, exercise) in sorted(groups, key=lambda k: (k[0], k[1])):
        rows = sorted(groups[(chapter, exercise)], key=lambda r: r["itemNumber"])
        items = []
        for row in rows:
            key = keymap.get(row["sourceKey"], {})
            raw = {}
            for it in items_raw:
                if (
                    it.get("chapter") == chapter
                    and it.get("exercise") == exercise
                    and it.get("itemNumber") == row["itemNumber"]
                ):
                    raw = it
                    break
            item = build_item(row, key, raw, key.get("keyKind") in ("override", "renumbered"))
            item["sourceKey"] = row["sourceKey"]
            item["ruleRef"] = f"{BOOK}|{chapter}|ex{exercise}"
            item["verification"] = "verified" if key.get("keyKind") in ("override", "renumbered") else "unverified"
            items.append(item)
        target_dir = CONTENT / chapter
        target_dir.mkdir(parents=True, exist_ok=True)
        target = target_dir / f"ex{exercise:02d}.json"
        payload = {"ruleRef": f"{BOOK}|{chapter}|ex{exercise}", "items": items}
        target.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"wrote {target} items={len(items)}")
    return 0


if __name__ == "__main__":
    man = []
    for line in open("extract/kalinka/manifest.jsonl", encoding="utf-8"):
        if line.strip():
            man.append(json.loads(line))
    raise SystemExit(main())
