---
uid: far-sample-financial-statements
description: "A full set of sample financial statements for one company, showing how each statement ties to the others. Free FAR chapter with practice questions."
---

# Sample Financial Statements

<Picture name="linked-pages" />

The earlier chapters in this part take the financial statements one at a time. This chapter puts them side by side, because on the exam and in practice they are never read alone: net income on the income statement is a line in retained earnings, the change in cash on the balance sheet is the bottom line of the statement of cash flows, and the notes explain the amounts on every page.

The chapter starts with a complete, two-year set of statements for Bear Co., a wholesaler of outdoor gear: balance sheets, income statements, statements of comprehensive income, statements of changes in stockholders' equity, statements of cash flows, and selected notes. Every amount ties to the others, and a walkthrough after the statements traces each tie. The chapter ends with condensed statements from the latest annual reports of four public companies, Apple, Costco, JPMorgan Chase, and Consolidated Edison, to show what real statements look like and how a company's industry shapes them. A task-based simulation often hands you a trial balance or a partly finished statement, so it pays to know what a finished set looks like.

---

## Bear Co.'s Financial Statements {/* #bear-cos-financial-statements */}

<Picture name="warehouse" />

Bear Co. reports on the calendar year. Its statements are **comparative**: each shows the current year (Year 2) in the first column and the prior year (Year 1) in the second, so a reader can see what changed. GAAP encourages comparative statements, and the SEC requires them of public companies.

Year 1 was a quiet year for Bear: it bought equipment, paid a dividend, and made the annual payment on its term loan. In Year 2, Bear:

- Bought equipment for \$300,000 in cash, and more equipment by giving the supplier a \$200,000, 6% note on July 1.
- Sold equipment that cost \$200,000, with \$150,000 of accumulated depreciation, for \$65,000 in cash.
- Bought available-for-sale (AFS) debt securities for \$150,000, and sold others for \$110,000 that had cost \$100,000.
- Issued 10,000 shares of its \$1 par common stock at \$40 a share on July 1, and bought back 5,000 shares at \$45 a share on October 1, which it holds as treasury stock.
- Declared and paid a cash dividend of \$1.20 a share in December, on the 205,000 shares then outstanding.
- Paid \$100,000 of its term loan on December 31, as it does every year.

Bear's income tax rate is 25%, and it has no other comprehensive income items besides its AFS debt securities.

### Balance Sheets {/* #balance-sheets */}

Bear's balance sheet is **classified**: assets and liabilities are split into current and noncurrent, with a subtotal for each current group. Several lines carry details in their captions rather than in separate rows. Accounts receivable is shown net, with the allowance for credit losses in the caption; the AFS debt securities are at fair value, with their amortized cost in the caption; and the common stock line gives the par value and the numbers of shares authorized and issued. Bear holds its AFS securities as a long-term investment, so they are noncurrent.

```statement
Bear Co.
Balance Sheets
December 31, Year 2 and Year 1

| Year 2 | Year 1
# Assets
Current assets:
  Cash | $636,000 | $380,000
  Accounts receivable, net of allowance for credit losses of $31,000 and $25,000 | 649,000 | 575,000
  Inventories | 850,000 | 760,000
  Prepaid expenses | 50,000 | 45,000
---
    Total current assets | 2,185,000 | 1,760,000

Available-for-sale debt securities, at fair value (amortized cost of $438,000 and $388,000) | 460,000 | 408,000

Property, plant, and equipment:
  Land | 300,000 | 300,000
  Buildings and equipment | 2,950,000 | 2,650,000
  Less accumulated depreciation | (990,000) | (960,000)
---
    Property, plant, and equipment, net | 2,260,000 | 1,990,000

Patent, net of accumulated amortization of $80,000 and $60,000 | 120,000 | 140,000
---
Total assets | $5,025,000 | $4,298,000
===

# Liabilities and Stockholders' Equity
Current liabilities:
  Accounts payable | $460,000 | $400,000
  Accrued liabilities | 180,000 | 160,000
  Income taxes payable | 70,000 | 65,000
  Current portion of long-term debt | 120,000 | 100,000
---
    Total current liabilities | 830,000 | 725,000

Long-term debt, less current portion | 880,000 | 800,000
Deferred income taxes | 157,500 | 137,000
---
    Total liabilities | 1,867,500 | 1,662,000

Commitments and contingencies (Note 6)

Stockholders' equity:
  Common stock, $1 par value; 500,000 shares authorized; 210,000 and 200,000 shares issued | 210,000 | 200,000
  Additional paid-in capital | 1,190,000 | 800,000
  Retained earnings | 1,966,000 | 1,621,000
  Accumulated other comprehensive income | 16,500 | 15,000
  Treasury stock, at cost (5,000 shares in Year 2) | (225,000) | -
---
    Total stockholders' equity | 3,157,500 | 2,636,000
---
Total liabilities and stockholders' equity | $5,025,000 | $4,298,000
===
```

<Picture name="loan" />

A few conventions are worth noticing. A dollar sign appears on the first amount in each column and on the totals, not on every line. A single rule means the amounts above it are about to be added, and a double rule marks a final total. The **current portion of long-term debt**, \$120,000, is the part of Bear's debt due within a year of the balance sheet date: \$100,000 on the term loan and \$20,000 on the new note. The rest is long-term. The **commitments and contingencies** caption has no amount. It points readers to Note 6, which describes a lawsuit that Bear has not accrued (see [Contingencies and Commitments](../liabilities/contingencies.md)). **Treasury stock** is subtracted at cost, as the last component of equity.

<MultipleChoice id="MCQ-FAR-00977">

At December 31, Year 2, Bear Co. owes \$800,000 on a term loan, payable in installments of \$100,000 each December 31, and \$200,000 on a note given to a supplier in Year 2, payable in ten annual installments of \$20,000 each July 1, beginning in Year 3. What amount should Bear report as the current portion of long-term debt in its December 31, Year 2, balance sheet?

- \$20,000
  > This counts only the note's first installment. The term loan's \$100,000 installment due December 31, Year 3, is also due within one year.
- \$100,000
  > This counts only the term loan's installment and leaves out the note's \$20,000 due July 1, Year 3.
- [o] \$120,000
  > The installments due within one year of the balance sheet date are current: \$100,000 on the term loan and \$20,000 on the note.
- \$300,000
  > This classifies the whole note as current because it was issued this year. Only the installment due within one year is current; the other nine are long-term.

Debt is current to the extent it is due within one year of the balance sheet date (or the operating cycle, if longer). The term loan has \$100,000 due December 31, Year 3, and the note has \$20,000 due July 1, Year 3, so the current portion is \$120,000. The remaining \$880,000 (\$700,000 + \$180,000) is reported as long-term debt, less current portion.

```drawing
id: FIG-FAR-00729
# One payment on each debt falls within a year
text: A table. Term loan, Due in Year 3: $100,000; Due later: $700,000. Supplier's note, Due in Year 3: 20,000; Due later: 180,000. Total, Due in Year 3: $120,000; Due later: $880,000.
table | Due in Year 3 | Due later
- Term loan | $100,000 | $700,000
- Supplier's note | 20,000 | 180,000
- (total) Total | __$120,000__ | $880,000
```

</MultipleChoice>

### Income Statements {/* #income-statements */}

Bear uses the **multiple-step** format, with subtotals for gross profit and operating income (see [Income Statement](./income-statement.md)). The gain on the sale of equipment is in operating income, because a gain or loss on the sale of property, plant, and equipment belongs in that subtotal whenever the statement presents it. The gain on the AFS securities, interest income, and interest expense come from investing and financing rather than from selling outdoor gear, so they are other income and expense.

```statement
Bear Co.
Income Statements
Years Ended December 31, Year 2 and Year 1

| Year 2 | Year 1
Net sales | $6,000,000 | $5,400,000
Cost of goods sold | 3,600,000 | 3,240,000
---
Gross profit | 2,400,000 | 2,160,000

Operating expenses:
  Selling expenses | 900,000 | 810,000
  General and administrative expenses | 700,000 | 630,000
---
    Total operating expenses | 1,600,000 | 1,440,000
Gain on sale of equipment | 15,000 | -
---
Operating income | 815,000 | 720,000

Other income (expense):
  Interest income | 23,000 | 20,000
  Gain on sale of available-for-sale securities | 10,000 | -
  Interest expense | (60,000) | (60,000)
---
    Total other income (expense) | (27,000) | (40,000)
---
Income before income taxes | 788,000 | 680,000
Income tax expense | 197,000 | 170,000
---
Net income | $591,000 | $510,000
===

Earnings per share, basic and diluted | $2.90 | $2.55
===
Weighted-average shares outstanding | 203,750 | 200,000
```

<Picture name="shares" />

