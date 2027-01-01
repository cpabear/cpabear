---
uid: far-intangible-assets
description: "Intangible assets: recognition, amortization, impairment, goodwill, purchased software, and cloud computing costs. Free FAR chapter with practice questions."
---

# Intangible Assets

Intangible assets are **long-lived assets without physical substance**: patents, copyrights, trademarks, franchises, software licenses, and goodwill. For many modern companies they are worth more than all the property and equipment on the balance sheet, yet many of the most valuable ones, such as a brand built over decades, never appear there at all. Under U.S. GAAP (**ASC 350**), the accounting turns on two questions. Was the intangible **purchased** or **developed internally**? And is its useful life **finite** or **indefinite**? FAR focuses on finite-lived intangibles, purchased software, and cloud computing arrangements; goodwill impairment, other indefinite-lived intangibles, internally developed software, and research and development are covered in more depth in BAR. This chapter covers recognition, amortization, impairment, software and cloud computing, and a few special cases.

## Recognizing Intangible Assets {/* #recognizing-intangible-assets */}

Common intangibles and their typical lives:

| Intangible                 | Description                                                                                   | Typical Life                     |
| -------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------- |
| **Patent**                 | Exclusive right to manufacture, use, or sell an invention                                     | Legal: 20 years                  |
| **Copyright**              | Exclusive right to reproduce and sell artistic or literary works                              | Legal: creator's life + 70 years |
| **Trademark or trade name** | Symbol, word, or phrase identifying a product or company                                     | Often indefinite (renewable)     |
| **Franchise or license**   | Right to operate under another company's brand, or to use its property                        | Contract term                    |
| **Goodwill**               | Excess of the price paid for a business over the fair value of its net identifiable assets    | Indefinite                       |

Whether an intangible is recognized depends mainly on how it was obtained:

| Source                                                          | Treatment                                                                |
| --------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Purchased** from a third party                                 | Capitalize at cost, including costs to get it ready for use               |
| **Acquired in a business combination**                           | Recognize identifiable intangibles at fair value, apart from goodwill    |
| **Internally developed**                                        | Generally **expensed as incurred**, including research and development (R&D), advertising, and employee training |

<Picture name="customer-cards" />

The logic for expensing internally developed intangibles is that their costs are hard to separate from the cost of running the business. Under U.S. GAAP, costs of developing, maintaining, or restoring intangibles that are not specifically identifiable, that have indeterminate lives, or that are inherent in a continuing business are expensed as incurred. That is why internally generated **goodwill**, **brands**, and **customer lists** are never capitalized under U.S. generally accepted accounting principles (GAAP). The direct costs of obtaining legal protection for an internally developed intangible, such as the legal and registration fees for a patent, are capitalized. So are the legal costs of successfully defending a patent; if the defense fails, the legal costs are expensed, and the patent is written off (or tested for impairment) if the ruling invalidates the patent or impairs its value. Merely failing to prove that a competitor infringed a still-valid patent expenses the legal fees without automatically writing off the patent.

Suppose Bear Co. pays an inventor \$120,000 for a patent and \$5,000 in legal fees to register it. Cub Co. spends \$120,000 in its own lab on a similar invention and \$5,000 in legal fees to patent it. Each has spent \$125,000 and owns a patent, but Bear reports an asset of \$125,000 and Cub one of \$5,000:

```drawing
id: FIG-FAR-00133
# The same $125,000, but not the same asset
text: Two bars of $125,000. All of what Bear Co. paid, $120,000 to the inventor and $5,000 of legal fees, is an asset. Of what Cub Co. spent, the $120,000 of lab work is an expense, and only the $5,000 of legal fees is an asset.
slide: far/6.8/source/2
stack max=125000 Bear Co. bought its patent
- green 125000 $125,000 ;; Asset: the price and the legal fees
stack max=125000 Cub Co. developed its own
- (hatch) 120000 $120,000 ;; Expense: the lab work
- green 5000 $5,000 ;; Asset: legal fees
```

<MultipleChoice id="MCQ-FAR-00288">

Panda Industries incurred each of the following costs in Year 2. Which of them should Panda capitalize as an intangible asset?

- Salaries of engineers who designed a new product in Panda's laboratory
  > These are research and development costs, which are expensed as incurred, even when the work leads to a valuable product or patent.
- Costs of a campaign to build a customer list for Panda's new product line
  > A customer list that Panda develops internally is never capitalized. Only a customer list bought from a third party or acquired in a business combination is recognized.
- [o] Legal and filing fees to obtain a patent on a process Panda developed
  > The direct costs of obtaining legal protection for an internally developed intangible, such as patent legal and registration fees, are capitalized as the cost of the patent.
- Costs of opening a new sales office in another state
  > These are start-up costs, which are expensed as incurred for financial reporting, even though tax law allows part of them to be amortized.

Internally developed intangibles are generally expensed as incurred, because their costs are hard to separate from the cost of running the business. The exception is the direct cost of securing legal rights, such as the fees to register a patent, which Panda capitalizes and amortizes over the shorter of the patent's useful life and its legal life.

```drawing
id: FIG-FAR-00787
# A patent that Panda made itself costs only its legal fees
text: Questions in order. Did Panda buy it from someone else? If yes: Asset, at its cost. Is it the direct cost of a legal right? If yes: Asset: the patent fees. At the end: Expense: research, a list, a new office.
fork
- Did Panda buy it from someone else? | Yes > Asset, at its cost
- Is it the direct cost of a legal right? | Yes > __Asset: the patent fees__
- (end) Expense: research, a list, a new office
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00289">

At December 31, Year 2, after Year 2 amortization, Panda Industries' patent has a cost of \$150,000 and accumulated amortization of \$60,000. Panda paid \$25,000 in legal fees during Year 2 to defend the patent, but on December 31 a court ruled it invalid, and Panda does not plan to appeal. What amount should Panda report as the patent, net, at December 31, Year 2?

- [o] \$0
  > The defense failed, so the patent no longer gives Panda an exclusive right. Panda writes off its \$90,000 carrying amount and expenses the \$25,000 of legal fees.
- \$25,000
  > This writes off the patent but keeps the legal fees as an asset, as if patent legal costs were always capitalized. The costs of defending a patent are capitalized only when the defense succeeds.
- \$90,000
  > This expenses the legal fees but keeps the patent on the books. A patent ruled invalid has no future benefit, so its carrying amount is written off.
- \$115,000
  > This capitalizes the legal fees and keeps the patent, the treatment for a successful defense. Here the defense failed.

The legal costs of a successful defense are capitalized because they protect a right that still has value. When the defense fails, the costs are expensed and the patent is written off. Panda charges \$115,000 to Year 2 income: the \$25,000 of legal fees and a \$90,000 loss on the patent (\$150,000 - \$60,000).

```journal
Dec 31, Year 2
Dr. Accumulated amortization (patent)[ca] 60,000
Dr. Loss on patent write-off[lo] 90,000
    Cr. Patent[a] 150,000
```

```drawing
id: FIG-FAR-00788
# A lost case takes the patent and the legal fees with it
text: Bars to compare. The patent, at a cost of $150,000: $60,000 (already amortized) and $90,000 (loss: written off). Legal fees of the failed defense: $25,000 (expense).
stack max=150000 The patent, at a cost of $150,000
- gray 60000 $60,000 ;; Already amortized
- green 90000 $90,000 ;; Loss: written off
stack max=150000 Legal fees of the failed defense
- green 25000 $25,000 ;; Expense
```

</MultipleChoice>

### Intangibles Bought with Other Assets {/* #intangibles-bought-with-other-assets */}

<Picture name="handshake" />

A company sometimes buys an intangible together with other assets for a single price, such as a patent and the machine that uses it, in a deal that is not the purchase of a business. This is an **asset acquisition**, and two rules set it apart from a business combination. First, the assets are recorded at **cost**, which includes the direct costs of the acquisition, such as legal fees, and the total cost is allocated to the assets in proportion to their **relative fair values**. Second, an asset acquisition never creates goodwill or a gain: if the price is above or below the assets' total fair value, the allocation simply spreads the difference over them. In a business combination, by contrast, the identifiable assets are recorded at fair value, transaction costs are expensed, and any excess of the price over the fair value of the net assets is goodwill.

Panda Industries pays \$190,000 for a patent and a specialized machine from another manufacturer, plus \$10,000 of legal fees. The patent's fair value is \$150,000 and the machine's is \$100,000. Panda allocates the \$200,000 total cost by relative fair value: 60% (\$150,000 ÷ \$250,000), or \$120,000, to the patent and 40%, or \$80,000, to the machine:

```journal
Dr. Patent[a] 120,000
Dr. Machinery[a] 80,000
    Cr. Cash[a] 200,000
```

The patent is then amortized from its \$120,000 cost, not from its fair value.

<MultipleChoice id="MCQ-FAR-00290">

On March 1, Year 2, Kodiak Corp. paid \$230,000 to buy a patent and the equipment used to make the patented product from another company, in a purchase that is not a business combination. Kodiak also paid \$10,000 of legal fees to complete the purchase. At the purchase date, the patent's fair value was \$180,000 and the equipment's was \$120,000. What amount should Kodiak record as the cost of the patent?

- \$120,000
  > This records the equipment at its full fair value and gives the patent what is left. In an asset acquisition, the total cost is allocated to all the assets in proportion to their fair values, so neither is recorded at fair value.
- [o] \$144,000
  > The total cost of \$240,000, including the legal fees, times the patent's share of the total fair value (\$180,000 ÷ \$300,000 = 60%).
- \$148,000
  > This allocates the \$230,000 price by relative fair value but adds all of the legal fees to the patent. The fees are a cost of acquiring both assets, so they are part of the total cost being allocated.
- \$180,000
  > This records the patent at its fair value, as in a business combination. In an asset acquisition, assets are recorded at cost, and Kodiak paid less than their total fair value.

In an asset acquisition, cost includes the direct costs of the acquisition, so Kodiak's total cost is \$230,000 + \$10,000 = \$240,000. It is allocated by relative fair value: the patent gets 60%, or \$144,000, and the equipment 40%, or \$96,000. No goodwill and no gain arise, even though the assets' total fair value of \$300,000 exceeds their cost.

```drawing
id: FIG-FAR-00789
# What Kodiak paid is split the way the fair values are
text: Bars to compare. Fair values: $300,000: $180,000 (patent, 60%) and $120,000 (equipment, 40%). Cost, with the legal fees: $240,000: $144,000 (patent, 60%) and $96,000 (equipment, 40%).
stack max=300000 Fair values: $300,000
- green 180000 $180,000 ;; Patent, 60%
- gray 120000 $120,000 ;; Equipment, 40%
stack max=300000 Cost, with the legal fees: $240,000
- green 144000 __$144,000__ ;; Patent, 60%
- gray 96000 $96,000 ;; Equipment, 40%
```

</MultipleChoice>

## Finite-Lived Intangibles: Amortization {/* #finite-lived-intangibles-amortization */}

A finite-lived intangible is amortized over the **shorter of** its economic life and its legal life. Use the **straight-line method** unless another pattern better reflects how the benefits are used up. Intangibles usually have no residual value, so the entire cost is generally amortized.

$$
\text{Amortization period} = \min(\text{Economic life},\; \text{Legal life})
$$

Bear Co. acquires a patent from an independent inventor for \$120,000 and pays \$5,000 in legal fees to register it:

```journal
Dr. Patent[a]                        125,000
    Cr. Cash[a]                          125,000
