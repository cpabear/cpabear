#!/usr/bin/env python3
"""Puts each video on the site's review page, cpabear.com/admin/videos, where admins watch it before it is published.

review.py plan [name ...] [--force]        which videos have to be rendered: for .github/workflows/video-review.yml, which runs both
review.py make                             renders the videos in $TODO, as plan wrote them, and uploads each with pictures of its slides

A name is a section (isc), a chapter (ISC-20), or a video's number (isc/11.2). --force makes videos that have not changed too, and
--slides makes only the pictures of their slides again.

A video goes there once every passage in it has been voiced, and again when something it is made from changes. What was said
about it stays: it goes back to be reviewed only when its own words, recordings, captions, or pictures changed, not when the look
that every video shares did. The site keeps the videos in a private bucket (apps/web/worker/videos.ts), and takes them only from
that workflow, by a token that GitHub gives each run, so this cannot upload from anywhere else."""
import hashlib, json, os, re, subprocess, sys, time, urllib.error, urllib.request
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import chapters, voices
from chapters import NARRATION, REPO, VIDEOS, quietly, read, run, tell
SITE, AUDIENCE = os.environ.get("SITE") or "https://cpabear.com", "cpabear-videos"
JOB = 30  # planned minutes of video in a job, which takes about half as long, after two minutes of setting up
QUICK = 0.15  # how long a video's slides take, beside the video


def token():
    """A token from GitHub, which says which workflow this is. It lasts a few minutes, so each request gets its own."""
    ask = urllib.request.Request(f"{os.environ['ACTIONS_ID_TOKEN_REQUEST_URL']}&audience={AUDIENCE}", headers={"Authorization": f"bearer {os.environ['ACTIONS_ID_TOKEN_REQUEST_TOKEN']}"})
    with urllib.request.urlopen(ask, timeout=60) as answer: return json.load(answer)["value"]


def site(method, path, data, kind="application/json"):
    """Sends the site something. It waits when the site is not there or does not know the page yet, as while a deploy is under way."""
    for tries in range(16):
        try:
            ask = urllib.request.Request(SITE + path, data, {"Authorization": f"Bearer {token()}", "Content-Type": kind, "User-Agent": "cpabear-videos"}, method=method)
            with urllib.request.urlopen(ask, timeout=300) as answer: return json.load(answer)
        except (urllib.error.URLError, TimeoutError, ConnectionError, json.JSONDecodeError) as error:
            code = getattr(error, "code", None); said = f"{method} {path}: {error} {error.read(300).decode(errors='replace') if code else ''}"
            if tries == 15 or (code and code < 500 and code not in (404, 408, 429)): raise RuntimeError(said)
            print(said, "Trying again.", flush=True); time.sleep(60 if code == 404 else min(60, 5 * 2 ** tries))


def series():
    """Every video, in the series' order, as a chapter of its own, so that chapters.py can say what it is made from."""
    every = [(c, v) for c in chapters.chapters() for v in c["videos"]]
    for (c, v), (d, w) in zip(every, [*every[1:], (None, None)]):
        yield {"id": f"{c['section']}/{v['folder']}", "section": c["section"], "chapter": c, "videos": [v], "next": w if d and d["section"] == c["section"] else None}


