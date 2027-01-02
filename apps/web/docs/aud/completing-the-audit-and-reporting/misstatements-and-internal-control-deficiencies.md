---
uid: aud-misstatements-and-internal-control-deficiencies
description: "Evaluating misstatements, and telling significant deficiencies from material weaknesses. Free AUD chapter with practice questions."
---

# Misstatements and Internal Control Deficiencies

<Picture name="audit" />

By the end of fieldwork the auditor has a list of everything that went wrong: amounts that were misstated and controls that did not work. Before forming an opinion, the auditor has to decide what that list adds up to. Do the uncorrected misstatements make the financial statements materially misstated? How serious are the control failures, and who must be told about them? This chapter covers the types of misstatements, how the auditor accumulates them and prepares a summary, how uncorrected misstatements are evaluated, and how control deficiencies are classified and communicated. It follows AICPA auditing standards (GAAS) for nonissuers, with PCAOB differences noted.

---

## Types of Misstatements {/* #types-of-misstatements */}

A **misstatement** is a difference between the amount, classification, presentation, or disclosure of an item as reported and what the financial reporting framework requires. Misstatements come in three types:

| Type | Description | Example |
|---|---|---|
| **Factual** | No doubt exists about the misstatement | Bear Co. recorded the same \$50,000 invoice twice |
| **Judgmental** | A difference arising from management's judgments about estimates that the auditor considers unreasonable, or accounting policies the auditor considers inappropriate | Bear Co. records a \$200,000 warranty liability, but the evidence supports at least \$350,000 |
| **Projected** | The auditor's best estimate of the misstatement in a population, projected from misstatements found in a sample | Overstatements found in a sample of Polar Inc.'s receivables project to \$120,000 for the whole balance |

The distinction matters in the evaluation. A factual misstatement is certain. A judgmental misstatement depends on how far management's estimate sits from the auditor's range. A projected misstatement carries sampling risk, so the true amount could be larger.

The type also decides what the auditor asks management to do. A factual misstatement only has to be recorded. For a judgmental one, the auditor asks management to change the estimate or the policy, and listens to its reasons. For a projected one, there is no entry to record yet, because nobody knows which items are wrong, so the auditor asks management to go through the whole population and correct what it finds.

**Example.** Grizzly Ski Co.'s customers owe it \$3,000,000. The auditor tests \$400,000 of the balances and finds \$12,000 of overstatements, or 3%. Projected to the whole, that is \$3,000,000 × 3% = \$90,000 (see [Ratio Estimation](../audit-sampling/sampling-for-substantive-tests.md#ratio-estimation)). The summary of misstatements takes the \$90,000. It does not take \$12,000, which is only what the sample showed, or the two added together, because the \$90,000 already includes the \$12,000.

<Picture name="misstatement-three-buckets" />

For a judgmental misstatement in an estimate, the auditor often develops a **range** of reasonable amounts rather than a single figure. If management's estimate falls inside the range, the auditor does not treat it as misstated, although it still watches for a pattern of possible bias across estimates. If the estimate falls outside the range, the misstatement is the difference between management's estimate and the **nearest end** of the range, since any amount within the range would be reasonable. In the warranty example, if the evidence supported a range of \$350,000 to \$420,000, the judgmental misstatement would be \$350,000 - \$200,000 = \$150,000. Sometimes the evidence supports a single amount, called a point estimate, rather than a range. Then the misstatement is the whole difference from that amount: \$180,000 if the evidence pointed to \$380,000.

```drawing
id: FIG-AUD-00338
# Bear's warranty is $150,000 below the nearest end of the range
text: A line of amounts. Bear Co. recorded a warranty liability of $200,000. The auditor's range of reasonable amounts goes from $350,000 to $420,000. The misstatement is the distance from $200,000 to the nearest end, $350,000, which is $150,000.
slide: aud/12.5/kinds/3
svg h=400
<path d="M0 250H1680" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="1080" y="232" width="420" height="36" fill="var(--marker)" />
<path d="M1080 226V274M1500 226V274M180 226V274" stroke="var(--text)" stroke-width="3" />
<text x="1080" y="330" text-anchor="middle">$350,000</text><text x="1500" y="330" text-anchor="middle">$420,000</text><text class="ax" x="1290" y="380" text-anchor="middle">The auditor's range</text>
<text x="180" y="330" text-anchor="middle">$200,000</text><text class="ax" x="180" y="380" text-anchor="middle">Bear recorded</text>
<arrow x="190" y="130" width="880" class="green" />
<text x="630" y="92" text-anchor="middle" font-weight="500">$150,000 misstatement</text>
[phone]
svg h=400
<path d="M0 250H760" fill="none" stroke="var(--text)" stroke-width="3" />
<rect x="482" y="232" width="185" height="36" fill="var(--marker)" />
<path d="M482 226V274M667 226V274M84 226V274" stroke="var(--text)" stroke-width="3" />
<text x="482" y="330" text-anchor="middle">$350,000</text><text x="667" y="330" text-anchor="middle">$420,000</text><text class="ax" x="574" y="380" text-anchor="middle">The auditor's range</text>
<text x="84" y="330" text-anchor="middle">$200,000</text><text class="ax" x="0" y="380">Bear recorded</text>
<arrow x="90" y="130" width="386" class="green" />
<text x="283" y="92" text-anchor="middle" font-weight="500">$150,000 misstatement</text>
```

<MultipleChoice id="MCQ-AUD-01037">

Panda Industries recorded an allowance for credit losses of \$600,000 at December 31, Year 1. The auditor's evidence supports a range of reasonable amounts of \$700,000 to \$800,000. What amount, if any, should the auditor accumulate as a misstatement of the allowance?

- \$0
  > Estimates involve judgment, but one outside the auditor's range of reasonable amounts is not reasonable. The difference is a judgmental misstatement, accumulated with the others.
- [o] \$100,000
  > Management's \$600,000 is below the auditor's range, so the misstatement runs to the nearest end of the range: \$700,000 - \$600,000.
- \$150,000
  > This measures to the midpoint of the range, \$750,000. Any amount in the range is reasonable, so the misstatement runs only to the nearest reasonable amount.
- \$200,000
  > This measures to the far end of the range, \$800,000. An allowance of \$700,000 would already be reasonable, so this overstates the misstatement.

When the auditor's evidence supports a range of reasonable amounts and management's estimate falls outside it, the judgmental misstatement is the difference between the estimate and the nearest end of the range: \$700,000 - \$600,000 = \$100,000. The allowance is understated, so receivables and pretax income are overstated by that amount. The \$100,000 joins the summary of uncorrected misstatements if management does not record it.

</MultipleChoice>

---

## Accumulating Misstatements {/* #accumulating-misstatements */}

<Picture name="paper-clips" />

The auditor accumulates every misstatement identified during the audit except those that are **clearly trivial**: amounts so small that they would be inconsequential individually or in the aggregate, judged by size, nature, or circumstances. Firms commonly set the clearly trivial threshold at a small percentage of materiality, often 5% or less. "Clearly trivial" is a much lower bar than "not material." A misstatement that is not clearly trivial must be accumulated and evaluated even if it looks immaterial on its own.

```drawing
id: FIG-AUD-00339
# "Clearly trivial" is a much lower bar than "not material"
text: Two bars on one scale. Materiality is $500,000. A clearly trivial threshold of 5% of it is $25,000. The auditor leaves out only what is smaller than that.
slide: aud/12.5/keep/2
stack max=500000 Materiality
- gray 500000 $500,000
stack max=500000 Clearly trivial, at 5% of it
- green 25000 $25,000 ;; Leave out only what is smaller
```

The auditor communicates all accumulated misstatements to the appropriate level of management on a timely basis and **asks management to correct all of them**, not only the material ones. Management's corrections reduce the misstatements left to evaluate, but the auditor keeps a record of both groups, the **corrected** and the **uncorrected** misstatements, for three reasons:

1. A pattern of corrected misstatements can reveal a **control deficiency**.
2. A material misstatement found by the auditor that the entity's controls would not have caught is an indicator of a **material weakness**, even after management corrects it.
3. The nature and number of misstatements may show that others probably exist, so the audit plan needs revising.

<Picture name="plan" />

**Example.** The auditor of Grizzly Industries finds 14 misstatements in revenue totaling \$380,000, which exceeds materiality in the aggregate. Management corrects all 14, so the financial statements are no longer misstated. But Grizzly's controls did not catch them, so the auditor evaluates whether the deficiencies in revenue controls amount to a material weakness, and communicates them accordingly.

The auditor also watches the running total. If the accumulated misstatements approach materiality, the risk that undetected misstatements would push the total over materiality may be too high, and the auditor performs more procedures or asks management to examine the affected area.

<MultipleChoice id="MCQ-AUD-01038">

Materiality for the audit of Polar Inc., a nonissuer, is \$250,000, and the auditor sets the clearly trivial threshold at \$12,000. During the audit, the auditor identifies the following misstatements:

| Misstatement | Amount | Status |
|---|---:|---|
| Vendor invoice recorded twice | \$9,000 | Not corrected |
| Interest accrued on a note payable omitted | 30,000 | Corrected by management |
| Inventory pricing errors | 55,000 | Not corrected |
| Depreciation computed with an incorrect formula | 70,000 | Not corrected |

What total amount of misstatements should the auditor accumulate?

- \$0
  > This treats materiality as the cutoff, so that no misstatement below \$250,000 is accumulated. The cutoff is clearly trivial, a much lower bar.
- \$125,000
  > This leaves out the accrued interest because management corrected it. The auditor accumulates corrected and uncorrected misstatements alike and keeps a record of both groups.
