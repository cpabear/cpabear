---
uid: far-commitments-and-warranties
description: "Purchase commitments, premiums, and warranties: when to accrue, how to estimate, and what to disclose. Free FAR chapter with practice questions."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Commitments and Warranties

Some obligations hinge on no uncertain event at all. A signed contract for a new assembly line, a take-or-pay agreement that commits a company to buy batteries for three more years, and a lease of a store that is still being finished are promises to act in the future. Neither party has performed yet, so they are generally disclosed rather than recorded, with one exception: a firm purchase commitment whose goods have lost value. Warranties and premium offers run the other way. The sale has already happened, a future cost is probable, and experience gives its amount, so the cost is accrued at the sale, much as a probable loss contingency is. ASC 440 covers commitments, and ASC 606 decides which warranties are costs to accrue and which are revenue to defer.

This page builds on [Contingencies](./contingencies-and-commitments.md), which covers the three likelihood categories, loss and gain contingencies, and guarantees. It starts with commitments: unconditional purchase obligations, losses on firm purchase commitments, and leases signed but not yet commenced. Then come warranties, premium offers, and cash rebates. The rest of the page takes up the blueprint's **Analysis** task: "Review supporting documentation to determine whether a commitment or contingency requires recognition and/or disclosure in the financial statements." A simulation for this task hands you a lawyer's letter, board minutes, contracts, and claims data, and asks what belongs in the statements, so it draws on the rules from both pages. This page shows how to review the documents and works a full exercise for Grizzly Inc.: eight documents at year-end, a staff accountant's draft accruals and note with errors, and the corrected versions. A summary table, common traps, and practice questions close the page.

---

## Commitments {/* #commitments */}

A **commitment** is a promise to act in the future, such as a contract to buy inventory, a non-cancelable purchase obligation, or a signed construction contract. Because neither party has performed yet, an unexecuted commitment is generally **not recorded**. Significant commitments, such as contracts to acquire plant and equipment, unconditional purchase obligations, and long-term supply contracts, are **disclosed** in the notes. Disclose what remains to be paid, not the original contract price: amounts already paid are on the books.

<Logos of="southwest-airlines" />

Southwest Airlines had promised to buy a lot of airplanes. At December 31, 2025, it had firm orders with Boeing through 2031 that would cost it \$14.8 billion, and its notes gave the amount for each year ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/92380/000009238026000004/R49.htm)). The airplanes had not come yet, so the \$14.8 billion was a commitment and not a liability.

