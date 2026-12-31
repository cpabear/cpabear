---
uid: bar-foreign-currency-remeasurement-and-consolidation
description: "Remeasurement by the temporal method, highly inflationary economies, and consolidation. Free BAR chapter with practice questions."
---

# Foreign Currency Remeasurement and Consolidation

<Picture name="coin-swap" />

[Foreign Currency Translation](./foreign-currency-translation.md) showed how a subsidiary whose functional currency is its local currency is translated into dollars, with the translation adjustment in other comprehensive income (OCI). Not every subsidiary fits that pattern. A Mexican subsidiary that sells mainly to U.S. customers and is financed in dollars by its parent keeps its books in pesos, but its business runs in dollars, so its functional currency is the dollar. Its statements are **remeasured** instead, to give the dollar amounts it would have reported had it kept its books in dollars from the start, and the exchange rate effect goes to net income. The same happens, whatever the indicators say, to a subsidiary in a highly inflationary economy. Because the two methods send exchange rate effects to different places, applying the wrong one misstates both net income and OCI.

The BAR blueprint covers this in an **Application** task: "Calculate foreign currency translation adjustments (local currency to functional currency and/or functional currency to reporting currency) to prepare consolidated financial statements." Remeasurement is the step from the local currency to the functional currency, and translation is the step from the functional currency to the reporting currency.

<Picture name="patent-seal-vault" />

The chapter starts with remeasurement under the temporal method, worked through with Bear Co.'s Mexican subsidiary Panda Industries. It then covers highly inflationary economies, the two-step case in which a subsidiary's books are remeasured into its functional currency and then translated, and where translation and remeasurement fit in the consolidation process, including goodwill, intercompany balances and profits, and a subsidiary bought during the year. It closes with a summary, common traps, and practice questions.

