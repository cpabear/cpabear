---
uid: bar-foreign-currency-translation
description: "The functional currency, the current rate method, and the cumulative translation adjustment. Free BAR chapter with practice questions."
---

# Foreign Currency Translation

<Picture name="ship" />

When Bear Co. owns a subsidiary in London, the subsidiary keeps its books in pounds. Bear Co. reports in dollars, so before the subsidiary can be consolidated, every amount in its statements has to be restated in dollars. ASC 830, _Foreign Currency Matters_, says how. The method depends on which currency really drives the subsidiary's business, and that judgment decides whether the effect of exchange rate changes lands in net income or in other comprehensive income (OCI). For a company with large foreign operations, it can move reported earnings by millions with no change in how the business performs.

The BAR blueprint tests this topic with two tasks at the **Application** level: "Calculate foreign currency translation adjustments (local currency to functional currency and/or functional currency to reporting currency) to prepare consolidated financial statements." and "Determine the appropriate presentation of foreign currency translation adjustments in the consolidated statement of comprehensive income." Both rest on a third task, at the **Remembering and Understanding** level: "Recall the basic functional currency concepts including the indicators to be considered when determining a subsidiary's functional currency."

<Picture name="globe" />

The chapter starts with the functional currency, which decides whether a subsidiary's statements are translated or remeasured. It then works through translation under the current rate method with one running example, Bear Co.'s U.K. subsidiary Grizzly Ltd., and uses the same numbers to show how the translation adjustment is presented in comprehensive income, how a noncontrolling interest shares in it, and when it is released into net income. It closes with a summary, common traps, and practice questions. Remeasurement under the temporal method, which applies when the functional currency is the parent's currency or the economy is highly inflationary, is covered in [Foreign Currency Remeasurement and Consolidation](./foreign-currency-remeasurement-and-consolidation.md), along with the two-step case in which both methods apply and where these steps fit in the consolidation process. Foreign currency **transactions** (receivables and payables in a foreign currency, and their transaction gains and losses) are FAR material, covered in [Foreign Currency Issues](../../far/special-topics-and-transactions/foreign-currency-issues.md). When a parent must consolidate at all is covered in [Consolidated Financial Statements](./consolidated-financial-statements.md).

---

## Functional Currency {/* #functional-currency */}

<Picture name="three-coin-purses" />

Three currencies can be involved. The **local currency** is the one the subsidiary keeps its books in, usually the currency of the country where it operates. The **functional currency** is the currency of the primary economic environment in which the subsidiary operates: the currency in which it mainly generates and spends cash. The **reporting currency** is the one the consolidated statements are presented in, which for a U.S. parent is the U.S. dollar. The local and functional currencies are usually the same, but not always.

The functional currency decides the method. ASC 830 lists economic indicators that point one way or the other:

| Indicator | Points to the local currency | Points to the parent's currency |
| --- | --- | --- |
| **Cash flows** | Mainly in local currency; do not directly affect the parent's cash flows | Directly affect the parent's cash flows and are readily available for remittance |
| **Sales prices** | Set by local competition and regulation; not responsive to short-term exchange rate changes | Set by worldwide markets; responsive to short-term exchange rate changes |
| **Sales market** | Active local market | Mainly in the parent's country, or priced in the parent's currency |
| **Expenses** | Mainly local labor, materials, and costs | Mainly components obtained from the parent's country |
| **Financing** | Mainly in local currency, serviced by local operations | Mainly from the parent or in the parent's currency, or needs the parent's cash to service |
| **Intercompany transactions** | Few, with little interrelationship with the parent | Many, with extensive interrelationship with the parent |

No single indicator decides the question. When the indicators are mixed, management uses judgment to pick the currency that best reflects the subsidiary's economic results. A subsidiary that is essentially a local business has a local functional currency. One that is an extension of the parent, selling the parent's products and funded by the parent, has the parent's currency as its functional currency. Once chosen, the functional currency is used consistently unless the economic facts change significantly.

