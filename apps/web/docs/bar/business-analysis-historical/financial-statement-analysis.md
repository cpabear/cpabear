---
uid: bar-financial-statement-analysis
description: "Horizontal, vertical, and ratio analysis, DuPont, and comparing actual results to budget. Free BAR chapter with practice questions."
---

# Financial Statement Analysis

<Picture name="statement-detective" />

Preparing financial statements is only half the job. A CPA is also expected to read them: to see what changed, explain why, and judge what the change means for the entity's performance and risk. The BAR section tests exactly that skill in Area I, Group A, Topic 1 of the blueprint (financial statement analysis). You will compare current results with prior periods and budgets, compute and interpret ratios, trace a transaction through the statements and notes, and use the outputs of data analytics to explain results.

This chapter starts with the two basic ways to arrange the numbers (horizontal and vertical analysis), moves to the main families of ratios and the DuPont model, and then covers budget comparisons, transaction analysis, and the data an analyst needs.

---

## Analytical Methods {/* #analytical-methods */}

Every analysis starts by putting numbers side by side. Horizontal analysis lines up the same item across periods to show the trend over time. Vertical analysis lines up the items within one period to show the composition of a statement. Ratio analysis, covered in the next section, relates one account to another.

### Horizontal Analysis (Trend Analysis) {/* #horizontal-analysis-trend-analysis */}

Horizontal analysis compares each line item **across periods**. It answers the question "how have results changed over time?"

$$
\text{Dollar Change} = \text{Current Period} - \text{Prior Period}
$$

$$
\text{Percentage Change} = \frac{\text{Current Period} - \text{Prior Period}}{\text{Prior Period}} \times 100
$$

Not every big percentage move deserves investigation. Focus on lines that are material in **both** dollars and percent:

```drawing
id: FIG-BAR-00001
# Pick the lines that are big both ways
text: Changes in four lines, placed by how big they are in dollars and in percent. Wages rose $12,000, or 6%, which is big in dollars only. Office supplies rose $2,000, or 100%, which is big in percent only. Shipping, up $24,000 or 60%, is big both ways, and so are sales, up $200,000, and their cost, up $150,000.
slide: bar/1.1/which
svg h=640
<path class="gr" d="M330 290H1680M960 0V560" />
<text x="0" y="110" font-weight="500">Big</text><text x="0" y="154" class="ax">in dollars</text>
<text x="0" y="410" font-weight="500">Small</text><text x="0" y="454" class="ax">in dollars</text>
<text x="380" y="620" font-weight="500">Small <tspan class="ax" font-weight="400">in percent</tspan></text>
<text x="1010" y="620" font-weight="500">Big <tspan class="ax" font-weight="400">in percent</tspan></text>
<g><circle cx="394" cy="100" r="14" fill="var(--quiet)" /><text x="426" y="113" font-weight="500">Wages</text><text x="426" y="157" class="ax">Up $12,000, or 6%</text></g>
<g><circle cx="1024" cy="400" r="14" fill="var(--quiet)" /><text x="1056" y="413" font-weight="500">Office supplies</text><text x="1056" y="457" class="ax">Up $2,000, or 100%</text></g>
<g><circle cx="1024" cy="60" r="14" fill="var(--green)" /><text x="1056" y="73" font-weight="500">Shipping</text><text x="1056" y="117" class="ax">Up $24,000, or 60%</text></g>
<g><circle cx="1024" cy="196" r="14" fill="var(--green)" /><text x="1056" y="209" font-weight="500">Sales, and their cost</text><text x="1056" y="253" class="ax">Up $200,000 and $150,000</text></g>
[phone]
svg h=680 w=760
<path class="gr" d="M0 350H760M375 0V680" />
<text x="0" y="34" class="ax">Big in dollars</text><text x="405" y="34" class="ax">Big both ways</text><text x="405" y="404" class="ax">Big in percent</text>
<circle cx="13" cy="102" r="13" fill="var(--quiet)" /><text x="42" y="115" font-weight="500">Wages</text><text x="42" y="161" class="ax">$12,000, 6%</text>
<circle cx="418" cy="102" r="13" fill="var(--green)" /><text x="447" y="115" font-weight="500">Shipping</text><text x="447" y="161" class="ax">$24,000, 60%</text>
<circle cx="418" cy="232" r="13" fill="var(--green)" /><text x="447" y="245" font-weight="500">Sales</text><text x="447" y="291" class="ax">$200,000</text>
<circle cx="418" cy="472" r="13" fill="var(--quiet)" /><text x="447" y="485" font-weight="500">Office supplies</text><text x="447" y="531" class="ax">$2,000, 100%</text>
```

**Example: Bear Co. Revenue Trend**

| Year | Revenue | Dollar Change | % Change |
|---|--:|---|---|
| 20X1 | \$800,000 | N/A | N/A |
| 20X2 | \$920,000 | \$120,000 | 15.0% |
| 20X3 | \$1,012,000 | \$92,000 | 10.0% |

<Picture name="slowing-runner" />

Bear Co.'s revenue grew each year, but the rate of growth slowed from 15% to 10%. The numbers alone cannot say why. An analyst would look for a cause, such as market saturation, pricing pressure, or a deliberate change in strategy.

A percentage means nothing when the prior-year amount is zero or a loss. Suppose a company lost \$10,000 last year and earned \$5,000 this year. Its results improved by \$15,000, but dividing that by the \$10,000 loss gives -150%, as if they had become worse. In such a case, give the dollar change alone.

<MultipleChoice id="MCQ-BAR-00001">

Grizzly Inc. reported the following:

| Item | Year 1 | Year 2 | Year 3 |
|---|---:|---:|---:|
| Net revenue | \$2,400,000 | \$2,700,000 | \$3,240,000 |
| Net income | 192,000 | 189,000 | 259,200 |

What was the percentage change in Grizzly's net revenue from Year 2 to Year 3?

- 16.7%
  > This divides the \$540,000 increase by Year 3 revenue. A percentage change is measured against the earlier period, the base.
- [o] 20.0%
  > Revenue rose \$540,000 (\$3,240,000 - \$2,700,000), and \$540,000 ÷ \$2,700,000 = 20.0%.
- 22.5%
  > This divides the Year 3 increase by Year 1 revenue. The change from Year 2 to Year 3 is measured against Year 2, the prior period.
- 35.0%
  > This is the change over two years, from Year 1 to Year 3 (\$840,000 ÷ \$2,400,000). The question asks about one year, Year 2 to Year 3.

Horizontal analysis measures each change against the prior period: (\$3,240,000 - \$2,700,000) ÷ \$2,700,000 = 20.0%. Revenue grew 12.5% from Year 1 to Year 2 (\$300,000 ÷ \$2,400,000), so growth sped up in Year 3. Net income is not needed for the revenue trend.

</MultipleChoice>

#### Trend Indexes and a Base Year {/* #trend-indexes-and-a-base-year */}

Over three or more periods, a string of year-to-year percentages is hard to read, so analysts often express each year's amount as an **index** of a base year, usually the first year shown:

$$
\text{Trend Index} = \frac{\text{Current Year Amount}}{\text{Base Year Amount}} \times 100
$$

With 20X1 as the base, Bear Co.'s revenue indexes are 100.0, 115.0 (\$920,000 ÷ \$800,000), and 126.5 (\$1,012,000 ÷ \$800,000). Indexing every line to the same base shows which items grew faster than others. Bear Co.'s cost of goods sold was \$460,000 in 20X1 and \$607,000 in 20X3, an index of 132.0 against revenue's 126.5. Cost of goods sold grew faster than revenue, so the gross margin fell, from 42.5% to 40.0%.

<Picture name="share-price" />

Two cautions. First, a change in an index is measured in points of the base year, not as a percentage of the prior year. Bear Co.'s revenue index rose 11.5 points from 20X2 to 20X3, but revenue grew 10.0% that year (\$92,000 ÷ \$920,000). Only a change from the base year reads directly as a percentage. Second, a base year with a zero or negative amount, such as a net loss, makes the indexes meaningless, so the base year should be a typical one with a positive amount.

<MultipleChoice id="MCQ-BAR-00002">

Panda Industries reported the following:

| Item | Year 1 | Year 2 | Year 3 |
|---|---:|---:|---:|
| Sales | \$500,000 | \$560,000 | \$640,000 |
| Operating expenses | 200,000 | 236,000 | 270,000 |

Using Year 1 as the base year, what is Panda's Year 3 trend index for operating expenses?

- 35.0
  > This is the percentage increase since Year 1. A trend index expresses the whole Year 3 amount against the base, so it includes the base's 100.
- 42.2
  > This is operating expenses as a percentage of Year 3 sales (\$270,000 ÷ \$640,000), a common-size figure from vertical analysis. A trend index compares the same item across years.
- 114.4
  > This uses Year 2 as the base (\$270,000 ÷ \$236,000). The question sets Year 1 as the base year.
- [o] 135.0
  > Year 3 operating expenses of \$270,000 are 1.35 times the Year 1 base of \$200,000, an index of 135.0.

The trend index is the current amount divided by the base year amount, times 100: \$270,000 ÷ \$200,000 × 100 = 135.0. Sales have an index of 128.0 in Year 3 (\$640,000 ÷ \$500,000), so operating expenses grew faster than sales. The same was true in Year 2, when the indexes were 118.0 for operating expenses and 112.0 for sales.

```drawing
id: FIG-BAR-00446
# Expenses have pulled away from sales since Year 1
text: Two trend indexes that both start at 100.0 in Year 1. Operating expenses rise to 118.0 in Year 2 and 135.0 in Year 3. Sales rise to 112.0 and then 128.0.
chart h=480 x=1..3.8 y=90..140:10 xt="1 Year 1, 2 Year 2, 3 Year 3"
- line gray 1,100 2,112 3,128 ;; Sales: 128.0
- line green 1,100 2,118 3,135 ;; Expenses: 135.0
[phone]
table Trend index | Sales | Expenses
- Year 1 | 100.0 | 100.0
- Year 2 | 112.0 | 118.0
- Year 3 | 128.0 | __135.0__
```

</MultipleChoice>

### Vertical Analysis (Common-Size Statements) {/* #vertical-analysis-common-size-statements */}

Vertical analysis expresses every line item as a **percentage of a base amount** in the same period. On the income statement the base is net revenue. On the balance sheet the base is total assets.

$$
\text{Common-Size \%} = \frac{\text{Line Item}}{\text{Base Amount}} \times 100
$$

```statement
Bear Co.
Common-Size Income Statement
20X3

| Amount | % of revenue
Net revenue | $1,012,000 | 100.0%
Cost of goods sold | 607,000 | 60.0%
---
Gross profit | 405,000 | 40.0%
Operating expenses | 243,000 | 24.0%
---
Operating income | 162,000 | 16.0%

Net income | $101,200 | 10.0%
===
```

Because every line is a percentage, common-size statements let you compare companies of different sizes, or compare a company with its industry average. If a competitor spends 30% of revenue on operating expenses, Bear Co.'s 24% suggests tighter cost control, or perhaps underinvestment in selling and administration.

<MultipleChoice id="MCQ-BAR-00003">

Polar Inc. reported net revenue of \$800,000 and cost of goods sold of \$480,000 for Year 1. In Year 2, net revenue increased 25%, cost of goods sold increased 20%, and operating expenses increased 10%. What was Polar's gross margin percentage for Year 2?

- [o] 42.4%
  > Year 2 revenue is \$1,000,000 and cost of goods sold \$576,000, which leaves gross profit of \$424,000, or 42.4% of revenue.
- 45.0%
  > This adds the 5-point gap between the two growth rates to Year 1's 40% margin. The growth rates apply to different bases, revenue and cost of goods sold, so they cannot be added to a margin.
- 53.0%
  > This divides Year 2 gross profit of \$424,000 by Year 1 revenue. A common-size percentage uses the same period's revenue as its base.
- 57.6%
  > This is cost of goods sold as a percentage of Year 2 revenue (\$576,000 ÷ \$1,000,000). The gross margin is what remains of revenue after cost of goods sold.

Horizontal analysis gives the Year 2 amounts: revenue of \$800,000 × 1.25 = \$1,000,000 and cost of goods sold of \$480,000 × 1.20 = \$576,000. Vertical analysis then expresses gross profit of \$424,000 as a percentage of the same year's revenue: 42.4%, up from 40.0% in Year 1 because revenue grew faster than cost of goods sold. The growth in operating expenses affects operating income but not gross margin.

