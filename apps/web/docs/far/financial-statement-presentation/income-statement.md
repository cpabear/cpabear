---
uid: far-income-statement
description: "Single-step and multiple-step income statements, discontinued operations, and expense disaggregation. Free FAR chapter with practice questions."
---

# Income Statement

<Picture name="far/2.3/register" />

The **income statement** (also called the **statement of operations** or **profit and loss statement**) reports an entity's financial performance over a period of time. It answers one question: how much did the company earn, or lose, during the period? Investors read it to judge how well the business is doing and to predict how it will do next, which is why GAAP cares so much about separating ongoing results from one-time events. FAR asks you to prepare single-step and multiple-step statements, place items in the right section, report discontinued operations, and compute gains and losses on foreign currency transactions. This chapter covers each of these in turn, along with the new expense disaggregation disclosures for public companies.

## Elements of the Income Statement {/* #elements-of-the-income-statement */}

The income statement is an accrual-basis statement: revenues are recognized when earned and expenses when incurred, regardless of when cash changes hands. It reports four elements, which come in two pairs.

**Revenues** and **expenses** come from the entity's ongoing major or central operations (the wording the Codification uses to define revenue): sales revenue, service revenue, and interest revenue for a bank on one side; cost of goods sold, salaries, and depreciation on the other. **Gains** and **losses** are increases and decreases in equity from other transactions and events, typically peripheral or incidental ones such as selling a piece of equipment or settling a lawsuit. The distinction drives where an item appears on the statement, and it also drives how the item is reported.

```drawing
id: FIG-FAR-00041
# Only revenues and expenses come from the main business
text: Four pictures in two pairs. Revenues, such as selling the goods, and expenses, such as paying wages, come from the main business. Gains, such as selling an old truck for more than its carrying amount, and losses, such as settling a lawsuit, come from other events.
slide: far/2.2/four
cards h=200
- ![bike-buyer] Revenues ;; Selling goods
- ![pay-window] Expenses ;; Paying wages
- ![truck-sale] Gains ;; Selling a truck
- ![gavel] Losses ;; Settling a lawsuit
```

**Revenues and expenses are reported gross. Gains and losses are reported net.** When Bear Co. sells equipment that cost \$50,000, with accumulated depreciation of \$30,000, for \$25,000, it does not report \$25,000 of revenue and \$20,000 of expense. It reports a single gain of \$5,000:

$$
\text{Gain} = \$25{,}000 - (\$50{,}000 - \$30{,}000) = \$5{,}000
$$

```journal
Dr. Cash[a]                       25,000
Dr. Accumulated depreciation[ca]  30,000
    Cr. Equipment[a]                  50,000
    Cr. Gain on sale of equipment[g]   5,000
```

It also helps to see expenses as **expired costs**. A cost that still has future benefit, such as prepaid insurance, inventory, or equipment, is an asset on the balance sheet. When the benefit is used up, the cost expires and moves to the income statement as an expense: insurance expense, cost of goods sold, or depreciation.

<MultipleChoice id="MCQ-FAR-00045">

Polar Co., a manufacturer, had the following items in Year 2:

| Item | Amount |
|---|---:|
| Sales revenue | \$800,000 |
| Interest revenue | 10,000 |
| Proceeds from selling a delivery truck with a carrying amount of \$15,000 | 22,000 |
| Cash received from customers in advance for goods to be shipped in Year 3 | 20,000 |
| Proceeds from issuing common stock | 100,000 |

What total amount of revenues and gains should Polar report in its Year 2 income statement?

- [o] \$817,000
  > Sales revenue and interest revenue, plus the \$7,000 gain on the truck, reported net.
- \$832,000
  > This reports the full \$22,000 proceeds from the truck: \$800,000 + \$10,000 + \$22,000. A sale of equipment is peripheral to Polar's operations, so only the \$7,000 gain is reported.
- \$837,000
  > This includes the customer advances: \$817,000 + \$20,000. Polar has not yet delivered the goods, so the cash is unearned revenue, a liability, until it ships them.
- \$917,000
  > This includes the stock issuance: \$817,000 + \$100,000. Issuing stock is an investment by owners, which increases equity but is neither a revenue nor a gain.

Revenues and gains are \$800,000 + \$10,000 + (\$22,000 - \$15,000) = \$817,000. Revenues are reported gross, but gains and losses are reported net, so the truck sale shows only the excess of the proceeds over its carrying amount.

```drawing
id: FIG-FAR-00652
# Much of the cash that came in is not income
text: A table. Sales, Came in: $800,000; Reported: $800,000. Interest, Came in: 10,000; Reported: 10,000. Truck, net of $15,000, Came in: 22,000; Reported: 7,000. Customers, in advance, Came in: 20,000; Reported: 0. Stock issued, Came in: 100,000; Reported: 0. Revenues and gains, Reported: $817,000.
table | Came in | Reported
- Sales | $800,000 | $800,000
- Interest | 10,000 | 10,000
- Truck, net of $15,000 | 22,000 | __7,000__
- Customers, in advance | 20,000 | 0
- Stock issued | 100,000 | 0
- (total) Revenues and gains | | $817,000
```

</MultipleChoice>

---

## Single-Step and Multiple-Step Formats {/* #single-step-and-multiple-step-formats */}

GAAP does not prescribe a format, and two are common.

A **single-step** statement groups all revenues and gains together, then subtracts all expenses and losses in one step:

```statement
Bear Co.
Income Statement (Single-Step)
Year Ended December 31

| Amount
Revenues and gains:
  Sales revenue | $500,000
  Interest revenue | 10,000
  Gain on sale of investments | 5,000
---
    Total revenues and gains | 515,000

Expenses and losses:
  Cost of goods sold | 300,000
  Selling expenses | 50,000
  Administrative expenses | 40,000
  Interest expense | 15,000
  Loss on lawsuit | 8,000
---
    Total expenses and losses | 413,000
---
Income before income taxes | 102,000
Income tax expense | 30,600
---
Net income | $71,400
===
```

A **multiple-step** statement separates operating from nonoperating activities and shows subtotals such as **gross profit** and **operating income**. The same numbers look like this:

```statement
Bear Co.
Income Statement (Multiple-Step)
Year Ended December 31

| Amount
Sales revenue | $500,000
Cost of goods sold | 300,000
---
Gross profit | 200,000

Operating expenses:
  Selling expenses | 50,000
  Administrative expenses | 40,000
---
    Total operating expenses | 90,000
---
Operating income | 110,000

Other revenues and gains:
  Interest revenue | 10,000
  Gain on sale of investments | 5,000
Other expenses and losses:
  Interest expense | (15,000)
  Loss on lawsuit | (8,000)
---
Income before income taxes | 102,000
Income tax expense | 30,600
---
Income from continuing operations | $71,400
===
```

<Picture name="many-steps" />

Net income is the same under both formats; only the subtotals differ. (With no discontinued operations, income from continuing operations is net income.) The multiple-step format is tested more often, so know its order: sales, cost of goods sold, gross profit, operating expenses, operating income, other revenues, gains, expenses, and losses, income tax expense, income from continuing operations, discontinued operations (net of tax), and net income.

```drawing
id: FIG-FAR-00042
# The multiple-step statement stops on the way down
text: A running total. Sales of $500,000 less cost of goods sold of $300,000 leave gross profit of $200,000. Less operating expenses of $90,000, that leaves operating income of $110,000. Less $8,000 of other items and $30,600 of income tax, net income is $71,400.
slide: far/2.2/multi/3
bridge h=400 $
- (start) Sales | 500000
- Cost of // goods sold | -300000
- (total) green Gross // profit | 200000
- Operating // expenses | -90000
- (total) green Operating // income | 110000
- Other // items, net | -8000
- Income // tax | -30600
- (total) Net // income | 71400
[phone]
stack max=500000 Sales: $500,000
- gray 300000 $300,000 ;; Cost of goods sold
- green 200000 $200,000 ;; Gross profit
stack max=500000 Gross profit: $200,000
- gray 90000 $90,000 ;; Operating expenses
- green 110000 $110,000 ;; Operating income
stack max=500000 Operating income: $110,000
- gray 38600 $38,600 ;; Other items and income tax
- green 71400 $71,400 ;; Net income
```

Not every gain or loss is nonoperating, though. A gain or loss on the sale of property, plant, and equipment, and an impairment loss on an asset held for use, must be included in operating income whenever the statement presents that subtotal. The usual other revenues, gains, expenses, and losses are interest, dividends, and gains and losses on investments. Bear Co.'s [income statements](./sample-financial-statements.md#income-statements) in the Sample Financial Statements chapter show a complete multiple-step statement for two years, with the gain on a sale of equipment in operating income and earnings per share at the bottom.

<RealExample logos="exxonmobil, lululemon" title="One single-step statement, and one multiple-step">

<Picture name="refinery" />

Real companies use both.

ExxonMobil's statement has the single-step shape. For 2025, it added up \$332 billion of revenues and other income, subtracted \$291 billion of costs and other deductions at once, and reported \$41 billion of income before income taxes, with no line for gross profit or operating income ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/34088/000003408826000045/R3.htm)).

