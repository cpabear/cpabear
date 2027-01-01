---
uid: far-investments
description: "Trading, AFS, and HTM debt securities, equity securities, and the equity method, with journal entries. Free FAR chapter with practice questions."
---

# Investments

<Picture name="sold-bond" />

Companies invest surplus cash in other entities' bonds and stock, and some buy large enough stakes to influence how the other company is run. The accounting for these investments turns on one idea: **classification drives measurement**. The category an investment falls into determines whether it is carried at fair value or amortized cost, and whether changes in its value hit net income, other comprehensive income, or neither. This chapter covers debt securities first, then equity securities, then the equity method for investments that give the investor significant influence.

## Financial Instruments {/* #financial-instruments */}

A **financial instrument** is cash, an ownership interest in an entity, or a contract that creates a financial asset for one party and a financial liability (or equity instrument) for the other. Receivables, debt securities, and equity securities are financial assets; accounts payable, notes payable, and bonds payable are financial liabilities. This chapter is about the investor's side: debt and equity securities held as assets.

## Debt Securities {/* #debt-securities */}

A **debt security** represents a creditor relationship, such as a government bond, a corporate bond, or commercial paper. Under U.S. GAAP (**ASC 320**), a debt security is classified when it is acquired into one of three categories, based on management's intent and ability:

```drawing
id: FIG-FAR-00119
# The plan on the day of purchase decides the category
text: Three plans for a debt security, and the category that each one leads to. To buy and sell for a short-term profit is trading. To hold it, but maybe sell it, is available-for-sale. With the positive intent and ability to hold it until it matures, it is held-to-maturity.
slide: far/6.1/debt
cards h=230
- ![quick-sale] Trading ;; Buy and sell for // a short-term profit
- ![bond-maybe] Available-for-sale ;; Hold for now, // but may sell
- ![bond-wait] Held-to-maturity ;; Positive intent and ability // to hold it to maturity
```

| Feature                 | Trading    | Available-for-sale (AFS) | Held-to-maturity (HTM) |
| ----------------------- | ---------- | ------------------------ | ---------------------- |
| Balance sheet           | Fair value | Fair value               | Amortized cost         |
| Unrealized gains and losses | Net income | Other comprehensive income (OCI), except credit losses | Not recognized |
| Credit losses           | Not separately recognized (already in fair value) | Allowance, through net income, limited to the excess of amortized cost over fair value | Allowance for lifetime expected credit losses, through net income |
| Classification          | Usually current | Current or noncurrent | Noncurrent unless maturing within one year |

<Picture name="bond" />

Interest income on all three categories is recognized using the effective interest method, so any premium or discount is amortized over the life of the security.

Any of these securities may instead be measured at fair value with all changes in net income under the **fair value option**. The election is made instrument by instrument, generally when the investment is first recognized, and it cannot be reversed. It is also available for investments that would otherwise use the equity method. The [Fair Value Measurement](../special-topics-and-transactions/fair-value-measurement.md) chapter covers the election.

<MultipleChoice id="MCQ-FAR-00262">

Bear Co. elected the fair value option for corporate bonds when it bought them in Year 1, although it intends and is able to hold them to maturity. In Year 2, after the bonds' fair value fell, its board voted to measure them at amortized cost. How should Bear measure the bonds in its December 31, Year 2, balance sheet?

- Amortized cost, because Bear intends to hold the bonds to maturity
  > This is the held-to-maturity treatment that would apply without the election. Once Bear elected the fair value option, its intent to hold the bonds no longer decides how they are measured.
- Amortized cost, because Bear's board revoked the election in Year 2
  > The election is irrevocable. A later change of mind, even one prompted by a fall in fair value, cannot undo it.
- Fair value, with the change in fair value in other comprehensive income
  > This is the available-for-sale treatment. Under the fair value option, every change in fair value goes to net income, not OCI.
- [o] Fair value, with the change in fair value in net income
  > The fair value option is elected instrument by instrument, generally when the investment is first recognized, and it cannot be reversed, so the bonds stay at fair value with all changes in net income.

Under the fair value option, an entity may measure an eligible financial instrument at fair value, with all changes in fair value in net income. Bear made the election for these bonds when it bought them, so its intent to hold them to maturity no longer determines their measurement, and the board's Year 2 vote has no effect because the election cannot be reversed. Bear reports the bonds at fair value at December 31, Year 2, and the Year 2 decline in fair value is a loss in net income.

```drawing
id: FIG-FAR-00747
# The choice made on the first day cannot be taken back
text: A timeline. Bear buys the bonds and elects fair value. When the board votes to change in Year 2, the vote has no effect. At December 31, Year 2, the bonds are still at fair value, with every change in net income.
timeline 0..4
- 0 w=420 Bear buys the bonds ;; It elects fair value
- 2.7 w=420 The board votes to change ;; No effect
- 4 w=380 December 31, Year 2 ;; __Fair value__
- span green 0..4 Fair value, with every change in net income
```

</MultipleChoice>

### Trading Securities {/* #trading-securities */}

Trading securities are bought to profit from short-term price changes, so the balance sheet shows them at **fair value** and every change in fair value goes to **net income**. Bear Co. buys bonds for its trading portfolio:

```journal
Dr. Investment in trading securities[a]   50,000
    Cr. Cash[a]                                50,000
```

At year-end, fair value has risen to \$53,000:

```journal
Dr. Investment in trading securities[a]    3,000
    Cr. Unrealized holding gain (net income)[g]    3,000
```

<MultipleChoice id="MCQ-FAR-00263">

Grizzly Inc. holds a portfolio of bonds, bought at par and classified as trading, with a cost of \$250,000 and a fair value of \$260,000 at December 31, Year 1. During Year 2, Grizzly bought another bond for \$40,000, sold none, and received \$15,000 of interest. At December 31, Year 2, the portfolio's fair value was \$310,000. What net unrealized holding gain, if any, should Grizzly report in its Year 2 net income?

- \$0
  > This treats the bonds like available-for-sale securities, whose fair value changes go to OCI. Every change in the fair value of a trading security goes to net income.
- [o] \$10,000
  > Before the year-end remeasurement, the portfolio was carried at \$300,000: its \$260,000 fair value at the start of the year plus the \$40,000 bond. Fair value rose to \$310,000.
- \$20,000
  > This measures the gain from the portfolio's total cost of \$290,000. The \$10,000 gain that arose in Year 1 was already reported in Year 1 net income, so Year 2 reports only the change since then.
- \$50,000
  > This compares year-end fair value with the \$260,000 fair value at the start of the year without adding the \$40,000 bond bought during the year. Buying a bond increases the carrying amount, but it is not a gain.

Trading securities are remeasured to fair value at each reporting date, and the change since the last remeasurement goes to net income. Grizzly's carrying amount before the Year 2 remeasurement was \$260,000 + \$40,000 = \$300,000, so the Year 2 unrealized holding gain is \$310,000 - \$300,000 = \$10,000. The \$15,000 of interest is reported separately as interest income and does not affect the holding gain.

```drawing
id: FIG-FAR-00748
# The bond that Grizzly bought is not a gain
text: A running total: Fair value, Year 1, $260,000; new bond, plus $40,000; before the remeasurement, $300,000; gain, plus $10,000; fair value, Year 2, $310,000.
bridge h=360 min=200000 $
- (start) Fair value, // Year 1 | 260000
- New bond | +40000
- (total) Before the // remeasurement | 300000
- Gain | +10000
- (total) Fair value, // Year 2 | 310000
small The columns start at $200,000.
[phone]
table | Amount
- Fair value, Year 1 | $260,000
- New bond | 40,000
- (total) Before the remeasurement | $300,000
- Gain | 10,000
- (total) Fair value, Year 2 | $310,000
```

</MultipleChoice>

### Available-for-Sale Securities {/* #available-for-sale-securities */}

AFS securities are also reported at **fair value**, but the unrealized gains and losses go to **OCI** and accumulate in equity as accumulated other comprehensive income (AOCI). The exception is a decline caused by **credit losses**: that portion is recognized in net income through an allowance under the credit-loss standard (**ASC 326**). The allowance cannot exceed the amount by which fair value is below amortized cost, because an investor could always sell the security at fair value.

Polar Co. buys AFS bonds at par for \$100,000. At year-end, fair value has dropped to \$92,000, and Polar determines that \$5,000 of the decline is a credit loss. The credit portion goes to net income:

```journal
Dr. Credit loss expense[x]              5,000
    Cr. Allowance for credit losses (AFS)[ca]   5,000
```

and the remaining \$3,000 goes to OCI:

```journal
Dr. Unrealized loss on AFS (OCI)[oci]  3,000
    Cr. Investment in AFS securities[a]     3,000
```

<Picture name="share-drop" />

The investment is now reported at its \$92,000 fair value: \$100,000 of amortized cost, less the \$5,000 allowance and the \$3,000 noncredit decline recorded through OCI. If the credit outlook later improves, the allowance is reduced and the recovery goes to net income.

One case skips the allowance. If Polar **intends to sell** the security, or **more likely than not will be required to sell** it before its amortized cost is recovered, the entire \$8,000 excess of amortized cost over fair value is recognized in net income, and the amortized cost basis is written down to \$92,000.

```drawing
id: FIG-FAR-00120
# The same $8,000 decline, under two plans
text: Two bars of the $8,000 by which the bonds fell. If Polar can wait for them to recover, the $5,000 credit loss goes to net income and the other $3,000 goes to OCI. If Polar intends to sell them, all $8,000 goes to net income.
slide: far/6.2/limits/3
stack max=8000 Polar can wait for the bonds to recover
- dark 5000 $5,000 ;; Credit loss: // net income
- gray 3000 $3,000 ;; The rest: OCI
stack max=8000 Polar intends to sell the bonds
- dark 8000 $8,000 ;; All of it: net income
```

When an AFS security is sold, the realized gain or loss (proceeds minus amortized cost) goes to net income. The unrealized gain or loss already recorded in OCI for that security is removed with a **reclassification adjustment**, so it is not counted twice in comprehensive income. The [Statement of Comprehensive Income](../financial-statement-presentation/comprehensive-income.md) chapter works through the entries.

<RealExample logos="svb" title="A profit in net income, and a loss in OCI">

<Picture name="failed-bank" />

Silicon Valley Bank shows how much can wait in OCI. At the end of 2022, its parent, SVB Financial Group, had AFS securities that had cost about \$28.6 billion and had a fair value of about \$26.1 billion. The balance sheet showed the fair value, but because the bank had not sold the securities, the drop went to OCI. The company's [Form 10-K for 2022](https://www.sec.gov/Archives/edgar/data/719739/000071973923000021/R6.htm) reported a profit and, beside it, a comprehensive loss:

```drawing
id: FIG-FAR-00121
# Net income did not show the loss
text: SVB Financial Group's 2022, in billions, rounded. Net income of $1.6 billion, less an other comprehensive loss of $1.9 billion, is a comprehensive loss of $0.3 billion.
slide: far/6.2/hook/3
bridge h=380 $
- (start) Net income | 1.6
- OCI | -1.9
- (total) Comprehensive // loss | -0.3
small SVB Financial Group, 2022, in billions, rounded
[phone]
bridge h=380 $
- (start) Net income | 1.6
- OCI | -1.9
- (total) Together | -0.3
small SVB Financial Group, 2022, in billions, rounded
```

