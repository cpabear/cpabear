"""Makes a video's pictures with GPT Image 2.6, through OpenAI's Batch API.

    python videos/tools/pictures.py send far/2-3-discontinued-operations ...     # asks for the pictures that are missing
    python videos/tools/pictures.py send far/2-3-... --only cafe,tea              # asks for these again
    python videos/tools/pictures.py collect                                       # waits for them, and lays them out to look at
    python videos/tools/pictures.py pick far/2-3-... cafe tea                     # keeps the newest of each, trimmed, in the video's folder ("all" for the rest)

What each picture shows is in `pictures.json` in the video's folder:

    { "cafe": { "shape": "square", "bears": ["brown"], "shows": "A small corner cafe, white walls, ..." } }

`shape` is square, wide (3:2), or tall (2:3). `bears` names who is in it (brown, panda, polar), and the tool sends the
site's own picture of each, so they look the same everywhere. A picture without `bears` has none. `"young": true` is for
one with children in it. Say who is there, what they do, and with what, in a few objects with simple shapes. Leave out the
style, the colors that do not matter, and any words: STYLE below has those rules, which come from "3D bears" in DESIGN.md
and "Generated images" in AGENTS.md.

`videos/pictures` holds the pictures that every video may use, with a `pictures.json` of its own: `send pictures`, then
`pick pictures bank`. `send` leaves out what is already there.

One of each picture, to keep the cost down: look at it, and only if it is wrong, say what was wrong in `shows` and ask
for that one again with --only. The new one gets the next number, so the two can be compared, and `cafe=1` picks the
older. Use --count for more at once only when the project's owner asks for a choice.

Low quality and a transparent background, always, and always a batch: it costs half, about 2 cents a picture, and is
usually back in a few minutes. Needs OPENAI_API_KEY. The pictures wait in videos/build/pictures, which Git ignores.
"""

import argparse
import base64
import json
import os
import struct
import subprocess
import sys
import time
import urllib.error
import urllib.request
import uuid
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent.parent
SITE = HERE.parent / "apps/web/static/img"
WAIT = HERE / "build/pictures"
BATCHES = WAIT / "batches.json"
ASKED = WAIT / "asked.json"  # every picture sent for, so none is paid for twice by accident
MODEL = "gpt-image-2.6-flare"
SIZES = {"square": "1024x1024", "wide": "1536x1024", "tall": "1024x1536"}
KEEP = 960  # pixels along a kept picture's longer side: a video is 1920 wide
BEARS = {
    "brown": ("home/bear-journal.webp", "a brown bear with a tan muzzle and a dark nose"),
    "panda": ("practice/bear-reg.webp", "a giant panda"),
    "polar": ("ask-ai/bear-crystal-ball.webp", "a creamy white polar bear with a black nose"),
}
LOOK = "home/bear-questions.webp"  # for a picture with no bears: how surfaces and light look
STYLE = (
    "A stylized 3D render, like a polished isometric game asset: smooth rounded forms, soft studio lighting, clean matte "
    "surfaces, seen from a little above and to one side. Few objects, each simple and easy to tell at a small size. "
    "Colors: only bright green #2fbf6e, white, light gray, and charcoal, with natural brown where something is made of wood, "
    "cardboard, bread, or leather. No blue, red, orange, purple, or yellow. "
    "No text, letters, numbers, logos, or brand marks anywhere. No confetti, sparkles, motion lines, steam, or speech bubbles. "
    "A fully transparent background with no floor, backdrop, glow, or shadow under the subject, except a small tile where the "
    "description asks for one. The whole subject is in view, centered, with a little room on every side."
)
FUR = (
    " The bears are grown bears, not cubs or teddy bears: small dark eyes, small rounded ears, a calm or quietly happy face with "
    "a closed mouth, no blush, and short fur suggested by shading. Take each bear's face, fur, and build from the reference "
    "pictures, but give it a new pose and only the clothes and things described here. Exactly these bears and no others: "
)


CUBS = (
    " The grown bears are grown, not teddy bears, and the children are the same animals when small: about half as tall, with a slightly "
    "bigger head. All have small dark eyes, small rounded ears, a calm or quietly happy face with a closed mouth, no blush, and short fur "
    "suggested by shading. Take each bear's face and fur from the reference pictures, but give it a new pose and only the clothes and "
    "things described here. No bears but the ones described. The kinds are: "
)


