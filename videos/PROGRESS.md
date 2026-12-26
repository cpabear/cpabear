# Where the series stands

As of December 26, 2026. All 561 scripts are written and checked, and what is left is the voice.

In the current design, 503 videos are rendered: 138 with the voice and 365 silent, with captions. The other 58 (the FAR videos under "Voice again", and AUD 5.2 and 7.2) are not, since the recordings they have say the old words.

| Section | Scripts | Voiced | Never voiced | Voice again | Credits, about |
|---|---:|---:|---:|---:|---:|
| FAR | 112 | 112 | None | 56 | 12,000 |
| AUD | 98 | 64 | 34 | 3 | 52,000 |
| REG | 100 | 5 | 95 | None | 146,000 |
| BAR | 94 | 5 | 89 | None | 139,000 |
| ISC | 78 | 5 | 73 | None | 107,000 |
| TCP | 79 | 5 | 74 | None | 116,000 |
| **All** | **561** | **196** | **365** | **59** | **573,000** |

The credits are estimates, at what was charged in December 2026: about 0.22 a character, or 1,500 a video. Until a video is voiced, it is rendered silent, with its captions turned on.

## ISC gets another voice: Voxtral's Rob

All 78 ISC videos are to be voiced with Mistral's Voxtral Mini TTS 3.1, including the five that have the ElevenLabs voice (2.2, 5.2, 9.3, 9.4, 11.8), so the section has one narrator. The other sections keep Lauren unless this list says otherwise.

