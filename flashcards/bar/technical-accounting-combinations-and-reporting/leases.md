---
chapter: bar-leases
---

## sales-type-criteria
title: Sales-type criteria
section: step-1-the-five-sales-type-criteria

A lessor classifies a lease as sales-type if any one of five criteria is met. What are they?

???

1. **Ownership** transfers by the end of the term.
2. A purchase option is **reasonably certain** to be used.
3. The term is a **major part** of remaining economic life.
4. The present value of payments plus any lessee-guaranteed residual is **substantially all** of fair value.
5. The asset has **no alternative use** to the lessor.

## lease-classification-benchmarks
title: Benchmarks in lease classification
section: step-1-the-five-sales-type-criteria

In classifying a lease, what percentages are common benchmarks for a major part of the economic life and for substantially all of the fair value? Are they bright lines?

???

**75%** of the remaining economic life and **90%** of fair value. They are not bright lines. ASC 842 calls them one reasonable approach.

## direct-financing-test
title: Direct financing test
section: step-2-the-direct-financing-test

A lease meets none of the five sales-type criteria. What two conditions must both be true for the lessor to classify it as a direct financing lease?

???

1. The present value of the lease payments plus any residual guaranteed by the lessee **or an unrelated third party** is substantially all of fair value.
2. It is **probable** that the lessor will collect the payments plus any amount needed to satisfy a residual value guarantee.

If either fails, the lease is operating.

## third-party-guarantee-classification
title: Lease with an insured residual
section: step-2-the-direct-financing-test

A lease's payments have a present value of 70% of fair value. An unrelated insurer's residual guarantee brings that to 96%. No other sales-type criterion is met, and collection is probable. How does the lessor classify the lease?

???

**Direct financing.** A third party's guarantee counts in the direct financing test (96%) but not in the sales-type present value test (70%).

## variable-payments-selling-loss
title: Variable payments and a selling loss
section: step-3-otherwise-operating

A lease has variable payments that do not depend on an index or rate. Classifying it as sales-type would produce a selling loss at commencement. How does the lessor classify it?

???

As an **operating lease**. The same rule applies if classifying it as direct financing would produce the loss.

## sublease-classification
title: Classifying a sublease
section: subleases

When an intermediate lessor classifies a sublease, which asset's remaining economic life and fair value does it use in the tests?

???

The **underlying asset**, not its own right-of-use asset. A sublease for all of the remaining head lease can still be an operating lease, because it may cover only a small part of the underlying asset's remaining life.

## sublease-head-lease-balances
title: Head lease balances after a sublease
section: subleases

An intermediate lessor is not released from its head lease. What happens to its head lease right-of-use asset and lease liability if the sublease is operating, and if it is sales-type or direct financing?

???

| Sublease | ROU asset | Liability |
| --- | --- | --- |
| Operating | Kept | Kept |
| Sales-type or direct financing | Derecognized | Kept |

The liability stays either way, because the original landlord is still owed.

## net-investment-components
title: Net investment in a lease
section: sales-type-leases

What two parts make up a lessor's net investment in a sales-type lease?

???

1. **Lease receivable:** the present value of the lease payments, including any residual value guaranteed by the lessee or a third party.
2. **Unguaranteed residual asset:** the present value of the part of the expected residual that no one guarantees.

Both are discounted at the **rate implicit in the lease**.

## lessor-payment-entry
title: Lessor's first payment entry
section: example-bear-co-sales-type-lease

A lessor's net investment in a sales-type lease is \$100,000 at an implicit rate of 6%. The first annual payment of \$24,000 arrives at the end of Year 1. Record it.

???

Interest is \$100,000 × 6% = \$6,000, and the rest reduces the net investment to \$82,000:

```journal
Dr. Cash[a] 24,000
Cr. Interest Income[r] 6,000
Cr. Net Investment in Lease[a] 18,000
```

## sales-type-commencement-entry
title: Sales-type lease with unguaranteed residual
section: variation-an-unguaranteed-residual

