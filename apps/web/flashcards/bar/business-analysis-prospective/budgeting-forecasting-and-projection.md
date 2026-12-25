---
chapter: bar-budgeting-forecasting-and-projection
---

## structured-vs-unstructured-data
title: Structured vs. unstructured data
section: data-transformation-for-budgeting

Structured vs. unstructured data

???

**Structured:** already in rows and columns, such as general ledger balances, ERP tables, and sales databases.

**Unstructured:** free-form, such as emails, contracts, and customer feedback.

## cleaning-vs-scrubbing
title: Cleaning vs. scrubbing data
section: data-transformation-for-budgeting

Budget data: cleaning vs. scrubbing

???

**Cleaning** removes duplicates, corrects errors, and standardizes formats, such as eliminating duplicate invoice records.

**Scrubbing** validates the data against business rules and resolves anomalies, such as flagging negative unit quantities for review.

## operating-financial-capital-budgets
title: Three types of budget
section: budgeting-overview

Operating vs. financial vs. capital budget

???

- **Operating:** revenue, production, and operating expenses for the coming period
- **Financial:** cash budget, budgeted balance sheet, and statement of cash flows
- **Capital:** long-term investments in plant and equipment

## master-budget-sequence
title: Order of the master budget
section: the-master-budget

Master budget: starting point

???

The **sales budget** comes first, because everything else depends on expected sales.

The production budget then drives the **direct materials, direct labor, and manufacturing overhead** budgets. All of these, with selling and administrative costs, feed the cash budget and then the pro forma statements.

## required-production
title: Units to produce
section: the-master-budget

Expected sales 8,000 units. Beginning inventory 900, desired ending inventory 1,200.

Units to produce?

???

**8,300 units.** Budgeted sales + desired ending inventory - beginning inventory = 8,000 + 1,200 - 900.

The trap is to reverse the two inventories, which gives 7,700.

## materials-to-purchase
title: Materials to purchase
section: the-master-budget

Production 5,000 units at 3 pounds each. Beginning materials 4,000 pounds, desired ending 2,500.

Pounds to buy?

???

**13,500 pounds.** Production needs + desired ending materials - beginning materials = 15,000 + 2,500 - 4,000.

Start from the units to be **produced**, not the units to be sold.

## direct-labor-budget
title: Direct labor budget
section: the-master-budget

Sales 4,800 units, production 5,000 units. Half an hour a unit at \$24 an hour.

Direct labor budget?

???

**\$60,000:** 5,000 × 0.5 hour × \$24.

Labor follows units **produced**, not units sold.

## budgeted-collections
title: Budgeted cash collections
section: worked-example-bear-co-cash-budget

Collections: 70% in month of sale, 25% next month, 5% never. Sales: January \$100,000, February \$200,000.

February collections?

???

**\$165,000.** February sales give \$200,000 × 70% = \$140,000, and January sales give \$100,000 × 25% = \$25,000.

The 5% that is never collected never appears as a receipt.

## depreciation-in-cash-budget
title: Depreciation in a cash budget
section: worked-example-bear-co-cash-budget

Fixed operating expenses \$60,000 a month, including \$8,000 of depreciation.

Cash budget disbursement?

???

**\$52,000.** Depreciation is an expense but not a cash payment, so it is left out of cash disbursements.

## cash-budget-borrowing
title: Borrowing to restore minimum cash
section: financing-section-of-the-cash-budget

Cub Co.: cash \$15,000, collections \$90,000, payments \$112,000, minimum \$10,000. Borrows in multiples of \$5,000.

Amount to borrow?

???

**\$20,000.** Cash before financing is \$15,000 + \$90,000 - \$112,000 = -\$7,000, so Cub needs \$17,000 to reach the minimum, rounded **up** to \$20,000.

Ending cash is \$13,000.

## cash-budget-loan-interest
title: Loan interest in a cash budget
section: financing-section-of-the-cash-budget

October loan, repaid with interest in December: interest in which cash budget?

???

**December**, the month of repayment. When interest is paid together with the principal, it is a disbursement when paid, not in the months it accrues.

