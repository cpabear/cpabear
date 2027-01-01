---
uid: bar-budgetary-comparison-reporting
description: "Budgetary comparisons: which funds need one, GASB 103, and budget to GAAP differences. Free BAR chapter with practice questions."
---

# Budgetary Comparison Reporting

<Picture name="budget-becomes-law" />

For a government, the budget is more than a plan. Once the legislative body adopts it, the budget is law: appropriations set the legal limit on what the government may spend. Readers of a government's annual report therefore want to know whether the government raised and spent money as the budget allowed. **Budgetary comparison reporting** answers that question by setting the original budget, the final budget, and actual results side by side for the government's main operating funds.

This chapter explains what the comparison is for, which funds need one, how the schedule is built under GASB Statement No. 103, and how budgetary amounts are reconciled to GAAP.

---

## Purpose and Objectives {/* #purpose-and-objectives */}

Budgetary comparisons serve several purposes at once:

| Objective | Description |
|---|---|
| **Legal compliance** | Shows whether the government stayed within its legally authorized appropriations |
| **Accountability** | Shows citizens and oversight bodies how actual results compared with the approved budget |
| **Transparency** | Reveals how much the budget was amended during the year |
| **Performance evaluation** | Highlights variances that management should explain |

<Picture name="ledger" />

The first objective drives the design. To show compliance with the budget, the actual amounts must be measured the same way the budget was, so the actual column is reported on the **budgetary basis**, which may differ from GAAP.

<MultipleChoice id="MCQ-BAR-00984">

Bear City's legally adopted budget charges encumbrances against appropriations when purchase orders are issued, and it is prepared on a near-cash basis. Its GAAP fund statements use the modified accrual basis and do not treat encumbrances as expenditures. Why does Bear City's budgetary comparison schedule report actual amounts on the budgetary basis rather than the GAAP basis?

- To agree with the amounts in the government-wide statements
  > The government-wide statements use the accrual basis, which differs from both the budgetary basis and the modified accrual basis of the fund statements.
- To make results comparable with those of other governments
  > Budgetary bases vary from one government to another. Comparability across governments is a goal of GAAP reporting, not of the budgetary basis.
- [o] To show whether spending stayed within appropriations
  > Legal compliance drives the design. Actual amounts must be measured the same way as the budget, or the comparison cannot show whether the city stayed within its appropriations.
- To use the basis that the auditor's opinion covers
  > The schedule is required supplementary information, which the auditor's opinion on the basic financial statements does not cover. The auditor applies limited procedures to it.

A budgetary comparison serves legal compliance, accountability, transparency, and performance evaluation, and the first objective drives its design. Appropriations are set on the budgetary basis, so the actual column must be too: comparing GAAP-basis spending with a budgetary-basis appropriation would mix two measures. When the two bases differ, a separate reconciliation ties the budgetary amounts to the GAAP amounts in the fund statements.

</MultipleChoice>

---

## Which Funds Require a Comparison {/* #which-funds-require-a-comparison */}

Budgetary comparison schedules are required for the **general fund** and for each **major special revenue fund** that has a **legally adopted annual budget**.

| Fund Type | Required? | Condition |
|---|---|---|
| **General fund** | Yes | Always required |
| **Major special revenue fund** | Yes | Only if it has a legally adopted annual budget |
| **Nonmajor special revenue fund** | No | May be presented voluntarily, outside RSI |
| **Capital projects fund** | No | Usually has project-length budgets, not annual budgets |
| **Debt service fund** | No | Not required, even if budgeted |
| **Proprietary and fiduciary funds** | No | Not part of the required comparison |

:::warning[Common Pitfall]

A major special revenue fund **without** a legally adopted annual budget does not need a budgetary comparison. Being major is not enough; the fund must also have a legally adopted annual budget.

:::

<MultipleChoice id="MCQ-BAR-00985">

Bear City adopts a legally binding annual budget for its general fund. Its other governmental funds are:

| Fund | Fund type | Major fund? | Legally adopted annual budget? |
|---|---|---|---|
| Street Fund | Special revenue | Yes | Yes |
| Grants Fund | Special revenue | Yes | No |
| Parks Fund | Special revenue | No | Yes |
| Debt Service Fund | Debt service | Yes | Yes |

For which funds must Bear City present a budgetary comparison schedule as required supplementary information?

- The general fund only
  > A comparison is also required for each major special revenue fund that has a legally adopted annual budget, and the Street Fund is one.
- [o] The general fund and the Street Fund
  > The general fund always needs a comparison, and the Street Fund is a major special revenue fund with a legally adopted annual budget.
- The general fund, the Street Fund, and the Grants Fund
  > Being major is not enough. The Grants Fund has no legally adopted annual budget, so there is no annual budget to compare with.
- The general fund, the Street Fund, and the Debt Service Fund
  > The requirement covers only the general fund and major special revenue funds. A debt service fund does not need a comparison, even when it is major and has an annual budget.

Budgetary comparison schedules are required for the general fund and for each major special revenue fund that has a legally adopted annual budget. Only the Street Fund meets both conditions. The Parks Fund has a budget but is nonmajor, the Grants Fund is major but has no annual budget, and debt service funds are outside the requirement. Bear City may present comparisons for other budgeted funds voluntarily, but they are not RSI.

</MultipleChoice>

---

## Presentation Under GASB 103 {/* #presentation-under-gasb-103 */}

<Picture name="report" />

GASB Statement No. 103, *Financial Reporting Model Improvements*, effective for fiscal years beginning after June 15, 2025, changed how the comparison is presented. Under the older GASB 34 rules, a government could present it either as a basic financial statement or as required supplementary information (RSI), and the variance columns were optional. GASB 103 removed both choices.

- **Location:** Budgetary comparison schedules are presented only as **RSI**. They are no longer an option among the basic financial statements.
- **Columns:** The schedule shows the **original budget**, the **final budget**, and **actual amounts on the budgetary basis**, plus two **required variance columns**: original budget to final budget, and final budget to actual.
- **Explanations:** Significant variances in both columns must be explained in the **notes to RSI**.

