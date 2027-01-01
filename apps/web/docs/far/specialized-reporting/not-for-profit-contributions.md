---
uid: far-not-for-profit-contributions
description: "Not-for-profit contributions for FAR: pledges, conditional grants, contributed services, gifts in kind, and agency transfers. Free chapter."
---

# Not-for-Profit Contributions

The [Not-for-Profit Financial Statements](./not-for-profit-financial-statements.md) chapter covers Blueprint Area I.B: the three required statements, net asset classes, functional expenses, cash flows, and endowments. This chapter covers Blueprint Area III.C: how nongovernmental not-for-profit entities distinguish contributions from exchange transactions and recognize unconditional promises, conditional grants, contributed services, collection items, gifts in kind, fundraising events, and transfers through intermediaries under U.S. GAAP (**ASC 958**).

## Revenue Recognition for NFPs {/* #revenue-recognition-for-nfps */}

NFP revenue falls into two broad groups: **exchange transactions** and **contributions**.

```mermaid
%% FIG-FAR-00311
graph TD
    A[NFP Revenue] --> B[Exchange Transactions]
    A --> C[Contributions]
    B --> D[Apply Revenue from Contracts Rules]
    C --> E[Apply Contribution Accounting Rules]
    E --> F{Conditional?}
    F -->|No, unconditional| G[Recognize when received/pledged]
    F -->|Yes, conditional| H[Recognize when condition is met]
```

### Exchange Transactions {/* #exchange-transactions */}

<Picture name="museum-cafe" />

In an exchange transaction, each party receives and gives up approximately **equal value**. Tuition, patient fees, and membership dues that provide substantial benefits to members are examples. Exchange transactions follow the revenue recognition standard for contracts with customers, the same revenue rules businesses use: revenue is recognized when (or as) the NFP satisfies a performance obligation. Exchange revenue is classified as **without donor restrictions**.

Receivables from exchange transactions are measured like any business's receivables, using the current expected credit loss (CECL) model, which a FASB update eligible for testing January 1, 2027, makes explicit for NFPs. Under updated credit-loss rules, any entity may elect a practical expedient for current receivables that assumes conditions at the balance sheet date do not change. An entity that elects it and is not a public business entity, which includes every NFP, may also consider collections after the balance sheet date. Pledges (promises to give) are outside CECL's scope; not-for-profit contribution rules measure them, as shown below.

### Contributions: General Rules {/* #contributions-general-rules */}

A **contribution** is an unconditional, voluntary, nonreciprocal transfer of assets (or settlement of liabilities) in which the resource provider does not receive equal value in return.

| Concept | Rule |
|---|---|
| Unconditional promise (pledge) | Recognize a receivable and **revenue** when the promise is made, net of estimated uncollectible amounts |
| Conditional promise | Do **not** recognize until the condition is met |
| Cash contributions | Recognize at the amount received |
| Noncash contributions | Recognize at **fair value** on the date of the gift |

<Picture name="foundation-grant" />

A promise is **conditional** only if it contains both a **barrier** (something the NFP must achieve, or that must happen, before it is entitled to the assets) and a **right of return** of assets transferred or a **right of release** from the promise if the barrier is not overcome. A restriction on how the money may be used is **not** a condition. A gift "for scholarships" is unconditional and restricted; a gift "if you raise a matching \$500,000" is conditional.

```drawing
id: FIG-FAR-00312
# "If" decides when, and "for" decides which class
text: Two gifts. "If you raise a matching $500,000" is a condition, so there is no revenue until the money is raised. "For scholarships" is a restriction, so the gift is revenue now, with donor restrictions.
slide: far/15.2/condition/4
cards h=240
- ![hurdles] "If you raise a matching $500,000" ;; A condition: no revenue until it is met
- ![jar-tagged] "For scholarships" ;; A restriction: revenue now, with donor restrictions
```

Grants to NFPs from governments are judged by these same rules. A benefit to the general public is not value received by the government, so most such grants are contributions, often conditional ones. A common example is a cost-reimbursement grant, which pays the NFP only for the allowable costs it incurs, so the government owes nothing for amounts the NFP does not spend. Incurring the allowable costs is the barrier, so the NFP recognizes revenue as it incurs them, with a receivable for any reimbursement not yet received. The FASB's separate accounting model for government grants applies only to business entities and excludes NFPs.

<MultipleChoice id="MCQ-FAR-00720">

On July 1, Year 1, a state agency awarded Bruin Community Foundation, a nongovernmental, not-for-profit entity, a \$300,000 grant for a job-training program for local residents. The state reimburses allowable costs as Bruin incurs them and owes nothing for amounts not spent on them. In Year 1, Bruin incurred \$120,000 of allowable costs, of which the state paid \$90,000 by December 31 and the rest in January, Year 2. What amount should Bruin report as grant revenue for Year 1?

- \$0
  > This waits until the whole program is finished. Each allowable cost Bruin incurs overcomes part of the barrier, so revenue is recognized as the costs are incurred.
- \$90,000
  > This is the cash received. Bruin earned its right to reimbursement for all \$120,000 of costs incurred in Year 1; the \$30,000 not yet paid is a receivable.
- [o] \$120,000
  > The grant is a conditional contribution whose barrier is incurring allowable costs. Bruin overcame \$120,000 of it in Year 1.
- \$300,000
  > This recognizes the whole award when it is made. Bruin is entitled to the money only as it incurs allowable costs, so the other \$180,000 is not yet revenue.

The state receives nothing of commensurate value in return, because the training benefits the public, so the grant is a contribution. It is conditional, because it has a barrier (incurring allowable costs) and releases the state from paying amounts Bruin does not spend. Revenue is recognized as the barrier is overcome: \$120,000 in Year 1, with a \$30,000 receivable at year-end. Bruin discloses the remaining \$180,000 as a conditional promise.

```drawing
id: FIG-FAR-01584
# Each allowable cost earns its part of the grant
text: A bar. The grant: $300,000: $90,000 (earned and paid), $30,000 (earned, still due) and $180,000 (not earned yet: only disclosed).
stack max=300000 The grant: $300,000
- green 90000 $90,000 ;; Earned // and paid
- dark 30000 $30,000 ;; Earned, // still due
- (hatch) 180000 $180,000 ;; Not earned yet: only disclosed
```

</MultipleChoice>

### Unconditional Promises to Give (Pledges) {/* #unconditional-promises-to-give-pledges */}

When a donor makes an unconditional pledge, the NFP records a receivable and revenue immediately, even though the cash comes later.

On November 15, a donor pledges \$100,000 to Bruin Community Foundation, payable in full on March 1 of the following year. The foundation estimates that 3% will be uncollectible. Because the cash is due in a later period, the pledge carries an **implied time restriction**, so the revenue is reported as with donor restrictions:

```journal
Nov 15
Dr. Pledges receivable[a] 100,000
    Cr. Allowance for uncollectible pledges[ca] 3,000
    Cr. Contribution revenue (with donor restrictions)[r] 97,000
```

Pledges due in more than one year are recorded at the **present value** of the estimated future cash flows. The discount is later accreted as additional **contribution revenue**, not interest income.

<MultipleChoice id="MCQ-FAR-00721">

In Year 1, Bruin Community Foundation, a nongovernmental, not-for-profit entity, received the following:

| Item | Amount |
|---|---:|
| Unconditional pledge made November 15, Year 1, with no stipulation about its use, payable March 1, Year 2; Bruin expects 5% to be uncollectible | \$80,000 |
| Promise to give if Bruin raises \$100,000 of matching gifts by June 30, Year 2 (the donor is released if it does not) | 50,000 |
| Cash gift with no donor restrictions | 30,000 |

What amount should Bruin report as contribution revenue with donor restrictions for Year 1?

- \$0
  > This treats the pledge as without donor restrictions because the donor named no purpose. A pledge payable in a later period carries an implied time restriction, so it is revenue with donor restrictions.
- [o] \$76,000
  > The pledge is recognized when made, net of the 5% Bruin expects not to collect (\$80,000 × 95%), and its cash is due in Year 2, so it is with donor restrictions.
- \$80,000
  > This records the pledge at its face amount. An unconditional pledge is recognized net of the amount Bruin does not expect to collect, here \$4,000.
- \$126,000
  > This also counts the matching promise. A promise with a barrier and a right of release is conditional and is not recognized until Bruin raises the matching gifts.

An unconditional promise to give is recognized as a receivable and revenue when it is made, net of estimated uncollectible amounts: \$80,000 - \$4,000 = \$76,000. Because its cash is due in a later period, the pledge carries an implied time restriction and is reported with donor restrictions, even though the donor named no purpose. The matching promise is conditional and is not recognized, and the \$30,000 cash gift is revenue without donor restrictions.

</MultipleChoice>

#### Intentions to Give and Bequests {/* #intentions-to-give-and-bequests */}

<Picture name="will" />

Not every statement about future giving is a promise. A promise to give, written or oral, is recognized only when there is sufficient verifiable evidence that the donor made it and the NFP received it. An **intention to give** is not a promise and is not recognized. The common example is a will. A donor who tells Bruin Community Foundation that she has named it in her will can change the will at any time while she is alive, so Bruin records nothing.

A **bequest** becomes an unconditional promise to give after the donor dies, when the probate court declares the will valid. The NFP then recognizes a receivable and contribution revenue for the fair value of what it will receive, even though the estate may not pay for months.

Suppose a donor tells Bruin in Year 1 that she has left it \$100,000 in her will. She dies in Year 3, and in December, Year 3, the probate court declares the will valid; the estate pays in Year 4. Bruin records nothing in Year 1 or Year 2 and recognizes the bequest in Year 3:

```journal
Dr. Bequest receivable[a] 100,000
    Cr. Contribution revenue[r] 100,000
```