The chapter builds on the functional currency indicators and the current rate method in [Foreign Currency Translation](./foreign-currency-translation.md), and its consolidation examples continue that chapter's running case. Grizzly Ltd. is Bear Co.'s wholly owned U.K. subsidiary, and its functional currency is the British pound. In Year 2 the pound was worth \$1.25 on January 1, \$1.22 on average, and \$1.20 on December 31. [Translated into dollars](./foreign-currency-translation.md#example-bear-co-translates-grizzly-ltd), Grizzly's Year 2 net income was \$97,600 and its dividends \$24,600, and at December 31, Year 2, its net assets of \$672,000 were matched by common stock of \$300,000, retained earnings of \$453,000, and a cumulative translation adjustment (CTA) with a debit balance of \$81,000, after the year's \$26,000 translation loss.

---

## Remeasurement: The Temporal Method {/* #remeasurement-the-temporal-method */}

**Remeasurement** applies when the subsidiary's functional currency is the parent's reporting currency (or the economy is highly inflationary). The aim is to produce the same dollar amounts that would have resulted if the subsidiary had recorded its transactions in dollars from the start. So items carried at historical cost keep their historical rates, and only monetary items (cash and amounts to be received or paid in a fixed number of currency units) move with the current rate.

| Item | Rate |
| --- | --- |
| Monetary assets and liabilities (cash, receivables, payables, debt) | Current rate |
| Nonmonetary assets and liabilities (inventory at cost, fixed assets, intangibles, prepaid expenses, deferred revenue) | Historical rates |
| Common stock and APIC | Historical rate |
| Revenues and most expenses | Average rate |
| Cost of goods sold, depreciation, and amortization | Historical rates of the related assets |

<Picture name="globe" />

Cost of goods sold is usually remeasured in pieces: beginning inventory at the rates when it was bought, plus purchases at the rates when they were made (the average rate, if they were made evenly through the year), less ending inventory at its own historical rates. The ending inventory figure is the same one that appears in the remeasured balance sheet.

The balancing figure is a **remeasurement gain or loss**, and it is reported in **net income**, not OCI, because a subsidiary whose functional currency is the dollar is in substance part of the parent's dollar business, and its local currency balances behave like the parent's own foreign currency receivables and payables. A subsidiary with more monetary liabilities than monetary assets gains when the local currency weakens (it owes fewer dollars) and loses when the currency strengthens.

| Feature | Translation (current rate) | Remeasurement (temporal) |
| --- | --- | --- |
| When used | Functional currency is the local currency | Functional currency is the reporting currency, or highly inflationary economy |
| Assets and liabilities | All at current rate | Monetary at current, nonmonetary at historical |
| Revenues and expenses | Average rate | Average rate, except historical for COGS and depreciation |
| Resulting adjustment | Translation adjustment in **OCI** | Remeasurement gain or loss in **net income** |

:::tip[Memory Aid]

**C**urrent rate method produces the **C**TA, which goes to O**C**I. **T**emporal method goes **T**o income.

:::

```drawing
# Temporal method rate map: monetary moves, nonmonetary stays historical
text: Three-bucket rate map for remeasurement under the temporal method (used when functional currency is the reporting currency or the economy is highly inflationary). Monetary items (cash, receivables, payables, debt) and assets carried at current fair value use the current balance-sheet rate and drive the remeasurement gain or loss. Nonmonetary items carried at cost (inventory, PP&E, intangibles, prepaids, deferred revenue, common stock, APIC) and their related expenses (COGS, depreciation, amortization) keep historical transaction-date rates. Revenues and most other operating expenses use the weighted-average rate. The balancing remeasurement gain or loss goes to net income.
buckets
- [g:Current rate (Dec 31)] ;; Exposed to FX swings
  - Cash & accounts receivable
  - Accounts payable & debt
  - Assets carried at fair value
- Historical rate ;; Locked at purchase/issue date
  - Inventory at cost, PP&E, intangibles
  - Prepaids, deferred revenue, stock
  - COGS, depreciation & amortization
- Average rate ;; Flows earned evenly
  - Revenues & sales
  - Most operating expenses
small Balancing plug is a remeasurement gain or loss reported in net income (not OCI)
```

<MultipleChoice id="MCQ-BAR-00681">

Panda Industries, a subsidiary of Bear Co., keeps its books in Mexican pesos (MXN), but its functional currency is the U.S. dollar. It uses the FIFO method. For Year 2:

| Item | Pesos | Rate when acquired |
|---|---:|---:|
| Beginning inventory | MXN 1,000,000 | \$0.040 |
| Purchases, made evenly during the year | 6,000,000 | 0.045 (average) |
| Ending inventory, bought in the fourth quarter | 1,500,000 | 0.047 |

The exchange rate at December 31, Year 2, is \$0.050 per peso. What amount should Panda report as cost of goods sold in its Year 2 income statement remeasured into dollars?

- \$235,000
  > This remeasures ending inventory at the current rate. Inventory carried at cost is nonmonetary, so it keeps the \$0.047 rate from when it was bought.
- [o] \$239,500
  > Beginning inventory of \$40,000 plus purchases of \$270,000, less ending inventory of \$70,500, each at its own historical rate.
- \$247,500
  > This remeasures the MXN 5,500,000 of cost of goods sold at the average rate. Under the temporal method, cost of goods sold follows the historical rates of the inventory sold, and the beginning inventory was bought at \$0.040.
- \$275,000
  > This uses the year-end rate for all of cost of goods sold (MXN 5,500,000 × \$0.050). Even the current rate method uses the average rate for expenses; the temporal method uses historical rates for cost of goods sold.

Under the temporal method, cost of goods sold follows the historical rates of the inventory sold, so it is remeasured in pieces: beginning inventory of MXN 1,000,000 × \$0.040 = \$40,000, plus purchases of MXN 6,000,000 × \$0.045 = \$270,000, less ending inventory of MXN 1,500,000 × \$0.047 = \$70,500, for \$239,500. Ending inventory appears in the remeasured balance sheet at the same \$70,500.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00682">

Panda Industries, a subsidiary of Bear Co., keeps its books in Mexican pesos, but its functional currency is the U.S. dollar. Which of the following items in Panda's December 31, Year 2, balance sheet should be remeasured into dollars at the exchange rate on that date?

- Prepaid insurance covering Year 3
  > A prepaid expense is nonmonetary: it will be used up as coverage, not collected as a fixed number of pesos. It keeps the historical rate when the premium was paid.
- Inventory carried at cost
  > Inventory carried at cost is nonmonetary, so it keeps the historical rates when it was bought.
- Revenue collected in advance from customers
  > Deferred revenue is nonmonetary: Panda will settle it by delivering goods or services, not by paying a fixed number of pesos. It keeps the historical rate when the cash was received.
- [o] A note payable due in pesos in Year 5
  > A note payable is a monetary item, an amount to be paid in a fixed number of pesos, so it is remeasured at the current rate.

Under the temporal method, monetary items (cash and amounts to be received or paid in a fixed number of currency units) are remeasured at the current rate, so their dollar amounts move with the exchange rate. Nonmonetary items, such as inventory at cost, prepaid expenses, fixed assets, and deferred revenue, keep their historical rates, which gives the dollar amounts Panda would have recorded had it kept its books in dollars. Of the four items, only the note payable is monetary.

</MultipleChoice>

### Example: Bear Co. Remeasures Panda Industries {/* #example-bear-co-remeasures-panda-industries */}

<Picture name="two-wallets" />

Bear Co. owns 100% of Panda Industries, a subsidiary in Mexico that keeps its books in pesos (MXN). Panda sells mainly to U.S. customers and is financed in dollars by Bear Co., so its functional currency is the U.S. dollar.

| Rate | Dollars per peso |
| --- | --: |
| Current (December 31) | \$0.055 |
| When fixed assets were bought | \$0.065 |
| When inventory was bought (both the goods sold and ending inventory) | \$0.060 |
| When common stock was issued | \$0.070 |
| Weighted average for the year | \$0.058 |

| Balance sheet | Pesos | Rate | Dollars |
| --- | --: | --- | --: |
| Cash | MXN 2,000,000 | \$0.055 current | \$110,000 |
| Accounts receivable | MXN 3,000,000 | \$0.055 current | \$165,000 |
| Inventory at cost | MXN 4,000,000 | \$0.060 historical | \$240,000 |
| Fixed assets, net | MXN 10,000,000 | \$0.065 historical | \$650,000 |
| **Total assets** | **MXN 19,000,000** | | **\$1,165,000** |
| Accounts payable | MXN 2,500,000 | \$0.055 current | \$137,500 |
| Long-term debt | MXN 5,000,000 | \$0.055 current | \$275,000 |
| **Total liabilities** | **MXN 7,500,000** | | **\$412,500** |
| Common stock | MXN 5,000,000 | \$0.070 historical | \$350,000 |
| Beginning retained earnings | | From last year | \$297,500 |

| Income statement | Pesos | Rate | Dollars |
| --- | --: | --- | --: |
| Revenues | MXN 12,000,000 | \$0.058 average | \$696,000 |
| Cost of goods sold | MXN 7,000,000 | \$0.060 historical | (\$420,000) |
| Depreciation | MXN 1,000,000 | \$0.065 historical | (\$65,000) |
| Other expenses | MXN 2,000,000 | \$0.058 average | (\$116,000) |
| **Income before remeasurement gain or loss** | | | **\$95,000** |

Equity must equal remeasured net assets: \$1,165,000 - \$412,500 = \$752,500. Before the remeasurement item, equity is \$350,000 + \$297,500 + \$95,000 = \$742,500. The \$10,000 difference is a **remeasurement gain**, reported in net income:

$$
\text{Net income} = \$95{,}000 + \$10{,}000 = \$105{,}000
$$

Ending retained earnings are \$297,500 + \$105,000 = \$402,500, and total equity is \$350,000 + \$402,500 = \$752,500. The gain makes sense: Panda owes more pesos (MXN 7,500,000 of monetary liabilities) than it holds (MXN 5,000,000 of monetary assets), and the peso weakened (the year-end rate of \$0.055 is below the average of \$0.058), so its net peso debt now costs fewer dollars.

```drawing
# Panda's net peso debt creates a $10,000 remeasurement gain in net income
text: Two-part visual of Bear Co. remeasuring Mexican subsidiary Panda Industries from pesos into U.S. dollars. Left: Panda's monetary liabilities (MXN 7.5M: MXN 2.5M payables plus MXN 5.0M long-term debt) exceed monetary assets (MXN 5.0M: MXN 2.0M cash plus MXN 3.0M receivables) by a net monetary liability of MXN 2.5M; as the peso weakens to $0.055, owing pesos costs fewer dollars. Right: remeasured net assets of $752,500 minus common stock and beginning retained earnings ($647,500) minus pre-remeasurement income ($95,000) yields a $10,000 remeasurement gain in net income, lifting net income to $105,000.
[left 46]
cap Monetary exposure in pesos (MXN)
stack max=7500000 Monetary assets: MXN 5.0M
- gray 2000000 MXN 2.0M ;; Cash
- dark 3000000 MXN 3.0M ;; AR
stack max=7500000 Monetary liabilities: MXN 7.5M
- gray 2500000 MXN 2.5M ;; AP
- dark 5000000 MXN 5.0M ;; Long-term debt
small Net monetary liability = MXN 2.5M; weaker peso ($0.055) means gain
[right]
cap Remeasurement plug into net income ($ thousands)
bridge h=360 $
- (start) Net assets // ($1,165 - $412.5) | 752.5
- Stock & // beg. RE | -647.5
- Income // pre-gain | -95.0
- (total) green Remeas. // gain (NI) | 10.0
small Total remeasured net income = $95,000 + $10,000 = $105,000
[phone]
cap Monetary position (MXN millions)
stack max=7.5 Monetary assets: MXN 5.0M
- gray 2.0 2.0M ;; Cash
- dark 3.0 3.0M ;; AR
stack max=7.5 Monetary liabilities: MXN 7.5M
- gray 2.5 2.5M ;; AP
- dark 5.0 5.0M ;; Debt
cap Remeasurement gain plug
table Item | Dollars
- Remeasured net assets | $752,500
- Less: Stock ($350k) + beg. RE ($297.5k) | -647,500
- Less: Income before remeasurement | -95,000
- (total) Remeasurement gain (in NI) | $10,000
```

<MultipleChoice id="MCQ-BAR-00683">

Sloth SARL, a French subsidiary of Bear Co., keeps its books in euros, but its functional currency is the U.S. dollar. At December 31, Year 2, Sloth reports the following assets, along with accounts payable of €120,000:

| Asset | Euros | Rate when acquired |
|---|---:|---:|
| Cash | €100,000 | |
| Accounts receivable | 200,000 | |
| Inventory, at cost | 150,000 | \$1.15 |
| Equipment, net | 500,000 | 1.05 |

The exchange rate is \$1.20 per euro at December 31, Year 2, and the weighted average for Year 2 is \$1.18. What amount should Sloth report as total assets in its statements remeasured into dollars?

- [o] \$1,057,500
  > Cash and receivables are monetary, so they take the current rate (€300,000 × \$1.20 = \$360,000); inventory (\$172,500) and equipment (\$525,000) keep their historical rates.
- \$1,065,000
  > This remeasures inventory at the current rate, as if it were monetary. Inventory carried at cost is nonmonetary, so it keeps the \$1.15 rate from when it was bought.
- \$1,121,000
  > This uses the weighted-average rate for every asset. The average rate is for revenues and most expenses, not for balance sheet items.
- \$1,140,000
  > This translates every asset at the current rate, which is the current rate method for a subsidiary whose functional currency is the euro. Sloth's functional currency is the dollar, so its statements are remeasured under the temporal method.

The temporal method produces the dollar amounts Sloth would have reported had it kept its books in dollars. Monetary items take the current rate: (€100,000 + €200,000) × \$1.20 = \$360,000. Nonmonetary items keep their historical rates: inventory of €150,000 × \$1.15 = \$172,500 and equipment of €500,000 × \$1.05 = \$525,000. Total assets are \$1,057,500. The accounts payable do not affect total assets, and the remeasurement gain or loss that balances the statements goes to net income.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00684">

Bear Co.'s Australian subsidiary, Cub Mining Ltd., keeps its books in Australian dollars, but its functional currency is the U.S. dollar. Throughout Year 2, its monetary liabilities, mainly local bank loans, exceed its monetary assets, and its total assets exceed its total liabilities. The Australian dollar strengthens. What is the effect of converting Cub's Year 2 statements into U.S. dollars on Bear's consolidated net income and other comprehensive income, respectively?

- [o] Loss; no effect
  > Cub is remeasured, so the exchange effect goes to net income. With more monetary liabilities than monetary assets, a stronger Australian dollar means Cub's net debt costs more U.S. dollars, a loss.
- Gain; no effect
  > The effect does go to net income, but its direction is reversed. A net monetary liability position gains when the local currency weakens and loses when it strengthens.
- No effect; loss
  > This puts the remeasurement loss in OCI. Remeasurement gains and losses go to net income; only translation adjustments go to OCI.
- No effect; gain
  > This translates Cub as if its functional currency were the Australian dollar, which would give a translation gain in OCI on its positive net assets. Cub's functional currency is the U.S. dollar, so it is remeasured instead.

Because Cub's functional currency is the U.S. dollar, its Australian-dollar books are remeasured under the temporal method, and the remeasurement gain or loss goes to net income. Monetary items take the current rate, while equipment and inventory keep their historical rates and are not affected. Cub's monetary liabilities exceed its monetary assets, so when the Australian dollar strengthens, the net liability costs more U.S. dollars to settle, and Cub reports a remeasurement loss. OCI is not affected.

</MultipleChoice>

### Computing the Remeasurement Gain or Loss Directly {/* #computing-the-remeasurement-gain-or-loss-directly */}

<Picture name="ship" />

The remeasurement gain or loss can be found without building the whole balance sheet, because under the temporal method only monetary items are exposed to the rate. Everything else keeps a historical rate and cannot gain or lose. So the gain or loss comes from the **net monetary position** (monetary assets less monetary liabilities), and it is worked out the same way as the check on the translation adjustment: each part of the position is multiplied by the change in rate from the day it arose to year-end. The opening position is exposed for the whole year. Cash flows from operations, received and paid evenly, are exposed from the average rate. A purchase of equipment or inventory takes pesos out of the position at the rate on its date, so it removes that much exposure from then on.

Suppose that in the year after the [example](#example-bear-co-remeasures-panda-industries), Panda begins with its net monetary liability of MXN 2,500,000 (MXN 7,500,000 of monetary liabilities less MXN 5,000,000 of monetary assets) at \$0.055. Its operations add a net MXN 3,000,000 to its monetary items evenly over the year, at an average rate of \$0.052, and in October it pays MXN 1,000,000 for equipment when the peso is worth \$0.051. The year-end rate is \$0.050.

| Source | Calculation | Effect |
| --- | --- | --: |
| Opening net monetary liability | -MXN 2,500,000 × (\$0.050 - \$0.055) | \$12,500 |
| Net inflow from operations | MXN 3,000,000 × (\$0.050 - \$0.052) | (6,000) |
| Equipment bought in October | -MXN 1,000,000 × (\$0.050 - \$0.051) | 1,000 |
| **Remeasurement gain** | | **\$7,500** |

Panda gains on the debt it owed while the peso fell, loses on the pesos it collected during the year, and avoids part of that loss by spending pesos on equipment before the peso fell further.

<MultipleChoice id="MCQ-BAR-00685">

Bear Co.'s French subsidiary, Sloth SARL, keeps its books in euros, but its functional currency is the U.S. dollar. On January 1, Year 2, it has monetary assets of €300,000, monetary liabilities of €800,000, inventory of €250,000, and equipment of €600,000. In Year 2, operations add a net €200,000 to its monetary items, evenly, and nothing else affects them. The euro was worth \$1.20 on January 1, averaged \$1.15 for the year, and was worth \$1.10 on December 31. What amount should Sloth report as the remeasurement gain for Year 2?

- \$30,000
  > This applies the full year's rate change to the ending net monetary liability of €300,000. The opening liability of €500,000 was exposed for the whole year, and the €200,000 added during the year was exposed only from the average rate.
- [o] \$40,000
  > A \$50,000 gain on the opening net monetary liability of €500,000 (× \$0.10), less a \$10,000 loss on the €200,000 added during the year (× \$0.05).
- \$50,000
  > This is only the gain on the opening net monetary liability. The €200,000 added from operations came in at the average rate and lost \$0.05 per euro by year-end.
- \$80,000
  > This treats only the monetary liabilities as exposed (€800,000 × \$0.10). Monetary assets are remeasured at the current rate too, so the exposure is the net monetary position.

Under the temporal method, only monetary items are exposed to rate changes, so the remeasurement gain or loss comes from the net monetary position. Sloth began with a net monetary liability of €800,000 - €300,000 = €500,000, and the euro fell \$0.10, a gain of \$50,000. The €200,000 of net monetary items from operations arrived at the \$1.15 average rate and fell to \$1.10, a loss of \$10,000. The remeasurement gain is \$40,000. The inventory and equipment keep their historical rates and do not affect it.

</MultipleChoice>

### Assets Carried at Current Value {/* #assets-carried-at-current-value */}

<Picture name="scale" />

The temporal method takes its name from timing: each nonmonetary item is remeasured at the rate on the date of the price it is carried at. For an item carried at historical cost, that date is the purchase date. For an item carried at a current price, such as an equity security measured at fair value, it is the balance sheet date, so the item takes the current rate. Suppose Panda had bought shares for MXN 1,000,000 when the peso was worth \$0.060, and their fair value at year-end is MXN 1,200,000. They are remeasured at MXN 1,200,000 × \$0.055 = \$66,000, not at the \$0.060 purchase rate.

The same idea makes lower of cost and net realizable value tricky. The test is applied in the functional currency, the dollar: cost at historical rates is compared with net realizable value at the current rate. A write-down can therefore be needed in dollars when none is needed in pesos, and a write-down in the peso books may have to be reversed in dollars if dollar NRV still exceeds dollar cost. Suppose the inventory in the Panda example, which cost MXN 4,000,000 at \$0.060 (\$240,000), had an NRV of MXN 4,200,000. In pesos there is no write-down. In dollars, NRV is MXN 4,200,000 × \$0.055 = \$231,000, so the inventory is written down by \$9,000 to \$231,000, and the loss goes to remeasured net income.

```drawing
# LCNRV is tested in dollars: no peso loss, but a $9,000 write-down
text: Side-by-side comparison of Panda Industries' inventory lower of cost and net realizable value test in local pesos versus functional U.S. dollars. In pesos, cost (MXN 4,000,000) is below NRV (MXN 4,200,000), so no write-down is recorded in local books. In the functional currency (U.S. dollars), cost at the $0.060 historical rate is $240,000, while NRV at the $0.055 current rate is $231,000, requiring a $9,000 write-down in remeasured net income.
[left 48]
cap Local peso books (MXN millions)
columns h=340
- dark Cost // (MXN) | 4.0
- gray NRV // (MXN) | 4.2
small Cost < NRV in pesos: $0 write-down in local books
[right]
cap Functional currency test ($ thousands)
columns h=340 $
- dark Historical cost // (4.0M x $0.060) | 240
- green Current NRV // (4.2M x $0.055) | 231
small NRV < cost in dollars: write down $9,000 to $231,000 in NI
[phone]
cap Local pesos (no write-down)
columns h=280
- dark Cost (MXN M) | 4.0
- gray NRV (MXN M) | 4.2
cap Functional dollars ($9k write-down)
columns h=280 $
- dark Cost ($k) | 240
- green NRV ($k) | 231
small Cost uses $0.060 historical rate; NRV uses $0.055 current rate
```

<MultipleChoice id="MCQ-BAR-00686">

Bear Co.'s subsidiary Panda Industries keeps its books in Mexican pesos, but its functional currency is the U.S. dollar. At December 31, Year 3, it holds inventory that cost MXN 2,000,000 when the peso was worth \$0.060. The inventory's net realizable value is MXN 2,100,000, and its normal profit would be MXN 210,000. The peso averaged \$0.057 in Year 3 and is worth \$0.055 at year-end. What amount in dollars should Panda report as inventory at December 31, Year 3?

- \$103,950
  > This deducts the normal profit from net realizable value (MXN 1,890,000 × \$0.055), a floor from the old lower of cost or market rule. Inventory measured at the lower of cost and net realizable value is compared with NRV itself, with no margin deducted.
- \$110,000
  > This remeasures the inventory's cost at the current rate, as if it were monetary. Cost is remeasured at the \$0.060 historical rate, and only NRV, a current price, takes the current rate.
- [o] \$115,500
  > Dollar cost of \$120,000 (MXN 2,000,000 × \$0.060) exceeds dollar NRV of \$115,500 (MXN 2,100,000 × \$0.055), so the inventory is written down to NRV.
- \$120,000
  > This compares cost and NRV in pesos, where no write-down is needed. The test is applied in the functional currency, and in dollars NRV is below cost.

The lower of cost and net realizable value test is applied in the functional currency. Cost is remeasured at the historical rate, MXN 2,000,000 × \$0.060 = \$120,000, and NRV, a current price, at the current rate, MXN 2,100,000 × \$0.055 = \$115,500. NRV is lower, so Panda writes the inventory down by \$4,500 in its remeasured statements even though no write-down is needed in pesos. The average rate and the normal profit are not used.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00687">

Bear Co.'s French subsidiary, Sloth SARL, keeps its books in euros, but its functional currency is the U.S. dollar. In Year 1, it bought equity securities for €100,000 when the euro was worth \$1.05. It measures them at fair value, €130,000 at December 31, Year 2, through net income. The euro averaged \$1.15 in Year 2 and was worth \$1.20 at year-end. What amount in dollars should Sloth report for the securities at December 31, Year 2?

- \$105,000
  > This remeasures the securities' cost at the historical rate, the treatment for securities carried at cost. These securities are carried at fair value.
- \$136,500
  > This remeasures the fair value at the historical rate when the securities were bought. A fair value is a current price, so it takes the rate on the date it is measured.
- \$149,500
  > This uses the Year 2 average rate. The average rate is for revenues and most expenses, not for balance sheet amounts.
- [o] \$156,000
  > Securities carried at fair value are remeasured at the current rate, because their carrying amount is a price at the balance sheet date: €130,000 × \$1.20.

Under the temporal method, a nonmonetary item takes the rate on the date of the price it is carried at. Equity securities measured at fair value carry a current price, so they are remeasured at the current rate: €130,000 × \$1.20 = \$156,000. Only securities carried at cost keep their historical rate. Changes in that dollar amount, from both the price and the rate, go to remeasured net income.

</MultipleChoice>

---

## Highly Inflationary Economies {/* #highly-inflationary-economies */}

<Picture name="cargo-plane" />

Translation at current rates works only when the functional currency holds its value reasonably well. Suppose a subsidiary bought a building for 10,000,000 local currency units (LCU) when one LCU was worth \$0.10, so the building cost \$1,000,000. After three years of high inflation, the LCU is worth \$0.04. Translated at the current rate, the building would appear at \$400,000, eroded by the currency alone (the "disappearing plant" problem).

So ASC 830 overrides the indicators. The statements of a foreign entity in a **highly inflationary economy** are remeasured as if the functional currency were the reporting currency, using the temporal method, with the remeasurement gain or loss in net income. A highly inflationary economy is one with **cumulative inflation of approximately 100% or more over a three-year period**. The test is cumulative, so compound the annual rates: inflation of 30%, 25%, and 35% adds up to only 90%, but it compounds to 1.30 × 1.25 × 1.35 - 1 = 119%, which is highly inflationary. The 100% figure is a guide rather than a bright line, and the trend matters too. Under remeasurement, the building stays at \$1,000,000, less depreciation at the same historical rate.

<Picture name="forecast-hedge-shield" />

An economy's status can change, and the change is applied prospectively. When an economy becomes highly inflationary, the translated dollar amounts of nonmonetary assets and liabilities at the end of the prior period become their historical basis going forward, and the CTA already in AOCI stays there until a sale or liquidation; the change of method does not release it. When an economy stops being highly inflationary, the dollar amounts of nonmonetary items are converted back into the local currency at the current rate on the date of the change, and those amounts become the new local currency basis for translation.

```drawing
# Highly inflationary test compounds 3-year rates and stops the disappearing plant
text: Two-part visual of ASC 830's highly inflationary economy rule. Left: annual inflation rates of 30%, 25%, and 35% sum to 90% (below 100%), but compound to 1.30 times 1.25 times 1.35 minus 1 equals 119%, triggering highly inflationary status (cumulative roughly 100% or more over 3 years) and forcing temporal remeasurement into the reporting currency. Right: a building bought for 10,000,000 LCU at $0.10 ($1,000,000) would shrink to $400,000 at a $0.04 current rate under translation, whereas temporal remeasurement preserves its $1,000,000 historical dollar cost.
[left 50]
cap 3-year inflation: 30%, 25%, and 35%
columns h=340
- gray Simple sum // (trap) | 90%
- green Compounded // (1.30x1.25x1.35-1) | 119%
small At or above 100% compounded: override indicators and remeasure
[right]
cap Building (10M LCU bought at $0.10; now $0.04)
columns h=340 $
- gray Current rate // ("disappearing") | 400000
- green Temporal // (historical $) | 1000000
small Remeasurement prevents hyperinflation from erasing fixed assets
[phone]
cap 3-year inflation (30%, 25%, 35%)
columns h=280
- gray Simple sum | 90%
- green Compounded | 119%
cap Building (10M LCU: $0.10 to $0.04)
columns h=280 $
- gray Translated | 400000
- green Remeasured | 1000000
small Compounded >= 100% forces temporal remeasurement prospectively
```

<MultipleChoice id="MCQ-BAR-00688">

Polar Inc.'s foreign subsidiary, whose functional currency is its local currency unit (LCU), bought land for LCU 5,000,000 when one LCU was worth \$0.20. Polar translated the subsidiary's statements with the current rate method through December 31, Year 2. Beginning January 1, Year 3, the subsidiary's economy is treated as highly inflationary. Exchange rates were:

| Date | Dollars per LCU |
|---|---:|
| December 31, Year 2 | \$0.12 |
| Weighted average, Year 3 | 0.10 |
| December 31, Year 3 | 0.08 |

What amount should Polar report for the land in its December 31, Year 3, consolidated balance sheet?

- \$400,000
  > This translates the land at the current rate, which is the current rate method. In a highly inflationary economy, the statements are remeasured, and land is a nonmonetary asset that keeps its historical dollar amount.
- \$500,000
  > This uses the Year 3 average rate. Under remeasurement, the average rate is for revenues and most expenses, not for nonmonetary assets.
- [o] \$600,000
  > When the economy became highly inflationary, the land's translated amount at the end of the prior period, LCU 5,000,000 × \$0.12, became its historical basis for remeasurement.
- \$1,000,000
  > This goes back to the rate when the land was bought, as if the change in method were retroactive. The change is applied prospectively, starting from the translated amounts at the end of Year 2.

The statements of a foreign entity in a highly inflationary economy are remeasured as if the reporting currency were its functional currency. When an economy becomes highly inflationary, the change is applied prospectively: the translated amounts of nonmonetary assets and liabilities at the end of the prior period become their historical basis. The land was translated at \$600,000 at December 31, Year 2, and as a nonmonetary asset it stays at \$600,000. The CTA already in AOCI stays there until the subsidiary is sold or liquidated.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00689">

Bear Co. owns a foreign subsidiary whose functional currency, judged from the economic indicators, is its local currency. Annual inflation in the subsidiary's country was 25% in Year 1, 30% in Year 2, and 30% in Year 3. How should Bear convert the subsidiary's Year 4 financial statements into U.S. dollars?

- Translate them, with the translation adjustment in OCI
  > This follows the indicators, which is right only if the economy is not highly inflationary. Adding the three annual rates gives 85%, but inflation compounds: 1.25 × 1.30 × 1.30 - 1 = 111%.
- [o] Remeasure them, with the remeasurement gain or loss in net income
  > Cumulative inflation over the three years is 1.25 × 1.30 × 1.30 - 1 = 111%, so the economy is highly inflationary, and the statements are remeasured as if the dollar were the functional currency.
- Remeasure them, with the remeasurement gain or loss in OCI
  > Remeasurement is the right method, but its gain or loss goes to net income. Only translation adjustments go to OCI.
- Restate them for general inflation, then translate at the current rate
  > Restating for inflation before translating is the IFRS approach to hyperinflation. U.S. GAAP does not restate; it remeasures the statements into the reporting currency.

A highly inflationary economy is one with cumulative inflation of approximately 100% or more over a three-year period, and the test compounds the annual rates: 1.25 × 1.30 × 1.30 = 2.1125, or cumulative inflation of 111%. The simple sum, 85%, understates it. In a highly inflationary economy, ASC 830 overrides the indicators: the subsidiary's statements are remeasured with the temporal method as if the reporting currency were its functional currency, and the remeasurement gain or loss goes to net income.

</MultipleChoice>

---

## Two Steps: Local to Functional to Reporting Currency {/* #two-steps-local-to-functional-to-reporting-currency */}

Occasionally a subsidiary keeps its books in a local currency that is neither its functional currency nor the parent's reporting currency. Then both methods apply, in order:

| Step | Method | Adjustment goes to |
| --- | --- | --- |
| 1. Local currency to functional currency | Remeasure (temporal) | Net income |
| 2. Functional currency to reporting currency | Translate (current rate) | OCI |

Always remeasure first, then translate: the first step produces the statements the subsidiary would have kept in its functional currency, and the second translates them like any others.

<MultipleChoice id="MCQ-BAR-00690">

Kodiak Asia Pte. Ltd., a Singapore subsidiary of Bear Co., keeps its books in Singapore dollars, but its business is tied to the Japanese market, so its functional currency is the yen. Bear reports in U.S. dollars. How should Bear convert Kodiak Asia's financial statements for consolidation?

- Translate them into yen, then remeasure them into U.S. dollars
  > This reverses the order. The first step must produce the statements Kodiak Asia would have kept in its functional currency, which takes remeasurement; only then are they translated into the reporting currency.
- [o] Remeasure them into yen, then translate them into U.S. dollars
  > Remeasurement from the local currency into the functional currency comes first, with its gain or loss in net income; translation from the functional currency into dollars follows, with its adjustment in OCI.
- Remeasure them directly into U.S. dollars
  > This treats the U.S. dollar as the functional currency. Kodiak Asia's functional currency is the yen, so the yen statements are translated into dollars, not remeasured.
- Translate them directly into U.S. dollars
  > This treats the Singapore dollar as the functional currency. Books kept in a currency other than the functional currency must first be remeasured into the functional currency.

When a subsidiary keeps its books in a local currency that is neither its functional currency nor the reporting currency, both methods apply, in order. First, the Singapore-dollar books are remeasured into yen under the temporal method, as if Kodiak Asia had kept them in yen, and the remeasurement gain or loss goes to net income. Then the yen statements are translated into U.S. dollars under the current rate method, and the translation adjustment goes to OCI.

</MultipleChoice>

### Example: Cub Entertainment {/* #example-cub-entertainment */}

<Picture name="pl86272-border" />

Cub Entertainment operates in Hong Kong and keeps its books in Hong Kong dollars (HK\$), but its business is tied to the Japanese market, so its functional currency is the yen. Its parent, Bear Co., reports in U.S. dollars. Cub began operations on January 1, Year 1, when it issued common stock for HK\$1,000,000 and bought equipment for HK\$600,000 in cash. During the year it earned cash revenues of HK\$800,000, paid cash expenses of HK\$500,000, and recorded depreciation of HK\$60,000. At December 31 it has cash of HK\$700,000, equipment, net, of HK\$540,000, no liabilities, and retained earnings of HK\$240,000.

| Rate | Yen per HK\$ | U.S. dollars per yen |
| --- | --: | --: |
| January 1 (stock issued, equipment bought) | ¥16.0 | \$0.0080 |
| Weighted average for the year | ¥17.0 | \$0.0075 |
| December 31 | ¥18.0 | \$0.0070 |

**Step 1: Remeasure into yen.** Cash is monetary and gets the current rate. Equipment, depreciation, and common stock get the January 1 rate. Revenues and cash expenses get the average rate.

| Item | HK\$ | Rate | Yen |
| --- | --: | --- | --: |
| Cash | 700,000 | ¥18.0 current | 12,600,000 |
| Equipment, net | 540,000 | ¥16.0 historical | 8,640,000 |
| **Net assets** | **1,240,000** | | **21,240,000** |
| Common stock | 1,000,000 | ¥16.0 historical | 16,000,000 |
| Revenues | 800,000 | ¥17.0 average | 13,600,000 |
| Expenses | (500,000) | ¥17.0 average | (8,500,000) |
| Depreciation | (60,000) | ¥16.0 historical | (960,000) |
| **Income before remeasurement gain** | **240,000** | | **4,140,000** |

<Picture name="currency-option-floor" />

Equity before the remeasurement item is ¥16,000,000 + ¥4,140,000 = ¥20,140,000, which is ¥1,100,000 less than net assets. The difference is a **remeasurement gain of ¥1,100,000** in net income, so Cub's net income in yen is ¥5,240,000. The gain arises because Cub held Hong Kong dollars while they rose against the yen: its HK\$400,000 of cash on January 1 gained ¥2 per HK\$ (¥800,000), and the HK\$300,000 of net cash it added during the year gained ¥1 per HK\$ over the average rate (¥300,000).

**Step 2: Translate into U.S. dollars.** The yen statements are now translated as in the Grizzly example in [Foreign Currency Translation](./foreign-currency-translation.md#example-bear-co-translates-grizzly-ltd): all assets at the current rate, common stock at the historical rate, and net income, including the remeasurement gain, at the average rate.

| Item | Yen | Rate | U.S. dollars |
| --- | --: | --- | --: |
| Net assets | 21,240,000 | \$0.0070 current | \$148,680 |
| Common stock | 16,000,000 | \$0.0080 historical | \$128,000 |
| Retained earnings (Year 1 net income) | 5,240,000 | \$0.0075 average | 39,300 |
| AOCI: translation adjustment | | Plug | (18,620) |
| **Total equity** | **21,240,000** | | **\$148,680** |

Common stock and net income total \$167,300, which is \$18,620 more than net assets, so the translation adjustment is an **\$18,620 loss** in OCI. As a check, the yen fell \$0.0010 against the dollar on the opening net assets of ¥16,000,000 (\$16,000) and \$0.0005 below the average rate on the year's income of ¥5,240,000 (\$2,620).

Cub therefore adds \$39,300 to consolidated net income, including the remeasurement gain of ¥1,100,000 × \$0.0075 = \$8,250, and an \$18,620 loss to OCI, for comprehensive income of \$20,680. The same year's rate movements land in two places: the Hong Kong dollar's rise against the functional currency in net income, and the functional currency's fall against the dollar in OCI.

```drawing
# Two-step conversion: remeasure to yen (NI), then translate to USD (OCI)
text: Two-step conversion flow for Cub Entertainment (local books in Hong Kong dollars, functional currency in Japanese yen, Bear Co. reporting currency in U.S. dollars). Step 1 remeasures HK$ into yen under the temporal method (cash at ¥18 current, equipment and stock at ¥16 historical, revenues and cash expenses at ¥17 average), creating a ¥1,100,000 remeasurement gain in net income (total yen net income ¥5,240,000, net assets ¥21,240,000). Step 2 translates yen into U.S. dollars under the current rate method (net assets at $0.0070 current = $148,680, stock at $0.0080 historical = $128,000, net income at $0.0075 average = $39,300 including $8,250 of the remeasurement gain), creating an -$18,620 CTA loss in OCI and $20,680 comprehensive income.
svg h=400
<rect x="10" y="54" width="370" height="246" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="195" y="106" text-anchor="middle" font-weight="600">Local books (HK$)</text>
<text x="195" y="156" text-anchor="middle" class="ax sm">Net assets: HK$1,240k</text>
<text x="195" y="202" text-anchor="middle" class="ax sm">Pre-gain NI: HK$240k</text>
<text x="195" y="248" text-anchor="middle" class="ax sm">Stock: HK$1,000k</text>
<path d="M394 177H608" stroke="var(--green)" stroke-width="4" fill="none" />
<path d="M590 164L610 177L590 190" stroke="var(--green)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<text x="502" y="124" text-anchor="middle" class="g sm">1. Remeasure</text>
<text x="502" y="156" text-anchor="middle" class="ax sm">(Temporal)</text>
<text x="502" y="222" text-anchor="middle" class="g sm">+¥1,100k gain</text>
<text x="502" y="256" text-anchor="middle" class="ax sm">to Net Income</text>
<rect x="625" y="54" width="390" height="246" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="820" y="106" text-anchor="middle" font-weight="600">Functional (Yen ¥)</text>
<text x="820" y="156" text-anchor="middle" class="ax sm">Net assets: ¥21,240k</text>
<text x="820" y="202" text-anchor="middle" class="g sm">Net income: ¥5,240k</text>
<text x="820" y="248" text-anchor="middle" class="ax sm">(incl. ¥1,100k gain)</text>
<path d="M1029 177H1233" stroke="var(--text)" stroke-width="4" fill="none" />
<path d="M1215 164L1235 177L1215 190" stroke="var(--text)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<text x="1132" y="124" text-anchor="middle" font-weight="600" class="sm">2. Translate</text>
<text x="1132" y="156" text-anchor="middle" class="ax sm">(Current rate)</text>
<text x="1132" y="222" text-anchor="middle" font-weight="600" class="sm">-$18,620 CTA</text>
<text x="1132" y="256" text-anchor="middle" class="ax sm">to OCI</text>
<rect x="1250" y="54" width="420" height="246" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="1460" y="100" text-anchor="middle" font-weight="600">Reporting (USD $)</text>
<text x="1460" y="144" text-anchor="middle" class="ax sm">Net assets: $148,680</text>
<text x="1460" y="186" text-anchor="middle" class="g sm">NI: $39,300 ($8,250 FX)</text>
<text x="1460" y="228" text-anchor="middle" class="ax sm">OCI: -$18,620</text>
<text x="1460" y="270" text-anchor="middle" class="ax sm">Comp. income: $20,680</text>
<text x="840" y="360" text-anchor="middle" class="ax">Order never reverses: always remeasure into functional first, then translate into reporting</text>
[phone]
table Step | Method | Result (Cub Entertainment)
- 1. HK$ to Yen | Remeasure (temporal) | +¥1,100k gain to NI (NI ¥5,240k)
- 2. Yen to USD | Translate (current) | -$18,620 CTA loss to OCI
- (total) Reporting USD | Both steps | NI $39,300; OCI -$18,620; CI $20,680
```

<MultipleChoice id="MCQ-BAR-00691">

Cub Holdings Ltd., a Hong Kong subsidiary of Bear Co., keeps its books in Hong Kong dollars (HK\$), but its functional currency is the Japanese yen. Bear reports in U.S. dollars. Throughout Year 2, Cub's only asset is HK\$500,000 of cash, and it has no liabilities and no other transactions. Exchange rates were:

| Date | Yen per HK\$ | U.S. dollars per yen |
|---|---:|---:|
| January 1, Year 2 | ¥16.0 | \$0.0080 |
| Weighted average, Year 2 | 17.0 | 0.0075 |
| December 31, Year 2 | 18.0 | 0.0070 |

What amounts should Bear report from Cub in its Year 2 consolidated net income and other comprehensive income, respectively?

- \$0; \$1,000 loss
  > This translates the Hong Kong dollars straight into U.S. dollars, as if they were the functional currency. The books must first be remeasured into yen, the functional currency, with that gain in net income.
- \$1,000 loss; \$0
  > This remeasures straight into U.S. dollars, as if the U.S. dollar were the functional currency. With the yen as the functional currency, the yen statements are translated, and that step's adjustment goes to OCI.
- \$7,000 gain; \$8,000 loss
  > This translates the remeasurement gain at the year-end rate. Income, including a remeasurement gain, is translated at the average rate, \$0.0075.
- [o] \$7,500 gain; \$8,500 loss
  > Remeasuring the cash into yen gives a gain of HK\$500,000 × (¥18 - ¥16) = ¥1,000,000, or \$7,500 at the average rate, in net income. Translating the yen statements gives an \$8,500 loss in OCI.

Remeasure first, then translate. In yen, the cash was ¥8,000,000 on January 1 (HK\$500,000 × ¥16) and ¥9,000,000 on December 31 (× ¥18), so the remeasurement gain is ¥1,000,000, reported in net income and translated at the average rate: \$7,500. Translation then compares the yen net assets in dollars: ¥9,000,000 × \$0.0070 = \$63,000 at year-end, against ¥8,000,000 × \$0.0080 = \$64,000 at the start. The \$1,000 decrease equals the \$7,500 of net income plus an \$8,500 translation loss in OCI (\$8,000 on the opening net assets and \$500 on the year's income).

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00692">

Grizzly Trading Ltd., a Hong Kong subsidiary of Bear Co., keeps its books in Hong Kong dollars (HK\$), but its functional currency is the Japanese yen. Bear reports in U.S. dollars. On January 1, Year 1, Grizzly Trading bought equipment for HK\$800,000 and began depreciating it straight-line over 10 years with no salvage value. Exchange rates were:

| Date | Yen per HK\$ | U.S. dollars per yen |
|---|---:|---:|
| January 1, Year 1 | ¥16.0 | \$0.0080 |
| Weighted average, Year 1 | 17.0 | 0.0075 |
| December 31, Year 1 | 18.0 | 0.0070 |

What amount should Bear report for Grizzly Trading's equipment, net, in its December 31, Year 1, consolidated balance sheet?

- [o] \$80,640
  > The HK\$720,000 net carrying amount is remeasured into yen at the historical rate (¥11,520,000), then translated into dollars at the year-end rate of \$0.0070.
- \$86,400
  > This translates the yen amount at the average rate. In the translation step, every asset, including equipment, is translated at the year-end rate.
- \$90,720
  > This remeasures the equipment into yen at the current rate of ¥18.0, as if it were monetary. In the remeasurement step, equipment keeps the ¥16.0 rate from when it was bought.
- \$92,160
  > This keeps the historical rate in the translation step as well. Once the books are in yen, the yen statements are translated with the current rate method, so equipment takes the year-end rate.

Remeasure first, then translate. In the remeasurement into yen, equipment is nonmonetary and keeps its historical rate: HK\$800,000 less HK\$80,000 of Year 1 depreciation is HK\$720,000, and HK\$720,000 × ¥16.0 = ¥11,520,000. In the translation into dollars, all assets are translated at the current rate: ¥11,520,000 × \$0.0070 = \$80,640. The same equipment takes a historical rate in the first step and the current rate in the second.

</MultipleChoice>

---

## Translation in the Consolidation Process {/* #translation-in-the-consolidation-process */}

<Picture name="handover" />

Translation is not a separate report. It is one step in preparing the consolidated statements, and it comes before the eliminations. For each foreign subsidiary, the order is:

1. **Conform** the subsidiary's statements to U.S. GAAP in its own currency, including the acquisition-date fair value adjustments and goodwill.
2. **Remeasure** into the functional currency if the books are kept in another currency, with the gain or loss in net income.
3. **Translate** from the functional currency into the reporting currency if they differ, with the adjustment in OCI.
4. **Combine and eliminate** in dollars: intercompany balances, intercompany sales and profits, and the parent's investment against the subsidiary's equity.
5. **Attribute** net income and OCI between the parent and the NCI.

The eliminations themselves are FAR material (see the FAR [Consolidated Financial Statements](../../far/special-topics-and-transactions/consolidated-financial-statements.md#intercompany-balances-and-transactions) chapter); BAR adds that they work on translated dollar amounts. Suppose Bear Co. carries its 100% investment in Grizzly by the equity method in its own books. In Year 2 it records Grizzly's translated net income (\$97,600), the dividend (\$24,600), and the translation adjustment (a \$26,000 debit to its own OCI), so the investment ends the year at \$672,000, matching Grizzly's translated equity. Shown after closing for simplicity, the elimination removes Grizzly's equity, including its AOCI, against the investment:

```journal
Dec 31, Year 2
Dr. Common Stock (Grizzly)[e] 300,000
Dr. Retained Earnings (Grizzly)[e] 453,000
Cr. AOCI (Grizzly)[e] 81,000
Cr. Investment in Grizzly Ltd.[a] 672,000
```

The CTA survives in consolidated equity once, through Bear Co.'s own AOCI. Two other points matter:

- **Goodwill and fair value adjustments** from acquiring a foreign entity are assets and liabilities of that entity. They are kept in its functional currency and translated at the current rate, so they change with the rate. Suppose goodwill of £100,000 arose when Bear Co. bought Grizzly, when the pound was worth \$1.40. It was first reported at \$140,000; at the end of Year 2 it is reported at £100,000 × \$1.20 = \$120,000. The \$20,000 decline has gone through OCI as part of the translation adjustments since the acquisition (\$5,000 of it in Year 2, as the pound fell from \$1.25 to \$1.20). It is not an impairment loss.
- **Intercompany balances** must agree in dollars before they can be eliminated. A balance denominated in one party's currency is a foreign currency transaction for the other, which records a transaction gain or loss in net income (see the FAR [Foreign Currency Issues](../../far/special-topics-and-transactions/foreign-currency-issues.md) chapter). That gain or loss is not eliminated, because the group really is exposed to the rate. The exception is an intercompany balance of a **long-term investment nature**, one whose settlement is not planned or anticipated in the foreseeable future: its exchange gains and losses go to OCI with the translation adjustment.

<MultipleChoice id="MCQ-BAR-00693">

Bear Co. acquired 100% of Grizzly Ltd., a U.K. subsidiary whose functional currency is the British pound, when the pound was worth \$1.40. The acquisition produced goodwill of £200,000, which has never been impaired. Exchange rates since then were:

| Date | Dollars per pound |
|---|---:|
| December 31, Year 1 | \$1.30 |
| Weighted average, Year 2 | 1.28 |
| December 31, Year 2 | 1.25 |

What amount should Bear report as goodwill in its December 31, Year 2, consolidated balance sheet?

- [o] \$250,000
  > Goodwill from acquiring a foreign entity is an asset of that entity, kept in pounds and translated at the current rate: £200,000 × \$1.25.
- \$256,000
  > This uses the Year 2 average rate. The average rate is for income statement items; assets, including goodwill, are translated at the year-end rate.
- \$260,000
  > This uses the rate at the end of Year 1. Goodwill is translated at the current rate at each balance sheet date, so its dollar amount changed again during Year 2.
- \$280,000
  > This keeps goodwill at the acquisition-date rate, as if it were Bear's own asset. Goodwill from acquiring a foreign entity is kept in that entity's functional currency and translated at the current rate.

Goodwill and fair value adjustments from acquiring a foreign entity are treated as that entity's assets and liabilities, in its functional currency, and translated at the current rate. At December 31, Year 2, goodwill is £200,000 × \$1.25 = \$250,000. The \$30,000 decline from \$280,000 at acquisition has gone through OCI as part of the translation adjustments (\$10,000 of it in Year 2, as the pound fell from \$1.30 to \$1.25). It is not an impairment loss.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00694">

Bear Co.'s U.K. subsidiary, Grizzly Ltd., uses the British pound as its functional currency. Throughout Year 2, Bear has a £1,000,000 loan receivable from Grizzly, payable in pounds, whose repayment is neither planned nor expected in the foreseeable future. On October 1, Bear sells inventory to Grizzly for £200,000, payable in pounds on January 30, Year 3. The pound was worth \$1.30 on January 1, \$1.28 on October 1, and \$1.25 on December 31. What amount of foreign currency loss on the two receivables should Bear report in its Year 2 consolidated net income?

- \$0
  > This eliminates the exchange losses along with the intercompany balances. The group really is exposed to the pound, so a transaction loss on an intercompany balance that will be settled is not eliminated.
- [o] \$6,000
  > Only the trade receivable, which will be settled, produces a transaction loss in net income: £200,000 × (\$1.28 - \$1.25).
- \$10,000
  > This measures the trade receivable's loss from January 1. The receivable arose on October 1, when the pound was worth \$1.28, so its loss is £200,000 × \$0.03.
- \$56,000
  > This also includes the \$50,000 loss on the loan. A loan whose settlement is not planned or anticipated in the foreseeable future is of a long-term investment nature, and its exchange gains and losses go to OCI with the translation adjustment.

Both receivables are foreign currency transactions for Bear, because they are denominated in pounds. A transaction gain or loss on an intercompany balance normally goes to net income and is not eliminated, because the group really is exposed to the rate: the trade receivable loses £200,000 × (\$1.28 - \$1.25) = \$6,000. The exception is a balance of a long-term investment nature: the loan's loss of £1,000,000 × (\$1.30 - \$1.25) = \$50,000 goes to OCI with the translation adjustment. Grizzly, whose functional currency is the pound, has no exchange effect on either balance.

</MultipleChoice>

### Eliminating Intercompany Profit {/* #eliminating-intercompany-profit */}

<Picture name="two-shops" />

When a foreign subsidiary sells inventory to its parent at a profit and the parent still holds the goods at year-end, the unrealized profit must be eliminated in consolidation, as in any consolidation. The foreign currency question is which rate measures it. ASC 830 answers: the exchange rate on the date of the sale or transfer, with reasonable averages or approximations allowed. Later rate changes do not change the amount eliminated, because the profit was earned, and the parent's dollar cost fixed, on that date.

Suppose Grizzly sells goods that cost it £60,000 to Bear Co. for £80,000 on November 1, Year 2, when the pound is worth \$1.21, and Bear still holds them at December 31. Bear recorded the goods at £80,000 × \$1.21 = \$96,800. The profit to eliminate is £20,000 × \$1.21 = \$24,200, not £20,000 at the \$1.20 year-end rate or the \$1.22 average, and the goods are carried in the consolidated balance sheet at \$96,800 - \$24,200 = \$72,600, which is Grizzly's cost of £60,000 at the same rate:

```journal
Dec 31, Year 2
Dr. Cost of Goods Sold[x] 24,200
Cr. Inventory[a] 24,200
```

The same rule applies to a downstream sale from the parent to the subsidiary: the profit eliminated is the profit measured at the rate on the date of the sale.

<MultipleChoice id="MCQ-BAR-00695">

Bear Co.'s wholly owned German subsidiary, Sun Bear GmbH, uses the euro as its functional currency. On October 1, Year 2, when the euro was worth \$1.10, it sold goods that cost €150,000 to Bear for €200,000. By December 31, Year 2, Bear had resold half of the goods to outside customers for \$140,000. The euro averaged \$1.12 in Year 2 and was worth \$1.15 at year-end. What amount of unrealized intercompany profit should Bear eliminate in consolidation at December 31, Year 2?

- [o] \$27,500
  > Half of Sun Bear's €50,000 profit is still in Bear's inventory, and it is measured at the \$1.10 rate on the date of the sale: €25,000 × \$1.10.
- \$28,000
  > This measures the profit at the Year 2 average rate. Intercompany profit is eliminated at the rate on the date of the sale, \$1.10; an average is acceptable only as an approximation of the rates on the sale dates.
- \$28,750
  > This measures the profit at the year-end rate. Later rate changes do not change the profit eliminated, which is fixed at the rate on the date of the sale.
- \$55,000
  > This eliminates the whole profit on the sale. The half that Bear resold to outside customers is realized, so only the profit in the goods Bear still holds is eliminated.

The profit on the intercompany sale is €200,000 - €150,000 = €50,000, and half of it is still in Bear's ending inventory: €25,000. ASC 830 eliminates intercompany profit at the exchange rate on the date of the sale: €25,000 × \$1.10 = \$27,500. The average and year-end rates do not change it, and the \$140,000 Bear received from outside customers does not enter the calculation.

</MultipleChoice>

### A Subsidiary Acquired During the Year {/* #a-subsidiary-acquired-during-the-year */}

<Picture name="self-appraisal" />

When a parent buys a foreign subsidiary partway through a year, the acquisition date becomes the starting point for everything. The subsidiary's identifiable net assets, fair value adjustments, and goodwill are translated at the spot rate on the acquisition date, and that rate becomes the historical rate for the equity eliminated against the parent's investment. Only the subsidiary's income after the acquisition enters consolidated net income, translated at the average rate for that part of the year, and the consolidated CTA for the subsidiary starts at zero on the acquisition date. Rate changes before the parent owned the subsidiary are not part of the group's results.

Suppose Bear Co. acquires 100% of Polar Iberia SA, whose functional currency is the euro, on July 1, Year 1, when its net assets, after fair value adjustments, are €800,000 and the euro is worth \$1.30: \$1,040,000. Polar Iberia earns €120,000 in Year 1, €60,000 of it after July 1, when the euro averages \$1.27, and pays no dividends. At December 31, the euro is worth \$1.25.

| Item | Euros | Rate | Dollars |
| --- | --: | --- | --: |
| Net assets acquired, July 1 | €800,000 | \$1.30 spot | \$1,040,000 |
| Net income after July 1 | 60,000 | \$1.27 average, July to December | 76,200 |
| Translation adjustment | | Plug | (41,200) |
| **Net assets, December 31** | **€860,000** | \$1.25 current | **\$1,075,000** |

The \$41,200 loss in OCI is €800,000 × \$0.05 = \$40,000 on the net assets acquired, plus €60,000 × \$0.02 = \$1,200 on the income earned after the acquisition. The €60,000 earned before July 1 is part of the net assets Bear paid for, not part of consolidated net income.

<MultipleChoice id="MCQ-BAR-00696">

On April 1, Year 2, Grizzly Inc. acquires 100% of Cub Nordic AB, whose functional currency is the Swedish krona (SEK) and whose net assets, after fair value adjustments, are SEK 10,000,000. Of its Year 2 income of SEK 1,200,000, Cub Nordic earns SEK 900,000 after April 1, evenly. It pays no dividends. Exchange rates, in U.S. dollars per krona, were:

| Date or period | Dollars per krona |
|---|---:|
| January 1, Year 2 | \$0.100 |
| April 1, Year 2 | 0.096 |
| Weighted average, April 1 to December 31, Year 2 | 0.094 |
| Weighted average, Year 2 | 0.095 |
| December 31, Year 2 | 0.090 |

What amount should Grizzly report as the translation adjustment from Cub Nordic in its Year 2 consolidated other comprehensive income?

- [o] \$63,600 loss
  > A \$60,000 loss on the SEK 10,000,000 of net assets acquired (× \$0.006 from April 1), plus a \$3,600 loss on the SEK 900,000 earned after the acquisition (× \$0.004 from the April to December average).
- \$64,500 loss
  > This translates the income earned after the acquisition at the full-year average rate. That income arose from April through December, so it takes the average rate for that period, \$0.094.
- \$65,400 loss
  > This applies the full rate change since April 1 to the ending net assets of SEK 10,900,000. The income earned during the year came in at the average rate for April through December, not at the April 1 rate.
- \$103,600 loss
  > This measures the change on the net assets from January 1. Grizzly owned Cub Nordic only from April 1, so the translation adjustment starts from the acquisition-date rate.

The acquisition date is the starting point: the net assets acquired are translated at the April 1 rate of \$0.096, and only income earned after that date enters consolidated results, at the April to December average of \$0.094. At year-end, net assets of SEK 10,900,000 × \$0.090 = \$981,000 compare with \$960,000 of net assets acquired plus \$84,600 of post-acquisition income (SEK 900,000 × \$0.094), or \$1,044,600, so the translation adjustment is a \$63,600 loss. The January 1 rate, the full-year average, and the income earned before April 1 do not enter the calculation.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00697">

On October 1, Year 2, Bear Co. acquires 100% of Kodiak Australia Pty Ltd., whose functional currency is the Australian dollar. Kodiak Australia earns net income of A\$400,000 in Year 2, evenly through the year. Exchange rates, in U.S. dollars per Australian dollar, were:

| Date or period | U.S. dollars per A\$ |
|---|---:|
| Weighted average, Year 2 | \$0.66 |
| October 1, Year 2 | 0.65 |
| Weighted average, October 1 to December 31, Year 2 | 0.64 |
| December 31, Year 2 | 0.62 |

What amount of Kodiak Australia's net income should Bear include in its Year 2 consolidated net income?

- [o] \$64,000
  > The A\$100,000 earned after the acquisition (a quarter of the year's A\$400,000) at the \$0.64 average rate for October through December.
- \$65,000
  > This translates the post-acquisition income at the October 1 spot rate. The acquisition-date rate is for the net assets acquired; income is translated at the rates when it was earned, here the average for October through December.
- \$66,000
  > This translates the post-acquisition income at the full-year average rate. That rate reflects January through September as well, when the income was not Bear's.
- \$264,000
  > This includes the whole year's income at the full-year average rate. Income earned before October 1 is part of the net assets Bear acquired, not part of consolidated net income.

Consolidated net income includes a subsidiary's income only from the acquisition date. Kodiak Australia earned its A\$400,000 evenly, so A\$100,000 of it was earned from October through December. That income is translated at the average rate for those months: A\$100,000 × \$0.64 = \$64,000. The October 1 rate is used for the net assets acquired, not for income, and the December 31 rate is used for the year-end balance sheet.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
| --- | --- |
| Remeasurement (temporal) | Functional currency is the reporting currency. Monetary items at the current rate, nonmonetary at historical; gain or loss to net income |
| Highly inflationary economy | Cumulative inflation of about 100% or more over three years, compounded; remeasure into the reporting currency |
| Two steps | Remeasure the books into the functional currency (net income), then translate into the reporting currency (OCI) |
| Consolidation order | Conform to GAAP, remeasure, translate, then eliminate and attribute |
| Goodwill of a foreign subsidiary | Translated at the current rate when the functional currency is foreign, with the change going to the CTA, not to impairment; remeasured at the historical rate under the temporal method |

---

## Common Traps {/* #common-traps */}

- **Three kinds of exchange effects, two homes.** Transaction gains and losses and remeasurement gains and losses go to net income. Only translation adjustments go to OCI.
- **Temporal method rates.** Cost of goods sold and depreciation follow the historical rates of the inventory and fixed assets, not the average rate.
- **Compounding and order.** Test highly inflationary status on compounded inflation, not the sum of the annual rates. In the two-step case, remeasure first, then translate.

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-BAR-00038 */} Panda Industries' functional currency is the U.S. dollar. At which rate is each of these remeasured: (a) equipment, (b) accounts payable, (c) depreciation expense, (d) sales, (e) prepaid insurance?

2. {/* #PRB-BAR-00039 */} A subsidiary's functional currency, judged from the indicators, is its local currency. Inflation in its country was 20%, 25%, and 40% in the last three years. How are its statements converted into dollars, and where does the adjustment go?

3. {/* #PRB-BAR-00040 */} A staff accountant converting the statements of a subsidiary whose functional currency is the euro translated inventory and equipment at historical rates, cash and payables at the current rate, and reported the balancing figure as a gain in net income. What went wrong?

:::tip[Answers]

1. (a) Historical rate when the equipment was bought. (b) Current rate, because payables are monetary. (c) The historical rate of the related equipment. (d) Average rate. (e) Historical rate when the premium was paid, because a prepaid expense is nonmonetary.

2. Cumulative inflation is 1.20 × 1.25 × 1.40 - 1 = **110%**, so the economy is highly inflationary (the simple sum, 85%, would wrongly suggest otherwise). The statements are **remeasured** as if the dollar were the functional currency, and the remeasurement gain or loss goes to **net income**, whatever the indicators say.

3. The accountant applied the temporal method, which is for a subsidiary whose functional currency is the dollar. With the euro as the functional currency, the statements must be **translated**: all assets and liabilities, including inventory and equipment, at the current rate, income at the average rate, and stock at the historical rate. The balancing figure is a translation adjustment reported in **OCI**, not a gain in net income.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00698">

Panda Industries, a subsidiary of Bear Co., keeps its books in Mexican pesos, but its functional currency is the U.S. dollar. Its Year 2 expenses, other than cost of goods sold, were:

| Expense | Pesos | Rate when paid or bought |
|---|---:|---:|
| Insurance, all from a policy paid in advance on October 1, Year 1 | MXN 600,000 | \$0.060 |
| Depreciation of equipment | 1,000,000 | 0.065 |
| Other operating expenses, paid evenly during Year 2 | 2,000,000 | 0.052 (average) |

The peso was worth \$0.050 at December 31, Year 2. What total amount should Panda report for these expenses in its Year 2 income statement remeasured into dollars?

- \$187,200
  > This uses the average rate for every expense, as translation would. Under remeasurement, insurance and depreciation follow the historical rates of the prepaid insurance and the equipment.
- \$192,000
  > This remeasures depreciation at the average rate. Depreciation follows the historical rate of the equipment, \$0.065.
- \$200,200
  > This remeasures insurance expense at the average rate. The expense uses up a prepaid asset, a nonmonetary item, so it takes the \$0.060 rate when the premium was paid.
- [o] \$205,000
  > Insurance of \$36,000 (at \$0.060) and depreciation of \$65,000 (at \$0.065), at the historical rates of the assets used up, plus other expenses of \$104,000 at the average rate.

Under the temporal method, an expense that uses up a nonmonetary asset takes that asset's historical rate. Insurance expense comes from prepaid insurance paid at \$0.060: MXN 600,000 × \$0.060 = \$36,000. Depreciation follows the equipment's rate: MXN 1,000,000 × \$0.065 = \$65,000. Expenses paid in cash during the year take the average rate: MXN 2,000,000 × \$0.052 = \$104,000. The total is \$205,000, and the year-end rate is not used for any of them.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00699">

Polar Inc.'s foreign subsidiary has its local currency unit (LCU) as its functional currency. While its economy was highly inflationary, its land, bought for LCU 1,500,000 when one LCU was worth \$0.30, was remeasured at \$450,000. The economy stops being highly inflationary on January 1, Year 5, when the LCU is worth \$0.09. The LCU averaged \$0.088 during Year 5 and was worth \$0.085 on December 31. What amount should Polar report for the land in its December 31, Year 5, consolidated balance sheet?

- \$127,500
  > This translates the land's original cost of LCU 1,500,000 at the current rate. When the economy stops being highly inflationary, the land's new local currency basis is its dollar amount converted at the rate on that date, LCU 5,000,000.
- [o] \$425,000
  > The \$450,000 is converted into LCU 5,000,000 at the \$0.09 rate on January 1, Year 5, which becomes the land's basis for translation; at year-end it is translated at the current rate of \$0.085.
- \$440,000
  > This translates the new LCU 5,000,000 basis at the Year 5 average rate. Once the subsidiary is translated again, assets take the year-end rate.
- \$450,000
  > This keeps the land at its historical dollar amount, as remeasurement would. Once the economy stops being highly inflationary, the subsidiary's statements are translated under the current rate method.

When an economy stops being highly inflationary, the dollar amounts of nonmonetary items are converted back into the local currency at the rate on the date of the change, and those amounts become their new local currency basis: \$450,000 ÷ \$0.09 = LCU 5,000,000. From then on, the subsidiary's statements are translated with the current rate method, so at December 31, Year 5, the land is LCU 5,000,000 × \$0.085 = \$425,000. The decrease from \$450,000 is part of the translation adjustment in OCI.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00700">

Cub Alpine AG, a subsidiary of Bear Co., keeps its books in Swiss francs, but its functional currency is the euro. Bear reports in U.S. dollars. Throughout Year 2, Cub Alpine's monetary liabilities, all in francs, exceed its monetary assets, and its total assets exceed its total liabilities. The franc strengthens against the euro, and the euro against the dollar. What is the effect of converting Cub Alpine's statements on Bear's consolidated net income and other comprehensive income, respectively?

- Gain; gain
  > The translation gain is right, but the remeasurement effect is reversed. A net monetary liability in francs costs more euros to settle when the franc strengthens, which is a loss.
- Loss; no effect
  > This remeasures the franc books directly into U.S. dollars, as if the dollar were the functional currency. Cub Alpine's functional currency is the euro, so the euro statements are then translated, and that step goes to OCI.
- [o] Loss; gain
  > Remeasuring the franc books into euros gives a loss in net income on the net monetary liability, and translating the euro statements into dollars gives a gain in OCI on the positive net assets.
- No effect; gain
  > This translates the franc books directly into U.S. dollars, as if the franc were the functional currency. Books kept in a currency other than the functional currency are first remeasured into it, with the gain or loss in net income.

Two steps apply. First, the franc books are remeasured into euros: monetary items take the current rate, so Cub Alpine's net monetary liability in francs costs more euros after the franc strengthens, a remeasurement loss in net income. Then the euro statements are translated into U.S. dollars: all assets and liabilities take the current rate, so the positive net assets are worth more dollars after the euro strengthens, a translation gain in OCI.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00701">

On January 1, Year 1, when the British pound was worth \$1.40, Bear Co. acquired 100% of Grizzly Ltd., whose functional currency is the pound. Grizzly's equipment had a fair value £100,000 above its carrying amount and a remaining life of 10 years with no salvage value. Exchange rates for Year 2, in U.S. dollars per pound, were:

| Rate | Dollars per pound |
|---|---:|
| January 1, Year 2 | \$1.25 |
| Weighted average, Year 2 | 1.22 |
| December 31, Year 2 | 1.20 |

What amount should Bear report as depreciation of the fair value adjustment in its Year 2 consolidated income statement?

- \$12,000
  > This uses the year-end rate. The fair value adjustment itself is translated at the year-end rate in the balance sheet, but its depreciation is an expense, translated at the average rate.
- [o] \$12,200
  > The £10,000 of yearly depreciation (£100,000 ÷ 10) translated at the \$1.22 average rate, like Grizzly's other expenses.
- \$12,500
  > This uses the rate at the start of Year 2. Expenses are translated at the rates when they are recognized, in practice the average rate for the year.
- \$14,000
  > This keeps the acquisition-date rate, as if the adjustment were Bear's own dollar asset. Fair value adjustments from acquiring a foreign entity are that entity's assets, kept in pounds and translated like its other items.

Fair value adjustments from acquiring a foreign entity are treated as that entity's assets and liabilities, in its functional currency. The adjustment is depreciated in pounds, £100,000 ÷ 10 = £10,000 a year, and that expense is translated like Grizzly's other expenses, at the \$1.22 average rate: \$12,200. In the balance sheet, the remaining adjustment of £80,000 is translated at the \$1.20 year-end rate, \$96,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00702">

Bear Co. acquired 100% of Panda Industries, a Mexican subsidiary whose functional currency is the U.S. dollar, when the peso was worth \$0.065. The resulting goodwill of MXN 20,000,000, or \$1,300,000, has never been impaired. The peso was worth \$0.055 on January 1, Year 3, averaged \$0.052 for the year, and was worth \$0.050 on December 31. What amount should Bear report as goodwill in its December 31, Year 3, consolidated balance sheet?

- \$1,000,000
  > This translates goodwill at the current rate, the rule for a subsidiary whose functional currency is a foreign currency. Panda's functional currency is the dollar, so its statements are remeasured, and goodwill is a nonmonetary asset.
- \$1,040,000
  > This uses the Year 3 average rate. The average rate is for revenues and most expenses, not for balance sheet items.
- \$1,100,000
  > This uses the rate at the start of Year 3. Under remeasurement, a nonmonetary asset such as goodwill keeps the historical rate from when it arose.
- [o] \$1,300,000
  > Panda is remeasured with the dollar as its functional currency, so goodwill, a nonmonetary asset, keeps its historical dollar amount.

Goodwill from acquiring a foreign entity follows the method used for that entity. For a subsidiary whose functional currency is a foreign currency, goodwill is kept in that currency and translated at the current rate. Panda's functional currency is the dollar, so its statements are remeasured under the temporal method, and goodwill, like other nonmonetary assets, keeps its historical rate: MXN 20,000,000 × \$0.065 = \$1,300,000, with no exchange effect in any year.

</MultipleChoice>
