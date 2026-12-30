---
chapter: far-investments
---

## debt-security-categories
title: Debt security categories
section: debt-securities

Debt securities: three categories

???

- **Trading:** buy and sell for short-term profit.
- **Held-to-maturity (HTM):** positive intent **and ability** to hold until maturity.
- **Available-for-sale (AFS):** hold, but may sell.

The security is classified when it is acquired.

## debt-security-measurement
title: Debt security measurement
section: debt-securities

Trading vs. AFS vs. HTM debt: measurement

???

| Category | Reported at | Unrealized gains and losses |
|---|---|---|
| Trading | Fair value | Net income |
| AFS | Fair value | OCI, except credit losses |
| HTM | Amortized cost | Not recognized |

## trading-year-end-entry
title: Trading security at year-end
section: trading-securities

Trading bonds bought for \$50,000, fair value \$53,000 at year-end.

Year-end entry?

???

```journal
Dr. Investment in trading securities[a] 3,000
Cr. Unrealized holding gain (net income)[g] 3,000
```

The same rise on available-for-sale bonds would be credited to **OCI** instead.

## afs-year-end-entry
title: AFS security at year-end
section: available-for-sale-securities

AFS bonds bought at par for \$100,000. Fair value \$94,000; market rates rose, and no credit loss exists.

Year-end entry?

???

```journal
Dr. Unrealized loss on AFS (OCI)[oci] 6,000
Cr. Investment in AFS securities[a] 6,000
```

No allowance and no effect on net income, as long as the investor does not intend to sell and will not have to sell before recovery.

## afs-decline-split
title: Reporting an AFS decline
section: available-for-sale-securities

AFS bonds: amortized cost \$80,000, fair value \$71,000, credit loss \$6,000. No intent or need to sell.

How reported?

???

**\$6,000 in net income**, through an allowance, and **\$3,000 in OCI**:

```journal
Dr. Credit loss expense[x] 6,000
Dr. Unrealized loss on AFS (OCI)[oci] 3,000
Cr. Allowance for credit losses (AFS)[ca] 6,000
Cr. Investment in AFS securities[a] 3,000
```

## afs-allowance-limit
title: Limit on the AFS allowance
section: available-for-sale-securities

AFS bond: amortized cost \$50,000, fair value \$46,000, expected credit losses \$7,000.

Maximum allowance?

???

**\$4,000.** The allowance on an AFS security cannot exceed the amount by which fair value is below amortized cost, because the investor could always sell the security at fair value.

## afs-intent-to-sell
title: AFS decline entirely in net income
section: available-for-sale-securities

AFS debt decline: when does all of it go to net income?

???

When the investor **intends to sell** the security, or **more likely than not will be required to sell** it before recovering its amortized cost. The amortized cost basis is written down to fair value.

## afs-sale-reclassification
title: Selling an AFS bond
section: available-for-sale-securities

AFS bond: amortized cost \$50,000, carried at \$56,000, sold for \$58,000.

Gain in net income, and effect on AOCI?

???

**An \$8,000 gain:** proceeds minus **amortized cost**, not minus the carrying amount.

The \$6,000 unrealized gain already recorded in OCI is removed with a **reclassification adjustment**, so it is not counted twice in comprehensive income.

## htm-interest-income
title: HTM interest income
section: held-to-maturity-securities

HTM bond: \$100,000 face, 5% annual interest, bought for \$96,000 to yield 6%.

First-year interest income and carrying amount?

???

Interest income is **\$5,760** (\$96,000 × 6%), and the carrying amount is **\$96,760**:

```journal
Dr. Cash[a] 5,000
Dr. Investment in HTM securities[a] 760
Cr. Interest income[r] 5,760
```

Use the market rate on the carrying amount for income, and the stated rate on face for cash.

## htm-premium-bond
title: HTM bond bought at a premium
section: held-to-maturity-securities

HTM bond: \$100,000 face, 8% annual interest, bought for \$104,000 to yield 7%.

First-year interest income and carrying amount?

???

**Interest income \$7,280; carrying amount \$103,280.**

Income is \$104,000 × 7%. The cash received is \$8,000, so \$720 of premium is amortized, which **lowers** both the income below the cash and the carrying amount toward face.

## htm-credit-loss-entry
title: HTM allowance entry
section: held-to-maturity-securities

HTM bond: amortized cost \$96,600, fair value \$93,000, lifetime expected credit losses \$1,200.

Amount reported?

???

**\$95,400**: \$96,600 less the \$1,200 allowance. Fair value is ignored.

