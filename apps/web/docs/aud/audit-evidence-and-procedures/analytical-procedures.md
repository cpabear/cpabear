---
uid: aud-analytical-procedures
description: "Analytical procedures in planning, as substantive tests, and in the overall review: when each is required. Free AUD chapter with practice questions."
---

# Analytical Procedures

<Picture name="sidewalk" />

**Analytical procedures** evaluate financial information by studying **plausible relationships** among financial and nonfinancial data. The auditor builds an expectation of what an amount or ratio should be and compares it with what was recorded; a large unexplained difference points to a possible misstatement. Few tools are as versatile. Analytical procedures are required when planning the audit, optional as substantive evidence, and required again at the end. This chapter covers the types of analytical procedures, when each use is required under AICPA auditing standards (GAAS) and PCAOB standards, the step-by-step process for a substantive analytical procedure with a worked example, and the final overall review.

---

## Types of Analytical Procedures {/* #types-of-analytical-procedures */}

| Type | What the Auditor Does | Typical Precision |
|---|---|---|
| **Trend analysis** | Compares the current balance with prior periods | Lowest |
| **Ratio analysis** | Compares ratios (gross margin, receivables turnover) with prior periods, budgets, or the industry | Low to moderate |
| **Reasonableness test** | Builds an independent estimate from operating data (headcount × average pay, units × price) | Moderate to high |
| **Regression analysis** | Uses a statistical model of the relationship between the account and one or more drivers | Highest |

Precision is how close the expectation is likely to be to the correct amount. A more precise expectation can detect smaller misstatements, so it provides more assurance.

```drawing
id: FIG-AUD-00189
# How close is each expectation likely to be?
text: Four bars around the right amount. A trend, such as last year's amount, has the widest bar and is the least precise. Then come a ratio, a reasonableness test such as units times price, and a regression, whose narrow bar makes it the most precise.
slide: aud/8.4/number/3
svg h=530
<text x="0" y="44">Trend</text><text x="0" y="86" class="ax">Last year's amount</text><bar x="640" y="16" width="1000" class="gray" />
<text x="0" y="162">Ratio</text><text x="0" y="204" class="ax">Such as gross margin</text><bar x="780" y="134" width="720" class="gray" />
<text x="0" y="280">Reasonableness test</text><text x="0" y="322" class="ax">Units times price</text><bar x="960" y="252" width="360" class="gray" />
<text x="0" y="398">Regression</text><text x="0" y="440" class="ax">A statistical model</text><bar x="1050" y="370" width="180" class="green" />
<path d="M1140 0V466" stroke="var(--text)" stroke-width="4" /><text x="1140" y="516" text-anchor="middle">The right amount</text>
[phone]
svg h=470
<text x="0" y="46">Trend</text><bar x="360" y="16" width="400" class="gray" />
<text x="0" y="146">Ratio</text><bar x="416" y="116" width="288" class="gray" />
<text x="0" y="246">Reasonableness test</text><bar x="488" y="216" width="144" class="gray" />
<text x="0" y="346">Regression</text><bar x="524" y="316" width="72" class="green" />
<path d="M560 0V400" stroke="var(--text)" stroke-width="4" /><text x="560" y="448" text-anchor="middle">The right amount</text>
```

### Ratios That Point to Misstatements {/* #ratios-that-point-to-misstatements */}

Ratio analysis pays off when the auditor knows which way a misstatement would push a ratio. Two ratios do much of the work for receivables and inventory, and a third, gross margin, helps with sales.

<Picture name="dusty-coats" />

**Days' sales in receivables** is year-end accounts receivable divided by average daily credit sales (credit sales divided by 365). Fictitious credit sales and accounts that will never be collected both swell receivables relative to sales, so the ratio rises. A rise with no change in credit terms or customers points the auditor toward the **existence** and **valuation** of receivables and the **occurrence** of revenue.

**Inventory turnover** is cost of goods sold divided by average inventory. Obsolete goods that should have been written down, or quantities overstated in the count, swell inventory without adding to cost of goods sold, so turnover falls. A fall points toward the **valuation** and **existence** of inventory.

**Gross margin** is gross profit divided by sales, and it can move either way. A made-up sale adds revenue with no cost of goods sold, because no goods left the building, so the margin rises. Say that a real sale of \$200 costs \$120, a margin of 40%. Add a made-up sale of \$200 with no cost, and sales of \$400 carry only \$120 of cost, a margin of 70%. A margin that falls while the rest of the industry holds steady points toward the **valuation** of inventory and the **cutoff** of revenue. When prices and costs have not changed, a margin that moves needs a reason.

| If this happened | Days' sales in receivables | Inventory turnover | Assertion |
|---|---|---|---|
| Credit sales that never took place | Up | No change | Occurrence of revenue, existence of receivables |
| Customers who cannot pay, with no allowance for them | Up | No change | Valuation of receivables |
| Obsolete goods, not written down | No change | Down | Valuation of inventory |
| Goods counted twice | No change | Down | Existence of inventory |

**Example:** Kodiak Corp.'s credit terms and customers did not change in Year 2.

| Item | Year 1 | Year 2 |
|---|---:|---:|
| Credit sales | \$7,300,000 | \$8,030,000 |
| Average daily credit sales (credit sales divided by 365) | 20,000 | 22,000 |
| Year-end accounts receivable | 600,000 | 990,000 |
| Days' sales in receivables | 30 days | 45 days |

Customers are taking half again as long to pay, or some of the receivables are not real. The auditor plans more work on the existence of receivables, such as confirmations, on the allowance for credit losses, and on the cutoff and occurrence of revenue.

<RealExample logos="sunbeam" title="Receivables that grew faster than sales">

