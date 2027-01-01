---
uid: far-commitments-and-warranties
description: "Purchase commitments, premiums, and warranties: when to accrue, how to estimate, and what to disclose. Free FAR chapter with practice questions."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Commitments and Warranties

<Picture name="contract" />

Some obligations hinge on no uncertain event at all. A signed contract for a new assembly line, a take-or-pay agreement that commits a company to buy batteries for three more years, and a lease of a store that is still being finished are promises to act in the future. Neither party has performed yet, so they are generally disclosed rather than recorded, with one exception: a firm purchase commitment whose goods have lost value. Warranties and premium offers run the other way. The sale has already happened, a future cost is probable, and experience gives its amount, so the cost is accrued at the sale, much as a probable loss contingency is. U.S. GAAP commitment rules cover those disclosures, and revenue recognition rules decide which warranties are costs to accrue and which are revenue to defer.

This page builds on [Contingencies](./contingencies.md), which covers the three likelihood categories, loss and gain contingencies, and guarantees. It starts with commitments: unconditional purchase obligations, losses on firm purchase commitments, and leases signed but not yet commenced. Then come warranties, premium offers, and cash rebates. The rest of the page takes up the blueprint's **Analysis** task: "Review supporting documentation to determine whether a commitment or contingency requires recognition and/or disclosure in the financial statements." A simulation for this task hands you a lawyer's letter, board minutes, contracts, and claims data, and asks what belongs in the statements, so it draws on the rules from both pages. This page shows how to review the documents and works a full exercise for Grizzly Inc.: eight documents at year-end, a staff accountant's draft accruals and note with errors, and the corrected versions. A summary table, common traps, and practice questions close the page.

---

## Commitments {/* #commitments */}

A **commitment** is a promise to act in the future, such as a contract to buy inventory, a non-cancelable purchase obligation, or a signed construction contract. Because neither party has performed yet, an unexecuted commitment is generally **not recorded**. Significant commitments, such as contracts to acquire plant and equipment, unconditional purchase obligations, and long-term supply contracts, are **disclosed** in the notes. Disclose what remains to be paid, not the original contract price: amounts already paid are on the books.

<RealExample logos="southwest-airlines" title="Airplanes ordered but not delivered">

Southwest Airlines had promised to buy a lot of airplanes. At December 31, 2025, it had firm orders with Boeing through 2031 that would cost it \$14.8 billion, and its notes gave the amount for each year ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/92380/000009238026000004/R49.htm)). The airplanes had not come yet, so the \$14.8 billion was a commitment and not a liability.

```drawing
id: FIG-FAR-00161
# Southwest's note says how much, and when
text: Columns of what Southwest had promised to pay for airplanes at December 31, 2025, in billions of dollars: $4.2 in 2026, $2.7 in 2027, $2.7 in 2028, $2.5 in 2029, $1.5 in 2030, and $1.2 in 2031, or $14.8 in all.
slide: far/7.6/commit/3
columns h=320 $
- 2026 | 4.2
- 2027 | 2.7
- 2028 | 2.7
- 2029 | 2.5
- 2030 | 1.5
- 2031 | 1.2
small In billions
[phone]
svg w=820 h=380
<g><column x="19" y="56" width="98" height="260" class="gray" /><text x="68" y="42" text-anchor="middle" font-weight="500">$4.2</text><text x="68" y="366" text-anchor="middle">2026</text></g>
<g><column x="156" y="149" width="98" height="167" class="gray" /><text x="205" y="135" text-anchor="middle" font-weight="500">$2.7</text><text x="205" y="366" text-anchor="middle">2027</text></g>
<g><column x="293" y="149" width="98" height="167" class="gray" /><text x="342" y="135" text-anchor="middle" font-weight="500">$2.7</text><text x="342" y="366" text-anchor="middle">2028</text></g>
<g><column x="429" y="161" width="98" height="155" class="gray" /><text x="478" y="147" text-anchor="middle" font-weight="500">$2.5</text><text x="478" y="366" text-anchor="middle">2029</text></g>
<g><column x="566" y="223" width="98" height="93" class="gray" /><text x="615" y="209" text-anchor="middle" font-weight="500">$1.5</text><text x="615" y="366" text-anchor="middle">2030</text></g>
<g><column x="703" y="242" width="98" height="74" class="gray" /><text x="752" y="228" text-anchor="middle" font-weight="500">$1.2</text><text x="752" y="366" text-anchor="middle">2031</text></g>
<path d="M0 317.5H820" stroke="var(--text)" stroke-width="3" />
small In billions
```

</RealExample>

<MultipleChoice id="MCQ-FAR-00391">

On November 1, Year 1, Bear Co. signed a noncancelable \$4,000,000 contract for a new warehouse to be built in Year 2 and paid a \$600,000 deposit, which it recorded as construction in progress. The contractor had not begun work by December 31, Year 1. What amounts should Bear report as a liability for the contract and disclose as its remaining commitment, respectively, at December 31, Year 1?

- [o] \$0; \$3,400,000
  > The contract is unexecuted, so no liability is recorded. The note discloses the \$3,400,000 still to be paid; the \$600,000 deposit is already recorded as an asset.
- \$0; \$4,000,000
  > This discloses the original contract price. The \$600,000 already paid is on the books, so the commitment disclosed is what remains to be paid.
- \$3,400,000; \$0
  > This records the unexecuted contract as a liability. Bear owes nothing for work that has not been performed, so it discloses the commitment instead.
- \$3,400,000; \$3,400,000
  > This both records and discloses the remaining payments. An unexecuted commitment is not recorded, because neither party has performed.

A signed contract to acquire plant creates no liability until the contractor performs, so Bear records nothing beyond the \$600,000 deposit it paid. A significant commitment such as this is disclosed, at the amount still to be paid: \$4,000,000 - \$600,000 = \$3,400,000. As the contractor builds the warehouse in Year 2, Bear will record construction in progress and the amounts it owes.

```drawing
id: FIG-FAR-01170
# A signed contract is only disclosed until work begins
text: A bar. The warehouse contract: $4,000,000: $600,000 (deposit paid) and $3,400,000 (only in the notes).
stack max=4000000 The warehouse contract: $4,000,000
- green 600000 $600,000 ;; Deposit paid
- (hatch) 3400000 $3,400,000 ;; Only in the notes
```

</MultipleChoice>

### Unconditional Purchase Obligations {/* #unconditional-purchase-obligations */}

<Picture name="locked-files" />

Under a **take-or-pay** or **throughput** contract, the buyer must pay for a minimum quantity whether or not it takes delivery. Suppliers often use such contracts to finance the plant that will make the goods. U.S. GAAP requires disclosure of an unrecorded unconditional purchase obligation that has three features:

1. It is **noncancelable**, or cancelable only on a remote contingency, with the other party's permission, by signing a replacement agreement, or by paying a penalty large enough that continuing is reasonably assured.
2. It was negotiated as part of arranging **financing** for the facilities that will provide the goods or services.
3. Its **remaining term** is more than one year.

The note gives the nature and term of the obligation, the **fixed and determinable portion** at the balance sheet date in total and for each of the next five years, the nature of any variable components, and the amounts purchased under the obligation in each year for which an income statement is presented.

The buyer cannot always see the second feature. It does not have to investigate whether its supplier used the contract to get a loan when it would not otherwise know.

<RealExample logos="chevron" title="Paying for a pipeline, used or not">

<Picture name="pipeline" />

Chevron has long contracts for things such as pipelines and storage, and under some of them it pays whether or not it uses them. Its notes for 2025 list "throughput and take-or-pay agreements, some of which may relate to suppliers' financing arrangements." At the end of the year, it still had to pay \$1.3 billion in 2026, \$1.6 billion in 2027, \$1.8 billion in 2028, \$1.8 billion in 2029, \$1.7 billion in 2030, and \$11.1 billion after that ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/93410/000009341026000078/R33.htm), in a table that is in millions of dollars, though the page linked here does not say so). The note prints no total. By our own addition, the five years come to \$8.2 billion and the whole to \$19.3 billion, so the five yearly amounts alone would leave out more than half of it.

</RealExample>

<MultipleChoice id="MCQ-FAR-00392">

Under a noncancelable take-or-pay contract that Polar Co. used to finance its plant, Kodiak Corp. must buy at least 10,000 units a year from Polar for six years, Year 1 through Year 6, at \$50 a unit. Kodiak bought 12,000 units in each of Year 1 and Year 2 and expects to keep doing so. The market price is \$56. What total amount should Kodiak disclose as the fixed and determinable portion of the obligation at December 31, Year 2?

- [o] \$2,000,000
  > Four years remain, Year 3 through Year 6, each with a minimum of 10,000 units at \$50: 4 × \$500,000.
- \$2,400,000
  > This uses the 12,000 units Kodiak expects to buy. Only the 10,000-unit minimum is fixed and determinable; purchases above it are not obligations.
- \$2,500,000
  > This includes the Year 2 minimum, which Kodiak has already met. The disclosure covers the obligation remaining at the balance sheet date.
- \$3,000,000
  > This is the original six-year minimum. Two years of the obligation have been fulfilled, so they are no longer part of it.

The contract is noncancelable, was negotiated as part of the supplier's financing, and has more than one year left, so it is an unconditional purchase obligation that must be disclosed. The fixed and determinable portion at December 31, Year 2, is \$500,000 for each of Year 3 through Year 6, \$2,000,000 in total. Kodiak also discloses its purchases under the contract, \$600,000 in each of Year 1 and Year 2. No loss is recognized, because the \$56 market price is above the \$50 contract price.

```drawing
id: FIG-FAR-01171
# Only the minimum for the four years left is fixed
text: Columns. Year 1, bought: $600,000. Year 2, bought: $600,000. Year 3: $500,000. Year 4: $500,000. Year 5: $500,000. Year 6: $500,000.
columns h=320 $
- gray Year 1, // bought | 600000
- gray Year 2, // bought | 600000
- green Year 3 | 500000
- green Year 4 | 500000
- green Year 5 | 500000
- green Year 6 | 500000
[phone]
table | Bought | Minimum
- Year 1 | $600,000 |
- Year 2 | 600,000 |
- Year 3 | | $500,000
- Year 4 | | 500,000
- Year 5 | | 500,000
- Year 6 | | 500,000
- (total) Fixed | | $2,000,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00393">

At December 31, Year 1, Grizzly Inc. has four unrecorded take-or-pay contracts with suppliers. Which of the following must Grizzly disclose as an unconditional purchase obligation?

- A noncancelable contract with 8 months left, negotiated so the supplier could finance its plant
  > The remaining term must be more than one year. With 8 months left, the contract falls outside the disclosure requirement for unconditional purchase obligations.
- A noncancelable contract with 30 months left, negotiated as part of Grizzly's ordinary supply arrangements
  > An unconditional purchase obligation must have been negotiated as part of arranging financing for the facilities that provide the goods. This one was not, though it may still need disclosure as a significant commitment.
- A contract with 30 months left that Grizzly may cancel at any time without penalty
  > A contract Grizzly can walk away from freely is not unconditional. The obligation must be noncancelable, or cancelable only in remote or costly circumstances.
- [o] A noncancelable contract with 18 months left, negotiated so the supplier could finance its plant
  > This contract has all three features: it is noncancelable, it was negotiated as part of the supplier's financing, and more than one year remains.

U.S. GAAP requires disclosure of an unrecorded unconditional purchase obligation that is noncancelable (or cancelable only on a remote contingency or with a penalty large enough that continuing is reasonably assured), was negotiated as part of arranging financing for the facilities that will provide the goods or services, and has a remaining term of more than one year. Only the 18-month contract has all three. Grizzly discloses its nature and term, the fixed and determinable portion in total and for each of the next five years, any variable components, and the amounts purchased in each year presented.

```drawing
id: FIG-FAR-01172
# Three tests, and only one contract passes them all
text: Questions in order. Is it noncancelable? If no: The one that Grizzly may cancel. Did it help the supplier finance its plant? If no: The ordinary supply contract. Is more than a year left? If no: The one with 8 months left. At the end: The 18-month contract: disclose.
fork
- Is it noncancelable? | No > The one that Grizzly may cancel
- Did it help the supplier finance its plant? | No > The ordinary supply contract
- Is more than a year left? | No > The one with 8 months left
- (end) The 18-month contract: disclose
```

</MultipleChoice>

### Losses on Firm Purchase Commitments {/* #losses-on-firm-purchase-commitments */}

There is one important exception to not recording commitments. When the market price of goods covered by a firm, non-cancelable purchase commitment falls below the contract price, and the loss will not be recovered through firm sales contracts, the buyer recognizes the expected loss and a liability in the current period, measured the way inventory losses are. In the [Inventory](../assets/inventory.md#firm-purchase-commitments) chapter's example, Polar Co. has committed to pay \$90,000 for materials now worth \$74,000, so it recognizes a \$16,000 loss and liability before delivery and records the materials at \$74,000 when they arrive. A commitment priced below market produces no gain.

The loss is recognized only to the extent it is not protected. When firm, noncancelable sales contracts will recover the cost of some of the committed goods, those goods have lost no value to the buyer, and only the unprotected quantity is written down.

Once a loss on a firm purchase commitment has been accrued, **subsequent pre-delivery market price recoveries are not reversed** under U.S. GAAP. Consistent with the lower of cost and net realizable value rule for inventory, the write-down establishes a new cost basis for the committed goods: if market prices rebound before delivery, the buyer records no recovery gain and still brings the goods onto its books at the written-down amount when they arrive.

```drawing
id: FIG-FAR-00162
# When a purchase commitment brings a loss before delivery
text: Three questions, in order. Is the contract firm and noncancelable? Is the market price below the contract price? Are some of the goods not covered by firm sales contracts? If the answer to any of them is no, there is no loss to record. With three yes answers, the buyer records the loss on the goods that are not covered.
slide: far/7.6/drop/4
stairs
- Is it firm and // noncancelable? | No > No loss
- Is the market price // below the contract? | No > No loss, and no gain
- Are some goods // not covered by // firm sales? | No > No loss
- (end) Record the loss // on those goods
```

<MultipleChoice id="MCQ-FAR-00394">

At December 31, Year 1, Panda Industries had a noncancelable contract to buy 10,000 units of a material at \$20 a unit in March, Year 2; the market price was \$16. A firm contract to sell goods made with 4,000 of the units recovers their full contract cost plus a normal profit. No sales contract covers the other 6,000. What amount of loss should Panda recognize on the purchase commitment in its Year 1 income statement?

- \$0
  > Unexecuted commitments are usually not recorded, but a loss on a firm purchase commitment is the exception. The 6,000 unprotected units have lost value.
- \$16,000
  > This applies the \$4 decline to the 4,000 units covered by the sales contract. Those units are protected, because the sales price recovers their full cost.
- [o] \$24,000
  > The 6,000 unprotected units have lost \$4 each (\$20 - \$16). The 4,000 units covered by the firm sales contract have lost no value to Panda.
- \$40,000
  > This applies the decline to all 10,000 units. The firm sales contract protects 4,000 of them, so no loss is recognized on those units.

A loss on a firm, noncancelable purchase commitment is recognized when the market price falls below the contract price, unless firm sales contracts protect the amounts to be realized. Panda recognizes 6,000 × (\$20 - \$16) = \$24,000:

```journal
Dec 31, Year 1
Dr. Loss on purchase commitment[lo] 24,000
    Cr. Liability on purchase commitment[l] 24,000
