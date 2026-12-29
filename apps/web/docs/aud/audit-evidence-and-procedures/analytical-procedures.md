---
uid: aud-analytical-procedures
description: "Analytical procedures in planning, as substantive tests, and in the overall review: when each is required. Free AUD chapter with practice questions."
---

# Analytical Procedures

**Analytical procedures** evaluate financial information by studying **plausible relationships** among financial and nonfinancial data. The auditor builds an expectation of what an amount or ratio should be and compares it with what was recorded; a large unexplained difference points to a possible misstatement. Few tools are as versatile. Analytical procedures are required when planning the audit, optional as substantive evidence, and required again at the end. This chapter covers the types of analytical procedures, when each use is required, the step-by-step process for a substantive analytical procedure with a worked example, and the final overall review.

The AICPA standards are AU-C 315 (risk assessment) and AU-C 520 (substantive and final analytical procedures). The PCAOB counterparts are AS 2110, AS 2305, and AS 2810.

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
# How close is each expectation likely to be?
text: Four bars around the right amount. A trend, such as last year's amount, has the widest bar and is the least precise. Then come a ratio, a reasonableness test such as units times price, and a regression, whose narrow bar makes it the most precise.
slide: aud/8.2/number/3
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

Ratio analysis pays off when the auditor knows which way a misstatement would push a ratio. Two ratios do much of the work for receivables and inventory.

**Days' sales in receivables** is year-end accounts receivable divided by average daily credit sales (credit sales divided by 365). Fictitious credit sales and accounts that will never be collected both swell receivables relative to sales, so the ratio rises. A rise with no change in credit terms or customers points the auditor toward the **existence** and **valuation** of receivables and the **occurrence** of revenue.

**Inventory turnover** is cost of goods sold divided by average inventory. Obsolete goods that should have been written down, or quantities overstated in the count, swell inventory without adding to cost of goods sold, so turnover falls. A fall points toward the **valuation** and **existence** of inventory.

**Example:** Kodiak Corp.'s credit terms and customers did not change in Year 2.

| Item | Year 1 | Year 2 |
|---|---:|---:|
| Credit sales | \$7,300,000 | \$8,030,000 |
| Average daily credit sales (credit sales divided by 365) | 20,000 | 22,000 |
| Year-end accounts receivable | 600,000 | 990,000 |
| Days' sales in receivables | 30 days | 45 days |

Customers are taking half again as long to pay, or some of the receivables are not real. The auditor plans more work on the existence of receivables, such as confirmations, on the allowance for credit losses, and on the cutoff and occurrence of revenue.

<Logos of="sunbeam" />

