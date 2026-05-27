from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urlparse, unquote
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
DECKS_DIR = ROOT / "public" / "decks"
IMG_DIR = DECKS_DIR / "images" / "kurose"

IMG_DIR.mkdir(parents=True, exist_ok=True)

URL_RE = re.compile(r"https?://[^\s\t;,|'\"<>)]+")

def safe_name_from_url(url: str) -> str:
    path = unquote(urlparse(url).path)
    parts = [p for p in path.split("/") if p]

    filename = parts[-1]
    parent = parts[-2] if len(parts) >= 2 else "img"

    name = f"{parent}_{filename}"
    return re.sub(r"[^A-Za-z0-9._-]", "_", name)

def download_image(url: str) -> str:
    filename = safe_name_from_url(url)
    out_path = IMG_DIR / filename

    if not out_path.exists():
        print(f"Downloading: {url}")
        req = Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urlopen(req, timeout=30) as response, open(out_path, "wb") as f:
            shutil.copyfileobj(response, f)

    return f"/decks/images/kurose/{filename}"

for tsv_path in DECKS_DIR.glob("*.tsv"):
    text = tsv_path.read_text(encoding="utf-8-sig")

    if "http://" not in text and "https://" not in text:
        continue

    original_text = text

    def replace_url(match):
        url = match.group(0)
        try:
            return download_image(url)
        except Exception as e:
            print(f"FAILED: {url} -> {e}")
            return url

    new_text = URL_RE.sub(replace_url, text)

    backup_path = tsv_path.with_suffix(tsv_path.suffix + ".bak")
    if not backup_path.exists():
        backup_path.write_text(original_text, encoding="utf-8")

    tsv_path.write_text(new_text, encoding="utf-8")
    print(f"Updated: {tsv_path.name}")

print("Done.")