```

```drawing
id: FIG-FAR-01173
# The firm sale protects 4,000 of the units
text: A bar. 10,000 units at $20, now worth $16: 6,000 units (lose $4 each: $24,000) and 4,000 units (covered by a firm sale: no loss).
stack max=10000 10,000 units at $20, now worth $16
- green 6000 6,000 units ;; Lose $4 each: $24,000
- gray 4000 4,000 units ;; Covered by a firm sale: no loss
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00395">

At December 31, Year 1, Kodiak Corp. had two firm, noncancelable commitments to buy raw materials for delivery in Year 2. Neither is covered by firm sales contracts.

| Commitment | Units | Contract price per unit | Market price per unit at December 31, Year 1 |
|---|---:|---:|---:|
| A | 8,000 | \$25 | \$21 |
| B | 3,000 | 40 | 44 |

What amount should Kodiak report as loss on purchase commitments in its Year 1 income statement?

- \$0
  > This treats both contracts as unexecuted commitments. A firm purchase commitment whose market price has fallen below the contract price is the exception: the loss is recognized now.
- \$20,000
  > This offsets A's loss with the \$12,000 by which B's market price exceeds its contract price. A commitment priced below market produces no gain, so nothing offsets the loss.
- [o] \$32,000
  > Commitment A has lost \$4 a unit on 8,000 units. Commitment B is priced below market, which produces no gain.
- \$44,000
  > This treats B's \$12,000 difference as a loss too. B's market price is above its contract price, so Kodiak has lost nothing on it.

Kodiak recognizes a loss on a firm, noncancelable purchase commitment when the market price falls below the contract price and firm sales contracts do not protect it: 8,000 × (\$25 - \$21) = \$32,000, with a matching liability. Commitment B lets Kodiak buy materials worth \$44 for \$40, but a commitment priced below market produces no gain, so nothing is recorded for B.

```drawing
id: FIG-FAR-01174
# A bad price is a loss, and a good price is not a gain
text: A table. Contract price, Commitment A: $25; Commitment B: $40. Market price, Commitment A: 21; Commitment B: 44. Recorded, Commitment A: $32,000 loss; Commitment B: Nothing.
table | Commitment A | Commitment B
- Contract price | $25 | $40
- Market price | 21 | 44
- (total) Recorded | __$32,000 loss__ | Nothing
[phone]
table | A | B
- Contract price | $25 | $40
- Market price | 21 | 44
- (total) Recorded | __$32,000 loss__ | Nothing
```

</MultipleChoice>

### Leases Signed but Not Yet Commenced {/* #leases-signed-but-not-yet-commenced */}

<Picture name="half-storeroom" />

A signed lease is a commitment until the lessee gets the asset. Under lease accounting rules, a lessee recognizes its right-of-use asset and lease liability at the **commencement date**, the date the lessor makes the asset available for the lessee to use, not the date the lease is signed. A store lease signed in November for space the landlord will finish and hand over in March is not on the December balance sheet. Until commencement, the lessee discloses leases that have not yet commenced but create significant rights and obligations for it, as part of its lease disclosures.

Everything is then measured as of the commencement date: the lease term, the lease payments, the classification, and the discount rate. When the rate implicit in the lease is not readily determinable, the lessee uses its incremental borrowing rate at commencement, not the rate on the day it signed.

On November 1, Year 1, Polar Co. signs a four-year lease of a warehouse, with \$50,000 due at the start of each year beginning on the commencement date, March 1, Year 2. Polar's incremental borrowing rate is 5% when it signs and 6% on March 1. At December 31, Year 1, Polar records nothing and discloses the lease. On March 1, Year 2, it measures the liability at 6%, using the present value factor for an annuity due of four payments, 3.673012: \$50,000 × 3.673012 = \$183,651. The 5% rate in effect at signing plays no part.

```drawing
id: FIG-FAR-00163
# The lease goes on the books when Polar gets the warehouse
text: A timeline. Polar signs the lease on November 1, Year 1, when its rate is 5%. At December 31, Year 1, it has recorded nothing and discloses the lease. On March 1, Year 2, the commencement date, it gets the warehouse and records a liability of $183,651, measured at 6%.
timeline pad=0 -1..6
- year gray -1..2 Year 1
- year gray 2..6 Year 2
- 0 w=380 November 1 ;; Polar signs; // its rate is 5%
- 1.99 w=380 December 31 ;; Disclosed, // not recorded
- 4 w=380 March 1 ;; Commencement: // $183,651, at 6%
- span gray 0..4 Only a commitment
- span green 4..6 On the books
```

<MultipleChoice id="MCQ-FAR-00396">

On November 15, Year 1, Bear Co. signed a noncancelable seven-year lease for retail space that the landlord is finishing and will make available on April 1, Year 2. The lease creates significant rights and obligations for Bear. How should Bear report the lease in its December 31, Year 1, financial statements?

- Recognize a right-of-use asset and a lease liability at present value
  > Signing is not commencement. The asset and the liability are recognized when the landlord makes the space available on April 1, Year 2.
- Recognize a lease liability at present value, but no asset until April 1
  > The right-of-use asset and the lease liability are recognized together, at the commencement date. Before then, Bear records neither.
- Neither recognize nor disclose the lease until it begins on April 1
  > A lease that has not commenced but creates significant rights and obligations for the lessee is disclosed, even though nothing is recorded yet.
- [o] Disclose the lease, but recognize no asset or liability yet
  > Until the commencement date, the lease is an unrecorded commitment. Bear discloses it because it creates significant rights and obligations.

A lessee recognizes a right-of-use asset and a lease liability at the commencement date, when the lessor makes the asset available for use. At December 31, Year 1, the space is not yet available, so Bear records nothing. Because the lease creates significant rights and obligations, Bear discloses it with its other lease information, and on April 1, Year 2, it measures and records the lease.

```drawing
id: FIG-FAR-01175
# Bear has signed, but the space is not ready
text: A timeline. November 15, Year 1: Bear signs. December 31, Year 1: Balance sheet date. April 1, Year 2: The space is available. A period: Only in the notes. A period: Recorded.
timeline -0.5..6.5 pad=0
- 0 w=420 November 15, Year 1 ;; Bear signs
- 1.5 ^ w=420 December 31, Year 1 ;; Balance sheet date
- 4.5 w=420 April 1, Year 2 ;; The space is available
- span gray 0..4.5 __Only in the notes__
- span green 4.5..6.5 Recorded
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00397">

On October 1, Year 1, Kodiak Corp. signed a five-year equipment lease that commences on January 1, Year 2, when the lessor makes the equipment available. Kodiak will pay \$100,000 each January 1, beginning at commencement, and \$4,000 of initial direct costs. The implicit rate is not readily determinable, and Kodiak's incremental borrowing rate was 6% at signing and 7% at commencement. Present value factors for five periods are:

| Factor | 6% | 7% |
|---|---:|---:|
| Present value of an ordinary annuity of \$1 | 4.212364 | 4.100197 |
| Present value of an annuity due of \$1 | 4.465106 | 4.387211 |

What amount should Kodiak recognize as its lease liability at commencement, before the first payment?

- \$410,020
  > This uses the ordinary annuity factor, as if payments came at year-end. Kodiak pays at the start of each year, so the annuity due factor applies.
- [o] \$438,721
  > The five payments are discounted at the 7% rate in effect at commencement, using the annuity due factor: \$100,000 × 4.387211.
- \$442,721
  > This adds the initial direct costs. They are part of the right-of-use asset, not the lease liability.
- \$446,511
  > This uses the 6% rate in effect when Kodiak signed. The lease is measured at the commencement date, with the incremental borrowing rate on that date.

The lease liability is measured at the commencement date, at the present value of the lease payments not yet paid. With the implicit rate not readily determinable, Kodiak uses its incremental borrowing rate on January 1, Year 2, 7%. Payments are made at the start of each year, so \$100,000 × 4.387211 = \$438,721. The right-of-use asset is \$438,721 plus the \$4,000 of initial direct costs, or \$442,721.

```drawing
id: FIG-FAR-01176
# Five payments, each at the start of a year
text: A timeline. January 1, Year 2: $100,000. Year 3: $100,000. Year 4: $100,000. Year 5: $100,000. Year 6: $100,000. A period: Worth $438,721 on the first day, at that day's 7%.
timeline 0..5 pad=60
- 0 w=300 January 1, // Year 2 ;; $100,000
- 1 w=300 Year 3 ;; $100,000
- 2 w=300 Year 4 ;; $100,000
- 3 w=300 Year 5 ;; $100,000
- 4 w=300 Year 6 ;; $100,000
- span green 0..5 Worth $438,721 on the first day, at that day's 7%
```

</MultipleChoice>

---

## Premiums and Warranties {/* #premiums-and-warranties */}

Product warranties and premium offers create estimated liabilities that are accrued much like loss contingencies. The obligation arises from a past event (the sale), a future cost is probable, and the amount can be reasonably estimated from experience.

### Warranties {/* #warranties */}

<Picture name="kettle-line" />

Revenue recognition rules sort warranties into two kinds. An **assurance-type warranty** promises only that the product works as intended, so its expected cost is accrued as an expense at the time of sale. A **service-type warranty** is sold separately or provides a service beyond that assurance. It is a separate performance obligation, so part of the price is deferred and recognized as revenue over the coverage period. The [Revenue Recognition](../special-topics-and-transactions/revenue-recognition.md) chapter lists the indicators that separate the two.

```drawing
id: FIG-FAR-00164
# Does it come with the product, or is it something more?
text: Two kinds of warranty. An assurance-type warranty comes with the product and only promises that it works, so its cost is an expense at the sale. A service-type warranty is bought separately or gives more than that, so it brings revenue over the years that it covers.
slide: far/7.6/warranty
buckets h=210
- ![kettle-repair] Assurance-type
  - It only promises that the product works
  - An expense, __at the sale__
- ![card] Service-type
  - Sold separately, or promises more
  - Revenue, __over the coverage period__
```

<Tabs>
<TabItem value="expense" label="Assurance-Type Warranty (Accrual)" default>

Under the **expense warranty approach** (the accrual approach), the estimated cost of an assurance-type warranty is expensed in the **same period as the sale**.

Panda Industries sells 1,000 units at \$500 each during Year 1. Historical data indicates that 5% of units will require warranty service at an average cost of \$60 per unit:

$$
\text{Estimated warranty cost} = 1{,}000 \times 5\% \times \$60 = \$3{,}000
$$

```journal
Dec 31, Year 1
Dr. Warranty expense[x] 3,000
    Cr. Warranty liability[l] 3,000
```

During Year 2, Panda spends \$2,400 on actual warranty repairs:

```journal
Year 2
Dr. Warranty liability[l] 2,400
    Cr. Parts inventory[a] 1,600
    Cr. Wages payable[l] 800
```

The remaining \$600 of the liability covers claims still to come on the Year 1 units. The repairs are not expensed again: the expense was recognized in Year 1, when the units were sold.

</TabItem>
<TabItem value="sales" label="Service-Type Warranty (Deferred Revenue)">

When a warranty is sold **separately**, such as an extended warranty, it is a service-type warranty (older texts call this the **sales warranty approach**). The revenue is **deferred** and recognized over the warranty period.

Cub Entertainment sells a 2-year extended warranty for \$600 on January 1, Year 1, and recognizes the revenue evenly over the coverage period:

```journal
Jan 1, Year 1
Dr. Cash[a] 600
    Cr. Unearned warranty revenue[l] 600
```

Revenue recognized at the end of Year 1:

```journal
Dec 31, Year 1
Dr. Unearned warranty revenue[l] 300
    Cr. Warranty revenue[r] 300
```

Actual warranty costs incurred in Year 1 are expensed as incurred:

```journal
Year 1
Dr. Warranty expense[x] 180
    Cr. Cash[a] 180
```

</TabItem>
</Tabs>

The notes describe the company's warranty accounting and reconcile the warranty liability for the period: the beginning balance, accruals for warranties issued, payments, any change in estimates for earlier warranties, and the ending balance.

<MultipleChoice id="MCQ-FAR-00398">

Grizzly Inc. sells scooters for \$900 each with a two-year assurance-type warranty. Experience shows that 5% of scooters need warranty repairs, at an average cost of \$120 per claim. Grizzly sold 6,000 scooters in Year 2. Its warranty liability was \$40,000 at January 1, Year 2, and it paid \$45,000 of warranty claims during Year 2 on scooters sold in both years. What amount should Grizzly report as warranty liability in its December 31, Year 2, balance sheet?

- [o] \$31,000
  > The \$40,000 beginning balance plus the \$36,000 accrual for Year 2 sales, less the \$45,000 of claims paid.
- \$36,000
  > This is only the accrual for Year 2 sales. The liability also carries the balance left from earlier sales and is reduced by the claims paid.
- \$40,000
  > This expenses claims as they are paid and leaves the liability unchanged. An assurance-type warranty is expensed in the year of sale, and later claims reduce the liability.
- \$76,000
  > This adds the Year 2 accrual to the beginning balance but does not subtract the \$45,000 of claims paid, which settle part of the liability.

The expected cost of claims on Year 2 sales is 6,000 × 5% × \$120 = \$36,000, accrued as warranty expense in Year 2. Claims paid reduce the liability, whichever year's sales they relate to:

| Warranty liability | Amount |
|---|---:|
| Balance, January 1, Year 2 | \$40,000 |
| Accrual for Year 2 sales | 36,000 |
| Claims paid | (45,000) |
| Balance, December 31, Year 2 | \$31,000 |

The \$900 selling price is not used: the accrual depends on the expected number of claims and their cost.

```drawing
id: FIG-FAR-01177
# Claims on either year's sales use up the same liability
text: Bars to compare. Before the claims paid: $76,000: $40,000 (January 1 balance) and $36,000 (Year 2 sales). After the claims paid: $31,000 (still owed) and $45,000 (paid).
stack max=76000 Before the claims paid: $76,000
- gray 40000 $40,000 ;; January 1 balance
- dark 36000 $36,000 ;; Year 2 sales
stack max=76000 After the claims paid
- green 31000 $31,000 ;; Still owed
- (hatch) 45000 $45,000 ;; Paid
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00399">

Grizzly Inc. sold 2,000 scooters during Year 1 for \$900 each, with a one-year assurance-type warranty. It expects warranty repairs to cost \$25 per scooter sold, and it spent \$18,000 on repairs in Year 1. Customers also bought 500 extended warranties for \$180 each; each one covers the second and third years after the sale, beginning when the assurance warranty expires. What amounts should Grizzly report as warranty expense and warranty revenue, respectively, in its Year 1 income statement?