In a sales-type lease, a dealer's lease receivable is \$80,000, the unguaranteed residual asset \$10,000 (present value), the machine's fair value \$90,000, and its carrying amount \$65,000. Record commencement.

???

Leave the unguaranteed residual out of both revenue and cost. Cost of goods sold is \$65,000 - \$10,000, and selling profit is \$25,000:

```journal
Dr. Lease Receivable[a] 80,000
Dr. Unguaranteed Residual Asset[a] 10,000
Dr. Cost of Goods Sold[x] 55,000
Cr. Sales Revenue[r] 80,000
Cr. Machinery Inventory[a] 65,000
```

## sales-type-doubtful-collection
title: Doubtful collection in a sales-type lease
section: when-collection-is-not-probable

A lease meets a sales-type criterion, but collection of the payments is not probable at commencement. What does the lessor do with the asset, any selling profit, and each payment received?

???

It **keeps the asset** on its books, recognizes **no selling profit**, and records each payment as a **deposit liability**. The lease is still sales-type.

This lasts until collection becomes probable, or the contract ends (or the asset is repossessed) and the payments are nonrefundable.

## direct-financing-profit-or-loss
title: Profit or loss in a direct financing lease
section: direct-financing-leases

How does a lessor treat a selling profit, and how a selling loss, at the commencement of a direct financing lease?

???

- **Selling profit:** deferred in the net investment, so it comes into income over the term through the interest rate.
- **Selling loss:** recognized **at commencement**.

In a sales-type lease, both are recognized at commencement.

## payment-at-commencement-interest
title: Interest with payments in advance
section: direct-financing-leases

A lessor's net investment is \$100,000 before any payments. Annual payments of \$20,000 are due at the **start** of each year, and the implicit rate is 5%. What is Year 1 interest income?

???

**\$4,000:** (\$100,000 - \$20,000) × 5%. The first payment arrives at commencement and is all reduction of the net investment, so interest accrues only on the \$80,000 that remains.

## operating-lease-lessor-accounting
title: Lessor's operating lease accounting
section: operating-leases

In an operating lease, what does the lessor do with the underlying asset, and how does it recognize lease income?

???

It **keeps the asset** on its balance sheet and keeps **depreciating** it. Lease income is recognized on a **straight-line basis** over the term, even if the payments are uneven.

## operating-doubtful-collection
title: Doubtful collection in an operating lease
section: operating-leases

In an operating lease, collection of the payments is not probable. How much lease income may the lessor recognize to date?

???

The **lesser of** the straight-line amount and the **lease payments collected**. Only a sales-type lease with doubtful collection uses a deposit liability.

## operating-lease-income-computation
title: Lessor's income with sales-based rent
section: variable-lease-payments-for-a-lessor

A store is leased for 3 years under an operating lease at \$40,000, \$50,000, and \$60,000, plus 5% of the tenant's annual sales above \$500,000. Year 1 sales are \$700,000. What is the lessor's Year 1 lease income?

???

**\$60,000.** The straight-line fixed rent is \$150,000 ÷ 3 = \$50,000, and the variable rent is 5% × \$200,000 = \$10,000.

Rent based on sales is income in the period of the sales. It is never estimated and spread over the term.

## lessor-initial-direct-costs
title: Lessor's initial direct costs
section: comparing-the-three-lessor-classifications

How does a lessor treat initial direct costs, such as commissions, in each of its three kinds of lease?

???

- **Sales-type:** expensed at commencement if fair value differs from carrying amount; otherwise included in the net investment.
- **Direct financing:** included in the net investment.
- **Operating:** deferred and expensed over the lease term.

## leaseback-no-sale-situations
title: Leasebacks that are not sales
section: sale-and-leaseback-transactions

In what two common situations does the transfer in a sale and leaseback **not** qualify as a sale?

???

1. The leaseback is a **finance lease** for the seller-lessee.
2. The seller-lessee has an **option to repurchase** the asset, unless the exercise price is fair value at the time of exercise **and** substantially similar assets are readily available in the market.

In both, the buyer has not obtained control.

## leaseback-gain-at-fair-value
title: Gain on a sale and leaseback
section: when-the-transfer-is-a-sale

