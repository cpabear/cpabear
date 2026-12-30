---
uid: far-revenue-recognition
description: "Revenue recognition under ASC 606: the five-step model, variable consideration, and contract balances. Free FAR chapter with practice questions."
---

# Revenue Recognition (ASC 606)

<Picture name="shopkeeper" />

Revenue is usually the largest number on the income statement, and for decades the rules for recognizing it differed by industry. Accounting Standards Codification (ASC) 606, _Revenue from Contracts with Customers_, replaced them with one model for all industries. Its **core principle**: recognize revenue when (or as) the entity transfers promised goods or services to a customer, in the amount of consideration the entity expects to be entitled to in exchange. FAR asks you to recall the five-step model, determine the amount and timing of revenue and prepare the journal entries, and account for the costs of obtaining and fulfilling contracts. This chapter takes the five steps in order, then covers contract assets and liabilities, contract costs, and the special arrangements that appear most often on the exam. Contributions received by not-for-profit entities follow different rules and are covered in [Not-for-Profit Accounting](../specialized-reporting/not-for-profit-accounting.md).

```mermaid
graph TD
    S1[Step 1: Identify Contract] --> S2[Step 2: Identify Performance Obligations]
    S2 --> S3[Step 3: Determine Transaction Price]
    S3 --> S4[Step 4: Allocate Transaction Price]
    S4 --> S5[Step 5: Recognize Revenue]
```

---

## Step 1: Identify the Contract {/* #step-1-identify-the-contract */}

A **contract** is an agreement that creates enforceable rights and obligations. It falls under ASC 606 only when all five criteria are met:

1. Both parties have **approved** the contract and are committed to perform
2. Each party's **rights** regarding the goods or services are identifiable
3. The **payment terms** are identifiable
4. The contract has **commercial substance**
5. Collection of substantially all of the consideration is **probable**

If a contract does not meet all five criteria, any consideration received is recorded as a **liability**. It becomes revenue only when the criteria are later met, or when the consideration received is nonrefundable and the entity's obligations have ended: for example, the contract has been terminated, or the entity has transferred everything it promised and collected substantially all of the consideration.

<MultipleChoice id="MCQ-FAR-00507">

Panda Industries has agreed to build and deliver custom equipment to a customer. Which of the following, by itself, would keep the agreement from being accounted for as a contract with a customer under the revenue recognition guidance?

- The customer has not paid anything and will pay only after delivery
  > Payment after delivery is an ordinary payment term. The criterion is that payment terms can be identified, not that the customer has already paid.
- The parties approved the agreement orally rather than in writing
  > A contract may be approved in writing, orally, or by customary business practice. What matters is that both parties have approved it and are committed to perform.
- Part of the price is a bonus that depends on an early delivery date
  > A performance bonus is variable consideration, estimated in Step 3 when the transaction price is determined. It does not stop the agreement from being a contract.
- [o] Collection of substantially all of the price is not probable
  > Probable collection of substantially all of the consideration is one of the five criteria. Without it, any amounts received are recorded as a liability until the criteria are met or the obligations end.

An agreement is a contract under ASC 606 only when all five criteria are met: approval and commitment by both parties, identifiable rights, identifiable payment terms, commercial substance, and probable collection of substantially all of the consideration. Oral approval, payment after delivery, and a bonus for early delivery are all consistent with those criteria. Doubtful collection is not, so Panda would record any cash it received as a liability rather than revenue.

</MultipleChoice>

### Contract Combination {/* #contract-combination */}

Two or more contracts entered into at or near the same time with the same customer are **combined** if any of the following applies: they were negotiated as a package with a single commercial objective, the price in one depends on the price or performance of the other, or the goods or services promised in them are a single performance obligation.

### Contract Modifications {/* #contract-modifications */}

<Picture name="signing" />

A modification is treated as a **separate contract** when both conditions are met:

1. The scope increases because of **distinct** goods or services, **and**
2. The price increases by the **standalone selling price** of those goods or services

If the modification is not a separate contract, it is accounted for in one of two ways. If the remaining goods or services are distinct from those already transferred, the entity accounts for it **prospectively**, as if it had terminated the old contract and created a new one. If they are not distinct, the entity records a **cumulative catch-up adjustment** to revenue on the existing contract. Under the prospective method, the consideration not yet recognized under the original contract and the consideration added by the modification are pooled and allocated to the goods or services still to be delivered; revenue already recognized is not adjusted.

```drawing
# Two questions, in order, decide how a modification is recorded
text: Two questions, in order. Are the added goods distinct, and sold at their standalone selling price? If yes, they are a separate contract. If no, is what is left to deliver distinct from what was already delivered? If yes, the change is accounted for prospectively, and the price of everything left is pooled. If no, there is a cumulative catch-up, and revenue to date is adjusted.
slide: far/10.2/change/2
flow
- Are the added goods distinct, and // at their standalone selling price? | Yes > **Separate contract** ;; The old one does not change
- Is what is left distinct // from what was delivered? | Yes > **Prospective** ;; The price of what is left is pooled
- (end) **Cumulative catch-up** ;; Revenue to date is adjusted
```

<MultipleChoice id="MCQ-FAR-00508">

Polar Co. contracts to sell a customer 1,000 distinct units of a product for \$50 each. After Polar delivers 400 units, the parties modify the contract to add 200 units at \$35 each, when the standalone selling price is \$45. During the rest of Year 1, Polar delivers 500 more units. What amount of revenue should Polar recognize for those 500 units?

- \$22,500
  > This uses the \$45 standalone selling price. Revenue comes from the consideration in the contract; standalone selling prices only help allocate it.
- \$22,750
  > This is a cumulative catch-up: the \$57,000 total price (\$50,000 + \$7,000) spread over 1,200 units is \$47.50 each, and 900 units × \$47.50 = \$42,750, less the \$20,000 already recognized. A catch-up applies only when the remaining goods are not distinct from those already delivered. Each unit here is distinct, so the modification is accounted for prospectively.
- [o] \$23,125
  > The \$37,000 of consideration not yet recognized (600 × \$50 + 200 × \$35) is spread over the 800 undelivered units, \$46.25 each, and 500 × \$46.25 = \$23,125.
- \$25,000
  > This treats the modification as a separate contract and keeps the original \$50 price for these units. A modification is a separate contract only if the added units are priced at their standalone selling price, and \$35 is below it.

The added units are distinct, but their price does not reflect their standalone selling price, so the modification is not a separate contract. Because the remaining units are distinct from the 400 already delivered, Polar accounts for it prospectively, as if it had ended the old contract and signed a new one for the 800 undelivered units. The consideration for them is \$30,000 still due under the original contract plus \$7,000 for the added units, or \$46.25 a unit. Revenue for the 500 units is \$23,125, and the \$20,000 already recognized for the first 400 units is not adjusted.

</MultipleChoice>

---

## Step 2: Identify Performance Obligations {/* #step-2-identify-performance-obligations */}

A **performance obligation** is a promise to transfer a distinct good or service, or a series of distinct goods or services that are substantially the same and have the same pattern of transfer.

<Picture name="two-promises" />

A good or service is **distinct** if both conditions are met:

1. **Capable of being distinct:** the customer can benefit from it on its own or together with readily available resources
2. **Distinct within the context of the contract:** it is separately identifiable from other promises in the contract (it is not, for example, an input to a combined item the customer contracted for)

Bear Co. sells a software license and provides 2 years of post-contract customer support (PCS). The software functions without the PCS. These are **two** performance obligations because the license is distinct from the PCS.

Shipping and handling deserves a note. Shipping performed **before** the customer obtains control is a fulfillment cost, not a performance obligation. Shipping performed **after** control transfers is a separate performance obligation, unless the entity makes a policy election to account for it as a fulfillment activity. When that election is made, the entity recognizes the full transaction price when control of the goods transfers and **accrues the estimated shipping and handling cost** at that same time so the cost is matched with the revenue.

<MultipleChoice id="MCQ-FAR-00509">

Kodiak Corp. contracts to sell a customer a packaging machine, together with standard installation, a one-year warranty that the machine will work as specified, and two years of maintenance service. The installation does not modify the machine, and other vendors routinely provide it. Kodiak ships the machine FOB destination, so it controls the machine until delivery. How many performance obligations does the contract contain?

- 1
  > This treats the whole contract as one combined item. That would be right only if the promises were inputs to a single combined output, such as installation that significantly customizes the machine.
- 2
  > This combines the installation with the machine. The installation is distinct: the customer could have other vendors install the machine, and it does not modify the machine.
- [o] 3
  > The machine, the installation, and the maintenance are each distinct. The warranty only assures that the machine works as specified, and shipping before control transfers is a fulfillment activity.
- 4
  > This counts either the warranty or the shipping as a separate obligation. An assurance-type warranty is accrued as a cost, not a performance obligation, and shipping before the customer obtains control is a fulfillment cost.

A promise is a separate performance obligation if the good or service is capable of being distinct and is distinct within the context of the contract. The machine, the standard installation, and the maintenance each qualify. A warranty that only assures the product works as agreed is not a performance obligation; its expected cost is accrued. Shipping done while Kodiak still controls the machine is part of fulfilling the promise to deliver it, not a separate service.

</MultipleChoice>

---

## Step 3: Determine the Transaction Price {/* #step-3-determine-the-transaction-price */}

The **transaction price** is the amount of consideration the entity expects to be entitled to in exchange for the promised goods or services. It excludes amounts collected for third parties, such as sales taxes. Four items can make it differ from the stated contract price.

### Variable Consideration {/* #variable-consideration */}

Variable amounts (discounts, rebates, refunds, bonuses, penalties) are estimated using whichever of two methods better predicts the amount:

| Method | When to Use |
|---|---|
| **Expected value** (probability-weighted amount) | A large number of contracts with similar characteristics |
| **Most likely amount** | Only two possible outcomes, such as a performance bonus that is earned or not |

Variable consideration is included only to the extent it is **probable** that a **significant reversal** of cumulative revenue will not occur when the uncertainty is resolved. This limit is called the **constraint**, and it is reassessed at each reporting date.

<RealExample logos="bristol-myers-squibb" title="Rebates, returns, and charge-backs at a drug maker">

These estimates can take away almost half of the price. In 2025, Bristol Myers Squibb had gross product sales of about \$88.1 billion. It took off about \$41.3 billion for charge-backs, rebates, returns, and discounts, amounts that it estimates when it makes a sale, and its net product sales were about \$46.8 billion ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/14272/000001427226000004/R57.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00510">

Grizzly Inc. contracts to build a custom machine for \$400,000, plus a \$50,000 bonus, earned in full or not at all, for delivery by June 30, Year 1. It estimates an 80% chance of earning the bonus and concludes that including it will not lead to a significant reversal of revenue. It will also collect \$24,000 of sales tax for the state. What transaction price should Grizzly use for the contract?

- \$400,000
  > This leaves out the bonus. Variable consideration is included in the transaction price to the extent the constraint allows, and Grizzly has concluded that the bonus passes it.
- \$440,000
  > This is the expected value (\$400,000 + 80% × \$50,000). With only two possible outcomes, the most likely amount predicts the consideration better.
- [o] \$450,000
  > The bonus has two possible outcomes, so Grizzly estimates it using the most likely amount, the full \$50,000, and the constraint does not limit it.
- \$474,000
  > This also includes the sales tax. Amounts collected on behalf of third parties, such as sales taxes, are excluded from the transaction price.

Grizzly estimates variable consideration with whichever method better predicts the amount it will be entitled to. For a bonus that is earned in full or not at all, that is the most likely amount: \$50,000, because earning it is more likely than not. The constraint does not limit it, so the transaction price is \$400,000 + \$50,000 = \$450,000. The sales tax is a liability to the state, not revenue.

</MultipleChoice>

### Significant Financing Component {/* #significant-financing-component */}

<Picture name="coin-jar" />

If the timing of payments gives the customer or the entity a significant financing benefit, the transaction price is adjusted for the time value of money. As a **practical expedient**, no adjustment is needed if the period between payment and transfer is expected to be **one year or less**.

The adjustment works in both directions. When the entity delivers first and the customer pays later, revenue is the cash selling price, and the rest is interest income. When the customer pays well in advance, the entity is the borrower: it accrues interest expense on the contract liability, and the revenue it recognizes when it transfers the goods includes that interest.

Suppose Polar Co. sells a machine with a cash price of \$200,000, and the rate is 5%. A customer that pays two years after delivery owes \$220,500, and a customer that pays \$200,000 two years before delivery has lent Polar that amount for two years:

```drawing
# The $20,500 of interest is income one way and expense the other
text: Two bars of $220,500. When the customer pays $220,500 two years after delivery, Polar has $200,000 of revenue and $20,500 of interest income. When the customer pays $200,000 two years before delivery, Polar adds $20,500 of interest expense to the contract liability, and its revenue at delivery is all $220,500.
slide: far/10.3/time/2
stack max=220500 Paid after delivery: revenue of $200,000
- green 200000 $200,000 ;; Revenue
- gray 20500 $20,500 ;; Interest income
stack max=220500 Paid before delivery: revenue of $220,500
- green 200000 $200,000 ;; The cash received
- green 20500 $20,500 ;; Interest expense
```

Not every gap between payment and delivery requires a financing adjustment. Under ASC 606, a contract does **not** have a significant financing component (or no adjustment is needed) in four situations:

- **One-year practical expedient:** At contract inception, the entity expects the period between customer payment and transfer of the promised good or service to be **one year or less**.
- **Customer controls the timing of transfer:** The customer paid in advance, and the timing of when the good or service transfers is at the **customer's discretion** (such as a prepaid phone card or customer loyalty points).
- **Substantial variable consideration:** A substantial portion of the consideration is variable, and its amount or timing varies based on a **future event** that is not substantially within the control of the customer or the entity (such as a sales-based royalty).
- **Non-financing purpose:** The difference between the promised consideration and the cash selling price arises for reasons **other than** financing, such as **retainage** withheld on a construction contract to protect the customer if the contractor fails to finish the work, and the difference is proportional to that reason.

<MultipleChoice id="MCQ-FAR-00511">

On January 1, Year 1, a customer pays Panda Industries \$100,000 for a machine that Panda will deliver on December 31, Year 2, when control will transfer. The contract has a significant financing component, and Panda would pay 6% to borrow from the customer in a separate transaction. What amount of revenue should Panda recognize when it delivers the machine?

- \$89,000
  > This discounts the payment, as if Panda were the lender: \$100,000 ÷ (1.06 × 1.06) is about \$89,000. Panda received the cash two years early, so it is the borrower: the contract liability grows with interest, and revenue grows with it.
- \$100,000
  > This ignores the financing component. The practical expedient applies only when payment and transfer are one year or less apart, and here they are two years apart.
- \$106,000
  > This accrues only one year of interest. The contract liability accrues interest for both years between payment and delivery.
- [o] \$112,360
  > Panda accrues interest expense on the \$100,000 contract liability for two years at 6% (\$6,000, then \$6,360), so the liability, and the revenue at delivery, is \$112,360.

The customer financed Panda by paying in advance, so Panda accounts for the financing: it records a \$100,000 contract liability, recognizes interest expense of \$6,000 in Year 1 and \$6,360 in Year 2, and adds the interest to the liability. When it delivers the machine, it recognizes the \$112,360 balance as revenue.

```journal
Dec 31, Year 2
Dr. Contract liability[l] 112,360
    Cr. Revenue[r] 112,360
```

</MultipleChoice>

### Noncash Consideration {/* #noncash-consideration */}

<Picture name="shares" />

Noncash consideration, such as goods, services, or shares received from the customer, is measured at **fair value at contract inception**. If fair value cannot be reasonably estimated, it is measured by reference to the standalone selling price of the goods or services promised. Later changes in fair value that come only from the form of the consideration, such as a change in a share price, do not change the transaction price.

ASU 2025-07, eligible for testing January 1, 2027, addresses payment in equity instruments. When an entity receives shares or share options from a customer as payment, it applies this Topic 606 noncash consideration guidance, and not the derivatives guidance (ASC 815) or the equity securities guidance (ASC 321), until its right to receive or keep the instruments is unconditional. Only then does the entity account for them as an investment under that other guidance. For example, Polar Co. agrees to provide a year of consulting in exchange for 1,000 shares of its customer's stock, worth \$20 per share at contract inception. The transaction price is \$20,000, recognized as Polar performs, and a rise or fall in the share price does not change it. Once Polar's right to the shares is unconditional, it accounts for them as an equity investment under ASC 321.

<MultipleChoice id="MCQ-FAR-00512">

On April 1, Year 1, Polar Co. agreed to provide a customer with one year of consulting services, performed evenly, in exchange for 2,000 shares of the customer's stock. The shares were worth \$15 each at contract inception and \$18 each at December 31, Year 1. Polar's standalone selling price for the services is \$28,000. What amount of revenue should Polar recognize for Year 1?

- \$21,000
  > This measures the contract at Polar's standalone selling price. That is used only when the fair value of the noncash consideration cannot be reasonably estimated, and the shares' value is known.
