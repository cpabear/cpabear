---
uid: bar-leases
description: "Lessor accounting for sales-type, direct financing, and operating leases, and sale-leasebacks. Free BAR chapter with practice questions."
---

# Leases

<Picture name="sale-leaseback-building" />

FAR covers ASC 842 from the lessee's side: right-of-use assets, lease liabilities, and the split between finance and operating leases (see the FAR [Lease Accounting](../../far/special-topics-and-transactions/lease-accounting.md) chapter, which this chapter builds on). BAR turns the lease around and looks at it from the **lessor's** side, and it adds two kinds of judgment: accounting for a **sale and leaseback** and reading a **lease agreement** to decide how the lessee should account for it. The 2027 BAR blueprint (Area II, Group I) asks you to identify the lessor classification criteria, calculate lessor balances and lease income and prepare the lessor's entries, prepare the seller-lessee's entries in a sale and leaseback, and interpret an agreement to prepare the lessee's entries. This chapter takes those tasks in that order.

---

## How a Lessor Classifies a Lease {/* #how-a-lessor-classifies-a-lease */}

A lessee has two lease categories; a lessor has three: **sales-type**, **direct financing**, and **operating**. The classification decides whether the lessor keeps the asset on its books or replaces it with a receivable, and whether it recognizes any profit at the start.

### Step 1: The Five Sales-Type Criteria {/* #step-1-the-five-sales-type-criteria */}

The lessor first applies the same five criteria a lessee uses. If **any one** is met, the lease is a **sales-type lease**, because the lessee has effectively bought the asset.

| Criterion | Test |
| --- | --- |
| **Ownership transfer** | Title transfers to the lessee by the end of the lease term |
| **Purchase option** | The lessee has an option to buy the asset that it is reasonably certain to exercise |
| **Lease term** | The lease term is a major part (75% or more is a common benchmark) of the asset's remaining economic life |
| **Present value** | The present value of the lease payments plus any residual value guaranteed by the **lessee** is substantially all (90% or more is a common benchmark) of the asset's fair value |
| **Specialized asset** | The asset is so specialized that it has no alternative use to the lessor at the end of the term |

Many textbooks remember these as **OWNES**: Ownership, Written purchase option, Ninety percent, Economic life, Specialized.

The 75% and 90% figures are not bright lines. ASC 842 calls them one reasonable approach to judging a major part and substantially all, so a company that uses them applies them as its own policy.

<MultipleChoice id="MCQ-BAR-00731">

Bear Co. leases equipment to Polar Inc. The lease does not transfer ownership of the equipment, and the equipment is not specialized. Which of the following facts, by itself, would make the lease a sales-type lease for Bear?

- [o] A purchase option Polar is reasonably certain to exercise
  > A purchase option that the lessee is reasonably certain to exercise is one of the five sales-type criteria, so it alone makes the lease sales-type.
- A residual value guarantee from an insurer unrelated to Bear
  > A third party's guarantee does not count in the sales-type present value test. It counts only in the direct financing test, which applies when no sales-type criterion is met.
- A lease term of 60% of the equipment's remaining economic life
  > The lease-term criterion requires a major part of the remaining economic life, with 75% or more as a common benchmark. A 60% term does not meet it.
- Probable collection of the payments and any guaranteed residual
  > Probable collection is a condition of the direct financing test, not one of the five sales-type criteria.

A lessor first applies the same five criteria a lessee uses: ownership transfer, a purchase option the lessee is reasonably certain to exercise, a lease term that is a major part of the remaining economic life, a present value of the payments plus any residual guaranteed by the lessee that is substantially all of fair value, and a specialized asset. Meeting any one makes the lease sales-type. The purchase option is the only fact here that is one of the five; an insurer's guarantee and probable collection matter only in the direct financing test.

</MultipleChoice>

### Step 2: The Direct Financing Test {/* #step-2-the-direct-financing-test */}

<Picture name="guarantee-from-outside" />

If none of the five is met, the lease is a **direct financing lease** if **both** of these are true:

1. The present value of the lease payments plus any residual value guaranteed by the lessee **or any third party unrelated to the lessor** is substantially all of the asset's fair value.
2. It is **probable** that the lessor will collect the lease payments plus any amount needed to satisfy a residual value guarantee.

The difference from Step 1 is the third-party guarantee. A residual value guarantee from an insurance company, for example, counts in the direct financing test but not in the sales-type test. So a lease that fails the 90% test in Step 1 can still be a direct financing lease when a third party guarantees the residual.

For example, Kodiak Corp. leases a truck to Panda Industries for 5 of its 10 years of economic life. The truck's fair value is \$100,000, the rent is \$20,000 at the end of each year, and the rate implicit in the lease is 6%. Somebody guarantees that the truck will still be worth \$10,000 at the end, and collection is probable. No other criterion is met.

| | At the end | Present value at 6% | Share of fair value |
| --- | ---: | ---: | ---: |
| Rent | \$20,000 a year | \$84,247 | 84% |
| Guarantee | \$10,000 | 7,473 | 7% |
| **Together** | | **\$91,720** | **92%** |

The rent alone falls short of 90%, so everything depends on who guarantees the \$10,000:

- **Panda, the lessee.** The guarantee counts in Step 1, which reaches 92%, so the lease is sales-type.
- **An unrelated insurance company.** Step 1 stops at 84%, and Step 2 reaches 92%, so the lease is direct financing.
- **Nobody.** Both steps stop at 84%, so the lease is operating.

The reason is who carries the risk. When Panda pays nearly the whole value of the truck, it has in effect bought it. When an insurer covers the end, Panda has not bought the truck, but Kodiak still gets nearly all of its money back, as a lender would. And if collecting from Panda or the insurer were in real doubt, the second lease would be operating too, even at 92%.

<MultipleChoice id="MCQ-BAR-00732">

Grizzly Inc. leases equipment to Panda Industries. The lease meets none of the five sales-type criteria. Which of the following is required for Grizzly to classify the lease as a direct financing lease?

- The lease term is at least 75% of the equipment's economic life
  > A lease term that long would meet the lease-term criterion and make the lease sales-type. The direct financing test does not look at the lease term.
- The residual value is guaranteed by the lessee rather than a third party
  > The direct financing test counts a residual guaranteed by the lessee or by any third party unrelated to the lessor. A guarantee from the lessee is not required.
- The equipment's fair value equals its carrying amount
  > Under the former lease standard, a direct financing lease could not produce a dealer's profit. Under ASC 842, a direct financing lease can have a selling profit, which is deferred into the net investment.
- [o] Collection of the payments and any guaranteed residual is probable
  > The direct financing test has two parts: the payments plus any residual guaranteed by the lessee or an unrelated third party are substantially all of fair value, and collection is probable.

When none of the five sales-type criteria is met, the lessor classifies the lease as direct financing if both of two conditions hold: the present value of the lease payments plus any residual value guaranteed by the lessee or an unrelated third party is substantially all of the asset's fair value, and it is probable that the lessor will collect the payments plus any amount needed to satisfy a residual value guarantee. If either condition fails, the lease is an operating lease.

</MultipleChoice>

### Step 3: Otherwise, Operating {/* #step-3-otherwise-operating */}

A lease that is neither sales-type nor direct financing is an **operating lease**. One more rule applies here: if a lease has variable payments that do not depend on an index or rate, and classifying it as sales-type or direct financing would produce a selling loss at commencement, the lessor classifies it as an operating lease.

Suppose Grizzly Inc. leases a truck for 8 of its 10 years, a major part of its life, and most of the rent is a charge for each mile. The truck's carrying amount is \$100,000. The small fixed rent is worth \$60,000 today, and the truck should be worth \$15,000 in present value when it comes back. The charges per mile are not lease payments, so a sales-type lease would show \$60,000 + \$15,000 - \$100,000 = a \$25,000 loss on the first day of a lease that Grizzly expects to make money on. The lease is therefore operating: the truck stays on Grizzly's books, and the charges per mile are income as the miles are driven.

```mermaid
%% FIG-BAR-00155
graph TD
    A["Lease contract,<br/>lessor's view"] --> B{"Any of the five<br/>sales-type criteria met?"}
    B -->|Yes| C["Sales-type lease"]
    B -->|No| D{"PV of payments and lessee<br/>or third-party guarantee<br/>at least 90% of FV, and<br/>collection probable?"}
    D -->|"Both met"| E["Direct financing lease"]
    D -->|"Either not met"| F["Operating lease"]
    style C fill:#c2e2ff,stroke:#333
    style E fill:#b4efbf,stroke:#333
    style F fill:#fef925,stroke:#333
```

Because both parties apply the same five criteria, a lease that is a finance lease to the lessee is usually a sales-type lease to the lessor. The answers can differ when the two use different discount rates (a lessee often uses its incremental borrowing rate) or different estimates.

<MultipleChoice id="MCQ-BAR-00733">

Bear Co. is the lessor in four equipment leases. None transfers ownership, includes a purchase option, or involves a specialized asset, and in each, collection of the lease payments and of any guaranteed residual is probable. Present values are at the rate implicit in each lease, as a percentage of the equipment's fair value:

| Lease | Lease term as a share of economic life | PV of lease payments | PV of residual value guarantee |
|---|---:|---:|---|
| Lease 1 | 90% | 70% | None |
| Lease 2 | 40% | 75% | None |
| Lease 3 | 40% | 75% | 20%, guaranteed by the lessee |
| Lease 4 | 40% | 75% | 20%, guaranteed by an unrelated insurer |

Which lease should Bear classify as a direct financing lease?

- Lease 1
  > A lease term of 90% of the economic life is a major part of it, so the lease-term criterion is met and the lease is sales-type, whatever its present value.
- Lease 2
  > The payments are only 75% of fair value and no one guarantees a residual, so neither the sales-type present value test nor the direct financing test is met. It is an operating lease.
- Lease 3
  > A residual guaranteed by the lessee counts in the sales-type present value test: 75% + 20% = 95%, substantially all of fair value. The lease is sales-type.
- [o] Lease 4
  > The insurer's guarantee does not count in the sales-type present value test (75%), but it does count in the direct financing test (95%), and collection is probable.

A lessor first applies the five sales-type criteria, in which the present value test counts only the lease payments and any residual guaranteed by the lessee. If none is met, the lease is direct financing when the payments plus any residual guaranteed by the lessee or an unrelated third party are substantially all of fair value and collection is probable. Lease 1 meets the lease-term test and Lease 3 the present value test, so both are sales-type. Lease 4 fails every sales-type test but passes the direct financing test through the insurer's guarantee. Lease 2 passes neither test and is an operating lease.

```drawing
id: FIG-BAR-01402
# The insurer's 20% counts only in the second test
text: A table. Lease 1, Sales-type tests: 90% of its life; So it is: Sales-type. Lease 2, Sales-type tests: 75% of value; Direct financing test: 75%; So it is: Operating. Lease 3, Sales-type tests: 95% of value; So it is: Sales-type. Lease 4, Sales-type tests: 75% of value; Direct financing test: 95%; So it is: Direct financing.
table | Sales-type tests | Direct financing test | So it is
- Lease 1 | 90% of its life | | Sales-type
- Lease 2 | 75% of value | 75% | Operating
- Lease 3 | 95% of value | | Sales-type
- Lease 4 | 75% of value | __95%__ | Direct financing
[phone]
table Lease | First test | Second | Type
- 1 | 90% of life | | Sales
- 2 | 75% | 75% | Operating
- 3 | 95% | | Sales
- 4 | 75% | __95%__ | Direct
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00734">

Kodiak Corp. leases nonspecialized equipment with a fair value of \$500,000 and a 10-year economic life to Panda Industries for five years at \$110,000 a year, paid at year-end. The lease has no transfer of ownership, purchase option, or residual value guarantee, and collection is probable. Both companies treat 90% of fair value as substantially all. The implicit rate is 8%, which Panda cannot readily determine, and Panda's incremental borrowing rate is 6%. Present value factors for an ordinary annuity of \$1 for five periods are:

| Rate | Factor |
|---|---:|
| 6% | 4.212364 |
| 8% | 3.992710 |

How should Panda and Kodiak classify the lease, respectively?

- [o] Finance lease; operating lease
  > At Panda's 6% rate, the payments are worth \$463,360, 93% of fair value, so Panda has a finance lease. At Kodiak's 8% implicit rate, they are worth \$439,198, 88%, which meets neither the sales-type nor the direct financing test.
- Finance lease; direct financing lease
  > With no residual value guarantee, the direct financing test uses the same \$439,198, 88% of fair value, at Kodiak's implicit rate. A third party's guarantee would be needed to lift it to substantially all.
- Finance lease; sales-type lease
  > This assumes the lessor's classification mirrors the lessee's. Kodiak applies the criteria at its own 8% implicit rate, at which the payments are only 88% of fair value.
- Operating lease; operating lease
  > This has Panda discount at the 8% implicit rate. A lessee uses the implicit rate only when it is readily determinable; otherwise it uses its incremental borrowing rate, which here gives 93% of fair value.

Both parties apply the same five criteria, but each discounts at its own rate. Panda cannot readily determine the implicit rate, so it uses its 6% incremental borrowing rate: \$110,000 × 4.212364 = \$463,360, or 93% of the \$500,000 fair value, which is substantially all, so Panda has a finance lease. Kodiak uses the 8% implicit rate: \$110,000 × 3.992710 = \$439,198, or 88%. The lease term is only half the economic life and no other criterion is met, so the lease is not sales-type for Kodiak, and with no residual value guarantee, the direct financing test gives the same 88%. Kodiak has an operating lease.

```drawing
id: FIG-BAR-01403
# The lower rate puts the same payments over the line
text: Bars to compare. Panda, at its own 6%: $463,360 (93% of fair value: a finance lease) and 90%. Kodiak, at the implicit 8%: $439,198 (88% of fair value: an operating lease).
stack max=500000 Panda, at its own 6%
- green 463360 $463,360 ;; 93% of fair value: a finance lease
- (mark) 450000 90%
stack max=500000 Kodiak, at the implicit 8%
- gray 439198 $439,198 ;; 88% of fair value: an operating lease
- (mark) 450000
```

</MultipleChoice>

### Subleases {/* #subleases */}

<Picture name="sublease" />

A lessee that leases the asset on to someone else becomes an **intermediate lessor**: the original lease (the head lease) continues, and the new lease is a **sublease**. Unless the original lessor releases it from the head lease, the intermediate lessor keeps accounting for the head lease as a lessee and accounts for the sublease separately, as a lessor.

The classification point is easy to miss. The intermediate lessor classifies the sublease by reference to the **underlying asset**, not to its right-of-use asset. The five criteria and the direct financing test compare the sublease with the asset's remaining economic life and fair value. Measured against the right-of-use asset, almost any sublease for the rest of the head lease would look like a sale of it.

Suppose Bear Co. leases a warehouse with a 40-year economic life for 10 years and, at the start of Year 3, subleases it to Panda Industries for the remaining 8 years. The sublease covers all of Bear's remaining right of use, but only 8 / 38 = 21% of the warehouse's remaining economic life, and its payments are worth far less than the warehouse's fair value, so it is an operating lease for Bear. The classification decides what happens to Bear's balances from the head lease:

| Sublease classification | Right-of-use asset from the head lease | Lease liability from the head lease | Sublease |
| --- | --- | --- | --- |
| Operating | Kept | Kept | Sublease income recognized straight-line |
| Sales-type or direct financing | Derecognized | Kept | Net investment in the sublease recognized |

Either way, the lease liability stays, because Bear still owes its landlord.

```drawing
id: FIG-BAR-01527
# The same 8 years are a lot, or a little
text: The sublease lasts 8 years. That is 100% of the 8 years left on Bear Co.'s own lease, but only 21% of the 38 years left in the warehouse, which is what the classification compares it with.
slide: bar/11.11/middle/2
stack max=8 Out of the 8 years left on Bear Co.'s lease
- dark 8 8 years: 100%
stack max=38 Out of the 38 years left in the warehouse
- green 8 8 years: 21%
- (hatch) 30
```

In an operating sublease, Bear reports the cost of the head lease and the income from the sublease separately. If its own lease costs \$90,000 a year and Panda pays \$95,000, Bear comes out \$5,000 ahead each year. If the best rent it can get is \$70,000, it falls \$20,000 behind, and a sublease that brings in less than the head lease costs is a sign that the right-of-use asset may be impaired, so Bear tests it.

Now suppose Bear leases a truck with 6 years of economic life left for 5 years and at once subleases it to Panda Industries for the same 5 years. The sublease covers 5 / 6 = 83% of the truck's remaining life, a major part of it, so it is a sales-type lease. Bear's right-of-use asset is \$42,000, and the net investment in the sublease is \$46,000:

```journal
Commencement of the sublease
Dr. Net Investment in Sublease[a] 46,000
Cr. Right-of-Use Asset[a] 42,000
Cr. Gain on Sublease[g] 4,000
```

The entry does not touch the lease liability. From then on, Bear earns interest on the net investment and keeps recognizing interest on what it owes its own lessor.

<MultipleChoice id="MCQ-BAR-00735">

On January 1, Year 1, Grizzly Inc. leases a nonspecialized machine with a 12-year economic life for six years. On January 1, Year 3, it subleases the machine to Panda Industries for the remaining four years, with no transfer of ownership, purchase option, or residual value guarantee. The present value of the sublease payments is 30% of the machine's fair value and 96% of Grizzly's right-of-use asset. How should Grizzly classify the sublease?

- Sales-type, because it runs for the rest of the head lease
  > This compares the sublease with the head lease. A sublease is classified by reference to the machine, and four years is only 40% of the machine's remaining ten-year economic life.
- Sales-type, because it recovers nearly all of the right-of-use asset
  > This applies the present value test to the right-of-use asset. The test compares the sublease payments with the fair value of the machine itself, and 30% is far from substantially all.
- Operating, because a sublease cannot be a sales-type lease
  > A sublease can be sales-type or direct financing when, judged against the underlying asset, it meets the tests. This one is operating because it meets none of them.
- [o] Operating, because it is judged against the machine itself
  > Measured against the machine, the sublease covers 40% of its remaining economic life and 30% of its fair value, so it meets no sales-type criterion and fails the direct financing test.

An intermediate lessor classifies a sublease by reference to the underlying asset, not its right-of-use asset. Four years is 4 ÷ 10 = 40% of the machine's remaining economic life, and the payments are worth 30% of its fair value, so no sales-type criterion is met, and with no residual value guarantee the direct financing test fails too. The sublease is an operating lease: Grizzly keeps its right-of-use asset and lease liability from the head lease and recognizes sublease income straight-line.

```drawing
id: FIG-BAR-01404
# Small beside the machine, large beside Grizzly's right to it
text: Bars to compare. Against the machine: 30% of fair value (operating) and 90%. Against the right-of-use asset: 96%: not the test.
stack max=100 Against the machine
- green 30 30% of fair value ;; Operating
- (mark) 90 90%
stack max=100 Against the right-of-use asset
- gray 96 96%: not the test
- (mark) 90
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00736">

