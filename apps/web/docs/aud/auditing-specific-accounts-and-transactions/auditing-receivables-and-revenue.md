---
uid: aud-auditing-receivables-and-revenue
description: "Auditing revenue and receivables: revenue cycle controls, cutoff, confirmations, and the allowance. Free AUD chapter with practice questions."
---

# Auditing Receivables and Revenue

<Picture name="commission-win" />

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
id: FIG-AUD-00262
# One payment, and three records to compare
text: What happens when a customer's check comes in the mail. The check goes to the cashier, who deposits it that day. One copy of the remittance list goes to accounts receivable, which posts it to the customer's account. Another copy goes to general accounting, which compares it with the deposit.
cards h=220
- ![cash-chest] The check ;; The cashier // deposits it
- ![ledger] A copy of the // remittance list ;; Accounts receivable // posts it
- ![magnifier] Another copy // of that list ;; General accounting // compares it with // the deposit
```

The same logic applies to write-offs. Writing off an uncollectible account should be approved by someone independent of both cash receipts and accounts receivable, typically in the treasurer's office. Otherwise an accounts receivable clerk at Polar Inc. could write off a customer's balance, then pocket the customer's payment when it arrives, and no one would notice the missing cash.

<MultipleChoice id="MCQ-AUD-00682">

At Polar Inc., one employee opens the mail containing customer payments and also maintains the accounts receivable subsidiary ledger, including recording write-offs of uncollectible accounts. The auditor is concerned that this employee could keep a customer's payment and conceal the theft by writing off the customer's balance. Which of the following controls would best address this risk?

- [o] Treasurer's office approval of each write-off before posting
  > An approver independent of cash and receivables reviews each write-off, so the employee cannot clear a customer's balance alone. Without the write-off, the stolen payment would leave the balance open, and the theft would surface when the customer is billed again.
- Reconciling the subsidiary ledger to the general ledger each month
  > The write-off is posted to both the subsidiary ledger and the general ledger control account, so the two still agree. The reconciliation catches posting errors, not an improper write-off.
- Independent mailing of monthly statements to all customers
  > The customer paid and sees a zero balance, which is what it expects, so it has no reason to complain. Independent statements help expose lapping, where a payment is credited late, not a write-off that clears the balance.
- Credit approval by the credit department before shipment
  > Credit approval reduces sales to customers who cannot pay. It does nothing to stop an employee from writing off an account that the customer has already paid.

The scheme works because one person can both reach the cash and remove the customer's balance from the records. The control that breaks it is independent authorization of write-offs, typically in the treasurer's office, by someone who handles neither cash receipts nor the receivables records. The stronger fix is to segregate the duties themselves: someone outside accounts receivable opens the mail and lists the payments, so the receivables employee never touches the cash.

```drawing
id: FIG-AUD-01204
# A zero balance leaves the customer nothing to report
text: The mail: The employee keeps the check. The ledger: The same employee writes the balance off. The statement: It shows zero, as the customer expects. Approval in the treasurer's office stops it at the write-off.
cards h=200
- ![envelope] The mail ;; The employee keeps // the check
- ![ledger] The ledger ;; The same employee // writes the balance off
- ![report] The statement ;; It shows zero, as // the customer expects
small Approval in the treasurer's office stops it at the write-off.
```

</MultipleChoice>

---

## Revenue Is a Presumed Fraud Risk {/* #revenue-is-a-presumed-fraud-risk */}

<Picture name="hidden-note" />

Under AICPA auditing standards (GAAS) and PCAOB standards, the auditor presumes that there are **risks of material misstatement due to fraud in revenue recognition**. The auditor identifies which types of revenue, transactions, or assertions give rise to that risk. Common schemes include recording fictitious sales, recognizing revenue before control transfers to the customer, bill-and-hold arrangements that do not meet the criteria, and side agreements that give customers rights of return the contract does not show. The presumption can be overcome, for example when an entity has a single, simple type of revenue such as rent from one property, but the auditor must document the reasons.

The response typically combines several procedures: confirming contract terms (including the absence of side agreements) with customers, testing cutoff, examining credit memos and returns recorded after year-end, and analytical procedures such as revenue by month, gross margin, and days sales outstanding. A spike in revenue in the last week of the year, followed by heavy returns in January, is the pattern to look for.

Say that customers return \$40,000 to \$60,000 of Grizzly Inc.'s goods a month for the last three months of the year, and \$410,000 in January. The auditor asks why so much is coming back now: customers may have been pushed to buy too early, or promised in a side agreement that they could send back what they did not sell.

```drawing
id: FIG-AUD-00263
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

Under AICPA auditing standards (GAAS) and PCAOB standards, the auditor presumes risks of fraud in revenue recognition and identifies which types of revenue, transactions, or assertions give rise to them. The presumption can be overcome only in limited cases, such as an entity with a single, simple type of revenue like rent from one property, and the auditor must document the reasons. Complex arrangements, rights of return, and year-end spikes are reasons to keep the presumption and design responses such as cutoff tests and confirmation of contract terms.

</MultipleChoice>

### Bill-and-Hold Arrangements {/* #bill-and-hold-arrangements */}

<Picture name="tagged-blowers" />

In a bill-and-hold arrangement, the seller bills the customer for goods but keeps them in its own warehouse until the customer asks for delivery. Such arrangements have legitimate uses, such as a customer that has bought ahead but has no room to store the goods yet. They are also a classic way to pull next year's sales into this year, because the goods never leave the building.

Under ASC 606, the seller recognizes revenue on a bill-and-hold arrangement only when the customer has obtained control of the goods, which requires all four of these:

1. The reason for the arrangement is substantive, for example because the customer requested it.
2. The goods are identified separately as belonging to the customer.
3. The goods are ready for physical transfer to the customer.
4. The seller cannot use the goods or direct them to another customer.

The auditor tests each criterion with evidence from outside the sales records. It reads the customer's written request and the contract, inspects the goods to see that they are finished, set apart, and tagged with the customer's name, confirms the terms directly with the customer, and checks that the goods were later delivered and paid for. An arrangement proposed by the seller's sales staff to meet a target, or goods still mixed into general stock, means the revenue belongs in a later period.

<RealExample logos="sunbeam" title="Sales that stayed with the seller">

<Picture name="stored-grills" />

The SEC found that in 1997 Sunbeam, which made grills, blankets, and mixers, told stores that they could buy now, pay later, and leave the goods with it. Sunbeam paid for the storage, the shipping, and the insurance, the stores could send the goods back, and it recorded them all as sales, \$14 million of them in the second quarter. The SEC's [2001 order](https://www.sec.gov/litigation/admin/33-7976) said that the second quarter's transactions "were little more than projected orders disguised as sales." Sunbeam settled without admitting or denying the findings. The rules were older than ASC 606, but the test is much the same: by the SEC's account, the arrangement was the seller's idea, and the seller kept the risk.

</RealExample>

**Example.** On December 28, Panda Industries billed Cub Entertainment \$300,000 for display units. Cub's letter asks Panda to hold the units until its new store opens in March. The auditor finds the units finished, crated, tagged for Cub, and stored apart from other stock, and Panda's contract bars it from selling them to anyone else. The arrangement meets all four criteria, so Panda may recognize revenue for the units in December.

<MultipleChoice id="MCQ-AUD-00684">

In testing Panda Industries' Year 1 revenue, the auditor examines four bill-and-hold sales that Panda recorded in late December. In each case the customer has been billed and the goods remain in Panda's warehouse at year-end. For which of the following arrangements may Panda recognize revenue in Year 1?

- Units the customer asked Panda to hold, still awaiting final assembly
  > Goods must be ready for physical transfer to the customer. Units that still need assembly are not, so revenue waits until they are finished and the other criteria are met.
