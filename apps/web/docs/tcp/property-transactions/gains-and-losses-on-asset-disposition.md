---
uid: tcp-gains-and-losses-on-asset-disposition
description: "Section 1231 gains and Section 1245 and 1250 depreciation recapture, with worked examples. Free TCP chapter with practice questions."
---

# Gains and Losses on Asset Disposition

## Introduction {/* #introduction */}

<Picture name="truck-sale" />

Selling a business asset raises two questions: how much gain or loss, and what kind. The amount is the familiar amount realized minus adjusted basis, as in REG's [Gains and Losses](../../reg/property-transactions/gains-and-losses.md) chapter. The character is where TCP goes beyond REG. Gain on depreciable property can be partly ordinary income (depreciation recapture), partly gain taxed at a maximum 25% rate, and partly long-term capital gain, while losses on the same kind of property can be fully ordinary.

This chapter builds the character analysis in the order you apply it: Section 1231, recapture under Sections 1245 and 1250, unrecaptured Section 1250 gain, and then the netting and lookback steps that finish the job. It then covers small business stock under Sections 1244 and 1202 and installment sales, and it closes with a pointer to the review exercise that applies these rules to a client's schedule of asset dispositions.

---

## Three Kinds of Property {/* #three-kinds-of-property */}

Every asset falls into one of three groups, and the group sets the starting point for character:

| Group | Examples | Character of Gain or Loss |
|---|---|---|
| **Capital assets** | Investment stocks and bonds, investment land, personal-use property | Capital; long-term if held more than 1 year |
| **Section 1231 property** | Depreciable property and land used in a trade or business and held more than 1 year | Net gain is long-term capital gain; net loss is ordinary (after recapture) |
| **Ordinary assets** | Inventory, accounts receivable, business property held 1 year or less | Ordinary |

**Digital assets**, such as cryptocurrency, stablecoins, and NFTs, are property, not currency. Held for investment, they are capital assets. Basis is the cost in dollars plus fees, a holding period of more than one year gives long-term treatment, and trading one digital asset for another or using one to buy goods is a taxable disposition. An NFT that represents a collectible, such as artwork, can be taxed at the 28% collectibles rate. Brokers report sales on Form 1099-DA starting with 2025 sales, and since January 1, 2025, basis must be tracked separately for each wallet or account.

<MultipleChoice id="MCQ-TCP-00677">

In March 2025, Morgan bought 1 bitcoin as an investment for \$60,000 and paid a \$600 transaction fee. In August 2027, when the bitcoin is worth \$95,000, Morgan transfers half of it to a dealer in exchange for a used car worth \$47,500, which Morgan will drive for personal purposes. What amount of gain does Morgan recognize on the transfer?

- \$0
  > This treats bitcoin as currency, so that buying a car with it is a purchase rather than a sale. Digital assets are property, and using one to buy goods is a taxable disposition.
- [o] \$17,200
  > Morgan receives a car worth \$47,500 for half of the bitcoin, whose basis is half of the \$60,600 cost including the fee, or \$30,300.
- \$17,500
  > This leaves the \$600 transaction fee out of basis. Basis is the cost in dollars plus fees.
- \$34,400
  > This is the gain on the whole bitcoin (\$95,000 - \$60,600). Morgan disposed of only half, so only half of the basis and half of the value count.

Using a digital asset to pay for goods is a sale of the asset for the fair market value of what is received. Morgan's basis in the whole bitcoin is \$60,000 + \$600 = \$60,600, so the half given up has a basis of \$30,300, and the gain is \$47,500 - \$30,300 = \$17,200. Morgan held the bitcoin more than one year, so the gain is a long-term capital gain. The half Morgan keeps has a \$30,300 basis and the same March 2025 holding period.

</MultipleChoice>

### Holding Period {/* #holding-period */}

<Picture name="calendar" />

Long-term capital gain treatment and §1231 both depend on holding property **more than one year**, so the count must be exact. The holding period starts the day after the property is acquired and includes the day it is sold. Property bought on March 10, 2026, and sold on March 10, 2027, has been held exactly one year, which is not more than one year; a sale on March 11, 2027, or later is long-term.

Some property brings a holding period with it. When a donee's basis is the donor's basis, the donor's holding period is added to the donee's, and property received in a like-kind exchange includes the holding period of the property given up. Property acquired from a decedent is treated as held more than one year, however soon the heir sells it.

For business property, missing the line by a day changes more than the rate. Depreciable property used in a business and held one year or less is neither a capital asset nor §1231 property, so all of its gain is ordinary income, including any gain above the depreciation taken.

> **Example:** Grizzly Inc. buys a truck for its business on June 1, 2026, claims \$12,000 of depreciation, and sells it on June 1, 2027, at a \$15,000 gain. The truck was held exactly one year, so the whole \$15,000 is ordinary income. Had Grizzly waited one more day, \$12,000 would have been §1245 recapture and \$3,000 §1231 gain.

<MultipleChoice id="MCQ-TCP-00678">

On March 10, 2026, Avery, a sole proprietor, bought a machine for her business for \$50,000 and elected out of bonus depreciation. She claimed \$18,000 of depreciation on it. Because prices for the machine rose, she sold it on March 10, 2027, to an unrelated buyer for \$54,000. What amount of the gain is ordinary income, and what amount is Section 1231 gain, respectively?

- \$4,000; \$0
  > This measures the gain from the \$50,000 cost. Depreciation reduces the machine's basis to \$32,000, so the gain is \$22,000.
- \$18,000; \$0
  > This recaptures the depreciation and treats the rest as short-term capital gain. Depreciable business property is not a capital asset, so held one year or less, all of its gain is ordinary.
- \$18,000; \$4,000
  > This treats the machine as held more than one year. The holding period starts the day after purchase, so a sale on March 10, 2027, comes exactly one year later, not more.
- [o] \$22,000; \$0
  > Held exactly one year, the machine is not §1231 property, so the entire \$22,000 gain is ordinary income.

Avery's adjusted basis is \$50,000 - \$18,000 = \$32,000, so her gain is \$54,000 - \$32,000 = \$22,000. Her holding period began March 11, 2026, and ended with the sale on March 10, 2027: exactly one year, which is not more than one year. Depreciable business property held one year or less is neither a capital asset nor §1231 property, so all \$22,000 is ordinary income. Selling one day later would have made \$18,000 §1245 recapture and \$4,000 §1231 gain.

```drawing
id: FIG-TCP-01014
# One day decides how the last $4,000 is taxed
text: Bars to compare. Sold March 10, 2027: held exactly one year: $22,000 (ordinary income). Sold March 11, 2027: held more than one year: $18,000 (ordinary income: recapture) and $4,000 (Section 1231 gain).
stack max=22000 Sold March 10, 2027: held exactly one year
- dark 22000 $22,000 ;; Ordinary income
stack max=22000 Sold March 11, 2027: held more than one year
- dark 18000 $18,000 ;; Ordinary income: recapture
- green 4000 $4,000 ;; Section // 1231 gain
```

</MultipleChoice>

### Digital Assets Received as Income {/* #digital-assets-received-as-income */}

<Picture name="digital-coin" />

A digital asset does not always start with a purchase. A taxpayer who receives one as payment for services, or as a reward for mining or staking, has **ordinary income** equal to its fair market value when the taxpayer gains control of it. For an independent contractor, or a miner in business, that income is also subject to self-employment tax. The amount included in income becomes the asset's basis, and the holding period starts the next day.

The two events are taxed separately. Receiving the asset is ordinary income, whatever happens to its price afterward. Selling it later produces a capital gain or loss, measured from that basis, and long-term only if the asset is held more than one year after it was received. A later fall in price does not reduce the income already reported; it produces a capital loss, usable against capital gains plus \$3,000 a year of other income.

> **Example:** Polar Inc. pays Jordan, a freelance programmer, 2 ether worth \$8,000 for a project in 2026. Jordan reports \$8,000 of self-employment income for 2026, and the ether's basis is \$8,000. When Jordan sells it four months later for \$5,000, the \$3,000 loss is a short-term capital loss, not a reduction of the \$8,000 of income.

<MultipleChoice id="MCQ-TCP-00679">

Kai, a freelance web developer, finishes a project for Panda Industries on March 1, 2026, and is paid 0.5 bitcoin, worth \$40,000 that day. On February 15, 2027, Kai sells the bitcoin for \$46,000. What amount does Kai include in gross income for 2026 and for 2027, respectively?

- \$0; \$46,000
  > This treats the bitcoin as taxed only when it is sold, with a zero basis. Receiving it for services is income at its \$40,000 value, which becomes its basis.
- \$40,000; \$0
  > This treats the sale as tax-free because the bitcoin was taxed when Kai received it. The \$6,000 increase in value after that is a capital gain.
- [o] \$40,000; \$6,000
  > Kai has \$40,000 of ordinary income when paid, which becomes the bitcoin's basis, and a \$6,000 capital gain on the sale.
- \$40,000; \$46,000
  > This taxes the receipt but gives the bitcoin a zero basis. The \$40,000 included in income is Kai's basis, so only the \$6,000 increase is gain.

Payment in a digital asset is income at the asset's fair market value when received: \$40,000 of ordinary income for 2026, also subject to self-employment tax because Kai is a freelancer. That amount is Kai's basis. The 2027 sale for \$46,000 produces a \$6,000 gain, short-term because Kai held the bitcoin from March 2, 2026, through February 15, 2027, less than one year.

</MultipleChoice>

---

## Section 1231: Trade or Business Property {/* #section-1231-trade-or-business-property */}

### What Qualifies {/* #what-qualifies */}

**Section 1231 property** is depreciable property and real property used in a trade or business and held for **more than one year**. It also includes involuntary conversions of business property and of capital assets held in connection with a business or an investment, when the property was held for more than one year.

| Qualifies as §1231 Property | Does Not Qualify |
|---|---|
| Machinery and equipment used in business (held > 1 year) | Inventory or property held for sale to customers |
| Buildings and land used in business (held > 1 year) | Personal-use property (home, personal car) |
| Timber, coal, and iron ore (under the applicable rules) | Securities and investment assets (capital assets) |
| Unharvested crops sold with the land | Business property held 1 year or less (ordinary) |
| Livestock held for draft, breeding, dairy, or sporting purposes (with required holding periods) | Copyrights and artistic works held by their creator |

Livestock has its own holding periods: cattle and horses must be held for 24 months or more, and other livestock for 12 months or more. Poultry is never §1231 property.

<MultipleChoice id="MCQ-TCP-00680">

Avery, a sole proprietor, had the following sales in 2027, all to unrelated buyers:

| Property sold | Holding period | Gain (loss) |
|---|---|---:|
| Land used as a parking lot for the business | 6 years | \$40,000 |
| Machine used in the business | 8 months | (5,000) |
| Land held as an investment | 3 years | 25,000 |
| Delivery truck used in the business | 3 years | (12,000) |

What is Avery's net Section 1231 gain for 2027?

- [o] \$28,000
  > Only the parking lot and the delivery truck are §1231 property: business property held more than one year. Their \$40,000 gain and \$12,000 loss net to \$28,000.
- \$40,000
  > This leaves out the truck's loss, treating it as ordinary because the truck is depreciable. Recapture applies only to gains; a loss on business equipment held more than one year is a §1231 loss.
- \$48,000
  > This nets all four sales. The machine was held only 8 months, so its loss is ordinary, and the investment land is a capital asset.
- \$53,000
  > This adds the investment land's gain. Land held for investment is a capital asset, so its gain is a long-term capital gain outside §1231.

Section 1231 property is depreciable property and real property used in a trade or business and held more than one year. The parking lot and the truck qualify, so the net §1231 gain is \$40,000 - \$12,000 = \$28,000. The machine's \$5,000 loss is an ordinary loss, because business property held one year or less is an ordinary asset, and the investment land's \$25,000 gain is a long-term capital gain.

```drawing
id: FIG-TCP-01015
# Sort the sales first, then net only one group
text: Section 1231: Parking lot: $40,000; Truck: ($12,000); Net: $28,000. Ordinary: Machine, held 8 months: ($5,000). Capital: Investment land: $25,000.
buckets
- Section 1231
  - Parking lot: $40,000
  - Truck: ($12,000)
  - Net: __$28,000__
- Ordinary
  - Machine, held // 8 months: ($5,000)
- Capital
  - Investment land: $25,000
```

</MultipleChoice>

### The §1231 Netting Process {/* #the-1231-netting-process */}

<Picture name="best-of-both-coat" />

Section 1231 property is technically excluded from the definition of a capital asset, but it gets the better of both treatments. At year end, all §1231 gains and losses (after recapture) are netted:

- A **net §1231 gain** is treated as **long-term capital gain**, taxed at preferential rates.
- A **net §1231 loss** is an **ordinary loss**, fully deductible with no \$3,000 capital loss limit.

Casualty and theft gains and losses on business property held more than a year are netted among themselves first. If the casualty losses exceed the casualty gains, they are ordinary and stay out of §1231; otherwise they join the main netting.

The separate step helps the taxpayer. Suppose a fire destroys an uninsured machine with a \$30,000 basis, insurance pays \$12,000 more than the basis of a shed lost in the same fire, and land used in the business is sold at a \$50,000 gain. The casualties come to an \$18,000 net loss, which is ordinary and stays out, so the whole \$50,000 is still a net §1231 gain. Netted all together, the loss would have used up \$18,000 of gain taxed at the lower rates.

> **Example:** Avery, a sole proprietor, sells two business assets held more than one year: land used as a parking lot, at a \$200,000 gain, and a delivery truck for \$8,000, less than its \$25,000 adjusted basis, at a \$17,000 loss. (A sale at a loss has no depreciation recapture.) Avery's net §1231 gain is \$200,000 - \$17,000 = \$183,000, treated as long-term capital gain unless the lookback rule applies.

<MultipleChoice id="MCQ-TCP-00681">

Dana, a sole proprietor, had the following results in 2027 on business property held more than one year. The shed was depreciated straight-line, so its gain includes no recapture, and Dana will not replace the destroyed property.

| Event | Gain (loss) |
|---|---:|
| Sale of land used as a storage yard | \$60,000 |
| Sale of equipment for less than its adjusted basis | (8,000) |
| Casualty gain: insurance above the adjusted basis of a storage shed destroyed by fire | 10,000 |
| Casualty loss: uninsured delivery truck destroyed in a flood | (25,000) |

Dana had no Section 1231 losses in the prior five years. What is Dana's net Section 1231 gain for 2027?

- \$27,000
  > This puts the casualty loss into the main netting and leaves out the casualty gain. The casualty items are netted with each other first, and their net result decides where both go.
- \$37,000
  > This puts both casualty items into the main netting. Because the casualty loss exceeds the casualty gain, both stay out of §1231 and are ordinary.
- [o] \$52,000
  > The casualty items net to a \$15,000 loss, which is ordinary and stays out of §1231. The land gain and the equipment loss net to \$52,000.
- \$62,000
  > This keeps the casualty gain in §1231 and drops the casualty loss. The two are netted together first, and their net loss is ordinary.

Casualty and theft gains and losses on business property held more than one year are netted first. Here the \$25,000 loss exceeds the \$10,000 gain, so both are ordinary, a \$15,000 net ordinary loss. The rest of the netting is the land's \$60,000 gain less the equipment's \$8,000 loss, a \$52,000 net §1231 gain, all long-term capital gain because Dana has no §1231 losses in the lookback period. Had the casualty gain exceeded the casualty loss, the net casualty gain would have joined the main netting.

