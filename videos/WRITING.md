# Writing and checking the videos

The brief for whoever writes a script, and below it the one for whoever checks it. One writer takes a few videos, and somebody else checks them before they are voiced. [README.md](README.md) has the format and the commands.

**Which videos this is for.** The project's owner chose this format in December 2026, after a pilot of three videos: FAR 2.3, AUD 12.3, and REG 5.1. REG, FAR, and AUD are written in it. The older scripts of BAR, ISC, and TCP keep the order that they were written in (a made-up case first), and everything else here holds for them too: the topic is named within the first few sentences, marks and the light follow the voice, and no one is asked to stop the video. A change to the kit is still built, checked, and rendered on the pilots first.

# Writing

You write scripts for CPA Bear's video series: lessons of 9 to 11 minutes for someone studying alone for the CPA exam, many of whom learned English later. A script is one Markdown file, `script.md`, with the narration and the screens. Our tools time it, lay out the screens, check them, and later voice and render it. The owner loves how the pilots look and move. Yours should look and sound like them, and be as good to watch.

## Read first

1. `videos/README.md`, from "The script" to "What the build checks": the format, and every block, mark, picture, and logo a screen can use.
2. The models, script and sheets: `reg/5-1-employee-or-contractor-and-payroll-tax` all of it, then `far/2-3-discontinued-operations` (its stairs, charts, and tables) or `aud/12-3-going-concern` (its fork, quotes, and chart notes). `.venv/bin/python videos/tools/check.py reg/5-1-employee-or-contractor-and-payroll-tax` builds a draft and saves its sheets, `videos/build/<folder>/sheet-1.png` and on. Look at the ones that are there, and build a model again only if it has none, since others may be reading them.
3. In `AGENTS.md`: "Characters that read as AI-written" and "Writing Style". Both hold for narration and screens.
4. For each video: its entry in `videos/<section>/list.json`, its row in `videos/<section>/plan.md`, its real cases in `videos/<section>/cases.md`, and the script it has now, if there is one. That script was checked against the chapter, so its facts, numbers, and drawings are a good start. Its order and its opening are not.
5. The chapter that teaches it (the `sources` give its path under `apps/web/docs/`). Read what the video teaches in full, and what is around it.
6. The titles before and after yours, so you teach your part and leave theirs to them. The outro names the next video truly.

## The shape of a video

1. **`hook`: the topic, at once.** The first sentence says what it is, in plain words, and the next what it is for or what it decides. Never a made-up story first. Then, where one shows the topic at a glance, a real company or case that viewers know, with its own figures, in a slide or two. Then `[title]` and one sentence, "In this video...", with a cue for each part.
2. **Six to nine teaching scenes,** 40 to 90 seconds each. The idea, then a made-up company or person with round numbers to work with, the problem worked out loud step by step, then the variations: change one fact and ask again, the exception, the other side of the rule, the mistake that candidates make, and where the topic shows up next.
3. **`recap`:** the whole thing in five or six lines, each with an icon.
4. **`outro`:** one sentence that sends them off with the idea, then the next video. Nothing about the chapter, its questions, or cpabear.com being free: the end screen shows all of that, so the voice never says it. Put `[links]` at the start of the narration. **About half of the videos stop there,** on what the next one holds. The others say goodbye after `[date]`, in a few words that fit what comes next ("Grab a pencil." before a worked problem, "Think it over until then." after a question) or send the viewer off ("Stretch your legs first."). Don't use a goodbye that any of the 20 videos on either side has: "See you there." once ended 798 of 810. `grep -rho "\[date\].*" videos/far | sort | uniq -c` lists the ones in use.

There is **no practice question, no simulation, and no "Stop the video".** A viewer who only listens cannot weigh four choices or fill in a table, and a lesson that turns into a quiz stops teaching. So no multiple-choice question, no task-based simulation from the site or in its manner (an exam screen, exhibits to open, "the first tab asks"), no countdown, and no pause for the viewer to work something out. Ask a question out loud only to answer it in the next breath. Questions and simulations go in videos of their own. Use the time for **more depth and more breadth**: what the chapter says about the topic that the exam can ask and the old script had no room for. 1,400 to 1,550 words, which run 10 to 11 minutes, and never padding: every sentence teaches something.

## The content