| Column | Description |
|---|---|
| **Original budget** | The first complete appropriated budget adopted by the legislative body |
| **Final budget** | The original budget adjusted for all legally authorized amendments, transfers, and other changes during the year |
| **Variance: original to final** | How much the budget was changed during the year |
| **Actual (budgetary basis)** | Actual inflows and outflows measured on the same basis as the budget |
| **Variance: final to actual** | How actual results compared with the final budget |

Because the schedule is RSI, it sits after the notes to the basic financial statements and is not covered by the auditor's opinion on those statements. The auditor applies limited procedures to it instead.

```drawing
id: FIG-BAR-00201
# The budget comparison now sits outside the opinion
text: The order of the pages in a government's report. The financial statements and the notes come first, and the auditor's opinion covers both. The budgetary comparison schedule comes after them, as required supplementary information, and gets only limited procedures.
svg h=430
<rect x="180" y="10" width="210" height="240" fill="var(--track)" /><path d="M212 58h147M212 94h147M212 130h147M212 166h147M212 202h84" stroke="var(--quiet)" stroke-width="4" /><text x="285" y="306" text-anchor="middle" font-weight="500">Financial<tspan x="285" dy="44">statements</tspan></text>
<rect x="735" y="10" width="210" height="240" fill="var(--track)" /><path d="M766 58h147M766 94h147M766 130h147M766 166h147M766 202h84" stroke="var(--quiet)" stroke-width="4" /><text x="840" y="306" text-anchor="middle" font-weight="500">Notes<tspan x="840" dy="44"></tspan></text>
<rect x="1290" y="10" width="210" height="240" fill="var(--tint)" /><path d="M1322 58h147M1322 94h147M1322 130h147M1322 166h147M1322 202h84" stroke="var(--green)" stroke-width="4" /><text x="1395" y="306" text-anchor="middle" font-weight="500">Budgetary<tspan x="1395" dy="44">comparison</tspan></text>
<text x="285" y="408" text-anchor="middle" class="ax">Audit opinion</text><text x="840" y="408" text-anchor="middle" class="ax">Audit opinion</text><text x="1395" y="408" text-anchor="middle" class="ax">Limited procedures</text>
[phone]
svg h=640 w=760
<rect x="20" y="0" width="150" height="180" fill="var(--track)" /><path d="M42 36h105M42 63h105M42 90h105M42 117h105M42 144h60" stroke="var(--quiet)" stroke-width="4" /><text x="220" y="82" font-weight="500">Financial statements</text><text x="220" y="130" class="ax">Audit opinion</text>
<rect x="20" y="220" width="150" height="180" fill="var(--track)" /><path d="M42 256h105M42 283h105M42 310h105M42 337h105M42 364h60" stroke="var(--quiet)" stroke-width="4" /><text x="220" y="302" font-weight="500">Notes</text><text x="220" y="350" class="ax">Audit opinion</text>
<rect x="20" y="440" width="150" height="180" fill="var(--tint)" /><path d="M42 476h105M42 503h105M42 530h105M42 557h105M42 584h60" stroke="var(--green)" stroke-width="4" /><text x="220" y="522" font-weight="500">Budgetary comparison</text><text x="220" y="570" class="ax">Limited procedures</text>
```

<MultipleChoice id="MCQ-BAR-00986">

A draft of Bear City's general fund budgetary comparison, placed among the basic financial statements, shows the original budget, the final budget, actual amounts on the budgetary basis, and one variance column, final budget to actual. Which of the following changes must Bear City make to comply with current GASB requirements?

- Report the actual amounts on the GAAP basis
  > The actual column stays on the budgetary basis, the same basis as the budget, so that it shows compliance with the budget. Differences from GAAP are reconciled separately.
- Remove the original budget column
  > GASB 103 requires both the original and the final budget, so that readers can see how much the budget changed during the year.
- Keep it among the basic statements and add an original-to-final column
  > The added column is right, but GASB 103 removed the option to present the comparison as a basic financial statement. It is presented only as RSI.
- [o] Move it to RSI and add an original-to-final variance column
  > GASB 103 presents budgetary comparisons only as required supplementary information, with two required variance columns: original to final and final to actual.

GASB 103 changed two of the older GASB 34 rules. The comparison may no longer be a basic financial statement; it is presented only as RSI, after the notes to the basic statements. And the variance columns are no longer optional: the schedule shows the original budget, the final budget, and actual amounts on the budgetary basis, plus the variances from original to final and from final to actual. Significant variances in both columns are explained in the notes to RSI.

</MultipleChoice>

### Original and Final Budget Amounts {/* #original-and-final-budget-amounts */}

<Picture name="budget-blueprint-desk" />

The two budget columns are not simply the budget as it stood on the first and the last day of the year. GASB defines each one, and the definitions decide which column a change belongs in.

The **original budget** is the first complete appropriated budget. It includes any reserves, transfers, allocations, supplemental appropriations, and other legally authorized changes made before the fiscal year begins. It also includes appropriations that a law carries over automatically from prior years, such as a provision that re-appropriates amounts to cover encumbrances outstanding at the end of the prior year. The **final budget** is the original budget adjusted for all legally authorized changes applicable to the fiscal year, whenever they are signed into law or otherwise authorized. A supplemental appropriation for the year just ended that the council approves after year-end therefore belongs in the final budget.

For example, Grizzly County adopts general fund appropriations of \$8,000,000 in June for the fiscal year that begins July 1. Before July 1, the county commission adds a \$200,000 supplemental appropriation, and county law carries forward \$100,000 of last year's appropriations to cover encumbrances outstanding at June 30. During the year the commission adds \$300,000, and in August, after year-end, it approves another \$50,000 for the year just ended.

| Appropriations | Original budget | Final budget |
|---|---:|---:|
| Adopted in June | \$8,000,000 | \$8,000,000 |
| Supplemental appropriation before July 1 | 200,000 | 200,000 |
| Automatic carryover for prior-year encumbrances | 100,000 | 100,000 |
| Amendments during the year | | 300,000 |
| Amendment after year-end, for the year just ended | | 50,000 |
| **Total** | **\$8,300,000** | **\$8,650,000** |

