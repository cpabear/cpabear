#!/usr/bin/env python3
"""check.py <section>/<folder> ...: builds each video as a draft with its sheets, and lists what has to be fixed."""
import sys, re, json, subprocess, os
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
BAD = {"\u2014": "em dash", "\u2013": "en dash", "\u2192": "arrow", "\u2190": "arrow", "\u2191": "arrow", "\u2193": "arrow", "\u21d2": "arrow", "\u2713": "check mark", "\u2705": "check mark", "\u2717": "cross mark",
       "\u2026": "ellipsis character", "\u2212": "Unicode minus", "\u2018": "curly quote", "\u2019": "curly quote", "\u201c": "curly quote", "\u201d": "curly quote", "\u2022": "bullet", "\u00a0": "non-breaking space", "\u200b": "zero-width space"}
KNOWN = {"CPA", "GAAP", "IRS", "SEC", "CEO", "CFO"}  # a candidate knows these without seeing them
def unseen(text):
    """The acronyms that the voice says while the slide on screen does not show them."""
    found = []
    for scene in re.split(r"\n(?=## )", text):
        name, screen = re.match(r"## .*\((\w+)\)", scene), re.search(r"```screen\n(.*?)```", scene, re.S)
        if not name or not screen: continue
        boards = re.split(r"^---(?: @(\S+))?.*\n", screen[1], flags=re.M); turns = dict(zip(boards[1::2], boards[2::2])); board = boards[0]
        strip = " ".join(re.findall(r"^strip .*(?:\n- .*)*", screen[1], re.M))
        for part in re.split(r"(\[[^\]]+\])", scene[screen.end():]):
            if part.startswith("["): board = next((turns[cue] for cue in part[1:-1].split() if cue in turns), board); continue
            found += [f"{word} is said and not shown: {name[1]}: {part.strip()[:80]!r}" for word in re.findall(r"\b[A-Z]{3,}\b", part) if word not in KNOWN and word not in board + strip]
    return found
