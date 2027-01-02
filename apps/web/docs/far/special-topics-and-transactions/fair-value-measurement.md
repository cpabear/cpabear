---
uid: far-fair-value-measurement
description: "Fair value measurement under U.S. GAAP: principal market, valuation approaches, and the Level 1, 2, and 3 hierarchy. Free FAR chapter with practice questions."
---

# Fair Value Measurement

<Picture name="marked" />

Fair value appears all over the financial statements: investments in securities, assets and liabilities acquired in a business combination, impaired long-lived assets, and items measured under the fair value option. U.S. GAAP (**ASC 820**) provides one definition of fair value and one framework for measuring it, used wherever another standard calls for fair value. FAR asks you to identify the valuation techniques, apply the key assumptions (market participants, highest and best use, and unit of account), and classify a measurement within the fair value hierarchy. This chapter follows that order: the definition, the assumptions, the approaches, and the hierarchy.

## What Fair Value Means {/* #what-fair-value-means */}

U.S. GAAP defines **fair value** as:

> The price that would be received to sell an asset or paid to transfer a liability in an **orderly transaction** between **market participants** at the **measurement date**.

Three features of the definition drive almost every exam question.

**It is an exit price.** Fair value is what the entity would receive to sell the asset (or pay to transfer the liability), not what it would pay to buy it.

**It assumes an orderly transaction.** The transaction is assumed to have had normal exposure to the market before the measurement date. A forced sale or liquidation price is not fair value.

**It is market-based, not entity-specific.** Fair value uses the assumptions that **market participants** would use in pricing the asset or liability, including assumptions about risk. Market participants are buyers and sellers in the principal (or most advantageous) market who are independent of the entity, knowledgeable, and able and willing to transact. What the entity itself intends to do with the asset does not matter.

<Picture name="far/13.7/syrup-barrels" />

Take a barrel of maple syrup that Bear Co. owns. Sold today in a rush, it would bring \$60. Sold in the usual way, in the market where syrup trades, it would bring \$100. Another barrel like it would cost Bear \$118, and in Bear's own candy it is worth \$125. Its fair value is \$100, the only one of the four that is a selling price, in an orderly sale, to market participants.

```drawing
id: FIG-FAR-00272
# One barrel of syrup and four values
text: Four columns for the same barrel of maple syrup. Sold today in a rush, $60. Sold in an orderly sale in the market, $100, which is its fair value. The price of buying another one, $118. Its worth in Bear's own candy, $125.
slide: far/13.7/means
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

When an entity buys an asset or takes on a liability, the price it pays or receives is an **entry price**, while fair value is an exit price. In many cases the two are the same at initial recognition: an asset bought in the market where it would be sold, in an orderly deal with an independent party, is usually worth what was just paid for it. The fair value framework names four situations in which the transaction price may **not** equal fair value at initial recognition:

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

Fair value is an exit price, and a transaction price is an entry price. The two usually match when an item is bought in an orderly transaction between independent parties in the market where it would be sold. Related-party prices, forced sales, prices that cover a different unit of account, and purchases in a market other than the principal market are the four situations U.S. GAAP flags in which they may differ.

</MultipleChoice>

### The Fair Value of a Liability {/* #the-fair-value-of-a-liability */}

For a liability, fair value is the price that would be paid to **transfer** it to a market participant at the measurement date, not the amount it would take to settle it with the creditor. The transfer assumes the liability stays outstanding and the market participant who takes it on must fulfill it. Its fair value therefore reflects nonperformance risk, including the entity's own credit risk, which is assumed to be the same before and after the transfer.

<Picture name="bond-sale" />

Liabilities are rarely transferred, so a quoted transfer price is seldom available. When another party holds the identical item as an asset, as investors hold a company's bonds, the entity measures the liability from that holder's point of view. It uses, in order of preference, the quoted price of the identical item traded as an asset in an active market; other observable inputs, such as a quoted price in an inactive market; and otherwise a valuation technique, such as the present value of the payments. A quoted price for the identical item held as an asset, used without adjustment, is a Level 1 measurement for the liability (the hierarchy is described below).

Cub Entertainment has \$2,000,000 face amount of bonds outstanding, which it measures at fair value. At year-end the bonds trade actively among investors at 97, so their fair value is \$1,940,000, a Level 1 measurement. That Cub would have to pay 102 to call the bonds early, or the full face amount at maturity, does not change it.

<MultipleChoice id="MCQ-FAR-00692">

Polar Co. has \$5,000,000 face amount of bonds payable, which it measures at fair value under the fair value option. At December 31, Year 2, the bonds trade actively among investors at 96, and Polar could call them at 103. Their fair value at December 31, Year 1, was \$4,900,000. What amount should Polar report as the fair value of the bonds at December 31, Year 2?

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

<Picture name="two-shops" />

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
id: FIG-FAR-00273
# Two questions, two numbers for Market B
text: A table for Market B. To choose the market, both costs come off the price of $103, the $1 of transport and the $1 of transaction costs, which leaves $101. To measure fair value, only the transport comes off, which leaves $102.
slide: far/13.7/market
table Market B | To choose the market | To measure fair value
- Price | $103 | $103
- Transport costs | (1) | (1)
- Transaction costs | (1) | __=yellow Not deducted__
- (total) What is left | $101 | $102
[phone]
table Market B | To choose | To measure
- Price | $103 | $103
- Transport | (1) | (1)
- Transaction costs | (1) | None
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

### Finding the Principal Market {/* #finding-the-principal-market */}

<Picture name="far/13.8/members-gate" />

"The greatest volume" is the volume of the whole market, not the entity's own. A company that sells nearly all of its goods in a small market may still have a larger one as its principal market. Three points settle most cases:

- **No endless search.** The entity does not have to look at every possible market, but it cannot ignore information that it could reasonably get. Unless there is evidence to the contrary, the market where it normally sells is presumed to be the principal market or, if there is none, the most advantageous one.
- **Access counts.** The entity has to be able to enter the market on the measurement date, although it need not be able to sell that very asset on that day. If the largest market is open only to its members, an outsider uses the largest market that it can enter.
- **Each entity has its own.** Because access differs, two companies that hold the same asset can have different principal markets, and so report different fair values on the same day.

<Picture name="digital-coin" />

Two funds show how close the answers can be, and still differ. The iShares Bitcoin Trust and the VanEck Bitcoin ETF both held bitcoin at the end of 2025, and each used the price in its own principal market at 11:59 p.m. Eastern time on December 31. One got \$87,463.03 and the other \$87,432, about \$31 apart. For the 770,792 bitcoin that the iShares trust held, \$31 a coin comes to about \$24 million (Forms 10-K for 2025 of [iShares](https://www.ishares.com/us/literature/annual-filings/ibit-1231.pdf) and [VanEck](https://www.vaneck.com/us/en/investments/bitcoin-etf-hodl/hodl-10k-2025-december-31.pdf)). A third fund, the Grayscale Bitcoin Trust, names its market. It ranks markets once a year by twelve months of trading volume, and it went from Coinbase's price at the end of 2024 to Crypto.com's at the end of 2025 ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1588489/000119312526071956/R15.htm)).

<MultipleChoice id="MCQ-FAR-01494">

Polar Co. holds lumber that it measures at fair value. It sells 80% of its lumber in a regional market, where it is the largest seller. Published trade data show that a national market, which Polar can also enter, has ten times the volume. Which of the following is Polar's principal market?

- [o] The national market, because it has the greatest volume of trading in lumber
  > The principal market is the one with the greatest volume and level of activity for the asset. That is the volume of all buyers and sellers in the market, and Polar can enter the national market.
- The regional market, because Polar sells most of its own lumber there
  > This goes by Polar's own volume instead of the market's. The market where an entity normally sells is presumed to be the principal one only when there is no evidence to the contrary, and the trade data are such evidence.
- Whichever market would leave Polar more after transport and transaction costs
  > This describes the most advantageous market, which is used only when there is no principal market.
- The regional market, until Polar has searched every market where lumber is sold
  > An entity need not search every possible market, but it cannot ignore information that it could reasonably get, such as published trade data.

The principal market is the market with the greatest volume and level of activity for the asset, counting everyone who trades there, among the markets that the entity can enter. Polar's 80% says where Polar sells, not where the most lumber is traded. That habit supports a presumption, which published data showing a market ten times larger overcome. So Polar measures the lumber's fair value with the national market's price, less the cost to transport the lumber there.

```drawing
id: FIG-FAR-01492
# Where the most lumber trades, not where Polar sells
text: Bars to compare. National market: Ten times the volume (the principal market). Regional market: A tenth of that (where Polar sells 80% of its lumber).
stack max=10 National market
- green 10 Ten times the volume ;; The principal market
stack max=10 Regional market
- gray 1 A tenth of that ;; Where Polar sells 80% of its lumber
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01495">

