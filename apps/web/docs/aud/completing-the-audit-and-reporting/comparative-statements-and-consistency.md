---
uid: aud-comparative-statements-and-consistency
description: "Consistency and comparative statements: accounting changes, prior periods, and opening balances. Free AUD chapter with practice questions."
---

# Comparative Statements and Consistency

<Picture name="audit" />

Most financial statements show two or more years side by side, and readers compare them. That comparison is only meaningful if the years were prepared on the same basis, so the auditor must evaluate, and sometimes report on, anything that breaks comparability. This chapter covers the consistency evaluation under AICPA auditing standards (GAAS) for nonissuers and PCAOB standards for issuers, the reporting that follows a change in accounting principle or a restatement, how the auditor reports on prior periods in comparative statements, and what changes when the prior period was audited by someone else or was not audited at all.

---

## What Affects Consistency {/* #what-affects-consistency */}

The 2027 blueprint names three factors that can affect the comparability or consistency of financial statements: a **change in accounting principle**, the **correction of a material misstatement** in previously issued statements, and a **material change in classification**. The first two are consistency matters that the auditor's report must address. The third usually is not.

### Change in Accounting Principle {/* #change-in-accounting-principle */}

<Picture name="warehouse" />

A change in accounting principle is a change from one generally accepted principle to another, including a change in the method of applying a principle. Changes come in two kinds:

- **Voluntary changes**, such as Bear Co. switching from FIFO to weighted-average cost for inventory. Management must justify that the new principle is **preferable**, and the auditor evaluates that justification, along with whether the new principle is generally accepted and whether the change is properly accounted for and disclosed.
- **Changes required by a new standard**, such as adopting a new FASB standard on leases or credit losses. Preferability is established by the standard setter.

Under ASC 250, most changes in principle are applied **retrospectively**: the prior periods presented are adjusted as if the new principle had always been used, unless the new standard says otherwise. (ASC 250 reserves the word **restatement** for the correction of an error.)

**Example.** Polar Inc. makes winter coats. Through Year 1, it charged all of its warehouse costs to expense. In Year 2, it starts to include some of them in inventory, and they stay there until the coats are sold. Income was \$500,000 as first reported for Year 1, and it is \$620,000 for Year 2, which looks like growth of \$120,000, or 24%. But \$100,000 of the Year 2 amount is there only because of the new method.

- **Old method in both years:** \$500,000, then \$520,000.
- **New method in both years:** \$600,000, then \$620,000.

Either way, Polar grew by **\$20,000**, not \$120,000. Retrospective application shows readers the second pair of numbers, so that they compare like with like.

```drawing
id: FIG-AUD-01739
# With one method in both years, Polar grew $20,000
text: Two pairs of columns for Polar Inc.'s income. With the old method, Year 1 is $500,000 and Year 2 is $520,000. With the new method, Year 1 is $600,000 and Year 2 is $620,000. Either pair shows growth of $20,000.
slide: aud/14.1/grow/4
columns h=400 $
- (legend) gray Old method
- (legend) green New method
- Year 1 | 500,000 | 600,000
- Year 2 | 520,000 | 620,000
[phone]
table Income | Old method | New method
- Year 1 | $500,000 | $600,000
- Year 2 | 520,000 | 620,000
- (total) Growth | $20,000 | __$20,000__
```

<RealExample logos="trex" title="From LIFO to FIFO, with a letter from the auditor">