```drawing
id: FIG-TCP-01016
# The casualties net to a loss, so they stay out
text: A table. Gain, Fire and flood: $10,000; Sales: $60,000. Loss, Fire and flood: (25,000); Sales: (8,000). Net, Fire and flood: ($15,000); Sales: $52,000. Kind, Fire and flood: Ordinary; Sales: Section 1231.
table | Fire and flood | Sales
- Gain | $10,000 | $60,000
- Loss | (25,000) | (8,000)
- (total) Net | ($15,000) | $52,000
- Kind | Ordinary | __Section 1231__
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00682">

Morgan, a sole proprietor, sells three business assets to unrelated buyers in 2027, all held more than one year:

| Asset | Depreciation taken | Gain (loss) |
|---|---:|---:|
| Land used as a parking lot | \$0 | \$7,000 |
| Delivery truck | 30,000 | 12,000 |
| Equipment | 65,000 | (50,000) |

Morgan also earns \$80,000 of wages from a part-time job and had no Section 1231 losses in the prior five years. What amount of net Section 1231 loss can Morgan deduct as an ordinary loss for 2027?

- \$3,000
  > This treats the net §1231 loss as a capital loss, deductible against ordinary income only up to \$3,000 a year. A net §1231 loss is ordinary and fully deductible.
- \$31,000
  > This puts the truck's gain into the §1231 netting. The truck's gain is less than its depreciation, so all of it is §1245 ordinary income, and none of it is §1231 gain.
- [o] \$43,000
  > After recapture, the land's \$7,000 gain and the equipment's \$50,000 loss net to a \$43,000 §1231 loss, which is ordinary.
- \$50,000
  > This deducts the equipment loss without netting the land gain against it. All §1231 gains and losses for the year are netted first.

Recapture comes first. The truck's \$12,000 gain is less than its \$30,000 of depreciation, so all of it is §1245 ordinary income. The equipment was sold at a loss, which has no recapture. The §1231 netting is then the land's \$7,000 gain less the equipment's \$50,000 loss, a \$43,000 net §1231 loss. A net §1231 loss is ordinary, so Morgan deducts all of it against the wages and other income, with no \$3,000 limit. The lookback rule applies only to net gains, but this loss will make up to \$43,000 of Morgan's net §1231 gains in the next 5 years ordinary income.

</MultipleChoice>

### The §1231 Lookback Rule {/* #the-1231-lookback-rule */}

Without a limit, a taxpayer could sell loss assets in one year for ordinary losses and gain assets the next year for capital gains. The **lookback rule** closes that gap. A current net §1231 gain is **ordinary income** to the extent of **nonrecaptured net §1231 losses** from the **prior 5 years**, meaning losses deducted as ordinary in those years that have not already been recaptured.

The gap was worth closing. Take an individual who pays 24% on ordinary income and 15% on long-term gains, with equipment that would sell at a \$20,000 loss and land that would sell at a \$20,000 gain. Sold in the same year, the two net to zero. Sold a year apart, the loss first, the loss would save \$20,000 × 24% = \$4,800 and the gain would cost only \$20,000 × 15% = \$3,000, a \$1,800 profit from the calendar alone. The lookback taxes the later gain at 24% too, and the \$1,800 disappears.

> **Example:** Bear Co. reported these §1231 results:
>
> | Year | Net §1231 Result | Treatment |
> |---|---|---|
> | Year 1 | (\$30,000) | Ordinary loss |
> | Year 2 | (\$10,000) | Ordinary loss |
> | Year 3 | \$0 | None |
> | Year 4 | \$15,000 | Ordinary income (lookback recapture of \$15,000) |
> | Year 5 | \$0 | None |
> | Year 6 (current) | \$50,000 | See below |
>
> Nonrecaptured losses from Years 1 through 5: \$30,000 + \$10,000 - \$15,000 = **\$25,000**. Of the \$50,000 net §1231 gain in Year 6, **\$25,000** is ordinary income and **\$25,000** is long-term capital gain.

```drawing
id: FIG-TCP-00132
# Old losses turn half of the gain ordinary
text: Bear Co.'s net Section 1231 losses in Years 1 and 2 come to $40,000. Year 4's $15,000 gain already recaptured $15,000 of them, and $25,000 is left. Of the $50,000 gain in Year 6, $25,000 is therefore ordinary income and $25,000 is long-term capital gain.
stack max=50000 Losses of Years 1 and 2: $40,000
- dark 25000 $25,000 ;; Not yet recaptured
- gray 15000 $15,000 ;; Recaptured in Year 4
stack max=50000 Gain of Year 6: $50,000
- dark 25000 $25,000 ;; Ordinary income
- green 25000 $25,000 ;; Long-term capital gain
```

A loss counts for five years only, so the date of a sale can matter. Say that Sam, a sole proprietor, had an \$18,000 net §1231 loss in 2022 and no §1231 items since, and now has land to sell at a \$60,000 gain. If he sells in December 2027, 2022 is still one of the prior five years, and \$18,000 of the gain is ordinary income. If he closes in January 2028, the five years are 2023 through 2027, the old loss has dropped out, and all \$60,000 is long-term capital gain.

```drawing
id: FIG-TCP-01187
# An old loss stops counting after five years
text: A timeline from 2022 to 2028. Sam has an $18,000 net Section 1231 loss in 2022. From 2023 through 2027, $18,000 of a net Section 1231 gain would be ordinary income. In 2028, all of the gain is long-term capital gain.
timeline pad=0 0..7
- year gray 0..1 2022
- year gray 1..2 2023
- year gray 2..3 2024
- year gray 3..4 2025
- year gray 4..5 2026
- year gray 5..6 2027
- year gray 6..7 2028
- span gray 1..6 $18,000 of a gain is ordinary
- span green 6..7 All capital
- 0.5 w=420 $18,000 net loss
```

:::caution

The lookback rule is easy to overlook. Before you call a net §1231 gain capital, always check for nonrecaptured §1231 losses in the prior 5 years.

:::

<MultipleChoice id="MCQ-TCP-00683">

Polar Inc. had no Section 1231 transactions before 2022. Its net Section 1231 results since then are:

| Year | Net Section 1231 gain (loss) |
|---|---:|
| 2022 | (\$30,000) |
| 2023 | 0 |
| 2024 | 12,000 |
| 2025 | (7,000) |
| 2026 | 0 |

In 2027, Polar has a net Section 1231 gain of \$45,000. What amount of the 2027 gain is ordinary income?

- \$0
  > This treats the whole net §1231 gain as long-term capital gain. The lookback rule makes it ordinary to the extent of nonrecaptured §1231 losses from the prior 5 years.
- \$7,000
  > This looks back only to the most recent loss. The lookback covers all 5 prior years, 2022 through 2026.
- [o] \$25,000
  > The nonrecaptured losses are the \$30,000 and \$7,000 losses less the \$12,000 already recaptured in 2024. That much of the 2027 gain is ordinary, and the other \$20,000 is long-term capital gain.
- \$37,000
  > This counts both losses but forgets that the 2024 gain already recaptured \$12,000 of the 2022 loss.

The lookback period for 2027 is 2022 through 2026. Polar deducted \$37,000 of net §1231 losses as ordinary in those years, and \$12,000 of them was recaptured when the 2024 gain was treated as ordinary income. The remaining \$25,000 makes \$25,000 of the 2027 gain ordinary income, and the other \$20,000 is long-term capital gain. After 2027, no nonrecaptured losses remain.

```drawing
id: FIG-TCP-01017
# What is left of the old losses to recapture in 2027
text: A running total: Loss of 2022, $30,000; recaptured in 2024, minus $12,000; loss of 2025, plus $7,000; ordinary in 2027, $25,000. The other $20,000 of the 2027 gain is long-term capital gain.
bridge h=360 $
- (start) Loss of 2022 | 30000
- Recaptured // in 2024 | -12000
- Loss of 2025 | +7000
- (total) Ordinary // in 2027 | 25000
small The other $20,000 of the 2027 gain is long-term capital gain.
[phone]
table | Amount
- Loss of 2022 | $30,000
- Recaptured in 2024 | (12,000)
- Loss of 2025 | 7,000
- (total) Ordinary in 2027 | $25,000
small The other $20,000 of the 2027 gain is long-term capital gain.
```

</MultipleChoice>

### Section 1231 Items from Partnerships and S Corporations {/* #section-1231-items-from-partnerships-and-s-corporations */}

<Picture name="partners" />

Partnerships and S corporations do not finish the §1231 analysis themselves. The entity computes recapture on its own sales, which reaches the owners as ordinary income, and then reports each owner's share of its §1231 gains and losses on Schedule K-1 as a separate item. Each owner nets that share with his or her own §1231 gains and losses for the year and applies the lookback rule to his or her own prior §1231 losses. A C corporation, by contrast, does the whole analysis on its own return.

Two results follow. A §1231 gain from a partnership can offset an owner's own §1231 loss, turning what would have been an ordinary loss into a smaller one, or into a capital gain. And an owner who deducted §1231 losses in the past 5 years, from any source, recaptures them against a §1231 gain from the entity, even if the entity itself has never had a loss. The entity's own history does not matter.

> **Example:** Morgan's Schedule K-1 from Kodiak Partners shows a \$20,000 §1231 gain. Morgan's own sole proprietorship sold equipment at a \$12,000 loss this year, and Morgan has no §1231 losses in the past 5 years. Morgan nets the two: an \$8,000 net §1231 gain, all long-term capital gain.

<MultipleChoice id="MCQ-TCP-00684">

Avery's 2027 Schedule K-1 from Kodiak Partners shows a \$30,000 net Section 1231 gain. In 2027, Avery's sole proprietorship sells equipment used in the business for four years at a \$45,000 loss, and Avery sells investment land at a \$10,000 gain. Avery had no Section 1231 losses in the prior five years. What amount of net Section 1231 loss can Avery deduct as an ordinary loss for 2027?

- \$3,000
  > This treats the net §1231 loss as a capital loss, deductible against ordinary income only up to \$3,000 a year. A net §1231 loss is ordinary.
- \$5,000
  > This puts the investment land's gain into the §1231 netting. Land held for investment is a capital asset, so its gain is a capital gain.
- [o] \$15,000
  > The \$30,000 §1231 gain from the K-1 nets with Avery's own \$45,000 §1231 loss, leaving a \$15,000 net §1231 loss, which is ordinary.
- \$45,000
  > This keeps the partnership's §1231 gain apart from Avery's own loss. The partnership reports it separately so that each partner can net it with his or her own §1231 items.

Kodiak does not net its §1231 items into its ordinary income; it passes Avery's \$30,000 share through as a separate item. Avery combines it with the \$45,000 §1231 loss on the equipment, for a \$15,000 net §1231 loss, which is ordinary and fully deductible. The investment land is a capital asset, so its \$10,000 gain is a long-term capital gain outside the netting. The \$15,000 loss will be subject to the lookback rule if Avery has a net §1231 gain in the next five years.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00685">

Dana owns 40% of Cub Entertainment Inc., an S corporation that has never had a Section 1231 loss. Dana's only Section 1231 item for 2027 is a \$40,000 share of Cub's net Section 1231 gain on Schedule K-1. In 2024, she deducted a \$25,000 net Section 1231 loss from a sole proprietorship as an ordinary loss, and she has had no Section 1231 gains since. What amount of the \$40,000 is long-term capital gain?

- \$0
  > This treats the whole gain as ordinary because Dana has a prior §1231 loss. The lookback makes a net §1231 gain ordinary only to the extent of the nonrecaptured losses, here \$25,000.
- [o] \$15,000
  > Dana's own \$25,000 of nonrecaptured §1231 losses makes that much of the gain ordinary, leaving \$15,000 of long-term capital gain.
- \$25,000
  > This is the part of the gain that is ordinary income under the lookback rule, not the part that is long-term capital gain.
- \$40,000
  > This applies the lookback at the corporation's level, where there are no prior losses. An S corporation passes §1231 gains through, and each shareholder applies the lookback to his or her own losses.

Cub passes Dana's \$40,000 share of its §1231 gain through as a separate item, and Dana treats it as her own net §1231 gain for 2027. The lookback rule looks at Dana's history, not Cub's: her \$25,000 net §1231 loss from 2024 has not been recaptured, so \$25,000 of the gain is ordinary income and \$15,000 is long-term capital gain. After 2027, none of her 2024 loss remains to recapture.

</MultipleChoice>

---

## Section 1245 Depreciation Recapture {/* #section-1245-depreciation-recapture */}

### The Rule {/* #the-rule */}

<Picture name="depreciation-comes-back" />

Depreciation reduces ordinary income while the asset is used. If the asset is then sold at a gain, that gain exists largely because of the depreciation. **Section 1245** prevents the taxpayer from converting ordinary deductions into capital gain: gain is ordinary income to the extent of **all** depreciation and amortization taken.

Section 1245 property includes:

- **Tangible personal property** used in a business: machinery, equipment, vehicles, furniture, and computers
- **Amortizable §197 intangibles**, such as patents, customer lists, and purchased goodwill
- **Single-purpose agricultural and horticultural structures**
- **Qualified production property**: the part of a new factory building expensed under OBBBA's 100% election for production property is treated as §1245 property, so the expensed amount is recaptured as ordinary income

$$
\text{\S 1245 Ordinary Income} = \min(\text{Gain Realized},\ \text{Total Depreciation Taken})
$$

Any gain **above** total depreciation is §1231 gain and joins the §1231 netting.

> **Example:** Polar Inc. bought equipment for \$120,000 and claimed \$45,000 of depreciation, leaving an adjusted basis of \$75,000.
>
> | Sale Price | Gain | §1245 Ordinary Income | §1231 Gain |
> |---|---|---|---|
> | \$100,000 | \$25,000 | \$25,000 (all of it, because gain is less than depreciation) | \$0 |
> | \$140,000 | \$65,000 | \$45,000 (limited to depreciation) | \$20,000 |

```drawing
id: FIG-TCP-00133
# Only the gain above cost keeps its good rate
text: Two sales of Polar Inc.'s equipment, which cost $120,000 and has a basis of $75,000. Sold for $100,000, the $25,000 gain is all ordinary income. Sold for $140,000, the $65,000 gain is $45,000 of ordinary income, equal to the depreciation, and $20,000 of Section 1231 gain, the part of the price above cost.
columns h=520 $ stacked
- (legend) gray Basis
- (legend) dark Ordinary
- (legend) green Section 1231
- Sold for $100,000 | 75000 | 25000
- Sold for $140,000 | 75000 | 45000 | 20000
```

Recapture applies to **all** depreciation, whatever the method, and that includes **bonus depreciation** and **§179 expensing**. With 100% bonus depreciation now permanent for property acquired after January 19, 2025, this matters often. If Polar Inc. expenses an \$80,000 machine in full and later sells it for \$50,000, the entire \$50,000 gain is ordinary income.

<MultipleChoice id="MCQ-TCP-00686">

In 2024, Panda Industries bought a machine for \$150,000 and placed it in service. Its tax depreciation through the date of sale totals \$125,000: a \$50,000 Section 179 deduction, \$60,000 of bonus depreciation, and \$15,000 of regular MACRS depreciation. Because the market price of the machine has risen, Panda sells it in 2027 for \$165,000. What amount of the gain is Section 1231 gain?

- [o] \$15,000
  > The \$140,000 gain is ordinary income up to all \$125,000 of depreciation, §179 and bonus included. Only the \$15,000 above the machine's original cost is §1231 gain.
- \$65,000
  > This leaves the \$50,000 §179 deduction out of recapture. For §1245, a §179 deduction is treated as depreciation.
- \$125,000
  > This recaptures only the regular MACRS depreciation. Section 1245 recaptures all depreciation and amortization, including §179 and bonus depreciation.
- \$140,000
  > This treats the whole gain as §1231 gain. Gain on §1245 property is ordinary income to the extent of the depreciation taken.

The machine's adjusted basis is \$150,000 - \$125,000 = \$25,000, so the gain is \$165,000 - \$25,000 = \$140,000. Section 1245 makes the gain ordinary income up to the total depreciation, \$125,000, whatever the method. The remaining \$15,000, the excess of the sale price over original cost, is §1231 gain that joins the year's §1231 netting.

```drawing
id: FIG-TCP-01018
# Only the price above cost is Section 1231 gain
text: Bars to compare. The machine cost $150,000: $25,000 (basis left) and $125,000 (depreciation). Panda sells it for $165,000: $25,000 (basis), $125,000 (recapture) and $15,000 (Section 1231).
stack max=165000 The machine cost $150,000
- gray 25000 $25,000 ;; Basis left
- dark 125000 $125,000 ;; Depreciation
stack max=165000 Panda sells it for $165,000
- gray 25000 $25,000 ;; Basis
- dark 125000 $125,000 ;; Recapture
- green 15000 $15,000 ;; Section // 1231
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00687">

In 2022, Bear Co. bought the assets of a competing business, and \$150,000 of the price was allocated to its customer list. Bear has claimed \$50,000 of Section 197 amortization on the list. In 2027, Bear sells the customer list to an unrelated buyer for \$170,000. What amount of the gain on the customer list is Section 1231 gain?

- \$0
  > This treats the whole gain as ordinary income. Recapture is limited to the \$50,000 of amortization taken, and the gain above it is §1231 gain.
- [o] \$20,000
  > The \$70,000 gain is ordinary income up to the \$50,000 of amortization, and the other \$20,000 is §1231 gain.
- \$50,000
  > This is the §1245 recapture, the part of the gain that equals the amortization taken. It is ordinary income, not §1231 gain.
- \$70,000
  > This leaves amortization out of recapture. Amortizable §197 intangibles are §1245 property, so their amortization is recaptured like depreciation.

The customer list's adjusted basis is \$150,000 - \$50,000 = \$100,000, so the gain is \$170,000 - \$100,000 = \$70,000. A customer list acquired with a business is a §197 intangible, which is §1245 property, so the gain is ordinary income up to the \$50,000 of amortization taken. The remaining \$20,000, the excess of the price over the list's original cost, is §1231 gain.

</MultipleChoice>

### Sale at a Loss {/* #sale-at-a-loss */}

Recapture can never create or increase a loss. If §1245 property is sold at a loss, there is nothing to recapture, and the loss is a §1231 loss.

> **Example:** Jordan sells office furniture that cost \$30,000, with \$22,000 of accumulated depreciation (adjusted basis \$8,000), for \$5,000. The \$3,000 loss is a §1231 loss, and there is no recapture.

<MultipleChoice id="MCQ-TCP-00688">

In 2027, Grizzly Inc. sells two machines it has used in its business for more than one year, both to unrelated buyers:

| | Machine A | Machine B |
|---|---:|---:|
| Cost | \$100,000 | \$80,000 |
| Depreciation taken | 70,000 | 30,000 |
| Sale price | 50,000 | 35,000 |

Grizzly has no other Section 1231 transactions in 2027 and none in the prior five years. What amount of Section 1245 recapture should Grizzly report for 2027?

- \$5,000
  > This nets the two machines first. Recapture is computed asset by asset, so Machine B's loss cannot reduce Machine A's recapture.
- [o] \$20,000
  > Machine A's \$20,000 gain is less than its \$70,000 of depreciation, so all of it is recapture. Machine B was sold at a loss, which has no recapture.
- \$70,000
  > This recaptures all of Machine A's depreciation. Recapture is limited to the gain on the asset, here \$20,000.
- \$100,000
  > This recaptures the depreciation on both machines. Recapture is limited to each asset's gain, and Machine B has none.

Machine A's adjusted basis is \$100,000 - \$70,000 = \$30,000, so its gain is \$20,000, all §1245 recapture because it is less than the depreciation taken. Machine B's adjusted basis is \$80,000 - \$30,000 = \$50,000, so its sale for \$35,000 produces a \$15,000 loss. Recapture can never create or increase a loss, so that loss is a §1231 loss, and with no other §1231 transactions it is a net §1231 loss, which is ordinary. Grizzly reports \$20,000 of ordinary income and a \$15,000 ordinary loss.

```drawing
id: FIG-TCP-01019
# Machine B's loss does not shrink Machine A's recapture
text: Bars to compare. Machine A, sold for $50,000: $30,000 (basis) and $20,000 (gain: all recapture). Machine B, sold for $35,000: $35,000 (basis that the price covers) and $15,000 (Section 1231 loss).
stack max=50000 Machine A, sold for $50,000
- gray 30000 $30,000 ;; Basis
- green 20000 $20,000 ;; Gain: all recapture
stack max=50000 Machine B, sold for $35,000
- gray 35000 $35,000 ;; Basis that the price covers
- (hatch) 15000 $15,000 ;; Section 1231 loss
```

</MultipleChoice>

### Gifts, Inheritances, and Recapture {/* #gifts-inheritances-and-recapture */}

<Picture name="inherited-tractor" />

Recapture is triggered by a sale, exchange, or other disposition, but two common transfers are excepted, with opposite results.

A **gift** does not trigger recapture, but it does not erase it either. The donee takes the donor's basis, and the depreciation the donor claimed carries over with it. When the donee later sells the property, the gain is ordinary income to the extent of all the depreciation, the donor's and the donee's together.

A **transfer at death** wipes the slate clean. The heir's basis becomes the property's fair market value at the date of death, and the decedent's depreciation is never recaptured. If the heir uses the property in a business and depreciates it, only the heir's own depreciation can be recaptured on a later sale. The same two rules apply to §1250 property.

> **Example:** Jordan owns equipment that cost \$40,000, on which he has claimed \$30,000 of depreciation, and that is now worth \$25,000. If Jordan gives it to his daughter and she sells it at once for \$25,000, her \$15,000 gain is all §1245 recapture, because Jordan's depreciation came with his \$10,000 basis. If she inherits it instead, her basis is \$25,000, and the same sale produces no gain at all.

<MultipleChoice id="MCQ-TCP-00689">

Pat gives her son, Drew, a machine she has used in her business. It cost Pat \$50,000, she has claimed \$30,000 of depreciation on it, and it is worth \$35,000 at the time of the gift. Drew uses the machine in his own business, claims \$5,000 of depreciation, and two years later sells it to an unrelated buyer for \$56,000. What amount of Drew's gain is Section 1231 gain?

- [o] \$6,000
  > Drew's gain is ordinary up to all \$35,000 of depreciation, Pat's and his, so only the \$6,000 by which the price exceeds Pat's original cost is §1231 gain.
- \$11,000
  > This recaptures only Pat's \$30,000 of depreciation. Drew's own \$5,000 of depreciation is recaptured too.