At December 31, Year 1, Bear Co. and Panda Industries each hold units of the same commodity, which both measure at fair value. Most trading in it takes place on a members-only exchange, at \$50 a unit. Bear is a member, and Panda is not. The largest market open to Panda is a dealer market, at \$48. Neither company would have transport costs. What fair value per unit should Bear and Panda report, respectively?

- \$48; \$48
  > This gives Bear the price of the market that both companies can enter. Bear can enter the exchange, which has the greatest volume, so the exchange is its principal market.
- \$49; \$49
  > This averages the two prices. Fair value uses the price in one market, the entity's own principal market, and never a blend of several.
- [o] \$50; \$48
  > Each company uses its own principal market, the largest one that it can enter: the exchange for Bear and the dealer market for Panda.
- \$50; \$50
  > This gives Panda the price of the largest market of all. Panda is not a member of the exchange, so it cannot use a price at which it could not sell.

The principal market is judged from the point of view of the entity that holds the asset, and the entity has to be able to enter it on the measurement date. Bear can sell on the exchange, where most trading takes place, so it uses \$50. Panda cannot, so its principal market is the largest one open to it, the dealer market at \$48. Two companies can therefore report different fair values for the same asset on the same day, and both are right.

</MultipleChoice>

### Coffee Beans in Three Markets {/* #coffee-beans-in-three-markets */}

Kodiak Corp. buys a small coffee company, and what it gets goes on its books at fair value on that day. That includes 1,000 sacks of coffee beans, which trade in three markets:

| One sack | Port | City | Hill |
|---|---:|---:|---:|
| Sacks traded in a year | 900,000 | 400,000 | 150,000 |
| Open to Kodiak? | No, members only | Yes | Yes |
| Price | \$330 | \$310 | \$325 |
| Transport | | (15) | (10) |
| Commission | | (8) | (25) |
| What Kodiak would keep | | \$287 | \$290 |

1. **Pick the market.** Port is the largest, but Kodiak cannot sell there. Of the other two, City has by far the most trading, so it is Kodiak's principal market. Hill would leave Kodiak with more, and that does not matter.
2. **Measure the price there.** \$310 - \$15 of transport = \$295 a sack. The commission stays out.
3. **Multiply.** 1,000 × \$295 = **\$295,000**, the beans' amount in inventory on the balance sheet.

<Picture name="beans" />

What if City and Hill traded about the same amount, so that neither was the principal market? Then Kodiak would use the most advantageous one. After all costs, Hill leaves \$290 and City \$287, so it is Hill, and the beans' fair value is 1,000 × (\$325 - \$10) = \$315,000.

A commission belongs to the sale, not to the beans. Suppose Kodiak sells them all in City later that year, at the same prices. The first column has the right fair value, and the second has the common error, the commission taken off too:

| Sold in City | Beans recorded at \$295,000 | Beans recorded at \$287,000 |
|---|---:|---:|
| Sales | \$310,000 | \$310,000 |
| Cost of goods sold | (295,000) | (287,000) |
| Transport | (15,000) | (15,000) |
| Commission | (8,000) | (8,000) |
| Loss on the sale | (\$8,000) | \$0 |

In the first column, the loss is the commission and nothing else: the cost of selling. In the second, inventory was \$8,000 too low, so cost of goods sold is \$8,000 too low, and the year looks \$8,000 better than it was.