- [o] \$155,000
  > Every misstatement above the \$12,000 clearly trivial threshold is accumulated: \$30,000 + \$55,000 + \$70,000. Only the \$9,000 duplicate invoice is clearly trivial.
- \$164,000
  > This includes the \$9,000 duplicate invoice, which falls below the clearly trivial threshold and so is not accumulated.

The auditor accumulates every misstatement identified during the audit except those that are clearly trivial, whether or not management later corrects it. The \$9,000 duplicate invoice falls below the \$12,000 threshold; the other three total \$30,000 + \$55,000 + \$70,000 = \$155,000. Corrected misstatements stay on the record because a pattern of them can reveal a control deficiency. Of the total, only the \$125,000 that remains uncorrected is then evaluated for its effect on the financial statements.

```drawing
id: FIG-AUD-01313
# A correction leaves the total at the end, but not the record
text: Bars to compare. On the auditor's record: $155,000: $30,000 (corrected) and $125,000 (not corrected). Evaluated at the end: $125,000: $125,000 (still in the statements). The $9,000 invoice is below the $12,000 threshold, so it is on neither.
stack max=155000 On the auditor's record: $155,000
- gray 30000 $30,000 ;; Corrected
- green 125000 $125,000 ;; Not corrected
stack max=155000 Evaluated at the end: $125,000
- green 125000 $125,000 ;; Still in the statements
small The $9,000 invoice is below the $12,000 threshold, so it is on neither.
```

</MultipleChoice>

### When Management Examines an Area or Declines to Correct {/* #when-management-examines-an-area-or-declines-to-correct */}

Two follow-ups to the request for corrections come up often. First, when the misstatements found suggest a wider problem, such as errors in a sample that project to a large amount, the auditor may ask management to examine the whole class of transactions, account balance, or disclosure, find the cause, determine the actual misstatement, and correct it. Management's examination does not show that the area is now right, because the auditor has not tested it. So when management has examined an area at the auditor's request and corrected the misstatements it found, the auditor **performs additional audit procedures to determine whether misstatements remain**.

<Picture name="tilted-scale" />

Second, management may decline to correct some or all of the misstatements the auditor communicates. The auditor then **obtains an understanding of management's reasons** for not making the corrections and takes that understanding into account in evaluating whether the financial statements as a whole are free from material misstatement. The reasons can reveal something. If management records every correction that raises income and declines every one that lowers it, the pattern is an indicator of possible bias in management's judgments, which the auditor weighs along with the amounts.

**Example.** Errors in a sample of Polar Inc.'s sales invoices project to a \$140,000 overstatement of revenue. At the auditor's request, Polar's staff reprices every invoice for the year and corrects \$125,000 of errors. The auditor does not stop at management's total: it tests the repriced invoices to see whether errors remain. Separately, Polar's controller declines to increase the warranty liability by \$60,000, saying the amount is immaterial. The auditor discusses those reasons with the controller, keeps the \$60,000 on the summary of uncorrected misstatements, and considers the reasons in its overall evaluation.

<MultipleChoice id="MCQ-AUD-01039">

Errors found in a sample of Grizzly Industries' inventory price tests project to a \$210,000 overstatement of inventory. Materiality for the audit of Grizzly, a nonissuer, is \$500,000. At the auditor's request, Grizzly's staff reprices the entire inventory and records corrections totaling \$190,000. What should the auditor do next about inventory pricing?

- Accept the corrections, since management examined the whole population
  > Management's examination is not audit evidence that the pricing is now right. When management examines an area at the auditor's request and corrects what it finds, the auditor performs additional procedures to see whether misstatements remain.
- Carry the \$210,000 projection to the summary as an uncorrected misstatement
  > Management has corrected \$190,000 of errors, so the original projection no longer describes what is left in the population. The auditor finds out what remains by testing the repriced inventory.
- [o] Perform additional procedures to see whether misstatements remain
  > When management has examined an account balance at the auditor's request and corrected the misstatements it detected, the auditor performs additional audit procedures to determine whether misstatements remain.
- Accumulate the \$20,000 difference as a projected misstatement
  > The \$20,000 gap between the projection and management's corrections is not a measured misstatement. The projection was an estimate, and what remains is unknown until the auditor tests the repriced inventory.

Asking management to examine a whole class of transactions or account balance is a common response when sampled errors suggest a wider problem. Management's work finds and corrects errors, but it is not evidence that none remain. AICPA auditing standards (GAAS) therefore require the auditor to perform additional audit procedures to determine whether misstatements remain, for example by testing a sample of the repriced items. Any misstatement still found is accumulated with the others and evaluated against the \$500,000 materiality at the end of the audit.

