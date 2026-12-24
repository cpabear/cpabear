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

## fair-value-option
title: Fair value option
section: debt-securities

Fair value option for an investment

???

It measures the investment at fair value with **all changes in net income**. The election is made instrument by instrument, generally when the investment is first recognized, and it **cannot be reversed**.

It is also available for investments that would otherwise use the equity method.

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

## dividends-received-by-method
title: Dividends received by method
section: comparing-fair-value-and-the-equity-method

Investee's dividends: fair value vs. equity method

???

**Fair value:** dividend income.

**Equity method:** a reduction of the investment account. Recording them as income would double-count the investee's earnings.

## concentration-of-credit-risk
title: Concentration of credit risk
section: disclosures

Credit risk concentration, no losses: disclosure required?

???

**Yes.** The potential for loss is enough to require the disclosure, which includes the maximum exposure to loss.