Sunbeam, which made blenders, toasters, and grills, reported net earnings of \$109 million for 1997, after a loss the year before. Anyone who read its [annual report](https://www.sec.gov/Archives/edgar/data/3662/0000950170-98-000413.txt) could have worked out these growth rates, which are our arithmetic:

```drawing
# What grew faster than Sunbeam's sales in 1997?
text: Growth at Sunbeam in 1997, worked out from its annual report. Sales grew 19%, receivables grew 38%, and inventories grew 58%.
slide: aud/8.3/hook/2
columns h=320 % lines=1
- gray Sales | 19%
- green Receivables | 38%
- green Inventories | 58%
```

Receivables grew about twice as fast as sales, and inventories about three times as fast. The company put the higher receivables down to "increased sales in 1997." In November 1998 it [restated the year](https://www.sec.gov/Archives/edgar/data/3662/0000950170-98-002145.txt), and net earnings fell to \$38 million. The ratios did not prove that anything was wrong. They showed where to look.

<MultipleChoice id="MCQ-AUD-00524">

The auditor of Grizzly Inc. computes days' sales in receivables during planning. Grizzly's credit sales were \$3,650,000 in Year 1 and \$4,380,000 in Year 2. Its accounts receivable were \$300,000 at December 31, Year 1, and \$600,000 at December 31, Year 2. Its gross margin was 35% in both years. Using year-end receivables and a 365-day year, what is Grizzly's days' sales in receivables for Year 2?

- 25 days
  > This divides the Year 1 receivables (\$300,000) by Year 2 daily sales (\$12,000). The ratio pairs each year's receivables with that year's sales.
- 30 days
  > This is the Year 1 ratio (\$300,000 ÷ \$10,000). The question asks for Year 2.
- [o] 50 days
  > Year 2 daily credit sales are \$4,380,000 ÷ 365 = \$12,000, and \$600,000 ÷ \$12,000 = 50 days.
- 60 days
  > This divides the Year 2 receivables by Year 1 daily sales (\$10,000). Year 2 receivables are compared with Year 2 sales.

Days' sales in receivables is year-end receivables divided by average daily credit sales. For Year 2, daily credit sales are \$4,380,000 ÷ 365 = \$12,000, so the ratio is \$600,000 ÷ \$12,000 = 50 days, up from \$300,000 ÷ \$10,000 = 30 days in Year 1. Receivables doubled while sales rose 20%, which points the auditor toward the existence and valuation of receivables and the occurrence of revenue. The gross margin does not enter the computation.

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

</MultipleChoice>

### Analytical Procedures in Risk Assessment {/* #analytical-procedures-in-risk-assessment */}

At the planning stage, the auditor usually works with high-level data, such as annual or quarterly totals, so these procedures are not precise. Their job is to point the auditor toward areas that need attention.

**Example:** Planning the audit of Bear Co., the auditor compares this year's gross margin with the prior three years. Gross margin fell from 40% to 31% even though the industry was stable. The auditor treats inventory valuation and revenue cutoff as higher-risk areas and plans more work there.

#### Analytical Procedures Related to Revenue {/* #analytical-procedures-related-to-revenue */}

Because the auditor presumes a risk of fraud in revenue recognition, AU-C 240 requires the planning analytics to include procedures relating to **revenue**, and the auditor evaluates whether any unusual or unexpected relationships they reveal point to a risk of material misstatement due to fraud. PCAOB standards impose a similar requirement in audits of issuers. Three comparisons are especially useful:

- **Revenue by month and by product line** against prior periods, which shows a buildup at year-end that annual totals hide
- **Sales volume implied by recorded revenue against production capacity**: recording more sales than the plant could have produced suggests fictitious sales
- **Sales returns by month** just before and after year-end: heavy returns in January after a strong December can point to side agreements that let customers return goods, so the December sales may not be revenue at all

**Example:** Panda Industries' plant can make 100,000 units a year. Panda buys no finished goods, and its inventory was about the same at both year-ends, yet recorded revenue at Panda's average selling price implies 115,000 units sold. The auditor treats the occurrence of revenue as a fraud risk and plans procedures that respond to it, such as examining shipping records for sales near year-end.

```drawing
# Panda recorded more sales than its plant could make
text: Units at Panda Industries. The plant can make 100,000 units a year. The recorded revenue implies 115,000 units sold, which is 15,000 more than the plant could have made.
slide: aud/8.3/months/3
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

AU-C 240 requires the risk assessment analytics to include procedures relating to revenue, and the auditor evaluates whether unusual or unexpected relationships point to fraud risks. Comparing returns by month around year-end is one of the most telling: returns of 25% of December sales in January, against a 3% history, suggest that customers took goods they could send back, perhaps under side agreements, so some December revenue may never have been earned. The other results fit expectations.

</MultipleChoice>

---

## Substantive Analytical Procedures {/* #substantive-analytical-procedures */}

When an analytical procedure is used as **substantive evidence**, it must be designed with more care. The auditor works through five steps.

### Step 1: Determine Suitability {/* #step-1-determine-suitability */}

The auditor decides whether an analytical procedure suits the assertion and the assessed risk. Analytical procedures work best for large volumes of transactions whose relationships are **plausible and predictable** over time. That is why they often suit **income statement accounts** (interest expense, payroll, rental revenue) better than balance sheet accounts, which are snapshots that can be affected by a few unusual transactions.

Analytical procedures alone are rarely enough for a **significant risk**. When the auditor responds to a significant risk only with substantive procedures, those procedures must include tests of details, and PCAOB standards require tests of details for every significant risk.

<MultipleChoice id="MCQ-AUD-00528">

In the audit of Polar Inc., a nonissuer, the auditor identifies a significant risk that sales are recorded in Year 2 for goods shipped in Year 3. The auditor does not plan to rely on controls over shipping and billing and will respond with substantive procedures only. Polar's monthly sales follow a stable seasonal pattern. Which of the following responses meets AICPA standards?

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

Grizzly Inc. runs a chain of grocery stores whose staff, unlike most of the industry's, is mostly part-time. Its auditor plans a substantive analytical procedure for wages expense and is choosing the data for the expectation. Which source would give the most reliable basis for the expectation?

- Average wages per worker published by a national trade group
  > External data are generally reliable, but an industry average may not be comparable to Grizzly's mostly part-time workforce.
- The monthly wage budget management set as a stretch goal
  > A budget prepared as a stretch goal shows what management hopes for, not what it expects, so it is a weak basis for an expectation.
- A headcount summary the payroll clerk prepared, never tested
  > Data prepared by the employee who records payroll, with no tested controls or audit work behind it, is not reliable enough to build an expectation on.
- [o] Tested timekeeping hours times union contract pay rates
  > Hours from a system whose controls the auditor tested, multiplied by rates set in a contract with a third party, fit Grizzly's own workforce and come from reliable sources.

An expectation is only as good as the data behind it. The auditor considers the source (independent external sources are generally more reliable), comparability, nature and relevance (a stretch budget is not a prediction), and the controls over the data or whether they were tested. Timekeeping hours from a system with tested controls, priced at rates fixed in the union contract, give a reliable and relevant basis. The trade group's figures are external but do not fit a mostly part-time workforce.

</MultipleChoice>

### Step 3: Develop an Expectation {/* #step-3-develop-an-expectation */}

The auditor forms an independent expectation of the recorded amount. Precision depends on:

- **Disaggregation:** monthly amounts by product line or location give a far more precise expectation than an annual total
- **Predictability** of the relationship
- **Reliability** of the data
- **Type** of procedure (a reasonableness test or regression is more precise than a simple trend)

<MultipleChoice id="MCQ-AUD-00530">

Kodiak Corp. operates 12 hotels and reports room revenue of \$60,000,000. As a substantive analytical procedure, the auditor wants an expectation of room revenue precise enough to detect a misstatement of \$300,000. The auditor has tested the controls over Kodiak's reservation system, which records occupied room-nights and room rates. Which expectation would most likely be precise enough?

- Total room revenue for the current year compared with the prior year's total
  > A trend in annual totals is the least precise kind of expectation. It cannot detect a misstatement of half of one percent of revenue.
- Room revenue as a percentage of total revenue compared with the industry average
  > Industry averages may not fit Kodiak's hotels and markets, and a ratio of annual totals is too coarse to detect a small misstatement.
- Annual room revenue compared with the budget prepared by Kodiak's sales staff
  > A budget prepared by the sales staff may be a stretch goal rather than a prediction, and an annual comparison is not disaggregated.
- [o] Occupied room-nights times the average room rate, by hotel and by month
  > A reasonableness test built from tested operating data and broken down by hotel and month gives the most precise expectation of the four.

Precision depends on disaggregation, the predictability of the relationship, the reliability of the data, and the type of procedure. Multiplying occupied room-nights by the average rate is a reasonableness test, which is more precise than a trend or a ratio. Computing it for each of the 12 hotels for each month (144 expectations) catches differences that annual totals would average away, and the data come from a system whose controls the auditor tested. A trend, an industry ratio, or a sales budget could not reliably detect a \$300,000 misstatement in \$60,000,000 of revenue.

</MultipleChoice>

### Step 4: Set the Threshold and Compare {/* #step-4-set-the-threshold-and-compare */}

Before comparing, the auditor decides how large a difference can be accepted **without further investigation**. The threshold is based on materiality (usually performance materiality) and the assurance the auditor wants from the procedure. The auditor then compares the expectation with the recorded amount.

#### Higher Risk, Lower Threshold {/* #higher-risk-lower-threshold */}

How large a difference the auditor can accept depends on how much the procedure has to prove. AU-C 330 requires more persuasive evidence the higher the assessed risk of material misstatement, so AU-C 520 explains that **as the assessed risk increases, the amount of difference the auditor accepts without further investigation decreases**. The threshold must also be small enough, given materiality, that an unexamined difference of that size, alone or added to other misstatements, could not make the financial statements materially misstated.

**Example:** The auditor of Polar Inc. sets performance materiality at \$100,000 and plans substantive analytical procedures for two expenses. Rent expense comes from a few long-term leases and has a low assessed risk, so the auditor accepts differences up to \$60,000. Sales commissions changed this year under a new bonus plan, and the auditor found deficiencies in the controls over them, so their assessed risk is higher and the auditor sets a threshold of \$20,000. A \$35,000 difference between the expectation and the recorded amount needs no further work for rent, but the auditor investigates it for commissions.

```drawing
# One difference at Polar, between two thresholds
text: Three amounts at Polar Inc. The difference is $35,000. It is below the $60,000 threshold for rent, which has a low risk, so the auditor accepts it there. It is above the $20,000 threshold for commissions, which have a higher risk, so the auditor investigates it there.
slide: aud/8.2/limit/2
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

AU-C 330 requires more persuasive evidence as the assessed risk of material misstatement rises. For a substantive analytical procedure, that means a smaller acceptable difference: as the assessed risk increases, the amount of difference the auditor accepts without further investigation decreases. Higher performance materiality would point the other way, a clean prior-year history tends to lower the risk, and adding tests of details reduces the assurance the analytical procedure itself must give. Payroll's size is background.

</MultipleChoice>

### Step 5: Investigate Significant Differences {/* #step-5-investigate-significant-differences */}

The auditor investigates any difference above the threshold. AU-C 520 also requires investigating fluctuations or relationships that are **inconsistent with other relevant information**, even when the recorded amount is close to expectations. The absence of an expected change is a warning sign too: if Bear Co. doubled its sales force but recorded flat commission expense, the auditor wants to know why. For each such difference, the auditor:

1. **Inquires** of management for an explanation
2. **Corroborates** the explanation with evidence; an explanation alone is not evidence
3. Performs **other procedures** if the explanation cannot be corroborated

A difference that cannot be explained and corroborated means the procedure has not provided the planned assurance. The auditor treats it as a potential misstatement, evaluates it with the other misstatements found in the audit, and usually performs tests of details on the account.

For every substantive analytical procedure, AU-C 520 requires the auditor to document the expectation and the factors considered in developing it, the results of the comparison, and any additional procedures performed on significant differences and their results. PCAOB AS 2305 requires the same documentation when a substantive analytical procedure is the principal procedure for a significant assertion.

<MultipleChoice id="MCQ-AUD-00532">

Bear Co. pays its sales staff commissions of 5% of sales. In Year 2, Bear doubled its sales force, and sales rose from \$8,000,000 to \$10,000,000. Recorded commission expense was \$400,000 in Year 1 and \$402,000 in Year 2. The auditor will investigate any change from the prior year greater than \$30,000. What should the auditor do?

- [o] Investigate, since flat commissions conflict with higher sales
  > AU-C 520 requires investigating relationships that are inconsistent with other relevant information, even when the amount is close to expectations. Commissions of 5% of \$10,000,000 would be about \$500,000.
- Accept the expense, since its change is within the \$30,000 threshold
  > Passing the trend comparison is not enough. An expected change that did not happen, here commissions that did not rise with sales, is itself a warning sign.
- Accept the expense once management gives a reasonable explanation
  > An explanation alone is not evidence. The auditor must corroborate it, for example with commission agreements and payroll records.
- Propose an adjustment of \$98,000 to commission expense
  > The \$98,000 gap (\$500,000 - \$402,000) is not yet a misstatement. The auditor first inquires and corroborates; only a difference that cannot be explained is treated as a potential misstatement.

With commissions at 5% of sales, expected commission expense is 5% × \$10,000,000 = \$500,000, yet recorded expense barely moved. The \$2,000 change from Year 1 passes the \$30,000 threshold, but AU-C 520 also requires the auditor to investigate fluctuations or relationships that are inconsistent with other relevant information, and the absence of an expected change is a warning sign. The auditor inquires of management, corroborates the explanation with evidence, and performs other procedures if it cannot be corroborated. A difference that remains unexplained is treated as a potential misstatement.

</MultipleChoice>

### Worked Example {/* #worked-example */}

Sloth Security sells alarm monitoring under monthly contracts. The auditor plans a substantive analytical procedure for revenue.

1. **Suitability:** Revenue is driven by the number of contracts and the monthly fee, a stable relationship.
2. **Reliability:** The contract count comes from the customer master file, which the auditor reconciled to signed contracts; ITGCs over the billing system were tested.
3. **Expectation:** Sloth had 400 active contracts all year at \$250 per month. Expected revenue is 400 × \$250 × 12 = **\$1,200,000**.
4. **Threshold and comparison:** The auditor sets a threshold of \$40,000. Recorded revenue is \$1,265,000, a difference of \$65,000, which exceeds the threshold.
5. **Investigation:** Management explains that the monthly fee rose to \$275 on October 1. The auditor inspects the price-change notice sent to customers and a sample of October to December invoices, which confirm the new price. The refined expectation is (400 × \$250 × 9) + (400 × \$275 × 3) = \$900,000 + \$330,000 = **\$1,230,000**. The remaining difference of \$35,000 is within the threshold, so the auditor accepts recorded revenue for this procedure.

Notice that management's explanation did not end the work. The auditor corroborated it and then refined the expectation.

```drawing
# Is Sloth's revenue within $40,000 of the expectation?
text: Sloth's recorded revenue of $1,265,000 against two expectations, each with a threshold of $40,000 either way. The first expectation is $1,200,000, and recorded revenue is $65,000 away, outside the threshold. After the price rise is confirmed and included, the expectation is $1,230,000, and recorded revenue is $35,000 away, inside the threshold.
slide: aud/8.2/limit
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

<Logos of="dominos" />

You could run the same procedure on a real company. Domino's [annual report for fiscal 2025](https://www.sec.gov/Archives/edgar/data/1286681/000119312526062321/dpz-20251228.htm) says that each U.S. store owes 6% of its sales to an advertising fund. Take the sales of all U.S. stores, subtract those of the stores that Domino's owns, and franchisees sold about \$9.6 billion. That subtraction is ours, and so is the expectation: 6% of those sales, or about \$575 million. Domino's recorded about \$559 million of advertising fees from them, less than 3% lower. The report has an explanation: some stores pay less because of "certain incentives and waivers." An auditor would ask for the list of waivers and see whether it adds up to the difference.

<MultipleChoice id="MCQ-AUD-00533">

As a substantive analytical procedure, the auditor of Panda Industries develops an expectation of interest expense for Year 2. Panda had \$5,000,000 of 6% notes payable outstanding all year, and on April 1, Year 2, it borrowed another \$2,000,000 on an 8% note. No interest was capitalized. The auditor agreed both notes' principal amounts and rates to confirmations from the lenders. Recorded interest expense is \$436,000, and the auditor will investigate any difference over \$12,000. What is the auditor's expectation of interest expense for Year 2?

- \$340,000
  > This includes only three months of interest on the new note, as if it ran from January through March. The note was outstanding from April 1 to December 31, nine months.
- \$390,000
  > This applies the 6% rate to the new note. The new note bears 8%, and the lender confirmed that rate.
- [o] \$420,000
  > Interest on the original notes is \$5,000,000 × 6% = \$300,000, and on the new note \$2,000,000 × 8% × 9/12 = \$120,000.
- \$460,000
  > This charges a full year of interest on the new note. It was borrowed on April 1, so only nine months of interest accrued in Year 2.

Expected interest expense is \$300,000 + \$120,000 = \$420,000, built from data the auditor has tested (the confirmed principal amounts and rates). Recorded interest expense of \$436,000 exceeds the expectation by \$16,000, more than the \$12,000 threshold, so the auditor asks management for an explanation, corroborates it with evidence such as the loan documents, and performs other procedures if it cannot be corroborated. A difference that remains unexplained is treated as a potential misstatement.

</MultipleChoice>

---

## The Overall Review Near the End of the Audit {/* #the-overall-review-near-the-end-of-the-audit */}

Near the end of the audit, the auditor steps back and reads the financial statements as a whole. Do the amounts and relationships make sense given everything learned about the entity, its industry, and the economy? This review often uses the same comparisons as planning (trends, ratios, the current year against expectations) but with audited figures.

If the review reveals a previously unrecognized risk of material misstatement, for example an unexplained jump in a ratio that no audit work addressed, the auditor revises the risk assessment and performs additional procedures before issuing the report. The auditor specifically considers whether the results point to a previously unrecognized risk of material misstatement **due to fraud** (AU-C 240), such as revenue that rose sharply in the last month of the year while cash collections did not.

<MultipleChoice id="MCQ-AUD-00534">

During the overall review near the end of the audit of Grizzly Inc., the auditor notices that December revenue was 30% of the year's revenue, compared with about 10% in each of the prior three years, and that year-end receivables nearly doubled. None of the audit procedures performed addressed December sales. The report is due to the bank in five days. What should the auditor do?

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
| **Documentation** | AU-C 520: expectation and its basis, comparison results, and follow-up for every substantive analytical procedure |
| **Final review** | Required near the end of the audit; consider whether results reveal a new risk, including fraud risk |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00535">

Bear Co. owns an office building with 50 units leased under one-year leases at fixed monthly rents. As a substantive procedure, the auditor multiplies the units leased each month, taken from lease records the auditor tested, by each lease's monthly rent and compares the total with recorded rental revenue. Bear's tenants pay by the fifth of each month. Which type of analytical procedure is the auditor performing, and is rental revenue the kind of account that generally suits a substantive analytical procedure, respectively?

- Ratio analysis; yes
  > Ratio analysis compares ratios such as gross margin with prior periods, budgets, or the industry. Building an estimate from units and rents is a different technique.
- [o] Reasonableness test; yes
  > An independent estimate built from operating data (units leased times rent) is a reasonableness test, and income statement accounts with stable, predictable relationships, such as rental revenue, suit substantive analytical procedures well.
- Reasonableness test; no
  > The type is right, but income statement accounts driven by predictable relationships are among the best suited to substantive analytical procedures. Balance sheet accounts, which a few unusual transactions can move, often suit them less well.
- Regression analysis; yes
  > A regression uses a statistical model of the relationship between the account and its drivers. Multiplying units by rent is a direct estimate, not a statistical model.

A reasonableness test builds an independent estimate of an amount from operating data, such as units times price, and typically gives moderate to high precision. Here the units leased each month come from tested lease records and the rents are fixed by the leases, so the relationship is plausible and predictable. That is why income statement accounts such as rental revenue often suit substantive analytical procedures better than balance sheet accounts, which are snapshots that a few unusual transactions can affect. When tenants pay does not affect the procedure.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00536">

Kodiak Corp., an issuer, recorded several large sales contracts near year-end, and its auditor identifies a significant risk that revenue is overstated. The auditor tested the controls over revenue, found them effective, and will rely on them. For substantive evidence, the auditor plans only an analytical procedure that compares revenue with an expectation built from tested shipping data, by product line and by month. Is the substantive plan acceptable under PCAOB standards?

- Acceptable, since the auditor will rely on effective controls
  > Reliance on controls does not remove the requirement. AICPA standards require tests of details for a significant risk only when the response is substantive procedures alone, but PCAOB standards require them for every significant risk.
- Acceptable, since the expectation uses disaggregated, tested data
  > Disaggregated data from a tested source make the expectation more precise, but precision does not replace the tests of details that a significant risk requires in an audit of an issuer.
- [o] Not acceptable, since tests of details are required for the risk
  > PCAOB standards require tests of details for every significant risk, so an analytical procedure, however precise, cannot be the only substantive response.
- Not acceptable, since analytical procedures cannot be substantive evidence
  > Substantive analytical procedures can provide evidence, alone or with tests of details. The problem is the significant risk, not analytical procedures as such.

Analytical procedures are rarely enough by themselves for a significant risk. Under AICPA standards, tests of details are required when the auditor responds to a significant risk with substantive procedures only. PCAOB standards go further and require tests of details for every significant risk, so Kodiak's auditor must add them, for example by matching recorded sales near year-end to contracts and shipping documents, even though controls are effective and the analytical procedure is precise. The analytical procedure may still supplement those tests.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00537">

As a substantive analytical procedure, the auditor of Grizzly Inc. develops an expectation of wages expense for Year 2. The tested payroll system shows 120 employees from January through June and 130 employees from July through December, and the union contract fixes average pay at \$5,000 per employee per month all year. Recorded wages expense is \$7,640,000. Performance materiality is \$200,000, and the auditor will investigate any difference over \$100,000. What is the auditor's expectation of wages expense, and should the auditor investigate the difference, respectively?

- \$7,200,000; yes
  > This uses 120 employees for all 12 months. Headcount rose to 130 on July 1, so the second half of the year needs the higher count.
- \$7,500,000; no
  > The expectation is right, but this compares the \$140,000 difference with performance materiality. The auditor compares it with the \$100,000 threshold set for the procedure.
- [o] \$7,500,000; yes
  > The expectation is (120 × \$5,000 × 6) + (130 × \$5,000 × 6) = \$3,600,000 + \$3,900,000 = \$7,500,000, and the \$140,000 difference exceeds the \$100,000 threshold.
- \$7,800,000; yes
  > This uses 130 employees for all 12 months. Grizzly had only 120 employees from January through June.

A reasonableness test builds the expectation from tested operating data: (120 × \$5,000 × 6) + (130 × \$5,000 × 6) = \$7,500,000. Recorded wages of \$7,640,000 exceed the expectation by \$140,000, more than the \$100,000 threshold the auditor set for differences accepted without further investigation. The auditor therefore asks management for an explanation, corroborates it with evidence, and performs other procedures if it cannot be corroborated. Performance materiality informs the threshold but is not the figure the difference is compared with.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00538">

The auditor of Panda Industries, a nonissuer, tests interest expense with a substantive analytical procedure. The difference between the expectation and the recorded amount fell within the auditor's threshold. Which of the following must the auditor document for this procedure?

- [o] The expectation and the factors considered in developing it
  > AU-C 520 requires documenting the expectation and its basis, the results of the comparison, and any additional procedures performed on significant differences.
- Management's written approval of the expectation before comparing
  > The expectation is the auditor's own, developed independently. Management does not approve it, and the standard requires no such approval.
- A comparison of the expectation with industry averages for interest
  > Industry data may help build some expectations, but no comparison with industry averages is required, and industry figures may not fit Panda's borrowings.
- Tests of details performed on each interest payment made in the year
  > A substantive analytical procedure can provide evidence without tests of details on every item. The standard requires documenting the procedure, not adding tests of details.

For every substantive analytical procedure, AU-C 520 requires the auditor to document the expectation and the factors considered in developing it, the results of the comparison of the expectation with the recorded amount, and any additional procedures performed in response to significant differences, with their results. Because Panda's difference fell within the threshold, there were no significant differences to follow up, but the expectation, its basis, and the comparison must still be documented. PCAOB AS 2305 has a similar requirement when the procedure is the principal procedure for a significant assertion.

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
