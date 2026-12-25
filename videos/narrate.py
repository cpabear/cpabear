"""Voices a video's script and times it.

    python videos/narrate.py videos/far/2-7-the-indirect-method

Reads script.md in the video's folder, voices it, writes captions.srt beside it,
and runs build.mjs, which lays out the screens to the narration's times. The
narration and the composition go to videos/build/, which git ignores.

A folder with its own index.html (10-1-five-steps-of-revenue, the first video)
keeps its narration in assets/ and gets its times written into index.html.

See videos/README.md for the script's format and for the setup.
"""

import fcntl
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro
from num2words import num2words

RATE = 24000
FRAME = 1 / 30
MODELS = Path(os.environ.get("KOKORO_DIR", Path.home() / ".cache/cpabear-videos"))
VOICE = os.environ.get("VOICE", "af_heart")
SPEED = float(os.environ.get("SPEED", "1.0"))

LEAD_IN = 0.6  # silence before the first word
SENTENCE_GAP = 0.32  # between sentences
SCENE_GAP = 1.1  # between scenes
TAIL = 3.0  # after the last word
LOUDNESS = -16  # LUFS
CAPTION_LENGTH = 74  # characters in one caption, over two lines

# What the voice should say for names and short forms it would get wrong.
SPOKEN = {
    "cpabear.com": "CPA bear dot com", "Co.'s": "Company's", "Co.": "Company", "Inc.'s": "Ink's", "Inc.": "Ink", "U.S.": "U S", "vs.": "versus",
    "GAAP": "gap", "FASB": "fazbee", "GASB": "gazbee", "GAGAS": "gay gas", "FAR": "far", "CECL": "seesul", "FIFO": "fye-foe", "LIFO": "lye-foe",
    "APIC": "eigh pick", "PP&E": "P P and E", "MD&A": "M D and eigh", "R&D": "R and D", "10-K": "ten K", "10-Q": "ten Q", "8-K": "eight K",
}
# Short forms that are read a letter at a time. "eigh" is what the voice needs for A.
LETTERS = "AFS|AICPA|ALS|AOCI|ARO|ASC|ASU|CIP|EPS|IPO|NAV|OCI|PCAOB|ROA|ROE|ROI|ROU"
MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December"
# After a dollar amount and one of these, "a $500 gain" is "a five hundred dollar gain".
THINGS = (
    "adjustment|advance|allowance|asset|balance|bill|bond|bonus|building|carrying|charge|check|computer|contract|cost|coupon|credit|debit|decrease|"
    "deduction|deposit|difference|discount|dividend|donation|error|expense|fee|gain|gap|gift|grant|impairment|increase|invoice|jump|lease|liability|"
    "limit|loan|loss|machine|note|order|par|payable|payment|penalty|phone|pledge|plug|premium|price|profit|purchase|receivable|refund|sale|salvage|"
    "share|tag|threshold|total|truck|write-down|write-off"
)


def words(number: str) -> str:
    """1,800 as "eighteen hundred"; other numbers in the usual way."""
    plain = number.replace(",", "")
    if "." in plain:
        return num2words(plain)
    value = int(plain)
    if "," in number and 1100 <= value < 10000 and value % 100 == 0 and value % 1000:
        return f"{num2words(value // 100)} hundred"
    return num2words(value).replace(" and ", " ").replace(",", "")


def year(m) -> str:
    high, low = int(m[1]), int(m[2])
    if high == 20 and low < 10:
        return num2words(high * 100 + low).replace(" and ", " ")
    return f"{num2words(high)} {num2words(low) if low > 9 else 'oh ' + num2words(low) if low else 'hundred'}"


def codification(m) -> str:
    """ASC 606 as "six oh six", 842 as "eight forty-two"."""
    first, rest = int(m[2][0]), int(m[2][1:])
    said = f"{num2words(first)} {num2words(rest) if rest > 9 else 'oh ' + num2words(rest) if rest else 'hundred'}"
    return f"{m[1]} {said}" + (f" {num2words(int(m[3]))}" if m[3] else "")


def dollars(m) -> str:
    whole, cents, scale = m[1], m[2], m[3]
    if scale:
        return f"{words(whole + ('.' + cents if cents else ''))} {scale} dollars"
    if cents:
        value, small = int(whole.replace(",", "")), int(cents.ljust(2, "0"))
        tail = f"{num2words(small)} cent{'' if small == 1 else 's'}"
        return tail if not value else f"{words(whole)} dollar{'' if value == 1 else 's'} and {tail}"
    return f"{words(whole)} dollar{'' if whole == '1' else 's'}"


