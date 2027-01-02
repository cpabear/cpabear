# How names and acronyms are said

How the narration should say the names, acronyms, and words a voice gets wrong, for any voice from any company. Read it before you voice anything, and keep it up to date.

- **The rule.** Say each one as working accountants, auditors, and CPA candidates say it out loud. When you add one, look up how people say it: a dictionary, the organization itself, or people talking about it in a podcast or a lecture. Do not guess from the spelling, and mark what you could not confirm.
- **Where it takes effect.** `SPOKEN` in [`narrate.py`](narrate.py) respells a word for the voice everywhere, and `KNOWN` lists those it reads well by itself. For one place only, a script writes `{as written|as spoken}`. Captions always keep the written form. ISC's voice, Rob, has `ROB_SPOKEN` and `ROB_SOUNDS` for words that need their sounds written out (AUD, REG, columnar). MOSS voices (`Brendon`, `Boyd`, `Reece`, `Gillian`, `Wren`, `Tegan`) apply `MOSS_SPOKEN` and plural initialism fixes in `moss_says()`, then inline English IPA and phonetic overrides via `MOSS_IPA_EXACT` (case-sensitive, including `lie-foe`/`fye-foe` for `LIFO`/`FIFO`) and `MOSS_IPA` (case-insensitive) in `Moss.ipa()`, prepending a space when a passage starts with `/` so MOSS does not drop a leading IPA token.
- **Every voice is different.** A respelling that works for one voice may not work for the next. With a new voice, have it say every line of the tables below in a short sentence and listen, before it reads a section. The sound in the table is what matters, not the respelling.
- **Years.** A year is said in two parts: 1990 is "nineteen ninety" and 2023 "twenty twenty-three", but 2002 is "two thousand two". `narrate.py` writes them so. Until December 28, 2026, it missed a year with a comma after it, so some recordings say "two thousand twenty-three" there; their scripts have `years: as recorded`.
- **Letters.** Lauren reads "E R P" best with spaces, and Rob reads "ERP" best without: with spaces he takes twice as long, one letter at a time. Written together, he says some as words (PHI as "fee", DDoS as "days", "reg." as "regular"), so those have a spelling or sounds of their own. MOSS reads both spaced and solid letters cleanly (except solid `IT` as "it"), but misreads plural acronyms ending in `-As`/`-Is`/`-Es` (`CPAs` as "C-P-as"), so `moss_says()` spaces them with an apostrophe (`C P A's`).
- **A transcript does not catch this.** Speech recognition writes "AUD" whether the voice says one word or three letters, so `tools/listen.py` passes both. Cut the word out by itself and listen to it, or look at its spectrogram.

How sure each one is: **Heard** means real people said it that way in the recordings below. **Published** means a dictionary or another source states it. **Usual** means it is common usage, with no source found.

## The exam's sections

| Written | Said | Sure? |
|---|---|---|
| FAR | "far", one word | Usual |
| AUD | "awd", one word, the same sound as "awed" and the start of "audit". Never "A-U-D" | The owner's choice. In the interviews below, all five people who named this section said "audit" or "auditing" |
| REG | "reg", one word with a hard g, to rhyme with "beg". Never "rej" | Heard |
| BAR | "bar", one word | Usual |
| ISC | The letters: "I-S-C" | Heard |
| TCP | The letters: "T-C-P", for the section and for the network protocol | Heard |

## Said as a word