```drawing
# Southwest's note says how much, and when
text: Columns of what Southwest had promised to pay for airplanes at December 31, 2025, in billions of dollars: $4.2 in 2026, $2.7 in 2027, $2.7 in 2028, $2.5 in 2029, $1.5 in 2030, and $1.2 in 2031, or $14.8 in all.
slide: far/7.5/commit/3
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

</MultipleChoice>

### Unconditional Purchase Obligations {/* #unconditional-purchase-obligations */}

Under a **take-or-pay** or **throughput** contract, the buyer must pay for a minimum quantity whether or not it takes delivery. Suppliers often use such contracts to finance the plant that will make the goods. ASC 440 requires disclosure of an unrecorded unconditional purchase obligation that has three features:

1. It is **noncancelable**, or cancelable only on a remote contingency, with the other party's permission, by signing a replacement agreement, or by paying a penalty large enough that continuing is reasonably assured.
2. It was negotiated as part of arranging **financing** for the facilities that will provide the goods or services.
3. Its **remaining term** is more than one year.

The note gives the nature and term of the obligation, the **fixed and determinable portion** at the balance sheet date in total and for each of the next five years, the nature of any variable components, and the amounts purchased under the obligation in each year for which an income statement is presented.

<MultipleChoice id="MCQ-FAR-00392">

On January 1, Year 1, Kodiak Corp. signed a noncancelable take-or-pay contract with Polar Co., which used the contract to obtain financing for a plant built to supply Kodiak. Kodiak must buy at least 10,000 units a year for six years, Year 1 through Year 6, at \$50 a unit, or pay for any shortfall. Kodiak bought 12,000 units at the contract price in each of Year 1 and Year 2 and expects to keep buying 12,000 units a year. The market price of the units is \$56. What total amount should Kodiak disclose as the fixed and determinable portion of the obligation at December 31, Year 2?

- [o] \$2,000,000
  > Four years remain, Year 3 through Year 6, each with a minimum of 10,000 units at \$50: 4 × \$500,000.
- \$2,400,000
  > This uses the 12,000 units Kodiak expects to buy. Only the 10,000-unit minimum is fixed and determinable; purchases above it are not obligations.
- \$2,500,000
  > This includes the Year 2 minimum, which Kodiak has already met. The disclosure covers the obligation remaining at the balance sheet date.
- \$3,000,000
  > This is the original six-year minimum. Two years of the obligation have been fulfilled, so they are no longer part of it.

The contract is noncancelable, was negotiated as part of the supplier's financing, and has more than one year left, so it is an unconditional purchase obligation that must be disclosed. The fixed and determinable portion at December 31, Year 2, is \$500,000 for each of Year 3 through Year 6, \$2,000,000 in total. Kodiak also discloses its purchases under the contract, \$600,000 in each of Year 1 and Year 2. No loss is recognized, because the \$56 market price is above the \$50 contract price.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00393">

At December 31, Year 1, Grizzly Inc. has four unrecorded take-or-pay contracts with suppliers. Which of them must Grizzly disclose as an unconditional purchase obligation?

- A noncancelable contract with 8 months left, negotiated so the supplier could finance its plant
  > The remaining term must be more than one year. With 8 months left, the contract falls outside the disclosure requirement for unconditional purchase obligations.
- A noncancelable contract with 30 months left, negotiated as part of Grizzly's ordinary supply arrangements
  > An unconditional purchase obligation must have been negotiated as part of arranging financing for the facilities that provide the goods. This one was not, though it may still need disclosure as a significant commitment.
- A contract with 30 months left that Grizzly may cancel at any time without penalty
  > A contract Grizzly can walk away from freely is not unconditional. The obligation must be noncancelable, or cancelable only in remote or costly circumstances.
- [o] A noncancelable contract with 18 months left, negotiated so the supplier could finance its plant
  > This contract has all three features: it is noncancelable, it was negotiated as part of the supplier's financing, and more than one year remains.

ASC 440 requires disclosure of an unrecorded unconditional purchase obligation that is noncancelable (or cancelable only on a remote contingency or with a penalty large enough that continuing is reasonably assured), was negotiated as part of arranging financing for the facilities that will provide the goods or services, and has a remaining term of more than one year. Only the 18-month contract has all three. Grizzly discloses its nature and term, the fixed and determinable portion in total and for each of the next five years, any variable components, and the amounts purchased in each year presented.

</MultipleChoice>

### Losses on Firm Purchase Commitments {/* #losses-on-firm-purchase-commitments */}

There is one important exception to not recording commitments. When the market price of goods covered by a firm, non-cancelable purchase commitment falls below the contract price, and the loss will not be recovered through firm sales contracts, the buyer recognizes the expected loss and a liability in the current period, measured the way inventory losses are. In the [Inventory](../assets/inventory.md#firm-purchase-commitments) chapter's example, Polar Co. has committed to pay \$90,000 for materials now worth \$74,000, so it recognizes a \$16,000 loss and liability before delivery and records the materials at \$74,000 when they arrive. A commitment priced below market produces no gain.

The loss is recognized only to the extent it is not protected. When firm, noncancelable sales contracts will recover the cost of some of the committed goods, those goods have lost no value to the buyer, and only the unprotected quantity is written down.

```drawing
# When a purchase commitment brings a loss before delivery
text: Three questions, in order. Is the contract firm and noncancelable? Is the market price below the contract price? Are some of the goods not covered by firm sales contracts? If the answer to any of them is no, there is no loss to record. With three yes answers, the buyer records the loss on the goods that are not covered.
slide: far/7.5/drop/4
stairs
- Is it firm and // noncancelable? | No > No loss
- Is the market price // below the contract? | No > No loss, and no gain
- Are some goods // not covered by // firm sales? | No > No loss
- (end) Record the loss // on those goods
```

<MultipleChoice id="MCQ-FAR-00394">

In October, Year 1, Panda Industries signed a noncancelable contract to buy 10,000 units of a raw material at \$20 a unit, for delivery in March, Year 2. At December 31, Year 1, the market price of the material had fallen to \$16 a unit. Panda has a firm, noncancelable contract to sell finished goods that will use 4,000 of the units, at a price that recovers the full \$20 contract cost of the material plus a normal profit. The other 6,000 units are not covered by any sales contract. What amount of loss should Panda recognize on the purchase commitment in its Year 1 income statement?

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

</MultipleChoice>

### Leases Signed but Not Yet Commenced {/* #leases-signed-but-not-yet-commenced */}

A signed lease is a commitment until the lessee gets the asset. Under ASC 842, a lessee recognizes its right-of-use asset and lease liability at the **commencement date**, the date the lessor makes the asset available for the lessee to use, not the date the lease is signed. A store lease signed in November for space the landlord will finish and hand over in March is not on the December balance sheet. Until commencement, the lessee discloses leases that have not yet commenced but create significant rights and obligations for it, as part of its lease disclosures.

Everything is then measured as of the commencement date: the lease term, the lease payments, the classification, and the discount rate. When the rate implicit in the lease is not readily determinable, the lessee uses its incremental borrowing rate at commencement, not the rate on the day it signed.

On November 1, Year 1, Polar Co. signs a four-year lease of a warehouse, with \$50,000 due at the start of each year beginning on the commencement date, March 1, Year 2. Polar's incremental borrowing rate is 5% when it signs and 6% on March 1. At December 31, Year 1, Polar records nothing and discloses the lease. On March 1, Year 2, it measures the liability at 6%, using the present value factor for an annuity due of four payments, 3.673012: \$50,000 × 3.673012 = \$183,651. The 5% rate in effect at signing plays no part.

```drawing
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

On November 15, Year 1, Bear Co. signed a noncancelable seven-year lease for retail space that the landlord is still finishing. The landlord will make the space available on April 1, Year 2, when the lease term and Bear's \$80,000 annual payments begin. The lease creates significant rights and obligations for Bear. How should Bear report the lease in its December 31, Year 1, financial statements?

- Recognize a right-of-use asset and a lease liability at present value
  > Signing is not commencement. The asset and the liability are recognized when the landlord makes the space available on April 1, Year 2.
