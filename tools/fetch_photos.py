#!/usr/bin/env python3
"""
Downloads the freely licensed South Sudan photos used on the site from Wikimedia
Commons, crops them to the layouts, saves WebP files to site/assets/img/photos/
and writes the photo credits page (src/pages/credits.html).

Run:  python -X utf8 tools/fetch_photos.py [cache_dir]

These are NOT photos of SYNC Foundation's own activities. Replace them with SYNC's
own photographs (with consent records) as they become available, and keep the file
names or update the paths in src/pages.
"""
import html, json, os, re, subprocess, sys, time, urllib.parse, urllib.request
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "tools", ".photo-cache")
OUT = os.path.join(ROOT, "site", "assets", "img", "photos")
UA = "sync-foundation-site-builder/1.0"
os.makedirs(CACHE, exist_ok=True)
os.makedirs(OUT, exist_ok=True)

# key -> (Commons file title, plain-language description used in alt text and credits)
SOURCES = {
    "keliko":   ("Keliko Women at work.jpg", "Two women winnowing harvested grain outdoors"),
    "farming12": ("Women clearing a communial land for farming in South Sudan.jpg", "Women clearing communal land for farming"),
    "farming14": ("Women clearing land for communial farming in South Sudan.jpg", "Women working together to clear farmland"),
    "farming15": ("Women resting in the shade after clearing their communial land for farming in South Sudan.jpg", "A farming group resting in the shade of trees"),
    "drilling": ("Drilling for clean water (7534901370).jpg", "A technician working on a water borehole drilling rig"),
    "sewing":   ("Yrkesskole i Sør-Sudan (4711438466).jpg", "A young woman at a sewing machine in a vocational school"),
    "data":     ("SSD Wikimedia users2.jpg", "Young people learning digital skills together at a workshop"),
    "health":   ("A school health club in Upper Nile (7534914076).jpg", "Community members at a school health club session in Upper Nile"),
    "renk":     ("Sanitation projects in Renk, South Sudan (24858775997).jpg", "People collecting water at a community water point in Renk"),
    "juba":     ("Juba City.jpg", "A view over Juba"),
    "fishing":  ("Youths preparing the fishing nets ready to be used in South Sudan.png", "Young men preparing fishing nets by a wetland"),
    "didinga":  ("Didinga cultural dressing.jpg", "Women in traditional Didinga dress"),
    "cattle":   ("Cattle of the Dinka people, Juba, South Sudan - 20101230-03.jpg", "Cattle near Juba"),
}

# name, source key, width, height, focus x, focus y (0-1), mirror image
OUTPUTS = [
    ("hero",             "keliko",    1920, 960, .50, .12, True),
    ("about-main",       "farming12",  900, 1100, .58, .55, False),
    ("about-inset",      "drilling",   600, 800, .42, .50, False),
    ("what-health",      "health",     800, 1000, .70, .50, False),
    ("what-wash",        "renk",       800, 1000, .50, .50, False),
    ("what-food",        "farming14",  800, 1000, .55, .55, False),
    ("gift-data",        "data",      1000, 700, .50, .50, False),
    ("gift-youth",       "sewing",    1000, 700, .62, .50, False),
    ("gift-culture",     "didinga",   1000, 700, .50, .45, False),
    ("where-remote",     "farming15",  800, 1000, .50, .55, False),
    ("p-health",         "health",    1200, 900, .65, .50, False),
    ("p-wash",           "renk",      1200, 900, .50, .50, False),
    ("p-food",           "farming14", 1200, 900, .55, .55, False),
    ("p-youth",          "fishing",   1200, 900, .35, .55, False),
    ("p-data",           "data",      1200, 900, .50, .50, False),
    ("p-culture",        "didinga",   1200, 900, .50, .45, False),
    ("p-gbv",            "cattle",    1200, 900, .40, .50, False),
    ("skills",           "sewing",    1200, 900, .60, .50, False),
    ("news-site",        "juba",       800, 500, .35, .55, False),
    ("hero-youth",       "sewing",    1920, 960, .50, .50, False),
    ("hero-wash",        "renk",      1620, 810, .50, .50, False),
    ("hero-food",        "farming14", 1600, 800, .50, .55, False),
    ("hero-health",      "health",    1920, 960, .50, .50, False),
    ("vol-band",         "data",      1920, 760, .50, .45, False),
    ("strip-health",     "health",     640, 640, .72, .50, False),
    ("strip-renk",       "renk",       640, 640, .50, .50, False),
    ("strip-sewing",     "sewing",     640, 640, .62, .50, False),
    ("strip-fishing",    "fishing",    640, 640, .28, .55, False),
    ("banner-about",     "data",      1600, 560, .50, .45, False),
    ("about-overview",   "data",      1200, 900, .50, .50, False),
    ("banner-programs",  "farming14", 1600, 560, .55, .55, False),
    ("banner-impact",    "juba",      1600, 560, .40, .50, False),
    ("banner-news",      "data",      1600, 560, .50, .40, False),
    ("banner-involved",  "sewing",    1600, 560, .60, .45, False),
    ("banner-contact",   "juba",      1600, 560, .60, .55, False),
    ("banner-donate",    "keliko",    1600, 560, .50, .30, False),
]