Sunbeam, which made blenders, toasters, and grills, reported net earnings of \$109 million for 1997, after a loss the year before. Anyone who read its [annual report](https://www.sec.gov/Archives/edgar/data/3662/0000950170-98-000413.txt) could have worked out these growth rates, which are our arithmetic:

```drawing
id: FIG-AUD-00190
# What grew faster than Sunbeam's sales in 1997?
text: Growth at Sunbeam in 1997, worked out from its annual report. Sales grew 19%, receivables grew 38%, and inventories grew 58%.
slide: aud/8.6/hook/2
columns h=320 % lines=1
- gray Sales | 19%
- green Receivables | 38%
- green Inventories | 58%
```

Receivables grew about twice as fast as sales, and inventories about three times as fast. Days' sales in receivables went from 79 to 92, and although Sunbeam reported a profit, its operations used about \$8 million of cash. The company put the higher receivables down to "increased sales in 1997." In November 1998 it [restated the year](https://www.sec.gov/Archives/edgar/data/3662/0000950170-98-002145.txt), and net earnings fell to \$38 million. The ratios did not prove that anything was wrong. They showed where to look.

</RealExample>

<MultipleChoice id="MCQ-AUD-00524">

Grizzly Inc.'s credit sales were \$3,650,000 in Year 1 and \$4,380,000 in Year 2. Its receivables at December 31 were \$300,000 in Year 1 and \$600,000 in Year 2. Using year-end receivables and a 365-day year, what is its days' sales in receivables for Year 2?

- 25 days
  > This divides the Year 1 receivables (\$300,000) by Year 2 daily sales (\$12,000). The ratio pairs each year's receivables with that year's sales.
- 30 days
  > This is the Year 1 ratio (\$300,000 ÷ \$10,000). The question asks for Year 2.
- [o] 50 days
  > Year 2 daily credit sales are \$4,380,000 ÷ 365 = \$12,000, and \$600,000 ÷ \$12,000 = 50 days.
- 60 days
  > This divides the Year 2 receivables by Year 1 daily sales (\$10,000). Year 2 receivables are compared with Year 2 sales.

Days' sales in receivables is year-end receivables divided by average daily credit sales. For Year 2, daily credit sales are \$4,380,000 ÷ 365 = \$12,000, so the ratio is \$600,000 ÷ \$12,000 = 50 days, up from \$300,000 ÷ \$10,000 = 30 days in Year 1. Receivables doubled while sales rose 20%, which points the auditor toward the existence and valuation of receivables and the occurrence of revenue.

```drawing
id: FIG-AUD-00871
# Customers took 20 days longer to pay than in Year 1
text: Bars to compare. Year 1: $300,000 owed, at $10,000 of sales a day: 30 days. Year 2: $600,000 owed, at $12,000 of sales a day: 30 days and 20 more.
stack max=50 Year 1: $300,000 owed, at $10,000 of sales a day
- gray 30 30 days
stack max=50 Year 2: $600,000 owed, at $12,000 of sales a day
- gray 30 30 days
- green 20 __20 more__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00525">

Bear Co. sells the same product lines to the same customers as last year, and its sales volume was flat. During planning, the auditor finds that Bear's inventory turnover fell from 8 times in Year 1 to 5 times in Year 2. Which of the following misstatements would most likely produce this change?

- [o] Obsolete goods kept at cost without a write-down
  > Goods that should have been written down stay in inventory without adding to cost of goods sold, so inventory grows relative to cost of goods sold and turnover falls.
- Damaged goods written off twice through an error
  > A double write-off understates inventory and, when charged to cost of goods sold, overstates it. Turnover would rise, not fall.
- Freight-out costs recorded in cost of goods sold
  > Recording selling costs in cost of goods sold raises the numerator of the ratio, so turnover would rise, not fall.
- Sales recorded at the wrong selling prices
  > Pricing errors affect revenue, not cost of goods sold or inventory, so they leave inventory turnover unchanged.

Inventory turnover is cost of goods sold divided by average inventory. With sales volume and products unchanged, a fall from 8 to 5 times means inventory grew relative to cost of goods sold. Obsolete goods carried at cost instead of being written down produce exactly that pattern, so the auditor focuses on the valuation of inventory. A double write-off and freight-out in cost of goods sold would push turnover up, and pricing errors do not touch the ratio.

```drawing
id: FIG-AUD-00872
# Which error pushes inventory turnover down?
text: A table. Obsolete goods kept at cost, Cost of goods sold: Too low; Inventory: Too high; Turnover: Falls. Goods written off twice, Cost of goods sold: Too high; Inventory: Too low; Turnover: Rises. Freight-out in cost of goods sold, Cost of goods sold: Too high; Inventory: No change; Turnover: Rises. Wrong selling prices, Cost of goods sold: No change; Inventory: No change; Turnover: No change.
table | Cost of goods sold | Inventory | Turnover
- Obsolete goods kept at cost | Too low | Too high | __Falls__
- Goods written off twice | Too high | Too low | Rises
- Freight-out in cost of goods sold | Too high | No change | Rises
- Wrong selling prices | No change | No change | No change
[phone]
table | Cost | Inventory | Turnover
- Obsolete | Low | Too high | __Falls__
- Write-off | High | Too low | Rises
- Freight | High | Right | Rises
- Prices | Right | Right | Same
```

</MultipleChoice>

---

## When Analytical Procedures Are Required {/* #when-analytical-procedures-are-required */}

| Audit Phase | Required? | Purpose |
|---|---|---|
| **Risk assessment (planning)** | Required | Identify unusual amounts, ratios, and trends that point to risks of material misstatement |
| **Substantive testing** | Optional | Provide evidence about an assertion, alone or with tests of details |
| **Overall review near the end of the audit** | Required | Form an overall conclusion about whether the statements are consistent with the auditor's understanding of the entity |

:::danger[Common Exam Trap]

Analytical procedures are **required** in risk assessment and in the overall review near the end of the audit. They are **optional** as substantive procedures. Watch for a question that asks which use is optional.

:::

<MultipleChoice id="MCQ-AUD-00526">

Panda Industries' accounts consist mostly of a few large transactions with unpredictable relationships, so its auditor plans to obtain all substantive evidence from tests of details. The audit senior concludes that the audit therefore needs no analytical procedures at all. Which of the following best evaluates the senior's conclusion?

- The conclusion is appropriate, since analytical procedures are optional in every phase
  > Analytical procedures are optional only as substantive procedures. They are required in risk assessment and in the overall review near the end of the audit.
- [o] Analytical procedures are still required in planning and near the end of the audit
  > Choosing tests of details affects only the substantive phase. Analytical procedures are still required as risk assessment procedures and in the overall review near the end of the audit.
- Analytical procedures are still required as substantive procedures for revenue
  > Substantive analytical procedures are never required. Analytical procedures related to revenue are required in risk assessment, to spot unusual relationships that may point to fraud, not as substantive evidence.
- Analytical procedures are required in planning, but the final review is optional
  > The overall review near the end of the audit is also required. It helps the auditor conclude whether the statements are consistent with the auditor's understanding of the entity.

Analytical procedures have three uses, and only one is optional. They are required as risk assessment procedures, to identify unusual amounts, ratios, and trends that point to risks of material misstatement, and in the overall review near the end of the audit, to form an overall conclusion about whether the statements are consistent with the auditor's understanding of the entity. As substantive procedures they are optional, and for accounts made up of a few large items with unpredictable relationships, tests of details are usually the better choice. The senior's plan for substantive evidence is reasonable; the conclusion that no analytical procedures are needed is not.

```drawing
id: FIG-AUD-00873
# Panda's auditor may skip only the middle one
text: A timeline. Planning: Required. Substantive testing: Optional. Overall review: Required.
timeline 0..10 pad=60
- 0 w=300 Planning ;; __Required__
- 5 w=420 Substantive testing ;; Optional
- 10 w=300 Overall review ;; __Required__
```

</MultipleChoice>

### Analytical Procedures in Risk Assessment {/* #analytical-procedures-in-risk-assessment */}

At the planning stage, the auditor usually works with high-level data, such as annual or quarterly totals, so these procedures are not precise. Their job is to point the auditor toward areas that need attention.

**Example:** Planning the audit of Bear Co., the auditor compares this year's gross margin with the prior three years. Gross margin fell from 40% to 31% even though the industry was stable. The auditor treats inventory valuation and revenue cutoff as higher-risk areas and plans more work there.

#### Analytical Procedures Related to Revenue {/* #analytical-procedures-related-to-revenue */}

<Picture name="coat-returns" />

Because the auditor presumes a risk of fraud in revenue recognition, AICPA auditing standards require the planning analytics to include procedures relating to **revenue**, and the auditor evaluates whether any unusual or unexpected relationships they reveal point to a risk of material misstatement due to fraud. PCAOB standards impose a similar requirement in audits of issuers. Three comparisons are especially useful:

- **Revenue by month and by product line** against prior periods, which shows a buildup at year-end that annual totals hide
- **Sales volume implied by recorded revenue against production capacity**: recording more sales than the plant could have produced suggests fictitious sales
- **Sales returns by month** just before and after year-end: heavy returns in January after a strong December can point to side agreements that let customers return goods, so the December sales may not be revenue at all

**Example:** Panda Industries' plant can make 100,000 units a year. Panda buys no finished goods, and its inventory was about the same at both year-ends, yet recorded revenue at Panda's average selling price implies 115,000 units sold. The auditor treats the occurrence of revenue as a fraud risk and plans procedures that respond to it, such as examining shipping records for sales near year-end.

```drawing
id: FIG-AUD-00191
# Panda recorded more sales than its plant could make
text: Units at Panda Industries. The plant can make 100,000 units a year. The recorded revenue implies 115,000 units sold, which is 15,000 more than the plant could have made.
slide: aud/8.6/months/3
stack max=115000 The plant can make
- gray 100000 100,000 units
stack max=115000 Recorded revenue implies sales of 115,000 units
- green 100000 100,000 units
- (hatch) 15000 15,000 more
```

<MultipleChoice id="MCQ-AUD-00527">

Planning the audit of Polar Inc., a nonissuer, the auditor performs analytical procedures relating to revenue. Which of the following results would most likely indicate a risk of material misstatement due to fraud?

- Monthly revenue follows the same seasonal pattern as in the prior three years
  > A pattern consistent with prior years is what the auditor expects to see. It raises no flag by itself.
- [o] January returns equal 25% of December sales, against 3% in prior years
  > A spike in returns just after year-end, following December sales, can signal side agreements or sales that should not have been recorded, a fraud risk in revenue.
- Gross margin held at 40%, in line with the industry average
  > A stable margin in line with the industry is consistent with expectations, not an unusual relationship.
- Revenue rose 6%, matching a 6% rise in units shipped
  > Revenue that moves with an independent measure of activity is a plausible relationship, not an unusual one.

AICPA auditing standards require the risk assessment analytics to include procedures relating to revenue, and the auditor evaluates whether unusual or unexpected relationships point to fraud risks. Comparing returns by month around year-end is one of the most telling: returns of 25% of December sales in January, against a 3% history, suggest that customers took goods they could send back, perhaps under side agreements, so some December revenue may never have been earned. The other results fit expectations.

```drawing
id: FIG-AUD-00874
# Much of December's revenue came back in January
text: Bars to compare. December sales in prior years: 97% (kept). December sales this year: 75% (kept) and 25% returned.
stack max=100 December sales in prior years
- gray 97 97% ;; Kept
- (hatch) 3
stack max=100 December sales this year
- gray 75 75% ;; Kept
- (hatch) 25 25% returned
```

</MultipleChoice>

---

## Substantive Analytical Procedures {/* #substantive-analytical-procedures */}

When an analytical procedure is used as **substantive evidence**, it must be designed with more care. The auditor works through five steps.

### Step 1: Determine Suitability {/* #step-1-determine-suitability */}

<Picture name="bills" />

The auditor decides whether an analytical procedure suits the assertion and the assessed risk. Analytical procedures work best for large volumes of transactions whose relationships are **plausible and predictable** over time. That is why they often suit **income statement accounts** (interest expense, payroll, rental revenue) better than balance sheet accounts, which are snapshots that can be affected by a few unusual transactions.

Analytical procedures alone are rarely enough for a **significant risk**. When the auditor responds to a significant risk only with substantive procedures, those procedures must include tests of details, and PCAOB standards require tests of details for every significant risk.

<MultipleChoice id="MCQ-AUD-00528">

The auditor of Polar Inc., a nonissuer, identifies a significant risk that Year 2 sales include goods shipped in Year 3 and will respond with substantive procedures only. Polar's sales follow a stable seasonal pattern. Which of the following responses meets AICPA standards?

- Substantive analytical procedures alone, if they are precise enough
  > Analytical procedures alone are rarely enough for a significant risk, and when the response is substantive procedures only, tests of details are required. A stable seasonal pattern does not change that.
- [o] Tests of details, alone or with substantive analytical procedures
  > When the auditor responds to a significant risk only with substantive procedures, those procedures must include tests of details, such as matching shipping documents to sales recorded near year-end.
- The planning analytics, updated with the year-end amounts
  > Risk assessment analytics use high-level data and are not precise. Updating them does not turn them into tests of details.
- Inquiries of the sales manager, confirmed by the controller
  > Inquiry alone does not provide sufficient appropriate evidence for a significant risk, even when a second employee agrees.

Analytical procedures suit large volumes of transactions with predictable relationships, which is why they often fit income statement accounts. But they are rarely enough for a significant risk. When the auditor responds to a significant risk with substantive procedures only, those procedures must include tests of details, and PCAOB standards require tests of details for every significant risk. For a cutoff risk, the auditor would compare shipping documents for shipments near year-end with the period in which the sales were recorded. A precise analytical procedure may supplement those tests but cannot replace them.

</MultipleChoice>

### Step 2: Evaluate the Reliability of the Data {/* #step-2-evaluate-the-reliability-of-the-data */}

The expectation is only as good as the data it is built on. The auditor considers:

- The **source** of the data (independent external sources are generally more reliable)
- The **comparability** of the data (industry averages may not fit an entity with an unusual product mix)
- The **nature and relevance** of the data (budgets prepared to be achievable, or prepared as stretch goals)
- The **controls** over preparing the data, and whether the data were themselves audited or tested

<MultipleChoice id="MCQ-AUD-00529">

Grizzly Inc. runs a chain of grocery stores whose staff, unlike most of the industry's, is mostly part-time. Its auditor plans a substantive analytical procedure for wages expense and is choosing the data for the expectation. Which of the following sources would give the most reliable basis for the expectation?

- Average wages per worker published by a national trade group
  > External data are generally reliable, but an industry average may not be comparable to Grizzly's mostly part-time workforce.
- The monthly wage budget management set as a stretch goal
  > A budget prepared as a stretch goal shows what management hopes for, not what it expects, so it is a weak basis for an expectation.
- A headcount summary the payroll clerk prepared, never tested
  > Data prepared by the employee who records payroll, with no tested controls or audit work behind it, is not reliable enough to build an expectation on.
- [o] Tested timekeeping hours times union contract pay rates
  > Hours from a system whose controls the auditor tested, multiplied by rates set in a contract with a third party, fit Grizzly's own workforce and come from reliable sources.

An expectation is only as good as the data behind it. The auditor considers the source (independent external sources are generally more reliable), comparability, nature and relevance (a stretch budget is not a prediction), and the controls over the data or whether they were tested. Timekeeping hours from a system with tested controls, priced at rates fixed in the union contract, give a reliable and relevant basis. The trade group's figures are external but do not fit a mostly part-time workforce.

```drawing
id: FIG-AUD-00876
# Good data must be both reliable and about Grizzly
text: A table. Trade group's average wages, Reliable?: Yes; Fits Grizzly's pay?: No: most staff are part-time. Stretch budget for wages, Reliable?: No: a hope; Fits Grizzly's pay?: Yes. Payroll clerk's headcount, Reliable?: No: not tested; Fits Grizzly's pay?: Yes. Tested hours at contract rates, Reliable?: Yes; Fits Grizzly's pay?: Yes.
table Source | Reliable? | Fits Grizzly's pay?
- Trade group's average wages | Yes | No: most staff are part-time
- Stretch budget for wages | No: a hope | Yes
- Payroll clerk's headcount | No: not tested | Yes
- Tested hours at contract rates | __Yes__ | __Yes__
[phone]
table Source | Reliable? | Fits?
- Trade group's average | Yes | No
- Stretch budget | No | Yes
- Clerk's headcount | No | Yes
- Tested hours, contract rates | __Yes__ | __Yes__
```

</MultipleChoice>

### Step 3: Develop an Expectation {/* #step-3-develop-an-expectation */}

The auditor forms an independent expectation of the recorded amount. Precision depends on:

- **Disaggregation:** monthly amounts by product line or location give a far more precise expectation than an annual total
- **Predictability** of the relationship
- **Reliability** of the data
- **Type** of procedure (a reasonableness test or regression is more precise than a simple trend)

<MultipleChoice id="MCQ-AUD-00530">

Kodiak Corp. operates 12 hotels and reports room revenue of \$60,000,000. As a substantive analytical procedure, the auditor wants an expectation of room revenue precise enough to detect a misstatement of \$300,000. The auditor has tested the controls over Kodiak's reservation system, which records occupied room-nights and room rates. Which of the following expectations would most likely be precise enough?

- Total room revenue for the current year compared with the prior year's total
  > A trend in annual totals is the least precise kind of expectation. It cannot detect a misstatement of half of one percent of revenue.
- Room revenue as a percentage of total revenue compared with the industry average
  > Industry averages may not fit Kodiak's hotels and markets, and a ratio of annual totals is too coarse to detect a small misstatement.
- Annual room revenue compared with the budget prepared by Kodiak's sales staff
  > A budget prepared by the sales staff may be a stretch goal rather than a prediction, and an annual comparison is not disaggregated.
- [o] Occupied room-nights times the average room rate, by hotel and by month
  > A reasonableness test built from tested operating data and broken down by hotel and month gives the most precise expectation of the four.

Precision depends on disaggregation, the predictability of the relationship, the reliability of the data, and the type of procedure. Multiplying occupied room-nights by the average rate is a reasonableness test, which is more precise than a trend or a ratio. Computing it for each of the 12 hotels for each month (144 expectations) catches differences that annual totals would average away, and the data come from a system whose controls the auditor tested. A trend, an industry ratio, or a sales budget could not reliably detect a \$300,000 misstatement in \$60,000,000 of revenue.

```drawing
id: FIG-AUD-00877
# 144 small expectations catch what one total hides
text: Two ways to build the expectation of room revenue. One total for the year is a single block. By hotel and by month, it is a grid of 12 hotels by 12 months, or 144 small blocks, one for each hotel and month.
svg h=560
<text x="0" y="44">One total for the year</text><rect x="0" y="80" width="465" height="465" fill="var(--line)" />
<text x="840" y="44">12 hotels, 12 months each</text><rect x="840" y="80" width="34" height="34" fill="var(--line)" /><rect x="879" y="80" width="34" height="34" fill="var(--line)" /><rect x="918" y="80" width="34" height="34" fill="var(--line)" /><rect x="957" y="80" width="34" height="34" fill="var(--line)" /><rect x="996" y="80" width="34" height="34" fill="var(--line)" /><rect x="1035" y="80" width="34" height="34" fill="var(--line)" /><rect x="1074" y="80" width="34" height="34" fill="var(--line)" /><rect x="1113" y="80" width="34" height="34" fill="var(--line)" /><rect x="1152" y="80" width="34" height="34" fill="var(--line)" /><rect x="1191" y="80" width="34" height="34" fill="var(--line)" /><rect x="1230" y="80" width="34" height="34" fill="var(--line)" /><rect x="1269" y="80" width="34" height="34" fill="var(--line)" /><rect x="840" y="119" width="34" height="34" fill="var(--line)" /><rect x="879" y="119" width="34" height="34" fill="var(--line)" /><rect x="918" y="119" width="34" height="34" fill="var(--line)" /><rect x="957" y="119" width="34" height="34" fill="var(--line)" /><rect x="996" y="119" width="34" height="34" fill="var(--line)" /><rect x="1035" y="119" width="34" height="34" fill="var(--line)" /><rect x="1074" y="119" width="34" height="34" fill="var(--line)" /><rect x="1113" y="119" width="34" height="34" fill="var(--line)" /><rect x="1152" y="119" width="34" height="34" fill="var(--line)" /><rect x="1191" y="119" width="34" height="34" fill="var(--line)" /><rect x="1230" y="119" width="34" height="34" fill="var(--line)" /><rect x="1269" y="119" width="34" height="34" fill="var(--line)" /><rect x="840" y="158" width="34" height="34" fill="var(--line)" /><rect x="879" y="158" width="34" height="34" fill="var(--line)" /><rect x="918" y="158" width="34" height="34" fill="var(--line)" /><rect x="957" y="158" width="34" height="34" fill="var(--line)" /><rect x="996" y="158" width="34" height="34" fill="var(--line)" /><rect x="1035" y="158" width="34" height="34" fill="var(--line)" /><rect x="1074" y="158" width="34" height="34" fill="var(--line)" /><rect x="1113" y="158" width="34" height="34" fill="var(--line)" /><rect x="1152" y="158" width="34" height="34" fill="var(--line)" /><rect x="1191" y="158" width="34" height="34" fill="var(--line)" /><rect x="1230" y="158" width="34" height="34" fill="var(--line)" /><rect x="1269" y="158" width="34" height="34" fill="var(--line)" /><rect x="840" y="197" width="34" height="34" fill="var(--line)" /><rect x="879" y="197" width="34" height="34" fill="var(--line)" /><rect x="918" y="197" width="34" height="34" fill="var(--line)" /><rect x="957" y="197" width="34" height="34" fill="var(--line)" /><rect x="996" y="197" width="34" height="34" fill="var(--line)" /><rect x="1035" y="197" width="34" height="34" fill="var(--line)" /><rect x="1074" y="197" width="34" height="34" fill="var(--line)" /><rect x="1113" y="197" width="34" height="34" fill="var(--line)" /><rect x="1152" y="197" width="34" height="34" fill="var(--line)" /><rect x="1191" y="197" width="34" height="34" fill="var(--line)" /><rect x="1230" y="197" width="34" height="34" fill="var(--line)" /><rect x="1269" y="197" width="34" height="34" fill="var(--line)" /><rect x="840" y="236" width="34" height="34" fill="var(--line)" /><rect x="879" y="236" width="34" height="34" fill="var(--line)" /><rect x="918" y="236" width="34" height="34" fill="var(--line)" /><rect x="957" y="236" width="34" height="34" fill="var(--line)" /><rect x="996" y="236" width="34" height="34" fill="var(--line)" /><rect x="1035" y="236" width="34" height="34" fill="var(--line)" /><rect x="1074" y="236" width="34" height="34" fill="var(--line)" /><rect x="1113" y="236" width="34" height="34" fill="var(--line)" /><rect x="1152" y="236" width="34" height="34" fill="var(--line)" /><rect x="1191" y="236" width="34" height="34" fill="var(--line)" /><rect x="1230" y="236" width="34" height="34" fill="var(--line)" /><rect x="1269" y="236" width="34" height="34" fill="var(--line)" /><rect x="840" y="275" width="34" height="34" fill="var(--line)" /><rect x="879" y="275" width="34" height="34" fill="var(--line)" /><rect x="918" y="275" width="34" height="34" fill="var(--line)" /><rect x="957" y="275" width="34" height="34" fill="var(--line)" /><rect x="996" y="275" width="34" height="34" fill="var(--line)" /><rect x="1035" y="275" width="34" height="34" fill="var(--line)" /><rect x="1074" y="275" width="34" height="34" fill="var(--line)" /><rect x="1113" y="275" width="34" height="34" fill="var(--line)" /><rect x="1152" y="275" width="34" height="34" fill="var(--line)" /><rect x="1191" y="275" width="34" height="34" fill="var(--line)" /><rect x="1230" y="275" width="34" height="34" fill="var(--line)" /><rect x="1269" y="275" width="34" height="34" fill="var(--line)" /><rect x="840" y="314" width="34" height="34" fill="var(--line)" /><rect x="879" y="314" width="34" height="34" fill="var(--line)" /><rect x="918" y="314" width="34" height="34" fill="var(--line)" /><rect x="957" y="314" width="34" height="34" fill="var(--line)" /><rect x="996" y="314" width="34" height="34" fill="var(--line)" /><rect x="1035" y="314" width="34" height="34" fill="var(--line)" /><rect x="1074" y="314" width="34" height="34" fill="var(--line)" /><rect x="1113" y="314" width="34" height="34" fill="var(--line)" /><rect x="1152" y="314" width="34" height="34" fill="var(--line)" /><rect x="1191" y="314" width="34" height="34" fill="var(--line)" /><rect x="1230" y="314" width="34" height="34" fill="var(--line)" /><rect x="1269" y="314" width="34" height="34" fill="var(--green)" /><rect x="840" y="353" width="34" height="34" fill="var(--line)" /><rect x="879" y="353" width="34" height="34" fill="var(--line)" /><rect x="918" y="353" width="34" height="34" fill="var(--line)" /><rect x="957" y="353" width="34" height="34" fill="var(--line)" /><rect x="996" y="353" width="34" height="34" fill="var(--line)" /><rect x="1035" y="353" width="34" height="34" fill="var(--line)" /><rect x="1074" y="353" width="34" height="34" fill="var(--line)" /><rect x="1113" y="353" width="34" height="34" fill="var(--line)" /><rect x="1152" y="353" width="34" height="34" fill="var(--line)" /><rect x="1191" y="353" width="34" height="34" fill="var(--line)" /><rect x="1230" y="353" width="34" height="34" fill="var(--line)" /><rect x="1269" y="353" width="34" height="34" fill="var(--line)" /><rect x="840" y="392" width="34" height="34" fill="var(--line)" /><rect x="879" y="392" width="34" height="34" fill="var(--line)" /><rect x="918" y="392" width="34" height="34" fill="var(--line)" /><rect x="957" y="392" width="34" height="34" fill="var(--line)" /><rect x="996" y="392" width="34" height="34" fill="var(--line)" /><rect x="1035" y="392" width="34" height="34" fill="var(--line)" /><rect x="1074" y="392" width="34" height="34" fill="var(--line)" /><rect x="1113" y="392" width="34" height="34" fill="var(--line)" /><rect x="1152" y="392" width="34" height="34" fill="var(--line)" /><rect x="1191" y="392" width="34" height="34" fill="var(--line)" /><rect x="1230" y="392" width="34" height="34" fill="var(--line)" /><rect x="1269" y="392" width="34" height="34" fill="var(--line)" /><rect x="840" y="431" width="34" height="34" fill="var(--line)" /><rect x="879" y="431" width="34" height="34" fill="var(--line)" /><rect x="918" y="431" width="34" height="34" fill="var(--line)" /><rect x="957" y="431" width="34" height="34" fill="var(--line)" /><rect x="996" y="431" width="34" height="34" fill="var(--line)" /><rect x="1035" y="431" width="34" height="34" fill="var(--line)" /><rect x="1074" y="431" width="34" height="34" fill="var(--line)" /><rect x="1113" y="431" width="34" height="34" fill="var(--line)" /><rect x="1152" y="431" width="34" height="34" fill="var(--line)" /><rect x="1191" y="431" width="34" height="34" fill="var(--line)" /><rect x="1230" y="431" width="34" height="34" fill="var(--line)" /><rect x="1269" y="431" width="34" height="34" fill="var(--line)" /><rect x="840" y="470" width="34" height="34" fill="var(--line)" /><rect x="879" y="470" width="34" height="34" fill="var(--line)" /><rect x="918" y="470" width="34" height="34" fill="var(--line)" /><rect x="957" y="470" width="34" height="34" fill="var(--line)" /><rect x="996" y="470" width="34" height="34" fill="var(--line)" /><rect x="1035" y="470" width="34" height="34" fill="var(--line)" /><rect x="1074" y="470" width="34" height="34" fill="var(--line)" /><rect x="1113" y="470" width="34" height="34" fill="var(--line)" /><rect x="1152" y="470" width="34" height="34" fill="var(--line)" /><rect x="1191" y="470" width="34" height="34" fill="var(--line)" /><rect x="1230" y="470" width="34" height="34" fill="var(--line)" /><rect x="1269" y="470" width="34" height="34" fill="var(--line)" /><rect x="840" y="509" width="34" height="34" fill="var(--line)" /><rect x="879" y="509" width="34" height="34" fill="var(--line)" /><rect x="918" y="509" width="34" height="34" fill="var(--line)" /><rect x="957" y="509" width="34" height="34" fill="var(--line)" /><rect x="996" y="509" width="34" height="34" fill="var(--line)" /><rect x="1035" y="509" width="34" height="34" fill="var(--line)" /><rect x="1074" y="509" width="34" height="34" fill="var(--line)" /><rect x="1113" y="509" width="34" height="34" fill="var(--line)" /><rect x="1152" y="509" width="34" height="34" fill="var(--line)" /><rect x="1191" y="509" width="34" height="34" fill="var(--line)" /><rect x="1230" y="509" width="34" height="34" fill="var(--line)" /><rect x="1269" y="509" width="34" height="34" fill="var(--line)" />
<text x="1350" y="330" class="ax">One hotel,</text><text x="1350" y="376" class="ax">one month</text>
[phone]
svg h=420
<text x="0" y="40">One total</text><rect x="0" y="70" width="345" height="345" fill="var(--line)" />
<text x="410" y="40">12 hotels, 12 months</text><rect x="410" y="70" width="24" height="24" fill="var(--line)" /><rect x="439" y="70" width="24" height="24" fill="var(--line)" /><rect x="468" y="70" width="24" height="24" fill="var(--line)" /><rect x="497" y="70" width="24" height="24" fill="var(--line)" /><rect x="526" y="70" width="24" height="24" fill="var(--line)" /><rect x="555" y="70" width="24" height="24" fill="var(--line)" /><rect x="584" y="70" width="24" height="24" fill="var(--line)" /><rect x="613" y="70" width="24" height="24" fill="var(--line)" /><rect x="642" y="70" width="24" height="24" fill="var(--line)" /><rect x="671" y="70" width="24" height="24" fill="var(--line)" /><rect x="700" y="70" width="24" height="24" fill="var(--line)" /><rect x="729" y="70" width="24" height="24" fill="var(--line)" /><rect x="410" y="99" width="24" height="24" fill="var(--line)" /><rect x="439" y="99" width="24" height="24" fill="var(--line)" /><rect x="468" y="99" width="24" height="24" fill="var(--line)" /><rect x="497" y="99" width="24" height="24" fill="var(--line)" /><rect x="526" y="99" width="24" height="24" fill="var(--line)" /><rect x="555" y="99" width="24" height="24" fill="var(--line)" /><rect x="584" y="99" width="24" height="24" fill="var(--line)" /><rect x="613" y="99" width="24" height="24" fill="var(--line)" /><rect x="642" y="99" width="24" height="24" fill="var(--line)" /><rect x="671" y="99" width="24" height="24" fill="var(--line)" /><rect x="700" y="99" width="24" height="24" fill="var(--line)" /><rect x="729" y="99" width="24" height="24" fill="var(--line)" /><rect x="410" y="128" width="24" height="24" fill="var(--line)" /><rect x="439" y="128" width="24" height="24" fill="var(--line)" /><rect x="468" y="128" width="24" height="24" fill="var(--line)" /><rect x="497" y="128" width="24" height="24" fill="var(--line)" /><rect x="526" y="128" width="24" height="24" fill="var(--line)" /><rect x="555" y="128" width="24" height="24" fill="var(--line)" /><rect x="584" y="128" width="24" height="24" fill="var(--line)" /><rect x="613" y="128" width="24" height="24" fill="var(--line)" /><rect x="642" y="128" width="24" height="24" fill="var(--line)" /><rect x="671" y="128" width="24" height="24" fill="var(--line)" /><rect x="700" y="128" width="24" height="24" fill="var(--line)" /><rect x="729" y="128" width="24" height="24" fill="var(--line)" /><rect x="410" y="157" width="24" height="24" fill="var(--line)" /><rect x="439" y="157" width="24" height="24" fill="var(--line)" /><rect x="468" y="157" width="24" height="24" fill="var(--line)" /><rect x="497" y="157" width="24" height="24" fill="var(--line)" /><rect x="526" y="157" width="24" height="24" fill="var(--line)" /><rect x="555" y="157" width="24" height="24" fill="var(--line)" /><rect x="584" y="157" width="24" height="24" fill="var(--line)" /><rect x="613" y="157" width="24" height="24" fill="var(--line)" /><rect x="642" y="157" width="24" height="24" fill="var(--line)" /><rect x="671" y="157" width="24" height="24" fill="var(--line)" /><rect x="700" y="157" width="24" height="24" fill="var(--line)" /><rect x="729" y="157" width="24" height="24" fill="var(--line)" /><rect x="410" y="186" width="24" height="24" fill="var(--line)" /><rect x="439" y="186" width="24" height="24" fill="var(--line)" /><rect x="468" y="186" width="24" height="24" fill="var(--line)" /><rect x="497" y="186" width="24" height="24" fill="var(--line)" /><rect x="526" y="186" width="24" height="24" fill="var(--line)" /><rect x="555" y="186" width="24" height="24" fill="var(--line)" /><rect x="584" y="186" width="24" height="24" fill="var(--line)" /><rect x="613" y="186" width="24" height="24" fill="var(--line)" /><rect x="642" y="186" width="24" height="24" fill="var(--line)" /><rect x="671" y="186" width="24" height="24" fill="var(--line)" /><rect x="700" y="186" width="24" height="24" fill="var(--line)" /><rect x="729" y="186" width="24" height="24" fill="var(--line)" /><rect x="410" y="215" width="24" height="24" fill="var(--line)" /><rect x="439" y="215" width="24" height="24" fill="var(--line)" /><rect x="468" y="215" width="24" height="24" fill="var(--line)" /><rect x="497" y="215" width="24" height="24" fill="var(--line)" /><rect x="526" y="215" width="24" height="24" fill="var(--line)" /><rect x="555" y="215" width="24" height="24" fill="var(--line)" /><rect x="584" y="215" width="24" height="24" fill="var(--line)" /><rect x="613" y="215" width="24" height="24" fill="var(--line)" /><rect x="642" y="215" width="24" height="24" fill="var(--line)" /><rect x="671" y="215" width="24" height="24" fill="var(--line)" /><rect x="700" y="215" width="24" height="24" fill="var(--line)" /><rect x="729" y="215" width="24" height="24" fill="var(--line)" /><rect x="410" y="244" width="24" height="24" fill="var(--line)" /><rect x="439" y="244" width="24" height="24" fill="var(--line)" /><rect x="468" y="244" width="24" height="24" fill="var(--line)" /><rect x="497" y="244" width="24" height="24" fill="var(--line)" /><rect x="526" y="244" width="24" height="24" fill="var(--line)" /><rect x="555" y="244" width="24" height="24" fill="var(--line)" /><rect x="584" y="244" width="24" height="24" fill="var(--line)" /><rect x="613" y="244" width="24" height="24" fill="var(--line)" /><rect x="642" y="244" width="24" height="24" fill="var(--line)" /><rect x="671" y="244" width="24" height="24" fill="var(--line)" /><rect x="700" y="244" width="24" height="24" fill="var(--line)" /><rect x="729" y="244" width="24" height="24" fill="var(--green)" /><rect x="410" y="273" width="24" height="24" fill="var(--line)" /><rect x="439" y="273" width="24" height="24" fill="var(--line)" /><rect x="468" y="273" width="24" height="24" fill="var(--line)" /><rect x="497" y="273" width="24" height="24" fill="var(--line)" /><rect x="526" y="273" width="24" height="24" fill="var(--line)" /><rect x="555" y="273" width="24" height="24" fill="var(--line)" /><rect x="584" y="273" width="24" height="24" fill="var(--line)" /><rect x="613" y="273" width="24" height="24" fill="var(--line)" /><rect x="642" y="273" width="24" height="24" fill="var(--line)" /><rect x="671" y="273" width="24" height="24" fill="var(--line)" /><rect x="700" y="273" width="24" height="24" fill="var(--line)" /><rect x="729" y="273" width="24" height="24" fill="var(--line)" /><rect x="410" y="302" width="24" height="24" fill="var(--line)" /><rect x="439" y="302" width="24" height="24" fill="var(--line)" /><rect x="468" y="302" width="24" height="24" fill="var(--line)" /><rect x="497" y="302" width="24" height="24" fill="var(--line)" /><rect x="526" y="302" width="24" height="24" fill="var(--line)" /><rect x="555" y="302" width="24" height="24" fill="var(--line)" /><rect x="584" y="302" width="24" height="24" fill="var(--line)" /><rect x="613" y="302" width="24" height="24" fill="var(--line)" /><rect x="642" y="302" width="24" height="24" fill="var(--line)" /><rect x="671" y="302" width="24" height="24" fill="var(--line)" /><rect x="700" y="302" width="24" height="24" fill="var(--line)" /><rect x="729" y="302" width="24" height="24" fill="var(--line)" /><rect x="410" y="331" width="24" height="24" fill="var(--line)" /><rect x="439" y="331" width="24" height="24" fill="var(--line)" /><rect x="468" y="331" width="24" height="24" fill="var(--line)" /><rect x="497" y="331" width="24" height="24" fill="var(--line)" /><rect x="526" y="331" width="24" height="24" fill="var(--line)" /><rect x="555" y="331" width="24" height="24" fill="var(--line)" /><rect x="584" y="331" width="24" height="24" fill="var(--line)" /><rect x="613" y="331" width="24" height="24" fill="var(--line)" /><rect x="642" y="331" width="24" height="24" fill="var(--line)" /><rect x="671" y="331" width="24" height="24" fill="var(--line)" /><rect x="700" y="331" width="24" height="24" fill="var(--line)" /><rect x="729" y="331" width="24" height="24" fill="var(--line)" /><rect x="410" y="360" width="24" height="24" fill="var(--line)" /><rect x="439" y="360" width="24" height="24" fill="var(--line)" /><rect x="468" y="360" width="24" height="24" fill="var(--line)" /><rect x="497" y="360" width="24" height="24" fill="var(--line)" /><rect x="526" y="360" width="24" height="24" fill="var(--line)" /><rect x="555" y="360" width="24" height="24" fill="var(--line)" /><rect x="584" y="360" width="24" height="24" fill="var(--line)" /><rect x="613" y="360" width="24" height="24" fill="var(--line)" /><rect x="642" y="360" width="24" height="24" fill="var(--line)" /><rect x="671" y="360" width="24" height="24" fill="var(--line)" /><rect x="700" y="360" width="24" height="24" fill="var(--line)" /><rect x="729" y="360" width="24" height="24" fill="var(--line)" /><rect x="410" y="389" width="24" height="24" fill="var(--line)" /><rect x="439" y="389" width="24" height="24" fill="var(--line)" /><rect x="468" y="389" width="24" height="24" fill="var(--line)" /><rect x="497" y="389" width="24" height="24" fill="var(--line)" /><rect x="526" y="389" width="24" height="24" fill="var(--line)" /><rect x="555" y="389" width="24" height="24" fill="var(--line)" /><rect x="584" y="389" width="24" height="24" fill="var(--line)" /><rect x="613" y="389" width="24" height="24" fill="var(--line)" /><rect x="642" y="389" width="24" height="24" fill="var(--line)" /><rect x="671" y="389" width="24" height="24" fill="var(--line)" /><rect x="700" y="389" width="24" height="24" fill="var(--line)" /><rect x="729" y="389" width="24" height="24" fill="var(--line)" />
```

</MultipleChoice>

#### Where the Expectation Comes From {/* #where-the-expectation-comes-from */}

<Picture name="closed-book" />

Write the expectation down before you look at the recorded amount. Once you have seen the books, every choice you make (which rate, which headcount, which month a raise began) tends to drift toward them, and an expectation that borrows from the books proves nothing when it agrees with them.

AICPA and PCAOB standards name much the same starting points. An expectation can come from:

- The **prior period**, adjusted for the changes you know about
- **Budgets and forecasts**, if they are predictions rather than goals
- **Relationships within the year**, such as interest to debt
- **Industry data**, if the entity is comparable
- **Nonfinancial data**, such as payroll cost to the number of employees

For many expenses, the strongest expectation starts from what drives the cost, taken from a source other than the people who record it. PCAOB standards ask exactly that about data from inside the company: is the source independent of those responsible for the amount being audited?

| Expense | What drives it | A source outside the account |
|---|---|---|
| Interest | Balances owed, rates, and dates | Loan agreements and lenders' confirmations |
| Payroll | Employees, pay rates, and dates of raises | Personnel records and approved pay rates |
| Rent | Locations, rents, and lease dates | Signed leases |

How precise the expectation must be depends on what else the auditor plans. AICPA auditing standards accept a less precise expectation when tests of details will also address the risk, and call for a more precise one when the analytical procedure is the only test of it.

<MultipleChoice id="MCQ-AUD-01961">

Before developing an expectation, the auditor of Kodiak Corp. looked at recorded repairs expense of \$612,000. The auditor then chose a growth rate that gave an expectation of \$610,000 and accepted the \$2,000 difference. What is the main problem with this procedure?

- [o] The expectation was fitted to the recorded amount
  > The rate was chosen after the auditor saw the books, so the small difference was built in. It says nothing about whether \$612,000 is right.
- The prior year's amount was used as a starting point
  > The prior period, adjusted for known changes, is an accepted starting point for an expectation. The trouble is how the adjustment was chosen.
- The difference of \$2,000 should have been investigated
  > A difference this small would normally need no further work. Here it is small only because the rate was picked to make it so.
- The growth rate should have been chosen by management
  > The expectation is the auditor's own. Taking the rate from management would make it less independent, not more.

An expectation is useful because it does not depend on the recorded amount. The auditor who writes it down first, from what drives the cost, learns something when the books agree with it. An auditor who has already seen the books can choose a rate, a headcount, or a date that brings the expectation close to them, even without meaning to. The two then agree because one was made from the other, and the comparison would not reveal a misstatement.

```drawing
id: FIG-AUD-00878
# The books came first, so the test could not fail
text: What the auditor did: 1. Saw $612,000 in the books; 2. Chose a growth rate; 3. Expected $610,000. What works: 1. Find what drives repairs; 2. Write down the expectation; 3. Then look at the books.
buckets
- What the auditor did
  - 1. Saw $612,000 in the books
  - 2. Chose a growth rate
  - 3. Expected $610,000
- What works
  - 1. Find what drives repairs
  - 2. Write down the expectation
  - 3. Then look at the books
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01962">

The auditor of Honey Entertainment, a nonissuer, planned to test utilities expense, which has no significant risk, with an analytical procedure and a sample of invoices. The auditor now decides to leave out the sample. How should the analytical procedure change?

- Its threshold should be larger
  > A larger threshold leaves more unexamined, so the procedure would prove less just when it has to prove more.
- [o] Its expectation should be more precise
  > The analytical procedure is now the only test of the risk, so it has to provide all of the evidence. A more precise expectation can detect smaller misstatements.
- It needs no change from the original plan
  > The original plan could accept a less precise expectation because the invoices would supply part of the evidence. That part is gone.
- It cannot provide the evidence by itself
  > Without a significant risk, a substantive analytical procedure may be the only substantive test, if it is precise enough and the account suits it.

How precise an expectation must be depends on what else the auditor plans. AICPA standards accept a less precise expectation when tests of details also address the same risk and call for a more precise one when the analytical procedure stands alone. For utilities, that could mean expected cost by month and by location, from meter readings and the rates in effect, rather than last year's total. The threshold would stay the same or become smaller.

</MultipleChoice>

#### Building the Expectation in Pieces {/* #building-the-expectation-in-pieces */}

<Picture name="bakery" />

Detail helps because in a large total an error can be hidden by something that offsets it: monthly amounts may be more effective than annual ones, and comparisons by location usually are more effective than companywide ones. In practice, start a new piece each time something changes: a loan, a raise, a new location. The examples below are for Cub Co., a private company that runs 10 bakeries.

**Interest.** Cub owed \$4,000,000 at 5% all year and borrowed \$1,000,000 more at 8% on July 1.

```drawing
id: FIG-AUD-00192
# Each of Cub's loans gets its own line
text: Cub's first loan, $4,000,000 at 5%, runs all year, so its interest is $200,000. Its second loan, $1,000,000 at 8%, starts on July 1 and runs for half the year, so its interest is $40,000.
slide: aud/8.5/loans
svg h=350
<text x="0" y="40">$4,000,000 at 5%</text><text x="1680" y="40" text-anchor="end" font-weight="500">$200,000</text><bar x="0" y="62" width="1680" height="64" class="gray" />
<text x="840" y="196">$1,000,000 at 8%</text><text x="1680" y="196" text-anchor="end" font-weight="500">$40,000</text><bar x="840" y="218" width="840" height="64" class="green" />
<text x="0" y="340" class="sm">January 1</text><text x="840" y="340" class="sm">July 1</text><text x="1680" y="340" class="sm" text-anchor="end">December 31</text>
[phone]
svg h=370
<text x="0" y="40">$4,000,000 at 5%</text><text x="760" y="40" text-anchor="end" font-weight="500">$200,000</text><bar x="0" y="62" width="760" height="64" class="gray" />
<text x="0" y="206">$1,000,000 at 8%</text><text x="760" y="206" text-anchor="end" font-weight="500">$40,000</text><bar x="380" y="228" width="380" height="64" class="green" />
<text x="0" y="350" class="sm">January 1</text><text x="380" y="350" class="sm">July 1</text><text x="760" y="350" class="sm" text-anchor="end">December 31</text>
```

- **The first loan:** \$4,000,000 × 5% = \$200,000
- **The second loan:** \$1,000,000 × 8% × 6/12 = \$40,000
- **Expected interest: \$240,000**

A shortcut goes wrong here. The average balance is \$4,500,000 and the average of the two rates is 6.5%, which gives \$292,500. That is \$52,500 too high, because a simple average of the rates counts the small loan as much as the large one.

**Payroll.** Cub had 60 employees at \$4,000 a month. Everyone got a 5% raise on July 1, to \$4,200, and 10 more employees started on October 1.

| Months | Employees | Monthly pay | Expected |
|---|---:|---:|---:|
| January to June (6) | 60 | \$4,000 | \$1,440,000 |
| July to September (3) | 60 | 4,200 | 756,000 |
| October to December (3) | 70 | 4,200 | 882,000 |
| **Year** | | | **\$3,078,000** |

<Picture name="pay-stubs" />

January's headcount and pay, carried through the year, would give 60 × \$4,000 × 12 = \$2,880,000, which is \$198,000 too low.

**Rent.** Each of Cub's 10 bakeries rents its space for \$6,000 a month, so the auditor expects 10 × \$6,000 × 12 = \$720,000. The books show \$718,000. In total, the difference is \$2,000. Bakery by bakery, it is another story:

| Bakery | Expected | Recorded | Difference |
|---|---:|---:|---:|
| Eight bakeries | \$576,000 | \$576,000 | \$0 |
| Oak Street | 72,000 | 36,000 | (36,000) |
| Main Street | 72,000 | 106,000 | 34,000 |
| **Total** | **\$720,000** | **\$718,000** | **(\$2,000)** |

Oak Street closed for renovation on July 1, and Cub stopped recording its rent, although it still owed it. On Main Street, a refundable deposit of \$34,000 for next year's bakery was recorded as rent. Two errors, each over \$30,000, almost cancel out in the total.

<MultipleChoice id="MCQ-AUD-01963">

Total rent expense for Grizzly Inc.'s 20 stores is within \$3,000 of the auditor's expectation. Which of the following would best show whether larger errors at individual stores offset one another in the total?

- Comparing total rent expense with the prior year's total
  > This compares one total with another. An error in one store's rent that offsets another's is hidden in both comparisons.
- Lowering the threshold for the difference in total rent
  > A smaller threshold still looks at one net number, and offsetting errors are what keep that number small.
- [o] Comparing recorded and expected rent for each store
  > Store by store, each error shows at its own size, because nothing in another store can offset it.
- Asking the controller whether any errors offset each other
  > The controller may not know, and inquiry alone is not enough evidence. The auditor can see the answer in the detail.

A total is a net number, so an overstatement in one place and an understatement in another can leave it almost right. One store's unrecorded rent of \$40,000 and another's \$37,000 deposit charged to rent would show up as a difference of only \$3,000. Breaking the expectation down by store, by month, or by product gives each piece its own comparison. It costs little here, because each store has its own lease with a known rent.

```drawing
id: FIG-AUD-00880
# Two large errors can leave a small difference
text: Bars to compare. Rent that one store did not record: $40,000 too low. Another store's deposit, charged to rent: $37,000 too high. What the total for 20 stores shows: $3,000.
stack max=40000 Rent that one store did not record
- gray 40000 $40,000 too low
stack max=40000 Another store's deposit, charged to rent
- gray 37000 $37,000 too high
stack max=40000 What the total for 20 stores shows
- green 3000 __$3,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01964">

Panda Industries owed \$9,000,000 at 4% and \$1,000,000 at 10% throughout Year 1. The auditor expected interest expense of \$10,000,000 times 7%, the simple average of the two rates. By how much does this amount exceed an expectation built loan by loan?

- \$0
  > This assumes that a simple average of the rates works. It would only if the two loans were the same size.
- [o] \$240,000
  > Loan by loan, interest is \$360,000 + \$100,000 = \$460,000, and \$700,000 - \$460,000 = \$240,000.
- \$300,000
  > This compares \$700,000 with 4% of all \$10,000,000, or \$400,000. The second loan bears 10%.
- \$340,000
  > This compares \$700,000 with the interest on the first loan alone, \$360,000, and leaves out the \$100,000 on the second.

Each loan gets a line of its own: \$9,000,000 × 4% = \$360,000, and \$1,000,000 × 10% = \$100,000, for a total of \$460,000. The shortcut gives \$10,000,000 × 7% = \$700,000, which is \$240,000 too high, because a simple average counts the small, expensive loan as much as the large, cheap one. Weighted by the balances, the average rate is only 4.6%. An auditor who used the shortcut might investigate books that are right, or accept books that are wrong.

```drawing
id: FIG-AUD-00881
# The simple average treats both loans as the same size
text: Bars to compare. Loan by loan: $360,000 ($9,000,000 at 4%) and $100,000 ($1,000,000 at 10%). The shortcut: $10,000,000 at 7%: $460,000 and $240,000 too much.
stack max=700000 Loan by loan
- gray 360000 $360,000 ;; $9,000,000 at 4%
- dark 100000 $100,000 ;; $1,000,000 at 10%
stack max=700000 The shortcut: $10,000,000 at 7%
- gray 460000 $460,000
- green 240000 __$240,000__ too much
```

</MultipleChoice>

### Step 4: Set the Threshold and Compare {/* #step-4-set-the-threshold-and-compare */}

Before comparing the expectation with the recorded amount, the auditor sets a threshold for how large a difference can be accepted **without further investigation**. The threshold is grounded in materiality (usually performance materiality), the assurance the auditor wants from the procedure, and the possibility that unexamined differences could add up across accounts.

#### Higher Risk, Lower Threshold {/* #higher-risk-lower-threshold */}

Because higher assessed risk demands more persuasive evidence, **as the assessed risk increases, the amount of difference the auditor accepts without further investigation decreases**.

<Picture name="keys" />

**Example:** The auditor of Polar Inc. sets performance materiality at \$100,000 and plans substantive analytical procedures for two expenses. Rent expense comes from a few long-term leases and has a low assessed risk, so the auditor accepts differences up to \$60,000. Sales commissions changed this year under a new bonus plan, and the auditor found deficiencies in the controls over them, so their assessed risk is higher and the auditor sets a threshold of \$20,000. A \$35,000 difference between the expectation and the recorded amount needs no further work for rent, but the auditor investigates it for commissions.

```drawing
id: FIG-AUD-00193
# One difference at Polar, between two thresholds
text: Three amounts at Polar Inc. The difference is $35,000. It is below the $60,000 threshold for rent, which has a low risk, so the auditor accepts it there. It is above the $20,000 threshold for commissions, which have a higher risk, so the auditor investigates it there.
slide: aud/8.4/limit/2
columns h=320 $ lines=2
- gray Threshold // for rent | 60000
- green The // difference | 35000
- gray Threshold for // commissions | 20000
[phone]
stack max=60000 Threshold for rent
- gray 60000 $60,000
stack max=60000 The difference
- green 35000 $35,000
stack max=60000 Threshold for commissions
- gray 20000 $20,000
```

<MultipleChoice id="MCQ-AUD-00531">

The auditor of Kodiak Corp., a nonissuer, plans a substantive analytical procedure for payroll expense, which is about \$12,000,000. The auditor has set a threshold of \$50,000 for differences that can be accepted without further investigation. Which of the following would most likely lead the auditor to lower the threshold?

- Performance materiality rises from \$150,000 to \$200,000
  > The threshold is based on materiality, so higher performance materiality would allow a larger threshold, not a smaller one.
- The prior year's audit found no misstatements in payroll
  > A clean history tends to lower the assessed risk, which would support keeping or raising the threshold.
- The auditor will also perform tests of details on payroll
  > Tests of details provide part of the assurance, so the analytical procedure has less to prove and its threshold need not fall.
- [o] The assessed risk of misstatement in payroll increases
  > Higher assessed risk calls for more persuasive evidence, so the auditor accepts smaller differences without investigating them.

Auditing standards require more persuasive evidence as the assessed risk of material misstatement rises. For a substantive analytical procedure, that means a smaller acceptable difference: as the assessed risk increases, the amount of difference the auditor accepts without further investigation decreases. Higher performance materiality would point the other way, a clean prior-year history tends to lower the risk, and adding tests of details reduces the assurance the analytical procedure itself must give. Payroll's size is background.

</MultipleChoice>

#### Setting the Threshold as an Amount {/* #setting-the-threshold-as-an-amount */}

AICPA and PCAOB standards give no fixed formula or percentage for the threshold. As a practical benchmark in federal audits, the [Financial Audit Manual](https://www.gao.gov/assets/2026-06/GAO-26-108577%2C%20Financial%20Audit%20Manual%2C%20Volume%201%2C%20June%202026.docx) of June 2026, from the Government Accountability Office (GAO) and the Council of the Inspectors General on Integrity and Efficiency, suggests a limit of 20% or less of performance materiality when the auditor relies on the analytical procedure alone, and 30% or less when tests of details provide part of the evidence. Although not an AICPA or PCAOB rule, it shows why the threshold is set as a dollar amount tied to materiality rather than a percentage of the account balance.

**Example:** Performance materiality for Cub Co. is \$150,000. The auditor will rely on analytical procedures alone for three expenses with a low assessed risk, and decides before looking to accept differences of up to 20% of it, or \$30,000. The order matters: once you know the difference, it is easy to choose a threshold that fits it.

| Expense | Expected | Recorded | Difference | Threshold of \$30,000 |
|---|---:|---:|---:|---|
| Interest | \$240,000 | \$246,000 | \$6,000 | Inside |
| Payroll | 3,078,000 | 3,190,000 | 112,000 | **Outside** |
| Rent, Oak Street | 72,000 | 36,000 | (36,000) | **Outside** |
| Rent, Main Street | 72,000 | 106,000 | 34,000 | **Outside** |

The payroll difference is only 3.6% of the expectation, which sounds small. It is also almost four times the threshold, so the auditor investigates it. That is why the threshold is an amount: a small percentage of a large balance can be material.

```drawing
id: FIG-AUD-00194
# The same $30,000 around two of Cub's expectations
text: Interest is recorded at $246,000, which is $6,000 from the expectation of $240,000 and inside the threshold of $30,000 either way. Payroll is recorded at $3,190,000, which is $112,000 from the expectation of $3,078,000, almost four times the threshold.
slide: aud/8.5/limit/3
svg h=435
<text x="0" y="136">Interest</text>
<rect x="515" y="80" width="400" height="84" fill="var(--tint)" /><rect x="515" y="80" width="4" height="84" fill="var(--green)" /><rect x="911" y="80" width="4" height="84" fill="var(--green)" />
<path d="M715 80V164" stroke="var(--green)" stroke-width="5" /><text x="715" y="210" text-anchor="middle">$240,000</text>
<circle cx="755" cy="122" r="14" fill="var(--text)" />
<text x="1680" y="136" text-anchor="end" font-weight="500">$6,000 apart: accept</text>
<text x="0" y="346">Payroll</text>
<rect x="515" y="290" width="400" height="84" fill="var(--tint)" /><rect x="515" y="290" width="4" height="84" fill="var(--green)" /><rect x="911" y="290" width="4" height="84" fill="var(--green)" />
<path d="M715 290V374" stroke="var(--green)" stroke-width="5" /><text x="715" y="420" text-anchor="middle">$3,078,000</text>
<circle cx="1462" cy="332" r="14" fill="var(--text)" />
<text x="1680" y="420" text-anchor="end" font-weight="500">$112,000 apart: investigate</text>
small The green band is the expectation, give or take $30,000. The dot is the recorded amount
[phone]
svg h=560
<text x="0" y="40">Interest</text>
<rect x="0" y="64" width="270" height="84" fill="var(--tint)" /><rect x="0" y="64" width="4" height="84" fill="var(--green)" /><rect x="266" y="64" width="4" height="84" fill="var(--green)" />
<path d="M135 64V148" stroke="var(--green)" stroke-width="5" /><text x="135" y="196" text-anchor="middle">$240,000</text>
<circle cx="162" cy="106" r="14" fill="var(--text)" />
<text x="760" y="40" text-anchor="end" font-weight="500">$6,000 apart: accept</text>
<text x="0" y="310">Payroll</text>
<rect x="0" y="334" width="270" height="84" fill="var(--tint)" /><rect x="0" y="334" width="4" height="84" fill="var(--green)" /><rect x="266" y="334" width="4" height="84" fill="var(--green)" />
<path d="M135 334V418" stroke="var(--green)" stroke-width="5" /><text x="135" y="466" text-anchor="middle">$3,078,000</text>
<circle cx="639" cy="376" r="14" fill="var(--text)" />
<text x="760" y="530" text-anchor="end" font-weight="500">$112,000 apart: investigate</text>
small The green band is the expectation, give or take $30,000. The dot is the recorded amount
```

Splitting an account does not multiply what the auditor can accept. If payroll were compared month by month, twelve differences of \$25,000 in the same direction would each be under \$30,000 and would add up to \$300,000, twice performance materiality. So the auditor looks at the pieces and at their sum. The government's manual says the same: when the data are split up, the limit still applies to the year.

<Picture name="bond" />

The interest on the national debt shows how much a few percent can be. At the end of fiscal 2025 and 2026, the federal debt held by the public was \$30.3 trillion and \$32.4 trillion. Take the average balance of each kind of security, times its average rate, and you would expect about \$1,043 billion of interest for fiscal 2026. The [audited schedules](https://www.gao.gov/assets/gao-27-108795.pdf) show \$1,084 billion. The difference is less than 4%, and it is about \$40 billion. (The expectation is ours, not that of GAO, which audits the schedules and gave them a clean opinion.) The main thing it left out is in the notes: \$70 billion of inflation adjustments on inflation-protected securities, which their average stated rates of about 1% do not include. That is more than the whole gap, so the rest of our estimate runs a little high. A gap can mean that the books are wrong, or that the expectation is missing a piece.

<MultipleChoice id="MCQ-AUD-01965">

Bear Co.'s recorded payroll expense is \$8,200,000, which is 2.5% above the auditor's expectation of \$8,000,000. Before comparing the two, the auditor set a threshold of \$60,000 for this procedure. What should the auditor do?

- Accept the expense, since 2.5% is a small difference
  > A small percentage of a large balance can still be a large amount. The threshold is \$60,000, not a percentage of payroll.
- Raise the threshold, since the expectation was close
  > A threshold that is changed after the comparison to fit the difference no longer tests anything.
- Propose an adjustment of \$200,000 to payroll expense
  > The difference is not yet a misstatement. The expectation may be missing something, so the auditor first looks for the cause.
- [o] Investigate, since the difference is \$200,000
  > The difference is \$8,200,000 - \$8,000,000 = \$200,000, more than three times the \$60,000 that the auditor decided to accept.

The threshold is an amount, set before the comparison from materiality and the assurance that the auditor wants. AICPA and PCAOB standards give no percentage for it, and a percentage of the account's own balance would be a poor guide: 2.5% sounds small, but of \$8,000,000 it is \$200,000. Since that is more than \$60,000, the auditor asks management for the reason, corroborates the answer, and performs other procedures if it cannot be corroborated.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01966">

The auditor of Polar Inc. compares rental revenue with an expectation month by month. The threshold for the year is \$40,000. In every month, recorded revenue is about \$30,000 more than expected. Which of the following is the best conclusion?

- [o] The differences need work, since they total \$360,000
  > All twelve point the same way, so they add up: 12 × \$30,000 = \$360,000, nine times the threshold for the year.
- No month needs work, since each is under the threshold
  > The \$40,000 is the most that the auditor accepts for the year. Splitting the account does not multiply it by twelve.
- Only the month with the largest difference needs work
  > No month stands out here. The pattern across all of them is what needs an explanation.
- The auditor should set a threshold of \$40,000 a month
  > Twelve limits of \$40,000 could let as much as \$480,000 of differences for the year go unexamined.

Comparing by month makes an expectation more precise, but it does not raise the amount that the auditor can leave unexplained. So the auditor looks at the pieces and at their sum. Differences in opposite directions may offset, but twelve in the same direction suggest one cause that runs all year, such as rent recorded for units that are empty, or an expectation that leaves out a rent increase. The auditor looks for that cause and corroborates it.

```drawing
id: FIG-AUD-00884
# Twelve small differences add up to one large one
text: Two bars. The threshold for the year is $40,000. Twelve monthly differences of $30,000 make $360,000, nine times as much.
stack max=360000 Threshold for the year
- gray 40000 $40,000
stack max=360000 $30,000 in each of 12 months: $360,000
- green 30000
- green 30000
- green 30000
- green 30000
- green 30000
- green 30000
- green 30000
- green 30000
- green 30000
- green 30000
- green 30000
- green 30000
```

</MultipleChoice>

### Step 5: Investigate Significant Differences {/* #step-5-investigate-significant-differences */}

<Picture name="manager-says" />

The auditor investigates any difference above the threshold. AICPA auditing standards also require investigating fluctuations or relationships that are **inconsistent with other relevant information**, even when the recorded amount is close to expectations. The absence of an expected change is a warning sign too: if Bear Co. doubled its sales force but recorded flat commission expense, the auditor wants to know why. For each such difference, the auditor:

1. **Inquires** of management for an explanation
2. **Corroborates** the explanation with evidence; an explanation alone is not evidence
3. Performs **other procedures** if the explanation cannot be corroborated

**Example:** Panda Properties' electricity cost \$900,000 in Year 1 and \$905,000 in Year 2. Next to last year, nothing stands out. But the price of electricity rose 10%, and the buildings used the same amount of power, so the auditor expected \$990,000. The books are \$85,000 short of that, and a bill may be missing.

A difference that cannot be explained and corroborated means the procedure has not provided the planned assurance. The auditor treats it as a potential misstatement, evaluates it with the other misstatements found in the audit, and usually performs tests of details on the account.

For every substantive analytical procedure, AICPA auditing standards require the auditor to document the expectation and the factors considered in developing it, the results of the comparison, and any additional procedures performed on significant differences and their results. PCAOB standards require the same documentation when a substantive analytical procedure is the principal procedure for a significant assertion.

<MultipleChoice id="MCQ-AUD-00532">

Bear Co. pays its sales staff commissions of 5% of sales. In Year 2, Bear doubled its sales force, and sales rose from \$8,000,000 to \$10,000,000. Recorded commission expense was \$400,000 in Year 1 and \$402,000 in Year 2. The auditor will investigate any change from the prior year greater than \$30,000. What should the auditor do?

- [o] Investigate, since flat commissions conflict with higher sales
  > AICPA auditing standards require investigating relationships that are inconsistent with other relevant information, even when the amount is close to expectations. Commissions of 5% of \$10,000,000 would be about \$500,000.
- Accept the expense, since its change is within the \$30,000 threshold
  > Passing the trend comparison is not enough. An expected change that did not happen, here commissions that did not rise with sales, is itself a warning sign.
- Accept the expense once management gives a reasonable explanation
  > An explanation alone is not evidence. The auditor must corroborate it, for example with commission agreements and payroll records.
- Propose an adjustment of \$98,000 to commission expense
  > The \$98,000 gap (\$500,000 - \$402,000) is not yet a misstatement. The auditor first inquires and corroborates; only a difference that cannot be explained is treated as a potential misstatement.

With commissions at 5% of sales, expected commission expense is 5% × \$10,000,000 = \$500,000, yet recorded expense barely moved. The \$2,000 change from Year 1 passes the \$30,000 threshold, but AICPA auditing standards also require the auditor to investigate fluctuations or relationships that are inconsistent with other relevant information, and the absence of an expected change is a warning sign. The auditor inquires of management, corroborates the explanation with evidence, and performs other procedures if it cannot be corroborated. A difference that remains unexplained is treated as a potential misstatement.

```drawing
id: FIG-AUD-00885
# No change is the warning when sales rise
text: Bars to compare. Year 1: 5% of $8,000,000: $400,000 recorded. Year 2: 5% of $10,000,000 is $500,000: $402,000 recorded and $98,000.
stack max=500000 Year 1: 5% of $8,000,000
- gray 400000 $400,000 recorded
stack max=500000 Year 2: 5% of $10,000,000 is $500,000
- gray 402000 $402,000 recorded
- (hatch) 98000 $98,000
```

</MultipleChoice>

#### An Explanation Needs an Amount {/* #an-explanation-needs-an-amount */}

An explanation can be true and still not be enough. "We were busy, so there was a lot of overtime" says why payroll might be higher than expected. It does not say how much higher, so it cannot show that overtime, rather than an error, is the whole difference.

<Picture name="time-cards" />

**Example:** Cub Co.'s recorded payroll is \$112,000 over the auditor's expectation, and the threshold is \$30,000. Management says that the cause is overtime.

- **Ask for the amount:** Management's records show 2,500 hours of overtime at an average of \$36 an hour, or \$90,000.
- **Corroborate it:** The auditor agrees a sample of the hours to approved time sheets, and the rates to the approved pay rates.
- **Update the expectation:** \$3,078,000 + \$90,000 = \$3,168,000.
- **Compare again:** \$3,190,000 - \$3,168,000 = **\$22,000**, inside the threshold.

If management's explanation gives only a direction without a corroborated dollar amount, or cannot be supported, the auditor either refines the expectation and compares again or sets the analytical procedure aside and performs tests of details.

<RealExample logos="netflix" title="Interest that the notes alone do not explain">

<Picture name="projector" />

Netflix reported \$777 million of interest expense in its [annual report for 2025](https://www.sec.gov/Archives/edgar/data/1065280/000106528026000034/nflx-20251231.htm). Its notes have fixed rates that average about 4.75%, and it owed \$15,653 million on them at the start of the year and \$14,519 million at the end. The average balance of \$15,086 million times 4.75% is an expectation of about \$717 million (ours, not its auditor's), so the books are about \$60 million higher. "We borrowed more" cannot be the reason, because the notes went down. The report gives a reason with an amount: in December 2025, Netflix arranged a \$59 billion bridge loan for a planned purchase of Warner Bros., and although it had borrowed nothing under it by the end of the year, about \$60 million of interest expense came from arranging the financing. An auditor would look at the loan agreement and the fees.

```drawing
id: FIG-AUD-00195
# Netflix's reason covers the rest of its interest expense
text: Netflix reported $777 million of interest expense for 2025. The expectation from its notes explains about $717 million, and arranging the bridge loan explains about $60 million.
slide: aud/8.5/back/2
stack max=777 Interest expense in the annual report, in millions
- gray 777 $777
stack max=777 What we can explain
- green 717 $717 ;; Interest on the notes
- green 60 $60 ;; The bridge loan
```

The report also says that interest on the notes was \$716 million, so our expectation was very close, and part of that is luck. Three notes were repaid in February and June. Note by note, counting those three only until they were repaid, the expectation would be about \$700 million.

</RealExample>

<MultipleChoice id="MCQ-AUD-01967">

Kodiak Corp.'s recorded freight expense exceeds the auditor's expectation by \$90,000. The threshold is \$25,000. Which of the following explanations, once corroborated, would be enough for the auditor to accept the recorded amount?

- Fuel prices and the miles driven both rose this year
  > This may be true, and it gives a direction but no amount. It cannot show that it accounts for \$90,000 rather than \$10,000.
- A new delivery route added \$20,000 of freight expense
  > This has an amount, but it leaves \$90,000 - \$20,000 = \$70,000 unexplained, well over the threshold.
- A refund from a carrier cut freight expense by \$75,000
  > A refund makes the expense lower, and the books are too high. Counting it would widen the difference to \$165,000.
- [o] A fuel surcharge added \$75,000 of freight expense
  > The amount is in the right direction and leaves \$90,000 - \$75,000 = \$15,000, which is within the \$25,000 threshold.

A useful explanation has a direction, an amount, and support. The auditor adds the corroborated amount to the expectation and compares again: whatever is left has to be within the threshold. The surcharge explains \$75,000 of the \$90,000, so \$15,000 remains and the auditor can stop. "Prices and miles rose" may be the true cause, but until management puts an amount on it and the auditor supports that amount, an error could make up the rest.

```drawing
id: FIG-AUD-00886
# The surcharge leaves less than the threshold
text: Bars to compare. The $90,000 difference: $75,000 (fuel surcharge) and $15,000 (left). Threshold: $25,000.
stack max=90000 The $90,000 difference
- gray 75000 $75,000 ;; Fuel surcharge
- green 15000 $15,000 ;; Left
stack max=90000 Threshold
- gray 25000 $25,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01968">

Recorded payroll expense at Panda Industries is higher than the auditor's expectation. Management attributes \$90,000 of the difference to 2,000 hours of overtime at \$45 an hour. Which of the following would best corroborate this explanation?

- Multiplying the 2,000 hours by the \$45 rate again
  > This checks the arithmetic. It does not show that anybody worked the hours or was paid the rate.
- Asking the payroll manager whether overtime rose
  > Another inquiry gives a second opinion from inside the company, and an answer about direction rather than amount.
- [o] Agreeing the hours and rates to approved records
  > Approved time sheets and authorized pay rates support both parts of the amount, the 2,000 hours and the \$45.
- Comparing the year's overtime with the prior year's
  > A rise from last year is consistent with the explanation, but it does not show that this year's hours are real.

An explanation is not evidence until the auditor corroborates it. Management's has the right form, because it names an amount and how it was built: 2,000 hours × \$45 = \$90,000. Each part then needs support from outside the explanation, such as a sample of the hours agreed to time sheets that supervisors approved, and the rates agreed to authorized pay rates. If the records support only 1,200 hours, the overtime explains \$54,000, and the rest of the difference is still open.

</MultipleChoice>

### Worked Example {/* #worked-example */}

<Picture name="price-list" />

Sloth Security sells alarm monitoring under monthly contracts. The auditor plans a substantive analytical procedure for revenue.

1. **Suitability:** Revenue is driven by the number of contracts and the monthly fee, a stable relationship.
2. **Reliability:** The contract count comes from the customer master file, which the auditor reconciled to signed contracts; ITGCs over the billing system were tested.
3. **Expectation:** Sloth had 400 active contracts all year at \$250 per month. Expected revenue is 400 × \$250 × 12 = **\$1,200,000**.
4. **Threshold and comparison:** The auditor sets a threshold of \$40,000. Recorded revenue is \$1,265,000, a difference of \$65,000, which exceeds the threshold.
5. **Investigation:** Management explains that the monthly fee rose to \$275 on October 1. The auditor inspects the price-change notice sent to customers and a sample of October to December invoices, which confirm the new price. The refined expectation is (400 × \$250 × 9) + (400 × \$275 × 3) = \$900,000 + \$330,000 = **\$1,230,000**. The remaining difference of \$35,000 is within the threshold, so the auditor accepts recorded revenue for this procedure.

Notice that management's explanation did not end the work. The auditor corroborated it and then refined the expectation.

```drawing
id: FIG-AUD-00196
# Is Sloth's revenue within $40,000 of the expectation?
text: Sloth's recorded revenue of $1,265,000 against two expectations, each with a threshold of $40,000 either way. The first expectation is $1,200,000, and recorded revenue is $65,000 away, outside the threshold. After the price rise is confirmed and included, the expectation is $1,230,000, and recorded revenue is $35,000 away, inside the threshold.
slide: aud/8.4/limit
svg h=505
<text x="1680" y="40" text-anchor="end" font-weight="500">Recorded: $1,265,000</text>
<text x="0" y="136">First expectation</text>
<rect x="515" y="80" width="763" height="84" fill="var(--tint)" /><rect x="515" y="80" width="4" height="84" fill="var(--green)" /><rect x="1274" y="80" width="4" height="84" fill="var(--green)" />
<path d="M897 80V164" stroke="var(--green)" stroke-width="5" /><text x="897" y="210" text-anchor="middle">$1,200,000</text>
<circle cx="1517" cy="122" r="14" fill="var(--text)" />
<text x="1680" y="258" text-anchor="end" font-weight="500">$65,000 apart: investigate</text>
<text x="0" y="376">After the price rise</text>
<rect x="802" y="320" width="763" height="84" fill="var(--tint)" /><rect x="802" y="320" width="4" height="84" fill="var(--green)" /><rect x="1561" y="320" width="4" height="84" fill="var(--green)" />
<path d="M1183 320V404" stroke="var(--green)" stroke-width="5" /><text x="1183" y="450" text-anchor="middle">$1,230,000</text>
<circle cx="1517" cy="362" r="14" fill="var(--text)" />
<text x="1680" y="498" text-anchor="end" font-weight="500">$35,000 apart: accept</text>
small The green band is the expectation, give or take $40,000
[phone]
svg h=580
<text x="760" y="40" text-anchor="end" font-weight="500">Recorded: $1,265,000</text>
<text x="0" y="106">First expectation</text>
<rect x="50" y="120" width="480" height="84" fill="var(--tint)" /><rect x="50" y="120" width="4" height="84" fill="var(--green)" /><rect x="526" y="120" width="4" height="84" fill="var(--green)" />
<path d="M290 120V204" stroke="var(--green)" stroke-width="5" /><text x="290" y="250" text-anchor="middle">$1,200,000</text>
<circle cx="680" cy="162" r="14" fill="var(--text)" />
<text x="760" y="300" text-anchor="end" font-weight="500">$65,000 apart: investigate</text>
<text x="0" y="376">After the price rise</text>
<rect x="230" y="390" width="480" height="84" fill="var(--tint)" /><rect x="230" y="390" width="4" height="84" fill="var(--green)" /><rect x="706" y="390" width="4" height="84" fill="var(--green)" />
<path d="M470 390V474" stroke="var(--green)" stroke-width="5" /><text x="470" y="520" text-anchor="middle">$1,230,000</text>
<circle cx="680" cy="432" r="14" fill="var(--text)" />
<text x="760" y="570" text-anchor="end" font-weight="500">$35,000 apart: accept</text>
small The green band is the expectation, give or take $40,000
```

<RealExample logos="dominos" title="Advertising fees that an auditor can predict">

<Picture name="pizza" />

You could run the same procedure on a real company. Domino's [annual report for fiscal 2025](https://www.sec.gov/Archives/edgar/data/1286681/000119312526062321/dpz-20251228.htm) says that each U.S. store owes 6% of its sales to an advertising fund. Take the sales of all U.S. stores, subtract those of the stores that Domino's owns, and franchisees sold about \$9.6 billion. That subtraction is ours, and so is the expectation: 6% of those sales, or about \$575 million. Domino's recorded about \$559 million of advertising fees from them, less than 3% lower. The report has an explanation: some stores pay less because of "certain incentives and waivers." An auditor would ask for the list of waivers and see whether it adds up to the difference.

The difference can also be in the expectation. The stores generally pay a royalty of 5.5% of sales too, so the same \$9.6 billion gives about \$527 million, and Domino's recorded about \$677 million. That is about \$150 million more, but the line is called "royalties and fees," and it also holds a technology fee, which was 37.5 cents for each digital order that year. An auditor would add that fee to the expectation and then compare again.

</RealExample>

<MultipleChoice id="MCQ-AUD-00533">

According to its lenders' confirmations, Panda Industries had \$5,000,000 of 6% notes payable outstanding throughout Year 2 and borrowed another \$2,000,000 at 8% on April 1, Year 2. What is the auditor's expectation of interest expense for Year 2?

- \$340,000
  > This includes only three months of interest on the new note, as if it ran from January through March. The note was outstanding from April 1 to December 31, nine months.
- \$390,000
  > This applies the 6% rate to the new note. The new note bears 8%, and the lender confirmed that rate.
- [o] \$420,000
  > Interest on the original notes is \$5,000,000 × 6% = \$300,000, and on the new note \$2,000,000 × 8% × 9/12 = \$120,000.
- \$460,000
  > This charges a full year of interest on the new note. It was borrowed on April 1, so only nine months of interest accrued in Year 2.

Expected interest expense is \$300,000 + \$120,000 = \$420,000, built from data the auditor has tested (the confirmed principal amounts and rates). If recorded interest expense differs from the expectation by more than the threshold, the auditor asks management for an explanation, corroborates it with evidence such as the loan documents, and performs other procedures if it cannot be corroborated. A difference that remains unexplained is treated as a potential misstatement.

```drawing
id: FIG-AUD-00888
# The second loan runs for nine months, not twelve
text: A timeline of Year 2. The $5,000,000 at 6% runs for the whole year and costs $300,000. The $2,000,000 at 8% runs from April 1 and costs $120,000.
timeline 0..12 pad=0
- 0 w=300 January 1
- 3 w=300 April 1
- 12 w=300 December 31
- span gray 0..12 $5,000,000 at 6%: $300,000
- span green row=2 3..12 $2,000,000 at 8%: $120,000
```

</MultipleChoice>

---

## The Overall Review Near the End of the Audit {/* #the-overall-review-near-the-end-of-the-audit */}

Near the end of the audit, the auditor steps back and reads the financial statements as a whole. Do the amounts and relationships make sense given everything learned about the entity, its industry, and the economy? This review often uses the same comparisons as planning (trends, ratios, the current year against expectations) but with audited figures.

<Picture name="aud/8.6/second-look" />

If the review reveals a previously unrecognized risk of material misstatement, for example an unexplained jump in a ratio that no audit work addressed, the auditor revises the risk assessment and performs additional procedures before issuing the report. The auditor specifically considers whether the results point to a previously unrecognized risk of material misstatement **due to fraud**, such as revenue that rose sharply in the last month of the year while cash collections did not.

That is why revenue belongs in this review under both sets of standards, and PCAOB standards ask the auditor to compare it through the end of the period. Management's explanations need support here too. If an explanation is implausible, conflicts with other evidence, or is too vague to check, the auditor performs more procedures instead of accepting it.

<MultipleChoice id="MCQ-AUD-00534">

The auditor's overall review of Grizzly Inc. shows that December revenue was 30% of the year's revenue, compared with about 10% in prior years, and that receivables nearly doubled. None of the audit procedures performed addressed December sales. What should the auditor do?

- [o] Revise the risk assessment and perform additional audit procedures
  > A previously unrecognized risk found in the overall review leads the auditor to revise the risk assessment and perform further procedures before issuing the report, including considering whether the pattern points to fraud.
- Document the pattern, since the overall review provides no substantive evidence
  > The overall review is not a substantive test, but the auditor cannot ignore what it reveals. A pattern that no audit work addressed calls for more procedures.
- Report the pattern to the audit committee as a significant deficiency
  > A spike in sales is not itself a control deficiency. The auditor first needs evidence about whether December revenue is misstated.
- Issue the report and plan to address December sales in next year's audit
  > The risk concerns the current year's financial statements, so it must be resolved before the auditor issues the report, whatever the deadline.

The overall review near the end of the audit asks whether the statements, read as a whole, are consistent with what the auditor learned. If it reveals a previously unrecognized risk of material misstatement, the auditor revises the risk assessment and performs additional procedures before issuing the report. Revenue that spikes in the last month while receivables pile up is a classic sign of improper revenue recognition, so the auditor also considers whether it points to a risk of fraud, for example by testing December sales for cutoff and occurrence.

</MultipleChoice>

### When Two Amounts Do Not Fit Together {/* #when-two-amounts-do-not-fit-together */}

An account can look reasonable next to last year and still conflict with another account. Reading related amounts side by side is what the overall review adds to the tests of each account.

**Example:** The audit of Grizzly Supply Co., a private company that sells tools to builders, is almost done. Its salespeople earn a commission of 5% of sales. The auditor compares the audited amounts of two years:

| | Year 1 | Year 2 |
|---|---:|---:|
| Sales, January to November | \$7,200,000 | \$7,000,000 |
| Sales, December | 800,000 | 3,000,000 |
| Sales for the year | 8,000,000 | 10,000,000 |
| Receivables at year-end | 900,000 | 2,800,000 |
| Sales commissions | 400,000 | 404,000 |

- **Too much change:** December went from 10% of the year's sales to 30%, and receivables tripled. Few of the auditor's tests covered December.
- **Too little change:** Commissions look fine next to last year, but 5% of \$10,000,000 is \$500,000, so the books are \$96,000 short. Turned around, \$404,000 ÷ 5% = \$8,080,000, so nobody earned a commission on \$1,920,000 of the recorded sales.

```drawing
id: FIG-AUD-01708
# Nobody earned a commission on $1,920,000 of sales
text: Grizzly Supply Co. recorded $10,000,000 of sales. The commissions in the books, $404,000 at 5%, pay for only $8,080,000 of them. Nobody earned a commission on the other $1,920,000.
slide: aud/8.15/quiet/4
stack max=10000000 Sales in the books: $10,000,000
- gray 8080000 $8,080,000 ;; With a commission
- green 1920000 $1,920,000 ;; With none
```

Management says that customers ordered early to beat a price increase in January, and that the salespeople gave up their commissions on those orders. The auditor finds no announcement of new prices and no signed agreement, so neither explanation is supported. January's credit memos then show that customers returned \$1,900,000 of the goods shipped in December. Without those sales, sales are \$8,100,000, a 5% commission is \$405,000, and receivables are \$900,000, and the amounts fit together again.

The auditor has found a risk that planning missed, and it may be fraud. Before issuing the report, the auditor revises the risk assessment, inspects orders and shipping records for December's sales, asks customers about any right to return the goods, and takes the matter to those charged with governance if it may involve fraud.

---

## Analytics and Technology {/* #analytics-and-technology */}

Data analytics software has made analytical procedures far more powerful. Auditors can build expectations from disaggregated data, run regressions on thousands of data points, and visualize trends across every location. The underlying logic is unchanged: reliable data, a precise expectation, a defined threshold, and corroborated explanations. The [Audit Data Analytics](./audit-data-analytics.md) chapter covers the tools, data preparation, and visualizations.

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| **Definition** | Evaluating financial information through plausible relationships among financial and nonfinancial data |
| **Required uses** | Risk assessment and the overall review near the end of the audit |
| **Optional use** | Substantive procedures |
| **Suitability** | Best for large volumes with predictable relationships; not enough alone for significant risks |
| **Precision** | Improved by disaggregation, predictable relationships, reliable data, and more rigorous techniques |
| **Investigating differences** | Inquire, corroborate, and perform other procedures; unexplained differences are potential misstatements |
| **Documentation** | Expectation and its basis, comparison results, and follow-up for every substantive analytical procedure (under AICPA standards, and for principal procedures under PCAOB standards) |
| **Final review** | Required near the end of the audit; consider whether results reveal a new risk, including fraud risk |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00535">

To test Bear Co.'s rental revenue, the auditor multiplies the units leased each month, taken from tested lease records, by their fixed rents. Which type of analytical procedure is this, and does rental revenue generally suit a substantive analytical procedure, respectively?

- Ratio analysis; yes
  > Ratio analysis compares ratios such as gross margin with prior periods, budgets, or the industry. Building an estimate from units and rents is a different technique.
- [o] Reasonableness test; yes
  > An independent estimate built from operating data (units leased times rent) is a reasonableness test, and income statement accounts with stable, predictable relationships, such as rental revenue, suit substantive analytical procedures well.
- Reasonableness test; no
  > The type is right, but income statement accounts driven by predictable relationships are among the best suited to substantive analytical procedures. Balance sheet accounts, which a few unusual transactions can move, often suit them less well.
- Regression analysis; yes
  > A regression uses a statistical model of the relationship between the account and its drivers. Multiplying units by rent is a direct estimate, not a statistical model.

A reasonableness test builds an independent estimate of an amount from operating data, such as units times price, and typically gives moderate to high precision. Here the units leased each month come from tested lease records and the rents are fixed by the leases, so the relationship is plausible and predictable. That is why income statement accounts such as rental revenue often suit substantive analytical procedures better than balance sheet accounts, which are snapshots that a few unusual transactions can affect.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00536">

The auditor of Kodiak Corp., an issuer, identifies a significant risk that large year-end contracts overstate revenue. Relying on effective controls, the auditor plans only one substantive procedure, an analytical procedure using tested, disaggregated shipping data. Is the substantive plan acceptable under PCAOB standards?

- Acceptable, since the auditor will rely on effective controls
  > Reliance on controls does not remove the requirement. AICPA standards require tests of details for a significant risk only when the response is substantive procedures alone, but PCAOB standards require them for every significant risk.
- Acceptable, since the expectation uses disaggregated, tested data
  > Disaggregated data from a tested source make the expectation more precise, but precision does not replace the tests of details that a significant risk requires in an audit of an issuer.
- [o] Not acceptable, since tests of details are required for the risk
  > PCAOB standards require tests of details for every significant risk, so an analytical procedure, however precise, cannot be the only substantive response.
- Not acceptable, since analytical procedures cannot be substantive evidence
  > Substantive analytical procedures can provide evidence, alone or with tests of details. The problem is the significant risk, not analytical procedures as such.

Analytical procedures are rarely enough by themselves for a significant risk. Under AICPA standards, tests of details are required when the auditor responds to a significant risk with substantive procedures only. PCAOB standards go further and require tests of details for every significant risk, so Kodiak's auditor must add them, for example by matching recorded sales near year-end to contracts and shipping documents, even though controls are effective and the analytical procedure is precise. The analytical procedure may still supplement those tests.

```drawing
id: FIG-AUD-00891
# Good controls do not save the plan for an issuer
text: A table. Substantive procedures only, AICPA: Tests of details; PCAOB: Tests of details. Effective controls relied on too, AICPA: Not always required; PCAOB: Tests of details.
table Significant risk | AICPA | PCAOB
- Substantive procedures only | Tests of details | Tests of details
- Effective controls relied on too | Not always required | __Tests of details__
[phone]
table Tests of details? | AICPA | PCAOB
- Substantive only | Required | Required
- With controls too | Not always | __Required__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00537">

Grizzly Inc.'s tested payroll system shows 120 employees from January through June and 130 from July through December, at average pay of \$5,000 per month. Recorded wages are \$7,640,000, performance materiality is \$200,000, and the investigation threshold is \$100,000. What is the auditor's expectation, and should the auditor investigate the difference, respectively?

- \$7,200,000; yes
  > This uses 120 employees for all 12 months. Headcount rose to 130 on July 1, so the second half of the year needs the higher count.
- \$7,500,000; no
  > The expectation is right, but this compares the \$140,000 difference with performance materiality. The auditor compares it with the \$100,000 threshold set for the procedure.
- [o] \$7,500,000; yes
  > The expectation is (120 × \$5,000 × 6) + (130 × \$5,000 × 6) = \$3,600,000 + \$3,900,000 = \$7,500,000, and the \$140,000 difference exceeds the \$100,000 threshold.
- \$7,800,000; yes
  > This uses 130 employees for all 12 months. Grizzly had only 120 employees from January through June.

A reasonableness test builds the expectation from tested operating data: (120 × \$5,000 × 6) + (130 × \$5,000 × 6) = \$7,500,000. Recorded wages of \$7,640,000 exceed the expectation by \$140,000, more than the \$100,000 threshold the auditor set for differences accepted without further investigation. The auditor therefore asks management for an explanation, corroborates it with evidence, and performs other procedures if it cannot be corroborated. Performance materiality informs the threshold but is not the figure the difference is compared with.

```drawing
id: FIG-AUD-00892
# The threshold decides, not performance materiality
text: Columns. Threshold: $100,000. The difference: $140,000. Performance materiality: $200,000. Recorded wages of $7,640,000, less $7,500,000 expected.
columns h=320 $
- gray Threshold | 100000
- green The // difference | 140000
- gray Performance // materiality | 200000
small Recorded wages of $7,640,000, less $7,500,000 expected.
[phone]
stack max=200000 Threshold
- gray 100000 $100,000
stack max=200000 Difference from the $7,500,000 expected
- green 140000 $140,000
stack max=200000 Performance materiality
- gray 200000 $200,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00538">

The auditor of Panda Industries, a nonissuer, tests interest expense with a substantive analytical procedure. The difference between the expectation and the recorded amount fell within the auditor's threshold. Which of the following must the auditor document for this procedure?

- [o] The expectation and the factors considered in developing it
  > AICPA auditing standards require documenting the expectation and its basis, the results of the comparison, and any additional procedures performed on significant differences.
- Management's written approval of the expectation before comparing
  > The expectation is the auditor's own, developed independently. Management does not approve it, and the standard requires no such approval.
- A comparison of the expectation with industry averages for interest
  > Industry data may help build some expectations, but no comparison with industry averages is required, and industry figures may not fit Panda's borrowings.
- Tests of details performed on each interest payment made in the year
  > A substantive analytical procedure can provide evidence without tests of details on every item. The standard requires documenting the procedure, not adding tests of details.

For every substantive analytical procedure, AICPA auditing standards require the auditor to document the expectation and the factors considered in developing it, the results of the comparison of the expectation with the recorded amount, and any additional procedures performed in response to significant differences, with their results. Because Panda's difference fell within the threshold, there were no significant differences to follow up, but the expectation, its basis, and the comparison must still be documented. PCAOB standards have a similar requirement when the procedure is the principal procedure for a significant assertion.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00539">

The auditor of Sloth Security performed analytical procedures during planning and used substantive analytical procedures to test revenue and payroll. Near the end of the audit, a staff member asks how the analytical procedures performed now differ from those performed in planning. Which of the following is true of the analytical procedures performed near the end of the audit?

- They are optional when substantive analytical procedures were performed
  > The overall review near the end of the audit is required in every audit, whatever substantive procedures were used.
- They are the main source of substantive evidence for revenue
  > The overall review is not a substantive test. Its purpose is an overall conclusion about the statements, and it may reveal risks that call for more work.
- They must use data broken down by month and location
  > Disaggregation is how the auditor makes a substantive expectation precise. The overall review reads the statements as a whole and often uses the same comparisons as planning.
- [o] They use audited figures to judge whether the statements make sense
  > The overall review often uses the same comparisons as planning, but with audited figures, to conclude whether the statements are consistent with the auditor's understanding of the entity.

Analytical procedures are required twice: in risk assessment, where the auditor works with unaudited, high-level data to point toward risks, and near the end of the audit, where the auditor reads the financial statements as a whole. The final review often uses the same trends and ratios as planning, but now with audited figures, to judge whether the amounts and relationships make sense given everything the auditor has learned. If it reveals a previously unrecognized risk, including a risk of fraud, the auditor revises the risk assessment and performs additional procedures.

</MultipleChoice>
