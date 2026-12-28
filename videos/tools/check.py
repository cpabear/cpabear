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
def one(name):
    sec, folder = name.strip("/").split("/"); path = f"{V}{sec}/{folder}/script.md"; text = open(path).read(); fix, look = [], []
    entry = next((e for e in json.load(open(f"{V}{sec}/list.json")) if e["folder"] == folder), None)
    run = subprocess.run([sys.executable, "narrate.py", f"{sec}/{folder}", "--draft"], cwd=V, capture_output=True, text=True); out = run.stdout + run.stderr
    lines = [l for l in out.splitlines() if re.match(r"\s*(problem|note)", l)] or ([] if run.returncode == 0 else out.splitlines()[-6:])
    fix += [l.strip() for l in lines if not l.strip().startswith("note")]
    look += [l.strip() for l in lines if l.strip().startswith("note") and "no picture yet" not in l]
    for c, what in BAD.items():
        for m in re.finditer(re.escape(c), text): fix.append(f"{what} at line {text[:m.start()].count(chr(10)) + 1}")
    head = text.split("---")[1]; d = dict(re.findall(r"^(\w+): (.*)$", head, re.M))
    if not entry: fix.append("this folder is not in list.json")
    elif d.get("number") != entry["number"] or d.get("title", "").replace(" // ", " ").strip() != entry["title"]: fix.append(f"front matter is {d.get('number')} {d.get('title')!r}, and list.json has {entry['number']} {entry['title']!r}")
    talk = re.sub(r"```screen\n.*?```", "", text.split("---", 2)[2], flags=re.S); talk = re.sub(r"^## .*$", "", talk, flags=re.M)
    for m in re.finditer(r"[×÷=]", talk): fix.append(f"{m[0]} in the narration: say it in words")
    said = re.sub(r"\[[^\]]*\]", "", talk); n = len(said.split()); sim = bool(entry and entry["type"].startswith("sim"))
    if not 850 <= n <= (1650 if sim else 1350): look.append(f"{n} words of narration")
    if re.search(r'font-weight[:="\s]+(600|700|bold)', text): fix.append("font-weight above 500 in a drawing")
    for c in set(re.findall(r'(?:fill|stroke)="(#[0-9a-fA-F]{3,6})"', text)) - {"#fff", "#ffffff"}: fix.append(f"color {c} by value: use the kit's variables")
    if "stroke-dasharray" in text and "<rect" in text and re.search(r"<rect[^>]*stroke-dasharray", text): fix.append("a dashed rectangle")
    images = len(re.findall(r"^\s*(?:- )?image \S+ \d+:\d+", text, re.M))
    if images > 1: look.append(f"{images} image placeholders: one is usually enough")
    if sec in ("far", "bar", "isc", "aud"):
        for y in sorted(set(re.findall(r"(?<![\d$,.-])(?:19|20)\d\d(?![\d,]|\.\d|%)", re.sub(r"https?:\S+|\d+-\d+-\S+", "", text.split("---", 2)[2])))): look.append(f"calendar year {y}: only for a real case, or a rule's own date in the chapter")
    if d.get("spoken"): look += unseen(text)
    kinds = re.findall(r"^(stack|columns|bridge|chart|timeline|blocks|flow|tree|tacct|journal|doc|svg|shot|statement|code|table|list|cards|buckets|recap|eq|note|countdown)\b", text, re.M)
    drawn = sorted({k for k in kinds if k in ("stack", "columns", "bridge", "chart", "timeline", "blocks", "flow", "tree", "tacct", "journal", "doc", "svg", "shot", "statement", "code")})
    if len(drawn) < 2: look.append(f"only {drawn or 'tables and lists'} for pictures: is there a drawing that shows the idea?")
    end = None
    try: end = max(s["end"] for s in json.load(open(f"{V}build/{folder}/timing.json"))["scenes"].values())
    except Exception: pass
    if end and end > (840 if sim else 630): look.append(f"{end / 60:.1f} minutes: cut something")
    orphans = subprocess.run(["node", V + "tools/orphans.mjs", folder], capture_output=True, text=True).stdout.splitlines()[1:]
    look += ["one short word alone on a line: " + o.split(" | ", 1)[1] for o in orphans if " | " in o]
    print(f"\n{'READY' if not fix else 'FIX'}  {name}  {end and round(end / 60, 1)} min, {n} words, drawings: {', '.join(drawn) or 'none'}, {images} image(s)")
    for l in fix: print("   FIX  ", l[:260])
    for l in look: print("   look ", l[:260])
    print("   sheets:", *sorted(f"{V}build/{folder}/{f}" for f in os.listdir(f"{V}build/{folder}") if re.match(r"sheet-\d+\.png$", f)))
    return not fix
sys.exit(0 if all([one(a) for a in sys.argv[1:]]) else 1)