def commons(**p):
    p["format"] = "json"
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(p)
    for attempt in range(6):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=40))
        except Exception as e:
            print("  api retry", attempt, e)
            time.sleep(8 * (attempt + 1))
    raise SystemExit("Commons API unavailable")


def valid(path):
    try:
        with Image.open(path) as im:
            im.load()
        return True
    except Exception:
        return False


def download(url, dest):
    for attempt in range(6):
        r = subprocess.run(["curl", "-sL", "-m", "120", "-A", UA, "-o", dest, "-w", "%{http_code}", url], capture_output=True, text=True)
        if r.stdout.strip() == "200" and os.path.getsize(dest) > 5000 and valid(dest):
            return
        print("  download retry", attempt, r.stdout)
        time.sleep(8 * (attempt + 1))
    raise SystemExit("Download failed: " + url)


def strip(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()


info = {}
titles = ["File:" + t for t, _ in SOURCES.values()]
resp = commons(action="query", titles="|".join(titles), prop="imageinfo", iiprop="url|size|extmetadata", iiurlwidth=2200)
by_title = {p["title"]: p for p in resp["query"]["pages"].values()}
for key, (title, desc) in SOURCES.items():
    page = by_title.get("File:" + title) or by_title.get("File:" + title.replace("_", " "))
    if not page:
        raise SystemExit("Not found on Commons: " + title)
    ii = page["imageinfo"][0]
    md = ii["extmetadata"]
    info[key] = dict(
        title=title, desc=desc, page=ii["descriptionurl"],
        author=strip(md.get("Artist", {}).get("value")) or "Unknown",
        license=md.get("LicenseShortName", {}).get("value", ""),
        license_url=md.get("LicenseUrl", {}).get("value", ""),
        url=ii.get("thumburl") if ii["width"] > 2200 else ii["url"],
    )

for key, meta in info.items():
    dest = os.path.join(CACHE, key + ".img")
    if not os.path.exists(dest) or not valid(dest):
        print("downloading", key)
        download(meta["url"], dest)
        time.sleep(3)

opened = {}
for name, key, w, h, fx, fy, flip in OUTPUTS:
    if key not in opened:
        opened[key] = Image.open(os.path.join(CACHE, key + ".img")).convert("RGB")
    im = opened[key]
    sw, sh = im.size
    r = w / h
    if sw / sh > r:
        cw, ch = int(sh * r), sh
    else:
        cw, ch = sw, int(sw / r)
    x0 = max(0, min(sw - cw, int(fx * sw - cw / 2)))
    y0 = max(0, min(sh - ch, int(fy * sh - ch / 2)))
    out = im.crop((x0, y0, x0 + cw, y0 + ch)).resize((w, h), Image.LANCZOS)
    if flip:
        out = out.transpose(Image.FLIP_LEFT_RIGHT)
    q = 62 if w >= 1600 else 76
    path = os.path.join(OUT, name + ".webp")
    out.save(path, "WEBP", quality=q, method=6)
    print("wrote", name, os.path.getsize(path) // 1024, "KB")

# ---- credits page ----
rows = []
for key, m in sorted(info.items(), key=lambda kv: kv[1]["desc"]):
    lic = html.escape(m["license"])
    if m["license_url"]:
        lic = f'<a href="{html.escape(m["license_url"])}" rel="noopener">{lic}</a>'
    rows.append(
        f'          <tr><td>{html.escape(m["desc"])}</td><td>{html.escape(m["author"])}</td><td>{lic}</td>'
        f'<td><a href="{html.escape(m["page"])}" rel="noopener">Wikimedia Commons</a></td></tr>'
    )
page = f"""<!--
title: Photo credits
description: Credits and licences for the photographs on the SYNC Foundation website.
nav: credits
-->
    <section class="sy-page-hero sy-page-hero--plain" aria-labelledby="page-title">
      <div class="sy-container">
        <ol class="sy-breadcrumb" aria-label="Breadcrumb"><li><a href="index.html">Home</a></li><li aria-current="page">Photo credits</li></ol>
        <p class="sy-eyebrow">Photo credits</p>
        <h1 id="page-title">Photo credits</h1>
        <p class="sy-lead">The photographs on this website were taken in South Sudan and are shared under open licences. They show life in South Sudan; they are not necessarily photographs of SYNC Foundation&rsquo;s own activities. We thank the photographers.</p>
      </div>
    </section>
    <section class="sy-section">
      <div class="sy-container">
        <div class="sy-table-wrap">
        <table class="sy-facts sy-credits">
          <caption class="sy-visually-hidden">Photograph credits</caption>
          <thead><tr><th scope="col">Photograph</th><th scope="col">Photographer or source</th><th scope="col">Licence</th><th scope="col">Original</th></tr></thead>
          <tbody>
{chr(10).join(rows)}
          </tbody>
        </table>
        </div>
        <p class="sy-caption sy-mt-8">Images were cropped and resized for the web. We will replace these with SYNC Foundation&rsquo;s own photographs, taken with the consent of the people shown, as they become available.</p>
      </div>
    </section>
"""
with open(os.path.join(ROOT, "src", "pages", "credits.html"), "w", encoding="utf-8") as f:
    f.write(page)
json.dump(info, open(os.path.join(CACHE, "credits.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print("done")
