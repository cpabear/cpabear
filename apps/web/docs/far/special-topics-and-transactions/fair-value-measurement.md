---
uid: far-fair-value-measurement
description: "Fair value under ASC 820: principal market, valuation approaches, and the Level 1, 2, and 3 hierarchy. Free FAR chapter with practice questions."
---

# Fair Value Measurement

Fair value appears all over the financial statements: investments in securities, assets and liabilities acquired in a business combination, impaired long-lived assets, and items measured under the fair value option. Accounting Standards Codification (ASC) 820 gives one definition of fair value and one framework for measuring it, used wherever another standard calls for fair value. FAR asks you to identify the valuation techniques, apply the key assumptions (market participants, highest and best use, and unit of account), and classify a measurement within the fair value hierarchy. This chapter follows that order: the definition, the assumptions, the approaches, and the hierarchy.

## What Fair Value Means {/* #what-fair-value-means */}

ASC 820 defines **fair value** as:

> The price that would be received to sell an asset or paid to transfer a liability in an **orderly transaction** between **market participants** at the **measurement date**.

Three features of the definition drive almost every exam question.

**It is an exit price.** Fair value is what the entity would receive to sell the asset (or pay to transfer the liability), not what it would pay to buy it.

**It assumes an orderly transaction.** The transaction is assumed to have had normal exposure to the market before the measurement date. A forced sale or liquidation price is not fair value.

**It is market-based, not entity-specific.** Fair value uses the assumptions that **market participants** would use in pricing the asset or liability, including assumptions about risk. Market participants are buyers and sellers in the principal (or most advantageous) market who are independent of the entity, knowledgeable, and able and willing to transact. What the entity itself intends to do with the asset does not matter.

Take a barrel of maple syrup that Bear Co. owns. Sold today in a rush, it would bring \$60. Sold in the usual way, in the market where syrup trades, it would bring \$100. Another barrel like it would cost Bear \$118, and in Bear's own candy it is worth \$125. Its fair value is \$100, the only one of the four that is a selling price, in an orderly sale, to market participants.

```drawing
# One barrel of syrup and four values
text: Four columns for the same barrel of maple syrup. Sold today in a rush, $60. Sold in an orderly sale in the market, $100, which is its fair value. The price of buying another one, $118. Its worth in Bear's own candy, $125.
slide: far/13.4/means
columns h=380 $ max=125
- gray Sold in a rush | 60
- green Orderly sale | 100
- gray To buy another | 118
- gray Used by Bear | 125
text Fair value: __$100__
[phone]
columns h=440 $ max=125
- gray Rushed // sale | 60
- green Orderly // sale | 100
- gray To buy // another | 118
- gray Used // by Bear | 125
text Fair value: __$100__
```

<MultipleChoice id="MCQ-FAR-00690">

At December 31, Year 1, Panda Industries holds 500 units of a raw material that it needs to measure at fair value. The following prices per unit apply on that date:

| Price | Per unit |
|---|---:|
| Price Panda would receive in an orderly sale in its principal market | \$58 |
| Price Panda would pay to buy the same units in that market | 62 |
| Price Panda would receive in a forced liquidation sale | 45 |
| Value to Panda of using the units in its own products | 66 |

What is the fair value of the 500 units?

- \$22,500
  > This uses the forced liquidation price: 500 × \$45. Fair value assumes an orderly transaction with normal exposure to the market, not a forced sale.
- [o] \$29,000
  > Fair value is the exit price in an orderly transaction in the principal market: 500 units × \$58.
- \$31,000
  > This uses the price Panda would pay to buy the units, an entry price: 500 × \$62. Fair value is the price that would be received to sell the asset.
- \$33,000
  > This uses the value of the units to Panda itself: 500 × \$66. Fair value is market-based and uses market participants' assumptions, not the entity's own plans.

Each of the three features of the definition rules out one price. Fair value is an exit price, so the \$62 purchase price is out. It assumes an orderly transaction, so the \$45 liquidation price is out. It is market-based rather than entity-specific, so the \$66 value to Panda is out. What remains is the price Panda would receive in an orderly sale in its principal market: 500 × \$58 = \$29,000.

</MultipleChoice>

### Transaction Price and Fair Value {/* #transaction-price-and-fair-value */}

When an entity buys an asset or takes on a liability, the price it pays or receives is an **entry price**, while fair value is an exit price. In many cases the two are the same at initial recognition: an asset bought in the market where it would be sold, in an orderly deal with an independent party, is usually worth what was just paid for it. ASC 820 names four situations in which the transaction price may **not** equal fair value at initial recognition:

1. The transaction is between **related parties** (although the price may still be used as an input if it was on market terms).
2. The transaction takes place under **duress**, or the seller is forced to accept the price, as when it is in financial difficulty.
3. The **unit of account** differs: the price covers more than the item being measured, such as other rights bought in the same deal, or it includes transaction costs.
4. The transaction takes place in a market other than the principal (or most advantageous) market, as when a dealer buys from a retail customer but sells in a dealer market.

When another standard requires or permits an item to be measured at fair value at initial recognition and the transaction price differs from fair value, the difference is recognized in earnings, unless that standard says otherwise. A forced seller's discount, for example, does not lower the fair value of what the buyer bought: fair value is still the price an orderly sale would bring.

<MultipleChoice id="MCQ-FAR-00691">

Bear Co. made the following purchases. In which of them is the price Bear paid most likely to equal the fair value of the item bought at initial recognition?

- [o] Listed shares bought on the exchange from an unrelated investor
  > The trade is orderly, between independent parties, and in the shares' principal market, so the price Bear paid is also the price at which the shares could be sold.
- A building bought from Bear's controlling stockholder at a price she set
  > A price set by a related party may not reflect market terms, so it is not presumed to be the building's fair value.
- Machinery bought from a supplier forced to sell it within one week
  > A seller forced to sell quickly may accept less than an orderly sale would bring, so the price may be below fair value.
- A patent bought with a machine and a customer list for a single price
  > One price for several items is a different unit of account from the patent alone, so the patent's fair value must be measured separately.

Fair value is an exit price, and a transaction price is an entry price. The two usually match when an item is bought in an orderly transaction between independent parties in the market where it would be sold. Related-party prices, forced sales, prices that cover a different unit of account, and purchases in a market other than the principal market are the four situations ASC 820 flags in which they may differ.

</MultipleChoice>

### The Fair Value of a Liability {/* #the-fair-value-of-a-liability */}