def api(method, path, body=None, kind="application/json"):
    ask = urllib.request.Request(f"https://api.openai.com/v1{path}", body, {"Authorization": f"Bearer {os.environ['OPENAI_API_KEY']}", "Content-Type": kind}, method=method)
    try:
        with urllib.request.urlopen(ask, timeout=600) as answer:
            return answer.read()
    except urllib.error.HTTPError as error:
        raise SystemExit(f"OpenAI refused {method} {path}: {error.code} {error.read().decode()[:600]}")


def inline(path):
    """A picture of the site's, as a data URL. PNG, since that is what every image model reads."""
    png = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(SITE / path), "-f", "image2pipe", "-c:v", "png", "-"], capture_output=True, check=True).stdout
    return {"image_url": "data:image/png;base64," + base64.b64encode(png).decode()}


def send(videos, only, count):
    lines = []
    asked = json.loads(ASKED.read_text()) if ASKED.exists() else []
    for video in videos:
        folder = HERE / video
        wanted = json.loads((folder / "pictures.json").read_text())
        for name in only or [n for n in wanted if not any((d / f"{n}.webp").exists() for d in (folder, HERE / "pictures"))]:
            if name not in wanted:
                continue
            if not only and f"{video}:{name}" in asked:
                print(f"{video} {name}: asked for before. Name it with --only to ask again.")
                continue
            one = wanted[name]
            bears = one.get("bears", [])
            words = f"{one['shows']} {STYLE}" + ((CUBS if one.get("young") else FUR) + ", ".join(BEARS[b][1] for b in bears) + "." if bears else
                " Take only the look of the surfaces and the light from the reference picture, none of its subjects. No bears, animals, or people.")
            lines.append(json.dumps({"custom_id": f"{video}:{name}", "method": "POST", "url": "/v1/images/edits", "body": {
                "model": MODEL, "prompt": words, "images": [inline(BEARS[b][0]) for b in bears] or [inline(LOOK)],
                "size": SIZES[one.get("shape", "square")], "quality": "low", "background": "transparent", "output_format": "png", "n": count}}))
    if not lines:
        raise SystemExit("Nothing to ask for: every picture is there. Name some with --only to ask again.")
    edge = uuid.uuid4().hex
    body = (f'--{edge}\r\nContent-Disposition: form-data; name="purpose"\r\n\r\nbatch\r\n--{edge}\r\nContent-Disposition: form-data; name="file"; '
            f'filename="pictures.jsonl"\r\nContent-Type: application/jsonl\r\n\r\n' + "\n".join(lines) + f"\r\n--{edge}--\r\n").encode()
    file = json.loads(api("POST", "/files", body, f"multipart/form-data; boundary={edge}"))
    batch = json.loads(api("POST", "/batches", json.dumps({"input_file_id": file["id"], "endpoint": "/v1/images/edits", "completion_window": "24h"}).encode()))
    WAIT.mkdir(parents=True, exist_ok=True)
    waiting = json.loads(BATCHES.read_text()) if BATCHES.exists() else []
    BATCHES.write_text(json.dumps([*waiting, batch["id"]]))
    ASKED.write_text(json.dumps(sorted({*asked, *(json.loads(line)["custom_id"] for line in lines)})))
    print(f"Asked for {len(lines)} pictures{f', {count} of each' if count > 1 else ''}: {batch['id']}")


def collect():
    """Take in every batch that is done. When none is, wait for the first: one that hangs must not hold up the rest."""
    videos, done = set(), []
    while (waiting := json.loads(BATCHES.read_text()) if BATCHES.exists() else []) and not done:
        done = [(name, batch) for name in waiting if (batch := json.loads(api("GET", f"/batches/{name}")))["status"] in ("completed", "failed", "expired", "cancelled")]
        if not done:
            print("waiting for", len(waiting), "batches", flush=True)
            time.sleep(20)
    for name, batch in done:
        if name not in json.loads(BATCHES.read_text()):
            continue  # another collect, started earlier, has its pictures
        print(name, batch["status"], batch.get("request_counts"), batch.get("errors") or "")
        spent = {"in": 0, "text": 0, "out": 0}
        for kind in ("output_file_id", "error_file_id"):
            if not batch.get(kind):
                continue
            for line in api("GET", f"/files/{batch[kind]}/content").decode().splitlines():
                got = json.loads(line)
                answer = (got.get("response") or {}).get("body") or {}
                if "data" not in answer:
                    print("no picture:", got["custom_id"], json.dumps(got.get("error") or answer)[:400])
                    continue
                video, picture = got["custom_id"].split(":")
                videos.add(video)
                (WAIT / video).mkdir(parents=True, exist_ok=True)
                before = [int(p.stem.rsplit("-", 1)[1]) for p in (WAIT / video).glob(f"{picture}-[0-9]*.png")]
                for n, one in enumerate(answer["data"], max(before, default=0) + 1):
                    (WAIT / video / f"{picture}-{n}.png").write_bytes(base64.b64decode(one["b64_json"]))
                used = answer.get("usage", {})
                spent["out"] += used.get("output_tokens", 0)
                spent["in"] += used.get("input_tokens_details", {}).get("image_tokens", 0)
                spent["text"] += used.get("input_tokens_details", {}).get("text_tokens", 0)
        # In a batch: $15 a million tokens of pictures out, $4 of pictures in, and $2.50 of text in (December 2026).
        print(f"about ${spent['out'] * 15e-6 + spent['in'] * 4e-6 + spent['text'] * 2.5e-6:.2f} for this batch: {spent}")
        BATCHES.write_text(json.dumps([other for other in json.loads(BATCHES.read_text()) if other != name]))  # one sent meanwhile stays on the list
    for video in sorted(videos):
        sheet(video)
    print(len(json.loads(BATCHES.read_text())) if BATCHES.exists() else 0, "batches are still being made")


