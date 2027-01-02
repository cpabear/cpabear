# Where the series stands

As of January 2, 2027. All 810 scripts are written and checked. What is left is the voice, and the new format for the older scripts in the three discipline sections.

**Wait before you voice any more.** The project's owner wants another format: begin with the topic rather than a made-up case, use real companies, more pictures and more depth, and leave out the question at the end. FAR 2.3, AUD 12.3, and REG 5.1 are the earlier pilot, voiced by Rob (see The next format in [WRITING.md](WRITING.md)). Fourteen videos are now voiced with MOSS-TTS-2.0-Pro-Preview across all six voices (`Brendon`, `Boyd`, `Reece`, `Gillian`, `Wren`, `Tegan`): AUD 11.5 and REG 7.2, plus the 12-video six-voice pilot (FAR 0.1, 1.4, 4.4, 7.10; AUD 0.1, 1.1, 1.8, 15.12; REG 0.1, 1.2, 1.9, 5.5). The owner has approved the new format for REG, FAR, and AUD. **All 147 REG scripts, all 174 FAR scripts, and all 184 AUD scripts are in it now,** each checked by a second reader and with its pictures, and 488 of them wait for a voice until the owner reviews the 12-video pilot. All 705 remaining unvoiced scripts (including the 53 new discipline expansion scripts, ISC 4.5, and the older BAR and TCP scripts) now have one of the six MOSS voices assigned in their front matter (one voice per video) and wait for the owner's word; the older BAR, ISC, and TCP scripts also wait for the owner's word on any rewrite before voicing. Every script that changes needs a new recording, so the counts below will change too.

**The end scenes no longer talk about cpabear.com.** On January 1, 2027, the project's owner asked for the narration about the chapter, its questions, and its simulations being free there to come out of every video, and for the end screen to stay as it is. In the videos that were voiced, it was cut out of the recordings at the pauses around it, so nothing was recorded again. The owner also asked that they don't all end on "See you there.", so about half now stop on what the next video holds, and the others say goodbye in 79 different ways. A video that was voiced could only keep its "See you there." (11 did) or lose it, since anything else has to be recorded. The counts of characters below are from before both, so they are about 1% high.

**No lesson stops for a practice question now.** On January 1, 2027, the project's owner asked for the questions to come out of the 231 older scripts that still ended with one (87 in BAR, 72 in ISC, and 72 in TCP), as they had from FAR, AUD, and REG. Each was two scenes of its own, `question` and `answer`, so nothing was recorded again: of the 79 that were voiced, only the captions were made again, and the videos are about a minute shorter. The recordings of those scenes are still in [cpabear/narration](https://github.com/cpabear/narration), and no video uses them. The credits below are counted without the questions. 118 of the 231 still have a "Stop the video" earlier on, over a short problem of their own. That goes when a script moves to the new format. `list.json` and the plans keep each video's question, for the practice videos to come.

**The series is to grow by 246 lessons.** All 246 are written: all 84 in AUD, all 62 in FAR, all 47 in REG, all 20 in BAR, all 13 in ISC, and all 20 in TCP. [TODO.md](../TODO.md) has the steps, with links to the plan and the list. One more is outside that plan: ISC 4.5, which teaches SQL from the beginning. The owner asked for it on January 1, 2027, since most candidates have never seen a query.

**FAR's and AUD's recordings by Lauren say the old scripts,** so don't add to them. They are kept in [cpabear/narration](https://github.com/cpabear/narration), and the review page keeps the videos made from them until the new ones are voiced.

In the current design, 503 videos were rendered before the rewrite: 213 with the voice and 290 silent, with captions. The 307 rewritten videos have only been built and checked since, so the renders of those show the old scripts. So have the 249 new ones: ISC 4.5, AUD 1.4 and 1.5, on assertions, the 61 core lessons of December 29 and 30, 2026, the 53 discipline lessons (20 in BAR, 13 in ISC, and 20 in TCP), and the 132 remaining core expansion lessons (28 REG, 40 FAR, and 64 AUD) of December 31, 2026. The AUD, FAR, and REG videos after the first 61 moved to later numbers; the 53 new discipline lessons and the 132 remaining core lessons were appended at the ends of their units without renumbering any existing video.