- \$18,000; \$0
  > This expenses repairs as they are paid. The expected cost of an assurance-type warranty is accrued in the year of sale, whenever the repairs are made.
- [o] \$50,000; \$0
  > The assurance warranty costs 2,000 × \$25 = \$50,000, accrued in Year 1. The extended warranties cover only later years, so none of their revenue is earned yet.
- \$50,000; \$90,000
  > This recognizes the extended warranty revenue at the sale. A service-type warranty is a separate performance obligation, earned over its coverage period, which has not begun.
- \$68,000; \$0
  > This adds the \$18,000 of repairs to the accrual. The repairs are charged against the warranty liability set up at the sale, so expensing them too counts the cost twice.

The assurance-type warranty is accrued when the scooters are sold: \$50,000 of warranty expense, with the \$18,000 of repairs charged against the liability, leaving \$32,000. The extended warranties are service-type warranties: the \$90,000 collected is a contract liability (unearned warranty revenue) at December 31, Year 1, recognized as revenue over the second and third years after each sale, when the coverage applies.

```drawing
id: FIG-FAR-01178
# The extended coverage has not started yet
text: A timeline. The sale. One year later. Three years later. A period: Assurance: $50,000 expense. A period: Extended: the $90,000 is earned here.
timeline 0..3 pad=60
- 0 w=360 The sale
- 1 w=360 One year later
- 3 w=360 Three years later
- span gray 0..1 Assurance: $50,000 expense
- span green 1..3 Extended: the $90,000 is earned here
```

</MultipleChoice>

#### Changes in Warranty Estimates {/* #changes-in-warranty-estimates */}

A warranty accrual is an estimate, and claims experience soon shows whether it was right. When claims on earlier sales turn out to need more or less than the liability still on the books, the company adjusts the liability. The adjustment is a change in accounting estimate: it goes into warranty expense in the period of the change, and earlier statements are not restated, because the original accrual was the best estimate the information then allowed.

The warranty rollforward in the notes shows the adjustment on its own line, as a change in estimate for preexisting warranties, separate from accruals for warranties issued during the period. That lets a reader tell the cost of new sales from revisions of old estimates.

<Picture name="kettle-pile" />

Bear Co.'s warranty liability at January 1, Year 2, is \$50,000, all for Year 1 sales. It accrues \$70,000 for Year 2 sales and pays \$65,000 of claims during Year 2: \$40,000 on Year 1 sales and \$25,000 on Year 2 sales. At year-end, claims data shows that Year 1 sales will need \$18,000 more, not the \$10,000 left in the liability, so Bear adds \$8,000. Year 2 warranty expense is \$78,000 (\$70,000 + \$8,000), and the rollforward reads:

| Warranty liability | Amount |
|---|---:|
| Balance, January 1, Year 2 | \$50,000 |
| Accruals for warranties issued in Year 2 | 70,000 |
| Change in estimate for preexisting warranties | 8,000 |
| Claims paid | (65,000) |
| Balance, December 31, Year 2 | \$63,000 |

The ending balance is the \$18,000 still expected on Year 1 sales plus the \$45,000 still expected on Year 2 sales (\$70,000 - \$25,000).

<RealExample logos="ford" title="When old repairs cost more than expected">

Ford's note has the same lines. It accrues the expected cost of its warranties and recalls when it sells a vehicle. During 2025, it added about \$6.7 billion for the vehicles that it sold that year and another \$2.3 billion because the ones it had sold before were costing more than it had expected. The amounts are from its [Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/37996/000003799626000015/R134.htm), rounded:

```drawing
id: FIG-FAR-00165
# Ford's older vehicles have a line of their own
text: A running total of Ford's warranty liability in 2025, in billions of dollars. It starts at $14.0 billion. Payments take off $5.7 billion, warranties issued in the year add $6.7 billion, higher estimates for older vehicles add $2.3 billion, and other changes take off $0.1 billion. It ends at $17.2 billion.
slide: far/7.6/change/3
svg h=502
<g><column x="37" y="119" width="207" height="261" class="gray" /><text x="140" y="101" text-anchor="middle" font-weight="500">$14.0</text><text x="140" y="438" text-anchor="middle">Start</text></g>
<g><g transform="translate(0 345) scale(1 -1)"><column x="317" y="119" width="207" height="107" class="gray" /></g><text x="420" y="101" text-anchor="middle" font-weight="500">-$5.7</text><text x="420" y="438" text-anchor="middle">Paid</text></g>
<g><column x="597" y="101" width="207" height="125" class="green" /><text x="700" y="83" text-anchor="middle" font-weight="500">+$6.7</text><text x="700" y="438" text-anchor="middle">New</text><text x="700" y="481" text-anchor="middle">sales</text></g>
<g><column x="877" y="58" width="207" height="43" class="green" /><text x="980" y="40" text-anchor="middle" font-weight="500">+$2.3</text><text x="980" y="438" text-anchor="middle">Older</text><text x="980" y="481" text-anchor="middle">vehicles</text></g>
<g><g transform="translate(0 121) scale(1 -1)"><column x="1157" y="58" width="207" height="5" class="gray" /></g><text x="1260" y="40" text-anchor="middle" font-weight="500">-$0.1</text><text x="1260" y="438" text-anchor="middle">Other</text></g>
<g><column x="1437" y="60" width="207" height="320" class="gray" /><text x="1540" y="42" text-anchor="middle" font-weight="500">$17.2</text><text x="1540" y="438" text-anchor="middle">End</text></g>
<path d="M0 381.5H1680" stroke="var(--text)" stroke-width="3" />
small In billions
[phone]
table In billions | Amount
- Start | $14.0
- Paid | (5.7)
- New sales | 6.7
- Older vehicles | 2.3
- Other | (0.1)
- (double) End | $17.2
```

</RealExample>

<MultipleChoice id="MCQ-FAR-00400">

Polar Co. sells \$150 heaters with a two-year assurance-type warranty. Its warranty liability at January 1, Year 2, was \$60,000, all for Year 1 sales. In Year 2, Polar sold 10,000 heaters, expecting 3% to need repairs at an average cost of \$100, and paid claims of \$35,000 on Year 1 sales and \$15,000 on Year 2 sales. At December 31, Year 2, it expects \$40,000 of further claims on Year 1 sales. What amount should Polar report as warranty expense for Year 2?

- \$30,000
  > This is only the accrual for Year 2 sales. The \$15,000 shortfall on Year 1 sales is a change in estimate, recognized in Year 2 rather than by restating Year 1.
- [o] \$45,000
  > The \$30,000 accrual for Year 2 sales plus the \$15,000 increase in the estimate for Year 1 sales, which is a change in estimate recognized in Year 2.
- \$50,000
  > This is the claims paid in Year 2. An assurance-type warranty is expensed when the products are sold, and claims paid reduce the liability.
- \$70,000
  > This adds the whole \$40,000 now expected on Year 1 sales. Only the increase over the \$25,000 already in the liability (\$60,000 - \$35,000) is new expense.

The accrual for Year 2 sales is 10,000 × 3% × \$100 = \$30,000. After paying \$35,000 of claims on Year 1 sales, \$25,000 of the liability remains for them, but \$40,000 is now expected, so Polar increases the liability by \$15,000. The increase is a change in estimate, charged to Year 2 warranty expense: \$30,000 + \$15,000 = \$45,000. The ending liability is \$60,000 + \$45,000 - \$50,000 = \$55,000, which is the \$40,000 expected on Year 1 sales plus the \$15,000 left on Year 2 sales.

```drawing
id: FIG-FAR-01179
# Year 1's sales will cost $15,000 more than planned
text: Bars to compare. Still expected on Year 1 sales: $40,000: $25,000 (left in the liability) and $15,000 (expense of Year 2). Expected on Year 2 sales: $30,000 (expense of Year 2).
stack max=40000 Still expected on Year 1 sales: $40,000
- gray 25000 $25,000 ;; Left in the liability
- green 15000 $15,000 ;; Expense of Year 2
stack max=40000 Expected on Year 2 sales
- green 30000 $30,000 ;; Expense of Year 2
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00401">

During Year 2, Kodiak Corp. accrued \$30,000 of expected claims on 5,000 e-bikes sold that year with assurance-type warranties, paid \$70,000 of claims, and raised its estimate of claims on earlier sales by \$12,000. Its warranty liability was \$90,000 at January 1. In its reconciliation of the liability at December 31, Year 2, what amounts should Kodiak present as accruals for warranties issued during the period and as changes in estimates for preexisting warranties, respectively?

- \$12,000; \$30,000
  > This swaps the two lines. The \$30,000 accrued for Year 2 sales is for warranties issued during the period, and the \$12,000 revision is for warranties issued earlier.
- \$30,000; \$0
  > This leaves out the revision, as if it waited until the claims are paid. Kodiak recognized the \$12,000 increase in Year 2, so it appears in the reconciliation.
- [o] \$30,000; \$12,000
  > Accruals for warranties issued during Year 2 are the \$30,000 for Year 2 sales. The \$12,000 increase for earlier sales is shown separately as a change in estimate.
- \$42,000; \$0
  > This folds the revision into the accruals for new warranties. The reconciliation shows changes in estimates for preexisting warranties on their own line.

The rollforward of the warranty liability presents the beginning balance, accruals for warranties issued during the period, changes in estimates for preexisting warranties, payments, and the ending balance. Kodiak's reads \$90,000 + \$30,000 + \$12,000 - \$70,000 = \$62,000. Showing the \$12,000 separately tells readers that part of Year 2's \$42,000 of warranty expense revises earlier estimates rather than covering new sales.

```drawing
id: FIG-FAR-01180
# New sales and old estimates have lines of their own
text: A running total: January 1, $90,000; Year 2 sales, plus $30,000; old estimates raised, plus $12,000; claims paid, minus $70,000; December 31, $62,000.
bridge h=340 $
- (start) January 1 | 90000
- __Year 2 // sales__ | +30000
- __Old estimates // raised__ | +12000
- Claims // paid | -70000
- (total) December 31 | 62000
[phone]
table | Amount
- January 1 | $90,000
- __Year 2 sales__ | 30,000
- __Old estimates raised__ | 12,000
- Claims paid | (70,000)
- (total) December 31 | $62,000
```

</MultipleChoice>

#### Service-Type Coverage Included in the Price {/* #service-type-coverage-included-in-the-price */}

<Picture name="gift" />

A warranty does not have to be sold separately to be a service-type warranty. When a product's price includes coverage beyond assuring that the product works as specified, such as scheduled maintenance or protection against accidental damage, that extra coverage is a separate performance obligation even though the customer pays nothing extra for it. The company allocates the transaction price between the product and the service in proportion to their standalone selling prices, recognizes the product's share as revenue when control of the product transfers, and recognizes the service's share over the coverage period. Any assurance coverage is still accrued as a cost at the sale. If a warranty mixes the two kinds of coverage and the company cannot reasonably account for them separately, it accounts for the whole warranty as one performance obligation, deferring part of the price for it.

Panda Industries sells a generator for \$9,600, including a one-year assurance warranty and two years of scheduled maintenance. Sold separately, the generator with its assurance warranty would sell for \$9,000 and the maintenance plan for \$1,000. Panda allocates \$9,600 × 9,000/10,000 = \$8,640 to the generator and \$960 to the maintenance, which it recognizes as \$480 of revenue in each of the next two years:

```journal
At the sale
Dr. Cash[a] 9,600
    Cr. Sales revenue[r] 8,640
    Cr. Unearned service revenue[l] 960
```

```drawing
id: FIG-FAR-00166
# The $9,600 becomes revenue at two speeds
text: A bar of the $9,600 price. Panda recognizes $8,640 for the generator at the sale, and $480 for the maintenance in each of the next two years.
stack max=9600
- green 8640 $8,640 ;; The generator: at the sale
- gray 960 $960 ;; Maintenance: // $480 a year
```

<MultipleChoice id="MCQ-FAR-00402">

On January 1, Year 1, Kodiak Corp. sold 200 e-bikes for \$2,700 each. The price includes a one-year assurance-type warranty and a three-year plan of scheduled maintenance that begins on the date of sale. Kodiak sells the e-bike alone, with its assurance warranty, for \$2,550, and the maintenance plan alone for \$450. It expects the assurance warranty to cost \$40 per e-bike. What amount of revenue should Kodiak report for Year 1 from these sales?

- \$459,000
  > This defers all of the maintenance plan's share of the price. One of the plan's three years passed in Year 1, so a third of its share is earned.
- \$480,000
  > This gives the plan its full \$450 standalone price and the e-bike the other \$2,250, then earns a third of the plan: 200 × (\$2,250 + \$150). The discount in the bundle is shared by the e-bike and the plan in proportion to their standalone selling prices.
- [o] \$486,000
  > Each e-bike's \$2,295 share is revenue at the sale, and a third of each plan's \$405 share, \$135, is earned in Year 1: 200 × \$2,430.
- \$540,000
  > This recognizes the whole price at the sale. The maintenance plan is a separate performance obligation satisfied over three years, even though it is not priced separately.

The standalone selling prices total \$3,000, so the \$2,700 price is allocated \$2,700 × 2,550/3,000 = \$2,295 to the e-bike and \$2,700 × 450/3,000 = \$405 to the plan. Year 1 revenue per e-bike is \$2,295 + \$405/3 = \$2,430, or \$486,000 for 200. The \$40 expected cost of the assurance warranty, \$8,000 in all, is accrued as warranty expense and does not reduce revenue.

```drawing
id: FIG-FAR-01181
# The e-bike counts at once, and the plan a third each year
text: A table. Sold alone, E-bike: $2,550; Plan: $450. Share of the $2,700 price, E-bike: 2,295; Plan: 405. Year 1 revenue, E-bike: $2,295; Plan: $135.
table For one e-bike | E-bike | Plan
- Sold alone | $2,550 | $450
- Share of the $2,700 price | 2,295 | 405
- (total) Year 1 revenue | __$2,295__ | __$135__
[phone]
table For one sale | E-bike | Plan
- Sold alone | $2,550 | $450
- Of the $2,700 | 2,295 | 405
- (total) Year 1 | __$2,295__ | __$135__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00403">

Grizzly Inc. sells scooters with a three-year warranty that covers defects and also includes free annual tune-ups. Grizzly cannot reasonably account for the defect coverage and the tune-up service separately. How should Grizzly account for the warranty?

- [o] As one performance obligation, with part of the price deferred for it
  > When the two kinds of coverage cannot reasonably be separated, the whole warranty is treated as a single performance obligation and part of the price is recognized over the coverage.
- As an assurance-type warranty, with its whole expected cost accrued at the sale
  > The tune-ups go beyond assuring that the scooter works, so the warranty is not purely assurance-type. Treating all of it as a cost ignores the service.
