"""Convert extracted gururamana.org pages into clean content blocks for the new site.

usage: python3 -I convert.py <extract_dir> <nav.ts> <out_json> <media_list>
"""
import json, os, re, sys, urllib.parse

EXTRACT, NAV, OUT, MEDIA_LIST = sys.argv[1:5]
ORIGIN = "https://www.gururamana.org"

# ── Route map: old path -> new route (from nav.ts "from" lists) ──────────────
nav = open(NAV, encoding="utf-8").read()
route = {}
for m in re.finditer(r'href: "([^"]+)"[^\n]*?from: \[([^\]]*)\]', nav):
    for old in re.findall(r'"([^"]+)"', m.group(2)):
        route[old.strip("/").lower()] = m.group(1)

def slugify(s):
    s = urllib.parse.unquote(s).lower()
    s = re.sub(r"[–—’']", "", s)
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s

def map_path(path):
    """Return new route for an old internal page path, or None."""
    p = urllib.parse.unquote(path).split("?")[0].split("#")[0].strip("/")
    key = p.lower()
    if key in route:
        return route[key]
    low = urllib.parse.unquote(path).lower()
    if key.startswith("resources/audios/"):
        return "/resources/audio/" + slugify(p.split("/")[-1])
    if key in ("resources/aksharamanamalai", "resources/chatvarsimshat", "resources/chants-hymns-and-songs", "resources/ashtavakra-gita", "resources/arunachal-puranam", "resources/sannadhi-murai-audio-mrs-mahalakshmi-suryanandan"):
        return "/resources/audio/" + slugify(p.split("/")[-1])
    if key.endswith("photo-galleries") and key != "resources/photo-galleries":
        return "/resources/photos/" + slugify(p.split("/")[-1].replace("-photo-galleries", ""))
    if key == "resources/panoramic-views":
        return "/resources/photos/panoramic-views"
    if key in EVENT_ALBUMS:
        return "/resources/photos/ashram-events/" + slugify(p.split("/")[-1])
    if key.startswith("resources/"):
        return "/resources/" + slugify(p.split("/")[-1])
    return None

EVENT_ALBUMS = set()
_ev = os.path.join(EXTRACT, "Resources__ashram-events-photo-galleries.json")
if os.path.exists(_ev):
    for _b in json.load(open(_ev, encoding="utf-8"))["blocks"]:
        if _b.get("href") and _b["href"].startswith("/Resources/"):
            EVENT_ALBUMS.add(_b["href"].strip("/").lower())

media = set()
unmapped = set()

def fix_href(h):
    if not h:
        return h
    h = h.strip()
    if h.startswith(("mailto:", "tel:")):
        return h
    if h.startswith("//"):
        h = "https:" + h
    for o in ("https://www.gururamana.org", "http://www.gururamana.org", "https://gururamana.org", "http://gururamana.org"):
        if h.startswith(o):
            h = h[len(o):] or "/"
    if h.startswith("http"):
        return h
    if not h.startswith("/"):
        h = "/" + h
    if re.search(r"\.(pdf|mp3|zip|docx?|jpe?g|png|gif|webp|epub|mobi|brf|txt)$", h.split("?")[0], re.I):
        return ORIGIN + h  # media file: served from the media host
    r = map_path(h)
    if r:
        return r
    unmapped.add(h)
    return ORIGIN + h

JUNK_IMG = re.compile(r"(/Icons/|\.gif$|mp32\.png|images%20-1-|images -1-|logo_footer|windows_media|RealPlayer|435307975|quicktime|Solutions-website|saranagati\.png$|cp21-300x300|download|play-button|pdf-icon|iconbutton)", re.I)

def img_local(src):
    if not src or src.startswith("data:"):
        return None
    if src.startswith("http") and "gururamana.org" not in src:
        return None
    path = re.sub(r"^https?://(www\.)?gururamana\.org", "", src).split("?")[0]
    if not path.startswith("/"):
        path = "/" + path
    if JUNK_IMG.search(path):
        return None
    media.add(path)
    name = urllib.parse.unquote(path).strip("/")
    name = re.sub(r"[^A-Za-z0-9._/-]+", "-", name)
    name = re.sub(r"(^|/)\.+", r"\1", name)  # no hidden (dot) files
    return "/media/site/" + name

