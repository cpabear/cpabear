---
uid: aud-auditing-property-plant-and-equipment
description: "Auditing PP&E: the rollforward, vouching additions, disposals, depreciation, and repairs expense. Free AUD chapter with practice questions."
---

# Auditing Property, Plant, and Equipment

<Picture name="ledger" />

Property, plant, and equipment (PP&E) changes slowly. Most of the buildings and machines on this year's balance sheet were there last year and were audited then. So instead of re-auditing the whole balance every year, the auditor starts from the prior year's audited balance and concentrates on what changed: **additions**, **disposals**, and **depreciation**. This chapter follows that rollforward, then covers the search for capital items hidden in repair expense, impairment, and disclosure.

---

## Starting with the Rollforward {/* #starting-with-the-rollforward */}

The auditor obtains a schedule from the client that rolls each asset class forward:

$$
\text{Beginning Balance} + \text{Additions} - \text{Disposals} = \text{Ending Balance}
$$

The auditor agrees the beginning balances to the prior year's audited figures, agrees the ending balances to the general ledger, and then tests the two moving parts. Accumulated depreciation gets the same treatment, with depreciation expense as the addition and the accumulated depreciation on disposed assets as the reduction.

Say that Sloth Security's equipment account starts the year at \$2,400,000. The company buys \$450,000 of equipment and sells equipment that had cost \$120,000, so the account should end the year at \$2,730,000:

```drawing
id: FIG-AUD-00279
# Each end of the rollforward has its own check
text: A rollforward of Sloth Security's equipment, at cost. It starts at $2,400,000, which agrees to last year's audited statements. Equipment bought adds $450,000, and equipment sold takes off its cost of $120,000. It ends at $2,730,000, which agrees to the general ledger.
slide: aud/10.7/roll/2
bridge h=400 max=2850000 $
- (start) Last year's // audited balance | 2400000
- Bought | +450000
- Sold, // at cost | -120000
- (total) green This year's // general ledger | 2730000
[phone]
table Sloth's equipment, at cost |
- Last year's audited balance | $2,400,000
- Bought | 450,000
- Sold, at cost | (120,000)
- (total) This year's general ledger | $2,730,000
```

<RealExample logos="worldcom" title="Two rollforwards that did not agree">

<Picture name="phone-tower" />