- As two obligations, with the tune-ups deferred and the defect costs accrued
  > This is the treatment when the two kinds of coverage can be accounted for separately. Grizzly cannot separate them, so it treats them together.
- As a cost to expense when tune-ups and repairs are performed
  > Neither kind of warranty waits for the work to be done. The cost of assurance coverage is accrued at the sale, and service coverage takes part of the price.

A warranty that only assures a product works is accrued as a cost at the sale, and coverage beyond that is a separate performance obligation that takes part of the price. When a warranty includes both and the company cannot reasonably account for them separately, revenue recognition rules treat both together as one performance obligation, so Grizzly defers part of each scooter's price and recognizes it over the three years.

```drawing
id: FIG-FAR-01182
# When the two parts cannot be told apart, they are one
text: Questions in order. Does it do more than promise a working scooter? If no: Accrue the cost at the sale. Can the two parts be accounted for separately? If yes: Accrue one, and defer the other. At the end: One performance obligation.
fork
- Does it do more than promise a working scooter? | No > Accrue the cost at the sale
- Can the two parts be accounted for separately? | Yes > Accrue one, and defer the other
- (end) One performance obligation
```

</MultipleChoice>

### Premium Offers {/* #premium-offers */}

<Picture name="free-mug" />

Premium offers (for example, "send in 5 box tops and receive a free toy") create a liability similar to a warranty. The company estimates how many premiums will be redeemed and accrues the cost in the period of the sale.

Bear Co. sells cereal and offers a toy (cost \$2 each) for every 5 box tops returned. During Year 1, Bear Co. sells 100,000 boxes and estimates that 60% of box tops will be redeemed:

$$
\text{Premiums expected} = \frac{100{,}000 \times 60\%}{5} = 12{,}000 \text{ toys}
$$

$$
\text{Premium expense} = 12{,}000 \times \$2 = \$24{,}000
$$

Bear Co. purchases 15,000 toys and distributes 8,000 during Year 1:

**Purchase of premiums inventory:**

```journal
Dr. Premiums inventory[a] 30,000
    Cr. Cash[a] 30,000
```

**Premiums distributed (8,000 toys × \$2):**

```journal
Dr. Premium expense[x] 16,000
    Cr. Premiums inventory[a] 16,000
```

**Year-end accrual for remaining expected redemptions (12,000 - 8,000 = 4,000 toys × \$2):**

```journal
Dec 31
Dr. Premium expense[x] 8,000
    Cr. Estimated premium liability[l] 8,000
```

Total Year 1 premium expense is \$24,000 (\$16,000 + \$8,000), which equals the estimate.

```drawing
id: FIG-FAR-00167
# Some of the toys are still owed
text: A bar of the $24,000 of premium expense in Year 1. The 8,000 toys already sent cost $16,000. The 4,000 toys still expected to be redeemed cost $8,000, which is the liability at December 31.
slide: far/7.6/gifts/2
stack max=24000 Premium expense in Year 1: $24,000
- gray 16000 $16,000 ;; 8,000 toys already sent
- green 8000 $8,000 ;; 4,000 toys still owed
```

This cost-accrual approach is the traditional way to account for premiums, and older questions use it. Under revenue recognition rules, a promise of free goods that a company's own customers earn by buying from it is often a **material right** instead: part of the sale price is deferred as a contract liability and recognized as revenue when the premiums are redeemed, as shown in [Customer Options and Gift Cards](../special-topics-and-transactions/revenue-contract-costs-and-special-arrangements.md#customer-options-and-gift-cards). Follow the method the question describes.

When customers must send cash along with their box tops or coupons, such as a fee for shipping, that cash offsets the cost, so the expense and the liability are measured at the **net cost** per premium.

<MultipleChoice id="MCQ-FAR-00404">

During Year 1, Polar Co. sold 500,000 candy bars, each with a coupon. Customers can send in 10 coupons plus \$1 for a toy that costs Polar \$4. Polar estimates that 30% of the coupons will be redeemed, and it accrues the expected net cost of premiums in the period of sale. During Year 1, customers redeemed 90,000 coupons. What amount should Polar report as estimated liability for premiums in its December 31, Year 1, balance sheet?

- [o] \$18,000
  > Polar expects 15,000 toys to be claimed (500,000 × 30% ÷ 10) and has sent 9,000. The other 6,000 cost a net \$3 each.
- \$24,000
  > This uses the \$4 cost of a toy. Each customer sends \$1 with the coupons, so Polar's net cost per toy is \$3.
- \$27,000
  > This is the net cost of the 9,000 toys already sent (9,000 × \$3), which Polar has expensed and paid. The liability covers the toys still to be claimed.
- \$45,000
  > This is the net cost of all 15,000 toys expected to be claimed, which is Polar's premium expense for Year 1. The 9,000 already sent are no longer owed.

| Premium computation | Amount |
|---|---:|
| Coupons expected to be redeemed (500,000 × 30%) | 150,000 |
| Toys expected to be claimed (150,000 ÷ 10) | 15,000 |
| Toys already sent (90,000 ÷ 10) | 9,000 |
| Toys still to be claimed | 6,000 |
| Net cost per toy (\$4 - \$1) | \$3 |
| **Estimated liability for premiums** | **\$18,000** |

Premium expense for Year 1 is the full expected net cost, 15,000 × \$3 = \$45,000, recognized in the year of the candy sales.

```drawing
id: FIG-FAR-01183
# The customer pays for part of each toy
text: A bar. Cost of each toy: $4: $1 (paid by the customer) and $3 (Polar's net cost). Polar still expects to send 6,000 toys.
stack max=4 Cost of each toy: $4
- gray 1 $1 ;; Paid by the customer
- green 3 $3 ;; Polar's net cost
small Polar still expects to send 6,000 toys.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00405">

During Year 1, Panda Industries sold 240,000 cans of soup and offered a mug, which costs it \$3, for every 4 labels returned. It expects 50% of the labels to be redeemed and accrues the cost in the period of sale. Panda bought 20,000 mugs and sent out 18,000 of them for 72,000 labels. What amounts should Panda report as premiums inventory and as estimated premium liability in its December 31, Year 1, balance sheet, respectively?

- \$6,000; \$30,000
  > This accrues only for the 10,000 expected mugs Panda has not yet bought. The liability covers all 12,000 mugs still to be claimed; the 2,000 on hand are a separate asset.
- [o] \$6,000; \$36,000
  > Panda has 2,000 of the 20,000 mugs it bought left on hand, and it still expects 12,000 mugs to be claimed (30,000 expected less 18,000 sent), each costing \$3.
- \$6,000; \$90,000
  > This is the cost of all 30,000 mugs expected to be claimed, which is Panda's premium expense for Year 1. The 18,000 mugs already sent are no longer owed.
- \$60,000; \$36,000
  > This leaves premiums inventory at the cost of every mug bought. The 18,000 mugs sent to customers left inventory and were charged to premium expense.

| Premium computation | Amount |
|---|---:|
| Mugs expected to be claimed (240,000 × 50% ÷ 4) | 30,000 |
| Mugs already sent (72,000 ÷ 4) | 18,000 |
| Mugs still to be claimed | 12,000 |
| **Estimated premium liability (12,000 × \$3)** | **\$36,000** |
| **Premiums inventory ((20,000 - 18,000) × \$3)** | **\$6,000** |

Premium expense for Year 1 is the full expected cost, 30,000 × \$3 = \$90,000: \$54,000 for the mugs sent plus the \$36,000 accrued for those still to be claimed.

```drawing
id: FIG-FAR-01184
# Panda has promised more mugs than it has left
text: Bars to compare. Mugs still to be claimed: 12,000 mugs (a liability of $36,000). Mugs on hand: 2,000 mugs (inventory of $6,000).
stack max=12000 Mugs still to be claimed
- green 12000 12,000 mugs ;; A liability of $36,000
stack max=12000 Mugs on hand
- gray 2000 2,000 mugs ;; Inventory of $6,000
```

</MultipleChoice>

#### Cash Rebates {/* #cash-rebates */}

A mail-in rebate looks like a premium offer, but what the customer gets back is cash, and that changes the accounting. A cash rebate refunds part of the price, so under revenue recognition rules it is variable consideration: it reduces revenue rather than creating an expense. At the sale, the company estimates the rebates it expects to pay, using an expected value or the most likely amount, recognizes revenue net of them, and records a **refund liability**. Rebates paid reduce the liability. At each reporting date the company updates its estimate, and a change adjusts revenue, not expense.

Bear Co. sells 40,000 space heaters during Year 1 for \$75 each, each with a \$15 mail-in rebate. Bear expects 25% of buyers to claim the rebate, or 10,000 rebates, and it pays 6,000 of them by year-end:

```journal
Year 1
Dr. Cash[a] 3,000,000
    Cr. Sales revenue[r] 2,850,000
    Cr. Refund liability[l] 150,000
```

```journal
Year 1
Dr. Refund liability[l] 90,000
    Cr. Cash[a] 90,000
```

Bear reports \$2,850,000 of revenue and a \$60,000 refund liability for the 4,000 rebates still expected. A free toy for box tops is different: the company gives goods, so under the cost-accrual approach above, their cost is premium expense.

<MultipleChoice id="MCQ-FAR-00406">

During Year 1, Bear Co. sold 50,000 food processors for \$60 each. Each came with a \$12 mail-in cash rebate, and Bear expects 30% of buyers to claim it. By December 31, Year 1, Bear had paid 9,000 rebates. What amount should Bear report as net sales revenue for Year 1?

- \$2,400,000
  > This deducts a rebate for every unit sold. Bear expects only 30% of buyers to claim one, so it deducts 15,000 rebates.
- [o] \$2,820,000
  > Revenue is reduced by the 15,000 rebates Bear expects to pay (50,000 × 30%) at \$12 each, whether or not they have been paid yet.
- \$2,892,000
  > This deducts only the 9,000 rebates paid. Expected rebates reduce revenue when the sale is made, and the 6,000 still to come are a refund liability.
- \$3,000,000
  > This reports revenue at the gross price, as if the rebates were an expense. A cash rebate refunds part of the price, so it reduces revenue.

A cash rebate is variable consideration. Bear expects to pay 50,000 × 30% = 15,000 rebates of \$12, or \$180,000, so net sales revenue is \$3,000,000 - \$180,000 = \$2,820,000. Of the \$180,000, \$108,000 has been paid, and the other \$72,000 is a refund liability at December 31, Year 1.

```drawing
id: FIG-FAR-01185
# Every expected rebate comes off sales, paid or not
text: A running total: Gross sales, $3,000,000; rebates paid, minus $108,000; rebates still expected, minus $72,000; net sales, $2,820,000.
bridge h=340 min=2700000 $
- (start) Gross sales | 3000000
- Rebates // paid | -108000
- Rebates // still expected | -72000
- (total) Net sales | 2820000
small The columns start at $2,700,000.
[phone]
table | Amount
- Gross sales | $3,000,000
- Rebates paid | (108,000)
- Rebates still expected | (72,000)
- (total) Net sales | $2,820,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00407">

During Year 1, Grizzly Inc. sold 20,000 helmets for \$50 each, each with a \$15 mail-in cash rebate. When it made the sales, Grizzly expected 40% of buyers to claim the rebate. By December 31, Year 1, it had paid 4,000 rebates, and claims data then showed that only 30% of buyers will claim one. What amount should Grizzly report as a refund liability in its December 31, Year 1, balance sheet?

- \$0
  > This records rebates only as they are paid. Expected rebates reduce revenue at the sale, and those still to be paid are a refund liability.
- [o] \$30,000
  > Grizzly now expects 6,000 rebates (20,000 × 30%) and has paid 4,000, so it owes \$15 on each of the other 2,000.
- \$60,000
  > This keeps the original 40% estimate. A refund liability is updated at each reporting date, and the decrease in expected rebates increases revenue.
- \$90,000
  > This is all the rebates now expected, including the 4,000 already paid. Rebates paid reduce the refund liability.

Grizzly first recorded a refund liability of 20,000 × 40% × \$15 = \$120,000. At year-end it updates the estimate to 20,000 × 30% = 6,000 rebates, or \$90,000, and the \$30,000 decrease increases revenue. After the \$60,000 paid on 4,000 rebates, the liability is \$90,000 - \$60,000 = \$30,000. Grizzly's Year 1 net sales revenue is \$1,000,000 - \$90,000 = \$910,000.

```drawing
id: FIG-FAR-01186
# Fewer claims shrink what Grizzly still owes
text: Bars to compare. First estimate, 40% of buyers: $120,000: $60,000 (paid) and $60,000 (still to pay). New estimate, 30% of buyers: $90,000: $60,000 (paid) and $30,000 (still to pay).
stack max=120000 First estimate, 40% of buyers: $120,000
- gray 60000 $60,000 ;; Paid
- (hatch) 60000 $60,000 ;; Still to pay
stack max=120000 New estimate, 30% of buyers: $90,000
- gray 60000 $60,000 ;; Paid
- green 30000 $30,000 ;; Still to pay
```

</MultipleChoice>

---

## Reviewing Supporting Documentation {/* #reviewing-supporting-documentation */}

<Picture name="board" />

Contingencies arrive as documents, not as labeled facts. A lawyer's letter never says "accrue \$400,000"; it says a loss is probable and gives a range. Board minutes mention a guarantee in passing, and a supply contract hides a take-or-pay clause in its fine print. The Analysis task asks you to read the documents and decide. Work each item the same way:

1. **Find the condition and its date.** What happened, and when? A condition that existed at the balance sheet date can be accrued even if the evidence arrives later; a condition that arose after year-end cannot.
2. **Classify it.** Is it a loss contingency, a gain contingency, a guarantee, a commitment, an estimate such as a warranty, or a general business risk that is not a contingency at all?
3. **Read the likelihood in the source's own words.** Lawyers and engineers use the contingency terms (probable, reasonably possible, remote) or close equivalents. "We are unable to predict the outcome" does not mean probable, and it does not mean remote either.
4. **Measure.** Use the best estimate, or the minimum of the range if no amount is better. Measure any recovery separately, and only when it is probable.
5. **Decide the disclosure.** The note may need the nature of the matter, the amount accrued, the range or reasonably possible excess, the maximum payments under a guarantee, or the fixed portion of a purchase obligation by year.
6. **Write the entry and compare it with the draft.** Check the amount, the accounts, and the presentation: gross, not net.

Each kind of document tends to reveal certain things:

| Source | What it can reveal |
|---|---|
| Lawyer's response letter | Likelihood and estimate for each matter; matters missing from management's list |
| Board and committee minutes | Settlements authorized, recalls, guarantees, major contracts, "reserves" |
| Contracts and loan agreements | Purchase minimums, take-or-pay clauses, guarantees, indemnities |
| Claims and sales data | Rates and averages for warranty and similar estimates |
| Regulator correspondence | Assessments and notices, and the period the underlying event belongs to |
| Insurance policies and insurer letters | Deductibles, limits, exclusions, and whether coverage is accepted |
| Legal expense invoices | Lawyers and matters nobody mentioned |