- **The chapter is the authority.** Every rule, number, name, and classification must match it. If something is not in the chapter, leave it out. If the chapter looks wrong, don't fix it: plan the video around the point and say so in your report.
- **The textbook is the more complete of the two.** What a video shows, its chapter has too. So once a script is done, add to the chapter what the video has and the chapter does not: its real cases, its best drawings, and its worked examples (see The textbook and the videos in `AGENTS.md`). A new point about a rule goes into the chapter first, from the standard itself, and only then into the script.
- **Teach why, then how, then the trap.** A viewer who has never met the topic should follow it, and one who has should learn what the exam does with it.
- **Real companies where one helps,** none to four in a video, each to show one thing: what it looks like, where the line is, or what a mistake costs. Not every video needs one. Where a case is weak, needs a story of its own before it says anything, or only decorates, leave it out and give its time to the made-up company's numbers. `cases.md` has those whose sources were opened. Say what it says and no more, in its careful words ("the SEC found", "without admitting it"). Want another? Open the company's own filing or the court's opinion first, and add nothing that you could not open. Where nothing real fits, use none.
- **One made-up case from start to finish** for the numbers, with one or two bear companies or people (Bear Co., Polar Inc., Grizzly Inc., Kodiak Corp., Koala Inc., Panda Industries, Honeycomb & Hollow LLP for the auditor, and so on). Small, round numbers. Work out every number with a small program, and check that schedules foot.
- **Years:** Year 1 and Year 2 in FAR, AUD, BAR, and ISC, except for a real case or a rule's own date in the chapter. REG and TCP use calendar years where the chapter does.
- **Standard and rule numbers.** Follow the rule in `AGENTS.md`: teach rules in plain words, introduce major landmark numbers only where they are the everyday name (such as ASC 606, ASC 842, ASC 740, ASC 805, ASC 958, SOX 404, AS 2201, Circular 230, or Section 179, 1031, 1231, 1245, 1250, 754, and 501(c)(3)), and leave out obscure subtopic, ASU, AU-C, SSARS, and subsection citations.

**FAR.** Show the statements. For every rule, the viewer should see where it lands: which line of the balance sheet, the income statement, or the statement of cash flows, and in which year. A problem goes facts, computation, entry, statement, and the entry comes with its reason ("debit the loss, because..."), never as a list of accounts read aloud. Give each entry a slide of its own (`journal`), each account its own cue, and put a T account or a `bridge` beside a balance that moves. Then turn it around: the same facts one year later, the other method, or the error that most candidates make and what it does to income. FAR 2.3 is the model. Topics that the blueprint moved to BAR (goodwill impairment, business combinations in detail, derivatives, lessors) stay a sentence at most.
**AUD.** Show the auditor at work: what they look at, what they expected, what they found, what they do next. A paper on screen beats a list of procedures. Keep the rules for nonissuers (AICPA) and issuers (PCAOB) apart, and say which is on screen. Most cases against a firm or a company were settled: say what the SEC or the PCAOB found or alleged, in the words that `cases.md` allows, and name no person. AUD 12.3 is the model.
**REG and TCP.** Teach the mechanics, not tables of amounts indexed for inflation: when a problem needs a rate or a limit, give it as a fact. Name sources in plain words ("the at-risk rules", "Treasury Circular 230"), with numbers only where they are the everyday name (Section 179, 1231, 1245, 1250, 754, 501(c)(3)). Tell law as a story: two or three people, what each did, one decision. Then change one fact and ask again. TCP says in one sentence what REG taught, then goes on.
**BAR.** Say in one sentence what FAR covered, then go on from there. 8.3 Under Armour: the SEC's order is about disclosure, and does not say that the revenue broke GAAP. 10.1 Enron is older than today's VIE rules, and the script says so.
**ISC.** Take the side of the auditor or adviser: what to look for, what the control does, what evidence shows that it works. Explain an attack only as far as a CPA needs to recognize it and choose a control, never as steps that someone could follow. Queries and logs go in `code`, with small tables of invented data.

## The words

