# Starting ISC and TCP in new sessions

How to write the rest of the ISC and TCP videos in Claude Code sessions of their own, while the first session finishes REG and BAR. Take this page out once both sections are written.

| | ISC | TCP |
|---|---:|---:|
| Videos in the series | 78 | 79 |
| Written and checked | 5 (2.2, 5.2, 9.3, 9.4, 11.8) | 5 (1.1, 5.4, 9.3, 12.2, 12.3) |
| Still to write | 73 | 74 |
| Planned length | 12.1 hours | 12.4 hours |

## What to do

1. Start one session for ISC and one for TCP, in the same environment as the first. Pick `claude/ecstatic-volta-kj35v2` as the branch to start from: the videos are not on `main` until [pull request 99](https://github.com/cpabear/cpabear/pull/99) is merged. The prompts also handle a session that started from `main`.
2. Paste the prompt for its section, below.
3. Look at the first unit's sheets before it goes on. That is the cheapest time to change something.

## The prompt for ISC

```text
Write the rest of the ISC video series for CPA Bear: 73 scripts, in videos/isc.

Set up:
- If videos/WRITING.md does not exist, run: git fetch origin claude/ecstatic-volta-kj35v2 && git merge FETCH_HEAD
- Read videos/KICKOFF.md, videos/README.md, and videos/WRITING.md in full, then videos/isc/plan.md. Follow the setup steps in KICKOFF.md.

Then work unit by unit, in the order of videos/isc/list.json:
- Use subagents: one writer for each unit, and a different one to check it afterward. Give each the brief in videos/WRITING.md. Run at most 6 at a time.
- Look at every video's contact sheets yourself before you call a unit done.
- After unit 1, send me its sheets and wait for my answer. After that, keep going without asking.
- Commit and push after every unit, and keep a list of what is written and checked in videos/isc/progress.md.

Limits:
- Write in videos/isc only. Another session owns the kit, build.mjs, narrate.py, the README, WRITING.md, PROGRESS.md, and the other sections. If one of them stands in your way, tell me.
- Drafts only: never run narrate.py without --draft. The voice comes later, all at once.
- Explain an attack only as far as a CPA needs to recognize it and choose a control, never as steps someone could follow.
```

## The prompt for TCP

```text
Write the rest of the TCP video series for CPA Bear: 74 scripts, in videos/tcp.

Set up:
- If videos/WRITING.md does not exist, run: git fetch origin claude/ecstatic-volta-kj35v2 && git merge FETCH_HEAD
- Read videos/KICKOFF.md, videos/README.md, and videos/WRITING.md in full, then videos/tcp/plan.md. Follow the setup steps in KICKOFF.md.

Then work unit by unit, in the order of videos/tcp/list.json:
- Use subagents: one writer for each unit, and a different one to check it afterward. Give each the brief in videos/WRITING.md. Run at most 6 at a time.
- Look at every video's contact sheets yourself before you call a unit done.
- After unit 1, send me its sheets and wait for my answer. After that, keep going without asking.
- Commit and push after every unit, and keep a list of what is written and checked in videos/tcp/progress.md.

Limits:
- Write in videos/tcp only. Another session owns the kit, build.mjs, narrate.py, the README, WRITING.md, PROGRESS.md, and the other sections. If one of them stands in your way, tell me.
- Drafts only: never run narrate.py without --draft. The voice comes later, all at once.
- REG teaches the basics first. Say in one sentence what REG taught, then go on from there.
```

## Setting up a session

Run these from the repository's root. A draft needs no API key.

```bash
npm ci
```

```bash
python3 -m venv .venv && .venv/bin/pip install -r videos/requirements.txt
```

```bash
mkdir -p ~/.cache/cpabear-videos && curl -L -o ~/.cache/cpabear-videos/gsap.min.js https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js
```

Then try a finished video. It should say `READY`, and name two contact sheets to look at:

```bash
.venv/bin/python videos/tools/check.py isc/2-2-backup-types-restore-thursday
```

The simulation videos also need the built site (`npm run build`), since their screenshot comes from it.

## What is left, by unit

**ISC**

| Unit | To write | Numbers | Simulations |
|---|---:|---|---|
| 0. Start here | 1 | 0.1 |  |
| 1. Infrastructure, the cloud, and ERP systems | 6 | 1.1, 1.2, 1.3, 1.4, 1.5, 1.6 |  |
| 2. Availability | 4 | 2.1, 2.3, 2.4, 2.5 | 2.5 |
| 3. Change management | 5 | 3.1, 3.2, 3.3, 3.4, 3.5 |  |
| 4. Data and databases | 4 | 4.1, 4.2, 4.3, 4.4 |  |
| 5. SQL and combined data | 4 | 5.1, 5.3, 5.4, 5.5 | 5.5 |
| 6. Business processes | 4 | 6.1, 6.2, 6.3, 6.4 |  |
| 7. Laws and frameworks | 6 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6 |  |
| 8. Threats and attacks | 5 | 8.1, 8.2, 8.3, 8.4, 8.5 |  |
| 9. Defenses, and how to test them | 8 | 9.1, 9.2, 9.5, 9.6, 9.7, 9.8, 9.9, 9.10 |  |
| 10. Confidentiality, privacy, and incident response | 9 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9 | 10.9 |
| 11. Planning a SOC engagement | 8 | 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.9 |  |
| 12. Testing and reporting in a SOC engagement | 9 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9 | 12.9 |

**TCP**

| Unit | To write | Numbers | Simulations |
|---|---:|---|---|
| 0. Start here | 1 | 0.1 |  |
| 1. Pay in stock, children, and work abroad | 5 | 1.2, 1.3, 1.4, 1.5, 1.6 |  |
| 2. Year-end planning for individuals | 9 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9 | 2.6 |
| 3. Loss limits | 5 | 3.1, 3.2, 3.3, 3.4, 3.5 |  |
| 4. Gifts and family finances | 7 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7 |  |
| 5. C corporations and their shareholders | 7 | 5.1, 5.2, 5.3, 5.5, 5.6, 5.7, 5.8 |  |
| 6. Groups and borders | 6 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6 | 6.3 |
| 7. Owners of S corporations and partnerships | 8 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8 |  |
| 8. Trusts and exempt organizations | 5 | 8.1, 8.2, 8.3, 8.4, 8.5 | 8.3 |
| 9. Choosing, forming, and closing an entity | 3 | 9.1, 9.2, 9.4 | 9.4 |
| 10. Planning for companies and their owners | 8 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8 | 10.2 |
| 11. Exchanges and conversions | 4 | 11.1, 11.2, 11.3, 11.4 |  |
| 12. Character of gain, and related parties | 6 | 12.1, 12.4, 12.5, 12.6, 12.7, 12.8 |  |

## What the first 300 scripts taught

- **Give a writer one unit,** about 5 to 9 videos. It then keeps one company's facts straight from video to video.
- **The check by somebody else finds real mistakes** in nearly every unit: a heading that is true only of one method, a total that does not match its column, a case that contradicts the opening question. Do not skip it, and do not let the writer do it.
- **The sheets matter as much as the words.** The owner's changes have nearly all been about the screens: too much text, too little room around things, too many colors or sizes, gray that is too faint. WRITING.md has every one of those decisions.
- **Short questions.** Each video stops for the question in `list.json`. When a shorter one in the same chapter tests the same point, note it for the owner rather than changing the list.
- **When a chapter looks wrong,** plan around the point and list it, with its file and line. Do not edit the chapter.
- **One image placeholder** in most videos. The owner adds the pictures later.

## Notes on particular videos

- **ISC 9.4** (written) needs a link to the Government Accountability Office's report, https://www.gao.gov/products/gao-18-559, in its description when it is published.
- **TCP 1.1** (written) runs 10.4 minutes, a little long.
- **Real cases** are listed in each `plan.md` with their sources. Say only what the source says.
- **Easiest to cut** if a section runs long: ISC 9.8, 10.3, 1.3, 11.9, and 12.5, and TCP 10.8, 5.2, 10.3, and 1.5.
- **Words to listen for** once they are voiced: Equifax, Telnet, cleartext, DMZ, "unrecaptured", and people's names.

## Bringing the work back

Each session opens its own pull request. While pull request 99 is open, point theirs at its branch (`claude/ecstatic-volta-kj35v2`) rather than at `main`, so that they show their own videos alone. Each session writes only in its own section's folder, so the branches should merge without conflicts. The voice and the renders follow once the scripts are in one place.