```drawing
id: FIG-BAR-00447
# Cost grew more slowly than revenue, so the margin widened
text: Bars to compare. Year 1: revenue of $800,000: $480,000 (cost of goods sold) and $320,000, or 40.0% (gross profit). Year 2: revenue of $1,000,000: $576,000 (cost of goods sold) and $424,000, or 42.4% (gross profit).
stack max=1000000 Year 1: revenue of $800,000
- gray 480000 $480,000 ;; Cost of goods sold
- green 320000 $320,000, or 40.0% ;; Gross profit
stack max=1000000 Year 2: revenue of $1,000,000
- gray 576000 $576,000 ;; Cost of goods sold
- green 424000 $424,000, or 42.4% ;; Gross profit
```

</MultipleChoice>

#### Worked Example: From Two Columns to a Reason {/* #worked-example-from-two-columns-to-a-reason */}

Horizontal and vertical analysis work best together. The first shows which lines moved, and the second shows what those moves did to profit. Panda Industries makes backpacks, and its board wants to know what happened in Year 2:

| | Year 1 | Year 2 | Change | Percent |
|---|---:|---:|---:|---:|
| Sales | \$1,000,000 | \$1,200,000 | \$200,000 | 20.0% |
| Cost of goods sold | 600,000 | 750,000 | 150,000 | 25.0% |
| **Gross profit** | 400,000 | 450,000 | 50,000 | 12.5% |
| Wages | 200,000 | 212,000 | 12,000 | 6.0% |
| Shipping | 40,000 | 64,000 | 24,000 | 60.0% |
| Office supplies | 2,000 | 4,000 | 2,000 | 100.0% |
| **Operating income** | **\$158,000** | **\$170,000** | **\$12,000** | **7.6%** |

- **Which lines need a reason?** Panda explains a change of more than \$10,000 that is also more than 10%. Office supplies doubled, but that is only \$2,000, and wages rose \$12,000, but that is only 6%. Sales, cost of goods sold, and shipping are left.
- **What happened to profit?** Sales grew 20%, and operating income only 7.6%. Cost of goods sold went from 60% of sales to 62.5%, so the **gross margin fell from 40% to 37.5%**, although gross profit rose in dollars.

```drawing
id: FIG-BAR-01490
# Panda keeps less of each $100 of sales
text: Where each $100 of Panda Industries' sales went. In Year 1, $60.00 went to cost of goods sold and $24.20 to everything else, which left $15.80 of operating income. In Year 2, $62.50 went to cost of goods sold and $23.33 to everything else, which left $14.17.
slide: bar/1.1/share/3
stack max=100 Year 1
- gray 60 $60.00 ;; Cost of goods sold
- gray 24.2 $24.20 ;; Everything else
- green 15.8 $15.80 ;; Kept
stack max=100 Year 2
- gray 62.5 $62.50 ;; Cost of goods sold
- gray 23.33 $23.33 ;; Everything else
- green 14.17 $14.17 ;; Kept
```

<Picture name="client-visit" />

The statement says where to ask, not what the answer is. Sales by customer give the answer. Panda's old customers bought 100,000 backpacks at \$10, the same as last year. A new chain of stores bought 25,000 at \$8, and it wants them delivered the next day. A backpack costs \$6 to make whoever buys it, so Panda keeps 40% of the price when it sells one for \$10 and only 25% when it sells one for \$8.

One customer moved all three lines, so judge them together. The chain brought in \$200,000 of sales, \$150,000 of cost, and \$24,000 of shipping, and so it added **\$26,000** to operating income. The higher shipping bill was not waste.

Before you name a cause, check that it pushes the number the right way. "The margin fell because we sold more backpacks" fails the test, because more sales at \$10 would leave the margin at 40%. "Cost of goods sold rose because our costs went up" fails too, because a backpack still costs \$6. A good explanation gives the direction, the size, and a cause that fits: "Cost of goods sold rose \$150,000, or 25%, because we sold 25,000 more backpacks, all of them to the new chain."

---

## Key Financial Ratios {/* #key-financial-ratios */}

<Picture name="ratio-toolbox" />

A ratio condenses two numbers into one that is easy to compare across periods and entities. The exam groups ratios into four families: **liquidity, profitability, solvency, and activity (efficiency)**.

FAR tests whether you can calculate these ratios, and the FAR chapter on [Financial Ratio Analysis](../../far/specialized-reporting/financial-ratio-analysis.md) covers each one in detail, along with market measures such as earnings per share and the price-earnings ratio. BAR builds on that base. Expect to be asked what a ratio, or a change in it, says about the entity, and what probably caused it.

### Liquidity Ratios {/* #liquidity-ratios */}

Liquidity ratios measure the ability to pay **short-term obligations** as they come due. Each one is stricter than the last about which assets count.

| Ratio | Formula | Interpretation |
|---|---|---|
| **Current Ratio** | Current Assets ÷ Current Liabilities | Broad measure of short-term liquidity |
| **Quick (Acid-Test) Ratio** | (Cash + Short-Term Investments + Net Receivables) ÷ Current Liabilities | Excludes inventory and prepaid items |
| **Cash Ratio** | (Cash + Cash Equivalents) ÷ Current Liabilities | Most conservative liquidity measure |

**Example: Polar Inc.**

Polar Inc. reports current assets of \$240,000 (\$60,000 cash, \$80,000 receivables, \$70,000 inventory, and \$30,000 prepaids) and current liabilities of \$150,000. It has no short-term investments.

$$
\text{Current Ratio} = \frac{240{,}000}{150{,}000} = 1.60
$$

$$
\text{Quick Ratio} = \frac{60{,}000 + 80{,}000}{150{,}000} = 0.93
$$

$$
\text{Cash Ratio} = \frac{60{,}000}{150{,}000} = 0.40
$$

```drawing
id: FIG-BAR-00002
# Each ratio counts fewer of Polar's assets
text: What each liquidity ratio sets against Polar Inc.'s $150,000 of current liabilities. The current ratio of 1.60 counts $60,000 of cash, $80,000 of receivables, and $100,000 of inventory and prepaids. The quick ratio of 0.93 counts only the cash and the receivables, which fall short of $150,000. The cash ratio of 0.40 counts only the cash.
stack max=240000 Current ratio: 1.60
- green 60000 $60,000 ;; Cash
- dark 80000 $80,000 ;; Receivables
- gray 100000 $100,000 ;; Inventory and prepaids
- (mark) 150000 $150,000 due
stack max=240000 Quick ratio: 0.93
- green 60000
- dark 80000
- (mark) 150000
stack max=240000 Cash ratio: 0.40
- green 60000
- (mark) 150000
```

:::warning

A current ratio above 1.0 does **not** guarantee that the entity can pay its bills. If current assets are mostly slow-moving inventory or doubtful receivables, the ratio overstates liquidity. Look at the composition of current assets, which is what the quick and cash ratios do.

:::

<MultipleChoice id="MCQ-BAR-00004">

At December 31, Year 2, Panda Industries reported the following:

| Item | Amount |
|---|---:|
| Cash | \$45,000 |
| Short-term investments in marketable securities | 30,000 |
| Accounts receivable, net | 75,000 |
| Inventory | 120,000 |
| Prepaid insurance | 10,000 |
| Accounts payable | 90,000 |
| Accrued liabilities | 30,000 |
| Current portion of long-term debt | 30,000 |
| Long-term debt, less current portion | 170,000 |

What was Panda's quick ratio at December 31, Year 2?

- 0.80
  > This leaves out the short-term investments. Marketable securities that can be sold quickly are quick assets, along with cash and net receivables.
- [o] 1.00
  > Quick assets are cash, short-term investments, and net receivables, \$150,000, and current liabilities are \$150,000, including the current portion of long-term debt.
- 1.07
  > This also counts the prepaid insurance. Prepaid items will not turn into cash, so the quick ratio leaves them out, along with inventory.
- 1.25
  > This leaves the current portion of long-term debt out of current liabilities. Principal due within the next year is a current liability, so the denominator is \$150,000.

Quick assets are \$45,000 + \$30,000 + \$75,000 = \$150,000. Current liabilities are \$90,000 + \$30,000 + \$30,000 = \$150,000, so the quick ratio is 1.00. The current ratio, which adds inventory and prepaid insurance, is \$280,000 ÷ \$150,000 = 1.87. Much of Panda's comfortable current ratio rests on \$130,000 of inventory and prepaid insurance, which the quick ratio strips out.

</MultipleChoice>

### Profitability Ratios {/* #profitability-ratios */}

Profitability ratios show how well the company turns revenue, assets, or equity into earnings.

| Ratio | Formula |
|---|---|
| **Gross Margin** | Gross Profit ÷ Net Revenue |
| **Operating Margin** | Operating Income ÷ Net Revenue |
| **Net Profit Margin** | Net Income ÷ Net Revenue |
| **Return on Assets (ROA)** | Net Income ÷ Average Total Assets |
| **Return on Equity (ROE)** | Net Income ÷ Average Stockholders' Equity |

**Example: Bear Co. Profitability (20X3)**

Using the 20X3 income statement above, plus average total assets of \$880,000 and average stockholders' equity of \$520,000:

$$
\text{Gross Margin} = \frac{405{,}000}{1{,}012{,}000} = 40.0\%
$$

$$
\text{ROA} = \frac{101{,}200}{880{,}000} = 11.5\%
$$

$$
\text{ROE} = \frac{101{,}200}{520{,}000} = 19.5\%
$$

<MultipleChoice id="MCQ-BAR-00005">

Cub Entertainment reported net income of \$180,000 on net revenue of \$1,500,000 for Year 2. Its total assets were \$1,100,000 at the start of Year 2 and \$1,300,000 at the end, and its stockholders' equity was \$700,000 at the start and \$800,000 at the end. What was Cub's return on equity for Year 2?

- 12.0%
  > This is the net profit margin, net income divided by revenue. Return on equity divides net income by the owners' investment.
- 15.0%
  > This is return on assets, net income divided by average total assets of \$1,200,000. Return on equity uses average stockholders' equity.
- 22.5%
  > This divides by ending equity of \$800,000. When both balances are given, return on equity uses their average, because net income was earned over the whole year.
- [o] 24.0%
  > Average stockholders' equity is (\$700,000 + \$800,000) ÷ 2 = \$750,000, and \$180,000 ÷ \$750,000 = 24.0%.

Return on equity is net income divided by average stockholders' equity: \$180,000 ÷ \$750,000 = 24.0%. Return on assets is \$180,000 ÷ \$1,200,000 = 15.0%. The gap between the two reflects leverage: average assets are 1.6 times average equity, and 15.0% × 1.6 = 24.0%.

```drawing
id: FIG-BAR-00449
# The owners put up only part of the assets that earn
text: Bars to compare. Average assets: $1,200,000: $750,000 (from the owners) and $450,000 (from creditors). Net income: $180,000 (24.0% of the owners' part, 15.0% of it all).
stack max=1200000 Average assets: $1,200,000
- green 750000 $750,000 ;; From the owners
- gray 450000 $450,000 ;; From creditors
stack max=1200000 Net income
- dark 180000 $180,000 ;; 24.0% of the owners' part, 15.0% of it all
```

</MultipleChoice>

### Solvency Ratios {/* #solvency-ratios */}

Solvency ratios look further out. They measure the ability to meet **long-term obligations** and describe how the company is financed.

| Ratio | Formula | Interpretation |
|---|---|---|
| **Debt-to-Equity** | Total Liabilities ÷ Total Stockholders' Equity | Higher means more leverage |
| **Debt-to-Assets** | Total Liabilities ÷ Total Assets | Portion of assets financed by creditors |
| **Times Interest Earned** | EBIT ÷ Interest Expense | Ability to cover interest payments |

**Example: Grizzly Inc.**

Grizzly Inc. reports total liabilities of \$600,000, total equity of \$400,000, total assets of \$1,000,000, earnings before interest and taxes (EBIT) of \$180,000, and interest expense of \$45,000.

$$
\text{Debt-to-Equity} = \frac{600{,}000}{400{,}000} = 1.50
$$

$$
\text{Debt-to-Assets} = \frac{600{,}000}{1{,}000{,}000} = 0.60
$$

$$
\text{Times Interest Earned} = \frac{180{,}000}{45{,}000} = 4.0\text{x}
$$

<Picture name="loan" />

Grizzly earns four dollars of operating income for every dollar of interest. That is a comfortable cushion, but lenders often write a minimum coverage ratio into loan covenants, so the analyst should compare 4.0x with any covenant in the debt agreement.

<MultipleChoice id="MCQ-BAR-00006">

Grizzly Inc. reported the following for Year 2: net income of \$300,000, income tax expense of \$100,000, interest expense of \$80,000, depreciation expense of \$60,000, and principal repayments on long-term debt of \$150,000. What was Grizzly's times interest earned ratio for Year 2?

- 3.75x
  > This divides net income by interest expense. Times interest earned uses earnings before interest and taxes, because interest is paid before taxes and before the owners' share.
- 5.00x
  > This divides earnings before taxes (\$400,000) by interest. Interest expense must be added back too, or the earnings available to pay it are understated.