On January 1, Year 1, Bear Co. leases equipment with a 10-year economic life from Polar Inc. for eight years, as a finance lease. On January 1, Year 2, Bear subleases it to Sloth Security for the remaining seven years, and Polar does not release Bear from its obligations. How should Bear account for its head-lease balances when the sublease begins?

- [o] Derecognize the right-of-use asset, record a net investment, and keep the lease liability
  > Seven of nine remaining years is 78% of the equipment's remaining economic life, so the sublease is sales-type. Bear replaces the right-of-use asset with a net investment in the sublease but still owes Polar.
- Derecognize the right-of-use asset and the lease liability, and record a net investment
  > This treats the sublease as ending Bear's own lease. Polar has not released Bear, so Bear still owes the head-lease payments and keeps the lease liability.
- Keep the right-of-use asset and the lease liability, and record sublease income straight-line
  > This is the accounting for an operating sublease. Seven of the nine remaining years is a major part of the equipment's remaining economic life, so the sublease is sales-type.
- Keep the right-of-use asset and the lease liability, and record a net investment
  > This counts the same right of use twice. The right of use Bear has passed to Sloth is now represented by the net investment, so the right-of-use asset is derecognized.

The sublease is classified by reference to the equipment: seven years is 7 ÷ 9 = 78% of its remaining economic life, a major part of it, so the sublease is a sales-type lease. When a sublease is sales-type or direct financing, the intermediate lessor derecognizes the right-of-use asset from the head lease and recognizes a net investment in the sublease. Because Polar has not released Bear, Bear keeps accounting for its lease liability as before.

```drawing
id: FIG-BAR-01405
# Bear still owes Polar, whatever the sublease is
text: A table. Right-of-use asset, Sales-type sublease: Taken off; Operating sublease: Kept. Net investment in the sublease, Sales-type sublease: Put on; Operating sublease: None. Lease liability to Polar, Sales-type sublease: Kept; Operating sublease: Kept.
table Bear's books | Sales-type sublease | Operating sublease
- Right-of-use asset | __Taken off__ | Kept
- Net investment in the sublease | __Put on__ | None
- Lease liability to Polar | Kept | Kept
[phone]
table Sublease | Sales-type | Operating
- Right-of-use asset | __Taken off__ | Kept
- Net investment | __Put on__ | None
- Liability to Polar | Kept | Kept
```

</MultipleChoice>

---

## Sales-Type Leases {/* #sales-type-leases */}

<Picture name="sale-in-disguise" />

A sales-type lease is treated much like a sale on credit. At commencement, the lessor **derecognizes** the asset, records a **net investment in the lease**, and recognizes any **selling profit or loss**.

The net investment has two parts:

- The **lease receivable**: the present value, at the rate implicit in the lease, of the lease payments, including any residual value guaranteed by the lessee or a third party.
- The **unguaranteed residual asset**: the present value of the part of the expected residual value that no one guarantees.

The selling profit is revenue minus cost of goods sold, where:

- **Revenue** is the fair value of the asset (or, if lower, the lease receivable plus any lease payments received before commencement).
- **Cost of goods sold** is the asset's carrying amount minus the unguaranteed residual asset. The unguaranteed residual is excluded from both revenue and cost because the lessor has not sold that part of the asset; it will get it back.

**Initial direct costs**, such as commissions, are expensed at commencement if the fair value differs from the carrying amount (that is, if there is a selling profit or loss). If fair value equals carrying amount, they are deferred and included in the net investment.

<MultipleChoice id="MCQ-BAR-00737">

On January 1, Year 1, Panda Industries, a manufacturer, leases a machine to Polar Inc. for four years in a sales-type lease. The machine cost Panda \$120,000 and has a fair value of \$162,367. Polar pays \$40,000 at the end of each year and guarantees a residual value of \$20,000; Panda expects \$30,000. Present value factors for four periods at the 6% implicit rate are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.792094 |
| Present value of an ordinary annuity of \$1 | 3.465106 |

What amount should Panda report as sales revenue from the lease at commencement?

- \$138,604
  > This leaves out the residual that Polar guarantees. A residual guaranteed by the lessee is part of the lease receivable, so its present value is included in revenue.
- \$146,525
  > This includes the unguaranteed \$10,000 instead of the guaranteed \$20,000. The guaranteed part belongs in the lease receivable; the unguaranteed part is left out of revenue because Panda will get it back.
- [o] \$154,446
  > The lease receivable: the payments (\$40,000 × 3.465106 = \$138,604) plus the guaranteed residual (\$20,000 × 0.792094 = \$15,842). It is lower than fair value, so it is the revenue.
- \$162,367
  > This is fair value, which includes the \$10,000 of expected residual value that no one guarantees. Revenue is the lease receivable when it is lower than fair value, so the unguaranteed residual is excluded.

The lease receivable is the present value of the lease payments, including the residual value guaranteed by the lessee: \$138,604 + \$15,842 = \$154,446. The unguaranteed residual asset is the present value of the remaining \$10,000 of expected residual value, \$10,000 × 0.792094 = \$7,921, so the net investment is \$162,367, equal to fair value. Revenue is fair value or, if lower, the lease receivable, so it is \$154,446. Cost of goods sold is \$120,000 - \$7,921 = \$112,079, and the selling profit is \$42,367, which equals fair value less cost.

```drawing
id: FIG-BAR-01406
# Only the guaranteed part of the residual counts as sold
text: A bar. Fair value: $162,367: $138,604 (payments) and $15,842 (guaranteed). Revenue is $154,446. The last $7,921 is the residual that no one guarantees.
stack max=162367 Fair value: $162,367
- gray 138604 $138,604 ;; Payments
- green 15842 $15,842 ;; Guaranteed
- (hatch) 7921
small Revenue is $154,446. The last $7,921 is the residual that no one guarantees.
```

</MultipleChoice>

### Example: Bear Co. Sales-Type Lease {/* #example-bear-co-sales-type-lease */}

<Picture name="factory-machine" />

Bear Co. manufactures a machine at a cost of \$72,000 and leases it to Polar Inc. on January 1. The machine's fair value is \$86,590, the lease term is 5 years (equal to its economic life), payments of \$20,000 are due at the end of each year, the rate implicit in the lease is 5%, and the expected residual value is zero.

Because the lease term equals the economic life, the lease-term criterion is met and the lease is sales-type. The lease receivable is the present value of the payments:

$$
\$20{,}000 \times \frac{1 - (1.05)^{-5}}{0.05} = \$20{,}000 \times 4.32948 = \$86{,}590
$$

With no unguaranteed residual, revenue is \$86,590, cost of goods sold is \$72,000, and the selling profit is \$14,590.

```journal
Jan 1
Dr. Net Investment in Lease[a] 86,590
Cr. Machinery Inventory[a] 72,000
Cr. Selling Profit on Lease[r] 14,590
```

Afterward, the lessor earns **interest income** on the net investment using the effective interest method. Each payment covers the interest and reduces the net investment by the rest:

```journal
Dec 31, Year 1
Dr. Cash[a] 20,000
Cr. Interest Income[r] 4,330
Cr. Net Investment in Lease[a] 15,670
```

| Year | Beginning net investment | Interest (5%) | Payment | Reduction | Ending net investment |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | \$86,590 | \$4,330 | \$20,000 | \$15,670 | \$70,920 |
| 2 | \$70,920 | \$3,546 | \$20,000 | \$16,454 | \$54,466 |
| 3 | \$54,466 | \$2,723 | \$20,000 | \$17,277 | \$37,189 |
| 4 | \$37,189 | \$1,859 | \$20,000 | \$18,141 | \$19,048 |
| 5 | \$19,048 | \$952 | \$20,000 | \$19,048 | \$0 |
| **Total** | | **\$13,410** | **\$100,000** | | |

Total interest income (\$13,410) is the total cash collected (\$100,000) minus the initial net investment (\$86,590). Over the lease, Bear Co. earns \$14,590 of selling profit plus \$13,410 of interest.

```drawing
id: FIG-BAR-00156
# Bear profits on day one and again as time passes
text: The $100,000 that Polar pays over five years, in three parts: $72,000 is the cost of the machine, $14,590 is the selling profit on the first day, and $13,410 is interest over the five years.
stack max=100000 Polar's five payments: $100,000
- gray 72000 $72,000 ;; Cost of // the machine
- dark 14590 $14,590 ;; Profit // on day one
- green 13410 $13,410 ;; Interest
```

<MultipleChoice id="MCQ-BAR-00738">

On January 1, Year 1, Kodiak Corp., a manufacturer, leases a machine to Panda Industries for its entire five-year economic life. The machine cost Kodiak \$150,000, and its fair value and the present value of the lease payments are each \$200,000. No residual value is expected. Kodiak pays a \$6,000 sales commission to arrange the lease. What amount should Kodiak report as its net investment in the lease at commencement?

- \$156,000
  > This is the direct financing treatment, with the profit deferred and the commission included in the net investment. A lease term equal to the economic life makes this a sales-type lease.
- \$194,000
  > This nets the commission against the receivable. The commission is Kodiak's cost, not a reduction of what Panda owes; with a selling profit, it is expensed at commencement.
- [o] \$200,000
  > The lease receivable, the present value of the payments, with no unguaranteed residual. Because fair value differs from carrying amount, the commission is expensed rather than added.
- \$206,000
  > This adds the commission to the net investment. Initial direct costs are deferred only when fair value equals carrying amount; here there is a selling profit, so the \$6,000 is expensed at commencement.

The lease term equals the machine's economic life, so the lease is sales-type. Kodiak derecognizes the machine and records a net investment equal to the lease receivable, \$200,000. Revenue is \$200,000 and cost of goods sold \$150,000, for a \$50,000 selling profit, and because fair value differs from carrying amount, the \$6,000 commission is expensed at commencement:

```journal
Jan 1, Year 1
Dr. Net Investment in Lease[a] 200,000
Cr. Machinery Inventory[a] 150,000
Cr. Selling Profit on Lease[r] 50,000
```