```journal
Dr. Credit loss expense[x] 1,200
Cr. Allowance for credit losses (HTM)[ca] 1,200
```

## htm-vs-afs-credit-losses
title: HTM vs. AFS credit losses
section: held-to-maturity-securities

Allowance for credit losses: HTM vs. AFS

???

**HTM:** lifetime expected credit losses under CECL, recorded from the date of purchase.

**AFS:** credit losses only when fair value is below amortized cost, and never more than that difference.

Both go through net income.

## htm-tainting
title: Selling an HTM security early
section: held-to-maturity-securities

HTM security sold early: effect on other HTM securities

???

It can be **tainted**: the sale calls into question the intent to hold the other HTM securities and can force the entire portfolio into available-for-sale.

One narrow exception is a significant deterioration in the issuer's credit.

## afs-discount-bond
title: AFS discount bond
section: available-for-sale-bonds-bought-at-a-discount-or-premium

AFS bond bought for \$90,000. Year-end amortized cost \$91,500, fair value \$95,000.

Unrealized gain in OCI?

???

**\$3,500**, which is fair value minus **amortized cost**. The other \$1,500 of the rise is discount amortization, already reported in interest income.

Interest income on an AFS bond is always based on amortized cost, never on fair value.

## afs-gap-from-year-to-year
title: AFS gap from year to year
section: following-one-bond-from-year-to-year

AFS bond: \$2,000 unrealized gain in AOCI at last year-end. Now amortized cost \$47,000, fair value \$44,000.

This year's OCI, with no credit loss?

???

**\$5,000 loss.** The books need a \$3,000 loss (\$44,000 - \$47,000) and have a \$2,000 gain.

The gap between fair value and amortized cost is a **balance**. OCI for the year is only the change in it.

## afs-credit-loss-measurement
title: Measuring an AFS credit loss
section: a-credit-loss-in-a-later-year

AFS bond's credit loss: how measured?

???

**Amortized cost** less the **present value of the cash flows expected**, discounted at the bond's effective rate.

It goes to net income through an allowance, which stops at the amount by which fair value is below amortized cost.

## afs-allowance-after-recovery
title: AFS allowance and a price recovery
section: a-credit-loss-in-a-later-year

AFS bond's price recovers: what happens to the allowance?

???

It can be no more than the amount by which fair value is still below amortized cost, so any excess is **reversed through credit loss expense**.

It never goes below zero. Once fair value passes amortized cost, the rest of the rise goes to OCI.

## afs-sale-with-allowance
title: Selling a bond with an allowance
section: selling-a-bond-that-has-an-allowance

AFS bond: amortized cost \$60,000, allowance for credit losses \$5,000, sold for \$52,000.

Loss on the sale?

???

**\$3,000** = (\$60,000 - \$5,000) - \$52,000.

The loss counts from amortized cost **less the allowance**, because the \$5,000 was in net income when the allowance was recorded.

## afs-bond-paid-at-maturity
title: AFS bond paid in full
section: a-gap-that-closes-by-itself

AFS bond kept until paid in full: unrealized loss in AOCI

???

It **reverses through OCI**, with nothing reclassified into net income. Fair value and amortized cost both reach the face amount on the last day.

Over the bond's life, OCI adds up to zero, and net income has only the interest.

## transfer-into-trading
title: Transfer into trading
section: transfers-between-categories

Debt security moved **into trading**: unrealized gain

???

Every transfer is recorded at **fair value** on the transfer date. Into trading, the unrealized gain goes to **net income at once**, including any amount held in AOCI.

The gain goes where the new category would have put it.

## transfer-htm-and-afs
title: Transfers between HTM and AFS
section: transfers-between-categories

Unrealized gain on transfer: HTM to AFS vs. AFS to HTM

???

**HTM to AFS:** recognized in **OCI**.

**AFS to HTM:** **stays in AOCI** and is amortized over the security's remaining life as an adjustment of yield.

## equity-securities-measurement
title: Equity securities measurement
section: equity-securities

Stock held without significant influence: measurement

???

At **fair value through net income**, with dividends reported as dividend income. There is **no available-for-sale category** for equity securities, so their unrealized gains and losses do not go to OCI.

## equity-security-sale-gain
title: Equity security sale gain
section: equity-securities

Stock bought for \$20,000, fair value \$26,000 at end of Year 1, sold in Year 2 for \$29,000. No influence.

Year 2 gain?

???

