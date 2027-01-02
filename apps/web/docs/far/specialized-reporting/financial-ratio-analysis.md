---
uid: far-financial-ratio-analysis
description: "Liquidity, activity, solvency, and profitability ratios, with formulas, DuPont analysis, and a worked example. Free FAR chapter with practice questions."
---

# Financial Ratio Analysis

<Picture name="calculator-tape" />

A balance sheet that shows \$480,000 of current assets says little by itself. Compared with \$300,000 of current liabilities, it says the company can cover its short-term debts 1.6 times over. Financial ratios turn raw financial statement numbers into comparable measures like that one. On FAR you may be asked to choose the right ratio for a given type of analysis, calculate it, or interpret a change in it, and to compare actual results with a budget. This chapter groups the ratios the way analysts do: **liquidity** (the ability to meet short-term obligations), **activity** (how efficiently the company uses its assets), **solvency** (the ability to meet long-term obligations), and **profitability**. It then covers DuPont analysis, market-based performance metrics, a comprehensive example, and budget variances.

:::info[Exam Tip]

The exam often tests whether you use **average** or **ending** balances. When a ratio compares an income statement figure (a flow over the year) with a balance sheet figure (a balance at one date), use the average balance unless the question says otherwise. The operating cash flow ratio, days payables outstanding (DPO), and debt-to-EBITDA, as presented in this chapter, are exceptions that use ending balances.

:::

---

## Liquidity Ratios {/* #liquidity-ratios */}

Liquidity ratios measure whether a company can pay its bills as they come due.

### Current Ratio {/* #current-ratio */}

Measures a company's ability to pay its short-term liabilities with its current assets.

$$
\text{Current Ratio} = \frac{\text{Current Assets}}{\text{Current Liabilities}}
$$

A current ratio above 1.0 means the company has more current assets than current liabilities. Creditors generally prefer a higher current ratio, but an excessively high ratio may signal inefficient use of assets.

**Example (Bear Co.):** Bear Co. reports current assets of \$480,000 and current liabilities of \$300,000.

$$
\frac{\$480{,}000}{\$300{,}000} = 1.60
$$

Bear Co. has \$1.60 of current assets for every \$1.00 of current liabilities.

<Picture name="check" />

A transaction that changes current assets and current liabilities by the same amount leaves **working capital** (current assets minus current liabilities) unchanged, but it does move the ratio. Paying a current liability with cash raises a current ratio that is above 1.0 and lowers one that is below 1.0; borrowing short-term cash does the reverse. If Bear Co. pays \$60,000 of its accounts payable, its current ratio rises to \$420,000 ÷ \$240,000 = 1.75, while its working capital stays at \$180,000.

```drawing
id: FIG-FAR-00351
# The same $60,000 is a bigger part of the smaller bar
text: Two bars for Bear Co. Paying $60,000 takes current assets from $480,000 to $420,000 and current liabilities from $300,000 to $240,000. Liabilities shrink by a larger share, so the current ratio goes from 1.60 to 1.75.
slide: far/16.6/push/2
stack max=480 Current assets: $480,000
- green 420 $420,000 ;; After the payment
- (hatch) 60 $60,000 ;; Paid
stack max=480 Current liabilities: $300,000
- gray 240 $240,000 ;; After the payment
- (hatch) 60 $60,000 ;; Paid
```

<MultipleChoice id="MCQ-FAR-00846">

Panda Industries has current assets of \$750,000 and current liabilities of \$500,000. It then pays \$100,000 of accounts payable in cash. What is the effect of the payment on Panda's current ratio and its working capital, respectively?

- Decrease; decrease
  > Cash falls, but accounts payable fall by the same \$100,000. Working capital is the difference between the two, so it does not change, and the ratio rises rather than falls.
- Decrease; no effect
  > This looks only at the drop in current assets. Current liabilities fall by the same amount, and because the ratio starts above 1.0, the smaller denominator matters more: \$650,000 ÷ \$400,000 = 1.625.
- No effect; no effect
  > Equal changes leave a difference unchanged, but not a ratio. With current assets larger than current liabilities, subtracting the same amount from both raises the ratio.
- [o] Increase; no effect
  > The current ratio rises from 1.50 (\$750,000 ÷ \$500,000) to 1.625 (\$650,000 ÷ \$400,000), and working capital stays at \$250,000.

Working capital is a difference, so equal changes to both sides leave it alone: \$750,000 - \$500,000 = \$650,000 - \$400,000 = \$250,000. The current ratio is a quotient, and paying a liability with cash raises any ratio above 1.0. A company near a current ratio covenant can use this to improve the ratio at year-end, which is one reason analysts look at working capital and cash flows as well.

</MultipleChoice>

### Quick Ratio (Acid-Test Ratio) {/* #quick-ratio-acid-test-ratio */}

Measures the ability to meet short-term obligations with the **most liquid** assets. Inventory and prepaid expenses are excluded.

$$
\text{Quick Ratio} = \frac{\text{Cash} + \text{Marketable Securities} + \text{Net Accounts Receivable}}{\text{Current Liabilities}}
$$

A quick ratio below 1.0 is a warning sign that the company may struggle to cover near-term debts without selling inventory.

**Example (Polar Co.):** Cash \$50,000; marketable securities \$20,000; net accounts receivable (A/R) \$80,000; current liabilities \$200,000.

$$
\frac{\$50{,}000 + \$20{,}000 + \$80{,}000}{\$200{,}000} = 0.75
$$

Polar Co.'s quick ratio of 0.75 suggests potential short-term liquidity pressure.

<MultipleChoice id="MCQ-FAR-00847">

Grizzly Inc. reported the following at December 31, Year 2:

| Item | Amount |
|---|---:|
| Cash | \$60,000 |
| Marketable securities | 40,000 |
| Accounts receivable | 130,000 |
| Allowance for credit losses | 10,000 |
| Inventory | 180,000 |
| Prepaid expenses | 20,000 |
| Long-term investments | 50,000 |
| Current liabilities | 250,000 |

What was Grizzly's quick ratio at December 31, Year 2?

- [o] 0.88
  > Quick assets are cash (\$60,000), marketable securities (\$40,000), and receivables net of the allowance (\$120,000), \$220,000 in all, and \$220,000 ÷ \$250,000 = 0.88.
- 0.92
  > This uses gross receivables of \$130,000. The quick ratio counts net accounts receivable, the amount Grizzly expects to collect, so the allowance is subtracted.
- 0.96
  > This counts the prepaid expenses. Prepaids will be used up rather than turned into cash, so the quick ratio leaves them out along with inventory.
- 1.68
  > This is the current ratio, which includes inventory and prepaid expenses. The quick ratio keeps only cash, marketable securities, and net receivables.

The quick ratio measures whether the most liquid assets cover current liabilities: (\$60,000 + \$40,000 + \$130,000 - \$10,000) ÷ \$250,000 = \$220,000 ÷ \$250,000 = 0.88. Inventory and prepaid expenses are left out, and the long-term investments are not current assets at all. A quick ratio below 1.0 means Grizzly could not pay all its current liabilities from its quick assets alone.

</MultipleChoice>

### Operating Cash Flow Ratio {/* #operating-cash-flow-ratio */}

Shows whether operating cash flows alone can cover current liabilities.

$$
\text{Operating Cash Flow Ratio} = \frac{\text{Cash Flow from Operations}}{\text{Ending Current Liabilities}}
$$

This ratio uses **ending** current liabilities (not average) because it focuses on the ability to pay obligations that exist right now.

**Example (Grizzly Inc.):** Cash flow from operations \$270,000; ending current liabilities \$300,000.

$$
\frac{\$270{,}000}{\$300{,}000} = 0.90
$$

Grizzly Inc. generates \$0.90 of operating cash for every \$1.00 of current liabilities. The ratio is a useful complement to the current ratio because it relies on cash actually generated, not on current assets that may include slow-moving inventory.

<MultipleChoice id="MCQ-FAR-00848">

Sloth Security reported the following for Year 2:

| Item | Amount |
|---|---:|
| Net income | \$180,000 |
| Net cash provided by operating activities | 240,000 |
| Current assets, December 31, Year 2 | 420,000 |
| Current liabilities, January 1, Year 2 | 260,000 |
| Current liabilities, December 31, Year 2 | 300,000 |

What was Sloth's operating cash flow ratio for Year 2?

- 0.60
  > This uses net income. The ratio asks whether the cash that operations actually generated covers current liabilities, so it uses cash flow from operations.
- [o] 0.80
  > Cash flow from operations of \$240,000 divided by ending current liabilities of \$300,000 is 0.80.
- 0.86
  > This uses average current liabilities of \$280,000. The operating cash flow ratio is an exception to the average-balance rule: it uses ending current liabilities, the obligations that exist now.
- 1.40
  > This divides current assets by current liabilities, which is the current ratio. The operating cash flow ratio replaces current assets with the cash that operations generated.

The operating cash flow ratio is cash flow from operations divided by ending current liabilities: \$240,000 ÷ \$300,000 = 0.80. Although it compares a flow for the year with a balance, it uses the ending balance because it asks whether operations can cover the obligations outstanding now. Sloth generated \$0.80 of operating cash for every \$1.00 of current liabilities, less coverage than its current ratio of 1.40 suggests.

</MultipleChoice>

### Cash Ratio {/* #cash-ratio */}

The quick ratio still counts receivables, which turn into cash only when customers pay. The **cash ratio** is the strictest liquidity test: it asks how much of the current liabilities the company could pay today with cash and assets it could sell for cash almost at once.

$$
\text{Cash Ratio} = \frac{\text{Cash and Cash Equivalents} + \text{Marketable Securities}}{\text{Current Liabilities}}
$$

<Picture name="cash-chest" />

Receivables, inventory, and prepaid expenses all drop out of the numerator, so the cash ratio is never higher than the quick ratio. Like the current and quick ratios, it compares balances at the same date, so it uses **ending** current liabilities. Few healthy companies have a cash ratio near 1.0, because holding that much cash earns little; lenders watch it most closely for companies with slow or doubtful receivables.

**Example (Polar Co.):** Using the figures from the quick ratio example (cash \$50,000, marketable securities \$20,000, net receivables \$80,000, current liabilities \$200,000):

$$
\frac{\$50{,}000 + \$20{,}000}{\$200{,}000} = 0.35
$$

Polar Co. could pay 35% of its current liabilities from cash and securities on hand, compared with 75% once receivables are counted. The gap shows how much Polar's liquidity depends on collecting from its customers.

```drawing
id: FIG-FAR-00352
# More than half of Polar's quick assets are still owed by customers
text: A bar of Polar's $200,000 of current liabilities. Cash and securities of $70,000 cover 35% of it, which is the cash ratio. Receivables of $80,000 bring the cover to 75%, which is the quick ratio. The other $50,000 is not covered.
slide: far/16.6/liquid/4
stack max=200 Current liabilities: $200,000
- green 70 $70,000 ;; Cash and securities: // a cash ratio of 0.35
- gray 80 $80,000 ;; With net receivables: // a quick ratio of 0.75
- (hatch) 50 $50,000 ;; Not covered
```

<MultipleChoice id="MCQ-FAR-00849">

Bear Co. reported the following at December 31, Year 2:

| Item | Amount |
|---|---:|
| Cash and cash equivalents | \$90,000 |
| Marketable securities | 30,000 |
| Accounts receivable, net | 150,000 |
| Inventory | 210,000 |
| Prepaid expenses | 20,000 |
| Current liabilities, January 1, Year 2 | 260,000 |
| Current liabilities, December 31, Year 2 | 300,000 |

What was Bear's cash ratio at December 31, Year 2?

- 0.30
  > This leaves out the marketable securities. The cash ratio counts cash and cash equivalents plus marketable securities, which can be sold for cash almost at once.
- [o] 0.40
  > Cash and cash equivalents of \$90,000 plus marketable securities of \$30,000 is \$120,000, and \$120,000 ÷ \$300,000 = 0.40.
- 0.43
  > This divides by average current liabilities of \$280,000. The cash ratio compares balances at the same date, so it uses ending current liabilities.
- 0.90
  > This adds the net receivables, which gives the quick ratio. The cash ratio leaves out receivables because they become cash only when customers pay.

The cash ratio is (cash and cash equivalents + marketable securities) ÷ current liabilities: (\$90,000 + \$30,000) ÷ \$300,000 = 0.40. Receivables, inventory, and prepaid expenses are left out. Bear's quick ratio is (\$120,000 + \$150,000) ÷ \$300,000 = 0.90 and its current ratio is \$500,000 ÷ \$300,000 = 1.67, so most of Bear's liquidity depends on collecting receivables and selling inventory.

</MultipleChoice>

---

## Activity (Efficiency) Ratios {/* #activity-efficiency-ratios */}

These "turnover" ratios measure how quickly a company converts assets into cash or sales. The FAR blueprint lists accounts receivable turnover, inventory turnover, and days payables outstanding among the **liquidity** ratios, because they show how fast working capital turns into cash, so expect either label on the exam.

### Accounts Receivable Turnover {/* #accounts-receivable-turnover */}

Measures how many times, on average, receivables are collected during a period.

$$
\text{A/R Turnover} = \frac{\text{Net Credit Sales}}{\text{Average Net Accounts Receivable}}
$$

A higher number means the company collects cash faster.

**Example (Bear Co.):** Net credit sales \$1,200,000; beginning A/R \$90,000; ending A/R \$110,000.

$$
\frac{\$1{,}200{,}000}{(\$90{,}000 + \$110{,}000)/2} = \frac{\$1{,}200{,}000}{\$100{,}000} = 12.0\text{ times}
$$

### Days Sales Outstanding (DSO) {/* #days-sales-outstanding-dso */}

Average number of days to collect cash from a credit sale.

$$
\text{DSO} = \frac{365}{\text{A/R Turnover}}
$$

A lower number is better because cash is collected more quickly.

**Example (Bear Co.):** Using the A/R turnover of 12.0 computed above:

$$
\frac{365}{12.0} \approx 30.4 \text{ days}
$$