```

The patent has 16 years remaining on its legal life, but Bear expects the technology to be useful for only 8 years, so the amortization period is 8 years:

$$
\text{Annual amortization} = \frac{\$125{,}000}{8} = \$15{,}625
$$

```journal
Dr. Amortization expense[x]          15,625
    Cr. Accumulated amortization (patent)[ca]  15,625
```

Many companies credit the patent account directly instead of using accumulated amortization; either presentation is acceptable. If Bear later concludes the useful life is shorter or longer, it amortizes the remaining carrying amount over the revised remaining life. That is a change in estimate, applied prospectively.

<MultipleChoice id="MCQ-FAR-00291">

On January 1, Year 1, Bear Co. bought a patent for \$240,000 with a remaining legal life of 12 years and a useful life of 8 years. On January 1, Year 3, Bear paid \$54,000 in legal fees to successfully defend the patent, whose useful life did not change. What amount should Bear report as straight-line amortization expense for the patent for Year 3?

- \$25,400
  > This amortizes over the 12-year legal life: \$200,000 left at January 1, Year 3, plus \$54,000, spread over 10 years. A patent is amortized over the shorter of its legal life and its useful life, which is 8 years.
- \$30,000
  > This expenses the defense costs and keeps amortizing only the original cost (\$240,000 ÷ 8). The legal costs of a successful patent defense are capitalized.
- \$36,750
  > This adds the defense costs but amortizes them over the full 8-year life (\$54,000 ÷ 8 = \$6,750). Only 6 years of the patent's useful life remain at January 1, Year 3.
- [o] \$39,000
  > The carrying amount at January 1, Year 3, is \$180,000 (\$240,000 less two years at \$30,000), and the \$54,000 of defense costs raises it to \$234,000, amortized over the remaining 6 years.

Bear amortizes the patent over its 8-year useful life, the shorter of the useful and legal lives: \$30,000 a year for Years 1 and 2, leaving \$180,000. The successful defense costs are added to the patent, giving \$234,000, which is amortized over the 6 years that remain: \$234,000 ÷ 6 = \$39,000. Had the defense failed, Bear would have expensed the legal fees and written the patent off.

```drawing
id: FIG-FAR-00790
# The cost of winning joins what is left of the patent
text: A running total: Cost, $240,000; years 1 and 2, minus $60,000; successful defense, plus $54,000; January 1, Year 3, $234,000. Over the 6 years that are left, that is $39,000 a year.
bridge h=360 $
- (start) Cost | 240000
- Years 1 // and 2 | -60000
- Successful // defense | +54000
- (total) January 1, // Year 3 | 234000
small Over the 6 years that are left, that is $39,000 a year.
[phone]
table | Amount
- Cost | $240,000
- Years 1 and 2 | (60,000)
- Successful defense | 54,000
- (total) January 1, Year 3 | $234,000
small Over the 6 years that are left, that is $39,000 a year.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00292">

On January 1, Year 1, Bear Co. bought a patent for \$96,000 with a remaining legal life of 15 years and a useful life of 8 years. On January 1, Year 4, Bear revised the remaining useful life to 3 years. The patent's carrying amount is recoverable. What amount should Bear report as straight-line amortization expense for the patent for Year 4?

- \$12,000
  > This keeps the original amortization (\$96,000 ÷ 8). A revised useful life changes amortization from the date of the revision.
- [o] \$20,000
  > The carrying amount at January 1, Year 4, is \$60,000 (\$96,000 less three years at \$12,000), amortized over the 3 years that remain.
- \$28,000
  > This applies the revised 6-year total life from the start and catches up the difference in Year 4: \$16,000 for Year 4 plus \$12,000 for Years 1 to 3. A change in estimate is applied prospectively, with no catch-up.
- \$32,000
  > This spreads the original \$96,000 cost over the 3 remaining years, ignoring the \$36,000 already amortized. Only the remaining carrying amount is left to amortize.

A change in useful life is a change in estimate, applied prospectively. Bear amortized \$12,000 a year for Years 1 through 3 over the 8-year useful life, the shorter of the useful and legal lives, leaving \$60,000. From Year 4, that amount is spread over the 3 remaining years: \$60,000 ÷ 3 = \$20,000. Earlier years are not restated.

```drawing
id: FIG-FAR-00791
# A new estimate changes only the years ahead
text: Columns. Year 1: $12,000. Year 2: $12,000. Year 3: $12,000. Year 4: $20,000. Year 5: $20,000. Year 6: $20,000. $60,000 is left after Year 3, to spread over 3 years.
columns h=340 $
- gray Year 1 | 12000
- gray Year 2 | 12000
- gray Year 3 | 12000
- green Year 4 | 20000
- green Year 5 | 20000
- green Year 6 | 20000
small $60,000 is left after Year 3, to spread over 3 years.
[phone]
table Years | Amortization a year
- 1 to 3, by the first estimate | $12,000
- 4 to 6, by the new one | __$20,000__
small $60,000 is left after Year 3, to spread over 3 years.
```

</MultipleChoice>

### Residual Value {/* #residual-value */}

<Picture name="contract" />

The statement that intangibles usually have no residual value is more than a habit: U.S. GAAP requires it unless specific conditions are met. The residual value of a finite-lived intangible is assumed to be **zero** unless the asset is expected to have a useful life to another entity at the end of its useful life to the company **and** either a third party has **committed to buy** it at that time or its residual value can be determined from an **existing market** for the asset that is expected to still exist then. Management's own estimate of what it could sell the asset for is not enough. When a residual value is allowed, it is the expected fair value at the end of the useful life less any disposal costs, and it is deducted from cost before amortizing.

Grizzly Inc. pays \$300,000 for a 10-year license to distribute a product line. It expects to use the license for 6 years, and a competitor has signed an agreement to buy the license from Grizzly for \$60,000 at the end of Year 6. Annual amortization is \$40,000 ((\$300,000 - \$60,000) ÷ 6). Without the competitor's commitment, and with no market for such licenses, the residual value would be zero, and amortization would be \$50,000 (\$300,000 ÷ 6), whatever Grizzly expected to sell the license for.

<MultipleChoice id="MCQ-FAR-00293">

On January 1, Year 2, Polar Co. paid \$360,000 for a 16-year manufacturing license, plus \$20,000 of legal fees to transfer it. Polar expects to sell the license after 8 years for about \$60,000, but no buyer has committed to purchase it, and no market exists for such licenses. What amount should Polar report as straight-line amortization expense for Year 2?

- \$23,750
  > This amortizes over the 16-year term of the license. An intangible is amortized over the shorter of its legal or contractual life and its useful life to the company, here 8 years.
- \$40,000
  > This deducts Polar's \$60,000 estimate as a residual value. Residual value is assumed to be zero unless a third party has committed to buy the asset or an existing market gives its value, and neither is true here.
- \$45,000
  > This leaves the \$20,000 of legal fees out of the license's cost. The costs of acquiring the license and putting it in Polar's name are capitalized.
- [o] \$47,500
  > The \$380,000 cost, including the legal fees, amortized over the 8-year useful life with no residual value.

The license costs \$360,000 + \$20,000 = \$380,000. It is amortized over the shorter of its 16-year contractual life and its 8-year useful life. Its residual value is zero, because no third party has committed to buy it and no market exists to measure its value; management's own estimate does not qualify. \$380,000 ÷ 8 = \$47,500.

```drawing
id: FIG-FAR-00792
# Polar's own guess of $60,000 is not a residual value
text: Questions in order. Has a buyer committed to purchase it? If yes: Take off a residual value. Is there a market that shows its value? If yes: Take off a residual value. At the end: Residual value is zero. All $380,000 is amortized over 8 years: $47,500 a year.
fork
- Has a buyer committed to purchase it? | Yes > Take off a residual value
- Is there a market that shows its value? | Yes > Take off a residual value
- (end) Residual value is zero
small All $380,000 is amortized over 8 years: $47,500 a year.
```

</MultipleChoice>

## Impairment of Finite-Lived Intangibles {/* #impairment-of-finite-lived-intangibles */}

<Picture name="hourglass" />

Finite-lived intangibles follow the **same two-step impairment test** as property, plant, and equipment (PP&E). When a triggering event suggests the carrying amount may not be recoverable, compare the carrying amount with the **undiscounted** future cash flows. If the cash flows are lower, write the asset down to **fair value**.

Grizzly Inc. holds a patent with a carrying amount of \$80,000. After a competitor's breakthrough, expected undiscounted future cash flows are \$60,000 and fair value is \$45,000. The patent fails the recoverability test (\$60,000 is less than \$80,000), so the loss is \$35,000 (\$80,000 - \$45,000):

```journal
Dr. Impairment loss[lo]               35,000
    Cr. Accumulated amortization (patent)[ca]  35,000
```

```drawing
id: FIG-FAR-00134
# Cash flows decide if there is a loss, and fair value decides how much
text: Three columns for Grizzly's patent. The carrying amount is $80,000, the undiscounted cash flows are $60,000, and the fair value is $45,000. The cash flows are below the carrying amount, so there is a loss, and it is $80,000 less $45,000, or $35,000.
slide: far/6.8/fail
columns h=400 $
- gray Carrying amount | 80000
- dark Undiscounted // cash flows | 60000
- green Fair value | 45000
eq $80,000 - $45,000 | = **a loss of $35,000**
[phone]
stack max=80000 Carrying amount
- gray 80000 $80,000
stack max=80000 Undiscounted cash flows
- dark 60000 $60,000
stack max=80000 Fair value
- green 45000 $45,000
eq $80,000 - $45,000 | = **a loss of $35,000**
```

The \$45,000 becomes the new cost basis and is amortized over the remaining useful life. Under U.S. GAAP, impairment losses on intangibles held for use are **never reversed**.