**\$3,000.** The carrying amount is already \$26,000, because the \$6,000 gain went to net income in Year 1. The gain on sale is only the change since the last remeasurement.

## measurement-alternative
title: Measurement alternative
section: the-measurement-alternative

Measurement alternative for equity securities

???

Those with **no readily determinable fair value**, such as shares of a private company. An entity may elect it investment by investment.

$$
\begin{aligned}
& \text{Cost} \pm \text{Observable price changes} \\
& \quad - \text{Impairment}
\end{aligned}
$$

Price changes count only from orderly transactions for the identical or a similar security of the same issuer.

## significant-influence
title: Significant influence
section: equity-method-investments

Equity method: when used?

???

When it has **significant influence** over the investee's operating and financial policies, but not control. Owning **20% to 50%** of the voting stock creates a **rebuttable** presumption.

Evidence can overcome the presumption, and significant influence can exist below 20%.

## significant-influence-indicators
title: Significant influence indicators
section: equity-method-investments

Significant influence: five indicators besides ownership

???

1. Representation on the board of directors
2. Participation in policy-making
3. Material transactions between the two companies
4. Interchange of managerial personnel
5. Technological dependency

## equity-method-carrying-amount
title: Equity method carrying amount
section: core-mechanics

25% stake bought for \$400,000, equity method. Investee earns \$120,000, pays dividends of \$40,000.

Income and ending investment?

???

Income is **\$30,000** (25% × \$120,000), and the investment is **\$420,000**: \$400,000 + \$30,000 - \$10,000 of dividends.

Dividends reduce the investment. They are not income.

## equity-method-suspended-losses
title: Equity method suspended losses
section: core-mechanics

Equity method investment at zero, \$25,000 of losses unrecognized. Share of this year's income \$40,000.

Income recognized?

???

**\$15,000.** The first \$25,000 absorbs the losses not recognized while the method was suspended.

An investor generally stops recording losses at zero, unless it has guaranteed the investee's obligations or committed to provide more support.

## equity-method-loss-order
title: Order of losses past the stock
section: losses-beyond-the-common-stock

Investor holds common stock, preferred stock, and a loan: order of equity method losses?

???

**Common stock, then preferred stock, then the loan.** What would be paid last if the investee closed goes first.

Later profits go back in the opposite order: losses never recorded, the loan, the preferred stock, and last the common stock.

## equity-method-losses-past-zero
title: When losses go on past zero
section: losses-beyond-the-common-stock

Investment and loans at zero: two cases for recording more losses

???

- The investor **guaranteed the investee's debts or committed to more support**: a liability, up to that amount.
- The investee's **quick return to profit seems assured**, as after one isolated loss.

## equity-method-entries
title: Equity method entries
section: core-mechanics

30% equity method investee earns \$200,000 and pays \$50,000 of dividends.

Investor's two entries?

???

```journal
Dr. Investment in investee[a] 60,000
Cr. Equity in earnings of investee[r] 60,000
```

```journal
Dr. Cash[a] 15,000
Cr. Investment in investee[a] 15,000
```

## investee-preferred-dividends
title: Investee preferred dividends
section: investee-preferred-stock-and-other-comprehensive-income

Equity method: investee's preferred dividends

???

Deduct them from the investee's net income **before** applying the ownership percentage.

- **Cumulative** preferred: deduct the year's dividends, whether or not declared.
- **Noncumulative** preferred: deduct only the dividends declared.

## investee-oci
title: Investee OCI
section: investee-preferred-stock-and-other-comprehensive-income

Equity method investee's OCI: investor's share of the gain is \$5,000. Entry?

???

In the **investor's own OCI**, not in equity in earnings, with an increase in the investment account:

```journal
Dr. Investment in investee[a] 5,000
Cr. Share of investee's OCI[oci] 5,000
```

## equity-method-excess-treatment
title: Equity method excess treatment
section: excess-of-cost-over-book-value

Equity method: excess over book value, by type of asset

???

- **Depreciable assets:** amortize over the remaining useful life.
- **Inventory:** expense as the investee sells it.
- **Land:** not amortized.
- **Goodwill:** not amortized and not tested separately for impairment.

Amortizing or expensing the excess reduces equity method income and the investment.

## equity-method-goodwill-computation
title: Equity method goodwill computation
section: excess-of-cost-over-book-value

25% bought for \$500,000. Book value \$1,600,000, equipment worth \$80,000 more, 10 years left.

Goodwill and yearly amortization?

???

**Goodwill \$80,000; amortization \$2,000 a year.**