- \$36,000
  > This recaptures only Drew's own \$5,000 of depreciation, as if the gift had cleared Pat's. A donee takes over the donor's recapture along with her basis.
- \$41,000
  > This treats the whole gain as §1231 gain. Gain on §1245 property is ordinary income to the extent of the depreciation taken.

Pat's basis at the time of the gift was \$50,000 - \$30,000 = \$20,000, and because the machine was worth more than that, Drew takes it as his basis. After his \$5,000 of depreciation, his basis is \$15,000, and his gain is \$56,000 - \$15,000 = \$41,000. A gift does not trigger recapture, but the donor's depreciation carries over, so Drew's recapture is the lesser of the gain or the \$35,000 of total depreciation: \$35,000 of ordinary income. The remaining \$6,000 is §1231 gain, and Drew's holding period includes Pat's.

```drawing
id: FIG-TCP-01020
# Pat's depreciation comes along with the gift
text: A bar. Drew's gain: $41,000: $30,000 (ordinary: Pat's depreciation), $5,000 (ordinary: Drew's) and $6,000 (Section 1231).
stack max=41000 Drew's gain: $41,000
- dark 30000 $30,000 ;; Ordinary: Pat's depreciation
- gray 5000 $5,000 ;; Ordinary: // Drew's
- green 6000 $6,000 ;; Section // 1231
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00690">

Kai inherits a delivery truck from his father, who used it in his business. The truck cost his father \$60,000, his father claimed \$45,000 of depreciation on it, and it was worth \$30,000 at his father's death. Kai uses the truck in his own business, claims \$6,000 of depreciation, and later sells it to an unrelated buyer for \$32,000. What amount of Kai's gain is Section 1231 gain?

- \$0
  > This carries the father's depreciation over to Kai, the rule for a gift. Property acquired from a decedent takes a basis equal to its value at death, and the decedent's depreciation is never recaptured.
- [o] \$2,000
  > Only Kai's own \$6,000 of depreciation is recaptured, so the rest of the \$8,000 gain is §1231 gain.
- \$6,000
  > This is Kai's §1245 recapture, which is ordinary income, not §1231 gain.
- \$8,000
  > This treats the inheritance as clearing all recapture. Depreciation Kai claims after inheriting the truck is recaptured like any other.

Kai's basis is the truck's \$30,000 value at his father's death, less his own \$6,000 of depreciation, or \$24,000, so his gain is \$32,000 - \$24,000 = \$8,000. His father's \$45,000 of depreciation disappeared at death. Kai's own \$6,000 is recaptured as ordinary income, and the other \$2,000 is §1231 gain. Inherited property is treated as held more than one year, so the truck qualifies as §1231 property however soon Kai sells it.

```drawing
id: FIG-TCP-01021
# Kai's recapture starts over at the father's death
text: Bars to compare. Kai's basis at the death: what the truck was worth: $30,000. Kai sells it for $32,000: $24,000 (basis), $6,000 (recapture) and $2,000. The $2,000 above Kai's first basis is Section 1231 gain.
stack max=32000 Kai's basis at the death: what the truck was worth
- gray 30000 $30,000
stack max=32000 Kai sells it for $32,000
- gray 24000 $24,000 ;; Basis
- dark 6000 $6,000 ;; Recapture
- green 2000 $2,000
small The $2,000 above Kai's first basis is Section 1231 gain.
```

</MultipleChoice>

---

## Section 1250 Depreciation Recapture (Real Property) {/* #section-1250-depreciation-recapture-real-property */}

### The Rule {/* #the-rule-1 */}

**Section 1250** applies to depreciable real property: buildings and their structural components. It is gentler than §1245. It recaptures as ordinary income only **excess depreciation**, the amount by which accelerated depreciation exceeded what straight-line depreciation would have been.

$$
\text{\S 1250 Ordinary Income} = \min(\text{Gain Realized},\ \text{Excess Depreciation})
$$

$$
\text{Excess Depreciation} = \text{Depreciation Taken} - \text{Straight-Line Depreciation}
$$

<Picture name="straight-line-staircase" />

Buildings placed in service after 1986 must be depreciated straight-line: residential rental property over 27.5 years and nonresidential real property over 39 years (31.5 years before May 13, 1993). With no accelerated depreciation, excess depreciation is zero, so **§1250 recapture is usually zero for buildings placed in service after 1986**. You will see it mainly for older buildings that used accelerated methods.

> **Example:** Morgan bought an apartment building in 1985 for \$500,000 (excluding land) and used accelerated depreciation, claiming \$320,000. Straight-line depreciation would have been \$280,000. Ten years after buying it, Morgan sells the building for \$400,000.
>
> - Adjusted basis = \$500,000 - \$320,000 = **\$180,000**
> - Gain = \$400,000 - \$180,000 = **\$220,000**
> - Excess depreciation = \$320,000 - \$280,000 = **\$40,000**, which is §1250 ordinary income
> - The remaining **\$180,000** is §1231 gain, all of it unrecaptured §1250 gain (explained below), because it is less than the \$280,000 of straight-line depreciation

<MultipleChoice id="MCQ-TCP-00691">

Jordan, a sole proprietor, placed a warehouse in service in 2015 at a cost of \$500,000, excluding land, and has claimed \$150,000 of straight-line depreciation on it. In 2027, Jordan sells the warehouse to an unrelated buyer for \$540,000, excluding land. Jordan has no other Section 1231 transactions in 2027. What amount of the gain is Section 1231 gain, and what amount is Section 1250 ordinary income, respectively?

- \$40,000; \$0
  > This counts only the gain above original cost as §1231 gain. The \$150,000 that reflects depreciation is unrecaptured §1250 gain, which is still §1231 gain.
- \$40,000; \$150,000
  > This recaptures all of the depreciation, as §1245 would. Section 1250 recaptures only depreciation in excess of straight-line, and Jordan used straight-line.
- \$160,000; \$30,000
  > This applies §291, which makes 20% of the depreciation-related gain ordinary only for C corporations. Jordan is an individual.
- [o] \$190,000; \$0
  > Straight-line depreciation leaves no excess depreciation to recapture, so the whole \$190,000 gain is §1231 gain.

The warehouse's adjusted basis is \$500,000 - \$150,000 = \$350,000, so the gain is \$540,000 - \$350,000 = \$190,000. Section 1250 recaptures only excess depreciation, the amount above straight-line, and a building placed in service after 1986 must be depreciated straight-line, so there is none. The whole \$190,000 is §1231 gain. Of it, \$150,000, the depreciation taken, is unrecaptured §1250 gain, taxed at up to 25% if the netting produces a net gain.

</MultipleChoice>

### Bonus Depreciation and §179 on Real Property {/* #bonus-depreciation-and-179-on-real-property */}

<Picture name="new-roof" />

Recapture on real property is not only a pre-1987 issue. **Qualified improvement property (QIP)**, the 15-year interior improvements to a nonresidential building, is §1250 property that is eligible for bonus depreciation. The regulations treat bonus depreciation as **not** straight-line, so when the building is sold, the depreciation claimed on the QIP in excess of straight-line is §1250 ordinary income. Real property improvements expensed under **§179**, such as a new roof or HVAC system on a nonresidential building, go further: they are §1245 property to the extent of the §179 deduction, so that amount is recaptured in full.

> **Example:** Avery adds \$100,000 of QIP to an office building and claims 100% bonus depreciation. Avery later sells the building, and \$100,000 of the gain is attributable to the improvements, whose basis is now zero. Straight-line depreciation on them through the date of sale would have been \$20,000. Of the \$100,000 gain, **\$80,000** (\$100,000 - \$20,000) is §1250 ordinary income, and **\$20,000** is unrecaptured §1250 gain.

<MultipleChoice id="MCQ-TCP-00692">

In 2027, Riley, a sole proprietor, sells an office building to an unrelated buyer for \$700,000. It cost \$600,000 in 2012, and Riley has claimed \$230,000 of straight-line depreciation on it. In 2025, Riley added \$90,000 of qualified improvement property and claimed 100% bonus depreciation; straight-line depreciation through the sale would have been \$12,000. All amounts exclude land. What amount of the gain is ordinary income under Section 1250?

- \$0
  > This applies the rule that a building depreciated straight-line has no §1250 recapture. The bonus depreciation on the improvements is not straight-line, so its excess is recaptured.
- \$12,000
  > This is the straight-line depreciation on the improvements, the part that is not excess depreciation. It is unrecaptured §1250 gain, taxed at up to 25%.
- [o] \$78,000
  > The \$90,000 of bonus depreciation exceeds the \$12,000 of straight-line depreciation by \$78,000, and the \$330,000 gain covers it.
- \$90,000
  > This recaptures all of the bonus depreciation, as §1245 would. Section 1250 recaptures only the excess over straight-line.

The adjusted basis is \$600,000 - \$230,000 = \$370,000 for the building and \$0 for the improvements, so the gain is \$700,000 - \$370,000 = \$330,000. The building's straight-line depreciation produces no §1250 recapture. The improvements are §1250 property, and the regulations treat bonus depreciation as not straight-line, so the excess depreciation, \$90,000 - \$12,000 = \$78,000, is ordinary income. Of the remaining \$252,000 of §1231 gain, \$242,000 (the rest of the \$320,000 of depreciation) is unrecaptured §1250 gain, and \$10,000 is taxed at 0%, 15%, or 20%.

```drawing
id: FIG-TCP-01022
# Only the bonus above straight-line is ordinary
text: Bars to compare. Depreciation on the improvements: $90,000: $78,000 (above straight-line) and $12,000 (straight-line). The whole gain: $330,000: $78,000 (ordinary), $242,000 (other depreciation: up to 25%) and $10,000. The last $10,000 is taxed at 0%, 15%, or 20%.
stack max=330000 Depreciation on the improvements: $90,000
- green 78000 $78,000 ;; Above // straight-line
- gray 12000 $12,000 ;; Straight-line
stack max=330000 The whole gain: $330,000
- green 78000 $78,000 ;; Ordinary
- dark 242000 $242,000 ;; Other depreciation: up to 25%
- gray 10000 $10,000
small The last $10,000 is taxed at 0%, 15%, or 20%.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00693">

In 2027, Casey, a sole proprietor, sells a retail building to an unrelated buyer for \$620,000. It cost \$500,000 in 2016, and Casey has claimed \$140,000 of straight-line depreciation on it. In 2025, Casey replaced its roof for \$120,000 and deducted the full cost under Section 179; straight-line depreciation through the sale would have been \$6,000. Of the gain, \$120,000 is attributable to the roof. All amounts exclude land. What amount of the gain is ordinary income?

- \$114,000
  > This recaptures only the §179 deduction in excess of straight-line, the §1250 rule for bonus depreciation on QIP. Real property expensed under §179 is §1245 property to the extent of the deduction, so all of it is recaptured.
- [o] \$120,000
  > The roof is §1245 property to the extent of the \$120,000 §179 deduction, so the gain attributable to it is all ordinary income. The building's straight-line depreciation produces no recapture.
- \$148,000
  > This adds 20% of the building's \$140,000 of straight-line depreciation under §291. That rule applies only to C corporations, and Casey is an individual.
- \$260,000
  > This recaptures the building's straight-line depreciation too, as if the whole building were §1245 property. Only the roof's §179 deduction is recaptured in full.

The building's adjusted basis is \$500,000 - \$140,000 = \$360,000, and the roof's is \$0, so the gain is \$620,000 - \$360,000 = \$260,000. A roof expensed under §179 is §1245 property to the extent of the deduction, so the \$120,000 of gain attributable to it is ordinary income. The rest of the gain, \$140,000, comes from the building, which was depreciated straight-line, so it has no §1250 recapture. That \$140,000 is §1231 gain, all of it unrecaptured §1250 gain because it does not exceed the building's depreciation.

```drawing
id: FIG-TCP-01023
# The roof's write-off comes back as ordinary income
text: A table. Written off, Building: Straight-line; Roof: Section 179. Gain, Building: $140,000; Roof: $120,000. Ordinary income, Building: 0; Roof: 120,000. Section 1231 gain, Building: $140,000; Roof: $0.
table | Building | Roof
- Written off | Straight-line | Section 179
- Gain | $140,000 | $120,000
- Ordinary income | 0 | __120,000__
- (total) Section 1231 gain | $140,000 | $0
```

</MultipleChoice>

### Corporations: The §291 Add-On {/* #corporations-the-291-add-on */}

C corporations get no capital gain rate preference, so the 25% rate discussed next does not apply to them. Instead, **§291** makes a corporation treat **20%** of the depreciation-related gain on real property as ordinary income: 20% of the lesser of the gain or the straight-line depreciation (more precisely, of the excess of what §1245 would have recaptured over the §1250 recapture). The rest is §1231 gain.

> **Example:** Polar Inc., a C corporation, has a storage building that cost \$480,000, excluding land. It has claimed \$150,000 of straight-line depreciation, so its adjusted basis is \$330,000.
>
> | Sale Price | Gain | Lesser of Gain or Depreciation | §291 Ordinary Income (20%) | §1231 Gain |
> |---:|---:|---:|---:|---:|
> | \$550,000 | \$220,000 | \$150,000 | **\$30,000** | \$190,000 |
> | \$420,000 | \$90,000 | \$90,000 | **\$18,000** | \$72,000 |
>
> At the lower price, the gain is less than the depreciation, so the 20% applies to the gain.

When a corporation's building also has §1250 recapture, such as the bonus depreciation above straight-line on an improvement, that part comes out first, because it is already ordinary in full. The 20% then applies only to what is left of the depreciation.

> **Example:** Sun Bear Outfitters Inc., a C corporation, sells a store building at a \$350,000 gain. It has claimed \$260,000 of depreciation on the building and its improvements, \$60,000 of it bonus depreciation above straight-line.
>
> - §1250 recapture = **\$60,000**, all ordinary income
> - §291 amount = 20% × (\$260,000 - \$60,000) = **\$40,000** of ordinary income
> - §1231 gain = \$350,000 - \$60,000 - \$40,000 = **\$250,000**

<MultipleChoice id="MCQ-TCP-00694">

Grizzly Inc., a C corporation, placed a warehouse in service in 2012 at a cost of \$600,000 for the building, excluding land, and has claimed \$200,000 of straight-line depreciation on it. In 2027, Grizzly sells the building to an unrelated buyer for \$700,000. What amount of the gain on the building is Section 1231 gain?

- \$100,000
  > This recaptures all \$200,000 of depreciation, as if the building were §1245 property. A straight-line building is §1250 property, and §291 makes only 20% of the depreciation ordinary.
- \$240,000
  > This applies the 20% to the whole \$300,000 gain. Section 291 takes 20% of the lesser of the gain or the depreciation, here \$200,000.
- [o] \$260,000
  > Section 291 makes 20% of the \$200,000 of depreciation (\$40,000) ordinary income, and the rest of the \$300,000 gain is §1231 gain.
- \$300,000
  > This treats the whole gain as §1231 gain, which is right for an individual's straight-line building but not for a C corporation, which must apply §291.

The building's adjusted basis is \$600,000 - \$200,000 = \$400,000, so the gain is \$300,000. There is no §1250 recapture, because the depreciation was straight-line. Section 291 makes a corporation treat as ordinary income 20% of the excess of what §1245 would have recaptured (the lesser of the \$300,000 gain or the \$200,000 of depreciation) over the §1250 recapture (\$0): 20% × \$200,000 = \$40,000. The other \$260,000 is §1231 gain.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00695">

Bear Co., a C corporation, placed a warehouse in service in 2012. It paid \$1,000,000 for the building and \$200,000 for the land, and it has claimed \$400,000 of straight-line depreciation on the building. In 2027, Bear sells the property to an unrelated buyer for \$900,000, of which \$660,000 is for the building and \$240,000 is for the land. What amount of Bear's gain on the building is recaptured as ordinary income?

- [o] \$12,000
  > Section 291 makes ordinary 20% of the lesser of the building's \$60,000 gain or its \$400,000 of depreciation.
- \$20,000
  > This applies the 20% to the land's \$40,000 gain as well. Land is not depreciable, so §291 reaches only the gain on the building.
- \$60,000
  > This recaptures the building's whole gain, as §1245 would. A straight-line building is §1250 property, and §291 makes only 20% of the depreciation-related gain ordinary.
- \$80,000
  > This takes 20% of all \$400,000 of depreciation. The base is the lesser of the gain or the depreciation, and the gain is only \$60,000.

The building's adjusted basis is \$1,000,000 - \$400,000 = \$600,000, so its gain is \$660,000 - \$600,000 = \$60,000. Straight-line depreciation leaves no §1250 recapture, so §291 makes 20% of the lesser of the \$60,000 gain or the \$400,000 of depreciation ordinary: 20% × \$60,000 = \$12,000. The building's other \$48,000 and the land's \$40,000 gain (\$240,000 - \$200,000) are §1231 gain.

</MultipleChoice>

---

## Unrecaptured Section 1250 Gain {/* #unrecaptured-section-1250-gain */}

### The Rule {/* #the-rule-2 */}

<Picture name="office" />

After any §1250 recapture, the rest of the gain on a building is §1231 gain. For individuals, and for partners and S corporation shareholders who receive their share of it, the part of that gain attributable to depreciation is **unrecaptured §1250 gain**, taxed at a **maximum rate of 25%** rather than 0%, 15%, or 20%.

$$
\text{Unrecaptured \S 1250 Gain} = \min(\text{Gain},\ \text{Total Depreciation}) - \text{\S 1250 Ordinary Income}
$$

For a post-1986 building, §1250 recapture is zero, so unrecaptured §1250 gain is simply the lesser of the gain or the depreciation taken.

Unrecaptured §1250 gain is **still §1231 gain**. It enters the §1231 netting with everything else, and the 25% rate matters only if the netting produces a net gain. When it does, the 25% portion cannot exceed the net §1231 gain, and any lookback recapture comes out of the 25% portion first.

| Layer of Gain on a Building | Character | Maximum Rate |
|---|---|---|
| **1. §1250 recapture** (excess depreciation) | Ordinary income | Ordinary rates |
| **2. Unrecaptured §1250 gain** (rest of the depreciation) | §1231 gain; long-term capital gain if the netting produces a net gain | 25% |
| **3. Remaining gain** (appreciation above original cost) | §1231 gain; long-term capital gain if the netting produces a net gain | 0%, 15%, or 20% |

<Picture name="commercial-building-sold" />

> **Example:** Riley bought a commercial building in 2005 for \$800,000 (excluding land) and claimed \$250,000 of straight-line depreciation. Riley sells it for \$900,000.
>
> - Adjusted basis = \$800,000 - \$250,000 = **\$550,000**
> - Gain = \$900,000 - \$550,000 = **\$350,000**
> - §1250 recapture = **\$0** (straight-line)
> - Unrecaptured §1250 gain = min(\$350,000, \$250,000) = **\$250,000**, at a maximum 25%
> - Remaining gain = **\$100,000**, at 0%, 15%, or 20%
>
> All \$350,000 is §1231 gain. If Riley has no other §1231 transactions and no prior §1231 losses, \$250,000 is taxed at up to 25% and \$100,000 at the regular capital gain rates. If Grizzly Inc., a C corporation, had sold the same building, §291 would make 20% × \$250,000 = \$50,000 ordinary income, and the other \$300,000 would be §1231 gain.