<MultipleChoice id="MCQ-FAR-00850">

Grizzly Inc. reported net sales of \$2,400,000 for Year 2, of which \$1,825,000 were on credit. Its net accounts receivable were \$140,000 at January 1, Year 2, and \$160,000 at December 31, Year 2. Using a 365-day year, what were Grizzly's days sales outstanding for Year 2?

- 22.8 days
  > This uses total net sales of \$2,400,000. Cash sales never create receivables, so receivable turnover uses net credit sales.
- 28.0 days
  > This uses beginning receivables of \$140,000. Turnover compares a year's sales with the average balance during that year.
- [o] 30.0 days
  > Average receivables are \$150,000, so turnover is \$1,825,000 ÷ \$150,000 = 12.17 times, and 365 ÷ 12.17 = 30.0 days.
- 32.0 days
  > This uses ending receivables of \$160,000. Turnover compares a year's sales with the average balance during that year, not the balance at one date.

Receivable turnover is net credit sales divided by average net receivables: \$1,825,000 ÷ ((\$140,000 + \$160,000) ÷ 2) = 12.17 times. Days sales outstanding is 365 ÷ 12.17 = 30.0 days, which can also be computed directly as \$150,000 ÷ (\$1,825,000 ÷ 365) = \$150,000 ÷ \$5,000 a day.

</MultipleChoice>

### Inventory Turnover {/* #inventory-turnover */}

How many times the company sells and replaces its inventory in a period.

$$
\text{Inventory Turnover} = \frac{\text{Cost of Goods Sold}}{\text{Average Inventory}}
$$

A higher number generally indicates strong sales and less risk of obsolete inventory.

**Example (Kodiak Partners):** Cost of goods sold (COGS) \$730,000; beginning inventory \$160,000; ending inventory \$200,000.

$$
\frac{\$730{,}000}{(\$160{,}000 + \$200{,}000)/2} = \frac{\$730{,}000}{\$180{,}000} \approx 4.06 \text{ times}
$$

### Days in Inventory (DII) {/* #days-in-inventory-dii */}

Average number of days inventory is held before being sold.

$$
\text{Days in Inventory} = \frac{365}{\text{Inventory Turnover}}
$$

**Example (Kodiak Partners):** Use the unrounded turnover of 4.0556 (\$730,000 ÷ \$180,000):

$$
\frac{365}{4.0556} \approx 90.0 \text{ days}
$$

Dividing by the rounded 4.06 gives 89.9 days, a rounding difference only.

<RealExample logos="costco, kay-jewelers" title="Food in 26 days, diamonds in 172">

What counts as a good number depends on what a company sells. The two numbers here are our own arithmetic, from the companies' Forms 10-K for fiscal 2026.