```drawing
id: FIG-FAR-00313
# The court's decision makes it revenue, not the will or the cash
text: A timeline of four years. In Year 1, the donor tells Bruin about her will, and until the court acts, Bruin has only an intention to give and records nothing. In December, Year 3, the court declares the will valid, and Bruin has $100,000 of revenue. In Year 4, the estate pays, which is only cash.
slide: far/15.2/wills
timeline 0..48 pad=0
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- year gray 24..36 Year 3
- year gray 36..48 Year 4
- span gray 4..35 An intention to give: no entry
- 4 w=380 She tells Bruin ;; It is in her will
- 35 w=420 The will is valid ;; __$100,000 of revenue__
- 45 w=300 The estate pays ;; Only cash
```

<MultipleChoice id="MCQ-FAR-00722">

During Year 2, Bruin Community Foundation, a nongovernmental, not-for-profit entity, had the following:

| Item | Amount |
|---|---:|
| Letter from a living donor saying she has named Bruin in her will | \$200,000 |
| Bequest from a donor who died in Year 1; the probate court declared the will valid in November, Year 2, and the estate will pay in March, Year 3 | 120,000 |
| Signed, unconditional pledge from another donor in December, Year 2, payable in June, Year 3 | 30,000 |

Bruin expects to collect the bequest and the pledge in full. What amount, if any, should Bruin report as contribution revenue from these items for Year 2?

- \$0
  > This waits for cash. Unconditional promises to give, including a bequest under a will the court has declared valid, are recognized when Bruin's right to them arises, even if payment comes later.
- \$30,000
  > This leaves out the bequest until the estate pays. Once the probate court declares the will valid, the bequest is an unconditional promise to give and is recognized then.
- [o] \$150,000
  > The bequest (\$120,000) became an unconditional promise when the will was declared valid in Year 2, and the signed pledge (\$30,000) is recognized when it is made.
- \$350,000
  > This also counts the letter about the living donor's will. She can change her will at any time, so the letter is an intention to give, not a promise, and is not recognized.

An unconditional promise to give is recognized when it is made, even when the cash comes in a later year. A will can be changed while its maker lives, so a donor's statement that she has named Bruin in her will is only an intention to give. After a donor dies and the probate court declares the will valid, the bequest is an unconditional promise. Both promises are due within a year, so Bruin records them at the amounts it expects to collect, with no discount to present value. Contribution revenue for Year 2 is \$120,000 + \$30,000 = \$150,000.

</MultipleChoice>

#### A Pledge Paid Over Five Years {/* #a-pledge-paid-over-five-years */}

<Picture name="three-signers" />

On December 31, Year 1, the 100 workers at Polar Inc. sign one letter to Bear Haven, a nongovernmental, not-for-profit animal shelter. Each of them will give \$1,000 on December 31 of each of the next five years, Years 2 through 6, so the letter promises \$100,000 a year and \$500,000 in all. It has no conditions and names no purpose. From earlier pledges like this one, Bear Haven expects 10% of each payment not to come, and it discounts pledges at 5%. The present value factor at 5% for an ordinary annuity of five payments is 4.329477.

The promise is unconditional, so all of it is revenue in Year 1, at what it is worth on that day:

- **Expected cash:** \$100,000 × 90% = \$90,000 a year, or \$450,000 in all. The other \$50,000 is the allowance.
- **Present value:** \$90,000 × 4.329477 = **\$389,653**. This is the revenue. Each payment is worth less than the one before it, from \$85,714 for the first (which would grow to \$90,000 in one year at 5%) down to \$70,517 for the last.
- **Discount:** \$450,000 - \$389,653 = \$60,347.

```journal
Dec 31, Year 1
Dr. Pledges receivable[a] 500,000
    Cr. Allowance for uncollectible pledges[ca] 50,000
    Cr. Discount on pledges receivable[ca] 60,347
    Cr. Contributions with donor restrictions[r] 389,653
```

<Picture name="jars-away" />

Take the 10% off the payments, not off the answer. The full \$100,000 a year is worth \$432,948 today. Subtracting \$50,000 from that leaves \$382,948, which is too low. The \$50,000 would have come over five years, so it is worth only \$43,295 today.

One year later, on December 31, Year 2, three things happen:

- **The discount shrinks.** One year of it is 5% of the \$389,653 carrying amount, or \$19,483. It is contribution revenue, in the pledge's own class.
- **The cash comes in.** Ninety workers pay \$90,000, which collects part of the receivable and is not new revenue. The \$10,000 that the other ten do not pay is written off against the allowance. There is no loss, because Bear Haven expected it.
- **The time restriction on that year's payment ends.** The \$90,000 is released, and Bear Haven can spend it.

```journal
Dec 31, Year 2
Dr. Discount on pledges receivable[ca] 19,483
    Cr. Contributions with donor restrictions[r] 19,483
```

```journal
Dec 31, Year 2
Dr. Cash[a] 90,000
Dr. Allowance for uncollectible pledges[ca] 10,000
    Cr. Pledges receivable[a] 100,000
```

```journal
Dec 31, Year 2
Dr. Net assets with donor restrictions[e] 90,000
    Cr. Net assets without donor restrictions[e] 90,000
```

So a year that brings in \$90,000 of cash has only \$19,483 of revenue. The usual mistake is to record the \$90,000 as a contribution again when it arrives:

```statement
Bear Haven
Statement of Activities (Partial)
Year Ended December 31, Year 2

| Without donor restrictions | With donor restrictions | Total
Contributions (one year of the discount) | - | $19,483 | $19,483
Net assets released from restrictions | $90,000 | (90,000) | -
---
Change in net assets, before expenses | $90,000 | $(70,517) | $19,483
===
```

The same three things happen every year until nothing is left. The balance of net assets with donor restrictions equals the net receivable on every December 31, and the revenue of the six years adds up to the cash:

| Year | Contribution revenue | Cash collected | Pledges receivable, net, December 31 |
|---|---:|---:|---:|
| Year 1 | \$389,653 | \$0 | \$389,653 |
| Year 2 | 19,483 | 90,000 | 319,136 |
| Year 3 | 15,957 | 90,000 | 245,093 |
| Year 4 | 12,255 | 90,000 | 167,348 |
| Year 5 | 8,367 | 90,000 | 85,715 |
| Year 6 | 4,285 | 90,000 | 0 |
| **In all** | **\$450,000** | **\$450,000** | |

Each year's revenue after Year 1 is 5% of the balance before it, and Year 6 takes up \$1 of rounding.

```drawing
id: FIG-FAR-00314
# What is left of the pledge, year by year
text: Five stacked columns, one for each December 31 from Year 1 to Year 5. Each column is the amount promised and not yet collected. In Year 1, $389,653 of the $500,000 is the net receivable, and the other $110,347 is the discount and the allowance together. In Year 2, $319,136 is left with $80,864 over it, in Year 3, $245,093 with $54,907, in Year 4, $167,348 with $32,652, and in Year 5, $85,715 with $14,285. The last payment, in Year 6, brings all of it to zero.
slide: far/15.3/years/2
columns h=440 $ stacked
- (legend) green Pledges receivable, net
- (legend) gray Discount and allowance
- Year 1 | 389653 | 110347
- Year 2 | 319136 | 80864
- Year 3 | 245093 | 54907
- Year 4 | 167348 | 32652
- Year 5 | 85715 | 14285
[phone]
table | Net | Discount and // allowance
- Year 1 | $389,653 | $110,347
- Year 2 | 319,136 | 80,864
- Year 3 | 245,093 | 54,907
- Year 4 | 167,348 | 32,652
- Year 5 | 85,715 | 14,285
```

The discount rate is set when the promise is first recorded, and it is not changed later, even if market rates move, unless the NFP has elected to report the pledge at fair value.

<RealExample logos="american-heart-association" title="The discount comes back as contributions">

<Picture name="hourglass" />