- [o] 6.00x
  > EBIT is \$300,000 + \$100,000 + \$80,000 = \$480,000, and \$480,000 ÷ \$80,000 = 6.00x.
- 6.75x
  > This also adds back depreciation, which gives EBITDA coverage of \$540,000 ÷ \$80,000. Times interest earned uses EBIT, which is after depreciation.

Times interest earned is EBIT divided by interest expense. Working back from net income, EBIT = \$300,000 + \$100,000 of income tax + \$80,000 of interest = \$480,000, and \$480,000 ÷ \$80,000 = 6.00x. The principal repayments are not interest and do not enter the ratio; a measure of total debt service would include them.

```drawing
id: FIG-BAR-00450
# A year's earnings cover the interest six times
text: Grizzly Inc.'s earnings before interest and taxes of $480,000: $300,000 of net income, $100,000 of income tax, and $80,000 of interest. Six blocks of $80,000 fit beside it.
stack max=480000 Earnings before interest and taxes: $480,000
- gray 300000 $300,000 ;; Net income
- gray 100000 $100,000 ;; Income tax
- green 80000 $80,000 ;; Interest
stack max=480000 The $80,000 of interest, six times over
- green 80000
- gray 80000
- gray 80000
- gray 80000
- gray 80000
- gray 80000
```

</MultipleChoice>

### Activity and Efficiency Ratios {/* #activity-and-efficiency-ratios */}

Activity ratios measure how quickly the company turns its assets into sales and cash.

| Ratio | Formula | Result |
|---|---|---|
| **Receivables Turnover** | Net Credit Sales ÷ Average Net Receivables | Times per year |
| **Days Sales Outstanding** | 365 ÷ Receivables Turnover | Days to collect |
| **Inventory Turnover** | COGS ÷ Average Inventory | Times per year |
| **Days in Inventory** | 365 ÷ Inventory Turnover | Days to sell |
| **Total Asset Turnover** | Net Revenue ÷ Average Total Assets | Revenue per dollar of assets |

Turnover ratios divide a flow for the whole year (sales or COGS) by a balance sheet amount. Because the balance sheet is a snapshot, the denominator uses the **average** of the beginning and ending balances. If only the ending balance is given, use it.

**Example: Cub Entertainment**

Cub Entertainment reports net credit sales of \$750,000, average receivables of \$62,500, COGS of \$450,000, and average inventory of \$90,000.

$$
\text{Receivables Turnover} = \frac{750{,}000}{62{,}500} = 12.0\text{x}
$$

$$
\text{Days Sales Outstanding} = \frac{365}{12.0} \approx 30 \text{ days}
$$

$$
\text{Inventory Turnover} = \frac{450{,}000}{90{,}000} = 5.0\text{x}
$$

$$
\text{Days in Inventory} = \frac{365}{5.0} = 73 \text{ days}
$$

Cub collects its receivables in about a month and holds inventory for about two and a half months. Whether that is good depends on its credit terms and its industry, which is why ratios are most useful when compared with a benchmark.

<MultipleChoice id="MCQ-BAR-00007">

Cub Entertainment's Year 2 sales were \$1,200,000, of which \$240,000 were cash sales, and its cost of sales was \$720,000. Its net accounts receivable were \$100,000 at the start of Year 2 and \$140,000 at the end. Using a 365-day year, what were Cub's days sales outstanding for Year 2?

- 36.5 days
  > This uses total sales, which gives a turnover of 10.0. Cash sales never pass through receivables, so the turnover uses the \$960,000 of credit sales.
- [o] 45.6 days
  > Receivables turnover is \$960,000 of credit sales ÷ \$120,000 of average receivables = 8.0, and 365 ÷ 8.0 = 45.6 days.
- 53.2 days
  > This divides credit sales by the ending balance of \$140,000 instead of the average. When both balances are given, a turnover ratio uses their average.
- 60.8 days
  > This uses cost of sales, the numerator for inventory turnover. Receivables arise from sales at selling prices, so receivables turnover uses net credit sales.

Receivables turnover is net credit sales divided by average net receivables: (\$1,200,000 - \$240,000) ÷ [(\$100,000 + \$140,000) ÷ 2] = \$960,000 ÷ \$120,000 = 8.0 times. Days sales outstanding is 365 ÷ 8.0 = 45.6 days. If Cub's credit terms are net 30, customers are paying about two weeks late on average.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00008">

Polar Inc. reported Year 2 net sales of \$2,190,000 and cost of goods sold of \$1,460,000. Its inventory was \$170,000 at January 1, Year 2, and \$230,000 at December 31, Year 2. Using a 365-day year, what were Polar's days in inventory for Year 2?

- 7.3 days
  > This is the inventory turnover, 7.3 times a year. Days in inventory converts it to days: 365 ÷ 7.3.
- 33.3 days
  > This uses net sales in place of cost of goods sold. Inventory is carried at cost, so inventory turnover uses cost of goods sold.
- [o] 50.0 days
  > Inventory turnover is \$1,460,000 ÷ \$200,000 of average inventory = 7.3 times, and 365 ÷ 7.3 = 50.0 days.
- 57.5 days
  > This divides cost of goods sold by ending inventory of \$230,000 instead of the average. When both balances are given, a turnover ratio uses their average.

Average inventory is (\$170,000 + \$230,000) ÷ 2 = \$200,000. Inventory turnover is cost of goods sold divided by average inventory, \$1,460,000 ÷ \$200,000 = 7.3 times, so Polar holds its inventory for 365 ÷ 7.3 = 50.0 days on average. Whether that is good depends on its industry and its own trend.

```drawing
id: FIG-BAR-00452
# One stock of goods lasts Polar 50 days
text: A year of 365 days as a bar, cut into stretches of 50 days. Polar's inventory turns over 7.3 times: seven full stretches and a short one.
stack max=365 365 days, in which the inventory turns 7.3 times
- green 50 50 days
- gray 50
- gray 50
- gray 50
- gray 50
- gray 50
- gray 50
- gray 15
small $1,460,000 of cost ÷ $200,000 of average inventory is 7.3.
```

</MultipleChoice>

### Comparing LIFO and FIFO Companies {/* #comparing-lifo-and-fifo-companies */}

<Picture name="old-and-new-stock" />

Ratios built on inventory depend on the cost flow method. When prices are rising, LIFO charges the newest, highest costs to cost of goods sold and leaves the oldest, lowest costs in inventory. Compared with an identical FIFO company, a LIFO company reports higher cost of goods sold, a lower gross margin, and lower inventory, so its inventory turnover looks faster and its current ratio weaker, though nothing about its operations differs.

To compare the two, an analyst restates the LIFO company on a FIFO basis with the **LIFO reserve** it discloses, the excess of inventory at FIFO (or current cost) over inventory at LIFO. FIFO inventory is LIFO inventory plus the reserve. FIFO cost of goods sold is LIFO cost of goods sold minus the year's increase in the reserve (or plus a decrease), and pretax income on a FIFO basis is higher by the same increase.

Grizzly Inc. uses LIFO. Its inventory was \$460,000 at the start of 20X3 and \$500,000 at the end, and its cost of goods sold was \$2,400,000, an inventory turnover of \$2,400,000 ÷ \$480,000 = 5.0. Its LIFO reserve grew from \$60,000 to \$140,000 during the year.

| Restated on a FIFO basis | Amount |
|---|---:|
| Beginning inventory: \$460,000 + \$60,000 | \$520,000 |
| Ending inventory: \$500,000 + \$140,000 | \$640,000 |
| Cost of goods sold: \$2,400,000 - \$80,000 | \$2,320,000 |
| Inventory turnover: \$2,320,000 ÷ \$580,000 | 4.0 |

On a FIFO basis Grizzly turns its inventory 4.0 times, not 5.0. Comparing its reported 5.0 with a FIFO competitor's turnover would credit Grizzly with an efficiency that comes only from its accounting method.

```drawing
id: FIG-BAR-00003
# The LIFO reserve is inventory that LIFO leaves out
text: Grizzly Inc.'s inventory in 20X3. At the start of the year it is $460,000 under LIFO, and the $60,000 reserve brings it to $520,000 under FIFO. At the end it is $500,000 under LIFO, and the $140,000 reserve brings it to $640,000. With the larger inventory, turnover is 4.0, not 5.0.
stack max=640000 At the start of 20X3
- gray 460000 $460,000 ;; Under LIFO
- green 60000 $60,000 ;; Reserve
stack max=640000 At the end
- gray 500000 $500,000 ;; Under LIFO
- green 140000 $140,000 ;; Reserve
```

The other ratios need the same care, because each one uses a different part of the reserve:

- **Cost of goods sold takes the year's change.** On sales of \$3,000,000, Grizzly reports a gross margin of 20.0% (\$600,000 ÷ \$3,000,000). Restated, it is **22.7%** (\$680,000 ÷ \$3,000,000). A common mistake is to subtract the whole \$140,000 reserve. Of that amount, \$60,000 was there when the year began, and it went into cost of goods sold in earlier years.
- **The balance sheet takes the whole ending reserve.** If Grizzly has current assets of \$900,000 and current liabilities of \$600,000, its current ratio goes from 1.50 to **1.73** (\$1,040,000 ÷ \$600,000), before any income tax on the difference.

When the reserve shrinks, because prices fell or because the company sold some of its oldest layers, the adjustment to cost of goods sold goes the other way. If Grizzly's reserve had dropped from \$140,000 to \$110,000, its FIFO cost of goods sold would be \$30,000 higher than its LIFO figure.

<MultipleChoice id="MCQ-BAR-00009">

Kodiak Partners uses LIFO. For Year 2 it reported sales of \$5,000,000, cost of goods sold of \$3,800,000, and operating expenses of \$700,000. Its notes disclose a LIFO reserve of \$250,000 at the start of Year 2 and \$350,000 at the end. What would Kodiak's gross margin percentage for Year 2 have been on a FIFO basis?

- 22.0%
  > This adds the \$100,000 increase in the reserve to cost of goods sold. When the reserve grows, LIFO has charged more cost to cost of goods sold than FIFO would, so FIFO cost of goods sold is lower.
- 24.0%
  > This is the gross margin Kodiak reported under LIFO (\$1,200,000 ÷ \$5,000,000). Restating to FIFO changes cost of goods sold by the change in the reserve.
- [o] 26.0%
  > FIFO cost of goods sold is \$3,800,000 - \$100,000 = \$3,700,000, which leaves gross profit of \$1,300,000, or 26.0% of sales.
- 31.0%
  > This subtracts the whole ending reserve of \$350,000 from cost of goods sold. The reserve built up over many years; only this year's \$100,000 increase passed through this year's cost of goods sold.

FIFO cost of goods sold is LIFO cost of goods sold less the increase in the LIFO reserve during the year: \$3,800,000 - (\$350,000 - \$250,000) = \$3,700,000. Gross profit on a FIFO basis is \$5,000,000 - \$3,700,000 = \$1,300,000, or 26.0% of sales, against 24.0% as reported. Operating expenses do not affect the gross margin.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00010">

Polar Inc. uses LIFO, and a competitor that is identical in every other way uses FIFO. Prices of their inventory have risen steadily for several years, and both companies' inventory quantities have been stable. Ignore income taxes. Compared with the competitor's, how will Polar's inventory turnover and current ratio compare, respectively?

- Higher; higher
  > The turnover is right, but LIFO leaves Polar's inventory at older, lower costs, which lowers its current assets and its current ratio.
- [o] Higher; lower
  > LIFO puts the newest, highest costs in cost of goods sold and the oldest, lowest costs in inventory, which raises turnover. The lower inventory also lowers current assets and the current ratio.
- Lower; higher
  > This reverses both effects. With rising prices, LIFO raises the turnover's numerator, cost of goods sold, and lowers its denominator, inventory, while the lower inventory weakens the current ratio.
- Lower; lower
  > The current ratio is right, but turnover is higher under LIFO, because cost of goods sold is higher and inventory is lower.

When prices rise, LIFO charges the most recent costs to cost of goods sold and leaves older, lower costs in inventory. Polar's cost of goods sold is higher and its inventory lower than its competitor's, so its inventory turnover is higher. With taxes ignored, current liabilities are the same for both companies, so Polar's lower inventory gives it a lower current ratio. Restating Polar on a FIFO basis with its LIFO reserve removes both differences.

</MultipleChoice>

---

## DuPont Analysis {/* #dupont-analysis */}

ROE tells you how much the owners earned. It does not tell you how. DuPont analysis splits **return on equity** into its drivers, so you can see whether a change came from margins, from asset efficiency, or from leverage.

### Three-Component DuPont Model {/* #three-component-dupont-model */}

