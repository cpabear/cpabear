# How real CPA Exam multiple-choice questions look

Research notes for authors of the CPA Bear Book's in-chapter practice questions. Researched on 2026-12-05. The focus is FAR under the 2027 CPA Exam Blueprints (effective January 1, 2027), with notes on how AUD, REG, BAR, ISC, and TCP differ.

Read this before writing a `<MultipleChoice>` question. The syntax and build rules for the component are in "Practice Questions" in `AGENTS.md`; this file covers what the question itself should look like.

**How to read the evidence labels.** Each claim is tagged with where it comes from:

- **Primary:** AICPA or NASBA documents (blueprints, FAQs, announcements, the Journal of Accountancy, which the AICPA publishes), and the AICPA's own released exam questions.
- **Observed:** counts I made from 420 AICPA released multiple-choice questions (MCQs) from the 2021, 2022, and 2023 releases: 102 FAR, 108 AUD, 114 REG, and 96 BEC. These are real exam items, but they predate the 2024 exam redesign, so they show the AICPA's writing style rather than the exact 2027 item pool.
- **Secondary:** review providers and study guides (Becker, UWorld, Gleim, For Dummies). Useful for look and feel, not authoritative.
- **Unverified:** I could not confirm it from a primary source.

Source codes in brackets, such as [P2] or [S1], refer to the Sources section at the end.

---

## Author checklist

These are the conventions that matter most. Each one is explained, with evidence, in the sections below.

