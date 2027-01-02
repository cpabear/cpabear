---
uid: bar-non-financial-and-non-gaap-measures
description: "Non-GAAP measures such as EBITDA and free cash flow, the balanced scorecard, and benchmarking. Free BAR chapter with practice questions."
---

# Non-Financial and Non-GAAP Measures of Performance

<Picture name="magnifier" />

GAAP statements give a standardized view of an entity's results, but they do not capture everything that matters. Depreciation choices change reported income without changing cash. A one-time restructuring charge can make one year look worse than the next. And many of a company's real strengths, such as its brand, its people, and the quality of its processes, never appear on the balance sheet at all.

Two kinds of measures fill those gaps. **Non-GAAP financial measures** adjust GAAP numbers to show recurring operating performance or cash generation. **Non-financial measures** track customers, employees, and operations directly. The BAR section (Area I, Group A, Topic 2 of the blueprint) expects you to identify and interpret both, assemble them into a balanced scorecard, use them for benchmarking, and know their limits. This chapter covers non-GAAP measures and the SEC rules that govern them first, then non-financial measures, the balanced scorecard, benchmarking, and finally the limitations of non-GAAP measures.

```mermaid
%% FIG-BAR-00007
graph LR
    A["Entity Performance"] --> B["GAAP Measures"]
    A --> C["Non-GAAP Measures"]
    A --> D["Non-Financial Measures"]
    B --> E["Net income,<br/>EPS, revenue"]
    C --> F["EBITDA, free cash flow,<br/>adjusted net income"]
    D --> G["Customer retention,<br/>employee turnover,<br/>defect rate"]
```

---

## Non-GAAP Financial Measures {/* #non-gaap-financial-measures */}

A non-GAAP measure starts from a GAAP amount and adds or removes items to highlight what management considers recurring performance or cash-generating ability. These are the measures you are most likely to see. Same-store sales often appears beside them and is covered here too, but it is an operating metric, not a non-GAAP financial measure:

| Measure | Starting Point | Key Adjustments |
|---|---|---|
| EBITDA | Net income | Add back interest, taxes, depreciation, and amortization |
| Adjusted EBITDA | EBITDA | Add or remove items management considers unrepresentative (for example, restructuring charges, stock-based compensation) |
| Free Cash Flow (FCF) | Cash flow from operations | Subtract capital expenditures |
| Core Earnings | Net income | Remove non-recurring gains and losses |
| Adjusted Net Income | Net income | Remove non-recurring items, net of tax |

### EBITDA {/* #ebitda */}

<Picture name="stripped-layers" />

EBITDA (earnings before interest, taxes, depreciation, and amortization) removes the effects of financing decisions (interest), tax jurisdictions (taxes), and noncash cost allocations (depreciation and amortization). The result is a rough measure of operating earning power that is easier to compare across companies with different capital structures.

$$
\text{EBITDA} = \text{Net Income} + \text{Interest Expense} + \text{Income Tax Expense} + \text{Depreciation} + \text{Amortization}
$$

**Example: Bear Co.**

| Item | Amount |
|---|--:|
| Net Income | \$240,000 |
| Interest Expense | \$30,000 |
| Income Tax Expense | \$60,000 |
| Depreciation | \$45,000 |
| Amortization | \$15,000 |
| **EBITDA** | **\$390,000** |

```drawing
id: FIG-BAR-00008
# EBITDA is net income with the add-backs on top
text: Bear Co.'s EBITDA of $390,000 in its parts: $240,000 of net income, $30,000 of interest, $60,000 of income tax, and $60,000 of depreciation and amortization.
slide: bar/1.6/up
bridge h=400 $
- (start) Net income | 240000
- Interest | +30000
- Income tax | +60000
- Depreciation // and amortization | +60000
- (total) EBITDA | 390000
[phone]
stack max=390000 Bear Co.'s EBITDA: $390,000
- gray 240000 $240,000 ;; Net income
- green 30000 $30,000 ;; Interest
- green 60000 $60,000 ;; Income tax
- green 60000 $60,000 ;; Depreciation and amortization
```

:::tip[Exam Tip]

EBITDA is **not** a GAAP measure and is **not** a substitute for operating cash flow. It ignores changes in working capital, capital expenditures, and debt repayments. When a question gives you EBITDA, trace it back to the nearest GAAP measure.

:::

<MultipleChoice id="MCQ-BAR-00029">

Bear Co. reported net income of \$240,000 and EBITDA of \$390,000 for Year 2. A lender reviewing Bear's results treats EBITDA as a measure of the cash that Bear's operations generate. Which of the following reduces Bear's cash flow from operating activities but does not reduce its EBITDA?

- [o] An increase in accounts receivable
  > Sales on account raise net income and EBITDA before the cash is collected. Under the indirect method, the increase in receivables is subtracted in operating activities, but EBITDA ignores changes in working capital.
- A cash purchase of factory equipment
  > A capital expenditure is an investing cash outflow, so it does not reduce operating cash flow, and it is not an expense, so it does not reduce EBITDA either. It does reduce free cash flow.
- A cash payment for advertising
  > Advertising is an operating expense, so it reduces EBITDA as well as operating cash flow.
- A repayment of bank loan principal
  > Repaying principal is a financing cash outflow, and principal is not an expense, so it reduces neither operating cash flow nor EBITDA.

EBITDA is built from the income statement, so it moves only with revenues and with expenses other than interest, taxes, depreciation, and amortization. Operating cash flow also moves with working capital. When receivables rise, Bear has recognized revenue, and so EBITDA, that it has not yet collected, so operating cash flow falls short of what earnings suggest. That is one reason EBITDA is not a substitute for operating cash flow. Equipment purchases and loan repayments reduce cash too, but in investing and financing activities, not in operating activities.

</MultipleChoice>

### Adjusted EBITDA {/* #adjusted-ebitda */}

Management often goes a step further and presents "Adjusted EBITDA," which also removes items it considers unrepresentative of ongoing operations, such as restructuring charges, stock-based compensation, or acquisition costs.

**Example: Bear Co.**

| Item | Amount |
|---|--:|
| EBITDA | \$390,000 |
| Add: Restructuring charges | \$50,000 |
| Add: Stock-based compensation | \$25,000 |
| **Adjusted EBITDA** | **\$465,000** |

The catch is that management chooses what to exclude. An analyst should read the reconciliation and ask whether each excluded item is truly unusual or is an ongoing cost relabeled as a one-time event. Stock-based compensation, for example, recurs every year and is a real cost of paying employees.

The definition matters for judging risk as well as performance. Lenders often write covenants in terms of **debt-to-EBITDA** (leverage) and **EBITDA-to-interest** (coverage). If Bear Co. has \$1,170,000 of debt, its leverage is \$1,170,000 ÷ \$390,000 = 3.0x on EBITDA but only about 2.5x (\$1,170,000 ÷ \$465,000) on Adjusted EBITDA, and its interest coverage is \$390,000 ÷ \$30,000 = 13.0x. Before deciding how close a company is to a covenant limit, check which definition the loan agreement uses.

<MultipleChoice id="MCQ-BAR-00030">

Grizzly Industries' loan agreement limits its ratio of total debt to EBITDA to 3.25. The agreement defines EBITDA as net income plus interest, income taxes, depreciation, and amortization, with no other adjustments. For Year 2, Grizzly reported the following (net income is after all of the expenses listed):

| Item | Amount |
|---|---:|
| Net income | \$500,000 |
| Interest expense | 80,000 |
| Income tax expense | 160,000 |
| Depreciation | 120,000 |
| Amortization | 40,000 |
| Restructuring charges | 60,000 |
| Stock-based compensation | 40,000 |
| Total debt, December 31, Year 2 | 2,700,000 |

What is Grizzly's ratio of total debt to EBITDA under the loan agreement?

- 2.70x
  > This divides by Adjusted EBITDA of \$1,000,000, which also adds back the restructuring charges and stock-based compensation. The loan agreement allows no adjustments beyond interest, taxes, depreciation, and amortization.
- [o] 3.00x
  > EBITDA is \$500,000 + \$80,000 + \$160,000 + \$120,000 + \$40,000 = \$900,000, and \$2,700,000 ÷ \$900,000 = 3.00x, inside the 3.25 limit.
- 3.65x
  > This divides by EBIT of \$740,000. It adds back interest and taxes but not depreciation and amortization, the "DA" in EBITDA.
- 5.40x
  > This divides debt by net income of \$500,000. EBITDA adds interest, taxes, depreciation, and amortization back to net income.

EBITDA starts from net income and adds back interest, income taxes, depreciation, and amortization, which gives \$900,000. Debt of \$2,700,000 is 3.00 times that, so Grizzly meets the covenant with a little room. Management might also present Adjusted EBITDA of \$1,000,000, which excludes the restructuring charges and stock-based compensation, but a covenant is measured on the loan agreement's definition. On the adjusted figure the ratio would look like 2.70x and overstate how much room Grizzly has.

</MultipleChoice>

#### Net Debt and Net Leverage {/* #net-debt-and-net-leverage */}

<Picture name="net-debt-balance" />

Lenders and analysts often measure leverage on **net debt** rather than total debt. Net debt is total debt less cash and cash equivalents, on the reasoning that a company could use its cash to pay down debt today. Like EBITDA, it has no GAAP definition, so each loan agreement or company spells out what counts. Definitions usually include both the current and the noncurrent portions of borrowings, some add finance lease liabilities, and many subtract only unrestricted cash, since cash set aside for a specific purpose cannot repay the loan.

$$
\text{Net Leverage} = \frac{\text{Total Debt} - \text{Cash and Cash Equivalents}}{\text{EBITDA}}
$$

If Bear Co. holds \$195,000 of cash against its \$1,170,000 of debt, its net debt is \$975,000 and its net leverage is \$975,000 ÷ \$390,000 = 2.5x, compared with 3.0x on total debt. The more cash a company holds, the further apart the two ratios are, so when comparing companies, check which one each reports. Net leverage also moves with cash: paying a dividend raises net debt even though nothing new was borrowed.

```drawing
id: FIG-BAR-00009
# Counting its cash, Bear owes 2.5 times EBITDA
text: Bear Co.'s debt measured in blocks of $390,000, its EBITDA for a year. The total debt of $1,170,000 is 3.0 of them. After $195,000 of cash, the net debt of $975,000 is 2.5 of them.
stack max=1170000 Total debt: $1,170,000, or 3.0 times EBITDA
- gray 390000 $390,000
- gray 390000 $390,000
- gray 390000 $390,000
stack max=1170000 Net debt: $975,000, or 2.5 times EBITDA
- green 390000 $390,000
- green 390000 $390,000
- green 195000 $195,000
- (hatch) 195000 $195,000 ;; Cash
[phone]
stack max=1170000 Total debt: 3.0 times EBITDA
- gray 390000
- gray 390000
- gray 390000
stack max=1170000 Net debt: 2.5 times EBITDA
- green 390000
- green 390000
- green 195000
- (hatch) 195000 $195,000 ;; Cash
small Each full block is $390,000, a year of EBITDA.
```

