---
uid: far-investments
description: "Trading, AFS, and HTM debt securities, equity securities, and the equity method, with journal entries. Free FAR chapter with practice questions."
---

# Investments

Companies invest surplus cash in other entities' bonds and stock, and some buy large enough stakes to influence how the other company is run. The accounting for these investments turns on one idea: **classification drives measurement**. The category an investment falls into determines whether it is carried at fair value or amortized cost, and whether changes in its value hit net income, other comprehensive income, or neither. This chapter covers debt securities first, then equity securities, then the equity method for investments that give the investor significant influence.

## Financial Instruments {/* #financial-instruments */}

A **financial instrument** is cash, an ownership interest in an entity, or a contract that creates a financial asset for one party and a financial liability (or equity instrument) for the other. Receivables, debt securities, and equity securities are financial assets; accounts payable, notes payable, and bonds payable are financial liabilities. This chapter is about the investor's side: debt and equity securities held as assets.

## Debt Securities {/* #debt-securities */}

A **debt security** represents a creditor relationship, such as a government bond, a corporate bond, or commercial paper. Under Accounting Standards Codification (ASC) 320, a debt security is classified when it is acquired into one of three categories, based on management's intent and ability:

```drawing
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

Interest income on all three categories is recognized using the effective interest method, so any premium or discount is amortized over the life of the security.

Any of these securities may instead be measured at fair value with all changes in net income under the **fair value option** (ASC 825). The election is made instrument by instrument, generally when the investment is first recognized, and it cannot be reversed. It is also available for investments that would otherwise use the equity method. The [Fair Value Measurement](../special-topics-and-transactions/fair-value-measurement.md) chapter covers the election.

<MultipleChoice id="MCQ-FAR-00262">

On January 1, Year 1, Bear Co. bought corporate bonds at their par amount. Bear has the positive intent and ability to hold the bonds until they mature, but when it bought them it elected the fair value option for them. In Year 2, after the bonds' fair value fell below their amortized cost, Bear's board voted to measure the bonds at amortized cost from then on. How should Bear measure the bonds in its December 31, Year 2, balance sheet?

- Amortized cost, because Bear intends to hold the bonds to maturity
  > This is the held-to-maturity treatment that would apply without the election. Once Bear elected the fair value option, its intent to hold the bonds no longer decides how they are measured.
- Amortized cost, because Bear's board revoked the election in Year 2
  > The election is irrevocable. A later change of mind, even one prompted by a fall in fair value, cannot undo it.
- Fair value, with the change in fair value in other comprehensive income
  > This is the available-for-sale treatment. Under the fair value option, every change in fair value goes to net income, not OCI.
- [o] Fair value, with the change in fair value in net income
  > The fair value option is elected instrument by instrument, generally when the investment is first recognized, and it cannot be reversed, so the bonds stay at fair value with all changes in net income.

Under the fair value option in ASC 825, an entity may measure an eligible financial instrument at fair value, with all changes in fair value in net income. Bear made the election for these bonds when it bought them, so its intent to hold them to maturity no longer determines their measurement, and the board's Year 2 vote has no effect because the election cannot be reversed. Bear reports the bonds at fair value at December 31, Year 2, and the Year 2 decline in fair value is a loss in net income.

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

Grizzly Inc. holds a portfolio of corporate bonds that it classifies as trading, and it bought each bond at its par amount. At December 31, Year 1, the portfolio's cost was \$250,000 and its fair value was \$260,000. During Year 2, Grizzly bought another bond for the portfolio for \$40,000 and sold none, and it received \$15,000 of interest on the bonds. At December 31, Year 2, the fair value of the whole portfolio was \$310,000. What amount, if any, should Grizzly report as a net unrealized holding gain on the portfolio in its Year 2 net income?

- \$0
  > This treats the bonds like available-for-sale securities, whose fair value changes go to OCI. Every change in the fair value of a trading security goes to net income.
- [o] \$10,000
  > Before the year-end remeasurement, the portfolio was carried at \$300,000: its \$260,000 fair value at the start of the year plus the \$40,000 bond. Fair value rose to \$310,000.
- \$20,000
  > This measures the gain from the portfolio's total cost of \$290,000. The \$10,000 gain that arose in Year 1 was already reported in Year 1 net income, so Year 2 reports only the change since then.
- \$50,000
  > This compares year-end fair value with the \$260,000 fair value at the start of the year without adding the \$40,000 bond bought during the year. Buying a bond increases the carrying amount, but it is not a gain.

Trading securities are remeasured to fair value at each reporting date, and the change since the last remeasurement goes to net income. Grizzly's carrying amount before the Year 2 remeasurement was \$260,000 + \$40,000 = \$300,000, so the Year 2 unrealized holding gain is \$310,000 - \$300,000 = \$10,000. The \$15,000 of interest is reported separately as interest income and does not affect the holding gain.

</MultipleChoice>

### Available-for-Sale Securities {/* #available-for-sale-securities */}

AFS securities are also reported at **fair value**, but the unrealized gains and losses go to **OCI** and accumulate in equity as accumulated other comprehensive income (AOCI). The exception is a decline caused by **credit losses**: that portion is recognized in net income through an allowance (ASC 326-30). The allowance cannot exceed the amount by which fair value is below amortized cost, because an investor could always sell the security at fair value.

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

The investment is now reported at its \$92,000 fair value: \$100,000 of amortized cost, less the \$5,000 allowance and the \$3,000 noncredit decline recorded through OCI. If the credit outlook later improves, the allowance is reduced and the recovery goes to net income.

One case skips the allowance. If Polar **intends to sell** the security, or **more likely than not will be required to sell** it before its amortized cost is recovered, the entire \$8,000 excess of amortized cost over fair value is recognized in net income, and the amortized cost basis is written down to \$92,000.

```drawing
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

