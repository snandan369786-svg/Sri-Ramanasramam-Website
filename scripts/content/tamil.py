"""Convert the old site's Tamil pages into content for the new Tamil section (/ta).

The Tamil text is the Ashram's own; nothing is machine-translated.

usage: python3 -I tamil.py <tamil_extract_dir> <nav.ts> <public_dir> <out_json>
"""
import json, os, re, sys, urllib.parse

EXTRACT, NAV, PUBLIC, OUT = sys.argv[1:5]
ORIGIN = "https://www.gururamana.org"

# Old Tamil page file -> (new Tamil route, English counterpart, Tamil title)
PAGES = {
    "home": ("/ta", "/", "முகப்பு"),
    "Bhagavan_mugappu": ("/ta/bhagavan", "/bhagavan", "பகவான் ஸ்ரீ ரமண மகரிஷி"),
    "Bhagavan_bala-paruvam": ("/ta/bhagavan/early-life", "/bhagavan/early-life", "பால பருவம்"),
    "Bhagavan_annamalai-vaasam": ("/ta/bhagavan/at-arunachala", "/bhagavan/at-arunachala", "அண்ணாமலை வாசம்"),
    "Arunachala_arunachala": ("/ta/arunachala", "/arunachala", "அருணாசலம்"),
    "upadesangal": ("/ta/teachings", "/teachings", "உபதேசங்கள்"),
    "ramanashramam": ("/ta/ashram", "/ashram", "ஸ்ரீ ரமணாஸ்ரமம்"),
    "ramana-maiyangal": ("/ta/satsangh/centres", "/satsangh/centres", "ரமண மையங்கள்"),
    "calender": ("/ta/ashram/calendar", "/ashram/calendar", "நாட்காட்டி"),
}

# Old English paths -> new routes (the "from" lists in nav.ts)
nav = open(NAV, encoding="utf-8").read()
route = {}
for m in re.finditer(r'href: "([^"]+)"[^\n]*?from: \[([^\]]*)\]', nav):
    for old in re.findall(r'"([^"]+)"', m.group(2)):
        route[old.strip("/").lower()] = m.group(1)
TA_OLD = {
    "bhagavan/mugappu": "/ta/bhagavan", "bhagavan/bala-paruvam": "/ta/bhagavan/early-life",
    "bhagavan/annamalai-vaasam": "/ta/bhagavan/at-arunachala", "arunachala/arunachala": "/ta/arunachala",
    "upadesangal": "/ta/teachings", "ramanashramam": "/ta/ashram", "ramana-maiyangal": "/ta/satsangh/centres",
    "calender": "/ta/ashram/calendar", "tamil": "/ta", "home-tamil": "/ta",
}

def fix_href(h):
    h = (h or "").strip()
    if not h or "javascript" in h:
        return None
    if h.startswith(("mailto:", "tel:")):
        return h
    for o in ("https://www.gururamana.org", "http://www.gururamana.org", "https://gururamana.org"):
        if h.startswith(o):
            h = h[len(o):] or "/"
    if h.startswith("http"):
        return h
    if not h.startswith("/"):
        h = "/" + h
    if re.search(r"\.(pdf|mp3|zip|docx?|epub)$", h.split("?")[0], re.I):
        return ORIGIN + h
    key = urllib.parse.unquote(h).split("?")[0].split("#")[0].strip("/").lower()
    return TA_OLD.get(key) or route.get(key) or ORIGIN + h

def img_local(src):
    path = re.sub(r"^https?://(www\.)?gururamana\.org", "", src or "").split("?")[0]
    if not path or "logo_footer" in path or path.endswith((".gif", ".png")) and "300x300" in path:
        return None
    name = urllib.parse.unquote(path).strip("/")
    name = re.sub(r"[^A-Za-z0-9._/-]+", "-", name)
    name = re.sub(r"(^|/)\.+", r"\1", name)
    local = "/media/site/" + name
    return local if os.path.isfile(os.path.join(PUBLIC, local.lstrip("/"))) else None

def clean(t):
    t = t.replace("​", "").replace("\xa0", " ")
    t = re.sub(r"[ \t]+", " ", t)
    return re.sub(r"\n\s*\n+", "\n", t).strip()

