import re
import urllib.request
from pathlib import Path

ROOT = Path(r"C:\Users\jmhus\Documents\GitHub\oakcrest-prep")
ASSETS = ROOT / "public" / "images"
ASSETS.mkdir(parents=True, exist_ok=True)

PAGES = {
    "about": "https://oakcrestprep.com/about/",
    "curriculum": "https://oakcrestprep.com/curriculum/",
    "enrichment": "https://oakcrestprep.com/enrichment-programs/",
    "character": "https://oakcrestprep.com/character-education-initiatives/",
    "spanish": "https://oakcrestprep.com/spanish/",
    "sign": "https://oakcrestprep.com/explorers-sign-language/",
    "careers": "https://oakcrestprep.com/careers-preschool-jobs-near-me-preschool-teacher/",
    "classrooms": "https://oakcrestprep.com/classrooms/",
    "infants": "https://oakcrestprep.com/classrooms/infants/",
    "pretoddler": "https://oakcrestprep.com/classrooms/pretoddler/",
    "toddler": "https://oakcrestprep.com/classrooms/toddler/",
    "preschool": "https://oakcrestprep.com/classrooms/preschool/",
    "prek": "https://oakcrestprep.com/classrooms/pre-k/",
    "tk": "https://oakcrestprep.com/classrooms/transitional-kindergarten/",
    "schoolage": "https://oakcrestprep.com/classrooms/school-age/",
    "ballantyne": "https://oakcrestprep.com/ballantyne/",
    "rivergate": "https://oakcrestprep.com/rivergate/",
    "tega-cay": "https://oakcrestprep.com/tega-cay/",
    "springfield": "https://oakcrestprep.com/springfield/",
    "lakewood": "https://oakcrestprep.com/lakewood-ranch/",
}

IMAGES = [
    ("https://oakcrestprep.com/wp-content/uploads/2020/02/Oakcrest-Main-Logo.png", "logo.png"),
    ("https://oakcrestprep.com/wp-content/uploads/2020/02/Stacked-Logo-1.png", "logo-stacked.png"),
    ("https://oakcrestprep.com/wp-content/uploads/2020/02/cropped-favicon-192x192.png", "favicon-192.png"),
    ("https://oakcrestprep.com/wp-content/uploads/2020/02/oakcrest-og.jpg", "og-default.jpg"),
    ("https://oakcrestprep.com/wp-content/uploads/2020/02/facebook-button.png", "facebook-button.png"),
]

OUT = ROOT / "content-scrape"
OUT.mkdir(exist_ok=True)


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 OakcrestRebuild/1.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", "replace")


def main_text(html: str) -> str:
    # Strip scripts/styles
    html = re.sub(r"<script[\s\S]*?</script>", " ", html, flags=re.I)
    html = re.sub(r"<style[\s\S]*?</style>", " ", html, flags=re.I)
    # Prefer main content region
    m = re.search(r'id="main-content"([\s\S]*?)(?:et_pb_section_0_tb_footer|id="footer")', html, re.I)
    chunk = m.group(1) if m else html
    # Remove footer contact spam duplicates somewhat by cutting at Ballantyne contact blocks in footer templates
    text = re.sub(r"<br\s*/?>", "\n", chunk, flags=re.I)
    text = re.sub(r"</p>", "\n\n", text, flags=re.I)
    text = re.sub(r"</h[1-6]>", "\n\n", text, flags=re.I)
    text = re.sub(r"<li[^>]*>", "- ", text, flags=re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"&nbsp;", " ", text)
    text = re.sub(r"&amp;", "&", text)
    text = re.sub(r"&#8211;", "–", text)
    text = re.sub(r"&#8217;|&rsquo;", "'", text)
    text = re.sub(r"&#8220;|&#8221;|&ldquo;|&rdquo;", '"', text)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


for name, url in PAGES.items():
    try:
        html = fetch(url)
        (OUT / f"{name}.html").write_text(html, encoding="utf-8")
        (OUT / f"{name}.txt").write_text(main_text(html), encoding="utf-8")
        print("OK", name, len(html))
    except Exception as e:
        print("ERR", name, e)

for url, fname in IMAGES:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        data = urllib.request.urlopen(req, timeout=60).read()
        (ASSETS / fname).write_bytes(data)
        print("IMG", fname, len(data))
    except Exception as e:
        print("IMG ERR", fname, e)

# Matterport poster via open graph / try screenshot-like thumb from matterport CDN if available
try:
    mp = "https://my.matterport.com/api/v1/player/models/1oWiDtRzdrp/thumb"
    data = urllib.request.urlopen(urllib.request.Request(mp, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
    (ASSETS / "tour-ballantyne.jpg").write_bytes(data)
    print("IMG tour-ballantyne", len(data))
except Exception as e:
    print("tour thumb err", e)

print("done")