On June 30, 2026, the American Heart Association had been promised about \$517 million that it had not received yet, and it reported \$440 million of it, after a discount of about \$74 million and an allowance of about \$3 million. Its [audited statements](https://www.heart.org/-/media/Annual-Report/2025-2026-Annual-Report-Files/FY_25_26_American_Heart_Association_Audited_Financial_Statements.pdf?sc_lang=en) say what happens to the discount later: "Accretion of the discounts is recognized as contribution revenue using the effective-interest method."

</RealExample>

<MultipleChoice id="MCQ-FAR-01516">

On December 31, Year 1, a donor unconditionally promised Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$100,000 on each December 31 of Years 2, 3, and 4, with no stipulation about its use. Bruin expects to collect every payment and recorded the pledge at \$272,325, its present value at 5%. It received the Year 2 payment on time. What amount should Bruin report as the change in net assets with donor restrictions from the pledge for Year 2?

- (\$100,000)
  > This is the release alone. The pledge also earns one year of its discount, \$13,616, which is contribution revenue with donor restrictions.
- [o] (\$86,384)
  > One year of the discount adds \$13,616 (\$272,325 × 5%), and the payment that came due releases \$100,000.
- \$13,616
  > This is the discount alone. The time restriction on the \$100,000 payment ended when it came due, so that amount is released from this class.
- \$113,616
  > This counts the \$100,000 as a new contribution. It was part of the revenue recorded in Year 1, so the cash only collects a receivable.

The discount is accreted at the original rate and reported as contribution revenue in the pledge's own class: \$272,325 × 5% = \$13,616. The \$100,000 payment collects a receivable, and its time restriction ends when it is due, so \$100,000 is released to net assets without donor restrictions. The class with donor restrictions changes by \$13,616 - \$100,000 = (\$86,384). It ends the year at \$185,941, the same as the net receivable.

```drawing
id: FIG-FAR-01585
# The payment takes out more than the discount adds
text: A running total: January 1, $272,325; discount accreted, plus $13,616; payment due, released, minus $100,000; December 31, $185,941. The change for the year is -$86,384.
bridge h=360 $
- (start) January 1 | 272325
- Discount // accreted | +13616
- Payment due, // released | -100000
- (total) December 31 | 185941
small The change for the year is -$86,384.
[phone]
table | Amount
- January 1 | $272,325
- Discount accreted | 13,616
- Payment due, released | (100,000)
- (total) December 31 | $185,941
small The change for the year is -$86,384.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01517">

On December 31, Year 1, Koala College, a nongovernmental, not-for-profit entity, recorded an unconditional promise of \$400,000, due in five years, at its present value, using a 4% rate. It has not elected to report pledges at fair value. One year later, market rates have risen to 6%, and Koala still expects the full amount. How should Koala measure the pledge on that date?

- [o] At present value, discounted at the original 4%
  > The rate is set when the promise is first recorded, and a later change in market rates does not change it.
- At present value, discounted at the current 6%
  > This remeasures the pledge as if Koala reported it at fair value. Without that election, the original rate stays for the life of the pledge.
- At the amount recorded in Year 1, with no accretion
  > The payment is now a year closer, so the pledge is worth more. One year of the discount is added to the receivable and to contribution revenue.
- At the \$400,000 that Koala expects to collect
  > An NFP may skip the discount only for a pledge due within one year. This one is still due in four years.

A pledge due in more than one year is recorded at the present value of the cash that the NFP expects. The discount rate is set on that day and not changed later, unless the NFP has elected to report the pledge at fair value. So Koala keeps the 4% rate: it adds one year of the discount to the receivable and reports that amount as contribution revenue. The rise in market rates has no effect.

```drawing
id: FIG-FAR-01586
# The pledge keeps climbing along its own 4% path
text: A line chart of a $400,000 pledge over five years. It starts at $328,771 and climbs at 4% a year to $400,000. After one year it is at $341,922, on the 4% path. Measured at 6% it would drop to $316,837, which Koala does not do.
chart h=460 x=0..5 y=300000..400000:50000 $ xt="1 One year later, 5 Due" right=60
- line green 0,328771 1,341922 2,355599 3,369822 4,384615 5,400000 at=2,388000 ;; At the original 4%
- dot green 1,341922
- dot dark 1,316837 at=1.15,312000 ;; At 6%: not used
[phone]
chart h=460 x=0..5 y=300000..400000:50000 $ xt="1 One year later, 5 Due" right=60
- line green 0,328771 1,341922 2,355599 3,369822 4,384615 5,400000
- dot green 1,341922
- dot dark 1,316837
- note 0.2,390000 ;; At the original 4%
- note 1.3,316000 ;; At 6%: not used
```

</MultipleChoice>

#### When the Time Restriction on a Pledge Ends {/* #when-the-time-restriction-on-a-pledge-ends */}

The implied time restriction on a pledge generally ends when a payment is **due**, not when it is collected. Suppose that the workers' Year 3 payment, due December 31, reaches Bear Haven on January 20, Year 4. The release still belongs to Year 3. Until the cash arrives, the payment is a receivable like any other, without donor restrictions.

The restriction is only implied, so it gives way to what the donor says. If the letter, or the circumstances around it, make clear that the gift is meant to support the current year's activities, the pledge has no time restriction, even though the cash comes later.

<Picture name="dog-shot" />

A pledge can also have a purpose. A donor who promises money in later years for a vaccination program has set two restrictions, a date and a purpose, and the release waits until **the last one** has ended. The date comes first, because Bear Haven cannot spend money on a purpose before the money is available. Suppose a donor promises \$60,000 on December 31, Year 1, for vaccinations, payable on December 31, Year 2 (a future period, which creates an implied time restriction), and Bear Haven spends \$80,000 of its own cash on vaccinations during Year 2 before December 31. That spending releases nothing: the pledge was not yet due. On December 31, Year 2, the time restriction expires, and if Bear Haven spends at least \$60,000 on vaccinations in Year 3, the \$60,000 is released in Year 3.

A pledge to buy or build a long-lived asset is an exception. The donor's own words count for more than an implied date, so the pledge is generally released when the asset is placed in service, even if some payments are not due yet.

```drawing
id: FIG-FAR-00315
# The release waits for the last restriction
text: A timeline of Year 2 and Year 3 for a $60,000 pledge made on December 31, Year 1, for vaccinations. The $80,000 spent during Year 2 is too early, so it releases nothing. The pledge is due on December 31, Year 2, which meets the time restriction. The $60,000 spent during Year 3 meets the purpose, and the pledge is released.
slide: far/15.3/change/4
timeline 0..12 pad=0
- year gray 0..6 Year 2
- year gray 6..12 Year 3
- 3 $80,000 spent ;; Too early: __=yellow no release__
- 6 ^ The pledge is due ;; Time is met
- 9 $60,000 spent ;; __Released__
```

<MultipleChoice id="MCQ-FAR-01518">

In December, Year 1, Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, received two unconditional pledges, which it expected to collect in full:

| Pledge | Due | Collected |
|---|---|---|
| \$40,000, with no stated purpose | December 15, Year 2 | January 12, Year 3 |
| \$60,000 for its ranger program | December 31, Year 2 | December 31, Year 2 |

From February to October, Year 2, Grizzly spent \$75,000 of its other cash on the ranger program. What amount should Grizzly report as net assets released from restrictions for Year 2?

- \$0
  > This waits for the cash from the first pledge. An implied time restriction ends when a pledge is due, so the \$40,000 is released in Year 2.
- [o] \$40,000
  > The first pledge came due in Year 2, which ended its only restriction. The second still has to be spent on the ranger program after its due date.
- \$60,000
  > This releases each pledge as its cash arrives. The first pledge is released when it is due, and the second when both its date and its purpose have been met.
- \$100,000
  > This lets the earlier spending release the second pledge. Money that is not yet available cannot be spent on a purpose, so spending before the due date does not count.

A pledge with no stated purpose has only an implied time restriction, which generally ends when the payment is due, not when it is collected: \$40,000 is released in Year 2. The ranger pledge has two restrictions, a date and a purpose, and is released when the last one ends. The \$75,000 was spent before the pledge was due, so it does not meet the purpose. The \$60,000 is released once Grizzly spends that much on the program after December 31, Year 2.

```drawing
id: FIG-FAR-01587
# One pledge needs only a date, and the other needs two things
text: A timeline. December 15, Year 2: Due: $40,000 released. January 12, Year 3: Collected: no effect. A period: $40,000, until it is due. A period: $60,000, until it is due and then spent on rangers.
timeline 0..14 pad=40
- 11.5 ^ w=420 December 15, Year 2 ;; Due: __$40,000 released__
- 12.4 w=420 January 12, Year 3 ;; Collected: no effect
- span row=1 green 0..11.5 $40,000, until it is due
- span row=2 gray 0..14 $60,000, until it is due and then spent on rangers
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01519">

In January, Year 1, a donor unconditionally promised Bear Valley Hospital, a nongovernmental, not-for-profit entity, \$500,000 to build a clinic, payable in five equal installments on December 31 of Years 1 through 5. The donor set no period of use. The clinic was placed in service on July 1, Year 2, with a 20-year useful life. When should the hospital release the donor's restriction?

- As each payment comes due, in Years 1 through 5
  > This applies the implied time restriction of a pledge with no stated purpose. Here the donor's purpose, building the clinic, counts for more than the payment dates.
- In Year 5, when the last payment has been collected
  > Collection does not decide a release. The donor's purpose was met in Year 2, even though the hospital still had payments to receive.
- Over the clinic's 20-year useful life, from Year 2
  > The restriction would run on only if the donor had said how long the clinic must be used. The clinic is depreciated over 20 years, but the release is not spread with it.
- [o] In Year 2, when the clinic is placed in service
  > The donor's purpose was to build the clinic, and it is met once the clinic is ready for use, even with payments still to come.

A pledge to buy or build a long-lived asset is generally released when the asset is placed in service, even if some payments are not due yet, because the donor's stated purpose counts for more than an implied time restriction. With no stipulation about how long the clinic must be used, the whole restriction ends at once, on July 1, Year 2. Depreciation is an expense of later years in the without donor restrictions column, and it releases nothing.

```drawing
id: FIG-FAR-01588
# The clinic opens with four payments still to come
text: A timeline. Year 1: Paid. July 1, Year 2: In service: all released. Year 2: Due. Year 3: Due. Year 4: Due. Year 5: Due. A period: Restricted. Each payment is due on December 31.
timeline 0..5
- 1 Year 1 ;; Paid
- 1.5 ^ w=420 July 1, Year 2 ;; In service: __all released__
- 2 Year 2 ;; Due
- 3 Year 3 ;; Due
- 4 Year 4 ;; Due
- 5 Year 5 ;; Due
- span gray 0..1.5 Restricted
small Each payment is due on December 31.
```

</MultipleChoice>

#### When Less of a Pledge Will Come {/* #when-less-of-a-pledge-will-come */}

<Picture name="closed-office" />

An allowance recorded on the day of the promise only makes the revenue smaller. A drop in what the NFP expects to collect **after** that day is different: it is a loss. Expenses are reported only in the without donor restrictions column, so a drop in a pledge that is still with donor restrictions is reported as a **loss**, not an expense, in the with donor restrictions column.

Suppose that after the payment on December 31, Year 3, Polar Inc. closes, and Bear Haven now expects only half of the \$90,000 a year that it was counting on. At the same 5%, the pledge is worth half as much, \$122,547 in place of \$245,093:

```journal
Dec 31, Year 3
Dr. Loss on uncollectible pledges (with donor restrictions)[lo] 122,546
Dr. Discount on pledges receivable[ca] 12,454
    Cr. Allowance for uncollectible pledges[ca] 135,000
```

The allowance rises by the \$135,000 that will not come (\$45,000 a year for three years), and the discount falls by the part that belonged to it.

<MultipleChoice id="MCQ-FAR-01520">

At December 31, Year 2, Koala College, a nongovernmental, not-for-profit entity, has a donor's pledge for scholarships with a net carrying amount of \$91,670: the present value, at its original 6% rate, of \$50,000 payments due on December 31 of Years 3 and 4. That day, Koala learns that the donor is insolvent, and it now expects only 40% of each payment. What amount should Koala report as a loss, and in which class of net assets, respectively?

- \$36,668; with donor restrictions
  > This is the 40% that Koala still expects. The loss is the other 60% of the carrying amount.
- \$55,002; without donor restrictions
  > This puts the loss where expenses go. The pledge is still with donor restrictions, so its decrease is a loss in that class.
- [o] \$55,002; with donor restrictions
  > The pledge is worth 60% less than its carrying amount, and the scholarship pledge is still in net assets with donor restrictions.
- \$60,000; with donor restrictions
  > This is 60% of the \$100,000 of future payments. The pledge is carried at present value, so the loss is measured at present value too.

A drop in what an NFP expects to collect on a pledge after the day it was recorded is a loss, not less contribution revenue. At the original 6%, the payments still expected are worth \$91,670 × 40% = \$36,668, so the loss is \$91,670 - \$36,668 = \$55,002. Expenses are reported only in the without donor restrictions column, so the decrease in a pledge that is still with donor restrictions is reported as a loss in the with donor restrictions column.

</MultipleChoice>

#### The Note on Pledges {/* #the-note-on-pledges */}

The statement of financial position shows one net amount, so the notes explain it. An NFP discloses how much of its unconditional promises is due **within one year**, in **one to five years**, and in **more than five years**, along with the allowance, and it shows the discount there or on the face of the statement. Strictly, the allowance that the standard asks for holds only what the NFP found uncollectible after it recorded the promise. This chapter puts the first day's estimate in it too, and the net amount is the same either way. So the amounts by due date below are what donors promised, before either deduction. Bear Haven's last payment is due exactly five years after the first balance sheet date, so nothing is in the third group:

```statement
Bear Haven
Note: Pledges receivable
December 31, Year 1

| Amount
Due within one year | $100,000
Due in one to five years | 400,000
---
  Promised in all | 500,000
Less: allowance for uncollectible pledges | (50,000)
Less: discount to present value | (60,347)
---
Pledges receivable, net | $389,653
===
```

<Picture name="dinosaur-box" />

Conditional promises are left out of these amounts and disclosed on their own, because none of them is a receivable yet.

A real note has the same steps. On June 30, 2026, donors had promised the American Museum of Natural History, in New York, \$41.6 million that it had not received yet: \$11.3 million due within one year, \$18.9 million in one to five years, and \$11.4 million after that. The museum's balance sheet shows \$34.5 million, after a discount of \$6.5 million and an allowance of \$0.6 million. The note in its [audited statements](https://www.amnh.org/content/download/434105/6315256/file/consolidated-financial-statements-for-fiscal-years-ended-june-30-2026-and-2025.pdf) adds that its discount factors are set in the fiscal year in which each contribution begins and "are not subsequently adjusted".

<MultipleChoice id="MCQ-FAR-01521">

At December 31, Year 1, Polar University, a nongovernmental, not-for-profit entity, has an unconditional pledge of \$200,000 due on June 30 of each of Years 2 through 8. It has recorded an allowance of \$70,000 and a discount of \$203,000 on the pledge. Another donor promised \$300,000, payable in Year 4 only if Polar raises the same amount from others. What amount should Polar disclose in its notes as unconditional promises due in one to five years?

- \$527,000
  > This subtracts the allowance and the discount. The amounts by due date are what donors promised, and the note shows the two deductions apart from them.
- [o] \$800,000
  > The payments of Years 3, 4, 5, and 6 are due more than one year and no more than five years after the balance sheet date: 4 × \$200,000.
- \$1,000,000
  > This also counts the payment of June 30, Year 2. It is due within one year, which is a group of its own.
- \$1,100,000
  > This adds the matching promise. A conditional promise is not a receivable yet, so it is disclosed apart from the unconditional ones.

The note groups unconditional promises by when they are due, counted from the balance sheet date: within one year (June 30, Year 2, \$200,000), in one to five years (June 30 of Years 3 through 6, \$800,000), and in more than five years (June 30 of Years 7 and 8, \$400,000). From the total of \$1,400,000, it subtracts the allowance and the discount to reach the net receivable of \$1,127,000. The conditional promise is disclosed on its own, with the amount and its condition.

```drawing
id: FIG-FAR-01589
# Count the years from the balance sheet date
text: A timeline. A period: $200,000. A period: One to five years: $800,000. A period: Later: $400,000. Year 2. Year 3. Year 4. Year 5. Year 6. Year 7. Year 8. Each payment is $200,000, due on June 30. The line starts at December 31, Year 1.
timeline 0..8
- span gray 0..1 $200,000
- span green 1..5 One to five years: $800,000
- span gray 5..8 Later: $400,000
- 0.5 Year 2
- 1.5 Year 3
- 2.5 Year 4
- 3.5 Year 5
- 4.5 Year 6
- 5.5 Year 7
- 6.5 Year 8
small Each payment is $200,000, due on June 30. The line starts at December 31, Year 1.
```

</MultipleChoice>

### Conditional Promises {/* #conditional-promises */}

A conditional promise is **not** recognized as revenue or a receivable until the condition is met. Kodiak Partners pledges \$200,000 to Bear Valley Hospital on the condition that the hospital raises \$500,000 in matching funds by December 31. Until the hospital reaches the \$500,000 threshold, it records nothing. Once the condition is met:

```journal
Dr. Pledges receivable[a] 200,000
    Cr. Contribution revenue[r] 200,000
```

<Picture name="lab" />

In 2013, Nike co-founder Phil Knight and his wife, Penny, pledged \$500 million to a cancer institute in Oregon, which had to raise another \$500 million within two years. "If the campaign raises \$499 million, we are relieved of our pledge," Knight said, [as OPB reported](https://www.opb.org/news/article/cure-cancer-oregon-knight-institute-quest/). In June 2015, the institute's university [announced](https://news.ohsu.edu/2015/06/25/ohsu-sets-fundraising-record-by-meeting-1-billion-challenge-from-nike-co-founder-and-wife) that the money had been raised. We have not seen how the pledge was recorded. Under the rule above, though, a nongovernmental, not-for-profit organization that is promised money on such terms faces a barrier, and its donor has a right of release, so it has no revenue until the money is raised.

#### Conditional Gifts Received in Advance {/* #conditional-gifts-received-in-advance */}

Donors sometimes pay part of a conditional promise before the condition is met. The NFP holds the cash, but it has no right to keep it until it overcomes the barrier, so it records a liability, a **refundable advance**, not revenue. When the barrier is overcome, the advance becomes contribution revenue, along with any unpaid part of the promise, which is now an unconditional promise to give. Until then, the unpaid part is not recorded at all; the NFP discloses its conditional promises in the notes, with the amounts promised and a description of the conditions.

Panda Industries promises Bear Valley Hospital \$300,000 if the hospital obtains a state license for a new clinic by December 31, and it pays \$150,000 in advance on March 1. If the hospital fails, it must return the advance, and Panda owes nothing more.

```journal
Mar 1
Dr. Cash[a] 150,000
    Cr. Refundable advance[l] 150,000
```

The license is granted on October 15, so the condition is met:

```journal
Oct 15
Dr. Refundable advance[l] 150,000
Dr. Pledges receivable[a] 150,000
    Cr. Contribution revenue[r] 300,000
```

Meeting a condition and satisfying a restriction are different events. If Panda had also required the money to be spent on the clinic, the \$300,000 would be revenue with donor restrictions in October, released as the hospital spends it.

<MultipleChoice id="MCQ-FAR-00723">

In October, Year 1, Kodiak Corp. promised Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$200,000 only if it enrolls 500 children in its literacy program by June 30, Year 2. If Bruin falls short, it must return any amount advanced. Kodiak advanced \$80,000 in November, Year 1, and Bruin had enrolled 320 children by year-end. What amounts should Bruin report as contribution revenue for Year 1 and as a refundable advance at December 31, Year 1, respectively?

- [o] \$0; \$80,000
  > The barrier (500 children) has not been overcome, so nothing is revenue yet. The cash Bruin holds is a refundable advance, a liability.
- \$0; \$200,000
  > This records the whole promise as a receivable and a liability. The unpaid \$120,000 of a conditional promise is not recorded; Bruin discloses it in the notes.
- \$80,000; \$0
  > This treats the cash as earned when received. Cash paid on a conditional promise before the barrier is overcome must be returned if Bruin fails, so it is a liability.
- \$200,000; \$0
  > This treats the enrollment target as a restriction on how the money is used. A barrier with a right of release and a right of return makes the promise conditional, so it is not recognized until the barrier is overcome.

Kodiak's promise has a barrier (enrolling 500 children by a set date) and a right of release and return if Bruin fails, so it is a conditional promise. Enrolling 320 children is progress, but the barrier is overcome only at 500. Until then, the \$80,000 received is a refundable advance, and the other \$120,000 is disclosed as a conditional promise. When Bruin reaches 500 children, it moves the advance to contribution revenue and records the rest of the promise as a receivable and revenue.

```drawing
id: FIG-FAR-01590
# Most of the way there is still no revenue
text: Bars to compare. Children enrolled by year-end: 320 and 180 to go. What Bruin reports: $80,000 (a liability, until 500) and $120,000 (only disclosed).
stack max=500 Children enrolled by year-end
- green 320 320
- (hatch) 180 180 to go
stack max=200000 What Bruin reports
- dark 80000 $80,000 ;; A liability, until 500
- (hatch) 120000 $120,000 ;; Only disclosed
```

</MultipleChoice>

### Contributed Services {/* #contributed-services */}

<Picture name="builder" />

Volunteers give NFPs enormous amounts of time, but most of it is not recorded. Contributed services are recognized as contribution revenue only if **either** of these criteria is met:

1. The services **create or enhance a nonfinancial asset** (for example, a contractor builds a wall for a charity), **or**
2. **All three** of the following are true: the services require **specialized skills**, the person providing them **possesses those skills**, and the services would typically need to be **purchased** if not donated (for example, an attorney donates legal work).

When a service qualifies, the NFP records contribution revenue and an equal expense (or an asset, if the service created or enhanced a nonfinancial asset), measured at fair value.

A licensed CPA donates 40 hours of accounting services to Polar University. The CPA's normal billing rate is \$250 per hour, so the services are worth \$10,000 (40 × \$250). The services require specialized skills that the university would otherwise purchase:

```journal
Dr. Accounting expense[x] 10,000
    Cr. Contribution revenue (donated services)[r] 10,000
```

By contrast, fifteen volunteers who spend 200 hours sorting donations at Bruin Community Foundation's warehouse provide valuable help, but the work requires no specialized skills and does not enhance a nonfinancial asset. **No entry** is recorded. The same is true of general volunteers at a soup kitchen or gift shop.

<RealExample logos="wikipedia" title="Volunteers' time, and lawyers' time">

<Picture name="laptop" />

Wikipedia shows both sides of the rule. Volunteers all over the world do most of the work on it, and [the statements](https://upload.wikimedia.org/wikipedia/foundation/b/b3/Wikimedia_Foundation_FY26_Audit_Report_Final.pdf) of the nonprofit behind it, the Wikimedia Foundation, put no value on their time, because it does not meet the criteria. The same statements, for the year ended June 30, 2026, do record about \$461,000 of donated legal services, skilled work that the foundation would otherwise have to pay for.

</RealExample>

<MultipleChoice id="MCQ-FAR-00724">

Bear Haven, a nongovernmental, not-for-profit animal shelter, relies on volunteers. Which of the following donated services should Bear Haven recognize as contribution revenue?

- Local high school students who walk and feed the animals on weekends
  > This work needs no specialized skills and creates no nonfinancial asset, so it is not recognized, however valuable it is to the shelter.
- A practicing attorney who spends Saturdays answering the shelter's phones
  > The attorney has specialized skills, but answering phones does not require them. The test looks at the service provided, not at who provides it.
- Board members who attend monthly meetings and approve the annual budget
  > Governance by volunteer board members is not a specialized service the shelter would otherwise purchase, and it creates no nonfinancial asset.
- [o] A licensed electrician who rewires the kennel building at no charge
  > The rewiring enhances a nonfinancial asset, the building. It would also qualify under the second test: it requires specialized skills, the electrician has them, and the shelter would otherwise pay for the work.

An NFP recognizes contributed services, at fair value, only if they create or enhance a nonfinancial asset, or if they require specialized skills, are provided by people who have those skills, and would typically be purchased if not donated. The electrician's work meets both tests. The other three, though useful, meet neither, so Bear Haven records no entry for them and may describe them in the notes.

```drawing
id: FIG-FAR-01591
# It is the work that counts, not who does it
text: Questions in order. Does the work build or improve an asset? If yes: Electrician: revenue. Does it need a skill that the giver has? If no: Feeding, phones: no entry. Would the shelter buy it otherwise? If no: Board meetings: no entry. At the end: Revenue.
fork
- Does the work build or improve an asset? | Yes > __Electrician: revenue__
- Does it need a skill that the giver has? | No > Feeding, phones: no entry
- Would the shelter buy it otherwise? | No > Board meetings: no entry
- (end) Revenue
```

</MultipleChoice>

### Contributed Collection Items {/* #contributed-collection-items */}

Works of art, historical treasures, and similar items **need not be capitalized** if all three conditions are met:

1. The items are **held for public exhibition, education, or research** in furtherance of public service, not for financial gain.
2. The items are **protected, kept unencumbered, cared for, and preserved**.
3. The NFP's policy requires proceeds from sales of collection items to be used to acquire **other collection items** or for the **direct care** of existing collections.

If the NFP elects not to capitalize, it records neither an asset nor revenue. The policy must be applied consistently and disclosed.

<RealExample logos="moma" title="A museum with no art on its balance sheet">

<Picture name="painting" />

The Museum of Modern Art in New York has made that choice. It owns Van Gogh's *The Starry Night*, but on [its statement of financial position](https://production-gcp.moma.org/docs/about/MoMAFY_26.pdf) for June 30, 2026, the line for its collections has only a dash, and none of its \$2.8 billion of assets is art. When the museum buys a work, its net assets go down, and no asset takes the place of the cash: it spent about \$20 million on art in fiscal 2026. Another museum may choose to capitalize its collection.

</RealExample>

### Contributed Materials and Supplies {/* #contributed-materials-and-supplies */}

Significant contributed materials are recognized at **fair value** as both an asset (or an expense, if used immediately) and contribution revenue:

```journal
Dr. Inventory (donated supplies)[a] 15,000
    Cr. Contribution revenue (donated materials)[r] 15,000
```

Contributed nonfinancial assets (gifts in kind) are presented as a **separate line item** in the statement of activities, apart from contributions of cash and other financial assets. Under U.S. GAAP for contributed nonfinancial assets, the notes must also provide three mandatory disclosures:

1. **Disaggregation by category and use:** Break down contributed nonfinancial assets by category (such as food, medicines, clothing, services, or use of facilities) and state qualitatively whether each category was **monetized** (sold) or **utilized** during the period. For categories that were utilized, describe the **programs or other activities** in which the assets were used.
2. **Monetization policy:** State the NFP's **policy (if any)** about monetizing rather than utilizing contributed nonfinancial assets.
3. **Donor restrictions, valuation techniques, and principal market:** Describe any **donor-imposed restrictions** on the contributed nonfinancial assets, the **valuation techniques and inputs** used to determine fair value at initial recognition, and the **principal market** (or most advantageous market) used to measure fair value if a donor-imposed restriction prohibits the NFP from selling or using the assets in that market.

Fair value has to come from the right **market**, one where the goods can be sold. In the FASB's illustrative example for contributed nonfinancial assets, an NFP values donated food, clothing, and household goods at wholesale prices for similar products in the United States. It also receives medicines that cannot legally be sold in the United States, and it values those at wholesale prices in the countries where they can be sold, not at U.S. prices.

```drawing
id: FIG-FAR-00316
# The price comes from a market where the goods can be sold
text: Two gifts and their markets. Canned food is valued at wholesale prices in the United States. Medicine that cannot be sold in the United States is valued at wholesale prices where it can be sold.
slide: far/15.8/food/3
cards h=240
- ![grocery-aisle] Canned food ;; Wholesale prices // in the United States
- ![medicine] Medicine that cannot be sold in the U.S. ;; Wholesale prices // where it can be sold
```

The choice of market can matter more than anything else about the gift. In January 2019, California's attorney general [announced a settlement](https://oag.ca.gov/news/press-releases/attorney-general-becerra-announces-410000-settlement-giving-children-hope-after) with a charity called Giving Children Hope. Two of its affiliates had bought medicines from a wholesaler in the Netherlands for less than \$225,000 and donated them to the charity, which reported them as gifts worth more than \$34.9 million, using U.S. prices. "GCH should not have reported \$34.9 million in revenue and donations when the pharmaceuticals cost less than \$225,000," the attorney general said. The charity agreed to pay \$400,000 and to end its program of donated medicines. When you check a gift in kind, look at where the price came from, and look twice at a gift from the NFP's own affiliate.

<MultipleChoice id="MCQ-FAR-00725">

In Year 1, Polar University, a nongovernmental, not-for-profit entity, received the following gifts:

| Gift | Fair value |
|---|---:|
| A painting added to the collection of its art museum | \$250,000 |
| Laboratory supplies, used in Year 1 | 15,000 |
| Time of volunteer museum guides, who need no special skills | 40,000 |

The museum holds its collection for public exhibition, protects and preserves it, and must use any proceeds from selling collection items to buy other collection items. Polar's policy is not to capitalize collections. What amount should Polar report as contribution revenue from these gifts for Year 1?

- [o] \$15,000
  > Only the laboratory supplies are recognized, at fair value, as contribution revenue, with an equal expense because they were used in Year 1.
- \$55,000
  > This also recognizes the volunteer guides. Contributed services that need no specialized skills and do not create or enhance a nonfinancial asset are not recognized.
- \$265,000
  > This also recognizes the painting. The collection meets all three conditions, and Polar's policy is not to capitalize, so it records neither an asset nor revenue for collection items.
- \$305,000
  > This recognizes all three gifts. The painting falls under Polar's policy of not capitalizing collections, and the volunteers' services meet neither recognition test.

Contributed materials are recognized at fair value: the supplies are \$15,000 of contribution revenue and, because they were used, \$15,000 of expense. A collection item need not be capitalized when it is held for public exhibition, education, or research, is protected and preserved, and its sale proceeds must go to other collection items or the direct care of the collection; with a policy of not capitalizing, Polar records no asset and no revenue for the painting. The guides' time is not recognized, because the work needs no specialized skills and creates no nonfinancial asset.

</MultipleChoice>

#### Contributed Use of Facilities {/* #contributed-use-of-facilities */}

<Picture name="warehouse" />

A donor can give the use of an asset instead of the asset itself, as when a company lets an NFP occupy space rent-free. The NFP receives something it would otherwise pay for, so it recognizes contribution revenue at the **fair rental value** of what it uses (the rent it would pay for the same space in an arm's-length lease) and an equal rent expense, assigned to the functions that use the space. The donor's own costs of the space, such as its depreciation and property taxes, do not measure the gift. Like supplies, the use of facilities is a contributed nonfinancial asset, so it is part of the separate line for gifts in kind and the notes that describe them.

Kodiak Corp. lets Bruin Community Foundation use a floor of its office building rent-free for all of Year 1. Similar space rents for \$4,000 a month, and Kodiak's depreciation and taxes on the floor are \$18,000 a year. Bruin uses 75% of the space for its programs and 25% for administration:

```journal
Dr. Rent expense[x] 48,000
    Cr. Contribution revenue (contributed use of facilities)[r] 48,000
```

Bruin reports \$36,000 of the rent in program services and \$12,000 in management and general. Kodiak's \$18,000 of costs plays no part.

<MultipleChoice id="MCQ-FAR-00726">

From April 1 through December 31, Year 1, Panda Industries let Grizzly Wildlife Fund, a nongovernmental, not-for-profit entity, use a warehouse rent-free. Comparable space rents for \$3,000 a month, and Panda's depreciation on the warehouse is \$20,000 a year. Grizzly also received and used donated veterinary supplies with a fair value of \$10,000, and volunteers with no special skills spent 1,500 hours feeding animals, time it values at \$8 an hour. What amount should Grizzly report as contribution revenue for Year 1?

- \$25,000
  > This measures the use of the warehouse at Panda's depreciation for nine months (\$15,000). A contribution is measured at the fair value of what the NFP receives, here the rent it would otherwise pay.
- [o] \$37,000
  > Nine months of free rent at its \$3,000 monthly fair value (\$27,000) plus the \$10,000 of supplies.
- \$46,000
  > This recognizes a full year of rent. Grizzly used the warehouse only from April 1, so it received nine months of use in Year 1.
- \$49,000
  > This adds the volunteers' time (\$12,000). Services that need no specialized skills and do not create or enhance a nonfinancial asset are not recognized.

The use of facilities is a contributed nonfinancial asset, recognized at its fair value, 9 × \$3,000 = \$27,000, with an equal rent expense. The supplies are recognized at their \$10,000 fair value, as revenue and, because they were used, as expense. The volunteers' time is not recognized. Contribution revenue is \$27,000 + \$10,000 = \$37,000; Panda's depreciation does not measure the gift.

</MultipleChoice>

### Timing of Restricted Contributions {/* #timing-of-restricted-contributions */}

A restriction affects **classification**, not **timing**. Contributions with donor restrictions are recognized as revenue with donor restrictions in the period they are received or unconditionally pledged. They are not deferred until the restriction is met. When the restriction is later satisfied, the release moves the amount to without donor restrictions.

<MultipleChoice id="MCQ-FAR-00727">

In December, Year 1, a donor gave Polar University, a nongovernmental, not-for-profit entity, \$300,000 in cash to fund scholarships for students who enroll in Year 2. The gift has no conditions. How should Polar report the gift in its Year 1 financial statements?

- As a liability, deferred until the scholarships are awarded
  > A restriction on how or when money may be used does not delay recognition. Only a conditional gift received in advance, with a barrier and a right of return, is a liability.
- As a contribution without donor restrictions
  > The donor limited the gift to scholarships for Year 2 students, so it belongs in net assets with donor restrictions until Polar awards them.
- [o] As a contribution with donor restrictions
  > The gift is unconditional, so it is revenue in Year 1, when it is received. The donor's restriction puts it in net assets with donor restrictions.
- In the notes only, until the scholarships are awarded
  > Disclosure without recognition is for conditional promises not yet met. This gift has no conditions and has been received in cash, so Polar recognizes it.

A restriction affects classification, not timing. Polar recognizes the \$300,000 as contribution revenue with donor restrictions when it receives the gift in Year 1. When it awards the scholarships in Year 2, it releases \$300,000 from restriction to the without donor restrictions column, where the scholarships are reported. Scholarships that require no service from students are a scholarship allowance, a reduction of tuition revenue, not an expense.

</MultipleChoice>

#### Gifts of Long-Lived Assets {/* #gifts-of-long-lived-assets */}

<Picture name="gift-microscope" />

Gifts of buildings and equipment, and gifts of cash to buy them, follow the same principle, with one rule about when a restriction ends. A long-lived asset given with **no donor stipulations** is a contribution without donor restrictions, even though the NFP will use it for many years; the NFP may not imply a time restriction over its useful life. Cash that a donor restricts to buying or building a long-lived asset is with donor restrictions until the NFP **places the asset in service**. At that point the whole restriction expires at once, and the release is reported then, not spread over the asset's useful life. Only an explicit donor stipulation about how long the asset must be used keeps a restriction in place after that, and the restriction then expires over the stipulated period.

In Year 1, a donor gives Bear Haven \$90,000 restricted to buying an animal transport van. Bear Haven buys a van for \$100,000, paying the other \$10,000 from unrestricted cash, and places it in service on April 1, Year 2. It reports \$90,000 of net assets released from restrictions in Year 2. The van's depreciation is an expense in the without donor restrictions column, like every expense, and nothing more is released in later years.

<MultipleChoice id="MCQ-FAR-00728">

In November, Year 1, a donor gave Bear Valley Hospital, a nongovernmental, not-for-profit entity, \$400,000 restricted to buying an MRI unit, without saying how long it must be used. The hospital bought the unit for \$500,000, using \$100,000 of its own unrestricted cash, and placed it in service on July 1, Year 2. The unit is depreciated straight-line over 10 years with no salvage value. What amount, if any, should Bear Valley report as net assets released from restrictions for this gift in Year 2?

- \$0
  > This keeps the gift restricted while the unit is in use, as if the donor had required the hospital to keep it for a set period. With no such stipulation, the restriction expires when the unit is placed in service.
- \$20,000
  > This releases the gift as the unit is depreciated (\$400,000 ÷ 10 × 6/12). Unless the donor says how long the asset must be used, the whole restriction expires when the asset is placed in service.
- [o] \$400,000
  > The donor's purpose was met when the hospital placed the MRI unit in service on July 1, Year 2, so the whole restricted gift is released then.
- \$500,000
  > This releases the full cost of the unit. Only the \$400,000 gift was restricted; the hospital's own \$100,000 was never in net assets with donor restrictions.

Absent a donor stipulation about how long a long-lived asset must be used, a restriction on a gift for acquiring the asset expires when the asset is placed in service. Bear Valley releases the full \$400,000 in Year 2. Depreciation of \$25,000 (\$500,000 ÷ 10 × 6/12) is an expense in the without donor restrictions column, and nothing further is released in later years.

```drawing
id: FIG-FAR-01592
# Depreciation goes on, but the release comes only once
text: Columns. Year 2: $400,000 (Released from restrictions), $25,000 (Depreciation). Year 3: $0 (Released from restrictions), $50,000 (Depreciation). Year 4: $0 (Released from restrictions), $50,000 (Depreciation).
columns h=360 $
- (legend) green Released from restrictions
- (legend) gray Depreciation
- Year 2 | 400000 | 25000
- Year 3 | 0 | 50000
- Year 4 | 0 | 50000
[phone]
table | Released | Depreciation
- Year 2 | __$400,000__ | $25,000
- Year 3 | 0 | 50,000
- Year 4 | 0 | 50,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00729">

In Year 1, Polar University, a nongovernmental, not-for-profit entity, received the following gifts:

| Gift | Amount |
|---|---:|
| Building, with no donor stipulations | \$2,000,000 |
| Laboratory equipment the donor requires Polar to use in its chemistry program for at least five years | 300,000 |
| Cash restricted to buying a telescope, not yet bought at December 31, Year 1 | 500,000 |

What amount should Polar report as contributions without donor restrictions for Year 1?

- \$0
  > This implies a time restriction on the building over its useful life. A long-lived asset given without donor stipulations is a contribution without donor restrictions.
- [o] \$2,000,000
  > Only the building came with no donor stipulations. The equipment carries an explicit five-year use requirement, and the telescope cash is restricted until the telescope is placed in service.
- \$2,300,000
  > This also includes the laboratory equipment. The donor explicitly stipulated how long the equipment must be used, so it is with donor restrictions, released over the five years.
- \$2,500,000
  > This also includes the telescope cash. A gift restricted to buying a long-lived asset stays with donor restrictions until the asset is bought and placed in service.

Restrictions come only from donors, and an NFP may not imply a time restriction of its own on a gift of a long-lived asset. The building, given with no stipulations, is \$2,000,000 of contributions without donor restrictions. The equipment (\$300,000) and the telescope cash (\$500,000) are contributions with donor restrictions: the first until its five-year use period runs, the second until Polar places the telescope in service.

</MultipleChoice>

---

## Fundraising Events {/* #fundraising-events */}

When an NFP holds a fundraising event that gives donors something of value in return, such as a dinner or concert, the donor's payment is part exchange and part contribution:

| Component | Treatment |
|---|---|
| Fair value of the benefit the donor receives | **Exchange (special event) revenue** |
| Payment in excess of that fair value | **Contribution revenue** |
| Cost of the benefit provided | **Expense**, reported as **costs of direct benefits to donors**, not as fundraising |

Grizzly Wildlife Fund, an NFP, holds a gala dinner. Tickets cost \$500 each, and the fair value of the dinner is \$120. For each ticket sold, contribution revenue is \$380 (\$500 - \$120) and special event revenue is \$120:

```journal
Dr. Cash[a] 500
    Cr. Contribution revenue[r] 380
    Cr. Special event revenue[r] 120
```

The cost of the dinner, \$80 per plate, is recorded as an expense. It is the cost of what the donor bought, not a cost of raising contributions; the costs of promoting the gala, such as printed invitations, are fundraising expenses.

```journal
Dr. Costs of direct benefits to donors[x] 80
    Cr. Cash[a] 80
```

```drawing
id: FIG-FAR-00317
# Only what the guest pays above the dinner's value is a gift
text: Two bars on the same scale. The $500 ticket is $120 of special event revenue, the fair value of the dinner, and $380 of contribution revenue. The $80 that the dinner costs Grizzly is an expense, costs of direct benefits to donors.
slide: far/15.5/gala
[left 32]
image charity-dinner 1:1 w=440
[right]
stack max=500 The ticket: $500
- gray 120 $120 ;; Special event // revenue
- green 380 $380 ;; Contribution revenue
stack max=500 What the dinner costs Grizzly
- dark 80 $80 ;; Costs of direct benefits to donors
```

<MultipleChoice id="MCQ-FAR-00730">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, held a benefit concert in Year 1 and sold 400 tickets at \$250 each. The fair value of the concert and reception each ticket holder received was \$90, and Bruin's cost to provide them was \$60 per ticket. What amount should Bruin report as contribution revenue from the ticket sales?

- \$36,000
  > This is the exchange part of the payments, 400 × \$90, which Bruin reports as special event revenue. The contribution is what donors paid above the value they received.
- [o] \$64,000
  > Each ticket holder paid \$160 more than the \$90 fair value of the benefits, so contribution revenue is 400 × \$160.
- \$76,000
  > This subtracts Bruin's \$60 cost instead of the \$90 fair value. The split depends on the value of what the donor receives; Bruin's cost is reported separately as costs of direct benefits to donors.
- \$100,000
  > This treats the whole ticket price as a contribution. Part of each payment buys the concert and reception, an exchange transaction.

A payment for a special event is part exchange and part contribution. The exchange part is the fair value of the benefits the donor receives; the rest is a contribution: 400 × (\$250 - \$90) = \$64,000. Bruin's \$24,000 cost of the concert (400 × \$60) is an expense, reported as costs of direct benefits to donors, not as a reduction of revenue.

```journal
Dr. Cash[a] 100,000
    Cr. Contribution revenue[r] 64,000
    Cr. Special event revenue[r] 36,000
```

</MultipleChoice>

---

## Transfers Through Intermediaries {/* #transfers-through-intermediaries */}

Sometimes a donor gives assets to one organization (the **recipient**, such as a community foundation) for the benefit of another (the **specified beneficiary**). Whether the recipient has received a contribution or is simply acting as an agent depends on two factors:

```mermaid
%% FIG-FAR-00318
graph TD
    A[Donor transfers assets to Recipient Entity] --> B{Does the recipient have variance power?}
    B -->|Yes| C[Recipient records contribution revenue]
    B -->|No| D{Is the recipient financially interrelated with the beneficiary?}
    D -->|Yes| E[Recipient records contribution revenue]
    D -->|No| F[Recipient records a liability to the specified beneficiary]
```

| Term | Meaning |
|---|---|
| **Variance power** | The donor has explicitly given the recipient the unilateral power to redirect the assets to a beneficiary other than the one specified |
| **Financially interrelated** | (1) One entity has the ability to **influence the operating and financial decisions** of the other, **and** (2) one entity has an **ongoing economic interest** in the other's net assets |
| **Specified beneficiary** | The entity the donor intends to receive the assets ultimately |

Panda Industries donates \$300,000 to Bruin Community Foundation, specifying Bear Valley Hospital as the beneficiary. The foundation's entry depends on the facts:

| Facts | Foundation Records |
|---|---|
| The foundation has **variance power** | Dr. Cash \$300,000; Cr. Contribution revenue \$300,000 |
| No variance power, but the foundation and hospital are **financially interrelated** | Dr. Cash \$300,000; Cr. Contribution revenue \$300,000 |
| **Neither** | Dr. Cash \$300,000; Cr. Liability to Bear Valley Hospital \$300,000 |

In the last case the foundation is only an agent or intermediary, so the transfer is **not** its contribution.

The specified beneficiary, Bear Valley Hospital, recognizes its **right to the assets** held by the recipient **unless** the donor explicitly granted the recipient variance power. If the two entities are financially interrelated, the hospital reports an **interest in the net assets** of the foundation. Otherwise, it reports a receivable (or a beneficial interest) and contribution revenue.

```drawing
id: FIG-FAR-00319
# When the foundation is only an agent, the revenue is the hospital's
text: Money on its way from Panda Industries through Bruin Community Foundation to Bear Valley Hospital. Panda gives $300,000. The foundation has the cash and an equal liability to the hospital. The hospital has a $300,000 receivable and $300,000 of contribution revenue.
slide: far/15.4/pass
svg w=1680 h=500
<g><picture name="check" x="250" y="320" width="310" height="310" /><text x="250" y="390" text-anchor="middle" font-weight="500">Panda Industries</text><text x="250" y="444" text-anchor="middle">Gives $300,000</text></g>
<road y="180" from="450" to="650" />
<g><picture name="office" x="840" y="320" width="310" height="310" /><text x="840" y="390" text-anchor="middle" font-weight="500">Bruin Community Foundation</text><text x="840" y="444" text-anchor="middle">Cash, and a liability</text></g>
<road y="180" from="1030" to="1230" />
<g><picture name="hospital" x="1430" y="320" width="310" height="310" /><text x="1430" y="390" text-anchor="middle" font-weight="500">Bear Valley Hospital</text><text x="1430" y="444" text-anchor="middle">A receivable, and revenue</text></g>
[phone]
cards h=170
- ![check] Panda Industries ;; Gives $300,000
- ![office] Bruin Community Foundation ;; Cash, and a liability
- ![hospital] Bear Valley Hospital ;; A receivable, and revenue
```

<RealExample logos="feeding-america" title="Donated food that it has the power to redirect">

<Picture name="donated-food" />

Variance power can bring in a great deal of revenue. Feeding America, a network of food banks, recorded about \$4.7 billion of donated food in the year ended June 30, 2026. Its national donors send most of that food straight to local food banks, but its contracts let Feeding America redirect it. So the food is Feeding America's contribution revenue, and then its expense. Money that it passes on without that power is not its revenue ([audited statements](https://www.feedingamerica.org/sites/default/files/2026-10/Feeding_America_26_FS_Final.pdf), Note 2).

</RealExample>

<MultipleChoice id="MCQ-FAR-00731">

Kodiak Corp. gives \$150,000 in cash to Bruin Community Foundation, a nongovernmental, not-for-profit entity, and instructs the foundation to pass it to Polar University for scholarships. Kodiak did not give the foundation the power to redirect the gift, and the foundation and the university are not financially interrelated. How should the foundation report the \$150,000 it receives?

- [o] As a liability to Polar University
  > With no variance power and no financial interrelationship, the foundation is only an agent. It records the cash it holds and an equal liability to the university.
- As contribution revenue with donor restrictions
  > A recipient reports contribution revenue only if it has variance power or is financially interrelated with the beneficiary. The foundation has neither, so the gift is not its contribution, restricted or not.
- As contribution revenue without donor restrictions
  > This treats the cash as the foundation's to spend as it chooses. The foundation must pass the money to the university and has no power to keep or redirect it.
- In the notes only, with no amounts recognized
  > The foundation holds the cash, so it must record it, along with its obligation to pass it on. Recording nothing would leave an asset and a liability off its statement of financial position.

A recipient that receives assets for a specified beneficiary reports a contribution only if the donor granted it variance power or the two entities are financially interrelated. Otherwise it is an agent: Bruin debits cash and credits a liability to Polar University for \$150,000, and the liability is settled when the foundation pays the university. Polar University, as the specified beneficiary, recognizes its right to the assets and contribution revenue.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00732">

Bruin Community Foundation raises money for Polar University, and both are nongovernmental, not-for-profit entities. The university appoints the foundation's board and has an ongoing economic interest in its net assets. Kodiak Corp. gives the foundation \$150,000 for the university's scholarships, without the power to redirect the gift. How should Polar University report the gift before the foundation transfers the cash?

- As a receivable from the foundation and contribution revenue
  > A beneficiary reports a receivable and contribution revenue when it is not financially interrelated with the recipient. Polar and the foundation are interrelated, so Polar reports its interest in the foundation's net assets instead.
- Not at all until the foundation transfers the cash to it
  > A beneficiary recognizes nothing only when the donor explicitly gave the recipient variance power. Kodiak did not, so Polar recognizes its right to the gift now.
- As a conditional promise to give, disclosed in the notes
  > The gift has no barrier and no right of return or release. It is an unconditional gift that the foundation holds for Polar, so Polar recognizes its right to it.
- [o] As a change in its interest in the foundation's net assets
  > Polar can influence the foundation's decisions and has an ongoing economic interest in its net assets, so the two are financially interrelated. Polar reports its interest in the foundation's net assets, which the gift increases.

Because the university appoints the foundation's board and has an ongoing economic interest in its net assets, the two are financially interrelated. The foundation therefore records the \$150,000 as its own contribution revenue, and the university, as the specified beneficiary, reports an interest in the foundation's net assets and adjusts it for its share of the change in them, here an increase of \$150,000. Without the interrelationship, the foundation would record a liability, and the university a receivable and contribution revenue.

```drawing
id: FIG-FAR-01593
# The foundation's revenue raises the university's interest
text: Kodiak: Gives $150,000. The foundation: Contribution revenue of $150,000. The university: Its interest in the foundation rises by $150,000.
cards h=200
- ![check] Kodiak ;; Gives $150,000
- ![office] The foundation ;; Contribution revenue of $150,000
- ![university] The university ;; Its interest in the foundation rises by $150,000
```

</MultipleChoice>

### Other Transfers That Are Not Contributions {/* #other-transfers-that-are-not-contributions */}

Variance power and financial interrelationship decide how a recipient reports a gift it holds for a beneficiary the donor named. Some transfers are not contributions at all, whoever the beneficiary is, because the resource provider has not really given the assets away. The recipient reports the assets it holds and an equal liability, and the resource provider keeps an asset, when any of the following is true:

- The resource provider keeps the unilateral right to redirect the assets to another beneficiary.
- The transfer is revocable or repayable, for example because it comes with the resource provider's conditional promise.
- The resource provider controls the recipient and names an unaffiliated beneficiary.
- The resource provider names itself or its affiliate as the beneficiary, unless the two entities are financially interrelated and the transfer is an equity transaction.

<Picture name="signpost" />

Do not confuse the first case with variance power. Variance power is the **recipient's** power to redirect the gift, granted by the donor, and it makes the gift the recipient's contribution. A right to redirect that the **donor** keeps means the donor has not yet given anything away, so neither the recipient nor the named beneficiary has a contribution.

The last case is common at community foundations. Bear Haven, an animal shelter, transfers \$500,000 to Bruin Community Foundation, with which it is not financially interrelated, to create a fund whose investment income Bruin will pay to Bear Haven, and it grants Bruin no variance power. Bruin reports the \$500,000 as a liability to Bear Haven, not as contribution revenue, and Bear Haven reports its beneficial interest in the fund as an asset, not as an expense.

<MultipleChoice id="MCQ-FAR-00733">

Grizzly Health Foundation raises money for Bear Valley Hospital, and both are nongovernmental, not-for-profit entities. The hospital appoints the foundation's board and has an ongoing economic interest in its net assets. In Year 1, Panda Industries gave the foundation \$200,000 for the hospital but reserved the right, until the money is paid out, to redirect it to another hospital. How should the foundation and the hospital report the \$200,000 at December 31, Year 1, respectively?

- As contribution revenue; not at all
  > This treats Panda's right to redirect the gift as if it were variance power. Variance power is granted by the donor to the recipient and makes the gift the recipient's; a right the donor keeps means no gift has been made yet.
- As contribution revenue; as an increase in its interest in the foundation
  > This applies the rule for financially interrelated entities. That rule decides how a contribution is reported, but Panda's right to redirect the money means the transfer is not a contribution at all.
- As a liability; as an increase in its interest in the foundation
  > The hospital's interest follows the foundation's net assets, which do not change when the foundation records a liability. The hospital has no right to the money while Panda can redirect it.
- [o] As a liability; not at all
  > Because Panda kept the unilateral right to redirect the money, the transfer is not a contribution. The foundation holds the cash with an equal liability, and the hospital has nothing to recognize yet.

A transfer is not a contribution, whatever the relationship between the recipient and the beneficiary, if the resource provider keeps the unilateral right to redirect the assets to another beneficiary. The foundation records the cash and a liability, and Panda, not the hospital, still has a claim to the money. If Panda later gives up that right, the transfer becomes a contribution, and because the foundation and the hospital are financially interrelated, the foundation would then report contribution revenue and the hospital an increase in its interest in the foundation's net assets.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00734">

Bear Haven, a nongovernmental, not-for-profit animal shelter, transferred \$400,000 to Bruin Community Foundation, also a nongovernmental, not-for-profit entity, to establish a fund whose investment income Bruin will pay to Bear Haven each year. Bear Haven did not grant Bruin variance power, and the two entities are not financially interrelated. How should Bruin and Bear Haven report the transfer, respectively?

- As contribution revenue; as contribution expense
  > This treats the transfer as a gift from Bear Haven to the foundation. Bear Haven named itself as the beneficiary, so it has kept the benefit of the assets and given nothing away.
- As contribution revenue; as an asset, its beneficial interest
  > Bear Haven's side is right, but the foundation has received no contribution. It holds the assets for the entity that transferred them, so it reports a liability.
- As a liability; as contribution expense
  > The foundation's side is right, but Bear Haven still benefits from the assets. A resource provider that names itself as the beneficiary reports an asset, not an expense.
- [o] As a liability; as an asset, its beneficial interest
  > A transfer in which the resource provider names itself as the beneficiary is not a contribution unless it is an equity transaction between financially interrelated entities. The foundation reports a liability, and Bear Haven an asset.

When a resource provider transfers assets to a recipient and names itself or its affiliate as the beneficiary, the transfer is not a contribution, unless the two are financially interrelated and the transfer is an equity transaction. Bruin is holding the \$400,000 for Bear Haven, so it records the cash and a liability to Bear Haven, and Bear Haven reports its beneficial interest in the fund as an asset. Community foundations often call such funds agency endowments.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Exchange transactions vs. contributions | Reciprocal transfers of commensurate value follow the revenue recognition standard; nonreciprocal transfers follow not-for-profit contribution rules |
| Unconditional vs. conditional | Conditional requires **both** a barrier to overcome and a right of return or release; do not recognize revenue until the barrier is met (advance cash = refundable advance) |
| Unconditional promises (pledges) | Recognize at fair value (present value if due beyond one year); promises due in future periods carry an implied time restriction until the period due |
| Contributed services | Recognize at fair value only if they create/enhance a nonfinancial asset, or require specialized skills provided by qualified individuals that would otherwise be purchased |
| Contributed collections | Capitalization is optional if held for public exhibition/education/research, protected and preserved, and proceeds from sales are used for new items or direct care |
| Gifts in kind | Present on a separate line in the statement of activities; disclose disaggregation by category (monetized vs. utilized and programs used), monetization policy, donor restrictions, valuation techniques, and principal market |
| Fundraising events | Separate the exchange portion (fair value of direct donor benefits, such as a dinner) from the contribution portion |
| Transfers through intermediaries | Recipient with **variance power** or financially interrelated with beneficiary recognizes contribution revenue; an agent without variance power records a liability to the specified beneficiary |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00743">

On December 31, Year 1, a donor made an unconditional promise to give Bruin Community Foundation, a nongovernmental, not-for-profit entity, \$100,000 on December 31, Year 3, with no stipulation about its use. Bruin expects to collect the full amount and measured the promise at its present value using a 5% discount rate. Present value factors at 5% are:

| Factor | Value |
|---|---:|
| Present value of \$1, one period | 0.952381 |
| Present value of \$1, two periods | 0.907029 |

What amount should Bruin report as contribution revenue from this promise for Year 2?

- \$0
  > This reports the accretion of the discount as interest income. For a promise to give, the accretion is additional contribution revenue.
- [o] \$4,535
  > The promise was recorded at \$90,703 (\$100,000 × 0.907029), and 5% accretion on that amount for Year 2 is \$4,535, reported as contribution revenue.
- \$4,762
  > This applies 5% to the carrying amount at the end of Year 2 (\$95,238), which gives the accretion for Year 3. Year 2's accretion is based on the \$90,703 carried at the start of Year 2.
- \$5,000
  > This applies 5% to the \$100,000 face amount. Accretion is based on the present value carried for the promise, which starts below face.

Bruin recognized the promise in Year 1 at its present value, \$100,000 × 0.907029 = \$90,703, as contribution revenue with donor restrictions, because the cash is due in a later period. In Year 2 the discount is accreted by \$90,703 × 5% = \$4,535, which is reported as contribution revenue, not interest income. The receivable reaches \$95,238 at the end of Year 2 and \$100,000 when the cash is due.

```drawing
id: FIG-FAR-01594
# Each year's 5% is more contribution revenue
text: A running total: Year 1, $90,703; Year 2, at 5%, plus $4,535; Year 3, at 5%, plus $4,762; collected, $100,000.
bridge h=360 min=85000 $
- (start) Year 1 | 90703
- Year 2, // at 5% | +4535
- Year 3, // at 5% | +4762
- (total) Collected | 100000
small The columns start at $85,000.
[phone]
table | Amount
- Year 1 | $90,703
- Year 2, at 5% | 4,535
- Year 3, at 5% | 4,762
- (total) Collected | $100,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00744">

In Year 1, Bear Haven, a nongovernmental, not-for-profit animal shelter, received the following:

| Item | Amount |
|---|---:|
| Cash gift with no donor restrictions | \$50,000 |
| Unconditional pledge restricted to building new kennels, due in Year 2 | 30,000 |
| Promise payable only if Bear Haven raises \$40,000 of new gifts by March 31, Year 2; otherwise the donor owes nothing | 40,000 |
| Surgery performed free by a licensed veterinarian, at her normal fees | 12,000 |
| Time of volunteers who clean kennels, at the minimum wage | 18,000 |
| Time of a practicing attorney who answers the shelter's phones, at her legal billing rate | 8,000 |

Bear Haven expects to collect the pledge in full. What amount should Bear Haven report as contribution revenue for Year 1?

- [o] \$92,000
  > The cash gift (\$50,000), the unconditional pledge (\$30,000), and the veterinarian's surgery (\$12,000), a specialized service the shelter would otherwise buy.
- \$100,000
  > This adds the attorney's time. Answering phones does not require her legal skills, so the service is not recognized, whatever her billing rate.
- \$110,000
  > This adds the kennel volunteers. Their work requires no specialized skills and creates no nonfinancial asset, so it is not recognized.
- \$132,000
  > This adds the matching promise. A promise with a barrier and a right of release is conditional and is not recognized until Bear Haven raises the new gifts.

Unconditional gifts and pledges are recognized when received or made, whatever their restrictions: \$50,000 + \$30,000. Contributed services are recognized only if they create or enhance a nonfinancial asset or require specialized skills that the provider has and that would otherwise be purchased, and only the veterinarian's \$12,000 qualifies. The conditional promise waits for its barrier. Total contribution revenue is \$92,000, of which the \$30,000 pledge is with donor restrictions.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00745">

Panda Industries gave \$250,000 to Bruin Community Foundation for the benefit of Polar University, explicitly giving Bruin the unilateral power to redirect the gift. Bruin and Polar are nongovernmental, not-for-profit entities that are not financially interrelated. Bruin has not yet distributed or promised anything to Polar. How should Polar report the gift in its financial statements for the year?

- As a receivable and contribution revenue
  > A specified beneficiary recognizes its right to assets held by a recipient only if the donor did not grant the recipient variance power. Panda did.
- As an increase in its interest in Bruin's net assets
  > That method applies when the recipient and the beneficiary are financially interrelated. Bruin and Polar are not.
- As a conditional promise to give, in the notes only
  > Nothing has been promised to Polar. With variance power, the gift is Bruin's to direct, and Bruin has made no promise, conditional or otherwise.
- [o] Not at all, until Bruin distributes or promises it
  > Variance power makes the gift Bruin's contribution. Polar has a contribution only when Bruin gives it the money or promises it unconditionally.

Variance power is the unilateral power, explicitly granted by the donor, to redirect a gift to a beneficiary other than the one the donor named. When the recipient has it, the recipient reports contribution revenue, and the specified beneficiary recognizes nothing until the recipient distributes the assets or unconditionally promises them. Polar records nothing for the year.

```drawing
id: FIG-FAR-01595
# Whoever can redirect the gift decides who has revenue
text: A table. No one, Bruin: Liability; Polar University: Revenue. Bruin, Bruin: Revenue; Polar University: Nothing yet. The donor, Bruin: Liability; Polar University: Nothing yet. When the two are not financially interrelated.
table Who can redirect it | Bruin | Polar University
- No one | Liability | Revenue
- Bruin | Revenue | __Nothing yet__
- The donor | Liability | Nothing yet
small When the two are not financially interrelated
```

</MultipleChoice>