def convert(name, page):
    out, seen = [], set()
    blocks = page["blocks"]
    for i, b in enumerate(blocks):
        t = b["t"]
        if t == "img":
            if "logo_footer" in b.get("src", ""):
                break  # the footer starts here
            src = img_local(b.get("src"))
            if src and src not in seen:
                seen.add(src)
                cap = None
                nxt = blocks[i + 1] if i + 1 < len(blocks) else None
                if nxt and nxt["t"] == "p" and len(nxt["text"]) < 90 and not nxt.get("links"):
                    cap = clean(nxt["text"])
                out.append({"type": "figure", "src": src, "alt": cap or "", **({"caption": cap} if cap else {})})
            continue
        if t not in ("h1", "h2", "h3", "h4", "p", "li", "blockquote", "div", "td"):
            continue
        text = clean(b.get("text", ""))
        if not text or text.startswith("data-element-type") or len(text) < 2:
            continue
        if any(o.get("caption") == text for o in out[-1:]):
            continue  # caption already used
        key = (t, text)
        if key in seen:
            continue  # the old pages repeat blocks for mobile layouts
        seen.add(key)
        links = []
        for l in b.get("links", []):
            href = fix_href(l["href"])
            lt = clean(l["text"])
            if href and lt and lt in text and not any(x["text"] == lt for x in links):
                links.append({"text": lt, "href": href})
        if t in ("h1", "h2", "h3", "h4"):
            if t == "h1" and not out:
                continue  # page title, shown in the hero
            out.append({"type": "h", "level": 2 if t in ("h1", "h2") else 3, "text": text})
        elif t == "li":
            if out and out[-1]["type"] == "list":
                out[-1]["items"].append({"text": text, "links": links})
            else:
                out.append({"type": "list", "items": [{"text": text, "links": links}]})
        elif t == "blockquote":
            out.append({"type": "quote", "text": text})
        else:
            out.append({"type": "p", "text": text, "links": links})
    # Short standalone lines followed by a long paragraph are sub-headings
    NOT_HEADING = {"இப்படிக்கு", "கடிதத்திலே கண்டிருந்ததாவது:"}
    PHONE = re.compile(r"^\(?\+[\d()\s\-–,]+$")
    # Phone numbers in their own cells/headings join the name before them
    merged = []
    for o in out:
        if o["type"] in ("p", "h") and PHONE.match(o["text"]) and merged and merged[-1]["type"] == "p":
            merged[-1] = {**merged[-1], "text": merged[-1]["text"] + " · " + o["text"]}
            continue
        if o["type"] == "p" and o["text"].strip() in ("பெயர்", "தொலைபேசி எண்"):
            continue
        # A short label followed by a timing line: "Label — 5.00 AM to …"
        if (o["type"] == "p" and re.match(r"^\d{1,2}[.:]\d{2}\s*(a\.?m|AM|am)", o["text"]) and merged and merged[-1]["type"] == "p"
                and len(merged[-1]["text"]) < 40 and not re.search(r"\d", merged[-1]["text"])):
            merged[-1] = {**merged[-1], "text": merged[-1]["text"] + " — " + o["text"]}
            continue
        merged.append(o)
    out = merged
    for i, o in enumerate(out[:-1]):
        nxt = out[i + 1]
        if (o["type"] == "p" and not o["links"] and len(o["text"]) < 40 and o["text"] not in NOT_HEADING
                and not re.search(r"[.;,!?”’\"]$", o["text"]) and nxt["type"] == "p" and len(nxt["text"]) > 120):
            out[i] = {"type": "h", "level": 3, "text": o["text"].rstrip(":").strip()}
    # Drop player junk, repeated headings, and headings with nothing under them (old link cards)
    out = [o for o in out if not (o["type"] == "p" and re.fullmatch(r"[\d:]+", o["text"]))]
    tidy = []
    for o in out:
        if o["type"] == "h" and tidy and tidy[-1]["type"] == "h":
            tidy.pop()
        tidy.append(o)
    out = tidy
    # Lead paragraph
    for o in out:
        if o["type"] == "p":
            o["lead"] = True
            break
    # Drop trailing headings with nothing under them
    while out and out[-1]["type"] == "h":
        out.pop()
    return out

result = {}
for name, (ta, en, title) in PAGES.items():
    f = os.path.join(EXTRACT, name + ".json")
    if not os.path.exists(f):
        print("missing", f)
        continue
    page = json.load(open(f, encoding="utf-8"))
    blocks = convert(name, page)
    if ta == "/ta":  # the rest of the old home page is link cards and a player
        cut = next((i for i, b in enumerate(blocks) if b.get("text") == "எதிர்வரும் நிகழ்வுகள்"), len(blocks))
        blocks = blocks[:cut]
    result[ta] = {"route": ta, "en": en, "old": "/" + name.replace("_", "/"), "title": title, "description": "", "blocks": blocks}
    print(f"{ta:28} {len(blocks):3} blocks")

json.dump(result, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