- Units held at the request of Panda's sales manager to meet a quota
  > The reason for the arrangement must be substantive, such as the customer's request. A hold arranged by Panda's own sales staff to meet a target is the kind of scheme the fraud presumption addresses.
- Units the customer asked Panda to hold, used to fill other orders as needed
  > Goods that Panda can ship to other customers are neither identified as this customer's nor beyond Panda's control, so the customer has not obtained control.
- [o] Units the customer asked Panda to hold, finished and set aside for it
  > The customer requested the arrangement, and the units are finished and set aside as the customer's, so they are ready for transfer and not available to fill other orders.

Under ASC 606, revenue on a bill-and-hold arrangement is recognized only when the customer obtains control, which requires a substantive reason for the arrangement (such as the customer's request), goods identified separately as the customer's, goods ready for physical transfer, and no ability for the seller to use the goods or direct them to another customer. Only the finished units set aside for the customer meet all four. The auditor would support that conclusion by reading the customer's request, inspecting the goods, and confirming the terms with the customer.

```drawing
id: FIG-AUD-01205
# Each of the other three sales fails one test
text: Questions in order. Did the customer ask for the hold? If no: Units held for a sales quota. Are they kept for this customer alone? If no: Units used for other orders. Are they finished and ready to ship? If no: Units awaiting assembly. At the end: Revenue in Year 1.
fork
- Did the customer ask for the hold? | No > Units held for a sales quota
- Are they kept for this customer alone? | No > Units used for other orders
- Are they finished and ready to ship? | No > Units awaiting assembly
- (end) Revenue in Year 1
```

</MultipleChoice>

---

## Testing in Both Directions {/* #testing-in-both-directions */}

<Picture name="shipping-log" />

The direction of a test determines which assertion it addresses.

- **Vouching** starts with a recorded entry and works back to the source documents. Selecting sales from the sales journal and examining the related customer orders and shipping documents tests **occurrence**: did the recorded sale really happen?
- **Tracing** starts with source documents and works forward to the records. Selecting bills of lading from the shipping department's file and tracing them to the sales journal tests **completeness**: was every shipment recorded?

Say that Grizzly Inc.'s sales journal for December lists three sales, of \$18,000, \$25,000, and \$40,000, and its shipping log lists three shipments, of \$18,000, \$25,000, and \$12,000. A sample from the journal can find the \$40,000 sale that never shipped, and a sample from the log can find the \$12,000 shipment that was never recorded. Neither test can find what the other one does.

```drawing
id: FIG-AUD-00264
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

In auditing Panda Industries' revenue for Year 1, the auditor selects a sample of bills of lading from the shipping department's file for the year and traces each one to the related sales invoice and to an entry in the sales journal. Which of the following assertions about sales does this procedure most directly test?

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

<Picture name="books-close" />

If Cub Entertainment shipped goods FOB shipping point on January 2 but recorded the sale on December 30, revenue and receivables are overstated at year-end.

Goods that leave in December can be recorded too early, too. If Cub ships goods FOB destination on December 30 and records the sale that day, and the truck arrives on January 2, control passes in January, and the sale belongs in the new year.

```drawing
id: FIG-AUD-00265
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

<RealExample logos="computer-associates" title="The 35-day month">

The dates on the paper can be false as well. In 2004, the SEC [filed a complaint against Computer Associates](https://www.sec.gov/litigation/litreleases/lr-18891), then one of the world's largest software companies. It said that when sales were short at the end of a quarter, the company kept the quarter open. Contracts signed in the days after often carried its last day as their date, and some employees called it the "35-day month." The SEC said that this put more than \$3.3 billion of revenue in the wrong quarter from January 1998 to September 2000, and that staff took the fax machine's time stamps off contracts before the auditor saw them. The date typed on a contract does not show the day it was signed. The fax stamp did.

</RealExample>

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

```drawing
id: FIG-AUD-01206
# Put each sale on the day that control passes
text: A timeline. December 28: Sale 1 ships. December 31: Sale 4 arrives. January 2: Sale 3 ships. January 4: Sale 2 arrives. A period: $50,000 is right. A period: $55,000 is too early.
timeline -4..5.4 pad=0
- year gray -4..0.5 Year 1
- year gray 0.5..5.4 Year 2
- -3 w=260 December 28 ;; Sale 1 ships
- 0 w=260 December 31 ;; Sale 4 arrives
- 2 w=260 January 2 ;; Sale 3 ships
- 4 w=260 January 4 ;; Sale 2 arrives
- span gray -3..0.5 $50,000 is right
- span green 0.5..4 $55,000 is too early
```

</MultipleChoice>

### Consignment Shipments {/* #consignment-shipments */}

<Picture name="hardware-shop" />

Not every shipment is a sale. When goods are shipped **on consignment**, the consignee, such as a dealer, holds them and sells them for the consignor, but the consignor keeps control: the dealer can usually return unsold goods and does not have to pay for them until it sells them. Under ASC 606, the consignor recognizes no revenue when it ships the goods. It recognizes revenue when the dealer sells them to an end customer, and until then the goods stay in the consignor's inventory.

Consignment shipments look like sales in the shipping records, so a cutoff test that compares only shipping dates and terms can pass one recorded as a sale. The auditor reads distribution agreements for consignment terms, confirms with major dealers both the goods they hold and the terms on which they hold them, and watches for large year-end shipments to dealers followed by returns in January. An entity that records consignment shipments as sales overstates revenue and receivables and understates inventory.

**Example.** On December 20, Bear Co. shipped goods priced at \$100,000, with a cost of \$60,000, to a dealer on consignment and recorded a \$100,000 sale. By December 31, the dealer had sold \$30,000 of the goods to its customers. Bear's revenue from the shipment for the year is \$30,000, so the auditor proposes reducing revenue and receivables by \$70,000 and moving the \$42,000 cost of the unsold goods (70% of \$60,000) from cost of goods sold back to inventory.

```drawing
id: FIG-AUD-00266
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

```drawing
id: FIG-AUD-01207
# On consignment, only what the dealer sold counts
text: Bars to compare. Shipment 1: an outright sale: $80,000 (revenue). Shipment 2: on consignment: $20,000 (revenue) and $30,000 (not yet sold). Shipment 3: on consignment: $40,000 (not yet sold). Not yet sold: $30,000 plus $40,000, or $70,000.
stack max=80000 Shipment 1: an outright sale
- gray 80000 $80,000 ;; Revenue
stack max=80000 Shipment 2: on consignment
- gray 20000 $20,000 ;; Revenue
- (hatch) 30000 $30,000 ;; Not yet sold
stack max=80000 Shipment 3: on consignment
- (hatch) 40000 $40,000 ;; Not yet sold
small Not yet sold: $30,000 plus $40,000, or $70,000.
```

</MultipleChoice>

---

## Confirming Receivables {/* #confirming-receivables */}

Confirmation sends a request directly to the customer and asks the customer to respond directly to the auditor. It is strong evidence that a receivable **exists**, because it comes from an independent outside party. It is weaker evidence of **valuation**: a customer may confirm that it owes \$50,000 and still be unable to pay.

### When Confirmation Is Expected {/* #when-confirmation-is-expected */}

<Picture name="law-books" />

The two standard setters both expect receivables to be confirmed, but they frame the rule differently.

**Nonissuers (AICPA).** AICPA auditing standards (GAAS) presume that the auditor will use external confirmation procedures for accounts receivable. The auditor may skip confirmation only when one of three conditions applies:

1. The overall account balance is immaterial.
2. Confirmation would be ineffective (for example, the customers are known not to respond).
3. The assessed risk of material misstatement is low, and other planned substantive procedures address that risk.

An auditor who does not confirm must document how the presumption was overcome.

**Issuers (PCAOB).** PCAOB standards require the auditor to confirm receivables or to obtain the evidence by **directly accessing** information held by a knowledgeable external source. If neither is feasible, the auditor performs other substantive procedures, including tests of details that obtain external evidence indirectly, such as examining subsequent cash receipts. When a significant risk involves receivables and the auditor neither confirmed nor used direct access, the auditor must tell the audit committee.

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

AICPA auditing standards (GAAS) presume that the auditor will confirm accounts receivable. The auditor may skip confirmation only when the balance is immaterial, when confirmation would be ineffective, or when the assessed risk of material misstatement is low and other planned substantive procedures address it. Bear's balance is material and its risk is moderate, so only the ineffectiveness condition can apply, and customers known not to respond meet it. The auditor documents how the presumption was overcome.

```drawing
id: FIG-AUD-01208
# Any one yes is enough to skip confirmation
text: Questions in order. Is the balance immaterial? If yes: May skip. Would confirming be ineffective? If yes: Bear: may skip. Is the risk low, and do other procedures address it? If yes: May skip. At the end: Confirm the receivables.
fork
- Is the balance immaterial? | Yes > May skip
- Would confirming be ineffective? | Yes > __Bear: may skip__
- Is the risk low, and do other procedures address it? | Yes > May skip
- (end) Confirm the receivables
```

</MultipleChoice>

### Positive, Negative, and Blank Requests {/* #positive-negative-and-blank-requests */}

| Type | What it asks | When it fits |
|---|---|---|
| **Positive** | The customer replies in every case, agreeing or disagreeing with the stated balance | Large balances, higher assessed risk, or reason to expect disputes |
| **Blank (a form of positive request)** | The customer fills in the balance without being told the client's amount | When the auditor wants to avoid customers signing without checking; more reliable, but response rates are lower |
| **Negative** | The customer replies only if it disagrees | Many small, similar balances where little misstatement is expected |

Silence is weak evidence, so negative requests come with limits. Under AICPA standards, negative confirmations may be the **only** substantive procedure for an assertion only when all of these are true: the risk of material misstatement is assessed as low and the auditor has evidence that relevant controls operate effectively; the population consists of a large number of small, homogeneous balances; a very low exception rate is expected; and the auditor has no reason to believe recipients will ignore the request. Under PCAOB standards, negative confirmations are **never sufficient on their own**; they provide evidence only when combined with other substantive procedures.

**Example.** The auditor of Kodiak Partners sends **positive** requests to its largest customers, Grizzly Industries and Cub Entertainment, because their balances are material. For several thousand small retail accounts, controls are effective and few errors are expected, so the auditor sends **negative** requests and, because Kodiak Partners is a nonissuer meeting all four conditions, may rely on them for that group.

Exceptions, nonresponses, and the alternative procedures that replace a missing reply (such as tracing subsequent cash receipts to the bank, or examining the sales invoice and shipping document) are covered in [External Confirmations](../audit-evidence-and-procedures/external-confirmations.md).

<MultipleChoice id="MCQ-AUD-00689">

The auditor of Polar Inc., an issuer, plans to send negative confirmation requests for many small, similar receivables. The assessed risk is low, controls are effective, few exceptions are expected, and nothing suggests that customers will ignore the requests. Which of the following is correct?

- The negative requests may be the only substantive procedure for these balances
  > This is the AICPA rule for a nonissuer that meets all four conditions. Polar is an issuer, and under PCAOB standards negative confirmations are never sufficient on their own.
- Negative requests are not permitted for an issuer's receivables
  > PCAOB standards do not prohibit negative requests. They accept them as evidence when they are combined with other substantive procedures.
- [o] The negative requests must be combined with other substantive procedures
  > Under PCAOB standards, negative confirmation requests alone do not provide sufficient appropriate evidence, so the auditor pairs them with other substantive procedures, such as examining cash received after year-end.
- Blank requests must be used instead, because the balances are small
  > Blank requests are a form of positive request, chosen when the auditor wants customers to state the balance themselves. Many small, similar balances are the setting where negative requests fit.

The two standard setters treat negative confirmations differently. Under AICPA standards, a nonissuer's auditor may use negative requests as the only substantive procedure for an assertion when all four conditions hold: low assessed risk with evidence that controls operate effectively, a large number of small, homogeneous balances, a very low expected exception rate, and no reason to believe recipients will ignore the requests. Under PCAOB standards, which govern Polar's audit because Polar is an issuer, negative requests are never sufficient on their own; they provide evidence only together with other substantive procedures. Meeting every AICPA condition does not change the PCAOB rule.

```drawing
id: FIG-AUD-01209
# The same four conditions, with two different results
text: A table. May be used, AICPA: nonissuer: Yes; PCAOB: issuer: Yes. Enough alone when all four hold, AICPA: nonissuer: Yes; PCAOB: issuer: No, never.
table Negative requests | AICPA: nonissuer | PCAOB: issuer
- May be used | Yes | Yes
- Enough alone when all four hold | Yes | __No, never__
[phone]
table | AICPA | PCAOB
- May be used | Yes | Yes
- Enough alone when all four hold | Yes | __Never__
```

</MultipleChoice>

---

## The Allowance for Credit Losses {/* #the-allowance-for-credit-losses */}

<Picture name="closed-office" />

The allowance is an accounting estimate, so the approaches in [Auditing Accounting Estimates](./auditing-accounting-estimates.md) apply. Typical procedures include:

- Testing the **aging schedule** by recalculating it and vouching a sample of invoices to confirm they sit in the right age category.
- Examining **cash collected after year-end**, which is direct evidence that a balance was collectible.
- Evaluating management's loss rates against the entity's collection history and its forecast of economic conditions, as the current expected credit loss model requires.
- Reviewing large past-due accounts with the credit manager and reading the customers' credit files.
- Comparing last year's allowance to the write-offs that actually followed.

<MultipleChoice id="MCQ-AUD-00690">

At December 31, Year 1, Grizzly Industries owes Kodiak Partners \$80,000, and the balance is 120 days past due. Kodiak's management believes the balance is fully collectible and has included no allowance for it. Which of the following procedures would provide the most persuasive evidence that the balance was collectible at year-end?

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

### Testing the Aging Schedule {/* #testing-the-aging-schedule */}

An allowance is only as good as the aging schedule under it. The schedule is a report from the company's own system, so before relying on it the auditor tests that it is complete and accurate, or tests the controls that make it so (see [Reliability of Data and Information](../audit-evidence-and-procedures/reliability-of-data-and-information.md)).

That takes two tests, because they answer different questions. Agreeing the schedule's total to the general ledger, and its customers' balances to the subsidiary ledger, shows whether every receivable is in it. Going from a sample of invoices to the original terms and shipping dates, and working out how late each one is, shows whether each is in the right column. An invoice in the wrong column leaves the total exactly as it was, so the first test cannot find it.

<Picture name="new-due-date" />

An old invoice can look new for ordinary reasons: the customer asked for more time and the system gave the invoice a new due date, or the invoice was canceled and issued again, or a payment went against the wrong invoice. When the auditor finds one such item, it asks what caused it and looks for every other invoice that the same cause touched.

**Example.** Grizzly Inc., a nonissuer, sells coffee machines to cafes. At December 31, Year 2, its aging schedule adds up to receivables of \$2,200,000 and agrees with the ledger. Every column has a loss rate, the first one included: under the current expected credit loss model, a company records the losses it expects from the first day and does not wait for an invoice to be late. In its sample, though, the auditor finds three invoices in the "not due" column that were first due in August. The customers had asked for more time, and the system had given the invoices new due dates. Grizzly's loss rates count from the first due date, so these invoices belong with the oldest ones. The auditor has Grizzly list every invoice with a changed due date, tests that the list is complete, and finds \$50,000 in the wrong column.

| Days past due | Grizzly's schedule | After the test |
|---|---:|---:|
| Not due | \$1,500,000 | \$1,450,000 |
| 1 to 30 | 400,000 | 400,000 |
| 31 to 90 | 200,000 | 200,000 |
| More than 90 | 100,000 | 150,000 |
| **Total** | **\$2,200,000** | **\$2,200,000** |

The total does not move, but the allowance does. Grizzly expects to lose 1% of the invoices that are not due and 40% of those more than 90 days late, so moving \$50,000 adds \$20,000 - \$500 = **\$19,500** to the allowance.

<MultipleChoice id="MCQ-AUD-02038">

Kodiak Partners estimates its allowance for credit losses from an aging schedule that agrees in total with the general ledger. Because of a system error, some overdue invoices appear on it as not yet due. Which of the following procedures is most likely to detect the error?

- Adding the schedule's columns again and agreeing the total to the ledger
  > The total is the same whichever column an invoice sits in, so it agrees with the ledger even when invoices are in the wrong column.
- Agreeing each customer's total balance to the subsidiary ledger
  > This shows that every customer's balance is on the schedule at the right amount. It says nothing about how late the invoices in the balance are.
- [o] Comparing sampled invoices with their original terms and dates
  > The auditor works out from the terms and the shipping date how late each invoice really is, and compares that with its column. An overdue invoice shown as not due stands out.
- Confirming with customers the total amounts that they owe
  > A customer whose old invoice was given a new due date still owes the same amount, so it would agree. Confirmation supports existence, not the age of the balance.

An aging schedule can go wrong in two ways, and each needs its own test. Agreeing the schedule to the ledgers shows whether every receivable is on it. Comparing a sample of invoices with their original terms and dates shows whether each is in the right column. The system error moved overdue invoices into the newest column without changing any balance, so only the second test can find it. It matters because the newest column has the lowest loss rate, which leaves the allowance too low.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02039">

Polar Inc.'s aging schedule lists \$60,000 of invoices as not due. By their original due dates, on which Polar's loss rates are based, they are 100 days late. The rates are 2% for invoices not due and 35% for those over 90 days late. By what amount is the allowance for credit losses understated?

- \$1,200
  > This is the allowance that Polar already holds on the invoices, \$60,000 × 2%. The understatement is the amount still missing.
- [o] \$19,800
  > The invoices need an allowance of \$60,000 × 35% = \$21,000, and Polar recorded \$60,000 × 2% = \$1,200: \$21,000 - \$1,200.
- \$21,000
  > This is the whole allowance that the invoices need at 35%. Polar already recorded \$1,200 on them at 2%, so only the difference is missing.
- \$60,000
  > This is the amount in the wrong column, not its effect. The receivables themselves are recorded at the right total; only the loss rate applied to them is wrong.

Invoices that are 100 days late belong in the group over 90 days late, where Polar expects to lose 35%. Moving them out of the "not due" group removes \$60,000 × 2% = \$1,200 from the allowance and adds \$60,000 × 35% = \$21,000, so the allowance is understated by \$19,800. Total receivables do not change, which is why agreeing the schedule's total to the ledger would not reveal the error.

```drawing
id: FIG-AUD-01210
# At 2%, almost all of the needed allowance is missing
text: A bar. What $60,000 needs at 35%: $21,000: $19,800 (missing) and $1,200 (recorded, at 2%).
stack max=21000 What $60,000 needs at 35%: $21,000
- green 19800 $19,800 ;; Missing
- gray 1200 $1,200 ;; Recorded, at 2%
```

</MultipleChoice>

### Testing the Loss Rates {/* #testing-the-loss-rates */}

A loss rate has two parts, and the auditor tests each. The first is **history**: how much of each age group the company failed to collect in the past. The auditor recomputes it from the company's records of invoices and write-offs. Those records have to be complete too, so the auditor also picks write-offs from the ledger and looks for them in the calculation, since one that was left out makes the rate too low. And each group needs a history of its own. An average for all invoices is too high for the new ones and far too low for the old ones.

<Picture name="empty-cafe" />

The second part is the **adjustment** for what is different now. Under the current expected credit loss model, the company adjusts its history for current conditions and for reasonable and supportable forecasts (see [Estimating the Allowance](/textbooks/far/assets/cash-and-receivables#estimating-the-allowance)). The auditor compares the forecast with information from outside the company and with the assumptions behind its other estimates and budgets. A company cannot expect its customers to struggle when it estimates the allowance and to thrive when it budgets its sales. AICPA auditing standards (GAAS) ask whether the assumptions agree with each other and with those that the company uses elsewhere. For issuers, PCAOB standards also list industry and economic conditions, market information, and the company's own plans and experience. (A company that has elected the practical expedient for current receivables assumes that conditions stay as they are at the balance sheet date. It then has no forecast to test, but its history still has to fit current conditions.)

**Example, continued.** A trade group's figures show that a quarter more cafes are likely to close next year than in an average year of the last three. Grizzly raises its historical rates by a quarter, and the auditor finds the forecast reasonable and consistent with Grizzly's sales budget. The rate for the oldest group, however, does not follow from its history: it was set five years ago, and nobody has updated it.

| Days past due | Never collected, last three years | A quarter more | Grizzly's rate |
|---|---:|---:|---:|
| Not due | 0.8% | 1% | 1% |
| 1 to 30 | 3.2% | 4% | 4% |
| 31 to 90 | 12% | 15% | 15% |
| More than 90 | 48% | 60% | **40%** |

On the \$150,000 that is really more than 90 days late, a rate of 60% rather than 40% adds **\$30,000** to the allowance.

<RealExample logos="hertz" title="An average rate for the oldest claims">

<Picture name="dented-car" />

Hertz shows both tests. When a renter or another driver damages a car, Hertz tries to collect the cost, and it used to carry a 100% allowance on claims more than 360 days old. In 2012, it began to send its old claims to attorneys and gave them the average write-off rate for all claims instead, 11% to 16%. According to the [SEC's order](https://www.sec.gov/files/litigation/admin/2018/33-10601.pdf) of December 2018, the attorneys were collecting only about 2% of those claims, and later about 3%, so about 97% was being lost. Then, in May 2013, Hertz's internal auditors found that a spreadsheet had no allowance at all for claims over 360 days. At 100%, the correction would have cost \$7 million. Hertz used 11%, and it cost less than \$1 million, which the SEC found was not in accordance with GAAP. Hertz settled without admitting or denying the findings. The years are before the current expected credit loss model, and these were damage claims rather than ordinary sales, but the lesson about rates is the same: compare each group's rate with what that group really paid.

```drawing
id: FIG-AUD-00267
# An average did not fit Hertz's oldest claims
text: Two bars. On its claims over 360 days old, Hertz allowed for a loss of 11%, its average for all claims. It was losing about 97%, since its attorneys collected about 3%.
slide: aud/11.5/hertz/2
stack max=100 The loss that it allowed for
- gray 11 11%
stack max=100 What it was losing
- green 97 About 97%
```

</RealExample>

<MultipleChoice id="MCQ-AUD-02040">

Bear Co. bases its expected loss rates on a schedule of the receivables that it wrote off in each of the last three years. Which of the following procedures best tests whether the schedule leaves out any write-offs?

- [o] Tracing write-offs recorded in the ledger to the schedule
  > The sample comes from outside the schedule, so a write-off that was left off it can be selected and found missing. That tests completeness.
- Vouching write-offs on the schedule to their approval forms
  > This starts with write-offs that are already on the schedule, so it shows that they are real. It can never select one that was left out.
- Recalculating the loss rates from the totals on the schedule
  > The arithmetic can be right on incomplete totals. Recalculation takes the schedule's data as given.
- Comparing the loss rates with those that Bear used last year
  > Rates that match last year's prove little, since both years could leave out the same write-offs, and a difference could have many causes.

A historical loss rate is only as good as the records behind it. If write-offs are missing from the schedule, the rate is too low, and so is the allowance. To test for missing items, the auditor starts from the ledger, where write-offs are recorded, and looks for each one on the schedule. Starting from the schedule tests only the write-offs that are on it.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02041">

Over the last three years, Panda Industries failed to collect 36% of its receivables more than 90 days late. The auditor accepts its forecast that losses will run a quarter above that history. Panda applied 30%, a rate set six years ago, to the \$200,000 now in this group. By what amount is the allowance understated?

- \$12,000
  > This applies the 36% history without the forecast: \$72,000 - \$60,000. The history has to be adjusted for the higher losses that Panda expects.
- \$15,000
  > This raises the old 30% rate by a quarter, to 37.5%: \$75,000 - \$60,000. The adjustment starts from what the group really lost, 36%, not from the outdated rate.
- [o] \$30,000
  > The rate should be 36% × 1.25 = 45%, for an allowance of \$90,000. Panda recorded \$200,000 × 30% = \$60,000.
- \$90,000
  > This is the whole allowance that the group needs, \$200,000 × 45%. Panda already recorded \$60,000 of it.

A loss rate starts from the group's own history and is then adjusted for current conditions and for reasonable and supportable forecasts. Panda's recent history for this group is 36%, and the forecast raises it by a quarter, to 45%. The allowance should be \$200,000 × 45% = \$90,000, and Panda recorded \$200,000 × 30% = \$60,000, so it is understated by \$30,000. The 30% rate no longer rests on anything: it matches neither the group's history nor the forecast.

```drawing
id: FIG-AUD-01211
# Start from what was really lost, then add the forecast
text: Columns. Panda's 30%, six years old: $60,000. Its history, 36%: $72,000. With the forecast, 45%: $90,000. The allowance on $200,000 at each rate. Panda is $30,000 short of the last one.
columns h=340 $
- gray Panda's 30%, // six years old | 60000
- gray Its history, // 36% | 72000
- green With the // forecast, 45% | 90000
small The allowance on $200,000 at each rate. Panda is $30,000 short of the last one.
```

</MultipleChoice>

### A Customer That No Longer Fits the Pool {/* #a-customer-that-no-longer-fits-the-pool */}

<Picture name="own-card" />

A rate for a whole group works only while the customers in it carry similar risks. When one of them no longer does, such as a customer that has filed for bankruptcy, the company takes its balance out of the pool and estimates the loss on its own. Leaving the balance in the pool as well would count its loss twice.

An aging schedule is not built to show this, because a customer can fail before any of its invoices is late. So the auditor looks at the largest balances one by one, whatever their age. It reads the credit files, asks the credit manager who is in trouble, reads the minutes, and checks public records and the news for bankruptcies.

**Example, continued.** A chain of cafes owes Grizzly \$150,000 for machines that it bought in December. Nothing is due until January, so the balance is in the "not due" column at 1%, an allowance of \$1,500. But the chain filed for bankruptcy on December 20. From the court filings and a letter from Grizzly's lawyer, the auditor concludes that suppliers will probably get back about 20 cents on the dollar.

- **Out of the pool:** the \$1,500 comes off.
- **On its own:** 80% of \$150,000 is \$120,000.
- **Added to the allowance:** \$120,000 - \$1,500 = **\$118,500**.

<RealExample logos="mckesson" title="One customer, and 89% of the year's bad debt">

<Picture name="drugstore" />

McKesson delivers medicines to drugstores, and Rite Aid was one of its big customers until Rite Aid filed for bankruptcy in October 2023. In the [fiscal year](https://www.sec.gov/Archives/edgar/data/927653/000092765324000035/mck-20240331.htm) that ended on March 31, 2024, McKesson took a charge of \$725 million for what Rite Aid owed it. It had begun that year with an allowance of \$114 million for all of its customers together. Of the \$725 million, \$210 million was still unpaid from September 30, and \$515 million was for goods sold in October, just before the filing. That one customer was 89% of the \$819 million that McKesson charged to expense for credit losses that year, and its allowance went from 0.7% of its receivables to 4.5%. As we see it, an aging schedule would have given little warning, because goods delivered a few days earlier are not late yet.

```drawing
id: FIG-AUD-00268
# Most of the $725 million came from new sales
text: One bar for the $725 million that McKesson charged for Rite Aid. $210 million was still unpaid from September 30, 2023, and $515 million was for goods sold in October, just before the bankruptcy.
slide: aud/11.5/chain/4
stack max=725
- gray 210 $210 million ;; Unpaid from September
- green 515 $515 million ;; Sold in October
```

</RealExample>

<MultipleChoice id="MCQ-AUD-02042">

On December 18, Year 1, Ursa Security, which owes Bear Co. \$80,000 due in January, filed for bankruptcy. Bear's year-end allowance includes 2% of the balance, its rate for invoices not yet due. The evidence supports collecting 30% of the balance. What amount should the auditor propose adding to the allowance?

- \$22,400
  > This treats the 30% that Bear will collect as the loss: \$24,000 - \$1,600. The expected loss is the other 70%.
- [o] \$54,400
  > Ursa's expected loss is \$80,000 × 70% = \$56,000. The \$1,600 already recorded on its balance as part of the pool comes off: \$56,000 - \$1,600.
- \$56,000
  > This adds the loss on Ursa but leaves the 2% on its balance in place, which counts part of the same loss twice.
- \$78,400
  > This reserves the whole balance: \$80,000 - \$1,600. The evidence supports collecting 30% of it, or \$24,000.

A loss rate for a group fits only customers with similar risks. Once Ursa filed for bankruptcy, it no longer shared the risks of the other customers whose invoices are not yet due, so Bear takes its balance out of the pool and estimates the loss on its own. The loss is 70% of \$80,000, or \$56,000. The \$80,000 × 2% = \$1,600 that Bear recorded for the balance in the pool is replaced, not kept, so the allowance rises by \$54,400.

```drawing
id: FIG-AUD-01212
# The pool's 2% covered almost none of Ursa's loss
text: A bar. Ursa's balance: $80,000: $24,000 (to collect), $54,400 (loss to add) and $1,600 (in the pool).
stack max=80000 Ursa's balance: $80,000
- gray 24000 $24,000 ;; To collect
- green 54400 __$54,400__ ;; Loss to add
- dark 1600 $1,600 ;; In the pool
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02043">

Grizzly Industries estimates its allowance by applying loss rates to its receivables by age. The auditor is concerned that a large customer may be close to failing although none of its invoices is late yet. Which of the following procedures is most likely to identify such a customer?

- Comparing the allowance, as a percentage of receivables, with last year's
  > The ratio describes the receivables as a whole. One failing customer whose invoices are all current does not change it, because Grizzly has not yet allowed for the loss.
- Examining support for the balances that are more than 90 days past due
  > These are the accounts that the aging schedule already points to. The customer in question has nothing past due, so it would not be among them.
- Recalculating the aging schedule and the allowance based on it
  > The schedule can be right and still give no warning, because it shows how late invoices are and not whether a customer can pay.
- [o] Reading the credit files of the largest balances, whatever their age
  > Credit files show a customer's finances before it misses a payment. Choosing the balances by size rather than by age brings in customers with nothing late.

An aging schedule shows trouble only once invoices are late, and a customer can fail before that. So the auditor also looks at the largest balances one by one, whatever their age: it reads the credit files, asks the credit manager who is in trouble, reads the minutes, and checks public records and the news for bankruptcies. A customer in trouble no longer shares the risks of the others in its age group, so its loss is estimated separately.

</MultipleChoice>

### Cash Collected Later, and Last Year's Estimate {/* #cash-collected-later-and-last-years-estimate */}

Two more tests use what has happened since. The first is cash received after year-end, up to the date of the auditor's report. The auditor traces it to the bank statement rather than only to the customer's account, because an invoice can also leave the schedule through a credit memo, and a credit memo is not a collection.

**Example, continued.** At year-end, \$200,000 of Grizzly's receivables were 31 to 90 days late, with an allowance of 15%, or \$30,000. By February 28, the bank statements show that customers have paid \$150,000 of it. If Grizzly ends up losing \$30,000 of the \$50,000 that is left, that is 60% of it, the rate that the auditor expects for accounts that late. The 15% holds up.

<Picture name="old-folder" />

The second test looks back. The auditor compares last year's allowance with the write-offs that followed, a part of the [retrospective review](./auditing-accounting-estimates.md#why-estimates-carry-risk) of estimates. At the end of Year 1, Grizzly's allowance was \$90,000, and in Year 2 it wrote off \$130,000 of the receivables that the allowance was for. The \$40,000 shortfall does not prove that last year's statements were wrong, since new facts may have come in after they were issued. But it says that Grizzly's method has been running low, and it agrees with what the auditor found about the rate for old invoices.

```drawing
id: FIG-AUD-00269
# Last year's allowance fell $40,000 short
text: Two bars. Grizzly's allowance at the end of Year 1 was $90,000. In Year 2, it wrote off $130,000 of the receivables that the allowance was for.
slide: aud/11.5/later/3
stack max=130000 The allowance, end of Year 1
- gray 90000 $90,000
stack max=130000 Written off in Year 2
- green 130000 $130,000
```

An estimate can miss in the other direction too. A year after its charge for Rite Aid, McKesson counted the cash that had come in and took [\$206 million](https://s24.q4cdn.com/128197368/files/doc_financials/2026/ar/2026-Annual-Report.pdf) of it back. An estimate that changes because of new facts is not, by itself, a mistake in the first one.

<MultipleChoice id="MCQ-AUD-02044">

A \$90,000 receivable of Kodiak Partners was 60 days past due at December 31, Year 1. On February 10, Year 2, the customer's account shows a zero balance. Which of the following would best support the conclusion that the receivable was collectible at year-end?

- The credit memo that Kodiak issued to the customer in February
  > A credit memo cancels what the customer owes without any payment. It would suggest that the balance was not collected.
- The entry that brought the customer's account to zero
  > A payment, a credit memo, or a write-off can each bring an account to zero, so the entry alone does not show that cash came in.
- Management's written representation that the customer paid
  > A representation supports other evidence but does not replace it, and the auditor can check a payment with the bank's own record.
- [o] The bank statement that shows the customer's payment
  > The bank's record, made outside Kodiak, shows that the cash arrived. A payment of the balance after year-end is direct evidence that it was collectible.

Cash collected after year-end is direct evidence that a receivable was collectible, but the auditor has to see the cash. An invoice can also leave a customer's account through a credit memo or a write-off, and neither is a collection. So the auditor traces the receipt to the bank statement, which comes from outside the company, rather than stopping at the customer's account.

```drawing
id: FIG-AUD-01213
# Three ways to reach zero, and only one brings in cash
text: A zero balance: Payment: On the bank statement; Credit memo: No cash; Written off: No cash.
tree
- A zero balance
  - Payment ;; __On the bank statement__
  - Credit memo ;; No cash
  - Written off ;; No cash
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02045">

At December 31, Year 1, Polar Inc. had a 10% allowance on \$300,000 of receivables 31 to 90 days late. By the report date, customers had paid \$220,000. The auditor expects half of the rest to be lost, because of problems that those customers already had at year-end. By what amount, if any, is the allowance for this group understated?

- \$0
  > This lets the \$220,000 of collections stand for the whole group. The collections show that those balances were good, but \$80,000 is left, and the \$30,000 allowance does not cover half of it.
- [o] \$10,000
  > Of the \$80,000 still unpaid, Polar expects to lose half, or \$40,000. The allowance for the group is \$300,000 × 10% = \$30,000.
- \$32,000
  > This compares the \$40,000 loss with 10% of what is left, \$8,000. The whole \$30,000 allowance on the group is there to cover the losses in it.
- \$40,000
  > This is the loss expected on the unpaid balances. Polar already recorded a \$30,000 allowance on the group.

Cash received up to the report date shows which year-end balances were good, and what is left shows where the losses will be. Of the \$300,000, customers have paid \$220,000, so \$80,000 is still at risk, and half of it, \$40,000, is expected to be lost. Because the customers' problems existed at year-end, this is evidence about the December 31 allowance. Polar recorded \$300,000 × 10% = \$30,000, so the allowance is understated by \$10,000.

```drawing
id: FIG-AUD-01214
# The losses are all in the part that nobody has paid
text: Bars to compare. Balances at December 31: $300,000: $220,000 (paid since then), $40,000 (to collect) and $40,000 (to lose). The allowance: $30,000 and $10,000 missing.
stack max=300000 Balances at December 31: $300,000
- gray 220000 $220,000 ;; Paid since then
- dark 40000 $40,000 ;; To collect
- green 40000 $40,000 ;; To lose
stack max=300000 The allowance
- green 30000 $30,000
- (hatch) 10000 $10,000 missing
```

</MultipleChoice>

### Rolling the Allowance Forward {/* #rolling-the-allowance-forward */}

The auditor ties the year's activity in the allowance together with a rollforward:

$$
\text{Beginning Allowance} + \text{Credit Loss Expense} - \text{Write-offs} + \text{Recoveries} = \text{Ending Allowance}
$$

A write-off removes an account judged uncollectible from both receivables and the allowance, so it changes neither net receivables nor expense. A recovery, cash later collected on an account already written off, reinstates the account and puts the amount back into the allowance. Credit loss expense is then whatever amount brings the allowance to management's year-end estimate of expected credit losses.

<Picture name="audit" />

The auditor agrees the beginning balance to last year's audited statements, vouches a sample of write-offs to their approval by someone independent of cash receipts and receivables and to evidence that collection efforts failed, traces recoveries to the cash receipts records, evaluates the ending balance as an accounting estimate, and recalculates the expense. An expense that does not reconcile can reveal write-offs charged directly to expense or recoveries recorded as income.

**Example.** Kodiak Partners' allowance was \$50,000 at the start of Year 1. During the year, Kodiak wrote off \$42,000 of accounts and recovered \$5,000 of accounts written off in earlier years. Management's year-end estimate of expected credit losses, which the auditor accepts, is \$60,000. Credit loss expense for Year 1 should be \$60,000 - \$50,000 + \$42,000 - \$5,000 = \$47,000.

```drawing
id: FIG-AUD-00270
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

Grizzly Industries' allowance for credit losses was \$80,000 at January 1, Year 2, and is reasonably estimated at \$95,000 at December 31. During the year, Grizzly wrote off \$65,000 of accounts and collected \$9,000 on accounts written off in Year 1. What credit loss expense should the auditor expect for Year 2?

- \$56,000
  > This is net write-offs (\$65,000 - \$9,000), as if Grizzly used the direct write-off method. Under the allowance method, expense is whatever brings the allowance to the year-end estimate.
- [o] \$71,000
  > The allowance must rise from \$80,000 to \$95,000 after losing \$65,000 to write-offs and regaining \$9,000 from recoveries: \$95,000 - \$80,000 + \$65,000 - \$9,000.
- \$80,000
  > This ignores the recoveries. Cash collected on accounts written off in Year 1 goes back into the allowance, which reduces the expense needed to reach the year-end estimate.
- \$89,000
  > This treats the recoveries as reducing the allowance, like write-offs. A recovery reinstates the account and adds back to the allowance.

The rollforward is beginning allowance plus credit loss expense, less write-offs, plus recoveries, equals ending allowance: \$80,000 + expense - \$65,000 + \$9,000 = \$95,000, so expense is \$71,000.

```drawing
id: FIG-AUD-01215
# The expense is what the account still needs
text: A T account of Allowance for credit losses: debit side, Write-offs, $65,000; credit side, January 1, $80,000; credit side, Recoveries, $9,000; credit side, Expense, $71,000; credit side, December 31, $95,000.
tacct Allowance for credit losses
- left Write-offs | 65,000
- right January 1 | 80,000
- right Recoveries | 9,000
- right __Expense__ | 71,000
- right (total) December 31 | 95,000
```

</MultipleChoice>

### From the Tests to a Misstatement {/* #from-the-tests-to-a-misstatement */}

The last step puts the findings together. For Grizzly Inc., the company in the sections above, the auditor rebuilds the allowance at December 31, Year 2, from the corrected ages, the corrected rate, and the estimate for the chain of cafes:

| | Receivables | Rate | Allowance |
|---|---:|---:|---:|
| Not due, without the chain | \$1,300,000 | 1% | \$13,000 |
| 1 to 30 days late | 400,000 | 4% | 16,000 |
| 31 to 90 days late | 200,000 | 15% | 30,000 |
| More than 90 days late | 150,000 | 60% | 90,000 |
| The chain, on its own | 150,000 | 80% | 120,000 |
| **Total** | **\$2,200,000** | | **\$269,000** |

Grizzly recorded \$101,000, which is what its own schedule and rates come to. The allowance is **\$168,000** too low, and the three findings explain all of it: \$19,500 from the ages, \$30,000 from the rate, and \$118,500 from the chain.

```drawing
id: FIG-AUD-00271
# Three findings add $168,000
text: A running total of Grizzly's allowance. It recorded $101,000. The ages add $19,500, the old rate adds $30,000, and the chain of cafes adds $118,500, which brings the allowance to $269,000.
slide: aud/11.5/adds
bridge h=400 $
- (start) What it // recorded | 101000
- The ages | +19500
- The old // rate | +30000
- The chain // of cafes | +118500
- (total) What it // should be | 269000
[phone]
svg h=520 w=760
<text x="0" y="32" font-weight="500">What Grizzly recorded</text><text x="760" y="32" text-anchor="end" font-weight="500">$101,000</text><bar x="0" y="48" width="285" class="dark" height="34" />
<text x="0" y="136">The ages</text><text x="760" y="136" text-anchor="end">+$19,500</text><bar x="285" y="152" width="55" class="green" height="34" />
<text x="0" y="240">The old rate</text><text x="760" y="240" text-anchor="end">+$30,000</text><bar x="340" y="256" width="85" class="green" height="34" />
<text x="0" y="344">The chain of cafes</text><text x="760" y="344" text-anchor="end">+$118,500</text><bar x="425" y="360" width="335" class="green" height="34" />
<text x="0" y="448" font-weight="500">What it should be</text><text x="760" y="448" text-anchor="end" font-weight="500">$269,000</text><bar x="0" y="464" width="760" class="dark" height="34" />
```

The auditor asks Grizzly to correct it:

```journal
Dec 31, Year 2
Dr. Credit loss expense[x] 168,000
Cr. Allowance for credit losses[ca] 168,000
```

<Picture name="tilted-scale" />

The rollforward then shows what the year really cost. Grizzly began with \$90,000, wrote off \$130,000, and recovered \$5,000, so it takes an expense of \$304,000, not the \$136,000 that it recorded, to end at \$269,000.

Whether that matters depends on materiality. If materiality for the statements is \$100,000, the misstatement is material on its own, and unless Grizzly corrects it, the auditor cannot give an unmodified opinion. All three findings also ran in the same direction, toward a smaller expense, so the auditor considers whether they point to [management bias](./auditing-accounting-estimates.md#indicators-of-management-bias) in this estimate and in others.

<MultipleChoice id="MCQ-AUD-02046">

Cub Entertainment's allowance for credit losses was \$60,000 at January 1, Year 2. During the year, Cub wrote off \$45,000, recovered \$3,000 of earlier write-offs, and recorded credit loss expense of \$52,000. The auditor's tests support a year-end allowance of \$110,000. By what amount is Cub's Year 2 income before taxes overstated?

- [o] \$40,000
  > Cub's own figures end at \$60,000 - \$45,000 + \$3,000 + \$52,000 = \$70,000. Raising the allowance to \$110,000 takes \$40,000 more expense.
- \$50,000
  > This compares the \$110,000 with the allowance at the start of the year. The write-offs, the recoveries, and the expense have changed that balance since.
- \$58,000
  > This subtracts the year's expense from the year-end allowance: \$110,000 - \$52,000. One is a balance and the other is only the amount added to it during the year.
- \$92,000
  > This is the total expense that Year 2 should have. Cub already recorded \$52,000 of it, so income is overstated only by the rest.

Rolling the allowance forward shows what Cub recorded at year-end: \$60,000 - \$45,000 + \$3,000 + \$52,000 = \$70,000. The tests support \$110,000, so the allowance is \$40,000 too low, net receivables are \$40,000 too high, and so is income before taxes, because the correction is a debit to credit loss expense and a credit to the allowance. The total expense for the year would then be \$92,000. Whether an uncorrected \$40,000 affects the opinion depends on materiality.

```drawing
id: FIG-AUD-01216
# First find what Cub recorded, then what is missing
text: A running total: January 1, $60,000; write-offs, minus $45,000; recoveries, plus $3,000; expense recorded, plus $52,000; recorded, $70,000; missing expense, plus $40,000; supported, $110,000.
bridge h=380 $
- (start) January 1 | 60000
- Write-offs | -45000
- Recoveries | +3000
- Expense // recorded | +52000
- (total) Recorded | 70000
- Missing // expense | +40000
- (total) Supported | 110000
[phone]
table | Amount
- January 1 | $60,000
- Write-offs | (45,000)
- Recoveries | 3,000
- Expense recorded | 52,000
- (total) Recorded | $70,000
- Missing expense | 40,000
- (total) Supported | $110,000
```

</MultipleChoice>

---

## Presentation and Disclosure {/* #presentation-and-disclosure */}

<Picture name="notes-check" />

Every amount on the balance sheet can be right while the statements still mislead a reader, because much of what matters about an account is only in the notes. The auditor therefore also checks that the notes and the balance sheet tell users what they need to know: receivables that have been **pledged, factored, or sold** (which also bear on the rights assertion), receivables from related parties, concentrations of credit risk, the entity's revenue recognition policies, and the disaggregation of revenue and contract balances required by ASC 606.

A note carries assertions, as a balance does: what it describes happened and belongs to the entity, nothing is missing, its facts and figures are right, and a reader can follow it (see [Assertions About Disclosures](../audit-planning-and-risk-assessment/financial-statement-assertions.md#assertions-about-disclosures)). The direction of the test matters here too. Starting from a note and looking up what it says can show that the note is wrong, but never that another one is missing. To find a missing note, the auditor starts from what really happened, as the other papers of the audit show it, and looks for it in the notes:

| Found in | What it may reveal | What the statements should show |
|---|---|---|
| A factoring agreement | Receivables sold without recourse | The receivables removed, since they belong to the factor |
| A loan agreement or the bank's reply | Receivables pledged as collateral | The receivables still on the balance sheet, and the pledge in a note |
| Records of who owns a customer | A customer owned by an officer's family | A related party receivable, set apart from trade receivables |
| The aged trial balance | One customer that owes much of the total | A concentration of credit risk, even if that customer always pays on time |

Two pairs in the table are easy to confuse. A receivable **sold** without recourse is no longer the entity's asset, while one that is only **pledged** still is. And a large customer is a concentration, not a related party, unless it is also under common ownership or control or otherwise meets the definition. A disclosure checklist, which lists the notes that GAAP calls for, helps the auditor see what to expect, but it cannot say what happened at this client.

```drawing
id: FIG-AUD-01732
# To find a missing note, start from the other papers
text: Two directions between the notes and the other papers of the audit. Starting from the notes, the auditor asks whether what they say is right, which tests accuracy and never shows what is missing. Starting from the contracts, minutes, and replies, the auditor asks whether what happened is in the notes, which tests completeness.
svg h=330
<picture name="notes" x="170" y="200" width="200" height="200" /><text x="170" y="262" text-anchor="middle">The notes</text><text x="170" y="312" text-anchor="middle" class="ax">What the client wrote</text>
<arrow x="400" y="28" width="880" class="gray" text="Is this right? ;; Never shows what is missing" />
<arrow x="400" y="144" width="880" way="back" class="green" text="Is this in the notes? ;; Completeness" />
<picture name="filing-cabinet" x="1500" y="200" width="200" height="200" /><text x="1500" y="262" text-anchor="middle">The other papers</text><text x="1500" y="312" text-anchor="middle" class="ax">What happened</text>
[phone]
table | Start from the notes | Start from the papers
- It asks | Is this right? | Is this in the notes?
- It tests | Accuracy | __Completeness__
```

If management will not add a material disclosure that GAAP requires, the statements depart from GAAP, and the auditor modifies the opinion: qualified when the effect is material but not pervasive, and adverse when it is pervasive. The basis section of the report describes what was left out and, when that is practicable, gives the missing information. An emphasis-of-matter paragraph cannot take the place of the note, because it may only point to something that the statements already present or disclose properly (see [When the Statements Are Misstated](../completing-the-audit-and-reporting/audit-reports-unmodified-and-modified-opinions.md#when-the-statements-are-misstated)).

<MultipleChoice id="MCQ-AUD-00692">

In December, Year 1, Kodiak Partners sold \$400,000 of its receivables to a factor without recourse and pledged its remaining receivables as collateral for a bank line of credit. The auditor learns of both arrangements from the factoring agreement, the loan agreement, and the bank confirmation. Which of the following assertions about Kodiak's receivables do these findings most directly bear on?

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

<Picture name="invoice" />

A customer account sometimes ends the year with a credit balance: the customer overpaid, paid the same invoice twice, or paid in advance for goods not yet shipped, or a credit memo exceeded the amount owed. A credit balance is not a smaller receivable. It is an amount the entity owes the customer, so when credit balances are material in total, they are reported as a liability (for advance payments, a contract liability under ASC 606) rather than netted against the debit balances.

The total of the aged trial balance of customer accounts nets debit and credit balances together, so agreeing it to the general ledger does not reveal them. The auditor sorts the trial balance, which data analytics makes easy, to list the credit balances, asks why the large ones arose, and proposes reclassifying them. An unexplained credit balance can also point to a payment posted to the wrong customer's account.

**Example.** Bear Co.'s aged trial balance totals \$480,000: debit balances of \$500,000 less credit balances of \$20,000, mostly customer prepayments. Bear should report accounts receivable of \$500,000, before the allowance, and a \$20,000 liability, not a single net receivable of \$480,000. The auditor proposes this reclassification:

```journal
December 31
Dr. Accounts Receivable[a] 20,000
Cr. Amounts Due to Customers[l] 20,000
```

<MultipleChoice id="MCQ-AUD-00693">

Panda Industries' aged trial balance at December 31, Year 1, lists customer debit balances of \$800,000 and material credit balances of \$20,000 from prepayments and overpayments. The net \$780,000 agrees with the general ledger, and Panda reports \$750,000 after a \$30,000 allowance. What should the auditor propose?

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

At Kodiak Partners, a mail clerk lists customer checks, sends them to the cashier, and sends copies of the list to accounts receivable and general accounting. The cashier, who has no access to the accounting records, steals a check. Which of the following controls would most likely detect the theft?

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

In planning the audit of Bear Co.'s Year 1 financial statements, the auditor identifies a fraud risk that sales staff, whose bonuses depend on annual sales, recorded fictitious sales in December. Which of the following procedures responds most directly to this risk?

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

```drawing
id: FIG-AUD-01217
# The January shipment takes its allowance with it
text: A running total: Aged balances, $640,000; shipped January 2, minus $50,000; allowance, minus $39,000; net receivables, $551,000. Without the sale, the allowance falls from $40,000 to $39,000.
bridge h=360 min=500000 $
- (start) Aged // balances | 640000
- Shipped // January 2 | -50000
- Allowance | -39000
- (total) Net // receivables | 551000
small The columns start at $500,000. Without the sale, the allowance falls from $40,000 to $39,000.
[phone]
table | Amount
- Aged balances | $640,000
- Shipped January 2 | (50,000)
- Allowance | (39,000)
- (total) Net receivables | $551,000
small Without the sale, the allowance falls from $40,000 to $39,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00697">

Four distributors, two of which disputed invoices last year, owe Grizzly Industries, a nonissuer, \$3,200,000 of its \$5,000,000 of receivables. About 3,000 retail customers owe small balances with low risk, effective controls, few expected exceptions, and no sign that requests would be ignored. Which confirmation plan is most appropriate?

- [o] Positive requests to distributors and negative requests to retail customers
  > Large balances with a history of disputes call for positive requests, which require a reply. The retail balances meet all four conditions for negative requests, which suit many small, similar balances where few exceptions are expected.
- Negative requests to the distributors and blank requests to the retail customers
  > This reverses the fit. The distributors' large balances and past disputes call for positive requests, and blank requests to thousands of small balances would bring low response rates where negative requests are enough.
- Negative requests to all customers, because the retail balances are low risk
  > The low risk of the retail balances does not extend to the distributors, whose large balances and past disputes call for positive requests that require a reply.
- No requests, because the controls over receivables have been tested
  > AICPA auditing standards (GAAS) presume confirmation of material receivables. Effective controls over the retail balances do not make the distributors' risk low, so no condition for overcoming the presumption is met for them.

Under AICPA auditing standards (GAAS), the auditor confirms receivables unless a condition overcomes the presumption. Positive requests fit large balances, higher assessed risk, and expected disputes, so the distributors get positive requests. Negative requests fit many small, homogeneous balances when the risk is low and controls are effective, few exceptions are expected, and recipients are not expected to ignore them. Because Grizzly is a nonissuer and the retail group meets all four conditions, negative requests may even be the only substantive procedure for that group.

```drawing
id: FIG-AUD-01218
# Two kinds of customer call for two kinds of request
text: A bar. Receivables of $5,000,000: $3,200,000 (4 distributors: positive requests) and $1,800,000 (3,000 customers: negative requests).
stack max=5000000 Receivables of $5,000,000
- green 3200000 $3,200,000 ;; 4 distributors: positive requests
- gray 1800000 $1,800,000 ;; 3,000 customers: negative requests
```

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
