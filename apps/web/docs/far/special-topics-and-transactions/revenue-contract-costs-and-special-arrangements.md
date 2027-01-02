---
uid: far-revenue-contract-costs-and-special-arrangements
description: "Revenue contract costs, principal vs. agent, returns, warranties, gift cards, and IP licenses for FAR. Free chapter with practice questions."
---

# Revenue Recognition: Contract Costs and Special Arrangements

The [Revenue Recognition: The Five-Step Model](./revenue-recognition.md) chapter walks through the core five-step framework under **ASC 606**, long-term contracts, and contract balances. This chapter covers the rest of revenue accounting tested on FAR: capitalizing and impairing contract costs, deciding whether an entity is a principal or an agent, and applying control and allocation rules to special arrangements including repurchase agreements, bill-and-hold sales, consignments, warranties, customer returns, gift cards, licenses of intellectual property, and nonrefundable upfront fees.

## Costs to Obtain and Fulfill a Contract {/* #costs-to-obtain-and-fulfill-a-contract */}

Under U.S. GAAP, **incremental costs of obtaining a contract** (costs the entity would not have incurred if it had not won the contract, such as sales commissions) are capitalized as an asset if the entity expects to recover them. Costs that would be incurred whether or not the contract is obtained, such as legal fees for drafting a bid, are expensed as incurred. As a practical expedient, an entity may expense incremental costs of obtaining a contract immediately if the amortization period would be **one year or less**.

**Costs to fulfill a contract** that are not covered by another standard (such as inventory or property, plant, and equipment) are capitalized only when all three of the following are met:

1. The costs relate directly to a specific contract (or anticipated contract)
2. The costs generate or enhance resources used to satisfy performance obligations in the future
3. The costs are expected to be recovered

The **one-year practical expedient applies only to incremental costs to obtain a contract**; it **never** applies to costs to fulfill a contract. Fulfillment costs that meet all three criteria must be capitalized and amortized even if the contract lasts one year or less.

<Picture name="commission-win" />

Capitalized contract costs are **amortized** on a systematic basis consistent with the pattern of transfer of the related goods or services. That period can extend beyond the current contract to specific anticipated renewals, for example when a commission is paid on the first contract but not on renewals. The asset is also tested for **impairment**: a loss is recognized when its carrying amount exceeds the remaining consideration the entity expects to receive, less the costs of providing the related goods or services that have not yet been expensed. Under U.S. GAAP, an impairment loss on contract costs is never reversed.

Bear Co. pays a salesperson a \$12,000 commission for signing a customer to a 3-year service contract. The commission would not have been paid without the contract, and Bear expects to recover it, so Bear capitalizes it:

```journal
Jan 1
Dr. Contract acquisition costs[a] 12,000
    Cr. Cash[a] 12,000
```

The service is provided evenly, so Bear amortizes the asset over the 3-year contract:

```journal
Dec 31
Dr. Commission expense[x] 4,000
    Cr. Contract acquisition costs[a] 4,000
```

<MultipleChoice id="MCQ-FAR-00526">

On January 1, Year 1, Panda Industries won a contract to provide a service evenly for two years and paid its salesperson a \$24,000 commission for it. It expects the customer to renew for two more years, with no commission on the renewal. Panda also spent \$4,000 on legal fees and \$2,000 on travel for its bid, which it would have incurred even if it had lost. What amount, if any, should Panda report as capitalized contract costs at December 31, Year 1?

- \$0
  > This expenses the commission under the practical expedient, which is available only when the amortization period is one year or less. Here the commission benefits four years of service.
- \$6,000
  > This is the amortization for Year 1, the part of the commission charged to expense. The question asks for the asset that remains at year-end.
- \$12,000
  > This amortizes the commission over the two-year initial contract. Because no commission is paid on the expected renewal, the commission also relates to the renewal period, so it is amortized over four years.
- [o] \$18,000
  > The \$24,000 commission is an incremental cost of obtaining the contract, amortized over the four years of expected service, so \$6,000 is amortized in Year 1 and \$18,000 remains.

Only incremental costs of obtaining a contract, costs Panda would not have incurred without it, are capitalized, so the commission qualifies and the \$6,000 of legal and travel costs, which Panda would have spent anyway, is expensed. The commission is amortized over the period of service it relates to, which includes the expected renewal because renewals earn no commission of their own: \$24,000 ÷ 4 = \$6,000 a year. At December 31, Year 1, the asset is \$24,000 - \$6,000 = \$18,000.

```drawing
id: FIG-FAR-01474
# One commission pays for four years of service
text: A timeline. A period: $6,000 expensed. A period: $18,000 still an asset. December 31, Year 1: 3 of 4 years to go.
timeline 0..4 pad=0
- year gray 0..2 The contract
- year green 2..4 The expected renewal
- span green 0..1 $6,000 expensed
- span gray 1..4 $18,000 still an asset
- 1 w=420 December 31, Year 1 ;; 3 of 4 years to go
```

</MultipleChoice>

### Which Costs, and for How Many Years {/* #which-costs-and-for-how-many-years */}

<Picture name="lost-bid" />

To sort the costs of winning a contract, ask one question: what if the company had lost? If it would have spent the money anyway, the cost is an expense. That covers the lawyers who drafted the bid, the flights to the meeting, and the salesperson's salary, which is paid win or lose. Only a cost that exists because the company won, such as the commission, can be an asset.

Polar Co. runs payroll for other companies. Early in Year 1, it wins a customer for three years, and it expects the customer to renew for three more. It spends \$108,000:

| Cost | Amount | Accounting |
|---|---:|---|
| Lawyers and flights for the bid | \$12,000 | Expense: Polar would have spent it even if it had lost |
| Salesperson's commission | \$36,000 | Asset: a cost to obtain the contract |
| Loading the customer's employee records | \$60,000 | Asset: a cost to fulfill the contract, which passes all three tests |

Polar will pay no new commission on the renewal, and it will not have to load the records again. So both assets help for six years, not three, and the yearly expense is (\$36,000 + \$60,000) ÷ 6 = **\$16,000**. Year 1's expense is \$28,000, and the other \$80,000 is still an asset:

```drawing
id: FIG-FAR-01677
# Most of the money is still waiting to be an expense
text: A bar of the $108,000 that Polar spent. After Year 1, $28,000 is on the income statement, the $12,000 bid and $16,000 for one year of the assets. The other $80,000 is on the balance sheet.
slide: far/10.9/books/3
stack max=108000 The $108,000, after Year 1
- dark 12000 $12,000 ;; The bid
- green 16000 $16,000 ;; One year
- (hatch) 80000 $80,000 ;; Still an asset
```

Two facts would change the answer. If Polar paid the same commission again on the renewal, the first one would cover only the first three years, at \$12,000 a year. And once the cost of running January's payroll is spent, that work is done and helps with nothing in the future, so it is an expense in January, although it relates directly to the contract.

The one-year expedient goes by how long the **asset** lasts, not the contract. Say that Polar pays a \$900 commission on a 12-month contract. If it expects no renewal, it may expense the \$900 at once. If it expects four more years of renewals with no new commission, the \$900 covers five years, and it has to be an asset.

These assets are not **contract assets**. A contract asset is work that the company has done and cannot bill for yet, so it turns into cash. The costs of a contract are money that is already spent, so they turn into an expense.

<RealExample logos="salesforce, adp" title="Commissions that last longer than the contract">