For a liability, fair value is the price that would be paid to **transfer** it to a market participant at the measurement date, not the amount it would take to settle it with the creditor. The transfer assumes the liability stays outstanding and the market participant who takes it on must fulfill it. Its fair value therefore reflects nonperformance risk, including the entity's own credit risk, which is assumed to be the same before and after the transfer.

Liabilities are rarely transferred, so a quoted transfer price is seldom available. When another party holds the identical item as an asset, as investors hold a company's bonds, the entity measures the liability from that holder's point of view. It uses, in order of preference, the quoted price of the identical item traded as an asset in an active market; other observable inputs, such as a quoted price in an inactive market; and otherwise a valuation technique, such as the present value of the payments. A quoted price for the identical item held as an asset, used without adjustment, is a Level 1 measurement for the liability (the hierarchy is described below).

Cub Entertainment has \$2,000,000 face amount of bonds outstanding, which it measures at fair value. At year-end the bonds trade actively among investors at 97, so their fair value is \$1,940,000, a Level 1 measurement. That Cub would have to pay 102 to call the bonds early, or the full face amount at maturity, does not change it.

<MultipleChoice id="MCQ-FAR-00692">

On December 31, Year 2, Polar Co. has \$5,000,000 face amount of bonds payable outstanding, which it measures at fair value under the fair value option. On that date the bonds trade actively among investors at 96. Polar could retire the bonds early by paying the call price of 103, and the bonds' fair value at December 31, Year 1, was \$4,900,000. Polar's credit standing did not change during Year 2. What amount should Polar report as the fair value of the bonds at December 31, Year 2?

- [o] \$4,800,000
  > The quoted price of the identical bonds traded as assets in an active market: 96% × \$5,000,000.
- \$4,900,000
  > This is last year's fair value. A liability measured at fair value is remeasured at each measurement date.
- \$5,000,000
  > This is the amount Polar would pay at maturity. Fair value assumes the liability is transferred to a market participant, not settled with the creditor.
- \$5,150,000
  > This is the amount Polar would pay to call the bonds now: 103% × \$5,000,000. Fair value is a transfer price, which assumes the bonds stay outstanding, not the cost of settling them early.

The fair value of a liability is the price to transfer it. When no transfer price is quoted, it is measured from the perspective of a market participant that holds the identical item as an asset. The bonds trade actively at 96, so their fair value is \$4,800,000, a Level 1 measurement because the quoted price needs no adjustment. The call price and the face amount are settlement amounts, which fair value does not use.

</MultipleChoice>

---

## Principal Market vs. Most Advantageous Market {/* #principal-market-vs-most-advantageous-market */}

Fair value is measured using the price in one market:

1. **Principal market:** the market with the **greatest volume and level of activity** for the asset or liability. If a principal market exists, its price is used, even if a better price is available somewhere else.
2. **Most advantageous market:** used only if there is no principal market. It is the market that **maximizes** the amount received for an asset (or **minimizes** the amount paid for a liability), after transaction costs and transport costs.

The two kinds of costs are treated differently. **Transaction costs** (such as commissions) are used to choose the most advantageous market, but they are **not** deducted in measuring fair value, because they belong to the transaction, not to the asset. **Transport costs** (the cost to move the asset to the market) **are** deducted, because location is a characteristic of the asset.

Bear Co. holds a commodity that trades in two active markets. Neither market is the principal market.

| Market | Price | Transaction Costs | Transport Costs | Net Proceeds |
|---|--:|--:|--:|--:|
| Market A | \$105 | \$3 | \$2 | \$100 |
| Market B | \$103 | \$1 | \$1 | \$101 |

Market B is the most advantageous market (\$101 > \$100). The reported **fair value**, however, excludes transaction costs:

$$
\text{Fair Value} = \$103 - \$1 \text{ (transport)} = \$102
$$

So Market B gives two numbers, one for each question:

```drawing
# Two questions, two numbers for Market B
text: A table for Market B. To choose the market, both costs come off the price of $103, the $1 of transport and the $1 of transaction costs, which leaves $101. To measure fair value, only the transport comes off, which leaves $102.
slide: far/13.4/market
table Market B | To choose the market | To measure fair value
- Price | $103 | $103
- Transport costs | (1) | (1)
- Transaction costs | (1) | __=yellow Not deducted__
- (total) What is left | $101 | $102
[phone]
table Market B | To choose | To measure
- Price | $103 | $103
- Transport | (1) | (1)
- Transaction costs | (1) | __=yellow None__
- (total) What is left | $101 | $102
```

<MultipleChoice id="MCQ-FAR-00693">

Polar Co. holds 1,000 units of a commodity that trades in two active markets. Market X has the greatest volume and level of activity for the commodity, so it is Polar's principal market. Per unit, the two markets show:

| | Market X | Market Y |
|---|---:|---:|
| Quoted price | \$50 | \$56 |
| Transaction costs | 3 | 4 |
| Transport costs | 2 | 1 |

What is the fair value of Polar's 1,000 units at the measurement date?

- \$45,000
  > This deducts transaction costs as well as transport costs: (\$50 - \$3 - \$2) × 1,000. Transaction costs belong to the sale, not to the commodity, so they are never deducted in measuring fair value.
- \$47,000
  > This deducts the \$3 transaction cost instead of the \$2 transport cost: (\$50 - \$3) × 1,000. It is the other way around: transport cost is deducted because location is a characteristic of the asset.
- [o] \$48,000
  > Fair value is the principal market's \$50 price less the \$2 cost to transport the commodity there, times 1,000 units.
- \$55,000
  > This uses Market Y's price less its transport cost, (\$56 - \$1) × 1,000. Market Y would leave Polar more after all costs (\$51 a unit against \$45), but when a principal market exists, its price is used even if a better price is available elsewhere.

Polar has a principal market, so it measures fair value there without looking for a better price: (\$50 - \$2) × 1,000 = \$48,000. The most advantageous market, chosen by comparing net proceeds after transaction and transport costs, matters only when there is no principal market. Even then, the fair value reported is that market's price less transport costs alone.

</MultipleChoice>

---

## Highest and Best Use {/* #highest-and-best-use */}

For a **nonfinancial asset**, such as land, a building, or equipment, fair value assumes the asset is put to its **highest and best use** by market participants. That is the use that is physically possible, legally permissible, and financially feasible, and that produces the highest value. The highest and best use may be to use the asset on its own or in combination with other assets. An entity's current use is presumed to be the highest and best use unless market or other factors suggest a different use would be worth more.