<MultipleChoice id="MCQ-FAR-00294">

On January 1, Year 1, Grizzly Inc. bought a patent for \$180,000 with a remaining legal life of 15 years and a useful life of 10 years, amortized straight-line. At December 31, Year 3, the patent's undiscounted future cash flows were \$130,000, and its fair value was \$110,000. What amount, if any, should Grizzly report as an impairment loss on the patent for Year 3?

- [o] \$0
  > After three years of amortization at \$18,000, the carrying amount is \$126,000. The undiscounted cash flows of \$130,000 exceed it, so the patent passes the recoverability test, and no loss is recognized.
- \$16,000
  > This writes the patent down to fair value (\$126,000 - \$110,000) without first applying the recoverability test. A loss is recognized only when the undiscounted cash flows are less than the carrying amount.
- \$34,000
  > This tests the carrying amount before Year 3 amortization (\$144,000), which the cash flows do not recover. The test applies to the carrying amount at December 31, Year 3, after the year's amortization.
- \$70,000
  > This compares fair value with the patent's original cost. The recoverability test and any loss use the carrying amount, cost less accumulated amortization.

The patent is amortized over the shorter of its useful and legal lives, 10 years, at \$18,000 a year, so its carrying amount at December 31, Year 3, is \$126,000. Because the undiscounted future cash flows (\$130,000) exceed that amount, the carrying amount is recoverable, and Grizzly recognizes no impairment loss, even though fair value is lower. Grizzly continues to amortize the \$126,000 over the remaining 7 years.

```drawing
id: FIG-FAR-00793
# The test ends before fair value comes in
text: Bars to compare. Carrying amount: $126,000. Undiscounted cash flows: enough to recover it: $130,000. Fair value: lower, but not part of this test: $110,000.
stack max=130000 Carrying amount
- gray 126000 $126,000
stack max=130000 Undiscounted cash flows: enough to recover it
- green 130000 $130,000
stack max=130000 Fair value: lower, but not part of this test
- (hatch) 110000 $110,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00295">

On January 1, Year 1, Grizzly Inc. bought a patent for \$90,000 and began amortizing it straight-line over 9 years. At December 31, Year 4, the patent had undiscounted future cash flows of \$45,000, a fair value of \$35,000, and 5 years of useful life left. A year later, its fair value was \$48,000. What amount should Grizzly report as the patent, net, at December 31, Year 5?

- \$25,000
  > This keeps amortizing at the original \$10,000 a year. After the write-down, the \$35,000 new basis is amortized over the 5 remaining years, \$7,000 a year.
- [o] \$28,000
  > The patent is written down to its \$35,000 fair value at December 31, Year 4, and Year 5 amortization of \$7,000 (\$35,000 ÷ 5) leaves \$28,000.
- \$36,000
  > This writes the patent down to its \$45,000 of undiscounted cash flows and amortizes \$9,000 (\$45,000 ÷ 5) in Year 5. Those cash flows only decide whether the patent is impaired; the write-down is to fair value.
- \$48,000
  > This writes the patent back up to its recovered fair value. Under U.S. GAAP, an impairment loss on an intangible held for use is never reversed.

At December 31, Year 4, the carrying amount is \$50,000 (\$90,000 less four years at \$10,000). The undiscounted cash flows of \$45,000 do not recover it, so Grizzly writes the patent down to its \$35,000 fair value, a \$15,000 loss. The \$35,000 becomes the new cost basis, amortized over the 5 remaining years at \$7,000 a year, and the later recovery in fair value is not recognized.

```drawing
id: FIG-FAR-00794
# The patent drops to fair value and does not climb back
text: Columns. End of Year 1: $80,000. Year 2: $70,000. Year 3: $60,000. Year 4, written down: $35,000. Year 5: $28,000. Each bar is the carrying amount at the end of the year.
columns h=360 $
- gray End of // Year 1 | 80000
- gray Year 2 | 70000
- gray Year 3 | 60000
- green Year 4, // written down | 35000
- green Year 5 | 28000
small Each bar is the carrying amount at the end of the year.
[phone]
table End of | Carrying amount
- Year 1 | $80,000
- Year 2 | 70,000
- Year 3 | 60,000
- Year 4, before the loss | 50,000
- Year 4, at fair value | __35,000__
- Year 5 | 28,000
```

</MultipleChoice>

## Indefinite-Lived Intangibles and Goodwill {/* #indefinite-lived-intangibles-and-goodwill */}

An intangible has an **indefinite** life when no legal, regulatory, contractual, competitive, or economic factor limits the period over which it will generate cash flows. Examples include a trademark the entity intends and is able to renew indefinitely and a broadcast license that can be renewed at little cost. Indefinite-lived intangibles are **not amortized**. Instead, they are tested for impairment **at least annually**, and more often if a triggering event occurs, by comparing carrying amount with fair value (after an optional qualitative assessment). Each period the entity also reassesses whether the life is still indefinite; if it has become finite, the entity tests the asset for impairment and then amortizes it over its remaining useful life. An impairment loss alone does not make the life finite: an impaired trademark is written down to fair value and keeps being tested, not amortized, unless something now limits its life.

<RealExample logos="disney" title="Characters that are amortized, trademarks that are not">

<Picture name="projector" />

Disney reports both kinds. At October 3, 2026, it had about \$9.7 billion of character and franchise intangibles, copyrights, and trademarks with finite lives, of which it had amortized about \$4.5 billion. It also had about \$1.8 billion of [intangibles with indefinite lives](https://www.sec.gov/Archives/edgar/data/1744489/000174448926000066/R116.htm), which it does not amortize: the ESPN, Pixar, and Marvel trademarks and its FCC television licenses. Disney bought Pixar and Marvel, so their names are on its balance sheet. Under the rule for internally developed intangibles, a name that a company creates itself, such as Mickey Mouse, is not.

</RealExample>

An indefinite-lived intangible skips the recoverability test, so the same numbers can lead to a different answer. Suppose that a patent and a trademark with an indefinite life each have a carrying amount of \$80,000, expected undiscounted cash flows of \$90,000, and a fair value of \$70,000:

```drawing
id: FIG-FAR-00135
# The same numbers, with and without a loss
text: Two assets, each with a carrying amount of $80,000, undiscounted cash flows of $90,000, and a fair value of $70,000. The patent has a finite life, so its cash flows are compared first, and because they cover the carrying amount, there is no loss. The trademark has an indefinite life, so its carrying amount is compared with fair value at once, and the loss is $10,000.
slide: far/6.8/test/3
buckets h=190
- ![umbrella-patent] Patent, finite life
  - Cash flows of $90,000 // cover the $80,000
  - __No loss__
- ![paw-umbrella] Trademark, indefinite life
  - Go straight to fair value: // $80,000 - $70,000
  - __A $10,000 loss__
```

**Goodwill** arises only in a **business combination**, when the price paid exceeds the fair value of the identifiable net assets acquired:

$$
\text{Goodwill} = \text{Consideration transferred} - \text{Fair value of identifiable net assets}
$$

If Panda Industries pays \$2,000,000 for a business whose identifiable assets have a fair value of \$2,800,000 and whose liabilities have a fair value of \$1,200,000, the identifiable net assets are \$1,600,000 and goodwill is \$400,000.

Goodwill is not amortized by public companies. It is tested for impairment at the reporting unit level at least annually, and any loss is limited to the goodwill balance and never reversed. Private companies may elect to amortize goodwill on a straight-line basis over 10 years or less. The details of goodwill and indefinite-lived intangible impairment testing are BAR topics; see [Indefinite-Lived Intangible Assets](../../bar/technical-accounting-assets-and-revenue/indefinite-lived-intangible-assets.md).

<MultipleChoice id="MCQ-FAR-00296">

Bear Co., a public business entity, reported each of the following assets at December 31, Year 1, without amortizing it. Which of them should Bear begin to amortize in Year 2?

- Goodwill recognized when Bear acquired a business in Year 1
  > A public business entity does not amortize goodwill. It tests goodwill for impairment at least annually; only private companies may elect to amortize it.
- A broadcast license it can renew at little cost and intends to renew indefinitely
  > No legal, regulatory, or economic factor limits the period over which the license will produce cash flows, so it remains indefinite-lived and is not amortized.
- A trademark whose fair value fell below its carrying amount during Year 2
  > A decline in fair value calls for an impairment loss, which writes the trademark down to fair value. It does not by itself limit the trademark's life, so the trademark is still not amortized.
- [o] A trademark that a new competitor now limits to five more years of cash flows
  > The annual reassessment shows that competition now limits the trademark's life, so it is finite-lived. Bear tests it for impairment and then amortizes it over the five years that remain.

Indefinite-lived intangibles are not amortized, but each period the entity reassesses whether the life is still indefinite. Once a legal, regulatory, contractual, competitive, or economic factor limits the life, the asset is finite-lived: it is tested for impairment and then amortized prospectively over its remaining useful life.

```drawing
id: FIG-FAR-00795
# Only one of the four has an end in sight
text: A table. Goodwill, What limits its life: Nothing; Amortize it?: No. Broadcast license, What limits its life: Nothing: it can be renewed; Amortize it?: No. Trademark that lost value, What limits its life: Nothing: it is only worth less; Amortize it?: No. Trademark with a new rival, What limits its life: Five years of cash flows; Amortize it?: Yes.
table Asset | What limits its life | Amortize it?
- Goodwill | Nothing | No
- Broadcast license | Nothing: it can be renewed | No
- Trademark that lost value | Nothing: it is only worth less | No
- Trademark with a new rival | Five years of cash flows | __Yes__
[phone]
table Asset | Life | Amortize?
- Goodwill | Indefinite | No
- License | Indefinite | No
- Trademark that lost value | Indefinite | No
- Trademark with a new rival | Five years | __Yes__
```

</MultipleChoice>

## Purchased Software {/* #purchased-software */}

<Picture name="software-box" />

Software that a company buys or licenses from a vendor to run its own business is **internal-use software**, an intangible asset. Its cost includes the purchase or license price and the external costs of getting the software ready for use, such as installation, configuration, coding, and testing. Training and data conversion are expensed as incurred, because they prepare the company's people and records, not the software. The capitalized cost is amortized on a straight-line basis over the software's estimated useful life, starting when the software is ready for its intended use, and it is tested for impairment like other long-lived assets.

Polar Co. buys a perpetual license for warehouse software for \$60,000. It pays a consultant \$15,000 to configure and test the software, spends \$5,000 training employees, and spends \$3,000 converting old data. It capitalizes \$75,000 (\$60,000 + \$15,000) and expenses the \$8,000 of training and data conversion:

```journal
Dr. Software[a]                       75,000
Dr. Training and data conversion expense[x]  8,000
    Cr. Cash[a]                           83,000
