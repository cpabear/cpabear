"""Transcribes the narration of voiced videos, and lists where it differs from
the script and how far each cue is from its word.

    python videos/tools/listen.py 11-8-draft-description-marked-up ...

It needs faster-whisper (pip install faster-whisper), whose small English model
is downloaded the first time. It mishears some names itself, so play the places
it lists before you change anything.
"""

import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

V = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(V))
import narrate as n  # noqa: E402

m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=2)
same = {"gap": "gaap", "ink": "inc", "co": "company", "fasby": "fazbee", "fasb": "fazbee", "gasb": "gazbee", "gatsby": "gazbee", "okay": "ok", "odd": "awed", "off": "off", "dollars": "dollar"}
def norm(t):
    t = re.sub(r"\b(\d+)(?:st|nd|rd|th)\b", lambda k: n.num2words(int(k[1]), to="ordinal"), t)  # as a date is said
    t = re.sub(r"cpa ?be?a?re?[. ]*(dot)? ?com", "cpa bear dot com", t, flags=re.I)
    t = t.replace("\u2019", "'").replace("'ve", " have")
    t = re.sub(r"\{[^|}]*\|([^}]*)\}", r"\1", t)  # what is said, not what is written
    t = re.sub(r"\b([A-Z]{2,})(\d)", r"\1 \2", t)  # SOC2, as it hears SOC 2
    t = n.say(re.sub(r"[{}|\[\]]", " ", t)).lower().replace("-", " ").replace("'", "")
    return [same.get(w, w) for w in re.findall(r"[a-z0-9]+", t)]
for f in sys.argv[1:]:
    scenes = n.read_script(next(V.glob(f"*/{f}/script.md"))); timing = json.loads((V / "build" / f / "timing.json").read_text())["scenes"]
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(V / "build" / f / "narration.wav"), "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, np.float32)
    def hear(clip, start=0.0, beam=1):
        said = []
        for s in m.transcribe(clip, word_timestamps=True, beam_size=beam, condition_on_previous_text=False)[0]:
            for w in s.words:
                if said and (not w.word.startswith(" ") or re.match(r" (million|billion)", w.word) and re.search(r"\$[\d.]+$", said[-1][0])): said[-1] = (said[-1][0] + w.word, said[-1][1])  # $45 and ,000
                else: said.append((w.word.strip(), start + w.start))
        return [(x, t) for w, t in said for x in norm(w)]
    heard = hear(audio)
    want, marks = [], []
    for sc in scenes:
        for kind, v in sc["parts"]:
            if kind == "text": want += norm(v)
            elif kind == "cue": marks.append((len(want), sc["id"], v))
    match = difflib.SequenceMatcher(None, want, [h[0] for h in heard], autojunk=False); at = {}
    bad = []
    for tag, a, b, c, d in match.get_opcodes():
        if tag == "equal": at.update({a + i: heard[c + i][1] for i in range(b - a)})
        else:
            x, y = "".join(want[a:b]), "".join(h[0] for h in heard[c:d])
            t = heard[min(c, len(heard) - 1)][1]; from_ = max(0, t - 4)
            again = "".join(h[0] for h in hear(audio[int(from_ * 16000):int((t + 6) * 16000)], from_, 5)) if x != y else ""
            near = "".join(want[max(a - 2, 0):b + 2])
            if x != y and near not in again: bad.append(f"  {heard[min(c, len(heard) - 1)][1]:6.1f}s  script: {' '.join(want[max(a-2,0):b+1])!r}  heard: {' '.join(h[0] for h in heard[max(c-2,0):d+1])!r}")
    off = [(timing[s][v] - at[i], s, v) for i, s, v in marks if i in at and v in timing[s]]
    gaps = [abs(o[0]) for o in off]
    print(f"{f}: {match.ratio():.1%} the same, {len(bad)} places differ; cues are within {np.median(gaps):.2f}s of the words, at most {max(gaps):.2f}s ({max(off, key=lambda o: abs(o[0]))[1:]})", *bad, sep="\n", flush=True)