- [o] \$22,500
  > The transaction price is the shares' \$30,000 fair value at contract inception (2,000 × \$15), and Polar has performed 9 of the 12 months.
- \$27,000
  > This measures the shares at their December 31 price. Noncash consideration is measured at fair value at contract inception, and later changes in the share price do not change the transaction price.
- \$30,000
  > This recognizes the whole transaction price in Year 1. Polar performs over the year, so it recognizes revenue as it performs: 9 of 12 months by December 31.

Noncash consideration is measured at its fair value at contract inception: 2,000 × \$15 = \$30,000. The rise to \$18 comes only from the form of the consideration, a share price, so it does not change the transaction price. Polar satisfies its obligation evenly over the year, and by December 31, Year 1, it has performed for 9 months, so Year 1 revenue is \$30,000 × 9/12 = \$22,500.

</MultipleChoice>

### Consideration Payable to a Customer {/* #consideration-payable-to-a-customer */}

<Picture name="blender-shelf" />

Payments to a customer, such as slotting fees or cooperative advertising allowances, **reduce the transaction price** unless they are for a **distinct good or service** the entity receives from the customer. Even then, any amount paid above the fair value of that good or service reduces the transaction price, and if the fair value cannot be reasonably estimated, the whole payment does.

Polar Co. pays a retailer \$50,000 for shelf space. This is consideration payable to a customer, so it reduces revenue:

```journal
Dr. Revenue (contra)[cr]       50,000
    Cr. Cash[a]                        50,000
```

Some companies pay customers in equity, for example warrants that vest as the customer buys more. This **share-based consideration payable to a customer** is measured under the stock compensation guidance (ASC 718) and also reduces the transaction price. ASU 2025-04, eligible for testing January 1, 2027, clarifies three points for these awards: vesting conditions based on the customer's purchases (including purchases by the customer's own customers) are **performance conditions**; the entity must **estimate forfeitures** rather than recognize them as they occur; and the variable consideration constraint does not apply. Awards to employees and other nonemployees are unaffected.

<MultipleChoice id="MCQ-FAR-00513">

During Year 1, Bear Co. sold \$600,000 of products to Grizzly Inc., a retailer. Bear also paid Grizzly a \$30,000 fee for prominent shelf placement of its products and \$20,000 for in-store advertising of Bear's products, a distinct service with a fair value of \$12,000. What amount should Bear report as revenue from its sales to Grizzly for Year 1?

- [o] \$562,000
  > The \$30,000 shelf fee buys nothing distinct, so it reduces revenue in full, and so does the \$8,000 by which the advertising payment exceeds the service's fair value.
- \$570,000
  > This reduces revenue only by the shelf fee and treats the whole advertising payment as an expense. The \$8,000 paid above fair value is a price concession, not advertising.
- \$580,000
  > This reverses the two payments: it treats the shelf fee as an expense and the advertising payment as a price reduction. The shelf fee buys nothing distinct, so all of it reduces revenue, while only the \$8,000 excess of the advertising payment does.
- \$600,000
  > This treats both payments as expenses. A payment to a customer reduces the transaction price unless it buys a distinct good or service, and even then the excess over fair value does.

Consideration payable to a customer reduces the transaction price unless it pays for a distinct good or service. The shelf placement fee buys nothing distinct, so it reduces revenue by \$30,000. The advertising is distinct, so Bear expenses \$12,000, its fair value, as advertising, and the \$8,000 excess reduces revenue. Revenue is \$600,000 - \$30,000 - \$8,000 = \$562,000.

</MultipleChoice>

### Implicit Price Concessions {/* #implicit-price-concessions */}

<Picture name="price-cut" />

Sometimes a seller expects to accept less than the price written in the contract. It may plan to give ground to win a new market, or its customers may know from experience that it settles for less. Either way, the amount the seller expects to receive is variable: the shortfall it expects to allow is an **implicit price concession**, and it reduces the transaction price. The Step 1 test that collection be probable is then applied to this reduced amount, not to the stated price.

A price concession is different from a credit loss, and the difference decides where a shortfall is reported. A price concession is the seller's decision to accept less, so it reduces revenue. A credit loss arises from the customer's inability to pay what it owes, a credit risk, so it is measured under the credit loss guidance and reported as **credit loss expense**, never as a reduction of revenue. That holds from the start: the allowance for expected credit losses recorded when a receivable is first recognized is also credit loss expense.

<Picture name="factory-machine" />

Panda Industries sells equipment to a distributor in a new region for a stated price of \$500,000. To build the relationship, Panda expects to accept \$400,000, and it expects the distributor to pay that amount. The transaction price is \$400,000, and Panda recognizes \$400,000 of revenue when the distributor obtains control of the equipment. If the distributor later runs into financial trouble and Panda expects to collect only \$300,000, the \$100,000 shortfall is credit loss expense, and revenue stays at \$400,000.

```drawing
# Only one shortfall comes off revenue
text: A bar of the $500,000 stated price. The last $100,000 is the price concession that Panda expected from the start, so revenue is $400,000. The $100,000 before that is what the distributor turns out to be unable to pay, a credit loss expense. Panda now expects to collect the first $300,000.
slide: far/10.3/less
stack max=500000 The stated price: $500,000
- green 300000 $300,000 ;; What Panda now // expects to collect
- dark 100000 $100,000 ;; Credit loss // expense
- (hatch) 100000 $100,000 ;; Price // concession
- (mark) 400000 Revenue: $400,000
[phone]
stack max=500000 Price $500,000, revenue $400,000
- green 300000 $300,000 ;; What Panda now expects to collect
- dark 100000 $100,000 ;; Credit loss expense
- (hatch) 100000 $100,000 ;; Price concession
```

<MultipleChoice id="MCQ-FAR-00514">

In December, Year 1, Grizzly Inc. delivered 1,000 units to a new customer at a contract price of \$300 per unit. Based on its customary practice, it expects to accept \$240,000 in full payment, which the customer is able and intends to pay. The units cost \$180,000, and the customer had paid \$150,000 by December 31, Year 1. What amount of revenue should Grizzly recognize for Year 1?

- \$0
  > This tests collectibility against the \$300,000 stated price and concludes that there is no contract. The test applies to the \$240,000 Grizzly expects to be entitled to after the price concession, and the customer can and will pay that.
- \$150,000
  > This recognizes revenue only as cash arrives. Grizzly has a contract and the customer has obtained control of the units, so the whole transaction price is revenue now, paid or not.
- [o] \$240,000
  > Grizzly expects to accept \$60,000 less than the stated price, an implicit price concession that reduces the transaction price to \$240,000, recognized when the units are delivered.
- \$300,000
  > This uses the stated price. Grizzly's practice shows it will accept less, so the expected concession comes out of the transaction price before any revenue is recognized.

Grizzly's customary practice is to accept less than the contract price, so the consideration is variable: the \$60,000 it expects to give up is an implicit price concession, and the transaction price is \$300,000 - \$60,000 = \$240,000. Collectibility is assessed on that amount, and the customer has the ability and intention to pay it, so a contract exists. Control of the units transferred in December, so Grizzly recognizes \$240,000 of revenue in Year 1, whatever it has collected so far. The \$180,000 cost of the units is cost of goods sold.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00515">

On March 1, Year 1, Kodiak Corp. delivered goods and recognized revenue at their fixed price of \$80,000. Collection was probable, and Kodiak had no practice of granting price concessions. In May, the customer lost its largest account, and Kodiak now expects to collect only \$50,000. How should Kodiak report the \$30,000 it no longer expects to collect?

- [o] As credit loss expense in Year 1
  > The shortfall comes from the customer's inability to pay, a credit risk that arose after the sale. Kodiak impairs the receivable and reports credit loss expense; the \$80,000 of revenue stands.
- As a reduction of Year 1 revenue
  > Revenue is reduced for a price concession, an amount the seller expects to give up. Kodiak granted no concession; the customer simply cannot pay, which is a credit loss.
- As a loss in other comprehensive income
  > Credit losses on receivables are reported in net income. Other comprehensive income holds items such as unrealized gains and losses on available-for-sale debt securities.
- Only in the notes, until the customer defaults
  > A receivable is reported at the amount the company expects to collect, so a loss expected now is recorded now, not deferred until a default.

Revenue was measured when Kodiak transferred the goods: a fixed \$80,000, with no expected concession and probable collection. The customer's later loss of its largest account changes its ability to pay, which is credit risk, not the price Kodiak agreed to accept. Kodiak records credit loss expense and an allowance for credit losses of \$30,000 and leaves revenue alone. Had Kodiak instead agreed to cut its price to keep the customer's business, rather than because the customer could not pay, the cut would have been a price concession, reducing revenue.

```journal
Dr. Credit loss expense[x] 30,000
    Cr. Allowance for credit losses[ca] 30,000
```

</MultipleChoice>

---

## Step 4: Allocate the Transaction Price {/* #step-4-allocate-the-transaction-price */}

The transaction price is allocated to each performance obligation based on **relative standalone selling prices (SSP)**.

### Determining Standalone Selling Price {/* #determining-standalone-selling-price */}

The best evidence of SSP is the **observable price** when the entity sells the good or service separately. If that price is not directly observable, SSP is estimated using one of these methods:

| Method | Description |
|---|---|
| Adjusted market assessment | Estimate the price customers in the market would pay |
| Expected cost plus margin | Forecast costs and add an appropriate margin |
| Residual approach | Total transaction price minus the observable SSPs of the other goods or services; allowed only if SSP is highly variable or uncertain |

<MultipleChoice id="MCQ-FAR-00516">

Bear Co. sells a package of hardware, a software license, and two years of support for \$150,000. Bear regularly sells the hardware separately for \$90,000 and the support separately for \$20,000. It sells the license to different customers for widely varying amounts, so its standalone selling price is highly uncertain; the license's list price is \$70,000. Bear estimates the license's standalone selling price by the residual approach. What amount of the transaction price should Bear allocate to the license?

- [o] \$40,000
  > The residual approach subtracts the observable standalone selling prices of the hardware and support from the total price: \$150,000 - \$90,000 - \$20,000.
- \$58,333
  > This allocates the price in proportion to the hardware and support prices and the license's list price (\$150,000 × \$70,000 ÷ \$180,000). A list price is not an observable standalone selling price, and Bear uses the residual approach.
- \$60,000
  > This subtracts only the hardware's price. The support also has an observable standalone selling price, so it is subtracted too.
- \$70,000
  > This uses the license's list price. A list price is not evidence of what customers pay, and the license's standalone selling price is highly uncertain.

The residual approach is allowed only when a standalone selling price is highly variable or uncertain, as the license's is. The license's standalone selling price is the total transaction price less the observable standalone selling prices of the other goods and services: \$150,000 - \$90,000 - \$20,000 = \$40,000. The hardware is allocated \$90,000 and the support \$20,000.

</MultipleChoice>

### Allocating Discounts {/* #allocating-discounts */}

A discount is allocated to **all** performance obligations proportionally, unless the entity has observable evidence that the discount relates entirely to one or more (but not all) of them.

Grizzly Inc. enters a \$120,000 contract for equipment and installation. The SSPs are \$100,000 (equipment) and \$40,000 (installation), a total of \$140,000. The \$20,000 discount is spread across both obligations by allocating the \$120,000 price in proportion to SSP:

| Obligation | SSP | Ratio | Allocated Price |
|---|--:|---|--:|
| Equipment | \$100,000 | 71.4% | \$85,714 |
| Installation | \$40,000 | 28.6% | \$34,286 |
| **Total** | **\$140,000** | **100%** | **\$120,000** |

<MultipleChoice id="MCQ-FAR-00517">

Grizzly Inc. sells products A, B, and C to a customer for \$120,000. Their standalone selling prices are \$40,000 for A, \$55,000 for B, and \$45,000 for C, a total of \$140,000. Grizzly regularly sells A on its own for \$40,000 and regularly sells B and C together for \$80,000. Each product is a separate performance obligation. What amount of the transaction price should Grizzly allocate to product B?

- \$35,000
  > This assigns the whole \$20,000 discount to product B. The evidence ties the discount to B and C together, so it is shared by the two in proportion to their standalone selling prices.
- [o] \$44,000
  > The discount belongs to the B and C bundle, so A gets its \$40,000, and B gets \$55,000 ÷ \$100,000 of the \$80,000 left for B and C.
- \$47,143
  > This spreads the discount over all three products (\$120,000 × \$55,000 ÷ \$140,000). A discount is allocated proportionally only when there is no observable evidence that it belongs to some of the obligations.
- \$55,000
  > This is product B's standalone selling price, which ignores the discount. The \$120,000 transaction price is less than the \$140,000 total of standalone selling prices, so some obligations must get less.

The \$20,000 discount equals the discount Grizzly regularly gives on B and C sold together (\$100,000 - \$80,000), and A is regularly sold alone at its full price. That is observable evidence that the discount relates entirely to B and C, so A is allocated \$40,000 and B and C share \$80,000 in proportion to their standalone selling prices: B gets \$80,000 × \$55,000 ÷ \$100,000 = \$44,000, and C gets \$36,000.

</MultipleChoice>

### Allocating Variable Consideration {/* #allocating-variable-consideration */}

Variable consideration is allocated entirely to one performance obligation only if the variable payment relates specifically to that obligation **and** allocating it entirely to that obligation is consistent with the overall allocation objective.

<Picture name="flat-tires" />

The same two tests can give a variable amount to one part of a **series** of distinct services, such as one month of a maintenance contract. Suppose Sun Bear Bikes looks after a town's bikes for \$1,000 a month, and the contract takes \$500 off for any month in which more than a tenth of the bikes are out of order. The credit relates to that month's service alone, and it leaves the month with a price that fits what the town got. So after a bad March, March's revenue is \$500 lower, and no other month changes.

```drawing
# March alone takes the $500
text: Three columns of monthly upkeep revenue: $1,000 in February, $500 in March, and $1,000 in April.
slide: far/10.6/month/3
columns h=340 max=1200 $
- (legend) green Upkeep revenue each month
- February | 1,000
- March | ((500))
- April | 1,000
```

In the same way, if a cleaning contract's price for the second year follows an inflation index, the change belongs to the second year alone.

<MultipleChoice id="MCQ-FAR-01595">

On April 1, Year 1, Polar Co. began a 12-month contract to monitor a hospital's alarms, a series of distinct services, for \$20,000 a month. The price falls by \$6,000 for any month in which Polar's response times miss a target, which reflects the lower value of that month's service. Polar expected to meet every target and missed only November's. What amount of revenue should Polar recognize for Year 1?

- [o] \$174,000
  > The credit relates to November's service alone, so November brings in \$14,000 and each of the other eight months of Year 1 brings in \$20,000.
- \$175,500
  > This spreads the \$6,000 credit over all 12 months, \$500 a month, so that Year 1 takes only nine months of it. The credit belongs to one month's service, not to the whole contract.
- \$177,600
  > This spreads the credit over November and the four months left after it, \$1,200 a month. Nothing about it relates to the service of the later months.
- \$180,000
  > This is nine months at the full price. The credit is variable consideration that lowers the price Polar is entitled to for November, so it reduces revenue.

A variable amount is allocated entirely to one distinct service in a series when it relates specifically to that service and the result fits the objective of allocating the price. Both tests are met: the credit depends only on November's response times, and it leaves November with a price that matches what the hospital received. Polar has provided nine months of service in Year 1, April through December, so revenue is 9 × \$20,000 - \$6,000 = \$174,000.

</MultipleChoice>

### Changes in the Transaction Price {/* #changes-in-the-transaction-price */}

The transaction price can change after a contract begins, most often when an uncertain bonus or penalty is resolved or the estimate of variable consideration is updated. A change in the transaction price is not a new allocation exercise. It is allocated to the performance obligations on the **same basis as at contract inception**, using the original standalone selling prices. Standalone selling prices that change after inception are ignored, so the contract is never reallocated because prices moved.

The part of the change allocated to a performance obligation that is already satisfied is recognized as revenue, or as a reduction of revenue, **in the period the transaction price changes**. It is not spread forward. The part allocated to an unsatisfied obligation is recognized as that obligation is satisfied. The one exception is a change that meets the criteria for allocating variable consideration entirely to one obligation, as described above: that change goes entirely to that obligation.

<Picture name="target-hit" />

Bear Co. sells a machine and a training program for \$90,000, plus a \$10,000 bonus if the customer's production line meets an output target within a year. The bonus depends on both the machine and the training, and Bear excludes it from the transaction price because a significant reversal is possible. The standalone selling prices are \$80,000 for the machine and \$20,000 for the training, so the \$90,000 is allocated \$72,000 and \$18,000. Bear delivers the machine in Year 1. Early in Year 2, before the training begins, the line meets the target. The \$10,000 is allocated 80% and 20%: Bear recognizes \$8,000 of machine revenue in Year 2 at once, and the \$2,000 for training is recognized as the training is delivered.

