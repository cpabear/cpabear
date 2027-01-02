---
uid: far-lease-accounting
description: "Lessee accounting under U.S. GAAP: finance and operating leases, the lease liability, and the ROU asset. Free FAR chapter with practice questions."
---

# Lease Accounting

Under older lease rules, a lessee could keep most of its leases off the balance sheet. Today, under **ASC 842**, a lessee recognizes almost every lease as an asset and a liability, and the classification question (finance lease or operating lease) decides only how the cost shows up in the income statement. FAR tests lessee accounting: classifying the lease, measuring the lease liability and right-of-use asset, recording the entries, computing lease cost, and handling residual value guarantees, purchase options, and variable payments. Lessor accounting is a BAR topic, covered in the BAR [Leases](../../bar/technical-accounting-combinations-and-reporting/leases.md) chapter.

<RealExample logos="walgreens" title="Store leases that came onto the balance sheet">

The change was large for companies that rent their stores. When Walgreens adopted the current lease standard on September 1, 2019, it recorded \$24 billion of lease liabilities, and its total assets went from \$67.6 billion to \$89.1 billion ([Form 10-K for fiscal 2020](https://www.sec.gov/Archives/edgar/data/1618921/000161892120000082/R47.htm)).

</RealExample>

## What Is a Lease? {/* #what-is-a-lease */}

<Picture name="three-trucks" />

A **lease** is a contract that conveys the right to control the use of an identified asset for a period of time in exchange for consideration. The key question is whether the customer has the **right to control the use** of the asset: it directs how and for what purpose the asset is used, and it obtains substantially all of the asset's economic benefits during the period of use. A contract to have a supplier deliver goods using whatever trucks it chooses is a service, not a lease of the trucks.

The asset must also be **identified**, either named in the contract or implicitly specified when it is made available. A supplier's right to swap in a different asset during the period of use means there is no identified asset if the right is **substantive**: the supplier has the practical ability to substitute and would benefit economically from doing so. A portion of a larger asset's capacity, such as 20% of a power plant's output, is an identified asset only if it is physically distinct or is substantially all of the asset's capacity.

```drawing
id: FIG-FAR-00233
# Three questions decide whether a contract holds a lease
text: Three questions, in order. Is the asset identified, with no substantive right for the supplier to swap it? Does the customer get substantially all of its economic benefits? Does the customer direct how and for what purpose it is used? If the answer to any of them is no, there is no lease. With three yes answers, it is a lease.
slide: far/11.1/lease/3
fork
- Is the asset identified? ;; No substantive right to swap it | No > No lease
- Does the customer get substantially // all of its benefits? | No > No lease
- Does the customer direct its use? ;; How, and for what purpose | No > No lease
- (end) A lease
```

<RealExample logos="wework" title="One building, with leases and services in it">

The contract does not have to use the word "lease". WeWork sells memberships for desks and offices, and in 2021 it treated most of them as a service. Where it had configured a space for one member, it concluded that the contract met the [definition of a lease](https://www.sec.gov/Archives/edgar/data/1813756/000181375622000003/R38.htm). Of its \$2.5 billion of membership and service revenue that year, about \$1.6 billion came from services and \$0.9 billion from leases ([Form 10-K for 2021](https://www.sec.gov/Archives/edgar/data/1813756/000181375622000003/R27.htm)). WeWork is the lessor there, but the question is the same from either side: does the customer control the use of one identified space?

</RealExample>

<MultipleChoice id="MCQ-FAR-00546">

Which of the following contracts contains a lease for Bear Co.?

- Polar supplies rail cars of a stated type and often swaps them at little cost
  > Polar can substitute the cars at any time and benefits from doing so, so its substitution right is substantive. Without an identified asset, the contract is a service.
- Polar delivers Bear's goods each day using whichever of its trucks it chooses
  > Polar decides which trucks to use, so no truck is identified, and Bear does not direct the use of any of them. Bear is buying a delivery service.
- [o] Bear uses five specified trucks for three years and decides their routes
  > The trucks are identified, and Bear directs how they are used and obtains substantially all of their benefits during the three years, so it controls their use.
- Bear buys 20% of a power plant's output, and Polar decides how the plant runs
  > A 20% share of output is not physically distinct and is not substantially all of the plant's capacity, and Polar directs how the plant is used.

A contract contains a lease if it conveys the right to control the use of an identified asset for a period of time. Control means the customer directs how and for what purpose the asset is used and obtains substantially all of its economic benefits. The truck contract is the only one with both an identified asset and a customer that controls its use.

</MultipleChoice>

---

## Lease and Non-Lease Components {/* #lease-and-non-lease-components */}

<Picture name="truck-repair" />

A contract may contain **lease components** (the right to use an asset) and **non-lease components** (services such as maintenance). Costs of the lessor such as property taxes and insurance are not separate components; payments for them are allocated to the lease and non-lease components.

The general rule is to separate each lease component and allocate the consideration based on relative standalone prices. As a **practical expedient**, a lessee may elect (by class of underlying asset) to combine lease and non-lease components into a single lease component.

Bear Co. leases office space for \$10,000 per month. The payment includes \$1,500 per month for common area maintenance (CAM). If Bear Co. elects the practical expedient, the entire \$10,000 is treated as a lease payment. Otherwise, Bear Co. allocates the \$10,000 between the lease and the CAM service based on relative standalone prices.

To allocate a payment, find what each component would cost on its own, and give each its share of the total. Kodiak Warehousing Co. pays \$60,000 at the end of each year for a warehouse and its maintenance. On its own, the warehouse would rent for \$54,000, and the maintenance would cost \$18,000:

| Component | Standalone Price | Share | Allocated |
|---|--:|--:|--:|
| Warehouse (lease) | \$54,000 | 75% | \$45,000 |
| Maintenance (service) | 18,000 | 25% | 15,000 |
| **Total** | **\$72,000** | **100%** | **\$60,000** |

Only the \$45,000 is a lease payment. The \$15,000 is expensed as the service is received.

The expedient saves that work, but it makes the lease larger. Over five years at 6%, the lease liability is \$189,556 when Kodiak separates the maintenance (\$45,000 × 4.212364) and \$252,742 when it does not (\$60,000 × 4.212364). That can even change the classification, which the next section explains. If the warehouse has a fair value of \$270,000, the payments are worth 70% of it in the first case and 94% in the second, past the 90% that makes a lease a finance lease.

```drawing
id: FIG-FAR-01710
# Combined, the same lease passes the 90% line
text: Two bars of the warehouse's $270,000 fair value, each with a line at 90%. With the maintenance separated, the lease payments are worth $189,556, or 70%. With it combined, they are worth $252,742, or 94%, which is past the line.
slide: far/11.8/combine/2
stack max=270000 Separated: 70% of the fair value
- gray 189556 $189,556
- (mark) 243000 90%
stack max=270000 Combined: 94%
- green 252742 $252,742
- (mark) 243000 90%
```

<MultipleChoice id="MCQ-FAR-00547">

On January 1, Year 1, Bear Co. leases equipment for five years, paying \$50,000 at the end of each year for the equipment and its maintenance, which have standalone prices of \$48,000 and \$12,000 a year. Bear has not elected the practical expedient to combine lease and non-lease components. The implicit rate is not readily determinable. Present value factors for five periods at Bear's 5% incremental borrowing rate are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 4.329477 |
| Present value of an annuity due of \$1 | 4.545951 |

What amount should Bear record as its lease liability at commencement?

- [o] \$173,179
  > Bear allocates \$40,000 of each payment to the lease (\$50,000 × \$48,000 ÷ \$60,000), and \$40,000 × 4.329477 = \$173,179.
- \$181,838
  > This uses the annuity due factor. Bear pays at the end of each year, so the ordinary annuity factor applies.
- \$207,815
  > This discounts the \$48,000 standalone price of the lease instead of the part of Bear's actual payment allocated to it. Bear's \$50,000 payment is split in proportion to the standalone prices.
- \$216,474
  > This treats the whole \$50,000 payment as a lease payment, which would be right only if Bear had elected the practical expedient. Without it, the maintenance component is separated.

Without the practical expedient, Bear allocates each \$50,000 payment between the lease and the maintenance in proportion to their standalone prices: 48/60 to the lease (\$40,000) and 12/60 to maintenance (\$10,000). The lease liability is the present value of the lease component only: \$40,000 × 4.329477 = \$173,179. The \$10,000 a year for maintenance is expensed as the service is received.

</MultipleChoice>

---

## Classification: Finance vs. Operating Lease (OWNES) {/* #classification-finance-vs-operating-lease-ownes */}

A lessee classifies a lease as a **finance lease** if it meets **any one** of the five OWNES criteria. Each criterion asks, in a different way, whether the lessee has effectively bought the asset:

| Letter | Criterion | Test |
|---|---|---|
| **O** | Ownership transfer | Title transfers to the lessee by the end of the lease |
| **W** | Written purchase option | Lessee has a purchase option it is reasonably certain to exercise |
| **N** | Ninety percent | Present value (PV) of lease payments plus any residual value guaranteed by the lessee not already reflected in the lease payments ≥ 90% of the asset's fair value |
| **E** | Economic life | Lease term ≥ 75% of the asset's remaining economic life |
| **S** | Specialized asset | Asset is so specialized it has no alternative use to the lessor at the end of the lease |

<Picture name="railcars" />

If **none** of the criteria are met, the lease is an **operating lease**. (U.S. GAAP says "substantially all" and "major part"; 90% and 75% are the commonly used thresholds. The economic life test is skipped when the lease begins at or near the end of the asset's economic life, commonly read as its last 25%. A 5-year lease of rail cars that last 40 years and have 5 left covers all of their remaining life, but the test does not apply to it.) Both kinds of leases put a **right-of-use (ROU) asset** and a **lease liability** on the balance sheet. The difference is in how expense is recognized.

<MultipleChoice id="MCQ-FAR-00548">

Bear Co. leases a machine from Polar Co. The machine has a fair value of \$200,000 and a remaining economic life of 10 years, and title stays with Polar at the end of the lease. Which of the following facts, by itself, would require Bear to classify the lease as a finance lease?

- The lease term is seven years, and Bear has no option to renew
  > Seven years is 70% of the machine's remaining economic life, short of a major part (commonly 75%), so this fact alone does not make the lease a finance lease.
- [o] The machine is built to Bear's design and has no other use to Polar
  > An asset so specialized that it has no alternative use to the lessor at the end of the lease meets the specialized asset criterion, and any one criterion makes the lease a finance lease.
- The present value of the lease payments is \$170,000
  > That is 85% of the machine's fair value, short of substantially all (commonly 90%), so this fact alone does not make the lease a finance lease.
- Bear may buy the machine at the end of the lease at its fair value then
  > An option priced at fair value gives Bear no economic reason to exercise it, so it is not a purchase option Bear is reasonably certain to exercise.

A lessee classifies a lease as a finance lease if it meets any one of five criteria: ownership transfers, a purchase option the lessee is reasonably certain to exercise, a lease term that is a major part of the remaining economic life, payments (plus any residual value the lessee guarantees) worth substantially all of the fair value, or an asset so specialized that it has no alternative use to the lessor. Only the specialized machine meets one. The term and the payments fall short of the thresholds commonly used (75% and 90%), and a fair value purchase option gives no reason to expect exercise.

```drawing
id: FIG-FAR-00538
# The term and the payments fall just short
text: Bars to compare. Term: 70% of the life: Seven of 10 years and 75%. Payments: 85% of fair value: $170,000 of $200,000 and 90%. The special design needs no threshold. Alone, it makes the lease a finance lease.
stack max=100 Term: 70% of the life
- gray 70 Seven of 10 years
- (mark) 75 75%
stack max=100 Payments: 85% of fair value
- gray 85 $170,000 of $200,000
- (mark) 90 90%
small The special design needs no threshold. Alone, it makes the lease a finance lease.
```

</MultipleChoice>

---

## Measuring the Lease Liability and ROU Asset {/* #measuring-the-lease-liability-and-rou-asset */}

At the commencement date, the lessee measures the **lease liability** at the present value of the lease payments not yet paid. Three inputs drive the calculation: the lease term, the lease payments, and the discount rate.

### Lease Term {/* #lease-term */}

The lease term is the **noncancelable period**, plus periods covered by an **option to extend** that the lessee is reasonably certain to exercise, plus periods covered by an **option to terminate** that the lessee is reasonably certain **not** to exercise. Periods covered by an option to extend (or not to terminate) that is controlled solely by the **lessor** are also included in the lease term, because the lessee cannot unilaterally avoid those periods.

### Lease Payments {/* #lease-payments */}

Lease payments include:

- Fixed payments (including **in-substance fixed payments**), less any lease incentives receivable
- Variable payments that depend on an **index or rate**
- The exercise price of a purchase option the lessee is reasonably certain to exercise
- Termination penalties, if the lease term reflects the lessee exercising a termination option
- Amounts **probable of being owed** under residual value guarantees

Four items deserve a closer look, because the exam tests them by name.

**In-substance fixed payments and minimum payment floors.** Payments that look variable in form but have no real variability are **in-substance fixed payments** and belong in the lease liability at commencement. A common example is a **minimum payment floor**, such as retail rent equal to 3% of annual sales with a minimum of \$50,000 per year, or an annual rent escalator equal to the greater of 2% and the CPI increase. The unavoidable floor (\$50,000 per year, or the 2% annual step-up) is included in the lease liability; only the variable excess above the floor is excluded and expensed as incurred.

<Picture name="deed" />

**Purchase options.** An option's exercise price is included only if the lessee is **reasonably certain** to exercise it. If it is, the lease is also a finance lease (the W criterion), and the ROU asset is amortized over the asset's useful life rather than the lease term, because the lessee expects to keep the asset.

**Residual value guarantees.** In a residual value guarantee, the lessee promises the lessor that the asset will be worth at least a stated amount at the end of the lease and agrees to make up any shortfall. The lessee includes only the amount it **expects to owe**, not the full guaranteed amount. Grizzly Inc. guarantees that a leased truck will be worth \$10,000 at the end of the lease and expects it to be worth \$7,000. Grizzly includes the expected \$3,000 shortfall in its lease payments. (For the 90% classification test, by contrast, the full guaranteed amount is used.)

```drawing
id: FIG-FAR-00234
# One $10,000 guarantee counts as two different amounts
text: Two bars of the $10,000 guarantee. In the lease payments, only the $3,000 that Grizzly expects to owe is counted, because it expects the truck to be worth the other $7,000. In the 90% test, the whole $10,000 is counted.
slide: far/11.2/guar/2
stack max=10000 In the lease payments
- green 3000 $3,000 ;; Counted
- (hatch) 7000 $7,000 ;; What the truck should be worth
stack max=10000 In the 90% test
- green 10000 $10,000 ;; Counted
```

<RealExample logos="meta" title="A huge guarantee, and no liability recorded for it">

In October 2025, Meta agreed to lease a data center project in Louisiana. If it ends one of the leases or does not renew it, and the buildings are then worth less than a set amount, about \$28 billion in all, it may have to make up the difference. At the end of 2025, Meta said that such payments were "not probable and therefore, no liability has been recorded" ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/R14.htm)). The leases do not begin until 2029, so it had no lease liability for them yet either. What counts is the amount the lessee is likely to owe, not the size of the promise.

</RealExample>

<Picture name="price-basket" />

**Variable payments.** Payments that vary with an **index or rate**, such as rent adjusted annually for the consumer price index, are included using the index or rate at commencement. Later changes in the index are recognized in expense as they occur; the liability is not remeasured for them alone. Payments based on **usage or performance**, such as rent equal to a percentage of the lessee's sales, are **excluded** from the lease liability entirely and expensed as incurred.

<RealExample logos="mgm-resorts" title="A casino's rent that follows inflation after ten years">

MGM Resorts has leased the Bellagio, in Las Vegas, since November 2019. The first term is 30 years, with two options to renew for 10 years each. The rent rises 2% a year for the first 10 years. After that, it rises by "the greater of 2% and the CPI increase during the prior year," up to a cap ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/789570/000078957026000018/R19.htm)). So one contract raises the questions above: which renewal periods are reasonably certain, and which part of the rent is a floor that the lessee cannot avoid. Under the rules above, the 2% is a floor, and only inflation beyond it is variable.

