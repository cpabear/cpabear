---
uid: aud-auditing-accounting-estimates
description: "Auditing estimates: three ways to respond to the risk, specialists, and signs of management bias. Free AUD chapter with practice questions."
---

# Auditing Accounting Estimates

<Picture name="telescope" />

Many amounts in a set of financial statements cannot be measured precisely. Management has to estimate them: the allowance for credit losses, warranty reserves, depreciation, inventory obsolescence, and the fair value of hard-to-price investments. Because an estimate rests on judgment and forecasts, it is a natural place for honest error and for management bias, and the exam expects you to recognize which estimates are risky and how the auditor tests them. This chapter follows AICPA auditing standards (GAAS) for nonissuers and notes where PCAOB standards for issuers take the same approach. It covers why estimates carry risk, the three ways the auditor responds, how to handle contradictory evidence and specialists, and the signs of management bias.

---

## Why Estimates Carry Risk {/* #why-estimates-carry-risk */}

AICPA auditing standards (GAAS) direct the auditor to look at three **inherent risk factors** when assessing an estimate:

- **Estimation uncertainty**: how precisely the amount can be measured at all. A warranty reserve for a product with ten years of claim history is far more predictable than a lawsuit's outcome.
- **Complexity**: how complicated the method or data is, such as a credit loss model with dozens of inputs or a valuation that needs a specialist.
- **Subjectivity**: how much judgment the method, assumptions, and data require, such as choosing a discount rate or a long-term growth rate.

The higher these factors, the higher the inherent risk, and the more susceptible the estimate is to management bias. The auditor assesses inherent risk and control risk **separately**. If the auditor does not test controls over the estimate, control risk is at the maximum and the risk of material misstatement equals inherent risk.

| Lower complexity and risk | Higher complexity and risk |
|---|---|
| Straight-line depreciation of standard equipment | Fair value of investments valued with unobservable inputs (Level 3) |
| Accrued payroll and utilities | Goodwill and long-lived asset impairment |
| Warranty reserve for a mature product with stable claims | Allowance for credit losses built on forecasts of economic conditions |
| Bad debt percentage applied to a stable customer base | Pension and other postretirement benefit obligations |

<Picture name="ski-factory" />

Before responding, the auditor learns how management makes each estimate: the method, the significant assumptions, the data, any specialists used, and the controls over the process. The auditor also performs a **retrospective review**, comparing last year's estimates to how they actually turned out. The point is not to second-guess judgments made with the information available at the time. It is to learn how reliable management's process is and to spot a pattern of bias.

Suppose that Polar Inc. makes skis and estimates, at each year-end, how much its customers will not pay. Over three years it set aside \$150,000, \$160,000, and \$170,000, and the customers failed to pay \$190,000, \$205,000, and \$220,000. One miss is normal. Three misses in the same direction are a pattern, and they raise the risk in this year's allowance:

```drawing
id: FIG-AUD-00297
# Polar's allowance was too low every time
text: Three pairs of columns. Three years ago, Polar Inc. estimated $150,000 and $190,000 went unpaid. Two years ago, it estimated $160,000 and $205,000 went unpaid. Last year, it estimated $170,000 and $220,000 went unpaid.
slide: aud/11.4/signs/5
columns h=380 $
- (legend) gray What Polar estimated
- (legend) green What went unpaid
- Three years ago | 150,000 | 190,000
- Two years ago | 160,000 | 205,000
- Last year | 170,000 | 220,000
[phone]
table Polar Inc. | Estimated | Went unpaid
- Three years ago | $150,000 | $190,000
- Two years ago | $160,000 | $205,000
- Last year | $170,000 | $220,000
```

<MultipleChoice id="MCQ-AUD-00758">

Polar Inc. reports the following four accounting estimates at December 31, Year 2. The auditor does not plan to test controls over any of them. Which of the following estimates most likely carries the highest inherent risk?

- Accrued utilities, based on the January bill for December service
  > The actual bill is known before the statements are issued, so there is almost no estimation uncertainty.
- A warranty reserve for a mature product with a stable claim history
  > Years of stable claims make the reserve fairly predictable, so estimation uncertainty and subjectivity are low.
- Straight-line depreciation of standard office equipment
  > A simple method applied to ordinary assets involves little complexity or judgment.
- [o] Fair value of a private company stake from unobservable inputs
  > A Level 3 fair value rests on unobservable inputs and a valuation model, so it is high in estimation uncertainty, complexity, and subjectivity.

AICPA auditing standards (GAAS) direct the auditor to assess an estimate's inherent risk by considering estimation uncertainty, complexity, and subjectivity. The fair value of an investment measured with unobservable inputs scores high on all three, so it is the most susceptible to error and to management bias. The accrued utilities, the mature warranty reserve, and straight-line depreciation are routine. Because the auditor will not test controls, control risk is at the maximum for each estimate, and the risk of material misstatement equals inherent risk.

</MultipleChoice>

### Estimates That Are Significant Risks {/* #estimates-that-are-significant-risks */}

Inherent risk is a matter of degree, and AICPA auditing standards (GAAS) ask the auditor to place each estimate on a spectrum from lower to higher inherent risk. An estimate near the top of the spectrum, where estimation uncertainty, complexity, or subjectivity is severe, may be a **significant risk**, and that label brings three requirements an ordinary risk does not.

First, the auditor identifies the controls that address the risk, evaluates their design, and determines whether they have been implemented, even if it does not plan to rely on them. Second, if the auditor does plan to rely on those controls, it tests their operating effectiveness in the current period; evidence from earlier audits is not enough. Third, if the auditor's response consists only of substantive procedures, those procedures must include **tests of details**. Substantive analytical procedures alone cannot answer a significant risk.

<Picture name="stake" />

**Example.** Polar Inc. values a minority stake in a private company with a discounted cash flow model built on unobservable inputs, and the auditor assesses the valuation as a significant risk. The auditor walks through the chief financial officer's review of the model to evaluate the control's design and confirm that it is in place, but decides not to rely on it. The response is therefore substantive, and it includes tests of details: tracing the projected cash flows to board-approved budgets, comparing the discount rate with rates for comparable companies, and recalculating the model. A comparison of this year's value with last year's would not satisfy the requirement on its own.

<MultipleChoice id="MCQ-AUD-00759">

The auditor of Kodiak Corp. assesses the discounted cash flow valuation of an investment as a significant risk and plans to respond with substantive procedures only. Last year's tests found the valuation controls effective. Which of the following must the response include?

- Substantive analytical procedures comparing the value with last year's
  > Analytical procedures can be part of the response, but when the response to a significant risk is substantive only, analytical procedures alone are not enough. It must include tests of details.
- Tests of the valuation controls' operating effectiveness this year
  > Controls over a significant risk must be tested in the current period only if the auditor plans to rely on them. This auditor will respond substantively, so it evaluates the controls' design and implementation but need not test how they operated.
- An auditor's point estimate developed by a valuation specialist
  > Developing a point estimate is one of three ways to respond to an estimate's risks, not a requirement. The auditor could instead test how management made the estimate.
- [o] Tests of details, such as tracing the model's inputs to support
  > When the response to a significant risk consists only of substantive procedures, those procedures must include tests of details, such as tracing the projected cash flows and other inputs to their support.

An estimate near the top of the spectrum of inherent risk may be a significant risk. For a significant risk, the auditor evaluates the design and implementation of the controls that address it, tests their operating effectiveness in the current period if it plans to rely on them, and includes tests of details in any response that consists only of substantive procedures. Kodiak's auditor will not rely on controls this year, so last year's tests of controls do not matter, and its substantive response must include tests of details.