```drawing
# The delivered part of the bonus is revenue at once
text: A timeline and a bar. The bonus is left out of the price when the contract begins. The machine is delivered in Year 1. Early in Year 2, the target is met and the price goes up by $10,000, before the training. Of the $10,000, $8,000 belongs to the machine, already delivered, and is revenue at once. The other $2,000 belongs to the training and is revenue later.
slide: far/10.4/later/2
timeline 0..24 pad=0
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- 2.6 w=340 The contract ;; Bonus left out
- 9 w=340 The machine ;; Delivered
- 14.5 w=340 Target met ;; Price up $10,000
- 20.6 w=340 The training ;; Still to come
stack max=10000 The $10,000, split as at inception
- green 8000 $8,000 ;; Machine, 80%: revenue at once
- gray 2000 $2,000 ;; Training, 20%
```

<MultipleChoice id="MCQ-FAR-00518">

On July 1, Year 1, Polar Co. agreed to sell a customer products A and B for \$120,000, plus \$30,000 if a regulator approves a facility that will use both. Polar excluded the \$30,000 from the transaction price. It delivered A in Year 1, and the approval came in March, Year 2, before it delivered B. The standalone selling prices of A and B were \$100,000 and \$50,000 at contract inception and \$125,000 and \$25,000 at the approval. What amount of revenue should Polar recognize for product A because of the approval?

- \$0
  > This treats the revenue for A as fixed once A was delivered. A change in the transaction price is allocated to every obligation, satisfied ones included, and the share for A is recognized when the price changes.
- [o] \$20,000
  > The \$30,000 is allocated on the inception standalone selling prices, so A gets \$30,000 × \$100,000 ÷ \$150,000. A is already delivered, so its share is revenue at once.
- \$25,000
  > This allocates on the standalone selling prices at the time of the approval (\$30,000 × \$125,000 ÷ \$150,000). Changes in the transaction price are allocated on the same basis as at contract inception.
- \$30,000
  > This assigns the whole bonus to the delivered product. The bonus depends on both products, so it is shared between them; the share for B waits until B is delivered.

At inception, Polar allocated the \$120,000 fixed price as \$80,000 to A and \$40,000 to B, in proportion to standalone selling prices of \$100,000 and \$50,000. When the approval resolves the uncertainty, the \$30,000 is allocated on the same basis: \$20,000 to A and \$10,000 to B. The later change in standalone selling prices is ignored. A was satisfied in Year 1, so Polar recognizes \$20,000 of revenue for A in March, Year 2. The \$10,000 for B is recognized with the rest of B's \$50,000 when B is delivered.

</MultipleChoice>

#### Obligations That Are Partly Done {/* #obligations-that-are-partly-done */}

When the price changes, an obligation satisfied over time is often only partly done. Its share of the change is then split once more: the part for the work done so far is revenue at once, and the rest waits for the rest of the work.

<Picture name="town-bikes" />

On May 1, Year 1, Sun Bear Bikes signs a \$100,000 contract with a town, which pays for each part as it is done. Sun Bear delivers bikes that month, looks after them for 20 months, to the end of Year 2, and installs docks for them in September of Year 2. It will also get a \$10,000 bonus if the town's people take 50,000 rides by the end of Year 2. The bonus depends on all three obligations. Nobody knows yet how popular the bikes will be, so Sun Bear leaves the bonus out of the price:

| Obligation | Standalone selling price | Share | Of the \$100,000 |
|---|--:|--:|--:|
| Bikes | \$60,000 | 50% | \$50,000 |
| Docks | \$36,000 | 30% | \$30,000 |
| Upkeep, 20 months | \$24,000 | 20% | \$20,000 |
| **Total** | **\$120,000** | **100%** | **\$100,000** |

The upkeep comes to \$1,000 a month, so Year 1's revenue is \$58,000: \$50,000 for the bikes and \$8,000 for eight months of upkeep.

At the end of February, Year 2, the rides are far ahead of plan, and a significant reversal is no longer likely. The \$10,000 goes into the price, split on the same shares as at the start. Sun Bear now sells docks like these for \$60,000 on their own, but that changes nothing here.

```drawing
# The bonus becomes likely when half of the upkeep is done
text: A timeline from May of Year 1 to the end of Year 2. The bikes are delivered in May. At the end of February, Year 2, the price goes up by $10,000, with ten months of upkeep done and ten to come. The docks are installed in September of Year 2.
slide: far/10.6/bonus
timeline 0..20 pad=0
- year gray 0..8 Year 1
- year gray 8..20 Year 2
- span green 0..10 Upkeep: ten months done
- span gray 10..20 Ten months to come
- 0 w=300 May ;; Bikes delivered
- 10 w=420 End of February ;; __Price up $10,000__
- 16.5 w=360 September ;; Docks installed
```

- **Bikes, 50%:** \$5,000. They are delivered, so all of it is revenue now.
- **Upkeep, 20%:** \$2,000, or \$100 a month. Ten of the 20 months are done, so **\$1,000** is revenue now, and \$1,000 waits for the ten months to come.
- **Docks, 30%:** \$3,000. They are not installed yet, so all of it waits.

```drawing
# $6,000 of the bonus is for work already done
text: A bar of the $10,000 bonus in two parts. Revenue now is $6,000: $5,000 for the bikes and $1,000 for ten months of upkeep. Revenue later is $4,000: $3,000 for the docks and $1,000 for ten more months of upkeep.
slide: far/10.6/bonus/2
stack max=10000 The $10,000 bonus
- green 6000 __$6,000__ ;; Now: the bikes, and // ten months of upkeep
- gray 4000 $4,000 ;; Later: the docks, // and ten more months
```