Grizzly Inc. owns land that it uses as a parking lot. As a parking lot, the land would sell for \$2,000,000. Zoning permits residential development, and market participants would pay \$3,000,000 for the land as a development site, after the cost of preparing it. The land's fair value is **\$3,000,000**, even though Grizzly plans to keep running the parking lot. For the same reason, an asset acquired in a business combination that the acquirer does not plan to use is still measured at the value market participants would get from it.

```drawing
# The same land, worth more to others
text: Two uses of Grizzly's land. As a parking lot, which is what Grizzly plans, it would sell for $2,000,000. As a development site for homes, market participants would pay $3,000,000, and that is its fair value.
slide: far/13.4/plans
buckets h=250
- ![parking-lot] Grizzly keeps its parking lot
  - Worth $2,000,000
- ![home-sites] Others would build homes
  - Worth __$3,000,000__
```

The highest and best use concept does not apply to financial assets or to liabilities.

<MultipleChoice id="MCQ-FAR-00694">

Grizzly Inc. owns land with a warehouse that it uses in its business; the property's carrying amount is \$900,000. Market participants would pay \$1,500,000 for the property in its current use. Zoning permits residential development, and market participants would pay \$2,000,000 for the land as a vacant residential site; demolishing the warehouse would cost \$200,000. If zoning permitted office towers, the land would sell for \$2,100,000, but no change in zoning is expected. Grizzly plans to keep using the warehouse. What is the fair value of the property?

- \$1,500,000
  > This values the property in Grizzly's current use. The current use is presumed to be the highest and best use only until market participants would pay more for another use, and here they would pay more for residential development.
- [o] \$1,800,000
  > Residential development is physically possible, legally permissible, and financially feasible, and it yields the most: \$2,000,000 for the site less the \$200,000 cost of clearing it.
- \$2,000,000
  > This ignores the \$200,000 cost of demolishing the warehouse. A buyer pricing the land as a development site deducts the cost of preparing it.
- \$2,100,000
  > Office use is not legally permissible under the current zoning, and no change is expected, so market participants would not pay for it.

Fair value of a nonfinancial asset assumes its highest and best use by market participants: the use that is physically possible, legally permissible, and financially feasible and that produces the highest value. The office site fails the legal test. Of the permitted uses, residential development is worth \$2,000,000 - \$200,000 = \$1,800,000, more than the \$1,500,000 in current use, so fair value is \$1,800,000. Grizzly's plan to keep the warehouse and the property's carrying amount do not affect the measurement.

</MultipleChoice>

---

## Unit of Account {/* #unit-of-account */}

The **unit of account** is the level at which an asset or liability is aggregated or disaggregated for measurement: a single share, a block of shares, a single machine, or a group of assets. Other standards set the unit of account; ASC 820 then measures the fair value of that unit.

For securities with a quoted price in an active market (Level 1, described below), the unit of account is the individual security. Fair value is the quoted price times the quantity held. No **blockage factor** (a discount for holding a block too large for the market to absorb at once) is allowed, at Level 1 or any other level, because the size of the holding is a characteristic of the holder, not of the asset.

The same logic applies to restrictions on sale. A restriction that is a characteristic of the security itself, and would pass to any buyer, is reflected in fair value. A **contractual sale restriction** that the holder agreed to, such as an underwriter's lock-up agreement, is a separate agreement, not part of the unit of account, so it is **not** considered in measuring fair value (ASU 2022-03). Coming change: ASU 2026-03, eligible for testing January 1, 2028, will require investment companies to consider contractual sale restrictions; other entities will continue to ignore them.

Polar Co. holds 1,000,000 shares of a listed stock that closes at \$45 per share. Polar agreed to a 180-day lock-up when the shares were issued, and its block is large compared with the stock's daily trading volume. Fair value is still 1,000,000 × \$45 = **\$45,000,000**, with no discount for the block size or the lock-up.

<MultipleChoice id="MCQ-FAR-00695">

Polar Co. holds 400,000 shares of Kodiak Corp. common stock, which trades actively on a national exchange. Which of the following should Polar reflect in measuring the fair value of its shares?

- [o] A restriction on resale that is part of the shares and passes to any buyer
  > A restriction that is a characteristic of the security itself would pass to any market participant who bought the shares, so it affects the price a buyer would pay and is reflected in fair value.
- A discount because its block is large compared with daily trading volume
  > A blockage factor reflects the size of Polar's holding, not a characteristic of the shares, so it is not allowed at any level of the hierarchy.
- A 180-day lock-up period that Polar agreed to with the offering's underwriter
  > A contractual sale restriction that Polar agreed to is a separate agreement, not part of the unit of account, so it is not considered in measuring fair value.
- The commissions Polar would pay a broker to sell the shares on the exchange
  > Commissions are transaction costs: they belong to the sale, not to the shares, so they are not deducted in measuring fair value.

Fair value is measured for the unit of account, here the individual share, using the assumptions of market participants. A restriction on resale that is part of the security itself transfers with it to any buyer, so a buyer would pay less, and fair value reflects that. The size of Polar's block, restrictions that Polar agreed to separately, and the costs of selling are characteristics of the holder or of the transaction, not of the shares.

</MultipleChoice>

---

## Valuation Approaches {/* #valuation-approaches */}

ASC 820 describes three approaches for measuring fair value. The entity uses whichever technique is appropriate and for which sufficient data are available, and it maximizes the use of observable inputs.

```drawing
# Three approaches, three questions
text: Three approaches. The market approach asks what similar items sell for. The cost approach asks what it would cost to replace the asset. The income approach asks what future cash is worth today.
slide: far/13.4/ways
cards h=230
- ![market-stall] Market approach ;; What do similar // ones sell for?
- ![syrup-filler] Cost approach ;; What would it // cost to replace?
- ![cash] Income approach ;; What is its future // cash worth today?
```

### Market Approach {/* #market-approach */}

The market approach uses prices and other information from **market transactions** involving identical or comparable assets or liabilities.

| Technique | Description |
|---|---|
| Quoted prices | Directly observable market prices |
| Matrix pricing | Values debt securities by reference to quoted prices of similar benchmark securities |
| Market multiples | Comparable company ratios such as price-to-earnings (P/E) or enterprise value to earnings before interest, taxes, depreciation, and amortization (EV/EBITDA) |

The lock-up example above used the market approach: a quoted price times the number of shares.

### Cost Approach {/* #cost-approach */}

The cost approach reflects the amount required today to **replace** the service capacity of an asset (its **current replacement cost**), adjusted for obsolescence. It is often used for specialized tangible assets.

$$
\text{Fair Value} = \text{Replacement Cost} - \text{Physical Deterioration} - \text{Functional Obsolescence} - \text{Economic Obsolescence}
$$