The auditor's side of this work, including how the letter of audit inquiry is prepared and what lawyers will and will not say in reply, is covered in AUD's [Litigation, Claims, and Assessments](../../aud/auditing-specific-accounts-and-transactions/litigation-claims-and-assessments.md#the-letter-of-audit-inquiry), and a complete inquiry letter is in [Sample Audit Letters](../../aud/completing-the-audit-and-reporting/sample-audit-letters.mdx#audit-inquiry-letter-to-legal-counsel).

<MultipleChoice id="MCQ-FAR-00408">

While reviewing Panda Industries' year-end documents for its December 31, Year 1, financial statements, the controller finds the following:

| Source | Information |
|---|---|
| Lawyer's letter | Suit over a Year 1 injury: a loss is probable, estimated at \$100,000 to \$300,000, with \$180,000 the most likely amount |
| Lawyer's letter | Suit seeking \$2,000,000: an unfavorable outcome is remote |
| Board minutes | The board directs the controller to "record a reserve of \$250,000 for a possible price war next year" |
| Guarantee agreement | On December 31, Year 1, Panda guaranteed a \$1,000,000 bank loan of an unrelated dealer for an arm's-length fee of \$30,000, received that day; default is remote |

What total amount should Panda report as liabilities for these matters in its December 31, Year 1, balance sheet?

- \$130,000
  > This accrues the \$100,000 minimum of the range for the injury suit. The minimum is used only when no amount is a better estimate; counsel names \$180,000.
- \$180,000
  > This leaves out the guarantee because default is remote. A guarantee of an unrelated party's debt is recognized at inception at the fair value of the stand-ready obligation, here the \$30,000 fee.
- [o] \$210,000
  > The \$180,000 best estimate for the injury suit plus the \$30,000 guarantee liability. The remote suit and the price war reserve are not liabilities.
- \$460,000
  > This adds the \$250,000 reserve. A possible price war is a general business risk with no present obligation, so nothing is accrued, whatever the board directs.

Read each document for the condition, the likelihood, and the amount. The injury suit is probable with a best estimate, so Panda accrues \$180,000 and discloses up to \$120,000 more as reasonably possible. The guarantee is recognized at the \$30,000 fee received and disclosed with its \$1,000,000 maximum, even though default is remote. The remote suit needs neither accrual nor disclosure, and the price war is not a contingency at all. The total is \$180,000 + \$30,000 = \$210,000.

```drawing
id: FIG-FAR-01187
# Two of the four matters are liabilities
text: A table. Injury suit: probable, best estimate: $180,000. Guarantee: the fee received: 30,000. $2,000,000 suit: remote: None. Price war: a business risk: None. Total: $210,000.
table Matter | Liability
- Injury suit: probable, best estimate | $180,000
- Guarantee: the fee received | 30,000
- $2,000,000 suit: remote | None
- Price war: a business risk | None
- (total) Total | $210,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00409">

While reviewing documents for Kodiak Corp.'s December 31, Year 1, financial statements, which Kodiak will issue on March 5, Year 2, the controller finds the following about a suit over a Year 1 accident:

| Source | Information |
|---|---|
| Lawyer's letter | A loss is probable, estimated at \$200,000 to \$500,000, with \$300,000 the most likely amount |
| Insurance policy | Covers product liability claims above a \$50,000 deductible, up to \$2,000,000 |
| Insurer's letter, received in January, Year 2 | Denies coverage, citing an exclusion for products sold outside the United States; counsel believes the denial will stand |

What amounts should Kodiak report as a litigation liability and as an insurance receivable, respectively, in its December 31, Year 1, balance sheet?

- \$50,000; \$0
  > This nets an expected recovery against the liability and reports only the deductible. A recovery is never netted against the liability, and this one is not even probable.
- \$200,000; \$0
  > This accrues the minimum of the range. The minimum is used only when no amount is a better estimate; counsel names \$300,000.
- [o] \$300,000; \$0
  > The probable loss is accrued at counsel's best estimate. With coverage denied and the denial expected to stand, a recovery is not probable, so no receivable is recognized.
- \$300,000; \$250,000
  > This recognizes a recovery the insurer has denied. A recovery is recognized only when it is probable, and counsel expects the denial to stand.

Read each document for its part. The lawyer's letter makes the loss probable with a best estimate, so Kodiak accrues \$300,000 and discloses a reasonably possible additional loss of up to \$200,000. The policy would cover the loss above the deductible, but the insurer's letter, received before the statements are issued, shows that a recovery is not probable, so Kodiak recognizes no receivable. If the insurer later accepts the claim, Kodiak recognizes the receivable then, reported separately from the liability.

```drawing
id: FIG-FAR-01188
# One letter supports the loss, and one denies the recovery
text: A table. Evidence, Liability: Lawyer's letter; Insurance receivable: Insurer's letter. Is it probable?, Liability: Yes; Insurance receivable: No. Recognized, Liability: $300,000; Insurance receivable: $0.
table | Liability | Insurance receivable
- Evidence | Lawyer's letter | Insurer's letter
- Is it probable? | Yes | __No__
- (total) Recognized | $300,000 | $0
[phone]
table | Liability | Receivable
- Letter from | Lawyer | Insurer
- Probable? | Yes | __No__
- (total) Recognized | $300,000 | $0
```

</MultipleChoice>

### The Words That Decide {/* #the-words-that-decide */}

<Picture name="blank-offer" />

No contract says "write a note about me." A few words in it decide, and they answer two questions. First, is the company bound to anything? An offer that it has not accepted, or an order that it can cancel for free, binds it to nothing. Second, does it already owe something, or has it already lost something? If so, there is an amount to record. If not, the promise is only a commitment, and belongs in the notes when it is significant.

One paper can lead to both. The part that has already happened gets an entry, and the part that is only promised goes in the note.

| Words in the paper | What they mean | Where it goes |
|---|---|---|
| "whether or not it takes delivery" | Take-or-pay: the minimum is due even with no goods | A note, with the fixed amounts by year |
| "this order may not be canceled" | A firm order: compare its price with the market price | A liability for a loss; otherwise, a note if it is significant |
| "the buyer may cancel at any time without charge" | Not a firm order | Neither |
| "work completed to date" | The builder has done part of its side | A liability for finished work not yet paid for, and a note for the rest |
| "the board authorizes a guarantee" | Permission to make a promise, not the promise | Neither, until the guarantee is signed |
| "we guarantee payment if the borrower does not pay" | The company stands ready to pay from the day it signs | A liability at fair value, and a note with the maximum |
| "available for use on March 1" | The lease has not begun | A note until March 1 |
| "pledged as security for the loan" | A lender can take the asset | A note, beside the loan that is already on the books |
| "we are pleased to offer" | One side has made a proposal | Neither, until the company accepts |

Loan papers and a bank's letter often hold promises that are easy to miss, because the loan itself is on the books. U.S. GAAP requires disclosure of unused letters of credit, of assets pledged as security for loans, and of promises to reduce debt, to keep a certain amount of working capital, or to limit dividends. It requires the same for commitments to acquire plant and for cumulative preferred dividends in arrears.

<MultipleChoice id="MCQ-FAR-01569">

Bear Co. is reviewing papers for its December 31, Year 1, balance sheet. It has recorded no amount for any of them. Which of the following requires Bear to record a liability at that date?

- [o] An engineer's certificate of finished work that Bear has not yet paid for
  > The builder has done this part of its side of the contract, so Bear owes for it. Only the work still to be done remains a commitment.
- Board minutes that authorize a guarantee of a supplier's loan, not yet signed
  > The board has given permission to make a promise. Bear is not bound to the bank until it signs, so there is no liability.
- A signed contract for machines at less than the market price, due in March
  > Neither side has performed, and the price is favorable, so there is no loss to record. The contract is a commitment, disclosed if it is significant.
- A signed lease of a store that the landlord will make available on March 1
  > A lease goes on the books on the day the asset is available for use. Until then it is only disclosed, if it creates significant rights and obligations.

Two questions decide each paper: is the company bound, and does it already owe or has it already lost something? The unsigned guarantee fails the first. The machines and the lease pass the first and fail the second, so at most they lead to a note. For the finished work, both answers are yes: Bear records construction in progress and a payable for it.

```drawing
id: FIG-FAR-01189
# Being bound is not the same as owing
text: Questions in order. Is Bear bound? If no: The guarantee it has not signed. Does Bear already owe, or has it lost something? If no: The machines and the lease. At the end: The finished work: a liability.
fork
- Is Bear bound? | No > The guarantee it has not signed
- Does Bear already owe, or has it lost something? | No > The machines and the lease
- (end) The finished work: a liability
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01570">

Polar Co.'s controller is drafting the note on commitments for the December 31, Year 1, financial statements. Polar has a bank loan that is already on its balance sheet. Each of the following matters involves a large amount. Which of them must Polar disclose?

- A purchase order that Polar may cancel at any time without charge
  > An order that Polar can walk away from for free commits it to nothing, so there is no commitment to disclose, however large the order.
- A supplier's written offer of new machines that Polar has not accepted
  > An offer binds only the side that makes it, if anyone. Polar has no commitment until it accepts.
- A plant expansion that Polar's board plans to discuss in Year 2
  > A plan for a discussion is not a promise to anybody. A commitment to acquire plant would be disclosed once Polar was bound to it.
- [o] A promise to the bank to keep a set amount of working capital
  > Loan papers often hold promises like this one. The loan is on the books, but the promise is not, so the notes have to tell readers about it.

U.S. GAAP requires disclosure of several commitments that are easy to miss because the related loan is already on the balance sheet: unused letters of credit, assets pledged as security for loans, and promises to reduce debt, to keep a certain amount of working capital, or to limit dividends. The other three matters do not bind Polar. It can cancel the order, has not accepted the offer, and has not decided on the expansion.

```drawing
id: FIG-FAR-01190
# Only one of the four binds Polar
text: Polar is bound: Keep enough working capital. Polar is still free: An order it may cancel; An offer it has not accepted; A plan to discuss in Year 2.
buckets
- Polar is bound
  - __Keep enough working capital__
- Polar is still free
  - An order it may cancel
  - An offer it has not accepted
  - A plan to discuss in Year 2
```

</MultipleChoice>

### A File of Seven Papers {/* #a-file-of-seven-papers */}

<Picture name="honey" />

Honey Bear Foods buys honey and sells it in jars. Its year ends on December 31, Year 1, and it will issue its statements in March. The file has seven papers:

1. **Supply contract.** A glass company built a furnace for Honey Bear's jars, with a bank loan that rests on this contract. Honey Bear pays for 1,000,000 jars a year at \$0.30 each, "whether or not it takes delivery," and cannot cancel. Five years are left. In Year 1, it bought \$340,000 of jars.
2. **Purchase order.** 100,000 pounds of honey at \$2.50 a pound, for delivery in February. The order "may not be canceled." On December 31, the same honey costs \$2.20 a pound. Firm sales contracts, which will recover the full cost, cover 40,000 of the pounds.
3. **Board minutes, December 10.** The board "authorizes a guarantee" of a \$500,000 bank loan to a bee farm that Honey Bear does not own.
4. **Letter from the bank.** It confirms three things at December 31: Honey Bear signed the guarantee that day, for two years, and received an arm's-length fee of \$12,000; its packing plant is "pledged as security" for its own \$700,000 loan; and it has a letter of credit of \$60,000 that nobody has used.
5. **Construction contract.** A new storeroom for \$900,000. The engineer's certificate puts "work completed to date" at \$360,000 on December 31. Honey Bear has paid \$270,000.
6. **Lease.** A warehouse for five years at \$60,000 a year, signed in November and "available for use on March 1," Year 2.
7. **Offer.** A machine maker is "pleased to offer" a filling machine for \$250,000. Nobody at Honey Bear has signed it.

<Picture name="glass-furnace" />

The amounts, one paper at a time:

- **Jars:** 1,000,000 × \$0.30 = \$300,000 a year, so five years come to **\$1,500,000**. That it expects to buy more changes nothing.
- **Honey:** the \$0.30 drop in price matters only for the 60,000 pounds with no buyer, so the loss is 60,000 × \$0.30 = **\$18,000**.
- **Guarantee:** the minutes alone would lead to no entry. The bank's letter shows that the guarantee was signed, so the **\$12,000** fee is a liability, and the note gives the \$500,000 maximum. Any credit loss that it expects on the farm's loan would be a liability of its own, and here that is too small to matter.
- **Storeroom:** \$360,000 - \$270,000 = **\$90,000** is owed for finished work, and \$900,000 - \$360,000 = **\$540,000** of work is still to come.

| Paper | On the balance sheet | In the notes |
|---|---|---|
| Jars | Nothing | \$300,000 a year, \$1,500,000 in all |
| Honey | Liability, \$18,000 | The firm order and its loss |
| Guarantee | Liability, \$12,000 | Maximum of \$500,000 |
| Pledged plant, letter of credit | Nothing new | Both |
| Storeroom | Payable, \$90,000 | \$540,000 still to be done |
| Lease | Nothing until March 1 | The lease and its payments |
| Offer | Nothing | Nothing |

The entries:

```journal
Dec 31, Year 1
Dr. Estimated loss on purchase commitment[lo] 18,000
    Cr. Estimated liability on purchase commitment[l] 18,000
```

```journal
Dec 31, Year 1
Dr. Cash[a] 12,000
    Cr. Guarantee liability[l] 12,000
```

```journal
Dec 31, Year 1
Dr. Construction in progress[a] 90,000
    Cr. Accounts payable[l] 90,000
```

Together they add \$120,000 of liabilities, but only \$18,000 of loss. The other two have something on the asset side.

The note as it reads at the end:

> **Note 9: Commitments and Guarantees**
>
> *Jars.* The Company must pay for at least 1,000,000 jars a year at \$0.30 each through Year 6, whether or not it takes delivery, under a contract that helped its supplier finance a furnace. The fixed payments are \$300,000 in each of Years 2 through 6, or \$1,500,000 in total. Purchases under the contract were \$340,000 in Year 1.
>
> *Honey.* The Company has a firm order for 100,000 pounds of honey at a total price of \$250,000, for delivery in February, Year 2. It has recorded a loss of \$18,000 because the market price has fallen below the price of the order.
>
> *Storeroom.* The Company has a contract to build a storeroom for \$900,000. Work costing \$540,000 has not been done yet.
>
> *Lease.* In November, Year 1, the Company signed a five-year lease of a warehouse at \$60,000 a year. The lease will begin on March 1, Year 2, and is not on the balance sheet.
>
> *Guarantee.* The Company has guaranteed a bee farm's bank loan through December 31, Year 3, and must pay if the farm does not. The most it could have to pay is \$500,000. The liability recorded for the guarantee is \$12,000.
>
> *Pledged plant and letter of credit.* The Company's packing plant is security for its bank loan of \$700,000. A letter of credit of \$60,000 is unused.

Change one fact in a paper, and the answer can move:

| What if | Answer at December 31, Year 1 |
|---|---|
| The market price of the honey is \$2.80 | No entry: a commitment priced below the market gives no gain |
| Honey Bear may cancel the honey order for free | No loss: it can walk away |
| The guarantee was signed on January 15, Year 2 | No liability. If it is significant, the note describes it as an [event after year-end](../special-topics-and-transactions/subsequent-events.md#type-ii-nonrecognized-subsequent-events) |
| Work completed is \$270,000, all paid | No payable, and a note for \$630,000 |
| The landlord hands over the warehouse on December 31 | A right-of-use asset and a lease liability |
| Honey Bear signed the offer on December 30 | A commitment of \$250,000, in the note |

<MultipleChoice id="MCQ-FAR-01571">

Kodiak Corp. is reviewing three papers for its December 31, Year 1, financial statements:

| Paper | Facts at December 31, Year 1 |
|---|---|
| Construction contract | \$2,000,000 warehouse; the engineer certifies \$700,000 of work completed to date; Kodiak has paid \$550,000 |
| Guarantee agreement | Signed that day for a supplier's \$600,000 bank loan; an arm's-length fee of \$20,000 received that day; expected credit loss immaterial |
| Purchase order | Noncancelable, for 5,000 parts at \$16 each; the market price is \$12; firm sales contracts recover the full cost of 2,000 of the parts |

Kodiak has recorded only the \$550,000 of construction payments. By what amounts should recording the rest increase its total liabilities and decrease its pretax income, respectively?

- \$32,000; \$12,000
  > This leaves out the \$150,000 of finished work not yet paid for. The builder has performed that part, so it is a payable, not only a commitment.
- [o] \$182,000; \$12,000
  > The liabilities are \$150,000 for finished work, the \$20,000 guarantee fee, and the \$12,000 loss on the parts with no buyer. Only the loss reduces income.
- \$182,000; \$32,000
  > This charges the guarantee to expense. Kodiak received a \$20,000 fee for it, so the other side of the liability is cash.
- \$190,000; \$20,000
  > This takes the \$4 drop in price on all 5,000 parts. Firm sales contracts protect 2,000 of them, so the loss is on the other 3,000.

Take the papers one at a time, and ask what stands on the other side of each liability:

| Paper | Liability | Other side of the entry |
|---|---:|---|
| Finished work: \$700,000 - \$550,000 | \$150,000 | Construction in progress |
| Guarantee: the fee received | 20,000 | Cash |
| Purchase order: 3,000 × (\$16 - \$12) | 12,000 | Loss |
| **Total** | **\$182,000** | |

The \$1,300,000 of work still to be done and the \$600,000 maximum payment under the guarantee go in the notes.

```drawing
id: FIG-FAR-01191
# Only the parts order brings a loss
text: A bar. Added to liabilities: $182,000: $150,000 (finished work: also an asset), $20,000 (fee: cash) and $12,000 (loss).
stack max=182000 Added to liabilities: $182,000
- gray 150000 $150,000 ;; Finished work: also an asset
- gray 20000 $20,000 ;; Fee: cash
- green 12000 $12,000 ;; Loss
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01572">

On December 12, Year 1, Panda Industries' board authorized a guarantee of a supplier's \$800,000 bank loan. Panda signed the guarantee on January 20, Year 2, for an arm's-length fee of \$16,000, and will issue its Year 1 statements on March 5, Year 2. The guarantee is significant. How should Panda report it in those statements?

- Recognize a \$16,000 liability, and disclose the maximum payment
  > This would be right if Panda had signed by December 31. The obligation to stand ready begins when the guarantee is signed, in Year 2.
- Recognize an \$800,000 liability, because the board approved it
  > The board's vote binds Panda to nothing. Even a signed guarantee is recorded at its fair value, here the fee, and not at the maximum payment.
- [o] Recognize no liability, and disclose it as an event after year-end
  > At December 31, Panda had only permission to make a promise. Signing in January, before the statements are issued, is a significant event of Year 2, so the note describes it.
- Neither recognize nor disclose it, because Panda signed it in Year 2
  > It is right that nothing is recognized. But a significant event between year-end and the day the statements are issued is disclosed.

Authorizing is not signing. At December 31, Year 1, Panda was free to change its mind, so no obligation existed and no liability is recognized. It signed in January, before it issued the statements. That new obligation did not exist at year-end, so it is a nonrecognized subsequent event, which Panda describes in the notes because it is significant. Panda records the \$16,000 fee as a guarantee liability in Year 2.

```drawing
id: FIG-FAR-01192
# The board's vote binds nobody, and the signature does
text: A timeline. December 12: The board authorizes. December 31: Year 1 ends. January 20: Panda signs. March 5: Statements are issued. A period: No obligation. A period: Bound.
timeline -6..92 pad=0
- 0 w=400 December 12 ;; The board authorizes
- 19 ^ w=400 December 31 ;; Year 1 ends
- 39 w=400 __January 20__ ;; Panda signs
- 83 w=400 March 5 ;; Statements are issued
- span gray 0..39 No obligation
- span green 39..92 Bound
```

</MultipleChoice>

### Read the Old Papers Again {/* #read-the-old-papers-again */}

<Picture name="old-contract" />

A paper that led only to a note last year may lead to an entry this year, though no word in it has changed. A market price can fall below the price of a firm order, a builder can finish more work, or a company whose promises you guaranteed can fail. So last year's papers go back on the pile every year.

<RealExample logos="general-motors" title="A promise of 1999, and the bill in 2005">

In 1999, the old General Motors, the company that went bankrupt in 2009, spun off its parts maker, Delphi. It promised three unions that it would cover certain pensions and retiree health benefits of the workers who moved if Delphi ever failed to pay them. In October 2005, Delphi filed for bankruptcy. General Motors said that month that a loss was not probable, but could reach \$10 billion to \$11 billion ([Form 8-K](https://www.sec.gov/Archives/edgar/data/40730/000095012405005691/k98971e8vk.htm)). By the time it closed its books for 2005, it had recorded \$5.5 billion for what Delphi's bankruptcy might cost it, including under the promises to the unions, and it gave a range of \$5.5 billion to \$12 billion ([Form 10-K for 2005](https://www.sec.gov/Archives/edgar/data/40730/000095012406001534/k03376e10vk.htm)). Under a rule that came after 1999, a guarantee of another company's bank loan, like the one for the bee farm, has a liability at fair value from its first day.

</RealExample>

<MultipleChoice id="MCQ-FAR-01573">

In October, Year 1, Grizzly Inc. signed a noncancelable contract to buy 20,000 units at \$15 each, half for delivery in October, Year 2, and half in February, Year 3. No firm sales contracts cover the units. The market price was \$16 at December 31, Year 1, and \$13 at December 31, Year 2. What amounts should Grizzly report as loss on the purchase commitment for Year 1 and for Year 2, respectively?

- \$0; \$0
  > This treats the contract in Year 2 as it was treated in Year 1. Its words have not changed, but the market price is now below the contract price.
- [o] \$0; \$20,000
  > In Year 1 the price was favorable, so there was no loss. At the end of Year 2, the 10,000 units still to come will cost \$2 more than the market price.
- \$0; \$30,000
  > This measures the drop from last year's \$16 market price. The \$1 advantage at the end of Year 1 was never recorded, so the loss is measured from the \$15 contract price.
- \$0; \$40,000
  > This counts all 20,000 units. The first 10,000 were delivered in October, Year 2, so they are inventory and no longer part of the commitment.

A firm commitment is tested again at the end of each year. At December 31, Year 1, the \$15 contract price is below the \$16 market price, so Grizzly records nothing, not even a gain. At December 31, Year 2, only 10,000 units are undelivered, and the loss on them is 10,000 × (\$15 - \$13) = \$20,000:

```journal
Dec 31, Year 2
Dr. Estimated loss on purchase commitment[lo] 20,000
    Cr. Estimated liability on purchase commitment[l] 20,000
```

```drawing
id: FIG-FAR-01193
# The same contract is tested at the end of each year
text: A table. Units not yet delivered, Year 1: 20,000; Year 2: 10,000. Contract price, Year 1: $15; Year 2: $15. Market price, Year 1: $16; Year 2: $13. Loss, Year 1: $0; Year 2: $20,000.
table December 31 | Year 1 | Year 2
- Units not yet delivered | 20,000 | 10,000
- Contract price | $15 | $15
- Market price | $16 | $13
- (total) Loss | $0 | __$20,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01574">

In Year 1, Polar Co. guaranteed an unrelated dealer's \$900,000 bank loan for an arm's-length fee, which it reported as a liability. Default was then remote. In November, Year 2, the dealer filed for bankruptcy. Polar expects to pay the bank \$600,000 and to recover none of it. How should Polar report the expected payment?

- [o] Recognize it as a liability and as a loss of Year 2
  > The dealer's failure is an event of Year 2, and it makes the payment expected. Polar recognizes the credit loss then, although the bank has not yet asked for the money.
- Restate Year 1 to recognize it as a loss of that year
  > Default was remote when Polar issued its Year 1 statements, so they had no error. News that arrives later belongs to the later year.
- Disclose it, with no loss until the bank demands payment
  > The loss does not wait for a demand. Polar recognizes the credit loss as soon as it expects one.
- Disclose it only, because the guarantee's terms are the same
  > The words of the agreement have not changed, but the facts have. A guarantee is reviewed at the end of each year with the borrower's condition at that time.

A guarantee has two parts. The obligation to stand ready was recorded at the fee when Polar signed. The obligation to pay is a credit loss, measured by what Polar expects to pay, and it changes with the borrower's condition. In Year 1 Polar expected to pay little or nothing. After the bankruptcy it expects to pay \$600,000, so it recognizes that loss and liability in Year 2 without restating Year 1.

```drawing
id: FIG-FAR-01194
# The loss belongs to the year the dealer failed
text: A timeline. Polar signs: Default is remote. November: bankruptcy: A loss of $600,000.
timeline 0..24 pad=0
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- 6 ^ w=460 Polar signs ;; Default is remote
- 22 ^ w=460 November: bankruptcy ;; A loss of $600,000
```

</MultipleChoice>

---

## Exercise: Grizzly Inc. {/* #exercise-grizzly-inc */}

{/* #EX-FAR-00001 */}

<Picture name="paper-stack" />

Grizzly Inc. is a calendar-year private company that makes e-bikes and scooters. Its Year 2 financial statements will be available to be issued on March 12, Year 3, and Honeycomb & Hollow LLP is its auditor. A staff accountant drafted the year-end entries for contingencies and commitments and the commitments and contingencies note. You are the controller reviewing them. Pretax income in the draft is \$4,000,000.

### Supporting Documents {/* #supporting-documents */}

1. **Lawyer's response letter.** Burrow & Briar LLP, Grizzly's outside counsel, replied directly to the auditor, with an effective date of March 5, Year 3:
   - *Hollis v. Grizzly Inc.* The plaintiff was injured on June 14, Year 2, when the folding latch on a Grizzly scooter failed, and sued in September, Year 2, for \$2,000,000. Counsel: "An unfavorable outcome is probable. We estimate the loss at \$400,000 to \$1,000,000, and no amount within that range is a better estimate than any other."
   - *Kodiak Cycle Works v. Grizzly Inc.* Filed in November, Year 2, alleging that Grizzly's motor mount infringes a patent, and seeking \$1,500,000. Counsel: "An unfavorable outcome is reasonably possible but not probable. If the outcome is unfavorable, we estimate the loss at \$300,000 to \$900,000."
   - Counsel states that management's list of pending and threatened litigation is complete and confirms its understanding about unasserted claims.
2. **Board minutes, December 15, Year 2.** Management reported that tariffs on imported frames may rise in Year 3, and the board "directed the controller to record a reserve of \$500,000 for future tariff costs." The board also approved a \$3,000,000 contract with Ursa Automation for a new assembly line, to be installed in Year 3. Grizzly signed the contract on December 20 and paid a \$200,000 deposit, recorded as construction in progress.
3. **Supply contract.** Under a Year 1 contract with Sun Bear Battery Co., Grizzly must buy at least 20,000 battery packs a year from Year 2 through Year 5 at \$90 a pack, and must pay for any shortfall. Sun Bear financed a production line dedicated to Grizzly's packs on the strength of the contract. Grizzly bought 20,000 packs in Year 2, its production plans call for more than 20,000 a year, and comparable packs cost \$95 at December 31, Year 2.
4. **Loan guarantee.** On July 1, Year 2, Grizzly guaranteed a \$2,000,000 bank loan of Cub Cycles LLC, an independent dealer that Grizzly does not own, for the loan's three-year term ending June 30, Year 5. Cub Cycles paid Grizzly an arm's-length fee of \$60,000. Cub Cycles is current on its payments, Grizzly's credit review rates a default as remote and the expected credit loss as immaterial, and Grizzly can recover from Cub Cycles anything it pays.
5. **Warranty claims data.** Every e-bike carries a two-year assurance-type warranty. Claims over the past three years have run at 4% of units sold, at an average of \$250 per claim, and Year 2 claims show no change. Grizzly sold 12,000 e-bikes in Year 2. The warranty liability was \$80,000 on January 1, Year 2, and Grizzly paid \$95,000 of claims in Year 2 (\$55,000 on Year 1 sales and \$40,000 on Year 2 sales).
6. **Environmental notice.** On January 18, Year 3, the state Department of Environmental Quality named Grizzly a responsible party for solvent contamination of groundwater at its former Riverside plant, which Grizzly operated for years before closing it prior to Year 1. An engineering firm estimates remediation at \$600,000 to \$900,000 over Year 3 to Year 5, with \$750,000 as the most likely cost.
7. **Insurance policy.** Grizzly's product liability policy with Den Mutual Insurance Co. covers bodily injury and property damage caused by its products, with a \$250,000 deductible per occurrence and a \$5,000,000 limit. It excludes patent and other intellectual property claims and pollution. On February 2, Year 3, Den Mutual accepted coverage of the Hollis claim in writing.
8. **Gain contingency.** Grizzly sued Spectacled Frame Co. over defective frames delivered in Year 1. On December 8, Year 2, a jury awarded Grizzly \$500,000. Spectacled appealed on January 6, Year 3, and Burrow & Briar believes the award is likely to be upheld.

### Draft Accrual List {/* #draft-accrual-list */}

The staff accountant's year-end list shows each item, its entry, and what the draft commitments and contingencies note says about it:

| Item | Draft entry | Draft note |
|---|---|---|
| Hollis suit | Litigation loss and liability, \$250,000 (the deductible, since the insurer accepted the claim) | Describes the suit and the \$250,000 accrual |
| Kodiak patent suit | None | Reasonably possible loss of \$300,000 to \$900,000 |
| Tariffs | Tariff expense and "reserve for tariffs," \$500,000 | Describes the reserve |
| Assembly line | None | Remaining commitment of \$2,800,000 |
| Battery contract | None | Total minimum purchases of \$7,200,000 through Year 5 |
| Guarantee | \$60,000 fee credited to other income | Omitted, because default is remote |
| Warranties | Claims paid of \$95,000 expensed; liability left at \$80,000 | "Warranty costs are expensed as claims are paid" |
| Environmental | None, because the notice came after year-end | Subsequent event, cost \$600,000 to \$900,000 |
| Jury award | Litigation receivable and gain, \$500,000 | Award included in other income |

Before reading the solution, decide for each document whether Grizzly should accrue, disclose only, or do neither, compute any amount, and write the entry. Then compare your answers with the draft.

### Solution {/* #solution */}

**1. Hollis suit and the insurance policy (documents 1 and 7): accrue \$400,000, recognize a \$150,000 recovery, and report both.** The accident happened in June, Year 2, so the condition existed at year-end. Counsel calls the loss probable and gives a range with no best estimate, so Grizzly accrues the minimum, \$400,000, and discloses a reasonably possible additional loss of up to \$600,000. The insurer's written acceptance makes a recovery probable. The recovery is limited to the loss recognized less the deductible: \$400,000 - \$250,000 = \$150,000. The draft netted the two and accrued only the \$250,000 deductible. Pretax income was right, but liabilities and assets were each understated by \$150,000, and the note said nothing about the range. The correcting entry:

```journal
Dec 31, Year 2
Dr. Insurance receivable[a] 150,000
    Cr. Litigation liability[l] 150,000
```

After the correction, Grizzly reports a \$400,000 liability and a separate \$150,000 receivable, and its litigation loss, net of the recovery, is \$250,000.

**2. Kodiak patent suit (document 1): disclose only. Right as drafted.** A reasonably possible loss is disclosed with its range and not accrued. The insurance policy excludes patent claims, so no recovery is mentioned.

**3. Tariff reserve (document 2): neither.** Higher tariffs next year are a general business risk. No condition existed at year-end that obligates Grizzly to anyone, so nothing is accrued or disclosed, whatever the board directs. The draft's entry is reversed:

```journal
Dec 31, Year 2
Dr. Reserve for tariffs[l] 500,000
    Cr. Tariff expense[x] 500,000
```

If the board wants the risk visible, it can appropriate \$500,000 of retained earnings within equity.

<Picture name="factory-machine" />

**4. Assembly line (document 2): disclose only. Right as drafted.** A signed contract to acquire plant is an unexecuted commitment. The \$200,000 deposit is already recorded as an asset, so the note discloses the remaining \$2,800,000 (\$3,000,000 - \$200,000).

**5. Battery contract (document 3): disclose only.** The contract is noncancelable, supports the supplier's financing of a dedicated line, and has three years left, so it is an unconditional purchase obligation that must be disclosed. There is no loss to record: the \$95 market price is above the \$90 contract price, and Grizzly will use every pack. The draft's \$7,200,000 counts all four years, including Year 2, which is complete. The fixed and determinable portion at December 31, Year 2, is \$1,800,000 (20,000 × \$90) for each of Year 3, Year 4, and Year 5, or \$5,400,000 in total, and the note must also give Year 2 purchases of \$1,800,000.

**6. Loan guarantee (document 4): recognize a \$50,000 liability and disclose.** A guarantee of an unrelated company's loan falls under guarantee accounting rules, so Grizzly recognizes the \$60,000 arm's-length fee as a guarantee liability at inception and reduces it as it is released from risk. Six of the 36 months have passed, so \$10,000 (\$60,000 × 6/36) is earned in Year 2 and \$50,000 remains. A remote chance of default does not excuse the disclosure; it is exactly the case the remote-guarantee rule covers. The draft took the whole fee into income:

```journal
Dec 31, Year 2
Dr. Other income[r] 50,000
    Cr. Guarantee liability[l] 50,000
```

**7. Warranties (document 5): accrue.** The warranty cost belongs to the year of sale. Expected claims on Year 2 sales are 12,000 × 4% × \$250 = \$120,000. The claims paid (\$95,000) should have been charged against the liability, not to expense:

| Warranty liability | Amount |
|---|---:|
| Balance, January 1, Year 2 | \$80,000 |
| Accrual for Year 2 sales | 120,000 |
| Claims paid | (95,000) |
| **Balance, December 31, Year 2** | **\$105,000** |

As a check, the ending balance is the \$25,000 still expected on Year 1 sales (\$80,000 - \$55,000) plus the \$80,000 still expected on Year 2 sales (\$120,000 - \$40,000). The draft shows \$95,000 of expense and an \$80,000 liability, so both are \$25,000 short:

```journal
Dec 31, Year 2
Dr. Warranty expense[x] 25,000
    Cr. Warranty liability[l] 25,000
```

<Picture name="factory" />

**8. Environmental notice (document 6): accrue \$750,000.** The notice arrived in January, but the contamination happened while Grizzly ran the plant, years before the balance sheet date. The notice is evidence, received before the statements are available to be issued, about a condition that existed at year-end, so it is used in the Year 2 statements. Being named a responsible party for a site it operated makes an unfavorable outcome probable, and the engineers' most likely cost is a best estimate, so Grizzly accrues \$750,000 rather than the \$600,000 minimum. The amount is not discounted, because the timing is not fixed. The note adds a reasonably possible additional cost of up to \$150,000 (\$900,000 - \$750,000). The insurance policy's pollution exclusion rules out a recovery.

```journal
Dec 31, Year 2
Dr. Environmental remediation expense[x] 750,000
    Cr. Environmental remediation liability[l] 750,000
```

```drawing
id: FIG-FAR-00168
# The notice is new, but the contamination is not
text: A timeline, not to scale. Grizzly ran the plant for years before closing it prior to Year 1. Its year ends on December 31, Year 2. The notice comes on January 18, Year 3, and the statements are available to be issued on March 12, Year 3. The notice arrives before that day, about something that happened years before the year-end, so the loss belongs in Year 2.
slide: far/7.9/ollinger
timeline pad=0 0..12
- span green 0.3..3.6 The plant: prior years
- 5.2 w=380 December 31, Year 2 ;; The year ends
- 7.8 w=380 January 18, Year 3 ;; The notice arrives
- 10.5 w=420 March 12, Year 3 ;; The statements are // available to be issued
```

**9. Jury award (document 8): disclose only.** A verdict under appeal is not realized, however confident counsel is. The draft's receivable and gain are reversed, and the note describes the award without implying that it will be collected:

```journal
Dec 31, Year 2
Dr. Gain on litigation[g] 500,000
    Cr. Litigation receivable[a] 500,000
```

<MultipleChoice id="MCQ-FAR-00410">

At December 31, Year 1, Polar Co.'s counsel judged a loss on a suit probable, at \$300,000 to \$700,000, with no amount in the range a better estimate than any other. Polar's insurer had accepted coverage in writing above a \$100,000 deductible. Polar's draft financial statements record only a \$100,000 loss and liability. Compared with correct accounting, what is the effect of the draft on Polar's total liabilities and pretax income, respectively?

- No effect; no effect
  > This accepts the netting. The liability is measured on its own and the recovery is a separate asset, so netting them leaves the balance sheet short on both sides.
- Understated by \$200,000; overstated by \$200,000
  > This treats the whole \$300,000 as Polar's expense. In the income statement the probable recovery reduces the loss, so the draft's net loss of \$100,000 is right.
- Understated by \$600,000; no effect
  > This measures the liability at the top of the range. With no best estimate, Polar accrues the \$300,000 minimum, so the draft is short by \$200,000.
- [o] Understated by \$200,000; no effect
  > The liability should be the \$300,000 minimum, with a separate \$200,000 receivable. Netting leaves income unchanged but understates liabilities, and assets, by \$200,000.

Polar accrues the \$300,000 minimum of the range and recognizes the probable recovery as a separate asset, limited to the loss recognized less the deductible: \$300,000 - \$100,000 = \$200,000. The draft netted the two. Pretax income is right, because the net loss is \$100,000 either way, but liabilities and assets are each understated by \$200,000. The correcting entry grosses them up:

```journal
Dec 31, Year 1
Dr. Insurance receivable[a] 200,000
    Cr. Litigation liability[l] 200,000
```

```drawing
id: FIG-FAR-01195
# Netting hides $200,000, but the loss is the same
text: A table. Litigation liability, Correct: $300,000; Draft: $100,000. Insurance receivable, Correct: 200,000; Draft: None. Loss, Correct: $100,000; Draft: $100,000.
table | Correct | Draft
- Litigation liability | $300,000 | $100,000
- Insurance receivable | 200,000 | __None__
- (total) Loss | $100,000 | $100,000
```

</MultipleChoice>

### Corrected Accruals and Note {/* #corrected-accruals-and-note */}

The corrections change the statements as follows (increases are positive):

| Correction | Pretax income | Liabilities | Assets |
|---|---:|---:|---:|
| Hollis: report gross | \$0 | \$150,000 | \$150,000 |
| Tariff reserve reversed | 500,000 | (500,000) | 0 |
| Guarantee fee deferred | (50,000) | 50,000 | 0 |
| Warranty accrual | (25,000) | 25,000 | 0 |
| Environmental accrual | (750,000) | 750,000 | 0 |
| Jury award reversed | (500,000) | 0 | (500,000) |
| **Total** | **(\$825,000)** | **\$475,000** | **(\$350,000)** |

<Picture name="notes" />

Pretax income falls from \$4,000,000 to \$3,175,000. The accrued liabilities on the list rise from \$830,000 (litigation \$250,000, tariffs \$500,000, warranties \$80,000) to \$1,305,000 (litigation \$400,000, environmental \$750,000, warranties \$105,000, guarantee \$50,000). Two of the errors offset in income and one did not touch income at all, which is why a review of the documents, item by item, finds what a glance at the bottom line would miss.

The corrected note:

> **Note 14: Commitments and Contingencies**
>
> *Litigation.* The Company is a defendant in *Hollis v. Grizzly Inc.*, a product liability suit arising from a June, Year 2, scooter accident, which seeks \$2,000,000. Based on the advice of counsel, the Company believes a loss is probable and estimates it at \$400,000 to \$1,000,000, with no amount in that range a better estimate than any other. The Company has accrued \$400,000, and it is reasonably possible that the loss will exceed the accrual by up to \$600,000. The Company's insurer has accepted coverage of the claim above a \$250,000 deductible, and the Company has recorded a receivable of \$150,000 for the expected recovery, presented separately from the liability.
>
> The Company is also a defendant in a patent infringement suit brought by Kodiak Cycle Works, which seeks \$1,500,000. Counsel believes an unfavorable outcome is reasonably possible, with a possible loss of \$300,000 to \$900,000. No amount has been accrued.
>
> *Environmental matter.* In January, Year 3, the state Department of Environmental Quality named the Company a responsible party for groundwater contamination at a plant the Company operated for years before closing it prior to Year 1. The Company has accrued \$750,000, its best estimate of remediation costs, which it expects to incur from Year 3 through Year 5. The accrual is not discounted. It is reasonably possible that costs will exceed the accrual by up to \$150,000.
>
> *Guarantee.* In July, Year 2, the Company guaranteed a \$2,000,000 bank loan of Cub Cycles LLC, an independent dealer, through June 30, Year 5, and would be required to pay if Cub Cycles defaults. The maximum potential amount of future payments is \$2,000,000, and the Company would have a claim against Cub Cycles for any amount paid. Cub Cycles is current on the loan. The carrying amount of the guarantee liability is \$50,000.
>
> *Product warranties.* The Company warrants its products for two years and accrues the estimated cost of warranty claims when products are sold. The warranty liability was \$80,000 at the beginning of Year 2; accruals for warranties issued were \$120,000 and claims paid were \$95,000, leaving \$105,000 at December 31, Year 2.
>
> *Purchase obligations.* The Company has an agreement with Sun Bear Battery Co., which financed a production line dedicated to the Company's battery packs, to buy at least 20,000 packs a year at \$90 a pack through Year 5, or to pay for any shortfall. The fixed and determinable portion of the obligation is \$1,800,000 for each of Year 3, Year 4, and Year 5, \$5,400,000 in total. Purchases under the agreement were \$1,800,000 in Year 2.
>
> *Capital commitment.* In December, Year 2, the Company contracted for a new assembly line to be installed in Year 3. The remaining commitment is \$2,800,000.
>
> *Gain contingency.* In December, Year 2, a jury awarded the Company \$500,000 in its suit against Spectacled Frame Co. over defective frames. The defendant has appealed. No amount will be recognized until the matter is resolved.

The tariff paragraph is gone: a general business risk does not belong in this note.

<MultipleChoice id="MCQ-FAR-00411">

Kodiak Corp. began selling e-bikes in Year 1. Its Year 1 financial statements will be issued on March 15, Year 2. In reviewing the draft statements, the controller finds three items:

| Item | Draft treatment |
|---|---|
| Assurance-type warranties: expected claims on Year 1 sales are \$90,000 | Expensed the \$70,000 of claims paid in Year 1; recorded no accrual |
| Jury award of \$200,000 in Kodiak's favor in December, Year 1, appealed by the defendant | Recorded a receivable and a gain of \$200,000 |
| Notice received January 20, Year 2, naming Kodiak a responsible party for contamination at a plant it closed in Year 1; cleanup is probable, with a best estimate of \$150,000 | Disclosed as a nonrecognized subsequent event; no accrual |

By what amount should correcting these items decrease Kodiak's Year 1 pretax income?

- \$170,000
  > This leaves the jury award in income. A verdict under appeal is a gain contingency, so the \$200,000 receivable and gain are reversed.
- \$220,000
  > This accepts the draft's treatment of the cleanup. The contamination happened before year-end, so the January notice is evidence about a year-end condition, and the \$150,000 is accrued.
- [o] \$370,000
  > Warranty expense rises by \$20,000 (\$90,000 - \$70,000), the \$200,000 gain is reversed, and the \$150,000 cleanup cost is accrued.
- \$440,000
  > This adds the full \$90,000 warranty accrual on top of the \$70,000 already expensed. The claims paid are charged against the liability, so total warranty expense is \$90,000, only \$20,000 more than the draft.

| Correction | Effect on pretax income |
|---|---:|
| Warranty expense: accrue \$90,000 instead of \$70,000 of claims paid | (\$20,000) |
| Jury award under appeal reversed | (200,000) |
| Environmental cleanup accrued | (150,000) |
| **Total decrease** | **(\$370,000)** |

Each draft error overstated income. Warranty costs belong in the year of sale, a gain under appeal is not realized, and what matters for the cleanup is when the contamination happened, not when the notice arrived: information received before the statements are issued about a condition that existed at year-end is used to measure that condition.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00412">

Bear Co. began selling its products in Year 1. In reviewing the draft December 31, Year 1, balance sheet, the controller finds three items:

| Item | Draft treatment |
|---|---|
| The board's direction to set aside \$200,000 for losses from a possible recession in Year 2 | Recorded an expense and a liability of \$200,000 |
| An arm's-length fee of \$48,000, received July 1, Year 1, for guaranteeing an unrelated dealer's four-year bank loan; default is remote | Credited the full fee to other income |
| Assurance-type warranties: expected claims on Year 1 sales are \$90,000 | Expensed the \$60,000 of claims paid in Year 1; recorded no accrual |

By what amount should correcting these items decrease Bear's total liabilities?

- \$68,000
  > This accrues the full \$90,000 of expected warranty claims. The \$60,000 already paid settled part of the obligation, so the warranty liability is \$30,000.
- \$122,000
  > This keeps the whole \$48,000 fee as a guarantee liability. Six of the 48 months had passed by December 31, so \$6,000 has been earned and \$42,000 remains.
- [o] \$128,000
  > Removing the \$200,000 reserve, offset by the \$42,000 guarantee liability and the \$30,000 warranty liability that the draft left out.
- \$170,000
  > This records no guarantee liability because default is remote. A guarantee of an unrelated party's debt is recognized at inception at the fee received, however unlikely payment is.

| Correction | Effect on liabilities |
|---|---:|
| Recession reserve reversed | (\$200,000) |
| Guarantee liability: \$48,000 less 6/48 earned | 42,000 |
| Warranty liability: \$90,000 expected less \$60,000 paid | 30,000 |
| **Net decrease** | **(\$128,000)** |

A possible recession is a general business risk, not a contingency, so the draft's reserve is removed. The guarantee fee is a liability first, earned as Bear is released from risk, and warranty costs belong to the year of sale, with claims paid charged against the liability.

```drawing
id: FIG-FAR-01196
# The reserve that comes off is larger than what goes on
text: Bars to compare. Taken off: $200,000 (recession reserve). Added: $72,000: $42,000 (guarantee fee), $30,000 (warranty) and $128,000 (net decrease).
stack max=200000 Taken off
- gray 200000 $200,000 ;; Recession reserve
stack max=200000 Added: $72,000
- green 42000 $42,000 ;; Guarantee fee
- green 30000 $30,000 ;; Warranty
- (hatch) 128000 $128,000 ;; Net decrease
```

</MultipleChoice>

---

## Summary {/* #summary */}

The rules for loss and gain contingencies and guarantees, which the exercise also applies, are summarized in [Contingencies](./contingencies.md#summary).

| Situation | Recognize? | Disclose? |
|---|---|---|
| Assurance-type warranty or premium | Yes, at the sale | Policy and liability rollforward |
| Unexecuted commitment | No, unless a loss on a firm purchase commitment | Significant commitments; purchase obligations by year |

---

## Common Traps {/* #common-traps */}

- **Recording commitments, or disclosing the wrong amount.** Unexecuted contracts are not recorded unless a firm purchase commitment has a loss, and the note gives what remains, not the original total.
- **Expensing warranty costs as paid.** An assurance-type warranty is expensed in the year of sale; later claims reduce the liability.

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-FAR-00005 */} On November 1, Sloth Security signs a noncancelable contract to buy 10,000 cameras at \$12 each for delivery in February. At December 31, the market price is \$9, and the cameras are not covered by firm sales contracts. Prepare the December 31 entry and the entry at delivery.

2. {/* #PRB-FAR-00006 */} A lawyer's response letter says: "We are unable to evaluate the likelihood of an unfavorable outcome or to estimate the loss, which could be as much as \$2,000,000." Management proposes to accrue and disclose nothing because counsel did not say a loss is probable. Do you agree?

:::tip[Answers]

1. The loss is 10,000 × (\$12 - \$9) = **\$30,000**: debit estimated loss on purchase commitment and credit estimated liability on purchase commitment for \$30,000. At delivery, debit inventory \$90,000 and the estimated liability \$30,000, and credit cash \$120,000.

2. **No.** A loss that has not been shown to be probable and estimable is not accrued, but nothing in the letter suggests the chance of loss is remote, and a claim of up to \$2,000,000 is at least reasonably possible. The company must disclose the matter and say that an estimate cannot be made (it may cite the amount claimed). For the auditor, counsel's inability to evaluate the outcome is an inherent uncertainty, not a scope limitation; see [Limits on the Lawyer's Response](../../aud/auditing-specific-accounts-and-transactions/litigation-claims-and-assessments.md#limits-on-the-lawyers-response).

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00413">

Under a noncancelable contract that Polar Co. used to finance its plant, Kodiak Corp. must buy at least 5,000 units a year from Polar for eight years, Year 2 through Year 9. It pays a fixed \$20 a unit plus a surcharge that changes each year with an energy index and is \$3 a unit in Year 2. Kodiak bought 6,000 units in Year 2. What total amount should Kodiak disclose as the fixed and determinable portion of the obligation at December 31, Year 2?

- \$500,000
  > This covers only the next five years. The note gives the amount for each of those years and also the total, which includes all seven remaining years.
- [o] \$700,000
  > Seven years remain, Year 3 through Year 9, each with a fixed minimum of 5,000 units at \$20.
- \$800,000
  > This includes Year 2, which Kodiak has already fulfilled. The disclosure covers the obligation remaining at the balance sheet date.
- \$805,000
  > This includes the surcharge at its current \$3. The surcharge moves with an index, so it is a variable component, described in the note but not part of the fixed and determinable amount.

The contract is noncancelable, was negotiated as part of the supplier's financing, and has more than one year left, so it is an unconditional purchase obligation that Kodiak discloses but does not record. The fixed and determinable portion is 7 × 5,000 × \$20 = \$700,000 in total, \$100,000 for each of the next five years. Kodiak also describes the variable surcharge and discloses its Year 2 purchases under the contract.

```drawing
id: FIG-FAR-01197
# The minimum units at the fixed price, and nothing else
text: A table. 5,000 units at $20, for 7 years, Fixed?: Yes; Disclosed total: $700,000. Surcharge, $3 in Year 2, Fixed?: No; Disclosed total: Described only. Units beyond 5,000, Fixed?: No; Disclosed total: None.
table Part of the contract | Fixed? | Disclosed total
- 5,000 units at $20, for 7 years | Yes | __$700,000__
- Surcharge, $3 in Year 2 | No | Described only
- Units beyond 5,000 | No | None
[phone]
table Part | Fixed? | Total
- 5,000 units at $20, 7 years | Yes | __$700,000__
- Surcharge | No | Described
- Extra units | No | None
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00414">

Bear Co. began selling appliances in Year 1 with a two-year assurance-type warranty. It estimates warranty costs at 1% of sales in the year of sale and 2% of sales in the following year. Sales were \$600,000 in Year 1 and \$900,000 in Year 2. Bear paid warranty claims of \$5,000 in Year 1 and \$20,000 in Year 2. What amount should Bear report as warranty expense for Year 2?

- \$9,000
  > This accrues only the costs expected in the year of sale. The 2% expected in the following year also arises from the Year 2 sales and is accrued when they are made.
- \$20,000
  > This is the claims paid in Year 2. An assurance-type warranty is expensed in the year of sale, and claims paid reduce the liability.
- \$21,000
  > This matches the costs to the years the repairs are expected (1% of Year 2 sales plus 2% of Year 1 sales). The whole expected cost of a sale's warranty belongs to the year of the sale.
- [o] \$27,000
  > The full 3% expected on Year 2 sales is accrued in Year 2: 3% × \$900,000.

The expected cost of an assurance-type warranty is expensed in the year of the sale, whenever the repairs are made: (1% + 2%) × \$900,000 = \$27,000 for Year 2. The liability at December 31, Year 2, is the \$45,000 accrued on both years' sales (3% × \$1,500,000) less the \$25,000 of claims paid, or \$20,000.

```drawing
id: FIG-FAR-01198
# Both years of repairs belong to the year of the sale
text: A table. In the year of sale, 1%, Year 1 sales: $6,000; Year 2 sales: $9,000. In the year after, 2%, Year 1 sales: 12,000; Year 2 sales: 18,000. Expense, Year 1 sales: $18,000; Year 2 sales: $27,000.
table Expected repairs | Year 1 sales | Year 2 sales
- In the year of sale, 1% | $6,000 | $9,000
- In the year after, 2% | 12,000 | 18,000
- (total) Expense | $18,000 | __$27,000__
[phone]
table Repairs in | Year 1 sales | Year 2 sales
- Same year | $6,000 | $9,000
- Year after | 12,000 | 18,000
- (total) Expense | $18,000 | __$27,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00415">

Grizzly Inc. began operations in Year 1. Its records at December 31, Year 1, show the following:

| Item | Amount |
|---|---:|
| Expected cost of assurance-type warranty claims on Year 1 sales | \$60,000 |
| Assurance-type warranty claims paid in Year 1 | 22,000 |
| Extended warranties sold separately on July 1, Year 1, each covering accidental damage for the two years after the sale | 48,000 |
| Expected net cost of all premiums offered with Year 1 sales | 25,000 |
| Net cost of premiums sent to customers in Year 1 | 16,000 |
| Premium toys bought and still on hand | 5,000 |

What total amount should Grizzly report as liabilities for warranties and premiums in its December 31, Year 1, balance sheet?

- \$47,000
  > This recognizes all of the extended warranty revenue at the sale. A service-type warranty is earned over its coverage, so 18 of the 24 months remain unearned.
- \$59,000
  > This treats the extended warranty revenue already earned, \$12,000 for 6 months, as the liability. The liability is the unearned part, \$36,000 for the 18 months left.
- \$78,000
  > This nets the \$5,000 of toys on hand against the premium liability. The toys are inventory, an asset, and the liability for premiums still to be claimed is reported in full.
- [o] \$83,000
  > The warranty liability of \$38,000, unearned extended warranty revenue of \$36,000, and the \$9,000 premium liability.

| Liability | Amount |
|---|---:|
| Assurance-type warranty (\$60,000 - \$22,000) | \$38,000 |
| Unearned extended warranty revenue (\$48,000 × 18/24) | 36,000 |
| Estimated premium liability (\$25,000 - \$16,000) | 9,000 |
| **Total** | **\$83,000** |

The assurance-type warranty and the premiums are accrued as costs at the sale and reduced as claims are paid and premiums sent. The extended warranties are service-type warranties, so the cash received is a contract liability earned over the coverage period.

```drawing
id: FIG-FAR-01199
# A quarter of the extended coverage is earned by year-end
text: A timeline. July 1, Year 1: Sold for $48,000. December 31, Year 1: Year-end. June 30, Year 3: Coverage ends. A period: $12,000 earned. A period: $36,000 unearned: a liability.
timeline 0..24 pad=40
- 0 w=340 July 1, Year 1 ;; Sold for $48,000
- 6 w=340 December 31, Year 1 ;; Year-end
- 24 w=340 June 30, Year 3 ;; Coverage ends
- span gray 0..6 $12,000 earned
- span green 6..24 $36,000 unearned: a liability
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00416">

During Year 1, Panda Industries sold 100,000 boxes of cereal at \$4 each, with a \$1 mail-in cash rebate that it expects 20% of buyers to claim, and paid 12,000 rebates. It also offers a bowl, which costs it \$2, for every 5 box tops returned, expects 50% of box tops to be returned, and accrues the cost in the period of sale. What amounts should Panda report as net sales revenue and as premium expense for Year 1, respectively?

- [o] \$380,000; \$20,000
  > The expected rebates, 20,000 at \$1, reduce revenue, and the expected 10,000 bowls cost \$2 each.
- \$380,000; \$100,000
  > This charges \$2 for every box top expected back. It takes 5 box tops to earn a bowl, so 50,000 box tops earn 10,000 bowls.
- \$388,000; \$20,000
  > This deducts only the 12,000 rebates paid. All rebates expected on Year 1 sales reduce Year 1 revenue, and the unpaid ones are a refund liability.
- \$400,000; \$40,000
  > This treats the rebates as premium expense. A cash rebate refunds part of the price, so it reduces revenue rather than adding to expense.

A cash rebate is variable consideration: revenue is \$400,000 - (100,000 × 20% × \$1) = \$380,000, and the \$8,000 of rebates still expected is a refund liability. The bowls are a premium offer accounted for by accruing their cost: 100,000 × 50% ÷ 5 = 10,000 bowls, at \$2 each, \$20,000 of premium expense.

```drawing
id: FIG-FAR-01200
# Cash back cuts revenue, and a free bowl is an expense
text: A table. Expected, Rebate: 20,000 rebates; Bowl: 10,000 bowls. Cost of each, Rebate: $1; Bowl: $2. Reported, Rebate: $20,000 less revenue; Bowl: $20,000 expense.
table | Rebate | Bowl
- Expected | 20,000 rebates | 10,000 bowls
- Cost of each | $1 | $2
- (total) Reported | __$20,000 less revenue__ | __$20,000 expense__
[phone]
table | Rebate | Bowl
- Expected | 20,000 | 10,000
- Cost of each | $1 | $2
- (total) Revenue | __-$20,000__ |
- (total) Expense | | __$20,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00417">

While reviewing documents for Polar Co.'s December 31, Year 1, financial statements, which will be issued on March 10, Year 2, the controller finds the following:

| Source | Information |
|---|---|
| Lawyer's letter | Suit over a Year 1 contract dispute: a loss is probable, estimated at \$200,000 to \$500,000, with no amount in that range a better estimate than any other |
| Board minutes | In Year 1, Polar guaranteed a \$1,000,000 bank loan of its wholly owned subsidiary; default is remote |
| Supply contract | Noncancelable commitment to buy 10,000 units at \$15 each for delivery in February, Year 2; the market price was \$12 at December 31, Year 1, and 4,000 of the units are covered by a firm sales contract at a price that recovers their full cost |
| Customer letter received January 15, Year 2 | Claim for injuries suffered in December, Year 1, from a Polar product; counsel considers a loss of \$50,000 probable |

What total amount should Polar report as liabilities for these matters in its December 31, Year 1, balance sheet?

- \$218,000
  > This leaves out the customer claim because the letter came after year-end. The injury happened in December, so the letter is evidence about a condition that existed at year-end.
- \$250,000
  > This leaves out the purchase commitment. A loss on a firm purchase commitment is recognized when the market price falls below the contract price, before delivery.
- \$262,000
  > This applies the \$3 decline to the 4,000 units covered by the sales contract. Those units are protected; the loss is on the other 6,000.
- [o] \$268,000
  > The \$200,000 minimum of the lawsuit's range, the \$18,000 loss on the 6,000 unprotected units, and the \$50,000 customer claim.

| Item | Liability |
|---|---:|
| Lawsuit: minimum of the range, with no best estimate | \$200,000 |
| Purchase commitment: 6,000 unprotected units × (\$15 - \$12) | 18,000 |
| Customer claim for a December injury | 50,000 |
| Guarantee of the subsidiary's loan (disclosed, not recognized) | 0 |
| **Total** | **\$268,000** |

Read each document for the condition, its date, the likelihood, and the amount. The guarantee of a wholly owned subsidiary's loan is disclosed, with its \$1,000,000 maximum, but not recognized.

</MultipleChoice>