```journal
Jan 1, Year 1
Dr. Commission Expense[x] 6,000
Cr. Cash[a] 6,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00739">

On January 1, Year 1, Grizzly Inc. leases equipment to Sloth Security under a sales-type lease. The equipment cost Grizzly \$160,000, and Grizzly's net investment in the lease at commencement is \$200,000. Sloth pays \$47,479 at the end of each year for five years, the rate implicit in the lease is 6%, and the expected residual value is zero. What amount should Grizzly report as interest income from the lease for Year 2?

- \$7,479
  > This spreads the total interest of \$37,395 (\$237,395 of payments less the \$200,000 net investment) evenly over five years. Interest income follows the effective interest method, so it is higher in the early years.
- \$7,615
  > This applies 6% to the net investment at the end of Year 2 (\$126,913). Year 2 interest is earned on the balance at the start of the year, before the Year 2 payment.
- [o] \$9,871
  > The Year 1 payment covers \$12,000 of interest and reduces the net investment by \$35,479, to \$164,521. Year 2 interest is 6% of that balance.
- \$12,000
  > This is Year 1 interest, 6% of the original \$200,000. The Year 1 payment reduced the net investment, so Year 2 interest is earned on a smaller balance.

After commencement, the lessor earns interest on the net investment with the effective interest method. Year 1 interest is \$200,000 × 6% = \$12,000, so the \$47,479 payment reduces the net investment by \$35,479, to \$164,521. Year 2 interest is \$164,521 × 6% = \$9,871, and the Year 2 payment reduces the balance by another \$37,608. The \$160,000 cost affected only the selling profit recognized at commencement.

```drawing
id: FIG-BAR-01407
# Each payment leaves less to earn interest on
text: Columns. Year 1: $12,000. Year 2: $9,871. Year 3: $7,615. Year 4: $5,223. Year 5: $2,688. Interest at 6% on the net investment at the start of each year.
columns h=360 $
- gray Year 1 | 12000
- green Year 2 | 9871
- gray Year 3 | 7615
- gray Year 4 | 5223
- gray Year 5 | 2688
small Interest at 6% on the net investment at the start of each year
```

</MultipleChoice>

### Variation: An Unguaranteed Residual {/* #variation-an-unguaranteed-residual */}

<Picture name="machine-comes-back" />

Now suppose the machine has a 7-year economic life and a fair value of \$94,425, and Bear Co. expects it to be worth \$10,000 when Polar returns it after the 5-year lease. No one guarantees that \$10,000. The payments and the 5% implicit rate are unchanged. The lease term is only 71% of the economic life, but the present value of the payments (\$86,590) is 92% of fair value, so the lease is still sales-type.

| Item | Calculation | Amount |
| --- | --- | ---: |
| Lease receivable | \$20,000 × 4.32948 | \$86,590 |
| Unguaranteed residual asset | \$10,000 × 0.78353 | \$7,835 |
| **Net investment in the lease** | | **\$94,425** |
| Revenue | The lease receivable (lower than fair value) | \$86,590 |
| Cost of goods sold | \$72,000 carrying amount - \$7,835 | \$64,165 |
| **Selling profit** | | **\$22,425** |

The selling profit equals fair value minus carrying amount (\$94,425 - \$72,000), but the unguaranteed residual is left out of both revenue and cost of goods sold. A manufacturer or dealer usually presents the revenue and cost of goods sold separately:

```journal
Jan 1
Dr. Lease Receivable[a] 86,590
Dr. Unguaranteed Residual Asset[a] 7,835
Dr. Cost of Goods Sold[x] 64,165
Cr. Sales Revenue[r] 86,590
Cr. Machinery Inventory[a] 72,000
```

Interest income then accrues on the whole \$94,425 net investment, so the residual asset grows to \$10,000 by the end of the lease.

```drawing
id: FIG-BAR-00157
# Bear keeps the residual, so it is not sold
text: Two bars. The machine's fair value of $94,425 is $86,590 of revenue and $7,835 for the residual. The machine's cost of $72,000 is $64,165 of cost of goods sold and the same $7,835. The profit is $22,425 either way.
stack max=94425 Fair value: $94,425
- gray 86590 $86,590 ;; Revenue
- green 7835 $7,835 ;; Residual
stack max=94425 Cost: $72,000
- gray 64165 $64,165 ;; Cost of goods sold
- green 7835 $7,835 ;; Residual
```

<MultipleChoice id="MCQ-BAR-00740">

On January 1, Year 1, Grizzly Inc., a dealer, leases equipment to Polar Inc. for four years in a sales-type lease. The equipment cost Grizzly \$140,000 and has a fair value of \$189,097. Polar pays \$50,000 at the end of each year and then returns the equipment, which Grizzly expects to be worth \$20,000, an amount no one guarantees. Present value factors for four periods at the 6% implicit rate are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.792094 |
| Present value of an ordinary annuity of \$1 | 3.465106 |
| Present value of an annuity due of \$1 | 3.673012 |

What amount should Grizzly report as its net investment in the lease at commencement?

- \$173,255
  > This is only the lease receivable, \$50,000 × 3.465106. The net investment also includes the unguaranteed residual asset, the present value of the \$20,000 Grizzly expects to get back.
- [o] \$189,097
  > The lease receivable of \$50,000 × 3.465106 = \$173,255 plus the unguaranteed residual asset of \$20,000 × 0.792094 = \$15,842.
- \$193,255
  > This adds the \$20,000 residual at its undiscounted amount. Grizzly gets the equipment back in four years, so the residual is included at its present value, \$15,842.
- \$200,000
  > This is the undiscounted total of the four payments. The lease receivable is measured at present value, using the rate implicit in the lease.

The net investment in a sales-type lease is the lease receivable (the present value of the lease payments, including any guaranteed residual) plus the unguaranteed residual asset (the present value of the residual that no one guarantees): \$173,255 + \$15,842 = \$189,097. It equals fair value here because the implicit rate is the rate that discounts the payments and the residual to the equipment's fair value. The \$140,000 cost does not affect the net investment, but it sets the selling profit: revenue of \$173,255 less cost of goods sold of \$140,000 - \$15,842 = \$124,158, or \$49,097.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00741">

On January 1, Year 1, Kodiak Corp., a dealer, leases a machine to Panda Industries for five years in a sales-type lease. The machine cost Kodiak \$80,000 and has a fair value of \$109,346. Panda pays \$25,000 at the end of each year and then returns the machine, which Kodiak expects to be worth \$14,000, an amount no one guarantees. Present value factors for five periods at the 8% implicit rate are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.680583 |
| Present value of an ordinary annuity of \$1 | 3.992710 |

What amount should Kodiak report as cost of goods sold for the lease at commencement?

- \$66,000
  > This subtracts the \$14,000 residual at its undiscounted amount. Kodiak gets the machine back in five years, so the residual is excluded at its present value, \$9,528.
- [o] \$70,472
  > The machine's \$80,000 carrying amount less the unguaranteed residual asset of \$14,000 × 0.680583 = \$9,528.
- \$80,000
  > This is the full carrying amount. The part of the machine that Kodiak expects to get back, the unguaranteed residual asset, has not been sold, so it is excluded from cost of goods sold.
- \$99,818
  > This subtracts the residual from the machine's fair value rather than its carrying amount, which makes cost of goods sold equal to revenue. Cost of goods sold starts from what the machine cost Kodiak.

The unguaranteed residual is left out of both revenue and cost of goods sold, because Kodiak has not sold that part of the machine. The unguaranteed residual asset is \$14,000 × 0.680583 = \$9,528, so cost of goods sold is \$80,000 - \$9,528 = \$70,472. Revenue is the lease receivable, \$25,000 × 3.992710 = \$99,818, and the selling profit is \$99,818 - \$70,472 = \$29,346, the same as fair value less carrying amount (\$109,346 - \$80,000).

</MultipleChoice>

### When Collection Is Not Probable {/* #when-collection-is-not-probable */}

<Picture name="worried" />

Collectibility plays no part in the five sales-type criteria. A lease that meets one of them is a sales-type lease even when the lessor doubts it will be paid, but the doubt changes the accounting. If collection of the lease payments (plus any amount needed to satisfy a residual value guarantee) is not probable at commencement, the lessor does **not** derecognize the asset or recognize a selling profit. It keeps the asset on its books and records each payment it receives as a **deposit liability**:

```journal
Dec 31, Year 1
Dr. Cash[a] 20,000
Cr. Deposit Liability[l] 20,000
```

The deposit liability stays until one of two things happens. If collection later becomes probable, the lessor derecognizes the asset and records the net investment and the selling profit or loss as of that date, counting the deposit among the payments it has received. If instead the contract is terminated, or the lessor repossesses the asset with no further obligation to the lessee, and the payments received are nonrefundable, the lessor removes the deposit liability and recognizes it as lease income.

Compare the other two classifications. Doubtful collection keeps a lease from being direct financing at all, because probable collection is part of that test, so the lease is operating. In an operating lease, it limits lease income to the lesser of the straight-line amount and the lease payments collected. Only in a sales-type lease does it lead to a deposit liability, with no income at all until the doubt is resolved.

<MultipleChoice id="MCQ-BAR-00742">

On January 1, Year 1, Grizzly Inc., a dealer, leases equipment with a five-year economic life to Sloth Security for four years at \$40,000 a year, paid at year-end. The equipment cost \$100,000, and its fair value and the present value of the payments at the 6% implicit rate are each \$138,604. Sloth pays on December 31, Year 1, but collection is not probable at commencement or at that date. What total amount of income from the lease should Grizzly recognize in Year 1?

- [o] \$0
  > Collection is not probable, so Grizzly keeps the equipment on its books and records the \$40,000 it received as a deposit liability. It recognizes no selling profit, interest, or lease income yet.
- \$8,316
  > This defers the selling profit but still earns 6% interest on a net investment of \$138,604. When collection is not probable, Grizzly records no net investment, so there is no interest income either.
- \$40,000
  > This applies the operating lease rule, which limits lease income to the lesser of the straight-line amount and the payments collected. The lease term is 80% of the economic life, so the lease is sales-type, and in a sales-type lease the payments received are a deposit liability.
- \$46,920
  > This is the selling profit of \$38,604 plus interest of \$8,316, the accounting when collection is probable. Doubtful collection does not change the classification, but it stops Grizzly from derecognizing the equipment and recognizing income.

The lease term is four of five years, 80% of the economic life, so the lease is sales-type whatever the doubts about collection. Because collection is not probable at commencement, Grizzly does not derecognize the equipment, record a net investment, or recognize the \$38,604 selling profit. The \$40,000 received is recorded as a deposit liability, and it stays there until collection becomes probable or the contract ends with the payments nonrefundable. Year 1 income from the lease is \$0.

</MultipleChoice>

---

## Direct Financing Leases {/* #direct-financing-leases */}

<Picture name="truck-key" />

A direct financing lease is accounted for like a sales-type lease, with one difference: the lessor **does not recognize a selling profit** at commencement. Any profit is deferred and included in the net investment, so it comes into income over the lease term through the interest rate. A selling **loss**, by contrast, is recognized at commencement. Initial direct costs are included in the net investment.

Watch the timing of the payments, in this and any other lease. When payments are due at the start of each year, the first one arrives at commencement and reduces the net investment at once, so the first year's interest is earned only on the balance that remains.

<MultipleChoice id="MCQ-BAR-00743">

Bear Co. leases equipment with a carrying amount of \$185,000 and a fair value of \$200,000 to Polar Inc. A residual value guarantee from an unrelated insurer makes the lease a direct financing lease. How should Bear account for the \$15,000 difference between the equipment's fair value and its carrying amount?

- Recognize it as selling profit at commencement
  > Recognizing the selling profit at commencement is the sales-type treatment. A direct financing lease defers any selling profit.
- Recognize it as lease income evenly over the lease term
  > Even, straight-line lease income is the operating lease pattern. In a direct financing lease, the deferred profit comes into income through the interest rate on the net investment.
- Never recognize it, since the equipment stays on Bear's books
  > The equipment stays on the lessor's books only in an operating lease. In a direct financing lease, Bear derecognizes it and records a net investment in the lease.
- [o] Defer it in the net investment and earn it as interest income
  > The selling profit is not recognized at commencement. It reduces the net investment and comes into income over the lease term through the interest rate.

A direct financing lease is accounted for like a sales-type lease, with one difference: the lessor does not recognize a selling profit at commencement. Bear derecognizes the equipment and records a net investment reduced by the \$15,000 deferred profit. Because the net investment is lower, the interest rate that amortizes it is higher, so the \$15,000 comes into income over the lease term as part of interest income. A selling loss, by contrast, would be recognized at commencement.

</MultipleChoice>

### Example: Bear Co. Direct Financing Lease {/* #example-bear-co-direct-financing-lease */}

Bear Co. buys a delivery truck for \$50,000, its fair value, and leases it to Panda Industries on January 1 for 4 years. The truck's economic life is 8 years. Panda pays \$10,007 at the end of each year and returns the truck at the end of the lease. An insurance company unrelated to Bear Co. guarantees a residual value of \$16,000. The rate implicit in the lease is 4%.

| Test | Result |
| --- | --- |
| Ownership transfer, purchase option, specialized asset | Not met |
| Lease term: 4 / 8 = 50% | Not met |
| Present value of payments: \$10,007 × 3.62990 = \$36,324, or 73% of fair value (the third-party guarantee does not count here) | Not met |
| Direct financing: \$36,324 + PV of the guarantee (\$16,000 × 0.85480 = \$13,677) = \$50,001, or 100% of fair value; collection is probable | **Met** |

The lease is a direct financing lease. Because cost equals fair value, there is no selling profit to defer, and the net investment is \$50,000:

```journal
Jan 1
Dr. Net Investment in Lease[a] 50,000
Cr. Truck[a] 50,000
```

| Year | Beginning net investment | Interest (4%) | Payment | Reduction | Ending net investment |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | \$50,000 | \$2,000 | \$10,007 | \$8,007 | \$41,993 |
| 2 | \$41,993 | \$1,680 | \$10,007 | \$8,327 | \$33,666 |
| 3 | \$33,666 | \$1,347 | \$10,007 | \$8,660 | \$25,006 |
| 4 | \$25,006 | \$1,001 | \$10,007 | \$9,006 | \$16,000 |
| **Total** | | **\$6,028** | **\$40,028** | | |

(Year 4 interest includes a \$1 rounding adjustment.) The Year 1 entry is:

```journal
Dec 31, Year 1
Dr. Cash[a] 10,007
Cr. Interest Income[r] 2,000
Cr. Net Investment in Lease[a] 8,007
```

When the truck comes back at the end of Year 4, Bear Co. reclassifies the remaining net investment to the truck:

```journal
Dec 31, Year 4
Dr. Truck[a] 16,000
Cr. Net Investment in Lease[a] 16,000
```

If the truck were worth less than \$16,000, the insurer would pay Bear Co. the shortfall. Total income over the lease, \$6,028, equals the cash inflows (\$40,028 of payments plus the \$16,000 residual) minus the \$50,000 investment.

<MultipleChoice id="MCQ-BAR-00744">

On January 1, Year 1, Bear Co. buys a truck with a 10-year economic life for \$58,707, its fair value, and leases it to Panda Industries for four years. Panda pays \$14,000 at the beginning of each year, starting at commencement. An unrelated insurer guarantees a residual value of \$8,000. Collection is probable, and Bear treats 90% of fair value as substantially all. Present value factors for four periods at the 5% implicit rate are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.822702 |
| Present value of an ordinary annuity of \$1 | 3.545951 |
| Present value of an annuity due of \$1 | 3.723248 |

What amount should Bear report as interest income from the lease for Year 1?

- \$1,906
  > This leaves the guaranteed residual out of the net investment and earns interest only on the payments (\$52,125 - \$14,000). In a direct financing lease, the receivable includes the present value of the residual the insurer guarantees.
- [o] \$2,235
  > The net investment of \$58,707, less the \$14,000 paid at commencement, times 5%.
- \$2,935
  > This earns interest on the full \$58,707. The first payment arrives on January 1, Year 1, at commencement, so it reduces the net investment before any interest accrues.
- \$14,000
  > This treats the lease as operating, with the payment as lease income. Counting the insurer's guarantee, the payments and residual are all of fair value, so the lease is direct financing, and Bear earns interest instead.

The present value of the payments alone is \$14,000 × 3.723248 = \$52,125, about 89% of fair value, so no sales-type criterion is met (the insurer's guarantee does not count there, and the lease term is 40% of the economic life). Adding the guaranteed residual, \$8,000 × 0.822702 = \$6,582, brings the total to \$58,707, all of fair value, and collection is probable, so the lease is direct financing. With cost equal to fair value, there is no profit to defer, and the net investment is \$58,707. The first payment reduces it to \$44,707 at once, so Year 1 interest is \$44,707 × 5% = \$2,235.

```drawing
id: FIG-BAR-01408
# The first payment comes before any interest
text: A timeline. A period: 5% on $44,707: $2,235 of interest. January 1, Year 1: $58,707, less $14,000 paid that day. December 31, Year 1: The next payment is due a day later.
timeline 0..10
- span green 0..10 5% on $44,707: $2,235 of interest
- 0 w=560 January 1, Year 1 ;; $58,707, less $14,000 paid that day
- 10 w=560 December 31, Year 1 ;; The next payment is due a day later
```

</MultipleChoice>

### Variation: A Profit to Defer {/* #variation-a-profit-to-defer */}

<Picture name="servers" />

Bear's truck cost what it was worth, so there was no profit to defer. When the asset is worth more than its carrying amount, the deferred profit makes the net investment smaller, and the lease earns a higher rate.

Suppose Grizzly Inc. builds two identical server racks and leases one to Panda Industries and one to Koala Inc. on January 1, Year 1. Each rack cost \$87,500, has a fair value of \$100,000, and would last 4 years. Each lease runs for 2 years, with \$50,000 due at the end of each year, and each rack should be worth \$16,000 when it comes back. The rate implicit in both leases is 10%, and collection is probable. The two leases differ in one way: Panda guarantees the \$16,000 itself, and an unrelated insurance company guarantees it for Koala.

The payments are worth \$50,000 × 1.735537 = \$86,777 today, 87% of fair value, and the guarantee is worth \$16,000 × 0.826446 = \$13,223, which brings the total to \$100,000. Panda's own guarantee counts in the sales-type test, so Panda's lease is sales-type, and Grizzly recognizes its \$12,500 profit on the first day. The insurer's guarantee counts only in the direct financing test, so Koala's lease is direct financing. Grizzly defers the \$12,500 by leaving it out of the net investment:

```journal
Jan 1, Year 1 (the lease with Koala)
Dr. Net Investment in Lease[a] 87,500
Cr. Inventory[a] 87,500
```

Grizzly expects the same cash from both customers, but it has only \$87,500 on its books for Koala's lease. So the rate on that lease is the one that makes the cash worth \$87,500, which is 20%: \$50,000 ÷ 1.20 = \$41,667 for Year 1, and \$66,000 (the payment and the \$16,000 rack) ÷ 1.44 = \$45,833 for Year 2. A problem normally gives you this rate.

| Date or year | Panda: interest (10%) | Panda: net investment | Koala: interest (20%) | Koala: net investment |
| --- | ---: | ---: | ---: | ---: |
| January 1, Year 1 | | \$100,000 | | \$87,500 |
| Year 1 | \$10,000 | \$60,000 | \$17,500 | \$55,000 |
| Year 2 | \$6,000 | \$16,000 | \$11,000 | \$16,000 |

Both balances end at the guaranteed \$16,000, and both leases earn \$28,500 in all. Of Koala's interest, \$10,000 and \$6,000 are what the lease would have earned at 10%, and the other \$7,500 and \$5,000 are the \$12,500 of deferred profit coming into income. All of it is reported as interest income.

```drawing
id: FIG-BAR-01528
# The same $28,500, at different times
text: What Grizzly earns on each lease. On Panda's sales-type lease, $12,500 of profit on the first day, then $10,000 of interest in Year 1 and $6,000 in Year 2. On Koala's direct financing lease, nothing on the first day, then $17,500 of interest in Year 1 and $11,000 in Year 2. Each adds up to $28,500.
slide: bar/11.7/compare
stack max=28500 Panda: sales-type
- green 12500 $12,500 ;; Day one
- gray 10000 $10,000 ;; Year 1
- gray 6000 $6,000 ;; Year 2
stack max=28500 Koala: direct financing
- gray 17500 $17,500 ;; Year 1
- gray 11000 $11,000 ;; Year 2
```

---

## Operating Leases {/* #operating-leases */}

<Picture name="landlord-keeps-building" />

In an operating lease, the lessor has not given up the asset in substance, so it **keeps the asset** on its balance sheet, keeps **depreciating** it, and recognizes **lease income on a straight-line basis** over the lease term (even if the payments are uneven). Initial direct costs are deferred and expensed over the lease term. If collection of the payments is not probable, lease income to date is limited to the lesser of the straight-line amount and the lease payments collected.

<MultipleChoice id="MCQ-BAR-00745">

Polar Inc. leases a warehouse to Panda Industries for three years under an operating lease and receives a \$10,000 refundable security deposit. Rent is \$30,000 for Year 1, \$45,000 for Year 2, and \$60,000 for Year 3, due at each year-end. At commencement, collection is not probable, but Panda pays the Year 1 rent on December 31. Polar depreciates the warehouse at \$12,000 a year. What amount should Polar report as lease income for Year 1?

- \$0
  > Doubtful collection does not stop Polar from recognizing income on the payments it actually receives. It limits lease income to the lesser of the straight-line amount and the payments collected; it does not eliminate it.
- [o] \$30,000
  > Because collection is not probable, lease income is the lesser of the \$45,000 straight-line amount and the \$30,000 of lease payments collected.
- \$40,000
  > This adds the security deposit. A refundable deposit is a liability that Polar must repay, not a lease payment.
- \$45,000
  > This is straight-line income, \$135,000 over three years, which would apply if collection were probable. Because it is not, lease income cannot exceed the \$30,000 of payments collected.

In an operating lease, the lessor normally recognizes lease income straight-line over the lease term, here \$135,000 ÷ 3 = \$45,000 a year. When collection of the payments is not probable, lease income is limited to the lesser of that straight-line amount and the lease payments collected, so Polar recognizes \$30,000 for Year 1. The refundable deposit is a liability, and the \$12,000 of depreciation is a separate expense: Polar still keeps and depreciates the warehouse.

```drawing
id: FIG-BAR-01409
# In doubt, income stops at the cash collected
text: Columns. Straight-line, a third of $135,000: $45,000. Collected in Year 1: $30,000.
columns h=340 $
- gray Straight-line, // a third of $135,000 | 45000
- green Collected // in Year 1 | 30000
```

</MultipleChoice>

### Example: Polar Inc. Leases Office Space {/* #example-polar-inc-leases-office-space */}

Polar Inc. owns an office building that cost \$500,000 (approximately its fair value), has a 25-year useful life, and has no salvage value. On January 1, it leases the building to Sloth Security for 5 years at \$45,000 a year, paid at year-end. The lease term is only 20% of the useful life, and the present value of the payments at 6% (\$45,000 × 4.21236 = \$189,556) is only 38% of fair value. No other criterion is met, so this is an operating lease.

Each year, Polar Inc. records rental income and depreciation. Its net margin is \$45,000 - \$20,000 = \$25,000 a year.

```journal
Dec 31, Year 1
Dr. Cash[a] 45,000
Cr. Lease Income[r] 45,000
```

```journal
Dec 31, Year 1
Dr. Depreciation Expense[x] 20,000
Cr. Accumulated Depreciation (Building)[ca] 20,000
```

<MultipleChoice id="MCQ-BAR-00746">

On January 1, Year 1, Polar Inc. leases a building to Sloth Security for five years under an operating lease. Sloth pays nothing for Year 1 and \$50,000 at the end of each of Years 2 through 5, and collection is probable. Polar paid a \$5,000 leasing commission. The building cost \$480,000 and is depreciated straight-line over 30 years with no salvage value. What net amount should Polar report from the lease and building in Year 1 income before income taxes?

- \$19,000
  > This expenses the whole \$5,000 commission in Year 1. In an operating lease, initial direct costs are deferred and expensed over the lease term, \$1,000 a year.
- [o] \$23,000
  > Straight-line lease income of \$40,000 (\$200,000 over five years), less depreciation of \$16,000 and \$1,000 of the commission.
- \$33,000
  > This spreads the payments over only the four years in which Sloth pays (\$50,000 a year). Lease income is recognized straight-line over the whole five-year lease term, including the rent-free year.
- \$39,000
  > This leaves out depreciation. In an operating lease, the lessor keeps the building on its balance sheet and keeps depreciating it, \$16,000 a year.

In an operating lease, the lessor keeps and depreciates the asset and recognizes lease income straight-line over the lease term, even when the payments are uneven. Total payments of 4 × \$50,000 = \$200,000 spread over five years give \$40,000 a year, so Polar recognizes \$40,000 of lease income in Year 1 although it receives no cash, recording a receivable for the accrued rent. Depreciation is \$480,000 ÷ 30 = \$16,000, and the \$5,000 commission is expensed over the five-year term at \$1,000 a year: \$40,000 - \$16,000 - \$1,000 = \$23,000.

```drawing
id: FIG-BAR-01410
# A year without rent still earns income
text: A running total: Level income, $200,000 ÷ 5, $40,000; depreciation, minus $16,000; commission, $5,000 ÷ 5, minus $1,000; Year 1, $23,000.
bridge h=340 $
- (start) Level income, // $200,000 ÷ 5 | 40000
- Depreciation | -16000
- Commission, // $5,000 ÷ 5 | -1000
- (total) Year 1 | 23000
[phone]
table | Amount
- Level income, $200,000 ÷ 5 | $40,000
- Depreciation | (16,000)
- Commission, $5,000 ÷ 5 | (1,000)
- (total) Year 1 | $23,000
```

</MultipleChoice>

### Example: A Rent-Free Year {/* #example-a-rent-free-year */}

Uneven rent is where the straight-line rule matters. On January 1, Year 1, Polar Inc. leases a warehouse to Bear Co. for 10 years. The warehouse cost \$1,200,000, also its fair value, and has 40 years of economic life left and no salvage value. To get Bear to sign, Polar gives it Year 1 free; Bear then pays \$100,000 at the end of each year from Year 2 to Year 10. Polar also pays an agent \$20,000 for finding the tenant. The term is 25% of the remaining life, the present value of the rent at 6% is \$641,669, or 53% of fair value, and no other criterion is met, so the lease is operating.

The fixed rent is 9 × \$100,000 = \$900,000, so lease income is \$900,000 ÷ 10 = \$90,000 a year, the free year included:

```journal
Dec 31, Year 1
Dr. Rent Receivable[a] 90,000
Cr. Lease Income[r] 90,000
```

```journal
Dec 31, Year 2
Dr. Cash[a] 100,000
Cr. Lease Income[r] 90,000
Cr. Rent Receivable[a] 10,000
```

The receivable then falls by \$10,000 a year and reaches zero at the end of Year 10. The agent's fee is an initial direct cost, so Polar defers it and expenses \$2,000 a year. Its Year 1 result is \$90,000 of income less \$30,000 of depreciation and the \$2,000, or \$58,000, in a year when Bear paid nothing.

```drawing
id: FIG-BAR-01529
# The free year is paid back a little at a time
text: Polar Inc.'s rent receivable at the end of each year. It is $90,000 at the end of Year 1, the free year, and falls by $10,000 a year to zero at the end of Year 10.
slide: bar/11.11/free/4
columns h=420 $
- Year 1 | 90000
- 2 | 80000
- 3 | 70000
- 4 | 60000
- 5 | 50000
- 6 | 40000
- 7 | 30000
- 8 | 20000
- 9 | 10000
- 10 | 0
[phone]
table End of | Receivable
- Year 1 | $90,000
- Year 2 | $80,000
- Year 5 | $50,000
- Year 9 | $10,000
- (total) Year 10 | $0
```

Suppose instead that collection was not probable from the start. Polar's lease income to date would then be limited to the cash it had received:

| | Straight-line to date | Cash received to date | Lease income to date |
| --- | ---: | ---: | ---: |
| End of Year 1 | \$90,000 | \$0 | \$0 |
| End of Year 2 | \$180,000 | \$100,000 | \$100,000 |

If collection became probable at the end of Year 2, Polar would recognize the difference, \$180,000 - \$100,000 = \$80,000, as lease income at once. A refundable security deposit is a different matter: because Polar has to give it back, it is a liability for as long as Polar holds it, and never lease income.

### Variable Lease Payments for a Lessor {/* #variable-lease-payments-for-a-lessor */}

<Picture name="rent-by-sales" />

Lessors often take part of the rent as a share of the lessee's sales or a charge for each hour of use. A lessor splits these variable payments the same way a lessee does. Variable payments that depend on an **index or rate**, such as the consumer price index, are lease payments, measured at the index or rate at commencement. Variable payments that depend on the lessee's **performance or usage** are not lease payments: they stay out of the straight-line calculation in an operating lease and out of the net investment in a sales-type or direct financing lease, and the lessor recognizes them as income in the period when the sales or the use that triggers them occurs. (If leaving them out would produce a selling loss in a sales-type or direct financing lease, the lease is operating instead, as [Step 3](#step-3-otherwise-operating) explains.)

Suppose Polar Inc. leases a store to Panda Industries for four years under an operating lease, at \$90,000, \$100,000, \$110,000, and \$120,000 a year, plus 2% of Panda's annual sales above \$1,000,000. Panda's Year 1 sales are \$1,600,000. Polar's Year 1 lease income is the straight-line share of the fixed payments, \$420,000 ÷ 4 = \$105,000, plus the variable rent earned in Year 1, 2% × \$600,000 = \$12,000, for a total of \$117,000. Polar does not estimate Panda's sales for later years and spread them over the term; each year's variable rent is income in that year.

<MultipleChoice id="MCQ-BAR-00747">

Grizzly Inc. leases a crane to Sloth Security for three years under an operating lease. Rent is \$90,000 for Year 1, \$75,000 for Year 2, and \$60,000 for Year 3, plus \$20 for each hour of use, and collection is probable. Sloth uses the crane for 1,500 hours in Year 1 and is expected to use it for 1,800 hours in each of Years 2 and 3. Depreciation is \$40,000 a year. What amount should Grizzly report as lease income for Year 1?

- \$75,000
  > This is the straight-line share of the fixed rent alone (\$225,000 ÷ 3). The \$30,000 of hourly charges for the crane's use in Year 1 is also lease income in Year 1, when the use occurs.
- [o] \$105,000
  > Straight-line fixed rent of \$75,000 (\$225,000 ÷ 3), plus the \$30,000 of hourly charges for the 1,500 hours the crane was used in Year 1.
- \$109,000
  > This adds the expected hourly charges for all three years (5,100 hours × \$20 = \$102,000) to the straight-line calculation. Payments based on usage are not lease payments; they are income when the usage occurs.
- \$120,000
  > This recognizes the fixed rent as it is billed (\$90,000). In an operating lease, fixed rent is recognized straight-line over the lease term, even when the payments decline.

Fixed rent in an operating lease is recognized straight-line: (\$90,000 + \$75,000 + \$60,000) ÷ 3 = \$75,000 a year. The hourly charge depends on usage, not on an index or rate, so it is not a lease payment; it is recognized as income when the crane is used: 1,500 × \$20 = \$30,000. Year 1 lease income is \$105,000. The \$40,000 of depreciation is a separate expense, and the expected usage in later years affects only those years.

</MultipleChoice>

---

## Comparing the Three Lessor Classifications {/* #comparing-the-three-lessor-classifications */}

| Feature | Sales-type | Direct financing | Operating |
| --- | --- | --- | --- |
| When it applies | Any of the five criteria met | None of the five met, but PV with third-party guarantee is substantially all of FV and collection is probable | Neither |
| Underlying asset | Derecognized | Derecognized | Stays on the balance sheet and is depreciated |
| Net investment in the lease | Recognized | Recognized | None |
| Selling profit | Recognized at commencement | Deferred into the interest rate (a loss is recognized at once) | None |
| Income over the term | Interest income | Interest income, including deferred profit | Straight-line lease income, less depreciation |
| Initial direct costs | Expensed if FV differs from carrying amount; otherwise deferred | Included in the net investment | Deferred and expensed over the term |

### Practice: Classify Three Leases {/* #practice-classify-three-leases */}

Bear Co. leases three assets on January 1. None transfers ownership, has a purchase option, or is specialized.

| Asset | Facts | Classification |
| --- | --- | --- |
| Forklift | 6-year lease of a forklift with a 6-year economic life | Sales-type (lease term is the whole economic life) |
| Delivery van | 4-year lease, 10-year life; PV of payments is 73% of FV; a third party guarantees a residual that brings the PV to 98% of FV; collection probable | Direct financing |
| Office furniture | 3-year lease, 15-year life; PV of payments is 36% of FV; no guarantee | Operating |

```drawing
id: FIG-BAR-00158
# An outsider's promise lifts the van over 90%
text: The present value of two leases as a share of each asset's fair value, against the common benchmark of 90%. The delivery van's payments come to 73%, and a third party's guarantee adds 25%, for 98%, so its lease is direct financing. The office furniture's payments come to 36%, so its lease is operating.
stack max=100 Delivery van: direct financing
- gray 73 73% ;; Payments
- green 25 25% ;; Third party's // guarantee
- (mark) 90 90%
stack max=100 Office furniture: operating
- gray 36 36% ;; Payments
- (mark) 90
```

---

## Sale and Leaseback Transactions {/* #sale-and-leaseback-transactions */}

<Picture name="keys" />

In a **sale and leaseback**, a company (the **seller-lessee**) sells an asset to another party (the **buyer-lessor**) and immediately leases it back. Companies do this to raise cash while keeping the use of the asset. The accounting turns on one question: did the buyer actually obtain **control** of the asset, so that the transfer is a **sale** under ASC 606?

The transfer is **not** a sale in two common situations:

- The **leaseback is a finance lease** for the seller-lessee (a sales-type lease for the buyer-lessor). In that case, the seller-lessee has kept control of the asset.
- The seller-lessee has an **option to repurchase** the asset, unless the exercise price is the asset's fair value at the time of exercise and substantially similar assets are readily available in the market.

```mermaid
%% FIG-BAR-00159
graph TD
    A["Sale and leaseback"] --> B{"Is the transfer a sale<br/>under ASC 606?"}
    B -->|Yes| C["Seller-lessee: derecognize asset,<br/>recognize gain or loss,<br/>account for the leaseback"]
    B -->|No| D["Failed sale: keep the asset,<br/>record a financial liability"]
    style C fill:#b4efbf,stroke:#333
    style D fill:#ffd2cc,stroke:#333