The original-to-final variance column shows the \$350,000 of changes made during and after the year.

```drawing
id: FIG-BAR-00202
# A change approved in August still counts
text: When Grizzly County's general fund appropriations were approved. The county adopts $8,000,000 in June and adds $300,000 before July 1, counting the carryover, so the original budget is $8,300,000. It adds $300,000 during the year and another $50,000 in August, after the year has ended, so the final budget is $8,650,000.
timeline 0..15
- 1 June ;; $8,000,000 adopted
- 5 Before July 1 ;; $300,000 more
- 9.5 During the year ;; $300,000 more
- 14 August, after year-end ;; $50,000 more
- span gray 0..7 Original: $8,300,000
- span green 7..15 Final: $8,650,000
```

<MultipleChoice id="MCQ-BAR-00987">

In June, Year 1, Bear City adopted general fund appropriations of \$20,000,000 for its fiscal year beginning July 1. Before July 1, the council added \$400,000, and city law automatically carried forward \$250,000 of prior-year appropriations for encumbrances. During the fiscal year, the council added \$600,000, and actual expenditures were \$21,100,000. What amount should Bear City report as total appropriations in the original budget column of its budgetary comparison schedule?

- \$20,000,000
  > This is only the budget the council adopted in June. Supplemental appropriations approved before the year begins, and appropriations carried over automatically by law, are part of the original budget.
- \$20,400,000
  > This leaves out the \$250,000 carried over by law. Appropriations that a law rolls forward automatically from prior years, such as amounts for prior-year encumbrances, are included in the original budget.
- [o] \$20,650,000
  > The original budget is the adopted \$20,000,000 plus the \$400,000 approved before the year began and the \$250,000 carried over automatically by law.
- \$21,250,000
  > This adds the \$600,000 approved during the year, which makes it the final budget. Changes made during the year appear in the final budget and in the original-to-final variance column.

The original budget is the first complete appropriated budget, adjusted for legally authorized changes made before the fiscal year begins and for appropriations carried over automatically by law: \$20,000,000 + \$400,000 + \$250,000 = \$20,650,000. The \$600,000 added during the year raises the final budget to \$21,250,000, so the original-to-final column shows a \$600,000 increase. The \$21,100,000 of actual spending is compared with the final budget, not the original, and is not needed here.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00988">

Grizzly County's original general fund budget appropriated \$1,500,000 for parks, and during the fiscal year the county commission added \$100,000 to that appropriation. Parks spending on the budgetary basis was \$1,640,000. In August, after the fiscal year ended on June 30, the commission approved a \$60,000 supplemental appropriation for parks for the year just ended. What final-to-actual variance should the county report for parks in its budgetary comparison schedule for that year?

- [o] \$20,000 favorable
  > The final budget includes every legally authorized change applicable to the year, whenever it is approved: \$1,660,000 of appropriations against \$1,640,000 of spending.
- \$20,000 unfavorable
  > The amount is right, but spending less than the final appropriation is favorable, not unfavorable.
- \$40,000 unfavorable
  > This leaves out the August appropriation. It was approved after year-end, but it applies to the year just ended, so it is part of that year's final budget.
- \$140,000 unfavorable
  > This compares spending with the original budget of \$1,500,000. The final-to-actual column uses the final budget, which includes both amendments.

The final budget is the original budget adjusted for all legally authorized changes applicable to the fiscal year, whenever they are signed into law or otherwise authorized: \$1,500,000 + \$100,000 + \$60,000 = \$1,660,000. Budgetary-basis spending of \$1,640,000 is \$20,000 below it, a favorable variance. The original-to-final column shows a \$160,000 increase.

</MultipleChoice>

---

## Example Budgetary Comparison Schedule {/* #example-budgetary-comparison-schedule */}

```statement
Bear City General Fund
Budgetary Comparison Schedule (RSI)
Fiscal Year Ended June 30, 20X7

| Original budget | Final budget | Original to final: increase (decrease) | Actual (budgetary basis) | Final to actual: favorable (unfavorable)
Revenues:
  Property taxes | $8,000,000 | $8,000,000 | - | $8,150,000 | $150,000
  Sales taxes | 3,500,000 | 3,700,000 | 200,000 | 3,620,000 | (80,000)
  Intergovernmental | 1,200,000 | 1,200,000 | - | 1,250,000 | 50,000
  Charges for services | 800,000 | 850,000 | 50,000 | 870,000 | 20,000
---
    Total revenues | 13,500,000 | 13,750,000 | 250,000 | 13,890,000 | 140,000

Expenditures:
  General government | 2,800,000 | 2,900,000 | 100,000 | 2,870,000 | 30,000
  Public safety | 5,200,000 | 5,400,000 | 200,000 | 5,380,000 | 20,000
  Public works | 2,500,000 | 2,500,000 | - | 2,550,000 | (50,000)
  Culture and recreation | 1,100,000 | 1,050,000 | (50,000) | 1,020,000 | 30,000
---
    Total expenditures | 11,600,000 | 11,850,000 | 250,000 | 11,820,000 | 30,000
---
Excess of revenues over expenditures | 1,900,000 | 1,900,000 | - | 2,070,000 | 170,000
Other financing sources (uses) | (400,000) | (400,000) | - | (400,000) | -
---
Net change in fund balance | $1,500,000 | $1,500,000 | - | $1,670,000 | $170,000
===
```

<Picture name="over-budget-police-car" />

Reading the schedule tells a story. During the year the council raised the sales tax estimate by \$200,000 and added \$250,000 of appropriations, mostly for public safety and general government. Actual sales taxes still fell \$80,000 short of the revised estimate. Public works spent \$2,550,000 against a final appropriation of \$2,500,000. If appropriations are legally controlled at the function level, that \$50,000 overspending is a violation of the budget, and it is exactly the kind of significant variance the notes to RSI must explain. The notes to RSI must also disclose any excess of expenditures over appropriations in the funds presented, and if the overspending is a significant violation of finance-related legal provisions, the notes to the basic financial statements disclose it as well, with the actions taken to address it.

