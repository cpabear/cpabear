# Videos

The video series that teaches the textbook, section by section, starting with FAR. Each video has a folder, named by its number in the series and its topic, with everything needed to make it again:

| File | What it is |
|---|---|
| `script.md` | The narration, and what is on screen at each moment |
| `index.html` | The scenes, as a [HyperFrames](https://hyperframes.heygen.com/) composition |
| `video.css` | How they look, in the colors and typefaces of [DESIGN.md](../DESIGN.md) |
| `video.js` | How they move, timed to the narration |
| `captions.srt`, `captions.vtt` | Captions, to upload beside the video |
| `assets/` | Fonts (and their license) and pictures, and the narration once it is made |

The narration and the finished video are too large to commit, so git ignores them.

## Making a video

Once, on a new machine (Python 3.10 or later, Node.js 22, and FFmpeg):

```bash
python -m venv .venv && .venv/bin/pip install -r videos/requirements.txt
```

```bash
mkdir -p ~/.cache/cpabear-videos && cd ~/.cache/cpabear-videos && curl -L -o kokoro-timed.onnx https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped/resolve/main/onnx/model.onnx && curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

Then, after each change to the script:

```bash
.venv/bin/python videos/narrate.py videos/far/10-1-five-steps-of-revenue
```

This voices the script on your own machine, with the open Kokoro voice, and writes the timing into `index.html` and the captions. It keeps each sentence it has voiced, so a second run takes seconds. `VOICE=am_michael` and `SPEED=0.95` before the command change the voice and its pace.

Check it, watch it in the browser, and render it:

```bash
npx hyperframes@0.10.70 check videos/far/10-1-five-steps-of-revenue
```

```bash
npx hyperframes@0.10.70 preview videos/far/10-1-five-steps-of-revenue
```

```bash
npx hyperframes@0.10.70 render videos/far/10-1-five-steps-of-revenue -o videos/far/10-1-five-steps-of-revenue/five-steps.mp4
```

HyperFrames sends usage statistics unless `HYPERFRAMES_NO_TELEMETRY=1` is set.

## The script

A scene is a `##` heading that ends with the scene's ID in parentheses, a list of what is on screen, and the narration. In the narration, a word in square brackets is a cue. It is not spoken: it marks the moment when the item of that name in the list appears. `[pause 8]` is eight seconds of silence, and the countdown starts from it.

Write numbers as figures (`$1,800`, `90%`, `October 1`). `narrate.py` turns them into words for the voice and leaves them as figures in the captions. `SPOKEN` in that file holds the names that the voice would otherwise get wrong.

`narrate.py` fails when an item in the list has no cue in the narration, or when a scene has no `<section>` in `index.html`. In `video.js`, `at("step4", "share", 1.2)` is 1.2 seconds after the cue `share` in the scene `step4`, so changing the words moves the pictures with them. After a change to a sentence, check the offsets in its scene.

## A person's voice

To use a recording in place of the Kokoro voice, read `script.md` aloud, one scene at a time, and save it as `assets/narration.wav`. The cue times in `index.html` (`window.CUES`, in seconds), each scene's `data-start` and `data-duration`, and the captions then have to be set from the recording. `narrate.py` does not do that yet.

## What makes a good one

- One idea a video, and one contract, company, or case that carries it from start to finish.
- Open with the question the viewer can't answer yet, and answer it by the end.
- Show a thing as it is said, not before, and keep the words on screen few. Never read a slide aloud.
- Give each idea one color and keep it: here the phone is blue, the service is yellow, and the contract asset is orange.
- Stop for one of the book's own questions, word for word, then say what each wrong answer missed.
- Set text at 28px or more, so it reads on a phone, and keep the bottom 100px for captions.
- The rules must match the chapter. When a chapter changes, check its video.