</RealExample>

<MultipleChoice id="MCQ-FAR-00549">

On January 1, Year 1, Grizzly Inc. leases a machine with a 10-year economic life for five years, paying \$30,000 at the end of each year. Grizzly guarantees that the machine will be worth at least \$20,000 at the end of the lease and expects it to be worth \$14,000. The implicit rate is not readily determinable. Present value factors for five periods at Grizzly's 6% incremental borrowing rate are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.747258 |
| Present value of an ordinary annuity of \$1 | 4.212364 |

What amount should Grizzly record as its lease liability at commencement?

- \$126,371
  > This leaves out the residual value guarantee. The \$6,000 Grizzly expects to owe under it is a lease payment.
- [o] \$130,854
  > The five payments are worth \$126,371 (\$30,000 × 4.212364), and the \$6,000 shortfall Grizzly expects to pay at the end of the lease adds \$4,484 (\$6,000 × 0.747258).
- \$132,371
  > This adds the expected \$6,000 shortfall without discounting it. The shortfall is paid at the end of the fifth year, so it is discounted with the present value of \$1 factor.
- \$141,316
  > This includes the full \$20,000 guarantee. A lessee includes only the amount it expects to owe, the \$6,000 by which the guarantee exceeds the expected residual value; the full amount is used only in the 90% classification test.

The lease liability is the present value of the lease payments: the fixed payments plus the amount probable of being owed under the residual value guarantee. Grizzly expects the machine to be worth \$6,000 less than the guaranteed \$20,000, so it includes \$6,000: \$126,371 + \$4,484 = \$130,854 (\$130,854.47 before rounding). The machine's economic life matters for classification, not for measuring the liability.

</MultipleChoice>

### Discount Rate {/* #discount-rate */}

The lessee uses the rate **implicit in the lease** if it is readily determinable. Otherwise, it uses its **incremental borrowing rate**. A lessee that is not a public business entity may elect, by class of underlying asset, to use a risk-free rate instead.

<MultipleChoice id="MCQ-FAR-00550">

On January 1, Year 1, Kodiak Partners, which is not a public business entity, leases equipment for five years, paying \$40,000 at the end of each year. The lessor's implicit rate of 6% is not known to Kodiak, whose incremental borrowing rate is 8%. Kodiak has not elected to use the risk-free rate, which is 4%. Present value factors for five periods are:

| Factor | 4% | 6% | 8% |
|---|---:|---:|---:|
| Present value of an ordinary annuity of \$1 | 4.451822 | 4.212364 | 3.992710 |
| Present value of an annuity due of \$1 | 4.629895 | 4.465106 | 4.312127 |

What amount should Kodiak record as its lease liability at commencement?

- [o] \$159,708
  > The implicit rate is not readily determinable to Kodiak, and it has not elected the risk-free rate, so it discounts at its 8% incremental borrowing rate: \$40,000 × 3.992710.
- \$168,495
  > This uses the lessor's 6% implicit rate. A lessee uses the implicit rate only when it is readily determinable, and Kodiak does not know it.
- \$172,485
  > This uses the annuity due factor, as if each payment were made at the start of a year. The payments come at the end of each year, so the ordinary annuity factor applies.
- \$178,073
  > This uses the 4% risk-free rate. A lessee that is not a public business entity may use it only if it elects to, by class of asset, and Kodiak has not.

The lessee discounts the lease payments at the rate implicit in the lease when that rate is readily determinable, and otherwise at its incremental borrowing rate. A lessee that is not a public business entity may elect a risk-free rate instead, but Kodiak has not. The liability is \$40,000 × 3.992710 = \$159,708 (\$159,708.40 before rounding).

```drawing
id: FIG-FAR-00540
# Which rate discounts the payments
text: Questions in order. Is the rate implicit in the lease known? If yes: That rate: 6%. Was the risk-free rate elected? If yes: That rate: 4%. At the end: Kodiak's own borrowing rate: 8%.
fork
- Is the rate implicit in the lease known? | Yes > That rate: 6%
- Was the risk-free rate elected? | Yes > That rate: 4%
- (end) Kodiak's own borrowing rate: 8%
```

</MultipleChoice>

### The ROU Asset {/* #the-rou-asset */}

The **ROU asset** starts at the amount of the lease liability, adjusted for three items: add lease payments made at or before commencement and **initial direct costs** (incremental costs of obtaining the lease, such as commissions), and subtract **lease incentives** received.

The first adjustment matters whenever payments are due at the **start** of each period. Kodiak Partners leases a machine for 3 years at \$10,000 per year, paid each January 1, and its discount rate is 10%. The first payment is made at commencement, so the lease liability is the PV of the two remaining payments, \$17,355 (\$10,000 × 1.73554). The ROU asset is \$27,355: the \$17,355 liability plus the \$10,000 paid at commencement, which equals the PV of all three payments as an annuity due.

```drawing
id: FIG-FAR-00235
# The first payment is in the asset, but not in the liability
text: A timeline and a bar. Kodiak pays $10,000 at the start of each of three years. The first payment is made at commencement, and the other two are still to come. The ROU asset of $27,355 is the $10,000 paid at commencement and the $17,355 lease liability, the present value of the other two.
slide: far/11.2/due/3
timeline 0..3 pad=0
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- year gray 2..3 Year 3
- 0.02 w=380 $10,000 ;; Paid at commencement
- 1.01 w=380 $10,000 ;; Still to come
- 2.01 w=380 $10,000 ;; Still to come
stack max=27355 The ROU asset: $27,355
- gray 10000 $10,000 ;; Paid at commencement
- green 17355 $17,355 ;; The lease liability
[phone]
timeline 0..3
- 0 Start of Year 1 ;; $10,000, paid at commencement
- 1 Start of Year 2 ;; $10,000, still to come
- 2 Start of Year 3 ;; $10,000, still to come
stack max=27355 The ROU asset: $27,355
- gray 10000 $10,000 ;; Paid at commencement
- green 17355 $17,355 ;; The lease liability
```

<MultipleChoice id="MCQ-FAR-00551">

On January 1, Year 1, Grizzly Inc. leases equipment for six years, paying \$50,000 each January 1, beginning at commencement. It also pays a \$4,000 broker's commission to arrange the lease and receives a \$10,000 cash incentive from the lessor. The implicit rate is not readily determinable. Present value factors for six periods at Grizzly's 7% incremental borrowing rate are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 4.766540 |
| Present value of an annuity due of \$1 | 5.100197 |

What amount should Grizzly record as its right-of-use asset at commencement?

- \$205,010
  > This is the lease liability after the first payment. The ROU asset also includes the payment made at commencement and the initial direct costs, less the incentive.
- \$232,327
  > This uses the ordinary annuity factor (\$50,000 × 4.766540 = \$238,327, plus the \$4,000 commission, less the \$10,000 incentive), as if payments came at year-end. Grizzly pays at the start of each year, so the annuity due factor applies.
- [o] \$249,010
  > The present value of all six payments, \$255,010 (\$50,000 × 5.100197), plus the \$4,000 commission, less the \$10,000 incentive.
- \$259,010
  > This adds the commission but does not subtract the lease incentive received, which reduces the ROU asset.

The lease liability is the present value of the payments not yet made: \$255,010 - \$50,000 = \$205,010. The ROU asset starts at that liability, adds the \$50,000 paid at commencement and the \$4,000 of initial direct costs, and subtracts the \$10,000 incentive: \$205,010 + \$50,000 + \$4,000 - \$10,000 = \$249,010. Classification does not matter here, because operating and finance leases are measured the same way at commencement.

