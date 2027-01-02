# Where the series stands

All 810 scripts are written, and all of them are in the format that [WRITING.md](WRITING.md) describes. In the first days of January 2027, each was proofread beside its slides and its chapter: whether it is easy to follow, holds no practice question or simulation, is right, gives each slide its time, and shows on the slide what the voice is saying.

**Wait before you voice any more.** The project's owner reviews the videos that are voiced first, and says when to go on.

105 videos were voiced before the proofreading, and most of them have new words in some passages. A video whose words changed has no `captions.srt`, so it counts as not voiced, and the review page keeps the copy it has until the new words are recorded. Its other passages keep their recordings, in [cpabear/narration](https://github.com/cpabear/narration), and `narrate.py` records only what changed.

| Section | Scripts | Voiced | New words in some passages | Never voiced | Characters to record | Cost, about |
|---|---:|---:|---:|---:|---:|---:|
| FAR | 174 | 0 | 5 | 169 | 1,420,700 | $4.29 |
| AUD | 184 | 1 | 5 | 178 | 1,503,000 | $4.53 |
| REG | 147 | 3 | 3 | 141 | 1,174,900 | $3.54 |
| BAR | 114 | 0 | 5 | 109 | 864,400 | $2.59 |
| ISC | 92 | 0 | 78 | 14 | 343,000 | $3.33 |
| TCP | 99 | 0 | 5 | 94 | 725,700 | $2.18 |
| **All** | **810** | **4** | **101** | **705** | **6,031,700** | **$20.45** |

The costs are at $3 per million characters for the six MOSS voices and $13 for Rob, before any retakes. Until a video is voiced, it is rendered silent, with its captions turned on.

## The voices

Every script names its voice at its top, as `voice: Brendon`, or has its section's: Rob in ISC, and Lauren in the five videos of BAR and the five of TCP that she recorded.

- **MOSS: Brendon, Boyd, Reece, Gillian, Wren, and Tegan.** One voice for a video, a man's and a woman's in turn. `narrate.py` calls `moss-tts-2.0-pro-preview-2026-12-15` with the key in `MOSS_TTS_API_KEY`. Requests use `text_normalization_mode: "basic"`, so the sounds written in `MOSS_IPA` and `MOSS_IPA_EXACT` are kept. It costs about $3 per million characters. `narrate.py` counts what it sends, in `~/.cache/cpabear-videos/moss-characters.txt`, and stops at `MOSS_ASK_AT` (4,000,000), which is less than all the scripts that wait: ask the project's owner before raising it.
- **Rob, for 78 ISC videos and the three pilots** (FAR 2.3, AUD 12.3, and REG 5.1). Mistral's Voxtral Mini TTS 3.1, with the key in `MISTRAL_API_KEY`, at $13 per million characters in December 2026. It stops at `ASK_AT`, a little under $12. The model is a public preview, so listen to a passage recorded later beside the ones around it.
- **Lauren** was ElevenLabs' voice for the first videos, with the key in `ELEVENLABS_API_KEY`. Her FAR and AUD recordings say the old scripts, so don't add to them. Before you record new passages for a BAR or TCP video of hers, ask the owner whether to voice the whole video with one of the six instead.
- **No times come with MOSS or Rob,** so [`align.py`](align.py) finds each word in the audio. The pace differs from a draft's, so look at every slide again once a video is voiced.
- **Say that the voice is generated** wherever the videos are published. Mistral's terms say its speech may not be passed off as a person's.

## To record again

The videos that were voiced and have new words. The scenes are the ones with a passage to record.

| Video | Voice | Passages | Scenes | Characters |
|---|---|---:|---|---:|
| FAR 0.1 | Brendon | 2 of 12 | `sims`, `score` | 1,758 |
| FAR 1.4 | Reece | 2 of 11 | `better`, `record` | 1,981 |
| FAR 2.3 | Rob | 2 of 14 | `qualify`, `real` | 2,480 |
| FAR 4.4 | Brendon | 1 of 11 | `each` | 281 |
| FAR 7.10 | Wren | 9 of 9 | All | 7,573 |
| AUD 0.1 | Gillian | 2 of 12 | `sims`, `score` | 1,822 |
| AUD 1.1 | Boyd | 2 of 14 | `sign`, `kinds` | 269 |
| AUD 1.8 | Wren | 10 of 10 | All | 7,896 |
| AUD 12.3 | Rob | 2 of 13 | `hook`, `kodak` | 1,756 |
| AUD 15.12 | Tegan | 3 of 10 | `hook`, `compile`, `recap` | 2,760 |
| REG 0.1 | Boyd | 2 of 12 | `sims`, `score` | 1,713 |
| REG 1.9 | Tegan | 10 of 10 | All | 7,552 |
| REG 5.1 | Rob | 3 of 13 | `four`, `duties` | 1,553 |
| BAR 1.7 | Lauren | 3 of 14 | `hook`, `share`, `mislead` | 861 |
| BAR 3.2 | Lauren | 5 of 14 | `hook`, `card`, `try`, `entry`, `half` | 1,810 |
| BAR 11.4 | Lauren | 4 of 13 | `hook`, `close`, `both`, `outro` | 1,297 |
| BAR 11.5 | Lauren | 14 of 14 | All | 7,825 |
| BAR 13.7 | Lauren | 8 of 17 | `hook`, `page`, `own`, `debt`, `taxes`, `none`, `village`, `outro` | 2,914 |
| ISC 0.1 | Rob | 6 of 15 | `hook`, `areas`, `sims`, `score`, `order`, `use` | 3,059 |
| ISC 1.1 | Rob | 5 of 15 | `hook`, `middle`, `logs`, `guard`, `recap` | 1,930 |
| ISC 1.2 | Rob | 5 of 14 | `hook`, `cloud`, `stairs`, `three`, `theirs` | 2,410 |
| ISC 1.3 | Rob | 5 of 14 | `hook`, `map`, `doors`, `shadow`, `coso` | 2,493 |
| ISC 1.4 | Rob | 5 of 14 | `hook`, `ais`, `batch`, `master`, `trail` | 2,192 |
| ISC 1.5 | Rob | 6 of 15 | `hook`, `edi`, `three`, `log`, `interface`, `copies` | 2,294 |
| ISC 1.6 | Rob | 7 of 14 | `hook`, `screen`, `batch`, `runs`, `output`, `outro` | 2,888 |
| ISC 2.1 | Rob | 7 of 19 | `hook`, `luck`, `mtd`, `sites`, `tests`, `try`, `recap` | 2,199 |
| ISC 2.2 | Rob | 7 of 19 | `hook`, `clock`, `try`, `limits` | 2,141 |
| ISC 2.3 | Rob | 7 of 16 | `hook`, `raid`, `away`, `days`, `knew` | 2,201 |
| ISC 2.4 | Rob | 7 of 15 | `nines`, `test`, `hours`, `ways`, `outro` | 1,940 |
| ISC 2.5 | Rob | 15 of 15 | All | 6,774 |
| ISC 3.1 | Rob | 6 of 19 | `hook`, `envs`, `accept`, `regress`, `review`, `audit` | 2,737 |
| ISC 3.2 | Rob | 4 of 18 | `rules`, `records`, `kind`, `trust` | 1,947 |
| ISC 3.3 | Rob | 6 of 17 | `hook`, `direct`, `parallel`, `pilot`, `which`, `fix` | 2,841 |
| ISC 3.4 | Rob | 8 of 15 | `hook`, `small`, `gates`, `sample`, `guard`, `test`, `knight`, `missing` | 3,995 |
| ISC 3.5 | Rob | 7 of 17 | `hook`, `setting`, `math`, `who`, `four`, `test`, `outro` | 2,646 |
| ISC 4.1 | Rob | 6 of 16 | `hook`, `two`, `load`, `pull`, `ask`, `snow` | 2,799 |
| ISC 4.2 | Rob | 7 of 15 | `hook`, `pair`, `rules`, `way`, `del`, `dup` | 3,042 |
| ISC 4.3 | Rob | 4 of 12 | `hook`, `first`, `second`, `try` | 2,259 |
| ISC 4.4 | Rob | 6 of 13 | `hook`, `dict`, `three`, `okay`, `outro` | 2,217 |
| ISC 5.1 | Rob | 4 of 14 | `total`, `try`, `mixed`, `blank` | 1,831 |
| ISC 5.2 | Rob | 3 of 13 | `hook`, `more`, `four` | 1,493 |
| ISC 5.3 | Rob | 2 of 10 | `dates`, `whole` | 1,561 |
| ISC 5.4 | Rob | 3 of 13 | `stack`, `find`, `outro` | 1,274 |
| ISC 5.5 | Rob | 12 of 12 | All | 6,969 |
| ISC 6.1 | Rob | 7 of 16 | `hook`, `shapes`, `logical`, `try`, `gate`, `recap` | 3,236 |
| ISC 6.2 | Rob | 4 of 15 | `hook`, `right`, `try`, `look` | 1,697 |
| ISC 6.3 | Rob | 5 of 17 | `hook`, `how`, `room`, `sort`, `try` | 1,506 |
| ISC 6.4 | Rob | 7 of 16 | `hook`, `years`, `controls`, `robot`, `try`, `outro` | 1,409 |
| ISC 7.1 | Rob | 6 of 17 | `hook`, `half`, `acct`, `rules`, `brch`, `recap` | 2,518 |
| ISC 7.2 | Rob | 10 of 21 | `hook`, `site`, `form`, `small`, `after`, `ask`, `code`, `roles`, `recap` | 2,735 |
| ISC 7.3 | Rob | 5 of 16 | `hook`, `contract`, `find`, `cant`, `prove` | 2,052 |
| ISC 7.4 | Rob | 6 of 18 | `hook`, `moved`, `profile`, `steps`, `tiers`, `answers` | 2,140 |
| ISC 7.5 | Rob | 5 of 17 | `hook`, `who`, `page`, `cis`, `match` | 1,755 |
| ISC 7.6 | Rob | 9 of 25 | `hook`, `two`, `who`, `six`, `three`, `seven`, `need`, `recap` | 3,064 |
| ISC 8.1 | Rob | 11 of 23 | `hook`, `signs`, `ways`, `evidence`, `doors`, `trap`, `recap` | 3,451 |
| ISC 8.2 | Rob | 6 of 17 | `hook`, `virus`, `sort`, `cry`, `scan`, `recap` | 1,861 |
| ISC 8.3 | Rob | 6 of 20 | `hook`, `case`, `session`, `recap` | 1,693 |
| ISC 8.4 | Rob | 7 of 18 | `hook`, `source`, `tracks`, `chain` | 2,452 |
| ISC 8.5 | Rob | 7 of 19 | `hook`, `real`, `three`, `recap`, `outro` | 1,496 |
| ISC 9.1 | Rob | 5 of 16 | `hook`, `rules`, `inside`, `kinds` | 2,612 |
| ISC 9.2 | Rob | 6 of 15 | `hook`, `zones`, `doors`, `ways`, `trust`, `outro` | 2,452 |
| ISC 9.3 | Rob | 13 of 13 | All | 9,331 |
| ISC 9.4 | Rob | 4 of 12 | `hook`, `layers`, `patch`, `after` | 2,937 |
| ISC 9.5 | Rob | 6 of 14 | `hook`, `correct`, `missing`, `sort`, `pairs` | 3,631 |
| ISC 9.6 | Rob | 3 of 13 | `hook`, `log`, `are` | 2,613 |
| ISC 9.7 | Rob | 4 of 14 | `hook`, `more`, `acl` | 2,055 |
| ISC 9.8 | Rob | 5 of 17 | `hook`, `old`, `own`, `again`, `test` | 2,261 |
| ISC 9.9 | Rob | 4 of 13 | `hook`, `walk`, `year`, `course` | 2,283 |
| ISC 9.10 | Rob | 4 of 16 | `hook`, `report`, `follow`, `outro` | 1,693 |
| ISC 10.1 | Rob | 7 of 17 | `hook`, `one`, `hash`, `try`, `fast`, `keys`, `recap` | 4,078 |
| ISC 10.2 | Rob | 7 of 16 | `hook`, `oneway`, `theft`, `names`, `build`, `check`, `recap` | 2,710 |
| ISC 10.3 | Rob | 7 of 13 | `hook`, `rule`, `tune`, `tries`, `saw`, `fix`, `around` | 3,549 |
| ISC 10.4 | Rob | 7 of 15 | `hook`, `collect`, `stages`, `hold`, `disk`, `proof` | 2,804 |
| ISC 10.5 | Rob | 8 of 16 | `hook`, `circles`, `calendar`, `jonas`, `which`, `show`, `no` | 3,171 |
| ISC 10.6 | Rob | 9 of 18 | `hook`, `costs`, `year`, `worth`, `better`, `less`, `rest`, `terms` | 4,228 |
| ISC 10.7 | Rob | 6 of 16 | `hook`, `gdpr`, `hipaa`, `three`, `vendor`, `earlier` | 1,866 |
| ISC 10.8 | Rob | 8 of 13 | `hook`, `funnel`, `level`, `plan`, `findings`, `tests`, `outro` | 4,076 |
| ISC 10.9 | Rob | 11 of 11 | All | 8,099 |
| ISC 11.1 | Rob | 8 of 18 | `hook`, `numbers`, `promises`, `whole`, `type`, `try`, `recap` | 1,967 |
| ISC 11.2 | Rob | 11 of 22 | `hook`, `promise`, `trunk`, `up`, `posted`, `books`, `try`, `recap` | 2,469 |
| ISC 11.3 | Rob | 7 of 16 | `hook`, `test`, `monitor`, `try`, `recap` | 2,156 |
| ISC 11.4 | Rob | 9 of 17 | `hook`, `wall`, `check`, `places`, `duty`, `payroll`, `try`, `recap` | 3,265 |
| ISC 11.5 | Rob | 6 of 16 | `hook`, `threats`, `terms`, `try`, `recap` | 1,623 |
| ISC 11.6 | Rob | 7 of 15 | `hook`, `line`, `two`, `letter`, `try`, `recap` | 1,856 |
| ISC 11.7 | Rob | 6 of 15 | `hook`, `desc`, `ways`, `guess`, `life`, `recap` | 3,065 |
| ISC 11.8 | Rob | 4 of 13 | `kinds`, `words`, `matter`, `refuse` | 1,991 |
| ISC 11.9 | Rob | 8 of 15 | `hook`, `try`, `ways`, `give`, `recap`, `outro` | 2,598 |
| ISC 12.1 | Rob | 16 of 21 | `hook`, `ask`, `scan`, `shapes`, `customer`, `neither`, `late`, `recap` | 6,107 |
| ISC 12.2 | Rob | 10 of 20 | `hook`, `pick`, `why`, `other`, `small` | 3,206 |
| ISC 12.3 | Rob | 4 of 15 | `hook`, `five`, `seq`, `full` | 1,490 |
| ISC 12.4 | Rob | 12 of 23 | `hook`, `control`, `plot`, `closer`, `cause`, `review`, `report`, `near` | 3,680 |
| ISC 12.5 | Rob | 9 of 18 | `hook`, `ticket`, `hold`, `result`, `design`, `copies` | 3,682 |
| ISC 12.6 | Rob | 10 of 21 | `hook`, `nights`, `control`, `test`, `result`, `letter`, `sort`, `yours` | 3,045 |
| ISC 12.7 | Rob | 11 of 19 | `hook`, `gates`, `point`, `two`, `three`, `clean`, `try`, `far`, `words` | 4,891 |
| ISC 12.8 | Rob | 11 of 19 | `hook`, `gap`, `opinion`, `readers`, `describe`, `tests`, `other`, `type`, `try`, `outro` | 4,629 |
| ISC 12.9 | Rob | 15 of 16 | `hook`, `whole`, `files`, `period`, `fence`, `rules`, `may`, `gate`, `fix`, `opinion`, `last`, `done`, `recap` | 8,425 |
| TCP 1.1 | Lauren | 2 of 13 | `early`, `label` | 964 |
| TCP 5.4 | Lauren | 1 of 11 | `owners` | 681 |
| TCP 9.3 | Lauren | 6 of 15 | `hook`, `limits`, `debt`, `try`, `solved`, `outro` | 1,521 |
| TCP 12.2 | Lauren | 7 of 14 | `hook`, `loss`, `gift`, `building`, `corp`, `outro` | 2,349 |
| TCP 12.3 | Lauren | 11 of 11 | All | 7,450 |

Some of these recordings say a year as "two thousand twenty-three" rather than "twenty twenty-three" (`years: as recorded`, in the [README](README.md)). That is right too, so it waits until a passage is recorded for another reason.

## Never voiced

A video whose present words are voiced has a `captions.srt` beside its `script.md`, and one that waits does not. This lists them all, the ones above included, from the repository's root:

```bash
for d in $(ls -dv videos/{far,aud,reg,bar,isc,tcp}/*/); do [ -f "$d/captions.srt" ] || echo "$d"; done
```

**Look these up again before you voice them,** since their stories aren't over:

- **FAR 7.4:** Masimo and Apple. Both sides appealed in July 2026, and the video says that Masimo has recorded no gain.
- **AUD 13.6:** whether the SEC has adopted its proposal of May 2026 to ask fewer companies for an audit of internal control.
- **REG 1.7:** Coca-Cola's appeal. **2.6:** FedEx, decided on December 7, 2026 (whether the government asked again), and whether 3M went to the Supreme Court. **6.4 and 8.5:** whether a bill brought digital assets under the wash sale rule. **7.5:** whether the new form for amortization is final. **8.4 and 8.11:** whether a bill changed the 90% limit on gambling losses. **11.6:** whether the 1% floor lowers the 10% limit on a corporation's gifts. **12.6:** the Chicago Cubs, whose case both sides appealed.
- **TCP 8.4** opens with *Bob Jones University v. United States*, a sensitive subject. Read its opening once before you voice it.

### FAR: 169 videos, about 1,407,000 characters, or $4.22

| Unit | To voice | Videos | Characters |
|---|---:|---|---:|
| 1. Foundations | 7 of 8 | 1.1, 1.2, 1.3, 1.5, 1.6, 1.7, 1.8 | 59,300 |
| 2. The financial statements | 21 of 22 | 2.1, 2.2, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11, 2.12, 2.13, 2.14, 2.15, 2.16, 2.17, 2.18, 2.19, 2.20, 2.21, 2.22 | 179,100 |
| 3. Cash and receivables | 9 of 9 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9 | 76,200 |
| 4. Inventory | 6 of 7 | 4.1, 4.2, 4.3, 4.5, 4.6, 4.7 | 49,300 |
| 5. Property, plant, and equipment | 9 of 9 | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9 | 73,700 |
| 6. Investments and intangibles | 11 of 11 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 6.10, 6.11 | 91,200 |
| 7. Payables, contingencies, and commitments | 10 of 11 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 7.11 | 85,100 |
| 8. Debt | 9 of 9 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9 | 74,700 |
| 9. Equity | 7 of 7 | 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7 | 58,600 |
| 10. Revenue from contracts | 16 of 16 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9, 10.10, 10.11, 10.12, 10.13, 10.14, 10.15, 10.16 | 129,600 |
| 11. Leases | 10 of 10 | 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.8, 11.9, 11.10 | 80,700 |
| 12. Income taxes | 11 of 11 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9, 12.10, 12.11 | 87,300 |
| 13. Changes, errors, later events, and fair value | 9 of 9 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.7, 13.8, 13.9 | 77,100 |
| 14. Consolidations and foreign currency | 7 of 7 | 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7 | 60,100 |
| 15. Not-for-profits and governments | 14 of 14 | 15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 15.7, 15.8, 15.9, 15.10, 15.11, 15.12, 15.13, 15.14 | 117,300 |
| 16. Public companies, other frameworks, and ratios | 13 of 13 | 16.1, 16.2, 16.3, 16.4, 16.5, 16.6, 16.7, 16.8, 16.9, 16.10, 16.11, 16.12, 16.13 | 107,200 |

### AUD: 178 videos, about 1,489,000 characters, or $4.47

| Unit | To voice | Videos | Characters |
|---|---:|---|---:|
| 1. Foundations | 6 of 8 | 1.2, 1.3, 1.4, 1.5, 1.6, 1.7 | 50,900 |
| 2. Ethics and independence | 14 of 14 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11, 2.12, 2.13, 2.14 | 118,200 |
| 3. Accepting, documenting, and communicating | 13 of 13 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10, 3.11, 3.12, 3.13 | 108,500 |
| 4. Planning and materiality | 9 of 9 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9 | 77,700 |
| 5. Risk, fraud, and the law | 13 of 13 | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 5.10, 5.11, 5.12, 5.13 | 105,800 |
| 6. Internal control | 20 of 20 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 6.10, 6.11, 6.12, 6.13, 6.14, 6.15, 6.16, 6.17, 6.18, 6.19, 6.20 | 166,000 |
| 7. Evidence and data | 11 of 11 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 7.10, 7.11 | 90,800 |
| 8. Tests, analytics, and confirmations | 16 of 16 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 8.10, 8.11, 8.12, 8.13, 8.14, 8.15, 8.16 | 132,800 |
| 9. Sampling | 9 of 9 | 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9 | 72,200 |
| 10. Cash, investments, revenue, and inventory | 10 of 10 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9, 10.10 | 86,600 |
| 11. Liabilities, estimates, and sensitive areas | 12 of 13 | 11.1, 11.2, 11.3, 11.4, 11.6, 11.7, 11.8, 11.9, 11.10, 11.11, 11.12, 11.13 | 98,800 |
| 12. Finishing the audit | 13 of 14 | 12.1, 12.2, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9, 12.10, 12.11, 12.12, 12.13, 12.14 | 109,600 |
| 13. The auditor's report | 10 of 10 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.7, 13.8, 13.9, 13.10 | 82,900 |
| 14. Other reporting | 8 of 8 | 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8 | 67,300 |
| 15. Reviews, attestation, and government audits | 14 of 15 | 15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 15.7, 15.8, 15.9, 15.10, 15.11, 15.13, 15.14, 15.15 | 120,600 |

### REG: 141 videos, about 1,164,000 characters, or $3.49

| Unit | To voice | Videos | Characters |
|---|---:|---|---:|
| 1. Tax practice and the audit | 9 of 11 | 1.1, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.10, 1.11 | 71,400 |
| 2. Positions, penalties, and the accountant's liability | 11 of 11 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11 | 91,400 |
| 3. Agency, contracts, and sales of goods | 15 of 15 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10, 3.11, 3.12, 3.13, 3.14, 3.15 | 124,400 |
| 4. Debtors and creditors | 6 of 6 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6 | 51,700 |
| 5. Federal rules and business structures | 6 of 8 | 5.2, 5.3, 5.4, 5.6, 5.7, 5.8 | 54,200 |
| 6. Basis, gains, and losses | 12 of 12 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 6.10, 6.11, 6.12 | 97,400 |
| 7. Depreciation and amortization | 6 of 7 | 7.1, 7.3, 7.4, 7.5, 7.6, 7.7 | 51,000 |
| 8. Income and filing status | 11 of 11 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 8.10, 8.11 | 90,400 |
| 9. Deductions, K-1s, and loss limits | 13 of 13 | 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 9.10, 9.11, 9.12, 9.13 | 105,500 |
| 10. Tax, credits, and the finished return | 11 of 11 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9, 10.10, 10.11 | 88,700 |
| 11. Book income and the C corporation | 12 of 12 | 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.8, 11.9, 11.10, 11.11, 11.12 | 98,700 |
| 12. Partnerships and LLCs | 12 of 12 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9, 12.10, 12.11, 12.12 | 101,100 |
| 13. S corporations | 11 of 11 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.7, 13.8, 13.9, 13.10, 13.11 | 88,500 |
| 14. Exempt organizations and states | 6 of 6 | 14.1, 14.2, 14.3, 14.4, 14.5, 14.6 | 49,800 |

### BAR: 109 videos, about 850,000 characters, or $2.55

| Unit | To voice | Videos | Characters |
|---|---:|---|---:|
| 0. Start here | 1 of 1 | 0.1 | 8,300 |
| 1. Reading a company's results | 9 of 10 | 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 1.9, 1.10 | 70,800 |
| 2. What a product costs | 7 of 7 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7 | 49,400 |
| 3. Variances | 4 of 5 | 3.1, 3.3, 3.4, 3.5 | 30,000 |
| 4. Budgets, forecasts, and what-ifs | 7 of 7 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7 | 53,900 |
| 5. Raising money and spending it | 9 of 9 | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9 | 69,900 |
| 6. Risk, working capital, and the economy | 12 of 12 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 6.10, 6.11, 6.12 | 94,400 |
| 7. Intangibles, software, and research | 6 of 6 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6 | 45,300 |
| 8. Revenue contracts and stock compensation | 9 of 9 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9 | 67,600 |
| 9. Buying a business | 5 of 5 | 9.1, 9.2, 9.3, 9.4, 9.5 | 36,100 |
| 10. Groups and foreign subsidiaries | 6 of 6 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6 | 49,200 |
| 11. Derivatives and leases | 10 of 12 | 11.1, 11.2, 11.3, 11.6, 11.7, 11.8, 11.9, 11.10, 11.11, 11.12 | 78,700 |
| 12. Public companies and benefit plans | 6 of 6 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6 | 48,400 |
| 13. A government's statements | 9 of 10 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.8, 13.9, 13.10 | 74,500 |
| 14. A government's transactions | 9 of 9 | 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8, 14.9 | 73,400 |

### ISC: 14 videos, about 113,000 characters, or $0.34

| Unit | To voice | Videos | Characters |
|---|---:|---|---:|
| 1. Infrastructure, the cloud, and ERP systems | 2 of 8 | 1.7, 1.8 | 17,300 |
| 2. Availability | 1 of 6 | 2.6 | 8,400 |
| 3. Change management | 2 of 7 | 3.6, 3.7 | 15,200 |
| 4. Data and databases | 1 of 5 | 4.5 | 7,800 |
| 6. Business processes | 1 of 5 | 6.5 | 8,200 |
| 8. Threats and attacks | 1 of 6 | 8.6 | 9,100 |
| 9. Defenses, and how to test them | 3 of 13 | 9.11, 9.12, 9.13 | 22,800 |
| 10. Confidentiality, privacy, and incident response | 1 of 10 | 10.10 | 8,100 |
| 11. Planning a SOC engagement | 2 of 11 | 11.10, 11.11 | 16,200 |

### TCP: 94 videos, about 713,000 characters, or $2.14

| Unit | To voice | Videos | Characters |
|---|---:|---|---:|
| 0. Start here | 1 of 1 | 0.1 | 8,500 |
| 1. Pay in stock, children, and work abroad | 5 of 6 | 1.2, 1.3, 1.4, 1.5, 1.6 | 37,700 |
| 2. Year-end planning for individuals | 10 of 10 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10 | 76,200 |
| 3. Loss limits | 6 of 6 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.6 | 43,400 |
| 4. Gifts and family finances | 11 of 11 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 4.10, 4.11 | 84,300 |
| 5. C corporations and their shareholders | 7 of 8 | 5.1, 5.2, 5.3, 5.5, 5.6, 5.7, 5.8 | 50,500 |
| 6. Groups and borders | 7 of 7 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7 | 53,200 |
| 7. Owners of S corporations and partnerships | 13 of 13 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 7.10, 7.11, 7.12, 7.13 | 95,500 |
| 8. Trusts and exempt organizations | 6 of 6 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6 | 45,400 |
| 9. Choosing, forming, and closing an entity | 4 of 5 | 9.1, 9.2, 9.4, 9.5 | 31,200 |
| 10. Planning for companies and their owners | 11 of 11 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9, 10.10, 10.11 | 85,200 |
| 11. Exchanges and conversions | 4 of 4 | 11.1, 11.2, 11.3, 11.4 | 32,000 |
| 12. Character of gain, and related parties | 9 of 11 | 12.1, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9, 12.10, 12.11 | 69,800 |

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
