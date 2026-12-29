---
uid: far-property-plant-and-equipment
description: "PP&E: capitalized cost and interest, depreciation methods, depletion, impairment, assets held for sale, and disposals. Free FAR chapter with practice questions."
---

# Property, Plant, and Equipment (PP&E)

Property, plant, and equipment (PP&E) are the **tangible, long-lived assets** a business uses to operate: its land, buildings, machinery, and vehicles. Under U.S. generally accepted accounting principles (GAAP), PP&E is carried at **historical cost** less accumulated depreciation and any impairment losses. The life of an asset gives this chapter its structure: what goes into the cost at acquisition, how that cost is spread over the asset's useful life, when the carrying amount must be written down, and what happens when the asset is held for sale or disposed of. The chapter ends with the rollforward that ties these pieces together, a common simulation format.

## What Qualifies as PP&E {/* #what-qualifies-as-ppe */}

An asset is PP&E when it is **used in operations** (not held for investment or resale), has **physical substance** (which distinguishes it from intangible assets), and has a **useful life longer than one year** or one operating cycle. Land that serves as a plant site is PP&E; land held as a speculative investment is not, and it is reported with investments. All PP&E except land is depreciated, because land has an unlimited useful life.

## Initial Measurement: Historical Cost {/* #initial-measurement-historical-cost */}

PP&E is recorded at the **total cost to acquire the asset and prepare it for its intended use**. The test is whether a cost was necessary to get the asset ready. Costs that meet it are capitalized; costs that do not, such as repairing damage caused by careless installation, are expensed.

| Cost Component | Examples |
|----------------|----------|
| Purchase price | Invoice amount less trade and cash discounts |
| Directly attributable costs | Freight, installation, testing, legal fees |
| Site preparation | Grading, draining, clearing |
| Asset retirement obligations (AROs) | Present value (PV) of legally required future removal or restoration costs (debit the asset, credit a liability) |
| Interest during construction | Capitalized for qualifying assets (see below) |

<Logos of="worldcom" />