- Recognize a lease liability at present value, but no asset until April 1
  > The right-of-use asset and the lease liability are recognized together, at the commencement date. Before then, Bear records neither.
- Neither recognize nor disclose the lease until it begins on April 1
  > A lease that has not commenced but creates significant rights and obligations for the lessee is disclosed, even though nothing is recorded yet.
- [o] Disclose the lease, but recognize no asset or liability yet
  > Until the commencement date, the lease is an unrecorded commitment. Bear discloses it because it creates significant rights and obligations.

A lessee recognizes a right-of-use asset and a lease liability at the commencement date, when the lessor makes the asset available for use. At December 31, Year 1, the space is not yet available, so Bear records nothing. Because the lease creates significant rights and obligations, Bear discloses it with its other lease information, and on April 1, Year 2, it measures and records the lease.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00397">

On October 1, Year 1, Kodiak Corp. signed a five-year lease of equipment that the lessor will deliver and make available for use on January 1, Year 2, the commencement date. Kodiak will pay \$100,000 each January 1, beginning January 1, Year 2, and will pay \$4,000 of initial direct costs at commencement. The rate implicit in the lease is not readily determinable. Kodiak's incremental borrowing rate was 6% on October 1, Year 1, and 7% on January 1, Year 2. Present value factors for five periods are:

| Factor | 6% | 7% |
|---|---:|---:|
| Present value of an ordinary annuity of \$1 | 4.212364 | 4.100197 |
| Present value of an annuity due of \$1 | 4.465106 | 4.387211 |

What amount should Kodiak recognize as its lease liability at the commencement date, before making the first payment?

- \$410,020
  > This uses the ordinary annuity factor, as if payments came at year-end. Kodiak pays at the start of each year, so the annuity due factor applies.
- [o] \$438,721
  > The five payments are discounted at the 7% rate in effect at commencement, using the annuity due factor: \$100,000 × 4.387211.
- \$442,721
  > This adds the initial direct costs. They are part of the right-of-use asset, not the lease liability.
- \$446,511
  > This uses the 6% rate in effect when Kodiak signed. The lease is measured at the commencement date, with the incremental borrowing rate on that date.

The lease liability is measured at the commencement date, at the present value of the lease payments not yet paid. With the implicit rate not readily determinable, Kodiak uses its incremental borrowing rate on January 1, Year 2, 7%. Payments are made at the start of each year, so \$100,000 × 4.387211 = \$438,721. The right-of-use asset is \$438,721 plus the \$4,000 of initial direct costs, or \$442,721.

</MultipleChoice>

---

## Premiums and Warranties {/* #premiums-and-warranties */}

Product warranties and premium offers create estimated liabilities that are accrued much like loss contingencies. The obligation arises from a past event (the sale), a future cost is probable, and the amount can be reasonably estimated from experience.

### Warranties {/* #warranties */}

Revenue recognition (ASC 606) sorts warranties into two kinds. An **assurance-type warranty** promises only that the product works as intended, so its expected cost is accrued as an expense at the time of sale. A **service-type warranty** is sold separately or provides a service beyond that assurance. It is a separate performance obligation, so part of the price is deferred and recognized as revenue over the coverage period. The [Revenue Recognition](../special-topics-and-transactions/revenue-recognition.md) chapter lists the indicators that separate the two.

```drawing
# Does it come with the product, or is it something more?
text: Two kinds of warranty. An assurance-type warranty comes with the product and only promises that it works, so its cost is an expense at the sale. A service-type warranty is bought separately or gives more than that, so it brings revenue over the years that it covers.
slide: far/7.5/warranty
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

</MultipleChoice>

#### Changes in Warranty Estimates {/* #changes-in-warranty-estimates */}

A warranty accrual is an estimate, and claims experience soon shows whether it was right. When claims on earlier sales turn out to need more or less than the liability still on the books, the company adjusts the liability. The adjustment is a change in accounting estimate: it goes into warranty expense in the period of the change, and earlier statements are not restated, because the original accrual was the best estimate the information then allowed.

The warranty rollforward in the notes shows the adjustment on its own line, as a change in estimate for preexisting warranties, separate from accruals for warranties issued during the period. That lets a reader tell the cost of new sales from revisions of old estimates.

Bear Co.'s warranty liability at January 1, Year 2, is \$50,000, all for Year 1 sales. It accrues \$70,000 for Year 2 sales and pays \$65,000 of claims during Year 2: \$40,000 on Year 1 sales and \$25,000 on Year 2 sales. At year-end, claims data shows that Year 1 sales will need \$18,000 more, not the \$10,000 left in the liability, so Bear adds \$8,000. Year 2 warranty expense is \$78,000 (\$70,000 + \$8,000), and the rollforward reads:

| Warranty liability | Amount |
|---|---:|
| Balance, January 1, Year 2 | \$50,000 |
| Accruals for warranties issued in Year 2 | 70,000 |
| Change in estimate for preexisting warranties | 8,000 |
| Claims paid | (65,000) |
| Balance, December 31, Year 2 | \$63,000 |

The ending balance is the \$18,000 still expected on Year 1 sales plus the \$45,000 still expected on Year 2 sales (\$70,000 - \$25,000).

<Logos of="ford" />

Ford's note has the same lines. It accrues the expected cost of its warranties and recalls when it sells a vehicle. During 2025, it added about \$6.7 billion for the vehicles that it sold that year and another \$2.3 billion because the ones it had sold before were costing more than it had expected. The amounts are from its [Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/37996/000003799626000015/R134.htm), rounded:

```drawing
# Ford's older vehicles have a line of their own
text: A running total of Ford's warranty liability in 2025, in billions of dollars. It starts at $14.0 billion. Payments take off $5.7 billion, warranties issued in the year add $6.7 billion, higher estimates for older vehicles add $2.3 billion, and other changes take off $0.1 billion. It ends at $17.2 billion.
slide: far/7.5/change/3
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