def plan(names, force, slides):
    recorded = set(read("git", "-C", NARRATION, "ls-tree", "-r", "--name-only", "HEAD").splitlines())
    blobs = {line.split("\t")[1]: line.split()[2] for line in read("git", "-C", REPO, "ls-tree", "-r", "HEAD", "videos", "apps/web/static/img").splitlines()}
    every, asked = list(series()), chapters.questions()
    have = site("POST", "/api/videos/series", json.dumps({"videos": [
        {"id": s["id"], "section": s["section"], "number": v["number"], "title": v["title"], "chapter": v["chapter"], "page": s["chapter"]["page"]} for s in every for v in s["videos"]]}).encode())["copies"]
    wanted = {f"{c['section']}/{v['folder']}" for name in names or [None] for c in chapters.chosen(name and [name]) for v in c["videos"] if "/" not in (name or "") or name.partition("/")[2] == v["number"]}
    todo, waiting = [], 0
    for s in every:
        if s["id"] not in wanted: continue
        if chapters.unvoiced(s, recorded): waiting += 1; continue
        copy = chapters.fingerprint(s, blobs, asked)
        own = [[p, blobs[p]] for p in sorted(blobs) if p.startswith(f"videos/{s['id']}/")] + [f.stem for f, _ in voices.spoken(VIDEOS / s["id"])]
        there = have.get(s["id"], {}); current = there.get("copy") == copy and not force
        if current and there.get("slides") and not slides: continue
        todo.append({"id": s["id"], "copy": copy, "content": hashlib.sha256(json.dumps(own).encode()).hexdigest()[:24], "minutes": s["videos"][0]["minutes"] * (QUICK if current else 1), "slides_only": current})
    jobs = []
    for v in todo:  # in order, so that a job's name says what is in it
        if not jobs or sum(w["minutes"] for w in jobs[-1]) + v["minutes"] > JOB or jobs[-1][0]["id"][:3] != v["id"][:3]: jobs.append([])
        jobs[-1].append(v)
    number = lambda v: re.match(r"\w+/(\d+)-(\d+)", v["id"]).expand(r"\1.\2")
    tell("jobs", json.dumps([{"name": f"{job[0]['id'][:3].upper()} {number(job[0])}" + (f" to {number(job[-1])}" if len(job) > 1 else ""), "folders": " ".join(v["id"] for v in job), "videos": json.dumps(job)} for job in jobs]))
    quick = sum(v["slides_only"] for v in todo)
    lines = [f"### Videos to render: {len(todo) - quick}, and {quick} that need only their slides, in {len(jobs)} jobs", "", *(f"- {v['id']}" + (" (slides)" if v["slides_only"] else "") for v in todo), "", f"{len(wanted) - waiting - len(todo)} are on the review page as they are, and {waiting} wait for the voice."]
    if to := os.environ.get("GITHUB_STEP_SUMMARY"): Path(to).open("a").write("\n".join(lines) + "\n")
    print("\n".join(lines))


def make(v):
    folder, name = VIDEOS / v["id"], v["id"].partition("/")[2]; out = VIDEOS / "build" / f"{name}.mp4"; to = f"/api/videos/upload/{v['id']}/{v['copy']}"
    if missing := [f for f, _ in voices.spoken(folder) if not f.exists()]: raise RuntimeError(f"{len(missing)} passages have no recording here")
    quietly(sys.executable, VIDEOS / "narrate.py", folder)
    slides = VIDEOS / "build" / name / "slides"; run("node", VIDEOS / "tools/slides.mjs", name, slides)
    for ending, kind in (("webp", "image/webp"), ("json", "application/json")): site("PUT", f"{to}.{ending}", slides.with_suffix(f".{ending}").read_bytes(), kind)
    if v["slides_only"]: print(f"{v['id']}: slides uploaded", flush=True); return
    run("node", VIDEOS / "render.mjs", name, out)
    captions = "WEBVTT\n\n" + re.sub(r"(\d\d:\d\d:\d\d),(\d{3})", r"\1.\2", (folder / "captions.srt").read_text())
    seconds = float(read("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out))
    site("PUT", f"{to}.vtt", captions.encode(), "text/vtt")
    site("PUT", f"{to}.mp4", out.read_bytes(), "video/mp4")
    site("POST", "/api/videos/copies", json.dumps({**{k: v[k] for k in ("id", "copy", "content")}, "seconds": round(seconds, 2)}).encode())
    print(f"{v['id']}: {chapters.clock(seconds)}, {out.stat().st_size / 1e6:.0f} MB, uploaded", flush=True); out.unlink()


if __name__ == "__main__":
    task, rest = (sys.argv[1], [a for a in sys.argv[2:] if not a.startswith("--")]) if len(sys.argv) > 1 else ("", [])
    if task == "plan": plan([n for a in rest for n in a.replace(",", " ").split()], "--force" in sys.argv, "--slides" in sys.argv)
    elif task == "make":
        failed = []
        for video in json.loads(os.environ["TODO"]):
            try: make(video)
            except (RuntimeError, subprocess.CalledProcessError) as error: failed.append(video["id"]); print(f"{video['id']}: {error}", flush=True)
        if failed: sys.exit(f"Not uploaded: {', '.join(failed)}")
    else: sys.exit(__doc__)