def written(text: str) -> str:
    """The narration as the captions show it: {written|spoken} keeps the first."""
    return re.sub(r"\{([^|}]*)\|[^}]*\}", r"\1", text)


def say(text: str) -> str:
    """The narration as the voice should read it."""
    text = re.sub(r"\{[^|}]*\|([^}]*)\}", r"\1", text)
    text = re.sub(r"\b(ASC|ASU) (\d{3})(?:-(\d+))?", codification, text)
    for short in sorted(SPOKEN, key=len, reverse=True):
        text = re.sub(rf"(?<![\w.]){re.escape(short)}(?!\w)", SPOKEN[short], text)
    text = re.sub(rf"\b({LETTERS})(?=s?\b)", lambda m: " ".join("eigh" if c == "A" else c for c in m[1]), text)
    number = r"(\d[\d,]*\d|\d)"
    text = re.sub(rf"\${number}(?:\.(\d+))?(?: (million|billion|trillion))?(?=[ -](?:{THINGS})\b)", lambda m: re.sub(r"dollars$", "dollar", dollars(m)), text)
    text = re.sub(rf"\${number}(?:\.(\d+))?(?: (million|billion|trillion))?", dollars, text)
    text = re.sub(r"(\d[\d,]*(?:\.\d+)?)%", lambda m: f"{words(m[1])} percent", text)
    text = re.sub(rf"\b({MONTHS}) (\d{{1,2}})\b(?!,\d)", lambda m: f"{m[1]} {num2words(int(m[2]), to='ordinal')}", text)
    text = re.sub(r"(?<![\d,.])(19|20)(\d\d)(?![\d,]|\.\d)", year, text)
    text = re.sub(r"(\d[\d,]*\d(?:\.\d+)?|\d(?:\.\d+)?)", lambda m: words(m[1]), text)
    return text.replace('"', "")


def read_script(path: Path) -> list[dict]:
    """Each scene's ID and its narration, split at cues and sentence ends."""
    scenes = []
    for block in re.split(r"^## ", path.read_text(), flags=re.M)[1:]:
        heading, body = block.split("\n", 1)
        found = re.search(r"\((\w+)\)\s*$", heading)
        if not found:
            raise SystemExit(f'the heading "{heading}" needs an ID in parentheses at its end')
        scene_id = found.group(1)
        if "Narration:" in body:
            listed = re.findall(r"^- ([\w, ]+?):", body.split("Narration:", 1)[0], flags=re.M)
            text = " ".join(body.split("Narration:", 1)[1].split())
        else:
            listed = []  # build.mjs checks the cues of a ```screen block
            text = " ".join(re.sub(r"```screen\n.*?```", "", body, flags=re.S).split())
        parts = []  # ("cue", id), ("pause", seconds), or ("text", words)
        for token in re.split(r"(\[[^\]]+\])", text):
            token = token.strip()
            if not token:
                continue
            if token.startswith("["):
                name = token[1:-1].split()
                parts.append(("pause", float(name[1])) if name[0] == "pause" else ("cue", name[0]))
            else:
                parts.append(("text", token))
        cues = {value for kind, value in parts if kind == "cue"}
        for item in listed:
            for name in re.split(r", | to ", item):
                if name.strip() not in cues:
                    raise SystemExit(f"{scene_id}: '{name}' is on screen but has no cue in the narration")
        scenes.append({"id": scene_id, "parts": parts})
    return scenes


def sentences(parts):
    """Groups a scene's parts into sentences, so the voice keeps its melody
    across a cue that falls inside one."""
    group = []
    for kind, value in parts:
        if kind == "pause":
            if group:
                yield "speech", group
                group = []
            yield "pause", value
        elif kind == "cue":
            group.append((kind, value))
        else:
            for piece in re.split(r'(?:(?<=[.?!])|(?<=[.?!]"))(?<!Co\.)(?<!Inc\.)(?<!U\.S\.)(?<!vs\.)\s+', value):
                group.append(("text", piece))
                if re.search(r'[.?!]"?$', piece) and not re.search(r"(Co|Inc|U\.S|vs)\.$", piece):
                    yield "speech", group
                    group = []
    if group:
        yield "speech", group