<MultipleChoice id="MCQ-FAR-00400">

Polar Co. sells space heaters with a two-year assurance-type warranty. Its warranty liability at January 1, Year 2, was \$60,000, all for Year 1 sales. Polar sold 10,000 heaters for \$150 each in Year 2 and expects 3% of them to need repairs at an average cost of \$100 per claim. During Year 2, Polar paid \$50,000 of claims: \$35,000 on Year 1 sales and \$15,000 on Year 2 sales. At December 31, Year 2, claims data shows that the remaining claims on Year 1 sales will cost \$40,000. What amount should Polar report as warranty expense for Year 2?

- \$30,000
  > This is only the accrual for Year 2 sales. The \$15,000 shortfall on Year 1 sales is a change in estimate, recognized in Year 2 rather than by restating Year 1.
- [o] \$45,000
  > The \$30,000 accrual for Year 2 sales plus the \$15,000 increase in the estimate for Year 1 sales, which is a change in estimate recognized in Year 2.
- \$50,000
  > This is the claims paid in Year 2. An assurance-type warranty is expensed when the products are sold, and claims paid reduce the liability.
- \$70,000
  > This adds the whole \$40,000 now expected on Year 1 sales. Only the increase over the \$25,000 already in the liability (\$60,000 - \$35,000) is new expense.

The accrual for Year 2 sales is 10,000 × 3% × \$100 = \$30,000. After paying \$35,000 of claims on Year 1 sales, \$25,000 of the liability remains for them, but \$40,000 is now expected, so Polar increases the liability by \$15,000. The increase is a change in estimate, charged to Year 2 warranty expense: \$30,000 + \$15,000 = \$45,000. The ending liability is \$60,000 + \$45,000 - \$50,000 = \$55,000, which is the \$40,000 expected on Year 1 sales plus the \$15,000 left on Year 2 sales.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00401">

Kodiak Corp.'s warranty liability at January 1, Year 2, was \$90,000. During Year 2, Kodiak sold 5,000 e-bikes with assurance-type warranties and accrued \$30,000 of expected claims for them, and it paid \$70,000 of claims. At December 31, Year 2, Kodiak increased its estimate of claims still to come on e-bikes sold before Year 2 by \$12,000. In the tabular reconciliation of its warranty liability for Year 2, what amounts should Kodiak present as accruals for warranties issued during the period and as changes in estimates for preexisting warranties, respectively?

- \$12,000; \$30,000
  > This swaps the two lines. The \$30,000 accrued for Year 2 sales is for warranties issued during the period, and the \$12,000 revision is for warranties issued earlier.
- \$30,000; \$0
  > This leaves out the revision, as if it waited until the claims are paid. Kodiak recognized the \$12,000 increase in Year 2, so it appears in the reconciliation.
- [o] \$30,000; \$12,000
  > Accruals for warranties issued during Year 2 are the \$30,000 for Year 2 sales. The \$12,000 increase for earlier sales is shown separately as a change in estimate.
- \$42,000; \$0
  > This folds the revision into the accruals for new warranties. The reconciliation shows changes in estimates for preexisting warranties on their own line.

The rollforward of the warranty liability presents the beginning balance, accruals for warranties issued during the period, changes in estimates for preexisting warranties, payments, and the ending balance. Kodiak's reads \$90,000 + \$30,000 + \$12,000 - \$70,000 = \$62,000. Showing the \$12,000 separately tells readers that part of Year 2's \$42,000 of warranty expense revises earlier estimates rather than covering new sales.

</MultipleChoice>

#### Service-Type Coverage Included in the Price {/* #service-type-coverage-included-in-the-price */}

A warranty does not have to be sold separately to be a service-type warranty. When a product's price includes coverage beyond assuring that the product works as specified, such as scheduled maintenance or protection against accidental damage, that extra coverage is a separate performance obligation even though the customer pays nothing extra for it. The company allocates the transaction price between the product and the service in proportion to their standalone selling prices, recognizes the product's share as revenue when control of the product transfers, and recognizes the service's share over the coverage period. Any assurance coverage is still accrued as a cost at the sale. If a warranty mixes the two kinds of coverage and the company cannot reasonably account for them separately, it accounts for the whole warranty as one performance obligation, deferring part of the price for it.

Panda Industries sells a generator for \$9,600, including a one-year assurance warranty and two years of scheduled maintenance. Sold separately, the generator with its assurance warranty would sell for \$9,000 and the maintenance plan for \$1,000. Panda allocates \$9,600 × 9,000/10,000 = \$8,640 to the generator and \$960 to the maintenance, which it recognizes as \$480 of revenue in each of the next two years:

```journal
At the sale
Dr. Cash[a] 9,600
    Cr. Sales revenue[r] 8,640
    Cr. Unearned service revenue[l] 960
```