<MultipleChoice id="MCQ-BAR-00031">

Polar Inc.'s credit agreement limits its ratio of net debt to EBITDA to 3.0. The agreement defines net debt as all borrowings, current and noncurrent, less unrestricted cash and cash equivalents, and defines EBITDA as net income plus interest, income taxes, depreciation, and amortization. For Year 2, Polar reported the following:

| Item | Amount |
|---|---:|
| Net income | \$420,000 |
| Interest expense | 90,000 |
| Income tax expense | 140,000 |
| Depreciation and amortization | 250,000 |
| Current portion of long-term debt | 300,000 |
| Long-term debt, less current portion | 2,400,000 |
| Unrestricted cash and cash equivalents | 450,000 |
| Cash restricted for equipment purchases | 90,000 |

What is Polar's ratio of net debt to EBITDA under the credit agreement?

- 2.17x
  > This leaves out the \$300,000 current portion of long-term debt. The agreement counts all borrowings, current and noncurrent, so debt is \$2,700,000.
- 2.40x
  > This also subtracts the \$90,000 of restricted cash. The agreement subtracts only unrestricted cash, because cash set aside for equipment cannot repay the loan.
- [o] 2.50x
  > Net debt is \$2,700,000 of borrowings less \$450,000 of unrestricted cash, or \$2,250,000, and \$2,250,000 ÷ \$900,000 of EBITDA = 2.50x.
- 3.00x
  > This divides total debt of \$2,700,000 by EBITDA without subtracting cash. That is gross leverage; the covenant is written on net debt.

EBITDA is \$420,000 + \$90,000 + \$140,000 + \$250,000 = \$900,000. Net debt is all borrowings, \$300,000 + \$2,400,000 = \$2,700,000, less the \$450,000 of unrestricted cash, or \$2,250,000. The ratio is \$2,250,000 ÷ \$900,000 = 2.50x, inside the 3.0 limit. The restricted cash stays out because the agreement subtracts only unrestricted cash. On total debt, Polar's leverage would be 3.00x, right at the limit, which is why the definition in the agreement matters.

</MultipleChoice>

### Free Cash Flow (FCF) {/* #free-cash-flow-fcf */}

Free cash flow is the cash left for debt and equity holders after the entity has paid for the capital spending needed to maintain or expand its asset base.

$$
\text{FCF} = \text{Cash Flow from Operations} - \text{Capital Expenditures}
$$

**Example: Polar Inc.**

| Item | Amount |
|---|--:|
| Cash Flow from Operations | \$520,000 |
| Capital Expenditures | (\$180,000) |
| **Free Cash Flow** | **\$340,000** |

FCF is a common input to discounted cash flow valuation and to judging whether a dividend can be sustained.

<MultipleChoice id="MCQ-BAR-00032">

Kodiak Partners defines free cash flow as cash flow from operations less capital expenditures. For Year 2, it reported the following:

| Item | Amount |
|---|---:|
| Net income | \$410,000 |
| Cash flow from operations | 560,000 |
| Capital expenditures | 210,000 |
| Distributions to partners | 120,000 |
| Repayment of long-term debt | 90,000 |

What free cash flow should Kodiak report for Year 2?

- \$200,000
  > This subtracts capital expenditures from net income. Free cash flow starts from cash flow from operations, which adjusts net income for noncash items and changes in working capital.
- \$230,000
  > This also subtracts the distributions to partners. Distributions are paid out of free cash flow; they are not deducted in computing it.
- \$260,000
  > This also subtracts the debt repayment. Free cash flow is the cash available to lenders and owners, so payments to them come out of it rather than reduce it.
- [o] \$350,000
  > Cash flow from operations of \$560,000 less capital expenditures of \$210,000 leaves \$350,000.

Under Kodiak's definition, free cash flow is \$560,000 - \$210,000 = \$350,000, the cash left after the capital spending needed to maintain and expand the business. It is the cash available to repay debt and to pay the owners, so the \$90,000 debt repayment and the \$120,000 of distributions are uses of it, leaving \$140,000. Comparing free cash flow with distributions is how an analyst judges whether the payouts can be sustained.

```drawing
id: FIG-BAR-00476
# Lenders and owners are paid out of free cash flow
text: Bars to compare. Cash flow from operations: $560,000: $210,000 (capital expenditures) and $350,000 (free cash flow). Where the free cash flow goes: $90,000 (debt), $120,000 (distributions) and $140,000 (left over).
stack max=560000 Cash flow from operations: $560,000
- gray 210000 $210,000 ;; Capital expenditures
- green 350000 $350,000 ;; Free cash flow
stack max=560000 Where the free cash flow goes
- dark 90000 $90,000 ;; Debt
- dark 120000 $120,000 ;; Distributions
- green 140000 $140,000 ;; Left over
```

</MultipleChoice>

#### From Adjusted EBITDA Down to Free Cash Flow {/* #from-adjusted-ebitda-down-to-free-cash-flow */}

The same year can show a large EBITDA and very little cash. Sun Bear Co. rents bikes to other companies. Its net income was \$100,000, after \$40,000 of interest, \$30,000 of income tax, and \$230,000 of depreciation and amortization, so its EBITDA was \$400,000. (Operating income of \$170,000 plus depreciation and amortization gets there in one step, as long as net income holds nothing else below operating income.) Sun Bear also adds back \$50,000 that it spent to close a shop and \$50,000 of stock-based compensation, which makes its adjusted EBITDA **\$500,000**. To find the cash, take out every item that used cash and was left out of the measure:

- **Closing the shop** was paid in cash: -\$50,000. The stock-based compensation was not, so it stays.
- **Interest and taxes** were paid in cash: -\$70,000.
- **Accounts receivable** grew by \$80,000. That revenue is in EBITDA, but customers have not paid it yet: -\$80,000.
- **Cash flow from operations** is therefore **\$300,000**. Starting from net income gives the same amount: \$100,000 + \$230,000 + \$50,000 - \$80,000.
- **Capital expenditures** on new bikes were \$270,000. They are in neither EBITDA nor cash flow from operations, and subtracting them leaves **free cash flow of \$30,000**.

```drawing
id: FIG-BAR-01494
# Half a million of adjusted EBITDA, and $30,000 to spend
text: Sun Bear Co. goes from adjusted EBITDA of $500,000 down to free cash flow. Closing a shop took $50,000, interest and taxes $70,000, and $80,000 was not collected, which leaves cash from operations of $300,000. New bikes took $270,000, which leaves $30,000.
slide: bar/1.6/down/6
bridge h=440 $
- (start) Adjusted // EBITDA | 500000
- Closing // the shop | -50000
- Interest // and taxes | -70000
- Not collected | -80000
- (total) Cash from // operations | 300000
- New bikes | -270000
- (total) green Free // cash flow | 30000
[phone]
table Sun Bear Co. | Amount
- Adjusted EBITDA | $500,000
- Closing the shop | (50,000)
- Interest and taxes | (70,000)
- Not collected | (80,000)
- (total) Cash from operations | 300,000
- New bikes | (270,000)
- (total) Free cash flow | $30,000
```

Sun Bear's owners want a \$100,000 dividend. EBITDA makes it look easy, and free cash flow shows that \$70,000 would have to come from cash on hand or from a new loan. Dividends and loan repayments are paid **out of** free cash flow, so do not subtract them to find it. The more equipment a business needs, the less its EBITDA says about its cash, because EBITDA leaves out both the depreciation and the cost of replacing what wears out.

### Core Earnings and Adjusted Net Income {/* #core-earnings-and-adjusted-net-income */}

<Picture name="one-off-storm" />

Both measures try to show sustainable earning power. **Core earnings** remove gains and losses that are not expected to recur, such as gains on asset sales, impairment charges, and litigation settlements. **Adjusted net income** removes similar items on an **after-tax** basis, so the result is still a bottom-line figure.

**Example: Kodiak Partners**

| Item | Amount |
|---|--:|
| GAAP Net Income | \$180,000 |
| Less: Gain on sale of subsidiary (after tax) | (\$45,000) |
| Add: Restructuring charge (after tax) | \$20,000 |
| **Adjusted Net Income** | **\$155,000** |

<MultipleChoice id="MCQ-BAR-00033">

Panda Industries reported net income of \$600,000 for Year 2, after income tax at 25%. Its pretax income included an \$80,000 gain on the sale of a warehouse, a \$120,000 impairment charge on a plant it closed, and \$50,000 of stock-based compensation expense, which Panda incurs every year. Panda defines adjusted net income as net income excluding nonrecurring gains and losses, net of tax. What adjusted net income should Panda report for Year 2?

- \$570,000
  > This adds back the gain and subtracts the impairment charge, the reverse of the adjustments. A nonrecurring gain is removed from income, and a nonrecurring loss is added back.
- [o] \$630,000
  > The after-tax gain of \$60,000 (\$80,000 × 75%) comes out and the after-tax impairment of \$90,000 (\$120,000 × 75%) goes back in: \$600,000 - \$60,000 + \$90,000.
- \$640,000
  > This makes the adjustments at their pretax amounts. Net income is after tax, so each adjustment is made net of the 25% tax effect.
- \$667,500
  > This also adds back \$37,500 of stock-based compensation net of tax. Panda incurs that expense every year, so it is not a nonrecurring item under its own definition.

Adjusted net income starts from net income and removes the nonrecurring items at their after-tax amounts. The gain on the warehouse raised net income by \$80,000 × (1 - 25%) = \$60,000, so it is subtracted, and the impairment lowered net income by \$120,000 × 75% = \$90,000, so it is added back: \$600,000 - \$60,000 + \$90,000 = \$630,000. Stock-based compensation recurs every year and is a real cost of paying employees, so it stays in.

```drawing
id: FIG-BAR-00477
# Take the gain out and put the charge back, after tax
text: A running total: Net income, $600,000; warehouse gain, minus $60,000; plant impairment, plus $90,000; adjusted, $630,000. Stock-based compensation stays in.
bridge h=340 min=500000 $
- (start) Net income | 600000
- Warehouse // gain | -60000
- Plant // impairment | +90000
- (total) Adjusted | 630000
small Stock-based compensation stays in. The columns start at $500,000.
[phone]
table | Amount
- Net income | $600,000
- Warehouse gain | (60,000)
- Plant impairment | 90,000
- (total) Adjusted | $630,000
small Stock-based compensation stays in. 
```

</MultipleChoice>

### Same-Store Sales (Comparable-Store Sales) {/* #same-store-sales-comparable-store-sales */}

Retailers and restaurant chains grow in two ways: by selling more at existing locations and by opening new ones. Same-store sales measure only the first. The calculation includes only locations open during **both** the current and prior periods, which isolates organic growth.

$$
\text{Same-Store Sales Growth} = \frac{\text{Current Comparable Revenue} - \text{Prior Comparable Revenue}}{\text{Prior Comparable Revenue}} \times 100
$$

For example, Polar Inc.'s total sales rose from \$10.0 million to \$12.0 million, a 20% increase. But \$1.5 million came from stores opened this year. The stores open in both years sold \$10.5 million, up from \$10.0 million, so same-store sales grew only 5%. Most of the growth came from expansion, not from selling more at existing stores.