Grizzly Inc. owns a specialized machine. A new equivalent machine costs \$200,000, and the existing machine has 40% of its useful life remaining, so fair value is approximately \$200,000 × 40% = \$80,000.

<MultipleChoice id="MCQ-FAR-00696">

Grizzly Inc. measures a specialized machine at fair value using the cost approach. Grizzly bought the machine six years ago for \$250,000, and its carrying amount is now \$140,000. A new machine with the same service capacity would cost \$300,000 today. Market participants would deduct \$90,000 for the existing machine's physical deterioration, \$20,000 for functional obsolescence, and \$10,000 for economic obsolescence. What is the fair value of the machine?

- \$130,000
  > This starts from the \$250,000 Grizzly paid six years ago: \$250,000 - \$90,000 - \$20,000 - \$10,000. The cost approach starts from what it would cost today to replace the machine's service capacity.
- \$140,000
  > This is the machine's carrying amount, which reflects historical cost and Grizzly's own depreciation. Fair value is a current, market-based measure.
- [o] \$180,000
  > The \$300,000 current replacement cost, less \$90,000 of physical deterioration and \$30,000 of functional and economic obsolescence.
- \$210,000
  > This deducts only physical deterioration: \$300,000 - \$90,000. Under the cost approach, replacement cost is also reduced for functional and economic obsolescence.

The cost approach measures what a market participant would pay today for an asset of comparable utility, adjusted for obsolescence: \$300,000 - \$90,000 - \$20,000 - \$10,000 = \$180,000. Neither the original cost nor the carrying amount enters the measurement.

</MultipleChoice>

### Income Approach {/* #income-approach */}

The income approach converts **future amounts** (cash flows or earnings) to a **single present value**. Techniques include discounted cash flow (DCF) models, option pricing models such as Black-Scholes and binomial models, and the multi-period excess earnings method used for intangible assets.

Panda Industries values a patent using DCF. Expected annual cash flows are \$50,000 for 5 years, discounted at 8%:

$$
\text{Fair Value} = \$50{,}000 \times \frac{1 - (1.08)^{-5}}{0.08} = \$50{,}000 \times 3.99271 = \$199{,}636
$$

<MultipleChoice id="MCQ-FAR-00697">

Panda Industries measures the fair value of a license using the income approach. The license is expected to generate cash flows of \$40,000 at the end of each of the next 4 years. Market participants would discount those cash flows at 10%, and Panda's own incremental borrowing rate is 8%. Present value factors for 4 periods are:

| Factor | 8% | 10% |
|---|---:|---:|
| Present value of an ordinary annuity of \$1 | 3.312127 | 3.169865 |
| Present value of an annuity due of \$1 | 3.577097 | 3.486852 |

What is the fair value of the license?

- [o] \$126,795
  > The four end-of-year cash flows discounted at the 10% rate market participants would use: \$40,000 × 3.169865.
- \$132,485
  > This discounts at Panda's own 8% borrowing rate: \$40,000 × 3.312127. Fair value uses market participants' assumptions, including the rate they would require for the risk of these cash flows.
- \$139,474
  > This uses the 10% annuity due factor, as if each cash flow arrived at the start of a year: \$40,000 × 3.486852. The cash flows come at the end of each year, so the ordinary annuity factor applies.
- \$160,000
  > This adds up the cash flows without discounting them: 4 × \$40,000. The income approach converts future amounts to a single present value.

The income approach discounts the expected cash flows to a single present value at a rate that reflects market participants' assumptions about risk. The cash flows arrive at the end of each year, so the ordinary annuity factor applies: \$40,000 × 3.169865 = \$126,795. Panda's own borrowing rate is entity-specific and plays no part.

</MultipleChoice>

#### Expected Cash Flows {/* #expected-cash-flows */}

The patent example used one set of cash flows, the most likely amounts, discounted at a rate that includes a premium for the risk that they will turn out differently. That is the **discount rate adjustment technique**. When the amount or timing of the cash flows is uncertain, ASC 820 also describes an **expected present value technique**, which starts from the **expected cash flow**: the probability-weighted average of the possible outcomes. Risk is then reflected once, either by discounting the expected cash flows at a rate that adds market participants' risk premium to the risk-free rate, or by deducting a risk adjustment from the cash flows and discounting at the risk-free rate. Counting risk twice, or leaving it out, misstates fair value.

Panda Industries expects a contract to pay it \$100,000, \$200,000, or \$400,000 in one year, with probabilities of 20%, 50%, and 30%. The expected cash flow is \$20,000 + \$100,000 + \$120,000 = \$240,000. If market participants would discount expected cash flows like these at 5%, the risk-free rate plus a risk premium, fair value is \$240,000 × 0.952381 = \$228,571. The most likely amount, \$200,000, plays no part in this technique.

```drawing
# Every outcome adds its share to the expected cash flow
text: A bar of the expected cash flow of $240,000, in three parts. 30% of $400,000 is $120,000, 50% of $200,000 is $100,000, and 20% of $100,000 is $20,000.
stack max=240000 Expected cash flow: $240,000
- green 120000 $120,000 ;; 30% of $400,000
- gray 100000 $100,000 ;; 50% of $200,000
- green 20000 $20,000 ;; 20% of $100,000
```

<MultipleChoice id="MCQ-FAR-00698">

Kodiak Corp. measures the fair value of an investment using the expected present value technique. The investment will pay a single amount in two years, depending on market conditions: \$50,000 (20% probability), \$150,000 (60% probability), or \$300,000 (20% probability). Market participants would discount the expected cash flow at 8%, a rate that includes a risk premium; the risk-free rate is 4%. Present value factors for two periods are:

| Factor | 4% | 8% |
|---|---:|---:|
| Present value of \$1 | 0.924556 | 0.857339 |

What is the fair value of the investment?

- \$128,601
  > This discounts the most likely amount: \$150,000 × 0.857339. The expected present value technique discounts the probability-weighted expected cash flow, \$160,000.
- [o] \$137,174
  > The expected cash flow of \$160,000 (\$10,000 + \$90,000 + \$60,000), discounted for two years at the 8% risk-adjusted rate: \$160,000 × 0.857339.
- \$142,890
  > This discounts a simple average of the three outcomes: (\$50,000 + \$150,000 + \$300,000) ÷ 3 = \$166,667, and \$166,667 × 0.857339 = \$142,890. The expected cash flow weights each outcome by its probability.
- \$147,929
  > This discounts the expected cash flow at the 4% risk-free rate with no adjustment for risk: \$160,000 × 0.924556. The cash flows carry no risk adjustment, so the rate must include the risk premium.

