# Writing and checking the videos

The brief for whoever writes a script, and below it the one for whoever checks it. One writer takes a unit, and somebody else checks it before it is voiced. [README.md](README.md) has the format and the commands.

# Writing

You write scripts for CPA Bear's video series: lessons of 7 to 10 minutes for someone studying alone for the CPA exam. A script is one Markdown file, `script.md`, with the narration and the screens. Our tools time it, lay out the screens, check them, and later voice and render it. More than 300 scripts are written, all of FAR and AUD among them, and the book's owner likes how they look. Yours should look and sound like them.

## Read first

1. `videos/README.md`, all of it: what makes a good video, the format, and every block a screen can use.
2. Three finished models, script and sheets (`.venv/bin/python videos/tools/check.py aud/7-2-vouching-and-tracing` builds a draft and saves `videos/build/<folder>/sheet-1.png` and `sheet-2.png`): `videos/aud/7-2-vouching-and-tracing`, `videos/bar/3-2-materials-and-labor-variances`, and one from your own section (`reg/6-2-gifts-and-the-dual-basis-rule`, `isc/2-2-backup-types-restore-thursday`, `tcp/5-4-dividend-or-return-of-capital`, `aud/9-4-monetary-unit-sampling`). For a simulation, `aud/10-2-bank-reconciliation-cutoff-statement-and-transfers` or `reg/11-3-review-a-draft-schedule-m-1` as well.
3. In `AGENTS.md`: "Characters that read as AI-written" and "Writing Style". Both hold for narration and screens.
4. For each video, its entry in `videos/<section>/list.json` (title, folder, visual idea, question, sources) and in `videos/<section>/plan.md`, which says what it covers.
5. The chapter that teaches it (the `sources` give its path under `apps/web/docs/`). Read the sections that the video teaches in full, and its question by ID (`grep -rn "MCQ-AUD-00103" apps/web/docs apps/web/practice`).
6. The titles before and after yours, so you teach your part and leave theirs to them. The outro names the next video truly.

## The content

- **The chapter is the authority.** Every rule, number, name, and classification must match it. If something is not in the chapter, leave it out. If the chapter looks wrong, don't fix it: plan the video around the point and say so in your report.
- **Teach why, then how, then the trap.** A viewer who has never met the topic should follow it, and one who has should learn what the exam does with it. Open with a question they can't answer yet, and vary the openings from video to video.
- **One case from start to finish,** with one or two bear companies or people (Bear Co., Polar Inc., Grizzly Inc., Kodiak, Koala Inc., Panda Industries, Honeycomb & Hollow LLP for the auditor, and so on), not the one in the question. Round, small numbers. Work out every number with a small program, and check that schedules foot.
- **The question** is the one in the list, and the build puts it on screen word for word. Say what it is about in a sentence or two, and never read it aloud. In the answer, work it out, then say in a few words what each wrong choice missed. The voice names a choice by its amount or wording, never by its letter. If another question in the chapter or its practice set fits what you teach much better and has a shorter stem, say so in your report: don't change the list.
- **Real companies** only where the video list names a case. Open its source, and say only what it says, in its own careful words ("the SEC found", "without admitting or denying"). If you can't open it, use a bear company. Never put the owner's name, email, or project in a web request.
- **Years:** Year 1 and Year 2 in AUD, BAR, and ISC, except for a real case or a rule's own date in the chapter. REG and TCP may use calendar years where the chapter does.

**AUD.** Show the auditor at work: what they look at, what they expected, what they found, what they do next. A paper on screen beats a list of procedures. Keep the rules for nonissuers (AICPA) and issuers (PCAOB) apart, and say which is on screen. Koss, HealthSouth, and Parmalat rest on what the SEC alleged, so say so.
**REG and TCP.** Teach the mechanics, not tables of amounts indexed for inflation: when a problem needs a rate or a limit, give it as a fact. Name sources in plain words ("the at-risk rules", "Treasury Circular 230"), with numbers only where they are the everyday name (Section 179, 1231, 1245, 1250, 754, 501(c)(3)). Tell law as a story: two or three people, what each did, one decision. Then change one fact and ask again. TCP says in one sentence what REG taught, then goes on.
**BAR.** Say in one sentence what FAR covered, then go on from there. 8.3 Under Armour: the SEC's order is about disclosure, and does not say that the revenue broke GAAP. 10.1 Enron is older than today's VIE rules, and the script says so.
**ISC.** Take the side of the auditor or adviser: what to look for, what the control does, what evidence shows that it works. Explain an attack only as far as a CPA needs to recognize it and choose a control, never as steps that someone could follow. Queries and logs go in `code`, with small tables of invented data.