```

<MultipleChoice id="MCQ-BAR-00748">

On January 1, Year 1, Grizzly Inc. sells equipment with a carrying amount of \$300,000 to Kodiak Partners for \$450,000, its fair value, and leases it back for three years. The leaseback is an operating lease whose payments have a present value of \$90,000. Grizzly may repurchase the equipment at the end of the leaseback at its fair value then, and substantially similar equipment is readily available. What amount of gain on the sale should Grizzly recognize in Year 1?

- \$0
  > This treats any repurchase option as preventing a sale. An option priced at the asset's fair value when exercised does not, as long as substantially similar assets are readily available in the market.
- \$50,000
  > This defers the \$150,000 gain and recognizes it evenly over the three-year leaseback. Under ASC 842, the gain on a transfer that qualifies as a sale is recognized in full at the sale.
- \$120,000
  > This recognizes only the part of the gain that relates to the rights transferred to Kodiak, as IFRS does. Under U.S. GAAP, the seller-lessee recognizes the full gain.
- [o] \$150,000
  > The transfer is a sale, so Grizzly recognizes the full gain, \$450,000 - \$300,000, when it sells the equipment.

A sale and leaseback is a sale only if the buyer-lessor obtains control of the asset under ASC 606. A finance leaseback prevents that, and so does a repurchase option, unless the exercise price is the asset's fair value at the time of exercise and substantially similar assets are readily available in the market. Grizzly's option meets both conditions, and the leaseback is an operating lease, so the transfer is a sale. Grizzly derecognizes the equipment, recognizes the full \$150,000 gain, and records a right-of-use asset and a lease liability of \$90,000 for the leaseback.

```drawing
id: FIG-BAR-01411
# A repurchase option has to pass two tests
text: Questions in order. Is the leaseback a finance lease? If yes: Not a sale. Is the option price the fair value at that time? If no: Not a sale. Is similar equipment readily available? If no: Not a sale. At the end: A sale, with a $150,000 gain.
fork
- Is the leaseback a finance lease? | Yes > Not a sale
- Is the option price the fair value at that time? | No > Not a sale
- Is similar equipment readily available? | No > Not a sale
- (end) A sale, with a $150,000 gain
```

</MultipleChoice>

### When the Transfer Is a Sale {/* #when-the-transfer-is-a-sale */}

If the transfer is a sale at fair value, the seller-lessee:

1. **Derecognizes** the asset and recognizes the **full gain or loss** (sale price minus carrying amount).
2. Accounts for the **leaseback** like any other lease, recording a right-of-use asset and a lease liability.

### Example: Bear Co. Sells and Leases Back Its Building {/* #example-bear-co-sells-and-leases-back-its-building */}

<Picture name="sells-and-stays" />

On January 1, Bear Co. sells a building with a carrying amount of \$400,000 to Kodiak Partners for \$600,000, its fair value, and leases it back for 10 years at \$72,000 a year, paid at year-end. The building's remaining useful life is 30 years, and Bear Co.'s incremental borrowing rate is 6%. Kodiak obtains title, and Bear Co. has no repurchase option.

To classify the leaseback, Bear Co. applies the lessee criteria. The lease term is 10 / 30 = 33% of the remaining life, and the present value of the payments is \$72,000 × 7.36009 = \$529,926, or 88% of fair value. Neither test is met, and the other three criteria do not apply (title stays with Kodiak, there is no purchase option, and the building is not specialized). The leaseback is therefore an **operating lease**, and the transfer qualifies as a sale. The gain is \$600,000 - \$400,000 = \$200,000.

```journal
Jan 1
Dr. Cash[a] 600,000
Cr. Building[a] 400,000
Cr. Gain on Sale of Building[g] 200,000
```

```journal
Jan 1
Dr. Right-of-Use Asset[a] 529,926
Cr. Lease Liability[l] 529,926
```

Because the leaseback is an operating lease with level payments, Bear Co. recognizes straight-line lease expense equal to the \$72,000 payment each year. (Behind that single expense, the liability accrues interest and the right-of-use asset is reduced by the difference.)

```journal
Dec 31, Year 1
Dr. Lease Expense[x] 72,000
Cr. Cash[a] 72,000
```

<MultipleChoice id="MCQ-BAR-00749">

On January 1, Year 1, Polar Inc. sells equipment with a carrying amount of \$260,000 to Kodiak Partners for \$400,000, its fair value, and leases it back for four years at \$90,000 a year, paid at year-end. The equipment's remaining economic life is 10 years. Kodiak obtains title, and Polar has no repurchase option. The implicit rate is not readily determinable. Present value factors for four periods at Polar's 6% incremental borrowing rate are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 3.465106 |
| Present value of an annuity due of \$1 | 3.673012 |

What amount should Polar report as its lease liability at commencement?

- [o] \$311,860
  > The present value of the four year-end payments at Polar's incremental borrowing rate: \$90,000 × 3.465106.
- \$330,571
  > This uses the annuity due factor, as if the payments were made at the start of each year. Polar pays at the end of each year, so the ordinary annuity factor applies.
- \$360,000
  > This is the undiscounted total of the four payments. The lease liability is measured at present value.
- \$400,000
  > This records the sale proceeds as a liability, as in a failed sale. The leaseback is an operating lease and Polar has no repurchase option, so the transfer is a sale, and the liability covers only the leaseback payments.

Polar first classifies the leaseback. The lease term is 4 ÷ 10 = 40% of the remaining economic life, and the present value of the payments, \$90,000 × 3.465106 = \$311,860, is 78% of fair value. No criterion is met, so the leaseback is an operating lease, and with title passing and no repurchase option, the transfer is a sale. Polar derecognizes the equipment and recognizes a \$140,000 gain (\$400,000 - \$260,000), then accounts for the leaseback like any other lease, with a right-of-use asset and a lease liability of \$311,860.

</MultipleChoice>

### Off-Market Terms {/* #off-market-terms */}

If the sale price or the lease payments are not at market, the seller-lessee adjusts so that the gain reflects fair value:

| Situation | Adjustment |
| --- | --- |
| Sale price **above** fair value, or lease payments **above** market | The excess is **additional financing** from the buyer-lessor, recorded as a financial liability, not as gain |
| Sale price **below** fair value, or lease payments **below** market | The shortfall is a **prepayment of rent**, added to the right-of-use asset |

Always compare the sale price with fair value before computing the gain.

Suppose Polar Inc. sells its headquarters to Kodiak Partners and leases it back for 5 years. The building's carrying amount is \$300,000, its fair value is \$500,000, and the market rent is \$40,000 a year, paid at year-end. At Polar's 6% incremental borrowing rate, the market rent is worth \$40,000 × 4.212364 = \$168,495. The leaseback is an operating lease, and the transfer is a sale. The gain is \$500,000 - \$300,000 = \$200,000 at any price, and the price and the rent move together:

| | At fair value | Above it | Below it |
| --- | ---: | ---: | ---: |
| Sale price | \$500,000 | \$560,000 | \$470,000 |
| Rent, a year | \$40,000 | \$54,244 | \$32,878 |
| Gain on sale | \$200,000 | \$200,000 | \$200,000 |
| Lease liability | \$168,495 | \$168,495 | \$138,495 |
| Right-of-use asset | \$168,495 | \$168,495 | \$168,495 |
| Financial liability | None | \$60,000 | None |

- **Above fair value.** Kodiak pays \$60,000 too much and gets it back in rent that is above the market. Of each \$54,244 payment, \$40,000 is rent, and the other \$14,244 (\$60,000 ÷ 4.212364) repays the \$60,000 with interest.
- **Below fair value.** Polar takes \$30,000 less today and pays rent that is below the market. The payments are worth \$32,878 × 4.212364 = \$138,495, which is the lease liability, and the \$30,000 that Polar has in effect already paid goes into the right-of-use asset with them.

```drawing
id: FIG-BAR-01530
# The right to use the building costs the same at any price
text: What Polar's payments for the building are worth today. At a price of $500,000, $168,495 for the lease. At $560,000, the same $168,495 and a $60,000 loan. At $470,000, $138,495 of rent still to pay and $30,000 of rent paid early, which is $168,495 again.
slide: bar/11.8/low/3
stack max=228495 Sold for $500,000
- gray 168495 $168,495 ;; The lease
stack max=228495 Sold for $560,000
- gray 168495 $168,495 ;; The lease
- dark 60000 $60,000 ;; A loan
stack max=228495 Sold for $470,000
- gray 138495 $138,495 ;; Rent still to pay
- green 30000 $30,000 ;; Rent paid early
```

If the fair value of the asset is harder to determine than the market rent, compare the rent with the market instead: use whichever of the two comparisons is easier to support. And when the carrying amount is above fair value, the seller-lessee recognizes the whole loss at the sale, as it would a gain.

<MultipleChoice id="MCQ-BAR-00750">

On January 1, Year 1, Panda Industries sells a warehouse with a carrying amount of \$700,000 to Kodiak Partners for \$1,100,000 and leases it back for five years at \$70,000 a year. The warehouse's fair value is \$1,000,000, and its remaining useful life is 25 years. Kodiak obtains title, Panda has no option to repurchase the warehouse, and the leaseback is an operating lease. What amount of gain on the sale should Panda recognize in Year 1?

- \$0
  > No gain is recognized only in a failed sale, which arises when the leaseback is a finance lease or the seller-lessee has a disqualifying repurchase option. Neither applies here, so the transfer is a sale.
- \$80,000
  > This defers the \$400,000 gain and recognizes one-fifth of it in each year of the leaseback. Under ASC 842, the gain on a qualifying sale is recognized in full at the sale, measured from fair value.
- [o] \$300,000
  > The gain is measured from the warehouse's \$1,000,000 fair value: \$1,000,000 - \$700,000. The \$100,000 Panda received above fair value is additional financing from Kodiak.
- \$400,000
  > This uses the \$1,100,000 sale price. Because the price is \$100,000 above fair value, the excess is financing from Kodiak, recorded as a financial liability, not as part of the gain.

The transfer is a sale: title passes, Panda has no repurchase option, and the leaseback is an operating lease rather than a finance lease. Because the price exceeds fair value, Panda adjusts so that the gain reflects fair value. The gain is \$1,000,000 - \$700,000 = \$300,000, and the \$100,000 excess is recorded as a financial liability:

```journal
Jan 1, Year 1
Dr. Cash[a] 1,100,000
Cr. Warehouse[a] 700,000
Cr. Financial Liability[l] 100,000
Cr. Gain on Sale of Warehouse[g] 300,000
```

```drawing
id: FIG-BAR-01412
# What Kodiak paid over fair value is a loan
text: Bars to compare. Fair value: $1,000,000: $700,000 (carrying amount) and $300,000 (gain). The price: $1,100,000: $1,000,000 (for the warehouse) and $100,000 (loan).
stack max=1100000 Fair value: $1,000,000
- gray 700000 $700,000 ;; Carrying amount
- green 300000 $300,000 ;; Gain
stack max=1100000 The price: $1,100,000
- gray 1000000 $1,000,000 ;; For the warehouse
- dark 100000 $100,000 ;; Loan
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00751">

