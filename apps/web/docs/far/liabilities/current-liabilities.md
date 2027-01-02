---
uid: far-current-liabilities
description: "Current liabilities: accounts payable, accrued liabilities, unearned revenue, and compensated absences. Free FAR chapter with practice questions."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Current Liabilities

<Picture name="bills" />

At the end of every period a business owes someone something: suppliers, employees, tax authorities, lenders. This chapter is about recognizing and measuring those obligations. FAR tests it with classifications, calculations, and journal entries: you will classify obligations as current or non-current, record payables under the gross and net methods, reconcile the payables subledger to the general ledger, and accrue interest, wages, bonuses, taxes, payroll, vacation pay, and self-insured claims. The chapter ends with two larger accruals, exit or disposal costs and asset retirement obligations. The harder cases, where it is not yet clear whether an obligation exists at all, such as a lawsuit, a guarantee, or a warranty, are covered in [Contingencies](./contingencies.md) and [Commitments and Warranties](./commitments-and-warranties.md).

## Payables and Accrued Liabilities {/* #payables-and-accrued-liabilities */}

### Liabilities Defined {/* #liabilities-defined */}

A **liability** is a present obligation of an entity to transfer an economic benefit. This is the definition in the Financial Accounting Standards Board's (FASB's) updated conceptual framework, issued in 2021. It has two parts:

1. A **present obligation** exists at the balance sheet date. It was created by a past transaction or event, and the entity has little or no discretion to avoid it.
2. Settling the obligation requires the entity to **transfer or provide an economic benefit** to others, such as cash, goods, or services.

Older materials use the prior conceptual framework definition, "probable future sacrifices of economic benefits." The current definition drops the word "probable": uncertainty about the outflow affects whether a liability is recognized and how it is measured, not whether one exists. In practice the test is the same under either definition. If there is no present obligation created by a past event, there is no liability. That one idea explains several rules later in this chapter, such as why self-insurance and an approved exit plan do not create liabilities by themselves.

<MultipleChoice id="MCQ-FAR-00313">

Which of the following should Polar Co. report as a liability in its December 31, Year 1, balance sheet?

- A plan, approved by the board in December, to close a plant in Year 2
  > A plan is only an intention. Until Polar incurs the costs, for example by communicating benefits to employees or terminating contracts, no past event has created an obligation.
- Overhaul costs Polar expects to incur on its delivery trucks in Year 2
  > Polar could avoid the overhauls by selling or idling the trucks, so nothing obligates it at year-end. The costs are recognized when the work is done.
- A manager's Year 2 salary under a two-year employment contract signed in Year 1
  > The salary is owed only as the manager works. At year-end Polar has received no services for Year 2, so the contract creates no liability yet.
- [o] Cash received in December for scooters to be delivered in January
  > Polar has been paid and must now deliver the scooters or refund the cash. That present obligation, created by the December sale, is a liability: unearned revenue.

A liability is a present obligation to transfer an economic benefit, created by a past event, that the entity has little or no discretion to avoid. Collecting cash in advance creates such an obligation, because Polar owes the customer scooters. A plan, expected future costs, and a contract under which neither party has yet performed involve no past event that obligates Polar at year-end.

</MultipleChoice>

#### Customer Advances and Refundable Deposits {/* #customer-advances-and-refundable-deposits */}

<Picture name="register" />

Cash received before a company performs is a liability, not revenue. A publisher that sells a three-year subscription, a theme park that sells annual passes, and a contractor that takes an advance all owe their customers goods or services, or the money back. The advance is reported as **unearned revenue** (a contract liability under revenue recognition rules) and moves to revenue as the company performs. Like any liability, it is current to the extent the company expects to settle it, here by performing, within one year or the operating cycle, whichever is longer, and noncurrent for the rest.

A **refundable deposit** is different, because the company expects to give the money back rather than earn it. A beverage distributor that charges a deposit on kegs, or a utility that collects a security deposit from new customers, holds cash it must return. The deposit is a liability from the day it is received until it is refunded or forfeited. A forfeited deposit, such as one on a keg the customer never returns, is no longer owed: it comes out of the liability, and the distributor accounts for it as the price of the keg the customer kept.

On September 1, Year 1, Cub Entertainment sells 1,000 two-year passes for \$480 each, covering September 1, Year 1, through August 31, Year 3. The \$480,000 is earned at \$20,000 a month. At December 31, Year 1, Cub has earned \$80,000 for four months. Of the \$400,000 still unearned, \$240,000 covers the next 12 months and is current, and \$160,000 covers the last eight months and is noncurrent.

```drawing
id: FIG-FAR-00141
# After four months, Cub has earned $80,000 and owes $400,000
text: A timeline of the 24 months of the passes, from September 1, Year 1, to August 31, Year 3. The 4 months before December 31, Year 1, are $80,000 that Cub has earned. The next 12 months are $240,000, a current liability. The last 8 months are $160,000, a noncurrent liability.
slide: far/2.1/assets/4
timeline 0..24 pad=0
- year gray 0..4 Year 1
- year gray 4..16 Year 2
- year gray 16..24 Year 3
- 3.98 w=420 December 31, Year 1 ;; The balance sheet date
- 15.98 w=420 December 31, Year 2 ;; One year later
- span gray 0..4 $80,000
- span green 4..16 Current: $240,000
- span gray 16..24 Noncurrent: $160,000
```

<MultipleChoice id="MCQ-FAR-00314">

On January 1, Year 1, Polar Co. sold 2,000 three-year subscriptions to its trade journal for \$360 each, covering Year 1 through Year 3. Polar delivers an issue every month, and its operating cycle is shorter than one year. What amounts should Polar report as current and noncurrent unearned subscription revenue, respectively, in its December 31, Year 1, balance sheet?

- \$0; \$0
  > This recognizes all \$720,000 as revenue when the cash is collected. Polar earns it only as it delivers the issues, over three years.
- \$0; \$480,000
  > This classifies all of the unearned revenue as noncurrent because the subscriptions run three years. The part Polar will earn in Year 2 is settled within one year, so it is current.
- [o] \$240,000; \$240,000
  > Polar earned \$240,000 in Year 1. Of the \$480,000 still unearned, the Year 2 issues are current and the Year 3 issues are noncurrent.
- \$480,000; \$0
  > This treats all unearned revenue as current. The \$240,000 for Year 3 issues will not be earned within one year, so it is noncurrent.

The subscriptions bring in 2,000 × \$360 = \$720,000, earned at \$240,000 a year. At December 31, Year 1, Polar has earned \$240,000, and \$480,000 is unearned. A liability is current to the extent it will be settled within one year (the operating cycle is shorter), so the \$240,000 for Year 2 issues is current and the \$240,000 for Year 3 issues is noncurrent.

```drawing
id: FIG-FAR-01088
# One year is earned, one is current, and one is later
text: A bar. The $720,000 from subscribers: $240,000 (Year 1: earned), $240,000 (Year 2: current) and $240,000 (Year 3: noncurrent).
stack max=720000 The $720,000 from subscribers
- gray 240000 $240,000 ;; Year 1: earned
- green 240000 $240,000 ;; Year 2: current
- dark 240000 $240,000 ;; Year 3: noncurrent
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00315">

Kodiak Corp. charges customers a refundable deposit of \$30 a keg, which they forfeit, as the price of the keg, if they do not return it within a year. Customer deposits payable were \$120,000 at January 1, Year 1. During Year 1, Kodiak received deposits of \$450,000, refunded \$400,000, and recorded \$25,000 as forfeited. What amount should Kodiak report as customer deposits payable in its December 31, Year 1, balance sheet?

- \$25,000
  > This uses only the Year 1 activity and leaves out the \$120,000 of deposits held at the start of the year, which are still owed unless refunded or forfeited.
- [o] \$145,000
  > The beginning balance plus deposits received, less deposits refunded and deposits forfeited: \$120,000 + \$450,000 - \$400,000 - \$25,000.
- \$170,000
  > This leaves the forfeited deposits in the liability. Once a customer forfeits a deposit, Kodiak no longer owes it.
- \$545,000
  > This treats the refunds as an expense instead of a reduction of the liability. Returning a deposit settles what Kodiak owed the customer.

Deposits are a liability from the day they are received until they are refunded or forfeited, so the account rolls forward like any liability: \$120,000 + \$450,000 - \$400,000 - \$25,000 = \$145,000. The \$25,000 of forfeited deposits leaves the liability and is accounted for as the price of the kegs that customers kept.

```drawing
id: FIG-FAR-01089
# Deposits leave the account in two ways
text: A running total: January 1, $120,000; received, plus $450,000; refunded, minus $400,000; forfeited, minus $25,000; still owed, $145,000.
bridge h=360 $
- (start) January 1 | 120000
- Received | +450000
- Refunded | -400000
- Forfeited | -25000
- (total) Still owed | 145000
[phone]
table | Amount
- January 1 | $120,000
- Received | 450,000
- Refunded | (400,000)
- Forfeited | (25,000)
- (total) Still owed | $145,000
```

</MultipleChoice>

---

### Current vs. Non-Current Classification {/* #current-vs-non-current-classification */}

<Picture name="calendar" />

A liability is **current** if the entity expects to settle it within **one year** of the balance sheet date or within the **operating cycle**, whichever is longer. Accounts payable, accrued wages, and the current portion of long-term debt are current. Bonds payable, long-term notes, and lease obligations are non-current, except for the portion due within the next year.

Two classification rules come up often. The first lets a short-term obligation be classified as non-current when it will be **refinanced**. The company must intend to refinance on a long-term basis and show the **ability** to do so before the statements are issued (or available to be issued), either by actually refinancing or by entering into a qualifying financing agreement. The second rule works in the other direction: a debt covenant violation that makes long-term debt callable moves the debt into current liabilities. That rule and its exceptions are covered with debt covenants in [Long-Term Liabilities and Bonds](./long-term-liabilities-and-bonds.md).

A **demand note**, which the lender can call at any time, is always current. It makes no difference that the lender says it does not expect to call the note this year, because the borrower could not refuse if it did.

<Picture name="note-swap" />

Two details of the refinancing rule are tested often. First, the amount excluded from current liabilities cannot exceed the amount actually refinanced: the proceeds of the new long-term debt or equity, or the amount available under the financing agreement. Any excess stays current. Second, the refinancing must replace the short-term obligation. If the company pays the obligation with current assets and only afterward borrows long-term to rebuild its cash, the obligation stays current, because it was settled with current assets.

Polar Co. owes a \$500,000 note due February 15, Year 3, and issues its Year 2 statements on March 10, Year 3. On February 1, Year 3, it issues \$400,000 of five-year notes to refinance the note and pays the remaining \$100,000 from its own cash. At December 31, Year 2, Polar reports \$400,000 of the note as noncurrent and \$100,000 as current. Had Polar instead paid the whole note from cash on February 15 and issued the five-year notes on February 20, all \$500,000 would be current.

```drawing
id: FIG-FAR-00142
# The order of the two steps decides it
text: Two bars of Polar Co.'s $500,000 note at December 31, Year 2. If Polar issues $400,000 of long-term notes and then pays the old note, $400,000 is noncurrent and $100,000 is current. If it pays the whole note from cash and borrows afterward, all $500,000 is current.
slide: far/2.1/refi/3
stack max=500000 Polar borrows $400,000 first, and then pays the note
- gray 400000 $400,000 ;; Noncurrent
- green 100000 $100,000 ;; Current
stack max=500000 Polar pays the note from cash, and then borrows
- green 500000 $500,000 ;; Current
```

<MultipleChoice id="MCQ-FAR-00316">

Bear Co.'s liabilities at December 31, Year 2, included the following:

| Liability | Amount |
|---|---:|
| Accounts payable | \$120,000 |
| Note payable to a bank, due March 1, Year 3 | 300,000 |
| Commercial paper, due February 15, Year 3 | 100,000 |
| Term loan, payable in four annual installments of \$50,000 beginning June 30, Year 3 | 200,000 |

On January 20, Year 3, Bear issued \$250,000 of 10-year bonds and used the proceeds, with other cash, to repay the bank note at maturity. It repaid the commercial paper from operating cash on February 15 and, on February 20, borrowed \$100,000 under a five-year loan to replenish its cash. What amount should Bear report as total current liabilities in its December 31, Year 2, balance sheet, issued on February 28, Year 3?

- \$220,000
  > This also excludes the commercial paper. Bear repaid it with current assets before obtaining the five-year loan, so it was not refinanced on a long-term basis and stays current.
- \$270,000
  > This excludes the entire \$300,000 bank note. Only the \$250,000 refinanced with the bonds is excluded; the other \$50,000 is paid with current assets.
- [o] \$320,000
  > Accounts payable (\$120,000), the \$50,000 of the bank note not refinanced, the commercial paper (\$100,000), and the \$50,000 term loan installment due in Year 3.
- \$570,000
  > This makes no exclusion for the refinancing. Issuing long-term bonds after year-end but before the statements are issued demonstrates the ability to refinance, so the \$250,000 refinanced is noncurrent.

Current liabilities are \$120,000 + \$50,000 + \$100,000 + \$50,000 = \$320,000. The bank note is split: \$250,000 noncurrent (refinanced by the bonds) and \$50,000 current. The commercial paper is current because current assets paid it before any long-term borrowing, and only the next year's \$50,000 installment of the term loan is current.

```drawing
id: FIG-FAR-01090
# What pays each debt decides where it goes
text: Bars to compare. Bank note: $250,000 (paid with the bonds: noncurrent) and $50,000 (with cash: current). Commercial paper: $100,000 (paid with cash: current). Term loan: $50,000 (Year 3: current) and $150,000 (later years: noncurrent). Accounts payable of $120,000 bring current liabilities to $320,000.
stack max=300000 Bank note
- gray 250000 $250,000 ;; Paid with the bonds: noncurrent
- green 50000 $50,000 ;; With cash: current
stack max=300000 Commercial paper
- green 100000 $100,000 ;; Paid with cash: current
stack max=300000 Term loan
- green 50000 $50,000 ;; Year 3: current
- gray 150000 $150,000 ;; Later years: noncurrent
small Accounts payable of $120,000 bring current liabilities to $320,000.
```

</MultipleChoice>

#### Refinancing Under a Financing Agreement {/* #refinancing-under-a-financing-agreement */}

<Picture name="contract" />

A company that has not refinanced by the time it issues its statements can still show the ability to refinance with a financing agreement, but only with one the lender cannot easily walk away from. Under U.S. GAAP, the agreement must clearly permit refinancing on a long-term basis on terms that are readily determinable, and three conditions must hold:

1. The agreement does not expire within one year of the balance sheet date (or the operating cycle, if longer), and during that period the lender cannot cancel it or call the borrowings under it, except for a violation of a provision whose compliance is objectively determinable or measurable, such as a minimum current ratio. A clause that lets the lender cancel on its own judgment, such as a material adverse change it alone decides has occurred, disqualifies the agreement.
2. No provision of the agreement was violated at the balance sheet date or afterward, before the statements are issued, unless the lender has waived the violation.
3. The lender is expected to be financially capable of honoring the agreement.

<Picture name="banker" />

When the amount the company can borrow fluctuates, such as a percentage of its inventory or receivables, the amount excluded from current liabilities is limited to a reasonable estimate of the minimum amount expected to be available at any date from the obligation's maturity to the end of the fiscal year. If no reasonable estimate can be made, the whole obligation stays current.

Panda Industries owes a \$400,000 note due March 1, Year 3. Before issuing its Year 2 statements, it signs a qualifying three-year agreement to borrow up to 80% of its receivables, which it expects to range from \$300,000 to \$450,000 between March 1 and December 31, Year 3. The minimum available is 80% × \$300,000 = \$240,000, so Panda reports \$240,000 of the note as noncurrent and \$160,000 as current.

<MultipleChoice id="MCQ-FAR-00317">

On February 10, Year 3, before issuing its Year 2 financial statements, Grizzly Inc. signed a three-year agreement that meets all of the conditions for refinancing its \$600,000 note, due April 1, Year 3, on a long-term basis. It may borrow up to 75% of its inventory, which was \$720,000 at December 31, Year 2, and is expected to range from \$600,000 to \$900,000 between April 1 and December 31, Year 3. What amount of the note should Grizzly exclude from current liabilities in its December 31, Year 2, balance sheet?

- \$0
  > This excludes nothing because Grizzly has not yet borrowed. A qualifying financing agreement signed before the statements are issued also demonstrates the ability to refinance.
- [o] \$450,000
  > The exclusion is limited to the minimum amount expected to be available from the note's maturity to the end of the fiscal year: 75% × \$600,000.
- \$540,000
  > This uses the year-end inventory of \$720,000. The note is refinanced after it matures on April 1, so the limit is the least Grizzly expects to be able to borrow from then to year-end.
- \$600,000
  > This uses the highest expected inventory: 75% × \$900,000 = \$675,000, enough to cover the whole note. When the amount available fluctuates, the exclusion is limited to the minimum expected.

Grizzly's agreement qualifies, so the note can be excluded from current liabilities up to the amount Grizzly can count on borrowing. The amount available moves with inventory, so the limit is a reasonable estimate of the minimum available from April 1 to December 31, Year 3: 75% × \$600,000 = \$450,000. Grizzly reports \$450,000 of the note as noncurrent and the other \$150,000 as current.

```drawing
id: FIG-FAR-01091
# Grizzly can count only on the lowest amount
text: Bars to compare. Inventory at its lowest: $600,000: $450,000 (75% can be borrowed). The $600,000 note: $450,000 (noncurrent) and $150,000 (current).
stack max=600000 Inventory at its lowest: $600,000
- green 450000 $450,000 ;; 75% can be borrowed
- (hatch) 150000
stack max=600000 The $600,000 note
- green 450000 $450,000 ;; Noncurrent
- gray 150000 $150,000 ;; Current
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00318">