<Logos of="svb" />

Silicon Valley Bank shows how much can wait in OCI. At the end of 2022, its parent, SVB Financial Group, had AFS securities that had cost about \$28.6 billion and had a fair value of about \$26.1 billion. The balance sheet showed the fair value, but because the bank had not sold the securities, the drop went to OCI. The company's [Form 10-K for 2022](https://www.sec.gov/Archives/edgar/data/719739/000071973923000021/R6.htm) reported a profit and, beside it, a comprehensive loss:

```drawing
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

<MultipleChoice id="MCQ-FAR-00264">

On January 1, Year 2, Polar Co. bought corporate bonds at their par amount of \$500,000 and classified them as available-for-sale. At December 31, Year 2, the bonds' fair value was \$440,000. Polar's analysis of the cash flows it expects to collect shows a credit loss of \$25,000; the rest of the decline reflects a rise in market interest rates. Polar does not intend to sell the bonds, and it is not more likely than not that it will be required to sell them before it recovers their amortized cost. What amount, if any, should Polar report as credit loss expense for Year 2?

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

After the first year, the carrying amount is \$96,613 (\$95,900 + \$713), and it reaches the \$100,000 face amount at maturity.

A premium works the other way. Had the market rate been 5%, Grizzly would have paid \$104,329 for the same bond. It would have received more cash each year than it earned, and amortizing the premium would have brought the carrying amount down to \$100,000:

```drawing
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

HTM securities are financial assets at amortized cost, so they follow the **current expected credit loss (CECL)** model in ASC 326-20. An allowance for **lifetime expected credit losses** is recorded from the date of purchase and adjusted at each reporting date, as with trade receivables. Expected losses may be zero for securities such as U.S. Treasuries. If Grizzly estimates lifetime expected credit losses of \$1,200 on its bond at year-end:

```journal
Dr. Credit loss expense[x]               1,200
    Cr. Allowance for credit losses (HTM)[ca]  1,200
```

The bond is then reported at \$95,413, its amortized cost of \$96,613 less the allowance.

<Logos of="svb" />

The allowance covers expected credit losses only, not a drop in the bond's market price. At the end of 2022, the [balance sheet](https://www.sec.gov/Archives/edgar/data/719739/000071973923000021/R3.htm) of Silicon Valley Bank's parent had \$91.3 billion of HTM securities at amortized cost, and gave their fair value, \$76.2 billion, in parentheses on the same line. The allowance on them was only \$6 million, because the gap of about \$15 billion was not about borrowers who could not pay. It was in neither net income nor equity, and the company's whole equity was \$16.3 billion.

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00267">

On January 1, Year 1, Panda Industries bought \$400,000 face amount of 6% bonds that pay interest each December 31 and mature on December 31, Year 5. Panda paid \$417,318, a price that yields 5%, and classified the bonds as held-to-maturity. At December 31, Year 1, Panda estimated lifetime expected credit losses on the bonds of \$4,000, and the bonds' fair value was \$405,000. What amount should Panda report for the bonds in its December 31, Year 1, balance sheet?

- [o] \$410,184
  > Amortized cost after the first year's premium amortization is \$414,184, and the bonds are reported net of the \$4,000 allowance for credit losses.
- \$413,318
  > This subtracts the allowance from the \$417,318 price without amortizing the premium. Interest income of \$20,866 is less than the \$24,000 of cash interest, and the \$3,134 difference reduces the carrying amount.
- \$414,184
  > This is amortized cost before the allowance. Held-to-maturity securities are reported net of an allowance for lifetime expected credit losses, recorded through net income.
- \$416,452
  > This adds the \$3,134 of amortization to the price, as if the bonds had been bought at a discount (\$417,318 + \$3,134 - \$4,000). A premium is amortized down toward the \$400,000 face amount.

Held-to-maturity securities are reported at amortized cost less an allowance for lifetime expected credit losses. Year 1 interest income is \$417,318 × 5% = \$20,866, and the cash interest is \$400,000 × 6% = \$24,000, so \$3,134 of premium is amortized and amortized cost is \$414,184. Less the \$4,000 allowance, the bonds are reported at \$410,184. The \$405,000 fair value is not used, because held-to-maturity securities are not remeasured to fair value.

</MultipleChoice>

### Available-for-Sale Bonds Bought at a Discount or Premium {/* #available-for-sale-bonds-bought-at-a-discount-or-premium */}

An AFS bond bought at a discount or premium is tracked at two amounts at once. Interest income is measured exactly as for an HTM bond: the effective interest method applied to **amortized cost**, never to fair value. The fair value remeasurement is a separate layer on top. At each reporting date, the unrealized holding gain or loss is fair value minus amortized cost, and the amount recorded in OCI for the period is the change in that difference since the last balance sheet date.

