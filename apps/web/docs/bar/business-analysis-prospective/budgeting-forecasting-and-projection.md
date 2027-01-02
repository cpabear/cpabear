---
uid: bar-budgeting-forecasting-and-projection
description: "The master budget, budgeting approaches, forecasting techniques, and pro forma statements. Free BAR chapter with practice questions."
---

# Budgeting, Forecasting, and Projection

<Picture name="plan-on-the-table" />

Historical analysis asks what happened. Planning asks what will happen, and what the entity should do about it. Three related tools turn strategy into numbers. A **budget** sets targets for a future period. A **forecast** estimates future outcomes from historical data and statistical methods. A **projection** models results under one or more hypothetical ("what-if") assumptions.

The BAR section tests whether you can prepare a budget from supportable assumptions, use forecasting techniques to model revenue, costs, and profit, run planning analyses such as sensitivity and breakeven, and judge a forecast's reasonableness with ratios and outside indices. This chapter starts with the data a plan is built on, then walks through the master budget, forecasting methods, and pro forma projections, and ends with the analysis of the results. The techniques that test a plan (cost-benefit analysis, breakeven analysis, sensitivity analysis, what-if scenarios, and predictive analytics) have two chapters of their own, [Planning Techniques](./planning-techniques.md) and [Sensitivity, Scenarios, and Predictive Analytics](./sensitivity-scenarios-and-predictive-analytics.md).

---

## Data Transformation for Budgeting {/* #data-transformation-for-budgeting */}

A budget is only as good as its data. Organizations hold **structured data** (general ledger balances, ERP tables, sales databases) and **unstructured data** (emails, contracts, customer feedback). Before modeling, the raw data has to be transformed into something reliable and usable:

| Step | Description | Example |
|---|---|---|
| **Collecting** | Gathering data from internal and external sources | Exporting 36 months of sales from the ERP system |
| **Cleaning** | Removing duplicates, correcting errors, standardizing formats | Eliminating duplicate invoice records |
| **Scrubbing** | Validating data against business rules and resolving anomalies | Flagging negative unit quantities for review |
| **Structuring** | Organizing data into a consistent, analyzable format | Converting free-text dates to YYYY-MM-DD |
| **Enriching** | Adding external benchmarks or indices to internal data | Appending CPI data for inflation-adjusted projections |

The old rule "garbage in, garbage out" applies. A budget built on duplicate transactions, miscoded accounts, or stale prices produces misleading targets and unreliable variance analysis later.

<MultipleChoice id="MCQ-BAR-00183">

An analyst at Panda Industries tests sales orders exported from the ERP system against the company's business rules, flags lines with a negative quantity or a ship date before the order date, and has the sales team resolve them. Which of the following data transformation steps is the analyst performing?

- Cleaning
  > Cleaning removes duplicate records, corrects known errors, and standardizes formats. Testing each record against business rules and resolving the anomalies it turns up is scrubbing.
- Enriching
  > Enriching adds outside data, such as a price index or an industry benchmark, to the internal records. Nothing from outside the company is being added here.
- [o] Scrubbing
  > Scrubbing validates data against business rules, such as "a quantity cannot be negative", and resolves the anomalies it finds before the data is used.
- Structuring
  > Structuring puts data into a consistent, analyzable format, such as converting free-text dates to one date format. The analyst is testing whether values make sense, not changing how they are recorded.

Exporting the orders from the ERP system is collecting. Checking each line against the company's rules (a quantity cannot be negative, and an order cannot ship before it is placed) and resolving the exceptions with the people who know the facts is scrubbing. If the analyst skipped this step, the bad lines would flow into the sales forecast and every budget built on it, and later into the variance analysis: garbage in, garbage out.

</MultipleChoice>

---

## Budgeting Overview {/* #budgeting-overview */}

<Picture name="budget-blueprint-desk" />

A budget does four jobs at once. It forces **planning**, because management must put numbers on its goals. It aids **coordination**, because the sales plan drives the production plan, which drives purchasing and hiring. It supports **control**, because actual results can be measured against it. And it allows **performance evaluation**, through the variance analysis covered in [Variance Analysis](../business-analysis-historical/variance-analysis.md).

Budgets fall into three broad types:

| Budget Type | Scope |
|---|---|
| **Operating budget** | Revenue, production, and operating expense plans for the coming period |
| **Financial budget** | Cash budget, budgeted balance sheet, and budgeted statement of cash flows |
| **Capital budget** | Long-term investments in plant, equipment, and other capital assets |

<MultipleChoice id="MCQ-BAR-00184">

Bear Co. is preparing its budgets for Year 2. Which of the following belongs to Bear's financial budget?

- [o] The cash budget, showing monthly receipts and payments
  > The financial budget is made up of the cash budget, the budgeted balance sheet, and the budgeted statement of cash flows, which show how the operating plans affect cash and financial position.
- The production budget, showing units to be made each month
  > Production plans are part of the operating budget, which covers revenue, production, and operating expenses for the coming period.
- The plan to replace a packaging line with new equipment
  > A long-term investment in plant and equipment belongs in the capital budget, not the financial budget.
- The selling and administrative expense budget for the year
  > Selling and administrative costs are operating expenses, so their budget is part of the operating budget.

Budgets fall into three types. The operating budget plans revenue, production, and operating expenses: the sales, production, materials, labor, overhead, and selling and administrative budgets. The financial budget shows what those plans mean for cash and financial position: the cash budget, the budgeted balance sheet, and the budgeted statement of cash flows. The capital budget plans long-term investments in plant, equipment, and other capital assets.

</MultipleChoice>

---

## The Master Budget {/* #the-master-budget */}

The master budget is the organization's complete financial plan. Its parts are linked in sequence: everything starts with the sales forecast and ends with pro forma (projected) financial statements.

```mermaid
%% FIG-BAR-00041
graph TD
    A["Sales<br/>budget"] --> B["Production<br/>budget"]
    B --> C["Direct<br/>materials"]
    B --> D["Direct<br/>labor"]
    B --> E["Manufacturing<br/>overhead"]
    A --> F["Selling and<br/>admin"]
    C --> G["Cash<br/>budget"]
    D --> G
    E --> G
    F --> G
    G --> H["Pro forma<br/>income statement"]
    G --> I["Pro forma<br/>balance sheet"]
```

The **sales budget** is the starting point: expected unit sales times the expected selling price. The **production budget** then works out how many units to make, allowing for the inventory the company wants on hand at the end of the period:

$$
\text{Required Production} = \text{Budgeted Sales (units)} + \text{Desired Ending Inventory} - \text{Beginning Inventory}
$$

<Picture name="april-production" />

For example, if Bear Co. expects to sell 10,000 units in April, wants 2,000 units on hand at the end of April, and starts the month with 1,500, it must produce 10,000 + 2,000 - 1,500 = 10,500 units.

The **direct materials budget** applies the same logic to raw materials, and the **direct labor budget** prices the hours needed:

$$
\text{Materials to Purchase} = \text{Production Needs} + \text{Desired Ending Materials} - \text{Beginning Materials}
$$

$$
\text{Budgeted Labor Cost} = \text{Units to Produce} \times \text{Labor Hours per Unit} \times \text{Wage Rate per Hour}
$$

The **manufacturing overhead** and **selling and administrative** budgets separate fixed and variable costs, so that a flexible budget can be prepared later. All of these feed the **cash budget**, which projects cash receipts and payments month by month and shows whether the entity will need to borrow. It is the main tool for short-term cash management.

<MultipleChoice id="MCQ-BAR-00185">

Cub Co. budgets sales of 20,000 units for the first quarter of Year 2. It expects to have 3,000 finished units on hand at the start of the quarter and wants 4,500 at the end. Each unit takes 0.5 direct labor hour, and the wage rate is \$24 an hour. Cub applies variable manufacturing overhead at \$6 per direct labor hour. What amount should Cub budget for direct labor cost in the first quarter?

- \$240,000
  > This budgets labor for the 20,000 units to be sold. Labor is needed for the units to be produced, which must also build finished goods inventory by 1,500 units.
- [o] \$258,000
  > Production is 20,000 + 4,500 - 3,000 = 21,500 units, which need 10,750 labor hours at \$24 an hour.
- \$294,000
  > This adds the 4,500 units of desired ending inventory but does not subtract the 3,000 units already on hand, so it budgets production of 24,500 units.
- \$322,500
  > This adds the \$6 overhead rate to the \$24 wage rate. Variable overhead applied on labor hours belongs in the manufacturing overhead budget, not the direct labor budget.

The production budget comes first: 20,000 units to sell + 4,500 desired ending units - 3,000 on hand = 21,500 units to make. Those take 21,500 × 0.5 = 10,750 direct labor hours, so budgeted labor cost is 10,750 × \$24 = \$258,000. The \$6 overhead rate is used in the manufacturing overhead budget, which would show 10,750 × \$6 = \$64,500 of variable overhead for the same hours.

</MultipleChoice>

### Worked Example: Koala Inc. from Sales to a Purchase Order {/* #worked-example-koala-inc-from-sales-to-a-purchase-order */}

Koala Inc. makes wool blankets and forecasts sales of 1,000 in October, 1,500 in November, and 2,000 in December. Each blanket takes 3 pounds of wool, at \$8 a pound, and half an hour of labor, at \$20 an hour. Koala ends every month with blankets equal to 20% of the next month's sales and with wool equal to 20% of what the next month's production will use. How much wool should it buy in October?

Multiplying October's sales by 3 pounds gives 3,000 pounds, and that order is too small. Work from sales to production first, and only then from production to purchases. October's wool depends on November's production, so the production budget has to run one month further than the purchases budget.

