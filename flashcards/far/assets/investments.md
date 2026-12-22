---
chapter: far-investments
---

## debt-security-categories
title: Debt security categories
section: debt-securities

What are the three categories of debt securities, and what intent puts a security in each?

???

- **Trading:** buy and sell for short-term profit.
- **Held-to-maturity (HTM):** positive intent **and ability** to hold until maturity.
- **Available-for-sale (AFS):** hold, but may sell.

The security is classified when it is acquired.

## debt-security-measurement
title: Debt security measurement
section: debt-securities

For trading, available-for-sale, and held-to-maturity debt securities, what is the balance sheet amount, and where do unrealized gains and losses go?

???

| Category | Reported at | Unrealized gains and losses |
|---|---|---|
| Trading | Fair value | Net income |
| AFS | Fair value | OCI, except credit losses |
| HTM | Amortized cost | Not recognized |

## fair-value-option
title: Fair value option
section: debt-securities

What does electing the fair value option do, when is it generally made, and can it be reversed?

???

It measures the investment at fair value with **all changes in net income**. The election is made instrument by instrument, generally when the investment is first recognized, and it **cannot be reversed**.

It is also available for investments that would otherwise use the equity method.

## afs-decline-split
title: Reporting an AFS decline
section: available-for-sale-securities

Panda Industries holds AFS bonds with an amortized cost of \$80,000 and a fair value of \$71,000. It does not intend to sell them and will not be required to, and \$6,000 of the decline is a credit loss. How is the decline reported?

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

An AFS bond has an amortized cost of \$50,000, a fair value of \$46,000, and estimated credit losses of \$7,000. What is the maximum allowance for credit losses?

???

**\$4,000.** The allowance on an AFS security cannot exceed the amount by which fair value is below amortized cost, because the investor could always sell the security at fair value.

## afs-intent-to-sell
title: AFS decline entirely in net income
section: available-for-sale-securities

An AFS security's fair value is below its amortized cost. When does the entire difference go to net income, with no allowance?

???

When the investor **intends to sell** the security, or **more likely than not will be required to sell** it before recovering its amortized cost. The amortized cost basis is written down to fair value.

## afs-sale-reclassification
title: Selling an AFS bond
section: available-for-sale-securities

An AFS bond with an amortized cost of \$50,000 is carried at \$56,000 and sold for \$58,000. What gain goes to net income, and what happens to the amount in AOCI?

???

**An \$8,000 gain:** proceeds minus **amortized cost**, not minus the carrying amount.

The \$6,000 unrealized gain already recorded in OCI is removed with a **reclassification adjustment**, so it is not counted twice in comprehensive income.

## htm-interest-income
title: HTM interest income
section: held-to-maturity-securities

Grizzly Inc. buys a \$100,000, 5% bond (annual interest) for \$96,000 to yield 6% and classifies it as held-to-maturity. What are first-year interest income and the year-end carrying amount?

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

How does the allowance for credit losses on an HTM security differ from the one on an AFS security?

???

**HTM:** lifetime expected credit losses under CECL, recorded from the date of purchase.

**AFS:** credit losses only when fair value is below amortized cost, and never more than that difference.

Both go through net income.

## htm-tainting
title: Selling an HTM security early
section: held-to-maturity-securities

What can happen to the rest of the portfolio when a company sells an HTM security before maturity, outside the narrow exceptions?

???

It can be **tainted**: the sale calls into question the intent to hold the other HTM securities and can force the entire portfolio into available-for-sale.

One narrow exception is a significant deterioration in the issuer's credit.

## afs-discount-bond
title: AFS discount bond
section: available-for-sale-bonds-bought-at-a-discount-or-premium

An AFS bond was bought at a discount for \$90,000. At the end of the first year, its amortized cost is \$91,500 and its fair value is \$95,000. What unrealized gain goes to OCI?

???

**\$3,500**, which is fair value minus **amortized cost**. The other \$1,500 of the rise is discount amortization, already reported in interest income.

Interest income on an AFS bond is always based on amortized cost, never on fair value.

## transfer-into-trading
title: Transfer into trading
section: transfers-between-categories

At what amount is a debt security transferred between categories, and what happens to an unrealized gain when the transfer is **into trading**?

???

Every transfer is recorded at **fair value** on the transfer date. Into trading, the unrealized gain goes to **net income at once**, including any amount held in AOCI.

The gain goes where the new category would have put it.

## transfer-htm-and-afs
title: Transfers between HTM and AFS
section: transfers-between-categories

What happens to the unrealized gain or loss when a debt security moves from HTM to AFS? From AFS to HTM?

???

**HTM to AFS:** recognized in **OCI**.

**AFS to HTM:** **stays in AOCI** and is amortized over the security's remaining life as an adjustment of yield.

## equity-securities-measurement
title: Equity securities measurement
section: equity-securities

How are investments in stock measured when the investor has neither significant influence nor control?

???

At **fair value through net income**, with dividends reported as dividend income. There is **no available-for-sale category** for equity securities, so their unrealized gains and losses do not go to OCI.

## equity-security-sale-gain
title: Equity security sale gain
section: equity-securities

Kodiak Partners buys stock (no significant influence) for \$20,000. Its fair value is \$26,000 at the end of Year 1, and Kodiak sells it in Year 2 for \$29,000. What gain does it report in Year 2?

???

**\$3,000.** The carrying amount is already \$26,000, because the \$6,000 gain went to net income in Year 1. The gain on sale is only the change since the last remeasurement.

## measurement-alternative
title: Measurement alternative
section: the-measurement-alternative

Which equity securities may use the measurement alternative, and what is their carrying amount?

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