On January 1, Year 1, Grizzly Inc. sells a warehouse with a carrying amount of \$500,000 and a fair value of \$800,000 to Kodiak Partners for \$700,000 and leases it back for five years at \$60,000 a year, paid at year-end. Kodiak obtains title, Grizzly has no repurchase option, and the leaseback is an operating lease. At Grizzly's 6% incremental borrowing rate, the present value of an ordinary annuity of \$1 for five periods is 4.212364. What amount should Grizzly report as its right-of-use asset at commencement?

- \$152,742
  > This subtracts the \$100,000 shortfall from the right-of-use asset. A price below fair value means Grizzly has prepaid rent, which increases the asset; only a price above fair value creates a financial liability.
- \$252,742
  > This is the lease liability alone. The \$100,000 by which the price falls short of fair value is a prepayment of rent, added to the right-of-use asset.
- [o] \$352,742
  > The lease liability of \$60,000 × 4.212364 = \$252,742, plus the \$100,000 by which the price falls short of fair value, treated as prepaid rent.
- \$400,000
  > This adds the \$100,000 prepayment to the undiscounted payments of \$300,000. The lease liability, and so the right-of-use asset, is measured at present value.

Because the \$700,000 price is \$100,000 below the warehouse's \$800,000 fair value, Grizzly adjusts so that the gain reflects fair value: the shortfall is a prepayment of rent, added to the right-of-use asset. The gain is \$800,000 - \$500,000 = \$300,000. The lease liability is \$60,000 × 4.212364 = \$252,742, and the right-of-use asset is \$252,742 + \$100,000 = \$352,742:

```journal
Jan 1, Year 1
Dr. Cash[a] 700,000
Dr. Right-of-Use Asset[a] 352,742
Cr. Warehouse[a] 500,000
Cr. Lease Liability[l] 252,742
Cr. Gain on Sale of Warehouse[g] 300,000
```

</MultipleChoice>

### When the Transfer Is Not a Sale {/* #when-the-transfer-is-not-a-sale */}

In a **failed sale and leaseback**, neither party records a sale or purchase. The seller-lessee keeps the asset on its books, keeps depreciating it, and records the cash received as a **financial liability**:

```journal
Jan 1
Dr. Cash[a] 600,000
Cr. Financial Liability[l] 600,000
```

Its "lease" payments are then split between interest expense and repayment of the liability, like payments on a loan.

```drawing
id: FIG-BAR-00160
# Bear sold nothing and took out a loan
text: When the transfer is not a sale, three things follow for the seller-lessee. The building stays on its books, and it goes on depreciating it. The cash it received, $600,000, is a liability. Each rent payment is part interest and part repayment.
slide: bar/11.12/loan
cards
- ![shop-flats] The building ;; Stays on Bear's books // and is depreciated
- ![borrow-from-own-company] The $600,000 ;; __A loan__, not // the price of a sale
- ![january-payment] The rent ;; Part interest, // part repayment
```

### Example: A Sale That Was a Loan {/* #example-a-sale-that-was-a-loan */}

On January 1, Year 1, Grizzly Inc. sells a building with a carrying amount of \$700,000 and 20 years of remaining life to Kodiak Partners for \$1,000,000, its fair value, and leases it back for 5 years at \$80,000 a year, paid at year-end. Grizzly may buy the building back for \$887,258 at the end of Year 5. Its incremental borrowing rate is 6%.

The leaseback alone would pass: the term is 25% of the remaining life, and the payments are worth \$336,989, or 34% of fair value. The repurchase option is the problem. Its price is fixed rather than the fair value on the exercise date, and no other building is substantially the same, so Kodiak cannot freely use or sell what it paid for. Control has not passed, and Grizzly records no gain:

```journal
Jan 1, Year 1
Dr. Cash[a] 1,000,000
Cr. Financial Liability[l] 1,000,000
```

```journal
Dec 31, Year 1
Dr. Interest Expense[x] 60,000
Dr. Financial Liability[l] 20,000
Cr. Cash[a] 80,000
```

| Year | Beginning liability | Interest (6%) | Payment | Ending liability |
| --- | ---: | ---: | ---: | ---: |
| 1 | \$1,000,000 | \$60,000 | \$80,000 | \$980,000 |
| 2 | \$980,000 | \$58,800 | \$80,000 | \$958,800 |
| 3 | \$958,800 | \$57,528 | \$80,000 | \$936,328 |
| 4 | \$936,328 | \$56,180 | \$80,000 | \$912,508 |
| 5 | \$912,508 | \$54,750 | \$80,000 | \$887,258 |

What is left after five payments is the repurchase price, which is what makes the deal a 6% loan in substance. Grizzly also keeps depreciating the building, \$700,000 ÷ 20 = \$35,000 a year, over the building's life rather than the lease term. Its Year 1 expense is \$60,000 + \$35,000 = \$95,000. Had the transfer been a sale, Grizzly would have reported a \$300,000 gain less \$80,000 of lease expense, or \$220,000 of profit, on the same cash flows.

```drawing
id: FIG-BAR-01531
# Calling it a sale would add $315,000 to Year 1
text: Grizzly Inc.'s Year 1 profit from the same cash flows. As a sale, it would be a $220,000 profit: a $300,000 gain less $80,000 of lease expense. As the loan it is, it is a $95,000 loss: $60,000 of interest and $35,000 of depreciation.
slide: bar/11.12/profit
table Year 1 | If it were a sale | What it is
- Gain on the building | $300,000 | $0
- Lease expense | (80,000) | 0
- Interest | 0 | (60,000)
- Depreciation | 0 | (35,000)
- (total) Profit, or loss | $220,000 | ($95,000)
```

The deal can end in two ways. If Grizzly exercises the option, it pays \$887,258, which settles the liability, and keeps the building with no gain. If it lets the option lapse, nothing keeps Kodiak from control any longer, so the sale takes place on that day. Grizzly removes the building, now at \$700,000 - 5 × \$35,000 = \$525,000, and the liability, and recognizes the gain it could not record in Year 1:

```journal
Dec 31, Year 5
Dr. Financial Liability[l] 887,258
Cr. Building (Net)[a] 525,000
Cr. Gain on Sale of Building[g] 362,258
```

A seller-lessee may have to adjust the interest rate on such a liability, for two reasons: so that interest does not outrun the payments and make the liability grow, and so that the asset's carrying amount does not end up above the liability when the lease ends or control passes, which would build in a loss. Neither happens here.

<MultipleChoice id="MCQ-BAR-00752">

On January 1, Year 1, Grizzly Inc. sells its headquarters building, which has a carrying amount of \$2,000,000, to Kodiak Partners for \$3,000,000, its fair value, and leases it back for 25 years. The building's remaining economic life is 30 years, and the present value of the leaseback payments is 85% of its fair value. Kodiak obtains title, and Grizzly has no repurchase option. How should Grizzly account for the transaction?

- [o] Keep the building and record a \$3,000,000 financial liability
  > The 25-year leaseback covers 83% of the building's remaining life, so it is a finance lease, and the transfer fails as a sale. Grizzly keeps the building and records the cash received as a financial liability.
- Derecognize the building, recognize a \$1,000,000 gain, and record a finance lease
  > A finance leaseback means the seller-lessee keeps control of the building, so the transfer is not a sale and no gain arises. Grizzly accounts for the cash received as a borrowing.
- Derecognize the building, recognize a \$1,000,000 gain, and record an operating lease
  > This classifies the leaseback by the present value test alone (85%). A lease term of 83% of the remaining economic life is a major part of it, so the leaseback is a finance lease and the sale fails.
- Derecognize the building and defer the \$1,000,000 gain over the lease term
  > Deferring the gain over the leaseback was the treatment under the superseded lease standard. Under ASC 842, a qualifying sale recognizes the full gain at once, and this transfer does not qualify at all.

A sale and leaseback is a sale only if the buyer-lessor obtains control of the asset under ASC 606, and a leaseback that is a finance lease for the seller-lessee means control has not passed. Here the lease term is 25 ÷ 30 = 83% of the remaining economic life, a major part of it, so the leaseback is a finance lease even though the present value test (85%) is not met. Grizzly keeps the building on its books, keeps depreciating it, and records the \$3,000,000 as a financial liability:

```journal
Jan 1, Year 1
Dr. Cash[a] 3,000,000
Cr. Financial Liability[l] 3,000,000
```

```drawing
id: FIG-BAR-01413
# Crossing one of the two lines is enough
text: Bars to compare. The term against the life left: 83%: a finance lease, so no sale and 75%. The payments against fair value: 85%: not enough alone and 90%.
stack max=100 The term against the life left
- green 83 83%: a finance lease, so no sale
- (mark) 75 75%
stack max=100 The payments against fair value
- gray 85 85%: not enough alone
- (mark) 90 90%
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00753">

On January 1, Year 1, Panda Industries sells its office building to Kodiak Partners for \$2,000,000, its fair value, and leases it back for 20 years, the building's entire remaining economic life. The building's carrying amount is \$1,500,000, and Panda depreciates it at \$75,000 a year. Panda pays \$174,369 at the end of each year, a present value of \$2,000,000 at its 6% incremental borrowing rate. What total expense should Panda report from the building and the arrangement for Year 1?

- \$120,000
  > This is the interest alone, as if the building had left Panda's books. In a failed sale, Panda keeps the building and keeps depreciating it.
- \$174,369
  > This records the payment as lease expense, as for an operating leaseback after a sale. A leaseback for the building's whole remaining life is a finance lease, so the transfer is not a sale.
- [o] \$195,000
  > Interest of \$2,000,000 × 6% = \$120,000 on the financial liability, plus \$75,000 of depreciation on the building Panda keeps.
- \$249,369
  > This expenses the whole payment and adds depreciation. In a failed sale, part of each payment repays the financial liability; only \$120,000 of the first payment is interest.

The leaseback covers the building's entire remaining economic life, so it is a finance lease, and the transfer fails as a sale: control has not passed to Kodiak. Panda keeps the building on its books, keeps depreciating it, and records the \$2,000,000 as a financial liability. Its payments are split between interest and repayment, like payments on a loan: the first payment covers \$120,000 of interest and repays \$54,369. Total Year 1 expense is \$120,000 + \$75,000 = \$195,000.

```drawing
id: FIG-BAR-01414
# Interest is an expense, but repaying the loan is not
text: Bars to compare. Expense of Year 1: $195,000: $120,000 (interest, 6% of $2,000,000) and $75,000 (depreciation). The payment: $174,369: $120,000 (interest) and $54,369 (repays the loan).
stack max=195000 Expense of Year 1: $195,000
- green 120000 $120,000 ;; Interest, 6% of $2,000,000
- gray 75000 $75,000 ;; Depreciation
stack max=195000 The payment: $174,369
- green 120000 $120,000 ;; Interest
- dark 54369 $54,369 ;; Repays the loan
```

</MultipleChoice>

### The Buyer-Lessor's Side {/* #the-buyer-lessors-side */}

<Picture name="own-mirror" />

The same control question decides the buyer-lessor's accounting, and its answer always mirrors the seller-lessee's. If the transfer is a sale, the buyer-lessor records the purchase of the asset under the rules that normally apply to it (property, plant, and equipment for a building, say) and accounts for the leaseback as a lessor. The leaseback is usually an operating lease for the buyer-lessor, since a leaseback that would be a sales-type lease means there was no sale. Off-market terms are adjusted on the same basis as for the seller-lessee: if the buyer-lessor pays more than fair value, it records the asset at fair value and the excess as a loan receivable, the additional financing it has provided to the seller-lessee; if it pays less, the shortfall is treated as rent the seller-lessee has paid in advance.

If the transfer is not a sale, the buyer-lessor does not recognize the asset, even though it may hold title. It records the cash it paid as a **receivable**, the mirror image of the seller-lessee's financial liability:

```journal
Jan 1
Dr. Receivable from Seller-Lessee[a] 600,000
Cr. Cash[a] 600,000
```

Its "lease" receipts are then split between interest income and collection of the receivable, like payments received on a loan.

In Grizzly's example above, Kodiak holds the deed but records no building, no depreciation, and no rental income. Its first receipt mirrors Grizzly's first payment, and its receivable, \$980,000 after Year 1, always equals Grizzly's liability:

```journal
Dec 31, Year 1
Dr. Cash[a] 80,000
Cr. Interest Income[r] 60,000
Cr. Receivable from Seller-Lessee[a] 20,000
```

When the sale is real but the price is not at fair value, the buyer-lessor still records the asset at fair value. Suppose Kodiak buys a store worth \$600,000 from Koala Inc., with an operating leaseback:

| Kodiak pays | \$650,000 | \$560,000 |
| --- | ---: | ---: |
| Building | \$600,000 | \$600,000 |
| Loan receivable from Koala | \$50,000 | |
| Rent received in advance | | (\$40,000) |

At \$650,000, part of each payment from Koala repays the \$50,000 loan with interest. At \$560,000, the \$40,000 is added to Kodiak's lease income over the lease term.

<MultipleChoice id="MCQ-BAR-00754">

On January 1, Year 1, Kodiak Partners buys equipment from Polar Inc. for \$500,000, its fair value, and leases it back to Polar for eight years, the equipment's entire remaining economic life. Polar's carrying amount for the equipment is \$380,000. Polar pays Kodiak \$80,518 at the end of each year, which gives Kodiak a 6% return on the \$500,000. What amount should Kodiak report as a receivable from Polar in its December 31, Year 1, balance sheet?

- \$0
  > This treats the transfer as a purchase of the equipment. A leaseback for the equipment's entire remaining life is a finance lease for Polar and a sales-type lease for Kodiak, so the transfer is not a sale, and Kodiak records a receivable rather than the equipment.
- \$419,482
  > This subtracts the whole payment from the receivable. Each payment first covers interest at 6% (\$30,000), and only the rest, \$50,518, collects the receivable.
- [o] \$449,482
  > The \$500,000 receivable, less the \$50,518 of the first payment left after \$30,000 of interest income.
- \$500,000
  > This leaves the receivable at the amount paid. Part of each payment collects the receivable, like a payment received on a loan.

Because the leaseback covers the equipment's entire remaining economic life, it is a finance lease for Polar and a sales-type lease for Kodiak, so control has not passed and the transfer is not a sale. Kodiak does not recognize the equipment; it records the \$500,000 as a receivable. The first payment covers interest of \$500,000 × 6% = \$30,000 and collects \$50,518, leaving \$449,482. Polar's carrying amount does not affect Kodiak's accounting.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00755">

On January 1, Year 1, Bear Co. buys a building from Polar Inc. for \$950,000 and leases it back to Polar for six years. The building's fair value is \$850,000, its remaining economic life is 30 years, and its carrying amount on Polar's books is \$600,000. Bear obtains title, Polar has no repurchase option, and the leaseback is an operating lease. At what amounts should Bear initially record the building and a loan receivable from Polar, respectively?

- \$0; \$950,000
  > This treats the transfer as a failed sale. The leaseback is an operating lease and Polar has no repurchase option, so the transfer is a sale, and Bear records the building.
- \$850,000; \$0
  > This records the building at fair value but treats the \$100,000 Bear paid above fair value as a loss. The excess is additional financing Bear has provided to Polar, so it is a loan receivable.
- [o] \$850,000; \$100,000
  > The building is recorded at its \$850,000 fair value, and the \$100,000 Bear paid above fair value is a loan to Polar.
- \$950,000; \$0
  > This records the building at the price paid. When the price exceeds fair value, the buyer-lessor records the asset at fair value and the excess as financing it has provided.

The transfer is a sale: Bear obtains title, Polar has no repurchase option, and the leaseback is an operating lease. Bear records the purchase, but because it paid \$100,000 more than the building's fair value, it adjusts on the same basis as the seller-lessee: the building is recorded at \$850,000, and the \$100,000 excess is additional financing Bear has provided to Polar, a loan receivable. Polar's \$600,000 carrying amount does not affect Bear's accounting.

</MultipleChoice>

---

## Interpreting a Lease Agreement (Lessee) {/* #interpreting-a-lease-agreement-lessee */}

<Picture name="lease-agreement-clues" />

The final BAR task is to read an agreement and decide how the lessee should account for it. Five questions organize the analysis:

1. **Is there a lease?** The contract must convey the right to control the use of an **identified asset** for a period of time. The customer must have the right to obtain substantially all of the asset's economic benefits and the right to direct its use. If the supplier can substitute another asset whenever it wants and would benefit from doing so, there is no identified asset.
2. **What are the components?** Separate **lease components** (the right to use the asset) from **nonlease components** (services such as maintenance), allocating the consideration on a relative standalone price basis. A lessee may instead elect, by class of asset, to treat each lease and its related services as a single lease component.
3. **What is the lease term?** The noncancelable period, plus periods covered by an option to **extend** that the lessee is reasonably certain to exercise, plus periods covered by an option to **terminate** that the lessee is reasonably certain **not** to exercise.
4. **What are the lease payments?** Fixed payments (less lease incentives), variable payments that depend on an **index or rate** (measured using the index or rate at commencement), the exercise price of a purchase option the lessee is reasonably certain to exercise, termination penalties if the term reflects termination, and amounts probable of being owed under a residual value guarantee. Variable payments based on **usage or performance**, such as a percentage of sales, are excluded and expensed as incurred.
5. **How is it classified and measured?** Apply the five criteria (finance or operating for the lessee), then measure the lease liability at the present value of the lease payments, using the rate implicit in the lease if readily determinable or otherwise the incremental borrowing rate.

<Picture name="price-basket" />

Two of these rules often trip candidates. A payment tied to an index such as the consumer price index is measured at the index level at commencement, with no forecast of later changes; those changes are recognized as they occur. And a purchase option that the lessee is reasonably certain to exercise makes its exercise price a lease payment, discounted like any other, and also makes the lease a finance lease.

<MultipleChoice id="MCQ-BAR-00756">

On January 1, Year 1, Bear Co. leases equipment from Grizzly Inc. for four years. Bear pays \$40,000 at the end of each year, adjusted each year for the change in the consumer price index (CPI), which it expects to rise 3% a year. Bear may buy the equipment at the end for \$15,000 and is reasonably certain to do so. The implicit rate is not readily determinable. Present value factors for four periods at Bear's 6% incremental borrowing rate are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.792094 |
| Present value of an ordinary annuity of \$1 | 3.465106 |
| Present value of an annuity due of \$1 | 3.673012 |

What amount should Bear report as its lease liability at commencement?

- \$138,604
  > This leaves out the purchase option. The exercise price of an option the lessee is reasonably certain to exercise is a lease payment.
- [o] \$150,486
  > The payments at the CPI level at commencement (\$40,000 × 3.465106 = \$138,604.24) plus the \$15,000 exercise price discounted four periods (\$15,000 × 0.792094 = \$11,881.41), a total of \$150,485.65, or \$150,486 rounded.
- \$153,604
  > This adds the \$15,000 exercise price without discounting it. Bear pays it at the end of Year 4, so it is included at its present value.
- \$158,802
  > This uses the annuity due factor for the payments. Bear pays at the end of each year, so the ordinary annuity factor applies.

Lease payments include fixed payments, variable payments that depend on an index or rate (measured at the index level at commencement), and the exercise price of a purchase option the lessee is reasonably certain to exercise. Expected future CPI increases are left out and recognized as they occur. The liability is \$138,604.24 + \$11,881.41 = \$150,485.65, or \$150,486 rounded, discounted at the incremental borrowing rate because the implicit rate is not readily determinable. Because Bear is reasonably certain to buy the equipment, the lease is a finance lease, and the right-of-use asset is amortized over the equipment's useful life rather than the four-year term.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00757">

Panda Industries signs a three-year contract with Grizzly Inc. for the use of delivery trucks. In which of the following situations does the contract contain a lease?

- [o] Panda has exclusive use of a specified truck and decides its routes
  > The truck is an identified asset, Panda obtains substantially all of its economic benefits, and Panda directs how and when it is used, so the contract conveys the right to control its use.
- Grizzly may swap in any truck from its fleet at any time and benefits from doing so
  > A substitution right that the supplier can exercise whenever it wants, and would benefit from exercising, means there is no identified asset, so there is no lease.
- Grizzly's drivers choose the routes and schedules to deliver Panda's goods
  > Grizzly, not Panda, directs how and when the trucks are used. Panda is buying a delivery service, not the right to control the use of a truck.
- Panda's goods ride in a specified truck alongside other customers' goods
  > Panda gets only part of the truck's capacity, so it does not obtain substantially all of the truck's economic benefits and does not control its use.

A contract contains a lease if it conveys the right to control the use of an identified asset for a period of time. A supplier's substantive right to substitute another asset means there is no identified asset, and even with an identified asset, the customer must have the right to obtain substantially all of its economic benefits and the right to direct its use. Only the exclusive use of a specified truck, with Panda deciding where it goes, meets all of these conditions.

```drawing
id: FIG-BAR-01415
# Having trucks to use is not the same as leasing one
text: Questions in order. Is it one set truck that Grizzly cannot swap? If no: No lease. Does Panda get nearly all of its use? If no: No lease. Does Panda decide how it is used? If no: No lease. At the end: The contract has a lease.
fork
- Is it one set truck that Grizzly cannot swap? | No > No lease
- Does Panda get nearly all of its use? | No > No lease
- Does Panda decide how it is used? | No > No lease
- (end) The contract has a lease
```

</MultipleChoice>

### Example: Bear Co. Leases a Milling Machine {/* #example-bear-co-leases-a-milling-machine */}

Bear Co. signs a contract with Grizzly Inc. for a CNC milling machine. The contract's key terms:

| Term | Detail |
| --- | --- |
| Asset | CNC milling machine, serial number 4892 |
| Payments, end of each year | \$96,000 for the machine plus \$14,400 for maintenance |
| Noncancelable term | 7 years |
| Renewal option | 3 more years at the same payments; Bear Co. is reasonably certain to renew |
| Machine fair value | \$700,000 |
| Machine economic life | 12 years |
| At end of term | Machine returns to Grizzly; no purchase option |
| Bear Co.'s incremental borrowing rate | 7% (implicit rate not readily determinable) |

**Is there a lease?** Yes. The machine is identified by serial number, and Bear Co. directs its use and gets all of its output.

**Components.** Bear Co. separates the components. The \$96,000 is the lease payment; the \$14,400 for maintenance is expensed as the service is received.

**Lease term.** 7 years plus the 3-year renewal Bear Co. is reasonably certain to exercise, for **10 years**.

**Classification.** The lease term is 10 / 12 = 83% of the economic life, so the lease-term criterion is met and the lease is a **finance lease**. (The present value test is met as well.)

**Measurement.**

$$
\text{Lease liability} = \$96{,}000 \times \frac{1 - (1.07)^{-10}}{0.07} = \$96{,}000 \times 7.02358 = \$674{,}264
$$

```journal
Jan 1, Year 1
Dr. Right-of-Use Asset[a] 674,264
Cr. Lease Liability[l] 674,264
```

At the end of Year 1, interest is \$674,264 × 7% = \$47,198, so the \$96,000 payment reduces the liability by \$48,802. The right-of-use asset is amortized straight-line over the 10-year lease term (shorter than the 12-year life, since ownership does not transfer): \$674,264 / 10 = \$67,426.

```journal
Dec 31, Year 1
Dr. Interest Expense[x] 47,198
Dr. Lease Liability[l] 48,802
Cr. Cash[a] 96,000
```

```journal
Dec 31, Year 1
Dr. Amortization Expense (Right-of-Use Asset)[x] 67,426
Cr. Right-of-Use Asset[a] 67,426
```

Renewal and termination options are where agreements most often change the answer. Measured over the 7-year noncancelable term alone, this lease would cover only 58% of the machine's life; including the renewal that Bear Co. is reasonably certain to exercise turns it into a finance lease.

```drawing
id: FIG-BAR-00161
# The renewal makes this a finance lease
text: The milling machine's economic life of 12 years. The noncancelable term is 7 years, or 58% of it. The renewal that Bear Co. is reasonably certain to exercise adds 3 years, for 10 years, or 83%, which is over the common benchmark of 75%, at 9 years.
stack max=12 The machine's 12 years
- dark 7 7 years ;; Signed for: 58%
- green 3 3 years ;; With the renewal: 83%
- gray 2 2 years ;; After the lease
- (mark) 9 75%
```

<MultipleChoice id="MCQ-BAR-00758">

On January 1, Year 1, Bear Co. leases a machine from Grizzly Inc. for five years and is reasonably certain to exercise its option to renew for two more years at the same payments. Bear pays \$60,000 at the end of each year, including \$10,000 for Grizzly's maintenance services, plus 1% of the sales of products made on the machine. Bear has elected to combine lease and nonlease components for this class of equipment. The implicit rate is not readily determinable. Present value factors at Bear's 8% incremental borrowing rate are:

| Factor | 5 periods | 7 periods |
|---|---:|---:|
| Present value of an ordinary annuity of \$1 | 3.992710 | 5.206370 |

What amount should Bear report as its lease liability at commencement?

- \$199,636
  > This leaves out both the renewal period and the maintenance. The renewal Bear is reasonably certain to exercise is part of the lease term, and Bear's election makes the maintenance part of the lease payments.
- \$239,563
  > This measures the lease over the five-year noncancelable term only. Periods covered by a renewal option the lessee is reasonably certain to exercise are part of the lease term, so the term is seven years.
- \$260,319
  > This separates out the \$10,000 of maintenance. Bear elected to combine lease and nonlease components for this class of asset, so the whole \$60,000 fixed payment is a lease payment.
- [o] \$312,382
  > The \$60,000 fixed payment, including maintenance under Bear's election, discounted over the seven-year lease term: \$60,000 × 5.206370.

The lease term is the five-year noncancelable period plus the two-year renewal Bear is reasonably certain to exercise, or seven years. Because Bear elected to combine lease and nonlease components, the lease payments are the full \$60,000 a year. The 1% of sales is a variable payment based on performance, not on an index or rate, so it is left out of the liability and expensed as incurred. The liability is \$60,000 × 5.206370 = \$312,382, discounted at the incremental borrowing rate because the implicit rate is not readily determinable. Without the election, the lease payments would be \$50,000 and the liability \$260,319.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00759">

On January 1, Year 1, Grizzly Inc. leases a machine with a 10-year economic life from Bear Co. for six years and is reasonably certain to exercise its option to renew for two more years. Ownership does not transfer, and there is no purchase option. Grizzly pays \$66,987 at the end of each year. The lease is a finance lease, and at Grizzly's 7% incremental borrowing rate, the lease liability and right-of-use asset at commencement are each \$400,000. What total expense should Grizzly report from the lease for Year 1?

- \$66,987
  > This is the single straight-line lease cost of an operating lease. A finance lease reports interest on the liability and amortization of the right-of-use asset.
- \$68,000
  > This amortizes the right-of-use asset over the machine's 10-year economic life. Ownership does not transfer and there is no purchase option, so the asset is amortized over the shorter eight-year lease term.
- \$73,311
  > This computes interest after subtracting the first payment, as if it were made at commencement. Grizzly pays at the end of each year, so Year 1 interest accrues on the full \$400,000.
- [o] \$78,000
  > Interest of \$400,000 × 7% = \$28,000 plus amortization of \$400,000 ÷ 8 = \$50,000.

The lease term is the six-year noncancelable period plus the two-year renewal Grizzly is reasonably certain to exercise, or eight years, 80% of the economic life, so the lease is a finance lease. Grizzly reports interest on the lease liability, \$400,000 × 7% = \$28,000, and amortizes the right-of-use asset straight-line over the lease term, because ownership does not transfer and there is no purchase option: \$400,000 ÷ 8 = \$50,000. Total Year 1 expense is \$78,000. The \$66,987 payment covers the interest and reduces the liability by \$38,987.

</MultipleChoice>

### Judging Whether an Option Is Reasonably Certain {/* #judging-whether-an-option-is-reasonably-certain */}

<Picture name="will-they-stay" />

Options to renew, terminate, or buy often decide the lease term, the lease payments, and even the classification, so the judgment of whether the lessee is **reasonably certain** to exercise one carries a lot of weight. Reasonably certain is a high threshold, and it rests on **economic incentives**, not on what management says it intends. The lessee weighs factors such as these:

| Kind of factor | Examples that create an incentive to exercise |
| --- | --- |
| Contract-based | Renewal rent well below market, a large penalty for terminating, a purchase price well below expected fair value |
| Asset-based | Significant leasehold improvements that will still have value when the option can be exercised; high costs to remove or relocate |
| Market-based | Market rents for comparable assets well above the option rent |
| Entity-based | An asset that is specialized, essential to the lessee's operations, or hard to replace |

Past practice can inform the judgment but does not decide it, and an option at market rent gives no incentive by itself. The test works in reverse for a termination option: if the lessee is reasonably certain to terminate, the lease term ends at the termination date, and the termination penalty becomes a lease payment. After commencement, the lessee reassesses the lease term only when a significant event or change in circumstances within its control, such as building major improvements or subleasing the asset beyond the option date, affects whether it is reasonably certain to exercise an option.

<MultipleChoice id="MCQ-BAR-00760">

On January 1, Year 1, Panda Industries leases a store for five years, with an option to renew for five more years. Which of the following facts most strongly supports concluding that Panda is reasonably certain to renew?

- The renewal rent will be the market rent at the time of renewal
  > An option at market rent gives Panda no economic incentive to renew; it could lease a similar store on the same terms.
- Panda's managers have said they intend to stay at the location for many years
  > Management's intent is not enough. Reasonably certain rests on economic incentives, such as value Panda would give up by leaving.
- Panda has renewed about half of its past store leases
  > Past practice can inform the judgment, but a record of renewing half the time shows no strong incentive either way.
- [o] Panda installed costly fixtures that last 15 years and cannot be moved
  > Significant improvements that will still have value when the option can be exercised give Panda an economic incentive to stay, an asset-based factor.

Reasonably certain is a high threshold based on economic incentives: contract-based, asset-based, market-based, and entity-based factors. Fixtures with a 15-year life that cannot be moved will still have ten years of value when the renewal option can be exercised, and Panda would give that up by leaving, so they point toward renewal. A market-rent option creates no incentive, and intent or a mixed record of past renewals does not establish one.

```drawing
id: FIG-BAR-01416
# Leaving at Year 5 throws away ten years of fixtures
text: A timeline. A period: First five years. A period: The fixtures still have value. Installed. Option to renew. Renewal ends. Worn out.
timeline 0..15
- span gray 0..5 First five years
- span green 5..15 The fixtures still have value
- 0 Installed
- 5 __Option to renew__
- 10 w=300 Renewal ends
- 15 Worn out
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00761">