The statement of lululemon stops along the way. For fiscal 2025, it went from \$11.1 billion of net revenue to \$6.3 billion of gross profit, \$2.2 billion of income from operations, and \$1.6 billion of net income ([Form 10-K for fiscal 2025](https://www.sec.gov/Archives/edgar/data/1397187/000139718726000020/R5.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00046">

Kodiak Corp. reports the following for Year 2:

| Item | Amount |
|---|---:|
| Sales | \$950,000 |
| Sales returns and allowances | 30,000 |
| Cost of goods sold | 540,000 |
| Selling expenses | 110,000 |
| General and administrative expenses | 85,000 |
| Interest expense | 20,000 |
| Interest and dividend revenue | 14,000 |
| Loss on sale of available-for-sale debt securities | 9,000 |
| Income tax expense | 42,500 |

What amount should Kodiak report as operating income in its Year 2 multiple-step income statement?

- \$165,000
  > This deducts interest expense as an operating expense: \$185,000 - \$20,000. Interest is a cost of financing, reported with other expenses below operating income.
- \$170,000
  > This is income before income taxes, \$185,000 - \$20,000 + \$14,000 - \$9,000, which also includes the interest expense, the interest and dividend revenue, and the loss on securities. Operating income comes before those items.
- \$176,000
  > This deducts the loss on the sale of securities: \$185,000 - \$9,000. For a company that does not invest as its main business, gains and losses on investments are reported below operating income.
- [o] \$185,000
  > Net sales of \$920,000 (\$950,000 - \$30,000), less cost of goods sold of \$540,000 and selling, general, and administrative expenses of \$195,000 (\$110,000 + \$85,000).

| Kodiak Corp. | Year 2 |
|---|---:|
| Net sales (\$950,000 - \$30,000) | \$920,000 |
| Cost of goods sold | (540,000) |
| **Gross profit** | **380,000** |
| Selling expenses | (110,000) |
| General and administrative expenses | (85,000) |
| **Operating income** | **185,000** |
| Interest expense | (20,000) |
| Interest and dividend revenue | 14,000 |
| Loss on sale of available-for-sale debt securities | (9,000) |
| **Income before income taxes** | **170,000** |
| Income tax expense | (42,500) |
| **Net income** | **\$127,500** |

```drawing
id: FIG-FAR-00653
# Operating income stops before interest and taxes
text: A bar. Net sales: $920,000: $540,000 (cost of goods sold), $110,000 (selling), $85,000 (general) and $185,000 (operating income). Interest, dividends, the loss on securities, and income tax come after it.
stack max=920000 Net sales: $920,000
- gray 540000 $540,000 ;; Cost of goods sold
- dark 110000 $110,000 ;; Selling
- gray 85000 $85,000 ;; General
- green 185000 $185,000 ;; Operating income
small Interest, dividends, the loss on securities, and income tax come after it.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00047">

Grizzly Inc., a manufacturer, reports the following for Year 2:

| Item | Amount |
|---|---:|
| Net sales | \$1,500,000 |
| Cost of goods sold | 900,000 |
| Selling, general, and administrative expenses | 350,000 |
| Impairment loss on a machine held for use | 40,000 |
| Gain on sale of a warehouse | 25,000 |
| Interest expense | 30,000 |
| Dividend revenue | 8,000 |

What amount should Grizzly report as operating income in its Year 2 multiple-step income statement?

- \$210,000
  > This moves the gain on the warehouse below operating income: \$235,000 - \$25,000. A gain or loss on the sale of property, plant, and equipment is included in operating income when the statement presents that subtotal.
- \$213,000
  > This is income before income taxes, \$235,000 - \$30,000 + \$8,000, which also includes the interest expense and the dividend revenue. Both are reported below operating income.
- [o] \$235,000
  > Net sales less cost of goods sold, selling, general, and administrative expenses, and the impairment loss, plus the gain on the warehouse: \$1,500,000 - \$900,000 - \$350,000 - \$40,000 + \$25,000.
- \$250,000
  > This reports both the impairment loss and the gain below operating income: \$1,500,000 - \$900,000 - \$350,000. Impairment losses on assets held for use and gains and losses on sales of property, plant, and equipment are operating items.

| Grizzly Inc. | Year 2 |
|---|---:|
| Net sales | \$1,500,000 |
| Cost of goods sold | (900,000) |
| **Gross profit** | **600,000** |
| Selling, general, and administrative expenses | (350,000) |
| Impairment loss on machine | (40,000) |
| Gain on sale of warehouse | 25,000 |
| **Operating income** | **235,000** |
| Interest expense | (30,000) |
| Dividend revenue | 8,000 |
| **Income before income taxes** | **\$213,000** |

GAAP requires gains and losses on the sale of property, plant, and equipment, and impairment losses on assets held for use, to be included in operating income whenever that subtotal is presented. Interest and dividends are nonoperating.

```drawing
id: FIG-FAR-00654
# The machine and the warehouse count as operating
text: A running total: Gross profit, $600,000; operating expenses, minus $350,000; impairment loss, minus $40,000; gain on the warehouse, plus $25,000; operating income, $235,000. Interest and dividends come after operating income.
bridge h=360 $
- (start) Gross // profit | 600000
- Operating // expenses | -350000
- Impairment // loss | -40000
- Gain on the // warehouse | +25000
- (total) Operating // income | 235000
small Interest and dividends come after operating income.
[phone]
table | Amount
- Gross profit | $600,000
- Operating expenses | (350,000)
- Impairment loss | (40,000)
- Gain on the warehouse | 25,000
- (total) Operating income | $235,000
small Interest and dividends come after operating income.
```

</MultipleChoice>

### Income from Continuing Operations {/* #income-from-continuing-operations */}

**Income from continuing operations** is the result of the entity's ongoing activities after income tax but before any discontinued operations. It includes operating revenues and expenses, nonoperating items such as interest and gains or losses on investments, and the income tax expense on those items.

Items that are **unusual in nature or infrequent in occurrence**, such as a large loss from an earthquake, stay inside income from continuing operations. They may be shown as a separate line item or disclosed in the notes, but they are reported **before tax**, not net of tax. GAAP no longer has a separate "extraordinary items" category, so discontinued operations are the only income statement section reported net of tax.

<RealExample logos="norfolk-southern" title="A derailment among the operating expenses">

<Picture name="freight-train" />

In February 2023, a Norfolk Southern train derailed in East Palestine, Ohio. The railroad's income statement for 2023 has a line called "Eastern Ohio incident," \$1,116 million, among its railway operating expenses ([Form 10-K for 2023](https://www.sec.gov/Archives/edgar/data/702165/000070216524000005/R3.htm)). The amount is before tax. It is part of the \$9,305 million of operating expenses that leave \$2,851 million of income from railway operations, and the year's tax is on one line further down. Nothing at the foot of the statement is called extraordinary or shown net of tax.

</RealExample>

<MultipleChoice id="MCQ-FAR-00048">

During Year 2, a tornado destroyed one of Grizzly Inc.'s warehouses, causing an uninsured loss of \$300,000. Tornadoes are rare where the warehouse stood, so the loss is both unusual in nature and infrequent in occurrence. Grizzly has no discontinued operations. How should Grizzly report the loss in its Year 2 income statement?

- [o] As a separate line within income from continuing operations, before tax
  > A material item that is unusual, infrequent, or both is reported as a separate component of income from continuing operations (or described in the notes). It is shown before tax, and its tax effect is part of income tax expense.
- As an extraordinary item below income from continuing operations, net of tax
  > GAAP no longer has an extraordinary items category. An event that once qualified as extraordinary now stays inside income from continuing operations.
- As a separate line after income from continuing operations, net of tax
  > Only discontinued operations appear below income from continuing operations, net of tax. A storm loss is not the disposal of a component of the entity.
- As a component of other comprehensive income, net of tax
  > Other comprehensive income is a short list of specific items, such as unrealized gains and losses on available-for-sale debt securities. A casualty loss is not on it, so it goes through net income.

An unusual or infrequent item stays in income from continuing operations. Grizzly may show the \$300,000 loss as its own line or disclose it in the notes, but either way it is measured before tax. Discontinued operations are now the only part of the income statement reported net of tax.

```drawing
id: FIG-FAR-00655
# However rare it is, the loss stays above the tax line
text: A table. Continuing operations, before tax: $300,000. Discontinued operations, net of tax: None. Extraordinary items: No longer allowed.
table On the income statement | Tornado loss
- Continuing operations, before tax | __$300,000__
- Discontinued operations, net of tax | None
- Extraordinary items | No longer allowed
```

</MultipleChoice>

### Net Sales and Cost of Goods Sold {/* #net-sales-and-cost-of-goods-sold */}

The first lines of a multiple-step statement are small calculations of their own. **Net sales** is gross sales less sales returns and allowances and sales discounts, which reduce revenue rather than count as expenses. **Cost of goods sold** for a company using a periodic inventory system is beginning inventory plus net purchases, less ending inventory. Net purchases add the cost of bringing goods in, **freight-in**, and subtract purchase returns and allowances and purchase discounts. The cost of shipping goods out to customers, **freight-out**, is different: it is a selling expense, reported below gross profit.

```drawing
id: FIG-FAR-00043
# Freight-in and freight-out go to different lines of the income statement
text: Goods travel from a supplier to the company and from the company to its customer. The freight-in on the first trip becomes part of cost of goods sold. The freight-out on the second trip is a selling expense.
slide: far/2.2/sales/2
svg h=320
<g><picture name="factory" x="130" y="230" width="240" height="220" /><text x="130" y="290" text-anchor="middle">Supplier</text></g>
<g><picture name="warehouse" x="840" y="230" width="240" height="220" /><text x="840" y="290" text-anchor="middle">The company</text></g>
<g><picture name="moving" x="1550" y="230" width="240" height="220" /><text x="1550" y="290" text-anchor="middle">Customer</text></g>
<road y="130" from="290" to="680" /><g><text x="485" y="90" text-anchor="middle" font-weight="500">Freight-in</text><text class="ax" x="485" y="186" text-anchor="middle">Cost of goods sold</text></g>
<road y="130" from="1000" to="1390" /><g><text x="1195" y="90" text-anchor="middle" font-weight="500">Freight-out</text><text class="ax" x="1195" y="186" text-anchor="middle">Selling expense</text></g>
[phone]
cards h=170
- ![factory] Freight-in, from the supplier ;; Part of cost of goods sold
- ![moving] Freight-out, to the customer ;; A selling expense
```

Panda Industries reports gross sales of \$900,000, sales returns and allowances of \$20,000, and sales discounts of \$10,000. Its inventory was \$80,000 at the start of the year and \$95,000 at the end, and it had purchases of \$500,000, freight-in of \$15,000, purchase returns of \$8,000, purchase discounts of \$7,000, and freight-out of \$12,000:

```statement
Panda Industries
Income Statement (Partial)
Year Ended December 31

| Detail | Amount
Gross sales | | $900,000
Less: Sales returns and allowances | $20,000
Less: Sales discounts | 10,000 | 30,000
| --- | ---
Net sales | | 870,000

Cost of goods sold:
  Beginning inventory | 80,000
  Net purchases ($500,000 + $15,000 - $8,000 - $7,000) | 500,000
---
    Cost of goods available for sale | 580,000
  Less: Ending inventory | 95,000
---
    Cost of goods sold | | 485,000
| | ---
Gross profit | | $385,000
| | ===
```

The \$12,000 of freight-out appears with selling expenses, below gross profit, and does not affect cost of goods sold.

The computation works because everything that Panda had to sell during the year was either sold or still on hand at the end:

```drawing
id: FIG-FAR-00044
# What is not left at year-end was sold
text: Two bars of the same length, $580,000. The first is what Panda had to sell: $80,000 of beginning inventory and $500,000 of net purchases. The second is where it went: $485,000 to cost of goods sold, and $95,000 to ending inventory.
slide: far/2.2/sales/4
stack max=580000 What Panda had to sell: $580,000
- gray 80000 $80,000 ;; Beginning // inventory
- gray 500000 $500,000 ;; Net purchases
stack max=580000 Where it went
- green 485000 $485,000 ;; Cost of goods sold
- gray 95000 $95,000 ;; Ending inventory
```

<MultipleChoice id="MCQ-FAR-00049">

Kodiak Corp., a retailer that uses a periodic inventory system, reports the following for Year 2:

| Item | Amount |
|---|---:|
| Inventory, January 1, Year 2 | \$120,000 |
| Purchases | 700,000 |
| Freight-in | 30,000 |
| Freight-out | 25,000 |
| Purchase returns and allowances | 18,000 |
| Purchase discounts | 12,000 |
| Sales discounts | 9,000 |
| Inventory, December 31, Year 2 | 140,000 |

What amount should Kodiak report as cost of goods sold for Year 2?

- [o] \$680,000
  > Beginning inventory of \$120,000 plus net purchases of \$700,000, less ending inventory of \$140,000.
- \$692,000
  > This leaves the purchase discounts in purchases: \$680,000 + \$12,000. Discounts taken reduce the cost of the goods bought, just as purchase returns do.
- \$705,000
  > This adds freight-out: \$680,000 + \$25,000. Shipping goods to customers is a selling expense, not part of the cost of inventory.
- \$720,000
  > This reverses the two inventories, adding the ending balance and subtracting the beginning one: \$140,000 + \$700,000 - \$120,000. Inventory that is still on hand at year-end has not been sold, so it is subtracted.

| Kodiak Corp., Year 2 | Amount |
|---|---:|
| Inventory, January 1 | \$120,000 |
| Net purchases (\$700,000 + \$30,000 - \$18,000 - \$12,000) | 700,000 |
| Cost of goods available for sale | 820,000 |
| Less: Inventory, December 31 | (140,000) |
| **Cost of goods sold** | **\$680,000** |

The sales discounts reduce net sales, and the freight-out is a selling expense; neither is part of cost of goods sold.

```drawing
id: FIG-FAR-00656
# What it cost to get the goods in, less what is left
text: A running total: Inventory, January 1, $120,000; purchases, plus $700,000; freight-in, plus $30,000; returns and discounts, minus $30,000; inventory, December 31, minus $140,000; cost of goods sold, $680,000. Freight-out is a selling expense, and sales discounts come off sales.
bridge h=360 $
- (start) Inventory, // January 1 | 120000
- Purchases | +700000
- Freight-in | +30000
- Returns and // discounts | -30000
- Inventory, // December 31 | -140000
- (total) Cost of // goods sold | 680000
small Freight-out is a selling expense, and sales discounts come off sales.
[phone]
table | Amount
- Inventory, January 1 | $120,000
- Purchases | 700,000
- Freight-in | 30,000
- Returns and discounts | (30,000)
- Inventory, December 31 | (140,000)
- (total) Cost of goods sold | $680,000
small Freight-out is a selling expense, and sales discounts come off sales.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00050">

Polar Co. reports the following for Year 2:

| Item | Amount |
|---|---:|
| Sales | \$1,200,000 |
| Sales returns and allowances | 40,000 |
| Sales discounts | 20,000 |
| Cost of goods sold | 700,000 |
| Freight-out | 30,000 |
| Interest revenue | 5,000 |

What amount should Polar report as gross profit in its Year 2 multiple-step income statement?

- \$410,000
  > This also deducts freight-out: \$440,000 - \$30,000. Freight-out is a selling expense, reported below gross profit.
- [o] \$440,000
  > Net sales of \$1,140,000, after sales returns and sales discounts, less cost of goods sold of \$700,000.
- \$460,000
  > This treats sales discounts as an expense below gross profit: \$1,200,000 - \$40,000 - \$700,000. Sales discounts reduce revenue, like sales returns, so they are deducted to arrive at net sales.
- \$500,000
  > This starts from gross sales: \$1,200,000 - \$700,000. Gross profit is net sales less cost of goods sold, so sales returns and sales discounts are deducted first.

Net sales are \$1,200,000 - \$40,000 - \$20,000 = \$1,140,000, and gross profit is \$1,140,000 - \$700,000 = \$440,000. The freight-out is a selling expense and the interest revenue is a nonoperating item, so both come below gross profit.

```drawing
id: FIG-FAR-00657
# Gross profit is what net sales leave after the goods
text: A bar. Sales: $1,200,000: $700,000 (cost of goods sold), $440,000 (gross profit) and $60,000 (returns and discounts).
stack max=1200000 Sales: $1,200,000
- gray 700000 $700,000 ;; Cost of goods sold
- green 440000 $440,000 ;; Gross profit
- (hatch) 60000 $60,000 ;; Returns and discounts
```

</MultipleChoice>

---

## Discontinued Operations {/* #discontinued-operations */}

Discontinued operations are reported **separately**, **net of tax**, **below** income from continuing operations, so that readers can see what the continuing business earned. This is one of the most heavily tested income statement topics.

### What Qualifies {/* #what-qualifies */}

<Picture name="far/2.3/handover" />

A disposal of a **component** of an entity (operations and cash flows that can be clearly distinguished from the rest of the entity) is reported as a discontinued operation when it represents a **strategic shift** that has, or will have, a major effect on the entity's operations and financial results. Examples include the disposal of a major line of business, a major geographical area, or a major equity method investment. The component must either have been disposed of (by sale or otherwise) or be classified as **held for sale**, using the same six criteria that apply to long-lived assets (see the property, plant, and equipment chapter). Closing one store in a chain of hundreds is usually not a strategic shift.

```drawing
id: FIG-FAR-00045
# Is it a discontinued operation?
text: Three questions, in order. Is it a component of the company? If not, its results stay in continuing operations. Is disposing of it a strategic shift? If not, they stay in continuing operations. By year-end, has it been sold or classified as held for sale? If not, they stay in continuing operations. With three yes answers, it is a discontinued operation.
slide: far/2.3/qualify/7
stairs
- Is it a component // of the company? | No > Continuing operations
- Is the disposal // a strategic shift? | No > Continuing operations
- By year-end, sold // or held for sale? | No > Continuing operations
- (end) Discontinued // operation
```

The size of the disposal is judged against the whole company. Koala Inc. sells tea in grocery stores and also runs 60 cafes. Closing 3 cafes changes little, but selling all 60 takes Koala out of a line of business:

```drawing
id: FIG-FAR-00046
# Two disposals by Koala Inc., which has 60 cafes
text: The same 60 cafes, twice. In the first picture, 3 of them are closed, and their results stay in continuing operations, because Koala still runs cafes. In the second, all 60 are sold, and their results go to discontinued operations, because Koala leaves a whole line of business.
slide: far/2.3/koala
[left 50]
cap It closes 3 of them
svg h=322
<many picture="shop" count="60" across="12" x="0" y="0" size="54" step="66" closed="19 40 47" />
big Continuing operations ;; It still runs cafes
[right]
cap It sells all 60
svg h=322
<many picture="shop" count="60" across="12" x="0" y="0" size="54" step="66" gone="60" />
big __Discontinued operations__ ;; It leaves a whole line of business
```

<MultipleChoice id="MCQ-FAR-00051">

Polar Co. sells household products through 300 stores in North America and through a separate European business. During Year 2, its board approved four actions, each of which was either completed or met the held-for-sale criteria by year-end. Which of the following should Polar report as a discontinued operation?

- Selling its headquarters building and leasing it back
  > A single building is an asset, not a component with operations and cash flows of its own, and selling it is not a strategic shift.
- [o] Selling its European business, which provides 35% of revenue
  > Disposing of a major geographical area that is a component of the entity is a strategic shift with a major effect on Polar's operations and financial results.
- Closing 4 of its 300 stores in markets it will continue to serve
  > Closing a few stores in a large chain, in markets Polar stays in, is not a strategic shift with a major effect on its operations.
- Moving a product line's production to a lower-cost plant
  > Polar keeps making and selling the product, so nothing is disposed of; the move changes how a continuing operation is run.

A disposal is reported as a discontinued operation when it involves a component of the entity, its operations and cash flows can be clearly distinguished from the rest of the entity, and it represents a strategic shift with a major effect on operations and financial results. Selling a business that provides a third of revenue in a major geographical area meets that test; the other actions are ordinary changes within continuing operations.

```drawing
id: FIG-FAR-00658
# Only one of the four plans changes what Polar is
text: A table. Sells its headquarters, Ends a component?: No; Strategic shift?: No. Sells its European business, Ends a component?: Yes; Strategic shift?: Yes. Closes 4 of 300 stores, Ends a component?: Yes; Strategic shift?: No. Moves production, Ends a component?: No; Strategic shift?: No.
table What Polar does | Ends a component? | Strategic shift?
- Sells its headquarters | No | No
- Sells its European business | Yes | __Yes__
- Closes 4 of 300 stores | Yes | No
- Moves production | No | No
```

</MultipleChoice>

#### Criteria Met After Year-End {/* #criteria-met-after-year-end */}

Timing matters. A component is reported in discontinued operations only in the statements for a period at whose end it has been disposed of or is classified as held for sale. If the held-for-sale criteria are first met after the balance sheet date but before the financial statements are issued (or are available to be issued), the component is still classified as **held and used** in those statements. Its results stay in income from continuing operations, its assets continue to be depreciated and are not remeasured to fair value less costs to sell, and the notes describe the planned disposal: the facts and circumstances that led to it and its expected manner and timing.

<Picture name="books-close" />

Panda Industries' year ends on December 31, and its Year 2 statements are issued on March 1, Year 3. On February 10, Year 3, its board commits to a plan to sell the apparel division, a component whose sale will be a strategic shift, and the division meets all the held-for-sale criteria that day. In the Year 2 statements, the apparel division is held and used: its Year 2 results are in continuing operations, and the planned sale is disclosed in the notes. In the Year 3 statements, the division is reported in discontinued operations, and its Year 2 results are reclassified there too, so that both years are presented on the same basis.

```drawing
id: FIG-FAR-00047
# The criteria are met after year-end, but before the statements are issued
text: A timeline. On December 31, Year 2, the division is held and used. On February 10, Year 3, it meets the held-for-sale criteria. On March 1, Year 3, the Year 2 statements are issued. The Year 2 statements report the division in continuing operations, with a note. The Year 3 statements report it in discontinued operations, for both years.
slide: far/2.3/date
timeline -60..82 pad=0
- year gray -60..0 Year 2
- year green 0..82 Year 3
- 0 December 31 ;; Held and used
- 41 ^ February 10 ;; Meets the criteria
- 60 March 1 ;; Statements issued
buckets
- Year 2 statements ;; Continuing operations, with a note
- Year 3 statements ;; __Discontinued operations__, for both years
[phone]
timeline upright 0..82
- 0 December 31, Year 2 ;; Held and used
- 41 February 10, Year 3 ;; Meets the criteria
- 60 March 1, Year 3 ;; Year 2 statements issued
buckets
- Year 2 statements ;; Continuing operations, with a note
- Year 3 statements ;; __Discontinued operations__, for both years
```

<MultipleChoice id="MCQ-FAR-00052">

On January 20, Year 3, Polar Co.'s board approved a plan to sell its frozen foods division, which then met the held-for-sale criteria. The sale will be a strategic shift with a major effect on operations. How should Polar report the division's \$200,000 pretax operating loss for Year 2 in its December 31, Year 2, financial statements, issued on March 15, Year 3?

- In continuing operations, with no disclosure of the planned sale
  > The planned sale must be disclosed. When the criteria are met after the balance sheet date but before the statements are issued, the notes describe the planned disposal.
- In discontinued operations, net of tax, since the plan preceded issuance
  > Classification depends on the facts at the balance sheet date. The criteria were not met until Year 3, so the division was held and used at December 31, Year 2.
- In continuing operations as a separate line item, net of tax
  > Only discontinued operations are reported net of tax. Results that stay in continuing operations are reported before tax, with their tax effect in income tax expense.
- [o] In continuing operations, with the planned sale disclosed in the notes
  > The held-for-sale criteria were met after year-end, so the division is still held and used in the Year 2 statements, and the notes describe the planned sale.

At December 31, Year 2, the division had not been disposed of and did not meet the held-for-sale criteria, so it does not qualify for discontinued operations in the Year 2 statements, even though they were issued after the board's decision. Its \$200,000 loss stays in income from continuing operations, and the notes describe the planned sale. In the Year 3 statements, the division will be reported in discontinued operations, and its Year 2 results will be reclassified there as well.

```drawing
id: FIG-FAR-00659
# At year-end, no one had decided to sell
text: A timeline. December 31: Year 2 ends. January 20: The board approves. March 15: Statements issued. A period: Not held for sale. A period: Held for sale: only in the notes.
timeline 0..75 pad=150
- 0 December 31 ;; Year 2 ends
- 20 January 20 ;; The board approves
- 75 March 15 ;; Statements issued
- span green 0..20 Not held for sale
- span gray 20..75 Held for sale: only in the notes
```

</MultipleChoice>

### Measuring and Presenting the Results {/* #measuring-and-presenting-the-results */}

The results of a discontinued operation have two parts, each reported net of tax:

1. **Income or loss from operations** of the component for the period (its revenues minus its expenses)
2. **Gain or loss on disposal**, including any impairment loss recognized when the component is classified as held for sale

The disposal gain or loss may be shown separately on the face of the income statement or disclosed in the notes.

<Picture name="far/2.3/marked" />

A component held for sale is measured at the **lower of its carrying amount or fair value less costs to sell**, and any write-down is an impairment loss reported in discontinued operations.

Polar Co. decides to sell its consulting division, which qualifies as a discontinued operation. The division's net assets have a carrying amount of \$800,000 and a fair value less costs to sell of \$650,000. The division lost \$120,000 from operations during the year, and the tax rate is 25%.

$$
\text{Impairment loss} = \$800{,}000 - \$650{,}000 = \$150{,}000
$$

```journal
Dr. Loss on impairment (discontinued operations)[lo]    150,000
    Cr. Net assets of discontinued component[a]          150,000
```

Polar's income statement shows, below income from continuing operations:

```statement
Polar Co.
Income Statement (Partial)
Year Ended December 31

| Amount
Income from continuing operations | $500,000

Discontinued operations, net of tax:
  Loss from operations of discontinued division ($120,000 less tax benefit of $30,000) | (90,000)
  Impairment loss on discontinued division ($150,000 less tax benefit of $37,500) | (112,500)
---
    Loss from discontinued operations | (202,500)
---
Net income | $297,500
===
```

If fair value less costs to sell later **increases**, Polar recognizes a gain in discontinued operations, but only up to the \$150,000 of losses previously recognized. A \$60,000 increase is within that limit:

```journal
Dr. Net assets of discontinued component[a]    60,000
    Cr. Gain on recovery (discontinued operations)[g]    60,000
```

Because of the limit, a component can never be written up above its carrying amount before the impairment.

```drawing
id: FIG-FAR-00048
# Carrying amount of the consulting division, in thousands
text: A line chart. The carrying amount starts at $800,000, drops by the $150,000 loss to $650,000 when the division is classified as held for sale, and rises by the $60,000 gain to $710,000 later. A dashed line at $800,000 marks the most it can go back to.
slide: far/2.3/recover/3
chart h=560 x=0..13 y=500..900:100 $ right=20 xt="2 Before, 8.5 Held for sale"
- hline gray 800 at=5.6,825 ;; Never above $800
- line green 0,800 4,800 4,650 9,650 9,710 13,710
- span 4.4,795 4.4,655 anchor=start ;; $150 loss
- span 9.4,705 9.4,655 anchor=start ;; $60 gain
```

Amounts sometimes change after the sale is over. When a company adjusts, in a later year, something that it had reported in discontinued operations, such as a reserve for environmental or warranty claims from a business that it sold, the adjustment is shown separately in discontinued operations too, in the year when it is made.

<RealExample logos="ppg" title="Gains from sold businesses, on the wrong line">

PPG, the paint company, had sold its glass and fiberglass businesses and reported them as discontinued operations. The SEC found that in 2017 it released about \$7.1 million of reserves that it had kept for those businesses and recorded the gains in continuing operations, when they "should have been classified as income from discontinued operations" ([SEC order, September 26, 2019](https://www.sec.gov/files/litigation/admin/2019/33-10701.pdf)). Net income was the same either way, but income from continuing operations, the figure that investors carry into the next year, was too high. PPG restated its results in June 2018, and it settled with the SEC without admitting or denying the findings.

</RealExample>

<MultipleChoice id="MCQ-FAR-00053">

On October 1, Year 2, Bear Co.'s restaurant division met the held-for-sale criteria and qualified as a discontinued operation. It had a pretax operating loss of \$160,000 for Year 2. At December 31, Year 2, its net assets had a carrying amount of \$1,500,000, a fair value of \$1,350,000, and expected costs to sell of \$50,000. Bear's income tax rate is 25%. What amount should Bear report as loss from discontinued operations, net of tax, for Year 2?

- \$120,000
  > This reports only the operating loss (\$160,000 × 75%). A component held for sale is also written down to fair value less costs to sell, and that impairment loss is part of discontinued operations.
- \$232,500
  > This measures the impairment at fair value, \$150,000, without deducting the costs to sell. A component held for sale is measured at the lower of carrying amount or fair value less costs to sell.
- [o] \$270,000
  > The operating loss of \$160,000 and the impairment loss of \$200,000 (\$1,500,000 - \$1,300,000) total \$360,000 before tax, or \$270,000 after the 25% tax benefit.
- \$360,000
  > This is the pretax total. Discontinued operations are reported net of their income tax effect.

The division's net assets are written down from \$1,500,000 to fair value less costs to sell of \$1,300,000 (\$1,350,000 - \$50,000), an impairment loss of \$200,000. Adding the \$160,000 operating loss gives a pretax loss of \$360,000, and the 25% tax benefit of \$90,000 leaves \$270,000, reported below income from continuing operations.

```drawing
id: FIG-FAR-00660
# Two losses go in, and the tax benefit comes off
text: A running total: Operating loss, $160,000; write-down to $1,300,000, plus $200,000; loss before tax, $360,000; tax benefit, at 25%, minus $90,000; loss, net of tax, $270,000.
bridge h=360 $
- (start) Operating // loss | 160000
- Write-down to // $1,300,000 | +200000
- (total) Loss // before tax | 360000
- Tax benefit, // at 25% | -90000
- (total) Loss, net // of tax | 270000
[phone]
table | Amount
- Operating loss | $160,000
- Write-down to $1,300,000 | 200,000
- (total) Loss before tax | $360,000
- Tax benefit, at 25% | (90,000)
- (total) Loss, net of tax | $270,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00054">

On September 30, Year 2, Grizzly Inc.'s outdoor gear division qualified as a discontinued operation held for sale, and Grizzly wrote its net assets down from \$900,000 to their fair value less costs to sell of \$780,000. At December 31, Year 2, the division was unsold, its fair value less costs to sell was \$940,000, and its carrying amount had not otherwise changed. What amount of gain should Grizzly recognize in discontinued operations in the fourth quarter of Year 2?

- \$0
  > This applies the rule for assets held for use, whose impairment losses may not be reversed. For assets held for sale, increases in fair value less costs to sell are recognized as gains, up to the losses previously recognized.
- \$40,000
  > This recognizes only the part of the increase above the \$900,000 carrying amount before the impairment. That is the part the limit excludes; the gain is the recovery of the earlier \$120,000 loss.
- [o] \$120,000
  > The \$160,000 increase in fair value less costs to sell is limited to the \$120,000 of impairment losses previously recognized.
- \$160,000
  > This recognizes the whole increase. The gain cannot exceed the cumulative losses previously recognized, so the division cannot be written up above its \$900,000 carrying amount before the impairment.

Fair value less costs to sell rose from \$780,000 to \$940,000, an increase of \$160,000, but the gain is limited to the \$120,000 impairment loss recognized in the third quarter:

```journal
Dec 31, Year 2
Dr. Net assets of discontinued component[a]          120,000
    Cr. Gain on recovery (discontinued operations)[g]    120,000
```

The division's net assets return to \$900,000, the lower of their carrying amount before the impairment and their fair value less costs to sell.

```drawing
id: FIG-FAR-00661
# The gain gives back the write-down, and no more
text: Bars to compare. September 30: written down from $900,000: $780,000 and $120,000 loss. December 31: worth $940,000 after costs to sell: $780,000 and $120,000 gain. The last $40,000 is above the old carrying amount, so it is left out.
stack max=940000 September 30: written down from $900,000
- gray 780000 $780,000
- (hatch) 120000 $120,000 loss
stack max=940000 December 31: worth $940,000 after costs to sell
- gray 780000 $780,000
- green 120000 __$120,000__ gain
- (hatch) 40000
small The last $40,000 is above the old carrying amount, so it is left out.
```

</MultipleChoice>

#### Depreciation, Interest, and Overhead {/* #depreciation-interest-and-overhead */}

Three rules decide which costs belong in the income or loss from operations of a discontinued component.

**Depreciation stops** when the component is classified as held for sale. Its assets are carried at the lower of carrying amount or fair value less costs to sell, and no depreciation or amortization is recorded while they are held for sale. Interest and other expenses on the liabilities of the disposal group continue to be accrued.

**Interest** on debt that the buyer will assume, or that must be repaid because of the sale, is allocated to discontinued operations. Allocating other interest is permitted but not required.

<Picture name="far/2.3/office" />

**General corporate overhead** is not allocated to discontinued operations, even if it used to be charged to the division. Those costs stay in continuing operations, because selling the division will not make them go away.

Bear Co.'s catering division met the held-for-sale criteria on October 1, Year 2, and qualifies as a discontinued operation. For Year 2, it had revenues of \$2,000,000 and operating expenses other than depreciation of \$1,950,000. Its annual depreciation is \$80,000, but only \$60,000 is recorded, for January through September. It also had \$40,000 of interest on a loan that must be repaid when the division is sold, and \$60,000 of head office costs had been charged to it:

| Bear Co.'s catering division, Year 2 | Amount |
|---|---:|
| Revenues | \$2,000,000 |
| Operating expenses other than depreciation | (1,950,000) |
| Depreciation, January through September | (60,000) |
| Interest on the loan to be repaid | (40,000) |
| **Pretax loss from operations** | **(\$50,000)** |

The \$60,000 of head office costs stays in continuing operations. When Bear presents comparative statements, the division's results for earlier years are also reclassified to discontinued operations, so that every period presented shows continuing operations on the same basis.

<MultipleChoice id="MCQ-FAR-00055">

On July 1, Year 2, Kodiak Corp.'s software division qualified as a discontinued operation held for sale; it was still unsold at year-end. For Year 2, it had revenues of \$1,800,000 and operating expenses, other than depreciation, of \$1,500,000. Depreciation is \$240,000 a year, recognized evenly. The division's fair value less costs to sell always exceeded its carrying amount. Kodiak's income tax rate is 25%. What amount should Kodiak report as the division's income from operations, net of tax, for Year 2?

- \$45,000
  > This deducts a full year's depreciation: (\$1,800,000 - \$1,500,000 - \$240,000) × 75%. Depreciation stops when the division is classified as held for sale, so only the \$120,000 for January through June is recorded.
- [o] \$135,000
  > Revenues less operating expenses and six months of depreciation give \$180,000 before tax, or \$135,000 after the 25% tax.
- \$180,000
  > This is the pretax amount. The results of discontinued operations are reported net of tax.
- \$225,000
  > This leaves out depreciation entirely: (\$1,800,000 - \$1,500,000) × 75%. The division was held and used, and depreciated, until it was classified as held for sale on July 1.

| Kodiak's software division, Year 2 | Amount |
|---|---:|
| Revenues | \$1,800,000 |
| Operating expenses other than depreciation | (1,500,000) |
| Depreciation, January through June (\$240,000 × 6/12) | (120,000) |
| Pretax income from operations | 180,000 |
| Income tax expense (25%) | (45,000) |
| **Income from operations, net of tax** | **\$135,000** |

Because fair value less costs to sell stayed above the carrying amount, there is no impairment loss to report.

```drawing
id: FIG-FAR-00662
# Depreciation stops once the division is for sale
text: A timeline. January 1. July 1: Held for sale. December 31. A period: $120,000 of depreciation. A period: None. ($1,800,000 - $1,500,000 - $120,000) less 25% tax = $135,000.
timeline 0..12
- 0 January 1
- 6 July 1 ;; Held for sale
- 12 December 31
- span gray 0..6 $120,000 of depreciation
- span green 6..12 None
small ($1,800,000 - $1,500,000 - $120,000) less 25% tax = $135,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00056">

On June 30, Year 2, Grizzly Inc. sold its furniture division, a component whose sale was a strategic shift with a major effect on Grizzly's operations. From January 1 to June 30, Year 2, the division had the following results:

| Item | Amount |
|---|---:|
| Revenues | \$800,000 |
| Operating expenses of the division | 700,000 |
| Interest on a note payable that the buyer assumed | 30,000 |
| Head office costs previously charged to the division | 50,000 |

Grizzly recognized a \$90,000 gain on the sale. Ignore income taxes. What total amount should Grizzly report as income from discontinued operations for Year 2?

- \$70,000
  > This is the income from operations alone. The \$90,000 gain on the sale is also part of discontinued operations.
- \$110,000
  > This deducts the head office costs: \$160,000 - \$50,000. General corporate overhead is not allocated to discontinued operations; it stays in continuing operations.
- [o] \$160,000
  > The division's \$70,000 of income from operations, after the interest on the note the buyer assumed, plus the \$90,000 gain on the sale.
- \$190,000
  > This leaves out the interest: \$800,000 - \$700,000 + \$90,000. Interest on debt that the buyer assumes is allocated to discontinued operations.

Income from operations is \$800,000 - \$700,000 - \$30,000 = \$70,000, and adding the \$90,000 gain gives \$160,000 of income from discontinued operations. The \$50,000 of head office costs is general corporate overhead, which stays in income from continuing operations.

```drawing
id: FIG-FAR-00663
# Only what leaves with the division goes in
text: A running total: Revenues, $800,000; operating expenses, minus $700,000; interest on the buyer's note, minus $30,000; gain on the sale, plus $90,000; discontinued operations, $160,000. The $50,000 of head office costs stays with Grizzly.
bridge h=360 $
- (start) Revenues | 800000
- Operating // expenses | -700000
- Interest on the // buyer's note | -30000
- Gain on // the sale | +90000
- (total) Discontinued // operations | 160000
small The $50,000 of head office costs stays with Grizzly.
[phone]
table | Amount
- Revenues | $800,000
- Operating expenses | (700,000)
- Interest on the buyer's note | (30,000)
- Gain on the sale | 90,000
- (total) Discontinued operations | $160,000
small The $50,000 of head office costs stays with Grizzly.
```

</MultipleChoice>

#### Balance Sheet and Earnings Per Share Presentation {/* #balance-sheet-and-earnings-per-share-presentation */}

Two additional presentation rules apply when a component qualifies as a discontinued operation:

- **Balance sheet presentation:** When a discontinued component is classified as held for sale at the balance sheet date, the assets and liabilities of the disposal group are presented **separately** in the asset and liability sections of the balance sheet (for example, "Assets of discontinued operations" and "Liabilities of discontinued operations"). They are **never netted** into a single line item. Prior-period balance sheets presented comparatively also reclassify those assets and liabilities separately, and the major classes of assets and liabilities are disclosed either on the face of the balance sheet or in the notes.
- **Earnings per share:** An entity required to report earnings per share (EPS) that reports discontinued operations must present per-share amounts for **income from continuing operations** and **net income** on the face of the income statement, and must present per-share amounts for **discontinued operations** either on the face of the income statement or in the notes (see [Earnings Per Share (EPS)](/textbook/far/specialized-reporting/public-company-reporting#earnings-per-share-eps)).

---

## Expense Disaggregation Disclosures {/* #expense-disaggregation-disclosures-asu-2024-03 */}

<Picture name="notes" />

Most companies present expenses on the face of the income statement **by function**, in captions such as cost of sales and selling, general, and administrative expenses. Investors have long asked what is inside those captions. FASB's expense disaggregation update answers that question in the notes, without changing the face of the statement.

A **public business entity** must disclose, in a tabular note, the amounts of the following that are included in each **relevant expense caption** (any expense caption on the face of the income statement, within continuing operations, that contains one of these categories):

1. Purchases of inventory
2. Employee compensation
3. Depreciation
4. Intangible asset amortization
5. Depreciation, depletion, and amortization recognized in oil- and gas-producing activities (or other depletion expense)

The same table must include certain expense amounts that GAAP already requires to be disclosed elsewhere, and a qualitative description of the amounts in each caption that are not broken out. The entity must also disclose its **total selling expenses** and, in annual periods, how it defines selling expenses.

For example, if Grizzly Inc., a public company, reports "Cost of sales" of \$600,000 on its income statement, its note might show that the caption includes \$380,000 of inventory purchases, \$150,000 of employee compensation, and \$40,000 of depreciation, with the remaining \$30,000 described as freight and other costs.

```drawing
id: FIG-FAR-00049
# What is inside Grizzly's $600,000 of cost of sales
text: The $600,000 of cost of sales in four parts. Inventory purchases are $380,000, employee compensation is $150,000, depreciation is $40,000, and the last $30,000 is described in words.
slide: far/2.2/inside/2
columns h=360 $
- Purchases of // inventory | 380000
- Employee // compensation | 150000
- Depreciation | 40000
- Freight and other, // described in words | 30000
[phone]
stack max=600000
- green 380000 $380,000 ;; Purchases of inventory
- dark 150000 $150,000 ;; Employee compensation
- gray 40000 $40,000 ;; Depreciation
- (hatch) 30000 $30,000 ;; Freight and other, described in words
```

These expense disaggregation requirements apply to annual reporting periods beginning after December 15, 2026, and to interim periods within annual reporting periods beginning after December 15, 2027. A follow-up FASB clarification confirmed that every public business entity, including one whose fiscal year does not end in December, first applies the disclosures in an annual period. A calendar-year company first includes them in its 2027 annual financial statements and in its quarterly reports in 2028. Under the AICPA's policy on new pronouncements, the expense disaggregation disclosures are eligible for testing starting January 1, 2027, the first calendar quarter after their earliest mandatory effective date. They do not apply to private companies or not-for-profit entities.

<MultipleChoice id="MCQ-FAR-00057">

Grizzly Inc., a public business entity, presents its expenses by function on the face of its income statement, in captions for cost of sales and for selling, general, and administrative expenses. Which of the following must Grizzly disclose under the expense disaggregation requirements once they apply to it?

- Expenses classified by nature on the face of the income statement
  > The expense disaggregation standard leaves the face of the income statement unchanged. The breakdown by nature is disclosed in a tabular note.
- Total general and administrative expenses and how Grizzly defines them
  > The standard requires total selling expenses and, in annual periods, the definition of selling expenses. It does not require a separate total for general and administrative expenses.
- Purchases of property and equipment included in each expense caption
  > The required categories include purchases of inventory, not of property and equipment, which are capitalized rather than expensed. Depreciation of those assets is a required category.
- [o] Employee compensation included in each relevant expense caption
  > Employee compensation is one of the five categories that a public business entity breaks out of each relevant expense caption in a tabular note.

In a tabular note, a public business entity discloses the purchases of inventory, employee compensation, depreciation, intangible asset amortization, and depletion included in each relevant expense caption, with a qualitative description of the rest. It also discloses its total selling expenses and, annually, how it defines them. The face of the income statement does not change.

```drawing
id: FIG-FAR-00664
# A note opens up each expense caption
text: Selling, general, and administrative expenses: Employee compensation: The amount; Depreciation and amortization: The amounts; The rest: In words.
tree
- Selling, general, and administrative expenses
  - Employee compensation ;; The amount
  - Depreciation and amortization ;; The amounts
  - The rest ;; In words
```

</MultipleChoice>

---

## Foreign Currency Transactions {/* #foreign-currency-transactions */}

<Picture name="same-bill" />

When a U.S. company buys or sells on credit in a **foreign currency**, the dollar amount it will pay or receive changes as exchange rates move. Those changes are **foreign currency transaction gains and losses**, and they are reported in net income.

The transaction is first recorded at the **spot exchange rate** on the transaction date. Grizzly Inc. buys inventory from a French supplier for €100,000, payable in 60 days, when the spot rate is \$1.10 per euro:

$$
\text{Payable in USD} = 100{,}000 \text{ EUR} \times \$1.10 = \$110{,}000
$$

```journal
Dr. Inventory[a]           110,000
    Cr. Accounts payable[l]    110,000
```

At the balance sheet date, **monetary items** denominated in a foreign currency, such as receivables and payables, are remeasured at the **current spot rate**. Nonmonetary items, such as the inventory, stay at the historical rate. If the spot rate at year-end is \$1.15 per euro, the payable is now \$115,000, and Grizzly has a \$5,000 loss:

```journal
Dr. Foreign currency transaction loss[lo]    5,000
    Cr. Accounts payable[l]                 5,000
```

When the transaction is settled, any further change since the last balance sheet date is recognized. If the spot rate at settlement is \$1.12 per euro, Grizzly pays \$112,000 and recognizes a \$3,000 gain (\$115,000 - \$112,000):

```journal
Dr. Accounts payable[l]                 115,000
    Cr. Cash[a]                             112,000
    Cr. Foreign currency transaction gain[g]  3,000
```

Over the life of the transaction, Grizzly's net loss is \$2,000, the difference between the \$110,000 originally recorded and the \$112,000 paid.

```drawing
id: FIG-FAR-00050
# Each year has its own gain or loss
text: A line chart of what Grizzly owes in dollars for its €100,000 payable. It is $110,000 at the purchase, when a euro costs $1.10, and $115,000 at year-end, at $1.15, a loss of $5,000 for the first year. It is $112,000 at the payment, at $1.12, a gain of $3,000 for the second year.
slide: far/14.5/settle/2
chart h=520 x=0..70 y=106000..118000:4000 $ xt="5 Purchase, 35 Year-end, 65 Payment"
- line dark 5,110000 35,115000 at=6,115600 to=19 ;; First year: $5,000 loss
- line green 35,115000 65,112000 at=48,116600 ;; Next year: $3,000 gain
- dot dark 5,110000 at=5.5,108400 ;; At $1.10: $110,000
- dot dark 35,115000 at=29,112400 ;; At $1.15: $115,000
- dot green 65,112000 at=50,110900 ;; At $1.12: $112,000
[phone]
chart h=520 x=0..70 y=106000..118000:4000 $ xt="5 Bought, 35 Year-end, 65 Paid"
- line dark 5,110000 35,115000 at=2,116800 ;; $5,000 loss
- line green 35,115000 65,112000 at=44,116800 to=50 ;; $3,000 gain
- dot dark 5,110000 at=8,108300 ;; $110,000
- dot dark 35,115000 at=27,112200 ;; $115,000
- dot green 65,112000 at=46,110700 ;; $112,000
```

:::tip[Which way did the dollar move?]

A **weakening** U.S. dollar (more dollars per euro) means a foreign-currency **payable** costs more, which is a loss, and a foreign-currency **receivable** is worth more, which is a gain. A strengthening dollar reverses both. Check the direction of the rate change and whether the company owes or is owed before choosing the sign.

:::

<MultipleChoice id="MCQ-FAR-00058">

On November 1, Year 1, Panda Industries, whose functional currency is the U.S. dollar, sold goods to a Canadian customer for 200,000 Canadian dollars (CAD), payable on February 1, Year 2. The exchange rates were:

| Date | U.S. dollars per CAD |
|---|---:|
| November 1, Year 1 | \$0.74 |
| December 31, Year 1 | 0.71 |
| February 1, Year 2 | 0.73 |

The customer paid on February 1, Year 2. What amount, if any, should Panda report as a foreign currency transaction loss in its Year 1 income statement?

- \$0
  > This defers the effect until the receivable is collected. A receivable denominated in a foreign currency is a monetary item, remeasured at the spot rate at each balance sheet date, with the change in net income.
- \$2,000
  > This is the net loss over the whole transaction (\$148,000 recorded less \$146,000 collected). Year 1 reports the change through December 31; the later recovery is a Year 2 gain.
- \$4,000
  > This is the change from December 31 to the settlement date (CAD 200,000 × \$0.02). It is a Year 2 gain, because the Canadian dollar strengthened while Panda was still owed it.
- [o] \$6,000
  > The receivable was recorded at \$148,000 (CAD 200,000 × \$0.74) and remeasured at \$142,000 (× \$0.71) at December 31, a \$6,000 loss, because the Canadian dollar weakened while Panda was owed it.

Panda records the sale and receivable at the spot rate on November 1, \$148,000. At December 31, Year 1, it remeasures the receivable at the year-end rate:

```journal
Dec 31, Year 1
Dr. Foreign currency transaction loss[lo] 6,000
    Cr. Accounts receivable[a]           6,000
```

When the customer pays on February 1, Year 2, Panda receives \$146,000 for a receivable carried at \$142,000 and reports a \$4,000 gain in Year 2. The sales revenue stays at \$148,000; exchange rate changes after the sale are transaction gains and losses, not revenue.

```drawing
id: FIG-FAR-00665
# Each year reports its own change in the receivable
text: A running total: November 1, at $0.74, $148,000; Year 1 loss, minus $6,000; December 31, at $0.71, $142,000; Year 2 gain, plus $4,000; February 1, at $0.73, $146,000.
bridge h=360 min=130000 $
- (start) November 1, // at $0.74 | 148000
- Year 1 loss | -6000
- (total) December 31, // at $0.71 | 142000
- Year 2 gain | +4000
- (total) February 1, // at $0.73 | 146000
small The columns start at $130,000.
[phone]
table | Amount
- November 1, at $0.74 | $148,000
- Year 1 loss | (6,000)
- (total) December 31, at $0.71 | $142,000
- Year 2 gain | 4,000
- (total) February 1, at $0.73 | $146,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00059">

On December 1, Year 2, Grizzly Inc., whose functional currency is the U.S. dollar, bought inventory from a British supplier for 40,000 pounds, payable on February 1, Year 3. The exchange rates were:

| Date | U.S. dollars per pound |
|---|---:|
| December 1, Year 2 | \$1.25 |
| December 31, Year 2 | 1.30 |
| February 1, Year 3 | 1.28 |

The inventory was still on hand at December 31, Year 2, and its net realizable value exceeded its cost. What amounts should Grizzly report for this inventory and the related accounts payable in its December 31, Year 2, balance sheet, respectively?

- \$50,000; \$50,000
  > This leaves the payable at the rate on the purchase date. A payable denominated in a foreign currency is a monetary item, remeasured at the spot rate at each balance sheet date.
- [o] \$50,000; \$52,000
  > The inventory stays at its historical cost (40,000 pounds × \$1.25), and the payable is remeasured at the year-end rate (40,000 pounds × \$1.30).
- \$52,000; \$50,000
  > This treats the inventory as the monetary item and the payable as the nonmonetary one. It is the other way around: the inventory stays at the historical rate and the payable is remeasured.
- \$52,000; \$52,000
  > This remeasures the inventory too. Inventory is a nonmonetary item, so it stays at the rate on the purchase date; the exchange rate change is a transaction loss on the payable.

Grizzly records the purchase at \$50,000. At December 31, Year 2, the pound has strengthened, so the payable costs more dollars:

```journal
Dec 31, Year 2
Dr. Foreign currency transaction loss[lo]   2,000
    Cr. Accounts payable[l]                 2,000
```

The \$2,000 loss is in Year 2 net income, and the inventory stays at \$50,000. When Grizzly pays \$51,200 (40,000 pounds × \$1.28) on February 1, Year 3, it reports an \$800 gain.

```drawing
id: FIG-FAR-00666
# The payable follows the pound, and the inventory does not
text: A table. One pound, At the purchase: $1.25; At year-end: $1.30. Inventory, At the purchase: $50,000; At year-end: $50,000. Accounts payable, At the purchase: $50,000; At year-end: $52,000.
table | At the purchase | At year-end
- One pound | $1.25 | $1.30
- Inventory | $50,000 | __$50,000__
- Accounts payable | $50,000 | __$52,000__
```

</MultipleChoice>

### Which Transactions Produce Gains and Losses {/* #which-transactions-produce-gains-and-losses */}

<Picture name="ship" />

A foreign customer or supplier does not by itself create exchange risk. What matters is the currency in which the receivable or payable is **denominated**: the currency in which its amount is fixed and will be settled. A transaction gain or loss arises only on a receivable or payable denominated in a currency other than the entity's functional currency. If Grizzly's French supplier had invoiced \$110,000, payable in U.S. dollars, Grizzly would owe a fixed number of dollars whatever happened to the euro. It would record the payable at \$110,000, pay \$110,000, and recognize no gain or loss. The supplier would bear the exchange risk instead.

The rule works the same way from any functional currency. A Canadian subsidiary whose functional currency is the Canadian dollar has transaction gains and losses on a payable denominated in U.S. dollars, even though the dollar is its parent's currency.

Transaction gains and losses are reported in net income, within income from continuing operations, and the aggregate amount for the period is disclosed. They are not part of revenue or cost of goods sold: the sale or purchase itself is measured once, at the spot rate on the transaction date.

For example, Panda Industries, whose functional currency is the U.S. dollar, sells goods to a Mexican customer for \$50,000, payable in U.S. dollars, and buys supplies from a Mexican supplier for 300,000 pesos. At year-end, only the peso payable is remeasured. Panda will collect \$50,000 from its customer whatever happens to the peso.

<MultipleChoice id="MCQ-FAR-00060">

Bear Co., whose functional currency is the U.S. dollar, entered into the following transactions on December 1, Year 2, when the exchange rate was \$1.10 per euro. All three were still unsettled at December 31, Year 2, when the rate was \$1.16 per euro.

| Transaction | Amount and currency of settlement |
|---|---|
| Sale of goods to a German customer | 100,000 euros |
| Purchase of equipment from an Italian supplier | \$55,000, payable in U.S. dollars |
| Purchase of inventory from a French supplier | 50,000 euros |

What net foreign currency transaction gain should Bear report in its Year 2 income statement?

- \$0
  > This treats the Italian purchase as denominated in euros, adding a \$3,000 loss on it. Bear owes a fixed \$55,000, so changes in the euro do not affect that payable.
- [o] \$3,000
  > The \$6,000 gain on the euro receivable less the \$3,000 loss on the euro payable to the French supplier. The dollar payable produces no gain or loss.
- \$6,000
  > This counts only the receivable. The payable to the French supplier is also denominated in euros, and the stronger euro makes it cost \$3,000 more.
- \$9,000
  > This treats the change on the French payable as a gain. When the euro strengthens, a payable in euros costs more dollars, which is a loss.

| Item | Calculation | Gain (loss) |
|---|---|---:|
| Receivable from the German customer | 100,000 euros × (\$1.16 - \$1.10) | \$6,000 |
| Payable to the French supplier | 50,000 euros × (\$1.16 - \$1.10) | (3,000) |
| Payable to the Italian supplier | Denominated in U.S. dollars | 0 |
| **Net transaction gain** | | **\$3,000** |

Only the receivable and payable denominated in euros are remeasured. Where the counterparty is located does not matter.

```drawing
id: FIG-FAR-00667
# The gain on one euro balance outweighs the loss on the other
text: Bars to compare. Receivable: 100,000 euros, each worth 6 cents more: $6,000 gain. Payable: 50,000 euros, each costing 6 cents more: $3,000 loss and $3,000 net gain. The Italian payable is in dollars, so it does not change.
stack max=6000 Receivable: 100,000 euros, each worth 6 cents more
- gray 6000 $6,000 gain
stack max=6000 Payable: 50,000 euros, each costing 6 cents more
- dark 3000 $3,000 loss
- green 3000 __$3,000__ net gain
small The Italian payable is in dollars, so it does not change.
```

</MultipleChoice>

---

## Correcting a Draft Income Statement {/* #correcting-a-draft-income-statement */}

<Picture name="sorter" />

A draft income statement goes wrong in three ways. An item sits on the wrong line, it belongs on another statement, or it belongs to another year. So ask three questions about each item: **which line, which statement, and which year?**

Black Bear Inc. makes tents. In October, Year 2, it sold its ski shops, one of its two lines of business, and the sale was a strategic shift with a major effect on its results. Its tax rate is 25%, and its accountant's first draft for Year 2 looks like this:

```statement
Black Bear Inc.
Income Statement (Draft)
Year Ended December 31, Year 2

| Draft
Net sales | $900,000
Cost of goods sold | 500,000
---
Gross profit | 400,000

Operating expenses:
  Selling expenses | 100,000
  Administrative expenses | 105,000
  Interest expense | 15,000
  Dividends paid | 24,000
---
    Total operating expenses | 244,000
---
Operating income | 156,000
Gain on available-for-sale bonds | 12,000
---
Income before income taxes | 168,000
Income tax expense (25%) | 42,000
---
Income from continuing operations | 126,000
Extraordinary loss from a storm, net of tax of $10,000 | (30,000)
Discontinued operations: loss from the ski shops | (28,000)
---
Net income | $68,000
===
```

These are the facts behind it:

- Cost of goods sold includes \$20,000 of freight on tents shipped to customers.
- The storm hit Black Bear's own warehouse. The loss was \$40,000 before tax, and no storm like it had ever reached the town.
- The bonds are still on hand. Their fair value rose by \$12,000 during the year.
- The ski shops lost \$28,000 before tax, including the loss on their sale.
- Net sales include \$30,000 for tents that cost \$18,000. The customer ordered them in December, FOB shipping point, and they left the warehouse on January 3, Year 3.
- Salespeople earned \$12,000 of commissions on December's sales. Nothing was recorded, because the commissions were paid in January.

### Which Line {/* #which-line */}

Four items belong on this statement and in this year, but not where the draft has them.

**Freight-out** is a selling expense. Moving the \$20,000 raises gross profit and leaves operating income alone.

```journal
Dr. Selling expenses[x] 20,000
Cr. Cost of goods sold[x] 20,000
```

**Interest expense** is the cost of borrowing, not of selling tents, so it goes below operating income. Operating income rises by \$15,000, and income before taxes does not change.

<Picture name="storm-warehouse" />

**The storm loss** is unusual, but it is still part of continuing operations, and it is shown before tax. The \$40,000 gets a line of its own (describing it in the notes would do, too). GAAP does not say where in continuing operations a storm loss goes, but an impairment loss on an asset that a company keeps using belongs in operating income. This loss is damage to a warehouse that Black Bear works from, so its line goes with the operating expenses. The \$10,000 of tax that the loss saves becomes part of the one line for income tax expense. Operating income falls by \$40,000 and income from continuing operations by \$30,000, while net income, which already had the \$30,000 in it, stays the same.

```drawing
id: FIG-FAR-00051
# One amount becomes two lines
text: The storm loss, twice. In the corrected statement, the whole $40,000 is among the operating expenses, before tax. In the draft, $30,000 was an extraordinary loss, net of the $10,000 of tax that it saves. That $10,000 is now part of income tax expense.
slide: far/2.8/storm/3
stack max=40000 Corrected: before tax
- green 40000 $40,000 ;; Among the operating expenses
stack max=40000 In the draft: net of tax
- gray 30000 $30,000 ;; Extraordinary loss
- (hatch) 10000 $10,000 ;; Tax saved
```

**The ski shops** are in the right place, as a discontinued operation, but at the wrong amount. Discontinued operations are the one part of the statement that is shown net of tax. The \$28,000 loss saves \$7,000 of tax, so the line is a loss of \$21,000, and net income rises by \$7,000.

<MultipleChoice id="MCQ-FAR-01564">

Grizzly Inc.'s draft multiple-step income statement for Year 2 shows the following:

| Line | Draft |
|---|---:|
| Net sales | \$800,000 |
| Cost of goods sold | 480,000 |
| **Gross profit** | **320,000** |
| Selling expenses | 90,000 |
| Administrative expenses | 70,000 |
| Interest expense | 18,000 |
| **Operating income** | **\$142,000** |

Cost of goods sold includes \$24,000 of freight on goods shipped to customers. What amounts should Grizzly report as gross profit and operating income for Year 2, respectively?

- \$320,000; \$160,000
  > This moves the interest expense but leaves the freight in cost of goods sold. Shipping goods to customers is a selling expense, so gross profit rises by \$24,000.
- \$344,000; \$142,000
  > This moves the freight but leaves the interest expense above operating income. Interest is a cost of borrowing, reported below that subtotal.
- [o] \$344,000; \$160,000
  > Gross profit rises by the \$24,000 of freight, and operating income rises only by the \$18,000 of interest, because the freight is still deducted, now as a selling expense.
- \$344,000; \$184,000
  > This takes the freight out of cost of goods sold without adding it to selling expenses: \$160,000 + \$24,000. Freight moves to another line above operating income; it does not disappear.

| Grizzly Inc. | Year 2 |
|---|---:|
| Net sales | \$800,000 |
| Cost of goods sold (\$480,000 - \$24,000) | (456,000) |
| **Gross profit** | **344,000** |
| Selling expenses (\$90,000 + \$24,000) | (114,000) |
| Administrative expenses | (70,000) |
| **Operating income** | **160,000** |
| Interest expense | (18,000) |
| **Income before income taxes** | **\$142,000** |

Moving an expense changes only the subtotals between its old line and its new one. Income before income taxes is \$142,000 either way.

```drawing
id: FIG-FAR-00668
# Each expense that moves changes one subtotal
text: A table. Gross profit, Draft: $320,000; Freight: +$24,000; Corrected: $344,000. Operating income, Draft: 142,000; Interest: +$18,000; Corrected: 160,000. Income before taxes, Draft: $142,000; Corrected: $142,000.
table | Draft | Freight | Interest | Corrected
- Gross profit | $320,000 | +$24,000 | | $344,000
- Operating income | 142,000 | | +$18,000 | 160,000
- (total) Income before taxes | $142,000 | | | $142,000
[phone]
table | Draft | Corrected
- Gross profit | $320,000 | $344,000
- Operating income | 142,000 | 160,000
- (total) Before taxes | $142,000 | $142,000
small Freight of $24,000 raises the first, and interest of $18,000 the second.
```

</MultipleChoice>

### Which Statement {/* #which-statement */}

Two items do not belong on the income statement at all.

**The gain on the bonds** is unrealized. On available-for-sale debt securities, it goes to other comprehensive income, net of tax, at \$9,000 (\$12,000 less 25%). It reaches the income statement only when the bonds are sold (see [What Goes in OCI](./comprehensive-income.md#what-goes-in-oci)).

```journal
Dr. Gain on available-for-sale bonds[g] 12,000
Cr. Unrealized gain on available-for-sale bonds, OCI[oci] 12,000
```

**A dividend** is the owners' share of what the company earned, not a cost of earning it. It comes out of retained earnings and appears on the statement of changes in stockholders' equity, whether or not it has been paid.

```journal
Dr. Dividends[ce] 24,000
Cr. Dividends paid (expense)[x] 24,000
```

Dividends are not a tax deduction, so subtracting them in the draft before applying the 25% tax rate understated taxable income by \$24,000 and understated income tax expense by \$6,000. Removing the dividends raises income before income taxes by \$24,000 and increases income tax expense by \$6,000, so net income rises by \$18,000.

<MultipleChoice id="MCQ-FAR-01565">

Panda Industries' draft income statement for Year 2 shows income before income taxes of \$300,000. That amount is after deducting \$20,000 of cash dividends paid to stockholders and after adding a \$40,000 unrealized gain on available-for-sale debt securities, which Panda still holds. Panda's income tax rate is 25%. What amount should Panda report as net income for Year 2?

- \$195,000
  > This removes the unrealized gain but leaves the dividends as an expense: (\$300,000 - \$40,000) × 75%. Dividends are a distribution of earnings to the owners, not a cost of earning them.
- [o] \$210,000
  > Income before income taxes is \$280,000 (\$300,000 + \$20,000 - \$40,000), and 75% of it remains after tax.
- \$225,000
  > This corrects neither item: \$300,000 × 75%. The dividends reduce retained earnings, and the unrealized gain belongs in other comprehensive income.
- \$240,000
  > This adds back the dividends but leaves the unrealized gain in income: (\$300,000 + \$20,000) × 75%. Unrealized gains on available-for-sale debt securities bypass net income until the securities are sold.

Neither item belongs on the income statement. Adding back the dividends and removing the unrealized gain gives income before income taxes of \$280,000. Tax on it is \$70,000, so net income is \$210,000. The dividends appear in the statement of changes in stockholders' equity, and the gain goes to other comprehensive income, net of tax, at \$30,000.

```drawing
id: FIG-FAR-00669
# Two items leave the statement before the tax is figured
text: A running total: Draft, before tax, $300,000; dividends, plus $20,000; gain on AFS securities, minus $40,000; corrected, before tax, $280,000; tax at 25%, minus $70,000; net income, $210,000.
bridge h=360 $
- (start) Draft, // before tax | 300000
- Dividends | +20000
- Gain on AFS // securities | -40000
- (total) Corrected, // before tax | 280000
- Tax at 25% | -70000
- (total) Net income | 210000
[phone]
table | Amount
- Draft, before tax | $300,000
- Dividends | 20,000
- Gain on AFS securities | (40,000)
- (total) Corrected, before tax | $280,000
- Tax at 25% | (70,000)
- (total) Net income | $210,000
```

</MultipleChoice>

### Which Year {/* #which-year */}

Two items are in the wrong year.

**The tents that left in January** were Black Bear's own at December 31, because FOB shipping point means that the customer takes them over when they are shipped. The sale belongs to Year 3, and so does its cost.

```drawing
id: FIG-FAR-00052
# The tents were still in the warehouse at year-end
text: A timeline. In December, Year 2, the customer orders the tents. On December 31, they are still in the warehouse. On January 3, Year 3, they are shipped, FOB shipping point, so the sale is Year 3's.
slide: far/2.8/year
timeline 0..12
- year gray 0..6 Year 2
- year green 6..12 Year 3
- 2.2 w=380 A $30,000 order
- 6 ^ w=380 December 31 ;; Still in the warehouse
- 8.4 w=420 January 3 ;; Shipped, FOB shipping point: // __Year 3's sale__
[phone]
timeline upright 0..12
- 1 December, Year 2 ;; A $30,000 order
- 5.5 December 31, Year 2 ;; Still in the warehouse
- 10 January 3, Year 3 ;; Shipped, so it is __Year 3's sale__
```

Take both out of Year 2:

```journal
Dr. Sales revenue[r] 30,000
Cr. Accounts receivable[a] 30,000
```

```journal
Dr. Inventory[a] 18,000
Cr. Cost of goods sold[x] 18,000
```

Gross profit falls by \$12,000. Reversing the sale without its cost is a common mistake, and it would take \$30,000 off gross profit.

**December's commissions** are an expense of Year 2, when the salespeople earned them, no matter when they were paid. Nothing on the draft points to them. A missing expense shows up only when you look at what was paid after year-end and ask which year it was for.

```journal
Dr. Selling expenses[x] 12,000
Cr. Commissions payable[l] 12,000
```

<MultipleChoice id="MCQ-FAR-01566">

Kodiak Corp.'s draft income statement for Year 2 shows gross profit of \$400,000. In December, Year 2, Kodiak recorded the revenue and the cost of the following two sales, both with terms of FOB shipping point:

| Sale | Price | Cost | Shipped | Received by the customer |
|---|---:|---:|---|---|
| First | \$40,000 | \$25,000 | December 30, Year 2 | January 4, Year 3 |
| Second | 60,000 | 38,000 | January 3, Year 3 | January 6, Year 3 |

What amount should Kodiak report as gross profit for Year 2?

- \$340,000
  > This reverses the second sale without its cost: \$400,000 - \$60,000. The goods were still in Kodiak's inventory at year-end, so their \$38,000 cost comes out of cost of goods sold too.
- \$363,000
  > This reverses both sales: \$400,000 - \$15,000 - \$22,000. The first sale was shipped in Year 2, and under FOB shipping point the customer takes over the goods at shipment.
- [o] \$378,000
  > Only the second sale belongs to Year 3, and it adds \$22,000 of gross profit (\$60,000 - \$38,000).
- \$385,000
  > This reverses the first sale instead of the second: \$400,000 - \$15,000. Under FOB shipping point, the date of shipment decides the year, not the date of arrival.

Under FOB shipping point, the customer takes over the goods when they are shipped. The first shipment left on December 30, so it is a Year 2 sale, although it arrived in January. The second left on January 3, so its revenue and its cost both belong to Year 3. Taking out \$60,000 of revenue and \$38,000 of cost lowers gross profit by \$22,000, to \$378,000, and the \$38,000 goes back to inventory.

```drawing
id: FIG-FAR-00670
# The sale happens when the goods leave, not when they arrive
text: A timeline. December 30: First sale leaves. December 31: Year 2 ends. January 3: Second sale leaves. January 6: Second sale arrives. Gross profit: $400,000 - ($60,000 - $38,000) = $378,000.
timeline 0..7 pad=170
- 0 w=300 December 30 ;; First sale leaves
- 1 ^ w=300 December 31 ;; Year 2 ends
- 4 w=300 January 3 ;; Second sale leaves
- 7 w=300 January 6 ;; Second sale arrives
small Gross profit: $400,000 - ($60,000 - $38,000) = $378,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01567">

Polar Co.'s accountant reviews the payments made in January, Year 3, to find expenses that are missing from the draft income statement for Year 2. None of the following was recorded, or accrued as a liability, at December 31, Year 2. Which payment was for an expense of Year 2?

- [o] Commissions to salespeople on sales made in December, Year 2
  > The salespeople earned the commissions in Year 2, on sales that are in Year 2's revenue, so they are an expense of Year 2, whenever they are paid.
- A cash dividend that the board declared on December 20, Year 2
  > The dividend was a liability at year-end, but it is a distribution to owners that reduces retained earnings, not an expense.
- The premium on an insurance policy that starts on January 1, Year 3
  > The policy covers none of Year 2. The premium becomes an expense of Year 3 as the coverage is used up.
- The invoice for office supplies delivered and used in January, Year 3
  > The supplies were received and used in Year 3, so their cost is an expense of Year 3.

An expense belongs to the year in which it was incurred, whatever the date of the payment. Nothing in a draft points to an expense that was left out, so an accountant looks at what was paid after year-end and asks which year each payment was for. Here only the commissions were for Year 2. The entry debits selling expenses and credits commissions payable at December 31, Year 2. The dividend needs an entry too, but it debits retained earnings.

```drawing
id: FIG-FAR-00671
# Which year was each January payment for?
text: A table. Commissions on December sales: Year 2. Insurance from January 1: Year 3. Supplies used in January: Year 3. Dividend declared in December: No year: not an expense.
table Payment | An expense of
- Commissions on December sales | __Year 2__
- Insurance from January 1 | Year 3
- Supplies used in January | Year 3
- Dividend declared in December | No year: not an expense
```

</MultipleChoice>

### The Finished Statement {/* #the-finished-statement */}

Work out income tax expense last, because five of the eight corrections change income before taxes. Black Bear's is \$116,000, so the tax on it is \$29,000:

```statement
Black Bear Inc.
Income Statement
Year Ended December 31, Year 2

| Year 2
Net sales | $870,000
Cost of goods sold | 462,000
---
Gross profit | 408,000

Operating expenses:
  Selling expenses | 132,000
  Administrative expenses | 105,000
  Loss from storm damage | 40,000
---
    Total operating expenses | 277,000
---
Operating income | 131,000
Interest expense | 15,000
---
Income before income taxes | 116,000
Income tax expense | 29,000
---
Income from continuing operations | 87,000
Discontinued operations: loss from the ski shops, net of tax of $7,000 | (21,000)
---
Net income | $66,000
===
```

Net income was off by only \$2,000, because the errors nearly cancel out:

```drawing
id: FIG-FAR-00053
# How the mistakes hid each other
text: A running total of net income. The draft's $68,000 goes up by $7,000 for the tax on the ski shops' loss, down by $9,000 for the bonds, up by $18,000 for the dividends, and down by $18,000 for January's sale and December's commissions, which were in the wrong year, to $66,000. Freight-out, interest, and the storm loss do not change it.
slide: far/2.8/finish/3
cap Net income, in thousands
bridge h=420 $
- (start) Draft | 68
- Tax on // ski shops | +7
- Bonds | -9
- Dividends | +18
- Items in the // wrong year | -18
- (total) Finished | 66
[phone]
table Net income | In thousands
- The draft | $68
- Tax on the ski shops' loss | +7
- Bonds | -9
- Dividends | +18
- Items in the wrong year | -18
- (total) Finished | $66
```

The lines above it were off by much more:

| Correction | Operating income | Continuing operations | Net income |
|---|---:|---:|---:|
| The draft | \$156,000 | \$126,000 | \$68,000 |
| Freight-out | 0 | 0 | 0 |
| Interest | 15,000 | 0 | 0 |
| Storm loss | (40,000) | (30,000) | 0 |
| Tax on the ski shops' loss | 0 | 0 | 7,000 |
| Gain on the bonds | 0 | (9,000) | (9,000) |
| Dividends | 24,000 | 18,000 | 18,000 |
| January's sale | (12,000) | (9,000) | (9,000) |
| December's commissions | (12,000) | (9,000) | (9,000) |
| **The finished statement** | **\$131,000** | **\$87,000** | **\$66,000** |

<Picture name="refile" />

An item that only moves from one line to another cannot change net income, but it can change every subtotal between the two lines. Income from continuing operations is \$39,000 lower than in the draft, and that is where a reader starts to guess what next year will bring, since the ski shops are gone. The storm's own line helps with that guess, too: it shows that \$40,000 of the year's expenses may not come back.

<MultipleChoice id="MCQ-FAR-01568">

Bear Co.'s draft multiple-step income statement for Year 2 has four errors, none of them in revenue. Considered by itself, which of the following corrections would change Bear's net income for Year 2?

- Moving freight-out from cost of goods sold to selling expenses
  > This raises gross profit. Selling expenses rise by the same amount, so operating income and everything below it stay the same.
- Moving interest expense from operating expenses to nonoperating expenses
  > This raises operating income. The interest is still deducted before income taxes, so net income stays the same.
- Moving an extraordinary loss and its tax effect into continuing operations
  > This lowers income from continuing operations. The loss and its tax effect were already in net income, further down the statement, so net income stays the same.
- [o] Adding the tax benefit left out of a discontinued operation's loss
  > The draft shows the loss before tax. Reporting it net of tax makes the loss smaller, so net income rises by the tax that the loss saves.

An item that moves from one line of the statement to another changes the subtotals between the two lines and leaves net income alone. Net income changes only when an amount is added, removed, or changed. The first three corrections move amounts that the draft already had. The fourth adds a tax benefit that the draft had left out, because discontinued operations are reported net of tax.

```drawing
id: FIG-FAR-00672
# Moving an amount leaves the bottom line alone
text: A table. Move freight-out, What changes: Gross profit; Net income: Same. Move interest, What changes: Operating income; Net income: Same. Move the extraordinary loss, What changes: Continuing operations; Net income: Same. Add the missing tax benefit, What changes: Discontinued operations; Net income: Higher.
table Correction | What changes | Net income
- Move freight-out | Gross profit | Same
- Move interest | Operating income | Same
- Move the extraordinary loss | Continuing operations | Same
- Add the missing tax benefit | Discontinued operations | __Higher__
[phone]
table Correction | Net income
- Move freight-out | Same
- Move interest | Same
- Move the extraordinary loss | Same
- Add the missing tax benefit | __Higher__
```

</MultipleChoice>

---

## Practice Problem {/* #practice-problem */}

Panda Industries reports the following for the year ended December 31:

- Sales revenue: \$1,200,000
- Cost of goods sold: \$720,000
- Operating expenses: \$180,000
- Interest expense: \$25,000
- Gain on sale of investments: \$15,000
- Loss from operations of discontinued segment (pretax): \$60,000
- Gain on disposal of discontinued segment (pretax): \$40,000
- Tax rate: 25%

**Required:** Prepare a multiple-step income statement.

<Solution>

```statement
Panda Industries
Income Statement
Year Ended December 31

| Amount
Sales revenue | $1,200,000
Cost of goods sold | 720,000
---
Gross profit | 480,000
Operating expenses | 180,000
---
Operating income | 300,000

Other income (expense):
  Gain on sale of investments | 15,000
  Interest expense | (25,000)
---
    Total other income (expense) | (10,000)
---
Income before income taxes | 290,000
Income tax expense (25%) | 72,500
---
Income from continuing operations | 217,500

Discontinued operations, net of tax:
  Loss from operations ($60,000 × 75%) | (45,000)
  Gain on disposal ($40,000 × 75%) | 30,000
---
    Loss from discontinued operations | (15,000)
---
Net income | $202,500
===
```

The two common errors are reporting the discontinued items before tax and netting the gain on sale of investments against operating expenses. The gain is a nonoperating item, reported net, below operating income.

</Solution>

<MultipleChoice id="MCQ-FAR-00061">

Kodiak Corp. reports the following for Year 2, all before income taxes:

| Item | Amount |
|---|---:|
| Revenues | \$2,000,000 |
| Cost of goods sold | 1,200,000 |
| Operating expenses | 400,000 |
| Interest expense | 50,000 |
| Uninsured earthquake loss, unusual in nature and infrequent in occurrence | 100,000 |
| Loss from operations of a discontinued component | 80,000 |
| Unrealized gain on available-for-sale debt securities | 40,000 |

Kodiak's income tax rate is 25% on all items. What amount should Kodiak report as income from continuing operations for Year 2?

- [o] \$187,500
  > Pretax income from continuing operations is \$250,000, after the earthquake loss, and 75% of it remains after tax.
- \$217,500
  > This includes the unrealized gain on available-for-sale securities: (\$250,000 + \$40,000) × 75%. That gain is other comprehensive income, not part of net income.
- \$250,000
  > This is income from continuing operations before income taxes. Income from continuing operations is reported after its \$62,500 of income tax expense.
- \$262,500
  > This reports the earthquake loss net of tax below income from continuing operations, like an extraordinary item: (\$250,000 + \$100,000) × 75%. Unusual and infrequent items stay in continuing operations, before tax.

Pretax income from continuing operations is \$2,000,000 - \$1,200,000 - \$400,000 - \$50,000 - \$100,000 = \$250,000, and income tax expense on it is \$62,500, leaving \$187,500. The discontinued component's loss is reported below that, net of tax, at \$60,000, so net income is \$127,500. The \$30,000 AFS gain, net of tax, is other comprehensive income.

```drawing
id: FIG-FAR-00673
# The earthquake counts here, and the other two do not
text: A table. Revenues less expenses, Continuing: $350,000. Earthquake loss, Continuing: (100,000). Discontinued component, Elsewhere: ($80,000). AFS gain, Elsewhere: 40,000, in OCI. Income before tax, Continuing: $250,000. Less tax at 25%, income from continuing operations is $187,500.
table Before tax | Continuing | Elsewhere
- Revenues less expenses | $350,000 |
- Earthquake loss | (100,000) |
- Discontinued component | | ($80,000)
- AFS gain | | 40,000, in OCI
- (total) Income before tax | $250,000 |
small Less tax at 25%, income from continuing operations is $187,500.
```

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00062">

Bear Co. reports the following for Year 2:

| Item | Amount |
|---|---:|
| Sales revenue | \$900,000 |
| Interest revenue | 15,000 |
| Cost of goods sold | 520,000 |
| Selling expenses | 90,000 |
| Administrative expenses | 70,000 |
| Interest expense | 25,000 |
| Proceeds from selling equipment with a carrying amount of \$50,000 | 40,000 |
| Income tax expense | 50,000 |
| Loss from discontinued operations, net of tax | 30,000 |
| Unrealized loss on available-for-sale debt securities | 8,000 |

Bear's single-step income statement shows total revenues and gains, then total expenses and losses, then income before income taxes, followed by income tax expense. What amount should Bear report as total expenses and losses for Year 2?

- [o] \$715,000
  > Cost of goods sold, selling and administrative expenses, interest expense, and the \$10,000 loss on the equipment (\$50,000 carrying amount less \$40,000 proceeds).
- \$723,000
  > This adds the unrealized loss on available-for-sale debt securities: \$715,000 + \$8,000. That loss is other comprehensive income, not part of net income.
- \$745,000
  > This adds the loss from discontinued operations: \$715,000 + \$30,000. It is reported separately, net of tax, below income from continuing operations.
- \$755,000
  > This reports the equipment sale gross, with the \$50,000 carrying amount as an expense: \$520,000 + \$90,000 + \$70,000 + \$25,000 + \$50,000. A sale of equipment is peripheral, so only the \$10,000 loss is reported.

Total expenses and losses are \$520,000 + \$90,000 + \$70,000 + \$25,000 + \$10,000 = \$715,000, where the loss on the equipment is \$50,000 - \$40,000. Income before income taxes is \$915,000 - \$715,000 = \$200,000. Income tax expense follows that subtotal, the discontinued operations loss comes after income from continuing operations, and the AFS loss is in other comprehensive income.

```drawing
id: FIG-FAR-00674
# The equipment adds only its loss
text: A running total: Cost of goods sold, $520,000; selling, plus $90,000; administrative, plus $70,000; interest, plus $25,000; loss on equipment, plus $10,000; expenses and losses, $715,000.
bridge h=360 min=400000 $
- (start) Cost of // goods sold | 520000
- Selling | +90000
- Administrative | +70000
- Interest | +25000
- Loss on // equipment | +10000
- (total) Expenses // and losses | 715000
small The columns start at $400,000.
[phone]
table | Amount
- Cost of goods sold | $520,000
- Selling | 90,000
- Administrative | 70,000
- Interest | 25,000
- Loss on equipment | 10,000
- (total) Expenses and losses | $715,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00063">

Panda Industries' Year 2 pretax income of \$800,000 includes a \$90,000 operating loss of its toy division and a \$150,000 gain on the division's sale in December, Year 2. The sale was a strategic shift with a major effect on Panda's operations. Panda declared dividends of \$100,000, and its income tax rate is 25%. What amount should Panda report as income from continuing operations for Year 2?

- [o] \$555,000
  > Pretax income without the division's loss and gain is \$740,000 (\$800,000 + \$90,000 - \$150,000), and 75% of it, \$555,000, remains after tax.
- \$600,000
  > This is net income, \$800,000 × 75%, which leaves the division in continuing operations. The division's results and the gain on its sale are reported in discontinued operations.
- \$667,500
  > This removes the operating loss but leaves the gain on the sale in continuing operations: (\$800,000 + \$90,000) × 75%. The gain on disposing of a discontinued component is part of discontinued operations too.
- \$740,000
  > This is income from continuing operations before income taxes. Income from continuing operations is reported after its income tax expense.

Pretax income from continuing operations is \$800,000 + \$90,000 - \$150,000 = \$740,000, and after 25% tax it is \$555,000. Discontinued operations are a \$60,000 pretax gain (\$150,000 - \$90,000), or \$45,000 net of tax, so net income is \$600,000. The dividends do not affect income.

```drawing
id: FIG-FAR-00675
# Take out the toy division's loss, and its gain
text: A running total: All pretax income, $800,000; division's loss, plus $90,000; gain on the sale, minus $150,000; continuing, before tax, $740,000; tax at 25%, minus $185,000; continuing operations, $555,000.
bridge h=360 min=400000 $
- (start) All pretax // income | 800000
- Division's // loss | +90000
- Gain on // the sale | -150000
- (total) Continuing, // before tax | 740000
- Tax at 25% | -185000
- (total) Continuing // operations | 555000
small The columns start at $400,000.
[phone]
table | Amount
- All pretax income | $800,000
- Division's loss | 90,000
- Gain on the sale | (150,000)
- (total) Continuing, before tax | $740,000
- Tax at 25% | (185,000)
- (total) Continuing operations | $555,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00064">

In Year 3, Kodiak Corp. sold its marine division, a strategic shift with a major effect on its operations. Its Year 2 income statement, as originally issued, included the division's results in continuing operations. How should Kodiak present those results in the comparative income statements it issues for Year 3?

- As originally issued, within income from continuing operations
  > Comparative statements are not left as issued. When a component is reported in discontinued operations, its results for every period presented are reclassified so the periods can be compared.
- Within continuing operations, with the sale described in a note
  > A note does not replace the reclassification. Both years must show continuing operations on the same basis, so Year 2's results move to discontinued operations.
- As an adjustment to the beginning balance of retained earnings
  > Reclassifying the division's results changes where they appear within Year 2's income statement, not Year 2's net income, so nothing is adjusted in retained earnings.
- [o] In discontinued operations, net of tax, as for Year 3
  > The results of a discontinued operation are reported in discontinued operations for all periods presented, so Year 2 is reclassified to match Year 3.

In the period in which a component is disposed of or classified as held for sale, its results are reported in discontinued operations for the current period and for every prior period presented. Kodiak's Year 2 column is reclassified, and income from continuing operations for both years then excludes the marine division. Year 2 net income does not change.

```drawing
id: FIG-FAR-00676
# Year 2's results move when Year 3's statements come out
text: A table. Statements for Year 2, Year 2 column: Continuing. Statements for Year 3, Year 2 column: Discontinued; Year 3 column: Discontinued.
table Marine division in the | Year 2 column | Year 3 column
- Statements for Year 2 | Continuing |
- Statements for Year 3 | __Discontinued__ | Discontinued
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00065">

Grizzly Inc., a public business entity, discloses its total selling expenses under the expense disaggregation requirements. It defines selling expenses as the costs of obtaining customer orders and delivering goods to customers. Grizzly's Year 3 expenses include the following:

| Item | Amount |
|---|---:|
| Sales salaries and commissions | \$120,000 |
| Advertising | 40,000 |
| Freight-out | 25,000 |
| Depreciation on delivery trucks | 15,000 |
| Freight-in | 30,000 |
| Officers' salaries | 90,000 |
| Interest expense | 20,000 |

What amount should Grizzly disclose as total selling expenses for Year 3?

- \$175,000
  > This leaves out freight-out: \$200,000 - \$25,000. The cost of delivering goods to customers is a selling expense; only freight-in is part of the cost of inventory.
- \$185,000
  > This leaves out depreciation on the delivery trucks: \$200,000 - \$15,000. Depreciation belongs to the function that uses the asset, and the expense disaggregation note then shows it as a category within that caption.
- [o] \$200,000
  > Sales salaries and commissions, advertising, freight-out, and depreciation on the delivery trucks.
- \$230,000
  > This adds freight-in: \$200,000 + \$30,000. Freight-in is part of the cost of inventory, and it reaches the income statement through cost of goods sold.

Selling expenses are \$120,000 + \$40,000 + \$25,000 + \$15,000 = \$200,000. Freight-in is part of cost of goods sold, officers' salaries are administrative expenses, and interest expense is a nonoperating item.

```drawing
id: FIG-FAR-00677
# Getting the orders and delivering the goods
text: A bar. Selling expenses: $200,000: $120,000 (sales salaries and commissions), $40,000 (advertising), $25,000 (freight-out) and $15,000 (trucks). Freight-in, officers' salaries, and interest go to other lines.
stack max=200000 Selling expenses: $200,000
- green 120000 $120,000 ;; Sales salaries and commissions
- gray 40000 $40,000 ;; Advertising
- dark 25000 $25,000 ;; Freight-out
- gray 15000 $15,000 ;; Trucks
small Freight-in, officers' salaries, and interest go to other lines.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00066">

Which of the following entities is required to provide the expense disaggregation disclosures, once they are effective?

- A privately held manufacturer that borrows from several banks
  > The disclosures apply only to public business entities. A private company is excluded, whoever its lenders are.
- A nongovernmental, not-for-profit hospital
  > Not-for-profit entities are excluded from the expense disaggregation requirements.
- A city that operates an electric utility
  > A city follows GASB standards, not FASB standards, so FASB's disclosure requirements do not apply to it.
- [o] A manufacturer whose common stock trades on an exchange
  > A company whose shares trade on an exchange is a public business entity, and public business entities must provide the disclosures.

The expense disaggregation disclosures apply to public business entities. They do not apply to private companies or not-for-profit entities, and state and local governments follow GASB standards rather than FASB's.

```drawing
id: FIG-FAR-00678
# The disclosures are for public business entities alone
text: Questions in order. Does it follow FASB's standards? If no: The city does not. Is it a business? If no: The hospital is not. Is it a public one? If no: The private manufacturer is not. At the end: The manufacturer on an exchange.
fork
- Does it follow FASB's standards? | No > The city does not
- Is it a business? | No > The hospital is not
- Is it a public one? | No > The private manufacturer is not
- (end) The manufacturer on an exchange
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00067">

On December 1, Year 2, Polar Co., whose functional currency is the U.S. dollar, sold goods to a Swiss customer for 100,000 Swiss francs, payable on February 1, Year 3. The exchange rates were:

| Date | U.S. dollars per Swiss franc |
|---|---:|
| December 1, Year 2 | \$1.10 |
| December 31, Year 2 | 1.14 |
| February 1, Year 3 | 1.12 |

Polar's Year 2 financial statements were issued on March 1, Year 3. What amounts should Polar report as sales revenue from this sale and as a foreign currency transaction gain in its Year 2 income statement, respectively?

- \$110,000; \$0
  > This defers the gain until the receivable is collected. A receivable in a foreign currency is a monetary item, remeasured at the year-end rate, with the change in Year 2 net income.
- \$110,000; \$2,000
  > This measures the gain to the settlement date. Year 2 reports the change through December 31, and the decline in January, Year 3, is a Year 3 loss.
- [o] \$110,000; \$4,000
  > Revenue is measured at the spot rate on the sale date, and the receivable's increase in value through December 31 is a transaction gain.
- \$114,000; \$0
  > This remeasures the sale at the year-end rate, putting the exchange gain in revenue. Revenue is measured once, at the rate on the transaction date.

Polar records sales revenue of 100,000 francs × \$1.10 = \$110,000. At December 31, Year 2, it remeasures the receivable at \$1.14, or \$114,000, and reports a \$4,000 transaction gain. When it collects \$112,000 on February 1, Year 3, it reports a \$2,000 loss in Year 3. The revenue never changes.

```drawing
id: FIG-FAR-00679
# The sale is fixed, and only the receivable moves
text: A timeline. December 1: $110,000. December 31: $114,000. February 1: $112,000. A period: Year 2: a gain of $4,000. A period: Year 3: a loss of $2,000. What 100,000 francs are worth. Sales revenue stays at $110,000.
timeline 0..2
- 0 December 1 ;; $110,000
- 1 December 31 ;; $114,000
- 2 February 1 ;; $112,000
- span green 0..1 Year 2: a gain of $4,000
- span gray 1..2 Year 3: a loss of $2,000
small What 100,000 francs are worth. Sales revenue stays at $110,000.
```

</MultipleChoice>