The expected cash flow is 20% × \$50,000 + 60% × \$150,000 + 20% × \$300,000 = \$160,000. Because the cash flows themselves carry no risk adjustment, they are discounted at the 8% rate that includes market participants' risk premium: \$160,000 × 0.857339 = \$137,174. Discounting at the risk-free rate would be right only after deducting a risk adjustment from the cash flows.

</MultipleChoice>

### Using and Changing Valuation Techniques {/* #using-and-changing-valuation-techniques */}

An entity may use one valuation technique or several. When it uses more than one, it does not simply average the results: it considers how reasonable the range of values is and picks the point within it that is most representative of fair value in the circumstances.

Techniques are applied consistently from period to period. A change in technique, or in how one is applied (such as new weights for multiple techniques), is appropriate when it produces a measurement that is equally or more representative of fair value, for example because new markets develop, new information becomes available, information used before is no longer available, valuation techniques improve, or market conditions change. The revised measurement is accounted for as a **change in accounting estimate**, prospectively: it affects the period of the change and later periods, and prior periods are not restated. The disclosures normally required for a change in estimate are not required, but the fair value disclosures for Level 2 and Level 3 measurements describe the change in approach or technique and the reason for it.

Grizzly Inc. has valued its investment in a private company's shares with market multiples. In Year 3, reliable forecasts become available, and Grizzly switches to a discounted cash flow model, which gives a fair value \$50,000 lower. The \$50,000 decline is part of Year 3's change in fair value; the Year 1 and Year 2 amounts stand.

<MultipleChoice id="MCQ-FAR-00699">

At December 31, Year 2, Polar Co. changed the technique it uses to measure the fair value of its investment in a private company's shares, from market multiples to a discounted cash flow model, because reliable long-term forecasts became available. The new technique gives a fair value \$300,000 lower than the old one would have. How should Polar account for the change?

- Retrospectively, as a change in accounting principle
  > Restating prior periods is the treatment for a change in accounting principle. A change in valuation technique is a change in estimate, applied prospectively.
- [o] Prospectively, as a change in accounting estimate
  > A change in technique that gives an equally or more representative measurement is a change in accounting estimate, reflected in the period of the change and later periods.
- As the correction of an error in prior periods
  > The earlier measurements were appropriate when they were made. New information that improves an estimate does not make the old estimate an error.
- In other comprehensive income until the shares are sold
  > Changes in the fair value of equity securities are reported in net income, and a change in technique does not move them to other comprehensive income.

A change in valuation technique made because it gives a more representative measurement, here because new information became available, is accounted for as a change in accounting estimate. Polar reflects the lower fair value in Year 2, in net income along with the rest of the year's change in the shares' fair value, and does not restate earlier years. Its fair value disclosures describe the change in technique and the reason for it.

</MultipleChoice>

---

## Fair Value Hierarchy {/* #fair-value-hierarchy */}

Not all fair values are equally reliable. A quoted price for the identical asset in an active market leaves little room for judgment; a model built on management's own forecasts leaves a lot. ASC 820 ranks the **inputs** to a measurement in three levels:

| Level | Inputs | Examples |
|---|---|---|
| **Level 1** | **Unadjusted** quoted prices for **identical** assets or liabilities in **active** markets that the entity can access at the measurement date | Stock traded on the New York Stock Exchange (NYSE); exchange-traded commodity futures |
| **Level 2** | Observable inputs other than Level 1 prices: quoted prices for **similar** items in active markets, quoted prices for identical or similar items in **inactive** markets, and observable inputs such as interest rates, yield curves, and credit spreads | Interest rate swap valued with the Secured Overnight Financing Rate (SOFR) yield curve; corporate bond priced from Treasury rates plus an observed credit spread; real estate valued from comparable sales |
| **Level 3** | **Unobservable** inputs that reflect the entity's own assumptions about what market participants would use | Private company valued with internal cash flow projections; reporting unit valued for a goodwill impairment test using internal forecasts |

A measurement is classified **in its entirety** at the **lowest level input that is significant** to it. If a measurement uses mostly Level 2 inputs but a significant Level 3 input, the whole measurement is Level 3.

```drawing
# Two questions find the level
text: Two questions, in order. Is it an unadjusted price, quoted for the identical item in an active market? If so, it is Level 1. Can every significant input be observed? If so, it is Level 2. Otherwise, it is Level 3.
flow
- Is it an unadjusted price for the // identical item in an active market? | Yes > **Level 1**
- Can every significant input // be observed in a market? | Yes > **Level 2**
- (end) **Level 3**
```

| Scenario | Level |
| -------- | ----- |
| NYSE-traded equity security | Level 1 |
| Over-the-counter (OTC) bond priced with observable yield curves | Level 2 |
| Real estate appraised using comparable sales | Level 2 |
| Private company valued with an internal DCF model | Level 3 |
| Goodwill tested for impairment using internal projections | Level 3 |

:::warning[Common trap]

The level depends on the **inputs**, not on the valuation approach. A DCF model is Level 2 if all its significant inputs are observable market data, and Level 3 if a significant input is the entity's own forecast.

:::

<Logos of="travelers" />

One portfolio can have bonds at all three levels. At the end of 2025, Travelers, an insurance company, held about \$89.8 billion of bonds. About \$3.9 billion was at Level 1, nearly all of it in U.S. Treasury bonds. About \$85.6 billion was at Level 2, where a price taken from similar bonds belongs, and that included all \$31.4 billion of its bonds of states and cities. Only about \$0.3 billion, in corporate and other bonds, was at Level 3 ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/86312/000008631226000065/R73.htm)).

<Logos of="google, spacex" />

The level of an item can change as its market does. Alphabet, Google's parent, owned shares of SpaceX while it was a private company, with no quoted price. Alphabet puts private shares that it has remeasured at Level 2 or Level 3. Then SpaceX went public. At June 30, 2026, Alphabet reported about \$94.1 billion of SpaceX shares, all at Level 1, even though most of them were under short-term restrictions on their sale ([Form 10-Q for the second quarter of 2026](https://s206.q4cdn.com/479360582/files/doc_financials/2026/q2/GOOG-10-Q-Q2-2026.pdf)).

<MultipleChoice id="MCQ-FAR-00700">

Panda Industries measures the fair value of a customer relationship intangible asset by discounting the cash flows it expects the relationship to generate. The projections rest on Panda's own forecasts of customer retention, which are significant to the measurement. Which valuation approach does Panda use, and in which level of the fair value hierarchy is the measurement classified, respectively?