On January 1, Year 1, Bear Co. leases a warehouse for six years at \$45,000 a year, paid at year-end. Bear may terminate the lease at the end of Year 4 by paying a \$12,000 penalty and is reasonably certain to do so. The implicit rate is not readily determinable. Present value factors at Bear's 6% incremental borrowing rate are:

| Factor | 4 periods | 6 periods |
|---|---:|---:|
| Present value of \$1 | 0.792094 | 0.704961 |
| Present value of an ordinary annuity of \$1 | 3.465106 | 4.917324 |

What amount should Bear report as its lease liability at commencement?

- \$155,930
  > This measures the four payments but leaves out the penalty. When the lease term reflects the lessee terminating, the termination penalty is a lease payment.
- [o] \$165,435
  > Four payments (\$45,000 × 3.465106 = \$155,930) plus the \$12,000 penalty discounted four periods (\$12,000 × 0.792094 = \$9,505).
- \$167,930
  > This adds the \$12,000 penalty without discounting it. Bear pays it at the end of Year 4, so it is included at its present value.
- \$221,280
  > This measures the lease over the full six years. Because Bear is reasonably certain to terminate, the lease term ends after Year 4.

Because Bear is reasonably certain to terminate, the lease term is the four years before the termination date, and the \$12,000 penalty is a lease payment. The liability is \$45,000 × 3.465106 = \$155,930 plus \$12,000 × 0.792094 = \$9,505, or \$165,435, discounted at the incremental borrowing rate because the implicit rate is not readily determinable.

```drawing
id: FIG-BAR-01417
# The lease ends when Bear expects to leave
text: A timeline. A period: Four payments of $45,000. A period: Not in the lease term. January 1, Year 1. End of Year 4: The $12,000 penalty counts too. End of Year 6.
timeline 0..6
- span green 0..4 Four payments of $45,000
- span gray 4..6 Not in the lease term
- 0 January 1, Year 1
- 4 w=420 End of Year 4 ;; The __$12,000 penalty__ counts too
- 6 End of Year 6
```

</MultipleChoice>

### Residual Value Guarantees: Lessee Versus Lessor {/* #residual-value-guarantees-lessee-versus-lessor */}

<Picture name="scale" />

A residual value guarantee enters the lessee's and the lessor's numbers differently. The lessor includes the **full guaranteed amount** in its lease receivable, because it expects to receive that much in the end, from the asset or from the guarantor. The lessee includes in its lease payments only the amount **probable of being owed** under the guarantee: the shortfall it expects between the guaranteed value and the asset's expected value. For classification, though, the lessee's present value test counts the full guaranteed amount, as the lessor's does.

Suppose Grizzly Inc. leases a machine to Polar Inc. for four years at \$30,000 a year, paid at year-end, and Polar guarantees a residual value of \$30,000. Both expect the machine to be worth \$22,000 at the end of the lease, and the rate implicit in the lease, 6%, is known to Polar. The present value of the payments is \$30,000 × 3.465106 = \$103,953, and the present value of \$1 for four periods is 0.792094.

| Party | Residual amount included | Present value | Lease receivable or liability |
| --- | --: | --: | --: |
| Grizzly (lessor) | \$30,000 guaranteed | \$23,763 | \$127,716 |
| Polar (lessee) | \$8,000 expected shortfall | \$6,337 | \$110,290 |

The \$17,426 difference is the present value of the \$22,000 the machine itself is expected to be worth: Grizzly expects to recover it from the machine, and Polar does not expect to pay it.

<MultipleChoice id="MCQ-BAR-00762">

On January 1, Year 1, Kodiak Corp. leases equipment to Sloth Security for five years at \$40,000 a year, paid at year-end. Sloth guarantees a residual value of \$25,000, and both parties expect the equipment to be worth \$15,000 when it is returned. The lease is a sales-type lease for Kodiak. Present value factors for five periods at the 8% implicit rate, which Sloth knows, are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.680583 |
| Present value of an ordinary annuity of \$1 | 3.992710 |

What amounts should Kodiak report as its lease receivable and Sloth report as its lease liability, respectively, at commencement?

- \$166,514; \$166,514
  > This has Kodiak include only the \$10,000 shortfall Sloth expects to pay, as a lessee does. The lessor's lease receivable includes the full \$25,000 guaranteed residual.
- \$169,917; \$166,514
  > This has Kodiak include the \$15,000 expected value of the equipment instead of the \$25,000 guarantee. Kodiak expects to receive the full guaranteed amount, from the equipment and from Sloth together.
- [o] \$176,723; \$166,514
  > Kodiak adds the present value of the full \$25,000 guarantee (\$17,015), and Sloth adds only the \$10,000 it expects to owe (\$6,806), each to the \$159,708 present value of the payments.
- \$176,723; \$176,723
  > This has Sloth include the full guarantee in its liability. A lessee's lease payments include only the amount probable of being owed under a residual value guarantee, here \$10,000.

The present value of the payments is \$40,000 × 3.992710 = \$159,708 for both parties. Kodiak's lease receivable also includes the full guaranteed residual, \$25,000 × 0.680583 = \$17,015, for \$176,723. Sloth expects the equipment to fall \$10,000 short of the guarantee, so its lease payments include only that amount: \$10,000 × 0.680583 = \$6,806, for a liability of \$166,514.

```drawing
id: FIG-BAR-01418
# One guarantee, counted in full by only one side
text: Bars to compare. Kodiak's lease receivable: $176,723: $159,708 (payments) and $17,015 (all $25,000). Sloth's lease liability: $166,514: $159,708 (payments) and $6,806. Sloth counts only the $10,000 it expects to owe. Amounts are present values.
stack max=176723 Kodiak's lease receivable: $176,723
- gray 159708 $159,708 ;; Payments
- green 17015 $17,015 ;; All $25,000
stack max=176723 Sloth's lease liability: $166,514
- gray 159708 $159,708 ;; Payments
- green 6806 $6,806
small Sloth counts only the $10,000 it expects to owe. Amounts are present values.
```

</MultipleChoice>

### Example: Polar Inc. Reads a Freezer Lease {/* #example-polar-inc-reads-a-freezer-lease */}

<Picture name="forklift" />

Here is a whole agreement, sorted clause by clause. On January 1, Year 1, Polar Inc. leases a freezer with a serial number from Grizzly Inc. Nobody else uses it, Grizzly may not swap it, and Polar decides what goes into it, so the contract contains a lease. The freezer's fair value is \$300,000, its economic life is 7 years, and Polar's incremental borrowing rate is 6%, since it cannot readily determine the implicit rate.

| Clause | Treatment |
| --- | --- |
| Rent of \$50,000 at the end of each year, which rises with the consumer price index | In the liability, at the index level at commencement |
| Repairs by Grizzly, \$6,000 a year | A service: expensed as received, since Polar has not elected to combine components |
| \$2 for each pallet stored | Depends on usage: expensed as incurred |
| 4 years, with an option to renew for 2 more at the same rent | A 6-year term: the rent is far below the market, and Polar is building a cold room around the freezer |
| Polar guarantees a value of \$20,000 at the end, and expects \$15,000 | \$5,000 in the liability, the amount it will probably owe |
| Option to buy the freezer at its fair value at the end | Left out: with no bargain, Polar is not reasonably certain to exercise it |

Two amounts are left to discount over 6 years at 6%:

| | Amount | Factor | Present value |
| --- | ---: | ---: | ---: |
| Rent, at the end of each year | \$50,000 | 4.917324 | \$245,866 |
| Expected payment under the guarantee | \$5,000 | 0.704961 | \$3,525 |
| **Lease liability** | | | **\$249,391** |

Six of the freezer's seven years is 86% of its economic life, so this is a finance lease. Over the first 4 years alone, it would be 57%, and the rent in the liability would be only \$173,255. In Year 1, Polar reports interest of \$249,391 × 6% = \$14,963 and amortization of \$249,391 ÷ 6 = \$41,565, over the lease term because the freezer goes back. If it stores 3,000 pallets, the repairs and the pallets add \$6,000 each, which brings the total cost of the freezer for Year 1 to \$68,528.

```drawing
id: FIG-BAR-01532
# Two clauses never reach the lease liability
text: What the freezer costs Polar Inc. in Year 1, $68,528 in all: $14,963 of interest and $41,565 of amortization, which come from the lease liability, and $12,000 for repairs and pallets, which are expensed as they occur.
slide: bar/11.9/year1/3
stack max=68528 The freezer costs $68,528 in Year 1
- green 14963 $14,963 ;; Interest
- green 41565 $41,565 ;; Amortization
- gray 12000 $12,000 ;; Repairs and pallets
```

If a contract gives a single price for the asset and the service together, allocate it by standalone prices. Suppose Polar paid \$56,000 a year for both, and on their own the freezer would rent for \$60,000 and the repairs would cost \$15,000. The freezer is \$60,000 ÷ \$75,000 = 80% of the total, so \$44,800 is a lease payment and \$11,200 is for the repairs.

---

## Summary {/* #summary */}

| Task | Key points |
| --- | --- |
| Classify a lease as lessor | Any of five criteria: sales-type. Otherwise, third-party guarantee test plus probable collection: direct financing. Otherwise: operating |
| Sales-type lease | Derecognize the asset; net investment = lease receivable + unguaranteed residual; selling profit at commencement; interest income after |
| Direct financing lease | Same, but selling profit is deferred into the interest rate |
| Operating lease | Keep and depreciate the asset; straight-line lease income |
| Sale and leaseback | A sale only if control transfers (no finance leaseback, no disqualifying repurchase option); then full gain plus leaseback; otherwise a financing |
| Off-market terms | Price above fair value: additional financing. Price below fair value: prepaid rent |
| Lessee analysis of an agreement | Identified asset and control; components; term with reasonably certain options; payments; classify and measure |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00763">

On January 1, Year 1, Grizzly Inc., a dealer, leases equipment that cost it \$110,000 to Sloth Security for three years. The equipment has a fair value of \$140,505 and an economic life of 10 years. Sloth pays \$40,000 at the end of each year and has an option, which it is reasonably certain to exercise, to buy the equipment at the end of Year 3 for \$40,000. Collection is probable. Present value factors for three periods at the 6% implicit rate are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.839619 |
| Present value of an ordinary annuity of \$1 | 2.673012 |

What amount of selling profit (loss) should Grizzly recognize at commencement?

- (\$3,080)
  > This leaves the \$40,000 exercise price out of the lease receivable (\$106,920) but still treats the lease as sales-type. The exercise price of a purchase option the lessee is reasonably certain to exercise is a lease payment.