- Total excess: \$500,000 - (25% × \$1,600,000) = \$100,000
- Equipment: 25% × \$80,000 = \$20,000, or \$2,000 a year
- Goodwill: \$100,000 - \$20,000 = \$80,000, not amortized

## equity-method-income-with-excess
title: Equity method income with excess cost
section: excess-of-cost-over-book-value

30% investee earns \$200,000. Investor's excess cost: \$60,000 for a building (10 years left), \$90,000 goodwill.

Equity in earnings?

???

**\$54,000**: 30% × \$200,000 = \$60,000, less \$60,000 ÷ 10 = \$6,000 of building excess.

Goodwill is not amortized. The \$6,000 also reduces the investment account.

## equity-method-impairment
title: Equity method impairment
section: excess-of-cost-over-book-value

Equity method investment: when is it impaired?

???

When its value has an **other-than-temporary decline** below the carrying amount. The investment is evaluated **as a whole**.

The goodwill inside it is never tested separately.

## equity-method-intra-entity-profit
title: Equity method intra-entity profit
section: intra-entity-profits

Koala sells goods to its 40% equity method investee at \$50,000 profit. Half unsold at year-end.

Profit eliminated?

???

**\$10,000:** 40% × (\$50,000 × 50%). Koala reduces equity in earnings and the investment account, and recognizes the profit when the goods are resold to outsiders.

The investor eliminates **its percentage** of the unrealized profit, whether the sale is downstream or upstream.

## moving-to-equity-method
title: Moving to the equity method
section: moving-to-the-equity-method

Moving to the equity method, stake 15% to 25%: how applied, and opening balance?

???

**Prospectively**, with no restatement of prior periods. The opening balance is the **carrying amount (fair value) of the shares already held plus the cost of the new shares**.

Past fair value changes are already in earnings, so nothing is reclassified.

## old-shares-with-no-quoted-price
title: Old shares with no quoted price
section: the-day-the-equity-method-starts

10% stake, no quoted price, at its \$40,000 cost. Another 20% costs \$120,000 and brings significant influence.

Opening equity method balance?

???

**\$180,000.** The new price, \$6,000 for each 1%, is an observable price for the old shares too. They go to \$60,000 first, with a **\$20,000 gain** in net income.

\$60,000 + \$120,000 = \$180,000

## selling-equity-method-shares
title: Selling equity method shares
section: selling-an-equity-method-investment

Equity method investment \$300,000 on January 1, plus \$20,000 share of income to April 1. Half sold then for \$175,000.

Gain?

???

**\$15,000.** First bring the equity method up to the date of sale: \$300,000 + \$20,000 = \$320,000. Half of that, \$160,000, is the carrying amount of the shares sold.

## loss-of-significant-influence
title: Loss of significant influence
section: selling-an-equity-method-investment

Significant influence lost: accounting for shares kept

???

They **keep their carrying amount**, with no retroactive adjustment. From then on, they are accounted for as **equity securities** rather than under the equity method.

## shares-kept-after-the-equity-method
title: Shares kept when the method stops
section: the-day-the-equity-method-stops

Equity method stops: first measurement of the shares kept

???

**Quoted price:** to **fair value the same day**, with the difference in net income.

**No quoted price** (measurement alternative): no change, unless there is an observable price, such as the sale itself.

Their part of any related AOCI is offset against the carrying amount first.

## investee-sells-shares-to-others
title: Investee sells shares to others
section: the-day-the-equity-method-stops

Investor carries 24% of \$500,000 of net assets. The investee sells new shares to others for \$300,000, and the stake falls to 18%.

Gain or loss?

???

**\$24,000 gain** in net income: 18% × \$800,000 = \$144,000, less the \$120,000 carrying amount.

The investor accounts for it as if it had **sold part of its stake**.

## dividends-received-by-method
title: Dividends received by method
section: comparing-fair-value-and-the-equity-method

Investee's dividends: fair value vs. equity method

???

**Fair value:** dividend income.

**Equity method:** a reduction of the investment account. Recording them as income would double-count the investee's earnings.

## same-facts-two-methods
title: Same investee, two methods
section: comparing-fair-value-and-the-equity-method

Investee earns \$100,000, pays \$40,000 of dividends. Investor's stake rises \$9,000 in fair value.

Investor's income: 10% stake vs. 30% (influence)?

???

- **10%: \$13,000**, its \$4,000 of dividends + the \$9,000 unrealized gain
- **30%: \$30,000**, its share of net income. The dividends and the rise in value are ignored.