There is one override. If the subsidiary operates in a **highly inflationary economy**, its statements are remeasured as if the **reporting currency** were its functional currency, whatever the indicators say. That rule has its own section in [Foreign Currency Remeasurement and Consolidation](./foreign-currency-remeasurement-and-consolidation.md#highly-inflationary-economies).

The functional currency decision determines which method applies:

```mermaid
%% FIG-BAR-00139
graph TD
    A["What is the subsidiary's<br/>functional currency?"] -->|"Its local currency"| C["Translate<br/>current rate method"]
    A -->|"Parent's currency,<br/>or highly inflationary"| D["Remeasure<br/>temporal method"]
    A -->|"A third currency"| E["Remeasure into it,<br/>then translate"]
    C --> G["Translation adjustment<br/>to OCI"]
    D --> H["Remeasurement gain<br/>or loss to net income"]
    E --> I["Gain or loss to net income,<br/>then adjustment to OCI"]
    style C fill:#c2e2ff,stroke:#333
    style D fill:#fef925,stroke:#333
    style E fill:#fef925,stroke:#333
    style G fill:#b4efbf,stroke:#333
    style H fill:#ffd2cc,stroke:#333
    style I fill:#b4efbf,stroke:#333
```

<MultipleChoice id="MCQ-BAR-00655">

Sun Bear GmbH, a German subsidiary of Bear Co., keeps its books in euros. Which of the following facts points to the euro, rather than the U.S. dollar, as Sun Bear's functional currency?

- Its sales prices move with short-term changes in exchange rates
  > Sales prices that respond to short-term exchange rate changes, as in a worldwide market, point to the parent's currency. A local functional currency goes with prices set by local competition and regulation.
- It buys most of its components from Bear Co. in the United States
  > Expenses that are mainly for components from the parent's country point to the parent's currency, and the heavy intercompany activity points the same way.
- [o] Its labor and material costs are incurred mainly in Germany
  > Expenses that are mainly local labor, materials, and other local costs point to the local currency, the euro, as the functional currency.
- Its borrowings come from Bear Co. and are repaid with Bear Co.'s cash
  > Financing that comes from the parent and needs the parent's cash to service points to the parent's currency as the functional currency.

The functional currency is the currency of the primary economic environment in which the subsidiary operates, judged from indicators about its cash flows, sales prices, sales market, expenses, financing, and intercompany transactions. Local costs are the one fact here that marks Sun Bear as a self-contained local business; the other three tie it to Bear Co. and the dollar. No single indicator decides the question, so management weighs them together.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00656">

Polar Canada Ltd., a subsidiary of Bear Co., operates in Canada and keeps its books in Canadian dollars. Bear Co. presents its consolidated financial statements in U.S. dollars. Which of the following describes Polar Canada's functional currency?

- [o] The currency in which it mainly generates and spends cash
  > The functional currency is the currency of the primary economic environment in which the subsidiary operates: the currency in which it mainly generates and spends cash.
- The currency in which it keeps its books
  > That is the local currency. The local and functional currencies are usually the same, but not always: a subsidiary can keep its books in one currency while its business runs in another.
- The currency in which Bear Co. presents its consolidated statements
  > That is the reporting currency. It is the subsidiary's functional currency only when the indicators point to the parent's currency. Separately, a subsidiary in a highly inflationary economy is remeasured as if the reporting currency were its functional currency.
- The currency in which most of its borrowings are denominated
  > Financing is only one of the indicators. No single indicator decides the functional currency; management weighs cash flows, sales prices, the sales market, expenses, financing, and intercompany transactions together.

Up to three currencies are involved. The local currency is the one the subsidiary keeps its books in, the functional currency is the currency of the primary economic environment in which it operates, and the reporting currency is the one the parent presents its consolidated statements in. Polar Canada's functional currency is the currency in which it mainly generates and spends cash, judged from the indicators. That is often, but not necessarily, the Canadian dollar it keeps its books in.

</MultipleChoice>

### Changing the Functional Currency {/* #changing-the-functional-currency */}

<Picture name="opening" />

A subsidiary's functional currency changes only when significant changes in economic facts and circumstances clearly show that it has: a sales office that grows into a self-funded local business, say, or a local business that becomes an extension of the parent. The change is reported prospectively from the date it occurs, and statements for earlier periods are not restated. What happens on that date depends on the direction of the change:

| Change | Nonmonetary assets | Cumulative translation adjustment |
| --- | --- | --- |
| From the local currency to the reporting currency | Their translated amounts at the end of the prior period become their historical basis for remeasurement | Stays in AOCI |
| From the reporting currency to the local currency | Translated at the current rate on the date of the change, with the adjustment reported in OCI | Receives that adjustment |

The first direction works like an economy becoming highly inflationary, described in [Foreign Currency Remeasurement and Consolidation](./foreign-currency-remeasurement-and-consolidation.md#highly-inflationary-economies). The second needs an example. Take Panda Industries, the Mexican subsidiary remeasured with the dollar as its functional currency in that chapter's [example](./foreign-currency-remeasurement-and-consolidation.md#example-bear-co-remeasures-panda-industries). Suppose Panda grows into a self-funded local business, and its functional currency becomes the peso at the start of the next year, when the peso is still worth \$0.055. Its fixed assets of MXN 10,000,000, carried at \$650,000 at the \$0.065 rate when they were bought, are now translated at MXN 10,000,000 × \$0.055 = \$550,000, and its inventory of MXN 4,000,000 moves from \$240,000 (at \$0.060) to \$220,000. The \$120,000 total decrease is a translation adjustment in OCI, the first amount in Panda's CTA, not a remeasurement loss in net income. Panda's monetary items were already at the current rate, so they need no adjustment.

<MultipleChoice id="MCQ-BAR-00657">

On January 1, Year 4, the functional currency of Polar Brasil Ltda., Bear Co.'s wholly owned subsidiary, changes from the U.S. dollar to the Brazilian real (BRL). Its only nonmonetary asset is a building with a carrying amount of BRL 2,000,000, bought when the real was worth \$0.30. The real is worth \$0.20 on January 1, Year 4, and \$0.18 on December 31, Year 4. How should Bear report the effect of the change on the building's dollar amount on January 1, Year 4?

- A \$200,000 loss in net income
  > A loss in net income is how a remeasurement loss is reported. From January 1, Year 4, Polar Brasil is translated, and the adjustment from translating its nonmonetary assets at the current rate on the date of the change goes to OCI.
- A \$200,000 decrease in opening retained earnings
  > This treats the change as a retrospective change in accounting principle. A change in functional currency is reported prospectively, and earlier statements are not restated.
- No adjustment; the building stays at \$600,000
  > Keeping the prior dollar amount is the rule for a change in the other direction, from the local currency to the reporting currency. Once the real is the functional currency, the building is translated at the current rate.
- [o] A \$200,000 loss in OCI
  > Translating the building at the January 1, Year 4, rate gives BRL 2,000,000 × \$0.20 = \$400,000, which is \$200,000 below its remeasured amount of \$600,000, and that adjustment is reported in OCI.

When the functional currency changes from the reporting currency to a foreign currency, the change is reported prospectively. On the date of the change, nonmonetary assets, which remeasurement had carried at historical rates, are translated at the current rate, and the adjustment goes to OCI, where it starts the subsidiary's cumulative translation adjustment. The building was carried at BRL 2,000,000 × \$0.30 = \$600,000 and is now translated at \$0.20, or \$400,000: a \$200,000 loss in OCI. The December 31 rate of \$0.18 affects the building's year-end amount and the Year 4 translation adjustment, not the effect of the change itself.

```drawing
id: FIG-BAR-01375
# The change lets the building's dollars start to move
text: A timeline. A period: Remeasured: fixed at $600,000. A period: Translated: moves. Bought: $0.30 a real. January 1, Year 4: Falls to $400,000, at $0.20. December 31: $0.18.
timeline 0..10
- span gray 0..6 Remeasured: fixed at $600,000
- span green 6..10 Translated: moves
- 0 w=300 Bought ;; $0.30 a real
- 6 w=440 January 1, Year 4 ;; Falls to __$400,000__, at $0.20
- 10 w=340 December 31 ;; $0.18
```

</MultipleChoice>

---

## Translation: The Current Rate Method {/* #translation-the-current-rate-method */}

**Translation** applies when the subsidiary's functional currency is its local currency. The goal is to express the subsidiary's results in dollars while keeping its financial relationships (its margins and ratios) intact, so nearly everything is translated at current or average rates.

| Item | Rate |
| --- | --- |
| All assets and liabilities | Current rate at the balance sheet date |
| Common stock and APIC | Historical rate when issued |
| Retained earnings | Carried forward: beginning balance in dollars, plus translated net income, minus translated dividends |
| Revenues and expenses | Rates when recognized; a weighted-average rate in practice |
| Dividends | Rate on the declaration date |

<Picture name="tilted-scale" />

Because net assets are translated at the current rate while equity is carried at historical rates, the translated balance sheet does not balance on its own. The difference is the **translation adjustment**. It is reported in **other comprehensive income (OCI)** each period and accumulates in **accumulated other comprehensive income (AOCI)**, where it is often called the **cumulative translation adjustment (CTA)**. It does not go to net income while the subsidiary is held, because it is an unrealized effect of rate changes on a long-term investment that will not be turned into cash any time soon.

The direction of the adjustment is intuitive: when the foreign currency weakens against the dollar, the parent's investment in the subsidiary's net assets is worth fewer dollars, and the adjustment is a debit (a loss in OCI). When the foreign currency strengthens, the adjustment is a credit.

```drawing
id: FIG-BAR-00140
# Each item takes the rate of its own time
text: Which exchange rate each item takes, along a line of time. Common stock takes the rate on the day the shares were issued. Revenues and expenses take the average rate of the year. Dividends take the rate on the day they are declared. Assets and liabilities take the rate at year-end.
timeline 0..16
- span green 4..16 Average rate: revenues and expenses
- 0 Shares issued ;; Common stock
- 10 Dividend declared ;; Dividends
- 16 Year-end ;; Assets and liabilities
```

<MultipleChoice id="MCQ-BAR-00658">

Polar Ltd., a U.K. subsidiary of Bear Co., uses the British pound as its functional currency. At January 1, Year 2, Polar's retained earnings were £400,000, translated at \$520,000 in the prior year's statements. During Year 2, Polar earned net income of £150,000 evenly through the year and declared and paid dividends of £40,000. Exchange rates, in U.S. dollars per pound, were:

| Rate | Dollars per pound |
|---|---:|
| January 1, Year 2 | \$1.34 |
| Weighted average, Year 2 | 1.30 |
| Dividend declaration and payment date | 1.28 |
| December 31, Year 2 | 1.25 |

What amount should appear as retained earnings in Polar's translated balance sheet at December 31, Year 2?

- \$637,500
  > This translates the ending retained earnings in pounds (£510,000) at the year-end rate. Retained earnings are carried forward in dollars: the translated opening balance, plus net income at the average rate, less dividends at the declaration-date rate.
- \$656,300
  > This translates net income at the year-end rate. Revenues and expenses are translated at the rates when they were recognized, in practice the weighted-average rate of \$1.30.
- [o] \$663,800
  > The \$520,000 opening balance, plus net income of £150,000 × \$1.30 = \$195,000, less dividends of £40,000 × \$1.28 = \$51,200.
- \$665,000
  > This translates the dividends at the year-end rate. Dividends are translated at the rate on the declaration date, \$1.28.

Under the current rate method, retained earnings are not translated at any single rate. They roll forward in dollars from the prior year's translated balance: \$520,000 + \$195,000 - \$51,200 = \$663,800. Assets and liabilities are translated at the year-end rate of \$1.25, and the difference that results is the translation adjustment in OCI, not a change in retained earnings. The January 1 rate affects the year's translation adjustment but not retained earnings.

```drawing
id: FIG-BAR-01376
# Each year's income joins at the rate of its own year
text: A running total: Carried forward, $520,000; net income, at $1.30, plus $195,000; dividends, at $1.28, minus $51,200; retained earnings, $663,800.
bridge h=360 min=400000 $
- (start) Carried // forward | 520000
- green Net income, // at $1.30 | +195000
- Dividends, // at $1.28 | -51200
- (total) Retained // earnings | 663800
small The columns start at $400,000.
[phone]
table | Amount
- Carried forward | $520,000
- Net income, at $1.30 | 195,000
- Dividends, at $1.28 | (51,200)
- (total) Retained earnings | $663,800
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00659">

Sun Bear GmbH, a subsidiary of Bear Co., uses the euro as its functional currency. For Year 2, it reported revenues of €2,000,000, cost of goods sold of €1,200,000, other operating expenses of €200,000, and depreciation of €300,000 on equipment bought when the euro was worth \$1.40. Revenues and expenses were recognized evenly. Exchange rates were:

| Rate | Dollars per euro |
|---|---:|
| January 1, Year 2 | \$1.10 |
| Weighted average, Year 2 | 1.15 |
| December 31, Year 2 | 1.20 |

What amount should appear as net income in Sun Bear's Year 2 income statement translated into dollars?

- \$270,000
  > This translates depreciation at the equipment's \$1.40 historical rate, as the temporal method would. Under the current rate method, depreciation is translated at the average rate like any other expense.
- \$330,000
  > This translates net income at the January 1 rate. Revenues and expenses are translated at the rates when they were recognized, in practice the weighted-average rate for the year.
- [o] \$345,000
  > Net income of €300,000 (€2,000,000 - €1,200,000 - €200,000 - €300,000), with every revenue and expense, including depreciation, at the \$1.15 average rate.
- \$360,000
  > This translates net income at the year-end rate. The year-end rate is for assets and liabilities; revenues and expenses use the weighted-average rate.

Under the current rate method, revenues and expenses are translated at the rates when they were recognized, and a weighted-average rate stands in for those rates when they occur evenly. That includes cost of goods sold and depreciation: only remeasurement under the temporal method ties them to the historical rates of the related assets. Net income is €300,000 × \$1.15 = \$345,000. The equipment itself is translated at the \$1.20 year-end rate in the balance sheet, and its \$1.40 historical rate is not used.

```drawing
id: FIG-BAR-01377
# Translation does not look back to old rates
text: A table. Cost of goods sold, Translated: Average rate; If remeasured: When the goods were bought. Depreciation, Translated: Average: $1.15; If remeasured: When it was bought: $1.40. Equipment, Translated: Year-end: $1.20; If remeasured: When it was bought: $1.40.
table | Translated | If remeasured
- Cost of goods sold | __Average rate__ | When the goods were bought
- Depreciation | __Average: $1.15__ | When it was bought: $1.40
- Equipment | Year-end: $1.20 | When it was bought: $1.40
[phone]
table Rate for | Translated | Remeasured
- Cost of sales | __Average__ | Goods' own
- Depreciation | __$1.15__ | $1.40
- Equipment | $1.20 | $1.40
```

</MultipleChoice>

### Example: Bear Co. Translates Grizzly Ltd. {/* #example-bear-co-translates-grizzly-ltd */}

Bear Co. owns 100% of Grizzly Ltd., a U.K. subsidiary whose functional currency is the British pound. Rates for Year 2, in U.S. dollars per pound:

| Rate | Dollars per pound |
| --- | --: |
| January 1, Year 2 | \$1.25 |
| December 31, Year 2 | \$1.20 |
| Weighted average, Year 2 | \$1.22 |
| When common stock was issued | \$1.50 |
| When dividends were declared | \$1.23 |

<Picture name="pounds-to-dollars" />

Grizzly's Year 2 figures in pounds: total assets £960,000, total liabilities £400,000, common stock £200,000, beginning retained earnings £300,000, revenues £500,000, expenses £420,000, and dividends declared £20,000. From last year's translation, beginning retained earnings were \$380,000 and beginning AOCI was a debit of \$55,000.

**Step 1: Income statement at the average rate.** Revenues are £500,000 × \$1.22 = \$610,000, and expenses are £420,000 × \$1.22 = \$512,400, so net income is **\$97,600**.

**Step 2: Dividends at the declaration-date rate.** £20,000 × \$1.23 = **\$24,600**.

**Step 3: Retained earnings.** \$380,000 + \$97,600 - \$24,600 = **\$453,000**.

**Step 4: Balance sheet.**

| Account | Pounds | Rate | Dollars |
| --- | --: | --- | --: |
| Total assets | £960,000 | \$1.20 current | \$1,152,000 |
| Total liabilities | £400,000 | \$1.20 current | \$480,000 |
| Common stock | £200,000 | \$1.50 historical | \$300,000 |
| Retained earnings | | From Step 3 | \$453,000 |

**Step 5: Cumulative translation adjustment (the plug).** Net assets in dollars are \$1,152,000 - \$480,000 = \$672,000. Common stock and retained earnings total \$753,000. The AOCI balance must therefore be \$672,000 - \$753,000 = a **debit of \$81,000**.

**Step 6: Translation adjustment for Year 2.** AOCI moved from a \$55,000 debit to an \$81,000 debit, so the Year 2 adjustment in OCI is a **\$26,000 loss**. You can confirm it directly by applying each rate change to the items it affected. Grizzly began the year with net assets of £500,000 (£200,000 of stock plus £300,000 of retained earnings):

| Source | Calculation | Effect |
| --- | --- | --: |
| Beginning net assets | £500,000 × (\$1.20 - \$1.25) | (\$25,000) |
| Net income | £80,000 × (\$1.20 - \$1.22) | (\$1,600) |
| Dividends | -£20,000 × (\$1.20 - \$1.23) | \$600 |
| **Translation adjustment** | | **(\$26,000)** |

The loss makes sense: the pound weakened during the year, so Grizzly's net assets are worth fewer dollars. The dividend line is a small gain because the pounds paid out left the company at \$1.23, before the pound fell to \$1.20.

```drawing
id: FIG-BAR-00141
# Net assets fall $81,000 short of the equity
text: Two bars. Common stock of $300,000 and retained earnings of $453,000 come to $753,000. Net assets at the year-end rate of $1.20 come to $672,000. The $81,000 between them is the cumulative translation adjustment.
stack max=753000 Equity at the older rates: $753,000
- dark 300000 $300,000 ;; Common stock
- gray 453000 $453,000 ;; Retained earnings
stack max=753000 Net assets at $1.20
- gray 672000 $672,000 ;; What Grizzly has
- (hatch) 81000 $81,000 ;; Adjustment
```

<MultipleChoice id="MCQ-BAR-00660">

Bear Co. owns 100% of Kodiak SA, whose functional currency is the euro. Kodiak began Year 2 with net assets of €600,000, earned net income of €90,000 evenly during the year, and declared and paid dividends of €30,000. Its common stock was issued when the euro was worth \$1.30. Exchange rates for Year 2, in U.S. dollars per euro, were:

| Rate | Dollars per euro |
|---|---:|
| January 1, Year 2 | \$1.20 |
| Weighted average, Year 2 | 1.15 |
| Dividend declaration and payment date | 1.14 |
| December 31, Year 2 | 1.10 |

What amount should Bear Co. report as the foreign currency translation loss in other comprehensive income for Year 2?

- \$60,000
  > This is only the loss on Kodiak's opening net assets, €600,000 × (\$1.10 - \$1.20). The year's income and dividends were also translated at rates that differ from the year-end rate.
- [o] \$63,300
  > The \$60,000 loss on opening net assets, plus the loss on income translated at the average rate (€90,000 × \$0.05 = \$4,500), less the gain on dividends paid out at \$1.14 before the euro fell further (€30,000 × \$0.04 = \$1,200).
- \$64,500
  > This leaves out the dividends. The €30,000 left Kodiak at \$1.14, above the year-end rate of \$1.10, which reduces the loss by \$1,200.
- \$66,000
  > This applies the full year's rate change to ending net assets of €660,000. Only the opening net assets were exposed for the whole year; the income came in at the average rate, and the dividends went out at \$1.14.

Under the current rate method, net assets are translated at the year-end rate, income at the average rate, and dividends at the declaration-date rate, and the translation adjustment is the balancing figure, reported in OCI. Ending net assets are €660,000 × \$1.10 = \$726,000, and opening net assets were €600,000 × \$1.20 = \$720,000. The \$6,000 increase equals net income of €90,000 × \$1.15 = \$103,500, less dividends of €30,000 × \$1.14 = \$34,200, plus the translation adjustment, so the adjustment is \$6,000 - \$103,500 + \$34,200 = a \$63,300 loss. The euro weakened during the year, so a loss is what you should expect. The \$1.30 historical rate for common stock does not change the year's adjustment.

```drawing
id: FIG-BAR-01378
# What each group of euros lost by year-end, at $1.10
text: A table. Opening net assets, Euros: €600,000; Came in at: $1.20; Lost: $60,000. Net income, Euros: 90,000; Came in at: 1.15; Lost: 4,500. Dividends, already out, Euros: (30,000); Came in at: 1.14; Lost: (1,200). Translation loss, Lost: $63,300.
table | Euros | Came in at | Lost
- Opening net assets | €600,000 | $1.20 | $60,000
- Net income | 90,000 | 1.15 | 4,500
- Dividends, already out | (30,000) | 1.14 | (1,200)
- (total) Translation loss | | | $63,300
[phone]
table | Euros | Lost
- Opening, at $1.20 | €600,000 | $60,000
- Income, at $1.15 | 90,000 | 4,500
- Dividends, at $1.14 | (30,000) | (1,200)
- (total) Translation loss | | $63,300
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00661">

At December 31, Year 3, Kodiak SA, a wholly owned subsidiary of Bear Co. whose functional currency is the euro, has total assets of €1,500,000 and total liabilities of €700,000. It has common stock of €300,000, issued when the euro was worth \$1.30, and retained earnings of €500,000, carried forward in its translated statements at \$620,000. The euro is worth \$1.10 at year-end and averaged \$1.12 during Year 3. What amount should appear as the cumulative translation adjustment in Kodiak's translated balance sheet?

- \$60,000 debit
  > This translates retained earnings at the year-end rate (€500,000 × \$1.10 = \$550,000). Retained earnings are carried forward in dollars, at \$620,000, not retranslated.
- \$70,000 debit
  > This translates common stock at the year-end rate (€300,000 × \$1.10 = \$330,000). Common stock stays at the \$1.30 historical rate when it was issued.
- \$114,000 debit
  > This translates net assets at the average rate (€800,000 × \$1.12 = \$896,000). Assets and liabilities are translated at the year-end rate; the average rate is for revenues and expenses.
- [o] \$130,000 debit
  > Net assets of €800,000 × \$1.10 = \$880,000, less common stock of \$390,000 and retained earnings of \$620,000, leaves a \$130,000 debit.

The cumulative translation adjustment is the plug that makes the translated balance sheet balance. Net assets are translated at the year-end rate: (€1,500,000 - €700,000) × \$1.10 = \$880,000. Common stock stays at its historical rate, €300,000 × \$1.30 = \$390,000, and retained earnings are carried forward at \$620,000, for a total of \$1,010,000. Equity must equal net assets, so AOCI is \$880,000 - \$1,010,000 = a \$130,000 debit, an accumulated translation loss from the euro's fall since the stock was issued and the earnings were made.

</MultipleChoice>

### Reading and Choosing Exchange Rates {/* #reading-and-choosing-exchange-rates */}

<Picture name="ticker" />

Two details about rates catch candidates who know the method. The first is how a rate is quoted. A **direct quote** states dollars per unit of foreign currency, such as \$1.25 per pound, and you multiply by it. An **indirect quote** states foreign currency per dollar, such as £0.80 per dollar, and you divide by it (£1,000 ÷ 0.80 = \$1,250), which is the same as multiplying by the direct rate, 1 ÷ 0.80 = \$1.25. The direction of a change flips too: a rising direct quote means the foreign currency strengthened, but a rising indirect quote means it weakened, because each dollar buys more of it. Converting indirect quotes to direct ones before you start avoids both mistakes.

The second is the rate for revenues, expenses, gains, and losses. The rule is the rate on the date each item is recognized; a weighted-average rate is only a practical stand-in for many items spread across the period. It does not fit an item recognized on a single date, such as a gain on the sale of land, which takes the rate on that date, or revenue bunched into one season, which needs an average weighted to match its timing. Suppose Grizzly's Year 2 results had also included a £30,000 gain on selling land in March, when the pound was worth \$1.26. The gain would be translated at £30,000 × \$1.26 = \$37,800, not at the \$1.22 average, and translated net income would be \$97,600 + \$37,800 = \$135,400.

<MultipleChoice id="MCQ-BAR-00662">

Polar Holdings Ltd., a U.K. subsidiary of Bear Co. whose functional currency is the British pound, held net assets of £720,000 throughout Year 2. It had no income or expenses, paid no dividends, and issued no stock. Exchange rates were quoted in pounds per U.S. dollar:

| Date | Pounds per dollar |
|---|---:|
| January 1, Year 2 | £0.72 |
| Weighted average, Year 2 | 0.75 |
| December 31, Year 2 | 0.80 |

What effect does translating Polar Holdings' statements have on Bear's Year 2 other comprehensive income?

- \$0
  > Polar Holdings' net assets did not change in pounds, but their dollar value did, because the rate changed. Translating them at the year-end rate captures that change in OCI.
- \$57,600 increase
  > This multiplies the pound amounts by the quotes (£720,000 × 0.80 less £720,000 × 0.72), as if they were dollars per pound. These quotes are pounds per dollar, so you divide by them.
- \$100,000 increase
  > The amount is right, but the direction is reversed. A rise from £0.72 to £0.80 per dollar means each dollar buys more pounds, so the pound weakened and the net assets are worth fewer dollars.
- [o] \$100,000 decrease
  > The net assets were worth £720,000 ÷ 0.72 = \$1,000,000 at the start of the year and £720,000 ÷ 0.80 = \$900,000 at the end, a \$100,000 translation loss in OCI.

With indirect quotes (pounds per dollar), divide the pound amounts by the rate to get dollars. Polar Holdings' net assets translate to £720,000 ÷ 0.72 = \$1,000,000 at January 1 and £720,000 ÷ 0.80 = \$900,000 at December 31. With no income, dividends, or stock issued, the whole \$100,000 decrease is the translation adjustment, a loss in OCI. The pound weakened, which is what a rising indirect quote means. The weighted-average rate is not needed, because there are no revenues or expenses to translate.

```drawing
id: FIG-BAR-01379
# A rising quote in pounds means a falling pound
text: A table. Pounds for one dollar, January 1: £0.72; December 31: £0.80. Dollars for one pound, January 1: $1.39; December 31: $1.25. £720,000 in dollars, January 1: $1,000,000; December 31: $900,000.
table | January 1 | December 31
- Pounds for one dollar | £0.72 | £0.80
- Dollars for one pound | $1.39 | $1.25
- (total) £720,000 in dollars | $1,000,000 | __$900,000__
[phone]
table | January 1 | December 31
- Pounds for $1 | £0.72 | £0.80
- Dollars for £1 | $1.39 | $1.25
- (total) £720,000 | $1,000,000 | __$900,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00663">

Grizzly France SAS, a French subsidiary of Bear Co., uses the euro as its functional currency. For Year 2, it reported revenues of €1,000,000 and expenses of €700,000, both recognized evenly during the year, and a €100,000 gain on the sale of land on October 1, Year 2. Exchange rates for Year 2, in U.S. dollars per euro, were:

| Rate | Dollars per euro |
|---|---:|
| January 1, Year 2 | \$1.20 |
| Weighted average, Year 2 | 1.15 |
| October 1, Year 2 | 1.08 |
| December 31, Year 2 | 1.10 |

What amount should appear as net income in Grizzly France's Year 2 income statement translated into dollars?

- [o] \$453,000
  > Income from operations of €300,000 at the \$1.15 average rate (\$345,000), plus the €100,000 gain at the \$1.08 rate on the date of the sale (\$108,000).
- \$455,000
  > This translates the gain at the year-end rate. The gain was recognized on October 1, so it takes the rate on that date; the year-end rate is for assets and liabilities.
- \$460,000
  > This translates the gain at the weighted-average rate along with everything else. An average stands in for items recognized evenly through the year, not for a gain recognized on a single date.
- \$480,000
  > This translates net income at the January 1 rate. Revenues, expenses, gains, and losses take the rates on the dates they are recognized, not the opening rate.

Revenues, expenses, gains, and losses are translated at the rates on the dates they are recognized. A weighted-average rate is a practical substitute for items spread evenly over the year, so the revenues and expenses take the \$1.15 average: €300,000 × \$1.15 = \$345,000. The gain on the land sale was recognized on one date and takes that date's rate: €100,000 × \$1.08 = \$108,000. Translated net income is \$453,000.

```drawing
id: FIG-BAR-01380
# The land was sold on one day, not all year
text: A timeline. A period: €300,000, evenly over the year: average of $1.15. January 1. October 1: €100,000 gain, at $1.08. December 31.
timeline 0..12
- span gray 0..12 €300,000, evenly over the year: average of $1.15
- 0 January 1
- 9 w=420 __October 1__ ;; €100,000 gain, at $1.08
- 12 December 31
```

</MultipleChoice>

---

## Presenting the Translation Adjustment {/* #presenting-the-translation-adjustment */}

The year's translation adjustment is a component of OCI, and the cumulative amount sits in AOCI within equity. For Grizzly, the Year 2 amounts that flow into Bear Co.'s consolidated statements are:

```statement
Grizzly Ltd.
Contribution to Consolidated Comprehensive Income
Year 2

| Amount
Net income | $97,600
Other comprehensive loss: foreign currency translation adjustment | (26,000)
---
Comprehensive income | $71,600
===
```

```statement
Grizzly Ltd.
Equity in Consolidation
December 31, Year 2

| Amount
Common stock | $300,000
Retained earnings | 453,000
AOCI (translation adjustment) | (81,000)
---
Total | $672,000
===
```

The general OCI rules in the FAR [Statement of Comprehensive Income](../../far/financial-statement-presentation/comprehensive-income.md#presenting-comprehensive-income) chapter apply. The adjustment appears in a single continuous statement of comprehensive income or in a separate statement right after the income statement, never only in the statement of changes in equity, and it is shown net of tax or before tax with the tax effect on its own line. Often there is no tax effect, because a parent that intends to reinvest the subsidiary's earnings indefinitely records no deferred taxes on its investment. The notes roll the CTA forward from its beginning to its ending balance, showing the period's adjustment, the taxes allocated to it, and any amounts reclassified into net income. Gains and losses on a hedge of a net investment in a foreign operation join the CTA and are released with it (see [Derivatives and Hedge Accounting](./derivatives-and-hedge-accounting.md#three-kinds-of-hedges)).

<MultipleChoice id="MCQ-BAR-00664">

Bear Co. reports the following foreign currency items for Year 2:

| Item | Amount |
|---|---:|
| Translation adjustment on its U.K. subsidiary, whose functional currency is the pound | \$50,000 gain |
| Remeasurement gain on its Mexican subsidiary, whose functional currency is the U.S. dollar | 12,000 gain |
| Transaction loss on a payable to a German supplier, denominated in euros | 8,000 loss |

Bear does not plan to reinvest the U.K. subsidiary's earnings indefinitely, so it records deferred taxes at 25% on the translation adjustment. Bear has no other items of other comprehensive income. What amount should Bear report as other comprehensive income for Year 2, net of tax?

- [o] \$37,500
  > The \$50,000 translation gain less the \$12,500 of deferred tax allocated to it. The remeasurement gain and the transaction loss go to net income.
- \$41,500
  > This adds the \$12,000 remeasurement gain and subtracts the \$8,000 transaction loss. Remeasurement and transaction gains and losses are reported in net income; only the translation adjustment goes to OCI.
- \$49,500
  > This adds the \$12,000 remeasurement gain. A subsidiary whose functional currency is the U.S. dollar is remeasured, and its remeasurement gain or loss goes to net income.
- \$50,000
  > This ignores the tax effect. OCI is presented net of tax, or before tax with the tax shown on its own line, so the amount net of tax is \$37,500.

Only translation adjustments go to OCI; remeasurement gains and losses and transaction gains and losses go to net income. The translation gain is reported net of its tax effect (or before tax, with the tax on its own line): \$50,000 - 25% × \$50,000 = \$37,500. Bear's Year 2 net income includes the \$12,000 remeasurement gain and the \$8,000 transaction loss.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00665">

Bear Co. presents a separate income statement. For Year 2, it has a \$45,000 translation loss on its U.K. subsidiary, whose functional currency is the British pound. Which of the following is an acceptable way for Bear to present the translation loss?

- Within other expenses, as a deduction in arriving at net income
  > Reporting the loss in net income is the treatment for remeasurement and transaction gains and losses. A translation adjustment bypasses net income and is reported in other comprehensive income.
- [o] In OCI, in a separate statement right after the income statement
  > When a company presents a separate income statement, its other comprehensive income, including the translation adjustment, appears in a statement of comprehensive income that immediately follows it.
- Only in the statement of changes in stockholders' equity
  > The translation adjustment must appear in a statement of comprehensive income, either a single continuous statement or a separate one after the income statement, never only in the statement of changes in equity.
- Directly in retained earnings, as an adjustment to the opening balance
  > Translation adjustments are not error corrections or accounting changes. They are reported in other comprehensive income each period and accumulate in AOCI, not in retained earnings.

The year's translation adjustment is a component of other comprehensive income, and the cumulative amount sits in AOCI within equity. OCI appears either in a single continuous statement of comprehensive income or in a separate statement immediately after the income statement. Because Bear presents a separate income statement, the loss goes in the statement of comprehensive income that follows it, net of tax or before tax with the tax effect on its own line. It stays out of net income until Bear sells or liquidates the subsidiary.

</MultipleChoice>

### When the Subsidiary Is Not Wholly Owned {/* #when-the-subsidiary-is-not-wholly-owned */}

<Picture name="stake" />

When a noncontrolling interest (NCI) owns part of a foreign subsidiary, it bears its share of the exchange rate effect, so its share of the translation adjustment is attributed to it, just like its share of net income (ASC 830-30-45-17). The consolidated statement of comprehensive income shows, on its face, net income and comprehensive income each split between the parent and the NCI.

Suppose Bear Co. owns 80% of Grizzly instead of 100%, its own operations earn \$500,000 (excluding anything from Grizzly), and there are no intercompany items, goodwill, or fair value adjustments. The NCI's share of Grizzly's net income is 20% × \$97,600 = \$19,520, and its share of the translation loss is 20% × \$26,000 = \$5,200.

```statement
Bear Co. and Subsidiary
Consolidated Statement of Comprehensive Income (Partial)
Year 2

| Amount
Net income | $597,600
Other comprehensive loss: foreign currency translation adjustment | (26,000)
---
Comprehensive income | $571,600
===

Net income attributable to:
  Bear Co. | $578,080
  The NCI | 19,520
Comprehensive income attributable to:
  Bear Co. | $557,280
  The NCI | 14,320
```

The NCI's comprehensive income is \$19,520 - \$5,200 = \$14,320, which is 20% of Grizzly's \$71,600. Bear Co.'s is \$578,080 - \$20,800 = \$557,280. Note that the full \$26,000 appears in consolidated OCI; the split happens only in the attribution lines below comprehensive income.

On the balance sheet, the AOCI line in Bear Co.'s equity holds only Bear Co.'s 80% of the CTA: a debit of \$44,000 at the start of the year, plus its \$20,800 share of the year's loss, for \$64,800 at year-end. The NCI's 20% (a \$16,200 debit) is not in that line. It is part of the NCI balance, which is 20% × \$672,000 = \$134,400.

```drawing
id: FIG-BAR-00142
# Bear's AOCI holds only its own 80%
text: The cumulative translation adjustment, split between Bear Co. and the noncontrolling interest. At the start of the year, Bear's 80% is $44,000 and the others' 20% is $11,000. Year 2's loss adds $20,800 and $5,200. At year-end, Bear's part is $64,800, and the others' is $16,200.
columns h=440 $ stacked
- (legend) green Bear's 80%
- (legend) gray The others' 20%
- Start of Year 2 | 44000 | 11000
- Year 2's loss | 20800 | 5200
- End of Year 2 | 64800 | 16200
```

<MultipleChoice id="MCQ-BAR-00666">

Bear Co. owns 80% of Cub Outfitters Ltd., a U.K. subsidiary whose functional currency is the British pound. For Year 3, Cub's net income translated into dollars is \$250,000, and its translation adjustment is a \$40,000 gain. Bear Co.'s own operations earn net income of \$900,000, excluding anything from Cub. There are no intercompany transactions, goodwill, fair value adjustments, or tax effects. What amount should Bear Co. report as consolidated comprehensive income for Year 3?

- \$1,132,000
  > This is comprehensive income attributable to Bear Co.: \$1,100,000 of net income plus 80% of the \$40,000 gain. Consolidated comprehensive income also includes the NCI's 20% share of Cub's net income and translation gain.
- \$1,150,000
  > This is consolidated net income. Comprehensive income adds other comprehensive income, which includes the translation gain.
- \$1,182,000
  > This includes only Bear Co.'s 80% of the translation gain. The full \$40,000 appears in consolidated OCI; the NCI's \$8,000 share is split off only in the attribution lines below comprehensive income.
- [o] \$1,190,000
  > Consolidated net income of \$1,150,000 (\$900,000 + \$250,000) plus the full \$40,000 translation gain in OCI.

Consolidated statements combine 100% of the subsidiary, so consolidated net income is \$900,000 + \$250,000 = \$1,150,000, and consolidated OCI includes the whole \$40,000 translation gain, for comprehensive income of \$1,190,000. The attribution lines then split it: the NCI gets 20% × (\$250,000 + \$40,000) = \$58,000, and Bear Co. gets \$1,190,000 - \$58,000 = \$1,132,000.

```drawing
id: FIG-BAR-01381
# Put in all of Cub first, and split the total last
text: Bars to compare. Consolidated comprehensive income: $1,190,000: $900,000 (Bear's own), $250,000 (Cub's income) and $40,000 (gain). Who it belongs to: $1,132,000 (Bear) and $58,000 (the other 20%).
stack max=1190000 Consolidated comprehensive income: $1,190,000
- gray 900000 $900,000 ;; Bear's own
- green 250000 $250,000 ;; Cub's income
- green 40000 $40,000 ;; Gain
stack max=1190000 Who it belongs to
- gray 1132000 $1,132,000 ;; Bear
- dark 58000 $58,000 ;; The other 20%
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00667">

On January 1, Year 1, Bear Co. acquired 70% of Bruin AG, whose functional currency is the Swiss franc. Translation adjustments on Bruin's net assets were gains of \$40,000 in Year 1 and \$50,000 in Year 2, and its translated net income for Year 2 was \$200,000. Bear has no other items of other comprehensive income. Ignore income taxes. What amount should Bear report as accumulated other comprehensive income in its December 31, Year 2, consolidated balance sheet?

- \$28,000
  > This is Bear's 70% of the \$40,000 balance at the start of Year 2. Bear's share of the Year 2 translation gain is added to AOCI by year-end.
- \$35,000
  > This is Bear's 70% of the Year 2 translation gain, the other comprehensive income attributable to Bear for the year. The balance sheet reports the amount accumulated since the acquisition.
- [o] \$63,000
  > Bear's 70% of the \$90,000 cumulative translation adjustment. The NCI's 30%, \$27,000, is part of the noncontrolling interest balance.
- \$90,000
  > This puts the whole cumulative translation adjustment in Bear's AOCI. The NCI's share of the translation adjustment is attributed to it and carried in the noncontrolling interest balance, not in the parent's AOCI.

The NCI bears its share of the exchange rate effect, so its share of each year's translation adjustment is attributed to it, just like its share of net income. Consolidated OCI for Year 2 shows the full \$50,000, split between Bear (\$35,000) and the NCI (\$15,000) in the attribution lines. On the balance sheet, the AOCI line in Bear's equity holds only Bear's 70% of the cumulative amount, 70% × \$90,000 = \$63,000, and the NCI's \$27,000 is part of the noncontrolling interest. Bruin's net income does not affect AOCI.

</MultipleChoice>

### Hedging a Net Investment {/* #hedging-a-net-investment */}

<Picture name="forecast-hedge-shield" />

A parent that owns a foreign subsidiary is exposed to the foreign currency through its whole net investment, and it can protect that exposure the way it would protect a receivable: by owing the same currency. If Bear Co. borrows pounds, a fall in the pound shrinks both Grizzly's net assets and the loan in dollars, so the loss on one is offset by a gain on the other.

ASC 815 lets the parent designate a derivative, such as a forward contract to sell the currency, or a **nonderivative** financial instrument, such as a loan payable denominated in the subsidiary's functional currency, as a hedge of its net investment in the foreign operation. The designation needs formal documentation when the hedge begins. Once designated, the hedging instrument's exchange gains and losses go to OCI alongside the translation adjustment, accumulate in the CTA, and are released into net income with it when the subsidiary is sold or liquidated. Without the designation, the loan is an ordinary foreign currency transaction, and its gains and losses go to net income. Either way, the interest on the loan is an expense in net income.

Suppose Bear Co. had borrowed £400,000 on January 1, Year 2, and designated the loan as a hedge of its net investment in Grizzly. As the pound fell from \$1.25 to \$1.20, the loan's dollar amount fell by £400,000 × \$0.05 = \$20,000, a gain:

```journal
Dec 31, Year 2
Dr. Loan Payable[l] 20,000
Cr. OCI: Translation Adjustment[oci] 20,000
```

Bear's OCI from Grizzly for Year 2 becomes the \$26,000 translation loss less the \$20,000 hedge gain, a net loss of \$6,000.

```drawing
id: FIG-BAR-00143
# The loan in pounds wins back most of the loss
text: As the pound falls, Bear Co. loses $26,000 on Grizzly's net assets and gains $20,000 on its loan in pounds. The loss left in OCI is $6,000.
columns h=360 $
- gray Loss on Grizzly's // net assets | 26000
- green Gain on the // loan in pounds | 20000
- dark Loss left // in OCI | 6000
[phone]
columns h=340 $
- gray Grizzly's // loss | 26000
- green Loan's // gain | 20000
- dark Loss left // in OCI | 6000
```

<MultipleChoice id="MCQ-BAR-00668">

On January 1, Year 3, Bear Co. borrows £600,000 and documents the loan as a hedge of its larger net investment in Polar Ltd., a wholly owned subsidiary whose functional currency is the pound. Polar's Year 3 translation adjustment is a \$50,000 loss. The pound was worth \$1.30 on January 1 and \$1.24 on December 31, Year 3, and averaged \$1.27. Ignore income taxes and interest. What amounts should Bear report in its Year 3 consolidated net income and other comprehensive income, respectively, from the loan and the translation of Polar?

- [o] \$0; \$14,000 loss
  > The loan's \$36,000 exchange gain (£600,000 × \$0.06) goes to OCI as a hedge of the net investment and offsets part of the \$50,000 translation loss, leaving a \$14,000 loss.
- \$0; \$32,000 loss
  > This measures the loan's gain from the average rate (£600,000 × \$0.03 = \$18,000). The loan is a monetary liability outstanding from January 1, so its gain runs from the \$1.30 rate when Bear borrowed.
- \$0; \$86,000 loss
  > This treats the loan's exchange effect as a loss. A weaker pound means Bear needs fewer dollars to repay the pounds it owes, which is a gain that offsets the translation loss.
- \$36,000 gain; \$50,000 loss
  > This is the result without the hedge designation, when the loan is an ordinary foreign currency transaction. Because Bear documented the loan as a hedge of its net investment, its exchange gain goes to OCI with the translation adjustment.

A nonderivative financial instrument denominated in the subsidiary's functional currency, such as a loan payable in pounds, can be designated as a hedge of the net investment. Its exchange gains and losses then go to OCI with the translation adjustment rather than to net income. The pound fell \$0.06 while the loan was outstanding, so the loan's dollar amount fell by £600,000 × \$0.06 = \$36,000, a gain. OCI is the \$50,000 translation loss less the \$36,000 hedge gain, a \$14,000 loss, and net income is not affected. The average rate does not enter the calculation.

</MultipleChoice>

### A Foreign Investee Under the Equity Method {/* #a-foreign-investee-under-the-equity-method */}

<Picture name="equal-shares" />

ASC 830 applies to any foreign entity whose results a company reports, not only to consolidated subsidiaries. An investor that accounts for a foreign investee by the equity method first translates (or remeasures) the investee's statements into dollars under the same rules, and only then applies the equity method to the dollar amounts. Its share of the investee's translated net income goes to its own net income, and its share of the investee's translation adjustment goes to its own OCI, with both added to the investment account. Dividends reduce the investment at the dollar amount received.

Suppose Bear Co. owns 30% of Ursa SA, a French company whose functional currency is the euro, and carries the investment at \$600,000 at the start of Year 2. Ursa's translated statements show net income of \$200,000 and a \$50,000 translation loss, and Ursa declares and pays dividends of €100,000 on a day when the euro is worth \$1.12. Bear records its 30% shares of the income (\$60,000) and of the translation loss (\$15,000), and its dividend of €30,000 × \$1.12 = \$33,600:

```journal
Dec 31, Year 2
Dr. Investment in Ursa SA[a] 45,000
Dr. OCI: Translation Adjustment[oci] 15,000
Cr. Equity in Earnings of Ursa SA[r] 60,000
```

```journal
Dr. Cash[a] 33,600
Cr. Investment in Ursa SA[a] 33,600
```

The investment ends Year 2 at \$600,000 + \$45,000 - \$33,600 = \$611,400. The \$15,000 sits in Bear's AOCI until it sells the investment, when it is released as the [release rules below](#releasing-the-cumulative-translation-adjustment) describe.

<MultipleChoice id="MCQ-BAR-00669">

On January 1, Year 2, Polar Inc.'s 25% equity method investment in Bruin Canada Ltd., bought for \$350,000, was carried at \$400,000. Bruin's functional currency is the Canadian dollar, and its translated Year 2 statements show net income of \$120,000 and a \$40,000 translation gain. During Year 2, Bruin paid dividends of CAD 80,000 when the Canadian dollar was worth \$0.75. The year-end rate was \$0.78. What amount should Polar report as its investment in Bruin in its December 31, Year 2, balance sheet?

- \$415,000
  > This leaves out Polar's share of Bruin's translation adjustment. An equity method investor records its share of the investee's OCI, including the translation adjustment, in the investment account and its own OCI.
- [o] \$425,000
  > The \$400,000 opening balance, plus 25% of the \$120,000 net income and 25% of the \$40,000 translation gain, less the \$15,000 dividend received (CAD 20,000 × \$0.75).
- \$440,000
  > This leaves out the dividend. Dividends from an equity method investee are a return of the investment and reduce its carrying amount.
- \$455,000
  > This adds the whole \$40,000 translation gain. Polar owns 25% of Bruin, so it records only its 25% share, \$10,000.

The equity method is applied to the investee's translated statements. Polar records 25% × \$120,000 = \$30,000 of equity in earnings and 25% × \$40,000 = \$10,000 of translation gain in its own OCI, both added to the investment. Its dividend of 25% × CAD 80,000 = CAD 20,000 was received at \$0.75, so it reduces the investment by \$15,000. The investment is \$400,000 + \$30,000 + \$10,000 - \$15,000 = \$425,000. The original cost and the year-end rate do not enter the calculation.

```drawing
id: FIG-BAR-01382
# Polar's investment moves with its share of Bruin's year
text: A running total: January 1, $400,000; income, plus $30,000; translation gain, plus $10,000; dividend, at $0.75, minus $15,000; December 31, $425,000. Polar's 25% share of each.
bridge h=360 min=350000 $
- (start) January 1 | 400000
- gray Income | +30000
- green Translation // gain | +10000
- Dividend, // at $0.75 | -15000
- (total) December 31 | 425000
small Polar's 25% share of each. The columns start at $350,000.
[phone]
table | Amount
- January 1 | $400,000
- Income | 30,000
- Translation gain | 10,000
- Dividend, at $0.75 | (15,000)
- (total) December 31 | $425,000
small Polar's 25% share of each. 
```

</MultipleChoice>

### Translating the Statement of Cash Flows {/* #translating-the-statement-of-cash-flows */}

<Picture name="cash" />

A translated statement of cash flows cannot be built from the changes in the translated balance sheet, because every balance sheet change in dollars mixes real cash flows with the effect of the rate change. ASC 830 instead translates each cash flow at the exchange rate when it occurred, and an appropriately weighted average rate may be used if the result is substantially the same. The effect of exchange rate changes on the cash held in foreign currency is then reported as a separate line in the reconciliation of the change in cash. It is not an operating, investing, or financing activity, because no cash moved.

Suppose Cub Outfitters Ltd., a U.K. subsidiary whose functional currency is the pound, began Year 2 with cash of £100,000 and ended it with £140,000. Operations brought in £60,000 evenly over the year, and it paid £20,000 for equipment when the pound was worth \$1.23. With Grizzly's Year 2 rates (\$1.25 on January 1, a \$1.22 average, and \$1.20 on December 31):

| Cash flow line | Pounds | Rate | Dollars |
| --- | --: | --- | --: |
| Net cash from operating activities | £60,000 | \$1.22 average | \$73,200 |
| Purchase of equipment | (20,000) | \$1.23 when paid | (24,600) |
| Effect of exchange rate changes on cash | | | (5,600) |
| **Net increase in cash** | **£40,000** | | **\$43,000** |
| Cash, January 1 | 100,000 | \$1.25 | 125,000 |
| Cash, December 31 | £140,000 | \$1.20 | \$168,000 |

The \$5,600 is the difference between the \$43,000 change in translated cash and the \$48,600 of translated cash flows. It can be checked the same way as the translation adjustment: the opening cash lost £100,000 × \$0.05 = \$5,000, the operating inflow lost £60,000 × \$0.02 = \$1,200, and the pounds spent on equipment at \$1.23 escaped £20,000 × \$0.03 = \$600 of the fall.

<MultipleChoice id="MCQ-BAR-00670">

Bear Co.'s subsidiary Sun Bear GmbH, whose functional currency is the euro, had cash of €200,000 on January 1 and €300,000 on December 31, Year 2. Its operations provided €150,000 evenly over the year, and it paid €50,000 for equipment when the euro was worth \$1.12. The euro was worth \$1.10 on January 1 and \$1.20 on December 31, and averaged \$1.15. What amount should Sun Bear report as the effect of exchange rate changes on cash in its Year 2 statement of cash flows translated into dollars?

- \$20,000
  > This is only the effect on the opening cash, €200,000 × \$0.10. The euro also rose after the operating cash came in at the average rate, and after the equipment was paid for at \$1.12.
- [o] \$23,500
  > The change in translated cash of \$140,000 (\$360,000 - \$220,000), less operating cash flows of \$172,500 (€150,000 × \$1.15) and plus the \$56,000 paid for equipment (€50,000 × \$1.12).
- \$27,500
  > This leaves out the equipment purchase. The €50,000 left before the euro rose from \$1.12 to \$1.20, which reduces the effect on cash by €50,000 × \$0.08 = \$4,000.
- \$30,000
  > This applies the full year's rate change to the ending cash of €300,000. Only the opening cash was held for the whole year; the year's cash flows came and went at other rates.

Each cash flow is translated at the rate when it occurred, and the effect of exchange rate changes on cash is the balancing line in the reconciliation of the change in cash. Translated cash rose from €200,000 × \$1.10 = \$220,000 to €300,000 × \$1.20 = \$360,000, or \$140,000. The translated cash flows are \$172,500 from operations less \$56,000 for equipment, or \$116,500, so the effect of exchange rate changes is \$140,000 - \$116,500 = \$23,500. As a check: €200,000 × \$0.10 + €150,000 × \$0.05 - €50,000 × \$0.08 = \$20,000 + \$7,500 - \$4,000 = \$23,500.

```drawing
id: FIG-BAR-01383
# The exchange rates explain what the cash flows do not
text: A running total: January 1, at $1.10, $220,000; operations, at $1.15, plus $172,500; equipment, at $1.12, minus $56,000; exchange rates, plus $23,500; December 31, at $1.20, $360,000.
bridge h=360 min=150000 $
- (start) January 1, // at $1.10 | 220000
- gray Operations, // at $1.15 | +172500
- Equipment, // at $1.12 | -56000
- green Exchange // rates | +23500
- (total) December 31, // at $1.20 | 360000
small The columns start at $150,000.
[phone]
table | Amount
- January 1, at $1.10 | $220,000
- Operations, at $1.15 | 172,500
- Equipment, at $1.12 | (56,000)
- Exchange rates | 23,500
- (total) December 31, at $1.20 | $360,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00671">

Kodiak SA, a subsidiary of Bear Co., uses the euro as its functional currency. In Year 2, its cash rose from €100,000 to €500,000, all from €400,000 of operating cash flows received evenly during the year. The euro was worth \$1.20 on January 1 and \$1.10 on December 31, Year 2, and averaged \$1.15. What amount should Kodiak report as net cash provided by operating activities in its Year 2 statement of cash flows translated into dollars?

- \$430,000
  > This is the change in translated cash (\$550,000 - \$120,000), which includes the effect of exchange rate changes. That effect, a \$30,000 decrease, is reported on its own line, not within operating activities.
- \$440,000
  > This translates the operating cash flows at the year-end rate. Cash flows are translated at the rates when they occurred, here the weighted-average rate, because they came in evenly.
- [o] \$460,000
  > The €400,000 of operating cash flows at the \$1.15 average rate, a fair stand-in for the rates on the dates the cash came in evenly during the year.
- \$480,000
  > This translates the operating cash flows at the January 1 rate. Cash flows are translated at the rates when they occurred, not at the opening rate.

Cash flows are translated at the exchange rates in effect when they occurred, and a weighted-average rate may be used when the result is substantially the same, as it is for cash received evenly: €400,000 × \$1.15 = \$460,000. Translated cash rose by €500,000 × \$1.10 - €100,000 × \$1.20 = \$430,000, so the effect of exchange rate changes on cash is a separate \$30,000 decrease in the reconciliation: €100,000 × \$0.10 on the opening cash plus €400,000 × \$0.05 on the year's inflow.

</MultipleChoice>

---

## Releasing the Cumulative Translation Adjustment {/* #releasing-the-cumulative-translation-adjustment */}

<Picture name="marked" />

The CTA stays in AOCI for as long as the parent holds the foreign entity, because until then the exchange rate effect is unrealized. ASC 830-30-40-1 releases it when the investment is **sold** or the foreign entity is **completely or substantially completely liquidated**. The amount attributable to that entity is removed from AOCI and reported in net income as part of the gain or loss on the sale or liquidation, in the same period.

Return to the 100%-owned case. On January 1, Year 3, while the rate is still \$1.20, Bear Co. sells Grizzly for \$700,000 in cash. In consolidation, Grizzly's net assets are carried at \$672,000 and its CTA is the \$81,000 debit. The price exceeds the carrying amount by \$28,000, but the \$81,000 of accumulated translation losses must now be recognized, so the net result is a **loss of \$53,000**:

```journal
Jan 1, Year 3
Dr. Cash[a] 700,000
Dr. Loss on Sale of Grizzly Ltd.[lo] 53,000
Cr. Net Assets of Grizzly Ltd.[a] 672,000
Cr. AOCI (Translation Adjustment)[e] 81,000
```

In Year 3 OCI, the release appears as a **reclassification adjustment** of \$81,000, a positive item that offsets the \$81,000 of translation losses now inside the loss on sale. Without it, the same exchange loss would be counted twice in comprehensive income: once in OCI in the years it arose and again in net income now. The sale's net effect on Year 3 comprehensive income is the \$53,000 loss in net income plus the \$81,000 reclassification, or \$28,000, the excess of the price over the carrying amount.

```drawing
id: FIG-BAR-01534
# The old loss moves from OCI to net income
text: A table of what the exchange rates and the sale did, without Grizzly's own earnings. Before Year 3, OCI had taken $81,000 of translation losses and net income had none. In Year 3, net income takes the $53,000 loss on the sale, and OCI takes back $81,000. In all, net income has the $53,000 loss, OCI is zero, and comprehensive income is a $53,000 loss.
slide: bar/10.6/twice
table The exchange rates and the sale | Before Year 3 | Year 3 | In all
- Net income | $0 | ($53,000) | ($53,000)
- OCI | (81,000) | __81,000__ | 0
- (total) Comprehensive income | ($81,000) | $28,000 | ($53,000)
[phone]
table The rates and the sale | Before | Year 3
- Net income | $0 | ($53,000)
- OCI | (81,000) | __81,000__
- (total) Together | ($81,000) | $28,000
```

The exam point is which events release the CTA:

| Event | CTA released into net income |
| --- | --- |
| Sale of the entire investment | All of it |
| Complete or substantially complete liquidation | All of it |
| Loss of control, even if the parent keeps an interest | All of it |
| Partial sale of a subsidiary, control kept | None; a pro rata share moves to the NCI |
| Partial sale of an equity method investment in a foreign entity | A pro rata share |
| Sale of a business or assets within a foreign entity, short of liquidating it | None |
| Dividends from the subsidiary | None |

<Picture name="unequal-shares" />

The rows on control follow the consolidation rules in [Changes in the Parent's Ownership Interest](./consolidated-financial-statements.md#changes-in-the-parents-ownership-interest). If Bear Co. sold only 20% of Grizzly and kept control, the sale would be an equity transaction with no gain or loss in net income, and none of the CTA would be released. Instead, 20% of the \$81,000 debit, or \$16,200, would be reattributed from Bear Co.'s AOCI to the NCI, with the offset in additional paid-in capital. If Bear Co. sold 60% and kept 40%, it would lose control and deconsolidate Grizzly, and the **entire** \$81,000 would be released into the gain or loss, even though Bear Co. keeps an equity method investment. Suppose it received \$420,000 for the 60%, and the 40% it kept had a fair value of \$280,000. The result would be \$420,000 + \$280,000 - \$672,000 - \$81,000, the same \$53,000 loss as a sale of the whole company for \$700,000.

```drawing
id: FIG-BAR-00144
# Selling above the books still brings a loss
text: Two bars of $753,000. What leaves the books is $672,000 of net assets and $81,000 of translation losses that waited in AOCI. What Bear Co. gets is $700,000 of cash, so the loss is $53,000.
stack max=753000 What leaves the books: $753,000
- gray 672000 $672,000 ;; Net assets
- dark 81000 $81,000 ;; Translation losses
stack max=753000 What Bear gets
- gray 700000 $700,000 ;; Cash
- green 53000 $53,000 ;; Loss
```

<MultipleChoice id="MCQ-BAR-00672">

Bear Co. owns 100% of Sun Bear GmbH, whose functional currency is the euro. On July 1, Year 3, it sells 70% of Sun Bear for \$700,000. The 30% it keeps gives it significant influence and has a fair value of \$300,000. Sun Bear's net assets are carried at \$900,000 in consolidation, and Bear's AOCI includes a \$60,000 credit cumulative translation adjustment (CTA) for Sun Bear. What amount of gain should Bear report in its Year 3 net income on the sale?

- \$40,000
  > This subtracts the \$60,000 CTA as if it were a debit balance. A credit CTA is an accumulated translation gain, so releasing it increases the gain on the sale.
- \$100,000
  > This leaves the CTA in AOCI. When Bear loses control of the foreign entity, the entire CTA is released into net income as part of the gain.
- \$142,000
  > This releases only 70% of the CTA, as for a partial sale of an equity method investment. Losing control of a subsidiary releases all of it, even though Bear keeps an equity method interest.
- [o] \$160,000
  > The \$700,000 received plus the \$300,000 fair value of the retained interest, less the \$900,000 carrying amount, plus the entire \$60,000 credit CTA released from AOCI.

Selling 70% takes Bear from control to significant influence, so it deconsolidates Sun Bear, remeasures the retained interest to fair value, and releases the entire CTA into the gain: \$700,000 + \$300,000 - \$900,000 + \$60,000 = \$160,000. Year 3 OCI shows a \$60,000 reclassification adjustment, so the accumulated translation gain is not counted twice in comprehensive income.

```journal
Jul 1, Year 3
Dr. Cash[a] 700,000
Dr. Investment in Sun Bear GmbH[a] 300,000
Dr. AOCI (Translation Adjustment)[e] 60,000
Cr. Net Assets of Sun Bear GmbH[a] 900,000
Cr. Gain on Sale of Sun Bear GmbH[g] 160,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00673">

On October 1, Year 3, Grizzly Inc. sells half of its 40% investment in Kodiak SA, whose functional currency is the euro, for \$450,000 and keeps significant influence with the other 20%. The investment was carried at \$800,000 under the equity method, and Grizzly's AOCI included a \$60,000 credit translation adjustment from it. What amount of gain should Grizzly report in its Year 3 net income on the sale?

- \$20,000
  > This subtracts the released translation adjustment as if it were a loss. A credit balance is an accumulated translation gain, so releasing half of it adds \$30,000 to the gain.
- \$50,000
  > This releases none of the translation adjustment. A partial sale of an equity method investment in a foreign entity releases a pro rata share of the related amount into net income.
- [o] \$80,000
  > The \$450,000 price less half the carrying amount (\$400,000), plus half of the \$60,000 credit translation adjustment (\$30,000) released into net income.
- \$110,000
  > This releases the entire translation adjustment. Grizzly sold half of its investment and keeps significant influence, so only a pro rata half is released; the rest stays in AOCI.

For an equity method investment in a foreign entity, a partial sale releases a pro rata share of the related translation adjustment into net income. Grizzly sold half of its shares, so it removes half of the carrying amount (\$400,000) and releases half of the \$60,000 (\$30,000): \$450,000 - \$400,000 + \$30,000 = \$80,000. The remaining \$400,000 investment and \$30,000 of translation adjustment stay on the books under the equity method. A subsidiary is different: a partial sale that keeps control releases none of the CTA, and a loss of control releases all of it.

```journal
Oct 1, Year 3
Dr. Cash[a] 450,000
Dr. AOCI (Translation Adjustment)[e] 30,000
Cr. Investment in Kodiak SA[a] 400,000
Cr. Gain on Sale of Investment[g] 80,000
```

```drawing
id: FIG-BAR-01384
# How much of the adjustment a partial sale releases
text: A table. Half of an equity method stake: Half: $30,000. Part of a subsidiary, control kept: None. Part of a subsidiary, control lost: All.
table What is sold | To net income
- Half of an equity method stake | __Half: $30,000__
- Part of a subsidiary, control kept | None
- Part of a subsidiary, control lost | All
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
| --- | --- |
| Functional currency | The currency of the primary economic environment, judged from cash flows, sales prices, sales market, expenses, financing, and intercompany transactions |
| Translation (current rate) | Functional currency is the local currency. Assets and liabilities at the current rate, income at the average rate, stock at the historical rate, retained earnings carried forward |
| Translation adjustment | The plug; reported in OCI each period and accumulated in AOCI as the CTA |
| Presentation | Comprehensive income and its attribution to the parent and the NCI on the face; net of tax, or before tax with the tax shown |
| Noncontrolling interest | Its share of the translation adjustment is attributed to it and carried in the NCI balance |
| Release of the CTA | Into net income as part of the gain or loss on a sale, loss of control, or complete or substantially complete liquidation; shown in OCI as a reclassification adjustment |
| Partial sale, control kept | No release; a pro rata share of the CTA moves to the NCI |

---

## Common Traps {/* #common-traps */}

- **Three kinds of exchange effects, two homes.** Transaction gains and losses and remeasurement gains and losses go to net income. Only translation adjustments go to OCI.
- **Equity rates.** Common stock stays at the historical rate, retained earnings are carried forward, and dividends use the declaration-date rate. Translating all of equity at the current rate makes the CTA disappear, a sure sign of an error.
- **NCI.** The full translation adjustment appears in consolidated OCI, but the NCI's share is attributed to it and kept out of the parent's AOCI.
- **Release of the CTA.** Nothing is released on a partial sale that keeps control; everything is released on a loss of control, even if an equity method interest remains.

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-BAR-00033 */} Sloth SARL, a French subsidiary of Bear Co., buys nearly all of its inventory from Bear Co., sells mainly to U.S. customers at dollar prices that follow world markets, and is financed by Bear Co. It keeps its books in euros. Which method converts its statements into dollars, and where does the resulting adjustment go?

2. {/* #PRB-BAR-00034 */} Sun Bear GmbH's functional currency is the euro. It began the year with net assets of €400,000, earned net income of €50,000, and paid no dividends. The rate was \$1.10 per euro on January 1, \$1.12 on average, and \$1.15 on December 31. Compute the translated net income and the year's translation adjustment, and say where each is reported.

3. {/* #PRB-BAR-00035 */} Bear Co. owns 75% of Kodiak SA, whose functional currency is the euro. This year Kodiak's translated net income is \$200,000 and its translation adjustment is a \$40,000 loss. Bear Co.'s own operations earn \$600,000, and there are no intercompany items. Present consolidated net income, comprehensive income, and the amounts attributable to Bear Co. and to the NCI.

4. {/* #PRB-BAR-00036 */} Bear Co. sells all of Polar GmbH, a wholly owned German subsidiary, for \$480,000. In consolidation, Polar's net assets are carried at \$500,000, and its CTA is a \$30,000 credit. What gain or loss does Bear Co. report, and what appears in OCI for the year of the sale?

5. {/* #PRB-BAR-00037 */} Using the facts in question 4, how much of the CTA is recognized in net income if, instead of selling all of Polar, Bear Co. (a) sells 30% and keeps control, or (b) sells 60% and keeps a 40% interest that gives it significant influence?

:::tip[Answers]

1. **Remeasurement** under the temporal method, with the gain or loss in **net income**. The indicators (sales market and prices, expenses, financing, and heavy intercompany activity) all point to the U.S. dollar as the functional currency, so the euro books are remeasured as if they had been kept in dollars.

2. Translated net income is €50,000 × \$1.12 = **\$56,000**, in net income. The translation adjustment is a **\$21,500 gain** in OCI: €400,000 × (\$1.15 - \$1.10) = \$20,000 on opening net assets, plus €50,000 × (\$1.15 - \$1.12) = \$1,500 on the year's income. As a check, ending net assets of €450,000 × \$1.15 = \$517,500, less opening net assets of €400,000 × \$1.10 = \$440,000, less net income of \$56,000, leaves \$21,500. The euro strengthened, so the adjustment is a gain.

3. Consolidated net income is \$600,000 + \$200,000 = **\$800,000**, OCI is a **(\$40,000)** translation loss, and comprehensive income is **\$760,000**. The NCI's share of net income is 25% × \$200,000 = \$50,000, so net income attributable to Bear Co. is \$750,000. The NCI's comprehensive income is \$50,000 - \$10,000 = **\$40,000**, and Bear Co.'s is \$750,000 - \$30,000 = **\$720,000**.

4. A **gain of \$10,000**: the price is \$20,000 less than the carrying amount, but the \$30,000 CTA credit is released into the result (\$480,000 - \$500,000 + \$30,000). OCI for the year includes a **(\$30,000)** reclassification adjustment, so the accumulated gain is not counted twice in comprehensive income.

5. (a) **None.** Selling shares while keeping control is an equity transaction. 30% of the credit, \$9,000, is reattributed from Bear Co.'s AOCI to the NCI, with the offset in APIC. (b) **All \$30,000.** Bear Co. loses control and deconsolidates Polar, so the entire CTA is released into the gain or loss, even though it keeps an equity method investment.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00674">

Grizzly Canada Ltd., a subsidiary of Bear Co., keeps its books in Canadian dollars, and its sales market, prices, costs, and financing are all local. Its monetary liabilities exceed its monetary assets, but its total assets exceed its total liabilities. During Year 2, the Canadian dollar weakens against the U.S. dollar. What is the effect of converting Grizzly Canada's Year 2 statements into U.S. dollars on Bear's consolidated net income and other comprehensive income, respectively?

- Gain; loss
  > This reports a remeasurement gain on the net monetary liabilities as well as a translation loss. Only one method applies: with the Canadian dollar as the functional currency, the statements are translated, and the exchange effect stays out of net income.
- Gain; no effect
  > This remeasures the statements, as if the U.S. dollar were the functional currency. The local sales market, prices, costs, and financing all point to the Canadian dollar, so the statements are translated.
- No effect; gain
  > This measures the exposure by the net monetary liabilities, as remeasurement does. Translation applies the current rate to all assets and liabilities, so the exposure is the positive net assets, and a weaker Canadian dollar reduces their value in U.S. dollars.
- [o] No effect; loss
  > The indicators make the Canadian dollar the functional currency, so the statements are translated, and the fall in the U.S. dollar value of Grizzly Canada's positive net assets is a translation loss in OCI.

The functional currency decides the method. Grizzly Canada's sales market, sales prices, costs, and financing are all local, so its functional currency is the Canadian dollar, and its statements are translated under the current rate method. Translation puts every asset and liability at the current rate, so the exposure is the net assets, not the net monetary position. With positive net assets and a weakening Canadian dollar, the translation adjustment is a loss, reported in OCI, and net income is not affected.

```drawing
id: FIG-BAR-01385
# What the weaker Canadian dollar hits depends on the method
text: A table. What is exposed, Translated: All the net assets; If remeasured: Money owed, net. The Canadian dollar falls, Translated: Loss; If remeasured: Gain. Reported in, Translated: OCI; If remeasured: Net income.
table | Translated | If remeasured
- What is exposed | All the net assets | Money owed, net
- The Canadian dollar falls | __Loss__ | Gain
- Reported in | __OCI__ | Net income
[phone]
table | Translated | Remeasured
- Exposed | Net assets | Net debt
- A falling rate | __Loss__ | Gain
- Goes to | __OCI__ | Net income
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00675">

Polar Nederland BV, a wholly owned subsidiary of Bear Co., uses the euro as its functional currency. It began Year 3 with net assets of €500,000, including common stock issued when the euro was worth \$1.30. During Year 3, it earned net income of €80,000 evenly, paid no dividends, and issued common stock for €100,000 on April 1, when the euro was worth \$1.12. Exchange rates were:

| Rate | Dollars per euro |
|---|---:|
| January 1, Year 3 | \$1.10 |
| Weighted average, Year 3 | 1.14 |
| December 31, Year 3 | 1.20 |

What amount should Bear report as the Year 3 translation adjustment from Polar Nederland in other comprehensive income?

- \$54,800 gain
  > This leaves out the stock issued on April 1. The €100,000 came in at \$1.12 and was worth \$1.20 a euro by year-end, which adds €100,000 × \$0.08 = \$8,000 to the gain.
- \$58,000 gain
  > This translates net income at the year-end rate, so the income adds nothing to the adjustment. Income is translated at the \$1.14 average rate, and the euro's rise to \$1.20 adds €80,000 × \$0.06 = \$4,800.
- [o] \$62,800 gain
  > The \$50,000 gain on opening net assets (€500,000 × \$0.10), plus \$4,800 on the income (€80,000 × \$0.06) and \$8,000 on the new stock (€100,000 × \$0.08).
- \$68,000 gain
  > This applies the full year's rate change to ending net assets of €680,000. The income and the new stock came in during the year, at \$1.14 and \$1.12, so they were exposed only to the rise from those rates.

Ending net assets are €680,000 × \$1.20 = \$816,000. Opening net assets were €500,000 × \$1.10 = \$550,000, net income adds €80,000 × \$1.14 = \$91,200, and the new stock, translated at the historical rate when it was issued, adds €100,000 × \$1.12 = \$112,000, for \$753,200. The translation adjustment is the \$62,800 difference, a gain because the euro strengthened. The \$1.30 rate for the original stock affects the balance sheet's equity accounts but not the year's adjustment.

```drawing
id: FIG-BAR-01386
# New stock explains part of the growth, and the rate the rest
text: A running total: January 1, at $1.10, $550,000; income, at $1.14, plus $91,200; new stock, at $1.12, plus $112,000; translation gain, plus $62,800; december 31, at $1.20, $816,000.
bridge h=360 min=400000 $
- (start) January 1, // at $1.10 | 550000
- gray Income, // at $1.14 | +91200
- gray New stock, // at $1.12 | +112000
- green Translation // gain | +62800
- (total) December 31, // at $1.20 | 816000
small The columns start at $400,000.
[phone]
table | Amount
- January 1, at $1.10 | $550,000
- Income, at $1.14 | 91,200
- New stock, at $1.12 | 112,000
- Translation gain | 62,800
- (total) December 31, at $1.20 | $816,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00676">

Grizzly Benelux BV, a wholly owned subsidiary of Bear Co., uses the euro as its functional currency. Its net assets rose from €900,000 to €1,000,000 in Year 2: it earned net income of €150,000 evenly and paid dividends of €50,000 when the euro was worth \$1.12. The euro was worth \$1.10 on January 1 and \$1.15 on December 31, Year 2, and averaged \$1.13. Ignore income taxes. What amount of comprehensive income from Grizzly Benelux should Bear include in its Year 2 consolidated statements?

- \$160,000
  > This is the change in Grizzly Benelux's translated net assets (\$1,150,000 - \$990,000), which is reduced by the dividends. Dividends are distributions to the owner, not a reduction of comprehensive income.
- \$169,500
  > This is net income alone (€150,000 × \$1.13). Comprehensive income also includes the translation adjustment reported in OCI.
- [o] \$216,000
  > Net income of \$169,500 plus a translation gain of \$46,500 in OCI.
- \$217,500
  > This leaves the dividends out of the translation adjustment. The €50,000 left at \$1.12, before the euro rose to \$1.15, so they reduce the gain by €50,000 × \$0.03 = \$1,500.

Comprehensive income is net income plus OCI. Net income is translated at the average rate: €150,000 × \$1.13 = \$169,500. The translation adjustment is the plug that reconciles the change in translated net assets: ending net assets of €1,000,000 × \$1.15 = \$1,150,000, less opening net assets of €900,000 × \$1.10 = \$990,000, less net income of \$169,500, plus dividends of €50,000 × \$1.12 = \$56,000, gives a \$46,500 gain. Comprehensive income is \$169,500 + \$46,500 = \$216,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00677">

Bear Co. bought 80% of Cub Outfitters Ltd., whose functional currency is the British pound, with no fair value adjustments or goodwill. At December 31, Year 4, Cub's net assets of £800,000 consist of common stock of £300,000, issued when the pound was worth \$1.40, and retained earnings of £500,000, carried forward in its translated statements at \$650,000. The pound is worth \$1.25 at year-end and averaged \$1.28. What amount should Bear report as the noncontrolling interest in its December 31, Year 4, consolidated balance sheet?

- [o] \$200,000
  > 20% of Cub's translated net assets of £800,000 × \$1.25 = \$1,000,000, which include the NCI's share of the translation adjustment.
- \$204,800
  > This translates the net assets at the Year 4 average rate. Assets and liabilities are translated at the year-end rate, and the average rate is for income.
- \$214,000
  > This is 20% of Cub's common stock and retained earnings (\$420,000 + \$650,000) without its \$70,000 debit translation adjustment. The NCI's share of the translation adjustment is part of the NCI balance.
- \$224,000
  > This translates the net assets at the \$1.40 historical rate of the common stock. Under the current rate method, net assets take the year-end rate.

The NCI's share of the translation adjustment is attributed to it and carried in the NCI balance, so the NCI equals 20% of Cub's translated equity, which equals its translated net assets: 20% × £800,000 × \$1.25 = \$200,000. Cub's translated equity is common stock of £300,000 × \$1.40 = \$420,000, retained earnings of \$650,000, and a translation adjustment of \$1,000,000 - \$1,070,000 = a \$70,000 debit. The NCI's 20% of that debit, \$14,000, is in the NCI balance; Bear's 80%, \$56,000, is in Bear's AOCI.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00678">

On December 31, Year 3, Bear Co. sells its wholly owned subsidiary Grizzly Deutschland GmbH, whose functional currency is the euro, for \$900,000, when its net assets are carried at \$870,000. Bear's AOCI included a \$50,000 credit cumulative translation adjustment for the subsidiary at January 1, Year 3, and the Year 3 translation adjustment is a \$10,000 gain. Ignore income taxes. What net amount should Bear report in its Year 3 other comprehensive income (loss) for Grizzly Deutschland's translation adjustments?

- (\$60,000)
  > This reports only the reclassification adjustment. Year 3 OCI also includes the \$10,000 translation gain that arose during the year, before the sale.
- [o] (\$50,000)
  > The \$10,000 translation gain for Year 3, less the \$60,000 reclassification adjustment for the whole CTA released into the gain on the sale.
- (\$40,000)
  > This reclassifies only the \$50,000 opening balance. The CTA released on the sale is the whole balance on that date, including the \$10,000 that arose in Year 3.
- \$10,000
  > This leaves out the reclassification adjustment. The \$60,000 CTA is released into net income as part of the gain on the sale, so OCI shows it as a reclassification, or the same gain would be counted twice in comprehensive income.

On the sale of the entire investment, the whole CTA, \$50,000 + \$10,000 = \$60,000, is removed from AOCI and reported in net income as part of the gain on the sale: \$900,000 - \$870,000 + \$60,000 = \$90,000. Year 3 OCI shows the year's \$10,000 translation gain and a \$60,000 reclassification adjustment, a net \$50,000 decrease, so that the gain recognized in OCI in earlier years and in Year 3 is not counted again in comprehensive income when it moves into net income.

```drawing
id: FIG-BAR-01387
# The sale empties AOCI, this year's gain included
text: A T account of AOCI: translation adjustment: credit side, January 1, $50,000; credit side, Gain in Year 3, $10,000; debit side, To net income on the sale, $60,000; credit side, December 31, $0. Year 3 OCI: a $10,000 gain less $60,000 is a $50,000 decrease.
tacct AOCI: translation adjustment
- right January 1 | 50,000
- right Gain in Year 3 | 10,000
- left To net income on the sale | 60,000
- right (total) December 31 | 0
small Year 3 OCI: a $10,000 gain less $60,000 is a $50,000 decrease.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00679">

Bear Co. owns 100% of Polar GmbH, a German subsidiary whose functional currency is the euro, and Bear's AOCI includes a cumulative translation adjustment for Polar. Which of the following events requires Bear to release the entire cumulative translation adjustment into net income?

- Polar pays Bear a dividend of half its retained earnings
  > Dividends from the subsidiary release none of the CTA. Bear still holds its whole investment in Polar.
- Polar sells one of its three factories to an outside buyer
  > The sale of a business or assets within a foreign entity, short of liquidating it, releases none of the CTA. Polar continues to operate.
- [o] Polar sells its operations and is substantially liquidated
  > The CTA is released when the investment is sold or the foreign entity is completely or substantially completely liquidated.
- Bear sells 20% of Polar's shares to an investor and keeps control
  > A partial sale that keeps control is an equity transaction. None of the CTA is released; 20% of it is reattributed to the NCI.

The CTA stays in AOCI as long as Bear holds the foreign entity, because until then the exchange effect is unrealized. It is released into net income, in full, when the investment is sold, when control is lost, or when the foreign entity is completely or substantially completely liquidated. Dividends, the sale of part of the entity's assets, and a partial sale of shares that keeps control release none of it.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00680">

On December 31, Year 4, Grizzly Inc. sells its entire 35% investment in Panda Japan KK, whose functional currency is the yen, for \$900,000. The investment is carried at \$820,000 under the equity method. Since Grizzly bought its shares, Panda Japan's translation adjustments have totaled a \$150,000 debit, and Grizzly has recorded its share in its own AOCI. What amount should Grizzly report as gain (loss) on the sale in its Year 4 net income?

- (\$70,000)
  > This releases all of Panda Japan's \$150,000 of translation adjustments. Grizzly recorded only its 35% share, \$52,500, in its AOCI, and only that amount is released.
- [o] \$27,500
  > The \$900,000 price less the \$820,000 carrying amount, less Grizzly's \$52,500 share of the translation losses (35% × \$150,000) released from AOCI.
- \$80,000
  > This leaves Grizzly's share of the translation adjustments in AOCI. When an equity method investment in a foreign entity is sold, the related amount in AOCI is released into the gain or loss.
- \$132,500
  > This adds the released amount, as if it were a credit. A debit balance is an accumulated translation loss, so releasing it reduces the gain.

An equity method investor records its share of the investee's translation adjustments in its own OCI, so Grizzly's AOCI holds 35% × \$150,000 = a \$52,500 debit. On the sale of the entire investment, that amount is released into net income as part of the gain or loss: \$900,000 - \$820,000 - \$52,500 = a \$27,500 gain. Year 4 OCI shows a \$52,500 reclassification adjustment.

</MultipleChoice>