Suppose Grizzly had classified the \$100,000, 6% bond from the HTM example, bought for \$95,900 to yield 7%, as AFS instead. Interest income for the first year is still \$6,713, and amortized cost rises to \$96,613. If fair value at year-end is \$98,000, the unrealized gain is \$98,000 - \$96,613 = \$1,387, not the \$2,100 rise from the purchase price, because \$713 of that rise is discount amortization already reported as interest income:

```journal
Dr. Investment in AFS securities[a]        1,387
    Cr. Unrealized gain on AFS (OCI)[oci]       1,387
```

```drawing
# Only part of the $2,100 rise is an OCI gain
text: A bar of the $2,100 by which the bond's fair value of $98,000 is above its $95,900 purchase price. The first $713 is discount amortization, already in interest income. The other $1,387 is the unrealized gain in OCI.
slide: far/6.2/discount/2
stack max=2100 From $95,900 to $98,000
- gray 713 $713 ;; Discount amortization: // interest income
- green 1387 $1,387 ;; Unrealized gain: // OCI
```

The bond is reported at its \$98,000 fair value. The next year, interest income is again based on amortized cost (\$96,613 × 7%), and OCI records only the change in the gap between fair value and the new amortized cost.

<MultipleChoice id="MCQ-FAR-00268">

On January 1, Year 1, Panda Industries bought \$500,000 face amount of 5% bonds that pay interest each December 31 and mature on December 31, Year 5. Panda paid \$478,938, a price that yields 6%, and classified the bonds as available-for-sale. At December 31, Year 1, the bonds' fair value was \$490,000, and Panda expects no credit losses. Panda uses the effective interest method. What amount should Panda report as an unrealized holding gain in other comprehensive income for Year 1?

- \$6,062
  > This applies the 6% yield to the \$500,000 face amount, giving \$30,000 of interest income, \$5,000 of amortization, and an amortized cost of \$483,938. The yield is applied to the bonds' carrying amount, \$478,938.
- \$6,850
  > This amortizes the \$21,062 discount on a straight-line basis (\$4,212 a year), for an amortized cost of \$483,150. Panda uses the effective interest method, which amortizes \$3,736 in Year 1.
- [o] \$7,326
  > Interest income of \$28,736 less \$25,000 of cash interest amortizes \$3,736 of the discount, so amortized cost is \$482,674, and fair value exceeds it by \$7,326.
- \$11,062
  > This measures the gain from the \$478,938 purchase price. Part of the rise in value is the \$3,736 of discount amortization, which is already reported as interest income.

Interest income on an available-for-sale bond is measured on amortized cost, just as for a held-to-maturity bond: \$478,938 × 6% = \$28,736. The cash interest is \$500,000 × 5% = \$25,000, so \$3,736 of discount is amortized, and amortized cost at December 31, Year 1, is \$482,674. The unrealized holding gain is fair value minus amortized cost: \$490,000 - \$482,674 = \$7,326, recorded in OCI. The bonds are reported at their \$490,000 fair value.

</MultipleChoice>

### Transfers Between Categories {/* #transfers-between-categories */}

Classification is set when a debt security is bought, but intent can change. A transfer from one category to another is recorded at the security's **fair value** on the transfer date. What matters is what happens to the unrealized holding gain or loss that exists at that moment, and ASC 320 sends it where the new category would have put it:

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

<MultipleChoice id="MCQ-FAR-00269">

On January 1, Year 1, Bear Co. bought corporate bonds for \$410,000 and classified them as held-to-maturity. On December 31, Year 2, Bear decided that it might sell the bonds to finance an expansion, and it transferred them to available-for-sale. At that date, the bonds' amortized cost was \$420,000 and their fair value was \$435,000, and Bear expects no credit losses. What amounts should Bear report in its Year 2 net income and other comprehensive income as a result of the transfer, respectively?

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00270">

On January 1, Year 1, Grizzly Inc. bought corporate bonds at their par amount of \$250,000 and classified them as available-for-sale. At December 31, Year 1, their fair value was \$238,000; the decline reflected higher market interest rates, not credit losses. On June 30, Year 2, when the bonds' fair value was \$241,000, Grizzly began trading them actively and transferred them to the trading category. Their fair value was \$245,000 at December 31, Year 2, and Grizzly received \$12,500 of interest on the bonds during Year 2. What net amount should Grizzly report in its Year 2 net income for changes in the bonds' fair value?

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

The rise to \$245,000 by December 31 is a \$4,000 trading gain, so Year 2 net income includes a net loss of \$9,000 - \$4,000 = \$5,000. That is the whole decline from \$250,000 to \$245,000, because none of it reached net income before the transfer. The \$12,500 of interest is interest income and does not affect the answer.

</MultipleChoice>

## Equity Securities {/* #equity-securities */}

