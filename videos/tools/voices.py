#!/usr/bin/env python3
"""voices.py pack <folder>, or voices.py unpack <tar> ...: a small copy of the recordings, to keep or to move to another machine.

narrate.py keeps every scene it has voiced in ~/.cache/cpabear-videos/voiced, about 7 MB each, and pays again for any that is
missing. `pack` writes them as Opus, about a thirtieth of the size, with their times, into tar files of up to 150 MB, and skips
what the folder's tars already hold. `unpack` puts them back, so narrate.py finds them."""
import io, json, os, subprocess, sys, tarfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
KEPT = Path(os.environ.get("VOICE_CACHE", Path.home() / ".cache/cpabear-videos/voiced")); RATE = 48_000; PART = 150_000_000
def ffmpeg(*options, data): return subprocess.run(["ffmpeg", "-v", "error", *options], input=data, capture_output=True, check=True).stdout
def small(file):
    with np.load(file) as z: audio, times = z["audio"], {"samples": len(z["audio"]), "starts": z["starts"].tolist(), "ends": z["ends"].tolist()}
    return file.stem, ffmpeg("-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-c:a", "libopus", "-b:a", "64k", "-f", "ogg", "-", data=audio.tobytes()), json.dumps(times).encode()
def put(tar, name, data): info = tarfile.TarInfo(name); info.size = len(data); tar.addfile(info, io.BytesIO(data))
def pack(folder):
    folder.mkdir(parents=True, exist_ok=True); parts = sorted(folder.glob("voices-*.tar")); have = set()
    for p in parts:
        with tarfile.open(p) as t: have |= {n[:-5] for n in t.getnames() if n.endswith(".json")}
    todo = [f for f in sorted(KEPT.glob("*.npz")) if f.stem not in have and "." not in f.stem]; tar, n = None, len(parts); done = 0
    with ThreadPoolExecutor(3) as pool:
        for i in range(0, len(todo), 30):
            for name, sound, times in pool.map(small, todo[i:i + 30]):
                if tar is None or tar.offset > PART:
                    if tar: tar.close()
                    n += 1; tar = tarfile.open(folder / f"voices-{n:02}.tar", "w")
                put(tar, name + ".ogg", sound); put(tar, name + ".json", times); done += 1
    if tar: tar.close()
    print(f"{done} recordings packed, {len(have)} already there")
def unpack(path):
    KEPT.mkdir(parents=True, exist_ok=True); done = 0
    with tarfile.open(path) as t:
        for name in (n[:-5] for n in t.getnames() if n.endswith(".json")):
            to = KEPT / f"{Path(name).name}.npz"
            if to.exists(): continue
            times = json.load(t.extractfile(name + ".json")); audio = np.frombuffer(ffmpeg("-i", "-", "-ar", str(RATE), "-ac", "1", "-f", "f32le", "-", data=t.extractfile(name + ".ogg").read()), np.float32)
            audio = np.pad(audio, (0, max(0, times["samples"] - len(audio))))[: times["samples"]]
            np.savez(to, audio=audio, starts=times["starts"], ends=times["ends"]); done += 1
    print(f"{path}: {done} recordings put back")
if len(sys.argv) < 3 or sys.argv[1] not in ("pack", "unpack"): sys.exit(__doc__)
pack(Path(sys.argv[2])) if sys.argv[1] == "pack" else [unpack(a) for a in sys.argv[2:]]