## rolling-budget
title: Rolling budget
section: budget-approaches

Rolling (continuous) budget

???

A budget that **adds a new period as each period ends**, so it always covers a full planning horizon. The cost is more administrative effort.

## zero-based-vs-incremental
title: Zero-based vs. incremental budget
section: budget-approaches

Zero-based vs. incremental budget

???

**Zero-based:** every expense must be justified from zero each period. It removes budgetary slack but is time-consuming.

**Incremental:** starts from the prior budget and adjusts it. It is quick and easy but carries forward past inefficiencies.

## moving-average-forecast
title: Moving average forecast
section: forecasting-techniques

Sales, Months 1 to 4: \$60,000, \$70,000, \$90,000, \$110,000.

Three-period moving average for Month 5?

???

**\$90,000.** Average the three most recent months: (\$70,000 + \$90,000 + \$110,000) ÷ 3.

Each period counts equally, so a moving average **lags behind** a strong trend.

## exponential-smoothing-forecast
title: Exponential smoothing
section: forecasting-techniques

Last forecast \$50,000, actual \$60,000, smoothing constant 0.4.

Next forecast?

???

**\$54,000.** (0.4 × \$60,000) + (0.6 × \$50,000) = \$24,000 + \$30,000. The constant goes on the **actual** result, and 1 minus the constant on the prior forecast.

A constant closer to 1 reacts faster to recent changes.

## regression-cost-equation
title: Cost equation from a regression
section: forecasting-techniques

Regression of monthly cost on machine hours: intercept \$15,000, slope \$6.

Cost at 4,000 hours, and meaning of each number?

???

**\$39,000:** \$15,000 + \$6 × 4,000.

The intercept estimates the **fixed** cost, and the slope the **variable** cost per machine hour.

## r-vs-r-squared
title: Correlation vs. determination
section: forecasting-techniques

Regression: $r$ vs. $R^2$

???

**$r$** runs from -1 to +1 and shows the **strength and direction** of the relationship.

**$R^2$** runs from 0 to 1 and shows the **share of the variation** in the dependent variable that the independent variable explains. An $R^2$ of 0.64 means 64% is explained and 36% comes from factors the model leaves out.

## regression-cautions
title: Limits of a regression forecast
section: forecasting-techniques

Strong regression forecast: two cautions

???

1. **Correlation is not causation.** Two things move together, but one may not cause the other.
2. **Stay in the relevant range.** The formula is reliable only within the range of the data it was fitted to.

## seasonalize-forecast
title: Seasonalizing an annual forecast
section: seasonal-indexes

Annual sales forecast \$12,000,000, second-quarter seasonal index 0.80.

Second-quarter forecast?

???

**\$2,400,000.** An average quarter is \$12,000,000 ÷ 4 = \$3,000,000, and \$3,000,000 × 0.80 = \$2,400,000.

To seasonalize, **multiply** by the index.

## deseasonalize-results
title: Deseasonalizing actual sales
section: seasonal-indexes

Fourth-quarter sales \$3,900,000, seasonal index 1.30.

Deseasonalized sales, and what they show?

???

**\$3,000,000** (\$3,900,000 ÷ 1.30), an annual rate of \$12,000,000.

Deseasonalized figures strip out the normal seasonal swing, so they show whether the business is really growing or shrinking from one quarter to the next.

## learning-curve-added-batches
title: Labor hours for added batches
section: learning-curves

First batch: 200 labor hours. 80% cumulative average-time learning curve.

Hours for batches 3 and 4 together?

???

**192 hours.**

- After 2 batches: average 160, total 320.
- After 4 batches: average 128, total 512.
- Batches 3 and 4: 512 - 320 = 192.

The trap is 2 × 128 = 256. The average covers **all** units made so far, so added batches are a difference between totals.

## learning-curve-scope
title: Costs a learning curve affects
section: learning-curves

Learning curve: which costs does it reduce?

???

It reduces costs **driven by labor time**: direct labor, and overhead applied on labor hours.

It does **not** apply to direct materials, which each unit uses in the same quantity however skilled the workers become.