class Voice:
    def __init__(self):
        self.kokoro = Kokoro(str(MODELS / "kokoro-timed.onnx"), str(MODELS / "voices-v1.0.bin"))
        # The model reports how long each sound lasts, under a name that
        # kokoro-onnx does not look for.
        self.kokoro.has_timings = True

    def speak(self, texts: list[str]):
        """One sentence, in pieces. Returns the audio, trimmed of silence, and
        when each piece starts."""
        spoken = [say(text) for text in texts]
        key = hashlib.sha256(json.dumps([VOICE, SPEED, spoken]).encode()).hexdigest()[:24]
        kept = MODELS / "sentences" / f"{key}.npz"  # so only changed sentences are voiced again
        if kept.exists():
            saved = np.load(kept)
            return saved["clip"], saved["starts"].tolist()
        phonemes = [self.kokoro.tokenizer.phonemize(text, "en-us").strip() for text in spoken]
        joined = " ".join(phonemes)
        style = self.kokoro.get_voice_style(VOICE)
        tokens = self.kokoro.tokenizer.tokenize(joined)
        known = self.kokoro.tokenizer.known(joined)
        audio, frames = self.kokoro._infer(tokens, self.kokoro._style_for(style, len(tokens)), SPEED)
        audio = np.asarray(audio).ravel()
        edges = np.concatenate([[0], np.cumsum(frames)]) / np.sum(frames) * len(audio) / RATE
        assert len(edges) == len(known) + 3, (len(edges), len(known), joined)  # a pad on each side
        loud = np.flatnonzero(np.abs(audio) > 0.01)
        first, last = max(loud[0] / RATE - 0.03, 0), min(loud[-1] / RATE + 0.06, len(audio) / RATE)
        starts, position = [], 0
        for piece in phonemes:
            index = len(self.kokoro.tokenizer.known(joined[:position]))
            starts.append(max(edges[index + 1] - first, 0))
            position += len(piece) + 1
        clip = audio[int(first * RATE) : int(last * RATE)].copy()
        ramp = int(0.008 * RATE)
        clip[:ramp] *= np.linspace(0, 1, ramp)
        clip[-ramp:] *= np.linspace(1, 0, ramp)
        kept.parent.mkdir(parents=True, exist_ok=True)
        np.savez(kept, clip=clip.astype(np.float32), starts=np.array(starts))
        return clip, starts


def captions_for(texts, starts, start, end):
    """Splits a sentence into captions, at a comma where there is one."""
    texts = [written(text) for text in texts]
    text = " ".join(texts)
    marks = [(0, start)]  # character position and time
    position = 0
    for piece, at in zip(texts, starts):
        marks.append((position, start + at))
        position += len(piece) + 1
    marks.append((len(text), end))
    time_at = lambda c: float(np.interp(c, [m[0] for m in marks[1:]], [m[1] for m in marks[1:]]))
    pieces, rest, offset = [], text, 0
    while len(rest) > CAPTION_LENGTH:
        window = rest[:CAPTION_LENGTH]
        commas = [m.end() for m in re.finditer(r"[,:;] ", window) if 22 < m.end() < len(rest) - 14]
        cut = commas[-1] if commas else window.rfind(" ") + 1
        if len(rest) - cut < 16:  # no stray last word
            cut = rest[: len(rest) // 2 + 8].rfind(" ") + 1
        pieces.append((offset, rest[:cut].strip()))
        rest, offset = rest[cut:], offset + cut
    pieces.append((offset, rest.strip()))
    times = [time_at(o) for o, _ in pieces] + [end]
    return [(times[i], times[i + 1], line) for i, (_, line) in enumerate(pieces)]


def two_lines(text: str) -> str:
    if len(text) <= 42:
        return text
    middle = min((abs(m.start() - len(text) / 2), m.start()) for m in re.finditer(" ", text))[1]
    return text[:middle] + "\n" + text[middle + 1 :]


def stamp(seconds: float, comma: bool) -> str:
    ms = round(seconds * 1000)
    text = f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02}.{ms % 1000:03}"
    return text.replace(".", ",") if comma else text


def save(audio, path: Path):
    """Writes the voice at an even loudness, with its few sharp peaks held down."""
    raw = path.with_name("raw.wav")
    sf.write(raw, audio, RATE)
    run = lambda *args: subprocess.run(["ffmpeg", "-y", "-hide_banner", "-i", str(raw), *args], capture_output=True, text=True, check=True).stderr
    measured = float(re.findall(r"I:\s+(-[\d.]+) LUFS", run("-af", "ebur128", "-f", "null", "-"))[-1])
    run("-af", f"volume={LOUDNESS - measured:.2f}dB,alimiter=limit=0.84:level=false", "-ar", "48000", str(path))
    raw.unlink()