BEARS = r"Bear|Grizzly|Polar|Kodiak|Koala|Panda|Honeycomb|Black Bear|Brown Bear|Cub|Den|Paw|Salmon"
def format_of(text, talk, entry, folder, sec, boards_end):
    """What the present format asks for (`spoken:` in the front matter), as far as a program can see it."""
    fix, look = [], []
    screens = [(re.match(r"## .*\((\w+)\)", part)[1], re.search(r"```screen\n(.*?)```", part, re.S)[1]) for part in re.split(r"\n(?=## )", text)[1:] if "```screen\n" in part]
    if re.search(r"^## .*\((?:question|answer)\d*\)", text, re.M) or re.search(r"^countdown\b", text, re.M) or re.search(r"stop the video", talk, re.I): fix.append("no practice question and no 'Stop the video': work the problem out loud")
    for m in re.finditer(r"\bvideos? \d+\.\d+", text): fix.append(f"a video's number, {m[0]!r}: name the topic")
    if sec == "reg" and not re.search(r"^voice: (?:Rob|Brendon|Boyd|Reece|Gillian|Wren|Tegan)$", text, re.M): fix.append("the front matter needs `voice: Rob` or a MOSS voice (`Brendon`, `Boyd`, `Reece`, `Gillian`, `Wren`, `Tegan`)")
    if "years: as recorded" in text and not re.match(r"5-1-emp|2-3-dis|12-3-going", folder): fix.append("take out `years: as recorded`: it is for old recordings")
    boards = [b for _, s in screens for b in re.split(r"^---.*\n", s, flags=re.M)]
    if boards_end and boards_end / max(1, len(boards)) > 21: look.append(f"{len(boards)} boards in {boards_end / 60:.1f} minutes, one for every {boards_end / len(boards):.0f} s: 17 to 20 is right, so what could have a slide of its own?")
    titles = [re.search(r"^# (.*)$", b, re.M) for b in boards]; plain = [t[1] for t in titles if t and "@" not in t[1]]
    if len(plain) > len(boards) * 0.5: look.append(f"{len(plain)} of {len(boards)} titles have no mark: does the voice say any of them? " + "; ".join(plain[:4]))
    for r in re.findall(r"^recap.*\n((?:- .*\n)+)", text, re.M):  # the last row's mark and every underline stay by themselves
        for l in r.splitlines()[:-1]:
            if not re.search(r"(?:__|\(\()@[\w.+-]+(?:(?:=[a-z]+)?\*|=line)", l): look.append("a row of the recap keeps no mark, so add a star: " + l[2:])
    if not re.search(r"@\w+(?:[+][\d.]+)?(?:=\w+)?\*", text): look.append("no mark is kept with a star: which words should a viewer leave with?")
    for scene, s in screens:
        for m in re.finditer(rf"\b(?:{BEARS})\b(?!'s \w+ (?:Inc|Co|Corp)\b)(?=[ ',.?|_)]|$)(?! (?:[A-Z]\w+ )?(?:Inc|Co|Corp|LLC|LLP|LP|Industries|Bear|&|and Sons|Partners|Bank|Foods|Cafe|County|Holdings|Trust|Foundation|Entertainment)\b)", s, re.M): look.append(f"a company goes by its full name on a slide: {scene}: ...{s[max(0, m.start() - 25):m.end() + 18]!r}")
    here = f"{V}{sec}/{folder}/pictures.json"; own = json.load(open(here)) if os.path.exists(here) else {}
    used = {n.split()[0] for f in re.findall(r"!\[([^\]]+)\]|^(?:\s*- )?image (?:@\S+ )?([\w-]+)|\b(?:name|picture)=\"([\w-]+)\"|\bcut=([\w-]+)", text, re.M) for n in f if n}
    for n in sorted(set(own) - used): fix.append(f"pictures.json describes {n!r}, which no slide shows")
    if len(own) > 7: look.append(f"{len(own)} pictures of its own: seven at most, and about five is right. What could come from videos/pictures?")
    if len(used) < 8: look.append(f"only {len(used)} different pictures in the video")
    return fix, look, f"{len(boards)} boards, {len(used)} pictures ({len(own)} its own)"