WorldCom, a large long-distance phone company, broke this rule on a grand scale. In June 2002, it announced that it had moved about \$3.9 billion of fees out of expense and into capital assets in 2001 and early 2002. The fees paid other phone companies for the use of their networks. Using a network for a month buys nothing that lasts beyond the month, so they were expenses, and without the transfers WorldCom would have reported a loss for 2001 rather than a profit ([announcement](https://www.sec.gov/Archives/edgar/data/0000723527/000091205702025338/a2083227zex-99_1.txt)).

<MultipleChoice id="MCQ-FAR-00232">

On March 1, Year 2, Polar Co. bought a machine for its factory. The following costs relate to the machine:

| Item | Amount |
|---|---:|
| Invoice price | \$200,000 |
| Cash discount taken for paying within the discount period | 4,000 |
| Freight to the factory | 6,000 |
| Installation | 9,000 |
| Test runs before the machine went into production | 3,000 |
| Repair of damage when Polar's workers dropped the machine during installation | 5,000 |
| One-year maintenance contract starting March 1, Year 2 | 2,400 |

What amount should Polar record as the cost of the machine?

- [o] \$214,000
  > The invoice price net of the cash discount, plus freight, installation, and testing: \$196,000 + \$6,000 + \$9,000 + \$3,000.
- \$216,400
  > This adds the maintenance contract. It pays for service over the next year, so it is a prepaid expense recognized over that year, not a cost of getting the machine ready for use.
- \$218,000
  > This uses the invoice price without the cash discount. The purchase price is the invoice amount less trade and cash discounts.
- \$219,000
  > This adds the repair. Damage caused by careless installation was not necessary to get the machine ready, so the repair is expensed.

The machine is recorded at every cost necessary to acquire it and prepare it for its intended use: (\$200,000 - \$4,000) + \$6,000 + \$9,000 + \$3,000 = \$214,000. The \$5,000 repair of installation damage is expensed, and the \$2,400 maintenance contract is a prepaid expense.

</MultipleChoice>

### Land and Land Improvements {/* #land-and-land-improvements */}

Land is recorded at all costs to acquire it and prepare it for use: the purchase price, closing costs (title search, legal fees, recording fees), any liens or back taxes the buyer assumes, permanent improvements such as grading and draining, and the cost of demolishing old structures, net of any salvage proceeds.

Polar Co. buys a site for \$300,000. It also pays \$5,000 of title and legal fees, \$8,000 of property taxes that the seller owed, \$20,000 to tear down an old building, and \$10,000 to grade and drain the site, and it sells the building's scrap for \$3,000. The land goes on its books at \$340,000.

```drawing
# The land takes every cost of getting it ready
text: The cost of Polar Co.'s land, in thousands of dollars. The price of $300, plus $5 of title and legal fees, $8 of the seller's back taxes, and $20 to tear down the old building, less $3 from the scrap, plus $10 for grading and draining, comes to $340.
slide: far/5.1/land
bridge h=430 min=280 $
- (start) Price | 300
- Title and // legal fees | +5
- Seller's // back taxes | +8
- Tearing // down | +20
- Scrap sold | -3
- Grading, // draining | +10
- (total) Land | 340
small In thousands of dollars. The columns start at $280.
[phone]
table Cost of the land | In thousands
- Price | $300
- Title and legal fees | 5
- Seller's back taxes | 8
- Tearing down | 20
- Scrap sold | (3)
- Grading, draining | 10
- (total) Land | $340
```

**Land improvements**, such as parking lots, fences, lighting, and irrigation systems, are recorded in a separate account and **are** depreciated, because they wear out:

```journal
Dr. Land improvements[a]          80,000
    Cr. Cash[a]                       80,000
```

<MultipleChoice id="MCQ-FAR-00233">

Bear Co. bought a site for a new factory. The following costs relate to the site:

| Item | Amount |
|---|---:|
| Purchase price | \$400,000 |
| Title insurance and legal fees for the purchase | 6,000 |
| Back property taxes owed by the seller, assumed by Bear | 9,000 |
| Cost of razing an old building on the site | 30,000 |
| Proceeds from selling materials salvaged from the old building | 5,000 |
| Grading and draining the site | 12,000 |
| Architect's fees for the new factory | 25,000 |
| Paving a parking lot | 45,000 |

What amount should Bear record as the cost of the land?

- [o] \$452,000
  > The purchase price, the title and legal fees, the assumed back taxes, the razing cost net of the \$5,000 of salvage, and the grading: \$400,000 + \$6,000 + \$9,000 + \$25,000 + \$12,000.
- \$457,000
  > This ignores the salvage proceeds. The cost of removing an old building to prepare the land is reduced by anything recovered from the demolition.
- \$477,000
  > This adds the architect's fees. They are part of the cost of the new factory building, not of the land.
- \$497,000
  > This adds the parking lot. Paving is a land improvement, recorded in a separate account and depreciated because it wears out, while land is not depreciated.

Land is recorded at every cost needed to acquire it and make it ready for use: \$400,000 + \$6,000 + \$9,000 + (\$30,000 - \$5,000) + \$12,000 = \$452,000. The architect's fees (\$25,000) go to the building, and the parking lot (\$45,000) goes to land improvements.

</MultipleChoice>

### Basket (Lump-Sum) Purchases {/* #basket-lump-sum-purchases */}

When several assets are acquired for one price, the total cost is **allocated based on relative fair values**. The allocation matters because land is not depreciated and buildings and equipment are depreciated over different lives.

Polar Co. pays \$900,000 for land, a building, and equipment. Independent appraisals show:

| Asset | Appraised Value | Proportion | Allocated Cost |
|-------|---------------:|------------|---------------:|
| Land | \$400,000 | 40% | \$360,000 |
| Building | \$500,000 | 50% | \$450,000 |
| Equipment | \$100,000 | 10% | \$90,000 |
| **Total** | **\$1,000,000** | **100%** | **\$900,000** |

```journal
Dr. Land[a]                      360,000
Dr. Building[a]                  450,000
Dr. Equipment[a]                  90,000
    Cr. Cash[a]                      900,000
```

<MultipleChoice id="MCQ-FAR-00234">

Polar Co. bought land, a building, and equipment from Grizzly Inc. for a single price of \$1,200,000 and paid \$60,000 of closing costs on the whole purchase. Amounts at the purchase date were:

| Asset | Grizzly's carrying amount | Appraised fair value |
|---|---:|---:|
| Land | \$300,000 | \$360,000 |
| Building | 400,000 | 840,000 |
| Equipment | 100,000 | 240,000 |

What amount should Polar record as the cost of the building?

- \$630,000
  > This allocates the cost in proportion to Grizzly's carrying amounts. The seller's book values say nothing about what the assets are worth; the allocation uses relative fair values.
- \$660,000
  > This records the land and equipment at their appraised values and gives the building what is left. When the total cost differs from the total fair value, every asset shares the difference in proportion to its fair value.
- \$700,000
  > This allocates only the \$1,200,000 price. The closing costs are part of the cost of acquiring the assets, so they are allocated along with the price.
- [o] \$735,000
  > The total cost of \$1,260,000 is allocated by relative fair values, and the building's \$840,000 is 7/12 of the \$1,440,000 total.

Polar's total cost is \$1,260,000 (\$1,200,000 + \$60,000). The appraised values total \$1,440,000, so the building receives \$840,000 ÷ \$1,440,000 × \$1,260,000 = \$735,000. The land receives \$315,000 and the equipment \$210,000.

</MultipleChoice>

### Donated Assets {/* #donated-assets */}

A business that **receives** a donated asset records it at **fair value** on the date of donation and recognizes contribution revenue (or a gain). If a private foundation gives Bear Co. a building worth \$500,000:

```journal
Dr. Building[a]                   500,000
    Cr. Contribution revenue[r]       500,000
```

The rule comes from Accounting Standards Codification (ASC) 958-605, which covers contributions received by business entities as well as by not-for-profit entities. Grants from governments to business entities will get their own model under ASU 2025-10 (Topic 832), which is not eligible for testing until January 1, 2029.

<MultipleChoice id="MCQ-FAR-00235">

On March 1, Year 2, a private foundation gave Grizzly Inc. an office building, with no conditions attached, and Grizzly began using it in its operations. On that date, the building had a carrying amount of \$300,000 on the foundation's books, an assessed value for property taxes of \$420,000, and a fair value of \$500,000. How should Grizzly measure the building when it receives it, and how should it report the donation, respectively?

- Foundation's carrying amount; contribution revenue
  > This carries over the donor's book value. A donated asset is recorded at its fair value on the date of donation; what the foundation paid for it does not measure what Grizzly received.
- Fair value; additional paid-in capital
  > This treats the donation as an investment by owners. The foundation is not an owner of Grizzly, and a business reports a contribution it receives in income, as contribution revenue or a gain.
- [o] Fair value; contribution revenue
  > A business that receives a donated asset records it at its fair value on the date of donation and recognizes the same amount as contribution revenue (or a gain).
- No amount; disclosure in the notes only
  > This applies historical cost literally because Grizzly paid nothing. The building is a resource Grizzly controls and uses, so it is recognized at fair value.

Under ASC 958-605, which covers contributions received by business entities as well as by not-for-profit entities, Grizzly records the building at its \$500,000 fair value and recognizes \$500,000 of contribution revenue:

```journal
Mar 1, Year 2
Dr. Building[a] 500,000
    Cr. Contribution revenue[r] 500,000
```

The foundation's \$300,000 carrying amount and the \$420,000 assessed value are not used.

</MultipleChoice>

### Constructed Assets and Capitalized Interest {/* #constructed-assets-and-capitalized-interest */}

When a company builds an asset for its own use, or builds a discrete project for sale or lease (such as a ship or a real estate development), the interest it incurs during construction is part of the asset's cost. Such an asset is a **qualifying asset**. Interest is not capitalized on inventory that is routinely produced in large quantities, or on assets that are already in use or ready for use.

The amount capitalized is **avoidable interest**: the interest the company would not have incurred if it had not built the asset. It is computed in three steps:

1. **Compute weighted-average accumulated expenditures (WAAE).** Weight each expenditure by the fraction of the construction period in the year that it was outstanding.
2. **Multiply WAAE by the interest rate.** Apply the rate on any **specific** construction borrowing first. If WAAE exceeds the specific borrowing, apply the **weighted-average rate** on the company's other debt to the excess.
3. **Apply the cap.** Capitalized interest can **never exceed** the actual interest incurred during the period.

Kodiak Partners begins constructing a warehouse on January 1. Expenditures during the year are:

| Date | Amount | Months Outstanding | Weight | Weighted Amount |
|------|-------:|-------------------|--------|----------------:|
| Jan 1 | \$200,000 | 12/12 | 1.00 | \$200,000 |
| Jul 1 | \$300,000 | 6/12 | 0.50 | \$150,000 |
| Oct 1 | \$100,000 | 3/12 | 0.25 | \$25,000 |
| **WAAE** | | | | **\$375,000** |

```drawing
# Later payments count for fewer months
text: A timeline of the year. The $200,000 paid on January 1 is outstanding for 12 months, the $300,000 paid on July 1 for 6 months, and the $100,000 paid on October 1 for 3 months.
slide: far/5.2/average
timeline 0..12 pad=70
- span row=3 gray 0..12 $200,000 for 12 months
- span row=2 gray 6..12 $300,000 for 6 months
- span row=1 gray 9..12 $100,000, 3 months
- 0 January 1
- 6 July 1
- 9 October 1
- 12 December 31
```

Kodiak has a 10% construction loan of \$250,000 and \$1,000,000 of other debt at a weighted-average rate of 8%. WAAE exceeds the construction loan by \$125,000, so the 8% rate applies to that excess:

$$
\text{Avoidable interest} = (\$250{,}000 \times 10\%) + (\$125{,}000 \times 8\%) = \$25{,}000 + \$10{,}000 = \$35{,}000
$$

Actual interest incurred is \$105,000 (\$25,000 on the construction loan plus \$80,000 on other debt). Avoidable interest is below that cap, so all \$35,000 is capitalized and the remaining \$70,000 is expensed:

```journal
Dr. Building under construction[a] 35,000
Dr. Interest expense[x]            70,000
    Cr. Interest payable[l]           105,000
```

<MultipleChoice id="MCQ-FAR-00236">

On January 1, Year 2, Grizzly Inc. began building a plant for its own use and completed it on December 31, Year 2. Construction expenditures were \$600,000 on January 1, \$900,000 on May 1, and \$480,000 on September 1. On January 1, Grizzly borrowed \$500,000 at 9% specifically to finance the plant. Its only other debt, outstanding throughout Year 2, was a \$2,000,000, 7% note payable and a \$1,000,000, 10% bond payable. What amount of interest should Grizzly capitalize for Year 2?

- [o] \$113,800
  > Weighted-average accumulated expenditures are \$1,360,000. The specific loan covers \$500,000 at 9% (\$45,000), and the \$860,000 excess bears the 8% weighted-average rate on other debt (\$68,800).
- \$118,100
  > This applies a simple average of the two rates (8.5%) to the excess. The rate on other borrowings is weighted by the amount of each debt: \$240,000 of interest on \$3,000,000 of debt is 8%.
- \$122,400
  > This applies the 9% construction loan rate to all \$1,360,000 of weighted-average expenditures. The specific rate applies only up to the \$500,000 borrowed; the excess uses the rate on other debt.
- \$163,400
  > This uses total expenditures of \$1,980,000 instead of weighted-average accumulated expenditures. Each expenditure accrues avoidable interest only for the part of the year it was outstanding.

Weighted-average accumulated expenditures are \$600,000 + (\$900,000 × 8/12) + (\$480,000 × 4/12) = \$600,000 + \$600,000 + \$160,000 = \$1,360,000. The weighted-average rate on other debt is (\$140,000 + \$100,000) ÷ \$3,000,000 = 8%. Avoidable interest is (\$500,000 × 9%) + (\$860,000 × 8%) = \$45,000 + \$68,800 = \$113,800, well below actual interest of \$285,000, so all of it is capitalized.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00237">

Bear Co. had general borrowings outstanding throughout Year 2, and it incurred costs during Year 2 on each of the following assets. Which of them is a qualifying asset on which Bear should capitalize interest?

- Tractors that Bear manufactures routinely, in large quantities, for sale
  > Inventory that is routinely produced in large quantities, or on a repetitive basis, is not a qualifying asset. Interest during its production is expensed.
- A machine that Bear bought ready for use and placed in service in March
  > An asset that is ready for its intended use when it is acquired needs no construction period, so there is no avoidable interest to capitalize.
- A warehouse that Bear finished building in Year 1 and used all of Year 2
  > Interest is capitalized only while an asset is being built. Once it is in use, interest on borrowings is expensed.
- [o] A cargo ship that Bear is building as a discrete project, to sell
  > A discrete project built for sale or lease, such as a ship or a real estate development, is a qualifying asset, just as an asset built for Bear's own use is.

Interest is capitalized on qualifying assets: assets a company builds for its own use and discrete projects it builds for sale or lease, such as ships and real estate developments. It is not capitalized on inventory routinely produced in large quantities or on assets that are already in use or ready for use. Only the cargo ship is under construction as a discrete project during Year 2, so Bear capitalizes avoidable interest on its weighted-average accumulated expenditures.

</MultipleChoice>

#### When Capitalization Begins and Ends {/* #when-capitalization-begins-and-ends */}

Interest is capitalized only during the **capitalization period**. It begins when three conditions are all present: expenditures for the asset have been made, activities to get the asset ready for its intended use are in progress, and interest cost is being incurred. It ends when the asset is **substantially complete and ready for its intended use**, even if the company starts using it later. If the company deliberately suspends substantially all work, capitalization stops until work resumes. Brief interruptions, interruptions imposed by outside parties, and delays that are part of the construction process do not stop it.

Polar Co. starts to build a warehouse on January 1. It is ready to use on October 31, and Polar moves in on December 1. The interest from January through October goes into the warehouse, and the interest for November and December is expensed.

```drawing
# Capitalization stops when the asset is ready
text: A timeline of the year. Interest goes into the warehouse from January 1, when work starts, to October 31, when it is ready to use. After that it is an expense, even though Polar moves in on December 1.
slide: far/5.2/period/2
timeline 0..12 pad=30
- 0 January 1 ;; Work starts
- 10 October 31 ;; Ready to use
- 11 ^ December 1 ;; Moves in
- span green 0..10 Into the warehouse
- span gray 10..12 Expense
```

Boyd Gaming, which runs casinos, shows what happens when the work stops. On August 1, 2008, it suspended work on Echelon, a resort that it was building in Las Vegas. Its policy follows the rule: when substantially all of the construction is suspended, "capitalization of interest will cease until such activities are resumed" ([Form 10-K for 2008](https://www.sec.gov/Archives/edgar/data/0000906553/000119312509042674/d10k.htm)). With most of its building stopped, the interest it capitalized fell from \$37.7 million in 2008 to \$0.4 million in 2009 ([Form 10-K for 2010](https://www.sec.gov/Archives/edgar/data/0000906553/000144530511000424/byd10k2010.htm)).

Two more limits catch candidates. First, a company often invests the unspent proceeds of a construction loan until it needs the cash. Under U.S. GAAP, the interest it earns is generally **not** subtracted from the interest capitalized; it is reported as investment income. If Grizzly's avoidable interest is \$110,000 and it earns \$30,000 on unspent loan proceeds, it capitalizes \$110,000, not \$80,000. Second, land qualifies only while it is being developed. When land is being prepared for a building, the interest on the land expenditures becomes part of the cost of the building, the asset the development produces, not of the land.

<MultipleChoice id="MCQ-FAR-00238">

On January 1, Year 2, Polar Co. borrowed \$3,000,000 at 8% specifically to build an office building for its own use, and construction began that day. Until it needed the cash, Polar invested the unspent loan proceeds and earned \$45,000 of interest on them during Year 2. The building was completed on December 31, Year 2, and weighted-average accumulated expenditures for Year 2 were \$1,500,000. Polar had no other debt. What amount of interest should Polar capitalize for Year 2?

- \$75,000
  > This subtracts the \$45,000 earned on the unspent proceeds. Under U.S. GAAP, interest earned is generally not offset against the interest capitalized; it is investment income.
- [o] \$120,000
  > Avoidable interest is the 8% rate on the \$1,500,000 of weighted-average accumulated expenditures, and it is below the \$240,000 of interest actually incurred.
- \$195,000
  > This capitalizes all the interest on the construction loan, net of what the unspent proceeds earned. Interest is capitalized only on weighted-average accumulated expenditures, and investment income is not offset.
- \$240,000
  > This capitalizes all the interest on the construction loan. Only avoidable interest, the rate times weighted-average accumulated expenditures, is capitalized; the rest is expensed.

Avoidable interest is \$1,500,000 × 8% = \$120,000. It is less than the \$240,000 of interest incurred (\$3,000,000 × 8%), so all of it is capitalized, and the other \$120,000 is interest expense. The \$45,000 earned by investing the unspent proceeds is reported as investment income and does not reduce the amount capitalized.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00239">

On January 1, Year 2, Bear Co. borrowed \$1,200,000 at 10% to build a warehouse for its own use and paid the full \$1,200,000 to its builder that day, when construction began. Work stopped for two weeks in July while a supplier's drivers were on strike. The warehouse was substantially complete and ready for use on September 30, Year 2, but Bear did not move in until December 1, Year 2. The loan was Bear's only debt. What amount should Bear report as interest expense for Year 2?

- \$0
  > This capitalizes all the interest because the loan financed the warehouse. Capitalization ends when the asset is substantially complete and ready for use, so interest after September 30 is expensed.
- \$10,000
  > This capitalizes interest until Bear moved in on December 1. The capitalization period ends when the warehouse is ready for its intended use, whenever the company starts using it.
- [o] \$30,000
  > Interest for October through December, after the warehouse was ready for use: \$1,200,000 × 10% × 3/12. Interest for the first nine months is capitalized.
- \$35,000
  > This also expenses two weeks of interest for the strike. An interruption imposed by outside parties does not stop capitalization.

Interest is capitalized from January 1, when expenditures, construction, and borrowing had all begun, until September 30, when the warehouse was ready for use. Avoidable interest for that period is \$1,200,000 × 10% × 9/12 = \$90,000, which is capitalized. Total interest for the year is \$120,000, so \$30,000 is interest expense. The strike, an externally imposed interruption, does not stop capitalization, and the later move-in date does not extend it.

</MultipleChoice>

### Assets Bought on Deferred Payment Terms {/* #assets-bought-on-deferred-payment-terms */}

A seller who lets the buyer pay over several years without interest is not giving the money away: the stated price includes interest. When a company buys PP&E with a note that carries no interest, or a rate well below the market rate, the asset is recorded at the **present value** of the payments, not their total, using the market rate for a similar loan. The difference is a discount on the note, recognized as interest expense over the note's term by the effective interest method. If the asset's cash price, or the note's market value, is more clearly determinable, that amount is used instead.

Bear Co. buys equipment on January 1, paying \$20,000 down and signing a noninterest-bearing note for \$100,000 due in two years. The market rate for a similar loan to Bear is 8%, and the present value of \$1 for two periods at 8% is 0.857339:

$$
\text{Cost} = \$20{,}000 + (\$100{,}000 \times 0.857339) = \$20{,}000 + \$85{,}734 = \$105{,}734
$$

```journal
Jan 1
Dr. Equipment[a]                     105,734
Dr. Discount on notes payable[cl]     14,266
    Cr. Cash[a]                           20,000
    Cr. Notes payable[l]                 100,000
```

Bear depreciates the \$105,734 cost, and the \$14,266 discount becomes interest expense over the two years, \$6,859 of it in the first year (8% × \$85,734).

```drawing
# Part of the $120,000 is interest
text: The $120,000 that Bear Co. pays, in three parts. $20,000 today and $85,734, what the note is worth today, make the $105,734 cost of the equipment. The other $14,266 is interest.
slide: far/5.1/noprice/4
stack max=120000 What Bear Co. pays: $120,000
- gray 20000 $20,000 ;; Today
- green 85734 $85,734 ;; What the note is worth today
- (hatch) 14266 $14,266 ;; Interest
eq $20,000 + $85,734 | = $105,734, the equipment's cost
```

<MultipleChoice id="MCQ-FAR-00240">

On January 1, Year 2, Grizzly Inc. bought a machine from Kodiak Corp., which had built it at a cost of \$120,000. Grizzly paid \$50,000 in cash and signed a noninterest-bearing note requiring three payments of \$50,000 each, due every December 31, starting December 31, Year 2. The machine has no established cash price, and the market rate for a similar loan to Grizzly is 10%. Present value factors at 10% for three periods are 2.486852 for an ordinary annuity and 2.735537 for an annuity due. What amount should Grizzly record as the cost of the machine?

- \$124,343
  > This is the present value of the note alone. The \$50,000 paid in cash on January 1 is also part of the cost.
- [o] \$174,343
  > The \$50,000 down payment plus the present value of three year-end payments of \$50,000 at 10%: \$50,000 × 2.486852 = \$124,343.
- \$186,777
  > This uses the annuity due factor, as if the first note payment were due on January 1. The payments fall at each year-end, so they form an ordinary annuity.
- \$200,000
  > This adds up the payments without discounting them. Part of the \$150,000 due on the note is interest, which is expensed over the note's term.

A machine bought with a noninterest-bearing note is recorded at the present value of the payments when no cash price is available: \$50,000 + (\$50,000 × 2.486852) = \$50,000 + \$124,343 = \$174,343. The \$25,657 discount on the note (\$150,000 - \$124,343) becomes interest expense over the three years. Kodiak's \$120,000 cost to build the machine does not measure what Grizzly paid.

</MultipleChoice>

## Costs After Acquisition {/* #costs-after-acquisition */}

Once an asset is in service, the question for each new cost is whether it merely keeps the asset working or makes it better. **Ordinary repairs and maintenance** keep the asset in normal operating condition and are expensed as incurred. **Improvements and extraordinary repairs** extend the useful life or increase capacity or efficiency, and they are capitalized.

Grizzly Inc. spends \$2,500 on routine servicing of a machine (expensed) and \$15,000 on an overhaul that extends the machine's life by three years (capitalized):

```journal
Dr. Repairs and maintenance expense[x]   2,500
    Cr. Cash[a]                           2,500
```

```journal
Dr. Equipment[a]                      15,000
    Cr. Cash[a]                           15,000
```

Many textbooks debit accumulated depreciation instead of the asset when a cost extends useful life, on the theory that the overhaul restores past wear. Either way, book value rises by \$15,000.

<MultipleChoice id="MCQ-FAR-00241">

During Year 2, Grizzly Inc. incurred the following costs on property it already used in its operations:

| Item | Amount |
|---|---:|
| Routine lubrication and servicing of machines | \$18,000 |
| Overhaul of a machine that extends its useful life by four years | 60,000 |
| A new wing added to the factory building | 250,000 |
| Repainting the factory's exterior, as is done every few years | 22,000 |
| Replacing a conveyor with a faster model that increases capacity | 40,000 |
| Repairing a loading dock damaged by a forklift, restoring it to its prior condition | 15,000 |

What total amount should Grizzly capitalize?

- \$290,000
  > This expenses the overhaul. An extraordinary repair that extends the machine's useful life is capitalized, either to the asset or as a debit to accumulated depreciation.
- \$310,000
  > This expenses the new conveyor as a replacement part. A replacement that increases capacity or efficiency is an improvement and is capitalized.
- [o] \$350,000
  > The overhaul (\$60,000), the new wing (\$250,000), and the faster conveyor (\$40,000) each extend useful life or add capacity.
- \$365,000
  > This also capitalizes the loading dock repair. A repair that only restores an asset to its previous condition is an ordinary repair, expensed as incurred.

Costs that extend useful life or increase capacity or efficiency are capitalized: \$60,000 + \$250,000 + \$40,000 = \$350,000. The routine servicing (\$18,000), the periodic repainting (\$22,000), and the dock repair (\$15,000) keep assets in normal operating condition, so the \$55,000 is expensed.

</MultipleChoice>

## Depreciation {/* #depreciation */}

Depreciation **systematically allocates** the cost of a tangible asset, less its salvage value, over its useful life. It is a cost allocation process, not an attempt to track the asset's market value.

$$
\text{Depreciable base} = \text{Cost} - \text{Salvage value}
$$

**Straight-line (SL)** spreads the depreciable base evenly:

$$
\text{Annual depreciation} = \frac{\text{Cost} - \text{Salvage value}}{\text{Useful life}}
$$

**Sum-of-the-years'-digits (SYD)** is an accelerated method. For an asset with a life of $n$ years, the denominator is the sum of the digits 1 through $n$, and year $k$ gets a fraction with the remaining life in the numerator:

$$
\text{SYD} = \frac{n(n+1)}{2}
$$

$$
\text{Depreciation}_k = \frac{n - k + 1}{\text{SYD}} \times (\text{Cost} - \text{Salvage value})
$$

**Declining balance (DB)** applies a constant rate to the **beginning book value** rather than to the depreciable base:

$$
\text{DB rate} = \frac{1}{\text{Useful life}} \times \text{Multiplier}
$$

The most common multiplier is 2, which gives the **double-declining-balance (DDB)** method. Salvage value is ignored in computing each year's charge, but the asset is never depreciated below salvage value.

**Units of production** ties depreciation to use rather than time:

$$
\text{Depreciation} = \frac{\text{Cost} - \text{Salvage value}}{\text{Total estimated units}} \times \text{Units produced}
$$

<MultipleChoice id="MCQ-FAR-00242">

On January 1, Year 1, Bear Co. bought equipment for \$130,000. The equipment has an estimated useful life of six years and a salvage value of \$4,000, and Bear uses the sum-of-the-years'-digits method. At December 31, Year 3, the equipment's fair value was \$70,000. What amount should Bear report as depreciation expense for Year 3?

- \$18,000
  > This uses the year's number, 3, as the numerator, counting the digits up instead of down. The numerator is the remaining life at the start of the year, so Year 3 uses 4/21.
- [o] \$24,000
  > The depreciable base of \$126,000 times 4/21, because four years of the six-year life remain at the start of Year 3.
- \$24,762
  > This applies the 4/21 fraction to the \$130,000 cost. Sum-of-the-years'-digits depreciation is based on cost less salvage value.
- \$36,000
  > This is Year 1 depreciation, 6/21 of the depreciable base. The fraction falls each year as the remaining life shrinks.

The sum of the digits for a six-year life is 21 (6 × 7 ÷ 2), and the depreciable base is \$130,000 - \$4,000 = \$126,000. Depreciation is \$36,000 in Year 1 (6/21), \$30,000 in Year 2 (5/21), and \$24,000 in Year 3 (4/21), so book value at December 31, Year 3, is \$130,000 - \$90,000 = \$40,000. The \$70,000 fair value is not used, because depreciation allocates cost rather than tracking market value.

</MultipleChoice>

### Comparing the Methods {/* #comparing-the-methods */}

Panda Industries purchases equipment for \$100,000 with a \$10,000 salvage value and a five-year useful life:

| Year | Straight-Line | SYD | DDB |
|------|-------------:|----:|----:|
| 1 | \$18,000 | \$30,000 | \$40,000 |
| 2 | \$18,000 | \$24,000 | \$24,000 |
| 3 | \$18,000 | \$18,000 | \$14,400 |
| 4 | \$18,000 | \$12,000 | \$8,640 |
| 5 | \$18,000 | \$6,000 | \$2,960 |
| **Total** | **\$90,000** | **\$90,000** | **\$90,000** |

SYD uses a denominator of 15 (5 × 6 ÷ 2), so Year 1 is 5/15 of \$90,000. DDB uses a 40% rate (2 × 1/5) applied to beginning book value: \$100,000 in Year 1, \$60,000 in Year 2, and so on. Book value at the start of Year 5 is \$12,960, so Year 5 DDB depreciation is limited to \$2,960, which brings book value down to the \$10,000 salvage value and no lower. Every method depreciates the same \$90,000 in total; only the timing differs.

```drawing
# Two ways down to the same $10,000
text: A line chart of the equipment's book value, in thousands of dollars, from $100 when it is bought to $10 at the end of Year 5. Straight-line falls by $18 each year. Double-declining-balance falls to $60 after one year and $36 after two, then more and more slowly.
slide: far/5.3/compare
chart h=500 x=0..5 y=0..100:20 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- line dark 0,100 1,82 2,64 3,46 4,28 5,10 at=2.2,76 ;; Straight-line
- line green 0,100 1,60 2,36 3,21.6 4,12.96 5,10 at=0.35,28 ;; Double-declining-balance
small Book value, in thousands of dollars
[phone]
chart h=620 x=0..5 y=0..100:20 $ xt="0 Bought, 2 Year 2, 4 Year 4"
- line dark 0,100 1,82 2,64 3,46 4,28 5,10 at=2.2,80 ;; Straight-line
- line green 0,100 1,60 2,36 3,21.6 4,12.96 5,10 at=0.15,7 ;; Double-declining-balance
small Book value, in thousands of dollars
```

Assets are rarely bought on January 1. When one is placed in service during the year, the usual approach is to depreciate it to the nearest month: the first year gets a full year's charge times the fraction of the year the asset was in service. Under the declining balance method, every later year then applies the rate to the book value at the start of that year, just as before. If Panda had bought the equipment on July 1, Year 1, DDB depreciation would be \$20,000 for Year 1 (\$100,000 × 40% × 6/12) and \$32,000 for Year 2 ((\$100,000 - \$20,000) × 40%).

<MultipleChoice id="MCQ-FAR-00243">

On April 1, Year 1, Kodiak Corp. bought a machine for \$120,000. The machine has an estimated useful life of five years and a salvage value of \$12,000. Kodiak uses the double-declining-balance method and computes depreciation for partial years to the nearest month. What amount should Kodiak report as depreciation expense for the year ended December 31, Year 2?

- \$21,600
  > This is straight-line depreciation (\$108,000 ÷ 5). Kodiak uses the double-declining-balance method.
- \$28,800
  > This takes a full year of depreciation in Year 1 (\$48,000). The machine was in service for only nine months of Year 1, so Year 1 depreciation is \$36,000, and Year 2 starts from a higher book value.
- \$30,240
  > This subtracts the salvage value before applying the rate: Year 1 becomes \$32,400 (\$108,000 × 40% × 9/12), and Year 2 becomes (\$108,000 - \$32,400) × 40% = \$30,240. The declining balance rate applies to the full book value; salvage value only sets the floor the book value cannot go below.
- [o] \$33,600
  > Year 1 depreciation is \$36,000 (\$120,000 × 40% × 9/12), so book value at January 1, Year 2, is \$84,000, and Year 2 depreciation is \$84,000 × 40%.

The DDB rate is 40% (2 × 1/5). Year 1 covers nine months: \$120,000 × 40% × 9/12 = \$36,000. Year 2 applies the full rate to the \$84,000 book value at the start of the year: \$33,600. Book value at the end of Year 2 is \$50,400, still well above the \$12,000 salvage value, so no limit applies yet.

</MultipleChoice>

### Component and Composite Depreciation {/* #component-and-composite-depreciation */}

**Component depreciation** depreciates each significant part of an asset separately, such as an aircraft's engines and its airframe. U.S. GAAP permits it but does not require it.

**Composite (or group) depreciation** goes the other way, depreciating a group of similar assets with a single rate:

$$
\text{Composite rate} = \frac{\text{Total annual depreciation}}{\text{Total cost}}
$$

$$
\text{Composite life} = \frac{\text{Total depreciable base}}{\text{Total annual depreciation}}
$$

Under composite depreciation, **no gain or loss** is recognized when an individual asset is retired. The asset's cost is removed, the proceeds are recorded, and the difference goes to accumulated depreciation.

<MultipleChoice id="MCQ-FAR-00244">

Kodiak Corp. depreciates its fleet of delivery trucks by the composite method at 18% of cost a year. On January 1, Year 3, it retired a truck that it had bought on January 1, Year 1, for \$40,000, and sold the truck for \$12,000. On its own, the truck had an estimated useful life of four years and a salvage value of \$4,000. What amount, if any, should Kodiak report as a loss on the retirement?

- [o] \$0
  > Under composite depreciation, no gain or loss is recognized when an individual asset is retired. The difference between the truck's cost and the proceeds goes to accumulated depreciation.
- \$10,000
  > This computes the truck's own book value from its four-year life and salvage value: two years at \$9,000 ((\$40,000 - \$4,000) ÷ 4) leave \$22,000, and \$22,000 - \$12,000 = \$10,000. The group is depreciated as a whole, so no book value is tracked for one truck.
- \$13,600
  > This applies the composite rate to the truck alone for two years (\$40,000 × 18% × 2 = \$14,400), giving a book value of \$25,600 and a loss of \$13,600. Composite depreciation does not track individual book values, so no loss is measured.
- \$28,000
  > This is cost less proceeds, with no allowance for depreciation. Under the composite method, that \$28,000 is debited to accumulated depreciation, not to a loss.

Under composite (group) depreciation, the group shares one accumulated depreciation account, so no gain or loss is recognized when an individual asset is retired. Kodiak removes the truck's cost, records the cash, and debits the difference to accumulated depreciation:

```journal
Jan 1, Year 3
Dr. Cash[a] 12,000
Dr. Accumulated depreciation[ca] 28,000
    Cr. Trucks[a] 40,000
```

</MultipleChoice>

## Depletion of Natural Resources {/* #depletion-of-natural-resources */}

Natural resources such as oil, gas, minerals, and timber are consumed as they are extracted, so their cost is allocated through **depletion**, using the units-of-production approach:

$$
\text{Depletion per unit} = \frac{\text{Cost} + \text{Development costs} + \text{Restoration costs} - \text{Residual value}}{\text{Total estimated units}}
$$

Bear Co. pays \$5,000,000 for mineral rights, incurs \$500,000 of development costs, and records an asset retirement obligation for restoration with a present value of \$300,000. It estimates 2,000,000 recoverable tons and extracts 250,000 tons in Year 1:

$$
\text{Depletion per ton} = \frac{\$5{,}000{,}000 + \$500{,}000 + \$300{,}000}{2{,}000{,}000} = \$2.90
$$

Year 1 depletion is \$725,000 (250,000 × \$2.90). Depletion is a product cost. It is charged to inventory and becomes part of cost of goods sold when the ore is sold:

```journal
Dr. Inventory (ore)[a]           725,000
    Cr. Accumulated depletion[ca]    725,000
```

<MultipleChoice id="MCQ-FAR-00245">

In Year 1, Kodiak Corp. paid \$4,800,000 for the rights to a mine and spent \$600,000 to develop it. Kodiak must restore the site when mining ends, and it recorded an asset retirement obligation at the restoration costs' present value of \$400,000 (undiscounted, \$1,000,000). After restoration, the land will be worth \$300,000. Kodiak estimates that the mine holds 2,500,000 tons of ore. In Year 1, Kodiak extracted 300,000 tons and sold 240,000 tons. What amount of depletion should Kodiak include in its Year 1 cost of goods sold?

- \$489,600
  > This leaves out the asset retirement obligation. The present value of the required restoration costs is part of the cost of the mine, so it is depleted with the rest.
- [o] \$528,000
  > The depletion rate is \$2.20 a ton, (\$4,800,000 + \$600,000 + \$400,000 - \$300,000) ÷ 2,500,000, and cost of goods sold carries the depletion on the 240,000 tons sold.
- \$556,800
  > This does not subtract the land's \$300,000 residual value. Only the cost Kodiak will not recover is depleted.
- \$660,000
  > This is the depletion on all 300,000 tons extracted. Depletion is a product cost, so the \$132,000 on the 60,000 unsold tons stays in inventory until that ore is sold.

The depletion base is \$4,800,000 + \$600,000 + \$400,000 - \$300,000 = \$5,500,000, or \$2.20 a ton over 2,500,000 tons. The asset retirement obligation enters at its present value, not the \$1,000,000 undiscounted amount. Year 1 depletion of \$660,000 (300,000 × \$2.20) is charged to inventory; \$528,000 (240,000 × \$2.20) moves to cost of goods sold as the ore is sold, and \$132,000 remains in ending inventory.

</MultipleChoice>

## Impairment of Assets Held for Use {/* #impairment-of-assets-held-for-use */}

An asset's carrying amount should not exceed what the company can recover from it. Under ASC 360, a long-lived asset held for use is tested for impairment whenever events or changes in circumstances (**triggering events**) indicate that its carrying amount may not be recoverable. Examples include a significant drop in the asset's market price, a major adverse change in how it is used, or a history of operating losses tied to it. The test has two steps:

```mermaid
graph TD
    A[Triggering event occurs] --> B{"Step 1: Recoverability test"}
    B -->|Undiscounted cash flows ≥ carrying amount| C[No impairment]
    B -->|Undiscounted cash flows < carrying amount| D{"Step 2: Measurement"}
    D --> E[Impairment loss =<br/>carrying amount minus fair value]
```

In **Step 1**, compare the asset's carrying amount with the sum of its **undiscounted** expected future cash flows. If the cash flows are lower, the carrying amount is not recoverable. In **Step 2**, write the asset down to **fair value**. The loss is the carrying amount minus fair value. Notice that the two steps use different yardsticks: undiscounted cash flows decide whether there is an impairment, and fair value decides how much. An asset that does not produce cash flows on its own, such as one machine on a production line, is tested as part of an **asset group**: the lowest level at which its cash flows are largely independent of other assets' cash flows, such as the whole plant.

Cub Entertainment owns a theme park ride with a carrying amount of \$800,000. Because attendance has declined, it estimates undiscounted future cash flows of \$600,000 and a fair value of \$500,000. The ride fails the recoverability test (\$600,000 is less than \$800,000), so Cub recognizes a loss of \$300,000 (\$800,000 - \$500,000):

```journal
Dr. Impairment loss[lo]          300,000
    Cr. Accumulated depreciation[ca] 300,000
```

```drawing
# Cash flows decide whether, and fair value how much
text: Three columns for Cub's ride. Its carrying amount is $800,000. Its undiscounted cash flows, $600,000, are lower, so it is impaired. Its fair value is $500,000, so the loss is $300,000.
slide: far/5.4/step2/2
columns h=400 $
- gray Carrying amount | 800000
- gray Undiscounted cash flows | 600000
- green Fair value | 500000
[phone]
columns h=400 $
- gray Carrying amount | 800000
- gray Cash flows | 600000
- green Fair value | 500000
small The cash flows are undiscounted
```

The \$500,000 carrying amount becomes the asset's new cost basis, and depreciation continues over the remaining useful life. For assets held for use, impairment losses are **never reversed** under U.S. GAAP, even if fair value later recovers.

<Logos of="kroger" />

Kroger went through the same steps in 2025, when it decided to close three automated warehouses for online grocery orders and to cancel a fourth. Each warehouse was its own asset group. For each, the carrying amount was more than all the cash that Kroger expected from using and selling the assets, so it wrote the assets down to fair value. Its impairment and related charges came to \$2.5 billion, including a payment of about \$350 million to its partner to end their arrangement ([Form 10-K for fiscal 2025](https://www.sec.gov/Archives/edgar/data/56873/000110465926037723/R28.htm)).

<MultipleChoice id="MCQ-FAR-00246">

Demand for a product made on one of Grizzly Inc.'s machines falls sharply in Year 2, so Grizzly tests the machine for impairment at December 31, Year 2. Grizzly plans to keep using the machine. The following information relates to the machine at that date:

| Item | Amount |
|---|---:|
| Cost | \$800,000 |
| Accumulated depreciation | 300,000 |
| Expected undiscounted future net cash flows | 430,000 |
| Fair value | 360,000 |
| Costs to sell | 10,000 |

What amount should Grizzly report as an impairment loss for Year 2?

- \$70,000
  > This is the shortfall of undiscounted cash flows (\$430,000) below the carrying amount (\$500,000). That comparison only shows that an impairment exists; the loss is measured with fair value.
- [o] \$140,000
  > The carrying amount of \$500,000 is not recoverable from \$430,000 of undiscounted cash flows, so the machine is written down to its fair value of \$360,000.
- \$150,000
  > This writes the machine down to fair value less costs to sell (\$350,000). Costs to sell enter the measurement only for assets held for sale, and Grizzly plans to keep using this one.
- \$440,000
  > This compares fair value with the machine's original cost. The test uses the carrying amount, which is cost less accumulated depreciation.

The machine's carrying amount is \$500,000 (\$800,000 - \$300,000). It fails the recoverability test because its undiscounted future cash flows of \$430,000 are less than \$500,000. The loss is the carrying amount minus fair value: \$500,000 - \$360,000 = \$140,000. The \$360,000 becomes the machine's new cost basis, and the loss is never reversed, even if fair value recovers.

</MultipleChoice>

### Allocating an Impairment Loss to an Asset Group {/* #allocating-an-impairment-loss-to-an-asset-group */}

When the test is applied to an asset group, the loss is measured for the group as a whole: the group's carrying amount minus the group's fair value. The loss then has to be spread over the assets in the group, and ASC 360 sets three rules:

1. Only the group's **long-lived assets** absorb the loss. Current assets in the group, such as receivables and inventory, are measured under their own standards before the test and are not written down by it.
2. The loss is allocated to the long-lived assets **pro rata**, using their **relative carrying amounts**.
3. No asset is written down **below its own fair value** when that fair value can be determined without undue cost and effort. The part of the loss that asset cannot absorb is reallocated to the group's other long-lived assets.

Panda Industries tests a production line as an asset group. Its carrying amount is \$1,000,000: inventory of \$100,000, Machine A of \$600,000, and Machine B of \$300,000. The group fails the recoverability test, and its fair value is \$820,000, so the loss is \$180,000. The inventory takes none of it. The machines share it in proportion to their \$900,000 of carrying amounts: \$120,000 to Machine A (600/900) and \$60,000 to Machine B (300/900). If Machine B's fair value were known to be \$270,000, it could absorb only \$30,000, and the other \$30,000 would go to Machine A, for a total of \$150,000.

<MultipleChoice id="MCQ-FAR-00247">

Kodiak Corp. tests one of its plants for impairment as an asset group at December 31, Year 2. The carrying amounts of the group's assets are accounts receivable, \$50,000; inventory, \$150,000; equipment, \$600,000; and building, \$1,200,000. The receivables and inventory are already measured under their own standards. The group's expected undiscounted future cash flows are \$1,700,000, and its fair value is \$1,550,000. The fair values of the equipment and the building cannot be determined without undue cost and effort. What amount of the impairment loss should Kodiak allocate to the equipment?

- \$100,000
  > This allocates the \$300,000 shortfall of undiscounted cash flows below the carrying amount. That shortfall only shows that the group is impaired; the loss is measured with fair value.
- \$135,000
  > This spreads the loss over all \$2,000,000 of the group's assets, including the receivables and inventory. Only the long-lived assets absorb an impairment loss.
- [o] \$150,000
  > The \$450,000 loss is allocated to the long-lived assets by their carrying amounts, and the equipment's \$600,000 is one-third of their \$1,800,000.
- \$225,000
  > This splits the loss equally between the equipment and the building. The loss is allocated in proportion to the long-lived assets' carrying amounts.

The group's \$2,000,000 carrying amount is not recoverable from \$1,700,000 of undiscounted cash flows, so the loss is the carrying amount minus fair value: \$2,000,000 - \$1,550,000 = \$450,000. It is allocated only to the equipment and the building, whose carrying amounts total \$1,800,000: \$450,000 × 600/1,800 = \$150,000 to the equipment and \$300,000 to the building.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00248">

At December 31, Year 2, Bear Co. tests an asset group made up of a building with a carrying amount of \$800,000 and equipment with a carrying amount of \$400,000. The group's expected undiscounted future cash flows are \$1,000,000, and its fair value is \$900,000. An appraisal readily shows that the equipment's fair value is \$350,000; the building's fair value cannot be determined without undue cost and effort. What amount of the impairment loss should Bear allocate to the building?

- \$150,000
  > This splits the loss equally between the two assets. The loss is allocated in proportion to the assets' carrying amounts, subject to the fair value limit.
- \$200,000
  > This is the building's pro rata share, two-thirds of the loss. It ignores the limit that keeps the equipment from going below its \$350,000 fair value, so \$50,000 more is reallocated to the building.
- [o] \$250,000
  > The equipment can absorb only \$50,000 before reaching its \$350,000 fair value, so the rest of the \$300,000 loss goes to the building.
- \$300,000
  > This gives the building the whole loss, as if equipment with a known fair value took no share. The equipment's carrying amount exceeds its fair value by \$50,000, so it absorbs that much.

The group fails the recoverability test (\$1,000,000 is less than \$1,200,000), and the loss is \$1,200,000 - \$900,000 = \$300,000. Allocated by carrying amounts, the building would take \$200,000 and the equipment \$100,000. But the equipment cannot go below its \$350,000 fair value, so it absorbs only \$50,000, and the other \$50,000 is reallocated to the building, for \$250,000. The building is carried at \$550,000 and the equipment at \$350,000.

</MultipleChoice>

## Assets Held for Sale {/* #assets-held-for-sale */}

An asset (or group of assets) that a company plans to sell is classified as **held for sale** when **all** of the following criteria are met:

1. Management, with the authority to approve the action, commits to a plan to sell.
2. The asset is available for immediate sale in its present condition, subject only to usual and customary terms.
3. An active program to locate a buyer has begun.
4. The sale is probable and is expected to be completed within one year (with limited exceptions for delays outside the company's control).
5. The asset is being actively marketed at a price that is reasonable compared with its current fair value.
6. It is unlikely that the plan will change significantly or be withdrawn.

If any criterion is not met, the asset continues to be classified as held for use, depreciated, and tested for impairment under the held-for-use model.

```drawing
# Held for sale: all six must be true
text: The six criteria. The plan is approved by management, the asset is ready to sell now, the company is looking for a buyer, a sale is likely within a year, the asset is offered at a fair price, and the plan is not likely to change.
slide: far/5.5/six/2
cards h=180
- ![plan] Approved by // management
- ![keys] Ready to sell now
- ![megaphone] Looking for // a buyer
cards h=180
- ![calendar] A likely sale, // within a year
- ![price-list] Offered at // a fair price
- ![locked-files] Not likely // to change
```

An asset held for sale is measured at the **lower of its carrying amount or fair value less costs to sell**, and it is presented separately on the balance sheet. Depreciation stops once the asset is classified as held for sale.

| Feature | Held for Use | Held for Sale |
|---------|-------------|-------------------|
| Depreciation | Continues | **Ceases** |
| Impairment measurement | Write down to fair value | Write down to fair value **less costs to sell** |
| Subsequent recovery | Not permitted | **Permitted**, up to the cumulative loss recognized while held for sale |

Sloth Security commits to selling an office building and meets all six criteria on June 30. The building has a carrying amount of \$410,000, a fair value of \$400,000, and estimated costs to sell of \$25,000. It is written down to \$375,000, and Sloth recognizes a \$35,000 loss:

```journal
Jun 30
Dr. Loss on write-down of asset held for sale[lo] 35,000
    Cr. Building held for sale[a]                35,000
```

If fair value less costs to sell rises to \$395,000 at year-end, Sloth recognizes a \$20,000 gain. If it rose to \$420,000, the gain would be limited to \$35,000, the loss previously recognized, so the building would never be carried above its \$410,000 carrying amount at the date it was classified as held for sale.

```drawing
# The gain stops at the old carrying amount
text: A line chart, in thousands of dollars. On June 30, Sloth's building is written down to $375. By December 31, its fair value less costs to sell is $420, but it goes back up only to $410, its carrying amount before it was held for sale.
slide: far/5.5/back/2
chart h=480 x=0..1 y=360..440:20 $ right=275 xt="0 June 30, 1 December 31"
- line dark 0,375 1,420 at=0.55,388 ;; Fair value less costs to sell
- dot dark 0,375 at=0.02,366 ;; $375
- dot dark 1,420 at=1.02,428 ;; $420
- hline 410 ;; The limit, $410
- dot green 1,410
small In thousands of dollars
[phone]
chart h=560 x=0..1 y=360..440:20 $ right=275 xt="0 June 30, 1 Dec. 31"
- line dark 0,375 1,420 at=0.02,433 ;; Fair value less costs to sell
- dot dark 0,375 at=0.04,366 ;; $375
- dot dark 1,420 at=1.06,422 ;; $420
- hline 410 ;; The limit, $410
- dot green 1,410
small In thousands of dollars
```

<Logos of="hertz" />

The loss does not wait for the sale. In December 2023, Hertz decided to sell [about 20,000](https://sec.gov/Archives/edgar/data/47129/000165785324000010/htz-20240111.htm) of its electric cars. It had more of them than customers wanted, and their resale values had fallen. It classified them as held for sale and wrote them down at once by \$245 million, to fair value less costs to sell ([Form 10-K for 2023](https://www.sec.gov/Archives/edgar/data/1657853/000165785324000022/R18.htm)).

<MultipleChoice id="MCQ-FAR-00249">

On September 30, Year 2, Polar Co. committed to a plan to sell a warehouse, and the warehouse met all the criteria for classification as held for sale that day. The warehouse cost \$900,000, had accumulated depreciation of \$380,000 at January 1, Year 2, and was depreciated at \$40,000 a year. Its fair values and estimated costs to sell were:

| Date | Fair value | Costs to sell |
|---|---:|---:|
| September 30, Year 2 | \$470,000 | \$20,000 |
| December 31, Year 2 | 525,000 | 25,000 |

The warehouse was still unsold at December 31, Year 2. What amount should Polar report for the warehouse held for sale in its December 31, Year 2, balance sheet?

- \$450,000
  > This keeps the September 30 write-down in place. An asset held for sale is remeasured at each reporting date, and an increase in fair value less costs to sell is recognized up to the losses previously recognized.
- \$480,000
  > This keeps depreciating the warehouse through December 31, for accumulated depreciation of \$420,000 (\$380,000 + \$40,000) and a carrying amount of \$480,000. Depreciation stops when an asset is classified as held for sale, so the carrying amount on September 30 was \$490,000.
- [o] \$490,000
  > The warehouse was written down by \$40,000, from \$490,000 to \$450,000, on September 30. The year-end recovery can be recognized only up to that \$40,000 loss.
- \$500,000
  > This is fair value less costs to sell at year-end. A recovery is limited to the cumulative loss previously recognized, so the warehouse cannot go above \$490,000.

On September 30, after nine months of depreciation (\$30,000), the carrying amount was \$900,000 - \$380,000 - \$30,000 = \$490,000. Fair value less costs to sell was \$450,000, so Polar recognized a \$40,000 loss and stopped depreciating. At December 31, fair value less costs to sell was \$500,000, but the gain is limited to the \$40,000 loss previously recognized, so the warehouse is reported at \$490,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00250">

On November 15, Year 2, Polar Co.'s board, which has the authority to approve the action, committed to a plan to sell Polar's headquarters building, and a broker began looking for a buyer. Which of the following facts, if true at December 31, Year 2, would prevent Polar from classifying the building as held for sale?

- Polar has listed the building at a price close to its fair value
  > Marketing the asset at a price that is reasonable compared with its current fair value is one of the criteria, so this supports classification as held for sale.
- Polar expects to complete the sale within about nine months
  > The sale must be probable and expected to be completed within one year. Nine months meets that criterion.
- Polar will need a few weeks after a sale to move its staff out
  > The time needed to vacate a building after a sale is usual and customary, so the building is still available for immediate sale in its present condition.
- [o] Polar will not vacate until its new headquarters is built
  > Polar is imposing a delay of its own, so the building is not available for immediate sale in its present condition. It stays held for use, and Polar keeps depreciating it.

All six criteria must be met for an asset to be classified as held for sale. One is that the asset is available for immediate sale in its present condition, subject only to terms that are usual and customary for such sales. A few weeks to move out after a sale is customary, but keeping the building until a replacement is built is a delay Polar imposes, so the building remains held for use: Polar continues to depreciate it and tests it for impairment under the held-for-use model.

</MultipleChoice>

### Changes to a Plan of Sale {/* #changes-to-a-plan-of-sale */}

Sometimes a company classifies an asset as held for sale and later decides to keep it, or the criteria stop being met. The asset goes back to held for use and is measured at the **lower** of two amounts:

1. Its carrying amount before it was classified as held for sale, **less the depreciation** that would have been recognized had it been held for use the whole time.
2. Its **fair value** at the date of the decision not to sell.

Any adjustment to the carrying amount is included in income from continuing operations in the period of the decision. The first amount keeps a company from skipping depreciation through a temporary reclassification; the second keeps the asset from returning at more than it is worth.

Return to Sloth's office building, which had a carrying amount of \$410,000 when it was classified as held for sale on June 30 and was written down to \$375,000. Suppose Sloth decides at December 31 to keep the building. Six more months of depreciation would have been \$20,000, and the building's fair value is \$430,000. The building returns to held for use at \$390,000 (\$410,000 - \$20,000), the lower amount, and Sloth increases its carrying amount by \$15,000, reported in income from continuing operations. Depreciation resumes from the \$390,000.

<MultipleChoice id="MCQ-FAR-00251">

On March 31, Year 2, Grizzly Inc. classified a warehouse as held for sale. The warehouse had cost \$1,000,000, had accumulated depreciation of \$400,000 on that date, and had been depreciated at \$48,000 a year. Its fair value less costs to sell was \$560,000, so Grizzly wrote it down by \$40,000. On December 31, Year 2, after the expected buyer withdrew, Grizzly decided to keep the warehouse and use it. On that date, the warehouse's fair value was \$550,000. What amount should Grizzly report for the warehouse in its December 31, Year 2, balance sheet?

- [o] \$550,000
  > The warehouse returns to held for use at the lower of \$564,000 (its \$600,000 carrying amount less nine months of depreciation) and its \$550,000 fair value.
- \$560,000
  > This keeps the held-for-sale carrying amount. Once Grizzly decides not to sell, the warehouse is remeasured as an asset held for use.
- \$564,000
  > This is the carrying amount the warehouse would have had if it had stayed held for use. It cannot return at more than its \$550,000 fair value on the date of the decision.
- \$600,000
  > This restores the carrying amount from March 31 without the depreciation Grizzly would have recorded in the meantime. The reclassification cannot be used to skip nine months of depreciation.

An asset that is no longer held for sale is measured at the lower of (1) its carrying amount before it was classified as held for sale, adjusted for the depreciation that would have been recognized, and (2) its fair value at the date of the decision not to sell. The first amount is \$600,000 - (\$48,000 × 9/12) = \$564,000, and the second is \$550,000, so the warehouse is reported at \$550,000. The \$10,000 reduction from its \$560,000 held-for-sale carrying amount is included in income from continuing operations for Year 2.

</MultipleChoice>

## Disposals {/* #disposals */}

To record a disposal, first record depreciation up to the disposal date. Then remove the asset's cost and accumulated depreciation, and recognize a gain or loss for the difference between any proceeds and book value.

Sloth Security sells equipment with a cost of \$50,000 and accumulated depreciation of \$35,000 for \$20,000. Book value is \$15,000, so the gain is \$5,000:

```journal
Dr. Cash[a]                       20,000
Dr. Accumulated depreciation[ca]  35,000
    Cr. Equipment[a]                  50,000
    Cr. Gain on sale of equipment[g]   5,000
```

```drawing
# The gain is measured from book value
text: Two bars. The equipment's cost of $50,000 is $15,000 of book value and $35,000 of accumulated depreciation. The buyer's $20,000 covers the $15,000 of book value, and the other $5,000 is the gain.
slide: far/5.5/gone/2
stack max=50 What it cost: $50,000
- gray 15 $15,000 ;; Book value
- (hatch) 35 $35,000 ;; Accumulated depreciation
stack max=50 What the buyer pays: $20,000
- gray 15 $15,000 ;; Covers the book value
- green 5 $5,000 ;; Gain
```

A fully depreciated asset that is scrapped with no proceeds produces no gain or loss; the entry simply removes the cost and the accumulated depreciation.

An **involuntary conversion**, such as the destruction of an asset by fire, is treated the same way, with the insurance proceeds in place of sale proceeds. If equipment with a book value of \$15,000 (cost \$50,000, accumulated depreciation \$35,000) is destroyed and the insurer pays \$60,000, the gain is \$45,000. Under U.S. GAAP, the gain or loss is recognized even if the proceeds are reinvested in replacement property.

```journal
Dr. Cash (insurance proceeds)[a]   60,000
Dr. Accumulated depreciation[ca]   35,000
    Cr. Equipment[a]                   50,000
    Cr. Gain on involuntary conversion[g]  45,000
```

<MultipleChoice id="MCQ-FAR-00252">

Panda Industries bought a machine on January 1, Year 1, for \$150,000. It depreciates the machine by the straight-line method over 10 years with a \$10,000 salvage value and computes depreciation for partial years to the nearest month. On September 30, Year 4, a fire destroyed the machine. In October, Year 4, Panda's insurer paid \$120,000, and Panda used the proceeds and other cash to buy a replacement machine for \$135,000. What amount, if any, should Panda report as a gain on the involuntary conversion in its Year 4 income statement?

- \$0
  > This defers the gain because the proceeds were reinvested, which the tax law allows. Under U.S. GAAP, an involuntary conversion is a disposal, and its gain is recognized even if the proceeds buy replacement property.
- \$12,000
  > This leaves out depreciation for the nine months of Year 4 before the fire. Depreciation is recorded up to the disposal date before the gain or loss is computed.
- [o] \$22,500
  > The machine's book value on September 30, Year 4, was \$97,500 (\$150,000 less 3.75 years of \$14,000 depreciation), and the insurance proceeds exceeded it by \$22,500.
- \$26,000
  > This records a full year of depreciation for Year 4. The machine was in service for only nine months of Year 4, so that year's depreciation is \$10,500, not \$14,000.

Annual depreciation is (\$150,000 - \$10,000) ÷ 10 = \$14,000. Accumulated depreciation at September 30, Year 4, covers three years and nine months: \$52,500. Book value is \$97,500, and the gain is \$120,000 - \$97,500 = \$22,500:

```journal
Dr. Cash (insurance proceeds)[a] 120,000
Dr. Accumulated depreciation[ca] 52,500
    Cr. Equipment[a] 150,000
    Cr. Gain on involuntary conversion[g] 22,500
```

The replacement machine is a separate purchase, recorded at its \$135,000 cost.

</MultipleChoice>

### Assets to Be Abandoned {/* #assets-to-be-abandoned */}

Not every asset leaves by sale. A machine that will simply be scrapped or abandoned cannot be classified as held for sale, because nothing will be sold. It stays **held for use** until it is abandoned, so it keeps being depreciated and tested for impairment, and it is treated as disposed of when it stops being used. When a company commits to abandon an asset before the end of its original useful life, it revises its depreciation estimates for the shorter life, so the asset is depreciated down to its salvage value, often zero, by the date it stops being used. That is a change in estimate, applied prospectively.

An asset that is only **temporarily idle**, such as a machine shut down during a slowdown, is not treated as abandoned. It remains held for use, and its depreciation continues.

Bear Co. has a machine with a carrying amount of \$90,000 and five years of its useful life left, depreciated by the straight-line method with no salvage value. At the start of the year, Bear commits to stop using the machine and abandon it at the end of the following year, two years from now. Depreciation rises from \$18,000 to \$45,000 a year (\$90,000 ÷ 2), and the machine's carrying amount reaches zero on the day Bear stops using it.

<MultipleChoice id="MCQ-FAR-00253">

On January 1, Year 1, Panda Industries bought a machine for \$240,000 and began depreciating it by the straight-line method over 10 years, with no salvage value. On January 1, Year 4, Panda committed to a plan to stop using the machine on December 31, Year 5, when a new production line will replace it, and then to abandon it; the machine will have no salvage value and cannot be sold. Panda's expected undiscounted cash flows from using the machine through Year 5 exceed its carrying amount. What amount, if any, should Panda report as depreciation expense on the machine for Year 4?

- \$0
  > This stops depreciation as if the machine were held for sale. A machine to be abandoned is held for use until it stops being used, so it is depreciated until then.
- \$24,000
  > This keeps the original 10-year life. When a company commits to abandon an asset early, it revises depreciation to reflect the shorter remaining life.
- \$48,000
  > This divides the original cost by the new total life of five years. A change in estimate is applied prospectively, spreading the carrying amount at the date of the change over the remaining two years.
- [o] \$84,000
  > The \$168,000 carrying amount at January 1, Year 4, is spread over the two years left until Panda stops using the machine.

Through Year 3, depreciation was \$24,000 a year (\$240,000 ÷ 10), so the carrying amount at January 1, Year 4, is \$240,000 - \$72,000 = \$168,000. The machine stays held for use until it is abandoned, and its depreciation is revised prospectively for the shorter life: \$168,000 ÷ 2 = \$84,000 a year for Years 4 and 5. No impairment loss is recognized, because the undiscounted cash flows from using the machine exceed its carrying amount.

</MultipleChoice>

## Rollforwards and Subledger Reconciliations {/* #rollforwards-and-subledger-reconciliations */}

A **PP&E rollforward** explains the change in gross cost and accumulated depreciation from the beginning of the year to the end. Each column follows the same pattern: beginning balance, plus additions, less disposals, equals ending balance. Net PP&E is gross cost less accumulated depreciation.

Grizzly Inc. reports the following for the year:

| | Gross cost | Accumulated depreciation | Net |
|---|---:|---:|---:|
| Beginning balance | \$900,000 | \$(300,000) | \$600,000 |
| Additions (purchases) | 150,000 | | 150,000 |
| Depreciation expense | | (80,000) | (80,000) |
| Disposals | (60,000) | 45,000 | (15,000) |
| **Ending balance** | **\$990,000** | **\$(335,000)** | **\$655,000** |

The disposal row removes the asset's full cost and its accumulated depreciation, so the net effect is the asset's \$15,000 book value. Any proceeds and gain or loss appear in cash and the income statement, not in the rollforward.

The fixed asset subledger lists each asset with its cost, accumulated depreciation, and location, and its totals should agree with the general ledger. When they do not, common causes are an asset disposed of in the field but never removed from the records, a repair that was capitalized (or an improvement that was expensed), an addition recorded in the ledger but not the subledger, and depreciation computed on the wrong life or method. Each difference should be traced to its source before the general ledger is adjusted. [Exercise 4 in Reconciling Inventory, PP&E, and Payables](../accounting-basics/reconciling-inventory-ppe-and-payables.md#exercise-4-grizzly-inc-property-plant-and-equipment) rolls Grizzly's balances forward another year, with a transfer from construction in progress, a sale, a retirement, and an impairment, and reconciles a fixed asset register that disagrees with the general ledger.

<MultipleChoice id="MCQ-FAR-00254">

Kodiak Corp.'s equipment records show the following for Year 2:

| Item | Amount |
|---|---:|
| Equipment at cost, January 1 | \$900,000 |
| Equipment at cost, December 31 | 980,000 |
| Purchases of equipment during Year 2 | 150,000 |
| Accumulated depreciation, January 1 | 300,000 |
| Accumulated depreciation, December 31 | 340,000 |

During Year 2, Kodiak sold equipment for \$20,000 in cash and reported a \$6,000 loss on the sale. There were no other disposals. What amount should Kodiak report as depreciation expense on equipment for Year 2?

- \$40,000
  > This is only the net increase in accumulated depreciation. The sale removed the sold equipment's accumulated depreciation, so the year's depreciation expense also had to replace that amount.
- [o] \$84,000
  > The equipment sold cost \$70,000 and had a book value of \$26,000, so \$44,000 of accumulated depreciation was removed. Depreciation is \$340,000 - \$300,000 + \$44,000.
- \$90,000
  > This treats the \$20,000 of proceeds as the book value of the equipment sold. Book value is the proceeds plus the \$6,000 loss, or \$26,000.
- \$96,000
  > This treats the \$6,000 loss as a gain, giving a book value of \$14,000. When a sale produces a loss, book value is higher than the proceeds.

Roll each column forward. Cost: \$900,000 + \$150,000 - disposals = \$980,000, so the equipment sold cost \$70,000. Its book value was \$20,000 + \$6,000 = \$26,000, so its accumulated depreciation was \$70,000 - \$26,000 = \$44,000. Accumulated depreciation: \$300,000 + depreciation - \$44,000 = \$340,000, so depreciation expense is \$84,000.

</MultipleChoice>

## Summary {/* #summary */}

| Topic                          | Key Rule                                        |
| ------------------------------ | ----------------------------------------------- |
| Initial measurement            | Historical cost (all costs to ready for use)    |
| Land                           | Never depreciated                               |
| Basket purchase                | Allocate by relative fair value                 |
| Capitalized interest           | WAAE × interest rate; capped at actual interest |
| Ordinary repairs               | Expense                                         |
| Improvements and extraordinary repairs | Capitalize                              |
| Depletion                      | Units-of-production method                      |
| Impairment (held for use)      | Undiscounted cash flow test, then write down to fair value; no reversal |
| Held for sale                  | Six criteria; lower of carrying amount or fair value less costs to sell; no depreciation; recovery allowed up to prior losses |
| Disposal                       | Gain or loss = proceeds minus book value        |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00255">

At December 31, Year 2, Bear Co. owned each of the following assets. Which of them should Bear report as property, plant, and equipment in its December 31, Year 2, balance sheet?

- Land held as an investment until prices rise
  > Land held for investment is not used in operations, so it is reported with investments, not PP&E.
- A warehouse classified as held for sale
  > An asset held for sale is presented separately on the balance sheet, measured at the lower of its carrying amount or fair value less costs to sell, and is no longer depreciated.
- Machines that Bear manufactures to sell to customers
  > Goods held for resale are inventory. PP&E is used in operations, not sold to customers.
- [o] A machine idle for a few months during a slowdown
  > A temporarily idle asset is still held for use. It remains PP&E, and Bear keeps depreciating it.

PP&E consists of tangible assets used in operations with a useful life longer than one year. A machine that is only temporarily idle is still held for use, so it stays in PP&E and keeps being depreciated. Land held for speculation is an investment, a warehouse held for sale is presented separately, and machines built for customers are inventory.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00256">

On July 1, Year 2, Polar Co. paid \$1,500,000 for land and a building it will use as its headquarters. On that date, independent appraisals valued the land at \$400,000 and the building at \$1,200,000, and the seller's carrying amount for the building was \$700,000. Polar depreciates the building by the straight-line method over 30 years with no salvage value and computes depreciation for partial years to the nearest month. What amount should Polar report as depreciation expense on the building for Year 2?

- [o] \$18,750
  > The building's share of the price is \$1,125,000 (1,200/1,600 of \$1,500,000), and six months of depreciation over 30 years is \$1,125,000 ÷ 30 × 6/12.
- \$20,000
  > This depreciates the building's \$1,200,000 appraised value. In a lump-sum purchase, the appraisals only set the proportions; each asset is recorded at its share of the \$1,500,000 actually paid.
- \$25,000
  > This depreciates the whole \$1,500,000 price. Part of the price is for the land, which is not depreciated, so the cost is first allocated by relative fair values.
- \$37,500
  > This is a full year of depreciation on the building's \$1,125,000 cost. Polar bought the building on July 1, so Year 2 includes only six months.

The \$1,500,000 price is allocated by relative fair values: the building receives \$1,500,000 × \$1,200,000 ÷ \$1,600,000 = \$1,125,000, and the land \$375,000. Annual depreciation on the building is \$1,125,000 ÷ 30 = \$37,500, and Year 2 includes six months: \$18,750. The seller's carrying amount is not used.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00257">

On January 1, Year 1, Kodiak Corp. bought a delivery truck for \$90,000. Kodiak estimated a salvage value of \$10,000, a useful life of five years, and total lifetime use of 200,000 miles, and it depreciates the truck by the units-of-production method based on miles driven. The truck was driven 30,000 miles in Year 1 and 45,000 miles in Year 2. What amount should Kodiak report as depreciation expense on the truck for Year 2?

- \$16,000
  > This is straight-line depreciation over five years (\$80,000 ÷ 5). Kodiak ties depreciation to use, so each year's charge depends on the miles driven.
- [o] \$18,000
  > The depreciable base of \$80,000 over 200,000 miles is \$0.40 a mile, and the truck was driven 45,000 miles in Year 2.
- \$20,250
  > This divides the \$90,000 cost by the total miles, giving \$0.45 a mile. Units-of-production depreciation is based on cost less salvage value.
- \$30,000
  > This is accumulated depreciation for both years (75,000 miles × \$0.40). Year 2 depreciation covers only the 45,000 miles driven in Year 2.

Under the units-of-production method, the rate is (\$90,000 - \$10,000) ÷ 200,000 miles = \$0.40 a mile. Year 2 depreciation is 45,000 × \$0.40 = \$18,000, after \$12,000 in Year 1. The five-year useful life is not used.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00258">

On January 1, Year 2, Grizzly Inc. bought an aircraft for \$10,000,000 and depreciates it by components, using the straight-line method. Of the cost, \$7,000,000 is for the airframe, which has a 20-year useful life and a \$1,000,000 salvage value, and \$3,000,000 is for the engines, which have a five-year useful life and no salvage value. What amount should Grizzly report as depreciation expense on the aircraft for Year 2?

- \$450,000
  > This depreciates the whole aircraft over the airframe's 20-year life: (\$10,000,000 - \$1,000,000) ÷ 20. Under component depreciation, the engines are depreciated separately over their shorter five-year life.
- [o] \$900,000
  > The airframe's \$6,000,000 depreciable base over 20 years (\$300,000) plus the engines' \$3,000,000 over five years (\$600,000).
- \$950,000
  > This ignores the airframe's \$1,000,000 salvage value (\$7,000,000 ÷ 20 = \$350,000, plus \$600,000 for the engines). Depreciation is based on cost less salvage value, so the airframe's base is \$6,000,000.
- \$1,800,000
  > This depreciates the whole aircraft over the engines' five-year life: (\$10,000,000 - \$1,000,000) ÷ 5. Under component depreciation, each significant part is depreciated over its own life.

Component depreciation depreciates each significant part of an asset separately. The airframe's depreciation is (\$7,000,000 - \$1,000,000) ÷ 20 = \$300,000, and the engines' is \$3,000,000 ÷ 5 = \$600,000, for a total of \$900,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00259">

On January 1, Year 1, Polar Co. bought equipment for \$900,000 and began depreciating it by the straight-line method over six years, with no salvage value. At December 31, Year 2, after losing a major customer, Polar tested the equipment for impairment. Its expected undiscounted future cash flows were \$520,000, its fair value was \$480,000, and the costs to sell it would have been \$40,000. Polar plans to keep using the equipment over the four remaining years of its useful life. During Year 3, its fair value recovered to \$500,000. What amount should Polar report as depreciation expense on the equipment for Year 3?

- \$80,000
  > This spreads the new \$480,000 cost basis over the original six-year life. After an impairment, the new basis is depreciated over the remaining useful life, four years.
- \$110,000
  > This writes the equipment down to fair value less costs to sell (\$440,000). Costs to sell are deducted only for assets held for sale; equipment held for use is written down to fair value.
- [o] \$120,000
  > The equipment is written down to its \$480,000 fair value at December 31, Year 2, and that new cost basis is depreciated over the four remaining years.
- \$150,000
  > This keeps depreciating the \$600,000 carrying amount, as if there were no impairment or the Year 3 recovery reversed it. An impairment loss on an asset held for use is never reversed.

At December 31, Year 2, the carrying amount was \$900,000 - \$300,000 = \$600,000. It is not recoverable from \$520,000 of undiscounted cash flows, so Polar writes the equipment down to its \$480,000 fair value and recognizes a \$120,000 loss. The \$480,000 is the new cost basis, depreciated over the remaining four years at \$120,000 a year. The Year 3 recovery in fair value is ignored, because an impairment loss on an asset held for use is not reversed.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00260">

On September 30, Year 2, Grizzly Inc. classified a machine as held for sale, meeting all the criteria that day. After depreciation through September 30, the machine's carrying amount was \$250,000; it had been depreciated at \$40,000 a year. On September 30, its fair value was \$270,000 and the costs to sell it were estimated at \$10,000. The machine was still unsold at December 31, Year 2, when its fair value was \$245,000 and the costs to sell it were estimated at \$25,000. What amount should Grizzly report as a loss on the machine held for sale for Year 2?

- \$5,000
  > This compares the carrying amount with fair value alone. An asset held for sale is measured at fair value less costs to sell, \$220,000 at year-end.
- \$20,000
  > This keeps depreciating the machine for October through December (\$10,000), lowering its carrying amount to \$240,000. Depreciation stops when an asset is classified as held for sale.
- \$25,000
  > This is the drop in fair value since September 30 (\$270,000 - \$245,000). The loss runs from the machine's \$250,000 carrying amount, which it kept on September 30, down to fair value less costs to sell at year-end, \$220,000, so the higher costs to sell count too.
- [o] \$30,000
  > The machine stayed at its \$250,000 carrying amount on September 30 and stopped being depreciated. At year-end, fair value less costs to sell is \$220,000, so it is written down by \$30,000.

On September 30, fair value less costs to sell (\$260,000) exceeded the \$250,000 carrying amount, so no loss was recognized and depreciation stopped. At December 31, fair value less costs to sell is \$245,000 - \$25,000 = \$220,000, below the \$250,000 carrying amount, so Grizzly recognizes a \$30,000 loss and reports the machine at \$220,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00261">

Kodiak Corp.'s equipment account showed a gross cost of \$900,000 at January 1, Year 2. Kodiak had the following equipment costs and transactions during Year 2:

| Item | Amount |
|---|---:|
| Invoice price of a new machine | \$100,000 |
| Freight to deliver the new machine | 5,000 |
| One-year service contract for the new machine | 3,000 |
| Overhaul of an older machine that extends its useful life by three years, debited to the asset account | 40,000 |
| Routine maintenance | 12,000 |
| Cost of equipment sold for \$25,000, with accumulated depreciation of \$50,000 | 70,000 |

What gross cost should Kodiak report for equipment at December 31, Year 2?

- [o] \$975,000
  > Beginning cost plus the new machine's \$105,000 cost (with freight) and the \$40,000 overhaul, less the \$70,000 cost of the equipment sold.
- \$987,000
  > This adds the routine maintenance. Ordinary maintenance keeps equipment in normal operating condition and is expensed as incurred.
- \$1,025,000
  > This removes only the \$20,000 book value of the equipment sold. A disposal removes the asset's full cost from the gross cost column and its accumulated depreciation from the other column.
- \$1,045,000
  > This leaves the equipment sold in the account. A disposal removes the asset's cost from the gross cost column of the rollforward.

The rollforward of gross cost is beginning balance plus additions less disposals. Additions are the new machine at \$105,000 (the \$100,000 price plus \$5,000 of freight; the service contract is a prepaid expense) and the \$40,000 overhaul, which extends useful life. The disposal removes the \$70,000 cost of the equipment sold. Gross cost is \$900,000 + \$105,000 + \$40,000 - \$70,000 = \$975,000. The routine maintenance is expensed, and the \$5,000 gain on the sale goes to the income statement.

</MultipleChoice>