$$
\text{ROE} = \underbrace{\frac{\text{Net Income}}{\text{Revenue}}}_{\text{Net Profit Margin}} \times \underbrace{\frac{\text{Revenue}}{\text{Avg Total Assets}}}_{\text{Asset Turnover}} \times \underbrace{\frac{\text{Avg Total Assets}}{\text{Avg Equity}}}_{\text{Equity Multiplier}}
$$

```mermaid
%% FIG-BAR-00004
graph LR
    ROE["ROE"] --> NPM["Net Profit Margin"]
    ROE --> AT["Asset Turnover"]
    ROE --> EM["Equity Multiplier"]
    NPM --> P["Profitability"]
    AT --> E["Efficiency"]
    EM --> L["Leverage"]
```

<Picture name="capital-mix-scale" />

Revenue and average assets cancel out when the three terms are multiplied, leaving net income over average equity. The equity multiplier is the leverage term: the more of the assets financed with debt, the higher it is. When a question gives the debt-to-equity ratio instead, convert it. Assets equal liabilities plus equity, so the equity multiplier is 1 + debt-to-equity: a company with a debt-to-equity ratio of 0.8 has an equity multiplier of 1.8.

<MultipleChoice id="MCQ-BAR-00011">

Bear Co. reported the following:

| Item | Year 1 | Year 2 |
|---|---:|---:|
| Net income | \$120,000 | \$132,000 |
| Revenue | 1,500,000 | 1,650,000 |
| Average total assets | 1,000,000 | 1,100,000 |
| Average stockholders' equity | 600,000 | 440,000 |

Bear's return on average equity rose from 20% in Year 1 to 30% in Year 2. Which of the following explains the increase?

- A higher net profit margin
  > Net income rose, but only in step with revenue: the margin was 8% in both years (\$120,000 ÷ \$1,500,000 and \$132,000 ÷ \$1,650,000).
- A faster total asset turnover
  > Revenue grew, but so did average assets, and turnover stayed at 1.5 times in both years.
- [o] A higher equity multiplier
  > Average assets rose while average equity fell, so the multiplier went from 1.67 (\$1,000,000 ÷ \$600,000) to 2.50 (\$1,100,000 ÷ \$440,000). More of Bear's assets are financed with debt.
- A lower debt-to-equity ratio
  > Equity fell while assets grew, so liabilities rose relative to equity. Debt-to-equity went up, from 0.67 to 1.50.

The three-component DuPont model multiplies net profit margin, asset turnover, and the equity multiplier. For Bear, Year 1 is 8% × 1.5 × 1.67 = 20%, and Year 2 is 8% × 1.5 × 2.50 = 30%. Margin and turnover did not change, so the whole increase came from leverage. A higher ROE that comes from more debt brings more financial risk, which is why an analyst decomposes ROE before calling it an improvement.

```drawing
id: FIG-BAR-00455
# The same operations, resting on less equity
text: Bars to compare. Year 1: assets are 1.67 times equity: $600,000 (equity) and $400,000 (liabilities). Year 2: assets are 2.50 times equity: $440,000 (equity) and $660,000 (liabilities). Net profit margin, 8%, and asset turnover, 1.5, did not change.
stack max=1100000 Year 1: assets are 1.67 times equity
- green 600000 $600,000 ;; Equity
- gray 400000 $400,000 ;; Liabilities
stack max=1100000 Year 2: assets are 2.50 times equity
- green 440000 $440,000 ;; Equity
- gray 660000 $660,000 ;; Liabilities
small Net profit margin, 8%, and asset turnover, 1.5, did not change.
```

</MultipleChoice>

### Five-Component DuPont Model {/* #five-component-dupont-model */}

The five-component model splits the net profit margin further, into the **tax burden**, the **interest burden**, and the **operating margin**:

$$
\text{ROE} = \frac{\text{Net Income}}{\text{EBT}} \times \frac{\text{EBT}}{\text{EBIT}} \times \frac{\text{EBIT}}{\text{Revenue}} \times \frac{\text{Revenue}}{\text{Avg Assets}} \times \frac{\text{Avg Assets}}{\text{Avg Equity}}
$$

| Component | Measures |
|---|---|
| Net Income ÷ EBT (earnings before taxes) | Tax burden |
| EBT ÷ EBIT | Interest burden |
| EBIT ÷ Revenue | Operating margin |
| Revenue ÷ Avg Assets | Asset turnover |
| Avg Assets ÷ Avg Equity | Financial leverage |

**Example: Kodiak Partners DuPont Decomposition**

| Component | 20X2 | 20X3 |
|---|---|---|
| Net Profit Margin | 8.0% | 10.0% |
| Asset Turnover | 1.20x | 1.10x |
| Equity Multiplier | 2.00x | 2.00x |
| **ROE** | **19.2%** | **22.0%** |

Kodiak Partners' ROE rose from 19.2% to 22.0%. The improvement came from higher profitability (margin up from 8% to 10%), which more than offset a small decline in asset efficiency (turnover down from 1.20x to 1.10x). Leverage did not change, so the higher ROE does not reflect added financial risk.

```drawing
id: FIG-BAR-00005
# A wider margin did all the work
text: The three parts of Kodiak Partners' return on equity in 20X2 and 20X3. The net profit margin rose from 8.0% to 10.0%. Asset turnover slipped from 1.20 to 1.10. The equity multiplier stayed at 2.00.
svg h=380
<column x="60" y="126" width="170" height="184" class="gray" /><column x="250" y="80" width="170" height="230" class="green" />
<text x="145" y="106" text-anchor="middle">8.0%</text><text x="335" y="60" text-anchor="middle">10.0%</text>
<column x="655" y="126" width="170" height="184" class="gray" /><column x="845" y="141" width="170" height="169" class="green" />
<text x="740" y="106" text-anchor="middle">1.20</text><text x="930" y="121" text-anchor="middle">1.10</text>
<column x="1250" y="126" width="170" height="184" class="gray" /><column x="1440" y="126" width="170" height="184" class="green" />
<text x="1335" y="106" text-anchor="middle">2.00</text><text x="1525" y="106" text-anchor="middle">2.00</text>
<path d="M0 311H1680" stroke="var(--text)" stroke-width="3" />
<text x="240" y="368" text-anchor="middle" font-weight="500">Net profit margin</text><text x="835" y="368" text-anchor="middle" font-weight="500">Asset turnover</text><text x="1430" y="368" text-anchor="middle" font-weight="500">Equity multiplier</text>
small 20X2 in gray, 20X3 in green
[phone]
svg h=400 w=760
<column x="0" y="126" width="104" height="154" class="gray" /><column x="112" y="87" width="104" height="193" class="green" />
<text class="sm" x="52" y="108" text-anchor="middle">8.0%</text><text class="sm" x="164" y="69" text-anchor="middle">10.0%</text>
<column x="272" y="126" width="104" height="154" class="gray" /><column x="384" y="139" width="104" height="141" class="green" />
<text class="sm" x="324" y="108" text-anchor="middle">1.20</text><text class="sm" x="436" y="121" text-anchor="middle">1.10</text>
<column x="544" y="126" width="104" height="154" class="gray" /><column x="656" y="126" width="104" height="154" class="green" />
<text class="sm" x="596" y="108" text-anchor="middle">2.00</text><text class="sm" x="708" y="108" text-anchor="middle">2.00</text>
<path d="M0 281H760" stroke="var(--text)" stroke-width="3" />
<text class="sm" text-anchor="middle"><tspan x="108" y="332">Net profit</tspan><tspan x="108" dy="42">margin</tspan></text>
<text class="sm" text-anchor="middle"><tspan x="380" y="332">Asset</tspan><tspan x="380" dy="42">turnover</tspan></text>
<text class="sm" text-anchor="middle"><tspan x="652" y="332">Equity</tspan><tspan x="652" dy="42">multiplier</tspan></text>
small 20X2 in gray, 20X3 in green
```

<MultipleChoice id="MCQ-BAR-00012">

For Year 2, Polar Inc. reported a net profit margin of 6%, an operating margin of 10%, and a total asset turnover of 1.5 times, based on average total assets. Its average total liabilities were 1.5 times its average stockholders' equity. What was Polar's return on average stockholders' equity for Year 2?

- 9.0%
  > This is return on assets (6% × 1.5). It leaves out the equity multiplier, the leverage that turns a return on assets into a return on equity.
- 13.5%
  > This uses the debt-to-equity ratio of 1.5 as the equity multiplier. The multiplier is assets divided by equity, and assets include the equity itself, so it is 1 + 1.5 = 2.5.
- 15.0%
  > This multiplies the net profit margin by the equity multiplier (6% × 2.5) but leaves out asset turnover, the middle term of the DuPont model.
- [o] 22.5%
  > A net profit margin of 6% × asset turnover of 1.5 × an equity multiplier of 2.5 gives 22.5%. The multiplier is 1 plus the debt-to-equity ratio of 1.5.

The three-component DuPont model multiplies net profit margin, asset turnover, and the equity multiplier. Because assets equal liabilities plus equity, average assets are 1.5 + 1 = 2.5 times average equity, so ROE = 6% × 1.5 × 2.5 = 22.5%. In dollars, if revenue were \$3,000,000, net income would be \$180,000, average assets \$2,000,000, and average equity \$800,000, and \$180,000 ÷ \$800,000 = 22.5%. The operating margin is not needed, because the three-component model starts from the net profit margin.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00013">

For Year 2, Kodiak Partners reported revenue of \$2,000,000, earnings before interest and taxes of \$300,000, interest expense of \$60,000, and income tax expense of \$60,000. Its average total assets were \$1,600,000 and its average equity \$800,000. In the five-component DuPont model, what was Kodiak's interest burden for Year 2?

- 0.20
  > This is interest expense divided by EBIT, the share of operating income paid to lenders. The interest burden is the share left after interest: EBT ÷ EBIT.
- 0.60
  > This is net income divided by EBIT, which combines the interest burden with the tax burden (0.80 × 0.75). The interest burden stops at earnings before taxes.
- 0.75
  > This is the tax burden, net income of \$180,000 divided by earnings before taxes of \$240,000. It measures the effect of taxes, not interest.
- [o] 0.80
  > Earnings before taxes are \$300,000 - \$60,000 = \$240,000, and \$240,000 ÷ \$300,000 of EBIT = 0.80.

The interest burden is EBT ÷ EBIT: Kodiak keeps 80% of its operating income after paying interest. The full decomposition is tax burden 0.75 (\$180,000 ÷ \$240,000) × interest burden 0.80 × operating margin 15% (\$300,000 ÷ \$2,000,000) × asset turnover 1.25 (\$2,000,000 ÷ \$1,600,000) × financial leverage 2.0 (\$1,600,000 ÷ \$800,000) = 22.5%, which matches net income of \$180,000 ÷ average equity of \$800,000. A lower interest burden ratio means more of operating income goes to lenders, which offsets part of the boost that leverage gives ROE.

</MultipleChoice>

#### Worked Example: Return on Equity After a Buyback {/* #worked-example-return-on-equity-after-a-buyback */}

<Picture name="cinema" />

Cub Entertainment owns movie theaters. Its return on equity jumped from 18% to 31.5% in a year when it sold the same number of tickets at the same prices. On the first day of that year, it had borrowed \$1,000,000 at 6% and used all of it to buy back its own stock.

```drawing
id: FIG-BAR-01491
# Borrowed money took the owners' place
text: How Cub Entertainment's $4,000,000 of assets are financed. Before the loan, equity is $2,000,000 and liabilities are $2,000,000. After the buyback, equity is $1,000,000 and liabilities are $3,000,000.
slide: bar/1.3/swap/2
columns h=400 $ stacked
- (legend) green Equity
- (legend) gray Liabilities
- Before the loan | 2000000 | 2000000
- After the buyback | 1000000 | 3000000
```

Revenue was \$5,000,000 and operating income \$600,000 in both years. Interest rose from \$120,000 to \$180,000, and the tax rate is 25%, so net income fell from \$360,000 to \$315,000. Cub pays out all of its income as dividends, so its equity stays the same through each year. The five components show what changed:

| Component | Before | After |
|---|---:|---:|
| Tax burden: \$360,000 ÷ \$480,000; \$315,000 ÷ \$420,000 | 0.75 | 0.75 |
| Interest burden: \$480,000 ÷ \$600,000; \$420,000 ÷ \$600,000 | 0.80 | 0.70 |
| Operating margin: \$600,000 ÷ \$5,000,000 | 12% | 12% |
| Asset turnover: \$5,000,000 ÷ \$4,000,000 | 1.25 | 1.25 |
| Leverage: \$4,000,000 ÷ average equity | 2.0 | 4.0 |
| **ROE** | **18.0%** | **31.5%** |

The three-component model would show only that the net profit margin fell, from 7.2% to 6.3%, and a reader might blame the theaters. The five-component model shows that they did not change at all. Leverage doubled, and the extra interest took back a little of the gain. Note how the burdens read: a **higher** number means that **less** went to taxes or to lenders.