```drawing
id: FIG-AUD-01314
# Management fixes, and then the auditor tests again
text: A timeline. The auditor's sample: Projects $210,000 too much. Grizzly reprices everything: Corrects $190,000. The auditor tests again: Is anything left?
timeline 0..10 pad=40
- 1 w=420 The auditor's sample ;; Projects $210,000 too much
- 5 w=420 Grizzly reprices everything ;; Corrects $190,000
- 9 w=420 The auditor tests again ;; __Is anything left?__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01040">

The auditor of Bear Co., a nonissuer, communicates four misstatements to management and asks that all be corrected. Management records the one correction that increases pretax income but declines the other three, which would reduce pretax income by a total of \$85,000, saying they are immaterial. Materiality is \$400,000. Which of the following must the auditor do?

- [o] Obtain an understanding of management's reasons for declining the corrections
  > When management declines to correct misstatements, the auditor obtains an understanding of its reasons and takes it into account in evaluating whether the statements as a whole are free from material misstatement. Accepting only the income-increasing correction is a pattern that deserves that attention.
- Express a qualified opinion because management declined the corrections
  > Declining corrections does not by itself modify the opinion. The opinion is modified only if the uncorrected misstatements are material, and \$85,000 is well below \$400,000 unless a qualitative factor applies.
- Remove the three items from the summary because management judged them immaterial
  > The declined items are uncorrected misstatements. They stay on the summary attached to management's written representations, and the auditor makes its own evaluation of their materiality.
- Withdraw from the engagement because management declined the corrections
  > Management's refusal to correct misstatements that may well be immaterial is not a reason to withdraw. The auditor evaluates them and modifies the opinion only if they are material.

AICPA auditing standards (GAAS) require the auditor to communicate accumulated misstatements to management and request their correction. If management declines some or all of them, the auditor obtains an understanding of management's reasons and considers that understanding in evaluating whether the financial statements as a whole are free from material misstatement. Here the reasons matter: management made the only correction that raised income and declined the three that would lower it, which can indicate bias in its judgments. The \$85,000 of declined corrections stays on the summary of uncorrected misstatements and is evaluated, with any qualitative factors, against \$400,000 of materiality.

</MultipleChoice>

---

## Evaluating Uncorrected Misstatements {/* #evaluating-uncorrected-misstatements */}

### First, Reassess Materiality {/* #first-reassess-materiality */}

Materiality was set at the planning stage, often using estimated or interim results. Before evaluating the uncorrected misstatements, the auditor reassesses whether materiality is still appropriate in light of the entity's **actual** results, and revises it if necessary.

### Then Evaluate Individually and in the Aggregate {/* #then-evaluate-individually-and-in-the-aggregate */}

<Picture name="pebbles" />

The auditor considers whether the uncorrected misstatements are material **individually or in the aggregate**, considering their size and nature in relation to particular accounts, classes of transactions, and disclosures, and to the financial statements as a whole. The aggregate includes the effect of uncorrected misstatements from **prior periods** that carry into the current year.

That prior-period carryover can be measured in two ways:

- **Rollover method** (income statement approach): quantifies a misstatement based only on the error originating in the **current-year income statement**, ignoring the carryover effect of prior-year errors sitting on the balance sheet.
- **Iron curtain method** (balance sheet approach): quantifies a misstatement based on the **cumulative effect** of correcting the entire misstatement remaining on the **year-end balance sheet**, including amounts carried over from prior years.

Suppose that Panda Industries' warranty liability is \$60,000 too low at the end of the year, and that \$45,000 of it was already missing a year ago. Under the **rollover** method, only \$15,000 went wrong in this year's income; under the **iron curtain** method, the year-end balance sheet is wrong by all \$60,000. In Staff Accounting Bulletin 108, the SEC's staff requires public companies to apply a **dual approach** (looking at both methods): if a misstatement is material under **either** the rollover method or the iron curtain method, it is material, so that a small error cannot build up year after year into a large balance sheet misstatement that nobody corrects. Many audit firms apply the same dual approach to nonissuers.

```drawing
id: FIG-AUD-00340
# One prior-period error, measured two ways
text: Two bars for Panda's warranty liability. Under the rollover method, this year's income is wrong by the $15,000 that is new. Under the iron curtain method, the year-end balance sheet is wrong by $60,000, which is $45,000 from last year and $15,000 from this year.
slide: aud/12.5/last/2
stack max=60000 Rollover (this year's income): what went wrong this year
- green 15000 $15,000
stack max=60000 Iron curtain (year-end balance sheet): all that is still wrong
- gray 45000 $45,000 ;; From last year
- green 15000 $15,000 ;; From this year
```

<Picture name="invoice-from-last-year" />

Panda's error stays on the balance sheet and grows, which is the kind that the rollover method alone can miss. Other errors **turn around**, and those are the kind that the iron curtain method alone can miss. Suppose that Grizzly Ski Co. ran \$30,000 of advertising in December of Year 1 and recorded it in January of Year 2, when it paid the bill. Nobody corrected the error in Year 1, because it was immaterial. In Year 2 it comes back in the other direction:

| | Year 1 | Year 2 |
|---|---|---|
| Pretax income | \$30,000 too high | \$30,000 too low |
| Liabilities at year-end | \$30,000 too low | Right |

At the end of Year 2 the balance sheet is right, so the iron curtain method shows nothing. The rollover method shows that Year 2's income carries \$30,000 of Year 1's expense. So the auditor looks at last year's summary of uncorrected misstatements and asks of each item whether it is still on the balance sheet, whether it has reversed through this year's income, or both.

Two rules of thumb help. First, a misstatement that is material on its own is unlikely to be offset by other misstatements. Second, misstatements affect different totals. A misclassification between two income statement line items changes those lines but not net income, so it is evaluated against the lines it affects rather than added to misstatements that change income.

<MultipleChoice id="MCQ-AUD-01041">

Materiality for the audit of Bear Co., a nonissuer, is \$500,000 of pretax income. Bear's uncorrected misstatements are a \$620,000 overstatement of service revenue recognized before the services were performed, and a \$580,000 overstatement of operating expenses from an accrual recorded twice. The two together overstate pretax income by \$40,000. Which of the following conclusions is most appropriate?

- Immaterial, because the net overstatement of pretax income is only \$40,000
  > This nets the two errors. A misstatement that is material on its own is unlikely to be offset by other misstatements, and revenue alone is overstated by more than materiality.
- Immaterial, because overstated expenses make the statements conservative
  > Overstated expenses are a misstatement too, not a cushion. Each error misstates its own line, and both lines are materially wrong.
- [o] Material, because the revenue overstatement is material on its own
  > Revenue is overstated by \$620,000, more than materiality. That misstatement is material by itself, even though an unrelated expense error offsets most of its effect on pretax income.
- Material, so the auditor must disclaim an opinion on the financial statements
  > A disclaimer answers a lack of evidence. Material misstatements that management will not correct lead to a qualified or adverse opinion.

The auditor evaluates uncorrected misstatements individually and in the aggregate, in relation to particular accounts and disclosures as well as the financial statements as a whole. A misstatement that is material on its own is unlikely to be offset by others. Bear's revenue is overstated by \$620,000 against materiality of \$500,000, so the statements are materially misstated even though the duplicate expense accrual brings the net effect on pretax income down to \$40,000. If management will not correct the misstatements, the auditor modifies the opinion.

```drawing
id: FIG-AUD-01315
# A small net effect hides two large misstatements
text: Columns. Materiality: $500,000. Revenue too high: $620,000. Expenses too high: $580,000. Net effect on income: $40,000.
columns h=360 $
- gray Materiality | 500000
- green Revenue // too high | 620000
- gray Expenses // too high | 580000
- gray Net effect // on income | 40000
[phone]
table | Amount
- Materiality | $500,000
- Revenue too high | __$620,000__
- Expenses too high | 580,000
- (total) Net effect on income | $40,000
```

</MultipleChoice>

### Example: Summary of Uncorrected Misstatements {/* #example-summary-of-uncorrected-misstatements */}

Materiality for Honey Entertainment is \$500,000 of pretax income. The auditor's summary of uncorrected misstatements shows:

| # | Description | Type | Effect on pretax income | Effect on assets | Effect on liabilities |
|---|---|---|---|---|---|
| 1 | Inventory overstated (pricing errors) | Factual | Overstated \$120,000 | Overstated \$120,000 | None |
| 2 | Accrued liabilities understated | Factual | Overstated \$95,000 | None | Understated \$95,000 |
| 3 | Receivables and revenue overstated (projected from sample) | Projected | Overstated \$40,000 | Overstated \$40,000 | None |
| 4 | Revenue recorded as other income | Factual (classification) | No effect | None | None |
| | **Total** | | **Overstated \$255,000** | **Overstated \$160,000** | **Understated \$95,000** |

<Picture name="receipts" />

The \$180,000 misclassification in item 4 does not enter the income total, because it moves revenue between two lines without changing pretax income. Quantitatively, the \$255,000 overstatement of income is about half of materiality. The auditor now considers the qualitative factors below; if none applies, the uncorrected misstatements are immaterial and the opinion is not affected. Management's written representations will include a statement that management believes the effects of the uncorrected misstatements are immaterial, with this summary attached.

The working paper usually also lists the misstatements management **corrected**, in a separate section with the same columns. They no longer affect the financial statements, but they show where the entity's controls failed. Unless everyone charged with governance also manages the entity, the auditor tells those charged with governance about the material ones that its procedures brought to management's attention; auditors of issuers tell the audit committee about every one, other than clearly trivial ones, that might not have been detected except through the audit (see [Communications with Audit Committees](./communications-with-audit-committees.md#uncorrected-misstatements)).

<MultipleChoice id="MCQ-AUD-01042">

Materiality for the audit of Bear Co., a nonissuer, is \$400,000 of pretax income, and the clearly trivial threshold is \$15,000. At the end of fieldwork, the auditor's list of misstatements shows:

| Misstatement | Amount | Status |
|---|---:|---|
| Inventory overstated by pricing errors (overstates pretax income) | \$70,000 | Not corrected |
| Accrued liabilities understated (overstates pretax income) | 40,000 | Not corrected |
| Receivables and revenue overstated, projected from a sample | 55,000 | Not corrected |
| Revenue recorded in December for goods shipped in January | 90,000 | Corrected by management |
| Freight-out recorded in cost of sales instead of selling expenses | 150,000 | Not corrected |

In evaluating whether the uncorrected misstatements are material in the aggregate, what total overstatement of pretax income should the auditor compare with materiality?

- \$110,000
  > This leaves out the projected misstatement. A projected misstatement is the auditor's best estimate of the misstatement in the receivables population, and it is accumulated and evaluated like the others.
- [o] \$165,000
  > The three uncorrected misstatements that change income: \$70,000 + \$40,000 + \$55,000. The corrected cutoff error and the misclassification do not affect pretax income.
- \$255,000
  > This adds the \$90,000 cutoff error that management corrected. A corrected misstatement no longer affects the financial statements, although the auditor keeps it on record because it may reveal a control deficiency.
- \$315,000
  > This adds the \$150,000 freight misclassification. Moving a cost between two expense lines does not change pretax income, so it is evaluated against the lines it affects rather than added to the income total.

Only uncorrected misstatements remain in the financial statements: \$70,000 + \$40,000 + \$55,000 = \$165,000 of overstated pretax income, about 41% of materiality. The projected misstatement counts in full, and because it carries sampling risk, the true amount could be larger. The \$15,000 clearly trivial threshold does not remove any item here, since every misstatement exceeds it. Quantitatively the total is well below materiality, so the auditor turns to qualitative factors, such as a covenant or a bonus target that the misstatements help Bear meet, before concluding that the uncorrected misstatements are immaterial.

</MultipleChoice>

### Qualitative Factors {/* #qualitative-factors */}

A misstatement below materiality can still be material because of its nature or circumstances. The most commonly tested examples:

| Qualitative factor | Example |
|---|---|
| **Compliance with loan covenants or contracts** | A \$30,000 misstatement lets Bear Co. avoid violating a debt covenant |
| **Regulatory compliance** | The misstatement affects compliance with regulatory requirements, such as minimum capital ratios or licensing thresholds |
| **Management compensation** | The misstatement lets management reach a bonus target |
| **Analysts' consensus expectations** | The misstatement turns earnings into meeting or beating analysts' consensus forecasts (or hides a failure to meet them) |
| **Trends** | The misstatement turns a loss into a profit, or hides a decline in earnings |
| **Segments** | The amount is small for the entity but material to a reportable segment |
| **Fraud** | The misstatement results from an intentional act, which raises questions about management's integrity |
| **Unlawful transactions** | The misstatement conceals an unlawful transaction, such as an illegal bribe or prohibited payment |

<RealExample logos="fannie-mae" title="Just enough earnings for the top bonus">

<Picture name="house" />

Fannie Mae shows the second factor in the table. According to an [SEC complaint](https://www.sec.gov/files/litigation/complaints/2006/comp19710.pdf), its own systems said at the end of 1998 that it needed \$439 million more of expense. It recorded \$240 million and left out \$199 million, or 4.3% of its earnings before taxes. With that left out, the SEC said, earnings per share were just high enough for the top bonus. Fannie Mae [settled in 2006](https://www.sec.gov/news/press/2006/2006-80.htm) without admitting or denying the allegations.

```drawing
id: FIG-AUD-00341
# Fannie Mae's earnings just reached the top bonus
text: A line of earnings per share for 1998. Any bonus needed $3.13, and the top bonus needed $3.23. Fannie Mae reported $3.2309. With the whole expense, the SEC said, it would have been $3.10, too low for any bonus.
slide: aud/12.5/hook/4
svg h=390
<path d="M0 230H1680" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M520 216V244M1420 216V244" stroke="var(--text)" stroke-width="3" />
<text x="520" y="296" text-anchor="middle">$3.13</text><text class="ax" x="520" y="346" text-anchor="middle">Any bonus</text>
<text x="1420" y="296" text-anchor="middle">$3.23</text><text class="ax" x="1420" y="346" text-anchor="middle">The top bonus</text>
<circle cx="1428" cy="230" r="13" fill="var(--green)" /><text x="1428" y="128" text-anchor="middle" font-weight="500">$3.2309</text><text class="ax" x="1428" y="188" text-anchor="middle">Reported</text>
<circle cx="250" cy="230" r="13" fill="var(--text)" /><text x="250" y="128" text-anchor="middle" font-weight="500">$3.10</text><text class="ax" x="0" y="188">With the whole expense, the SEC said</text>
[phone]
svg h=390
<path d="M0 230H760" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M260 216V244M650 216V244" stroke="var(--text)" stroke-width="3" />
<text x="260" y="296" text-anchor="middle">$3.13</text><text class="ax" x="260" y="346" text-anchor="middle">Any bonus</text>
<text x="650" y="296" text-anchor="middle">$3.23</text><text class="ax" x="650" y="346" text-anchor="middle">Top bonus</text>
<circle cx="654" cy="230" r="13" fill="var(--green)" /><text x="654" y="128" text-anchor="middle" font-weight="500">$3.2309</text><text class="ax" x="654" y="188" text-anchor="middle">Reported</text>
<circle cx="143" cy="230" r="13" fill="var(--text)" /><text x="143" y="84" text-anchor="middle" font-weight="500">$3.10</text><text class="ax" x="0" y="140">With the whole expense,</text><text class="ax" x="0" y="188">the SEC said</text>
```

</RealExample>

<RealExample logos="kraft-heinz" title="A small error that still called for a restatement">

Intent counts too. In May 2019, Kraft Heinz said that several employees in its procurement area had recorded supplier rebates and costs at the wrong time, for years. In 2017, net income was off by about \$69 million out of \$11 billion, or about 0.6% (we worked it out). The company said that no single year was off by a "quantitatively material" amount, and it restated anyway, "due to the qualitative nature of the matters identified in the investigation, including the number of years over which the misconduct occurred" ([Form 8-K](https://www.sec.gov/Archives/edgar/data/1637459/000163745919000033/may2019form8-k.htm)).

</RealExample>

:::tip

Exam questions often give a misstatement below materiality and then add one fact, such as a covenant ratio that is met only because of the misstatement. That fact makes it material.

:::

<MultipleChoice id="MCQ-AUD-01043">

Materiality for the audit of Kodiak Partners is \$500,000 of pretax income. Each of the following uncorrected misstatements was found during the audit, and none involves fraud. Which of the following is most likely material despite its size?

- [o] A \$40,000 overstatement of revenue that lets Kodiak meet a loan covenant
  > Although \$40,000 is far below materiality, it is what keeps Kodiak in compliance with its covenant. A misstatement that masks a covenant violation matters to lenders and other users, so it is material by its nature.
- A \$90,000 misclassification between two operating expense lines
  > Moving an amount between two expense lines does not change pretax income. It is evaluated against the lines it affects, and nothing in the facts makes those lines sensitive.
- A \$120,000 understatement of prepaid insurance caused by a clerical error
  > The error overstates expense and understates income by \$120,000, under a quarter of materiality, and nothing about its nature or circumstances makes it more important.
- A \$70,000 overstatement of accrued wages caused by a cutoff timing error
  > The overstatement reduces income by \$70,000, well below materiality, and it arises from timing rather than from any circumstance that would make it significant to users.

A misstatement below materiality can still be material because of its nature or circumstances. The factors most often tested are compliance with requirements such as loan covenants, management compensation tied to a target, a change in a trend (turning a loss into a profit), the effect on a segment, and fraud. The \$40,000 revenue overstatement is the smallest amount on the list, but it is the only one tied to such a factor: without it, Kodiak would violate its covenant. The larger misstatements, with no qualitative factor, are evaluated on size alone and are well below materiality.

</MultipleChoice>

### The Effect on the Opinion {/* #the-effect-on-the-opinion */}

<Picture name="report" />

If uncorrected misstatements are material, individually or in the aggregate, and management will not correct them, the financial statements are materially misstated and the auditor modifies the opinion. For example, Kodiak Partners has \$180,000 of uncorrected misstatements against materiality of \$200,000, and they include an overstatement of revenue that lets Kodiak meet a loan covenant. The auditor concludes they are material in the aggregate. Because their effect is confined to a few accounts, the auditor issues a **qualified opinion**; if the effect were pervasive, the opinion would be adverse.

<MultipleChoice id="MCQ-AUD-01044">

Management of Panda Industries, a nonissuer, declines to correct misstatements of \$1,400,000 that overstate revenue, receivables, inventory, and property, understate accrued liabilities, and turn a net loss into net income. Materiality is \$300,000. The auditor has sufficient appropriate evidence. What opinion should the auditor express?

- [o] An adverse opinion
  > The misstatements are material, at more than four times materiality and enough to turn a loss into income, and pervasive, because they are not confined to specific accounts but reach most of the statements. That calls for an adverse opinion.
- A disclaimer of opinion
  > A disclaimer answers an inability to obtain sufficient appropriate evidence. The auditor has the evidence; the problem is that the statements are misstated.
- A qualified opinion
  > A qualified opinion fits misstatements that are material but whose effect is confined to a few accounts. These reach most of the statements.
- An unmodified opinion with an emphasis-of-matter paragraph
  > An emphasis-of-matter paragraph points to a matter that is properly presented or disclosed. It cannot stand in for a modified opinion when the statements are materially misstated.

If uncorrected misstatements are material, individually or in the aggregate, and management will not correct them, the auditor modifies the opinion. The form depends on pervasiveness. Misstatements whose effect is confined to a few accounts lead to a qualified opinion; misstatements that reach most of the statements, as Panda's do, are pervasive and lead to an adverse opinion. Turning a loss into income shows how material the misstatements are, but it is their spread across the accounts that makes them pervasive: a misstatement of net income confined to one item can be material without being pervasive. A disclaimer is for a lack of evidence, which is not the problem here.

```drawing
id: FIG-AUD-01316
# Panda's misstatements reach nearly every part
text: Income statement: Revenue, too high; Net income, in place of a loss. Balance sheet: Receivables, inventory, and property, too high; Accrued liabilities, too low.
buckets
- Income statement
  - Revenue, too high
  - Net income, in place of a loss
- Balance sheet
  - Receivables, inventory, and // property, too high
  - Accrued liabilities, too low
```

</MultipleChoice>

### Classification Misstatements {/* #classification-misstatements */}

A **classification misstatement** puts an amount on the wrong line: a current liability reported as noncurrent, or a selling expense reported in cost of sales. It does not change the total the two lines share, so the auditor does not decide its materiality by comparing its size with overall materiality alone. The auditor weighs qualitative considerations instead: the effect on debt covenants and other contractual requirements, on individual line items and subtotals, and on key ratios.

That judgment can go either way. A classification misstatement may be immaterial even though it exceeds the materiality used for other misstatements, if it is small relative to the line items it affects and changes neither the income statement nor any key ratio. A smaller one can be material if it changes a subtotal or ratio that users rely on. For example, \$150,000 of factory repairs reported in selling expenses leaves net income as it was, but it makes cost of sales too low and gross profit too high, which matters if a loan agreement or a bonus plan depends on gross profit.

<Picture name="loan" />

**Example.** Materiality for Grizzly Industries is \$400,000. Grizzly reported a \$600,000 long-term note receivable in other noncurrent assets rather than in long-term investments, two lines of \$8 million and \$12 million. The amount exceeds materiality, but it is small relative to both lines and changes no subtotal, income, or key ratio, so the auditor can conclude it is immaterial. Grizzly also reported \$250,000 of debt due within a year as long-term. That amount is below materiality, but Grizzly's loan agreement requires a current ratio of at least 1.5. With current assets of \$3,800,000 and reported current liabilities of \$2,500,000, Grizzly shows a ratio of 1.52; with the debt classified correctly, current liabilities are \$2,750,000 and the ratio falls to 1.38, a covenant violation. That misstatement is material. It may not be the last correction, either: if the violation lets the lender demand the whole loan, the part that is due in later years becomes current too, unless the lender gives up that right for more than a year from the balance sheet date (see [Current Liabilities](/textbooks/far/financial-statement-presentation/balance-sheet#current-liabilities)).

```drawing
id: FIG-AUD-00342
# One debt on the wrong line hides a broken covenant
text: A line of current ratios. Grizzly's loan agreement requires at least 1.5. The ratio as reported is 1.52. With the $250,000 of debt moved to current liabilities, it is 1.38, below the limit.
slide: aud/12.6/ratio/2
svg h=290
<path d="M0 170H1680" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M1300 70V200" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /><text x="1300" y="44" text-anchor="middle">The covenant</text><text x="1300" y="254" text-anchor="middle">1.5</text>
<circle cx="1480" cy="170" r="15" fill="var(--quiet)" /><text x="1480" y="118" text-anchor="middle">Reported</text><text x="1480" y="254" text-anchor="middle">1.52</text>
<circle cx="220" cy="170" r="15" fill="var(--green)" /><text x="220" y="118" text-anchor="middle">Corrected</text><text x="220" y="254" text-anchor="middle">1.38</text>
[phone]
svg h=290
<path d="M0 170H760" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M570 70V200" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /><text x="570" y="44" text-anchor="middle">The covenant</text><text x="560" y="254" text-anchor="middle">1.5</text>
<circle cx="650" cy="170" r="15" fill="var(--quiet)" /><text x="755" y="118" text-anchor="end">Reported</text><text x="670" y="254" text-anchor="middle">1.52</text>
<circle cx="90" cy="170" r="15" fill="var(--green)" /><text x="90" y="118" text-anchor="middle">Corrected</text><text x="90" y="254" text-anchor="middle">1.38</text>
```

<MultipleChoice id="MCQ-AUD-01045">

Kodiak Partners, a nonissuer, will not correct two misclassifications: \$450,000 of accrued wages in accounts payable, which affects no covenant, subtotal, or key ratio, and \$180,000 of currently due debt in long-term debt. Current assets are \$2,600,000, current liabilities are \$2,000,000, and a covenant requires a current ratio of at least 1.25. Materiality is \$300,000. How should the auditor evaluate the first and second misstatements, respectively?

- Material; immaterial
  > This judges each misstatement by comparing its size with materiality. A classification misstatement is weighed qualitatively: the first exceeds \$300,000 but changes nothing users rely on, while the second, though smaller, hides a covenant violation.
- Material; material
  > The second is material, but the first is not. A misclassification between two current liability lines that affects no covenant, subtotal, or key ratio can be immaterial even though it exceeds materiality.
- Immaterial; immaterial
  > This treats classification misstatements as harmless because they do not change income. The second one lowers the current ratio from 1.30 to about 1.19, below the 1.25 the covenant requires, which makes it material.
- [o] Immaterial; material
  > The first changes no covenant, subtotal, or ratio. The second takes the current ratio below the covenant minimum, so it is material even though it is below \$300,000.

A classification misstatement is evaluated with qualitative considerations, such as its effect on covenants, line items and subtotals, and key ratios, not by size alone. The \$450,000 misclassification within current liabilities exceeds materiality but changes nothing users rely on, so the auditor can conclude it is immaterial. The \$180,000 misclassification is below materiality, but correcting it raises current liabilities to \$2,180,000 and lowers the current ratio from \$2,600,000 ÷ \$2,000,000 = 1.30 to \$2,600,000 ÷ \$2,180,000 = about 1.19, below the 1.25 the loan agreement requires. Because it hides a covenant violation, it is material, and if management will not correct it, the auditor modifies the opinion.

```drawing
id: FIG-AUD-01317
# The smaller misstatement does the damage
text: A table. Against $300,000 of materiality, $450,000 of wages: Larger; $180,000 of debt: Smaller. Current ratio, once corrected, $450,000 of wages: 1.30, no change; $180,000 of debt: Falls to 1.19. Covenant of 1.25, $450,000 of wages: Met; $180,000 of debt: Broken. Evaluation, $450,000 of wages: Immaterial; $180,000 of debt: Material.
table | $450,000 of wages | $180,000 of debt
- Against $300,000 of materiality | Larger | Smaller
- Current ratio, once corrected | 1.30, no change | Falls to 1.19
- Covenant of 1.25 | Met | __=yellow Broken__
- (total) Evaluation | Immaterial | Material
[phone]
table | Wages, $450,000 | Debt, $180,000
- Current ratio, corrected | 1.30 | 1.19
- Covenant of 1.25 | Met | __=yellow Broken__
- (total) Evaluation | Immaterial | Material
```

</MultipleChoice>

### Communicating Uncorrected Misstatements {/* #communicating-uncorrected-misstatements */}

Uncorrected misstatements go to those charged with governance as well as to management. The auditor communicates the uncorrected misstatements to those charged with governance, together with the effect they may have, individually or in the aggregate, on the opinion in the auditor's report, and asks that they be corrected. The communication identifies **material** uncorrected misstatements individually. It also covers the effect of uncorrected misstatements related to **prior periods** on the relevant classes of transactions, account balances, and disclosures and on the financial statements as a whole.

Small items need not each get their own line. When there are a large number of individually immaterial uncorrected misstatements, the auditor may communicate their **number and overall monetary effect** rather than the details of each one. A material misstatement is never folded into such a total, and the request for correction is made even though management has already declined.

<Picture name="board" />

**Example.** Panda Industries' uncorrected misstatements are a \$450,000 overstatement of inventory, which the auditor judges material, and 38 small cutoff and pricing errors, each above the clearly trivial threshold, that together overstate pretax income by \$95,000. The auditor's communication to Panda's audit committee describes the inventory misstatement on its own and explains that it will lead to a modified opinion if it is not corrected, reports the 38 small errors as one group with their count and total, describes the effect of the uncorrected misstatements carried from the prior year, and asks that all of them be corrected.

<MultipleChoice id="MCQ-AUD-01046">

The management of Polar Inc., a nonissuer, declines to correct a \$340,000 overstatement of revenue and 25 smaller misstatements, each more than clearly trivial, that overstate pretax income by \$60,000 in total. Materiality is \$300,000. How should the auditor communicate them to the board of directors?

- Report all 26 misstatements as one total overstatement of \$400,000
  > Material uncorrected misstatements must be identified individually. Only individually immaterial ones may be summarized by their number and total.
- [o] Identify the revenue misstatement individually and give the others' count and total
  > The communication identifies material uncorrected misstatements individually. When there are many individually immaterial ones, the auditor may communicate their number and overall monetary effect instead of the details of each.
- Report the revenue misstatement alone, because the other misstatements are immaterial
  > Uncorrected misstatements are communicated whether or not they are material; the cutoff is clearly trivial. The 25 smaller items may be summarized, but not left out.
- Leave out any request for correction, because management has already declined
  > The auditor asks those charged with governance that the uncorrected misstatements be corrected, even though management has declined. Those charged with governance may direct management to correct them.

AICPA auditing standards (GAAS) require the auditor to communicate uncorrected misstatements to those charged with governance, with the effect they may have, individually or in the aggregate, on the opinion, and to request their correction. Material uncorrected misstatements are identified individually: the \$340,000 revenue overstatement exceeds the \$300,000 materiality, so it is described on its own, along with its effect on the opinion. The 25 smaller misstatements, \$60,000 in total, may be reported by their number and overall monetary effect rather than one by one.

</MultipleChoice>

---

## Internal Control Deficiencies {/* #internal-control-deficiencies */}

### Definitions {/* #definitions */}

As introduced in [Communication with Management and Governance](../ethics-professional-responsibilities-and-general-principles/communication-with-management-and-governance.md#internal-control-deficiencies), control deficiencies are grouped into three ascending levels based on what could slip past the entity's controls:

| Classification | Core meaning |
|---|---|
| **Deficiency** | A control's **design** (a needed control is missing or would not work as designed) or **operation** (a well-designed control does not operate as designed or is performed by someone lacking authority or competence) does not allow timely prevention, or detection and correction, of misstatements |
| **Significant deficiency** | A deficiency, or combination of deficiencies, less severe than a material weakness yet important enough to merit the attention of those charged with governance |
| **Material weakness** | A deficiency, or combination of deficiencies, creating a **reasonable possibility** (more than remote) that a **material** misstatement will not be prevented, or detected and corrected, on a timely basis |

<MultipleChoice id="MCQ-AUD-01047">

Kodiak Partners, a nonissuer, has no procedure for approving credit memos. By policy, a purchasing manager approves large purchase orders, but during the manager's leave, a clerk without that authority signed them. How should the auditor classify the first and second control deficiencies, respectively?

- Design; design
  > The purchase order control is well designed: the policy calls for a manager's approval. The problem is who performed it, which is a matter of operation.
- [o] Design; operation
  > A needed control that is missing is a deficiency in design. A well-designed control performed by someone without the authority to perform it is a deficiency in operation.
- Operation; design
  > This reverses the two. There is no credit memo control to operate, so the first is a design deficiency, and the purchase order policy is sound, so the second is an operating deficiency.
- Operation; operation
  > The credit memo control does not exist, so it cannot fail in operation. A needed control that is missing is a deficiency in design.

A deficiency exists when the design or operation of a control does not allow management or employees, in the normal course of their work, to prevent, or detect and correct, misstatements on a timely basis. A deficiency in design exists when a needed control is missing or would not work even if operated as designed, as with Kodiak's credit memos. A deficiency in operation exists when a well-designed control does not operate as designed or is performed by someone without the authority or competence to do it, as with the clerk's approvals. How severe each deficiency is remains a separate judgment.

</MultipleChoice>

### Evaluating Severity {/* #evaluating-severity */}

Severity depends on two questions: **how likely** is it that the deficiency could result in a misstatement, and **how large** could that misstatement be? A material weakness requires both a reasonable possibility (more than remote) and a potential misstatement that is material. If either is missing, the deficiency may still be a significant deficiency, a judgment about whether it deserves governance's attention. Severity depends on what **could** happen, not on whether a misstatement actually occurred, and the auditor considers compensating controls that would reduce the risk.

Certain findings are **indicators of a material weakness**: fraud of any size by senior management, a restatement of previously issued statements to correct a material misstatement, a material misstatement found by the auditor that the entity's controls would not have caught, and ineffective oversight of financial reporting by those charged with governance.

<Picture name="pays-alone" />

**Example.** At Sloth Security, one employee authorizes, records, and reconciles all cash disbursements, and no one reviews the work. A material misstatement, or a material theft, could easily go undetected. This is a **material weakness**.

The size that counts is what could get through, not what the auditor found. Suppose that the employee pays \$2,500,000 of bills in a year, that materiality is \$250,000, and that the auditor's sample turns up one error of \$2,000. The error is small, but every payment goes through the same person, so the amount exposed is ten times materiality:

```drawing
id: FIG-AUD-00343
# The error is small, and what could get through is not
text: A bar for the $2,500,000 of bills that one employee at Sloth Security pays in a year, all of it exposed. Materiality, $250,000, is a tenth of the way along the bar. Above it, the $2,000 error that the auditor found is almost too small to see.
slide: aud/12.7/could
svg h=370
<rect x="0" y="6" width="5" height="56" fill="var(--text)" /><text x="32" y="48"><tspan font-weight="500">$2,000</tspan>: the error in the sample</text>
<bar x="0" y="190" width="1680" height="72" class="green" />
<path d="M168 160V282" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /><text x="168" y="138">Materiality: $250,000</text>
<text x="0" y="330"><tspan font-weight="500">$2,500,000</tspan>: a year of bills, and one person pays them all</text>
[phone]
svg h=410
<rect x="0" y="6" width="4" height="52" fill="var(--text)" /><text x="26" y="46"><tspan font-weight="500">$2,000</tspan>: the error in the sample</text>
<bar x="0" y="180" width="760" height="64" class="green" />
<path d="M76 154V262" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /><text x="76" y="134">Materiality: $250,000</text>
<text x="0" y="316" font-weight="500">$2,500,000</text><text class="ax" x="0" y="362">A year of bills, all paid by one person</text>
```

**Example.** Polar Inc. occasionally fails to get a second signature on purchase orders over \$10,000, but a supervisor reviews every purchase on a monthly report and would catch an unauthorized order. The compensating review makes a material misstatement unlikely, so this is a **deficiency**, and at most a significant deficiency.

```drawing
id: FIG-AUD-00344
# A material weakness needs both: likely enough, and large enough
text: A grid with how likely a misstatement is from left to right, and how large it could be from bottom to top. The upper right corner, more than remote and material, is a material weakness, and Sloth Security's one-person payments are in it. Polar's missing signatures are on the remote side, because a supervisor reviews every purchase.
slide: aud/12.7/two/3
svg h=500
<rect x="900" y="10" width="780" height="215" fill="var(--marker)" fill-opacity="0.6" />
<text x="1655" y="58" text-anchor="end" font-weight="500">Material weakness</text>
<path d="M260 10V430H1680" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M260 225H1680M900 10V430" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" />
<text class="ax" x="235" y="44" text-anchor="end">Large</text><text class="ax" x="235" y="238" text-anchor="end">Material</text><text class="ax" x="235" y="430" text-anchor="end">Small</text>
<text class="ax" x="260" y="484">Remote</text><text x="900" y="484" text-anchor="middle">More than remote</text><text class="ax" x="1680" y="484" text-anchor="end">Likely</text>
<circle cx="1480" cy="140" r="15" fill="var(--green)" /><text x="1452" y="153" text-anchor="end">Sloth: one person pays</text>
<circle cx="330" cy="140" r="15" fill="var(--quiet)" /><text x="358" y="153">Polar: reviewed monthly</text>
[phone]
svg h=560
<rect x="330" y="10" width="430" height="215" fill="var(--marker)" fill-opacity="0.6" />
<text x="745" y="58" text-anchor="end" font-weight="500">Material weakness</text>
<path d="M20 10V430H760" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M20 225H760M330 10V430" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" />
<text class="ax" x="745" y="275" text-anchor="end">Not material</text>
<text class="ax" x="20" y="484">Remote</text><text class="ax" x="330" y="484">More than remote</text>
<text class="ax" x="20" y="546">Farther right is likelier, and higher is larger</text>
<circle cx="700" cy="140" r="15" fill="var(--green)" /><text x="672" y="153" text-anchor="end">Sloth</text>
<circle cx="80" cy="140" r="15" fill="var(--quiet)" /><text x="108" y="153">Polar</text>
```

<RealExample logos="macys" title="Three years of hidden delivery expenses">

Because severity is about what could happen, a misstatement that turns out to be immaterial can still point to a material weakness. In November 2024, Macy's found that one employee had used false entries to hide about \$151 million of delivery expenses over about three years. It decided that the errors were not material to any year, and it reported a material weakness all the same ([Form 8-K](https://www.sec.gov/Archives/edgar/data/794367/000162828024050691/n-20241211.htm)).

</RealExample>

<MultipleChoice id="MCQ-AUD-01048">

The only control over inventory prices at Bear Co., a nonissuer, was not performed from August through December. Substantive tests found no misstatement, but without the control, a material one was reasonably possible. How should the auditor classify the control deficiency?

- Not a deficiency, because no misstatement occurred
  > A control that did not operate as designed for five months is a deficiency in operation, whether or not a misstatement resulted.
- A deficiency, but not a significant deficiency
  > Severity depends on what could happen. A reasonable possibility of a material misstatement goes well beyond an ordinary deficiency.
- A significant deficiency, but not a material weakness
  > A significant deficiency is less severe than a material weakness. Once there is a reasonable possibility of a material misstatement, the deficiency is a material weakness.
- [o] A material weakness
  > Both conditions are met: a reasonable possibility (more than remote) of a misstatement, and a potential misstatement that is material. The clean substantive results do not lower the severity.

Severity rests on two questions: how likely it is that the deficiency could result in a misstatement, and how large that misstatement could be. Here both answers point to a material weakness: a reasonable possibility of a material misstatement, with no compensating control. The substantive tests show that no misstatement actually occurred this year, which supports the opinion on the financial statements, but severity depends on what could have happened, not on what did. The auditor communicates the material weakness in writing to those charged with governance and to management.

```drawing
id: FIG-AUD-01318
# For five months, nothing would have stopped an error
text: A timeline. January 1. August 1. December 31. A period: Control performed. A period: No control at all. The tests found no error, but what counts is what could have happened.
timeline 0..12 pad=40
- 0 w=260 January 1
- 7 w=300 August 1
- 12 w=260 December 31
- span green 0..7 Control performed
- span gray 7..12 __=yellow No control at all__
small The tests found no error, but what counts is what could have happened.
```

</MultipleChoice>

#### Evaluating Deficiencies in Combination {/* #evaluating-deficiencies-in-combination */}

<Picture name="two-fences" />

The definitions of a significant deficiency and a material weakness both speak of "a deficiency, or combination of deficiencies." After judging each deficiency on its own, the auditor considers whether deficiencies together are more severe than any one of them. Deficiencies that affect the same account balance or disclosure, the same relevant assertion, or the same component of internal control increase the likelihood of misstatement in that area, so together they may be a significant deficiency or a material weakness even though none of them alone is. The combination is judged by the same two questions as a single deficiency: how likely is it that the deficiencies, working together, let a misstatement through, and how large could it be?

**Example.** In the audit of Panda Industries, the auditor finds two deficiencies over the allowance for credit losses, a material estimate. The aging report used to estimate the allowance is not reconciled to the receivables ledger, and the controller's review of the estimate does not compare the loss rates with Panda's recent write-offs. Each alone leaves only part of the estimate unchecked, and the auditor judges each to be a deficiency. Together they leave both the data and the assumptions behind the allowance unchecked, with nothing to catch an error in either. The auditor concludes that the combination creates a reasonable possibility of a material misstatement of the allowance, so it is a material weakness, communicated in writing to those charged with governance and to management.

```drawing
id: FIG-AUD-00345
# Two deficiencies at Panda add up to a material weakness
text: Two deficiencies over Panda's allowance for credit losses. The aging report is not reconciled to the ledger, and nobody compares the loss rates with recent write-offs. Each is a deficiency by itself. Together they are a material weakness, because nothing would catch an error in the data or in the assumptions.
slide: aud/12.7/combine/2
cards h=230
- ![aging-piles] The data ;; The aging report is not // reconciled: a deficiency
- ![no-review] The assumptions ;; Nobody checks the loss // rates: a deficiency
note Together: a material weakness ;; Nothing would catch an error in either one
```

<MultipleChoice id="MCQ-AUD-01049">

The auditor of Kodiak Partners, a nonissuer, finds two control deficiencies over the valuation of inventory, a material balance: unreviewed changes to standard costs and an unchecked report of slow-moving items. Neither alone is a significant deficiency, and substantive tests found no misstatement. Which of the following is correct?

- [o] The two may together be a significant deficiency or a material weakness
  > Deficiencies that affect the same account balance and assertion, here the valuation of inventory, increase the likelihood of misstatement and are evaluated in combination. Together they may reach a severity that neither has alone.
- The two cannot be a material weakness, because neither alone is significant
  > This evaluates each deficiency only by itself. The definitions speak of a deficiency or a combination of deficiencies, so lesser deficiencies that affect the same assertion can together be more severe.
- The two cannot be a material weakness, because no misstatement was found
  > Severity depends on what could happen, not on whether a misstatement occurred. The clean substantive results do not cap the severity of the combination.
- The two are combined only if each is at least a significant deficiency
  > Evaluating deficiencies in combination matters most for those that are each less severe. Nothing limits it to deficiencies that are already significant.

AICPA auditing standards (GAAS) define significant deficiencies and material weaknesses in terms of a deficiency or a combination of deficiencies, so the auditor evaluates deficiencies together as well as one at a time. Kodiak's two deficiencies both affect the valuation of inventory, a material balance: unreviewed standard costs and an unchecked obsolescence report could each let a valuation error through, and together they leave no reliable check on either part of the measurement. The auditor considers how likely it is that the combination lets a material misstatement through; if that is reasonably possible, the combination is a material weakness. The clean substantive results do not change that evaluation.

</MultipleChoice>

### Effect on the Audit {/* #effect-on-the-audit */}

Control deficiencies change the nature, timing, and extent of the remaining work. When a control the auditor planned to rely on does not work, the auditor assesses control risk higher for the related assertions and responds with more persuasive substantive evidence: larger samples, more testing at year-end rather than at an interim date, and more reliable types of evidence. In an integrated audit of an issuer, a material weakness also requires an **adverse opinion on internal control over financial reporting**, even if the financial statements themselves are fairly stated.

**Example.** Bear Co.'s auditor finds that no one reviews the journal entries the controller posts. Because this weakness increases the risk of management override, the auditor tests a larger number of journal entries, selects them from throughout the year rather than only at year-end, and focuses on nonstandard entries posted by the controller.

<MultipleChoice id="MCQ-AUD-01050">

The auditor of Bear Co., a nonissuer, assessed control risk for sales cutoff as low and planned to test cutoff with a small interim sample. Tests then show that the cutoff controls did not operate effectively. Which of the following responses is most appropriate?

- [o] Assess control risk higher and expand year-end cutoff testing
  > When a control the auditor planned to rely on does not work, control risk for the related assertions rises, and the auditor responds with more persuasive substantive evidence: larger samples, testing at year-end rather than at an interim date, and more reliable evidence.
- Keep the planned assessment, since the controls were tested as planned
  > The tests showed that the controls failed. Keeping the low assessment would leave the remaining substantive work too thin for the higher risk.
- Move the substantive cutoff tests earlier to leave more time for review
  > Testing earlier moves the work away from the year-end cutoff it needs to cover. Higher risk calls for testing at or near year-end.
- Modify the opinion on the financial statements because of the deficiency
  > A control deficiency is not a misstatement. The auditor responds with more substantive work, and the opinion depends on whether the statements are fairly presented.

Control deficiencies change the nature, timing, and extent of the remaining work. When tests show that a control the auditor planned to rely on did not operate effectively, the auditor assesses control risk higher for the related assertions and responds with more persuasive substantive evidence: larger samples, more testing at year-end rather than at an interim date, and more reliable types of evidence. The deficiency does not itself modify the opinion on the financial statements; the auditor also evaluates its severity and communicates it as required.

```drawing
id: FIG-AUD-01319
# When the control fails, all three parts of the plan move
text: A table. Control risk, The plan: Low; After the tests: Higher. Sample, The plan: Small; After the tests: Larger. When, The plan: Interim; After the tests: At year-end.
table Sales cutoff | The plan | After the tests
- Control risk | Low | __Higher__
- Sample | Small | Larger
- When | Interim | At year-end
```

</MultipleChoice>

---

## Communicating Deficiencies {/* #communicating-deficiencies */}

<Picture name="letter" />

**Nonissuers (AICPA auditing standards / GAAS).** The auditor communicates **significant deficiencies and material weaknesses in writing** to those charged with governance and (unless inappropriate, such as when management is involved) to management, including prior-year items that remain uncorrected, and communicates other deficiencies meriting management's attention orally or in writing. The written communication is best made by the report release date and must be made **no later than 60 days after** it. It defines the terms, describes each deficiency and its potential effects, notes that the audit was not designed to express an opinion on internal control, and restricts use (see [Communication with Management and Governance](../ethics-professional-responsibilities-and-general-principles/communication-with-management-and-governance.md#communicating-deficiencies) for full letter drafting details). The auditor may **not** state in writing that no **significant deficiencies** were identified, though a statement that no **material weaknesses** were identified is permitted when requested (for example, by a regulator).

**Issuers (PCAOB standards).** The auditor communicates significant deficiencies and material weaknesses **in writing** to management and the audit committee **before the auditor's report is issued**. In an integrated audit, the auditor also communicates to management, in writing, all other deficiencies it identified, and tells the audit committee that it has done so. Material weaknesses are also described in the auditor's adverse report on internal control. In addition, if the auditor concludes that the **audit committee's oversight** of the company's external financial reporting and internal control over financial reporting is **ineffective**, the auditor must communicate that conclusion **in writing to the board of directors**.

<MultipleChoice id="MCQ-AUD-01051">

The auditor of Polar Inc., a nonissuer, identifies a material weakness, dates its report March 1, Year 2, and grants Polar permission to use it on March 15, Year 2. What is the latest date for communicating the material weakness in writing to those charged with governance?

- March 1, Year 2
  > This is the report date. AICPA auditing standards (GAAS) measure the deadline from the report release date, and they allow the written communication to follow the report.
- March 15, Year 2
  > This is the report release date, by which the communication is best made. It is the latest date only for an issuer, whose auditor must communicate before the report is issued.
- April 30, Year 2
  > This counts 60 days from the report date of March 1. The 60 days run from the report release date, when Polar was granted permission to use the report.
- [o] May 14, Year 2
  > The written communication is due no later than 60 days after the report release date of March 15, Year 2: 16 days to the end of March, 30 in April, and 14 in May.

Under AICPA auditing standards (GAAS), the auditor communicates significant deficiencies and material weaknesses in writing to those charged with governance, and generally to management as well. The communication is best made by the report release date but must be made no later than 60 days after it. The report release date is the date the auditor grants the entity permission to use the report, here March 15, Year 2, so the deadline is May 14, Year 2. The auditor of an issuer has a stricter deadline: before the auditor's report is issued.

```drawing
id: FIG-AUD-01320
# The 60 days start when Polar may use the report
text: A timeline. March 1: Report date. March 15: Release date. May 14: Last day. A period: 60 days.
timeline 0..80 pad=40
- 0 w=300 March 1 ;; Report date
- 14 w=300 __March 15__ ;; Release date
- 74 w=300 May 14 ;; Last day
- span green 14..74 60 days
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01052">

Honeycomb & Hollow LLP has completed its audit of Grizzly Industries, a nonissuer, and identified several control deficiencies, none of them a significant deficiency or a material weakness. Grizzly's lender asks the auditor for a letter stating that the audit identified no significant deficiencies in internal control. What should the auditor do?

- Issue the letter, with an alert restricting its use to the lender
  > Restricting use does not solve the problem. AICPA auditing standards (GAAS) do not allow the written statement at all, whoever receives it.
- Issue the letter, since no material weaknesses were identified either
  > A communication that no material weaknesses were identified is permitted in some cases, such as when a regulator asks for one. A statement that no significant deficiencies were identified is not.
- [o] Decline, because the statement could be read as assurance on controls
  > AICPA auditing standards (GAAS) do not allow a written communication stating that no significant deficiencies were identified, because readers could mistake it for assurance on internal control.
- Issue the letter as a report expressing limited assurance on controls
  > An audit of financial statements provides no assurance on internal control, limited or otherwise, so it gives no basis for such a report.

Under AICPA auditing standards (GAAS), the auditor communicates significant deficiencies and material weaknesses in writing. It may not, however, issue a written communication stating that no significant deficiencies were identified during the audit. An audit of financial statements is not designed to find every significant deficiency, and readers could take the statement as assurance on internal control. A communication stating that no material weaknesses were identified is permitted, for example when a regulator asks for one, but that is not what the lender requested.

</MultipleChoice>

---

## Putting It Together {/* #putting-it-together */}

<Picture name="checklist" />

Near the end of the audit, the auditor:

1. Accumulates all misstatements other than those that are clearly trivial, and asks management to correct them.
2. Reassesses materiality in light of actual results.
3. Evaluates the uncorrected misstatements individually and in the aggregate, quantitatively and qualitatively.
4. Obtains management's written representation that it believes the uncorrected misstatements are immaterial, with the summary attached.
5. Classifies the control deficiencies identified and considers their effect on the remaining procedures.
6. Communicates uncorrected misstatements and significant control deficiencies to those charged with governance (and to management).
7. Determines the effect on the opinion.

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **Three misstatement types** | **Factual** (no doubt), **judgmental** (estimate outside auditor's reasonable range, measured to the nearest end, or inappropriate policy), and **projected** (best estimate from a sample) |
| **Accumulating misstatements** | Accumulate every misstatement above the **clearly trivial** threshold; ask management to correct all of them, and keep records of both corrected and uncorrected items |
| **Prior-period carryover** | Evaluate under both the **rollover** (current-year income statement) and **iron curtain** (cumulative year-end balance sheet) methods; under SEC SAB 108, material under either method means material |
| **Quantitative and qualitative materiality** | Reassess materiality for actual results; evaluate uncorrected misstatements individually and in the aggregate; weigh qualitative factors (loan covenants, regulatory compliance, compensation targets, analysts' consensus, earnings trends, segments, fraud, unlawful transactions) |
| **Classification misstatements** | Evaluate qualitatively by impact on covenants, line items, subtotals, and key ratios rather than overall materiality alone |
| **Control deficiency severity** | Judged by **likelihood** and **magnitude** of what **could** happen (individually and in combination); a **material weakness** is a reasonable possibility of a material misstatement |
| **Audit response** | Failed controls raise control risk and require more persuasive substantive procedures; in an integrated audit, a material weakness requires an adverse opinion on ICFR |
| **Communicating deficiencies** | Nonissuers (GAAS): written to governance and management within 60 days after report release; no written "no significant deficiencies" letter. Issuers (PCAOB): written to management and audit committee before report issuance; ineffective audit committee oversight must be communicated in writing to the **board of directors** |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-01053">

Materiality for the audit of Polar Inc., a nonissuer, is \$300,000. At the end of fieldwork, the auditor's findings, none of which management has corrected, are:

| Finding | Detail |
|---|---|
| Sales invoice recorded twice | \$45,000 |
| Inventory obsolescence reserve | Recorded at \$100,000; auditor's range of reasonable amounts \$160,000 to \$220,000 |
| Warranty liability | Recorded at \$300,000; auditor's range of reasonable amounts \$280,000 to \$340,000 |
| Overstatements of receivables and revenue found in a sample | \$7,000 in the sample, projected to \$35,000 for the population |

What total overstatement of pretax income should the auditor include in the summary of uncorrected misstatements?

- [o] \$140,000
  > The factual \$45,000, the judgmental \$60,000 (\$160,000 - \$100,000, to the nearest end of the range), and the projected \$35,000. The warranty liability falls within the auditor's range, so it is not misstated.
- \$147,000
  > This adds the \$7,000 found in the sample on top of the \$35,000 projection. The projection is the auditor's estimate for the whole population, sample items included, so the \$7,000 is already in it.
- \$150,000
  > This treats the warranty liability as misstated by \$10,000, measured to the midpoint of the range (\$310,000). An estimate that falls within the auditor's range of reasonable amounts is not a misstatement.
- \$170,000
  > This measures the obsolescence reserve to the midpoint of the range, \$190,000, for a \$90,000 misstatement. Any amount in the range is reasonable, so the misstatement runs only to the nearest end, \$160,000.

The summary includes all three types of misstatement. The duplicate invoice is a factual misstatement of \$45,000. The obsolescence reserve is below the auditor's range, so the judgmental misstatement is \$160,000 - \$100,000 = \$60,000; an understated reserve overstates inventory and pretax income. The warranty liability of \$300,000 is inside the range of \$280,000 to \$340,000, so it is not misstated. The projected misstatement is the \$35,000 estimate for the population. The total is \$45,000 + \$60,000 + \$35,000 = \$140,000, below the \$300,000 materiality, so the auditor turns to qualitative factors before concluding. Because the projection carries sampling risk, the true amount could be larger.

```drawing
id: FIG-AUD-01321
# Three findings count, and the warranty does not
text: A running total: Invoice recorded twice, $45,000; reserve, up to $160,000, plus $60,000; projected from sample, plus $35,000; too much income, $140,000. The warranty liability is inside the auditor's range, so it adds nothing.
bridge h=360 $
- (start) Invoice // recorded twice | 45000
- Reserve, up // to $160,000 | +60000
- Projected // from sample | +35000
- (total) Too much // income | 140000
small The warranty liability is inside the auditor's range, so it adds nothing.
[phone]
table | Amount
- Invoice recorded twice | $45,000
- Reserve, up to $160,000 | 60,000
- Projected from sample | 35,000
- (total) Too much income | $140,000
small The warranty liability is inside the auditor's range, so it adds nothing.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01054">

The auditor of Bear Co., a nonissuer, finds a \$700,000 overstatement of revenue that Bear's cutoff controls did not detect. Management corrects it before the financial statements are issued. Materiality is \$400,000, and the remaining uncorrected misstatements are immaterial. Which of the following is correct?

- The opinion must be modified, because the revenue misstatement exceeded materiality
  > Management corrected the misstatement, so the statements as issued are no longer misstated by it. The opinion depends on the uncorrected misstatements, which are immaterial.
- The misstatement drops out of the audit, because management corrected it
  > The auditor keeps a record of corrected misstatements too. A material misstatement that the entity's controls would not have caught says something about those controls, even after it is corrected.
- The control failure is only a deficiency, because the corrected statements are fair
  > Correcting the statements does not fix the control. A material misstatement found by the auditor that the entity's controls would not have caught is an indicator of a material weakness.
- [o] The opinion can be unmodified, though the error indicates a material weakness
  > The corrected statements can receive an unmodified opinion. The material misstatement that Bear's controls missed is an indicator of a material weakness, which the auditor evaluates and communicates in writing.

The auditor keeps a record of corrected misstatements as well as uncorrected ones, because corrected misstatements can reveal control deficiencies. Bear corrected the \$700,000 cutoff error, so it no longer affects the statements, and the remaining uncorrected misstatements are immaterial, so the opinion can be unmodified. But Bear's own controls did not catch a misstatement larger than the \$400,000 materiality, and a material misstatement found by the auditor that the entity's controls would not have detected is an indicator of a material weakness. The auditor evaluates the deficiency's severity and communicates a material weakness in writing to those charged with governance and to management.

```drawing
id: FIG-AUD-01322
# One error, and two questions about it
text: A table. The question, The statements: What is still wrong?; Internal control: What did the controls miss? The $700,000 error, The statements: Corrected; Internal control: Not caught. Result, The statements: Unmodified opinion; Internal control: Material weakness.
table | The statements | Internal control
- The question | What is still wrong? | What did the controls miss?
- The $700,000 error | Corrected | __Not caught__
- (total) Result | Unmodified opinion | Material weakness
[phone]
table | Statements | Controls
- The $700,000 | Corrected | __Not caught__
- (total) Result | Unmodified opinion | Material weakness
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01055">

An auditor sets materiality for Kodiak Partners at 5% of pretax income, estimated at \$9,000,000 in planning but actually \$6,000,000. Uncorrected misstatements are a \$180,000 overstatement of inventory, a \$150,000 understatement of accrued liabilities, and a \$200,000 misclassification between selling and administrative expenses. In evaluating them in the aggregate, what materiality and what overstatement of pretax income should the auditor compare, respectively?

- \$300,000; \$180,000
  > This compares only the largest misstatement with materiality, evaluating the misstatements one at a time. The aggregate evaluation adds every uncorrected misstatement that changes pretax income.
- [o] \$300,000; \$330,000
  > Materiality reassessed for actual results is 5% of \$6,000,000, and the inventory and accrual misstatements together overstate pretax income by \$180,000 + \$150,000.
- \$300,000; \$530,000
  > This adds the \$200,000 misclassification. Moving an amount between two expense lines does not change pretax income, so it is evaluated against the lines it affects.
- \$450,000; \$330,000
  > This uses planning materiality. Before evaluating uncorrected misstatements, the auditor reassesses materiality in light of actual results, which are well below the estimate.

Before evaluating uncorrected misstatements, the auditor reassesses materiality in light of the entity's actual results: 5% × \$6,000,000 = \$300,000. An overstatement of inventory and an understatement of accrued liabilities both overstate pretax income, so the aggregate is \$180,000 + \$150,000 = \$330,000. The misclassification leaves pretax income unchanged and is evaluated against the two expense lines. Because \$330,000 exceeds the revised materiality, the uncorrected misstatements are material in the aggregate, and if Kodiak will not correct them, the auditor modifies the opinion.

```drawing
id: FIG-AUD-01323
# Actual income is lower, and so is the limit
text: Bars to compare. Materiality in planning, 5% of $9,000,000: $450,000. Materiality now, 5% of $6,000,000: $300,000. Income overstated by $330,000: $180,000 (inventory) and $150,000 (accrued liabilities).
stack max=450000 Materiality in planning, 5% of $9,000,000
- gray 450000 $450,000
stack max=450000 Materiality now, 5% of $6,000,000
- gray 300000 $300,000
stack max=450000 Income overstated by __$330,000__
- green 180000 $180,000 ;; Inventory
- green 150000 $150,000 ;; Accrued liabilities
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01056">

At the end of the audit of Grizzly Industries, a nonissuer, management declines to correct four misstatements that the auditor has accumulated and judges immaterial, individually and in the aggregate. What should the auditor request from management about these misstatements?

- A written commitment to correct the four misstatements in the next year
  > No commitment to future corrections is required. The auditor asks for management's representation about whether it believes the effects of the uncorrected misstatements are immaterial.
- A written representation that its controls prevented any material misstatement
  > The representation about uncorrected misstatements concerns their effects on the financial statements, not whether controls worked. Misstatements found by the auditor show that some did not.
- An oral confirmation that management considers the four misstatements immaterial
  > Management's view must be in its written representations, with the summary of uncorrected misstatements included or attached. An oral confirmation does not meet the requirement.
- [o] A written statement that their effects are immaterial, with a summary attached
  > The auditor requests a written representation that management believes the effects of the uncorrected misstatements are immaterial, individually and in the aggregate, with a summary of them included in or attached to the representation.

The auditor requests a written representation from management, and from those charged with governance when appropriate, about whether they believe the effects of the uncorrected misstatements are immaterial, individually and in the aggregate, to the financial statements as a whole. A summary of the items is included in or attached to the representation. The representation does not replace the auditor's own evaluation of the misstatements.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01057">

In an audit of Panda Industries, a nonissuer, one employee maintains the vendor master file and approves invoices. The controller's weekly review of disbursements makes a material misstatement not reasonably possible, but the deficiency merits the attention of those charged with governance. How should the auditor classify and communicate it, respectively?

- Deficiency; orally or in writing
  > A deficiency important enough to merit the attention of those charged with governance is, by definition, a significant deficiency. Only lesser deficiencies, which go to management, may be communicated orally.
- Material weakness; in writing
  > The controller's review is a compensating control that makes a material misstatement not reasonably possible. Without that reasonable possibility, the deficiency is not a material weakness.
- [o] Significant deficiency; in writing
  > The deficiency is less severe than a material weakness yet important enough to merit governance's attention, which is a significant deficiency, and AICPA auditing standards (GAAS) require it to be communicated in writing.
- Significant deficiency; orally or in writing
  > The classification is right, but significant deficiencies and material weaknesses must be communicated in writing. Oral communication is allowed only for other deficiencies communicated to management.

Severity turns on how likely a misstatement is and how large it could be. The controller's weekly review compensates for the lack of segregation, so a material misstatement is not reasonably possible and the deficiency is not a material weakness. Because the auditor judges it important enough to merit the attention of those charged with governance, it is a significant deficiency. Under AICPA auditing standards (GAAS), significant deficiencies and material weaknesses are communicated in writing to those charged with governance, and generally to management, no later than 60 days after the report release date.

```drawing
id: FIG-AUD-01324
# The weekly review lowers the severity by one step
text: Questions in order. Is a material misstatement reasonably possible? (The controller's review makes it not). If yes: Material weakness, in writing. Does it merit the attention of those in charge? If no: A deficiency only. At the end: Significant deficiency, in writing.
fork
- Is a material misstatement reasonably possible? ;; The controller's review makes it not | Yes > Material weakness, in writing
- Does it merit the attention of those in charge? | No > A deficiency only
- (end) Significant deficiency, in writing
```

</MultipleChoice>
