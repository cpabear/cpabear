---
uid: reg-determination-of-basis
description: "Tax basis of purchased, gifted, inherited, and converted property, and of wash sale stock. Free REG chapter with practice questions."
---

# Determination of Basis

<Picture name="assets" />

**Basis** is the taxpayer's investment in an asset for tax purposes. It is the starting point for depreciation while the taxpayer owns the asset and for gain or loss when the taxpayer sells it, so an error in basis carries through every later computation. How basis is determined depends on how the taxpayer acquired the property. This chapter starts with property bought for cash, then covers property received as a gift or inheritance, stock acquired in a wash sale, property converted from personal to business use, and intangible assets such as start-up costs. Along the way it explains the related rule for when a cost must be capitalized into basis rather than deducted.

---

## Purchased Property {/* #purchased-property */}

### Cost Basis {/* #cost-basis */}

When a taxpayer buys property, basis is its **cost**: the purchase price plus the amounts paid to acquire the asset and get it ready for use. Cost includes:

- The purchase price, including any debt the buyer assumes or takes the property subject to
- Sales tax
- Freight and installation
- Legal fees, recording fees, and transfer taxes connected with the purchase

<Picture name="brick-shop" />

When a taxpayer buys land and a building together, the cost must be **allocated** between them in proportion to their fair market values, because the building can be depreciated and the land cannot.

Suppose Polar Co. pays \$260,000, fees included, for a small store and the land under it. An appraiser values the building at \$150,000 and the land at \$100,000. The building is 60% of the \$250,000 total value, so it takes 60% of what Polar paid, \$156,000, and the land takes the other \$104,000.

```drawing
id: FIG-REG-00090
# The cost is split the way the values are
text: Two bars. The appraised values are $100,000 for the land, or 40%, and $150,000 for the building, or 60%. The $260,000 that Polar Co. paid is split by the same percentages: $104,000 to the land and $156,000 to the building.
slide: reg/6.1/split/2
stack max=250000 What they are worth: $250,000
- gray 100000 40% ;; Land, $100,000
- gray 150000 60% ;; Building, $150,000
stack max=260000 What Polar Co. paid: $260,000
- green 104000 $104,000 ;; Land
- green 156000 $156,000 ;; Building
```

<MultipleChoice id="MCQ-REG-00264">

Bear Co. buys an office building and its land. It pays the seller \$500,000 in cash and assumes the seller's \$300,000 mortgage on the property. Bear also pays \$20,000 of legal fees, recording fees, and transfer taxes connected with the purchase. At the purchase date, an appraisal values the land at \$200,000 and the building at \$800,000. The seller's adjusted basis in the property was \$350,000. What is Bear's basis in the building?

- \$400,000
  > This allocates only the cash: \$500,000 × 80%. Debt the buyer assumes and the costs of acquiring the property are also part of its cost.
- \$416,000
  > This allocates \$520,000 × 80%, including the \$20,000 of acquisition costs but leaving out the \$300,000 mortgage Bear assumed, which is part of the purchase price.
- \$640,000
  > This allocates \$800,000 × 80%, leaving out the \$20,000 of legal fees, recording fees, and transfer taxes, which are added to the cost of the property and allocated with it.
- [o] \$656,000
  > Total cost is \$500,000 + \$300,000 + \$20,000 = \$820,000, and the building's share by fair value is \$800,000 ÷ \$1,000,000 = 80%.

Bear's cost includes the cash paid, the debt assumed, and the costs connected with the purchase: \$500,000 + \$300,000 + \$20,000 = \$820,000. That cost is allocated between land and building in proportion to their fair market values. The building is 80% of the \$1,000,000 appraised total, so its basis is \$820,000 × 80% = \$656,000, and the land's is \$164,000. The seller's basis does not affect the buyer's cost.

```drawing
id: FIG-REG-00280
# The whole cost is split, not only the cash
text: Bars to compare. What Bear pays: $820,000: $500,000 (cash), $300,000 (mortgage assumed) and $20,000 (fees). Split by the appraised values: $164,000 (land, 20%) and $656,000 (building, 80%).
stack max=820000 What Bear pays: $820,000
- gray 500000 $500,000 ;; Cash
- dark 300000 $300,000 ;; Mortgage assumed
- gray 20000 $20,000 ;; Fees
stack max=820000 Split by the appraised values
- gray 164000 $164,000 ;; Land, 20%
- green 656000 __$656,000__ ;; Building, 80%
```

</MultipleChoice>

### Adjusted Basis {/* #adjusted-basis */}

Over time, basis changes. Capital improvements increase it, and depreciation, amortization, casualty losses, and Section 179 expensing decrease it:

$$\text{Adjusted Basis} = \text{Cost} + \text{Capital Improvements} - \text{Depreciation and Other Recoveries}$$

> **Example:** Bear Co. buys a delivery truck for \$48,000 and pays \$2,000 of sales tax and delivery charges. Its cost basis is \$50,000. Bear Co. elects out of bonus depreciation and depreciates the truck as 5-year MACRS property. After two years it has claimed \$26,000 of depreciation (20% + 32% of \$50,000), so its adjusted basis is \$50,000 - \$26,000 = **\$24,000**.

<MultipleChoice id="MCQ-REG-00265">

In January 2025, Bear Co. bought a machine for \$60,000, paying \$4,000 of sales tax and \$6,000 for delivery and installation. It elected to expense \$20,000 of the cost under Section 179 and elected out of bonus depreciation. It claimed MACRS depreciation of \$7,145 for 2025 and \$12,245 for 2026. During 2026, Bear also paid \$3,000 for routine maintenance on the machine. What is Bear's adjusted basis in the machine at December 31, 2026?

- [o] \$30,610
  > Cost is \$60,000 + \$4,000 + \$6,000 = \$70,000. Subtracting the \$20,000 Section 179 deduction and \$19,390 of MACRS depreciation leaves \$30,610.
- \$33,610
  > This adds the \$3,000 of routine maintenance to basis. Maintenance that keeps property in its ordinary operating condition is deducted, not capitalized.
- \$42,855
  > This subtracts only the 2025 depreciation, which gives the adjusted basis at the start of 2026. The \$12,245 claimed for 2026 also reduces basis.
- \$50,610
  > This leaves out the Section 179 deduction. Expensing part of the cost under Section 179 is a recovery of that cost, so it reduces basis just as depreciation does.

Cost basis includes the purchase price plus sales tax, delivery, and installation: \$70,000. Adjusted basis is cost plus capital improvements minus depreciation and other recoveries, including Section 179 expensing: \$70,000 - \$20,000 - \$7,145 - \$12,245 = \$30,610. The \$3,000 of routine maintenance is deducted as a repair and does not change basis.

```drawing
id: FIG-REG-00281
# Every deduction uses up a piece of the cost
text: A running total: Cost, tax, and setup, $70,000; Section 179, minus $20,000; 2025, minus $7,145; 2026, minus $12,245; basis, $30,610. The $3,000 of maintenance is deducted and never enters basis.
bridge h=360 $
- (start) Cost, tax, // and setup | 70000
- Section 179 | -20000
- 2025 | -7145
- 2026 | -12245
- (total) Basis | 30610
small The $3,000 of maintenance is deducted and never enters basis.
[phone]
table | Amount
- Cost, tax, and setup | $70,000
- Section 179 | (20,000)
- 2025 | (7,145)
- 2026 | (12,245)
- (total) Basis | $30,610
small The $3,000 of maintenance is deducted and never enters basis.
```

</MultipleChoice>

### Holding Period {/* #holding-period */}