</MultipleChoice>

---

## Three Ways to Respond {/* #three-ways-to-respond */}

The auditor's further procedures for an estimate use one or more of three approaches. For a high-risk estimate, the auditor often combines them to obtain more persuasive evidence. PCAOB standards list the same three for issuers, in their own words: testing the company's process, developing an independent expectation, and evaluating evidence from events or transactions after the measurement date.

```drawing
id: FIG-AUD-00298
# Three ways to test an estimate, and the PCAOB's name for each
text: Three pictures. See how it turned out: the PCAOB calls it evaluating evidence from events after the measurement date. Test management's process: the PCAOB calls it testing the company's process. Make your own estimate: the PCAOB calls it developing an independent expectation.
slide: aud/11.3/events
cards h=200
- ![heater-repair] See how it turned out ;; PCAOB: evidence from later events
- ![heater-parts] Test how it was made ;; PCAOB: testing the company's process
- ![own-number] Make your own ;; PCAOB: an independent expectation
```

**1. Obtain evidence from events up to the date of the auditor's report.** Sometimes the answer arrives before the audit ends. If inventory written down at year-end sells in February for more than its carrying amount, or a lawsuit settles before the report date, the subsequent event provides direct evidence about the year-end estimate.

**2. Test how management made the estimate.** The auditor evaluates whether the **method** is appropriate for the framework and applied consistently, whether the **significant assumptions** are reasonable and supported, and whether the **data** are relevant, complete, and accurate. In practice this means recalculating the estimate, reperforming management's model with the same inputs, and tracing the data back to source records.

<RealExample logos="ford" title="An estimate of repairs still to come">

<Picture name="car-repair" />

Ford's auditor worked this way on a very large estimate. At the end of 2025, Ford expected to pay about \$17.2 billion for warranty repairs and recalls, after what its suppliers would pay back. Its auditor called the U.S. part, which is most of it, a critical audit matter, because testing it took "a high degree of auditor judgment, subjectivity, and effort." It tested the controls, compared how often vehicles come back and what each repair costs with Ford's own history, and used specialists on the model ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/37996/000003799626000015/f-20251231.htm)). That does not mean that the number was wrong, only that it was hard to test.

</RealExample>

**3. Develop an auditor's point estimate or range.** The auditor builds an independent estimate and compares it to management's amount. A range must include only amounts that the evidence supports and that the auditor has evaluated as reasonable; a range so wide that it would accept almost any answer is not useful. The auditor does not have to build a new model. It can use a different method from management's, or use management's model with assumptions or data that the auditor develops independently, such as a discount rate drawn from market data on comparable companies. Either way, the result is the auditor's own amount, which is then compared with management's.

<MultipleChoice id="MCQ-AUD-00760">

The auditor of Grizzly Industries has a specialist replace the 12% discount rate in management's cash flow model for an investment's fair value with a 14% rate she develops from market data, then compare her value with management's. Which approach to auditing the estimate does this procedure represent?

- Obtaining evidence from events occurring up to the date of the auditor's report
  > This approach uses actual events after year-end, such as a sale of the investment, as evidence about the year-end amount. The specialist's work uses no later events.
- Testing how management made the accounting estimate
  > Testing management's process evaluates management's own method, assumptions, and data. Here the specialist substitutes her own assumption and produces a separate amount to compare.
- [o] Developing an auditor's point estimate to evaluate management's
  > An auditor's point estimate may use management's model with assumptions the auditor develops independently. The result is the auditor's own amount, compared with management's.
- Performing a retrospective review of the prior year's estimate
  > A retrospective review compares last year's estimate with how it turned out, to assess management's process and look for bias. It does not produce a current-year amount.

Under AICPA auditing standards (GAAS), the auditor responds to the risks in an estimate by obtaining evidence from events up to the report date, testing how management made the estimate, developing an auditor's point estimate or range, or a combination. The auditor's point estimate can come from a different model or from management's model run with the auditor's own assumptions or data. Because the specialist substituted an independently developed discount rate and computed a separate value, the procedure develops a point estimate. The auditor remains responsible for the conclusion when a specialist does the work.

```drawing
id: FIG-AUD-01160
# One changed input gives the auditor its own value
text: A table. Cash flows, Management: Its forecast; The auditor's specialist: The same forecast. Discount rate, Management: 12%; The auditor's specialist: 14%, from market data. Fair value, Management: Its estimate; The auditor's specialist: A lower one, to compare.
table | Management | The auditor's specialist
- Cash flows | Its forecast | The same forecast
- Discount rate | 12% | __14%, from market data__
- Fair value | Its estimate | A lower one, to compare
[phone]
table | Management | Specialist
- Cash flows | Its forecast | The same
- Rate | 12% | __14%__
- Fair value | Its estimate | A lower one
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00761">

Sloth Security estimates its allowance for credit losses with a model that applies historical loss rates, adjusted for its forecast of the regional unemployment rate, to its aged receivables. The auditor is testing how management made the estimate. Which of the following procedures addresses the reasonableness of a significant assumption?

- [o] Comparing the unemployment forecast with outside forecasts
  > The unemployment forecast is a significant assumption. Comparing it with independent forecasts tests whether it is reasonable and supported.
- Agreeing the aged receivables listing to the general ledger
  > This tests whether the data used in the model are complete and accurate, not whether an assumption is reasonable.
- Checking that the model's approach is acceptable under GAAP
  > This evaluates whether the method is appropriate for the framework, a separate part of testing management's process.
- Recalculating the allowance with management's own inputs
  > Recalculation checks that management applied its method correctly. It accepts the inputs, including the forecast, as given.

Testing how management made an estimate has three parts: whether the method is appropriate for the framework and applied consistently, whether the significant assumptions are reasonable and supported, and whether the data are relevant, complete, and accurate. The unemployment forecast is a significant assumption, so comparing it with outside forecasts tests its reasonableness. Agreeing the aging to the ledger tests the data, checking the model's approach tests the method, and recalculating confirms that management applied its own method and inputs correctly.

```drawing
id: FIG-AUD-01161
# The forecast is one of the three parts to test
text: Sloth's allowance: Method: Does the model fit?; Assumptions: Is the forecast reasonable?; Data: Is the aging right?.
tree
- Sloth's allowance
  - Method ;; Does the model fit?
  - Assumptions ;; __Is the forecast reasonable?__
  - Data ;; Is the aging right?