```drawing
id: FIG-FAR-00541
# The asset starts at the liability, and then moves
text: A running total: Lease liability, $205,010; paid at commencement, plus $50,000; broker's commission, plus $4,000; incentive received, minus $10,000; ROU asset, $249,010.
bridge h=360 min=190000 $
- (start) Lease // liability | 205010
- Paid at // commencement | +50000
- Broker's // commission | +4000
- Incentive // received | -10000
- (total) ROU asset | 249010
small The columns start at $190,000.
[phone]
table | Amount
- Lease liability | $205,010
- Paid at commencement | 50,000
- Broker's commission | 4,000
- Incentive received | (10,000)
- (total) ROU asset | $249,010
```

</MultipleChoice>

#### What Counts as an Initial Direct Cost {/* #what-counts-as-an-initial-direct-cost */}

<Picture name="truck-broker" />

Initial direct costs are only the **incremental** costs of a lease: costs that would not have been incurred if the lease had not been obtained. A commission paid to a broker for arranging the lease qualifies, and so does a payment to an existing tenant to give up its lease so the new lease can be signed. Costs the lessee would have incurred whether or not the lease was signed do not qualify, even when they relate to it: legal and tax advice, the cost of negotiating the terms, and the salaries and overhead of the lessee's own employees who worked on the deal. Those costs are expensed as incurred, and they never enter the ROU asset.

Panda Industries pays a \$12,000 broker commission that is due only if the lease is signed, \$5,000 to its attorneys for negotiating and drafting the lease, and \$3,000 of salary for the hours its facilities manager spent on the deal. Only the \$12,000 commission is an initial direct cost, added to the ROU asset and spread over the lease term with it. The other \$8,000 is expensed as incurred.

<MultipleChoice id="MCQ-FAR-00552">

Kodiak Partners leases office space for six years and records a lease liability of \$300,000. To obtain the lease, Kodiak paid a broker a \$15,000 commission, due only if the lease was signed, and paid its attorneys \$6,000 for negotiating the terms. It also allocates \$4,000 of its real estate staff's salaries to time spent on the lease. What amount should Kodiak record as its right-of-use asset at commencement?

- [o] \$315,000
  > The \$300,000 lease liability plus the \$15,000 commission, the only cost Kodiak would not have incurred had the lease not been signed.
- \$319,000
  > This adds the allocated salaries. Kodiak would have paid its staff whether or not the lease was signed, so their time is not an incremental cost.
- \$321,000
  > This adds the legal fees for negotiating the terms. Costs of negotiating a lease are incurred whether or not it is signed, so they are expensed.
- \$325,000
  > This adds every cost related to the lease. Only incremental costs, such as the broker's commission, are initial direct costs.

Initial direct costs are the incremental costs of obtaining a lease, costs that would not have been incurred had the lease not been obtained. The broker's commission, payable only if the lease was signed, qualifies; the legal fees for negotiating and the allocated staff salaries would have been incurred anyway. The right-of-use asset is \$300,000 + \$15,000 = \$315,000, and the other \$10,000 is expensed as incurred.

</MultipleChoice>

---

## Lessee Operating Lease Accounting {/* #lessee-operating-lease-accounting */}

Under an operating lease, the lessee recognizes a **single lease cost on a straight-line basis** over the lease term.

<Picture name="forklift" />

Polar Co. leases equipment for 5 years beginning January 1. Annual payments of \$24,000 are due at the **end** of each year, and the incremental borrowing rate is 6%. The equipment has a fair value of \$150,000 and an economic life of 10 years. The lease term is only 50% of the economic life, the PV of the payments (computed below) is about 67% of fair value, and none of the other criteria applies, so this is an operating lease.

### Initial Measurement {/* #initial-measurement */}

$$
\text{PV of Lease Payments} = \$24{,}000 \times \frac{1 - (1.06)^{-5}}{0.06} = \$24{,}000 \times 4.21236 = \$101{,}097
$$

```journal
Dr. Right-of-use asset[a]     101,097
    Cr. Lease liability[l]            101,097
```

### Year 1: Payment and Expense {/* #year-1-payment-and-expense */}

Straight-line lease expense is \$24,000 per year (\$120,000 total payments ÷ 5 years). Behind that single expense, the liability is still accounted for like a loan:

- Interest on the lease liability: \$101,097 × 6% = \$6,066
- Lease liability reduction: \$24,000 payment - \$6,066 interest = \$17,934
- ROU asset amortization (the plug that keeps total expense straight-line): \$24,000 - \$6,066 = \$17,934

Record the payment and the straight-line lease expense:

```journal
Dec 31
Dr. Lease expense[x]           24,000
    Cr. Cash[a]                        24,000
```

Then reduce the lease liability and the ROU asset by the same amount:

```journal
Dec 31
Dr. Lease liability[l]         17,934
    Cr. Right-of-use asset[a]          17,934
```

At the end of Year 1, both the lease liability and the ROU asset are \$83,163 (\$101,097 - \$17,934). Because the payments are level and there is no prepaid rent, lease incentive, or initial direct cost, the two balances stay equal throughout the lease.

Each later year works the same way. The interest shrinks as the liability is paid down, the ROU asset amortization grows by the same amount, and lease expense never moves:

```drawing
id: FIG-FAR-00236
# The two parts change, and the expense stays at $24,000
text: Stacked columns of Polar's lease expense, $24,000 in each of five years. Interest on the liability is $6,066 in Year 1, then $4,990, $3,849, $2,640, and $1,358. ROU asset amortization is the rest: $17,934 in Year 1, then $19,010, $20,151, $21,360, and $22,642.
slide: far/11.3/plug/3
columns h=400 $ stacked
- (legend) green ROU asset amortization
- (legend) gray Interest on the liability
- Year 1 | 17934 | 6066
- Year 2 | 19010 | 4990
- Year 3 | 20151 | 3849
- Year 4 | 21360 | 2640
- Year 5 | 22642 | 1358
[phone]
columns h=400 $ stacked
- (legend) green ROU asset amortization
- (legend) gray Interest on the liability
- Year 1 | 17.9 | 6.1
- Year 2 | $19.0 | $5.0
- Year 3 | 20.2 | 3.8
- Year 4 | 21.4 | 2.6
- Year 5 | 22.6 | 1.4
small In thousands of dollars
```

Initial direct costs and lease incentives change the straight-line amount, because the single lease cost spreads the **total cost of the lease** evenly over its term. If Polar had also paid a \$5,000 commission to arrange the lease, the ROU asset would start at \$106,097, and lease cost would be \$25,000 per year (\$120,000 of payments plus the \$5,000 commission, divided by 5 years). Variable payments that are not in the lease liability, such as usage-based rent, are added to lease cost in the period they are incurred.

<MultipleChoice id="MCQ-FAR-00553">

On January 1, Year 1, Polar Co. leases retail space for four years under an operating lease, paying a \$2,000 commission to obtain it. Payments, due each December 31, are \$40,000 for Year 1, \$42,000 for Year 2, \$44,000 for Year 3, and \$46,000 for Year 4, plus 1% of annual sales above \$1,000,000. Year 1 sales were \$1,250,000. Polar's incremental borrowing rate is 6%. What amount should Polar report as lease cost for Year 1?

- \$42,500
  > This is the rent Polar paid in Year 1, the \$40,000 fixed payment plus \$2,500 of sales-based rent. An operating lease's fixed cost, including the commission, is recognized on a straight-line basis, not as paid.
- \$43,500
  > This is the straight-line cost of the fixed payments and the commission, but it leaves out the \$2,500 of sales-based rent, which is added to lease cost in the period it is incurred.
- \$45,500
  > This spreads only the fixed payments (\$172,000 ÷ 4 = \$43,000) and adds the variable rent. The commission is an initial direct cost, part of the total cost spread over the term.
- [o] \$46,000
  > The \$172,000 of fixed payments plus the \$2,000 commission, spread evenly over four years, gives \$43,500, and the \$2,500 of sales-based rent is added to it.

An operating lease's single lease cost spreads the total fixed cost of the lease, including initial direct costs, evenly over the term: (\$172,000 + \$2,000) ÷ 4 = \$43,500. Rent based on sales is not a lease payment; it is left out of the lease liability and added to lease cost when incurred: 1% × (\$1,250,000 - \$1,000,000) = \$2,500. Year 1 lease cost is \$43,500 + \$2,500 = \$46,000. The 6% rate measures the liability and the ROU asset, but it does not change the straight-line cost.

</MultipleChoice>

### Uneven Payments and the ROU Asset {/* #uneven-payments-and-the-rou-asset */}

<Picture name="truck-steps" />

In the Polar example the payments are level, so the ROU asset and the lease liability stay equal. When payments rise or fall over the term, the two drift apart, because the straight-line lease cost no longer matches the cash paid. The liability is still accounted for like a loan: interest increases it and payments reduce it. The ROU asset is amortized by whatever amount keeps total cost straight-line, the straight-line lease cost minus the interest on the liability for the period. As a result, the ROU asset equals the lease liability minus any **accrued rent** (straight-line cost recognized so far in excess of payments) or plus any **prepaid rent** (payments in excess of cost), adjusted for any unamortized initial direct costs and lease incentives.

Grizzly Inc. leases equipment for three years under an operating lease, paying \$20,000, \$30,000, and \$40,000 at the end of Years 1, 2, and 3. At 5%, the lease liability and ROU asset start at \$80,812. Straight-line lease cost is \$90,000 ÷ 3 = \$30,000 a year.

| Year 1 | Lease Liability | ROU Asset |
|---|--:|--:|
| Commencement | \$80,812 | \$80,812 |
| Interest (5%) | 4,041 | |
| Payment | (20,000) | |
| Amortization (\$30,000 - \$4,041) | | (25,959) |
| End of Year 1 | \$64,853 | \$54,853 |

Grizzly has recognized \$30,000 of cost but paid only \$20,000, so it has \$10,000 of accrued rent, and the ROU asset is \$10,000 below the liability. The combined Year 1 journal entry shows all four accounts at once:

```journal
Dec 31, Year 1
Dr. Lease expense[x]           30,000
Dr. Lease liability[l]         15,959
    Cr. Right-of-use asset[a]          25,959
    Cr. Cash[a]                        20,000
```