For purchased property, the holding period starts the **day after** the acquisition date and includes the day of sale. If Jamie buys stock on March 1, her holding period begins on March 2. The holding period decides whether a later gain or loss is short-term or long-term, as explained in [Gains and Losses](./gains-and-losses.md#holding-period).

### Digital Assets {/* #digital-assets */}

<Picture name="digital-asset-wallets" />

The same property basis framework applies to **digital assets**, including cryptocurrency, stablecoins, and NFTs. When a taxpayer buys a digital asset, its cost basis is the amount paid in U.S. dollars plus acquisition fees and commissions. Starting January 1, 2025, basis is tracked **wallet by wallet** (or account by account) rather than pooled across all holdings. When units in a wallet or account were acquired at different prices, the taxpayer may use **specific identification** only if the specific units are identified contemporaneously at or before the time of the sale; otherwise, the default method is **FIFO** (first in, first out) within that specific wallet or account. Custodial brokers report digital asset sales on **Form 1099-DA**, showing gross proceeds starting with 2025 sales and also showing cost basis starting in 2026 for covered assets acquired in that account on or after January 1, 2026. Taxpayers must still track basis and report all taxable dispositions on **Form 8949** and **Schedule D** even when no Form 1099-DA is issued.

How basis and holding period are determined for digital assets acquired without a purchase follows the same principles as other investment property:

- **Payment for services, mining rewards, staking rewards, and hard-fork airdrops:** Treated as **ordinary income** equal to the asset's fair market value on the date the taxpayer receives dominion and control (the ability to transfer, sell, or otherwise dispose of the units). That fair market value included in income becomes the initial cost basis.
- **Gifted digital assets:** Follow the same carryover basis and **dual-basis rule** as gifted stock. If FMV on the date of the gift equals or exceeds the donor's adjusted basis, the recipient takes the donor's basis (plus any gift tax attributable to appreciation). If FMV is below the donor's basis, the gain basis is the donor's basis, the loss basis is FMV on the gift date, and a sale between those two amounts produces no gain or loss.
- **Inherited digital assets:** Follow the same **FMV at date of death** rule as inherited stock, so basis steps up (or steps down) to fair market value at death (or the alternate valuation date, if validly elected).
- **Holding period:** For purchased units, the holding period begins the day after purchase; for mined, staked, airdropped, or earned units, it begins the day after dominion and control begins. For gifted digital assets, the donor's holding period tacks on when carryover basis applies, while for a loss computed with the gift-date FMV it starts the day after the gift. Inherited digital assets are automatically **long-term**, regardless of how long the decedent or heir held them.

> **Example:** Priya buys 2 units of a cryptocurrency in her exchange account for \$30,000, paying a \$150 fee. Her basis is \$30,150, or \$15,075 per unit. If she later receives a third unit as a staking reward or hard-fork airdrop when it is worth \$16,000, she includes \$16,000 in ordinary income, takes a \$16,000 basis in that unit, and begins its holding period the next day.

<MultipleChoice id="MCQ-REG-00266">

In Account A, Priya holds 1 unit of a cryptocurrency she bought in 2023 for \$12,000. In Account B, at another exchange, she bought 1 unit in February 2026 for \$20,000 plus a \$100 fee and 1 unit in June 2026 for \$26,000. In November 2026, she sells 1 unit from Account B for \$28,000 without specifically identifying which one. What is Priya's gain on the sale?

- \$2,000
  > This treats the June unit, the most recent purchase, as sold: \$28,000 - \$26,000. Without specific identification, the unit held longest in the account is treated as sold first.
- [o] \$7,900
  > The February unit is the first in Account B, and its basis includes the fee: \$28,000 - (\$20,000 + \$100) = \$7,900.
- \$8,000
  > This leaves the \$100 fee out of basis: \$28,000 - \$20,000. Fees and commissions paid to acquire a digital asset are part of its cost.
- \$16,000
  > This treats the 2023 unit in Account A as sold first: \$28,000 - \$12,000. Since January 1, 2025, basis is tracked account by account, so only the units in Account B count.

Since January 1, 2025, a taxpayer tracks digital asset basis wallet by wallet or account by account. Without specific identification, the units held longest in the account the sale came from are treated as sold first. The unit sold from Account B is therefore the one bought in February 2026, with a basis of \$20,000 + \$100 = \$20,100, and Priya's gain is \$28,000 - \$20,100 = \$7,900, a short-term gain because she held the unit for less than a year. The unit in Account A keeps its \$12,000 basis for a later sale from that account.

```drawing
id: FIG-REG-00282
# The line forms inside Account B
text: A table. 2023, Account: A; Basis: $12,000. February 2026, Account: B; Basis: $20,100. June 2026, Account: B; Basis: 26,000. Sold for $28,000, so the gain is $7,900.
table Unit | Account | Basis
- 2023 | A | $12,000
- February 2026 | B | __$20,100__
- June 2026 | B | 26,000
small Sold for $28,000, so the gain is $7,900.
```

</MultipleChoice>

### Stock Dividends and Stock Splits {/* #stock-dividends-and-stock-splits */}

<Picture name="stock-lots-drawer" />

A **stock split** or a **nontaxable stock dividend** gives a shareholder more shares but no new investment, so it is not income and brings no new basis. Instead, the basis of the shares the shareholder already owned is spread over the old and new shares together:

- If the new shares are the **same class** as the old (common stock paid on common), divide the total basis by the total number of shares.
- If they are a **different class** (preferred stock paid on common), allocate the old basis between the two classes in proportion to their fair market values on the date of the distribution.

Either way, the holding period of the new shares includes the time the shareholder held the old ones. A stock dividend is taxable, with a basis equal to the fair market value included in income, only in special cases, such as when shareholders could have chosen cash instead.

<RealExample logos="nvidia" title="One share becomes ten, with the same total basis">

<Picture name="chip" />

NVIDIA's 10-for-1 split in June 2024 shows how little a split changes. Its shareholders received nine more shares for each one they owned, and the [form that NVIDIA filed with the IRS](https://s201.q4cdn.com/141608511/files/doc_downloads/form_8937/Form-8937-06-07-24-stock-split.pdf) says that "each shareholder's total basis and proportionate interest in the Company remained the same." Each share now has 10% of the old basis, so a share bought for \$500, for example, became ten shares with a basis of \$50 each.

</RealExample>

> **Example:** Jamie bought 100 shares of Polar Co. common stock for \$6,000, or \$60 a share. Polar declares a 20% stock dividend in common stock, and she receives 20 new shares. Her basis is still \$6,000, now spread over 120 shares, or \$50 a share. If she sells the 20 new shares a month later, her basis in them is \$1,000, and her gain or loss is long-term if she has held the original shares for more than a year.

> **Example:** Nora has 200 common shares of Polar Inc., which she bought in 2023 for \$30,000. In 2026, Polar distributes 100 preferred shares to her, and she could not have chosen cash instead. That day, her common shares are worth \$40,000 and the preferred shares \$10,000, \$50,000 in all.
>
> - **Common shares:** \$30,000 × 80% = **\$24,000** of basis.
> - **Preferred shares:** \$30,000 × 20% = **\$6,000** of basis, held since 2023.
> - **A sale of the common shares for \$41,000:** \$41,000 - \$24,000 = **\$17,000** of long-term gain. Using the old \$30,000 would understate it.

If Nora could have taken \$600 in cash but chose 10 shares worth \$600, she would have \$600 of income. Those shares would be a new purchase, in effect, with a basis of \$600 and a holding period that starts the next day.

<MultipleChoice id="MCQ-REG-00267">

In 2022, Morgan bought 300 shares of Grizzly Inc. common stock for \$36,000. In March 2026, Grizzly, which has no earnings and profits, distributes a nontaxable stock dividend of 1 preferred share for every 2 common shares, when the common stock is worth \$150 a share and the preferred stock \$100. In May 2026, when the common stock is worth \$160 a share, Morgan sells the 150 preferred shares for \$16,500. What is Morgan's gain on the sale?

- \$1,500
  > This uses the preferred stock's \$15,000 value on the distribution date as its basis, as for a taxable dividend. A nontaxable stock dividend takes part of the old basis instead.
- \$4,500
  > This spreads the \$36,000 over all 450 shares, \$80 a share. That works only when the new shares are the same class as the old; preferred stock gets a share of the basis based on fair market value.
- [o] \$7,500
  > The preferred stock was worth \$15,000 of the \$60,000 total, so it takes 25% of the \$36,000 basis, \$9,000, and \$16,500 - \$9,000 = \$7,500.
- \$16,500
  > This gives the preferred shares no basis. A nontaxable stock dividend is not income, but it takes over part of the basis of the shares it was paid on.

On the distribution date, the common stock was worth 300 × \$150 = \$45,000 and the preferred 150 × \$100 = \$15,000, \$60,000 in all. Morgan allocates his \$36,000 basis by those values: \$9,000 to the preferred and \$27,000 to the common. His gain on the preferred is \$16,500 - \$9,000 = \$7,500, and it is long-term, because the holding period of the preferred includes the time he has held the common since 2022. The common's value at the date of the sale does not matter. If Grizzly had earnings and profits, the preferred would be **Section 306 stock**, and part of what Morgan received for it could be taxed like a dividend instead of as a gain.

```drawing
id: FIG-REG-00283
# The old basis follows the new values
text: Bars to compare. Worth $60,000 on the day of the dividend: $45,000 (common, 75%) and $15,000 (preferred, 25%). Morgan's $36,000 basis, split the same way: $27,000 (common) and $9,000 (preferred). He sells the preferred for $16,500, a $7,500 gain.
stack max=60000 Worth $60,000 on the day of the dividend
- gray 45000 $45,000 ;; Common, 75%
- green 15000 $15,000 ;; Preferred, 25%
stack max=60000 Morgan's $36,000 basis, split the same way
- gray 27000 $27,000 ;; Common
- green 9000 $9,000 ;; Preferred
small He sells the preferred for $16,500, a $7,500 gain.
```

</MultipleChoice>

### Which Shares Were Sold {/* #which-shares-were-sold */}

Each purchase of a stock is a separate **lot**, with its own basis and its own holding period. When an investor sells only some of the shares, the lot they come from decides both the size of the gain and whether it is long-term.

- **First in, first out (FIFO)** is the default. If the investor says nothing, the oldest shares are treated as sold first.
- **Specific identification** lets the investor pick another lot, but only at the time of the sale: the investor tells the broker which shares to sell, and the broker confirms it in writing. When the tax return is prepared, it is too late to choose.
- An **average basis** is allowed only for shares of mutual funds and of certain dividend reinvestment plans, not for other shares of stock.

A **reinvested dividend** makes a new lot. The shareholder is taxed on the dividend as if it had been received in cash, and the same amount becomes the basis of the shares it buys. A shareholder who forgets that basis pays tax on the same dollars twice, once as a dividend and again as a gain.

> **Example:** Nora buys 100 shares of Grizzly Inc. for \$4,000 in February 2024 and 100 more for \$7,000 in August 2025. In December 2025, a \$1,200 dividend is reinvested in 20 shares. In March 2026, the stock splits 2-for-1, and in June 2026, she sells 200 shares for \$8,000.
>
> - **Her lots after the split:** 200 shares with a basis of \$4,000, 200 shares with a basis of \$7,000, and 40 shares with a basis of \$1,200. Each lot keeps its date.
> - **If she says nothing,** she has sold the first lot: \$8,000 - \$4,000 = **\$4,000** of long-term gain.
> - **If she identifies the second lot,** her gain is \$8,000 - \$7,000 = **\$1,000**, and it is short-term, because she has held those shares for only 10 months.

```drawing
id: FIG-REG-01401
# The same sale, two different gains
text: Two bars, each a sale of 200 shares for $8,000. If the oldest shares are sold first, the basis is $4,000 and the gain is $4,000, long-term. If Nora identifies the second lot, the basis is $7,000 and the gain is $1,000, short-term.
slide: reg/6.10/pick/3
stack max=8000 The oldest shares first: $8,000
- gray 4000 $4,000 ;; Basis
- green 4000 $4,000 ;; Long-term gain
stack max=8000 The second lot, by choice: $8,000
- gray 7000 $7,000 ;; Basis
- green 1000 $1,000 ;; Short-term gain
```

---

## Capitalize or Expense? {/* #capitalize-or-expense */}

A cost that creates or improves an asset is **capitalized**: added to basis and recovered through depreciation or amortization. A cost that only keeps property in its ordinary operating condition is **expensed**: deducted in the current year.

| Capitalize | Expense |
|---|---|
| Improvements that better, restore, or adapt property to a new use | Routine repairs and maintenance |
| Additions to property | Supplies used up during the year |
| A new roof, HVAC system, or structural change | Painting, patching, and cleaning |

The size of the bill does not settle the question. What counts is what the work did to the property. A new fan in an old heating system keeps it running and is deducted. A whole new system restores a major part of the building, and a larger one that also heats a new wing makes the building better, so both are capitalized.

<RealExample logos="fedex" title="A million-dollar visit to the engine shop">

<Picture name="cargo-plane" />

In 1993 and 1994, FedEx sent its jet engines to outside shops that took them apart, cleaned them, and replaced worn parts. For one of its larger engines, a visit cost about \$1.1 million on average. FedEx deducted the visits as repairs, and the IRS said that they had to be capitalized. FedEx paid \$70 million of tax and interest and sued for a refund. In 2003, [a federal court in Tennessee](https://hallapproved.com/tn/cases/federal/district/2003/2512802/) looked at the whole airplane rather than the engine alone. The visits did not materially add to its value or appreciably prolong its life, and "merely maintained" it in working order, so they were repairs. [The appeals court agreed](https://hallapproved.com/us/cases/ca6/2005/790717/) in 2005.

</RealExample>

<Picture name="repair-vs-roof-upgrade" />

Two simplifying rules let taxpayers deduct small items:

- **Materials and supplies** may be deducted if an item costs **\$200 or less** or has a useful life of **12 months or less**. Either test is enough. A \$160 ladder that lasts 10 years qualifies, and so do \$340 conveyor belts that wear out in 9 months. Most supplies are deducted in the year they are used.
- Under the **de minimis safe harbor**, an annual election, a taxpayer may deduct items costing up to **\$5,000** per item or invoice if it has an **applicable financial statement** (such as audited financial statements), or up to **\$2,500** if it does not. The taxpayer must also expense these items on its books. A taxpayer with an applicable financial statement must have a written accounting policy to that effect at the start of the year. One without must also have the policy in place by then, but it need not be in writing.

> **Example:** Polar Co. has audited financial statements and buys 20 laptops at \$2,400 each. Each laptop costs less than \$5,000, so Polar Co. may elect to deduct the full \$48,000 under the de minimis safe harbor instead of depreciating the laptops.

The limit is a ceiling, not an allowance. An item that costs more than the limit does not qualify at all: the taxpayer cannot deduct the first \$2,500 (or \$5,000) of it and capitalize the rest.

<MultipleChoice id="MCQ-REG-00268">

Panda Industries does not have an applicable financial statement. It elects the de minimis safe harbor for the current year and has accounting procedures under which it expenses such items on its books. During the year, it buys 10 printers at \$2,300 each and 4 laptops at \$3,200 each, each priced separately on the invoices. All of the items will last more than 12 months. What amount must Panda capitalize?

- \$0
  > This applies the \$5,000 limit, which is available only to a taxpayer with an applicable financial statement. Without one, Panda's limit is \$2,500.
- \$2,800
  > This capitalizes only the \$700 by which each laptop exceeds \$2,500. An item over the limit does not qualify for the safe harbor at all.
- [o] \$12,800
  > The printers, at \$2,300 each, fall under the \$2,500 limit and are deducted. The laptops, at \$3,200 each, exceed it, so all 4 × \$3,200 is capitalized.
- \$35,800
  > This capitalizes everything, as if the safe harbor required an applicable financial statement. A taxpayer without one may still use it, with a \$2,500 limit.

A taxpayer without an applicable financial statement may elect the de minimis safe harbor for items costing up to \$2,500 per item or invoice, if it also expenses them on its books. The printers qualify, so Panda deducts 10 × \$2,300 = \$23,000. Each laptop costs more than \$2,500, so none of a laptop's cost qualifies, and Panda capitalizes 4 × \$3,200 = \$12,800 and depreciates it. With an applicable financial statement, the \$5,000 limit would have covered both.

```drawing
id: FIG-REG-00284
# The limit is for each item, not for the order
text: Bars to compare. A printer: $2,300: deducted and $2,500. A laptop: $3,200: all of it capitalized.
stack max=3200 A printer
- gray 2300 $2,300: deducted
- (mark) 2500 $2,500
stack max=3200 A laptop
- green 3200 $3,200: all of it capitalized
- (mark) 2500
```

</MultipleChoice>

---

## Gifted Property {/* #gifted-property */}

Property received as a gift generally keeps the donor's basis, but a special rule prevents a donor from passing a built-in **loss** to the donee.

### When FMV Is at Least the Donor's Basis {/* #when-fmv-is-at-least-the-donors-basis */}

<Picture name="gift" />

If the property's **fair market value (FMV)** at the date of the gift equals or exceeds the donor's adjusted basis, the donee simply takes the **donor's adjusted basis** (a **carryover basis**). The donor's holding period **tacks on** to the donee's. If the donor paid gift tax, the donee's basis is increased by the part of the gift tax attributable to the property's appreciation while the donor held it:

$$\text{Basis Increase} = \text{Gift Tax Paid} \times \frac{\text{FMV} - \text{Donor's Basis}}{\text{Taxable Gift}}$$

The taxable gift is the FMV minus the annual exclusion. For example, a donor gives land with a basis of \$40,000 and an FMV of \$100,000. Assume the taxable gift is \$80,000 and the donor pays \$16,000 of gift tax. The increase is \$16,000 × \$60,000 ÷ \$80,000 = \$12,000, so the donee's basis is \$40,000 + \$12,000 = **\$52,000**.

```drawing
id: FIG-REG-00091
# Only the tax on the growth is added
text: Two bars. Of the $80,000 taxable gift, $60,000 is growth while the donor owned the land, and $20,000 is the rest. The $16,000 of gift tax is split the same way: $12,000 is added to the donee's basis, and $4,000 is not.
slide: reg/6.2/tax/3
stack max=80000 The taxable gift: $80,000
- green 60000 $60,000 ;; Growth while the donor owned it
- gray 20000 $20,000 ;; The rest
stack max=16000 The gift tax: $16,000
- green 12000 $12,000 ;; Added to the donee's basis
- gray 4000 $4,000 ;; Not added
```

<MultipleChoice id="MCQ-REG-00269">

In 2026, Taylor's father gave her land with an adjusted basis of \$60,000 and a fair market value of \$160,000. After the \$19,000 annual exclusion, the taxable gift was \$141,000, and her father paid \$56,400 of gift tax on it. In 2027, Taylor sells the land to an unrelated buyer for \$150,000. What is Taylor's recognized gain or loss on the sale?

- (\$10,000)
  > This uses the \$160,000 value at the gift date as basis (\$150,000 - \$160,000), as for inherited property. A gift worth more than the donor's basis keeps the donor's basis, adjusted for gift tax.
- \$33,600
  > This adds all \$56,400 of gift tax to basis, for \$116,400. Only the part of the tax attributable to the appreciation is added: \$56,400 × \$100,000 ÷ \$141,000 = \$40,000.
- [o] \$50,000
  > Taylor's basis is the father's \$60,000 plus \$40,000 of gift tax attributable to the appreciation, or \$100,000, and \$150,000 - \$100,000 = \$50,000.
- \$90,000
  > This uses the father's \$60,000 basis without the gift tax adjustment: \$150,000 - \$60,000. When the donor pays gift tax, the part attributable to the appreciation increases the donee's basis.

The land was worth more than the father's basis at the date of the gift, so Taylor takes his \$60,000 basis, increased by the gift tax attributable to the appreciation. The appreciation was \$160,000 - \$60,000 = \$100,000, and the taxable gift was \$141,000, so the increase is \$56,400 × \$100,000 ÷ \$141,000 = \$40,000. Her basis is \$100,000, and her gain is \$150,000 - \$100,000 = \$50,000. Because she uses the donor's basis, his holding period tacks on to hers.

```drawing
id: FIG-REG-00285
# Taylor's price, in three layers
text: A bar. The sale for $150,000: $60,000 (her father's basis), $40,000 (gift tax on the growth) and $50,000 (her gain). $56,400 × $100,000 ÷ $141,000 = $40,000.
stack max=150000 The sale for $150,000
- gray 60000 $60,000 ;; Her father's basis
- dark 40000 $40,000 ;; Gift tax on the growth
- green 50000 __$50,000__ ;; Her gain
small $56,400 × $100,000 ÷ $141,000 = $40,000
```

</MultipleChoice>

### When FMV Is Below the Donor's Basis: The Dual Basis Rule {/* #when-fmv-is-below-the-donors-basis-the-dual-basis-rule */}

If the FMV at the date of the gift is **less than** the donor's adjusted basis, the donee's basis depends on the price at which the donee later sells:

| Donee Sells For | Basis Used | Result |
|---|---|---|
| **More than** the donor's basis | Donor's basis | Gain |
| **Less than** FMV at the date of the gift | FMV at the date of the gift | Loss |
| **Between** FMV and the donor's basis | Neither | No gain and no loss |

> **Example:** Sarah receives stock from her uncle. His adjusted basis was \$10,000, and the FMV on the date of the gift was \$7,000.
>
> - If Sarah sells for \$12,000, she uses the donor's basis: \$12,000 - \$10,000 = **\$2,000 gain**.
> - If Sarah sells for \$5,000, she uses the FMV at the gift date: \$5,000 - \$7,000 = **\$2,000 loss**.
> - If Sarah sells for \$8,500, the price falls between \$7,000 and \$10,000, so there is **no gain or loss**.

```drawing
id: FIG-REG-00092
# Sarah's price decides which basis she uses
text: A line of prices in three zones. Below $7,000, the value at the gift, Sarah has a loss: at $5,000, a loss of $2,000. Between $7,000 and $10,000, she has no gain or loss, as at $8,500. Above $10,000, her uncle's basis, she has a gain: at $12,000, a gain of $2,000.
slide: reg/6.2/sales
svg h=520
<g><text x="270" y="36" text-anchor="middle" font-weight="500">$5,000</text></g><pointer from="270 62" to="270 128" class="dark" bend="0" />
<g><text x="840" y="36" text-anchor="middle" font-weight="500">$8,500</text></g><pointer from="840 62" to="840 128" class="gray" bend="0" />
<g><text x="1410" y="36" text-anchor="middle" font-weight="500">$12,000</text></g><pointer from="1410 62" to="1410 128" class="green" bend="0" />
<bar x="0" y="150" width="540" class="dark" /><bar x="594" y="150" width="492" class="hatch" /><bar x="1140" y="150" width="540" class="green" />
<g><text x="567" y="282" text-anchor="middle" font-weight="500">$7,000</text><text class="ax" x="567" y="334" text-anchor="middle">Value at the gift</text></g>
<g><text x="1113" y="282" text-anchor="middle" font-weight="500">$10,000</text><text class="ax" x="1113" y="334" text-anchor="middle">Her uncle's basis</text></g>
<g><text x="0" y="450" font-weight="500">A $2,000 loss</text><text class="ax" x="0" y="502">$5,000 - $7,000</text></g>
<g><text x="594" y="450" font-weight="500">No gain, no loss</text></g>
<g><text x="1140" y="450" font-weight="500">A $2,000 gain</text><text class="ax" x="1140" y="502">$12,000 - $10,000</text></g>
[phone]
svg w=820 h=460
<g><text x="120" y="36" text-anchor="middle" font-weight="500">$5,000</text></g><pointer from="120 62" to="120 128" class="dark" bend="0" />
<g><text x="410" y="36" text-anchor="middle" font-weight="500">$8,500</text></g><pointer from="410 62" to="410 128" class="gray" bend="0" />
<g><text x="700" y="36" text-anchor="middle" font-weight="500">$12,000</text></g><pointer from="700 62" to="700 128" class="green" bend="0" />
<bar x="0" y="150" width="240" class="dark" /><bar x="290" y="150" width="240" class="hatch" /><bar x="580" y="150" width="240" class="green" />
<g><text x="265" y="282" text-anchor="middle" font-weight="500">$7,000</text><text class="ax" x="265" y="330" text-anchor="middle">Value at the gift</text></g>
<g><text x="555" y="282" text-anchor="middle" font-weight="500">$10,000</text><text class="ax" x="555" y="330" text-anchor="middle">Uncle's basis</text></g>
<g><text x="0" y="440" font-weight="500">$2,000 loss</text></g>
<g><text x="410" y="440" text-anchor="middle" font-weight="500">Nothing</text></g>
<g><text x="820" y="440" text-anchor="end" font-weight="500">$2,000 gain</text></g>
```

The holding period follows the basis used. When the donor's basis is used, the donor's holding period tacks on. When the FMV at the gift date is used to compute a loss, the holding period starts the day after the gift.

Tacking does not make every gain long-term. If the donor held the stock for 5 months and the donee for 4, the two add up to 9 months, and the gain is short-term.

<RealExample logos="peloton" title="One share, two basis numbers">

<Picture name="exercise-bike" />

Peloton first sold its stock to the public in September 2019 [for \$29.00 a share](https://www.sec.gov/Archives/edgar/data/1639825/000119312519255124/d738839d424b4.htm). On July 1, 2022, a share [closed at \$9.13](https://www.sec.gov/Archives/edgar/data/1639825/000163982524000010/pton-20231231.htm). Suppose an aunt bought a share at the first price and gave it to her nephew on that July day. He would have a gain only above \$29.00 and a loss only below \$9.13. At any price in between, he would report nothing, and no one would ever deduct the \$19.87 that the share lost while his aunt owned it.

</RealExample>

<MultipleChoice id="MCQ-REG-00270">

Marcus received shares of Polar Co. stock as a gift from his father. His father's adjusted basis in the shares was \$25,000, and their fair market value on the date of the gift was \$18,000. No gift tax was paid. Two years later, Marcus sold the shares to an unrelated buyer for \$14,000. What amount of loss does Marcus recognize on the sale?

- \$0
  > The no-gain, no-loss result applies only when the price falls between the fair market value at the gift date and the donor's basis. Marcus sold for less than both.
- [o] \$4,000
  > Because the shares were worth less than the donor's basis at the gift date and Marcus sold at a loss, his basis is the \$18,000 fair market value: \$14,000 - \$18,000.
- \$7,000
  > This is the decline in value while his father held the shares (\$25,000 - \$18,000). The dual basis rule keeps that loss from passing to the donee at all.
- \$11,000
  > This uses the donor's \$25,000 basis. For a loss on gifted property worth less than the donor's basis at the gift date, the basis is that lower fair market value.

When gifted property is worth less than the donor's basis at the date of the gift, the donee's basis depends on the sale price. A sale below the fair market value at the gift date uses that value as basis, so Marcus recognizes a loss of \$18,000 - \$14,000 = \$4,000. Because the loss is computed with the gift-date value, his holding period starts the day after the gift; he held the shares two years, so the loss is long-term.

```drawing
id: FIG-REG-00286
# Only the fall after the gift counts
text: A timeline. $14,000: Marcus's price. $18,000: Value at the gift. $25,000: His father's basis. A period: $4,000 loss. A period: Lost before the gift: never deducted.
timeline 13..26 pad=40
- 14 $14,000 ;; Marcus's price
- 18 $18,000 ;; Value at the gift
- 25 $25,000 ;; His father's basis
- span green 14..18 $4,000 loss
- span gray 18..25 Lost before the gift: never deducted
```

</MultipleChoice>

### Transfers Between Spouses {/* #transfers-between-spouses */}

<Picture name="spouse-sale" />

Property transferred to a spouse, or to a former spouse as part of a divorce, follows its own rule. The transferor recognizes **no gain or loss**, even if the spouse pays for the property, and the spouse takes the transferor's **adjusted basis** in every case. Unlike an ordinary gift, there is no dual basis rule: when the property is worth less than its basis, the built-in loss carries over to the spouse, who can deduct it on a later sale to someone else. The transferor's holding period tacks on.

> **Example:** Ben owns stock with an adjusted basis of \$50,000 and a fair market value of \$35,000. He sells it to his wife for \$35,000. Ben recognizes no loss, and his wife's basis is \$50,000. If she later sells the stock to an unrelated buyer for \$32,000, she recognizes an \$18,000 loss. Had Ben given the stock to his son instead, the son's basis for a loss would be the \$35,000 fair market value.

Because the basis carries over, two assets of equal value are not always an equal share of a divorce settlement. A former spouse who receives \$100,000 in cash owes no tax on it. One who receives stock worth \$100,000 with a basis of \$20,000 also receives the \$80,000 of gain that comes with it.

<MultipleChoice id="MCQ-REG-00271">

Kim owns land held as an investment with an adjusted basis of \$120,000. Under the terms of her 2026 divorce, she transfers the land to her former husband when it is worth \$90,000. In 2027, he sells the land to an unrelated buyer for \$85,000. What are Kim's recognized loss on the transfer and her former husband's recognized loss on the sale, respectively?

- \$0; \$5,000
  > This applies the dual basis rule for gifts, giving the former husband a \$90,000 basis for a loss. A transfer to a former spouse as part of a divorce carries over the transferor's basis even when the property is worth less.
- [o] \$0; \$35,000
  > Kim recognizes nothing on the transfer, and her former husband takes her \$120,000 basis, so his sale for \$85,000 produces a \$35,000 loss.
- \$30,000; \$5,000
  > This treats the transfer as a taxable sale at the \$90,000 value. Transfers between spouses, and to a former spouse as part of a divorce, produce no gain or loss.
- \$30,000; \$35,000
  > This deducts the \$30,000 decline twice: once by Kim on the transfer and again by her former husband through her carried-over basis. Kim recognizes no loss, so the whole decline stays in the basis that carries over.

A transfer of property to a spouse, or to a former spouse as part of a divorce, is treated as a gift for income tax purposes: the transferor recognizes no gain or loss, and the recipient takes the transferor's adjusted basis. The dual basis rule for ordinary gifts does not apply, so the built-in loss carries over. Kim recognizes nothing, her former husband's basis is \$120,000, and his sale for \$85,000 produces a \$35,000 loss, a capital loss because he holds the land as an investment.

```drawing
id: FIG-REG-00287
# The loss moves to him along with her basis
text: Bars to compare. The divorce in 2026: Kim recognizes nothing: $90,000 (value). His sale in 2027: he takes her $120,000 basis: $85,000 (price) and $35,000 (his loss).
stack max=120000 The divorce in 2026: Kim recognizes nothing
- gray 90000 $90,000 ;; Value
- (hatch) 30000
stack max=120000 His sale in 2027: he takes her $120,000 basis
- gray 85000 $85,000 ;; Price
- green 35000 __$35,000__ ;; His loss
```

</MultipleChoice>

---

## Inherited Property {/* #inherited-property */}

### Basis Is FMV at Death {/* #basis-is-fmv-at-death */}

<Picture name="estate" />

The basis of property acquired from a decedent is generally its **FMV at the date of death**. This differs sharply from the carryover rule for gifts.

- **Step-up:** if the decedent bought property for \$10,000 and it was worth \$50,000 at death, the heir's basis is \$50,000. The \$40,000 of appreciation is never taxed as income.
- **Step-down:** if the property was worth only \$8,000 at death, the heir's basis is \$8,000. The \$2,000 decline is never deductible by anyone.

Take the property in the first case, bought for \$10,000 and worth \$50,000 when the owner dies. If the heir then sells it for \$55,000, the gain is \$5,000. If the owner had given it away while alive instead, the donee would have kept the \$10,000 basis, and the same sale would produce a gain of \$45,000.

```drawing
id: FIG-REG-00093
# The same property, inherited or given
text: Two bars, each a sale for $55,000. An heir's basis is $50,000, so the gain is $5,000. A donee's basis is the $10,000 that the owner paid, so the gain is $45,000.
slide: reg/6.3/step/3
stack max=55000 Inherited, and sold for $55,000
- gray 50000 $50,000 ;; Basis: value at death
- green 5000 $5,000 ;; Gain
stack max=55000 Received as a gift, and sold for $55,000
- gray 10000 $10,000 ;; Owner's basis
- green 45000 $45,000 ;; Gain
```

<RealExample logos="apple" title="Apple shares held since 1980">

After a few decades, the untaxed gain can be very large. Apple first sold its stock to the public on December 12, 1980, for \$22.00 a share, and after [five splits](https://investor.apple.com/faq/default.aspx), one of those shares had become 224 by 2026. Say that somebody bought 100 shares that day for \$2,200 and never sold. In September 2026, [Apple paid about \$330 a share](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm) for its own stock, and at that price, the 22,400 shares were worth about \$7.4 million. A sale then would have made nearly all of that a taxable gain. Had the owner died then instead, an heir would have started with a basis of about \$7.4 million, and the gain up to that day would never be taxed as income.

</RealExample>

<MultipleChoice id="MCQ-REG-00272">

Jordan's mother bought land as an investment for \$400,000. When she died in 2026, the land was worth \$250,000, and the executor did not elect the alternate valuation date. Jordan inherited the land and sold it two months later to an unrelated buyer for \$250,000. How is the \$150,000 decline in the land's value treated for income tax purposes?

- [o] No one may deduct it, because Jordan's basis is the \$250,000 value at death.
  > Inherited property takes a basis equal to its value at death, so the basis steps down to \$250,000, and a sale at that price produces no loss.
- Jordan deducts it as a long-term capital loss in the year he sells the land.
  > This uses his mother's \$400,000 cost as Jordan's basis, the carryover rule for gifts. An heir's basis is the value at the date of death.
- Jordan may deduct it only if the executor elects the alternate valuation date.
  > The alternate valuation date can lower the estate's value, its estate tax, and the heir's basis, but it never turns a decline in value into an income tax deduction.
- His mother's final return deducts it as a capital loss in the year of her death.
  > Death is not a sale or exchange, so the decline is not a realized loss on the decedent's final return. It disappears when the basis steps down.

Property acquired from a decedent takes a basis equal to its fair market value at the date of death. The rule works in both directions: appreciation escapes income tax through the step-up, and a decline in value disappears through the step-down. Jordan's basis is \$250,000, so his sale at that price produces no gain or loss, and the \$150,000 decline is never deductible by his mother, her estate, or Jordan. Had his mother sold the land before she died, she would have had a capital loss.

</MultipleChoice>

### Alternate Valuation Date {/* #alternative-valuation-date */}

<Picture name="weigh-dates" />

The executor may elect the **alternate valuation date** for the estate, but only if the election reduces **both** the value of the gross estate **and** the estate tax. The election applies to all of the estate's property. Each asset is then valued at the earlier of **6 months after death** or the date it is distributed or sold.

> **Example:** An asset is worth \$100,000 at the date of death and \$90,000 six months later, and it is still in the estate. If the executor validly elects the alternate valuation date, the heir's basis is **\$90,000**.

The second condition rules out most estates. An estate that owes no estate tax has none to reduce, so its executor cannot make the election. In 2026, the first \$15 million is not taxed, and neither is property left to a surviving spouse who is a U.S. citizen. If land worth \$420,000 at Arthur's death passes to his wife, Claire, and falls to \$380,000 six months later, her basis is still \$420,000.

> **Example:** Otto dies on January 10, 2026, and leaves \$20 million of property to his daughter, Greta. The estate's tax is 40% of everything above \$15 million.
>
> | Property | At death | With the election | Why |
> |---|---:|---:|---|
> | Kodiak stock | \$9,000,000 | \$8,500,000 | Value after 6 months |
> | Polar stock | 6,000,000 | 5,400,000 | Value in May, when Greta received it |
> | Land | 4,600,000 | 4,500,000 | Price in March, when the estate sold it |
> | IRA | 400,000 | 400,000 | No change |
> | **Total** | **\$20,000,000** | **\$18,800,000** | |
>
> - **Tax without the election:** (\$20,000,000 - \$15,000,000) × 40% = \$2,000,000.
> - **Tax with it:** (\$18,800,000 - \$15,000,000) × 40% = \$1,520,000.
> - **Both amounts fall,** so the executor may elect, and the estate saves **\$480,000**.

The saving has a price. Greta's basis in the stock is lower too, so she will have a larger gain when she sells it. The executor cannot avoid that by choosing the later date for only some of the property, and once made, the election cannot be undone.

<MultipleChoice id="MCQ-REG-00273">

When Jamie's aunt died, she owned stock she had bought for \$40,000. The stock was worth \$100,000 at her death. The executor distributed the stock to Jamie 4 months after the date of death, when it was worth \$92,000. Six months after the date of death, it was worth \$85,000. The executor validly elected the alternate valuation date for the estate. What is Jamie's basis in the stock?

- \$40,000
  > This is the aunt's cost, the carryover basis that applies to gifts. Property acquired from a decedent takes a basis equal to its value for estate tax purposes.
- \$85,000
  > This is the value 6 months after death. That date applies only to property the estate still holds then; this stock was distributed earlier.
- [o] \$92,000
  > With the alternate valuation date elected, property distributed within 6 months after death is valued on the date of distribution.
- \$100,000
  > This is the value at the date of death, which would be Jamie's basis without the election. The executor elected the alternate valuation date.

Inherited property generally takes a basis equal to its fair market value at the date of death. When the executor elects the alternate valuation date, every asset in the estate is valued instead at the earlier of 6 months after death or the date it is distributed or sold. Jamie received the stock 4 months after death, when it was worth \$92,000, so that is her basis. The aunt's \$40,000 cost does not matter, and Jamie's holding period is long-term.

```drawing
id: FIG-REG-00289
# The stock is valued on the day Jamie receives it
text: A timeline. The death: $100,000. Month 4: Distributed at $92,000. Month 6: $85,000, too late.
timeline 0..6
- 0 w=420 The death ;; $100,000
- 4 w=420 __Month 4__ ;; Distributed at $92,000
- 6 w=420 Month 6 ;; $85,000, too late
```

</MultipleChoice>

### Holding Period {/* #holding-period-1 */}

Property acquired from a decedent is **always long-term**, however briefly the decedent or the heir held it.

### Income in Respect of a Decedent {/* #income-in-respect-of-a-decedent */}

The FMV rule does not apply to **income in respect of a decedent (IRD)**: amounts the decedent earned or was entitled to but had not yet included in income, such as traditional IRA and 401(k) balances, unpaid wages, and installment sale receivables. The heir takes the decedent's basis (often zero for pre-tax retirement accounts) and reports the income as it is received, with the same character it would have had for the decedent. If the IRD also bore estate tax, the heir may deduct the estate tax attributable to it.

> **Example:** Greta inherits two rights to income on which her father was never taxed.
>
> - **A traditional IRA worth \$400,000, with no basis.** She withdraws all of it, \$415,000 by then, and has **\$415,000** of ordinary income. The estate paid \$160,000 of tax on the IRA. She may take that as an itemized deduction, but it is separate: she does not report \$255,000 of income instead.
> - **An installment note from a sale of land, with a 60% gross profit percentage.** When a \$10,000 payment comes in, she reports **\$6,000** of capital gain, as he would have. The rest is a recovery of his basis.

| Feature | Gifted Property | Inherited Property |
|---|---|---|
| **Basis** | Donor's basis (carryover) | FMV at death (or alternate valuation date) |
| **Built-in loss** | Dual basis rule: FMV at gift date for losses | Lost permanently (step-down) |
| **Holding period** | Tacks on when the donor's basis is used | Always long-term |

:::caution[Common Pitfall]

Do not mix up the gift and inheritance rules. A **gift** carries over the donor's basis, subject to the dual basis rule for built-in losses. An **inheritance** gets a new basis equal to FMV at death. Exam questions often test the two side by side.

:::

<MultipleChoice id="MCQ-REG-00274">

When Lee died in 2026, his daughter inherited his home, worth \$450,000, and his traditional IRA, which held \$300,000, all from deductible contributions and earnings. The estate tax attributable to the IRA was \$120,000. In 2027, the daughter withdrew the entire IRA balance, by then \$310,000. What amount of the withdrawal must she include in gross income for 2027?

- \$0
  > This treats the withdrawal as an excluded inheritance. An IRA balance is income in respect of a decedent: income Lee earned but never paid tax on, which his daughter reports as she receives it.
- \$10,000
  > This gives the daughter a basis equal to the IRA's \$300,000 value at death. The fair market value rule does not apply to income in respect of a decedent; she takes Lee's zero basis.
- \$190,000
  > This subtracts the \$120,000 of estate tax attributable to the IRA. That estate tax is a separate deduction for the daughter; it does not reduce the amount she includes in gross income.
- [o] \$310,000
  > The daughter takes Lee's zero basis in the IRA, so the whole \$310,000 she withdraws is income, ordinary income as it would have been to Lee.

A traditional IRA is income in respect of a decedent, so the rule giving inherited property a basis equal to its value at death does not apply. The daughter takes Lee's basis, zero, and includes the full \$310,000 in gross income when she withdraws it, with the same ordinary character it would have had for Lee. Because the IRA also bore estate tax, she may deduct the \$120,000 of estate tax attributable to it, but that deduction does not reduce the amount included in gross income. The home, by contrast, takes a basis equal to its \$450,000 value at death.

</MultipleChoice>

### Property Owned Jointly by Spouses {/* #property-owned-jointly-by-spouses */}

<Picture name="inherited-house-stepup" />

When a married couple owns property as **joint tenants with right of survivorship** (or as tenants by the entirety), half of the property is included in the estate of the spouse who dies first, no matter which spouse paid for it. Only that half gets a new basis. The surviving spouse's basis is their own half of the original basis plus half of the fair market value at the date of death.

> **Example:** Robin and her husband, Sam, bought land as joint tenants for \$200,000. When Sam dies, the land is worth \$600,000. Robin's basis is \$100,000 (her half of the cost) + \$300,000 (half the value at death) = **\$400,000**.

**Community property** gets a better result. In the community property states, such as California, Texas, and Arizona, both halves of a couple's community property take a basis equal to the fair market value at the first spouse's death, as long as at least half of the property's value is included in that spouse's estate. If Robin and Sam's land had been community property, Robin's basis would be the full \$600,000.

When property has lost value, community property gives the lower basis. If the land had been worth only \$160,000 when Sam died, Robin's basis would be \$100,000 + \$80,000 = \$180,000 as a joint tenant, but \$160,000 for community property, because both halves step down.

```drawing
id: FIG-REG-00094
# One half steps up, or both
text: Three columns, each in two halves. The land cost $200,000, or $100,000 for each half. After Sam's death, when it is worth $600,000, joint owners have a basis of $400,000: Robin's half at $100,000 and Sam's half at $300,000. For community property, both halves are at $300,000, for $600,000.
slide: reg/6.3/pair/4
columns h=400 $ stacked
- (legend) gray Robin's half
- (legend) green Sam's half
- What they paid | 100000 | 100000
- Joint tenants | 100000 | 300000
- Community property | 300000 | 300000
```

<MultipleChoice id="MCQ-REG-00275">

In 2016, Chris and his wife, Pat, bought land as an investment for \$300,000 and took title as joint tenants with right of survivorship. Chris provided all of the purchase money. Pat died in 2026, when the land was worth \$500,000, and the executor did not elect the alternate valuation date. They did not live in a community property state. What is Chris's basis in the land after Pat's death?

- \$250,000
  > This counts only the half inherited from Pat, at its value at death. Chris also keeps his own half, with a basis of half the original cost.
- \$300,000
  > This keeps the original cost, as if nothing were included in Pat's estate because Chris paid for the land. For spouses who are joint tenants, half is included in the first spouse's estate whoever paid.
- [o] \$400,000
  > Chris keeps half of the original \$300,000 cost, \$150,000, and Pat's half takes its \$250,000 value at death.
- \$500,000
  > This steps up the whole property, the rule for community property. Joint tenancy between spouses steps up only the half included in the deceased spouse's estate.

When spouses own property as joint tenants with right of survivorship, half of its value is included in the estate of the first to die, whichever spouse paid for it, and only that half takes a basis equal to its value at death. Chris's basis is his half of the cost, \$150,000, plus half of the \$500,000 value at Pat's death, \$250,000, for \$400,000. Had the land been community property, both halves would have been stepped up to \$500,000.

```drawing
id: FIG-REG-00291
# Only Pat's half is valued again
text: Bars to compare. What they paid: $300,000: $150,000 (Chris's half) and $150,000 (Pat's half). Chris's basis after Pat's death: $400,000: $150,000 (his half, as before) and $250,000 (Pat's half, at its value).
stack max=500000 What they paid: $300,000
- gray 150000 $150,000 ;; Chris's half
- gray 150000 $150,000 ;; Pat's half
stack max=500000 Chris's basis after Pat's death: $400,000
- gray 150000 $150,000 ;; His half, as before
- green 250000 $250,000 ;; Pat's half, at its value
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00276">

Dana and her husband lived in Texas, a community property state, and owned shares of Kodiak Corp. stock as community property. They had bought the shares for \$80,000. Her husband died in 2026, when the shares were worth \$200,000, and left his half to Dana. The executor did not elect the alternate valuation date; six months after the death, the shares were worth \$190,000. What is Dana's basis in the shares?

- \$80,000
  > This keeps the original cost, the carryover rule for gifts. Property acquired from a decedent takes a basis equal to its value at death.
- \$140,000
  > This steps up only her husband's half, the rule for spouses who own property as joint tenants. Community property steps up both halves.
- \$190,000
  > This uses the value six months after death. That value applies only if the executor elects the alternate valuation date, and this executor did not.
- [o] \$200,000
  > Both halves of community property take a basis equal to their value at the first spouse's death, when at least half is included in that spouse's estate.

For community property, the surviving spouse's own half, as well as the half inherited from the deceased spouse, takes a basis equal to its fair market value at the date of death, provided at least half of the property's value is included in the deceased spouse's gross estate. Dana's husband's half was included in his estate, so both halves are stepped up, and Dana's basis is the full \$200,000 value at death. Without the election, the value six months later does not matter.

```drawing
id: FIG-REG-00292
# In a community property state, both halves step up
text: Columns. What they paid: $40,000 (Dana's half), $40,000 (Her husband's half). At his death: $100,000 (Dana's half), $100,000 (Her husband's half).
columns h=360 $ stacked
- (legend) gray Dana's half
- (legend) green Her husband's half
- What they paid | 40000 | 40000
- At his death | 100000 | 100000
```

</MultipleChoice>

### Joint Owners Who Are Not Married {/* #joint-owners-who-are-not-married */}

Counting half of the property, whoever paid for it, is a rule for married couples only. When the joint tenants are a brother and sister, a parent and child, or two friends, the estate of the first to die includes **all** of the property, except for the part that the survivor can show they paid for. So the survivor's new basis depends on who paid, and on the records that prove it.

> **Example:** Arthur and his sister, Claire, own land as joint tenants. It cost \$180,000, and it is worth \$420,000 when Arthur dies and it becomes hers alone.
>
> - **If Arthur paid for all of it,** all of it is in his estate, and Claire's basis is **\$420,000**.
> - **If Claire paid for all of it,** none of it is in his estate, and her basis is still her cost, **\$180,000**.
> - **If Arthur paid three quarters,** three quarters of the value is in his estate. Her basis is \$315,000 (¾ × \$420,000) + \$45,000 (¼ × \$180,000) = **\$360,000**.

If the two had been husband and wife, outside a community property state, her basis would be \$90,000 + \$210,000 = \$300,000 in all three cases.

```drawing
id: FIG-REG-01402
# Claire's basis depends on who paid
text: Three columns of Claire's basis after Arthur dies. If she paid for all of the land, $180,000. If he paid three quarters, $360,000. If he paid for all of it, $420,000.
slide: reg/6.11/friends/2
columns h=340 $
- She paid for all | 180000
- He paid three quarters | 360000
- green He paid for all | 420000
```

---

## Stock Acquired in a Wash Sale {/* #stock-acquired-in-a-wash-sale */}

<Picture name="revolving-door" />

A **wash sale** occurs when a taxpayer sells stock or securities at a loss and buys substantially identical stock or securities within 30 days before or after the sale. The loss is disallowed, but it is not lost: it is **added to the basis** of the replacement shares, and the holding period of the old shares **tacks on** to the new ones. The disallowance rule itself is covered in [Gains and Losses](./gains-and-losses.md#wash-sales).

$$\text{Basis of Replacement Shares} = \text{Cost of Replacement Shares} + \text{Disallowed Loss}$$

> **Example:** Sarah sells 100 shares of Grizzly Inc. for \$4,000. Her basis was \$7,000, so she has a \$3,000 loss. Fifteen days later she buys 100 shares of Grizzly Inc. for \$4,500. The loss is disallowed, and her basis in the new shares is \$4,500 + \$3,000 = **\$7,500**.

If the taxpayer buys back **fewer** shares than were sold, only the loss on the number of shares bought back is disallowed and added to their basis; the loss on the rest is recognized. The 61-day window also runs across year-end, so a sale in December and a purchase in January can be a wash sale. In addition, the rule looks across all of the taxpayer's accounts and reaches purchases made by the taxpayer's **spouse** or **IRA**: buying substantially identical stock through a spouse's account or an IRA within the 61-day window also triggers a wash sale.

If Sarah had bought back only 25 of her 100 shares, 25% of her \$3,000 loss, or \$750, would be disallowed and added to the basis of those 25 shares. She would deduct the other \$2,250 now.

<MultipleChoice id="MCQ-REG-00277">

On December 20, 2026, Sarah sells 100 shares of Polar Co. stock for \$4,000. She had bought them in 2024 for \$7,000. On January 8, 2027, she buys 60 shares of Polar Co. stock for \$2,700. She makes no other trades in Polar stock. What are Sarah's recognized loss for 2026 and her basis in the 60 new shares, respectively?

- \$0; \$5,700
  > This disallows the entire \$3,000 loss. Sarah replaced only 60 of the 100 shares, so only the loss on 60 shares is disallowed.
- [o] \$1,200; \$4,500
  > The loss is \$30 a share. The \$1,800 loss on the 60 shares replaced is disallowed and added to their \$2,700 cost; the \$1,200 loss on the other 40 shares is recognized.
- \$1,800; \$3,900
  > This reverses the two parts: it recognizes the loss on the 60 shares replaced and adds the loss on the 40 shares not replaced to basis.
- \$3,000; \$2,700
  > This treats the purchase as outside the wash sale rule because it falls in the next year. The rule looks at the 30 days after the sale, even across year-end.

Sarah's loss is \$7,000 - \$4,000 = \$3,000, or \$30 a share. Buying substantially identical stock within 30 days after the sale makes it a wash sale, even though the purchase falls in 2027. Because she bought back only 60 shares, the loss on 60 shares, \$1,800, is disallowed and added to the basis of the new shares, \$2,700 + \$1,800 = \$4,500. The loss on the other 40 shares, \$1,200, is recognized in 2026. Her holding period for the new shares includes the time she held the old ones.

```drawing
id: FIG-REG-00293
# Only the 60 shares she bought back are held up
text: Bars to compare. The $3,000 loss on 100 shares: $1,200 (40 shares: deducted) and $1,800 (60 shares: disallowed). Basis of the 60 new shares: $4,500: $2,700 (what she paid) and $1,800 (the loss, for later).
stack max=4500 The $3,000 loss on 100 shares
- green 1200 $1,200 ;; 40 shares: deducted
- dark 1800 $1,800 ;; 60 shares: disallowed
stack max=4500 Basis of the 60 new shares: $4,500
- gray 2700 $2,700 ;; What she paid
- dark 1800 $1,800 ;; The loss, for later
```

</MultipleChoice>

### Replacement Shares Bought in an IRA {/* #replacement-shares-bought-in-an-ira */}

<Picture name="ira-shares" />

The wash sale rule also reaches purchases made through the taxpayer's **individual retirement account**, as well as purchases made in a **spouse's** account. If an individual sells stock at a loss in a taxable account and, within 30 days before or after the sale, their traditional or Roth IRA buys substantially identical stock, the loss is disallowed just as if the individual had bought the shares directly.

But for an IRA purchase, the usual cure does not work. The IRS has ruled that a loss disallowed because of an IRA purchase is **not added** to the basis of the shares in the IRA or to the individual's basis in the IRA. Nothing carries the loss forward, so it is lost for good.

> **Example:** Jordan sells 200 shares of Kodiak Corp. stock in his brokerage account for \$9,000. His basis was \$15,000. Ten days later, his IRA buys 200 Kodiak shares for \$9,200. Jordan's \$6,000 loss is disallowed, and no one ever deducts it. Had he bought the shares in his brokerage account instead, his basis in them would have been \$9,200 + \$6,000 = \$15,200.

<MultipleChoice id="MCQ-REG-00278">

On November 3, 2026, Sarah sells 100 shares of Bear Co. stock from her taxable brokerage account at a \$4,000 loss. On November 20, 2026, her traditional IRA buys 100 shares of Bear Co. stock for \$6,200. Sarah's other capital gains for 2026 total \$15,000. How is the \$4,000 loss treated?

- [o] It is disallowed and lost permanently
  > The IRA's purchase of identical stock within 30 days makes the sale a wash sale, and a loss disallowed because of an IRA purchase is not added to any basis.
- It is disallowed and added to the basis of the IRA's shares
  > This is the usual wash sale result when the replacement shares are bought in a taxable account. When the IRA buys them, the disallowed loss does not increase any basis.
- It is deductible, because the IRA is a separate account
  > The wash sale rule looks at purchases by the taxpayer's IRA as well as by the taxpayer, so buying through the IRA does not avoid it.
- It is deductible, but only \$3,000 for 2026
  > The \$3,000 limit applies to a net capital loss left after netting, and Sarah's \$15,000 of other gains would absorb an allowable loss. This loss, though, is disallowed.

A sale of stock at a loss is a wash sale when substantially identical stock is bought within 30 days before or after the sale, and that includes a purchase by the seller's IRA. Normally a disallowed loss is added to the basis of the replacement shares, but when the IRA makes the purchase, the loss is not added to the basis of the IRA's shares or to Sarah's basis in the IRA. Sarah's \$4,000 loss is never deducted, and her other gains are taxed in full.

```drawing
id: FIG-REG-00294
# An IRA's purchase turns a delay into a loss for good
text: Questions in order. Was the same stock bought within 30 days? If no: The loss is deducted. Did an IRA buy it? If no: Added to the new shares' basis. At the end: Lost: it is added to no basis.
fork
- Was the same stock bought within 30 days? | No > The loss is deducted
- Did an IRA buy it? | No > Added to the new shares' basis
- (end) Lost: it is added to no basis
```

</MultipleChoice>

---

## Property Converted from Personal to Business Use {/* #property-converted-from-personal-to-business-use */}

<Picture name="rental" />

When a taxpayer converts personal-use property, such as a home, to business or rental use, the basis rules keep the taxpayer from deducting a decline in value that occurred during personal use. Only the building is depreciable; any land must be separated out.

**Basis for depreciation** is the **lesser of** the property's adjusted basis or its FMV on the date of conversion.

**Basis for a later sale** depends on the result:

| Purpose | Basis Used |
|---|---|
| **Computing a gain** | Adjusted basis at conversion, minus depreciation taken after conversion |
| **Computing a loss** | Lesser of adjusted basis or FMV at conversion, minus depreciation taken after conversion |

If the sale price falls between the two figures, there is no gain or loss.

> **Example:** Marcus bought a home for \$300,000 (all figures here are for the building only). He converts it to a rental when its FMV is \$250,000.
>
> - **Depreciation basis:** the lesser of \$300,000 or \$250,000, which is **\$250,000**. A rental home is 27.5-year residential rental property, so a full year's depreciation is \$250,000 ÷ 27.5 = \$9,091. If he converts it on July 1, the mid-month convention allows 5.5 months in the first year: \$9,091 × 5.5/12 = **\$4,167**.
> - If he later sells for \$350,000 after claiming \$30,000 of depreciation, his gain basis is \$300,000 - \$30,000 = \$270,000, and his gain is \$350,000 - \$270,000 = **\$80,000**.
> - If he instead sells for \$200,000, his loss basis is \$250,000 - \$30,000 = \$220,000, and his loss is \$200,000 - \$220,000 = **(\$20,000)**.
> - A sale for any price between \$220,000 and \$270,000 produces no gain or loss.

Two bases are needed because the building lost \$50,000 while it was Marcus's home, and that is a personal loss. With his gain basis of \$270,000, a sale for \$200,000 would look like a loss of \$70,000, but only \$20,000 of it came after he converted the home to a rental.

```drawing
id: FIG-REG-00095
# Only the rental's part of the loss counts
text: A bar of $70,000, the difference between Marcus's gain basis of $270,000 and his price of $200,000. He deducts the $20,000 lost while it was a rental. Nobody deducts the $50,000 lost while it was his home.
slide: reg/6.4/sell/4
stack max=70000 $270,000 - $200,000 = $70,000
- green 20000 $20,000 ;; Lost as a rental: deducted
- (hatch) 50000 $50,000 ;; Lost as his home: never deducted
```

<MultipleChoice id="MCQ-REG-00279">

In 2019, Jamie bought a home for \$360,000, of which \$60,000 was for the land. She lived in it until October 1, 2026, when she converted it to a rental. At that date, the home's fair market value was \$310,000, of which \$90,000 was for the land. She made no improvements. Computing depreciation directly rather than from the IRS tables, what is Jamie's 2026 depreciation deduction for the rental?

- [o] \$1,667
  > The building's basis for depreciation is the lesser of \$300,000 or \$220,000. Then \$220,000 ÷ 27.5 = \$8,000 a year, and 2.5 months gives \$8,000 × 2.5/12 = \$1,667.
- \$2,000
  > This takes all of October: \$8,000 × 3/12. Residential rental property uses the mid-month convention, so October counts as half a month.
- \$2,273
  > This depreciates the building's \$300,000 adjusted basis: \$300,000 ÷ 27.5 × 2.5/12. On conversion, the basis for depreciation is the lower fair market value of \$220,000.
- \$2,348
  > This depreciates the home's full \$310,000 value: \$310,000 ÷ 27.5 × 2.5/12. Land is never depreciable, so only the building's \$220,000 counts.

When personal-use property is converted to rental use, the basis for depreciation is the lesser of its adjusted basis or its fair market value at conversion, for the building alone. The building's adjusted basis is \$360,000 - \$60,000 = \$300,000, and its value is \$310,000 - \$90,000 = \$220,000, so Jamie depreciates \$220,000 over 27.5 years: \$8,000 a year. Under the mid-month convention, a rental placed in service in October gets half of October plus November and December, 2.5 months, or \$1,667.

```drawing
id: FIG-REG-00295
# The lower building amount is the one to depreciate
text: Bars to compare. Jamie's cost: $360,000: $300,000 (building) and $60,000 (land). Worth $310,000 at the conversion: $220,000 (building) and $90,000 (land). $220,000 ÷ 27.5 years = $8,000 a year, and 2.5 months of that is $1,667.
stack max=360000 Jamie's cost: $360,000
- gray 300000 $300,000 ;; Building
- (hatch) 60000 $60,000 ;; Land
stack max=360000 Worth $310,000 at the conversion
- green 220000 __$220,000__ ;; Building
- (hatch) 90000 $90,000 ;; Land
small $220,000 ÷ 27.5 years = $8,000 a year, and 2.5 months of that is $1,667.
```

</MultipleChoice>

---

## Intangible Assets {/* #intangible-assets */}

### Purchased Intangibles {/* #purchased-intangibles */}

A purchased intangible, such as a patent, trademark, customer list, or goodwill, has a basis equal to its **cost**. When intangibles are acquired as part of a business, the purchase price is allocated among the assets acquired, and the amount allocated to each intangible becomes its basis. Most intangibles acquired with a business are **Section 197 intangibles**, amortized over **15 years**, as described in [Cost Recovery](./cost-recovery-depreciation-and-amortization.md#amortization-of-intangibles).

#### Allocating the Price of a Business {/* #allocating-the-price-of-a-business */}

<Picture name="hugo-store" />

When a buyer pays one price for the assets of a business, the buyer and the seller must allocate it under the **residual method**. The price is assigned to the assets class by class, in a fixed order, and no asset receives more than its fair market value. Whatever is left after the first six classes goes to goodwill and going-concern value:

| Class | Assets |
|---|---|
| I | Cash and bank deposits |
| II | Actively traded securities, certificates of deposit, and foreign currency |
| III | Accounts receivable and similar debt instruments |
| IV | Inventory |
| V | All other assets, such as equipment, buildings, and land |
| VI | Section 197 intangibles other than goodwill and going-concern value, such as customer lists, trade names, and covenants not to compete |
| VII | Goodwill and going-concern value |

When the price exceeds the total value of the identifiable assets, each of them takes a basis equal to its fair market value, and goodwill absorbs the premium. Both the buyer and the seller report the allocation on Form 8594.

> **Example:** Polar Co. pays \$900,000 for the assets of a retail business. Their fair market values are cash \$20,000, receivables \$80,000, inventory \$150,000, equipment \$250,000, a customer list \$100,000, and a covenant not to compete \$50,000, a total of \$650,000. Each asset's basis is its fair market value, and goodwill takes the residual: \$900,000 - \$650,000 = **\$250,000**, amortized over 15 years.

```drawing
id: FIG-REG-00096
# Goodwill is what the other assets leave
text: From the $900,000 that Polar Co. paid, take $100,000 for cash and receivables, $150,000 for inventory, $250,000 for equipment, and $150,000 for the customer list and the covenant. The $250,000 left is goodwill.
slide: reg/6.5/left
bridge h=440 $
- (start) What Polar // paid | 900000
- Cash and // receivables | -100000
- Inventory | -150000
- Equipment | -250000
- List and // covenant | -150000
- (total) green Goodwill | 250000
[phone]
table | What Polar Co. paid
- The price | $900,000
- Cash and receivables | (100,000)
- Inventory | (150,000)
- Equipment | (250,000)
- List and covenant | (150,000)
- (total) Goodwill | $250,000
```

<RealExample logos="intuit, mailchimp" title="Goodwill that is deductible, and goodwill that is not">

<Picture name="envelope" />

Goodwill can be most of the price. When Intuit bought Mailchimp in 2021 for \$12.0 billion, \$8.1 billion of that was goodwill, and Intuit's [2022 annual report](https://investors.intuit.com/sec-filings/all-sec-filings/content/0000896878-22-000028/0000896878-22-000028.pdf) says that substantially all of it is deductible for income tax.

The same report says that the \$3.9 billion of goodwill from its 2020 purchase of Credit Karma is not deductible.

Whether a buyer can amortize goodwill for tax depends on how the deal is set up: in a purchase of a business's assets, like Polar's, the goodwill gets a basis of its own.

</RealExample>

<MultipleChoice id="MCQ-REG-00280">

Bear Co. pays \$1,200,000 for all of the assets of a competing bakery. At the purchase date, the assets' fair market values are:

| Asset | Fair Market Value |
|---|---:|
| Cash | \$30,000 |
| Accounts receivable | 70,000 |
| Inventory | 100,000 |
| Equipment (seller's adjusted basis \$280,000) | 400,000 |
| Trade name | 150,000 |
| Covenant not to compete | 100,000 |

What is Bear's basis in the goodwill it acquires?

- \$0
  > This allocates the price among the listed assets in proportion to their values, as for land and a building bought together. A business purchase uses the residual method, and goodwill takes what is left after each asset receives its fair market value.
- [o] \$350,000
  > The listed assets total \$850,000 at fair market value, and the \$350,000 left over is goodwill.
- \$470,000
  > This uses the seller's \$280,000 adjusted basis for the equipment. The buyer allocates the price by fair market value; the seller's basis does not matter to Bear.
- \$600,000
  > This counts the trade name and the covenant not to compete as part of goodwill. They are Class VI intangibles with their own basis, even though all three are amortized over 15 years.

Under the residual method, Bear assigns the price to each class of assets in order, up to fair market value: cash, receivables, inventory, equipment, and then the trade name and the covenant, \$850,000 in all. The remaining \$1,200,000 - \$850,000 = \$350,000 is goodwill and going-concern value. Each asset's basis is the amount allocated to it, and the seller's basis in the equipment matters only to the seller.

```drawing
id: FIG-REG-00296
# Goodwill is whatever the price has left
text: A running total: Price, $1,200,000; cash and receivables, minus $100,000; inventory, minus $100,000; equipment, minus $400,000; trade name and covenant, minus $250,000; goodwill, $350,000.
bridge h=400 $
- (start) Price | 1200000
- Cash and // receivables | -100000
- Inventory | -100000
- Equipment | -400000
- Trade name // and covenant | -250000
- (total) Goodwill | 350000
[phone]
table | Amount
- Price | $1,200,000
- Cash and receivables | (100,000)
- Inventory | (100,000)
- Equipment | (400,000)
- Trade name and covenant | (250,000)
- (total) Goodwill | $350,000
```

</MultipleChoice>

### Organizational and Start-Up Costs {/* #organizational-and-start-up-costs */}

A new business incurs two kinds of costs before it starts operating. **Organizational costs** are the costs of creating the legal entity. **Start-up costs** are the costs of investigating or getting ready to operate the business before it opens.

| Cost Type | Examples |
|---|---|
| **Organizational costs** | Legal fees for drafting the charter or partnership agreement, state filing fees, accounting fees to set up the entity |
| **Start-up costs** | Market research, training employees before opening, advertising the opening, consultant fees for choosing a site |

Each category is treated separately, under the same three-step rule:

1. The taxpayer may deduct **up to \$5,000** in the year the business begins.
2. The \$5,000 is reduced dollar for dollar by the amount by which the category's total costs exceed **\$50,000**, so it disappears at \$55,000.
3. The rest is amortized ratably over **180 months**, beginning with the month the business begins.

A business with \$52,000 of start-up costs, for example, is \$2,000 over the limit, so it may deduct only \$3,000 of them right away.

```drawing
id: FIG-REG-00097
# The $5,000 shrinks above $50,000
text: A line of what may be deducted right away, by the total cost of the category. It is $5,000 for costs up to $50,000, then falls dollar for dollar, to $3,000 at $52,000 and to zero at $55,000.
slide: reg/6.5/five/2
chart h=520 x=40..60 y=0..6000:2000 $ xt="40 $40, 45 $45, 50 $50, 55 $55, 60 $60 thousand" right=170
- line green 40,5000 50,5000
- line green 50,5000 55,0
- line gray 55,0 60,0
- dot green 52,3000 at=53,3300 ;; $3,000 at costs of $52,000
small What may be deducted right away, by the category's total costs
[phone]
chart h=520 x=45..60 y=0..6000:2000 $ xt="45 $45, 50 $50, 55 $55 thousand" right=30
- line green 45,5000 50,5000
- line green 50,5000 55,0
- line gray 55,0 60,0
- dot green 52,3000 at=52.2,3500 ;; $3,000 at $52,000
small What may be deducted right away, by the category's total costs
```

<Picture name="openday" />

Costs of issuing or selling stock or partnership interests, such as underwriting commissions, are neither organizational nor start-up costs and are never deductible.

> **Example:** Salmon Entertainment LLC begins business on January 1 after incurring \$8,000 of organizational costs and \$42,000 of start-up costs.
>
> - **Organizational costs:** deduct \$5,000 now and amortize the remaining \$3,000 over 180 months (\$16.67 a month).
> - **Start-up costs:** deduct \$5,000 now and amortize the remaining \$37,000 over 180 months (\$205.56 a month).
>
> The two categories are never combined: each gets its own \$5,000 deduction and its own \$50,000 phase-out.

<MultipleChoice id="MCQ-REG-00281">

Cub Bakery LLC, a calendar-year taxpayer, began business on September 1, 2026. Before opening, it incurred \$53,600 of start-up costs, such as market research and employee training, and \$3,000 of legal fees to organize the LLC. What is Cub Bakery's total deduction for start-up costs for 2026?

- \$1,400
  > This is only the reduced first-year deduction. The remaining \$52,200 is amortized starting in September, adding 4 months of amortization in 2026.
- [o] \$2,560
  > The \$5,000 deduction is reduced by the \$3,600 of costs above \$50,000, to \$1,400. The remaining \$52,200 amortizes at \$290 a month for 4 months, or \$1,160.
- \$4,880
  > This takes 12 months of amortization. Amortization begins with the month the business begins, so 2026 has only 4 months.
- \$6,080
  > This takes the full \$5,000 deduction, plus \$48,600 ÷ 180 × 4 = \$1,080 of amortization. Start-up costs over \$50,000 reduce the \$5,000 dollar for dollar, here by \$3,600.

Start-up costs total \$53,600, which is \$3,600 over \$50,000, so the immediate deduction falls from \$5,000 to \$1,400. The other \$53,600 - \$1,400 = \$52,200 is amortized over 180 months, or \$290 a month, starting with September: 4 × \$290 = \$1,160. The 2026 deduction is \$1,400 + \$1,160 = \$2,560. The \$3,000 of legal fees are organizational costs, a separate category with its own \$5,000 deduction, so they do not affect this computation.

```drawing
id: FIG-REG-00297
# The $5,000 shrinks, and then four months are added
text: A running total: The most at once, $5,000; costs over $50,000, minus $3,600; 4 months at $290, plus $1,160; 2026 deduction, $2,560.
bridge h=360 $
- (start) The most // at once | 5000
- Costs over // $50,000 | -3600
- 4 months // at $290 | +1160
- (total) 2026 // deduction | 2560
[phone]
table | Amount
- The most at once | $5,000
- Costs over $50,000 | (3,600)
- 4 months at $290 | 1,160
- (total) 2026 deduction | $2,560
```

</MultipleChoice>

### Loan Costs {/* #loan-costs */}

Fees a business pays to obtain a loan, such as points, commitment fees, and legal fees for the loan documents, are capitalized and **amortized over the term of the loan**. If the loan is paid off early, any unamortized balance is deducted then.

> **Example:** Kodiak Partners pays \$6,000 of fees to obtain a 5-year business loan on July 1. It amortizes \$100 a month (\$6,000 ÷ 60 months), deducting \$600 in the first year.

Loan costs belong to the loan, not to the property that the loan pays for. Legal fees show the difference: a fee for drafting the loan documents is spread over the loan's term, while a fee for handling the purchase of a building is part of the building's basis.

<MultipleChoice id="MCQ-REG-00282">

On October 1, 2026, Grizzly Partners, a calendar-year partnership, pays \$9,000 of points and loan fees to obtain a 3-year loan for its business, and it amortizes them as required. On June 30, 2027, Grizzly pays off the loan early with cash from a new partner's contribution. What amount of the loan costs may Grizzly deduct for 2027?

- \$1,500
  > This amortizes the fees for January through June, \$250 a month, but stops there. When a loan is paid off early, the unamortized balance is deducted in that year.
- \$3,000
  > This takes a full year of amortization, \$9,000 ÷ 3, as if the loan were still outstanding. The payoff ends the amortization and lets Grizzly deduct the balance.
- \$6,750
  > This deducts the balance left at June 30 but leaves out the \$1,500 of amortization for January through June 2027.
- [o] \$8,250
  > Grizzly deducted \$750 for October through December 2026. In 2027 it deducts the rest: \$1,500 of amortization for January through June plus the \$6,750 unamortized balance at payoff.

Loan costs are amortized over the term of the loan: \$9,000 ÷ 36 months = \$250 a month. Grizzly deducted 3 months, \$750, in 2026. In 2027 it amortizes 6 more months, \$1,500, and when it pays the loan off on June 30, it deducts the unamortized balance of \$9,000 - \$750 - \$1,500 = \$6,750. The 2027 total is \$8,250, all of the fees not deducted in 2026.

```drawing
id: FIG-REG-00298
# Paying the loan off early releases the rest
text: A timeline. October 2026: Borrows. June 30, 2027: Pays it off. September 2029: The loan's full term. A period: $750. A period: $1,500. A period: $6,750, all at once. Green is the 2027 deduction, $8,250.
timeline 0..36
- 0 w=340 October 2026 ;; Borrows
- 9 w=340 June 30, 2027 ;; Pays it off
- 36 w=340 September 2029 ;; The loan's full term
- span gray 0..3 $750
- span green 3..9 $1,500
- span green 9..36 $6,750, all at once
small Green is the 2027 deduction, $8,250.
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Purchased property | Cost (purchase price + debt assumed + acquisition costs); allocate combined land/building price by FMV; adjusted basis = cost + capital improvements - depreciation and Section 179 |
| Capitalize vs. expense | Capitalize improvements; expense routine repairs; materials/supplies ≤ \$200 or ≤ 12 months; de minimis safe harbor up to \$5,000 with audited statements or \$2,500 without |
| Digital assets | Property; cost + fees tracked wallet by wallet (FIFO default unless contemporaneous specific ID); mining, staking, and hard-fork airdrops are ordinary income at FMV (= basis); gifts use carryover/dual basis; inheritances use FMV at death and are long-term; reported on Form 1099-DA, Form 8949, and Schedule D |
| Stock splits and nontaxable stock dividends | Spread existing basis over total shares (evenly for same class; by FMV for different class); holding period tacks |
| Selling some of the shares | Each purchase, and each reinvested dividend, is a lot; FIFO unless the investor picks a lot at the time of the sale |
| Gifted property | FMV ≥ donor's basis: carryover basis (+ gift tax on appreciation) and holding period tacks; FMV < donor's basis: dual-basis rule (gain basis = donor's basis, loss basis = gift-date FMV, between = no gain or loss) |
| Transfers between spouses | No gain or loss recognized; carryover basis always (even with a built-in loss); holding period tacks |
| Inherited property | FMV at date of death (or alternate valuation date); always long-term; IRD keeps decedent's basis; joint spouses step up 50%, community property steps up 100%; for unmarried joint tenants, the part the decedent paid for |
| Wash sale stock | Disallowed loss adds to replacement basis and holding period tacks; partial replacement splits pro rata; spousal and IRA purchases trigger the rule, and an IRA purchase loses the deduction permanently |
| Personal-to-business conversion | Depreciation and loss basis = lesser of adjusted basis or FMV at conversion (minus later depreciation); gain basis = adjusted basis minus later depreciation |
| Business purchases and intangibles | Residual method across Classes I-VII (Form 8594); Section 197 amortized over 15 years; start-up and organizational costs each allow up to \$5,000 immediate deduction (phased out above \$50,000) plus 180-month amortization; loan costs amortized over loan term |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00283">

In February 2026, Derek, a web designer, was paid for a project with 2 units of a cryptocurrency worth \$9,000 each, and he included \$18,000 in income. In March 2026, he bought 1 more unit in the same account for \$8,000 plus a \$100 fee. In October 2026, he sells 1 unit for \$12,500 without specifically identifying which one. What is Derek's gain on the sale?

- [o] \$3,500
  > The units received in February were acquired first, and each has a basis equal to the \$9,000 Derek included in income: \$12,500 - \$9,000 = \$3,500.
- \$3,800
  > This averages the basis of all 3 units, \$26,100 ÷ 3 = \$8,700. Without specific identification, the unit held longest in the account is treated as sold first.
- \$4,400
  > This treats the unit bought in March, the most recent, as sold: \$12,500 - \$8,100. Without specific identification, the first unit acquired in the account is treated as sold first.
- \$12,500
  > This gives the units received for services no basis. A digital asset received as income takes a basis equal to the fair market value included in income.

A digital asset received as payment for services is income at its fair market value, and that value becomes its basis: \$9,000 for each unit Derek received in February. Because he did not specifically identify the unit sold, the unit held longest in the account is treated as sold first, which is one of the February units. His gain is \$12,500 - \$9,000 = \$3,500, a short-term gain because he held the unit for less than a year.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00284">

At January 1, 2026, Polar Co.'s adjusted basis in its warehouse, not counting the land, was \$500,000. During 2026, Polar paid \$60,000 to replace the warehouse's entire roof, \$8,000 to repaint its interior walls, and \$2,000 to repair a broken loading dock door. Depreciation on the warehouse for 2026, including the new roof, was \$14,000. What is Polar's adjusted basis in the warehouse at December 31, 2026?

- \$486,000
  > This deducts the roof as a repair. Replacing an entire roof restores a major part of the building, so its cost is capitalized and added to basis.
- [o] \$546,000
  > The new roof is a capital improvement that adds \$60,000 to basis, and the year's \$14,000 of depreciation reduces it. The painting and the door repair are deducted.
- \$554,000
  > This also capitalizes the \$8,000 of painting. Repainting keeps the building in its ordinary operating condition, so it is deducted as a repair.
- \$560,000
  > This adds the roof but leaves out the year's depreciation. Depreciation reduces adjusted basis each year.

Adjusted basis is cost plus capital improvements minus depreciation and other recoveries. A new roof is an improvement that must be capitalized, while painting and routine repairs, such as fixing a door, keep the property in its ordinary operating condition and are deducted. Polar's adjusted basis is \$500,000 + \$60,000 - \$14,000 = \$546,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00285">

In March 2026, Taylor's father bought shares of Panda Industries stock for \$10,000. In August 2026, when the shares were worth \$25,000, he gave them to Taylor, and no gift tax was due. Taylor sells the shares in December 2026 for \$27,000. What are the amount of Taylor's gain and its holding period, respectively?

- \$2,000; long-term
  > This applies the rules for inherited property: a basis equal to the value at the transfer and an automatic long-term holding period. A gift carries over the donor's basis and holding period.
- \$2,000; short-term
  > This uses the \$25,000 value at the date of the gift as basis. A gift worth more than the donor's basis keeps the donor's basis.
- \$17,000; long-term
  > This treats gifted property as always long-term, which is the rule for inherited property. The donor's holding period tacks on, but the combined period is less than a year.
- [o] \$17,000; short-term
  > Taylor takes her father's \$10,000 basis, so her gain is \$17,000. His holding period tacks on to hers, but March to December is less than a year.

The shares were worth more than the donor's basis at the date of the gift, so Taylor takes her father's \$10,000 basis and recognizes \$27,000 - \$10,000 = \$17,000. Because she uses the donor's basis, his holding period tacks on to hers, but the combined period, from March to December 2026, is not more than a year, so the gain is short-term. Only inherited property is long-term automatically.

```drawing
id: FIG-REG-00301
# Two owners' months add up to less than a year
text: A timeline. March: Father pays $10,000. August: The gift. December: Sold for $27,000. A period: His months count. A period: Taylor's months.
timeline 3..12
- 3 March ;; Father pays $10,000
- 8 August ;; The gift
- 12 December ;; Sold for $27,000
- span gray 3..8 His months count
- span green 8..12 Taylor's months
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00286">

On December 1, 2025, Sarah sold 100 shares of Kodiak Corp. stock for \$7,000. She had bought them in January 2024 for \$10,000. On December 15, 2025, she bought 100 shares of Kodiak Corp. stock for \$7,500. On March 10, 2026, she sells those 100 shares for \$9,000. What is Sarah's recognized gain or loss on the March 10, 2026, sale?

- [o] (\$1,500)
  > The \$3,000 loss disallowed in 2025 is added to the replacement shares' \$7,500 cost, for a basis of \$10,500, and \$9,000 - \$10,500 = (\$1,500).
- (\$1,000)
  > This uses the \$10,000 cost of the shares sold in December. The replacement shares' basis is their own cost plus the disallowed loss.
- \$1,500
  > This uses only the \$7,500 paid for the replacement shares. The loss disallowed under the wash sale rule is added to their basis.
- \$2,000
  > This uses the \$7,000 price of the December sale as basis. The replacement shares' basis starts from what Sarah paid for them.

Sarah's December 1 sale produced a \$3,000 loss (\$7,000 - \$10,000), and buying identical shares 14 days later made it a wash sale. The loss was disallowed and added to the basis of the new shares: \$7,500 + \$3,000 = \$10,500. Selling them for \$9,000 produces a \$1,500 loss, and it is long-term, because the holding period of the shares sold in December, which began in January 2024, tacks on to the new shares.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00287">

In 2018, Alex bought a home; the building portion cost \$300,000. In 2021, he converted it to a rental when the building was worth \$260,000. He claimed \$20,000 of depreciation on the building after the conversion and made no improvements. In 2026, he sells the property, and \$230,000 of the price is for the building. Considering only the building, what is Alex's recognized gain or loss?

- (\$50,000)
  > This uses the basis for a gain, \$300,000 - \$20,000 = \$280,000. A loss is computed from the lesser of adjusted basis or fair market value at conversion, less later depreciation.
- (\$30,000)
  > This uses the \$260,000 value at conversion but leaves out the \$20,000 of depreciation claimed after conversion, which reduces the basis for a loss.
- [o] (\$10,000)
  > The basis for a loss is the \$260,000 value at conversion less \$20,000 of depreciation, \$240,000, and \$230,000 - \$240,000 = (\$10,000).
- \$0
  > No gain or loss results only when the price falls between the basis for a loss, \$240,000, and the basis for a gain, \$280,000. A price of \$230,000 is below both.

When personal-use property is converted to business or rental use, the basis for a loss is the lesser of the adjusted basis or the fair market value at conversion, minus depreciation taken after conversion: \$260,000 - \$20,000 = \$240,000. The basis for a gain would be \$300,000 - \$20,000 = \$280,000. Alex's \$230,000 price is below the basis for a loss, so he recognizes a \$10,000 loss. The \$40,000 decline in value while the home was personal-use property is never deductible.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00288">

Panda Corp., a calendar-year corporation, begins business on April 1, 2026. Before then, it incurred \$6,800 of legal and state filing fees to incorporate, \$50,000 of start-up costs for market research and employee training, and \$20,000 of commissions paid to a broker for selling its stock. What is Panda's total 2026 deduction for these costs?

- \$2,840
  > This combines the organizational and start-up costs, \$56,800, so a single \$5,000 deduction is phased out entirely. Each category gets its own \$5,000 deduction and its own \$50,000 phase-out.
- \$8,590
  > This counts the stock commissions as start-up costs, which phases out the start-up deduction. Costs of selling stock are neither organizational nor start-up costs and are never deductible.
- \$10,000
  > This takes the two \$5,000 deductions but no amortization. The rest of each category is amortized over 180 months beginning in April, 9 months in 2026.
- [o] \$12,340
  > Organizational costs give \$5,000 + \$1,800 ÷ 180 × 9 = \$5,090, and start-up costs give \$5,000 + \$45,000 ÷ 180 × 9 = \$7,250. The stock commissions are not deductible.

Organizational costs (\$6,800) and start-up costs (\$50,000) are separate categories. Each gets an immediate deduction of up to \$5,000, reduced by costs above \$50,000 (none here, since the start-up costs are exactly \$50,000), and the rest is amortized over 180 months beginning with the month business begins, 9 months in 2026. Panda deducts \$5,000 + \$90 = \$5,090 of organizational costs and \$5,000 + \$2,250 = \$7,250 of start-up costs, \$12,340 in all. The \$20,000 of commissions for selling stock is never deductible.

```drawing
id: FIG-REG-00304
# Two kinds of costs, two separate $5,000 limits
text: A table. To incorporate, At once: $5,000; 9 months: $90; Deducted: $5,090. Start-up, At once: 5,000; 9 months: 2,250; Deducted: 7,250. To sell stock, At once: 0; 9 months: 0; Deducted: 0. Total for 2026, At once: $10,000; 9 months: $2,340; Deducted: $12,340.
table Cost | At once | 9 months | Deducted
- To incorporate | $5,000 | $90 | $5,090
- Start-up | 5,000 | 2,250 | 7,250
- To sell stock | 0 | 0 | __0__
- (total) Total for 2026 | $10,000 | $2,340 | $12,340
[phone]
table Cost | Paid | Deducted
- To incorporate | $6,800 | $5,090
- Start-up | 50,000 | 7,250
- To sell stock | 20,000 | __0__
- (total) Total | $76,800 | $12,340
```

</MultipleChoice>