| Written | Said | Sure? |
|---|---|---|
| SOC 1, SOC 2, SOC 3 | "sock one", "sock two", "sock three" | Published (TechTarget) |
| SIEM | "sim" ("seam" is less common) | Published (Splunk) |
| NASBA | "NAS-buh", with a soft s | Heard (two podcast speakers) |
| DIF | "diff" | Heard (one tax attorney's podcast) |
| CISO | "SEE-so" | Heard. Some people say "SISS-oh" or the letters |
| COBIT | "KOH-bit", like COVID with a b | Heard |
| HIPAA | "HIP-uh" | Published (Wikipedia) |
| OLAP | "OH-lap" | Published (Wikipedia) |
| DDoS | "DEE-doss" | Published (Wikipedia) |
| SaaS | "sass" | Published (Wikipedia) |
| GAAP | "gap" | Published (Wikipedia) |
| EBITDA | "EE-bit-dah" | Published (Wikipedia) |
| REIT | "reet" | Published (Wikipedia) |
| NIST, RAID, STRIDE, PIN | As the words look | Usual |
| COSO | "KOH-so" | Usual |
| ISACA | "eye-SAH-kuh" | Usual |
| FISMA | "FIZ-muh" | Usual |
| WAF, DAC, MAC | "waff", "dack", "mack" | Usual |
| RBAC, VLAN | "R-back", "VEE-lan" | Usual |
| SHA-256 | "shah two fifty-six" | Usual |
| FASB, GASB | "FAZ-bee", "GAZ-bee" | Usual |
| GAAS, SAS, SSARS | "gas", "sass", "sars" | Usual |
| CECL | "SEE-sul", like Cecil | Usual |
| OPEB, APIC | "OH-peb", "AY-pick" | Usual |
| SOFR, WACC, CAPM, NOPAT | "SOH-fer", "whack", "CAP-em", "NO-pat" | Usual |
| MACRS, FUTA, FBAR, ERISA | "makers", "FOO-tuh", "EFF-bar", "uh-RISS-uh" | Usual |
| FIFO, LIFO, FICA, SOX | "FY-foh", "LY-foh", "FY-kuh", "socks" | Usual |
| GAGAS | One word, but how is not confirmed. `SPOKEN` has "gay gas", which sounds wrong: ask an auditor before it is voiced again, or say "the Yellow Book" | Open |

## Said by its letters

IT, HR, ID, AI, SEC, IRS, CPA, AICPA, PCAOB, UAA, SQL, ERP, EDI, ETL, ELT, API, AES, TLS, ACL, XSS, DMZ, EDR, MFA, DLP, APT, USB, RPO, RTO, MTD, MTTR, MTBF, SLA, QA, BPMN, RPA, OLTP, GDPR, PCI DSS, HHS, PHI, CIS, CUEC, CSOC, TSB, CI/CD ("C-I-C-D"), AOCI, OCI, PBO, NOL, AGI, QBI.

- Say them evenly and quickly, as one unit, with the stress on the last letter: "R-P-O", not three separate words.
- **SQL** is "S-Q-L" or "sequel", and both are published (Wikipedia). The series says "S-Q-L" throughout.
- SQL keywords are words, not letters: "select", "where", "having", "null".

## Words that voices get wrong

| Word | Said |
|---|---|
| columnar | "kuh-LUM-ner", with the stress in the middle |
| cache | "cash" |
| queue | "cue" |
| schema | "SKEE-muh" |
| router | "ROW-ter", as in "now" (the usual American way) |
| attestation | "a-tess-TAY-shun" |
| smishing, vishing, phishing | "SMISH-ing", "VISH-ing", "fishing" |
| amortize | "AM-er-tize" |
| lien | "leen" |
| escheat | "iss-CHEET" |
| pro rata | "pro RAY-tuh" |
| fiduciary | "fuh-DOO-shee-air-ee" |

The published ones come from Merriam-Webster, which allows others for several of these. Vishing, phishing, and the choice for "router" are usual.

Some words are said two ways, and the sentence decides. Listen for these: **read** ("reed" or "red"), **live**, **record**, **close**, **minute**, **content**, **contract**, **object**, **project**, **subject**, **permit**, **refuse**, **separate**, **duplicate**, **estimate**, **use**, and **lead**.

## Companies

| Name | Said | From |
|---|---|---|
| Kenvue | "KEN-view" | Johnson & Johnson's press release of September 28, 2022 ("ken-view") |
| Asda | "AZ-duh" | Wikipedia's IPA |
| Kyndryl | "KIN-drill" | Not confirmed: no page we could read says |
| GE Vernova, GE, IBM | "G-E ver-NOH-vuh", "G-E", "I-B-M" | Usual |
| WeWork, Kodak, FedEx, Uber | As anyone says them | Usual |

Voxtral's Rob says all of these well as they are written. For a new name, look for the company's own word on it before it is voiced.

## Where these were heard

Checked on December 26, 2026, by transcribing parts of public podcasts, then looking at the sound of the words that mattered.

- Six interviews with people who passed the exam, from *CPA Exam Experience from SuperfastCPA* (2025 and 2026), for the sections' names. In the parts checked, nobody said "AUD", as a word or as letters.
- ISACA's podcast, for COBIT (October 22, 2026) and CISO (March 31, 2020).