Trex, which makes decking out of recycled wood and plastic, made a voluntary change like that. In the fourth quarter of 2025, it switched its inventory from LIFO to FIFO and [applied the new method to the earlier years](https://www.sec.gov/Archives/edgar/data/1069878/000119312526066985/trex-ex99_1.htm) that it presents, so its net income for 2024 went from \$226.4 million to \$238.4 million. [Its auditor wrote a letter](https://www.sec.gov/Archives/edgar/data/1069878/000119312526068732/trex-ex18_1.htm) that calls FIFO preferable in the company's circumstances. It also says: "There are no authoritative criteria for determining a 'preferable' inventory method based on the particular circumstances." The auditor's report has a paragraph about the change.

```drawing
id: FIG-AUD-00381
# Trex's net income for 2024 has two answers
text: Two columns for Trex's net income for 2024, in millions. As first reported, with LIFO, it was $226.4 million. With FIFO, it is $238.4 million.
slide: aud/14.1/hook/3
[left 60]
columns h=380 $
- First reported, with LIFO | 226.4
- Changed to FIFO | 238.4
small In millions. Trex, earnings release, February 2026
[right]
image deck 1:1 w=380
[phone]
columns h=380 $
- First reported, with LIFO | 226.4
- Changed to FIFO | 238.4
small In millions. Trex, earnings release, February 2026
```

</RealExample>

A change in **accounting estimate**, such as revising an asset's useful life, is not a consistency matter. The one exception is a change in estimate effected by a change in principle, such as a change in depreciation method. ASC 250 accounts for it prospectively, like an estimate, but for the auditor's consistency evaluation it is treated as a **change in accounting principle**.

<MultipleChoice id="MCQ-AUD-01058">

In Year 2, Bear Co., a nonissuer, voluntarily changes its method of accounting for inventory from first-in, first-out to weighted-average cost. Its effect is material, and it lowers Year 2 net income. For the auditor to conclude that the change is appropriate, which of the following must be true?

- A new FASB standard requires Bear to make the change
  > Only changes required by a new standard rely on the standard setter for preferability. A voluntary change needs no standard behind it; it needs management's justification.
- The auditor itself prefers the weighted-average method
  > The auditor does not substitute its own preference. Management must justify the new method as preferable, and the auditor evaluates that justification.
- [o] Management has justified the new method as preferable
  > For a voluntary change, management must justify that the new principle is preferable. The auditor evaluates that justification, along with whether the principle is generally accepted and whether the change is properly accounted for and disclosed.
- Bear applies the new method prospectively from Year 2 on
  > ASC 250 applies most changes in principle retrospectively, adjusting the prior periods presented as if the new method had always been used. Prospective application here would be improper accounting for the change.

A change in accounting principle is either voluntary or required by a new standard. For a voluntary change such as Bear's, management must justify that the new principle is preferable; for a required change, the standard setter has established preferability. The auditor evaluates management's justification, along with whether the new principle is generally accepted, whether the change is properly accounted for (under ASC 250, generally by retrospective application), and whether it is adequately disclosed. Whether the change raises or lowers net income is not one of the criteria.

</MultipleChoice>

### Correction of a Material Misstatement {/* #correction-of-a-material-misstatement */}

When management restates previously issued statements to correct a material misstatement, comparability is affected in the same way, and the auditor's report must address it.

#### From an Unacceptable Principle to an Acceptable One {/* #from-an-unacceptable-principle-to-an-acceptable-one */}

<Picture name="pen-change" />

Not every switch in accounting method is a change in accounting principle. ASC 250 treats a change from an accounting principle that is **not** generally accepted to one that is as the **correction of an error**. The old method was never acceptable, so the earlier statements were misstated, and the change fixes them rather than choosing between two acceptable alternatives.

That classification drives the audit consequences. No preferability justification is involved, because preferability is a question only when the entity chooses between acceptable principles. If the effect on previously issued statements is material, management restates the prior periods presented, and the auditor's report includes an emphasis-of-matter paragraph (an explanatory paragraph for issuers) about the correction of a material misstatement, as described under Reporting a Consistency Matter below. The auditor evaluates the restatement and its disclosure as it would any other correction.

**Example.** Panda Industries, a nonissuer, has always written off uncollectible receivables only when they go bad, the direct write-off method, although its credit losses are material. In Year 2 it adopts an allowance for expected credit losses, as GAAP requires, and restates its Year 1 statements, which are presented with Year 2. The auditor treats the change as the correction of a material misstatement, not as a voluntary change in principle, and adds an emphasis-of-matter paragraph about the restatement.

<MultipleChoice id="MCQ-AUD-01059">

Grizzly Industries, a nonissuer, had expensed small equipment purchases that were material in total, contrary to GAAP. In Year 2, it begins capitalizing them and restates its Year 1 statements, presented with Year 2. The effect is material. How should the auditor treat the change?

- As a voluntary change in principle that management must justify as preferable
  > Preferability is the test when an entity chooses between two acceptable principles. Expensing material equipment purchases was never acceptable, so there is no choice to justify.
- As a change in accounting estimate, applied prospectively from Year 2 on
  > A change in estimate revises a judgment, such as a useful life, based on new information. Moving from an unacceptable method to GAAP corrects an error, and the prior period is restated.
- As a reclassification, which needs no paragraph in the auditor's report
  > A reclassification changes where amounts are presented. This change alters the amounts themselves, capitalizing costs that were expensed, and corrects a misstatement.
- [o] As the correction of a misstatement, with an emphasis-of-matter paragraph
  > ASC 250 treats a change from a principle that is not generally accepted to one that is as the correction of an error, and the restatement of material previously issued amounts calls for an emphasis-of-matter paragraph.

ASC 250 treats a change from an accounting principle that is not generally accepted to one that is generally accepted as the correction of an error. Grizzly's old practice misstated its statements, so the change corrects a misstatement rather than choosing between acceptable principles, and no preferability justification is involved. Because the restatement of Year 1 is material, AICPA auditing standards require an emphasis-of-matter paragraph about the correction of a material misstatement in previously issued financial statements.

</MultipleChoice>

### Material Change in Classification {/* #material-change-in-classification */}

<Picture name="filing-cabinet" />

A reclassification, such as moving a line item from operating expenses to cost of sales in both years, generally is not a consistency matter, because both periods are presented on the same basis after the change. The auditor evaluates whether the reclassification and its disclosure are appropriate. If the "reclassification" is really the correction of a misstatement or a change in principle, it is treated as such.

```drawing
id: FIG-AUD-00382
# Which changes does the report have to mention?
text: Two groups of changes. If the effect is material, the auditor's report has a paragraph about a change in principle, a corrected misstatement, and a change in depreciation method. It usually has none about a new estimate, such as a longer useful life, or about a line that moves in both years.
slide: aud/14.1/kinds
buckets h=210
- ![two-books] A paragraph, if material
  - A change in principle
  - A corrected misstatement
  - A new depreciation method
- ![moved-accounts] Usually no paragraph
  - A new estimate, such as a useful life
  - A line that moves in both years
```

---

## Reporting a Consistency Matter {/* #reporting-a-consistency-matter */}

If a change in accounting principle or the correction of a material misstatement has a material effect on the financial statements, the auditor's report on a nonissuer includes an **emphasis-of-matter paragraph** under AICPA auditing standards. The paragraph appears in its own section, describes the change or the correction, refers to the note that explains it, and states that the auditor's opinion is not modified. For issuers, PCAOB standards require an **explanatory paragraph** with the same purpose.

**Example language:**

> *As discussed in Note 4 to the financial statements, in Year 2 the Company changed its method of accounting for inventory from the first-in, first-out method to the weighted-average method. Our opinion is not modified with respect to this matter.*

<Picture name="calendar" />

How long the paragraph stays depends on how the change was applied. For a change in principle applied **retrospectively** to all periods presented, the paragraph is needed only in the year of the change. For a change that is not applied retrospectively (Grizzly Industries switching from double-declining-balance to straight-line depreciation, for example), the paragraph continues in later years' reports until every period presented uses the new principle.

Suppose that Grizzly presents three years of statements and makes its change in Year 3:

```drawing
id: FIG-AUD-00383
# How long the paragraph about new depreciation stays
text: Three reports, each with three years of Grizzly Industries' statements. The report for Year 3 presents two years with the old method and one with the new, so it has the paragraph. The report for Year 4 presents one year with the old method and two with the new, so it still has it. The report for Year 5 presents three years with the new method, so it has none.
slide: aud/14.1/para/4
svg h=590
<text class="ax" x="0" y="34">Report for</text><text class="ax" x="400" y="34">Years presented</text><text class="ax" x="1400" y="34">Paragraph?</text>
<text x="0" y="132" font-weight="500">Year 3</text><bar x="400" y="78" width="270" class="gray" /><text x="400" y="204">Year 1, old</text><bar x="710" y="78" width="270" class="gray" /><text x="710" y="204">Year 2, old</text><bar x="1020" y="78" width="270" class="green" /><text x="1020" y="204">Year 3, new</text><text x="1400" y="132" font-weight="500">Yes</text>
<text x="0" y="312" font-weight="500">Year 4</text><bar x="400" y="258" width="270" class="gray" /><text x="400" y="384">Year 2, old</text><bar x="710" y="258" width="270" class="green" /><text x="710" y="384">Year 3, new</text><bar x="1020" y="258" width="270" class="green" /><text x="1020" y="384">Year 4, new</text><text x="1400" y="312" font-weight="500">Yes</text>
<text x="0" y="492" font-weight="500">Year 5</text><bar x="400" y="438" width="270" class="green" /><text x="400" y="564">Year 3, new</text><bar x="710" y="438" width="270" class="green" /><text x="710" y="564">Year 4, new</text><bar x="1020" y="438" width="270" class="green" /><text x="1020" y="564">Year 5, new</text><text x="1400" y="492" font-weight="500">No</text>
[phone]
svg w=760 h=750
<text x="0" y="44" font-weight="500">Report for Year 3</text><text x="760" y="44" text-anchor="end">A paragraph</text><bar x="0" y="70" width="236" class="gray" /><text x="0" y="196">Year 1, old</text><bar x="262" y="70" width="236" class="gray" /><text x="262" y="196">Year 2, old</text><bar x="524" y="70" width="236" class="green" /><text x="524" y="196">Year 3, new</text>
<text x="0" y="314" font-weight="500">Report for Year 4</text><text x="760" y="314" text-anchor="end">A paragraph</text><bar x="0" y="340" width="236" class="gray" /><text x="0" y="466">Year 2, old</text><bar x="262" y="340" width="236" class="green" /><text x="262" y="466">Year 3, new</text><bar x="524" y="340" width="236" class="green" /><text x="524" y="466">Year 4, new</text>
<text x="0" y="584" font-weight="500">Report for Year 5</text><text x="760" y="584" text-anchor="end">No paragraph</text><bar x="0" y="610" width="236" class="green" /><text x="0" y="736">Year 3, new</text><bar x="262" y="610" width="236" class="green" /><text x="262" y="736">Year 4, new</text><bar x="524" y="610" width="236" class="green" /><text x="524" y="736">Year 5, new</text>
```

The opinion itself is modified only if something is wrong with the change: the new principle is not generally accepted, the method of accounting for the change is inappropriate, management cannot justify a voluntary change as preferable, or the disclosure is inadequate. If the effect is material, those problems lead to a qualified or adverse opinion.

<MultipleChoice id="MCQ-AUD-01060">

Kodiak Partners, a nonissuer, presents comparative financial statements for Year 1 and Year 2. Each of the following matters arose in Year 2, has a material effect, and is properly accounted for and disclosed. Which of the following matters requires Kodiak's auditor to include an emphasis-of-matter paragraph in its report on the Year 2 statements?

- [o] A change from units-of-production to straight-line depreciation
  > A change in depreciation method is a change in estimate effected by a change in principle. ASC 250 applies it prospectively, but the auditor's consistency evaluation treats it as a change in accounting principle, which calls for the paragraph.
- A change in the estimated useful lives of delivery trucks from 5 to 8 years
  > A change in accounting estimate is accounted for prospectively and is not a consistency matter, so the report needs no paragraph about it.
- A reclassification of freight costs to cost of sales in both years presented
  > A reclassification applied to both years leaves them comparable, so it generally is not a consistency matter. The auditor evaluates only whether it is appropriate and disclosed.
- A Year 2 inventory error that the auditor found and Kodiak corrected before issuance
  > Correcting a current-year misstatement before the statements are issued is an ordinary audit adjustment. Only the correction of a material misstatement in previously issued statements is a consistency matter.

Under AICPA auditing standards, two kinds of matters affect consistency and require an emphasis-of-matter paragraph when material: a change in accounting principle and the correction of a material misstatement in previously issued financial statements. A change in depreciation method counts as a change in principle for this purpose even though it is accounted for prospectively, and because it is not applied retrospectively, the paragraph appears in later reports too until every period presented uses straight-line depreciation. Changes in estimates, reclassifications applied to all periods, and corrections of current-year errors before issuance do not affect consistency.

```drawing
id: FIG-AUD-01347
# Booked like an estimate, reported like a principle
text: A table. An estimate, In the statements: Year 2 and later; In the report: No paragraph. A depreciation method, In the statements: Year 2 and later; In the report: A paragraph. Another principle, In the statements: All years restated; In the report: A paragraph.
table New in Year 2 | In the statements | In the report
- An estimate | Year 2 and later | No paragraph
- A depreciation method | Year 2 and later | __A paragraph__
- Another principle | All years restated | A paragraph
[phone]
table New in Year 2 | Years changed | Paragraph
- An estimate | Year 2 on | No
- A depreciation method | Year 2 on | __Yes__
- Another principle | All years | Yes
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01061">

In Year 2, Panda Industries, a nonissuer, made a material change from FIFO to weighted-average inventory cost, applied retrospectively to all periods presented, and the auditor added an emphasis-of-matter paragraph. Should the auditor's report on the comparative Year 2 and Year 3 statements include that paragraph?

- Yes, because Year 2, the year of the change, is still presented
  > The paragraph carries into later reports only for a change that is not applied retrospectively, until every period presented uses the new principle. Presenting the year of a retrospective change again does not bring it back.
- [o] No, because the change was applied retrospectively to all periods
  > A change applied retrospectively to all periods presented leaves every period on the same basis, so the paragraph is needed only in the report for the year of the change.
- Yes, but as an other-matter paragraph rather than an emphasis-of-matter one
  > A change in accounting principle is disclosed in the financial statements, so any paragraph about it would be an emphasis-of-matter paragraph. Here none is needed.
- No, because consistency paragraphs apply only to audits of issuers
  > Consistency matters are reported for both kinds of entity: nonissuers through an emphasis-of-matter paragraph under AICPA auditing standards, and issuers through an explanatory paragraph under PCAOB standards.

Under AICPA auditing standards, a material change in accounting principle calls for an emphasis-of-matter paragraph in the report for the period of the change. How long it stays depends on how the change was applied. A change that is not applied retrospectively, such as a change in depreciation method, keeps the paragraph in later reports until every period presented uses the new principle. A change applied retrospectively to all periods presented, like Panda's, puts every period on the same basis at once, so the paragraph is needed only in the year of the change, and the Year 3 report omits it.

```drawing
id: FIG-AUD-01348
# Restate every year, and the paragraph lasts one report
text: A table. To all periods, like Panda's, Year 2 report: A paragraph; Year 3 report: None. From Year 2 on, Year 2 report: A paragraph; Year 3 report: A paragraph, while Year 1 or an older year still shows.
table How the change was applied | Year 2 report | Year 3 report
- To all periods, like Panda's | A paragraph | __None__
- From Year 2 on | A paragraph | A paragraph, while Year 1 or an older year still shows
[phone]
table Applied | Year 2 | Year 3
- To all periods | A paragraph | __None__
- From Year 2 on | A paragraph | A paragraph, if Year 1 shows
```

</MultipleChoice>

---

## Reporting on Prior Periods {/* #reporting-on-prior-periods */}

### The Continuing Auditor Updates the Prior-Period Opinion {/* #the-continuing-auditor-updates-the-prior-period-opinion */}

When the same auditor audited both years presented, the current report expresses an opinion on both. The auditor **updates** the opinion on the prior period, taking into account what was learned in the current audit.

| Situation | What the auditor does |
|---|---|
| Nothing has changed | Expresses the same opinion on the prior period in the current report |
| The prior period was restated to correct a material misstatement | Expresses an opinion on the restated prior period and includes an emphasis-of-matter paragraph about the restatement |
| The opinion on the prior period now differs from the one originally issued (for example, a qualification has been resolved because the statements were revised) | Expresses the new opinion and adds an **other-matter paragraph** giving the date and type of the earlier opinion, the substantive reasons for the different opinion, and the fact that the updated opinion differs |

**Example.** Kodiak Partners restates its Year 1 financial statements to correct a material revenue recognition error. The same firm audited both years. The Year 2 report expresses an opinion on the restated Year 1 statements and includes an emphasis-of-matter paragraph about the restatement.

The second and third rows of the table can apply separately or together, so ask two questions about the prior year. Did the opinion change? If so, the report needs an other-matter paragraph. Were the numbers changed to correct an error? If so, it needs an emphasis-of-matter paragraph. Under PCAOB standards, both are explanatory paragraphs.

**Example.** One firm audits Kodiak Marine Co., which sells motorboats, in both years. At the end of Year 1, \$600,000 of its boats were with a dealer overseas that did not let the auditor in, and there was no other evidence for them, so the opinion on Year 1 was qualified. Here is what the Year 2 report needs in three cases:

- **The evidence comes.** The dealer opens its doors and its records, and the boats were there. The opinion on Year 1 becomes unmodified, and no number changed, so the report has only an **other-matter** paragraph.
- **A missed error is fixed.** Suppose instead that the opinion on Year 1 was unmodified, but it had missed an error, which Kodiak Marine now corrects. The opinion stays unmodified, and the numbers changed, so the report has only an **emphasis-of-matter** paragraph.
- **A known error is fixed.** Suppose that the opinion on Year 1 was qualified for an error, and Kodiak Marine now corrects it. The opinion changed, and so did the numbers, so the report has **both** paragraphs.

```drawing
id: FIG-AUD-01740
# One paragraph, the other, or both
text: A table of three things that can happen to Year 1 when the same firm audits Year 2. When missing evidence is obtained, the report needs an other-matter paragraph and no emphasis of matter. When an error that the auditor had missed is fixed, it needs an emphasis of matter and no other matter. When an error that the auditor had qualified for is fixed, it needs both.
slide: aud/14.5/which/2
table What happened to Year 1 | Other matter | Emphasis of matter
- We got the missing evidence | __Yes__ | No
- An error we had missed was fixed | No | __Yes__
- An error we had qualified for was fixed | __Yes__ | __Yes__
```

Each year gets its own opinion, and the two need not be the same. Both AICPA and PCAOB standards allow one report to express, say, a qualified opinion on one year and an unmodified opinion on the other.

**Example.** In Year 2, Kodiak Marine Co. went to its first boat shows. It recorded the \$240,000 that they cost as an asset, although under GAAP that is an advertising expense, and it will not correct the error, which is material but not pervasive. There were no boat shows in Year 1. So the report expresses an unmodified opinion on Year 1 and a qualified opinion on Year 2, and the paragraph that explains the \$240,000 is about Year 2 only.

If the auditor learns that previously issued statements are materially misstated and management will not correct them, the auditor takes steps to prevent future reliance on the earlier report, as described in [Subsequent Events](./subsequent-events.md).

<MultipleChoice id="MCQ-AUD-01062">

The auditor of Grizzly Industries, a nonissuer, qualified its Year 1 opinion for lack of evidence about an equity method investment. The investee's audited statements now provide it, so the updated Year 1 opinion is unmodified. What should the Year 2 report include about the change?

- No mention of the earlier opinion, since the updated opinion is unmodified
  > When the updated opinion on a prior period differs from the one originally issued, the auditor must explain the change, so readers of the earlier report know the qualification no longer applies.
- [o] An other-matter paragraph on the earlier qualified opinion and the change
  > The paragraph gives the date of the earlier report, the type of opinion expressed, and the substantive reasons for the different opinion, and states that the updated opinion differs.
- An emphasis-of-matter paragraph about the Year 1 investment balance
  > An emphasis-of-matter paragraph points to a matter disclosed in the financial statements. A change in the auditor's opinion is a matter about the audit and the report, not about Grizzly's notes.
- The qualified opinion on Year 1, repeated as it was originally issued
  > A continuing auditor updates its opinion on the prior period in light of what it learned in the current audit. Repeating an opinion it no longer holds would mislead readers.

A continuing auditor reports on both years and updates the opinion on the prior period. Here the evidence that was missing a year ago is now available, so the opinion on Year 1 becomes unmodified. Because that differs from the opinion originally issued, AICPA auditing standards require an other-matter paragraph that discloses the date of the previous report, the type of opinion previously expressed, the substantive reasons for the different opinion (the missing evidence is now available), and that the updated opinion differs. No emphasis-of-matter paragraph is needed, because nothing in the statements was restated or changed.

```drawing
id: FIG-AUD-01349
# The opinion on Year 1 changed, and the statements did not
text: A table. Evidence on the investment, First report: Missing; Year 2 report: Obtained. Statements, First report: As issued; Year 2 report: The same. Opinion, First report: Qualified; Year 2 report: Unmodified.
table Year 1 | First report | Year 2 report
- Evidence on the investment | Missing | Obtained
- Statements | As issued | The same
- (total) Opinion | Qualified | __Unmodified__
```

</MultipleChoice>

### A Predecessor Audited the Prior Period {/* #a-predecessor-audited-the-prior-period */}

<Picture name="pass-file" />

When the prior year was audited by a different firm, the predecessor's report may or may not be presented again.

**If the predecessor's report is reissued**, both reports appear. Management, not the successor, asks the predecessor to reissue. Before doing so, the predecessor reads the current financial statements, compares the prior-period statements it reported on with those now presented, and obtains **representation letters** from management and from the successor auditor (the successor's letter states whether its audit revealed anything that might materially affect the prior-period statements).

<RealExample logos="t-mobile" title="Three years of income, two auditors' reports">

T-Mobile's annual report for 2023 is an example. The company had changed auditors in 2022, and [the filing](https://www.sec.gov/Archives/edgar/data/1283699/000128369924000008/tmus-20231231.htm) presents three years of income, so it has two auditors' reports. Its new auditor's covers 2022 and 2023. The one from the auditor before it covers 2021 only and keeps its original date. Each firm answers only for the years that it audited. T-Mobile is an issuer, so it had to file its predecessor's report.

```drawing
id: FIG-AUD-00384
# Two auditors in one annual report
text: A timeline of the three years in T-Mobile's 2023 annual report, with who audited each. The predecessor audited 2021, and its report is dated February 11, 2022. The successor audited 2022 and 2023, and its report is dated February 2, 2024.
slide: aud/14.1/other
timeline 0..9 pad=0
- year gray 0..3 2021
- year gray 3..6 2022
- year gray 6..9 2023
- span gray 0..3 The predecessor
- span green 3..9 The successor
table Whose report | It covers | Its date
- The predecessor | 2021 only | February 11, 2022
- The successor | 2022 and 2023 | February 2, 2024
small T-Mobile US, Form 10-K for 2023, Item 8
```

</RealExample>

<Picture name="report" />

**If the predecessor's report is not reissued**, the successor includes an **other-matter paragraph** stating that the prior-period statements were audited by another auditor, the date of that report, the type of opinion, and, if the opinion was modified, the reasons. If the predecessor's report included an emphasis-of-matter or other-matter paragraph, the successor's paragraph also describes its nature. The successor does not name the predecessor unless the predecessor's practice was acquired by or merged with the successor's.

> *The financial statements of Sloth Security as of and for the year ended December 31, Year 1, were audited by other auditors, whose report dated March 15, Year 2, expressed an unmodified opinion on those statements.*

If the prior-period statements have since been restated, the other-matter paragraph says that the predecessor reported on the statements **before** the restatement. The successor may also be engaged to audit the restatement adjustments and report on them.

The communication between successor and predecessor **before** the engagement is accepted is a separate matter, covered in [Engagement Acceptance and Terms](../ethics-professional-responsibilities-and-general-principles/engagement-acceptance-and-terms.md).

<MultipleChoice id="MCQ-AUD-01063">

Kodiak Partners, a nonissuer, asks its predecessor auditor to reissue its unmodified report on the Year 1 financial statements for presentation with the successor's report on Year 2. Which of the following should the predecessor do before reissuing its report?

- Perform its own audit procedures on Kodiak's Year 2 transactions
  > The predecessor is not engaged to audit Year 2. It reads the Year 2 statements, but it does not audit the later period.
- Review the successor's Year 2 audit documentation in detail
  > The predecessor relies on the successor's representation letter, which states whether the successor's audit revealed anything that might materially affect the Year 1 statements. It does not review the successor's working papers.
- Redate its report to the date of the successor's report
  > A reissued report keeps its original date. The predecessor dual-dates it only if a later event requires revising the report or the Year 1 statements.
- [o] Obtain representation letters from management and the successor
  > Before reissuing, the predecessor reads the current statements, compares the Year 1 statements it reported on with those now presented, and obtains representation letters from Kodiak's management and from the successor auditor.

A predecessor whose report is reissued is still responsible for it, so it checks whether anything since its original report date affects the Year 1 statements. It reads the current-period statements, compares the prior-period statements it reported on with the ones now presented, and obtains representation letters from the former client's management and from the successor. The successor's letter states whether its audit revealed anything that might materially affect the prior-period statements. The predecessor does not audit the later period or review the successor's working papers, and its report keeps its original date unless a revision requires dual dating.

```drawing
id: FIG-AUD-01350
# Two letters cover the time since the first report
text: A timeline. First report: The predecessor's work ends. Before it reissues: Management and the successor write. A period: The predecessor's audit. A period: What did it miss?
timeline 0..24 pad=0
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- 14.5 w=420 First report ;; The predecessor's work ends
- 23 ^ w=420 Before it reissues ;; Management and the successor write
- span gray 0..14.5 The predecessor's audit
- span green 14.5..23 __What did it miss?__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01064">

Honeycomb & Hollow LLP audits Year 2 for Polar Inc., a nonissuer. An unrelated firm's unmodified report on the comparative Year 1 statements, dated March 3, Year 2, will not be reissued. Which of the following should Honeycomb & Hollow's report include about Year 1?

- The predecessor firm's name, so that readers can identify it
  > The successor does not name the predecessor unless the predecessor's practice was acquired by or merged with the successor's, which did not happen here.
- The successor's own opinion on the Year 1 financial statements
  > Honeycomb & Hollow did not audit Year 1, so it has no basis for an opinion on it. Its opinion covers only Year 2.
- A statement that the successor reviewed the predecessor's working papers
  > The successor may not base its opinion in part on the predecessor's work, so its report does not describe the predecessor's working papers or its review of them.
- [o] The date of the predecessor's report and the type of opinion expressed
  > When the predecessor's report is not reissued, the successor's other-matter paragraph states that other auditors audited the prior period, the date of their report, and the type of opinion, with the reasons if it was modified.

When a predecessor audited the prior period and its report is not reissued, the successor's report on the comparative statements includes an other-matter paragraph stating that the prior-period statements were audited by other auditors, the date of their report, the type of opinion expressed, the reasons if the opinion was modified, and the nature of any emphasis-of-matter or other-matter paragraph in that report. The successor does not name the predecessor unless the predecessor's practice was acquired by or merged with the successor's, and its own opinion covers only the year it audited.

```drawing
id: FIG-AUD-01351
# Each firm answers for the year it audited
text: A timeline. March 3: The report on Year 1, not reissued. A period: An unrelated firm. A period: Honeycomb & Hollow. Honeycomb gives the date and the opinion of the other firm's report, and not its name.
timeline 0..24 pad=0
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- 14.1 w=420 March 3 ;; The report on Year 1, // not reissued
- span gray 0..12 An unrelated firm
- span green 12..24 Honeycomb & Hollow
small Honeycomb gives the date and the opinion of the other firm's report, and not its name.
```

</MultipleChoice>

#### When the Prior Period Needs Revision {/* #when-the-prior-period-needs-revision */}

<Picture name="old-folder" />

Sometimes the successor's work turns up evidence that the statements the predecessor reported on are wrong. Under AICPA auditing standards, if the successor becomes aware of information that leads it to believe the prior-period statements may require revision, it asks management to inform the predecessor and to arrange for the three parties to discuss the information and try to resolve the matter. The successor also gives the predecessor any information the predecessor may need to decide whether its report can still be relied on. If management refuses to inform the predecessor, or the successor is not satisfied with how the matter is resolved, the successor evaluates the implications for the current audit and whether to withdraw from the engagement, and it may consult legal counsel.

**Example.** While auditing Year 2, the successor finds that Kodiak Marine Co. recorded the sale of a boat for \$150,000 on December 20, Year 1, but the customer did not get the boat until January 8, Year 2. The sale belongs in Year 2, so Year 1, which the predecessor audited, may need to be revised. The successor does not call the predecessor on its own. It asks management to tell the predecessor and to bring the three of them together.

```drawing
id: FIG-AUD-00385
# When the successor thinks the prior period is wrong
text: Two questions, in order. Will management tell the predecessor? If not, the successor evaluates the effect on its audit and whether to withdraw. Is the matter resolved, after management, the predecessor, and the successor talk? If not, the same. If both are yes, the prior period is revised if it needs to be.
slide: aud/14.1/before/2
fork
- Will management tell the predecessor? | No > Consider withdrawing
- Do the three resolve it? ;; Management, predecessor, successor | No > Consider withdrawing
- (end) Revise the prior period, if needed
```

If the prior period is restated and the predecessor does not reissue its report, the successor's other-matter paragraph says that the predecessor reported on the statements before the restatement. The successor may also be engaged to audit the restatement adjustments. If it does and is satisfied with them, its report adds a paragraph stating that it audited the adjustments described in the relevant note, that in its opinion they are appropriate and have been properly applied, and that it was not engaged to audit, review, or apply any procedures to the prior-period statements other than with respect to the adjustments, so it does not express an opinion or any other form of assurance on those statements as a whole. Either way, the restatement corrects a material misstatement in previously issued statements, so the successor's report also includes the emphasis-of-matter paragraph that GAAS requires for it (see [Reporting a Consistency Matter](#reporting-a-consistency-matter)).

<MultipleChoice id="MCQ-AUD-01065">

During its first audit of Bear Co., a nonissuer, Honeycomb & Hollow LLP finds that inventory may be materially overstated in the comparative Year 1 financial statements, which another firm audited. What should Honeycomb & Hollow do first about the possible misstatement?

- [o] Ask management to tell the predecessor and arrange a three-way meeting
  > When the successor believes that statements the predecessor reported on may require revision, it asks management to inform the predecessor and to arrange for the three parties to discuss the matter and try to resolve it.
- Express a qualified opinion on Year 1 in the Year 2 auditor's report
  > Honeycomb & Hollow did not audit Year 1 and expresses no opinion on it. Whether Year 1 needs revision is first a matter for management and the predecessor.
- Contact the predecessor directly, without telling Bear's management first
  > The successor works through management, which is responsible for its statements and must consent to communications with the predecessor. It asks management to inform the predecessor.
- Withdraw from the engagement before doing any further work
  > Withdrawal is something the successor considers only if management refuses to inform the predecessor or the matter is not resolved to the successor's satisfaction.

Under AICPA auditing standards, a successor that comes across information suggesting the predecessor's statements may require revision asks management to inform the predecessor and to arrange a meeting of the three parties to discuss and attempt to resolve the matter, and gives the predecessor any information it may need. Only if management refuses or the successor is not satisfied with the resolution does the successor evaluate the implications for its own audit and whether to withdraw, possibly with legal advice.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01066">

Polar Inc., a nonissuer, restates its Year 1 statements for a material error. The predecessor auditor will not reissue its report. Honeycomb & Hollow LLP audits Year 2 and the restatement adjustments, which it finds appropriate and properly applied. What does its report say about Year 1?

- It expresses an opinion on the restated Year 1 statements as a whole
  > The firm audited only the adjustments, not the rest of the Year 1 statements, so it has no basis for an opinion on Year 1 as a whole.
- [o] It reports on the adjustments but gives no assurance on Year 1 as a whole
  > The successor states that it audited the adjustments and that they are appropriate and properly applied, and that it expresses no opinion or other assurance on the Year 1 statements as a whole.
- It omits any mention of the predecessor's earlier report on Year 1
  > The predecessor's report is not reissued, so the other-matter paragraph about it remains, noting that the predecessor reported on the statements before the restatement.
- It names the predecessor and describes the error that firm failed to detect
  > The successor does not name the predecessor, absent an acquisition or merger of the practices, and its report does not comment on the predecessor's audit.

When a restated prior period was audited by a predecessor whose report is not reissued, the successor's other-matter paragraph states that the predecessor reported on the statements before the restatement. If the successor is engaged to audit the restatement adjustments and is satisfied with them, it adds a paragraph stating that it audited the adjustments described in the note, that in its opinion they are appropriate and properly applied, and that it was not engaged to audit, review, or apply procedures to the Year 1 statements other than with respect to the adjustments, so it expresses no opinion or other assurance on them as a whole. Because Year 1 was restated to correct a material misstatement, the report also includes the emphasis-of-matter paragraph about the restatement that GAAS requires.

</MultipleChoice>

### The Prior Period Was Not Audited {/* #the-prior-period-was-not-audited */}

If the prior-period statements were reviewed or compiled rather than audited, the current audit report includes an **other-matter paragraph** that states the level of service performed in the prior period, the date of that report, any material modifications noted in it, and (for a review) that a review is substantially less in scope than an audit and does not result in an opinion, or (for a compilation) that the accountant did not provide any assurance. The auditor's opinion covers only the current period.

<MultipleChoice id="MCQ-AUD-01067">

Panda Industries, a nonissuer, presents comparative statements for Year 1, which were reviewed under the SSARSs, and Year 2, which were audited. The unmodified review report is not reissued. Which of the following should the audit report's other-matter paragraph state about Year 1?

- [o] That a review is substantially less in scope than an audit
  > For a prior period that was reviewed, the paragraph states the level of service and the date of the review report, and that a review is substantially less in scope than an audit and does not provide a basis for an opinion.
- That the accountant did not provide any assurance on Year 1
  > That is the wording for a prior period that was compiled. A review provides limited assurance, so the paragraph instead describes the review as substantially less in scope than an audit.
- That the auditor's opinion covers both Year 1 and Year 2
  > Only Year 2 was audited, so the opinion covers only Year 2. The other-matter paragraph describes the service performed on Year 1 instead.
- That a review provides reasonable assurance on Year 1
  > A review provides limited assurance, not reasonable assurance. Reasonable assurance comes only from an audit.

When the prior period was reviewed or compiled rather than audited, the current report includes an other-matter paragraph stating the level of service performed in the prior period, the date of that report, and any material modifications noted in it. For a review, it adds that a review is substantially less in scope than an audit and does not provide a basis for an opinion on the financial statements as a whole. For a compilation, it says instead that the accountant did not provide any assurance. Either way, the auditor's opinion covers only the period audited.

</MultipleChoice>

---

## Initial Audits and Opening Balances {/* #initial-audits-and-opening-balances */}

In the first year a firm audits an entity, the auditor must obtain sufficient appropriate evidence that the **opening balances** do not contain misstatements that materially affect the current period, and that accounting policies have been applied consistently (or that changes were properly accounted for and disclosed). Reviewing the predecessor's working papers is often the most efficient source of that evidence, supplemented by procedures in the current year, such as testing the collection of opening receivables.

| Opening balance situation | Effect on the current report |
|---|---|
| Opening balances are supported | No effect |
| The auditor cannot obtain sufficient evidence about opening balances | Qualified opinion or disclaimer on the results of operations and cash flows; the ending balance sheet may still receive an unmodified opinion |
| Opening balances contain a misstatement that materially affects the current period and is not properly corrected | Qualified or adverse opinion, depending on pervasiveness |

<Picture name="coat-count" />

Inventory shows why the results can be in doubt while the ending balance sheet is not. In a new firm's first audit of Polar Inc., which makes winter coats, the auditor observes the count of closing inventory, \$450,000. Nobody can support the opening inventory of \$300,000. If that amount is wrong, cost of sales is wrong by the same amount, and so is income before taxes. The closing inventory on the balance sheet is not affected.

```drawing
id: FIG-AUD-00386
# Opening inventory goes into cost of sales
text: A running total for Polar Inc., in its first audit by a new firm. Opening inventory of $300,000, plus $1,050,000 of coats made, less closing inventory of $450,000, is cost of sales of $900,000.
slide: aud/14.1/begins
bridge h=420 $
- (start) Opening // inventory | 300,000
- Coats // made | +1,050,000
- Closing // inventory | -450,000
- (total) Cost // of sales | 900,000
[phone]
bridge h=420 $
- (start) Coats at start | 300
- Coats made | +1,050
- Coats at end | -450
- (total) Cost of sales | 900
small In thousands of dollars
```

<MultipleChoice id="MCQ-AUD-01068">

In its first audit of Polar Inc., a nonissuer, the auditor needs evidence about the January 1, Year 2, balances. The predecessor, which expressed an unmodified opinion on Year 1, will share its audit documentation. Which of the following would most efficiently provide that evidence?

- The predecessor's audit report on the Year 1 financial statements
  > The report states the predecessor's conclusion but gives no evidence about the balances themselves, and the successor may not base its own opinion in part on the predecessor's report.
- Management's written representation about the opening balances
  > Written representations support other evidence but cannot by themselves provide sufficient appropriate evidence about opening balances.
- [o] The predecessor's audit documentation for the Year 1 audit
  > Reviewing the predecessor's documentation shows what evidence it obtained about the Year 1 closing balances, at far less cost than repeating the work. The successor supplements it with current-year procedures.
- A reaudit of every Year 1 balance sheet account
  > A reaudit would provide evidence, but at much greater cost than reviewing the work already done. The successor adds specific procedures on opening balances only where the predecessor's work and current-year procedures are not enough.

In an initial audit, the auditor needs evidence that opening balances are free of misstatements that materially affect the current period and that accounting policies were applied consistently. When a predecessor audited the prior year, reviewing its audit documentation is usually the most efficient source of that evidence. The successor adds procedures in the current year, such as testing the collection of opening receivables or the use of opening inventory, and does not rely on the predecessor's report or on management's representations alone.

</MultipleChoice>

### Testing Opening Balances {/* #testing-opening-balances */}

How the auditor gets its evidence depends first on whether the prior year was audited. If it was, the auditor usually starts with the predecessor's working papers and adds tests of its own where they are needed. If the prior year was only compiled or reviewed, or nobody reported on it, there are no audit working papers to read, and the auditor tests the balances itself. Either way, much of the evidence comes from work on the current year:

- **Receivables and payables.** Cash that customers pay in the new year for old invoices shows that they owed it at the start of the year. Payments to suppliers early in the year show the same for opening payables.
- **Inventory.** The auditor observes a count in the current year and works back from it to the quantities at the start of the year, then tests the prices and the cutoff.
- **Long-term assets and debt.** These change little from year to year, so the records behind the opening balance, or a confirmation from the lender, may be enough.

<Picture name="forklift" />

**Example.** Panda Logistics Inc. sells forklifts, and its books show \$300,000 of inventory on January 1, Year 2. Bear Partners LLP takes over the audit in March and observes a count of 42 forklifts on March 31.

- **Quantity:** Panda has sold 25 forklifts since January 1 and bought 17, so it had 42 + 25 - 17 = **50** on January 1.
- **Amount:** The purchase invoices show a cost of \$6,000 each, and 50 × \$6,000 = **\$300,000**, which agrees with the books.

```drawing
id: FIG-AUD-01710
# Count now, and work back to January 1
text: Working back from a count of 42 forklifts on March 31, Year 2. Adding the 25 sold since January 1, and taking out the 17 bought since January 1, gives 50 forklifts on January 1.
slide: aud/3.9/test/3
bridge h=420
- (start) Counted on // March 31 | 42
- Sold since // January 1 | +25
- Bought since // January 1 | -17
- (total) There on // January 1 | 50
[phone]
bridge h=420
- (start) March 31 | 42
- Sold | +25
- Bought | -17
- (total) January 1 | 50
```

Three things are not enough by themselves. The predecessor's report gives its conclusion, not the evidence for it. Management's written representations support other evidence but do not replace it. And a confirmation as of the end of the current year says what was owed then, not at the start.

If the work turns up an error in an opening balance, the correction belongs to the earlier year: the company restates the prior period, or, when it presents only the current one, adjusts opening retained earnings. Charging the error to this year's cost of sales would leave this year's income wrong as well.

### When the Predecessor's Opinion Was Modified {/* #when-the-predecessors-opinion-was-modified */}

An initial audit inherits the predecessor's conclusions as well as its balances. If the predecessor modified its opinion on the prior period, AICPA auditing standards have the auditor evaluate the effect of the matter that caused the modification when it assesses the risks of material misstatement in the current period. If the matter remains relevant and material to the current period's financial statements, the auditor modifies its own opinion on the current period as well.

Whether a matter carries forward depends on what has happened since. A departure from GAAP that management has not corrected usually still misstates the current statements, so the modification continues under the new auditor. A matter that no longer affects the current statements does not call for a modification of the current opinion. For example, a misstatement that management has corrected by restating the prior period no longer misstates anything, although the restatement itself calls for an emphasis-of-matter paragraph.

<Picture name="farmland" />

**Example.** The predecessor qualified its opinion on Bear Co.'s Year 1 statements because Bear carried its land at appraised value, \$400,000 above cost. In Year 2, Bear still reports the land at appraised value. The departure remains relevant and material to the Year 2 balance sheet, so the successor's opinion on Year 2 is qualified too. Had Bear restated the land to cost, the matter would no longer affect Year 2, and the successor would instead include an emphasis-of-matter paragraph about the correction.

<MultipleChoice id="MCQ-AUD-01069">

A predecessor auditor qualified its Year 1 opinion on Grizzly Industries, a nonissuer, because Grizzly did not record a probable, estimable environmental liability. The liability is still unrecorded at December 31, Year 2, with a material but not pervasive effect. What opinion should the successor express on Year 2?

- Unmodified, because the qualification was the predecessor's responsibility
  > The matter that caused the predecessor's qualification is still present and material in Year 2, so it affects the opinion on Year 2, whoever reported on Year 1.
- Unmodified, with an other-matter paragraph describing the earlier qualification
  > If the predecessor's report is not reissued, an other-matter paragraph describes it, including the reasons for the qualification. That paragraph does not replace the auditor's own modification for a departure that still misstates Year 2.
- [o] Qualified, because the departure still materially misstates Year 2
  > A modification that remains relevant and material to the current period calls for a modified opinion on the current period. The unrecorded liability misstates Year 2, materially but not pervasively.
- Adverse, because the departure has now continued for two years
  > An adverse opinion requires effects that are material and pervasive. How long a departure has lasted does not make it pervasive.

Under AICPA auditing standards, when the predecessor's opinion on the prior period was modified, the auditor evaluates the effect of the matter in assessing the risks of material misstatement in the current period, and if the matter remains relevant and material to the current period's statements, the auditor modifies its opinion on the current period. Grizzly's unrecorded environmental liability is a departure from GAAP that still affects the December 31, Year 2, balance sheet, and its effect is material but not pervasive, so the Year 2 opinion is qualified.

</MultipleChoice>

---

## Comparative Statements and Comparative Information {/* #comparative-statements-and-comparative-information */}

U.S. practice usually presents **comparative financial statements**, in which the prior-period statements are complete and the auditor's opinion covers each period presented. Issuers generally present three years of income statements and cash flows and two balance sheets, although smaller reporting companies may present two years. Sometimes, however, prior-period amounts are presented only as **comparative information** within the current statements. In that case the auditor's opinion addresses only the current period, and the auditor evaluates whether the prior-period amounts are appropriately presented and agree with the statements they came from.

<MultipleChoice id="MCQ-AUD-01070">

Panda Industries, a nonissuer, presents its Year 2 financial statements with Year 1 amounts included only as comparative information within the Year 2 statements, rather than as a complete set of Year 1 financial statements. Honeycomb & Hollow LLP audited Panda's statements for both years. What does the auditor's opinion in the Year 2 report address?

- Each period, just as for complete comparative financial statements
  > With comparative financial statements, the prior-period statements are complete and the opinion covers each period. Comparative information is part of the current-period statements, so the opinion addresses only that period.
- Only the current period, with no work on the prior-period amounts
  > The opinion does not cover the prior period, but the auditor still evaluates whether the prior-period amounts are appropriately presented and agree with the statements they came from.
- [o] Only the current period, after evaluating the prior-period amounts
  > When prior-period amounts appear only as comparative information, the opinion addresses the current period, and the auditor evaluates whether the comparative amounts are appropriately presented and agree with the statements they came from.
- The current period, plus a separate opinion on the prior-period amounts
  > Comparative information receives no separate opinion. The auditor's work on it supports the opinion on the current-period statements, of which it is a part.

U.S. practice usually presents comparative financial statements, complete statements for each period, and the auditor's opinion covers each period presented. When prior-period amounts appear only as comparative information within the current statements, the opinion addresses only the current period. The auditor does not ignore the prior-period amounts, though: it evaluates whether they are appropriately presented and agree with the statements they came from. That Honeycomb & Hollow also audited Year 1 does not change what the Year 2 opinion covers.

```drawing
id: FIG-AUD-01352
# The same two years, and two ways to cover them
text: Two bars, each with Year 1 and Year 2. With comparative statements, the opinion covers both years. With Year 1 only as comparative information, as at Panda, the opinion covers Year 2 alone, and the auditor evaluates the Year 1 amounts.
stack max=2 Two complete sets of statements
- green 1 Year 1 ;; Opinion
- green 1 Year 2 ;; Opinion
stack max=2 Year 1 as comparative information only
- gray 1 Year 1 ;; Evaluated, with no opinion
- green 1 Year 2 ;; __Opinion__
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **Consistency matters** | A material change in accounting principle (including a change in depreciation method) or correction of a material misstatement in previously issued statements requires an emphasis-of-matter paragraph (nonissuers) or explanatory paragraph (issuers); estimate changes and reclassifications generally do not |
| **How long the paragraph stays** | Retrospective change: year of change only; prospective change (such as depreciation method): continues until every period presented uses the new principle |
| **Continuing auditor** | Updates the prior-period opinion; if the updated opinion differs from the original, adds an other-matter paragraph explaining the date, prior opinion, and substantive reasons |
| **Predecessor auditor** | If reissued, predecessor reads current statements and gets management and successor letters; if not reissued, successor adds an other-matter paragraph without naming the predecessor |
| **Prior period not audited** | Reviewed, compiled, or unaudited prior periods are described in an other-matter paragraph, and the opinion covers only the audited period |
| **Initial audits** | Auditor must obtain evidence on opening balances (often by reviewing predecessor documentation plus current-year tests); an unresolved prior modification carries forward if still relevant and material |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-01071">

Kodiak Partners, a nonissuer, changes to first-in, first-out inventory costing, applied retrospectively and disclosed, with a material but not pervasive effect. Management's only justification is that it will raise income and help meet a loan covenant. What opinion should the auditor express?

- Unmodified, with an emphasis-of-matter paragraph on the change
  > That is the report for a change that meets every criterion. A voluntary change also requires management to justify the new principle as preferable, which Kodiak has not done.
- Adverse, because the change was made to increase reported income
  > An adverse opinion requires effects that are material and pervasive. Management's motive does not make a material but not pervasive effect pervasive.
- Disclaimer, because preferability cannot be verified
  > A disclaimer answers an inability to obtain sufficient appropriate evidence. The auditor has the evidence it needs; the problem is that the change is not justified.
- [o] Qualified, because management has not justified the change
  > A voluntary change in principle that management cannot justify as preferable is a reason to modify the opinion. With a material but not pervasive effect, the opinion is qualified.

The auditor's opinion is modified when something is wrong with a change in accounting principle: the new principle is not generally accepted, the method of accounting for the change is inappropriate, management cannot justify a voluntary change as preferable, or the disclosure is inadequate. Raising reported income and meeting a covenant are not reasons that make one inventory method preferable to another, so Kodiak has not justified the change. Its effect is material but not pervasive, so the opinion is qualified. Had management justified the change, the opinion would have been unmodified, with an emphasis-of-matter paragraph.

```drawing
id: FIG-AUD-01353
# Kodiak's change passes every test but one
text: Questions in order. Is the new method generally accepted? If no: Modified opinion. Is it accounted for and disclosed properly? If no: Modified opinion. Did management show that it is preferable? (Only higher income, for a loan covenant). If no: Modified: qualified here. At the end: Unmodified, with a paragraph.
fork
- Is the new method generally accepted? | No > Modified opinion
- Is it accounted for and disclosed properly? | No > Modified opinion
- Did management show that it is preferable? ;; Only higher income, for a loan covenant | No > __Modified: qualified here__
- (end) Unmodified, with a paragraph
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01072">

Effective January 1, Year 2, Grizzly Industries, an issuer, makes a justified, material change from double-declining-balance to straight-line depreciation. It presents statements of income and cash flows for three years. In which years' reports must the auditor include an explanatory paragraph about the change?

- Year 2 only
  > Limiting the paragraph to the year of change is the rule for a change applied retrospectively to all periods presented. A change in depreciation method is applied prospectively, so the paragraph continues until every period presented uses the new method.
- [o] Years 2 and 3
  > The Year 3 statements of income and cash flows still include Year 1, depreciated under the old method. In the Year 4 statements, every period presented, Years 2 through 4, uses straight-line depreciation.
- Years 2, 3, and 4
  > By Year 4 the statements present Years 2 through 4, all depreciated on the straight-line method, so the change no longer affects comparability within the periods presented.
- Every year in which Grizzly uses straight-line depreciation
  > The paragraph is not permanent. It is needed only until the new principle is applied in all periods presented.

A change in depreciation method is a change in estimate effected by a change in principle: it is accounted for prospectively but treated as a change in principle for the consistency evaluation, and for an issuer PCAOB standards require an explanatory paragraph. Because the change is not applied retrospectively, the paragraph stays in each later report until every period presented uses the new principle. Grizzly presents three years of income and cash flows, so the Year 3 report, which covers Years 1 through 3, still needs the paragraph, and the Year 4 report, which covers Years 2 through 4, does not.

```drawing
id: FIG-AUD-01354
# The paragraph stays while the old method still shows
text: Two reports, each on three years of statements. The Year 3 report covers Years 1, 2, and 3, and Year 1 still uses the old method, so it has a paragraph. The Year 4 report covers Years 2, 3, and 4, all on the new method, so it has none.
stack max=3 Year 3 report: a paragraph
- gray 1 Year 1 ;; Old
- green 1 Year 2 ;; New
- green 1 Year 3 ;; New
stack max=3 Year 4 report: __no paragraph__
- green 1 Year 2 ;; New
- green 1 Year 3 ;; New
- green 1 Year 4 ;; New
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01073">

In Year 2, Panda Industries, a nonissuer, properly restates its Year 1 statements, on which the same auditor had expressed an unmodified opinion, to correct a material error. Both years are now fairly stated. What should the report on the comparative statements include about Year 1?

- [o] An opinion on restated Year 1, with an emphasis-of-matter paragraph
  > The continuing auditor updates its opinion on the prior period, here on the restated statements, and AICPA auditing standards require an emphasis-of-matter paragraph about the correction of a material misstatement in previously issued statements.
- The Year 1 opinion as originally issued, with no reference to the restatement
  > A continuing auditor updates its opinion on the prior period rather than repeating it. The Year 1 statements now presented are the restated ones, and the report must address the restatement.
- An opinion on Year 2 only, since Year 1 was reported on last year
  > When the same auditor audited both years presented, the current report expresses an opinion on each of them.
- An other-matter paragraph saying the updated Year 1 opinion differs
  > That paragraph is needed when the updated opinion differs from the one originally issued. Both the original and the updated opinions on Year 1 are unmodified.

When the same auditor audited both periods presented, its report expresses an opinion on each and updates the opinion on the prior period in light of the current audit. Panda corrected a material misstatement by restating Year 1, so the Year 2 report expresses an opinion on the restated Year 1 statements and includes an emphasis-of-matter paragraph about the restatement. Because the opinion on Year 1 was unmodified before and is unmodified now, no other-matter paragraph about a changed opinion is needed.

```drawing
id: FIG-AUD-01355
# The statements changed, and the opinion did not
text: A table. Statements, First report: Material error; Year 2 report: Restated. Opinion, First report: Unmodified; Year 2 report: Unmodified. Paragraph, First report: None; Year 2 report: On the restatement.
table Year 1 | First report | Year 2 report
- Statements | Material error | __Restated__
- Opinion | Unmodified | Unmodified
- (total) Paragraph | None | On the restatement
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01074">

Honeycomb & Hollow LLP is auditing the Year 2 financial statements of Cub Entertainment, a nonissuer, for the first time. Another CPA firm compiled Cub's Year 1 statements, which are presented with Year 2; no one audited or reviewed them. Which of the following procedures would provide the auditor with evidence about Cub's accounts receivable at January 1, Year 2?

- [o] Testing Year 2 collections of the opening receivables
  > Cash collected in Year 2 on receivables outstanding at January 1 is evidence that those receivables existed and were collectible at that date.
- Reading the compilation report on Cub's Year 1 statements
  > A compilation provides no assurance, so its report says nothing about whether the balances are right. The auditor describes it in an other-matter paragraph; it does not rely on it.
- Confirming customer balances as of December 31, Year 2
  > Year-end confirmations give evidence about receivables at December 31, Year 2, not about the opening balance.
- Obtaining management's written representation about them
  > Written representations support other evidence, but they cannot by themselves provide sufficient appropriate evidence about opening balances.

In an initial audit, the auditor needs sufficient appropriate evidence that opening balances do not contain misstatements that materially affect the current period. With no prior audit, there is no predecessor documentation to review, so the auditor relies on procedures in the current period, such as testing the collection of opening receivables. The Year 2 report also includes an other-matter paragraph stating that the Year 1 statements were compiled, the date of the compilation report, and that the accountant did not provide any assurance on them.

```drawing
id: FIG-AUD-01356
# What customers pay in Year 2 shows what they owed
text: A timeline. January 1: Opening receivables. Collections: Evidence that they were real. A period: Compiled: no assurance. A period: Audited.
timeline -4..4 pad=0
- year gray -4..0 Year 1
- year gray 0..4 Year 2
- 0 w=300 January 1 ;; Opening receivables
- 2.4 w=420 Collections ;; Evidence that they were real
- span gray -4..0 Compiled: no assurance
- span green 0..4 Audited
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01075">

In its first audit of Polar Inc., a nonissuer, the auditor finds that a Year 1 pricing error overstated opening inventory by \$300,000. Management corrects it through Year 2 cost of goods sold, with a material but not pervasive effect. What opinion should the auditor express on Year 2?

- Unmodified, because the year-end balances are now correct
  > The December 31, Year 2, balance sheet is right, but Year 2 cost of goods sold now includes \$300,000 that belongs to Year 1, so Year 2 net income is understated.
- Unmodified, with an emphasis-of-matter paragraph on the correction
  > An emphasis-of-matter paragraph points to a matter that is properly accounted for and disclosed. An error from a prior period is corrected through opening retained earnings, not current-year expense.
- Disclaimer, because the opening balances cannot be relied on
  > The auditor has found the misstatement and knows its amount, so this is not an inability to obtain evidence. The problem is how the error was corrected.
- [o] Qualified, because the correction misstates Year 2 net income
  > Opening balances contain a misstatement that materially affects the current period and was not properly accounted for. With a material but not pervasive effect, the opinion is qualified.

In an initial audit, if opening balances contain a misstatement that materially affects the current period and it is not properly accounted for or disclosed, the auditor expresses a qualified or adverse opinion. Under ASC 250, an error in previously issued statements is corrected by restating the prior periods presented or, when only one period is presented, by adjusting the opening balance of retained earnings. Writing the \$300,000 off to Year 2 cost of goods sold understates Year 2 net income by \$300,000. The effect is material but not pervasive, so the opinion is qualified.

```drawing
id: FIG-AUD-01357
# Fixing one year through the next makes both wrong
text: A table. As Polar did it, Year 1: $300,000 too high; Year 2: $300,000 too low. With Year 1 restated, Year 1: Right; Year 2: Right.
table Net income | Year 1 | Year 2
- As Polar did it | $300,000 too high | __=yellow $300,000 too low__
- With Year 1 restated | Right | Right
```

</MultipleChoice>