Each company defines which stores are comparable, and the definition matters as much as the arithmetic. A common definition counts a store only once it has been open for all of both periods, and drops a store from both periods once it closes, so that the two periods compare exactly the same set of stores. A store that opened during the prior year, or closed during the current one, would otherwise inflate or depress the growth rate.

Strictly, same-store sales is not a non-GAAP financial measure under the SEC's definition when the underlying sales are measured under GAAP. That definition leaves out measures calculated only from GAAP amounts and operating data, such as same-store sales and sales per square foot, so the SEC treats them as operating metrics or key performance indicators. Analysts use them alongside the non-GAAP measures above.

```drawing
id: FIG-BAR-00010
# Most of Polar's growth came from new stores
text: Polar Inc.'s sales rose from $10.0 million last year to $12.0 million this year. The stores open in both years sold $10.5 million, only 5% more. The other $1.5 million came from new stores.
stack max=12 Last year
- gray 10 $10.0 million
stack max=12 This year
- gray 10.5 $10.5 million ;; The same stores, up 5%
- green 1.5 $1.5 million ;; New stores
```

<MultipleChoice id="MCQ-BAR-00034">

Polar Inc. counts a store in same-store sales only if it was open for all of both years being compared. Its sales, in millions of dollars, were:

| Stores | Year 1 | Year 2 |
|---|---:|---:|
| 40 stores open throughout both years | \$20.0 | \$21.0 |
| Store opened March 1, Year 2 | 0.0 | 1.2 |
| Store closed June 30, Year 2 | 1.0 | 0.4 |
| **Total** | **21.0** | **22.6** |

What was Polar's same-store sales growth for Year 2?

- 1.9%
  > This keeps the closed store in both years. It was open for only half of Year 2, so its falling sales reflect the closing, not demand at comparable stores.
- 4.8%
  > This divides the \$1.0 million increase by Year 2 sales of \$21.0 million. Growth is measured against the prior period, \$20.0 million.
- [o] 5.0%
  > Only the 40 stores open throughout both years count: (\$21.0 million - \$20.0 million) ÷ \$20.0 million = 5.0%.
- 7.6%
  > This is total sales growth, (\$22.6 million - \$21.0 million) ÷ \$21.0 million. It mixes in the new store and the closed one, which same-store sales are designed to leave out.

Same-store sales compare the same set of stores in both periods. Under Polar's definition, the store opened in March of Year 2 and the store closed in June of Year 2 are both excluded, leaving the 40 stores open throughout: \$20.0 million in Year 1 and \$21.0 million in Year 2, growth of 5.0%. Total sales grew 7.6%, so part of the headline growth came from the new store rather than from selling more at existing ones.

</MultipleChoice>

### SEC Rules on Non-GAAP Measures {/* #sec-rules-on-non-gaap-measures */}

<Picture name="report" />

The SEC does not prohibit non-GAAP measures. It requires transparency, so that investors can see the adjustments and judge them. **Regulation G** applies whenever a public company discloses a non-GAAP measure publicly. **Item 10(e) of Regulation S-K** adds requirements for measures that appear in SEC filings.

| Requirement | Description |
|---|---|
| **Reconciliation** | Present the most directly comparable GAAP measure and a quantitative reconciliation to it (Regulation G and Item 10(e)). |
| **Equal or greater prominence** | In a filing, the GAAP measure must be presented with equal or greater prominence than the non-GAAP measure. |
| **Purpose** | In a filing, explain why management believes the measure is useful to investors. |
| **Prohibited adjustments** | In a filing, a liquidity measure may not exclude charges that required or will require cash settlement (EBIT and EBITDA are excepted), and a performance measure may not remove an item described as non-recurring, infrequent, or unusual if a similar item is reasonably likely to recur within two years or occurred within the prior two years. |
| **Placement and labels** | Non-GAAP measures may not appear on the face of the financial statements or in the notes, and may not use titles confusingly similar to GAAP measures. |
| **Not misleading** | Under both rules, a non-GAAP measure may not be misleading. The SEC staff's view is that excluding normal, recurring, cash operating expenses needed to run the business can make a performance measure misleading, even though no rule names that adjustment. |
| **Per-share amounts and EBITDA** | A liquidity measure, such as free cash flow, may not be presented per share. A measure called EBIT or EBITDA must be calculated exactly as the acronym says, starting from net income; any other adjustment needs a different title, such as "Adjusted EBITDA." |

Earnings releases furnished to the SEC on Form 8-K (Item 2.02) are not filed, but they must still meet the reconciliation, prominence, and purpose requirements. The staff positions in the last two rows come from the SEC staff's Compliance and Disclosure Interpretations (C&DIs) on non-GAAP measures, last revised in December 2022. For the exam, Item 10(e) of Regulation S-K is the rule to know, because Regulation S-K is one of the SEC references listed in the BAR blueprint.