General and administrative expenses include depreciation (\$180,000 and \$160,000), amortization of the patent (\$20,000 each year), and credit loss expense (\$36,000 and \$30,000). Bear's shares are publicly traded, so it reports **earnings per share** on the face of the statement. Year 2's weighted-average shares are 200,000 + 10,000 × 6/12 - 5,000 × 3/12 = 203,750, and \$591,000 ÷ 203,750 = \$2.90. Bear has no potentially dilutive securities, so basic and diluted EPS are the same (see [Basic EPS](../specialized-reporting/public-company-reporting.md#basic-eps)).

<MultipleChoice id="MCQ-FAR-00978">

Bear Co.'s Year 2 records show gross profit of \$2,400,000, selling expenses of \$900,000, general and administrative expenses of \$700,000, a \$15,000 gain on the sale of equipment used in its warehouse, a \$10,000 gain on the sale of available-for-sale debt securities, interest income of \$23,000, and interest expense of \$60,000. What amount should Bear report as operating income in its Year 2 multiple-step income statement?

- \$800,000
  > This leaves out the gain on the equipment. A gain or loss on the sale of property, plant, and equipment is included in operating income when the statement presents that subtotal.
- [o] \$815,000
  > Gross profit of \$2,400,000, less \$1,600,000 of operating expenses, plus the \$15,000 gain on the equipment, which belongs in operating income.
- \$825,000
  > This also includes the \$10,000 gain on the securities. Bear holds the securities as an investment, not as part of its operations, so the gain is other income.
- \$848,000
  > This adds the gain on the securities and the interest income but not the interest expense. All three come from investing and financing, so all three go below operating income.

Operating income is gross profit less operating expenses, \$2,400,000 - \$900,000 - \$700,000 = \$800,000, plus the \$15,000 gain on the equipment, for \$815,000. A gain or loss on the sale of property, plant, and equipment is included in operating income whenever the statement presents that subtotal. The gain on the securities, the interest income, and the interest expense arise from investing and financing, so they are reported as other income and expense, below operating income.

```drawing
id: FIG-FAR-00730
# The equipment gain counts, and the securities gain does not
text: A running total: Gross profit, $2,400,000; selling, minus $900,000; general, minus $700,000; gain on equipment, plus $15,000; operating income, $815,000. The gain on the securities and the interest come after operating income.
bridge h=360 $
- (start) Gross // profit | 2400000
- Selling | -900000
- General | -700000
- Gain on // equipment | +15000
- (total) Operating // income | 815000
small The gain on the securities and the interest come after operating income.
[phone]
table | Amount
- Gross profit | $2,400,000
- Selling | (900,000)
- General | (700,000)
- Gain on equipment | 15,000
- (total) Operating income | $815,000
small The gain on the securities and the interest come after operating income.
```

</MultipleChoice>

### Statements of Comprehensive Income {/* #statements-of-comprehensive-income */}

Bear presents comprehensive income in a separate statement that immediately follows the income statement, one of the two formats GAAP allows (see [Comprehensive Income](./comprehensive-income.md#presenting-comprehensive-income)). It starts with net income, adds other comprehensive income (OCI) net of tax, and ends with comprehensive income.

```statement
Bear Co.
Statements of Comprehensive Income
Years Ended December 31, Year 2 and Year 1

| Year 2 | Year 1
Net income | $591,000 | $510,000

Other comprehensive income, net of tax:
  Unrealized gains on available-for-sale debt securities:
    Holding gains arising during the year, net of tax of $3,000 and $2,000 | 9,000 | 6,000
    Less reclassification of gain realized in net income, net of tax of $2,500 | (7,500) | -
---
      Other comprehensive income | 1,500 | 6,000
---
Comprehensive income | $592,500 | $516,000
===
```

The **reclassification adjustment** is the line to understand. The \$10,000 gain on the securities Bear sold built up in OCI while Bear held them, and it is in Year 2's net income now that Bear has sold them. Without the adjustment, the same gain would be counted in comprehensive income twice, so Bear takes it back out of OCI, net of its \$2,500 tax (see [Reclassification Adjustments](./comprehensive-income.md#reclassification-adjustments)).

<MultipleChoice id="MCQ-FAR-00979">

Bear Co. holds available-for-sale debt securities. During Year 2, unrealized holding gains on them of \$12,000 before tax arose, and Bear sold some of them, realizing a \$10,000 gain that had been included in accumulated other comprehensive income. Bear's income tax rate is 25%, and its accumulated other comprehensive income was \$15,000 at the beginning of Year 2. What amount should Bear report as other comprehensive income for Year 2?

- [o] \$1,500
  > Holding gains of \$12,000 less the \$10,000 reclassification is \$2,000 before tax, or \$1,500 after the 25% tax.
- \$2,000
  > This is the amount before tax. Items of other comprehensive income are reported net of tax: \$2,000 × (1 - 25%).
- \$9,000
  > This reports the holding gains net of tax but leaves out the reclassification adjustment. The \$10,000 gain is now in net income, so it is taken out of OCI to avoid counting it twice.
- \$16,500
  > This is the ending balance of accumulated other comprehensive income, \$15,000 + \$1,500. OCI is the change for the year, not the balance.

Other comprehensive income is the year's unrealized holding gains less the reclassification of the gain realized on the sale, net of tax: (\$12,000 - \$10,000) × (1 - 25%) = \$1,500. Bear adds it to the \$15,000 beginning balance of accumulated other comprehensive income, which ends Year 2 at \$16,500.

```drawing
id: FIG-FAR-00731
# The balance went from $15,000 to $16,500, up $1,500
text: A running total: Beginning balance, $15,000; new gains, plus $9,000; realized gain, minus $7,500; ending balance, $16,500. Accumulated other comprehensive income. Both gains are net of 25% tax.
bridge h=360 $
- (start) Beginning // balance | 15000
- New gains | +9000
- Realized // gain | -7500
- (total) Ending // balance | 16500
small Accumulated other comprehensive income. Both gains are net of 25% tax.
[phone]
table | Amount
- Beginning balance | $15,000
- New gains | 9,000
- Realized gain | (7,500)
- (total) Ending balance | $16,500
small Accumulated other comprehensive income. Both gains are net of 25% tax.
```

</MultipleChoice>

### Statements of Changes in Stockholders' Equity {/* #statements-of-changes-in-stockholders-equity */}

This statement has a column for each component of equity and a row for each kind of change, so it explains how every equity line on the balance sheet got from one year's balance to the next (see [Statement of Changes in Stockholders' Equity](./statement-of-changes-in-stockholders-equity.md)). It covers both years, so it starts with the balances at the end of Year 0.

```statement
Bear Co.
Statements of Changes in Stockholders' Equity
Years Ended December 31, Year 2 and Year 1

| Common stock | Additional paid-in capital | Retained earnings | Accumulated other comprehensive income | Treasury stock | Total
Balance, December 31, Year 0 | $200,000 | $800,000 | $1,311,000 | $9,000 | - | $2,320,000
Net income | | | 510,000 | | | 510,000
Other comprehensive income | | | | 6,000 | | 6,000
Cash dividends, $1.00 per share | | | (200,000) | | | (200,000)
| --- | --- | --- | --- | --- | ---
Balance, December 31, Year 1 | 200,000 | 800,000 | 1,621,000 | 15,000 | - | 2,636,000
Net income | | | 591,000 | | | 591,000
Other comprehensive income | | | | 1,500 | | 1,500
Issued 10,000 shares at $40 | 10,000 | 390,000 | | | | 400,000
Bought 5,000 treasury shares at $45 | | | | | (225,000) | (225,000)
Cash dividends, $1.20 per share | | | (246,000) | | | (246,000)
| --- | --- | --- | --- | --- | ---
Balance, December 31, Year 2 | $210,000 | $1,190,000 | $1,966,000 | $16,500 | $(225,000) | $3,157,500
===
```

<Picture name="buy-back" />

Read across a row to see what one event did to each component: the stock issue added \$10,000 at par to common stock and the other \$390,000 to additional paid-in capital. Read down a column to see the roll-forward of one balance. The Net income and Other comprehensive income rows come straight from the two statements before this one, and the Year 2 balances are the equity lines on the balance sheet. The dividend is \$1.20 on the 205,000 shares outstanding when it was declared: 210,000 issued less 5,000 in the treasury. Treasury shares receive no dividends.

The Year 2 rows of the retained earnings column, read down, have net income going in and dividends coming out:

```drawing
id: FIG-FAR-00084
# Retained earnings, from one year-end to the next
text: Bear Co.'s retained earnings of $1,621,000 at the end of Year 1, plus net income of $591,000, less dividends of $246,000, comes to $1,966,000 at the end of Year 2.
slide: far/1.3/income/2
bridge h=380 $
- (start) End of Year 1 | 1621000
- Net income | +591000
- Dividends | -246000
- (total) End of Year 2 | 1966000
[phone]
stack max=2212000 What there was
- gray 1621000 $1,621,000 ;; End of Year 1
- green 591000 $591,000 ;; Net income
stack max=2212000 Where it went
- dark 246000 $246,000 ;; Dividends
- gray 1966000 $1,966,000 ;; Still there at the end of Year 2
```

<MultipleChoice id="MCQ-FAR-00980">

At December 31, Year 1, Bear Co. had retained earnings of \$1,621,000 and 200,000 shares of common stock outstanding. In Year 2, it reported net income of \$591,000 and other comprehensive income of \$1,500, issued 10,000 shares, bought 5,000 treasury shares for \$225,000, and then paid a cash dividend of \$1.20 per share. What amount should Bear report as retained earnings in its December 31, Year 2, balance sheet?

- \$1,741,000
  > This also subtracts the \$225,000 cost of the treasury stock. Under the cost method, treasury stock is a separate deduction from equity, not a reduction of retained earnings.
- \$1,960,000
  > This computes the dividend on the 210,000 shares issued, \$252,000. Treasury shares receive no dividends, so the dividend is paid on the 205,000 shares outstanding.
- [o] \$1,966,000
  > Beginning retained earnings of \$1,621,000, plus net income of \$591,000, less dividends of \$246,000 (\$1.20 × 205,000 shares outstanding).
- \$1,972,000
  > This computes the dividend on the 200,000 shares outstanding at the beginning of the year, \$240,000. The dividend is paid on the shares outstanding when it is declared, 205,000.

Retained earnings increases by net income and decreases by dividends. When Bear declared the dividend, it had 210,000 shares issued and 5,000 in the treasury, so 205,000 shares were outstanding and the dividend was \$1.20 × 205,000 = \$246,000. Retained earnings is \$1,621,000 + \$591,000 - \$246,000 = \$1,966,000. Other comprehensive income goes to accumulated other comprehensive income, not to retained earnings.

```drawing
id: FIG-FAR-00732
# The dividend goes only to shares still outstanding
text: A running total: January 1, 200,000; issued, plus 10,000; bought back, minus 5,000; paid a dividend, 205,000. 205,000 × $1.20 = $246,000.
bridge h=360 min=190000
- (start) January 1 | 200000
- Issued | +10000
- Bought back | -5000
- (total) Paid a // dividend | 205000
small The columns start at 190,000 shares. 205,000 × $1.20 = $246,000
[phone]
table | Shares
- January 1 | 200,000
- Issued | 10,000
- Bought back | (5,000)
- (total) Paid a dividend | 205,000
small 205,000 × $1.20 = $246,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00981">

On October 1, Year 2, Bear Co. bought back 5,000 shares of its \$1 par common stock for \$45 a share. It accounts for treasury stock by the cost method and still holds the shares at year-end. How should Bear report the shares in its December 31, Year 2, balance sheet?

- As a \$225,000 noncurrent investment
  > Treasury stock is not an asset. A company cannot own itself, so the shares reduce equity rather than adding an investment.
- As a \$225,000 reduction of retained earnings
  > Buying treasury stock under the cost method does not touch retained earnings. The cost goes to a separate treasury stock account.
- As a \$5,000 reduction of common stock
  > This removes the shares at par, as a retirement or the par value method would. Under the cost method the shares are carried at their cost in their own account, and common stock stays at the par of the shares issued.
- [o] As a \$225,000 deduction from equity
  > Under the cost method, treasury stock is carried at its cost of 5,000 × \$45 and subtracted in arriving at total stockholders' equity.

Under the cost method, the purchase of treasury stock is debited to a treasury stock account at cost, \$225,000, and the balance sheet shows it as a deduction in stockholders' equity, usually after the other components. Common stock still shows all 210,000 shares issued, at par; the caption or a note says how many are held in the treasury.

```drawing
id: FIG-FAR-00733
# Bear cannot own a part of itself
text: A table. An investment?: No: own shares are not an asset. A cut in retained earnings?: No: it is not a dividend. A cut in common stock?: No: the shares are still issued. A deduction from equity?: Yes, at cost: $225,000.
table Could it be | Answer
- An investment? | No: own shares are not an asset
- A cut in retained earnings? | No: it is not a dividend
- A cut in common stock? | No: the shares are still issued
- A deduction from equity? | __Yes, at cost: $225,000__
```

</MultipleChoice>

### Statements of Cash Flows {/* #statements-of-cash-flows */}

Bear reports operating activities by the **indirect method**: it starts with net income, removes noncash items and gains, and adjusts for changes in working capital (see [The Indirect Method](./statement-of-cash-flows.md#the-indirect-method)). Investing and financing activities list the actual cash received and paid. The supplemental disclosures at the bottom give interest and income taxes paid, which the indirect method does not show, and the equipment bought with a note, which used no cash.

```statement
Bear Co.
Statements of Cash Flows
Years Ended December 31, Year 2 and Year 1

| Year 2 | Year 1
Cash flows from operating activities:
  Net income | $591,000 | $510,000
  Adjustments to reconcile net income to net cash provided by operating activities:
    Depreciation | 180,000 | 160,000
    Amortization of patent | 20,000 | 20,000
    Gain on sale of equipment | (15,000) | -
    Gain on sale of available-for-sale securities | (10,000) | -
    Deferred income taxes | 20,000 | 15,000
    Changes in operating assets and liabilities:
      Accounts receivable, net | (74,000) | (75,000)
      Inventories | (90,000) | (60,000)
      Prepaid expenses | (5,000) | (5,000)
      Accounts payable | 60,000 | 50,000
      Accrued liabilities | 20,000 | 10,000
      Income taxes payable | 5,000 | 5,000
---
        Net cash provided by operating activities | 702,000 | 630,000

Cash flows from investing activities:
  Purchases of property and equipment | (300,000) | (250,000)
  Proceeds from sale of equipment | 65,000 | -
  Purchases of available-for-sale securities | (150,000) | -
  Proceeds from sale of available-for-sale securities | 110,000 | -
---
    Net cash used in investing activities | (275,000) | (250,000)

Cash flows from financing activities:
  Proceeds from issuance of common stock | 400,000 | -
  Purchase of treasury stock | (225,000) | -
  Cash dividends paid | (246,000) | (200,000)
  Repayment of long-term debt | (100,000) | (100,000)
---
    Net cash used in financing activities | (171,000) | (300,000)
---
Net increase in cash | 256,000 | 80,000
Cash at beginning of year | 380,000 | 300,000
---
Cash at end of year | $636,000 | $380,000
===

Supplemental disclosures:
  Interest paid | $60,000 | $60,000
  Income taxes paid | 172,000 | 150,000
  Equipment acquired by issuing a note payable | 200,000 | -
```

The two gains are subtracted in operating activities because the cash from both sales, gain included, is reported in investing activities. Counting the gains in net income as well would count that cash twice. Deferred income taxes are added back because \$20,000 of Year 2's tax expense is not owed until later years. The change in accounts receivable is the change in the net balance, which also takes care of credit loss expense, a noncash charge.

<MultipleChoice id="MCQ-FAR-00982">

During Year 2, Bear Co. bought equipment for \$300,000 in cash and acquired more equipment by issuing a \$200,000 note to the supplier. It sold equipment that cost \$200,000, with accumulated depreciation of \$150,000, for \$65,000 in cash. It also bought available-for-sale debt securities for \$150,000 and sold others for \$110,000, realizing a \$10,000 gain. What amount should Bear report as net cash used in investing activities in its Year 2 statement of cash flows?

- [o] \$275,000
  > Cash paid for equipment and securities, \$450,000, less cash received from the two sales, \$175,000. The equipment bought with the note used no cash.
- \$290,000
  > This reports the equipment sale at its \$50,000 book value. Investing activities show the \$65,000 of cash received; the \$15,000 gain is subtracted from net income in operating activities.
- \$385,000
  > This leaves out the \$110,000 received from selling the securities. Sales of available-for-sale securities are investing inflows.
- \$475,000
  > This counts the equipment bought with the \$200,000 note. No cash changed hands, so it is disclosed as a noncash investing and financing activity, not reported in the statement.

Investing activities report the cash paid and received for long-term assets and investments: -\$300,000 for equipment, +\$65,000 from the equipment sale, -\$150,000 for securities, and +\$110,000 from the securities sale, a net outflow of \$275,000. The equipment acquired with the note is a noncash investing and financing activity, disclosed separately.

```drawing
id: FIG-FAR-00734
# Only the cash counts, in and out
text: A table. Equipment, Cash in: $65,000; Cash out: $300,000. Securities, Cash in: 110,000; Cash out: 150,000. Supplier's note, Cash in: 0; Cash out: 0. Total, Cash in: $175,000; Cash out: $450,000. $450,000 - $175,000 = $275,000 used.
table | Cash in | Cash out
- Equipment | $65,000 | $300,000
- Securities | 110,000 | 150,000
- Supplier's note | 0 | 0
- (total) Total | $175,000 | $450,000
small $450,000 - $175,000 = $275,000 used
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00983">

Bear Co.'s Year 2 net income was \$591,000 after depreciation of \$180,000, patent amortization of \$20,000, deferred income tax expense of \$20,000, and gains of \$15,000 on the sale of equipment and \$10,000 on the sale of available-for-sale securities. Its receivables, inventories, and prepaid expenses increased by \$169,000, and its accounts payable and accrued liabilities by \$85,000. What amount should Bear report as net cash provided by operating activities?

- [o] \$702,000
  > \$591,000 + \$180,000 + \$20,000 - \$15,000 - \$10,000 + \$20,000 - \$169,000 + \$85,000.
- \$727,000
  > This leaves the two gains in. Their cash is reported in investing activities, so they are subtracted from net income.
- \$752,000
  > This adds the gains back as if they were noncash expenses. A gain increased net income, so it is subtracted.
- \$786,000
  > This adjusts for the noncash items but not for the changes in working capital: the \$169,000 increase in operating assets is subtracted and the \$85,000 increase in operating liabilities is added.

Start with net income of \$591,000. Add depreciation, amortization, and deferred tax expense (\$220,000), which reduced net income without using cash; subtract the gains (\$25,000), whose cash is in investing activities; subtract the increase in operating assets (\$169,000); and add the increase in operating liabilities (\$85,000). Net cash provided by operating activities is \$702,000.

```drawing
id: FIG-FAR-00735
# From net income to the cash behind it
text: A running total: Net income, $591,000; noncash expenses, plus $220,000; gains, minus $25,000; operating assets, minus $169,000; operating liabilities, plus $85,000; operating cash, $702,000.
bridge h=360 min=400000 $
- (start) Net // income | 591000
- Noncash // expenses | +220000
- Gains | -25000
- Operating // assets | -169000
- Operating // liabilities | +85000
- (total) Operating // cash | 702000
small The columns start at $400,000.
[phone]
table | Amount
- Net income | $591,000
- Noncash expenses | 220,000
- Gains | (25,000)
- Operating assets | (169,000)
- Operating liabilities | 85,000
- (total) Operating cash | $702,000
```

</MultipleChoice>

### Selected Notes {/* #selected-notes */}

<Picture name="notes" />

A complete set of statements includes notes, and a real set runs to many pages (see [Notes to Financial Statements](./notes-to-financial-statements.md)). These are the notes behind the amounts above, shortened.

**Note 1: Summary of significant accounting policies.** Bear sells outdoor gear to retailers and recognizes revenue when it ships the goods, the point at which control passes to the customer. Inventories are stated at the lower of cost (first-in, first-out) and net realizable value. Property, plant, and equipment is stated at cost and depreciated by the straight-line method over 30 years for buildings and 5 to 10 years for equipment. The patent is amortized by the straight-line method over its 10-year useful life. Available-for-sale debt securities are stated at fair value, with unrealized gains and losses, net of tax, reported in other comprehensive income.

**Note 2: Available-for-sale debt securities.** Bear's securities are corporate bonds, measured at fair value with Level 2 inputs. In Year 2, Bear sold bonds for \$110,000 and realized a gross gain of \$10,000, determined by specific identification.

```statement
Available-for-sale debt securities

| Year 2 | Year 1
Amortized cost | $438,000 | $388,000
Gross unrealized gains | 22,000 | 20,000
---
Fair value | $460,000 | $408,000
===
```

**Note 3: Property, plant, and equipment.** Depreciation expense was \$180,000 in Year 2 and \$160,000 in Year 1.

```statement
Property, plant, and equipment

| Year 2 | Year 1
Land | $300,000 | $300,000
Buildings | 1,500,000 | 1,500,000
Equipment | 1,450,000 | 1,150,000
---
  Total, at cost | 3,250,000 | 2,950,000
Less accumulated depreciation | (990,000) | (960,000)
---
Property, plant, and equipment, net | $2,260,000 | $1,990,000
===
```

**Note 4: Long-term debt.** The term loan and the note both bear interest at 6%, paid each June 30 and December 31. Principal payments due in each of Years 3 through 7 are \$120,000, and \$400,000 is due after Year 7.

```statement
Long-term debt

| Year 2 | Year 1
Term loan, payable $100,000 each December 31 through Year 10 | $800,000 | $900,000
Note payable to an equipment supplier, payable $20,000 each July 1, Year 3 through Year 12 | 200,000 | -
---
  Total long-term debt | 1,000,000 | 900,000
Less current portion | (120,000) | (100,000)
---
Long-term debt, less current portion | $880,000 | $800,000
===
```

**Note 5: Income taxes.** Bear's federal and state income taxes combine to a rate of 25%, and it has no permanent differences, so its effective rate is also 25%. To keep the example short, its only temporary differences are depreciation, which is faster for tax purposes, and the unrealized gains on its AFS securities, which are taxed when the securities are sold.

```statement
Income taxes

| Year 2 | Year 1
Current tax expense | $177,000 | $155,000
Deferred tax expense | 20,000 | 15,000
---
Income tax expense | $197,000 | $170,000
===

Deferred tax liabilities at December 31:
  Property, plant, and equipment | $152,000 | $132,000
  Unrealized gains on available-for-sale securities | 5,500 | 5,000
---
    Deferred income taxes | $157,500 | $137,000
===
```

**Note 6: Contingencies.** In Year 2, a former distributor sued Bear for \$300,000, claiming that Bear ended their agreement without cause. Bear's counsel believes a loss is reasonably possible but not probable and estimates the possible loss at \$0 to \$300,000. Bear has accrued no liability.

The income tax note shows a tie that is easy to miss. The deferred tax liability grew by \$20,500, but deferred tax expense is only \$20,000. The other \$500 is the tax on Year 2's \$2,000 net unrealized gain, and it is charged to other comprehensive income along with the gain, not to income tax expense.

<MultipleChoice id="MCQ-FAR-00984">

Bear Co.'s deferred tax liability was \$137,000 at December 31, Year 1, and \$157,500 at December 31, Year 2. Of the increase, \$500 arose from unrealized gains on available-for-sale debt securities, which Bear reports in other comprehensive income; the rest arose from depreciation. Bear's current income tax expense for Year 2 was \$177,000. What amount should Bear report as total income tax expense in its Year 2 income statement?

- \$157,000
  > This subtracts the deferred tax expense from the current tax expense. An increase in a deferred tax liability adds to income tax expense.
- \$177,000
  > This is only the current tax expense. The \$20,000 increase in the deferred tax liability from depreciation is deferred tax expense.
- [o] \$197,000
  > Current tax expense of \$177,000 plus deferred tax expense of \$20,000, the increase in the liability from depreciation.
- \$197,500
  > This includes the \$500 of deferred tax on the unrealized gains. That tax is charged to other comprehensive income along with the gains, not to income tax expense.

Total income tax expense is current tax expense plus deferred tax expense. The deferred tax liability increased by \$20,500, but \$500 of the increase is the tax on unrealized gains reported in other comprehensive income, so it goes to OCI. Deferred tax expense is the \$20,000 increase from depreciation, and total income tax expense is \$177,000 + \$20,000 = \$197,000.

```drawing
id: FIG-FAR-00736
# The tax follows the income it belongs to
text: A table. Current tax, In net income: $177,000. Deferred, on depreciation, In net income: 20,000. Deferred, on securities, In OCI: $500. Tax, In net income: $197,000; In OCI: $500.
table | In net income | In OCI
- Current tax | $177,000 |
- Deferred, on depreciation | 20,000 |
- Deferred, on securities | | __$500__
- (total) Tax | $197,000 | $500
```

</MultipleChoice>

---

## How the Statements Tie Together {/* #how-the-statements-tie-together */}

<Picture name="magnifier" />

The statements are built from one set of accounts, so they have to agree with each other. Checking that they do is the fastest way to find an error in a set you have prepared, and many simulations are built on exactly these links. There are three kinds of ties.

**Flows from one statement to the next.** Net income from the income statement is the first line of the statement of comprehensive income, the net income row of the retained earnings column, and the first line of operating activities. OCI goes to the AOCI column. The ending balances in the statement of changes in equity are the equity lines on the balance sheet, and the ending cash on the statement of cash flows is the cash on the balance sheet.

```drawing
id: FIG-FAR-00085
# Bear's numbers show up on more than one statement
text: Five statements for Bear Co. in Year 2, with arrows from one to the next. Net income of $591,000 goes from the income statement to the statement of comprehensive income and the statement of cash flows. Net income and other comprehensive income of $1,500 go on to the statement of changes in equity. Its ending equity of $3,157,500 goes to the balance sheet, where it includes retained earnings of $1,966,000 and accumulated other comprehensive income of $16,500. Ending cash of $636,000 goes from the statement of cash flows to the balance sheet.
slide: far/1.3/income
svg w=1800 h=528
<path d="M552 186H585V90H618M606 82L618 90L606 98" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M1182 90H1248M1236 82L1248 90L1236 98" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M1182 138H1248M1236 130L1248 138L1236 146" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M480 212V282M472 270L480 282L488 270" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M1740 212V282M1732 270L1740 282L1748 270" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M552 466H900V370H1248M1236 362L1248 370L1236 378" style="fill:none;stroke:var(--green);stroke-width:4" />
<g><text x="0" y="34" font-weight="500">Income statement</text><line x1="0" y1="52" x2="540" y2="52" style="stroke:var(--text);stroke-width:3" /></g>
<text x="0" y="100">Income before taxes</text><text x="540" y="100" text-anchor="end">788,000</text>
<text x="0" y="148">Income tax expense</text><text x="540" y="148" text-anchor="end">(197,000)</text>
<text x="0" y="196">Net income</text><text x="540" y="196" text-anchor="end">591,000</text>
<g><text x="630" y="34" font-weight="500">Comprehensive income</text><line x1="630" y1="52" x2="1170" y2="52" style="stroke:var(--text);stroke-width:3" /></g>
<text x="630" y="100">Net income</text><text x="1170" y="100" text-anchor="end">591,000</text>
<text x="630" y="148">OCI</text><text x="1170" y="148" text-anchor="end">1,500</text>
<text x="630" y="196">Total</text><text x="1170" y="196" text-anchor="end">592,500</text>
<g><text x="1260" y="34" font-weight="500">Changes in equity</text><line x1="1260" y1="52" x2="1800" y2="52" style="stroke:var(--text);stroke-width:3" /></g>
<text x="1260" y="100">Net income</text><text x="1800" y="100" text-anchor="end">591,000</text>
<text x="1260" y="148">OCI</text><text x="1800" y="148" text-anchor="end">1,500</text>
<text x="1260" y="196">Ending equity</text><text x="1800" y="196" text-anchor="end">3,157,500</text>
<g><text x="0" y="314" font-weight="500">Cash flows</text><line x1="0" y1="332" x2="540" y2="332" style="stroke:var(--text);stroke-width:3" /></g>
<text x="0" y="380">Net income</text><text x="540" y="380" text-anchor="end">591,000</text>
<text x="0" y="428">Change in cash</text><text x="540" y="428" text-anchor="end">256,000</text>
<text x="0" y="476">Ending cash</text><text x="540" y="476" text-anchor="end">636,000</text>
<g><text x="1260" y="314" font-weight="500">Balance sheet</text><line x1="1260" y1="332" x2="1800" y2="332" style="stroke:var(--text);stroke-width:3" /></g>
<text x="1260" y="380">Cash</text><text x="1800" y="380" text-anchor="end">636,000</text>
<text x="1260" y="428">Retained earnings</text><text x="1800" y="428" text-anchor="end">1,966,000</text>
<text x="1260" y="476">AOCI</text><text x="1800" y="476" text-anchor="end">16,500</text>
<text x="1260" y="524">Total equity</text><text x="1800" y="524" text-anchor="end">3,157,500</text>
small OCI is other comprehensive income, and AOCI is its running total
[phone]
svg h=823
<path d="M373 186H387V90H402M390 82L402 90L390 98" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M315 212V282M307 270L315 282L323 270" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M770 212V282M762 270L770 282L778 270" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M315 492V562M307 550L315 562L323 550" style="fill:none;stroke:var(--green);stroke-width:4" />
<path d="M770 492V562M762 550L770 562L778 550" style="fill:none;stroke:var(--green);stroke-width:4" />
<g><text x="0" y="34" font-weight="500">Income statement</text><line x1="0" y1="52" x2="365" y2="52" style="stroke:var(--text);stroke-width:3" /></g>
<text x="0" y="100">Before taxes</text><text x="365" y="100" text-anchor="end">788,000</text>
<text x="0" y="148">Tax</text><text x="365" y="148" text-anchor="end">(197,000)</text>
<text x="0" y="196">Net income</text><text x="365" y="196" text-anchor="end">591,000</text>
<g><text x="410" y="34" font-weight="500">Comprehensive income</text><line x1="410" y1="52" x2="820" y2="52" style="stroke:var(--text);stroke-width:3" /></g>
<text x="410" y="100">Net income</text><text x="820" y="100" text-anchor="end">591,000</text>
<text x="410" y="148">OCI</text><text x="820" y="148" text-anchor="end">1,500</text>
<text x="410" y="196">Total</text><text x="820" y="196" text-anchor="end">592,500</text>
<g><text x="0" y="314" font-weight="500">Cash flows</text><line x1="0" y1="332" x2="365" y2="332" style="stroke:var(--text);stroke-width:3" /></g>
<text x="0" y="380">Net income</text><text x="365" y="380" text-anchor="end">591,000</text>
<text x="0" y="428">Net change</text><text x="365" y="428" text-anchor="end">256,000</text>
<text x="0" y="476">Ending cash</text><text x="365" y="476" text-anchor="end">636,000</text>
<g><text x="410" y="314" font-weight="500">Changes in equity</text><line x1="410" y1="332" x2="820" y2="332" style="stroke:var(--text);stroke-width:3" /></g>
<text x="410" y="380">Net income</text><text x="820" y="380" text-anchor="end">591,000</text>
<text x="410" y="428">OCI</text><text x="820" y="428" text-anchor="end">1,500</text>
<text x="410" y="476">Ending equity</text><text x="820" y="476" text-anchor="end">3,157,500</text>
<g><text x="0" y="594" font-weight="500">Balance sheet</text><line x1="0" y1="612" x2="820" y2="612" style="stroke:var(--text);stroke-width:3" /></g>
<text x="0" y="660">Cash</text><text x="820" y="660" text-anchor="end">636,000</text>
<text x="0" y="708">Retained earnings</text><text x="820" y="708" text-anchor="end">1,966,000</text>
<text x="0" y="756">AOCI</text><text x="820" y="756" text-anchor="end">16,500</text>
<text x="0" y="804">Total equity</text><text x="820" y="804" text-anchor="end">3,157,500</text>
small OCI is other comprehensive income, and AOCI is its running total
```

**Roll-forwards.** Every balance sheet account moves from its beginning balance to its ending balance through the year's activity, and that activity shows up somewhere else in the set. Bear's Year 2 roll-forwards:

| Account | Beginning | Activity | Ending |
|---|---:|---|---:|
| Retained earnings | \$1,621,000 | + Net income \$591,000 - Dividends \$246,000 | \$1,966,000 |
| Accumulated other comprehensive income | \$15,000 | + OCI \$1,500 | \$16,500 |
| Cash | \$380,000 | + Net increase \$256,000 | \$636,000 |
| Buildings and equipment | \$2,650,000 | + Purchases \$300,000 + Bought with note \$200,000 - Sold \$200,000 | \$2,950,000 |
| Accumulated depreciation | \$960,000 | + Depreciation \$180,000 - Removed on sale \$150,000 | \$990,000 |
| AFS debt securities | \$408,000 | + Purchases \$150,000 - Sold \$110,000 + Holding gains \$12,000 | \$460,000 |
| Long-term debt (including current portion) | \$900,000 | + New note \$200,000 - Repaid \$100,000 | \$1,000,000 |
| Deferred income taxes | \$137,000 | + Deferred tax expense \$20,000 + Tax on OCI \$500 | \$157,500 |
| Income taxes payable | \$65,000 | + Current tax expense \$177,000 - Taxes paid \$172,000 | \$70,000 |

The AFS securities sold had a carrying amount of \$110,000, their fair value at the end of Year 1, which is what they sold for.

<Picture name="cash" />

**Working capital in the indirect method.** Each change in a current operating asset or liability on the balance sheet appears in operating activities: accounts receivable, net, rose \$74,000 (from \$575,000 to \$649,000), so \$74,000 of sales were not yet collected and are subtracted; accounts payable rose \$60,000, so \$60,000 of purchases had not been paid and the increase is added. The same changes, run the other way, give the direct method's figures. For example, Bear collected \$5,890,000 from customers: the \$600,000 of gross receivables at the start of the year, plus sales of \$6,000,000, less \$30,000 written off, less the \$680,000 still owed at year-end.

```drawing
id: FIG-FAR-00086
# The account shows what Bear collected
text: A T account of Bear Co.'s accounts receivable before the allowance. It starts at $600,000, goes up by sales of $6,000,000, and goes down by $30,000 written off and $5,890,000 collected, to end at $680,000.
slide: far/2.11/accounts/2
tacct Accounts receivable, before the allowance
- left Start | 600,000
- left Sales | 6,000,000
- right Written off | 30,000
- right __Collected__ | 5,890,000
- left (total) End | 680,000
```

:::tip[When a set will not tie]

Work from the balance sheet. If assets do not equal liabilities plus equity, roll forward retained earnings and AOCI first, since most errors in a set land there. If the statement of cash flows does not end at the balance sheet's cash, compare each balance sheet change with its line in the statement: an account that changed with no line to explain it, or a noncash item reported as cash, is usually the cause.

:::

<RealExample logos="spirit-airlines" title="The right total, from the wrong sections">

A set can also tie and still be wrong. In March 2020, Spirit Airlines said that its 2019 statement of cash flows had \$142.1 million in the wrong section. When it was corrected, cash provided by operating activities went from \$409.2 million to \$551.3 million, and cash used in investing activities from \$314.8 million to \$456.9 million. The decrease in cash was \$25.8 million both times, so the bottom line gave no sign of the error ([Form 10-K/A for 2019](https://s204.q4cdn.com/112592003/files/doc_financials/2019/ar/2019-Form-10-KA.pdf), Note 22). A total that agrees proves the total, not the lines above it.

</RealExample>

<MultipleChoice id="MCQ-FAR-00985">

Bear Co.'s income taxes payable was \$65,000 at the beginning of Year 2 and \$70,000 at the end. Its Year 2 income tax expense of \$197,000 consisted of \$177,000 of current tax expense and \$20,000 of deferred tax expense. What amount should Bear disclose as income taxes paid for Year 2?

- [o] \$172,000
  > Beginning taxes payable of \$65,000, plus current tax expense of \$177,000, less ending taxes payable of \$70,000.
- \$177,000
  > This is the current tax expense. Bear still owed \$5,000 more at year-end than at the start, so it paid less than it owed for the year.
- \$182,000
  > This adds the \$5,000 increase in taxes payable. A rising payable means some of the year's tax is still unpaid, so it is subtracted.
- \$197,000
  > This is total income tax expense. The \$20,000 of deferred tax expense is not owed this year, and the \$5,000 increase in taxes payable is still unpaid.

Taxes payable rolls forward from \$65,000 by the current tax expense owed for the year, \$177,000, and the payments bring it to \$70,000, so Bear paid \$65,000 + \$177,000 - \$70,000 = \$172,000. Deferred tax expense never enters taxes payable; it is recorded in the deferred tax liability.

```drawing
id: FIG-FAR-00737
# What Bear paid is what makes the account balance
text: A T account of Income taxes payable: credit side, Start, $65,000; credit side, Current tax, $177,000; debit side, Paid, $172,000; credit side, End, $70,000. The $20,000 of deferred tax never enters this account.
tacct Income taxes payable
- right Start | 65,000
- right Current tax | 177,000
- left __Paid__ | 172,000
- right (total) End | 70,000
small The $20,000 of deferred tax never enters this account.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00986">

Polar Inc.'s accumulated depreciation was \$960,000 at January 1, Year 2, and \$990,000 at December 31, Year 2, and its Year 2 depreciation expense was \$180,000. Polar's only disposal of property in Year 2 was a sale of equipment that had cost \$200,000, for \$65,000 in cash. What gain or loss should Polar report on the sale?

- Loss of \$135,000
  > This compares the proceeds with the equipment's original cost and ignores its accumulated depreciation.
- Loss of \$105,000
  > This treats the \$30,000 net change in accumulated depreciation as the amount removed on the sale. The year's \$180,000 of depreciation also went into the account, so \$150,000 was removed.
- [o] Gain of \$15,000
  > Accumulated depreciation removed on the sale was \$960,000 + \$180,000 - \$990,000 = \$150,000, so the book value was \$50,000 and the \$65,000 of proceeds gives a \$15,000 gain.
- Gain of \$45,000
  > This treats the year's \$180,000 of depreciation as the accumulated depreciation on the equipment sold. The amount removed is found by rolling the account forward.

Accumulated depreciation increases by depreciation expense and decreases when an asset is sold, so the amount removed is \$960,000 + \$180,000 - \$990,000 = \$150,000. The equipment's book value was \$200,000 - \$150,000 = \$50,000, and selling it for \$65,000 produced a \$15,000 gain.

```drawing
id: FIG-FAR-00738
# The $65,000 covers the book value, with $15,000 over
text: Bars to compare. Cost of the equipment: $200,000: $150,000 (accumulated depreciation) and $50,000 (book value). Sold for $65,000: $50,000 (book value) and $15,000 (gain). Depreciation removed: $960,000 + $180,000 - $990,000 = $150,000.
stack max=200000 Cost of the equipment: $200,000
- gray 150000 $150,000 ;; Accumulated depreciation
- dark 50000 $50,000 ;; Book value
stack max=200000 Sold for $65,000
- dark 50000 $50,000 ;; Book value
- green 15000 $15,000 ;; Gain
small Depreciation removed: $960,000 + $180,000 - $990,000 = $150,000
```

</MultipleChoice>

---

## Real Companies' Statements {/* #real-companies-statements */}

<Picture name="report" />

Every company that files with the SEC includes its audited statements in its annual report on Form 10-K, which anyone can read free on the SEC's EDGAR website (see [Form 10-K](../specialized-reporting/public-company-reporting.md#form-10-k-annual-report)). The statements below come from four companies' latest 10-Ks: [Apple](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm) and [Costco](https://www.sec.gov/Archives/edgar/data/909832/000090983226000093/cost-20260830.htm) for their fiscal years ended in 2026, and [JPMorgan Chase](https://www.sec.gov/Archives/edgar/data/19617/000162828026008131/jpm-20251231.htm) and [Con Edison](https://www.sec.gov/Archives/edgar/data/1047862/000104786226000031/ed-20251231.htm) for calendar 2025. They are condensed to fit: some lines are combined and some captions shortened, but every total is as filed, in millions of dollars.

Two things stand out before you read a single number. Real statements are **consolidated**, combining the parent and every company it controls. And a fiscal year need not end on December 31: Apple's ends on the last Saturday of September and Costco's on the Sunday nearest the end of August, so both report 52- or 53-week years.

### Apple {/* #apple */}

<RealExample logos="apple" title="Products and services on separate lines">

Apple designs and sells iPhones, Macs, and other devices, and sells services such as the App Store, iCloud, and AppleCare. SEC rules require a company to show each class of revenue that is more than 10% of the total, such as sales of products and revenue from services, as its own line, with its own cost. Services are about a quarter of Apple's sales, so Apple shows them separately, and the split shows how different the two businesses are: products earn a gross margin of about 39%, services about 76%.

```statement
Apple Inc.
Condensed Consolidated Statements of Operations
Years Ended September 26, 2026 and September 27, 2025
(In millions, except per-share amounts)

| 2026 | 2025
Net sales:
  Products | $355,533 | $307,003
  Services | 123,301 | 109,158
---
    Total net sales | 478,834 | 416,161
Cost of sales:
  Products | 215,874 | 194,116
  Services | 29,358 | 26,844
---
    Total cost of sales | 245,232 | 220,960
---
Gross margin | 233,602 | 195,201

Operating expenses:
  Research and development | 45,765 | 34,550
  Selling, general and administrative | 29,774 | 27,601
---
    Total operating expenses | 75,539 | 62,151
---
Operating income | 158,063 | 133,050
Other income/(expense), net | 1,174 | (321)
---
Income before provision for income taxes | 159,237 | 132,729
Provision for income taxes | 27,062 | 20,719
---
Net income | $132,175 | $112,010
===

Earnings per share:
  Basic | $9.01 | $7.49
  Diluted | $8.98 | $7.46
```

Apple's statement of comprehensive income shows three kinds of OCI: foreign currency translation, gains and losses on derivatives that hedge future cash flows, and unrealized gains and losses on its large portfolio of debt securities. The last two each have a reclassification adjustment, like Bear's, for amounts that moved into net income during the year.

```statement
Apple Inc.
Condensed Consolidated Statements of Comprehensive Income
Years Ended September 26, 2026 and September 27, 2025
(In millions)

| 2026 | 2025
Net income | $132,175 | $112,010

Other comprehensive income/(loss), net of tax:
  Change in foreign currency translation | 12 | (267)
  Derivative instruments:
    Change in fair value | 539 | 849
    Adjustment for net (gains)/losses realized and included in net income | 5 | (212)
---
      Total change on derivative instruments | 544 | 637
  Marketable debt securities:
    Change in fair value | (1,464) | 817
    Adjustment for net (gains)/losses realized and included in net income | 57 | 414
---
      Total change on marketable debt securities | (1,407) | 1,231
---
    Total other comprehensive income/(loss) | (851) | 1,601
---
Total comprehensive income | $131,324 | $113,611
===
```

<Picture name="far/1.5/shred-shares" />

The balance sheet is classified, like Bear's. Two lines are unusual. **Vendor non-trade receivables** are amounts owed to Apple by the contract manufacturers that assemble its products: Apple buys components and sells them to these manufacturers, then buys back the finished goods. And Apple's equity has no treasury stock. Apple retires the shares it buys back and charges their cost against retained earnings, and years of buybacks larger than its earnings left an **accumulated deficit** at the end of fiscal 2025, even though Apple is among the most profitable companies in the world. Total equity stayed positive, because paid-in capital was larger than the deficit.

```statement
Apple Inc.
Condensed Consolidated Balance Sheets
September 26, 2026 and September 27, 2025
(In millions)

| 2026 | 2025
# Assets
Current assets:
  Cash and cash equivalents | $36,305 | $35,934
  Marketable securities | 20,417 | 18,763
  Accounts receivable, net | 43,817 | 39,777
  Vendor non-trade receivables | 39,896 | 33,180
  Inventories | 14,541 | 5,718
  Other current assets | 18,881 | 14,585
---
    Total current assets | 173,857 | 147,957

Non-current assets:
  Marketable securities | 80,213 | 77,723
  Property, plant and equipment, net | 52,084 | 49,834
  Other non-current assets | 98,394 | 83,727
---
    Total non-current assets | 230,691 | 211,284
---
Total assets | $404,548 | $359,241
===

# Liabilities and Shareholders' Equity
Current liabilities:
  Accounts payable | $82,252 | $69,860
  Other current liabilities | 66,124 | 66,387
  Deferred revenue | 9,636 | 9,055
  Commercial paper | 1,997 | 7,979
  Term debt | 9,906 | 12,350
---
    Total current liabilities | 169,915 | 165,631

Non-current liabilities:
  Term debt | 68,208 | 78,328
  Other non-current liabilities | 54,332 | 41,549
---
    Total non-current liabilities | 122,540 | 119,877
---
    Total liabilities | 292,455 | 285,508

Shareholders' equity:
  Common stock and additional paid-in capital | 104,815 | 93,568
  Retained earnings/(Accumulated deficit) | 13,700 | (14,264)
  Accumulated other comprehensive loss | (6,422) | (5,571)
---
    Total shareholders' equity | 112,093 | 73,733
---
Total liabilities and shareholders' equity | $404,548 | $359,241
===
```

Apple's statement of cash flows puts the beginning cash balance at the top rather than near the bottom, a choice of layout that GAAP allows. Operating activities add back \$13.8 billion of share-based compensation, a large noncash expense. Financing activities are dominated by returns to shareholders: \$86.4 billion of share repurchases and \$15.7 billion of dividends. The first financing line is cash Apple paid to tax authorities for employees whose vesting shares it withheld to cover their taxes. GAAP treats that payment as a financing outflow, like a repurchase of the withheld shares.

```statement
Apple Inc.
Condensed Consolidated Statements of Cash Flows
Years Ended September 26, 2026 and September 27, 2025
(In millions)

| 2026 | 2025
Cash, cash equivalents, and restricted cash, beginning balances | $35,934 | $29,943

Operating activities:
  Net income | 132,175 | 112,010
  Adjustments to reconcile net income to cash generated by operating activities:
    Depreciation and amortization | 13,423 | 11,698
    Share-based compensation expense | 13,789 | 12,863
    Other | 568 | (89)
  Changes in operating assets and liabilities:
    Accounts receivable, net | (3,994) | (6,682)
    Vendor non-trade receivables | (6,716) | (347)
    Inventories | (8,905) | 1,400
    Other current and non-current assets | (21,117) | (9,197)
    Accounts payable | 12,171 | 902
    Other current and non-current liabilities | 13,703 | (11,076)
---
      Cash generated by operating activities | 145,097 | 111,482

Investing activities:
  Purchases of marketable securities | (54,945) | (24,407)
  Proceeds from maturities of marketable securities | 34,815 | 40,907
  Proceeds from sales of marketable securities | 14,280 | 12,890
  Payments for acquisition of property, plant and equipment | (9,041) | (12,715)
  Other | (2,389) | (1,480)
---
      Cash generated by/(used in) investing activities | (17,280) | 15,195

Financing activities:
  Payments for taxes related to net share settlement of equity awards | (6,793) | (5,960)
  Payments for dividends and dividend equivalents | (15,721) | (15,421)
  Repurchases of common stock | (86,390) | (90,711)
  Proceeds from issuance of term debt, net | - | 4,481
  Repayments of term debt | (12,396) | (10,932)
  Repayments of commercial paper, net | (5,911) | (2,032)
  Other | (235) | (111)
---
      Cash used in financing activities | (127,446) | (120,686)
---
Increase in cash, cash equivalents, and restricted cash | 371 | 5,991
---
Cash, cash equivalents, and restricted cash, ending balances | $36,305 | $35,934
===
```

</RealExample>

<MultipleChoice id="MCQ-FAR-00987">

Panda Industries settles the restricted stock units that vest for its employees on a net basis: it withholds shares worth \$400,000 from the shares it delivers and pays \$400,000 in cash to the taxing authorities for the employees' withholding taxes. How should Panda report the \$400,000 payment in its statement of cash flows?

- As an operating outflow, like other compensation
  > Compensation is an operating cost, but GAAP classifies this payment by what it is in substance: Panda pays cash in place of delivering shares, as if it bought the shares back.
- As an investing outflow, like a purchase of shares
  > Investing activities include buying other entities' equity securities. Panda's own shares are not an investment, so a payment that settles them is not investing.
- As a noncash transaction, disclosed only
  > Panda pays \$400,000 in cash to the taxing authorities, so this is a cash outflow, not a noncash exchange.
- [o] As a financing outflow, like a share repurchase
  > Cash paid to a taxing authority for shares withheld from an employee's award is a financing outflow, because it is in substance a repurchase of the withheld shares.

When a company withholds shares from a vesting award to cover the employee's taxes and pays the tax in cash, the result is the same as delivering all the shares and buying some of them back. GAAP therefore classifies the cash paid to the taxing authority as a financing outflow, the treatment Apple's statement of cash flows shows on its first financing line.

```drawing
id: FIG-FAR-00739
# Keeping the shares comes to the same as buying them back
text: What Panda does: Keeps $400,000 of the shares; Pays $400,000 to the tax authorities. What it amounts to: Issues all the shares; Buys back $400,000 of them.
buckets
- What Panda does
  - Keeps $400,000 of the shares
  - Pays $400,000 to the tax authorities
- What it amounts to
  - Issues all the shares
  - __Buys back $400,000 of them__
```

</MultipleChoice>

### Costco {/* #costco */}

<RealExample logos="costco" title="Membership fees on a line of their own">

<Picture name="member-card" />

Costco runs membership warehouse clubs. It shows **membership fees** as a separate line of revenue, recognized ratably over the one-year membership period, and the fees collected but not yet earned are a current liability, **deferred membership fees**. Membership fees are only 2% of Costco's revenue, but they equal about half of its operating income, because Costco prices its merchandise to earn a gross margin of only about 11%. Its income statement has no gross profit line: merchandise costs are simply the first of its operating expenses.

```statement
Costco Wholesale Corporation
Condensed Consolidated Statements of Income
52 Weeks Ended August 30, 2026 and August 31, 2025
(In millions, except per-share amounts)

| 2026 | 2025
Revenue:
  Net sales | $297,247 | $269,912
  Membership fees | 5,907 | 5,323
---
    Total revenue | 303,154 | 275,235

Operating expenses:
  Merchandise costs | 264,279 | 239,886
  Selling, general and administrative | 27,190 | 24,966
---
Operating income | 11,685 | 10,383

Other income (expense):
  Interest expense | (145) | (154)
  Interest income and other, net | 711 | 589
---
Income before income taxes | 12,251 | 10,818
Provision for income taxes | 3,025 | 2,719
---
Net income | $9,226 | $8,099
===

Diluted earnings per share | $20.76 | $18.21
```

Costco's balance sheet shows several lines from the earlier chapters at work. **Accrued member rewards** is the reward its Executive members earn on their purchases, a liability until it is paid. The **current portion of long-term debt** jumped from \$75 million to \$2,248 million, largely because notes that were due in more than a year at the end of fiscal 2025 came due within a year by the end of fiscal 2026, so they moved out of long-term debt. The **operating lease** lines are the right-of-use assets and lease liabilities for warehouses Costco leases rather than owns. Costco values its U.S. merchandise inventories by LIFO.

```statement
Costco Wholesale Corporation
Condensed Consolidated Balance Sheets
August 30, 2026 and August 31, 2025
(In millions)

| 2026 | 2025
# Assets
Current assets:
  Cash and cash equivalents | $20,207 | $14,161
  Short-term investments | 1,094 | 1,123
  Receivables, net | 3,959 | 3,203
  Merchandise inventories | 19,324 | 18,116
  Other current assets | 1,998 | 1,777
---
    Total current assets | 46,582 | 38,380

Other assets:
  Property and equipment, net | 35,633 | 31,909
  Operating lease right-of-use assets | 2,697 | 2,725
  Other long-term assets | 4,133 | 4,085
---
Total assets | $89,045 | $77,099
===

# Liabilities and Equity
Current liabilities:
  Accounts payable | $22,591 | $19,783
  Accrued salaries and benefits | 5,641 | 5,205
  Accrued member rewards | 3,037 | 2,677
  Deferred membership fees | 3,006 | 2,854
  Current portion of long-term debt | 2,248 | 75
  Other current liabilities | 7,429 | 6,514
---
    Total current liabilities | 43,952 | 37,108

Other liabilities:
  Long-term debt, excluding current portion | 3,914 | 5,713
  Long-term operating lease liabilities | 2,414 | 2,460
  Other long-term liabilities | 2,962 | 2,654
---
    Total liabilities | 53,242 | 47,935

Equity:
  Common stock | 2 | 2
  Additional paid-in capital | 8,830 | 8,282
  Accumulated other comprehensive loss | (1,620) | (1,770)
  Retained earnings | 28,591 | 22,650
---
    Total equity | 35,803 | 29,164
---
Total liabilities and equity | $89,045 | $77,099
===
```

Costco's statement of cash flows, condensed here, has one line Bear's lacks: the **effect of exchange rate changes** on the cash its foreign warehouses hold, which explains part of the change in cash without being an operating, investing, or financing flow.

```statement
Costco Wholesale Corporation
Condensed Consolidated Statements of Cash Flows
52 Weeks Ended August 30, 2026 and August 31, 2025
(In millions)

| 2026 | 2025
Operating activities:
  Net income | $9,226 | $8,099
  Depreciation and amortization | 2,674 | 2,426
  Merchandise inventories | (1,153) | 559
  Accounts payable | 2,755 | 404
  Other items, net | 2,315 | 1,847
---
    Net cash provided by operating activities | 15,817 | 13,335

Investing activities:
  Additions to property and equipment | (6,435) | (5,498)
  Other, net | 57 | 187
---
    Net cash used in investing activities | (6,378) | (5,311)

Financing activities:
  Cash dividends paid | (2,458) | (2,183)
  Repurchases of common stock | (848) | (903)
  Other, net | (49) | (689)
---
    Net cash used in financing activities | (3,355) | (3,775)
Effect of exchange rate changes on cash and cash equivalents | (38) | 6
---
Net change in cash and cash equivalents | 6,046 | 4,255
Cash and cash equivalents, beginning of year | 14,161 | 9,906
---
Cash and cash equivalents, end of year | $20,207 | $14,161
===
```

</RealExample>

<MultipleChoice id="MCQ-FAR-00988">

Polar Inc. operates warehouse clubs and charges an annual membership fee of \$60, collected in advance, which lets a member shop for one year. On October 1, Year 2, 20,000 members paid their fees, and none of the memberships was canceled. What amounts should Polar report as membership fee revenue for Year 2 and as deferred membership fees in its December 31, Year 2, balance sheet, respectively?

- \$0; \$1,200,000
  > This waits until the memberships end to recognize any revenue. Polar earns the fee as it provides access over the year, so three months' worth is earned by December 31.
- [o] \$300,000; \$900,000
  > Three of the twelve months have passed: \$1,200,000 × 3/12 = \$300,000 is earned, and the other \$900,000 is still owed to members as access.
- \$900,000; \$300,000
  > This reverses the two amounts, treating the nine months still to come as earned. Only the three months that have passed are earned.
- \$1,200,000; \$0
  > This recognizes the whole fee when it is collected. The fee pays for a year of access, so it is earned over that year.

The fees total 20,000 × \$60 = \$1,200,000. Membership gives the right to shop for a year, so Polar recognizes the fee ratably over the membership period. By December 31, Year 2, three months have passed, so \$300,000 is revenue, and the remaining \$900,000 is a liability, deferred membership fees, until it is earned in Year 3.

```drawing
id: FIG-FAR-00740
# Three of the twelve months had passed by year-end
text: A timeline. October 1, Year 2. December 31. September 30, Year 3. A period: $300,000. A period: $900,000 is still deferred. The $300,000 is Year 2 revenue.
timeline 0..12 pad=130
- 0 October 1, Year 2
- 3 December 31
- 12 September 30, Year 3
- span green 0..3 $300,000
- span gray 3..12 $900,000 is still deferred
small The $300,000 is Year 2 revenue.
```

</MultipleChoice>

### How Industries Differ {/* #how-industries-differ */}

Apple and Costco both sell goods, so their statements share a shape with Bear's. A bank and a regulated utility look quite different, because their businesses are different.

<RealExample logos="jpmorgan-chase" title="A bank's income statement">

<Picture name="bank" />

JPMorgan Chase is a bank, and a bank's main business is borrowing money, mostly as deposits, and lending or investing it at a higher rate. So its income statement leads with revenue from fees and trading, then reports **interest income**, **interest expense**, and their difference, **net interest income**, which together make **total net revenue**. There is no cost of goods sold. The **provision for credit losses**, the expense that brings the allowance for credit losses to the losses the bank expects on its loans, gets its own line, because it is one of a bank's largest and most closely watched costs.

```statement
JPMorgan Chase & Co.
Condensed Consolidated Statements of Income
Years Ended December 31, 2025 and 2024
(In millions)

| 2025 | 2024
Noninterest revenue:
  Investment banking fees | $9,615 | $8,910
  Principal transactions | 27,212 | 24,787
  Asset management fees | 20,327 | 17,801
  Other noninterest revenue | 29,850 | 33,475
---
    Total noninterest revenue | 87,004 | 84,973

Interest income | 193,341 | 193,933
Interest expense | 97,898 | 101,350
---
    Net interest income | 95,443 | 92,583
---
Total net revenue | 182,447 | 177,556
Provision for credit losses | 14,212 | 10,678

Noninterest expense:
  Compensation expense | 54,487 | 51,357
  Other noninterest expense | 41,153 | 40,440
---
    Total noninterest expense | 95,640 | 91,797
---
Income before income tax expense | 72,595 | 75,081
Income tax expense | 15,547 | 16,610
---
Net income | $57,048 | $58,471
===
```

The bank's balance sheet is **unclassified**: it has no current and noncurrent groups, and it lists assets and liabilities roughly in order of liquidity, starting with cash (see [Classified and Unclassified Balance Sheets](./balance-sheet.md#classified-and-unclassified-balance-sheets)). Nearly everything on it is a financial instrument. Loans are the largest asset, shown net of the allowance, and customers' deposits are the largest liability. The equity is small against the total: about 8% of assets, against 28% to 40% for the other three companies. That leverage is a large part of why regulators set minimum capital requirements for banks.

```statement
JPMorgan Chase & Co.
Condensed Consolidated Balance Sheets
December 31, 2025 and 2024
(In millions)

| 2025 | 2024
# Assets
Cash and due from banks and deposits with banks | $343,338 | $469,317
Federal funds sold and securities purchased under resale agreements | 336,426 | 295,001
Securities borrowed | 286,191 | 219,546
Trading assets | 802,873 | 637,784
Investment securities | 777,332 | 681,320
Loans | 1,493,429 | 1,347,988
Allowance for loan losses | (25,765) | (24,345)
---
  Loans, net of allowance for loan losses | 1,467,664 | 1,323,643
Accrued interest and accounts receivable | 111,599 | 101,223
Premises and equipment | 36,244 | 32,223
Goodwill, mortgage servicing rights, and other intangible assets | 64,458 | 64,560
Other assets | 198,775 | 178,197
---
Total assets | $4,424,900 | $4,002,814
===

# Liabilities and Stockholders' Equity
Deposits | $2,559,320 | $2,406,032
Federal funds purchased and securities loaned or sold under repurchase agreements | 442,396 | 296,835
Short-term borrowings | 64,776 | 52,893
Trading liabilities | 216,019 | 192,883
Accounts payable and other liabilities | 316,794 | 280,672
Beneficial interests issued by consolidated variable interest entities | 27,951 | 27,323
Long-term debt | 435,206 | 401,418
---
  Total liabilities | 4,062,462 | 3,658,056

Stockholders' equity:
  Preferred stock | 20,045 | 20,050
  Common stock | 4,105 | 4,105
  Additional paid-in capital | 91,114 | 90,911
  Retained earnings | 416,055 | 376,166
  Accumulated other comprehensive loss | (4,290) | (12,456)
  Treasury stock, at cost | (164,591) | (134,018)
---
    Total stockholders' equity | 362,438 | 344,758
---
Total liabilities and stockholders' equity | $4,424,900 | $4,002,814
===
```

</RealExample>

<RealExample logos="con-edison" title="A utility's income statement">

<Picture name="power-plant" />

Con Edison delivers electricity, gas, and steam in and around New York City at rates set by its regulators. Its revenues are reported by service, and its largest operating costs are the power and gas it buys for its customers. **Taxes other than income taxes**, mostly property taxes on its plant, are 22% of its revenues. Interest is reduced by an **allowance for borrowed funds used during construction**, the utility version of capitalized interest: interest on money borrowed to build plant is added to the plant's cost instead of being expensed.

```statement
Consolidated Edison, Inc.
Condensed Consolidated Income Statements
Years Ended December 31, 2025 and 2024
(In millions)

| 2025 | 2024
Operating revenues:
  Electric | $12,602 | $11,568
  Gas | 3,610 | 3,107
  Steam | 703 | 578
  Non-utility | 3 | 3
---
    Total operating revenues | 16,918 | 15,256

Operating expenses:
  Purchased power | 2,945 | 2,569
  Fuel | 261 | 170
  Gas purchased for resale | 899 | 599
  Other operations and maintenance | 3,804 | 3,751
  Depreciation and amortization | 2,321 | 2,155
  Taxes, other than income taxes | 3,757 | 3,280
---
    Total operating expenses | 13,987 | 12,524
Gain (loss) on sales | 4 | (62)
---
Operating income | 2,935 | 2,670
Other income (deductions), net | 895 | 655

Interest expense:
  Interest on long-term debt and other | 1,295 | 1,250
  Allowance for borrowed funds used during construction | (62) | (63)
---
    Net interest expense | 1,233 | 1,187
---
Income before income tax expense | 2,597 | 2,138
Income tax expense | 574 | 318
---
Net income | $2,023 | $1,820
===
```

Plant is about three quarters of Con Edison's assets, and it is reported at **original cost** by service, with construction in progress on its own line. **Regulatory assets** are costs the regulators have allowed Con Edison to recover from customers in future rates, so it defers them as assets rather than expensing them; **regulatory liabilities** are amounts it has collected and expects to return to customers or spend on their behalf. Long-term debt is the largest liability and has a section of its own.

```statement
Consolidated Edison, Inc.
Condensed Consolidated Balance Sheets
December 31, 2025 and 2024
(In millions)

| 2025 | 2024
# Assets
Current assets:
  Cash and temporary cash investments | $1,629 | $1,324
  Accounts receivable from customers, net | 2,583 | 2,440
  Accrued unbilled revenue | 821 | 848
  Fuel oil, gas, materials, and supplies | 530 | 485
  Regulatory assets | 103 | 141
  Other current assets | 1,084 | 1,426
---
    Total current assets | 6,750 | 6,664

Investments | 1,213 | 1,126

Plant:
  Utility plant, at original cost:
    Electric | 44,488 | 41,206
    Gas | 16,127 | 15,127
    Steam | 3,260 | 3,187
    General | 4,576 | 4,851
  Less accumulated depreciation | (16,463) | (15,384)
  Construction work in progress | 3,414 | 3,165
  Non-utility plant, net | 1 | 13
---
    Net plant | 55,403 | 52,165

Other noncurrent assets:
  Regulatory assets | 5,599 | 5,523
  Pension and retiree benefits | 4,227 | 3,791
  Other | 1,411 | 1,293
---
    Total other noncurrent assets | 11,237 | 10,607
---
Total assets | $74,603 | $70,562
===

# Liabilities and Shareholders' Equity
Current liabilities:
  Notes payable | $1,575 | $2,170
  Long-term debt due within one year and term loan | 750 | 500
  Accounts payable | 1,947 | 1,676
  Other current liabilities | 2,342 | 2,087
---
    Total current liabilities | 6,614 | 6,433

Noncurrent liabilities:
  Deferred income taxes and unamortized investment tax credits | 9,619 | 8,874
  Regulatory liabilities | 5,374 | 5,444
  Other noncurrent liabilities | 3,255 | 3,198
---
    Total noncurrent liabilities | 18,248 | 17,516

Long-term debt | 25,551 | 24,651

Shareholders' equity:
  Common stock and additional paid-in capital | 11,475 | 10,024
  Retained earnings | 14,857 | 14,048
  Treasury stock, at cost | (2,017) | (2,017)
  Accumulated other comprehensive income | 15 | 29
  Capital stock expense | (140) | (122)
---
    Total shareholders' equity | 24,190 | 21,962
---
Total liabilities and shareholders' equity | $74,603 | $70,562
===
```

</RealExample>

Set side by side, the four companies' statements show how much an industry shapes the numbers:

| | Apple | Costco | JPMorgan Chase | Con Edison |
|---|---|---|---|---|
| **Business** | Devices and services | Membership warehouse clubs | Banking | Electric, gas, and steam delivery |
| **Balance sheet** | Classified | Classified | Unclassified, in order of liquidity | Classified, with plant and long-term debt set apart |
| **Largest asset** | Marketable securities | Property and equipment | Loans | Utility plant |
| **Largest liability** | Accounts payable | Accounts payable | Deposits | Long-term debt |
| **Gross profit line** | Yes (gross margin) | No | No | No |
| **Net income ÷ revenue** | 28% | 3% | 31% of total net revenue | 12% |
| **PP&E ÷ total assets** | 13% | 40% | Under 1% | 74% |
| **Equity ÷ total assets** | 28% | 40% | 8% | 32% |

<Picture name="bulk-cart" />

Costco earns 3 cents on each dollar of sales and Apple 28, yet both are highly profitable businesses: Costco's sales are more than three times its assets, while Apple earns a high margin and its sales are a little more than its assets. Con Edison's plant and JPMorgan Chase's loans show where each business keeps its capital. When an exam question gives you a set of statements, the shape of the balance sheet and the lines on the income statement tell you what kind of entity you are dealing with.

<MultipleChoice id="MCQ-FAR-00989">

Kodiak Bank, a commercial bank, reports the following for Year 2: interest income of \$9,000,000, interest expense of \$3,500,000, noninterest revenue of \$2,000,000, a provision for credit losses of \$600,000, and noninterest expense of \$4,000,000. What amount should Kodiak report as total net revenue for Year 2?

- \$2,900,000
  > This is income before income taxes: total net revenue less the provision and noninterest expense.
- \$5,500,000
  > This is net interest income alone. Total net revenue also includes the \$2,000,000 of noninterest revenue.
- \$6,900,000
  > This deducts the provision for credit losses. A bank reports the provision after total net revenue, as an expense of its own.
- [o] \$7,500,000
  > Net interest income of \$5,500,000 (\$9,000,000 - \$3,500,000) plus noninterest revenue of \$2,000,000.

A bank's revenue is reported net of the interest it pays: net interest income is \$9,000,000 - \$3,500,000 = \$5,500,000, and adding noninterest revenue of \$2,000,000 gives total net revenue of \$7,500,000. The provision for credit losses and noninterest expense come after that subtotal.

```drawing
id: FIG-FAR-00741
# A bank's revenue is net of the interest it pays
text: A running total: Interest income, $9,000,000; interest expense, minus $3,500,000; noninterest revenue, plus $2,000,000; total net revenue, $7,500,000. The provision and noninterest expense come after this subtotal.
bridge h=360 $
- (start) Interest // income | 9000000
- Interest // expense | -3500000
- Noninterest // revenue | +2000000
- (total) Total net // revenue | 7500000
small The provision and noninterest expense come after this subtotal.
[phone]
table | Amount
- Interest income | $9,000,000
- Interest expense | (3,500,000)
- Noninterest revenue | 2,000,000
- (total) Total net revenue | $7,500,000
small The provision and noninterest expense come after this subtotal.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00990">

Which of the following entities is most likely to present an unclassified balance sheet, listing assets and liabilities in order of liquidity without current and noncurrent subtotals?

- A warehouse retailer
  > A retailer's inventory turns over within a short operating cycle, and readers rely on its working capital, so it classifies its balance sheet, as Costco does.
- An electric utility
  > Utilities report current assets and current liabilities, as Con Edison does, even though plant makes up most of their assets.
- A consumer electronics maker
  > A manufacturer has a clear operating cycle and classifies its balance sheet, as Apple does.
- [o] A commercial bank
  > Most of a bank's assets and liabilities are financial instruments with a wide range of maturities and no distinct operating cycle, so banks usually list them in order of liquidity instead.

Most commercial and industrial companies present a classified balance sheet, because the split between current and noncurrent shows readers their liquidity. Banks and other financial institutions usually do not: nearly all of their assets and liabilities are financial instruments, the line between current and noncurrent tells readers little, and they list items roughly in order of liquidity, as JPMorgan Chase does.

</MultipleChoice>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00991">

At December 31, Year 2, Bear Co. holds available-for-sale debt securities with an amortized cost of \$438,000 and a fair value of \$460,000. They are its only available-for-sale securities, it has no other items of other comprehensive income, and its income tax rate is 25%. What amounts should Bear report for these securities as accumulated other comprehensive income and as the related deferred tax liability in its December 31, Year 2, balance sheet, respectively?

- \$5,500; \$16,500
  > This reverses the two amounts. The deferred tax liability is 25% of the \$22,000 gain, and AOCI is the 75% that remains.
- [o] \$16,500; \$5,500
  > The \$22,000 unrealized gain is reported in AOCI net of the \$5,500 of tax on it, and that tax is a deferred tax liability until the gain is taxed.
- \$22,000; \$0
  > This reports the gain in AOCI before tax. The gain will be taxed when the securities are sold, so the tax on it is a deferred tax liability now.
- \$22,000; \$5,500
  > This records the deferred tax liability but leaves AOCI before tax. The tax on the gain is charged to OCI along with the gain, so AOCI is net of tax.

The unrealized gain is \$460,000 - \$438,000 = \$22,000. It is not taxable until the securities are sold, so Bear records a deferred tax liability of 25% × \$22,000 = \$5,500 and charges it to OCI along with the gain. Accumulated other comprehensive income is the net \$16,500.

```drawing
id: FIG-FAR-00742
# A quarter of the gain is the tax to come
text: A bar. Unrealized gain: $22,000: $16,500 (accumulated other comprehensive income) and $5,500 (deferred tax liability).
stack max=22000 Unrealized gain: $22,000
- green 16500 $16,500 ;; Accumulated other comprehensive income
- gray 5500 $5,500 ;; Deferred tax liability
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00992">

Bear Co.'s Year 2 net sales, all on credit, were \$6,000,000, and its credit loss expense was \$36,000. Its accounts receivable before the allowance for credit losses were \$600,000 at the beginning of the year and \$680,000 at the end, and it wrote off \$30,000 of receivables as uncollectible during the year. What amount did Bear collect from customers in Year 2?

- \$5,884,000
  > This subtracts the \$36,000 credit loss expense. The expense increases the allowance; the receivables removed without cash are the \$30,000 written off.
- [o] \$5,890,000
  > \$600,000 + \$6,000,000 - \$30,000 written off - \$680,000 still owed at year-end.
- \$5,920,000
  > This subtracts the \$80,000 increase in receivables but treats the \$30,000 written off as collected.
- \$6,080,000
  > This adds the increase in receivables. A rising balance means some sales were not yet collected, so the increase is subtracted.

Gross receivables increase by credit sales and decrease by collections and write-offs: \$600,000 + \$6,000,000 - collections - \$30,000 = \$680,000, so collections are \$5,890,000. The credit loss expense changes the allowance, not gross receivables, so it does not enter the computation.

```drawing
id: FIG-FAR-00743
# Whatever is not still owed or written off was collected
text: A running total: Owed during the year, $6,600,000; written off, minus $30,000; still owed at year-end, minus $680,000; collected, $5,890,000. $600,000 + $6,000,000 = $6,600,000.
bridge h=360 min=5000000 $
- (start) Owed during // the year | 6600000
- Written off | -30000
- Still owed at // year-end | -680000
- (total) Collected | 5890000
small The columns start at $5,000,000. $600,000 + $6,000,000 = $6,600,000
[phone]
table | Amount
- Owed during the year | $6,600,000
- Written off | (30,000)
- Still owed at year-end | (680,000)
- (total) Collected | $5,890,000
small $600,000 + $6,000,000 = $6,600,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00993">

Bear Co.'s Year 2 cost of goods sold was \$3,600,000. During Year 2 its inventories increased by \$90,000 and its accounts payable, all owed to suppliers of merchandise, increased by \$60,000. What amount did Bear pay its suppliers in Year 2?

- \$3,570,000
  > This reverses both adjustments. Inventory that grew was bought but not sold, so it adds to purchases; payables that grew were not yet paid, so they reduce payments.
- \$3,600,000
  > This is cost of goods sold. Purchases differ from it by the change in inventory, and payments differ from purchases by the change in accounts payable.
- [o] \$3,630,000
  > Purchases are \$3,600,000 + \$90,000 = \$3,690,000, and Bear paid \$60,000 less than that because its payables rose.
- \$3,690,000
  > This is purchases. Bear owed \$60,000 more at year-end than at the start, so it paid \$60,000 less than it bought.

Purchases are cost of goods sold plus the increase in inventory, \$3,600,000 + \$90,000 = \$3,690,000. Payments are purchases less the increase in accounts payable, \$3,690,000 - \$60,000 = \$3,630,000.

```drawing
id: FIG-FAR-00744
# From goods sold, to goods bought, to cash paid
text: A running total: Cost of goods sold, $3,600,000; inventory rose, plus $90,000; purchases, $3,690,000; payables rose, minus $60,000; cash paid, $3,630,000.
bridge h=360 min=3500000 $
- (start) Cost of // goods sold | 3600000
- Inventory // rose | +90000
- (total) Purchases | 3690000
- Payables // rose | -60000
- (total) Cash paid | 3630000
small The columns start at $3,500,000.
[phone]
table | Amount
- Cost of goods sold | $3,600,000
- Inventory rose | 90,000
- (total) Purchases | $3,690,000
- Payables rose | (60,000)
- (total) Cash paid | $3,630,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00994">

At December 31, Year 1, Bear Co.'s total stockholders' equity was \$2,636,000. In Year 2, Bear reported net income of \$591,000 and other comprehensive income of \$1,500, issued common stock for \$400,000, bought treasury stock for \$225,000, and declared and paid cash dividends of \$246,000. What amount should Bear report as total stockholders' equity at December 31, Year 2?

- \$3,156,000
  > This leaves out other comprehensive income. OCI increases accumulated other comprehensive income, a component of equity.
- [o] \$3,157,500
  > \$2,636,000 + \$591,000 + \$1,500 + \$400,000 - \$225,000 - \$246,000.
- \$3,382,500
  > This leaves out the treasury stock. Buying back shares reduces equity by their cost.
- \$3,403,500
  > This leaves out the dividends. Declaring a dividend reduces retained earnings.

Total equity changes by comprehensive income (net income plus OCI), by transactions with owners (stock issued and treasury stock bought), and by dividends: \$2,636,000 + \$591,000 + \$1,500 + \$400,000 - \$225,000 - \$246,000 = \$3,157,500.

```drawing
id: FIG-FAR-00745
# Everything that moved Bear's equity in Year 2
text: A running total: Start of Year 2, $2,636,000; net income and OCI, plus $592,500; stock issued, plus $400,000; treasury stock, minus $225,000; dividends, minus $246,000; end of Year 2, $3,157,500.
bridge h=360 min=2400000 $
- (start) Start of // Year 2 | 2636000
- Net income // and OCI | +592500
- Stock // issued | +400000
- Treasury // stock | -225000
- Dividends | -246000
- (total) End of // Year 2 | 3157500
small The columns start at $2,400,000.
[phone]
table | Amount
- Start of Year 2 | $2,636,000
- Net income and OCI | 592,500
- Stock issued | 400,000
- Treasury stock | (225,000)
- Dividends | (246,000)
- (total) End of Year 2 | $3,157,500
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00995">

Bear Co. declared and paid all of its Year 2 cash dividends in December, Year 2. Which of the following Year 2 amounts appears both in Bear's statement of changes in stockholders' equity and in its statement of cash flows?

- Other comprehensive income of \$1,500
  > OCI appears in the statement of comprehensive income and the equity statement's AOCI column, but it is not a cash flow.
- Gain on sale of equipment of \$15,000
  > The gain is on the income statement and is subtracted in operating activities, but it reaches the equity statement only as part of net income.
- Deferred income taxes of \$20,000
  > Deferred tax expense is added back in operating activities and shown in the income tax note, but it reaches equity only as part of net income.
- [o] Cash dividends of \$246,000
  > The equity statement deducts the dividends declared from retained earnings, and the cash flow statement reports the dividends paid as a financing outflow.

The equity statement shows dividends declared, and the statement of cash flows shows dividends paid in financing activities. Bear declared and paid its dividends in the same year, so the same \$246,000 appears in both. The other items affect equity only through net income or AOCI, or never reach the equity statement as a line of their own.

```drawing
id: FIG-FAR-00746
# Only the dividends are a line in both
text: A table. OCI, Changes in equity: Yes; Cash flows: No. Gain on equipment, Changes in equity: No; Cash flows: Yes. Deferred taxes, Changes in equity: No; Cash flows: Yes. Dividends, Changes in equity: Yes; Cash flows: Yes.
table Year 2 amount | Changes in equity | Cash flows
- OCI | Yes | No
- Gain on equipment | No | Yes
- Deferred taxes | No | Yes
- Dividends | __Yes__ | __Yes__
```

</MultipleChoice>