- **Out loud, to one person.** Short sentences, contractions, the plain word before the technical one. Don't read the screen aloud: the screen has the numbers and names, and the voice says why.
- **Words that everyone knows.** Outside the exam's own terms, use the common word and say the thing itself, on the slide as in the voice: "a very small amount", not "a sliver", and no idioms, slang, or jokes that need explaining.
- **Spell out initials.** The first time a video shows a name by its initials, the slide gives the whole name beside or under it: "FUTA", then "Federal Unemployment Tax Act". What every candidate knows from the first day, such as GAAP, SEC, or IRS, needs none. Show an acronym on the slide when the voice says it.
- **A company keeps its full name on every slide:** Grizzly Inc., never Grizzly alone, in titles, tables, and labels too. With bears in the pictures and names like Mia beside them, a bare "Grizzly" could be a person. Where one slide would say it three times, the second and third can be "the company". The voice can say just "Grizzly". Real companies go by the name everybody knows (IBM, Uber), with their logo.
- **Never say or show a video's number.** Numbers change as the series grows. Name the topic instead: "in the video on wash sales".
- Numbers as figures (`$1,800`, `90%`, `October 1`). No `×`, `=`, or `÷` in the narration: say them in words.
- Short forms and numbers are handled for you: AICPA, PCAOB, SOC 2, AGI, MACRS, E&P, SOFR, NIST, Section 1231, Sections 1245 and 1250, 501(c)(3), 83(b), Form 1065, AS 2201, AU-C 700, SP 800-53. Write them plainly. The check lists any that it doesn't know: spell those as `{XYZ|X Y Z}`.

## The slides

**One idea, one slide.** A video has 28 to 38, about one for every 17 to 20 seconds. One that builds up a drawing or works through a schedule may take 30, as long as something on it changes every few seconds. When the voice explains something that the slide does not show, such as a rule before its numbers or a "what if" after them, give it a slide of its own, never a wait over the slide before or after it. A picture, three short lines, and one mark are enough for a slide.

- **Little text.** "It's hard to read a lot of text on the video." Two or three blocks on a board, short lines, no sentence that the voice also reads out. When a board is full, cut words first, then make it two boards.
- **Room.** Leave space around everything, and more at the right than at the left: the build ends each board well short of the right edge, so keep lines short, break them where they read well (` // `), and let the pictures stay small. Labels never come close to each other, to a line, or to an arrow.
- **Show the idea with a drawing,** and vary them: a timeline, a bar in parts (`stack`), a `bridge`, a T account, a schedule that fills in, a `doc` with the clue marked, `stairs` for two or three short yes-or-no questions, `fork` for longer ones or a case that stops partway (put the questions so that "yes" goes on, where you can: "yes" is green, and a "no" that goes on is black), a `trail` of steps, a chart, an `svg`. Tables are fine and lists are the last choice. Four or more kinds of slide in a video, and never the same kind three times in a row.
- **Leave a drawing and come back to it.** When one step of a drawing needs explaining, open a slide for it, then write the drawing's block again on the next slide: the parts whose cues have passed are already lit. FAR 2.3 does this with its stairs in scene `qualify`.
- **Tie words to what they are about.** When a drawing has words for several of its parts, each part gets one short sentence and an arrow to it in the part's color (`<pointer>` in an `svg`). Word the sentences alike: "Mia keeps $92.35", "Mia pays $7.65", "Grizzly Inc. adds $7.65". A second line, in gray, says one more thing at most. REG 5.1, scene `hundred`, is the model.
- **Items that count the same look the same, and are all said.** When a rule has six parts and all of them must be met, each gets a picture and its few words, and the voice names each one. Never four with pictures and two in a line below. A title that gives a number, such as "six tests", needs that many on the board.
- **Headings** make a point in plain words ("Depreciation is not a source of cash"), in sentence case, on one line.
- **No boxes, borders, cards, or fills around text, and never a dashed rectangle.** An outline appears only over a screenshot (`shot`).
- **Black, gray, and one green.** Green marks the one thing a board is about, or nothing at all, and "yes" in a decision. In `svg`, name colors by the kit's variables, never by value.
- **One size of text on a board.** Weight 600 is for titles, column headings, and totals, and the kit sets it. No `**bold**` where black already draws the eye. In `svg`, `font-weight="500"` at most.
- **What is coming shows in gray** and turns black at its cue. Use `!` (hidden until its cue) only for an answer the viewer should work out first.
- **Name the years on a timeline** that runs from one year into the next: a `year` band for each, not "Year 2" in one date's words.
- **Point each label at its line.** On a chart, a line's label needs its arrow (`at=` with room, and `to=` where the shortest way is not the clearest). Point at a stretch of the line that is alone, not at a crossing, and keep the label out of a shaded area, which it would seem to name.
- **Give each line of the recap an icon,** one that stands for its topic and not only for its verb.
- Icons are lucide's, by their lucide names (https://lucide.dev/icons/; the build fails on a name it does not have). Never the same one for two things on a board.
- The title card's title breaks with ` // ` where it reads well. `bear:` names a picture that fits the topic (`ls apps/web/static/img/*/bear-*`).