For the final-to-actual column, a revenue variance is favorable when actual revenue **exceeds** the budget, and an expenditure variance is favorable when actual spending is **less** than the budget. GASB's own illustrations label the variance columns "over (under)" instead. Either labeling works if it is applied consistently.

```drawing
id: FIG-BAR-00203
# Only public works overspent its final budget
text: How far each function's actual spending was from its final budget. General government came in $30,000 under, public safety $20,000 under, and culture and recreation $30,000 under. Public works went $50,000 over.
svg h=370
<path d="M880 0V360" stroke="var(--text)" stroke-width="3" />
<text x="0" y="48">General government</text><bar x="610" y="10" width="270" height="56" class="gray" /><text x="1680" y="48" text-anchor="end">$30,000 under</text>
<text x="0" y="140">Public safety</text><bar x="700" y="102" width="180" height="56" class="gray" /><text x="1680" y="140" text-anchor="end">$20,000 under</text>
<text x="0" y="232" font-weight="500">Public works</text><bar x="880" y="194" width="450" height="56" class="dark" /><text x="1680" y="232" text-anchor="end" font-weight="500">$50,000 over</text>
<text x="0" y="324">Culture and recreation</text><bar x="610" y="286" width="270" height="56" class="gray" /><text x="1680" y="324" text-anchor="end">$30,000 under</text>
[phone]
svg h=470 w=760
<text x="0" y="34">General government</text><text x="760" y="34" text-anchor="end">$30,000 under</text><bar x="48.0" y="52" width="252.0" height="40" class="gray" />
<text x="0" y="154">Public safety</text><text x="760" y="154" text-anchor="end">$20,000 under</text><bar x="132.0" y="172" width="168.0" height="40" class="gray" />
<text x="0" y="274" font-weight="500">Public works</text><text x="760" y="274" text-anchor="end" font-weight="500">$50,000 over</text><bar x="300" y="292" width="420.0" height="40" class="dark" />
<text x="0" y="394">Culture and recreation</text><text x="760" y="394" text-anchor="end">$30,000 under</text><bar x="48.0" y="412" width="252.0" height="40" class="gray" />
<path d="M300 46V98M300 166V218M300 286V338M300 406V458" stroke="var(--text)" stroke-width="3" />
```

<MultipleChoice id="MCQ-BAR-00989">

Bear City's original general fund budget appropriated \$5,000,000 for public safety. During the year, the council amended the budget to add \$300,000 for police overtime. Public safety spending on the budgetary basis, which charges encumbrances against appropriations, was \$5,360,000; on the GAAP basis it was \$5,310,000. What amounts should Bear City report for public safety in the original-to-final variance column and the final-to-actual variance column of its budgetary comparison schedule, respectively?

- \$300,000 increase; \$10,000 unfavorable
  > This compares the final budget with GAAP-basis spending. The actual column is on the budgetary basis, \$5,360,000, so the comparison shows how the budget was used.
- \$300,000 increase; \$60,000 favorable
  > The amount is right, but spending more than the appropriation is unfavorable. A favorable expenditure variance means actual spending was below the budget.
- [o] \$300,000 increase; \$60,000 unfavorable
  > The amendment raised the appropriation from \$5,000,000 to \$5,300,000, and budgetary-basis spending of \$5,360,000 exceeded it by \$60,000.
- \$300,000 increase; \$360,000 unfavorable
  > This compares actual spending with the original budget. The final-to-actual column compares it with the final budget, \$5,300,000, which includes the amendment.

The original-to-final column shows how the budget changed during the year: \$5,300,000 - \$5,000,000 = a \$300,000 increase. The final-to-actual column compares budgetary-basis spending with the final appropriation: \$5,360,000 - \$5,300,000 = \$60,000 over, an unfavorable variance. Overspending an appropriation is the kind of significant variance the notes to RSI must explain, and if public safety is a legal level of budgetary control, it is also a violation of the budget.