An accurate number can still break the prominence rule. In an [order from December 2018](https://www.sec.gov/files/litigation/admin/2018/34-84956.pdf), the SEC found that two of ADT Inc.'s earnings releases from that year failed to give GAAP measures equal or greater prominence. The headline of the release for the first quarter said that adjusted EBITDA was up 7%, and the highlights at the top did not mention the net loss. That came in the body of the release: the loss had grown from \$141 million to \$157 million. ADT agreed to pay a \$100,000 penalty, without admitting or denying the SEC's findings.

<MultipleChoice id="MCQ-BAR-00035">

Grizzly Industries, a public company, plans to present non-GAAP measures in the MD&A section of its annual report on Form 10-K. For each measure, it will present the most directly comparable GAAP measure, a reconciliation to it, and a statement of why the measure is useful to investors. Which of the following presentations is permitted?

- [o] Adjusted EBITDA, presented after net income
  > A measure with a different title from EBITDA may carry other adjustments, and placing it after net income gives the GAAP measure greater prominence. With the reconciliation and statement of purpose, it meets Item 10(e).
- Free cash flow per share, presented after operating cash flow
  > Free cash flow is a liquidity measure, and liquidity measures may not be presented per share, whatever their placement or reconciliation.
- A measure titled EBITDA that also excludes restructuring charges
  > A measure called EBITDA must be calculated exactly as the acronym says. One with further adjustments needs a different title, such as Adjusted EBITDA.
- Adjusted net income, presented in the notes to the financial statements
  > Non-GAAP measures may not appear on the face of the financial statements or in the notes. They belong in MD&A, earnings releases, and similar disclosures outside the statements.

Item 10(e) of Regulation S-K does not ban non-GAAP measures in filings; it sets conditions. Each measure needs the comparable GAAP measure with equal or greater prominence, a reconciliation, and a statement of purpose, and some presentations are prohibited outright: non-GAAP measures in the financial statements or notes, liquidity measures per share, and measures called EBIT or EBITDA that are calculated any other way. Adjusted EBITDA, clearly titled and shown after net income, fits within those rules.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00036">

Panda Industries recorded restructuring charges in Year 1 and Year 3. In MD&A in its Year 3 Form 10-K, it plans to present adjusted operating income, which excludes the Year 3 charge, with a reconciliation to GAAP operating income and a statement of why the measure is useful. Under the SEC's rules for non-GAAP financial measures, which of the following is permitted?

- [o] Excluding the charge without calling it non-recurring
  > Item 10(e) restricts how such a charge is described, not whether it may be adjusted. Panda may exclude the charge as long as it does not call it non-recurring, infrequent, or unusual and the measure is not otherwise misleading.
- Excluding the charge and calling it non-recurring
  > A similar charge occurred in Year 1, within the two years before Year 3, so Panda may not describe the Year 3 charge as non-recurring, infrequent, or unusual.
- Showing the adjusted measure ahead of GAAP operating income
  > In a filing, the GAAP measure must be presented with equal or greater prominence than the non-GAAP measure, so the adjusted measure may not lead.
- Showing the adjusted measure on the face of the income statement
  > Non-GAAP measures may not appear on the face of the financial statements or in the notes. They belong in MD&A and similar disclosures.

Item 10(e) lets Panda present adjusted operating income in MD&A if GAAP operating income has equal or greater prominence, the two are reconciled, and Panda explains why the measure is useful. Excluding a restructuring charge is an adjustment Panda may make. But because a similar charge occurred within the prior two years, Panda may not describe the Year 3 charge as non-recurring, infrequent, or unusual. The rule limits the label, not the adjustment.

```drawing
id: FIG-BAR-00480
# An earlier charge limits the label, not the adjustment
text: A timeline of three years. Panda records restructuring charges in Year 1 and Year 3. The Year 1 charge is within the two years before the Year 3 charge, so the later one cannot be called non-recurring.
timeline 0..3 pad=0
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- year green 2..3 Year 3
- 0.5 w=400 A charge
- 2.5 w=460 Another charge ;; __Not "non-recurring"__
- span gray 0.5..2.5 Within the prior two years
```

</MultipleChoice>

#### Adjustments That Can Make a Measure Misleading {/* #adjustments-that-can-make-a-measure-misleading */}

<Picture name="tilted-scale" />

Meeting the reconciliation, prominence, and purpose requirements does not make a measure acceptable by itself. Regulation G bars a non-GAAP measure that is misleading, in a filing or anywhere else, and the SEC staff's C&DIs describe adjustments that can make a measure misleading even when every adjustment is disclosed and explained.

The first kind is **one-sided or inconsistent**. A measure that removes nonrecurring charges but keeps nonrecurring gains from the same period tilts every adjustment in management's favor. So does a measure that excludes a kind of charge this year that it did not exclude in earlier periods, unless the company discloses the change and explains why; depending on how significant the change is, the earlier periods may need to be recast.

The second kind is **individually tailored accounting**: an adjustment that changes how an amount is recognized or measured, rather than simply leaving it out. The C&DIs give three examples: treating revenue that GAAP recognizes ratably over time as if it were earned when the customer is billed; presenting revenue net, as if the company were an agent, when GAAP requires it to report revenue gross as the principal (or the reverse); and switching revenue or expenses from the accrual basis to the cash basis.

For example, Grizzly Industries reports operating income of \$9 million, including a \$3 million gain on the sale of a warehouse and a \$2 million charge to close a plant, and expects neither to recur. Adjusted operating income of \$11 million, which adds back the charge but keeps the gain, is one-sided. Removing both items gives \$8 million (\$9 million - \$3 million + \$2 million), which treats them alike.

<MultipleChoice id="MCQ-BAR-00037">

Panda Industries, a public company, reported operating income of \$40 million on revenue of \$310 million for Year 2. Operating income includes a \$6 million gain on the sale of a product line and a \$5 million charge to settle a lawsuit, and Panda does not expect either item to recur. Panda wants to present adjusted operating income that excludes nonrecurring items in its earnings release. What adjusted operating income treats the nonrecurring items consistently?

- \$29 million
  > This subtracts both items. The settlement charge was deducted in arriving at operating income, so removing it means adding it back.
- \$34 million
  > This removes the gain but leaves the settlement charge in. Excluding nonrecurring items consistently means removing the charge as well, by adding it back.
- [o] \$39 million
  > Removing both items means subtracting the \$6 million gain and adding back the \$5 million charge: \$40 million - \$6 million + \$5 million.
- \$45 million
  > This adds back the charge but keeps the gain, a one-sided adjustment that the SEC staff says can make a measure misleading.

Excluding nonrecurring items consistently means removing gains as well as charges. The gain increased operating income, so it is subtracted, and the settlement charge reduced operating income, so it is added back: \$40 million - \$6 million + \$5 million = \$39 million. Presenting \$45 million, which excludes only the charge, would remove the item that hurt the result while keeping the one that helped it, and the SEC staff's C&DIs say such a measure can be misleading even with a full reconciliation. Revenue is not needed.

```drawing
id: FIG-BAR-00481
# Dropping only the charge makes the year look too good
text: Columns. Reported: 40. Without both items: 39. Without only the charge: 45.
columns h=340
- gray Reported | $40 million
- green Without // both items | $39 million
- gray Without only // the charge | $45 million
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00038">

Bear Co., a public company, sells three-year software subscriptions, paid in full at the start, and recognizes the revenue ratably under GAAP. Which of the following reconciled non-GAAP measures would the SEC staff most likely view as substituting an individually tailored accounting method for GAAP?

- [o] Adjusted revenue that counts each subscription as earned when billed
  > This replaces GAAP's ratable recognition with recognition at billing. Changing the pattern of revenue recognition is the C&DIs' first example of tailored accounting.
- Adjusted EBITDA that excludes a restructuring charge
  > Excluding a charge removes an amount and shows it in the reconciliation; it does not change how GAAP recognizes or measures anything. With an accurate label, it is a permitted adjustment.
- Adjusted net income that excludes amortization of acquired intangibles
  > Excluding a noncash expense removes an amount without changing how it is measured. The adjustment is common when it is reconciled and clearly labeled.
- Free cash flow, defined as operating cash flow less capital expenditures
  > Free cash flow subtracts one GAAP amount from another. It does not change how either amount is recognized or measured.

A non-GAAP measure may add or remove amounts, but it may not change the accounting itself. GAAP recognizes Bear's subscription revenue ratably over the three-year term. A measure that treats the revenue as earned when customers are billed substitutes Bear's own recognition pattern for GAAP's, which the C&DIs describe as individually tailored accounting that can make a measure misleading, however fully it is reconciled. The other three measures add or remove whole GAAP amounts and leave their recognition and measurement as GAAP determines them.

```drawing
id: FIG-BAR-00482
# The adjusted measure moves three years of revenue to one
text: The revenue of one three-year subscription, without amounts. Under GAAP, a third is earned in each of the three years. Under the adjusted measure, all of it is earned in Year 1, when the customer is billed.
stack max=3 GAAP: earned over the term
- gray 1 Year 1
- gray 1 Year 2
- gray 1 Year 3
stack max=3 Adjusted: earned when billed
- green 3 All in Year 1
```

</MultipleChoice>

### Key Performance Indicators in MD&A {/* #key-performance-indicators-in-mda */}

<Picture name="same-store-shop" />

Same-store sales, subscriber counts, and customer retention rates are not non-GAAP financial measures, so Regulation G and Item 10(e) do not apply to them. Their disclosure still has rules. In 2020 the SEC issued interpretive guidance on MD&A that covers key performance indicators (KPIs) and other metrics that management uses to run the business. When a company presents such a metric in MD&A, the SEC generally expects it to come with three things: a clear definition of the metric and how it is calculated, a statement of why the metric gives investors useful information, and a statement of how management uses it to manage or monitor the business. If the metric rests on estimates or assumptions, the company should consider describing them too.

The guidance also covers changes. When a company changes how it calculates or presents a metric, it should consider disclosing, to the extent material, how the new method differs from the old, why it changed, and the effect of the change on the amounts reported now and in prior periods. If the change is significant, the company may need to recast the prior periods' figures so that the periods compare on the same basis. And because a metric in MD&A is part of the filing, the company's disclosure controls and procedures should cover how it is gathered and calculated.

For example, if Polar Inc. starts counting a store in same-store sales after 12 months of operation, instead of once it has been open for all of both years compared, it should disclose the new definition, the reason for it, and its effect on reported growth, and consider recasting the prior year's figure on the new basis. Suppose that growth would be 5% under the old definition and 8% under the new one. Polar's stores have sold exactly the same amount either way. An investor who sees only the 8%, beside last year's figure on the old definition, would take a change in the counting for a better year.

<MultipleChoice id="MCQ-BAR-00039">

Sloth Security reports its number of monitored homes in MD&A in its Form 10-K. In Year 3, unlike Years 1 and 2, it included homes in a free trial, raising the count by 4%. Under the SEC's guidance on metrics, which of the following should Sloth consider doing?

- Reconcile the new count to the most directly comparable GAAP measure
  > Reconciliation is an Item 10(e) requirement for non-GAAP financial measures. A count of homes is an operating metric with no comparable GAAP measure.
- Present GAAP revenue with greater prominence than the new count
  > The prominence rule applies to non-GAAP financial measures. A count of monitored homes is an operating metric, so the rule does not reach it.
- Drop the metric until two years have been counted the new way
  > Nothing requires a company to stop presenting a metric after changing it. The two-year look-back in Item 10(e) limits describing charges as non-recurring, not changes to metrics.
- [o] Disclose the change, the reason for it, and its effect on the counts
  > A company that changes how it calculates a metric should consider disclosing what changed, why, and the effect on current and prior amounts, and recasting prior periods if the change is significant.

The count of monitored homes is an operating metric, not a non-GAAP financial measure, so the reconciliation and prominence requirements of Item 10(e) do not apply. The SEC's MD&A guidance expects a metric to come with a clear definition, a statement of why it is useful, and how management uses it, and it asks a company that changes the calculation to consider explaining what changed, why, and how the change affected the amounts reported now and before. Because counting trial homes raised the count by 4%, Sloth should also consider recasting Years 1 and 2 on the new basis so that the growth it reports compares like with like.

</MultipleChoice>

---

## Non-Financial Measures of Performance {/* #non-financial-measures-of-performance */}

<Picture name="dashboard-inspector" />

Non-financial measures track the customers, employees, and operations that produce financial results. Many are **leading indicators**: a falling retention rate or rising employee turnover usually shows up first in these measures and only later in lower revenue and higher hiring costs.

### Common Non-Financial Measures {/* #common-non-financial-measures */}

| Category | Measure | Formula or Description |
|---|---|---|
| **Customer** | Customer Retention Rate | $((\text{End Customers} - \text{New Customers}) \div \text{Start Customers}) \times 100$ |
| **Customer** | Net Promoter Score (NPS) | % Promoters - % Detractors (from a 0-10 "would you recommend us" survey) |
| **Employee** | Employee Turnover Rate | $\text{Separations} \div \text{Average Headcount} \times 100$ |
| **Productivity** | Labor Productivity Rate | $\text{Output (units or revenue)} \div \text{Labor Hours}$ |
| **Service** | Ticket Response Time | Average time from a customer inquiry to the first response |
| **Quality** | Defect Rate | $\text{Defective Units} \div \text{Total Units Produced} \times 100$ |

<MultipleChoice id="MCQ-BAR-00040">

Cub Entertainment asked 800 customers how likely they were, on a scale of 0 to 10, to recommend its streaming service. It counts scores of 9 or 10 as promoters, 7 or 8 as passives, and 0 to 6 as detractors. Of the 800 customers, 360 were promoters, 240 were passives, and 200 were detractors. Cub's customer retention rate for the year was 90%. What is Cub's net promoter score?

- -10
  > This treats the 240 passives as detractors, giving 45% - 55%. Passives count in the total but in neither group.
- [o] 20
  > Promoters are 360 ÷ 800 = 45% of respondents and detractors are 200 ÷ 800 = 25%, so the score is 45 - 25 = 20.
- 45
  > This is the percentage of promoters alone. The score subtracts the percentage of detractors.
- 50
  > This counts the passives as promoters, giving 75% - 25%. Only scores of 9 or 10 are promoters.

Net promoter score is the percentage of promoters less the percentage of detractors, with all respondents as the base. Promoters are 45% and detractors 25%, so the score is 20. Passives are part of the base but neither add to nor subtract from the score. The score is reported as a number from -100 to 100, not a percentage. The retention rate is a separate customer measure and is not used.

```drawing
id: FIG-BAR-00484
# Passives are in the base and nowhere else
text: A bar. 800 customers: 45% (promoters), 30% (passives) and 25% (detractors). 45 - 25 is a score of 20.
stack max=800 800 customers
- green 360 45% ;; Promoters
- gray 240 30% ;; Passives
- dark 200 25% ;; Detractors
small 45 - 25 is a score of 20.
```

</MultipleChoice>

### Worked Example: Grizzly Industries {/* #worked-example-grizzly-industries */}

Grizzly Industries tracks the following metrics for the first quarter:

| Metric | Value |
|---|--:|
| Customers at start of Q1 | 2,000 |
| New customers acquired in Q1 | 350 |
| Customers at end of Q1 | 2,150 |
| Employee separations in Q1 | 18 |
| Average headcount in Q1 | 200 |
| Units produced in Q1 | 50,000 |
| Labor hours in Q1 | 25,000 |
| Defective units in Q1 | 750 |

The retention rate excludes new customers, because they were not there to retain:

$$
\text{Retention Rate} = \frac{2{,}150 - 350}{2{,}000} \times 100 = \frac{1{,}800}{2{,}000} \times 100 = 90\%
$$

$$
\text{Turnover Rate} = \frac{18}{200} \times 100 = 9\% \text{ for the quarter}
$$

$$
\text{Labor Productivity} = \frac{50{,}000}{25{,}000} = 2.0 \text{ units per labor hour}
$$

$$
\text{Defect Rate} = \frac{750}{50{,}000} \times 100 = 1.5\%
$$

Note that 9% turnover in one quarter would be roughly 36% for a full year, which would be high for most industries.

<MultipleChoice id="MCQ-BAR-00041">

Sloth Security had 4,000 subscribers at the start of Year 2. During the year it signed 900 new subscribers, and it ended the year with 4,300. Its net promoter score rose from 32 to 41 over the same period. What was Sloth Security's customer retention rate for Year 2?

- 15.0%
  > This is the share of starting subscribers lost (600 ÷ 4,000), the churn rate. The retention rate is its complement.
- 79.1%
  > This divides the 3,400 retained subscribers by the 4,300 at year-end. Retention measures how many of the customers at the start of the period stayed, so the base is the 4,000 starting subscribers.
- [o] 85.0%
  > Of the 4,300 subscribers at year-end, 900 were new, so 3,400 of the 4,000 starting subscribers stayed: 3,400 ÷ 4,000 = 85%.
- 107.5%
  > This divides ending subscribers by starting subscribers. That measures growth in the subscriber base, and it counts the 900 new subscribers as if they had been retained.

The retention rate is (ending customers - new customers) ÷ starting customers = (4,300 - 900) ÷ 4,000 = 85%. Put the other way, Sloth lost 600 subscribers (4,000 + 900 - 4,300), a churn rate of 15%. New subscribers are left out because they were not there at the start to be retained. The net promoter score is a separate customer measure and does not enter the calculation.

```drawing
id: FIG-BAR-00485
# 3,400 of the first 4,000 are still there
text: Bars to compare. At the start: 4,000: 3,400 (stayed: 85%) and 600 (left). At the end: 4,300: 3,400 (stayed) and 900 (new).
stack max=4300 At the start: 4,000
- green 3400 3,400 ;; Stayed: 85%
- (hatch) 600 600 ;; Left
stack max=4300 At the end: 4,300
- green 3400 3,400 ;; Stayed
- gray 900 900 ;; New
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00042">

Polar Inc.'s distribution center had 180 employees on January 1, Year 2, and 220 on December 31, Year 2. During the year, 30 employees left and 70 were hired. Polar measures turnover against average headcount. What was the distribution center's employee turnover rate for Year 2?

- 13.6%
  > This divides by ending headcount of 220. Turnover is measured against average headcount for the period.
- [o] 15.0%
  > Average headcount is (180 + 220) ÷ 2 = 200, and 30 separations ÷ 200 = 15.0%.
- 16.7%
  > This divides by starting headcount of 180 rather than average headcount.
- 35.0%
  > This divides the 70 hires by average headcount. Turnover counts the employees who left, not those hired.

The employee turnover rate is separations ÷ average headcount. Average headcount is (180 + 220) ÷ 2 = 200, so turnover is 30 ÷ 200 = 15.0%. The 70 hires do not enter the formula, though they explain the change in headcount: 180 + 70 - 30 = 220. A growing workforce can hide high turnover, which is why the rate counts separations rather than the net change.

</MultipleChoice>

### Averages, Partial Years, and Survey Scores {/* #averages-partial-years-and-survey-scores */}

Three of these measures are easy to get wrong, because the arithmetic looks simpler than it is.

**Weight an average by what it counts.** Sloth Security measures how long customers wait for an answer, and its regions are not the same size:

| Region | Requests | Average hours | Total hours |
|---|---:|---:|---:|
| East | 3,000 | 2.0 | 6,000 |
| Central | 1,500 | 4.0 | 6,000 |
| West | 500 | 9.0 | 4,500 |
| **Total** | **5,000** | **3.3** | **16,500** |

The company's average is 16,500 hours ÷ 5,000 requests = **3.3 hours**. Averaging the three regional averages gives 5.0 hours, because it lets the West's 500 requests count as much as the East's 3,000. The measure is hours per request, so each region's weight is its number of requests. An average can also hide a problem: 3.3 hours looks acceptable, while customers in the West wait 9.

<Picture name="leaving" />

**Compare a year with a year.** In the first quarter, 16 employees left Cub Entertainment while its headcount grew from 190 to 210. Average headcount is 200, so turnover is 16 ÷ 200 = 8%. Cub's limit is 16% a year, and 8% looks like half of it. But 8% is for one quarter. Four quarters like it would be 8% × 4 = **32%**, twice the limit.

```drawing
id: FIG-BAR-01495
# One quarter looks fine until it becomes a year
text: Cub Entertainment's employee turnover. One quarter is 8%, the limit for a year is 16%, and four quarters like this one would be 32%.
slide: bar/1.10/pace/2
columns h=430 %
- gray One quarter | 8%
- gray The limit // for a year | 16%
- green Four quarters // like this one | 32%
```

**Leave the middle out of the subtraction, but not out of the total.** A net promoter score comes from one survey question: from 0 to 10, how likely are you to recommend us? Customers who answer 9 or 10 are **promoters**, those who answer 0 to 6 are **detractors**, and those who answer 7 or 8 are **passives**, who count only in the total. Suppose that 200 of Sloth Security's customers answer: 110 are promoters, 50 are passives, and 40 are detractors. Promoters are 110 ÷ 200 = 55% and detractors are 40 ÷ 200 = 20%, so the score is 55 - 20 = **35**. Dividing by the 150 promoters and detractors alone would overstate both percentages.

### Partial and Total Factor Productivity {/* #partial-and-total-factor-productivity */}

<Picture name="worker-and-machine" />

Labor productivity is a **partial productivity** measure: it divides output by a single input. Partial measures are easy to compute and to benchmark, but they can mislead when one input replaces another. A plant that buys a faster machine, or starts buying a part it used to make, needs fewer labor hours for the same output, so its labor productivity rises even if the total cost of its inputs does not fall.

**Total factor productivity (TFP)** looks at all the inputs together. Because inputs come in different units (hours, pounds, kilowatt-hours), TFP adds them up at their prices: it is the quantity of output divided by the cost of all the inputs used. To compare two periods, measure both periods' inputs at the **same prices**, usually the current period's, so that the change shows how much input was used rather than what it cost.

$$
\text{TFP} = \frac{\text{Units of Output}}{\text{Cost of All Inputs at Current-Period Prices}}
$$

Grizzly Industries made 50,000 units in Q1 with 25,000 labor hours and 100,000 pounds of material. In Q2 a new cutting machine let it make another 50,000 units with only 20,000 hours, but the machine wastes more material, so it used 110,000 pounds. At Q2 prices of \$20 an hour and \$4 a pound, Q1's inputs cost \$500,000 + \$400,000 = \$900,000 and Q2's cost \$400,000 + \$440,000 = \$840,000. Labor productivity rose 25%, from 2.0 to 2.5 units per hour, but TFP rose only about 7%, from 55.6 to 59.5 units per \$1,000 of input. For simplicity, the example counts only labor and material; a full measure would also count the cost of the machine itself.

Using each quarter's own prices would give the wrong answer. Suppose that labor cost \$18 an hour and material \$3.50 a pound in Q1. At those prices, Q1's inputs cost only \$450,000 + \$350,000 = \$800,000, or 62.5 units per \$1,000, and the plant would seem to have become about 5% **less** productive by Q2, when it made 59.5. All that changed the result was higher prices, which say nothing about how well the plant uses its labor and material.

```drawing
id: FIG-BAR-00011
# The machine saved labor but used more material
text: What Grizzly Industries used to make 50,000 units, at the same prices. In the first quarter, $500,000 of labor and $400,000 of material. In the second, with the new machine, $400,000 of labor and $440,000 of material, so the total fell only from $900,000 to $840,000.
columns h=400 $
- (legend) gray Before the machine
- (legend) green After it
- Labor | 500000 | 400000
- Material | 400000 | 440000
- Total | 900000 | 840000
[phone]
stack max=900000 Before the machine: $900,000
- gray 500000 $500,000 ;; Labor
- green 400000 $400,000 ;; Material
stack max=900000 After it: $840,000
- gray 400000 $400,000 ;; Labor
- green 440000 $440,000 ;; Material
```

<MultipleChoice id="MCQ-BAR-00043">

Panda Industries' assembly plant made 24,000 cabinets in each of Year 1 and Year 2. In Year 1 its employees built the cabinet doors; in Year 2 Panda bought finished doors from a supplier instead. Direct labor hours fell from 12,000 to 9,600, and the plant's defect rate was unchanged. Which of the following conclusions about the plant's productivity is best supported?

- [o] Labor productivity rose, but purchased doors replaced some of the labor
  > Output per labor hour rose from 2.0 to 2.5 cabinets, but the plant now buys doors its employees used to build. Part or all of the gain reflects substituting a purchased input for labor rather than working faster.
- Labor productivity fell, because each cabinet now needs a purchased part
  > Labor productivity divides output by labor hours. Output was unchanged and hours fell, so it rose; buying a part does not enter the measure.
- The plant became 25% more efficient in using all of its inputs
  > This reads a partial measure as if it covered every input. Panda now pays a supplier for doors, a cost labor productivity ignores, so the plant may be no more efficient overall.
- Total factor productivity must have risen by the same 25%
  > Total factor productivity counts every input, including the purchased doors. Whether it rose depends on what the doors cost compared with the labor and materials they replaced, so it need not match the 25%.

Labor productivity is 24,000 ÷ 12,000 = 2.0 cabinets per hour in Year 1 and 24,000 ÷ 9,600 = 2.5 in Year 2, a 25% increase. But it is a partial measure: it ignores the doors Panda now buys, which took the place of the hours its employees used to spend building them. To judge whether the plant became more efficient overall, Panda needs total factor productivity, which compares output with the cost of all inputs, including the purchased doors, at the same prices in both years. The unchanged defect rate is not needed.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00044">

Moon Bear Outdoors makes camp stoves and measures total factor productivity on two inputs, direct labor and steel. Its results were:

| Item | Year 1 | Year 2 |
|---|---:|---:|
| Stoves produced | 10,000 | 11,000 |
| Direct labor hours | 5,000 | 4,400 |
| Pounds of steel | 40,000 | 46,000 |
| Labor rate per hour | \$28.00 | \$30.00 |
| Steel price per pound | \$4.50 | \$5.00 |

Measuring both years' inputs at Year 2 prices, by what percentage did Moon Bear's total factor productivity change from Year 1 to Year 2?

- -2.8%
  > This measures Year 1's inputs at Year 1 prices. The decline then reflects the higher labor rate and steel price, not more input used; pricing both years at Year 2 prices isolates productivity.
- [o] 6.4%
  > At Year 2 prices, Year 1's inputs cost \$350,000 and Year 2's cost \$362,000. Output per \$1,000 of input rose from 28.57 to 30.39 stoves, an increase of 6.4%.
- 10.0%
  > This is the growth in output alone. Productivity compares output with the inputs used, and Year 2 used more steel.
- 25.0%
  > This is the change in labor productivity, from 2.0 to 2.5 stoves per hour, a partial measure. Moon Bear used more steel per stove, which gave back part of the labor gain.

Pricing both years' inputs at Year 2 prices leaves only the quantities to differ. Year 1's inputs cost 5,000 hours × \$30 + 40,000 pounds × \$5.00 = \$350,000, so TFP is 10,000 ÷ \$350,000, or 28.57 stoves per \$1,000 of input. Year 2's cost 4,400 × \$30 + 46,000 × \$5.00 = \$362,000, so TFP is 11,000 ÷ \$362,000, or 30.39 stoves per \$1,000. TFP rose 30.39 ÷ 28.57 - 1 = 6.4%. Labor productivity rose 25%, but steel per stove rose from 4.0 to about 4.2 pounds, which offset much of the labor gain.

</MultipleChoice>

---

## The Balanced Scorecard {/* #the-balanced-scorecard */}

<Picture name="swot-compass-board" />

The **balanced scorecard**, developed by Robert Kaplan and David Norton, translates strategy into objectives and measures from **four perspectives**. Its purpose is balance: it keeps management from watching financial results while ignoring the customer, process, and people drivers that produce them.

| Perspective | Key Question | Example Objectives | Example Measures |
|---|---|---|---|
| **Financial** | How do we look to shareholders? | Increase profitability; use capital efficiently | ROE, EBITDA margin, FCF growth, economic value added |
| **Customer** | How do customers see us? | Improve satisfaction; grow market share | NPS, retention rate, on-time delivery % |
| **Internal Process** | What must we excel at? | Reduce defects; shorten cycle times | Defect rate, order fulfillment time, process cost |
| **Learning and Growth** | Can we keep improving and creating value? | Develop talent; foster innovation | Training hours per employee, turnover rate, patents filed |

### Balanced Scorecard Example: Cub Entertainment {/* #balanced-scorecard-example-cub-entertainment */}

Cub Entertainment set the following targets for the year:

| Perspective | Objective | Measure | Target | Actual | Status |
|---|---|---|---|---|---|
| Financial | Grow revenue | Revenue growth % | 12% | 14% | Met |
| Financial | Improve cash generation | Free cash flow | \$2.0M | \$1.8M | Missed |
| Customer | Raise loyalty | Customer retention rate | 92% | 90% | Missed |
| Customer | Improve responsiveness | Avg. ticket response time | Under 4 hrs | 3.5 hrs | Met |
| Internal Process | Reduce errors | Defect rate | Under 1.0% | 0.8% | Met |
| Learning and Growth | Develop employees | Training hours per employee | 40 hrs | 35 hrs | Missed |

Cub Entertainment **beat** its revenue target, but the scorecard shows weaknesses behind the headline: free cash flow fell short, retention was below target, and training was cut. Looking only at revenue, management would have missed all three.

:::tip[Exam Tip]

When a question presents a balanced scorecard, look for **conflicting signals** across perspectives. A favorite exam point is that strong financial results can hide weakening customer, process, or learning measures.

:::

<MultipleChoice id="MCQ-BAR-00045">

Panda Industries' balanced scorecard for Year 2 showed the following results:

| Perspective | Measure | Target | Actual |
|---|---|---|---|
| Financial | Operating income growth | 8% | 12% |
| Customer | Customer retention rate | 90% | 84% |
| Internal process | Defect rate | Under 1.5% | 2.4% |
| Learning and growth | Training hours per employee | 30 hrs | 18 hrs |

Which of the following is the best conclusion from Panda's scorecard?

- Panda is performing well, since it beat its financial target
  > This judges Panda on the financial perspective alone, which is what the balanced scorecard exists to prevent. Panda missed its targets in the other three perspectives.
- The measures conflict, so the scorecard cannot be relied on
  > Conflicting signals across perspectives are what the scorecard is designed to reveal. They are the information it provides, not a flaw in it.
- [o] Strong income may be masking problems that will hurt later
  > Customer, process, and learning measures are leading indicators. Lower retention, more defects, and less training tend to show up in financial results in later periods.
- Cutting training raised income and should continue next year
  > Less training may have helped this year's income, but training sits at the start of the cause-and-effect chain. It can lead to more defects and lower retention, which hurt future income.

Panda beat its financial target but missed every other one: retention fell short, defects ran well above target, and training hours were cut to 60% of the target. In the scorecard's cause-and-effect chain, learning and growth drives internal processes, which drive customer results, which drive financial results. Because the non-financial measures are leading indicators, this year's income growth may not last. Surfacing that kind of conflict is the scorecard's purpose.

```drawing
id: FIG-BAR-00489
# Three early measures missed, and income comes last
text: Panda's four measures in the order of cause and effect. Training hours were 18 against a target of 30. The defect rate was 2.4% against 1.5%. Retention was 84% against 90%. Operating income growth, at the end of the chain, was 12% against 8%.
timeline 0..12 pad=0
- 1.5 ^ w=380 Training ;; 18 hours, not 30
- 4.5 ^ w=380 Defects ;; 2.4%, not 1.5%
- 7.5 ^ w=380 Retention ;; 84%, not 90%
- 10.5 ^ w=380 Income growth ;; 12%, over 8%
- span gray 0.4..8.9 Missed
- span green 8.9..11.9 Beat
[phone]
table Measure | Target | Actual
- Training hours | 30 | 18
- Defect rate | 1.5% | 2.4%
- Retention | 90% | 84%
- Income growth | 8% | __12%__
small Each one drives the one below it.
```

</MultipleChoice>

### Linking the Perspectives {/* #linking-the-perspectives */}

<Picture name="alarm-install" />

The scorecard is most useful when the measures are linked in a cause-and-effect chain, running from learning and growth, through internal processes and customers, to financial results. For a security monitoring company such as Sloth Security, the chain might look like this:

```mermaid
%% FIG-BAR-00012
flowchart TD
    L["Increase training hours per technician"] --> I["Reduce average ticket response time"]
    I --> C["Improve customer retention rate"]
    C --> F["Grow recurring subscription revenue"]
    F --> V["Increase free cash flow and firm value"]
```

Tracing the chain shows management which operational levers matter most and where to spend. Different decisions call for different measures:

| Decision Context | Useful Measures |
|---|---|
| Evaluate an acquisition target | EBITDA, adjusted EBITDA, FCF, customer retention |
| Assess operational efficiency | Labor productivity, defect rate, cycle time |
| Monitor strategic execution | Balanced scorecard with targets and actuals |
| Compare with peers | Benchmarked EBITDA margins, turnover rates, NPS |
| Evaluate dividend sustainability | FCF relative to dividend payments |

<MultipleChoice id="MCQ-BAR-00046">

Polar Inc.'s strategy is to win more grocery chain customers by filling their orders faster and more completely than its competitors. It is building a balanced scorecard around that strategy. Which of the following measures belongs in the internal process perspective?

- Percentage of orders delivered on time
  > On-time delivery is the result the grocery chains see, so it belongs in the customer perspective. The internal process measure tracks the operation that produces it.
- Revenue from grocery chain customers
  > Revenue is a financial outcome of the strategy, so it belongs in the financial perspective, at the end of the cause-and-effect chain.
- Training hours per warehouse employee
  > Training builds the capabilities of employees, so it belongs in the learning and growth perspective, at the start of the chain.
- [o] Order fulfillment cycle time
  > Cycle time measures how well Polar runs the process of filling orders, the internal process the strategy says it must excel at.

The four perspectives form a chain. Training (learning and growth) should shorten order fulfillment (internal process), which should improve on-time delivery and win customers (customer), which should raise revenue (financial). Cycle time is the measure of the process itself. On-time delivery is close to it, but it measures the outcome from the customer's side, which is why the balanced scorecard places it in the customer perspective.

</MultipleChoice>

#### Worked Example: Sloth Security Cuts Its Training {/* #worked-example-sloth-security-cuts-its-training */}

<Picture name="empty-chairs" />

Sloth Security watches the alarms in 10,000 homes. In December, it cuts its technicians' training in half, which saves \$200,000. Operating income rises by the whole \$200,000 at once, and no customer complains. By June, technicians who do not know the system are making more mistakes. In September, when customers renew their contracts, more of them leave, and only in the next year are the sales gone.

```drawing
id: FIG-BAR-01496
# Profit is the last to know
text: Sloth Security cuts its training in December. In June there are more mistakes, and in September customers leave. Sales are down only in the next year. The measures that moved between June and September are leading measures.
slide: bar/1.8/late/3
timeline 0..13 pad=160 w=330
- 0 December ;; Training is cut
- 6 June ;; More mistakes
- 9 September ;; Customers leave
- 13 Next year ;; Sales are down
- span green 5..10 Leading measures move here
```

Profit here is a **lagging** measure: it reports what has already happened, when it is late to fix it. Mistakes and lost customers are **leading** measures, which move while management can still do something. The scorecard for the year of the cut shows both kinds:

| Perspective | Measure | Target | Actual |
|---|---|---:|---:|
| Financial | Operating income | \$1,000,000 | \$1,200,000 |
| Customer | Customer retention rate | 90% | 85% |
| Internal Process | Alarms handled wrong | 1% | 3% |
| Learning and Growth | Training hours per technician | 40 | 20 |

- **Retention.** Sloth started the year with 10,000 customers and ended it with 9,300, of whom 800 were new. So (9,300 - 800) ÷ 10,000 = **85%** of them stayed. Dividing 9,300 by 10,000 gives 93%, which counts customers who were not there to keep.
- **The cost.** In earlier years, 92% stayed. Seven points of 10,000 customers is 700 more who left, and at \$500 a year each, that is **\$350,000** of sales a year, against a saving of \$200,000.
- **What to fix first.** Read the card from the bottom up. Customers leave because of the mistakes, and the mistakes come from too little training, so training comes first. The other two are unlikely to improve until it does.

The chain is management's expectation, not a fact, so test it every year. If training goes up and the mistakes do not go down, something in the chain is wrong, and the company is spending money on the wrong thing.

---

## Benchmarking {/* #benchmarking */}

Benchmarking compares an entity's measures with a reference point: its own results elsewhere in the business, its competitors, or the best performers at a particular task.

| Type | Description | Example |
|---|---|---|
| **Internal** | Compares divisions, locations, or periods within the same entity | Sloth Security compares ticket response times across its East, Central, and West regions. |
| **External (competitive)** | Compares the entity with direct competitors or industry averages | Bear Co. compares its EBITDA margin with the industry median of 22%. |
| **Functional** | Compares one function or process with best-in-class performers, even in other industries | Polar Inc. studies a leading online retailer's warehouse operations to improve its own order fulfillment. |

<Picture name="height-chart-rivals" />

A competitor analysis follows a simple sequence:

1. Select the key performance indicators (KPIs) to compare.
2. Gather peer data.
3. Normalize the data for comparability.
4. Identify the gaps.
5. Develop action plans.
6. Monitor progress.

The normalizing step deserves care. Before comparing, make sure **accounting policies**, **business models**, and **geographic mix** are similar enough. A different depreciation method or revenue recognition pattern can make a profitable company look weaker than its peers, or the reverse. Even the same method can do it. Suppose two companies each buy the same \$50,000 truck and use straight-line depreciation with no salvage value. The one that expects to use it for 5 years reports \$10,000 of expense a year, and the one that expects 10 years reports \$5,000, so the second looks more profitable in each of the first five years.

**Example: Bear Co. vs. Industry**

| Metric | Bear Co. | Industry Median | Gap |
|---|---|---|---|
| EBITDA Margin | 19.5% | 22.0% | -2.5 pp |
| Customer Retention | 88% | 91% | -3.0 pp |
| Employee Turnover | 14% | 10% | +4.0 pp |
| Defect Rate | 2.1% | 1.4% | +0.7 pp |

Bear Co. trails the industry on all four measures (pp means percentage points). The measures are probably connected: high turnover means a less experienced workforce, which can explain both the higher defect rate and the weaker retention. Management would likely start with workforce stability before expecting the other measures to improve.

<MultipleChoice id="MCQ-BAR-00047">

Bear Co. is starting a benchmarking program. Which of the following is an example of functional benchmarking?

- Bear Co. compares defect rates across its three plants
  > Comparing locations within the same entity is internal benchmarking.
- Bear Co. compares its EBITDA margin with its main rival's
  > Comparing the entity with a direct competitor is external, or competitive, benchmarking.
- Bear Co. compares this year's retention rate with last year's
  > Comparing periods within the same entity is internal benchmarking.
- [o] Bear Co. compares its call center with a top hotel chain's
  > Functional benchmarking compares one function or process with best-in-class performers, even in other industries. A hotel chain does not compete with Bear, but its call center may be among the best.

The types of benchmarking differ in their reference point. Internal benchmarking compares divisions, locations, or periods within the same entity. External, or competitive, benchmarking compares the entity with direct competitors or industry averages. Functional benchmarking compares one function or process with the best performers anywhere, so studying a hotel chain's call center is functional benchmarking.

</MultipleChoice>

### Normalizing for Lease Accounting {/* #normalizing-for-lease-accounting */}

<Picture name="sublease" />

One accounting difference distorts EBITDA comparisons more than most: how a company pays for the assets it uses. Under ASC 842, a lessee reports an **operating lease** as a single lease cost, generally recognized straight-line, within operating expenses, so all of it reduces EBITDA. A **finance lease** is reported as amortization of the right-of-use asset and interest on the lease liability, and EBITDA adds both back. A company that buys its assets with borrowed money likewise reports depreciation and interest, which EBITDA also excludes. Two retailers with identical stores and identical cash costs can therefore report very different EBITDA if one rents its stores under operating leases and the other owns them.

Analysts in industries that lease heavily, such as retail, restaurants, and airlines, deal with this by adding operating lease cost, often called rent, back to EBITDA. The result is **EBITDAR**:

$$
\text{EBITDAR} = \text{EBITDA} + \text{Operating Lease Cost}
$$

Suppose Bear Co. owns its stores and reports EBITDA of \$500,000 on revenue of \$2,000,000, a 25% margin. Polar Inc. has the same revenue but rents its stores under operating leases costing \$120,000 a year, and reports EBITDA of \$380,000, a 19% margin. Bear seems to outperform by 6 percentage points. On an EBITDAR basis the two match: Polar's EBITDAR is \$500,000, a 25% margin, and Bear's equals its EBITDA because it pays no rent. The gap was lease accounting, not performance.

```drawing
id: FIG-BAR-00013
# Rent explains the whole gap
text: EBITDA of two retailers with $2,000,000 of revenue each. Bear Co., which owns its stores, reports $500,000. Polar Inc., which rents them, reports $380,000 after $120,000 of rent. With the rent added back, Polar has $500,000 too.
columns h=400 $ stacked
- (legend) gray EBITDA
- (legend) green Rent
- Bear // owns its stores | 500000
- Polar // rents its stores | 380000 | 120000
```

<MultipleChoice id="MCQ-BAR-00048">

Sun Bear Co. operates restaurants. For Year 2 it reported revenue of \$4,000,000 and net income of \$200,000. Its income statement also included the following:

| Item | Amount |
|---|---:|
| Interest expense, including \$20,000 on finance lease liabilities | \$60,000 |
| Income tax expense | 80,000 |
| Depreciation and amortization, including \$40,000 of finance lease amortization | 160,000 |
| Operating lease cost | 300,000 |

What is Sun Bear's EBITDAR margin for Year 2?

- 12.5%
  > This is the EBITDA margin, \$500,000 ÷ \$4,000,000. EBITDAR also adds back the \$300,000 of operating lease cost.
- 16.0%
  > This adds operating lease cost to EBIT of \$340,000 but leaves out depreciation and amortization. EBITDAR starts from EBITDA.
- [o] 20.0%
  > EBITDA of \$500,000 plus \$300,000 of operating lease cost is \$800,000, and \$800,000 ÷ \$4,000,000 = 20.0%.
- 21.5%
  > This adds the finance lease interest and amortization a second time. They are already in interest expense and in depreciation and amortization, which EBITDA adds back.

EBITDA is \$200,000 + \$60,000 + \$80,000 + \$160,000 = \$500,000. Because the finance lease interest and amortization sit in interest expense and in depreciation and amortization, EBITDA already excludes the cost of the finance leases. The operating lease cost is still inside operating expenses, so EBITDAR adds it back: \$500,000 + \$300,000 = \$800,000, a margin of 20.0%. That margin can be compared with that of a restaurant chain that owns its locations, whose EBITDA carries no rent.

</MultipleChoice>

---

## Limitations of Non-GAAP Measures {/* #limitations-of-non-gaap-measures */}

Non-GAAP measures are useful, but they carry risks that analysts and exam candidates must keep in mind.

| Limitation | Explanation |
|---|---|
| **No standard definition** | Each company defines its own EBITDA or adjusted net income, which makes comparisons difficult. |
| **Management bias** | Companies may choose exclusions that paint an overly favorable picture. |
| **Real costs excluded** | Stock-based compensation and restructuring charges consume real resources, whatever label management gives them. |
| **Capital intensity ignored** | EBITDA ignores depreciation, the cost of using up long-lived assets. Capital-intensive businesses can look far more profitable on an EBITDA basis than their cash flows support. |
| **Less assurance** | Non-GAAP measures sit outside the audited financial statements and do not receive the same audit scrutiny. |
| **Distraction from GAAP** | Heavy reliance on adjusted figures can draw attention away from weakening GAAP results. |

:::caution

If GAAP net income is falling while adjusted EBITDA is rising, look closely at the **nature and frequency** of the excluded items. "Non-recurring" charges that appear every year are a red flag that the adjustments may be hiding weaker fundamentals.

:::

<MultipleChoice id="MCQ-BAR-00049">

Bear Co., which runs delivery trucks, and Cub Entertainment each reported Year 2 EBITDA of \$20 million and similar interest expense. Depreciation and amortization was \$12 million for Bear and \$2 million for Cub, and capital spending was \$14 million for Bear and \$1 million for Cub. Which of the following conclusions is best supported?

- [o] EBITDA overstates Bear's earning power more than Cub's
  > Bear's trucks wear out at a cost of about \$12 million a year, a real cost that EBITDA leaves out, so Bear's EBITDA is much further from its sustainable earnings.
- Bear's free cash flow is likely higher than Cub's
  > Bear's \$14 million of capital spending, which EBITDA ignores, absorbs most of its cash. With similar EBITDA and interest, Cub's free cash flow is likely far higher.
- Bear's operating income is about the same as Cub's
  > Equal EBITDA does not mean equal operating income. After depreciation and amortization, Bear's operating income is about \$8 million and Cub's about \$18 million.
- EBITDA measures both companies' earning power equally well
  > EBITDA ignores depreciation, the cost of using up long-lived assets, so it flatters a capital-intensive company like Bear far more than one that needs few assets.

EBITDA leaves out depreciation and amortization, the cost of using up long-lived assets. For Cub, which needs few assets, the omission is small: its operating income is about \$18 million. For Bear it is large: operating income is about \$8 million, and its \$14 million of capital spending shows that the trucks really must be replaced. Equal EBITDA hides very different earning power and cash flow, which is why capital intensity is one of the main limitations of EBITDA.

```drawing
id: FIG-BAR-00493
# The same EBITDA, with very different costs left out
text: Bars to compare. Bear: EBITDA of $20 million: $8 million (operating income) and $12 million (depreciation and amortization). Cub: EBITDA of $20 million: $18 million (operating income) and $2 million (depreciation and amortization).
stack max=20 Bear: EBITDA of $20 million
- green 8 $8 million ;; Operating income
- gray 12 $12 million ;; Depreciation and amortization
stack max=20 Cub: EBITDA of $20 million
- green 18 $18 million ;; Operating income
- gray 2 $2 million ;; Depreciation and amortization
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule or formula | What the exam tests |
|---|---|---|
| **EBITDA and free cash flow** | EBITDA = Operating income + D&A (or Net income + Interest + Taxes + D&A); FCF = Operating cash flow - Capital expenditures | Reconciling from GAAP net income or operating cash flow and spotting add-backs that distort recurring performance |
| **SEC non-GAAP rules (Reg G and Reg S-K Item 10(e))** | Present the most directly comparable GAAP measure with **equal or greater prominence**; provide a quantitative reconciliation; never exclude normal recurring cash operating expenses | Identifying misleading adjustments or prominence violations in an earnings release or SEC filing |
| **Balanced scorecard** | Four perspectives: Financial, Customer, Internal Business Processes, and Learning and Growth | Linking leading non-financial drivers (training, cycle time, defects) to lagging financial outcomes |
| **Productivity and benchmarking** | Partial productivity = Output ÷ One input; Total factor productivity = Output ÷ Total cost of all inputs; normalize accounting methods before benchmarking | Comparing efficiency across periods and selecting fair peer benchmarks |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00050">

Cub Entertainment reported EBITDA of \$900,000 for Year 2. During the year it paid interest of \$70,000 and income taxes of \$150,000 in cash, equal to its interest and income tax expense, and its working capital other than cash increased by \$60,000, mostly from higher accounts receivable. Cub had no other noncash items. It spent \$250,000 on equipment and paid \$100,000 of dividends. What is Cub's free cash flow for Year 2?

- \$270,000
  > This also subtracts the \$100,000 of dividends. Dividends are paid out of free cash flow; they are not deducted in computing it.
- [o] \$370,000
  > Operating cash flow is \$900,000 - \$70,000 - \$150,000 - \$60,000 = \$620,000, and subtracting \$250,000 of capital expenditures leaves \$370,000.
- \$430,000
  > This skips the \$60,000 increase in working capital. EBITDA counts revenue when it is earned, but operating cash flow counts only what was collected.
- \$650,000
  > This subtracts capital expenditures from EBITDA. EBITDA is not operating cash flow: it leaves out the cash paid for interest and taxes and the increase in working capital.

EBITDA is not a measure of cash flow, so start by converting it to cash flow from operations. Under GAAP, interest and income taxes paid are operating cash flows, so subtract them, and subtract the \$60,000 increase in working capital, which is revenue earned but not yet collected: \$900,000 - \$70,000 - \$150,000 - \$60,000 = \$620,000. Free cash flow is operating cash flow less capital expenditures, \$620,000 - \$250,000 = \$370,000. The \$100,000 of dividends is a use of free cash flow, not part of its calculation.

```drawing
id: FIG-BAR-00494
# Free cash flow is less than half of EBITDA
text: A running total: EBITDA, $900,000; interest and taxes, minus $220,000; working capital, minus $60,000; equipment, minus $250,000; free cash flow, $370,000.
bridge h=360 $
- (start) EBITDA | 900000
- Interest // and taxes | -220000
- Working // capital | -60000
- Equipment | -250000
- (total) Free // cash flow | 370000
[phone]
table | Amount
- EBITDA | $900,000
- Interest and taxes | (220,000)
- Working capital | (60,000)
- Equipment | (250,000)
- (total) Free cash flow | $370,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00051">

Grizzly Industries, a public company, plans to present adjusted EBITDA, with a reconciliation to net income, in four places during Year 2. In which of the following is Grizzly subject to Regulation G but not to the requirement to present net income with equal or greater prominence?

- The MD&A section of its annual report on Form 10-K
  > A Form 10-K is filed with the SEC, so Item 10(e) of Regulation S-K applies, including its prominence requirement.
- The MD&A section of its quarterly report on Form 10-Q
  > A Form 10-Q is also filed with the SEC, so Item 10(e)'s prominence requirement applies.
- An earnings release it furnishes on Form 8-K
  > An earnings release furnished on Form 8-K is not filed, but it must still meet Item 10(e)'s reconciliation, prominence, and purpose requirements.
- [o] Investor-day slides posted only on its website
  > Slides that are neither filed with nor furnished to the SEC are a public disclosure governed by Regulation G alone, which requires the reconciliation but has no prominence rule.

Regulation G applies whenever a public company discloses a non-GAAP measure publicly: the company must present the most directly comparable GAAP measure and a reconciliation to it, and the measure may not be misleading. The equal-or-greater-prominence requirement comes from Item 10(e) of Regulation S-K, which applies to filings such as Forms 10-K and 10-Q, and whose reconciliation, prominence, and purpose requirements also reach earnings releases furnished on Form 8-K. Slides posted only on Grizzly's website are covered by Regulation G alone.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00052">

Sloth Security benchmarks ticket response time, the average time from a customer inquiry to the first response, across its three regions. Its results for the first quarter were:

| Region | Support agents | Tickets | Average response time (hours) |
|---|---:|---:|---:|
| East | 30 | 2,400 | 2.5 |
| Central | 10 | 1,200 | 4.0 |
| West | 10 | 400 | 7.0 |

What was Sloth's average ticket response time for the company as a whole?

- 3.0 hours
  > This leaves out the West region's 400 tickets, as if they were an outlier. A company-wide average includes every ticket, and the West's slow responses are what internal benchmarking should bring to light.
- [o] 3.4 hours
  > Weighting each region by its tickets: (2,400 × 2.5 + 1,200 × 4.0 + 400 × 7.0) ÷ 4,000 = 13,600 ÷ 4,000 = 3.4 hours.
- 3.7 hours
  > This weights the regions by support agents: (30 × 2.5 + 10 × 4.0 + 10 × 7.0) ÷ 50. The measure is an average over tickets, so each region's weight is its number of tickets.
- 4.5 hours
  > This is a simple average of the three regional averages. It gives the West's 400 tickets the same weight as the East's 2,400.

Ticket response time is an average over tickets, so the regional averages are weighted by the number of tickets each region handled. Total response time is 6,000 + 4,800 + 2,800 = 13,600 hours over 4,000 tickets, an average of 3.4 hours. The company-wide figure looks healthy, but internal benchmarking shows that the West takes nearly three times as long as the East, which is where management should look first.

```drawing
id: FIG-BAR-00496
# Most of the tickets are the East's quick ones
text: A bar. 4,000 tickets: 2,400 (east: 2.5 hours), 1,200 (central: 4.0 hours) and 400 (west: 7.0). 13,600 hours ÷ 4,000 tickets is 3.4 hours.
stack max=4000 4,000 tickets
- green 2400 2,400 ;; East: 2.5 hours
- gray 1200 1,200 ;; Central: 4.0 hours
- dark 400 400 ;; West: 7.0
small 13,600 hours ÷ 4,000 tickets is 3.4 hours.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00053">

Panda Industries' balanced scorecard sets a target for employee turnover of no more than 15% a year. In the first quarter, 12 employees left its plant, and headcount rose from 150 to 170. If turnover continues at the first-quarter rate, which of the following assessments is best supported?

- On track: 7.5% for the quarter is under the 15% target
  > This compares one quarter's turnover with an annual target. At 7.5% a quarter, turnover for the year would be about 30%.
- Off track: about 28% a year against a 15% target
  > This divides by ending headcount of 170. Turnover is measured against average headcount, (150 + 170) ÷ 2 = 160.
- [o] Off track: about 30% a year against a 15% target
  > Turnover for the quarter is 12 ÷ 160 = 7.5%, and four quarters at that rate is about 30% a year, twice the target.
- Off track: about 32% a year against a 15% target
  > This divides by starting headcount of 150 rather than average headcount of 160.

The turnover rate is separations ÷ average headcount: 12 ÷ ((150 + 170) ÷ 2) = 7.5% for the quarter. The scorecard target is annual, so put the two on the same basis: at the first-quarter pace, turnover for the year would be about 4 × 7.5% = 30%, double the 15% target. Because learning and growth measures are leading indicators, the scorecard flags a risk to process quality and customer results before it reaches the financial perspective.

```drawing
id: FIG-BAR-00497
# Compare a year with a year
text: Columns. First quarter: 7.5%. A year at that pace: 30%. The target for a year: 15%.
columns h=340
- gray First quarter | 7.5%
- green A year // at that pace | 30%
- gray The target // for a year | 15%
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00054">

Bear Co. reported net income of \$500,000 and cash flow from operations of \$900,000 for Year 2. It spent \$650,000 on capital expenditures to maintain and expand its delivery fleet and paid \$300,000 of dividends. It has reported similar amounts in each of the last three years. Which of the following conclusions about Bear's dividend is best supported?

- Sustainable, because net income of \$500,000 exceeds it
  > Net income includes noncash revenues and expenses and ignores capital spending. Dividends are paid in cash, so their sustainability is judged against free cash flow.
- Sustainable, because operating cash flow of \$900,000 exceeds it
  > Operating cash flow ignores the \$650,000 Bear spends on its fleet to keep the business running. Dividends come out of what is left after that spending.
- Not sustainable, because the payout exceeds 50% of net income
  > No rule caps a dividend at half of net income. The 60% payout matters less than whether the cash left after capital spending covers the dividend.
- [o] Not sustainable, since free cash flow of \$250,000 falls short
  > Free cash flow is \$900,000 - \$650,000 = \$250,000, \$50,000 less than the dividend, so Bear must borrow or draw down cash to keep paying it.

Dividend sustainability is judged by comparing free cash flow with the dividend. Bear's free cash flow is \$900,000 - \$650,000 = \$250,000, and it paid \$300,000 of dividends, so each year the dividend exceeds the cash its operations generate after capital spending by \$50,000. A shortfall that repeats year after year has to be funded by borrowing or by running down cash, so the dividend cannot be kept at this level unless free cash flow rises.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00055">

For Year 2, Bear Co. and Panda Industries each had revenue of \$1,000,000, no amortization, and identical \$600,000 equipment with no salvage value. Bear depreciates it straight-line over 5 years, and Panda over 10. Operating income was \$100,000 for Bear and \$160,000 for Panda. Which of the following conclusions is best supported?

- [o] Their EBITDA margins match, so the gap is depreciation policy
  > Adding back depreciation gives EBITDA of \$220,000 for each, a 22% margin. The \$60,000 gap in operating income is the difference in depreciation, \$120,000 against \$60,000.
- Panda runs its business more profitably than Bear does
  > This reads operating margins of 16% and 10% at face value. Benchmarking first normalizes for accounting policies, and once the different useful lives are removed, the companies perform alike.
- Bear's equipment is wearing out twice as fast as Panda's
  > The equipment is identical. A 5-year life is an accounting estimate; it does not change how fast the equipment physically wears out.
- EBITDA would not help, since both companies depreciate equipment
  > EBITDA adds back depreciation, so it removes the effect of different useful lives. That is exactly why it helps here.

Benchmarking requires normalizing for accounting policies before comparing. Bear's depreciation is \$600,000 ÷ 5 = \$120,000 and Panda's is \$600,000 ÷ 10 = \$60,000, which explains the whole \$60,000 difference in operating income. EBITDA removes depreciation: Bear's is \$100,000 + \$120,000 = \$220,000 and Panda's is \$160,000 + \$60,000 = \$220,000, both 22% of revenue. The two companies perform alike; only their depreciation estimates differ.

```drawing
id: FIG-BAR-00499
# Add back depreciation, and the two are the same
text: Bars to compare. Bear, over 5 years: EBITDA of $220,000: $100,000 (operating income) and $120,000 (depreciation). Panda, over 10 years: EBITDA of $220,000: $160,000 (operating income) and $60,000 (depreciation).
stack max=220000 Bear, over 5 years: EBITDA of $220,000
- green 100000 $100,000 ;; Operating income
- gray 120000 $120,000 ;; Depreciation
stack max=220000 Panda, over 10 years: EBITDA of $220,000
- green 160000 $160,000 ;; Operating income
- gray 60000 $60,000 ;; Depreciation
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00056">

Polar Inc., a public company, reported the following, in thousands of dollars:

| Item | Year 1 | Year 2 | Year 3 |
|---|---:|---:|---:|
| GAAP net income | \$900 | \$820 | \$700 |
| Adjusted EBITDA | 1,500 | 1,560 | 1,620 |
| Restructuring charges excluded from adjusted EBITDA as non-recurring | 80 | 160 | 260 |

Which conclusion is best supported?

- Core operations improved each year, as adjusted EBITDA shows
  > Adjusted EBITDA rose only because ever-larger restructuring charges were excluded. With the charges put back, adjusted EBITDA fell from \$1,420,000 to \$1,360,000, and GAAP net income fell each year.
- GAAP net income is distorted by one-time charges and can be set aside
  > The charges are not one-time: Polar recorded one in every year, each larger than the last. A charge that recurs is part of the cost of running the business.
- The charges were disclosed each year, so excluding them is reliable
  > Disclosure lets a reader see the adjustments, but it does not make a recurring charge non-recurring. The pattern of the charges is what matters.
- [o] Recurring charges suggest adjusted EBITDA overstates performance
  > Charges labeled non-recurring appeared in all three years and grew each year, so excluding them hides a real, ongoing cost.

When GAAP net income falls while adjusted EBITDA rises, look at the nature and frequency of the excluded items. Polar's "non-recurring" restructuring charges grew from \$80,000 to \$260,000 and appeared every year, so they behave like an ongoing operating cost. Excluding them let adjusted EBITDA rise while adjusted EBITDA with the charges put back (\$1,500,000 - \$80,000 and \$1,620,000 - \$260,000) fell from \$1,420,000 to \$1,360,000 and GAAP net income fell from \$900,000 to \$700,000. In an SEC filing, Polar also could not describe the Year 3 charge as non-recurring, because similar charges occurred within the prior two years.

```drawing
id: FIG-BAR-00500
# Only the figure without the charges is rising
text: Polar Inc.'s measures over three years, in thousands of dollars. Adjusted EBITDA rises from $1,500 to $1,560 and $1,620. With the restructuring charges put back, it falls from $1,420 to $1,400 and $1,360. GAAP net income falls from $900 to $820 and $700.
chart h=560 x=1..4.1 y=0..2000:500 $ xt="1 Year 1, 2 Year 2, 3 Year 3"
- line green 1,1500 2,1560 3,1620 ;; Adjusted EBITDA
- line gray 1,1420 2,1400 3,1360 ;; With the charges
- line dark 1,900 2,820 3,700 ;; GAAP net income
small In thousands
[phone]
table In thousands | Year 1 | Year 3
- Adjusted EBITDA | $1,500 | __$1,620__
- With the charges | 1,420 | 1,360
- GAAP net income | 900 | 700
```

</MultipleChoice>