Under ASC 321, investments in stock that do **not** give the investor significant influence or control are measured at **fair value through net income (FVTNI)**. There is no AFS category for equity securities. Dividends received are dividend income.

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
# The gain on the sale counts from $34,000, not from cost
text: A bar of the $7,000 by which the securities went up. The first $4,000, from $30,000 to $34,000, was in the first year's net income. The other $3,000, from $34,000 to $37,000, is the gain on the sale.
slide: far/6.4/listed/4
stack max=7000 From $30,000 to $37,000
- gray 4000 $4,000 ;; In net income // at year-end
- green 3000 $3,000 ;; In net income // at the sale
```

<Logos of="berkshire-hathaway" />

With a large portfolio of stocks, these changes can outweigh everything else a company earns. Berkshire Hathaway reported about \$78.5 billion of investment and derivative gains for 2021 and net earnings of about \$89.8 billion. For 2022, the same line was a loss of about \$67.9 billion, and the company [reported](https://www.sec.gov/Archives/edgar/data/1067983/000095017023004451/R4.htm) a net loss of about \$22.8 billion. The changes count whether or not the stocks are sold.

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
# The carrying amount moves only when something happens
text: A line chart of Koala's investment in Burrow Labs over three years. It stays at its $20,000 cost until new shares sell in Year 2, when it goes up to $32,000. It stays there until the impairment in Year 3, when it drops to $14,000.
slide: far/6.4/impair/4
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

In Year 1, Kodiak Corp. paid \$400,000 for 10,000 shares of Cub Entertainment, a private company, and elected to measure the shares under the measurement alternative; it carried them at that cost at December 31, Year 1. Kodiak has no significant influence over Cub. In June, Year 2, Cub sold 50,000 identical shares to a new investor for \$46 per share in an orderly transaction. In December, Year 2, Kodiak received a \$5,000 cash dividend from Cub. At December 31, Year 2, Kodiak's qualitative assessment found no indication of impairment, and Kodiak's own discounted cash flow model valued its shares at \$480,000. What amount should Kodiak report as its investment in Cub in its December 31, Year 2, balance sheet?

- \$400,000
  > This keeps the investment at cost. Under the measurement alternative, cost is adjusted for observable price changes in orderly transactions for identical or similar securities of the same issuer.
- \$455,000
  > This also subtracts the dividend, as the equity method would. Kodiak has no significant influence, so the dividend is dividend income and does not change the carrying amount.
- [o] \$460,000
  > The June sale of identical shares at \$46 is an observable price change, so Kodiak remeasures its 10,000 shares to \$460,000 and reports the \$60,000 increase in net income.
- \$480,000
  > This uses Kodiak's own valuation model. The measurement alternative adjusts cost only for observable transactions and impairment, and an internal estimate of fair value is neither.

Under the measurement alternative, the carrying amount is cost, plus or minus observable price changes, less impairment. The June transaction is an observable price for identical shares of the same issuer, so Kodiak's shares go from \$400,000 to \$460,000 (10,000 × \$46), with the \$60,000 increase in net income. The \$5,000 dividend is dividend income, and no impairment is recorded because the qualitative assessment found none.

</MultipleChoice>

## Equity Method Investments {/* #equity-method-investments */}

When an investor holds enough voting stock to have **significant influence** over the investee's operating and financial policies, but not control, fair value no longer tells the whole story. The investor applies the **equity method** under ASC 323.

Ownership of **20% to 50%** of the voting stock creates a **rebuttable presumption** of significant influence. The presumption can be overcome by evidence such as the investee's successful opposition to the investor's influence, and significant influence can exist below 20%. Indicators include representation on the board of directors, participation in policy-making, material transactions between the two companies, interchange of managerial personnel, and technological dependency. An investor that qualifies for the equity method may instead elect the fair value option.

An investor with control, usually through more than 50% of the voting stock, goes a step further and consolidates the investee, as the [Consolidated Financial Statements](../special-topics-and-transactions/consolidated-financial-statements.md) chapter explains:

```drawing
# The percentage is where you start
text: A scale of the voting stock owned, from 0% to 100%. Below 20%, an investor usually uses fair value. From 20% to 50%, it is presumed to have significant influence and uses the equity method. Above 50%, it usually has control and consolidates.
slide: far/6.5/say/2
timeline 0..100 pad=60
- span gray 0..20 Fair value
- span green 20..50 Equity method
- span gray 50..100 Consolidate
- 0 0%
- 20 20%
- 50 50%
- 100 100%
```

<Logos of="coca-cola" />

The Coca-Cola Company owns part of many of the companies that bottle its drinks. At the end of 2025, it owned 28% of Coca-Cola FEMSA, 22% of Coca-Cola HBC, and 18% of Coca-Cola Europacific Partners, and [it used the equity method](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/R15.htm) for all three, although the last stake is below 20%.

### Core Mechanics {/* #core-mechanics */}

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
# Profits go in, and dividends come out
text: A T account of Panda's investment in Sloth Security. On the left, the cost of $600,000 and 30% of net income, $60,000. On the right, 30% of dividends, $15,000. The balance at year-end is $645,000.
slide: far/6.5/core/5
tacct Investment in Sloth Security
- left Cost | 600,000
- left 30% of net income | 60,000
- right 30% of dividends | 15,000
- left (total) Year-end | 645,000
```

<Logos of="coca-cola" />

So the investor's income and the cash it receives can be far apart. In 2025, Coca-Cola's share of the profits of its equity method companies added about \$2.0 billion to its income, but the [dividends it received from them](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/R15.htm) were only about \$1.0 billion.

If the investee reports losses, the investor records its share until the investment reaches zero and then generally stops, unless it has guaranteed the investee's obligations or committed to provide more support.