When the rollforward does not agree, the difference has to be run down. In 2001, WorldCom, then a giant phone company, began to book rent that it paid to other phone companies as equipment under construction. For the first nine months of that year, its auditor's rollforward showed \$2.7 billion moving out of construction in progress, and the company's own showed \$5.6 billion, "a difference of \$2.9 billion." A [committee of WorldCom's board](https://sec.gov/Archives/edgar/data/723527/000093176303001862/dex991.htm) reported in 2003 that it had found no sign that anyone asked why, and that the auditor had tested "only a handful" of the construction projects.

</RealExample>

<MultipleChoice id="MCQ-AUD-00716">

The auditor of Kodiak Partners has agreed the beginning balance of Kodiak's equipment rollforward to the prior year's audited figures and has vouched the year's additions. The rollforward schedule for Year 1 includes the following:

| Item | Amount |
|---|---:|
| Equipment, at cost, January 1, Year 1 | \$3,000,000 |
| Additions | 500,000 |
| Depreciation expense for Year 1 | 400,000 |
| Equipment sold during Year 1: cost | 250,000 |
| Equipment sold during Year 1: accumulated depreciation | 180,000 |
| Equipment sold during Year 1: sale proceeds | 90,000 |

What ending balance should the auditor expect in the equipment account, at cost, at December 31, Year 1?

- [o] \$3,250,000
  > Beginning cost of \$3,000,000, plus \$500,000 of additions, less the \$250,000 cost of the equipment sold.
- \$3,320,000
  > This removes the accumulated depreciation on the equipment sold (\$180,000) instead of its cost. That amount comes out of the accumulated depreciation rollforward; the equipment account loses the full \$250,000 cost.
- \$3,410,000
  > This removes the sale proceeds (\$90,000). The proceeds measure the gain or loss on the sale; the asset account is reduced by the cost of what was sold.
- \$3,500,000
  > This ignores the sale. Equipment that has been sold must come off the books at its cost.

The rollforward is beginning balance plus additions minus disposals equals ending balance, all at cost for the asset account: \$3,000,000 + \$500,000 - \$250,000 = \$3,250,000. Accumulated depreciation has its own rollforward, with depreciation expense as the addition and the \$180,000 on the equipment sold as the reduction. The proceeds of \$90,000, compared with the \$70,000 carrying amount, give a \$20,000 gain, which the auditor recalculates separately.

```drawing
id: FIG-AUD-01219
# Each line of the schedule has one place to go
text: Equipment, at cost: $3,000,000 at January 1; Add $500,000; Take off $250,000. Accumulated depreciation: Add $400,000; Take off $180,000. Gain on the sale: $90,000 received; Less $70,000 carrying amount.
buckets
- Equipment, at cost
  - $3,000,000 at January 1
  - Add $500,000
  - __Take off $250,000__
- Accumulated depreciation
  - Add $400,000
  - Take off $180,000
- Gain on the sale
  - $90,000 received
  - Less $70,000 // carrying amount
```

</MultipleChoice>

---

## Vouching Additions {/* #vouching-additions */}

For significant additions, the auditor examines:

- **Authorization**, such as an approved capital expenditure request or board approval for large projects
- **Vendor invoices, purchase contracts, and payment records**, to confirm the cost (including freight, installation, and other costs needed to get the asset ready for use)
- **The asset itself**, by physical inspection of significant items, to confirm it exists and is in service

The auditor also checks that each addition was properly capitalized under the entity's policy, assigned to the right asset class, and given a sensible useful life and depreciation method. Errors run both ways: capitalizing an item that should have been expensed overstates assets and income, and expensing an item that should have been capitalized understates them.

<Picture name="alarm-watch" />

**Example.** Sloth Security bought surveillance equipment for \$450,000. The auditor agrees the cost to the vendor invoice and the payment, confirms that the purchase was approved in the capital budget, inspects the equipment at the main facility, and confirms it was recorded as security equipment with a seven-year life consistent with similar assets.

Physical inspection works in two directions, just as test counts do for inventory. Selecting items from the asset register and finding them on the premises tests **existence**. Selecting assets on the premises and finding them in the register tests **completeness**.

```drawing
id: FIG-AUD-00280
# Where the test starts decides what it shows
text: Two directions between the asset register and the premises. Picking items from the register and finding them on the premises tests existence. Picking items on the premises and looking them up in the register tests completeness.
slide: aud/10.7/gone/3
svg h=326
<g><rect x="2" y="2" width="400" height="320" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="202" y="153" text-anchor="middle">Asset register</text><text x="202" y="197" text-anchor="middle" class="ax">What the books say</text></g>
<g><rect x="1278" y="2" width="400" height="320" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1478" y="153" text-anchor="middle">The premises</text><text x="1478" y="197" text-anchor="middle" class="ax">What is there</text></g>
<text x="840" y="50" text-anchor="middle">Pick from the register, and find it</text>
<path d="M410 74L1270 74M1255.5 65.1L1270 74L1255.5 82.9" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="840" y="120" text-anchor="middle" font-weight="500">Existence</text>
<text x="840" y="218" text-anchor="middle">Pick from the floor, and look it up</text>
<path d="M1270 242L410 242M424.5 250.9L410 242L424.5 233.1" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="840" y="288" text-anchor="middle" font-weight="500">Completeness</text>
[phone]
svg h=506 w=760
<g><rect x="2" y="2" width="756" height="110" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="380" y="70" text-anchor="middle">Asset register</text></g>
<g><rect x="2" y="392" width="756" height="110" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="380" y="460" text-anchor="middle">The premises</text></g>
<path d="M40 120L40 384M48.9 369.5L40 384L31.1 369.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="70" y="196">Find what is</text>
<text x="70" y="240">in the register</text>
<text x="70" y="310" font-weight="500">Existence</text>
<path d="M430 384L430 120M421.1 134.5L430 120L438.9 134.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="460" y="196">Look up what</text>
<text x="460" y="240">is on the floor</text>
<text x="460" y="310" font-weight="500">Completeness</text>
```

<MultipleChoice id="MCQ-AUD-00717">

Polar Inc. bought a machine listed at \$425,000 for \$400,000. It also paid \$12,000 of freight, \$18,000 for installation and testing, and \$9,000 for a three-year maintenance contract. In vouching this addition, what amount should the auditor expect Polar to have capitalized?

- \$400,000
  > This is the purchase price alone. Freight, installation, and testing are costs needed to get the machine ready for use, so they are part of its cost.
- [o] \$430,000
  > The \$400,000 price paid, plus \$12,000 of freight and \$18,000 of installation and testing: all costs needed to get the machine ready for use.
- \$439,000
  > This also capitalizes the maintenance contract. The contract pays for service over the next three years, so it is a prepaid expense, not a cost of getting the machine ready for use.
- \$455,000
  > This starts from the \$425,000 list price. Cost is the price Polar actually paid after the negotiated discount.

When vouching a significant addition, the auditor agrees the cost to vendor invoices, contracts, and payment records, and checks that it includes the costs needed to get the asset ready for its intended use, such as freight and installation, and nothing else: \$400,000 + \$12,000 + \$18,000 = \$430,000. The maintenance contract is expensed over the three years it covers. The auditor also checks the authorization, inspects the machine, and reviews its asset class, useful life, and depreciation method.

```drawing
id: FIG-AUD-01220
# What it took to get the machine running
text: A running total: Price paid, $400,000; freight, plus $12,000; installation and testing, plus $18,000; cost of the machine, $430,000. The $9,000 of maintenance is for later years.
bridge h=360 min=380000 $
- (start) Price paid | 400000
- Freight | +12000
- Installation // and testing | +18000
- (total) Cost of // the machine | 430000
small The columns start at $380,000. The $9,000 of maintenance is for later years.
[phone]
table | Amount
- Price paid | $400,000
- Freight | 12,000
- Installation and testing | 18,000
- (total) Cost of the machine | $430,000
small The $9,000 of maintenance is for later years.
```

</MultipleChoice>

### Evidence of Ownership {/* #evidence-of-ownership */}

Seeing an asset proves that it exists, not that the entity owns it. A machine on the plant floor may be leased, or on loan from a supplier for a trial, so the auditor tests the **rights** assertion separately, with documents that show title. For land and buildings, the best evidence is the **deed**, which the auditor can compare with the copy recorded in the county's public records, supported by the **title insurance policy** and **property tax bills** addressed to the entity. For vehicles, the auditor examines the **certificates of title**. Equipment has no title document, so paid vendor invoices and purchase contracts in the entity's name serve the same purpose.

```drawing
id: FIG-AUD-00281
# Which paper shows who owns it
text: Three kinds of property and the document to examine for each. For land and buildings, the deed. For vehicles, the certificate of title. For equipment, a paid invoice in the entity's name.
slide: aud/10.7/own
cards h=220
- ![deed] Land and buildings ;; The deed
- ![old-vans] Vehicles ;; The certificate of title
- ![control-gear] Equipment ;; A paid invoice in the entity's name
```

<Picture name="contract" />

The test also runs the other way. Equipment the entity uses under a lease does not belong in its owned PP&E; under ASC 842, a lessee reports it as a right-of-use asset. Reading lease agreements and reviewing rent and lease expense helps the auditor tell the two apart.

**Example.** Panda Industries reports a warehouse it bought during the year for \$2,000,000. Touring the warehouse supports existence. To test rights, the auditor examines the deed, agrees it to the copy recorded with the county, and checks that the property tax bill for the year is addressed to Panda.

<MultipleChoice id="MCQ-AUD-00718">

Bear Co. reports land and a headquarters building that it bought several years ago, with a carrying amount of \$4,800,000. During the Year 2 audit, the auditor wants evidence about the rights and obligations assertion for these assets. Which of the following procedures provides the most persuasive evidence that Bear owns them?

- Touring the building and noting that Bear's staff occupy it
  > Inspection supports existence: the building is there and Bear uses it. A tenant occupies a building too, so occupancy does not show that Bear holds title.
- Recalculating the building's depreciation since acquisition
  > Recalculation tests the accuracy of depreciation on an asset already assumed to be Bear's. It gives no evidence about who holds title.
- Scanning repairs expense for building costs not capitalized
  > This search finds capital costs left in expense, which bears on completeness and classification. It does not show whether Bear owns the property.
- [o] Examining the recorded deed and the property tax bills
  > A deed recorded in the public records, supported by tax bills addressed to Bear, is evidence of title, which is what the rights assertion asks about.

Physical inspection shows that an asset exists, not who owns it. For real property, the auditor tests rights by examining the deed and comparing it with the copy recorded in the county's public records, supported by the title insurance policy and property tax bills addressed to the entity. Assets the entity uses but does not own, such as equipment under a lease, are identified by reading lease agreements and reviewing rent and lease expense. The carrying amount and the age of the property do not change which evidence addresses ownership.

</MultipleChoice>

---

## Reviewing Disposals {/* #reviewing-disposals */}

When assets are sold, scrapped, or retired, the cost and accumulated depreciation must come off the books and any gain or loss must be measured correctly. The auditor reviews the schedule of disposals and the authorization for each one, recalculates the gain or loss, and makes sure depreciation was recorded up to the date of disposal. Skipping the current year's depreciation before removing the asset overstates the carrying amount and misstates the gain or loss.

<Picture name="scrap-cameras" />

The harder problem is the disposal nobody recorded. Assets that were scrapped, abandoned, or idled may still be on the register, overstating PP&E. To find them, the auditor asks plant and operations personnel about retirements, looks for proceeds from scrap sales in miscellaneous income, and notes when new assets clearly replaced old ones that are still listed.

**Example.** Grizzly Industries sold equipment for \$30,000. Its cost was \$120,000 and accumulated depreciation through the sale date was \$100,000, a carrying amount of \$20,000. The auditor recalculates a \$10,000 gain (\$30,000 - \$20,000) and agrees it to the recorded entry:

```journal
Dr. Cash[a] 30,000
Dr. Accumulated Depreciation[ca] 100,000
Cr. Equipment[a] 120,000
Cr. Gain on Disposal of Equipment[g] 10,000
```

<MultipleChoice id="MCQ-AUD-00719">

During the audit of Grizzly Industries for Year 1, the auditor learns that the company replaced several production machines during the year. The auditor is concerned that some old machines were scrapped but never removed from the equipment accounts. Which of the following procedures would most likely detect this?

- [o] Reviewing miscellaneous income for proceeds from sales of scrap
  > Scrapped machines are often sold for their scrap value, and the proceeds tend to land in miscellaneous income. A scrap sale with no recorded disposal points to an asset still on the books.
- Vouching recorded equipment additions to vendor invoices
  > This tests the cost and existence of the new machines. It says nothing about whether the old ones were removed.
- Recalculating depreciation expense for a sample of equipment
  > Recalculation checks the arithmetic for assets in the register. A scrapped machine still in the register would be depreciated correctly on paper, so the error would not show up.
- Tracing equipment observed on the plant floor to the asset register
  > This direction tests completeness: are the assets on hand recorded? A scrapped machine is no longer on the floor, so a test that starts there cannot find it.

An unrecorded disposal overstates PP&E, which is an existence problem. Because the disposal was never recorded, the auditor looks for traces of it outside the PP&E accounts: proceeds from scrap sales in miscellaneous income, inquiries of plant personnel about retirements, and new assets that clearly replaced old ones still listed. Selecting items from the asset register and looking for them on the premises would also work, because that test starts with the recorded assets.

```drawing
id: FIG-AUD-01221
# The machine is gone, but its scrap money is not
text: The asset register: Still lists it. The plant floor: Nothing to see. Miscellaneous income: Shows the scrap sale.
cards h=200
- ![ledger] The asset register ;; Still lists it
- ![factory] The plant floor ;; Nothing to see
- ![coins] Miscellaneous income ;; __Shows the scrap sale__
```

</MultipleChoice>

---

## Testing Depreciation {/* #testing-depreciation */}

The auditor tests depreciation expense by recalculation for a sample of assets, often supplemented by an analytical procedure: dividing each class's depreciation expense by its average depreciable cost gives an implied rate that should be consistent with the useful lives in the entity's policy. The auditor also checks that methods and lives are applied consistently from year to year and still make sense given how the assets are actually used.

**Example.** Polar Inc. depreciates equipment straight-line. For a \$200,000 machine with a 10-year life and \$20,000 salvage value, the auditor recalculates annual depreciation of (\$200,000 - \$20,000) ÷ 10 = \$18,000, which agrees with the client's records.

The auditor can also turn the analysis around and build an expectation of the year's expense for a whole asset class. Two adjustments make the expectation precise. Assets that are fully depreciated but still in use stay in the cost balance, yet they no longer generate depreciation, so the auditor removes them from the base. Assets added or disposed of during the year are depreciated only for the part of the year they were in service, under the entity's policy (often by month). The auditor then compares the expectation with the recorded expense and investigates any difference larger than the threshold set for the procedure. A recorded amount well above the expectation can mean, for example, that the client is still depreciating fully depreciated assets or took a full year on assets bought during the year.

<MultipleChoice id="MCQ-AUD-00720">

Polar Inc. depreciates its equipment straight-line over 10 years with no salvage value, taking depreciation for the months an asset is in service. To develop an expectation of Year 2 depreciation expense, the auditor gathers the following data:

| Item | Amount |
|---|---:|
| Equipment cost, January 1, Year 2 | \$5,400,000 |
| Fully depreciated equipment still in use, included in the cost above | 400,000 |
| Equipment purchased and placed in service on July 1, Year 2 | 1,200,000 |
| Depreciation expense recorded by Polar for Year 2 | 610,000 |

There were no disposals. What amount should the auditor expect Polar's Year 2 depreciation expense to be?

- \$500,000
  > This depreciates the \$5,000,000 of equipment that is not yet fully depreciated but leaves out the July 1 purchase, which was in service for six months: \$1,200,000 ÷ 10 × 6/12 = \$60,000.
- [o] \$560,000
  > Depreciation on the equipment held all year is (\$5,400,000 - \$400,000) ÷ 10 = \$500,000, and the July 1 purchase adds \$1,200,000 ÷ 10 × 6/12 = \$60,000.
- \$600,000
  > This depreciates the whole \$5,400,000 beginning balance (\$540,000) and adds the \$60,000 for the July 1 purchase. It includes \$400,000 of equipment that is already fully depreciated and generates no more expense.
- \$620,000
  > This takes a full year of depreciation on the July 1 purchase (\$120,000) instead of six months.

The expectation starts from the depreciable base: the January 1 cost less the fully depreciated equipment still on the books, \$5,400,000 - \$400,000 = \$5,000,000, which gives \$500,000 for the year. The July 1 purchase adds six months, \$60,000, for an expectation of \$560,000. Polar's recorded \$610,000 is not part of the expectation; it is what the expectation is compared with. The \$50,000 difference goes to the auditor's threshold, and if it is larger, the auditor investigates, starting with whether Polar depreciated fully depreciated equipment or took a full year on the additions.

```drawing
id: FIG-AUD-01222
# Old equipment adds nothing, and new equipment half a year
text: Bars to compare. Cost on January 1: $5,400,000: $5,000,000 (12 months: $500,000) and $400,000 (used up: $0). Bought on July 1: $1,200,000 (6 months: $60,000).
stack max=5400000 Cost on January 1: $5,400,000
- gray 5000000 $5,000,000 ;; 12 months: $500,000
- (hatch) 400000 $400,000 ;; Used up: $0
stack max=5400000 Bought on July 1
- green 1200000 $1,200,000 ;; 6 months: $60,000
```

</MultipleChoice>

### What Disposal Gains Say About Useful Lives {/* #what-disposal-gains-say-about-useful-lives */}

<Picture name="three-trucks" />

Useful lives and salvage values are accounting estimates, and the entity's own disposals are a ready test of them. The gain or loss on a sale is the difference between what the asset fetched and its carrying amount, so a steady pattern of gains means carrying amounts have been running below what the assets are worth: depreciation has been too fast, because the lives are too short or the salvage values too low. A steady pattern of losses points the other way, to lives that are too long. Many fully depreciated assets still in service send the same signal as recurring gains.

When the evidence shows that an estimate no longer fits how the assets are actually used, management revises it, and the auditor checks the accounting. A change in useful life or salvage value is a **change in accounting estimate**, applied **prospectively** under ASC 250: the carrying amount at the date of the change, less the new salvage value, is spread over the remaining life. Prior years are not restated.

**Example.** Grizzly Industries depreciates forklifts over five years with no salvage value, but it keeps them about eight years and records a gain on nearly every sale. A forklift that cost \$40,000 has a carrying amount of \$16,000 after three years. If Grizzly revises the total life to eight years, leaving five, and the salvage value to \$4,000, depreciation becomes (\$16,000 - \$4,000) ÷ 5 = \$2,400 a year, starting with the year of the change.

```drawing
id: FIG-AUD-00282
# After year 3, the forklift's depreciation slows down
text: The forklift's carrying amount over eight years. It falls from $40,000 by $8,000 a year to $16,000 at the end of year 3. On the old plan it would reach $0 at the end of year 5. After the change it falls by $2,400 a year, to its salvage value of $4,000 at the end of year 8.
chart h=520 x=0..8 y=0..40000:10000 $ xt="0 Bought, 3 Year 3, 5 Year 5, 8 Year 8"
- line gray 0,40000 5,0 at=2.6,5000 ;; Old plan
- line green 0,40000 3,16000 8,4000 at=5.2,18000 ;; New plan, $2,400 a year
- dot green 3,16000 at=1.95,13800 ;; $16,000
- dot green 8,4000 at=7.6,7500 ;; $4,000
[phone]
chart h=560 x=0..8 y=0..40000:10000 $ xt="0 Start, 3 Year 3, 8 Year 8"
- line gray 0,40000 5,0 at=1.2,5000 ;; Old plan
- line green 0,40000 3,16000 8,4000 at=4.9,25000 ;; New plan
- dot green 3,16000 at=0.5,13500 ;; $16,000
- dot green 8,4000 at=6.9,12800 ;; $4,000
```

<MultipleChoice id="MCQ-AUD-00721">

Kodiak Partners depreciates its trucks over four years with no salvage value. It sold 24 trucks, most after five or six years, for about 20% of their cost and recorded gains on 22 of them. What does this pattern most likely indicate?

- [o] The useful lives are too short, so depreciation has been too fast
  > Steady gains mean carrying amounts have run below what the trucks are worth. Trucks kept five or six years and sold for 20% of cost outlast a four-year life with no salvage value.
- The useful lives are too long, so depreciation has been too slow
  > Lives that are too long leave carrying amounts too high, which produces recurring losses on disposal, not gains.
- The trucks may be impaired and need a recoverability test this year
  > Impairment indicators point to a decline in value. Gains on sale show that the trucks are worth more than their carrying amounts, not less.
- Some truck disposals have likely gone unrecorded in the asset accounts
  > Unrecorded disposals leave assets on the register and are found through scrap proceeds or inquiries of plant personnel. These sales were recorded, with gains.

The gain or loss on a sale compares the proceeds with the carrying amount. When nearly every sale produces a gain, the carrying amounts have been running below the assets' value, which means depreciation has been too fast: the useful lives are too short, the salvage values too low, or both. Kodiak keeps its trucks five or six years and recovers about 20% of their cost, yet depreciates them to zero over four years. The auditor discusses the estimates with management; a revision is a change in accounting estimate, applied prospectively.

```drawing
id: FIG-AUD-01223
# The books reach zero while the trucks still have value
text: A line of a truck's carrying amount, as a share of its cost. It falls from 100% to zero at the end of year 4 and stays there. A dot after five or six years, at about 20%, shows what the trucks sell for. The whole price is a gain.
chart h=460 x=0..6 y=0..100:50 % xt="0 Bought, 4 Year 4, 5.5 Sold" left=130 right=130
- line gray 0,100 4,0 6,0
- dot green 5.5,20
- note 0.95,28 ;; Carrying amount
- note 5.2,40 ;; Sells for about 20%
small Share of a truck's cost
[phone]
chart h=460 x=0..6 y=0..100:50 % xt="0 Bought, 4 Year 4, 5.5 Sold" left=130 right=110
- line gray 0,100 4,0 6,0
- dot green 5.5,20
- note 3.4,70 ;; Carrying amount
- note 4.95,40 ;; About 20%
small Share of a truck's cost
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00722">

On January 1, Year 1, Kodiak Partners bought a truck for \$60,000 and depreciated it straight-line over four years with no salvage value. Effective January 1, Year 3, it revises the truck's total useful life to six years and its salvage value to \$12,000. What depreciation expense should the auditor expect for Year 3?

- \$3,000
  > This spreads the remaining depreciable amount of \$18,000 over the full six-year life. Only four years of the revised life remain after Year 2.
- [o] \$4,500
  > The carrying amount at January 1, Year 3, is \$30,000. Less the \$12,000 salvage value, \$18,000 is spread over the four remaining years.
- \$7,500
  > This ignores the new salvage value and depreciates the whole \$30,000 carrying amount over the four remaining years.
- \$8,000
  > This applies the new estimates from the date of purchase: (\$60,000 - \$12,000) ÷ 6. A change in estimate does not reach back to the purchase date; it starts from the carrying amount at the date of the change.

After two years at \$15,000 a year, the truck's carrying amount at January 1, Year 3, is \$60,000 - \$30,000 = \$30,000. With a six-year total life, four years remain. A change in useful life or salvage value is a change in accounting estimate, applied prospectively: (\$30,000 - \$12,000) ÷ 4 = \$4,500 a year for Years 3 through 6. Years 1 and 2 are not restated.

```drawing
id: FIG-AUD-01224
# The new estimates touch only what is left in Year 3
text: A bar. The truck's cost: $60,000: $30,000 (years 1 and 2, as before), $18,000 (years 3 to 6, $4,500 a year) and $12,000 (salvage).
stack max=60000 The truck's cost: $60,000
- gray 30000 $30,000 ;; Years 1 and 2, as before
- green 18000 $18,000 ;; Years 3 to 6, __$4,500 a year__
- (hatch) 12000 $12,000 ;; Salvage
```

</MultipleChoice>

---

## Searching Repairs Expense for Capital Items {/* #searching-repairs-expense-for-capital-items */}

<Picture name="invoice" />

One of the most productive PP&E procedures looks outside PP&E entirely. The auditor scans **repairs and maintenance expense** for large or unusual charges and examines the invoices for any that extend an asset's life, increase its capacity, or improve its efficiency, since those costs should be capitalized. Data analytics makes it easy to list every repair invoice over a threshold for review.

```drawing
id: FIG-AUD-00283
# A new system is an asset, and a repair is an expense
text: Two groups of costs. A cost that extends an asset's life, adds capacity, or makes it work better is an asset. A cost that only keeps it running is an expense.
slide: aud/10.7/both/2
buckets h=200
- ![cooling-unit] An asset
  - It extends the building's life
  - Or it adds capacity
  - Or it improves efficiency
- ![truck-repair] An expense
  - It only keeps the truck running
```

**Example.** In Bear Co.'s repairs and maintenance account, the auditor finds a \$75,000 charge for replacing the building's HVAC system. Replacing a major component that extends the building's life is a capital expenditure, so the auditor proposes an adjustment:

```journal
December 31
Dr. Building Improvements[a] 75,000
Cr. Repairs and Maintenance Expense[x] 75,000
```

The auditor would also consider the depreciation on the improvement from the date it was placed in service.

<MultipleChoice id="MCQ-AUD-00723">

In auditing Bear Co.'s Year 1 financial statements, the auditor uses data analytics to list every charge to repairs and maintenance expense over \$20,000 and examines the related invoices. Which of the following charges should the auditor propose to reclassify to property, plant, and equipment?

- Annual servicing of delivery trucks under a maintenance contract
  > Routine servicing keeps the trucks running at their existing level. It does not extend their lives or add capacity, so it stays in expense.
- Repainting the interior walls of the headquarters offices
  > Repainting is ordinary maintenance that preserves the building's condition. It is expensed.
- Repairing a broken conveyor belt to restore its normal operation
  > Fixing a breakdown returns the asset to its previous working order without improving it, so the cost is a repair.
- [o] Installing a new motor that raises a machine's output by 30%
  > A cost that increases an asset's capacity or efficiency is a capital expenditure. Leaving it in repairs understates equipment and net income, so the auditor proposes reclassifying it.

Scanning repairs and maintenance expense finds capital expenditures that never reached the asset accounts, which is why it is one of the most productive PP&E procedures. A cost is capitalized when it extends an asset's useful life, increases its capacity, or improves its efficiency. Costs that maintain an asset or restore it to its previous condition are expensed. Of the four charges, only the new motor makes the machine produce more. Along with the reclassification, the auditor considers depreciation on the motor from the date it was placed in service.

</MultipleChoice>

---

## Impairment, Cutoff, and Disclosure {/* #impairment-cutoff-and-disclosure */}

The auditor considers whether **impairment indicators** exist, such as idle plants, a significant drop in an asset's market value, or operating losses tied to a group of assets. If they do, the auditor evaluates management's impairment test as an accounting estimate. **Cutoff** for PP&E follows the same idea as for inventory: assets received and disposals completed before year-end belong in the current year.

Finally, the auditor reviews the notes for the depreciation methods and useful lives used, the balances of each major asset class and accumulated depreciation, assets **pledged as collateral**, impairment losses, and significant commitments to buy assets. Kodiak Partners, for example, has pledged \$3.2 million of buildings under its mortgage. The auditor agrees the pledge to the loan agreement and the bank confirmation and checks that the note discloses it.

<MultipleChoice id="MCQ-AUD-00724">

During the audit of Panda Industries' Year 1 financial statements, the auditor notes the following facts about Panda's property, plant, and equipment. Which of them is an impairment indicator that would lead the auditor to evaluate management's impairment test?

- Fully depreciated equipment that is still in regular use
  > Fully depreciated equipment has no carrying amount left to impair. Its continued use may suggest that useful lives were too short, a depreciation question rather than an impairment one.
- A rise in the market value of land held for a future plant
  > Impairment indicators point to a decline in value. A higher market value gives no reason to doubt that the land's carrying amount can be recovered.
- [o] A production line idle since March because demand collapsed
  > An idle asset group, and the drop in demand behind it, suggests that the assets may not recover their carrying amount. The auditor evaluates management's impairment test as an accounting estimate.
- A new warehouse built during the year within its approved budget
  > A new asset completed within budget shows no sign of a decline in value. The auditor vouches the addition, but nothing calls for an impairment test.

The auditor considers whether impairment indicators exist, such as idle plants, a significant drop in an asset's market value, or operating losses tied to a group of assets. When they do, the auditor evaluates management's impairment test as an accounting estimate, including its forecasts and other significant assumptions. Of the four facts, only the idle production line suggests the assets' carrying amount may not be recoverable.

</MultipleChoice>

### Evaluating Management's Impairment Test {/* #evaluating-managements-impairment-test */}

When an indicator is present, the auditor checks that management ran the right test and fed it reasonable numbers. For assets held and used, ASC 360 tests impairment in two steps. First, **recoverability**: management compares the carrying amount of the asset group with the **undiscounted** cash flows it expects from using the assets and eventually disposing of them. If those cash flows equal or exceed the carrying amount, no impairment loss is recognized, even if fair value is lower. Second, if the carrying amount is not recoverable, the loss is the amount by which the carrying amount exceeds the group's **fair value**.

<Picture name="shut-cannery" />

The auditor tests both steps. It compares the cash flow forecasts with budgets the board has approved, with the group's recent results, and with management's plans; a forecast that assumes an idle line will restart at full capacity is not credible if management has decided to close it. It evaluates the support for fair value, often an appraisal by a valuation specialist. And it checks the mechanics, because two errors are common: measuring the loss against the undiscounted cash flows instead of fair value, which usually understates it, and using discounted cash flows in the recoverability step, which can report a loss on assets that are recoverable.

**Example.** Panda Industries' idle production line has a carrying amount of \$900,000. Management forecasts undiscounted cash flows of \$700,000, and an appraiser values the line at \$550,000. The line fails the recoverability test, so the loss is \$900,000 - \$550,000 = \$350,000. Panda recorded \$200,000, the shortfall against the undiscounted cash flows, so the auditor proposes an adjustment of \$150,000.

```drawing
id: FIG-AUD-00284
# The write-down goes to fair value, not to the cash flows
text: Three amounts for Panda Industries' idle line. Its carrying amount is $900,000. Its undiscounted cash flows are $700,000, so it is not recoverable. Its fair value is $550,000, so the loss is $350,000.
slide: aud/10.7/imp/2
columns h=330 $
- gray Carrying amount | 900000
- gray Undiscounted // cash flows | 700000
- green Fair value | 550000
eq $900,000 | - $550,000 | = [g:$350,000 loss]
[phone]
stack max=900000 Carrying amount
- gray 900000 $900,000
stack max=900000 Undiscounted cash flows
- gray 700000 $700,000
stack max=900000 Fair value
- green 550000 $550,000
eq $900,000 | - $550,000 | = [g:$350,000 loss]
```

**When the forecast decides the test.** A hopeful forecast can make a loss disappear in the first step, before anyone looks at fair value. Kodiak Mills' pancake mix line stopped in March, when its biggest customer left. It is on the books at \$2,600,000, and management forecasts undiscounted cash flows of \$2,700,000, so it reports no loss. But the forecast has the line back at full speed next year, while the board's minutes say that the customer is not coming back, and next year's budget has the line at half speed. At half speed, the cash flows are \$2,200,000, which is \$400,000 short. The line fails the first step, and with a fair value of \$1,900,000, the loss is \$2,600,000 - \$1,900,000 = **\$700,000**. The auditor also looks at how last year's forecast turned out: if that one was too high, this one may be, too.

**When fair value comes from an appraiser.** An appraisal is evidence, not proof. The auditor asks whether the appraiser knows assets of this kind, whether the appraiser has any ties to the company, whether the assumptions and the method make sense, and whether the data that the company supplied is complete and accurate.

**When the asset will be sold.** The two steps are for assets that the company goes on using. An asset that meets the criteria for **held for sale** is carried at the lower of its carrying amount and its fair value **less the cost to sell it**, and depreciation stops. If Kodiak Mills held its line for sale, with \$30,000 of costs to sell, the loss would be \$2,600,000 - (\$1,900,000 - \$30,000) = **\$730,000**. So the auditor asks what management plans to do with an idle asset, and looks for the plan in the minutes.

<MultipleChoice id="MCQ-AUD-00725">

Sales of the products made by one of Grizzly Industries' asset groups have fallen sharply, and Grizzly plans to keep using the group. At December 31, Year 2, the auditor gathers the following about the group:

| Item | Amount |
|---|---:|
| Carrying amount | \$2,400,000 |
| Undiscounted future cash flows from use and eventual disposal | 2,100,000 |
| Present value of those cash flows at Grizzly's borrowing rate | 1,900,000 |
| Fair value, per an independent appraisal | 1,800,000 |
| Costs to sell, per the same appraisal | 40,000 |

What impairment loss should the auditor expect Grizzly to recognize for Year 2?

- \$300,000
  > This measures the loss against the undiscounted cash flows. Those cash flows only decide whether the carrying amount is recoverable; the loss is measured against fair value.
- \$500,000
  > This measures the loss against the present value of Grizzly's own forecasts. The loss is the excess of the carrying amount over fair value, which the appraisal supports at \$1,800,000.
- [o] \$600,000
  > The undiscounted cash flows of \$2,100,000 fall short of the \$2,400,000 carrying amount, so the group is not recoverable, and the loss is \$2,400,000 - \$1,800,000.
- \$640,000
  > This subtracts the costs to sell, the measure for assets held for sale. Grizzly plans to keep using the group, so it is held and used, and the loss is measured against fair value alone.

The impairment test for assets held and used has two steps. Recoverability: the \$2,100,000 of undiscounted cash flows is less than the \$2,400,000 carrying amount, so the carrying amount is not recoverable. Measurement: the loss is the excess of the carrying amount over fair value, \$2,400,000 - \$1,800,000 = \$600,000. The present value of Grizzly's forecasts and the costs to sell are not used. The auditor would also test the forecasts against approved budgets and recent results, and evaluate the support for the appraisal.

```drawing
id: FIG-AUD-01225
# One amount starts the test, and another measures the loss
text: Bars to compare. Step 1: undiscounted cash flows: $2,100,000 (less than the $2,400,000, so test further). Step 2: fair value: $1,800,000 and $600,000 (the loss).
stack max=2400000 Step 1: undiscounted cash flows
- gray 2100000 $2,100,000 ;; Less than the $2,400,000, so test further
- (hatch) 300000
stack max=2400000 Step 2: fair value
- gray 1800000 $1,800,000
- green 600000 $600,000 ;; The loss
```

</MultipleChoice>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00726">

Kodiak Partners' accumulated depreciation was \$1,200,000 at January 1, Year 2, and depreciation expense for the year was \$300,000. On July 1, it sold a machine that cost \$100,000 and had accumulated depreciation of \$60,000 at January 1, plus \$5,000 recorded in Year 2. What ending balance should the auditor expect in accumulated depreciation?

- \$1,400,000
  > This removes the machine's \$100,000 cost from accumulated depreciation. The cost comes out of the equipment account; accumulated depreciation loses only the depreciation recorded on the machine.
- [o] \$1,435,000
  > The beginning balance of \$1,200,000, plus \$300,000 of expense, less the \$65,000 recorded on the machine through its sale date.
- \$1,440,000
  > This removes only the \$60,000 of accumulated depreciation at the start of the year. The \$5,000 recorded on the machine in Year 2, before the sale, comes off too.
- \$1,500,000
  > This ignores the sale. When an asset is disposed of, its accumulated depreciation comes off the books along with its cost.

The accumulated depreciation rollforward adds the year's depreciation expense and removes the accumulated depreciation on assets disposed of, measured through the disposal date: \$60,000 at the start of the year plus \$5,000 for the first half of Year 2, or \$65,000. So \$1,200,000 + \$300,000 - \$65,000 = \$1,435,000. The sale proceeds are used to recalculate the gain or loss on the sale, not the rollforward.

```drawing
id: FIG-AUD-01226
# Only the machine's own depreciation comes off
text: A T account of Accumulated depreciation: credit side, January 1, $1,200,000; credit side, Year 2 expense, $300,000; debit side, Machine sold, to July 1, $65,000; credit side, December 31, $1,435,000.
tacct Accumulated depreciation
- right January 1 | 1,200,000
- right Year 2 expense | 300,000
- left Machine sold, to July 1 | 65,000
- right (total) December 31 | 1,435,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00727">

On January 1, Year 1, Bear Co. replaced a warehouse roof for \$80,000, extending the warehouse's useful life, but charged the cost to repairs expense. It depreciates building improvements straight-line over 10 years with no salvage value. By what amount is Year 1 pretax income understated?

- \$0
  > This treats the error as a matter of classification only. Expensing the cost puts the whole \$80,000 into Year 1 expense, instead of the \$8,000 of depreciation that capitalizing it would have produced.
- \$8,000
  > This is the depreciation Bear should have recorded on the roof, not the misstatement. The overstated expense is the \$80,000 charged to repairs less that \$8,000.
- [o] \$72,000
  > Bear expensed \$80,000 but should have recorded only \$8,000 of depreciation on the roof for Year 1, so expense is overstated and income understated by \$72,000.
- \$80,000
  > This leaves out the depreciation Bear would have recorded had it capitalized the roof. Capitalizing it adds \$8,000 of depreciation expense for Year 1.

A cost that extends an asset's useful life is a capital expenditure, and scanning repairs and maintenance expense is how the auditor finds one left in expense. Had Bear capitalized the roof, Year 1 would carry depreciation of \$80,000 ÷ 10 = \$8,000. Instead it carries \$80,000 of repairs expense, so expense is overstated and pretax income understated by \$80,000 - \$8,000 = \$72,000. The proposed adjustment capitalizes the roof and records the year's depreciation.

```drawing
id: FIG-AUD-01227
# Year 1 took ten years of the roof at once
text: A bar. The $80,000 in Year 1 repairs expense: $72,000 (belongs to Years 2 to 10) and $8,000 (Year 1).
stack max=80000 The $80,000 in Year 1 repairs expense
- green 72000 $72,000 ;; Belongs to Years 2 to 10
- gray 8000 $8,000 ;; Year 1
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00728">

Polar Inc. received and began using a \$90,000 machine on December 28, Year 1, but recorded the purchase on January 6, Year 2, when the vendor's invoice arrived. Which of the following describes the misstatement in Polar's December 31, Year 1, balance sheet?

- Equipment and accounts payable are both correctly stated
  > This treats the date the invoice arrived as controlling. Polar received the machine in Year 1, so the asset and the obligation to pay for it both belong in Year 1.
- Equipment is understated, but accounts payable is correct
  > This treats the liability as arising only when the invoice arrives. Polar owed the vendor from the moment it received the machine, so accounts payable is understated as well.
- Equipment and accounts payable are both overstated
  > This reverses the direction of the error. Nothing was recorded in Year 1, so both balances are too low, not too high.
- [o] Equipment and accounts payable are both understated
  > The machine was received and in use before year-end, but neither it nor the liability was recorded until January, so both balances are too low.

Cutoff for PP&E follows the same idea as for inventory: assets received before year-end belong in the current year. Polar received the machine on December 28, so at December 31, Year 1, it should have reported \$90,000 more equipment and \$90,000 more accounts payable. Recording the purchase when the invoice arrived in January understates both. The auditor would also consider depreciation from the date the machine was placed in service, which is small here.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00729">

During the audit of Grizzly Industries' Year 2 financial statements, the auditor examines the deed to Grizzly's main plant, which is recorded in Grizzly's name. A confirmation from Grizzly's bank reports a \$1,500,000 mortgage loan secured by the plant. The plant's carrying amount is \$4,000,000, and Grizzly reports the loan as debt. How should Grizzly report the plant?

- [o] As Grizzly's asset at \$4,000,000, with the pledge disclosed
  > The recorded deed shows that Grizzly holds title, so the plant is its asset at its carrying amount. Assets pledged as collateral are disclosed in the notes.
- As Grizzly's asset at \$2,500,000, net of the mortgage on it
  > The mortgage is a liability, reported as debt. It is not deducted from the asset that secures it.
- As Grizzly's asset at \$4,000,000, with no note about the mortgage
  > Grizzly does own the plant, but the notes must disclose assets pledged as collateral.
- As the bank's asset until the mortgage loan has been fully repaid
  > A lender's lien does not transfer ownership. Grizzly holds title, as the recorded deed shows, and the bank holds a claim against the plant.

The recorded deed is evidence that Grizzly owns the plant, which addresses the rights assertion, and the mortgage does not change that. The plant stays on Grizzly's balance sheet at its \$4,000,000 carrying amount, the loan is reported as debt, and the notes disclose that the plant is pledged as collateral. The auditor agrees the pledge to the loan agreement and the bank confirmation and checks that the note discloses it.

</MultipleChoice>