| Section | Scripts | Voiced | To voice | A few passages again | MOSS cost, about |
|---|---:|---:|---:|---:|---:|
| FAR | 174 | 5 | 169 | None | $4.10 |
| AUD | 184 | 6 | 178 | None | $4.50 |
| REG | 147 | 6 | 141 | None | $3.45 |
| BAR | 114 | 5 | 109 | None | $1.90 |
| ISC | 92 | 78 | 14 | None | $0.40 |
| TCP | 99 | 5 | 94 | None | $1.70 |
| **All** | **810** | **105** | **705** | **None** | **$16** |

All 705 remaining unvoiced scripts are assigned to the six MOSS voices (at about $3 per million characters, before any retakes). Until a video is voiced, it is rendered silent, with its captions turned on.

## When a video moves to the new format

Things in the older scripts that the pilots have since changed, to put right as each script is rewritten:

- **Charts:** about 60 have a line's label with no arrow to its line. Move the label (`at=`) so that it gets one, as BAR 6.3's do.
- **Captions:** the voice begins 2.85 seconds later, after the opening music, so each video's captions have to be made again (`narrate.py`, which needs no new recording).
- **Numbers of videos:** some 20 scripts say or show another video's number ("in video 5.4"). Name its topic instead.
- **Companies' names:** every slide gives a made-up company its full name (Grizzly Inc., not Grizzly), and a person who is introduced beside a picture has their name on it (see `WRITING.md`).

## To record again in the pilot

New words that the project's owner has asked for, to be recorded together, once they say so. Until then the script keeps the words that the recording says, since the captions and the timing come from it, and only the slide has the new ones. To record one: put the new words in the narration of `script.md`, keep its cues, run `narrate.py`, listen, copy the new recording to [cpabear/narration](https://github.com/cpabear/narration), and take the row out. The whole passage is recorded, not the sentence alone.

| Video | Scene | The voice says | Change to | Why | Cost, about |
|---|---|---|---|---|---:|
| FAR 2.3 | `qualify`, at `[six]` | There are six of those tests. In short, management has committed to a plan, the business is ready to sell and is being marketed at a fair price, and a sale within a year is probable. | There are six of those tests, and all six must be met. Management has committed to a plan, the business is ready to sell and is being marketed at a fair price, and a sale within a year is probable. The company is already looking for a buyer, and the plan isn't likely to change. Cue the fifth card at "looking for a buyer" and the sixth at "the plan isn't likely", in place of `@more+0.7` and `@more+1.8`. | All six tests must be met, and the voice names only four. It adds about 8 seconds | $0.01 |
| FAR 2.3 | `real`, at `[sli]` | Next to that, a $9 billion sale is a sliver, | Next to that, $9 billion is a very small amount, | "Sliver" is hard for a viewer who learned English later | $0.02 |
| AUD 12.3 | `kodak`, at `[ko]` | In August 2025, Kodak, the film and camera company, had $155 million in cash, and a lot of debt to deal with. | In August 2025, Kodak, the film and camera company, reported $155 million in cash, and it had a lot of debt to deal with. | That was its cash on June 30, as it reported in August. The slide says so already | $0.02 |

The three pilots also say some years as "two thousand twenty-three" rather than "twenty twenty-three" (`years: as recorded` in the README). That is right too, so it waits until those passages are recorded for another reason. REG 5.1's 1990 and 1997 were recorded again on December 28, 2026.

## ISC has another voice: Voxtral's Rob

All 78 ISC videos have Mistral's Voxtral Mini TTS 3.1, with its preset voice Rob, so the section has one narrator. That includes the five that once had the ElevenLabs voice. The other sections keep Lauren, except the pilot's three videos, whose scripts say `voice: Rob`.

- **Done.** All 78 are recorded, checked, and rendered.
- **How.** `narrate.py` picks the voice by the section (`voice_of`). Rob's settings, spellings, and sounds are `ROB_SETTINGS`, `ROB_SPOKEN`, and `ROB_SOUNDS` there, apart from Lauren's. Mistral sends no times with the voice, so [`align.py`](align.py) finds each word in the audio. On ElevenLabs recordings, half the words came within 0.04 seconds of the times it gave, and 19 in 20 within about 0.3.
- **Cost.** $13 per million characters in December 2026. The section is 1,061 passages and about 521,400 characters, and it cost $7.05 with the tests and retakes. `narrate.py` counts what it sends (in `~/.cache/cpabear-videos/voxtral-characters.txt`) and stops at `ASK_AT`, a little under $12: ask the project's owner before raising it.
- **Pace.** Rob is quicker than Lauren: 11.8 went from 8.7 to 7.4 minutes with the same words. Look at every screen again once a video is voiced.
- **The model is a public preview,** so it can change without notice. The section was voiced in one afternoon (December 26, 2026), so listen to a passage recorded later beside the ones around it.
- **Disclosure.** Mistral's terms say its speech may not be passed off as a person's, so say wherever the videos are published that the voice is generated.