[phone]
table Part | What to ask
- Method | Does the model fit?
- Assumptions | __Is the forecast reasonable?__
- Data | Is the aging right?
```

</MultipleChoice>

### Example: Bear Co.'s Warranty Reserve {/* #example-bear-cos-warranty-reserve */}

<Picture name="receipts" />

Bear Co. records a warranty reserve of \$500,000. The auditor tests how management made it by tracing the claim rate (2% of units sold) to three years of claim records and recalculating the reserve. Using the same history and industry data, the auditor develops a range of \$480,000 to \$530,000. The auditor also reviews claims paid in January and February, which run at the expected pace. Management's \$500,000 falls inside the auditor's range and is supported by subsequent events, so the auditor concludes the estimate is reasonable.

```drawing
id: FIG-AUD-00299
# All three ways support Bear's $500,000
text: A line at Bear Co.'s warranty reserve of $500,000. The claims in January and February came in at the expected pace. The 2% claim rate and the math held up. The auditor's own range runs from $480,000 to $530,000, and $500,000 is inside it.
slide: aud/11.3/together
svg h=500
<path d="M751 374H1408" stroke="var(--tint)" stroke-width="60" /><path d="M751 344V404M1408 344V404" stroke="var(--green)" stroke-width="3" />
<path d="M1014 70V440" stroke="var(--text)" stroke-width="4" /><text x="1014" y="40" text-anchor="middle" font-weight="500">Bear's reserve: $500,000</text>
<text x="0" y="148">Later events</text><circle cx="1014" cy="134" r="15" fill="var(--green)" /><text x="1056" y="148">Claims at the expected pace</text>
<text x="0" y="268">Management's process</text><circle cx="1014" cy="254" r="15" fill="var(--green)" /><text x="1056" y="268">The 2% and the math hold up</text>
<text x="0" y="388">The auditor's own range</text><text x="751" y="460" text-anchor="middle">$480,000</text><text x="1408" y="460" text-anchor="middle">$530,000</text>
[phone]
svg h=690
<path d="M80 530H530" stroke="var(--tint)" stroke-width="60" /><path d="M80 500V560M530 500V560" stroke="var(--green)" stroke-width="3" />
<path d="M260 60V600" stroke="var(--text)" stroke-width="4" /><text x="260" y="36" text-anchor="middle" font-weight="500">Bear's reserve: $500,000</text>
<circle cx="260" cy="150" r="15" fill="var(--green)" /><text x="296" y="142">Later events:</text><text x="296" y="186">claims at the expected pace</text>
<circle cx="260" cy="310" r="15" fill="var(--green)" /><text x="296" y="302">Management's process:</text><text x="296" y="346">the 2% and the math hold up</text>
<text x="296" y="470">The auditor's own range</text><text x="80" y="620" text-anchor="middle">$480,000</text><text x="530" y="620" text-anchor="middle">$530,000</text>
```

### When Management's Amount Falls Outside the Range {/* #when-managements-amount-falls-outside-the-range */}

If management's estimate lies outside the auditor's range, the misstatement is at least the difference between management's amount and the **nearest end** of the range. Suppose Grizzly Industries records an allowance for credit losses of \$400,000 and the auditor's supported range is \$450,000 to \$520,000. The allowance is understated by at least \$50,000 (\$450,000 minus \$400,000), and that amount goes on the summary of misstatements as a judgmental misstatement.

```drawing
id: FIG-AUD-00300
# Grizzly's misstatement is measured to the nearest end
text: A line of amounts. Grizzly Industries' allowance is $400,000, and the auditor's range runs from $450,000 to $520,000. The nearest end is $50,000 away, which is the misstatement, at least. The far end is $120,000 away and does not count.
slide: aud/11.4/range/2
svg h=460
<path d="M60 170H1500" stroke="var(--text)" stroke-width="3" />
<path d="M700 142H1260" stroke="var(--tint)" stroke-width="54" /><path d="M700 115V170M1260 115V170" stroke="var(--green)" stroke-width="3" /><text x="980" y="76" text-anchor="middle" font-weight="500">The auditor's range</text>
<text x="700" y="226" text-anchor="middle">$450,000</text><text x="1260" y="226" text-anchor="middle">$520,000</text>
<path d="M300 115V170" stroke="var(--text)" stroke-width="3" /><circle cx="300" cy="170" r="11" fill="var(--text)" /><text x="300" y="76" text-anchor="middle" font-weight="500">Grizzly's allowance</text><text x="300" y="226" text-anchor="middle">$400,000</text>
<path d="M300 306H700M300 288V324M700 288V324" stroke="var(--green)" stroke-width="6" /><text x="736" y="321">At least $50,000 too low</text>
<path d="M300 406H1260M300 388V424M1260 388V424" stroke="var(--quiet)" stroke-width="4" /><text x="1296" y="421" class="ax">Not $120,000</text>
[phone]
svg h=520
<path d="M30 170H780" stroke="var(--text)" stroke-width="3" />
<path d="M360 142H710" stroke="var(--tint)" stroke-width="54" /><path d="M360 115V170M710 115V170" stroke="var(--green)" stroke-width="3" /><text x="535" y="76" text-anchor="middle" font-weight="500">The auditor's range</text>
<text x="360" y="226" text-anchor="middle">$450,000</text><text x="710" y="226" text-anchor="middle">$520,000</text>
<path d="M110 115V170" stroke="var(--text)" stroke-width="3" /><circle cx="110" cy="170" r="11" fill="var(--text)" /><text x="110" y="76" text-anchor="middle" font-weight="500">Grizzly</text><text x="110" y="226" text-anchor="middle">$400,000</text>
<path d="M110 306H360M110 288V324M360 288V324" stroke="var(--green)" stroke-width="6" /><text x="390" y="321">At least $50,000 too low</text>
<path d="M110 406H710M110 388V424M710 388V424" stroke="var(--quiet)" stroke-width="4" /><text x="410" y="470" text-anchor="middle" class="ax">Not the $120,000 to the far end</text>
```

<MultipleChoice id="MCQ-AUD-00762">

Panda Industries records a warranty reserve of \$620,000. The auditor develops a range of reasonable amounts for the reserve from \$520,000 to \$580,000. What amount, if any, should the auditor treat as a misstatement of the warranty reserve?

- \$0
  > This treats an overstated reserve as acceptable because it is conservative. An estimate outside the auditor's range is misstated whichever way it errs, and an overstated reserve can be released later to boost income.
- [o] \$40,000
  > Management's \$620,000 exceeds the top of the range, \$580,000, by \$40,000. That is the minimum misstatement the evidence supports.
- \$70,000
  > This measures from the midpoint of the range, \$550,000. Every amount in the range is reasonable, so the misstatement runs only to the nearest end.
- \$100,000
  > This measures from the far end of the range, \$520,000. Any amount from \$520,000 to \$580,000 is reasonable, so the auditor cannot claim an overstatement larger than the distance to \$580,000.

When management's estimate falls outside the auditor's range, the misstatement is at least the difference between management's amount and the nearest end of the range: \$620,000 - \$580,000 = \$40,000. The auditor records it on the summary of misstatements as a judgmental misstatement, here an overstatement of the reserve and of warranty expense. A reserve set above the range is also a possible indicator of management bias, which the auditor considers together with the entity's other estimates.

```drawing
id: FIG-AUD-01162
# The misstatement runs to the nearest end of the range
text: A line of amounts. The auditor's range runs from $520,000 to $580,000, and Panda's reserve is $620,000. It is $40,000 above the nearest end, so it is $40,000 too high.
svg h=340
<path d="M60 170H1500" stroke="var(--text)" stroke-width="3" />
<path d="M266 142H883" stroke="var(--tint)" stroke-width="54" /><path d="M266 115V170M883 115V170" stroke="var(--green)" stroke-width="3" />
<text x="574" y="76" text-anchor="middle" font-weight="500">The auditor's range</text>
<text x="266" y="226" text-anchor="middle">$520,000</text>
<text x="883" y="226" text-anchor="middle">$580,000</text>
<path d="M1294 115V170" stroke="var(--text)" stroke-width="3" /><circle cx="1294" cy="170" r="11" fill="var(--text)" />
<text x="1294" y="76" text-anchor="middle" font-weight="500">Panda's reserve</text>
<text x="1294" y="226" text-anchor="middle">$620,000</text>
<path d="M883 300H1294M883 282V318M1294 282V318" stroke="var(--green)" stroke-width="6" />
<text x="853" y="315" text-anchor="end">$40,000 too high</text>
[phone]
svg h=340
<path d="M10 170H810" stroke="var(--text)" stroke-width="3" />
<path d="M124 142H467" stroke="var(--tint)" stroke-width="54" /><path d="M124 115V170M467 115V170" stroke="var(--green)" stroke-width="3" />
<text x="295" y="76" text-anchor="middle" font-weight="500">The auditor's range</text>
<text x="124" y="226" text-anchor="middle">$520,000</text>
<text x="467" y="226" text-anchor="middle">$580,000</text>
<path d="M696 115V170" stroke="var(--text)" stroke-width="3" /><circle cx="696" cy="170" r="11" fill="var(--text)" />
<text x="696" y="76" text-anchor="middle" font-weight="500">Panda</text>
<text x="696" y="226" text-anchor="middle">$620,000</text>
<path d="M467 300H696M467 282V318M696 282V318" stroke="var(--green)" stroke-width="6" />
<text x="437" y="315" text-anchor="end">$40,000 too high</text>
```

</MultipleChoice>

### Using Events After Year-End {/* #using-events-after-year-end */}

<Picture name="unsold-skis" />

The first approach is often the most efficient, but it works only for some estimates. Events up to the date of the auditor's report are good evidence when they are expected to happen in that window and when they reflect conditions that existed at the balance sheet date. Collections of year-end receivables in January, sales of slow-moving inventory in February, and a lawsuit settled before the report date all qualify: each shows what the year-end amount should have been.

Two kinds of estimates get little help from this approach. One is an estimate whose outcome unfolds over many years, such as a pension obligation or a reserve for five-year warranties, because only a sliver of the outcome is known by the report date. The other is a fair value measurement. Fair value reflects market conditions on the measurement date, so a price change in February reflects new conditions, not evidence about December 31.

The auditor also asks whether a later event reflects a year-end condition or a new one. Suppose a customer of Bear Co. that owed \$80,000 at year-end, and was paying on time, files for bankruptcy in February after a fire destroys its only plant in January. The fire is a new condition, so it does not show that Bear's allowance was understated at December 31, although Bear may need to disclose the loss as a nonrecognized subsequent event. A customer that had been sliding toward bankruptcy all year would be a different matter: its failure would confirm a condition that existed at year-end.

```drawing
id: FIG-AUD-00301
# Two customers fail in February, for different reasons
text: Two pictures. In one, a fire in January is a new condition, so the allowance at December 31 stands and the notes may have to mention the loss. In the other, the customer had been sliding all year, so the allowance at December 31 was too low.
slide: aud/11.3/limits/2
buckets h=200
- ![burned] A fire in January
  - A new condition
  - The allowance at December 31 stands
  - The notes may have to mention it
