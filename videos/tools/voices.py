#!/usr/bin/env python3
"""The recordings, kept in a private repository of their own so that nobody pays for them twice.

voices.py save <repository> [far] [isc/11-8-...] ...      after voicing: adds the recordings that are missing there
voices.py restore <repository> far [isc/11-8-...] ...     on a new machine: puts them where narrate.py looks for them
voices.py unpack <tar> ...                                the same, from the tar files made before the repository

narrate.py keeps every passage it has voiced in ~/.cache/cpabear-videos/voiced, about 7 MB each, and pays again for any that is
missing. The repository holds each one as Opus, about a thirtieth of the size, with its words and their times beside it, in a
folder for each video. Name a section or a video to handle that alone; `save` with no name takes the whole series."""
import json, os, subprocess, sys, tarfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
VIDEOS = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(VIDEOS))
import narrate
KEPT = narrate.KEPT; RATE = 48_000; SECTIONS = ("far", "aud", "reg", "bar", "isc", "tcp")
def ffmpeg(*options, data): return subprocess.run(["ffmpeg", "-v", "error", *options], input=data, capture_output=True, check=True).stdout
def small(file):
    """A recording as Opus, and its times."""
    with np.load(file) as z: audio, rate, times = z["audio"], int(z["rate"]) if "rate" in z else RATE, {"samples": len(z["audio"]), "starts": np.round(z["starts"], 3).tolist(), "ends": np.round(z["ends"], 3).tolist()}
    if rate != RATE: times = {"rate": rate, **times}  # ISC's voice is kept at 24 kHz and 16 bits
    return ffmpeg("-f", "s16le" if rate != RATE else "f32le", "-ar", str(rate), "-ac", "1", "-i", "-", "-c:a", "libopus", "-b:a", "64k", "-f", "ogg", "-", data=audio.tobytes()), times
def put_back(name, sound, times):
    """Writes a recording where narrate.py looks for it, unless it is there already."""
    to = KEPT / f"{name}.npz"
    if to.exists(): return 0
    rate = times.get("rate", RATE); more = {"rate": rate} if rate != RATE else {}
    audio = np.frombuffer(ffmpeg("-i", "-", "-ar", str(rate), "-ac", "1", "-f", "s16le" if more else "f32le", "-", data=sound), np.int16 if more else np.float32)
    audio = np.pad(audio, (0, max(0, times["samples"] - len(audio))))[: times["samples"]]
    KEPT.mkdir(parents=True, exist_ok=True); half = KEPT / f"{name}.part.npz"
    np.savez(half, audio=audio, starts=times["starts"], ends=times["ends"], **more); half.replace(to)
    return 1
def videos(names):
    """The folders of the videos named, in the series' order: far, or far/10-1-five-steps-of-revenue."""
    for name in names:
        folder = VIDEOS / name.strip("/")
        if (folder / "script.md").exists(): yield folder
        elif name.strip("/") in SECTIONS: yield from sorted(d for d in folder.iterdir() if (d / "script.md").exists())
        else: sys.exit(f"{name}: no such section or video")
def spoken(folder):
    """What the voice says in a video: the name of each passage's recording, and its words."""
    voice = narrate.voice_of(folder, True)
    for scene in narrate.read_script(folder / "script.md"):
        for kind, run in narrate.passages(scene["parts"]):
            if kind != "speech": continue
            words = " ".join(voice.say(value) for group in run for part, value in group if part == "text")
            yield voice.file(words), words
def save(repository, names):
    todo = []
    for folder in videos(names or SECTIONS):
        to = repository / folder.relative_to(VIDEOS)
        for file, words in spoken(folder):
            if file.exists() and not (to / f"{file.stem}.json").exists(): todo.append((file, words, to))
    def one(job):
        file, words, to = job; sound, times = small(file); to.mkdir(parents=True, exist_ok=True)
        (to / f"{file.stem}.ogg").write_bytes(sound); (to / f"{file.stem}.json").write_text(json.dumps({"words": words, **times}) + "\n")
    with ThreadPoolExecutor(3) as pool: list(pool.map(one, todo))
    print(f"{len(todo)} recordings added, for {len({to for *_, to in todo})} videos. Commit and push them.")
def restore(repository, names):
    files = sorted(f for name in names for f in (repository / name.strip("/")).rglob("*.json"))
    if not files: sys.exit(f"nothing for {', '.join(names)} in {repository}: is that folder in the clone?")
    with ThreadPoolExecutor(3) as pool: done = sum(pool.map(lambda f: put_back(f.stem, f.with_suffix(".ogg").read_bytes(), json.loads(f.read_text())), files))
    print(f"{done} recordings put back, {len(files) - done} already there")
def unpack(path):
    with tarfile.open(path) as t:
        names = [n[:-5] for n in t.getnames() if n.endswith(".json")]
        done = sum(put_back(Path(n).name, t.extractfile(n + ".ogg").read(), json.load(t.extractfile(n + ".json"))) for n in names)
    print(f"{path}: {done} recordings put back")
if __name__ == "__main__":
    task, rest = (sys.argv[1], sys.argv[2:]) if len(sys.argv) > 1 else ("", [])
    if task == "save" and rest: save(Path(rest[0]).resolve(), rest[1:])
    elif task == "restore" and len(rest) > 1: restore(Path(rest[0]).resolve(), rest[1:])
    elif task == "unpack" and rest: [unpack(a) for a in rest]
    else: sys.exit(__doc__)
