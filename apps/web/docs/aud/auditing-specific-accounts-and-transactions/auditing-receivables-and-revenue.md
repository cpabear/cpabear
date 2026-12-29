---
uid: aud-auditing-receivables-and-revenue
description: "Auditing revenue and receivables: revenue cycle controls, cutoff, confirmations, and the allowance. Free AUD chapter with practice questions."
---

# Auditing Receivables and Revenue

Revenue is usually the largest number on the income statement and the one management is most tempted to inflate, which is why auditing standards presume a risk of fraud in revenue recognition. Receivables travel with revenue: a fictitious sale leaves behind a fictitious receivable. This chapter starts with the controls in the revenue cycle, then explains the fraud presumption and the substantive procedures that respond to it: tests in both directions, cutoff, confirmation of receivables, and evaluation of the allowance for credit losses.

---

## Controls in the Revenue Cycle {/* #controls-in-the-revenue-cycle */}

A well-controlled revenue cycle splits the work so that no one person can both create a sale and hide its effects.

| Function | Responsibility |
|---|---|
| **Sales order** | Receives the customer's order and prepares a sales order |
| **Credit approval** | Approves credit before goods are shipped |
| **Shipping** | Ships only approved orders and prepares the **bill of lading** (the shipping document) |
| **Billing** | Invoices the customer by matching the sales order to the shipping document |
| **Accounts receivable** | Maintains the subsidiary ledger of customer balances |
| **Cash receipts** | Opens the mail and prepares a **remittance list** of payments received |
| **General accounting** | Posts to the general ledger and reconciles it to the subsidiary ledger |

When payments arrive, the person opening the mail lists them on the remittance list. The checks go to the cashier for deposit intact each day, a copy of the list goes to accounts receivable for posting to customer accounts, and another copy goes to general accounting to compare against the deposit. Because the person who handles the cash never records it, a theft would show up as a difference between the deposit and the postings. Without this split, an employee could steal payments and hide the theft by lapping (see [Auditing Cash and Investments](./auditing-cash-and-investments.md)).

```drawing
# One payment, and three records to compare
text: What happens when a customer's check comes in the mail. The check goes to the cashier, who deposits it that day. One copy of the remittance list goes to accounts receivable, which posts it to the customer's account. Another copy goes to general accounting, which compares it with the deposit.
cards h=220
- ![cash-chest] The check ;; The cashier // deposits it
- ![ledger] A copy of the // remittance list ;; Accounts receivable // posts it
- ![magnifier] Another copy // of that list ;; General accounting // compares it with // the deposit
```

The same logic applies to write-offs. Writing off an uncollectible account should be approved by someone independent of both cash receipts and accounts receivable, typically in the treasurer's office. Otherwise an accounts receivable clerk at Polar Inc. could write off a customer's balance, then pocket the customer's payment when it arrives, and no one would notice the missing cash.

<MultipleChoice id="MCQ-AUD-00682">

At Polar Inc., one employee opens the mail containing customer payments and also maintains the accounts receivable subsidiary ledger, including recording write-offs of uncollectible accounts. The auditor is concerned that this employee could keep a customer's payment and conceal the theft by writing off the customer's balance. Which control would best address this risk?

- [o] Treasurer's office approval of each write-off before posting
  > An approver independent of cash and receivables reviews each write-off, so the employee cannot clear a customer's balance alone. Without the write-off, the stolen payment would leave the balance open, and the theft would surface when the customer is billed again.
- Reconciling the subsidiary ledger to the general ledger each month
  > The write-off is posted to both the subsidiary ledger and the general ledger control account, so the two still agree. The reconciliation catches posting errors, not an improper write-off.
- Independent mailing of monthly statements to all customers
  > The customer paid and sees a zero balance, which is what it expects, so it has no reason to complain. Independent statements help expose lapping, where a payment is credited late, not a write-off that clears the balance.
- Credit approval by the credit department before shipment
  > Credit approval reduces sales to customers who cannot pay. It does nothing to stop an employee from writing off an account that the customer has already paid.

The scheme works because one person can both reach the cash and remove the customer's balance from the records. The control that breaks it is independent authorization of write-offs, typically in the treasurer's office, by someone who handles neither cash receipts nor the receivables records. The stronger fix is to segregate the duties themselves: someone outside accounts receivable opens the mail and lists the payments, so the receivables employee never touches the cash.

</MultipleChoice>

---

## Revenue Is a Presumed Fraud Risk {/* #revenue-is-a-presumed-fraud-risk */}

Under AU-C 240 (AICPA) and AS 2401 (PCAOB), the auditor presumes that there are **risks of material misstatement due to fraud in revenue recognition**. The auditor identifies which types of revenue, transactions, or assertions give rise to that risk. Common schemes include recording fictitious sales, recognizing revenue before control transfers to the customer, bill-and-hold arrangements that do not meet the criteria, and side agreements that give customers rights of return the contract does not show. The presumption can be overcome, for example when an entity has a single, simple type of revenue such as rent from one property, but the auditor must document the reasons.

The response typically combines several procedures: confirming contract terms (including the absence of side agreements) with customers, testing cutoff, examining credit memos and returns recorded after year-end, and analytical procedures such as revenue by month, gross margin, and days sales outstanding. A spike in revenue in the last week of the year, followed by heavy returns in January, is the pattern to look for.

Say that customers return \$40,000 to \$60,000 of Grizzly Inc.'s goods a month for the last three months of the year, and \$410,000 in January. The auditor asks why so much is coming back now: customers may have been pushed to buy too early, or promised in a side agreement that they could send back what they did not sell.

```drawing
# January's returns raise a question about December's sales
text: Four columns for the goods returned to Grizzly Inc. each month: $40,000 in October, $50,000 in November, $60,000 in December, and $410,000 in January.
slide: aud/10.4/whole/2
columns h=340 $
- Oct. | 40000
- Nov. | 50000
- Dec. | 60000
- green Jan. | 410000
```

<MultipleChoice id="MCQ-AUD-00683">