- ![coins-down] Sliding all year
  - A condition at year-end
  - The allowance at December 31 was too low
```

<MultipleChoice id="MCQ-AUD-00763">

Panda Industries' auditor will date its report on Panda's Year 1 financial statements in March, Year 2. For which of the following estimates would evidence from events between year-end and the report date most likely be useful?

- The fair value of listed equity securities at December 31, Year 1
  > Fair value reflects market conditions on the measurement date. Price changes in Year 2 reflect new conditions, so they say little about the December 31 value, which the auditor tests against year-end prices.
- [o] A write-down of discontinued goods that sold in January, Year 2
  > The January sale prices show what the goods could be sold for at year-end, which is direct evidence of their net realizable value and of whether the write-down is large enough.
- The benefit obligation of Panda's defined benefit pension plan
  > A pension obligation plays out over decades, so events in the few months before the report date reveal almost nothing about the outcome.
- A reserve for five-year warranties on products sold in Year 1
  > Claims on five-year warranties arrive over five years, and only a sliver of them is known by the report date.

Evidence from events up to the date of the auditor's report is useful when the events are expected to occur in that window and reflect conditions that existed at the balance sheet date. Sales of the discontinued goods in January meet both tests. A pension obligation and a five-year warranty reserve play out over many years, so little of the outcome is known by March, and a fair value reflects conditions on the measurement date, so later price changes reflect new conditions.

```drawing
id: FIG-AUD-01163
# Only the goods have an answer before the report
text: A timeline. January: The goods sell. March: The auditor's report. Much later: Warranty claims and pensions are paid.
timeline 0..8 pad=0
- year gray 0..1.5 Year 1
- year gray 1.5..6 Year 2
- year gray 6..8 Later years
- 2.4 w=330 __January__ ;; The goods sell
- 4.4 w=330 March ;; The auditor's report
- 7 w=330 Much later ;; Warranty claims and pensions are paid
```

</MultipleChoice>

### When Management Has Not Addressed Estimation Uncertainty {/* #when-management-has-not-addressed-estimation-uncertainty */}

<Picture name="careless" />

Management is expected to understand how uncertain each estimate is and to deal with that uncertainty in two ways: by choosing a point estimate that suits the range of possible outcomes, and by disclosing the uncertainty when the framework calls for it. Sometimes the evidence shows it has done neither. A company might simply book the number its model produces, without asking how different the outcome could be, and say nothing about the uncertainty in its notes.

AICPA auditing standards (GAAS) tell the auditor what to do. First, the auditor **asks management** to do more: to perform further procedures to understand the uncertainty, to reconsider its point estimate, or to consider more disclosure, and then evaluates management's response. Second, only to the extent that the response still does not address the uncertainty, the auditor **develops its own point estimate or range**, where it can. Third, the auditor evaluates whether management's failure is a deficiency in internal control and, if so, communicates it as auditing standards require.

What the auditor's own work produces decides how any misstatement is measured. If the evidence supports a range, the misstatement runs to the nearest end of the range, as described above. If the evidence supports a **point estimate**, the whole difference between the auditor's point estimate and management's amount is a misstatement. If Bear Co. records a warranty reserve of \$300,000 and the evidence supports the auditor's point estimate of \$340,000, the reserve is understated by \$40,000.

<MultipleChoice id="MCQ-AUD-00764">

Grizzly Industries records its allowance for credit losses at the amount its model produces. The auditor finds that management did not consider any other outcome, although the auditor's work shows that losses on Grizzly's receivables could vary widely, and the notes say nothing about the uncertainty. Grizzly's receivables are its largest asset. What should the auditor do first?

- [o] Ask management to address the uncertainty and evaluate its response
  > When management has not taken appropriate steps to understand or address estimation uncertainty, the auditor first asks it to do so, by performing further procedures, reconsidering its point estimate, or considering more disclosure, and then evaluates the response.
- Develop an auditor's range and compare it with Grizzly's allowance
  > The auditor develops its own point estimate or range only to the extent that management's response to its request does not address the uncertainty. It asks management first.
- Communicate a significant deficiency to those charged with governance
  > The auditor evaluates whether management's failure is a deficiency in internal control, and how severe it is, but that evaluation does not replace asking management to address the uncertainty in the estimate.
- Qualify the opinion because the estimate lacks sufficient support
  > Nothing prevents the auditor from obtaining evidence, and management has not yet been asked to address the problem. A modified opinion is premature.

When the evidence shows that management has not taken appropriate steps to understand or address estimation uncertainty, AICPA auditing standards (GAAS) direct the auditor to ask management to perform further procedures to understand the uncertainty, reconsider its point estimate, or consider additional disclosure, and to evaluate the response. Only to the extent that the response does not address the uncertainty does the auditor develop its own point estimate or range. The auditor also evaluates whether a deficiency in internal control exists and, if so, communicates it as auditing standards require.

```drawing
id: FIG-AUD-01164
# Management gets the first chance to fix its estimate
text: Questions in order. Did management address the uncertainty? If yes: Evaluate its estimate. Does it do so once the auditor asks? If yes: Evaluate its response. At the end: Develop the auditor's own range.
fork
- Did management address the uncertainty? | Yes > Evaluate its estimate
- Does it do so __once the auditor asks__? | Yes > Evaluate its response
- (end) Develop the auditor's own range
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00765">