Bear Co. intends to refinance a \$400,000 note, due April 1, Year 3, on a long-term basis and has violated no loan provisions. Which of the following financing agreements, signed on February 1, Year 3, allows Bear to classify the note as noncurrent in its December 31, Year 2, balance sheet, issued on March 1, Year 3?

- A two-year agreement the lender may cancel whenever it judges that Bear's outlook has worsened
  > The lender can cancel on its own judgment, which is not objectively determinable or measurable. An agreement the lender can walk away from at will does not demonstrate the ability to refinance.
- A 10-month agreement the lender may cancel only if Bear misses an interest payment
  > The agreement expires on December 1, Year 3, within one year of the balance sheet date. A qualifying agreement must not expire within one year (or the operating cycle, if longer).
- A five-year agreement with a lender that is not expected to be able to fund the loan
  > The lender must be expected to be financially capable of honoring the agreement. Otherwise the agreement does not show that Bear can actually refinance.
- [o] A three-year agreement the lender may cancel only if Bear's current ratio is below 1.5
  > The agreement runs beyond one year from the balance sheet date, and the lender can cancel only for a breach that is objectively measurable, which Bear has not committed.

A financing agreement demonstrates the ability to refinance only if it does not expire within one year of the balance sheet date and cannot be canceled during that time except for a violation that is objectively determinable or measurable, no provision has been violated (or the violation has been waived), and the lender is expected to be financially capable of honoring it. Only the three-year agreement with a current ratio covenant meets all three conditions.

```drawing
id: FIG-FAR-01092
# Each agreement that fails has its own weak spot
text: Questions in order. Does it run past December 31, Year 3? If no: 10-month agreement. Can only a measurable breach end it? If no: Two-year agreement. Can the lender fund the loan? If no: Five-year agreement. At the end: The three-year agreement.
fork
- Does it run past December 31, Year 3? | No > 10-month agreement
- Can only a measurable breach end it? | No > Two-year agreement
- Can the lender fund the loan? | No > Five-year agreement
- (end) The three-year agreement
```

</MultipleChoice>

---

### Trade Accounts Payable {/* #trade-accounts-payable */}

Trade accounts payable arise from buying goods or services on credit. When a vendor offers cash discount terms such as 2/10, n/30 (2% off if paid within 10 days; otherwise the full amount is due in 30 days), the buyer can record the payable using the **gross method** or the **net method**.

<Tabs>
<TabItem value="gross" label="Gross Method" default>

Under the gross method, the payable is initially recorded at the **full invoice price**. The discount is recognized only if payment is made within the discount period.

Bear Co. purchases inventory for \$50,000 with terms 2/10, n/30:

**At purchase:**

```journal
Dr. Inventory[a] 50,000
    Cr. Accounts payable[l] 50,000
```

**If paid within 10 days (discount taken):**

```journal
Dr. Accounts payable[l] 50,000
    Cr. Cash[a] 49,000
    Cr. Inventory[a] 1,000
```

**If paid after 10 days (discount lapsed):**

```journal
Dr. Accounts payable[l] 50,000
    Cr. Cash[a] 50,000
```

Under a periodic inventory system, the purchase instead debits Purchases (an expense account) and taking the discount credits Purchase discounts (a contra-expense account) rather than reducing Inventory directly.

</TabItem>
<TabItem value="net" label="Net Method">

Under the net method, the payable is initially recorded at the **net amount** (invoice less discount). If the company misses the discount window, the extra cost is recorded as **purchase discounts lost**, a financing expense.

Bear Co. purchases inventory for \$50,000 with terms 2/10, n/30:

**At purchase (recorded net of 2% discount):**

```journal
Dr. Inventory[a] 49,000
    Cr. Accounts payable[l] 49,000
```

**If paid within 10 days:**

```journal
Dr. Accounts payable[l] 49,000
    Cr. Cash[a] 49,000
```

**If paid after 10 days (discount lost):**

```journal
Dr. Accounts payable[l] 49,000
Dr. Purchase discounts lost[x] 1,000
    Cr. Cash[a] 50,000
```

</TabItem>
</Tabs>

<Picture name="invoice" />

The net method is considered theoretically better because it records the purchase at its cash price and shows a missed discount for what it is, a cost of paying late. The gross method is more common in practice.

Some buyers pay their suppliers through a **supplier finance program** (sometimes called reverse factoring): a bank pays the supplier early, and the buyer pays the bank on the original due date. U.S. GAAP does not change how the buyer recognizes or presents the obligation. Instead, supplier finance program rules require disclosure of the program's key terms, the amount outstanding at period-end and where it appears on the balance sheet, and an annual rollforward of that amount.

<MultipleChoice id="MCQ-FAR-00319">

During Year 1, Bear Co. bought merchandise with a total invoice price of \$300,000 on terms 2/10, n/30. It paid invoices totaling \$200,000 within the discount period and the other \$100,000 after the discount period had ended. Bear uses the net method. What amounts should Bear record as the cost of the merchandise and as purchase discounts lost, respectively?

- [o] \$294,000; \$2,000
  > The net method records all purchases at 98% of invoice price. The \$2,000 discount missed on the \$100,000 of late payments is a separate financing expense.
- \$294,000; \$4,000
  > This computes discounts lost on the \$200,000 of invoices paid on time. Those discounts were taken; only the \$100,000 paid late lost its discount.
- \$296,000; \$0
  > This is the gross method's result: invoice price less the \$4,000 of discounts taken. Under the net method, the missed discount is not part of inventory cost.
- \$300,000; \$0
  > This ignores the discount terms and records the merchandise at invoice price. Under the net method, the purchase is recorded at its cash price.

Under the net method, purchases and payables are recorded net of the discount, \$300,000 × 98% = \$294,000, whatever Bear later pays. Paying \$100,000 of invoices late costs an extra \$2,000, which is debited to purchase discounts lost, a financing cost, rather than to inventory. The net method shows the missed discounts as what they are, a cost of paying late; the gross method buries them in the cost of the goods.

```drawing
id: FIG-FAR-01093
# Paying late costs the discount, not the merchandise
text: A table. Invoice price, Paid in time: $200,000; Paid late: $100,000. Recorded, at 98%, Paid in time: 196,000; Paid late: 98,000. Cash paid, Paid in time: 196,000; Paid late: 100,000. Discounts lost, Paid in time: $0; Paid late: $2,000. The merchandise is recorded at $294,000 in all.
table Invoices | Paid in time | Paid late
- Invoice price | $200,000 | $100,000
- Recorded, at 98% | 196,000 | 98,000
- Cash paid | 196,000 | 100,000
- (total) Discounts lost | $0 | __$2,000__
small The merchandise is recorded at $294,000 in all.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00320">

Bear Co. pays many of its suppliers through a supplier finance program. A bank pays each invoice Bear confirms early, at a discount the supplier bears, and Bear pays the bank the full invoice amount on the original due date, 60 days after purchase. Confirmed invoices of \$400,000 are unpaid at December 31, Year 1. Which of the following does U.S. GAAP require of Bear for this program?

- [o] Disclosing the program's key terms and the \$400,000 outstanding at year-end
  > The guidance on supplier finance programs only adds disclosures. The buyer discloses the program's key terms, the amount outstanding and where it is presented, and an annual rollforward of that amount.
- Reclassifying the \$400,000 from accounts payable to short-term bank borrowings
  > Supplier finance program rules do not change how the buyer presents the obligation. They add disclosures, including the balance sheet line where the amount appears.
- Recording the \$400,000 at the discounted amount the bank paid the suppliers
  > The discount is a cost the suppliers bear in exchange for early payment. Bear's obligation is the full invoice amount it will pay the bank.
- Removing the \$400,000 from accounts payable, since the bank has already paid the suppliers
  > Bear still owes the full \$400,000, now to the bank, on the original due dates. The bank's payment does not settle Bear's obligation.

A supplier finance program, sometimes called reverse factoring, changes whom Bear pays but not how much or when. U.S. GAAP leaves the recognition and presentation of the obligation alone. It requires disclosure of the program's key terms, the \$400,000 outstanding at year-end and the balance sheet line where it appears, and a rollforward of the amount during the year.

```drawing
id: FIG-FAR-01094
# The bank pays early, and Bear's own bill does not change
text: A timeline. The purchase: Bear owes $400,000. Soon after: The bank pays the supplier, less a discount. Day 60: Bear pays the bank the full $400,000.
timeline 0..60 pad=130
- 0 w=420 The purchase ;; Bear owes $400,000
- 22 w=480 Soon after ;; The bank pays the supplier, // less a discount
- 60 w=440 Day 60 ;; Bear pays the bank // the full __$400,000__
```

</MultipleChoice>

---

### Reconciling Payables to the General Ledger {/* #reconciling-payables-to-the-general-ledger */}

The accounts payable subledger lists what the company owes each vendor, and its total should equal the accounts payable control account in the general ledger. When the two differ, trace each difference to its source and correct the record that is wrong. Common causes are invoices or vendor credit memos posted to one record but not the other, invoices posted twice, and payments recorded in the wrong period.

Grizzly Inc.'s subledger totals \$412,000, but the ledger shows \$420,000. Two items explain the \$8,000 difference: a \$5,000 credit memo for inventory returned to a vendor was entered in the subledger but never posted to the ledger, and a \$3,000 utility invoice was posted to the ledger twice. Both errors are in the ledger, so Grizzly corrects the ledger:

```journal
Dec 31
Dr. Accounts payable[l] 8,000
    Cr. Inventory[a] 5,000
    Cr. Utilities expense[x] 3,000
```

Had the subledger been wrong instead, Grizzly would correct the subledger and leave the ledger alone.

<Picture name="magnifier" />

Agreement between the two records does not prove that payables are complete, because an invoice that has not arrived is in neither one. At year-end, look for **unrecorded liabilities**: goods received before year-end (shown on receiving reports) with no recorded invoice, and services received but not yet billed. Both are accrued. Accrued liability accounts are checked the same way, against supporting schedules such as a list of unused vacation by employee. Two more year-end items work in opposite directions. A check written and recorded before year-end but held and not mailed until after it has not paid anyone, so it is added back to both cash and accounts payable. A purchase order for goods not yet shipped or received is only a commitment, so it is not a liability.

[Exercise 5 in Reconciling Inventory, PP&E, and Payables](../reconciliations/reconciling-inventory-ppe-and-payables.md#exercise-5-grizzly-inc-payables-and-accrued-liabilities) works a vendor statement reconciliation and a subledger-to-ledger reconciliation for Grizzly Inc., including an unrecorded liability found in the search and a goods-received-not-invoiced accrual.

<MultipleChoice id="MCQ-FAR-00321">

At December 31, Year 1, Grizzly Inc.'s accounts payable control account shows \$530,000, and its accounts payable subledger totals \$545,000. The controller finds the following:

| Item | Amount |
|---|---:|
| Vendor invoice posted to the subledger but not to the control account | \$15,000 |
| Goods received on December 29, Year 1, whose invoice had not arrived; recorded in neither record | 22,000 |
| Checks to vendors written and recorded on December 30, Year 1, but held and mailed on January 8, Year 2 | 9,000 |
| Purchase order issued December 20, Year 1, for goods to be shipped in January, Year 2 | 18,000 |

What amount should Grizzly report as accounts payable in its December 31, Year 1, balance sheet?

- \$545,000
  > This takes the subledger as correct. The subledger has the \$15,000 invoice, but it still lacks the unbilled goods and the held checks.
- \$554,000
  > This leaves out the \$22,000 of goods received before year-end. Grizzly owes for goods it has received, whether or not the invoice has arrived.
- \$567,000
  > This leaves the held checks as payments. Checks not mailed until January paid no one in Year 1, so the \$9,000 is added back to payables (and to cash).
- [o] \$576,000
  > The control account of \$530,000, plus the \$15,000 invoice it missed, the \$22,000 of unbilled goods received, and the \$9,000 of held checks.

Starting from either record gives the same answer once each is corrected: \$530,000 + \$15,000 + \$22,000 + \$9,000 = \$576,000, or \$545,000 + \$22,000 + \$9,000 = \$576,000. The purchase order is a commitment for goods not yet received, so it is not a liability.

</MultipleChoice>

#### Goods in Transit and Vendor Debit Balances {/* #goods-in-transit-and-vendor-debit-balances */}

Two more year-end items change the accounts payable reported on the balance sheet, even when the subledger and the ledger agree.

The first is **goods in transit**. The buyer owes for goods once title passes to it, and the shipping terms say when that happens. Under **FOB shipping point**, title passes when the seller hands the goods to the carrier, so goods shipped before year-end and still on the way belong to the buyer, and so does the payable for them, even though no receiving report exists yet and the invoice may not have arrived. Under **FOB destination**, title passes when the goods arrive, so goods still in transit at year-end belong to the seller, and the buyer has no payable for them.

<Picture name="two-debts" />

The second is a **debit balance** in a vendor's account, which arises when the company pays a vendor twice, overpays, or returns goods it has already paid for. A vendor that owes the company money is not a creditor, and one vendor's debit balance cannot be offset against what the company owes other vendors. Accounts payable are reported at the total of the credit balances, and the debit balances are reported separately as a current asset, such as other receivables.

Polar Co.'s subledger shows credit balances of \$180,000 and a \$4,000 debit balance from a duplicate payment, a net \$176,000 that agrees with the ledger. Goods costing \$9,000 were shipped to Polar FOB shipping point on December 30 and arrive on January 2; another \$6,000 of goods shipped FOB destination are also in transit. Polar records the \$9,000 shipment in inventory and accounts payable, and it reports accounts payable of \$189,000 (\$180,000 + \$9,000) and a \$4,000 receivable from the vendor it paid twice.

<MultipleChoice id="MCQ-FAR-00322">

At December 31, Year 1, Kodiak Corp.'s accounts payable subledger totals \$290,000: credit balances of \$300,000, less \$10,000 of debit balances for vendors that will refund overpayments. Not recorded are \$20,000 of goods shipped FOB shipping point on December 28 and \$15,000 of goods shipped FOB destination on December 30, which arrived on January 3 and January 4, Year 2, respectively. What amount should Kodiak report as accounts payable in its December 31, Year 1, balance sheet?

- \$300,000
  > This leaves out the goods shipped FOB shipping point. Title passed to Kodiak when the seller shipped them on December 28, so Kodiak owes for them at year-end.
- \$310,000
  > This nets the \$10,000 of debit balances against the payables (\$300,000 - \$10,000 + \$20,000). Vendors that owe Kodiak refunds are not creditors, so their balances are reported as a receivable, not deducted from accounts payable.
- [o] \$320,000
  > The \$300,000 of credit balances plus the \$20,000 of goods shipped FOB shipping point, which Kodiak owned and owed for at year-end.
- \$335,000
  > This also adds the goods shipped FOB destination. Title to them passes when they arrive on January 4, so at year-end they still belong to the seller.

Accounts payable are the credit balances owed to vendors, \$300,000, plus the unrecorded \$20,000 shipment, for which title passed at shipment: \$320,000. The \$15,000 shipped FOB destination is not Kodiak's until it arrives in Year 2. The \$10,000 of debit balances is reported separately as a current receivable from the vendors, not netted against accounts payable.

```drawing
id: FIG-FAR-01096
# What vendors owe Kodiak does not shrink what it owes them
text: A running total: Subledger, net, $290,000; debit balances, now a receivable, plus $10,000; shipped FOB shipping point, plus $20,000; accounts payable, $320,000.
bridge h=360 min=270000 $
- (start) Subledger, // net | 290000
- Debit balances, // now a receivable | +10000
- Shipped FOB // shipping point | +20000
- (total) Accounts // payable | 320000
small The columns start at $270,000.
[phone]
table | Amount
- Subledger, net | $290,000
- Debit balances, now a receivable | 10,000
- Shipped FOB shipping point | 20,000
- (total) Accounts payable | $320,000
```

</MultipleChoice>

---

### Notes Payable and Accrued Interest {/* #notes-payable-and-accrued-interest */}

<Picture name="hourglass" />

A **trade note payable** is a formal written promise to pay a specified amount on a definite date. Unlike accounts payable, notes usually carry an explicit **stated interest rate** and a defined maturity. Interest accrues with time, so at each reporting date the borrower accrues interest from the last payment date through the balance sheet date, even if the note pays interest only at maturity:

$$
\text{Accrued Interest} = \text{Principal} \times \text{Annual Rate} \times \frac{\text{Months Outstanding}}{12}
$$

Polar Co. issues a 6-month, 9%, \$80,000 note payable to a supplier for inventory on October 1:

```journal
Oct 1
Dr. Inventory[a] 80,000
    Cr. Notes payable[l] 80,000