Salesforce records the commission for a new customer as an asset and [spreads it over four years](https://www.sec.gov/Archives/edgar/data/1108524/000110852426000060/R27.htm). For the commission on a renewal, it uses two. In its 2026 fiscal year, it [added](https://www.sec.gov/Archives/edgar/data/1108524/000110852426000060/R9.htm) about \$2.8 billion to the asset, and \$2.2 billion of the asset became an expense.

ADP, which runs payroll for other companies, [shows both kinds of cost](https://www.sec.gov/Archives/edgar/data/8670/000000867026000030/R12.htm) in one note. At June 30, 2026, it had \$1.5 billion of costs to obtain contracts and \$1.7 billion of costs to fulfill them, such as the work of bringing a new client on. It [spreads them](https://www.sec.gov/Archives/edgar/data/8670/000000867026000030/R30.htm) over three to eight years, the time it expects clients to stay.

</RealExample>

### Impairment of Capitalized Contract Costs {/* #impairment-of-capitalized-contract-costs */}

Under U.S. GAAP, capitalized costs to obtain or fulfill a contract are impaired when their carrying amount exceeds the net cash flows the entity still expects to earn from the related goods or services:

$$\text{Recoverable limit} = \text{Remaining consideration expected} - \text{Remaining direct costs to fulfill}$$

The remaining consideration includes any anticipated renewals to which the capitalized cost relates, and the remaining direct costs are those direct costs of providing the related goods or services that have not yet been recognized as expenses.

**Example.** Continuing with Bear Co.'s 3-year service contract above, at December 31, Year 1, Bear's capitalized contract acquisition costs have a carrying amount of **\$8,000** (\$12,000 initial commission less \$4,000 Year 1 amortization). Because of a price concession and rising labor costs, Bear now expects to receive **\$50,000** of remaining consideration over Years 2 and 3, while its remaining direct costs to provide those services are estimated at **\$45,000**.

- **Recoverable limit:** \$50,000 - \$45,000 = **\$5,000**
- **Carrying amount:** \$8,000
- **Impairment loss:** \$8,000 - \$5,000 = **\$3,000**

```journal
Dec 31, Year 1
Dr. Impairment loss[lo]                  3,000
    Cr. Contract acquisition costs[a]        3,000
```

Bear writes the asset down to \$5,000 and amortizes that remaining balance over Years 2 and 3 (\$2,500 per year). Under U.S. GAAP, an impairment loss on capitalized contract costs is **never reversed**, even if the contract's expected profitability later improves.

---

## Principal vs. Agent {/* #principal-vs-agent */}

When another party is involved in providing goods or services to a customer, the entity must decide whether it is a **principal** or an **agent**. The key test is whether the entity **controls** the specified good or service **before** it is transferred to the customer. Indicators of control are that the entity is **primarily responsible** for fulfilling the promise, bears **inventory risk**, and has **discretion to set the price**.

| Role | Controls the Good or Service First? | Revenue Equals |
|---|---|---|
| **Principal** | Yes | Full consideration from the customer (gross) |
| **Agent** | No; it arranges for another party to provide it | Fee or commission only (net) |

Cub Entertainment operates a ticket marketplace. For standard listings, Cub never takes possession of the tickets and has no pricing discretion. It simply connects the seller and buyer and earns a 15% commission. Cub is an **agent** and recognizes revenue equal to its commission.

<RealExample logos="groupon" title="Coupon revenue, first gross and then net">

<Picture name="coupon-meal" />

The answer can cut a company's revenue by more than half. When Groupon filed to go public in June 2011, it [reported](https://www.sec.gov/Archives/edgar/data/0001490281/000104746911005613/a2203913zs-1.htm) revenue of about \$713 million for 2010, everything customers had paid for its coupons. In September, it [restated](https://www.sec.gov/Archives/edgar/data/1490281/000104746911008207/a2205238zs-1a.htm) that to about \$313 million, only the part it kept, "because we are acting as an agent of the merchant in the transaction." The restaurants and shops provided the meals and services, and Groupon only arranged the sales. The current revenue recognition standard came later, but the question was the same.

</RealExample>

One company can be both, so the question goes to each kind of sale and not to the company. Polar Co.'s website sells two bikes for \$1,000 each. One belongs to another shop, which set the price and will ship it, and Polar keeps a 20% commission. Polar bought the other for \$700, set its price, and bears the loss if nobody wants it:

| | The other shop's bike | Polar's own bike |
|---|---:|---:|
| The customer pays | \$1,000 | \$1,000 |
| Polar is the | Agent | Principal |
| Revenue | **\$200** | **\$1,000** |
| Cost of goods sold | None | \$700 |
| Gross profit | \$200 | \$300 |

<RealExample logos="uber" title="$193.5 billion booked, $52 billion of revenue">

In 2025, customers [booked](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000011/uberq425earningspressrelea.htm) about \$193.5 billion of rides, meals, and freight on Uber, by the company's own measure, which is not a GAAP one. Its revenue was about \$52.0 billion. For most trips, Uber says in its [Form 10-K](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/R32.htm), it does not control the ride and is an agent, so its revenue is only what it keeps. In some markets it agrees to provide the ride itself, and there the whole fare is revenue.

</RealExample>

<MultipleChoice id="MCQ-FAR-00527">

Cub Entertainment operates an online ticket marketplace. During Year 1, it sold \$500,000 of tickets listed by other sellers, who set the prices; Cub never controls those tickets and keeps a 15% commission. Cub also bought tickets to a concert series from the promoter for \$150,000, which it cannot return, and resold all of them for \$200,000 at prices it set. What amount should Cub report as revenue for Year 1?

- \$125,000
  > This reports the concert tickets net, as a \$50,000 margin. Cub controlled those tickets before reselling them: it bore the inventory risk and set the prices, so it is the principal and reports the gross \$200,000.
- [o] \$275,000
  > Cub is an agent for the listed tickets, so it reports its \$75,000 commission, and the principal for the concert tickets, so it reports the \$200,000 it charged customers.
- \$550,000
  > This reverses the two roles, reporting the listed tickets gross and the concert tickets net. Cub never controls the listed tickets, so it reports only its commission on them.
- \$700,000
  > This reports all ticket sales gross. For the listed tickets, Cub only arranges the sale for a 15% commission, so it reports that commission as revenue.

The question for each line of business is whether Cub controls the tickets before the customer gets them. It never controls the listed tickets, so it is an agent and reports its commission: 15% × \$500,000 = \$75,000. It bought the concert tickets, could not return them, and set the prices, so it is the principal and reports \$200,000 of revenue and \$150,000 of cost of sales. Total revenue is \$275,000.

```drawing
id: FIG-FAR-01475
# Only the tickets that Cub controls count in full
text: Bars to compare. Other sellers' tickets: $500,000: $75,000 (Cub's 15%) and $425,000 (the sellers' money). Concert tickets that Cub bought: $200,000: $200,000 (all of it is revenue).
stack max=500000 Other sellers' tickets: $500,000
- green 75000 $75,000 ;; Cub's 15%
- (hatch) 425000 $425,000 ;; The sellers' money
stack max=500000 Concert tickets that Cub bought: $200,000
- green 200000 $200,000 ;; All of it is revenue
```

</MultipleChoice>

---

## Special Arrangements {/* #special-arrangements */}

### Repurchase Agreements {/* #repurchase-agreements */}

A **repurchase agreement** is a contract in which an entity sells an asset and promises (or has the option) to repurchase it later. If the entity must or may repurchase the asset, the customer never really obtains control, so no sale is recorded.

| Type | Description | Accounting |
|---|---|---|
| **Forward** | Entity is **obligated** to repurchase | No sale. Repurchase price below the original selling price: lease. Repurchase price at or above the original selling price: financing arrangement |
| **Call option** | Entity has the **right** to repurchase | Same as a forward: lease or financing arrangement, based on the same price comparison |
| **Put option** | **Customer** has the right to require repurchase | Repurchase price below the original selling price: lease if the customer has a significant economic incentive to exercise; otherwise, a sale with a right of return. Repurchase price at or above the original selling price: financing arrangement if it exceeds the asset's expected market value; otherwise, a sale with a right of return |

When a repurchase agreement is a **financing arrangement**, the entity keeps the asset on its books and records a financial liability for the consideration received.

The two prices show what the customer is paying for. Say that Grizzly Inc. sells 50 bikes to a dealer for \$50,000 and has to buy them all back in a year:

```drawing
id: FIG-FAR-00230
# The price of the buyback decides what the deal is
text: Two bars. If Grizzly buys the bikes back for $40,000, the dealer has paid $10,000 to use them for a year, so the deal is a lease. If Grizzly buys them back for $55,000, it has borrowed $50,000 and pays $5,000 of interest, so the deal is a financing arrangement.
slide: far/10.10/buyback/2
stack max=55000 Bought back for $40,000: a lease
- gray 40000 $40,000 ;; Paid back
- green 10000 $10,000 ;; Rent for the year
stack max=55000 Bought back for $55,000: a financing arrangement
- gray 50000 $50,000 ;; Borrowed
- green 5000 $5,000 ;; Interest
```

**If it is a lease,** Grizzly is the lessor. It keeps the bikes among its assets and depreciates them. On the first day, it owes the \$40,000 that it will pay back, and the other \$10,000 is rent received in advance, which becomes revenue over the year:

```journal
The first day
Dr. Cash[a] 50,000
    Cr. Repurchase liability[l] 40,000
    Cr. Unearned rent[l] 10,000
```

**If it is a financing arrangement,** the bikes stay in Grizzly's inventory at cost. The cash is a loan, and interest brings it up to the buyback price. Over more than one year, each year's interest is the same rate on a growing balance, as on any loan.

```journal
The first day
Dr. Cash[a] 50,000
    Cr. Financing liability[l] 50,000
```

```journal
During the year
Dr. Interest expense[x] 5,000
    Cr. Financing liability[l] 5,000
```

```journal
The buyback
Dr. Financing liability[l] 55,000
    Cr. Cash[a] 55,000
```

A call option is a right, so Grizzly may let it run out. Then the dealer keeps the bikes, and the sale happens on that day: the \$55,000 liability becomes revenue, and the cost of the bikes moves from inventory to cost of goods sold.

With a put option, the customer decides, so you also have to ask whether the customer has a good reason to use it. Say that the dealer paid \$50,000 and may make Grizzly buy the bikes back in a year, if the dealer wants:

| Grizzly has to pay | Expected market value then | What the dealer will do | Accounting |
|---:|---:|---|---|
| \$40,000 | \$25,000 | Send them back | Lease |
| \$40,000 | \$45,000 | Keep them | Sale with a right of return |
| \$55,000 | \$45,000 | Send them back | Financing arrangement |
| \$55,000 | \$60,000 | Keep them | Sale with a right of return |

<RealExample logos="ford" title="Cars that Ford sells and still counts as its own">

Ford sells cars to daily rental companies and agrees to buy them back at a set price, "exercisable at the option of the customer," as its [Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/37996/000003799626000015/R14.htm) puts it. That is a put option. Ford records no sale: it accounts for these deals as operating leases. The difference between what the rental company pays and what Ford will pay back becomes revenue evenly over the lease.

</RealExample>

<MultipleChoice id="MCQ-FAR-00528">

On January 1, Year 1, Polar Co. sells a machine from its inventory to Bear Co. for \$500,000. Polar has the right to buy it back for \$540,000 on December 31, Year 2, when its expected market value is \$450,000. How should Polar account for the transaction on January 1, Year 1?

- As a lease, with Polar as the lessor
  > A repurchase right is accounted for as a lease only when the repurchase price is below the original selling price. Here it is above.
- [o] As a financing arrangement
  > Polar's right to buy the machine back means Bear never obtains control, and the \$540,000 repurchase price is at least the \$500,000 selling price, so Polar keeps the machine and records a liability for the cash received.
- As a sale with a right of return
  > A sale with a right of return can arise when the customer holds a put option, not when the seller has the right to repurchase.
- As a sale, with \$500,000 of revenue
  > Because Polar can take the machine back, Bear does not obtain control, so no sale is recorded.

When the seller has an obligation (a forward) or a right (a call option) to repurchase an asset, the customer does not obtain control, and no revenue is recognized. If the repurchase price is below the original selling price, the arrangement is a lease; if it is equal to or above the original price, it is a financing arrangement. Polar keeps the machine in inventory, records a \$500,000 liability, and recognizes the \$40,000 difference as interest expense over the two years. The expected market value would matter only for a put option held by the customer.

```journal
Jan 1, Year 1
Dr. Cash[a] 500,000
    Cr. Financing liability[l] 500,000
```

```drawing
id: FIG-FAR-01476
# A buyback above the selling price is a loan
text: Questions in order. Must or may Polar buy the machine back? If no: A sale. Is the buyback price below the $500,000 selling price? If yes: A lease. At the end: A financing arrangement, with $40,000 of interest.
fork
- Must or may Polar buy the machine back? | No > A sale
- Is the buyback price below the $500,000 selling price? | Yes > A lease
- (end) A financing arrangement, with $40,000 of interest
```

</MultipleChoice>

### Bill-and-Hold Arrangements {/* #bill-and-hold-arrangements */}

<Picture name="tagged-bikes" />

In a **bill-and-hold** arrangement, the entity bills the customer but keeps physical possession of the goods. Revenue may be recognized before delivery only if **all** of the following criteria are met:

1. There is a **substantive reason** for the arrangement (for example, the customer lacks warehouse space)
2. The product has been **separately identified** as belonging to the customer
3. The product is currently **ready for transfer** to the customer
4. The entity **cannot** use the product or direct it to another customer

Grizzly Inc. manufactures specialized equipment for Bear Co. The equipment is complete and Bear Co. has been billed \$200,000, but Bear Co.'s facility is not yet ready to receive it. Grizzly holds the equipment in its warehouse. If all four criteria are met, Grizzly recognizes revenue at the billing date.

Storing the goods can be a second promise. Say that \$1,000 of a \$20,000 price is for four months of storage, based on standalone selling prices. Then \$19,000 is revenue when the goods pass the four tests, and the storage is revenue at \$250 a month.

<MultipleChoice id="MCQ-FAR-00529">

In December, Year 1, Grizzly Inc. finished specialized equipment for Bear Co. and billed Bear \$200,000. At the request of Bear, whose new plant will not be ready until Year 2, Grizzly is holding the equipment, tagged as Bear's and ready to ship. Which of the following, by itself, would prevent Grizzly from recognizing revenue in Year 1?

- Bear has not yet paid any part of the \$200,000 it was billed
  > Payment is not one of the bill-and-hold criteria. Grizzly has billed Bear and has a right to payment, and when the cash arrives does not decide when control transfers.
- Grizzly will store and insure the equipment until Bear asks for it
  > Holding the goods is what makes this a bill-and-hold arrangement. Storage may be a separate service that receives part of the price, but it does not prevent revenue on the equipment.
- Bear asked for the arrangement because its plant is not finished
  > A customer's request because it lacks space is the substantive reason the criteria require, so this fact supports recognizing revenue now.
- [o] Grizzly may ship the equipment to another customer if needed
  > Revenue can be recognized on a bill-and-hold basis only if the entity cannot use the product or direct it to another customer. If Grizzly can, Bear has not obtained control.

In a bill-and-hold arrangement, the customer obtains control of goods the seller still holds only if there is a substantive reason for the arrangement, the goods are identified as the customer's, they are ready for transfer, and the seller cannot use them or send them to another customer. Grizzly's freedom to ship the equipment elsewhere would mean Bear does not control it, so Grizzly would wait until delivery. Unpaid invoices and storage services do not affect the test, and Bear's request supports it.

```drawing
id: FIG-FAR-01477
# When goods that Grizzly still holds count as sold
text: Questions in order. Is there a real reason to hold them? If no: Wait for delivery. Are they set apart as Bear's? If no: Wait for delivery. Are they ready to ship? If no: Wait for delivery. Could they go to another customer? If yes: Wait for delivery. At the end: Revenue in Year 1.
fork
- Is there a real reason to hold them? | No > Wait for delivery
- Are they set apart as Bear's? | No > Wait for delivery
- Are they ready to ship? | No > Wait for delivery
- Could they go to another customer? | Yes > __Wait for delivery__
- (end) Revenue in Year 1
```

</MultipleChoice>

### Consignment Arrangements {/* #consignment-arrangements */}

In a **consignment**, an entity (the consignor) delivers a product to a dealer (the consignee) to hold until a third-party customer buys it. The consignor keeps control until the ultimate sale, so delivery to the consignee is not a sale. The consignor recognizes revenue when the consignee sells to the end customer (or when a defined holding period expires). Indicators of a consignment are that the consignor controls the product until a specified event, can require its return or transfer it to another dealer, and the consignee has no unconditional obligation to pay for it.

Grizzly Inc. sends 10 bikes, which cost \$600 each, to a shop on consignment. In January, the shop sells 6 of them for \$1,000 each, and it keeps a 10% commission. Nothing is recorded as a sale when the bikes leave. In January, Grizzly records the 6 bikes that were sold:

```journal
January, Year 1
Dr. Accounts receivable[a] 5,400
Dr. Commission expense[x] 600
    Cr. Sales revenue[r] 6,000
```

```journal
January, Year 1
Dr. Cost of goods sold[x] 3,600
    Cr. Inventory[a] 3,600
```

Revenue is the full \$6,000 that the customers paid, and not the \$5,400 that the shop will send. The other 4 bikes are still Grizzly's, so they stay in its inventory at \$2,400, although they stand in somebody else's shop. Had Grizzly recorded all 10 as sold on the day they left, revenue would be \$4,000 too high and inventory \$2,400 too low.

<RealExample logos="bristol-myers-squibb" title="Sales that the SEC compared to consignment">

What the invoice says does not matter if the seller still bears the risk. In 2000 and 2001, [the SEC said](https://www.sec.gov/news/press/2004-105.htm), Bristol-Myers Squibb shipped medicine to its two largest wholesalers ahead of demand, near the end of each quarter. To get them to take it, the company covered their cost of holding it and guaranteed them a return until they sold it. The SEC said that these were like consignment sales, and that \$1.5 billion of revenue was recorded improperly. The company restated its results in 2003. In 2004, it agreed to pay \$150 million, without admitting or denying the allegations. The rules were older than today's standard, but the answer is the same.

</RealExample>

<MultipleChoice id="MCQ-FAR-00530">

On November 1, Year 1, Bear Co. shipped 100 units, which cost \$300 each, to Polar Co. on consignment. Polar sells the units for \$500 each, keeps a 10% commission, and may return unsold units. By December 31, Year 1, Polar had sold 60 units and had remitted \$18,000 to Bear for 40 of them. What amount should Bear report as revenue from the consignment for Year 1?

- \$18,000
  > This is the cash Polar has remitted. Bear recognizes revenue when Polar sells to the end customer, whether or not Polar has paid Bear yet.
- \$27,000
  > This reports revenue net of Polar's commission. Bear sells the units to the end customers, so it reports the full selling price as revenue and the commission as an expense.
- [o] \$30,000
  > Bear keeps control until Polar sells to an end customer, and Polar had sold 60 units at \$500 each by year-end.
- \$50,000
  > This treats shipment to Polar as a sale. A consignee holds the goods for the consignor, so control has not passed until the end customer buys them.

Delivery to a consignee is not a sale: Bear keeps control of the units, Polar may return them, and Polar has no unconditional obligation to pay for them. Bear recognizes revenue when Polar sells to its customers: 60 × \$500 = \$30,000. Polar's 10% commission, \$3,000, is a selling expense of Bear's, and Bear's cost of goods sold is 60 × \$300 = \$18,000. The 40 unsold units remain in Bear's inventory at \$12,000, and the \$9,000 Polar still owes for the units sold is a receivable.

```drawing
id: FIG-FAR-01478
# Revenue follows Polar's sales, not its payments
text: A bar. The 100 units that Bear shipped: 40 units: $20,000 (sold, and Polar paid), 20 units: $10,000 (sold, not yet paid) and 40 units (unsold: still Bear's).
stack max=100 The 100 units that Bear shipped
- green 40 40 units: $20,000 ;; Sold, and Polar paid
- green 20 20 units: $10,000 ;; Sold, not yet paid
- gray 40 40 units ;; Unsold: still Bear's
```

</MultipleChoice>

### Warranties {/* #warranties */}

<Picture name="warranty-fix" />

An **assurance-type warranty** (assuring the product works as agreed) is not a separate performance obligation; its expected cost is accrued as a liability at the point of sale. A **service-type warranty** (sold separately, or providing a service beyond assurance) is a separate performance obligation, so part of the transaction price is allocated to it and recognized over the coverage period. A warranty is more likely to be a service-type warranty if it is **not** required by law, its coverage period is **long**, or it promises **specified tasks** beyond fixing defects. If a warranty includes both an assurance component and a service component and the entity cannot reasonably account for them separately, U.S. GAAP requires accounting for **both together as a single performance obligation**. The journal entries for both kinds are shown in [Commitments and Warranties](../liabilities/commitments-and-warranties.md#warranties).

Polar Co. sells a laptop for \$1,200 with a standard 1-year warranty (assurance-type) and offers an optional 2-year extended warranty for \$150 (service-type). The \$1,200 is recognized at the point of sale, along with an accrual for estimated costs under the standard warranty. The \$150 is recognized ratably over the 2-year extended period.

<MultipleChoice id="MCQ-FAR-00531">

On October 1, Year 1, Polar Co. sold 400 laptops for \$1,200 each, with a standard 1-year warranty that they work as specified, expected to cost \$20 per laptop. For \$150 each, 100 customers also bought a 2-year extended warranty covering accidental damage from the date of sale. These are standalone selling prices. What amount, if any, should Polar report as a contract liability for these sales at December 31, Year 1?

- \$0
  > This recognizes the extended warranty revenue at the point of sale. A warranty sold separately is a service-type warranty, a separate performance obligation satisfied over its 2-year coverage period.
- \$1,875
  > This is the part of the extended warranty revenue earned by December 31 (3 of 24 months). The contract liability is the part not yet earned.
- \$8,000
  > This is the expected cost of the standard warranties, which Polar accrues as a warranty liability when it sells the laptops. That is a cost accrual, not consideration received for a service not yet performed.
- [o] \$13,125
  > The \$15,000 received for the extended warranties is earned evenly over 24 months; after 3 months, 21 months' worth remains unearned.

The standard warranty is an assurance-type warranty, so it is not a separate performance obligation: the \$480,000 for the laptops is revenue at the point of sale, and Polar accrues the \$8,000 expected cost as a warranty liability. The extended warranty is sold separately, so it is a service-type warranty and a separate performance obligation. Polar received 100 × \$150 = \$15,000 for it and recognizes that amount over the 24-month coverage period. By December 31, Year 1, it has earned \$15,000 × 3/24 = \$1,875, and the remaining \$13,125 is a contract liability.

```drawing
id: FIG-FAR-01479
# One warranty is a cost, and the other is a sale
text: A table. Covers, Standard: Working as specified; Extended: Accidental damage. Sold for, Standard: No price of its own; Extended: $15,000. Recorded as, Standard: An $8,000 expected cost; Extended: Revenue over 24 months. Contract liability, Standard: None; Extended: $13,125.
table | Standard | Extended
- Covers | Working as specified | Accidental damage
- Sold for | No price of its own | $15,000
- Recorded as | An $8,000 expected cost | Revenue over 24 months
- (total) Contract liability | None | __$13,125__
[phone]
table | Standard | Extended
- Covers | Defects | Accidents
- Sold for | No price | $15,000
- Recorded as | $8,000 cost | Revenue
- (total) Contract liability | None | __$13,125__
```

</MultipleChoice>

### Customer Right of Return {/* #customer-right-of-return */}

<Picture name="speaker-back" />

When a customer has the right to return a product, the entity:

1. Recognizes revenue for the consideration it expects to be **entitled to keep** (excluding estimated returns)
2. Records a **refund liability** for the amount expected to be refunded
3. Recognizes an **asset** (with a corresponding reduction of cost of sales) for the right to recover the products expected to be returned

Kodiak Partners sells \$500,000 of merchandise and estimates a 5% return rate based on historical data. Cost of goods is 60% of the selling price.

```journal
Dr. Accounts receivable[a]     500,000
    Cr. Sales revenue[r]               475,000
    Cr. Refund liability[l]             25,000
```

```journal
Dr. Cost of goods sold[x]      285,000
Dr. Right of return asset[a]    15,000
    Cr. Inventory[a]                   300,000
```

Total cost is \$500,000 × 60% = \$300,000. The cost of the expected returns is \$25,000 × 60% = \$15,000, which becomes the right of return asset.

Do not net the two. The refund liability is at the selling price, the asset is at cost, and each has its own line on the balance sheet.

<RealExample logos="nike" title="The shoes that are coming back">

Nike knows that some of what it sells will come back. At May 31, 2026, [its notes](https://www.sec.gov/Archives/edgar/data/320187/000032018726000088/R23.htm) show about \$1.1 billion for sales returns, as a liability. They also show about \$0.5 billion, as an asset, for the cost of the goods it expects to get back.

</RealExample>

<MultipleChoice id="MCQ-FAR-00532">

In December, Year 1, Grizzly Inc. sold \$800,000 of merchandise on account. Customers may return the merchandise for a full refund within 60 days, and from experience Grizzly expects 4% to be returned. Its cost is 70% of the selling price, and returned goods can be resold at a profit. No goods had been returned by December 31, Year 1. What amount should Grizzly report as sales revenue from these sales for Year 1?

- [o] \$768,000
  > Grizzly recognizes the consideration it expects to keep: the \$800,000 billed less the \$32,000 it expects to refund.
- \$777,600
  > This reduces revenue only by the \$22,400 cost of the goods expected to be returned. Revenue is reduced by the full \$32,000 expected refund, and the cost of those goods becomes a separate asset.
- \$790,400
  > This nets the \$32,000 refund liability against the \$22,400 asset for goods expected back. The two are reported separately, and revenue excludes the whole expected refund.
- \$800,000
  > This ignores the expected returns. When customers have a right of return, revenue includes only the consideration the entity expects to be entitled to keep.

Grizzly expects to refund \$800,000 × 4% = \$32,000, so it recognizes \$768,000 of revenue and a \$32,000 refund liability. It also records an asset for its right to recover the goods expected back, at their \$22,400 cost (\$32,000 × 70%), and reduces cost of goods sold by the same amount:

```journal
Dr. Accounts receivable[a] 800,000
    Cr. Sales revenue[r] 768,000
    Cr. Refund liability[l] 32,000
```

```journal
Dr. Cost of goods sold[x] 537,600
Dr. Right of return asset[a] 22,400
    Cr. Inventory[a] 560,000
```

</MultipleChoice>

### Customer Options and Gift Cards {/* #customer-options-and-gift-cards */}

An option to buy more goods or services later, such as loyalty points or a discount voucher, is a separate performance obligation only if it gives the customer a **material right**: a benefit the customer would not get without entering into the contract, such as a discount larger than the one other customers receive. Part of the transaction price is allocated to the material right based on relative SSP, and that part is recognized when the customer uses the option or it expires.

<Picture name="stamp-card" />

Bear Co. sells \$9,000 of goods and awards loyalty points. Taking into account the points it expects customers never to redeem, Bear estimates the SSP of the points at \$1,000. It allocates \$8,100 to the goods (\$9,000 × \$9,000 ÷ \$10,000), recognized now, and \$900 to the points, recorded as a contract liability. When customers have redeemed half of the points Bear expects to be redeemed, Bear recognizes \$450 of the \$900 as revenue.

A voucher works the same way, but only the part of the discount that other customers do not get counts. Panda Retail Inc. sells a bike helmet for \$360, its usual price, with a voucher for 35% off the next purchase. Anybody can get 10% off at the time, so the voucher is worth an **extra 25%**. Panda expects customers to use 80% of these vouchers, for purchases of about \$200:

- **SSP of the voucher:** 25% × \$200 × 80% = \$40.
- **Together:** \$360 + \$40 = \$400, so the helmet is 90% of the total and the voucher 10%.
- **The helmet:** \$360 × 90% = **\$324** of revenue now.
- **The voucher:** \$360 × 10% = **\$36**, a contract liability until the customer uses the voucher or it expires.

Had the voucher given the same 10% that anybody gets, it would be only an offer, and all \$360 would be revenue now.

A **gift card** is a prepayment for future goods or services, so the cash received is a contract liability. Some cards are never redeemed, and the unredeemed amount is called **breakage**. If the entity expects to be entitled to breakage, it recognizes the expected breakage as revenue in proportion to the pattern of redemptions. If it does not, it recognizes breakage only when the chance of redemption becomes remote. Amounts the entity must remit to a state under unclaimed property laws are a liability, never revenue.

Cub Entertainment sells \$10,000 of gift cards and expects \$1,000 (10%) never to be redeemed. During the year, customers redeem \$4,500 of cards, half of the \$9,000 Cub expects to be redeemed, so Cub also recognizes half of the expected breakage (\$500):

```journal
Dr. Contract liability[l]       5,000
    Cr. Revenue[r]                     5,000
```

```drawing
id: FIG-FAR-00231
# Half the expected redemptions unlocks half the breakage
text: Two bars for $10,000 of gift cards with 10% expected breakage. When customers redeem $4,500, half of the $9,000 expected to be used, Cub recognizes $500 of breakage in the same entry, leaving $5,000 as a contract liability.
stack max=10000 Expected over the cards' life
- gray 9000 $9,000 ;; Expected redemptions
- green 1000 $1,000 ;; Expected breakage
stack max=10000 After $4,500 is redeemed (half of $9,000)
- gray 4500 $4,500 ;; Redeemed
- (hatch) 5000 $5,000 ;; Contract liability left
- green 500 $500 ;; Breakage recognized
```

In the second year, measure again from the start. Customers redeem another \$3,600, so \$8,100 of the \$9,000 has now been used, or 90%. Breakage to date is 90% of \$1,000, or \$900, and \$500 of it was recognized in the first year. So the second year has \$3,600 + \$400 = \$4,000 of revenue, and the liability falls to \$1,000.

<RealExample logos="starbucks" title="Gift cards that nobody will use">

For a company with many cards, breakage is real money. Starbucks recognized about \$222 million of it as revenue in fiscal 2026, the sum of two amounts in its [Form 10-K](https://www.sec.gov/Archives/edgar/data/829224/000082922426000162/R29.htm). Like Cub, it recognizes the part it expects never to be used in proportion to what customers do use, and it does not wait for the cards to expire.

</RealExample>

<MultipleChoice id="MCQ-FAR-00533">

During Year 1, Cub Entertainment sold \$250,000 of gift cards. Cub expects 10% of the value of the cards never to be redeemed, and no unclaimed property law requires it to remit unredeemed amounts, so it expects to be entitled to the breakage. Customers redeemed \$90,000 of the cards during Year 1. What amount should Cub report as a contract liability for the gift cards at December 31, Year 1?

- \$135,000
  > This recognizes all \$25,000 of expected breakage in Year 1. Breakage the entity expects to be entitled to is recognized in proportion to the pattern of redemptions, and only 40% of the expected redemptions have occurred.
- [o] \$150,000
  > Redemptions of \$90,000 are 40% of the \$225,000 Cub expects to be redeemed, so it also recognizes 40% of the \$25,000 of expected breakage, \$10,000.
- \$151,000
  > This measures progress against all \$250,000 of cards sold (36%) rather than the \$225,000 expected to be redeemed (40%), so it recognizes only \$9,000 of breakage.
- \$160,000
  > This recognizes no breakage until the cards expire. That approach applies only when the entity does not expect to be entitled to breakage; Cub does.

Cub expects \$250,000 × 90% = \$225,000 of cards to be redeemed and \$25,000 to go unredeemed. Redemptions to date are \$90,000 ÷ \$225,000 = 40% of the expected total, so Cub recognizes \$10,000 of breakage along with the \$90,000 redeemed, for \$100,000 of revenue. The contract liability is \$250,000 - \$100,000 = \$150,000.

```journal
Dr. Contract liability[l] 100,000
    Cr. Revenue[r] 100,000
```

</MultipleChoice>

### Licenses of Intellectual Property {/* #licenses-of-intellectual-property */}

A license gives a customer rights to a company's intellectual property, such as software, a patented process, a film, or a brand. When the license is distinct, the timing of its revenue depends on the kind of intellectual property, because that decides what the customer actually gets.

| Kind of intellectual property | Examples | The customer gets | Revenue is recognized |
|---|---|---|---|
| **Functional** | Software, patented processes, films, drug formulas | A right to **use** the property as it exists when the license begins | At a point in time, when the customer can first use the property |
| **Symbolic** | Brands, logos, trade names, franchise rights | A right to **access** property the licensor keeps supporting | Over time, across the license period |

<Picture name="brand-cap" />

Functional property is useful on its own, so the licensor satisfies its promise when it hands it over. Symbolic property has value mainly because the licensor keeps up the brand's reputation, so the promise is satisfied over the whole license.

A license fee based on the customer's later **sales or usage**, a royalty, follows its own rule. The licensor does not estimate future royalties as variable consideration. It recognizes royalty revenue when the later of two events occurs: the customer's sale or usage, or the satisfaction (in whole or in part) of the performance obligation the royalty relates to.

Two license rules frequently appear on the exam:

- **Minimum guaranteed royalties:** The sales- or usage-based royalty exception applies only to the variable portion. A **minimum guaranteed royalty** is fixed consideration, not subject to the sales- or usage-based royalty constraint; it is included in the transaction price and recognized according to the license's transfer pattern (at a point in time for functional IP, or over time for symbolic IP).
- **License renewals:** Even for a functional IP license, revenue for a **renewal** of an existing license cannot be recognized earlier than the **beginning of the renewal period**, even if the parties agree to the renewal before the current term expires.

Bear Co. licenses its logo to a clothing maker for five years for \$100,000 upfront plus a 5% royalty on sales of clothing that bears the logo. The logo is symbolic, so the \$100,000 is recognized at \$20,000 a year. In Year 1 the maker sells \$400,000 of logo clothing, so Bear also recognizes \$20,000 of royalties, for \$40,000 of license revenue. Had Bear instead licensed functional software for \$100,000, it would have recognized the whole fee when the license began.

```drawing
id: FIG-FAR-00232
# The same $100,000 fee, at two speeds
text: Two bars of a $100,000 license fee. For functional software, all $100,000 is revenue when the license begins. For the logo, which is symbolic, $20,000 is revenue in each of the five years.
slide: far/10.11/licenses/2
stack max=100000 Functional software
- green 100000 $100,000 ;; When the license begins
stack max=100000 Logo
- green 20000 $20,000 ;; Year 1
- gray 20000 $20,000 ;; Year 2
- gray 20000 $20,000 ;; Year 3
- gray 20000 $20,000 ;; Year 4
- gray 20000 $20,000 ;; Year 5
[phone]
stack max=100000 Functional software
- green 100000 $100,000 ;; When the license begins
stack max=100000 Logo
- green 20000 $20,000 ;; Year 1
- gray 80000 $80,000 ;; Years 2 to 5: $20,000 a year
```

<RealExample logos="disney" title="A movie on one day, a mouse as the toys sell">

Disney licenses its films and shows to other broadcasters and streaming services. When the fee is fixed, it is revenue "when the content is available for use by the licensee," says its [Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/1744489/000174448926000066/R31.htm). Disney also licenses its characters to companies that make toys and clothes. Those royalties become revenue as the companies sell their products.

</RealExample>

<MultipleChoice id="MCQ-FAR-00534">

On January 1, Year 1, Polar Co. granted a customer two four-year licenses, each a separate performance obligation, for fees paid that day. One, for \$240,000, lets the customer use Polar's brand name, which Polar continues to promote and protect. The other, for \$160,000, lets it use a patented manufacturing process, which Polar has no plans to update. What amount of license revenue should Polar recognize for Year 1?

- \$100,000
  > This spreads both fees over four years. The patented process is functional intellectual property, transferred when the customer can first use it, so its whole fee is revenue in Year 1.
- [o] \$220,000
  > The brand is symbolic, so its \$240,000 is recognized over four years (\$60,000 in Year 1); the patented process is functional, so its \$160,000 is recognized on January 1.
- \$280,000
  > This reverses the two kinds of license, recognizing the brand fee at once and spreading the process fee. A brand gives the customer access to property the licensor keeps supporting, so it is recognized over time.
- \$400,000
  > This recognizes both fees on January 1. Only the functional license is satisfied at a point in time; the brand license is satisfied over its four-year term.

The brand is symbolic intellectual property: its value depends on Polar's continuing support, so the customer receives a right to access it over the license, and the fee is recognized evenly: \$240,000 ÷ 4 = \$60,000 in Year 1. The process is functional intellectual property that Polar will not update, so the customer receives a right to use it as it exists, and the \$160,000 is recognized when the license begins. Year 1 license revenue is \$60,000 + \$160,000 = \$220,000, and \$180,000 of the brand fee remains a contract liability.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00535">

On January 1, Year 1, Grizzly Inc. licensed its trademark, which it continues to advertise and support, to a restaurant chain for five years for \$150,000 upfront plus a royalty of 4% of the chain's sales, paid 30 days after each quarter. Sales for Year 1 were \$2,000,000, including \$600,000 in the fourth quarter. Grizzly estimates royalties of \$450,000 over the five years. What amount of revenue should Grizzly recognize from the license for Year 1?

- \$30,000
  > This leaves the royalties out of Year 1, as if they were variable consideration held back by the constraint. Sales-based royalties on a license are not estimated or constrained; they are recognized as the chain's sales occur.
- \$86,000
  > This recognizes royalties only as they are paid, leaving out the \$24,000 on fourth-quarter sales. Royalties are recognized when the chain's sales occur, not when the cash arrives.
- [o] \$110,000
  > The upfront fee for this symbolic license is recognized over five years (\$30,000), and royalties are recognized as the chain's sales occur (4% × \$2,000,000 = \$80,000).
- \$120,000
  > This estimates the royalties as variable consideration and spreads them over the license (\$450,000 ÷ 5). Sales-based royalties on a license are recognized only as the sales occur.

A trademark is symbolic intellectual property, so the \$150,000 upfront fee is recognized evenly over the five-year license: \$30,000 in Year 1. The royalty falls under the exception for sales-based royalties on licenses: Grizzly does not estimate it, but recognizes it when the chain's sales occur, since the license obligation is being satisfied at the same time. Year 1 royalties are 4% × \$2,000,000 = \$80,000, including \$24,000 on fourth-quarter sales that Grizzly records as a receivable. Year 1 license revenue is \$30,000 + \$80,000 = \$110,000.

```drawing
id: FIG-FAR-01480
# A royalty counts when the chain sells, not when it pays
text: A bar. Revenue from the license in Year 1: $110,000: $30,000 (a fifth of the upfront fee), $56,000 (royalties on the first three quarters) and $24,000 (fourth quarter, not yet paid).
stack max=110000 Revenue from the license in Year 1: $110,000
- gray 30000 $30,000 ;; A fifth of the // upfront fee
- dark 56000 $56,000 ;; Royalties on the // first three quarters
- green 24000 $24,000 ;; Fourth quarter, // not yet paid
```

</MultipleChoice>

### Nonrefundable Upfront Fees {/* #nonrefundable-upfront-fees */}

<Picture name="gym-desk" />

Many contracts start with a fee the customer pays once and cannot get back: a health club's joining fee, an activation fee for a phone plan, or a setup fee for a service. The fee is often tied to work the company does at the start, such as enrolling the member or setting up an account. That work usually transfers nothing to the customer, so it is not a performance obligation, and the fee cannot be recognized when the work is done.

Instead, a nonrefundable upfront fee is treated as an **advance payment for the future goods or services** in the contract, and it is recognized as those goods or services are provided. If the customer can renew without paying the fee again, and that option is a material right, the period extends over the expected renewals; if each renewal requires a new fee, the period is the contract term. The costs of the setup work are expensed, or capitalized when they meet the criteria for costs to fulfill a contract.

<Picture name="load-client" />

Polar Co. sells a one-year payroll processing service for \$100 a month plus a nonrefundable setup fee of \$600. A customer that renews pays the setup fee again. Polar recognizes the \$600 over the 12 months of service, \$50 a month, so each month's revenue is \$150. Recognizing the \$600 when the account is set up would report revenue before Polar has delivered any payroll service.

<RealExample logos="planet-fitness" title="A joining fee that takes two years to earn">

At the clubs it owns, Planet Fitness does not count the fee for joining as revenue on the day that somebody joins. Its [Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1637207/000163720726000011/R33.htm) says that it spreads the fee evenly over the time it expects a member to stay, "which is generally two years."

</RealExample>

<MultipleChoice id="MCQ-FAR-00536">

On October 1, Year 1, Cub Entertainment opened a new fitness club and enrolled 400 members in one-year memberships. Each member paid a nonrefundable enrollment fee of \$120 and pays dues of \$40 a month. A member who renews pays the enrollment fee again. Cub expects members to stay for three years on average, and it spent \$20,000 on enrollment activities. What amount of revenue should Cub recognize from the memberships for Year 1?

- \$48,000
  > This recognizes only the dues and leaves all of the enrollment fees as a liability. The fees are an advance payment for the year of membership, so they are earned as that year passes, three months of it in Year 1.
- \$52,000
  > This spreads the fees over the three-year expected stay. Members must pay the fee again to renew, so renewals give no material right, and the fees are earned over the one-year membership.
- [o] \$60,000
  > The dues for three months are \$48,000, and three of the twelve months of the \$48,000 in enrollment fees are earned, \$12,000.
- \$96,000
  > This recognizes the enrollment fees when members join. Enrolling a member transfers no service to the member, so the fees are recognized over the membership.

Dues for October through December are 400 × \$40 × 3 = \$48,000. The enrollment fees, 400 × \$120 = \$48,000, are an advance payment for the one-year membership; because members pay the fee again to renew, the period is the one-year term, not the expected three-year stay. Three months of it, \$48,000 × 3/12 = \$12,000, is earned in Year 1, and \$36,000 remains a contract liability. Revenue for Year 1 is \$48,000 + \$12,000 = \$60,000. The \$20,000 of enrollment costs does not affect revenue.

```drawing
id: FIG-FAR-01481
# Paying the fee again ends its period
text: A timeline. October 1: Members pay $48,000. December 31: Year 1 ends. September 30: To renew, they pay again. A period: $12,000 earned. A period: $36,000: contract liability.
timeline 0..12 pad=60
- 0 w=340 October 1 ;; Members pay $48,000
- 3 w=340 December 31 ;; Year 1 ends
- 12 w=420 September 30 ;; To renew, they pay again
- span green 0..3 $12,000 earned
- span gray 3..12 $36,000: contract liability
```

</MultipleChoice>

### One Contract With Many Parts {/* #one-contract-with-many-parts */}

Contracts with several of these features at once are where the five steps pay off. On July 1, Year 1, Polar Ovens Inc. signs a contract with a bakery. It delivers ovens, with a standard one-year warranty, and software that the bakery installs and uses as it is, both on that day, and it gives two years of support. The bakery pays \$380,000 and a nonrefundable setup fee of \$20,000 at once. It will pay a \$50,000 bonus if nothing breaks down by December 31.

<Picture name="bakery" />

1. **Contract.** Both sides agreed, the terms are clear, and the cash is in.
2. **Promises.** Three: the ovens, the software, and the support. The warranty only says that the ovens work, so it is a cost to accrue. Setting up the account gives the bakery nothing it can use, so that is not a promise either, and the fee is a part of the price. (If the bakery renews the support, it pays the fee again.)
3. **Price.** \$380,000 + \$20,000 = **\$400,000**. The bonus will be \$50,000 or nothing. The ovens are a new model with no record, so Polar cannot say that it would probably avoid a significant reversal, and it leaves the bonus out for now. Interest on the support paid in advance is too small to matter.
4. **Shares.** Sold alone, the three cost \$250,000, \$150,000, and \$100,000, or 50%, 30%, and 20% of the total. So they get \$200,000, \$120,000, and \$80,000. The setup fee is spread over all three, and so is the discount.
5. **Revenue.** The ovens and the software are revenue on July 1, \$320,000 in all. The support is revenue over 24 months, \$20,000 of it by December 31.

On December 31, nothing has broken down, and the bonus is earned. It goes to the three promises in the **same shares as at the start**, even if prices have changed since. What is already delivered is revenue at once:

| The bonus | Share | Amount | Revenue now | Later |
|---|---:|---:|---:|---:|
| Ovens | 50% | \$25,000 | \$25,000 | - |
| Software | 30% | 15,000 | 15,000 | - |
| Support, 6 of 24 months | 20% | 10,000 | 2,500 | \$7,500 |
| **Total** | **100%** | **\$50,000** | **\$42,500** | **\$7,500** |

```journal
December 31, Year 1
Dr. Accounts receivable[a] 50,000
    Cr. Revenue[r] 42,500
    Cr. Contract liability[l] 7,500
```

The whole contract brings in \$450,000, and 85% of it is revenue in the first six months:

| Revenue | Year 1 | Year 2 | Year 3 |
|---|---:|---:|---:|
| Ovens | \$225,000 | - | - |
| Software | 135,000 | - | - |
| Support | 22,500 | \$45,000 | \$22,500 |
| **Total** | **\$382,500** | **\$45,000** | **\$22,500** |

The contract liability on December 31, Year 1, proves the work: \$80,000 - \$20,000 + \$7,500 = \$67,500, which is 18 more months of support at \$3,750.

Two facts would change the answer:

- **Software that the bakery only uses online,** and never gets, is a service over the 24 months. Year 1 would have 6/24 of its \$135,000, or \$33,750, and total revenue of \$281,250.
- **Support that the bakery can renew without a new setup fee** may be a material right. That would be a fourth promise, and a part of the price would wait for it.

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Incremental costs to obtain | Capitalize recoverable costs that would not have been incurred without winning the contract (such as sales commissions); the 1-year practical expedient applies **only** to costs to obtain |
| Costs to fulfill | Capitalize if not covered by another standard and directly related to a contract, enhancing future performance resources, and expected to be recovered; the 1-year expedient **never** applies |
| Contract cost impairment | Recognize an impairment loss when carrying amount exceeds remaining expected consideration minus remaining direct fulfillment costs; reversals are prohibited under U.S. GAAP |
| Principal vs. agent | Principal controls the good or service before transfer (gross revenue); agent arranges for another party to transfer it (net fee or commission) |
| Repurchase agreements | Forward or call option = lease (if repurchase price < original price) or financing (if >= original price); put option depends on significant economic incentive to exercise |
| Bill-and-hold and consignment | Bill-and-hold requires all four criteria (substantive reason, separately identified, ready for transfer, cannot redirect); consignor recognizes revenue only when the consignee sells to the end customer |
| Warranties and right of return | Service-type warranty = separate performance obligation (if inseparable from assurance warranty, treat both as one service obligation); right of return records revenue for expected kept units, a refund liability, and a return recovery asset |
| Gift cards, IP licenses, and upfront fees | Gift card breakage recognized proportionally to redemptions if probable; functional IP = point in time, symbolic IP = over time, minimum guaranteed royalties = fixed consideration, renewals no earlier than renewal start; nonrefundable upfront fees spread over the service period |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00541">

On January 1, Year 1, Sloth Security signed a five-year contract to monitor a customer's facilities evenly. It paid its salesperson a \$30,000 commission for winning the contract and spent \$60,000, which it expects to recover, on data migration and testing that it needs for the monitoring but that transfers nothing to the customer. It also bought \$15,000 of cameras that it owns and paid \$8,000 of legal fees that it would have paid even if it had lost the bid. What amount should Sloth report as capitalized contract costs at December 31, Year 1?

- [o] \$72,000
  > The commission is a cost of obtaining the contract and the data work a cost of fulfilling it; the \$90,000 is amortized over the five-year contract, leaving \$72,000 after one year.
- \$78,400
  > This also capitalizes the legal fees. Costs Sloth would have incurred whether or not it won the contract are not incremental, so they are expensed as incurred.
- \$84,000
  > This also capitalizes the cameras as a contract cost. The cameras are property, plant, and equipment that Sloth owns, accounted for under that guidance, not as costs to fulfill a contract.
- \$90,000
  > This leaves out the Year 1 amortization. Capitalized contract costs are amortized as the related service is provided, one-fifth in Year 1.

The \$30,000 commission is an incremental cost of obtaining the contract, and Sloth expects to recover it. The \$60,000 of data migration and testing relates directly to the contract, creates resources Sloth will use to provide the monitoring, and is expected to be recovered, so it is a capitalized cost to fulfill the contract. The cameras are covered by the property, plant, and equipment guidance and are depreciated, and the legal fees are expensed. The \$90,000 of contract costs is amortized evenly over the five years of service: \$90,000 - \$18,000 = \$72,000 remains at December 31, Year 1.

```drawing
id: FIG-FAR-01482
# Two of the four costs belong to the contract
text: Bars to compare. All that Sloth paid: $113,000: $90,000: commission and setup (contract costs), $15,000 (cameras) and $8,000 (legal). Contract costs on December 31, Year 1: $72,000 and $18,000 (amortized).
stack max=113000 All that Sloth paid: $113,000
- green 90000 $90,000: commission and setup ;; Contract costs
- gray 15000 $15,000 ;; Cameras
- dark 8000 $8,000 ;; Legal
stack max=113000 Contract costs on December 31, Year 1
- green 72000 $72,000
- (hatch) 18000 $18,000 ;; Amortized
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00542">

On December 1, Year 1, Grizzly Inc. sells a customer a finished generator and, at the customer's request, agrees to store it until March 31, Year 2, for a total of \$190,000, paid that day. The generator is tagged as the customer's and ready to ship, and Grizzly cannot use it or send it to anyone else. Standalone selling prices are \$190,000 for the generator and \$10,000 for the four months of storage, provided evenly. What amount should Grizzly report as a contract liability at December 31, Year 1?

- [o] \$7,125
  > Storage is allocated \$9,500 of the price (5% of \$190,000), and three of its four months remain at year-end, so \$7,125 is unearned.
- \$7,500
  > This uses the storage's \$10,000 standalone selling price. The \$190,000 price is less than the \$200,000 total of standalone selling prices, so the discount is shared and storage is allocated \$9,500.
- \$9,500
  > This defers all of the storage revenue. Storage is a service satisfied over time, and one of its four months had passed by December 31.
- \$190,000
  > This defers the whole payment, as if no revenue could be recognized until the generator is delivered. All of the bill-and-hold criteria are met, so the customer obtained control of the generator on December 1.

All four bill-and-hold criteria are met, so the customer controls the generator from December 1, and the storage is a separate performance obligation. The \$190,000 price is allocated in proportion to standalone selling prices: \$190,000 × \$190,000 ÷ \$200,000 = \$180,500 to the generator and \$9,500 to the storage. The generator's \$180,500 is revenue on December 1. Storage is earned at \$2,375 a month, so \$2,375 is revenue in Year 1, and the contract liability for the remaining three months is \$7,125.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00543">

On January 1, Year 1, Kodiak Corp. sold a machine and a two-year extended warranty covering accidental damage, provided evenly, for \$95,000. It sells the machine alone for \$90,000 and the extended warranty alone for \$10,000 and has no evidence that the discount relates to either one. The machine also carries a standard one-year warranty against defects, expected to cost \$1,200. What amount of revenue should Kodiak recognize from the sale for Year 1?

- \$90,000
  > This gives the whole \$5,000 discount to the machine, allocating \$85,000 to it and \$10,000 to the warranty. Without evidence about the discount, it is shared in proportion to standalone selling prices.
- [o] \$90,250
  > The machine is allocated \$85,500 and the extended warranty \$9,500; the machine's share is revenue at the sale, and half of the warranty's share is earned in Year 1.
- \$92,500
  > This gives the whole \$5,000 discount to the extended warranty, allocating \$90,000 to the machine and \$5,000 to the warranty. The discount is shared in proportion to standalone selling prices.
- \$95,000
  > This treats the extended warranty like the standard warranty and recognizes the whole price at the sale. Coverage of accidental damage goes beyond assuring the machine works, so it is a service-type warranty earned over two years.

The extended warranty covers accidental damage and is sold separately, so it is a service-type warranty and a separate performance obligation; the standard warranty is an assurance-type warranty whose \$1,200 cost is accrued as an expense. The \$95,000 price is 95% of the \$100,000 total of standalone selling prices, so the machine gets \$85,500 and the warranty \$9,500. Year 1 revenue is \$85,500 + \$9,500 ÷ 2 = \$90,250, and \$4,750 remains a contract liability.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00544">

During Year 1, Polar Co. sold goods for \$180,000, their standalone selling price, and awarded customers loyalty points that give them a material right. The points' standalone selling price, allowing for those never redeemed, is \$20,000. By year-end, customers had redeemed 30% of all the points awarded, which is 40% of those Polar expects to be redeemed. What amount should Polar report as a contract liability for the points at December 31, Year 1?

- [o] \$10,800
  > The points are allocated \$18,000 of the price (\$180,000 × \$20,000 ÷ \$200,000), and 40% of the expected redemptions have occurred, so 60% of the \$18,000 remains.
- \$12,000
  > This starts from the points' \$20,000 standalone selling price. The \$180,000 transaction price is allocated between the goods and the points in proportion to their standalone selling prices, so the points get \$18,000.
- \$12,600
  > This measures redemptions against all the points awarded (30%). Because the standalone selling price already reflects expected breakage, progress is measured against the points expected to be redeemed (40%).
- \$18,000
  > This recognizes no revenue for the points redeemed so far. The amount allocated to the points is recognized as customers redeem them.

The \$180,000 price is allocated in proportion to standalone selling prices: the goods get \$180,000 × \$180,000 ÷ \$200,000 = \$162,000, recognized at the sale, and the points get \$18,000, a contract liability. Customers have redeemed 40% of the points Polar expects to be redeemed, so Polar recognizes \$18,000 × 40% = \$7,200 of revenue for the points, and \$10,800 remains a contract liability.

```drawing
id: FIG-FAR-01483
# Points that no one will use do not slow the revenue
text: Bars to compare. All of the points awarded: 30% (redeemed), 45% (expected later) and 25% (never redeemed). The $18,000 that the points got: $7,200 (revenue: 40%) and $10,800 (contract liability).
stack max=100 All of the points awarded
- green 30 30% ;; Redeemed
- gray 45 45% ;; Expected later
- (hatch) 25 25% ;; Never redeemed
stack max=24000 The $18,000 that the points got
- green 7200 $7,200 ;; Revenue: 40%
- gray 10800 $10,800 ;; Contract liability
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00545">

During Year 1, Cub Entertainment sold \$100,000 of gift cards and expects \$10,000 of them never to be redeemed. Under the state's unclaimed property law, Cub must remit the balances of unredeemed cards to the state. Customers redeemed \$45,000 of the cards during Year 1. What amount of revenue from the gift cards should Cub recognize for Year 1?

- [o] \$45,000
  > Cub recognizes revenue only as cards are redeemed. It must remit unredeemed balances to the state, so it is not entitled to breakage and recognizes none.
- \$50,000
  > This recognizes breakage in proportion to redemptions, half of the \$10,000. That applies only when the entity expects to be entitled to the breakage; Cub must remit it to the state.
- \$55,000
  > This recognizes all \$10,000 of expected breakage in Year 1. Cub is not entitled to the breakage at all, and even an entity that is would recognize it in proportion to redemptions.
- \$100,000
  > This recognizes the cards as revenue when they are sold. A gift card is a prepayment for future goods or services, so the cash received is a contract liability until the card is redeemed.

Cub recognizes revenue when it transfers goods or services in exchange for the cards: \$45,000 in Year 1. Because the unclaimed property law requires Cub to remit unredeemed balances to the state, Cub does not expect to be entitled to the breakage, and the \$10,000 it expects to go unredeemed is never Cub's revenue. At December 31, Year 1, Cub reports \$55,000 of liabilities for the unredeemed cards.

```drawing
id: FIG-FAR-01484
# Unused cards are the state's money, not Cub's
text: A bar. $100,000 of gift cards: $45,000 (redeemed: revenue), $45,000 (still owed to customers) and $10,000 (to the state).
stack max=100000 $100,000 of gift cards
- green 45000 $45,000 ;; Redeemed: revenue
- gray 45000 $45,000 ;; Still owed to customers
- dark 10000 $10,000 ;; To the state
```

</MultipleChoice>