```drawing
id: FIG-TCP-00134
# Who sells the building decides the tax
text: The same $350,000 gain on a building with $250,000 of straight-line depreciation. If Riley, an individual, sells it, $250,000 is taxed at up to 25% and $100,000 at 0%, 15%, or 20%. If Grizzly Inc., a C corporation, sells it, $50,000 is ordinary income and $300,000 is Section 1231 gain.
stack max=350000 Riley sells it
- gray 250000 $250,000 ;; Taxed at up to 25%
- green 100000 $100,000 ;; At 0%, 15%, // or 20%
stack max=350000 Grizzly Inc., a corporation, sells it
- dark 50000 $50,000 ;; Ordinary
- green 300000 $300,000 ;; Section 1231 gain
```

:::tip[Exam Tip]

For post-1986 buildings, §1250 recapture is almost always zero, so the real issue is **unrecaptured §1250 gain**: the depreciation taken, capped at the gain, taxed at up to 25% for individuals. For corporations, think §291 instead.

:::

<MultipleChoice id="MCQ-TCP-00696">

In 2027, Quinn, who is single, sells two business properties held more than one year to unrelated buyers: an office building with \$200,000 of straight-line depreciation at a \$250,000 gain and land used as a parking lot at a \$90,000 loss. Quinn has had no other Section 1231 transactions in 2027 or the prior five years. What amount of Quinn's 2027 gain is taxed at a maximum rate of 25%?

- \$0
  > This confuses §1250 recapture, which is zero for straight-line depreciation, with unrecaptured §1250 gain, the part of the §1231 gain that reflects depreciation.
- \$50,000
  > This is the building's gain above the depreciation, the layer taxed at 0%, 15%, or 20%. The 25% layer is the part of the gain that reflects depreciation.
- \$110,000
  > This subtracts the whole land loss from the depreciation layer. The 25% portion is the lesser of the unrecaptured §1250 gain or the net §1231 gain, so the loss reduces it only to the extent the net gain falls below \$200,000.
- [o] \$160,000
  > The building's unrecaptured §1250 gain is \$200,000, but the 25% portion cannot exceed the \$160,000 net §1231 gain.

The building has no §1250 recapture, so its whole \$250,000 gain is §1231 gain, of which \$200,000, the lesser of the gain or the depreciation, is unrecaptured §1250 gain. Netting with the \$90,000 land loss leaves a \$160,000 net §1231 gain, all long-term capital gain because there is no lookback recapture. The 25% portion is limited to the net §1231 gain, so all \$160,000 is taxed at up to 25%, and nothing is left for the 0%, 15%, and 20% rates.

```drawing
id: FIG-TCP-01024
# The land's loss uses up the low-rate gain first
text: Bars to compare. The building's gain: $250,000: $200,000 (at up to 25%) and $50,000 (at 0%, 15%, or 20%). After the land's loss: $160,000: $160,000 (at up to 25%) and $90,000 (the loss).
stack max=250000 The building's gain: $250,000
- gray 200000 $200,000 ;; At up to 25%
- dark 50000 $50,000 ;; At 0%, 15%, // or 20%
stack max=250000 After the land's loss: $160,000
- green 160000 $160,000 ;; At up to 25%
- (hatch) 90000 $90,000 ;; The loss
```

</MultipleChoice>

### Capital Losses and the 25% Layer {/* #capital-losses-and-the-25-layer */}

<Picture name="share-drop" />

A net §1231 gain that survives the netting and the lookback joins the taxpayer's other capital gains and losses on Schedule D, so a capital loss from another source, such as a loss on stock, can also affect how much of the gain is taxed at 25%. Which gain it reduces depends on the loss:

- **A net short-term capital loss, or a capital loss carryover,** reduces the gains taxed at the **highest rates first**: 28% gain (collectibles), then unrecaptured §1250 gain, and only then gain taxed at 0%, 15%, or 20%.
- **A long-term loss on stock from the same year** belongs to the 0%, 15%, and 20% group, so it reduces that group's gain first. Only a loss left over after that moves on to the 28% gain and then to the 25% gain.

The ordering for a short-term loss favors the taxpayer, because each dollar of loss removes a dollar of gain from the 25% layer rather than from the 15% or 20% layer. Lookback recapture also comes out of the 25% layer first, but it turns that gain into ordinary income rather than removing it.

> **Example:** Robin sells an office building used in her business at a \$100,000 gain, of which \$70,000 is unrecaptured §1250 gain, and has no other §1231 transactions and no lookback. She also has a \$25,000 short-term capital loss on stock. Her net capital gain is \$75,000. The loss reduces the 25% layer to \$45,000, and the other \$30,000 is taxed at 0%, 15%, or 20%.

If Robin had held the stock for more than one year, her net capital gain would still be \$75,000, but the loss would come out of the other group. The 25% layer would stay at \$70,000, and only \$5,000 would be left for the lower rates. At a 15% rate, the short-term loss saves her 25% of \$25,000, or \$6,250, and the long-term loss saves 15% of it, or \$3,750.

```drawing
id: FIG-TCP-01193
# The same loss comes out of a different layer
text: Robin's $100,000 gain is $70,000 taxed at up to 25% and $30,000 at 0%, 15%, or 20%. A $25,000 short-term loss on stock leaves $45,000 and $30,000. A $25,000 long-term loss leaves $70,000 and $5,000.
stack max=100000 The building's gain
- gray 70000 $70,000 ;; At up to 25%
- dark 30000 $30,000 ;; At lower rates
stack max=100000 After a short-term loss
- gray 45000 $45,000 ;; At up to 25%
- (hatch) 25000 $25,000 ;; __The loss__
- dark 30000 $30,000 ;; At lower rates
stack max=100000 After a long-term loss
- gray 70000 $70,000 ;; At up to 25%
- (hatch) 25000 $25,000 ;; __The loss__
- dark 5000 $5,000
```

So each loss of the year, or of an earlier one, has its own place in a building's gain:

| The loss | Where it comes out first | What becomes of that gain |
|---|---|---|
| **§1231 loss on another asset this year** | The gain taxed at 0%, 15%, or 20%; the 25% layer shrinks only once the net §1231 gain is smaller than it | Gone |
| **Nonrecaptured §1231 losses** of the prior five years (the lookback) | The 25% layer | Turns into ordinary income |
| **Net short-term capital loss, or a capital loss carryover** | 28% gain, then the 25% layer | Gone |
| **Long-term loss on stock this year** | The gain taxed at 0%, 15%, or 20% | Gone |

None of them reduces §1250 recapture, which was ordinary income before the netting began.

<MultipleChoice id="MCQ-TCP-00697">

In 2027, Taylor, who is single, sells a warehouse used in his business at a \$90,000 gain, \$60,000 of it unrecaptured Section 1250 gain, and stock held for 6 months at a \$20,000 loss. He has no other Section 1231 transactions, capital gains, or capital losses, and no Section 1231 losses in the prior five years. What amount of Taylor's gain is taxed at a maximum rate of 25%?

- \$30,000
  > This is the gain left for the 0%, 15%, and 20% rates. The 25% layer is the unrecaptured §1250 gain less the short-term loss.
- [o] \$40,000
  > The \$20,000 short-term capital loss reduces the 25% layer first, leaving \$40,000 of the \$60,000.
- \$60,000
  > This uses the loss to reduce the gain taxed at the regular rates, as a long-term loss on stock would. A net short-term loss reduces the highest-rate gains first, so it comes out of the 25% layer.
- \$70,000
  > This taxes Taylor's entire net capital gain at 25%. Only the unrecaptured §1250 gain, after the loss, is in the 25% layer.

The warehouse produces a \$90,000 net §1231 gain, all long-term capital gain because there is no lookback, and \$60,000 of it is unrecaptured §1250 gain. The \$20,000 short-term loss nets against it, for a net capital gain of \$70,000. With no 28% gain to absorb it, the loss reduces the unrecaptured §1250 gain first: \$60,000 - \$20,000 = \$40,000 is taxed at up to 25%, and the other \$30,000 at 0%, 15%, or 20%.

</MultipleChoice>

---

## Putting It Together: The Order of Operations {/* #putting-it-together-the-order-of-operations */}

<Picture name="three-assets-on-the-lawn" />

When a taxpayer sells business property during the year, characterize the results in this order:

1. **Compute the gain or loss** on each asset.
2. **Apply recapture** to each asset sold at a gain: §1245 (all depreciation), §1250 (excess depreciation), and, for corporations, §291. Recapture is ordinary income. If the buyer is the seller's controlled entity, §1239 makes the entire gain on property the buyer can depreciate ordinary, not just the recapture. A controlled entity is a corporation in which the seller owns more than 50% of the stock by value, or a partnership in which the seller owns more than 50% of the capital or profits, counting interests owned constructively, such as a family member's. Section 1239 does not reach land or other property the buyer cannot depreciate (see [Related Party Transactions](/textbooks/tcp/property-transactions/related-party-transactions)).
3. **Treat the rest as §1231 gain or loss** for business property held more than one year. For buildings sold by noncorporate taxpayers, note how much of the §1231 gain is unrecaptured §1250 gain.
4. **Net all §1231 gains and losses.** A net loss is ordinary, and you are done.
5. **Apply the lookback rule** to a net gain: it is ordinary income to the extent of nonrecaptured net §1231 losses from the prior 5 years.
6. **Tax the rest as long-term capital gain.** The 25% portion is the unrecaptured §1250 gain, limited to the net §1231 gain and reduced first by any lookback recapture. The balance is taxed at 0%, 15%, or 20%.

> **Example:** Dana, a sole proprietor, sells three business assets this year, all held more than one year. Dana has \$20,000 of nonrecaptured net §1231 losses from two years ago.
>
> | Asset | Type | Cost | Depreciation | Adjusted Basis | Sale Price | Gain (Loss) |
> |---|---|---|---|---|---|---|
> | Equipment | §1245 | \$200,000 | \$80,000 | \$120,000 | \$185,000 | \$65,000 |
> | Building | §1250, post-1986 | \$500,000 | \$150,000 | \$350,000 | \$575,000 | \$225,000 |
> | Land | §1231 | \$100,000 | \$0 | \$100,000 | \$70,000 | (\$30,000) |
>
> **Step 1, recapture.** The equipment's \$65,000 gain is less than its \$80,000 of depreciation, so all \$65,000 is §1245 ordinary income. The building used straight-line depreciation, so it has no §1250 recapture.
>
> **Step 2, §1231 gains and losses.** The building's entire \$225,000 gain is §1231 gain, of which \$150,000 (the depreciation taken) is unrecaptured §1250 gain. The land produces a \$30,000 §1231 loss.
>
> **Step 3, netting.** \$225,000 - \$30,000 = \$195,000 net §1231 gain.
>
> **Step 4, lookback.** \$20,000 of the net gain is ordinary income. The remaining \$175,000 is long-term capital gain.
>
> **Step 5, rate layers.** The 25% portion is \$150,000 (less than the \$195,000 net gain) minus the \$20,000 lookback, or \$130,000. The other \$45,000 is taxed at 0%, 15%, or 20%.
>
> | Component | Amount | Character |
> |---|---|---|
> | §1245 recapture | \$65,000 | Ordinary income |
> | §1231 lookback recapture | \$20,000 | Ordinary income |
> | Unrecaptured §1250 gain | \$130,000 | Long-term capital gain, maximum 25% |
> | Other net §1231 gain | \$45,000 | Long-term capital gain, 0%, 15%, or 20% |
> | **Total** | **\$260,000** | Equals \$65,000 + \$225,000 - \$30,000 |
>
> The prior \$20,000 of §1231 losses is now fully recaptured, so none carries into future lookback years.

```drawing
id: FIG-TCP-00135
# Two steps shrink Dana's capital gain
text: Dana's net Section 1231 gain, step by step. The building's gain is $225,000. The land's loss takes away $30,000, and the lookback for old losses turns $20,000 into ordinary income. That leaves $175,000 of long-term capital gain.
bridge h=420 $
- (start) Building | 225000
- Land loss | -30000
- Old losses | -20000
- (total) Capital gain | 175000
```

What if Dana had sold the land at a \$100,000 loss? The net §1231 gain would be \$225,000 - \$100,000 = \$125,000, which is less than the building's \$150,000 of unrecaptured §1250 gain. The 25% portion is then limited to \$125,000, and the lookback takes \$20,000 of it, so \$105,000 is taxed at up to 25% and nothing is left for the lower rates. The equipment's \$65,000 of recapture is ordinary income either way, because the land's loss never reaches it.

<MultipleChoice id="MCQ-TCP-00698">

Bear Co., a C corporation, sells three business assets to unrelated buyers in 2027, all held more than one year:

| Asset | Depreciation taken | Gain (loss) |
|---|---:|---:|
| Equipment | \$80,000 | \$50,000 |
| Warehouse (straight-line) | 150,000 | 200,000 |
| Land | 0 | (40,000) |

Bear's 2024 return reported a net Section 1231 loss of \$15,000, and Bear had no other Section 1231 gains or losses from 2022 through 2026. What total amount of ordinary income does Bear report from these sales?

- \$55,000
  > This subtracts the land loss from the ordinary income. The land loss is a §1231 loss, netted against the §1231 gain left after recapture.
- \$65,000
  > This leaves out the §291 amount on the warehouse. A corporation treats 20% of the lesser of the gain or the depreciation on a building as ordinary income.
- \$80,000
  > This stops after recapture and §291. The net §1231 gain is also ordinary to the extent of the \$15,000 of nonrecaptured §1231 losses from 2024.
- [o] \$95,000
  > The \$50,000 of §1245 recapture, the \$30,000 §291 amount, and \$15,000 of lookback recapture are all ordinary income.

Recapture comes first. The equipment's \$50,000 gain is less than its depreciation, so all of it is §1245 recapture. The warehouse has no §1250 recapture, but §291 makes 20% × \$150,000 = \$30,000 ordinary, leaving \$170,000 of §1231 gain. Netting with the \$40,000 land loss gives a \$130,000 net §1231 gain, and the lookback makes \$15,000 of it ordinary. Ordinary income is \$50,000 + \$30,000 + \$15,000 = \$95,000, and the other \$115,000 is long-term capital gain.

```drawing
id: FIG-TCP-01025
# Three rules fill the ordinary column
text: A table. Equipment, all recapture, Ordinary: $50,000; Long-term: $0. Warehouse, Section 291, Ordinary: 30,000; Long-term: 170,000. Land loss, Ordinary: 0; Long-term: (40,000). Lookback for 2024, Ordinary: 15,000; Long-term: (15,000). Total, Ordinary: $95,000; Long-term: $115,000.
table | Ordinary | Long-term
- Equipment, all recapture | $50,000 | $0
- Warehouse, Section 291 | 30,000 | 170,000
- Land loss | 0 | (40,000)
- Lookback for 2024 | 15,000 | (15,000)
- (total) Total | $95,000 | $115,000
```

</MultipleChoice>

---

## Section 1244 Small Business Stock {/* #section-1244-small-business-stock */}

### The Rule {/* #the-rule-3 */}

<Picture name="investor-in-closed-startup" />

Investors in a small corporation that fails would normally have a capital loss, usable only against capital gains plus \$3,000 a year. **Section 1244** turns that loss into an **ordinary loss**, up to an annual limit, so it can offset salary and other ordinary income right away.