1. **Four choices, exactly one best answer.** Every one of the 420 released MCQs has four choices (A to D in the AICPA's printed releases) and one keyed answer. [Observed, P13]
2. **No "all of the above", "none of the above", Roman-numeral (I only, II only, both, neither) items, or choices that combine other choices.** None of the 420 released MCQs uses any of these. [Observed]
3. **A short scenario, then a direct question.** 93 of 102 released FAR stems end in a direct question with a question mark; the other 9 are sentence completions whose choices finish the sentence. [Observed]
4. **Use the standard question phrasings.** "What amount should [entity] report as [item] in its December 31, Year 2, balance sheet?", "Which of the following ...?", "How should [entity] report ...?", "What amount, if any, ...?" (with a \$0 choice). About a third of released FAR stems use "What amount" and another third "Which of the following". [Observed]
5. **Relative years, never calendar years, in FAR.** Write Year 1, Year 2 (the book's house style; the AICPA's recent items write "year 1" in lowercase), or "the current year". No released FAR, AUD, or REG stem uses a calendar year. Real dates appear only in TCP, when tax-law timing matters. [Observed, P1]
6. **Name the kind of entity when it is not a for-profit business.** FAR assumes a for-profit business under U.S. GAAP unless the question says otherwise. Say "a nongovernmental, not-for-profit entity" for NFPs and "city", "county", "state", "municipality", or "local government" for governments. Say "public business entity" or "nonpublic" when the answer depends on it. [Primary: P1, P2]
7. **Give the inputs a candidate cannot compute on a four-function calculator or should not have to memorize:** present value factors (the AICPA prints them to six decimals), tax rates, exchange rates, fair values, useful lives. Use round numbers. [Observed, P5]
8. **Format amount choices identically and sort them.** Dollar sign and thousands commas on every choice, the same decimals on every choice, negatives in parentheses, and \$0 as a choice when the stem says "if any". The AICPA sorts amounts (36 of 44 all-numeric released FAR items ascending, 6 descending, 2 unsorted); this book always lists them ascending. [Observed; book rule in `AGENTS.md`]
9. **Keep text choices grammatically parallel and similar in length.** The AICPA states the parallel-structure rule outright: if one choice is a complete sentence, all are. [Primary: P12]
10. **Build every distractor from one specific, common mistake:** the wrong period, gross instead of net of tax, a skipped step, the wrong factor or base, an item that belongs in another category, or a rule from a neighboring topic. Released items show this pattern clearly (Section 5). [Observed]
11. **Include a little irrelevant but plausible data, never tricks.** Released items routinely include a figure or two the candidate must recognize as irrelevant, but the AICPA says it never tries to trick candidates and avoids needlessly complicated wording. [Observed, P12]
12. **Prefer positive stems.** Only 2 of 102 released FAR stems are negative. When one is needed, the AICPA writes "not" or "except" in lowercase (one release prints it in bold); it does not capitalize it. Put the word in bold, per the book's rule. [Observed, S3]
13. **Aim at Application, with some Remembering and Understanding.** Of the 102 released FAR MCQs, 65 are tagged Application and 37 Remembering and Understanding; none is tagged Analysis, which the AICPA tested through simulations. An occasional Analysis-style question (derive the effect of an error, spot what a reconciliation got wrong) is a reasonable stretch for the book. [Observed]
14. **One blueprint task, one idea, about 2 minutes.** Each released item is mapped to one representative task and one skill level. FAR gives roughly 2 minutes per MCQ if a candidate saves time for simulations. Questions are answered without research tools; the exam no longer has an authoritative literature library. [Observed, P5, S2]
15. **Plain, neutral, standard English.** No humor, irony, politics, religion, violence, or regional idiom; only the facts needed to answer. [Primary: P12]
16. **Name a source by its title, not its number.** Released stems say "Under the Internal Revenue Code", "According to Treasury Circular 230", "U.S. GAAP", "the FASB", "the AICPA Code of Professional Conduct", or "Statements on Standards for Accounting and Review Services (SSARS)". None cites an ASC topic, an AU-C, AR-C, AT-C, or AS number, a Code subsection, or a Circular 230 paragraph, and none uses "§". A Code section appears only where its number is the thing's everyday name ("a Section 754 election", "Code Section 1244" stock). [Observed; see "Citing sources" in Section 3]

---

## 1. Where MCQs sit in the exam

### Section design under the 2027 blueprints

The 2027 blueprints, approved by the AICPA Board of Examiners on September 16, 2026, keep the 2026 design for every section [P2, P3, P4]:

| Section | Time | MCQs | TBSs | Testlets 1-5 | MCQ / TBS weight | Skill allocation (R&U / App / Analysis / Evaluation) |
|---|---|---:|---:|---|---|---|
| AUD (Core) | 4 hours | 78 | 7 | 39, 39, 2, 3, 2 | 50% / 50% | 30-40% / 30-40% / 15-25% / 5-15% |
| FAR (Core) | 4 hours | 50 | 7 | 25, 25, 2, 3, 2 | 50% / 50% | 5-15% / 45-55% / 35-45% / none |
| REG (Core) | 4 hours | 72 | 8 | 36, 36, 2, 3, 3 | 50% / 50% | 25-35% / 35-45% / 25-35% / none |
| BAR (Discipline) | 4 hours | 50 | 7 | 25, 25, 2, 3, 2 | 50% / 50% | 10-20% / 45-55% / 30-40% / none |
| ISC (Discipline) | 4 hours | 82 | 6 | 41, 41, 1, 3, 2 | 60% / 40% | 55-65% / 20-30% / 10-20% / none |
| TCP (Discipline) | 4 hours | 68 | 7 | 34, 34, 2, 3, 2 | 50% / 50% | 5-15% / 55-65% / 25-35% / none |

The first two testlets are always MCQs and the last three are task-based simulations (TBSs). [Primary: P1, P2, P4]

### Checking the book's FAR introduction

The FAR introduction (`docs/far/index.md`) says FAR is 4 hours, with 50 MCQs and 7 TBSs, each worth 50% of the score, in five testlets (two of 25 MCQs, then 2, 3, and 2 TBSs), and that a new delivery platform starts July 12, 2027.

- **Verified.** The section design, weights, and testlet counts match the 2027 blueprints [P2] and the AICPA's "Learn what is tested" page, dated November 12, 2026 [P4]. The skill allocation (5-15%, 45-55%, 35-45%, Evaluation not tested) and content areas (30-40%, 30-40%, 25-35%) also match.
- **Verified.** The platform dates: no testing July 1-11, 2027, and testing resumes on the new platform July 12, 2027 [P8, P9]. Score releases are adjusted for 12 months after launch while the AICPA recalibrates items with new response data [P8, P9]. The Core window of July 12 to September 30, 2027, has a target release of October 19, 2027 [P10].
- **Verified.** The only 2027 change to FAR adds "National Council on Governmental Accounting (NCGA) Statements and Interpretations" to the state and local government references, and the AICPA says it is not intended to significantly change what is tested [P3].
- **Worth a second look.** The book says Core sections can be scheduled year-round. That is true today: the AICPA's score page says candidates can schedule Core sections "at any time of the year" [P10]. But the post-launch Core table on the same page lists testing windows of July 12 to September 30, October 1 to December 15, January 1 to March 15, and April 1 to June 15, leaving December 16-31, March 16-31, and June 16-30 uncovered, under the heading of an "adjusted test administration and score release schedule" [P10]. Becker noticed the same gaps and could not explain them [S1]. Whether those are true no-testing periods is unverified; check before the book says Core testing is year-round after July 2027.
- **Unverified, outside this report's scope.** The intro's "rolling 30-month window in most jurisdictions" was not checked in depth. NASBA's Candidate Guide shows that jurisdictions now use 18-, 30-, and 36-month rules measured from different dates [P16].

### The blueprint PDF in the repo

`content/CPA Exam Blueprints 2026.pdf` is the AICPA's **2026** blueprint document: 115 pages, "Approved by the Board of Examiners, Aug. 18, 2025", "Effective date: January 2026". Its PDF metadata title, "CPA Exam Blueprint 2022", is a leftover from the AICPA's InDesign template, not the content. The file is byte-for-byte identical to the copy the AICPA currently offers for download [P1]. The 2027 document (approved September 16, 2026) carries the same stale metadata title [P2]; its FAR section differs from the 2026 one only in the added NCGA reference.

### Testlets, navigation, and breaks

Within a testlet, candidates can answer questions in any order and change answers. Once a testlet is submitted, it cannot be reopened, and the next testlet cannot start until the current one is submitted. Candidates may take a break between testlets with the clock running, except for a standardized 15-minute break after testlet three that stops the clock. [Primary: P6, P16]

Questions are numbered within each testlet: NASBA tells candidates to report a problem item by reference such as "multiple-choice question number 18 in the second testlet" [P16]. Review providers describe a flag for marking questions to revisit before submitting [S2, S3]; the AICPA's FAQ does not list it, so treat the exact tool set as secondary.

### Linear, not adaptive

Until 2023 the MCQ portion was multistage adaptive: every candidate got a medium-difficulty first testlet and was then routed to a medium or a difficult second testlet. The AICPA eliminated this with the January 2024 launch and replaced it with a linear design [P5]. The "moderate" and "hard" headings in the AICPA's released question PDFs are a relic of that design. Today, different candidates receive different but equivalent forms, and question difficulty is accounted for in scoring through Item Response Theory [P6].

### Pretest questions

Every exam includes unscored pretest questions, which can be MCQs or TBSs. Candidates cannot tell them apart from scored items. They exist to collect performance data before an item becomes operational. [Primary: P6, P11, P12]

The AICPA does not publish how many pretest MCQs a section contains. Review providers give inconsistent estimates [secondary, unverified]. For a book author the practical point is the AICPA's own one: an item that is answered correctly by nearly everyone, or by almost no one, gives no useful information and is revised or rejected [P12]. Write questions that separate candidates who know the rule from those who do not.

### Time per question

The AICPA gives no per-question guidance. Review providers suggest about 1 hour 44 minutes for FAR's 50 MCQs, or about 2 minutes each, leaving the rest of the 4 hours for the 7 simulations [S2]. Other providers suggest 1 to 1.5 minutes per MCQ across sections [S2, S3]. The AICPA's retired FAR simulation says a simulation takes 20 to 30 minutes [P14]. A book question should be answerable in about 2 minutes by a prepared candidate.

### Scoring

Scores run from 0 to 99, 75 passes, scores are not curved, and scoring is automated using Item Response Theory [P6, P11]. A wrong answer earns nothing and costs nothing, so candidates should answer every question [S2, S3; the AICPA does not describe a guessing penalty].

### The July 2027 platform change

The AICPA has said only that the exam moves to a new technology delivery platform in Prometric centers with "changes to the user interface", promising enhanced accessibility and an improved processing cycle [P8, P9, P10]. It names navigation, accessibility features, and screen layout as the kinds of changes that can shift item statistics, which is why items will be recalibrated [P9]. As of 2026-12-05, nothing has been published about how MCQ screens, tools, or answer formats will change, and the sample test still says its content is current as of July 1, 2023 [P7]. Becker reports that the change does not affect exam content [S1], which is consistent with the 2027 blueprints [P2]. Nothing found suggests the book should write MCQs differently because of the platform change.

---

## 2. Anatomy of an MCQ as candidates see it

### Four choices, one best answer

All 420 released MCQs have exactly four choices and one key. The AICPA's printed releases label them A, B, C, and D and give the key as a letter. [Observed, P13] On screen, candidates select a choice "by clicking on a radio button" [P6]. Whether the letters A to D appear on the current exam screen is unverified; a study guide tells candidates to write A, B, C, D on their own scratch sheet [S4].

The keyed answers in the released sets are spread across positions: for FAR, 21 A, 22 B, 36 C, and 21 D out of 100 keys found; across all four sections the split is close to even. [Observed]

### Formats that appear, and formats that do not

| Format | In the 420 released MCQs? | Guidance for the book |
|---|---|---|
| Single scenario, direct question, four amounts | Yes, the most common FAR form | Use freely |
| "Which of the following ...?" with four text choices | Yes, about a third of FAR items | Use freely |
| Sentence completion (stem ends mid-sentence; choices finish it, capitalized, ending in a period) | Yes, 9 of 102 FAR items | Use sparingly |
| Two-column grid of paired answers (for example, measurement focus and basis of accounting; effect on cost of goods sold and net income; retained earnings and total equity) | Yes, 4 FAR items, all in the 2021 set; one REG item has three numeric columns | Use for "effect on X and Y" questions; see the note below |
| Paired answers written in one sentence ("Retained earnings, \$X; current-year net income, \$Y.") | Yes, 2023 FAR | An alternative to a grid |
| Journal entry as the choices ("Debit ... Credit ..." lines, or "Debit retained earnings for \$4,000 and credit dividends payable for \$4,000.") | Yes, 2 FAR items | Use when the question is "What journal entry should X record?" |
| Small table in the stem (trial balance lines, schedules, PV factors) | Yes, about 20 of 102 FAR items | Use freely; keep it short |
| Negative stem ("not", "except", "least likely") | Rare: 2 of 102 FAR items; more common in AUD | Avoid; bold the word when needed |
| "All of the above" or "none of the above" | No | Do not use |
| Roman-numeral statements (I only, II only, both, neither) | No | Do not use |
| Yes/No grids | No | Do not use |
| More than four choices, or "select all that apply" | No | Do not use (multi-select belongs to simulations) |

Roman-numeral and Yes/No formats still appear in some review-course banks [S4], but none appears in the AICPA's 2021-2023 releases for any section. Whether they appeared often on older exams is unverified.

**Grids in this book.** The `MultipleChoice` component shows each choice as its own row with a radio button and no letter or header row. To ask a two-part question, name both parts in the stem in order and end with "respectively", as 5 of the 102 released FAR stems do, then write each choice as a pair: "Understated; no effect". Make the four pairs a sensible subset of the combinations, each produced by one mistake.

### Negative stems

The AICPA writes negative words in lowercase, not in capitals. In the reprinted 2022 FAR release, "not" is set in bold; in the 2023 reprint, a stem ending in "except" is plain text (the reprint may have dropped the formatting). [Observed] Gleim says negative words "should be bold in the question stem" [S3]. AUD uses negative and "most likely" or "least likely" stems far more often than FAR: in the 2021 AUD set, 8 of 36 questions are "except" or "least likely" questions (several end "..., except:" with the choices completing the sentence), and "most likely" or "least likely" appears in 3 to 8 AUD questions a year. [Observed]

For the book: write the positive question when you can ("Which of the following is a nonrecognized subsequent event?" rather than "Each of the following requires adjustment, except"). When a negative is unavoidable, use lowercase and bold, as `AGENTS.md` requires.

### Tables in the stem, not separate exhibits

Released MCQs carry their data in the stem: a short schedule, a list of transactions, a trial balance extract with a notes column, or a table of present value factors. Exhibits (emails, invoices, ledgers, standards excerpts) belong to simulations. [Observed, P14] Tables in released items show the dollar sign on every row in some items and only on the first row in others; the book's existing questions use the first row only, which is fine.

### Tools: calculator, spreadsheet, and no authoritative literature

- **Calculator and spreadsheet.** The exam offers a four-function on-screen calculator and a spreadsheet (SpreadJS since 2024, similar to but not the same as Excel); the AICPA says candidates also get a handheld calculator [P5, P6]. NASBA's current Candidate Guide says test centers provide scratch paper, pencils, and a handheld calculator [P16]. Write calculations a candidate can do with a basic calculator: no logarithms, no exponents beyond what a given factor covers.
- **No authoritative literature library.** Before 2024, research tasks had candidates search a built-in library (the FASB Codification, AICPA and PCAOB standards, the Internal Revenue Code). The AICPA removed the library from the exam in 2024; research is now tested in a research TBS that supplies excerpts of the literature as exhibits [P5]. So MCQs are closed-book: everything needed must be in the stem or in the candidate's head.
- **Highlighting.** The AICPA lists highlighting excerpts in exhibits among the skills candidates need [P6]. Whether answer choices can be struck through on screen is unverified.

### In this book's component

The book's `MultipleChoice` card (in `src/components/MultipleChoice`) shows the stem, four radio-button choices with no letters, and, after the reader picks, every choice's explanation and the overall explanation. Choices are not shuffled. Two consequences:

- The author sets the answer's position, so vary it deliberately across a chapter.
- Explanations cannot refer to "choice A". Refer to the amount or the wording instead ("\$505,000 ignores the dividends").

---

## 3. Stem conventions

### Shape: a short scenario, then one question

A typical released FAR stem is two to five sentences of facts, sometimes with a small table, followed by a single question. The facts come first and the question last, so the candidate reads the question knowing the facts. Stems test one thing. [Observed]

### The standard phrasings

Counts are from the 102 released FAR MCQs; a stem can match more than one pattern. [Observed]

| Phrasing | FAR items | Typical use |
|---|---:|---|
| "What amount should [X] report as [item] in its [date] [statement]?" and other "What amount" forms | 34 | Calculations |
| "Which of the following ...?" ("statements is correct", "should be used", "is required", "would create") | 32 | Concepts, classification, recall |
| "How should [X] report / treat ...?" | 5 | Presentation and recognition |
| "In which [fund, line item, statement] ...?" | 5 | Classification |
| "What is the ...?" | 5 | Calculations and identification |
| "What amount, if any, ...?" or "At what point, if any, ...?" | 6 | Questions where the answer may be zero or never |
| "What journal entry should [X] record ...?" | 2 | Entries |
| "most likely", "most appropriately", "best measured" | 3 | Judgment among plausible options |

The word "report" appears in 22 stems: the AICPA asks what the entity reports, in which statement, at which date. Name the statement and the date precisely: "in its December 31, Year 2, balance sheet", "in its Year 2 income statement", "in its statement of activities for Year 1".

### Entities and names

- **Generic labels dominate.** About 78% of released FAR stems use a generic label: "a company", "an investor", "a lessee", "a defendant", "a nongovernmental, not-for-profit entity", "a local government", "a city utility". The AICPA's test development staff say that "whenever possible, we refer to 'a taxpayer,' 'an auditor,' or 'a company' without using realistic names", because proper names can carry distracting allusions [P12].
- **Fictitious names when two parties interact.** The other 22% use invented, neutral names, usually "[Name] Co.", "[Name] Corp.", or "[Name], Inc.", most often when a parent and subsidiary, investor and investee, or plaintiff and defendant must be told apart. REG uses individual surnames for taxpayers and agents. [Observed]
- **This book's convention.** The book uses its bear-themed names (Bear Co., Polar Co. or Polar Inc., Grizzly Inc., Panda Industries, Kodiak Partners or Kodiak Corp., Bear City, Grizzly County, Bruin Community Foundation, Polar University). That is a deliberate house style. Keep to one or two named entities per question and match the names a chapter already uses (the FAR chapters use "Polar Co." far more often than "Polar Inc.").
- **Entity type is part of the facts.** The blueprint tells candidates to assume a for-profit business under U.S. GAAP unless the fact pattern says otherwise, and says NFP questions specify "not-for-profit" or "non-governmental, not-for-profit", while government questions use phrases such as "local government", "state", "municipality", or "city" [P1, P2]. Released items also specify "public business entity", "privately-held company", "nonpublic company", or "U.S. publicly traded company" when that changes the answer. [Observed]

### Dates and years

- Released FAR items never use calendar years. They use "year 1", "year 2", "the current year", "the prior year", "its first year of operations", or a month and day with no year ("On April 1, ..."). [Observed]
- The AICPA's capitalization has shifted: the 2021 FAR release writes "Year 1"; the 2022 and 2023 releases mostly write "year 1"; the retired FAR simulation the AICPA published in 2025 writes "December 31, year 3" [Observed, P14]. The book writes "Year 1" (about 94 times in the FAR chapters, never lowercase) and `AGENTS.md` asks for it. Keep "Year 1".
- Set off the year with commas, as the AICPA does: "On January 1, Year 1, Bear Co. ...", "its December 31, Year 2, balance sheet".
- Be exact about timing: "immediately after the first payment", "at the date of acquisition", "for the year ended December 31, Year 2". Several released distractors are built on the wrong period, so the period asked about must be unambiguous.

### Amounts, rates, and given factors

How released FAR items state numbers [Observed]:

- Dollar amounts with a dollar sign and commas: "\$3,600,000". Large round amounts occasionally appear as "\$1.25 million" or "\$100 billion" with a table in billions.
- Percentages as digits: "10%", "a 30% effective income tax rate", "an enacted tax rate for the current year of 20%". Interest rates appear as "a 10%, 13-month note", "five-year, 8% bonds ... sold to yield 7%".
- Bond prices as a percent of face: "issued ... at 97".
- Present value factors in a small table, to six decimals, labeled in words ("Present value of \$1, five periods"; "Present value of ordinary annuity of \$1, five periods"), often with the factor for the wrong timing included as well (an annuity due beside the ordinary annuity), so that the wrong factor becomes a distractor.
- Exchange rates as "\$1 U.S. for 1.25 euro".
- Small counts in words ("two checking accounts", "five years"), larger or measured counts in digits ("50 employees", "10 months").
- Answers are whole dollars or rounded consistently; percentage choices share decimals ("9.500%", "9.625%", "9.750%", "10.375%").

### Citing sources: by title, not by number

We checked every stem in the 2021-2023 released REG (114 MCQs), FAR (102), and AUD (108) sets for citations [P13]. Stems name the source of a rule by its title and leave its numbers out:

- **REG.** Seven stems name a source, all by title: "According to Treasury Circular 230" (twice), "Under the Internal Revenue Code" (twice), the "Sales Article of the UCC", the Revised Uniform Partnership Act (twice), and the Uniform Accountancy Act (twice). Two give a section number, and in both the number is the item's name: "A valid Section 754 election is in place" (2021) and "small business stock under Code Section 1244" (2023). They spell out "Section". No stem uses "§", cites a subsection such as 704(d), or cites a Circular 230 paragraph.
- **FAR.** No stem cites an ASC topic or uses the word "Codification". Stems say "generally accepted accounting principles (GAAP)" or "U.S. GAAP". The one item on standard setting (2022) names the FASB and its documents: "It can be reasonably assumed that the FASB has made an amendment to generally accepted accounting principles when the FASB issues" an accounting standards update.
- **AUD.** No stem cites an AU-C, AR-C, AT-C, or AS number. Stems say "According to the AICPA Code of Professional Conduct" (four times), "in accordance with Statements on Standards for Accounting and Review Services (SSARS)", "According to the SEC", "the Statements on Auditing Standards", and "generally accepted government auditing standards".

Every citation by number in these PDFs (AU-C 530, AR-C 90, "Section 1.295 of the Code", Circular 230 paragraphs) is in UWorld's explanations, not in the AICPA's questions. That fits a closed-book exam: a number points at text the candidate cannot open.

So the book writes stems the same way. Name the rule ("an involuntary conversion", "the at-risk rules", "the business interest expense limitation") or the source ("Under PCAOB standards", "Under SSARS", "Under GASB standards"), or drop the citation when the scenario already gives the facts. Keep a number only where it is the item's everyday name, as the blueprints themselves write it: Section 179, Section 1231, Sections 1245 and 1250, Section 1244, Section 754, Section 501(c)(3), and the like. ISC is different: its blueprint tasks name frameworks and publications such as NIST CSF, NIST SP 800-53, COBIT 2019, and the CIS Controls, so ISC stems name them too [P1]. Explanations may cite sections and standards by number, as review courses do.

### Instructions such as "ignore income taxes"

None of the 102 released FAR items says "ignore income taxes" or "disregard income taxes". When tax matters, the stem gives the rate and the answer is net of tax (an error correction to opening retained earnings, comprehensive income); when no rate is given, tax is simply not part of the calculation. [Observed] The instruction is common in review-course questions [secondary], and it is a reasonable clarifier in the book when tax would otherwise change the answer and is not the point of the question.

### How much extra data

The blueprint tells candidates to "assume that all of the information provided in each question is material and should apply all stated assumptions" [P1, P2]. That means "do not dismiss an amount as immaterial", not "every number is used". Released items regularly include data that is not needed [Observed]:

- a machine's cost, accumulated depreciation, salvage value, and fair value in a question whose answer is that a gain contingency is not recognized;
- maintenance and depreciation expense in a question asking for net investment in capital assets;
- a normal profit margin, a fair value, or a classification that does not affect the measurement asked for.

At the same time, the AICPA says it tries "to include only content that the candidates need to demonstrate what they know" and never tries to trick candidates [P12]. The balance in real items: one to three irrelevant facts that test whether the candidate knows which inputs the rule uses, never a wall of noise. Each irrelevant fact should be one that a candidate who misapplies the rule would use, so it can feed a distractor.

---

## 4. Skill levels

### The four levels

The blueprints use a skill framework based on the revised Bloom's taxonomy [P1, P2]:

| Level | Blueprint definition |
|---|---|
| Remembering and Understanding | "The perception and comprehension of the significance of an area utilizing knowledge gained." |
| Application | "The use or demonstration of knowledge, concepts or techniques." |
| Analysis | "The examination and study of the interrelationships of separate areas in order to identify causes and find evidence to support inferences." |
| Evaluation | "The examination or assessment of problems, and use of judgment to draw conclusions." |

FAR tests the first three: Remembering and Understanding 5-15%, Application 45-55%, Analysis 35-45%, and no Evaluation. The blueprint says all three are tested in all three FAR areas and that "Area II has the highest concentration of analysis tasks" [P1, P2].

### How the FAR blueprint's verbs map to levels

Each representative task in the blueprint carries one skill level (shown as a check mark in the PDF's skill columns). The verbs line up consistently [P1]:

| Level | Verbs in FAR tasks | Examples of FAR tasks |
|---|---|---|
| Remembering and Understanding | Recall, Identify, Understand | Recall the measurement focus and basis of accounting used by state and local governments; identify the criteria for classifying a lease for a lessee; identify items classified as other comprehensive income; recall the recognition and disclosure criteria for contingencies |
| Application | Calculate, Prepare, Adjust, Determine, Perform | Calculate the carrying amount of equity method investments; calculate basic and diluted EPS; determine the amount and timing of revenue under the five-step model; perform debt covenant calculations; prepare journal entries for the tax provision |
| Analysis | Detect, investigate and correct; Reconcile and investigate; Derive the impact; Review supporting documentation | Reconcile the bank balance to the general ledger; reconcile subledger and general ledger differences; derive the impact of an accounting change or error correction; review documentation to decide whether a contingency needs recognition or disclosure |

### What MCQs actually test

In the AICPA's released items, every MCQ is tagged Remembering and Understanding or Application. [Observed]

| Section | Released MCQs (2021-2023) | Remembering and Understanding | Application | Analysis or Evaluation |
|---|---:|---:|---:|---:|
| FAR | 102 | 37 | 65 | 0 |
| AUD | 108 | 55 | 53 | 0 |
| REG | 114 | 40 | 74 | 0 |
| BEC | 96 | 32 | 64 | 0 |

The only items tagged Analysis in those releases are simulations. These releases predate the 2024 blueprints, under which FAR's Analysis share rose to 35-45%, so whether current MCQs include Analysis-level items is unverified. The blueprint's Analysis tasks (reconciliations, rollforwards, detecting errors against source documents) are the kind of work simulations are built for, as the retired FAR simulation shows [P14]. The AICPA's own summary is that "multiple-choice questions determine whether you know something", while simulations test whether you can apply it in a realistic scenario [P11].

**For the book:** most questions should be Application, a minority Remembering and Understanding. Analysis-style MCQs are fine as a stretch, but keep them to a single inference, such as the effect of one error on two figures.

### What a FAR MCQ looks like at each level

- **Remembering and Understanding.** A one- or two-sentence stem and text choices. "Which of the following is a qualitative characteristic that enhances the usefulness of financial information?" "In which type of fund should a city report a water and sewer utility that bills residents?" "Which of the following would create a deferred tax asset?" The candidate recalls or recognizes a rule; there is nothing to compute.
- **Application.** A short scenario with numbers and "What amount should ... report?" The candidate applies one rule, sometimes in two or three steps: equity method income less dividends, impairment after a recoverability test, bond proceeds including accrued interest, contributions classified by donor restriction.
- **Analysis (as a book stretch).** A scenario in which something has gone wrong or several facts interact, and the question asks for the consequence: the effect of an uncorrected, counterbalancing error on two years; which reconciling items require a ledger entry; the corrected balance after a staff accountant's mistakes. Keep it to one inference so it still fits in 2 minutes.

---

## 5. Building distractors

### Principles

- **Plausible and parallel.** Each wrong choice should be one a partly prepared candidate would pick; choices should be grammatically parallel [Primary: P12] and of about the same length, with no wording that gives the answer away [Secondary: S4].
- **One clearly best answer.** The stem must contain everything needed, and one choice must be clearly best by a stated standard [S4]. Avoid absolute words (always, never, only) as giveaways [S3, S4].
- **One mistake per distractor.** In the released items, each numeric distractor can almost always be reproduced by making a single, common error. That makes the question diagnostic, and it is what the book's per-choice explanations require.
- **Statistics decide.** The AICPA keeps an item only if strong candidates tend to get it right and weak candidates tend to get it wrong; an item answered correctly by 99% or by 5% of candidates is revised or rejected [P12]. A distractor nobody picks is wasted.

### Distractor families seen in released FAR items

The examples are paraphrased descriptions of released items, not the items themselves. [Observed]

| Family | How it is built | Released example (paraphrased) |
|---|---|---|
| Wrong period | Uses a prior or later period, or the cumulative amount instead of the period amount | An equity security bought in Year 1 and sold in Year 2: the choices were the Year 2 gain (key), the Year 1 change in fair value, the change after management decided to sell, and the total gain since purchase |
| Gross instead of net (or net instead of gross) | Ignores a tax effect, an allowance, or a contra account | A prior-year depreciation error corrected through opening retained earnings: the four choices were increase or decrease, each gross or net of the given 30% tax rate |
| Missed step | Stops one step early or skips a test | Bonds sold between interest dates: price only, without accrued interest. An impairment question where undiscounted cash flows exceed carrying amount: choices subtract the discounted or undiscounted amounts though no loss is recognized |
| Wrong base, factor, or rate | Applies the right rule to the wrong number | Bond issue price with present value factors: the annuity due factor instead of the ordinary annuity factor. Weighted-average capitalization rate: a simple average of the two rates. Gross profit method: markup on cost treated as a margin on sales |
| Misclassification | Includes an item that belongs in another category | Contingencies: adding the reasonably possible or remote losses to the probable one. NFP donor restrictions: counting a board designation, or ignoring a release. Derived tax revenue: adding property taxes. Consolidated retained earnings at acquisition: adding 80% or 100% of the subsidiary's retained earnings |
| Wrong measurement attribute | Cost instead of fair value, or a mix | Assets acquired in a business combination: total cost, total fair value (key), and the lower or the higher of the two for each asset |
| Sign or direction error | Gets the direction of an adjustment wrong | Cost of goods sold with beginning inventory understated and ending inventory overstated: the four sign combinations |
| Zero versus something | Recognizes an amount that should not be recognized, or the reverse | A gain contingency with a favorable court ruling under appeal: \$0 (key) versus the award, the carrying amount, and the salvage value |
| Neighboring rule | States a rule from a related standard or the wrong framework | Lease definition: contracts with substitution rights or non-distinct capacity. Government-wide statements: modified accrual for governmental activities |

### Formatting the choices

- Same form for all four: all amounts, all noun phrases, or all complete sentences.
- Amounts: dollar sign, commas, whole dollars, ascending in this book. Put \$0 first when it is a choice.
- Text: about the same length; do not let the answer be the longest or the most qualified.
- Paired answers: the same order as named in the stem, separated by a semicolon.
- Journal entries: the same accounts in the same order in each choice, so the difference is the point being tested.
- In this book, fragments end without a period (the chapters' existing style); the AICPA's printed releases end text choices with a period.

---

## 6. FAR topic patterns by blueprint area

Representative question shapes for each 2027 content area. They come from the blueprint's representative tasks [P1, P2] and the released items [Observed]. Write each question to one task.

### Area I: Financial Reporting (30-40%)

- **Balance sheet and income statement.** Total current assets or noncurrent assets from a short trial balance with notes; classification of an item; the amount of a foreign currency transaction gain or loss on a receivable or payable denominated in a foreign currency; discontinued operations presentation.
- **Comprehensive income.** Which item is other comprehensive income; comprehensive income net of tax from a list that mixes OCI items with retained earnings items (appropriations, error corrections).
- **Statement of changes in equity.** Ending retained earnings or total equity after issuances, dividends, and net income (a two-column grid works well).
- **Statement of cash flows.** Classification (principal repayment is financing, interest paid is operating, purchase of another company's stock is investing); the indirect-method net adjustment from changes in working capital and a loss on sale; the net change in cash.
- **Consolidation.** Consolidated retained earnings at the acquisition date (the parent's only); consolidated net income and the noncontrolling interest's share after a mid-year acquisition; eliminating intercompany sales and unrealized profit in inventory; when a majority owner does not consolidate (control blocked by severe foreign restrictions).
- **Notes.** Whether a policy description is repeated in the detailed notes.
- **NFP statements.** Net assets with donor restrictions at year-end; what triggers a release from restriction; total expenses including contributed services; functional expense reporting; NFP cash flows (interest paid as a supplemental disclosure).
- **State and local government concepts.** Measurement focus and basis of accounting by fund type (a two-column grid); which fund a city should use for an activity; which basis the government-wide statements use.
- **Public company reporting.** Purpose of Forms 10-K, 10-Q, and 8-K; which items are in which part; the weighted-average shares for basic EPS (stock dividend restated retroactively, treasury shares weighted); diluted EPS with options (treasury stock method), convertible bonds, or convertible preferred stock.
- **Special purpose frameworks.** Appropriate titles for cash-basis or modified-cash-basis statements; cash-basis income from accrual data; accrual revenue from cash receipts and receivable changes.
- **Ratios and metrics.** Compute one ratio (current, quick, receivable or inventory turnover, days payable, debt-to-equity, times interest earned, EBITDA, payout); identify which ratio answers a question; a budget-to-actual variance.

### Area II: Select Balance Sheet Accounts (30-40%)

- **Cash and cash equivalents.** Which items qualify (original maturity of three months or less to the holder; postdated checks, compensating balances, and certificates of deposit); the adjusted balance from a bank reconciliation; which reconciling items need a ledger entry.
- **Trade receivables.** The allowance for credit losses from an aging schedule; credit loss expense given beginning balance and write-offs; pledging (no entry to receivables) versus factoring with or without recourse.
- **Inventory.** FIFO, LIFO, or weighted-average cost; lower of cost and NRV versus lower of cost or market; the gross profit method (markup on cost versus margin on sales); the effect of an inventory error on cost of goods sold and net income.
- **Property, plant, and equipment.** Capitalized cost (freight, installation, testing); capitalized interest and the weighted-average rate; depreciation in a later year; gain or loss on disposal; impairment (recoverability test first, then fair value); assets held for sale at fair value less costs to sell; nonmonetary exchanges with or without commercial substance.
- **Investments.** Trading and available-for-sale debt securities (unrealized gains to income versus OCI); equity securities at fair value through net income; held-to-maturity at amortized cost; the equity method's carrying amount and income, including when to resume after losses.
- **Intangible assets.** Amortization of finite-lived intangibles; legal costs of a successful patent defense (capitalized); purchased software and cloud computing implementation costs.
- **Payables and accrued liabilities.** Compensated absences, bonuses, self-insurance; asset retirement obligations at present value; one-time termination benefits recognized over a future service period.
- **Debt.** Issue price from given factors; interest expense under the effective interest method; debt issue costs; accrued interest on bonds sold between interest dates; modification versus extinguishment (the 10% test); troubled debt restructurings; covenant ratios.
- **Equity.** Issuance, small and large stock dividends, splits, treasury stock under the cost method, and partnership capital accounts.

### Area III: Select Transactions (25-35%)

- **Accounting changes and errors.** Retrospective versus prospective treatment; depreciation after a change in estimate; the adjustment to opening retained earnings net of tax; the effect of an uncorrected error on two years.
- **Contingencies and commitments.** Probable, reasonably possible, and remote outcomes; the minimum of a range when no amount is a better estimate; gain contingencies (not recognized); warranty accruals.
- **Revenue recognition.** The number of performance obligations; allocating the transaction price by standalone selling prices; variable consideration; revenue at a point in time versus over time; contract costs. For NFPs: conditional versus unconditional promises to give, contributed services that qualify for recognition, and transfers received as an agent.
- **Income taxes.** Current and deferred tax expense; deferred tax assets and liabilities at enacted future rates; permanent versus temporary differences; valuation allowances; uncertain tax positions.
- **Fair value.** Level 1, 2, or 3 classification; principal versus most advantageous market; transaction costs excluded but transport costs included; highest and best use.
- **Lessee accounting.** The classification criteria; the initial lease liability and right-of-use asset from given factors; operating lease cost versus finance lease interest and amortization; residual value guarantees, purchase options, and variable payments.
- **Subsequent events.** Recognized versus nonrecognized events; the date through which events are evaluated; the adjustment amount.

### Topics that belong to BAR, not FAR

Under the 2026 and 2027 blueprints, these are BAR topics [P1, P2]: goodwill and other indefinite-lived intangibles (including impairment), internally developed software, research and development costs, stock compensation, business combinations, variable interest entities, foreign currency translation, derivatives and hedge accounting, lessor accounting, Regulations S-X and S-K and segment reporting, employee benefit plan statements, and most state and local government reporting. The AICPA's released PDFs show items moving: several items written as FAR questions in 2021-2023 (segments, hedging, a defined contribution plan, a business combination, software amortization) are mapped to BAR tasks under the 2024 blueprints [Observed]. The book covers some of these topics in FAR chapters as background; a practice question on one of them should say so, or should test the FAR-side task (for example, consolidation mechanics rather than the acquisition method).

---

## 7. AICPA item-writing guidance on the record

The AICPA does not publish its item-writing manual. What is public:

- **Journal of Accountancy, 2018 [P12].** The AICPA's test development staff described how questions are written. Questions are drafted by trained subject-matter experts from the blueprints and pass several reviews (fairness and test development principles; a content-expert review group; AICPA staff reviews for technical accuracy, readability, clarity, logic, fairness, simplicity, and blueprint alignment), then pretesting and a final vote. On style, the article quotes the staff:
  - "We never try to trick the candidates in any way."
  - "Each sentence is designed to be as straightforward as possible and to have one and only one meaning in context."
  - "We avoid needlessly complicated wordings and logical structures."
  - "whenever possible, we refer to 'a taxpayer,' 'an auditor,' or 'a company' without using realistic names."
  - "We try to include only content that the candidates need to demonstrate what they know."
  - "Multiple-choice answer options are written in grammatically parallel structures."
  - "Questions are designed to be comprehensible by all speakers of standard English."
  - "Humor, irony, and satire are not included in exam questions."

  The article also says questions avoid political or commercial agendas, references to particular religions, and mentions of suffering, war, weaponry, or violence; when an accident is needed, only its accounting-relevant details are included. Unusual vocabulary is avoided unless it is common in accounting.
- **Blueprint section assumptions [P1, P2].** Assume the information is material and apply all stated assumptions; assume a for-profit business under U.S. GAAP unless told otherwise; NFP and government questions identify themselves with specific phrases.
- **Policy on new pronouncements.** New standards and tax law become testable on a schedule set by the Board of Examiners; for example, the AICPA made 2024- and 2025-effective provisions of H.R. 1 (the 2025 tax act) testable in REG and TCP from July 1, 2026, as a planned deviation from that policy [P15]. Write FAR questions to the standards in effect and testable, not to superseded ones.
- **Older AICPA guide.** The AICPA's 1995 "Uniform CPA Examination Preparation Guide" includes chapters on question-writing guidelines and style rules [P17]. The eGrove repository refused access (HTTP 403), so its contents are unverified here.
- **Secondary summary.** A study guide summarizes the AICPA's guidance to item writers as: everything needed is in the stem; one clearly best answer with a standard that determines it; no absolute modifiers in the choices; no clues in how the choices are written; choices of about the same length; every distractor plausible; clear, concise language [S4]. The same source claims a sixth-grade reading level target, which I could not verify.

What makes a question "feel" like the real exam, putting this together: plain declarative sentences; generic or neutral names; precise dates and statement names; a single question at the end; four parallel choices sorted sensibly; every wrong choice the product of a real mistake; and nothing cute, topical, or tricky.

---

## 8. How the other sections differ

- **AUD.** The only section that tests Evaluation (5-15%), with a high Remembering and Understanding share (30-40%) [P1, P2]. Questions name the entity type ("an audit of an issuer", "a nonissuer") when requirements differ, and signal the engagement type with phrases such as "review engagement", "compilation engagement", or "examination of pro forma financial information"; the words "auditor", "accountant", and "practitioner" also signal the engagement type [P1, P2]. Released AUD items use more negative and judgment stems ("except", "not", "most likely", "least likely") and cite the source ("According to the AICPA Code of Professional Conduct, ...") [Observed]. 78 MCQs in two testlets of 39 [P2].
- **REG.** Candidates are not tested on specific inflation-indexed amounts, rates, or limitations; wages and compensation exclude overtime and tips unless stated; absent a stated assumption, events are in the current year under the most recent tax law [P1, P2]. Released REG items name individuals (surnames) or say "a taxpayer", and use "current year", "last year", and "year 1" [Observed]. Business law items describe agents, principals, and contracts with named parties. 72 MCQs in two testlets of 36; 8 TBSs [P2].
- **TCP.** The same tax assumptions as REG, plus one difference: when a topic's treatment depends on timing (net operating losses, for example), the question uses real dates so candidates know which law applies [P1, P2]. Application dominates (55-65%). 68 MCQs in two testlets of 34 [P2].
- **BAR.** The same section assumptions as FAR (for-profit by default; government phrases) [P1, P2]. Area I is analysis-heavy (ratios, variances, forecasts, comparisons with budget), and Area III covers governmental reporting in depth. Expect more data-interpretation stems than in FAR. 50 MCQs in two testlets of 25 [P2].
- **ISC.** Remembering and Understanding is 55-65% of the section and MCQs carry 60% of the score, so ISC MCQs are mostly concept and terminology questions drawn from named frameworks (COSO, NIST, SOC reports, PCI DSS, HIPAA, GDPR) [P1, P2]. 82 MCQs in two testlets of 41; 6 TBSs [P2]. The 2027 blueprints narrow the blockchain content [P3].

The four-choice, single-answer format, the absence of all/none of the above and Roman numerals, and the parallel-choice rule hold across AUD, REG, and BEC releases as well as FAR [Observed].

---

## 9. Example questions

These eight questions are original. They illustrate the conventions above, use the book's company names, and include a short explanation for every choice, as the book's component requires. In a chapter, each would go in a `<MultipleChoice>` block (see the template after Example 3), with dollar signs escaped.

### Example 1: Fund selection

*Remembering and Understanding; FAR Area I, Group C (state and local government concepts).*

Bear City levies a hotel occupancy tax. State law requires the city to spend the tax only on promoting tourism. In which fund should Bear City report the tax revenue?

- Capital projects fund
- Enterprise fund
- General fund
- **Special revenue fund** (answer)

Choice explanations:

- *Capital projects fund:* this fund also holds restricted resources, but only those for acquiring or building capital assets. Tourism promotion is an operating purpose.
- *Enterprise fund:* enterprise funds account for activities financed mainly by user charges, such as a utility. A tax is not a fee for services.
- *General fund:* the general fund reports resources not required to be reported elsewhere. This revenue is restricted by law, so it goes elsewhere.
- *Special revenue fund:* special revenue funds report specific revenue sources restricted or committed to purposes other than debt service or capital projects, such as a tax that state law dedicates to tourism.

Overall explanation: a government uses a special revenue fund when a specific revenue source is restricted or committed to a specified purpose other than debt service or capital projects. The hotel tax is legally restricted to tourism promotion.

Conventions shown: "city" signals a government question; a two-sentence stem with a direct question; parallel noun-phrase choices in alphabetical order; each distractor is a neighboring fund a candidate might confuse; the answer is in the last position.

### Example 2: Cash and cash equivalents

*Application; FAR Area II, Group A.*

At December 31, Year 2, Polar Inc. held the following:

| Item | Amount |
|---|---:|
| Checking account, adjusted balance per bank reconciliation | \$45,000 |
| Petty cash | 500 |
| Money market fund | 15,000 |
| U.S. Treasury bill purchased November 15, Year 2, maturing February 10, Year 3 | 30,000 |
| U.S. Treasury bill purchased August 1, Year 2, maturing January 31, Year 3 | 25,000 |
| Customer's check dated January 15, Year 3, received December 28, Year 2 | 2,000 |

What amount should Polar report as cash and cash equivalents in its December 31, Year 2, balance sheet?

- \$60,500
- **\$90,500** (answer)
- \$92,500
- \$115,500

Choice explanations:

- *\$60,500:* leaves out the Treasury bill bought November 15. A Treasury bill is a cash equivalent when its original maturity to the holder is three months or less, and this one's is under three months.
- *\$90,500:* checking (\$45,000), petty cash (\$500), the money market fund (\$15,000), and the November Treasury bill (\$30,000).
- *\$92,500:* counts the postdated customer check. A postdated check is a receivable until its date arrives.
- *\$115,500:* counts the August Treasury bill because it matures one month after year-end. The three-month test uses the original maturity measured from the purchase date, which is six months for this bill.

Overall explanation: cash includes bank balances and petty cash. Cash equivalents are short-term, highly liquid investments with an original maturity of three months or less when acquired; money market funds are commonly treated as cash equivalents under an entity's policy. \$45,000 + \$500 + \$15,000 + \$30,000 = \$90,500.

Conventions shown: a table in the stem with the dollar sign on the first row only; the standard "What amount should ... report as ... in its December 31, Year 2, balance sheet?"; relative years with dates set off by commas; amounts ascending; each distractor is one specific error; two traps (the remaining-maturity test and the postdated check) built from the data.

### Example 3: Equity method carrying amount

*Application; FAR Area II, Group E, Topic 3.*

On January 1, Year 1, Grizzly Inc. paid \$400,000 for 30% of the common stock of Kodiak Corp. and obtained significant influence. The price equaled 30% of the carrying amount of Kodiak's net assets, which equaled their fair value. Kodiak reported net income of \$150,000 for Year 1 and \$200,000 for Year 2 and paid cash dividends of \$50,000 in each year. At December 31, Year 2, the fair value of Grizzly's shares in Kodiak was \$530,000. What amount should Grizzly report as its investment in Kodiak in its December 31, Year 2, balance sheet?

- \$400,000
- \$445,000
- **\$475,000** (answer)
- \$505,000

Choice explanations:

- *\$400,000:* this is cost, as if Grizzly had no significant influence. The equity method adjusts the investment for the investor's share of income and dividends.
- *\$445,000:* this records only Year 2 activity (\$400,000 + \$60,000 - \$15,000). The investment balance carries Year 1 income and dividends forward too.
- *\$475,000:* \$400,000 plus 30% of \$350,000 of income (\$105,000), less 30% of \$100,000 of dividends (\$30,000).
- *\$505,000:* this adds Grizzly's share of income but does not subtract its share of dividends. Dividends from an equity method investee reduce the investment.

Overall explanation: under the equity method, the investment starts at cost, increases by the investor's share of investee income, and decreases by its share of dividends. Because the price equaled the investee's book value and fair value, there is no excess to amortize. \$400,000 + \$105,000 - \$30,000 = \$475,000. The \$530,000 fair value is not used: equity method investments are not remeasured to fair value.

Conventions shown: two named entities because two parties interact; a fact that removes a complication the question is not testing (no excess of cost over book value); an irrelevant fair value that tests whether the candidate knows the measurement basis; a wrong-period distractor and a missed-step distractor; the answer in the third position.

**The same question in the book's syntax** (from `AGENTS.md`):

```md
<MultipleChoice>

On January 1, Year 1, Grizzly Inc. paid \$400,000 for 30% of the common stock of Kodiak Corp. and obtained significant influence. The price equaled 30% of the carrying amount of Kodiak's net assets, which equaled their fair value. Kodiak reported net income of \$150,000 for Year 1 and \$200,000 for Year 2 and paid cash dividends of \$50,000 in each year. At December 31, Year 2, the fair value of Grizzly's shares in Kodiak was \$530,000. What amount should Grizzly report as its investment in Kodiak in its December 31, Year 2, balance sheet?

- \$400,000
  > This is cost, as if Grizzly had no significant influence. The equity method adjusts the investment for the investor's share of income and dividends.
- \$445,000
  > This records only Year 2 activity (\$400,000 + \$60,000 - \$15,000). The investment balance carries Year 1 income and dividends forward too.
- [o] \$475,000
  > Grizzly adds 30% of Kodiak's two years of income (\$105,000) to its \$400,000 cost and subtracts 30% of the dividends (\$30,000).
- \$505,000
  > This adds Grizzly's share of income but does not subtract its share of dividends. Dividends from an equity method investee reduce the investment.

Under the equity method, the investment starts at cost, increases by the investor's share of investee income, and decreases by its share of dividends. Because the price equaled Kodiak's book value and fair value, there is no excess to amortize: \$400,000 + \$105,000 - \$30,000 = \$475,000. The \$530,000 fair value is not used, because equity method investments are not remeasured to fair value.

</MultipleChoice>
```

### Example 4: Income tax expense with a permanent difference and a future enacted rate

*Application; FAR Area III, Group D.*

Panda Industries began operations in Year 1 and reported pretax financial income of \$500,000 for Year 1. That amount includes \$20,000 of interest on municipal bonds, which is exempt from income tax. Tax depreciation exceeded financial statement depreciation by \$80,000; the difference will reverse in Years 2 through 5. The enacted tax rate is 25% for Year 1 and 21% for Year 2 and later years. What amount should Panda report as income tax expense for Year 1?

- \$100,000
- **\$116,800** (answer)
- \$120,000
- \$121,800

Choice explanations:

- *\$100,000:* this is only the current tax on taxable income of \$400,000. Income tax expense also includes the deferred tax on the depreciation difference.
- *\$116,800:* current tax of \$100,000 (25% of \$400,000) plus deferred tax of \$16,800 (21% of the \$80,000 temporary difference).
- *\$120,000:* this measures the deferred tax liability at the Year 1 rate of 25%. Deferred taxes use the enacted rate for the years the difference reverses, 21%.
- *\$121,800:* this taxes the municipal bond interest. That interest is a permanent difference: it is never taxable, so it creates no current or deferred tax.

Overall explanation: taxable income is \$500,000 - \$20,000 - \$80,000 = \$400,000, so current tax expense is \$100,000. The \$80,000 temporary difference creates a deferred tax liability of \$80,000 × 21% = \$16,800. Total income tax expense is \$116,800.

Conventions shown: the tax rates given, including a future enacted rate; a permanent and a temporary difference in one stem; three distractors, each from exactly one error (no deferred tax, the wrong rate, the permanent difference taxed).

### Example 5: Effect of a counterbalancing error

*Analysis (derive the impact of an error); FAR Area III, Group A.*

Kodiak Corp. did not accrue \$12,000 of wages that employees earned in the last week of Year 1. It paid the wages in January, Year 2, and charged them to Year 2 wages expense. The error was never corrected. Ignore income taxes. What is the effect of the error on Kodiak's Year 2 net income and on its retained earnings at December 31, Year 2, respectively?

- Overstated; overstated
- Overstated; no effect
- Understated; understated
- **Understated; no effect** (answer)

Choice explanations:

- *Overstated; overstated:* this is the picture at the end of Year 1, when expense was too low and retained earnings too high. The question asks about Year 2.
- *Overstated; no effect:* this pairs the Year 1 effect on net income with the correct retained earnings effect. In Year 2, expense is too high, so net income is understated.
- *Understated; understated:* this misses that the error counterbalances. The Year 2 understatement offsets the Year 1 overstatement in retained earnings.
- *Understated; no effect:* Year 2 expense includes \$12,000 that belonged to Year 1, so Year 2 net income is understated; by the end of Year 2 the two misstatements cancel in retained earnings.

Overall explanation: omitting an accrual at the end of Year 1 understates Year 1 expense and overstates Year 1 net income and retained earnings. Recording the payment as Year 2 expense overstates Year 2 expense by the same \$12,000, understating Year 2 net income. Over the two years, total expense is correct, so retained earnings at December 31, Year 2, are correct.

Conventions shown: a two-part answer written as pairs in the order the stem names them ("respectively"), the book's substitute for the AICPA's two-column grid; a clarifying "Ignore income taxes"; wrong-period distractors; the answer in the last position.

### Example 6: Lessee's lease liability with given factors

*Application; FAR Area III, Group F.*

On January 1, Year 1, Grizzly Inc. leased equipment from Polar Inc. for five years. Grizzly pays \$40,000 each January 1, beginning January 1, Year 1. The rate implicit in the lease is not readily determinable, and Grizzly's incremental borrowing rate is 8%. Grizzly paid \$3,000 of initial direct costs and classified the lease as an operating lease. The equipment has a useful life of eight years. Present value factors at 8% for five periods are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 3.992710 |
| Present value of an annuity due of \$1 | 4.312127 |

What amount should Grizzly report as its lease liability immediately after making the first payment on January 1, Year 1?

- **\$132,485** (answer)
- \$159,708
- \$172,485
- \$175,485

Choice explanations:

- *\$132,485:* the present value of all five payments is \$40,000 × 4.312127 = \$172,485; after the first payment, the liability is \$172,485 - \$40,000 = \$132,485.
- *\$159,708:* this uses the ordinary annuity factor, as if payments came at year-end. Grizzly pays at the start of each year, so the annuity due factor applies.
- *\$172,485:* this is the present value before the first payment. The payment on January 1, Year 1, settles part of the obligation at once.
- *\$175,485:* this adds the initial direct costs, which are part of the right-of-use asset, not the lease liability.

Overall explanation: a lessee measures the lease liability at the present value of the lease payments not yet paid, discounted at the incremental borrowing rate when the implicit rate is not readily determinable. Classification as operating or finance does not change the initial liability. \$40,000 × 4.312127 = \$172,485, less the \$40,000 paid at commencement, leaves \$132,485. The right-of-use asset would be \$172,485 plus the \$3,000 of initial direct costs, or \$175,485.

Conventions shown: present value factors given to six decimals, including the factor for the wrong timing; precise timing ("immediately after making the first payment"); irrelevant facts (classification, useful life) that test whether the candidate knows they do not affect the initial liability; the answer in the first position.

### Example 7: Subsequent events, with a negative stem

*Remembering and Understanding; FAR Area III, Group G.*

Bear Co.'s financial statements for the year ended December 31, Year 1, will be issued on March 10, Year 2. Each of the following events in February, Year 2, requires Bear to adjust its Year 1 financial statements, **except**

- A customer whose account was past due at year-end files for bankruptcy.
- A lawsuit filed against Bear in Year 1 settles for more than Bear accrued.
- **A storm destroys a warehouse that Bear owned at year-end.** (answer)
- Year-end inventory sells below cost, confirming a decline that existed at year-end.

Choice explanations:

- *Customer bankruptcy:* the customer's financial problems existed at year-end, so the bankruptcy is evidence about the receivable's value at December 31, Year 1, and calls for an adjustment.
- *Lawsuit settlement:* the lawsuit existed at year-end, so the settlement is evidence about the liability at that date and calls for an adjustment.
- *Storm:* the condition (the damage) arose after year-end. It is a nonrecognized subsequent event: Bear discloses it if it is material but does not adjust the Year 1 statements.
- *Inventory sale:* the sale confirms a decline in value that existed at year-end, so it is evidence about the inventory's carrying amount and calls for an adjustment.

Overall explanation: subsequent events that provide additional evidence about conditions that existed at the balance sheet date are recognized in the financial statements. Events about conditions that arose after that date are not recognized, though material ones are disclosed. Only the storm damage arose after December 31, Year 1.

Conventions shown: a sentence-completion stem; a negative word, lowercase and in bold, at the end; complete-sentence choices of similar length, each ending in a period because each is a sentence; the answer in the third position. Prefer the positive form when you can: "Which of the following events in February, Year 2, is a nonrecognized subsequent event?"

### Example 8: NFP net assets with donor restrictions

*Application; FAR Area I, Group B, and Area III, Group C.*

Bruin Community Foundation, a nongovernmental, not-for-profit entity, began operations in Year 1. During Year 1:

| Event | Amount |
|---|---:|
| Cash gifts with no donor restrictions | \$300,000 |
| Board designation of net assets without donor restrictions as a quasi-endowment | 100,000 |
| Cash gift the donor requires to be invested in perpetuity, with the income available for any purpose | 250,000 |
| Cash gift the donor restricted to the literacy program | 80,000 |
| Literacy program expenses incurred and paid | 60,000 |
| Unconditional promise received in December, Year 1, payable in March, Year 2 | 40,000 |
| Promise to give if Bruin raises \$200,000 of new gifts in Year 2 | 50,000 |

Bruin expects to collect both promises in full. What amount should Bruin report as net assets with donor restrictions in its December 31, Year 1, statement of financial position?

- **\$310,000** (answer)
- \$360,000
- \$370,000
- \$410,000

Choice explanations:

- *\$310,000:* the perpetual endowment (\$250,000), the unspent literacy gift (\$80,000 - \$60,000 = \$20,000), and the unconditional promise (\$40,000), which carries an implied time restriction because it is payable in a later period.
- *\$360,000:* this also counts the \$50,000 promise that depends on a matching campaign. A conditional promise is not recognized until its condition is met.
- *\$370,000:* this leaves the full \$80,000 literacy gift restricted. Spending \$60,000 on the program satisfies that much of the restriction and releases it to net assets without donor restrictions.
- *\$410,000:* this counts the board-designated quasi-endowment. Designations by the board are internal decisions; the net assets remain without donor restrictions.

Overall explanation: only donors impose donor restrictions. Net assets with donor restrictions at year-end are \$250,000 + \$20,000 + \$40,000 = \$310,000. The \$300,000 of unrestricted gifts and the \$100,000 board designation are without donor restrictions, and the conditional promise is not recognized.

Conventions shown: the blueprint's NFP phrase; a short table of events in which some figures are not used; three classification distractors, each from one misclassification; the answer in the first position.

**Answer positions across the eight examples:** first (Examples 6 and 8), second (Examples 2 and 4), third (Examples 3 and 7), and last (Examples 1 and 5). Spread them like this within a chapter.

---

## 10. What I could not verify

- How many pretest MCQs each section contains (the AICPA does not publish it).
- Whether current (2024 and later) MCQs include Analysis-level items; all released MCQs through 2023 are tagged Remembering and Understanding or Application.
- Whether the letters A to D appear on the live exam screen, and whether candidates can strike out choices.
- Anything specific about the MCQ interface on the July 2027 platform; the AICPA has said only that the user interface changes.
- Whether the post-launch Core testing windows (ending December 15, March 15, and June 15) mean no Core testing in the rest of those months.
- The contents of the AICPA's 1995 preparation guide (access refused).
- The AICPA's 2024 and 2025 released question sets. Becker reports a 2025 release [S7], but I could only read the 2021-2023 sets, so the observed counts may not reflect the newest items.

---

## Sources

All accessed 2026-12-05.

### Primary

- [P1] AICPA, *Uniform CPA Examination Blueprints*, approved by the Board of Examiners Aug. 18, 2025, effective January 2026. In the repo as `content/CPA Exam Blueprints 2026.pdf`; identical to https://assets.ctfassets.net/rb9cdnjh59cm/5d2r66sSSE8wJRZTqAshlE/f97ec39c394eeb61b20a5824784306df/CPA_Exam_Blueprints_2026.pdf
- [P2] AICPA, *Uniform CPA Examination Blueprints*, approved Sept. 16, 2026, effective January 2027. https://assets.ctfassets.net/rb9cdnjh59cm/71s84dkfo3KEsoLlz4vv6G/c4c2a547b9c16f737b75e5e465031d3c/2609-168676_PA_Pipe_2027_CPAExam_Blueprints_Final.pdf
- [P3] AICPA, *Summary of revisions to the Uniform CPA Examination Blueprints, effective January 1, 2027*. https://assets.ctfassets.net/rb9cdnjh59cm/5CsrSRU2mFGsmWEo9FqwLy/83e5ec97beab5daff376dba518589e75/Summary_of_Changes_to_the_Exam_Blueprints_effective_01012027.pdf
- [P4] AICPA & CIMA, "Learn what is tested on the CPA Exam" (Nov. 12, 2026). https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam
- [P5] AICPA, "2024 Infrastructure Changes to the CPA Exam" (April 6, 2022): elimination of multistage adaptive testing, removal of the authoritative literature library, SpreadJS, calculators. Page: https://www.aicpa-cima.com/resources/download/infrastructure-changes-to-the-cpa-exam-in-2024 ; PDF: https://assets.ctfassets.net/rb9cdnjh59cm/4qZw9ND4KRtVTrb8XcSOJB/5918af32470079a0ca3712ace8ceed62/infrastructure-changes-to-CPA-Exam-in-2024.pdf
- [P6] AICPA & CIMA, CPA Exam frequently asked questions (page dated Oct. 18, 2021, still live): testlet navigation, breaks, radio buttons, calculator and spreadsheet, pretest questions, scoring. https://www.aicpa-cima.com/becomeacpa/cpaexam/forcandidates/faq.html (also https://www.aicpa-cima.com/resources/article/find-answers-to-frequently-asked-questions-about-cpa-exam)
- [P7] AICPA & CIMA, "Practice for the CPA Exam with Sample Tests" (Sept. 11, 2025). https://www.aicpa-cima.com/resources/article/get-familiar-with-the-cpa-exam-by-practicing-with-our-sample-tests
- [P8] AICPA & CIMA Insights, Hannah Pitstick, "CPA Exam user interface changes coming in 2027" (Aug. 19, 2026). https://www.aicpa-cima.com/professional-insights/article/cpa-exam-user-interface-changes-coming-in-2027
- [P9] AICPA & CIMA Insights, Hannah Pitstick, CPA Exam UI and technology changes article (Aug. 31, 2026). https://www.aicpa-cima.com/professional-insights/article/cpa-exam-UI-tech-changes-what-you-need-to-know
- [P10] AICPA & CIMA, "Find out when you'll get your CPA Exam score" (Aug. 31, 2026). https://aicpa-cima.com/resources/article/find-out-when-youll-get-your-cpa-exam-score
- [P11] AICPA & CIMA Insights, Ryan McDonough, "The new CPA Exam, two years in" (July 6, 2026). https://www.aicpa-cima.com/professional-insights/article/the-new-cpa-exam-two-years-in
- [P12] Ken Tysiac, "Getting it right: Crafting the CPA Exam", *Journal of Accountancy* (Oct. 15, 2018; December 2018 issue). https://www.journalofaccountancy.com/news/2018/oct/cpa-exam-question-creation.html and https://www.journalofaccountancy.com/issues/2018/dec/cpa-exam-question-creation/
- [P13] AICPA Released Questions (questions and unofficial answers copyright AICPA, reprinted by UWorld Roger CPA Review with permission). The questions and keys are primary; the explanations in the 2021 and 2022 PDFs are UWorld's and secondary. FAR: https://www.uworld.com/assets/TestInterface/data/cpa/aicpareleasedquestions/2021%20AIPCA%20Released%20Questions%20for%20FAR.pdf ; https://apps.uworld.com/assets/TestInterface/data/cpa/aicpareleasedquestions/2022_AICPA_Questions-FAR.pdf ; https://apps.uworld.com/assets/TestInterface/data/cpa/aicpareleasedquestions/2023_AICPA_Questions-FAR.pdf . AUD, REG, and BEC sets for 2021-2023 at the same locations with the section code in the file name (for example, `2023_AICPA_Questions-AUD.pdf`, `2021%20AIPCA%20Released%20Questions%20for%20REG.pdf`).
- [P14] AICPA, "Retired task-based simulation from the FAR Section of the Uniform CPA Examination" (2025). https://assets.ctfassets.net/rb9cdnjh59cm/Sew7bVCEQISr3ZNNxQorn/35cd091f65fdbd6421cbb248e5cf3412/FAR_TBS.pdf
- [P15] AICPA Board of Examiners, "Testing of H.R. 1: One Big Beautiful Bill Act on the CPA Exam" (Sept. 18, 2025). https://assets.ctfassets.net/rb9cdnjh59cm/7E8iJ3Bqw2n90Ckm3RJokr/be209fa92afc4b6abaed980c3186757f/Testing_of_H.R._1_on_the_CPA_Exam.pdf
- [P16] NASBA, *CPA Exam Candidate Guide* (PDF created Nov. 23, 2026): test center procedures, breaks, scratch paper and calculator, reporting item problems, credit-window rules by jurisdiction. https://nasba.org/candidate-guide/
- [P17] AICPA, *Uniform CPA Examination Preparation Guide* (1995), eGrove, University of Mississippi. https://egrove.olemiss.edu/aicpa_exam/146/ (record page read; the PDF returned HTTP 403, so its contents are unverified)

### Secondary

- [S1] Becker, Shannon Cantor, "CPA Exam 2027 platform changes: what candidates need to know" (Sept. 10, 2026). https://www.becker.com/blog/cpa/cpa-exam-2027-platform-changes-what-candidates-need-to-know
- [S2] UWorld Accounting, "Tips for answering CPA Exam multiple-choice questions" (updated July 21, 2025): four options, pacing by section, no guessing penalty, flagging. https://accounting.uworld.com/blog/cpa-review/multiple-choice-question-tips-cpa-exam/
- [S3] Gleim, "CPA Exam multiple-choice tips" (undated): negative words in bold, irrelevant data, distractors from calculation errors, pacing, pretest items. https://www.gleim.com/cpa-review/cpa-exam-multiple-choice-tips/
- [S4] *CPA Exam For Dummies*, "A strategy for multiple-choice questions on the CPA Exam" (undated): summary of AICPA item-writer guidelines. https://www.dummies.com/article/academics-the-arts/study-skills-test-prep/cpa-exam/a-strategy-for-multiple-choice-questions-on-the-cpa-exam-148404/
- [S5] Jane N. Baldwin, R. Kathy Hurtt, and David Hurtt, "What changes are coming to the 2024 CPA Exam?", *Today's CPA* (TXCPA, March 4, 2023). https://www.tx.cpa/news/todays-cpa-magazine/current-issue/article/march-april-2023/2023/03/04/what-changes-are-coming-to-the-2024-cpa-exam
- [S6] NASBA blog, "A look inside retired FAR simulations" (May 2026). https://nasba.org/blog/2026/05/15/a-look-inside-retired-far-simulations/
- [S7] Becker, "CPA Exam review updates" (notes a July 24, 2025 update adding the 2025 AICPA Released Questions). https://www.becker.com/blog/cpa/cpa-exam-review-updates