- \$0
  > This treats the lease as operating, looking only at the 30% lease term and the payments' 76% of fair value. A purchase option the lessee is reasonably certain to exercise is a sales-type criterion on its own.
- [o] \$30,505
  > Revenue is the lease receivable, \$106,920 + \$33,585 = \$140,505, and cost of goods sold is the full \$110,000 cost, because Grizzly does not expect the equipment back.
- \$36,920
  > This adds the \$40,000 exercise price without discounting it. Sloth pays it at the end of Year 3, so it is included at its present value, \$33,585.

The purchase option that Sloth is reasonably certain to exercise meets one of the five sales-type criteria, so the lease is sales-type even though the term is only 30% of the economic life and the payments alone are 76% of fair value. The exercise price is a lease payment, so the lease receivable is \$40,000 × 2.673012 = \$106,920 plus \$40,000 × 0.839619 = \$33,585, or \$140,505, equal to fair value. No residual is expected to return to Grizzly, so there is no unguaranteed residual asset, and the selling profit is \$140,505 - \$110,000 = \$30,505.

```drawing
id: FIG-BAR-01419
# The option price is part of what Grizzly sells for
text: Bars to compare. Revenue: $140,505: $106,920 (three payments) and $33,585 (option price). What the equipment cost: $110,000 and $30,505 (profit).
stack max=140505 Revenue: $140,505
- gray 106920 $106,920 ;; Three payments
- green 33585 $33,585 ;; Option price
stack max=140505 What the equipment cost
- gray 110000 $110,000
- (hatch) 30505 $30,505 ;; Profit
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00764">

On January 1, Year 1, Grizzly Inc., a dealer, leases a machine to Sloth Security for eight years, its entire economic life. The machine's carrying amount is \$180,000, and its fair value is \$200,000. Sloth pays fixed rent with a present value of \$150,000, plus \$12 for each hour of use, which Grizzly expects to have a present value of \$50,000. No residual value is expected, and collection is probable. How should Grizzly classify the lease, and what selling profit or loss should it recognize at commencement?

- [o] Operating, with no selling profit or loss
  > The hourly charges are not lease payments, so a sales-type lease would show revenue of \$150,000 against a cost of \$180,000, a selling loss. A lease with variable payments not based on an index or rate that would produce a selling loss is an operating lease.
- Sales-type, with a \$20,000 selling profit
  > This includes the expected hourly charges in the lease receivable (\$150,000 + \$50,000). Variable payments based on usage are not lease payments, so they are left out of the receivable.
- Sales-type, with a \$30,000 selling loss
  > This applies the five criteria alone. When variable payments not based on an index or rate would make a sales-type or direct financing lease show a selling loss at commencement, the lessor classifies the lease as operating.
- Direct financing, with a \$30,000 selling loss
  > A lease that meets a sales-type criterion, here a term equal to the whole economic life, is never a direct financing lease. The selling loss rule makes it operating instead.

The lease term equals the machine's economic life, so the lease would be sales-type. But the hourly charges depend on usage, not on an index or rate, so they are not lease payments: the lease receivable would be only \$150,000, below fair value, and revenue of \$150,000 less cost of goods sold of \$180,000 would be a \$30,000 selling loss. A lessor classifies such a lease as an operating lease. Grizzly keeps and depreciates the machine, recognizes the fixed rent straight-line, and recognizes the hourly charges as income when the machine is used.

```drawing
id: FIG-BAR-01420
# Without the hourly charges, the lease would show a loss
text: Bars to compare. Fair value: $200,000: $150,000 (fixed rent: a lease payment) and $50,000 (hourly: not one). Carrying amount: $180,000: $150,000 (covered) and $30,000 (the loss).
stack max=200000 Fair value: $200,000
- gray 150000 $150,000 ;; Fixed rent: a lease payment
- (hatch) 50000 $50,000 ;; Hourly: not one
stack max=200000 Carrying amount: $180,000
- gray 150000 $150,000 ;; Covered
- green 30000 $30,000 ;; The loss
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00765">

On January 1, Year 1, Panda Industries, a manufacturer, leases a machine with a six-year economic life to Polar Inc. for five years. The machine cost Panda \$100,000 and has a fair value of \$141,316. Polar pays \$30,000 at the end of each year and then returns the machine, which Panda expects to be worth \$20,000, an amount no one guarantees. Panda pays a \$5,000 sales commission, and collection is probable. Present value factors for five periods at the 6% implicit rate are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.747258 |
| Present value of an ordinary annuity of \$1 | 4.212364 |

What net amount should Panda recognize in pretax income at commencement from the selling profit and the commission?

- \$21,371
  > This charges the machine's full \$100,000 cost to cost of goods sold. The unguaranteed residual asset of \$14,945 has not been sold, so it is left out of cost of goods sold as well as revenue.
- [o] \$36,316
  > A selling profit of \$41,316 (revenue of \$126,371 less cost of goods sold of \$85,055), less the \$5,000 commission, which is expensed because fair value differs from carrying amount.
- \$41,316
  > This leaves out the commission. Initial direct costs are deferred only when fair value equals carrying amount; with a selling profit, the \$5,000 is expensed at commencement.
- \$51,261
  > This counts the unguaranteed residual twice, using the \$141,316 fair value as revenue while also leaving the residual out of cost of goods sold. With an unguaranteed residual, revenue is the lease receivable.

The lease term is five of six years, 83% of the economic life, so the lease is sales-type. The lease receivable is \$30,000 × 4.212364 = \$126,371, and the unguaranteed residual asset is \$20,000 × 0.747258 = \$14,945. Revenue is the lease receivable, \$126,371, and cost of goods sold is \$100,000 - \$14,945 = \$85,055, for a selling profit of \$41,316, which equals fair value less cost. Because fair value differs from carrying amount, the \$5,000 commission is expensed at commencement, so the net effect is \$36,316.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00766">

On January 1, Year 1, Kodiak Corp., a dealer, leases a machine that cost it \$120,000 to Panda Industries for four years under a sales-type lease. Panda pays \$40,000 at the end of each year and then returns the machine, which Kodiak expects to be worth \$25,000, an amount no one guarantees. Present value factors for four periods at the 8% implicit rate are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.735030 |
| Present value of an ordinary annuity of \$1 | 3.312127 |

What amount should Kodiak report as interest income from the lease for Year 1?

- \$8,535
  > This spreads the total interest of \$34,139 (\$160,000 of payments plus the \$25,000 residual, less the \$150,861 net investment) evenly over four years. Interest income follows the effective interest method.
- \$8,869
  > This subtracts the first payment before computing interest, as if it were made at commencement. Panda pays at the end of each year, so Year 1 interest accrues on the full net investment.
- \$10,599
  > This earns interest only on the lease receivable (\$132,485). The unguaranteed residual asset is part of the net investment, and it grows toward the \$25,000 Kodiak expects to get back.
- [o] \$12,069
  > 8% of the whole net investment: the lease receivable of \$132,485 plus the unguaranteed residual asset of \$18,376.

The net investment in a sales-type lease is the lease receivable, \$40,000 × 3.312127 = \$132,485, plus the unguaranteed residual asset, \$25,000 × 0.735030 = \$18,376, or \$150,861. Interest income accrues on the whole net investment with the effective interest method: \$150,861 × 8% = \$12,069. The \$120,000 cost affected only the selling profit at commencement.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00767">

On January 1, Year 1, Kodiak Corp. leases equipment with a carrying amount of \$240,000 and a fair value of \$260,000 to Sloth Security. The lease meets no sales-type criterion, but the present value of the payments and a residual guaranteed by an unrelated insurer equals fair value, and collection is probable. Kodiak pays a \$4,000 commission to arrange the lease. What amount should Kodiak report as its net investment in the lease at commencement?

- \$240,000
  > This defers the selling profit but expenses the commission. In a direct financing lease, initial direct costs are included in the net investment.
- [o] \$244,000
  > The \$260,000 lease receivable, less the \$20,000 selling profit that is deferred, plus the \$4,000 commission.
- \$260,000
  > This is the sales-type treatment, with the \$20,000 selling profit recognized at commencement and the commission expensed. A direct financing lease defers the selling profit.
- \$264,000
  > This adds the commission but does not defer the \$20,000 selling profit. In a direct financing lease, the deferred profit reduces the net investment.

The insurer's guarantee does not count in the sales-type present value test, but it does in the direct financing test, so with probable collection the lease is direct financing. A direct financing lease defers any selling profit and includes initial direct costs in the net investment: \$260,000 - \$20,000 + \$4,000 = \$244,000. The deferred profit comes into income over the lease term through the interest rate on the net investment.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00768">

On January 1, Year 1, Kodiak Corp. leases a warehouse to Panda Industries for four years under an operating lease. Panda pays \$100,000 for Year 1, \$110,000 for Year 2, \$120,000 for Year 3, and \$130,000 for Year 4, each at year-end, and collection is probable. Kodiak paid an \$8,000 leasing commission and depreciates the warehouse at \$50,000 a year. What amount of deferred rent receivable should Kodiak report in its December 31, Year 2, balance sheet?

- \$0
  > This recognizes lease income as the payments are received. In an operating lease, lease income is straight-line, \$115,000 a year, so income runs ahead of the rising payments in the early years.
- \$5,000
  > This is only the Year 2 difference (\$115,000 - \$110,000). The receivable also carries forward the Year 1 difference.
- \$15,000
  > This is only the Year 1 difference (\$115,000 - \$100,000). Year 2 lease income also exceeded the Year 2 payment, by \$5,000.
- [o] \$20,000
  > Straight-line lease income of \$230,000 for the two years, less the \$210,000 of payments received.

In an operating lease, the lessor recognizes lease income straight-line over the lease term even when the payments rise: \$460,000 ÷ 4 = \$115,000 a year. Through Year 2, Kodiak has recognized \$230,000 of income and received \$210,000, so it reports a \$20,000 receivable for the accrued rent, which reverses as the larger payments in Years 3 and 4 come in. The commission is deferred and expensed over the term, and depreciation is a separate expense; neither affects the receivable.

```drawing
id: FIG-BAR-01421
# Two years of income ahead of the cash
text: Columns. Year 1: $100,000 (Cash), $115,000 (Income). Year 2: $110,000 (Cash), $115,000 (Income). Year 3: $120,000 (Cash), $115,000 (Income). Year 4: $130,000 (Cash), $115,000 (Income).
columns h=380 $
- (legend) gray Cash
- (legend) green Income
- Year 1 | 100000 | 115000
- Year 2 | 110000 | 115000
- Year 3 | 120000 | 115000
- Year 4 | 130000 | 115000
[phone]
table | Cash | Income
- Year 1 | $100,000 | $115,000
- Year 2 | 110,000 | 115,000
- Year 3 | 120,000 | 115,000
- Year 4 | 130,000 | 115,000
small After Year 2, income is $20,000 ahead.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00769">

On January 1, Year 1, Polar Inc. sells a warehouse with a carrying amount of \$900,000 to Kodiak Partners for \$1,200,000, its fair value, and leases it back for five years. Kodiak obtains title, but Polar may repurchase the warehouse at the end of the leaseback for a fixed price of \$1,300,000. The leaseback would be an operating lease, and similar warehouses are readily available. How should Polar and Kodiak, respectively, account for the transfer?

- [o] Financial liability; receivable from Polar
  > The repurchase price is fixed, not the warehouse's fair value at exercise, so control has not passed and the transfer is not a sale. Polar records the \$1,200,000 as a financial liability, and Kodiak records a receivable.
- Sale with a \$300,000 gain; purchase of the warehouse
  > This ignores the repurchase option. An option to repurchase prevents a sale unless its price is the asset's fair value at exercise and similar assets are readily available, and \$1,300,000 is a fixed price.
- Financial liability; purchase of the warehouse
  > Kodiak's accounting mirrors Polar's. When the transfer is not a sale, the buyer-lessor does not recognize the warehouse, even though it holds title; it records the amount paid as a receivable.
- Financial liability of \$1,300,000; receivable from Polar
  > This measures the liability at the repurchase price. Polar records the \$1,200,000 it received as the liability, not the price it may pay later.

A repurchase option prevents a sale unless both conditions hold: the exercise price is the asset's fair value at the time of exercise, and substantially similar assets are readily available. Polar's option has a fixed price, so the first condition fails, and the transfer is not a sale even though the leaseback would be an operating lease. Polar keeps the warehouse and records the \$1,200,000 received as a financial liability; Kodiak does not recognize the warehouse and records the \$1,200,000 paid as a receivable.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00770">

On January 1, Year 1, Panda Industries sells equipment with a carrying amount of \$350,000 to Kodiak Partners for \$500,000, its fair value, and leases it back for four years at \$60,000 a year, paid at year-end. The equipment, which Panda has depreciated at \$35,000 a year, has a remaining economic life of 10 years. Kodiak obtains title, and Panda has no repurchase option. At Panda's 6% incremental borrowing rate, the present value of an ordinary annuity of \$1 for four periods is 3.465106. What is the net effect of the sale and leaseback on Panda's Year 1 income before income taxes?

- (\$65,000)
  > This treats the transfer as a failed sale, with \$30,000 of interest on a \$500,000 financial liability and \$35,000 of depreciation. The leaseback is an operating lease and there is no repurchase option, so the transfer is a sale.
- (\$22,500)
  > This defers the \$150,000 gain over the four-year leaseback (\$37,500 a year). Under ASC 842, the gain on a qualifying sale is recognized in full at the sale.
- [o] \$90,000
  > The full \$150,000 gain on the sale, less \$60,000 of straight-line lease expense on the operating leaseback.
- \$150,000
  > This leaves out the leaseback. Panda uses the equipment during Year 1 under an operating lease, so it reports \$60,000 of lease expense.

The leaseback covers 4 ÷ 10 = 40% of the remaining economic life, and its payments are worth \$60,000 × 3.465106 = \$207,906, 42% of fair value, so it is an operating lease, and with title passing and no repurchase option, the transfer is a sale. Panda derecognizes the equipment, recognizes the full gain of \$500,000 - \$350,000 = \$150,000, and records a right-of-use asset and lease liability of \$207,906. With level payments, the operating lease expense is \$60,000 a year, so the net effect on Year 1 pretax income is \$150,000 - \$60,000 = \$90,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00771">

On January 1, Year 1, Grizzly Inc. leases a forklift from Polar Inc. for three years. The \$36,000 that Grizzly pays at each year-end also covers Polar's maintenance. The standalone prices are \$30,000 a year for the forklift and \$10,000 a year for the maintenance. Grizzly has not elected to combine lease and nonlease components. The implicit rate is not readily determinable. Present value factors for three periods at Grizzly's 8% incremental borrowing rate are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 2.577097 |
| Present value of an annuity due of \$1 | 2.783265 |

What amount should Grizzly report as its lease liability at commencement?

- [o] \$69,582
  > The \$36,000 is allocated by relative standalone price, \$36,000 × \$30,000 ÷ \$40,000 = \$27,000 to the lease, and discounted as an ordinary annuity: \$27,000 × 2.577097.
- \$75,148
  > This uses the annuity due factor, as if Grizzly paid at the start of each year. It pays at the end of each year, so the ordinary annuity factor applies.
- \$77,313
  > This uses the forklift's \$30,000 standalone price as the lease payment. The \$36,000 actually paid is allocated between the components in proportion to their standalone prices, giving \$27,000 to the lease.
- \$92,775
  > This treats the whole \$36,000 as a lease payment, which is right only if Grizzly elects to combine lease and nonlease components. Without the election, the maintenance is separated out.

Without the practical expedient, Grizzly separates the lease component from the maintenance and allocates the \$36,000 between them on a relative standalone price basis: \$36,000 × \$30,000 ÷ (\$30,000 + \$10,000) = \$27,000 to the lease and \$9,000 to maintenance. The lease liability is the present value of the lease component at the incremental borrowing rate: \$27,000 × 2.577097 = \$69,582. The \$9,000 for maintenance is expensed as the service is received.

```drawing
id: FIG-BAR-01422
# The maintenance takes a quarter of every payment
text: Bars to compare. Standalone prices: $40,000: $30,000 (forklift: 75%) and $10,000 (maintenance: 25%). What Grizzly pays: $36,000: $27,000 (the lease) and $9,000 (maintenance).
stack max=40000 Standalone prices: $40,000
- green 30000 $30,000 ;; Forklift: 75%
- gray 10000 $10,000 ;; Maintenance: 25%
stack max=40000 What Grizzly pays: $36,000
- green 27000 $27,000 ;; The lease
- gray 9000 $9,000 ;; Maintenance
```

</MultipleChoice>