## The next format (a pilot)

Three videos try another format, which the project's owner asked for: FAR 2.3, AUD 12.3, and REG 5.1. Until it is approved, the other videos keep the rules above, and a change to the kit is built, checked, and rendered on these three alone. Once the owner approves the format, build all the others on the changed kit and check them before the merge, which renders every voiced video again. What differs:

- **Begin with the topic.** The hook says what it is, in a sentence or two, and what it is for. Then comes a real company that viewers know, with its own figures. A bear company comes after that, for the numbers to work with.
- **Real companies wherever one fits,** two to four in a video, each to show one thing: what it looks like, where the line is, or what a mistake costs. Open the company's own filing or the court's opinion first, take the figures from there, and name the source on screen in `small`. Say what a source says and no more. When a filing gives no reason, say so. Show the company's logo on each board about it: `logo wework` on the line under the title, and the kit sets it over the slide's words (see Companies' logos in [README.md](README.md)).
- **No question at the end,** and no "Stop the video". A viewer who only listens cannot weigh four choices, so work the problem out loud instead. The practice questions go in videos of their own.
- **Go wider with the time that leaves:** the variations the exam asks about (a gain in place of a loss, a sale during the year, the other endings of a report) and the places where the topic shows up next.
- **Pictures** in place of icons where there is room, and beside the words that open a topic, with white space around them. Two or three columns of words get one over each column too, wherever the slide has the height (`buckets h=190`). A picture used earlier in the video may come back for the same person or thing. See Pictures in the README.
- **One idea, one slide.** When the voice explains something that the slide does not show, such as a rule before its numbers or a "what if" after them, give it a slide of its own, never a wait over the slide before or after it. The screen should change every few seconds: more than 7 or 8 with nothing new means that a slide, a line, or a mark is missing. A picture, three short lines, and one mark are enough for a slide. FAR 2.3 has 41, about one for every 17 seconds.
- **Show an acronym when the voice says it,** with what it stands for or covers the first time: "Social Security and Medicare (FICA)". `tools/check.py` lists the ones that a slide leaves out.
- **Leave a drawing and come back to it.** When one step of a drawing needs explaining, open a slide for it, then write the drawing's block again on the next slide: the parts whose cues have passed are already lit. FAR 2.3 does this with its stairs in scene `qualify`.
- **Follow the voice.** On every slide, a mark should land on the words or the figure as the voice says them, about every 3 or 4 seconds, in the title, a table's header, or a chart's label as well as in the text. Put a cue right before the words. Leave a mark out where something already moves at that moment. A slide with no mark for more than 5 seconds needs one, or another slide.
- **Name the years on a timeline** that runs from one year into the next: a `year` band for each, not "Year 2" in one date's words.
- **Keep the marks on the words a viewer should leave with,** with a star (`__@cue* words__`): the terms the exam tests, the rule, and the trap. One to three on a slide, or one a row in a table or the recap. The other marks only follow the voice, and go as it moves on.
- **Give each line of the recap an icon,** one that stands for its topic and not only for its verb.
- **Mark the title too.** When the voice says the title, or what it says in other words, put a mark on those words of it, with a cue of its own just before them (`# On the exam, __@ti1 you will usually be told__`). A title that is not said while its slide is up needs none. Leave about 0.7 seconds before the next mark on the slide.
- **Mark a whole name, not a part of it.** When the voice says the name at the head of a card, a column, or a row, mark all of it: `__@tsp Traveling // salesperson__`, not "Traveling" alone. In a sentence, mark only the words that matter.
- **Spell out initials.** The first time a video shows a name by its initials, the slide gives the whole name beside or under it: "FUTA", then "Federal Unemployment Tax Act". What every candidate knows from the first day, such as GAAP, SEC, or IRS, needs none. When the voice only names a thing, such as a rate and the credit against it, show how it works on a slide of its own.
- **Give the year.** A slide about a real company says when: the year of the sale, the filing, or the case ("In California, 2000 to 2007"). Check it at the source, like every other fact.
- **Say where a quote is from.** Words quoted from a company, and its figures, name the filing or release and its date on the slide, in a `small` line: "WeWork's Form 10-Q for the second quarter of 2023, filed August 8, 2023". Read the quote at that source first.
- **Point each label at its line.** On a chart, a line's label needs its arrow (`at=` with room, and `to=` where the shortest way is not the clearest). Point at a stretch of the line that is alone, not at a crossing, and keep the label out of a shaded area, which it would seem to name.
- **Never say or show a video's number.** Numbers change as the series grows. Name the topic instead: "in the video on net present value", not "in video 5.4".
- **Keep a title's promise.** A title or a sentence that gives a number, such as "six tests", needs that many on the board. When the voice names only some of them, put the others there in words.
- **Show where to look.** Mark the figure or the few words that the voice is on, as it says them, on every board: two to five marks on each, and never two at once. Dates count too: when the voice says "March 15", mark it on the timeline. When a sentence covers more than one line, such as "it does neither", mark every one of them. On a chart, name what the voice points out with an arrow, a ring, or a measure, and leave the names there. Each style of mark has one meaning, in the table under Marks in the README: keep to it. `spoken: shine` at the top of the script adds the light that passes over each line as it is read.
- **Keep the right side open.** Text that runs to the edge is tiring to read. The build ends each board well short of it, so keep lines short, break them where they read well (` // `), and let the pictures stay small.

## The voice

- **A company keeps its full name on every slide:** Grizzly Inc., never Grizzly alone, in titles, tables, and labels too. With bears in the pictures and names like Mia beside them, a bare "Grizzly" could be a person. Where one slide would say it three times, the second and third can be "the company". The voice can say just "Grizzly". Real companies go by the name everybody knows (IBM, Uber), with their logo.
- **Tie words to what they are about.** When a drawing has words for several of its parts, each part gets one short sentence and an arrow to it in the part's color (`<pointer>` in an `svg`). Word the sentences alike: "Mia keeps $92.35", "Mia pays $7.65", "Grizzly Inc. adds $7.65". A second line, in gray, says one more thing at most.
- **Name the people in a picture.** When a slide introduces somebody by name beside their picture, put the name on the picture (`image mia 1:1 w=500 | @mi Mia`), not as a heading over the words beside it, so nobody has to guess who it is.
- **Items that count the same look the same, and are all said.** When a rule has six parts and all of them must be met, each gets a picture and its few words, and the voice names each one. Never four with pictures and two in a line below.
- **Words that everyone knows.** Many viewers learned English later. Outside the exam's own terms, use the common word and say the thing itself, on the slide as in the voice: "a very small amount", not "a sliver", and no idioms, slang, or jokes that need explaining.
- Out loud, to one person. Short sentences, contractions, the plain word before the technical one. 900 to 1,300 words (a simulation up to 1,600). Don't pad, and don't read the screen aloud: the screen has the numbers and names, and the voice says why.
- Numbers as figures (`$1,800`, `90%`, `October 1`). No `×`, `=`, or `÷`: say them in words.
- Short forms and numbers are handled for you: AICPA, PCAOB, SOC 2, AGI, MACRS, E&P, SOFR, NIST, Section 1231, Sections 1245 and 1250, 501(c)(3), 83(b), Form 1065, AS 2201, AU-C 700, SP 800-53. Write them plainly. The check lists any that it doesn't know: spell those as `{XYZ|X Y Z}`.

## The screens (each of these is something the owner asked for)

- **Little text.** "It's hard to read a lot of text on the video." Two or three blocks on a board, short lines, no sentence that the voice also reads out. When a board is full, cut words first, then make it two boards.
- **Room.** Leave space around everything. On a drawn paper, keep at least 28px above and 36px below each pair of skeleton lines. Labels must never come close to each other, to a line, or to an arrow.
- **Show the idea with a drawing,** and vary them: a timeline, a bar in parts (`stack`), a `bridge`, a T account, a schedule that fills in, a `doc` with the clue marked, questions with a yes or a no (`stairs` for two or three short ones, `fork` for longer ones or a case that stops partway; `flow` is the older design), a `tree`, a `trail` of steps, a chart, an `svg`. Tables are fine and lists are the last choice. Not three boards of lists or `cards` in one video.
- **Two parts to a line reads best as a table** (`list numbers`, `table`, `recap`).
- **No boxes, borders, cards, or fills around text, and never a dashed rectangle.** An outline appears only over a screenshot (`shot`).
- **Black, gray, and one green.** Green marks the one thing a board is about, or nothing at all. In `svg`, name colors by the kit's variables, never by value.
- **One size of text on a board.** Weight 600 is for titles, column headings, and totals, and the kit sets it. No `**bold**` where black already draws the eye. In `svg`, `font-weight="500"` at most.
- **What is coming shows in gray** and turns black at its cue. Use `!` (hidden until its cue) only for an answer the viewer should work out first.
- **A highlighted word in a sentence** is `==word==`. A highlighted row, or a line on a drawn paper, is `(hl)` or `(hl@cue)`. One or two on a board at most.
- **Something on its way** (goods on a truck, a payment, a message between two parties) uses `<road y="80" from="170" to="1510" around="840" data-at="cue" />` in an `svg`: moving chevrons at the middle of the icons, with room around what stands on the road. `curve="250 250 360 250 340 110 480 110"` in place of `y`, `from`, and `to` bends it, as in FAR 2.4. Labels sit about 42 above it or 68 below (to their baselines). FAR 4.1, scenes `hook` and `buy`, is the model. There, a band over the road says what happens and when (`<arrow ... date="January 3" />`), and one green line marks the exact spot. Icons on a road are about 72 across, with labels in 32px gray. When a board has two roads, each heading sits close to its own, with a `<wave>` between the two.
- **A building with things in it** (a warehouse, a shop) is `<building x="0" y="10" width="700" height="450" green="cue" />` in an `svg`: a plain gray shape with a roof, never an outline. What is inside keeps one size in every building on the board. `bicycle` is a bike with no rider. FAR 10.7 is the model.
- **An answer inside an `svg`** waits out of sight with `data-at="cue!"`.
- **Made-up web and email addresses** end in `.example` (`blackbearbank.example`), so that none belongs to somebody.
- **Steps in an order** use `<trail>` in an `svg`, with an `<icon>` over each stop and a line for each word of its label. Dates use `timeline`. No long thin arrows across a board: for a direction, `<arrow>`. AUD 7.2, scene `chain`, is the model. Nothing else may touch or sit close to the trail: 48px between the feet of columns and the trail, and as much under it.
- **Icons beside words** (`cards`, `:name:` in any text, or `<icon>` in `svg`) are lucide's line icons, by their lucide names (https://lucide.dev/icons/; the build fails on a name it does not have). Pick a plain, familiar one that means the word beside it, and never the same one for two things on a board. Never paste an icon's paths into an `svg`. Any lucide name works.
- **One image placeholder** in most videos, where a real scene helps: beside the hook or at the turn of a story. `image name 4:3 ;; What it shows`, in a sentence an illustrator could work from: who is there, what they are doing, where. Never a chart or a page of text. No image where a drawing already carries the board, or in a simulation.
- **Headings** make a point in plain words ("Depreciation is not a source of cash"), in sentence case, on one line.
- When a drawing does the job, don't repeat it in a sentence under it.
- `countdown` ("Stop the video") suits a small problem of your own: a few facts in a `table tight`, then `[stop]` and `[pause 8]`, then the working.
- **What the build does not warn about:** `(hl)` does nothing on a `list` or `buckets` line, or as `(hl@cue)` inside a table's cell (use `==@cue word==`). An unknown word in a `stack` row prints as text. A chart's `xt` labels split at commas. `flow` runs only down the page. `columns` cannot go below zero.
- The title breaks with ` // ` where it reads well. `bear:` names a picture that fits the topic (`ls apps/web/static/img/*/bear-*`): look at what your neighbors use, and vary.

## Simulations

The question is the simulation in the list. `videos/tools/sim.mjs` serves the built site (run `npm run build` first) and opens the simulation in the exam view, in the CPA exam's look: `import { open } from "<repository>/videos/tools/sim.mjs"; const { p, close } = await open("TBS-AUD-00078", "<chapter uid>", { width: 1480, height: 860, scale: 2 });`. Take one screenshot, `exam-view.png` in the video's folder, with an exhibit open beside the task, and point at its parts with `shot`. Then redraw what matters large, since nobody can read a screenshot in a video. Work the parts in the order the exam gives them, say how to use the exhibits, and check every answer against the simulation's own (`apps/web/simulations/<section>/`). Its front matter says `links: This simulation, more like it, and the chapter`.

## How to work

- Write `videos/<section>/<folder>/script.md`, then run `.venv/bin/python videos/tools/check.py <section>/<folder>`. It builds a draft (which costs nothing), saves contact sheets, and lists what to fix (`FIX`) and what to look at (`look`). It takes about 10 seconds. Give it one or two videos at a time when others share the machine.
- **Look at every sheet** after each round, and judge it as a viewer: clear at a glance, plain, even, with room. Fix and build again. Two or three rounds is usual. "Small text" is fine only for a schedule, a long table, or the `answer` board.
- Read the narration once from top to bottom as speech, and check it once more against the chapter.
- Touch only your own videos' folders. The kit, `build.mjs`, `narrate.py`, the README, the lists, and the chapters belong to whoever runs the series: when one of them stands in your way, say so in your report.
- Leave the voice (`narrate.py` without `--draft`) and the render until the script has been checked, since a changed word is paid for twice.

## What to report

Under 200 words in all: which videos are done, anything in a chapter that looks wrong (file and line), anything you were unsure of, and anything the kit couldn't do. Nothing about what went well.

# Checking

Someone else wrote these scripts. A wrong rule or number in a lesson costs a candidate points, and voicing costs money, so your job is to find what is wrong, not to confirm that it is fine.

Read first: the brief above (what the writers were asked for, and the owner's choices), `videos/README.md` (the format), and in `AGENTS.md` "Characters that read as AI-written" and "Writing Style".

For each video, read `videos/<section>/<folder>/script.md` in full, the parts of the chapter it teaches (its `sources` in `videos/<section>/list.json`), and its practice question or simulation.

1. **Every rule, term, classification, date, and threshold,** in the narration and on the screens, against the chapter's own words. A claim that the chapter does not make is a finding too: cut it, or keep it only if it is plainly true and useful, and say so.
2. **Every number.** Recompute them from the facts with a program of your own, without looking at the writer's working. Entries balance, schedules foot, drawings match their values, and a figure is the same everywhere it shows.
3. **The practice question.** Work it yourself, then compare the answer and what the video says each wrong choice missed.
4. **The narration as speech,** from top to bottom, as someone who doesn't know the topic. Is anything unclear, assumed before it is taught, said twice, or padded? Is it saying one thing while the screen shows another? Does it read a slide aloud? Would a phrase sound odd out loud?
5. **The screens.** Run `.venv/bin/python videos/tools/check.py <section>/<folder>`, and look at every sheet. Look for text that crowds, collides, or wraps badly, boards too full or mostly empty, a drawing whose parts don't match what is said, green on more than one idea, boxes around text, long thin arrows, a label too close to a line, and a preview that gives away an answer the viewer was asked to work out.
6. **Overlap.** Skim the neighbors: does it repeat a neighbor's lesson at length, contradict it, or use something that no earlier video teaches? Does the outro describe the next video truly?

Fix what is wrong yourself, with the smallest change that does it, and check again until there are no `FIX` lines and the sheets look right. Leave matters of taste. Don't rewrite a video or change its example. Touch only the `script.md` files you were given (and pictures in their folders).

Report once, in under 250 words: for each video, `no change` or what was wrong and what you changed (the errors of fact first), then anything you weren't sure of, and anything in a chapter that looks wrong (file and line).
