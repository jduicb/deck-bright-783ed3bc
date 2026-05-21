import csv
import re
import time
import requests
from bs4 import BeautifulSoup, NavigableString
from urllib.parse import urljoin
import os

BASE = "https://gaia.cs.umass.edu/kurose_ross/knowledgechecks/"
INDEX_URL = BASE
EXISTING_DECK = r"c:\Users\yossi\Desktop\study-mate\public\decks\kurose_full_with_images.tsv"

def clean(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()

def get_soup(url: str) -> BeautifulSoup:
    r = requests.get(url, timeout=20)
    r.raise_for_status()
    return BeautifulSoup(r.text, "html.parser")

def extract_section_links():
    soup = get_soup(INDEX_URL)
    links = []

    for a in soup.find_all("a", href=True):
        href = a.get("href", "")
        text = clean(a.get_text(" ", strip=True))

        if "problem.php" in href:
            full = urljoin(INDEX_URL, href)
            links.append((text, full))

    # dedupe
    seen = set()
    out = []
    for title, url in links:
        if url not in seen:
            seen.add(url)
            out.append((title, url))
    return out

def split_questions_from_page(url: str, section_title: str):
    soup = get_soup(url)
    headers = soup.find_all(["h2", "h3"])
    cards = []

    for h in headers:
        title = clean(h.get_text(" ", strip=True))
        if not title:
            continue

        block_texts = []
        node = h.find_next_sibling()
        while node and node.name not in ["h2", "h3"]:
            # Better extraction: use "\n" separator, and don't let clean() destroy it
            if hasattr(node, "get_text"):
                raw_text = node.get_text("\n", strip=True)
                for line in raw_text.split("\n"):
                    txt = clean(line)
                    if txt and not any(x in txt for x in [
                        "That's Correct",
                        "That's Incorrect",
                        "Check",
                        "Retry",
                        "Copyright",
                        "Comments welcome",
                    ]):
                        block_texts.append(txt)
            elif isinstance(node, NavigableString):
                txt = clean(str(node))
                if txt:
                    block_texts.append(txt)
            
            node = node.find_next_sibling()

        # Remove empty lines
        lines = [x for x in block_texts if x]

        question = title
        if lines:
            question += "\n\n" + lines[0]

        option_candidates = lines[1:]
        option_candidates = [
            x for x in option_candidates
            if x and not re.match(r"^\d+/\d+$", x)
        ]

        if option_candidates:
            front = question + "\n\nOptions:\n"
            for i, opt in enumerate(option_candidates, start=1):
                front += f"{i}. {opt}\n"
        else:
            front = question

        images = []
        parent = h.parent
        for img in parent.find_all("img"):
            src = img.get("src")
            if src:
                images.append(urljoin(url, src))

        cards.append({
            "Front": front.strip(),
            "Back": "TODO",
            "Tags": section_title,
            "Images": " ; ".join(images),
            "Source": url,
            "RawTitle": title,
            "RawQuestion": lines[0] if lines else "",
            "OptionCandidates": option_candidates
        })

    return cards

def load_existing_deck(filepath):
    existing = []
    if not os.path.exists(filepath):
        return existing
        
    with open(filepath, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f, delimiter='\t')
        for row in reader:
            existing.append(row)
    return existing

def normalize_text(s):
    if not s:
        return ""
    s = s.lower()
    s = re.sub(r'^\d+\.\s*', '', s)
    s = re.sub(r'^-\s*', '', s)
    s = re.sub(r'[^a-z0-9]', '', s)
    return s

def match_card(kc_card, existing_deck):
    q_norm1 = normalize_text(kc_card["RawTitle"])
    q_norm2 = normalize_text(kc_card["RawQuestion"])
    q_norm_comb = normalize_text(kc_card["RawTitle"] + " " + kc_card["RawQuestion"])
    
    matched_back = None
    for row in existing_deck:
        front = row.get("Front", "")
        f_norm = normalize_text(front)
        
        if not f_norm:
            continue
            
        if (len(f_norm) > 10 and (f_norm in q_norm_comb or q_norm_comb in f_norm)) or \
           (len(q_norm1) > 10 and q_norm1 in f_norm) or \
           (len(q_norm2) > 10 and q_norm2 in f_norm):
            matched_back = row.get("Back", "")
            break
            
    if not matched_back:
        return "TODO \u2014 להשלים ידנית אם לא נמצא בדק הקיים"
        
    options = kc_card["OptionCandidates"]
    if not options:
        return matched_back
        
    matched_indices = []
    
    # Existing back may be separated by newlines
    mb_parts = [normalize_text(p) for p in matched_back.split('\n')]
    
    for i, opt in enumerate(options, 1):
        opt_norm = normalize_text(opt)
        
        for mb_norm in mb_parts:
            if not mb_norm or not opt_norm:
                continue
            if (len(opt_norm) > 5 and opt_norm in mb_norm) or \
               (len(mb_norm) > 5 and mb_norm in opt_norm) or \
               opt_norm == mb_norm:
                matched_indices.append(str(i))
                break
                
    if matched_indices:
        return ", ".join(matched_indices)
    else:
        return matched_back

def main():
    links = extract_section_links()
    print(f"Found {len(links)} KC section links")
    
    existing_deck = load_existing_deck(EXISTING_DECK)
    print(f"Loaded {len(existing_deck)} existing cards")

    all_cards = []

    for title, url in links:
        print("Scraping:", title, url)
        try:
            cards = split_questions_from_page(url, title)
            
            for c in cards:
                back = match_card(c, existing_deck)
                all_cards.append({
                    "Front": c["Front"],
                    "Back": back,
                    "Tags": c["Tags"],
                    "Images": c["Images"],
                    "Source": c["Source"]
                })
                
            time.sleep(0.5)
        except Exception as e:
            print("ERROR:", url, e)

    out_path = r"c:\Users\yossi\Desktop\study-mate\public\decks\study_mate_kurose_all_kc_with_options.tsv"
    with open(out_path, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=["Front", "Back", "Tags", "Images", "Source"],
            delimiter="\t"
        )
        writer.writeheader()
        writer.writerows(all_cards)

    print(f"Exported {len(all_cards)} cards to {out_path}")

if __name__ == "__main__":
    main()