```drawing
id: FIG-BAR-00909
# The two variances are two steps to what was spent
text: A running total: Original budget, $5,000,000; overtime added, plus $300,000; spent over the budget, plus $60,000; actual, budget basis, $5,360,000.
bridge h=360 min=4800000 $
- (start) Original // budget | 5000000
- Overtime // added | +300000
- Spent over // the budget | +60000
- (total) Actual, // budget basis | 5360000
small The columns start at $4,800,000.
[phone]
table | Amount
- Original budget | $5,000,000
- Overtime added | 300,000
- Spent over the budget | 60,000
- (total) Actual, budget basis | $5,360,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00990">

Grizzly County's original general fund budget estimated sales taxes of \$2,300,000. During the year, the county commission raised that estimate to \$2,500,000; no other revenue estimate changed. The final budget and actual revenues on the budgetary basis were:

| Revenue | Final budget | Actual |
|---|---:|---:|
| Property taxes | \$6,000,000 | \$6,180,000 |
| Sales taxes | 2,500,000 | 2,440,000 |
| Licenses and permits | 400,000 | 430,000 |
| Total | \$8,900,000 | \$9,050,000 |

What should Grizzly County report as the final-to-actual variance for total revenues in its budgetary comparison schedule?

- [o] \$150,000 favorable
  > Actual revenues of \$9,050,000 exceed the final budget of \$8,900,000 by \$150,000. For revenues, collecting more than the budget is favorable.
- \$150,000 unfavorable
  > This applies the expenditure convention to revenues. Spending more than the budget is unfavorable, but collecting more is favorable.
- \$210,000 favorable
  > This adds only the favorable lines, \$180,000 and \$30,000. The \$60,000 shortfall in sales taxes reduces the total variance.
- \$350,000 favorable
  > This compares actual revenues with the original budget of \$8,700,000. The final-to-actual column compares them with the final budget, which includes the \$200,000 amendment.

The final-to-actual variance is actual less final budget, line by line: property taxes \$180,000 favorable, sales taxes \$60,000 unfavorable, and licenses and permits \$30,000 favorable, a net \$150,000 favorable. A revenue variance is favorable when actual revenue exceeds the budget. The \$200,000 increase in the sales tax estimate belongs in the original-to-final column, and the \$60,000 sales tax shortfall against the revised estimate is the kind of variance the notes to RSI explain if it is significant.

</MultipleChoice>

### Legal Level of Budgetary Control {/* #legal-level-of-budgetary-control */}

<Picture name="spending-line-guard" />

A budget document is detailed, but not every line in it is legally binding. The **legal level of budgetary control** is the level at which spending may not legally exceed appropriations, and so the level at which only the governing body can change the budget. A council may control appropriations at the fund total, by department or function, or by object class (salaries, supplies, and so on) within each department. Below that level, management can move money between lines without council action; at that level or above, a change needs a budget amendment.

The legal level decides whether overspending violates the budget. Suppose Bear City controls its general fund appropriations at the department level, and its public works department reports:

| Public works | Final appropriation | Actual (budgetary basis) | Over (under) |
|---|---:|---:|---:|
| Salaries | \$1,800,000 | \$1,850,000 | \$50,000 |
| Supplies | 700,000 | 620,000 | (80,000) |
| **Department total** | **\$2,500,000** | **\$2,470,000** | **(\$30,000)** |

The salaries line is \$50,000 over, but the department as a whole is \$30,000 under its appropriation, so there is no violation. Had the council controlled appropriations by object class, the \$50,000 would be an excess of expenditures over appropriations, which the notes to RSI disclose. Had it controlled only the fund total, overspending by one department could be absorbed by savings in another. To decide whether a government overspent, find the legal level first, then compare actual spending on the budgetary basis with the final appropriation at that level.

<MultipleChoice id="MCQ-BAR-00991">

Grizzly County's legal level of budgetary control for its general fund is the department. During the year, the county commission raised the parks department's appropriation from \$1,150,000 to \$1,200,000. Final appropriations and actual spending on the budgetary basis were:

| Department | Line | Final appropriation | Actual |
|---|---|---:|---:|
| Roads | Salaries | \$1,800,000 | \$1,860,000 |
| Roads | Supplies | 600,000 | 520,000 |
| Parks | Salaries | 900,000 | 930,000 |
| Parks | Supplies | 300,000 | 310,000 |
| Sheriff | Salaries | 3,000,000 | 2,950,000 |
| Sheriff | Supplies | 500,000 | 520,000 |

By what total amount did general fund spending exceed appropriations at the county's legal level of budgetary control?

- \$0
  > This compares spending with appropriations for the fund as a whole, where total spending of \$7,090,000 is under the \$7,100,000 appropriated. Control is at the department level, so one department's overspending is not offset by another's savings.
- [o] \$40,000
  > Only the parks department spent more than its final appropriation: \$1,240,000 against \$1,200,000. Roads and the sheriff each stayed within their department totals.
- \$90,000
  > This compares parks spending with the original appropriation of \$1,150,000. Overspending is measured against the final appropriation, which includes the commission's increase.
- \$120,000
  > This adds up every line that ran over. Lines below the legal level can be overspent without a violation, as long as the department total stays within its appropriation.

At the department level, roads spent \$2,380,000 against \$2,400,000 (\$20,000 under), parks spent \$1,240,000 against \$1,200,000 (\$40,000 over), and the sheriff spent \$3,470,000 against \$3,500,000 (\$30,000 under). Only parks exceeded its appropriation at the legal level of budgetary control, by \$40,000. That excess of expenditures over appropriations is disclosed in the notes to RSI, and the variance is explained there if it is significant.

```drawing
id: FIG-BAR-00910
# Only the department's total counts
text: A table. Roads, Salaries: $60,000 over; Supplies: $80,000 under; In total: $20,000 under. Parks, Salaries: 30,000 over; Supplies: 10,000 over; In total: 40,000 over. Sheriff, Salaries: 50,000 under; Supplies: 20,000 over; In total: 30,000 under.
table Department | Salaries | Supplies | In total
- Roads | $60,000 over | $80,000 under | $20,000 under
- Parks | 30,000 over | 10,000 over | __40,000 over__
- Sheriff | 50,000 under | 20,000 over | 30,000 under
[phone]
table Department | Lines over | In total
- Roads | $60,000 | $20,000 under
- Parks | 40,000 | __40,000 over__
- Sheriff | 20,000 | 30,000 under
```

</MultipleChoice>

---

## Budgetary Basis and GAAP Basis {/* #budgetary-basis-and-gaap-basis */}

<Picture name="ordered-not-arrived" />

Many governments budget on a basis that differs from GAAP. The most common difference involves **encumbrances**, the commitments a government records when it orders goods or services it has not yet received, such as an open purchase order ([Budgetary Accounting and Encumbrances](../governmental-transactions-and-items/budgetary-accounting-and-encumbrances.md) covers the entries). Common differences include:

| Item | Budgetary Basis Treatment | GAAP (Modified Accrual) Treatment |
|---|---|---|
| **Encumbrances** | Often charged against the appropriation as if spent | Not expenditures; amounts are reported within restricted, committed, or assigned fund balance as appropriate |
| **Transfers** | May be budgeted with revenues or expenditures | Reported as other financing sources (uses) |
| **Timing** | Cash or near-cash basis is common | Modified accrual basis |
| **Inventory** | Purchases method (charged when bought) | Purchases or consumption method |
| **Perspective** | May cover only legally budgeted activities or a different fund structure | Covers all activity of the fund |

When the two bases differ, the budgetary schedule must be accompanied by a **reconciliation** of the budgetary amounts to the GAAP amounts in the governmental fund statements. The reconciliation can be a separate schedule or part of the notes to RSI.

<MultipleChoice id="MCQ-BAR-00992">

Bear City's budget treats a \$600,000 transfer from the general fund to its debt service fund as a general fund expenditure, and the general fund's budgetary comparison schedule reports it that way. How should Bear City report the transfer in the general fund's GAAP-basis statement of revenues, expenditures, and changes in fund balances?

- As a debt service expenditure
  > This follows the budget's treatment. The general fund is not paying debt service itself; it is moving resources to another fund of the same government, which GAAP reports as a transfer.
- As a reduction of revenues
  > A transfer out is not a refund or an offset to revenue. Revenues are reported in full, and the transfer appears below the excess of revenues over expenditures.
- As an unusual or infrequent item
  > Unusual or infrequent items, which replaced both extraordinary and special items under GASB 103, are transactions or events that are unusual in nature or infrequent in occurrence. A routine transfer to service debt is neither.
- [o] As an other financing use
  > Under GAAP, transfers between governmental funds are reported as other financing sources (uses), after the excess of revenues over expenditures.

Budgets may place transfers with revenues or expenditures, but GAAP reports them in governmental fund statements as other financing sources (uses): a transfer out by the general fund and a transfer in by the debt service fund. The budgetary comparison schedule keeps the budget's classification, so that actual amounts can be compared with the amounts the budget authorized.

</MultipleChoice>

### Example Reconciliation {/* #example-reconciliation */}

| Item | Amount |
|---|--:|
| Net change in fund balance (budgetary basis) | \$1,670,000 |
| Add: Encumbrances outstanding at year-end (budgetary expenditures, not GAAP expenditures) | 95,000 |
| Less: Encumbrances outstanding at the beginning of the year (charged to last year's budget, but GAAP expenditures this year when the goods arrived) | (72,000) |
| Add: Increase in inventory (consumption method under GAAP) | 15,000 |
| **Net change in fund balance (GAAP basis)** | **\$1,708,000** |

The reconciliation is a schedule, not a set of journal entries. Nothing is posted to the ledger to prepare it.

```drawing
id: FIG-BAR-00204
# GAAP counts the goods, and the budget counts the order
text: A running total from Bear City's budgetary result to its GAAP result. The net change in fund balance is $1,670,000 on the budgetary basis. Orders still open at year-end add $95,000, last year's orders that arrived this year take off $72,000, and the increase in inventory adds $15,000. On the GAAP basis it is $1,708,000.
bridge h=420 lines=2 min=1500000 $
- (start) Budgetary // basis | 1670000
- Orders open // at year-end | +95000
- Last year's // orders | -72000
- More // inventory | +15000
- (total) GAAP // basis | 1708000
small The columns start at $1,500,000.
[phone]
svg h=570 w=760
<text x="0" y="34">Budgetary basis</text><text x="760" y="34" text-anchor="end" font-weight="500">$1,670,000</text><bar x="0" y="52" width="488" height="40" class="gray" />
<text x="0" y="152">Orders open at year-end</text><text x="760" y="152" text-anchor="end" font-weight="500">+$95,000</text><bar x="488" y="170" width="272" height="40" class="green" />
<text x="0" y="270">Last year's orders</text><text x="760" y="270" text-anchor="end" font-weight="500">-$72,000</text><bar x="554" y="288" width="206" height="40" class="dark" />
<text x="0" y="388">More inventory</text><text x="760" y="388" text-anchor="end" font-weight="500">+$15,000</text><bar x="554" y="406" width="43" height="40" class="green" />
<text x="0" y="506">GAAP basis</text><text x="760" y="506" text-anchor="end" font-weight="500">$1,708,000</text><bar x="0" y="524" width="597" height="40" class="gray" />
small The bars start at $1,500,000.
```

<MultipleChoice id="MCQ-BAR-00993">

Grizzly County's budget charges encumbrances and inventory purchases to expenditures; its GAAP statements use the consumption method for inventory. On the budgetary basis, the general fund's net change in fund balance is \$500,000. Encumbrances of \$90,000, charged to the prior year's budget, were filled this year at those amounts, and \$130,000 were outstanding at year-end. Inventory increased by \$20,000. What net change in fund balance should the county report on the GAAP basis?

- \$480,000
  > This reverses both encumbrance adjustments. Year-end encumbrances are budgetary expenditures but not GAAP expenditures, so they are added back, and the goods received against last year's encumbrances are GAAP expenditures this year, so they are subtracted.
- [o] \$560,000
  > \$500,000 + \$130,000 of year-end encumbrances - \$90,000 of goods received against last year's encumbrances + \$20,000 inventory increase = \$560,000.
- \$650,000
  > This leaves out the beginning encumbrances. Goods ordered last year and received this year are GAAP expenditures this year, though this year's budget never charged them.
- \$740,000
  > This adds back the beginning encumbrances along with the year-end ones. They were charged to last year's budget, not this year's, so they reduce the GAAP result.

| Item | Amount |
|---|---:|
| Net change in fund balance (budgetary basis) | \$500,000 |
| Add: encumbrances outstanding at year-end | 130,000 |
| Less: goods received against beginning encumbrances | (90,000) |
| Add: increase in inventory (consumption method) | 20,000 |
| Net change in fund balance (GAAP basis) | \$560,000 |

Under the consumption method, the \$20,000 of inventory bought but not used is not yet a GAAP expenditure, so it is added back. The reconciliation is a schedule presented with the budgetary comparison, not a set of journal entries.

</MultipleChoice>

### Types of Budget-to-GAAP Differences {/* #types-of-budget-to-gaap-differences */}

The items in the table above fall into four broader kinds of difference between budgetary reporting and GAAP reporting. Naming the kind helps in building the reconciliation, because each kind calls for a different adjustment.

| Type | Source | Examples |
|---|---|---|
| **Basis differences** | The budget uses a basis of accounting other than the GAAP basis for the fund | Cash or near-cash budgeting; encumbrances charged as expenditures |
| **Timing differences** | Appropriations cover a period other than the fiscal year | Biennial budgets; continuing, project-length, or automatically re-appropriated appropriations |
| **Perspective differences** | The budget is organized differently from the GAAP fund structure | A budget adopted by program or organizational unit, with programs that cut across funds |
| **Entity differences** | The budget covers different organizations or activities than the GAAP reporting entity | A budget that leaves out a blended component unit, or includes an organization outside the reporting entity |

<Picture name="two-books" />

Perspective differences can be so large that a government cannot present comparisons for the general fund and each major special revenue fund at all, because its legally adopted budget does not follow those funds. GASB's rule for that case is that the government presents its budgetary comparison schedules as RSI based on the fund, organization, or program structure that it uses for its legally adopted budget. The schedules still compare the original and final budgets with actual amounts on the budgetary basis.

<MultipleChoice id="MCQ-BAR-00994">

Bear City's general fund budget uses the modified accrual basis, does not charge encumbrances against appropriations, and covers the city's fiscal year. The budget includes the Bear City Housing Commission, which is outside the city's financial reporting entity. Which of the following kinds of difference between budgetary and GAAP reporting does the commission create?

- A basis difference
  > Basis differences arise when the budget uses a different basis of accounting, such as cash or encumbrances charged as expenditures. This budget uses modified accrual, the GAAP basis for the general fund.
- A timing difference
  > Timing differences come from appropriations that cover a period other than the fiscal year, such as biennial budgets or continuing appropriations. This budget covers the city's fiscal year.
- A perspective difference
  > Perspective differences come from organizing the budget differently from the fund structure, such as by program. The issue here is which organizations the budget covers, not how it is organized.
- [o] An entity difference
  > The budget includes an organization that is outside the city's GAAP reporting entity, which is an entity difference.

Budget-to-GAAP differences fall into four kinds: basis, timing, perspective, and entity. An entity difference arises when the appropriated budget includes or excludes organizations, programs, activities, or functions differently from the GAAP reporting entity. The housing commission is in the budget but not in the reporting entity, so the reconciliation removes its activity from the budgetary amounts.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00995">

Bear City's council adopts the city's annual budget by program, and the budget does not show amounts by fund. The city therefore cannot present a budgetary comparison for its general fund or its one major special revenue fund. How should Bear City present its budgetary comparison information?

- No schedule, with a note that the budget is not adopted by fund
  > A perspective difference does not remove the requirement. The comparison is presented using the structure of the budget that was legally adopted.
- General fund schedules with budget amounts allocated by estimate
  > Estimated allocations are not the legally adopted budget, so a comparison with them could not show whether the city complied with its budget.
- [o] RSI schedules based on the program structure of its budget
  > When perspective differences prevent comparisons for the general fund and major special revenue funds, the schedules follow the fund, organization, or program structure of the legally adopted budget.
- Program-based schedules presented among the basic statements
  > The structure is right, but under GASB 103 budgetary comparison schedules are presented only as RSI, never as basic financial statements.

A government whose budget structure differs so much from its fund structure that it cannot present comparisons for the general fund and each major special revenue fund presents its budgetary comparison schedules as required supplementary information based on the fund, organization, or program structure of its legally adopted budget. Bear City adopts its budget by program, so its schedules compare original and final program budgets with actual program amounts on the budgetary basis.

</MultipleChoice>

---

## Decision Flow {/* #decision-flow */}

```mermaid
%% FIG-BAR-00205
flowchart TD
    A{"General fund or major<br/>special revenue fund?"} -->|No| C["No budgetary comparison<br/>required"]
    A -->|Yes| B{"Legally adopted<br/>annual budget?"}
    B -->|No| C
    B -->|Yes| D["Present budgetary comparison<br/>schedule as RSI, with both<br/>variance columns"]
    D --> E{"Budgetary basis<br/>same as GAAP?"}
    E -->|Yes| F["No reconciliation needed"]
    E -->|No| G["Reconcile to GAAP in a<br/>separate schedule or<br/>in the notes to RSI"]