| Requirement | Detail |
|---|---|
| **Issuing corporation** | A domestic corporation (C or S) |
| **Capitalization limit** | Total money and property the corporation received for stock, as of the time the stock is issued, did not exceed **\$1,000,000** |
| **Consideration** | Issued for money or property, **not services** (and not in exchange for other stock or securities) |
| **Original holder** | Only an individual (or a partnership) who acquired the stock **directly from the corporation** qualifies; later buyers do not |
| **Active business** | For the 5 years before the loss (or the corporation's life, if shorter), more than **50%** of gross receipts came from sources other than passive income such as rents, royalties, dividends, and interest |

| Filing Status | Maximum Ordinary Loss Per Year |
|---|--:|
| Single, head of household, or married filing separately | **\$50,000** |
| Married filing jointly | **\$100,000** |

These amounts are fixed in the statute. Any loss above the annual limit is a capital loss.

> **Example:** Alex, who is single, bought 1,000 shares of qualifying §1244 stock directly from Honey Entertainment Inc. for \$80,000 and later sells all of it for \$15,000.
>
> - Loss = \$15,000 - \$80,000 = **(\$65,000)**
> - §1244 ordinary loss = **\$50,000** (single limit)
> - Capital loss = **\$15,000** (long-term, assuming Alex held the shares more than 1 year)
>
> Alex deducts the \$50,000 against ordinary income. The \$15,000 capital loss offsets capital gains first, then up to \$3,000 of ordinary income, with any rest carried forward.

If Sam and Priya, who file jointly, had invested \$40,000 each in §1244 stock that became worthless, their entire \$80,000 loss would be ordinary, because it is within the \$100,000 joint limit.

```drawing
id: FIG-TCP-00136
# The limit cuts off Alex's loss, not Sam and Priya's
text: Two losses on Section 1244 stock. Alex, who is single, loses $65,000: $50,000 is an ordinary loss, and $15,000 is a capital loss. Sam and Priya, who file jointly, lose $80,000, and all of it is ordinary, because their limit is $100,000.
stack max=80000 Alex, single, loses $65,000
- green 50000 $50,000 ;; Ordinary loss
- gray 15000 $15,000 ;; Capital loss
stack max=80000 Sam and Priya, joint, lose $80,000
- green 80000 $80,000 ;; Ordinary loss
```

Because the limit is for each year, an investor who can still sell may use two of them. Had Alex sold 600 of the 1,000 shares in December and the other 400 in January at the same price, the loss would be \$39,000 in the first year and \$26,000 in the second. Each is under \$50,000, so all \$65,000 would be ordinary. Stock that has already become worthless gives no such choice, because the whole loss falls in one year.

```drawing
id: FIG-TCP-01188
# Two sales, two limits
text: Alex's $65,000 loss on Section 1244 stock. Sold all at once, $50,000 is ordinary and $15,000 is capital. Sold in two parts, $39,000 in December and $26,000 in January, all of it is ordinary.
stack max=65000 All the shares in December
- green 50000 $50,000 ;; Ordinary
- gray 15000 $15,000 ;; Capital
stack max=65000 600 shares in December, 400 in January
- green 39000 $39,000 ;; Ordinary, this year
- green 26000 $26,000 ;; Ordinary, next year
```

:::caution

Watch for facts that knock out §1244: stock received for **services**, a corporation whose capitalization exceeded \$1,000,000 when the stock was issued, or shares **bought from another shareholder** rather than from the corporation.

:::

<MultipleChoice id="MCQ-TCP-00699">

In 2021, Cub Outfitters Inc., a domestic operating company that had received \$800,000 in total for its stock, issued shares to Sam for \$90,000. In 2027, they became worthless, and Sam's spouse, Priya, sold for \$5,000 shares of Sloth Security Inc. that she had bought from a founder for \$40,000 in 2022. Sloth otherwise meets every Section 1244 requirement. What amount of ordinary loss can the couple deduct on their joint return for 2027 under Section 1244?

- \$50,000
  > This applies the \$50,000 limit for single filers. On a joint return, the limit is \$100,000.
- [o] \$90,000
  > Sam's \$90,000 loss on stock issued to him by a qualifying corporation is ordinary and within the \$100,000 joint limit. Priya's loss is capital, because she did not buy her shares from the corporation.
- \$100,000
  > This adds Priya's \$35,000 loss to Sam's and caps the total at the joint limit. Only an original holder of §1244 stock gets an ordinary loss.
- \$125,000
  > This treats both losses as ordinary, with no annual limit. Priya's shares do not qualify, and the joint limit is \$100,000.

Sam acquired his shares directly from Cub for money, and Cub's capitalization was within \$1,000,000, so his \$90,000 loss qualifies. Worthless stock is treated as sold on the last day of the year. The \$90,000 is within the \$100,000 annual limit for a joint return, so all of it is ordinary. Priya bought her Sloth shares from a founder, not from Sloth, so her \$35,000 loss is a long-term capital loss, deductible against capital gains and then up to \$3,000 of ordinary income.

```drawing
id: FIG-TCP-01026
# Whom the shares were bought from decides the loss
text: A table. Bought from, Sam's Cub stock: Cub itself; Priya's Sloth stock: A founder. Loss, Sam's Cub stock: $90,000; Priya's Sloth stock: $35,000. Kind of loss, Sam's Cub stock: Ordinary; Priya's Sloth stock: Long-term capital.
table | Sam's Cub stock | Priya's Sloth stock
- Bought from | __Cub itself__ | A founder
- Loss | $90,000 | $35,000
- (total) Kind of loss | Ordinary | Long-term capital
[phone]
table | Sam | Priya
- Stock | Cub | Sloth
- Bought from | __Cub itself__ | A founder
- Loss | $90,000 | $35,000
- (total) Kind | Ordinary | Capital
```

</MultipleChoice>

### Worthless Stock {/* #worthless-stock */}

<Picture name="worthless" />

An investor whose stock becomes **completely worthless** has a loss without selling anything. The Code treats the stock as sold for nothing on the **last day of the taxable year** in which it becomes worthless. The loss is a capital loss unless §1244 applies, and the deemed sale date also sets the holding period: stock bought in September that becomes worthless the following April produces a long-term loss, because the holding period runs to December 31. A partial decline in value is not deductible until the stock is sold. Because it can be hard to tell when stock became worthless, a taxpayer has 7 years, rather than the usual 3, to claim a refund for a worthless securities loss.

Corporations get one more exception. A domestic corporation that owns at least 80% of the voting power and 80% of the value of another corporation deducts that subsidiary's worthless stock as an **ordinary loss**, provided more than 90% of the subsidiary's gross receipts for all its years came from active sources rather than rents, royalties, dividends, interest, annuities, and gains on securities. Without the exception, the loss would be capital, and a corporation can deduct capital losses only against capital gains.

> **Example:** Grizzly Inc. owns 100% of Cub Supply Inc., a retailer whose receipts have all come from sales. When Cub fails, Grizzly's \$300,000 basis in its stock is an ordinary loss. Had Grizzly owned 60% of Cub, the same loss would be capital, usable only against Grizzly's capital gains.

<MultipleChoice id="MCQ-TCP-00700">

In September 2026, Morgan, who is single, paid \$30,000 for shares of Honey Supply Inc. that she bought from another shareholder. In April 2027, Honey stops operating, and its shares become worthless. Morgan sells no stock in 2027. Which of the following describes Morgan's loss on the shares?

- A short-term capital loss for 2027
  > This measures the holding period to April 2027, when the shares became worthless. Worthless stock is treated as sold on the last day of the year, so Morgan held it more than one year.
- An ordinary loss for 2027
  > This applies §1244, which helps only an original holder who bought the shares from the corporation. Morgan bought hers from another shareholder.
- No deductible loss until she sells
  > This requires a sale. Stock that becomes completely worthless is treated as sold for nothing on the last day of the year.
- [o] A long-term capital loss for 2027
  > The shares are treated as sold on December 31, 2027, more than one year after Morgan bought them, and §1244 does not apply because she is not an original holder.

A security that becomes completely worthless during the year is treated as sold for \$0 on the last day of that year. Morgan's holding period runs from September 2026 to December 31, 2027, more than one year, so her \$30,000 loss is a long-term capital loss for 2027. She bought the shares from another shareholder rather than from Honey, so §1244 cannot make the loss ordinary. With no capital gains, she deducts \$3,000 against ordinary income for 2027 and carries the rest forward.

```drawing
id: FIG-TCP-01027
# The sale is dated December 31, not April
text: A timeline. September 2026: Morgan buys. April 2027: Shares worthless. December 31, 2027: Treated as sold for $0. A period: Held more than one year: long-term.
timeline 0..16
- 0 w=420 September 2026 ;; Morgan buys
- 7 w=420 April 2027 ;; Shares worthless
- 16 w=420 __December 31, 2027__ ;; Treated as sold for $0
- span green 0..16 Held more than one year: long-term
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00701">

Bear Co. owns 85% of the voting stock and 85% of the value of Kodiak Corp., a manufacturer whose gross receipts have always come entirely from sales of its products. Bear and Kodiak file separate returns. In 2027, Kodiak's stock becomes worthless; Bear's basis in it is \$400,000. Bear also has \$50,000 of capital gains in 2027. What amount of loss on the Kodiak stock can Bear deduct for 2027?

- \$0
  > This disallows the loss as one between related parties. The related party rule disallows losses on sales to related persons, and worthlessness is not a sale to anyone.
- \$50,000
  > This treats the loss as a capital loss, which a corporation can deduct only against capital gains. Stock of an 80%-owned operating subsidiary produces an ordinary loss.
- \$53,000
  > This treats the loss as capital and adds the \$3,000 an individual may deduct against ordinary income. Corporations get no \$3,000 allowance, and this loss is ordinary anyway.
- [o] \$400,000
  > Bear owns at least 80% of Kodiak's vote and value, and Kodiak's receipts all come from active sources, so the whole loss is ordinary.

A domestic corporation that owns at least 80% of the voting power and value of a subsidiary, more than 90% of whose gross receipts have come from active sources, treats the subsidiary's worthless stock as an ordinary loss. Bear meets both tests, so it deducts all \$400,000 against its ordinary income for 2027. Its \$50,000 of capital gains is unaffected and remains taxable.

```drawing
id: FIG-TCP-01028
# Kodiak's stock passes both tests for an ordinary loss
text: Questions in order. Does Bear own at least 80%? (85% of the votes and the value). If no: Capital loss. Are over 90% of receipts active? (All come from product sales). If no: Capital loss. At the end: A $400,000 ordinary loss.
fork
- Does Bear own at least 80%? ;; 85% of the votes and the value | No > Capital loss
- Are over 90% of receipts active? ;; All come from product sales | No > Capital loss
- (end) A $400,000 ordinary loss
```

</MultipleChoice>

---

## Section 1202 Qualified Small Business Stock {/* #section-1202-qualified-small-business-stock */}

<Picture name="seed-to-big-tree" />

Section 1244 helps when a small business fails. **Section 1202** helps when it succeeds. A noncorporate taxpayer who sells **qualified small business stock (QSBS)** can exclude some or all of the gain. QSBS is stock of a domestic C corporation acquired at original issuance for money, property, or services, where the corporation's gross assets did not exceed a limit when the stock was issued and at least 80% of its assets are used in an active qualified business. Most service businesses, such as health, law, accounting, and consulting, cannot qualify.

OBBBA expanded the exclusion for stock acquired after July 4, 2025. These changes have been eligible for testing since July 1, 2026.

| Rule | Stock Acquired After July 4, 2025 | Older Stock |
|---|---|---|
| **Exclusion** | 50% if held at least 3 years, 75% at 4 years, 100% at 5 years or more | Requires more than 5 years; the percentage depends on when the stock was acquired (100% for stock acquired after September 27, 2010) |
| **Per-issuer gain cap** | Greater of \$15,000,000 (indexed after 2026; \$15,480,000 for 2027) or 10 times basis | Greater of \$10,000,000 or 10 times basis |
| **Gross assets limit at issuance** | \$75,000,000 (indexed after 2026; \$77,390,000 for 2027) | \$50,000,000 |

The excluded gain on the newer stock is not an AMT preference. When a partial exclusion applies, the part of the gain left taxable is taxed at a maximum 28% rate.

> **Example:** Casey buys newly issued QSBS from Grizzly Inc., a manufacturer, in September 2025 for \$1,000,000 and sells it in October 2029, more than 4 years but less than 5 years later, for \$5,000,000. The \$4,000,000 gain is well under the per-issuer cap. Of the gain, 75% (\$3,000,000) is excluded, and the remaining \$1,000,000 is taxed at a maximum 28%. Had Casey held the stock for at least 5 years, the entire gain would have been excluded.

```drawing
id: FIG-TCP-00137
# Each year past the third frees more of the gain
text: The share of gain excluded on small business stock acquired after July 4, 2025. Held at least 3 years, 50%. Held at least 4 years, 75%, as Casey did, so $3,000,000 of the $4,000,000 gain is excluded. Held 5 years or more, 100%.
columns h=420 max=100 lines=2
- gray 3 years | 50%
- green 4 years // Casey | 75%
- gray 5 years // or more | 100%
```

The purchase date decides which column of the table applies, and the older column has no partial steps. Say that Morgan and Jordan each paid \$200,000 for newly issued QSBS of Bear Co., Morgan in May 2025 and Jordan in August 2025, and both sell in January 2030 for \$1,200,000. Each has a \$1,000,000 gain. Morgan has held the stock longer, about 4 years and 8 months, but it was acquired by July 4, 2025, so it needs more than 5 years, and Morgan excludes nothing. Jordan, past 4 years under the newer rule, excludes 75%, or \$750,000. Morgan could wait until the 5 years have passed, or roll the gain into other QSBS under §1045 (below).

```drawing
id: FIG-TCP-01189
# Morgan held longer and excludes nothing
text: Two sales of the same small business stock in January 2030, each at a $1,000,000 gain. Morgan bought in May 2025, under the older rule, and excludes none of it. Jordan bought in August 2025, under the newer rule, and excludes $750,000, with $250,000 taxed.
stack max=1000000 Morgan: bought in May 2025, before the change
- gray 1000000 $1,000,000 ;; Taxed
stack max=1000000 Jordan: bought in August 2025, after the change
- green 750000 $750,000 ;; Excluded
- gray 250000 $250,000 ;; Taxed
```

<MultipleChoice id="MCQ-TCP-00702">

In September 2025, Riley paid \$500,000 for newly issued common stock of Panda Industries Inc., a domestic C corporation that manufactures furniture. Panda's gross assets were \$30 million when the stock was issued, and it meets the active business requirement. Riley plans to sell all of the shares in November 2029 for \$2,500,000. What amount of the gain will Riley exclude from gross income under Section 1202?

- \$0
  > This applies the older rule, which requires a holding period of more than 5 years. Stock acquired after July 4, 2025, earns a partial exclusion after 3 years.
- \$500,000
  > This is the 25% of the gain that remains taxable, not the 75% that is excluded.
- \$1,000,000
  > This uses the 50% exclusion for stock held at least 3 years. Riley will have held the stock more than 4 years, which raises the exclusion to 75%.
- [o] \$1,500,000
  > Riley will have held the stock at least 4 years but less than 5, so 75% of the \$2,000,000 gain is excluded.

Riley's gain will be \$2,500,000 - \$500,000 = \$2,000,000, well under the per-issuer cap. For stock acquired after July 4, 2025, the exclusion is 50% after 3 years, 75% after 4, and 100% after 5. A sale in November 2029, about 4 years and 2 months after the purchase, excludes \$1,500,000, and the other \$500,000 is taxed at a maximum 28% rate. Holding the shares until September 2030, 5 years after the purchase, would exclude the entire gain.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00703">

In August 2025, Avery paid \$3,000,000 for newly issued common stock of Polar Inc., a domestic C corporation that manufactures outdoor gear. Polar's gross assets were \$60 million when the stock was issued, and it meets the active business requirement. In September 2030, Avery sells all of the shares for \$38,000,000. Avery has never sold any other Polar stock. Assume the indexed per-issuer dollar cap for 2030 is \$16,500,000. What amount of Avery's gain is included in gross income?

- \$0
  > This excludes the whole gain. The exclusion is limited to the per-issuer cap, here 10 times Avery's basis.
- [o] \$5,000,000
  > The cap is the greater of the dollar cap or 10 times the \$3,000,000 basis, so \$30,000,000 of the \$35,000,000 gain is excluded.
- \$18,500,000
  > This limits the exclusion to the dollar cap. The cap is the greater of the dollar cap or 10 times basis, and 10 times basis is larger.
- \$35,000,000
  > This applies the \$50,000,000 gross assets limit for older stock. For stock issued after July 4, 2025, the limit is \$75,000,000, so Polar's stock qualifies.

Avery's gain is \$38,000,000 - \$3,000,000 = \$35,000,000. Polar's \$60 million of gross assets is within the \$75,000,000 limit for stock issued after July 4, 2025, and Avery held the stock more than 5 years, so the exclusion is 100%, up to the per-issuer cap. The cap is the greater of the \$16,500,000 dollar cap or 10 × \$3,000,000 = \$30,000,000. Avery excludes \$30,000,000, and the other \$5,000,000 is long-term capital gain.

```drawing
id: FIG-TCP-01029
# Ten times Avery's basis beats the dollar cap
text: Columns. Dollar cap: $16,500,000. 10 times the basis: $30,000,000. Avery's gain: $35,000,000. The $5,000,000 of gain over the higher cap is taxed.
columns h=360 $
- gray Dollar cap | 16500000
- green 10 times // the basis | 30000000
- gray Avery's gain | 35000000
small The $5,000,000 of gain over the higher cap is taxed.
```

</MultipleChoice>

### Rolling Over QSBS Gain (§1045) {/* #rolling-over-qsbs-gain-1045 */}

<Picture name="swap-startup-for-startup" />

The §1202 exclusion rewards patience: stock acquired after July 4, 2025, earns nothing until it has been held 3 years, and older stock needs more than 5. An investor who sells QSBS sooner can still put off the gain under **§1045** by reinvesting in other QSBS. A noncorporate taxpayer who has held the stock more than 6 months may elect to recognize gain only to the extent the amount realized exceeds the cost of replacement QSBS bought within **60 days** of the sale. The gain not recognized reduces the basis of the replacement stock, so it is deferred rather than forgiven, and the replacement stock's holding period includes the old stock's, so the clock toward the §1202 exclusion keeps running.

> **Example:** Drew sells QSBS of Grizzly Inc., held 2 years, for \$900,000; his basis is \$300,000. Within 60 days he buys \$900,000 of newly issued QSBS of Polar Inc. and makes the election. He recognizes no gain, and his basis in the Polar stock is \$900,000 - \$600,000 = \$300,000. Had he reinvested only \$700,000, he would have recognized \$200,000 of gain.

<MultipleChoice id="MCQ-TCP-00704">

In October 2025, Jordan paid \$400,000 for newly issued stock of Bear Co. that is qualified small business stock. In December 2026, he sells it for \$1,000,000. Within 60 days, he pays \$800,000 for newly issued qualified small business stock of Polar Inc. and elects to roll the gain over into the Polar stock. What amount of gain does Jordan recognize on the sale of the Bear stock?

- [o] \$200,000
  > Jordan recognizes gain equal to the \$200,000 of sale proceeds he did not reinvest, and the other \$400,000 of gain is deferred.
- \$300,000
  > This applies the 50% §1202 exclusion, which requires a holding period of at least 3 years. Jordan held the Bear stock about 14 months.
- \$400,000
  > This is the gain Jordan defers, not the gain he recognizes. Gain is recognized only to the extent the amount realized exceeds the cost of the replacement stock.
- \$600,000
  > This recognizes the whole gain. The §1045 election defers gain to the extent Jordan reinvests in other QSBS within 60 days.

Jordan's gain is \$1,000,000 - \$400,000 = \$600,000. He held the stock more than 6 months, so §1045 lets him recognize gain only to the extent the amount realized exceeds the cost of replacement QSBS bought within 60 days: \$1,000,000 - \$800,000 = \$200,000. The other \$400,000 of gain is deferred and reduces his basis in the Polar stock to \$800,000 - \$400,000 = \$400,000. Jordan held the Bear stock only about 14 months, so §1202 excludes nothing on this sale.

```drawing
id: FIG-TCP-01030
# Only the money that Jordan kept is taxed
text: Bars to compare. Jordan gets $1,000,000 for the Bear stock: $800,000 (put into Polar stock) and $200,000 (kept). The same $1,000,000: $400,000 (basis), $400,000 (gain that waits) and $200,000 (gain taxed).
stack max=1000000 Jordan gets $1,000,000 for the Bear stock
- gray 800000 $800,000 ;; Put into Polar stock
- dark 200000 $200,000 ;; Kept
stack max=1000000 The same $1,000,000
- gray 400000 $400,000 ;; Basis
- (hatch) 400000 $400,000 ;; Gain that waits
- green 200000 $200,000 ;; Gain taxed
```

</MultipleChoice>

---

## Installment Sales (IRC §453) {/* #installment-sales-irc-453 */}

### The Rule {/* #the-rule-4 */}

<Picture name="tractor-paid-in-parts" />

An **installment sale** is a sale of property in which at least one payment is received after the year of sale. The installment method matches tax to cash: the seller recognizes gain **in proportion to the payments received**, rather than all in the year of sale. It applies automatically unless the seller elects out.

$$
\text{Gross Profit} = \text{Selling Price} - \text{Adjusted Basis} - \text{Selling Expenses}
$$

$$
\text{Contract Price} = \text{Selling Price} - \text{Mortgage Assumed by Buyer} + \text{Excess of Mortgage over Basis}
$$

$$
\text{Gross Profit Percentage} = \frac{\text{Gross Profit}}{\text{Contract Price}}
$$

$$
\text{Gain Recognized in a Year} = \text{Payments Received} \times \text{Gross Profit Percentage}
$$

A mortgage the buyer assumes is not a payment, except for any part that exceeds the seller's basis (plus selling expenses). That excess is treated as a payment received in the year of sale.

### Basic Installment Sale {/* #basic-installment-sale */}

> **Example:** Taylor sells investment land with an adjusted basis of \$60,000 for \$200,000. The buyer pays \$40,000 at closing and \$40,000 a year for the next 4 years. There are no selling expenses.
>
> - Gross profit = \$200,000 - \$60,000 = \$140,000
> - Contract price = \$200,000 (no mortgage)
> - Gross profit percentage = \$140,000 ÷ \$200,000 = **70%**
>
> Taylor recognizes \$40,000 × 70% = **\$28,000** of gain in each of the 5 years, \$140,000 in total.

<MultipleChoice id="MCQ-TCP-00705">

In 2027, Casey sells investment land with an adjusted basis of \$90,000 to an unrelated buyer for \$300,000 and pays \$15,000 of commissions and closing costs. The buyer pays \$60,000 at closing and gives a note for the rest, payable in four annual installments of \$60,000 beginning in 2028, with interest above the applicable federal rate. Casey does not elect out of the installment method. What amount of gain does Casey recognize in 2027?

- [o] \$39,000
  > Gross profit is \$300,000 - \$90,000 - \$15,000 = \$195,000, which is 65% of the \$300,000 contract price, and 65% of the \$60,000 payment is \$39,000.
- \$42,000
  > This leaves the selling expenses out of gross profit, giving a 70% gross profit percentage. Selling expenses reduce gross profit.
- \$60,000
  > This treats the whole payment as gain. Each payment is partly a recovery of basis, so only the gross profit percentage of it is gain.
- \$195,000
  > This recognizes the whole gain in the year of sale. The installment method applies automatically unless the seller elects out.

Gross profit is the selling price less the adjusted basis and selling expenses: \$300,000 - \$90,000 - \$15,000 = \$195,000. With no mortgage, the contract price is the \$300,000 selling price, so the gross profit percentage is 65%. Casey recognizes 65% × \$60,000 = \$39,000 in 2027 and the same amount as each later installment arrives, \$195,000 in all. Interest on the note is ordinary income, reported separately.

```drawing
id: FIG-TCP-01031
# Every payment is 65% gain
text: Columns. 2027: $21,000 (Basis and selling costs), $39,000 (Gain). 2028: $21,000 (Basis and selling costs), $39,000 (Gain). 2029: $21,000 (Basis and selling costs), $39,000 (Gain). 2030: $21,000 (Basis and selling costs), $39,000 (Gain). 2031: $21,000 (Basis and selling costs), $39,000 (Gain).
columns h=360 $ stacked
- (legend) gray Basis and selling costs
- (legend) green Gain
- 2027 | 21000 | 39000
- 2028 | 21000 | 39000
- 2029 | 21000 | 39000
- 2030 | 21000 | 39000
- 2031 | 21000 | 39000
[phone]
stack max=300000 The $300,000 price
- gray 105000 $105,000 ;; Basis and // selling costs
- green 195000 $195,000 ;; Gain: 65%
stack max=60000 Each of five $60,000 payments
- gray 21000 $21,000 ;; Basis // and costs
- green 39000 $39,000 ;; Gain: 65%
```

</MultipleChoice>

### Installment Sale with a Mortgage {/* #installment-sale-with-a-mortgage */}

> **Example:** Panda Industries sells a commercial building with an adjusted basis of \$200,000 for \$500,000. The buyer assumes Panda's \$150,000 mortgage, pays \$50,000 at closing, and pays the remaining \$300,000 at \$100,000 a year for 3 years.
>
> - The mortgage (\$150,000) does not exceed basis (\$200,000), so none of it is a payment.
> - Gross profit = \$500,000 - \$200,000 = **\$300,000**
> - Contract price = \$500,000 - \$150,000 = **\$350,000**
> - Gross profit percentage = \$300,000 ÷ \$350,000 = **85.71%** (6/7)
>
> | Year | Payment | Gain Recognized |
> |---|---|---|
> | Year 1 (closing) | \$50,000 | \$42,857 |
> | Year 2 | \$100,000 | \$85,714 |
> | Year 3 | \$100,000 | \$85,714 |
> | Year 4 | \$100,000 | \$85,714 |
> | **Total** | **\$350,000** | **\$300,000** (after rounding) |

<MultipleChoice id="MCQ-TCP-00706">

In 2027, Kai sells investment land with an adjusted basis of \$200,000 to an unrelated buyer for \$500,000. The buyer assumes Kai's \$100,000 mortgage on the land, pays \$80,000 at closing, and gives a note for the remaining \$320,000, payable in four annual installments beginning in 2028, with adequate stated interest. There are no selling expenses. What amount of gain does Kai recognize in 2027?

- \$40,000
  > This subtracts the mortgage from the gross profit as well as from the contract price. Gross profit is the selling price less basis; only the contract price excludes the mortgage.
- \$48,000
  > This divides the gross profit by the \$500,000 selling price. The contract price excludes a mortgage the buyer assumes, so the percentage is 75%, not 60%.
- [o] \$60,000
  > Gross profit of \$300,000 divided by the \$400,000 contract price is 75%, and 75% of the \$80,000 received at closing is \$60,000.
- \$108,000
  > This treats the assumed mortgage as a payment received at closing, at a 60% percentage based on the selling price. A mortgage the buyer assumes is not a payment unless it exceeds the seller's basis.

Gross profit is \$500,000 - \$200,000 = \$300,000. The \$100,000 mortgage does not exceed Kai's \$200,000 basis, so it is not a payment, and the contract price is \$500,000 - \$100,000 = \$400,000. The gross profit percentage is \$300,000 ÷ \$400,000 = 75%. Kai recognizes 75% × \$80,000 = \$60,000 in 2027 and 75% of each \$80,000 installment later, \$300,000 in all.

```drawing
id: FIG-TCP-01032
# The mortgage is part of the price but not a payment
text: Bars to compare. The price: $500,000: $400,000 (contract price: cash and note) and $100,000 (mortgage). The contract price: $400,000: $300,000 (gain: 75%) and $100,000 (basis). So 75% of the $80,000 paid in 2027, or $60,000, is gain.
stack max=500000 The price: $500,000
- gray 400000 $400,000 ;; Contract price: cash and note
- (hatch) 100000 $100,000 ;; Mortgage
stack max=500000 The contract price: $400,000
- green 300000 $300,000 ;; Gain: 75%
- gray 100000 $100,000 ;; Basis
small So 75% of the $80,000 paid in 2027, or $60,000, is gain.
```

</MultipleChoice>

### Mortgage Exceeding Basis {/* #mortgage-exceeding-basis */}

> **Example:** Cub Entertainment sells property with an adjusted basis of \$180,000 for \$400,000, and the buyer assumes Cub's \$250,000 mortgage.
>
> - Excess of mortgage over basis = \$250,000 - \$180,000 = **\$70,000**, treated as a Year 1 payment
> - Gross profit = \$400,000 - \$180,000 = **\$220,000**
> - Contract price = \$400,000 - \$250,000 + \$70,000 = **\$220,000**
> - Gross profit percentage = \$220,000 ÷ \$220,000 = **100%**
>
> Every dollar Cub receives, including the \$70,000 deemed payment, is gain.

```drawing
id: FIG-TCP-01190
# Part of the mortgage counts as a payment
text: The $400,000 price of Cub Entertainment's property. Of the $250,000 mortgage that the buyer assumes, $180,000 is covered by Cub's basis and is not a payment, and the $70,000 above the basis is a payment in Year 1. The other $150,000 is cash. The $70,000 and the $150,000 make up the $220,000 contract price, and all of it is gain.
stack max=400000 Price: $400,000
- gray 180000 $180,000 ;; Mortgage, up to basis
- dark 70000 $70,000 ;; Mortgage // above basis
- green 150000 $150,000 ;; Cash
small The $70,000 and the cash are the contract price: $220,000, all of it gain
```

<MultipleChoice id="MCQ-TCP-00707">

In 2027, Jordan sells investment land with an adjusted basis of \$150,000 to an unrelated buyer for \$500,000. The buyer assumes Jordan's \$250,000 mortgage on the land, pays \$50,000 at closing, and gives a note for the remaining \$200,000, payable in four annual installments beginning in 2028, with adequate stated interest. There are no selling expenses. What amount of gain does Jordan recognize in 2027?

- \$35,000
  > This ignores the mortgage in excess of basis and divides the gross profit by the selling price. The excess is a payment, and the contract price includes it.
- \$50,000
  > This applies the 100% gross profit percentage to the cash but leaves out the \$100,000 of mortgage in excess of basis, which is treated as a payment in the year of sale.
- \$100,000
  > This counts the mortgage in excess of basis but leaves out the \$50,000 of cash received at closing.
- [o] \$150,000
  > The \$100,000 by which the mortgage exceeds basis is a deemed payment, and the gross profit percentage is 100%, so the \$50,000 of cash and the deemed payment are all gain.

Gross profit is \$500,000 - \$150,000 = \$350,000. The buyer assumes a \$250,000 mortgage, which exceeds Jordan's basis by \$100,000, and that excess is treated as a payment in the year of sale. The contract price is \$500,000 - \$250,000 + \$100,000 = \$350,000, so the gross profit percentage is 100%. In 2027 Jordan recognizes the \$50,000 of cash plus the \$100,000 deemed payment, or \$150,000, and each later \$50,000 installment is all gain.

```drawing
id: FIG-TCP-01033
# The mortgage above basis counts as a payment
text: Bars to compare. The mortgage: $250,000: $150,000 (up to Jordan's basis) and $100,000 (above basis). Payments in 2027: $150,000, all of it gain: $100,000 (mortgage above basis) and $50,000 (cash).
stack max=250000 The mortgage: $250,000
- gray 150000 $150,000 ;; Up to Jordan's basis
- green 100000 $100,000 ;; Above basis
stack max=250000 Payments in 2027: $150,000, all of it gain
- green 100000 $100,000 ;; Mortgage above basis
- dark 50000 $50,000 ;; Cash
```

</MultipleChoice>

### Depreciation Recapture Is Never Deferred {/* #depreciation-recapture-is-never-deferred */}

<Picture name="building-and-four-payments" />

All §1245 and §1250 recapture is recognized **in the year of sale**, even if no cash is received that year. Only the gain above the recapture can be spread over the payments. The recapture is added to basis when computing the gross profit percentage, so it is not taxed twice. Unrecaptured §1250 gain is different: it is not recapture, so it is spread over the payments like other §1231 gain, and the regulations treat it as received first, ahead of gain taxed at 0%, 15%, or 20%.

> **Example:** Quinn sells equipment (§1245 property) for \$300,000. It cost \$220,000, and \$120,000 of depreciation was taken, so its adjusted basis is \$100,000. The buyer pays \$100,000 at closing and \$100,000 in each of the next 2 years.
>
> - Gain = \$300,000 - \$100,000 = **\$200,000**
> - §1245 recapture = min(\$200,000, \$120,000) = **\$120,000**, all ordinary income in Year 1
> - Gain eligible for the installment method = \$200,000 - \$120,000 = **\$80,000**
> - Gross profit percentage = \$80,000 ÷ \$300,000 = **26.67%**
>
> | Year | Payment | Installment Gain | §1245 Recapture | Total Gain Recognized |
> |---|---|---|---|---|
> | Year 1 | \$100,000 | \$26,667 | \$120,000 | \$146,667 |
> | Year 2 | \$100,000 | \$26,667 | \$0 | \$26,667 |
> | Year 3 | \$100,000 | \$26,667 | \$0 | \$26,667 |
> | **Total** | **\$300,000** | **\$80,000** (after rounding) | **\$120,000** | **\$200,000** |

```drawing
id: FIG-TCP-00138
# All of the recapture is taxed in Year 1
text: Quinn's gain by year on an installment sale with three payments of $100,000. The $120,000 of depreciation recapture is all taxed in Year 1. The other $80,000 is spread evenly, about $26,667 in each of Years 1, 2, and 3.
columns h=460 $ stacked
- (legend) green Spread over the payments
- (legend) dark Recapture
- Year 1 | 26667 | 120000
- Year 2 | 26667
- Year 3 | 26667
```

Compare the tax with the cash before the price is agreed. If Quinn pays 35% on ordinary income and 15% on §1231 gain, the Year 1 tax is \$120,000 × 35% + \$26,667 × 15%, or about \$46,000, nearly half of the \$100,000 received. With only \$30,000 down and the rest in later years, the tax on the recapture alone, \$42,000, would be more than the buyer had paid. So a seller with a lot of recapture needs a down payment that at least covers the tax.

The 25% gain on a building changes the order of the gain, not its timing:

> **Example:** Avery, an individual, sells a building, depreciated straight-line, for \$360,000, payable in four equal payments of \$90,000 beginning in the year of sale. The gain is \$180,000, of which \$60,000 is unrecaptured §1250 gain.
>
> - Gross profit percentage = \$180,000 ÷ \$360,000 = **50%**, so each payment carries \$45,000 of gain
> - Year 1: all \$45,000 is unrecaptured §1250 gain, taxed at up to 25%
> - Year 2: the last \$15,000 of unrecaptured §1250 gain, then \$30,000 at 0%, 15%, or 20%
> - Years 3 and 4: \$45,000 a year at 0%, 15%, or 20%
>
> This assumes that Avery has no other §1231 transactions and no lookback.

```drawing
id: FIG-TCP-01191
# The 25% gain comes out first
text: Avery's gain on the building, $45,000 with each of four payments. In Year 1, all $45,000 is taxed at up to 25%. In Year 2, $15,000 is taxed at up to 25% and $30,000 at 0%, 15%, or 20%. In Years 3 and 4, all $45,000 a year is taxed at 0%, 15%, or 20%.
stack max=45000 Year 1
- dark 45000 $45,000 ;; Up to 25%
stack max=45000 Year 2
- dark 15000 $15,000 ;; Up to 25%
- green 30000 $30,000 ;; 0%, 15%, or 20%
stack max=45000 Years 3 and 4, each
- green 45000 $45,000 ;; 0%, 15%, or 20%
```

<MultipleChoice id="MCQ-TCP-00708">

In 2027, Avery sells business equipment (Section 1245 property) to an unrelated buyer for \$200,000. The equipment cost \$180,000, and Avery has claimed \$100,000 of depreciation, so its adjusted basis is \$80,000. The buyer pays \$50,000 at closing in 2027 and \$50,000 in each of 2028, 2029, and 2030, with adequate stated interest. What amount of gain does Avery recognize in 2027?

- \$30,000
  > This applies the installment method to the whole \$120,000 gain (60% of the \$50,000 payment). Depreciation recapture cannot be deferred.
- \$100,000
  > This reports the recapture but leaves out the installment gain on the \$50,000 received in 2027.
- [o] \$105,000
  > All \$100,000 of recapture is recognized in 2027, plus 10% of the \$50,000 payment for the remaining \$20,000 of gain.
- \$120,000
  > This recognizes the whole gain in the year of sale. Only the recapture is accelerated; the \$20,000 above it is reported as the payments arrive.

Avery's gain is \$200,000 - \$80,000 = \$120,000. The first \$100,000, equal to the depreciation taken, is §1245 recapture, all ordinary income in 2027. The recapture is added to basis in computing gross profit, so the gross profit percentage is (\$200,000 - \$80,000 - \$100,000) ÷ \$200,000 = 10%. Each \$50,000 payment brings \$5,000 of §1231 gain, so Avery recognizes \$100,000 + \$5,000 = \$105,000 in 2027 and \$5,000 in each later year.

</MultipleChoice>

### When the Installment Method Is Not Available {/* #when-the-installment-method-is-not-available */}

| Transaction | Reason |
|---|---|
| Sales of **inventory** and other dealer dispositions | Gain recognized in full at sale (limited exceptions for farm property and timeshares) |
| Sales of **publicly traded stock or securities** | Readily marketable, so gain is recognized in full |
| Sales at a **loss** | The method applies only to gains |
| The **recapture** part of the gain | Recognized in full in the year of sale |
| **Depreciable property sold to a controlled entity** (a related person under §1239) | All payments are treated as received in the year of sale, unless tax avoidance was not a principal purpose |

<MultipleChoice id="MCQ-TCP-00709">

In 2027, Derek makes four sales, each for a note payable over five years with adequate stated interest. Which of the following may Derek report under the installment method?

- Shares of a publicly traded company held as an investment
  > Stock or securities traded on an established market cannot use the installment method, so the gain is recognized in the year of sale.
- Investment land, sold at a loss to an unrelated buyer
  > The installment method spreads gain only. A loss is recognized in the year of sale.
- Business equipment, sold to a corporation he owns entirely
  > Depreciable property sold to a controlled entity is treated as paid for in full in the year of sale, unless Derek shows that avoiding tax was not a principal purpose.
- [o] Investment land, sold at a gain to his adult daughter
  > A sale to a family member can use the installment method. The related party rule accelerates the gain only if the daughter resells within 2 years.

The installment method reports a gain as payments arrive when at least one payment is received after the year of sale. It is not available for publicly traded stock or securities, for losses, or, generally, for depreciable property sold to a controlled entity, where all payments are treated as received in the year of sale. A gain on land sold to a child qualifies, although the second disposition rule would accelerate Derek's remaining gain if his daughter resold the land within 2 years.

```drawing
id: FIG-TCP-01034
# Three of Derek's sales drop out along the way
text: Questions in order. Is there a gain? If no: Out: land sold at a loss. Is it publicly traded stock? If yes: Out: the investment shares. Is it depreciable, sold to his own company? If yes: Out: the equipment. At the end: In: land sold to the daughter.
fork
- Is there a gain? | No > Out: land sold at a loss
- Is it publicly traded stock? | Yes > Out: the investment shares
- Is it depreciable, sold to his own company? | Yes > Out: the equipment
- (end) In: land sold to the daughter
```

</MultipleChoice>

### Related Party Installment Sales {/* #related-party-installment-sales */}

<Picture name="quick-resale-in-the-family" />

Installment sales between family members invite a simple abuse: the seller defers gain while the related buyer resells the property for cash right away. Under the **second disposition rule** of §453(e), if a related buyer (as defined by the §267 and §318 attribution rules) resells the property within **2 years** of the first sale, the original seller is treated as receiving, at the time of the resale, the lesser of the resale price or the original contract price, minus the payments already received.

> **Example:** Derek sells land with a basis of \$50,000 to his daughter Jamie for \$150,000: \$30,000 down and the rest over 4 years. Derek's gross profit percentage is \$100,000 ÷ \$150,000 = 66.67%, so he reports \$20,000 of gain in the year of sale. Six months later, Jamie resells the land to an unrelated buyer for \$155,000.
>
> - Deemed payment to Derek = lesser of \$155,000 or \$150,000, minus the \$30,000 already received = **\$120,000**
> - Gain Derek recognizes that year = \$120,000 × 66.67% = **\$80,000**
>
> All \$100,000 of Derek's gain is now recognized. Jamie's later installment payments are tax-free to Derek.

:::danger

The second disposition rule is a common trap. The exceptions are narrow: a resale after the death of either party, an involuntary conversion, or a showing that neither sale had a principal purpose of avoiding tax.

:::

<MultipleChoice id="MCQ-TCP-00710">

On March 1, 2026, Riley sells investment land with an adjusted basis of \$60,000 to her son, Blake, for \$200,000: \$50,000 at closing and \$37,500 each March 1 for four years, with adequate stated interest. On January 10, 2027, Blake sells the land to an unrelated buyer for \$180,000 in cash, and on March 1, 2027, he pays Riley the first installment. No exception to the related party rule applies. What amount of gain does Riley recognize in 2027?

- [o] \$91,000
  > Riley is treated as having received the \$180,000 resale price, which is less than the contract price, minus the \$50,000 received in 2026. That \$130,000 times her 70% gross profit percentage is \$91,000.
- \$105,000
  > This uses the \$200,000 contract price. Riley is treated as receiving the lesser of the resale price or the contract price, and here the resale price is lower.
- \$117,250
  > This taxes the March 2027 installment on top of the deemed payment. Payments received by the end of the year count toward the amount treated as received, so they are not taxed twice.
- \$126,000
  > This applies the gross profit percentage to the whole resale price. The \$50,000 Riley received and reported in 2026 is subtracted first.

Riley's gross profit percentage is (\$200,000 - \$60,000) ÷ \$200,000 = 70%, so she recognized 70% × \$50,000 = \$35,000 in 2026. Her son resold the land within 2 years, so by the end of 2027 she is treated as having received the lesser of the \$180,000 resale price or the \$200,000 contract price, less the \$50,000 received in 2026. That \$130,000, which includes the \$37,500 installment, brings 70% × \$130,000 = \$91,000 of gain in 2027. Later installments are not taxed until Blake's total payments exceed \$180,000.

```drawing
id: FIG-TCP-01035
# The son's resale counts as money paid to Riley
text: A bar. The $200,000 price, as Riley is treated as receiving it: $50,000 (2026), $130,000 (2027: up to the $180,000 resale price) and $20,000 (later). Of each amount, 70% is gain: $91,000 in 2027.
stack max=200000 The $200,000 price, as Riley is treated as receiving it
- gray 50000 $50,000 ;; 2026
- green 130000 $130,000 ;; 2027: up to the $180,000 resale price
- (hatch) 20000 $20,000 ;; Later
small Of each amount, 70% is gain: $91,000 in 2027.
```

</MultipleChoice>

### Farmland Sold to Farmers (§1062) {/* #farmland-sold-to-farmers-1062 */}

OBBBA added a separate election for sales of qualified farmland to a qualified farmer in tax years beginning after July 4, 2025. The seller may pay the net income tax on the gain in **four equal annual installments**. The land must have been farmed, or leased to a farmer, for substantially all of the 10 years before the sale, and it must carry a 10-year covenant restricting it to farming. The election defers payment of the tax, not recognition of the gain, so it is not the §453 installment method.

<MultipleChoice id="MCQ-TCP-00711">

In 2027, Jordan sells farmland with a basis of \$500,000 to a qualified farmer for \$1,500,000 in cash. Jordan has leased it to farmers for 15 years, and its deed restricts it to farming for 10 more. Jordan makes the election for sales of qualified farmland. Which of the following describes how the \$1,000,000 gain is taxed?

- [o] The gain is recognized in 2027, and the tax is paid over four years
  > The election defers payment of the tax on the gain, in four equal annual installments, not recognition of the gain.
- The gain is recognized in 2027, and all of the tax is due with that return
  > That is the result without the election. The §1062 election lets Jordan pay the tax on the gain in four equal annual installments.
- One-fourth of the gain is recognized in each year from 2027 through 2030
  > This spreads the gain itself over four years. The election spreads only the payment of the tax; the whole gain is recognized in the year of sale.
- The gain is excluded if the land is used for farming for 10 more years
  > This treats the 10-year farming covenant as a condition for an exclusion. The covenant is a requirement for the election, which only defers payment of the tax.

Jordan's sale qualifies: the land was leased to farmers for substantially all of the 10 years before the sale, the buyer is a qualified farmer, and the land carries a 10-year covenant restricting it to farming. The election lets Jordan pay the net income tax on the \$1,000,000 gain in four equal annual installments. It does not defer or exclude the gain, which is all recognized in 2027, and because the buyer paid in cash, the §453 installment method does not apply either.

</MultipleChoice>

### Electing Out of the Installment Method {/* #electing-out-of-the-installment-method */}

<Picture name="tax-return" />

The installment method applies automatically, but a seller may elect out of it and report the entire gain in the year of sale. The election is made by reporting the full gain on a timely filed return for that year, including extensions, and once made it can be revoked only with the IRS's consent. The buyer's note counts as part of the amount realized, so the principal the buyer pays later is generally a tax-free recovery of the note's basis. Interest on the note is still taxed as it is received or accrued.

Paying tax before the cash arrives makes sense when the gain is cheap to report now. A seller with capital losses that would otherwise go unused, or with unusually low income this year, can absorb the gain at little cost, and a seller who expects higher rates later may prefer this year's. The classic case is a C corporation, whose capital losses offset only capital gains and carry forward only 5 years.

> **Example:** Grizzly Inc. has a \$150,000 capital loss carryover that expires at the end of the year. It sells land held as an investment, with a basis of \$100,000, for \$400,000: \$80,000 at closing and a note for the rest. Under the installment method, its gross profit percentage is 75%, so it would recognize only \$60,000 of gain this year, and \$90,000 of the carryover would expire unused. By electing out, Grizzly recognizes the full \$300,000 gain this year and uses the whole carryover against it.

<MultipleChoice id="MCQ-TCP-00712">

In 2027, Polar Inc., a C corporation, sells investment land with a basis of \$150,000 to an unrelated buyer for \$500,000: \$100,000 at closing and a \$400,000 note payable in four equal annual installments beginning in 2028, with adequate stated interest. Polar has a \$120,000 capital loss carryover from 2022 and makes a timely election out of the installment method. What amount of gain does Polar recognize in 2027?

- \$70,000
  > This applies the installment method: 70% of the \$100,000 received at closing. Electing out puts the whole gain in the year of sale.
- \$100,000
  > This treats the cash received in 2027 as the gain. Electing out recognizes the entire gain, with the buyer's note counted in the amount realized.
- \$230,000
  > This subtracts the capital loss carryover. The carryover reduces Polar's net capital gain, but the gain recognized on the sale is still \$350,000.
- [o] \$350,000
  > Electing out recognizes the entire gain in the year of sale, even though \$400,000 of the price will be paid later.

Polar's gain is \$500,000 - \$150,000 = \$350,000. Under the installment method, its gross profit percentage would be \$350,000 ÷ \$500,000 = 70%, so it would recognize only \$70,000 in 2027, and \$50,000 of its expiring carryover would go unused. By electing out on its timely filed return, Polar recognizes all \$350,000 in 2027. The carryover offsets \$120,000 of it, the principal Polar collects from 2028 on is a recovery of the note's basis, and the interest is taxable as it accrues.

```drawing
id: FIG-TCP-01036
# Electing out uses the carryover before it expires
text: Bars to compare. Electing out: $350,000 of gain in 2027: $120,000 (offset by the carryover) and $230,000 (not offset). Installment method: $70,000 of gain in 2027: $70,000 (offset) and $50,000 (carryover that expires unused).
stack max=350000 Electing out: $350,000 of gain in 2027
- green 120000 $120,000 ;; Offset by the carryover
- gray 230000 $230,000 ;; Not offset
stack max=350000 Installment method: $70,000 of gain in 2027
- green 70000 $70,000 ;; Offset
- (hatch) 50000 $50,000 ;; Carryover that expires unused
```

</MultipleChoice>

### Selling or Giving Away an Installment Note {/* #selling-or-giving-away-an-installment-note */}

<Picture name="note-for-cash" />

The gain an installment sale defers rides on the buyer's note, so a seller who parts with the note gives up the deferral. Under §453B, when the holder sells, exchanges, gives away, or cancels an installment obligation, the deferred gain is recognized at once. The gain or loss is the difference between the note's basis and either the amount realized, for a sale or exchange, or the note's fair market value, for a gift or any other disposition. The note's basis is its unpaid balance less the gain that would be reported if it were paid in full, and the gain has the same character as the gain on the property originally sold. Canceling a note is a disposition too, and when the buyer is related to the seller, the note's value is treated as no less than its face amount, so forgiving a child's note triggers all of the deferred gain.

Two transfers carry the deferral over instead. A note that passes at the holder's death goes to the heir, who reports the gain as the payments arrive. The deferred gain is income in respect of a decedent, so the note gets no step-up in basis. A transfer to a spouse, or to a former spouse incident to a divorce, also leaves the deferral in place, with the spouse treated as the seller would have been.

> **Example:** Alex sold investment land with a basis of \$200,000 for \$500,000, taking \$100,000 at closing and a \$400,000 note. Before collecting any principal, Alex sells the note to a bank for \$370,000.
>
> 1. **Gross profit percentage:** \$300,000 ÷ \$500,000 = 60%
> 2. **Basis of the note:** \$400,000 - 60% × \$400,000 = \$160,000
> 3. **Gain recognized:** \$370,000 - \$160,000 = **\$210,000**, a long-term capital gain because Alex held the land for years
>
> Had Alex given the note to a niece when it was worth \$370,000, the gain would be the same.

<MultipleChoice id="MCQ-TCP-00713">

In 2025, Avery sold investment land held for 10 years, with a basis of \$240,000, to an unrelated buyer for \$600,000: \$120,000 at closing and a \$480,000 note payable in four equal annual installments beginning in 2026, with adequate stated interest. Avery used the installment method and collected the 2026 installment. In January 2027, she gives the note, then worth \$340,000, to her daughter. What amount of gain does Avery recognize on the gift?

- [o] \$196,000
  > A gift is a disposition of the note, so Avery recognizes its \$340,000 value less its \$144,000 basis, which is the \$360,000 unpaid balance less the 60% of it still deferred.
- \$204,000
  > This applies the 60% gross profit percentage to the note's value. The gain is the value less the note's basis, which is the unpaid balance less the gain still deferred.
- \$216,000
  > This is the gain still deferred on the \$360,000 unpaid balance. For a gift, the gain is measured by the note's fair market value, not its face amount.
- \$340,000
  > This treats the note's whole value as gain. The note carries \$144,000 of Avery's basis in the land, which she recovers without tax.

Avery's gross profit percentage is (\$600,000 - \$240,000) ÷ \$600,000 = 60%. After the 2026 installment, the unpaid balance is \$360,000, and the note's basis is that balance less the gain still deferred: \$360,000 - 60% × \$360,000 = \$144,000. Giving the note away is a disposition other than a sale, so Avery recognizes its \$340,000 fair market value less its basis, or \$196,000, a long-term capital gain like the gain on the land. Only a transfer at death, or to a spouse, would have carried the deferral over.

```drawing
id: FIG-TCP-01037
# The gift brings in the gain that was waiting
text: Bars to compare. Still owed on the note: $360,000: $144,000 (basis) and $216,000 (gain not yet taxed). The note is worth $340,000: $144,000 (basis) and $196,000 (taxed in 2027).
stack max=360000 Still owed on the note: $360,000
- gray 144000 $144,000 ;; Basis
- (hatch) 216000 $216,000 ;; Gain not yet taxed
stack max=360000 The note is worth $340,000
- gray 144000 $144,000 ;; Basis
- green 196000 $196,000 ;; Taxed in 2027
```

</MultipleChoice>

---

## Reviewing Asset Disposition Schedules {/* #reviewing-asset-disposition-schedules */}

<Picture name="marked-return" />

The blueprint also asks you to review a client's schedule of asset dispositions and the source data behind it, to confirm the amount and character of every gain and loss and to resolve the discrepancies tax software flags. The review applies this chapter's rules in order: find every disposition, confirm the amount realized and the tax basis, then apply the related party rules, recapture, §1231 netting, and the lookback. [How to Review Asset Disposition Schedules](./how-to-review-asset-disposition-schedules.md) shows how to work the review and maps each kind of disposition to Form 4797 and Schedule D, and [Review Exercise: Asset Disposition Schedules](./reviewing-asset-disposition-schedules.md) works two full exercises with planted errors.

---

## Summary {/* #summary */}

| Concept | Key Rule |
|---|---|
| **Digital assets** | Property, not currency; capital assets when held for investment; exchanges are taxable |
| **§1231 property** | Depreciable and real property used in business, held more than 1 year |
| **§1231 netting** | Net gain is long-term capital gain; net loss is ordinary |
| **§1231 lookback** | Net gain is ordinary to the extent of nonrecaptured §1231 losses from the prior 5 years |
| **§1245 recapture** | Ordinary income up to **all** depreciation, including bonus and §179 |
| **§1250 recapture** | Ordinary income up to **excess** depreciation; usually zero for buildings placed in service after 1986, but bonus depreciation on QIP counts as excess |
| **§291** | Corporations treat 20% of the depreciation-related gain on buildings as ordinary |
| **Unrecaptured §1250 gain** | Depreciation portion of §1231 gain on buildings; maximum 25% for individuals; limited to net §1231 gain and reduced first by lookback recapture |
| **§1244 stock** | Ordinary loss up to \$50,000 (\$100,000 MFJ) a year; excess is capital |
| **§1202 stock** | Gain exclusion; for stock acquired after July 4, 2025, 50%, 75%, or 100% after 3, 4, or 5 years |
| **Installment sales** | Gain = payments × gross profit percentage; recapture is recognized in the year of sale |
| **Related party installment sales** | Resale by a related buyer within 2 years accelerates the seller's gain; no installment method for depreciable property sold to a controlled entity |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00714">

In 2023, Riley's father bought 1 bitcoin as an investment for \$30,000. In May 2027, when the bitcoin is worth \$90,000, he gives it to Riley, and no gift tax is due. In July 2027, Riley exchanges the bitcoin for ether worth \$100,000. What amount and character of gain does Riley recognize on the exchange?

- \$0
  > This treats an exchange of one digital asset for another as a nontaxable swap. Trading one digital asset for another is a taxable disposition.
- \$10,000 long-term capital gain
  > This gives Riley a basis equal to the bitcoin's value when she received it, the rule for inherited property. A donee takes the donor's basis when the property is worth more than that basis at the time of the gift.
- \$70,000 short-term capital gain
  > This starts Riley's holding period when she received the gift. A donee who takes the donor's basis also takes the donor's holding period.
- [o] \$70,000 long-term capital gain
  > Riley takes her father's \$30,000 basis and his holding period, which began in 2023, so the gain is long-term.

Exchanging the bitcoin for ether is a sale of the bitcoin for the ether's \$100,000 value. Because the bitcoin was worth more than her father's basis when he gave it to her, Riley takes his \$30,000 basis, and her gain is \$100,000 - \$30,000 = \$70,000. A donee who takes the donor's basis adds the donor's holding period to her own, so Riley is treated as holding the bitcoin since 2023, and the gain is long-term capital gain. Her basis in the ether is \$100,000.

```drawing
id: FIG-TCP-01038
# The father's basis and his years come with the gift
text: A timeline. 2023: The father pays $30,000. May 2027: Gift to Riley. July 2027: Exchanged at $100,000. A period: Riley's holding period.
timeline 0..4.2
- 0 w=420 2023 ;; The father pays $30,000
- 3.9 ^ w=420 May 2027 ;; Gift to Riley
- 4.2 w=420 July 2027 ;; Exchanged at $100,000
- span green 0..4.2 Riley's holding period
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00715">

Each of the following assets has been held for three years by the owner described. Which one is Section 1231 property?

- [o] Cattle held for breeding by a rancher
  > Livestock held for breeding, draft, dairy, or sporting purposes is §1231 property once it meets its holding period, which for cattle is 24 months.
- A copyright held by the author who wrote the book
  > A copyright held by the person who created it is excluded from both capital assets and §1231 property, so its sale produces ordinary income.
- Lumber held for sale by a building supply store
  > Lumber held for sale to customers is inventory, which is excluded from §1231, so its sale produces ordinary income.
- Shares of a supplier held by a retailer as an investment
  > Stock held as an investment is a capital asset. Section 1231 covers depreciable property and real property used in a business.

Section 1231 property is depreciable property and real property used in a trade or business and held more than one year, along with timber, coal, and iron ore, unharvested crops sold with the land, and livestock held for draft, breeding, dairy, or sporting purposes for the required period. The rancher's breeding cattle qualify. The author's copyright and the store's lumber are ordinary assets, and the retailer's investment in a supplier's stock is a capital asset.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00716">

Jamie, a sole proprietor, sells three business assets to unrelated buyers in 2027, all held more than one year:

| Asset | Cost | Depreciation taken | Sale price |
|---|---:|---:|---:|
| Equipment | \$120,000 | \$70,000 | \$140,000 |
| Land used as a storage lot | 60,000 | 0 | 105,000 |
| Delivery truck | 50,000 | 30,000 | 10,000 |

In 2024, Jamie deducted a net Section 1231 loss of \$30,000 as an ordinary loss. She had no other Section 1231 gains or losses from 2022 through 2026. What amount of Jamie's 2027 gains is long-term capital gain?

- [o] \$25,000
  > After \$70,000 of §1245 recapture, the §1231 items net to a \$55,000 gain, and the lookback rule makes \$30,000 of it ordinary.
- \$35,000
  > This leaves the truck's \$10,000 loss out of the netting. A loss on depreciable business property held more than one year is a §1231 loss.
- \$55,000
  > This skips the lookback rule. The \$30,000 net §1231 loss deducted in 2024 has not been recaptured, so that much of the 2027 net gain is ordinary income.
- \$95,000
  > This treats the equipment's whole gain as §1231 gain. Gain on equipment is ordinary income to the extent of the \$70,000 of depreciation taken.

Recapture comes first. The equipment's basis is \$50,000, so its gain is \$90,000, of which \$70,000 is §1245 ordinary income and \$20,000 is §1231 gain. The land produces a \$45,000 §1231 gain, and the truck, with a \$20,000 basis, a \$10,000 §1231 loss. The net §1231 gain is \$20,000 + \$45,000 - \$10,000 = \$55,000. Jamie's 2024 loss has not been recaptured, so \$30,000 of the net gain is ordinary income, and the other \$25,000 is long-term capital gain.

```drawing
id: FIG-TCP-01039
# What is left after recapture, a loss, and the lookback
text: A running total: Equipment, after recapture, $20,000; land, plus $45,000; truck loss, minus $10,000; lookback for 2024, minus $30,000; long-term capital gain, $25,000.
bridge h=360 $
- (start) Equipment, // after recapture | 20000
- Land | +45000
- Truck loss | -10000
- Lookback // for 2024 | -30000
- (total) Long-term // capital gain | 25000
[phone]
table | Amount
- Equipment, after recapture | $20,000
- Land | 45,000
- Truck loss | (10,000)
- Lookback for 2024 | (30,000)
- (total) Long-term capital gain | $25,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00717">

In 2027, Grizzly Inc., a C corporation, sells an office building to an unrelated buyer for \$980,000. It cost \$780,000 in 2017, and Grizzly has claimed \$200,000 of straight-line depreciation on it. In 2025, Grizzly added \$75,000 of qualified improvement property and claimed 100% bonus depreciation; straight-line depreciation through the sale would have been \$10,000. Of the gain, \$75,000 is attributable to the improvements. All amounts exclude land. What total amount of the gain is ordinary income?

- \$42,000
  > This is the §291 amount alone. The \$65,000 of excess depreciation on the improvements is §1250 recapture, which is ordinary income as well.
- \$65,000
  > This stops after §1250 recapture, which is the result for an individual. A C corporation also treats 20% of the remaining depreciation-related gain as ordinary under §291.
- [o] \$107,000
  > The \$65,000 of §1250 recapture on the improvements and §291's 20% of the other \$210,000 of depreciation are both ordinary income.
- \$120,000
  > This applies §291 to all \$275,000 of depreciation without first subtracting the \$65,000 of §1250 recapture, so that depreciation is counted twice.

Grizzly's adjusted basis is \$780,000 - \$200,000 = \$580,000 for the building and \$0 for the improvements, so the gain is \$980,000 - \$580,000 = \$400,000. Bonus depreciation is not straight-line, so the excess on the improvements, \$75,000 - \$10,000 = \$65,000, is §1250 recapture. Section 291 then makes ordinary 20% of the excess of what §1245 would have recaptured (the lesser of the gain or the \$275,000 of total depreciation) over the §1250 recapture: 20% × (\$275,000 - \$65,000) = \$42,000. Ordinary income is \$65,000 + \$42,000 = \$107,000, and the other \$293,000 is §1231 gain.

```drawing
id: FIG-TCP-01040
# Two rules make $107,000 of the gain ordinary
text: Bars to compare. All the depreciation: $275,000: $65,000 (bonus above straight-line) and $210,000 (the rest). Ordinary income: $107,000: $65,000 (all of it) and $42,000 (20% of the rest).
stack max=275000 All the depreciation: $275,000
- green 65000 $65,000 ;; Bonus above // straight-line
- gray 210000 $210,000 ;; The rest
stack max=275000 Ordinary income: $107,000
- green 65000 $65,000 ;; All of it
- dark 42000 $42,000 ;; 20% of the rest
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00718">

In 2027, Lee, who is single, sells an office building used in his business since 2010 to an unrelated buyer at a \$300,000 gain, his only Section 1231 transaction that year. Lee has claimed \$180,000 of straight-line depreciation on it. In 2025, he deducted a \$50,000 net Section 1231 loss as an ordinary loss, and he has had no Section 1231 gains since. What amount of the gain is taxed at a maximum rate of 25%?

- \$50,000
  > This is the lookback recapture, which is ordinary income, not gain taxed at 25%.
- \$120,000
  > This is the gain above the depreciation, taxed at 0%, 15%, or 20%. The 25% layer is the unrecaptured §1250 gain less the lookback recapture.
- [o] \$130,000
  > The \$180,000 of unrecaptured §1250 gain is reduced first by the \$50,000 of lookback recapture, which is taxed as ordinary income.
- \$180,000
  > This takes the lookback recapture out of the gain taxed at 0%, 15%, or 20%. Lookback recapture comes out of the 25% layer first.

The building has no §1250 recapture because its depreciation was straight-line, so the whole \$300,000 is §1231 gain, of which \$180,000 is unrecaptured §1250 gain. With no other §1231 items, the net §1231 gain is \$300,000, and Lee's \$50,000 loss from 2025, not yet recaptured, makes \$50,000 of it ordinary income. The lookback comes out of the 25% layer first, so \$180,000 - \$50,000 = \$130,000 is taxed at up to 25%, and the remaining \$120,000 at 0%, 15%, or 20%.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00719">

Ellis, a sole proprietor, owns 80% of the stock of Kodiak Inc. In 2027, he sells Kodiak two assets he has used in his business since 2020, for cash: equipment that cost \$100,000, on which he has claimed \$60,000 of depreciation, for \$110,000, and land that cost \$50,000 for \$70,000. Kodiak will use both in its business. What amount of Ellis's gain is Section 1231 gain?

- \$0
  > This applies §1239 to the land as well. Section 1239 reaches only property that is depreciable in the buyer's hands, and land is not.
- [o] \$20,000
  > The equipment's whole gain is ordinary because Kodiak, a corporation Ellis controls, can depreciate it, but the land's \$20,000 gain is still §1231 gain.
- \$30,000
  > This applies §1245 alone, leaving \$10,000 of the equipment's gain as §1231 gain. On a sale to a controlled corporation, §1239 makes all of the gain on depreciable property ordinary.
- \$90,000
  > This treats both gains as §1231 gain. The equipment's gain is ordinary, first as §1245 recapture and then under §1239.

The equipment's basis is \$100,000 - \$60,000 = \$40,000, so its gain is \$70,000. The first \$60,000 is §1245 recapture, and because Ellis controls Kodiak and Kodiak can depreciate the equipment, §1239 makes the other \$10,000 ordinary as well. The land's gain is \$70,000 - \$50,000 = \$20,000. Land is not depreciable, so §1239 does not reach it, and its gain is §1231 gain.

```drawing
id: FIG-TCP-01041
# Section 1239 takes the gain that recapture leaves
text: Bars to compare. The equipment's gain: $70,000, all ordinary: $60,000 (recapture) and $10,000 (Section 1239). The land's gain: $20,000: $20,000 (Section 1231 gain).
stack max=70000 The equipment's gain: $70,000, all ordinary
- gray 60000 $60,000 ;; Recapture
- dark 10000 $10,000 ;; Section // 1239
stack max=70000 The land's gain: $20,000
- green 20000 $20,000 ;; Section 1231 gain
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00720">

In 2023, Jesse paid \$140,000 for newly issued stock of Honey Security Inc., a domestic operating company that had received \$600,000 in total for its stock. The stock becomes worthless in May 2027. Jesse files a joint return for 2027 with Rowan, who has a \$5,000 long-term capital gain, and they have no other capital items. What amounts of ordinary loss for 2027 and capital loss carryover to 2028 do they have, respectively?

- [o] \$100,000; \$32,000
  > The loss is ordinary up to the \$100,000 joint limit. The other \$40,000 is a capital loss that offsets Rowan's \$5,000 gain, and \$3,000 more is deducted, leaving \$32,000 to carry over.
- \$100,000; \$35,000
  > This nets the capital loss against Rowan's gain but leaves out the \$3,000 of net capital loss deductible against ordinary income.
- \$100,000; \$37,000
  > This deducts \$3,000 of the capital loss against ordinary income but skips the first step, offsetting Rowan's \$5,000 capital gain.
- \$140,000; \$0
  > This treats the whole loss as ordinary. Section 1244 limits the ordinary loss to \$100,000 a year on a joint return, and the excess is a capital loss.

Jesse bought the shares directly from Honey Security for money, and its capitalization was within \$1,000,000, so the stock qualifies under §1244. Worthless stock is treated as sold on the last day of the year, so the \$140,000 loss is taken in 2027. The ordinary loss is limited to \$100,000 on a joint return, and the other \$40,000 is a long-term capital loss. It offsets Rowan's \$5,000 gain, leaving a \$35,000 net capital loss, of which \$3,000 is deducted against ordinary income and \$32,000 carries over to 2028.

```drawing
id: FIG-TCP-01042
# Where Jesse's $140,000 loss goes
text: A running total: The loss, $140,000; ordinary loss, minus $100,000; Rowan's gain, minus $5,000; against other income, minus $3,000; carried over to 2028, $32,000.
bridge h=360 $
- (start) The loss | 140000
- Ordinary // loss | -100000
- Rowan's // gain | -5000
- Against other // income | -3000
- (total) Carried over // to 2028 | 32000
[phone]
table | Amount
- The loss | $140,000
- Ordinary loss | (100,000)
- Rowan's gain | (5,000)
- Against other income | (3,000)
- (total) Carried over to 2028 | $32,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00721">

In March 2023, Dana paid \$200,000 for newly issued stock of Polar Inc., a domestic C corporation that manufactures outdoor gear and had gross assets of \$20 million when the stock was issued. Polar meets the active business requirement. In June 2027, Dana sells all of the shares for \$1,000,000. How is Dana's \$800,000 gain taxed?

- All of it is excluded, because the stock is qualified small business stock
  > This overlooks the holding period. Stock acquired before July 5, 2025, must be held more than 5 years for any exclusion, and Dana held hers about 4 years and 3 months.
- 75% is excluded, and the rest is taxed at a maximum rate of 28%
  > This applies the 3-, 4-, and 5-year tiers, which cover only stock acquired after July 4, 2025. Dana bought her stock in 2023.
- All of it is long-term capital gain taxed at a maximum rate of 28%
  > The 28% rate applies only to the part of the gain left taxable when a partial exclusion applies. Here nothing is excluded, so the regular capital gain rates apply.
- [o] All of it is long-term capital gain taxed at 0%, 15%, or 20%
  > Stock acquired before July 5, 2025, earns no exclusion unless it is held more than 5 years, so the whole gain is taxed like any other long-term capital gain.

Polar's stock is qualified small business stock, but for stock acquired before July 5, 2025, the §1202 exclusion requires a holding period of more than 5 years. Dana held hers from March 2023 to June 2027, about 4 years and 3 months, so nothing is excluded. The newer 50%, 75%, and 100% tiers apply only to stock acquired after July 4, 2025. Dana's \$800,000 gain is long-term capital gain taxed at 0%, 15%, or 20%. Had she wanted to defer it, she could have reinvested the proceeds in other qualified small business stock within 60 days under §1045.

```drawing
id: FIG-TCP-01043
# Dana's stock is too old for the new tiers
text: A table. After 3 years, Dana's 2023 stock: 0%; Bought after July 4, 2025: 50%. After 4 years, Dana's 2023 stock: 0%; Bought after July 4, 2025: 75%. After more than 5 years, Dana's 2023 stock: 100%; Bought after July 4, 2025: 100%.
table Share excluded | Dana's 2023 stock | Bought after July 4, 2025
- After 3 years | 0% | 50%
- After 4 years | __0%__ | 75%
- After more than 5 years | 100% | 100%
[phone]
table Excluded after | Dana's stock | Newer stock
- 3 years | 0% | 50%
- 4 years | __0%__ | 75%
- Over 5 years | 100% | 100%
small Newer stock is stock bought after July 4, 2025.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00722">

In March 2026, Pat, a sole proprietor, sold land used in her business since 2012, with a basis of \$100,000, to an unrelated buyer for \$400,000: \$40,000 at closing and \$40,000 each March for nine years, with adequate stated interest. The gain is her only Section 1231 item in 2026 and 2027. In 2025, she deducted a \$50,000 net Section 1231 loss as an ordinary loss. What amount of the gain Pat recognizes in 2027 is long-term capital gain?

- \$0
  > This applies the whole \$50,000 loss from 2025 to the 2027 gain. The gain recognized in 2026 already recaptured \$30,000 of it, leaving \$20,000.
- [o] \$10,000
  > Of the \$30,000 of §1231 gain recognized in 2027, \$20,000 recaptures the rest of the 2025 loss as ordinary income, and \$10,000 is long-term capital gain.
- \$20,000
  > This is the part of the 2027 gain that is ordinary income under the lookback rule, not the part that is long-term capital gain.
- \$30,000
  > This skips the lookback rule for gain reported under the installment method. Installment gain on §1231 property joins the netting for the year it is recognized, and the lookback applies to it.

Pat's gross profit percentage is (\$400,000 - \$100,000) ÷ \$400,000 = 75%, so each \$40,000 payment brings \$30,000 of §1231 gain. In 2026, that \$30,000 was her net §1231 gain, and the lookback made all of it ordinary income, recapturing \$30,000 of the 2025 loss. In 2027, another \$30,000 is recognized, and the remaining \$20,000 of the loss makes \$20,000 of it ordinary. The other \$10,000 is long-term capital gain, and no unrecaptured losses remain.

```drawing
id: FIG-TCP-01044
# It takes two years of gain to recapture the old loss
text: Columns. Gain of 2026: $30,000 (Ordinary income). Gain of 2027: $20,000 (Ordinary income), $10,000 (Long-term capital gain).
columns h=360 $ stacked
- (legend) dark Ordinary income
- (legend) green Long-term capital gain
- Gain of 2026 | 30000
- Gain of 2027 | 20000 | 10000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00723">

In 2027, Sasha, a sole proprietor, sells a warehouse that cost \$500,000 in 2011 to an unrelated buyer for \$800,000: \$160,000 at closing and \$160,000 a year for four years, with adequate stated interest. Sasha has claimed \$200,000 of straight-line depreciation on it. All amounts exclude land. Sasha has no other Section 1231 transactions in 2027 and no Section 1231 losses in the prior five years. What amount of the gain recognized in 2027 is unrecaptured Section 1250 gain?

- \$0
  > This treats the unrecaptured §1250 gain as received last. The regulations take it into account first, before gain taxed at 0%, 15%, or 20%.
- \$40,000
  > This spreads the unrecaptured §1250 gain in proportion to the payments (\$100,000 × \$200,000 ÷ \$500,000). The regulations treat it as received first.
- [o] \$100,000
  > Unrecaptured §1250 gain is taken into account first, and at \$200,000 it covers all \$100,000 of the gain recognized in 2027.
- \$200,000
  > This recognizes all of the unrecaptured §1250 gain in the year of sale, as if it were recapture. Only §1245 and §1250 recapture is accelerated; unrecaptured §1250 gain is reported as the payments arrive.

The warehouse's adjusted basis is \$500,000 - \$200,000 = \$300,000, so the gain is \$500,000, with no §1250 recapture because the depreciation was straight-line. The gross profit percentage is \$500,000 ÷ \$800,000 = 62.5%, so Sasha recognizes 62.5% × \$160,000 = \$100,000 in 2027. Of the total gain, \$200,000 is unrecaptured §1250 gain, which the regulations treat as received first, so all \$100,000 recognized in 2027 is taxed at up to 25%, as is the \$100,000 recognized in 2028. The gain recognized after that is taxed at 0%, 15%, or 20%.

```drawing
id: FIG-TCP-01045
# The 25% layer fills the first two years
text: Columns. 2027 Up to 25%: $100,000. 2028 Up to 25%: $100,000. 2029 0%, 15%, or 20%: $100,000. 2030 0%, 15%, or 20%: $100,000. 2031 0%, 15%, or 20%: $100,000.
columns h=360 $
- green 2027 // Up to 25% | 100000
- green 2028 // Up to 25% | 100000
- gray 2029 // 0%, 15%, or 20% | 100000
- gray 2030 // 0%, 15%, or 20% | 100000
- gray 2031 // 0%, 15%, or 20% | 100000
[phone]
table Year | Gain | Taxed at
- 2027 | $100,000 | __Up to 25%__
- 2028 | 100,000 | Up to 25%
- 2029 to 2031 | 300,000 | 0%, 15%, or 20%
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00724">

On April 1, 2026, Dana sold investment land with an adjusted basis of \$80,000 to her son for \$200,000: \$40,000 at closing and \$40,000 each April 1 for four years, with adequate stated interest. Her son died in January 2027, and his estate paid the April 1, 2027, installment. In June 2027, the estate sold the land to an unrelated buyer for \$220,000. What amount of gain does Dana recognize in 2027?

- \$0
  > This treats the son's death as ending Dana's installment gain, as if the note had passed at death. Dana is alive and still holds the note, so each payment she receives brings gain.
- [o] \$24,000
  > The resale came after the buyer's death, so the second disposition rule does not apply, and Dana reports only the gain on the \$40,000 she received.
- \$40,000
  > This treats the whole installment as gain. Only the 60% gross profit percentage of each payment is gain; the rest is a recovery of basis.
- \$96,000
  > This applies the second disposition rule. A resale after the death of either party is an exception, so Dana's gain is not accelerated.

Dana's gross profit percentage is (\$200,000 - \$80,000) ÷ \$200,000 = 60%. Without the exception, the resale within 2 years would treat Dana as receiving the \$200,000 contract price, which is less than the \$220,000 resale price, minus the \$40,000 received in 2026, and would accelerate \$96,000 of gain into 2027. But a resale after the death of either party is not treated as a second disposition, so Dana reports only 60% × \$40,000 = \$24,000 in 2027 and the same amount as each later installment arrives.

```drawing
id: FIG-TCP-01046
# The son's death turns the 2-year rule off
text: A timeline. April 1, 2026: Sold to the son. January 2027: The son dies. June 2027: The estate resells. April 1, 2028: 2 years are up. A period: A resale counts. A period: A resale does not count.
timeline 0..24
- 0 w=420 April 1, 2026 ;; Sold to the son
- 9.5 w=420 January 2027 ;; The son dies
- 14.5 ^ w=420 __June 2027__ ;; The estate resells
- 24 w=420 April 1, 2028 ;; 2 years are up
- span gray 0..9.5 A resale counts
- span green 9.5..24 A resale does not count
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00725">

In 2025, Kai's father sold investment land with a basis of \$100,000 to an unrelated buyer for \$400,000: \$100,000 at closing and a \$300,000 note payable in three equal annual installments beginning in 2026, with adequate stated interest. He used the installment method and collected the 2026 installment. In January 2027, he died, leaving the note, then worth \$200,000, to Kai, who collects the 2027 installment. What amount of gain does Kai recognize in 2027?

- \$0
  > This gives the note a basis equal to its \$200,000 value at death, as for most inherited property, so each payment would be a recovery of basis. The deferred gain in an installment note is income in respect of a decedent, so the note keeps the father's basis.
- \$25,000
  > This reverses the two parts of the payment. Of each \$100,000 payment, 75% is gain and 25% is a recovery of basis.
- [o] \$75,000
  > Kai steps into his father's position and reports 75% of each payment as gain, just as his father would have.
- \$100,000
  > This treats the whole payment as income. The note carries his father's basis, so 25% of each payment is a tax-free recovery of basis.

The father's gross profit percentage was (\$400,000 - \$100,000) ÷ \$400,000 = 75%. A note that passes at death is not disposed of, so no gain was triggered on the father's final return, and the note gets no stepped-up basis, because the deferred gain is income in respect of a decedent. Kai reports the gain as his father would have: 75% × \$100,000 = \$75,000 in 2027, and the same when the last installment arrives. Depreciation recapture works the other way: a transfer at death wipes it out.

```drawing
id: FIG-TCP-01047
# Kai reports the gain that the father had left
text: A timeline. A period: The father: $75,000 a year. A period: Kai: $75,000 a year. January 2027: The father dies.
timeline pad=0 0..4
- year gray 0..1 2025
- year gray 1..2 2026
- year gray 2..3 2027
- year gray 3..4 2028
- span gray 0..2 The father: $75,000 a year
- span green 2..4 Kai: $75,000 a year
- 2 w=420 January 2027 ;; The father dies
```

</MultipleChoice>