When does an investor use the equity method, and what ownership creates a presumption that it applies?

???

When it has **significant influence** over the investee's operating and financial policies, but not control. Owning **20% to 50%** of the voting stock creates a **rebuttable** presumption.

Evidence can overcome the presumption, and significant influence can exist below 20%.

## significant-influence-indicators
title: Significant influence indicators
section: equity-method-investments

Besides the ownership percentage, what five indicators point to significant influence?

???

1. Representation on the board of directors
2. Participation in policy-making
3. Material transactions between the two companies
4. Interchange of managerial personnel
5. Technological dependency

## equity-method-carrying-amount
title: Equity method carrying amount
section: core-mechanics

Bear Co. buys 25% of an investee for \$400,000, giving it significant influence. The investee earns \$120,000 and pays \$40,000 of dividends. What are Bear's equity method income and ending investment balance?

???

Income is **\$30,000** (25% × \$120,000), and the investment is **\$420,000**: \$400,000 + \$30,000 - \$10,000 of dividends.

Dividends reduce the investment. They are not income.

## equity-method-suspended-losses
title: Equity method suspended losses
section: core-mechanics

Losses reduced Polar's equity method investment to zero and left \$25,000 of its share unrecognized. This year, its share of the investee's net income is \$40,000. How much income does Polar recognize?

???

**\$15,000.** The first \$25,000 absorbs the losses not recognized while the method was suspended.

An investor generally stops recording losses at zero, unless it has guaranteed the investee's obligations or committed to provide more support.

## investee-preferred-dividends
title: Investee preferred dividends
section: investee-preferred-stock-and-other-comprehensive-income

How do an investee's preferred dividends affect an equity method investor's share of its net income?

???

Deduct them from the investee's net income **before** applying the ownership percentage.

- **Cumulative** preferred: deduct the year's dividends, whether or not declared.
- **Noncumulative** preferred: deduct only the dividends declared.

## investee-oci
title: Investee OCI
section: investee-preferred-stock-and-other-comprehensive-income

An equity method investee reports an unrealized gain in its other comprehensive income. How does the investor record its share?

???

In the **investor's own OCI**, not in equity in earnings, with an increase in the investment account:

```journal
Dr. Investment in investee[a] 5,000
Cr. Share of investee's OCI[oci] 5,000
```

## equity-method-excess-treatment
title: Equity method excess treatment
section: excess-of-cost-over-book-value

An equity method investor pays more than its share of book value. How is the excess treated when it relates to depreciable assets, inventory, land, and goodwill?

???

- **Depreciable assets:** amortize over the remaining useful life.
- **Inventory:** expense as the investee sells it.
- **Land:** not amortized.
- **Goodwill:** not amortized and not tested separately for impairment.

Amortizing or expensing the excess reduces equity method income and the investment.

## equity-method-goodwill-computation
title: Equity method goodwill computation
section: excess-of-cost-over-book-value

Panda pays \$500,000 for 25% of an investee with a book value of \$1,600,000. The investee's equipment is worth \$80,000 more than book value and has a 10-year remaining life. What are the goodwill and the yearly amortization?

???

**Goodwill \$80,000; amortization \$2,000 a year.**

- Total excess: \$500,000 - (25% × \$1,600,000) = \$100,000
- Equipment: 25% × \$80,000 = \$20,000, or \$2,000 a year
- Goodwill: \$100,000 - \$20,000 = \$80,000, not amortized

## equity-method-intra-entity-profit
title: Equity method intra-entity profit
section: intra-entity-profits

Koala Co. owns 40% of an investee and sells it goods at a \$50,000 profit. Half are still in the investee's inventory at year-end. How much profit does Koala eliminate?

???

**\$10,000:** 40% × (\$50,000 × 50%). Koala reduces equity in earnings and the investment account, and recognizes the profit when the goods are resold to outsiders.

The investor eliminates **its percentage** of the unrealized profit, whether the sale is downstream or upstream.

## moving-to-equity-method
title: Moving to the equity method
section: moving-to-the-equity-method

An investor raises its stake from 15% to 25% and gains significant influence. How is the change to the equity method applied, and what is the opening balance of the investment?

???

**Prospectively**, with no restatement of prior periods. The opening balance is the **carrying amount (fair value) of the shares already held plus the cost of the new shares**.

Past fair value changes are already in earnings, so nothing is reclassified.

## selling-equity-method-shares
title: Selling equity method shares
section: selling-an-equity-method-investment

An equity method investment is \$300,000 on January 1. The investor's share of income up to April 1 is \$20,000, with no dividends. It sells half its shares that day for \$175,000. What is the gain?

???

**\$15,000.** First bring the equity method up to the date of sale: \$300,000 + \$20,000 = \$320,000. Half of that, \$160,000, is the carrying amount of the shares sold.

## loss-of-significant-influence
title: Loss of significant influence
section: selling-an-equity-method-investment

An investor sells enough shares to lose significant influence. How are the shares it keeps accounted for?

???

They **keep their carrying amount**, with no retroactive adjustment. From then on, they are accounted for as **equity securities** rather than under the equity method.

## dividends-received-by-method
title: Dividends received by method
section: comparing-fair-value-and-the-equity-method

How are cash dividends from an investee recorded under fair value through net income, and how under the equity method?

???

**Fair value:** dividend income.

**Equity method:** a reduction of the investment account. Recording them as income would double-count the investee's earnings.

## concentration-of-credit-risk
title: Concentration of credit risk
section: disclosures

A company's bond investments are concentrated in one issuer, but it has had no losses. Must it disclose the concentration of credit risk?

???

**Yes.** The potential for loss is enough to require the disclosure, which includes the maximum exposure to loss.