An auditor presumes that there are risks of material misstatement due to fraud in revenue recognition. For which of the following entities could the auditor most likely conclude that the presumption is overcome?

- A software company that sells multiyear licenses with bundled support
  > Bundled licenses and support require judgments about separate obligations and timing, which create room to shift revenue between periods. The presumption stands.
- A manufacturer that sells to distributors with broad rights of return
  > Rights of return, including those granted in side agreements, are a common way to inflate revenue. The presumption stands.
- [o] A company whose only revenue is rent from a single leased building
  > A single, simple type of revenue, such as rent from one property, leaves little room for manipulation. The auditor may conclude that the presumption is overcome and must document the reasons.
- A retailer whose sales rose sharply in the last week of the year
  > A revenue spike at year-end is a warning sign of exactly the fraud the presumption addresses, so it calls for more work, not less.

Under AU-C 240 and AS 2401, the auditor presumes risks of fraud in revenue recognition and identifies which types of revenue, transactions, or assertions give rise to them. The presumption can be overcome only in limited cases, such as an entity with a single, simple type of revenue like rent from one property, and the auditor must document the reasons. Complex arrangements, rights of return, and year-end spikes are reasons to keep the presumption and design responses such as cutoff tests and confirmation of contract terms.

</MultipleChoice>

### Bill-and-Hold Arrangements {/* #bill-and-hold-arrangements */}

In a bill-and-hold arrangement, the seller bills the customer for goods but keeps them in its own warehouse until the customer asks for delivery. Such arrangements have legitimate uses, such as a customer that has bought ahead but has no room to store the goods yet. They are also a classic way to pull next year's sales into this year, because the goods never leave the building.

Under ASC 606, the seller recognizes revenue on a bill-and-hold arrangement only when the customer has obtained control of the goods, which requires all four of these:

1. The reason for the arrangement is substantive, for example because the customer requested it.
2. The goods are identified separately as belonging to the customer.
3. The goods are ready for physical transfer to the customer.
4. The seller cannot use the goods or direct them to another customer.

The auditor tests each criterion with evidence from outside the sales records. It reads the customer's written request and the contract, inspects the goods to see that they are finished, set apart, and tagged with the customer's name, confirms the terms directly with the customer, and checks that the goods were later delivered and paid for. An arrangement proposed by the seller's sales staff to meet a target, or goods still mixed into general stock, means the revenue belongs in a later period.

<Logos of="sunbeam" />

The SEC found that in 1997 Sunbeam, which made grills, blankets, and mixers, told stores that they could buy now, pay later, and leave the goods with it. Sunbeam paid for the storage, the shipping, and the insurance, the stores could send the goods back, and it recorded them all as sales, \$14 million of them in the second quarter. The SEC's [2001 order](https://www.sec.gov/litigation/admin/33-7976) said that the second quarter's transactions "were little more than projected orders disguised as sales." Sunbeam settled without admitting or denying the findings. The rules were older than ASC 606, but the test is much the same: by the SEC's account, the arrangement was the seller's idea, and the seller kept the risk.

**Example.** On December 28, Panda Industries billed Cub Entertainment \$300,000 for display units. Cub's letter asks Panda to hold the units until its new store opens in March. The auditor finds the units finished, crated, tagged for Cub, and stored apart from other stock, and Panda's contract bars it from selling them to anyone else. The arrangement meets all four criteria, so Panda may recognize revenue for the units in December.

<MultipleChoice id="MCQ-AUD-00684">

In testing Panda Industries' Year 1 revenue, the auditor examines four bill-and-hold sales that Panda recorded in late December. In each case the customer has been billed and the goods remain in Panda's warehouse at year-end. For which arrangement may Panda recognize revenue in Year 1?

- Units the customer asked Panda to hold, still awaiting final assembly
  > Goods must be ready for physical transfer to the customer. Units that still need assembly are not, so revenue waits until they are finished and the other criteria are met.
- Units held at the request of Panda's sales manager to meet a quota
  > The reason for the arrangement must be substantive, such as the customer's request. A hold arranged by Panda's own sales staff to meet a target is the kind of scheme the fraud presumption addresses.
- Units the customer asked Panda to hold, used to fill other orders as needed
  > Goods that Panda can ship to other customers are neither identified as this customer's nor beyond Panda's control, so the customer has not obtained control.
- [o] Units the customer asked Panda to hold, finished and set aside for it
  > The customer requested the arrangement, and the units are finished and set aside as the customer's, so they are ready for transfer and not available to fill other orders.