```drawing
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

A warranty that only assures a product works is accrued as a cost at the sale, and coverage beyond that is a separate performance obligation that takes part of the price. When a warranty includes both and the company cannot reasonably account for them separately, ASC 606 treats both together as one performance obligation, so Grizzly defers part of each scooter's price and recognizes it over the three years.

</MultipleChoice>

### Premium Offers {/* #premium-offers */}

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
# Some of the toys are still owed
text: A bar of the $24,000 of premium expense in Year 1. The 8,000 toys already sent cost $16,000. The 4,000 toys still expected to be redeemed cost $8,000, which is the liability at December 31.
slide: far/7.5/gifts/2
stack max=24000 Premium expense in Year 1: $24,000
- gray 16000 $16,000 ;; 8,000 toys already sent
- green 8000 $8,000 ;; 4,000 toys still owed
```

This cost-accrual approach is the traditional way to account for premiums, and older questions use it. Under ASC 606, a promise of free goods that a company's own customers earn by buying from it is often a **material right** instead: part of the sale price is deferred as a contract liability and recognized as revenue when the premiums are redeemed, as shown in [Customer Options and Gift Cards](../special-topics-and-transactions/revenue-recognition.md#customer-options-and-gift-cards). Follow the method the question describes.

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00405">

During Year 1, Panda Industries sold 240,000 cans of soup and offered a mug, which costs Panda \$3, for every 4 labels returned. Panda estimates that 50% of the labels will be redeemed, and it accrues the expected cost of premiums in the period of sale. During Year 1, Panda bought 20,000 mugs and sent 18,000 of them to customers, who returned 72,000 labels. What amounts should Panda report as premiums inventory and as estimated premium liability, respectively, in its December 31, Year 1, balance sheet?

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

</MultipleChoice>

#### Cash Rebates {/* #cash-rebates */}

A mail-in rebate looks like a premium offer, but what the customer gets back is cash, and that changes the accounting. A cash rebate refunds part of the price, so under ASC 606 it is variable consideration: it reduces revenue rather than creating an expense. At the sale, the company estimates the rebates it expects to pay, using an expected value or the most likely amount, recognizes revenue net of them, and records a **refund liability**. Rebates paid reduce the liability. At each reporting date the company updates its estimate, and a change adjusts revenue, not expense.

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

</MultipleChoice>

---

## Reviewing Supporting Documentation {/* #reviewing-supporting-documentation */}

Contingencies arrive as documents, not as labeled facts. A lawyer's letter never says "accrue \$400,000"; it says a loss is probable and gives a range. Board minutes mention a guarantee in passing, and a supply contract hides a take-or-pay clause in its fine print. The Analysis task asks you to read the documents and decide. Work each item the same way:

1. **Find the condition and its date.** What happened, and when? A condition that existed at the balance sheet date can be accrued even if the evidence arrives later; a condition that arose after year-end cannot.
2. **Classify it.** Is it a loss contingency, a gain contingency, a guarantee, a commitment, an estimate such as a warranty, or a general business risk that is not a contingency at all?
3. **Read the likelihood in the source's own words.** Lawyers and engineers use the ASC 450 terms (probable, reasonably possible, remote) or close equivalents. "We are unable to predict the outcome" does not mean probable, and it does not mean remote either.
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

</MultipleChoice>

---

## Exercise: Grizzly Inc. {/* #exercise-grizzly-inc */}

{/* #EX-FAR-00001 */}

Grizzly Inc. is a calendar-year private company that makes e-bikes and scooters. Its 2026 financial statements will be available to be issued on March 12, 2027, and Honeycomb & Hollow LLP is its auditor. A staff accountant drafted the year-end entries for contingencies and commitments and the commitments and contingencies note. You are the controller reviewing them. Pretax income in the draft is \$4,000,000.

### Supporting Documents {/* #supporting-documents */}

1. **Lawyer's response letter.** Burrow & Briar LLP, Grizzly's outside counsel, replied directly to the auditor, with an effective date of March 5, 2027:
   - *Hollis v. Grizzly Inc.* The plaintiff was injured on June 14, 2026, when the folding latch on a Grizzly scooter failed, and sued in September 2026 for \$2,000,000. Counsel: "An unfavorable outcome is probable. We estimate the loss at \$400,000 to \$1,000,000, and no amount within that range is a better estimate than any other."
   - *Kodiak Cycle Works v. Grizzly Inc.* Filed in November 2026, alleging that Grizzly's motor mount infringes a patent, and seeking \$1,500,000. Counsel: "An unfavorable outcome is reasonably possible but not probable. If the outcome is unfavorable, we estimate the loss at \$300,000 to \$900,000."
   - Counsel states that management's list of pending and threatened litigation is complete and confirms its understanding about unasserted claims.
