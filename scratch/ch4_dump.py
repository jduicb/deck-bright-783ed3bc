from __future__ import annotations

import csv
import sys
from pathlib import Path


rows = list(csv.DictReader(Path("public/decks/study_mate_kurose_merged_he_clean.tsv").open(encoding="utf-8", newline=""), delimiter="\t"))
ids = set(sys.argv[1:])
for r in rows:
    if not r["CardID"].startswith("c4"):
        continue
    if ids and r["CardID"] not in ids:
        continue
    opts = [o.strip() for o in r["Options"].split("|") if o.strip()]
    print("=" * 100)
    print(f"{r['CardID']} opts={len(opts)} image={r['Images']!r}")
    print(f"Source: {r['Source']}")
    print(f"Front: {r['Front']}")
    print(f"Back: {r['Back']}")
    if opts:
        print("Options:")
        for i, opt in enumerate(opts, 1):
            print(f"  {i}. {opt}")
