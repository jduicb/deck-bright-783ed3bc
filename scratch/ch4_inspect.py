from __future__ import annotations

import csv
import json
import re
from pathlib import Path


ROOT = Path(".")
CLEAN = ROOT / "public/decks/study_mate_kurose_merged_he_clean.tsv"
HE = ROOT / "public/decks/study_mate_kurose_merged_he.tsv"
EN = ROOT / "public/decks/study_mate_kurose_merged.tsv"


def read_tsv(path: Path) -> tuple[list[str], list[dict[str, str]]]:
    with path.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f, delimiter="\t")
        return list(reader.fieldnames or []), list(reader)


headers, rows = read_tsv(CLEAN)
_, en_rows = read_tsv(EN)
c4 = [r for r in rows if r["CardID"].startswith("c4")]
en_c4 = [r for r in en_rows if r["CardID"].startswith("c4")]

figure_words = [
    "באיור",
    "בתרשים",
    "בטבלה",
    "מוצג למטה",
    "shown below",
    "in the figure",
    "in the table",
    "figure",
    "diagram",
    "table",
    "forwarding table",
    "NAT table",
    "OpenFlow",
]
feedback = ["מצטערים", "התשובה שלך", "כאן", "ניתן למצוא עוד", "Sorry", "Your answer", "Not quite"]


def local_image_exists(image: str) -> bool:
    if image.startswith("/img/"):
        return (ROOT / "public" / image.lstrip("/")).exists()
    if image.startswith("/decks/images/"):
        return (ROOT / "public" / image.lstrip("/")).exists()
    return True


todo = [r["CardID"] for r in c4 if not r["Back"].strip() or "TODO" in r["Back"]]
bad_numeric = []
for r in c4:
    options = [o for o in r["Options"].split("|") if o]
    back = r["Back"].strip()
    if options and re.fullmatch(r"[\d,\s]+", back or ""):
        for n in re.findall(r"\d+", back):
            if not (1 <= int(n) <= len(options)):
                bad_numeric.append({"CardID": r["CardID"], "Back": back, "OptionCount": len(options)})

garbage = []
for r in c4:
    for p in feedback:
        if p in r["Options"] or p in r["Back"] or p in r["Front"]:
            garbage.append({"CardID": r["CardID"], "Pattern": p})

figure_no_image = []
missing_local_images = []
for r in c4:
    images = [i.strip() for i in r["Images"].split("|") if i.strip()]
    if any(w.lower() in r["Front"].lower() for w in figure_words) and not images:
        figure_no_image.append(r["CardID"])
    for img in images:
        if not local_image_exists(img):
            missing_local_images.append({"CardID": r["CardID"], "Image": img})

numeric_open = [
    {"CardID": r["CardID"], "Front": r["Front"][:160], "Back": r["Back"]}
    for r in c4
    if not r["Options"].strip() and re.fullmatch(r"[\d,\s.]+", r["Back"].strip() or "")
]

matching_numeric = [
    {"CardID": r["CardID"], "Front": r["Front"][:180], "Back": r["Back"]}
    for r in c4
    if re.search(r"התא|match|התאם", r["Front"], re.I) and re.fullmatch(r"[\d,\s]+", r["Back"].strip() or "")
]

samples = []
sample_ids: list[str] = []
for candidate in ["c4s1_q1", "c4s2_q1", "c4s3_q1", "c4_q1", "c4_q20"]:
    if any(r["CardID"] == candidate for r in c4):
        sample_ids.append(candidate)
if len(sample_ids) < 5:
    sample_ids.extend([r["CardID"] for r in c4 if r["CardID"] not in sample_ids][: 5 - len(sample_ids)])
for cid in sample_ids[:5]:
    r = next(x for x in c4 if x["CardID"] == cid)
    samples.append(
        {
            "CardID": cid,
            "Front": r["Front"][:300],
            "Back": r["Back"][:300],
            "Options": r["Options"][:300],
            "Images": r["Images"],
            "Source": r["Source"],
        }
    )

image_files = []
for base in [ROOT / "public/decks/images", ROOT / "public/img"]:
    if base.exists():
        for p in base.rglob("*"):
            if p.is_file() and re.search(
                r"(chapter[_ -]?4|interactive[_ -]?4|c4|prefix|subnet|nat|openflow|ipv6|packet|scheduling|forward)",
                p.name,
                re.I,
            ):
                image_files.append(str(p))

en_by = {r["CardID"]: r for r in en_c4}
option_count_diffs = []
numeric_back_diffs = []
for r in c4:
    e = en_by.get(r["CardID"])
    if not e:
        continue
    he_count = len([o for o in r["Options"].split("|") if o])
    en_count = len([o for o in e["Options"].split("|") if o])
    if he_count != en_count:
        option_count_diffs.append({"CardID": r["CardID"], "HEOptions": he_count, "ENOptions": en_count})
    hb = r["Back"].strip()
    eb = e["Back"].strip()
    if re.fullmatch(r"[\d,\s]+", hb or "") and re.fullmatch(r"[\d,\s]+", eb or "") and hb != eb:
        numeric_back_diffs.append({"CardID": r["CardID"], "HEBack": hb, "ENBack": eb, "HEOptions": he_count, "ENOptions": en_count})

out = {
    "headers": headers,
    "total_rows": len(rows),
    "chapter4_rows": len(c4),
    "english_chapter4_rows": len(en_c4),
    "first_ids": [r["CardID"] for r in c4[:10]],
    "last_ids": [r["CardID"] for r in c4[-10:]],
    "sample_cards": samples,
    "chapter4_image_candidates": image_files[:120],
    "todo_or_empty_back": todo,
    "bad_numeric_backs": bad_numeric,
    "garbage_hits": garbage,
    "figure_mentions_no_image": figure_no_image,
    "missing_local_images": missing_local_images,
    "numeric_open_answers": numeric_open,
    "matching_numeric_backs": matching_numeric,
    "option_count_diffs": option_count_diffs[:120],
    "numeric_back_diffs": numeric_back_diffs[:120],
}

print(json.dumps(out, ensure_ascii=True, indent=2))