On March 8, 2023, SVB [said](https://www.sec.gov/Archives/edgar/data/719739/000119312523064680/d430920dex991.htm) that it had sold substantially all of its AFS securities, at a loss of about \$1.8 billion after tax. Once they were sold, the loss had to go to net income. Two days later, the bank was closed.

</RealExample>

<MultipleChoice id="MCQ-FAR-00264">

Polar Co.'s available-for-sale corporate bonds, bought at par for \$500,000 on January 1, Year 2, had a fair value of \$440,000 at December 31, Year 2. Polar's cash flow analysis attributes \$25,000 of the decline to credit losses and the rest to higher market interest rates. Polar does not intend to sell the bonds and is not more likely than not to be required to sell them before recovery. What amount, if any, should Polar report as credit loss expense for Year 2?

- \$0
  > This sends the whole decline to OCI, as if every change in an AFS security's fair value bypassed net income. The credit loss portion goes to net income through an allowance.
- [o] \$25,000
  > The credit loss portion of the decline goes to net income through an allowance for credit losses, and the remaining \$35,000 goes to OCI.
- \$35,000
  > This is the noncredit portion of the decline, which goes to OCI. It reverses the split.
- \$60,000
  > This recognizes the entire excess of amortized cost over fair value in net income. That happens only when Polar intends to sell the bonds, or more likely than not will be required to sell them, before recovery.

The \$60,000 decline in fair value (\$500,000 - \$440,000) is split. The \$25,000 credit loss goes to net income through an allowance, which is limited to the \$60,000 by which fair value is below amortized cost. The other \$35,000 is an unrealized loss in OCI:

```journal
Dec 31, Year 2
Dr. Credit loss expense[x]                 25,000
Dr. Unrealized loss on AFS (OCI)[oci]       35,000
    Cr. Allowance for credit losses (AFS)[ca]   25,000
    Cr. Investment in AFS securities[a]         35,000
```

The bonds are reported at their \$440,000 fair value.

```drawing
id: FIG-FAR-00749
# Only part of the decline is about the issuer's credit
text: A bar. The decline, from $500,000 to $440,000: $25,000 (credit loss: net income) and $35,000 (higher market rates: OCI).
stack max=60000 The decline, from $500,000 to $440,000
- green 25000 $25,000 ;; Credit loss: // net income
- gray 35000 $35,000 ;; Higher market rates: // OCI
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00265">

On January 1, Year 1, Polar Co. bought corporate bonds at their par amount of \$200,000 and classified them as available-for-sale. At December 31, Year 1, the bonds' fair value was \$190,000, and none of the decline was a credit loss. On June 30, Year 2, right after receiving the semiannual interest payment, Polar sold the bonds for \$204,000. What amount should Polar report as a gain on the sale in its Year 2 income statement?

- [o] \$4,000
  > The realized gain on an available-for-sale security is the proceeds less amortized cost: \$204,000 - \$200,000.
- \$10,000
  > This is the reclassification adjustment, the Year 1 unrealized loss that is removed from AOCI when the bonds are sold. It is part of the entry, not the gain.
- \$14,000
  > This measures the gain from the bonds' \$190,000 carrying amount at fair value, as for a trading security. For an available-for-sale security, the \$10,000 loss held in AOCI is reclassified into net income on the sale, which reduces the gain.
- \$24,000
  > This adds the \$10,000 loss held in AOCI to the \$14,000 excess of the proceeds over the carrying amount instead of subtracting it. Reclassifying a loss out of AOCI reduces the gain in net income.

When an available-for-sale security is sold, the realized gain or loss is the proceeds minus amortized cost: \$204,000 - \$200,000 = \$4,000. The unrealized loss recorded in OCI in Year 1 is removed with a reclassification adjustment:

```journal
Jun 30, Year 2
Dr. Cash[a] 204,000
    Cr. Investment in AFS securities[a] 190,000
    Cr. Unrealized loss on AFS (OCI)[oci] 10,000
    Cr. Gain on sale of investments[g] 4,000
```

Net income includes the \$4,000 gain, and OCI includes the \$10,000 reversal of the Year 1 loss, so the bonds add \$14,000 to Year 2 comprehensive income, the rise in their value from \$190,000 to \$204,000.

```drawing
id: FIG-FAR-00750
# Only the part above cost is a gain in net income
text: A bar. From $190,000 at the end of Year 1 to $204,000: $10,000 (Year 1's loss comes back: OCI) and $4,000 (above cost: net income).
stack max=14000 From $190,000 at the end of Year 1 to $204,000
- gray 10000 $10,000 ;; Year 1's loss // comes back: OCI
- green 4000 $4,000 ;; Above cost: // net income
```

</MultipleChoice>

### Held-to-Maturity Securities {/* #held-to-maturity-securities */}

HTM securities are those the investor has the positive intent and ability to hold until they mature. Because the investor does not plan to sell, interim changes in fair value are not relevant to it, and the securities are reported at **amortized cost**.

Grizzly Inc. purchases a \$100,000, five-year, 6% bond (annual interest) for \$95,900, a price that yields 7%:

```journal
Dr. Investment in HTM securities[a]    95,900
    Cr. Cash[a]                            95,900
```

At the first interest date, interest income is the carrying amount times the market (effective) rate, and the difference from the cash received is discount amortization:

$$
\text{Interest income} = \$95{,}900 \times 7\% = \$6{,}713
$$

$$
\text{Discount amortization} = \$6{,}713 - (\$100{,}000 \times 6\%) = \$713
$$

```journal
Dr. Cash[a]                            6,000
Dr. Investment in HTM securities[a]       713
    Cr. Interest income[r]                  6,713
```

<Picture name="coin-sprout" />

After the first year, the carrying amount is \$96,613 (\$95,900 + \$713), and it reaches the \$100,000 face amount at maturity.

A premium works the other way. Had the market rate been 5%, Grizzly would have paid \$104,329 for the same bond. It would have received more cash each year than it earned, and amortizing the premium would have brought the carrying amount down to \$100,000:

```drawing
id: FIG-FAR-00122
# At either price, the bond ends at $100,000
text: A line chart of amortized cost over five years. Bought at a discount for $95,900, the bond goes up to $96,613 after one year and to $100,000 at the end of Year 5. Bought at a premium for $104,329, it comes down to $100,000 over the same five years.
slide: far/6.3/premium/3
chart h=520 x=0..5 y=94000..106000:4000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- line gray 0,104329 1,103545 2,102722 3,101858 4,100951 5,100000 at=1.4,105000 ;; Bought for $104,329
- line green 0,95900 1,96613 2,97376 3,98192 4,99065 5,100000 at=1.9,95500 ;; Bought for $95,900
- dot dark 5,100000 at=4.45,102200 ;; $100,000
[phone]
chart h=520 x=0..5 y=94000..106000:4000 $ xt="1 Year 1, 3 Year 3, 5 Year 5" right=40
- line gray 0,104329 1,103545 2,102722 3,101858 4,100951 5,100000 at=1.4,105000 ;; Bought for $104,329
- line green 0,95900 1,96613 2,97376 3,98192 4,99065 5,100000 at=1.9,95500 ;; Bought for $95,900
- dot dark 5,100000
```

HTM securities are financial assets at amortized cost, so they follow the **current expected credit loss (CECL)** model. An allowance for **lifetime expected credit losses** is recorded from the date of purchase and adjusted at each reporting date, as with trade receivables. Expected losses may be zero for securities such as U.S. Treasuries. If Grizzly estimates lifetime expected credit losses of \$1,200 on its bond at year-end:

```journal
Dr. Credit loss expense[x]               1,200
    Cr. Allowance for credit losses (HTM)[ca]  1,200
```

The bond is then reported at \$95,413, its amortized cost of \$96,613 less the allowance.

Under CECL, HTM securities that share similar risk characteristics (such as credit rating, industry, or maturity) are evaluated for expected credit losses on a **collective (pooled) basis**; a security is evaluated individually only if it does not share risk characteristics with other assets. Unlike AFS securities, HTM securities have **no fair value floor**: an allowance for lifetime expected credit losses is recognized from acquisition even when fair value exceeds amortized cost. At each subsequent reporting date, if expected credit losses decrease because the issuer's credit quality improves, the allowance is reduced and the recovery is recognized immediately in net income (a credit to credit loss expense), down to a minimum allowance of zero.

| Feature | HTM Debt Securities | AFS Debt Securities |
|---|---|---|
| Basis of evaluation | Collective (pooled) for similar risk characteristics; individual only if unique | Individual (security-by-security) |
| When recognized | From initial acquisition (Day 1) for lifetime expected losses | Only when fair value is below amortized cost |
| Fair value floor | **None** (allowance can apply even if fair value exceeds amortized cost) | **Yes** (allowance cannot exceed amortized cost minus fair value) |
| Noncredit decline | Not recognized | Recognized in OCI |
| Recovery / reversal | Reduce allowance through net income (down to zero) | Reduce allowance through net income (down to zero); direct write-down when intending to sell is not reversed |

<RealExample logos="svb" title="A drop in value shown only in parentheses">

<Picture name="ignore-price" />

The allowance covers expected credit losses only, not a drop in the bond's market price. At the end of 2022, the [balance sheet](https://www.sec.gov/Archives/edgar/data/719739/000071973923000021/R3.htm) of Silicon Valley Bank's parent had \$91.3 billion of HTM securities at amortized cost, and gave their fair value, \$76.2 billion, in parentheses on the same line. The allowance on them was only \$6 million, because the gap of about \$15 billion was not about borrowers who could not pay. It was in neither net income nor equity, and the company's whole equity was \$16.3 billion.

</RealExample>

Because the HTM category depends on intent, selling or transferring an HTM security before maturity is a serious matter. Outside narrow exceptions (such as a significant deterioration in the issuer's credit), a sale calls into question the entity's intent to hold its other HTM securities, which can "taint" the entire portfolio and force it into AFS.

<MultipleChoice id="MCQ-FAR-00266">

On January 1, Year 1, Polar Co. bought \$200,000 face amount of 8% bonds that pay interest each December 31 and mature on December 31, Year 5. Polar paid \$208,200, a price that yields 7%, and classified the bonds as held-to-maturity. Polar expects no credit losses on the bonds. Their fair value was \$205,000 at December 31, Year 1. What amount should Polar report as interest income on the bonds for Year 2?

- [o] \$14,474
  > Year 1 premium amortization of \$1,426 (\$16,000 of cash less \$14,574 of income) leaves a carrying amount of \$206,774, and Year 2 income is 7% of that amount.
- \$14,574
  > This is Year 1 interest income, 7% of the \$208,200 price. Each year's income is based on the carrying amount at the start of that year, which falls as the premium is amortized.
- \$16,000
  > This is the cash interest, 8% of the face amount. Under the effective interest method, income is the carrying amount times the 7% yield, and the difference from the cash received amortizes the premium.
- \$17,526
  > This adds the Year 2 premium amortization of \$1,526 to the cash interest, as if it were a discount. A premium reduces interest income, because Polar will collect only the \$200,000 face amount at maturity.

Interest income is the carrying amount at the start of each year times the 7% effective rate:

| Year | Carrying amount, January 1 | Interest income (7%) | Cash interest (8%) | Premium amortization |
|---|---:|---:|---:|---:|
| 1 | \$208,200 | \$14,574 | \$16,000 | \$1,426 |
| 2 | 206,774 | 14,474 | 16,000 | 1,526 |

The \$205,000 fair value is not used, because held-to-maturity securities are carried at amortized cost.

```drawing
id: FIG-FAR-00751
# The same cash each year, but less of it is income
text: Bars to compare. Year 1: 7% of $208,200: $14,574 (interest income) and $1,426 (premium). Year 2: 7% of $206,774: $14,474 (interest income) and $1,526 (premium).
stack max=16000 Year 1: 7% of $208,200
- gray 14574 $14,574 ;; Interest income
- dark 1426 $1,426 ;; Premium
stack max=16000 Year 2: 7% of $206,774
- green 14474 __$14,474__ ;; Interest income
- dark 1526 $1,526 ;; Premium
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00267">

On January 1, Year 1, Panda Industries paid \$417,318, a price that yields 5%, for \$400,000 face amount of 6%, five-year bonds that pay interest each December 31, and classified them as held-to-maturity. At December 31, Year 1, the bonds' lifetime expected credit losses were \$4,000, and their fair value was \$405,000. What amount should Panda report for the bonds in its December 31, Year 1, balance sheet?

- [o] \$410,184
  > Amortized cost after the first year's premium amortization is \$414,184, and the bonds are reported net of the \$4,000 allowance for credit losses.
- \$413,318
  > This subtracts the allowance from the \$417,318 price without amortizing the premium. Interest income of \$20,866 is less than the \$24,000 of cash interest, and the \$3,134 difference reduces the carrying amount.
- \$414,184
  > This is amortized cost before the allowance. Held-to-maturity securities are reported net of an allowance for lifetime expected credit losses, recorded through net income.
- \$416,452
  > This adds the \$3,134 of amortization to the price, as if the bonds had been bought at a discount (\$417,318 + \$3,134 - \$4,000). A premium is amortized down toward the \$400,000 face amount.

Held-to-maturity securities are reported at amortized cost less an allowance for lifetime expected credit losses. Year 1 interest income is \$417,318 × 5% = \$20,866, and the cash interest is \$400,000 × 6% = \$24,000, so \$3,134 of premium is amortized and amortized cost is \$414,184. Less the \$4,000 allowance, the bonds are reported at \$410,184. The \$405,000 fair value is not used, because held-to-maturity securities are not remeasured to fair value.

```drawing
id: FIG-FAR-00752
# Two amounts come off the price, and fair value is not one
text: A running total: Price paid, $417,318; premium amortized, minus $3,134; amortized cost, $414,184; allowance, minus $4,000; balance sheet, $410,184.
bridge h=360 min=400000 $
- (start) Price paid | 417318
- Premium // amortized | -3134
- (total) Amortized // cost | 414184
- Allowance | -4000
- (total) Balance // sheet | 410184
small The columns start at $400,000.
[phone]
table | Amount
- Price paid | $417,318
- Premium amortized | (3,134)
- (total) Amortized cost | $414,184
- Allowance | (4,000)
- (total) Balance sheet | $410,184
```

</MultipleChoice>

### Available-for-Sale Bonds Bought at a Discount or Premium {/* #available-for-sale-bonds-bought-at-a-discount-or-premium */}

An AFS bond bought at a discount or premium is tracked at two amounts at once. Interest income is measured exactly as for an HTM bond: the effective interest method applied to **amortized cost**, never to fair value. The fair value remeasurement is a separate layer on top. At each reporting date, the unrealized holding gain or loss is fair value minus amortized cost, and the amount recorded in OCI for the period is the change in that difference since the last balance sheet date.

<Picture name="move-drawer" />

Suppose Grizzly had classified the \$100,000, 6% bond from the HTM example, bought for \$95,900 to yield 7%, as AFS instead. Interest income for the first year is still \$6,713, and amortized cost rises to \$96,613. If fair value at year-end is \$98,000, the unrealized gain is \$98,000 - \$96,613 = \$1,387, not the \$2,100 rise from the purchase price, because \$713 of that rise is discount amortization already reported as interest income:

```journal
Dr. Investment in AFS securities[a]        1,387
    Cr. Unrealized gain on AFS (OCI)[oci]       1,387
```

```drawing
id: FIG-FAR-00123
# Only part of the $2,100 rise is an OCI gain
text: A bar of the $2,100 by which the bond's fair value of $98,000 is above its $95,900 purchase price. The first $713 is discount amortization, already in interest income. The other $1,387 is the unrealized gain in OCI.
slide: far/6.2/discount/2
stack max=2100 From $95,900 to $98,000
- gray 713 $713 ;; Discount amortization: // interest income
- green 1387 $1,387 ;; Unrealized gain: // OCI
```

The bond is reported at its \$98,000 fair value. The next year, interest income is again based on amortized cost (\$96,613 × 7%), and OCI records only the change in the gap between fair value and the new amortized cost.

<MultipleChoice id="MCQ-FAR-00268">

On January 1, Year 1, Panda Industries paid \$478,938, a price that yields 6%, for \$500,000 face amount of 5%, five-year bonds that pay interest each December 31, and classified them as available-for-sale. At December 31, Year 1, their fair value was \$490,000, with no expected credit losses. Panda uses the effective interest method. What amount should Panda report as an unrealized holding gain in other comprehensive income for Year 1?

- \$6,062
  > This applies the 6% yield to the \$500,000 face amount, giving \$30,000 of interest income, \$5,000 of amortization, and an amortized cost of \$483,938. The yield is applied to the bonds' carrying amount, \$478,938.
- \$6,850
  > This amortizes the \$21,062 discount on a straight-line basis (\$4,212 a year), for an amortized cost of \$483,150. Panda uses the effective interest method, which amortizes \$3,736 in Year 1.
- [o] \$7,326
  > Interest income of \$28,736 less \$25,000 of cash interest amortizes \$3,736 of the discount, so amortized cost is \$482,674, and fair value exceeds it by \$7,326.
- \$11,062
  > This measures the gain from the \$478,938 purchase price. Part of the rise in value is the \$3,736 of discount amortization, which is already reported as interest income.

Interest income on an available-for-sale bond is measured on amortized cost, just as for a held-to-maturity bond: \$478,938 × 6% = \$28,736. The cash interest is \$500,000 × 5% = \$25,000, so \$3,736 of discount is amortized, and amortized cost at December 31, Year 1, is \$482,674. The unrealized holding gain is fair value minus amortized cost: \$490,000 - \$482,674 = \$7,326, recorded in OCI. The bonds are reported at their \$490,000 fair value.

```drawing
id: FIG-FAR-00753
# Part of the $11,062 rise is already in interest income
text: A bar. From $478,938 to $490,000: $3,736 (discount amortized: interest income) and $7,326 (unrealized gain: OCI).
stack max=11062 From $478,938 to $490,000
- gray 3736 $3,736 ;; Discount amortized: // interest income
- green 7326 $7,326 ;; Unrealized gain: // OCI
```

</MultipleChoice>

#### Following One Bond from Year to Year {/* #following-one-bond-from-year-to-year */}

Over several years, it helps to treat the gap between fair value and amortized cost as a **balance**. At each reporting date, work out what the gap is now, compare it with what the books already have, and record only the difference in OCI. Keeping the gap in an account of its own, a fair value adjustment, leaves the investment account at amortized cost, which is the amount that interest income needs.

<Picture name="bike-bond" />

On January 1, Year 1, Kodiak Corp. pays \$90,000 for a power company's 7% bond with a face amount of \$100,000. The price yields 10%, the bond pays interest each December 31, and Kodiak classifies it as AFS. Its fair value is \$95,000 at the end of Year 1 and \$93,200 at the end of Year 2, with no credit losses. Ignoring income taxes:

| | Year 1 | Year 2 |
|---|---:|---:|
| Interest income, 10% of amortized cost on January 1 | \$9,000 | \$9,200 |
| Cash interest, 7% of the face amount | (7,000) | (7,000) |
| Discount amortization | \$2,000 | \$2,200 |
| Amortized cost, December 31 | \$92,000 | \$94,200 |
| Fair value, December 31 | 95,000 | 93,200 |
| **The gap: balance in AOCI** | **\$3,000** | **(\$1,000)** |
| Less: balance already recorded | 0 | 3,000 |
| **OCI for the year** | **\$3,000** | **(\$4,000)** |

In Year 2, the books have a \$3,000 gain and need a \$1,000 loss, so Kodiak records a \$4,000 loss:

```journal
Dec 31, Year 2
Dr. Unrealized loss on AFS (OCI)[oci]      4,000
    Cr. Fair value adjustment (AFS)[a]         4,000
```

The bond's fair value fell by only \$1,800 in Year 2. The OCI loss is larger because amortized cost rose by \$2,200 in the same year, and the gap closes from both sides: \$1,800 + \$2,200 = \$4,000. The \$2,200 is not lost. It is in net income, as part of the \$9,200 of interest income.

The category decides where the \$4,000 goes. As a trading security, the bond would have the same interest income and the same \$4,000 loss, but the loss would be in net income. As a held-to-maturity security, it would stay at its amortized cost of \$94,200, with no unrealized loss recorded at all.

<MultipleChoice id="MCQ-FAR-01545">

Grizzly Inc. classified bonds that it bought at a discount as available-for-sale. The bonds' amortized cost was \$466,000 at December 31, Year 1, and \$474,000 at December 31, Year 2. Their fair value was \$471,000 and \$468,000 at those dates, respectively. Grizzly expects no credit losses and has sold none of the bonds. Ignore income taxes. What amount should Grizzly report as an unrealized holding loss in other comprehensive income for Year 2?

- \$1,000
  > This nets the \$5,000 gain already recorded against the \$6,000 loss that the books now need. To go from a gain to a loss, OCI has to take away the gain and then record the loss.
- \$3,000
  > This is only the fall in fair value, \$471,000 - \$468,000. Amortized cost rose by \$8,000 in the same year, which widens the loss.
- \$6,000
  > This is the loss that accumulated OCI should have at year-end, \$474,000 - \$468,000. The books still have the \$5,000 gain from Year 1, so OCI for the year is larger.
- [o] \$11,000
  > The bonds go from \$5,000 above amortized cost to \$6,000 below it, and OCI for the year is the whole change.

The unrealized gain or loss is fair value minus amortized cost, and OCI for the year is the change in that difference:

| December 31 | Amortized cost | Fair value | Unrealized gain (loss) |
|---|---:|---:|---:|
| Year 1 | \$466,000 | \$471,000 | \$5,000 |
| Year 2 | 474,000 | 468,000 | (6,000) |

The change is (\$6,000) - \$5,000 = (\$11,000). It has two parts: fair value fell by \$3,000, and amortized cost rose by \$8,000 as the discount was amortized. The \$8,000 is also in net income, as part of interest income.

```drawing
id: FIG-FAR-00754
# From $5,000 above amortized cost to $6,000 below it
text: Where fair value stands beside amortized cost. At the end of Year 1, it is $5,000 above, and at the end of Year 2, $6,000 below. The distance between the two is Year 2's loss in OCI, $11,000.
timeline 0..11 pad=120
- 0 w=420 End of Year 2 ;; $6,000 below
- 6 w=420 Amortized cost ;; No gain or loss
- 11 w=420 End of Year 1 ;; $5,000 above
- span green 0..11 Year 2's loss in OCI: $11,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01546">

Polar Co. classified bonds that it bought at a discount as available-for-sale. During Year 2, their fair value fell because market interest rates rose, and none of the decline was a credit loss. If Polar had classified the bonds as trading instead, how would its Year 2 interest income and net income, respectively, have differed?

- Lower; lower
  > This assumes that a trading security earns only its cash interest. The discount is amortized in every category, so interest income would be the same.
- No difference; higher
  > This switches the two categories. Unrealized losses go to OCI for available-for-sale bonds and to net income for trading bonds.
- [o] No difference; lower
  > Interest income is measured in the same way in both categories, but a trading security's unrealized loss goes to net income rather than OCI.
- No difference; no difference
  > This sends the unrealized loss to OCI in either category. Every change in the fair value of a trading security goes to net income.

Interest income is the bonds' effective rate times their amortized cost, whatever their category. What the category decides is where the unrealized loss goes. For available-for-sale bonds with no credit loss, it goes to OCI. For trading bonds, it goes to net income, so Polar's net income would have been lower. Comprehensive income would have been the same, because it includes both.

```drawing
id: FIG-FAR-00755
# The category moves the loss, not the interest
text: A table. Interest income, Available-for-sale: The same; Trading: The same. Unrealized loss, Available-for-sale: In OCI; Trading: In net income. Net income, Available-for-sale: Higher; Trading: Lower. Comprehensive income, Available-for-sale: The same; Trading: The same.
table | Available-for-sale | Trading
- Interest income | The same | The same
- Unrealized loss | In OCI | In net income
- Net income | Higher | __Lower__
- (total) Comprehensive income | The same | The same
[phone]
table | For sale | Trading
- Interest income | Same | Same
- Unrealized loss | In OCI | In income
- Net income | Higher | __Lower__
- (total) Comprehensive | Same | Same
```

</MultipleChoice>

#### A Credit Loss in a Later Year {/* #a-credit-loss-in-a-later-year */}

In Year 3, interest income is \$94,200 × 10% = \$9,420, and amortized cost rises by \$2,420 to \$96,620. Then the power company loses its largest customer, and at December 31, the bond's fair value is \$84,620.

```drawing
id: FIG-FAR-00124
# Two lines, and the gap between them
text: Amortized cost and fair value over three years. Both start at $90,000. Amortized cost rises steadily to $92,000, $94,200, and $96,620. Fair value is $95,000, then $93,200, then $84,620, so it is $12,000 below amortized cost at the end of Year 3.
slide: far/6.4/bad/2
chart h=500 x=0..3.6 y=80000..100000:5000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3"
- line gray 0,90000 1,92000 2,94200 3,96620 at=1.6,97500 ;; Amortized cost
- line green 0,90000 1,95000 2,93200 3,84620 at=1.6,86500 ;; Fair value
- span 3,96620 3,84620 dx=0 anchor=start ;; $12,000
[phone]
chart h=560 x=0..3 y=80000..100000:5000 $ xt="1 Year 1, 2 Year 2, 3 Year 3" right=180
- line gray 0,90000 1,92000 2,94200 3,96620 at=0.75,98500 ;; Amortized cost
- line green 0,90000 1,95000 2,93200 3,84620 at=1,86500 ;; Fair value
- span 3,96620 3,84620 dx=0 anchor=start ;; $12,000
```

<Picture name="lost-customer" />

Kodiak does not intend to sell the bond and will probably not have to before its price recovers. It estimates the cash that it still expects to collect, and the present value of that cash, at the bond's original 10% effective rate, is \$88,620. The gap is now split in two:

- **The whole gap:** \$96,620 - \$84,620 = \$12,000.
- **Credit loss:** \$96,620 - \$88,620 = **\$8,000**. It is within the \$12,000 limit, so all of it goes to net income through the allowance.
- **The rest of the gap:** \$12,000 - \$8,000 = \$4,000, the loss that AOCI needs.
- **OCI for the year:** AOCI already has a \$1,000 loss, so OCI gets **\$3,000** more.

```journal
Dec 31, Year 3
Dr. Credit loss expense[x]                      8,000
Dr. Unrealized loss on AFS (OCI)[oci]           3,000
    Cr. Allowance for credit losses (AFS)[ca]       8,000
    Cr. Fair value adjustment (AFS)[a]              3,000
```

The balance sheet reports the bond at fair value, with its amortized cost and its allowance in parentheses:

```statement
Kodiak Corp.
Balance Sheet (Partial)
December 31, Year 3

| Year 3
Available-for-sale debt securities, at fair value (amortized cost $96,620, allowance for credit losses $8,000) | $84,620
Accumulated other comprehensive loss | (4,000)
```

The allowance is estimated again at each reporting date, and the limit moves with the gap:

- **If the credit loss is larger than the gap,** the allowance stops at the gap. Had the expected cash been worth only \$82,620, the credit loss would have been \$14,000, but the allowance would be \$12,000. Nothing would be left for AOCI, so OCI would take out the old \$1,000 loss.
- **If the price recovers,** the allowance may have to shrink with it. If the gap is only \$5,000 a year later, the allowance cannot be more than \$5,000, so at least \$3,000 of it is reversed through credit loss expense.
- **The allowance never goes below zero.** Once fair value is above amortized cost, there is no allowance left, and the rest of the rise is an unrealized gain in OCI.

<MultipleChoice id="MCQ-FAR-01547">

At December 31, Year 1, Panda Industries' available-for-sale bonds had an amortized cost of \$484,000 and a fair value of \$487,000. At December 31, Year 2, their amortized cost was \$488,000, their fair value was \$460,000, and the present value of the cash flows expected from them, at their effective rate, was \$470,000. Panda does not intend, and will not be required, to sell the bonds before they recover. Ignore income taxes. What amount should Panda report as other comprehensive loss for Year 2?

- \$10,000
  > This is the loss that accumulated OCI should have at year-end, \$28,000 - \$18,000. The books still have a \$3,000 gain from Year 1, so OCI for the year is larger.
- [o] \$13,000
  > The part of the decline that is not a credit loss is \$10,000, and OCI also has to take away the \$3,000 gain recorded in Year 1.
- \$18,000
  > This is the credit loss, \$488,000 - \$470,000. It goes to net income through an allowance, not to OCI.
- \$31,000
  > This sends the whole change to OCI, \$28,000 + \$3,000. The \$18,000 of it that is a credit loss goes to net income.

At December 31, Year 2, amortized cost is \$488,000 - \$460,000 = \$28,000 above fair value. The credit loss is amortized cost less the present value of the expected cash flows, \$488,000 - \$470,000 = \$18,000. It is less than \$28,000, so all of it goes to net income through the allowance. The other \$10,000 is the loss that belongs in accumulated other comprehensive income, which had a \$3,000 gain, so OCI for Year 2 is a \$13,000 loss.

```drawing
id: FIG-FAR-00756
# Year 2's loss in OCI also takes back Year 1's gain
text: Bars to compare. Below amortized cost at the end of Year 2: $28,000: $18,000 (credit loss: net income) and $10,000 (the rest: a loss in AOCI). Year 2's other comprehensive loss: $13,000: $3,000 (Year 1's gain) and $10,000.
stack max=28000 Below amortized cost at the end of Year 2: $28,000
- dark 18000 $18,000 ;; Credit loss: net income
- green 10000 $10,000 ;; The rest: a loss in AOCI
stack max=28000 Year 2's other comprehensive loss: __$13,000__
- gray 3000 $3,000 ;; Year 1's gain
- green 10000 $10,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01548">

Bear Co. holds available-for-sale bonds that it bought at par for \$400,000. At December 31, Year 1, their fair value was \$360,000, and Bear had a \$30,000 allowance for credit losses on them. During Year 2, market interest rates fell. At December 31, Year 2, the bonds' fair value was \$388,000, and Bear still estimated the credit loss at \$30,000. Bear does not intend, and will not be required, to sell the bonds. What amount, if any, should Bear report in its Year 2 net income as a reversal of credit loss expense?

- \$0
  > This keeps the allowance at \$30,000 because the estimate has not changed. The allowance may not be more than the amount by which fair value is below amortized cost, now \$12,000.
- \$12,000
  > This is the allowance that remains at December 31, Year 2, not the reduction in it.
- [o] \$18,000
  > Fair value is now only \$12,000 below amortized cost, so the allowance can be no more than \$12,000, and \$18,000 of it is reversed.
- \$28,000
  > This sends the whole rise in fair value to net income. The first \$10,000 of it reverses the part of the Year 1 decline that was in OCI.

The allowance on an available-for-sale bond is the smaller of the credit loss and the amount by which fair value is below amortized cost. At December 31, Year 2, the bonds are \$400,000 - \$388,000 = \$12,000 below amortized cost, so the allowance goes from \$30,000 to \$12,000, and the \$18,000 is a reversal of credit loss expense in net income. The other \$10,000 of the rise in fair value goes to OCI and removes the unrealized loss recorded there in Year 1.

```drawing
id: FIG-FAR-00757
# The allowance cannot be more than the drop below cost
text: Bars to compare. End of Year 1: $40,000 below amortized cost: $30,000 (allowance) and $10,000 (AOCI). End of Year 2: only $12,000 below: $12,000 (allowance) and $18,000 reversed in net income.
stack max=40000 End of Year 1: $40,000 below amortized cost
- dark 30000 $30,000 ;; Allowance
- gray 10000 $10,000 ;; AOCI
stack max=40000 End of Year 2: only $12,000 below
- dark 12000 $12,000 ;; Allowance
- (hatch) 18000 __$18,000__ reversed in net income
```

</MultipleChoice>

#### Selling a Bond That Has an Allowance {/* #selling-a-bond-that-has-an-allowance */}

<Picture name="bond-offer" />

Early in January of Year 4, a buyer offers Kodiak \$84,620, the bond's fair value, and Kodiak, which had not planned to sell, accepts. The credit loss has already been in net income, so the loss on the sale is measured from amortized cost **less the allowance**: \$84,620 - (\$96,620 - \$8,000) = (\$4,000). That is the loss that was in AOCI, and a reclassification adjustment takes it out:

```journal
Jan 3, Year 4
Dr. Cash[a]                                    84,620
Dr. Allowance for credit losses (AFS)[ca]       8,000
Dr. Loss on sale of investments[lo]             4,000
    Cr. Investment in AFS securities[a]            96,620
Dr. Fair value adjustment (AFS)[a]              4,000
    Cr. OCI (reclassification adjustment)[oci]      4,000
```

| | Year 1 | Year 2 | Year 3 | Year 4 | Total |
|---|---:|---:|---:|---:|---:|
| Interest income | \$9,000 | \$9,200 | \$9,420 | \$0 | \$27,620 |
| Credit loss expense | 0 | 0 | (8,000) | 0 | (8,000) |
| Loss on sale | 0 | 0 | 0 | (4,000) | (4,000) |
| **Net income** | **\$9,000** | **\$9,200** | **\$1,420** | **(\$4,000)** | **\$15,620** |
| OCI | 3,000 | (4,000) | (3,000) | 4,000 | 0 |
| **Comprehensive income** | **\$12,000** | **\$5,200** | **(\$1,580)** | **\$0** | **\$15,620** |

The total can be checked against cash. Kodiak received \$21,000 of interest and \$84,620 from the sale, and it paid \$90,000: \$105,620 - \$90,000 = \$15,620. OCI adds up to zero over the bond's life, so it changes only when each part is reported.

Timing matters here. Had Kodiak decided to sell before the end of Year 3, the whole \$12,000 gap would have been in Year 3 net income, with no allowance and nothing left in AOCI. And if Kodiak decides to sell in Year 4 but still holds the bond at its next reporting date, the allowance is written off against amortized cost, and the rest of the gap goes to net income then, as an impairment loss. The sale itself adds only the change in price since that date.

<RealExample logos="berkshire-hathaway" title="Most of the loss came before the sale">

<Picture name="power-plant" />

Berkshire Hathaway bought about \$2 billion of bonds of Energy Future Holdings, a Texas power company whose prospects depended on the price of natural gas. The price fell, and Berkshire wrote the bonds down through net income, by about \$1 billion in 2010 and \$390 million in 2011 ([annual report for 2011](https://www.berkshirehathaway.com/2011ar/2011ar.pdf)), and by \$337 million in 2012 and \$228 million in 2013 ([annual report for 2013](https://www.berkshirehathaway.com/2013ar/2013ar.pdf)). Then, in 2013, it sold them for \$259 million. With the \$837 million of interest that it had received, its loss before tax was \$873 million ([shareholder letter for 2013](https://www.berkshirehathaway.com/letters/2013ltr.pdf)). That was under the older rule before CECL, when a write-down lowered the bond's cost for good. Today, the credit loss goes in an allowance, which can be reversed if the outlook improves.

</RealExample>

<MultipleChoice id="MCQ-FAR-01549">

At December 31, Year 2, Grizzly Inc.'s available-for-sale bonds had an amortized cost of \$250,000, an allowance for credit losses of \$14,000, and a fair value of \$221,000. Grizzly had no plans to sell them. On January 2, Year 3, it accepted an unexpected offer of \$226,000, which included no accrued interest. What amount should Grizzly report as a gain or loss on the sale in its Year 3 income statement?

- \$5,000 gain
  > This measures the sale from the bonds' \$221,000 fair value. The \$15,000 unrealized loss in accumulated OCI also becomes part of net income when the bonds are sold.
- [o] \$10,000 loss
  > The \$14,000 credit loss has already been in net income, so the loss is measured from amortized cost less the allowance, \$236,000.
- \$15,000 loss
  > This is the unrealized loss in accumulated OCI at December 31, Year 2. The buyer paid \$5,000 more than the bonds' fair value on that date, so the loss on the sale is smaller.
- \$24,000 loss
  > This measures the loss from amortized cost alone, \$226,000 - \$250,000. The \$14,000 allowance was charged to credit loss expense earlier, and this would count it again.

Amortized cost less the allowance is \$250,000 - \$14,000 = \$236,000, so the loss is \$226,000 - \$236,000 = (\$10,000). The entry removes the bonds, their allowance, and the fair value adjustment, and reclassifies the unrealized loss out of OCI:

```journal
Jan 2, Year 3
Dr. Cash[a]                                                        226,000
Dr. Allowance for credit losses (AFS)[ca]                           14,000
Dr. Loss on sale of investments[lo]                                 10,000
    Cr. Investment in AFS securities[a]                                250,000
Dr. Fair value adjustment (AFS)[a]                                  15,000
    Cr. Other comprehensive income (reclassification adjustment)[oci]   15,000
```

The \$15,000 unrealized loss also leaves accumulated other comprehensive income, so OCI for Year 3 is \$15,000. Together with the \$10,000 loss, comprehensive income is \$5,000, the rise in value since year-end.

```drawing
id: FIG-FAR-00758
# The allowance has already taken part of the loss
text: A running total: Amortized cost, $250,000; allowance, minus $14,000; after the allowance, $236,000; loss, minus $10,000; sale price, $226,000.
bridge h=360 min=200000 $
- (start) Amortized // cost | 250000
- Allowance | -14000
- (total) After the // allowance | 236000
- Loss | -10000
- (total) Sale price | 226000
small The columns start at $200,000.
[phone]
table | Amount
- Amortized cost | $250,000
- Allowance | (14,000)
- (total) After the allowance | $236,000
- Loss | (10,000)
- (total) Sale price | $226,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01550">

At December 31, Year 1, Polar Co. had available-for-sale bonds, bought at par for \$300,000, with an allowance for credit losses of \$10,000 and a \$15,000 unrealized loss in accumulated other comprehensive income. In November, Year 2, Polar decided to sell the bonds before they recovered. It still held them at December 31, Year 2, when their fair value was \$275,000. Ignore income taxes. What amount, if any, should Polar report as a loss on the bonds in its Year 2 net income?

- \$0
  > This waits for the sale. Once the investor intends to sell before recovery, the rest of the decline goes to net income at the next reporting date.
- \$10,000
  > This charges the allowance to net income again. The credit loss was an expense when the allowance was recorded, so writing it off against amortized cost has no effect on income.
- [o] \$15,000
  > The bonds are \$25,000 below amortized cost, and \$10,000 of that has already been in net income as a credit loss.
- \$25,000
  > This is the whole amount by which fair value is below amortized cost. Polar charged \$10,000 of it to credit loss expense when it recorded the allowance.

When an investor decides to sell an available-for-sale bond, it writes the allowance off against amortized cost, writes the bond down to fair value through net income, and clears the fair value adjustment and accumulated OCI. Amortized cost less the allowance is \$290,000, so the loss is \$290,000 - \$275,000 = \$15,000:

```journal
Dec 31, Year 2
Dr. Allowance for credit losses (AFS)[ca]                          10,000
Dr. Impairment loss on AFS securities[lo]                          15,000
    Cr. Investment in AFS securities[a]                                25,000
Dr. Fair value adjustment (AFS)[a]                                 15,000
    Cr. Other comprehensive income (reclassification adjustment)[oci]  15,000
```

The \$15,000 unrealized loss leaves accumulated other comprehensive income at the same time, and the bonds' new amortized cost is \$275,000.

```drawing
id: FIG-FAR-00759
# Once Polar decides to sell, the whole decline is a loss
text: A bar. The decline, from $300,000 to $275,000: $10,000 (in net income before: the allowance) and $15,000 (in net income now: the rest).
stack max=25000 The decline, from $300,000 to $275,000
- gray 10000 $10,000 ;; In net income before: // the allowance
- green 15000 $15,000 ;; In net income now: // the rest
```

</MultipleChoice>

#### A Gap That Closes by Itself {/* #a-gap-that-closes-by-itself */}

If the borrower pays in full and the investor keeps the bond to the end, there is nothing to reclassify into net income. Fair value and amortized cost both reach the face amount on the last day, so every unrealized gain or loss reverses through OCI.

A three-year Treasury note issued in January 2021 shows it. Its coupon was only 0.125%, and by the end of 2022, interest rates had gone up sharply. An investor with \$100,000 of the notes, bought at the auction price of \$99,674 and classified as AFS, would have had these amounts, before tax:

| December 31 | Amortized cost | Fair value | The gap: balance in AOCI | OCI for the year |
|---|---:|---:|---:|---:|
| 2021 | \$99,778 | \$98,750 | (\$1,028) | (\$1,028) |
| 2022 | 99,887 | 95,313 | (4,574) | (3,546) |
| 2023 | 99,996 | 99,875 | (121) | 4,453 |

```drawing
id: FIG-FAR-00125
# The gap closes by itself
text: Amortized cost and fair value of the Treasury note. Amortized cost rises slowly from $99,674 to $99,996. Fair value falls to $95,313 at the end of 2022, $4,574 below amortized cost, and is back at $99,875 at the end of 2023.
slide: far/6.4/real/3
chart h=500 x=0..3.5 y=94000..102000:2000 $ xt="0 Bought, 1 End of 2021, 2 End of 2022, 3 End of 2023"
- line gray 0,99674 1,99778 2,99887 3,99996 at=0.9,101300 ;; Amortized cost
- line green 0,99674 1,98750 2,95313 3,99875 at=0.9,96200 ;; Fair value
- span 2,99887 2,95313 dx=0 anchor=start ;; $4,574
[phone]
chart h=560 x=0..3 y=94000..102000:2000 $ xt="1 2021, 2 2022, 3 2023" right=60
- line gray 0,99674 1,99778 2,99887 3,99996 at=0.75,101400 ;; Amortized cost
- line green 0,99674 1,98750 2,95313 3,99875 at=0.35,96200 ;; Fair value
- span 2,99887 2,95313 dx=0
small At December 31 of each year. The gap is $4,574 at the end of 2022.
```

In January 2024, the Treasury paid the \$100,000, and the last \$121 reversed. The four OCI amounts add up to zero, and net income had only the interest. (Fair value is the Treasury's own [price at each year-end](https://www.treasurydirect.gov/GA-FI/FedInvest/selectSecurityPriceDate), and amortized cost is worked out from the [auction price](https://www.treasurydirect.gov/TA_WS/securities/search?type=Note&dateFieldName=issueDate&startDate=2021-01-01&endDate=2021-04-30&format=json).)

<MultipleChoice id="MCQ-FAR-01551">

On January 1, Year 1, Bear Co. bought three-year bonds at par for \$200,000 and classified them as available-for-sale. Because market interest rates rose, their fair value was \$191,000 at December 31, Year 1, and \$196,000 at December 31, Year 2. On December 31, Year 3, the issuer paid the bonds in full. Ignore income taxes. Apart from interest, what amounts should Bear report for the bonds in its Year 3 net income and other comprehensive income, respectively?

- [o] \$0; \$4,000
  > Bear received exactly the bonds' amortized cost, so there is no gain or loss, and the \$4,000 loss still in accumulated OCI reverses through OCI.
- \$0; \$9,000
  > This reverses the whole Year 1 loss in Year 3. OCI already had \$5,000 of it back in Year 2, when fair value rose from \$191,000 to \$196,000.
- \$4,000; (\$4,000)
  > This treats the payment as a sale at a \$4,000 gain, reclassified out of OCI. Bear paid \$200,000 and received \$200,000, so no gain was realized.
- \$4,000; \$0
  > This measures a gain from the \$196,000 fair value on the last balance sheet, as for a trading security. A gain on an available-for-sale bond is measured from amortized cost.

At maturity, fair value and amortized cost are both the \$200,000 face amount, so the unrealized loss closes by itself. OCI is (\$9,000) in Year 1, \$5,000 in Year 2, and \$4,000 in Year 3, which adds up to zero. Nothing is reclassified, and over the three years, Bear's net income from the bonds is only the interest.

```drawing
id: FIG-FAR-00760
# The gap closes by itself when the bonds mature
text: A line chart of the bonds over three years. Amortized cost stays at $200,000. Fair value falls to $191,000 at the end of Year 1, rises to $196,000 at the end of Year 2, and is back at $200,000 when the issuer pays at the end of Year 3, so Year 3's rise is $4,000.
chart h=480 x=0..3.4 y=188000..204000:4000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3"
- line gray 0,200000 3,200000 at=1.1,202000 ;; Amortized cost
- line green 0,200000 1,191000 2,196000 3,200000 at=1.35,190000 ;; Fair value
- span 2,200000 2,196000 dx=0 anchor=end ;; $4,000
[phone]
table At the end of | Fair value | OCI
- Year 1 | $191,000 | ($9,000)
- Year 2 | 196,000 | 5,000
- Year 3, paid in full | 200,000 | __4,000__
- (total) Three years | | $0
```

</MultipleChoice>

### Transfers Between Categories {/* #transfers-between-categories */}

Classification is set when a debt security is bought, but intent can change. A transfer from one category to another is recorded at the security's **fair value** on the transfer date. What matters is what happens to the unrealized holding gain or loss that exists at that moment, and U.S. GAAP sends it where the new category would have put it:

| Transfer | Unrealized gain or loss at the transfer date |
|---|---|
| Into trading (from AFS or HTM) | Recognized in net income at once, including any amount held in AOCI |
| Out of trading | Already in net income, so it is not reversed |
| HTM to AFS | Recognized in OCI |
| AFS to HTM | Stays in AOCI and is amortized over the remaining life as an adjustment of yield |

Polar holds HTM corporate bonds with an amortized cost of \$300,000 and a fair value of \$312,000 when it decides it may sell them before maturity. It transfers them to AFS, and the \$12,000 unrealized gain goes to OCI:

```journal
Dr. Investment in AFS securities[a]       312,000
    Cr. Investment in HTM securities[a]        300,000
    Cr. Unrealized gain on AFS (OCI)[oci]       12,000
```

Had Polar moved the bonds into trading instead, the \$12,000 would have been a gain in net income. Transfers into or out of trading should be rare, because the trading category reflects active buying and selling, and a transfer out of HTM can taint the rest of the portfolio, as described above.

**Transfer from AFS to HTM and AOCI amortization.** When an AFS bond transfers to HTM, its fair value on the transfer date becomes the HTM bond's new amortized cost basis, creating a new discount or premium relative to face value. Any unrealized gain or loss already in AOCI **stays in AOCI** at the transfer date and is amortized over the bond's remaining life as an adjustment of yield, offsetting the amortization of that new discount or premium so the net interest income reflects the bond's original yield and AOCI reaches zero at maturity.

Suppose Bear Co. bought a \$100,000, five-year, 6% bond (annual interest) at par and classified it as AFS. At the end of Year 1, with four years left, market interest rates have risen to 7% and the bond's fair value is \$96,613. Bear has a \$3,387 credit balance in `Fair value adjustment (AFS)` and a \$3,387 unrealized loss in AOCI (with no credit loss). On December 31, Year 1, Bear has the positive intent and ability to hold the bond to maturity and transfers it to HTM:

```journal
Dec 31, Year 1
Dr. Investment in HTM securities[a]          96,613
Dr. Fair value adjustment (AFS)[a]            3,387
    Cr. Investment in AFS securities[a]         100,000
```

AOCI is untouched on the transfer date; it still holds the (\$3,387) unrealized loss. In Year 2, Bear amortizes the new \$3,387 discount at the 7% market rate (\$96,613 × 7% = \$6,763, giving \$763 of discount amortization) and amortizes \$763 of the AOCI loss against interest income:

```journal
Dec 31, Year 2
Dr. Cash[a]                                   6,000
Dr. Investment in HTM securities[a]             763
    Cr. Interest income[r]                        6,763
Dr. Interest income[r]                          763
    Cr. OCI (amortization of unrealized loss)[oci]  763
```

Net Year 2 interest income is \$6,000 (\$6,763 - \$763), matching the bond's original 6% yield. Over the four remaining years, the HTM carrying amount rises from \$96,613 to \$100,000 while the AOCI balance moves in lockstep from (\$3,387) back to \$0 at maturity.

<MultipleChoice id="MCQ-FAR-00269">

On January 1, Year 1, Bear Co. bought corporate bonds for \$410,000 and classified them as held-to-maturity. On December 31, Year 2, when the bonds' amortized cost was \$420,000 and their fair value was \$435,000, Bear transferred them to available-for-sale. It expects no credit losses. What amounts should Bear report in its Year 2 net income and other comprehensive income as a result of the transfer, respectively?

- \$0; \$0
  > This carries the bonds over at amortized cost, as if they kept their held-to-maturity measurement. A transfer is recorded at fair value, and the gain on a transfer to available-for-sale goes to OCI.
- [o] \$0; \$15,000
  > The bonds are transferred at their \$435,000 fair value, and the \$15,000 unrealized gain over amortized cost goes to OCI, as it would for any available-for-sale security.
- \$0; \$25,000
  > This measures the gain from the \$410,000 purchase price. The \$10,000 of discount amortization since then is already in interest income, so the unrealized gain is measured from amortized cost.
- \$15,000; \$0
  > This is the treatment for a transfer into trading, where the unrealized gain goes to net income at once. On a transfer from held-to-maturity to available-for-sale, it goes to OCI.

A transfer between categories is recorded at fair value. For a transfer from held-to-maturity to available-for-sale, the unrealized holding gain or loss at the transfer date is recognized in OCI:

```journal
Dec 31, Year 2
Dr. Investment in AFS securities[a] 435,000
    Cr. Investment in HTM securities[a] 420,000
    Cr. Unrealized gain on AFS (OCI)[oci] 15,000
```

Net income is not affected by the transfer, and OCI includes the \$15,000 gain, the excess of the \$435,000 fair value over the \$420,000 amortized cost.

```drawing
id: FIG-FAR-00761
# The transfer adds only the last step, up to fair value
text: A running total: Price paid, $410,000; discount amortized, plus $10,000; amortized cost, $420,000; to OCI, plus $15,000; fair value, $435,000.
bridge h=360 min=390000 $
- (start) Price paid | 410000
- Discount // amortized | +10000
- (total) Amortized // cost | 420000
- To OCI | +15000
- (total) Fair value | 435000
small The columns start at $390,000.
[phone]
table | Amount
- Price paid | $410,000
- Discount amortized | 10,000
- (total) Amortized cost | $420,000
- To OCI | 15,000
- (total) Fair value | $435,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00270">

On January 1, Year 1, Grizzly Inc. bought corporate bonds at par for \$250,000 and classified them as available-for-sale. Their fair value was \$238,000 at December 31, Year 1; \$241,000 on June 30, Year 2, when Grizzly transferred them to trading; and \$245,000 at December 31, Year 2. The bonds had no credit losses. What net amount should Grizzly report in its Year 2 net income for changes in the bonds' fair value?

- \$4,000 gain
  > This recognizes only the change after the transfer and leaves the \$9,000 unrealized loss at June 30 in AOCI. On a transfer into trading, the unrealized loss not yet in earnings goes to net income at once.
- [o] \$5,000 loss
  > The \$9,000 unrealized loss at the transfer date (\$241,000 against \$250,000 of amortized cost) goes to net income, and the \$4,000 rise after the transfer is a trading gain.
- \$7,000 gain
  > This takes the whole Year 2 rise from \$238,000 to \$245,000 into net income but never reclassifies the \$12,000 Year 1 loss held in AOCI.
- \$8,000 loss
  > This reclassifies the \$12,000 Year 1 loss from AOCI and adds the \$4,000 gain after the transfer, but it misses the \$3,000 recovery from January to June, which had already reduced the loss.

When a security moves into trading, the portion of its unrealized holding gain or loss not yet recognized in earnings is recognized in net income immediately. On June 30, the bonds' \$241,000 fair value is \$9,000 below their \$250,000 amortized cost, so the \$12,000 loss in AOCI is reclassified and offset by the \$3,000 recovery since year-end:

```journal
Jun 30, Year 2
Dr. Investment in trading securities[a] 241,000
Dr. Unrealized holding loss (net income)[lo] 9,000
    Cr. Investment in AFS securities[a] 238,000
    Cr. Unrealized loss on AFS (OCI)[oci] 12,000
```

The rise to \$245,000 by December 31 is a \$4,000 trading gain, so Year 2 net income includes a net loss of \$9,000 - \$4,000 = \$5,000. That is the whole decline from \$250,000 to \$245,000, because none of it reached net income before the transfer.

```drawing
id: FIG-FAR-00762
# The move to trading brings the old loss into net income
text: A table. Year 1: down to $238,000, OCI: ($12,000). June 30: moved at $241,000, OCI: 12,000; Net income: ($9,000). December 31: up to $245,000, Net income: 4,000. Since the purchase, OCI: $0; Net income: ($5,000).
table | OCI | Net income
- Year 1: down to $238,000 | ($12,000) |
- June 30: moved at $241,000 | 12,000 | ($9,000)
- December 31: up to $245,000 | | 4,000
- (total) Since the purchase | $0 | __($5,000)__
[phone]
table | OCI | Net income
- Year 1 | ($12,000) |
- June 30, moved | 12,000 | ($9,000)
- December 31 | | 4,000
- (total) Total | $0 | __($5,000)__
```

</MultipleChoice>

### Accrued Interest Purchased Between Interest Dates {/* #accrued-interest-purchased-between-interest-dates */}

When an investor buys a debt security between interest payment dates, the buyer pays the seller the bond's price **plus** the interest accrued since the last interest date (computed on the bond's face value times the stated coupon rate). Accrued interest paid at purchase is **never** added to the bond's cost; it is debited to **Interest receivable** (or debited directly to **Interest income** / **Interest revenue** as an offset against the full coupon collected on the next payment date).

On April 1, Year 1, Bear Co. buys a \$100,000, 6% bond (paying \$3,000 semiannually on January 1 and July 1) at par plus three months of accrued interest (\$100,000 × 6% × 3/12 = \$1,500), paying \$101,500 in cash:

```journal
Apr 1, Year 1
Dr. Investment in HTM securities[a]   100,000
Dr. Interest receivable[a]              1,500
    Cr. Cash[a]                           101,500
```

When Bear collects the full \$3,000 coupon on July 1, Year 1, the first \$1,500 settles the receivable and only the \$1,500 earned from April 1 to July 1 is recognized as interest income:

```journal
Jul 1, Year 1
Dr. Cash[a]                             3,000
    Cr. Interest receivable[a]              1,500
    Cr. Interest income[r]                  1,500
```

(If Bear instead debited Interest income for \$1,500 on April 1 and credited Interest income for \$3,000 on July 1, net interest income for the period would still be \$1,500.) The same rule applies to trading, AFS, and HTM bonds alike, even when the bond is bought at a discount or premium.

## Equity Securities {/* #equity-securities */}

Under U.S. GAAP (**ASC 321**), investments in stock that do **not** give the investor significant influence or control are measured at **fair value through net income (FVTNI)**. There is no AFS category for equity securities. Dividends received are dividend income.

Kodiak Partners buys equity securities for \$30,000. At year-end, fair value has risen to \$34,000:

```journal
Dr. Investment in equity securities[a]    4,000
    Cr. Unrealized holding gain (net income)[g]   4,000
```

Because the carrying amount already reflects every fair value change, the gain or loss on a later sale is only the change since the last remeasurement. If Kodiak sells the securities for \$37,000:

```journal
Dr. Cash[a]                           37,000
    Cr. Investment in equity securities[a] 34,000
    Cr. Gain on sale of investments[g]      3,000
```

Over the two years, net income includes the whole \$7,000 rise from \$30,000 to \$37,000, each part of it once:

```drawing
id: FIG-FAR-00126
# The gain on the sale counts from $34,000, not from cost
text: A bar of the $7,000 by which the securities went up. The first $4,000, from $30,000 to $34,000, was in the first year's net income. The other $3,000, from $34,000 to $37,000, is the gain on the sale.
slide: far/6.5/listed/4
stack max=7000 From $30,000 to $37,000
- gray 4000 $4,000 ;; In net income // at year-end
- green 3000 $3,000 ;; In net income // at the sale
```

<RealExample logos="berkshire-hathaway" title="Stock gains one year, stock losses the next">

<Picture name="shares" />

With a large portfolio of stocks, these changes can outweigh everything else a company earns. Berkshire Hathaway reported about \$78.5 billion of investment and derivative gains for 2021 and net earnings of about \$89.8 billion. For 2022, the same line was a loss of about \$67.9 billion, and the company [reported](https://www.sec.gov/Archives/edgar/data/1067983/000095017023004451/R4.htm) a net loss of about \$22.8 billion. The changes count whether or not the stocks are sold.

</RealExample>

<MultipleChoice id="MCQ-FAR-00271">

During Year 2, Bear Co. bought the following investments, all of which it still held at December 31, Year 2. Bear bought each bond at its par amount, none of the bonds has a credit loss, and Bear has no significant influence over any issuer.

| Investment | Cost | Fair value, Dec. 31, Year 2 |
|---|---:|---:|
| Corporate bonds classified as trading | \$100,000 | \$108,000 |
| Corporate bonds classified as available-for-sale | 200,000 | 215,000 |
| Government bonds classified as held-to-maturity | 150,000 | 141,000 |
| Common stock of a listed company (3% of its shares) | 80,000 | 92,000 |

What amount should Bear report as net unrealized holding gains in net income for Year 2?

- \$8,000
  > This includes only the trading bonds. Equity securities with readily determinable fair values are also measured at fair value through net income; there is no available-for-sale category for stock.
- \$11,000
  > This also recognizes the \$9,000 decline on the held-to-maturity bonds. HTM securities are carried at amortized cost, so changes in their fair value are not recognized.
- \$12,000
  > This includes only the stock, treating the trading bonds like available-for-sale bonds. Every change in the fair value of a trading security goes to net income.
- [o] \$20,000
  > The \$8,000 gain on the trading bonds and the \$12,000 gain on the stock go to net income.

Unrealized gains and losses go to net income for trading debt securities and for equity securities with readily determinable fair values: \$8,000 + \$12,000 = \$20,000. The \$15,000 gain on the available-for-sale bonds goes to other comprehensive income, and the held-to-maturity bonds stay at their \$150,000 amortized cost.

```drawing
id: FIG-FAR-00763
# Four changes in value, and only two reach net income
text: A table. Trading bonds, Change: $8,000; Where it goes: Net income. Available-for-sale bonds, Change: 15,000; Where it goes: OCI. Held-to-maturity bonds, Change: (9,000); Where it goes: Not recorded. Common stock, Change: 12,000; Where it goes: Net income.
table Investment | Change | Where it goes
- Trading bonds | $8,000 | __Net income__
- Available-for-sale bonds | 15,000 | OCI
- Held-to-maturity bonds | (9,000) | Not recorded
- Common stock | 12,000 | __Net income__
[phone]
table | Change | Goes to
- Trading | $8,000 | __Net income__
- Available-for-sale | 15,000 | OCI
- Held-to-maturity | (9,000) | Nowhere
- Common stock | 12,000 | __Net income__
```

</MultipleChoice>

### The Measurement Alternative {/* #the-measurement-alternative */}

Some equity securities, such as shares of a private company, do **not** have a readily determinable fair value. For these, an entity may elect, investment by investment, to measure the security at cost, adjusted for observable price changes in orderly transactions for the identical or a similar security of the same issuer, less impairment:

$$
\text{Carrying amount} = \text{Cost} \pm \text{Observable price changes} - \text{Impairment}
$$

At each reporting date, the entity makes a qualitative assessment of whether the security is impaired. If it is, the security is written down to fair value, and the loss goes to net income.

Suppose Koala Co. pays \$20,000 for 1,000 shares of Burrow Labs, a private company, and elects the measurement alternative:

- **Year 1:** No Burrow shares change hands, and nothing suggests an impairment, so the investment stays at **\$20,000**.
- **Year 2:** A new investor buys identical shares for \$32 each in an orderly transaction. Koala raises its investment to 1,000 × \$32 = **\$32,000** and recognizes a \$12,000 gain in net income.
- **Year 3:** Burrow loses its biggest customer, and the fair value of Koala's shares is \$14,000. Koala writes them down to **\$14,000** and recognizes an \$18,000 impairment loss in net income.

```drawing
id: FIG-FAR-00127
# The carrying amount moves only when something happens
text: A line chart of Koala's investment in Burrow Labs over three years. It stays at its $20,000 cost until new shares sell in Year 2, when it goes up to $32,000. It stays there until the impairment in Year 3, when it drops to $14,000.
slide: far/6.5/impair/4
chart h=500 x=0..4 y=0..40000:10000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3"
- line green 0,20000 1.5,20000 1.5,32000 3,32000 3,14000 3.9,14000
- note 0.4,24000 ;; Cost: $20,000
- note 1.85,36000 ;; New shares sell: $32,000
- note 3.1,9500 ;; Impaired: $14,000
[phone]
chart h=500 x=0..4 y=0..40000:10000 $ xt="1 Year 1, 2 Year 2, 3 Year 3"
- line green 0,20000 1.5,20000 1.5,32000 3,32000 3,14000 4,14000
- note 0.3,24000 ;; Cost
- note 1.65,36000 ;; New shares sell
- note 2.55,8500 ;; Impaired
```

<MultipleChoice id="MCQ-FAR-00272">

In Year 1, Kodiak Corp. paid \$400,000 for 10,000 shares of Cub Entertainment, a private company over which it has no significant influence, and elected the measurement alternative. In June, Year 2, Cub sold identical shares for \$46 each in an orderly transaction, and it later paid Kodiak a \$5,000 dividend. Kodiak found no indication of impairment, and its own cash flow model valued its shares at \$480,000. What amount should Kodiak report as its investment in Cub at December 31, Year 2?

- \$400,000
  > This keeps the investment at cost. Under the measurement alternative, cost is adjusted for observable price changes in orderly transactions for identical or similar securities of the same issuer.
- \$455,000
  > This also subtracts the dividend, as the equity method would. Kodiak has no significant influence, so the dividend is dividend income and does not change the carrying amount.
- [o] \$460,000
  > The June sale of identical shares at \$46 is an observable price change, so Kodiak remeasures its 10,000 shares to \$460,000 and reports the \$60,000 increase in net income.
- \$480,000
  > This uses Kodiak's own valuation model. The measurement alternative adjusts cost only for observable transactions and impairment, and an internal estimate of fair value is neither.

Under the measurement alternative, the carrying amount is cost, plus or minus observable price changes, less impairment. The June transaction is an observable price for identical shares of the same issuer, so Kodiak's shares go from \$400,000 to \$460,000 (10,000 × \$46), with the \$60,000 increase in net income. The \$5,000 dividend is dividend income, and no impairment is recorded because the qualitative assessment found none.

```drawing
id: FIG-FAR-00764
# A real sale moves the shares, and Kodiak's model does not
text: Columns. Cost: $400,000. Cub's sale, at $46 a share: $460,000. Kodiak's own model: $480,000.
columns h=360 min=300000 $
- gray Cost | 400000
- green Cub's sale, // at $46 a share | 460000
- gray Kodiak's // own model | 480000
small The columns start at $300,000.
[phone]
table Value of the shares | Amount
- Cost | $400,000
- Cub's sale, at $46 a share | __460,000__
- Kodiak's own model | 480,000
```

</MultipleChoice>

## Equity Method Investments {/* #equity-method-investments */}

<Picture name="panda-board" />

When an investor holds enough voting stock to have **significant influence** over the investee's operating and financial policies, but not control, fair value no longer tells the whole story. The investor applies the **equity method** (**ASC 323**).

Ownership of **20% to 50%** of the voting stock creates a **rebuttable presumption** of significant influence. The presumption can be overcome by evidence such as the investee's successful opposition to the investor's influence, and significant influence can exist below 20%. Indicators include representation on the board of directors, participation in policy-making, material transactions between the two companies, interchange of managerial personnel, and technological dependency. An investor that qualifies for the equity method may instead elect the fair value option.

An investor with control, usually through more than 50% of the voting stock, goes a step further and consolidates the investee, as the [Consolidated Financial Statements](../special-topics-and-transactions/consolidated-financial-statements.md) chapter explains:

```drawing
id: FIG-FAR-00128
# The percentage is where you start
text: A scale of the voting stock owned, from 0% to 100%. Below 20%, an investor usually uses fair value. From 20% to 50%, it is presumed to have significant influence and uses the equity method. Above 50%, it usually has control and consolidates.
slide: far/6.6/say/2
timeline 0..100 pad=60
- span gray 0..20 Fair value
- span green 20..50 Equity method
- span gray 50..100 Consolidate
- 0 0%
- 20 20%
- 50 50%
- 100 100%
```

<RealExample logos="coca-cola" title="Three bottlers under the equity method">

The Coca-Cola Company owns part of many of the companies that bottle its drinks. At the end of 2025, it owned 28% of Coca-Cola FEMSA, 22% of Coca-Cola HBC, and 18% of Coca-Cola Europacific Partners, and [it used the equity method](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/R15.htm) for all three, although the last stake is below 20%.

</RealExample>

### Core Mechanics {/* #core-mechanics */}

<Picture name="piggybank" />

The equity method treats the investor's share of the investee's results as if the investor had earned it directly:

1. **Record** the initial investment at cost.
2. **Increase** the investment for the investor's share of the investee's **net income** (or decrease it for a loss), recognizing the same amount as equity method income.
3. **Decrease** the investment for **dividends received**. Dividends are a return of the investment, not income, because the income was already recognized in step 2.

Panda Industries acquires 30% of Sloth Security for \$600,000. During the year, Sloth Security reports net income of \$200,000 and pays dividends of \$50,000.

```journal
Dr. Investment in Sloth Security[a]  600,000
    Cr. Cash[a]                           600,000
```

Panda's share of net income is \$60,000 (30% × \$200,000):

```journal
Dr. Investment in Sloth Security[a]   60,000
    Cr. Equity in earnings of investee[r]  60,000
```

Panda's share of dividends is \$15,000 (30% × \$50,000):

```journal
Dr. Cash[a]                           15,000
    Cr. Investment in Sloth Security[a]   15,000
```

The ending carrying amount is \$645,000 (\$600,000 + \$60,000 - \$15,000).

```drawing
id: FIG-FAR-00129
# Profits go in, and dividends come out
text: A T account of Panda's investment in Sloth Security. On the left, the cost of $600,000 and 30% of net income, $60,000. On the right, 30% of dividends, $15,000. The balance at year-end is $645,000.
slide: far/6.6/core/5
tacct Investment in Sloth Security
- left Cost | 600,000
- left 30% of net income | 60,000
- right 30% of dividends | 15,000
- left (total) Year-end | 645,000
```

<RealExample logos="coca-cola" title="Twice as much income as cash">

So the investor's income and the cash it receives can be far apart. In 2025, Coca-Cola's share of the profits of its equity method companies added about \$2.0 billion to its income, but the [dividends it received from them](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/R15.htm) were only about \$1.0 billion.

</RealExample>

<Picture name="empty-jar" />

If the investee reports losses, the investor records its share until the investment reaches zero and then generally stops, unless it has guaranteed the investee's obligations or committed to provide more support.

While the equity method is suspended, the investor keeps track of its share of the losses it has not recognized. If the investee later reports net income, the investor resumes recognizing its share only after that share equals the losses it did not recognize. Suppose Panda's investment had been reduced to zero with \$30,000 of its share of Sloth's losses unrecognized, and Sloth then earned \$200,000. Panda's \$60,000 share would first absorb the \$30,000, so Panda would recognize \$30,000 of equity method income that year.

<MultipleChoice id="MCQ-FAR-00273">

Bear Co. owns 40% of Polar Co.'s common stock and uses the equity method. The investment's carrying amount was \$100,000 at January 1, Year 2. Polar paid no dividends and reported a net loss of \$300,000 for Year 2 and net income of \$150,000 for Year 3. Bear has not guaranteed Polar's obligations or committed to further support. What amount, if any, should Bear report as equity in earnings of Polar for Year 3?

- \$0
  > This treats the equity method as ended once the investment reached zero. It is only suspended: Bear resumes recognizing income once its share of Polar's income covers the losses it did not recognize.
- [o] \$40,000
  > Bear's \$60,000 share of Year 3 income first absorbs the \$20,000 of Year 2 losses that Bear could not recognize after the investment reached zero.
- \$60,000
  > This is 40% of Polar's Year 3 income, ignoring the losses Bear did not recognize in Year 2. Bear resumes the equity method only after its share of income equals those unrecognized losses.
- \$80,000
  > This adds the \$20,000 of unrecognized Year 2 losses to Bear's share of income instead of subtracting it. The unrecognized losses must be absorbed before any income is recognized.

Bear's share of the Year 2 loss is \$120,000 (40% × \$300,000). With no guarantee or commitment, Bear recognizes only \$100,000, which brings the investment to zero, and tracks the other \$20,000. In Year 3, Bear's \$60,000 share of income (40% × \$150,000) first covers the \$20,000, so Bear recognizes \$40,000 of equity in earnings, and the investment's carrying amount is \$40,000 at December 31, Year 3.

```drawing
id: FIG-FAR-00765
# Year 3's income first covers the loss that was left out
text: Bars to compare. Bear's share of the Year 2 loss: $120,000: $100,000 (recorded, down to zero) and $20,000 (left out). Bear's share of Year 3 income: $60,000: $20,000 (covers it) and $40,000 (equity in earnings).
stack max=120000 Bear's share of the Year 2 loss: $120,000
- gray 100000 $100,000 ;; Recorded, down to zero
- (hatch) 20000 $20,000 ;; Left out
stack max=120000 Bear's share of Year 3 income: $60,000
- (hatch) 20000 $20,000 ;; Covers it
- green 40000 $40,000 ;; Equity in earnings
```

</MultipleChoice>

#### Losses Beyond the Common Stock {/* #losses-beyond-the-common-stock */}

An investor that has also bought the investee's preferred stock or bonds, or lent it money, can lose that too. So when the common stock is at zero, its share of the losses goes on to its **preferred stock, debt securities, loans, and advances**, starting with the one that would be paid last if the investee closed: preferred stock before a loan, for example. From there on, the share is not simply the common stock percentage. One accepted way is to use the investor's part of each layer: an investor that made 60% of the loans takes 60% of the losses that reach the loans. The recording stops when all of them are at zero, and the investor keeps track of the rest outside its books.

<Picture name="jar-pour" />

When profits return, the investor's share goes back the other way. It first covers the losses that were never recorded, then restores the loan, then the preferred stock, and last the common stock. Each period, the investor records these losses first. Only then does it test what is left of the loan and the other investments under their own rules, such as the one for expected credit losses.

In two cases, the investor goes on past zero:

- **A promise.** If the investor guaranteed the investee's debts or committed to more support, it records its share of the losses up to that amount, as a liability.
- **One bad event.** If a quick return to profit seems assured, as after a single large loss at a company that normally makes money, the investor keeps recording its share.

<RealExample logos="amazon" title="Down to almost nothing in three years">

Around 2000, Amazon owned large stakes in other young internet companies, such as Pets.com and drugstore.com, and used the equity method for them. They lost money, and Amazon's share of the losses was \$305 million in 2000 alone. New investments and mergers also moved the account, but it fell from \$227 million at the end of 1999 to \$52 million a year later, with Pets.com at zero, and to less than \$1 million [at the end of 2002](https://www.sec.gov/Archives/edgar/data/1018724/000095014903000355/v87419ore10vk.htm). Its [report for 2000](https://www.sec.gov/Archives/edgar/data/1018724/000103221001500087/d10k405.txt) gives the rule in one sentence: "Equity-method losses reduce our underlying investment balances until the recorded basis is reduced to zero."

</RealExample>

<MultipleChoice id="MCQ-FAR-01612">

Bear Co. uses the equity method for its 30% interest in Polar Co. Before recording its share of Polar's Year 3 loss, Bear carries Polar common stock at \$70,000, Polar preferred stock at \$50,000, and a loan to Polar at \$90,000. For all of these together, its share of the loss is \$150,000. Bear has guaranteed none of Polar's debts. What is the loan's carrying amount after the loss, before any allowance for credit losses?

- \$10,000
  > This takes the loss to the loan right after the common stock. The preferred stock would be paid after the loan if Polar closed, so it absorbs losses before the loan does.
- \$30,000
  > This is the part of the loss that reaches the loan, \$150,000 - \$70,000 - \$50,000, not the amount of the loan that is left.
- [o] \$60,000
  > The common stock and the preferred stock absorb \$120,000 of the loss, so the last \$30,000 reduces the loan.
- \$90,000
  > This stops recording losses once the stock is at zero. An investor that has also lent money to the investee goes on to the loan.

The loss goes first to the common stock, and then to Bear's other investments in Polar, starting with the one that would be paid last if Polar closed:

| Investment | Before | Loss | After |
|---|---:|---:|---:|
| Common stock | \$70,000 | \$70,000 | \$0 |
| Preferred stock | 50,000 | 50,000 | 0 |
| Loan | 90,000 | 30,000 | **60,000** |
| **Total** | **\$210,000** | **\$150,000** | **\$60,000** |

Bear records the whole \$150,000, because its investments in Polar are larger than that. It then tests the \$60,000 loan for expected credit losses.

```drawing
id: FIG-FAR-00766
# The common stock goes first, and the loan goes last
text: A bar. Bear's investments in Polar: $210,000: $70,000 (common stock: lost), $50,000 (preferred: lost), $30,000 (loan: lost) and $60,000 (what is left of the loan).
stack max=210000 Bear's investments in Polar: $210,000
- (hatch) 70000 $70,000 ;; Common stock: lost
- (hatch) 50000 $50,000 ;; Preferred: lost
- (hatch) 30000 $30,000 ;; Loan: lost
- green 60000 $60,000 ;; What is left // of the loan
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01613">

Losses at Cub Entertainment have reduced Grizzly Inc.'s equity method investment in Cub to zero. Grizzly owns no other Cub securities, has made no loans to Cub, and has not guaranteed Cub's debts or promised it more support. In which of the following situations should Grizzly continue to record its share of Cub's losses?

- [o] Cub's return to profit seems assured after one isolated loss
  > This is the exception for an investor with no guarantee or commitment. A single unusual loss at a business that will soon be profitable again is not a reason to stop.
- Cub's stock still has a quoted price that is well above zero
  > The equity method does not follow the stock's market price. A price above zero does not make Grizzly responsible for losses beyond its investment.
- Grizzly plans to keep its shares and its seat on Cub's board
  > Keeping its influence means that Grizzly still uses the equity method, but the method stops at zero for an investor with nothing more to lose.
- Grizzly owns more than one-third of Cub's voting common stock
  > The size of the interest sets Grizzly's share of the losses. It does not require Grizzly to record more than it has invested.

An investor normally stops at zero, because it cannot lose more than it put in, and keeps track of the unrecorded losses outside its books. It goes on in two cases: it has guaranteed the investee's debts or committed to more support, or the investee's quick return to profit seems assured. Grizzly has made no promise, so only the second case can apply.

```drawing
id: FIG-FAR-00767
# Losses stop at zero, with two ways to go on
text: Questions in order. Did Grizzly guarantee debts or promise support? If yes: Keep recording losses. Does a quick return to profit seem assured? If yes: Keep recording losses. At the end: Stop at zero.
fork
- Did Grizzly guarantee debts or promise support? | Yes > Keep recording losses
- Does a quick return to profit seem assured? | Yes > __Keep recording losses__
- (end) Stop at zero
```

</MultipleChoice>

#### Investee Preferred Stock and Other Comprehensive Income {/* #investee-preferred-stock-and-other-comprehensive-income */}

The equity method gives the investor its share of what belongs to the investee's **common** stockholders. When the investee has **cumulative** preferred stock outstanding, the preferred stockholders' claim comes first, so the investor computes its share of the investee's net income after deducting the year's preferred dividends, **whether or not they were declared**. For noncumulative preferred stock, only the dividends actually declared are deducted.

Suppose Sloth Security also has cumulative preferred stock, held by other investors, with an annual dividend of \$20,000. If Sloth earns \$200,000 and its board declares no dividends, Panda's equity in earnings is 30% × (\$200,000 - \$20,000) = \$54,000, not \$60,000.

The equity method also picks up the investee's other comprehensive income. If Sloth reports a \$10,000 unrealized gain on available-for-sale bonds in its OCI, Panda records its 30% share in its own OCI, not in equity in earnings, and increases the investment account:

```journal
Dr. Investment in Sloth Security[a]    3,000
    Cr. Share of investee's OCI[oci]        3,000
```

<MultipleChoice id="MCQ-FAR-00274">

Bear Co. owns 25% of Polar Co.'s common stock and uses the equity method. Unrelated investors hold all of Polar's cumulative preferred stock, which has an annual dividend of \$60,000. For Year 2, Polar reported net income of \$500,000 and other comprehensive income of \$40,000, and it declared no dividends. What amount should Bear report as equity in earnings of Polar for Year 2?

- \$65,000
  > This subtracts the whole \$60,000 preferred dividend from Bear's \$125,000 share. The preferred claim reduces the income available to all of Polar's common stockholders, so Bear bears only 25% of it.
- [o] \$110,000
  > Bear's 25% share of Polar's income after the \$60,000 cumulative preferred dividend, which is deducted even though it was not declared: 25% × \$440,000.
- \$120,000
  > This adds Bear's \$10,000 share of Polar's other comprehensive income. That share goes to Bear's own OCI, not to equity in earnings.
- \$125,000
  > This deducts no preferred dividends because none were declared. For cumulative preferred stock, the year's dividend is deducted whether or not it is declared.

An investor's share of earnings is computed after the investee's cumulative preferred dividends, declared or not: 25% × (\$500,000 - \$60,000) = \$110,000. Bear also records its \$10,000 share of Polar's OCI (25% × \$40,000) in its own OCI. Both amounts increase the investment, by \$120,000 in total, and no dividends reduce it.

```drawing
id: FIG-FAR-00768
# Preferred dividends come off first, declared or not
text: A bar. Polar's net income: $500,000: $60,000 (preferred), $110,000 (Bear's 25%) and $330,000 (the other common stockholders).
stack max=500000 Polar's net income: $500,000
- dark 60000 $60,000 ;; Preferred
- green 110000 $110,000 ;; Bear's 25%
- gray 330000 $330,000 ;; The other common stockholders
```

</MultipleChoice>

### Excess of Cost Over Book Value {/* #excess-of-cost-over-book-value */}

<Picture name="layer-cake" />

An investor usually pays more than its share of the investee's **book value**, because the investee's assets are worth more than their carrying amounts and because of goodwill. The excess is allocated first to identifiable assets whose fair value exceeds book value, with any remainder treated as goodwill. The investor does not record these amounts separately; they are part of the single investment account, but they affect the income it recognizes:

| Item | Treatment |
|------|-----------|
| Depreciable assets (fair value above book value) | Amortize the excess over the remaining useful life, reducing equity method income |
| Inventory (fair value above book value) | Expense the excess as the investee sells the inventory, usually in the first year |
| Land (fair value above book value) | **Not amortized** |
| Goodwill | **Not amortized** and not tested separately for impairment; the investment as a whole is evaluated for an other-than-temporary decline in value |

Panda pays \$600,000 for 30% of Sloth Security. Sloth's book value is \$1,500,000, and its building has a fair value \$200,000 above book value, with a remaining life of 10 years:

| Component | Amount |
|-----------|-------:|
| Cost | \$600,000 |
| Share of book value (30% × \$1,500,000) | (\$450,000) |
| **Total excess** | **\$150,000** |
| Allocated to building (30% × \$200,000) | (\$60,000) |
| **Goodwill** | **\$90,000** |

Each year Panda amortizes the \$60,000 building excess over 10 years. The extra depreciation is not on Sloth's books, so Panda records it as a reduction of its equity method income:

```journal
Dr. Equity in earnings of investee[r]  6,000
    Cr. Investment in Sloth Security[a]   6,000
```

Combined with the basic entries above, Panda's equity method income for the year is \$54,000, and its year-end carrying amount is \$639,000 (\$645,000 less \$6,000).

<MultipleChoice id="MCQ-FAR-00275">

On January 1, Year 2, Grizzly Inc. paid \$900,000 for 25% of Kodiak Corp.'s common stock and obtained significant influence. Kodiak's net assets had a carrying amount of \$3,000,000, equal to fair value except for equipment worth \$400,000 more, with a remaining life of five years. For Year 2, Kodiak reported net income of \$500,000 and paid dividends of \$200,000. What amount should Grizzly report as equity in earnings of Kodiak for Year 2?

- \$45,000
  > This amortizes the whole \$400,000 equipment excess (\$80,000 a year). Grizzly paid for only its 25% share of the excess, \$100,000, so it amortizes \$20,000 a year.
- \$55,000
  > This also subtracts Grizzly's \$50,000 share of the dividends. Dividends reduce the carrying amount of the investment, not equity method income.
- [o] \$105,000
  > Grizzly's 25% share of Kodiak's net income (\$125,000), less one year of amortization of its share of the equipment excess (\$100,000 ÷ 5 = \$20,000).
- \$125,000
  > This leaves out the amortization of the excess paid for the equipment. Kodiak depreciates the equipment on its carrying amount, so Grizzly records the extra depreciation on its share of the fair value excess.

Grizzly's \$900,000 cost exceeds its \$750,000 share of Kodiak's book value (25% × \$3,000,000) by \$150,000: \$100,000 for the equipment (25% × \$400,000) and \$50,000 of goodwill, which is not amortized. Equity in earnings is \$125,000 - \$20,000 = \$105,000. The year-end carrying amount is \$900,000 + \$105,000 - \$50,000 = \$955,000.

```drawing
id: FIG-FAR-00769
# Only the part paid for equipment wears away
text: A bar. Paid above 25% of book value: $150,000: $100,000 (equipment: $20,000 a year) and $50,000 (goodwill: not amortized). 25% of $500,000, less the $20,000, is $105,000.
stack max=150000 Paid above 25% of book value: $150,000
- green 100000 $100,000 ;; Equipment: $20,000 a year
- gray 50000 $50,000 ;; Goodwill: not amortized
small 25% of $500,000, less the $20,000, is $105,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00276">

On January 1, Year 2, Bear Co. paid \$1,000,000 for 40% of Polar Co.'s common stock and obtained significant influence. Polar's net assets had a carrying amount of \$2,000,000, equal to fair value except for inventory worth \$100,000 more and land worth \$250,000 more. In Year 2, Polar sold all of that inventory, reported net income of \$300,000, and paid dividends of \$80,000. What amount should Bear report as equity in earnings of Polar for Year 2?

- \$20,000
  > This expenses the whole \$100,000 inventory excess. Bear paid for only its 40% share of the excess, \$40,000, so that is the amount expensed when Polar sells the inventory.
- \$48,000
  > This also subtracts Bear's \$32,000 share of the dividends. Dividends reduce the carrying amount of the investment, not equity method income.
- [o] \$80,000
  > Bear's 40% share of Polar's net income (\$120,000), less its \$40,000 share of the inventory excess, which is expensed because Polar sold the inventory in Year 2.
- \$120,000
  > This leaves out the inventory excess. Polar's cost of goods sold reflects the inventory's carrying amount, so Bear expenses the extra \$40,000 it paid for its share when Polar sells the inventory.

Bear's \$1,000,000 cost exceeds its \$800,000 share of Polar's book value (40% × \$2,000,000) by \$200,000: \$40,000 for inventory (40% × \$100,000), \$100,000 for land (40% × \$250,000), and \$60,000 of goodwill. The inventory excess is expensed as Polar sells the inventory, all of it in Year 2. The land excess and the goodwill are not amortized. Equity in earnings is \$120,000 - \$40,000 = \$80,000, and the year-end carrying amount is \$1,000,000 + \$80,000 - \$32,000 = \$1,048,000.

```drawing
id: FIG-FAR-00770
# Only the inventory's extra cost is used up in Year 2
text: A table. Inventory, all sold, Amount: $40,000; Year 2 expense: $40,000. Land, Amount: 100,000; Year 2 expense: 0. Goodwill, Amount: 60,000; Year 2 expense: 0. Total, Amount: $200,000; Year 2 expense: $40,000. 40% of $300,000, less $40,000, is $80,000.
table What Bear paid extra for | Amount | Year 2 expense
- Inventory, all sold | $40,000 | __$40,000__
- Land | 100,000 | 0
- Goodwill | 60,000 | 0
- (total) Total | $200,000 | $40,000
small 40% of $300,000, less $40,000, is $80,000.
```

</MultipleChoice>

#### Intra-Entity Profits {/* #intra-entity-profits */}

<Picture name="last-fences" />

When an investor and its equity method investee sell goods to each other, part of the profit on the sale is, in effect, profit the investor made dealing with itself. Until the buyer resells the goods to an outside party, the investor eliminates **its percentage** of the profit still held in the buyer's inventory. The rule is the same whether the investor sells to the investee (a downstream sale) or the investee sells to the investor (an upstream sale), and the elimination reduces both equity in earnings and the investment account. When the goods are resold in a later year, the deferred profit is recognized then.

Panda, which owns 30% of Sloth Security, sells Sloth goods for \$100,000 that cost Panda \$60,000. At year-end, Sloth still holds a quarter of the goods. The unrealized profit is \$10,000 (25% × \$40,000), and Panda's share is \$3,000 (30% × \$10,000):

```journal
Dr. Equity in earnings of investee[r]   3,000
    Cr. Investment in Sloth Security[a]     3,000
```

The next year, when Sloth sells the rest of the goods to its customers, Panda reverses the entry and recognizes the \$3,000 in equity in earnings.

<MultipleChoice id="MCQ-FAR-00277">

Grizzly Inc. owns 40% of Kodiak Corp.'s common stock, bought at book value, and uses the equity method. For Year 2, Kodiak reported net income of \$400,000 and paid dividends of \$100,000. During Year 2, Kodiak sold Grizzly goods that cost \$90,000 for \$150,000, and at year-end Grizzly still held \$50,000 of them, at the price it paid. What amount should Grizzly report as equity in earnings of Kodiak for Year 2?

- \$136,000
  > This eliminates Grizzly's share of the \$60,000 gross profit on all the goods. Only the profit on the goods still in Grizzly's inventory is unrealized; the rest was realized when Grizzly resold them.
- \$140,000
  > This eliminates all \$20,000 of the unrealized profit, as in a consolidation. Under the equity method, Grizzly eliminates only its 40% share.
- [o] \$152,000
  > Grizzly's \$160,000 share of Kodiak's net income, less its 40% share of the \$20,000 profit in the goods it still holds (\$8,000).
- \$160,000
  > This makes no elimination, as if only sales by the investor to the investee mattered. Intra-entity profit is eliminated for upstream and downstream sales alike.

Kodiak's gross profit rate on the sales is 40% (\$60,000 ÷ \$150,000), so the \$50,000 of goods Grizzly still holds carries \$20,000 of unrealized profit. Grizzly eliminates its 40% share, \$8,000: equity in earnings is 40% × \$400,000 - \$8,000 = \$152,000. The \$40,000 of dividends Grizzly receives reduces the investment, not equity in earnings, and the \$8,000 is recognized in Year 3 if Grizzly sells the goods then.

```drawing
id: FIG-FAR-00771
# Grizzly holds back its share of the profit on unsold goods
text: A bar. The $50,000 of goods that Grizzly still holds: $30,000 (their cost to Kodiak), $8,000 (40% of the profit) and $12,000 (60%). 40% of $400,000, less $8,000, is $152,000.
stack max=50000 The $50,000 of goods that Grizzly still holds
- gray 30000 $30,000 ;; Their cost to Kodiak
- green 8000 $8,000 ;; 40% of // the profit
- gray 12000 $12,000 ;; 60%
small 40% of $400,000, less $8,000, is $152,000.
```

</MultipleChoice>

### Moving to the Equity Method {/* #moving-to-the-equity-method */}

<Picture name="buy-back" />

When an investor's ownership **increases** to the point of significant influence, for example from 15% to 25%, the equity method is applied **prospectively** from that date. Prior periods are not restated. The investor adds the cost of the new shares to the carrying amount of the shares it already holds. Because the earlier shares were measured at fair value through net income, their past fair value changes are already in earnings, and nothing needs to be reclassified.

Bear Co.'s 15% stake is carried at its fair value of \$300,000, and it pays \$200,000 in cash for another 10%:

```journal
Dr. Investment in investee (equity method)[a]   500,000
    Cr. Investment in equity securities[a]           300,000
    Cr. Cash[a]                                      200,000
```

From this point forward, Bear records its share of the investee's earnings and reduces the investment for dividends. Fair value adjustments stop.

<MultipleChoice id="MCQ-FAR-00278">

In Year 1, Bear Co. bought 10% of Polar Co.'s common stock for \$160,000 and measured it at fair value through net income. On July 1, Year 2, when that interest was worth \$200,000, Bear paid \$400,000 for another 20% and obtained significant influence. The carrying amount and fair value of Polar's net assets were then \$2,000,000. Polar earned \$300,000 evenly over Year 2 and paid a \$40,000 dividend on December 1. What amount should Bear report as its investment in Polar at December 31, Year 2?

- \$593,000
  > This starts from the \$160,000 Bear paid for its first shares. Those shares were carried at fair value, so the equity method starts from their \$200,000 carrying amount plus the cost of the new shares.
- \$622,000
  > This applies the equity method only to the 20% bought on July 1. From that date Bear has significant influence through its whole 30% interest, so it records 30% of Polar's income and dividends.
- [o] \$633,000
  > The \$600,000 basis on July 1, plus 30% of the \$150,000 Polar earned after July 1 (\$45,000), less 30% of the \$40,000 dividend (\$12,000).
- \$678,000
  > This records 30% of Polar's income for the whole year. The equity method applies prospectively from July 1, when Bear obtained significant influence, and earlier periods are not restated.

When an investment becomes qualified for the equity method, the investor adds the cost of the new shares to the carrying amount of the shares it already holds and applies the equity method from that date. Bear's basis is \$200,000 + \$400,000 = \$600,000, exactly 30% of Polar's \$2,000,000 of net assets, so there is no excess to amortize. Bear then adds \$45,000 (30% × \$300,000 × 6/12) and subtracts \$12,000 (30% × \$40,000): \$600,000 + \$45,000 - \$12,000 = \$633,000. The change in the first shares' fair value before July 1 is already in net income.

```drawing
id: FIG-FAR-00772
# The equity method starts on July 1, with the whole stake
text: A timeline of Year 2. Until July 1, Bear carries its 10% at fair value. On July 1, the equity method starts with $200,000 + $400,000. Then come 30% of six months of income, $45,000, and a $12,000 dividend on December 1, which leaves $633,000 on December 31.
timeline 0..12
- year gray 0..12 Year 2
- 6 w=420 July 1 ;; $200,000 + $400,000
- 11 ^ w=420 December 1 ;; Dividend: -$12,000
- 12 w=300 December 31 ;; __$633,000__
- span gray 0..6 10%, at fair value
- span green 6..12 30% of income: $45,000
```

</MultipleChoice>

#### The Day the Equity Method Starts {/* #the-day-the-equity-method-starts */}

Two things are measured on the day an investor gains significant influence:

1. **The old shares, one last time.** They go to fair value first, with the change in net income. That includes old shares with no quoted price that were carried at cost under the measurement alternative, because the price of the new shares is an observable price for them too. Suppose 10% of a company was carried at its cost of \$80,000, and the investor now pays \$300,000 for another 30%, or \$10,000 for each 1%. The old shares are worth \$100,000. The investor records a \$20,000 gain, and the equity method starts at \$400,000.
2. **The excess over book value, for the whole stake.** The investor compares the total, old shares and new, with its whole share of the investee's book value on that day. It does not go back to the day of the first purchase.

<Picture name="board" />

The day can also come without a purchase. If the investee buys back shares from its other owners, the investor's own shares become a larger part of what is left. Or the investor may win a seat on the board. The equity method starts then, in the same way, except that old shares carried under the measurement alternative stay at that amount if no observable price for them comes with the change.

<RealExample logos="berkshire-hathaway, occidental-petroleum" title="The day Berkshire's votes passed 20%">

In 2022, Berkshire Hathaway bought shares of Occidental Petroleum, an oil company, and carried them at fair value. On August 4, its voting interest passed 20%, and it [changed to the equity method as of that date](https://www.sec.gov/Archives/edgar/data/1067983/000095017023004451/R12.htm). At the end of the year, it owned 21.4%, and the account stood at \$11.5 billion, although the shares were worth \$12.2 billion. By the middle of 2023, the account was about \$8.8 billion more than Berkshire's share of Occidental's equity. Berkshire [concluded that all of the excess was goodwill](https://www.sec.gov/Archives/edgar/data/1067983/000095017023058993/R16.htm), and equity method goodwill is not amortized.

</RealExample>

<MultipleChoice id="MCQ-FAR-01614">

In Year 2, Panda Industries paid \$120,000 for 10% of the common stock of Sloth Bear Co., a private company, and carried it at cost under the measurement alternative. On July 1, Year 4, it paid \$360,000 for another 20% and gained significant influence. Sloth Bear's net assets then had a book value and a fair value of \$1,500,000. What amount of goodwill is included in Panda's equity method investment on that date?

- \$30,000
  > This leaves the old shares at their \$120,000 cost. The price of the new shares is an observable price for the old ones, so they go to fair value first.
- \$60,000
  > This is the goodwill in the new 20% alone, \$360,000 - \$300,000. The excess is measured for the whole 30% on the day that the equity method starts.
- [o] \$90,000
  > The whole 30% is measured at \$540,000 on that day, and 30% of the net assets' fair value is \$450,000.
- \$240,000
  > This compares the whole \$540,000 with only 20% of the net assets, \$300,000. Panda's share on that day is 30%.

The new shares cost \$360,000 ÷ 20 = \$18,000 for each 1%, so the old 10% is worth \$180,000. Panda records a \$60,000 gain on it in net income, and the equity method starts with the whole stake:

| Component | Amount |
|---|---:|
| Old shares, at fair value | \$180,000 |
| New shares, at cost | 360,000 |
| Equity method investment | \$540,000 |
| Share of net assets (30% × \$1,500,000) | (450,000) |
| **Goodwill** | **\$90,000** |

The goodwill stays inside the investment account and is not amortized.

```drawing
id: FIG-FAR-00773
# What the 30% is worth, and what it buys
text: Bars to compare. Panda's stake on July 1: $540,000: $180,000 (old 10%, at fair value) and $360,000 (new 20%, at cost). What it stands for: $450,000 (30% of the net assets) and $90,000 (goodwill).
stack max=540000 Panda's stake on July 1: $540,000
- dark 180000 $180,000 ;; Old 10%, at fair value
- gray 360000 $360,000 ;; New 20%, at cost
stack max=540000 What it stands for
- gray 450000 $450,000 ;; 30% of the net assets
- green 90000 $90,000 ;; Goodwill
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01615">

Bear Co. bought 18% of Polar Co.'s common stock in Year 1 and carried it at fair value through net income. On May 1, Year 2, Polar bought back shares from its other stockholders, which raised Bear's interest to 24% and gave it significant influence. Bear bought no shares itself. How should Bear account for its investment in its Year 2 financial statements?

- At fair value for all of Year 2, because Bear bought no new shares
  > What matters is significant influence, not how the investor got it. An investee's purchase of its own shares can bring the investor into the equity method.
- Under the equity method from January 1, with Year 1 unchanged
  > This starts the method before Bear had significant influence. From January 1 to April 30, Bear's 18% was an equity security at fair value.
- Under the equity method from January 1, with Year 1 restated
  > This applies the method to the past. The change is prospective, so neither Year 1 nor the first four months of Year 2 is restated.
- [o] Under the equity method from May 1, with nothing restated
  > The equity method starts on the day that Bear gains significant influence, and the earlier periods stay as reported.

An investor applies the equity method from the day it gains significant influence, whether through a purchase, a seat on the board, or a buyback by the investee. Bear measures its shares at fair value through May 1, with the change in net income. That amount becomes the opening balance of the equity method investment, and from then on, Bear records its share of Polar's income.

```drawing
id: FIG-FAR-00774
# The method changes on the day the influence starts
text: A timeline of Year 2. Until May 1, Bear carries its shares at fair value. On May 1, its 18% becomes 24%, and from then on it uses the equity method and records a share of Polar's income.
timeline 0..12
- year gray 0..12 Year 2
- 4 w=460 May 1 ;; Bear's 18% becomes 24%
- span gray 0..4 Fair value
- span green 4..12 Equity method: a share of Polar's income
```

</MultipleChoice>

#### Selling an Equity Method Investment {/* #selling-an-equity-method-investment */}

<Picture name="sells-three" />

When an investor sells some or all of an equity method investment, it first brings the equity method up to the date of sale, recording its share of the investee's income (and any dividends) for the part of the year it held the shares. The gain or loss is then the proceeds minus the carrying amount of the shares sold, which is the same fraction of the investment account as the fraction of the shares sold.

What happens next depends on the influence that remains. If the investor still has significant influence, it continues the equity method on the shares it keeps. If not, it stops applying the equity method: the retained shares keep their carrying amount, with no retroactive adjustment, and from then on they are accounted for as equity securities without significant influence.

Suppose Panda's investment in Sloth Security, with no excess of cost to amortize, has a carrying amount of \$645,000 at January 1. Sloth earns \$200,000 evenly over the year and pays no dividends before June 30, when Panda sells one-third of its shares for \$240,000. Panda first records \$30,000 of equity in earnings for the half year (30% × \$100,000), bringing the account to \$675,000. One-third of that, \$225,000, is removed:

```journal
Jun 30
Dr. Cash[a]                              240,000
    Cr. Investment in Sloth Security[a]       225,000
    Cr. Gain on sale of investments[g]         15,000
```

Panda keeps 20% of Sloth and, still having significant influence, continues the equity method on the remaining \$450,000.

<MultipleChoice id="MCQ-FAR-00279">

On January 1, Year 2, Bear Co. owned 30,000 of Polar Co.'s 100,000 common shares, carried at \$480,000 under the equity method with no excess of cost to amortize. Polar earned \$240,000 evenly over Year 2 and paid a \$50,000 dividend on February 15. On April 1, Year 2, Bear sold 10,000 of its shares for \$190,000 and kept significant influence. What amount should Bear report as the gain on the sale?

- \$11,000
  > This records Bear's share of Polar's income for the whole year before the sale. The equity method is brought up to the date of sale, so only three months of income, \$18,000, is added first.
- \$24,000
  > This treats the \$15,000 dividend as income, so it never reduces the investment. Under the equity method, dividends reduce the carrying amount of the shares, including those later sold.
- [o] \$29,000
  > The carrying amount on April 1 is \$483,000 after three months of income and the dividend, so the shares sold carry \$161,000, and the \$190,000 of proceeds exceeds that by \$29,000.
- \$35,000
  > This leaves out Bear's \$18,000 share of Polar's income from January through March. The equity method is applied up to the date of sale before the gain is measured.

Bear first brings the equity method up to April 1: \$480,000 + \$18,000 (30% × \$240,000 × 3/12) - \$15,000 (30% × \$50,000) = \$483,000. The 10,000 shares sold are one-third of Bear's 30,000, so they carry \$161,000, and the gain is \$190,000 - \$161,000 = \$29,000. Bear continues the equity method on the remaining \$322,000.

```drawing
id: FIG-FAR-00775
# Bring the account up to April 1, then sell a third of it
text: A running total: January 1, $480,000; three months of income, plus $18,000; February dividend, minus $15,000; April 1, $483,000. A third of $483,000 is $161,000, sold for $190,000.
bridge h=360 min=400000 $
- (start) January 1 | 480000
- Three months // of income | +18000
- February // dividend | -15000
- (total) April 1 | 483000
small The columns start at $400,000. A third of $483,000 is $161,000, sold for $190,000.
[phone]
table | Amount
- January 1 | $480,000
- Three months of income | 18,000
- February dividend | (15,000)
- (total) April 1 | $483,000
small A third of $483,000 is $161,000, sold for $190,000.
```

</MultipleChoice>

#### The Day the Equity Method Stops {/* #the-day-the-equity-method-stops */}

<Picture name="share-price" />

An investor that no longer has significant influence stops recording its share of the investee's results on that day. What it recorded before stays in the carrying amount of the shares it keeps, and that amount is their starting basis under U.S. GAAP for equity securities. The first measurement follows at once: shares with a quoted price go to fair value on the same day, with the difference in net income. Under the measurement alternative, shares with no quoted price move only if there is an observable price for them, such as the one in the sale itself. So one sale can bring two gains, one on the shares sold and one on the shares kept.

If the investor recorded a share of the investee's other comprehensive income over the years, that total is still in its accumulated other comprehensive income, and it leaves on the same day. After a sale, the part that goes with the shares sold is included in the gain or loss on the sale. The rest, which goes with the shares kept, is not part of that gain: it is offset against the carrying amount of those shares, before they go to fair value (see [When the Investor Sells Its Shares](/textbook/far/financial-statement-presentation/comprehensive-income#when-the-investor-sells-its-shares)).

<Picture name="prints-shares" />

An investor can lose influence without selling anything. When the investee issues new shares to others, the investor's percentage falls, and GAAP treats it as if the investor had sold that part of its stake, with a gain or loss in net income. Suppose Grizzly Inc. owns 24,000 of a company's 100,000 shares, carried at \$240,000, which is 24% of the company's net assets of \$1,000,000:

- **The new shares:** the company sells 50,000 shares to other investors at \$20 each, so its net assets become \$2,000,000.
- **Grizzly's new share:** 24,000 ÷ 150,000 = 16%, and 16% × \$2,000,000 = \$320,000.
- **The gain:** \$320,000 - \$240,000 = **\$80,000**, although Grizzly sold nothing.

If Grizzly has no significant influence with 16%, it also stops using the equity method that day.

<MultipleChoice id="MCQ-FAR-01616">

Kodiak Corp. carried its 25,000 shares of Panda Industries, a listed company, at \$500,000 under the equity method, with no related accumulated other comprehensive income. On December 31, Year 3, Kodiak sold 15,000 of the shares to one buyer for \$26 each and lost significant influence. Panda's quoted price was \$24 per share that day. What total gain should Kodiak report in its Year 3 net income as a result?

- \$40,000
  > This is only the gain on the 10,000 shares that Kodiak kept, \$240,000 - \$200,000. The sale of the other 15,000 brings a gain too.
- \$90,000
  > This is only the gain on the shares sold, \$390,000 - \$300,000. The shares kept are now equity securities and go to fair value on the same day.
- \$100,000
  > This measures all 25,000 shares at the \$24 quoted price. The 15,000 shares that Kodiak sold brought \$26 each.
- [o] \$130,000
  > The shares sold bring a gain of \$90,000, and the shares kept rise by \$40,000 when they go to fair value.

Each share is carried at \$500,000 ÷ 25,000 = \$20:

| Shares | Carrying amount | Measured at | Gain |
|---|---:|---:|---:|
| Sold: 15,000 | \$300,000 | \$390,000 | \$90,000 |
| Kept: 10,000 | 200,000 | 240,000 | 40,000 |
| **Total** | **\$500,000** | **\$630,000** | **\$130,000** |

The shares sold are measured at the price received, and the shares kept at the quoted price. From then on, Kodiak reports the changes in the fair value of the 10,000 shares and Panda's dividends in net income, and no share of Panda's income.

```drawing
id: FIG-FAR-00776
# The shares that Kodiak keeps bring a gain too
text: Columns. 15,000 sold, at $26: $300,000 (Carried at $20 a share), $390,000 (Price that day). 10,000 kept, at $24: $200,000 (Carried at $20 a share), $240,000 (Price that day).
columns h=360 $
- (legend) gray Carried at $20 a share
- (legend) green Price that day
- 15,000 sold, // at $26 | 300000 | 390000
- 10,000 kept, // at $24 | 200000 | 240000
[phone]
table Shares | Gain on each | Gain
- 15,000 sold | $6 | $90,000
- 10,000 kept | 4 | 40,000
- (total) Total | | $130,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01617">

Grizzly Inc. owns 30,000 of Cub Entertainment's 100,000 common shares and carries them at \$600,000 under the equity method, exactly 30% of Cub's net assets of \$2,000,000. On December 31, Year 5, Cub sold 20,000 new shares to other investors for \$50 each. Grizzly bought none of them and still has significant influence. What amount, if any, should Grizzly report as a gain in net income because of Cub's sale of shares?

- \$0
  > This waits for Grizzly to sell shares. When an investee issues shares to others, the investor accounts for its smaller percentage as if it had sold part of its interest.
- [o] \$150,000
  > Grizzly's 25% of Cub's larger net assets is \$750,000, which is \$150,000 more than its carrying amount.
- \$250,000
  > This is 25% of the \$1,000,000 that Cub received. It leaves out that Grizzly's share of the original \$2,000,000 also fell from 30% to 25%.
- \$300,000
  > This keeps Grizzly's share at 30%. After the sale, Grizzly owns 30,000 of 120,000 shares, or 25%.

Cub receives 20,000 × \$50 = \$1,000,000, and Grizzly's share falls to 30,000 ÷ 120,000 = 25%:

| Grizzly's share of Cub's net assets | Amount |
|---|---:|
| After the sale (25% × \$3,000,000) | \$750,000 |
| Before the sale (30% × \$2,000,000) | (600,000) |
| **Gain** | **\$150,000** |

The new investors paid \$50 a share for a company whose net assets were \$20 a share, so part of what they paid went to the shares that Grizzly already had. Grizzly still has significant influence, so it continues the equity method with \$750,000.

```drawing
id: FIG-FAR-00777
# A smaller share of a larger company
text: Bars to compare. Before: 30% of $2,000,000: $600,000 (Grizzly) and $1,400,000 (others). After: 25% of $3,000,000: $750,000 (Grizzly) and $2,250,000 (others).
stack max=3000000 Before: 30% of $2,000,000
- green 600000 $600,000 ;; Grizzly
- gray 1400000 $1,400,000 ;; Others
stack max=3000000 After: 25% of $3,000,000
- green 750000 $750,000 ;; Grizzly
- gray 2250000 $2,250,000 ;; Others
```

</MultipleChoice>

#### One Stake, In and Out of the Equity Method {/* #one-stake-in-and-out-of-the-equity-method */}

This example follows one investment for six years. In Year 1, Grizzly Inc. buys 10% of Otter Ferries, which carries cars across a bay, for \$80,000. At year-end, the shares are worth \$100,000, so Grizzly's net income includes a \$20,000 gain. On January 1, Year 2, Grizzly pays \$300,000 for another 30% and gains significant influence:

```journal
Jan 1, Year 2
Dr. Investment in Otter Ferries (equity method)[a]   400,000
    Cr. Investment in equity securities[a]           100,000
    Cr. Cash[a]                                      300,000
```

Year 1 is not restated, and the account does not start at \$380,000, the total of the two prices paid. On that day, Otter's net assets have a book value of \$750,000. Its boats are worth \$125,000 more than their book value and have five years left, and its land is worth \$50,000 more:

| Component | Amount |
|-----------|-------:|
| The whole stake | \$400,000 |
| Share of book value (40% × \$750,000) | (\$300,000) |
| **Total excess** | **\$100,000** |
| Boats (40% × \$125,000), \$10,000 a year | (\$50,000) |
| Land (40% × \$50,000), never depreciated | (\$20,000) |
| **Goodwill**, not amortized | **\$30,000** |

<Picture name="bay-bridge" />

In Year 2, Otter earns \$100,000 and pays \$25,000 of dividends. Then a bridge opens across the bay, and Otter loses \$500,000 in Year 3 and \$600,000 in Year 4. At the start of Year 4, Otter's owners lend it \$75,000 in proportion to their shares, so Grizzly lends \$30,000 (40%), but it promises nothing more. Otter turns to sightseeing trips and earns \$200,000 in Year 5 and \$250,000 in Year 6, when it repays the loan. Assume that no lasting drop in value has to be written down along the way.

```drawing
id: FIG-FAR-00130
# The account, down to zero and back
text: Five columns with Grizzly's investment in Otter Ferries at each year-end: $420,000 in Year 2, $210,000 in Year 3, zero in Year 4, $30,000 in Year 5, and $120,000 in Year 6, just before the sale.
slide: far/6.7/zero/2
columns h=360 max=440 $
- (legend) green Investment in Otter Ferries, at year-end, in thousands
- Year 2 | 420
- Year 3 | 210
- Year 4 | 0
- Year 5 | 30
- Year 6 | 120
```

- **Year 2:** the share of profit is \$40,000, less \$10,000 of extra depreciation, so Grizzly reports income of \$30,000. Its \$10,000 of dividends comes off the account, which ends at **\$420,000**.
- **Year 3:** the share of the loss is \$200,000, and the extra depreciation is \$10,000. The account falls by \$210,000 to **\$210,000**.
- **Year 4:** the share of the loss is \$240,000, and with the extra depreciation, there is \$250,000 to record. The first \$210,000 takes the account to **zero**, and the next \$30,000 takes the loan to zero. The last \$10,000 is not recorded. Grizzly only keeps track of it.
- **Year 5:** the share of profit is \$80,000, or \$70,000 after the extra depreciation. The first \$10,000 covers the loss that was not recorded, the next \$30,000 restores the loan, and the last \$30,000 goes into the account. Grizzly reports income of **\$60,000**, not \$70,000.
- **Year 6:** the share of profit is \$100,000, or \$90,000 after the last of the extra depreciation, and the account ends at **\$120,000**.

The entries for Year 4 and Year 5 show the order, down and then up. In Year 4, the stock goes first:

```drawing
id: FIG-FAR-00131
# Year 4's loss uses up the stock, and then the loan
text: Four columns for Year 4. Of the $250,000 to take off, $210,000 takes the stock to zero and $30,000 takes the loan to zero. The last $10,000 is left over, and is not recorded.
slide: far/6.7/loan/2
bridge h=430 max=260000 $
- (start) To take off // in Year 4 | 250,000
- The stock | -210,000
- The loan | -30,000
- (total) Left over | ((10,000))
```

```journal
Year 4
Dr. Equity in losses of investee[lo]                 240,000
    Cr. Investment in Otter Ferries (equity method)[a]   210,000
    Cr. Loan to Otter Ferries[a]                          30,000
```

In Year 5, the stock comes last:

```drawing
id: FIG-FAR-00132
# In Year 5, the profit goes back in the opposite order
text: Four columns for Year 5. Of the $70,000 to put back, $10,000 covers the loss that was never recorded and $30,000 restores the loan. The last $30,000 goes into the stock.
slide: far/6.7/back/2
bridge h=430 max=73000 $
- (start) To put back // in Year 5 | 70,000
- The old loss | -10,000
- The loan | -30,000
- (total) The stock | ((30,000))
```

```journal
Year 5
Dr. Loan to Otter Ferries[a]                          30,000
Dr. Investment in Otter Ferries (equity method)[a]    30,000
    Cr. Equity in earnings of investee[r]                 60,000
```

On December 31, Year 6, Grizzly sells three-quarters of its shares, 30% of Otter, for \$150,000. The 10% it keeps gives it no significant influence. The shares sold carry \$90,000 of the \$120,000 account:

```journal
Dec 31, Year 6
Dr. Cash[a]                                          150,000
    Cr. Investment in Otter Ferries (equity method)[a]    90,000
    Cr. Gain on sale of investments[g]                    60,000
```

The same price makes the 10% that Grizzly keeps worth \$50,000, so those shares go from their \$30,000 carrying amount to fair value on the same day:

```journal
Dec 31, Year 6
Dr. Investment in equity securities[a]                50,000
    Cr. Investment in Otter Ferries (equity method)[a]    30,000
    Cr. Unrealized gain on equity securities[g]           20,000
```

Year 6's net income has three amounts from Otter: \$90,000 of equity in earnings, the \$60,000 gain on the sale, and the \$20,000 gain on the shares kept. From Year 7 on, Grizzly records Otter's dividends and the changes in the shares' fair value, and no share of its profits.

<MultipleChoice id="MCQ-FAR-01618">

Bear Co. uses the equity method for its 40% interest in Polar Co. By the end of Year 4, its share of Polar's losses had reduced both its Polar common stock and a \$30,000 loan to Polar to zero, and another \$15,000 of losses had not been recorded. In Year 5, Polar earned \$250,000, paid no dividends, and repaid none of the loan. At what amount should Bear carry the common stock at December 31, Year 5?

- [o] \$55,000
  > Of Bear's \$100,000 share of the income, \$15,000 covers the unrecorded losses and \$30,000 restores the loan. The rest goes to the stock.
- \$70,000
  > This restores the loan but forgets the \$15,000 of losses that Bear never recorded. They come first when profits return.
- \$85,000
  > This covers the unrecorded losses but adds all the rest to the stock. The loan was the last to be written down, so it is restored before the stock.
- \$100,000
  > This adds Bear's whole share of the income to the stock, as if no losses had gone past it.

Bear's share of Polar's income is 40% × \$250,000 = \$100,000. It goes back in the opposite order from the losses:

| Order | Amount |
|---|---:|
| Losses that were never recorded, with no entry | \$15,000 |
| Loan, back to its full amount | 30,000 |
| Common stock, the rest | **55,000** |
| **Bear's share of the income** | **\$100,000** |

Bear reports equity in earnings of \$85,000, the part that it records on the loan and the stock.

```drawing
id: FIG-FAR-00778
# Income comes back in the opposite order from the losses
text: A bar. Bear's share of Year 5 income: $100,000: $15,000 (losses not recorded), $30,000 (the loan) and $55,000 (common stock).
stack max=100000 Bear's share of Year 5 income: $100,000
- (hatch) 15000 $15,000 ;; Losses not // recorded
- gray 30000 $30,000 ;; The loan
- green 55000 $55,000 ;; Common stock
```

</MultipleChoice>

### Comparing Fair Value and the Equity Method {/* #comparing-fair-value-and-the-equity-method */}

| Feature            | Fair Value (FVTNI)           | Equity Method                           |
| ------------------ | ---------------------------- | --------------------------------------- |
| Typical ownership  | Less than 20%                | 20% to 50%                              |
| Balance sheet      | Fair value                   | Cost plus share of earnings, less dividends and excess amortization |
| Income recognized  | Dividends, plus unrealized gains and losses | Share of investee's net income |
| Dividends received | Dividend income              | Reduce the carrying amount              |
| Goodwill           | Not applicable               | May arise on purchase (inside the investment account) |

:::tip[Dividends are the giveaway]

When a question asks about dividends received, check the method first. Under fair value they are income; under the equity method they reduce the investment. Recording equity method dividends as income double-counts the investee's earnings.

:::

<MultipleChoice id="MCQ-FAR-00280">

On January 1, Year 2, Grizzly Inc. paid \$450,000 for 15% of Kodiak Corp.'s voting common stock and did not elect the fair value option. It holds two of Kodiak's seven board seats and supplies the technology for its main product. No other shareholder owns more than 5%. For Year 2, Kodiak reported net income of \$400,000 and paid dividends of \$100,000. Which method should Grizzly use, and how should it report the dividends, respectively?

- Fair value through net income; dividend income
  > This applies the 20% threshold as a firm rule. Owning less than 20% only creates a presumption of no significant influence, and the board seats and technological dependency overcome it.
- Fair value through other comprehensive income; dividend income
  > U.S. GAAP has no available-for-sale category for equity securities, and Grizzly has significant influence in any case, so the equity method applies.
- Equity method; dividend income
  > This uses the right method but treats dividends as income. Under the equity method, Grizzly recognizes its share of Kodiak's income, and dividends are a return of the investment.
- [o] Equity method; reduction of the investment
  > Board representation and Kodiak's dependence on Grizzly's technology give Grizzly significant influence with only 15%, and equity method dividends reduce the carrying amount.

Ownership of 20% to 50% creates a rebuttable presumption of significant influence, but significant influence can also exist below 20%. Representation on the board and technological dependency are two of the indicators, and no larger shareholder blocks Grizzly's influence. Grizzly recognizes 15% of Kodiak's net income (\$60,000) as equity in earnings and reduces the investment by its \$15,000 share of the dividends, for a carrying amount of \$495,000 at December 31, Year 2.

```drawing
id: FIG-FAR-00779
# Grizzly has more of a say than 15% suggests
text: A table. 15% of the stock: Not by that alone. Two of seven board seats: Yes. Technology for the main product: Yes. No other holder above 5%: Yes. Method: Equity method.
table What Grizzly has | Significant influence?
- 15% of the stock | Not by that alone
- Two of seven board seats | Yes
- Technology for the main product | Yes
- No other holder above 5% | Yes
- (total) Method | __Equity method__
```

</MultipleChoice>

### Equity Method Impairment and the Fair Value Option {/* #equity-method-impairment-and-the-fair-value-option */}

<Picture name="four-investment-folders" />

**Impairment (other-than-temporary decline).** An equity method investment, including any embedded goodwill inside the investment account, is tested as a single unit under the equity method impairment model, not under CECL or the long-lived asset undiscounted cash flow test, and its embedded goodwill is not tested separately. Temporary drops in the investee's share price are ignored. If a decline in fair value below the carrying amount is **other than temporary** (evidenced by factors such as a series of operating losses, an inability to sustain earnings capacity, or an inability to recover the carrying amount), the investor writes the investment down to **fair value**, recognizes the impairment loss in **net income**, and establishes a new cost basis that is **never reversed** even if fair value later recovers. For example, if Grizzly Inc.'s equity method investment in Kodiak Corp. has a carrying amount of \$500,000 and suffers an other-than-temporary decline to a fair value of \$380,000:

```journal
Dr. Impairment loss on equity method investment[lo]  120,000
    Cr. Investment in Kodiak Corp.[a]                    120,000
```

**Fair value option.** Even when an investor holds significant influence (such as a 20% to 50% voting stake), it may elect the **fair value option** on an investment-by-investment basis when the investment is first acquired (or when an existing investment first qualifies for the equity method). Once elected, the choice is **irrevocable**. Under the fair value option, the equity method is not applied: the investor reports the investment at **fair value** at each reporting date, recognizes every change in fair value in **net income**, does not record its share of the investee's net income or amortize basis differences, and recognizes **dividends received as dividend income** in net income.

## Statement of Cash Flows Classification {/* #statement-of-cash-flows-classification */}

Under U.S. GAAP for the statement of cash flows, cash flows from buying, holding, and selling investments are classified by the category of investment and the nature of the cash flow:

| Cash flow item | Cash flow classification |
|---|---|
| Purchases and sales of **trading** securities (acquired for resale in a trading account) | **Operating** |
| Purchases, sales, and maturities of **AFS** and **HTM** debt securities | **Investing** |
| Purchases and sales of **non-trading equity securities** and **equity method** investments | **Investing** |
| **Interest received** and **non-equity-method dividends received** | **Operating** |
| **Dividends (distributions) received from equity method investees** | **Operating** (return on investment) or **Investing** (return of investment), per accounting policy election below |

For **distributions received from equity method investees**, U.S. GAAP permits an accounting policy election between two approaches, applied consistently:

- **Cumulative earnings approach:** Compare cumulative distributions received with the investor's cumulative equity in earnings. Distributions up to cumulative equity in earnings are presumed to be a return **on** investment (**operating** cash inflow); any excess is a return **of** investment (**investing** cash inflow).
- **Nature of the distribution approach:** Evaluate each distribution based on the underlying activity of the investee that generated it (for example, a dividend from routine operations is **operating**, while a distribution from the sale of a major plant is **investing**). If the information needed to determine the nature of a specific distribution is not available, the investor defaults to the cumulative earnings approach for that investee.

## Disclosures {/* #disclosures */}

Investment notes describe each category's amortized cost and fair value, the methods and assumptions used to measure fair value, unrealized gains and losses on AFS securities, the allowance for credit losses, and the significant terms of the instruments. Entities must also disclose **concentrations of credit risk**, including the maximum exposure to loss, even if no loss has occurred. The potential for loss is enough to require the disclosure.

## Summary {/* #summary */}

| Investment Type            | Measurement                              | Income Effect                                     |
| -------------------------- | ---------------------------------------- | ------------------------------------------------- |
| Trading debt               | Fair value                               | Unrealized gains and losses in net income         |
| AFS debt                   | Fair value                               | Credit losses in net income; other changes in OCI |
| HTM debt                   | Amortized cost, less allowance           | Interest income; credit losses through the allowance |
| Equity (default)           | Fair value                               | Unrealized gains and losses in net income         |
| Equity (no readily determinable fair value, elected) | Cost ± observable price changes, less impairment | Price changes and impairment in net income |
| Equity method (20% to 50%) | Cost plus share of earnings, less dividends | Share of investee net income, less excess amortization |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00281">

Bear Co. has not elected the fair value option for any of its investments. Which of the following investments may Bear report at amortized cost?

- [o] Treasury notes that Bear intends and is able to hold until they mature
  > Held-to-maturity debt securities are reported at amortized cost, and these notes meet the test: Bear has the positive intent and the ability to hold them to maturity.
- Listed common stock that Bear intends to hold for at least ten years
  > Equity securities have no held-to-maturity category, however long the investor plans to keep them. Without significant influence, listed stock is measured at fair value through net income.
- Corporate bonds that Bear would sell if it needed cash for an expansion
  > Bonds that may be sold are available-for-sale, reported at fair value. Held-to-maturity requires the positive intent and ability to hold the bonds until they mature.
- Municipal bonds that Bear bought to profit from short-term price changes
  > Bonds bought for short-term trading profits are trading securities, reported at fair value with every change in net income.

Only debt securities can be held-to-maturity, and only when the investor has the positive intent and ability to hold them until maturity. They are the one category reported at amortized cost. Trading and available-for-sale debt securities are reported at fair value, and equity securities with readily determinable fair values are measured at fair value through net income.

```drawing
id: FIG-FAR-00780
# Two tests before amortized cost
text: Questions in order. Is it a debt security? If no: Stock: fair value. Will Bear hold it until it matures? If no: Fair value. At the end: Amortized cost: the Treasury notes.
fork
- Is it a debt security? | No > Stock: fair value
- Will Bear hold it until it matures? | No > Fair value
- (end) Amortized cost: the Treasury notes
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00282">

Kodiak Corp.'s available-for-sale corporate bonds, bought at par for \$300,000 on January 1, Year 2, had a fair value of \$270,000 at December 31, Year 2. Kodiak attributes \$12,000 of the decline to credit losses. It intends to sell the bonds early in Year 3, before their amortized cost can be recovered. What amount should Kodiak report in its Year 2 net income as a loss on the bonds?

- \$0
  > This sends the whole decline to OCI. Because Kodiak intends to sell the bonds before recovering their amortized cost, the decline goes to net income.
- \$12,000
  > This is the credit loss that would be recorded through an allowance if Kodiak planned to hold the bonds. The allowance approach does not apply when the investor intends to sell before recovery.
- \$18,000
  > This is the noncredit portion of the decline, which would go to OCI if Kodiak planned to hold the bonds. Neither portion is split off when the investor intends to sell.
- [o] \$30,000
  > Kodiak intends to sell before recovering its amortized cost, so the entire \$30,000 excess of amortized cost over fair value is recognized in net income.

When an investor intends to sell an available-for-sale debt security, or more likely than not will be required to sell it, before recovering its amortized cost, the whole excess of amortized cost over fair value is recognized in net income, and the amortized cost basis is written down to fair value. No allowance is recorded:

```journal
Dec 31, Year 2
Dr. Impairment loss on AFS securities[lo] 30,000
    Cr. Investment in AFS securities[a] 30,000
```

The bonds' new amortized cost is \$270,000, and the \$12,000 credit loss estimate does not change the amount recognized.

```drawing
id: FIG-FAR-00781
# The plan to sell leaves nothing for OCI
text: Bars to compare. If Kodiak could wait for the bonds to recover: $12,000 (net income) and $18,000 (OCI). Kodiak intends to sell them: $30,000 (all of it: net income).
stack max=30000 If Kodiak could wait for the bonds to recover
- dark 12000 $12,000 ;; Net income
- gray 18000 $18,000 ;; OCI
stack max=30000 Kodiak intends to sell them
- green 30000 $30,000 ;; All of it: net income
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00283">

Grizzly Inc. held the following investments throughout Year 2. None of the bonds has a credit loss, and Grizzly has significant influence only over Kodiak Corp.

| Investment | Year 2 information |
|---|---|
| Held-to-maturity bonds, \$200,000 face amount, 5% stated rate, bought to yield 6% | Carrying amount at January 1, \$190,000; cash interest received, \$10,000; fair value at December 31, \$196,000 |
| Available-for-sale bonds bought at their par amount of \$100,000 | Cash interest received, \$4,000; fair value rose to \$106,000 |
| Listed common stock (2% of the company's shares) | Fair value fell from \$50,000 to \$47,000; dividends received, \$2,000 |
| 25% of Kodiak's common stock, equity method, no excess of cost | Kodiak's net income, \$80,000; dividends paid by Kodiak, \$40,000 |

What total amount should Grizzly report in its Year 2 net income from these investments?

- [o] \$34,400
  > Interest of \$11,400 on the held-to-maturity bonds and \$4,000 on the available-for-sale bonds, \$2,000 of dividends less the \$3,000 decline on the stock, and \$20,000 of equity in Kodiak's earnings.
- \$37,400
  > This leaves the \$3,000 decline in the stock's fair value out of net income, as if the stock were available-for-sale. Equity securities without significant influence are measured at fair value through net income.
- \$40,400
  > This includes the \$6,000 rise in the available-for-sale bonds' fair value. That unrealized gain goes to other comprehensive income, not net income.
- \$44,400
  > This also counts Grizzly's \$10,000 share of Kodiak's dividends as income. Under the equity method, dividends reduce the investment, because Grizzly's share of Kodiak's earnings is already income.

Net income includes interest on the debt securities, the stock's dividends and change in fair value, and equity in Kodiak's earnings:

| Item | Amount |
|---|---:|
| Interest on held-to-maturity bonds (\$190,000 × 6%) | \$11,400 |
| Interest on available-for-sale bonds | 4,000 |
| Dividends on the stock | 2,000 |
| Decline in the stock's fair value | (3,000) |
| Equity in Kodiak's earnings (25% × \$80,000) | 20,000 |
| Total | \$34,400 |

The held-to-maturity bonds' fair value is not used, the available-for-sale bonds' \$6,000 gain goes to OCI, and Grizzly's \$10,000 of Kodiak dividends reduces its investment.

```drawing
id: FIG-FAR-00782
# What counts in net income, and what stays out of it
text: A table. Held-to-maturity, In net income: $11,400; Left out: Fair value. Available-for-sale, In net income: 4,000; Left out: $6,000 gain: OCI. Listed stock, In net income: (1,000); Left out: Nothing. Kodiak, In net income: 20,000; Left out: $10,000 of dividends. Total, In net income: $34,400.
table | In net income | Left out
- Held-to-maturity | $11,400 | Fair value
- Available-for-sale | 4,000 | $6,000 gain: OCI
- Listed stock | (1,000) | Nothing
- Kodiak | 20,000 | $10,000 of dividends
- (total) Total | $34,400 |
[phone]
table | Net income | Left out
- Held to maturity | $11,400 | Fair value
- Available for sale | 4,000 | $6,000 gain
- Listed stock | (1,000) | Nothing
- Kodiak | 20,000 | Dividends
- (total) Total | $34,400 |
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00284">

In Year 1, Kodiak Corp. paid \$300,000 for shares of Cub Entertainment, a private company, elected the measurement alternative, and later increased their carrying amount to \$330,000 after an orderly sale of identical shares. At December 31, Year 2, a qualitative assessment indicated impairment. The shares' fair value was \$250,000, and the undiscounted cash flows expected from them were \$290,000. What amount, if any, should Kodiak report as an impairment loss for Year 2?

- \$0
  > This leaves the shares at their carrying amount until they are sold, as if the measurement alternative were a pure cost method. When the qualitative assessment indicates impairment, the shares are written down to fair value.
- \$40,000
  > This measures the loss with the undiscounted cash flows Kodiak expects, borrowing the recoverability test for long-lived assets. Under the measurement alternative, an impaired security is written down to fair value.
- \$50,000
  > This measures the loss from the \$300,000 original cost. The carrying amount already includes the \$30,000 increase for the observable price in Year 1.
- [o] \$80,000
  > The qualitative assessment indicates impairment, so the shares are written down from their \$330,000 carrying amount to their \$250,000 fair value.

Under the measurement alternative, the carrying amount is cost, plus or minus observable price changes, less impairment. Kodiak's shares were carried at \$330,000 after the Year 1 observable price change. When the qualitative assessment indicates impairment, the entity estimates fair value and writes the security down to it, with the loss in net income: \$330,000 - \$250,000 = \$80,000. The undiscounted cash flows play no part in the measurement.

```drawing
id: FIG-FAR-00783
# The loss counts from the last carrying amount, not from cost
text: A running total: Cost, $300,000; price change in Year 1, plus $30,000; carrying amount, $330,000; impairment, minus $80,000; fair value, $250,000.
bridge h=360 $
- (start) Cost | 300000
- Price change // in Year 1 | +30000
- (total) Carrying // amount | 330000
- Impairment | -80000
- (total) Fair value | 250000
[phone]
table | Amount
- Cost | $300,000
- Price change in Year 1 | 30,000
- (total) Carrying amount | $330,000
- Impairment | (80,000)
- (total) Fair value | $250,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00285">

Grizzly Inc. owns 30% of Kodiak Corp.'s common stock, which it carried at \$120,000 under the equity method at January 1, Year 2. It amortizes \$8,000 a year of the excess it paid for its share of Kodiak's equipment and has guaranteed \$1,000,000 of Kodiak's bank loans. For Year 2, Kodiak reported a net loss of \$500,000 and paid no dividends. What amount should Grizzly recognize as its equity method loss for Year 2?

- \$120,000
  > This stops at the investment's carrying amount. Because Grizzly has guaranteed Kodiak's obligations, it keeps recording its share of the losses after the investment reaches zero.
- \$142,000
  > This subtracts the amortization from Grizzly's share of the loss. Amortizing the equipment excess is extra depreciation, so it adds to the loss.
- \$150,000
  > This is Grizzly's 30% share of Kodiak's loss without the \$8,000 amortization of the excess paid for the equipment, which reduces equity method income every year.
- [o] \$158,000
  > Grizzly's 30% share of the \$500,000 loss plus \$8,000 of amortization, recognized in full because the guarantee commits Grizzly to support Kodiak.

The equity method loss is Grizzly's share of Kodiak's loss (30% × \$500,000 = \$150,000) plus the year's amortization of the excess paid for the equipment (\$8,000), or \$158,000. An investor normally stops at zero, but one that has guaranteed the investee's obligations keeps recording losses. The investment's \$120,000 balance becomes a \$38,000 credit balance, which Grizzly reports as a liability.

```drawing
id: FIG-FAR-00784
# With a guarantee, the account goes below zero
text: A running total: January 1, $120,000; 30% of the loss, minus $150,000; extra cost of equipment, minus $8,000; a liability, $38,000.
bridge h=400 $
- (start) January 1 | 120000
- 30% of // the loss | -150000
- Extra cost of // equipment | -8000
- (total) A liability | -38000
[phone]
table | Amount
- January 1 | $120,000
- 30% of the loss | (150,000)
- Extra cost of equipment | (8,000)
- (total) A liability | ($38,000)
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00286">

On January 1, Year 2, Bear Co. paid \$600,000 for 30% of the common stock of Polar Co., which gives Bear significant influence, and elected the fair value option for the investment. For Year 2, Polar reported net income of \$200,000 and paid dividends of \$50,000. The fair value of Bear's investment was \$640,000 at December 31, Year 2. What total amount should Bear report in its Year 2 net income from its investment in Polar?

- \$40,000
  > This includes only the change in fair value and treats the dividends as a return of the investment, as the equity method would. Under the fair value option, dividends are income.
- [o] \$55,000
  > The \$40,000 increase in fair value plus \$15,000 of dividends (30% × \$50,000), both in net income under the fair value option.
- \$60,000
  > This applies the equity method, 30% of Polar's net income. Bear elected the fair value option, which replaces the equity method for this investment.
- \$100,000
  > This adds Bear's \$60,000 share of Polar's net income to the \$40,000 change in fair value. Under the fair value option, Bear records no share of Polar's income.

An investor that qualifies for the equity method may instead elect the fair value option. The investment is then measured at fair value, with every change in net income, and the equity method is not applied, so dividends are income: \$40,000 (\$640,000 - \$600,000) + \$15,000 = \$55,000. The election cannot be reversed.

```drawing
id: FIG-FAR-00785
# Under the fair value option, dividends are income
text: A table. Rise in fair value, Fair value option: $40,000; Equity method: Not counted. 30% of Polar's income, Fair value option: Not counted; Equity method: $60,000. 30% of dividends, Fair value option: 15,000; Equity method: Off the investment. Net income, Fair value option: $55,000; Equity method: $60,000.
table | Fair value option | Equity method
- Rise in fair value | $40,000 | Not counted
- 30% of Polar's income | Not counted | $60,000
- 30% of dividends | 15,000 | Off the investment
- (total) Net income | __$55,000__ | $60,000
[phone]
table | Fair value option | Equity method
- Rise in value | $40,000 | 0
- Polar's income | 0 | $60,000
- Dividends | 15,000 | 0
- (total) Net income | __$55,000__ | $60,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00287">

Panda Industries holds \$3,000,000 of bonds issued by a single company, about 40% of its investment portfolio. The issuer has never missed a payment, and Panda expects no credit losses on the bonds. Which of the following should Panda disclose about the bonds in the notes to its financial statements?

- [o] The concentration and the maximum loss it could cause
  > Entities disclose significant concentrations of credit risk, including the maximum loss they would suffer if the counterparty failed to pay, whether or not any loss has occurred.
- No information, because no loss on the bonds has occurred
  > The potential for loss is enough to require the disclosure. A concentration of credit risk is disclosed even when every payment has been made.
- A loss contingency equal to the bonds' carrying amount
  > Panda expects no credit losses, so there is nothing to accrue or describe as a probable loss. The disclosure describes the exposure, not an expected loss.
- The concentration, but only after the issuer misses a payment
  > The disclosure does not wait for a default. It tells readers about an exposure that exists now.

Investment notes must disclose concentrations of credit risk, including the maximum exposure to loss, even if no loss has occurred. Panda's holding of one issuer's bonds is a significant concentration, so Panda describes it and the \$3,000,000 it could lose if the issuer failed to pay.

```drawing
id: FIG-FAR-00786
# One failed issuer could take 40% of the portfolio
text: A bar. Panda's investments: $3,000,000 (one company's bonds, about 40%) and Everything else (about 60%).
stack max=100 Panda's investments
- green 40 $3,000,000 ;; One company's bonds, about 40%
- gray 60 Everything else ;; About 60%
```

</MultipleChoice>
