from __future__ import annotations

import csv
from pathlib import Path


rows = list(csv.DictReader(Path("public/decks/study_mate_kurose_merged_he_clean.tsv").open(encoding="utf-8", newline=""), delimiter="\t"))
for r in rows:
    if not r["CardID"].startswith("c4_q"):
        continue
    print(f"{r['CardID']}: img={r['Images']!r} back={r['Back'][:120]!r} front={r['Front'][:190]!r}")