```

---

## Summary {/* #summary */}

| Concept | Key Point |
|---|---|
| **Required for** | General fund and each major special revenue fund with a legally adopted annual budget |
| **Location** | Required supplementary information only (GASB 103) |
| **Columns** | Original budget, final budget, actual on the budgetary basis, and two variance columns (original to final; final to actual) |
| **Explanations** | Significant variances explained in the notes to RSI |
| **Basis** | Actual column uses the budgetary basis, which may differ from GAAP |
| **Reconciliation** | Required when the budgetary basis differs from GAAP |
| **Audit status** | Not covered by the opinion on the basic statements; the auditor applies limited procedures |

:::tip[Exam Tip]

Older study materials describe the GASB 34 rules: a choice between a basic statement and RSI, and an optional variance column. Those rules no longer apply. Under GASB 103 the comparison is always RSI, and both variance columns are required.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00996">

During the year, Bear City's council added \$900,000 to the general fund's public safety appropriation for police overtime. The amendment creates a significant variance between the original and final budgets in the budgetary comparison schedule. Where should Bear City explain the original-to-final variance?

- In the notes to the basic financial statements
  > The notes to the basic statements disclose significant violations of finance-related legal provisions, but a legally authorized budget amendment is not a violation. Budget variances are explained with the schedule they come from.
- In the auditor's report on the financial statements
  > The auditor's report does not explain the government's results. The auditor applies limited procedures to RSI and does not opine on it.
- Nowhere, since only final-to-actual variances are explained
  > GASB 103 requires explanations of significant variances in both variance columns, original to final as well as final to actual.
- [o] In the notes to required supplementary information
  > The budgetary comparison schedule is RSI, and significant variances in both of its variance columns are explained in the notes to RSI.

Under GASB 103, the schedule shows two required variance columns, original budget to final budget and final budget to actual, and significant variances in both are explained in the notes to RSI. The \$900,000 amendment is a significant original-to-final variance, so the notes to RSI explain why the council raised the public safety appropriation.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00997">

Grizzly County presents budgetary comparison schedules as RSI for its general fund and its Road Fund, a major special revenue fund. It also chooses to present a schedule for its Library Fund, a nonmajor special revenue fund with a legally adopted annual budget. How should the county present the Library Fund schedule?

- [o] As supplementary information, not RSI
  > Only the general fund and major special revenue funds with legally adopted annual budgets require a comparison. A comparison the county presents voluntarily is supplementary information outside RSI.
- As RSI, like the general fund schedule
  > RSI covers the required comparisons. The Library Fund is nonmajor, so its schedule is not required and is not RSI.
- As a basic financial statement, after the fund statements
  > GASB 103 removed the option to present budgetary comparisons as basic financial statements, and a voluntary schedule is not a basic statement either.
- As a note to the basic financial statements
  > A budgetary comparison is a schedule, not a note disclosure. The notes do not present budget-to-actual comparisons for individual funds.

A budgetary comparison is required for the general fund and for each major special revenue fund that has a legally adopted annual budget, and those schedules are RSI. The Library Fund has a budget but is nonmajor, so the county is not required to present a comparison for it. When it chooses to, the schedule is supplementary information outside RSI, typically presented with the nonmajor fund schedules in an annual comprehensive financial report.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00998">

Bear City controls appropriations at the function level. The general fund as a whole was \$400,000 under its appropriations, but parks and recreation spent \$1,380,000 on the budgetary basis against \$1,300,000 appropriated, a significant violation of finance-related legal provisions. Besides explaining the variance in the notes to RSI, which of the following must Bear City do?

- Report an \$80,000 liability for the overspending in the general fund
  > Overspending an appropriation does not create an obligation to anyone outside the government. No liability arises from the budget violation itself.
- Revise the final budget column so that it equals the amount actually spent
  > The final budget includes only legally authorized changes. The city cannot raise it to match spending without a legal amendment, and doing so would hide the violation the schedule is meant to show.
- Present the general fund budgetary comparison among the basic financial statements
  > Under GASB 103 the comparison is presented only as RSI. A budget violation does not move it into the basic statements.
- [o] Disclose the violation and the actions taken in the notes to the basic statements
  > A significant violation of finance-related legal provisions is disclosed in the notes to the basic financial statements, together with the actions taken to address it.

Because appropriations are controlled by function, the \$80,000 overspending in parks and recreation (\$1,380,000 - \$1,300,000) is a violation of the budget even though the general fund as a whole was under its appropriations. The notes to RSI disclose the excess of expenditures over appropriations and explain the variance. Because the violation is a significant violation of finance-related legal provisions, the notes to the basic financial statements also disclose it, with the actions taken to address it.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00999">

Grizzly County's general fund budget charges encumbrances against appropriations when purchase orders are issued. For the year, original appropriations totaled \$8,800,000 and final appropriations totaled \$9,000,000. GAAP-basis expenditures were \$8,850,000. Encumbrances of \$120,000 were outstanding at the beginning of the year; they were charged to the prior year's budget, and the goods arrived this year at those amounts. Encumbrances outstanding at year-end were \$200,000. What final-to-actual variance should the county report for total expenditures in its budgetary comparison schedule?

- \$50,000 unfavorable
  > This adds the year-end encumbrances but does not remove the \$120,000 of goods received against last year's encumbrances, which this year's budget never charged.
- [o] \$70,000 favorable
  > Budgetary expenditures are \$8,850,000 - \$120,000 + \$200,000 = \$8,930,000, which is \$70,000 under the final appropriations of \$9,000,000.
- \$130,000 unfavorable
  > This compares budgetary expenditures of \$8,930,000 with the original appropriations of \$8,800,000. The final-to-actual column uses the final budget.
- \$150,000 favorable
  > This compares GAAP-basis expenditures with the final budget. The actual column is on the budgetary basis, the same basis as the budget.

The actual column is on the budgetary basis, so start with GAAP-basis expenditures and reverse the reconciliation: subtract the \$120,000 of goods received against beginning encumbrances (GAAP expenditures this year, but charged to last year's budget) and add the \$200,000 of year-end encumbrances (charged to this year's budget, but not GAAP expenditures). Budgetary expenditures are \$8,850,000 - \$120,000 + \$200,000 = \$8,930,000. Final appropriations of \$9,000,000 less \$8,930,000 = \$70,000 under budget, a favorable variance for expenditures.

```drawing
id: FIG-BAR-00911
# The budget counts the order, and GAAP counts the goods
text: A table. $120,000, placed last year and received now, In the budget: Last year; Under GAAP: This year. $200,000, placed now and not received yet, In the budget: This year; Under GAAP: Next year.
table Orders | In the budget | Under GAAP
- $120,000, placed last year and received now | Last year | __This year__
- $200,000, placed now and not received yet | __This year__ | Next year
[phone]
table Orders | Budget | GAAP
- $120,000, received now | Last year | __This year__
- $200,000, still open | __This year__ | Next year
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-01000">