The loan raised ROE because Cub's assets earn more than the loan costs: 15% before interest and taxes (\$600,000 ÷ \$4,000,000) against 6%. In a bad year, it works the other way. If operating income fell to \$150,000, the assets would earn only 3.75%. Without the new loan, Cub would still make \$30,000 before taxes. With it, Cub would lose \$30,000. Its lenders see the added risk in times interest earned, which fell from 5.0 to 3.3. The [Risk Management](../business-analysis-prospective/risk-management.md#earnings-per-share-after-a-debt-financed-buyback) chapter shows what a buyback does to earnings per share.

<RealExample logos="mcdonalds" title="A return on equity that means nothing">

Enough buybacks can leave a healthy company with no equity to divide by. At the end of 2024, McDonald's had about \$66.8 billion of retained earnings, but it had paid about \$77.4 billion for the shares in its treasury, and its [balance sheet](https://www.sec.gov/Archives/edgar/data/63908/000006390825000012/R7.htm) shows total equity of about -\$3.8 billion. It earned a profit that year, so net income divided by equity gives a negative return, which says nothing about how well its restaurants did. When equity is negative or close to zero, use ROA and the operating margin instead.

</RealExample>

### Return on Investment and Residual Income {/* #return-on-investment-and-residual-income */}

Companies apply the first two DuPont terms to their divisions. A division's **return on investment (ROI)** is its operating income divided by its average operating assets, and it splits into margin and turnover:

$$
\text{ROI} = \frac{\text{Operating Income}}{\text{Sales}} \times \frac{\text{Sales}}{\text{Average Operating Assets}}
$$

ROI uses operating income, before interest and taxes, and operating assets, because a division manager controls operations but usually not how the company is financed or taxed. The split shows the two ways to raise ROI: earn more on each dollar of sales, or make more sales with the same assets, for example by holding less inventory or selling idle equipment.

<Picture name="frozen-desserts" />

Polar Inc.'s Frozen Desserts division earns operating income of \$600,000 on sales of \$4,000,000, with average operating assets of \$3,000,000. Its margin of 15% times its turnover of 1.33 gives an ROI of 20%. If the division cut its operating assets by \$500,000 without losing sales or income, its turnover would rise to 1.6 and its ROI to 24%.