def sheet(video):
    """All that came back for a video on one picture, by name and number."""
    page = WAIT / video / "sheet.html"
    cells = "".join(f'<figure><img src="{p.name}"><figcaption>{p.stem}</figcaption></figure>' for p in sorted((WAIT / video).glob("*-[0-9]*.png")))
    page.write_text(f"<style>body{{margin:20px;display:grid;grid-template-columns:repeat(6,1fr);gap:16px;font:20px sans-serif;background:#fff}}figure{{margin:0;text-align:center}}img{{width:100%;height:270px;object-fit:contain}}</style>{cells}")
    subprocess.run(["node", "-e", f"""
const {{ chromium }} = require("playwright");
(async () => {{ const b = await chromium.launch(); const p = await b.newPage({{ viewport: {{ width: 1800, height: 900 }} }});
await p.goto("file://{page}"); await p.waitForTimeout(500); await p.screenshot({{ path: "{page.with_suffix('.png')}", fullPage: true }}); await b.close(); }})()"""], check=True)
    print(page.with_suffix(".png"))


def pick(video, choices):
    if choices == ["all"]:
        choices = sorted({p.stem.rsplit("-", 1)[0] for p in (WAIT / video).glob("*-[0-9]*.png")} - {p.stem for p in (HERE / video).glob("*.webp")})
    for choice in choices:
        name, _, n = choice.partition("=")
        n = n or max((int(p.stem.rsplit("-", 1)[1]) for p in (WAIT / video).glob(f"{name}-[0-9]*.png")), default=1)
        source, to = WAIT / video / f"{name}-{n}.png", HERE / video / f"{name}.webp"
        # Trims the clear margin: the box around everything that is more than barely there, and two pixels more.
        wide = struct.unpack(">I", source.read_bytes()[16:20])[0]
        seen = np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(source), "-vf", "alphaextract", "-f", "rawvideo", "-pix_fmt", "gray", "-"], capture_output=True, check=True).stdout, np.uint8).reshape(-1, wide) > 12
        (top, bottom), (left, right) = (np.flatnonzero(seen.any(axis))[[0, -1]] for axis in (1, 0))
        left, top = max(int(left) - 2, 0), max(int(top) - 2, 0)
        # Some pictures come with a haze over the whole background, too thin to see on its own but not beside the page: that goes to nothing.
        crop = f"{min(int(right) + 3, wide) - left}:{min(int(bottom) + 3, len(seen)) - top}:{left}:{top}"
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", str(source), "-vf", f"crop={crop},scale='if(gt(iw,ih),min({KEEP},iw),-2)':'if(gt(iw,ih),-2,min({KEEP},ih))':flags=lanczos,format=rgba,lutrgb=a='if(lt(val,24),0,(val-24)*255/231)'", "-c:v", "libwebp", "-quality", "82", "-pix_fmt", "yuva420p", str(to)], check=True)
        print(to.relative_to(HERE), crop, f"{to.stat().st_size // 1024} KB")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.split("\n", 1)[0])
    jobs = parser.add_subparsers(dest="job", required=True)
    one = jobs.add_parser("send"); one.add_argument("videos", nargs="+"); one.add_argument("--only", type=lambda s: s.split(",")); one.add_argument("--count", type=int, default=1)
    jobs.add_parser("collect")
    one = jobs.add_parser("pick"); one.add_argument("video"); one.add_argument("choices", nargs="+")
    a = parser.parse_args()
    if a.job == "send": send(a.videos, a.only, a.count)
    elif a.job == "collect": collect()
    else: pick(a.video, a.choices)
