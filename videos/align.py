"""Finds when each character of a passage is said, from its audio.

ElevenLabs sends those times with the voice, and Mistral does not. A small
speech model gives the chance of each letter in every 20 milliseconds, and the
best path through them, in the order of the words, gives each letter its place.
The model, wav2vec2-base-960h, is about 95 MB and is downloaded the first time.
"""

import json
import os
import subprocess
import threading
from pathlib import Path

import numpy as np

MODEL = "Xenova/wav2vec2-base-960h"
KEPT = Path.home() / ".cache/cpabear-videos"
HEARD = 16000  # samples a second, for the model
STEP = 320  # samples in each of the model's steps
PART, EDGE = 20, 2  # seconds the model hears at once, and more on each side so it does not start cold
EARLY, LATE = 0.04, 0.04  # the model marks the middle of a letter, so a word starts a little before and ends a little after
QUIET = 0.004  # the level under which there is no voice
PAUSE = 12  # hundredths of a second
FAINT = -8  # a word that was said scores above this, and one that was cut off below it
_model, _lock = [], threading.Lock()


def model():
    """The speech model and its letters, loaded once."""
    with _lock:
        if not _model:
            import onnxruntime
            from huggingface_hub import hf_hub_download

            get = lambda name: hf_hub_download(MODEL, name, cache_dir=KEPT / "models")
            options = onnxruntime.SessionOptions()
            options.enable_cpu_mem_arena = False  # it would keep the memory of the longest passage
            options.intra_op_num_threads = int(os.environ.get("ALIGN_THREADS", 2))
            _model.extend([onnxruntime.InferenceSession(get("onnx/model_quantized.onnx"), options), json.loads(Path(get("vocab.json")).read_text())])
    return _model


def chances(audio: np.ndarray) -> np.ndarray:
    """The log of each letter's chance at every step."""
    session, _ = model()
    steps, found = len(audio) // STEP, []
    for begin in range(0, steps, PART * HEARD // STEP):
        end = min(begin + PART * HEARD // STEP, steps)
        before = min(begin, EDGE * HEARD // STEP)
        clip = audio[(begin - before) * STEP : (end + EDGE * HEARD // STEP) * STEP + 80]
        clip = (clip - clip.mean()) / (clip.std() + 1e-7)
        with _lock:  # one at a time: a few at once can fill the memory
            out = session.run(None, {session.get_inputs()[0].name: clip[None].astype(np.float32)})[0][0]
        out = out - np.logaddexp.reduce(out, axis=1, keepdims=True)
        part = out[before : before + end - begin]
        found.append(np.pad(part, ((0, end - begin - len(part)), (0, 0)), mode="edge"))
    return np.concatenate(found)


def path(odds: np.ndarray, letters: list[int], blank: int = 0):
    """The first and last step of each letter on the best path through them all."""
    states = np.full(2 * len(letters) + 1, blank)
    states[1::2] = letters
    same = np.zeros(len(states), bool)  # a doubled letter needs a gap between the two
    same[3::2] = states[3::2] == states[1:-2:2]
    skip = np.zeros(len(states), bool)
    skip[3::2] = ~same[3::2]
    score = np.full(len(states), -np.inf)
    score[:2] = odds[0, states[:2]]
    came = np.zeros((len(odds), len(states)), np.int8)
    for t in range(1, len(odds)):
        one = np.concatenate([[-np.inf], score[:-1]])
        two = np.where(skip, np.concatenate([[-np.inf, -np.inf], score[:-2]]), -np.inf)
        ways = np.stack([score, one, two])
        came[t] = ways.argmax(0)
        score = ways.max(0) + odds[t, states]
    at = len(states) - 1 if score[-1] >= score[-2] else len(states) - 2
    first, last, worth = np.zeros(len(letters), int), np.full(len(letters), -1), np.zeros(len(letters))
    for t in range(len(odds) - 1, -1, -1):
        if at % 2:
            i = at // 2
            if last[i] < 0:
                last[i], worth[i] = t, odds[t, states[at]]
            first[i], worth[i] = t, max(worth[i], odds[t, states[at]])
        at -= int(came[t, at])
    return first, last, worth


def pauses(loud: np.ndarray) -> list[tuple[int, int]]:
    """Where each stretch of quiet starts and ends, if it is longer than a t or a k takes."""
    edges = np.flatnonzero(np.diff(np.concatenate([[1], loud, [1]]).astype(int)))
    return [(int(a), int(b)) for a, b in zip(edges[::2], edges[1::2]) if b - a >= PAUSE]


def times(audio: np.ndarray, rate: int, text: str):
    """When each character of the text starts and ends, in seconds, and the words
    the model could hardly hear, which may not have been said."""
    pipe = ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "-", "-ar", str(HEARD), "-f", "f32le", "-"]
    heard = np.frombuffer(subprocess.run(pipe, input=np.asarray(audio, np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32)
    names = model()[1]
    said, where = [], []  # the model's letters, and the character each one is
    for i, c in enumerate(text.upper()):
        if c.isascii() and c.isalpha() or c == "'":
            said.append(names[c]), where.append(i)
        elif said and said[-1] != names["|"]:
            said.append(names["|"]), where.append(-1)
    while said and said[-1] == names["|"]:
        said.pop(), where.pop()
    first, last, worth = path(chances(heard), said)
    starts, ends = np.full(len(text), np.nan), np.full(len(text), np.nan)
    for i, a, b in zip(where, first, last):
        if i >= 0:
            starts[i], ends[i] = a * STEP / HEARD, (b + 1) * STEP / HEARD
    # The model may put a word's first letter in the pause before it, or its last in the one after.
    blocks = heard[: len(heard) // 160 * 160].reshape(-1, 160)
    loud = np.sqrt((blocks**2).mean(1)) > QUIET  # for each hundredth of a second
    # A word opens a little before its first letter is clear, and closes a little after its last.
    doubtful, letters = [], [k for k in range(len(where))]
    word: list[int] = []
    for k in letters + [None]:
        if k is not None and where[k] >= 0:
            word.append(k)
            continue
        if word:
            a, b = where[word[0]], where[word[-1]]
            after = starts[where[word[1]]] if len(word) > 1 else ends[a]
            before = ends[where[word[-2]]] if len(word) > 1 else starts[a]
            quiet = pauses(loud[int(starts[a] * 100) : int(after * 100)])
            if quiet:
                starts[a] += quiet[-1][1] / 100
            quiet = pauses(loud[int(before * 100) : int(ends[b] * 100)])
            if quiet:
                ends[b] = before + quiet[0][0] / 100
            starts[a], ends[b] = max(starts[a] - EARLY, 0), ends[b] + LATE
            if np.mean(worth[word]) < FAINT:
                doubtful.append((text[a : b + 1], round(float(starts[a]), 2)))
        word = []
    # A comma or a space has no sound of its own: it goes with the letter before it.
    known = np.flatnonzero(~np.isnan(starts))
    for i in range(len(text)):
        if np.isnan(starts[i]):
            before = known[known < i]
            starts[i] = ends[i] = ends[before[-1]] if len(before) else starts[known[0]]
    for i in range(1, len(text)):  # never backwards
        starts[i], ends[i] = max(starts[i], starts[i - 1]), max(ends[i], ends[i - 1])
    return starts, ends, doubtful