| Blankets | October | November |
|---|---:|---:|
| Budgeted sales | 1,000 | 1,500 |
| Plus desired ending inventory (20% of next month's sales) | 300 | 400 |
| Less beginning inventory | (200) | (300) |
| **Blankets to produce** | **1,100** | **1,600** |

| Wool for October | Pounds |
|---|---:|
| For production (1,100 × 3) | 3,300 |
| Plus desired ending inventory (20% × 1,600 × 3) | 960 |
| Less beginning inventory (20% × 3,300) | (660) |
| **Pounds to buy** | **3,600** |

The purchase order is for 3,600 pounds, or \$28,800. One month's ending inventory is always the next month's beginning inventory, which is why 300 blankets appear in both columns. The extra 600 pounds are for things that no customer buys in October: 300 pounds go into the 100 blankets that are made and not yet sold, and 300 build up the reserve of wool from 660 pounds to 960.

```drawing
id: FIG-BAR-01497
# The two bars are the same length
text: What Koala Inc. needs in October is what it has plus what it makes. It needs 1,000 blankets to sell and 300 for the end of the month, 1,300 in all. It has 200 on hand, so it makes 1,100.
slide: bar/4.1/make/2
stack max=1300 What October needs
- gray 1000 1,000 ;; Blankets to sell
- gray 300 300 ;; For the end
stack max=1300 Where they come from
- gray 200 200 ;; On hand
- green 1100 1,100 ;; To make
```

**Made or sold?** Each line of the budget follows one of two numbers. Materials, labor, and factory overhead go with the blankets that Koala makes. Labor is 1,100 × 0.5 hour × \$20 = \$11,000, with no inventory to adjust for, because hours cannot be stored. Sales revenue, commissions, and cost of goods sold go with the 1,000 that it sells. If overhead is \$4 a blanket plus \$8,800 a month, October's overhead is \$4,400 + \$8,800 = \$13,200, or \$12 for each of the 1,100 blankets, and a blanket costs \$24 + \$10 + \$12 = \$46. If the blankets on hand on October 1 cost the same, budgeted cost of goods sold is 1,000 × \$46 = \$46,000. The \$28,800 wool order is not an expense of the month. It goes into the cash budget when Koala pays for it.

**What if the forecast changes?** Suppose the sales team raises November's forecast by 10%, to 1,650 blankets. October's sales stay the same, but October now has to end with 330 blankets, so it makes 1,130. November makes 1,650 + 400 - 330 = 1,720. October's wool order becomes 3,390 + 1,032 - 660 = 3,762 pounds, 162 more than before. A change in next month's sales moves this month's purchases, and that is why every department has to work from the same forecast.

**When sales fall.** The same formula can give a production figure below sales. If Koala plans to sell 2,000 pairs of socks in January and 1,600 in February, and ends each month with 25% of the next month's sales, January's production is 2,000 + 400 - 500 = 1,900 pairs. As a check on the signs, a company makes more than it sells while sales are growing and less than it sells while they are falling.

### Worked Example: Bear Co. Cash Budget {/* #worked-example-bear-co-cash-budget */}

<Picture name="cash" />

Bear Co. is preparing a cash budget for the second quarter (April through June) using these assumptions:

- **Sales forecast:** March (actual) \$180,000; April \$200,000; May \$240,000; June \$260,000; July \$260,000.
- **Collections:** 60% in the month of sale, 35% in the following month, and 5% uncollectible.
- **Purchases:** 50% of the next month's sales, paid in the month of purchase.
- **Fixed operating expenses:** \$40,000 per month, including \$5,000 of depreciation. The cash portion is \$35,000.
- **Cash balance:** \$25,000 on April 1. Bear Co. wants at least \$20,000 on hand at the end of every month and would borrow to stay above it.

**Step 1: Cash collections**

| Source | April | May | June |
|---|--:|--:|--:|
| Current month sales (60%) | \$120,000 | \$144,000 | \$156,000 |
| Prior month sales (35%) | \$63,000 | \$70,000 | \$84,000 |
| **Total collections** | **\$183,000** | **\$214,000** | **\$240,000** |

**Step 2: Cash disbursements**

| Item | April | May | June |
|---|--:|--:|--:|
| Purchases (50% of next month's sales) | \$120,000 | \$130,000 | \$130,000 |
| Fixed operating expenses (cash portion) | \$35,000 | \$35,000 | \$35,000 |
| **Total disbursements** | **\$155,000** | **\$165,000** | **\$165,000** |

**Step 3: Cash budget summary**

| Line | April | May | June |
|---|--:|--:|--:|
| Beginning cash balance | \$25,000 | \$53,000 | \$102,000 |
| Add: Total collections | \$183,000 | \$214,000 | \$240,000 |
| Less: Total disbursements | (\$155,000) | (\$165,000) | (\$165,000) |
| **Ending cash balance** | **\$53,000** | **\$102,000** | **\$177,000** |

Bear Co. stays above its \$20,000 minimum every month, so it does not need to borrow. The growing balance suggests it will have excess cash by June to invest short term or use to repay debt. Notice two details that exam questions like to test: the 5% of sales that is never collected never appears as a receipt, and depreciation is excluded because it is not a cash payment.

```drawing
id: FIG-BAR-00042
# Only $120,000 of April's sales arrives in April
text: Where Bear Co.'s $200,000 of April sales goes. It collects $120,000 in April and $70,000 in May. The last $10,000 is never collected, so it never appears as a receipt.
stack max=200000 April's sales: $200,000
- green 120000 $120,000 ;; Collected in April
- gray 70000 $70,000 ;; Collected in May
- (hatch) 10000 $10,000 ;; Never
```

<MultipleChoice id="MCQ-BAR-00186">

Panda Industries budgets sales of 12,000 units at \$45 each for the third quarter. It expects to begin the quarter with 2,000 finished units and 9,000 pounds of material and wants to end it with 3,000 units and 10,000 pounds. Each unit uses 4 pounds of material costing \$2.50 a pound. What amount should Panda budget for purchases of material in the third quarter?

- \$122,500
  > This bases material needs on the 12,000 units sold rather than the 13,000 units to be produced. Production must also build finished goods inventory by 1,000 units.
- \$127,500
  > This reverses the material inventory adjustment, subtracting the desired ending inventory and adding the beginning inventory. Panda must buy enough to raise its material inventory by 1,000 pounds.
- \$130,000
  > This is the cost of the 52,000 pounds used in production. It leaves out the 1,000 pounds Panda plans to add to its material inventory.
- [o] \$132,500
  > Production is 12,000 + 3,000 - 2,000 = 13,000 units, which need 52,000 pounds. Adding the 10,000 pounds of desired ending inventory and subtracting the 9,000 on hand gives 53,000 pounds × \$2.50.

The production budget comes first: 12,000 units to sell + 3,000 desired ending finished units - 2,000 on hand = 13,000 units to make. Those need 13,000 × 4 = 52,000 pounds of material. Purchases are production needs + desired ending material - beginning material = 52,000 + 10,000 - 9,000 = 53,000 pounds, which cost 53,000 × \$2.50 = \$132,500. The \$45 selling price belongs in the sales budget and plays no part in purchases.

```drawing
id: FIG-BAR-00674
# The same three steps, first for units and then for pounds
text: A table. Needed, Finished units: 12,000; Pounds of material: 52,000. Wanted at the end, Finished units: 3,000; Pounds of material: 10,000. On hand at the start, Finished units: (2,000); Pounds of material: (9,000). To make or to buy, Finished units: 13,000; Pounds of material: 53,000. Each of the 13,000 units takes 4 pounds, and a pound costs $2.50.
table | Finished units | Pounds of material
- Needed | 12,000 | 52,000
- Wanted at the end | 3,000 | 10,000
- On hand at the start | (2,000) | (9,000)
- (total) To make or to buy | 13,000 | 53,000
small Each of the 13,000 units takes 4 pounds, and a pound costs $2.50.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00187">

Kodiak Partners sells only on credit. It collects 50% of each month's sales in the month of sale, 30% in the following month, and 18% in the second month after the sale; the remaining 2% is never collected. Budgeted sales are \$300,000 for March, \$360,000 for April, \$400,000 for May, and \$420,000 for June. What amount should Kodiak budget for cash collections in May?

- \$308,000
  > This leaves out the 18% of March sales collected in May, the second month after the sale. Each month's collections draw on three months of sales.
- \$354,800
  > This reverses the lags, applying 30% to March sales and 18% to April sales. The 30% comes from the month just before May, April, and the 18% from March.
- [o] \$362,000
  > May collects 50% of May's sales (\$200,000), 30% of April's (\$108,000), and 18% of March's (\$54,000).
- \$368,000
  > This collects 20% of March sales in May, including the 2% that is never collected. Uncollectible sales never appear as receipts in a cash budget.

May's collections come from three months of sales: 50% × \$400,000 = \$200,000 from May, 30% × \$360,000 = \$108,000 from April, and 18% × \$300,000 = \$54,000 from March, for a total of \$362,000. June sales have not happened yet and contribute nothing to May. The 2% of each month's sales that is never collected is a bad debt expense in the budgeted income statement but never a cash receipt.

```drawing
id: FIG-BAR-00675
# Three months of sales pay in May
text: A bar. May's collections: $362,000: $200,000 (50% of May's sales), $108,000 (30% of April's) and $54,000 (18% of March's).
stack max=362000 May's collections: $362,000
- green 200000 $200,000 ;; 50% of May's sales
- gray 108000 $108,000 ;; 30% of April's
- dark 54000 $54,000 ;; 18% of March's
```

</MultipleChoice>

### Financing Section of the Cash Budget {/* #financing-section-of-the-cash-budget */}

<Picture name="short-month-loan" />

Bear Co.'s cash balance never fell below its \$20,000 minimum, so its cash budget needed no financing. When a month does fall short, the cash budget adds a **financing section** that shows how the gap will be filled and, later, repaid. The steps are mechanical. First compute the **cash balance before financing**: beginning cash plus collections less every cash payment, including capital spending. Compare it with the minimum balance the company wants to keep. If it falls short, borrow enough to restore the minimum, rounded up to the borrowing increment the bank requires (often a multiple such as \$5,000 or \$10,000). Borrowing is usually assumed to happen at the start of the month. When a later month shows cash above the minimum, the excess repays the loan.

Interest follows the loan agreement. A common arrangement is that interest accrues on the amount borrowed for as long as it is outstanding and is paid together with the principal. The cash budget then shows the interest as a disbursement in the month of repayment, not in the months it accrues.

**Example (Cub Co.):** Cub Co. starts October with \$22,000, expects to collect \$150,000, and plans to pay out \$181,000. Its cash balance before financing is \$22,000 + \$150,000 - \$181,000 = -\$9,000. Cub wants at least \$20,000 on hand and borrows in multiples of \$5,000, so it needs \$29,000 and borrows \$30,000, ending October with \$21,000. If the loan, taken on October 1 at 12% a year, is repaid with its interest on December 31, December's financing section shows a repayment of \$30,000 and interest of \$30,000 × 12% × 3/12 = \$900.

```drawing
id: FIG-BAR-00043
# A $9,000 shortfall takes a $30,000 loan
text: Cub Co.'s $30,000 loan in October. The first $9,000 covers the shortfall before financing. The next $20,000 restores the minimum balance. Another $1,000 rounds the loan up to a multiple of $5,000.
stack max=30000 The loan: $30,000
- green 9000 $9,000 ;; The shortfall
- gray 20000 $20,000 ;; The minimum balance
- dark 1000 $1,000 ;; Rounding up
```

<MultipleChoice id="MCQ-BAR-00188">

Panda Industries will begin September with \$35,000 of cash. It expects collections of \$410,000, payments of \$440,000 for purchases and operating costs and \$40,000 for new equipment, and depreciation of \$18,000. Panda keeps a minimum cash balance of \$30,000 and borrows from its bank in multiples of \$10,000. How much should Panda budget to borrow in September?

- \$30,000
  > This leaves out the \$40,000 equipment purchase. Capital spending paid in cash is a disbursement in the cash budget, just like purchases and operating costs.
- \$40,000
  > This borrows only enough to cover the \$35,000 shortfall below zero. Panda must also restore its \$30,000 minimum balance, which takes \$65,000.
- \$65,000
  > This is the exact amount needed to restore the minimum balance, but Panda borrows in multiples of \$10,000, so it must round up.
- [o] \$70,000
  > Cash before financing is \$35,000 + \$410,000 - \$440,000 - \$40,000 = -\$35,000. Restoring the \$30,000 minimum takes \$65,000, rounded up to \$70,000.

Cash before financing is beginning cash plus collections less every cash payment: \$35,000 + \$410,000 - \$440,000 - \$40,000 = -\$35,000. To end the month with at least \$30,000, Panda needs \$65,000, and because it borrows in multiples of \$10,000, it borrows \$70,000 and ends September with \$35,000. Depreciation is not a cash payment, so the \$18,000 plays no part.

```drawing
id: FIG-BAR-00676
# The loan has to climb past zero and up to the minimum
text: A timeline. -$35,000: Before financing. $0. $30,000: The minimum. $35,000: After borrowing $70,000. A period: $65,000 needed.
timeline -40..40
- -35 w=340 -$35,000 ;; Before financing
- 0 w=200 $0
- 30 ^ w=340 $30,000 ;; The minimum
- 35 w=340 $35,000 ;; After borrowing $70,000
- span green -35..30 $65,000 needed
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00189">

Polar Inc. borrowed \$60,000 from its bank on March 1 at an annual interest rate of 12%. The loan agreement requires Polar to pay all of the interest when it repays the principal. Polar's June cash budget shows a cash balance before financing of \$140,000, and Polar plans to repay the loan in full, with its interest, on June 30. Polar keeps a minimum cash balance of \$25,000. What ending cash balance should Polar budget for June?

- \$72,800
  > This deducts a full year of interest, \$7,200. The loan is outstanding only from March 1 to June 30, four months.
- [o] \$77,600
  > Polar repays the \$60,000 principal and four months of interest, \$60,000 × 12% × 4/12 = \$2,400, leaving \$140,000 - \$62,400.
- \$79,400
  > This deducts only one month of interest, \$600. Under the agreement, all of the interest since March 1 is paid with the principal in June.
- \$80,000
  > This repays the principal but leaves out the interest. The interest that accrued over the life of the loan is paid in cash in June.

The financing section shows the repayment and the interest in the month they are paid. The loan was outstanding for four months (March, April, May, and June), so the interest is \$60,000 × 12% × 4/12 = \$2,400. Ending cash is \$140,000 - \$60,000 - \$2,400 = \$77,600, comfortably above the \$25,000 minimum, so Polar can repay in full.

</MultipleChoice>

### When Growth Uses Up the Cash {/* #when-growth-uses-up-the-cash */}

A company can have its best month ever and still need a loan to get through it. Moon Bear Toys sells wooden toys to stores. It collects 40% of each month's sales in that month and 55% in the next, and the last 5% is never collected. It pays for each month's toys one month ahead, at 50% of their selling price, and pays \$45,000 a month of other cash costs (its operating costs are \$50,000, including \$5,000 of depreciation). It wants at least \$20,000 on hand and borrows in multiples of \$5,000, at 12% a year.

| | October | November | December |
|---|---:|---:|---:|
| Sales (September \$100,000, January \$160,000) | \$120,000 | \$160,000 | \$200,000 |
| Beginning cash | \$44,000 | \$22,000 | \$22,000 |
| Collections: 40% this month + 55% last month | 103,000 | 130,000 | 168,000 |
| Payments for next month's toys | (80,000) | (100,000) | (80,000) |
| Cash operating costs | (45,000) | (45,000) | (45,000) |
| **Cash before financing** | **22,000** | **7,000** | **65,000** |
| Borrowed on November 1 | | 15,000 | |
| Repaid, with two months' interest | | | (15,300) |
| **Ending cash** | **\$22,000** | **\$22,000** | **\$49,700** |

November is a record month, and it earns a profit: sales of \$160,000, less \$80,000 for the toys sold, \$50,000 of operating costs, and \$8,000 of sales that will never be collected, leave \$22,000 before interest. Yet cash before financing falls by \$15,000. Each step from the profit to the cash is a timing difference:

| From profit to cash, November | Amount |
|---|---:|
| Profit before interest | \$22,000 |
| Add back depreciation | 5,000 |
| Less the increase in collectible receivables (\$66,000 to \$88,000) | (22,000) |
| Less the increase in inventory (\$80,000 to \$100,000) | (20,000) |
| **Change in cash before financing** | **(\$15,000)** |

```drawing
id: FIG-BAR-01498
# Sales climb by a third, and the cash almost runs out
text: Moon Bear Toys' sales and its cash before financing for three months. October has sales of $120,000 and cash of $22,000. November has sales of $160,000 and cash of only $7,000. December has sales of $200,000 and cash of $65,000.
slide: bar/4.2/run
columns h=360 $
- (legend) gray Sales
- (legend) green Cash before financing
- October | 120000 | 22000
- November | 160000 | 7000
- December | 200000 | 65000
[phone]
columns h=360 $
- (legend) gray Sales
- (legend) green Cash before financing
- October | 120 | 22
- November | 160 | 7
- December | 200 | 65
small In thousands
```

Growth does this because a company pays for the bigger month before the smaller one has finished paying it. The cash budget is also the place to test what would make it worse. If the stores paid 30% in the month of sale and 65% in the next, November would end with only \$1,000 before financing, and the loan would have to be \$20,000. Because the budget shows the shortfall in September, Moon Bear has time to ask its customers to pay sooner, ask its suppliers for longer terms, or arrange the loan while its bank balance still looks healthy.

---

## Budget Approaches {/* #budget-approaches */}

Organizations budget in different ways, and the exam expects you to recognize and compare them.

| Approach | Description | Advantage | Disadvantage |
|---|---|---|---|
| **Static budget** | Prepared for a single activity level | Simple to prepare | Not useful when actual volume differs from plan |
| **Flexible budget** | Restates budgeted costs for the actual activity level achieved | Allows meaningful variance analysis | Requires reliable cost behavior estimates |
| **Rolling (continuous)** | Adds a new period as each period ends | Always covers a full planning horizon | More administrative effort |
| **Zero-based** | Every expense must be justified from zero each period | Removes budgetary slack | Time-consuming |
| **Incremental** | Starts from the prior budget and adjusts | Quick and easy | Carries forward past inefficiencies |
| **Activity-based** | Budgets costs from expected activities and their cost drivers | More accurate where overhead is large | Requires detailed activity analysis |

The static and flexible budgets are the pair most often confused. A static budget stays at the volume originally planned. A flexible budget restates the budget for the volume actually achieved. Comparing actual costs with a static budget mixes the effect of volume with the effect of efficiency, which is why variance analysis uses the flexible budget.

:::tip[Exam Tip]

When a question describes a budget that "adjusts for the actual number of units produced," it is describing a **flexible budget**.

:::

<MultipleChoice id="MCQ-BAR-00190">

Cub Co.'s static budget for March, based on making 8,000 units, included these manufacturing costs:

| Cost | Static budget |
|---|---:|
| Direct materials (variable) | \$96,000 |
| Direct labor (variable) | 64,000 |
| Utilities (\$6,000 a month plus \$2 per unit) | 22,000 |
| Supervision (fixed) | 40,000 |
| Depreciation (fixed) | 30,000 |
| **Total** | **252,000** |

Cub actually made 10,000 units in March. What total manufacturing cost should Cub's flexible budget show for March?

- \$252,000
  > This is the static budget for 8,000 units. A flexible budget restates the budget for the 10,000 units actually made.
- [o] \$296,000
  > Materials and labor rise to \$120,000 and \$80,000, utilities to \$6,000 + \$20,000 = \$26,000, and supervision and depreciation stay at \$70,000.
- \$297,500
  > This treats utilities as wholly variable and raises the full \$22,000 by 25%, to \$27,500. Only the \$2 per unit part of a mixed cost changes with volume.
- \$315,000
  > This raises every cost by 25%, including the fixed supervision and depreciation. A flexible budget changes only the variable costs, and the variable part of mixed costs, with volume.

A flexible budget keeps the budgeted cost behavior and applies it to the actual volume. Variable costs per unit are \$12 for materials (\$96,000 ÷ 8,000) and \$8 for labor (\$64,000 ÷ 8,000), so 10,000 units call for \$120,000 and \$80,000. Utilities are \$6,000 + (\$2 × 10,000) = \$26,000. Supervision and depreciation stay at \$40,000 and \$30,000. The total is \$296,000, the benchmark against which March's actual costs should be judged.

```drawing
id: FIG-BAR-00678
# More units raise only the variable costs
text: Bars to compare. Static budget, 8,000 units: $176,000 (variable) and $76,000 (fixed). Flexible budget, 10,000 units: $220,000 (variable) and $76,000 (fixed). Utilities are split: $6,000 is fixed, and $2 a unit is variable.
stack max=296000 Static budget, 8,000 units
- gray 176000 $176,000 ;; Variable
- dark 76000 $76,000 ;; Fixed
stack max=296000 Flexible budget, 10,000 units
- green 220000 $220,000 ;; Variable
- dark 76000 $76,000 ;; Fixed
small Utilities are split: $6,000 is fixed, and $2 a unit is variable.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00191">

Bear Co.'s chief financial officer believes that managers have built slack into their budgets by adding a percentage to the prior year's amounts. The officer wants them to justify every expense, including long-standing ones, as if it were a new request. Which of the following budgeting approaches is the officer proposing?

- Activity-based budgeting
  > Activity-based budgeting builds costs from expected activities and their cost drivers. It improves accuracy where overhead is large, but it does not require each expense to be justified anew.
- Incremental budgeting
  > Incremental budgeting is the approach the CFO wants to replace. It starts from the prior budget and adjusts it, which carries forward past inefficiencies and slack.
- Rolling budgeting
  > A rolling budget adds a new period as each period ends, so it always covers a full planning horizon. It says nothing about how each expense is justified.
- [o] Zero-based budgeting
  > Zero-based budgeting requires every expense to be justified from zero each period, which removes budgetary slack at the cost of more time and effort.

Incremental budgeting is quick, but because it starts from last year's numbers, it carries forward whatever slack and inefficiency they contain. Zero-based budgeting starts each expense at zero and makes managers justify it, which removes the slack but takes much longer to prepare. Rolling and activity-based budgets answer other problems: keeping a full planning horizon in view, and budgeting overhead from its cost drivers.

</MultipleChoice>

---

## Forecasting Techniques {/* #forecasting-techniques */}

<Picture name="dotted-trend" />

Forecasting turns historical data into estimates of future revenue, cost, and profit. The techniques range from simple extrapolation to statistical models.

**Trend analysis** extends a historical pattern. If Bear Co.'s revenue grew 8%, 9%, and 10% over the past three years, a simple trend projection might assume 10% to 11% growth next year.

A **moving average** smooths short-term fluctuations by averaging the most recent periods. A three-period moving average forecast for period 4 is:

$$
\text{MA}_4 = \frac{\text{Period 1} + \text{Period 2} + \text{Period 3}}{3}
$$

If sales were \$100,000, \$110,000, and \$120,000, the forecast for period 4 is \$110,000. Each period counts equally, so the average lags behind a strong trend.

**Exponential smoothing** gives more weight to recent results. The smoothing constant $\alpha$, between 0 and 1, sets how quickly the forecast responds:

$$
F_{t+1} = \alpha \times A_t + (1 - \alpha) \times F_t
$$

Here $F$ is the forecast and $A$ is the actual result. With $\alpha = 0.3$, a prior forecast of \$100,000, and actual sales of \$110,000, the next forecast is 0.3 × \$110,000 + 0.7 × \$100,000 = \$103,000. An $\alpha$ closer to 1 reacts faster to recent changes.

**Regression analysis** fits a line to historical data to measure how a dependent variable (for example, total cost) moves with one or more independent variables (for example, units produced):

$$
Y = a + bX
$$

<Picture name="calculator-tape" />

$Y$ is the predicted value, $a$ is the intercept (the fixed component), $b$ is the slope (the variable rate), and $X$ is the activity level. Unlike the [high-low method](../business-analysis-historical/managerial-and-cost-accounting.md#separating-mixed-costs-the-high-low-method), regression uses every observation. Two statistics describe the fit. The **correlation coefficient** ($r$, from -1 to +1) shows the strength and direction of the relationship. The **coefficient of determination** ($R^2$, from 0 to 1) shows the share of the variation in $Y$ that $X$ explains. Regression assumes a linear relationship, so look at a scatter plot first. If the data curves, a straight line will mislead.

**Example (Panda Industries):** Panda Industries regresses monthly maintenance cost on machine hours for the past 36 months, which ranged from 3,000 to 7,000 hours. The output shows an intercept of \$12,000, a slope (the coefficient on machine hours) of \$4.50, and an $R^2$ of 0.81. The cost formula is Maintenance Cost = \$12,000 + \$4.50 × Machine Hours, so a month with 5,000 machine hours should cost about \$12,000 + \$22,500 = \$34,500. The $R^2$ of 0.81 means machine hours explain 81% of the variation in monthly maintenance cost; the other 19% comes from factors the model leaves out. The correlation coefficient is the square root, $r = 0.90$, positive because cost rises with hours. Output tables also report a t-statistic for the slope; a value above about 2 (or a p-value below 0.05) suggests the relationship is not just chance.

**One bad record (Cub Co.):** Cub Co. sells umbrellas and regresses 12 months of unit sales on the number of rainy days in each month. The output says that Cub should order 407 umbrellas for next July, when 6 days of rain are expected, and it reports an $R^2$ of only 0.04. Before trusting either number, Cub's analyst compares the file with the general ledger. The file adds up to 5,400 umbrellas and the ledger to 4,680. The difference of 720 is one month: July's sales were 190, and somebody typed 910. With July corrected, the line becomes Umbrellas = 60 + 30 × Days of Rain, $R^2$ rises to 0.90, and the forecast for July falls to 60 + 30 × 6 = 240.

```drawing
id: FIG-BAR-01499
# One mistyped month pulls the whole line
text: Two scatter plots in one. With July typed as 910 umbrellas instead of 190, the fitted line is nearly flat, and it forecasts 407 umbrellas for a month with 6 days of rain. With July corrected, the line rises by 30 umbrellas for each day of rain and forecasts 240.
slide: bar/4.3/plot
chart h=560 x=0..20 y=0..1000:200 xt="0 0 days, 5 5, 10 10 days of rain, 15 15, 20 20"
- line gray 0,355 20,527 dash=1
- line green 0,60 20,660
- dot gray 4,150
- dot gray 7,310
- dot gray 8,320
- dot gray 10,400
- dot gray 11,450
- dot gray 12,350
- dot gray 13,420
- dot gray 14,440
- dot gray 15,480
- dot gray 16,600
- dot gray 17,570
- dot gray 5,910 at=5.6,900 ;; July, mistyped: 910
- dot green 5,190 at=5.6,110 ;; July, corrected: 190
[phone]
chart h=600 x=0..20 y=0..1000:200 xt="0 0, 5 5, 10 10, 15 15, 20 20"
- line gray 0,355 20,527 dash=1
- line green 0,60 20,660
- dot gray 4,150
- dot gray 7,310
- dot gray 8,320
- dot gray 10,400
- dot gray 11,450
- dot gray 12,350
- dot gray 13,420
- dot gray 14,440
- dot gray 15,480
- dot gray 16,600
- dot gray 17,570
- dot gray 5,910 at=6.2,900 ;; July, mistyped: 910
- dot green 5,190 at=6.2,90 ;; July, corrected: 190
small Days of rain in the month
```

A regression line comes as close as it can to all of the points at once, so one point far from the rest, an **outlier**, pulls the line toward itself. The software reports no error, because it fits a line to whatever it is given. Two habits catch the problem: agree the file's total to an independent source, and look at a scatter plot before running the regression. An outlier that turns out to be a true value, such as a month with a real one-time order, is not deleted just to improve the fit. It is investigated, explained, and then kept or left out for a stated reason.

Two cautions apply to any regression forecast. A strong correlation shows that two things move together, not that one causes the other. And the formula is reliable only within the range of the data (the relevant range): Panda's model says little about a month with 12,000 machine hours. [Sensitivity, Scenarios, and Predictive Analytics](./sensitivity-scenarios-and-predictive-analytics.md#reading-regression-output) reads a full multiple regression output, with standard errors and p-values, the way an exam exhibit presents it.

<MultipleChoice id="MCQ-BAR-00192">

Kodiak Partners regressed its monthly shipping cost on the number of orders shipped, using 24 months in which orders ranged from 2,000 to 5,000 a month. The output shows an intercept of \$6,000, a coefficient of \$4.20 on orders shipped, and an $R^2$ of 0.64. Which of the following conclusions does the output support?

- [o] Orders shipped explain 64% of the variation in monthly shipping cost.
  > $R^2$ is the share of the variation in the dependent variable that the independent variable explains. The other 36% comes from factors the model leaves out.
- The correlation coefficient between orders and shipping cost is 0.64.
  > This confuses $R^2$ with the correlation coefficient. The correlation coefficient is the square root of $R^2$, here 0.80, positive because cost rises with orders.
- About 36% of monthly shipping cost is fixed and does not vary with orders.
  > This reads the unexplained 36% of the variation as the fixed share of cost. The fixed component is the \$6,000 intercept, about 29% of the predicted cost at 3,500 orders; $R^2$ says nothing about how cost splits between fixed and variable.
- A month with 9,000 orders should cost about \$43,800 to ship.
  > The arithmetic follows the formula (\$6,000 + \$4.20 × 9,000), but 9,000 orders is far outside the 2,000 to 5,000 orders in the data. The cost formula is reliable only within that range.

The cost formula is Shipping Cost = \$6,000 + \$4.20 × Orders, so a month with 4,000 orders should cost about \$6,000 + \$16,800 = \$22,800. The $R^2$ of 0.64 means orders explain 64% of the month-to-month variation in shipping cost, and the correlation coefficient is its square root, 0.80. Two cautions limit what the output supports: the formula should not be stretched beyond the 2,000 to 5,000 orders it was fitted on, and a strong fit shows that two things move together, not that one causes the other.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00193">

Kodiak Partners forecasts monthly sales with exponential smoothing, using a smoothing constant of 0.4. Its forecast for March was \$250,000, and actual sales for March were \$280,000. Actual sales were \$240,000 in January and \$260,000 in February. What is Kodiak's sales forecast for April?

- \$260,000
  > This is a three-month moving average of January through March sales. Exponential smoothing combines the latest actual result with the latest forecast.
- [o] \$262,000
  > The forecast is 0.4 × \$280,000 + 0.6 × \$250,000 = \$112,000 + \$150,000 = \$262,000.
- \$268,000
  > This reverses the weights, applying 0.6 to the actual result and 0.4 to the forecast. The smoothing constant, 0.4, is the weight on the most recent actual result.
- \$280,000
  > This uses March's actual sales as the forecast, which is exponential smoothing with a constant of 1. With a constant of 0.4, only 40% of the latest result enters the forecast.

The next forecast is $\alpha$ times the latest actual plus $(1 - \alpha)$ times the latest forecast: 0.4 × \$280,000 + 0.6 × \$250,000 = \$262,000. Put another way, the forecast moves 40% of the way from the \$250,000 forecast toward the \$280,000 actual: \$250,000 + 0.4 × \$30,000. January and February sales are not needed, because the March forecast already reflects them. A constant closer to 1 would react faster to the jump in March.

```drawing
id: FIG-BAR-00681
# The forecast moves 40% of the way to the actual
text: A timeline. $250,000: March's forecast. $262,000: April's forecast. $280,000: March's actual sales. A period: 40%. A period: 60%.
timeline 250..280 pad=40
- 250 w=360 $250,000 ;; March's forecast
- 262 ^ w=360 __$262,000__ ;; April's forecast
- 280 w=360 $280,000 ;; March's actual sales
- span green 250..262 40%
- span gray 262..280 60%
```

</MultipleChoice>

### Seasonal Indexes {/* #seasonal-indexes */}

<Picture name="winter-and-summer-sales" />

Many businesses sell more in some months or quarters than in others: a jacket maker in winter, a garden center in spring. A trend line or a moving average forecasts the level of sales, but it says nothing about how the year's sales will fall across the seasons. A **seasonal index** does. It compares each period with an average period: an index of 1.20 means the quarter typically runs 20% above an average quarter, and 0.80 means 20% below. The four quarterly indexes average 1.00, so they add up to 4.00.

The index works in two directions. To **seasonalize** an annual forecast, divide it by the number of periods and multiply by the period's index. To **deseasonalize** actual results, divide them by the index. Deseasonalized figures strip out the normal seasonal swing, so they show whether the business is really growing or shrinking from one quarter to the next.

**Example (Polar Inc.):** Polar Inc. forecasts Year 2 sales of \$8,000,000, an average of \$2,000,000 a quarter. Its seasonal indexes are 1.30 for the first quarter, 0.70 for the second, 0.60 for the third, and 1.40 for the fourth. The fourth-quarter forecast is \$2,000,000 × 1.40 = \$2,800,000. If first-quarter sales come in at \$2,470,000, well above the average quarter, deseasonalized sales are \$2,470,000 ÷ 1.30 = \$1,900,000, an annual rate of \$7,600,000. Sales are running 5% behind the forecast even though the quarter looks strong.

```drawing
id: FIG-BAR-00044
# Above the average quarter, yet behind the forecast
text: Polar Inc.'s first quarter. An average quarter is $2,000,000. The first quarter's index of 1.30 makes its forecast $2,600,000. Actual sales were $2,470,000, which is 5% behind.
columns h=400 $
- gray An average // quarter | 2000000
- gray First-quarter // forecast | 2600000
- green First-quarter // sales | 2470000
```

<MultipleChoice id="MCQ-BAR-00194">

Bear Co.'s sales were \$4,000,000 in Year 1, and its trend analysis supports growth of 20% in Year 2. Bear's sales are seasonal, with these quarterly indexes:

| Quarter | Seasonal index |
|---|---:|
| First | 0.75 |
| Second | 0.85 |
| Third | 1.25 |
| Fourth | 1.15 |

What amount should Bear forecast for sales in the third quarter of Year 2?

- \$960,000
  > This divides the average quarter by the index, which deseasonalizes. To forecast a season's sales, multiply the average quarter by the index.
- \$1,200,000
  > This is the average quarter, \$4,800,000 ÷ 4, with no seasonal adjustment. The third quarter typically runs 25% above an average quarter.
- \$1,250,000
  > This applies the index to Year 1's average quarter of \$1,000,000. The forecast starts from Year 2's projected sales, which include the 20% growth.
- [o] \$1,500,000
  > Year 2 sales are \$4,000,000 × 1.20 = \$4,800,000, an average of \$1,200,000 a quarter, and \$1,200,000 × 1.25 = \$1,500,000.

Start with the annual forecast: \$4,000,000 × 1.20 = \$4,800,000. An average quarter is \$4,800,000 ÷ 4 = \$1,200,000. The third-quarter index of 1.25 means that quarter typically runs 25% above average, so the forecast is \$1,200,000 × 1.25 = \$1,500,000. The four quarters' forecasts (\$900,000, \$1,020,000, \$1,500,000, and \$1,380,000) add back to \$4,800,000 because the indexes sum to 4.00.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00195">

Kodiak Partners budgeted annual sales of \$7,000,000 for Year 2. Its seasonal index for the fourth quarter is 1.25, and its actual fourth-quarter sales were \$2,000,000. After removing the seasonal effect, at what annual rate were Kodiak's sales running in the fourth quarter?

- \$1,600,000
  > This is the deseasonalized sales for the quarter, \$2,000,000 ÷ 1.25. An annual rate is four times the deseasonalized quarter.
- [o] \$6,400,000
  > Deseasonalized fourth-quarter sales are \$2,000,000 ÷ 1.25 = \$1,600,000, which is \$6,400,000 a year.
- \$8,000,000
  > This annualizes the actual quarter without removing the seasonal effect. The fourth quarter normally runs 25% above average, so four times its sales overstates the annual rate.
- \$10,000,000
  > This multiplies by the index instead of dividing. Multiplying adds a seasonal effect; dividing removes it.

To deseasonalize, divide actual results by the seasonal index: \$2,000,000 ÷ 1.25 = \$1,600,000, the sales of an average quarter at the current pace. Four such quarters make \$6,400,000 a year, about 8.6% below the \$7,000,000 budget. The fourth quarter's \$2,000,000 looks strong only because it is normally Kodiak's busiest quarter.

```drawing
id: FIG-BAR-00683
# A busy quarter makes the year look better than it is
text: Columns. Budget: $7,000,000. Four times the quarter: $8,000,000. With the season taken out: $6,400,000.
columns h=380 $
- gray Budget | 7000000
- gray Four times // the quarter | 8000000
- green With the season // taken out | 6400000
```

</MultipleChoice>

### Learning Curves {/* #learning-curves */}

<Picture name="learning-to-build" />

When workers start a new product or process, each unit takes less time than the one before, as they learn the work and the process is refined. Budgeting labor at the time the first units took would overstate cost. A **learning curve** models the improvement. Under the **cumulative average-time model**, the version exam questions usually describe, each time cumulative output doubles, the average time per unit for all units made so far falls to a fixed percentage of the previous average. That percentage is the learning rate: on an 80% curve, the average falls by 20% with each doubling.

The learning effect applies to costs driven by labor time, such as direct labor and overhead applied on labor hours. It does not apply to direct materials, which each unit uses in the same quantity however skilled the workers become.

**Example (Cub Co.):** Cub Co.'s first batch of a new product takes 1,000 labor hours, and Cub expects an 80% learning curve.

| Cumulative batches | Average hours per batch | Total hours |
|---:|---:|---:|
| 1 | 1,000 | 1,000 |
| 2 | 800 | 1,600 |
| 4 | 640 | 2,560 |
| 8 | 512 | 4,096 |

The table gives cumulative totals, so the hours for any added batches are a difference. After 2 batches, the next 2 take 2,560 - 1,600 = 960 hours, not 2 × 640 = 1,280. At \$40 an hour, the labor budget for those 2 batches is \$38,400.

```drawing
id: FIG-BAR-00045
# Each doubling cuts the average by 20%
text: Cub Co.'s learning curve. The average time for a batch is 1,000 hours for the first batch, 800 hours once there are 2, 640 once there are 4, and 512 once there are 8.
chart h=500 x=1..8 y=0..1200:400 xt="1 1 batch, 2 2, 4 4, 8 8 batches"
- line green 1,1000 1.25,930.6 1.5,877.6 2,800 2.5,744.5 3,702.1 4,640 5,595.6 6,561.7 7,534.5 8,512
- dot green 1,1000 at=1.2,1000 ;; 1,000 hours
- dot green 2,800 at=2.15,840 ;; 800
- dot green 4,640 at=4,710 ;; 640
- dot green 8,512 at=7.6,590 ;; 512
[phone]
chart h=560 x=1..8 y=0..1200:400 xt="1 1, 2 2, 4 4, 8 8 batches"
- line green 1,1000 1.25,930.6 1.5,877.6 2,800 2.5,744.5 3,702.1 4,640 5,595.6 6,561.7 7,534.5 8,512
- dot green 1,1000 at=1.5,1000 ;; 1,000 hours
- dot green 2,800 at=2.3,850 ;; 800
- dot green 4,640 at=4,720 ;; 640
- dot green 8,512 at=7.1,600 ;; 512
```

<MultipleChoice id="MCQ-BAR-00196">

Panda Industries has made 2 batches of a new pump, and the first batch took 500 direct labor hours. Panda's production follows an 80% learning curve under the cumulative average-time model. A customer orders 2 more batches. Direct labor costs \$30 an hour, and direct materials cost \$6,000 a batch. What amount should Panda budget for direct labor on the 2 new batches?

- [o] \$14,400
  > Total hours for 4 batches are 4 × 320 = 1,280, and the first 2 batches took 2 × 400 = 800, so the new batches need 480 hours at \$30.
- \$19,200
  > This applies the 4-batch average of 320 hours to the 2 new batches only. That average includes the slower first 2 batches; the new batches' hours are the increase in the cumulative total.
- \$30,000
  > This budgets each new batch at the 500 hours the first batch took, ignoring the learning effect.
- \$38,400
  > This is the labor for all 4 batches, 1,280 hours at \$30. The first 2 batches are already made, so only the added 480 hours are budgeted.

Under the cumulative average-time model, the average time per batch falls to 80% of its previous level each time cumulative output doubles: 500 hours for 1 batch, 400 for 2 (800 in total), and 320 for 4 (1,280 in total). The 2 new batches take 1,280 - 800 = 480 hours, which cost 480 × \$30 = \$14,400. Materials cost \$6,000 a batch whatever the learning rate, so they belong in the materials budget and are not affected by the curve.

```drawing
id: FIG-BAR-00684
# Two more batches take less time than the first one did
text: A bar. 1,280 hours for 4 batches, an average of 320: 500 (batch 1), 300 (batch 2) and 480 (batches 3 and 4). At $30 an hour, the 480 hours cost $14,400.
stack max=1280 1,280 hours for 4 batches, an average of 320
- gray 500 500 ;; Batch 1
- dark 300 300 ;; Batch 2
- green 480 480 ;; Batches 3 and 4
small At $30 an hour, the 480 hours cost $14,400.
```

</MultipleChoice>

---

## Projection Techniques: Pro Forma Financial Statements {/* #projection-techniques-pro-forma-financial-statements */}

<Picture name="model-tower" />

Pro forma statements show what the financial statements will look like if a given set of assumptions holds. A typical build follows four steps:

1. **Start with the sales forecast.** Apply a supportable growth rate to historical revenue.
2. **Model cost behavior.** Use fixed and variable cost relationships to project COGS and operating expenses.
3. **Project the balance sheet.** Estimate receivables, inventory, payables, and capital spending using turnover ratios or percentage-of-sales relationships.
4. **Derive the cash flows.** Build operating, investing, and financing cash flows from the projected income statement and the changes in the projected balance sheet.

Every assumption should be traceable to historical data, a contract, or a documented management decision. "Revenue will double" with no support is not a budget assumption.

Step 3 is often done with the **percentage-of-sales method**. Balance sheet items that rise with sales are projected at their historical percentage of sales: receivables and inventory, fixed assets if the company is already at full capacity, and the accounts payable and accrued liabilities that grow on their own as activity rises (often called spontaneous liabilities). Retained earnings grow by projected net income less dividends. Notes payable, bonds, and stock stay where they are unless the plan changes them. Whatever growth in assets these sources do not cover is the **external financing needed**:

$$
\text{External Financing Needed} = \text{Increase in Assets} - \text{Increase in Spontaneous Liabilities} - \text{Addition to Retained Earnings}
$$

**Example (Bear Co.):** Bear Co. had sales of \$4,000,000 this year and projects \$5,000,000 next year. It is at full capacity, its assets have run at 60% of sales, and its accounts payable and accruals at 15%. It expects a 5% net profit margin and pays out 40% of net income as dividends. Assets must grow by 60% × \$1,000,000 = \$600,000. Payables and accruals supply 15% × \$1,000,000 = \$150,000, and retained earnings supply \$5,000,000 × 5% × 60% = \$150,000. Bear Co. must raise the remaining \$300,000 by borrowing or issuing stock, and the projected balance sheet and cash flows should show which. A company with spare capacity does not need to grow its fixed assets, so its financing need is smaller.

```drawing
id: FIG-BAR-00046
# Half of Bear's growth pays for itself
text: How Bear Co. pays for $600,000 of new assets. Payables and accruals grow by $150,000, retained earnings grow by $150,000, and the last $300,000 has to be borrowed or raised from stockholders.
stack max=600000 New assets: $600,000
- gray 150000 $150,000 ;; Payables and accruals
- dark 150000 $150,000 ;; Retained earnings
- green 300000 $300,000 ;; To borrow or raise
```

<MultipleChoice id="MCQ-BAR-00197">

Polar Inc. projects Year 2 sales 20% higher than Year 1 sales of \$5,000,000. Current assets run at 30% of sales, and accounts payable and accrued liabilities at 10%. Fixed assets of \$2,000,000 have enough spare capacity for the higher sales. Polar expects a net profit margin of 4% and pays out 40% of net income as dividends. Using the percentage-of-sales method, what external financing will Polar need for Year 2?

- [o] \$56,000
  > Current assets grow by 30% × \$1,000,000 = \$300,000. Payables and accruals supply \$100,000, and retained earnings supply \$6,000,000 × 4% × 60% = \$144,000.
- \$80,000
  > This bases the addition to retained earnings on Year 1 sales (\$5,000,000 × 4% × 60% = \$120,000). The earnings retained in Year 2 come from Year 2's projected sales.
- \$156,000
  > This leaves out the \$100,000 increase in payables and accruals. Those liabilities grow with sales and finance part of the new current assets.
- \$456,000
  > This also grows fixed assets in proportion to sales (40% × \$1,000,000 = \$400,000). With spare capacity, Polar can support the higher sales with the fixed assets it already has.

Sales rise by \$1,000,000, to \$6,000,000. Only the assets that must grow with sales count, here current assets, which rise by \$300,000. Spontaneous liabilities supply \$100,000, and retained earnings supply \$144,000 (net income of \$240,000 less dividends of \$96,000). External financing needed is \$300,000 - \$100,000 - \$144,000 = \$56,000. Had the plant been at full capacity, fixed assets would also have had to grow, and the need would have been \$456,000.

```drawing
id: FIG-BAR-00685
# Spare capacity keeps the outside money small
text: Bars to compare. As planned: $300,000 of new current assets: $244,000 (payables and earnings) and $56,000 (external). With a full plant: $400,000 of fixed assets too: $244,000 (payables and earnings) and $456,000 (external).
stack max=700000 As planned: $300,000 of new current assets
- gray 244000 $244,000 ;; Payables and earnings
- green 56000 $56,000 ;; External
stack max=700000 With a full plant: $400,000 of fixed assets too
- gray 244000 $244,000 ;; Payables and earnings
- dark 456000 $456,000 ;; External
```

</MultipleChoice>

### Projecting Working Capital with Turnover Ratios {/* #projecting-working-capital-with-turnover-ratios */}

<Picture name="working-capital-pipes" />

The percentage-of-sales method treats every balance as a fixed share of sales. Turnover ratios are a more precise way to project the working capital accounts, because they tie each balance to the flow that actually drives it. A projected balance is the year's flow divided by the turnover, or the flow per day times the number of days the balance represents:

| Account | Driven by | Projected balance |
|---|---|---|
| Accounts receivable | Credit sales | Credit sales ÷ receivables turnover, or days sales outstanding × credit sales per day |
| Inventory | Cost of goods sold | COGS ÷ inventory turnover, or days in inventory × COGS per day |
| Accounts payable | Purchases | Purchases ÷ payables turnover, or days payable outstanding × purchases per day |

The point that catches candidates is the driver for inventory. Inventory is carried at cost, so it is projected from cost of goods sold, not from sales.

**Example (Bear Co.):** Bear Co. projects sales of \$7,300,000 next year, all on credit, and a gross margin of 40%, so cost of goods sold is \$4,380,000. It expects to collect in 30 days and to turn its inventory 6 times a year. Using a 365-day year, projected receivables are \$7,300,000 ÷ 365 × 30 = \$600,000, and projected inventory is \$4,380,000 ÷ 6 = \$730,000. If collections slowed to 45 days, receivables would rise to \$900,000, and the extra \$300,000 would have to be financed. That is why these assumptions feed directly into the external financing needed.

<MultipleChoice id="MCQ-BAR-00198">

Kodiak Partners projects Year 2 sales of \$5,475,000, all on credit, and a gross margin of 40%. It expects its days sales outstanding to be 40 days and plans to turn its inventory 5 times a year. Using a 365-day year, what amount should Kodiak project for inventory at December 31, Year 2?

- \$438,000
  > This uses the 40% gross margin as if it were the cost of goods sold percentage. Cost of goods sold is 60% of sales, \$3,285,000.
- \$600,000
  > This is projected accounts receivable, 40 days of sales at \$15,000 a day. Inventory is projected from cost of goods sold and the inventory turnover.
- [o] \$657,000
  > Cost of goods sold is \$5,475,000 × 60% = \$3,285,000, and \$3,285,000 ÷ 5 = \$657,000.
- \$1,095,000
  > This divides sales by the inventory turnover. Inventory is carried at cost, so its turnover is measured against cost of goods sold, not sales.

Inventory is driven by cost of goods sold. With a 40% gross margin, cost of goods sold is 60% of sales: \$5,475,000 × 60% = \$3,285,000. A turnover of 5 means the year's cost of goods sold is five times the inventory balance, so projected inventory is \$3,285,000 ÷ 5 = \$657,000, or 73 days of cost of goods sold at \$9,000 a day. The 40-day collection period is used to project receivables instead: \$5,475,000 ÷ 365 × 40 = \$600,000.

```drawing
id: FIG-BAR-00686
# Five turns a year: inventory is a fifth of the cost
text: Bars to compare. Sales: $5,475,000: $3,285,000 (cost of goods sold, 60%) and $2,190,000 (gross margin). The cost of goods sold, in five turns: $657,000 (inventory), Turn 2, Turn 3, Turn 4 and Turn 5.
stack max=5475000 Sales: $5,475,000
- gray 3285000 $3,285,000 ;; Cost of goods sold, 60%
- (hatch) 2190000 $2,190,000 ;; Gross margin
stack max=5475000 The cost of goods sold, in five turns
- green 657000 $657,000 ;; Inventory
- gray 657000 Turn 2
- gray 657000 Turn 3
- gray 657000 Turn 4
- gray 657000 Turn 5
```

</MultipleChoice>

### From the Projection to a Financing Decision {/* #from-the-projection-to-a-financing-decision */}

A full set of pro forma statements shows more than the amount of external financing needed. It shows which assumptions create the need, whether the cash flows agree with the balance sheet, and what each way of filling the gap would do to the company's ratios.

Sun Bear Gardens had sales of \$2,000,000 in Year 1 and plans to grow 25%, to \$2,500,000. All of its costs, with interest and tax, run at 94% of sales, and it pays 40% of net income as dividends. It is at full capacity, so every asset grows with sales.

```statement
Sun Bear Gardens
Pro Forma Balance Sheets
December 31, Year 1 and Year 2

| Year 1 | Year 2
Cash | $200,000 | $250,000
Accounts receivable | 200,000 | 250,000
Inventory | 400,000 | 500,000
Greenhouses, net | 800,000 | 1,000,000
---
Total assets | $1,600,000 | $2,000,000
===

Accounts payable | $400,000 | $500,000
Bank loan | 500,000 | 500,000
Common stock | 300,000 | 300,000
Retained earnings | 400,000 | 490,000
External financing needed | - | 210,000
---
Total liabilities and equity | $1,600,000 | $2,000,000
===
```

The formula gives the same \$210,000, and it uses two different sales figures. Assets (80% of sales) and payables (20%) are applied to the **increase** in sales, \$500,000, for \$400,000 and \$100,000. The addition to retained earnings comes from **all** of next year's sales, \$2,500,000 × 6% × 60% = \$90,000, because the whole year's profit is new money.

**What moves the number.** Paying no dividend would keep another \$60,000 and cut the need to \$150,000. Growing only 10% would cut it to \$160,000 - \$40,000 - (\$2,200,000 × 6% × 60%) = \$40,800. Capacity matters most. If the greenhouses were only 80% full, Sun Bear could reach sales of \$2,000,000 ÷ 80% = \$2,500,000 before building another, and it would need only \$10,000. In the other direction, if receivables turned 8 times a year instead of 10, they would be \$312,500, and the need would rise by \$62,500.

```drawing
id: FIG-BAR-01500
# Spare capacity matters most
text: Sun Bear Gardens' external financing needed under four plans. The plan as it is needs $210,000. With no dividend, it needs $150,000. With growth of 10% in place of 25%, it needs $40,800. With room in its greenhouses, it needs only $10,000.
slide: bar/4.4/move
columns h=360 $
- gray The plan | 210000
- gray No dividend | 150000
- gray 10% growth | 40800
- green Room to // spare | 10000
```

**Do the statements agree?** The projected cash flows are net income of \$150,000, less \$150,000 for more receivables and inventory, plus \$100,000 of payables, less \$200,000 for greenhouses (net of depreciation), less \$60,000 of dividends, plus the \$210,000 of new money. That is an increase of \$50,000, which matches the change in cash on the balance sheet. When the two do not match, an assumption was used in one statement and not in another.

**Debt or stock?** Suppose the bank's loan agreement limits total liabilities to 1.50 times equity. In Year 1, the ratio is \$900,000 ÷ \$700,000 = 1.29. If Sun Bear borrows the whole \$210,000, it becomes \$1,210,000 ÷ \$790,000 = 1.53, and the loan that completes the plan breaks the covenant. Borrowing \$200,000 and issuing \$10,000 of stock gives \$1,200,000 ÷ \$800,000 = 1.50, exactly at the limit, with no room for a bad quarter. Equity from the start or a smaller dividend would leave some.

---

## Planning Techniques {/* #planning-techniques */}

<Picture name="plan-stress-test" />

Once a base plan exists, management tests it before committing to it. Cost-benefit analysis asks whether a proposal is worth what it costs, breakeven analysis asks how far sales can fall before the plan loses money, sensitivity and what-if analysis ask which assumptions matter and what happens when several change together, and predictive analytics uses statistical models to forecast the inputs and flag risks. [Planning Techniques](./planning-techniques.md) and [Sensitivity, Scenarios, and Predictive Analytics](./sensitivity-scenarios-and-predictive-analytics.md) prepare and interpret each of them, running one decision at Bear Co. through them all.

---

## Analyzing Forecasts and Projections {/* #analyzing-forecasts-and-projections */}

A finished forecast still has to pass a reasonableness test. Two tools help.

First, compute the same ratios used in historical analysis (current ratio, gross margin, ROA, ROE, debt-to-equity) on the **projected** statements. Compare them with the entity's historical ratios (is the trend consistent?), with industry benchmarks (is the projection competitive or out of line?), and with debt covenant thresholds (will the entity stay in compliance?).

Second, compare the projection with outside economic and industry indices:

| Index or Benchmark | Question It Answers |
|---|---|
| **GDP growth rate** | Is the projected revenue growth reasonable given expected economic conditions? |
| **Consumer Price Index (CPI)** | Are projected cost increases consistent with expected inflation? |
| **Industry revenue growth** | Is the company projected to gain or lose market share? |
| **Prime rate or SOFR** | Are projected interest costs consistent with expected borrowing rates? |

A projection that departs sharply from the indices needs an explanation. If Kodiak Partners projects 15% revenue growth while its industry is growing 4%, the analyst should look for a supportable reason, such as a new product launch or an acquisition, or revise the assumption downward. A strong historical correlation between a company's sales and an index (for example, housing starts for a building supplier) can also be used to test, or even build, the revenue forecast.

<MultipleChoice id="MCQ-BAR-00199">

Kodiak Partners projects 12% revenue growth for Year 2: 3% from price increases and 9% from selling more units. Economists expect 3% inflation and 2% real GDP growth, and industry revenue, in dollars, is forecast to grow 4%. Kodiak plans no new products, locations, or acquisitions. Which of the following conclusions about the projection is best supported?

- The projection is reasonable because it exceeds expected inflation.
  > Beating inflation says nothing about whether the volume growth is achievable. Revenue growth three times the industry's needs a reason.
- The price assumption is too high because it exceeds GDP growth.
  > Price increases are tested against inflation, not against GDP growth, which measures the real growth of the economy. A 3% price increase matches the 3% expected inflation.
- The projection is too low because industry growth plus inflation is 7%.
  > Industry revenue growth in dollars already includes price increases, so adding inflation counts them twice. Kodiak's 12% is well above the industry's 4%, not below it.
- [o] The volume assumption implies market share gains that need support.
  > The industry's revenue is expected to grow only 4% in dollars, so selling 9% more units means taking share from competitors. With no new products, locations, or acquisitions, that needs a supportable reason.

Test each part of the projection against the index that answers its question. The 3% price assumption matches expected inflation of 3%, so it is reasonable. The 9% volume assumption is the problem: an industry growing 4% in dollars, with prices rising about 3%, is selling only about 1% more units, so Kodiak would have to win a large share of its competitors' customers. Without a new product, location, or acquisition to explain that, the analyst should ask for support or revise the volume assumption downward.

```drawing
id: FIG-BAR-00687
# The price part fits, and the volume part does not
text: Bars to compare. Kodiak's projected growth: 12%: 3% (prices) and 9% (more units). The industry's: 4%: 3% (prices) and About 1% (more units).
stack max=12 Kodiak's projected growth: 12%
- gray 3 3% ;; Prices
- green 9 9% ;; __More units__
stack max=12 The industry's: 4%
- gray 3 3% ;; Prices
- green 1 About 1% ;; More units
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00200">

Polar Inc.'s pro forma balance sheet shows current assets of \$1,200,000, total assets of \$4,800,000, current liabilities of \$600,000, and total liabilities of \$2,700,000. Its loan agreement requires a current ratio of at least 1.5 and a debt-to-equity ratio of no more than 1.2. What is the projected debt-to-equity ratio, and does it comply with the covenant, respectively?

- 0.56; complies
  > This divides total liabilities by total assets (\$2,700,000 ÷ \$4,800,000), which is the debt ratio. Debt-to-equity divides by equity, total assets less total liabilities.
- 0.78; complies
  > This inverts the ratio, dividing equity of \$2,100,000 by liabilities of \$2,700,000. Debt-to-equity puts the debt on top.
- [o] 1.29; breaches
  > Equity is \$4,800,000 - \$2,700,000 = \$2,100,000, and \$2,700,000 ÷ \$2,100,000 = 1.29, above the 1.2 maximum.
- 2.29; breaches
  > This divides total assets by equity, which is the equity multiplier. Debt-to-equity puts total liabilities, not total assets, on top.

Projected equity is \$4,800,000 - \$2,700,000 = \$2,100,000, so the projected debt-to-equity ratio is \$2,700,000 ÷ \$2,100,000 = 1.29, above the covenant's 1.2 limit. The current ratio, \$1,200,000 ÷ \$600,000 = 2.0, meets its 1.5 minimum, so the debt covenant is the problem. The analyst should flag it before the plan is adopted: Polar would need to change how the plan is financed, for example with more equity and less borrowing, or reach an agreement with its lender.

```drawing
id: FIG-BAR-00688
# Polar owes $180,000 more than its equity allows
text: Bars to compare. The most it may owe: 1.2 times equity of $2,100,000: $2,520,000. Projected liabilities: 1.29 times equity: $2,520,000 and $180,000 (over).
stack max=2700000 The most it may owe: 1.2 times equity of $2,100,000
- gray 2520000 $2,520,000
stack max=2700000 Projected liabilities: 1.29 times equity
- gray 2520000 $2,520,000
- green 180000 $180,000 ;; Over
```

</MultipleChoice>

### Measuring Forecast Accuracy {/* #measuring-forecast-accuracy */}

<Picture name="notes-check" />

The tests above judge a forecast before the period begins. Once actual results arrive, the analyst can also measure how good past forecasts have been, which shows whether the method deserves trust and whether it needs fixing. The **forecast error** for a period is actual minus forecast. Simply averaging the errors does not measure accuracy, because misses above and below cancel out. Two measures do different jobs.

**Mean absolute deviation (MAD)** averages the errors without their signs. It measures accuracy: the typical size of a miss, in dollars or units. When two methods are compared over the same periods, the one with the lower MAD has been more accurate. (The mean absolute percentage error, or MAPE, does the same with each miss stated as a percentage of the actual result.)

**Bias** is the average of the errors with their signs. A forecast whose errors average close to zero is unbiased. One whose errors lean consistently one way is biased, which points to a systematic problem, such as sales managers who build optimism into every forecast. A biased forecast can have a small MAD and still need correcting.

**Example (Kodiak Partners):** Kodiak Partners forecast monthly sales of \$100,000, \$120,000, and \$110,000 for January through March, and actual sales were \$92,000, \$126,000, and \$100,000. The errors are -\$8,000, +\$6,000, and -\$10,000. MAD is (\$8,000 + \$6,000 + \$10,000) ÷ 3 = \$8,000, and the average error is -\$12,000 ÷ 3 = -\$4,000: on average, the forecasts ran \$4,000 too high. As percentages of actual sales, the misses are 8.7%, 4.8%, and 10.0%, so MAPE is 7.8%.

A percentage is the fair way to compare forecasts of different sizes. A shop that misses by 100 coolers when it sells 2,000 is off by 5%. If it also misses by 10 tents when it sells 50, it is off by 20%, and the tent forecast is the one to fix, although its miss in units is the smaller one.

<MultipleChoice id="MCQ-BAR-00201">

Panda Industries' quarterly sales forecasts and actual sales for Year 2 were:

| Quarter | Forecast | Actual |
|---|---:|---:|
| First | \$520,000 | \$500,000 |
| Second | 560,000 | 530,000 |
| Third | 540,000 | 550,000 |
| Fourth | 590,000 | 570,000 |

What were the mean absolute deviation of Panda's forecasts and the direction of their bias, respectively?

- \$15,000; too high
  > This averages the errors with their signs, which measures bias, not accuracy. The \$10,000 underforecast in the third quarter offsets part of the other misses, so the result understates the typical miss.
- [o] \$20,000; too high
  > The misses are \$20,000, \$30,000, \$10,000, and \$20,000, which average \$20,000, and three of the four forecasts exceeded actual sales.
- \$20,000; too low
  > The size is right, but the direction is reversed. Actual sales fell short of the forecast in three quarters, so the errors (actual minus forecast) are mostly negative and the forecasts ran too high.
- \$80,000; too high
  > This is the total of the absolute errors for the four quarters. The mean absolute deviation divides that total by the number of periods.

The errors, actual minus forecast, are -\$20,000, -\$30,000, +\$10,000, and -\$20,000. Without their signs they total \$80,000, so MAD is \$80,000 ÷ 4 = \$20,000. With their signs they total -\$60,000, an average of -\$15,000: the forecasts exceeded actual sales by \$15,000 a quarter on average. Panda's forecasts are biased upward, and the analyst should look for the optimistic assumption behind them.

</MultipleChoice>

---

## Common Pitfalls {/* #common-pitfalls */}

:::caution[Common Pitfalls]

- **Using a static budget to evaluate performance.** It mixes volume effects with efficiency effects. Use a flexible budget.
- **Ignoring the collection lag.** Sales recognized in one month may be collected over the next one or two months, and uncollectible amounts are never collected.
- **Including noncash items.** Depreciation is an expense but not a cash payment. Leave it out of cash disbursements.
- **Accepting unsupported assumptions.** Every growth rate and cost estimate should trace to evidence.

:::

---

## Summary {/* #summary */}

| Topic | Key rule or formula | What the exam tests |
|---|---|---|
| **Data preparation** | Clean, normalize, and check completeness (reconciling extracts to ledger control totals) before modeling | Spotting bad inputs, outliers, and stale assumptions before trusting a budget |
| **Master budget sequence** | Sales budget first, then production (Units to produce = Sales + Ending FG - Beginning FG), direct materials, direct labor, overhead, operating expenses, and the cash budget | Working backward from unit sales to purchases and finding the month that needs short-term borrowing |
| **Budget approaches** | Static (one volume), flexible (adjusted to actual volume), rolling (continuous horizon), zero-based (justify from zero) | Choosing the right budget type and separating volume variances from spending variances |
| **Forecasting and accuracy** | Moving averages, exponential smoothing, regression ($y = a + bx$); measure error with MAD, MSE, and MAPE | Picking the forecasting method, computing forecast error, and spotting extrapolation outside the relevant range |
| **Pro forma statements and EFN** | Project spontaneous assets/liabilities with sales (or turnover ratios), retain earnings after dividends, and plug the gap with external financing needed | Computing external financing needed (EFN) and checking balance sheet consistency |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00202">

Bear Co.'s analyst is gathering data for the Year 2 sales budget. Which of the following sources is unstructured data that must be transformed before it can be used in a budget model?

- General ledger balances exported from the accounting system
  > The general ledger stores data in defined fields (account, period, amount), so it is structured data, ready to analyze once it is cleaned and validated.
- Monthly unit sales by product from the sales database
  > A sales database organizes data in tables with defined fields, which makes it structured data.
- Purchase order lines from the ERP system's order table
  > An ERP table holds records in fixed fields such as item, quantity, and date, so it is structured data.
- [o] Customer emails describing planned changes in orders
  > Emails are free text with no fixed fields. Before the information can feed a sales forecast, it has to be read, coded, and organized into a consistent format.

Structured data sits in defined fields and tables: general ledger balances, ERP tables, and sales databases. Unstructured data, such as emails, contracts, and customer feedback, has no fixed format. It can hold valuable planning information, here customers' expected order volumes, but it must be collected, cleaned, and structured into an analyzable form before a budget model can use it.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00203">

Polar Inc. budgets sales of 8,000 units in April and 10,000 units in May, at \$40 a unit. Its policy is to end each month with finished goods inventory equal to 25% of the next month's budgeted sales, and its inventory at March 31 met the policy. How many units should Polar budget to produce in April?

- 7,500
  > This reverses the inventory adjustment, subtracting the desired ending inventory and adding the beginning inventory.
- 8,000
  > This budgets production equal to April sales, leaving out the 500-unit increase in inventory that the policy calls for.
- [o] 8,500
  > Production is 8,000 + 2,500 - 2,000 = 8,500 units: April sales plus 25% of May sales, less the 25% of April sales already on hand.
- 10,500
  > This adds the desired ending inventory of 2,500 units but does not subtract the 2,000 units on hand at the start of April.

The policy sets both inventory levels. Ending inventory for April is 25% of May's sales, 2,500 units. Beginning inventory is March's ending inventory, which under the same policy was 25% of April's sales, 2,000 units. Required production is 8,000 + 2,500 - 2,000 = 8,500 units. The \$40 price belongs in the sales budget, not the production budget.

```drawing
id: FIG-BAR-00690
# Each month-end stock is 25% of the month ahead
text: A timeline. March 31: 2,000 units: 25% of April's 8,000. April 30: 2,500 units: 25% of May's 10,000. A period: Sell 8,000 and add 500: make 8,500.
timeline 0..30
- 0 w=440 March 31: 2,000 units ;; 25% of April's 8,000
- 30 w=440 April 30: 2,500 units ;; 25% of May's 10,000
- span green 0..30 Sell 8,000 and add 500: make 8,500
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00204">

Panda Industries budgets sales of \$300,000 for July, \$350,000 for August, and \$400,000 for September. It collects 70% in the month of sale and 28% in the following month; the other 2% is never collected. Each month it buys and pays for merchandise equal to 60% of the next month's sales. Monthly operating expenses are \$70,000, including \$10,000 of depreciation. If cash is \$40,000 on August 1, what ending cash balance should Panda budget for August?

- \$59,000
  > This deducts the full \$70,000 of operating expenses. Depreciation is an expense but not a cash payment, so only \$60,000 leaves the bank.
- [o] \$69,000
  > Collections are \$245,000 + \$84,000 = \$329,000, and payments are \$240,000 for merchandise and \$60,000 of cash expenses: \$40,000 + \$329,000 - \$300,000.
- \$75,000
  > This collects 30% of July's sales in August, including the 2% that is never collected. Uncollectible sales never appear as receipts.
- \$99,000
  > This bases August's purchases on August's sales, \$210,000. Panda buys in August for September's sales, 60% × \$400,000 = \$240,000.

August collections are 70% of August sales (\$245,000) plus 28% of July sales (\$84,000), or \$329,000. August purchases are 60% of September's sales, \$240,000, paid in August. Cash operating expenses are \$70,000 less \$10,000 of depreciation, or \$60,000. Ending cash is \$40,000 + \$329,000 - \$240,000 - \$60,000 = \$69,000.

```drawing
id: FIG-BAR-00691
# August's cash, from the first of the month to the last
text: A running total: August 1, $40,000; August's sales, plus $245,000; July's sales, plus $84,000; goods for September, minus $240,000; expenses paid, minus $60,000; August 31, $69,000.
bridge h=360 $
- (start) August 1 | 40000
- August's // sales | +245000
- July's // sales | +84000
- Goods for // September | -240000
- Expenses // paid | -60000
- (total) August 31 | 69000
[phone]
table | Amount
- August 1 | $40,000
- August's sales | 245,000
- July's sales | 84,000
- Goods for September | (240,000)
- Expenses paid | (60,000)
- (total) August 31 | $69,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00205">

Cub Co. uses a 12-month rolling budget, updated monthly. The budget it prepared at the start of Year 2 covered January through December, Year 2. Once the results for March, Year 2, are in and the budget has been updated, what period should it cover?

- [o] April, Year 2, through March, Year 3
  > Each month that ends is replaced by a new month at the end of the horizon, so after March the budget runs twelve months from April.
- January through December, Year 2
  > This keeps the original annual budget unchanged. A rolling budget drops each month as it ends and adds a new one.
- April through December, Year 2
  > This drops the months that have ended without adding new ones, so the horizon shrinks to nine months. A rolling budget always covers a full twelve months.
- April, Year 2, through December, Year 3
  > This adds a whole new year at once, giving a 21-month horizon. A rolling budget adds one period for each period that ends.

A rolling (continuous) budget adds a new period as each period ends, so it always looks a full planning horizon ahead. Cub's budget drops January, February, and March as each ends and adds January, February, and March of Year 3, so after the March update it covers April, Year 2, through March, Year 3. The cost is more administrative effort than an annual budget.

```drawing
id: FIG-BAR-00692
# The 12-month window slides as each month ends
text: Bars to compare. At the start of Year 2: 12 months (January to December, Year 2). Once March is over: Ended and 12 months (April, Year 2, to March, Year 3).
stack max=15 At the start of Year 2
- gray 12 12 months ;; January to December, Year 2
stack max=15 Once March is over
- (hatch) 3 Ended
- green 12 12 months ;; April, Year 2, to March, Year 3
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00206">

Cub Co. regressed its monthly utilities cost on machine hours, which ranged from 4,000 to 9,000. The output shows an intercept of \$15,000, a coefficient of \$2.40, and an $R^2$ of 0.88. June's static budget was based on 6,000 machine hours, but Cub used 8,000, and its utilities cost was \$36,500. Using the regression as its cost formula, what is Cub's flexible budget variance for utilities in June?

- [o] \$2,300 unfavorable
  > The flexible budget for 8,000 hours is \$15,000 + \$2.40 × 8,000 = \$34,200, and the actual cost of \$36,500 is \$2,300 higher.
- \$2,700 favorable
  > This treats the whole static budget as variable, flexing \$29,400 ÷ 6,000 = \$4.90 an hour to \$39,200. The \$15,000 intercept is the fixed part and does not change with hours.
- \$7,100 unfavorable
  > This compares actual cost with the static budget for 6,000 hours, \$29,400. That mixes the effect of running more hours with the effect of spending; the flexible budget removes the volume effect.
- \$17,300 unfavorable
  > This leaves out the \$15,000 intercept, the fixed part of the cost formula, so the flexible budget is only the \$19,200 variable part.

The regression gives the cost formula Utilities = \$15,000 + \$2.40 × machine hours, and 8,000 hours lie within the 4,000 to 9,000 hours the formula was fitted on. A flexible budget applies the formula to the actual activity: \$15,000 + \$19,200 = \$34,200. Actual cost of \$36,500 exceeds it by \$2,300, an unfavorable flexible budget variance. The static budget of \$29,400 for 6,000 hours is not the right benchmark, because Cub ran more hours than planned.

```drawing
id: FIG-BAR-00693
# June's bill is above the line at the hours it ran
text: Cub Co.'s cost line for utilities, $15,000 plus $2.40 for each machine hour. At the 8,000 hours it ran in June, the line gives a budget of $34,200. The actual cost, $36,500, is $2,300 above it.
chart h=520 x=4..9 y=20000..40000:5000 $ xt="4 4, 6 6, 8 8"
- line gray 4,24600 9,36600 at=5,31500 ;; $15,000 + $2.40 an hour
- dot dark 8,34200 at=8.15,31000 ;; Budget: $34,200
- dot green 8,36500 at=7.1,38700 ;; Actual: $36,500
small Machine hours, in thousands
[phone]
chart h=560 x=4..9 y=20000..40000:5000 $ xt="4 4, 6 6, 8 8"
- line gray 4,24600 9,36600
- dot dark 8,34200 at=6.3,26500 ;; Budget: $34,200
- dot green 8,36500 at=5.2,37700 ;; Actual: $36,500
small Machine hours, in thousands
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00207">

Bear Co. projects Year 2 sales of \$6,000,000, up from \$5,000,000 in Year 1. Current assets run at 30% of sales, and accounts payable and accrued liabilities at 12%. Bear also owes \$2,000,000 of long-term debt and a \$480,000 note payable that is due within a year and will be renewed at that amount. Using the percentage-of-sales method, what is Bear's projected current ratio at the end of Year 2?

- 0.67
  > This divides current liabilities by current assets, inverting the ratio. The current ratio puts current assets on top.
- 1.39
  > This grows the note payable with sales, to \$576,000. A note payable is not a spontaneous liability; it stays at \$480,000 unless the plan changes it.
- [o] 1.50
  > Current assets are 30% × \$6,000,000 = \$1,800,000, and current liabilities are \$720,000 of payables and accruals plus the \$480,000 note: \$1,800,000 ÷ \$1,200,000.
- 2.50
  > This leaves out the note payable. A note due within a year is a current liability even though it does not grow with sales.

The percentage-of-sales method projects the items that move with sales at their historical percentages: current assets of 30% × \$6,000,000 = \$1,800,000 and spontaneous liabilities of 12% × \$6,000,000 = \$720,000. The note payable stays at \$480,000 because it is a financing decision, not a spontaneous liability. Projected current liabilities are \$1,200,000, so the current ratio is 1.50. The long-term debt is not a current liability and does not enter the ratio. The analyst would then compare 1.50 with Bear's history, its industry, and any covenant minimum.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00208">

Kodiak Partners' pro forma income statement for Year 2 shows interest expense of \$420,000 on its \$8,000,000 variable-rate term loan, which carries interest at SOFR plus 2%. SOFR is 5.0% today, and economists expect it to average 4.5% during Year 2. They also expect consumer price inflation of 3%. Assuming the loan balance stays at \$8,000,000 all year, what interest expense should the projection show to be consistent with the expected rate?

- \$360,000
  > This applies the expected SOFR of 4.5% but leaves out the 2% spread the loan carries above SOFR.
- \$400,000
  > This tests interest against inflation, adding the 2% spread to the 3% expected rise in consumer prices. Interest on a SOFR loan is tested against the expected SOFR.
- [o] \$520,000
  > The loan's expected rate is 4.5% + 2% = 6.5%, and 6.5% × \$8,000,000 = \$520,000.
- \$560,000
  > This uses today's SOFR of 5.0%. The projection should reflect the rate expected over Year 2, 4.5%.

Interest on a variable-rate loan should be tested against the expected path of its benchmark rate. With SOFR expected to average 4.5%, the loan's rate is 4.5% + 2% = 6.5%, and interest is 6.5% × \$8,000,000 = \$520,000. The projection's \$420,000 understates interest expense by \$100,000, so the analyst should find the assumption that produced it, such as an outdated rate, and correct it. Inflation forecasts test projected cost increases, not interest on a loan tied to SOFR.

</MultipleChoice>