## MOSS-TTS-2.0-Pro-Preview voices: Brendon, Boyd, Reece, Gillian, Wren, and Tegan

Fourteen videos are voiced with MOSS AI's `moss-tts-2.0-pro-preview-2026-12-15` snapshot across all six voices (`Brendon`, `Boyd`, `Reece`, `Gillian`, `Wren`, `Tegan`):

- **Earlier two-voice check:** AUD 11.5 (`Brendon`) and REG 7.2 (`Gillian`).
- **12-video six-voice pilot (2 per voice):** FAR 0.1 (`Brendon`), FAR 1.4 (`Reece`), FAR 4.4 (`Brendon`), FAR 7.10 (`Wren`), AUD 0.1 (`Gillian`), AUD 1.1 (`Boyd`), AUD 1.8 (`Wren`), AUD 15.12 (`Tegan`), REG 0.1 (`Boyd`), REG 1.2 (`Reece`), REG 1.9 (`Tegan`), and REG 5.5 (`Gillian`).

All 705 remaining unvoiced scripts are assigned one of the six MOSS voices (one voice per video, alternating male and female) so future updates on another TTS API blend in naturally.

- **How.** `narrate.py` selects `Moss` whenever a script names one of the six voices in `MOSS_VOICES` in its front matter, using `MOSS_TTS_API_KEY` (or `MOSS_API_KEY`). Requests use `language: "English"` and `text_normalization_mode: "basic"` so inline IPA and phonetic overrides (`MOSS_IPA` and case-sensitive `MOSS_IPA_EXACT`, with a leading space before a leading `/` so MOSS does not drop a leading IPA token) are preserved instead of rewritten. Like Voxtral, MOSS returns audio without word timestamps, so [`align.py`](align.py) aligns the decoded 48 kHz mono audio against the plain ASCII spoken text from `moss_says()` (which also fixes plural initialisms and MOSS-specific entries via `MOSS_SPOKEN`).
- **Cost.** About $3 per million characters (CNY 0.20 per 10,000 characters). `narrate.py` logs sent characters to `~/.cache/cpabear-videos/moss-characters.txt` and stops before `MOSS_ASK_AT` (4,000,000 characters, about $12).
- **Recordings.** All passages for the 14 MOSS-voiced videos are saved in [cpabear/narration](https://github.com/cpabear/narration).

## To voice: 705 videos, about $16 with MOSS

A video whose present words are voiced has a `captions.srt` beside its `script.md`, and one that waits does not. This lists them, and it stays right when the tables below do not. Run it from the repository's root:

```bash
for d in $(ls -dv videos/{far,aud,reg,bar,isc,tcp}/*/); do [ -f "$d/captions.srt" ] || echo "$d"; done
```

### FAR: 169 videos with MOSS, about 1,376,000 characters, or $4.10

Each unvoiced script names one of the six MOSS voices at its top, so `narrate.py` sends them to MOSS.

One of them tells a story that isn't over, so look it up again before you voice it: 7.4 (Masimo and Apple: both sides appealed in July 2026, and the video says that Masimo has recorded no gain).

| Unit | To voice | Videos | Characters |
|---|---:|---|---:|
| 1. Foundations | 7 of 8 | 1.1, 1.2, 1.3, 1.5, 1.6, 1.7, 1.8 | 57,900 |
| 2. The financial statements | 21 of 22 | 2.1, 2.2, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11, 2.12, 2.13, 2.14, 2.15, 2.16, 2.17, 2.18, 2.19, 2.20, 2.21, 2.22 | 175,400 |
| 3. Cash and receivables | 9 of 9 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9 | 74,300 |
| 4. Inventory | 6 of 7 | 4.1, 4.2, 4.3, 4.5, 4.6, 4.7 | 47,800 |
| 5. Property, plant, and equipment | 9 of 9 | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9 | 72,800 |
| 6. Investments and intangible assets | 11 of 11 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 6.10, 6.11 | 87,700 |
| 7. Current liabilities, warranties, and contingencies | 10 of 11 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 7.11 | 83,400 |
| 8. Notes and bonds payable | 9 of 9 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9 | 72,600 |
| 9. Equity and partnerships | 7 of 7 | 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7 | 57,000 |
| 10. Revenue | 16 of 16 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9, 10.10, 10.11, 10.12, 10.13, 10.14, 10.15, 10.16 | 132,000 |
| 11. Leases | 10 of 10 | 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.8, 11.9, 11.10 | 82,000 |
| 12. Income taxes | 11 of 11 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9, 12.10, 12.11 | 86,900 |
| 13. Accounting changes, subsequent events, and fair value | 9 of 9 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.7, 13.8, 13.9 | 74,400 |
| 14. Consolidation and foreign currency | 7 of 7 | 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7 | 59,600 |
| 15. Not-for-profits and governments | 14 of 14 | 15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 15.7, 15.8, 15.9, 15.10, 15.11, 15.12, 15.13, 15.14 | 118,000 |
| 16. Public companies, other bases, and ratios | 13 of 13 | 16.1, 16.2, 16.3, 16.4, 16.5, 16.6, 16.7, 16.8, 16.9, 16.10, 16.11, 16.12, 16.13 | 108,800 |

### AUD: 178 videos with MOSS, about 1,496,000 characters, or $4.50

Each unvoiced script names one of the six MOSS voices at its top, so `narrate.py` sends them to MOSS. The 61 that had Lauren's voice need a new recording too, since every script has new words.

| Unit | To voice | Videos | Characters |
|---|---:|---|---:|
| 1. Foundations | 6 of 8 | 1.2, 1.3, 1.4, 1.5, 1.6, 1.7 | 50,800 |
| 2. Ethics and independence | 14 of 14 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11, 2.12, 2.13, 2.14 | 118,900 |
| 3. Accepting, documenting, and communicating | 13 of 13 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10, 3.11, 3.12, 3.13 | 109,400 |
| 4. Planning and materiality | 9 of 9 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9 | 75,400 |
| 5. Risk, fraud, and the law | 13 of 13 | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 5.10, 5.11, 5.12, 5.13 | 114,500 |
| 6. Internal control | 20 of 20 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 6.10, 6.11, 6.12, 6.13, 6.14, 6.15, 6.16, 6.17, 6.18, 6.19, 6.20 | 167,900 |
| 7. Evidence and data | 11 of 11 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 7.10, 7.11 | 91,300 |
| 8. Tests, analytics, and confirmations | 16 of 16 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 8.10, 8.11, 8.12, 8.13, 8.14, 8.15, 8.16 | 135,600 |
| 9. Sampling | 9 of 9 | 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9 | 73,300 |
| 10. Cash, investments, revenue, and inventory | 10 of 10 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9, 10.10 | 85,100 |
| 11. Liabilities, estimates, and sensitive areas | 12 of 13 | 11.1, 11.2, 11.3, 11.4, 11.6, 11.7, 11.8, 11.9, 11.10, 11.11, 11.12, 11.13 | 102,700 |
| 12. Finishing the audit | 13 of 14 | 12.1, 12.2, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9, 12.10, 12.11, 12.12, 12.13, 12.14 | 109,400 |
| 13. The auditor's report | 10 of 10 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.7, 13.8, 13.9, 13.10 | 88,200 |
| 14. Other reporting | 8 of 8 | 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8 | 70,700 |
| 15. Reviews, attestation, and government audits | 14 of 15 | 15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 15.7, 15.8, 15.9, 15.10, 15.11, 15.13, 15.14, 15.15 | 116,900 |

### REG: 141 videos with MOSS, about 1,145,000 characters, or $3.45

Each unvoiced script names one of the six MOSS voices at its top, so `narrate.py` sends them to MOSS. Five of them had Lauren's voice until their scripts were rewritten: 3.11, 6.2, 10.1, 11.3, and 11.5.

Some of these tell a story that isn't over, so look it up again before you voice them: 1.7 (Coca-Cola's appeal, "still in court in June 2026"), 2.6 (FedEx, decided on December 7, 2026: whether the government asked again; and whether 3M went to the Supreme Court), 6.4 and 8.5 (whether a bill brought digital assets under the wash sale rule), 7.5 (whether the new form for amortization is final), 11.6 (whether the 1% floor lowers the 10% limit on a corporation's gifts, which the final instructions for the 2026 Form 1120 should say), and 12.6 (the Chicago Cubs case, which both sides appealed).

| Unit | To voice | Videos | Characters |
|---|---:|---|---:|
| 1. Tax practice and the audit | 9 of 11 | 1.1, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.10, 1.11 | 73,400 |
| 2. Positions, penalties, and the accountant's liability | 11 of 11 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11 | 91,300 |
| 3. Agency, contracts, and sales of goods | 15 of 15 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10, 3.11, 3.12, 3.13, 3.14, 3.15 | 121,700 |
| 4. Debtors and creditors | 6 of 6 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6 | 49,400 |
| 5. Federal rules and business structures | 6 of 8 | 5.2, 5.3, 5.4, 5.6, 5.7, 5.8 | 52,400 |
| 6. Basis, gains, and losses | 12 of 12 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 6.10, 6.11, 6.12 | 98,800 |
| 7. Depreciation and amortization | 6 of 7 | 7.1, 7.3, 7.4, 7.5, 7.6, 7.7 | 47,900 |
| 8. Income and filing status | 11 of 11 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 8.10, 8.11 | 88,700 |
| 9. Deductions, K-1s, and loss limits | 13 of 13 | 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 9.10, 9.11, 9.12, 9.13 | 107,100 |
| 10. Tax, credits, and the finished return | 11 of 11 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9, 10.10, 10.11 | 88,500 |
| 11. Book income and the C corporation | 12 of 12 | 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.8, 11.9, 11.10, 11.11, 11.12 | 98,300 |
| 12. Partnerships and LLCs | 12 of 12 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9, 12.10, 12.11, 12.12 | 100,300 |
| 13. S corporations | 11 of 11 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.7, 13.8, 13.9, 13.10, 13.11 | 89,500 |
| 14. Exempt organizations and states | 6 of 6 | 14.1, 14.2, 14.3, 14.4, 14.5, 14.6 | 51,000 |

### BAR: 109 videos with MOSS, about 636,000 characters, or $1.90 (89 older plus 20 new expansion lessons)

| Unit | To voice | Videos | Credits (old estimate) |
|---|---:|---|---:|
| 0. Start here | 1 of 1 | 0.1 | 1,400 |
| 1. Reading a company's results | 9 of 10 | 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 1.9, 1.10 | 8,800 (+2 new) |
| 2. What a product costs | 7 of 7 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7 | 9,600 |
| 3. Variances | 4 of 5 | 3.1, 3.3, 3.4, 3.5 | 6,000 |
| 4. Budgets, forecasts, and what-ifs | 7 of 7 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7 | 8,200 (+1 new) |
| 5. Raising money and spending it | 9 of 9 | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9 | 11,400 (+1 new) |
| 6. Risk, working capital, and the economy | 12 of 12 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 6.10, 6.11, 6.12 | 10,300 (+4 new) |
| 7. Intangibles, software, and research | 6 of 6 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6 | 7,300 (+1 new) |
| 8. Revenue contracts and stock compensation | 9 of 9 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9 | 9,000 (+2 new) |
| 9. Buying a business | 5 of 5 | 9.1, 9.2, 9.3, 9.4, 9.5 | 5,200 (+1 new) |
| 10. Groups and foreign subsidiaries | 6 of 6 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6 | 8,400 |
| 11. Derivatives and leases | 10 of 12 | 11.1, 11.2, 11.3, 11.6, 11.7, 11.8, 11.9, 11.10, 11.11, 11.12 | 9,800 (+3 new) |
| 12. Public companies and benefit plans | 6 of 6 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6 | 5,500 (+2 new) |
| 13. A government's statements | 9 of 10 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.8, 13.9, 13.10 | 9,400 (+2 new) |
| 14. A government's transactions | 9 of 9 | 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8, 14.9 | 10,300 (+1 new) |

### ISC: 14 new videos with MOSS, about 126,000 characters, or about $0.40

All 78 original ISC videos already have Rob's voice. The 13 expansion lessons and 4.5, below, are assigned to the six MOSS voices in the modern format and wait for voicing until the project's owner says so. When 4.5 is voiced, record the outro of 4.4 again too: its last sentence, about the first line being nearly the last one to run, describes 5.1, which used to come next.

| Unit | To voice | Videos | Characters |
|---|---:|---|---:|
| 1. Infrastructure, the cloud, and ERP systems | 2 of 8 | 1.7, 1.8 | 17,900 |
| 2. Availability | 1 of 6 | 2.6 | 8,900 |
| 3. Change management | 2 of 7 | 3.6, 3.7 | 18,400 |
| 4. Data and databases | 1 of 5 | 4.5 | 7,700 |
| 6. Business processes | 1 of 5 | 6.5 | 9,000 |
| 8. Threats and attacks | 1 of 6 | 8.6 | 9,900 |
| 9. Defenses, and how to test them | 3 of 13 | 9.11, 9.12, 9.13 | 27,300 |
| 10. Confidentiality, privacy, and incident response | 1 of 10 | 10.10 | 9,600 |
| 11. Planning a SOC engagement | 2 of 11 | 11.10, 11.11 | 18,700 |

### TCP: 94 videos with MOSS, about 568,000 characters, or $1.70 (74 legacy plus 20 new expansion scripts)

Read the opening of 8.4 once before you voice it. It tells the story of *Bob Jones University v. United States*, a sensitive subject. All 94 unvoiced TCP scripts (including the 20 expansion scripts `2.10`, `3.6`, `4.8` to `4.11`, `6.7`, `7.9` to `7.13`, `8.6`, `9.5`, `10.9` to `10.11`, and `12.9` to `12.11`) are now assigned to the six MOSS voices.

| Unit | To voice | Videos | Credits / Rob chars |
|---|---:|---|---:|
| 0. Start here | 1 of 1 | 0.1 | 1,400 |
| 1. Pay in stock, children, and work abroad | 5 of 6 | 1.2, 1.3, 1.4, 1.5, 1.6 | 7,000 |
| 2. Year-end planning for individuals | 10 of 10 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10 (Rob) | 13,000 + 8,200 Rob |
| 3. Loss limits | 6 of 6 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.6 (Rob) | 6,700 + 8,600 Rob |
| 4. Gifts and family finances | 11 of 11 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 4.10, 4.11 (4.8-4.11 Rob) | 9,300 + 35,200 Rob |
| 5. C corporations and their shareholders | 7 of 8 | 5.1, 5.2, 5.3, 5.5, 5.6, 5.7, 5.8 | 9,200 |
| 6. Groups and borders | 7 of 7 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7 (Rob) | 8,600 + 8,700 Rob |
| 7. Owners of S corporations and partnerships | 13 of 13 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 7.10, 7.11, 7.12, 7.13 (7.9-7.13 Rob) | 10,200 + 43,700 Rob |
| 8. Trusts and exempt organizations | 6 of 6 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6 (Rob) | 6,700 + 8,400 Rob |
| 9. Choosing, forming, and closing an entity | 4 of 5 | 9.1, 9.2, 9.4, 9.5 (Rob) | 4,900 + 8,600 Rob |
| 10. Planning for companies and their owners | 11 of 11 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9, 10.10, 10.11 (10.9-10.11 Rob) | 11,500 + 25,300 Rob |
| 11. Exchanges and conversions | 4 of 4 | 11.1, 11.2, 11.3, 11.4 | 5,000 |
| 12. Character of gain, and related parties | 9 of 11 | 12.1, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9, 12.10, 12.11 (12.9-12.11 Rob) | 7,800 + 25,900 Rob |

## How to voice them

1. Set up the tools and put the key in `ELEVENLABS_API_KEY` (for ISC and scripts with `voice: Rob`, `MISTRAL_API_KEY`; for scripts with a MOSS voice in `MOSS_VOICES`, `MOSS_TTS_API_KEY`), as the [README](README.md) says, and read [PRONUNCIATION.md](PRONUNCIATION.md).
2. Make any changes to the words first, since a passage that changes later is paid for again. Pictures can come later: they do not change the voice.
3. Voice a section, in order (change `aud` to the one you want). `narrate.py` checks before each video that there are enough credits for it, at about twice what is usually charged, and this stops at the first video there are not enough for. Run it again later and it goes on from there:

   ```bash
   for d in $(ls -dv videos/aud/*/); do [ -f "$d/captions.srt" ] || .venv/bin/python videos/narrate.py "$d" || break; done
   ```

4. Listen to each one all the way through. Words to listen for: respondeat superior (REG 3.2), PTIN and Circular 230 (REG 1.1 to 1.6), FinCEN and Bittner (REG 2.2), Cohan, Ultramares, Kovel, Valero, and Osborne where they come up in REG, NVIDIA (REG 11.10), Ferelith (REG 10.6), NFL and AARP (REG 14.1), MAD (BAR 4.4), and JEDI (BAR 10.1).
5. Render it again, since the voice changes its timing, and use that in place of the silent video.
6. Commit its `captions.srt`, and take its number out of the lists above.