While the equity method is suspended, the investor keeps track of its share of the losses it has not recognized. If the investee later reports net income, the investor resumes recognizing its share only after that share equals the losses it did not recognize. Suppose Panda's investment had been reduced to zero with \$30,000 of its share of Sloth's losses unrecognized, and Sloth then earned \$200,000. Panda's \$60,000 share would first absorb the \$30,000, so Panda would recognize \$30,000 of equity method income that year.

<MultipleChoice id="MCQ-FAR-00273">

Bear Co. owns 40% of the common stock of Polar Co. and accounts for the investment by the equity method. The carrying amount of the investment was \$100,000 at January 1, Year 2. Polar reported a net loss of \$300,000 for Year 2 and net income of \$150,000 for Year 3, and it paid no dividends in either year. Bear has not guaranteed any of Polar's obligations or committed to provide further financial support. What amount, if any, should Bear report as equity in earnings of Polar for Year 3?

- \$0
  > This treats the equity method as ended once the investment reached zero. It is only suspended: Bear resumes recognizing income once its share of Polar's income covers the losses it did not recognize.
- [o] \$40,000
  > Bear's \$60,000 share of Year 3 income first absorbs the \$20,000 of Year 2 losses that Bear could not recognize after the investment reached zero.
- \$60,000
  > This is 40% of Polar's Year 3 income, ignoring the losses Bear did not recognize in Year 2. Bear resumes the equity method only after its share of income equals those unrecognized losses.
- \$80,000
  > This adds the \$20,000 of unrecognized Year 2 losses to Bear's share of income instead of subtracting it. The unrecognized losses must be absorbed before any income is recognized.

Bear's share of the Year 2 loss is \$120,000 (40% × \$300,000). With no guarantee or commitment, Bear recognizes only \$100,000, which brings the investment to zero, and tracks the other \$20,000. In Year 3, Bear's \$60,000 share of income (40% × \$150,000) first covers the \$20,000, so Bear recognizes \$40,000 of equity in earnings, and the investment's carrying amount is \$40,000 at December 31, Year 3.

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

Bear Co. owns 25% of the common stock of Polar Co. and accounts for the investment by the equity method. Polar also has cumulative preferred stock outstanding, all held by unrelated investors, with an annual dividend of \$60,000. For Year 2, Polar reported net income of \$500,000 and other comprehensive income of \$40,000 from unrealized gains on available-for-sale bonds. To conserve cash, Polar's board declared no dividends in Year 2. What amount should Bear report as equity in earnings of Polar for Year 2?

- \$65,000
  > This subtracts the whole \$60,000 preferred dividend from Bear's \$125,000 share. The preferred claim reduces the income available to all of Polar's common stockholders, so Bear bears only 25% of it.
- [o] \$110,000
  > Bear's 25% share of Polar's income after the \$60,000 cumulative preferred dividend, which is deducted even though it was not declared: 25% × \$440,000.
- \$120,000
  > This adds Bear's \$10,000 share of Polar's other comprehensive income. That share goes to Bear's own OCI, not to equity in earnings.
- \$125,000
  > This deducts no preferred dividends because none were declared. For cumulative preferred stock, the year's dividend is deducted whether or not it is declared.

An investor's share of earnings is computed after the investee's cumulative preferred dividends, declared or not: 25% × (\$500,000 - \$60,000) = \$110,000. Bear also records its \$10,000 share of Polar's OCI (25% × \$40,000) in its own OCI. Both amounts increase the investment, by \$120,000 in total, and no dividends reduce it.

</MultipleChoice>

### Excess of Cost Over Book Value {/* #excess-of-cost-over-book-value */}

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

On January 1, Year 2, Grizzly Inc. paid \$900,000 for 25% of the outstanding common stock of Kodiak Corp. and obtained significant influence. At that date, Kodiak's net assets had a carrying amount of \$3,000,000. Their fair values equaled their carrying amounts except for equipment, whose fair value exceeded its carrying amount by \$400,000 and which had a remaining useful life of five years. Any remaining excess of cost is goodwill. For Year 2, Kodiak reported net income of \$500,000 and paid dividends of \$200,000. The fair value of Grizzly's investment was \$980,000 at December 31, Year 2. What amount should Grizzly report as equity in earnings of Kodiak for Year 2?

- \$45,000
  > This amortizes the whole \$400,000 equipment excess (\$80,000 a year). Grizzly paid for only its 25% share of the excess, \$100,000, so it amortizes \$20,000 a year.
- \$55,000
  > This also subtracts Grizzly's \$50,000 share of the dividends. Dividends reduce the carrying amount of the investment, not equity method income.
- [o] \$105,000
  > Grizzly's 25% share of Kodiak's net income (\$125,000), less one year of amortization of its share of the equipment excess (\$100,000 ÷ 5 = \$20,000).
- \$125,000
  > This leaves out the amortization of the excess paid for the equipment. Kodiak depreciates the equipment on its carrying amount, so Grizzly records the extra depreciation on its share of the fair value excess.

Grizzly's \$900,000 cost exceeds its \$750,000 share of Kodiak's book value (25% × \$3,000,000) by \$150,000: \$100,000 for the equipment (25% × \$400,000) and \$50,000 of goodwill, which is not amortized. Equity in earnings is \$125,000 - \$20,000 = \$105,000. The year-end carrying amount is \$900,000 + \$105,000 - \$50,000 = \$955,000; the \$980,000 fair value is not used under the equity method.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00276">