Polar Inc. estimates that its inventory obsolescence reserve could be \$150,000 to \$250,000 and records \$150,000. The auditor develops a point estimate of \$210,000, which the evidence supports. What amount should the auditor treat as a misstatement of the reserve?

- \$0
  > This accepts \$150,000 because it lies within management's own range. Management's range is not audit evidence; the auditor compares management's amount with the auditor's point estimate, which the evidence supports.
- \$50,000
  > This measures from the \$200,000 midpoint of management's range. The comparison is with the auditor's point estimate, \$210,000, which the evidence supports.
- [o] \$60,000
  > When the evidence supports the auditor's point estimate, the whole difference between that estimate and management's amount, \$210,000 - \$150,000, is a misstatement.
- \$100,000
  > This measures to the \$250,000 top of management's range. Management's range does not set the misstatement; the auditor's point estimate does.

When the audit evidence supports a point estimate, the difference between the auditor's point estimate and management's amount is a misstatement: \$210,000 - \$150,000 = \$60,000, an understatement of the reserve. The nearest-end rule applies only when the evidence supports a range. The \$60,000 goes on the summary of misstatements as a judgmental misstatement.

```drawing
id: FIG-AUD-01165
# With a point estimate, the whole gap is a misstatement
text: A line of amounts. Polar records $150,000. The auditor's point estimate is $210,000, so the reserve is $60,000 too low.
svg h=340
<path d="M60 170H1500" stroke="var(--text)" stroke-width="3" />
<path d="M214 115V170" stroke="var(--text)" stroke-width="3" /><circle cx="214" cy="170" r="11" fill="var(--text)" />
<path d="M831 115V170" stroke="var(--text)" stroke-width="3" /><circle cx="831" cy="170" r="11" fill="var(--text)" />
<text x="214" y="76" text-anchor="middle" font-weight="500">Polar's reserve</text>
<text x="831" y="76" text-anchor="middle" font-weight="500">The auditor's estimate</text>
<text x="214" y="226" text-anchor="middle">$150,000</text>
<text x="831" y="226" text-anchor="middle">$210,000</text>
<path d="M214 300H831M214 282V318M831 282V318" stroke="var(--green)" stroke-width="6" />
<text x="861" y="315" text-anchor="start">$60,000 too low</text>
[phone]
svg h=340
<path d="M10 170H810" stroke="var(--text)" stroke-width="3" />
<path d="M96 115V170" stroke="var(--text)" stroke-width="3" /><circle cx="96" cy="170" r="11" fill="var(--text)" />
<path d="M439 115V170" stroke="var(--text)" stroke-width="3" /><circle cx="439" cy="170" r="11" fill="var(--text)" />
<text x="96" y="76" text-anchor="middle" font-weight="500">Polar</text>
<text x="439" y="76" text-anchor="middle" font-weight="500">The auditor</text>
<text x="96" y="226" text-anchor="middle">$150,000</text>
<text x="439" y="226" text-anchor="middle">$210,000</text>
<path d="M96 300H439M96 282V318M439 282V318" stroke="var(--green)" stroke-width="6" />
<text x="469" y="315" text-anchor="start">$60,000 too low</text>
```

</MultipleChoice>

---

## Contradictory Evidence and Specialists {/* #contradictory-evidence-and-specialists */}

The auditor evaluates all the evidence, not just the evidence that supports management. If Polar Inc.'s impairment model assumes 10% annual sales growth, but the board minutes discuss losing the company's largest customer, the minutes contradict a significant assumption. The auditor must resolve that conflict before accepting the estimate, often by asking management to revise the model and then testing the revision.

<RealExample logos="kpmg" title="A bargain price that the auditor had to question">

<Picture name="oil-pump" />