If the beans were still unsold at year-end, the loss would not wait for the sale. Their net realizable value is \$310 - \$15 - \$8 = \$287 a sack, so under FIFO or average cost Kodiak would write them down by \$8,000 (see [Lower of Cost and Net Realizable Value](/textbooks/far/assets/inventory#lower-of-cost-and-net-realizable-value)).

<MultipleChoice id="MCQ-FAR-01496">

Grizzly Inc. acquired Kodiak Corp. on March 1, Year 1. In measuring the fair value of Kodiak's grain, Grizzly deducted transport costs and sales commissions from the market price. It sold all of the grain in Year 1 and expensed the commissions it paid. What effect did the error have on Grizzly's Year 1 income before income taxes?

- None, because the error affected only amounts on the balance sheet
  > The grain's recorded amount stays on the balance sheet only until the grain is sold. Then it becomes cost of goods sold, so the error reached Year 1's income.
- None, because the grain was acquired and sold in the same year
  > Nothing in the year makes up for the error. The other side of it is in goodwill, which was recorded too high and is still on the balance sheet.
- Understated, because the commissions reduced income twice
  > The commissions reduced income once, when Grizzly paid them. Deducting them from the grain's value did not reduce income. It lowered the cost that income later had to bear.
- [o] Overstated, because cost of goods sold was too low
  > The grain was recorded too low by the commissions, so cost of goods sold was too low when the grain was sold, and income was too high by the same amount.

Transport costs are deducted in measuring fair value, because location is a characteristic of the grain. Commissions are transaction costs, which belong to the sale, so they are not. Deducting them recorded the inventory too low. Its recorded amount becomes cost of goods sold when the grain is sold, so cost of goods sold was understated and Year 1 income overstated. In effect, the year escaped the cost of selling the grain.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01497">

On October 1, Year 1, Panda Industries acquired a business and recorded its 2,000 units of inventory at fair value. At October 1 and December 31, Year 1, the units' principal market shows a price of \$70, transport costs of \$4, and a sales commission of \$6 per unit. Panda uses the FIFO method and still holds all of the units at year-end. What amount of inventory write-down, if any, should Panda report for Year 1?

- \$0
  > This assumes that no write-down is needed because the market price did not change. Net realizable value also takes off the \$6 commission, which fair value left in, so it is below the recorded amount.
- \$8,000
  > This is the transport cost: \$4 × 2,000. Fair value and net realizable value both take off transport, so it does not make them differ.
- [o] \$12,000
  > The units were recorded at \$70 - \$4 = \$66 each, and their net realizable value is \$70 - \$4 - \$6 = \$60, so the write-down is \$6 × 2,000.
- \$20,000
  > This compares net realizable value with the \$70 market price: \$10 × 2,000. The units were recorded at fair value, \$66, which had already taken off the \$4 of transport.

Inventory acquired in a business combination is recorded at fair value: the principal market's price less transport, \$70 - \$4 = \$66 a unit. The commission is a transaction cost, so it is not deducted. At year-end, inventory under FIFO is reported at the lower of cost and net realizable value. Net realizable value takes off every cost of selling, the commission included: \$70 - \$4 - \$6 = \$60. The write-down is (\$66 - \$60) × 2,000 = \$12,000.

```drawing
id: FIG-FAR-01493
# Two measures of one unit, a commission apart
text: A running total: Market price, $70; transport, minus $4; fair value, October 1, $66; sales commission, minus $6; NRV, December 31, $60. The $6 on each of 2,000 units is the $12,000 write-down.
bridge h=360 min=50 $
- (start) Market // price | 70
- Transport | -4
- (total) Fair value, // October 1 | 66
- Sales // commission | -6
- (total) NRV, // December 31 | 60
small The columns start at $50. The $6 on each of 2,000 units is the $12,000 write-down.
[phone]
table | Amount
- Market price | $70
- Transport | (4)
- (total) Fair value, October 1 | $66
- Sales commission | (6)
- (total) NRV, December 31 | $60
small The $6 on each of 2,000 units is the $12,000 write-down.
```

</MultipleChoice>

---

## Highest and Best Use {/* #highest-and-best-use */}

<Picture name="farmland" />

For a **nonfinancial asset**, such as land, a building, or equipment, fair value assumes the asset is put to its **highest and best use** by market participants. That is the use that is physically possible, legally permissible, and financially feasible, and that produces the highest value. The highest and best use may be to use the asset on its own or in combination with other assets. An entity's current use is presumed to be the highest and best use unless market or other factors suggest a different use would be worth more.

Grizzly Inc. owns land that it uses as a parking lot. As a parking lot, the land would sell for \$2,000,000. Zoning permits residential development, and market participants would pay \$3,000,000 for the land as a development site, after the cost of preparing it. The land's fair value is **\$3,000,000**, even though Grizzly plans to keep running the parking lot. For the same reason, an asset acquired in a business combination that the acquirer does not plan to use is still measured at the value market participants would get from it.

```drawing
id: FIG-FAR-00274
# The same land, worth more to others
text: Two uses of Grizzly's land. As a parking lot, which is what Grizzly plans, it would sell for $2,000,000. As a development site for homes, market participants would pay $3,000,000, and that is its fair value.
slide: far/13.7/plans
buckets h=250
- ![parking-lot] Grizzly keeps its parking lot
  - Worth $2,000,000
- ![home-sites] Others would build homes
  - Worth __$3,000,000__
```

The highest and best use concept does not apply to financial assets or to liabilities.

<MultipleChoice id="MCQ-FAR-00694">

Grizzly Inc. owns land with a warehouse, carried at \$900,000, that it plans to keep using. Market participants would pay \$1,500,000 for the property in its current use or \$2,000,000 for the land as a vacant residential site, which zoning permits. Demolishing the warehouse would cost \$200,000. If zoning permitted office towers, the land would sell for \$2,100,000, but no change in zoning is expected. What is the fair value of the property?

- \$1,500,000
  > This values the property in Grizzly's current use. The current use is presumed to be the highest and best use only until market participants would pay more for another use, and here they would pay more for residential development.
- [o] \$1,800,000
  > Residential development is physically possible, legally permissible, and financially feasible, and it yields the most: \$2,000,000 for the site less the \$200,000 cost of clearing it.
- \$2,000,000
  > This ignores the \$200,000 cost of demolishing the warehouse. A buyer pricing the land as a development site deducts the cost of preparing it.
- \$2,100,000
  > Office use is not legally permissible under the current zoning, and no change is expected, so market participants would not pay for it.

Fair value of a nonfinancial asset assumes its highest and best use by market participants: the use that is physically possible, legally permissible, and financially feasible and that produces the highest value. The office site fails the legal test. Of the permitted uses, residential development is worth \$2,000,000 - \$200,000 = \$1,800,000, more than the \$1,500,000 in current use, so fair value is \$1,800,000. Grizzly's plan to keep the warehouse and the property's carrying amount do not affect the measurement.

```drawing
id: FIG-FAR-01494
# The best use that the law allows, after demolition
text: Bars to compare. Current use, with the warehouse: $1,500,000. Homes, which zoning permits: $1,800,000 (fair value) and $200,000 (demolition). Offices, which zoning does not permit: $2,100,000 (does not count).
stack max=2100000 Current use, with the warehouse
- gray 1500000 $1,500,000
stack max=2100000 Homes, which zoning permits
- green 1800000 $1,800,000 ;; Fair value
- (hatch) 200000 $200,000 ;; Demolition
stack max=2100000 Offices, which zoning does not permit
- (hatch) 2100000 $2,100,000 ;; Does not count
```

</MultipleChoice>

### Comparing Two Uses of Land {/* #comparing-two-uses-of-land */}

<Picture name="demolition" />

To find the highest and best use, compare what buyers would pay for the property as it stands, with everything on it, and what they would pay for a site that is ready for the other use, **less** every cost of getting there. The higher amount is fair value.

The coffee company that Kodiak Corp. bought also owns a warehouse across town, on land where homes could be built:

| | Keep the warehouse | Build homes |
|---|---:|---:|
| What buyers would pay, once it is ready | \$900,000 | \$1,400,000 |
| Tearing the warehouse down | | (250,000) |
| Other costs to clear the site | | (50,000) |
| Value in this use | \$900,000 | \$1,100,000 |

Kodiak records the property at **\$1,100,000**. The other use has to pass three tests before it can set the price. The last one, **financially feasible**, means that the use would earn enough, after the cost of converting the property to it, to give buyers the return that they would require:

```drawing
id: FIG-FAR-00275
# When does another use set the price?
text: Three questions about another use, in order. Is it physically possible? Is it legally permissible? Is it financially feasible? If the answer to any of them is no, keep the present use. If all three are yes, use the other use if it is worth more.
slide: far/13.8/change
stairs
- Is it physically // possible? | No > Keep the present use
- Is it legally // permissible? | No > Keep the present use
- Is it financially // feasible? | No > Keep the present use
- (end) Use it, if it // is __worth more__
```

Now change one fact at a time:

- **The law does not allow homes there.** That use does not count, so fair value is \$900,000.
- **Homes would need a change in the zoning, and buyers expect it.** The use can count, but buyers would pay less than \$1,100,000, for the cost of the change and the risk that it is turned down.
- **Tearing down and clearing cost \$600,000 in all.** Homes are worth only \$800,000 then, so the best use is the warehouse, at \$900,000.
- **Kodiak plans to keep using the warehouse.** Nothing changes. Fair value is still \$1,100,000, because an owner's own plan does not count.

<Picture name="horses" />

The buyer who pays the most may want land for something else entirely. Churchill Downs, a company that runs racetracks, owned one on 326 acres in Arlington Heights, Illinois. In February 2023 it sold the property for \$197.2 million, more than twice its carrying amount of \$82.0 million, and the buyer was a football team, the Chicago Bears ([Form 10-K for 2023](https://www.sec.gov/Archives/edgar/data/20212/000002021224000055/R12.htm)). Neither number is a fair value measurement: one is the price of a sale, and the other comes from what the track had cost. The filing does not say what the land was worth as a racetrack.

<MultipleChoice id="MCQ-FAR-01498">

Grizzly Inc. owns farmland that market participants would buy for \$600,000 to farm. Similar land where zoning allows stores sells for \$1,000,000. Zoning does not allow stores on Grizzly's land, but market participants expect that to change, and they would pay \$850,000 for the land now, given the cost and risk of getting the change. Grizzly will keep farming the land, which it values at \$900,000 to its own operations. What is the land's fair value?

- \$600,000
  > This leaves out stores because zoning does not allow them yet. A use that needs a change in zoning can count when market participants expect the change and would pay for the chance of it.
- [o] \$850,000
  > This is what market participants would pay for the land now, with the expected change in zoning, its cost, and the risk that it is refused all in their price.
- \$900,000
  > This is the land's value to Grizzly's own operations. Fair value uses market participants' assumptions, not the entity's plans or its own estimate of value.
- \$1,000,000
  > This is the price of land that already has the zoning. Buyers would pay less for Grizzly's land, because the change still costs money and may be refused.

The highest and best use has to be legally permissible, but that takes in the legal limits as market participants see them. If they expect the zoning to change, a use that needs the change can set the price, at what they would pay today. The \$850,000 that they would pay is more than the \$600,000 for farming, so it is the land's fair value. It is below \$1,000,000 because of the cost and risk of getting the change.

```drawing
id: FIG-FAR-01495
# Buyers already pay for part of the expected change
text: Bars to compare. Similar land, where stores are allowed: $1,000,000. Grizzly's land, with the change expected: $850,000 (fair value) and $150,000 (cost and risk). Grizzly's land, to farm: $600,000.
stack max=1000000 Similar land, where stores are allowed
- gray 1000000 $1,000,000
stack max=1000000 Grizzly's land, with the change expected
- green 850000 $850,000 ;; Fair value
- (hatch) 150000 $150,000 ;; Cost and risk
stack max=1000000 Grizzly's land, to farm
- gray 600000 $600,000
```

</MultipleChoice>

### Assets That Are Worth More Together {/* #assets-that-are-worth-more-together */}

Equipment is often worth more beside the assets it works with than on its own. When that is its highest and best use, fair value assumes that the buyer already has those other assets, or can get them. Each asset is still measured and recorded by itself, as its own [unit of account](#unit-of-account), at what such a buyer would pay for that one asset.

<Picture name="far/13.8/two-buyers" />

The coffee company's plant has a roaster. Pulled out and sold as a used machine, it would bring \$200,000. A coffee company that had the rest of the plant would pay \$500,000 for it, in place and ready to run, so its fair value is \$500,000. That amount includes what it costs to bring a roaster there and install it, because a buyer would have to pay those costs too. The beans' transport cost came off because the beans still had to go to their market. The roaster is already where it will be used.

Sometimes different kinds of buyers would pay different amounts for each asset. Then find the buyers to whom **the group** is worth the most, and use their amounts for every asset in it. Two kinds of buyers want Kodiak's plant. Coffee companies have ordering software already, and investors do not:

| | Coffee companies would pay | Investors would pay |
|---|---:|---:|
| Roaster | \$500,000 | \$430,000 |
| Packing machine | 300,000 | 260,000 |
| Ordering software | 20,000 | 90,000 |
| The group | \$820,000 | \$780,000 |

The group is worth more to coffee companies, so their amounts count for all three assets. The software's fair value is **\$20,000**, although an investor would pay \$90,000 for it. The best price in each row adds up to \$890,000, and nobody would pay that.

Here are Kodiak's five assets from this purchase, each on a line of its own:

```statement
Kodiak Corp.
Assets from the Coffee Company
At fair value on the day of the purchase

| Fair value
Inventory (coffee beans) | $295,000
Warehouse property | 1,100,000
Roaster | 500,000
Packing machine | 300,000
Software | 20,000
---
  Total | $2,215,000
===
```

<MultipleChoice id="MCQ-FAR-01499">

Panda Industries acquired three assets of a bakery. Their highest and best use is together, as a group. Bakeries, which have billing software already, and investment funds, which do not, would pay the following for each asset as part of the group:

| | Bakeries | Investment funds |
|---|---:|---:|
| Oven | \$640,000 | \$560,000 |
| Slicing machine | 210,000 | 180,000 |
| Billing software | 30,000 | 110,000 |

What fair values should Panda report for the billing software and the oven, respectively?

- \$30,000; \$560,000
  > This takes the lower price for each asset, as if fair value called for caution. Both amounts have to come from one kind of buyer, the kind to whom the group is worth the most.
- [o] \$30,000; \$640,000
  > The group is worth \$880,000 to bakeries and \$850,000 to investment funds, so the bakeries' prices are used for every asset in it.
- \$110,000; \$560,000
  > These are the investment funds' prices. The funds would pay more for the software, but only \$850,000 for the whole group, against the bakeries' \$880,000.
- \$110,000; \$640,000
  > This takes the best price for each asset. The two prices come from different kinds of buyers, and nobody would pay both of them for the group.

When assets are worth the most as a group, first find the buyers who would pay the most for the whole group: bakeries, at \$640,000 + \$210,000 + \$30,000 = \$880,000, against \$560,000 + \$180,000 + \$110,000 = \$850,000 for investment funds. Then use those buyers' prices for every asset in the group. Each asset is still recorded by itself: the software at \$30,000, although a fund would pay \$110,000 for it, and the oven at \$640,000.

```drawing
id: FIG-FAR-01496
# The best buyer of the group sets every price
text: Bars to compare. Bakeries: $880,000 for all three: $640,000 (oven), $210,000 (slicer) and $30,000 (software). Investment funds: $850,000: $560,000 (oven), $180,000 (slicer) and $110,000 (software).
stack max=880000 Bakeries: $880,000 for all three
- green 640000 $640,000 ;; Oven
- gray 210000 $210,000 ;; Slicer
- green 30000 $30,000 ;; Software
stack max=880000 Investment funds: $850,000
- gray 560000 $560,000 ;; Oven
- gray 180000 $180,000 ;; Slicer
- gray 110000 $110,000 ;; Software
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01500">

Polar Co. measures the fair value of a used press, whose highest and best use is in its production line. Market participants with the rest of such a line could buy a similar press in the same condition for \$180,000, and then pay \$8,000 to bring it in and \$22,000 to install it. Removed from the line, Polar's press would bring \$150,000 from a dealer. What is its fair value?

- \$150,000
  > This is the price of the press on its own, out of the line. Its highest and best use is with the line's other equipment, so fair value assumes a buyer who would use it there.
- \$172,000
  > This deducts the cost of transport, \$180,000 - \$8,000, as for goods that still have to go to their market. The press is already where it will be used, so transport adds to what a buyer would pay for it.
- \$180,000
  > This is the price of a similar press that still has to be moved and installed. Polar's press is in place and ready to run, which saves a buyer those costs.
- [o] \$210,000
  > A buyer would have to spend this much to have a similar press in place and ready to run: \$180,000 + \$8,000 + \$22,000.

A nonfinancial asset may be worth the most in combination with other assets. Its fair value then assumes that the buyer has those assets, or can get them, and measures this one asset in place. The buyer's other choice is a similar press for \$180,000, plus \$8,000 to bring it in and \$22,000 to install it, so it would pay up to \$210,000 for Polar's press, installed and ready to run. The dealer's \$150,000 is for a press on its own.

```drawing
id: FIG-FAR-01497
# What a buyer saves by getting Polar's press in place
text: Bars to compare. Another press, ready to run: $210,000: $180,000 (similar press) and $30,000 (delivery and installation). Polar's press alone, from a dealer: $150,000.
stack max=210000 Another press, ready to run: $210,000
- gray 180000 $180,000 ;; Similar press
- green 30000 $30,000 ;; Delivery and installation
stack max=210000 Polar's press alone, from a dealer
- gray 150000 $150,000
```

</MultipleChoice>

---

## Unit of Account {/* #unit-of-account */}

<Picture name="machine-tags" />

The **unit of account** is the level at which an asset or liability is aggregated or disaggregated for measurement: a single share, a block of shares, a single machine, or a group of assets. Other standards set the unit of account; the fair value framework then measures the fair value of that unit.

For securities with a quoted price in an active market (Level 1, described below), the unit of account is the individual security. Fair value is the quoted price times the quantity held. No **blockage factor** (a discount for holding a block too large for the market to absorb at once) is allowed, at Level 1 or any other level, because the size of the holding is a characteristic of the holder, not of the asset.

The same logic applies to restrictions on sale. A restriction that is a characteristic of the security itself, and would pass to any buyer, is reflected in fair value. A **contractual sale restriction** that the holder agreed to, such as an underwriter's lock-up agreement, is a separate agreement, not part of the unit of account, so it is **not** considered in measuring fair value. Coming change: updated GAAP guidance (eligible for testing January 1, 2028) will require investment companies to consider contractual sale restrictions; other entities will continue to ignore them.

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

U.S. GAAP describes three approaches for measuring fair value. The entity uses whichever technique is appropriate and for which sufficient data are available, and it maximizes the use of observable inputs.

```drawing
id: FIG-FAR-00276
# Three approaches, three questions
text: Three approaches. The market approach asks what similar items sell for. The cost approach asks what it would cost to replace the asset. The income approach asks what future cash is worth today.
slide: far/13.7/ways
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

```drawing
id: FIG-FAR-01498
# What is left of a new machine's usefulness
text: A running total: New machine, today, $300,000; physical wear, minus $90,000; functional obsolescence, minus $20,000; economic obsolescence, minus $10,000; fair value, $180,000.
bridge h=360 $
- (start) New machine, // today | 300000
- Physical // wear | -90000
- Functional // obsolescence | -20000
- Economic // obsolescence | -10000
- (total) Fair // value | 180000
[phone]
table | Amount
- New machine, today | $300,000
- Physical wear | (90,000)
- Functional obsolescence | (20,000)
- Economic obsolescence | (10,000)
- (total) Fair value | $180,000
```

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

```drawing
id: FIG-FAR-01499
# The first payment is already a year away
text: A timeline. Today: Worth $126,795. After 1 year: $40,000. After 2 years: $40,000. After 3 years: $40,000. After 4 years: $40,000.
timeline 0..4
- 0 w=300 Today ;; Worth __$126,795__
- 1 w=260 After 1 year ;; $40,000
- 2 w=260 After 2 years ;; $40,000
- 3 w=260 After 3 years ;; $40,000
- 4 w=260 After 4 years ;; $40,000
```

</MultipleChoice>

#### Expected Cash Flows {/* #expected-cash-flows */}

<Picture name="coins" />

The patent example used one set of cash flows, the most likely amounts, discounted at a rate that includes a premium for the risk that they will turn out differently. That is the **discount rate adjustment technique**. When the amount or timing of the cash flows is uncertain, U.S. GAAP also describes an **expected present value technique**, which starts from the **expected cash flow**: the probability-weighted average of the possible outcomes. Risk is then reflected once, either by discounting the expected cash flows at a rate that adds market participants' risk premium to the risk-free rate, or by deducting a risk adjustment from the cash flows and discounting at the risk-free rate. Counting risk twice, or leaving it out, misstates fair value.

Panda Industries expects a contract to pay it \$100,000, \$200,000, or \$400,000 in one year, with probabilities of 20%, 50%, and 30%. The expected cash flow is \$20,000 + \$100,000 + \$120,000 = \$240,000. If market participants would discount expected cash flows like these at 5%, the risk-free rate plus a risk premium, fair value is \$240,000 × 0.952381 = \$228,571. The most likely amount, \$200,000, plays no part in this technique.

```drawing
id: FIG-FAR-00277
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

<Picture name="newspaper" />

Techniques are applied consistently from period to period. A change in technique, or in how one is applied (such as new weights for multiple techniques), is appropriate when it produces a measurement that is equally or more representative of fair value, for example because new markets develop, new information becomes available, information used before is no longer available, valuation techniques improve, or market conditions change. The revised measurement is accounted for as a **change in accounting estimate**, prospectively: it affects the period of the change and later periods, and prior periods are not restated. The disclosures normally required for a change in estimate are not required, but the fair value disclosures for Level 2 and Level 3 measurements describe the change in approach or technique and the reason for it.

Grizzly Inc. has valued its investment in a private company's shares with market multiples. In Year 3, reliable forecasts become available, and Grizzly switches to a discounted cash flow model, which gives a fair value \$50,000 lower. The \$50,000 decline is part of Year 3's change in fair value; the Year 1 and Year 2 amounts stand.

<MultipleChoice id="MCQ-FAR-00699">

In Year 2, because reliable long-term forecasts became available, Polar Co. changed from market multiples to a discounted cash flow model to measure its investment in a private company's shares. The new technique gives a fair value \$300,000 lower than the old one. How should Polar account for the change?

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

Not all fair values are equally reliable. A quoted price for the identical asset in an active market leaves little room for judgment; a model built on management's own forecasts leaves a lot. U.S. GAAP ranks the **inputs** to a measurement in three levels:

| Level | Inputs | Examples |
|---|---|---|
| **Level 1** | **Unadjusted** quoted prices for **identical** assets or liabilities in **active** markets that the entity can access at the measurement date | Stock traded on the New York Stock Exchange (NYSE); exchange-traded commodity futures |
| **Level 2** | Observable inputs other than Level 1 prices: quoted prices for **similar** items in active markets, quoted prices for identical or similar items in **inactive** markets, and observable inputs such as interest rates, yield curves, and credit spreads | Interest rate swap valued with the Secured Overnight Financing Rate (SOFR) yield curve; corporate bond priced from Treasury rates plus an observed credit spread; real estate valued from comparable sales |
| **Level 3** | **Unobservable** inputs that reflect the entity's own assumptions about what market participants would use | Private company valued with internal cash flow projections; reporting unit valued for a goodwill impairment test using internal forecasts |

A measurement is classified **in its entirety** at the **lowest level input that is significant** to it. If a measurement uses mostly Level 2 inputs but a significant Level 3 input, the whole measurement is Level 3.

```drawing
id: FIG-FAR-00278
# Two questions find the level
text: Two questions, in order. Is it an unadjusted price, quoted for the identical item in an active market? If so, it is Level 1. Can every significant input be observed? If so, it is Level 2. Otherwise, it is Level 3.
fork
- Is it an unadjusted price for the identical item in an active market? | Yes > Level 1
- Can every significant input be observed in a market? | Yes > Level 2
- (end) Level 3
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

<RealExample logos="travelers" title="An insurer's bonds at Levels 1, 2, and 3">

One portfolio can have bonds at all three levels. At the end of 2025, Travelers, an insurance company, held about \$89.8 billion of bonds. About \$3.9 billion was at Level 1, nearly all of it in U.S. Treasury bonds. About \$85.6 billion was at Level 2, where a price taken from similar bonds belongs, and that included all \$31.4 billion of its bonds of states and cities. Only about \$0.3 billion, in corporate and other bonds, was at Level 3 ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/86312/000008631226000065/R73.htm)).

</RealExample>

<RealExample logos="google, spacex" title="When a private company goes public">

<Picture name="rocket" />

The level of an item can change as its market does. Alphabet, Google's parent, owned shares of SpaceX while it was a private company, with no quoted price. Alphabet puts private shares that it has remeasured at Level 2 or Level 3. Then SpaceX went public. At June 30, 2026, Alphabet reported about \$94.1 billion of SpaceX shares, all at Level 1, even though most of them were under short-term restrictions on their sale ([Form 10-Q for the second quarter of 2026](https://s206.q4cdn.com/479360582/files/doc_financials/2026/q2/GOOG-10-Q-Q2-2026.pdf)).

</RealExample>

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

### Level 1 Adjustments and Bid-Ask Spreads {/* #level-1-adjustments-and-bid-ask-spreads */}

Two pricing rules under the fair value framework frequently appear on the exam alongside the hierarchy:

- **Level 1 adjustment rule:** A quoted price in an active market for an identical asset or liability is the most reliable evidence of fair value and must be used **without adjustment** whenever available. An entity **never** adjusts a Level 1 quoted price for a **blockage factor** (a discount for selling a large block of securities at once). Except in narrow circumstances (such as when a significant event occurs after market close but before the measurement date), **any adjustment to a Level 1 quoted price drops the entire measurement to a lower level** of the hierarchy: **Level 2** if the adjustment uses observable inputs, or **Level 3** if it relies on significant unobservable inputs.
- **Bid-ask spread:** When an asset or liability has both a bid price (what buyers will pay) and an ask price (what sellers will accept), the entity measures fair value using the **price within the bid-ask spread that is most representative of fair value** in the circumstances, regardless of whether the input is Level 1, Level 2, or Level 3. Using the bid price for asset positions and the ask price for liability positions is permitted but not required. **Mid-market pricing** (the midpoint of the bid-ask spread) or another pricing convention used by market participants is also **permitted as a practical expedient**.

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

```drawing
id: FIG-FAR-01500
# The more judgment, the more Kodiak has to say
text: A table. Fair value and level, Level 1: Yes; Level 2: Yes; Level 3: Yes. Technique and inputs, Level 2: Yes; Level 3: Yes. Figures for unobservable inputs, Level 3: Yes. From beginning to ending balance, Level 3: Yes. The last line is only for items remeasured every period.
table What is disclosed | Level 1 | Level 2 | Level 3
- Fair value and level | Yes | Yes | Yes
- Technique and inputs | | Yes | Yes
- Figures for unobservable inputs | | | Yes
- From beginning to ending balance | | | __Yes__
small The last line is only for items remeasured every period.
```

</MultipleChoice>

---

## Scope Exceptions and the NAV Practical Expedient {/* #scope-exceptions-and-the-nav-practical-expedient */}

Some measurements that look like fair value are outside the fair value framework. Share-based payment awards and lease classification and measurement follow their own standards, and measurements such as net realizable value for inventory resemble fair value but are not fair value.

Within its scope, the fair value framework offers one practical expedient. For investments in certain funds without readily determinable fair values, such as hedge funds and private equity funds, an entity may measure fair value at the fund's **net asset value (NAV) per share**. Investments measured this way are **not** classified within the fair value hierarchy.

<MultipleChoice id="MCQ-FAR-00702">

Which of the following fair value measurements at December 31, Year 1, should Kodiak Corp. classify within Level 2 of the fair value hierarchy?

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

### Reporting a Fund at Net Asset Value {/* #reporting-a-fund-at-net-asset-value */}

<Picture name="locked-fund" />

A fund's net asset value per share is what it owns, less what it owes, divided by its shares or units. An investor may use it in place of its own estimate when:

- **The fund has no readily determinable fair value.** Its units have no price on an exchange, and no published price at which investors buy and sell. A mutual fund fails this test, because it publishes a price per share and deals with investors at that price. Its shares are measured at that price and go in the hierarchy.
- **The fund carries its own investments at fair value,** as investment companies do.
- **The NAV is from the investor's own measurement date.** If the fund's last NAV is older, or was not based on fair values, the investor first considers whether it needs an adjustment, for example for what the markets did in the meantime.

The expedient is optional. The investor chooses it one investment at a time and applies it to its whole position, except for units that it will probably sell for some other amount. Units that are not measured with the expedient get a fair value like any other investment's, and a level in the hierarchy.

<Picture name="buy-back" />

Bear Co. paid \$100,000 for 2,000 units of Summit Fund, a private fund over which it has no significant influence. At December 31, Year 1:

- **The fund:** investments at a fair value of \$53,000,000, less liabilities of \$2,000,000, leave net assets of \$51,000,000. With 1,000,000 units, NAV is **\$51** a unit.
- **Bear's balance sheet:** 2,000 × \$51 = **\$102,000**.
- **Bear's income statement:** an unrealized gain of \$2,000.

In the note on fair value, the fund stands on a line of its own, below the three levels, so that the total agrees with the balance sheet:

```statement
Bear Co.
Investments at Fair Value
December 31, Year 1

| Fair value
Level 1: listed shares | $300,000
Level 2: corporate bonds | 150,000
Level 3: shares of a private company | 50,000
---
  Total in the three levels | 500,000
Fund measured at net asset value | 102,000
---
  Investments on the balance sheet | $602,000
===
```

The note also says what a level would not: what the fund invests in, when investors can take their money out, and how much more Bear has promised to put in.

<RealExample logos="yale" title="Most of a university's investments have no level">

At June 30, 2026, Yale University had about \$59.3 billion of investments. Only about \$9.0 billion of it was in Levels 1, 2, and 3. The other \$50.3 billion, about 85%, was measured at net asset value, including about \$15.3 billion of venture capital and \$11.5 billion of leveraged buyouts. Yale shows it on a line of its own, "not part of a leveling category" ([audited financial statements for the year](https://your.yale.edu/media/4641/download?inline)).

```drawing
id: FIG-FAR-00279
# Yale's investments, in the levels and outside them
text: A bar of Yale's $59.3 billion of investments at June 30, 2026, in two parts. $9.0 billion is in Levels 1, 2, and 3. $50.3 billion is measured at net asset value, outside the levels.
slide: far/13.9/fund/5
stack max=59.3 $59.3 billion of investments, June 30, 2026
- gray 9.0 $9.0 billion ;; In the levels
- green 50.3 __$50.3 billion__ ;; At net asset value
```

</RealExample>

<MultipleChoice id="MCQ-FAR-01501">

Bear Co. holds each of the following investments and has no significant influence over any of them. Which of them may Bear measure at net asset value per share as a practical expedient?

- [o] Units of a private equity fund that carries its investments at fair value
  > The fund is private, so its units have no published price, and it carries its investments at fair value, so its net asset value is based on fair values. Bear may use it.
- Shares of a mutual fund that sells and redeems them at a price it publishes daily
  > A published price at which investors buy and sell is a readily determinable fair value. The shares are measured at that price, and the expedient is not available.
- Listed shares of a closed-end fund that trade below their net asset value
  > Shares listed on an exchange have a readily determinable fair value, their quoted price. Bear uses that price even though net asset value is higher.
- An interest in a private partnership that carries its land at historical cost
  > A net asset value that rests on historical cost is not based on fair values. The expedient is for investments in funds that carry their own investments at fair value.

Net asset value per share may stand in for fair value when two conditions hold: the investment has no readily determinable fair value, and the fund carries its own investments at fair value, as investment companies do. Only the private equity fund meets both. The mutual fund and the closed-end fund have prices that anyone can see, and the partnership's net assets are not measured at fair value. The expedient is optional, and Bear chooses it investment by investment.

```drawing
id: FIG-FAR-01501
# Two questions before net asset value may stand in
text: Questions in order. Does it have a price that anyone can look up? If yes: Mutual fund and closed-end fund: use the price. Are its own investments carried at fair value? If no: Partnership: no. At the end: Private equity fund: Bear may.
fork
- Does it have a price that anyone can look up? | Yes > Mutual fund and closed-end fund: use the price
- Are its own investments carried at fair value? | No > Partnership: no
- (end) Private equity fund: __Bear may__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01502">

Cub Entertainment bought 4,000 units of a private fund for \$52 each and measures them at net asset value per unit as a practical expedient. At December 31, Year 2, the fund has 1,000,000 units outstanding, investments with a cost of \$50,000,000 and a fair value of \$66,000,000, and liabilities of \$6,000,000. What amount should Cub report for its investment in its December 31, Year 2, balance sheet?

- \$176,000
  > This uses the cost of the fund's investments: (\$50,000,000 - \$6,000,000) ÷ 1,000,000 = \$44, times 4,000 units. Net asset value has to be based on the investments' fair value.
- \$208,000
  > This is what Cub paid: 4,000 × \$52. The investment is remeasured at each balance sheet date at the fund's current net asset value.
- [o] \$240,000
  > Net asset value is (\$66,000,000 - \$6,000,000) ÷ 1,000,000 = \$60 a unit, and 4,000 × \$60 = \$240,000.
- \$264,000
  > This leaves out the fund's liabilities: \$66,000,000 ÷ 1,000,000 = \$66, times 4,000 units. Net asset value is what the fund owns less what it owes.

A fund's net asset value per unit is the fair value of what it owns, less what it owes, divided by its units: \$66,000,000 - \$6,000,000 = \$60,000,000, and \$60,000,000 ÷ 1,000,000 = \$60. Cub's 4,000 units are reported at 4,000 × \$60 = \$240,000. In its note on fair value, Cub shows this amount on a line of its own, outside Levels 1, 2, and 3, so that the total agrees with the balance sheet.

</MultipleChoice>

---

## Fair Value Option {/* #fair-value-option */}

<Picture name="cement-paw" />

Under U.S. GAAP, an entity may **elect** to measure many financial assets and financial liabilities at fair value, with changes in fair value reported in earnings. The election is made instrument by instrument, generally when the instrument is first recognized, and it is **irrevocable**.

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
id: FIG-FAR-00280
# The cause of the decline decides where the gain goes
text: A bar of the $20,000 decline in the note's fair value, in two parts. $15,000 comes from market interest rates and goes to net income. $5,000 comes from Cub's own credit and goes to OCI.
slide: far/13.7/debt/5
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

<Picture name="loan" />

The fair value option is available for most recognized financial assets and financial liabilities: investments in debt securities, loans and notes receivable, bonds and notes payable, and investments in other companies that would otherwise be accounted for by the equity method. It is also available for firm commitments that involve only financial instruments. A few items are excluded, mostly because other standards already set how they are measured:

- An investment in a subsidiary (or a variable interest entity) that the entity must consolidate
- Obligations for pension and other postretirement benefits and other deferred compensation
- Financial assets and financial liabilities recognized under leases
- Demand deposit liabilities of banks and similar institutions
- Financial instruments the issuer classifies, in whole or in part, as equity

The option cannot be elected whenever the entity likes. It is chosen at specific events: when the entity first recognizes the item, when it enters into an eligible firm commitment, and when the accounting for an investment changes, for example when an investment first becomes subject to the equity method or when the entity stops consolidating a subsidiary but keeps an interest in it. Between those events, an item measured at cost or by the equity method stays that way, and an item measured under the option stays at fair value.

Polar Co. buys 25% of Kodiak Corp. and gains significant influence. On that date it may elect the fair value option for the investment instead of the equity method. If it does not, it cannot switch to fair value a year later because Kodiak's shares have risen.

```drawing
id: FIG-FAR-00281
# When the option is open, and when it is closed
text: A timeline of two years. On January 1, Year 1, a company makes an investment, and it can choose the option. On January 1, Year 2, the price has gone up, and it is too late to choose. On July 1, Year 2, the accounting for the investment changes, and the company has one more chance to choose.
slide: far/13.9/when
timeline 0..8 pad=0
- year green 0..4 Year 1
- year gray 4..8 Year 2
- 0 w=330 January 1 ;; The company makes an investment
- 4 w=330 January 1 ;; Its price has gone up
- 6 w=330 July 1 ;; Its accounting changes
buckets
- The first day
  - __Can choose__
- A year later
  - __=yellow Too late__
- A new event
  - __One more chance__
[phone]
timeline 0..8 pad=0
- year green 0..4 Year 1
- year gray 4..8 Year 2
- 0 January 1: __can choose__ ;; The company makes an investment
- 4 January 1: __=yellow too late__ ;; Its price has gone up
- 6 July 1: __one more chance__ ;; Its accounting changes
```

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

In Year 1, Bear Co. bought 10% of Polar Co.'s voting stock and measured it at fair value through net income. On July 1, Year 3, it bought another 20% and obtained significant influence. Bear prefers to measure its 30% interest at fair value instead of by the equity method. Which of the following is correct?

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

### What One Election Covers {/* #what-one-election-covers */}

<Picture name="bond-twins" />

An election covers **one instrument, and all of it**. An entity cannot choose fair value for part of a loan, such as its interest rate risk or some of its payments. But it can choose it for one loan and not for an identical one, or for only some of the bonds in a single issue. There are exceptions, where the election has to cover more:

- **Several advances on one contract,** as with a line of credit or a construction loan, that become part of one larger balance. The option applies to the whole balance.
- **An investment that would otherwise be on the equity method.** The option applies to all of the investor's eligible interests in that company, including a loan to it.
- **An insurance contract.** The option applies to every claim and obligation under it.

Two more points follow from carrying an item at fair value. Fees and other upfront costs of the item are **expensed as incurred**, not deferred. And the balance sheet keeps these amounts apart from similar items that are measured another way, on a line of their own or in parentheses.

<MultipleChoice id="MCQ-FAR-01503">

Kodiak Corp. is considering the fair value option for several of its financial instruments, on the date when each is first eligible. Which of the following elections may Kodiak make?

- For the interest rate risk of a note payable, but not for its credit risk
  > An election covers all of an instrument. An entity cannot choose fair value for one of its risks or for some of its payments.
- For the first of two advances on a construction loan that form a single balance
  > When several advances on one contract become part of one larger balance, the option applies to the whole balance, not to one advance.
- For its 30% equity method stake in Cub, but not for its eligible loan to Cub
  > An election for an investment that would otherwise be on the equity method covers all of the investor's eligible interests in that company, the loan included.
- [o] For one of two identical notes payable that it issued on the same day
  > The option is chosen instrument by instrument, so Kodiak may elect it for one note and leave an identical one at amortized cost.

The fair value option is elected for one instrument at a time, and for all of that instrument. So an entity may treat two identical notes differently, but it may not split one note into parts. In a few cases, one election has to cover more: a single balance made up of several advances, all of the eligible interests in a company that would otherwise be on the equity method, and every claim and obligation under an insurance contract.

</MultipleChoice>

### One Bond, With and Without the Option {/* #one-bond-with-and-without-the-option */}

On January 1, Year 1, Grizzly Inc. issues \$1,000,000 of five-year, 6% bonds at face value, with interest due every December 31. At December 31, Year 1, the bonds trade at 96, so their fair value is \$960,000. Of the \$40,000 decrease, \$30,000 comes from higher market interest rates and \$10,000 from Grizzly's own weaker credit. Leaving taxes aside:

| Year 1 | Without the option | With the option |
|---|---:|---:|
| Bonds payable, December 31 | \$1,000,000 | \$960,000 |
| Interest expense | (\$60,000) | (\$60,000) |
| Gain from market interest rates | | 30,000 |
| Effect on net income | (60,000) | (30,000) |
| OCI, from Grizzly's own credit | | 10,000 |
| Effect on comprehensive income | (\$60,000) | (\$20,000) |

With the option, Grizzly pays the same interest, and then records the change in fair value:

```journal
Dec 31, Year 1
Dr. Bonds payable[l] 40,000
    Cr. Unrealized gain (fair value option)[g] 30,000
    Cr. Other comprehensive income, own credit risk[oci] 10,000
```

- **Issue costs.** Suppose the bonds also cost \$20,000 to issue. With the option, the whole \$20,000 is an expense in Year 1. Without it, the \$20,000 reduces the bonds' carrying amount and becomes interest expense over the five years.
- **Splitting the change.** One accepted way is to work out how much of the change comes from a market rate, such as a risk-free or benchmark rate, and treat the rest as the entity's own credit. The entity uses the same method every period.
- **The other side.** Panda Industries owns \$100,000 of these bonds and has chosen the option for its investment. At 96, they are worth \$96,000, so it has a loss of \$4,000. All of it is in net income, the \$1,000 from Grizzly's weaker credit too. The OCI rule is only for an entity's own liabilities.

<Picture name="bond" />

The gain does not last. Grizzly still has to pay \$1,000,000 at the end of Year 5, so if it keeps the bonds until then, their fair value climbs back to face value. Leaving the issue costs out again, suppose they are worth \$975,000 at the end of Year 2, \$990,000 at the end of Year 3, and \$995,000 at the end of Year 4. Each increase is a loss. Over the five years the gains and losses add up to zero.

```drawing
id: FIG-FAR-00282
# Grizzly's bonds on the balance sheet over five years
text: A line chart of the bonds' amount on the balance sheet, in thousands of dollars. Without the option, it stays at $1,000 for all five years. With the option, it falls to $960 at the end of Year 1, and then climbs to $975, $990, $995, and back to $1,000 at the end of Year 5.
slide: far/13.9/later/2
chart h=560 x=0..5 y=940..1020:20 $ xt="0 Issued, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5" right=120
- line gray 0,1000 5,1000 at=1.1,1012 ;; Without the option
- line green 0,1000 1,960 2,975 3,990 4,995 5,1000 at=2.6,958 ;; With the option
- ring 5,1000
small Bonds payable, in thousands of dollars
[phone]
chart h=620 x=0..5 y=940..1020:20 $ xt="0 0, 1 1, 2 2, 3 3, 4 4, 5 5" right=60
- line gray 0,1000 5,1000 at=0.9,1012 ;; Without the option
- line green 0,1000 1,960 2,975 3,990 4,995 5,1000 at=2.2,956 ;; With the option
- ring 5,1000
small Bonds payable, in thousands of dollars, by the years since they were issued
```

If Grizzly instead buys all of the bonds back for \$960,000 on January 1, Year 2, the liability is already at that amount, so the purchase itself brings no gain or loss. But when a liability is gone, the amount from its own credit that is waiting in accumulated OCI moves to net income:

```journal
Jan 1, Year 2
Dr. Bonds payable[l] 960,000
    Cr. Cash[a] 960,000
```

```journal
Jan 1, Year 2
Dr. Other comprehensive income, own credit risk[oci] 10,000
    Cr. Gain on bonds, own credit risk[g] 10,000
```

<RealExample logos="morgan-stanley" title="When weaker credit counted as revenue">

In the third quarter of 2011, investors trusted Morgan Stanley's debt less, so the debt that it carried at fair value lost value. Under the rule at the time, the whole decrease counted in earnings. The bank's net revenues of \$9.9 billion included "positive revenue of \$3.4 billion, or \$1.12 per diluted share" from it, and its income from continuing operations was \$1.14 a diluted share ([earnings release of October 19, 2011](https://www.sec.gov/Archives/edgar/data/0000895421/000115752311005775/a50030597_ex991.htm)). Later GAAP rules then sent that part of the change to OCI. When it happened again in the first quarter of 2020, about \$3.8 billion after tax went to OCI. Net income was \$1.8 billion, and with OCI of \$5.0 billion in all, comprehensive income was \$6.8 billion ([Form 10-Q for the first quarter of 2020](https://www.sec.gov/Archives/edgar/data/895421/000089542120000323/R3.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-01504">

On January 1, Year 1, Kodiak Corp. issued \$3,000,000 of 5%, ten-year bonds at face value, paid \$40,000 of issue costs, and elected the fair value option for the bonds. Interest is due every December 31. In Year 1, the bonds' fair value fell by \$90,000 because of higher market interest rates and by \$30,000 because of Kodiak's weaker credit. By what amount did the bonds reduce Kodiak's Year 1 income before income taxes?

- \$64,000
  > This spreads the issue costs over ten years: \$150,000 + \$4,000 - \$90,000. Under the fair value option, issue costs are expensed as incurred.
- [o] \$100,000
  > Interest of \$150,000 and all \$40,000 of the issue costs are expenses, and the \$90,000 from market interest rates is a gain in net income: \$150,000 + \$40,000 - \$90,000.
- \$160,000
  > This puts the wrong part of the change in net income: \$150,000 + \$40,000 - \$30,000. The \$30,000 from Kodiak's own credit goes to other comprehensive income, and the \$90,000 is the gain.
- \$190,000
  > This leaves out the gain: \$150,000 + \$40,000. The part of the change that comes from market interest rates is reported in net income.

Three items reach income before income taxes in Year 1: interest of 5% × \$3,000,000 = \$150,000, issue costs of \$40,000, which are expensed as incurred when the fair value option is elected, and a gain of \$90,000 from higher market interest rates. The net reduction is \$150,000 + \$40,000 - \$90,000 = \$100,000. The \$30,000 decrease that comes from Kodiak's own weaker credit is reported in other comprehensive income.

```drawing
id: FIG-FAR-01502
# The gain from higher rates covers part of the costs
text: A running total: Interest, $150,000; issue costs, plus $40,000; gain from higher rates, minus $90,000; reduction in income, $100,000. The $30,000 from weaker credit goes to other comprehensive income.
bridge h=360 $
- (start) Interest | 150000
- Issue // costs | +40000
- Gain from // higher rates | -90000
- (total) Reduction // in income | 100000
small The $30,000 from weaker credit goes to other comprehensive income.
[phone]
table | Amount
- Interest | $150,000
- Issue costs | 40,000
- Gain from higher rates | (90,000)
- (total) Reduction in income | $100,000
small The $30,000 from weaker credit goes to other comprehensive income.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01505">

Polar Co. issued \$2,000,000 of bonds at face value on January 1, Year 1, and elected the fair value option for them. At December 31, Year 1, their fair value was \$1,900,000. Of the \$100,000 decrease, \$40,000 came from Polar's own weaker credit and \$60,000 from higher market interest rates. On January 1, Year 2, Polar bought all of them back for \$1,900,000. What amount of gain, if any, should Polar report in net income for Year 2?

- \$0
  > Polar paid exactly the liability's carrying amount, so the purchase itself brings no gain. But the amount from its own credit in accumulated other comprehensive income moves to net income when the bonds are gone.
- [o] \$40,000
  > When a liability under the fair value option is extinguished, the amount from the entity's own credit that has built up in accumulated other comprehensive income moves to net income.
- \$60,000
  > This is the part that came from market interest rates. Polar already reported it in net income in Year 1.
- \$100,000
  > This compares the price with the bonds' face amount, as if they were carried at amortized cost: \$2,000,000 - \$1,900,000. Under the option, they were already carried at \$1,900,000.

At December 31, Year 1, the bonds were already carried at their fair value of \$1,900,000. In Year 1, Polar reported \$60,000 of the decrease in net income and \$40,000 in other comprehensive income. Buying the bonds back for \$1,900,000 brings no gain by itself. But the liability is gone, so the \$40,000 that was waiting in accumulated other comprehensive income moves to net income:

```journal
Jan 1, Year 2
Dr. Bonds payable[l] 1,900,000
Dr. Other comprehensive income, own credit risk[oci] 40,000
    Cr. Cash[a] 1,900,000
    Cr. Gain on bonds, own credit risk[g] 40,000
```

```drawing
id: FIG-FAR-01503
# The credit part waits until the bonds are gone
text: A table. Net income, Year 1: $60,000; Year 2: $40,000. Other comprehensive income, Year 1: 40,000; Year 2: (40,000). Both, Year 1: $100,000; Year 2: $0.
table | Year 1 | Year 2
- Net income | $60,000 | __$40,000__
- Other comprehensive income | 40,000 | (40,000)
- (total) Both | $100,000 | $0
```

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

```drawing
id: FIG-FAR-01504
# The higher price leaves Grizzly with less
text: Bars to compare. East: $80 a unit: $75 (left for Grizzly) and $5 (costs). West: $84 a unit: $74 (left for Grizzly) and $10 (costs). Fair value is East's $80 less only the $4 of transport: $76.
stack max=84 East: $80 a unit
- green 75 $75 ;; Left for Grizzly
- gray 5 $5 ;; Costs
stack max=84 West: $84 a unit
- gray 74 $74 ;; Left for Grizzly
- gray 10 $10 ;; Costs
small Fair value is East's $80 less only the $4 of transport: $76.
```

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

Bear Co. elected the fair value option for a loan receivable from Panda Industries. It discounts the contractual cash flows at the Treasury yield curve plus the credit spread on Panda's actively traded bonds, with an insignificant adjustment, based on its own estimate, for the loan's lower liquidity. In which level of the fair value hierarchy should Bear classify the measurement?

- Level 1
  > Level 1 requires an unadjusted quoted price for the identical item in an active market. The loan has no quoted price; Panda's traded bonds are a different instrument, used only for their credit spread.
- [o] Level 2
  > The significant inputs, the Treasury yield curve and the credit spread observed on Panda's bonds, are observable, and the one unobservable input is not significant.
- Level 3
  > The liquidity adjustment is an unobservable input, but a measurement falls to Level 3 only when an unobservable input is significant to it.
- It is not classified in the hierarchy
  > Only investments measured at net asset value per share as a practical expedient fall outside the hierarchy. Items measured under the fair value option are classified like any other fair value measurement.

Bear uses an income approach technique, and the level comes from its inputs. A measurement is classified in its entirety at the lowest level input that is significant to it. The yield curve and the observed credit spread are observable Level 2 inputs; Bear's liquidity adjustment is a Level 3 input, but it is not significant, so the measurement stays in Level 2.

```drawing
id: FIG-FAR-01505
# Only the inputs that matter set the level
text: A table. Treasury yield curve, Level: 2; Significant?: Yes. Credit spread, Level: 2; Significant?: Yes. Liquidity adjustment, Level: 3; Significant?: No. The loan receivable, Level: 2.
table Input | Level | Significant?
- Treasury yield curve | 2 | Yes
- Credit spread | 2 | Yes
- Liquidity adjustment | 3 | __No__
- (total) The loan receivable | 2 |
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00710">

Kodiak Corp. made each of the following measurements during Year 2. Which of them is a nonrecurring measurement under the fair value measurement guidance, for which Kodiak must disclose the reason for the measurement?

- The grant-date value of stock options awarded to employees
  > Share-based payment awards are measured under their own standard, outside the fair value framework.
- The net realizable value used to measure its inventory
  > Net realizable value resembles fair value but is a different measure, outside the fair value framework.
- The fair value of equipment used to classify a lease
  > Fair value used to classify or measure a lease follows lease accounting rules, outside the fair value framework.
- [o] The fair value of a building written down for impairment
  > An impaired long-lived asset is written down to fair value under the fair value framework, and only when an impairment occurs, so the measurement is nonrecurring.

The fair value framework applies wherever another standard calls for fair value, with exceptions: share-based payment awards and lease classification and measurement follow their own standards, and net realizable value for inventory is not fair value. The impaired building is measured at fair value in the period of the impairment only, which makes it a nonrecurring measurement. Besides its level and, for Level 2 and Level 3, the techniques and inputs used, Kodiak discloses the reason for the measurement.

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

```drawing
id: FIG-FAR-01506
# It is the borrower's credit, not Grizzly's own
text: Bars to compare. Grizzly holds the note: the loss in Year 2: $30,000 (all in net income). If Grizzly owed it: the gain: $12,000 (in net income) and $18,000: own credit (in other comprehensive income).
stack max=30000 Grizzly holds the note: the loss in Year 2
- green 30000 $30,000 ;; All in net income
stack max=30000 If Grizzly owed it: the gain
- gray 12000 $12,000 ;; In net income
- dark 18000 $18,000: own credit ;; In other comprehensive income
```

</MultipleChoice>
