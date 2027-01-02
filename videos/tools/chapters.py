#!/usr/bin/env python3
"""One video for each chapter of the book, at 1920 by 1080, kept in GitHub releases: one release for each exam section.

chapters.py list [name ...]                    the chapters, and the videos in each
chapters.py plan [name ...] [--force]          which chapters have to be made: for .github/workflows/video-releases.yml, which runs all of these
chapters.py make <chapter> [--draft]           renders a chapter's videos and joins them, in videos/build/chapters
chapters.py upload <chapter>                   puts it in its section's release, in place of the one there
chapters.py notes                              writes each release's notes, and takes out files that no longer belong

A name is a section (isc), a chapter (ISC-20-Planning-and-Performing-SOC-Engagements, or just ISC-20), or a video's number (isc/11.2).

A chapter's video is its videos in the series' order, each without its end screen but the last. It is made only when every passage
in it has been voiced (the recordings are in cpabear/narration, at $NARRATION or ../narration), and again only when something
it is made from changes. A release starts as a draft, which only people who can push here see, until somebody publishes it."""
import hashlib, json, os, re, subprocess, sys, tempfile, time
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
import soundfile as sf
import numpy as np
VIDEOS = Path(__file__).resolve().parent.parent; REPO = VIDEOS.parent; OUT = VIDEOS / "build/chapters"
DRAWINGS = "packages/core/src/drawing"  # the code that draws what is on the slides, which the book shares
sys.path[:0] = [str(VIDEOS), str(VIDEOS / "tools")]
import narrate, voices
NARRATION = Path(os.environ.get("NARRATION") or REPO.parent / "narration")
FPS, RATE = 30, narrate.RATE
JOINED = 2  # raise this when a change here makes every chapter's video different
MADE, ARRIVING = "videos.json", "arriving-"  # what each release's videos were made from; a file's name until it replaces the old one
NAMES = {"far": "Financial Accounting and Reporting", "aud": "Auditing and Attestation", "reg": "Regulation",
         "bar": "Business Analysis and Reporting", "isc": "Information Systems and Controls", "tcp": "Tax Compliance and Planning"}