- Cost approach; Level 3
  > The cost approach measures what it would cost to replace an asset's service capacity. Discounting expected future cash flows is the income approach.
- Income approach; Level 2
  > Panda does use the income approach, but its own retention forecasts are unobservable inputs. Because they are significant, the whole measurement is Level 3.
- Market approach; Level 2
  > The market approach uses prices from transactions in identical or comparable assets. Panda converts future cash flows to a present value, which is the income approach.
- [o] Income approach; Level 3
  > Discounting future cash flows is the income approach, and a significant unobservable input, Panda's own forecast, puts the whole measurement in Level 3.

The approach comes from the technique: converting future amounts to a single present value is the income approach. The level comes from the inputs: a measurement takes the level of the lowest-level input that is significant to it, and Panda's own retention forecasts are unobservable, Level 3 inputs. A discounted cash flow model built only on observable market data would be Level 2.

</MultipleChoice>

---

## Disclosures {/* #disclosures */}

Fair value disclosures tell users how much judgment sits behind the numbers. For each class of assets and liabilities measured at fair value, an entity discloses the fair value and its level in the hierarchy. For Level 2 and Level 3 measurements, it describes the valuation techniques and inputs used, and any change in technique. Level 3 measurements get the most disclosure: entities give quantitative information about the significant unobservable inputs, and for recurring Level 3 measurements, public entities also provide a reconciliation of beginning to ending balances (purchases, sales, gains and losses, and transfers into or out of Level 3). For a nonrecurring measurement, such as an impaired asset written down to fair value, the entity also discloses the reason for the measurement.

<MultipleChoice id="MCQ-FAR-00701">

Kodiak Corp., a public business entity, holds the following assets at fair value. For which of them must Kodiak disclose a reconciliation of the beginning and ending balances, showing purchases, sales, gains and losses, and transfers?

- Listed shares remeasured each period at their quoted market price
  > A quoted price for identical shares in an active market is a Level 1 measurement. The reconciliation is required only for recurring Level 3 measurements.
- Corporate bonds remeasured each period by matrix pricing from similar bonds
  > Matrix pricing uses observable prices of similar securities, so this is a Level 2 measurement. Kodiak describes the technique and inputs but gives no reconciliation.
- A building written down once to fair value using internal cash flow forecasts
  > This is a Level 3 measurement, but a nonrecurring one. Kodiak discloses the reason for the measurement; the reconciliation applies only to recurring measurements.
- [o] Private company shares remeasured each period using internal forecasts
  > This measurement recurs each period and rests on unobservable inputs, so it is a recurring Level 3 measurement, the one kind that requires the reconciliation.

Disclosure grows with judgment. Every class measured at fair value is disclosed with its level, Level 2 and Level 3 measurements add a description of techniques and inputs, and Level 3 measurements add quantitative information about the significant unobservable inputs. For recurring Level 3 measurements, public entities also reconcile the beginning and ending balances. Only the private company shares are both recurring and Level 3.

</MultipleChoice>

---

## Scope of ASC 820 and the NAV Practical Expedient {/* #scope-exceptions-and-the-nav-practical-expedient */}

Some measurements that look like fair value are outside ASC 820. Share-based payment awards (ASC 718) and lease classification and measurement (ASC 842) follow their own standards, and measurements such as net realizable value for inventory resemble fair value but are not fair value.

Within its scope, ASC 820 offers one practical expedient. For investments in certain funds without readily determinable fair values, such as hedge funds and private equity funds, an entity may measure fair value at the fund's **net asset value (NAV) per share**. Investments measured this way are **not** classified within the fair value hierarchy.

<MultipleChoice id="MCQ-FAR-00702">

Kodiak Corp. measures the following investments at fair value at December 31, Year 1. Which measurement should Kodiak classify within Level 2 of the fair value hierarchy?

- [o] A corporate bond that rarely trades, priced from yields on similar bonds
  > The bond has no active market of its own, so it is priced from observable inputs other than a quoted price for the identical item: the yields of similar bonds that do trade. Those inputs are Level 2.
- Listed common stock, at its unadjusted closing price on the exchange
  > An unadjusted quoted price for the identical security in an active market that Kodiak can access is a Level 1 input.
- Shares of a private company, valued with Kodiak's own cash flow forecasts
  > Kodiak's forecasts are unobservable inputs, and they are significant to the measurement, so the whole measurement is Level 3.
- An interest in a hedge fund, at the fund's net asset value per share
  > An investment measured at NAV per share as a practical expedient is not classified within the hierarchy at all.

The inputs, not the valuation technique, decide the level, and the whole measurement takes the level of the lowest-level input that is significant to it. A quoted price for the identical item in an active market is Level 1; observable inputs such as prices of similar items or market yields are Level 2; the entity's own assumptions are Level 3. Pricing the bond from similar bonds' yields (matrix pricing) uses only observable market data, so it is Level 2.

</MultipleChoice>

---

## Fair Value Option {/* #fair-value-option */}

Under ASC 825, an entity may **elect** to measure many financial assets and financial liabilities at fair value, with changes in fair value reported in earnings. The election is made instrument by instrument, generally when the instrument is first recognized, and it is **irrevocable**.

Cub Entertainment elects the fair value option for a \$500,000 note payable. At year-end, the note's fair value is \$480,000. The entire decline is caused by a rise in market interest rates, not by a change in Cub's own credit risk:

$$
\text{Gain} = \$500{,}000 - \$480{,}000 = \$20{,}000
$$

```journal
Dr. Notes payable[l]                      20,000
    Cr. Unrealized gain (fair value option)[g]    20,000
```

The fair value of a liability reflects **nonperformance risk**, the risk that the obligation will not be paid, which includes the entity's own credit risk. So for a liability measured under the fair value option, the part of the change in fair value caused by **instrument-specific credit risk** (the entity's own credit standing) is reported in **other comprehensive income (OCI)**, not net income. Without that rule, a company whose credit was deteriorating would report a gain in earnings.

Suppose instead that \$5,000 of the \$20,000 decline came from Cub's own weaker credit. Cub would report \$15,000 of the gain in net income and \$5,000 in OCI:

```drawing
# The cause of the decline decides where the gain goes
text: A bar of the $20,000 decline in the note's fair value, in two parts. $15,000 comes from market interest rates and goes to net income. $5,000 comes from Cub's own credit and goes to OCI.
slide: far/13.4/debt/5
stack max=20000 The note's value falls by $20,000
- gray 15000 $15,000: market interest rates ;; In net income
- green 5000 $5,000: Cub's own credit ;; In __OCI__
[phone]
stack max=20000 The note's value falls by $20,000
- gray 15000 $15,000: market rates ;; In net income
- green 5000 $5,000: Cub's own credit ;; In __OCI__
```