Sometimes the evidence that disagrees is a price. Miller Energy bought oil and gas properties in Alaska for less than \$5 million, and then reported that they were worth about half a billion dollars. A bargain can happen, but an auditor needs an answer for a gap that wide. In 2017, the SEC said that the company had [reported "grossly overstated values for key oil and gas assets"](https://www.sec.gov/news/press-release/2017-142), and its auditor, KPMG, paid more than \$6.2 million to settle, without admitting or denying the findings.

</RealExample>

Complex estimates often involve specialists. When **management** uses a specialist, such as an actuary for pension obligations or an appraiser for real estate, the auditor evaluates the specialist's competence, capabilities, and objectivity, obtains an understanding of the work, and evaluates whether it is appropriate evidence for the assertion. When the **auditor** needs specialized skill to evaluate the estimate, the auditor may engage an auditor's specialist and remains responsible for the conclusion. The [Using the Work of Others](../audit-evidence-and-procedures/using-the-work-of-others.md) chapter covers both situations.

<MultipleChoice id="MCQ-AUD-00766">

Polar Inc. engages an outside actuary to measure its pension benefit obligation, and the auditor plans to use the actuary's report as audit evidence about that obligation. What must the auditor do with respect to the actuary?

- Accept the actuary's report as given, since actuaries are licensed experts
  > A credential does not make the work appropriate evidence. The auditor still evaluates the specialist and the work before relying on it.
- [o] Evaluate the actuary's competence, capabilities, and objectivity
  > When management uses a specialist whose work the auditor will use as evidence, the auditor evaluates the specialist's competence, capabilities, and objectivity.
- Refer to the actuary in the auditor's report to share responsibility
  > The auditor's report does not divide responsibility with management's specialist. The auditor alone is responsible for the opinion.
- Redo the actuary's work using an auditor's specialist instead
  > The auditor may engage its own specialist when it needs specialized skill to evaluate the work, but it is not required to redo management's specialist's work.

When management uses a specialist, such as an actuary for pension obligations, the auditor evaluates the specialist's competence, capabilities, and objectivity, obtains an understanding of the specialist's work, and evaluates whether that work is appropriate evidence for the relevant assertion. If the auditor needs specialized skill to evaluate the estimate, it may engage an auditor's specialist, but it remains responsible for the conclusion.

</MultipleChoice>

---

## Indicators of Management Bias {/* #indicators-of-management-bias */}

<Picture name="tilted-scale" />

**Management bias** is a lack of neutrality in preparing information. It can exist in an estimate that still falls within a reasonable range, so the auditor looks for patterns across estimates and across years rather than judging each number alone. Common indicators include:

- Changing a method or assumption when circumstances have not changed
- Choosing assumptions that consistently sit at the end of the range that favors management's goals
- Assumptions that are inconsistent with each other, with market data, or with management's own plans
- Estimates that move in a way that smooths earnings or helps the entity meet a target, such as building reserves in a good year and releasing them in a bad one

The last indicator is easier to see over a few years. Suppose that Kermode Corp. earns \$150,000, \$100,000, and \$80,000 in three years. In the first year, it adds \$40,000 more to a reserve than it needs. It then releases \$10,000 in the second year and \$30,000 in the third:

```drawing
id: FIG-AUD-00302
# An extra reserve turns three different years into a flat line
text: Three pairs of columns. Kermode Corp. earned $150,000, $100,000, and $80,000. It added $40,000 to a reserve in Year 1 and released $10,000 in Year 2 and $30,000 in Year 3, so it reported $110,000 every year.
slide: aud/11.4/over/4
columns h=360 $
- (legend) gray What it earned
- (legend) green What it reported
- Year 1 // Adds $40,000 | 150,000 | 110,000
- Year 2 // Releases $10,000 | 100,000 | 110,000
- Year 3 // Releases $30,000 | 80,000 | 110,000
[phone]
table Kermode Corp. | Earned | Reported
- Year 1: adds $40,000 | $150,000 | $110,000
- Year 2: releases $10,000 | $100,000 | $110,000
- Year 3: releases $30,000 | $80,000 | $110,000
```

<Picture name="walnuts" />

A pattern can also run through the quarters. The [SEC's complaint](https://sec.gov/litigation/complaints/2014/comp-pr2014-4-diamond.pdf) of January 2014 said that in February 2010, while Diamond Foods was closing a quarter, it cut its estimate of what its walnuts would cost from 82 to 72 cents a pound, when other buyers were paying about 87 cents. It reported earnings of \$0.48 a share, and analysts had expected \$0.47. The next year, it met or beat the analysts' number every quarter. The SEC called it fraud, and the company paid \$5 million to settle, without admitting or denying the allegations.

<RealExample logos="microsoft" title="Reserves that nothing backed up">

A reserve can also be too large. In June 2002, the [SEC found](https://www.sec.gov/litigation/admin/34-46017) that at the end of the periods from fiscal 1995 to fiscal 1998, Microsoft had kept between about \$200 million and \$900 million in reserves without proper support, and had not disclosed them. They "were not determined from factually based formulas, analysis or statistics." Adding to a reserve is an expense, so reserves like these make profit look lower than it is. The SEC did not say that Microsoft used them to smooth its earnings, but an auditor sees the danger: an amount that nobody needs can be let out in a later year that does. Microsoft settled without admitting or denying the findings.

</RealExample>

Indicators of possible bias do not, by themselves, make an estimate misstated. They do affect the auditor's risk assessment and the evaluation of whether the financial statements as a whole are free of material misstatement. If the bias appears intentional, the auditor considers whether it amounts to fraud.

Suppose that Polar Inc.'s auditor has a range for each of four estimates and that overall materiality is \$100,000. Polar records \$200,000 for credit losses (auditor's range \$200,000 to \$260,000), \$310,000 for warranties (range \$300,000 to \$380,000), \$145,000 for slow-moving inventory (range \$140,000 to \$200,000), and \$790,000 for an investment (range \$700,000 to \$800,000). Every one of management's amounts is inside its range, so none is a misstatement. But all four sit near the end that raises profit: the low end for the three reserves, since a smaller reserve means a smaller expense, and the high end for the investment, since a higher value means a gain. Together, they are \$125,000 away from the middles of the ranges, which is more than materiality:

```drawing
id: FIG-AUD-00303
# All four of Polar's estimates lean toward a higher profit
text: Four ranges, each with management's amount inside it and near the end that raises profit. Credit losses are recorded at $200,000 in a $200,000 to $260,000 range ($30,000 from the middle), warranties at $310,000 in a $300,000 to $380,000 range ($30,000 from the middle), slow-moving inventory at $145,000 in a $140,000 to $200,000 range ($25,000 from the middle), and an investment at $790,000 in a $700,000 to $800,000 range ($40,000 from the middle). The total is $125,000.
slide: aud/11.4/four/3
svg h=620
<path d="M800 60V510" stroke="var(--quiet)" stroke-width="3" /><text x="800" y="36" text-anchor="middle">Middle of the range</text><text x="1660" y="36" text-anchor="end">From the middle</text>
<text x="0" y="123" font-weight="500">Credit losses</text><text class="ax" x="476" y="123" text-anchor="end">$200,000</text><path d="M500 110H1100" stroke="var(--line)" stroke-width="26" /><circle cx="500" cy="110" r="14" fill="var(--green)" /><text class="ax" x="1124" y="123">$260,000</text><text x="1660" y="123" text-anchor="end">$30,000</text>
<text x="0" y="243" font-weight="500">Warranties</text><text class="ax" x="476" y="243" text-anchor="end">$300,000</text><path d="M500 230H1100" stroke="var(--line)" stroke-width="26" /><circle cx="575" cy="230" r="14" fill="var(--green)" /><text class="ax" x="1124" y="243">$380,000</text><text x="1660" y="243" text-anchor="end">$30,000</text>
<text x="0" y="363" font-weight="500">Slow inventory</text><text class="ax" x="476" y="363" text-anchor="end">$140,000</text><path d="M500 350H1100" stroke="var(--line)" stroke-width="26" /><circle cx="550" cy="350" r="14" fill="var(--green)" /><text class="ax" x="1124" y="363">$200,000</text><text x="1660" y="363" text-anchor="end">$25,000</text>
<text x="0" y="483" font-weight="500">An investment</text><text class="ax" x="476" y="483" text-anchor="end">$700,000</text><path d="M500 470H1100" stroke="var(--line)" stroke-width="26" /><circle cx="1040" cy="470" r="14" fill="var(--green)" /><text class="ax" x="1124" y="483">$800,000</text><text x="1660" y="483" text-anchor="end">$40,000</text>
<circle cx="515" cy="580" r="14" fill="var(--green)" /><text x="545" y="594">Management's amount</text><text x="1660" y="594" text-anchor="end" font-weight="500">$125,000 in all</text>
[phone]
svg h=890
<path d="M410 60V750" stroke="var(--quiet)" stroke-width="3" /><text x="410" y="36" text-anchor="middle">Middle of the range</text>
<text x="60" y="110" font-weight="500">Credit losses</text><text x="760" y="110" text-anchor="end">$30,000 away</text><path d="M60 148H760" stroke="var(--line)" stroke-width="26" /><circle cx="60" cy="148" r="14" fill="var(--green)" /><text class="ax" x="60" y="206">$200,000</text><text class="ax" x="760" y="206" text-anchor="end">$260,000</text>
<text x="60" y="290" font-weight="500">Warranties</text><text x="760" y="290" text-anchor="end">$30,000 away</text><path d="M60 328H760" stroke="var(--line)" stroke-width="26" /><circle cx="148" cy="328" r="14" fill="var(--green)" /><text class="ax" x="60" y="386">$300,000</text><text class="ax" x="760" y="386" text-anchor="end">$380,000</text>
<text x="60" y="470" font-weight="500">Slow inventory</text><text x="760" y="470" text-anchor="end">$25,000 away</text><path d="M60 508H760" stroke="var(--line)" stroke-width="26" /><circle cx="118" cy="508" r="14" fill="var(--green)" /><text class="ax" x="60" y="566">$140,000</text><text class="ax" x="760" y="566" text-anchor="end">$200,000</text>
<text x="60" y="650" font-weight="500">An investment</text><text x="760" y="650" text-anchor="end">$40,000 away</text><path d="M60 688H760" stroke="var(--line)" stroke-width="26" /><circle cx="690" cy="688" r="14" fill="var(--green)" /><text class="ax" x="60" y="746">$700,000</text><text class="ax" x="760" y="746" text-anchor="end">$800,000</text>
<circle cx="80" cy="850" r="14" fill="var(--green)" /><text x="110" y="864">Management's amount</text>
```

:::warning[Exam Trap]

Each estimate can look reasonable on its own while the pattern tells a different story. If management picks the most favorable reasonable amount for the warranty reserve, the inventory reserve, and the credit loss allowance, the combined effect may be a material misstatement even though no single estimate falls outside its range.

:::

<MultipleChoice id="MCQ-AUD-00767">

The auditor of Panda Industries is evaluating Panda's significant accounting estimates for Year 2. Which of the following is most likely an indicator of possible management bias?

- [o] A change in a key assumption, with no change in circumstances, that raises income
  > Changing an assumption when nothing has changed, in a direction that helps reported results, is a classic sign that the estimate is being shaded rather than measured neutrally.
- An estimate close to the midpoint of the auditor's range of reasonable amounts
  > An amount near the middle of a range the auditor has evaluated as reasonable is consistent with a neutral estimate. It does not lean toward either end.
- A Year 1 estimate that differed from the outcome because of an unforeseeable flood
  > The retrospective review looks for patterns of bias, not for the effects of events management could not have known about when it made the estimate.
- Management's use of an actuary to measure its pension benefit obligation
  > Using a management's specialist for a complex estimate is common and appropriate. The auditor evaluates the specialist's work, but using one is not a sign of bias.

Management bias is a lack of neutrality in preparing information. Indicators include changing a method or assumption when circumstances have not changed, choosing assumptions that consistently favor management's goals, assumptions that are inconsistent with each other or with market data, and estimates that smooth earnings or help meet a target. A difference between a prior estimate and its outcome is not bias when it results from information that was not available at the time. Indicators of bias do not by themselves make an estimate misstated, but they affect the auditor's risk assessment and the evaluation of the statements as a whole.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00768">

The auditor of Panda Industries evaluates three of Panda's Year 2 estimates: the warranty reserve, the inventory obsolescence reserve, and the allowance for credit losses. Each falls within the auditor's range of reasonable amounts, but each sits at the end of its range that increases income. What should the auditor do?

- Accept all three, since each lies within the auditor's range
  > Each estimate can look reasonable on its own while the pattern tells a different story. Consistently favorable choices are an indicator of possible bias.
- Record each one's distance from its midpoint as a misstatement
  > An amount inside the auditor's range is not misstated. The distance from a midpoint is not a misstatement on its own.
- [o] Assess the combined effect on the statements as a whole
  > Indicators of bias do not make any single estimate misstated, but the combined effect of several favorable choices may cause a material misstatement of the statements as a whole.
- Conclude that the bias is fraud and withdraw from the audit
  > Indicators of bias do not by themselves show fraud. If the bias appears intentional, the auditor considers whether it amounts to fraud, but it does not jump to that conclusion.

Management bias can exist in estimates that each fall within a reasonable range, so the auditor looks at patterns across estimates and years. Choosing the most favorable reasonable amount for several estimates is an indicator of possible bias. It does not make any one estimate misstated, but the auditor considers it in assessing risk and in evaluating whether the financial statements as a whole are free of material misstatement, because the combined effect may be material.

</MultipleChoice>

---

## Concluding on Estimates {/* #concluding-on-estimates */}

<Picture name="letter-desk" />

At the end, the auditor decides whether each significant estimate and its related disclosures are **reasonable** in the context of the framework or are **misstated**. Disclosures matter as much as the amount: when estimation uncertainty is high, the framework often requires disclosure of the assumptions used and how sensitive the amount is to them. For estimates with lower risk and complexity, less evidence is needed to reach this conclusion, but the auditor still needs enough to support it. The auditor also obtains **written representations** from management that the methods, significant assumptions, and data used in making the estimates are appropriate.

Two kinds of estimates get their own chapters. Loss contingencies from litigation, claims, and assessments are covered in [Litigation, Claims, and Assessments](./litigation-claims-and-assessments.md), and the fair value of investments in securities is covered in [Auditing Cash and Investments](./auditing-cash-and-investments.md).

<MultipleChoice id="MCQ-AUD-00769">

Near the end of the audit of Bear Co., the auditor requests written representations from management about Bear's accounting estimates, including its warranty reserve and its allowance for credit losses. Which of the following does the auditor ask management to represent?

- That each estimate equals the auditor's own point estimate
  > The estimates are management's. The auditor's point estimate is a separate amount the auditor uses to evaluate them, not something management represents.
- That no estimate will change by a material amount next year
  > Estimates are uncertain by nature, and management cannot represent how they will turn out. The representation concerns how they were made.
- That the auditor selected the significant assumptions used
  > Management, not the auditor, selects the methods, assumptions, and data for its estimates and is responsible for them.
- [o] That the methods, assumptions, and data are appropriate
  > AICPA auditing standards (GAAS) require written representations that the methods, significant assumptions, and data used in making the estimates are appropriate.

To conclude on estimates, the auditor decides whether each significant estimate and its related disclosures are reasonable or misstated. It also obtains written representations from management that the methods, significant assumptions, and data used in making the estimates are appropriate under the framework. Those representations support, but do not replace, the evidence the auditor obtains about the estimates.

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00770">

Planning its Year 2 audit of Bear Co., the auditor compares Bear's December 31, Year 1, warranty reserve of \$400,000 with the claims later paid on the products the reserve covered, which totaled \$460,000. Bear's Year 1 statements received an unmodified opinion. What is the main purpose of this comparison?

- [o] To evaluate Bear's estimation process and look for signs of bias
  > A retrospective review shows how reliable management's process has been and whether its estimates lean in one direction, which informs the auditor's assessment of risk for the current estimates.
- To restate Bear's Year 1 statements for the \$60,000 the reserve fell short
  > A difference between an estimate and its outcome is not an error when the estimate was reasonable with the information available at the time. The review does not second-guess those judgments.
- To set Bear's Year 2 reserve by adding the \$60,000 shortfall to it
  > Management, not the auditor, makes Bear's estimates, and the Year 2 reserve depends on the claims expected on all products still under warranty at December 31, Year 2, not on last year's shortfall.
- To decide whether last year's opinion on Bear should be withdrawn
  > The review is a risk assessment procedure for the current audit. A difference that arose from information that was not available at the time does not call the prior opinion into question.

As part of risk assessment, the auditor performs a retrospective review, comparing prior-year estimates with how they actually turned out. The point is not to second-guess judgments made with the information available at the time, but to learn how reliable management's process is and to spot a pattern of bias. Here the reserve fell short by \$60,000, which the auditor weighs, together with the results for other years and other estimates, in assessing the risk in Bear's current warranty reserve.

```drawing
id: FIG-AUD-01166
# The reserve covered all but $60,000 of the claims
text: A bar. Claims later paid: $460,000: $400,000 (reserved at December 31, Year 1) and $60,000 (short).
stack max=460000 Claims later paid: $460,000
- gray 400000 $400,000 ;; Reserved at December 31, Year 1
- green 60000 $60,000 ;; Short
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00771">

For three of Grizzly Industries' Year 2 estimates, the auditor develops a range of reasonable amounts, with no amount in a range more likely than another:

| Estimate | Grizzly's amount | Auditor's range |
|---|---:|---:|
| Warranty reserve | \$300,000 | \$320,000 to \$380,000 |
| Inventory obsolescence reserve | 150,000 | 145,000 to 185,000 |
| Allowance for credit losses | 210,000 | 205,000 to 265,000 |

Each of Grizzly's amounts lies near or beyond the end of the auditor's range that increases income. What total amount should the auditor record on the summary of misstatements for these three estimates?

- \$0
  > This treats differences in judgment as something other than misstatements. The warranty reserve lies outside the auditor's range, so the difference to the nearest end is a judgmental misstatement.
- [o] \$20,000
  > Only the warranty reserve lies outside its range, and its misstatement runs to the nearest end: \$320,000 - \$300,000. The other two amounts are within their ranges.
- \$50,000
  > This measures the warranty reserve from the \$350,000 midpoint of its range. Every amount in the range is reasonable, so the misstatement runs only to the nearest end.
- \$90,000
  > This adds each estimate's distance from the midpoint of its range. Amounts within a range are not misstated, and the warranty reserve is misstated only to the nearest end.

When management's amount falls outside the auditor's range, the misstatement is at least the difference to the nearest end of the range. Only the warranty reserve is outside its range, so the auditor records \$320,000 - \$300,000 = \$20,000 as a judgmental misstatement. The obsolescence reserve and the allowance are within their ranges and are not misstated on their own. All three lean toward higher income, though, an indicator of possible management bias, so the auditor also considers whether their combined effect causes the statements as a whole to be materially misstated.

```drawing
id: FIG-AUD-01167
# One estimate is out of range, and all three lean low
text: Three ranges with Grizzly's amount on each. The warranty reserve is $20,000 below its range. The obsolescence reserve and the allowance are inside their ranges, each close to the low end.
svg h=410
<text x="0" y="76" text-anchor="start" font-weight="500">Warranty reserve</text>
<path d="M470 90H1290" stroke="var(--text)" stroke-width="3" />
<path d="M1072 62H1273" stroke="var(--tint)" stroke-width="54" /><path d="M1072 35V90M1273 35V90" stroke="var(--green)" stroke-width="3" />
<path d="M1006 35V90" stroke="var(--text)" stroke-width="3" /><circle cx="1006" cy="90" r="11" fill="var(--text)" />
<text x="1330" y="76" text-anchor="start">$20,000 below</text>
<text x="0" y="226" text-anchor="start" font-weight="500">Obsolescence reserve</text>
<path d="M470 240H1290" stroke="var(--text)" stroke-width="3" />
<path d="M487 212H621" stroke="var(--tint)" stroke-width="54" /><path d="M487 185V240M621 185V240" stroke="var(--green)" stroke-width="3" />
<path d="M503 185V240" stroke="var(--text)" stroke-width="3" /><circle cx="503" cy="240" r="11" fill="var(--text)" />
<text x="1330" y="226" text-anchor="start" class="ax">Inside</text>
<text x="0" y="376" text-anchor="start" font-weight="500">Allowance</text>
<path d="M470 390H1290" stroke="var(--text)" stroke-width="3" />
<path d="M688 362H888" stroke="var(--tint)" stroke-width="54" /><path d="M688 335V390M888 335V390" stroke="var(--green)" stroke-width="3" />
<path d="M704 335V390" stroke="var(--text)" stroke-width="3" /><circle cx="704" cy="390" r="11" fill="var(--text)" />
<text x="1330" y="376" text-anchor="start" class="ax">Inside</text>
small The dot is Grizzly's amount, and the band is the auditor's range.
[phone]
svg h=560
<text x="0" y="50" text-anchor="start" font-weight="500">Warranty reserve</text>
<text x="780" y="50" text-anchor="end">$20,000 below</text>
<path d="M20 140H780" stroke="var(--text)" stroke-width="3" />
<path d="M578 112H764" stroke="var(--tint)" stroke-width="54" /><path d="M578 85V140M764 85V140" stroke="var(--green)" stroke-width="3" />
<path d="M516 85V140" stroke="var(--text)" stroke-width="3" /><circle cx="516" cy="140" r="11" fill="var(--text)" />
<text x="0" y="250" text-anchor="start" font-weight="500">Obsolescence reserve</text>
<text x="780" y="250" text-anchor="end" class="ax">Inside</text>
<path d="M20 340H780" stroke="var(--text)" stroke-width="3" />
<path d="M36 312H160" stroke="var(--tint)" stroke-width="54" /><path d="M36 285V340M160 285V340" stroke="var(--green)" stroke-width="3" />
<path d="M51 285V340" stroke="var(--text)" stroke-width="3" /><circle cx="51" cy="340" r="11" fill="var(--text)" />
<text x="0" y="450" text-anchor="start" font-weight="500">Allowance</text>
<text x="780" y="450" text-anchor="end" class="ax">Inside</text>
<path d="M20 540H780" stroke="var(--text)" stroke-width="3" />
<path d="M222 512H408" stroke="var(--tint)" stroke-width="54" /><path d="M222 485V540M408 485V540" stroke="var(--green)" stroke-width="3" />
<path d="M237 485V540" stroke="var(--text)" stroke-width="3" /><circle cx="237" cy="540" r="11" fill="var(--text)" />
small The dot is Grizzly's amount, and the band is the auditor's range.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00772">

Kodiak Corp.'s impairment test for a factory assumes 8% annual sales growth, taken from its board-approved budget. The auditor reads in the board's minutes that the largest customer for the factory's products will stop buying them next year. What should the auditor do?

- Accept the growth assumption, since it comes from the approved budget
  > An approved budget is not evidence that an assumption is reasonable when other evidence contradicts it. The auditor evaluates all the evidence, not only the evidence that supports management.
- Rely on management's written representation that the assumption is reasonable
  > Written representations support other evidence but do not replace it, and they cannot resolve a conflict with the board's own minutes.
- Add an emphasis-of-matter paragraph about the loss of the customer
  > An emphasis-of-matter paragraph draws attention to a matter already properly presented in the statements. It does not settle whether the estimate is reasonable.
- [o] Resolve the conflict with the growth assumption before accepting it
  > The minutes contradict a significant assumption. The auditor must resolve the conflict, often by asking management to revise the model and then testing the revision.

The auditor evaluates all the evidence, including evidence that contradicts management's assumptions. The minutes show that the factory will lose its largest customer, which contradicts the 8% growth assumption. Before accepting the impairment estimate, the auditor resolves the conflict, typically by asking management to revise its projections and then testing the revised model. If management will not revise an unreasonable assumption, the auditor evaluates the resulting misstatement.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00773">

Bear Co. measures an investment at \$4,600,000 with unobservable inputs. The auditor's range of reasonable amounts is \$4,500,000 to \$5,100,000. Bear's notes omit the valuation technique and significant assumptions, which the framework requires Bear to disclose. What should the auditor conclude?

- The estimate and its related disclosures are both reasonable
  > The amount falls within the auditor's range, but the auditor concludes on the estimate and its related disclosures together, and a required disclosure is missing.
- The amount is understated by \$200,000, the distance to the range's midpoint
  > Any amount within the auditor's range is reasonable, so an amount inside the range is not misstated. The distance to the midpoint is not a misstatement.
- [o] The amount is reasonable, but the omitted disclosure is a misstatement
  > Management's amount falls within the auditor's range, so it is reasonable. Leaving out a disclosure the framework requires is itself a misstatement.
- The auditor cannot conclude, so a disclaimer of opinion is required
  > Nothing limits the auditor's evidence: it has a supported range and has identified the omission. A disclaimer is for a pervasive inability to obtain evidence.

At the end of the audit, the auditor decides whether each significant estimate and its related disclosures are reasonable or misstated. Bear's \$4,600,000 lies within the auditor's range of \$4,500,000 to \$5,100,000, so the amount is reasonable. When estimation uncertainty is high, though, the framework often requires disclosure of the methods and significant assumptions, and Bear's notes omit them. The omission is a misstatement, which the auditor asks Bear to correct and, if Bear does not, evaluates for its effect on the opinion.

```drawing
id: FIG-AUD-01168
# The amount passes, and the note does not
text: Questions in order. Is $4,600,000 within the auditor's range? ($4,500,000 to $5,100,000). If no: The amount is misstated. Do the notes disclose the technique and assumptions? If no: The disclosure is misstated. At the end: Reasonable.
fork
- Is $4,600,000 within the auditor's range? ;; $4,500,000 to $5,100,000 | No > The amount is misstated
- Do the notes disclose the technique and assumptions? | No > __The disclosure is misstated__
- (end) Reasonable
```

</MultipleChoice>