```

At December 31, Polar Co. accrues 3 months of interest:

$$
\text{Interest} = \$80{,}000 \times 9\% \times \frac{3}{12} = \$1{,}800
$$

```journal
Dec 31
Dr. Interest expense[x] 1,800
    Cr. Interest payable[l] 1,800
```

At maturity (April 1), Polar Co. pays the note plus 6 months of interest (\$3,600). Half was accrued at December 31; the other \$1,800 is interest expense of the new year:

```journal
Apr 1
Dr. Notes payable[l] 80,000
Dr. Interest payable[l] 1,800
Dr. Interest expense[x] 1,800
    Cr. Cash[a] 83,600
```

Some notes state no interest at all. The lender instead advances less than the face amount, and the difference, the **discount**, is the interest. The borrower records the note at its face amount with a contra-liability, discount on notes payable, and amortizes the discount to interest expense over the term, so the carrying amount grows to the face amount by maturity. On July 1, Kodiak Partners signs a \$60,000, one-year note that states no interest. The bank discounts it at 10% and advances \$54,000:

```journal
July 1
Dr. Cash[a] 54,000
Dr. Discount on notes payable[cl] 6,000
    Cr. Notes payable[l] 60,000
```

At December 31, half the term has passed, so Kodiak amortizes half the discount. (Straight-line amortization is acceptable when, as for a short note like this, the result is close to the interest method.)

```journal
Dec 31
Dr. Interest expense[x] 3,000
    Cr. Discount on notes payable[cl] 3,000
```

Kodiak reports the note at \$57,000: the \$60,000 face amount less the \$3,000 of unamortized discount. The loan costs more than 10%, because Kodiak pays \$6,000 for the use of only \$54,000, an effective rate of about 11.1%.

<MultipleChoice id="MCQ-FAR-00323">

On October 1, Year 1, Grizzly Inc. borrowed from its bank by signing a \$100,000, six-month note that states no interest. The bank discounted the note at 12% and gave Grizzly \$94,000. Grizzly amortizes the discount on a straight-line basis. What amount should Grizzly report as the carrying amount of the note in its December 31, Year 1, balance sheet?

- \$94,000
  > This is the cash Grizzly received, with no amortization. Three months of the \$6,000 discount, \$3,000, became interest expense by December 31.
- [o] \$97,000
  > The \$94,000 received plus \$3,000 of amortized discount (\$6,000 × 3/6), or the \$100,000 face amount less the \$3,000 of discount still unamortized.
- \$100,000
  > This is the face amount, ignoring the discount. Half of the \$6,000 discount is still unamortized and is deducted from the note.
- \$103,000
  > This treats the note as if it bore 12% interest on its face amount, adding three months of interest to \$100,000. The interest here is the discount, already inside the face amount.

The note is recorded at \$100,000 with a \$6,000 discount, so its carrying amount starts at \$94,000. By December 31, three of the six months have passed, and Grizzly has amortized \$3,000 of the discount to interest expense. The carrying amount is \$100,000 - \$3,000 = \$97,000, and it will reach \$100,000 at maturity on April 1, Year 2, when Grizzly repays the face amount.

```drawing
id: FIG-FAR-01097
# The note grows to its face amount by April
text: A timeline. October 1: $94,000. December 31: $97,000. April 1: $100,000. A period: $3,000 of interest. A period: $3,000 of interest.
timeline 0..6 pad=60
- 0 October 1 ;; $94,000
- 3 December 31 ;; __$97,000__
- 6 April 1 ;; $100,000
- span green 0..3 $3,000 of interest
- span gray 3..6 $3,000 of interest
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00324">

On September 1, Year 1, Kodiak Corp. signed a \$120,000, nine-month note payable to its bank at 10% interest. Principal and all interest are due at maturity on June 1, Year 2. Kodiak's fiscal year ends December 31. What amounts should Kodiak report as interest payable at December 31, Year 1, and as interest expense for Year 2, respectively?

- \$0; \$9,000
  > This waits to record interest until it is paid. Interest accrues with time, so the four months that passed in Year 1 are an expense and a liability of Year 1.
- \$3,000; \$6,000
  > This counts three months of interest in Year 1, as if the note had been signed October 1. September through December is four months.
- [o] \$4,000; \$5,000
  > Four months of interest (September through December) accrue in Year 1, and the other five months (January through May) are Year 2 expense.
- \$4,000; \$9,000
  > This accrues the Year 1 interest but then expenses all nine months when the note is paid. The \$4,000 accrued in Year 1 is debited to interest payable at maturity, not to expense again.

Total interest on the note is \$120,000 × 10% × 9/12 = \$9,000. At December 31, Year 1, Kodiak accrues four months, \$120,000 × 10% × 4/12 = \$4,000, as interest expense and interest payable. At maturity, Kodiak pays \$129,000, and only the five months of Year 2 are new expense:

```journal
Jun 1, Year 2
Dr. Notes payable[l] 120,000
Dr. Interest payable[l] 4,000
Dr. Interest expense[x] 5,000
    Cr. Cash[a] 129,000
```

</MultipleChoice>

---

### Current Portion of Long-Term Debt {/* #current-portion-of-long-term-debt */}

The part of a long-term obligation that is due within the next 12 months is classified as a **current liability**. Grizzly Inc. has a \$300,000 term loan requiring annual principal payments of \$60,000. At year-end, it reports:

| Line Item | Amount |
|---|--:|
| Current portion of long-term debt | \$60,000 |
| Long-term debt (net of current portion) | \$240,000 |

Only principal counts. Interest that has accrued by year-end is current too, but it is reported as interest payable. When a loan is repaid in equal payments with the interest inside, the current portion is the principal in next year's payments. If next year's payment is \$30,000 and \$24,000 of it repays principal, the current portion is \$24,000. The other \$6,000 is interest for next year, which the company does not owe yet.

<MultipleChoice id="MCQ-FAR-00325">

At December 31, Year 1, Bear Co.'s long-term debt consisted of the following:

| Debt | Amount |
|---|---:|
| Term loan, repayable in five annual installments of \$100,000 each June 30, beginning June 30, Year 2 | \$500,000 |
| Note payable, due in full on April 1, Year 3 | 250,000 |

Interest on the term loan, at 8%, is paid with each installment, and \$20,000 of interest has accrued since the loan was made on July 1, Year 1. What amount should Bear report as the current portion of long-term debt in its December 31, Year 1, balance sheet?

- [o] \$100,000
  > Only the installment due June 30, Year 2, falls within 12 months of the balance sheet date. The other \$400,000 of the term loan and the note are noncurrent.
- \$120,000
  > This adds the \$20,000 of accrued interest. Accrued interest is a current liability too, but it is reported as interest payable, not as part of the debt's principal.
- \$350,000
  > This adds the \$250,000 note. The note is due April 1, Year 3, 15 months after the balance sheet date, so it stays noncurrent until the Year 2 balance sheet.
- \$500,000
  > This reports the whole term loan as current because its first installment is due within the year. Only the installment due within 12 months is current.

The current portion of long-term debt is the principal due within one year (or the operating cycle, if longer) of the balance sheet date: the \$100,000 installment due June 30, Year 2. Bear reports \$650,000 as long-term debt, net of current portion: the remaining \$400,000 of the term loan and the \$250,000 note. The \$20,000 of accrued interest is a separate current liability, interest payable.

</MultipleChoice>

#### Sorting Several Debts at Once {/* #sorting-several-debts-at-once */}

A company usually has several debts, and each one has to be sorted by its own rule. Kodiak Hotels Corp. owes \$2,200,000 at December 31, Year 2, and issues its statements on March 15, Year 3:

- **Term loan, \$400,000:** repaid in four yearly installments of \$100,000, so \$100,000 is current.
- **Bank note, \$500,000, due February 20, Year 3:** on February 10, Kodiak sells \$300,000 of five-year bonds, and it pays the note with that money and \$200,000 of its own cash. Only the \$300,000 is refinanced, so \$200,000 is current.
- **Second note, \$400,000, due April 1, Year 3:** in February, Kodiak signs a qualifying three-year agreement under which it can count on borrowing at least \$280,000, so \$120,000 is current.
- **Mortgage, \$600,000, due in Year 7:** Kodiak had broken a [covenant](./long-term-liabilities-and-bonds.md#debt-covenants) at year-end. The lender has waived its right to demand payment until March 31, Year 4, more than a year after the balance sheet date, and Kodiak will probably meet the covenant from now on, so the mortgage stays noncurrent.
- **Demand note, \$300,000:** always current.

| Debt | Current | Noncurrent |
|---|---:|---:|
| Term loan | \$100,000 | \$300,000 |
| Bank note | 200,000 | 300,000 |
| Second note | 120,000 | 280,000 |
| Mortgage | - | 600,000 |
| Demand note | 300,000 | - |
| **Total** | **\$720,000** | **\$1,480,000** |

Suppose that Kodiak has current assets of \$1,120,000 and that, with accrued interest and its other bills, its current liabilities are \$800,000. Had the waiver ended on October 1, Year 3, the whole mortgage would be current, and current liabilities would be \$1,400,000. Kodiak would owe the same amount in total, but its current ratio would fall from 1.4 to 0.8.

```drawing
id: FIG-FAR-01701
# One short waiver, and the current ratio falls to 0.8
text: Columns for Kodiak Hotels Corp. Current assets are $1,120,000 either way. With the long waiver, current liabilities are $800,000, for a current ratio of 1.4. With a waiver of less than a year, the $600,000 mortgage is current too, so current liabilities are $1,400,000, for a ratio of 0.8.
slide: far/7.11/sheet/2
columns h=340 $
- (legend) gray Current assets
- (legend) green Current liabilities
- With the long waiver | 1120 | 800
- With a short one | 1120 | 1400
small In thousands of dollars
```

---

### Dividends Payable {/* #dividends-payable */}

<Picture name="board" />

A cash dividend becomes a liability on the **declaration date**, when the board's vote obligates the company to pay. If Bear Co. declares a \$2 per share dividend on 50,000 shares on December 15, payable January 10, it reports \$100,000 of dividends payable at December 31. Two things that look similar are not liabilities: a declared **stock dividend**, which is settled in the company's own shares and stays in equity, and **dividends in arrears** on cumulative preferred stock, which are disclosed but not recorded until declared. The [Stockholders' Equity](../equity/stockholders-equity.md) chapter shows the entries.

<MultipleChoice id="MCQ-FAR-00326">

Which of the following should Bear Co. report as a liability in its December 31, Year 2, balance sheet?

- A 10% stock dividend declared on December 15, Year 2, distributable on January 10, Year 3
  > A stock dividend is settled with Bear's own shares, not with assets, so the declaration creates no liability. Until distribution, the shares are shown in equity as stock dividend distributable.
- [o] A cash dividend declared on December 15, Year 2, payable on January 10, Year 3
  > The board's declaration creates a present obligation to pay cash to stockholders, so Bear reports dividends payable as a current liability at December 31.
- Dividends in arrears on cumulative preferred stock that the board has not declared
  > Dividends in arrears are not a liability until the board declares them, because nothing obligates Bear to pay them before then. They are disclosed in the notes.
- Expected losses from future storms at warehouses that Bear has chosen to self-insure
  > Choosing to bear a risk creates no present obligation. Until a storm actually occurs, no past event has created a liability, however likely future losses are.

A liability is a present obligation to transfer an economic benefit, created by a past event. Declaring a cash dividend is that event. A stock dividend transfers no assets, dividends in arrears await a declaration, and future storm losses await the storm.

```drawing
id: FIG-FAR-01100
# Something has happened, and it will cost Bear assets
text: Questions in order. Has the event happened yet? If no: Undeclared dividends, future storms. Will Bear give up assets? If no: Stock dividend: its own shares. At the end: Cash dividend: a liability.
fork
- Has the event happened yet? | No > Undeclared dividends, future storms
- Will Bear give up assets? | No > Stock dividend: its own shares
- (end) Cash dividend: a liability
```

</MultipleChoice>

---

### Accrued Liabilities {/* #accrued-liabilities */}

Accrued liabilities are expenses that have been **incurred** but not yet **paid**. Wages, bonuses, utilities, and rent are common examples. The work is always the same: find the portion of the cost that belongs to the period just ended.

Kodiak Partners has a biweekly payroll of \$140,000 covering ten working days. The pay period runs from Monday, December 23, through Friday, January 3, and the fiscal year ends on Tuesday, December 31. Seven of the ten working days fall in the old year:

$$
\text{Accrued wages} = \$140{,}000 \times \frac{7}{10} = \$98{,}000
$$

```journal
Dec 31
Dr. Wages expense[x] 98,000
    Cr. Wages payable[l] 98,000
```

When the payroll is paid on January 3, the remaining three days (\$42,000) are expense of the new year:

```journal
Jan 3
Dr. Wages payable[l] 98,000
Dr. Wages expense[x] 42,000
    Cr. Cash[a] 140,000
```

```drawing
id: FIG-FAR-00143
# Seven of the ten working days are in the old year
text: A calendar of the pay period, two weeks of five working days. December 23 to 27 and December 30 and 31 are in the old year, seven days in all, for $98,000 of wages. January 1, 2, and 3 are in the new year, three days, for $42,000.
slide: far/7.1/wages
svg h=330
<g>
<text class="ax" x="168" y="34" text-anchor="middle">Mon</text>
<text class="ax" x="504" y="34" text-anchor="middle">Tue</text>
<text class="ax" x="840" y="34" text-anchor="middle">Wed</text>
<text class="ax" x="1176" y="34" text-anchor="middle">Thu</text>
<text class="ax" x="1512" y="34" text-anchor="middle">Fri</text>
</g>
<rect x="4" y="60" width="328" height="122" rx="8" fill="var(--tint)" />
<rect x="340" y="60" width="328" height="122" rx="8" fill="var(--tint)" />
<rect x="676" y="60" width="328" height="122" rx="8" fill="var(--tint)" />
<rect x="1012" y="60" width="328" height="122" rx="8" fill="var(--tint)" />
<rect x="1348" y="60" width="328" height="122" rx="8" fill="var(--tint)" />
<rect x="4" y="194" width="328" height="122" rx="8" fill="var(--tint)" />
<rect x="340" y="194" width="328" height="122" rx="8" fill="var(--tint)" />
<rect x="676" y="194" width="328" height="122" rx="8" fill="var(--track)" />
<rect x="1012" y="194" width="328" height="122" rx="8" fill="var(--track)" />
<rect x="1348" y="194" width="328" height="122" rx="8" fill="var(--track)" />
<g>
<text x="168" y="134" text-anchor="middle" font-weight="500">Dec 23</text>
<text x="504" y="134" text-anchor="middle" font-weight="500">24</text>
<text x="840" y="134" text-anchor="middle" font-weight="500">25</text>
<text x="1176" y="134" text-anchor="middle" font-weight="500">26</text>
<text x="1512" y="134" text-anchor="middle" font-weight="500">27</text>
<text x="168" y="268" text-anchor="middle" font-weight="500">30</text>
<text x="504" y="268" text-anchor="middle" font-weight="500">31</text>
<text x="840" y="268" text-anchor="middle" font-weight="500">Jan 1</text>
<text x="1176" y="268" text-anchor="middle" font-weight="500">2</text>
<text x="1512" y="268" text-anchor="middle" font-weight="500">3</text>
</g>
<path d="M1676 188H672V320" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
buckets
- The old year ;; 7 days: $98,000
- The new year ;; 3 days: $42,000
[phone]
svg h=290
<g>
<text class="ax" x="82" y="34" text-anchor="middle">Mon</text>
<text class="ax" x="246" y="34" text-anchor="middle">Tue</text>
<text class="ax" x="410" y="34" text-anchor="middle">Wed</text>
<text class="ax" x="574" y="34" text-anchor="middle">Thu</text>
<text class="ax" x="738" y="34" text-anchor="middle">Fri</text>
</g>
<rect x="4" y="56" width="156" height="106" rx="8" fill="var(--tint)" />
<rect x="168" y="56" width="156" height="106" rx="8" fill="var(--tint)" />
<rect x="332" y="56" width="156" height="106" rx="8" fill="var(--tint)" />
<rect x="496" y="56" width="156" height="106" rx="8" fill="var(--tint)" />
<rect x="660" y="56" width="156" height="106" rx="8" fill="var(--tint)" />
<rect x="4" y="174" width="156" height="106" rx="8" fill="var(--tint)" />
<rect x="168" y="174" width="156" height="106" rx="8" fill="var(--tint)" />
<rect x="332" y="174" width="156" height="106" rx="8" fill="var(--track)" />
<rect x="496" y="174" width="156" height="106" rx="8" fill="var(--track)" />
<rect x="660" y="174" width="156" height="106" rx="8" fill="var(--track)" />
<g>
<text x="82" y="123" text-anchor="middle" font-weight="500">Dec 23</text>
<text x="246" y="123" text-anchor="middle" font-weight="500">24</text>
<text x="410" y="123" text-anchor="middle" font-weight="500">25</text>
<text x="574" y="123" text-anchor="middle" font-weight="500">26</text>
<text x="738" y="123" text-anchor="middle" font-weight="500">27</text>
<text x="82" y="241" text-anchor="middle" font-weight="500">30</text>
<text x="246" y="241" text-anchor="middle" font-weight="500">31</text>
<text x="410" y="241" text-anchor="middle" font-weight="500">Jan 1</text>
<text x="574" y="241" text-anchor="middle" font-weight="500">2</text>
<text x="738" y="241" text-anchor="middle" font-weight="500">3</text>
</g>
<path d="M814 168H328V284" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
list plain
- The old year: 7 days, $98,000
- The new year: 3 days, $42,000
```

<Picture name="cash" />

**Bonuses** are accrued in the year employees earn them. Polar Co. pays its managers a bonus of 5% of income before the bonus and income taxes. Income before both items is \$800,000, so Polar accrues a \$40,000 bonus at year-end (debit bonus expense, credit bonus payable). Read the bonus formula carefully. If the bonus were 5% of income **after** deducting the bonus, it would solve the equation B = 0.05 × (\$800,000 - B), which gives a bonus of \$38,095.

Some plans also deduct income taxes. Because the bonus is deductible, the tax depends on the bonus, so two equations are solved together: B = rate × (Income - B - T) and T = tax rate × (Income - B). Substituting the second into the first leaves one equation in B.

<MultipleChoice id="MCQ-FAR-00327">

Polar Co. pays its president a bonus equal to 10% of net income after deducting both the bonus and income taxes. Polar's income before the bonus and income taxes is \$473,000. The bonus is deductible for income tax purposes, and the income tax rate is 25%. What amount should Polar accrue as the president's bonus for the year?

- \$32,250
  > This computes tax on the full \$473,000, as if the bonus were not deductible. Because it is deductible, tax is 25% of income after the bonus.
- [o] \$33,000
  > Solving B = 10% × 75% × (\$473,000 - B) gives B = \$33,000. Check: tax is 25% of \$440,000, or \$110,000, and 10% of the \$330,000 left is \$33,000.
- \$43,000
  > This deducts the bonus but not income taxes, solving B = 10% × (\$473,000 - B). The formula deducts taxes too.
- \$47,300
  > This takes 10% of income before both the bonus and taxes. The formula bases the bonus on income after deducting both.

With T = 25% × (\$473,000 - B), net income after the bonus and taxes is 75% × (\$473,000 - B). The bonus is 10% of that: B = 0.075 × (\$473,000 - B), so 1.075B = \$35,475 and B = \$33,000. Always check the answer against the formula: income after the bonus is \$440,000, tax is \$110,000, net income is \$330,000, and 10% of it is \$33,000.

```drawing
id: FIG-FAR-01101
# The bonus is a tenth of what is left after it and the tax
text: A bar. The $473,000 before the bonus and taxes: $330,000 (net income: 10% of this is the bonus), $110,000 (taxes) and $33,000 (bonus).
stack max=473000 The $473,000 before the bonus and taxes
- gray 330000 $330,000 ;; Net income: __10% of this__ is the bonus
- dark 110000 $110,000 ;; Taxes
- green 33000 $33,000 ;; Bonus
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00328">

Polar Co.'s fiscal year ends on Wednesday, September 30, Year 2. Polar pays its employees every other Friday for the ten working days ending that day. The payroll paid on Friday, September 25, Year 2, was \$146,000. The next payroll, \$150,000, covers Monday, September 28, through Friday, October 9, and is paid on October 9. What amount should Polar report as accrued wages in its September 30, Year 2, balance sheet?

- \$0
  > This waits for payday. Employees worked three days of the pay period before year-end, and those wages are an expense and a liability of the fiscal year just ended.
- [o] \$45,000
  > Three of the ten working days in the pay period, September 28 through 30, fall in the fiscal year just ended: \$150,000 × 3/10.
- \$105,000
  > This accrues the seven working days in October. Those days fall in the new fiscal year; the accrual covers the days worked before year-end.
- \$150,000
  > This accrues the whole payroll. Only the part of the pay period that falls before year-end is a liability at September 30.

Accrued wages are the wages employees have earned but not yet been paid. The September 25 payroll paid everyone through that date, so at September 30 Polar owes for Monday through Wednesday of the new pay period: \$150,000 × 3/10 = \$45,000. The other \$105,000 is wages expense of the new fiscal year, recorded when the payroll is paid on October 9.

```drawing
id: FIG-FAR-01102
# Three of the ten working days are in September
text: A bar. The $150,000 payroll, at $15,000 a day: 3 days (september: $45,000) and 7 days (october: $105,000).
stack max=10 The $150,000 payroll, at $15,000 a day
- green 3 3 days ;; September: __$45,000__
- gray 7 7 days ;; October: $105,000
```

</MultipleChoice>

---

### Taxes Payable {/* #taxes-payable */}

Each category of tax is a current liability until it is remitted.

#### Property Taxes {/* #property-taxes */}

Property taxes are accrued **ratably over the fiscal year** to which they relate. Panda Industries receives a \$24,000 property tax assessment for the calendar year, so it accrues \$2,000 per month:

```journal
Jan 31
Dr. Property tax expense[x] 2,000
    Cr. Property taxes payable[l] 2,000
```

The fiscal year that counts is the **taxing authority's**: the tax is expensed month by month over the period for which it is levied, whenever the bill is paid. A payment made before those months pass is a prepaid asset, and months that pass before payment are accrued. When a company's own fiscal year differs from the tax year, its expense for the year combines parts of two tax bills.

Grizzly Retail Inc. has a December 31 year-end, and its county's tax year runs from July 1 to June 30. The bill for the tax year that ends on June 30, Year 1, is \$24,000, and the next one is \$30,000:

- **January to June, Year 1:** \$24,000 × 6/12 = \$12,000
- **July to December, Year 1:** \$30,000 × 6/12 = \$15,000
- **Property tax expense for Year 1:** \$12,000 + \$15,000 = **\$27,000**

The December 31 balance sheet depends on when Grizzly pays the \$30,000 bill. If it is due in January, Year 2, Grizzly has a liability of \$15,000 for the six months that have passed. If Grizzly paid the whole bill in November, it has a prepaid expense of \$15,000 for the six months to come. The expense is \$27,000 either way.

<MultipleChoice id="MCQ-FAR-00329">

Panda Industries' fiscal year ends June 30. Grizzly County levies property taxes for each calendar year and bills them in a single installment due March 1 of that year. Panda's property taxes were \$30,000 for calendar Year 1 and \$36,000 for calendar Year 2, and Panda paid each bill on its due date. What amount should Panda report as property tax expense for its fiscal year ended June 30, Year 2?

- \$18,000
  > This counts only January through June, Year 2. Panda's fiscal year also includes July through December, Year 1, which carry half of the Year 1 taxes.
- \$30,000
  > This is the Year 1 tax bill. Property taxes are expensed over the months the levy covers, and Panda's fiscal year covers six months of each calendar year.
- [o] \$33,000
  > Half of the Year 1 taxes for July through December (\$15,000) plus half of the Year 2 taxes for January through June (\$18,000).
- \$36,000
  > This is the cash paid during the fiscal year, on March 1, Year 2. Half of that payment covers July through December, Year 2, so \$18,000 is prepaid at June 30.

Property taxes are recognized ratably over the taxing authority's fiscal year, here the calendar year. Panda's fiscal year runs from July 1, Year 1, to June 30, Year 2, so it bears 6/12 of the Year 1 taxes (\$15,000) and 6/12 of the Year 2 taxes (\$18,000), \$33,000 in all. At June 30, Year 2, Panda reports prepaid property taxes of \$18,000 for the rest of calendar Year 2.

```drawing
id: FIG-FAR-01103
# One fiscal year, half of each tax year
text: A timeline of two calendar years. The county's tax is $30,000 for calendar Year 1 and $36,000 for calendar Year 2. Panda's fiscal year, from July 1, Year 1, to June 30, Year 2, covers the second half of one and the first half of the other, $15,000 and $18,000.
timeline 0..24 pad=0
- 6 July 1, Year 1
- 12 December 31, Year 1
- 18 June 30, Year 2
- span gray 0..12 Calendar Year 1: $30,000
- span gray 12..24 Calendar Year 2: $36,000
- span row=2 green 6..18 Panda's year: $15,000 and $18,000
```

</MultipleChoice>

#### Sales Taxes {/* #sales-taxes */}

Sales taxes collected from customers are held **in trust** for the government. They are never revenue to the seller; they are a liability from the moment of collection. Cub Entertainment collects \$5,300 from a customer on a \$5,000 sale with 6% sales tax:

```journal
Dr. Cash[a] 5,300
    Cr. Sales revenue[r] 5,000
    Cr. Sales taxes payable[l] 300
```

Often, only the total is known. The tax is a percentage of the price, and the receipts are the price and the tax together, so divide them by one plus the rate. Grizzly Retail Inc. takes in \$210,000 in December, including 5% sales tax:

- **Sales revenue:** \$210,000 ÷ 1.05 = \$200,000
- **Sales tax:** \$210,000 - \$200,000 = **\$10,000**

Taking 5% of the receipts would give \$10,500, which is too much. If the bookkeeper had credited all \$210,000 to sales, this entry would correct the books:

```journal
Dec 31
Dr. Sales revenue[r] 10,000
    Cr. Sales taxes payable[l] 10,000
```

Only tax that has not been sent to the state is still a liability. If November's tax was paid in December, just December's \$10,000 is owed at year-end.

<MultipleChoice id="MCQ-FAR-00330">

Cub Entertainment collects a 6% state sales tax on its ticket sales and remits it to the state on the 15th of the following month. On December 15, Year 1, it remitted the \$9,000 of tax collected in November. Cub's cash receipts from ticket sales in December, Year 1, totaled \$212,000, including the sales tax. What amount should Cub report as sales taxes payable in its December 31, Year 1, balance sheet?

- \$0
  > This treats the tax as part of Cub's revenue. Cub collects the tax for the state, so it is a liability from the moment it is collected until Cub remits it.
- [o] \$12,000
  > The \$212,000 of receipts is 106% of sales, so sales are \$200,000 and the tax collected in December is \$12,000, all still owed to the state.
- \$12,720
  > This takes 6% of the total receipts. The receipts already include the tax, so the tax is 6/106 of them, not 6%.
- \$21,000
  > This adds November's \$9,000. Cub remitted that tax on December 15, so it is no longer owed.

When receipts include sales tax, divide by one plus the rate to find sales: \$212,000 ÷ 1.06 = \$200,000. The tax collected is \$212,000 - \$200,000 = \$12,000, which Cub owes until it remits it on January 15, Year 2. If Cub had credited all \$212,000 to sales revenue, it would correct the records by debiting sales revenue and crediting sales taxes payable for \$12,000.

```drawing
id: FIG-FAR-01104
# The tax is 6% of the sales, not of the receipts
text: A bar. December receipts: $212,000: $200,000 (sales) and $12,000 (tax: 6% of the sales).
stack max=212000 December receipts: $212,000
- gray 200000 $200,000 ;; Sales
- green 12000 $12,000 ;; Tax: 6% of the sales
```

</MultipleChoice>

#### Income Taxes {/* #income-taxes */}

Current income taxes payable are based on taxable income, which is pretax financial income adjusted for permanent and temporary differences. The [Accounting for Income Taxes](../special-topics-and-transactions/accounting-for-income-taxes.md) chapter covers the computation. If current tax for the year is \$75,000, the entry is:

```journal
Dec 31
Dr. Income tax expense[x] 75,000
    Cr. Income taxes payable[l] 75,000
```

---

### Payroll Taxes and Deductions {/* #payroll-taxes-and-deductions */}

<Picture name="split-pay" />

Payroll creates two kinds of liabilities, and the exam expects you to keep them apart. **Employee withholdings** are part of the employee's gross pay; the employer collects them and remits them, acting as an agent. **Employer payroll taxes** are an additional cost to the employer. FICA is the Federal Insurance Contributions Act tax (Social Security and Medicare). FUTA and SUTA are the federal and state unemployment taxes.

| Category | Paid By | Examples |
|---|---|---|
| **Employee withholdings** | Deducted from employee pay | Federal and state income tax, employee FICA, health insurance premiums |
| **Employer taxes** | Additional cost to employer | Employer FICA match, FUTA, SUTA |

Sloth Security has monthly gross payroll of \$200,000. Assume all wages are subject to each tax (no employee has reached a wage-base limit):

| Item | Employee Portion | Employer Portion |
|---|---|---|
| FICA (Social Security 6.2% + Medicare 1.45%) | \$15,300 | \$15,300 |
| Federal income tax withheld | \$30,000 | N/A |
| State income tax withheld | \$8,000 | N/A |
| FUTA (0.6%) | N/A | \$1,200 |
| SUTA (2.0%) | N/A | \$4,000 |

**Record gross payroll and employee withholdings:**

```journal
Dr. Wages expense[x] 200,000
    Cr. FICA taxes payable[l] 15,300
    Cr. Federal income taxes withheld[l] 30,000
    Cr. State income taxes withheld[l] 8,000
    Cr. Cash[a] 146,700
```

**Record employer payroll taxes:**

```journal
Dr. Payroll tax expense[x] 20,500
    Cr. FICA taxes payable[l] 15,300
    Cr. FUTA taxes payable[l] 1,200
    Cr. SUTA taxes payable[l] 4,000
```

Notice that the withholdings create liabilities but no extra expense. They are part of the \$200,000 of wages already expensed. Only the employer's own taxes (its matching share of FICA, plus FUTA and SUTA) create payroll tax expense.

```drawing
id: FIG-FAR-00144
# What one month of payroll costs Sloth Security
text: Two bars. Wages expense is $200,000: $146,700 paid to the employees, and $53,300 withheld from their pay. Payroll tax expense is $20,500, the employer's own taxes.
slide: far/7.1/payroll
stack max=200000 Wages expense: $200,000
- gray 146700 $146,700 ;; Paid to the employees
- dark 53300 $53,300 ;; Withheld from their pay
stack max=200000 Payroll tax expense: $20,500
- green 20500 $20,500 ;; The employer's own taxes
```

When Sloth sends the money to the government, it debits these liabilities and credits cash. There is no new expense, because the wages and the employer's taxes were expensed when the employees earned their pay.

Most payroll taxes stop for the year once an employee's wages pass a **wage base**. FUTA applies only to the first \$7,000 of each employee's annual wages, and each state sets its own SUTA base, so by late in the year most employers owe little or no unemployment tax. Social Security has a much higher base that is adjusted each year, and Medicare has none.

An employee of Grizzly Retail Inc. earns \$4,000 a month. FUTA counts all \$4,000 in January, \$3,000 in February, which brings the total to \$7,000, and nothing after that. Grizzly's FUTA for this employee is \$7,000 × 0.6% = \$42 for the whole year.

```drawing
id: FIG-FAR-01702
# For this employee, FUTA is over in February
text: Columns of the wages that FUTA counts for an employee who earns $4,000 a month: $4,000 in January, $3,000 in February, and nothing in March or April, because the wage base is $7,000 a year. The tax is 0.6% of $7,000, or $42.
slide: far/7.10/caps/3
columns h=300 max=4400 $
- green January | 4000
- green February | 3000
- green March | 0
- green April | 0
small The wages that FUTA counts, with pay of $4,000 a month
```

So the same payroll costs less late in the year. Grizzly pays \$100,000 of wages every month. In January, no employee has reached a wage base. By December, all of them have passed the ones for FUTA and SUTA, and none has reached the one for Social Security:

| Payroll tax expense | January | December |
|---|---:|---:|
| Employer FICA (7.65%) | \$7,650 | \$7,650 |
| FUTA (0.6%) | 600 | 0 |
| SUTA (2.0%) | 2,000 | 0 |
| **Total** | **\$10,250** | **\$7,650** |

An employee who earns enough to pass the Social Security base stops paying the 6.2% for the rest of the year, and so does the employer. Both go on paying the 1.45% for Medicare on every dollar of wages.

<MultipleChoice id="MCQ-FAR-00331">

On December 31, Year 1, Kodiak Corp. paid the net wages on its gross December payroll of \$200,000. It withheld \$28,000 of federal income tax and employee FICA at 7.65%, which it must match. All employees had passed the wage bases for FUTA (0.6%) and SUTA (2.0%), but none had reached the Social Security wage base. Kodiak will remit all taxes and withholdings in January, Year 2. What total amount should Kodiak report as payroll-related liabilities in its December 31, Year 1, balance sheet?

- \$30,600
  > This counts only the employee and employer FICA. The \$28,000 of income tax withheld is also owed to the government until Kodiak remits it.
- \$43,300
  > This leaves out the employee FICA withheld. Kodiak collected \$15,300 from employees and owes it to the government along with its own matching \$15,300.
- [o] \$58,600
  > Federal income tax withheld (\$28,000), employee FICA withheld (\$15,300), and employer FICA (\$15,300).
- \$63,800
  > This adds FUTA and SUTA at 2.6% of the payroll. Every employee had passed those wage bases, so no unemployment tax is owed on December wages.

Withholdings are liabilities even though they are not Kodiak's expense: Kodiak holds them for the government. The employer's own taxes are both an expense and a liability. With no unemployment tax owed, the liabilities are \$28,000 + \$15,300 + \$15,300 = \$58,600, of which only the employer's \$15,300 of FICA is payroll tax expense.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00332">

Sloth Security's gross payroll for January, Year 2, was \$300,000. Sloth withheld \$45,000 of federal income tax and the employees' share of FICA: Social Security tax at 6.2% and Medicare tax at 1.45%. Sloth matches both FICA taxes, and it owes federal unemployment tax (FUTA) at 0.6% and state unemployment tax (SUTA) at 2.0%. No employee has reached any wage base. What amount should Sloth report as payroll tax expense for January, Year 2?

- \$7,800
  > This counts only the unemployment taxes, as if FICA were only withheld from employees. Sloth's matching FICA, \$22,950, is its own tax and part of payroll tax expense.
- \$22,950
  > This counts only the employer's FICA. FUTA and SUTA are paid by the employer alone, so they are payroll tax expense as well.
- \$26,400
  > This leaves out the employer's Medicare tax. The employer matches the employees' Medicare tax as well as their Social Security tax, so its FICA is 7.65% of wages.
- [o] \$30,750
  > The employer's FICA (\$300,000 × 7.65% = \$22,950), FUTA (\$1,800), and SUTA (\$6,000).

Payroll tax expense is the employer's own taxes: matching FICA of \$22,950, FUTA of \$1,800, and SUTA of \$6,000, a total of \$30,750. The \$45,000 of income tax and \$22,950 of employee FICA withheld are part of the \$300,000 of wages expense. Sloth owes them to the government until it remits them, but they add no expense.

```drawing
id: FIG-FAR-01106
# Only Sloth's own taxes are payroll tax expense
text: Bars to compare. Taken out of the employees' pay: $45,000 (income tax) and $22,950 (their FICA). On top of their pay: $30,750: $22,950 (Sloth's FICA) and $7,800 (FUTA and SUTA).
stack max=67950 Taken out of the employees' pay
- gray 45000 $45,000 ;; Income tax
- gray 22950 $22,950 ;; Their FICA
stack max=67950 On top of their pay: $30,750
- green 22950 $22,950 ;; Sloth's FICA
- green 7800 $7,800 ;; FUTA and SUTA
```

</MultipleChoice>

---

### Compensated Absences (Vacation and Sick Pay) {/* #compensated-absences-vacation-and-sick-pay */}

<Picture name="hammock" />

Employees who have earned paid time off have, in effect, been paid partly in future days off. Under U.S. GAAP, the employer accrues a liability for **compensated absences** when all four conditions are met:

1. The obligation relates to services **already rendered**.
2. The rights **vest** or **accumulate**.
3. Payment is **probable**.
4. The amount is **reasonably estimable**.

Rights **vest** when the employer must pay for them even if the employee leaves. They **accumulate** when unused days carry forward to later periods. Vacation pay that meets the conditions must be accrued. Sick pay is the exception: sick pay that accumulates but does not vest need not be accrued (accrual is permitted but not required).

Bear Co. grants employees 10 vacation days per year that vest on December 31. At year-end, 50 employees each have 10 days earned but unused, at an average pay rate of \$240 per day:

$$
\text{Accrual} = 50 \text{ employees} \times 10 \text{ days} \times \$240 = \$120{,}000
$$

```journal
Dec 31
Dr. Vacation expense[x] 120,000
    Cr. Vacation liability[l] 120,000
```

<MultipleChoice id="MCQ-FAR-00333">

Grizzly Inc. began operations on January 1, Year 2, with 40 employees. Each is paid \$250 a day and earns 12 vacation days, which vest, and 6 sick days a year. Unused sick days accumulate but do not vest, and Grizzly's policy is not to accrue them. In Year 2, employees took 300 vacation days and 150 sick days. What amount should Grizzly report as a liability for compensated absences in its December 31, Year 2, balance sheet?

- [o] \$45,000
  > Employees earned 480 vacation days (40 × 12) and took 300, so 180 vested days remain: 180 × \$250.
- \$67,500
  > This also accrues the 90 unused sick days (240 earned less 150 taken). Sick pay that accumulates but does not vest need not be accrued, and Grizzly's policy is not to accrue it.
- \$75,000
  > This values the 300 vacation days employees took. Those days were paid with Year 2 wages; the liability is for days earned but not yet taken.
- \$120,000
  > This accrues all 480 vacation days earned in Year 2 without subtracting the 300 days already taken and paid.

Vacation pay meets all four conditions for accrual: it relates to services already rendered, the rights vest, payment is probable, and the amount can be estimated. The liability covers the 180 unused vacation days, 180 × \$250 = \$45,000. The 90 unused sick days accumulate but do not vest, so accruing them is permitted but not required, and Grizzly has chosen not to.

```drawing
id: FIG-FAR-01107
# Unused vacation is owed, and unused sick days need not be
text: Bars to compare. 480 vacation days earned: 300 (taken) and 180 (owed, at $250 a day: $45,000). 240 sick days earned: 150 (taken) and 90 (do not vest: not accrued).
stack max=480 480 vacation days earned
- gray 300 300 ;; Taken
- green 180 180 ;; Owed, at $250 a day: __$45,000__
stack max=480 240 sick days earned
- gray 150 150 ;; Taken
- (hatch) 90 90 ;; Do not vest: not accrued
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00334">

Which of the following must Kodiak Corp. accrue as a liability for compensated absences at December 31, Year 1? Payment of any amount owed is probable and can be reasonably estimated.

- [o] Sick days earned this year that are paid in cash when an employee leaves
  > These sick days vest: Kodiak must pay for them even if the employee leaves. Vested rights for services already rendered meet all four conditions, so they must be accrued.
- Sick days earned this year that carry forward but are lost when an employee leaves
  > These sick days accumulate but do not vest. U.S. GAAP permits accruing such sick pay but does not require it.
- Vacation days employees will earn for their services in Year 2
  > The first condition is that the obligation relates to services already rendered. Days earned by work in Year 2 relate to future services, so nothing is owed at December 31, Year 1.
- Unused vacation days that lapse on December 31 if employees have not taken them
  > Days that lapse at year-end neither vest nor accumulate. Once they lapse, Kodiak owes nothing for them.

U.S. GAAP requires accrual of compensated absences when the obligation relates to services already rendered, the rights vest or accumulate, payment is probable, and the amount is reasonably estimable. Sick pay has one exception: sick pay that accumulates but does not vest need not be accrued. Sick pay that vests, like the days Kodiak pays in cash when employees leave, falls outside the exception and must be accrued.

```drawing
id: FIG-FAR-01108
# Sick pay has one test more than vacation pay
text: Questions in order. Were the days earned by work already done? If no: Vacation earned in Year 2. Do they vest or carry forward? If no: Days that lapsed. If sick days, do they vest? If no: They may be left out. At the end: Sick days paid in cash: accrue.
fork
- Were the days earned by work already done? | No > Vacation earned in Year 2
- Do they vest or carry forward? | No > Days that lapsed
- If sick days, do they vest? | No > They may be left out
- (end) Sick days paid in cash: accrue
```

</MultipleChoice>

#### Sabbatical Leave {/* #sabbatical-leave */}

<Picture name="sailing-leave" />

Some employers grant a paid sabbatical, months of leave at full pay, after a set number of years of service. Whether the employer accrues it depends on what the leave pays for. If the employee is free to spend the time as they wish, with no duties to the employer, the sabbatical pay is compensation for the years already worked. U.S. GAAP then treats the right as accumulating, so when the other conditions for compensated absences are met, the employer accrues the cost over the required service period, even though the employee cannot take the leave until that service is complete. This applies when the benefit does not grow with additional years of service.

If instead the sabbatical is granted only so that the employee can do research or public service that benefits the employer, the pay is for that future work, not for past service. Nothing is accrued in advance; the cost is recognized as the employee performs the work during the leave.

Sloth Security grants each manager a three-month sabbatical at full pay after seven years of service, with no duties during the leave, and the benefit does not grow with longer service. A manager earning \$84,000 a year will receive \$21,000 of sabbatical pay (\$84,000 × 3/12), so Sloth accrues \$3,000 a year, debiting compensation expense and crediting a sabbatical liability. The liability reaches \$21,000 when the manager becomes eligible for the leave.

<MultipleChoice id="MCQ-FAR-00335">

After five years of service, Bear Co. gives managers a four-month sabbatical at full pay with no duties, and research engineers a four-month paid leave only to conduct research for its product development. On January 1, Year 1, it hired a manager at \$90,000 a year and a research engineer at \$112,500 a year, both expected to complete five years. What amount should Bear report as a sabbatical liability in its December 31, Year 3, balance sheet?

- \$0
  > This waits until the manager completes five years of service. A sabbatical for past service accumulates, so its cost is accrued over the required service period.
- [o] \$18,000
  > The manager's sabbatical pay is \$30,000 (\$90,000 × 4/12), accrued over five years at \$6,000 a year: three years have passed.
- \$30,000
  > This accrues all of the manager's sabbatical pay at once. The cost is spread over the five years of service that earn the leave, and only three have been worked.
- \$40,500
  > This also accrues \$22,500 for the research engineer (\$37,500 × 3/5). A leave granted only to do research for Bear pays for that future work, so nothing is accrued in advance.

The manager's leave is unrestricted time off earned by past service, so Bear accrues its cost over the five-year service period: \$90,000 × 4/12 = \$30,000, or \$6,000 a year, and \$18,000 after three years. The research engineer's leave is granted only to perform research that benefits Bear, so it relates to services the engineer will render during the leave, and Bear recognizes that cost when the leave is taken.

```drawing
id: FIG-FAR-01109
# One leave builds up, and the other waits
text: Bars to compare. The manager's rest: $30,000 over five years: $18,000 (three years: accrued) and $12,000 (two years to go). The engineer's research: $37,500: Nothing until the leave.
stack max=37500 The manager's rest: $30,000 over five years
- green 18000 $18,000 ;; Three years: accrued
- gray 12000 $12,000 ;; Two years to go
stack max=37500 The engineer's research: $37,500
- (hatch) 37500 Nothing until the leave
```

</MultipleChoice>

---

### Self-Insurance {/* #self-insurance */}

A company that **self-insures** has chosen to bear its own risk instead of buying insurance. Choosing to bear a risk is not an obligation. Before a loss event occurs, no past event has created a present obligation, so the company cannot accrue for future fires, accidents, or storms, however likely they seem.

Once a loss event has occurred, the ordinary [loss contingency](./contingencies.md#loss-contingencies) rules apply. Claims for events that happened before the balance sheet date are accrued when the loss is probable and reasonably estimable. That includes claims **incurred but not reported (IBNR)**, where the event has happened but no claim has been filed yet.

```drawing
id: FIG-FAR-00145
# Has the loss already happened?
text: Two costs of a company that insures itself. Medical care that its employees have already had is owed at year-end, even if no claim has come in. The damage from next year's storm is not, however likely a storm is.
slide: far/7.1/rule/2
buckets h=220
- ![bandaged-paw] Medical care already given
  - __Owed__, even if no claim has come in
- ![storm-later] Next year's storm
  - __=yellow Not owed__, however likely it is
```

Sloth Security self-insures its employees' medical costs. At December 31, employees have submitted \$40,000 of claims that Sloth has not yet paid. Based on its claims history, Sloth estimates another \$15,000 of claims for medical care employees have already received but not yet submitted. Sloth reports a self-insurance liability of \$55,000:

```journal
Dec 31
Dr. Employee medical claims expense[x] 55,000
    Cr. Self-insurance liability[l] 55,000
```

<RealExample logos="fedex" title="A delivery company's own insurance">

FedEx insures itself for risks such as workers' compensation and vehicle accidents. At May 31, 2026, it [owed about \$2.0 billion](https://www.sec.gov/Archives/edgar/data/1048911/000104891126000105/R63.htm) for claims that it expected to pay within a year, and another \$4.4 billion after that. According to its [Form 10-K for fiscal 2026](https://www.sec.gov/Archives/edgar/data/1048911/000104891126000105/R35.htm), the estimate "includes incurred-but-not-reported claims," like the \$15,000 in Sloth's.

</RealExample>

:::caution[Exam trap]

Self-insurance creates **no** liability for losses that have not happened yet. A company that self-insures its warehouse against fire records nothing for future fires. It records a liability only for loss events that have already occurred, including IBNR claims.

:::

<MultipleChoice id="MCQ-FAR-00336">

Sloth Security self-insures its workers' compensation. At December 31, Year 1, it has \$60,000 of filed but unpaid claims for Year 1 injuries. It estimates that another \$25,000 of claims will be filed for Year 1 injuries and that Year 2 injuries will cost \$90,000. Commercial insurance for Year 1 would have cost \$70,000. What amount should Sloth report as a self-insurance liability in its December 31, Year 1, balance sheet?

- \$60,000
  > This includes only the claims already filed. Claims for Year 1 injuries that have not yet been reported (IBNR) are also accrued when they are probable and can be estimated.
- \$70,000
  > This accrues the premium Sloth chose not to pay. A self-insurer's liability is based on its own loss events, not on the cost of insurance it did not buy.
- [o] \$85,000
  > The \$60,000 of filed claims plus the \$25,000 estimate of claims incurred but not reported, all for injuries that occurred before year-end.
- \$175,000
  > This adds the \$90,000 expected for Year 2 injuries. Those injuries have not happened, so no past event has created an obligation.

A self-insurer accrues claims for loss events that occurred before the balance sheet date, whether reported or not, when the loss is probable and reasonably estimable: \$60,000 + \$25,000 = \$85,000. Expected future losses are not liabilities, however predictable, and the cost of insurance Sloth did not buy is irrelevant.

```drawing
id: FIG-FAR-01110
# The year of the injury decides, not the year of the claim
text: Bars to compare. Year 1 injuries: $85,000: $60,000 (claims filed) and $25,000 (claims still to come). Year 2 injuries: $90,000 (not owed: they have not happened).
stack max=90000 Year 1 injuries: $85,000
- green 60000 $60,000 ;; Claims filed
- green 25000 $25,000 ;; Claims still to come
stack max=90000 Year 2 injuries
- (hatch) 90000 $90,000 ;; Not owed: they have not happened
```

</MultipleChoice>

---

### Exit or Disposal Activities {/* #exit-or-disposal-activities-asc-420 */}

When a company closes a plant or exits a business line, it is tempting to book all the expected costs on the day management approves the plan. Exit or disposal cost rules do not allow that. A plan is only an intention, so the company recognizes a liability for each cost, at fair value, when the cost is **incurred**:

| Cost Type | Recognition Point |
|---|---|
| **One-time termination benefits** | When the plan is communicated to employees, if they are not required to work beyond the minimum retention period |
| **Contract termination costs** | When the contract is terminated, or at the cease-use date for costs that continue with no economic benefit |
| **Other associated costs** (relocation, consolidation) | When incurred |

<Picture name="staff-news" />

The **minimum retention period** cannot exceed the legal notification period, or 60 days if there is no legal requirement. If employees must work beyond it to receive their termination benefits, the cost is measured at the communication date and recognized **ratably** over the future service period.

A one-time termination benefit plan reaches its **communication date** only when all four U.S. GAAP criteria are met and communicated to affected employees:

1. Management having the authority to approve the action commits to a plan of termination.
2. The plan identifies the number of employees to be terminated, their job classifications or functions and their locations, and the expected completion date.
3. The plan establishes the terms of the benefit arrangement in sufficient detail for employees to determine the type and amount of benefits they will receive if they are involuntarily terminated.
4. Actions required to complete the plan indicate that it is unlikely that significant changes to the plan will be made or that the plan will be withdrawn.

Exit or disposal cost rules cover only involuntary **one-time** termination benefits. Two other kinds of termination benefits follow separate **postemployment and special termination benefit rules** instead:

- **Ongoing benefit plans or established practices:** severance paid under an ongoing plan or an established practice is accrued when payment is probable and the amount can be reasonably estimated, even before specific employees are notified.
- **Voluntary (special) termination benefits:** benefits offered for a short window to encourage voluntary departures (such as an early-retirement offer) are recognized only when the employee **accepts** the offer and the amount can be reasonably estimated, not when management announces the offer.

<RealExample logos="microsoft" title="Severance recorded before the news">

On January 18, 2023, Microsoft [told its employees](https://www.sec.gov/Archives/edgar/data/789019/000119312523009934/d447690d8k.htm) that it would cut about 10,000 jobs. It recorded the severance, \$800 million, in the [quarter that had ended on December 31, 2022](https://www.sec.gov/Archives/edgar/data/789019/000119312523014230/d406070dex991.htm), more than two weeks before the news. Microsoft's filings do not say which rule it applied, but that is how severance under an ongoing plan or an established practice works: it is accrued once payment is probable and the amount can be estimated. A one-time benefit would have had to wait for the day the employees were told.

</RealExample>

Grizzly Inc. announces a plant closure on November 15 and communicates a one-time termination package of \$500,000 to affected employees. They will be terminated on December 31, which is within the minimum retention period, so the full cost is recognized when the plan is communicated:

```journal
Nov 15
Dr. Restructuring expense[x] 500,000
    Cr. Restructuring liability[l] 500,000
```

Change one fact: suppose the employees must keep working until March 15 of the next year, four months after the announcement and beyond the 60-day minimum retention period, to receive the package. Grizzly then recognizes the \$500,000 ratably over those four months, \$125,000 a month, so its December 31 liability is \$187,500 for the month and a half of service already rendered.

```drawing
id: FIG-FAR-00146
# The cost builds up while the employees keep working
text: A timeline. The employees are told on November 15. The minimum retention period of 60 days ends in mid-January, but they have to work until March 15, so the $500,000 is recorded over four months. On December 31, after a month and a half, the liability is $187,500. On March 15 it is $500,000.
slide: far/7.2/told/4
timeline pad=0 -1..5
- year gray -1..1.5 This year
- year gray 1.5..5 Next year
- 0 w=330 November 15 ;; They are told
- 1.49 w=330 December 31 ;; $187,500 recorded
- 4 w=330 March 15 ;; $500,000 recorded
- span gray 0..2 60-day minimum
- span row=2 green 0..4 They have to work: $125,000 a month
```

Grizzly Inc. also has a non-cancelable maintenance contract for the plant with 24 months remaining at \$10,000 per month. After the plant closes on December 31 (the cease-use date), the contract provides no economic benefit. At that date Grizzly recognizes a liability at fair value (generally the present value of the remaining payments), reduced by any amounts it expects to recover:

$$
\text{Liability} = \text{Fair value of the remaining payments} - \text{Expected recoveries}
$$

Leases are handled differently. Under lease accounting rules, a lessee already reports a liability for an operating lease. When it stops using leased property, it tests the right-of-use asset for impairment instead of recording a separate exit cost liability.

**Non-accruable exit costs.** Many costs linked to a restructuring relate to future operations rather than a present obligation and **cannot be accrued** when the plan is approved or communicated. Expected **future operating losses** before a plant closes are recognized only as they occur. Costs to **relocate** or **retrain** continuing employees, costs to move equipment or close facilities, and **consulting or professional fees** are likewise expensed only as incurred.

<RealExample logos="meta" title="One restructuring, three kinds of cost">

<Picture name="leaving" />

Meta's restructuring charges for 2022, about \$4.6 billion, were three different costs. About \$1.0 billion was for severance and other personnel costs, after it announced in November that it would lay off about 11,000 employees. Another \$2.3 billion was for offices that it was giving up, and \$1.3 billion was for data center projects that it canceled or redesigned. Most of those two were write-downs of assets, not new liabilities. The liability for the layoff was \$772 million at the end of 2022 ([Form 10-K for 2022](https://www.sec.gov/Archives/edgar/data/1326801/000132680123000013/R11.htm)) and zero at the end of 2023 ([Form 10-K for 2023](https://www.sec.gov/Archives/edgar/data/1326801/000132680124000012/R50.htm)).

</RealExample>

<MultipleChoice id="MCQ-FAR-00337">

On November 1, Year 1, Bear Co. told employees that it will close a plant on April 30, Year 2, and pay one-time termination benefits of \$600,000 to those who stay until then; the minimum retention period is 60 days. On December 20, it gave notice terminating a supply contract, with a \$40,000 penalty due on January 15, Year 2. It will spend \$50,000 in May, Year 2, to relocate equipment. Ignore discounting. What amount should Bear report as a liability for these exit costs at December 31, Year 1?

- \$200,000
  > This leaves out the cancellation penalty. A contract termination cost is recognized when the entity terminates the contract under its terms, which Bear did in December.
- [o] \$240,000
  > Two of the six months of required service have passed, so \$200,000 of the termination benefits is accrued, plus the \$40,000 penalty for the contract Bear has terminated.
- \$290,000
  > This adds the \$50,000 of relocation costs. Other exit costs are recognized when incurred, and the relocation will not happen until May, Year 2.
- \$640,000
  > This accrues all \$600,000 of termination benefits when the plan is communicated. Employees must work beyond the 60-day minimum retention period, so the cost is spread over their service.

Because employees must stay six months, longer than the minimum retention period, Bear measures the termination benefits at the communication date and recognizes them ratably from November 1 to April 30: \$600,000 × 2/6 = \$200,000 by December 31. The contract was terminated in December, so the \$40,000 penalty is a liability now, while relocation costs wait until they are incurred. The total is \$240,000.

```drawing
id: FIG-FAR-01111
# By December 31, two months of benefits and the penalty
text: A timeline. November 1: Employees are told. December 20: Contract ended: $40,000. December 31: $240,000 in all. April 30: Plant closes. May: Moving costs. A period: $200,000. A period: $400,000 still to come.
timeline 0..7 pad=100
- 0 w=340 November 1 ;; Employees are told
- 1.65 ^ w=440 December 20 ;; Contract ended: $40,000
- 2 w=340 December 31 ;; $240,000 in all
- 6 w=300 April 30 ;; Plant closes
- 7 ^ w=300 May ;; Moving costs
- span green 0..2 $200,000
- span gray 2..6 $400,000 still to come
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00338">

Under an established practice known to employees, Grizzly Inc. pays two weeks' severance for each year of service when it closes a plant. On November 1, Year 1, it decided to close a plant on March 31, Year 2. Severance of \$180,000 is probable, but the employees have not been told. In January, it will announce a one-time bonus of \$90,000 for employees who stay until the closing. What amount should Grizzly report as a liability for termination benefits at December 31, Year 1?

- \$0
  > This waits until employees are notified. That rule applies to one-time termination benefits; severance under an established practice is accrued when it is probable and reasonably estimable.
- \$72,000
  > This spreads the severance over the five months to the closing date (\$180,000 × 2/5), which is the rule for one-time benefits that require service beyond the minimum retention period. Severance under an established practice is accrued in full once it is probable and estimable.
- \$90,000
  > This accrues the one-time bonus instead of the severance, applying each rule to the wrong benefit. The bonus is not a liability until it is communicated, while the severance is accrued now.
- [o] \$180,000
  > Severance paid under an established practice falls under ongoing termination benefit rules, so it is accrued when payment is probable and the amount is reasonably estimable, as both are at year-end.

Termination benefits follow one of two sets of rules. Benefits under an ongoing plan or an established practice are accrued when payment is probable and the amount is reasonably estimable, even before specific employees are notified: \$180,000 here. One-time termination benefits follow exit cost rules and are recognized only once they are communicated to employees, so Grizzly begins recognizing the \$90,000 bonus in Year 2, once it communicates it.

```drawing
id: FIG-FAR-01112
# One benefit was expected, and the other is news
text: A table. Comes from, Severance: A known practice; Bonus for staying: A one-time offer. Starts when it is, Severance: Probable; Bonus for staying: Announced. December 31, Severance: $180,000; Bonus for staying: $0.
table | Severance | Bonus for staying
- Comes from | A known practice | A one-time offer
- Starts when it is | Probable | Announced
- (total) December 31 | __$180,000__ | $0
[phone]
table | Severance | Bonus
- Comes from | A known // practice | A one-time // offer
- Starts when | Probable | Announced
- (total) Accrued | __$180,000__ | $0
```

</MultipleChoice>

#### Changes in Exit Cost Liabilities {/* #changes-in-exit-cost-liabilities */}

An exit cost liability measured at present value changes after it is recognized for two reasons, and exit cost rules treat each in its own way. The first is the passage of time. As the payment dates draw closer, the discount unwinds, so the company increases the liability and recognizes **accretion expense**. As with an asset retirement obligation, accretion is not interest cost, so it is never capitalized as interest.

The second is a revision of the estimated cash flows, such as a change in the amount or timing of the payments. The company remeasures the liability using the **credit-adjusted risk-free rate it used when it first measured the liability**, whether the estimate goes up or down. It recognizes the cumulative effect as an adjustment to the liability in the period of the change, reported in the same income statement line item as the original cost. This differs from an asset retirement obligation, where an increase in the estimate is discounted at the current rate.

Panda Industries ceased using a warehouse on December 31, Year 1, and recognized a liability for a non-cancelable service contract with three payments of \$50,000 left, due each December 31. At its 6% credit-adjusted risk-free rate, the liability was \$50,000 × 2.673012 = \$133,651. In Year 2, Panda records accretion expense of \$8,019 (6% of \$133,651) and pays \$50,000, leaving \$91,670, the present value of the last two payments at 6%. If the payments are later revised, Panda will still discount the change at 6%.

<MultipleChoice id="MCQ-FAR-00339">

On closing a plant on December 31, Year 1, Grizzly Inc. recognized a liability for a non-cancelable contract that provides no further benefit. It discounted the three remaining payments, due each December 31 through Year 4, at its credit-adjusted risk-free rate of 5%. On January 1, Year 3, after the Year 2 payment, when the rate is 8%, Grizzly learns that an escalation clause will raise each of the two payments left by \$10,000.

| Present value of an ordinary annuity of \$1 | 5% | 8% |
|---|---:|---:|
| 2 periods | 1.859410 | 1.783265 |
| 3 periods | 2.723248 | 2.577097 |

By what amount should Grizzly increase the liability on January 1, Year 3?

- \$17,833
  > This discounts the increase at the current 8% rate, the rule for an increase in an asset retirement obligation. Exit cost rules remeasure exit cost liabilities at the rate used when the liability was first measured.
- [o] \$18,594
  > The two \$10,000 increases are discounted at the original 5% rate: \$10,000 × 1.859410.
- \$20,000
  > This adds the undiscounted increase. The liability is carried at present value, so the change in it is a present value too.
- \$27,232
  > This discounts the increase over three periods, the contract's remaining term when the liability was first measured. Only two payments remain on January 1, Year 3.

A revision of the estimated cash flows is measured at the credit-adjusted risk-free rate used when the liability was first measured, whatever the current rate: \$10,000 × 1.859410 = \$18,594. Grizzly increases the liability by that amount and recognizes the cost in the same income statement line item it used for the original contract cost. From then on, accretion at 5% grows the liability to the remaining payments.

```drawing
id: FIG-FAR-01113
# A change in the payments keeps the first rate
text: A timeline. January 1, Year 3: Liability up by $18,594. December 31, Year 3: $10,000 more. December 31, Year 4: $10,000 more. A period: Discounted at the original 5%, not at 8%.
timeline 0..24 pad=130
- 0 w=440 January 1, Year 3 ;; Liability up by __$18,594__
- 12 w=440 December 31, Year 3 ;; $10,000 more
- 24 w=440 December 31, Year 4 ;; $10,000 more
- span green 0..24 Discounted at the original 5%, not at 8%
```

</MultipleChoice>

---

### Asset Retirement Obligations {/* #asset-retirement-obligations-asc-410-20 */}

<Picture name="dock-crew" />

An **asset retirement obligation (ARO)** is a legal obligation to dismantle, remove, or remediate a long-lived asset when it is retired. An offshore platform that must be removed and a landfill that must be capped are typical examples. The obligation is recognized at **fair value** when it is incurred, usually when the asset is placed in service. The same amount is added to the carrying amount of the related asset as the **asset retirement cost (ARC)**, so the cost of retirement is spread over the asset's life through depreciation.

Fair value is measured as the **present value** of the estimated future retirement cost, discounted at the entity's credit-adjusted risk-free rate:

$$
\text{ARO (initial)} = \frac{\text{Estimated Future Cost}}{(1 + r)^n}
$$

Panda Industries installs an offshore oil platform on January 1, Year 1. The estimated removal cost in 20 years is \$5,000,000, and the credit-adjusted risk-free rate is 6%:

$$
\text{ARO} = \frac{\$5{,}000{,}000}{(1.06)^{20}} = \$1{,}559{,}024
$$

```journal
Jan 1, Year 1
Dr. Oil platform (ARC)[a] 1,559,024
    Cr. Asset retirement obligation[l] 1,559,024
```

After initial recognition, two things happen each period. The liability grows through **accretion expense** (classified under U.S. GAAP as an operating expense, not interest expense), and the asset retirement cost is **depreciated** over the asset's useful life.

**Year 1 accretion expense:**

$$
\text{Accretion} = \$1{,}559{,}024 \times 6\% = \$93{,}541
$$

```journal
Dec 31, Year 1
Dr. Accretion expense[x] 93,541
    Cr. Asset retirement obligation[l] 93,541
```

**Year 1 depreciation of the ARC** (straight-line over 20 years):

$$
\text{Depreciation} = \frac{\$1{,}559{,}024}{20} = \$77{,}951
$$

```journal
Dec 31, Year 1
Dr. Depreciation expense[x] 77,951
    Cr. Accumulated depreciation (oil platform)[ca] 77,951
```

By the end of the asset's life, accretion has grown the liability to the full \$5,000,000 estimated removal cost, and the ARC is fully depreciated. When the platform is removed, any difference between the liability and the actual settlement cost is a **gain or loss on settlement**.

```drawing
id: FIG-FAR-00147
# The liability grows while the added cost is used up
text: A line chart over 20 years. Both lines start at $1,559,024. The liability grows by 6% a year, faster and faster, to $5,000,000 at the end of Year 20. The asset retirement cost falls by $77,951 a year, in a straight line, to zero.
slide: far/7.3/years/3
chart h=560 x=0..20 y=0..5000:1000 $ xt="0 Day one, 5 Year 5, 10 Year 10, 15 Year 15, 20 Year 20"
- line green 0,1559 1,1653 2,1752 3,1857 4,1968 5,2086 6,2212 7,2344 8,2485 9,2634 10,2792 11,2959 12,3137 13,3325 14,3525 15,3736 16,3960 17,4198 18,4450 19,4717 20,5000 at=2,3600 ;; The liability: up to $5,000,000
- line dark 0,1559 20,0 at=2.2,430 ;; The added cost: down to $0
small In thousands of dollars
[phone]
chart h=560 x=0..20 y=0..5000:1000 $ xt="0 Day one, 10 Year 10, 20 Year 20"
- line green 0,1559 1,1653 2,1752 3,1857 4,1968 5,2086 6,2212 7,2344 8,2485 9,2634 10,2792 11,2959 12,3137 13,3325 14,3525 15,3736 16,3960 17,4198 18,4450 19,4717 20,5000 at=3,3500 ;; The liability
- line dark 0,1559 20,0 at=0.6,420 ;; The added cost
small In thousands of dollars
```

Two more rules are worth remembering. Accretion is classified as an **operating expense**, not interest expense, so it is never capitalized as interest. And when the estimate of the future cost changes, the liability and the asset retirement cost are adjusted together: an increase is discounted at the **current** credit-adjusted risk-free rate, and a decrease at the **original** rate used when the obligation was first recognized.

```drawing
id: FIG-FAR-00148
# Why the two rates differ
text: Two groups. When the estimate goes up, the increase is a new layer of debt, so it is discounted at today's rate. When the estimate goes down, the decrease takes back part of the old layer, so it is discounted at the original rate.
slide: far/7.3/change/2
buckets h=220
- ![coin-sprout] The estimate goes up
  - A new layer of debt
  - __Today's rate__
- ![scissors] The estimate goes down
  - Part of the old layer comes off
  - __The original rate__
```

<RealExample logos="duke-energy" title="Work that is years away, and already a debt">

Duke Energy makes electricity, and at December 31, 2025, it had [about \$9.6 billion of asset retirement obligations](https://www.sec.gov/Archives/edgar/data/1326160/000132616026000014/R148.htm). Nearly half was for taking apart nuclear plants, and nearly half was for closing basins of coal ash, which is what is left when coal burns. Most of that work is years away, but the legal duty to do it exists now. The estimates move, too: in 2024, Duke Energy raised them by about \$1 billion, mainly because of a new federal rule on coal ash.

```drawing
id: FIG-FAR-01703
# What Duke Energy owes for work still to come
text: A bar of Duke Energy's asset retirement obligations at December 31, 2025, $9,625 million in all: $4,668 million for taking apart nuclear plants, $4,607 million for closing basins of coal ash, and $350 million of other obligations.
slide: far/7.3/hook
stack max=9625 December 31, 2025, in millions: $9,625
- gray 4668 $4,668 ;; Taking apart nuclear plants
- green 4607 $4,607 ;; Closing basins of coal ash
- gray 350 $350 ;; Other
```

</RealExample>

<RealExample logos="chevron" title="One year of a retirement obligation">

<Picture name="oil-pump" />

Chevron owes the cost of closing its oil and gas wells and taking down the equipment, and one year of that liability has nearly every step in it. During 2025, it grew from about \$12.7 billion to \$15.0 billion. Assets that Chevron bought or built brought new obligations, accretion added to the old ones, and Chevron raised its estimates. In the other direction, it finished some of the work and sold some of the assets. The amounts are from its [Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/93410/000009341026000078/R34.htm), rounded, and we grouped some of them:

```drawing
id: FIG-FAR-00149
# Chevron's asset retirement obligations in 2025
text: A running total in billions of dollars. Chevron starts 2025 with $12.7 billion. New obligations add $1.9 billion, accretion adds $0.6 billion, and higher estimates add $1.4 billion. Work that it finished and assets that it sold take off $1.6 billion. It ends the year with $15.0 billion.
slide: far/7.3/chevron/2
svg h=482
<g><column x="37" y="104" width="207" height="256" class="gray" /><text x="140" y="86" text-anchor="middle" font-weight="500">$12.7</text><text x="140" y="418" text-anchor="middle">Start</text></g>
<g><column x="317" y="66" width="207" height="38" class="green" /><text x="420" y="48" text-anchor="middle" font-weight="500">+$1.9</text><text x="420" y="418" text-anchor="middle">New</text><text x="420" y="461" text-anchor="middle">obligations</text></g>
<g><g transform="translate(0 164) scale(1 -1)"><column x="597" y="66" width="207" height="32" class="gray" /></g><text x="700" y="48" text-anchor="middle" font-weight="500">-$1.6</text><text x="700" y="418" text-anchor="middle">Settled</text><text x="700" y="461" text-anchor="middle">or sold</text></g>
<g><column x="877" y="86" width="207" height="12" class="green" /><text x="980" y="68" text-anchor="middle" font-weight="500">+$0.6</text><text x="980" y="418" text-anchor="middle">Accretion</text></g>
<g><column x="1157" y="58" width="207" height="28" class="green" /><text x="1260" y="40" text-anchor="middle" font-weight="500">+$1.4</text><text x="1260" y="418" text-anchor="middle">Higher</text><text x="1260" y="461" text-anchor="middle">estimates</text></g>
<g><column x="1437" y="58" width="207" height="302" class="gray" /><text x="1540" y="40" text-anchor="middle" font-weight="500">$15.0</text><text x="1540" y="418" text-anchor="middle">End</text></g>
<path d="M0 361.5H1680" stroke="var(--text)" stroke-width="3" />
small In billions
[phone]
table In billions | Amount
- Start | $12.7
- New obligations | 1.9
- Settled or sold | (1.6)
- Accretion | 0.6
- Higher estimates | 1.4
- (double) End | $15.0
```

</RealExample>

<MultipleChoice id="MCQ-FAR-00340">

On January 1, Year 1, Kodiak Corp. placed in service a \$4,000,000 facility that it is legally required to dismantle at the end of its 10-year useful life, at an estimated cost of \$800,000. Kodiak's credit-adjusted risk-free rate is 8%, and the present value of \$1 at 8% for 10 periods is 0.463193. Kodiak uses straight-line depreciation with no salvage value. What total amount should Kodiak report for Year 1 as accretion expense and depreciation of the asset retirement cost?

- \$29,644
  > This is accretion alone (\$370,554 × 8%). The asset retirement cost added to the facility is also depreciated, \$37,055 a year.
- \$37,055
  > This is depreciation of the asset retirement cost alone (\$370,554 ÷ 10). The liability also grows each year through accretion expense.
- [o] \$66,699
  > The obligation and the asset retirement cost start at \$370,554 (\$800,000 × 0.463193). Year 1 accretion is \$29,644 (8% of the liability), and depreciation of the cost is \$37,055 (\$370,554 ÷ 10).
- \$80,000
  > This spreads the undiscounted \$800,000 evenly over 10 years. The obligation is recognized at present value, and the cost reaches expense through depreciation of the asset retirement cost and accretion of the liability.

Kodiak records the obligation at its present value and adds the same amount to the facility:

```journal
Jan 1, Year 1
Dr. Facility (asset retirement cost)[a]   370,554
    Cr. Asset retirement obligation[l]        370,554
```

In Year 1, accretion is \$370,554 × 8% = \$29,644 and depreciation of the asset retirement cost is \$370,554 ÷ 10 = \$37,055, a total of \$66,699. The \$400,000 of depreciation on the facility's own \$4,000,000 cost is separate. Over the 10 years, accretion (\$429,446) and depreciation of the asset retirement cost (\$370,554) add up to the \$800,000 dismantling cost.

```drawing
id: FIG-FAR-01114
# Two expenses add up to the $800,000
text: A bar. The $800,000 to dismantle the facility: $370,554 (worth today: depreciated) and $429,446 (growth to come: accretion). Year 1 has $37,055 of depreciation and $29,644 of accretion.
stack max=800000 The $800,000 to dismantle the facility
- gray 370554 $370,554 ;; Worth today: depreciated
- green 429446 $429,446 ;; Growth to come: accretion
small Year 1 has $37,055 of depreciation and $29,644 of accretion.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00341">

On January 1, Year 1, Panda Industries recognized an asset retirement obligation for a storage facility with a 10-year life, using its credit-adjusted risk-free rate of 6%. At the beginning of Year 5, when the rate is 8%, Panda lowers its estimate of the removal cost, due at the end of Year 10, by \$200,000.

| Present value of \$1 for 6 periods | Factor |
|---|---:|
| At 6% | 0.704961 |
| At 8% | 0.630170 |

By what amount should Panda reduce its asset retirement obligation at the beginning of Year 5?

- \$0
  > This leaves the obligation unchanged until the facility is removed. A revised estimate of the cash flows adjusts the liability, and the asset retirement cost, when the estimate changes.
- \$126,034
  > This discounts the decrease at the current 8% rate. The current rate is used for increases, which add a new layer to the obligation; a decrease is discounted at the original rate.
- [o] \$140,992
  > A decrease in the estimated cash flows is discounted at the rate used when the obligation was first recognized: \$200,000 × 0.704961.
- \$200,000
  > This reduces the obligation by the undiscounted change. The obligation is carried at present value, so the change in it is a present value too.

Six years remain, Years 5 through 10, so the decrease is discounted for 6 periods at the original 6% rate: \$200,000 × 0.704961 = \$140,992. The liability and the asset retirement cost decrease together:

```journal
Jan 1, Year 5
Dr. Asset retirement obligation[l] 140,992
    Cr. Storage facility (asset retirement cost)[a] 140,992
```

From Year 5 on, accretion is computed on the reduced liability, and depreciation on the reduced asset retirement cost.

</MultipleChoice>

#### Conditional Asset Retirement Obligations {/* #conditional-asset-retirement-obligations */}

Some retirement obligations are certain to exist but uncertain in timing or method. A building with asbestos is the classic case: the law requires special handling of the asbestos whenever the building is renovated or demolished, but the owner may not know when that will be. Asset retirement obligation rules call this a **conditional asset retirement obligation**. The condition is about when and how the company will settle, not whether it must, because the legal duty already exists. So the company recognizes the liability at fair value when it is incurred if the fair value can be reasonably estimated. Uncertainty about timing is built into the measurement, usually by weighting each possible settlement date by its probability in an expected present value, rather than being a reason to wait.

When the company lacks the information to estimate fair value, for example because it cannot estimate the range of possible settlement dates, it recognizes no liability yet. It discloses the obligation and the reasons its fair value cannot be reasonably estimated, and it recognizes the liability in the first period in which a reasonable estimate can be made.

<RealExample logos="chevron" title="An obligation with no date, and so no amount">

Chevron's [Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/93410/000009341026000078/R34.htm) gives this reason for having recorded no significant AROs on its downstream assets: "indeterminate settlement dates for the asset retirements prevent estimation of the fair value of the associated ARO."

</RealExample>

<Picture name="asbestos" />

Grizzly Inc. owns a warehouse whose asbestos will cost \$100,000 to remove. It estimates a 60% chance that it will demolish the warehouse in 10 years and a 40% chance that it will do so in 20 years. At its 6% credit-adjusted risk-free rate, the present value factors are 0.558395 for 10 periods and 0.311805 for 20 periods, so the obligation is \$100,000 × (0.6 × 0.558395 + 0.4 × 0.311805) = \$45,976.

<MultipleChoice id="MCQ-FAR-00342">

On January 1, Year 1, Kodiak Corp. bought a building for \$3,000,000. If the building is demolished, the law requires removal of its asbestos, at an estimated cost of \$200,000. Kodiak estimates a 40% probability of demolition in 10 years and 60% in 20 years. At its credit-adjusted risk-free rate of 7%, the present value of \$1 is 0.508349 for 10 periods and 0.258419 for 20 periods. What amount should Kodiak recognize as an asset retirement obligation on January 1, Year 1?

- \$0
  > This waits until the demolition date is known. The legal duty to remove the asbestos already exists; uncertainty about when Kodiak will settle it is built into the measurement.
- \$51,684
  > This discounts the cost from the most likely date only, 20 years. The expected present value weights each possible settlement date by its probability.
- [o] \$71,678
  > The probability-weighted present value of the removal cost: \$200,000 × (0.4 × 0.508349 + 0.6 × 0.258419).
- \$200,000
  > This records the undiscounted removal cost. An asset retirement obligation is measured at fair value, the present value of the expected cost.

The obligation is a conditional asset retirement obligation: Kodiak must remove the asbestos, and only the timing is uncertain. Because Kodiak can estimate the possible dates and their probabilities, it measures fair value as an expected present value: \$200,000 × 0.508349 × 40% = \$40,668, plus \$200,000 × 0.258419 × 60% = \$31,010, for \$71,678. Kodiak adds the same amount to the building's carrying amount as an asset retirement cost.

```drawing
id: FIG-FAR-01116
# Two possible dates, each weighted by its chance
text: A table. $200,000, worth today, In 10 years: $101,670; In 20 years: $51,684. The chance, In 10 years: 40%; In 20 years: 60%. Weighted, In 10 years: $40,668; In 20 years: $31,010. The obligation is the two together: $71,678.
table Demolished | In 10 years | In 20 years
- $200,000, worth today | $101,670 | $51,684
- The chance | 40% | 60%
- (total) Weighted | $40,668 | $31,010
small The obligation is the two together: $71,678.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00343">

The law requires Polar Co. to remove the asbestos in its museum building if the building is ever demolished or renovated. Polar intends to preserve the building indefinitely and has no basis for estimating when, if ever, that will happen. How should Polar account for the removal obligation in its Year 1 financial statements?

- [o] Disclose it and why its fair value cannot be estimated
  > A conditional obligation whose fair value cannot be reasonably estimated is not recognized yet, but the entity discloses the obligation and the reasons. It is recognized once an estimate can be made.
- Accrue the low end of the range of possible removal costs
  > This applies the loss contingency rule for a range of estimates. An asset retirement obligation is measured at fair value, and without an estimate of timing no fair value can be estimated.
- Recognize the present value assuming the earliest possible date
  > Without a basis for estimating the possible settlement dates, no fair value can be measured, so no liability is recognized. Picking a date does not produce a reasonable estimate.
- Neither recognize nor disclose it until the timing is known
  > The obligation exists even though it is not recognized. Polar must disclose it and the reasons its fair value cannot be reasonably estimated.

A conditional asset retirement obligation is recognized when its fair value can be reasonably estimated. Polar cannot estimate the range of possible settlement dates, so it recognizes no liability in Year 1. It discloses the obligation and the reasons its fair value cannot be estimated, and it recognizes the liability in the first period in which it has enough information to make a reasonable estimate.

</MultipleChoice>

---

## Contingencies and Commitments {/* #contingencies */}

Some obligations are uncertain. A lawsuit may or may not be lost, a guaranteed loan may or may not go unpaid, and products already sold will need some repairs under warranty. These **contingencies** are accrued only when a loss is probable and can be reasonably estimated, and otherwise are disclosed or ignored depending on how likely the loss is, while **commitments** such as noncancelable purchase contracts are generally disclosed but not recorded. The rules are in [Contingencies](./contingencies.md), and warranties, premium offers, and a review exercise based on year-end supporting documents are in [Commitments and Warranties](./commitments-and-warranties.md).

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| **Current vs. noncurrent classification** | Current if due within one year or the operating cycle, whichever is longer; short-term debt stays noncurrent only with intent and demonstrated ability to refinance long-term before issuance |
| **Trade accounts payable** | Record gross (reducing Inventory on early payment under perpetual) or net (expensing missed discounts as Purchase discounts lost); reconcile subledger to GL for cutoff and vendor debit balances |
| **Notes, dividends, and accrued liabilities** | Accrue interest through year-end; dividends become a liability on the declaration date; accrue earned wages, bonuses, and taxes in the period incurred |
| **Sales and payroll taxes** | Sales taxes and employee withholdings are liabilities, not revenue or expense; employer FICA and unemployment taxes are payroll tax expense |
| **Compensated absences** | Accrue vacation when earned, vested or accumulating, probable, and estimable; sick pay is accrued only if vested (otherwise optional when accumulating) |
| **Self-insurance** | No accrual for future uninsured losses; accrue only losses from events that have already occurred (including IBNR claims) |
| **Exit or disposal activities** | Recognize one-time termination benefits at communication date (or ratably if service exceeds 60-day minimum retention); voluntary benefits at employee acceptance; future operating losses, relocation, and consulting only when incurred |
| **Asset retirement obligations** | Recognize initial PV at credit-adjusted risk-free rate as ARO liability and capitalize ARC; record accretion as operating expense (not interest) and depreciate ARC; upward revisions use current rate, downward revisions use original rate |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00344">

Panda Industries' liabilities at December 31, Year 2, included the following:

| Liability | Amount |
|---|---:|
| Accounts payable | \$90,000 |
| Note payable to a bank, due February 15, Year 3 | 500,000 |
| Term loan, payable in four annual installments of \$60,000 beginning September 30, Year 3 | 240,000 |
| Interest accrued on the note and the term loan | 10,000 |

On January 20, Year 3, Panda issued common stock for \$300,000 to refinance the note, and it repaid the note at maturity with the stock proceeds and \$200,000 of cash from operations. Panda issued its Year 2 financial statements on March 5, Year 3. What amount should Panda report as total current liabilities in its December 31, Year 2, balance sheet?

- \$160,000
  > This excludes the whole \$500,000 note. Only the \$300,000 refinanced with the stock proceeds is excluded; the \$200,000 paid with cash from operations stays current.
- \$300,000
  > This treats the whole term loan as noncurrent. The \$60,000 installment due September 30, Year 3, is the current portion of long-term debt.
- \$350,000
  > This leaves out the \$10,000 of accrued interest. Interest owed at year-end is a current liability, even though it is not part of the debt's principal.
- [o] \$360,000
  > Accounts payable (\$90,000), the \$200,000 of the note not refinanced, the \$60,000 term loan installment due in Year 3, and \$10,000 of accrued interest.

Issuing equity securities after year-end, but before the statements are issued, to replace a short-term obligation demonstrates the ability to refinance it, so \$300,000 of the note is excluded from current liabilities. It is still a liability at December 31, Year 2, and is reported as noncurrent, not in equity. The \$200,000 paid with current assets stays current. Current liabilities are \$90,000 + \$200,000 + \$60,000 + \$10,000 = \$360,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00345">

Polar Co., which uses the gross method, began operations on December 1, Year 1. In December, it bought merchandise for \$200,000, terms 2/10, n/30, returned \$10,000 of it before paying for it, and paid \$120,000 of invoices within the discount period for \$117,600. It expects to take the discount on the rest. Merchandise of \$5,000, shipped FOB destination on December 30 and unrecorded, arrived on January 3, Year 2. What amount should Polar report as accounts payable in its December 31, Year 1, balance sheet?

- [o] \$70,000
  > The \$200,000 of invoices less the \$10,000 return and the \$120,000 of invoices paid. Under the gross method, the payable stays at invoice price until it is paid.
- \$72,400
  > This reduces the payable only by the \$117,600 of cash paid. Paying within the discount period settles the full \$120,000 of invoices; the \$2,400 difference is purchase discounts.
- \$75,000
  > This adds the merchandise shipped FOB destination. Title passes when the goods arrive on January 3, so Polar owes nothing for them at year-end.
- \$80,000
  > This ignores the \$10,000 return. Returning goods for credit before paying reduces the amount Polar owes the supplier.

Under the gross method, Polar recorded the purchases at \$200,000, and the payable stays at invoice price until it is settled, whatever Polar expects to pay. The return removes \$10,000, and the payments settle \$120,000 of invoices (\$117,600 in cash and \$2,400 of purchase discounts), leaving \$70,000. The FOB destination shipment belongs to the seller until it arrives, so it is a Year 2 purchase.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00346">

On October 1, Year 1, Kodiak Corp. signed a \$50,000, nine-month, 8% note with principal and interest due at maturity. On December 15, it declared a \$30,000 cash dividend, payable January 15, Year 2, and a 5% stock dividend with a fair value of \$25,000. Undeclared dividends in arrears on its cumulative preferred stock totaled \$40,000. What total amount should Kodiak report as current liabilities for these items in its December 31, Year 1, balance sheet?

- [o] \$81,000
  > The \$50,000 note, three months of accrued interest (\$50,000 × 8% × 3/12 = \$1,000), and the \$30,000 cash dividend.
- \$83,000
  > This accrues all nine months of interest, \$3,000. Interest accrues with time, and only three months had passed by December 31.
- \$106,000
  > This adds the \$25,000 stock dividend. A stock dividend is settled in Kodiak's own shares, not with assets, so it stays in equity.
- \$121,000
  > This adds the \$40,000 of dividends in arrears. They are not a liability until the board declares them, so they are only disclosed.

The note is due July 1, Year 2, within one year, so it is current, along with three months of interest, \$1,000. The cash dividend became a liability when it was declared. The stock dividend distributable is equity, and dividends in arrears are disclosed, not recorded. The total is \$50,000 + \$1,000 + \$30,000 = \$81,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00347">

In preparing its December 31, Year 1, balance sheet, Polar Co. identified the following items, none of which it has recorded:

| Item | Amount |
|---|---:|
| Legal services performed in December, Year 1, to be billed in January, Year 2 | \$8,000 |
| Electricity bill for December, Year 1, and January, Year 2, with equal use each month, to be received in February, Year 2 | 6,000 |
| Purchase order issued December 28, Year 1, for office supplies to be delivered in January, Year 2 | 4,000 |
| Equipment maintenance approved by the board, to be done in January, Year 2 | 9,000 |

What amount should Polar report as accrued liabilities for these items in its December 31, Year 1, balance sheet?

- [o] \$11,000
  > The \$8,000 of legal services received in December plus the December half of the electricity bill, \$3,000.
- \$14,000
  > This accrues the whole two-month electricity bill. Only December's electricity was used in Year 1; January's is an expense and a liability of Year 2.
- \$15,000
  > This adds the purchase order. An order for supplies not yet delivered is a commitment, not a liability, because Polar has received nothing.
- \$20,000
  > This adds the planned maintenance. A plan to spend money in the future is not a present obligation; nothing has been received, and no past event obligates Polar.

Accrued liabilities are costs incurred but not yet paid. Polar received \$8,000 of legal services and \$3,000 of electricity (\$6,000 × 1/2) in December, so it accrues \$11,000, even though neither bill has arrived. The purchase order and the planned maintenance relate to goods and services Polar has not yet received.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00348">

Sloth Security's December, Year 1, receipts of \$318,000 from sales included 6% sales tax. Gross wages for December were \$100,000, from which Sloth withheld \$15,000 of federal income tax and employee FICA at 7.65%, which it must match. It owes no unemployment taxes. It paid the net wages on December 31 and will remit all taxes and withholdings in January, Year 2. What total amount should Sloth report as liabilities for sales taxes and payroll in its December 31, Year 1, balance sheet?

- \$30,300
  > This leaves out the sales tax. Sloth collects the tax for the state, so it is a liability until remitted, never revenue.
- \$40,650
  > This leaves out the employer's matching FICA. Sloth owes its own \$7,650 of FICA as well as the \$7,650 it withheld from employees.
- [o] \$48,300
  > Sales tax of \$18,000 (\$318,000 - \$318,000 ÷ 1.06), income tax withheld of \$15,000, and employee and employer FICA of \$7,650 each.
- \$49,380
  > This takes 6% of the total receipts, \$19,080. The receipts include the tax, so sales are \$318,000 ÷ 1.06 = \$300,000 and the tax is \$18,000.

Sales were \$318,000 ÷ 1.06 = \$300,000, so Sloth owes \$18,000 of sales tax. Payroll adds the \$15,000 of income tax withheld, the \$7,650 of employee FICA withheld, and Sloth's own \$7,650 of matching FICA, for \$30,300. The total is \$18,000 + \$30,300 = \$48,300. Only the employer's FICA is an expense; the rest is held for the government.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00349">

Kodiak Corp. paid nine employees \$6,000 each for December, Year 1. Before December, eight had each earned \$66,000 that year, and the ninth, hired in November, had earned \$5,000. Kodiak pays employer FICA at 7.65%, FUTA at 0.6% of the first \$7,000 of each employee's annual wages, and SUTA at 2.0% of the first \$10,000. No employee has reached the Social Security wage base. What amount should Kodiak report as payroll tax expense for December, Year 1?

- \$112
  > This counts only the unemployment taxes, as if FICA were only withheld from employees. Kodiak's matching FICA is its own tax and part of payroll tax expense.
- \$4,131
  > This assumes every employee has passed the unemployment wage bases. The new employee had earned only \$5,000 before December, below both bases.
- \$4,183
  > This applies the \$7,000 FUTA wage base to SUTA as well. The state's base is \$10,000, so \$5,000 of the new employee's December wages is subject to SUTA.
- [o] \$4,243
  > Employer FICA of \$4,131 (\$54,000 × 7.65%), FUTA of \$12 on the new employee's last \$2,000 below the \$7,000 base, and SUTA of \$100 on \$5,000 below the \$10,000 base.

FICA applies to all \$54,000 of December wages: \$4,131. The eight longtime employees passed both unemployment wage bases long ago, so only the new employee's wages are subject to unemployment taxes, up to the rest of each base. FUTA is 0.6% × (\$7,000 - \$5,000) = \$12, and SUTA is 2.0% × (\$10,000 - \$5,000) = \$100. Payroll tax expense is \$4,131 + \$12 + \$100 = \$4,243.

```drawing
id: FIG-FAR-01123
# Unemployment tax reaches only the new employee's wages
text: Bars to compare. FUTA: 0.6% of the first $7,000: $5,000 (before December), $2,000 ($12 of tax) and Over the base. SUTA: 2.0% of the first $10,000: $5,000 (before December) and $5,000 ($100 of tax). FICA on all nine employees' $54,000 adds $4,131.
stack max=11000 FUTA: 0.6% of the first $7,000
- gray 5000 $5,000 ;; Before December
- green 2000 $2,000 ;; $12 of tax
- (hatch) 4000 Over the base
stack max=11000 SUTA: 2.0% of the first $10,000
- gray 5000 $5,000 ;; Before December
- green 5000 $5,000 ;; $100 of tax
- (hatch) 1000
small FICA on all nine employees' $54,000 adds $4,131.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00350">

Grizzly Inc. self-insures its employees' medical costs. At December 31, Year 1, it has gathered the following information:

| Item | Amount |
|---|---:|
| Vested vacation days earned but not taken | \$24,000 |
| Unused sick days, which Grizzly pays in cash when an employee leaves | 8,000 |
| Medical claims submitted by employees but not yet paid | 15,000 |
| Estimated claims for medical care received in Year 1 but not yet submitted | 10,000 |
| Expected medical claims for care in Year 2 | 30,000 |

Payment of each item is probable and reasonably estimable. What total amount should Grizzly report as liabilities for these items in its December 31, Year 1, balance sheet?

- \$32,000
  > This records no self-insurance liability, as if self-insurance never created one. Claims for care already received are accrued, whether submitted or not.
- \$47,000
  > This leaves out the \$10,000 of claims incurred but not reported. The care was received in Year 1, so the claims are accrued even though they have not been submitted.
- \$49,000
  > This leaves out the sick pay. The exception for sick pay covers only days that accumulate without vesting; days paid in cash when an employee leaves vest and must be accrued.
- [o] \$57,000
  > Vested vacation (\$24,000), vested sick pay (\$8,000), submitted claims (\$15,000), and claims incurred but not reported (\$10,000).

Vested vacation and vested sick pay meet all four conditions for accrual, so both are compensated absence liabilities: \$32,000. A self-insurer accrues claims for loss events that have occurred, reported or not: \$25,000. Claims for care in Year 2 relate to events that have not happened, so they are not a liability. The total is \$32,000 + \$25,000 = \$57,000.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00351">

On December 31, Year 1, Panda Industries closed an office and stopped using a non-cancelable contract that now provides no benefit. Three payments of \$40,000 remain, due each December 31 from Year 2 through Year 4. Panda also expects to pay \$30,000 in March, Year 2, to move the office's equipment. Its credit-adjusted risk-free rate is 7%.

| Present value of an annuity of \$1, 3 periods at 7% | Factor |
|---|---:|
| Ordinary annuity | 2.624316 |
| Annuity due | 2.808018 |

What amount should Panda report as a liability for these exit costs in its December 31, Year 1, balance sheet?

- [o] \$104,973
  > The fair value of the remaining contract payments at the cease-use date: \$40,000 × 2.624316. The payments are due at the end of each year, so the ordinary annuity factor applies.
- \$112,321
  > This uses the annuity due factor, as if the first payment were due on December 31, Year 1. The first payment is due a year after the cease-use date.
- \$120,000
  > This records the undiscounted payments. Exit cost rules measure the liability at fair value, generally the present value of the remaining payments.
- \$134,973
  > This adds the \$30,000 relocation. Other exit costs, such as moving equipment, are recognized when incurred, in March, Year 2.

Contract costs that continue after the cease-use date with no economic benefit are recognized at that date at fair value: \$40,000 × 2.624316 = \$104,973. The relocation cost is recognized when it is incurred in Year 2. In Year 2, the liability grows by accretion expense of 7%, \$7,348, before the first payment.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00352">

On January 1, Year 1, Bear Co. recognized an asset retirement obligation for a mine with a 10-year life, using its credit-adjusted risk-free rate of 8%. At the beginning of Year 4, when the rate is 6%, new regulations raise Bear's estimate of the reclamation cost, due at the end of Year 10, by \$120,000.

| Present value of \$1 | At 6% | At 8% |
|---|---:|---:|
| 7 periods | 0.665057 | 0.583490 |
| 10 periods | 0.558395 | 0.463193 |

By what amount should Bear increase its asset retirement obligation at the beginning of Year 4?

- \$0
  > This waits until the reclamation is performed. A revised estimate of the cash flows adjusts the obligation, and the asset retirement cost, in the period the estimate changes.
- \$67,007
  > This discounts the increase over the mine's full 10-year life. Seven years remain, Years 4 through 10, so the increase is discounted for 7 periods.
- \$70,019
  > This discounts the increase at the original 8% rate, the rule for a decrease. An increase adds a new layer to the obligation, measured at the current rate.
- [o] \$79,807
  > An increase in the estimated cash flows is discounted at the current credit-adjusted risk-free rate for the 7 remaining periods: \$120,000 × 0.665057.

An upward revision is a new layer of the obligation, so it is measured at the current credit-adjusted risk-free rate of 6%, over the 7 years left until reclamation: \$120,000 × 0.665057 = \$79,807. Bear adds the same amount to the mine's asset retirement cost and depreciates it over the remaining 7 years. A downward revision would be discounted at the original 8% rate.

```drawing
id: FIG-FAR-01126
# The direction of the change picks the rate
text: A table. Which rate, $120,000 more: Today's 6%; $120,000 less: The original 8%. The liability, $120,000 more: Up $79,807; $120,000 less: Down $70,019.
table | $120,000 more | $120,000 less
- Which rate | Today's 6% | The original 8%
- (total) The liability | __Up $79,807__ | Down $70,019
[phone]
table $120,000 | More | Less
- Which rate | Today's 6% | The // original 8%
- (total) Liability | __Up $79,807__ | Down // $70,019
```

</MultipleChoice>
