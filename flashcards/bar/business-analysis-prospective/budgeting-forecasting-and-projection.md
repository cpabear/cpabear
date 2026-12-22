---
chapter: bar-budgeting-forecasting-and-projection
---

## cleaning-vs-scrubbing
title: Cleaning vs. scrubbing data
section: data-transformation-for-budgeting

In preparing data for a budget, what is the difference between cleaning it and scrubbing it?

???

**Cleaning** removes duplicates, corrects errors, and standardizes formats, such as eliminating duplicate invoice records.

**Scrubbing** validates the data against business rules and resolves anomalies, such as flagging negative unit quantities for review.

## master-budget-sequence
title: Order of the master budget
section: the-master-budget

Which budget is the starting point of the master budget, and which three budgets come from the production budget?

???

The **sales budget** comes first, because everything else depends on expected sales.

The production budget then drives the **direct materials, direct labor, and manufacturing overhead** budgets. All of these, with selling and administrative costs, feed the cash budget and then the pro forma statements.

## required-production
title: Units to produce
section: the-master-budget

Polar Co. expects to sell 8,000 units in May. It wants 1,200 units on hand at the end of May and starts the month with 900. How many units must it produce?

???

**8,300 units.** Budgeted sales + desired ending inventory - beginning inventory = 8,000 + 1,200 - 900.

The trap is to reverse the two inventories, which gives 7,700.

## materials-to-purchase
title: Materials to purchase
section: the-master-budget

Koala Co. will produce 5,000 units that use 3 pounds of material each. It has 4,000 pounds on hand and wants 2,500 pounds at the end of the month. How many pounds must it buy?

???

**13,500 pounds.** Production needs + desired ending materials - beginning materials = 15,000 + 2,500 - 4,000.

Start from the units to be **produced**, not the units to be sold.

## budgeted-collections
title: Budgeted cash collections
section: worked-example-bear-co-cash-budget

A company collects 70% of sales in the month of sale and 25% in the next month; 5% is uncollectible. Sales are \$100,000 in January and \$200,000 in February. What are February's cash collections?

???

**\$165,000.** February sales give \$200,000 × 70% = \$140,000, and January sales give \$100,000 × 25% = \$25,000.

The 5% that is never collected never appears as a receipt.

## depreciation-in-cash-budget
title: Depreciation in a cash budget
section: worked-example-bear-co-cash-budget

Fixed operating expenses are \$60,000 a month, including \$8,000 of depreciation. What amount goes in the cash budget's disbursements?

???

**\$52,000.** Depreciation is an expense but not a cash payment, so it is left out of cash disbursements.

## cash-budget-borrowing
title: Borrowing to restore minimum cash
section: financing-section-of-the-cash-budget

Cub Co. starts the month with \$15,000 of cash, expects to collect \$90,000, and will pay \$112,000. It keeps a \$10,000 minimum balance and borrows in multiples of \$5,000. How much must it borrow?

???

**\$20,000.** Cash before financing is \$15,000 + \$90,000 - \$112,000 = -\$7,000, so Cub needs \$17,000 to reach the minimum, rounded **up** to \$20,000.

Ending cash is \$13,000.

## cash-budget-loan-interest
title: Loan interest in a cash budget
section: financing-section-of-the-cash-budget

A company borrows in October and repays the loan with all its interest in December. In which month does the cash budget show the interest?

???

**December**, the month of repayment. When interest is paid together with the principal, it is a disbursement when paid, not in the months it accrues.

## static-vs-flexible-budget
title: Static vs. flexible budget
section: budget-approaches

What activity level does a static budget use, what level does a flexible budget use, and which one belongs in variance analysis?

???

**Static:** the volume originally planned. **Flexible:** the volume actually achieved.

Use the **flexible budget** for variance analysis. Comparing actual costs with a static budget mixes the effect of volume with the effect of efficiency.

## rolling-budget
title: Rolling budget
section: budget-approaches

What is a rolling (continuous) budget, and what is its advantage?

???

A budget that **adds a new period as each period ends**, so it always covers a full planning horizon. The cost is more administrative effort.

## zero-based-vs-incremental
title: Zero-based vs. incremental budget
section: budget-approaches

How do a zero-based budget and an incremental budget differ in where they start, and what is the main drawback of each?

???

**Zero-based:** every expense must be justified from zero each period. It removes budgetary slack but is time-consuming.

**Incremental:** starts from the prior budget and adjusts it. It is quick and easy but carries forward past inefficiencies.

## moving-average-forecast
title: Moving average forecast
section: forecasting-techniques

Sales for Months 1 to 4 were \$60,000, \$70,000, \$90,000, and \$110,000. What is the three-period moving average forecast for Month 5?

???

**\$90,000.** Average the three most recent months: (\$70,000 + \$90,000 + \$110,000) ÷ 3.

Each period counts equally, so a moving average **lags behind** a strong trend.

## exponential-smoothing-forecast
title: Exponential smoothing
section: forecasting-techniques

The last forecast was \$50,000 and actual sales were \$60,000. With a smoothing constant of 0.4, what is the next forecast?

???

**\$54,000.** (0.4 × \$60,000) + (0.6 × \$50,000) = \$24,000 + \$30,000. The constant goes on the **actual** result, and 1 minus the constant on the prior forecast.

A constant closer to 1 reacts faster to recent changes.