Costco sells the goods on its shelves in about 26 days ([Form 10-K](https://www.sec.gov/Archives/edgar/data/909832/000090983226000093/R3.htm)).

Signet Jewelers, which owns Kay, Zales, and Jared, takes about 172 days ([Form 10-K](https://www.sec.gov/Archives/edgar/data/832988/000083298826000055/R3.htm)).

Food cannot wait, and diamonds can:

```drawing
id: FIG-FAR-00353
# A good number of days depends on the business
text: Two pictures. Costco, with its shelves of food, holds its goods for about 26 days. Signet, with its cases of jewelry, holds its goods for about 172 days.
slide: far/16.6/hook/3
cards h=290
- ![grocery-aisle] Costco ;; About 26 days in inventory
- ![jeweler] Signet Jewelers ;; About 172 days in inventory
```

</RealExample>

### Days Payables Outstanding (DPO) {/* #days-payables-outstanding-dpo */}

Average number of days a company takes to pay its suppliers.

$$
\text{DPO} = \frac{\text{Ending Accounts Payable}}{\text{COGS} / 365}
$$

A higher DPO means the company holds onto cash longer, but a very high DPO may signal strained supplier relationships. Some texts use average accounts payable, or purchases instead of COGS; if a question gives those amounts, use them.

**Example (Kodiak Partners):** Ending accounts payable (A/P) \$95,000; COGS \$730,000.

$$
\frac{\$95{,}000}{\$730{,}000 / 365} = \frac{\$95{,}000}{\$2{,}000} = 47.5 \text{ days}
$$

### Cash Conversion Cycle (CCC) {/* #cash-conversion-cycle-ccc */}

The number of days between paying suppliers for inventory and collecting cash from customers.

$$
\text{CCC} = \text{Days in Inventory} + \text{DSO} - \text{DPO}
$$

A shorter cycle is better because the company turns its investment in inventory into cash faster. When a question gives raw data and asks only for the CCC, compute all three components first, then combine them.

**Example (Kodiak Partners):** Kodiak Partners also has net credit sales of \$1,460,000 and average A/R of \$120,000. That gives an A/R turnover of 12.17 and a DSO of 30.0 days. Using the values computed above for days in inventory (90.0) and DPO (47.5):

$$
90.0 + 30.0 - 47.5 = 72.5 \text{ days}
$$

```drawing
id: FIG-FAR-00354
# Kodiak's cash is gone for 72.5 days
text: A timeline. Kodiak buys goods on day 0, pays its supplier on day 47.5, sells the goods on day 90, and collects from the customer on day 120. Its cash is gone from day 47.5 to day 120, which is 72.5 days.
slide: far/16.6/cycle/2
timeline 0..120 pad=150
- 0 Day 0 ;; Buys the goods
- 47.5 Day 47.5 ;; Pays the supplier
- 90 Day 90 ;; Sells the goods
- 120 Day 120 ;; Collects
- span gray row=2 0..90 In inventory, 90 days
- span gray row=2 90..120 Unpaid, 30 days
- span green row=1 47.5..120 Cash is gone, 72.5 days
```

<RealExample logos="amazon" title="A cash cycle below zero">

<Picture name="packages" />

The cycle can even be negative. Amazon's came out at about minus 56 days for 2025: about 37.1 days in inventory plus 31.4 days to collect, less 124.8 days to pay. We worked these out from its [Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm), and the 124.8 is too high, since the payables include more than goods. The sign is the point. In Amazon's words, "We seek to turn inventory quickly and collect from consumers before our payments to vendors and sellers become due."

</RealExample>

<MultipleChoice id="MCQ-FAR-00851">

Kodiak Partners reported the following for Year 2:

| Item | Amount |
|---|---:|
| Net sales | \$1,460,000 |
| Cost of goods sold | 1,095,000 |
| Inventory, January 1, Year 2 | 140,000 |
| Inventory, December 31, Year 2 | 160,000 |
| Accounts payable, December 31, Year 2 | 90,000 |

Kodiak's days sales outstanding for Year 2 were 36.0 days. Using a 365-day year, what was Kodiak's cash conversion cycle for Year 2?

- 51.0 days
  > This divides inventory and payables by net sales per day (\$4,000) instead of cost of goods sold per day (\$3,000). Both balances are carried at cost, so they are compared with cost of goods sold.
- [o] 56.0 days
  > Days in inventory are \$150,000 ÷ \$3,000 = 50.0 and DPO is \$90,000 ÷ \$3,000 = 30.0, so the cycle is 50.0 + 36.0 - 30.0 = 56.0 days.
- 59.3 days
  > This uses ending inventory of \$160,000, which gives 53.3 days in inventory. Days in inventory compare cost of goods sold with the average inventory held during the year, \$150,000.
- 86.0 days
  > This is days in inventory plus DSO, the operating cycle. The cash conversion cycle also subtracts DPO, because Kodiak does not pay for its inventory until its suppliers' terms run out.

Cost of goods sold per day is \$1,095,000 ÷ 365 = \$3,000. Days in inventory are average inventory of \$150,000 ÷ \$3,000 = 50.0 days, and DPO is ending payables of \$90,000 ÷ \$3,000 = 30.0 days. The cash conversion cycle is 50.0 + 36.0 - 30.0 = 56.0 days: Kodiak's cash is tied up for 56 days between paying its suppliers and collecting from its customers.

```drawing
id: FIG-FAR-01521
# Suppliers wait for 30 of the 86 days
text: A timeline. Day 0: Buys the goods. Day 30: Pays the supplier. Day 50: Sells the goods. Day 86: Collects. A period: In inventory. A period: Owed by customers. A period: Cash is tied up: 56 days.
timeline 0..86 pad=150
- 0 Day 0 ;; Buys the goods
- 30 Day 30 ;; Pays the supplier
- 50 ^ Day 50 ;; Sells the goods
- 86 Day 86 ;; Collects
- span gray row=2 0..50 In inventory
- span gray row=2 50..86 Owed by customers
- span green row=1 30..86 Cash is tied up: 56 days
```

</MultipleChoice>

### Total Asset Turnover {/* #total-asset-turnover */}

Measures how efficiently a company uses **all** of its assets to generate sales.

$$
\text{Total Asset Turnover} = \frac{\text{Net Sales}}{\text{Average Total Assets}}
$$

**Example (Panda Industries):** Net sales \$5,000,000; average total assets \$2,500,000.

$$
\frac{\$5{,}000{,}000}{\$2{,}500{,}000} = 2.0 \text{ times}
$$

### Fixed Asset Turnover {/* #fixed-asset-turnover */}

Measures how efficiently a company uses its **property, plant, and equipment** (PP\&E) to generate sales.

$$
\text{Fixed Asset Turnover} = \frac{\text{Net Sales}}{\text{Average Net Fixed Assets}}
$$

**Example (Panda Industries):** Net sales \$5,000,000; average net PP\&E \$1,250,000.

$$
\frac{\$5{,}000{,}000}{\$1{,}250{,}000} = 4.0 \text{ times}
$$

Fixed asset turnover is especially useful for capital-intensive industries such as manufacturing and utilities. A low ratio may indicate over-investment in plant assets or underused capacity.

<MultipleChoice id="MCQ-FAR-00852">

Panda Industries reported net sales of \$3,900,000 for Year 2, and its average total assets for the year were \$2,600,000. Its property, plant, and equipment were:

| Item | January 1, Year 2 | December 31, Year 2 |
|---|---:|---:|
| Property, plant, and equipment, at cost | \$2,000,000 | \$2,400,000 |
| Accumulated depreciation | 800,000 | 1,000,000 |

What was Panda's fixed asset turnover for Year 2?

- 1.77 times
  > This uses average PP\&E at cost, \$2,200,000. The ratio uses net fixed assets, after accumulated depreciation.
- 2.79 times
  > This uses ending net PP\&E of \$1,400,000. Sales are earned over the whole year, so they are compared with the average net fixed assets used during it.
- [o] 3.00 times
  > Net PP\&E averages (\$1,200,000 + \$1,400,000) ÷ 2 = \$1,300,000, and \$3,900,000 ÷ \$1,300,000 = 3.00 times.
- 3.25 times
  > This uses beginning net PP\&E of \$1,200,000. The assets added during the year also helped produce sales, so the ratio uses the average of the beginning and ending balances.

Fixed asset turnover is net sales divided by average net fixed assets. Net PP\&E was \$2,000,000 - \$800,000 = \$1,200,000 at the start of the year and \$2,400,000 - \$1,000,000 = \$1,400,000 at the end, an average of \$1,300,000, so turnover is \$3,900,000 ÷ \$1,300,000 = 3.00 times. Average total assets belong in total asset turnover (\$3,900,000 ÷ \$2,600,000 = 1.50 times), not in this ratio.

</MultipleChoice>

### Inventory Methods and the Ratios {/* #inventory-methods-and-the-ratios */}

Two companies with identical operations can report different ratios simply because they use different inventory cost flow methods. When prices are rising and inventory quantities are not falling, LIFO charges the newest, highest costs to cost of goods sold and leaves the oldest, lowest costs in inventory. Compared with FIFO, a LIFO company therefore reports:

| Item or ratio | LIFO compared with FIFO (rising prices, ignoring taxes) |
|---|---|
| Cost of goods sold | Higher |
| Ending inventory | Lower |
| Gross profit margin, net profit margin | Lower |
| Inventory turnover | Higher (larger numerator, smaller denominator) |
| Days in inventory | Fewer |
| Current ratio | Lower |

<Picture name="chair-pile" />

To compare a LIFO company with FIFO companies, analysts restate it to FIFO using the **LIFO reserve**, the difference between inventory at FIFO and at LIFO. FIFO inventory is LIFO inventory plus the reserve, and FIFO cost of goods sold is LIFO cost of goods sold minus the increase in the reserve during the year.

**Example (Grizzly Inc.):** Grizzly uses LIFO. Its cost of goods sold is \$900,000 and its average inventory \$150,000, so its inventory turnover is 6.0 times. Its LIFO reserve rose from \$40,000 to \$60,000 during the year. At FIFO, cost of goods sold is \$900,000 - \$20,000 = \$880,000, and average inventory is \$150,000 plus the average reserve of \$50,000, or \$200,000:

$$
\frac{\$880{,}000}{\$200{,}000} = 4.4 \text{ times}
$$

On a FIFO basis, Grizzly turns its inventory 4.4 times a year, not 6.0. Its faster LIFO turnover comes from its cost flow assumption, not from better inventory management.

<MultipleChoice id="MCQ-FAR-00853">

Bear Co. and Polar Co. are identical in every way except that Bear uses LIFO and Polar uses FIFO. Prices have risen steadily, and neither company's inventory quantities have declined. Ignoring income taxes, how do Bear's current ratio and inventory turnover compare with Polar's, respectively?

- Higher; higher
  > The turnover is right, but LIFO lowers the current ratio. LIFO leaves the older, lower costs in inventory, so Bear has fewer current assets against the same current liabilities.
- Higher; lower
  > This reverses both effects. It would describe LIFO when prices are falling, when LIFO's ending inventory is the higher one.
- [o] Lower; higher
  > LIFO leaves lower costs in ending inventory, which lowers current assets, and charges higher costs to cost of goods sold, which raises the turnover's numerator while its denominator falls.
- Lower; lower
  > The current ratio is right, but LIFO raises inventory turnover. Higher cost of goods sold divided by lower average inventory gives a larger ratio.

With rising prices and stable or growing quantities, LIFO puts the newest, highest costs in cost of goods sold and the oldest, lowest costs in inventory. Bear's lower inventory means lower current assets and a lower current ratio. Its inventory turnover is higher on both counts: the numerator, cost of goods sold, is larger, and the denominator, average inventory, is smaller.

```drawing
id: FIG-FAR-01522
# When prices rise, one method moves two ratios
text: A table. Cost of goods sold, Bear: LIFO: The newest, highest costs; Polar: FIFO: The oldest, lowest costs. Left in inventory, Bear: LIFO: The oldest, lowest costs; Polar: FIFO: The newest, highest costs. Current ratio, Bear: LIFO: Lower; Polar: FIFO: Higher. Inventory turnover, Bear: LIFO: Higher; Polar: FIFO: Lower.
table | Bear: LIFO | Polar: FIFO
- Cost of goods sold | The newest, highest costs | The oldest, lowest costs
- Left in inventory | The oldest, lowest costs | The newest, highest costs
- Current ratio | __Lower__ | Higher
- Inventory turnover | __Higher__ | Lower
[phone]
table | LIFO | FIFO
- Cost of goods sold | Higher | Lower
- Inventory | Lower | Higher
- Current ratio | __Lower__ | Higher
- Inventory turnover | __Higher__ | Lower
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00854">

Kodiak Corp. uses LIFO. Its records for Year 2 show:

| Item | January 1, Year 2 | December 31, Year 2 |
|---|---:|---:|
| Inventory at LIFO | \$280,000 | \$320,000 |
| LIFO reserve | 100,000 | 140,000 |

Kodiak's cost of goods sold under LIFO for Year 2 was \$1,200,000, and its net sales were \$1,800,000. An analyst wants to compare Kodiak with competitors that use FIFO. What was Kodiak's inventory turnover for Year 2 on a FIFO basis?

- [o] 2.76 times
  > FIFO cost of goods sold is \$1,200,000 - \$40,000 = \$1,160,000, and FIFO inventory averages (\$380,000 + \$460,000) ÷ 2 = \$420,000, so turnover is 2.76 times.
- 2.86 times
  > This restates inventory to FIFO but leaves cost of goods sold at LIFO. The \$40,000 increase in the reserve is cost that FIFO keeps in inventory, so FIFO cost of goods sold is \$40,000 lower.
- 2.95 times
  > This adds the \$40,000 increase in the reserve to cost of goods sold. A growing reserve means FIFO leaves more cost in inventory, so FIFO cost of goods sold is lower than LIFO's, not higher.
- 4.00 times
  > This is the turnover at LIFO, \$1,200,000 ÷ \$300,000. Comparing Kodiak with FIFO companies requires restating both cost of goods sold and inventory to FIFO.

FIFO inventory is LIFO inventory plus the LIFO reserve: \$380,000 at January 1 and \$460,000 at December 31, an average of \$420,000. FIFO cost of goods sold is LIFO cost of goods sold less the increase in the reserve: \$1,200,000 - (\$140,000 - \$100,000) = \$1,160,000. Inventory turnover on a FIFO basis is \$1,160,000 ÷ \$420,000 = 2.76 times, well below the 4.00 times Kodiak reports under LIFO. Net sales are not used in inventory turnover.

```drawing
id: FIG-FAR-01523
# The reserve changes both parts of the ratio
text: A table. Cost of goods sold, LIFO: $1,200,000; From the reserve: -$40,000; FIFO: $1,160,000. Average inventory, LIFO: 300,000; From the reserve: +120,000; FIFO: 420,000. Turnover, LIFO: 4.00; FIFO: 2.76.
table | LIFO | From the reserve | FIFO
- Cost of goods sold | $1,200,000 | -$40,000 | $1,160,000
- Average inventory | 300,000 | +120,000 | 420,000
- (total) Turnover | 4.00 | | 2.76
[phone]
table | LIFO | FIFO
- Cost of goods sold | $1,200,000 | $1,160,000
- Average inventory | 300,000 | 420,000
- (total) Turnover | 4.00 | 2.76
small Cost of goods sold loses the $40,000 increase in the reserve. Inventory gains the average reserve of $120,000.
```

</MultipleChoice>

---

## Solvency (Leverage) Ratios {/* #solvency-leverage-ratios */}

These ratios measure long-term financial health and the degree to which a company relies on debt financing.

### Debt-to-Assets Ratio {/* #debt-to-assets-ratio */}

The percentage of total assets financed by debt. It is also called the **total debt ratio**.

$$
\text{Debt-to-Assets} = \frac{\text{Total Liabilities}}{\text{Total Assets}}
$$

A lower ratio means less risk. A ratio of 0.6 means creditors fund 60% of the assets.

**Example (Cub Entertainment):** Total liabilities \$600,000; total assets \$1,000,000.

$$
\frac{\$600{,}000}{\$1{,}000{,}000} = 0.60
$$

<MultipleChoice id="MCQ-FAR-00855">

At December 31, Year 2, Cub Entertainment reported current liabilities of \$180,000, long-term notes payable of \$420,000, and total stockholders' equity of \$900,000. What was Cub's debt-to-assets ratio at December 31, Year 2?

- 0.28
  > This counts only the long-term notes. Total liabilities include current liabilities too, so the numerator is \$600,000.
- [o] 0.40
  > Total liabilities are \$180,000 + \$420,000 = \$600,000, and total assets are \$600,000 + \$900,000 = \$1,500,000, so the ratio is 0.40.
- 0.60
  > This divides equity by total assets, the share of the assets that owners finance. The debt-to-assets ratio measures the share that creditors finance.
- 0.67
  > This divides total liabilities by equity, which is the debt-to-equity ratio. The debt-to-assets ratio divides total liabilities by total assets.

Total assets equal total liabilities plus equity: \$600,000 + \$900,000 = \$1,500,000. The debt-to-assets ratio is \$600,000 ÷ \$1,500,000 = 0.40, so creditors finance 40% of Cub's assets and owners the other 60%. The debt-to-equity ratio, \$600,000 ÷ \$900,000 = 0.67, describes the same leverage from another angle.

</MultipleChoice>

### Debt-to-Equity Ratio {/* #debt-to-equity-ratio */}

Compares total obligations to owners' equity.

$$
\text{Debt-to-Equity} = \frac{\text{Total Liabilities}}{\text{Total Equity}}
$$

A ratio of 1.0 means debt and equity are equal. Higher values indicate greater financial risk.

**Example (Cub Entertainment):** Total liabilities \$600,000; total equity \$400,000.

$$
\frac{\$600{,}000}{\$400{,}000} = 1.50
$$

<MultipleChoice id="MCQ-FAR-00856">

At December 31, Year 2, Cub Entertainment had total assets of \$2,000,000 and total liabilities of \$1,200,000. On that date it issued common stock for \$200,000 in cash and used the cash to retire \$200,000 of long-term notes payable. What was Cub's debt-to-equity ratio immediately after the two transactions?

- [o] 1.00
  > Liabilities fall to \$1,000,000 and equity rises to \$1,000,000, so the ratio is \$1,000,000 ÷ \$1,000,000 = 1.00.
- 1.25
  > This reduces liabilities to \$1,000,000 but leaves equity at \$800,000. Issuing the stock raised equity by \$200,000, so both parts of the ratio change.
- 1.50
  > This is the ratio before the transactions (\$1,200,000 ÷ \$800,000). Total assets end where they started, but the financing shifts from debt to equity.
- 2.00
  > This divides total assets by equity (\$2,000,000 ÷ \$1,000,000), which is the equity multiplier. The debt-to-equity ratio divides total liabilities by equity.

Before the transactions, equity was \$2,000,000 - \$1,200,000 = \$800,000, and the debt-to-equity ratio was 1.50. Issuing the stock adds \$200,000 to cash and equity, and retiring the notes takes \$200,000 out of cash and liabilities. Total assets end at \$2,000,000, liabilities at \$1,000,000, and equity at \$1,000,000, so the ratio falls to 1.00. Exchanging debt for equity lowers leverage without changing the size of the company.

```drawing
id: FIG-FAR-01524
# Owners take the place of some of the lenders
text: Bars to compare. Before: a ratio of 1.50: $1,200,000 (liabilities) and $800,000 (equity). After: a ratio of 1.00: $1,000,000 (liabilities) and $1,000,000 (equity).
stack max=2000000 Before: a ratio of 1.50
- gray 1200000 $1,200,000 ;; Liabilities
- green 800000 $800,000 ;; Equity
stack max=2000000 After: a ratio of 1.00
- gray 1000000 $1,000,000 ;; Liabilities
- green 1000000 $1,000,000 ;; Equity
```

</MultipleChoice>

### Equity Multiplier {/* #equity-multiplier */}

Shows how many dollars of assets are supported by each dollar of equity. It is one of the three components of the DuPont framework.

$$
\text{Equity Multiplier} = \frac{\text{Average Total Assets}}{\text{Average Total Equity}}
$$

**Example (Cub Entertainment):** Average total assets \$1,000,000; average total equity \$400,000.

$$
\frac{\$1{,}000{,}000}{\$400{,}000} = 2.50
$$

An equity multiplier of 2.50 means the company holds \$2.50 of assets for every \$1.00 of equity. Debt finances the other \$1.50. Because total assets equal total liabilities plus total equity, the equity multiplier is 1 plus the debt-to-equity ratio whenever both are computed from the same balances, whether averages or year-end amounts: 1 + 1.50 = 2.50 for Cub Entertainment.

```drawing
id: FIG-FAR-00355
# Three ratios describe the same split of Cub's assets
text: A bar of Cub Entertainment's $1,000,000 of assets, with $600,000 financed by liabilities and $400,000 by equity. Debt-to-assets is 0.60, debt-to-equity is 1.50, and the equity multiplier is 2.50.
slide: far/16.7/owe/3
stack max=1000 Total assets: $1,000,000
- gray 600 $600,000 ;; Liabilities
- green 400 $400,000 ;; Equity
table The ratios | Cub
- Debt-to-assets ;; $600,000 ÷ $1,000,000 | 0.60
- Debt-to-equity ;; $600,000 ÷ $400,000 | 1.50
- Equity multiplier ;; $1,000,000 ÷ $400,000 | 2.50
```

### Times Interest Earned (TIE) Ratio {/* #times-interest-earned-tie-ratio */}

Measures the ability to cover interest payments from operating profit, measured as earnings before interest and taxes (EBIT).

$$
\text{TIE} = \frac{\text{EBIT}}{\text{Interest Expense}}
$$

A higher number is safer. A TIE of 5 means operating profit can cover interest five times over. EBIT is **not** net income: if a question gives net income, add back interest expense and income tax expense to get EBIT.

**Example (Sloth Security):** EBIT \$250,000; interest expense \$50,000.

$$
\frac{\$250{,}000}{\$50{,}000} = 5.0 \text{ times}
$$

Lenders often write ratios like TIE, debt-to-equity, and the current ratio into loan agreements as covenants. The [Long-Term Liabilities and Bonds](../liabilities/long-term-liabilities-and-bonds.md) chapter shows a covenant compliance check.

<MultipleChoice id="MCQ-FAR-00857">

Sloth Security reported the following for Year 1:

| Item | Amount |
|---|---:|
| Net income | \$210,000 |
| Income tax expense | 70,000 |
| Interest expense | 40,000 |
| Depreciation expense | 30,000 |

What was Sloth's times interest earned ratio for Year 1?

- 5.25 times
  > This divides net income by interest expense. TIE uses EBIT, so interest and income taxes are added back to net income first.
- 7.00 times
  > This adds back income taxes but not interest, which gives income before taxes. EBIT is earnings before interest as well as taxes.
- [o] 8.00 times
  > EBIT is \$210,000 + \$70,000 + \$40,000 = \$320,000, and \$320,000 ÷ \$40,000 = 8.00 times.
- 8.75 times
  > This also adds back depreciation, which gives EBITDA. TIE uses EBIT, so depreciation stays deducted.

Times interest earned is EBIT divided by interest expense. Starting from net income, add back income tax expense and interest expense: \$210,000 + \$70,000 + \$40,000 = \$320,000, and \$320,000 ÷ \$40,000 = 8.00 times. Depreciation is an operating expense, so it stays in EBIT; adding it back gives EBITDA, a different measure.

</MultipleChoice>

---

## Profitability Ratios {/* #profitability-ratios */}

These ratios measure how well the company generates profit from its operations.

### Gross Profit Margin {/* #gross-profit-margin */}

The percentage of each sales dollar remaining after the cost of the goods sold.

$$
\text{Gross Profit Margin} = \frac{\text{Net Sales} - \text{COGS}}{\text{Net Sales}}
$$

**Example (Bear Co.):** Net sales \$1,200,000; COGS \$720,000.

$$
\frac{\$1{,}200{,}000 - \$720{,}000}{\$1{,}200{,}000} = \frac{\$480{,}000}{\$1{,}200{,}000} = 40\%
$$

<MultipleChoice id="MCQ-FAR-00858">

Kodiak Partners reported the following for Year 2:

| Item | Amount |
|---|---:|
| Gross sales | \$2,100,000 |
| Sales returns and allowances | 70,000 |
| Sales discounts | 30,000 |
| Cost of goods sold | 1,300,000 |
| Operating expenses | 460,000 |

What was Kodiak's gross profit margin for Year 2?

- [o] 35.0%
  > Net sales are \$2,100,000 - \$70,000 - \$30,000 = \$2,000,000, gross profit is \$2,000,000 - \$1,300,000 = \$700,000, and \$700,000 ÷ \$2,000,000 = 35.0%.
- 38.1%
  > This uses gross sales of \$2,100,000. Returns, allowances, and discounts reduce the revenue Kodiak keeps, so the margin is measured on net sales.
- 53.8%
  > This divides gross profit by cost of goods sold, which is the markup on cost. The gross profit margin divides gross profit by net sales.
- 65.0%
  > This divides cost of goods sold by net sales, the cost ratio. The gross profit margin is what remains of each sales dollar after that cost.

Gross profit margin is (net sales - cost of goods sold) ÷ net sales. Net sales are gross sales less returns, allowances, and discounts, or \$2,000,000. Gross profit is \$2,000,000 - \$1,300,000 = \$700,000, a margin of 35.0%. Operating expenses come after gross profit, so they affect the net profit margin, not this one.

</MultipleChoice>

### Net Profit Margin {/* #net-profit-margin */}

The percentage of each sales dollar that becomes profit after **all** expenses. It is also called **return on sales**.

$$
\text{Net Profit Margin} = \frac{\text{Net Income}}{\text{Net Sales}}
$$

**Example (Bear Co.):** Net income \$120,000; net sales \$1,200,000.

$$
\frac{\$120{,}000}{\$1{,}200{,}000} = 10\%
$$

The two margins stop at different places on the way down the income statement:

```drawing
id: FIG-FAR-00356
# Where each dollar of Bear's sales goes
text: A bar of one dollar of Bear Co.'s sales. The goods cost 60 cents, other expenses take 30 cents, and 10 cents is net income. The gross margin is the last two parts, 40%, and the net margin is the last part, 10%.
slide: far/16.7/margin/4
stack max=100 One dollar of sales: gross margin 40%, net margin 10%
- gray 60 60 cents ;; Cost of goods sold
- dark 30 30 cents ;; Other expenses
- green 10 10 cents ;; Net income
```

### Return on Assets (ROA) {/* #return-on-assets-roa */}

Measures how efficiently management uses assets to generate profit.

$$
\text{ROA} = \frac{\text{Net Income}}{\text{Average Total Assets}}
$$

**Example (Polar Co.):** Net income \$90,000; average total assets \$600,000.

$$
\frac{\$90{,}000}{\$600{,}000} = 15\%
$$

<MultipleChoice id="MCQ-FAR-00859">

Polar Co. reported net income of \$108,000 for Year 2, after interest expense of \$20,000. Its total assets were \$560,000 at January 1, Year 2, and \$640,000 at December 31, Year 2, and its average total equity for Year 2 was \$360,000. What was Polar's return on assets for Year 2?

- 16.9%
  > This uses ending total assets of \$640,000. Net income is earned over the whole year, so it is compared with the average assets used during the year.
- [o] 18.0%
  > Average total assets are (\$560,000 + \$640,000) ÷ 2 = \$600,000, and \$108,000 ÷ \$600,000 = 18.0%.
- 19.3%
  > This uses beginning total assets of \$560,000. The assets Polar added during the year also helped produce its income, so the ratio uses the average of the beginning and ending balances.
- 30.0%
  > This divides net income by average equity, which gives return on equity. Return on assets measures income against all the assets the company used, however they were financed.

Return on assets is net income divided by average total assets: \$108,000 ÷ ((\$560,000 + \$640,000) ÷ 2) = \$108,000 ÷ \$600,000 = 18.0%. Polar's average assets are 1.67 times its average equity, so its return on equity is higher, 30.0%. The interest expense is not needed: it has already been deducted in arriving at net income.

</MultipleChoice>

### Return on Equity (ROE) {/* #return-on-equity-roe */}

Measures the return generated for shareholders.

$$
\text{ROE} = \frac{\text{Net Income}}{\text{Average Total Equity}}
$$

**Example (Polar Co.):** Net income \$90,000; average total equity \$300,000.

$$
\frac{\$90{,}000}{\$300{,}000} = 30\%
$$

:::warning[Exam Trap: Negative Stockholders' Equity]

Heavy share buybacks, dividends exceeding earnings, or accumulated operating deficits can push total stockholders' equity below zero. When equity is negative, **ROE** turns negative even for a profitable company (or positive for a company with a net loss), and **debt-to-equity** turns negative as well, inverting both ratios and making them meaningless. In that situation, rely on measures that do not divide by equity, such as **debt-to-assets**, **ROA**, **times interest earned**, or **debt-to-EBITDA**.

:::

<RealExample logos="starbucks" title="Negative equity at a profitable company">

On September 27, 2026, Starbucks reported \$28.4 billion of total assets and \$36.1 billion of total liabilities (including \$7.8 billion of long-term operating lease liabilities and \$5.6 billion of deferred revenue), leaving a total stockholders' deficit of \$7.7 billion. It was not losing money: it earned \$2.5 billion of net income attributable to Starbucks in fiscal 2026 and paid \$2.8 billion in cash dividends, following years of dividends and share repurchases beyond earnings. Because equity was below zero, ROE and debt-to-equity were meaningless; its debt-to-assets ratio (liabilities over assets) was 1.27 ([Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/829224/000082922426000162/R5.htm)).

</RealExample>

### Earnings Per Share (Basic EPS) {/* #earnings-per-share-basic-eps */}

The portion of net income allocated to each outstanding share of common stock.

$$
\text{Basic EPS} = \frac{\text{Net Income} - \text{Preferred Dividends}}{\text{Weighted Average Common Shares Outstanding}}
$$

The denominator is the **weighted average** number of shares, not the shares outstanding at year-end. [Public Company Reporting](./public-company-reporting.md) shows how to compute the weighted average and diluted EPS.

**Example (Grizzly Inc.):** Net income \$500,000; preferred dividends \$20,000; weighted average common shares 120,000.

$$
\frac{\$500{,}000 - \$20{,}000}{120{,}000} = \frac{\$480{,}000}{120{,}000} = \$4.00 \text{ per share}
$$

### Return on Common Equity {/* #return-on-common-equity */}

<Picture name="shareholders" />

ROE compares net income with all of the equity, but when a company has preferred stock, part of that income belongs to the preferred stockholders, and part of the equity is theirs too. **Return on common equity** isolates the return earned for the common stockholders, the residual owners. It matches the numerator to the denominator the same way basic EPS does: preferred dividends come out of income, and the preferred stock comes out of equity.

$$
\text{Return on Common Equity} = \frac{\text{Net Income} - \text{Preferred Dividends}}{\text{Average Common Stockholders' Equity}}
$$

Common stockholders' equity is total equity less the preferred stock. Only preferred dividends are subtracted in the numerator; dividends on common stock are a distribution of the common stockholders' own return, so they do not reduce it. As with ROE, the denominator is an average, because income is earned over the whole year.

**Example (Grizzly Inc.):** Using the EPS example, net income is \$500,000 and preferred dividends are \$20,000. Grizzly's average total equity is \$2,600,000, of which \$200,000 is preferred stock, so average common equity is \$2,400,000.

$$
\frac{\$500{,}000 - \$20{,}000}{\$2{,}400{,}000} = 20.0\%
$$

Grizzly's ROE is \$500,000 ÷ \$2,600,000 = 19.2%. The return to common stockholders is higher, because the preferred stockholders receive a fixed 10% (\$20,000 on \$200,000) while the common stockholders keep everything Grizzly earns above that.

<MultipleChoice id="MCQ-FAR-00860">

Polar Co. reported net income of \$340,000 for Year 2. During Year 2 it declared and paid \$40,000 of dividends on its preferred stock and \$100,000 of dividends on its common stock. Its stockholders' equity was:

| Item | January 1, Year 2 | December 31, Year 2 |
|---|---:|---:|
| Preferred stock | \$400,000 | \$400,000 |
| Common stock and additional paid-in capital | 800,000 | 800,000 |
| Retained earnings | 600,000 | 800,000 |
| Total stockholders' equity | \$1,800,000 | \$2,000,000 |

What was Polar's return on common equity for Year 2?

- 13.3%
  > This also subtracts the common dividends from net income. Common dividends distribute the common stockholders' return; they do not reduce it.
- 15.8%
  > This divides the income available to common stockholders by average total equity, which still includes the preferred stock. The denominator should hold only the common stockholders' equity.
- 17.9%
  > This is ROE: net income over average total equity. Return on common equity removes the preferred stockholders' share from both the income and the equity.
- [o] 20.0%
  > Income available to common stockholders is \$340,000 - \$40,000 = \$300,000, and average common equity is (\$1,400,000 + \$1,600,000) ÷ 2 = \$1,500,000, so the return is 20.0%.

Return on common equity is (net income - preferred dividends) ÷ average common stockholders' equity. The numerator is \$340,000 - \$40,000 = \$300,000. Common equity is total equity less the preferred stock: \$1,400,000 at January 1 and \$1,600,000 at December 31, an average of \$1,500,000. The return is \$300,000 ÷ \$1,500,000 = 20.0%, above Polar's ROE of \$340,000 ÷ \$1,900,000 = 17.9%.

```drawing
id: FIG-FAR-01525
# Take the preferred stock out of both amounts
text: Bars to compare. Net income: $340,000: $40,000 (preferred) and $300,000 (common). Average equity: $1,900,000: $400,000 (preferred) and $1,500,000 (common). $300,000 is 20% of $1,500,000.
stack max=340000 Net income: $340,000
- gray 40000 $40,000 ;; Preferred
- green 300000 $300,000 ;; Common
stack max=1900000 Average equity: $1,900,000
- gray 400000 $400,000 ;; Preferred
- green 1500000 $1,500,000 ;; Common
small $300,000 is 20% of $1,500,000.
```

</MultipleChoice>

---

## DuPont Analysis {/* #dupont-analysis */}

The DuPont model breaks **return on equity** into three drivers so you can pinpoint *why* ROE changed. Each fraction's denominator cancels the next fraction's numerator, so the product is simply net income divided by average equity:

$$
\text{ROE} = \underbrace{\frac{\text{Net Income}}{\text{Net Sales}}}_{\text{Net Profit Margin}} \times \underbrace{\frac{\text{Net Sales}}{\text{Average Total Assets}}}_{\text{Total Asset Turnover}} \times \underbrace{\frac{\text{Average Total Assets}}{\text{Average Total Equity}}}_{\text{Equity Multiplier}}
$$

The three levers are profitability (margin), asset efficiency (turnover), and leverage (the equity multiplier). Two companies with the same ROE can get there very differently, and a question may ask which lever drove a change.

**Example (Polar Co.):** Polar Co. has net sales of \$900,000, net income of \$90,000, average total assets of \$600,000, and average total equity of \$300,000.

| Component | Calculation | Result |
|-----------|------------|--------|
| Net Profit Margin | \$90,000 ÷ \$900,000 | 10.0% |
| Total Asset Turnover | \$900,000 ÷ \$600,000 | 1.50× |
| Equity Multiplier | \$600,000 ÷ \$300,000 | 2.00× |
| **ROE** | 10.0% × 1.50 × 2.00 | **30.0%** |

<Picture name="guitar-shares" />

The result matches the direct ROE calculation above (\$90,000 ÷ \$300,000 = 30%). Now suppose Polar borrowed to buy back some of its shares. Ignoring the added interest, its margin and turnover would not change, but lower equity would raise the equity multiplier and therefore ROE. DuPont analysis shows that the higher ROE came from leverage, not from better operations.

Say that the purchase adds \$100,000 to average debt and takes \$100,000 from average equity, still ignoring the added interest. The multiplier becomes \$600,000 ÷ \$200,000 = 3.00, and ROE becomes 10.0% × 1.50 × 3.00 = 45.0%:

```drawing
id: FIG-FAR-00357
# Polar earns the same $90,000 on less equity
text: Two bars of Polar's $600,000 of average assets. Before the purchase, debt finances $300,000 and equity $300,000, and return on equity is 30%. After it, debt finances $400,000 and equity $200,000, and return on equity is 45%, ignoring the interest on the new debt.
slide: far/16.7/dupont/4
stack max=600 Before the purchase: return on equity is 30%
- gray 300 $300,000 ;; Liabilities
- green 300 $300,000 ;; Equity
stack max=600 After the purchase: return on equity is __45%__
- gray 400 $400,000 ;; Liabilities
- green 200 $200,000 ;; Equity
```

<RealExample logos="apple" title="A 142% return on equity">

Apple shows how far a thin slice of equity can carry the ratio. In fiscal 2026, its ROE was about 142%. Its margin was 27.6% and its asset turnover about 1.25, but it had about \$4.11 of assets for each dollar of equity. (These are our calculations, with average balances, from its [Form 10-K](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/R3.htm).)

</RealExample>

<MultipleChoice id="MCQ-FAR-00861">

For Year 2, Kodiak Corp. had a net profit margin of 8% and a total asset turnover of 1.5 times. Its average total liabilities were 1.5 times its average total equity. What was Kodiak's return on equity for Year 2?

- 12.0%
  > This is margin times turnover, which is return on assets. ROE also multiplies by the equity multiplier to capture leverage.
- 18.0%
  > This uses the debt-to-equity ratio of 1.5 as the equity multiplier. The multiplier is assets divided by equity, which is 1 plus the debt-to-equity ratio, or 2.5.
- 20.0%
  > This multiplies margin by the equity multiplier and leaves out total asset turnover.
- [o] 30.0%
  > Net profit margin × total asset turnover × equity multiplier = 8% × 1.5 × 2.5 = 30%.

Because assets equal liabilities plus equity, assets are 2.5 times equity when liabilities are 1.5 times equity, so the equity multiplier is 2.5. DuPont analysis then gives ROE = 8% × 1.5 × 2.5 = 30%. Return on assets is 8% × 1.5 = 12%, and leverage multiplies it to the return on equity.

```drawing
id: FIG-FAR-01526
# Each $1.00 of equity works with $2.50 of assets
text: A bar. Assets for each $1.00 of equity: $2.50: $1.50 (from lenders) and $1.00 (from owners). Assets that earn 12% bring in 30 cents, and that is 30% of the owners' $1.00.
stack max=2.5 Assets for each $1.00 of equity: $2.50
- gray 1.5 $1.50 ;; From lenders
- green 1 $1.00 ;; From owners
small Assets that earn 12% bring in 30 cents, and that is 30% of the owners' $1.00.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00862">

Polar Co. reported the following:

| Item | Year 1 | Year 2 |
|---|---:|---:|
| Net sales | \$1,000,000 | \$1,200,000 |
| Net income | 60,000 | 72,000 |
| Average total assets | 800,000 | 960,000 |
| Average total equity | 400,000 | 400,000 |

Polar's return on equity rose from 15.0% in Year 1 to 18.0% in Year 2. Which of the following explains the increase?

- [o] A higher equity multiplier
  > Average assets per dollar of average equity rose from 2.00 (\$800,000 ÷ \$400,000) to 2.40 (\$960,000 ÷ \$400,000). Polar financed its growth with liabilities, not new equity.
- A higher net profit margin
  > Net income grew, but so did sales: the margin was 6.0% in both years (\$60,000 ÷ \$1,000,000 and \$72,000 ÷ \$1,200,000).
- A higher return on assets
  > Return on assets is net profit margin times total asset turnover, and it was 7.5% in both years. The increase came from leverage, which return on assets leaves out.
- A higher total asset turnover
  > Sales rose by 20%, but average total assets rose by 20% too, so turnover was 1.25 times in both years.

DuPont analysis splits ROE into margin, turnover, and leverage. Polar's net profit margin was 6.0% and its total asset turnover 1.25 times in both years, so its return on assets stayed at 7.5%. Only the equity multiplier changed, from 2.00 to 2.40: Year 1 ROE is 6.0% × 1.25 × 2.00 = 15.0%, and Year 2 ROE is 6.0% × 1.25 × 2.40 = 18.0%. The higher return to shareholders came from financing more assets with debt, which also adds to Polar's risk.

```drawing
id: FIG-FAR-01527
# Only one of the three parts has changed
text: A table. Net profit margin, Year 1: 6.0%; Year 2: 6.0%. Total asset turnover, Year 1: 1.25; Year 2: 1.25. Equity multiplier, Year 1: 2.00; Year 2: 2.40. Return on equity, Year 1: 15.0%; Year 2: 18.0%.
table | Year 1 | Year 2
- Net profit margin | 6.0% | 6.0%
- Total asset turnover | 1.25 | 1.25
- Equity multiplier | 2.00 | __2.40__
- (total) Return on equity | 15.0% | 18.0%
```

</MultipleChoice>

---

## Performance Metrics {/* #performance-metrics */}

Several widely used metrics combine financial statement amounts with market data or add back noncash charges.

### EBITDA {/* #ebitda */}

**Earnings before interest, taxes, depreciation, and amortization (EBITDA)** approximates the cash earnings generated by operations before financing costs and taxes. It is not a GAAP measure.

$$
\text{EBITDA} = \text{Net Income} + \text{Interest} + \text{Taxes} + \text{Depreciation} + \text{Amortization}
$$

Equivalently, EBITDA = EBIT + depreciation and amortization.

**Example (Sloth Security):** EBIT \$250,000; depreciation and amortization \$40,000. EBITDA = \$250,000 + \$40,000 = **\$290,000**.

<MultipleChoice id="MCQ-FAR-00863">

Grizzly Inc. reported the following for Year 2:

| Item | Amount |
|---|---:|
| Net income | \$300,000 |
| Income tax expense | 90,000 |
| Interest expense | 50,000 |
| Depreciation expense | 70,000 |
| Amortization of intangible assets | 30,000 |
| Dividends paid | 40,000 |

What was Grizzly's EBITDA for Year 2?

- \$440,000
  > This is EBIT: net income plus interest and taxes. EBITDA also adds back depreciation and amortization.
- \$450,000
  > This adds back interest, depreciation, and amortization but not income tax expense. EBITDA is earnings before taxes as well.
- \$510,000
  > This adds back depreciation but not the amortization of intangible assets. EBITDA adds back both noncash charges.
- [o] \$540,000
  > Net income of \$300,000, plus interest (\$50,000), taxes (\$90,000), depreciation (\$70,000), and amortization (\$30,000).

EBITDA = net income + interest + taxes + depreciation + amortization = \$300,000 + \$50,000 + \$90,000 + \$70,000 + \$30,000 = \$540,000, which is also EBIT of \$440,000 plus \$100,000 of depreciation and amortization. Dividends are distributions of earnings, not expenses, so they do not enter the calculation.

```drawing
id: FIG-FAR-01528
# First up to EBIT, and then up to EBITDA
text: A running total: Net income, $300,000; income tax, plus $90,000; interest, plus $50,000; EBIT, $440,000; depreciation, plus $70,000; amortization, plus $30,000; EBITDA, $540,000.
bridge h=360 $
- (start) Net income | 300000
- Income tax | +90000
- Interest | +50000
- (total) EBIT | 440000
- Depreciation | +70000
- Amortization | +30000
- (total) EBITDA | 540000
[phone]
table | Amount
- Net income | $300,000
- Income tax | 90,000
- Interest | 50,000
- (total) EBIT | $440,000
- Depreciation | 70,000
- Amortization | 30,000
- (total) EBITDA | $540,000
```

</MultipleChoice>

#### Debt-to-EBITDA {/* #debt-to-ebitda */}

Lenders often measure leverage by comparing a company's debt with its EBITDA rather than with its assets or equity. The ratio answers a practical question: how many years of operating earnings, before interest, taxes, and noncash charges, would it take to repay what the company has borrowed?

$$
\text{Debt-to-EBITDA} = \frac{\text{Interest-Bearing Debt}}{\text{EBITDA}}
$$

<Picture name="loan" />

The numerator is borrowed money: notes, bonds, and other loans, **including the current portion** of long-term debt. Operating liabilities such as accounts payable and accrued expenses are left out, which makes this ratio narrower than the debt-to-assets and debt-to-equity ratios, which use total liabilities. Debt is measured at year-end and EBITDA for the year. A lower ratio is safer, and loan agreements commonly cap it, at 3.0 or 4.0, say, as a covenant. Because the agreement defines both terms, a covenant test follows the agreement's definitions when they differ from the usual ones.

**Example (Sloth Security):** Using the EBITDA example above, Sloth's EBITDA is \$290,000. Its interest-bearing debt at year-end is \$870,000.

$$
\frac{\$870{,}000}{\$290{,}000} = 3.0 \text{ times}
$$

Sloth would need three years of EBITDA to repay its debt, ignoring interest, taxes, and capital spending.

<MultipleChoice id="MCQ-FAR-00864">

Kodiak Corp. reported the following at December 31, Year 2, and for the year then ended:

| Item | Amount |
|---|---:|
| Accounts payable | \$180,000 |
| Accrued liabilities | 80,000 |
| Current portion of long-term notes payable | 100,000 |
| Long-term notes payable, less current portion | 700,000 |
| Net income | 220,000 |
| Income tax expense | 60,000 |
| Interest expense | 70,000 |
| Depreciation and amortization | 50,000 |

Kodiak's loan agreement defines debt as interest-bearing borrowings and limits debt-to-EBITDA to 3.0. What was Kodiak's debt-to-EBITDA ratio at December 31, Year 2?

- 1.75
  > This leaves out the current portion of the notes. The part of long-term debt due within a year is still interest-bearing debt, so it stays in the numerator.
- [o] 2.00
  > EBITDA is \$220,000 + \$60,000 + \$70,000 + \$50,000 = \$400,000, and interest-bearing debt is \$100,000 + \$700,000 = \$800,000, so the ratio is 2.00.
- 2.29
  > This divides by EBIT of \$350,000. EBITDA also adds back the \$50,000 of depreciation and amortization.
- 2.65
  > This uses total liabilities of \$1,060,000. Accounts payable and accrued liabilities are operating liabilities, not interest-bearing borrowings.

EBITDA is net income plus income taxes, interest, and depreciation and amortization: \$220,000 + \$60,000 + \$70,000 + \$50,000 = \$400,000. Debt as the agreement defines it is the interest-bearing notes, current portion included: \$100,000 + \$700,000 = \$800,000. Debt-to-EBITDA is \$800,000 ÷ \$400,000 = 2.00, within the 3.0 limit.

</MultipleChoice>

### Price-to-Earnings (P/E) Ratio {/* #price-to-earnings-pe-ratio */}

The **P/E ratio** shows how much investors pay for each dollar of earnings. A high P/E usually signals that the market expects strong growth.

$$
\text{P/E Ratio} = \frac{\text{Market Price per Common Share}}{\text{Earnings per Share}}
$$

**Example (Grizzly Inc.):** EPS is \$4.00 (computed above) and the stock trades at \$60. P/E = \$60 ÷ \$4.00 = **15.0**.

### Dividend Payout Ratio {/* #dividend-payout-ratio */}

The **dividend payout ratio** shows the share of earnings paid out to common shareholders as dividends. The rest is retained in the business.

$$
\text{Dividend Payout Ratio} = \frac{\text{Dividends per Common Share}}{\text{Earnings per Share}}
$$

**Example (Grizzly Inc.):** Grizzly pays common dividends of \$1.20 per share. Payout = \$1.20 ÷ \$4.00 = **30%**, so 70% of earnings available to common shareholders is retained.

Asset turnover is often listed as a performance metric as well; it is covered with the activity ratios above.

<MultipleChoice id="MCQ-FAR-00865">

Grizzly Inc. reported net income of \$650,000 for Year 2. It declared and paid \$50,000 of dividends on its nonconvertible preferred stock and \$1.20 per share of dividends on its 200,000 shares of common stock, which were outstanding all year. Its common stock closed the year at \$45 per share. What was Grizzly's dividend payout ratio for Year 2?

- 2.7%
  > This divides the dividend per share by the \$45 market price, which gives the dividend yield. The payout ratio compares dividends with earnings, not with the price of the stock.
- 36.9%
  > This uses EPS of \$3.25, net income divided by common shares. EPS measures the earnings available to common shareholders, so preferred dividends are subtracted first.
- [o] 40.0%
  > EPS is (\$650,000 - \$50,000) ÷ 200,000 = \$3.00, and \$1.20 ÷ \$3.00 = 40.0%.
- 44.6%
  > This divides all dividends, preferred included, by net income: \$290,000 ÷ \$650,000. The payout ratio measures the share of common earnings paid to common shareholders.

The dividend payout ratio is dividends per common share divided by EPS. Basic EPS subtracts the preferred dividends: (\$650,000 - \$50,000) ÷ 200,000 = \$3.00. Grizzly paid out \$1.20 ÷ \$3.00 = 40.0% of its earnings available to common shareholders and kept the other 60%. The market price is used in the price-to-earnings ratio (\$45 ÷ \$3.00 = 15.0), not in the payout ratio.

</MultipleChoice>

### Dividend Yield {/* #dividend-yield */}

The payout ratio tells a company's owners how much of its earnings it pays out. An investor deciding whether to buy the stock asks a different question: how much cash income does each dollar invested in the shares return? The **dividend yield** answers it by comparing the dividend with the market price rather than with earnings.

$$
\text{Dividend Yield} = \frac{\text{Dividends per Common Share}}{\text{Market Price per Common Share}}
$$

<Picture name="share-price" />

The price is the current market price, usually the price at the end of the period when a question gives several. Because the dividend yield is dividends over price, it equals the payout ratio (dividends over EPS) divided by the P/E ratio (price over EPS). A company with a high P/E, which investors expect to grow, usually has a low yield; a mature company that pays out most of its earnings usually has a higher one.

**Example (Grizzly Inc.):** Grizzly pays common dividends of \$1.20 per share, and its stock trades at \$60.

$$
\frac{\$1.20}{\$60} = 2.0\%
$$

This agrees with the other two ratios: a 30% payout ratio divided by a P/E of 15.0 is 2.0%.

```drawing
id: FIG-FAR-00358
# Payout compares the dividend with earnings, and yield with the price
text: A bar of Grizzly's $4.00 of earnings per share, split into $1.20 of dividends and $2.80 that it kept. The payout ratio is $1.20 divided by $4.00, or 30%. The dividend yield is $1.20 divided by the price of $60, or 2.0%.
slide: far/16.7/market/2
stack max=4 Earnings per share: $4.00
- green 1.2 $1.20 ;; Dividends
- (hatch) 2.8 $2.80 ;; Kept in the business
list plain
- Payout: $1.20 ÷ $4.00 = 30% of the earnings
- Yield: $1.20 ÷ $60 = 2.0% of the price
```

<MultipleChoice id="MCQ-FAR-00866">

Panda Industries reported net income of \$900,000 for Year 2. It had 300,000 shares of common stock outstanding all year and no preferred stock, and it paid common dividends of \$0.80 per share. Panda's stock traded as low as \$32 during Year 2 and closed the year at \$40. What was Panda's dividend yield for Year 2, based on the year-end price?

- [o] 2.0%
  > The dividend of \$0.80 per share divided by the \$40 year-end market price is 2.0%.
- 2.5%
  > This divides by the \$32 low price for the year. The question asks for the yield at the year-end price, the price an investor would pay now.
- 7.5%
  > This divides EPS of \$3.00 by the \$40 price, which is the earnings yield, the inverse of the P/E ratio. The dividend yield uses dividends per share.
- 26.7%
  > This divides dividends per share by EPS (\$0.80 ÷ \$3.00), which is the dividend payout ratio. The dividend yield compares dividends with the market price.

The dividend yield is dividends per common share divided by the market price per share: \$0.80 ÷ \$40 = 2.0%. As a check, EPS is \$900,000 ÷ 300,000 = \$3.00, so the payout ratio is \$0.80 ÷ \$3.00 = 26.7% and the P/E ratio is \$40 ÷ \$3.00 = 13.3, and 26.7% ÷ 13.3 = 2.0%.

</MultipleChoice>

### Leases and the Ratios {/* #leases-and-the-ratios */}

Under lease accounting rules, a lessee records a right-of-use asset and a lease liability for every lease longer than 12 months, whether it is a finance lease or an operating lease. Signing a lease therefore adds the same amount to total assets and total liabilities, which raises the debt-to-assets and debt-to-equity ratios. The part of the lease liability due within a year is a current liability, while the right-of-use asset is noncurrent, so a new lease also lowers the current ratio.

<Picture name="bigger-workshop" />

The classification still matters for the income statement, and so for EBITDA. A **finance lease** produces amortization of the right-of-use asset and interest on the liability, and EBITDA adds both back, so a finance lease does not reduce EBITDA. An **operating lease** produces a single straight-line lease cost reported among operating expenses, so the whole cost reduces EBITDA. The same lease therefore gives a higher EBITDA if it is classified as a finance lease, even though the cash paid is identical.

**Example (Panda Industries):** Panda has total assets of \$1,000,000 and total liabilities of \$600,000, a debt-to-assets ratio of 0.60. It leases offices for five years at \$50,000 a year, and the right-of-use asset and lease liability are each \$200,000. After the lease, the ratio is \$800,000 ÷ \$1,200,000 = 0.67. If the lease is an operating lease, its \$50,000 annual lease cost reduces Panda's EBITDA by \$50,000; if it is a finance lease, its amortization of \$40,000 a year and its interest leave EBITDA unchanged.

```drawing
id: FIG-FAR-00359
# The lease adds assets and debt, but no equity
text: Two bars of Panda's total assets. Before the lease, liabilities finance $600,000 of $1,000,000, a debt-to-assets ratio of 0.60. After it, liabilities and the lease finance $800,000 of $1,200,000, a ratio of 0.67. Equity stays at $400,000.
slide: far/16.7/leases/2
stack max=1200 Before: debt-to-assets of 0.60
- green 400 $400,000 ;; Equity
- gray 600 $600,000 ;; Liabilities
stack max=1200 After: debt-to-assets of 0.67
- green 400 $400,000 ;; Equity
- gray 600 $600,000 ;; Liabilities
- dark 200 $200,000 ;; Lease liability
```

<MultipleChoice id="MCQ-FAR-00867">

Before recording a new lease, Cub Entertainment had total assets of \$3,000,000 and total liabilities of \$1,800,000. On December 31, Year 2, Cub leased a warehouse for ten years under an operating lease and recorded a right-of-use asset and a lease liability of \$600,000 each; \$60,000 of the liability is due within a year. What was Cub's debt-to-assets ratio at December 31, Year 2, after recording the lease?

- 0.60
  > This leaves the operating lease off the balance sheet. Under lease accounting rules, a lessee records a right-of-use asset and a lease liability for an operating lease longer than 12 months.
- [o] 0.67
  > The lease adds \$600,000 to both total liabilities and total assets: \$2,400,000 ÷ \$3,600,000 = 0.67.
- 0.80
  > This adds the lease liability but not the right-of-use asset. The lease adds the same amount to both sides of the balance sheet.
- 2.00
  > This divides total liabilities by equity of \$1,200,000, which is the debt-to-equity ratio. The debt-to-assets ratio divides total liabilities by total assets.

An operating lease longer than 12 months is recorded on the balance sheet, so total liabilities rise to \$1,800,000 + \$600,000 = \$2,400,000 and total assets to \$3,000,000 + \$600,000 = \$3,600,000. The debt-to-assets ratio rises from 0.60 to \$2,400,000 ÷ \$3,600,000 = 0.67. Equity is unchanged at \$1,200,000. The \$60,000 current portion also lowers Cub's current ratio, because the right-of-use asset is noncurrent.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00868">

On January 1, Year 1, Grizzly Inc. leased equipment for five years at \$100,000 a year. As a finance lease, it would result in Year 1 amortization of \$80,000 and interest of \$32,000; as an operating lease, in a lease cost of \$100,000. Grizzly's EBITDA before any lease costs is \$1,000,000. By how much would Grizzly's Year 1 EBITDA be higher if the lease were classified as a finance lease rather than an operating lease?

- \$0
  > This assumes the classification does not matter because both kinds of lease are on the balance sheet. They differ in the income statement: only the operating lease cost reduces EBITDA.
- \$20,000
  > This is the difference in EBIT: the \$100,000 operating lease cost versus \$80,000 of amortization. EBITDA also adds back the amortization, so none of the finance lease's cost reduces it.
- \$68,000
  > This deducts the \$32,000 of interest from EBITDA under the finance lease. EBITDA is earnings before interest, so the interest is added back too.
- [o] \$100,000
  > Under a finance lease, Grizzly's EBITDA is \$1,000,000, because amortization and interest are both excluded; under an operating lease, the \$100,000 lease cost reduces it to \$900,000.

EBITDA excludes interest, depreciation, and amortization. A finance lease's costs are amortization and interest, so they leave EBITDA at \$1,000,000. An operating lease's single lease cost is an operating expense, so it reduces EBITDA to \$900,000. The finance lease classification therefore gives an EBITDA \$100,000 higher, though Grizzly pays the same \$100,000 in cash either way.

```drawing
id: FIG-FAR-01529
# EBITDA stops before a finance lease's costs
text: A table. Before lease costs, Finance: $1,000,000; Operating: $1,000,000. Operating expense, Finance: None; Operating: (100,000). EBITDA, Finance: $1,000,000; Operating: $900,000. Amortization and interest, Finance: (112,000); Operating: None.
table | Finance | Operating
- Before lease costs | $1,000,000 | $1,000,000
- Operating expense | None | (100,000)
- (total) EBITDA | __$1,000,000__ | __$900,000__
- Amortization and interest | (112,000) | None
```

</MultipleChoice>

---

## Comprehensive Worked Example: Cub Entertainment {/* #comprehensive-worked-example-cub-entertainment */}

Below is a condensed set of financial data for **Cub Entertainment** for the year ended December 31, 2024. All sales are on credit, so net credit sales equal net sales. Every ratio below is computed from this single data set.

| Item | Amount |
|------|-------:|
| Cash | \$80,000 |
| Marketable Securities | \$20,000 |
| Net Accounts Receivable (ending) | \$150,000 |
| Net Accounts Receivable (beginning) | \$130,000 |
| Inventory (ending) | \$200,000 |
| Inventory (beginning) | \$180,000 |
| Other Current Assets | \$50,000 |
| **Total Current Assets** | **\$500,000** |
| Net Fixed Assets (ending) | \$700,000 |
| Net Fixed Assets (beginning) | \$600,000 |
| **Total Assets (ending)** | **\$1,200,000** |
| **Total Assets (beginning)** | **\$1,000,000** |
| Accounts Payable (ending) | \$100,000 |
| Other Current Liabilities | \$150,000 |
| **Total Current Liabilities** | **\$250,000** |
| Long-Term Debt | \$350,000 |
| **Total Liabilities** | **\$600,000** |
| **Total Equity (ending)** | **\$600,000** |
| **Total Equity (beginning)** | **\$500,000** |
| Net Credit Sales | \$2,000,000 |
| COGS | \$1,200,000 |
| Depreciation and Amortization | \$50,000 |
| EBIT | \$300,000 |
| Interest Expense | \$40,000 |
| Income Tax Expense | \$60,000 |
| **Net Income** | **\$200,000** |
| Cash Flow from Operations | \$280,000 |
| Preferred Dividends | \$10,000 |
| Common Dividends (\$0.90 per share) | \$90,000 |
| Weighted Average Common Shares | 100,000 |
| Market Price per Common Share | \$38 |

### Computed Ratios {/* #computed-ratios */}

The formulas are in the summary table that follows.

| Ratio | Calculation | Result |
|-------|-------------|--------|
| Current Ratio | \$500,000 ÷ \$250,000 | **2.00** |
| Quick Ratio | (\$80k + \$20k + \$150k) ÷ \$250k | **1.00** |
| Operating Cash Flow Ratio | \$280,000 ÷ \$250,000 | **1.12** |
| A/R Turnover | \$2,000k ÷ \$140k | **14.29×** |
| DSO | 365 ÷ 14.2857 | **25.6 days** |
| Inventory Turnover | \$1,200k ÷ \$190k | **6.32×** |
| Days in Inventory | 365 ÷ 6.3158 | **57.8 days** |
| DPO | \$100k ÷ (\$1,200k ÷ 365) | **30.4 days** |
| Cash Conversion Cycle | 57.8 + 25.6 - 30.4 | **53.0 days** |
| Total Asset Turnover | \$2,000k ÷ \$1,100k | **1.82×** |
| Fixed Asset Turnover | \$2,000k ÷ \$650k | **3.08×** |
| Debt-to-Assets | \$600k ÷ \$1,200k | **0.50** |
| Debt-to-Equity | \$600k ÷ \$600k | **1.00** |
| Equity Multiplier | \$1,100k ÷ \$550k | **2.00** |
| TIE | \$300k ÷ \$40k | **7.50×** |
| Gross Profit Margin | \$800k ÷ \$2,000k | **40.0%** |
| Net Profit Margin | \$200k ÷ \$2,000k | **10.0%** |
| ROA | \$200k ÷ \$1,100k | **18.2%** |
| ROE | \$200k ÷ \$550k | **36.4%** |
| DuPont ROE | 10.0% × 1.82 × 2.00 | **36.4%** |
| Basic EPS | \$190k ÷ 100k | **\$1.90** |
| EBITDA | \$300k + \$50k | **\$350,000** |
| P/E Ratio | \$38 ÷ \$1.90 | **20.0** |
| Dividend Payout Ratio | \$0.90 ÷ \$1.90 | **47.4%** |

DSO and days in inventory use the unrounded turnover figures (14.2857 and 6.3158), matching the rule earlier in the chapter. The DuPont ROE matches the direct ROE calculation, which makes it a useful self-check. The equity accounts also tie: beginning equity of \$500,000 plus net income of \$200,000 minus total dividends of \$100,000 equals ending equity of \$600,000.

---

## Summary Reference Table {/* #summary-reference-table */}

| Ratio | Formula | "Good" Direction |
|-------|---------|-----------------|
| Working Capital | Current assets - Current liabilities | Higher (positive) |
| Current Ratio | Current assets ÷ Current liabilities | Higher (≥ 1.0) |
| Quick Ratio | (Cash + Marketable securities + Net A/R) ÷ Current liabilities | Higher (≥ 1.0) |
| Cash Ratio | (Cash and cash equivalents + Marketable securities) ÷ Current liabilities | Higher (within reason) |
| Operating Cash Flow Ratio | Cash flow from operations ÷ Ending current liabilities | Higher (≥ 1.0) |
| A/R Turnover | Net credit sales ÷ Average net A/R | Higher |
| DSO | 365 ÷ A/R turnover | Lower |
| Inventory Turnover | COGS ÷ Average inventory | Higher |
| Days in Inventory | 365 ÷ Inventory turnover | Lower |
| DPO | Ending A/P ÷ (COGS ÷ 365) | Higher (within reason) |
| Cash Conversion Cycle | DII + DSO - DPO | Lower |
| Total Asset Turnover | Net sales ÷ Average total assets | Higher |
| Fixed Asset Turnover | Net sales ÷ Average net fixed assets | Higher |
| Debt-to-Assets | Total liabilities ÷ Total assets | Lower |
| Debt-to-Equity | Total liabilities ÷ Total equity | Lower |
| Equity Multiplier | Average total assets ÷ Average total equity | Lower (less leverage) |
| TIE | EBIT ÷ Interest expense | Higher |
| Gross Profit Margin | (Net sales - COGS) ÷ Net sales | Higher |
| Net Profit Margin (Return on Sales) | Net income ÷ Net sales | Higher |
| ROA | Net income ÷ Average total assets | Higher |
| ROE | Net income ÷ Average total equity | Higher |
| Return on Common Equity | (Net income - Preferred dividends) ÷ Average common stockholders' equity | Higher |
| DuPont ROE | Net profit margin × Total asset turnover × Equity multiplier | Higher |
| Basic EPS | (Net income - Preferred dividends) ÷ Weighted average shares | Higher |
| EBITDA | Net income + Interest + Taxes + Depreciation + Amortization | Higher |
| Debt-to-EBITDA | Interest-bearing debt (ending) ÷ EBITDA | Lower |
| P/E Ratio | Market price per share ÷ EPS | Depends on growth expectations |
| Dividend Payout Ratio | Dividends per common share ÷ EPS | Depends on dividend policy |
| Dividend Yield | Dividends per common share ÷ Market price per common share | Depends on investor goals |

:::warning[Common Exam Traps]

- **Net credit sales vs. net sales:** A/R turnover technically uses net *credit* sales. If the question gives only net sales, use that.
- **Preferred dividends in EPS:** Always subtract preferred dividends from net income in the numerator of basic EPS.
- **EBIT ≠ net income:** TIE uses EBIT, not net income. Remember to add back interest and taxes.
- **Negative stockholders' equity:** Heavy share buybacks, dividends above earnings, or accumulated deficits can drive total equity below zero, making ROE and debt-to-equity negative and meaningless. Use debt-to-assets, ROA, TIE, or debt-to-EBITDA instead.

:::

<MultipleChoice id="MCQ-FAR-00869">

At December 31, Year 2, Bear Co. had a current ratio of 1.8 and a quick ratio of 0.9. Which of the following transactions would increase Bear's quick ratio without changing its current ratio?

- Collecting accounts receivable in cash
  > Cash and receivables are both quick assets, so collecting a receivable changes neither total. Both ratios stay where they are.
- Paying accounts payable with cash
  > Cash and current liabilities fall by the same amount. That raises the current ratio, which is above 1.0, and lowers the quick ratio, which is below 1.0.
- Purchasing inventory on credit
  > Inventory and payables rise by the same amount. The current ratio falls toward 1.0, and the quick ratio falls because current liabilities grow while quick assets do not.
- [o] Selling inventory at cost for cash
  > Inventory turns into the same amount of cash, so current assets do not change. Quick assets rise, because cash counts in the quick ratio and inventory does not.

A transaction that swaps one current asset for another leaves the current ratio unchanged. It moves the quick ratio only when value passes between a quick asset and inventory or prepaids. Suppose Bear has current assets of \$180,000, quick assets of \$90,000, and current liabilities of \$100,000. Selling \$10,000 of inventory at cost leaves the current ratio at 1.8 and raises the quick ratio to \$100,000 ÷ \$100,000 = 1.0. Selling above cost would raise both ratios.

```drawing
id: FIG-FAR-01530
# The sale moves value into the quick assets
text: Bars to compare. Before: current assets of $180,000: $90,000 (quick assets) and $90,000 (inventory and prepaid). After a sale of $10,000 at cost: still $180,000: $100,000 (quick assets) and $80,000 (inventory and prepaid). Current liabilities: $100,000.
stack max=180000 Before: current assets of $180,000
- green 90000 $90,000 ;; Quick assets
- gray 90000 $90,000 ;; Inventory and prepaid
stack max=180000 After a sale of $10,000 at cost: still $180,000
- green 100000 $100,000 ;; Quick assets
- gray 80000 $80,000 ;; Inventory and prepaid
stack max=180000 Current liabilities
- dark 100000 $100,000
```

</MultipleChoice>

### What One Transaction Does to the Ratios {/* #what-one-transaction-does-to-the-ratios */}

You do not need to memorize which way each ratio moves. Three steps give the answer every time. First, think of the entry: what does it debit and credit? Second, see which part of the ratio those accounts are in, the top or the bottom. Third, if both parts move, try it with simple numbers.

Polar Outfitters Inc. sells tents and boots. It has \$300,000 of current assets (\$150,000 of cash and receivables and \$150,000 of inventory) and \$300,000 of other assets. It owes \$200,000 of current liabilities and \$100,000 of long-term debt, and its equity is \$300,000. Each row below starts again from those numbers:

| Transaction | Current ratio | Quick ratio | Debt-to-equity |
|---|---:|---:|---:|
| **Before anything happens** | **1.50** | **0.75** | **1.00** |
| Pays \$100,000 of accounts payable | 2.00 | 0.50 | 0.67 |
| Borrows \$100,000, due in six months | 1.33 | 0.83 | 1.33 |
| Borrows \$100,000, due in five years | 2.00 | 1.25 | 1.33 |
| Collects a \$50,000 receivable | 1.50 | 0.75 | 1.00 |
| Writes off a \$10,000 receivable against the allowance | 1.50 | 0.75 | 1.00 |
| Sells \$50,000 of inventory for \$50,000 of cash | 1.50 | 1.00 | 1.00 |
| Declares a \$50,000 cash dividend | 1.20 | 0.60 | 1.40 |
| Buys back \$100,000 of its own shares for cash | 1.00 | 0.25 | 1.50 |
| Signs a lease: a \$150,000 liability, \$25,000 of it current | 1.33 | 0.67 | 1.50 |

The first payment shows why the third step matters. The same \$100,000 raises the current ratio, which was above 1.0, and lowers the quick ratio, which was below 1.0. In the quick ratio the top is the smaller number, so it loses the larger share:

```drawing
id: FIG-FAR-01707
# The same payment lowers the quick ratio
text: Two bars for Polar Outfitters Inc. Paying $100,000 takes quick assets from $150,000 to $50,000, a loss of two thirds, and current liabilities from $200,000 to $100,000, a loss of one half. The top shrinks more, so the quick ratio goes from 0.75 to 0.50.
slide: far/16.12/bill/5
stack max=200 Quick assets: from $150,000 to $50,000
- green 50 $50,000 ;; Left
- (hatch) 100 $100,000 ;; Paid: __two thirds__
stack max=200 Current liabilities: from $200,000 to $100,000
- gray 100 $100,000 ;; Left
- (hatch) 100 $100,000 ;; Paid: one half
```

A dividend moves the ratios twice. The declaration adds a current liability and lowers equity. The payment is then like any other bill.

The buyback makes the company look weaker to a lender, with less cash and the same debt on less equity. It makes the return to the owners look better, though. If Polar earns \$60,000 a year, its return on equity goes from \$60,000 ÷ \$300,000 = 20% to \$60,000 ÷ \$200,000 = 30% (using year-end equity to keep it simple), and its return on assets from 10% to 12%. It did not earn one dollar more. Only the bottom of each ratio is smaller.

---

## Variance Analysis (Actual vs. Plan) {/* #variance-analysis-actual-vs-plan */}

<Picture name="telescope" />

Ratios compare one part of the statements with another. **Variance analysis** compares actual results with the **budget** (or business plan) to show where performance beat or fell short of expectations. A **variance** is the difference between the actual and budgeted amount for a line item. It is **favorable (F)** if it makes income higher than planned and **unfavorable (U)** if it makes income lower, so revenue and cost variances read in opposite directions:

| Variance Type | Favorable (F) | Unfavorable (U) |
|---|---|---|
| **Revenue** | Actual > Budget | Actual < Budget |
| **Expense / Cost** | Actual < Budget | Actual > Budget |

### Example: Budget Variance Analysis {/* #example-budget-variance-analysis */}

Panda Industries compared its quarterly budget with actual results:

| Line Item | Budget | Actual | Variance | F / U |
|---|---:|---:|---:|:---:|
| Sales revenue | \$500,000 | \$475,000 | (\$25,000) | U |
| Cost of goods sold | \$300,000 | \$280,000 | \$20,000 | F |
| **Gross profit** | **\$200,000** | **\$195,000** | **(\$5,000)** | **U** |
| Operating expenses | \$120,000 | \$130,000 | (\$10,000) | U |
| **Operating income** | **\$80,000** | **\$65,000** | **(\$15,000)** | **U** |

COGS came in \$20,000 below plan, a favorable variance. The \$25,000 revenue shortfall and the \$10,000 operating expense overrun more than offset it, producing a \$15,000 unfavorable variance in operating income.

```drawing
id: FIG-FAR-00360
# From Panda's budget to its actual income
text: A running total of Panda's operating income. The budget is $80,000. Sales take away $25,000, cost of goods sold gives back $20,000, and operating expenses take away $10,000. The actual result is $65,000.
slide: far/16.8/bridge
bridge h=440 $ min=40000 max=90000
- (start) Budget | 80000
- Sales | -25000
- Cost of // goods sold | +20000
- Operating // expenses | -10000
- (total) Actual | 65000
[phone]
svg h=640 w=760
<text x="0" y="36">Budget</text><text x="760" y="36" text-anchor="end" font-weight="500">$80,000</text><bar x="0" y="56" width="760" height="50" class="gray" />
<text x="0" y="166">Sales</text><text x="760" y="166" text-anchor="end" font-weight="500">-$25,000</text><bar x="522.5" y="186" width="237.5" height="50" class="gray" />
<text x="0" y="296">Cost of goods sold</text><text x="760" y="296" text-anchor="end" font-weight="500">+$20,000</text><bar x="522.5" y="316" width="190" height="50" class="green" />
<text x="0" y="426">Operating expenses</text><text x="760" y="426" text-anchor="end" font-weight="500">-$10,000</text><bar x="617.5" y="446" width="95" height="50" class="gray" />
<text x="0" y="556">Actual</text><text x="760" y="556" text-anchor="end" font-weight="500">$65,000</text><bar x="0" y="576" width="617.5" height="50" class="gray" />
```

<MultipleChoice id="MCQ-FAR-00870">

Bear Co. prepared the following budget for Year 2 and reported the following actual results:

| Line item | Budget | Actual |
|---|---:|---:|
| Sales revenue | \$800,000 | \$840,000 |
| Cost of goods sold | 480,000 | 520,000 |
| Operating expenses | 200,000 | 190,000 |

What were Bear's cost of goods sold variance and its operating income variance for Year 2, respectively?

- \$40,000 favorable; \$10,000 favorable
  > The operating income variance is right, but a cost that runs above budget lowers income, so the cost of goods sold variance is unfavorable.
- \$40,000 favorable; \$90,000 favorable
  > This reads the cost overrun as favorable and adds it to the \$40,000 sales variance and the \$10,000 operating expense variance. A cost variance is favorable only when actual cost is below budget.
- \$40,000 unfavorable; \$10,000 unfavorable
  > This treats the \$10,000 of operating expenses below budget as unfavorable. Spending less than planned raises income, so that variance is favorable, and the three variances net to \$10,000 favorable.
- [o] \$40,000 unfavorable; \$10,000 favorable
  > Cost of goods sold ran \$40,000 over budget, which lowers income. Operating income was \$130,000 against a budget of \$120,000, \$10,000 better than planned.

Budgeted operating income is \$800,000 - \$480,000 - \$200,000 = \$120,000, and actual operating income is \$840,000 - \$520,000 - \$190,000 = \$130,000, a \$10,000 favorable variance. It combines a \$40,000 favorable sales variance, a \$40,000 unfavorable cost of goods sold variance, and a \$10,000 favorable operating expense variance. Much of the cost overrun may simply come with the higher sales, which is why a variance tells you where to look rather than what went wrong.

</MultipleChoice>

### Variances That Come with Volume {/* #variances-that-come-with-volume */}

A company that sells more than it planned also pays more for the goods, so part of an unfavorable cost variance may be normal. Before you look for a problem, separate that part. Grizzly Inc. makes umbrellas and had a rainy year:

| Line Item | Budget | Actual | Variance | F / U |
|---|---:|---:|---:|:---:|
| Sales revenue | \$1,000,000 | \$1,100,000 | \$100,000 | F |
| Cost of goods sold | \$600,000 | \$715,000 | (\$115,000) | U |

In the budget, the goods cost 60% of sales (\$600,000 ÷ \$1,000,000). So the extra \$100,000 of sales should bring \$100,000 × 60% = \$60,000 of extra cost. The other \$55,000 is not explained by volume. That is the part to look into: perhaps materials cost more, or more of them were wasted.

```drawing
id: FIG-FAR-01708
# About half of the extra cost is normal
text: A bar. Grizzly's cost of goods sold was $115,000 over the budget. $60,000 of that comes with the extra sales, and $55,000 is still to explain.
slide: far/16.8/volume/3
stack max=115 Cost of goods sold: $115,000 over the budget
- gray 60 $60,000 ;; Comes with the // extra sales
- green 55 $55,000 ;; __Still to explain__
```

The gross margin gives the same answer. The budget had 40%, and the actual margin was 35% (\$385,000 ÷ \$1,100,000). Five points less on \$1,100,000 of sales is \$55,000. It works the other way around as well: when sales fall short, a favorable cost variance may only mean that the company made and sold less.

### Reading Variances with Care {/* #reading-variances-with-care */}

"Favorable" describes the effect on income, not whether the result is good. Panda's favorable COGS variance may simply reflect lower sales volume rather than better cost control, and advertising spending well below plan is a favorable cost variance that could signal underinvestment. Variances are also only as good as the budget behind them: an unrealistic budget produces misleading variances, a single period does not reveal trends, and netting favorable against unfavorable variances can hide problems. A variance tells you where to look; it does not explain why results differed from plan.

<RealExample logos="netflix" title="A forecast missed by one charge">

<Picture name="movie-night" />

Netflix gives a good example of where to look. For the third quarter of 2025, it [forecast](https://ir.netflix.net/files/doc_financials/2025/q2/FINAL-Q2-25-Shareholder-Letter.pdf) operating income of \$3.63 billion, and the [actual amount](https://ir.netflix.net/files/doc_financials/2025/q3/FINAL-Q3-25-Shareholder-Letter.pdf) was \$3.25 billion, an unfavorable variance of about \$0.38 billion. One item explains it: an expense of about \$0.62 billion in a dispute over taxes in Brazil (not income taxes), which was not in the forecast. We worked out that everything else, taken together, was about \$0.24 billion better than planned.

</RealExample>

<MultipleChoice id="MCQ-FAR-00871">

Bear Co. budgeted \$100,000 of advertising expense for Year 2 and spent \$60,000. Its sales revenue for Year 2 was 15% below budget. Which of the following statements about the advertising variance is most appropriate?

- Favorable, and evidence of better cost control
  > The label is right, but "favorable" describes only the effect on income. Spending far less than planned may reflect cuts that cost sales rather than efficiency, and sales did fall short.
- Unfavorable, because spending fell short of the plan
  > Spending less than budgeted on a cost makes income higher than planned, so the variance is favorable, whatever the reason for it.
- [o] Favorable, but possibly a sign of underinvestment
  > Actual cost was \$40,000 below budget, which raises income, so the variance is favorable. With sales also below budget, the cut may have cost Bear sales, so the variance shows where to look rather than proving good management.
- Unfavorable, because sales fell short of the budget
  > The sales shortfall is a separate, unfavorable revenue variance. The advertising variance compares actual with budgeted advertising cost, and spending less is favorable.

A cost variance is favorable when actual cost is below budget, because it makes income higher than planned: \$100,000 - \$60,000 = \$40,000 favorable. But "favorable" describes the effect on income, not whether the result is good. Advertising well below plan, in a year when sales fell 15% short of budget, may signal underinvestment rather than better cost control. A variance tells you where to look; it does not explain why results differed from plan.

</MultipleChoice>

### Testing a Reason Against the Numbers {/* #testing-a-reason-against-the-numbers */}

When a company misses its budget, its managers have reasons. An analyst checks each one against the numbers, and for that, dollars alone are not enough. You also need the number of units.

Panda Roastery Co. roasts coffee and sells it in bags. It planned \$100,000 of operating income and earned \$80,000:

| | Budget | Actual | Variance | F / U |
|---|---:|---:|---:|:---:|
| Bags sold | 50,000 | 45,000 | (5,000) | |
| Sales, at \$20 and \$22 a bag | \$1,000,000 | \$990,000 | (\$10,000) | U |
| Cost of goods sold, at \$12 and \$13 a bag | 600,000 | 585,000 | 15,000 | F |
| Advertising | 80,000 | 50,000 | 30,000 | F |
| Delivery, at \$2 and \$3 a bag | 100,000 | 135,000 | (35,000) | U |
| Wages and other costs | 120,000 | 140,000 | (20,000) | U |
| **Operating income** | **\$100,000** | **\$80,000** | **(\$20,000)** | **U** |

The budget was made for 50,000 bags, so compare the costs with what 45,000 bags should have cost. A budget that is changed to the actual number of units is a **flexible budget**. It changes only the **variable costs**, which grow with each unit, such as the beans and the delivery. **Fixed costs**, such as rent, stay the same. Now each reason can be checked:

- **"We bought cheaper beans."** The numbers reject it. At \$12 a bag, 45,000 bags should have cost \$540,000. They cost \$585,000, which is \$45,000 more. The variance is favorable only because the company sold 5,000 fewer bags, which saved 5,000 × \$12 = \$60,000.
- **"The higher price made up for most of the lost bags."** The numbers support it. Selling 5,000 fewer bags at the budgeted \$20 took \$100,000 from sales. Charging \$2 more on 45,000 bags brought back \$90,000. The small \$10,000 variance hides two large ones.
- **"We controlled our costs."** The numbers reject it. The \$30,000 cut in advertising covered part of \$55,000 of other costs over the budget (\$35,000 of delivery and \$20,000 of wages and other costs).
- **"Delivery cost too much."** The numbers support it. At \$2 a bag, 45,000 bags should have cost \$90,000 to deliver. They cost \$135,000, so delivery was \$45,000 too high, not only the \$35,000 in the table.

The same \$20,000 can now be sorted by reason. In the budget, each bag leaves \$20 - \$12 - \$2 = \$6, so 5,000 lost bags cost the company \$30,000 of income:

```drawing
id: FIG-FAR-01709
# The beans and the delivery used up the higher price
text: A running total of Panda Roastery's operating income, by reason. The budget is $100,000. Fewer bags take away $30,000. The higher price adds $90,000. The beans take away $45,000, and the delivery takes away another $45,000. The advertising cut adds $30,000, and wages and other costs take away $20,000. The actual result is $80,000.
slide: far/16.13/reasons/2
bridge h=430 $ min=0 max=170000
- (start) Budget | 100000
- Fewer // bags | -30000
- Higher // price | +90000
- Beans | -45000
- Delivery | -45000
- Ads | +30000
- Wages, // other | -20000
- (total) Actual | 80000
[phone]
table Operating income | Amount
- Budget | $100,000
- Fewer bags | (30,000)
- Higher price | 90,000
- Beans | (45,000)
- Delivery | (45,000)
- Advertising cut | 30,000
- Wages and other | (20,000)
- (total) Actual | $80,000
```

That is as far as the numbers go. They show that the beans and the delivery each cost \$1 more a bag, but not why. They also cannot show whether the 5,000 bags were lost because of the higher price or because of the missing advertising. Those are questions for the suppliers, the drivers, and the customers.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00872">

Kodiak Corp. is deciding whether to sell goods to Cub Entertainment on 30-day credit. Most of Cub's current assets are inventory that has been selling slowly. Which of the following ratios would best show whether Cub can pay Kodiak within 30 days?

- Current ratio
  > The current ratio counts all current assets, including the slow-moving inventory, so it would overstate how much Cub could pay soon.
- Debt-to-equity ratio
  > The debt-to-equity ratio measures long-term solvency, how a company is financed. Kodiak's question is about paying a bill within a month.
- Inventory turnover
  > Inventory turnover measures how quickly inventory sells, and the blueprint lists it with the liquidity ratios, but it does not compare Cub's liquid assets with what it owes, so it cannot show whether Cub can pay a bill within 30 days.
- [o] Quick ratio
  > The quick ratio compares cash, marketable securities, and receivables with current liabilities, leaving out the inventory that Cub may not be able to turn into cash in time.

A supplier deciding on short-term credit cares about liquidity: whether the customer can pay its current liabilities as they come due. When much of a company's current assets are slow-moving inventory, the current ratio overstates that ability, so the quick ratio, which leaves out inventory and prepaid expenses, is the better measure. Solvency ratios and turnover ratios answer different questions.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00873">

At December 31, Year 2, Grizzly Inc. had a current ratio of 2.5, a quick ratio of 1.5, and current liabilities of \$200,000. Its current assets consisted of cash, marketable securities, net accounts receivable, inventory, and \$20,000 of prepaid expenses. What was Grizzly's inventory at December 31, Year 2?

- [o] \$180,000
  > Current assets are \$500,000 and quick assets \$300,000; the \$200,000 difference is inventory plus prepaid expenses, so inventory is \$180,000.
- \$200,000
  > This treats the whole difference between current and quick assets as inventory. The quick ratio also leaves out the \$20,000 of prepaid expenses, so they are part of the difference.
- \$300,000
  > This is the quick assets: cash, marketable securities, and receivables (1.5 × \$200,000). Inventory is what the current ratio counts and the quick ratio does not.
- \$500,000
  > This is total current assets (2.5 × \$200,000). Inventory is only the part of current assets left out of the quick ratio, less the prepaid expenses.

Current assets are 2.5 × \$200,000 = \$500,000, and quick assets (cash, marketable securities, and net receivables) are 1.5 × \$200,000 = \$300,000. The \$200,000 difference consists of the assets the quick ratio excludes, inventory and prepaid expenses, so inventory is \$200,000 - \$20,000 = \$180,000.

```drawing
id: FIG-FAR-01531
# What the quick ratio leaves out is mostly inventory
text: A bar. Current assets: 2.5 times $200,000: $300,000 (quick: 1.5 times $200,000), $180,000 (inventory) and $20,000 (prepaid).
stack max=500000 Current assets: 2.5 times $200,000
- gray 300000 $300,000 ;; Quick: 1.5 times $200,000
- green 180000 $180,000 ;; Inventory
- dark 20000 $20,000 ;; Prepaid
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00874">

Polar Co. is looking for ways to shorten its cash conversion cycle. Other things equal, which of the following would shorten it?

- Giving customers 60 days instead of 30 to pay
  > Longer credit terms raise days sales outstanding, which lengthens the cycle: Polar waits longer for its cash.
- Holding larger safety stocks of inventory
  > Larger inventories raise days in inventory, which lengthens the cycle: cash stays tied up in goods longer.
- [o] Taking 45 days instead of 30 to pay suppliers
  > Paying suppliers later raises days payables outstanding, which the cycle subtracts, so the cycle gets shorter.
- Paying suppliers early to earn cash discounts
  > Paying early lowers days payables outstanding. The cycle subtracts DPO, so a lower DPO lengthens it, even if the discounts are worth taking.

The cash conversion cycle is days in inventory plus days sales outstanding minus days payables outstanding. It gets shorter when inventory sells faster, customers pay sooner, or Polar pays its suppliers later. Of the four choices, only taking longer to pay suppliers shortens it; the others raise days in inventory or days sales outstanding, or lower days payables outstanding.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00875">

Kodiak Partners reported net sales of \$1,500,000 and a gross profit margin of 40% for Year 2. Its inventory was \$160,000 at January 1, Year 2, and \$200,000 at December 31, Year 2. What was Kodiak's inventory turnover for Year 2?

- 3.33 times
  > This divides gross profit of \$600,000 by average inventory. Inventory turnover uses cost of goods sold, the other 60% of sales.
- 4.50 times
  > This uses ending inventory of \$200,000. Turnover compares a year's cost of goods sold with the average inventory held during the year.
- [o] 5.00 times
  > Cost of goods sold is 60% of \$1,500,000, or \$900,000, and average inventory is \$180,000, so turnover is 5.00 times.
- 8.33 times
  > This divides net sales by average inventory. Inventory is carried at cost, so turnover uses cost of goods sold.

A 40% gross profit margin means cost of goods sold is 60% of sales: \$1,500,000 × 60% = \$900,000. Average inventory is (\$160,000 + \$200,000) ÷ 2 = \$180,000, so inventory turnover is \$900,000 ÷ \$180,000 = 5.00 times, or about 73 days in inventory.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00876">

Panda Industries reported net sales of \$2,000,000 and a net profit margin of 9% for Year 2. Its income tax rate was 20%, and its interest expense was \$75,000. What was Panda's times interest earned ratio for Year 2?

- 2.4 times
  > This divides net income of \$180,000 by interest expense. Times interest earned uses EBIT, so income taxes and interest are added back first.
- 3.0 times
  > This divides income before taxes of \$225,000 by interest expense. EBIT is earnings before interest as well as taxes, so interest is added back too.
- 3.4 times
  > This adds back interest but not income taxes, dividing \$255,000 by interest expense. EBIT is earnings before taxes as well.
- [o] 4.0 times
  > Net income is \$180,000, income before taxes \$180,000 ÷ 0.80 = \$225,000, and EBIT \$225,000 + \$75,000 = \$300,000, which is 4.0 times interest.

Net income is 9% × \$2,000,000 = \$180,000. With a 20% tax rate, income before taxes is \$180,000 ÷ (1 - 0.20) = \$225,000. Adding back interest gives EBIT of \$300,000, and times interest earned is \$300,000 ÷ \$75,000 = 4.0 times.

```drawing
id: FIG-FAR-01532
# From net income back up to what covers the interest
text: Bars to compare. Earnings before interest and taxes: $300,000: $180,000 (net income: 9% of sales), $45,000 (tax: 20%) and $75,000 (interest). Interest, which they cover four times: $75,000.
stack max=300000 Earnings before interest and taxes: $300,000
- gray 180000 $180,000 ;; Net income: 9% of sales
- dark 45000 $45,000 ;; Tax: 20%
- green 75000 $75,000 ;; Interest
stack max=300000 Interest, which they cover four times
- green 75000 $75,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00877">

On December 31, Year 2, Polar Co. borrowed \$200,000 on a five-year note and immediately used the cash to buy back \$200,000 of its own common stock. What is the effect of the two transactions on Polar's return on assets and return on equity for Year 2, respectively?

- Decrease; increase
  > This counts the borrowed cash as an increase in assets. Polar spent it at once on the buyback, so total assets end where they started.
- [o] No effect; increase
  > Total assets and net income are unchanged, so return on assets is too. Equity falls by \$200,000 at year-end, which lowers average equity by \$100,000, so the same income is spread over less equity and return on equity rises.
- No effect; no effect
  > Return on assets is unchanged, but replacing equity with debt lowers equity. With the same net income, return on equity rises, as the higher equity multiplier shows.
- Increase; increase
  > This counts the cash paid for the shares as a decrease in assets but not the cash borrowed. The borrowing brought in the same \$200,000, so total assets are unchanged.

The note brings in \$200,000 of cash and the buyback pays it out, so total assets do not change; liabilities rise by \$200,000 and equity falls by \$200,000. Net income is unchanged because the note was signed on the last day of the year. Return on assets is unchanged. Return on equity divides net income by average equity, which is \$100,000 lower, half the \$200,000 drop at year-end, so return on equity rises. In DuPont terms, the net profit margin and total asset turnover are unchanged, and the higher equity multiplier raises return on equity.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00878">

Grizzly Inc. reported net income of \$860,000 for Year 2 and declared \$60,000 of dividends on its nonconvertible preferred stock. It had 180,000 shares of common stock outstanding on January 1, Year 2, and issued 40,000 more on July 1, Year 2. In December, Year 2, it paid common dividends of \$0.80 per share on all 220,000 shares. Its common stock closed the year at \$52 per share. What was Grizzly's price-to-earnings ratio for Year 2?

- 12.1
  > This uses EPS of \$4.30, computed without subtracting the preferred dividends. EPS measures the earnings available to common stockholders.
- [o] 13.0
  > EPS is (\$860,000 - \$60,000) ÷ 200,000 weighted average shares = \$4.00, and \$52 ÷ \$4.00 = 13.0.
- 14.3
  > This computes EPS with the 220,000 shares outstanding at year-end. Basic EPS uses the weighted average, and the 40,000 new shares were outstanding for only half the year.
- 16.7
  > This also subtracts the \$176,000 of common dividends from earnings. Only preferred dividends reduce the earnings available to common stockholders.

The weighted average number of common shares is 180,000 + 40,000 × 6/12 = 200,000. Basic EPS is (\$860,000 - \$60,000) ÷ 200,000 = \$4.00, and the price-to-earnings ratio is \$52 ÷ \$4.00 = 13.0. The common dividends are a distribution of earnings, so they do not affect EPS or the P/E ratio.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00879">

Bear Co. prepared the following budget for Year 2 and reported the following actual results:

| Line item | Budget | Actual |
|---|---:|---:|
| Sales revenue | \$1,000,000 | \$1,100,000 |
| Cost of goods sold | 600,000 | 682,000 |

What were Bear's gross profit variance and the change in its gross profit margin from budget to actual, respectively?

- [o] \$18,000 favorable; 2.0 points lower
  > Gross profit was \$418,000 against a budget of \$400,000, \$18,000 better than planned, but the margin fell from 40.0% to 38.0% of sales.
- \$18,000 favorable; 2.0 points higher
  > The variance is right, but the margin fell. Gross profit grew more slowly than sales, so each dollar of sales earned less gross profit: 38.0% against 40.0%.
- \$18,000 unfavorable; 2.0 points lower
  > The margin is right, but actual gross profit above budget raises income, so the variance is favorable even though the margin fell.
- \$82,000 unfavorable; 2.0 points lower
  > This is the cost of goods sold variance (\$682,000 - \$600,000). Gross profit also reflects the \$100,000 favorable sales variance, which more than offsets it.

Budgeted gross profit is \$1,000,000 - \$600,000 = \$400,000, a 40.0% margin. Actual gross profit is \$1,100,000 - \$682,000 = \$418,000, an \$18,000 favorable variance, but a margin of \$418,000 ÷ \$1,100,000 = 38.0%, 2.0 percentage points lower. Higher sales volume produced more gross profit even though costs grew faster than sales, which is why a favorable dollar variance can hide a weaker margin.

```drawing
id: FIG-FAR-01533
# A little more gross profit, from a lot more sales
text: Bars to compare. Budget: sales of $1,000,000: $600,000 (cost of goods sold) and $400,000 (gross profit: 40%). Actual: sales of $1,100,000: $682,000 (cost of goods sold) and $418,000 (gross profit: 38%).
stack max=1100000 Budget: sales of $1,000,000
- gray 600000 $600,000 ;; Cost of goods sold
- green 400000 $400,000 ;; Gross profit: 40%
stack max=1100000 Actual: sales of $1,100,000
- gray 682000 $682,000 ;; Cost of goods sold
- green 418000 $418,000 ;; Gross profit: __=yellow 38%__
```

</MultipleChoice>