On January 1, Year 2, Bear Co. paid \$1,000,000 for 40% of the outstanding common stock of Polar Co. and obtained significant influence. At that date, Polar's net assets had a carrying amount of \$2,000,000. Their fair values equaled their carrying amounts except for inventory, whose fair value exceeded its carrying amount by \$100,000, and land, whose fair value exceeded its carrying amount by \$250,000. Polar sold all of that inventory during Year 2. Any remaining excess of cost is goodwill. For Year 2, Polar reported net income of \$300,000 and paid dividends of \$80,000. What amount should Bear report as equity in earnings of Polar for Year 2?

- \$20,000
  > This expenses the whole \$100,000 inventory excess. Bear paid for only its 40% share of the excess, \$40,000, so that is the amount expensed when Polar sells the inventory.
- \$48,000
  > This also subtracts Bear's \$32,000 share of the dividends. Dividends reduce the carrying amount of the investment, not equity method income.
- [o] \$80,000
  > Bear's 40% share of Polar's net income (\$120,000), less its \$40,000 share of the inventory excess, which is expensed because Polar sold the inventory in Year 2.
- \$120,000
  > This leaves out the inventory excess. Polar's cost of goods sold reflects the inventory's carrying amount, so Bear expenses the extra \$40,000 it paid for its share when Polar sells the inventory.

Bear's \$1,000,000 cost exceeds its \$800,000 share of Polar's book value (40% × \$2,000,000) by \$200,000: \$40,000 for inventory (40% × \$100,000), \$100,000 for land (40% × \$250,000), and \$60,000 of goodwill. The inventory excess is expensed as Polar sells the inventory, all of it in Year 2. The land excess and the goodwill are not amortized. Equity in earnings is \$120,000 - \$40,000 = \$80,000, and the year-end carrying amount is \$1,000,000 + \$80,000 - \$32,000 = \$1,048,000.

</MultipleChoice>

#### Intra-Entity Profits {/* #intra-entity-profits */}

When an investor and its equity method investee sell goods to each other, part of the profit on the sale is, in effect, profit the investor made dealing with itself. Until the buyer resells the goods to an outside party, the investor eliminates **its percentage** of the profit still held in the buyer's inventory. The rule is the same whether the investor sells to the investee (a downstream sale) or the investee sells to the investor (an upstream sale), and the elimination reduces both equity in earnings and the investment account. When the goods are resold in a later year, the deferred profit is recognized then.

Panda, which owns 30% of Sloth Security, sells Sloth goods for \$100,000 that cost Panda \$60,000. At year-end, Sloth still holds a quarter of the goods. The unrealized profit is \$10,000 (25% × \$40,000), and Panda's share is \$3,000 (30% × \$10,000):

```journal
Dr. Equity in earnings of investee[r]   3,000
    Cr. Investment in Sloth Security[a]     3,000
```

The next year, when Sloth sells the rest of the goods to its customers, Panda reverses the entry and recognizes the \$3,000 in equity in earnings.

<MultipleChoice id="MCQ-FAR-00277">

Grizzly Inc. owns 40% of the common stock of Kodiak Corp. and accounts for the investment by the equity method. Grizzly paid book value for its shares, so there is no excess to amortize. For Year 2, Kodiak reported net income of \$400,000 and paid dividends of \$100,000. During Year 2, Kodiak sold goods to Grizzly for \$150,000; the goods had cost Kodiak \$90,000. At December 31, Year 2, Grizzly still held \$50,000 of these goods, measured at the price it paid Kodiak. What amount should Grizzly report as equity in earnings of Kodiak for Year 2?

- \$136,000
  > This eliminates Grizzly's share of the \$60,000 gross profit on all the goods. Only the profit on the goods still in Grizzly's inventory is unrealized; the rest was realized when Grizzly resold them.
- \$140,000
  > This eliminates all \$20,000 of the unrealized profit, as in a consolidation. Under the equity method, Grizzly eliminates only its 40% share.
- [o] \$152,000
  > Grizzly's \$160,000 share of Kodiak's net income, less its 40% share of the \$20,000 profit in the goods it still holds (\$8,000).
- \$160,000
  > This makes no elimination, as if only sales by the investor to the investee mattered. Intra-entity profit is eliminated for upstream and downstream sales alike.

Kodiak's gross profit rate on the sales is 40% (\$60,000 ÷ \$150,000), so the \$50,000 of goods Grizzly still holds carries \$20,000 of unrealized profit. Grizzly eliminates its 40% share, \$8,000: equity in earnings is 40% × \$400,000 - \$8,000 = \$152,000. The \$40,000 of dividends Grizzly receives reduces the investment, not equity in earnings, and the \$8,000 is recognized in Year 3 if Grizzly sells the goods then.

</MultipleChoice>

### Moving to the Equity Method {/* #moving-to-the-equity-method */}

When an investor's ownership **increases** to the point of significant influence, for example from 15% to 25%, the equity method is applied **prospectively** from that date. Prior periods are not restated. The investor adds the cost of the new shares to the carrying amount of the shares it already holds. Because the earlier shares were measured at fair value through net income under ASC 321, their past fair value changes are already in earnings, and nothing needs to be reclassified.

Bear Co.'s 15% stake is carried at its fair value of \$300,000, and it pays \$200,000 in cash for another 10%:

```journal
Dr. Investment in investee (equity method)[a]   500,000
    Cr. Investment in equity securities[a]           300,000
    Cr. Cash[a]                                      200,000
```

From this point forward, Bear records its share of the investee's earnings and reduces the investment for dividends. Fair value adjustments stop.

<MultipleChoice id="MCQ-FAR-00278">

In Year 1, Bear Co. paid \$160,000 for 10% of the common stock of Polar Co. and measured the shares at fair value through net income. On July 1, Year 2, when those shares had a fair value of \$200,000, Bear paid \$400,000 for another 20% of Polar's common stock and obtained significant influence. On that date, Polar's net assets had a carrying amount of \$2,000,000, equal to their fair value. Polar's net income for Year 2 was \$300,000, earned evenly over the year, and Polar paid a cash dividend of \$40,000 on December 1, Year 2. What amount should Bear report as its investment in Polar in its December 31, Year 2, balance sheet?

- \$593,000
  > This starts from the \$160,000 Bear paid for its first shares. Those shares were carried at fair value, so the equity method starts from their \$200,000 carrying amount plus the cost of the new shares.
- \$622,000
  > This applies the equity method only to the 20% bought on July 1. From that date Bear has significant influence through its whole 30% interest, so it records 30% of Polar's income and dividends.
- [o] \$633,000
  > The \$600,000 basis on July 1, plus 30% of the \$150,000 Polar earned after July 1 (\$45,000), less 30% of the \$40,000 dividend (\$12,000).
- \$678,000
  > This records 30% of Polar's income for the whole year. The equity method applies prospectively from July 1, when Bear obtained significant influence, and earlier periods are not restated.

When an investment becomes qualified for the equity method, the investor adds the cost of the new shares to the carrying amount of the shares it already holds and applies the equity method from that date. Bear's basis is \$200,000 + \$400,000 = \$600,000, exactly 30% of Polar's \$2,000,000 of net assets, so there is no excess to amortize. Bear then adds \$45,000 (30% × \$300,000 × 6/12) and subtracts \$12,000 (30% × \$40,000): \$600,000 + \$45,000 - \$12,000 = \$633,000. The change in the first shares' fair value before July 1 is already in net income under ASC 321.

</MultipleChoice>

#### Selling an Equity Method Investment {/* #selling-an-equity-method-investment */}

When an investor sells some or all of an equity method investment, it first brings the equity method up to the date of sale, recording its share of the investee's income (and any dividends) for the part of the year it held the shares. The gain or loss is then the proceeds minus the carrying amount of the shares sold, which is the same fraction of the investment account as the fraction of the shares sold.

What happens next depends on the influence that remains. If the investor still has significant influence, it continues the equity method on the shares it keeps. If not, it stops applying the equity method: the retained shares keep their carrying amount, with no retroactive adjustment, and from then on they are accounted for as equity securities under ASC 321.

Suppose Panda's investment in Sloth Security, with no excess of cost to amortize, has a carrying amount of \$645,000 at January 1. Sloth earns \$200,000 evenly over the year and pays no dividends before June 30, when Panda sells one-third of its shares for \$240,000. Panda first records \$30,000 of equity in earnings for the half year (30% × \$100,000), bringing the account to \$675,000. One-third of that, \$225,000, is removed:

```journal
Jun 30
Dr. Cash[a]                              240,000
    Cr. Investment in Sloth Security[a]       225,000
    Cr. Gain on sale of investments[g]         15,000
```

Panda keeps 20% of Sloth and, still having significant influence, continues the equity method on the remaining \$450,000.

<MultipleChoice id="MCQ-FAR-00279">

On January 1, Year 2, Bear Co. owned 30,000 of Polar Co.'s 100,000 outstanding common shares and carried the investment at \$480,000 under the equity method, with no excess of cost to amortize. Polar earned net income of \$240,000 evenly over Year 2 and paid a dividend of \$50,000 on February 15, Year 2. On April 1, Year 2, Bear sold 10,000 of its shares for \$190,000. With its remaining 20%, Bear still has significant influence over Polar. What amount should Bear report as the gain on the sale?

- \$11,000
  > This records Bear's share of Polar's income for the whole year before the sale. The equity method is brought up to the date of sale, so only three months of income, \$18,000, is added first.
- \$24,000
  > This treats the \$15,000 dividend as income, so it never reduces the investment. Under the equity method, dividends reduce the carrying amount of the shares, including those later sold.
- [o] \$29,000
  > The carrying amount on April 1 is \$483,000 after three months of income and the dividend, so the shares sold carry \$161,000, and the \$190,000 of proceeds exceeds that by \$29,000.
- \$35,000
  > This leaves out Bear's \$18,000 share of Polar's income from January through March. The equity method is applied up to the date of sale before the gain is measured.

Bear first brings the equity method up to April 1: \$480,000 + \$18,000 (30% × \$240,000 × 3/12) - \$15,000 (30% × \$50,000) = \$483,000. The 10,000 shares sold are one-third of Bear's 30,000, so they carry \$161,000, and the gain is \$190,000 - \$161,000 = \$29,000. Bear continues the equity method on the remaining \$322,000.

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

