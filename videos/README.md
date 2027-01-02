# Videos

The video series that teaches the textbook, section by section: FAR first, then AUD and REG, then the disciplines. A section's `list.json` ([FAR's](far/list.json), [AUD's](aud/list.json), and [REG's](reg/list.json), say) lists its series in order: each video's number, title, folder, type, length, chapter, and what its pictures should show. Most have a practice question too. It is for a video of questions to come, and no lesson shows it.

| File | What it is |
|---|---|
| `far/<video>/script.md` (and `aud/`, `reg/`, `bar/`, `isc/`, `tcp/`) | The whole video: its narration, and what is on screen at each moment |
| `far/<video>/captions.srt` | Its captions, to upload beside it |
| `far/plan.md` (and the others) | The plan of each section's series: what every video covers, and what stays in the text |
| `WRITING.md` | The brief for writing a script, and for checking one |
| `PROGRESS.md` | Which videos still need the voice, what it takes, and how to do it |
| `tools/` | `check.py` builds a draft and lists what to fix in it, `listen.py` transcribes the narration and lists where it differs from the script, `sim.mjs` opens a simulation to take its picture, `voices.py` saves the recordings to `cpabear/narration` and brings them back, `chapters.py` joins a chapter's videos into one and publishes it, and `for_the_book.py` turns a slide into a figure for a chapter (see Drawings in [AGENTS.md](../AGENTS.md)) |
| `PRONUNCIATION.md` | How names and acronyms are said (AUD, REG, SOC 2), for any voice. Read it before voicing anything |
| `narrate.py` | Voices a script, times it, and writes the captions |
| `align.py` | Finds when each word is said, for a voice that comes without times (ISC's) |
| `build.mjs` | Lays the screens out to the narration's times, checks them, and writes a [HyperFrames](https://hyperframes.heygen.com/) composition. The drawings themselves, from a table to the pen's circle, are in [`packages/core/src/drawing`](../packages/core/src/drawing), and so is how they look, so that the book can show the same ones |
| `render.mjs` | Renders the composition to an MP4 |
| `kit/` | What every video shares: its look (`kit.css`, in the colors and typefaces of [DESIGN.md](../DESIGN.md), which takes the look of the drawings from `packages/core/src/drawing/drawing.css`), its motion (`kit.js`), fonts, and pictures |
| `music/` | Full tracks of music for the videos, one of which opens them (see its [README](music/README.md)) |
| `pictures/` | The 3D pictures that every video may use (see [Pictures](#pictures)). A video's own are in its folder |
| `logos/` | The logos of the real companies that the videos talk about, which belong to those companies (see its [README](logos/README.md)) |
| `build/` | The narration, the composition, and the MP4. They are too large to commit, so git ignores them |

## Making a video

Once, on a new machine (Python 3.10 or later, Node.js 22.18 or later with the repository's packages, Playwright, and FFmpeg):

```bash
python -m venv .venv && .venv/bin/pip install -r videos/requirements.txt
```

```bash
mkdir -p ~/.cache/cpabear-videos && curl -L -o ~/.cache/cpabear-videos/gsap.min.js https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js
```

The voice is [ElevenLabs](https://elevenlabs.io/)'s Eleven v4 Turbo, with the voice Lauren from its voice library (`VOICE` and `MODEL` in `narrate.py`). It needs an API key in the `ELEVENLABS_API_KEY` environment variable, on the Creator plan or higher. Never write the key in a file here. Drafts need no key.

ISC has another voice: [Voxtral](https://docs.mistral.ai/studio/audio/text-to-speech) Mini TTS 3.1 from Mistral, with its preset voice Rob (`ROB` and `ROB_MODEL`). It needs a key in `MISTRAL_API_KEY`. `narrate.py` picks the voice by the video's section, and everything below works the same for both. Mistral does not say when each word is said, so `align.py` finds the words in the audio, with a small speech model that it downloads the first time (about 95 MB). `narrate.py` lists any word that it could hardly hear: listen to those first, since the voice may have left one out. It also counts the characters sent, and stops before they cost $12 in all (`ASK_AT`).

Scripts with `voice: Brendon`, `Boyd`, `Reece`, `Gillian`, `Wren`, or `Tegan` use [MOSS AI](https://platform.moss.cn/en/docs/models/moss-tts-2.0-pro-preview)'s MOSS-TTS-2.0-Pro-Preview (`MOSS_VOICES` and `MOSS_MODEL`), with an API key in `MOSS_TTS_API_KEY` (or `MOSS_API_KEY`). Requests pass `text_normalization_mode: "basic"` so inline IPA overrides (`MOSS_IPA` and case-sensitive `MOSS_IPA_EXACT`) are preserved, `align.py` aligns the words against the plain ASCII spoken text from `moss_says()` (which applies `MOSS_SPOKEN` and plural initialism fixes), and `MOSS_ASK_AT` caps total characters sent at about $12.

While you write, build a draft. It guesses how long each sentence takes instead of voicing it, so it needs a few seconds and costs nothing:

```bash
.venv/bin/python videos/narrate.py videos/far/2-11-the-indirect-method --draft
```

Once the script and its screens are done, voice it. Leave out `--draft`:

```bash
.venv/bin/python videos/narrate.py videos/far/2-11-the-indirect-method
```

This voices each scene, then builds the video. A video takes about half a minute and 1,700 credits. Before it asks for anything, it checks that the account has enough credits for every scene it has to voice, at the model's listed rate (about twice what has been charged so far), and stops if not. It keeps the scenes it has voiced (in `~/.cache/cpabear-videos/voiced`), so a second run pays only for scenes whose words have changed: finish the words first. With `--draft` it asks for no voice at all: it guesses the times, and the video can be built and rendered silent, with its captions in `videos/build/<video>/captions.srt`, until there are credits to voice it. Then listen to it all once, since no check hears a word read wrong. After a change to the screens alone, build it again without the voice:

```bash
node videos/build.mjs videos/far/2-11-the-indirect-method --sheet
```

### Keep the recordings

Every recording is paid for, and a cloud session's machine does not last, so save them in [cpabear/narration](https://github.com/cpabear/narration), a public repository beside this one. They stay out of this repository because each build of the site downloads all of its history.

**Before you voice or build with sound on a new machine,** clone the sections you need and bring them back. In a cloud session, add the repository to the session first, so that you can push to it. Unpacked, a section can take over 10 GB, so take only what you need:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/cpabear/narration ../narration
```

```bash
git -C ../narration sparse-checkout set isc
```

```bash
.venv/bin/python videos/tools/voices.py restore ../narration isc
```

**After you voice, and before the session ends,** save what is new, then commit and push it there:

```bash
.venv/bin/python videos/tools/voices.py save ../narration isc
```

```bash
git -C ../narration add --all && git -C ../narration commit -m "ISC 1.1 to 1.5" && git -C ../narration push
```

Both commands take a section or one video (`isc/11-8-draft-description-marked-up`).

`--sheet` saves contact sheets, pictures of every screen once it is full, in `videos/build/<video>/`. Look at them after every change. With `--early` they also show each screen two seconds after it starts. Then render it:

```bash
node videos/render.mjs 2-11-the-indirect-method
```

`npx hyperframes@0.10.70 preview videos/build/<video>` plays a video in the browser, and its `render` command gives the same pictures, more slowly. HyperFrames sends usage statistics unless `HYPERFRAMES_NO_TELEMETRY=1` is set.

## Reviewing them

Admins of the site watch the videos at [cpabear.com/admin/videos](https://cpabear.com/admin/videos), leave notes at the moments that need work, and approve each one. `.github/workflows/video-review.yml` puts the videos there, one by one rather than by chapter, and `tools/review.py` does the work.

- **The slides.** Under each video is a grid of its screens, each as full as it gets, to look over all at once, and [cpabear.com/admin/videos/slides](https://cpabear.com/admin/videos/slides) has those of a whole section, larger. `tools/slides.mjs` makes them, as one picture and a list of times. A video that has its copy there but no slides gets them without being rendered again. After a change to how they look, run the workflow with `again` set to `slides`. Each has an ID to copy, such as `isc/3.1/envs/2`: the section, the video's number, the scene's ID in its script, and which of the scene's slides it is, left out for the first. The title card is `isc/3.1/title`, and the list of the video's parts is `isc/3.1/contents`.
- **Which videos.** Each one that has a recording in `cpabear/narration` for every word in it, even while the rest of its chapter waits.
- **When one is made again.** On a push to `main` that changes something it is made from, as for the releases below. A video whose own script, recordings, captions, or pictures changed goes back to be reviewed, and its notes stay. A change to the kit renders every video again and leaves what was said about them alone.
- **Fixing what the notes say.** Copy open notes, on the page, gives a section's notes as text, each under its video's folder and with its slide's ID. Fix the script, voice what changed, and push the recordings, then the captions. The new copy is on the page some minutes later, and then the notes can be marked done.
- **By hand.** Actions, Videos to review, Run workflow. `only` works as it does below, and `again` makes the slides, or the videos too, even if nothing has changed.
- **No keys.** The site takes a video only from that workflow, by a token that GitHub gives each run, and keeps it in a private bucket. So `review.py` cannot upload from your own machine.

## Publishing them

`.github/workflows/video-releases.yml` puts the videos on this repository's [releases page](https://github.com/cpabear/cpabear/releases) at 1920 by 1080: a release for each exam section (`videos-isc`), holding **one video for each chapter** of the book (`ISC-22-Evaluating-SOC-2-Controls.mp4`) with its captions beside it (`.srt`). `tools/chapters.py` does the work.

- **What a chapter's video is.** Its videos in the series' order, each without its end screen but the last, so nobody hears "see you there" in the middle. The captions are inside too, off until the viewer turns them on, and so are markers for each part. The release's notes list the parts with their times, as a YouTube description takes them.
- **When one is made.** On a push to `main` that changes something it is made from: a script, its captions, a picture, the kit, the drawings in `packages/core/src/drawing`, or `build.mjs` or `render.mjs`. The rest stay as they are. A change to the kit, the drawings, or either of those two files makes them all again.
- **Only what is voiced.** A chapter waits until every word in it has a recording in `cpabear/narration`. After you voice, push the recordings there first, then the captions here. Pushed the other way around, the chapter waits for the next run.
- **A new release is a draft,** which only people who can push here see. Look it over, then press Publish on its page, once. After that, a chapter that changes is replaced there without asking, and the old file stays up until the new one has arrived. A run's summary says which chapters still have pictures to come: those show a marked box in each one's place.
- **By hand.** Actions, Video releases (1080p), Run workflow. `only` takes sections, chapters, or videos (`isc`, `ISC-22`, `isc/12.1`), and `force` makes them even if nothing has changed. Run it after a change outside `videos/` and the drawings, since that alone does not start a run: it notices a new bear by itself, or the new wording of a question that a video shows, and needs `force` for new icons.
- **Here.** `python videos/tools/chapters.py make ISC-22` makes the same file in `videos/build/chapters`, and `list` lists the chapters.

## What makes a good one

- **One idea a video,** and one company or contract that carries it from start to finish, with round numbers.
- **Open with the topic:** what it is and what it is for, then, where one helps, a real company that shows it. (Videos in the format before December 2026 open with a question the viewer cannot answer yet.)
- **Say it the way a good teacher would,** out loud, to one person. Short sentences, contractions, plain words before the technical ones. Never read a slide aloud: the screen shows the numbers and the names, and the voice says why.
- **Show the numbers move.** Nearly every screen has a picture of the idea: a timeline, a bar that splits, a bridge, a T account, a schedule that fills in, a document with the clue marked. A list of sentences is the last choice.
- **Keep every screen plain.** One size of text under the heading, so what matters less is gray, not smaller. Only the labels on a drawing are a step down. No filled or outlined boxes around text. Leave room around everything: when a screen is full, cut words or split it in two.
- **Never leave the screen mostly blank while the voice talks.** What is coming can be read from the start, in one plain gray, and turns black as the voice reaches it, so nobody waits to see it. Semibold (600) is for titles, column headings, and totals alone. Labels, row names, and `<b>` are medium (500), since black already draws the eye. Highlights, marks, and answers the viewer should work out first stay hidden until then.
- **Something changes every 10 seconds or so,** at the word it belongs to.
- **Black, gray, and one green.** Green marks the one thing the screen is about: a part of a bar, a line, a highlighted word, the right answer. Everything else is neutral, told apart by its label and its place. Most screens need green once, and some not at all.
- **No practice question** in a lesson: see [WRITING.md](WRITING.md). In a video of questions, show each of the book's own word for word. Pick ones with a short stem, 60 words or fewer, since a lot of text is hard to read in a video. 75 is the most, and only when no shorter question tests the point. They may come from the chapter or from its practice set. Then work each one out, and say in a few words what each wrong answer missed.
- **The rules must match the chapter,** and so do its names for things. Work out every number yourself, and check it adds up. When a chapter changes, check its video.
- **Point out what the exam likes to do** with the topic: the trap, the fact that does not matter, the word that changes the answer.

[WRITING.md](WRITING.md) has the shape of a video in the present format. The shape of the ones before it, 7 to 10 minutes in all (about 130 words a minute, so 900 to 1,300 words):

1. `hook`: the question, then `[title]` and a sentence that says what is in the video
2. Four to seven teaching scenes, 30 to 75 seconds each
3. `recap`: the whole thing on one screen
4. `outro`

## The script

`script.md` opens with the video's details, then has a `##` heading for each scene, ending with the scene's ID in parentheses. A scene has a `screen` block and the narration.

````md
---
number: 8.4
title: Bonds 2: the effective interest method
subtitle: Interest expense, line by line
bear: chart
---

## The entry (entry)

```screen
# The entry for the first six months
journal June 30, Year 1
- @dr Dr Interest expense | 23,070
- @cr1 Cr Discount on bonds payable | 3,070
- @cr2 Cr Cash | 20,000
```

Here's the entry. [dr] Debit interest expense for the full $23,070. [cr1] Credit the discount for $3,070, [cr2] and credit cash for $20,000.
````

- **Details.** `number` is the video's number in `list.json`. It never shows in a video, so the series can grow without confusing anyone: it is for us, in folder names, slide IDs, and the review page. `bear` is the picture on the title card (`bear-<name>.webp` in `apps/web/static/img`; use one that fits the topic). `strip: Contract | Obligations | Price` names steps that stay along the top. ` // ` in `title` says where the title card breaks it. `voice: Rob`, `voice: Lauren`, or a MOSS voice (`Brendon`, `Boyd`, `Reece`, `Gillian`, `Wren`, `Tegan`) gives a video its voice. `years: as recorded` keeps the recordings made before December 28, 2026, when a year with a comma after it was read as a number ("In 2023," as "in two thousand twenty-three"): leave it out of a new script, and take it out of one whose every passage is recorded again. `question:` and `links:` (the line under cpabear.com at the end) replace what the list and the chapter give.
- **How a video opens.** The title card comes first, from the first frame, for four and a half seconds, with music. So that nobody takes it for a paused video, the bear makes a small jump, a pale circle grows and fades behind it, and the light passes over the title and the subtitle (`kit.js`). Then the hook. At its `[title]`, the title card comes back at the left, with a numbered list of the video's parts beside it, while the voice says what is in the video. `build.mjs` makes both screens. The parts are the scenes' headings, without the hook, the recap, and the end screen. In a video of questions, those are one part, and their answers are none. No heading is read aloud, so changing one needs no new recording.
- **The opening music.** `narrate.py` puts `kit/opening.mp3` under the title card, from its very start: the soft sound that rises before the first note belongs to it. It fades out over the first slide's first second, and the voice begins just after it is gone. The first slide comes on the first beat of a bar, 4.6 seconds in, so when you change the music, set `TITLE`, `LEAD_IN`, and `MUSIC` at the top of `narrate.py` to fit it. The file is the first ten seconds of `music/music-4.mp3`. It is for the videos alone.
- **Headings.** Since viewers read them in that list, a scene's heading names its part in up to about 40 characters, in plain words and sentence case, without giving away an answer they are to work out. The build fails on one that is too long.
- **How that list comes in.** Its wave draws itself downward, each part comes as the wave passes it, and then the wave goes on flowing slowly for as long as the list shows.
- **Time to read.** A board stays for a moment after its last sentence, before the next one takes its place, and longer when something new came with that sentence. `narrate.py` adds the silence (`READ`, `SEEN`, and `AHEAD`), so a script needs no `[pause]` for it.
- **The line at the bottom.** The section and the video's title stand at the bottom left from the first frame to the end screen, with the logo at the right. `build.mjs` adds them, so nothing on a board may reach that low.
- **The wave.** A board with 200 pixels or more to spare gets the website's short wave before its last part, which sets the takeaway apart from the figure, but not after words that lead into a figure or before a caption. A board with room that gets none, and has two sections side by side, has the wave upright between them in place of the thin line. A wave gets more room around it than a line does. A board never has both. `build.mjs` adds them (`ROOMY`), so a script never asks for one.
- **Room at the right.** In the present format (`spoken:`, below), a board ends 220px from the right edge, against 120px at the left, and one whose text still reaches far to the right is set narrower where there is height for it (`OPEN` in `build.mjs`): its lines break sooner, and a picture beside them gets a little smaller. A drawing of your own in an `svg` takes the width it is given, 1580.
- **Cues.** A word in square brackets, such as `[dr]`, is not spoken. It marks the moment that `@dr` on the screen happens. Put it just before the words it belongs to. Use a name once in a scene. `start`, `end`, and `pause` are taken. `[pause 1.5]` is a silence, in any scene, such as to let the viewer answer first.
- **Names and acronyms.** The voice should say them as working accountants do: [PRONUNCIATION.md](PRONUNCIATION.md) has the list. When a script brings in a new one, look up how people say it, add it there, and add it to `SPOKEN` or `KNOWN` in `narrate.py`.
- **Numbers.** Write them as figures: `$1,800`, `$2.5 million`, `90%`, `October 1`, `1/3`. The voice reads them out, and the captions keep the figures. Where it would read something wrong, write `{as written|as spoken}`, such as `{Topic 842|Topic eight forty-two}`. Names it gets wrong everywhere go in `SPOKEN` in `narrate.py`.
- **Characters.** The rules in [AGENTS.md](../AGENTS.md) hold: no dashes other than hyphens, no arrows, no curly quotes, and three periods in place of the ellipsis character. `×`, `÷`, and `=` are fine on screen, but write them as words in the narration.

### Scenes with a job

| ID | What it needs |
|---|---|
| `hook` | The question, then `[title]`, where the list of the video's parts takes over for the last sentence of the scene, "In this video..." After `[title]`, a cue is the ID of the scene that the next words are about: its number in the list turns green, and the light passes over its heading. `[plans lift kodak]` lights three at once. A part that no cue names lights briefly on the way to the next one, or after the last words |
| `question` | For a video of questions: no lesson has one. No `screen` block: the question comes from the chapter. Say what it is about in a sentence or two, without reading it aloud, then `[stop]` with "Stop the video here, and work it out." and `[pause 8]` |
| `answer` | The working on the left, and `answers` on the right |
| `question2`, `answer2`, ... | More questions, in a video of worked problems. The list names them in order: `"question": ["MCQ-FAR-00548", "MCQ-FAR-00551"]`. An answer may take several boards, with `answers` on the last |
| `outro` | No `screen` block. `[links]` at the start of the narration, `[next]` where the next video is, and `[date]` at the goodbye, where there is one. The screen names the chapter, its questions, and cpabear.com, and the voice does not. The screen has the `links:` line of the front matter ("Inventory: the chapter and its practice questions" puts the chapter in black and the rest under it in gray), the next video in a green arrow, which stays gray until `[next]`, and cpabear.com at the bottom right |

### The screen

A board is a heading and some blocks. Most scenes have one or two boards, and most boards have two or three blocks. Text is 44px, and the labels on a drawing are 36px. A board that is too full for that is set at 36px, and the build says so: use that for schedules and long tables, and cut or split the others.

- `# Heading` says the point of the board in a few words, on one line.
- `--- @cue` clears the board and starts another at that cue.
- `[left 55]` and `[right]` set columns (the number is the left one's share), and `[full]` ends them.
- `@cue` at the start of a block, an item, or a table cell says when it wakes up. Until then it is gray, and readable. `@cue+1.2` is 1.2 seconds later. `@cue!` keeps it hidden until then: use it where a preview would give away an answer the viewer is working on. An item with no cue follows the one before it.
- `;;` starts smaller text under the main text, `|` separates cells, and ` // ` breaks a line.
- In any text: `**bold**`, `==highlight==`, `==@cue highlight==`, `~~struck out~~`, `[g:green]`, `[q:gray]`, and `:icon-name:` for a [lucide](https://lucide.dev/icons/) icon. In a table, bold is for the one figure to notice: a column with more than one bold cell comes out plain, apart from its heading and its total.
- Colors for the part of a drawing: `gray` (which most parts take by themselves), `dark` (a deeper gray, or black for a line), and `green` for what matters. Columns and bridges end in a line, over a fill that fades: their colors are `EDGE` and `BODY` in `colors.ts`, with the drawings.

| Block | What it draws |
|---|---|
| `big`, `text`, `small`, `cap` | A line of text: large, normal, small and gray (for units and asides), or the bold name of the thing under it |
| `eq $800 ÷ $2,000 \| @c **= 40%**` | A computation in large figures, a part at a time |
| `note Heading ;; text` | A remark: a trap, a mistake to avoid, a rule of thumb. One a board at most |
| `list` | `- item`. `list ticks`, `list plain`, and `tight`. `(v)`, `(x)`, or `(!)` in front of an item gives it a mark, `(v@cue)` at a cue. Until then a faint circle keeps its place |
| `list numbers` | Steps or tests in order, set as a table. When every item has a second part (`- @a Allocate the price ;; A share for each promise`), those stand in a column of their own, so give one to all or to none |
| `cards` | Two to four columns, each with an icon, or five or six pictures in two rows of three, each with its words at its right (`cards h=165`): `- @a :landmark: Bank ;; Lends $500,000`. `join=+` puts a sign between them. Keep each to a few words. A picture can take the icon's place: `- @a ![cafe] A chain of 60 cafes`, with `cards h=220` for how tall they all are. They stand on one line, in full color from the start, and each makes a small jump as the voice comes to its column, at the column's cue. A pale green circle then shows behind the picture, at its top right, for as long as the voice stays on that column. `![board talk]` puts small speech bubbles over the heads in a picture, which take turns from that cue on: `"heads": [[0.17, 0.08], ...]` in `pictures.json` says where each head's top is, from the picture's left and top, in the order they speak (AUD 12.3, scene `lift`). For a company that split, `cut=scissors` stands the columns closer, with a dashed line between them. At its cue, scissors cut down the line after each card but the last, and that card's picture and logo turn gray, the picture a little lighter too: the business has left, and only what the company kept is in color (FAR 2.3, General Electric). It takes a `scissors` picture in the video's folder |
| `buckets` | Two or three columns, with a thin line between them, each with a heading and items: `- @a Operating ;; Day to day`, then `  - @b Wages paid` indented two spaces. A picture can stand over each column, as in `cards`: `- @a ![audit] The IRS audit`, with `buckets h=190` for how tall they all are |
| `table Item \| Year 1 \| Year 2` | A table. The first cell heads the first column. Columns of amounts line up on the right by themselves. `tight` brings the rows closer. The columns stand well apart (`GAPS` in `build.mjs`) where the page has the width, and closer where a line would wrap for it. Rows: `- @a Cost \| $400 \| @b $300`. Flags: `(total)`, `(double)`, `(label)`, `(quiet)`, `(hl)` or `(hl@cue)` to run a green marker under a row's words |
| `statement Polar Co. ;; Balance sheet \| Year 2 \| Year 1` | A financial statement, with the same rows. `>` indents a line |
| `journal June 30, Year 1` | A journal entry: `- @a Dr Cash \| 500`, `- @b Cr Notes payable \| 500` |
| `tacct Allowance` | A T account: `- @a left Write-offs \| 300`, `- @b right (total) Ending balance \| 900` |
| `doc Bank statement ;; December 31` | A paper document, for when the lesson is what a document says: `- @a Balance \| $9,400`, with `(hl@cue)` to mark the line that matters |
| `code The query` | A query, a log, or a rule, line by line in one color and an even-width typeface: `- @a SELECT customer_id`, `- @b (hl@c) > , SUM(total)`. Each `> ` indents a line by two spaces. Keep lines to about 46 characters. The title may be left out |
| `stack max=2000 Label` | A bar in parts, drawn as a row of fine lines with each part's label under it: `- @a gray 800 $800 ;; Phone`. The number sets its length. `(hatch)` for what is missing. `- (mark) @line 1800 90% line` stands a dashed line at a value. Two stacks with the same `max` compare |
| `columns h=480 $ stacked` | Column chart: `- (legend) green Cash`, then `- @a Year 1 \| 400 \| 200`. When one part of a stacked column is too short for its amount, that part's amounts all go beside the columns, or over them if it is the top part |
| `bridge h=460 $` | A running total: `- @a (start) Net income \| 500`, `- @b Depreciation \| +80`, `- @c (total) Cash \| 580`. It fails if it does not add up |
| `chart h=600 x=0..24 y=0..1800:600 $ xt="0 Day one, 24 Month 24"` | A line chart: `- @a line green 0,720 24,1800 at=4,1500 ;; Revenue`. Also `area`, `dot`, `hline`, and `vline`. A label placed with `at` moves up or down a little by itself if it would touch a line. Without `at`, a label goes at the end of its line, or in the middle of its area; `at` puts it anywhere clear of the lines. A line's label placed with `at` gets an arrow to its line, in the line's color, by the shortest way that crosses no other line. Leave it about 60 to 120 of room, or name the place it points to: `at=5.2,9.4 to=7` points at the line at 7. With less room there is no arrow, and in a chart with more than one line a small square of the line's color stands in for it. Gridlines stop short of a label, except in a chart with an `area`, where a label should sit between two of them. The pen can point things out on it: see [Marks](#marks) |
| `timeline 0..12` | `- @a 3 March 31 ;; Paid $500` puts an event at 3, `3 ^` above the line. `- @b span green 3..9 Service` is a bar over it, with a line where the period begins and a fill that gets paler toward its end. `- @c year gray 0..12 Year 1` puts a band in place of the line for each year, with its name where it starts, so the events need no year of their own. Events take a few words each, and `w=300`, after the position, sets how wide one is |
| `blocks 24 ;; Month 1 \| Month 24` | Equal blocks, one for each month (or day, or year), that fill: `- @a green 3` |
| `stairs` | Two or three short questions with a yes or a no. Each yes goes down a step, with its arrow on the edge of the step, and turns green with it, as the last step does: `- @q1 Is it a component // of the company? \| @q1+1.2 No > Continuing`, and at the end `- @q4 (end) Discontinued // operations`. A question has two lines of about 18 characters. To say what the last step leads to, a last line of `- @sep (note) Reported separately` has the pen write it over that step, with an arrow down to it. FAR 2.3, scene `qualify`, is the model |
| `fork` | The same lines as a path that goes down, with a branch for each no. It has room for longer questions, or a fact under each (`;;`), and for four of them. `(no)` in front of a question says that the case leaves there, so nothing past it lights up, and a red line runs from that question to where the no leads. Green is for yes. AUD 12.3, scene `lift`, is the model |
| `flow` | Questions in order: `- @a Is it probable? ;; note \| No > Disclose it`, and a third part names the way on when it is not Yes or No. Last, `- @b (end) Record it` |
| `tree` | `- @a Investments`, with branches indented two spaces a level |
| `recap` | Numbered lines with results: `- @a :receipt: Expense \| @a Carrying value × market rate`. Each number stands in a small gray circle, which turns black as the voice comes to its line. An icon in front of a line gets a column of its own, and either every line has one or none does. The first column is as wide as its words, so a result stands close to its line |
| `answers` | The question's choices, one line each in any order: `- @a $82,125 ;; why it is right or what it missed`. A long choice can end in `...`. Each keeps its letter in a pale circle, and the right one turns green at its cue. Letters are for the eye: the voice names a choice by its amount or wording |
| `countdown` | "Stop the video", with the watch that counts down, for a problem told in a few facts of our own. The second line is "Work it out" unless the block gives another (`countdown Come back when you're done`). The narration needs `[stop]` and `[pause 8]`, as in `question` |
| `image name 4:3 ;; What it shows` | A picture. Until `name.webp` (or `.png`, `.jpg`, `.svg`) is in the video's folder, a dashed frame keeps its place and says what goes there. `4:3` is the shape and `w=900` the width. In `buckets`, `  - image name 2:1 ;; ...` puts one over a column's heading. `image mia 1:1 w=500 \| @mi Mia` names who is in it: the name goes over the head, with the pen's arrow down to it at the cue. A picture of two takes two names, from the left: `\| @mi Mia \| @om Omar`. `up=90` lifts the names, and makes their arrows longer, where a roof or a shelf stands over the heads. `pictures.json` says where the top of each head is, as shares of the picture from its left and its top: `"heads": [[0.85, 0.22]]` |
| `shot file.png` | A picture from the video's folder, with `- @a box 100,200,300,80` or `fill` to point at part of it (pixels of the picture). Each box has a number, in order; `;; 2` after it matches the number of a line beside the picture, and `;; none` leaves it out |
| `logo wework \| @forty softbank` | Companies' logos, small, close over the words beside a picture, or at the right end of the title's line, by their file names in `logos/`. One with a cue stands faint until then. `h=54` gives them one height (see Companies' logos) |
| `strip 2`, `strip done 2 @cue $1,800` | Moves along the numbered steps at the top (a black line draws over the dots to the next one), and writes the result of one under its name. A step that starts and ends on one board needs only the second line. `strip off` puts the steps away from its board on, as when the video turns to another company |
| `svg h=600` | Anything else, drawn by hand, with `data-at="cue+0.5"` on its parts. `data-at="cue!"` keeps a part out of sight until its cue, as elsewhere. `<wave y="355" data-at="r1" />` sets two parts of a drawing apart, with about 80 clear on each side. `<pointer from="1424 20" to="1527 62" class="green" data-at="e3+0.5" bend="-0.3" />` is the pen's arrow from some words to the part they are about, in its color (`green`, `gray`, or `dark`). `<many picture="shop" count="60" across="10" x="0" y="6" size="60" step="67" closed="17 36 52" data-at="e1" />` draws a grid of one small picture, turns those three gray and faint at the cue, and puts a small red forbidden sign on each; `gone=` leaves out the sign, for what is sold rather than closed; with `green=` in place of them, the grid is gray and those get their colors, and with `name=` in place of `picture=`, it is a grid of a lucide icon. One number, as in `gone="60"`, means the first that many. Gray words that get the marker turn dark with it: put them in `<tspan data-at="cue" data-fx="ink" data-hide="1">`. Name colors by the kit's variables (`var(--tint)`, `var(--green)`, `var(--text)`, `var(--quiet)`), never by value. Draw an amount with `<bar x="0" y="0" width="600" class="green" />`, a bar of fine lines like the ones in `stack` (`lines="30"` sets how many; `hatch` is what is missing), or `<column x="0" y="0" width="230" height="300" class="gray" />`, which stands up like the ones in `columns`, and put its label beside or under it, never on it. `<trail y="268" stops="c1 150, c2 495, c3 840" />` is a dot at each stop, joined by small chevrons that point the way, all light gray until black runs along it to reach each dot at its cue. Under columns, put it 48 below their feet, and its labels' first line 52 below it, so there is as much room above the line as under it. Its labels take `class="sm"`, with a line for each word (`<tspan x="150" dy="42">`) where they would come close to each other. Use it for steps in an order (dates go in a `timeline`), and never put a dot that waits on a black line. `<road y="80" from="170" to="1510" around="840" data-at="truck" />` is the same chevrons between two places, for something on its way: a darker wave keeps running along them, `around` leaves room for what stands on the road (more than one, with spaces between), and `class="green"` draws a green road over it at its cue. Put it at the middle of the icons, never under them; FAR 4.1 is the model. `<building x="0" y="10" width="700" height="450" />` is a warehouse, a shop, or an office with things in it: one plain gray shape with a roof, no outline, and the same slope at every width. `green="cue"` turns it green at its cue. What is inside keeps one size in every building on the board, and stands on the floor; FAR 10.10 is the model. `<icon name="truck" x="495" y="166" size="52" />` is a lucide icon with its middle at `x` (`class="green"` or `"gray"` colors it). `<picture name="office" x="840" y="290" width="400" height="290" />` is a picture that stands on `y` with its middle at `x`, as large as fits. `<many name="store" count="60" across="10" x="0" y="20" size="36" step="45" green="17 36 52" data-at="cue" />` is many of one icon in rows, of which those numbers (or, as `green="3"`, the first three) turn green at the cue: 3 cafes out of 60. FAR 2.3 has both. Always name an icon this way, never paste its paths. `bicycle` is the one name that isn't lucide's, whose bike has a rider: it is Phosphor's (MIT License), drawn in lucide's style in `icons.ts`, with the drawings. For a direction, `<arrow x="150" y="20" width="1418" class="green" data-at="fwd" text="Tracing goes forward" />` is a band shaped like an arrow: it grows from its start to its tip at its cue, and then a faint deeper color drifts along it until the board ends (`way="back"` points it to the left, `gray` is the other color, `size="44"` sets the size of its words, words after `;;` are in regular weight, `date="December 29"` adds a date after them in deep green, `size="34"` sets the type, `tip="plain"` leaves out the line along the tip, and `data-at="cue!"` keeps the band out of sight until its cue) |

[2.11](far/2-11-the-indirect-method/script.md), [8.4](far/8-4-the-effective-interest-method/script.md), and [10.1](far/10-1-five-steps-of-revenue/script.md) are good ones to start from.

### Marks

A pen marks what the voice is on, as it says it, so a viewer knows where to look. Give the figure or the words a mark, and put its cue in the narration right before they are said:

| Mark | What it draws | What it always means |
|---|---|---|
| `((@loss $397 million))` | A green circle | The figure that the voice says |
| `((@last=black $300))` | A black circle | A figure to compare it with, such as last year's |
| `__@doubt Substantial doubt__` | A green highlight, which takes in a comma, period, or question mark right after the words | The words that matter |
| `__@trap=yellow no income tax__` | A yellow highlight | A trap, a limit, or a "no", which people get wrong |
| `__@quote=line going concern__` | A green underline | Words quoted exactly, from a filing or a report |
| `__@total=arrow Total__` | A green arrow beside the row | The line to look at, such as a total |
| `__@kv=from {kenvue}__` | A green arrow from the circle before it to this, on a line below | Who or what the circled words are about, such as the company's logo |

- **One meaning each,** in every video, so a viewer learns them without being told. Never pick a style for variety.
- They work in any text, in a table's cells, and on the amounts of `columns` and `bridge`. In an `svg`, a text takes `ring="cue"` for a figure, `hl="cue"` for words, or `line="cue"` for a line under it.
- A highlight may go over two lines, with ` // ` where they part: `__@tsp Traveling // salesperson__`. The other marks take one line.
- A mark goes when the next one on the board is drawn, one in the title included, and the last one stays. A circle with an arrow from it stays with its arrow.
- **A key term keeps its mark.** A star after the cue, `__@doubt* Substantial doubt__` or `__@trap=yellow* no income tax__`, keeps the mark for as long as its slide shows, while the voice goes on to the rest. An underline always stays.
- A circle needs room on every side: use it on a figure that stands alone in its cell or over its column. In the middle of a sentence, or with a second line close under it, use the highlight. In a `statement`, whose rows stand close, highlight the row's name. For an arrow from words to a logo, circle their whole line, so that it cuts through no word: `- @apart ((@apart+0.4 A separate company now))`, then `- @kv __@kv=from {kenvue}__` (FAR 2.3, Johnson & Johnson).

On a `chart`, the pen also writes notes, each at its cue and out of sight until then (`!`):

| Line | What it draws |
|---|---|
| `- @a! arrow 8.95,560000 8.14,378000 ;; $340,000` | An arrow from its words to a point, which its tip stops just short of (`gap=0` lets it go inside an area). `arrow 5,-270000 date 8` points at the date at 8 on the axis. `bend=-0.2` bends it the other way, and `over=1` puts the words above its start |
| `- @a! span 8,322000 8,-42000 dx=-88 ;; $400,000 owed` | An arrow with two heads that measures a distance, moved sideways by `dx`, with its words on the left (`anchor=start` puts them on the right) |
| `- @a! ring 8,0` | A circle around a point. `ring date 8` is one around the date at 8, and `w=` and `h=` set its size |
| `- @a! note 4.4,700000 ;; $70,000 less a month` | Words alone |
| `- @a (ring@b) dot dark 12,-340000 ;; $340,000 short` | A mark on any label at a cue: `(ring@b)`, `(hl@b)`, or `(line@b)`, before the kind of item it is |

Arrows, measures, and notes stay, so by the end the chart tells the whole story. AUD 12.3, scenes `cash` and `lift`, is the model.

### The line that the voice is on

`spoken: shine` at the top of a script lights up each line, cell, or label while the voice is on it: a light passes over its words from left to right, once, each time the voice comes to them. It is gray on black words and black on gray ones, so the words stay easy to read and green is left for the marks. It takes the cues that are already there, so there is nothing more to write. Words under a highlight keep their black.

### Pictures

A video's own pictures are 3D isometric scenes in the look of the site's bears (3D bears in [DESIGN.md](../DESIGN.md)). In Antigravity sessions using a Gemini model, generate them with the built-in Nano Banana tool (`generate_image`) on a transparent background using the site's existing bear references, matching the 3D isometric style, bear characters, and video color palette, then verify the alpha channel, trim, scale to 960px on the longer side, and save as `.webp` alongside `pictures.json` (see Generated images in [AGENTS.md](../AGENTS.md)). Outside Antigravity with Gemini, `tools/pictures.py` makes them with GPT Image 2.6 from `pictures.json` in the video's folder, one of each, for about 2 cents:

```bash
python videos/tools/pictures.py send far/2-3-discontinued-operations    # asks for the ones that are missing, in one batch
python videos/tools/pictures.py collect                                 # takes in the batches that are done, or waits for the first
python videos/tools/pictures.py pick far/2-3-discontinued-operations cafe tea
```

`tools/pictures.py` needs `OPENAI_API_KEY`, `ffmpeg`, and Playwright. The style and the colors are in the tool, so a description only says who is there, what they do, and with what. Then use a picture by its name: in `cards`, in an `svg`, or as an `image` beside the words.

- **One of each.** There will be hundreds, so ask once, look at what came back, and ask again (`send ... --only cafe`) only for one that is wrong, after fixing its description. Ask for a choice (`--count 2`) only when the project's owner wants one.
- **Shared pictures.** `videos/pictures/` holds more than 1,400 that any video may use by name, such as `courthouse`, `family`, or `tax-return`, with a `pictures.json` that says what each shows. Look there first: they are paid for. A picture by the same name in the video's own folder wins, and `send` skips one that is in either place. To add to them, describe the new ones in that file, then `pictures.py send pictures`, `collect`, and `pick pictures all`.
- **The chapters show them too,** beside their text and in their drawings (see Pictures beside the text in [AGENTS.md](../AGENTS.md)). Do not rename or remove one that a chapter names: the site's build fails. A new version of a picture shows in the chapter as well, so look at it there.
- **Real companies.** Show what the company does (a van, a shared office, a film camera), never its logo, its colors, or its product's packaging. Its real logo goes over the words instead (see Companies' logos, below).
- **People** are bears. Mia is the panda and Owen the brown bear in REG 5.1: keep each one the same through a video.
- **Size.** Leave white space around a picture. Beside words, it is about 500px wide (`image cafe 1:1 w=500` after `[left 38]`), and in `cards` about 200px tall for four and 280px for two. In `cards`, a wide picture is drawn less tall than a narrow one beside it, so they look about the same size: `h=` is the height of the narrowest.
- **Beside a picture,** keep a table to two short cells a row, or the text comes out small.

### Companies' logos

A slide about a real company shows its logo, so a viewer knows at a glance who it is about. `logos/` has the files, and its [README](logos/README.md) says whose they are, where each came from, and how to add one.

- **On every board about the company.** Write `logo wework` under the board's `# Title`, and the kit finds the place. On a board with a picture beside words, or one that opens with words of its own (a `big` or a `text`, such as a quotation), the logo stands close over those words. A chart, a table, or columns have no such words, so there it is at the right end of the title's line. For a second company, give it the cue where the voice names it: `logo ibm | @g3 kyndryl`. The logo already says the name, so the words under it do not begin with it.
- **At the head of a card.** `- @g1 ![scanner] {ge-healthcare} ;; Health care, 2023` heads a card with a logo in place of a name, for a slide about several companies.
- **One height for logos that share a mark.** GE's circle is in three companies' logos, so it has to be one size in all of them: `cards h=240 logos=58`, or `logo h=54 general-electric | @ge2 ge-vernova`.
- **Among words.** `{kodak}` puts a logo in place of the name, in a table's heading, a card, or a line of a list, where one slide compares companies: `table | {kodak} | {wework}`. The voice has to say the name, or the slide has to have it in words too.
- **Small, and as it is.** The kit sets the size of any other logo, so that a long logo and a square one take about the same room. A logo that is nothing but heavy capitals, such as Asda's or IBM's, looks too big at that size beside another: `HEAVY` in `pictures.ts`, with the drawings, says how much smaller it is. One with a small second line under its name, such as SoftBank's, would sit too high beside another: `UNDER` says how much of it is under the name, so that the names stand on one line. Never recolor, crop, animate, or draw on one, and never put one in a generated picture. The one exception is `cut=`, which turns the logo of a business that left gray.
- **Only to name the company,** on slides that say what its own filing or a court said. Never on a slide about a made-up company, on the title card, or on the end screen, where it could look like a sponsor.

### What the build checks

Lines that start with `problem:` have to be fixed: a cue with no match in the narration or on screen, a line it cannot read, text that is cut off or overlapping, a heading on two lines, a board that has too much or stays mostly empty, a question's choice with no answer line, parts that do not add up. Lines that start with `note:` are advice, such as a stretch where nothing changes for 13 seconds. It cannot check what the video says, or whether a screen is clear. Read the contact sheets for that.

## A person's voice

To use a recording in place of the ElevenLabs voice, read the narration aloud, one scene at a time, and save it as `videos/build/<video>/narration.wav`. The cue times in `timing.json` beside it (in seconds) and the captions then have to be set from the recording. `narrate.py` does not do that yet.