<MultipleChoice id="MCQ-FAR-00703">

On January 1, Year 1, Cub Entertainment issued a \$1,000,000 note payable at par and elected the fair value option for it. At December 31, Year 1, the note's fair value was \$940,000. Of the \$60,000 decline, \$25,000 resulted from a deterioration in Cub's own credit standing and the rest from a rise in market interest rates. What amount, if any, should Cub report as a gain on the note in net income for Year 1?

- \$0
  > This sends the whole change to other comprehensive income. Under the fair value option, changes in fair value go to earnings, except the part caused by the entity's own instrument-specific credit risk.
- \$25,000
  > This is the part caused by Cub's own credit risk, which is reported in other comprehensive income. The part caused by market interest rates is the part reported in net income.
- [o] \$35,000
  > The \$60,000 decline in the liability is a gain, but the \$25,000 caused by Cub's worsening credit goes to other comprehensive income, leaving \$35,000 in net income.
- \$60,000
  > This reports the whole decline in earnings. The part caused by instrument-specific credit risk is reported in other comprehensive income, so a company does not report income because its own credit has worsened.

A liability measured under the fair value option is remeasured each period, with the change in fair value reported in earnings, except that the part caused by a change in instrument-specific credit risk is reported in other comprehensive income. The liability fell by \$60,000: \$35,000 from higher market rates, reported as a gain in net income, and \$25,000 from Cub's own credit, reported in other comprehensive income.

```journal
Dec 31, Year 1
Dr. Notes payable[l] 60,000
    Cr. Unrealized gain (fair value option)[g] 35,000
    Cr. Other comprehensive income, own credit risk[oci] 25,000
```

</MultipleChoice>

### Eligible Items and Election Dates {/* #eligible-items-and-election-dates */}

The fair value option is available for most recognized financial assets and financial liabilities: investments in debt securities, loans and notes receivable, bonds and notes payable, and investments in other companies that would otherwise be accounted for by the equity method. It is also available for firm commitments that involve only financial instruments. A few items are excluded, mostly because other standards already set how they are measured:

- An investment in a subsidiary (or a variable interest entity) that the entity must consolidate
- Obligations for pension and other postretirement benefits and other deferred compensation
- Financial assets and financial liabilities recognized under leases
- Demand deposit liabilities of banks and similar institutions
- Financial instruments the issuer classifies, in whole or in part, as equity

The option cannot be elected whenever the entity likes. It is chosen at specific events: when the entity first recognizes the item, when it enters into an eligible firm commitment, and when the accounting for an investment changes, for example when an investment first becomes subject to the equity method or when the entity stops consolidating a subsidiary but keeps an interest in it. Between those events, an item measured at cost or by the equity method stays that way, and an item measured under the option stays at fair value.

Polar Co. buys 25% of Kodiak Corp. and gains significant influence. On that date it may elect the fair value option for the investment instead of the equity method. If it does not, it cannot switch to fair value a year later because Kodiak's shares have risen.

<MultipleChoice id="MCQ-FAR-00704">

Bear Co. is considering the fair value option for each of the following items, which it would elect when it first recognizes the item. For which of them may Bear elect the option?

- Its 80% investment in Panda Industries, which it must consolidate
  > An investment in a subsidiary that must be consolidated is excluded from the fair value option.
- Its obligation under its defined benefit pension plan
  > Pension and other postretirement benefit obligations are excluded; their measurement is set by the standards on retirement benefits.
- Its liability under a five-year finance lease of equipment
  > Financial assets and liabilities recognized under leases are excluded from the fair value option.
- [o] A five-year note receivable it accepted from a customer
  > A note receivable is a recognized financial asset, and none of the exclusions applies, so Bear may elect to measure it at fair value.

The fair value option is available for most recognized financial assets and financial liabilities, such as a note receivable, which Bear may elect to measure at fair value when it first recognizes the note, with changes in fair value reported in earnings. Investments in subsidiaries that must be consolidated, pension obligations, and lease assets and liabilities are excluded, because other standards already govern how they are measured.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00705">

On January 1, Year 1, Bear Co. bought 10% of the voting stock of Polar Co. and measured it at fair value through net income. On July 1, Year 3, Bear bought another 20%, which gave it significant influence over Polar. Bear would like to measure its whole 30% interest at fair value instead of by the equity method. Which of the following is correct?

- Bear may not elect the option, because Polar's shares were first recognized in Year 1
  > The election is not limited to the date an item is first recognized. The date an investment first becomes subject to the equity method is also an election date.
- Bear may not elect the option, because equity method investments are not eligible
  > Investments that would otherwise be accounted for by the equity method are eligible; only subsidiaries that must be consolidated are excluded.
- [o] Bear may elect the option on July 1, Year 3, when the equity method first applies
  > An investment first becoming subject to the equity method is one of the events at which the option may be elected.
- Bear may elect the option at any date, as long as it never reverses the election
  > The option is elected only at specified events, not on any date the entity chooses, and it is irrevocable once made.

The fair value option is elected item by item at specified events: when an item is first recognized, when an eligible firm commitment is made, and when the accounting for an investment changes, such as when it first becomes subject to the equity method. Bear gained significant influence on July 1, Year 3, so it may elect the option for the investment on that date. If it does, the election is irrevocable, and changes in fair value continue to be reported in earnings.

</MultipleChoice>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00706">

Grizzly Inc. holds 2,000 units of a commodity that trades in two active markets, East and West. Neither market is Grizzly's principal market. Grizzly bought the units for \$70 each. Per unit, the two markets show:

| | East | West |
|---|---:|---:|
| Quoted price | \$80 | \$84 |
| Transaction costs | 1 | 7 |
| Transport costs | 4 | 3 |

What is the fair value of Grizzly's 2,000 units?

- \$150,000
  > This deducts transaction costs as well as transport costs from East's price: (\$80 - \$1 - \$4) × 2,000. Transaction costs are used to choose the most advantageous market, but they are not deducted in measuring fair value.
- [o] \$152,000
  > East is the most advantageous market, with net proceeds of \$75 a unit against West's \$74, and fair value is its price less transport costs: (\$80 - \$4) × 2,000.
- \$160,000
  > This uses East's quoted price without deducting the \$4 transport cost: \$80 × 2,000. Location is a characteristic of the asset, so transport costs are deducted.