2. **Board minutes, December 15, 2026.** Management reported that tariffs on imported frames may rise in 2027, and the board "directed the controller to record a reserve of \$500,000 for future tariff costs." The board also approved a \$3,000,000 contract with Ursa Automation for a new assembly line, to be installed in 2027. Grizzly signed the contract on December 20 and paid a \$200,000 deposit, recorded as construction in progress.
3. **Supply contract.** Under a 2025 contract with Sun Bear Battery Co., Grizzly must buy at least 20,000 battery packs a year from 2026 through 2029 at \$90 a pack, and must pay for any shortfall. Sun Bear financed a production line dedicated to Grizzly's packs on the strength of the contract. Grizzly bought 20,000 packs in 2026, its production plans call for more than 20,000 a year, and comparable packs cost \$95 at December 31, 2026.
4. **Loan guarantee.** On July 1, 2026, Grizzly guaranteed a \$2,000,000 bank loan of Cub Cycles LLC, an independent dealer that Grizzly does not own, for the loan's three-year term ending June 30, 2029. Cub Cycles paid Grizzly an arm's-length fee of \$60,000. Cub Cycles is current on its payments, Grizzly's credit review rates a default as remote and the expected credit loss as immaterial, and Grizzly can recover from Cub Cycles anything it pays.
5. **Warranty claims data.** Every e-bike carries a two-year assurance-type warranty. Claims over the past three years have run at 4% of units sold, at an average of \$250 per claim, and 2026 claims show no change. Grizzly sold 12,000 e-bikes in 2026. The warranty liability was \$80,000 on January 1, 2026, and Grizzly paid \$95,000 of claims in 2026 (\$55,000 on 2025 sales and \$40,000 on 2026 sales).
6. **Environmental notice.** On January 18, 2027, the state Department of Environmental Quality named Grizzly a responsible party for solvent contamination of groundwater at its former Riverside plant, which Grizzly operated from 2005 to 2019. An engineering firm estimates remediation at \$600,000 to \$900,000 over 2027 to 2029, with \$750,000 as the most likely cost.
7. **Insurance policy.** Grizzly's product liability policy with Den Mutual Insurance Co. covers bodily injury and property damage caused by its products, with a \$250,000 deductible per occurrence and a \$5,000,000 limit. It excludes patent and other intellectual property claims and pollution. On February 2, 2027, Den Mutual accepted coverage of the Hollis claim in writing.
8. **Gain contingency.** Grizzly sued Spectacled Frame Co. over defective frames delivered in 2025. On December 8, 2026, a jury awarded Grizzly \$500,000. Spectacled appealed on January 6, 2027, and Burrow & Briar believes the award is likely to be upheld.

### Draft Accrual List {/* #draft-accrual-list */}

The staff accountant's year-end list shows each item, its entry, and what the draft commitments and contingencies note says about it:

| Item | Draft entry | Draft note |
|---|---|---|
| Hollis suit | Litigation loss and liability, \$250,000 (the deductible, since the insurer accepted the claim) | Describes the suit and the \$250,000 accrual |
| Kodiak patent suit | None | Reasonably possible loss of \$300,000 to \$900,000 |
| Tariffs | Tariff expense and "reserve for tariffs," \$500,000 | Describes the reserve |
| Assembly line | None | Remaining commitment of \$2,800,000 |
| Battery contract | None | Total minimum purchases of \$7,200,000 through 2029 |
| Guarantee | \$60,000 fee credited to other income | Omitted, because default is remote |
| Warranties | Claims paid of \$95,000 expensed; liability left at \$80,000 | "Warranty costs are expensed as claims are paid" |
| Environmental | None, because the notice came after year-end | Subsequent event, cost \$600,000 to \$900,000 |
| Jury award | Litigation receivable and gain, \$500,000 | Award included in other income |

Before reading the solution, decide for each document whether Grizzly should accrue, disclose only, or do neither, compute any amount, and write the entry. Then compare your answers with the draft.

### Solution {/* #solution */}

**1. Hollis suit and the insurance policy (documents 1 and 7): accrue \$400,000, recognize a \$150,000 recovery, and report both.** The accident happened in June 2026, so the condition existed at year-end. Counsel calls the loss probable and gives a range with no best estimate, so Grizzly accrues the minimum, \$400,000, and discloses a reasonably possible additional loss of up to \$600,000. The insurer's written acceptance makes a recovery probable. The recovery is limited to the loss recognized less the deductible: \$400,000 - \$250,000 = \$150,000. The draft netted the two and accrued only the \$250,000 deductible. Pretax income was right, but liabilities and assets were each understated by \$150,000, and the note said nothing about the range. The correcting entry:

```journal
Dec 31, 2026
Dr. Insurance receivable[a] 150,000
    Cr. Litigation liability[l] 150,000
```

After the correction, Grizzly reports a \$400,000 liability and a separate \$150,000 receivable, and its litigation loss, net of the recovery, is \$250,000.

**2. Kodiak patent suit (document 1): disclose only. Right as drafted.** A reasonably possible loss is disclosed with its range and not accrued. The insurance policy excludes patent claims, so no recovery is mentioned.

**3. Tariff reserve (document 2): neither.** Higher tariffs next year are a general business risk. No condition existed at year-end that obligates Grizzly to anyone, so nothing is accrued or disclosed, whatever the board directs. The draft's entry is reversed:

```journal
Dec 31, 2026
Dr. Reserve for tariffs[l] 500,000
    Cr. Tariff expense[x] 500,000
```

If the board wants the risk visible, it can appropriate \$500,000 of retained earnings within equity.

**4. Assembly line (document 2): disclose only. Right as drafted.** A signed contract to acquire plant is an unexecuted commitment. The \$200,000 deposit is already recorded as an asset, so the note discloses the remaining \$2,800,000 (\$3,000,000 - \$200,000).