ALT_WORDS = {"bha": "Bhagavan", "bhagvan": "Bhagavan", "res": "", "devs": "devotees", "att": "attendant", "sw": "Swami"}
ALT_DROP = {"ac", "bn", "kr", "cmyk", "p", "o", "c", "r", "copy", "final", "no", "layers", "restored", "non", "version", "of", "full", "small", "jpg", "png", "sized", "for", "book", "coloured", "colour", "contact", "print", "hdr", "side", "view", "web", "cctd"}

def alt_from_name(path):
    n = urllib.parse.unquote(path.rsplit("/", 1)[-1]).rsplit(".", 1)[0]
    words = []
    for w in re.split(r"[\s_\-]+", n):
        lw = w.lower()
        if not w or re.search(r"\d", w) or lw in ALT_DROP:
            continue
        if re.fullmatch(r"[A-Z]{2,4}", w) and lw not in ALT_WORDS:
            continue
        words.append(ALT_WORDS.get(lw, w))
    words = [w for w in words if w]
    if len(words) < 2:
        return ""
    t = " ".join(words)
    return t[0].upper() + t[1:]

SPEAKER = re.compile(r"^(D\.?\s*:|D\s*:|M\.?\s*:|M\s*:|B\s*:|Bh\.\s*|Ch\.\s*|Yoganatha\w*\s*:|Bhagavan\s*:)\s*", re.I)
SPEAKER_NAMES = {"d": "Devotee", "m": "Maharshi", "b": "Bhagavan", "bh": "Bhagavan", "ch": "Chadwick", "bhagavan": "Bhagavan"}
DROP_TEXT = {"sri venkat", "alternative players", "audio", "download", "play online", "play on", "lyrics", "tamil", "english", "telugu", "00:00", "sanskrit", "place", "contact", "timeline", "pdf"}

# Spelling and formatting fixes for the old site's text
CORRECTIONS = [
    (r"Panaromic", "Panoramic"),
    (r"retired chief justice of Travancore", "retired Chief Justice of Travancore"),
    (r"Othe`r", "Other"),
    (r"\bIphone\b", "iPhone"),
    (r"Serios devotees", "Serious devotees"),
    # Contact page: the President's full name (old site showed "Sri Venkat" and "S. Ramanan, President" separately)
    (r"^S\. Ramanan, President$", "Dr Anand (Venkat S. Ramanan), President"),
    (r"The parayana is also available\s*(?=Android App Link)", "The parayana is also available as a mobile app: "),
    (r"Please Visit\s*:\s*", "Please visit "),
    # Books Search: the old page repeated the address several times in brackets
    (r"\s*\(https://search\.gururamana\.org\S*", ""),
]

def clean(t):
    t = t.replace("\u200b", "").replace("\xa0", " ")
    for a, b in CORRECTIONS:
        t = re.sub(a, b, t)
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r"\n\s*\n+", "\n", t)
    return t.strip()

def junk(h):
    return not h or "javascript" in h or h.strip("/").lower() in ("gururamana.org", "www.gururamana.org")

def links_of(b):
    out = []
    for l in b.get("links", []):
        if junk(l["href"]):
            continue
        txt = clean(l["text"])
        if txt and len(txt) > 1:
            out.append({"text": txt, "href": fix_href(l["href"])})
    return out

# Long quotations that the old site styled as headings: "…” – Name, role
QUOTE_HEADING = re.compile(r'^[“”"]\s*(?P<q>.{120,}?)[”"]\s*[–—-]\s*(?P<cite>[^“”"]{3,120})$', re.S)

def quote_from_heading(blk):
    if blk["type"] != "h":
        return blk
    m = QUOTE_HEADING.match(blk["text"].strip())
    if not m:
        return blk
    return {"type": "quote", "text": m.group("q").strip(), "cite": m.group("cite").strip()}

