import requests
from bs4 import BeautifulSoup
import csv
import re
import os
import base64
from urllib.parse import urljoin

BASE_URL = "https://gaia.cs.umass.edu/kurose_ross/interactive/"
INDEX_URL = BASE_URL + "index.php"
OUTPUT_TSV = "public/decks/study_mate_kurose_interactive.tsv"
IMAGES_DIR = "public/decks/images/"

# Make sure images directory exists
os.makedirs(IMAGES_DIR, exist_ok=True)

def parse_interactive_problems():
    print(f"Fetching index from {INDEX_URL}...")
    try:
        response = requests.get(INDEX_URL)
        response.raise_for_status()
    except Exception as e:
        print(f"Failed to fetch index: {e}")
        return

    soup = BeautifulSoup(response.text, 'html.parser')
    
    problems = []
    current_chapter_title = "Unknown Chapter"
    current_chapter_num = ""

    # Find the container with all the links
    # The links are typically just in the body or a specific container. Let's iterate through all elements.
    for tag in soup.find_all(['h5', 'a']):
        if tag.name == 'h5':
            current_chapter_title = tag.get_text(strip=True)
            # Try to extract chapter number
            m = re.search(r"Chapter\s+(\d+)", current_chapter_title, re.IGNORECASE)
            if m:
                current_chapter_num = m.group(1)
        elif tag.name == 'a':
            href = tag.get('href')
            # Links to problems look like 'circuit_switching.php' or 'https://.../circuit_switching.php'
            # Let's filter to those containing '.php' and not 'index.php' or external links
            if href and '.php' in href and 'index.php' not in href and 'tutor.php' not in href and 'about.php' not in href and 'lectures.php' not in href and 'ppt.php' not in href and 'wireshark.php' not in href and 'authors.php' not in href and 'contact.php' not in href and 'publisher.php' not in href and 'instructor.php' not in href:
                title = tag.get_text(strip=True)
                full_url = urljoin(BASE_URL, href)
                # Avoid duplicates
                if not any(p['url'] == full_url for p in problems):
                    problems.append({
                        'chapter_title': current_chapter_title,
                        'chapter_num': current_chapter_num,
                        'title': title,
                        'url': full_url
                    })

    print(f"Found {len(problems)} interactive problems.")

    results = []
    
    session = requests.Session()
    
    for idx, prob in enumerate(problems):
        print(f"Processing {idx+1}/{len(problems)}: {prob['title']} ({prob['url']})")
        try:
            res = session.get(prob['url'], timeout=10)
            res.raise_for_status()
        except Exception as e:
            print(f"  Error fetching {prob['url']}: {e}")
            continue
            
        p_soup = BeautifulSoup(res.text, 'html.parser')
        container = p_soup.find(id='maincontainer')
        
        if not container:
            print(f"  No #maincontainer found in {prob['url']}")
            continue
            
        # Get scenario text (usually the first <p> after <h3>)
        h3 = container.find('h3')
        scenario_text = ""
        if h3:
            p_tag = h3.find_next_sibling('p')
            if p_tag:
                scenario_text = p_tag.get_text(strip=True)
                
        # Image
        img_tag = container.find('img')
        img_local_path = ""
        if img_tag and img_tag.get('src'):
            src = img_tag.get('src')
            # Handle base64
            if src.startswith('data:image'):
                try:
                    header, encoded = src.split(',', 1)
                    ext = "png"
                    if "jpeg" in header or "jpg" in header:
                        ext = "jpg"
                    elif "gif" in header:
                        ext = "gif"
                    
                    # Generate a safe filename
                    safe_title = re.sub(r'[^a-zA-Z0-9]', '_', prob['title']).strip('_')
                    filename = f"interactive_{prob['chapter_num']}_{safe_title}.{ext}"
                    filepath = os.path.join(IMAGES_DIR, filename)
                    
                    with open(filepath, "wb") as f:
                        f.write(base64.b64decode(encoded))
                    
                    img_local_path = f"images/{filename}"
                except Exception as e:
                    print(f"  Failed to save base64 image: {e}")
            else:
                # Handle normal URL image (download it)
                try:
                    img_url = urljoin(prob['url'], src)
                    ext = img_url.split('.')[-1]
                    if len(ext) > 4 or not ext.isalnum():
                        ext = "png"
                        
                    safe_title = re.sub(r'[^a-zA-Z0-9]', '_', prob['title']).strip('_')
                    filename = f"interactive_{prob['chapter_num']}_{safe_title}.{ext}"
                    filepath = os.path.join(IMAGES_DIR, filename)
                    
                    img_res = session.get(img_url, timeout=10)
                    if img_res.status_code == 200:
                        with open(filepath, "wb") as f:
                            f.write(img_res.content)
                        img_local_path = f"images/{filename}"
                except Exception as e:
                    print(f"  Failed to download image {src}: {e}")

        # Solutions (Explanations)
        solution_div = container.find(id='solution')
        explanations = {}
        if solution_div:
            # We will split explanations by the numbered list format "1.", "2."
            sol_text = solution_div.get_text(separator='\n').strip()
            # Regex to find numbers followed by dot at start of line
            matches = re.finditer(r"^\s*(\d+)\.\s*(.*?)(?=^\s*\d+\.|\Z)", sol_text, re.MULTILINE | re.DOTALL)
            for match in matches:
                q_num = match.group(1)
                exp = match.group(2).strip()
                explanations[q_num] = exp
        
        # Iterate over questions (forms with id starting with 'question')
        forms = container.find_all('form', id=re.compile(r"^question\d+"))
        
        for form in forms:
            form_id = form.get('id') # e.g. "question1"
            q_num_match = re.search(r"(\d+)", form_id)
            if not q_num_match:
                continue
            q_num = q_num_match.group(1)
            
            # Find the label
            label = form.find('label')
            q_text = label.get_text(strip=True) if label else ""
            
            # Find the short answer
            ans_input = form.find('input', id=f"q{q_num}answer")
            short_ans = ans_input.get('value', '').strip() if ans_input else ""
            
            # If there's an explanation, we prefer it, else fallback to short answer
            full_ans = explanations.get(q_num, "")
            if full_ans and short_ans and short_ans.lower() not in full_ans.lower():
                 # Sometimes explanation might not literally contain the short answer, but we'll just format it nicely.
                 final_ans = f"**Answer:** {short_ans}\n\n**Explanation:**\n{full_ans}"
            elif full_ans:
                 final_ans = full_ans
            else:
                 final_ans = short_ans
                 
            if not q_text:
                continue
                
            # Build Front (Scenario + Question)
            front_parts = []
            if prob['title']:
                front_parts.append(f"**{prob['title']}**")
            if scenario_text:
                front_parts.append(scenario_text)
            front_parts.append(f"**Question:** {q_text}")
            
            front = "<br><br>".join(front_parts)
            back = final_ans.replace("\n", "<br>")
            
            results.append({
                'Chapter': prob['chapter_title'],
                'Section': prob['title'],
                'Chapter_Num': prob['chapter_num'],
                'Section_Num': "",
                'Front': front,
                'Back': back,
                'Image': img_local_path
            })

    # Write to TSV
    print(f"Writing {len(results)} interactive problems to {OUTPUT_TSV}...")
    with open(OUTPUT_TSV, "w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f, delimiter="\t")
        writer.writerow(["Chapter", "Section", "Chapter_Num", "Section_Num", "Front", "Back", "Image"])
        for r in results:
            writer.writerow([r['Chapter'], r['Section'], r['Chapter_Num'], r['Section_Num'], r['Front'], r['Back'], r['Image']])
            
    print("Export complete.")

if __name__ == "__main__":
    parse_interactive_problems()