**5. Battery contract (document 3): disclose only.** The contract is noncancelable, supports the supplier's financing of a dedicated line, and has three years left, so it is an unconditional purchase obligation that must be disclosed. There is no loss to record: the \$95 market price is above the \$90 contract price, and Grizzly will use every pack. The draft's \$7,200,000 counts all four years, including 2026, which is complete. The fixed and determinable portion at December 31, 2026, is \$1,800,000 (20,000 × \$90) for each of 2027, 2028, and 2029, or \$5,400,000 in total, and the note must also give 2026 purchases of \$1,800,000.

**6. Loan guarantee (document 4): recognize a \$50,000 liability and disclose.** A guarantee of an unrelated company's loan is in the scope of ASC 460, so Grizzly recognizes the \$60,000 arm's-length fee as a guarantee liability at inception and reduces it as it is released from risk. Six of the 36 months have passed, so \$10,000 (\$60,000 × 6/36) is earned in 2026 and \$50,000 remains. A remote chance of default does not excuse the disclosure; it is exactly the case the remote-guarantee rule covers. The draft took the whole fee into income:

```journal
Dec 31, 2026
Dr. Other income[r] 50,000
    Cr. Guarantee liability[l] 50,000
```

**7. Warranties (document 5): accrue.** The warranty cost belongs to the year of sale. Expected claims on 2026 sales are 12,000 × 4% × \$250 = \$120,000. The claims paid (\$95,000) should have been charged against the liability, not to expense:

| Warranty liability | Amount |
|---|---:|
| Balance, January 1, 2026 | \$80,000 |
| Accrual for 2026 sales | 120,000 |
| Claims paid | (95,000) |
| **Balance, December 31, 2026** | **\$105,000** |

As a check, the ending balance is the \$25,000 still expected on 2025 sales (\$80,000 - \$55,000) plus the \$80,000 still expected on 2026 sales (\$120,000 - \$40,000). The draft shows \$95,000 of expense and an \$80,000 liability, so both are \$25,000 short:

```journal
Dec 31, 2026
Dr. Warranty expense[x] 25,000
    Cr. Warranty liability[l] 25,000
```

**8. Environmental notice (document 6): accrue \$750,000.** The notice arrived in January, but the contamination happened while Grizzly ran the plant, years before the balance sheet date. The notice is evidence, received before the statements are available to be issued, about a condition that existed at year-end, so it is used in the 2026 statements. Being named a responsible party for a site it operated makes an unfavorable outcome probable, and the engineers' most likely cost is a best estimate, so Grizzly accrues \$750,000 rather than the \$600,000 minimum. The amount is not discounted, because the timing is not fixed. The note adds a reasonably possible additional cost of up to \$150,000 (\$900,000 - \$750,000). The insurance policy's pollution exclusion rules out a recovery.

```journal
Dec 31, 2026
Dr. Environmental remediation expense[x] 750,000
    Cr. Environmental remediation liability[l] 750,000
```

```drawing
# The notice is new, but the contamination is not
text: A timeline, not to scale. Grizzly ran the plant from 2005 to 2019. Its year ends on December 31, 2026. The notice comes on January 18, 2027, and the statements are available to be issued on March 12, 2027. The notice arrives before that day, about something that happened years before the year-end, so the loss belongs in 2026.
slide: far/7.7/ollinger
timeline pad=0 0..12
- span green 0.3..3.6 The plant: 2005 to 2019
- 5.2 w=380 December 31, 2026 ;; The year ends
- 7.8 w=380 January 18, 2027 ;; The notice arrives
- 10.5 w=420 March 12, 2027 ;; The statements are // available to be issued
```

**9. Jury award (document 8): disclose only.** A verdict under appeal is not realized, however confident counsel is. The draft's receivable and gain are reversed, and the note describes the award without implying that it will be collected:

```journal
Dec 31, 2026
Dr. Gain on litigation[g] 500,000
    Cr. Litigation receivable[a] 500,000
```

<MultipleChoice id="MCQ-FAR-00410">

At December 31, Year 1, Polar Co.'s counsel advised that a loss on a product liability suit was probable and estimated it at \$300,000 to \$700,000, with no amount in that range a better estimate than any other. Before year-end, Polar's insurer accepted coverage of the claim in writing above a \$100,000 deductible. Polar's draft financial statements record a litigation loss and a litigation liability of \$100,000, and nothing else, for the suit. Compared with correct accounting, what is the effect of the draft's treatment on Polar's total liabilities and pretax income, respectively?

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

Pretax income falls from \$4,000,000 to \$3,175,000. The accrued liabilities on the list rise from \$830,000 (litigation \$250,000, tariffs \$500,000, warranties \$80,000) to \$1,305,000 (litigation \$400,000, environmental \$750,000, warranties \$105,000, guarantee \$50,000). Two of the errors offset in income and one did not touch income at all, which is why a review of the documents, item by item, finds what a glance at the bottom line would miss.

The corrected note:

> **Note 14: Commitments and Contingencies**
>
> *Litigation.* The Company is a defendant in *Hollis v. Grizzly Inc.*, a product liability suit arising from a June 2026 scooter accident, which seeks \$2,000,000. Based on the advice of counsel, the Company believes a loss is probable and estimates it at \$400,000 to \$1,000,000, with no amount in that range a better estimate than any other. The Company has accrued \$400,000, and it is reasonably possible that the loss will exceed the accrual by up to \$600,000. The Company's insurer has accepted coverage of the claim above a \$250,000 deductible, and the Company has recorded a receivable of \$150,000 for the expected recovery, presented separately from the liability.
>
> The Company is also a defendant in a patent infringement suit brought by Kodiak Cycle Works, which seeks \$1,500,000. Counsel believes an unfavorable outcome is reasonably possible, with a possible loss of \$300,000 to \$900,000. No amount has been accrued.
>
> *Environmental matter.* In January 2027, the state Department of Environmental Quality named the Company a responsible party for groundwater contamination at a plant the Company operated from 2005 to 2019. The Company has accrued \$750,000, its best estimate of remediation costs, which it expects to incur from 2027 through 2029. The accrual is not discounted. It is reasonably possible that costs will exceed the accrual by up to \$150,000.
>
> *Guarantee.* In July 2026, the Company guaranteed a \$2,000,000 bank loan of Cub Cycles LLC, an independent dealer, through June 30, 2029, and would be required to pay if Cub Cycles defaults. The maximum potential amount of future payments is \$2,000,000, and the Company would have a claim against Cub Cycles for any amount paid. Cub Cycles is current on the loan. The carrying amount of the guarantee liability is \$50,000.
>
> *Product warranties.* The Company warrants its products for two years and accrues the estimated cost of warranty claims when products are sold. The warranty liability was \$80,000 at the beginning of 2026; accruals for warranties issued were \$120,000 and claims paid were \$95,000, leaving \$105,000 at December 31, 2026.
>
> *Purchase obligations.* The Company has an agreement with Sun Bear Battery Co., which financed a production line dedicated to the Company's battery packs, to buy at least 20,000 packs a year at \$90 a pack through 2029, or to pay for any shortfall. The fixed and determinable portion of the obligation is \$1,800,000 for each of 2027, 2028, and 2029, \$5,400,000 in total. Purchases under the agreement were \$1,800,000 in 2026.
>
> *Capital commitment.* In December 2026, the Company contracted for a new assembly line to be installed in 2027. The remaining commitment is \$2,800,000.
>
> *Gain contingency.* In December 2026, a jury awarded the Company \$500,000 in its suit against Spectacled Frame Co. over defective frames. The defendant has appealed. No amount will be recognized until the matter is resolved.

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

</MultipleChoice>

---

## Summary {/* #summary */}

The rules for loss and gain contingencies and guarantees, which the exercise also applies, are summarized in [Contingencies](./contingencies-and-commitments.md#summary).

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

On January 1, Year 2, Kodiak Corp. signed a noncancelable contract with Polar Co., which used the contract to obtain financing for a plant built to supply Kodiak. Kodiak must buy at least 5,000 units a year for eight years, Year 2 through Year 9, at a fixed price of \$20 a unit plus an energy surcharge that changes each year with a published index; the surcharge is \$3 a unit in Year 2. Kodiak bought 6,000 units in Year 2. What total amount should Kodiak disclose as the fixed and determinable portion of the obligation at December 31, Year 2?

- \$500,000
  > This covers only the next five years. The note gives the amount for each of those years and also the total, which includes all seven remaining years.
- [o] \$700,000
  > Seven years remain, Year 3 through Year 9, each with a fixed minimum of 5,000 units at \$20.
- \$800,000
  > This includes Year 2, which Kodiak has already fulfilled. The disclosure covers the obligation remaining at the balance sheet date.
- \$805,000
  > This includes the surcharge at its current \$3. The surcharge moves with an index, so it is a variable component, described in the note but not part of the fixed and determinable amount.

The contract is noncancelable, was negotiated as part of the supplier's financing, and has more than one year left, so it is an unconditional purchase obligation that Kodiak discloses but does not record. The fixed and determinable portion is 7 × 5,000 × \$20 = \$700,000 in total, \$100,000 for each of the next five years. Kodiak also describes the variable surcharge and discloses its Year 2 purchases under the contract.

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

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00416">

During Year 1, Panda Industries sold 100,000 boxes of cereal for \$4 each. Each box carries a \$1 mail-in cash rebate, and Panda expects 20% of buyers to claim it; Panda paid 12,000 rebates during Year 1. Panda also offers a bowl, which costs it \$2, for every 5 box tops returned, expects 50% of box tops to be returned, and accrues the expected cost of premiums in the period of sale. What amounts should Panda report as net sales revenue and as premium expense for Year 1, respectively?

- [o] \$380,000; \$20,000
  > The expected rebates, 20,000 at \$1, reduce revenue, and the expected 10,000 bowls cost \$2 each.
- \$380,000; \$100,000
  > This charges \$2 for every box top expected back. It takes 5 box tops to earn a bowl, so 50,000 box tops earn 10,000 bowls.
- \$388,000; \$20,000
  > This deducts only the 12,000 rebates paid. All rebates expected on Year 1 sales reduce Year 1 revenue, and the unpaid ones are a refund liability.
- \$400,000; \$40,000
  > This treats the rebates as premium expense. A cash rebate refunds part of the price, so it reduces revenue rather than adding to expense.

A cash rebate is variable consideration: revenue is \$400,000 - (100,000 × 20% × \$1) = \$380,000, and the \$8,000 of rebates still expected is a refund liability. The bowls are a premium offer accounted for by accruing their cost: 100,000 × 50% ÷ 5 = 10,000 bowls, at \$2 each, \$20,000 of premium expense.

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