```

Over a five-year useful life, annual amortization is \$15,000 (\$75,000 ÷ 5).

<Picture name="sample-case" />

The impairment test matters when a system does not work out. In 2013, Avon Products tried a new system for handling its orders in Canada, where it caused significant disruption to the business. That December, Avon stopped the rollout and [wrote off](https://www.sec.gov/Archives/edgar/data/8868/000000886813000082/a1220138-k.htm) about \$117 million of capitalized internal-use software, before tax.

Software a company **develops** itself, whether for internal use or for sale to customers, follows separate capitalization rules that are tested in BAR; see [Internally Developed Software](../../bar/technical-accounting-assets-and-revenue/internally-developed-software.md).

<MultipleChoice id="MCQ-FAR-00297">

On March 1, Year 2, Polar Co. paid \$90,000 for a perpetual license for internal-use software, \$30,000 to a consultant to install it, \$6,000 for testing, \$8,000 for training, and \$4,000 for data conversion. The software was ready for use on July 1, Year 2, and is amortized straight-line over five years. What amount should Polar report as the software, net, at December 31, Year 2?

- \$100,800
  > This takes a full year of amortization (\$25,200). Amortization begins when the software is ready for its intended use, July 1, so Year 2 has six months.
- \$105,000
  > This starts amortization on March 1, when Polar bought the license. Amortization begins when the software is ready for use, so the four months of installation and testing are not included.
- [o] \$113,400
  > Polar capitalizes \$126,000 (\$90,000 + \$30,000 + \$6,000) and amortizes it for six months: \$126,000 ÷ 5 × 6/12 = \$12,600.
- \$124,200
  > This capitalizes the training and data conversion, for a cost of \$138,000 less \$13,800 of amortization. Training and data conversion are expensed as incurred, because they prepare Polar's people and records, not the software.

The cost of purchased internal-use software is the license price plus the external costs of getting the software ready for use: \$90,000 + \$30,000 + \$6,000 = \$126,000. The \$8,000 of training and \$4,000 of data conversion are expensed. Amortization of \$25,200 a year starts July 1, so Year 2 bears \$12,600, and the carrying amount is \$113,400.

```drawing
id: FIG-FAR-00796
# From the license to the software, ready and half a year old
text: A running total: License, $90,000; installing, plus $30,000; testing, plus $6,000; cost, $126,000; six months of amortization, minus $12,600; December 31, $113,400. Training and data conversion, $12,000, are expenses.
bridge h=360 $
- (start) License | 90000
- Installing | +30000
- Testing | +6000
- (total) Cost | 126000
- Six months of // amortization | -12600
- (total) December 31 | 113400
small Training and data conversion, $12,000, are expenses.
[phone]
table | Amount
- License | $90,000
- Installing | 30,000
- Testing | 6,000
- (total) Cost | $126,000
- Six months of amortization | (12,600)
- (total) December 31 | $113,400
small Training and data conversion, $12,000, are expenses.
```

</MultipleChoice>

### Software Bought with Maintenance and Training {/* #software-bought-with-maintenance-and-training */}

Vendors often sell a software license as a package with other elements, such as a year of maintenance (help desk support and fixes), training, or data conversion, all for one price. Only the license is internal-use software. U.S. GAAP for software costs requires the buyer to allocate the price among all the elements in proportion to their fair values, based on objective evidence such as the prices at which the vendor sells each element separately, not necessarily the separate prices the contract happens to list. The license's share is capitalized and amortized. Training and data conversion are expensed as incurred, and maintenance is expensed over the period it covers, so a year of maintenance paid in advance is a prepaid expense until then.

<Picture name="packages" />

Bear Co. pays \$96,000 for a license bundled with one year of maintenance and on-site training. The vendor sells the three separately for \$90,000, \$20,000, and \$10,000, a total of \$120,000, so each element is assigned 80% of its separate price (\$96,000 ÷ \$120,000). Bear capitalizes \$72,000 for the license, records the \$16,000 allocated to maintenance as a prepaid expense recognized over the year, and expenses the \$8,000 allocated to training when the training takes place.

<MultipleChoice id="MCQ-FAR-00298">

On January 1, Year 2, Grizzly Inc. paid a vendor \$110,000 for a perpetual software license for its own use, one year of maintenance, and a training course, which the contract prices at \$100,000, \$5,000, and \$5,000, respectively. The vendor sells the three separately for \$96,000, \$18,000, and \$6,000, which Grizzly uses as their fair values. What amount should Grizzly capitalize as internal-use software?

- [o] \$88,000
  > The license's share of the price, based on relative fair values: \$110,000 × \$96,000 ÷ \$120,000.
- \$96,000
  > This records the license at its separate selling price. The \$110,000 Grizzly paid is allocated to the elements in proportion to their fair values, so the license gets 80% of what Grizzly actually paid.
- \$100,000
  > This uses the price the contract lists for the license. The allocation is based on objective evidence of each element's fair value, not on the prices a contract happens to state.
- \$110,000
  > This capitalizes the whole price. Maintenance and training are separate elements, so their shares, \$16,500 and \$5,500, are not part of the software's cost.

The elements' fair values total \$120,000, so Grizzly allocates the \$110,000 price as follows: the license 80% (\$88,000), maintenance 15% (\$16,500), and training 5% (\$5,500). It capitalizes the license, records the maintenance as a prepaid expense recognized over the year, and expenses the training when it takes place.

```drawing
id: FIG-FAR-00797
# Fair values split the price, not the contract's own list
text: A table. License, In the contract: $100,000; Fair value: $96,000; Of the $110,000: $88,000. Maintenance, In the contract: 5,000; Fair value: 18,000; Of the $110,000: 16,500. Training, In the contract: 5,000; Fair value: 6,000; Of the $110,000: 5,500. Total, In the contract: $110,000; Fair value: $120,000; Of the $110,000: $110,000.
table | In the contract | Fair value | Of the $110,000
- License | $100,000 | $96,000 | __$88,000__
- Maintenance | 5,000 | 18,000 | 16,500
- Training | 5,000 | 6,000 | 5,500
- (total) Total | $110,000 | $120,000 | $110,000
[phone]
table | Fair value | Of the price
- License, 80% | $96,000 | __$88,000__
- Maintenance, 15% | 18,000 | 16,500
- Training, 5% | 6,000 | 5,500
- (total) Total | $120,000 | $110,000
```

</MultipleChoice>

## Cloud Computing Arrangements {/* #cloud-computing-arrangements */}

Many companies no longer install software at all. They pay a vendor a subscription to use software hosted on the vendor's servers. The first question in a **cloud computing arrangement (CCA)** is whether the company has bought a software license or a service:

- If the customer has the contractual right to take possession of the software at any time without significant penalty, **and** it is feasible for the customer to run the software on its own hardware (or a third party's), the arrangement includes a **software license**. The customer accounts for the license as purchased internal-use software, as above.
- Otherwise, the arrangement is a **service contract**. The subscription fees are expensed as the service is received.

```drawing
id: FIG-FAR-00136
# Is it a software license or a service?
text: Two questions, in order. Can the customer take possession of the software at any time without significant penalty? If not, it is a service contract. Is it feasible to run the software on its own or a third party's hardware? If not, it is a service contract. With two yes answers, the arrangement includes a software license.
slide: far/6.9/own/2
stairs
- Can you take it, // without penalty? | No > Service contract
- Could you run it // somewhere else? | No > Service contract
- (end) Software // license
```

Even in a service contract, the customer often pays significant **implementation costs** to configure and integrate the hosted software. Under U.S. GAAP for cloud computing arrangements, the customer applies the internal-use software stage model to those costs:

| Stage | Treatment |
|-------|-----------|
| **Preliminary project stage** (evaluating alternatives, selecting a vendor) | Expense |
| **Application development stage** (configuration, integration, testing) | **Capitalize** |
| **Post-implementation and operation stage** (training, maintenance) | Expense |

<Picture name="cloud-desk" />

Capitalized implementation costs are **not** an intangible asset. They are presented in the same balance sheet line as prepaid hosting fees, amortized on a straight-line basis over the term of the hosting arrangement (including renewals the customer is reasonably certain to exercise), and the amortization is presented in the same income statement line as the hosting fees. Amortization begins when the hosted software, or a module of it, is ready for its intended use and runs to the end of that term. They are tested for impairment under the same long-lived asset model as purchased software.

Kodiak Partners signs a three-year hosting arrangement that is a service contract. It spends \$6,000 evaluating vendors, \$36,000 configuring and testing the hosted software, and \$4,000 training staff:

```drawing
id: FIG-FAR-00137
# Only the middle stage creates an asset
text: The three stages of Kodiak's project. Evaluating vendors, $6,000, is an expense. Configuring and testing the software, $36,000, is an asset. Training the staff, $4,000, is an expense.
slide: far/6.9/stages/2
cards h=230
- ![magnifier] Evaluate vendors ;; $6,000: expense
- ![system-setup] Configure and test ;; $36,000: __asset__
- ![staff-class] Train the staff ;; $4,000: expense
```

Kodiak expenses the \$10,000 of evaluation and training costs and capitalizes \$36,000:

```journal
Dr. Prepaid hosting implementation costs[a] 36,000
    Cr. Cash[a]                                 36,000
```

Each year it amortizes \$12,000 (\$36,000 ÷ 3) to the same expense line as its hosting fees:

```journal
Dr. Hosting service expense[x]          12,000
    Cr. Prepaid hosting implementation costs[a] 12,000