def convert(page):
    blocks = page["blocks"]
    title = None
    out = []
    pending_fig = None
    i = 0
    audio_title = None
    while i < len(blocks):
        b = blocks[i]
        t = b["t"]
        if t == "img" and "logo_footer" in b.get("src", ""):
            break
        # The old footer, when it is not preceded by its logo image
        if clean(b.get("text", "")) in ("General Phone", "Quick Links") or clean(b.get("text", "")).startswith("©20"):
            break
        # Placeholder text left behind by the old website builder
        if "double clicking on a text box" in b.get("text", ""):
            i += 1
            continue
        if t in ("p", "div") and clean(b.get("text", "")) == "Sri Ramanasramam" and i + 1 < len(blocks) and "606 603" in blocks[i + 1].get("text", ""):
            break
        if t in ("h3", "p", "div", "a") and clean(b.get("text", "")) in ("Title", "Caption", "TitleCaption"):
            i += 1
            continue
        if t in ("h1", "h2") and title is None:
            title = clean(b["text"])
            i += 1
            continue
        if t == "img":
            src = img_local(b["src"])
            if src:
                fig = {"type": "figure", "src": src, "alt": clean(b.get("alt", ""))}
                if b.get("full"):
                    full = img_local(b["full"])
                    if full:
                        fig["full"] = full
                        fig["alt"] = fig["alt"] or alt_from_name(b["full"])
                if b.get("href") and "javascript" not in b["href"]:
                    fig["href"] = fix_href(b["href"])
                # caption = following short paragraph(s)
                nxt = blocks[i + 1] if i + 1 < len(blocks) else None
                cap_types = ("p", "div", "figcaption", "h3", "h4") if b.get("href") else ("p", "div", "figcaption")
                if nxt and nxt["t"] in cap_types and 0 < len(clean(nxt["text"])) < 90 and not SPEAKER.match(clean(nxt["text"])):
                    fig["caption"] = clean(nxt["text"])
                    i += 1
                    # identical caption repeated (desktop/mobile duplicate)
                    if i + 1 < len(blocks) and blocks[i + 1]["t"] in ("p", "div") and clean(blocks[i + 1]["text"]) == fig["caption"]:
                        i += 1
                if not (out and out[-1].get("type") == "figure" and out[-1]["src"] == src):
                    out.append(fig)
            i += 1
            continue
        if t == "audio":
            src = fix_href(b["src"]) if b["src"] else None
            if src:
                track = {"title": audio_title or urllib.parse.unquote(src.rsplit("/", 1)[-1]).rsplit(".", 1)[0], "src": src}
                if out and out[-1]["type"] == "audio":
                    out[-1]["tracks"].append(track)
                else:
                    out.append({"type": "audio", "tracks": [track]})
                audio_title = None
            i += 1
            continue
        if t == "iframe":
            src = b["src"]
            m = re.search(r"list=([\w-]+)", src)
            if "youtube" in src and m:
                out.append({"type": "video-playlist", "list": m.group(1)})
            elif "youtube" in src:
                m2 = re.search(r"embed/([\w-]{11})", src)
                if m2:
                    out.append({"type": "video", "id": m2.group(1)})
            elif "google.com/maps/embed" in src:
                cap = clean(blocks[i + 1]["text"]) if i + 1 < len(blocks) and blocks[i + 1]["t"] in ("p", "h4") else ""
                out.append({"type": "streetview", "src": src, "caption": cap})
                if cap:
                    i += 1
            elif "maps.google" in src:
                if not any(x["type"] == "map" for x in out):
                    out.append({"type": "map"})
            elif "creatorapp.zoho" in src:
                kind = "form"
                if "Event_Details" in src:
                    kind = "calendar"
                out.append({"type": "external-app", "kind": kind, "src": src})
            elif "radio" in src:
                out.append({"type": "radio"})
            i += 1
            continue
        if t == "tr":
            row = []
            j = i + 1
            while j < len(blocks) and blocks[j]["t"] not in ("tr", "h1", "h2", "h3", "h4"):
                txt = clean(blocks[j].get("text", "")) if blocks[j]["t"] not in ("img", "audio", "iframe") else ""
                if txt:
                    row.append({"text": txt, "links": links_of(blocks[j])})
                j += 1
            if row and row[0]["text"] == "Sri Ramanasramam" and any("606 603" in c["text"] for c in row):
                break  # the old footer's address, laid out as a table row
            if row:
                if out and out[-1]["type"] == "table":
                    out[-1]["rows"].append(row)
                else:
                    out.append({"type": "table", "rows": [row]})
            i = j
            continue
        if t == "a":
            txt = clean(b["text"])
            if txt and txt.lower() not in DROP_TEXT and not junk(b["href"]):
                out.append({"type": "link", "text": txt, "href": fix_href(b["href"])})
            i += 1
            continue
        if t == "map":
            i += 1
            continue
        text = clean(b.get("text", ""))
        if "data-element-type" in text:
            i += 1
            continue
        if not text or text.lower() in DROP_TEXT or re.fullmatch(r"\d\d:\d\d", text):
            i += 1
            continue
        # A short line immediately before an audio element is that track's title
        nxt_audio = False
        for k in range(i + 1, min(i + 5, len(blocks))):
            if blocks[k]["t"] == "audio":
                nxt_audio = True
                break
            if blocks[k]["t"] in ("p", "h3", "h4") and clean(blocks[k].get("text", "")).lower() not in DROP_TEXT and not re.fullmatch(r"\d\d:\d\d", clean(blocks[k].get("text", ""))):
                break
        if nxt_audio and len(text) < 100 and t in ("p", "div", "h3", "h4", "h5", "li"):
            audio_title = re.sub(r"\.mp3$", "", text, flags=re.I)
            i += 1
            continue
        if t == "li" and out and out[-1]["type"] == "audio" and len(text) < 80 and "_" in text or (t == "li" and re.fullmatch(r"[\w%. -]+", text) and out and out[-1]["type"] == "audio" and text.replace(" ", "").lower() in out[-1]["tracks"][-1]["src"].replace("%20", "").lower()):
            i += 1  # playlist filename echo
            continue
        if t in ("h3", "h4", "h5", "h6"):
            out.append({"type": "h", "level": 3 if t != "h3" or True else 3, "text": text})
            i += 1
            continue
        if t in ("h1", "h2"):
            out.append({"type": "h", "level": 2, "text": text})
            i += 1
            continue
        if t == "li":
            item = {"text": text, "links": links_of(b)}
            if out and out[-1]["type"] == "list":
                out[-1]["items"].append(item)
            else:
                out.append({"type": "list", "items": [item]})
            i += 1
            continue
        if out and out[-1]["type"] == "figure" and out[-1].get("caption") and len(text) < 45 and t in ("p", "div") and blocks[i - 1]["t"] in ("p", "div", "figcaption"):
            out[-1]["caption"] += " " + text
            i += 1
            continue
        sm = SPEAKER.match(text)
        if sm:
            key = re.sub(r"[^a-z]", "", sm.group(1).lower())
            speaker = SPEAKER_NAMES.get(key, sm.group(1).strip(" .:"))
            rest = text[sm.end():].strip()
            parts = re.split(r"\s(Bh\.|Ch\.)\s", rest)
            lines = [{"speaker": speaker, "text": parts[0]}]
            for k in range(1, len(parts) - 1, 2):
                lines.append({"speaker": SPEAKER_NAMES[parts[k].strip(". ").lower()], "text": parts[k + 1]})
            if out and out[-1]["type"] == "dialogue":
                out[-1]["lines"].extend(lines)
            else:
                out.append({"type": "dialogue", "lines": lines})
            i += 1
            continue
        # A paragraph that merely opens with a quoted name ("Voice of Arunachala" is…) is not a quotation
        opens_with_name = text[0] in "“\"" and re.search(r"[”\"]", text[1:40]) is not None
        if t == "blockquote" or (len(text) > 80 and text[0] in "“\"”" and not opens_with_name):
            paras = [text]
            open_q = text[0] in "“\"" and not text.rstrip().endswith(("”", "\""))
            while open_q and i + 1 < len(blocks) and blocks[i + 1]["t"] in ("p", "div"):
                nt = clean(blocks[i + 1].get("text", ""))
                if not nt:
                    break
                paras.append(nt)
                i += 1
                if nt.rstrip().endswith(("”", "\"")):
                    break
            out.append({"type": "quote", "text": "\n\n".join(q.strip("“”\" ") for q in paras)})
            i += 1
            continue
        out.append({"type": "p", "text": text, "links": links_of(b)})
        i += 1
    out = [quote_from_heading(blk) for blk in out]
    # first real paragraph gets a drop cap
    for blk in out:
        if blk["type"] == "p" and len(blk["text"]) > 160:
            blk["lead"] = True
            break
        if blk["type"] in ("h",):
            break
    return title, out

# Routes built by hand in src/app (never generated from old pages)
HANDWRITTEN = {"/bhagavan/life-in-pictures"}

pages = {}
for f in sorted(os.listdir(EXTRACT)):
    if not f.endswith(".json"):
        continue
    data = json.load(open(os.path.join(EXTRACT, f), encoding="utf-8"))
    old = "/" + f[:-5].replace("__", "/")
    new = map_path(old)
    if not new:
        print("skip (no route):", old)
        continue
    if new in HANDWRITTEN:
        continue  # hand-built page in src/app; the old address redirects there
    title, blocks = convert(data)
    if new in pages:
        print("dup", new, old)
        continue
    pages[new] = {"route": new, "old": old, "title": title or data["title"].split("|")[0].strip(), "description": data.get("description", ""), "blocks": blocks}

json.dump(pages, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
open(MEDIA_LIST, "w").write("\n".join(sorted(media)))
print(len(pages), "pages;", len(media), "images;", "unmapped internal links:", sorted(unmapped))