Sun Bear records \$6,000. It has no right to the bonus until the rides are counted, so the debit is to a [contract asset](#contract-assets-and-contract-liabilities):

```journal
Feb 28, Year 2
Dr. Contract asset[a]    6,000
    Cr. Revenue[r]            6,000
```

Most of the \$6,000 is for work done in Year 1, but Year 1 is not restated. The whole amount is Year 2's revenue:

```statement
Sun Bear Bikes
Revenue From the Contract With the Town

| Year 1 | Year 2
Bikes | $50,000 | $5,000
Docks | - | 33,000
Upkeep | 8,000 | 14,000
---
Total revenue | $58,000 | $52,000
===
```

Year 2's upkeep is \$1,100 for each of its 12 months, plus \$100 for each of Year 1's eight. Over the two years, revenue is \$110,000, the whole price. The same idea works for a long-term contract measured by its costs. If the work is 40% complete when a \$50,000 bonus becomes likely, \$20,000 is revenue at once.

<RealExample logos="open-lending" title="A quarter with less than zero revenue">

<Picture name="new-sedan" />

Open Lending helps banks and credit unions make car loans to people with weaker credit. An insurer covers the loans, and Open Lending gets a share of the insurer's profit. Its work is done when the loan is made, so it records its share then, as an estimate. In 2024, it [cut its estimates for loans already made](https://www.sec.gov/Archives/edgar/data/1806201/000180620125000033/lpro-20241231.htm) by \$96 million, \$81 million of it in the fourth quarter. Its share on the year's new loans was \$53 million, so for the year, its profit share revenue was minus \$43 million. With the work already done, there was nothing to spread forward, and [that quarter's total revenue](https://www.sec.gov/Archives/edgar/data/1806201/000180620125000032/a20241231-ex991.htm) was minus \$57 million. A change in an estimate is not an error, so earlier years stay as they were.

</RealExample>

A public company also discloses how much of a period's revenue is for work done in earlier periods. In Sun Bear's Year 2, that is \$5,800: \$5,000 for the bikes and \$800 for Year 1's eight months of upkeep.

<RealExample logos="eli-lilly" title="Rebate estimates, corrected later">

For some companies, this is routine, and the amounts are small. When Eli Lilly ships a drug, it estimates the rebates that it will owe, and it corrects the estimate later. The changes for drugs shipped in earlier periods came to [3% of its U.S. revenue in 2024 and less than 1% in 2025](https://www.sec.gov/Archives/edgar/data/59478/000005947826000013/R11.htm).

</RealExample>

<MultipleChoice id="MCQ-FAR-01596">

On January 1, Year 1, Kodiak Corp. delivered a machine and began three years of maintenance, provided evenly. Standalone selling prices were \$240,000 for the machine and \$80,000 for the maintenance. A \$60,000 bonus, which depends on both, is due if the machine's output reaches a target. Kodiak left it out of the transaction price until the target was met on June 30, Year 2. What amount of the bonus should Kodiak recognize as revenue on that date?

- \$45,000
  > This is the machine's share alone. Half of the maintenance has been provided too, so half of its \$15,000 share is also revenue now.
- \$47,500
  > This counts only the six months of maintenance provided in Year 2. The catch-up covers all of the work done so far, including the 12 months provided in Year 1.
- [o] \$52,500
  > The machine's 75% share, \$45,000, is revenue at once, and so is the maintenance's \$15,000 share for the 18 of 36 months already provided, \$7,500.
- \$60,000
  > This recognizes the whole bonus because it has been earned. The part allocated to the 18 months of maintenance still to come waits for that service.

The bonus is allocated on the inception standalone selling prices: 75% (\$240,000 ÷ \$320,000), or \$45,000, to the machine and 25%, or \$15,000, to the maintenance. The machine was delivered in Year 1, so its share is revenue on June 30, Year 2. The maintenance is half done, so \$7,500 of its share is revenue on that date and the other \$7,500 is recognized over the next 18 months. Revenue on June 30, Year 2, is \$45,000 + \$7,500 = \$52,500. Year 1 is not restated.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01597">

Polar Co. sells five-year phone plans for other companies. Its work is complete when a customer signs up, and it recognizes its estimated commissions then. In Year 2, it recognized \$200,000 for plans sold that year. New information also led it to cut its estimate of the commissions on plans sold in Year 1 by \$250,000. What amount should Polar report as commission revenue for Year 2?

- [o] (\$50,000)
  > The work on the Year 1 plans is complete, so the whole \$250,000 cut reduces revenue in Year 2, even though it is more than the year's new commissions.
- \$0
  > This stops at zero, as if revenue could not be negative. The estimate still changed by \$250,000 in Year 2, and nothing allows Polar to leave part of that out.
- \$150,000
  > This spreads the cut over the five years of the plans, \$50,000 a year. Polar has no work left to do on those plans, so there is nothing to spread it over.
- \$200,000
  > This leaves the cut out of Year 2, as if it belonged in Year 1. New information leads to a change in estimate, not an error correction, so Year 1 is not restated.

Commissions that depend on the future are variable consideration. When their estimate changes, the part that belongs to an obligation already satisfied is recognized in the period of the change, as revenue or as a reduction of revenue. Polar finished its work on the Year 1 plans when they were sold, so all \$250,000 comes off Year 2's revenue: \$200,000 - \$250,000 = (\$50,000).

</MultipleChoice>

#### When the Price Goes Down {/* #when-the-price-goes-down */}

<Picture name="idle-bikes" />

A penalty or a rebate works the same way, with the signs turned around. Suppose Sun Bear's contract had no bonus. Instead, it promised to pay \$10,000 back if the town's people took too few rides, and at the end of February, Year 2, that became likely. The split is the same, so \$6,000 comes off revenue at once, and the other \$4,000 comes off the docks and the ten months to come:

```journal
Feb 28, Year 2
Dr. Revenue[r]                6,000
    Cr. Refund liability[l]       6,000
```

Year 2's revenue from the contract is then \$32,000 instead of \$52,000: minus \$5,000 for the bikes, \$27,000 for the docks, and \$10,000 for the upkeep.

A volume rebate is worked out by the unit. Sun Bear also sells helmets to a chain of shops for \$50 each. The contract runs from July 1, Year 1, to June 30, Year 2, and if the chain buys more than 1,000 helmets, the price drops to \$45 for all of them. Sun Bear expects to sell 900, so it records Year 1's 600 helmets at \$50, or \$30,000. In February of Year 2, the chain buys 500 more:

- **The new helmets:** 500 × \$45 = \$22,500.
- **The old ones:** 600 × \$5 = \$3,000, which comes off now.
- **Revenue in February:** \$22,500 - \$3,000 = **\$19,500**.

```journal
Feb, Year 2
Dr. Accounts receivable[a]    25,000
    Cr. Refund liability[l]        5,500
    Cr. Revenue[r]                19,500
```

The refund liability is \$5 for each of the 1,100 helmets. Year 1's revenue stays at \$30,000. If Sun Bear had expected to sell 1,100 from the start, it would have used \$45 from the first helmet on, with nothing to correct in February.

<MultipleChoice id="MCQ-FAR-01598">

Kodiak Partners has a \$5,000,000 contract to build a plant, a single performance obligation satisfied over time. The contract takes \$300,000 off the price if the plant is finished late. At the end of Year 1, the work was 40% complete, and Kodiak expected to finish on time. At the end of Year 2, the work is 60% complete, and Kodiak expects to finish late. What amount of revenue should Kodiak recognize for Year 2?

- \$700,000
  > This takes the whole \$300,000 out of Year 2. The work is only 60% complete, so only 60% of the penalty has reached revenue; the rest comes off as the work is finished.
- [o] \$820,000
  > Revenue to date is 60% of the new \$4,700,000 price, or \$2,820,000. Less the \$2,000,000 recognized in Year 1, Year 2 revenue is \$820,000.
- \$940,000
  > This applies the lower price only to Year 2's 20% of the work. The 40% done in Year 1 is also worth less now, and that correction belongs in Year 2.
- \$1,000,000
  > This keeps the \$5,000,000 price until the penalty is charged. The expected penalty changes the transaction price as soon as the estimate changes.

A penalty is variable consideration. Once Kodiak expects to finish late, the transaction price falls to \$4,700,000, and the change is recognized through a cumulative catch-up. Revenue to date is 60% × \$4,700,000 = \$2,820,000. Year 1 recognized 40% × \$5,000,000 = \$2,000,000, which is not restated, so Year 2 revenue is \$820,000. Put another way, Year 2's work brings in \$940,000, less 40% × \$300,000 = \$120,000 for Year 1's work.

</MultipleChoice>

#### A Changed Price or a New Deal {/* #a-changed-price-or-a-new-deal */}

<Picture name="handshake" />

Each of these amounts could move from the day the contract was signed, because the contract said so. When the two sides agree later to a price that the contract did not foresee, that is a [contract modification](#contract-modifications), and the change lands somewhere else.

Suppose that at the end of February, Year 2, the town's budget is cut, and Sun Bear agrees to take \$10,000 off. The contract had no such term, and Sun Bear does not usually give price cuts. The docks and the ten months of upkeep are distinct from what was delivered, so the change is prospective. They were going to bring in \$40,000, and now they bring in \$30,000. What was already recorded does not change:

| \$10,000 less | Revenue at once | Docks and ten months to come |
|---|--:|--:|
| A penalty in the contract | (\$6,000) | (\$4,000) |
| A new deal | \$0 | (\$10,000) |

Which one it is depends on the reason, not only on the contract's words:

- **Part of the first deal.** A seller that often gives price cuts, or gives one because its own work was poor, is usually changing the original price, even if the contract says nothing (see [Implicit Price Concessions](#implicit-price-concessions)).
- **A new deal.** A cut because the market changed, which neither side expected at the start and which has nothing to do with the seller's work, is a modification.

The two can also meet in one contract. When a bonus promised before a modification changes after it, and the modification ended the old contract and started a new one, the bonus still belongs partly to the goods delivered before the modification. Any other later change in the price goes only to what was left to do right after the modification.

<MultipleChoice id="MCQ-FAR-01599">

Bear Co. has delivered 500 of the 900 distinct units that a customer ordered at \$80 each. It then agrees to take \$10,000 off the total price. In which of the following circumstances should Bear account for the price cut as a contract modification, so that it affects only the 400 units still to be delivered?

- The contract promised a lower price once orders reached a stated level
  > A discount written into the contract is variable consideration in the original price. A change in it is allocated to all of the units, delivered and undelivered.
- Some of the units delivered were faulty, and the cut makes up for them
  > A cut for faulty units is a concession on the price of goods already delivered. It reduces revenue at once instead of lowering the price of the units to come.
- Bear has often given its customers similar cuts after they signed
  > A seller that often gives cuts expects to receive less than the stated price from the start. The amount is variable consideration, an implicit price concession in the original deal.
- [o] Market prices fell unexpectedly, and the customer asked for new terms
  > Neither side foresaw the cut, and it has nothing to do with the units already delivered. The parties changed the deal, and the undelivered units are distinct, so the change is prospective.

The question is whether the price could have moved under the original deal. Discounts that the contract promised, cuts that the seller usually gives, and cuts for its own poor work are changes in the original transaction price, so the share for units already delivered is recognized at once. A cut that answers a market change that neither side expected is a contract modification. Because the 400 remaining units are distinct from those delivered, Bear accounts for it prospectively, and revenue already recognized does not change.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01600">

On January 1, Year 1, Panda Industries delivered a machine and began three years of monthly maintenance, a series of distinct services. The price was \$360,000, of which \$270,000 was allocated to the machine. On January 1, Year 2, the customer's budget was cut, and Panda, which rarely gives price cuts, agreed to take \$24,000 off the price. The contract had no such term. What amount of revenue should Panda recognize for Year 2?

- \$6,000
  > This takes the whole \$24,000 out of Year 2. The cut lowers the price of all the maintenance still to come, so it is spread over the two years that remain.
- \$8,000
  > This treats the cut as variable consideration and takes 75% of it off the machine and part of it off Year 1's maintenance at once. The parties made a new deal, so what was already delivered is not adjusted.
- \$14,000
  > This applies a cumulative catch-up to the maintenance, as if it cost \$22,000 a year from the start. A catch-up applies only when what remains is not distinct from what was delivered.
- [o] \$18,000
  > The \$60,000 still to be earned falls to \$36,000, which is spread over the two years of maintenance that remain.

The original contract did not foresee the cut, Panda does not usually give cuts, and the reason has nothing to do with its work, so this is a contract modification. The remaining months of maintenance are distinct from what was already delivered, so the change is prospective. The maintenance was allocated \$90,000, or \$30,000 a year, and \$60,000 of it was unearned on January 1, Year 2. After the cut, \$36,000 remains, or \$18,000 a year. The \$300,000 recognized in Year 1 does not change.

</MultipleChoice>

---

## Step 5: Recognize Revenue {/* #step-5-recognize-revenue */}

Revenue is recognized when (or as) the entity **satisfies a performance obligation** by transferring **control** of the promised good or service to the customer. The first question is whether control transfers over time or at a point in time.

### Satisfaction Over Time {/* #satisfaction-over-time */}

<Picture name="night-cleaning" />

A performance obligation is satisfied over time if **any one** of the following criteria is met:

1. The customer simultaneously receives and consumes the benefits as the entity performs (for example, cleaning services)
2. The entity's performance creates or enhances an asset the customer controls (for example, a building on the customer's land)
3. The entity's performance does not create an asset with an alternative use to the entity, **and** the entity has an enforceable right to payment for performance completed to date

Revenue is then recognized by measuring **progress** toward completion. **Output methods** measure value transferred, such as units delivered, milestones reached, or surveys of work performed. **Input methods** measure the entity's efforts, most often costs incurred to date relative to total expected costs (the cost-to-cost method):

$$
\text{Percentage Complete (Cost-to-Cost)} = \frac{\text{Costs Incurred to Date}}{\text{Total Estimated Costs}}
$$

Kodiak Partners has a \$2,000,000 construction contract that it accounts for over time using the cost-to-cost method. Total estimated costs are \$1,500,000. Costs incurred in Year 1 are \$600,000, and nothing has been billed yet.

$$
\% \text{ Complete} = \frac{\$600{,}000}{\$1{,}500{,}000} = 40\%
$$

$$
\text{Revenue Year 1} = \$2{,}000{,}000 \times 40\% = \$800{,}000
$$

Because the revenue has not been billed, the debit is to a contract asset:

```journal
Dr. Contract asset[a]         800,000
    Cr. Revenue[r]                    800,000
```

```journal
Dr. Construction expense[x]   600,000
    Cr. Cash (or Materials, Payables)[Cash=a, Materials=a, Payables=l]  600,000
```

Year 1 gross profit is \$200,000 (\$800,000 - \$600,000).

In later years, progress is measured **cumulatively**, using the latest estimate of total costs. Revenue for the year is cumulative revenue to date less the revenue recognized in earlier years. A revised cost estimate is a change in estimate, so its whole effect falls in the current year (a **cumulative catch-up**), and earlier years are not restated. Suppose that by the end of Year 2 Kodiak has incurred \$1,170,000 in total and now expects total costs of \$1,800,000. Progress is 65% (\$1,170,000 ÷ \$1,800,000), cumulative revenue is \$1,300,000, and Year 2 revenue is \$500,000 (\$1,300,000 - \$800,000). Against Year 2 costs of \$570,000, Year 2 shows a gross loss of \$70,000, even though the contract is still profitable: cumulative gross profit is \$130,000, which is 65% of the \$200,000 now expected.

```drawing
# In Year 2, Kodiak has earned less than it already recorded
text: Two bars of the profit expected on the whole contract. In Year 1, the contract was expected to make $500,000, and Kodiak recorded 40% of it, $200,000. In Year 2, it is expected to make only $200,000, and 65% of that is $130,000. The difference of $70,000 is Year 2's gross loss.
slide: far/10.5/second/5
stack max=500000 Year 1: the contract should make $500,000
- gray 200000 $200,000 ;; 40%: recorded in Year 1
- (hatch) 300000 $300,000 ;; Still to come
stack max=500000 Year 2: it should make only $200,000
- green 130000 $130,000 ;; 65%: earned to date
- (hatch) 70000 $70,000 ;; Still to come
small Gross loss: $200,000 - $130,000 = $70,000
```

:::warning[Loss recognition on long-term contracts]

For construction-type and production-type contracts, when a contract becomes unprofitable, the **entire estimated loss is recognized immediately**, whether revenue is recognized over time or at a point in time.

Suppose instead that in Year 2 Kodiak Partners revises total estimated costs not to \$1,800,000 but to \$2,200,000. The contract now has an expected loss of \$200,000 (\$2,200,000 of costs against \$2,000,000 of revenue). The full \$200,000 loss must be reflected by the end of Year 2. Because Year 1 already recognized \$200,000 of gross profit, Year 2 reports a loss of **\$400,000**: \$200,000 to reverse the Year 1 profit plus the \$200,000 expected loss.

:::

```drawing
# Year 2's $400,000 loss has two halves
text: A running total of the contract's gross profit. Year 1 recorded a profit of $200,000. Year 2 takes the $200,000 back and then records the whole expected loss of $200,000, a loss of $400,000 for the year. The two years together show a loss of $200,000.
slide: far/10.5/loss/3
bridge h=380 $
- (start) Year 1 // profit | 200000
- Reversed // in Year 2 | -200000
- Expected // loss | -200000
- (total) Both // years | -200000
[phone]
stack max=400000 Year 2's loss: $400,000
- gray 200000 $200,000 ;; Year 1's profit, taken back
- dark 200000 $200,000 ;; The whole expected loss
stack max=400000 Both years together: a loss of $200,000
- dark 200000 $200,000 ;; The whole expected loss
```

<RealExample logos="northrop-grumman" title="Years of losses, recorded at once">

<Picture name="covered-plane" />

In 2015, the U.S. Air Force hired Northrop Grumman to design the B-21 stealth bomber and to build the first 21 airplanes. The prices of the first five batches are largely fixed. At the end of 2023, Northrop expected those batches to cost more than they would bring in, so it recorded a loss of \$1.56 billion [in that one quarter](https://www.sec.gov/Archives/edgar/data/1133421/000113342124000006/noc-20231231.htm), although the airplanes will be built through about the end of the decade. In the first quarter of 2025, its estimate got worse, and it recorded [\$477 million more](https://www.sec.gov/Archives/edgar/data/1133421/000113342126000003/noc-20251231.htm). Each time, the whole change went into the quarter in which the estimate changed.

</RealExample>

<MultipleChoice id="MCQ-FAR-00519">

Polar Co. has a \$3,000,000 fixed-price contract to build a warehouse. It recognizes revenue over time and measures progress using the cost-to-cost method. Data for the first two years:

| | Year 1 | Year 2 |
|---|---:|---:|
| Costs incurred during the year | \$800,000 | \$760,000 |
| Estimated costs to complete at year-end | 1,200,000 | 840,000 |
| Billings during the year | 900,000 | 1,100,000 |

What amount of revenue should Polar recognize for Year 2?

- [o] \$750,000
  > Progress at the end of Year 2 is 65% (\$1,560,000 ÷ \$2,400,000), so cumulative revenue is \$1,950,000. Less the \$1,200,000 recognized in Year 1, Year 2 revenue is \$750,000.
- \$950,000
  > This measures progress on Year 2 costs alone (\$760,000 ÷ \$2,400,000 × \$3,000,000). The revised estimate also changes the progress on Year 1's costs, so revenue is computed cumulatively and the Year 1 amount subtracted.
- \$1,140,000
  > This measures progress against the original \$2,000,000 estimate of total costs. Progress at each year-end uses the latest estimate, \$2,400,000 at the end of Year 2.
- \$1,950,000
  > This is cumulative revenue through Year 2. Year 2 revenue is the cumulative amount less the \$1,200,000 recognized in Year 1.

Progress is measured on a cumulative basis with the latest estimate of total costs:

| | Year 1 | Year 2 |
|---|---:|---:|
| Costs incurred to date | \$800,000 | \$1,560,000 |
| Estimated total costs | 2,000,000 | 2,400,000 |
| Percentage complete | 40% | 65% |
| Cumulative revenue | 1,200,000 | 1,950,000 |
| Less revenue recognized in earlier years | 0 | (1,200,000) |
| Revenue for the year | \$1,200,000 | \$750,000 |

The higher cost estimate is a change in estimate, recognized in Year 2 through this cumulative catch-up rather than by restating Year 1. Billings do not determine revenue; they decide only whether Polar reports a contract asset or a contract liability.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00520">

Kodiak Partners has a \$5,000,000 fixed-price contract to build a bridge. It recognizes revenue over time and measures progress using the cost-to-cost method. Data for the first two years:

| | Year 1 | Year 2 |
|---|---:|---:|
| Costs incurred during the year | \$1,800,000 | \$2,100,000 |
| Estimated costs to complete at year-end | 2,700,000 | 1,300,000 |

What amount should Kodiak report as gross profit or loss on the contract for Year 2?

- \$200,000 loss
  > This recognizes the \$200,000 loss now expected on the whole contract but does not reverse the \$200,000 of gross profit recognized in Year 1. Cumulative results through Year 2 must equal the expected loss.
- \$350,000 loss
  > This is the result of cost-to-cost accounting alone (\$1,750,000 of revenue less \$2,100,000 of costs), which recognizes only 75% of the expected loss. The entire expected loss on a contract is recognized as soon as it is expected.
- [o] \$400,000 loss
  > The contract is now expected to lose \$200,000 (\$5,200,000 of total costs against \$5,000,000 of revenue). Year 2 must reverse Year 1's \$200,000 profit and record that whole loss.
- \$550,000 loss
  > This adds the full \$200,000 expected loss to the \$350,000 loss from cost-to-cost accounting. That \$350,000 already includes \$150,000 of the expected loss, so only the remaining \$50,000 is added.

In Year 1, progress was 40% (\$1,800,000 ÷ \$4,500,000), so Kodiak recognized \$2,000,000 of revenue and \$200,000 of gross profit. By the end of Year 2, total estimated costs are \$5,200,000 (\$3,900,000 incurred plus \$1,300,000 to complete), so the contract will lose \$200,000. The whole expected loss must be recognized by the end of Year 2, so Year 2 shows a \$400,000 loss: \$200,000 to reverse Year 1's profit and \$200,000 for the expected loss. Cost-to-cost accounting gives a Year 2 loss of \$350,000 (progress is 75%, so cumulative revenue is \$3,750,000), and Kodiak adds a \$50,000 provision for the loss on the remaining 25% of the work.

</MultipleChoice>

#### When Progress Cannot Be Reasonably Measured {/* #when-progress-cannot-be-reasonably-measured */}

Measuring progress needs reliable information, such as a dependable estimate of total costs for the cost-to-cost method. Early in a contract for a new kind of project, a company may not have it. Recognizing a full margin on a guess would overstate profit, but recognizing nothing would hide the fact that work is being done for a customer who controls it.

<Picture name="vague" />

ASC 606 takes a middle path. A performance obligation satisfied over time produces revenue only when progress can be reasonably measured. When the company cannot yet measure progress but **expects to recover the costs it incurs**, it recognizes revenue **equal to the costs incurred**, so the contract shows no gross profit. It continues this way until it can measure progress. From then on, it measures progress normally, and the first year of measurement catches up the profit on all the work done to date.

Grizzly Inc. agrees to build a prototype for \$3,000,000. The design is new, and at the end of Year 1 Grizzly cannot reliably estimate total costs, but it expects to recover its costs. It incurs \$600,000 in Year 1 and recognizes \$600,000 of revenue, with zero gross profit. By the end of Year 2, Grizzly has incurred \$1,200,000 in total and can now estimate total costs at \$2,400,000. Progress is 50%, so cumulative revenue is \$1,500,000, and Year 2 revenue is \$900,000 (\$1,500,000 - \$600,000). Against Year 2 costs of \$600,000, Year 2 gross profit is \$300,000, the profit on all the work done so far.

<MultipleChoice id="MCQ-FAR-00521">

Kodiak Partners is building a research vessel, which the customer controls as it is built, under a \$6,000,000 fixed-price contract. In Year 1, Kodiak incurred \$1,500,000 of costs, which it expects to recover, and billed and collected \$2,000,000. Because the design is new, Kodiak cannot reasonably measure its progress; a preliminary estimate puts total costs at \$5,000,000, but Kodiak does not consider it reliable. What amount of revenue should Kodiak recognize for Year 1?

- \$0
  > This defers all revenue until progress can be measured. When a company expects to recover its costs, it recognizes revenue equal to the costs incurred in the meantime.
- [o] \$1,500,000
  > Progress cannot be reasonably measured, but the costs are expected to be recovered, so revenue is recognized to the extent of the \$1,500,000 of costs incurred.
- \$1,800,000
  > This measures progress with the unreliable estimate (\$1,500,000 ÷ \$5,000,000 × \$6,000,000). Progress is measured only when it can be reasonably measured.
- \$2,000,000
  > This uses the amount billed. Billings do not determine revenue; they affect only the contract asset or contract liability.

Kodiak satisfies the obligation over time but cannot reasonably measure progress, because it has no reliable estimate of total costs. Since it expects to recover its costs, it recognizes revenue equal to the \$1,500,000 of costs incurred, and Year 1 gross profit is zero. Kodiak has collected \$2,000,000 against \$1,500,000 of revenue, so it reports a \$500,000 contract liability. Once it can reliably estimate total costs, it will measure progress and catch up the profit on the work done to date.

</MultipleChoice>

#### Costs That Do Not Measure Progress {/* #costs-that-do-not-measure-progress */}

Cost-to-cost works because spending on a job usually follows the work that the customer receives. Sometimes it does not. When a company wastes materials, labor, or other resources through a significant inefficiency that the contract price did not allow for, the customer has nothing more to show for it. Those costs are expensed as incurred, but they are left out of the measure of progress, so they earn no revenue.

<Picture name="wrong-wall" />

Grizzly Inc. builds a library for \$12,000,000 and expects it to cost \$8,000,000. In Year 1, it spends \$2,400,000, but \$400,000 of that went into a wall that its crew built in the wrong place and had to tear down. Apart from the wasted work, Grizzly still expects a cost of \$8,000,000.

- **Progress:** \$2,000,000 ÷ \$8,000,000 = 25%. The \$400,000 is not in the costs to date.
- **Revenue:** 25% × \$12,000,000 = \$3,000,000, the same as if the wall had never been built.
- **Gross profit:** \$3,000,000 - \$2,400,000 = **\$600,000**. Without the mistake, it would have been \$1,000,000, so all of the waste falls on Year 1's profit.

The other common adjustment is for a large item, such as an elevator, that a contractor buys from a supplier and brings to the site long before it is installed. Counting its full cost on that day would show progress that has not happened, so under certain conditions the contractor recognizes revenue equal to the item's cost, with no profit, and measures progress on the rest of the job without the item. BAR covers those conditions in [Costs That Do Not Depict Progress](../../bar/technical-accounting-assets-and-revenue/revenue-recognition.md#costs-that-do-not-depict-progress).

<MultipleChoice id="MCQ-FAR-01601">

Kodiak Partners is building a clinic on a customer's land for \$3,000,000 and measures progress using the cost-to-cost method. In Year 1, it incurred \$700,000 of costs, including \$100,000 for concrete that hardened before use because of its own scheduling mistake, a significant inefficiency that the price did not reflect. Apart from the wasted concrete, Kodiak expects total costs of \$2,400,000. What amount of gross profit should Kodiak report for Year 1?

- [o] \$50,000
  > Progress is \$600,000 ÷ \$2,400,000 = 25%, so revenue is \$750,000. All \$700,000 of costs, waste included, is expensed.
- \$140,000
  > This treats the waste as ordinary progress, in the costs to date and in the total: \$700,000 ÷ \$2,500,000 = 28%, or \$840,000 of revenue. The ruined concrete gave the customer nothing, so it earns no revenue.
- \$150,000
  > This leaves the waste out of progress but also out of the expenses. The \$100,000 was spent, so it is expensed in Year 1.
- \$175,000
  > This divides all \$700,000 of costs by the \$2,400,000 expected without the waste, which gives revenue of \$875,000. Wasted costs are left out of the measure of progress.

Costs of a significant inefficiency that the price did not allow for do not show progress, so they are left out of the cost-to-cost measure and expensed as incurred. Progress is (\$700,000 - \$100,000) ÷ \$2,400,000 = 25%, and revenue is 25% × \$3,000,000 = \$750,000. Gross profit is \$750,000 - \$700,000 = \$50,000. Without the mistake it would have been \$150,000, so the whole \$100,000 falls on Year 1.

</MultipleChoice>

#### Loss Contracts (ASC 605-35) {/* #loss-contracts-asc-605-35 */}

ASC 606 does not contain general loss-contract guidance, so U.S. GAAP retained **ASC 605-35** for **construction-type and production-type contracts** (such as buildings, bridges, ships, and custom-built industrial equipment). When total estimated contract costs exceed total contract revenue, the entity must recognize the **entire expected contract loss immediately** in the period the loss becomes evident, regardless of the percentage complete and whether revenue is recognized over time or at a point in time.

For an over-time contract, cost-to-cost entries already reflect the percentage of the loss corresponding to work completed to date. An additional loss accrual is required for the remaining uncompleted portion so that cumulative profit or loss on the contract equals the full expected loss.

**Example.** Bear Co. has a \$5,000,000 fixed-price contract to build a bridge, accounted for over time using the cost-to-cost method.

- **Year 1:** Bear incurs \$1,600,000 of costs and estimates \$2,400,000 to complete (total estimated cost \$4,000,000). Progress is 40% (\$1,600,000 ÷ \$4,000,000), so Bear recognizes \$2,000,000 of revenue, \$1,600,000 of construction expense, and **\$400,000 of gross profit**.
- **Year 2:** Bear incurs \$1,520,000 of costs (costs to date of \$3,120,000) and revises estimated costs to complete to \$2,080,000, raising total estimated cost to **\$5,200,000**. The contract is now expected to lose **\$200,000** overall (\$5,000,000 - \$5,200,000).
- **Cost-to-cost portion:** Progress is 60% (\$3,120,000 ÷ \$5,200,000), giving cumulative revenue of \$3,000,000 and Year 2 revenue of \$1,000,000 (\$3,000,000 - \$2,000,000). Year 2 revenue (\$1,000,000) minus Year 2 costs incurred (\$1,520,000) already produces a \$520,000 Year 2 loss, which reverses Year 1's \$400,000 profit and records \$120,000 (60%) of the \$200,000 expected contract loss.
- **Additional loss provision:** To recognize the remaining 40% of the expected loss immediately, Bear accrues **\$80,000**, bringing total Year 2 contract loss to **\$600,000** (\$400,000 reversal of Year 1 profit plus \$200,000 total expected loss):

```journal
Dec 31, Year 2
Dr. Loss on long-term contract[lo]     80,000
    Cr. Provision for loss on contract[l]  80,000
```

Cumulative gross profit across Years 1 and 2 is now (\$200,000) (\$400,000 - \$600,000), matching the full expected loss. In Year 3, if Bear incurs the estimated \$2,080,000 to finish the bridge, it recognizes the final \$2,000,000 of revenue, records \$2,080,000 of construction costs, and reverses the \$80,000 liability:

```journal
Year 3
Dr. Provision for loss on contract[l]  80,000
    Cr. Construction expense[x]            80,000
```

Year 3 reports **\$0** gross profit or loss because the entire contract loss was recognized in Year 2. (Some companies charge the Year 2 accrual directly to Construction expense or Contract costs rather than a separate Loss on long-term contract line; both produce the same operating income and balance sheet provision.)

### Satisfaction at a Point in Time {/* #satisfaction-at-a-point-in-time */}

If none of the over-time criteria are met, revenue is recognized at the **point in time** when control transfers. Indicators of transfer include a present right to payment, the customer's legal title, physical possession, the significant risks and rewards of ownership, and the customer's acceptance of the asset.

<RealExample logos="boeing" title="Revenue at delivery, and revenue over time">

Boeing has both kinds of revenue, as its [Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/12927/000162828026004357/R148.htm) shows. An airline gets control of a plane on the day it accepts it, however long the plane took to build. In its defense business, Boeing transfers control to the customer continuously, as it does the work:

```drawing
# What counts is when control passes, not how long the work takes
text: Boeing's revenue for 2025. Its commercial airplanes business had $41.5 billion, 100% of it recognized at a point in time, when the customer accepted the plane. Its defense business had $27.2 billion, 99% of it recognized over time, as the work was done.
slide: far/10.5/hook
cards h=250
- ![plane-keys] Commercial: $41.5 billion ;; 100% at a point in time
- ![plane-ribs] Defense: $27.2 billion ;; 99% over time
small Boeing's revenue in 2025
```

</RealExample>

Bear Co. ships inventory FOB (free on board) shipping point on December 28 for \$75,000. The inventory cost \$50,000. Control transfers at shipment, so Bear Co. recognizes the sale on December 28:

```journal
Dr. Accounts receivable[a]     75,000
    Cr. Sales revenue[r]               75,000
```

```journal
Dr. Cost of goods sold[x]      50,000
    Cr. Inventory[a]                   50,000
```

<MultipleChoice id="MCQ-FAR-00522">

On October 1, Year 1, Panda Industries sells a customer a machine, its installation, and two years of maintenance for \$90,000, paid that day. Panda delivers and installs the machine the same day and provides the maintenance evenly. These are separate performance obligations with the following standalone selling prices:

| Performance obligation | Standalone selling price |
|---|---:|
| Machine | \$80,000 |
| Installation | 10,000 |
| Two years of maintenance | 10,000 |

Panda has no evidence that the discount relates to any one of them. What amount of revenue should Panda recognize from the contract for the year ended December 31, Year 1?

- \$81,000
  > This recognizes the machine and the installation but defers all of the maintenance. Panda has provided three of the 24 months of maintenance by December 31, so \$1,125 of that obligation's \$9,000 is earned.
- \$81,250
  > This charges the whole \$10,000 discount to the machine. Without evidence that the discount relates to one obligation, Panda spreads it across all three in proportion to their standalone selling prices.
- [o] \$82,125
  > The \$90,000 price is 90% of the \$100,000 total standalone selling price, so the machine gets \$72,000, the installation \$9,000, and the maintenance \$9,000, of which three months, or \$1,125, is earned in Year 1.
- \$91,250
  > This uses the standalone selling prices without allocating the discount: \$80,000 + \$10,000 + \$1,250. Total revenue from the contract can never exceed its \$90,000 transaction price.

Allocate the \$90,000 transaction price in proportion to standalone selling prices: each obligation gets 90% of its price (\$90,000 / \$100,000). The machine and the installation are satisfied at a point in time on October 1, so their \$72,000 and \$9,000 are recognized in Year 1. The maintenance is satisfied over time, so its \$9,000 is earned at \$375 a month (\$9,000 / 24), and three months fall in Year 1. Revenue for Year 1 is \$72,000 + \$9,000 + \$1,125 = \$82,125, and the remaining \$7,875 is a contract liability at December 31.

</MultipleChoice>

#### Customer Acceptance Clauses {/* #customer-acceptance-clauses */}

<Picture name="measure-shelf" />

Many contracts let the customer accept or reject a product before the deal is final. Customer acceptance is one of the indicators that control has transferred, but whether an acceptance clause delays revenue depends on what the customer is accepting.

If the seller can **objectively determine** that the product meets the agreed specifications, such as its size, weight, or output in a test the seller runs before shipping, acceptance is a formality. Control transfers at the usual time, such as shipment or delivery, and revenue is recognized then. The seller considers whether it has other obligations, such as installation, but the clause itself does not delay revenue. If the seller **cannot objectively determine** that the product meets the specifications, for example because acceptance depends on how the product performs in the customer's own environment, the seller cannot conclude that the customer has control until the customer accepts. A product delivered for a **trial or evaluation**, which the customer is not committed to pay for until it decides, is not transferred until the customer accepts it or the trial period lapses.

<Picture name="robot-picker" />

Bear Co. ships shelving FOB shipping point on December 28. The customer may reject shelving that does not meet stated dimensions, and Bear measures every unit before shipping, so Bear recognizes revenue on December 28. The same day, Bear delivers a robotic picker for a 45-day free trial. Bear recognizes no revenue for the picker until the customer accepts it or the 45 days pass.

<MultipleChoice id="MCQ-FAR-00523">

In December, Year 1, Panda Industries delivered one machine to each of four parties. At December 31, Year 1, none of them had formally accepted or paid for its machine. For which of the following machines should Panda recognize revenue in Year 1?

- A machine at a dealer that pays Panda only after reselling it
  > This is a consignment. The dealer has no obligation to pay until it resells the machine, so Panda keeps control and recognizes revenue when the dealer sells to an end customer.
- A machine sent to a customer for a 60-day trial before it buys
  > A product delivered for a trial is not transferred until the customer accepts it or the trial period lapses, and neither has happened by year-end.
- A machine whose acceptance depends on its results in the customer's line
  > Panda cannot objectively determine in advance how the machine will perform in the customer's environment, so control does not transfer until the customer accepts it.
- [o] A machine whose acceptance depends on tests Panda runs before shipping
  > Panda can objectively determine that the machine meets the specifications, so acceptance is a formality and control transferred on delivery.

An acceptance clause delays revenue only when the seller cannot objectively determine that the product meets the agreed specifications. The machine tested by Panda before shipping meets them by Panda's own measurement, so its formal acceptance is a formality and Panda recognizes revenue on delivery in Year 1. The machine judged by its results in the customer's line cannot be evaluated until it runs there, so it waits for acceptance. The trial machine waits for acceptance or the end of the trial, and the consigned machine waits for the dealer's resale.

</MultipleChoice>

---

## Contract Assets and Contract Liabilities {/* #contract-assets-and-contract-liabilities */}

When performance and payment happen at different times, the contract creates an asset or a liability:

| Term                   | Definition                                                                 | Example                           |
| ---------------------- | -------------------------------------------------------------------------- | --------------------------------- |
| **Contract asset**     | Right to consideration conditional on something other than the passage of time | Revenue recognized before the entity has the right to bill |
| **Receivable**         | Unconditional right to consideration (only the passage of time is required) | Billed amount due                 |
| **Contract liability** | Obligation to transfer goods or services for which consideration was received (or is due) | Customer prepayments              |

Cub Entertainment receives \$30,000 upfront for a 12-month subscription service:

```journal
Dr. Cash[a]                    30,000
    Cr. Contract liability[l]          30,000
```

Each month, as service is provided (\$30,000 ÷ 12 = \$2,500):

```journal
Dr. Contract liability[l]       2,500
    Cr. Subscription revenue[r]         2,500
```

The liability runs down with the service. If the 12 months begin on October 1, Cub has earned three of them by December 31, \$7,500, and its balance sheet shows a contract liability of \$22,500 for the nine months still to come.

A contract asset arises when the entity has performed but its right to be paid still depends on something other than the passage of time, most often on delivering something else in the same contract. When that condition is met, and only time stands between the entity and payment, the contract asset becomes a receivable.

Like accounts receivable, contract assets are tested for expected credit losses (CECL) under ASC 326. Under **ASU 2025-05**, current contract assets arising from ASC 606 contracts qualify for the same CECL practical expedient as current trade receivables: entities may assume conditions at the balance sheet date persist over the asset's remaining life (and nonpublic entities may also elect to reflect subsequent cash collections before financial statements are available to be issued; see [Trade Receivables](/textbook/far/assets/cash-and-receivables#trade-receivables)).

<MultipleChoice id="MCQ-FAR-00524">

On December 15, Year 1, Kodiak Partners agrees to deliver product X and product Y to a customer for \$10,000, payable only after both products have been delivered. Each product is a separate performance obligation, and \$4,000 of the price is allocated to product X. Kodiak delivers product X on December 20, Year 1, and expects to deliver product Y in February, Year 2. What should Kodiak record when it delivers product X?

- [o] Revenue of \$4,000 and a contract asset of \$4,000
  > Kodiak has satisfied one obligation, so it recognizes the \$4,000 allocated to it. Its right to that amount depends on also delivering product Y, so the asset is a contract asset.
- Revenue of \$4,000 and an account receivable of \$4,000
  > A receivable is an unconditional right to payment, which requires only the passage of time. Kodiak cannot collect anything until it also delivers product Y.
- Revenue of \$10,000 and a contract liability of \$6,000
  > Revenue is recognized as each performance obligation is satisfied. Product Y has not been delivered, and Kodiak has received nothing for it, so there is no liability either.
- No revenue until product Y is delivered to the customer
  > Control of product X has passed to the customer, so that performance obligation is satisfied now. Payment terms decide whether the asset is a receivable or a contract asset, not when revenue is recognized.

Revenue is recognized when each performance obligation is satisfied, so Kodiak recognizes \$4,000 when it delivers product X. Because the customer owes nothing until product Y is also delivered, Kodiak's right to the \$4,000 is conditional on its own further performance, which makes it a contract asset. When Kodiak delivers product Y, it reclassifies the \$4,000 to accounts receivable and records a receivable for the other \$6,000.

```journal
Dec 20, Year 1
Dr. Contract asset[a] 4,000
    Cr. Revenue[r] 4,000
```

</MultipleChoice>

### One Sale, Four Sets of Payment Terms {/* #one-sale-four-sets-of-payment-terms */}

Two questions sort any contract balance. Who has gone first, the company or the customer? And if it is the company, what does its money still wait for? The answers come from the payment terms, so the same sale can leave a different balance under different terms.

```drawing
# Two questions sort any contract balance
text: Two questions in order. Who has gone first? If it is the customer, there is a contract liability. If it is the company, is its money waiting for anything but time? If yes, there is a contract asset, and if no, a receivable.
slide: far/10.8/ask
flow
- Who has gone first? | Customer > Contract liability | Company
- Is its money waiting for anything but time? | Yes > Contract asset | No
- (end) Receivable
```

Panda Industries sells a bakery an oven for \$6,000 and a mixer for \$3,000, \$9,000 in all. Each machine is a separate performance obligation. Panda's year ends on December 31, Year 1. Here is the sale under four sets of terms:

| The payment terms | By December 31, Year 1 | On the balance sheet |
|---|---|---|
| **1.** The \$9,000 is due once both machines have arrived | The oven has arrived | Contract asset, \$6,000 |
| **2.** Each machine is due 30 days after it arrives | The oven has arrived | Receivable, \$6,000 |
| **3.** A \$2,000 deposit comes with the order, and the rest is due 30 days after delivery | The deposit is paid, and nothing has arrived | Contract liability, \$2,000 |
| **4.** The \$9,000 is due on December 15, before delivery, and the bakery cannot cancel | Nothing is paid, and nothing has arrived | Receivable, \$9,000, and contract liability, \$9,000 |

```drawing
# What has moved by December 31 decides the balance
text: Four rows, one for each set of terms, with Panda Industries on the left and the bakery on the right. Under terms 1 and 2, the oven has gone to the bakery: a contract asset of $6,000 when the money waits for the mixer, and a receivable of $6,000 when it waits only for time. Under terms 3, $2,000 has come from the bakery: a contract liability of $2,000. Under terms 4, nothing has moved, but $9,000 is due: a receivable and a contract liability of $9,000 each.
slide: far/10.8/both
svg h=780 w=1680
<text class="ax" x="430" y="40">Panda Industries</text><text class="ax" x="1060" y="40" text-anchor="end">The bakery</text>
<text x="0" y="114" font-weight="500">1. Due once<tspan x="0" dy="46">both have arrived</tspan></text>
<arrow x="430" y="80" width="630" height="92" class="green" text="The oven" />
<text x="1120" y="114" font-weight="600">Contract asset, $6,000<tspan x="1120" dy="46" font-weight="400" style="fill:var(--quiet)">It waits for the mixer</tspan></text>
<text x="0" y="294" font-weight="500">2. Due 30 days<tspan x="0" dy="46">after each one</tspan></text>
<arrow x="430" y="260" width="630" height="92" class="green" text="The oven" />
<text x="1120" y="294" font-weight="600">Receivable, $6,000<tspan x="1120" dy="46" font-weight="400" style="fill:var(--quiet)">It waits only for time</tspan></text>
<text x="0" y="474" font-weight="500">3. A deposit<tspan x="0" dy="46">with the order</tspan></text>
<arrow x="430" y="440" width="630" height="92" class="gray" way="back" text="$2,000" />
<text x="1120" y="474" font-weight="600">Contract liability, $2,000<tspan x="1120" dy="46" font-weight="400" style="fill:var(--quiet)">It owes two machines</tspan></text>
<text x="0" y="654" font-weight="500">4. Due before<tspan x="0" dy="46">delivery</tspan></text>
<text class="ax" x="745" y="654" text-anchor="middle">$9,000 is due, but nothing has moved</text><path d="M430 682H1060" fill="none" style="stroke:var(--road);stroke-width:3;stroke-dasharray:4 14;stroke-linecap:round" />
<text x="1120" y="654" font-weight="600">Both, $9,000 each<tspan x="1120" dy="46" font-weight="400" style="fill:var(--quiet)">It has a right to the money,</tspan><tspan x="1120" dy="46" font-weight="400" style="fill:var(--quiet)">and owes the machines</tspan></text>
</svg>
[phone]
svg h=1330 w=820
<text class="ax" x="0" y="36">Panda Industries</text><text class="ax" x="820" y="36" text-anchor="end">The bakery</text>
<text x="0" y="130" font-weight="500">1. Due once both have arrived</text>
<arrow x="0" y="156" width="820" height="84" class="green" text="The oven" />
<text x="0" y="292" font-weight="600">Contract asset, $6,000<tspan x="0" dy="48" font-weight="400" style="fill:var(--quiet)">It waits for the mixer</tspan></text>
<text x="0" y="440" font-weight="500">2. Due 30 days after each one</text>
<arrow x="0" y="466" width="820" height="84" class="green" text="The oven" />
<text x="0" y="602" font-weight="600">Receivable, $6,000<tspan x="0" dy="48" font-weight="400" style="fill:var(--quiet)">It waits only for time</tspan></text>
<text x="0" y="750" font-weight="500">3. A deposit with the order</text>
<arrow x="0" y="776" width="820" height="84" class="gray" way="back" text="$2,000" />
<text x="0" y="912" font-weight="600">Contract liability, $2,000<tspan x="0" dy="48" font-weight="400" style="fill:var(--quiet)">It owes two machines</tspan></text>
<text x="0" y="1060" font-weight="500">4. Due before delivery</text>
<text class="ax" x="410" y="1124" text-anchor="middle">$9,000 is due, but nothing has moved</text><path d="M0 1152H820" fill="none" style="stroke:var(--road);stroke-width:3;stroke-dasharray:4 14;stroke-linecap:round" />
<text x="0" y="1222" font-weight="600">Both, $9,000 each<tspan x="0" dy="48" font-weight="400" style="fill:var(--quiet)">It has a right to money, and owes machines</tspan></text>
</svg>
```

**Terms 1 and 2: the company went first.** Under both, Panda records \$6,000 of revenue when the oven arrives. Under the first terms, it can collect nothing until it delivers the mixer too. Its right depends on its own next delivery, so it has a contract asset, which becomes part of a receivable when the mixer arrives in January:

```journal
December, Year 1: the oven arrives
Dr. Contract asset[a]     6,000
    Cr. Revenue[r]                6,000
```

```journal
January, Year 2: the mixer arrives
Dr. Accounts receivable[a]  9,000
    Cr. Contract asset[a]         6,000
    Cr. Revenue[r]                3,000
```

Under the second terms, only 30 days stand between Panda and the oven's \$6,000, whatever happens with the mixer. The debit in December is to accounts receivable from the start.

**Terms 3: the customer went first.** Panda has the bakery's money and owes it two machines, so it has a contract liability until it delivers both of them in January:

```journal
December, Year 1: the deposit
Dr. Cash[a]               2,000
    Cr. Contract liability[l]     2,000
```

```journal
January, Year 2: both machines arrive
Dr. Contract liability[l]   2,000
Dr. Accounts receivable[a]  7,000
    Cr. Revenue[r]                9,000
```

<Picture name="bakery" />

**Terms 4: nobody has done anything, but the money is due.** A contract liability begins when the customer pays **or** when the payment is due, whichever comes first. On December 15, Panda has an unconditional right to the \$9,000, because the bakery cannot get out of the contract. It also owes the bakery \$9,000 of machines. So the balance sheet shows both a receivable and a contract liability, with no revenue yet:

```journal
December 15, Year 1: the payment is due
Dr. Accounts receivable[a]  9,000
    Cr. Contract liability[l]     9,000
```

When the bakery pays, the cash replaces the receivable. When the machines arrive, the contract liability becomes revenue.

Two facts would take both lines off the balance sheet. If the bakery could cancel, Panda would have no unconditional right to the money, and it would record nothing until the bakery paid. And if the \$9,000 were not due until January 15, Panda would record nothing in December, even if it had already sent the bill. Neither side has done its part, and a contract liability starts only when the customer pays or the payment is due. **A bill by itself creates neither a receivable nor a contract liability.**

A receivable does not have to be certain to be kept, though. An amount that is due now is a receivable even if some of it may be refunded later, such as when the customer has a right to return the goods.

<MultipleChoice id="MCQ-FAR-01602">

On December 1, Year 1, Bear Co. signed a noncancellable contract to deliver a machine in February, Year 2, for \$50,000. The customer paid a \$10,000 deposit that day. On December 15, Bear sent a bill for the other \$40,000, which is due on January 20, Year 2. What amounts should Bear report as accounts receivable and contract liability, respectively, in its December 31, Year 1, balance sheet?

- [o] \$0; \$10,000
  > The deposit is a contract liability because the customer has paid for something Bear still owes. The billed \$40,000 is not yet due and Bear has delivered nothing, so it creates neither balance.
- \$0; \$50,000
  > This measures the contract liability by everything Bear has promised to deliver. The liability is only what the customer has paid, or what is already due.
- \$40,000; \$10,000
  > This records a receivable because a bill was sent. Bear has not delivered the machine and the payment is not due until January 20, so it has no unconditional right to the money.
- \$40,000; \$50,000
  > This would be the result if the \$40,000 were already due on December 31. A payment due under a noncancellable contract creates a receivable and a contract liability, but a bill that is not yet due does not.

A contract liability starts when the customer pays or when a payment becomes due, whichever comes first. At December 31, Year 1, the customer has paid \$10,000, so Bear reports a \$10,000 contract liability. For the other \$40,000, neither side has performed: Bear has not delivered, and the payment is not due until January 20, Year 2. Sending a bill does not change that. If the machine is still undelivered on January 20, Bear will then record a \$40,000 receivable and add \$40,000 to the contract liability.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01603">

At December 31, Year 1, Panda Industries has recognized revenue for each of the following items, and none has been paid. Which of the items should Panda report as a receivable rather than as a contract asset?

- Design work that Panda may bill only after it installs the system
  > Panda must still install the system before the customer owes anything, so its right depends on its own future performance. That is a contract asset.
- Equipment that must be paid for only once its spare parts arrive too
  > The equipment has been delivered, but the payment waits for Panda to deliver something else. A right that depends on more than time is a contract asset.
- [o] Goods, due in 90 days, that the customer has a right to return
  > Only the passage of time stands between Panda and the payment. The chance that some of it will be refunded later does not make the right conditional.
- Building work that Panda may bill once it passes an inspection
  > Passing the inspection is a condition other than the passage of time. Until the work passes, the amount is a contract asset.

Both a contract asset and a receivable arise when the company performs before the customer pays. The difference is what the money still waits for. A receivable is an unconditional right: only time must pass before payment is due, even if some of the amount may be refunded, as when the customer can return goods. The refunds Panda expects are recorded separately, as a refund liability. The other three rights each wait for something else to happen, so they are contract assets until it does.

</MultipleChoice>

### Contract Balances on Long-Term Contracts {/* #contract-balances-on-long-term-contracts */}

<Picture name="excavator" />

On a long-term contract accounted for over time, revenue is recognized as work progresses, while the customer is billed on a schedule in the contract. The two rarely match, so at each balance sheet date the company compares them, one contract at a time.

Amounts billed that the customer must now pay are **receivables**, whatever the progress on the work, and they leave the balance sheet as the customer pays. For the rest, each contract is presented **net**: if cumulative revenue exceeds cumulative billings, the difference is a **contract asset** (work done but not yet billed); if cumulative billings exceed cumulative revenue, the difference is a **contract liability** (billed ahead of the work). A company with several contracts does not offset a contract asset on one contract against a contract liability on another; it reports the total of the contract assets and the total of the contract liabilities separately.

In traditional construction accounting, you will often see these same balances tracked through two accounts: **Construction in Progress (CIP)**, which accumulates construction costs incurred plus recognized gross profit (less any recognized losses, equaling cumulative revenue on a profitable contract), and **Billings on Construction** (a contra account accumulating progress billings). On the balance sheet, the two accounts are netted for each contract: when **CIP exceeds Billings on Construction**, the net debit balance is reported as a **contract asset** ("costs and estimated earnings in excess of billings"); when **Billings on Construction exceeds CIP**, the net credit balance is reported as a **contract liability** ("billings in excess of costs and estimated earnings").

Polar Co. has two contracts at December 31, Year 1:

| | Contract A | Contract B |
|---|---:|---:|
| Cumulative revenue | \$1,200,000 | \$500,000 |
| Cumulative billings | 900,000 | 650,000 |
| Cumulative collections | 750,000 | 650,000 |

Contract A has \$300,000 of unbilled work, a contract asset, and \$150,000 of billings not yet collected, a receivable. Contract B has billed \$150,000 more than it has earned, a contract liability. Polar reports a \$300,000 contract asset, a \$150,000 receivable, and a \$150,000 contract liability, not a net contract asset of \$150,000.

```drawing
# Contract A is ahead of its bills, and Contract B is behind them
text: Two bars. Contract A has $1,200,000 of work done: $750,000 billed and collected, $150,000 billed and not collected, which is a receivable, and $300,000 not billed, which is a contract asset. Contract B has billed $650,000: $500,000 for work done, and $150,000 for work still to do, which is a contract liability.
slide: far/10.12/balances/2
stack max=1200000 Contract A: $1,200,000 of work done
- gray 750000 $750,000 ;; Billed and collected
- dark 150000 $150,000 ;; Receivable
- green 300000 $300,000 ;; Contract asset
stack max=1200000 Contract B: $650,000 billed
- gray 500000 $500,000 ;; Work done
- (hatch) 150000 $150,000 ;; Contract liability
```

<MultipleChoice id="MCQ-FAR-00525">

Grizzly Inc. recognizes revenue over time on two construction contracts. At December 31, Year 2, its records show:

| | Contract 1 | Contract 2 |
|---|---:|---:|
| Cumulative revenue recognized | \$2,400,000 | \$900,000 |
| Cumulative billings | 2,100,000 | 1,000,000 |
| Cumulative collections | 1,800,000 | 1,000,000 |

All billed amounts are due under the contracts' terms. What amounts should Grizzly report as contract assets and contract liabilities, respectively, in its December 31, Year 2, balance sheet?

- \$0; \$100,000
  > This treats Contract 1's unbilled work as a receivable. Grizzly cannot collect the \$300,000 until it bills it, so the right is a contract asset; only billed amounts are receivables.
- \$100,000; \$300,000
  > This reverses the two balances. Revenue above billings, as on Contract 1, is a contract asset; billings above revenue, as on Contract 2, is a contract liability.
- \$200,000; \$0
  > This offsets Contract 2's liability against Contract 1's asset. Each contract is presented net on its own, but balances on different contracts are not offset.
- [o] \$300,000; \$100,000
  > Contract 1 has recognized \$300,000 more revenue than it has billed, a contract asset; Contract 2 has billed \$100,000 more than it has earned, a contract liability.

Compare cumulative revenue with cumulative billings on each contract. Contract 1: \$2,400,000 - \$2,100,000 = \$300,000 of unbilled revenue, a contract asset. Contract 2: \$1,000,000 - \$900,000 = \$100,000 billed ahead of the work, a contract liability. The two are reported separately. Grizzly also reports \$300,000 of accounts receivable for Contract 1's uncollected billings (\$2,100,000 - \$1,800,000), which is neither a contract asset nor a contract liability.

</MultipleChoice>

#### A Three-Year Contract, Year by Year {/* #a-three-year-contract-year-by-year */}

<Picture name="library-start" />

One contract, followed from the first wall to the last payment, shows how the pieces fit. The costs and the estimate set the revenue, the bills set the receivable, and the gap between the revenue and the bills is the contract asset or the contract liability.

Grizzly Inc. builds a library for a city at a fixed price of \$12,000,000. The library stands on the city's own land, so the city controls it as it goes up. Grizzly recognizes revenue over time and measures progress by cost. The city owes each bill as soon as Grizzly sends it under the contract's schedule.

| | Year 1 | Year 2 | Year 3 |
|---|---:|---:|---:|
| Costs incurred during the year | \$2,000,000 | \$5,000,000 | \$3,000,000 |
| Costs still expected at year-end | 6,000,000 | 3,000,000 | 0 |
| Billed during the year | 2,500,000 | 6,700,000 | 2,800,000 |
| Collected during the year | 2,200,000 | 6,300,000 | 3,500,000 |

At the end of Year 1, Grizzly expects a total cost of \$8,000,000. In Year 2, steel and labor cost more than it had planned, and the total rises to \$10,000,000. The city's price stays the same.

**The schedule.** Every year starts again from the beginning, with costs to date and the latest total:

| | Year 1 | Year 2 | Year 3 |
|---|---:|---:|---:|
| Costs to date | \$2,000,000 | \$7,000,000 | \$10,000,000 |
| Estimated total cost | 8,000,000 | 10,000,000 | 10,000,000 |
| Percentage complete | 25% | 70% | 100% |
| Revenue to date | \$3,000,000 | \$8,400,000 | \$12,000,000 |
| Less revenue of earlier years | 0 | (3,000,000) | (8,400,000) |
| Revenue for the year | \$3,000,000 | \$5,400,000 | \$3,600,000 |
| Costs for the year | (2,000,000) | (5,000,000) | (3,000,000) |
| Gross profit for the year | \$1,000,000 | \$400,000 | \$600,000 |

<Picture name="new-library" />

Two checks prove the finished schedule. The revenue of the three years adds up to the price, \$12,000,000. The gross profit adds up to the price less what the job really cost, \$2,000,000.

**The catch-up in Year 2.** Grizzly did half of the job in Year 2 (\$5,000,000 of \$10,000,000), and half of the price is \$6,000,000, but Year 2's revenue is only \$5,400,000. The new total also changes what Year 1's work was worth. Year 1's \$2,000,000 is 20% of a \$10,000,000 job, not 25%, so it earned \$2,400,000 rather than \$3,000,000. The \$600,000 difference comes out of Year 2's revenue: \$6,000,000 - \$600,000 = \$5,400,000. Year 1's statements stay as they were.

```drawing
# Year 1's work is worth less than it seemed
text: Two bars of the revenue from Year 1's $2,000,000 of work. When the job was expected to cost $8,000,000, the work was 25% of it, and Grizzly recorded $3,000,000. At a total of $10,000,000, the same work is only 20%, worth $2,400,000, so $600,000 was too much.
slide: far/10.7/catch/2
stack max=3000000 At a total of $8,000,000, it was 25% of the job
- gray 3000000 $3,000,000 ;; Recorded in Year 1
stack max=3000000 At $10,000,000, it is 20%
- green 2400000 $2,400,000 ;; What the work earned
- (hatch) 600000 __=yellow $600,000__ ;; Too much
```

**The entries.** In Year 1, the revenue goes to the contract asset, and each bill moves part of the contract asset to accounts receivable:

```journal
Year 1
Dr. Construction expense[x]   2,000,000
    Cr. Cash (or Materials, Payables)[Cash=a, Materials=a, Payables=l]  2,000,000
```

```journal
Year 1
Dr. Contract asset[a]         3,000,000
    Cr. Revenue[r]                    3,000,000
```

```journal
Year 1
Dr. Accounts receivable[a]    2,500,000
    Cr. Contract asset[a]             2,500,000
```

```journal
Year 1
Dr. Cash[a]                   2,200,000
    Cr. Accounts receivable[a]        2,200,000
```

```drawing
# Where Year 1's $3,000,000 of revenue is on December 31
text: One bar of Year 1's revenue, $3,000,000. The city has paid $2,200,000 of it. Another $300,000 is billed and not paid, a receivable, and $500,000 is not billed yet, a contract asset.
slide: far/10.7/one/4
stack max=3000000 Revenue to date: $3,000,000
- gray 2200000 $2,200,000 ;; Collected
- dark 300000 $300,000 ;; Receivable
- green 500000 __$500,000__ ;; Contract asset
```

In Year 2, the costs, the revenue, and the cash are recorded the same way, with that year's amounts. The bills are different. They come to \$6,700,000, but only \$5,900,000 of work is waiting to be billed: the \$500,000 left from Year 1 and Year 2's \$5,400,000. The other \$800,000 is for work that Grizzly has not done yet, so it is a contract liability:

```journal
Year 2
Dr. Accounts receivable[a]    6,700,000
    Cr. Contract asset[a]             5,900,000
    Cr. Contract liability[l]           800,000
```

In Year 3, the first \$800,000 of the work settles the contract liability, and only the rest of the revenue is a new contract asset. The last bill then clears it:

```journal
Year 3
Dr. Contract liability[l]       800,000
Dr. Contract asset[a]         2,800,000
    Cr. Revenue[r]                    3,600,000
```

```journal
Year 3
Dr. Accounts receivable[a]    2,800,000
    Cr. Contract asset[a]             2,800,000
```

**The balance sheet.** At each year-end, compare revenue to date with bills to date, and bills to date with collections:

| At December 31 | Year 1 | Year 2 | Year 3 |
|---|---:|---:|---:|
| Revenue to date | \$3,000,000 | \$8,400,000 | \$12,000,000 |
| Billed to date | 2,500,000 | 9,200,000 | 12,000,000 |
| Collected to date | 2,200,000 | 8,500,000 | 12,000,000 |
| **Contract asset** (revenue ahead of the bills) | \$500,000 | | |
| **Contract liability** (bills ahead of revenue) | | \$800,000 | |
| **Accounts receivable** (billed, not collected) | \$300,000 | \$700,000 | |

Everything is back to zero once the library is finished, billed, and paid for. A balance that is left on a finished contract is a sign that something was missed, such as a last bill.

<RealExample logos="northrop-grumman" title="New estimates that move over a billion each way">

Northrop Grumman works on many long contracts, and their estimates keep changing. In 2025, the new estimates that came out better raised its operating income by \$1,696 million, and the ones that came out worse lowered it by \$1,487 million ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1133421/000113342126000003/noc-20251231.htm)). The net effect of those catch-ups was \$209 million of profit in one year.

</RealExample>

<MultipleChoice id="MCQ-FAR-01604">

In Year 3, Polar Co. finished a \$9,000,000 fixed-price contract to build a warehouse. It recognized revenue over time and measured progress using the cost-to-cost method. Data at the end of each year:

| | Year 1 | Year 2 | Year 3 |
|---|---:|---:|---:|
| Costs incurred to date | \$1,800,000 | \$5,250,000 | \$7,400,000 |
| Estimated costs to complete | 4,200,000 | 2,250,000 | 0 |

What amount of gross profit should Polar report on the contract for Year 3?

- \$480,000
  > This takes the last 30% of the work times the final \$1,600,000 profit. The final cost also changes the profit on the first 70%, and that catch-up belongs in Year 3 too.
- [o] \$550,000
  > The whole contract earned \$1,600,000, and \$1,050,000 of it was recognized by the end of Year 2, so \$550,000 is left for Year 3.
- \$700,000
  > This subtracts only Year 1's \$900,000 from the final profit. Year 2 recognized another \$150,000, so \$1,050,000 had been recognized before Year 3.
- \$1,600,000
  > This is the profit on the whole contract over the three years. Most of it was recognized in Years 1 and 2.

A finished contract's gross profit is its price less what the work really cost: \$9,000,000 - \$7,400,000 = \$1,600,000. Year 3 gets whatever earlier years did not recognize. At the end of Year 2, expected total costs were \$7,500,000, so progress was 70% and gross profit to date was 70% × (\$9,000,000 - \$7,500,000) = \$1,050,000. Year 3's gross profit is \$1,600,000 - \$1,050,000 = \$550,000. As a check, Year 3 revenue is \$2,700,000 (30% × \$9,000,000), and its costs are \$2,150,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01605">

On January 1, Year 2, Grizzly Inc. had a \$200,000 contract asset and no receivable on a construction contract. During Year 2, it recognized \$1,900,000 of revenue on the contract, sent bills for \$2,400,000 that were due at once, and collected \$2,250,000. Which contract balance should Grizzly report for this contract, in addition to any receivable, in its December 31, Year 2, balance sheet?

- \$150,000 contract liability
  > This compares revenue with the cash collected. Billed amounts that are due are receivables whether or not they are collected, so the contract balance depends on the billings.
- [o] \$300,000 contract liability
  > The contract asset rises to \$2,100,000 with the year's revenue, and the \$2,400,000 of bills is \$300,000 more than that.
- \$500,000 contract liability
  > This compares only Year 2's bills and revenue. The \$200,000 of unbilled work from Year 1 was also billed in Year 2, so \$200,000 of the bills is for work already done.
- \$700,000 contract liability
  > This adds the opening \$200,000 to the excess of bills over revenue, as if it had been a contract liability. It was a contract asset, work done but not yet billed, so it reduces the excess.

Revenue increases a contract asset, and bills use it up. Grizzly starts with \$200,000 of unbilled work and adds \$1,900,000 of revenue, so \$2,100,000 of work is waiting to be billed. The bills come to \$2,400,000, so the last \$300,000 is for work not yet done, a contract liability. Grizzly also reports a \$150,000 receivable, the bills not yet collected (\$2,400,000 - \$2,250,000).

```journal
Year 2
Dr. Accounts receivable[a] 2,400,000
    Cr. Contract asset[a] 2,100,000
    Cr. Contract liability[l] 300,000
```

</MultipleChoice>

#### What an Old Estimate Does {/* #what-an-old-estimate-does */}

<Picture name="hidden-paper" />

The total expected cost decides the percentage, the revenue, and whether there is a loss, so an estimate that is too low makes every one of them wrong. Suppose that at the end of Year 2 Grizzly had kept the old total of \$8,000,000, although it knew that the library would cost \$10,000,000. Progress would look like 87.5% (\$7,000,000 ÷ \$8,000,000) and revenue to date like \$10,500,000.

| Gross profit | Year 1 | Year 2 | Year 3 | Total |
|---|---:|---:|---:|---:|
| With the latest estimate | \$1,000,000 | \$400,000 | \$600,000 | \$2,000,000 |
| With the old estimate | 1,000,000 | 2,500,000 | (1,500,000) | 2,000,000 |

The total is the same either way, since the library costs what it costs. But the old estimate shows a very good Year 2 and then a loss in Year 3 that Grizzly already knew about. Leaving out what is already known is not a change in estimate. It is an [error](accounting-changes-and-error-corrections.md#change-in-estimate-or-error), and statements that were already issued with a material one are restated.

A real case went that way. In December 2015, Fluor Corporation took a job to finish the design of a plant for the U.S. Army and to build it, for a fixed \$245 million. Its costs grew. In a [2023 order](https://www.sec.gov/files/litigation/admin/2023/34-98292.pdf), which Fluor settled without admitting or denying the findings, the SEC found that Fluor had left costs that it knew about, or should have known about, out of its estimate. It had also counted on extra payments that its customer had not approved. At the end of 2017, it counted on collecting 100% of \$47 million of such requests, when the customer had approved 4.5% of what Fluor had asked for. So a contract that was already losing money at the end of 2016 did not show its loss. Fluor restated 2016, 2017, 2018, and part of 2019. The errors had overstated its net earnings by \$51 million (22%) in 2016, \$38 million (25%) in 2017, and \$43 million (25%) in 2018.

If the new estimate goes past the price, the whole loss is recorded at once, as for [any construction contract](#satisfaction-over-time). Had Grizzly expected the library to cost \$13,000,000 at the end of Year 2, the contract would lose \$1,000,000, and Year 2 would report a loss of \$2,000,000: \$1,000,000 to take back Year 1's profit and \$1,000,000 for the loss on the whole contract. If that estimate then held, Year 3 would show neither a profit nor a loss, because the whole loss is already recorded.

<MultipleChoice id="MCQ-FAR-01606">

Late in Year 2, Grizzly Inc. learned that a construction contract would cost more than planned, though it would still make a profit. At year-end, it measured cost-to-cost progress on the old estimate of total costs. It finished the work in Year 3 at the higher cost. How did the old estimate affect gross profit for Year 2, Year 3, and the whole contract, respectively?

- Overstated; no effect; overstated
  > Cost-to-cost corrects itself by the end: the finished contract's profit is its price less its actual costs. So what Year 2 has too much of, Year 3 has too little of.
- No effect; understated; understated
  > This treats the higher cost as news that belongs to Year 3. Grizzly knew about it in Year 2, so leaving it out made Year 2's progress and profit too high.
- [o] Overstated; understated; no effect
  > An estimate that is too low makes the work look further along and more profitable in Year 2. Year 3 gives the excess back, and the total is the same.
- Understated; overstated; no effect
  > This has the direction backward. A total cost that is too low raises the percentage complete and the expected profit, so Year 2's gross profit is too high.

Total expected cost drives both the percentage complete and the profit expected on the contract. When it is too low, progress looks too high, and the year shows too much revenue and too much gross profit. The final profit depends only on the price and the actual costs, so Year 3 has to absorb the difference. Because Grizzly left out a cost it already knew about, the Year 2 amount is an error, not a change in estimate.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01607">

Polar Co. has a \$4,000,000 fixed-price construction contract, on which it recognized \$200,000 of gross profit in Year 1. At the end of Year 2, the work was 70% complete, and Polar raised its estimate of total costs to \$4,300,000 and recorded the loss that this required. It finished the work in Year 3, and total costs were \$4,300,000. What amount should Polar report as gross profit or loss on the contract for Year 3?

- [o] \$0
  > The whole \$300,000 loss was recognized by the end of Year 2, and total costs came in as estimated, so nothing is left for Year 3.
- \$90,000 loss
  > This is 30% of the expected loss, as if the loss were spread over the work. The entire loss on a construction contract is recognized as soon as it is expected.
- \$300,000 loss
  > This is the loss on the whole contract. Polar had to recognize all of it in Year 2, when it first expected it, so recording it again would count it twice.
- \$500,000 loss
  > This is Year 2's loss: \$200,000 to reverse Year 1's profit and \$300,000 for the loss expected on the contract. It is already in Year 2's results.

When a construction contract is expected to lose money, the entire loss is recognized at once. The contract would lose \$4,300,000 - \$4,000,000 = \$300,000, so Year 2 reported a \$500,000 loss, which reversed Year 1's \$200,000 profit and recorded the full \$300,000. The results to date were then the contract's final result. Because total costs matched the estimate, Year 3 shows neither a profit nor a loss.

</MultipleChoice>

#### Retainage {/* #retainage */}

<Picture name="tenth-bundle" />

A customer may hold back part of each bill, such as 10%, until the building is finished or has passed an inspection. The amount held back is called **retainage**. ASC 606 has no rule of its own for it. As the FASB's staff explained in a [2025 paper](https://storage.fasb.org/FASB%20Staff%20Educational%20Paper%E2%80%94Topic%20606%E2%80%94Presentation%20and%20Disclosure%20of%20Retainage%20for%20Construction%20Contractors.pdf), the usual question decides: what still stands between the contractor and the money?

- **Something other than time,** such as finishing the building or passing the inspection. The right is conditional, so the retainage is part of that contract's contract asset or contract liability, even though it has been billed.
- **Only time,** such as a payment due 60 days after the customer has accepted the finished building. The right is unconditional, so the retainage is a receivable.

Grizzly Inc. is also building a gym for a school. By December 31, Year 1, it has recognized \$840,000 of revenue and sent bills for \$900,000. The school pays 90% of each bill, \$810,000 so far, and holds back \$90,000 until the finished gym passes its inspection.

- **Retainage, still conditional:** \$90,000
- **Billed ahead of the work:** \$900,000 - \$840,000 = \$60,000
- **One balance for the contract:** \$90,000 - \$60,000 = **\$30,000, a contract asset**

<Picture name="gym-inspection" />

The result is the same as comparing the \$840,000 of revenue with the \$810,000 that Grizzly has an unconditional right to. Grizzly does not report a \$90,000 asset and a \$60,000 liability for the same contract, though it may tell readers in parentheses or in a note how much of the balance is retainage. When retainage is a receivable, a contractor discloses the amount and any part of it that it expects to collect after more than one year.

<MultipleChoice id="MCQ-FAR-01608">

By December 31, Year 1, Kodiak Partners had recognized \$1,940,000 of revenue on a contract to build a hotel and had sent bills for \$2,000,000. The customer had paid 90% of each bill, \$1,800,000 in all. It holds back the other 10% until the finished hotel passes an inspection. Which contract balance should Kodiak report for this contract in its December 31, Year 1, balance sheet?

- \$60,000 contract liability
  > This compares revenue with all of the bills and treats the \$200,000 held back as a receivable. That amount depends on finishing the hotel and passing an inspection, so it is not a receivable yet.
- [o] \$140,000 contract asset
  > Kodiak has earned \$1,940,000 and has an unconditional right to only the \$1,800,000 already paid. The other \$140,000 still depends on more than time.
- \$200,000 contract asset
  > This is the retainage alone. Kodiak has also billed \$60,000 more than it has earned on the same contract, and a contract has one net balance.
- \$260,000 contract asset
  > This adds the \$60,000 billed ahead of the work to the retainage. Bills ahead of the work are a contract liability, so the \$60,000 is subtracted.

The customer holds back \$200,000 until the hotel is finished and inspected. That right depends on something other than time, so the retainage is part of the contract's net balance, not a receivable. Kodiak has also billed \$60,000 ahead of its work (\$2,000,000 - \$1,940,000). The two are netted because they come from one contract: \$200,000 - \$60,000 = \$140,000, a contract asset. Comparing the \$1,940,000 of revenue with the \$1,800,000 that Kodiak has an unconditional right to gives the same amount.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01609">

Grizzly Inc.'s customers hold back 10% of each construction bill. At December 31, Year 1, Grizzly has recognized revenue for each of the following amounts, which customers are still holding back. Which of them should Grizzly report as a receivable?

- An amount held until Grizzly repairs faults that the owner has listed
  > Grizzly must still do something before it is entitled to the money. The right is conditional, so the amount is part of the contract asset or contract liability.
- An amount held until other contractors on the site finish their work
  > The condition is outside Grizzly's control, but it is still something other than time. The amount stays in the contract balance until the others finish.
- An amount held until the finished building passes a fire inspection
  > The building could fail, so the money depends on more than the passage of time. It is not a receivable until the building passes.
- [o] An amount held for 45 days after an owner accepted the building
  > The owner has already accepted the building, so nothing but time stands between Grizzly and the money. That makes the right unconditional.

Retainage has no rule of its own, so the usual question decides: is anything other than time still in the way? When the contractor must finish or repair the work, or when an inspection or another contractor's work must come first, the right is conditional, and the retainage is included in that contract's net contract asset or contract liability. Once only a waiting period remains, the right is unconditional, and the retainage is a receivable.

</MultipleChoice>

---

## Costs to Obtain and Fulfill a Contract {/* #costs-to-obtain-and-fulfill-a-contract */}

Under **ASC 340-40**, **incremental costs of obtaining a contract** (costs the entity would not have incurred if it had not won the contract, such as sales commissions) are capitalized as an asset if the entity expects to recover them. Costs that would be incurred whether or not the contract is obtained, such as legal fees for drafting a bid, are expensed as incurred. As a practical expedient, an entity may expense incremental costs of obtaining a contract immediately if the amortization period would be **one year or less**.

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

</MultipleChoice>

### Impairment of Capitalized Contract Costs {/* #impairment-of-capitalized-contract-costs */}

Under ASC 340-40, capitalized costs to obtain or fulfill a contract are impaired when their carrying amount exceeds the net cash flows the entity still expects to earn from the related goods or services:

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

The answer can cut a company's revenue by more than half. When Groupon filed to go public in June 2011, it [reported](https://www.sec.gov/Archives/edgar/data/0001490281/000104746911005613/a2203913zs-1.htm) revenue of about \$713 million for 2010, everything customers had paid for its coupons. In September, it [restated](https://www.sec.gov/Archives/edgar/data/1490281/000104746911008207/a2205238zs-1a.htm) that to about \$313 million, only the part it kept, "because we are acting as an agent of the merchant in the transaction." The restaurants and shops provided the meals and services, and Groupon only arranged the sales. ASC 606 came later, but the question was the same.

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

</MultipleChoice>

### Bill-and-Hold Arrangements {/* #bill-and-hold-arrangements */}

<Picture name="tagged-bikes" />

In a **bill-and-hold** arrangement, the entity bills the customer but keeps physical possession of the goods. Revenue may be recognized before delivery only if **all** of the following criteria are met:

1. There is a **substantive reason** for the arrangement (for example, the customer lacks warehouse space)
2. The product has been **separately identified** as belonging to the customer
3. The product is currently **ready for transfer** to the customer
4. The entity **cannot** use the product or direct it to another customer

Grizzly Inc. manufactures specialized equipment for Bear Co. The equipment is complete and Bear Co. has been billed \$200,000, but Bear Co.'s facility is not yet ready to receive it. Grizzly holds the equipment in its warehouse. If all four criteria are met, Grizzly recognizes revenue at the billing date.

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

</MultipleChoice>

### Consignment Arrangements {/* #consignment-arrangements */}

In a **consignment**, an entity (the consignor) delivers a product to a dealer (the consignee) to hold until a third-party customer buys it. The consignor keeps control until the ultimate sale, so delivery to the consignee is not a sale. The consignor recognizes revenue when the consignee sells to the end customer (or when a defined holding period expires). Indicators of a consignment are that the consignor controls the product until a specified event, can require its return or transfer it to another dealer, and the consignee has no unconditional obligation to pay for it.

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

</MultipleChoice>

### Warranties {/* #warranties */}

<Picture name="warranty-fix" />

An **assurance-type warranty** (assuring the product works as agreed) is not a separate performance obligation; its expected cost is accrued as a liability at the point of sale. A **service-type warranty** (sold separately, or providing a service beyond assurance) is a separate performance obligation, so part of the transaction price is allocated to it and recognized over the coverage period. A warranty is more likely to be a service-type warranty if it is **not** required by law, its coverage period is **long**, or it promises **specified tasks** beyond fixing defects. If a warranty includes both an assurance component and a service component and the entity cannot reasonably account for them separately, ASC 606 requires accounting for **both together as a single performance obligation**. The journal entries for both kinds are shown in [Commitments and Warranties](../liabilities/commitments-and-warranties.md#warranties).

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

A **gift card** is a prepayment for future goods or services, so the cash received is a contract liability. Some cards are never redeemed, and the unredeemed amount is called **breakage**. If the entity expects to be entitled to breakage, it recognizes the expected breakage as revenue in proportion to the pattern of redemptions. If it does not, it recognizes breakage only when the chance of redemption becomes remote. Amounts the entity must remit to a state under unclaimed property laws are a liability, never revenue.

Cub Entertainment sells \$10,000 of gift cards and expects \$1,000 (10%) never to be redeemed. During the year, customers redeem \$4,500 of cards, half of the \$9,000 Cub expects to be redeemed, so Cub also recognizes half of the expected breakage (\$500):

```journal
Dr. Contract liability[l]       5,000
    Cr. Revenue[r]                     5,000
```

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

</MultipleChoice>

### Nonrefundable Upfront Fees {/* #nonrefundable-upfront-fees */}

<Picture name="gym-desk" />

Many contracts start with a fee the customer pays once and cannot get back: a health club's joining fee, an activation fee for a phone plan, or a setup fee for a service. The fee is often tied to work the company does at the start, such as enrolling the member or setting up an account. That work usually transfers nothing to the customer, so it is not a performance obligation, and the fee cannot be recognized when the work is done.

Instead, a nonrefundable upfront fee is treated as an **advance payment for the future goods or services** in the contract, and it is recognized as those goods or services are provided. If the customer can renew without paying the fee again, and that option is a material right, the period extends over the expected renewals; if each renewal requires a new fee, the period is the contract term. The costs of the setup work are expensed, or capitalized when they meet the criteria for costs to fulfill a contract.

<Picture name="load-client" />

Polar Co. sells a one-year payroll processing service for \$100 a month plus a nonrefundable setup fee of \$600. A customer that renews pays the setup fee again. Polar recognizes the \$600 over the 12 months of service, \$50 a month, so each month's revenue is \$150. Recognizing the \$600 when the account is set up would report revenue before Polar has delivered any payroll service.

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

</MultipleChoice>

---

## Presentation and Disclosure {/* #presentation-and-disclosure */}

Revenue may be presented as a single line item on the income statement. Entities must also disclose revenue **disaggregated** into categories that show how economic factors affect the nature, amount, timing, and uncertainty of revenue and cash flows, such as type of good or service, geography, market or customer type, contract type, and timing of transfer (point in time vs. over time). Nonpublic entities may elect to disclose, at a minimum, revenue disaggregated by timing of transfer, plus qualitative information.

### Contract Balances on the Balance Sheet and in the Notes {/* #contract-balances-on-the-balance-sheet-and-in-the-notes */}

Each contract has one net balance, and its receivables stay apart from it, as [Contract Balances on Long-Term Contracts](#contract-balances-on-long-term-contracts) explains. A company with many contracts adds up its contract assets, adds up its contract liabilities, and reports both totals.

<RealExample logos="lockheed-martin" title="Two large totals, kept apart">

Lockheed Martin works on many long contracts at once, so its balance sheet has all three balances. At the end of 2025, it reported \$3.9 billion of receivables, \$13.0 billion of contract assets, and \$11.4 billion of contract liabilities ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/936468/000162828026004195/R55.htm)). The contract assets come from contracts where the work is ahead of the bills, and the contract liabilities from contracts where the customer's money is ahead of the work. Netting the totals would leave \$1.6 billion and hide both.

</RealExample>

<Picture name="invoice" />

**The names may differ.** A company does not have to use the words "contract asset" and "contract liability". Many call a contract liability deferred revenue, and a contractor may write "revenue in excess of billings" and "billings in excess of revenue". But if a contract asset goes by another name, the statements must give readers enough information to tell it from a receivable, because it carries a risk that a receivable does not: the company still has something to do, or something still has to happen, before the money is due.

**Both assets can go bad.** Receivables and contract assets are both tested for expected credit losses under ASC 326, as [Cash and Receivables](../assets/cash-and-receivables.md#the-allowance-for-credit-losses-cecl) explains, and the credit losses on contracts with customers are disclosed. Under **ASU 2025-05**, current contract assets arising under ASC 606 also qualify for the CECL practical expedient alongside current trade receivables (see [Trade Receivables](/textbook/far/assets/cash-and-receivables#trade-receivables)). A contract liability needs no such test, because the customer is not the one who owes.

**What the notes say.** The company gives the opening and closing balances of receivables, contract assets, and contract liabilities, unless the statements already show them. A public business entity also discloses how much of the year's revenue was in the opening contract liability, explains how the timing of its work compares with the timing of its payments, and explains the significant changes in the balances, such as a cumulative catch-up from a new cost estimate. [Notes to Financial Statements](../financial-statement-presentation/notes-to-financial-statements.md#revenue-from-contracts-with-customers) works through an example.

<RealExample logos="t-mobile" title="A phone deal that comes with a condition">

<Picture name="phone-ribbon" />

T-Mobile's [notes for 2025](https://www.sec.gov/Archives/edgar/data/1283699/000128369926000010/R21.htm) show why the difference matters. When a customer gets a phone with credits on the monthly bills to come, T-Mobile records revenue for the phone at once, but the credits come over time and are "contingent on the customer maintaining a service contract." Part of that revenue therefore depends on more than time, so it is a contract asset, \$1,307 million at the end of 2025, and not a receivable. The balance sheet has no line by that name: \$920 million of it is inside other current assets. Prepaid customers, who pay for service that is still to come, are the other way around. T-Mobile records a contract liability when it collects money, or has an unconditional right to it, "in advance of delivery of goods or services." It had \$1,653 million of contract liabilities at the end of 2025, most of them inside deferred revenue on its balance sheet. The year before, it had \$1,219 million, and \$1,173 million of that became revenue during 2025.

</RealExample>

<MultipleChoice id="MCQ-FAR-01610">

At December 31, Year 1, Panda Industries has the following balances from its contracts with customers:

| | Amount |
|---|---:|
| Accounts receivable | \$400,000 |
| Contract assets | 250,000 |
| Contract liabilities | 150,000 |

Panda expects credit losses of 2% on each balance that is subject to expected credit losses. What total allowance for credit losses should Panda report for these balances?

- \$8,000
  > This covers only the receivables. Contract assets are also amounts that customers may fail to pay, so they are tested for expected credit losses too.
- \$10,000
  > This subtracts the contract liabilities before applying the 2%. They come from other contracts and do not reduce what these customers owe Panda.
- [o] \$13,000
  > Receivables and contract assets are both tested for expected credit losses: 2% × (\$400,000 + \$250,000).
- \$16,000
  > This applies the 2% to all three balances. A contract liability is something Panda owes, so there is no customer who could fail to pay it.

The guidance on expected credit losses covers receivables and contract assets alike, because in both cases Panda has performed and a customer may not pay. A contract asset carries one more risk than a receivable, that the condition for payment is not met, but it carries the same credit risk. Contract liabilities are obligations to customers, so they have no credit losses. The allowance is 2% × \$650,000 = \$13,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01611">

Polar Co. has many long-term construction contracts. In its balance sheet, it reports its total contract assets on a line called "revenue in excess of billings". Which of the following describes this presentation under U.S. GAAP?

- It is not allowed, because the line must be titled "contract assets"
  > Companies do not have to use the terms "contract asset" and "contract liability". Other descriptions are allowed if they do not hide the difference from receivables.
- It is allowed only if the amount is combined with accounts receivable
  > Combining the two would hide what the rules protect. Readers must be able to tell a conditional right from an unconditional one.
- It is allowed only if the amount is net of all contract liabilities
  > Netting is done within a single contract. Contract assets on some contracts are not offset against contract liabilities on others.
- [o] It is allowed if readers can tell the amount from the receivables
  > A company may use another name for a contract asset, as long as it gives enough information to distinguish it from receivables.

A company may choose its own names for contract assets and contract liabilities, and contractors often use names built on billings. The condition is that readers get enough information to tell a contract asset from a receivable. The difference matters because a receivable waits only for time, while a contract asset also depends on something else, such as more work by the company. The totals of contract assets and contract liabilities are still reported separately.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Step 1: Identify the contract | Five criteria required (approval, identifiable rights, payment terms, commercial substance, probable collection); otherwise, cash received is a liability |
| Contract modifications | Separate contract if distinct goods/services at SSP; otherwise prospective if remaining items are distinct, or cumulative catch-up if not distinct |
| Step 2: Performance obligations | Promise to transfer a distinct good or service; shipping after control transfers can be elected as a fulfillment activity, accruing estimated shipping cost when revenue is recognized |
| Step 3: Transaction price | Estimate variable consideration (expected value or most likely amount) subject to the constraint (probable no significant reversal); adjust for significant financing unless an exception applies (1-year expedient, customer controls timing, substantial variable consideration, or non-financing purpose like retainage) |
| Step 4: Allocate transaction price | Allocate by relative standalone selling prices; changes in transaction price use inception SSPs, recognizing shares for satisfied obligations immediately |
| Step 5: Over-time vs. point-in-time | Over time if any of 3 criteria is met (simultaneous consumption, customer controls asset as created/enhanced, or no alternative use plus enforceable right to payment); otherwise point in time when control transfers |
| Loss contracts (ASC 605-35) | For construction-type and production-type contracts, recognize the **entire expected loss immediately** regardless of percentage complete |
| Contract assets, receivables, and liabilities | Unconditional right (only time) = receivable; conditional right = contract asset (current ASC 606 contract assets qualify for the ASU 2025-05 CECL expedient); advance payment/amount due = contract liability; net per contract (CIP vs. Billings on Construction), never across contracts |
| Contract costs (ASC 340-40) | Capitalize recoverable incremental costs to obtain (1-year practical expedient applies **only** to costs to obtain, never to costs to fulfill) and qualifying fulfillment costs; impair when carrying amount exceeds remaining expected consideration minus remaining direct costs (no reversals) |
| Principal vs. agent | Principal controls good/service before transfer (gross revenue); agent arranges for another party (net fee/commission) |
| Special arrangements | Repurchase forwards/calls = lease or financing; bill-and-hold requires all 4 criteria; consignor recognizes revenue on end-customer sale; inseparable assurance/service warranties = one performance obligation; right of return records refund liability and recovery asset; functional IP = point in time, symbolic IP = over time, minimum guaranteed royalties = fixed consideration, renewals no earlier than renewal period start; nonrefundable upfront fees recognized over service period |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00537">

Polar Co. agreed to build an office building for \$1,000,000 at estimated total costs of \$800,000. It uses the cost-to-cost method and incurred \$400,000 of costs in Year 1. On January 2, Year 2, the parties added a parking level, which is not distinct from the building, raising the price by \$300,000 and estimated total costs by \$200,000. In Year 2, Polar incurred \$350,000 of costs and billed \$600,000. What amount of revenue should Polar recognize for Year 2?

- \$437,500
  > This ignores the modification and measures progress against the original price and cost estimate (\$750,000 ÷ \$800,000 × \$1,000,000, less \$500,000). The added price and costs become part of the contract on January 2.
- \$466,667
  > This accounts for the modification prospectively, spreading the \$800,000 of remaining consideration over the \$600,000 of remaining costs. The prospective method applies only when the remaining goods or services are distinct; here they are not.
- [o] \$475,000
  > The modification is part of the existing contract, so progress is measured against the new totals: \$750,000 ÷ \$1,000,000 = 75% of \$1,300,000 is \$975,000, less the \$500,000 recognized in Year 1.
- \$975,000
  > This is cumulative revenue through Year 2. Year 2 revenue is the cumulative amount less the \$500,000 recognized in Year 1.

In Year 1, progress was 50% (\$400,000 ÷ \$800,000), so Polar recognized \$500,000. The parking level is not distinct from the work already done, so the modification is accounted for as part of the existing contract with a cumulative catch-up: the price becomes \$1,300,000 and total estimated costs \$1,000,000. At the end of Year 2, costs to date are \$750,000, so progress is 75%, cumulative revenue is \$975,000, and Year 2 revenue is \$975,000 - \$500,000 = \$475,000. The billings affect only the contract asset or contract liability.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00538">

On December 30, Year 1, Kodiak Corp. shipped goods FOB shipping point for \$50,000, including delivery to the customer's warehouse, where they arrived on January 3, Year 2. The standalone selling prices are \$48,000 for the goods and \$2,000 for the delivery, which cost \$1,500. Kodiak elects to account for shipping and handling after the customer obtains control as a fulfillment cost. What amount of revenue should Kodiak recognize from this sale for Year 1?

- \$0
  > This waits for the goods to arrive, as if they were shipped FOB destination. Under FOB shipping point, the customer obtains control when the goods are shipped.
- \$48,000
  > This treats the delivery as a separate performance obligation, satisfied in Year 2. Kodiak elected to treat delivery after control transfers as a cost of fulfilling its promise to transfer the goods, so it is not a separate obligation.
- \$48,500
  > This subtracts the delivery cost from revenue. The \$1,500 is a fulfillment cost, accrued as an expense; it does not reduce the transaction price.
- [o] \$50,000
  > Control passed at shipment, and because of the election the delivery is not a separate performance obligation, so the whole \$50,000 is revenue on December 30.

Under FOB shipping point, the customer obtains control of the goods when Kodiak ships them. Delivery after that point would normally be a separate service, but Kodiak has elected to treat it as an activity to fulfill its promise to transfer the goods. So the entire \$50,000 is revenue on December 30, Year 1, and because the delivery has not yet occurred, Kodiak accrues its \$1,500 cost in Year 1 as well.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00539">

On January 1, Year 1, Panda Industries transferred control of a machine to each of two customers. Customer X will pay \$90,000 on December 31, Year 1. Customer Y will pay \$605,000 on December 31, Year 2, under a contract with a significant financing component. The present value of \$1 at the appropriate rate, 10%, is 0.909091 for one period and 0.826446 for two periods. What amount of revenue from the machines should Panda recognize for Year 1?

- \$581,818
  > This also discounts customer X's payment, which is due one year after delivery. When payment and transfer are one year or less apart, the practical expedient lets Panda skip the adjustment.
- [o] \$590,000
  > Customer X's \$90,000 needs no adjustment because it is due within one year, and customer Y's machine is recognized at the \$500,000 present value of its \$605,000 payment.
- \$640,000
  > This adds Year 1 interest income on customer Y's receivable (10% × \$500,000). That interest is reported separately as interest income, not as revenue from the sale of the machines.
- \$695,000
  > This ignores customer Y's financing component. Panda is lending to customer Y for two years, so revenue is the cash selling price and the rest is interest.

Customer X pays one year after delivery, so under the practical expedient Panda does not adjust the \$90,000 for the time value of money. Customer Y pays two years after delivery, and the contract has a significant financing component, so the transaction price is the present value of the payment: \$605,000 × 0.826446 = \$500,000 (rounded). Revenue for Year 1 is \$90,000 + \$500,000 = \$590,000. Panda also reports \$50,000 of interest income on customer Y's receivable in Year 1 and \$55,000 in Year 2.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00540">

Grizzly Inc. builds machines in its own plant under four contracts signed in Year 1. In none of them does the customer control a machine while it is being built or receive any benefit before delivery. For which of the following contracts should Grizzly recognize revenue over time?

- A standard machine for which the customer has paid a 30% deposit
  > A standard machine has an alternative use: Grizzly could sell it to another customer. A deposit does not change that, so revenue is recognized when control transfers.
- A standard machine that the customer will pick up at Grizzly's plant
  > Where the customer takes delivery does not make revenue recognized over time. A standard machine has an alternative use, so revenue is recognized at the point control transfers.
- A custom machine with no other use, paid for only on delivery
  > A custom machine with no alternative use meets the third criterion only if Grizzly also has an enforceable right to payment for work completed to date. Payment only on delivery gives it none.
- [o] A custom machine with no other use and a right to payment to date
  > The machine has no alternative use to Grizzly, and Grizzly can enforce payment for the work it has done so far, which together meet the third over-time criterion.

A performance obligation is satisfied over time if the customer consumes the benefits as the entity performs, the customer controls the asset as it is built, or the asset has no alternative use to the entity and the entity has an enforceable right to payment for performance to date. The first two criteria are not met for any of these contracts. Only the custom machine with a right to payment for work done meets the third, so it is recognized over time; the other three machines are recognized at the point in time when the customer obtains control.

</MultipleChoice>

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

</MultipleChoice>