```

The \$12,000 assumes that the software is ready on the first day and that the term is three years. Suppose instead that the arrangement begins on January 1, Year 1, that the software is ready on September 1, and that Kodiak is reasonably certain to renew for a fourth year. The \$36,000 is then spread over the 40 months from September 1, Year 1, to the end of Year 4. That is \$900 a month, or \$3,600 for Year 1:

```drawing
id: FIG-FAR-00138
# From the day it is ready to the end of the renewal
text: A timeline of four years. The arrangement begins on January 1, Year 1. The software is ready on September 1, Year 1. The three-year contract ends after Year 3, and the renewal ends after Year 4. The costs are amortized over the 40 months from September 1, Year 1, to the end of Year 4.
slide: far/6.9/term
timeline 0..48 pad=0
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- year gray 24..36 Year 3
- year gray 36..48 Year 4
- 8 w=300 September 1 ;; Ready to use
- 36 w=300 Contract ends
- 48 w=300 Renewal ends
- span green 8..48 40 months
[phone]
timeline 0..48 pad=0
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- year gray 24..36 Year 3
- year gray 36..48 Year 4
- 8 September 1 ;; Ready to use
- 35.9 Contract ends
- 47.9 Renewal ends
- span green 8..48 40 months
```

<RealExample logos="wd-40" title="Cloud software as an asset">

WD-40 Company's [Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/105132/000010513226000091/R15.htm) has such an asset. At August 31, 2026, the company had capitalized about \$18.4 million of implementation costs for its cloud software and had amortized about \$5.6 million of them. It reports the costs in other assets, not in intangible assets, and amortizes them over the noncancellable term of the arrangement plus any renewals that are reasonably certain.

</RealExample>

:::note[Coming change: 2025 FASB software update]

FASB's 2025 update on software costs removes the project stages from the internal-use software guidance, including for CCA implementation costs. Capitalization will start when management has authorized and committed to funding the project and it is probable that the project will be completed and the software will perform its intended function. When **significant development uncertainty** exists (such as novel, unproven features or substantially changing performance requirements), capitalization does not begin until that uncertainty is resolved. This updated guidance is eligible for testing starting January 1, 2028. Through December 31, 2027, the stage model above is the tested rule.

:::

<MultipleChoice id="MCQ-FAR-00299">

On January 1, Year 2, Polar Co. signed a three-year agreement to use a vendor's hosted inventory software. The agreement is a service contract: Polar has no right to take possession of the software. Polar incurred the following costs related to the arrangement:

| Cost | Amount |
|---|---:|
| Consultant's evaluation of competing vendors, before Polar chose this one | \$15,000 |
| Configuring the hosted software and integrating it with Polar's systems | 60,000 |
| Testing the configured software before go-live | 18,000 |
| Training employees to use the software | 9,000 |
| Monthly hosting fees for Year 2 | 36,000 |

What amount should Polar capitalize as implementation costs of the arrangement?

- [o] \$78,000
  > The configuration and integration (\$60,000) and the testing (\$18,000) are application development stage costs, which are capitalized.
- \$87,000
  > This also capitalizes the \$9,000 of training. Training is a post-implementation cost and is expensed as incurred.
- \$93,000
  > This also capitalizes the \$15,000 evaluation of vendors. Evaluating alternatives and selecting a vendor are preliminary project stage activities, which are expensed.
- \$114,000
  > This also capitalizes the \$36,000 of hosting fees. Fees for the hosting service itself are expensed as the service is received; only implementation costs are capitalized.

A cloud computing arrangement that is a service contract has no software asset, but its implementation costs follow the internal-use software stage model. Polar capitalizes the application development costs, \$60,000 + \$18,000 = \$78,000, as a prepaid asset presented with prepaid hosting fees, and amortizes them over the three-year hosting term, \$26,000 a year, in the same income statement line as the hosting fees.

```drawing
id: FIG-FAR-00798
# Only getting the software ready creates an asset
text: Choosing: expense: $15,000 to compare vendors. Getting ready: asset: $60,000 to configure it; $18,000 to test it. Using: expense: $9,000 to train people; $36,000 of hosting fees.
buckets
- Choosing: expense
  - $15,000 to compare vendors
- Getting ready: __asset__
  - $60,000 to configure it
  - $18,000 to test it
- Using: expense
  - $9,000 to train people
  - $36,000 of hosting fees
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00300">

On January 1, Year 2, Bear Co. signed a three-year hosting arrangement that is a service contract, with a two-year renewal option that Bear is reasonably certain to exercise. Bear capitalized \$90,000 of implementation costs, and the software was ready for use on July 1, Year 2. What amount should Bear report as capitalized implementation costs at December 31, Year 2?

- \$60,000
  > This takes a full year of amortization over the three-year noncancelable term (\$30,000). Amortization starts when the software is ready for use, and the term includes the renewal Bear is reasonably certain to exercise.
- \$72,000
  > This leaves out the renewal and amortizes over the 30 months from July 1, Year 2, to the end of the noncancelable term (\$18,000 for six months). The term includes renewals that Bear is reasonably certain to exercise.
- [o] \$80,000
  > With the renewal, the term runs through December 31, Year 6, so 54 months remain on July 1, Year 2. Six months of amortization is \$10,000 (\$90,000 × 6/54).
- \$81,000
  > This amortizes over five full years from July 1, Year 2 (\$9,000 for six months). The arrangement ends December 31, Year 6, so only 54 months remain when the software is ready for use.

Capitalized implementation costs of a hosting arrangement that is a service contract are amortized on a straight-line basis over the term of the arrangement, including renewals the customer is reasonably certain to exercise, starting when the software is ready for its intended use. Bear's term ends December 31, Year 6, and amortization starts July 1, Year 2, so 54 months remain: \$90,000 × 6/54 = \$10,000, leaving \$80,000, presented with prepaid hosting fees.

```drawing
id: FIG-FAR-00799
# The cost runs from the ready date to the end of the renewal
text: A timeline of Years 2 to 6. The software is ready to use on July 1, Year 2. The contract ends after Year 4, and the renewal after Year 6. The six months of Year 2 take $10,000 of the cost, and $80,000 is left for the 48 months that follow.
timeline 0..60 pad=0
- year gray 0..12 Year 2
- year gray 12..24 Year 3
- year gray 24..36 Year 4
- year gray 36..48 Year 5
- year gray 48..60 Year 6
- 6 w=300 July 1 ;; Ready to use
- 36 w=300 Contract ends
- 60 w=300 Renewal ends
- span dark 6..12 $10,000
- span green 12..60 48 months left: $80,000
```

</MultipleChoice>

### Cash Flows of a Hosting Arrangement {/* #cash-flows-of-a-hosting-arrangement */}

The presentation rules for a hosting arrangement that is a service contract keep everything about it together, and the statement of cash flows follows the same pattern. The customer classifies cash paid for capitalized implementation costs **the same way as cash paid for the hosting fees**. The fees pay for a service, so both are **operating** cash flows, even though the implementation costs are capitalized as an asset. Purchased software is different: cash paid for a software license, an intangible asset, is an **investing** cash flow, like cash paid for equipment.

In the example above, every payment Kodiak Partners makes is an operating cash outflow: the \$6,000 of vendor evaluation and \$4,000 of training it expensed, the \$36,000 of implementation costs it capitalized, and its hosting fees. Had Kodiak instead paid \$36,000 for a perpetual license to run the software on its own servers, that payment would have been an investing outflow.

<MultipleChoice id="MCQ-FAR-00301">

During Year 2, Polar Co. made the following payments:

| Payment | Amount |
|---|---:|
| Perpetual license for inventory software installed on Polar's own servers | \$50,000 |
| Fees for a hosted payroll system that is a service contract, including \$12,000 paid in December for January, Year 3 | 48,000 |
| Implementation costs for the payroll system, capitalized | 60,000 |
| Training employees to use the payroll system | 9,000 |

What amount should Polar report as cash outflows for investing activities in its Year 2 statement of cash flows?

- [o] \$50,000
  > Only the software license. It is an intangible asset bought for use in the business, so the cash paid for it is an investing outflow.
- \$62,000
  > This adds the \$12,000 of hosting fees paid in advance. A prepayment for a service is an operating cash flow, even though it creates a prepaid asset at year-end.
- \$110,000
  > This adds the \$60,000 of capitalized implementation costs. Cash paid for implementation costs of a hosting arrangement is classified like the hosting fees, as an operating cash flow, even though the costs are capitalized.
- \$158,000
  > This treats every payment for the hosted payroll system, fees and implementation costs alike, as a purchase of software. The arrangement is a service contract, so its fees and implementation costs are operating cash flows.

Purchased internal-use software is an intangible asset, and cash paid to acquire it is an investing outflow: \$50,000. The payroll system is a hosting arrangement that is a service contract. Its fees, including the prepayment, are operating outflows; so are the capitalized implementation costs, which follow the fees, and the training, which is expensed. Operating outflows for these items total \$48,000 + \$60,000 + \$9,000 = \$117,000.

```drawing
id: FIG-FAR-00800
# Cash for software Polar owns, and cash for a service
text: Bars to compare. Investing: $50,000 (the license). Operating: everything for the hosted system: $48,000 (hosting fees), $60,000 (implementation) and $9,000 (training).
stack max=117000 Investing
- green 50000 $50,000 ;; The license
stack max=117000 Operating: everything for the hosted system
- gray 48000 $48,000 ;; Hosting fees
- dark 60000 $60,000 ;; Implementation
- gray 9000 $9,000 ;; Training
```

</MultipleChoice>

## Impairment of Purchased Software and Cloud Computing Arrangements {/* #impairment-of-purchased-software-and-cloud-computing-arrangements */}

Both purchased internal-use software and capitalized implementation costs of a cloud computing service contract are tested for impairment under GAAP for software costs and the general long-lived asset impairment model. In addition to general long-lived asset triggers, software guidance identifies specific indicators that software or a cloud implementation project may be impaired:

- The software or hosted system is **not expected to provide substantive service potential**.
- A **significant change** occurs in the extent or manner in which the software or hosted system is used or expected to be used.
- A **significant change** is made or will be made to the software or hosted system.
- Costs of acquiring, modifying, or implementing the software **significantly exceed** the amount originally expected.
- It becomes **probable that a project in progress will not be completed and placed in service**, or an existing system or module is abandoned or replaced.

How the loss is measured depends on whether the company will keep using the asset or abandon it:

- **Held for use (not abandoned).** Test the software or capitalized implementation costs (often as part of an asset group) under the two-step long-lived asset impairment model: if undiscounted expected future cash flows are below the carrying amount, write the asset down to **fair value**. The impairment loss equals carrying amount minus fair value, establishes a new cost basis amortized over the remaining life, and is never reversed.
- **Abandoned or probable abandonment before completion.** When it is no longer probable that a project in progress will be completed and placed in service, or when an entity abandons a software asset, hosting arrangement, or individual module, the asset is reported at the lower of its carrying amount or **fair value, if any**. U.S. GAAP establishes a **rebuttable presumption** that uncompleted or abandoned software and cloud implementation costs have a **fair value of zero**, so the entire remaining carrying amount is written off immediately as an impairment loss (as in Avon Products' 2013 write-off above).

**Example 1: Purchased software impaired while held for use.** Return to Polar Co.'s warehouse software, capitalized at \$75,000 and amortized straight-line over five years (\$15,000 a year). At December 31, Year 2, accumulated amortization is \$30,000 and the carrying amount is \$45,000. A warehouse redesign leaves the software with limited service potential; expected undiscounted future cash flows are \$30,000 and fair value is \$20,000. Because \$30,000 is below \$45,000, Polar recognizes a \$25,000 impairment loss (\$45,000 - \$20,000) and amortizes the \$20,000 new basis over the remaining three years:

```journal
Dec 31, Year 2
Dr. Impairment loss[lo]                           25,000
    Cr. Accumulated amortization (software)[ca]       25,000
```

Had Polar abandoned the software instead, fair value would be presumed to be \$0, and Polar would write off the full \$45,000 carrying amount (debiting Accumulated amortization for \$30,000 and Impairment loss for \$45,000, and crediting Software for \$75,000).

**Example 2: Cloud computing implementation costs abandoned.** Return to Kodiak Partners' three-year hosting arrangement, with \$36,000 of capitalized implementation costs amortized at \$12,000 a year. At December 31, Year 1, after one year of amortization, the carrying amount of `Prepaid hosting implementation costs` is \$24,000. On that date, Kodiak abandons the hosted system and switches to a different vendor. With fair value presumed to be zero, Kodiak writes off the remaining \$24,000 immediately:

```journal
Dec 31, Year 1
Dr. Impairment loss (hosting implementation costs)[lo]  24,000
    Cr. Prepaid hosting implementation costs[a]             24,000
```

If Kodiak had instead abandoned the implementation project before go-live because of major cost overruns and integration failures, it would write off all \$36,000 capitalized to date in the same way.

## Franchises {/* #franchises */}

<Picture name="cafe" />

When a franchisee pays an initial franchise fee, it records an **intangible asset** at the **present value** of the payments and amortizes it over the period of expected benefit, usually the franchise term.

Bear Co. acquires a franchise from a national chain. The initial fee is \$50,000, payable \$10,000 at signing and \$10,000 at the end of each of the next four years. The appropriate discount rate is 8%:

$$
\text{PV of remaining payments} = \$10{,}000 \times 3.3121 = \$33{,}121
$$

$$
\text{Franchise cost} = \$10{,}000 + \$33{,}121 = \$43{,}121
$$

```journal
Dr. Franchise[a]                      43,121
Dr. Discount on note payable[cl]       6,879
    Cr. Cash[a]                           10,000
    Cr. Note payable[l]                   40,000
```

Over a 20-year franchise term, annual amortization is \$2,156 (\$43,121 ÷ 20). The \$6,879 discount is recognized as interest expense over the four years of the note.

```drawing
id: FIG-FAR-00139
# The $50,000 fee is part franchise and part interest
text: A bar of the $50,000 initial fee in three parts. The $10,000 paid at signing and the $33,121 present value of the next four payments are the cost of the franchise, $43,121, which is amortized over 20 years. The other $6,879 is interest expense over four years.
slide: far/6.8/pay/2
stack max=50000 The $50,000 initial fee
- dark 10000 $10,000 ;; Paid at signing
- green 33121 $33,121 ;; Present value of // the next four payments
- (hatch) 6879 $6,879 ;; Interest
```

<MultipleChoice id="MCQ-FAR-00302">

On January 1, Year 1, Kodiak Corp. bought a 10-year franchise for an initial fee of \$60,000: \$20,000 in cash and a non-interest-bearing note due in four annual installments of \$10,000 beginning December 31, Year 1. It also paid a \$15,000 continuing fee for Year 1. The appropriate interest rate is 8%, and present value factors at 8% for four periods are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 3.312127 |
| Present value of an annuity due of \$1 | 3.577097 |

What amount should Kodiak report for the franchise, net of straight-line amortization, at December 31, Year 1?

- \$29,809
  > This records only the present value of the note (\$33,121) and amortizes it over 10 years: \$33,121 - \$3,312 = \$29,809. The \$20,000 paid at signing is part of the franchise's cost too.
- [o] \$47,809
  > The franchise costs \$53,121 (\$20,000 + \$10,000 × 3.312127), and a year of amortization over 10 years (\$5,312) leaves \$47,809.
- \$50,194
  > This uses the annuity due factor: \$20,000 + (\$10,000 × 3.577097) = \$55,771, less \$5,577 of amortization. The first installment is due at the end of the first year, December 31, Year 1, so the installments are an ordinary annuity.
- \$54,000
  > This records the franchise at the \$60,000 total of the payments. A non-interest-bearing note is recorded at its present value; the \$6,879 difference is interest, recognized over the four years of the note.

The initial franchise fee is capitalized at the present value of the payments: \$20,000 + \$10,000 × 3.312127 = \$53,121. Amortization over the 10-year term is \$5,312 a year, so the net franchise is \$47,809 at the end of Year 1. The continuing fee is an expense as sales occur, and the note's discount becomes interest expense, not part of the franchise's amortization.

```drawing
id: FIG-FAR-00801
# The franchise costs what its payments are worth today
text: A running total: Cash, $20,000; note, at its present value, plus $33,121; franchise, $53,121; a tenth of it, for Year 1, minus $5,312; December 31, $47,809.
bridge h=360 $
- (start) Cash | 20000
- Note, at its // present value | +33121
- (total) Franchise | 53121
- A tenth of it, // for Year 1 | -5312
- (total) December 31 | 47809
[phone]
table | Amount
- Cash | $20,000
- Note, at its present value | 33,121
- (total) Franchise | $53,121
- A tenth of it, for Year 1 | (5,312)
- (total) December 31 | $47,809
```

</MultipleChoice>

## Costs That Are Always Expensed {/* #costs-that-are-always-expensed */}

Two categories of cost look like they create long-term benefits but are expensed as incurred.

**Start-up and organization costs**, such as the costs of opening a new facility or forming a new entity, are expensed as incurred for financial reporting, even though tax law allows part of them to be amortized.

**Research and development costs** are expensed as incurred, including salaries, materials, contract research performed by others, and a reasonable allocation of indirect costs. Equipment and facilities bought for R&D are capitalized only if they have an **alternative future use**; the depreciation on them is then R&D expense. Items with no alternative future use are expensed when acquired. Intangible R&D acquired in a business combination is the main exception: it is recognized at fair value as an indefinite-lived intangible until the project is completed or abandoned. R&D is covered in depth in BAR; see [Research and Development Costs](../../bar/technical-accounting-assets-and-revenue/research-and-development-costs.md).

<MultipleChoice id="MCQ-FAR-00303">

In Year 2, Kodiak Corp. prepared to open a new distribution center, which began operating on January 2, Year 3. Before the opening, Kodiak incurred the following costs:

| Cost | Amount |
|---|---:|
| Conveyor equipment for the center | \$300,000 |
| Training the center's new employees | 40,000 |
| Rent on the building for the months before the opening | 25,000 |

On its tax return, Kodiak will amortize the training and rent over 15 years as start-up costs. Ignore depreciation. What amount should Kodiak report as expense in Year 2 for these costs?

- \$0
  > This defers the start-up costs as an asset, as the tax return does. For financial reporting, start-up costs are expensed as incurred.
- \$25,000
  > This capitalizes the training as a cost of getting the center ready. Training prepares people, not an asset, and it is a start-up cost, expensed as incurred.
- [o] \$65,000
  > The training (\$40,000) and the rent before the opening (\$25,000) are start-up costs, expensed as incurred. The equipment is capitalized.
- \$365,000
  > This treats the equipment as a start-up cost. The cost of buying long-lived assets is capitalized as property, plant, and equipment, even when the assets are bought for a new facility.

Start-up costs, such as training new employees and paying rent before a new facility opens, are expensed as incurred under U.S. GAAP, even though tax law lets them be amortized. The equipment is not a start-up cost: Kodiak capitalizes it as property, plant, and equipment at \$300,000 and depreciates it once it is placed in service.

```drawing
id: FIG-FAR-00802
# The 15 years are for the tax return alone
text: A table. Training, $40,000, On the books: Year 2 expense; On the tax return: Over 15 years. Rent, $25,000, On the books: Year 2 expense; On the tax return: Over 15 years. Conveyor, $300,000, On the books: An asset; On the tax return: An asset.
table | On the books | On the tax return
- Training, $40,000 | __Year 2 expense__ | Over 15 years
- Rent, $25,000 | __Year 2 expense__ | Over 15 years
- Conveyor, $300,000 | An asset | An asset
[phone]
table | Books | Tax return
- Training | __Year 2__ | 15 years
- Rent | __Year 2__ | 15 years
- Conveyor | An asset | An asset
```

</MultipleChoice>

### Advertising Costs {/* #advertising-costs */}

Advertising builds brands and customer lists, but those are internally developed intangibles, so advertising does not create an intangible asset. Apart from a narrow exception for some direct-response advertising, U.S. GAAP leaves only one question: **when** it is expensed. The answer depends on the kind of cost.

<Picture name="film-crew" />

The costs of **producing** advertising, such as filming a television commercial or designing a print campaign, are expensed either **as incurred** or **the first time the advertising takes place**. The company chooses one of the two policies and applies it consistently to similar advertising. Under either policy, the costs are not spread over the months the advertising runs or the years it is expected to raise sales. The costs of **communicating** advertising, such as television airtime or magazine space, are expensed when the advertising runs, not when they are paid, so airtime paid for in advance is prepaid advertising, an asset, until it is used.

Polar Co. expenses production costs the first time the advertising takes place. In November, Year 1, it pays \$45,000 to produce a commercial and \$60,000 for airtime: \$20,000 for December, Year 1, and \$40,000 for January and February, Year 2. The commercial first airs in December. Polar's Year 1 advertising expense is \$65,000: the \$45,000 of production costs, because the commercial first ran in December, and the \$20,000 of airtime used. The \$40,000 of airtime for January and February is prepaid advertising at December 31, Year 1.

```drawing
id: FIG-FAR-00140
# Airtime after December 31 belongs to Year 2
text: A timeline from November of Year 1 to February of Year 2. The commercial first airs in December, when its $45,000 of production costs is expensed. The $20,000 of airtime for December is also a Year 1 expense. The $40,000 of airtime for January and February is prepaid at December 31 and becomes an expense of Year 2.
slide: far/6.8/sort/4
timeline pad=0 0..4
- year gray 0..1 November
- year gray 1..2 December
- year gray 2..3 January
- year gray 3..4 February
- 1 w=380 First airs ;; Production: $45,000
- 2 w=380 December 31 ;; End of Year 1
- span green 1..2 Airtime: $20,000
- span gray 2..4 Airtime: $40,000, prepaid
[phone]
timeline pad=0 0..4
- year gray 0..1 November
- year gray 1..2 December
- year gray 2..3 January
- year gray 3..4 February
- 1.1 First airs ;; Production: $45,000
- 1.95 December 31 ;; End of Year 1
- span green 1..2 Airtime: $20,000
- span gray 2..4 Airtime: $40,000, prepaid
```

<MultipleChoice id="MCQ-FAR-00304">

Kodiak Corp. expenses advertising production costs the first time the advertising takes place. In November, Year 1, it paid \$36,000 to produce a series of print advertisements, which first appeared in magazines on February 1, Year 2, and will run for 12 months. Kodiak expects the campaign to increase its sales for three years. What amount of the production costs should Kodiak report as expense in Year 2?

- \$0
  > This expenses the production costs in Year 1, when they were paid. That is the other permitted policy; Kodiak expenses them when the advertising first runs, which is in Year 2.
- \$12,000
  > This amortizes the costs over the three years the campaign is expected to raise sales, as if they created an intangible asset. Advertising is expensed, either as incurred or the first time it runs.
- \$33,000
  > This spreads the costs over the 12 months the advertisements run, 11 of which fall in Year 2. Production costs are not spread over the run; under Kodiak's policy, all of them are expensed when the advertising first appears.
- [o] \$36,000
  > Under Kodiak's policy, all of the production costs are expensed when the advertising first takes place, February 1, Year 2.

Production costs of advertising are expensed either as incurred or the first time the advertising takes place. Kodiak chose the second policy, so it carries the \$36,000 as a prepaid asset at December 31, Year 1, and expenses all of it on February 1, Year 2, when the advertisements first appear. The expected three-year benefit does not matter, because advertising does not create an intangible asset.

```drawing
id: FIG-FAR-00803
# One day decides when all $36,000 is an expense
text: A timeline. In November, Year 1, Kodiak pays $36,000, which is prepaid until the advertisements first appear on February 1, Year 2. On that day, all $36,000 is an expense. The advertisements are still running after that, with nothing left to expense.
timeline 0..12 pad=0
- year gray 0..3 Year 1
- year gray 3..12 Year 2
- 1.5 w=300 November ;; Pays $36,000
- 4 w=340 February 1 ;; First appears: __$36,000 expense__
- span gray 1.5..4 Prepaid
- span green 4..12 Still running: nothing left to expense
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00305">

Grizzly Inc. expenses advertising production costs as incurred. During Year 1, it made each of the following payments. Which of them should Grizzly report as an asset at December 31, Year 1?

- [o] Airtime paid in December for commercials scheduled to air in January
  > The costs of communicating advertising are expensed when the advertising runs. Until the commercials air in January, the payment is prepaid advertising.
- Production of a commercial completed in December that will first air in March
  > Grizzly expenses production costs as incurred, so this cost is expensed in Year 1 even though the commercial has not aired. Only under the other policy would it be deferred until March.
- A December campaign expected to win customers for the next three years
  > Advertising is expensed even when it is expected to bring in customers for years. The customer relationships it builds are internally developed intangibles, which are not capitalized.
- Magazine space for an advertisement that ran in the December issue
  > The advertisement has run, so the cost of the space has been used and is expensed in Year 1.

Advertising does not create an intangible asset; U.S. GAAP decides only when it is expensed. Production costs are expensed as incurred or the first time the advertising takes place, as the company's policy dictates, and Grizzly's policy is as incurred. Communication costs, such as airtime and magazine space, are expensed when the advertising runs. So the only asset at December 31, Year 1, is the airtime for January's commercials, reported as prepaid advertising.

```drawing
id: FIG-FAR-00804
# Production waits for nothing, but airtime waits to run
text: A table. Producing a commercial, Expensed when: It is produced; At December 31: Expense. A three-year campaign, Expensed when: It is produced and run; At December 31: Expense. Magazine space, December issue, Expensed when: It runs; At December 31: Expense. Airtime for January, Expensed when: It runs; At December 31: Prepaid.
table Paid for in December | Expensed when | At December 31
- Producing a commercial | It is produced | Expense
- A three-year campaign | It is produced and run | Expense
- Magazine space, December issue | It runs | Expense
- Airtime for January | It runs | __Prepaid__
[phone]
table Paid for | At December 31
- Producing a commercial | Expense
- A December campaign | Expense
- Magazine space, already run | Expense
- Airtime for January | __Prepaid asset__
```

</MultipleChoice>

## Crypto Assets {/* #crypto-assets */}

<Picture name="digital-coin" />

A **crypto asset** (such as bitcoin or ether) is a digital asset recorded on a blockchain. Because it is not cash, a financial instrument, or tangible property, it is an **intangible asset**. Under FASB's crypto asset guidance (eligible for testing since January 1, 2025), a crypto asset is measured at **fair value**, with changes recognized in **net income**, when it meets **all** of the following conditions:

1. It meets the definition of an intangible asset.
2. It does **not** give the holder enforceable rights to underlying goods, services, or other assets.
3. It is created or resides on a distributed ledger based on blockchain or similar technology.
4. It is secured through cryptography.
5. It is fungible.
6. It is **not** created or issued by the reporting entity or its related parties.

Bear Co. holds 5 bitcoin purchased at \$30,000 each. At year-end, the fair value is \$35,000 per bitcoin, an unrealized gain of \$25,000 (5 × \$5,000):

```journal
Dec 31
Dr. Crypto assets[a] 25,000
    Cr. Unrealized gain on crypto assets[g] 25,000
```

Before FASB's crypto asset guidance, a crypto asset was carried at cost less impairment, so its carrying amount could go down but not up. Strategy, the company formerly named MicroStrategy, shows the difference. At December 31, 2024, its bitcoin was on the balance sheet at about \$23.9 billion. When it [adopted the new standard](https://www.sec.gov/Archives/edgar/data/1050446/000105044626000020/R12.htm) the next day, the same bitcoin went to its fair value, about \$41.8 billion, and the increase, net of tax, went to opening equity rather than income. When the price fell in 2025, an unrealized loss of about \$5.4 billion went through net income.

<Picture name="digital-art" />

Crypto assets measured at fair value are presented separately from other intangibles on the balance sheet, and their remeasurement gains and losses are presented separately from changes in other intangibles in the income statement. A crypto asset that does **not** meet all six conditions, such as a non-fungible token (NFT), follows the general intangible asset guidance: it is carried at cost less impairment.

**Statement of cash flows classification.** Cash paid to buy crypto assets and cash received from selling them are normally **investing** cash flows, like other intangible assets. Under GAAP for crypto assets, however, if an entity receives crypto assets as **noncash consideration in the ordinary course of business** (for example, from customers for goods or services, or as a contribution for a not-for-profit entity) and converts them **nearly immediately into cash** (within hours or days rather than weeks), the cash received from the sale is classified as an **operating** cash flow.

<MultipleChoice id="MCQ-FAR-00306">

At December 31, Year 2, Bear Co. holds each of the following digital assets. Which of them should Bear measure at fair value, with changes in fair value recognized in net income?

- A non-fungible token that represents a piece of digital art
  > An NFT is unique, so it fails the condition that the asset be fungible. It follows the general intangible asset guidance and is carried at cost less impairment.
- Tokens created and issued by one of Bear's related parties
  > A crypto asset created or issued by the reporting entity or its related parties is outside the fair value guidance.
- Tokens that each entitle the holder to redeem one ounce of gold
  > A token that gives its holder an enforceable right to underlying goods or other assets fails the second condition, so it is outside the fair value guidance.
- [o] Bitcoin bought on a crypto exchange as an investment
  > Bitcoin meets all six conditions: it is an intangible asset, gives no claim on underlying assets, resides on a blockchain, is secured through cryptography, is fungible, and was not created by Bear or its related parties.

GAAP for crypto assets measures a crypto asset at fair value through net income only when it meets all six conditions: it is an intangible asset; it gives no enforceable rights to underlying goods, services, or other assets; it resides on a blockchain or similar distributed ledger; it is secured through cryptography; it is fungible; and it was not created or issued by the entity or its related parties. A holding that fails any condition follows the general intangible asset guidance and is carried at cost less impairment.

```drawing
id: FIG-FAR-00805
# One failed condition is enough to rule out fair value
text: Questions in order. Was it created by Bear or a related party? If yes: The related party's tokens. Does it give a right to something else? If yes: The gold tokens. Is each one unique? If yes: The digital art. At the end: Bitcoin: at fair value. Whatever leaves on the way is carried at cost less impairment.
fork
- Was it created by Bear or a related party? | Yes > The related party's tokens
- Does it give a right to something else? | Yes > The gold tokens
- Is each one unique? | Yes > The digital art
- (end) Bitcoin: at fair value
small Whatever leaves on the way is carried at cost less impairment.
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Category                                    | Amortization                   | Impairment Test                            |
| ------------------------------------------- | ------------------------------ | ------------------------------------------ |
| Finite-lived intangible                     | Shorter of legal and economic life, usually straight-line | Two-step test (same as PP&E); no reversal |
| Indefinite-lived intangible (other than goodwill) | None                     | Compare carrying amount with fair value at least annually |
| Goodwill                                    | None (private company alternative: 10 years or less) | At least annually at the reporting unit level (BAR) |
| Purchased internal-use software             | Straight-line over useful life | Same as PP&E                               |
| CCA implementation costs (service contract) | Straight-line over the hosting term, with hosting expense | Same as PP&E                   |
| R&D and start-up costs                      | Not applicable (expensed as incurred) | Not applicable                      |
| Crypto assets (qualifying)                  | None (fair value through net income) | Not applicable (remeasured each period) |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00307">

On April 1, Year 2, Panda Industries bought a patent for \$100,000 and paid \$8,000 of legal and registration fees to transfer it. The patent had a remaining legal life of 12 years and a useful life of 9 years. Panda amortizes patents straight-line from the acquisition date. What amount should Panda report as the patent, net, at December 31, Year 2?

- \$96,000
  > This takes a full year of amortization (\$12,000). Panda owned the patent for only nine months of Year 2.
- [o] \$99,000
  > The \$108,000 cost, including the fees, less nine months of amortization over the 9-year useful life (\$108,000 ÷ 9 × 9/12 = \$9,000).
- \$101,250
  > This amortizes over the 12-year legal life (\$9,000 a year, or \$6,750 for nine months). A patent is amortized over the shorter of its legal life and its useful life, here 9 years.
- \$102,000
  > This takes half a year of amortization, as a tax depreciation convention would. Panda amortizes from the date it acquired the patent, so Year 2 has nine months.

The patent's cost includes the legal and registration fees to transfer it: \$100,000 + \$8,000 = \$108,000. It is amortized over the shorter of its 12-year legal life and its 9-year useful life: \$108,000 ÷ 9 = \$12,000 a year. April 1 to December 31 is nine months, so Year 2 amortization is \$9,000, and the net patent is \$108,000 - \$9,000 = \$99,000.

```drawing
id: FIG-FAR-00806
# Amortization starts in April, so Year 2 has nine months
text: A timeline. April 1: $108,000, with the fees. December 31: $99,000. A period: Nine months of amortization: $9,000.
timeline 0..12
- year gray 0..12 Year 2
- 3 w=420 April 1 ;; $108,000, with the fees
- 12 December 31 ;; __$99,000__
- span green 3..12 Nine months of amortization: $9,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00308">

Bear Co. has carried an indefinite-lived trademark at its cost of \$120,000. On January 1, Year 3, when the trademark's fair value was \$140,000 and its registration had 10 years left, Bear decided to stop using it at the end of Year 10, eight years later. Bear amortizes finite-lived intangibles straight-line. What amount should Bear report as amortization expense for the trademark in Year 3?

- \$0
  > This keeps treating the trademark as indefinite-lived. Once a factor limits its life, here Bear's plan to stop using it, the trademark is finite-lived and is amortized.
- \$12,000
  > This amortizes over the 10 years left on the registration. Bear will use the trademark for only 8 years, and an intangible is amortized over the shorter of its legal life and its useful life.
- [o] \$15,000
  > The \$120,000 carrying amount, which is not impaired, amortized over the 8 years Bear will use the trademark.
- \$17,500
  > This writes the trademark up to its \$140,000 fair value before amortizing it. An impairment test can only reduce the carrying amount; a fair value above it is ignored.

When an indefinite-lived intangible's life becomes finite, the entity tests it for impairment and then amortizes it prospectively over its remaining useful life. The fair value of \$140,000 exceeds the \$120,000 carrying amount, so there is no impairment loss and the trademark stays at \$120,000. Its remaining useful life is 8 years, shorter than the 10 years left on the registration: \$120,000 ÷ 8 = \$15,000 a year.

```drawing
id: FIG-FAR-00807
# Bear's plan ends before the registration does
text: A timeline. Start of Year 3: $120,000. End of Year 10: Bear stops using it. End of Year 12: Registration ends. A period: 8 years of $15,000 each.
timeline 0..10
- 0 w=340 Start of Year 3 ;; $120,000
- 8 w=360 End of Year 10 ;; Bear stops using it
- 10 ^ w=300 End of Year 12 ;; Registration ends
- span green 0..8 8 years of $15,000 each
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00309">

Polar Co. paid \$100,000 for a license for internal-use software, \$20,000 to install and test it, and \$5,000 to train employees. The software was ready for use on January 1, Year 1, and is amortized straight-line over five years. At December 31, Year 2, its undiscounted future cash flows were \$65,000, and its fair value was \$50,000. What amount should Polar report as an impairment loss for Year 2?

- \$7,000
  > This writes the software down to its undiscounted cash flows (\$72,000 - \$65,000). The undiscounted cash flows only decide whether the asset is impaired; the loss is measured against fair value.
- \$15,000
  > This is the difference between the undiscounted cash flows and fair value. The loss is the excess of the carrying amount over fair value.
- [o] \$22,000
  > The carrying amount of \$72,000 (\$120,000 less two years at \$24,000) is not recoverable from \$65,000 of undiscounted cash flows, so it is written down to the \$50,000 fair value.
- \$25,000
  > This capitalizes the \$5,000 of training, for a cost of \$125,000 and a carrying amount of \$75,000. Training is expensed as incurred, because it prepares Polar's people, not the software.

The software's cost is the license plus the external costs of getting it ready for use: \$100,000 + \$20,000 = \$120,000; the training is expensed. Amortization is \$24,000 a year, so the carrying amount at December 31, Year 2, is \$72,000. Purchased software is tested for impairment like other long-lived assets. The undiscounted cash flows of \$65,000 are less than \$72,000, so the software is impaired, and the loss is \$72,000 - \$50,000 = \$22,000. The \$50,000 becomes the new cost basis, amortized over the remaining three years.

```drawing
id: FIG-FAR-00808
# First amortize, then bring it down to fair value
text: A running total: License, ready for use, $120,000; years 1 and 2, minus $48,000; carrying amount, $72,000; impairment loss, minus $22,000; fair value, $50,000. The $65,000 of cash flows do not cover the $72,000.
bridge h=360 $
- (start) License, // ready for use | 120000
- Years 1 // and 2 | -48000
- (total) Carrying // amount | 72000
- Impairment // loss | -22000
- (total) Fair value | 50000
small The $65,000 of cash flows do not cover the $72,000.
[phone]
table | Amount
- License, ready for use | $120,000
- Years 1 and 2 | (48,000)
- (total) Carrying amount | $72,000
- Impairment loss | (22,000)
- (total) Fair value | $50,000
small The $65,000 of cash flows do not cover the $72,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00310">

Grizzly Inc. signed a three-year contract to use a vendor's hosted project management software for \$40,000 a year. The contract lets Grizzly take possession of the software at any time without significant penalty, and Grizzly could run it on its own servers or have another company host it. How should Grizzly account for the arrangement?

- As a service contract, with the fees expensed over the term
  > An arrangement is a service contract only when the customer cannot take possession of the software without significant penalty or cannot feasibly run it elsewhere. Grizzly meets both conditions for a license.
- [o] As a software license, accounted for as internal-use software
  > Grizzly can take possession of the software without significant penalty and can feasibly run it on its own or another company's hardware, so the arrangement includes a software license.
- As a lease, with a right-of-use asset and a lease liability
  > Licenses of internal-use software are intangible assets and are outside the lease standard. Grizzly accounts for the license as purchased internal-use software.
- As a service contract, with the fees capitalized as a prepaid asset
  > This is a license, not a service contract. Even in a service contract, the hosting fees are expensed as the service is received; only implementation costs are capitalized.

A cloud computing arrangement includes a software license when the customer has the contractual right to take possession of the software at any time without significant penalty and it is feasible for the customer to run the software on its own hardware or a third party's. Grizzly's contract meets both conditions, so Grizzly accounts for the license as purchased internal-use software, an intangible asset amortized over its useful life. Had either condition failed, the arrangement would be a service contract, with the fees expensed as the service is received.

```drawing
id: FIG-FAR-00809
# Grizzly could take the software and run it itself
text: Questions in order. Can it take the software without a penalty? (At any time). If no: A service contract. Could it run it without this vendor? (On its own servers, or another host's). If no: A service contract. At the end: A software license.
fork
- Can it take the software without a penalty? ;; At any time | No > A service contract
- Could it run it without this vendor? ;; On its own servers, or another host's | No > A service contract
- (end) A software license
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00311">

On January 1, Year 1, Kodiak Corp. paid \$40,000 for a 10-year restaurant franchise, amortized straight-line over its term from that date. Kodiak spent \$12,000 training staff before the restaurant opened in February and pays the franchisor a continuing fee of 4% of sales, which were \$500,000 in Year 1. What total amount should Kodiak report as expense for these items in Year 1?

- \$18,000
  > This adds the \$20,000 continuing fee to the cost of the franchise and amortizes it with the initial fee (\$60,000 ÷ 10 + \$12,000). The continuing fee pays for the current year's rights and is expensed as the sales occur.
- \$25,200
  > This capitalizes the training as part of the franchise (\$52,000 ÷ 10 + \$20,000). Training before the opening is a start-up cost, expensed as incurred.
- \$32,000
  > This leaves out amortization of the franchise. A franchise with a 10-year term is a finite-lived intangible, amortized over its term.
- [o] \$36,000
  > Amortization of \$4,000 (\$40,000 ÷ 10), the \$12,000 of training, and the \$20,000 continuing fee (4% × \$500,000).

The initial franchise fee is capitalized and amortized over the 10-year term: \$40,000 ÷ 10 = \$4,000. The training before the opening is a start-up cost, expensed as incurred under U.S. GAAP. The continuing fee, 4% × \$500,000 = \$20,000, is an expense as the sales occur. Total expense: \$4,000 + \$12,000 + \$20,000 = \$36,000.

```drawing
id: FIG-FAR-00810
# The first fee is spread out, and the rest is not
text: A bar. Year 1 expense: $36,000: $4,000 (a tenth of the first fee), $12,000 (training, all of it) and $20,000 (4% of Year 1 sales).
stack max=36000 Year 1 expense: $36,000
- dark 4000 $4,000 ;; A tenth of // the first fee
- gray 12000 $12,000 ;; Training, all of it
- green 20000 $20,000 ;; 4% of Year 1 sales
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00312">

On March 1, Year 2, Bear Co. paid \$1,000 a unit for 20 units of a crypto asset that meets the conditions for fair value measurement. On November 15, Year 2, it sold 5 units for \$1,100 a unit. The fair value was \$1,300 a unit at December 31, Year 2, and \$1,250 in February, Year 3, when Bear issued its statements. What total gain should Bear report for Year 2?

- \$500
  > This carries the crypto asset at cost and recognizes only the gain on the units sold (5 × \$100). A crypto asset that meets all six conditions is remeasured to fair value through net income.
- \$4,500
  > This remeasures the 15 units still held (15 × \$300) but leaves out the \$500 gain on the 5 units sold in November.
- [o] \$5,000
  > The \$500 gain on the units sold plus the \$4,500 gain from remeasuring the 15 units held at year-end.
- \$6,000
  > This remeasures all 20 units to the year-end fair value (20 × \$300). Bear sold 5 units in November for \$1,100 each, so their gain is only \$100 a unit.

Qualifying crypto assets are measured at fair value, with changes in fair value recognized in net income. The 5 units sold produce a gain of 5 × (\$1,100 - \$1,000) = \$500. The 15 units held at year-end are remeasured to \$1,300, a gain of 15 × \$300 = \$4,500. Bear's Year 2 gain is \$500 + \$4,500 = \$5,000. The decline to \$1,250 after year-end is a Year 3 change and does not affect Year 2.

```drawing
id: FIG-FAR-00811
# Year 2's gain stops at the December 31 price
text: A timeline. March 1: 20 bought at $1,000. November 15: 5 sold at $1,100: $500. December 31: 15 held at $1,300: $4,500. February: $1,250: Year 3's.
timeline 0..12
- 0 w=260 March 1 ;; 20 bought at $1,000
- 8.5 ^ w=420 November 15 ;; 5 sold at $1,100: $500
- 10 w=420 December 31 ;; 15 held at $1,300: $4,500
- 12 ^ w=300 February ;; $1,250: Year 3's
```

</MultipleChoice>