## The marks: follow the voice

On every slide, a mark lands on the words or the figure as the voice says them, **about every 3 or 4 seconds**, in the title, a table's header, or a chart's label as well as in the text. A slide with no mark for more than 5 seconds needs one, or another slide. Put the cue right before the words. Never two marks at once, and none where something already moves at that moment.

- **Each style has one meaning,** in the table under Marks in the README: green circle for the figure said, black circle for the one to compare it with, green highlight for the words that matter, yellow for a trap or a "no", an underline for a quotation, an arrow for a total.
- **Keep the marks on the words a viewer should leave with,** with a star (`__@cue* words__`): the terms the exam tests, the rule, and the trap. One to three on a slide, or one a row in a table or the recap.
- **Mark the title too.** When the voice says the title, or what it says in other words, put a mark on those words of it, with a cue of its own just before them (`# On the exam, __@ti1 you will usually be told__`). A title that is not said while its slide is up needs none. Leave about 0.7 seconds before the next mark on the slide.
- **Mark a whole name, not a part of it.** When the voice says the name at the head of a card, a column, or a row, mark all of it: `__@tsp Traveling // salesperson__`. In a sentence, mark only the words that matter.
- **Mark everything a sentence covers.** When the voice says "it does neither", mark both rows. Dates count too: when it says "March 15", mark it on the timeline.
- On a chart, name what the voice points out with an arrow, a ring, or a measure, and leave the names there.

## The pictures

Pictures are the owner's favorite part, and they keep a tired viewer watching. **Half of the slides or more have one:** beside the words that open a topic, over each of two or three columns (`buckets h=190`), and on `cards`. Leave white space around them.

- **`videos/pictures/` first.** It has more than 1,400 that every video may use, by name: people at work, families, shops, factories, goods, trucks, papers, money, machines. `videos/pictures/pictures.json` says what each shows. Use as many as you like: they cost nothing.
- **When two videos of a series need the same new picture,** it belongs in `videos/pictures/`: say so in your report.
- **Then three to six of your own** that this topic needs and nobody else has, described in `pictures.json` in the video's folder (see Pictures in the README for how). Make them earn their place: the scene that a viewer will remember the rule by. Say who is there, what they do, and with what, in one or two sentences and a few simple objects. No words, numbers, logos, or real people in them. We pay for one of each, so describe it well, and use a shared one whenever it shows the thing.
- **Until a picture is made, its place shows an empty frame.** In Antigravity sessions using a Gemini model, generate new pictures directly with the built-in Nano Banana model following Generated images in `AGENTS.md`. Otherwise, don't run `tools/pictures.py`: whoever runs the series sends them all in one batch.
- **People are bears,** brown, panda, or polar, and each person stays the same kind for the whole video. Choose them to fit the shared pictures you use: the tax preparer there is a panda with glasses and a green vest, the client a brown bear in a gray sweater, the banker, the judge, and the IRS examiner polar bears. Use at most three people. `"young": true` in `pictures.json` is for a picture with children in it.
- **Name the people in a picture.** When a slide introduces somebody by name beside their picture, put the name on the picture (`image mia 1:1 w=500 | @mi Mia`), not as a heading over the words beside it. `"heads": [[0.5, 0.05]]` says where the top of the head is: guess it, and it is set right once the picture is there. The places are shares of the picture itself. An `image` takes a name for each head in the list, in its order, from the left: `image couple 1:1 w=500 | @an Ann | @be Ben`.
- **Never a picture of what the voice does not talk about.** An illustration that only decorates is worse than white space. Never a chart or a page of text either: draw those.
- The shared pictures of one person (`student`, `painter`, `banker`, and so on) have their heads marked, so they can introduce somebody by name too.
- The same picture may come back in a video for the same person or thing, not for another.

## Real companies on a slide