**Residual income** measures the same performance in dollars: operating income minus a minimum required return on average operating assets. If Polar requires 12%, the division's residual income is \$600,000 - (12% × \$3,000,000) = \$240,000. A project that earns more than 12% raises residual income even when it earns less than the division's 20%, and so lowers its ROI. [Economic Value Added](../business-analysis-prospective/investment-alternatives.md#economic-value-added-eva) applies the same idea with after-tax operating profit and the cost of capital.

Suppose that the Frozen Desserts division could spend \$1,000,000 on a project that would earn \$160,000 a year, or 16%. Its ROI would fall from 20% to 19% (\$760,000 ÷ \$4,000,000), and its residual income would rise by \$40,000, to \$280,000. A manager paid for a high ROI says no to a project that Polar wants.

ROI can go wrong in the other direction too. Polar's Candle division is weak: it earns \$80,000 on \$1,000,000 of assets, or 8%. A \$500,000 project would earn \$50,000, or 10%. ROI would rise to about 8.7% (\$130,000 ÷ \$1,500,000), so this manager says yes. But the project does not cover the 12% that Polar requires, and residual income would go from -\$40,000 to -\$50,000.

| The project earns | The division earns | On ROI, the manager | The company |
|---|---|---|---|
| 16% | 20% | Says no | Wants it |
| 10% | 8% | Says yes | Does not want it |

Residual income gives the manager and the company the same answer both times, which is called **goal congruence**. ROI still has a use: it compares divisions of different sizes fairly, while residual income favors a big division for being big. Be careful when the assets are old, though. ROI usually counts them at cost minus depreciation, so it rises year after year as they age, even if nothing gets better, and a manager may put off replacing them.

<MultipleChoice id="MCQ-BAR-00014">

Grizzly Inc.'s Eastern division had Year 2 sales of \$8,000,000, operating income of \$800,000, and average operating assets of \$5,000,000. Grizzly also charges the division \$200,000 of interest on corporate debt. For Year 3, the division plans to cut its average operating assets to \$4,000,000 by reducing inventory and selling idle equipment, with no change in sales or operating income. What return on investment, based on operating income and average operating assets, will the division earn in Year 3?

- 10.0%
  > This is the operating margin alone (\$800,000 ÷ \$8,000,000). ROI is the margin times asset turnover, and turnover rises to 2.0.
- 15.0%
  > This deducts the \$200,000 of interest. A division's ROI is measured on operating income, before interest, because the division manager does not control how the company is financed.
- 16.0%
  > This is the Year 2 ROI, a 10% margin times a turnover of 1.6. Cutting operating assets raises turnover and with it ROI.
- [o] 20.0%
  > The margin stays at 10%, and turnover rises to \$8,000,000 ÷ \$4,000,000 = 2.0, so ROI is 10% × 2.0.

ROI is operating margin times asset turnover. The margin is \$800,000 ÷ \$8,000,000 = 10% in both years. Turnover rises from \$8,000,000 ÷ \$5,000,000 = 1.6 to \$8,000,000 ÷ \$4,000,000 = 2.0, so ROI rises from 16.0% to 20.0%, which is also \$800,000 ÷ \$4,000,000. Interest on corporate debt is left out, because ROI measures operating performance.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00015">

Kodiak Partners' Western division has an operating margin of 8% and an asset turnover of 2.0 times, measured on average operating assets of \$3,000,000. Its sales grew 5% from the prior year. Kodiak requires each division to earn at least 10% on its average operating assets. What is the Western division's residual income?

- (\$60,000)
  > This subtracts the 10% required return from the 8% operating margin, as if the margin were the return on assets. ROI is the margin times turnover, 16%.
- [o] \$180,000
  > Sales are 2.0 × \$3,000,000 = \$6,000,000, so operating income is 8% of that, \$480,000. The required return is 10% × \$3,000,000 = \$300,000, which leaves \$180,000.
- \$300,000
  > This is the minimum required return, the charge for the division's assets. Residual income is what operating income earns above that charge.
- \$480,000
  > This is operating income before the charge for the division's assets. Residual income subtracts the minimum required return on average operating assets.

Residual income is operating income minus the minimum required return on average operating assets. Sales are asset turnover times assets, 2.0 × \$3,000,000 = \$6,000,000, and operating income is 8% × \$6,000,000 = \$480,000, an ROI of 16%. The charge is 10% × \$3,000,000 = \$300,000, so residual income is \$180,000, which is also (16% - 10%) × \$3,000,000. Last year's sales growth does not enter the calculation.

```drawing
id: FIG-BAR-00459
# What is left after a charge for the assets
text: A bar. Operating income: 8% of $6,000,000 of sales: $300,000 (the charge: 10% of $3,000,000 of assets) and $180,000 (residual income).
stack max=480000 Operating income: 8% of $6,000,000 of sales
- gray 300000 $300,000 ;; The charge: 10% of $3,000,000 of assets
- green 180000 $180,000 ;; Residual income
```

</MultipleChoice>

---

## Comparing Actual Results to Budget {/* #comparing-actual-results-to-budget */}

A core BAR task is to compare current results with **prior periods** or with the **budget** and explain the differences.

$$
\text{Variance} = \text{Actual Result} - \text{Budgeted Amount}
$$

<Picture name="budget-blueprint-desk" />

A variance is **favorable** if it increases income (more revenue or less expense) and **unfavorable** if it decreases income. In the table below, favorable variances are shown as positive amounts and unfavorable variances in parentheses, so the column adds to the change in operating income.

**Example: Sloth Security Budget vs. Actual**

| Line Item | Budget | Actual | Variance | F / U |
|---|--:|--:|--:|---|
| Service Revenue | \$400,000 | \$425,000 | \$25,000 | Favorable |
| Labor Costs | \$200,000 | \$215,000 | (\$15,000) | Unfavorable |
| Supplies Expense | \$30,000 | \$28,000 | \$2,000 | Favorable |
| Rent Expense | \$48,000 | \$48,000 | \$0 | N/A |
| **Operating Income** | **\$122,000** | **\$134,000** | **\$12,000** | **Favorable** |

Sloth Security beat its operating income budget by \$12,000. Revenue came in \$25,000 over plan because of a new corporate client signed in the third quarter. Labor ran \$15,000 over budget because of the overtime needed to serve that client. The two variances are linked, so management should judge them together: the new client added \$10,000 of income after its labor cost.

A good variance explanation always gives both the direction of the change and a plausible cause. "Revenue went up" is not an explanation; "revenue went up because of a new client" is. Focus on variances that are **material** in both dollar and percentage terms. A \$500 variance on a \$2,000,000 line item rarely deserves a paragraph.

```drawing
id: FIG-BAR-00006
# The new client explains $10,000 of the $12,000
text: Sloth Security's operating income, from the budget of $122,000 to the actual $134,000. Revenue from the new client adds $25,000, the overtime to serve it takes off $15,000, and lower supplies add $2,000.
bridge h=400 min=100000 $
- (start) Budget | 122000
- New client's // revenue | +25000
- Overtime // to serve it | -15000
- Supplies | +2000
- (total) Actual | 134000
small The columns start at $100,000.
[phone]
bridge h=400 min=100 $
- (start) Budget | 122
- New client | +10
- Supplies | +2
- (total) Actual | 134
small In thousands. The columns start at $100,000.
```

<MultipleChoice id="MCQ-BAR-00016">

Polar Inc. investigates any budget variance that exceeds both 5% of the budgeted amount and \$20,000. Its Year 2 results were:

| Line item | Budget | Actual |
|---|---:|---:|
| Sales revenue | \$4,000,000 | \$3,970,000 |
| Cost of goods sold | 2,400,000 | 2,425,000 |
| Marketing expense | 300,000 | 335,000 |
| Office supplies expense | 12,000 | 18,000 |

Which line item's variance should Polar investigate?

- Sales revenue
  > The \$30,000 unfavorable variance passes the dollar test but is only 0.75% of the \$4,000,000 budget, so it fails the percentage test.
- Cost of goods sold
  > The \$25,000 unfavorable variance passes the dollar test but is only about 1% of budget, so it fails the percentage test.
- [o] Marketing expense
  > The \$35,000 unfavorable variance is more than \$20,000 and about 11.7% of the \$300,000 budget, so it passes both tests.
- Office supplies expense
  > The \$6,000 unfavorable variance is 50% of budget but far below \$20,000. A large percentage on a small line item is not material in dollars.

Polar's policy requires a variance to be material on both measures. Sales revenue (\$30,000, 0.75%) and cost of goods sold (\$25,000, 1.04%) pass only the dollar test, and office supplies (\$6,000, 50%) passes only the percentage test. Marketing expense, \$35,000 over a \$300,000 budget (11.7%), passes both, so it is the one to explain, with its direction and a likely cause, such as a campaign launched earlier than planned.

```drawing
id: FIG-BAR-00460
# Only marketing passes both of Polar's tests
text: A table. Sales revenue, Over $20,000?: $30,000, yes; Over 5%?: 0.75%, no. Cost of goods sold, Over $20,000?: $25,000, yes; Over 5%?: 1.04%, no. Marketing expense, Over $20,000?: $35,000, yes; Over 5%?: 11.7%, yes. Office supplies, Over $20,000?: $6,000, no; Over 5%?: 50%, yes.
table Variance | Over $20,000? | Over 5%?
- Sales revenue | $30,000, yes | 0.75%, no
- Cost of goods sold | $25,000, yes | 1.04%, no
- Marketing expense | __$35,000, yes__ | __11.7%, yes__
- Office supplies | $6,000, no | 50%, yes
[phone]
table Variance | Over $20,000? | Over 5%?
- Sales | Yes | No
- Cost of goods sold | Yes | No
- Marketing | __Yes__ | __Yes__
- Supplies | No | Yes
```

</MultipleChoice>

---

## Impact of Transactions on Financial Statements {/* #impact-of-transactions-on-financial-statements */}

<Picture name="ripples" />

The exam often describes a transaction and asks how it affects the statements, the notes, or a ratio. A simple routine works for any transaction:

1. **Which accounts are affected?** (assets, liabilities, equity, revenue, expense)
2. **In which direction?** (increase or decrease)
3. **What is the effect on each statement?** (balance sheet, income statement, cash flows)
4. **What must the notes disclose?** (for example, debt terms, contingencies, related parties, subsequent events)

**Example: Bear Co. Issues Bonds at a Discount**

Bear Co. issues \$500,000 of 5-year bonds at 97, receiving \$485,000. The \$15,000 discount is amortized to interest expense over the bond term using the effective interest method.

```journal
Dr. Cash[a] 485,000
Dr. Discount on Bonds Payable[cl] 15,000
    Cr. Bonds Payable[l] 500,000
```

| Financial Statement | Effect |
|---|---|
| **Balance Sheet** | Cash increases \$485,000. Bonds payable are reported at \$500,000 less the \$15,000 unamortized discount, a carrying amount of \$485,000. |
| **Income Statement** | Interest expense each period equals the cash coupon plus the discount amortization. |
| **Statement of Cash Flows** | The \$485,000 proceeds are a financing inflow. Interest paid is an operating outflow, and under the indirect method the discount amortization is added back to net income as a noncash expense. |
| **Notes** | The face amount, stated and effective interest rates, maturity, and any covenants. |

The ratios move as well. Debt-to-equity and debt-to-assets rise because liabilities increase with no change in equity. The current ratio improves because cash rises while the bonds are a long-term liability. Over the bond term, the higher interest expense lowers net income and times interest earned.

:::tip[Exam Tip]

A transaction that changes current assets and current liabilities by the **same amount** leaves working capital unchanged but still moves the current ratio, unless the ratio is exactly 1.0. Suppose Polar Inc. (current ratio 1.60, from \$240,000 ÷ \$150,000) pays \$50,000 of accounts payable in cash. The ratio rises to \$190,000 ÷ \$100,000 = 1.90, while working capital stays at \$90,000. When the current ratio is below 1.0, the same payment lowers it. The [Risk Management](../business-analysis-prospective/risk-management.md) chapter applies this approach to proposed transactions.

:::

<MultipleChoice id="MCQ-BAR-00017">

Bear Co. has current assets of \$400,000, of which \$240,000 is cash, short-term investments, and net receivables, and current liabilities of \$200,000. Bear then buys \$50,000 of inventory on account. What is the effect of the purchase on Bear's current ratio and quick ratio, respectively?

- [o] Decrease; decrease
  > The current ratio falls from 2.0 to 1.8 (\$450,000 ÷ \$250,000), because adding the same amount to both sides pulls a ratio above 1.0 toward 1.0. The quick ratio falls from 1.2 to 0.96 (\$240,000 ÷ \$250,000), because the payable adds to the denominator while inventory stays out of the numerator.
- Decrease; no effect
  > The current ratio is right, but the quick ratio changes too. Inventory is left out of the quick ratio's numerator, yet the new account payable is a current liability and enlarges its denominator.
- No effect; decrease
  > Equal increases in current assets and current liabilities leave working capital unchanged, not the current ratio. A ratio stays the same only if it is exactly 1.0 to begin with.
- Increase; no effect
  > This counts the new inventory but not the account payable that came with it. Both sides of the current ratio rise by \$50,000, and the payable also lowers the quick ratio.

Before the purchase, the current ratio is \$400,000 ÷ \$200,000 = 2.0 and the quick ratio is \$240,000 ÷ \$200,000 = 1.2. The purchase adds \$50,000 to inventory and to accounts payable, so the current ratio becomes \$450,000 ÷ \$250,000 = 1.8 and the quick ratio \$240,000 ÷ \$250,000 = 0.96. Working capital stays at \$200,000. When a ratio is above 1.0, an equal increase in its numerator and denominator lowers it, and any new current liability that brings no quick asset with it lowers the quick ratio.

```drawing
id: FIG-BAR-00461
# The same $50,000 on both sides pulls the ratio down
text: A table. Current assets, Before: $400,000; After: $450,000. Quick assets, Before: 240,000; After: 240,000. Current liabilities, Before: 200,000; After: 250,000. Current ratio, Before: 2.0; After: 1.8. Quick ratio, Before: 1.2; After: 0.96.
table | Before | After
- Current assets | $400,000 | $450,000
- Quick assets | 240,000 | 240,000
- Current liabilities | 200,000 | 250,000
- Current ratio | 2.0 | __1.8__
- Quick ratio | 1.2 | __0.96__
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00018">

Bear Co. issued bonds at a discount and amortizes the discount to interest expense using the effective interest method. Bear prepares its statement of cash flows using the indirect method. How should Bear report the year's discount amortization in its statement of cash flows?

- As a financing outflow, with principal repayments
  > Amortizing the discount involves no cash. The bond principal is paid at maturity, and only then is there a financing outflow.
- As an operating outflow, with the interest paid
  > Interest paid is the cash coupon. The amortization is the part of interest expense that is not paid in cash during the year.
- As a deduction from net income in operating activities
  > A deduction is the treatment for amortizing a premium, which makes interest expense smaller than the cash paid. A discount makes interest expense larger.
- [o] As an addition to net income in operating activities
  > Amortization increases interest expense, and so lowers net income, without using cash. The indirect method adds it back, as it does depreciation.

Interest expense on bonds issued at a discount equals the cash coupon plus the discount amortization. Net income reflects the full expense, but only the coupon is paid in cash, so the indirect method adds the amortization back to net income in operating activities. The bond proceeds were a financing inflow when the bonds were issued, and the face amount will be a financing outflow when it is repaid.

</MultipleChoice>

### Testing a Transaction Against Loan Covenants {/* #testing-a-transaction-against-loan-covenants */}

<Picture name="covenant-tripwire" />

A **loan covenant** is a promise to a lender, often to keep a ratio above or below a limit. Breaking it can let the lender demand its money at once, and a long-term loan that the lender can call usually becomes a [current liability](../../far/financial-statement-presentation/balance-sheet.md#current-liabilities). So before year-end, companies look for transactions that will keep their ratios within the limits. Work out every ratio before the transaction, change every account that it touches, and test **every** covenant, because a transaction can fix one and break another.

Grizzly Kayaks Inc. expects to have these amounts on December 31:

| | Amount |
|---|---:|
| Current assets (cash \$200,000, receivables \$500,000, inventory \$700,000) | \$1,400,000 |
| Current liabilities (accounts payable \$500,000, line of credit \$500,000) | \$1,000,000 |
| Bank loan due later | \$900,000 |
| Equity | \$1,100,000 |

It promised its bank a current ratio of at least 1.50 and a debt-to-equity ratio, counting all of its liabilities, of at most 1.80. It is heading for a current ratio of 1.40 and a debt-to-equity ratio of 1.73 (\$1,900,000 ÷ \$1,100,000), so it will break the first promise. It looks at four transactions, each on its own and before income taxes:

| Transaction | Current ratio | Debt-to-equity | Meets both? |
|---|---:|---:|---|
| Pay \$150,000 of accounts payable early | 1.47 | 1.59 | No |
| Borrow \$200,000, due in two years | 1.60 | 1.91 | No |
| Sell \$300,000 of receivables for \$285,000 | 1.39 | 1.75 | No |
| Replace the line of credit with a five-year loan | 2.33 | 1.73 | **Yes** |

- **Paying suppliers** takes \$150,000 off both current assets and current liabilities. The ratio rises, because it is above 1.0, but not by enough. To reach 1.50, Grizzly Kayaks would have to pay \$200,000, which is all of its cash.
- **Borrowing** adds cash and no current liability, so it fixes the first ratio. But it adds to debt and not to equity, and it breaks the second one. Even \$100,000, the smallest loan that gets the current ratio to 1.50, takes debt-to-equity to 1.82.
- **Selling receivables** replaces one current asset with a smaller one. The \$15,000 loss lowers equity too, so both ratios get worse:

```journal
Dr. Cash[a] 285,000
Dr. Loss on Sale of Receivables[lo] 15,000
    Cr. Accounts Receivable[a] 300,000
```

- **Refinancing** brings in no money and leaves total debt at \$1,900,000. It only moves the due dates. Grizzly Kayaks will repay \$100,000 of the new loan each year, so the next \$100,000 stays current, and current liabilities fall to \$600,000, not to \$500,000.

```drawing
id: FIG-BAR-01492
# The next payment on the new loan is still current
text: Grizzly Kayaks Inc.'s accounts payable and what it owes on its line of credit, $500,000 each. Before the refinancing, all $1,000,000 is current. Afterward, accounts payable and the next $100,000 of the new loan are current, $600,000 in all, and $400,000 is long-term.
slide: bar/1.5/refi/2
stack max=1000000 Current liabilities before: $1,000,000
- gray 500000 $500,000 ;; Accounts payable
- gray 500000 $500,000 ;; Line of credit
stack max=1000000 After: $600,000
- gray 500000 $500,000 ;; Accounts payable
- dark 100000 $100,000
- (hatch) 400000 $400,000 ;; Long-term
```

The transactions reach the other statements as well. Paying suppliers is an operating cash outflow. The cash from the two-year loan is a financing inflow, and its interest lowers income later. The sale of receivables puts a loss on the income statement and, for ordinary trade receivables, an operating inflow on the statement of cash flows. When one loan pays off another, both the borrowing and the repayment are financing cash flows.

A ratio that is fixed is not always a problem that is solved. A year earlier, Grizzly Kayaks had current assets of \$1,080,000, current liabilities of \$600,000, and a ratio of 1.80. Since then, it has added \$300,000 of inventory and borrowed \$300,000 on its line of credit, which alone takes the ratio to 1.53 (\$1,380,000 ÷ \$900,000). The refinancing gives the company more time to pay, but the unsold kayaks are still there. An analyst who sees a ratio jump just before year-end should ask which transaction did it, and whether anything else changed.

### Events Reported Only in the Notes {/* #events-reported-only-in-the-notes */}

<Picture name="notes" />

Step 4 of the routine matters because some events change no amount in the statements and appear only in the notes, where a ratio computed from the statements will never find them. Two rules decide most cases. Under ASC 450, a loss contingency is accrued when the loss is probable and can be reasonably estimated, disclosed without accrual when it is reasonably possible, and generally not reported when it is remote. Under ASC 855, an event after the balance sheet date but before the statements are issued (or available to be issued) is **recognized** if it gives evidence about a condition that existed at the balance sheet date, such as a customer's bankruptcy that follows a financial decline already under way at year-end. It is **disclosed but not recognized** if the condition arose after that date, such as a fire, a bond issue, or an acquisition.

| Item | Reporting |
|---|---|
| Loss contingency, probable and reasonably estimable | Accrued, and disclosed |
| Loss contingency, reasonably possible | Disclosed only |
| Subsequent event, condition existed at the balance sheet date | Recognized in the statements |
| Subsequent event, condition arose after the balance sheet date | Disclosed only, when needed to keep the statements from being misleading |

Bear Co.'s year ends December 31. On February 10, before its statements are issued, a flood destroys a warehouse holding \$300,000 of inventory. The flood came after year-end, so the December 31 balance sheet still shows the warehouse and the inventory, and Bear discloses the nature of the event and an estimate of the loss. An analyst who computes Bear's current ratio from that balance sheet should read the note: unless insurance covers the loss, \$300,000 of those current assets no longer exists.

<MultipleChoice id="MCQ-BAR-00019">

Polar Inc.'s financial statements for the year ended December 31, Year 2, will be issued in March, Year 3. Which of the following should Polar disclose in the notes to its Year 2 statements without recognizing it in them?

- [o] A February bond issue to finance a new plant
  > The bonds were issued after the balance sheet date, so they are a condition that arose after year-end. Polar discloses the issue but records nothing in its Year 2 statements.
- A Year 2 lawsuit loss judged probable, estimated at \$200,000
  > A loss contingency that is probable and can be reasonably estimated is accrued as a liability and a loss in Year 2, not just disclosed.
- A customer's January bankruptcy after years of losses
  > The customer's financial decline was under way at year-end, so the bankruptcy is evidence about a condition at the balance sheet date. Polar adjusts its Year 2 allowance for credit losses.
- Inventory damaged in a December fire, found in January
  > The damage happened before year-end. Finding it in January gives evidence about the inventory's condition at the balance sheet date, so Polar writes the inventory down in Year 2.

Events after the balance sheet date are recognized when they give evidence about conditions that existed at that date and are disclosed only when the conditions arose afterward. The customer's bankruptcy and the December fire both reflect conditions at December 31, Year 2, and the probable, estimable lawsuit loss is accrued under ASC 450. Only the February bond issue, a new condition, is a nonrecognized subsequent event that Polar discloses without changing the Year 2 amounts.

```drawing
id: FIG-BAR-00463
# Did the condition exist on December 31?
text: A timeline. A fire in December and a customer's long decline come before the balance sheet date of December 31, Year 2, so Polar recognizes their effects. The bond issue in February, Year 3, is a new condition after that date and before the statements are issued in March, so Polar only discloses it.
timeline 0..6
- 0.8 Fire in December
- 2.4 ^ w=420 December 31, Year 2
- 4 w=420 February bond issue ;; __Disclosed only__
- 5.6 ^ w=420 Statements issued
- span gray 0..2.4 Recognized
- span green 2.4..5.6 New conditions
```

</MultipleChoice>

---

## Data Analytics in Financial Statement Analysis {/* #data-analytics-in-financial-statement-analysis */}

Analysts now work with far more data than a set of statements. The BAR blueprint expects you to know what data an analysis needs, where it comes from, and how to read the outputs of analytic tools.

### Data Attributes and Sources {/* #data-attributes-and-sources */}

Before you analyze anything, decide what data you need and check that it is complete and accurate. Three attributes describe the data:

| Attribute | Description | Example |
|---|---|---|
| **Structure** | How the data is organized (tables, hierarchies, time series) | Monthly revenue by product line |
| **Format** | Data types and encoding (numeric, text, date) | Currency values in USD, dates in YYYY-MM-DD |
| **Source** | Where the data comes from (ERP system, general ledger, external feeds) | General ledger trial balance export |

<Picture name="exhibits" />

The financial statements and notes are themselves a key source. Segment disclosures break results down by reportable segment, including the significant segment expenses that public entities have disclosed since ASU 2023-07 (see [Public Company Reporting Topics](../technical-accounting-combinations-and-reporting/public-company-reporting-topics.md)). For public business entities, a new note on expense disaggregation (ASU 2024-03) will show how much of each relevant expense caption is inventory purchases, employee compensation, depreciation, and intangible asset amortization, and will disclose total selling expenses. That note first applies to annual periods beginning after December 15, 2026, and is eligible for testing starting January 1, 2027.

### Analytical Outputs {/* #analytical-outputs */}

Analytic tools produce three broad kinds of output:

| Output | Examples | What it helps you see |
|---|---|---|
| **Reports** | Variance reports, aging schedules | Where results departed from plan; which receivables are at risk |
| **Visualizations** | Trend line charts, scatter plots | Trends over time; correlations between two variables |
| **Statistical models** | Regression analysis, anomaly detection | How a cost or revenue responds to a driver; unusual transactions |

Analytics supports judgment; it does not replace it. A trend chart may show that revenue spikes every December. The analyst still has to decide whether that is normal seasonality, channel stuffing (pushing extra goods to distributors before year-end), or a one-time event. Likewise, a scatter plot showing that sales rise with advertising spending shows a correlation, not proof that one causes the other. The statistics that measure how strong a relationship is (the correlation coefficient and $R^2$) are explained with regression in [Budgeting, Forecasting, and Projection](../business-analysis-prospective/budgeting-forecasting-and-projection.md).

<MultipleChoice id="MCQ-BAR-00020">

Polar Inc.'s analyst plots monthly advertising spending against monthly sales for the last 36 months. The scatter plot shows that months with more advertising tended to have higher sales. Which of the following conclusions does the plot support?

- [o] The two tend to move together
  > A scatter plot shows correlation: how closely two variables move together. That is all this one establishes.
- Advertising spending causes higher sales
  > Correlation is not proof of cause. Both could rise in busy seasons, for example, if Polar advertises more when demand is already high.
- Cutting advertising would reduce sales
  > This predicts the effect of a change in advertising, which requires a causal link the plot does not establish.
- Higher sales cause Polar to advertise more
  > This reverses the direction of cause, but it is still a causal claim. The plot shows only that the two move together, not which drives the other.

Analytics supports judgment; it does not replace it. A scatter plot can show that two variables move together, and a statistic such as the correlation coefficient can measure how closely, but neither shows that one causes the other. Before concluding that advertising drives sales, Polar's analyst would look for other explanations, such as seasonality, and for further evidence.

```drawing
id: FIG-BAR-00464
# The dots rise together, but they cannot say why
text: A scatter plot with a dot for each month and no amounts. Months with more advertising tend to have higher sales, though the dots do not lie on a line.
chart h=460 x=0..10 y=0..10:20 xt="1.2 Less advertising, 8.6 More advertising"
- dot green 0.8,2.2
- dot green 1.5,3.4
- dot green 2,2.1
- dot green 2.7,4.3
- dot green 3.1,3
- dot green 3.8,4.9
- dot green 4.3,3.9
- dot green 4.8,5.8
- dot green 5.4,4.6
- dot green 5.9,6.6
- dot green 6.4,5.5
- dot green 7,7.3
- dot green 7.5,6.2
- dot green 8.1,8.3
- dot green 8.8,7.1
- dot green 9.4,8.9
small Each dot is a month. The higher it is, the higher the sales.
[phone]
chart h=480 x=0..10 y=0..10:20 xt="1.8 Less, 8.2 More"
- dot green 0.8,2.2
- dot green 1.5,3.4
- dot green 2,2.1
- dot green 2.7,4.3
- dot green 3.1,3
- dot green 3.8,4.9
- dot green 4.3,3.9
- dot green 4.8,5.8
- dot green 5.4,4.6
- dot green 5.9,6.6
- dot green 6.4,5.5
- dot green 7,7.3
- dot green 7.5,6.2
- dot green 8.1,8.3
- dot green 8.8,7.1
- dot green 9.4,8.9
small Advertising runs across. Each dot is a month, and the higher it is, the higher the sales.
```

</MultipleChoice>

#### Reading a Dashboard Without Being Misled {/* #reading-a-dashboard-without-being-misled */}

<Picture name="dashboard-inspector" />

A dashboard puts many charts on one screen, and each one can be accurate and still give the wrong idea. Four habits help.

**Look at where the scale starts.** Bear Co. delivered 99% of its orders on time in the spring, 97% in the summer, and 95% in the fall. On an axis that starts at 94%, the bars seem to collapse. On one that starts at zero, they hardly move.

```drawing
id: FIG-BAR-01493
# The same three numbers on two scales
text: Bear Co.'s on-time deliveries of 99%, 97%, and 95%, drawn twice. On a scale that starts at 94%, the third bar is a fifth as tall as the first. On a scale that starts at 0%, the three bars are almost the same height.
slide: bar/1.9/axis
svg h=560
<text x="385" y="540" text-anchor="middle" font-weight="500">Starts at 94%</text>
<g><column x="100" y="90" width="150" height="390" class="gray" /><column x="310" y="246" width="150" height="234" class="gray" /><column x="520" y="402" width="150" height="78" class="green" /><path d="M60 480H710" stroke="var(--text)" stroke-width="3" /></g>
<text x="175" y="72" text-anchor="middle">99%</text><text x="385" y="228" text-anchor="middle">97%</text><text x="595" y="384" text-anchor="middle">95%</text>
<text x="1165" y="540" text-anchor="middle" font-weight="500">Starts at 0%</text>
<g><column x="880" y="90" width="150" height="390" class="gray" /><column x="1090" y="98" width="150" height="382" class="gray" /><column x="1300" y="106" width="150" height="374" class="green" /><path d="M840 480H1490" stroke="var(--text)" stroke-width="3" /></g>
<text x="955" y="72" text-anchor="middle">99%</text><text x="1165" y="80" text-anchor="middle">97%</text><text x="1375" y="88" text-anchor="middle">95%</text>
[phone]
svg h=420
<text x="190" y="400" text-anchor="middle" font-weight="500">Starts at 94%</text>
<g><column x="40" y="60" width="90" height="270" class="gray" /><column x="150" y="168" width="90" height="162" class="gray" /><column x="260" y="276" width="90" height="54" class="green" /><path d="M20 330H370" stroke="var(--text)" stroke-width="3" /></g>
<text x="85" y="44" text-anchor="middle">99%</text><text x="195" y="152" text-anchor="middle">97%</text><text x="305" y="260" text-anchor="middle">95%</text>
<text x="610" y="400" text-anchor="middle" font-weight="500">Starts at 0%</text>
<g><column x="460" y="60" width="90" height="270" class="gray" /><column x="570" y="66" width="90" height="264" class="gray" /><column x="680" y="71" width="90" height="259" class="green" /><path d="M440 330H790" stroke="var(--text)" stroke-width="3" /></g>
<text x="505" y="44" text-anchor="middle">99%</text><text x="615" y="50" text-anchor="middle">97%</text><text x="725" y="55" text-anchor="middle">95%</text>
```

Neither picture says whether the change matters. Out of 1,000 deliveries, 10 were late in the spring and 50 in the fall, five times as many. So the first chart makes the change look too big, and the second makes it look too small.

**Ask what else could explain a jump.** Bear sells headphones to stores, and its monthly sales went from \$98,000 in November to \$148,000 in December. Start with the same month a year earlier: if sales rose by about half then too, the likely reason is the season. To rule out the other two, look at January's returns and at the payment terms, since stores that were pushed to take extra goods send some back or get unusually long to pay, and look for one very large invoice, which could be an order that will not come again.

**Ask what else could move both lines.** When sales rise with advertising, a third thing may move both. Polar Inc. sells more ice cream in summer, and summer is also when it advertises most. Or the cause may run the other way, if Polar sets its advertising budget as a percentage of its sales. To find out, Polar could advertise more in one city and not in another, and compare the two.

**Find out what an outlier is before you remove it.** An **outlier** is a value far from the rest, and it can pull an average with it. If 99 invoices are for \$4,800 each and one is for \$480,000, the average is \$9,552, almost twice the typical invoice. The large one may be a mistake, such as two extra zeros, which should be corrected. It may also be real: the year's biggest order, or a fraud. Then it stays in the data, and the analyst explains it. Deleting it to get a tidier chart could remove the most important thing in it.

### Checking Data Before the Analysis {/* #checking-data-before-the-analysis */}

<Picture name="notes-check" />

An analysis is only as good as its data, so before working with an extract from a system, the analyst tests two things. **Completeness** means every record that should be there is there, once: no invoices dropped by a filter or a cutoff, and none counted twice. **Accuracy** means the values in each record are right: the amounts, dates, customers, and codes match what happened.

Completeness is tested against something outside the extract. The analyst agrees the extract's record count and dollar total to an independent control total, such as the general ledger account it should support, looks for gaps in document numbers, and searches for duplicates. Accuracy is tested record by record: by comparing a sample of records with source documents, recomputing amounts, and running format and range checks that flag, for example, dates outside the period or negative quantities. A test that starts from the records in the extract can show that they are right, but it cannot find records that are missing.

<Picture name="missing-invoice" />

Bear Co.'s analyst extracts all of its 20X3 sales invoices from the billing system to analyze sales by customer. The extract totals \$9,850,000, but the sales account in the general ledger shows \$9,910,000. Before going further, the analyst traces the \$60,000 difference: a gap in the invoice numbers shows that the extract stopped a day early and missed the invoices of December 31. Analyzed as it was, the extract would have understated sales to every customer billed that day.

<MultipleChoice id="MCQ-BAR-00021">

Polar Inc.'s analyst extracts all of Polar's Year 2 sales invoices from its billing system to analyze sales by region. Which of the following procedures best tests whether the extract is complete?

- [o] Agree the extract's total to the ledger's sales account
  > The sales account is an independent control total for the same invoices. If any were left out of the extract, its total would fall short of the ledger's.
- Check that every invoice date falls within Year 2
  > A range check finds records that do not belong in the extract, such as invoices from another year, and errors in dates. It cannot find invoices that are missing.
- Compare a sample of extracted invoices with shipping records
  > This tests whether invoices in the extract are real and accurate. It starts from records already in the extract, so it cannot find invoices that were left out.
- Recompute each invoice's total from quantity and price
  > Recomputing tests the accuracy of each record's amount. It says nothing about invoices that never reached the extract.

Completeness is tested against a source outside the extract: a control total, a record count, or a numbered sequence. Agreeing the extract's total to the general ledger sales account shows whether the extract holds all of the year's invoices. The other three procedures test the accuracy or validity of records already in the extract, which cannot reveal records that are missing.

```drawing
id: FIG-BAR-00465
# Only the ledger can show what the extract is missing
text: Two bars, with no amounts. The ledger's sales account holds all of the year's invoices. The extract is a little shorter, and the gap is the missing invoices. Tests of the invoices in the extract cannot see that gap.
stack max=100 The ledger's sales account
- gray 100 Every invoice of Year 2
stack max=100 The extract
- gray 86 The invoices that the other tests check
- (hatch) 14 Missing
```

</MultipleChoice>

---

## Common Pitfalls {/* #common-pitfalls */}

:::caution[Common Pitfalls]

- **Mixing up turnover formulas.** Receivables turnover uses *net credit sales*, not total revenue. Inventory turnover uses *COGS*, not revenue.
- **Forgetting to average.** ROA, ROE, and turnover ratios use average balances when beginning and ending amounts are both given.
- **Ignoring leverage.** A rising ROE may come from more debt rather than better operations. Decompose it with DuPont before you call it an improvement.
- **Mislabeling variances.** Favorable means favorable to *income*. Higher revenue is favorable; higher expense is unfavorable.
- **Comparing ratios built on different accounting.** A LIFO company's inventory turnover and current ratio are not directly comparable with a FIFO company's, and year-end window dressing (such as paying down payables just before the balance sheet date) can flatter liquidity ratios.
- **Stopping at the face of the statements.** Transaction questions often ask about the notes or about a ratio, not only the balance sheet and income statement.
- **Skipping the reasonableness check.** If a current ratio comes out at 15.0, recheck the inputs before you move on.

:::

---

## Summary {/* #summary */}

| Topic | Key rule or formula | What the exam tests |
|---|---|---|
| **Horizontal and vertical analysis** | Dollar change = Current - Prior; % change divides by the **earlier year**; common-size divides income statement lines by net sales and balance sheet lines by total assets | Spotting lines that are material in both dollars and percent, and normalizing size differences across companies |
| **Liquidity and activity** | Current ratio = CA ÷ CL; Quick ratio excludes inventory and prepaids; AR turnover = Net credit sales ÷ Avg. AR; Inventory turnover = COGS ÷ Avg. inventory | Tracing how a single transaction (buyback, borrowing, inventory write-down) moves a ratio up or down |
| **DuPont ROE decomposition** | 3-step: Net profit margin × Asset turnover × Equity multiplier; 5-step splits margin into tax burden, interest burden, and EBIT margin | Explaining *why* ROE changed (operations vs. asset efficiency vs. financial leverage) |
| **ROI and residual income** | ROI = Operating income ÷ Avg. operating assets; RI = Operating income - (Required return × Avg. operating assets) | Why a high-ROI division might reject a profitable project under ROI that it would accept under RI |
| **Method comparability and data checks** | Convert LIFO to FIFO using the LIFO reserve; reconcile data extracts to general ledger control totals | Adjusting ratios before benchmarking rivals, and checking extract completeness and accuracy |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00022">

Panda Industries' common-size balance sheet at December 31, Year 2, shows current assets equal to 40% of total assets, current liabilities equal to 20%, and total liabilities equal to 60%. What were Panda's current ratio and debt-to-equity ratio at that date, respectively?

- 0.50; 1.50
  > This divides current liabilities by current assets, which inverts the current ratio. The current ratio puts current assets over current liabilities.
- 2.00; 0.60
  > This is the debt-to-assets ratio, total liabilities over total assets. Debt-to-equity divides total liabilities by stockholders' equity, which is 40% of total assets.
- 2.00; 0.67
  > This divides stockholders' equity by total liabilities, which inverts the debt-to-equity ratio. Liabilities go in the numerator.
- [o] 2.00; 1.50
  > Current assets of 40% over current liabilities of 20% give 2.00, and total liabilities of 60% over equity of 40% (100% - 60%) give 1.50.

Every line of a common-size balance sheet is a percentage of the same base, total assets, so ratios between lines can be computed from the percentages alone. The current ratio is 40% ÷ 20% = 2.00. Stockholders' equity is 100% - 60% = 40% of total assets, so debt-to-equity is 60% ÷ 40% = 1.50, and the equity multiplier is 100% ÷ 40% = 2.5.

```drawing
id: FIG-BAR-00466
# Both ratios can be read off the percentages
text: Bars to compare. Assets: 40% (current) and 60% (all other). Liabilities and equity: 20% (current), 40% (other liabilities) and 40% (equity).
stack max=100 Assets
- green 40 40% ;; Current
- gray 60 60% ;; All other
stack max=100 Liabilities and equity
- dark 20 20% ;; Current
- dark 40 40% ;; Other liabilities
- gray 40 40% ;; Equity
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00023">

Cub Entertainment's days sales outstanding rose from 30 days in Year 1 to 42 days in Year 2, while its credit sales were about the same in both years. Which of the following most likely explains the increase?

- More of Cub's sales were made for cash
  > Cash sales never pass through receivables, and credit sales did not change, so a shift toward cash sales cannot lengthen the time it takes to collect credit sales.
- [o] Customers paid their invoices more slowly
  > With credit sales unchanged, a longer collection period means average receivables grew, which is what happens when customers take longer to pay.
- Cub tightened the credit standards for new customers
  > Tighter credit standards screen out slow payers, which shortens the collection period rather than lengthening it.
- A lockbox system sped up the collection of payments
  > A lockbox gets customers' payments into the bank faster, which lowers receivables and days sales outstanding.

Days sales outstanding is 365 divided by receivables turnover, and turnover is net credit sales divided by average receivables. With credit sales flat, a rise from 30 to 42 days means average receivables grew by 40%: customers are paying more slowly. An analyst would next look at the aging schedule and ask whether the allowance for credit losses has kept pace.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00024">

Grizzly Inc. had total liabilities of \$600,000 and total stockholders' equity of \$400,000. It then declared and paid a cash dividend of \$50,000. What is Grizzly's debt-to-equity ratio after the dividend?

- 1.38
  > This reduces liabilities by the \$50,000 paid and leaves equity unchanged. The payment settles the payable that the declaration created, so liabilities end where they began, and the dividend reduces retained earnings.
- 1.50
  > This is the ratio before the dividend. A cash dividend reduces retained earnings, so equity falls to \$350,000.
- [o] 1.71
  > Liabilities stay at \$600,000, and equity falls to \$350,000, so the ratio is \$600,000 ÷ \$350,000.
- 1.86
  > This records the declaration but not the payment, adding a \$50,000 dividend payable to liabilities. Grizzly has also paid the dividend, which settles the payable.

Declaring the dividend debits retained earnings and credits dividends payable; paying it debits dividends payable and credits cash. Together, the two entries reduce cash and stockholders' equity by \$50,000 and leave liabilities unchanged. Debt-to-equity rises from 1.50 to \$600,000 ÷ \$350,000 = 1.71, and debt-to-assets from 0.60 to \$600,000 ÷ \$950,000 = 0.63.

```drawing
id: FIG-BAR-00468
# The dividend comes out of equity alone
text: Bars to compare. Before: $600,000 ÷ $400,000 is 1.50: $600,000 (liabilities) and $400,000 (equity). After: $600,000 ÷ $350,000 is 1.71: $600,000 (liabilities), $350,000 (equity) and $50,000 (dividend).
stack max=1000000 Before: $600,000 ÷ $400,000 is 1.50
- dark 600000 $600,000 ;; Liabilities
- gray 400000 $400,000 ;; Equity
stack max=1000000 After: $600,000 ÷ $350,000 is 1.71
- dark 600000 $600,000 ;; Liabilities
- gray 350000 $350,000 ;; Equity
- (hatch) 50000 $50,000 ;; Dividend
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00025">

Bear Co. used \$200,000 of cash to buy back shares of its own common stock, which it holds as treasury stock. Its net income, revenue, and total liabilities did not change. What is the effect of the repurchase on Bear's return on average equity and its debt-to-equity ratio, respectively?

- [o] Increase; increase
  > The repurchase reduces equity. The same net income over less equity raises ROE, and the same liabilities over less equity raise debt-to-equity.
- Increase; no effect
  > Liabilities did not change, but equity is the ratio's denominator, and the repurchase reduced it, so debt-to-equity rises.
- No effect; increase
  > Net income did not change, but average equity fell, so the same income is a larger return on the owners' investment.
- Decrease; no effect
  > Paying cash to shareholders does not reduce net income, and the smaller equity raises ROE rather than lowering it. Debt-to-equity also rises as equity falls.

Treasury stock is a reduction of stockholders' equity, so the repurchase lowers both cash and equity by \$200,000 and leaves liabilities unchanged. With net income unchanged and average equity lower, ROE rises; with liabilities unchanged and equity lower, debt-to-equity rises. In DuPont terms the net profit margin is unchanged. Asset turnover rises, but only because the cash paid out shrank total assets, and the equity multiplier rises because assets and equity fell by the same \$200,000 and equity is the smaller of the two. Neither reflects better operations: the higher ROE comes from a smaller, more leveraged balance sheet.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00026">

Sloth Security prepared the following budget for Year 2 and reported these results:

| Line item | Budget | Actual |
|---|---:|---:|
| Service revenue | \$500,000 | \$480,000 |
| Labor costs | 300,000 | 285,000 |
| Other operating expenses | 120,000 | 126,000 |

What was Sloth Security's operating income variance for Year 2?

- \$1,000 favorable
  > This treats the \$6,000 overrun in other operating expenses as favorable. Spending more than budget reduces income, so it is unfavorable.
- \$11,000 favorable
  > The amount is right, but operating income came in below budget, \$69,000 against \$80,000, so the variance is unfavorable.
- [o] \$11,000 unfavorable
  > Budgeted operating income is \$80,000 and actual is \$69,000. Revenue was \$20,000 short and other expenses \$6,000 over, partly offset by \$15,000 of labor savings.
- \$41,000 unfavorable
  > This adds the three variances as if all were unfavorable. Labor costs came in \$15,000 under budget, which increases income and offsets part of the other two.

Each variance is favorable if it raises income and unfavorable if it lowers it: service revenue \$20,000 unfavorable, labor costs \$15,000 favorable, and other operating expenses \$6,000 unfavorable, a net \$11,000 unfavorable. That matches the change in operating income, from \$80,000 budgeted (\$500,000 - \$300,000 - \$120,000) to \$69,000 actual (\$480,000 - \$285,000 - \$126,000). The lower labor cost may be linked to the lower revenue, so the two should be explained together.

```drawing
id: FIG-BAR-00470
# Lower labor costs soften the drop in revenue
text: A running total: Budget, $80,000; service revenue, minus $20,000; labor costs, plus $15,000; other expenses, minus $6,000; actual, $69,000. Operating income.
bridge h=360 min=40000 $
- (start) Budget | 80000
- Service // revenue | -20000
- Labor costs | +15000
- Other // expenses | -6000
- (total) Actual | 69000
small Operating income. The columns start at $40,000.
[phone]
table | Amount
- Budget | $80,000
- Service revenue | (20,000)
- Labor costs | 15,000
- Other expenses | (6,000)
- (total) Actual | $69,000
small Operating income. 
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00027">

Cub Entertainment has current assets of \$160,000 and current liabilities of \$200,000. It then pays \$40,000 of accounts payable in cash. What is the effect of the payment on Cub's current ratio and working capital, respectively?

- Decrease; decrease
  > The current ratio is right, but working capital does not change. Current assets and current liabilities both fall by \$40,000, so their difference stays at negative \$40,000.
- [o] Decrease; no effect
  > The current ratio falls from 0.80 to 0.75 (\$120,000 ÷ \$160,000), because an equal decrease on both sides pushes a ratio below 1.0 further down. Working capital stays at negative \$40,000.
- Increase; no effect
  > Paying a payable raises the current ratio only when the ratio is above 1.0 to begin with. Cub's ratio is 0.80, so the same payment lowers it.
- No effect; no effect
  > Equal decreases in current assets and current liabilities leave working capital unchanged, but they change the current ratio unless it is exactly 1.0.

Before the payment, the current ratio is \$160,000 ÷ \$200,000 = 0.80 and working capital is \$160,000 - \$200,000 = negative \$40,000. Paying \$40,000 of payables reduces both sides equally: the current ratio becomes \$120,000 ÷ \$160,000 = 0.75, and working capital stays at negative \$40,000. A payment that would flatter a current ratio above 1.0 makes a ratio below 1.0 look worse.

```drawing
id: FIG-BAR-00471
# Below 1.0, paying a bill makes the ratio worse
text: A table. Current assets, Before: $160,000; After: $120,000. Current liabilities, Before: 200,000; After: 160,000. Current ratio, Before: 0.80; After: 0.75. Working capital, Before: ($40,000); After: ($40,000).
table | Before | After
- Current assets | $160,000 | $120,000
- Current liabilities | 200,000 | 160,000
- Current ratio | 0.80 | __0.75__
- Working capital | ($40,000) | ($40,000)
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00028">

Grizzly Inc.'s analyst is combining sales data from two subsidiaries. One subsidiary's system records the date 03/04 as March 4, and the other's records it as April 3. Which of the following attributes of the data must the analyst reconcile before combining the two files?

- [o] Format
  > Format covers data types and encoding, including how dates are written. The dates must be converted to one format, or March 4 and April 3 will be confused.
- Source
  > The two systems are different sources, but where the data comes from is not the problem. The problem is how each system writes its dates.
- Structure
  > Structure is how the data is organized, such as tables or time series. Two files with the same layout can still write their dates differently.
- Timeliness
  > Timeliness, whether data is current enough for the analysis, is a quality the data should have, not one of the three attributes that describe it. The problem here is how the dates are encoded, not how old the data is.

Data is described by its structure (how it is organized), its format (data types and encoding), and its source (where it comes from). Writing day and month in different orders is a format difference. Unless the analyst converts both files to one date format, such as YYYY-MM-DD, sales will land in the wrong months and any trend analysis will be wrong.

</MultipleChoice>