Bear City's general fund budget charges supplies to expenditures when bought and treats transfers to other funds as expenditures; its GAAP statements use the consumption method for supplies. The budgetary comparison schedule reports actual expenditures of \$9,600,000, including a \$400,000 transfer to the debt service fund, against final appropriations of \$9,750,000. Supplies inventory increased by \$30,000. What total expenditures should Bear City report in the general fund's GAAP-basis statement of revenues, expenditures, and changes in fund balances?

- [o] \$9,170,000
  > \$9,600,000 - \$400,000 transfer - \$30,000 increase in supplies inventory = \$9,170,000.
- \$9,200,000
  > This removes the transfer but leaves out the inventory adjustment. Under the consumption method, supplies bought but not yet used are not expenditures.
- \$9,230,000
  > This adds the inventory increase instead of subtracting it. Purchases exceeded consumption by \$30,000, so GAAP expenditures are lower than budgetary expenditures.
- \$9,570,000
  > This leaves the transfer in expenditures. GAAP reports a transfer to another fund as an other financing use, not an expenditure.

Two budget-to-GAAP differences apply. The budget treats the \$400,000 transfer to the debt service fund as an expenditure, but GAAP reports it as an other financing use, so it comes out of expenditures. The budget charges supplies when bought, but the consumption method charges them when used; inventory rose \$30,000, so purchases exceeded consumption by that amount. GAAP expenditures are \$9,600,000 - \$400,000 - \$30,000 = \$9,170,000. The final appropriations matter for the variance column, not for the GAAP amount.

</MultipleChoice>