## forecast-vs-projection
title: Forecast vs. projection
section: projection-techniques-pro-forma-financial-statements

Forecast vs. projection

???

A **forecast** estimates future outcomes from historical data and statistical methods.

A **projection** models results under one or more **hypothetical** ("what-if") assumptions. Pro forma statements show the financial statements if those assumptions hold.

## supportable-assumptions
title: Support for an assumption
section: projection-techniques-pro-forma-financial-statements

Budget assumption: three acceptable kinds of support

???

**Historical data, a contract, or a documented management decision.** "Revenue will double", with none of them behind it, is not a budget assumption.

## external-financing-needed
title: External financing needed
section: projection-techniques-pro-forma-financial-statements

Sales \$2,000,000 to \$2,500,000, full capacity. Assets 80% of sales, payables and accruals 20%. Net margin 10%, payout 60%.

External financing needed?

???

**\$200,000.**

- Increase in assets: 80% × \$500,000 = \$400,000.
- Less spontaneous liabilities: 20% × \$500,000 = \$100,000.
- Less addition to retained earnings: \$2,500,000 × 10% × 40% = \$100,000.

The first two use the **increase** in sales; retained earnings uses **total** projected sales.

## external-financing-drivers
title: Lowering external financing needed
section: projection-techniques-pro-forma-financial-statements

External financing needed: four things that lower it

???

- **Slower sales growth**, so assets grow less
- **Higher net profit margin**
- **Lower dividend payout**
- **Spare capacity**, so fixed assets needn't grow

## projected-inventory-driver
title: Projecting the inventory balance
section: projecting-working-capital-with-turnover-ratios

Projected sales \$10,000,000, gross margin 30%, inventory turnover 7 times.

Projected inventory?

???

**\$1,000,000.** Cost of goods sold is \$10,000,000 × 70% = \$7,000,000, and \$7,000,000 ÷ 7 = \$1,000,000.

Inventory is carried at cost, so it is projected from **cost of goods sold**, not sales.

## projected-receivables
title: Projecting receivables from days
section: projecting-working-capital-with-turnover-ratios

Projected credit sales \$3,650,000. Collection slows from 40 to 50 days (365-day year).

Added receivables to finance?

???

**\$100,000:** 10 more days × \$10,000 of credit sales a day.

## judging-projected-ratios
title: Judging projected ratios
section: analyzing-forecasts-and-projections

Ratios on projected statements: three things to compare them with

???

1. The company's **own past ratios**: is the trend consistent?
2. **Industry benchmarks**: is the projection out of line?
3. **Debt covenant limits**: will it stay in compliance?

## index-for-each-assumption
title: Matching indices to assumptions
section: analyzing-forecasts-and-projections

Index to test each: projected sales growth, cost increases, interest cost

???

- Sales growth: **GDP growth and industry revenue growth**
- Cost increases: **Consumer Price Index**
- Interest cost: **prime rate or SOFR**

## growth-vs-industry
title: Growth above the industry rate
section: analyzing-forecasts-and-projections

Projected growth far above the industry's: what it assumes

???

That the company will **gain market share**. The analyst should look for a supportable reason, such as a new product launch or an acquisition, or else revise the growth rate downward.

## mad-vs-bias
title: MAD vs. bias
section: measuring-forecast-accuracy

Mean absolute deviation (MAD) vs. bias

???

**MAD** averages the errors **without** their signs. It measures accuracy: the typical size of a miss.

**Bias** averages the errors **with** their signs. It shows whether the forecasts lean consistently one way, which points to a systematic problem. A biased forecast can still have a small MAD.

## forecast-error-computation
title: Computing MAD and bias
section: measuring-forecast-accuracy

Forecast \$100,000 a month for three months. Actual: \$106,000, \$97,000, \$91,000.

MAD and average error?

???

Errors are actual minus forecast: +\$6,000, -\$3,000, and -\$9,000.

- **MAD:** (\$6,000 + \$3,000 + \$9,000) ÷ 3 = **\$6,000**.
- **Average error:** -\$6,000 ÷ 3 = **-\$2,000**. On average, the forecasts ran \$2,000 too high.