def run(*command, **more): return subprocess.run([str(c) for c in command], check=True, **more)
def read(*command, **more): return run(*command, capture_output=True, text=True, **more).stdout
def quietly(*command):
    """Runs something whose output is worth reading only when it fails."""
    done = subprocess.run([str(c) for c in command], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    if done.returncode: print(done.stdout, flush=True); done.check_returncode()
def clock(seconds):
    s = int(seconds); return f"{s // 3600}:{s % 3600 // 60:02}:{s % 60:02}" if s >= 3600 else f"{s // 60}:{s % 60:02}"
def tag(section): return f"videos-{section}"
def title(section): return f"{section.upper()} videos (1080p)"


def chapters():
    """Every chapter that has videos, in the series' order. The first of a section, its introduction, is 00."""
    for section in voices.SECTIONS:
        videos = json.loads((VIDEOS / section / "list.json").read_text())
        for n, name in enumerate(dict.fromkeys(v["chapter"] for v in videos)):
            own = [v for v in videos if v["chapter"] == name]
            slug = re.sub(r"[^A-Za-z0-9]+", "-", re.sub(r" \([A-Z]+\)$|[&®']", "", name)).strip("-")
            page = Counter(v["sources"][0].split("#")[0] for v in own).most_common(1)[0][0]
            yield {"key": f"{section.upper()}-{n:02}-{slug}", "section": section, "name": name, "page": page, "videos": own,
                   "next": next(iter(videos[videos.index(own[-1]) + 1 :]), None)}


def chosen(names):
    every = list(chapters())
    if not names: return every
    def fits(c, name):
        section, _, number = name.lower().partition("/")
        return (section == c["section"] and (not number or number in [v["number"] for v in c["videos"]])) or name.lower() in (c["key"].lower(), c["key"].lower()[:6])
    for name in names:
        if not any(fits(c, name) for c in every): sys.exit(f"{name}: no such section, chapter, or video")
    return [c for c in every if any(fits(c, name) for name in names)]


def one(name):
    found = chosen([name])
    return found[0] if len(found) == 1 else sys.exit(f"{name}: name one chapter")


# ------------------------------------------------------------------ what a chapter is made from
def shown(body):
    """What a video shows of a question: the question and its choices. Without the explanations, a change to one does not make the video again."""
    asks, choices = re.split(r"^(?=- )", body, maxsplit=1, flags=re.M)
    return asks + "".join(re.findall(r"^- .*\n", re.split(r"^(?!- )\S", choices, maxsplit=1, flags=re.M)[0], re.M))


def questions():
    """What a video shows of every multiple-choice question in the book and the practice sets."""
    found = {}
    for folder in ("docs", "practice"):
        for file in (REPO / "apps/web" / folder).rglob("*.md*"):
            for id, body in re.findall(r'<MultipleChoice id="([^"]+)">([\s\S]*?)</MultipleChoice>', file.read_text()): found[id] = shown(body)
    return found


def pictured(script):
    """The names of the pictures on a script's slides, whether they are in its own folder or in videos/pictures. An icon's name is left out, since a picture may have the same one."""
    return {name.split()[0] for found in re.findall(r"!\[([^\]]+)\]|^(?:\s*- )?image (?:@\S+ )?([\w-]+)|<picture\b[^<>]*?\bname=\"([\w-]+)\"|\bpicture=\"([\w-]+)\"|\bcut=([\w-]+)", script, re.M) for name in found if name}


def tracked():
    """Git's hash of each file that a video may be made from, by its path."""
    return {line.split("\t")[1]: line.split()[2] for line in read("git", "-C", REPO, "ls-tree", "-r", "HEAD", "videos", DRAWINGS, "apps/web/static/img").splitlines()}


def fingerprint(chapter, blobs, asked):
    """A hash of everything a chapter's video is made from: the scripts, captions, pictures, and logos, the words' recordings, the questions, the kit, and the drawings.
    narrate.py is left out, since what it decides, the times, shows in the captions it writes."""
    section, parts = chapter["section"], [JOINED, chapter["next"] and [chapter["next"]["number"], chapter["next"]["title"]]]
    parts += [blobs[p] for p in sorted(blobs) if p.startswith("videos/kit/") or p in ("videos/build.mjs", "videos/render.mjs") or (p.startswith(f"{DRAWINGS}/") and not p.endswith(".test.ts"))]
    for v in chapter["videos"]:
        folder = f"videos/{section}/{v['folder']}"; script = (REPO / folder / "script.md").read_text()
        meta = dict(re.findall(r"^(\w+): *(.*)$", script.split("---\n")[1], re.M))
        shown = set(re.findall(r"\{([a-z][\w-]*)\}", script)) | set(re.findall(r"[a-z][\w-]*", " ".join(re.findall(r"^logo (.*)$", script, re.M))))  # the logos on its slides
        own = {k: v[k] for k in sorted(v) if k not in ("minutes", "visual", "type")}
        parts.append(own | {"sources": [s.removeprefix("/textbooks") for s in v["sources"]]})  # no slide shows them, and chapters moved under /textbooks after many videos were made
        parts += [[p, blobs[p]] for p in sorted(blobs) if p.startswith(folder + "/")]
        parts += [[p, blobs[p]] for p in sorted(blobs) if p.startswith("videos/logos/") and Path(p).stem in shown]
        parts += [[p, blobs[p]] for p in sorted(blobs) if p.startswith("videos/pictures/") and Path(p).stem in pictured(script)]  # the shared pictures on them
        if re.search(r"^## .*\(question\d*\)$", script, re.M): parts += [asked.get(id) for id in re.split(r",\s*", meta.get("question") or v.get("question") or "")]  # the list has one for videos that don't show it, too
        parts += [blobs[p] for p in sorted(blobs) if p.endswith(f"/bear-{meta.get('bear')}.webp")]
        parts.append([file.stem for file, _ in voices.spoken(REPO / folder)])
    return hashlib.sha256(json.dumps(parts, sort_keys=True).encode()).hexdigest()[:24]


def unvoiced(chapter, recorded):
    """The videos that have words nobody has recorded."""
    return [v["number"] for v in chapter["videos"] if any(f"{chapter['section']}/{v['folder']}/{file.stem}.json" not in recorded for file, _ in voices.spoken(VIDEOS / chapter["section"] / v["folder"]))]


def undrawn(chapter):
    """How many pictures the videos still show a marked place for."""
    folders = [VIDEOS / chapter["section"] / v["folder"] for v in chapter["videos"]]
    return sum(not any(p.stem == name for d in (f, VIDEOS / "pictures") for p in d.iterdir()) for f in folders for name in re.findall(r"^(?:\s*- )?(?:@\S+ )?image (?:@\S+ )?(?:\w=\S+ )*([\w-]+)", (f / "script.md").read_text(), re.M))


# ------------------------------------------------------------------ GitHub
def gh(*args):
    """Runs gh, and waits when GitHub's limit on requests, 1,000 an hour for the repository, refuses it."""
    for tries in range(3):
        done = subprocess.run(["gh", *map(str, args)], capture_output=True, text=True)
        if done.returncode == 0: return done.stdout
        if "rate limit" not in done.stderr.lower() or tries == 2: raise RuntimeError(f"gh {' '.join(map(str, args[:3]))}: {done.stderr.strip()}")
        core = json.loads(read("gh", "api", "rate_limit"))["resources"]["core"]
        time.sleep(60 if core["remaining"] else max(0, core["reset"] - time.time()) + 5)


def release(name):
    """A release, or None when there is none. Any other failure stops the run: taken for "none", it would make a second one."""
    try: return json.loads(gh("release", "view", name, "--json", "isDraft,assets,url"))
    except RuntimeError as error:
        if "release not found" in str(error): return None
        raise


def published(section):
    """What a section's release says its videos were made from, for the videos that are really there."""
    there = release(tag(section)); files = {a["name"] for a in there["assets"] if a["state"] == "uploaded"} if there else set()
    if MADE not in files: return {}, files
    with tempfile.TemporaryDirectory() as tmp:
        gh("release", "download", tag(section), "--pattern", MADE, "--dir", tmp)
        return {k: v for k, v in json.loads((Path(tmp) / MADE).read_text()).items() if {f"{k}.mp4", f"{k}.srt"} <= files}, files


def tell(name, value):
    if to := os.environ.get("GITHUB_OUTPUT"): Path(to).open("a").write(f"{name}={value}\n")
    else: print(f"{name}={value}")


def plan(names, force):
    recorded = set(read("git", "-C", NARRATION, "ls-tree", "-r", "--name-only", "HEAD").splitlines())
    blobs = tracked()
    asked, todo, waiting, have = questions(), [], [], {}
    for c in chosen(names):
        if missing := unvoiced(c, recorded): waiting.append((c, missing)); continue
        if c["section"] not in have: have[c["section"]] = published(c["section"])[0]
        c["made from"] = fingerprint(c, blobs, asked); old = have[c["section"]].get(c["key"])
        if force or not old or old["made from"] != c["made from"]: todo.append((c, "asked for" if force else "changed" if old else "new"))
    for section in {c["section"] for c, _ in todo}:
        if not release(tag(section)):
            gh("release", "create", tag(section), "--draft", "--title", title(section), "--target", os.environ.get("GITHUB_SHA", "main"), "--notes", "The videos are on their way.")
    todo.sort(key=lambda job: -sum(v["minutes"] for v in job[0]["videos"]))  # the longest first, so none is left to start last
    tell("chapters", json.dumps([{"key": c["key"], "from": c["made from"], "folders": " ".join(f"{c['section']}/{v['folder']}" for v in c["videos"])} for c, _ in todo]))
    lines = [f"### Chapters to make: {len(todo)}", "", *(f"- {c['key']}: {why}, {len(c['videos'])} videos" + (f", {n} pictures still to come" if (n := undrawn(c)) else "") for c, why in todo)]
    if waiting: lines += ["", f"### Waiting for the voice: {len(waiting)}", "", *(f"- {c['key']}: {', '.join(missing)}" for c, missing in waiting)]
    if to := os.environ.get("GITHUB_STEP_SUMMARY"): Path(to).open("a").write("\n".join(lines) + "\n")
    else: print("\n".join(lines))


# ------------------------------------------------------------------ making one
SRT = re.compile(r"(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)\n([\s\S]+?)(?:\n\n|\Z)")
def captions(file):
    for m in SRT.finditer(file.read_text()):
        h, a, b, c, i, d, e, f = map(int, m.groups()[:8]); yield h * 3600 + a * 60 + b + c / 1000, i * 3600 + d * 60 + e + f / 1000, m[9].strip()


def make(chapter, draft):
    """Builds and renders each video, up to its end screen but for the last, and joins them. The pictures are copied, not encoded
    again, and the sound is encoded once, from the narration, so neither drifts from the other."""
    OUT.mkdir(parents=True, exist_ok=True); out = OUT / f"{chapter['key']}.mp4"; section = chapter["section"]
    frames, sound, words, marks, pieces = 0, [], [], [], []
    for v in chapter["videos"]:
        folder, name = VIDEOS / section / v["folder"], v["folder"]; build = VIDEOS / "build" / name
        if not draft and (missing := [w for f, w in voices.spoken(folder) if not f.exists()]): sys.exit(f"{section}/{name}: {len(missing)} passages have no recording here")
        quietly(sys.executable, VIDEOS / "narrate.py", folder, *(["--draft"] if draft else []))
        times = json.loads((build / "timing.json").read_text())
        last = v is chapter["videos"][-1] or "outro" not in times["scenes"]
        length = round((times["total"] if last else times["scenes"]["outro"]["start"]) * FPS); piece = OUT / f"{name}.mp4"
        run("node", VIDEOS / "render.mjs", name, piece, "--to", f"{length / FPS - 0.001:.4f}")
        audio, rate = sf.read(build / "narration.wav", dtype="float32", always_2d=True); assert rate == RATE
        audio = audio[: length * RATE // FPS]; sound.append(np.pad(audio, ((0, length * RATE // FPS - len(audio)), (0, 0))))
        begins = frames / FPS; marks.append((begins, v["title"])); pieces.append((piece, length / FPS))
        words += [(a + begins, min(b, length / FPS) + begins, text) for a, b, text in captions((build if draft else folder) / "captions.srt") if a < length / FPS]
        frames += length
    srt = out.with_suffix(".srt"); srt.write_text("\n".join(f"{i}\n{narrate.stamp(a)} --> {narrate.stamp(b)}\n{t}\n" for i, (a, b, t) in enumerate(words, 1)))
    wav, order, meta = OUT / "sound.wav", OUT / "pieces.txt", OUT / "marks.txt"
    sf.write(wav, np.concatenate(sound), RATE); order.write_text("".join(f"file '{p}'\nduration {s:.6f}\n" for p, s in pieces))
    ends = [round(a * 1000) for a, _ in marks[1:]] + [round(frames / FPS * 1000)]
    safe = lambda text: re.sub(r"([=;#\\])", r"\\\1", text)
    meta.write_text(f";FFMETADATA1\ntitle={safe(chapter['name'])}\n" + "".join(f"[CHAPTER]\nTIMEBASE=1/1000\nSTART={round(a * 1000)}\nEND={end}\ntitle={safe(t)}\n" for (a, t), end in zip(marks, ends)))
    run("ffmpeg", "-v", "error", "-nostdin", "-y", "-f", "concat", "-safe", "0", "-i", order, "-i", wav, "-i", srt, "-i", meta, "-map", "0:v", "-map", "1:a", "-map", "2:s", "-map_metadata", "3", "-map_chapters", "3",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-ac", "2", "-c:s", "mov_text", "-metadata:s:s:0", "language=eng", "-disposition:s:0", "0", "-movflags", "+faststart", out)
    probe = json.loads(read("ffprobe", "-v", "error", "-count_packets", "-show_entries", "stream=codec_type,width,height,duration,nb_read_packets", "-of", "json", out))["streams"]
    video, audio = (next(s for s in probe if s["codec_type"] == kind) for kind in ("video", "audio"))
    if (video["width"], video["height"], int(video["nb_read_packets"])) != (1920, 1080, frames): sys.exit(f"{out.name}: {video}, and {frames} frames were expected")
    if abs(float(video["duration"]) - frames / FPS) > 0.05 or abs(float(audio["duration"]) - frames / FPS) > 0.05: sys.exit(f"{out.name}: the picture lasts {video['duration']} s and the sound {audio['duration']}, not {frames / FPS:.2f}")
    for file in (*(p for p, _ in pieces), wav, order, meta): file.unlink()
    out.with_suffix(".json").write_text(json.dumps({chapter["key"]: {
        "made from": os.environ.get("MADE_FROM"), "commit": os.environ.get("GITHUB_SHA"), "on": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M"),
        "seconds": round(frames / FPS, 1), "bytes": out.stat().st_size, "videos": [[clock(a), t] for a, t in marks]}}, indent=1))
    print(f"{out}: {clock(frames / FPS)}, {out.stat().st_size / 1e6:.0f} MB, {len(pieces)} videos")


# ------------------------------------------------------------------ publishing it
def upload(chapter):
    """Uploads the new files beside the old ones, and only then swaps them, so there is always one to watch."""
    where = tag(chapter["section"]); names = [f"{chapter['key']}{end}" for end in (".mp4", ".srt")]
    with tempfile.TemporaryDirectory(dir=OUT) as tmp:
        for name in names: os.link(OUT / name, Path(tmp) / (ARRIVING + name))
        gh("release", "upload", where, *(Path(tmp) / (ARRIVING + n) for n in names), "--clobber")
    at = {a["name"]: a["apiUrl"] for a in release(where)["assets"]}
    for name in names:
        if name in at: gh("api", "-X", "DELETE", at[name])
        gh("api", "-X", "PATCH", at[ARRIVING + name], "-f", f"name={name}", "--silent")
    print(f"{chapter['key']} is in {where}")


def notes():
    site = f"https://github.com/{os.environ.get('GITHUB_REPOSITORY', 'cpabear/cpabear')}"
    new = {k: v for f in OUT.glob("*.json") for k, v in json.loads(f.read_text()).items()}
    every = list(chapters())
    for section in voices.SECTIONS:
        if not release(tag(section)): continue
        own = [c for c in every if c["section"] == section]; keys = {c["key"] for c in own}
        old, files = published(section)
        made = {k: v for k, v in (old | {k: v for k, v in new.items() if {f"{k}.mp4", f"{k}.srt"} <= files}).items() if k in keys}
        ready = [c for c in own if c["key"] in made]
        link = lambda name, text: f"[{text}]({site}/releases/download/{tag(section)}/{name})"
        lines = [f"The {NAMES[section]} ({section.upper()}) videos from [CPA Bear](https://cpabear.com/{section}), one for each chapter of the free textbook, at 1920 by 1080.", "",
                 "| Chapter | Length | Size | Captions | Made on (UTC) |", "|---|---:|---:|---|---|"]
        for c in ready:
            m = made[c["key"]]; lines.append(f"| {link(c['key'] + '.mp4', c['name'])} | {clock(m['seconds'])} | {m['bytes'] / 1e6:.0f} MB | {link(c['key'] + '.srt', 'SRT')} | {m['on']} |")
        if later := [c["name"] for c in own if c["key"] not in made]: lines += ["", f"**Still to come ({len(later)}):** {'; '.join(later)}."]
        lines += ["", "The narration is a generated voice. The captions are also inside each video, off until you turn them on in your player.", "",
                  "Follows the 2027 CPA Exam Blueprints. CPA Bear is not affiliated with or endorsed by the AICPA, NASBA, or Prometric. [How its content, name, and bears may be used](https://cpabear.com/license)", "", "## What is in each video", ""]
        for c in ready: lines += [f"**[{c['name']}](https://cpabear.com{c['page']})**", "", "```text", *(f"{at} {name}" for at, name in made[c["key"]]["videos"]), "```", ""]
        with tempfile.TemporaryDirectory() as tmp:
            text, record = Path(tmp) / "notes.md", Path(tmp) / MADE
            text.write_text("\n".join(lines)); record.write_text(json.dumps(made, indent=1))
            gh("release", "upload", tag(section), record, "--clobber")
            gh("release", "edit", tag(section), "--title", title(section), "--notes-file", text)
        for a in release(tag(section))["assets"]:
            if a["name"] != MADE and re.sub(r"\.(mp4|srt)$", "", a["name"]) not in made: gh("api", "-X", "DELETE", a["apiUrl"]); print(f"{tag(section)}: took out {a['name']}")
        print(f"{tag(section)}: {len(ready)} of {len(own)} chapters")


if __name__ == "__main__":
    task, rest = (sys.argv[1], [a for a in sys.argv[2:] if not a.startswith("--")]) if len(sys.argv) > 1 else ("", [])
    if task == "list":
        for c in chosen(rest): print(f"{c['key']}: {', '.join(v['number'] for v in c['videos'])}")
    elif task == "plan": plan([n for a in rest for n in a.replace(",", " ").split()], "--force" in sys.argv)
    elif task == "make" and rest: make(one(rest[0]), "--draft" in sys.argv)
    elif task == "upload" and rest: upload(one(rest[0]))
    elif task == "notes": notes()
    else: sys.exit(__doc__)