On January 1, Year 2, Grizzly Inc. bought 15% of the voting common stock of Kodiak Corp., a listed company, for \$450,000. Grizzly holds two of the seven seats on Kodiak's board and supplies the technology on which Kodiak's main product depends. No other shareholder owns more than 5% of Kodiak. Grizzly has not elected the fair value option. During Year 2, Kodiak reported net income of \$400,000 and paid dividends of \$100,000. Which method should Grizzly use for its investment in Kodiak, and how should it report the dividends it receives, respectively?

- Fair value through net income; dividend income
  > This applies the 20% threshold as a firm rule. Owning less than 20% only creates a presumption of no significant influence, and the board seats and technological dependency overcome it.
- Fair value through other comprehensive income; dividend income
  > U.S. GAAP has no available-for-sale category for equity securities, and Grizzly has significant influence in any case, so the equity method applies.
- Equity method; dividend income
  > This uses the right method but treats dividends as income. Under the equity method, Grizzly recognizes its share of Kodiak's income, and dividends are a return of the investment.
- [o] Equity method; reduction of the investment
  > Board representation and Kodiak's dependence on Grizzly's technology give Grizzly significant influence with only 15%, and equity method dividends reduce the carrying amount.

Ownership of 20% to 50% creates a rebuttable presumption of significant influence, but significant influence can also exist below 20%. Representation on the board and technological dependency are two of the indicators, and no larger shareholder blocks Grizzly's influence. Grizzly recognizes 15% of Kodiak's net income (\$60,000) as equity in earnings and reduces the investment by its \$15,000 share of the dividends, for a carrying amount of \$495,000 at December 31, Year 2.

</MultipleChoice>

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00282">

On January 1, Year 2, Kodiak Corp. bought corporate bonds at their par amount of \$300,000 and classified them as available-for-sale. At December 31, Year 2, the bonds' fair value was \$270,000, and Kodiak's analysis of the cash flows it expects to collect attributed \$12,000 of the decline to credit losses. Kodiak needs cash for an acquisition and intends to sell the bonds early in Year 3, before their amortized cost can be recovered. What amount should Kodiak report in its Year 2 net income as a loss on the bonds?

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00284">

In Year 1, Kodiak Corp. paid \$300,000 for shares of Cub Entertainment, a private company, and elected to measure them under the measurement alternative. Kodiak has no significant influence over Cub. Later in Year 1, Cub sold identical shares in an orderly transaction, and Kodiak increased the carrying amount of its shares to \$330,000. In Year 2, Cub lost its largest customer, and Kodiak's qualitative assessment at December 31, Year 2, indicated that the shares were impaired. At that date, Kodiak estimated the fair value of its shares at \$250,000 and the undiscounted dividends and sale proceeds it expects from them at \$290,000. What amount, if any, should Kodiak report as an impairment loss for Year 2?

- \$0
  > This leaves the shares at their carrying amount until they are sold, as if the measurement alternative were a pure cost method. When the qualitative assessment indicates impairment, the shares are written down to fair value.
- \$40,000
  > This measures the loss with the undiscounted cash flows Kodiak expects, borrowing the recoverability test for long-lived assets. Under the measurement alternative, an impaired security is written down to fair value.
- \$50,000
  > This measures the loss from the \$300,000 original cost. The carrying amount already includes the \$30,000 increase for the observable price in Year 1.
- [o] \$80,000
  > The qualitative assessment indicates impairment, so the shares are written down from their \$330,000 carrying amount to their \$250,000 fair value.

Under the measurement alternative, the carrying amount is cost, plus or minus observable price changes, less impairment. Kodiak's shares were carried at \$330,000 after the Year 1 observable price change. When the qualitative assessment indicates impairment, the entity estimates fair value and writes the security down to it, with the loss in net income: \$330,000 - \$250,000 = \$80,000. The undiscounted cash flows play no part in the measurement.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00285">

Grizzly Inc. owns 30% of the common stock of Kodiak Corp. and accounts for the investment by the equity method. At January 1, Year 2, the investment's carrying amount was \$120,000, and Grizzly was amortizing \$8,000 a year of the excess it had paid over book value for its share of Kodiak's equipment. Kodiak reported a net loss of \$500,000 for Year 2 and paid no dividends. Grizzly has guaranteed \$1,000,000 of Kodiak's bank loans. What total amount should Grizzly recognize as its equity method loss from Kodiak for Year 2?

- \$120,000
  > This stops at the investment's carrying amount. Because Grizzly has guaranteed Kodiak's obligations, it keeps recording its share of the losses after the investment reaches zero.
- \$142,000
  > This subtracts the amortization from Grizzly's share of the loss. Amortizing the equipment excess is extra depreciation, so it adds to the loss.
- \$150,000
  > This is Grizzly's 30% share of Kodiak's loss without the \$8,000 amortization of the excess paid for the equipment, which reduces equity method income every year.
- [o] \$158,000
  > Grizzly's 30% share of the \$500,000 loss plus \$8,000 of amortization, recognized in full because the guarantee commits Grizzly to support Kodiak.

The equity method loss is Grizzly's share of Kodiak's loss (30% × \$500,000 = \$150,000) plus the year's amortization of the excess paid for the equipment (\$8,000), or \$158,000. An investor normally stops at zero, but one that has guaranteed the investee's obligations keeps recording losses. The investment's \$120,000 balance becomes a \$38,000 credit balance, which Grizzly reports as a liability.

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

</MultipleChoice>