- **The logo** goes on each board about the company: `logo uber` on the line under the title (see Companies' logos in the README). `videos/logos/` has the files. Courts, agencies, and universities have none.
- **Round a real company's figures,** as the voice says them: "$13 billion" on the slide, never "13,326" under "In millions". Write "billion" or "million" out in each cell (a table shows the word in gray, so the number stands out), and "Rounded, from ..." in the source line. Pick a rounding at which a table still adds up. Keep an exact figure only where the exact one is the point, such as a share price or an amount in a court's order.
- **Give the year:** of the sale, the filing, or the case ("In California, 2000 to 2007").
- **Say where a quote and a figure are from:** the filing or release and its date, or the court and the year, in a `small` line: "WeWork's Form 10-Q for the second quarter of 2023, filed August 8, 2023". A quote is word for word.

## Drawings with rules of their own

- **Something on its way** (goods on a truck, a payment, a message between two parties) uses `<road y="80" from="170" to="1510" around="840" data-at="cue" />` in an `svg`: moving chevrons at the middle of the icons, with room around what stands on the road. FAR 4.1, scenes `hook` and `buy`, is the model. Icons on a road are about 72 across, with labels in 32px gray. When a board has two roads, each heading sits close to its own, with a `<wave>` between the two.
- **A building with things in it** (a warehouse, a shop) is `<building ... />` in an `svg`: a plain gray shape with a roof, never an outline. What is inside keeps one size in every building on the board. FAR 10.10 is the model.
- **Steps in an order** use `<trail>` in an `svg`, with an `<icon>` over each stop and a line for each word of its label. Dates use `timeline`. No long thin arrows across a board: for a direction, `<arrow>`. AUD 7.2, scene `chain`, is the model. Nothing else may touch or sit close to the trail.
- **A drawn paper** keeps at least 28px above and 36px below each pair of skeleton lines.
- **Made-up web and email addresses** end in `.example`.
- **What the build does not warn about:** `(hl)` does nothing on a `list` or `buckets` line, or as `(hl@cue)` inside a table's cell (use `__@cue words__`). An unknown word in a `stack` row prints as text. A chart's `xt` labels split at commas. `flow` runs only down the page. `columns` cannot go below zero. In an `svg`, `hl` works on a whole `<text>`, not on a `<tspan>`. `columns` takes plain numbers only, with the unit in its legend: it draws no bar for "$12.3 billion", and says nothing. With five columns or more, use `bare lines=2` if the build calls the last amounts too wide. A `timeline` needs `pad=0` for its spans to line up with its year bands. Break the line before an opening quotation mark that a mark follows, or it can stay behind alone. A quotation mark right before or after a highlight is half covered, so write it inside: `"She __@a1 said no"__`, not `"She __@a1 said no__"`.

## Long worked cases

A few videos in each section take one case through several rules in a row: a tax return, a set of working papers, a bond from issue to payoff. They were simulations until January 2027. Now they are lessons like the others, on a case of their own.

- **A case that belongs to the video,** with its own bear company and its own round numbers, never the facts of a simulation or a question on the site. A viewer who meets that one later should find it new.
- **Teach the order of the work.** Open with what the finished thing looks like and why the steps go in that order, then take one step at a time: what you need for it, where it comes from, the computation, and what it feeds.
- **The papers are drawn,** as a `doc`, a `table`, or a `statement`, with the line that matters marked. No picture of the exam's screen, and nothing about tabs, exhibits, or how a task is scored.
- **End on the finished thing,** with each figure traced back to its step, and the one or two places where people slip.

## How to work

- Write `videos/<section>/<folder>/script.md` over the old one, and `pictures.json` beside it. The front matter has `number`, `title`, `subtitle`, and `bear`, then `voice: Rob` and `spoken: shine`. The title stays as `list.json` has it.
- Then run `.venv/bin/python videos/tools/check.py <section>/<folder>`. It builds a draft (which costs nothing), saves contact sheets, and lists what to fix (`FIX`) and what to look at (`look`). It takes about 15 seconds. Give it one video at a time when others share the machine.
- **Look at every sheet** after each round, and judge it as a viewer: clear at a glance, plain, even, with room. Fix and build again. Two or three rounds is usual. "Small text" is fine only for a schedule or a long table. A `look` line you decided to leave is fine: they are advice.
- Read the narration once from top to bottom as speech, and check it once more against the chapter.
- Touch only your own videos' folders. The kit, `build.mjs`, `narrate.py`, the README, the lists, the shared pictures, and the logos belong to whoever runs the series: when one of them stands in your way, say so in your report. In the chapters of your own videos, add what the video brings (see The content), and change nothing else. Don't commit.
- Never voice a video or render one. A script is checked by somebody else first, since a changed word is paid for twice.
- The commonest `FIX`: a cue on the screen that the same scene's narration does not have. Every `@cue` needs its `[cue]`.
- **`bear:` stays the one that the script has now.** They were spread over the section, so that neighbors differ.
- **A real case belongs to one video.** Use those under your video's own number in `cases.md`. When one fits a neighbor's better, say so in your report.

## What to report

Under 250 words in all: which videos are done, what you added to which chapter, anything in a chapter that looks wrong (file and line), anything you were unsure of, and anything the kit couldn't do. Nothing about what went well.

# Checking

Someone else wrote these scripts. A wrong rule or number in a lesson costs a candidate points, and voicing costs money, so your job is to find what is wrong, not to confirm that it is fine.

Read first: the brief above (what the writers were asked for, and the owner's choices), `videos/README.md` (the format), one of the pilots, and in `AGENTS.md` "Characters that read as AI-written" and "Writing Style".

For each video, read `videos/<section>/<folder>/script.md` in full, the parts of the chapter it teaches (its `sources` in `videos/<section>/list.json`), and its cases in `videos/<section>/cases.md`.

1. **Every rule, term, classification, date, and threshold,** in the narration and on the screens, against the chapter's own words. A claim that the chapter does not make is a finding too: cut it, or keep it only if it is plainly true and useful, and say so.
2. **Every number.** Recompute them from the facts with a program of your own, without looking at the writer's working. Schedules foot, drawings match their values, and a figure is the same everywhere it shows.
3. **Every real case,** against `cases.md`: the facts, the years, the words of a quotation, and its "Careful" line. A fact about a real company that is not there comes out, unless you open its source yourself.
4. **The narration as speech,** from top to bottom, as someone who doesn't know the topic and learned English later. Is anything unclear, assumed before it is taught, said twice, or padded? Is it saying one thing while the screen shows another? Does it read a slide aloud? Would a phrase sound odd out loud?
5. **The pace.** Nobody can read and listen at once. A slide stays up long enough to take in every word on it, at about two words a second, and the marks come one at a time, each on what the voice is saying. Look for a slide that is gone in a few seconds, a run of cues inside one breath, a computation said faster than a person could follow it, and a stretch of more than 8 seconds where nothing moves.
6. **Questions.** No multiple-choice question, simulation, countdown, or "Stop the video" (see The shape of a video).
7. **The slides.** Run `.venv/bin/python videos/tools/check.py <section>/<folder>`, and look at every sheet. Look for text that crowds, collides, or wraps badly, boards too full or mostly empty, a drawing whose parts don't match what is said, green on more than one idea, a label too close to a line, a stretch where the voice explains what no slide shows, and a slide with no mark while the voice talks on.
8. **The pictures,** which are there by now. Does each show what the voice is talking about, and is it right? A bad one: bent or missing parts, the wrong bear, words or numbers in it, something the description did not ask for that misleads. List those with what is wrong and a better description, change the description in `pictures.json`, and don't ask for new ones yourself. Set each `heads` point where a name is on a picture: the arrow should point at the top of the head, between the ears.
9. **The chapter.** Everything that the video teaches or shows is in its chapter too, the real cases with their headings and sources included, and what was added there is right, reads like the rest of the chapter, and says more than the video does.
10. **Overlap.** Skim the neighbors: does it repeat a neighbor's lesson at length, contradict it, or use something that no earlier video teaches? Does the outro describe the next video truly?

Fix what is wrong yourself, with the smallest change that does it, and check again until there are no `FIX` lines and the sheets look right. Leave matters of taste. Don't rewrite a video or change its example. Touch only the folders of the videos you were given and what was added to their chapters, and don't commit.

Report once, in under 250 words: for each video, `no change` or what was wrong and what you changed (the errors of fact first), then the pictures to make again, then anything you weren't sure of, and anything in a chapter that looks wrong (file and line).