def main(folder: Path):
    folder = folder.resolve()
    scenes = read_script(folder / "script.md")
    own_page = (folder / "index.html").exists()
    out = folder / "assets" if own_page else Path(__file__).parent / "build" / folder.name
    out.mkdir(parents=True, exist_ok=True)
    MODELS.mkdir(parents=True, exist_ok=True)
    turn = open(MODELS / "voice.lock", "w")  # the voice uses every core, so take turns
    fcntl.flock(turn, fcntl.LOCK_EX)
    voice = Voice()
    track, now, captions, cues, spans = [], 0.0, [], {}, []

    def silence(seconds):
        nonlocal now
        track.append(np.zeros(round(seconds * RATE), dtype=np.float32))
        now += len(track[-1]) / RATE

    silence(LEAD_IN)
    for scene in scenes:
        begin, cues[scene["id"]] = now, {}
        for kind, group in sentences(scene["parts"]):
            if kind == "pause":
                cues[scene["id"]]["pause"] = round(now, 3)
                cues[scene["id"]]["pauseLength"] = group
                silence(group)
                continue
            texts, waiting = [], []
            for part, value in group:
                if part == "cue":
                    waiting.append((value, len(texts)))
                else:
                    texts.append(value)
            clip, starts = voice.speak(texts)
            for name, index in waiting:
                cues[scene["id"]][name] = round(now + starts[index], 3)
            track.append(clip.astype(np.float32))
            end = now + len(clip) / RATE
            captions += captions_for(texts, starts, now, end)
            now = end
            silence(SENTENCE_GAP)
        spans.append([scene["id"], begin, now])
        silence(SCENE_GAP - SENTENCE_GAP)
    silence(TAIL - SCENE_GAP)

    fcntl.flock(turn, fcntl.LOCK_UN)
    audio = np.concatenate(track)
    save(audio, out / "narration.wav")

    # Scenes change in the middle of the gap between them, on a whole frame.
    total = round(np.ceil(len(audio) / RATE / FRAME) * FRAME, 3)
    edges = [0.0]
    for (_, _, end), (_, begin, _) in zip(spans, spans[1:]):
        edges.append(round(round((begin - 0.45) / FRAME) * FRAME, 3))
    edges.append(total)
    timing = {name: (edges[i], round(edges[i + 1] - edges[i], 3)) for i, (name, _, _) in enumerate(spans)}

    payload = {n: {"start": timing[n][0], "end": round(sum(timing[n]), 3), **cues[n]} for n in timing}
    if not own_page:
        (out / "timing.json").write_text(json.dumps({"total": total, "scenes": payload}, indent=1))
    else:
        page = folder / "index.html"
        html = page.read_text()
        for name, (start, length) in timing.items():
            html, found = re.subn(
                rf'(<section id="{name}"[^>]*?data-start=")[^"]*(" data-duration=")[^"]*"',
                rf"\g<1>{start}\g<2>{length}\"".replace('\\"', '"'),
                html,
            )
            if found != 1:
                raise SystemExit(f'index.html has {found} <section id="{name}"> with data-start and data-duration')
        html = re.sub(r'(data-composition-id="main"[^>]*?data-duration=")[^"]*"', rf'\g<1>{total}"', html)
        html = re.sub(r'(<audio[^>]*?data-duration=")[^"]*"', rf'\g<1>{total}"', html)
        payload = json.dumps({n: {k: v for k, v in c.items() if k != "pauseLength"} for n, c in payload.items()}, indent=1)
        html = re.sub(r'(<script id="cues"[^>]*>).*?(</script>)', lambda m: f"{m[1]}\nwindow.CUES = {payload};\n{m[2]}", html, flags=re.S)
        page.write_text(html)

    # A caption stays up until the next one if that comes soon.
    for i, (start, end, text) in enumerate(captions):
        following = captions[i + 1][0] if i + 1 < len(captions) else end + 1
        captions[i] = (start, following if following - end < 0.5 else end + 0.4, text)
    srt = [f"{i}\n{stamp(a, True)} --> {stamp(b, True)}\n{two_lines(t)}\n" for i, (a, b, t) in enumerate(captions, 1)]
    vtt = ["WEBVTT\n"] + [f"{stamp(a, False)} --> {stamp(b, False)}\n{two_lines(t)}\n" for a, b, t in captions]
    (folder / "captions.srt").write_text("\n".join(srt))
    if own_page:
        (folder / "captions.vtt").write_text("\n".join(vtt))

    print(" ".join(f"{name} {start:.0f}s" for name, (start, _) in timing.items()))
    print(f"total {total / 60:.2f} min, {len(captions)} captions")
    if not own_page:
        raise SystemExit(subprocess.run(["node", str(Path(__file__).with_name("build.mjs")), str(folder), "--sheet"]).returncode)


if __name__ == "__main__":
    main(Path(sys.argv[1]))