## r-vs-r-squared
title: Correlation vs. determination
section: forecasting-techniques

What is the difference between the correlation coefficient ($r$) and the coefficient of determination ($R^2$)?

???

**$r$** runs from -1 to +1 and shows the **strength and direction** of the relationship.

**$R^2$** runs from 0 to 1 and shows the **share of the variation** in the dependent variable that the independent variable explains. An $R^2$ of 0.64 means 64% is explained and 36% comes from factors the model leaves out.

## regression-cautions
title: Limits of a regression forecast
section: forecasting-techniques

What two cautions apply to a cost forecast built from a regression with a strong correlation?

???

1. **Correlation is not causation.** Two things move together, but one may not cause the other.
2. **Stay in the relevant range.** The formula is reliable only within the range of the data it was fitted to.

## seasonalize-forecast
title: Seasonalizing an annual forecast
section: seasonal-indexes

Grizzly Inc. forecasts annual sales of \$12,000,000. The seasonal index for the second quarter is 0.80. What is the second-quarter forecast?

???

**\$2,400,000.** An average quarter is \$12,000,000 ÷ 4 = \$3,000,000, and \$3,000,000 × 0.80 = \$2,400,000.

To seasonalize, **multiply** by the index.

## deseasonalize-results
title: Deseasonalizing actual sales
section: seasonal-indexes

Fourth-quarter sales are \$3,900,000, and the fourth-quarter seasonal index is 1.30. What are deseasonalized sales, and what do they show?

???

**\$3,000,000** (\$3,900,000 ÷ 1.30), an annual rate of \$12,000,000.

Deseasonalized figures strip out the normal seasonal swing, so they show whether the business is really growing or shrinking from one quarter to the next.

## learning-curve-added-batches
title: Labor hours for added batches
section: learning-curves

The first batch takes 200 labor hours, on an 80% cumulative average-time learning curve. How many hours will batches 3 and 4 take together?

???

**192 hours.**

- After 2 batches: average 160, total 320.
- After 4 batches: average 128, total 512.
- Batches 3 and 4: 512 - 320 = 192.

The trap is 2 × 128 = 256. The average covers **all** units made so far, so added batches are a difference between totals.

## learning-curve-scope
title: Costs a learning curve affects
section: learning-curves

Which budgeted manufacturing costs does a learning curve reduce, and which does it leave alone?

???

It reduces costs **driven by labor time**: direct labor, and overhead applied on labor hours.

It does **not** apply to direct materials, which each unit uses in the same quantity however skilled the workers become.

## forecast-vs-projection
title: Forecast vs. projection
section: projection-techniques-pro-forma-financial-statements

What is the difference between a forecast and a projection?

???

A **forecast** estimates future outcomes from historical data and statistical methods.

A **projection** models results under one or more **hypothetical** ("what-if") assumptions. Pro forma statements show the financial statements if those assumptions hold.

## external-financing-needed
title: External financing needed
section: projection-techniques-pro-forma-financial-statements

Sales will grow from \$2,000,000 to \$2,500,000 at full capacity. Assets run at 80% of sales and payables and accruals at 20%. The net margin is 10%, and 60% of net income is paid as dividends. How much external financing is needed?

???

**\$200,000.**

- Increase in assets: 80% × \$500,000 = \$400,000.
- Less spontaneous liabilities: 20% × \$500,000 = \$100,000.
- Less addition to retained earnings: \$2,500,000 × 10% × 40% = \$100,000.

The first two use the **increase** in sales; retained earnings uses **total** projected sales.

## projected-inventory-driver
title: Projecting the inventory balance
section: projecting-working-capital-with-turnover-ratios

Bear Co. projects sales of \$10,000,000, a gross margin of 30%, and inventory turnover of 7 times. What is projected inventory?

???

**\$1,000,000.** Cost of goods sold is \$10,000,000 × 70% = \$7,000,000, and \$7,000,000 ÷ 7 = \$1,000,000.

Inventory is carried at cost, so it is projected from **cost of goods sold**, not sales.

## growth-vs-industry
title: Growth above the industry rate
section: analyzing-forecasts-and-projections

Kodiak projects revenue growth far above its industry's growth rate. What does that assume about market share, and what should the analyst do?

???

It assumes Kodiak will **gain market share**. The analyst should look for a supportable reason, such as a new product launch or an acquisition, or else revise the growth rate downward.

## mad-vs-bias
title: MAD vs. bias
section: measuring-forecast-accuracy

What does mean absolute deviation (MAD) tell you about a set of forecasts that bias does not, and the other way around?

???

**MAD** averages the errors **without** their signs. It measures accuracy: the typical size of a miss.

**Bias** averages the errors **with** their signs. It shows whether the forecasts lean consistently one way, which points to a systematic problem. A biased forecast can still have a small MAD.

## forecast-error-computation
title: Computing MAD and bias
section: measuring-forecast-accuracy

A company forecast \$100,000 of sales in each of three months. Actual sales were \$106,000, \$97,000, and \$91,000. Compute MAD and the average error.

???

Errors are actual minus forecast: +\$6,000, -\$3,000, and -\$9,000.

- **MAD:** (\$6,000 + \$3,000 + \$9,000) ÷ 3 = **\$6,000**.
- **Average error:** -\$6,000 ÷ 3 = **-\$2,000**. On average, the forecasts ran \$2,000 too high.