- \$162,000
  > This picks West because its price less transport costs, \$81, is higher: \$81 × 2,000. The most advantageous market is chosen after both transaction and transport costs, and on that basis East is better.

With no principal market, Grizzly uses the most advantageous market, the one that leaves it the most after transaction and transport costs: East \$80 - \$1 - \$4 = \$75, and West \$84 - \$7 - \$3 = \$74. Fair value is East's price less transport costs only: (\$80 - \$4) × 2,000 = \$152,000. The \$70 Grizzly paid is an entry price from the past and plays no part.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00707">

Bear Co. measures each of the following items at fair value. To which of them does the highest and best use concept apply?

- Corporate bonds it holds as an available-for-sale investment
  > Highest and best use applies only to nonfinancial assets. Bonds are financial assets, measured at the price market participants would pay for them as they are.
- Listed shares it holds as an investment
  > Shares are financial assets, so highest and best use does not apply. They are measured at their quoted price times the number held.
- [o] A trademark it acquired but does not plan to use
  > A trademark is a nonfinancial asset, so its fair value assumes its highest and best use by market participants, whatever Bear itself plans to do with it.
- Its own bonds payable, measured at fair value
  > Highest and best use does not apply to liabilities. A liability is measured at the price that would be paid to transfer it to a market participant.

Highest and best use is the use by market participants that is physically possible, legally permissible, and financially feasible and that produces the highest value. It applies only to nonfinancial assets, such as land, buildings, equipment, and intangible assets like the trademark, and it ignores the entity's own plans. Financial assets, such as bonds and shares, and liabilities are measured without it.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00708">

Which of the following is a valuation technique within the income approach?

- Pricing a bond from the quoted prices of similar benchmark bonds
  > This is matrix pricing, which uses prices from market transactions in comparable securities, so it is a market approach technique.
- Applying comparable companies' price-to-earnings ratios
  > Market multiples come from prices of comparable companies, so they are a market approach technique.
- [o] Valuing stock warrants with a binomial option pricing model
  > Option pricing models, such as binomial and Black-Scholes models, convert future amounts to a single present value, which is the income approach.
- Estimating the cost to replace a machine's service capacity
  > Current replacement cost, adjusted for obsolescence, is the cost approach.

The income approach converts future amounts, such as cash flows or earnings, to a single present value. Its techniques include discounted cash flow models, option pricing models such as binomial and Black-Scholes models, and the multi-period excess earnings method. Matrix pricing and market multiples belong to the market approach, and replacement cost to the cost approach.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00709">

Bear Co. holds a five-year loan receivable from Panda Industries and elected the fair value option for it. Bear measures the loan by discounting its contractual cash flows at the Treasury yield curve plus the credit spread observed on Panda's actively traded bonds. The measurement also includes a small adjustment, based on Bear's own estimate, for the loan's lower liquidity; that adjustment is not significant to the measurement. Bear's own borrowing rate is 7%. In which level of the fair value hierarchy should Bear classify the measurement?

- Level 1
  > Level 1 requires an unadjusted quoted price for the identical item in an active market. The loan has no quoted price; Panda's traded bonds are a different instrument, used only for their credit spread.
- [o] Level 2
  > The significant inputs, the Treasury yield curve and the credit spread observed on Panda's bonds, are observable, and the one unobservable input is not significant.
- Level 3
  > The liquidity adjustment is an unobservable input, but a measurement falls to Level 3 only when an unobservable input is significant to it.
- It is not classified in the hierarchy
  > Only investments measured at net asset value per share as a practical expedient fall outside the hierarchy. Items measured under the fair value option are classified like any other fair value measurement.

Bear uses an income approach technique, and the level comes from its inputs. A measurement is classified in its entirety at the lowest level input that is significant to it. The yield curve and the observed credit spread are observable Level 2 inputs; Bear's liquidity adjustment is a Level 3 input, but it is not significant, so the measurement stays in Level 2. Bear's own borrowing rate is entity-specific and is not an input.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00710">

Kodiak Corp. made each of the following measurements during Year 2. Which of them is a nonrecurring measurement under the fair value measurement guidance, for which Kodiak must disclose the reason for the measurement?

- The grant-date value of stock options awarded to employees
  > Share-based payment awards are measured under their own standard, ASC 718, which is outside ASC 820.
- The net realizable value used to measure its inventory
  > Net realizable value resembles fair value but is a different measure, outside ASC 820.
- The fair value of equipment used to classify a lease
  > Fair value used to classify or measure a lease follows ASC 842, which is outside ASC 820.
- [o] The fair value of a building written down for impairment
  > An impaired long-lived asset is written down to fair value measured under ASC 820, and only when an impairment occurs, so the measurement is nonrecurring.

ASC 820 applies wherever another standard calls for fair value, with exceptions: share-based payment awards and lease classification and measurement follow their own standards, and net realizable value for inventory is not fair value. The impaired building is measured at fair value under ASC 820 in the period of the impairment only, which makes it a nonrecurring measurement. Besides its level and, for Level 2 and Level 3, the techniques and inputs used, Kodiak discloses the reason for the measurement.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00711">

Grizzly Inc. holds a \$500,000 note receivable from Kodiak Corp. and elected the fair value option for it when it acquired the note. During Year 2, the note's fair value fell from \$500,000 to \$470,000. Of the \$30,000 decline, \$18,000 resulted from a deterioration in Kodiak's credit standing and the rest from a rise in market interest rates. What amount, if any, should Grizzly report as a loss on the note in net income for Year 2?

- \$0
  > This treats the whole change as other comprehensive income, as for an available-for-sale debt security. Under the fair value option, changes in fair value are reported in earnings.
- \$12,000
  > This sends the \$18,000 credit-related part to other comprehensive income and reports the rest, \$30,000 - \$18,000, as a loss. That rule applies only to a liability's instrument-specific credit risk, the entity's own credit, not to a borrower's credit on an asset.
- \$18,000
  > This reports only the credit-related part, as if the part caused by interest rates went to other comprehensive income. Under the fair value option, the whole change in an asset's fair value is reported in earnings.
- [o] \$30,000
  > The whole decline in the note's fair value is a loss in net income. The note is an asset, so the other comprehensive income rule for a liability's own credit risk does not apply.

Under the fair value option, every change in fair value is reported in earnings, with one exception: for a liability, the part of the change caused by the entity's own instrument-specific credit risk is reported in other comprehensive income. Grizzly's note is an asset, and the credit risk is Kodiak's, not Grizzly's, so the entire \$30,000 decline (\$500,000 - \$470,000) is a loss in net income.

</MultipleChoice>