A company sells a building (carrying amount \$500,000) at its \$650,000 fair value and leases it back under an operating lease. The transfer qualifies as a sale. How much gain does the seller-lessee recognize at the date of sale?

???

**The full \$150,000.** It also derecognizes the building and records a right-of-use asset and a lease liability for the leaseback, like any other lease.

## leaseback-price-above-fair-value
title: Leaseback price above fair value
section: off-market-terms

Kodiak Co. sells a building (carrying amount \$500,000, fair value \$650,000) for \$700,000 and leases it back. The transfer is a sale. Record the sale.

???

The \$50,000 above fair value is **additional financing** from the buyer-lessor, not gain:

```journal
Dr. Cash[a] 700,000
Cr. Building[a] 500,000
Cr. Gain on Sale of Building[g] 150,000
Cr. Financial Liability[l] 50,000
```

## leaseback-price-below-fair-value
title: Leaseback price below fair value
section: off-market-terms

Panda Industries sells equipment (carrying amount \$300,000, fair value \$400,000) for \$380,000 in a sale and leaseback that qualifies as a sale. What gain does it recognize, and what happens to the shortfall?

???

**A \$100,000 gain**, based on fair value. The \$20,000 shortfall is a **prepayment of rent**, added to the right-of-use asset.

## failed-sale-seller-lessee
title: Failed sale and leaseback
section: when-the-transfer-is-not-a-sale

The transfer in a sale and leaseback does not qualify as a sale. How does the seller-lessee account for the building, the cash it receives, and its later "lease" payments?

???

It keeps the building on its books and keeps depreciating it. The cash is a **financial liability**, and the payments are split between **interest expense and repayment** of the liability, like payments on a loan.

## failed-sale-buyer-lessor
title: Buyer-lessor in a failed sale
section: the-buyer-lessors-side

In a sale and leaseback, the transfer is not a sale, but the buyer-lessor holds legal title to the asset. What does the buyer-lessor record for the cash it paid?

???

A **receivable** from the seller-lessee, not the asset, even though it holds title. Its later receipts are split between interest income and collection of the receivable.

## allocating-lease-components
title: Allocating contract consideration
section: interpreting-a-lease-agreement-lessee

A contract costs \$100,000 a year for a machine and its maintenance. Their standalone prices are \$90,000 for the machine and \$30,000 for maintenance. If the lessee separates components, how much is the annual lease payment?

???

**\$75,000:** \$100,000 × 90,000 ÷ 120,000, on a relative standalone price basis. The other \$25,000 is a nonlease component.

By class of asset, a lessee may elect to treat a lease and its related services as a single lease component.

## lease-term-with-options
title: Lease term with options
section: interpreting-a-lease-agreement-lessee

A lease has a 5-year noncancelable period, then a 3-year renewal option the lessee is reasonably certain to exercise, then a 2-year renewal option it is not reasonably certain to exercise. What is the lease term?

???

**8 years.** Add only the option periods the lessee is reasonably certain to use.

Periods covered by an option to **terminate** are included if the lessee is reasonably certain **not** to exercise it.

## reasonably-certain-evidence
title: Evidence for reasonably certain
section: judging-whether-an-option-is-reasonably-certain

On what does the judgment that a lessee is reasonably certain to exercise a lease option rest?

???

On **economic incentives**, not on management's stated intentions or past practice alone. Examples are renewal rent well below market, significant leasehold improvements, high relocation costs, or an asset essential to operations.

An option at market rent gives no incentive by itself.

## residual-guarantee-lessee-vs-lessor
title: Residual guarantee, lessee vs. lessor
section: residual-value-guarantees-lessee-versus-lessor

A lessee guarantees a residual value of \$40,000, and both parties expect the asset to be worth \$28,000 at the end of the lease. What residual amount goes into the lessor's receivable, and what into the lessee's liability, before discounting?

???

**Lessor: \$40,000**, the full guaranteed amount. **Lessee: \$12,000**, the shortfall it is probable to owe.

For the present value test in classification, both count the full \$40,000.