Under ASC 606, revenue on a bill-and-hold arrangement is recognized only when the customer obtains control, which requires a substantive reason for the arrangement (such as the customer's request), goods identified separately as the customer's, goods ready for physical transfer, and no ability for the seller to use the goods or direct them to another customer. Only the finished units set aside for the customer meet all four. The auditor would support that conclusion by reading the customer's request, inspecting the goods, and confirming the terms with the customer.

</MultipleChoice>

---

## Testing in Both Directions {/* #testing-in-both-directions */}

The direction of a test determines which assertion it addresses.

- **Vouching** starts with a recorded entry and works back to the source documents. Selecting sales from the sales journal and examining the related customer orders and shipping documents tests **occurrence**: did the recorded sale really happen?
- **Tracing** starts with source documents and works forward to the records. Selecting bills of lading from the shipping department's file and tracing them to the sales journal tests **completeness**: was every shipment recorded?

Say that Grizzly Inc.'s sales journal for December lists three sales, of \$18,000, \$25,000, and \$40,000, and its shipping log lists three shipments, of \$18,000, \$25,000, and \$12,000. A sample from the journal can find the \$40,000 sale that never shipped, and a sample from the log can find the \$12,000 shipment that was never recorded. Neither test can find what the other one does.

```drawing
# Each direction finds a different error
text: Two papers side by side, Grizzly's sales journal and its shipping log for December. The $18,000 and $25,000 sales are in both. Vouching from the journal to the log finds a $40,000 sale with no shipment, an occurrence error. Tracing from the log to the journal finds a $12,000 shipment with no sale, a completeness error.
slide: aud/10.4/both
svg h=520 w=1680
<rect x="4" y="4" width="500" height="500" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="1176" y="4" width="500" height="500" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<text x="44" y="70" font-weight="500">Sales journal</text><path class="gr" d="M44 104H464" />
<text x="1216" y="70" font-weight="500">Shipping log</text><path class="gr" d="M1216 104H1636" />
<text x="464" y="180" text-anchor="end">$18,000</text><text x="1636" y="180" text-anchor="end">$18,000</text>
<text x="464" y="270" text-anchor="end">$25,000</text><text x="1636" y="270" text-anchor="end">$25,000</text>
<text x="464" y="360" text-anchor="end">$40,000</text><text x="1216" y="360" style="fill:var(--quiet)">Never shipped</text>
<text x="44" y="450" style="fill:var(--quiet)">Never recorded</text><text x="1636" y="450" text-anchor="end">$12,000</text>
<arrow x="540" y="313" height="70" width="600" class="green" text="Vouching: occurrence" />
<arrow x="540" y="403" height="70" width="600" class="gray" way="back" text="Tracing: completeness" />
<text x="840" y="180" text-anchor="middle" class="ax">In both</text><text x="840" y="270" text-anchor="middle" class="ax">In both</text>
[phone]
table | Sales // journal | Shipping // log
- In both | $18,000 | $18,000
- In both | 25,000 | 25,000
- __Vouching__ finds | 40,000 | None
- __Tracing__ finds | None | 12,000
list plain
- Vouching, from the journal to the log, tests occurrence
- Tracing, from the log to the journal, tests completeness
```

:::tip[Exam Tip]

Ask where the sample came from. A sample drawn from the **journal or ledger** can only test whether recorded items are valid (occurrence or existence). A sample drawn from **source documents** outside the accounting records can test whether anything was left out (completeness).

:::

<MultipleChoice id="MCQ-AUD-00685">

In auditing Panda Industries' revenue for Year 1, the auditor selects a sample of bills of lading from the shipping department's file for the year and traces each one to the related sales invoice and to an entry in the sales journal. Which assertion about sales does this procedure most directly test?

- Classification
  > Classification is about whether sales are recorded in the proper accounts. Tracing a shipment to the sales journal shows that it was recorded, not that the account was right.
- [o] Completeness
  > The sample starts with shipments, outside the accounting records, and looks for each one in the sales journal. A shipment that cannot be found there is an unrecorded sale.
- Occurrence
  > Occurrence is tested in the other direction: starting with recorded sales in the journal and vouching them back to shipping documents and customer orders.
- Valuation
  > Valuation concerns whether the resulting receivables are collectible and properly measured, which the auditor tests with the aging schedule and collections after year-end, not by tracing shipments.

The direction of a test decides the assertion. Starting from source documents (here, bills of lading) and tracing forward into the records tests completeness: was every shipment recorded as a sale? Starting from the records and vouching back to source documents tests occurrence: did each recorded sale really happen? A sample drawn from the sales journal can never reveal a sale that was left out of it.

</MultipleChoice>

---

## Cutoff {/* #cutoff */}

Cutoff testing checks that sales near year-end are recorded in the right period. Under ASC 606, revenue from selling goods is recognized when control passes to the customer, which for shipped goods often depends on the shipping terms: FOB shipping point usually transfers control at shipment, and FOB destination at delivery. The auditor examines shipping documents for the last few days before and the first few days after year-end and compares them to the dates and terms of the recorded sales. The auditor also reviews credit memos and returns recorded after year-end, since a large return in January may reveal a December sale that should not have been recorded.

If Cub Entertainment shipped goods FOB shipping point on January 2 but recorded the sale on December 30, revenue and receivables are overstated at year-end.

Goods that leave in December can be recorded too early, too. If Cub ships goods FOB destination on December 30 and records the sale that day, and the truck arrives on January 2, control passes in January, and the sale belongs in the new year.

```drawing
# Both sales are recorded in December, and both belong in January
text: Two timelines across year-end. Under FOB shipping point, Cub records a sale on December 30 and ships the goods on January 2, when control passes. Under FOB destination, Cub records the sale and ships the goods on December 30, and control passes on January 2, when the truck arrives. Both sales belong in Year 2.
slide: aud/10.4/cutoff/3
cap FOB shipping point
timeline pad=0 0..8
- year gray 0..4 Year 1
- year gray 4..8 Year 2
- 2.2 w=460 December 30 ;; Recorded as a sale
- 5.8 w=460 January 2 ;; __Control passes__ on shipment
cap FOB destination
timeline pad=0 0..8
- year gray 0..4 Year 1
- year gray 4..8 Year 2
- 2.2 w=460 December 30 ;; Recorded, and shipped
- 5.8 w=460 January 2 ;; __Control passes__ on delivery
```

<Logos of="computer-associates" />

The dates on the paper can be false as well. In 2004, the SEC [filed a complaint against Computer Associates](https://www.sec.gov/litigation/litreleases/lr-18891), then one of the world's largest software companies. It said that when sales were short at the end of a quarter, the company kept the quarter open. Contracts signed in the days after often carried its last day as their date, and some employees called it the "35-day month." The SEC said that this put more than \$3.3 billion of revenue in the wrong quarter from January 1998 to September 2000, and that staff took the fax machine's time stamps off contracts before the auditor saw them. The date typed on a contract does not show the day it was signed. The fax stamp did.

<MultipleChoice id="MCQ-AUD-00686">

Panda Industries' fiscal year ends December 31, Year 1, and control of its goods passes to customers according to the shipping terms. In testing sales cutoff, the auditor examines four sales that Panda recorded in December:

| Sale | Amount | Terms | Date shipped | Date delivered |
|---|---:|---|---|---|
| 1 | \$40,000 | FOB shipping point | Dec. 28 | Jan. 2 |
| 2 | 25,000 | FOB destination | Dec. 30 | Jan. 4 |
| 3 | 30,000 | FOB shipping point | Jan. 2 | Jan. 5 |
| 4 | 10,000 | FOB destination | Dec. 31 | Dec. 31 |

By what amount is Panda's Year 1 revenue overstated?

- \$30,000
  > This catches only Sale 3, shipped in January. Sale 2 was shipped FOB destination, so control did not pass until delivery on January 4.
- [o] \$55,000
  > Sale 2 (\$25,000) passed control on delivery in January, and Sale 3 (\$30,000) was not shipped until January. Both belong in Year 2.
- \$65,000
  > This treats every FOB destination sale as Year 2 revenue. Sale 4 was delivered on December 31, so control passed in Year 1.
- \$95,000
  > This uses the delivery date for every sale. Under FOB shipping point, control passed when Sale 1 was shipped on December 28, so it is Year 1 revenue.

Control of shipped goods passes at shipment under FOB shipping point and at delivery under FOB destination. Sales 1 and 4 passed control by December 31 and are properly recorded in Year 1. Sale 2 was still in transit to the customer at year-end, and Sale 3 had not shipped, so \$25,000 + \$30,000 = \$55,000 of revenue, and the related receivables, belong to Year 2. The auditor would also review January credit memos and returns for signs of other December sales that should not have been recorded.

</MultipleChoice>

### Consignment Shipments {/* #consignment-shipments */}

Not every shipment is a sale. When goods are shipped **on consignment**, the consignee, such as a dealer, holds them and sells them for the consignor, but the consignor keeps control: the dealer can usually return unsold goods and does not have to pay for them until it sells them. Under ASC 606, the consignor recognizes no revenue when it ships the goods. It recognizes revenue when the dealer sells them to an end customer, and until then the goods stay in the consignor's inventory.

Consignment shipments look like sales in the shipping records, so a cutoff test that compares only shipping dates and terms can pass one recorded as a sale. The auditor reads distribution agreements for consignment terms, confirms with major dealers both the goods they hold and the terms on which they hold them, and watches for large year-end shipments to dealers followed by returns in January. An entity that records consignment shipments as sales overstates revenue and receivables and understates inventory.

**Example.** On December 20, Bear Co. shipped goods priced at \$100,000, with a cost of \$60,000, to a dealer on consignment and recorded a \$100,000 sale. By December 31, the dealer had sold \$30,000 of the goods to its customers. Bear's revenue from the shipment for the year is \$30,000, so the auditor proposes reducing revenue and receivables by \$70,000 and moving the \$42,000 cost of the unsold goods (70% of \$60,000) from cost of goods sold back to inventory.

```drawing
# Only what the dealer sold is Bear's revenue
text: Two bars. Of the $100,000 price of the goods that Bear shipped, $30,000 is revenue, for the goods that the dealer sold, and $70,000 comes out of revenue and receivables. Of their $60,000 cost, $18,000 is cost of goods sold, and $42,000 goes back to inventory.
slide: aud/10.4/shelf/2
stack max=100000 The price of what Bear shipped: $100,000
- green 30000 $30,000 ;; Revenue
- (hatch) 70000 $70,000 ;; Take out of revenue and receivables
stack max=100000 Its cost: $60,000
- green 18000 $18,000 ;; Cost of // goods sold
- gray 42000 $42,000 ;; Back to inventory
```

<MultipleChoice id="MCQ-AUD-00687">

Polar Inc.'s fiscal year ends December 31, Year 1. In testing sales cutoff, the auditor examines three December shipments to dealers, each recorded as a sale when shipped:

| Shipment | Price | Terms | Date shipped | Status at December 31 |
|---|---:|---|---|---|
| 1 | \$80,000 | Sale, FOB shipping point | Dec. 22 | Delivered Dec. 26 |
| 2 | 50,000 | Consignment | Dec. 18 | Dealer has sold \$20,000 of the goods |
| 3 | 40,000 | Consignment | Dec. 29 | Dealer has sold none of the goods |

By what amount, if any, is Polar's Year 1 revenue overstated?

- \$0
  > This treats a consignment shipment as a sale once the goods leave Polar. Under consignment, Polar keeps control until the dealer sells the goods to its customers.
- \$40,000
  > This removes only Shipment 3, as if all of Shipment 2 became a sale once the dealer began selling it. Only the \$20,000 the dealer actually sold is Year 1 revenue.
- [o] \$70,000
  > Shipment 2 is revenue only to the extent of the \$20,000 the dealer sold, leaving \$30,000 overstated, and none of Shipment 3 is revenue: \$30,000 + \$40,000.
- \$90,000
  > This removes both consignment shipments in full. The \$20,000 of Shipment 2 that the dealer sold to its customers before year-end is Year 1 revenue.

Shipment 1 is an outright sale under FOB shipping point terms, so control passed at shipment on December 22 and the revenue belongs in Year 1. Shipments 2 and 3 are consignments, so Polar recognizes revenue only as the dealers sell the goods to their customers. Of Shipment 2, \$20,000 was sold by year-end and \$30,000 was not; none of Shipment 3 was sold. Revenue is overstated by \$30,000 + \$40,000 = \$70,000, receivables are overstated by the same amount, and inventory is understated by the cost of the unsold goods.

</MultipleChoice>

---

## Confirming Receivables {/* #confirming-receivables */}

Confirmation sends a request directly to the customer and asks the customer to respond directly to the auditor. It is strong evidence that a receivable **exists**, because it comes from an independent outside party. It is weaker evidence of **valuation**: a customer may confirm that it owes \$50,000 and still be unable to pay.

### When Confirmation Is Expected {/* #when-confirmation-is-expected */}

The two standard setters both expect receivables to be confirmed, but they frame the rule differently.

**Nonissuers (AICPA).** AU-C 330 presumes that the auditor will use external confirmation procedures for accounts receivable. The auditor may skip confirmation only when one of three conditions applies:

1. The overall account balance is immaterial.
2. Confirmation would be ineffective (for example, the customers are known not to respond).
3. The assessed risk of material misstatement is low, and other planned substantive procedures address that risk.

An auditor who does not confirm must document how the presumption was overcome.

**Issuers (PCAOB).** AS 2310 requires the auditor to confirm receivables or to obtain the evidence by **directly accessing** information held by a knowledgeable external source. If neither is feasible, the auditor performs other substantive procedures, including tests of details that obtain external evidence indirectly, such as examining subsequent cash receipts. When a significant risk involves receivables and the auditor neither confirmed nor used direct access, the auditor must tell the audit committee.

<MultipleChoice id="MCQ-AUD-00688">

Bear Co., a nonissuer, reports material accounts receivable, and the auditor has assessed the risk of material misstatement for receivables as moderate. Which of the following would allow the auditor to overcome the presumption that it will confirm Bear's receivables?

- Confirming would take longer and cost more than vouching invoices
  > Cost and inconvenience are not among the conditions. The presumption is overcome only when the balance is immaterial, confirmation would be ineffective, or the assessed risk is low and other procedures address it.
- Bear's management has represented that all receivables are valid
  > A written representation supports other evidence but never replaces procedures the auditor can perform. It does not overcome the presumption.
- Confirmations of the same customers last year found no exceptions
  > Last year's clean results may inform the risk assessment, but the assessed risk this year is moderate, not low, so that condition is not met.
- [o] Bear's customers are agencies known not to answer confirmations
  > When the customers are known not to respond, confirmation would be ineffective, which is one of the three conditions. The auditor performs other substantive procedures and documents how the presumption was overcome.

AU-C 330 presumes that the auditor will confirm accounts receivable. The auditor may skip confirmation only when the balance is immaterial, when confirmation would be ineffective, or when the assessed risk of material misstatement is low and other planned substantive procedures address it. Bear's balance is material and its risk is moderate, so only the ineffectiveness condition can apply, and customers known not to respond meet it. The auditor documents how the presumption was overcome.

</MultipleChoice>

### Positive, Negative, and Blank Requests {/* #positive-negative-and-blank-requests */}

| Type | What it asks | When it fits |
|---|---|---|
| **Positive** | The customer replies in every case, agreeing or disagreeing with the stated balance | Large balances, higher assessed risk, or reason to expect disputes |
| **Blank (a form of positive request)** | The customer fills in the balance without being told the client's amount | When the auditor wants to avoid customers signing without checking; more reliable, but response rates are lower |
| **Negative** | The customer replies only if it disagrees | Many small, similar balances where little misstatement is expected |

Silence is weak evidence, so negative requests come with limits. Under AICPA standards, negative confirmations may be the **only** substantive procedure for an assertion only when all of these are true: the risk of material misstatement is assessed as low and the auditor has evidence that relevant controls operate effectively; the population consists of a large number of small, homogeneous balances; a very low exception rate is expected; and the auditor has no reason to believe recipients will ignore the request. Under PCAOB AS 2310, negative confirmations are **never sufficient on their own**; they provide evidence only when combined with other substantive procedures.

**Example.** The auditor of Kodiak Partners sends **positive** requests to its largest customers, Grizzly Industries and Cub Entertainment, because their balances are material. For several thousand small retail accounts, controls are effective and few errors are expected, so the auditor sends **negative** requests and, because Kodiak Partners is a nonissuer meeting all four conditions, may rely on them for that group.

Exceptions, nonresponses, and the alternative procedures that replace a missing reply (such as tracing subsequent cash receipts to the bank, or examining the sales invoice and shipping document) are covered in [External Confirmations](../audit-evidence-and-procedures/external-confirmations.md).

<MultipleChoice id="MCQ-AUD-00689">

Polar Inc., an issuer, has several thousand small, similar retail receivable balances. The auditor has assessed the risk of material misstatement for these balances as low, has tested the related controls and found them effective, expects very few exceptions, and has no reason to think customers will ignore the requests. The auditor plans to send negative confirmation requests to a sample of these customers. Which of the following is correct?

- The negative requests may be the only substantive procedure for these balances
  > This is the AICPA rule for a nonissuer that meets all four conditions. Polar is an issuer, and under PCAOB AS 2310 negative confirmations are never sufficient on their own.
- Negative requests are not permitted for an issuer's receivables
  > AS 2310 does not prohibit negative requests. It accepts them as evidence when they are combined with other substantive procedures.
- [o] The negative requests must be combined with other substantive procedures
  > Under AS 2310, negative confirmation requests alone do not provide sufficient appropriate evidence, so the auditor pairs them with other substantive procedures, such as examining cash received after year-end.
- Blank requests must be used instead, because the balances are small
  > Blank requests are a form of positive request, chosen when the auditor wants customers to state the balance themselves. Many small, similar balances are the setting where negative requests fit.

The two standard setters treat negative confirmations differently. Under AICPA standards, a nonissuer's auditor may use negative requests as the only substantive procedure for an assertion when all four conditions hold: low assessed risk with evidence that controls operate effectively, a large number of small, homogeneous balances, a very low expected exception rate, and no reason to believe recipients will ignore the requests. Under PCAOB AS 2310, which governs Polar's audit because Polar is an issuer, negative requests are never sufficient on their own; they provide evidence only together with other substantive procedures. Meeting every AICPA condition does not change the PCAOB rule.

</MultipleChoice>

---

## The Allowance for Credit Losses {/* #the-allowance-for-credit-losses */}

The allowance is an accounting estimate, so the approaches in [Auditing Accounting Estimates](./auditing-accounting-estimates.md) apply. Typical procedures include:

- Testing the **aging schedule** by recalculating it and vouching a sample of invoices to confirm they sit in the right age category.
- Examining **cash collected after year-end**, which is direct evidence that a balance was collectible.
- Evaluating management's loss rates against the entity's collection history and its forecast of economic conditions, as the current expected credit loss model requires.
- Reviewing large past-due accounts with the credit manager and reading the customers' credit files.
- Comparing last year's allowance to the write-offs that actually followed.

<MultipleChoice id="MCQ-AUD-00690">

At December 31, Year 1, Grizzly Industries owes Kodiak Partners \$80,000, and the balance is 120 days past due. Kodiak's management believes the balance is fully collectible and has included no allowance for it. Which procedure would provide the most persuasive evidence that the balance was collectible at year-end?

- [o] Examining Grizzly's payment of the balance after year-end
  > Cash collected after year-end is direct evidence that the balance was collectible, which is exactly what the allowance estimate turns on.
- Sending Grizzly a positive confirmation request for the balance
  > A confirmation is strong evidence that the receivable exists, but weaker evidence of valuation: Grizzly could agree that it owes \$80,000 and still be unable to pay.
- Vouching the original sales invoice and shipping document
  > Vouching to source documents supports the occurrence of the sale. It says nothing about whether Grizzly will pay.
- Recalculating the aging schedule to confirm the balance's age
  > The aging test shows that the balance sits in the right age category, an input to the allowance. It does not show whether this customer will pay.

The allowance for credit losses is an accounting estimate, and the most direct evidence about whether a specific balance was collectible is cash received after year-end. If Grizzly has not paid by the time the auditor finishes, the auditor reviews the account with the credit manager, reads Grizzly's credit file, and evaluates management's loss rates against Kodiak's collection history. A confirmation and the source documents support existence and occurrence, not collectibility.

</MultipleChoice>

### Rolling the Allowance Forward {/* #rolling-the-allowance-forward */}

The auditor ties the year's activity in the allowance together with a rollforward:

$$
\text{Beginning Allowance} + \text{Credit Loss Expense} - \text{Write-offs} + \text{Recoveries} = \text{Ending Allowance}
$$

A write-off removes an account judged uncollectible from both receivables and the allowance, so it changes neither net receivables nor expense. A recovery, cash later collected on an account already written off, reinstates the account and puts the amount back into the allowance. Credit loss expense is then whatever amount brings the allowance to management's year-end estimate of expected credit losses.

The auditor agrees the beginning balance to last year's audited statements, vouches a sample of write-offs to their approval by someone independent of cash receipts and receivables and to evidence that collection efforts failed, traces recoveries to the cash receipts records, evaluates the ending balance as an accounting estimate, and recalculates the expense. An expense that does not reconcile can reveal write-offs charged directly to expense or recoveries recorded as income.

**Example.** Kodiak Partners' allowance was \$50,000 at the start of Year 1. During the year, Kodiak wrote off \$42,000 of accounts and recovered \$5,000 of accounts written off in earlier years. Management's year-end estimate of expected credit losses, which the auditor accepts, is \$60,000. Credit loss expense for Year 1 should be \$60,000 - \$50,000 + \$42,000 - \$5,000 = \$47,000.

```drawing
# The expense is what it takes to reach $60,000
text: A running total of Kodiak's allowance in Year 1. It starts at $50,000, falls by $42,000 of write-offs, rises by $5,000 of recoveries, and rises by $47,000 of credit loss expense, to the $60,000 estimate at year-end.
bridge h=400 $
- (start) Start of // Year 1 | 50000
- Write-offs | -42000
- Recoveries | +5000
- Credit loss // expense | +47000
- (total) Year-end // estimate | 60000
[phone]
svg h=520 w=760
<text x="0" y="32" font-weight="500">Start of Year 1</text><text x="760" y="32" text-anchor="end" font-weight="500">$50,000</text><bar x="0" y="48" width="633" class="dark" height="34" />
<text x="0" y="136">Write-offs</text><text x="760" y="136" text-anchor="end">-$42,000</text><bar x="101" y="152" width="532" class="gray" height="34" />
<text x="0" y="240">Recoveries</text><text x="760" y="240" text-anchor="end">+$5,000</text><bar x="101" y="256" width="64" class="green" height="34" />
<text x="0" y="344">Credit loss expense</text><text x="760" y="344" text-anchor="end">+$47,000</text><bar x="165" y="360" width="595" class="green" height="34" />
<text x="0" y="448" font-weight="500">Year-end estimate</text><text x="760" y="448" text-anchor="end" font-weight="500">$60,000</text><bar x="0" y="464" width="760" class="dark" height="34" />
```

<MultipleChoice id="MCQ-AUD-00691">

Grizzly Industries' allowance for credit losses was \$80,000 at January 1, Year 2. During Year 2, Grizzly wrote off \$65,000 of customer accounts and collected \$9,000 on accounts it had written off in Year 1. Management's estimate of expected credit losses at December 31, Year 2, is \$95,000, and the auditor has concluded that it is reasonable. Gross receivables at that date are \$1,900,000. What credit loss expense should the auditor expect Grizzly to report for Year 2?

- \$56,000
  > This is net write-offs (\$65,000 - \$9,000), as if Grizzly used the direct write-off method. Under the allowance method, expense is whatever brings the allowance to the year-end estimate.
- [o] \$71,000
  > The allowance must rise from \$80,000 to \$95,000 after losing \$65,000 to write-offs and regaining \$9,000 from recoveries: \$95,000 - \$80,000 + \$65,000 - \$9,000.
- \$80,000
  > This ignores the recoveries. Cash collected on accounts written off in Year 1 goes back into the allowance, which reduces the expense needed to reach the year-end estimate.
- \$89,000
  > This treats the recoveries as reducing the allowance, like write-offs. A recovery reinstates the account and adds back to the allowance.

The rollforward is beginning allowance plus credit loss expense, less write-offs, plus recoveries, equals ending allowance: \$80,000 + expense - \$65,000 + \$9,000 = \$95,000, so expense is \$71,000. The \$1,900,000 of gross receivables matters for evaluating management's estimate, which the auditor has already done; it does not enter the rollforward.

</MultipleChoice>

---

## Presentation and Disclosure {/* #presentation-and-disclosure */}

The auditor also checks that the notes and the balance sheet tell users what they need to know: receivables that have been **pledged, factored, or sold** (which also bear on the rights assertion), receivables from related parties, concentrations of credit risk, the entity's revenue recognition policies, and the disaggregation of revenue and contract balances required by ASC 606.

<MultipleChoice id="MCQ-AUD-00692">

In December, Year 1, Kodiak Partners sold \$400,000 of its receivables to a factor without recourse and pledged its remaining receivables as collateral for a bank line of credit. The auditor learns of both arrangements from the factoring agreement, the loan agreement, and the bank confirmation. Which assertion about Kodiak's receivables do these findings most directly bear on?

- Existence
  > The customers still owe these balances, so the amounts are real. The issue is whether Kodiak, rather than the factor, holds them and what claims the bank has on the rest.
- Completeness
  > Factoring and pledging do not leave any receivable unrecorded. Completeness asks whether all receivables Kodiak holds are in the records.
- Accuracy, valuation, and allocation
  > This assertion concerns the amounts and collectibility of the receivables, tested with the aging schedule and collections after year-end, not who owns them.
- [o] Rights and obligations
  > Receivables sold without recourse belong to the factor, and pledged receivables are subject to the bank's claim. Both go to whether Kodiak holds the rights to the receivables it reports.

The auditor checks that receivables that have been pledged, factored, or sold are reported and disclosed properly, which also bears on the rights assertion. Receivables sold to the factor without recourse no longer belong to Kodiak and should not be reported as its assets, and the receivables pledged to the bank remain Kodiak's but must be disclosed as collateral. Agreements, minutes, and bank confirmations are the usual sources of this evidence.

</MultipleChoice>

### Credit Balances in Customer Accounts {/* #credit-balances-in-customer-accounts */}

A customer account sometimes ends the year with a credit balance: the customer overpaid, paid the same invoice twice, or paid in advance for goods not yet shipped, or a credit memo exceeded the amount owed. A credit balance is not a smaller receivable. It is an amount the entity owes the customer, so when credit balances are material in total, they are reported as a liability (for advance payments, a contract liability under ASC 606) rather than netted against the debit balances.

The total of the aged trial balance of customer accounts nets debit and credit balances together, so agreeing it to the general ledger does not reveal them. The auditor sorts the trial balance, which data analytics makes easy, to list the credit balances, asks why the large ones arose, and proposes reclassifying them. An unexplained credit balance can also point to a payment posted to the wrong customer's account.

**Example.** Bear Co.'s aged trial balance totals \$480,000: debit balances of \$500,000 less credit balances of \$20,000, mostly customer prepayments. Bear should report accounts receivable of \$500,000, before the allowance, and a \$20,000 liability, not a single net receivable of \$480,000. The auditor proposes this reclassification:

```journal
December 31
Dr. Accounts Receivable[a] 20,000
Cr. Amounts Due to Customers[l] 20,000
```

<MultipleChoice id="MCQ-AUD-00693">

Panda Industries' aged trial balance of customer accounts at December 31, Year 1, lists debit balances of \$800,000 and credit balances of \$20,000 that arose from customer prepayments and overpayments. The general ledger shows accounts receivable of \$780,000, which agrees with the trial balance, and an allowance for credit losses of \$30,000. Panda's draft balance sheet reports accounts receivable, net, of \$750,000. The auditor considers the \$20,000 material. What should the auditor propose?

- [o] Reclassifying the \$20,000 as a liability owed to customers
  > Credit balances are amounts Panda owes its customers. Reported as a liability, they no longer reduce receivables, which are \$800,000 before the allowance and \$770,000 net.
- Increasing the allowance by \$20,000 for the credit balances
  > Credit balances are not expected credit losses; these customers have overpaid or paid in advance. The allowance measures balances Panda may not collect.
- Making no adjustment, since the ledger agrees with the trial balance
  > The agreement shows that the ledger and the trial balance were posted consistently. It does not show that netting the credit balances against the receivables is proper presentation.
- Recognizing \$20,000 of revenue for the prepayments received
  > Prepayments for goods not yet delivered are contract liabilities under ASC 606. Revenue waits until control of the goods passes to the customer.

A credit balance in a customer account is a liability: Panda owes the customer a refund or the goods it paid for. Netting \$20,000 of credit balances against \$800,000 of debit balances understates both receivables and liabilities. Because the amount is material, the auditor proposes reclassifying it, so Panda reports accounts receivable of \$800,000 less the \$30,000 allowance, or \$770,000, and a \$20,000 liability for amounts due to customers.

</MultipleChoice>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00694">

At Kodiak Partners, a mail clerk lists incoming customer checks on a remittance list, sends the checks to the cashier for deposit, sends one copy of the list to accounts receivable for posting, and sends another copy to general accounting. The cashier, who has no access to the accounting records, keeps one check listed on a day's remittance list and deposits the rest. Which control would most likely detect the theft?

- Accounts receivable's posting of the remittance list to customer accounts
  > The customer's account is credited from the remittance list, so it shows the payment and looks correct. Posting does not compare the list with the cash deposited.
- The monthly reconciliation of the subsidiary ledger to the general ledger
  > Both ledgers are posted from the same remittance list, so they still agree. The difference is between the list and the cash in the bank.
- [o] General accounting's comparison of the remittance list with the deposit
  > The deposit is short by the amount of the stolen check, so it does not agree with the remittance list. Because the cashier never records cash, the theft shows up as that difference.
- Monthly statements mailed to customers by someone outside receivables
  > The customer's account was credited from the remittance list, so its statement shows the payment and the customer has nothing to report.

The revenue cycle separates handling cash from recording it. The mail clerk's remittance list goes to accounts receivable for posting and to general accounting, which compares it with the deposit. A cashier who keeps a check cannot change the list or the postings, so the deposit falls short of the list, and the comparison reveals the theft. Customer statements and the ledger reconciliation both rely on the postings, which were made from the full list and are correct.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00695">

In planning the audit of Bear Co.'s Year 1 financial statements, the auditor identifies a fraud risk that sales staff, whose bonuses depend on annual sales, recorded fictitious sales in December. Which procedure responds most directly to this risk?

- Tracing December bills of lading from the shipping file to the sales journal
  > Tracing from shipping documents tests completeness. A fictitious sale has no bill of lading, so a sample drawn from the shipping file can never select it.
- Recalculating the aging schedule and testing the age of sample invoices
  > The aging test bears on the allowance for credit losses. It treats every recorded balance as real and checks only how old it is.
- Reviewing the reconciliation of the subsidiary ledger to the general ledger
  > A fictitious sale posted to both the customer's account and the general ledger leaves them in agreement, so the reconciliation would not reveal it.
- [o] Vouching recorded December sales to orders and shipping documents
  > Starting with recorded sales and looking for the customer order and shipping document behind each tests occurrence, which is the assertion a fictitious sale violates.

The auditor presumes a risk of fraud in revenue recognition and designs procedures aimed at the assertion at risk. Fictitious sales violate occurrence, and occurrence is tested by starting with the recorded entries and vouching them back to source documents: a December sale with no customer order or shipping document behind it is a red flag. Tracing from shipping documents runs the other way and tests completeness. Confirming the related receivables with customers and comparing December sales with other months would also help.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00696">

Kodiak Partners estimates its allowance for credit losses by applying expected loss rates to its aged receivables at December 31, Year 1:

| Age | Balance | Expected loss rate |
|---|---:|---:|
| 0 to 30 days | \$500,000 | 2% |
| 31 to 90 days | 100,000 | 10% |
| Over 90 days | 40,000 | 50% |

The 0 to 30 days category includes a \$50,000 sale that Kodiak recorded on December 30 for goods shipped FOB shipping point on January 2, Year 2. The auditor accepts the loss rates. After the cutoff error is corrected, what amount should Kodiak report as accounts receivable, net of the allowance, at December 31, Year 1?

- \$550,000
  > This removes the \$50,000 sale from receivables but leaves the allowance at \$40,000. With the sale gone, the 2% allowance on the newest balances falls by \$1,000.
- [o] \$551,000
  > Gross receivables fall to \$590,000. The allowance is recomputed as \$9,000 + \$10,000 + \$20,000 = \$39,000, leaving \$551,000.
- \$590,000
  > This is gross receivables after the correction. The allowance for credit losses is deducted to report the net amount.
- \$600,000
  > This leaves the January shipment in receivables. Under FOB shipping point, control passed when the goods shipped on January 2, so the sale belongs in Year 2.

Goods shipped FOB shipping point pass control at shipment, so the \$50,000 sale shipped on January 2 is Year 2 revenue, and its receivable comes out of the December 31 balance. The 0 to 30 days category becomes \$450,000, and the allowance is \$450,000 × 2% + \$100,000 × 10% + \$40,000 × 50% = \$9,000 + \$10,000 + \$20,000 = \$39,000. Net receivables are \$590,000 - \$39,000 = \$551,000.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00697">

Grizzly Industries, a nonissuer, has accounts receivable of \$5,000,000. Four distributors owe \$3,200,000 in total, and two of them disputed invoices last year. About 3,000 retail customers owe the rest in small, similar balances. For the retail balances, the auditor has assessed the risk of material misstatement as low, has tested the related controls and found them effective, expects very few exceptions, and has no reason to think customers will ignore requests. Which confirmation plan is most appropriate?

- [o] Positive requests to distributors and negative requests to retail customers
  > Large balances with a history of disputes call for positive requests, which require a reply. The retail balances meet all four conditions for negative requests, which suit many small, similar balances where few exceptions are expected.
- Negative requests to the distributors and blank requests to the retail customers
  > This reverses the fit. The distributors' large balances and past disputes call for positive requests, and blank requests to thousands of small balances would bring low response rates where negative requests are enough.
- Negative requests to all customers, because the retail balances are low risk
  > The low risk of the retail balances does not extend to the distributors, whose large balances and past disputes call for positive requests that require a reply.
- No requests, because the controls over receivables have been tested
  > AU-C 330 presumes confirmation of material receivables. Effective controls over the retail balances do not make the distributors' risk low, so no condition for overcoming the presumption is met for them.

Under AU-C 330, the auditor confirms receivables unless a condition overcomes the presumption. Positive requests fit large balances, higher assessed risk, and expected disputes, so the distributors get positive requests. Negative requests fit many small, homogeneous balances when the risk is low and controls are effective, few exceptions are expected, and recipients are not expected to ignore them. Because Grizzly is a nonissuer and the retail group meets all four conditions, negative requests may even be the only substantive procedure for that group.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00698">

At December 31, Year 1, 65% of Polar Inc.'s accounts receivable is owed by Cub Entertainment, a distributor that is not a related party of Polar. Cub confirmed its balance without exception and paid it in full in January, Year 2. What should the auditor expect Polar's Year 1 financial statements to include about Cub's balance?

- An allowance covering the full amount of the balance
  > Concentration is not collectibility. Cub confirmed the balance and paid it after year-end, which is direct evidence that it was collectible, so there is nothing to reserve.
- [o] A note disclosing the concentration of credit risk
  > When one customer owes most of the receivables, Polar's results depend on that customer's credit, and significant concentrations of credit risk are disclosed in the notes.
- A note presenting it as a related party receivable
  > Economic importance does not make a customer a related party. Cub is a major customer, which is a concentration, not a related party relationship.
- No disclosure, because Cub paid the balance in January
  > Payment after year-end shows that the balance was collectible, which bears on valuation. It does not change the fact that Polar's receivables were concentrated in one customer at the balance sheet date.

The auditor checks that the notes tell users what they need to know about receivables, including concentrations of credit risk. Cub's confirmation supports existence, and its January payment is the most direct evidence that the balance was collectible, so no allowance is needed for it. Neither changes the fact that at December 31, Year 1, 65% of Polar's receivables depended on one customer, which Polar discloses as a concentration. Cub is not a related party, so no related party disclosure applies.

</MultipleChoice>