def one(name):
    sec, folder = name.strip("/").split("/"); path = f"{V}{sec}/{folder}/script.md"; text = open(path).read(); fix, look = [], []
    entry = next((e for e in json.load(open(f"{V}{sec}/list.json")) if e["folder"] == folder), None)
    run = subprocess.run([sys.executable, "narrate.py", f"{sec}/{folder}", "--draft"], cwd=V, capture_output=True, text=True); out = run.stdout + run.stderr
    lines = [l for l in out.splitlines() if re.match(r"\s*(problem|note)", l)] or ([] if run.returncode == 0 else out.splitlines()[-6:])
    fix += [l.strip() for l in lines if not l.strip().startswith("note")]
    if run.returncode and all(l.strip().startswith("note") for l in lines): fix += [l.strip() for l in out.splitlines()[-6:] if l.strip()] # the build stopped with no message of its own, so the sheets are old
    look += [l.strip() for l in lines if l.strip().startswith("note") and "no picture yet" not in l]
    for c, what in BAD.items():
        for m in re.finditer(re.escape(c), text): fix.append(f"{what} at line {text[:m.start()].count(chr(10)) + 1}")
    head = text.split("---")[1]; d = dict(re.findall(r"^(\w+): (.*)$", head, re.M))
    if not entry: fix.append("this folder is not in list.json")
    elif d.get("number") != entry["number"] or d.get("title", "").replace(" // ", " ").strip() != entry["title"]: fix.append(f"front matter is {d.get('number')} {d.get('title')!r}, and list.json has {entry['number']} {entry['title']!r}")
    talk = re.sub(r"```screen\n.*?```", "", text.split("---", 2)[2], flags=re.S); talk = re.sub(r"^## .*$", "", talk, flags=re.M)
    for m in re.finditer(r"[×÷=]", talk): fix.append(f"{m[0]} in the narration: say it in words")
    said = re.sub(r"\[[^\]]*\]", "", talk); n = len(said.split()); sim = bool(entry and entry["type"].startswith("sim"))
    new = bool(d.get("spoken"))
    if not (1350 if new else 850) <= n <= ((1800 if sim else 1650) if new else (1650 if sim else 1350)): look.append(f"{n} words of narration")
    if re.search(r'font-weight[:="\s]+(600|700|bold)', text): fix.append("font-weight above 500 in a drawing")
    for c in set(re.findall(r'(?:fill|stroke)="(#[0-9a-fA-F]{3,6})"', text)) - {"#fff", "#ffffff"}: fix.append(f"color {c} by value: use the kit's variables")
    if "stroke-dasharray" in text and "<rect" in text and re.search(r"<rect[^>]*stroke-dasharray", text): fix.append("a dashed rectangle")
    images = len(re.findall(r"^\s*(?:- )?image \S+ \d+:\d+", text, re.M))
    if images > 1 and not new: look.append(f"{images} image placeholders: one is usually enough")
    if sec in ("far", "bar", "isc", "aud"):
        for y in sorted(set(re.findall(r"(?<![\d$,.-])(?:19|20)\d\d(?![\d,]|\.\d|%)", re.sub(r"https?:\S+|\d+-\d+-\S+", "", text.split("---", 2)[2])))): look.append(f"calendar year {y}: only for a real case, or a rule's own date in the chapter")
    if d.get("spoken"): look += unseen(text)
    kinds = re.findall(r"^(stack|columns|bridge|chart|timeline|blocks|flow|tree|tacct|journal|doc|svg|shot|statement|code|table|list|cards|buckets|recap|eq|note|countdown)\b", text, re.M)
    drawn = sorted({k for k in kinds if k in ("stack", "columns", "bridge", "chart", "timeline", "blocks", "flow", "tree", "tacct", "journal", "doc", "svg", "shot", "statement", "code")})
    if len(drawn) < 2: look.append(f"only {drawn or 'tables and lists'} for pictures: is there a drawing that shows the idea?")
    end = None
    try: end = max(s["end"] for s in json.load(open(f"{V}build/{folder}/timing.json"))["scenes"].values())
    except Exception: pass
    more = ""
    if new: a, b, more = format_of(text, talk, entry, folder, sec, end); fix += a; look += b
    if end and end > ((840 if sim else 720) if new else (840 if sim else 630)): look.append(f"{end / 60:.1f} minutes: cut something")
    orphans = subprocess.run(["node", V + "tools/orphans.mjs", folder], capture_output=True, text=True).stdout.splitlines()[1:]
    look += ["one short word alone on a line: " + o.split(" | ", 1)[1] for o in orphans if " | " in o and not re.search(r'"\.\.\.(Yes|No|Inc\.|Co\.|Corp\.|-|[($]*[\d,.]+[)%]*)"', o)]  # a cell of a table may be one short word
    print(f"\n{'READY' if not fix else 'FIX'}  {name}  {end and round(end / 60, 1)} min, {n} words, drawings: {', '.join(drawn) or 'none'}, {more or f'{images} image(s)'}")
    for l in fix: print("   FIX  ", l[:260])
    for l in look: print("   look ", l[:260])
    if os.path.exists(f"{V}build/{folder}/narration.wav"): os.remove(f"{V}build/{folder}/narration.wav") # a draft's sound is silence, 100 MB of it, and the sheets are done
    print("   sheets:", *sorted(f"{V}build/{folder}/{f}" for f in os.listdir(f"{V}build/{folder}") if re.match(r"sheet-\d+\.png$", f)))
    return not fix
sys.exit(0 if all([one(a) for a in sys.argv[1:]]) else 1)