The debit to `Lease liability` (\$15,959) is the Year 1 cash payment minus Year 1 interest (\$20,000 - \$4,041), and the credit to `Right-of-use asset` (\$25,959) is straight-line lease cost minus interest (\$30,000 - \$4,041). (If a year's cash payment were smaller than interest, `Lease liability` would be credited instead, increasing the liability.)

```drawing
id: FIG-FAR-00237
# Accrued rent keeps the asset $10,000 below the liability
text: A line chart of Grizzly's lease liability and ROU asset. Both start at $80,812. At the end of Year 1, the liability is $64,853 and the asset $54,853. At the end of Year 2, they are $38,096 and $28,096. Both are zero at the end of Year 3, when the last and largest payment has been made.
slide: far/11.3/rise/4
chart h=500 x=0..3 y=0..90000:30000 $ xt="0 Start, 1 Year 1, 2 Year 2, 3 Year 3"
- line dark 0,80812 1,64853 2,38096 3,0 at=1.9,68000 ;; Lease liability
- line green 0,80812 1,54853 2,28096 3,0 at=0.35,38000 ;; ROU asset
```

When the rent falls over the term, the gap goes the other way. Grizzly Fitness Inc. rents a studio for four years under an operating lease at 6%, paying \$60,000, \$50,000, \$40,000, and \$30,000 at the end of each year. The cost is \$180,000 ÷ 4 = \$45,000 a year. In Year 1, Grizzly pays \$15,000 more than that, which is prepaid rent, so at year-end the ROU asset (\$122,958) is \$15,000 above the liability (\$107,958).

In a rent-free year, the liability grows. Suppose that the studio's rent is nothing in Year 1 and \$60,000 at the end of each of Years 2 through 4, which is \$180,000 again. The liability starts at \$151,303, adds \$9,078 of interest with no payment to cover it, and ends Year 1 at \$160,381. The ROU asset is still amortized, by \$45,000 - \$9,078 = \$35,922, and ends at \$115,381, because Year 1 costs \$45,000 like every other year.

<RealExample logos="wework" title="Months of free rent that still had a cost">

Most of WeWork's building leases gave it months of free rent and a rent that rose later. In 2019, the rent it owed for the year was about \$1.87 billion. Spreading all of the rent over the whole lease terms added \$0.92 billion, and money from its landlords took off \$0.24 billion, so the cost of its leases was \$2.55 billion ([Form 10-K for 2021](https://www.sec.gov/Archives/edgar/data/1813756/000181375622000003/R28.htm)).

</RealExample>

<RealExample logos="new-york-knicks" title="Rent that rises, and a lease cost that does not">

<Picture name="stadium-seats" />

The New York Knicks and the New York Rangers play their home games at Madison Square Garden under [leases](https://www.sec.gov/Archives/edgar/data/1636519/000162828026056812/R18.htm) that run through June 30, 2055, with rent that rises 3% a year. The company that owned both teams still reported the same lease cost, \$67.6 million, in each of fiscal 2024, 2025, and 2026 ([Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/1636519/000162828026056812/R28.htm)). The fiscal 2026 rent was only about \$45 million, which we worked out from the terms of the leases, so rent was still accruing.

</RealExample>

<MultipleChoice id="MCQ-FAR-00554">

On January 1, Year 1, Bear Co. leased a warehouse for four years under an operating lease and recorded a lease liability and right-of-use asset of \$89,149. Payments, due each December 31, are \$40,000 for Year 1, \$30,000 for Year 2, \$20,000 for Year 3, and \$10,000 for Year 4. The incremental borrowing rate is 6%. What amount should Bear report as the right-of-use asset in its December 31, Year 1, balance sheet?

- \$39,498
  > This subtracts the \$15,000 difference from the liability, as if it were accrued rent. Bear has paid more than the straight-line cost, so the difference is prepaid rent, which is added.
- \$54,498
  > This is the lease liability. With uneven payments, the right-of-use asset and the liability differ by the prepaid or accrued rent.
- \$64,149
  > This amortizes the right-of-use asset by the full \$25,000 straight-line cost. In an operating lease, amortization is the straight-line cost less the interest on the liability.
- [o] \$69,498
  > Amortization is the \$25,000 straight-line cost less \$5,349 of interest, or \$19,651, so the asset is \$89,149 - \$19,651.

Straight-line lease cost is \$100,000 ÷ 4 = \$25,000 a year. Interest on the liability is \$89,149 × 6% = \$5,349, so the liability ends Year 1 at \$89,149 + \$5,349 - \$40,000 = \$54,498. The right-of-use asset is amortized by \$25,000 - \$5,349 = \$19,651, to \$69,498. Bear has paid \$15,000 more than the cost it has recognized, and the asset equals the liability plus that \$15,000 of prepaid rent.

```drawing
id: FIG-FAR-00544
# Rent paid ahead leaves the asset above the liability
text: A table. January 1, Liability: $89,149; ROU asset: $89,149. Interest, Liability: 5,349. Payment, Liability: (40,000). Amortization, ROU asset: (19,651). December 31, Liability: $54,498; ROU asset: $69,498. The asset is $15,000 higher: the $40,000 paid, less the $25,000 of cost.
table | Liability | ROU asset
- January 1 | $89,149 | $89,149
- Interest | 5,349 |
- Payment | (40,000) |
- Amortization | | (19,651)
- (total) December 31 | $54,498 | __$69,498__
small The asset is $15,000 higher: the $40,000 paid, less the $25,000 of cost.
```

</MultipleChoice>

### Impairment of the ROU Asset {/* #impairment-of-the-rou-asset */}

An ROU asset is a long-lived asset, so it is tested for impairment under the same rules as property and equipment. When events suggest its carrying amount may not be recoverable, such as a decision to close a leased store, the lessee compares the undiscounted cash flows of the asset group with its carrying amount and, if they fall short, writes the assets down to fair value. Impairment reduces the ROU asset only. The lease liability still equals the present value of the remaining payments and does not change. Under U.S. GAAP, once an ROU asset is impaired, the impairment loss is **never reversed**, even if the asset's fair value or expected cash flows later recover.

<RealExample logos="dropbox" title="Offices written down, and rent still owed">

<Picture name="home-office" />

In late 2020, Dropbox made remote work its main way of working and planned to sublet part of its offices. It wrote down its ROU assets by about \$216 million and other lease-related assets, such as leasehold improvements, by about \$182 million. The rent was still owed: its operating lease liabilities were about \$848 million at the end of the year ([Form 10-K for 2020](https://www.sec.gov/Archives/edgar/data/1467623/000146762321000012/R17.htm)).

</RealExample>

Xponential Fitness, which has several brands of fitness studios, left some of its studios and wrote down the ROU assets of their leases by \$7.0 million in 2024 and \$6.8 million in 2025. At the end of 2025, its ROU assets were \$13.7 million, and its lease liabilities were still \$18.9 million ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1802156/000180215626000016/R18.htm)).

For an operating lease, impairment also breaks the single flat lease cost pattern. From the date of impairment forward, the lessee amortizes the reduced ROU asset on a **straight-line basis** over the remaining lease term (unless another systematic basis is more representative) and adds the effective-interest accretion on the lease liability to arrive at each period's single operating lease cost. Because interest declines as the liability is paid down while amortization stays straight-line, total operating lease cost becomes front-loaded, like a finance lease's.

At the end of Year 2 of a five-year operating lease, Polar Co. closes a store whose lease is tested as its own asset group. The ROU asset and the lease liability are each \$62,000, and the discount rate is 6%. The undiscounted cash flows fall short of the asset's carrying amount, and its fair value is \$24,000, so Polar recognizes a \$38,000 impairment loss. In Year 3, lease cost is \$8,000 of amortization (\$24,000 ÷ 3) plus \$3,720 of interest (\$62,000 × 6%), or \$11,720.

The interest comes from the liability, which did not change, and not from the written-down asset. Taking 6% of \$24,000 would give \$9,440, which is too low. As the liability is paid down by \$23,195 of rent at the end of each year, the interest falls to \$2,552 in Year 4 and \$1,313 in Year 5, so lease cost falls to \$10,552 and \$9,313. Impairment moves cost into an earlier year but adds none: the loss and the three years of cost (\$38,000 + \$11,720 + \$10,552 + \$9,313) come to \$69,585, exactly the three payments that were left.

```drawing
id: FIG-FAR-01711
# After the write-down, the cost is no longer flat
text: Stacked columns of Polar's lease cost. In Years 1 and 2, amortization and interest always add up to $23,195. At the end of Year 2, the ROU asset is written down. After that, amortization is $8,000 every year, and interest shrinks from $3,720 in Year 3 to $2,552 and $1,313, so the cost is $11,720, $10,552, and $9,313. The $38,000 impairment loss of Year 2 is not in the columns.
slide: far/11.9/after/3
columns h=400 $ stacked
- (legend) green ROU asset amortization
- (legend) gray Interest on the liability
- Year 1 | 17333 | 5862
- Year 2 | 18373 | 4822
- Year 3 | 8000 | 3720
- Year 4 | 8000 | 2552
- Year 5 | 8000 | 1313
small Without the impairment loss of Year 2
[phone]
columns h=400 $ stacked
- (legend) green ROU asset amortization
- (legend) gray Interest on the liability
- Year 1 | 17.3 | 5.9
- Year 2 | 18.4 | 4.8
- Year 3 | 8.0 | 3.7
- Year 4 | 8.0 | 2.6
- Year 5 | 8.0 | 1.3
small In thousands of dollars, without the impairment loss of Year 2
```

<MultipleChoice id="MCQ-FAR-00555">

At December 31, Year 3, Bear Co.'s operating lease has three annual year-end payments of \$50,000 left and a lease liability and right-of-use asset of \$131,216 each, at a discount rate of 7%. On that date Bear writes the asset down to its fair value of \$75,000 for impairment, and it amortizes the rest straight-line. What amount should Bear report as lease cost for Year 4?

- \$25,000
  > This is the amortization of the impaired asset alone (\$75,000 ÷ 3). After an impairment, lease cost also includes interest on the lease liability.
- \$30,250
  > This computes interest on the \$75,000 asset. Interest accrues on the lease liability, which the impairment does not reduce: \$131,216 × 7% = \$9,185.
- [o] \$34,185
  > Amortization of \$25,000 (\$75,000 over the 3 remaining years) plus \$9,185 of interest on the \$131,216 lease liability.
- \$50,000
  > This keeps the straight-line cost equal to the annual payment. After an impairment, an operating lease's cost is amortization of the remaining asset plus interest on the liability.

The impairment reduces the right-of-use asset to \$75,000 but leaves the lease liability at \$131,216, the present value of the three remaining payments. From Year 4 on, lease cost has two parts: straight-line amortization of the remaining asset, \$75,000 ÷ 3 = \$25,000, and interest on the liability, \$131,216 × 7% = \$9,185. Year 4 lease cost is \$34,185.

```drawing
id: FIG-FAR-00545
# The asset is written down, but the liability is not
text: Bars to compare. Lease liability: $131,216 (7% interest: $9,185). Right-of-use asset: $75,000 (a third each year: $25,000) and $56,216 (impairment loss).
stack max=131216 Lease liability
- gray 131216 $131,216 ;; 7% interest: $9,185
stack max=131216 Right-of-use asset
- green 75000 $75,000 ;; A third each year: $25,000
- (hatch) 56216 $56,216 ;; Impairment loss
```

</MultipleChoice>

---

## Lessee Finance Lease Accounting {/* #lessee-finance-lease-accounting */}

<Picture name="truck-loan" />

Under a finance lease, the lessee recognizes **two separate expenses**: amortization of the ROU asset and interest on the lease liability. Because interest is highest when the liability is largest, total expense is higher in the early years (front-loaded).

Grizzly Inc. enters a 4-year finance lease on January 1 for a machine with a fair value of \$80,000. Annual payments are \$22,000 at the end of each year. The rate implicit in the lease is 5%.

### Initial Measurement {/* #initial-measurement-1 */}

$$
\text{PV} = \$22{,}000 \times \frac{1 - (1.05)^{-4}}{0.05} = \$22{,}000 \times 3.54595 = \$78{,}011
$$

The PV is 97.5% of the machine's \$80,000 fair value, so the 90% test is met and the lease is a finance lease.

```journal
Dr. Right-of-use asset[a]      78,011
    Cr. Lease liability[l]             78,011
```

### Year 1 {/* #year-1 */}

- **Interest expense:** \$78,011 × 5% = \$3,901
- **Lease liability reduction:** \$22,000 - \$3,901 = \$18,099

```journal
Dr. Interest expense[x]         3,901
Dr. Lease liability[l]         18,099
    Cr. Cash[a]                        22,000
```

**ROU asset amortization** is usually straight-line over the lease term (or the asset's useful life, if that is shorter). If ownership transfers or a purchase option is reasonably certain to be exercised, the asset is amortized over its useful life instead.

$$
\frac{\$78{,}011}{4} = \$19{,}503
$$

```journal
Dr. Amortization expense[x]    19,503
    Cr. Right-of-use asset[a]          19,503
```

Total Year 1 expense is \$23,404 (\$3,901 + \$19,503), more than the \$22,000 cash payment. That is the front-loading effect.

<MultipleChoice id="MCQ-FAR-00556">

On January 1, Year 1, Grizzly Inc. leases a specialized machine with an 8-year useful life under a five-year finance lease, paying \$40,000 at the end of each year. Title does not transfer, and there is no purchase option. The implicit rate, 7%, is known to Grizzly, and the present value of an ordinary annuity of \$1 at 7% for five periods is 4.100197. What amount should Grizzly report as total expense on the lease for Year 1?

- \$31,982
  > This amortizes the right-of-use asset over the machine's 8-year useful life. Without a transfer of title or a reasonably certain purchase option, Grizzly will not keep the machine, so it amortizes over the 5-year lease term.
- \$32,802
  > This is the amortization of the right-of-use asset alone. A finance lease also produces interest expense on the lease liability.
- \$40,000
  > This is the straight-line expense of an operating lease, equal to the annual payment. A finance lease reports interest and amortization separately, and their total is higher in the early years.
- [o] \$44,283
  > Interest of \$11,481 (\$164,008 × 7%) plus amortization of \$32,802 (\$164,008 ÷ 5) on the right-of-use asset.

The lease liability and the right-of-use asset start at \$40,000 × 4.100197 = \$164,008. Year 1 interest is \$164,008 × 7% = \$11,481. The right-of-use asset is amortized straight-line over the shorter of the lease term and the useful life, here the 5-year term: \$164,008 ÷ 5 = \$32,802. Total Year 1 expense is \$11,481 + \$32,802 = \$44,283, more than the \$40,000 payment, because a finance lease front-loads expense.

```drawing
id: FIG-FAR-00546
# In Year 1, the expense is more than the payment
text: Bars to compare. Paid: $40,000. Expense: $44,283: $32,802 (amortization) and $11,481 (interest).
stack max=44283 Paid
- gray 40000 $40,000
stack max=44283 Expense: $44,283
- dark 32802 $32,802 ;; Amortization
- green 11481 $11,481 ;; Interest
```

</MultipleChoice>

### Amortization Schedule {/* #amortization-schedule */}

| Year | Beg. Liability | Interest (5%) | Payment  | Principal | End Liability |
| ---- | -------------: | ------------: | -------: | --------: | ------------: |
| 1    | \$78,011       | \$3,901       | \$22,000 | \$18,099  | \$59,912      |
| 2    | \$59,912       | \$2,996       | \$22,000 | \$19,004  | \$40,908      |
| 3    | \$40,908       | \$2,045       | \$22,000 | \$19,955  | \$20,953      |
| 4    | \$20,953       | \$1,047       | \$22,000 | \$20,953  | \$0           |

Year 4 interest is rounded so the liability ends at zero.

<MultipleChoice id="MCQ-FAR-00557">

On January 1, Year 1, Polar Co. leases a machine for four years, paying \$25,000 at the end of each year. It is reasonably certain to exercise its option to buy the machine for \$10,000 at the end of the lease. The machine has a useful life of eight years and no salvage value. Present value factors for four periods at the implicit rate of 8%, which is known to Polar, are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.735030 |
| Present value of an ordinary annuity of \$1 | 3.312127 |

What amount should Polar report as amortization of the right-of-use asset for Year 1?

- \$10,350
  > This leaves the \$10,000 purchase price out of the lease payments (\$82,803 ÷ 8). The exercise price of an option the lessee is reasonably certain to exercise is a lease payment.
- [o] \$11,269
  > The right-of-use asset is \$90,153 (\$25,000 × 3.312127 + \$10,000 × 0.735030), amortized over the machine's 8-year useful life because Polar expects to keep it.
- \$18,481
  > This is total Year 1 expense on the lease: \$11,269 of amortization plus \$7,212 of interest on the lease liability (\$90,153 × 8%). A finance lease reports the two separately.
- \$22,538
  > This amortizes the asset over the 4-year lease term. When the lessee is reasonably certain to exercise a purchase option, it amortizes the right-of-use asset over the asset's useful life.

The reasonably certain purchase option makes this a finance lease and puts the \$10,000 exercise price into the lease payments, so the lease liability and the right-of-use asset are \$82,803 + \$7,350 = \$90,153. Because Polar expects to own the machine, it amortizes the right-of-use asset over the machine's 8-year useful life, not the 4-year term: \$90,153 ÷ 8 = \$11,269. Interest on the liability, \$7,212, is reported separately.

```drawing
id: FIG-FAR-00547
# Polar will own the machine, so its whole life counts
text: A timeline. January 1, Year 1: Lease begins. End of Year 4: Buys the machine. End of Year 8: Useful life ends. A period: $90,153 over eight years: $11,269 a year.
timeline 0..8
- 0 January 1, Year 1 ;; Lease begins
- 4 End of Year 4 ;; Buys the machine
- 8 End of Year 8 ;; Useful life ends
- span green 0..8 $90,153 over eight years: $11,269 a year
```

</MultipleChoice>

### Current and Noncurrent Portions {/* #current-and-noncurrent-portions */}

<Picture name="calendar" />

In a classified balance sheet, a lease liability is split like any other debt. The current portion is the amount by which the liability will be reduced in the next 12 months: the principal part of the next year's payments, not the whole payments, because the interest in them has not accrued yet. The rest is noncurrent. Operating lease liabilities are split the same way.

Finance and operating leases are also kept apart. The lessee either presents, or discloses in the notes, finance lease ROU assets and operating lease ROU assets separately from each other and from other assets, and finance lease liabilities and operating lease liabilities separately from each other and from other liabilities. If they are included in other line items, the notes say which ones, but a finance lease balance and an operating lease balance are never presented in the same line item.

In Grizzly's schedule above, the liability at the end of Year 1 is \$59,912. Year 2's payment reduces it by \$19,004, so Grizzly reports \$19,004 as a current liability and \$40,908 as noncurrent. The \$2,996 of Year 2 interest is not yet a liability at the end of Year 1.

<RealExample logos="microsoft" title="Next year's payment is not the current liability">

Microsoft leases data centers. At June 30, 2026, its finance leases called for \$7.1 billion of payments in the next fiscal year, but only \$4.3 billion of the liability was current ([Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/R23.htm)). Most of the other \$2.8 billion is interest that had not accrued yet.

</RealExample>

<MultipleChoice id="MCQ-FAR-00558">

On January 1, Year 1, Polar Co. leased equipment for five years under a finance lease, paying \$30,000 at the end of each year. The rate implicit in the lease, 6%, is known to Polar, and the lease liability at commencement was \$126,371. The equipment's useful life is seven years. What amount should Polar report as the current portion of the lease liability in its December 31, Year 1, balance sheet?

- \$22,418
  > This is the principal repaid in Year 1 (\$30,000 less \$7,582 of interest). The current portion is the principal that will be repaid in the next 12 months, during Year 2.
- [o] \$23,763
  > Year 2's \$30,000 payment includes \$6,237 of interest on the \$103,953 liability, so it reduces the liability by \$23,763.
- \$30,000
  > This is the whole Year 2 payment. Its \$6,237 of interest accrues during Year 2 and is not part of the liability at December 31, Year 1.
- \$80,190
  > This is the noncurrent portion, the part of the liability that will remain after Year 2's payment.

Year 1 interest is \$126,371 × 6% = \$7,582, so the liability at December 31, Year 1, is \$126,371 + \$7,582 - \$30,000 = \$103,953. Year 2 interest will be \$103,953 × 6% = \$6,237, so Year 2's payment reduces the liability by \$30,000 - \$6,237 = \$23,763, the current portion. The remaining \$80,190 is noncurrent.

```drawing
id: FIG-FAR-00548
# Only the principal in next year's payment is current
text: A bar. The liability at the end of Year 1: $103,953: $23,763 (current) and $80,190 (noncurrent). Year 2's payment of $30,000 is $6,237 of interest and $23,763 of principal.
stack max=103953 The liability at the end of Year 1: $103,953
- green 23763 $23,763 ;; __Current__
- gray 80190 $80,190 ;; Noncurrent
small Year 2's payment of $30,000 is $6,237 of interest and $23,763 of principal.
```

</MultipleChoice>

---

## Comparison: Operating vs. Finance Lease {/* #comparison-operating-vs-finance-lease */}

| Feature                 | Operating Lease                    | Finance Lease                                 |
| ----------------------- | ---------------------------------- | --------------------------------------------- |
| Balance sheet           | ROU asset + Lease liability        | ROU asset + Lease liability                   |
| Income statement        | Single straight-line lease expense | Amortization + Interest (front-loaded)        |
| Cash flow statement     | Operating section                  | Principal in financing; interest in operating |
| Total expense over life | Equals total lease payments        | Equals total lease payments                   |

Grizzly's machine shows the difference in timing. As a finance lease, it costs \$23,404 in Year 1 and less in each year after that. Had the same lease been an operating lease, it would have cost \$22,000 every year. Over four years, either one costs \$88,000, the total of the payments:

```drawing
id: FIG-FAR-00238
# The finance lease costs more early and less later
text: A line chart of the yearly expense of Grizzly's machine. As a finance lease, it is $23,404 in Year 1, $22,499 in Year 2, $21,548 in Year 3, and $20,549 in Year 4. As an operating lease, it would be $22,000 in every year. Both add up to $88,000.
slide: far/11.4/chart
chart h=480 x=1..4 y=20000..24000:1000 $ xt="1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4" | phone: chart h=480 x=1..4 y=20000..24000:1000 $ xt="1 Year 1, 4 Year 4"
- line dark 1,22000 4,22000 at=3.3,22700 ;; Operating
- line green 1,23404 2,22499 3,21548 4,20549 at=1.5,23500 ;; Finance
```

<MultipleChoice id="MCQ-FAR-00559">

Polar Co. signs a five-year lease of equipment that calls for equal payments at the end of each year. Compared with classifying the lease as a finance lease, what effect would classifying it as an operating lease have on Polar's total lease expense for Year 1 and on its Year 1 cash outflows from operating activities, respectively?

- Higher; higher
  > This gets the expense backward. A finance lease front-loads expense, because interest is highest when the liability is largest, so the operating lease's straight-line expense is lower in Year 1.
- Lower; no effect
  > The expense is right, but the classification also changes the cash flow statement. An operating lease puts the whole payment in operating activities; a finance lease puts only the interest there.
- [o] Lower; higher
  > The operating lease's straight-line expense is below the finance lease's interest plus amortization in Year 1, and the whole payment, not just the interest, is an operating outflow.
- No effect; higher
  > Total expense over the life of the lease is the same either way, but not each year's. In Year 1, the finance lease's interest and amortization exceed the operating lease's straight-line expense.

Both classifications put the same right-of-use asset and lease liability on the balance sheet. An operating lease reports a single straight-line expense, here equal to the annual payment, and classifies the whole payment as an operating cash outflow. A finance lease reports interest plus amortization, which is higher than the payment in the early years, and classifies only the interest as operating, with the principal in financing activities. Compared with a finance lease, the operating lease gives lower Year 1 expense and higher Year 1 operating cash outflows.

```drawing
id: FIG-FAR-00549
# The same payments, with two different effects on Year 1
text: A table. Expense, Operating lease: Lower: one level cost; Finance lease: Higher: interest and amortization. Operating cash outflow, Operating lease: Higher: the whole payment; Finance lease: Lower: only the interest.
table | Operating lease | Finance lease
- Expense | __Lower__: one level cost | Higher: interest and amortization
- Operating cash outflow | __Higher__: the whole payment | Lower: only the interest
[phone]
table Year 1 | Operating | Finance
- Expense | __Lower__: one level cost | Higher: interest and amortization
- Operating cash outflow | __Higher__: the whole payment | Lower: only the interest
```

</MultipleChoice>

### Statement of Cash Flows Classification for Lessees {/* #statement-of-cash-flows-classification-for-lessees */}

How a lessee reports lease cash flows in the statement of cash flows depends on the type of lease and the nature of the payment:

| Lease Cash Flow or Event | Statement of Cash Flows Classification |
|---|---|
| Finance lease: principal portion of payment | **Financing** cash outflow |
| Finance lease: interest portion of payment | **Operating** cash outflow |
| Operating lease: fixed lease payments | **Operating** cash outflow |
| Variable lease payments (not in lease liability) | **Operating** cash outflow |
| Short-term lease payments | **Operating** cash outflow |
| Initial recognition of ROU asset and lease liability | **Supplemental noncash** investing and financing disclosure (never an investing cash outflow) |

Because obtaining an ROU asset in exchange for a lease liability involves no cash, a lessee reports **\$0 in investing activities** at commencement and discloses the ROU assets obtained in exchange for new lease liabilities as a supplemental noncash item. Under an operating lease, the entire periodic payment is an operating outflow (unless the lease payments are capitalized as part of the cost of constructing another asset, in which case they are investing outflows). Under a finance lease, each payment is split: the portion reducing the lease liability is a financing outflow, and the interest portion is an operating outflow.

<RealExample logos="delta" title="Two kinds of lease, in two parts of the statement">

At the end of 2025, Delta leased 122 of its planes: 102 under operating leases and 20 under finance leases. Counting all of its leases, airports and ground equipment included, it paid \$981 million on operating leases in 2025, all of it in operating activities. On its finance leases, \$36 million of interest was in operating activities too, but \$114 million of principal was in financing activities ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/27904/000002790426000013/R16.htm)).

</RealExample>

---

## Lease Remeasurements and Modifications {/* #lease-remeasurements-and-modifications */}

A lease does not always stay the way it looked on day one. Even without rewriting the contract, events after commencement can require the lessee to **remeasure** the lease liability. And if the lessee and lessor agree to change the contract itself, the change is a **lease modification**.

### Remeasurement Triggers {/* #remeasurement-triggers */}

A lessee remeasures its lease liability (without a contract modification) when any of the following events occurs:

- **Change in lease term or purchase option assessment:** A significant event or change in circumstances within the lessee's control (such as installing major leasehold improvements whose economic life extends well past the noncancelable term, or electing to exercise or not exercise an option differently than originally assumed) changes whether the lessee is reasonably certain to exercise an extension, termination, or purchase option.
- **Change in probable residual value guarantee (RVG):** The amount the lessee expects to owe under a residual value guarantee changes.
- **Resolution of a contingency:** A contingency is resolved so that some or all variable lease payments become fixed payments for the remainder of the lease term.

A change in the market is not enough on its own. If rents nearby rise so far that a renewal at the old price looks like a bargain, the lessee does not reassess the lease term for that reason alone, because the market is not within its control. It reassesses when it does something itself, such as building improvements it would not want to leave behind, or when it exercises an option it had not expected to use.

:::warning[Index or rate changes alone do not trigger remeasurement]
Under U.S. GAAP, a change in a reference index or rate (such as CPI or SOFR) **by itself does not trigger remeasurement** of the lease liability. The lessee records the extra (or lower) rent in current-period lease cost as a variable lease payment. However, **when the lease liability is remeasured for another reason** (such as a change in the lease term), the lessee **must update** the index- or rate-based payments using the index or rate in effect on the remeasurement date.
:::

### Updating the Discount Rate and Reassessing Classification {/* #updating-the-discount-rate-and-reassessing-classification */}

Whether the lessee updates the discount rate and reassesses lease classification depends on what triggered the remeasurement:

| Remeasurement Trigger | Update Discount Rate? | Reassess Lease Classification? |
|---|---|---|
| Change in lease term or purchase option assessment | **Yes** (use current implicit rate if determinable, else current IBR for the remaining term) | **Yes** |
| Change in probable RVG only | **No** (keep original discount rate) | **No** |
| Resolution of a contingency making variable payments fixed | **No** (keep original discount rate) | **No** |
| Lease modification not accounted for as a separate contract | **Yes** | **Yes** |

In all remeasurements, the adjustment to the lease liability is recorded as an offset to the **ROU asset**, so no gain or loss is recognized when the liability increases. If a downward remeasurement would reduce the ROU asset below zero, the lessee reduces the ROU asset to zero and recognizes the remaining excess immediately in **profit or loss** (net income).

### Worked Example: Remeasurement With Renewal and CPI Reset {/* #worked-example-remeasurement-with-renewal-and-cpi-reset */}

On January 1, Year 1, Bear Co. leases a cold-storage warehouse under a 5-year operating lease with a 3-year renewal option that Bear is not reasonably certain to exercise at commencement. Annual rent is \$100,000, paid at the **start** of each year (January 1), adjusted each year for changes in CPI (index = 100 at commencement). Bear's incremental borrowing rate (IBR) at commencement is 5%.

- **Commencement (January 1, Year 1):** Five payments at the commencement CPI level (\$100,000 each) discounted as an annuity due at 5% (factor 4.545951) give an initial ROU asset of \$454,595. After paying the first \$100,000 on day one, Bear's initial lease liability is \$354,595 (also \$100,000 × 3.545951 for the four remaining payments).
- **Year 2 CPI change only (no remeasurement):** By December 1, Year 1, the CPI index rises to 103, so Bear pays \$103,000 on January 1, Year 2 (\$100,000 base rent plus \$3,000 CPI adjustment). Because only the index changed, Bear does **not** remeasure the liability. Only the \$100,000 base rent reduces the lease liability; the extra \$3,000 is recognized directly in Year 2 operating lease cost (total Year 2 lease cost = \$103,000).
- **Carrying amount before remeasurement (December 31, Year 2):** Three base payments of \$100,000 remain (Years 3 through 5, with the Year 3 payment due tomorrow, January 1, Year 3). Discounted as an annuity due for 3 periods at the original 5% rate (factor 2.859410), the lease liability before remeasurement is **\$285,941** (which also matches the year-by-year rollforward: \$354,595 + \$17,730 Year 1 interest - \$100,000 Year 2 base payment + \$13,616 Year 2 interest = \$285,941).
- **Remeasurement event (December 31, Year 2):** Bear completes installation of permanent refrigeration equipment with a 10-year useful life, making Bear **reasonably certain** to exercise the 3-year renewal option. On December 31, Year 2, the CPI index is 106 (resetting annual rent to \$106,000) and Bear's current IBR for a 6-year term is 6% (annuity due factor for 6 periods at 6% = 5.212364). Because the lease term changed, Bear updates all three inputs (remaining payments from 3 to 6, rent to the current CPI level of \$106,000, and discount rate to 6%):
  - **Remeasured lease liability:** \$106,000 × 5.212364 = **\$552,511**
  - **Remeasurement increase:** \$552,511 - \$285,941 = **\$266,570**

Bear records the remeasurement adjustment on December 31, Year 2:

```journal
Dec 31, Year 2
Dr. Right-of-use asset[a]     266,570
    Cr. Lease liability[l]            266,570
```

Bear also reassesses lease classification on December 31, Year 2. Assuming the lease remains an operating lease, straight-line lease cost for Years 3 through 8 resets to \$106,000 per year, and future variable lease cost is only the portion arising from CPI increases above 106. No gain or loss is recorded on the upward remeasurement (a gain or loss occurs only if a downward adjustment would push the ROU asset below zero, in which case the excess goes to profit or loss).

### Lease Modifications {/* #lease-modifications */}

A **lease modification** is an agreed change to the terms and conditions of a contract that alters the scope of, or the consideration for, a lease (for example, adding or removing floor space, extending or shortening the term, or changing rent). A lessee accounts for a modification in one of two ways:

1. **Separate contract:** The lessee accounts for the modification as a **new, separate lease** (leaving the original lease untouched) if **both** of the following conditions are met:
   - The modification grants the lessee an **additional right of use** not included in the original lease (such as leasing an extra warehouse or an additional floor of a building; simply extending the term of the existing asset is not an additional right of use), **and**
   - The lease payments increase **commensurate with the standalone price** for that additional right of use (adjusted for the circumstances of the contract).
2. **Not a separate contract:** If either condition fails, the lessee does not create a second lease. Instead, at the modification's effective date, it **remeasures the existing lease liability** using a **current discount rate** and **reassesses lease classification**:
   - **No scope reduction** (extending the term, adding space at a below-market discount, or changing only the lease payments): Adjust the ROU asset by the change in the lease liability (no gain or loss unless a downward adjustment reduces the ROU asset below zero).
   - **Partial termination (scope reduction)** (such as giving back half the leased floor space or shortening the lease term): Reduce the ROU asset proportionately to the decrease in scope (based on either the proportionate reduction in the remaining ROU asset or the proportionate reduction in the lease liability), reduce the lease liability, and recognize any difference between the two reductions immediately as a **gain or loss** in profit or loss.

| Modification Type | Separate Lease? | Remeasure Liability at Current Rate? | Gain or Loss Recognized? |
|---|---|---|---|
| Adds new ROU at standalone price | **Yes** | No (original lease unchanged) | No |
| Extends term, changes rent only, or adds ROU below standalone price | **No** | **Yes** (reassess classification) | No (unless ROU reduced below zero) |
| Partial termination (reduces space or shortens term) | **No** | **Yes** (reassess classification) | **Yes** (difference between ROU and liability reductions) |

---

## Short-Term Lease Exception {/* #short-term-lease-exception */}

<Picture name="big-copier" />

A lessee may elect **not** to recognize an ROU asset and lease liability for a lease with a term of **12 months or less** at commencement that has no purchase option the lessee is reasonably certain to exercise. The election is made by **class of underlying asset**, not lease by lease. Under this election, lease payments are recognized as expense on a **straight-line basis** over the lease term.

Three leases that look short do not qualify:

- **A likely renewal.** A 9-month lease that the lessee is reasonably certain to renew for 6 months has a 15-month term.
- **A likely purchase.** A 10-month lease with a purchase option that the lessee is reasonably certain to exercise fails, however short it is.
- **An old lease near its end.** A 5-year lease with 8 months left was a 5-year lease at commencement, which is when the test is made.

A short-term lease can also stop being one. If the lessee later expects to stay more than 12 months past the end of the original term, or becomes reasonably certain to buy the asset, the lease goes on the balance sheet, and the date of that change is treated as its commencement date.

Kodiak Partners leases a copier for 10 months at \$500 per month and has elected the exception for office equipment. Each month it records:

```journal
Dr. Lease expense[x]              500
    Cr. Cash[a]                          500
```

Free months do not change the straight-line pattern. Polar Offices Inc. leases a copier for 12 months from October 1, Year 1, and elects the exception. The first three months are free, and the other nine cost \$2,000 each, \$18,000 in all, or \$1,500 for each of the 12 months it uses the copier. Year 1 has three of those months, so Polar Offices has an expense before it has paid anything:

```journal
Dec 31, Year 1
Dr. Lease expense[x]            4,500
    Cr. Accrued rent[l]                4,500
```

The other \$13,500 is expense in Year 2, when Polar Offices pays the \$18,000 and the accrued rent goes away. The exception keeps the lease off the balance sheet, but not rent for months already used.

<RealExample logos="conocophillips" title="Leases that never reach the balance sheet">

ConocoPhillips, which looks for oil and gas, does not record leases of 12 months or less on its balance sheet. They cost it \$65 million in 2025, out of \$707 million of total lease cost, and the note to its financial statements shows them on a line of their own ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1163165/000116316526000009/R23.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00560">

Kodiak Partners has elected the short-term lease exception for all classes of equipment. Which of the following leases may Kodiak leave off its balance sheet?

- A 10-month lease with a purchase option Kodiak is reasonably certain to exercise
  > A lease with a purchase option the lessee is reasonably certain to exercise does not qualify, however short its term.
- A 9-month lease with a 6-month renewal option Kodiak is reasonably certain to exercise
  > The lease term includes a renewal the lessee is reasonably certain to exercise, so the term is 15 months, more than 12.
- A four-year lease that, at the end of this year, has 10 months left to run
  > The 12-month test is applied at commencement. A lease that began with a four-year term stays on the balance sheet as it nears its end.
- [o] A 12-month lease with a 12-month renewal option Kodiak is unlikely to exercise
  > The lease term is the 12-month noncancelable period, because Kodiak is not reasonably certain to renew, and there is no purchase option, so the lease qualifies.

A short-term lease has a lease term of 12 months or less at commencement, counting renewal periods the lessee is reasonably certain to exercise, and no purchase option the lessee is reasonably certain to exercise. Only the 12-month lease meets both conditions. Kodiak recognizes its payments as expense on a straight-line basis and records no right-of-use asset or lease liability.

</MultipleChoice>

---

## Leasehold Improvements and Common Control Leases {/* #leasehold-improvements-and-common-control-leases */}

<Picture name="lease-buildout-toolbox" />

Improvements a lessee makes to leased property, such as interior build-outs, are normally amortized over the **shorter** of their useful life and the remaining lease term. U.S. GAAP establishes two distinct rules for leases between entities under **common control** (for example, two companies owned by the same parent), and the exam tests who may use each one:

- **Leasehold improvement amortization (applies to ALL entities, both public and private):** In a common-control lease, the lessee amortizes leasehold improvements over their useful life to the common control group, regardless of the lease term, for as long as it controls the use of the leased asset. If the lessee later stops controlling the asset, the remaining improvements are accounted for as a transfer between entities under common control, through equity.
- **Written-terms practical expedient (applies ONLY to non-public business entities):** Private companies and not-for-profit entities that are not conduit bond obligors may elect to use the written terms and conditions of a common-control arrangement to determine whether a lease exists and how to classify and account for it. Public business entities cannot elect this practical expedient; they must still evaluate all legally enforceable terms and conditions, whether written or unwritten.

Polar Holdings Inc. owns both Polar Offices Inc. and Polar Realty LLC. Polar Offices rents a building from Polar Realty for 3 years and spends \$120,000 on interior walls that will last 10 years. In an unrelated landlord's building, it would amortize the walls over the 3-year term. Here, the group can go on using them after the lease ends, so it amortizes them over their 10-year life:

```drawing
id: FIG-FAR-01712
# In the family's building, the walls keep their full life
text: Two columns of the yearly amortization of $120,000 of walls. In an unrelated landlord's building, they are amortized over the 3-year lease, $40,000 a year. In a building of a company under common control, they are amortized over their 10-year life, $12,000 a year.
slide: far/11.10/walls/3
columns h=340 $
- gray Unrelated landlord: // over 3 years | 40000
- green Common control: // over 10 years | 12000
```

If Polar Offices moves out after Year 3, \$84,000 of the walls is still on its books (\$120,000 - 3 × \$12,000). The walls stay with Polar Realty, inside the group, so the amount goes through equity, and there is no loss on the income statement:

```journal
End of Year 3
Dr. Equity[e]                         84,000
Dr. Accumulated amortization[ca]      36,000
    Cr. Leasehold improvements[a]             120,000
```

Each rule has a limit. When the lessor itself rents the property from someone outside the group, the lessee's amortization period cannot be longer than the period the group as a whole would use. And the written-terms expedient needs terms in writing: when nothing is written down, the lessee has to work out which terms are legally enforceable.

<MultipleChoice id="MCQ-FAR-00561">

On January 1, Year 1, Bear Co. leased a store from an unrelated landlord for eight years, with a five-year renewal option that it is not reasonably certain to exercise. On January 1, Year 3, Bear spent \$180,000 on improvements with a useful life of 15 years and no residual value, which it amortizes straight-line. What amount should Bear report as the carrying amount of the leasehold improvements at December 31, Year 3?

- [o] \$150,000
  > The improvements are amortized over the 6 years left in the lease term, shorter than their 15-year life: \$180,000 - \$30,000.
- \$157,500
  > This amortizes over the lease's full 8-year term. On January 1, Year 3, only 6 years of the term remain.
- \$163,636
  > This adds the 5-year renewal period to the remaining term (11 years). The renewal is not reasonably certain, so it is not part of the lease term.
- \$168,000
  > This amortizes over the 15-year useful life. That applies to a lease between entities under common control; this landlord is unrelated, so the shorter of the useful life and the remaining lease term applies.

Leasehold improvements are amortized over the shorter of their useful life and the remaining lease term. The lease term is the 8-year noncancelable period, because the renewal is not reasonably certain, and 6 years of it remain when Bear makes the improvements. Annual amortization is \$180,000 ÷ 6 = \$30,000, so the carrying amount at December 31, Year 3, is \$150,000.

```drawing
id: FIG-FAR-00551
# Six years of the lease are left, so six years count
text: A timeline. January 1, Year 1: Lease begins. January 1, Year 3: Bear makes the improvements. December 31, Year 8: Lease ends. December 31, Year 17: 15-year life ends. A period: $30,000 a year. A period: Useful life that Bear cannot use.
timeline 0..17 pad=110
- 0 January 1, Year 1 ;; Lease begins
- 2 ^ w=440 January 1, Year 3 ;; Bear makes the improvements
- 8 December 31, Year 8 ;; Lease ends
- 17 December 31, Year 17 ;; 15-year life ends
- span green 2..8 $30,000 a year
- span gray 8..17 Useful life that Bear cannot use
```

</MultipleChoice>

### Tenant Improvement Allowances {/* #tenant-improvement-allowances */}

<Picture name="build-money" />

Landlords often pay part of the cost of a tenant's build-out through a **tenant improvement allowance**. How the lessee accounts for it depends on who owns the improvements. When the improvements belong to the lessee, it records them as leasehold improvements at their full cost and amortizes them as described above. The allowance does not reduce their cost. It is a **lease incentive**, a payment from the lessor that reduces the cost of the lease. An allowance received at or before commencement is subtracted from the ROU asset; one the lessor will pay later reduces the lease payments used to measure the lease liability and, through it, the ROU asset. Either way, the allowance lowers lease cost over the lease term rather than the cost of the improvements. When the improvements belong to the lessor instead, the lessee has no leasehold improvements to record. The landlord's money repays it for work on the landlord's own asset, and any part of the cost that the lessee bears itself is treated as rent paid in advance, which goes into the ROU asset.

Bear Co. signs a 10-year operating lease of office space, with a lease liability of \$400,000. At commencement the landlord pays Bear \$50,000 toward improvements Bear will make and own, and Bear spends \$150,000 on improvements with a 15-year useful life. Bear records leasehold improvements of \$150,000, amortized over the 10-year lease term at \$15,000 a year, and an ROU asset of \$400,000 - \$50,000 = \$350,000.

```drawing
id: FIG-FAR-00239
# The landlord's $50,000 comes off the lease, not the improvements
text: Two assets. The improvements are recorded at their full cost of $150,000 and amortized over 10 years. The ROU asset is the $400,000 liability less the $50,000 allowance, or $350,000.
slide: far/11.6/allowance/2
buckets h=210
- ![inside-walls] The improvements
  - At full cost: __$150,000__
  - Amortized over 10 years
- ![office] The lease
  - ROU asset: $400,000 - $50,000 = __$350,000__
```

If the landlord pays later, the allowance goes into the liability instead. Kodiak Warehousing Co. leases a warehouse for five years, and the lease payments of \$45,000 at the end of each year are worth \$189,556 at 6%. The landlord will pay Kodiak \$25,000 toward its improvements at the end of Year 1. Discounted for one year, that is \$25,000 × 0.943396 = \$23,585, so the lease liability starts at \$189,556 - \$23,585 = \$165,971, and the ROU asset starts from that lower amount.

Companies have put this money in the wrong place. Stein Mart, a chain of clothing stores, had taken what its landlords paid toward its store interiors off the cost of its leasehold improvements. In 2013, it corrected its earlier financial statements, so that the improvements stood at their full cost and the landlords' money was recorded apart from them ([Form 10-K for fiscal 2012](https://www.sec.gov/Archives/edgar/data/884940/000119312513199332/d442808d10k.htm)). Under the lease rules of that time, the money was a deferred credit. Today, it reduces the ROU asset.

<MultipleChoice id="MCQ-FAR-00562">

On January 1, Year 1, Grizzly Inc. signed an eight-year operating lease of a store and recorded a lease liability of \$600,000; it made no payments at or before commencement. At commencement, the landlord paid Grizzly an \$80,000 allowance toward improvements that Grizzly then made and owns, at a cost of \$240,000. The improvements have a 12-year useful life. What amounts should Grizzly record initially as the right-of-use asset and the leasehold improvements, respectively?

- [o] \$520,000; \$240,000
  > The allowance is a lease incentive received at commencement, so it reduces the right-of-use asset, and the improvements Grizzly owns are recorded at their full cost.
- \$600,000; \$160,000
  > This nets the allowance against the improvements. The allowance is a lease incentive that reduces the right-of-use asset; the improvements are recorded at what they cost.
- \$600,000; \$240,000
  > This records the allowance as a separate deferred credit, as under the old lease standard. A lease incentive received at commencement now reduces the right-of-use asset.
- \$680,000; \$240,000
  > This adds the allowance to the right-of-use asset, as if it were a payment by Grizzly. A lease incentive received from the lessor is subtracted.

Grizzly owns the improvements, so it records them at their \$240,000 cost and amortizes them over the shorter of their 12-year life and the 8-year lease term, \$30,000 a year. The landlord's allowance is a lease incentive received at commencement, so the right-of-use asset is \$600,000 - \$80,000 = \$520,000. The incentive lowers lease cost over the lease term.

```drawing
id: FIG-FAR-00552
# The allowance cuts the lease asset, not the improvements
text: Bars to compare. The $600,000 lease liability: $520,000 (ROU asset) and $80,000 (allowance). The improvements: $240,000 (what Grizzly paid, in full).
stack max=600000 The $600,000 lease liability
- green 520000 $520,000 ;; ROU asset
- (hatch) 80000 $80,000 ;; Allowance
stack max=600000 The improvements
- dark 240000 $240,000 ;; What Grizzly paid, in full
```

</MultipleChoice>

---

## Disclosures {/* #disclosures */}

Lessees disclose information about the nature of their leasing activities; finance and operating lease costs, with short-term and variable lease costs shown separately; a maturity analysis of lease liabilities (each of the next five years, then a total for the remaining years); the weighted-average remaining lease term and discount rate; and ROU assets obtained in exchange for new lease liabilities.

### The Maturity Analysis {/* #the-maturity-analysis */}

The maturity analysis shows when the lessee's lease payments come due. It lists the **undiscounted** payments for each of the next five years and a total for the years after that, with finance leases and operating leases shown separately. Because the liability on the balance sheet is a present value, the lessee then reconciles the undiscounted total to the lease liability it reports, by subtracting the interest included in the remaining payments, often labeled imputed interest. Leases that the lessee keeps off the balance sheet under the short-term exception are not in the analysis, because they have no lease liability.

For Grizzly's finance lease above, the analysis at the end of Year 1 would read:

```statement
Grizzly Inc.
Note: Maturities of the Finance Lease Liability
December 31, Year 1

| Amount
Year 2 | $22,000
Year 3 | 22,000
Year 4 | 22,000
---
Total undiscounted payments | 66,000
Less imputed interest | (6,088)
---
Lease liability | $59,912
===
```

The \$6,088 is the interest the schedule will recognize in Years 2 through 4 (\$2,996 + \$2,045 + \$1,047).

<RealExample logos="chipotle" title="From future rent to a lease liability">

<Picture name="burrito" />

The longer the leases, the wider this gap. At the end of 2025, Chipotle expected to pay about \$7.5 billion of rent, and after \$2.4 billion of imputed interest, its lease liability was about \$5.1 billion. About \$3.0 billion of the payments were for option periods that it was reasonably certain to use, which count in the lease term ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1058090/000105809026000009/R16.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00563">

Grizzly Inc. has both finance leases and operating leases. Which of the following must the maturity analysis of its lease liabilities in the notes to its financial statements show?

- Present values of the payments due in each of the next five years
  > The maturity analysis shows undiscounted payments. The present value appears only as the lease liability the payments are reconciled to.
- Undiscounted payments by year, with finance and operating leases combined
  > The payments are undiscounted, but finance lease and operating lease liabilities are analyzed separately.
- Expected interest expense on the lease liabilities in each of the next five years
  > The analysis shows the payments due, not future interest expense. The interest included in the payments appears only as one reconciling amount.
- [o] Undiscounted payments by year, reconciled to the liabilities recognized
  > The payments are shown undiscounted, for each of the next five years and in total after that, and reconciled to the lease liabilities on the balance sheet.

A lessee's maturity analysis shows its undiscounted lease payments for each of the next five years and a total for the remaining years, separately for finance leases and operating leases. Because the lease liabilities are present values, it reconciles the undiscounted totals to the liabilities recognized, with the difference being the interest included in the payments.

</MultipleChoice>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00564">

On January 1, Year 1, Bear Co. leases a machine with a fair value of \$110,000 and a remaining economic life of eight years. The lease runs five years, with payments of \$20,000 at the end of each year, no transfer of title, and no purchase option. The machine is not specialized. Bear guarantees that it will be worth at least \$30,000 at the end of the lease and expects it to be worth \$28,000. The implicit rate is not readily determinable. Present value factors for five periods at Bear's 6% incremental borrowing rate are:

| Factor | Value |
|---|---:|
| Present value of \$1 | 0.747258 |
| Present value of an ordinary annuity of \$1 | 4.212364 |

How should Bear classify the lease, and what amount should it record as the lease liability at commencement, respectively?

- Operating lease; \$84,247
  > This leaves the guarantee out of both steps. The full \$30,000 guarantee counts in the 90% test, and the \$2,000 Bear expects to owe under it is a lease payment.
- Finance lease; \$84,247
  > The classification is right, but the \$2,000 shortfall Bear expects to pay under the guarantee is a lease payment, so its present value belongs in the liability.
- Operating lease; \$85,742
  > The liability is right, but this runs the 90% test with only the expected \$2,000 shortfall (\$85,742 is 78% of fair value). The test uses the full residual value guaranteed by the lessee.
- [o] Finance lease; \$85,742
  > The payments plus the full guarantee are worth \$106,665, 97% of fair value, so the lease is a finance lease; the liability includes only the \$2,000 Bear expects to owe.

The guarantee is used two different ways. For the 90% test, Bear adds the present value of the full guaranteed amount: \$84,247 (\$20,000 × 4.212364) + \$22,418 (\$30,000 × 0.747258) = \$106,665, which is 97% of the \$110,000 fair value, so the lease is a finance lease (the five-year term is only 62.5% of the economic life). For measurement, Bear includes only the \$2,000 it expects to owe: \$84,247 + \$1,495 (\$2,000 × 0.747258) = \$85,742.

```drawing
id: FIG-FAR-00553
# One guarantee, counted two ways
text: A table. Guarantee counted, For the 90% test: All $30,000; For the liability: Only $2,000. Its present value, For the 90% test: $22,418; For the liability: $1,495. Five payments, For the 90% test: 84,247; For the liability: 84,247. Total, For the 90% test: $106,665; For the liability: $85,742. $106,665 is 97% of the $110,000 fair value, so this is a finance lease.
table | For the 90% test | For the liability
- Guarantee counted | All $30,000 | Only $2,000
- Its present value | $22,418 | $1,495
- Five payments | 84,247 | 84,247
- (total) Total | $106,665 | __$85,742__
small $106,665 is 97% of the $110,000 fair value, so this is a finance lease.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00565">

On January 1, Year 1, Polar Co. leased a warehouse for six years, paying \$60,000 at the end of each year. Polar may terminate the lease at the end of Year 4 for a \$20,000 penalty but is reasonably certain not to do so. The implicit rate is not readily determinable. Present value factors at Polar's 7% incremental borrowing rate are:

| Factor | 4 periods | 6 periods |
|---|---:|---:|
| Present value of \$1 | 0.762895 | 0.666342 |
| Present value of an ordinary annuity of \$1 | 3.387211 | 4.766540 |

What amount should Polar record as its lease liability at commencement?

- \$203,233
  > This uses only the four years before Polar may terminate. Periods covered by a termination option the lessee is reasonably certain not to exercise are part of the lease term.
- \$218,491
  > This treats the lease as ending after Year 4 with the penalty paid (\$203,233 + \$20,000 × 0.762895). The penalty is a lease payment only if the lease term reflects Polar terminating, and Polar is reasonably certain not to.
- [o] \$285,992
  > Polar is reasonably certain not to terminate, so the lease term is six years: \$60,000 × 4.766540.
- \$301,250
  > This adds the penalty, discounted from the end of Year 4, to the six years of payments (\$285,992 + \$20,000 × 0.762895). Polar does not expect to terminate, so it does not expect to pay the penalty.

The lease term includes periods covered by an option to terminate that the lessee is reasonably certain not to exercise, so Polar's lease term is the full six years. A termination penalty is a lease payment only when the lease term assumes the lessee terminates. The liability is the present value of six payments: \$60,000 × 4.766540 = \$285,992.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00566">

On January 1, Year 1, Kodiak Partners leased office space for four years and classified the lease as an operating lease. Kodiak pays \$36,000 at the end of each year. At commencement, the lessor paid Kodiak an \$8,000 cash incentive to sign the lease. The present value of the lease payments at Kodiak's 5% incremental borrowing rate is \$127,654. What amount should Kodiak report as lease cost for Year 1?

- \$28,000
  > This subtracts the whole incentive from Year 1's payment. The incentive reduces the total cost of the lease, which is spread evenly over the four years.
- [o] \$34,000
  > The \$144,000 of payments less the \$8,000 incentive, spread evenly over four years: \$136,000 ÷ 4.
- \$36,000
  > This is the annual payment, which ignores the incentive. A lease incentive reduces the total cost that the straight-line lease cost spreads over the term.
- \$38,000
  > This adds the incentive to the cost of the lease, as for an initial direct cost: (\$144,000 + \$8,000) ÷ 4. An incentive is received from the lessor, so it reduces the cost.

The right-of-use asset starts at the \$127,654 liability less the \$8,000 incentive received, \$119,654. An operating lease's single lease cost spreads the total net cost of the lease evenly over its term: four payments of \$36,000, less the \$8,000 incentive, is \$136,000, or \$34,000 a year.

```drawing
id: FIG-FAR-00555
# The incentive makes each year cost less than its rent
text: Bars to compare. Paid each year: $36,000. Lease cost each year: $34,000 and $2,000 (a fourth of the incentive).
stack max=36000 Paid each year
- gray 36000 $36,000
stack max=36000 Lease cost each year
- green 34000 $34,000
- (hatch) 2000 $2,000 ;; A fourth of the incentive
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00567">

On January 1, Year 1, Grizzly Inc. leased a machine for five years under a finance lease. Grizzly pays \$40,000 each January 1, beginning at commencement. The rate implicit in the lease, 8%, is known to Grizzly, and the machine's useful life is six years. Present value factors at 8% for five periods are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 3.992710 |
| Present value of an annuity due of \$1 | 4.312127 |

What is the carrying amount of Grizzly's lease liability, including interest accrued on it, at December 31, Year 1?

- \$103,084
  > This also deducts the \$40,000 payment due January 1, Year 2. That payment has not been made at December 31, Year 1.
- \$132,485
  > This is the liability right after the first payment, before Year 1's interest. Interest accrues on the liability during the year and increases it.
- [o] \$143,084
  > The present value of all five payments, \$172,485, less the \$40,000 paid at commencement leaves \$132,485, and Year 1 interest at 8% adds \$10,599.
- \$186,284
  > This accrues interest on \$172,485, the present value of all five payments. The \$40,000 paid at commencement reduces the liability at once, so interest accrues on \$132,485.

Payments at the start of each year make an annuity due: \$40,000 × 4.312127 = \$172,485. The first payment is made at commencement, so the lease liability is \$172,485 - \$40,000 = \$132,485 (the right-of-use asset is the full \$172,485). Interest for Year 1 is \$132,485 × 8% = \$10,599, which increases the liability to \$143,084 until the January 1, Year 2, payment.

```drawing
id: FIG-FAR-00556
# The first payment never enters the liability
text: A running total: All five payments, today, $172,485; paid at commencement, minus $40,000; liability, January 1, $132,485; interest, at 8%, plus $10,599; liability, December 31, $143,084.
bridge h=360 $
- (start) All five // payments, today | 172485
- Paid at // commencement | -40000
- (total) Liability, // January 1 | 132485
- Interest, // at 8% | +10599
- (total) Liability, // December 31 | 143084
[phone]
table | Amount
- All five payments, today | $172,485
- Paid at commencement | (40,000)
- (total) Liability, January 1 | $132,485
- Interest, at 8% | 10,599
- (total) Liability, December 31 | $143,084
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00568">

On January 1, Year 1, Bear Co. leased equipment for four years under a finance lease, paying \$25,000 at the end of each year. The rate implicit in the lease, 5%, is known to Bear, and the lease liability and right-of-use asset at commencement were \$88,649. Bear amortizes the right-of-use asset straight-line over the lease term. What amount should Bear report as cash outflows for investing activities related to the lease in its Year 1 statement of cash flows?

- [o] \$0
  > Obtaining the asset in exchange for a lease liability involves no cash, and the payment is split between operating activities (interest) and financing activities (principal).
- \$20,568
  > This is the principal part of the payment. Repaying the lease liability is a financing outflow, not an investing outflow.
- \$25,000
  > This treats the whole payment as a purchase of equipment. A finance lease payment is split: \$4,432 of interest in operating activities and \$20,568 of principal in financing activities.
- \$88,649
  > This treats obtaining the right-of-use asset as a cash purchase. The asset was obtained in exchange for a lease liability, a noncash transaction that is disclosed, not reported as a cash flow.

Bear's Year 1 payment of \$25,000 includes interest of \$88,649 × 5% = \$4,432, an operating outflow, and principal of \$20,568, a financing outflow. Recognizing the right-of-use asset and the lease liability involved no cash, so it appears only in the disclosure of right-of-use assets obtained in exchange for new lease liabilities. Nothing is reported in investing activities.

```drawing
id: FIG-FAR-00557
# No part of the payment is an investing outflow
text: A bar. The $25,000 payment: $4,432 interest (operating) and $20,568 principal (financing). Recording the right-of-use asset took no cash, so investing is $0.
stack max=25000 The $25,000 payment
- dark 4432 $4,432 interest ;; Operating
- gray 20568 $20,568 principal ;; Financing
small Recording the right-of-use asset took no cash, so investing is $0.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00569">

Kodiak Partners has elected the short-term lease exception for office equipment. On October 1, Year 1, it leased a copier for 12 months, with no renewal or purchase option. Rent is \$3,000 a month, but the first three months are free: Kodiak pays nothing for October through December and \$3,000 on the first of each month from January 1 through September 1, Year 2. What amount should Kodiak report as lease expense for Year 1?

- \$0
  > This expenses rent only as it is paid. Short-term lease payments are recognized on a straight-line basis over the lease term, so Year 1 bears its share even though nothing was paid.
- [o] \$6,750
  > The \$27,000 of payments spread evenly over the 12-month term is \$2,250 a month, and three months fall in Year 1.
- \$9,000
  > This uses the stated \$3,000 monthly rent for three months. The free months mean the \$27,000 total is spread over all 12 months, \$2,250 a month.
- \$20,250
  > This is the expense for the nine months of Year 2. Only October through December fall in Year 1.

Under the short-term lease exception, Kodiak records no right-of-use asset or lease liability, but it still recognizes the payments on a straight-line basis over the lease term. Nine payments of \$3,000 total \$27,000 over 12 months, \$2,250 a month. Year 1 includes three months: \$6,750, with a matching accrued liability because nothing has been paid yet.

```drawing
id: FIG-FAR-00558
# The free months carry their share of the rent
text: A timeline. October 1: Lease begins. December 31: Nothing paid yet. September 30: Lease ends. A period: $6,750 of expense. A period: $20,250 of expense. The rent of $27,000 over 12 months is $2,250 a month.
timeline 0..12
- 0 October 1 ;; Lease begins
- 3 December 31 ;; Nothing paid yet
- 12 September 30 ;; Lease ends
- span green 0..3 $6,750 of expense
- span gray 3..12 $20,250 of expense
small The rent of $27,000 over 12 months is $2,250 a month.
```

</MultipleChoice>