- **Settings.** Model `voxtral-mini-tts-3-1`, preset voice Rob (American English), expressiveness 2 (the default in Mistral's Studio), with realtime off. The key is in `MISTRAL_API_KEY`. The model is in public preview, so it can change without notice: voice the section over a day or two, not weeks.
- **Request.** `POST https://api.mistral.ai/v1/audio/speech` with `model`, `input` (the words), `voice_id` (Rob is `voice_485`), `expressiveness`, `language` (`en`), and `response_format` (`wav`, `flac`, or `mp3`). It answers with JSON whose `audio_data` is the sound in base64, mono at 24 kHz. This is from [the documentation](https://docs.mistral.ai/studio/audio/text-to-speech) on December 26, 2026, whose examples still name `voxtral-mini-tts-3-0`, and has not been tried. It gives no longest text, no way to carry the tone from one request to the next, and no rule for reading numbers, so keep sending words from `say()`.
- **Cost.** The section is 1,061 passages and 521,618 characters, the longest 1,266: $6.78 at $13 per million characters, or about $8.50 with a quarter more for retakes. Mistral does not say in an answer what it charged, so count the characters sent.
- **To write first.** `narrate.py` knows only ElevenLabs. Add Voxtral beside it, for ISC alone, and leave the ElevenLabs settings and the key of its cache (`Voice.file`) as they are, or every recording already paid for would be voiced again. Keep Rob's recordings the same way, in files of their own with the sound at 48 kHz and a start and an end for each character, so that `tools/voices.py` can save them.
- **Save the recordings.** After each batch, save them to [cpabear/narration](https://github.com/cpabear/narration), as the [README](README.md#keep-the-recordings) says.
- **Timing.** ElevenLabs returns when each character is said, and the screens and captions depend on it. Mistral's documentation mentions no such times for speech, and its transcription gives none for words. Find them from the audio instead, with faster-whisper's word times matched to the script's words, as `tools/listen.py` does. In two ElevenLabs videos checked that way, half the cues came within 0.1 to 0.13 seconds of ElevenLabs's own times, and the worst was 1.4 seconds off, so look at the cues that match poorly.
- **Pronunciation.** [PRONUNCIATION.md](PRONUNCIATION.md) says how every name and acronym should sound. The respellings in `SPOKEN` were chosen for Lauren, so try them on Rob before the whole section, with {SOC 2|sock two} and the like from the scripts. Voxtral also takes `phoneme_hints`, a word's sounds from a fixed list.
- **Disclosure.** Mistral's terms say its speech may not be passed off as a person's, so say wherever the videos are published that the voice is generated.

## Voice again: 59 videos, about 13,000 credits

The reviews changed words in these after they were voiced, so their recordings and their `captions.srt` say the old ones. Start here: they are cheap, and FAR is finished once they are done.

- **FAR (56):** 0.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.4, 2.5, 2.7, 2.8, 2.10, 2.12, 3.3, 3.5, 3.6, 4.3, 4.6, 5.3, 6.1, 6.2, 6.4, 7.2, 7.3, 7.5, 8.4, 8.6, 9.6, 10.3, 10.4, 10.6, 10.8, 11.3, 11.4, 11.5, 11.6, 12.1, 12.5, 12.6, 12.8, 13.2, 13.3, 13.4, 14.3, 14.4, 15.4, 15.6, 15.7, 15.8, 16.1, 16.2, 16.3, 16.4, 16.5, 16.6, 16.7, 16.8
- **AUD (3):** 0.1 (the voice spells out "A-U-D"; it is one word), 5.2, 7.2

Only the passages that changed are voiced, which is why it costs so little. That holds where the earlier recordings are kept (`~/.cache/cpabear-videos/voiced`). On a new machine, bring them back first from [cpabear/narration](https://github.com/cpabear/narration), as the [README](README.md#keep-the-recordings) says. Without them, these 59 cost about 92,000 credits.

```bash
for n in 0-1 1-2 1-3 1-4 1-5 2-1 2-4 2-5 2-7 2-8 2-10 2-12 3-3 3-5 3-6 4-3 4-6 5-3 6-1 6-2 6-4 7-2 7-3 7-5 8-4 8-6 9-6 10-3 10-4 10-6 10-8 11-3 11-4 11-5 11-6 12-1 12-5 12-6 12-8 13-2 13-3 13-4 14-3 14-4 15-4 15-6 15-7 15-8 16-1 16-2 16-3 16-4 16-5 16-6 16-7 16-8; do .venv/bin/python videos/narrate.py videos/far/$n-*/ || break; done
```

```bash
for n in 0-1 5-2 7-2; do .venv/bin/python videos/narrate.py videos/aud/$n-*/ || break; done
```

## Never voiced: 365 videos, about 559,000 credits

A video that has been voiced has a `captions.srt` beside its `script.md`, and one that never was does not. This lists them, and it stays right when the tables below do not. Run it from the repository's root:

```bash
for d in $(ls -dv videos/{far,aud,reg,bar,isc,tcp}/*/); do [ -f "$d/captions.srt" ] || echo "$d"; done
```

### AUD: 34 videos, about 51,000 credits

| Unit | To voice | Videos | Credits |
|---|---:|---|---:|
| 9. Sampling | 4 of 5 | 9.1, 9.2, 9.3, 9.5 | 6,300 |
| 10. Cash, investments, revenue, and inventory | 6 of 7 | 10.1, 10.3, 10.4, 10.5, 10.6, 10.7 | 8,700 |
| 12. Finishing the audit | 7 of 7 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7 | 10,900 |
| 13. The auditor's report | 5 of 6 | 13.2, 13.3, 13.4, 13.5, 13.6 | 7,900 |
| 14. Other reporting | 4 of 4 | 14.1, 14.2, 14.3, 14.4 | 6,300 |
| 15. Reviews, attestation, and government audits | 8 of 8 | 15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 15.7, 15.8 | 11,400 |

### REG: 95 videos, about 146,000 credits

Check a fact in five of these before you voice them: 2.8 (what it says about the *Ultramares* case), 5.3 (the $31 million and the quotes), 6.4 and 8.5 (a bill, H.R. 10357, would bring digital assets under the wash sale rule), and 11.4 (whether the 1% floor lowers the 10% limit on a corporation's gifts, which the final instructions for the 2026 Form 1120 should say).

| Unit | To voice | Videos | Credits |
|---|---:|---|---:|
| 0. Start here | 1 of 1 | 0.1 | 1,600 |
| 1. Tax practice and the audit | 6 of 6 | 1.1, 1.2, 1.3, 1.4, 1.5, 1.6 | 8,800 |
| 2. Positions, penalties, and the accountant's liability | 9 of 9 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9 | 13,600 |
| 3. Agency, contracts, and sales of goods | 9 of 10 | 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.10 | 12,600 |
| 4. Debtors and creditors | 5 of 5 | 4.1, 4.2, 4.3, 4.4, 4.5 | 8,700 |
| 5. Federal rules and business structures | 6 of 6 | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 | 8,700 |
| 6. Basis, gains, and losses | 7 of 8 | 6.1, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8 | 10,600 |
| 7. Depreciation and amortization | 4 of 4 | 7.1, 7.2, 7.3, 7.4 | 7,000 |
| 8. Income and filing status | 9 of 9 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9 | 14,100 |
| 9. Deductions, K-1s, and loss limits | 9 of 9 | 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9 | 14,400 |
| 10. Tax, credits, and the finished return | 5 of 6 | 10.2, 10.3, 10.4, 10.5, 10.6 | 8,800 |
| 11. Book income and the C corporation | 6 of 8 | 11.1, 11.4, 11.5, 11.6, 11.7, 11.8 | 9,400 |
| 12. Partnerships and LLCs | 7 of 7 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7 | 10,800 |
| 13. S corporations | 8 of 8 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.7, 13.8 | 11,500 |
| 14. Exempt organizations and states | 4 of 4 | 14.1, 14.2, 14.3, 14.4 | 5,300 |

### BAR: 89 videos, about 139,000 credits

| Unit | To voice | Videos | Credits |
|---|---:|---|---:|
| 0. Start here | 1 of 1 | 0.1 | 1,400 |
| 1. Reading a company's results | 7 of 8 | 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8 | 10,200 |
| 2. What a product costs | 7 of 7 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7 | 11,100 |
| 3. Variances | 4 of 5 | 3.1, 3.3, 3.4, 3.5 | 6,900 |
| 4. Budgets, forecasts, and what-ifs | 6 of 6 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6 | 9,500 |
| 5. Raising money and spending it | 8 of 8 | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8 | 12,900 |
| 6. Risk, working capital, and the economy | 8 of 8 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8 | 12,000 |
| 7. Intangibles, software, and research | 5 of 5 | 7.1, 7.2, 7.3, 7.4, 7.5 | 8,200 |
| 8. Revenue contracts and stock compensation | 7 of 7 | 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7 | 10,300 |
| 9. Buying a business | 4 of 4 | 9.1, 9.2, 9.3, 9.4 | 6,200 |
| 10. Groups and foreign subsidiaries | 6 of 6 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6 | 9,700 |
| 11. Derivatives and leases | 7 of 9 | 11.1, 11.2, 11.3, 11.6, 11.7, 11.8, 11.9 | 11,200 |
| 12. Public companies and benefit plans | 4 of 4 | 12.1, 12.2, 12.3, 12.4 | 6,200 |
| 13. A government's statements | 7 of 8 | 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.8 | 10,700 |
| 14. A government's transactions | 8 of 8 | 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8 | 12,000 |

### ISC: 73 videos, about 107,000 credits

| Unit | To voice | Videos | Credits |
|---|---:|---|---:|
| 0. Start here | 1 of 1 | 0.1 | 1,600 |
| 1. Infrastructure, the cloud, and ERP systems | 6 of 6 | 1.1, 1.2, 1.3, 1.4, 1.5, 1.6 | 8,500 |
| 2. Availability | 4 of 5 | 2.1, 2.3, 2.4, 2.5 | 6,000 |
| 3. Change management | 5 of 5 | 3.1, 3.2, 3.3, 3.4, 3.5 | 7,200 |
| 4. Data and databases | 4 of 4 | 4.1, 4.2, 4.3, 4.4 | 5,900 |
| 5. SQL and combined data | 4 of 5 | 5.1, 5.3, 5.4, 5.5 | 6,200 |
| 6. Business processes | 4 of 4 | 6.1, 6.2, 6.3, 6.4 | 6,300 |
| 7. Laws and frameworks | 6 of 6 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6 | 9,300 |
| 8. Threats and attacks | 5 of 5 | 8.1, 8.2, 8.3, 8.4, 8.5 | 7,600 |
| 9. Defenses, and how to test them | 8 of 10 | 9.1, 9.2, 9.5, 9.6, 9.7, 9.8, 9.9, 9.10 | 10,800 |
| 10. Confidentiality, privacy, and incident response | 9 of 9 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9 | 13,000 |
| 11. Planning a SOC engagement | 8 of 9 | 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.9 | 11,000 |
| 12. Testing and reporting in a SOC engagement | 9 of 9 | 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9 | 13,300 |

### TCP: 74 videos, about 116,000 credits

Read the opening of 8.4 once before you voice it. It tells the story of *Bob Jones University v. United States*, a sensitive subject.

| Unit | To voice | Videos | Credits |
|---|---:|---|---:|
| 0. Start here | 1 of 1 | 0.1 | 1,400 |
| 1. Pay in stock, children, and work abroad | 5 of 6 | 1.2, 1.3, 1.4, 1.5, 1.6 | 8,200 |
| 2. Year-end planning for individuals | 9 of 9 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9 | 14,600 |
| 3. Loss limits | 5 of 5 | 3.1, 3.2, 3.3, 3.4, 3.5 | 7,700 |
| 4. Gifts and family finances | 7 of 7 | 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7 | 10,700 |
| 5. C corporations and their shareholders | 7 of 8 | 5.1, 5.2, 5.3, 5.5, 5.6, 5.7, 5.8 | 10,800 |
| 6. Groups and borders | 6 of 6 | 6.1, 6.2, 6.3, 6.4, 6.5, 6.6 | 9,700 |
| 7. Owners of S corporations and partnerships | 8 of 8 | 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8 | 12,000 |
| 8. Trusts and exempt organizations | 5 of 5 | 8.1, 8.2, 8.3, 8.4, 8.5 | 7,500 |
| 9. Choosing, forming, and closing an entity | 3 of 4 | 9.1, 9.2, 9.4 | 5,400 |
| 10. Planning for companies and their owners | 8 of 8 | 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8 | 13,200 |
| 11. Exchanges and conversions | 4 of 4 | 11.1, 11.2, 11.3, 11.4 | 6,000 |
| 12. Character of gain, and related parties | 6 of 8 | 12.1, 12.4, 12.5, 12.6, 12.7, 12.8 | 9,200 |

## How to voice them

1. Set up the tools and put the key in `ELEVENLABS_API_KEY`, as the [README](README.md) says, and read [PRONUNCIATION.md](PRONUNCIATION.md).
2. Make any changes to the words first, since a passage that changes later is paid for again. Pictures can come later: they do not change the voice.
3. Voice a section, in order (change `aud` to the one you want). `narrate.py` checks before each video that there are enough credits for it, at about twice what is usually charged, and this stops at the first video there are not enough for. Run it again later and it goes on from there:

   ```bash
   for d in $(ls -dv videos/aud/*/); do [ -f "$d/captions.srt" ] || .venv/bin/python videos/narrate.py "$d" || break; done
   ```

4. Listen to each one all the way through. Words to listen for: respondeat superior (REG 3.2), PTIN and Circular 230 (REG 1.1 to 1.3), MAD (BAR 4.4), JEDI (BAR 10.1), EDI (ISC 1.5), COVID (ISC 1.6), the queries' letters (ISC 5.5), and APT and STRIDE (ISC 8.5).
5. Render it again, since the voice changes its timing, and use that in place of the silent video.
6. Commit its `captions.srt`, and take its number out of the lists above.
