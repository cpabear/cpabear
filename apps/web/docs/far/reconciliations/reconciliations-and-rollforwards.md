---
uid: far-reconciliations-and-rollforwards
description: "Reconciliations and rollforwards step by step, with a bank reconciliation and a receivables exercise. Free FAR chapter with practice questions."
---

# Reconciliations and Rollforwards

<Picture name="two-records" />

Most balance sheet accounts are kept in two places. The general ledger carries one number for cash, receivables, inventory, fixed assets, or payables, and behind it sits a second record with the detail: the bank statement, the customer subledger, the perpetual inventory records and the physical count, the fixed asset register, the vendor subledger and vendor statements. A **reconciliation** compares the ledger balance with one of those records at a single date and explains every difference. A **rollforward** explains how a balance moved over a period, from the beginning balance through each addition and reduction to the ending balance. Done well, the two catch the errors that slip through day-to-day bookkeeping before they reach the financial statements. Done badly, with a plug to make the numbers agree, they hide them.

The FAR blueprint tests this work in Area II with nine tasks, all at the **Analysis** skill level. This page covers the four on cash and trade receivables:

- **Cash:** "Reconcile the cash balance per the bank statement to the general ledger" and "Investigate unreconciled cash balances to determine whether an adjustment to the general ledger is necessary."
- **Trade receivables:** "Prepare a rollforward of the trade receivables account balance using various sources of data and information" and "Reconcile and investigate differences between the subledger and general ledger for trade receivables to determine whether an adjustment is necessary."

The other five, which apply the same tasks to inventory, to property, plant and equipment, and (the subledger task only) to accounts payable and accrued liabilities, are covered in [Reconciling Inventory, PP&E, and Payables](./reconciling-inventory-ppe-and-payables.md).

<Picture name="magnifier" />

A task-based simulation typically hands you exhibits (a bank statement, journal totals, a count summary, a vendor statement) and a draft schedule, and asks which items need an adjusting entry and for how much.

This page starts with the method all nine tasks share: the rollforward identity, where each line comes from, the reconciliation format, and how to classify a difference so you know whether it calls for an entry. Then come two exercises from the Year 1 close: Bear Co.'s bank reconciliation and Polar Co.'s receivables. Each gives the source data, a draft prepared by a staff accountant with errors planted in it, the review findings, the corrected schedules, and the adjusting entries. A review checklist, common traps, a summary, and practice questions close the page. The accounting rules are taught in [Cash and Receivables](../assets/cash-and-receivables.md); this page applies them. The next page applies the same method to Kodiak Partners' inventory and to Grizzly Inc.'s property, plant, and equipment and its payables.

---

## How Reconciliations and Rollforwards Work {/* #how-reconciliations-and-rollforwards-work */}

### The Rollforward Identity {/* #the-rollforward-identity */}

A rollforward tells an account's story for the period in four parts: where it started, what added to it, what took away from it, and where it ended.

$$
\text{Beginning balance} + \text{Increases} - \text{Decreases} = \text{Ending balance}
$$

What makes a rollforward evidence rather than arithmetic is where each part comes from. The beginning balance is last period's closing balance, agreed to the prior year's financial statements or last month's closed ledger. Each activity line is built from its own journal or source documents, not from the ledger account being tested. The computed ending balance is then compared with the general ledger. If they agree, the activity and the balance support each other; if they do not, the difference is where the investigation starts.

| Account | Increases (source) | Decreases (source) |
|---|---|---|
| Trade receivables | Credit sales (sales journal); recoveries reinstated (collection records) | Collections on account (cash receipts journal); credit memos (credit memo register); write-offs (approved write-off list) |
| Inventory | Purchases (purchases journal, receiving reports) | Cost of goods sold (perpetual records); returns to vendors (debit memos); shrinkage (physical count) |
| PP&E cost | Additions (invoices); transfers from construction in progress (project ledger) | Sales and retirements (bills of sale, retirement forms) |
| Accumulated depreciation | Depreciation (depreciation schedule); impairment, if recorded here | Sales and retirements |
| Accounts payable | Purchases on account (vendor invoices) | Payments (cash disbursements journal); returns and vendor credits |

Cub Co. begins the year with receivables of \$40,000. Its journals and registers show \$120,000 of credit sales, \$105,000 of collections on account, \$3,500 of credit memos, and \$2,000 of approved write-offs. Those sources support an ending balance of \$49,500, whatever Cub's own records say:

```drawing
id: FIG-FAR-00178
# What flowed through Cub Co.'s receivables
text: A rollforward of Cub Co.'s receivables. They start the year at $40,000, rise by $120,000 of credit sales, and fall by $105,000 of collections, $3,500 of credit memos, and $2,000 of write-offs, to $49,500 at the end.
slide: far/3.7/roll
bridge h=420 $
- (start) January 1 | 40000
- Credit // sales | +120000
- Collections | -105000
- Credit // memos | -3500
- Write-offs | -2000
- (total) December 31 | 49500
[phone]
svg h=624
<text x="0" y="32" font-weight="500">January 1</text><text x="816" y="32" text-anchor="end" font-weight="500">$40,000</text>
<bar x="0" y="48" width="204" class="dark" height="34" />
<text x="0" y="136">Credit sales</text><text x="816" y="136" text-anchor="end">+$120,000</text>
<bar x="204" y="152" width="612" class="green" height="34" />
<text x="0" y="240">Collections</text><text x="816" y="240" text-anchor="end">-$105,000</text>
<bar x="280" y="256" width="536" class="gray" height="34" />
<text x="0" y="344">Credit memos</text><text x="816" y="344" text-anchor="end">-$3,500</text>
<bar x="263" y="360" width="18" class="gray" height="34" />
<text x="0" y="448">Write-offs</text><text x="816" y="448" text-anchor="end">-$2,000</text>
<bar x="252" y="464" width="10" class="gray" height="34" />
<text x="0" y="552" font-weight="500">December 31</text><text x="816" y="552" text-anchor="end" font-weight="500">$49,500</text>
<bar x="0" y="568" width="252" class="dark" height="34" />
```

<Picture name="register" />

Two cautions. First, a journal total is not always a rollforward line. The cash receipts journal includes cash sales, loan proceeds, and proceeds from selling assets along with collections from customers, and only the collections reduce receivables. Second, solving for a missing amount, such as cash collected as the figure that makes the column foot, is a way to answer an exam question when a fact is withheld. It is not a review procedure. A rollforward that solves for one of its lines agrees with the ledger by construction, so it proves nothing about that line.

<MultipleChoice id="MCQ-FAR-00902">

Grizzly Inc.'s accounts payable were \$60,000 at January 1, Year 2. For Year 2, the purchases journal shows \$400,000 of purchases on account, and the debit memo register shows \$5,000 of goods returned to vendors. The cash disbursements journal totals \$450,000: \$380,000 paid to vendors on account, \$50,000 of payroll, and \$20,000 paid to a dealer for equipment bought for cash. What balance of accounts payable at December 31, Year 2, do these sources support?

- \$5,000
  > This subtracts the whole cash disbursements journal. Payroll and the cash purchase of equipment never passed through accounts payable, so only the \$380,000 paid on account reduces it.
- \$55,000
  > This takes payroll out of the disbursements but still subtracts the \$20,000 equipment payment. The equipment was bought for cash, with no payable, so its payment is not a rollforward line.
- [o] \$75,000
  > \$60,000 + \$400,000 of purchases on account - \$380,000 of payments on account - \$5,000 of returns.
- \$80,000
  > This leaves out the returns. A debit memo for goods sent back reduces what Grizzly owes its vendors.

Each rollforward line comes from its own source, and a journal total is split into the parts that touch the account: \$60,000 + \$400,000 - \$380,000 - \$5,000 = \$75,000. Grizzly then compares the \$75,000 with the ledger. If the two differ, the difference is where the investigation starts, not a figure to plug.

```drawing
id: FIG-FAR-01201
# Not all of the $450,000 went to suppliers
text: A bar. Cash disbursements journal: $450,000: $380,000 (paid on account: comes off payables) and $70,000 (payroll, equipment). After $5,000 of returns too, payables end at $75,000.
stack max=450000 Cash disbursements journal: $450,000
- green 380000 $380,000 ;; Paid on account: comes off payables
- gray 70000 $70,000 ;; Payroll, equipment
small After $5,000 of returns too, payables end at $75,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00903">

Kodiak Partners buys all of its inventory on account. Its records for Year 2 show:

| Item | January 1 | December 31 |
|---|---:|---:|
| Inventory | \$84,000 | \$96,000 |
| Accounts payable to suppliers | 40,000 | 46,000 |

Cost of goods sold per the perpetual records was \$600,000, and sales were \$850,000. Kodiak wrote off no inventory and returned no goods to suppliers. What amount did Kodiak pay its suppliers during Year 2?

- \$582,000
  > This subtracts the \$12,000 increase in inventory from cost of goods sold. Inventory grew, so Kodiak bought more than it sold: purchases are \$612,000.
- \$594,000
  > This treats cost of goods sold as purchases, skipping the inventory rollforward. The \$12,000 increase in inventory means purchases were \$612,000.
- [o] \$606,000
  > The inventory rollforward gives purchases of \$612,000 (\$600,000 + \$96,000 - \$84,000), and the payables rollforward gives payments of \$606,000 (\$40,000 + \$612,000 - \$46,000).
- \$618,000
  > This adds the \$6,000 increase in payables to purchases. Payables grew because Kodiak paid less than it bought, so payments are \$6,000 less than purchases.

Two rollforwards share a line. The inventory rollforward solves for purchases: \$84,000 + purchases - \$600,000 = \$96,000, so purchases are \$612,000. Purchases are the increase line in the payables rollforward: \$40,000 + \$612,000 - payments = \$46,000, so payments are \$606,000. Sales are not needed.

```drawing
id: FIG-FAR-01202
# Purchases are the line that the two accounts share
text: A table. January 1, Inventory: $84,000; Payables: $40,000. Purchases, Inventory: 612,000; Payables: 612,000. Sold, or paid, Inventory: (600,000); Payables: (606,000). December 31, Inventory: $96,000; Payables: $46,000.
table | Inventory | Payables
- January 1 | $84,000 | $40,000
- Purchases | __612,000__ | __612,000__
- Sold, or paid | (600,000) | (606,000)
- (total) December 31 | $96,000 | $46,000
```

</MultipleChoice>

### Reconciling a Subledger to the General Ledger {/* #reconciling-a-subledger-to-the-general-ledger */}

A **subledger** holds the detail behind a **control account** in the general ledger: one balance per customer, inventory item, asset, or vendor. In an integrated system the same transaction posts to both, so differences come from a short list of places: a manual journal entry posted directly to the control account, a transaction in the subledger that never reached the ledger (a void, a failed interface batch), a posting to the wrong ledger account, or two reports run as of different dates.

<Picture name="ledger" />

Prepare the reconciliation in two halves, the way a bank reconciliation is prepared. Start each half with its own balance, correct each for the errors on its side, and show that both arrive at the same corrected balance. Items that are not errors on either side are listed as reconciling items until they clear.

Cub Co.'s receivables subledger totals \$50,000, and its general ledger shows \$51,000. A \$1,500 credit memo was entered in the subledger but never posted to the ledger, and a \$500 invoice was keyed into the subledger twice. The corrected ledger is \$49,500 (\$51,000 - \$1,500), and so is the corrected subledger (\$50,000 - \$500). Only the credit memo needs a journal entry; the duplicate invoice is deleted from the subledger.

Both halves arrive at the \$49,500 that Cub's rollforward supports. The errors ran in the same direction, so the two balances looked closer than they were:

```drawing
id: FIG-FAR-00179
# A $1,000 difference was hiding $2,000 of errors
text: Two bars. Cub Co.'s ledger was too high by $1,500, the credit memo that it missed. Its subledger was too high by $500, the invoice keyed twice. The comparison shows only the $1,000 between them.
slide: far/3.7/halves/4
stack max=1500 The ledger was too high by
- green 1500 $1,500 ;; The credit memo it missed
stack max=1500 The subledger was too high by
- green 500 $500 ;; The second copy // of the invoice
- (hatch) 1000 $1,000 ;; All that the comparison shows
```

Agreement is not proof. If a transaction is missing from both records, or both put it in the wrong period, the two agree and are both wrong. That is why each reconciliation is paired with evidence from outside the books: the bank statement, the physical count, vendor statements, shipping and receiving records around year-end, and, for payables, a search for unrecorded liabilities.

<Picture name="newspaper" />

That evidence has to be real, too. In June 2020, the German payments company Wirecard said that 1.9 billion euros it had counted as cash in bank trust accounts, about a quarter of its assets, most likely did not exist. Its auditor had refused to sign off on its 2019 accounts, and two banks in the Philippines said that documents showing Wirecard's money with them were false ([Reuters report of June 22, 2020, on Al Jazeera's site](https://www.aljazeera.com/economy/2020/6/22/what-2-1bn-wirecard-says-missing-funds-most-likely-do-not-exist)). Cash on the books is a claim, and what proves it is the bank's own record.

<MultipleChoice id="MCQ-FAR-00904">

At December 31, Year 2, Panda Industries' receivables control account shows \$87,600, and its customer subledger totals \$84,900. A review traces the difference to three items:

| Item | Amount |
|---|---:|
| Customer payment applied in the subledger but credited to sales revenue in the ledger | \$2,100 |
| Approved credit memo entered in the subledger; its posting to the ledger failed | 1,500 |
| Invoice entered twice in the subledger and once in the ledger | 900 |

What amount should Panda report as accounts receivable, before the allowance for credit losses, in its December 31, Year 2, balance sheet?

- \$83,100
  > This also takes the duplicate invoice out of the ledger. The ledger recorded that invoice once, correctly, so the duplicate is deleted from the subledger, with no ledger entry.
- [o] \$84,000
  > The ledger falls by the misposted payment and the unposted credit memo (\$87,600 - \$2,100 - \$1,500), and the subledger by the duplicate invoice (\$84,900 - \$900). Both reach \$84,000.
- \$84,900
  > This accepts the subledger as it stands. It still counts the duplicated invoice, an error on the subledger's side.
- \$85,500
  > This reverses the credit memo in the subledger to make the records agree, instead of posting it to the ledger. Both records would then show \$85,500, and both would be wrong, because the customer is entitled to the credit.

Correct each half for its own errors. The ledger is wrong on the payment and the credit memo, so it needs entries: debit sales revenue \$2,100 and sales returns and allowances \$1,500, and credit accounts receivable \$3,600, which brings it to \$84,000. The subledger is wrong on the duplicate, which is deleted there, bringing it to \$84,000 too.

```drawing
id: FIG-FAR-01203
# Both records are too high, by different amounts
text: A running total: Ledger, $87,600; customer payment, minus $2,100; credit memo, minus $1,500; correct balance, $84,000; invoice entered twice, plus $900; subledger, $84,900.
bridge h=360 min=83000 $
- (start) Ledger | 87600
- Customer // payment | -2100
- Credit // memo | -1500
- (total) Correct // balance | 84000
- Invoice // entered twice | +900
- (total) Subledger | 84900
small The columns start at $83,000.
[phone]
table | Amount
- Ledger | $87,600
- Customer payment | (2,100)
- Credit memo | (1,500)
- (total) Correct balance | $84,000
- Invoice entered twice | 900
- (total) Subledger | $84,900
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00905">

Cub Co. reconciles its receivables subledger to the general ledger control account each month. Which of the following errors would leave the two records in agreement?

- A credit memo entered in the subledger that failed to post to the ledger
  > The credit memo reduced the subledger but not the ledger, so the ledger would exceed the subledger by its amount.
- A manual entry to the control account for a customer price adjustment
  > A manual entry posted directly to the control account never reaches the subledger, so the two would differ by its amount.
- A customer payment applied in the subledger but credited to revenue in the ledger
  > The subledger shows the customer's balance reduced, but the ledger's receivables were not reduced, so the two would differ.
- [o] An invoice for goods shipped in January, recorded in both records in December
  > The same transaction is in both records, in the same wrong period, so they agree. Only a cutoff test against shipping records would show that the sale belongs in January.

A reconciliation finds differences between the two records it compares. An error made the same way in both, such as a transaction recorded in the wrong period or left out of both, leaves them in agreement. That is why agreement is not proof, and why each reconciliation is paired with evidence from outside the books.

```drawing
id: FIG-FAR-01204
# Both records are wrong together, so they agree
text: A timeline. The sale is recorded: In the ledger and the subledger. The goods ship: Only now is it a sale.
timeline 0..8 pad=0
- year gray 0..4 December
- year gray 4..8 January
- 2 w=640 The sale is recorded ;; In the ledger and the subledger
- 6 w=560 The goods ship ;; __=yellow Only now is it a sale__
```

</MultipleChoice>

### Classifying a Difference {/* #classifying-a-difference */}

Once a reconciling item is traced to its source, it falls into one of four kinds, and the kind decides the response. Timing differences split in two, depending on whether the ledger's cutoff is right.

| What the trace shows | Kind of difference | Response | Ledger entry? |
|---|---|---|---|
| The ledger is wrong: a missing, duplicated, or misclassified posting | Error in the general ledger | Correct the ledger | Yes |
| The ledger is right; the subledger, bank, or vendor is wrong | Error in the subledger or an outside record | Correct the subledger, or ask the bank or vendor to correct its record | No |
| Both records are right but caught up at different times | Timing difference, cutoff right | List it and confirm it clears next period | No |
| The ledger has the item in the wrong period | Timing difference, cutoff wrong | Record the item in the right period | Yes |
| No explanation yet | Unexplained difference | Investigate until it fits another row; weigh materiality and what it says about controls | Not until explained |

The two timing rows are easy to confuse, because both items cross the balance sheet date. What matters is when the ledger has the item. Say that Polar Co. mails a check on December 29 that the bank pays on January 5, and ships goods FOB shipping point on December 30 but records the sale on January 4:

```drawing
id: FIG-FAR-00180
# Both cross year-end, and only one is an error
text: Two timelines across December 31. The ledger records the check on December 29, when it is mailed, and the bank pays it on January 5, so the ledger is right and needs no entry. The goods ship on December 30, but the ledger records the sale on January 4, in the wrong year, so it needs an entry.
slide: far/3.7/cutoff/2
cap The check: right year, so no entry
timeline pad=0 0..10
- year gray 0..5 Year 1
- year gray 5..10 Year 2
- 2.2 w=440 December 29 ;; The ledger records it
- 8 w=440 January 5 ;; The bank pays it
cap The sale: wrong year, so an entry
timeline pad=0 0..10
- year gray 0..5 Year 1
- year gray 5..10 Year 2
- 3 w=440 December 30 ;; The goods ship
- 7.2 w=440 January 4 ;; __=yellow The ledger records it__
```

One refinement matters for fixed assets and other accounts where the ledger takes amounts from the subledger. If depreciation is computed in the fixed asset register and posted to the ledger, an error in the register's cost flows into the ledger's depreciation. Correct the subledger first, then check what the ledger took from it.

<MultipleChoice id="MCQ-FAR-00906">

During its December 31, Year 2, reconciliations, Polar Co. traces four differences to their sources. Which of the following requires an entry in Polar's general ledger?

- A deposit made December 31 that the bank credited January 2
  > This is a deposit in transit. Polar's books and the bank are both right, caught up at different times, so Polar lists it and confirms that it clears, with no entry.
- An invoice keyed twice in the subledger but once in the ledger
  > This is a subledger error. The ledger is right, so Polar deletes the duplicate from the subledger, with no ledger entry.
- A customer's confirmation omitting Polar's December 30 credit memo
  > The customer has not yet recorded a valid credit memo that Polar recorded correctly. The difference is in an outside record and clears when the customer catches up; Polar's books need nothing.
- [o] A December 31 sale, FOB shipping point, recorded in January
  > Control passed to the customer when the goods shipped on December 31, so the sale and the receivable belong in Year 2. The ledger has them in the wrong period, so Polar records them at December 31, with the cost of goods sold.

Classify each difference before deciding on a response. Errors in the general ledger, and timing differences where the ledger's cutoff is wrong, need ledger entries. Errors in the subledger or in an outside record, and timing differences where both records are right, do not.

```drawing
id: FIG-FAR-01205
# Only a mistake in the ledger needs a ledger entry
text: Questions in order. Is one of Polar's own records wrong? If no: Deposit in transit, customer's late memo. Is it the ledger that is wrong? If no: Invoice keyed twice in the subledger. At the end: December 31 sale: make an entry.
fork
- Is one of Polar's own records wrong? | No > Deposit in transit, customer's late memo
- Is it the ledger that is wrong? | No > Invoice keyed twice in the subledger
- (end) December 31 sale: make an entry
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00907">

Grizzly Inc.'s ledger takes depreciation from its fixed asset register. A machine placed in service on July 1, Year 2, is in the ledger at its \$120,000 cost but in the register at its \$90,000 invoice price, without \$30,000 of installation. Depreciation is straight-line over 10 years with no salvage value. When Grizzly corrects the register at December 31, Year 2, what amount, if any, should it add to Year 2 depreciation expense in the ledger?

- \$0
  > This treats the error as the register's alone because the ledger's cost is right. The ledger took its depreciation from the register, so the register's error flowed into the ledger's depreciation expense.
- [o] \$1,500
  > The register depreciated \$90,000 instead of \$120,000. Six months of depreciation on the missing \$30,000 is \$30,000 ÷ 10 × 6/12 = \$1,500.
- \$3,000
  > This takes a full year of depreciation on the \$30,000. The machine was placed in service on July 1, so Year 2 has six months.
- \$6,000
  > This is six months of depreciation on the whole \$120,000. The ledger already holds the \$4,500 the register computed on \$90,000, so only the missing \$1,500 is added.

The register is corrected first, by adding the \$30,000 of installation cost. Then Grizzly checks what the ledger took from it: the register computed \$4,500 of depreciation (\$90,000 ÷ 10 × 6/12) against the correct \$6,000 (\$120,000 ÷ 10 × 6/12), so the ledger needs \$1,500 more.

```journal
Dec 31, Year 2
Dr. Depreciation expense[x] 1,500
    Cr. Accumulated depreciation[ca] 1,500
```

```drawing
id: FIG-FAR-01206
# The cost is in the ledger, but not all its depreciation
text: A bar. The machine in the ledger: $120,000: $90,000 (in the register: $4,500 taken) and $30,000 (left out: $1,500 to add).
stack max=120000 The machine in the ledger: $120,000
- gray 90000 $90,000 ;; In the register: $4,500 taken
- green 30000 $30,000 ;; Left out: $1,500 to add
```

</MultipleChoice>

### Investigating an Unexplained Difference {/* #investigating-an-unexplained-difference */}

<Picture name="typing" />

An unexplained difference is not an answer; it is work not yet done. A few clues narrow the search. A difference equal to a single transaction suggests a posting made in one record and not the other. A difference equal to twice an item suggests that the item was added when it should have been subtracted. A difference evenly divisible by 9 suggests a transposition, such as \$2,930 recorded as \$2,390 (a \$540 difference, which is 9 × \$60). Comparing this period's reconciliation with earlier ones shows when the difference first appeared, and the control account's manual entries for that period are the first place to look, because they bypass the subledger. Check the reports themselves, too: two reports run on different days, or with different parameters, will not agree.

```drawing
id: FIG-FAR-00181
# The size of a difference is a clue
text: Three clues. A difference equal to one item suggests that the item is in only one of the records. A difference of twice an item suggests that it was added when it should have been subtracted. A difference that divides evenly by 9 suggests two switched digits.
slide: far/3.7/kinds/2
buckets h=190
- ![check] The same as an item
  - Look for it in // one record only
- ![scale] Twice an item
  - It was added, and // should be subtracted
- ![calculator-tape] Divides evenly by 9
  - Look for two // switched digits
```

<RealExample logos="goodyear" title="Two accounting systems that did not match">

A difference that nobody looks for can stay for years. From 1999, Goodyear moved to a new accounting system, parts of which did not work with its old ones, so sales and accounts receivable in its general ledger came out too high, while its bills to customers and the cash it collected were right. In 2003, it set out to reconcile its accounts, found the problem, and took \$25 million off the receivables of its North American tire business. The excess dated from April 1999 to November 2000 ([Form 10-K for 2003, Note 2](https://corporate.goodyear.com/content/dam/goodyear-corp/documents/annualreports/2003annual.pdf)).

</RealExample>

<Picture name="plug" />

Never book a plug. Charging the residual to miscellaneous expense makes this month agree and buries the cause, and a small net difference can hide larger errors that offset each other. Many companies allow a truly small residual to be written off after investigation, with a supervisor's approval and under a set threshold. Judge it on more than size, though. An unexplained difference in cash may be a theft. One that recurs or grows means a process is failing every period. Either one signals a control deficiency to report, not just an amount to clear.

<MultipleChoice id="MCQ-FAR-00908">

Bear Co.'s December 31, Year 2, bank reconciliation leaves the adjusted balance per books \$360 higher than the adjusted balance per bank. Which of the following errors, if it were the only one, would explain the difference?

- [o] A \$4,840 check that cleared the bank, recorded in the books as \$4,480
  > Bear's books understate the disbursement by \$360, so the book balance is \$360 too high. The difference is divisible by 9, the mark of a transposition.
- A \$4,480 check that cleared the bank, recorded in the books as \$4,840
  > This error overstates the disbursement, so the book balance would be \$360 too low, the opposite of the difference found.
- A \$360 deposit in transit subtracted from the balance per bank
  > Subtracting an item that should be added misstates the bank side by twice the item, \$720, not \$360.
- A \$360 outstanding check left off the list of outstanding checks
  > Omitting an outstanding check leaves the adjusted bank balance \$360 too high, so the bank side would exceed the book side.

Work out what each error does to each side. Only the transposed check makes the book side \$360 too high: \$4,840 - \$4,480 = \$360, which is 9 × \$40. The reversed transposition and the omitted check run in the opposite direction, and the sign error on the deposit in transit produces a difference of twice the item.

```drawing
id: FIG-FAR-01207
# Only one error puts the books $360 too high
text: A table. Check recorded as $4,480, Higher side: Books; By: $360. Check recorded as $4,840, Higher side: Bank; By: 360. Deposit subtracted, Higher side: Books; By: 720. Check left off the list, Higher side: Bank; By: 360.
table The error | Higher side | By
- Check recorded as $4,480 | __Books__ | $360
- Check recorded as $4,840 | Bank | 360
- Deposit subtracted | Books | 720
- Check left off the list | Bank | 360
[phone]
table The error | Higher | By
- Check, as $4,480 | __Books__ | $360
- Check, as $4,840 | Bank | 360
- Deposit subtracted | Books | 720
- Check left off | Bank | 360
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00909">

After investigation, Polar Co. still cannot explain the following differences in its year-end reconciliations. Polar's policy lets a supervisor approve writing off an unexplained difference of less than \$500. Which of the following differences is the best candidate for a write-off under the policy?

- A \$450 shortage in the operating cash account that appeared this month
  > An unexplained shortage of cash may be a theft. It calls for further investigation and a report on the controls over cash, whatever its size.
- A \$300 receivables difference that has grown every month this year
  > A difference that recurs and grows means a process is failing every period. It is a control deficiency to find and fix, not an amount to clear.
- [o] A \$120 payables difference that arose once and has not recurred
  > A small, one-time residual in an account with no sign of theft or of a failing process is what such a policy is for, once it has been investigated and a supervisor approves.
- A \$90 net inventory difference that offsets large item-level differences
  > A small net figure can hide large errors running in both directions. Each item-level difference needs to be explained, not netted and written off.

Size is not the only test. Before writing off a residual, Polar considers whether it involves cash, whether it recurs or grows, and whether it hides larger offsetting errors. Only the payables difference passes all three tests, so it is the one a supervisor could approve writing off.

```drawing
id: FIG-FAR-01208
# A small difference has three tests to pass
text: Questions in order. Could it be missing cash? If yes: $450 cash shortage. Does it keep coming back or growing? If yes: $300 in receivables. Does it hide larger errors? If yes: $90 in inventory. At the end: $120 in payables: may be written off.
fork
- Could it be missing cash? | Yes > $450 cash shortage
- Does it keep coming back or growing? | Yes > $300 in receivables
- Does it hide larger errors? | Yes > $90 in inventory
- (end) $120 in payables: may be written off
```

</MultipleChoice>

### Proof of Cash {/* #proof-of-cash */}

A bank reconciliation compares two balances on one date. When it will not balance, or when the concern is that receipts or disbursements were misstated during the month, a **proof of cash** reconciles the month's activity as well. It has four columns, each reconciled from bank to books: the beginning balance, receipts, disbursements, and the ending balance. Each column must reconcile on its own, so a difference shows up in the column, and the month, where it arose.

<Picture name="dropoff" />

The reconciling items move between the columns in a predictable way. A deposit in transit at the start of the month was in the books' receipts last month and reaches the bank's receipts this month; one at the end of the month is in the books' receipts this month and reaches the bank's next month. Outstanding checks do the same for disbursements. So each list of reconciling items rolls forward like an account:

| Deposits in transit | Outstanding checks |
|---|---|
| Beginning deposits in transit | Beginning outstanding checks |
| Add: receipts per books | Add: checks written per books |
| Less: the company's own deposits credited by the bank | Less: the company's own checks paid by the bank |
| Ending deposits in transit | Ending outstanding checks |

"The company's own" leaves out items that start at the bank, such as a note the bank collected, interest, service charges, and returned NSF checks, and any bank error.

Polar Co.'s November 30 reconciliation listed deposits in transit of \$4,000. Its December cash receipts journal totals \$75,000. The December bank statement shows deposits of \$73,500, which include the \$4,000 from November and a \$2,500 note that the bank collected for Polar and Polar has not yet recorded. Polar's own deposits credited in December are \$71,000 (\$73,500 - \$2,500), so deposits in transit at December 31 are \$8,000 (\$4,000 + \$75,000 - \$71,000). That \$8,000 should appear among the first deposits on the January statement. A deposit in transit that does not, or one carried from month to month, is a warning sign: an inflated deposit in transit is a common way to hide a cash shortage.

```drawing
id: FIG-FAR-00182
# The books and the bank count a deposit in different months
text: A timeline of November, December, and January. The $4,000 is in the books' receipts in November and reaches the bank in December. The $8,000 is in the books' receipts in December and reaches the bank in January. Between the two dates, each is in transit.
timeline pad=0 0..3
- year gray 0..1 Nov.
- year gray 1..2 Dec.
- year gray 2..3 Jan.
- 0.82 w=220 $4,000 ;; In the books
- 1.22 w=220 $4,000 ;; At the bank
- 1.82 w=220 $8,000 ;; In the books
- 2.22 w=220 $8,000 ;; At the bank
- span gray 0.82..1.22 In transit
- span green 1.82..2.22 In transit
```

<MultipleChoice id="MCQ-FAR-00910">

Panda Industries' November 30, Year 2, bank reconciliation listed deposits in transit of \$5,000. Its December cash receipts total \$90,000. The December bank statement shows a \$40 service charge, a \$700 NSF customer check, and deposits of \$88,000, which include the \$5,000 and a \$1,200 deposit of another bank customer credited to Panda in error. What amount should Panda list as deposits in transit at December 31, Year 2?

- \$2,000
  > This compares the two receipts totals directly. The bank's deposits include November's deposits in transit and the bank's error, neither of which is a December receipt of Panda's.
- \$3,200
  > This leaves out the \$5,000 in transit at November 30. Those deposits are in the bank's December deposits but were in Panda's November receipts, so they are added back.
- \$7,000
  > This counts the bank's \$1,200 error as one of Panda's deposits. It belongs to another customer; it is a bank-side reconciling item that the bank will reverse.
- [o] \$8,200
  > Panda's own deposits credited in December are \$86,800 (\$88,000 - \$1,200), so deposits in transit are \$5,000 + \$90,000 - \$86,800.

Roll the list forward: beginning deposits in transit, plus receipts per books, less Panda's own deposits credited by the bank, \$5,000 + \$90,000 - \$86,800 = \$8,200. The service charge and the NSF check are charges to the account, not deposits, so they belong in the disbursements column.

```drawing
id: FIG-FAR-01209
# The list of deposits in transit rolls like an account
text: A T account of Deposits in transit: debit side, November 30, $5,000; debit side, December receipts, $90,000; credit side, Credited by the bank, $86,800; debit side, December 31, $8,200. The bank's $88,000 of deposits includes $1,200 that is not Panda's.
tacct Deposits in transit
- left November 30 | 5,000
- left December receipts | 90,000
- right Credited by the bank | 86,800
- left (total) December 31 | 8,200
small The bank's $88,000 of deposits includes $1,200 that is not Panda's.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00911">

In Polar Co.'s proof of cash for December, Year 2, the beginning balance and receipts columns reconcile, but the disbursements and ending balance columns each show a \$450 difference between the bank and the books. Which of the following errors, if it were the only one, would explain this pattern?

- [o] A December check recorded in the books at the wrong amount
  > An error in a December disbursement misstates the books' disbursements for the month and carries into the ending book balance. The beginning balance and receipts are untouched.
- A November check left off the November 30 list of outstanding checks
  > This would throw off the beginning balance column. The check clears in December, so the disbursements column would be off too, but the ending balance column would reconcile.
- A November receipt recorded in the books at the wrong amount
  > A November error sits in the beginning book balance, so the beginning balance and ending balance columns would be off. December's receipts and disbursements columns would reconcile.
- A December receipt recorded in the books at the wrong amount
  > This would throw off the receipts column and the ending balance column. The disbursements column would reconcile.

Each column of a proof of cash reconciles on its own, so the columns that fail show where the error arose. An error in December's disbursements misstates the disbursements column and, because the ending balance is the beginning balance plus receipts less disbursements, the ending balance column by the same \$450. The beginning balance and receipts columns are unaffected.

```drawing
id: FIG-FAR-01210
# Each error puts off two columns of the proof
text: A table. December check: Disbursements and ending. December receipt: Receipts and ending. November receipt: Beginning and ending. November check left off the list: Beginning and disbursements.
table The error | The two columns that fail
- December check | __Disbursements and ending__
- December receipt | Receipts and ending
- November receipt | Beginning and ending
- November check left off the list | Beginning and disbursements
[phone]
table The error | Columns that fail
- December check | __Disbursements, ending__
- December receipt | Receipts, ending
- November receipt | Beginning, ending
- November check left off | Beginning, // disbursements
```

</MultipleChoice>

#### Each Item Changes Two Columns {/* #each-item-changes-two-columns */}

<Picture name="jar-pour" />

A proof of cash runs across as well as down. In every row, the opening (or beginning) balance plus the receipts less the disbursements gives the ending balance, and that holds for a row of adjustments too. So no item can change one column alone. It changes two of them, and which two depends on when it arose:

- An item from **last month** that is settled this month changes the opening balance and one of this month's flows.
- An item from **this month** changes one of the flows and the ending balance.
- An item from last month that is **still open** changes the opening and ending balances, and neither flow. A check mailed in May that the bank has not paid by June 30 is on both lists of outstanding checks, so its two effects on June's disbursements cancel. An error in May's books that nobody has corrected does the same.

```drawing
id: FIG-FAR-00183
# Which two columns? Ask when it happened
text: Four columns: opening, receipts, disbursements, and ending. An item from last month that is settled this month changes the opening balance and either receipts or disbursements. A new item of this month changes either receipts or disbursements, and the ending balance.
slide: far/3.3/rule/3
svg h=370
<text x="560" y="44" text-anchor="middle" font-weight="500">Opening</text>
<text x="860" y="44" text-anchor="middle" font-weight="500">Receipts</text>
<text x="1180" y="44" text-anchor="middle" font-weight="500">Disbursements</text>
<text x="1500" y="44" text-anchor="middle" font-weight="500">Ending</text>
<text x="0" y="164">Last month's item</text>
<circle cx="560" cy="151" r="28" fill="var(--green)" />
<circle cx="860" cy="151" r="28" fill="var(--green)" />
<text x="1020" y="164" text-anchor="middle">or</text>
<circle cx="1180" cy="151" r="28" fill="var(--green)" />
<text x="0" y="314">This month's item</text>
<circle cx="860" cy="301" r="28" fill="var(--green)" />
<text x="1020" y="314" text-anchor="middle">or</text>
<circle cx="1180" cy="301" r="28" fill="var(--green)" />
<circle cx="1500" cy="301" r="28" fill="var(--green)" />
[phone]
svg h=420
<text x="75" y="36" text-anchor="middle" font-weight="500">Opening</text>
<text x="280" y="36" text-anchor="middle" font-weight="500">Receipts</text>
<text x="530" y="36" text-anchor="middle" font-weight="500">Disbursements</text>
<text x="752" y="36" text-anchor="middle" font-weight="500">Ending</text>
<text x="0" y="130">Last month's item</text>
<circle cx="75" cy="184" r="24" fill="var(--green)" />
<circle cx="280" cy="184" r="24" fill="var(--green)" />
<text x="405" y="197" text-anchor="middle">or</text>
<circle cx="530" cy="184" r="24" fill="var(--green)" />
<text x="0" y="320">This month's item</text>
<circle cx="280" cy="374" r="24" fill="var(--green)" />
<text x="405" y="387" text-anchor="middle">or</text>
<circle cx="530" cy="374" r="24" fill="var(--green)" />
<circle cx="752" cy="374" r="24" fill="var(--green)" />
```

| Item | Opening | Receipts | Disbursements | Ending |
|---|---|---|---|---|
| **Bank's side** | | | | |
| Last month's deposits in transit | Add | Subtract | | |
| This month's deposits in transit | | Add | | Add |
| Last month's outstanding checks | Subtract | | Subtract | |
| This month's outstanding checks | | | Add | Subtract |
| Another company's check, charged by the bank in error | | | Subtract | Add |
| **Books' side** | | | | |
| Note or interest the bank collected | | Add | | Add |
| Service charge | | | Add | Subtract |
| Customer's check returned NSF | | | Add | Subtract |
| Own check recorded twice | | | Subtract | Add |
| Transfer to another account, not recorded | | | Add | Subtract |

<Picture name="night-bag" />

Two of these are easy to get wrong. Last month's deposits in transit are added to the bank's opening balance but *subtracted* from its receipts, because the bank received them this month although they belong to last month. And this month's outstanding checks are *added* to the bank's disbursements but subtracted from its ending balance, because they are payments of this month that the bank has not made yet. Paying more leaves less, so an amount added to disbursements always lowers the ending balance. In the example that the next section works in full, the bank paid \$58,000 in June and ended the month at \$34,000, and \$8,000 of June's checks were still outstanding:

```drawing
id: FIG-FAR-00184
# This month's checks go up, then down
text: Two bars for June. The bank paid $58,000. Checks for $8,000 that it has not paid yet are added, for disbursements of $66,000 before any other item. The same $8,000 is taken off the June 30 balance of $34,000, which leaves $26,000 before any other item.
slide: far/3.3/this/2
stack max=66000 June's disbursements
- gray 58000 $58,000 ;; Paid by the bank
- green 8000 + $8,000 ;; Not yet
stack max=66000 June 30 balance
- gray 26000 $26,000 ;; What is left
- (hatch) 8000 - $8,000
text When more goes out, __less is left__
```

A returned check goes in the disbursements column because that is where the bank's own total has it, as a charge to the account. If the books took it off their receipts instead, the ending balance would be right, but the receipts and disbursements columns would not match the bank's.

<MultipleChoice id="MCQ-FAR-01582">

Kodiak Partners is preparing a proof of cash for December, Year 2, that starts from the amounts on its bank statement. Checks for \$6,400 that Kodiak wrote in December had not been paid by the bank at December 31. How should Kodiak adjust the bank's December disbursements and its December 31 balance, respectively, for these checks?

- [o] Add \$6,400; subtract \$6,400
  > The checks are December payments that the bank has not made yet, so they are added to its disbursements. Once they are paid, less is left, so they come off its ending balance.
- Add \$6,400; add \$6,400
  > This changes both columns in the same direction. The payments do belong in December's disbursements, but paying more leaves less, so the ending balance goes down.
- No adjustment; subtract \$6,400
  > This is all that a bank reconciliation at December 31 needs. A proof of cash also reconciles the month's payments, and the bank's total for December is missing these checks.
- Subtract \$6,400; subtract \$6,400
  > This treats the checks as November's. Checks outstanding at November 30 come out of the bank's December disbursements, because the bank paid them in December although they belong to the month before.

A new item of the month changes one of the month's flows and the ending balance. December's outstanding checks are payments that the books have and the bank's total does not, so Kodiak adds \$6,400 to disbursements. The ending balance is the beginning balance plus receipts less disbursements, so the same \$6,400 comes off the ending balance.

```drawing
id: FIG-FAR-01211
# When more is paid out, less is left
text: A table. Beginning balance: None. Receipts: None. Disbursements: Add $6,400. Ending balance: Subtract $6,400.
table The bank's amount | Change
- Beginning balance | None
- Receipts | None
- Disbursements | __Add $6,400__
- Ending balance | __Subtract $6,400__
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01583">

In October, Year 2, Bear Co. mailed a \$900 check that its bank has still not paid at December 31. The check is on Bear's lists of outstanding checks at both November 30 and December 31. In a proof of cash for December, which of the bank's amounts does the check change, on a net basis?

- The ending balance alone
  > This forgets that the check was already outstanding at November 30. No item can change one column alone, because the beginning balance plus receipts less disbursements has to equal the ending balance.
- The beginning balance and disbursements
  > This is the pattern of a check that was outstanding at November 30 and that the bank paid in December. The bank has not paid this one.
- Disbursements and the ending balance
  > This is the pattern of a check written in December. Bear wrote this one in October, so it is not one of December's payments.
- [o] The beginning and ending balances
  > The check is subtracted from both balances. Its two effects on disbursements, \$900 less as one of November's checks and \$900 more as one of December's, cancel.

An item from an earlier month that is still open changes the beginning and ending balances and neither of the month's flows. The bank did not pay the check in December, and Bear did not write it in December, so December's disbursements are right without it. Both balances per bank are \$900 too high, because the bank still holds money that Bear has already paid out in its books.

```drawing
id: FIG-FAR-01212
# The check is open at both ends of December
text: A timeline. October: Bear mails $900. November 30: Bank $900 too high. December 31: Bank $900 too high. A period: Not paid. A period: Still not paid.
timeline 0..3 pad=60
- 0.35 w=360 October ;; Bear mails $900
- 2 w=440 November 30 ;; Bank $900 too high
- 3 w=440 December 31 ;; Bank $900 too high
- span gray 0.35..2 Not paid
- span green 2..3 Still not paid
```

</MultipleChoice>

#### A Proof of Cash, Item by Item {/* #a-proof-of-cash-item-by-item */}

Grizzly Inc. runs a bakery. For June, the bank statement and the books of its main account show:

| Main account | May 31 | Receipts | Disbursements | June 30 |
|---|---:|---:|---:|---:|
| Bank statement | \$30,000 | \$62,000 | \$58,000 | \$34,000 |
| Books | 29,000 | 62,000 | 55,800 | 35,200 |

- **Timing.** Deposits in transit were \$4,000 on May 31 and \$6,000 on June 30. Outstanding checks were \$5,000 on May 31 and \$8,000 on June 30.
- **New to the books.** In June, the bank collected a customer's \$2,000 note, returned another customer's \$800 check, and charged a \$100 fee.
- **An error.** Grizzly's bookkeeper recorded one \$700 check to a flour supplier twice.
- **A transfer.** Grizzly moved \$5,000 from this account to its payroll account in June. It is on both bank statements, and the books show neither side of it.

Take the items one at a time, and give each its two effects:

| Main account | May 31 | Receipts | Disbursements | June 30 |
|---|---:|---:|---:|---:|
| **Bank statement** | **\$30,000** | **\$62,000** | **\$58,000** | **\$34,000** |
| May 31 deposits in transit | 4,000 | (4,000) | | |
| June 30 deposits in transit | | 6,000 | | 6,000 |
| May 31 outstanding checks | (5,000) | | (5,000) | |
| June 30 outstanding checks | | | 8,000 | (8,000) |
| **Bank, corrected** | **\$29,000** | **\$64,000** | **\$61,000** | **\$32,000** |
| **Books** | **\$29,000** | **\$62,000** | **\$55,800** | **\$35,200** |
| Note collected | | 2,000 | | 2,000 |
| Returned check | | | 800 | (800) |
| Bank fee | | | 100 | (100) |
| Check recorded twice | | | (700) | 700 |
| Transfer to payroll | | | 5,000 | (5,000) |
| **Books, corrected** | **\$29,000** | **\$64,000** | **\$61,000** | **\$32,000** |

<Picture name="two-forms" />

All four columns meet, and each corrected row works across: \$29,000 + \$64,000 - \$61,000 = \$32,000. Look back at the first table, too. Before any correction, both receipts totals were \$62,000, and both were wrong by \$2,000: the bank's because of the deposits in transit, and the books' because of the note. Two totals that agree before they are corrected prove nothing.

If the corrected rows do not meet, see which columns are off. One missed item throws two of them off by the same amount, and the pair says where to look:

| Off by the same amount | Where to look |
|---|---|
| Opening balance and one of the flows | Last month's deposits in transit and outstanding checks |
| Opening and ending balances | An item from last month that is still open |
| Receipts and ending balance | A receipt this month |
| Disbursements and ending balance | A payment this month |
| Receipts and disbursements | Money that came and went within the month, or an item in the wrong column |

As in a bank reconciliation, only the books' side needs entries:

```journal
Jun 30
Dr. Cash, main account[a] 1,800
Dr. Accounts receivable[a] 800
Dr. Bank service charge expense[x] 100
Cr. Notes receivable[a] 2,000
Cr. Accounts payable[l] 700
```

```journal
Jun 30
Dr. Cash, payroll account[a] 5,000
Cr. Cash, main account[a] 5,000
```

The transfer has another half. In the payroll account's own proof of cash, the same \$5,000 is added to the books' receipts and to the ending balance. Record only one half, and Grizzly's cash is wrong by \$5,000; record both, and its total does not move:

| June 30 | Main | Payroll | Total cash |
|---|---:|---:|---:|
| Books, before the entries | \$35,200 | \$3,000 | \$38,200 |
| Note, returned check, fee, and error | 1,800 | | 1,800 |
| Transfer | (5,000) | 5,000 | 0 |
| **Balance sheet** | **\$32,000** | **\$8,000** | **\$40,000** |

A transfer between a company's own accounts is therefore neither revenue nor an expense. It is not a cash flow either, because the [statement of cash flows](../financial-statement-presentation/statement-of-cash-flows.md) explains the change in all of the company's cash together. In a proof of cash that adds up several accounts, take transfers out of both flows, or the company's receipts and payments will look larger than they were.

<MultipleChoice id="MCQ-FAR-01584">

Polar Co.'s bank statement for December, Year 2, shows total disbursements of \$88,000. They include a \$200 service charge that Polar has not recorded and another company's \$1,500 check, which the bank charged to Polar in error. Polar's outstanding checks were \$9,000 at November 30 and \$12,000 at December 31. What corrected amount of December disbursements should Polar's proof of cash show?

- \$83,500
  > This reverses the two lists of outstanding checks. November's checks were paid by the bank in December and come out, and December's have not been paid yet and go in.
- \$89,300
  > This takes out the service charge because the books do not have it. The charge is a real December payment, so it stays in the bank's total, and Polar adds it to its books.
- [o] \$89,500
  > The bank's total, less November's outstanding checks, plus December's, less the bank's error: \$88,000 - \$9,000 + \$12,000 - \$1,500.
- \$91,000
  > This leaves the other company's check in Polar's payments. The bank made the error, so the \$1,500 comes out of the bank's disbursements and goes back into its ending balance.

Start with what the bank paid and make it December's payments. Take out the \$9,000 of checks that belong to November, add the \$12,000 of December checks that the bank has not paid, and take out the \$1,500 that was never Polar's: \$89,500. Polar's books reach the same amount once the \$200 service charge is added to their disbursements.

```drawing
id: FIG-FAR-01213
# From what the bank paid to what December's payments were
text: A running total: Bank statement, $88,000; November's checks, minus $9,000; December's checks, plus $12,000; another company's, minus $1,500; corrected, $89,500.
bridge h=360 min=70000 $
- (start) Bank // statement | 88000
- November's // checks | -9000
- December's // checks | +12000
- Another // company's | -1500
- (total) Corrected | 89500
small The columns start at $70,000.
[phone]
table | Amount
- Bank statement | $88,000
- November's checks | (9,000)
- December's checks | 12,000
- Another company's | (1,500)
- (total) Corrected | $89,500
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-01585">

In December, Year 2, Grizzly Inc. moved \$20,000 from its operating account to its payroll account. Both banks processed the transfer in December, but Grizzly's books show neither side of it. What effect does recording the transfer have on the operating account's December disbursements per books and on Grizzly's total cash, respectively?

- No effect; no effect
  > This is right about the total but not about the account. The operating account's bank statement shows a \$20,000 payment, so its books need one too, or its proof of cash will not agree.
- No effect; decrease
  > This lowers cash without recording a payment. The payment is what the operating account's books left out, and the payroll account receives the same amount.
- Increase; decrease
  > This records only the operating account's half. The payroll account's receipts and balance rise by the same \$20,000, so Grizzly has as much cash as before.
- [o] Increase; no effect
  > The operating account paid out \$20,000, and the payroll account took it in. Each account's books change, and the total does not.

In the operating account's proof of cash, the transfer is added to the books' disbursements and subtracted from the ending balance. In the payroll account's, it is added to receipts and to the ending balance. Grizzly's cash has only moved, so the transfer is not revenue, an expense, or a cash flow.

```journal
Dec 31, Year 2
Dr. Cash, payroll account[a] 20,000
    Cr. Cash, operating account[a] 20,000
```

```drawing
id: FIG-FAR-01214
# The cash moved, and none of it left Grizzly
text: Bars to compare. Operating account: paid out: - $20,000 (disbursements go up). Payroll account: taken in: + $20,000 (receipts go up).
stack max=20000 Operating account: paid out
- (hatch) 20000 - $20,000 ;; Disbursements go up
stack max=20000 Payroll account: taken in
- green 20000 + $20,000 ;; Receipts go up
```

</MultipleChoice>

#### When the Balance Agrees but the Month Does Not {/* #when-the-balance-agrees-but-the-month-does-not */}

<Picture name="sneak-back" />

The proof takes longer than a reconciliation of one balance, and this is why it is worth doing. In April, an office worker at Grizzly took \$3,000 out of the account, used it, and put \$3,000 back before the end of the month. Neither movement is in the books. There were no deposits in transit and no outstanding checks at either date:

| April | Opening | Receipts | Disbursements | Ending |
|---|---:|---:|---:|---:|
| Bank statement | \$25,000 | \$48,000 | \$45,000 | \$28,000 |
| Books | 25,000 | 45,000 | 42,000 | 28,000 |
| **Difference** | **\$0** | **\$3,000** | **\$3,000** | **\$0** |

A bank reconciliation at April 30 compares \$28,000 with \$28,000 and finds nothing. The proof of cash shows \$3,000 of receipts and \$3,000 of payments that the books do not know about. An honest mistake can leave the same pattern, such as a bank error made and put right within the month, so the difference says where to look and not yet what happened.

It has a limit, too. Like any reconciliation, a proof of cash cannot find what is in neither record. Cash sales that someone pocketed before they were recorded or deposited are missing from both sides, and all four columns still agree.

<Picture name="puzzle-plug" />

The proof is also only as good as its lists. Deposits in transit have to be deposits that someone can name, and not the number that makes a column agree. The City of Oneida, New York, had a bank reconciliation every month. For one account, though, the deposits in transit were worked out from the difference, as what the state's auditors called a "plug". The auditors found them \$39,361 too high in June 2025, and the city's outside accountant, after going back through the records, told them that the same difference was there every month from January. A real deposit in transit reaches the bank within days. The lists also held \$25,665 of journal entries between the city's own accounts, although no money was on its way to a bank ([audit report 2026M-58](https://www.osc.ny.gov/files/local-government/audits/2026/pdf/oneida-city-2026-58.pdf), September 2026). The report accuses nobody of taking money, and the city disagreed with parts of it.

<MultipleChoice id="MCQ-FAR-01586">

Panda Industries' bank reconciliation at December 31, Year 2, has no unexplained difference. Its controller then prepares a proof of cash for December. Which of the following, if it had happened in December, would the proof of cash reveal even though the reconciliation did not?

- Cash sales that a clerk kept and never recorded or deposited
  > Neither record has these sales, so nothing disagrees. Finding them takes evidence from outside the two records, such as an inventory count that comes up short.
- A sale on account in December that was recorded in January
  > No cash moved, so the sale is not in either cash record. A cutoff test of shipments and invoices would find it.
- A check that the books recorded at less than the bank paid on it
  > This would leave the adjusted balance per books higher than the adjusted balance per bank at December 31, so the reconciliation itself would show a difference.
- [o] Cash taken from the account and put back, with neither recorded
  > The two movements cancel in the ending balance. In the proof of cash, the bank's receipts and disbursements are both higher than the books' by the same amount.

A bank reconciliation compares two balances on one date, so it cannot see money that left and came back between dates. A proof of cash also compares the month's receipts and disbursements, and both would be off by the same amount. Like any reconciliation, it cannot find what is in neither record.

```drawing
id: FIG-FAR-01215
# The balance at each end never shows the gap
text: A timeline. December 1: Balances agree. Cash taken. Cash put back. December 31: Balances agree. A period: Missing, with no record.
timeline 0..10 pad=60
- 0 w=380 December 1 ;; Balances agree
- 3 w=340 Cash taken
- 7 w=340 Cash put back
- 10 w=380 December 31 ;; Balances agree
- span green 3..7 Missing, with no record
```

</MultipleChoice>

### Reconciling Intercompany Balances {/* #reconciling-intercompany-balances */}

Companies in a group keep two records of every balance between them: a parent's receivable from its subsidiary is the subsidiary's payable to the parent. Consolidated statements eliminate the pair in full, whatever the parent's ownership percentage, so the two must agree before they are eliminated. A difference left in place would show up in the consolidated balance sheet as an amount the group owes itself, and one forced out with a plug would hide whatever caused it.

The reconciliation works like any other with two halves. Most differences are items in transit, recorded by one company and not yet by the other: cash the subsidiary has sent that has not reached the parent, goods shipped FOB shipping point that the buyer has not yet recorded, or a charge the parent has billed that has not reached the subsidiary. Each is recorded as of the balance sheet date by the company that has not caught up, and then the agreed balances are eliminated. A difference that is not in transit is an error on one side and is corrected there.

<Picture name="mailbox" />

Bear Co.'s ledger shows a \$75,000 receivable from its subsidiary, Polar Co., at December 31, and Polar's shows a \$68,000 payable to Bear. Polar mailed a \$7,000 payment on December 30, and it reached Bear on January 3. The \$7,000 is recorded as cash in transit at December 31 (debit cash, credit the receivable from Polar), which leaves both balances at \$68,000, and the \$68,000 is eliminated.

<MultipleChoice id="MCQ-FAR-00912">

At December 31, Year 2, Grizzly Inc. shows a \$120,000 receivable from its 80%-owned subsidiary, Cub Co., which shows a \$96,000 payable to Grizzly. The difference is \$15,000 of cash that Cub mailed on December 30 and Grizzly received in January, and \$9,000 of goods that Grizzly shipped FOB shipping point on December 29 and Cub recorded in January. What amount of intercompany receivable and payable should be eliminated in consolidation at year-end?

- \$84,000
  > This eliminates 80% of the agreed balance, matching Grizzly's ownership. Intercompany balances are eliminated in full, whatever the ownership percentage.
- \$96,000
  > This takes Cub's payable as recorded. Cub owned the goods from the moment they shipped FOB shipping point, so its payable at December 31 should include the \$9,000.
- [o] \$105,000
  > Grizzly's receivable less the \$15,000 of cash in transit, and Cub's payable plus the \$9,000 of goods in transit, both reach \$105,000.
- \$120,000
  > This takes Grizzly's receivable as recorded. The \$15,000 Cub sent on December 30 is cash in transit; it belongs in consolidated cash, not in a receivable from Cub.

Bring both records to the same cutoff before eliminating. Grizzly records the cash in transit: \$120,000 - \$15,000 = \$105,000. Cub records the goods it owned at year-end and the payable for them: \$96,000 + \$9,000 = \$105,000. The agreed \$105,000 is eliminated in full; the noncontrolling interest does not change how much of an intercompany balance is eliminated.

```drawing
id: FIG-FAR-01216
# The right balance lies between the two records
text: A running total: Grizzly shows, $120,000; cash in the mail, minus $15,000; eliminated, $105,000; goods on the way, minus $9,000; Cub Co. shows, $96,000.
bridge h=360 min=85000 $
- (start) Grizzly // shows | 120000
- Cash in // the mail | -15000
- (total) Eliminated | 105000
- Goods on // the way | -9000
- (total) Cub Co. // shows | 96000
small The columns start at $85,000.
[phone]
table | Amount
- Grizzly shows | $120,000
- Cash in the mail | (15,000)
- (total) Eliminated | $105,000
- Goods on the way | (9,000)
- (total) Cub Co. shows | $96,000
```

</MultipleChoice>

---

## Exercise 1: Bear Co. (Bank Reconciliation) {/* #exercise-1-bear-co-bank-reconciliation */}

{/* #EX-FAR-00002 */}

Bear Co. reconciles its operating account at the end of every month. Which side each reconciling item belongs on, and why only book-side items are recorded, is taught in [Bank Reconciliations](../assets/cash-and-receivables.md#bank-reconciliations); this exercise applies those rules to a draft that does not balance.

### Source Data {/* #source-data */}

The November, Year 1, bank statement and Bear's records show:

| Item | Amount |
|---|---:|
| Balance per bank statement, November 30 | \$52,500 |
| Balance per general ledger, November 30 | 52,375 |
| Deposit recorded November 30, credited by the bank December 1 | 6,400 |
| Bank service charge, November 30 | 45 |
| Interest credited by the bank, November 30 | 60 |
| Panda Industries check returned NSF, November 25 | 1,850 |
| Check drawn by Bear Creek Landscaping LLC, charged to Bear's account November 24 | 700 |

Bear Creek Landscaping is another customer of the bank, not a party Bear deals with. October's reconciliation listed two outstanding checks, number 2188 for \$1,200 and number 2196 for \$2,500, and both cleared the bank in November. Four checks written in November need attention:

| Check | Per cash disbursements journal | Per bank statement |
|---|---:|---:|
| 2207 | \$3,150 | Not cleared |
| 2209 | 2,390 | \$2,930 |
| 2211 | 1,840 | Not cleared |
| 2214 | 4,610 | Not cleared |

Check 2209 paid an invoice from Sloth Security for \$2,930; the invoice and the image of the canceled check both show \$2,930.

### Staff Draft {/* #staff-draft */}

| Balance per bank | | Balance per books | |
|---|---:|---|---:|
| Balance, Nov 30 | \$52,500 | Balance, Nov 30 | \$52,375 |
| Add: deposit in transit | 6,400 | Add: interest | 60 |
| Less: outstanding checks 2188, 2207, 2211, 2214 | (10,800) | Add: error on check 2209 | 540 |
| | | Less: NSF check | (1,850) |
| | | Less: service charge | (45) |
| **Adjusted balance** | **\$48,100** | **Adjusted balance** | **\$51,080** |

The staff accountant noted an unreconciled difference of \$2,980 and proposed recording the book-side items plus a credit to cash and a debit to miscellaneous expense for \$2,980, "so the books agree with the bank."

Before reading on, decide what the \$2,980 is made of.

### Review Findings {/* #review-findings */}

**The plug.** The proposed \$2,980 entry has no source document behind it. It would make the books agree with a bank-side total that is itself wrong, and it would hide the three errors below, which explain the whole difference.

**Check 2188 is not outstanding.** It was carried over from October's list, but it cleared in November. Every check on the list must be compared with the checks paid on the current statement. Outstanding checks are \$9,600 (\$3,150 + \$1,840 + \$4,610), not \$10,800. This explains \$1,200.

<Picture name="mixup" />

**The bank error is missing.** The \$700 Bear Creek Landscaping check is the bank's mistake. It is added back to the balance per bank, and Bear asks the bank to reverse it. Bear's books are right, so no entry is recorded. This explains \$700.

**The check error has the wrong sign.** The check cleared at \$2,930, its correct amount, but Bear recorded \$2,390. Bear's books understate the disbursement, so the book balance is \$540 too high and the \$540 is subtracted. The draft added it, which leaves a \$1,080 error, twice the item. Two clues point to it: the original \$540 error is divisible by 9, the mark of a transposition, and a difference of twice an item suggests a sign error. This explains the remaining \$1,080 (\$1,200 + \$700 + \$1,080 = \$2,980).

```drawing
id: FIG-FAR-00185
# What the $2,980 was made of
text: A bar of the $2,980 difference in three parts: $1,200 for check 2188, which had cleared, $700 for the bank error that was left out, and $1,080 for check 2209, twice its $540 error because the draft added it.
stack max=2980 The unreconciled difference: $2,980
- gray 1200 $1,200 ;; Check 2188 // had cleared
- gray 700 $700 ;; Bank error // left out
- green 1080 $1,080 ;; Check 2209: twice $540, // added, not subtracted
```

**What the draft got right.** The \$6,400 deposit is a deposit in transit; the December statement shows it credited on December 1, so it is a timing difference with no entry. The service charge, the interest, and the NSF check are book-side items that Bear learned about from the statement, and all three need entries.

<MultipleChoice id="MCQ-FAR-00913">

Bear Co.'s November 30, Year 2, list of outstanding checks totaled \$9,600 but included a \$1,200 check that had cleared in November. Bear wrote \$64,000 of checks in December. The December bank statement shows charges of \$63,395: \$61,500 of checks paid, including another customer's \$700 check charged in error; a \$45 service charge; and a \$1,850 NSF customer check. What amount should Bear list as outstanding checks at December 31, Year 2?

- \$9,705
  > This subtracts the \$45 service charge and the \$1,850 NSF check along with Bear's own checks paid (\$63,395 - \$700 = \$62,695). Neither is a check Bear wrote; both are book-side items that Bear records.
- \$10,900
  > This treats the \$700 check charged in error as one of Bear's. It is a bank error, added back to the balance per bank, and not one of Bear's checks paid.
- [o] \$11,600
  > The corrected November list is \$8,400. Bear's own checks paid in December are \$60,800 (\$61,500 - \$700), so outstanding checks are \$8,400 + \$64,000 - \$60,800.
- \$12,800
  > This carries the \$1,200 check that cleared in November. A check stays on the list only until it clears, so November's list should have been \$8,400.

Roll the list forward: outstanding checks at the start of the month, plus checks written, less Bear's own checks paid by the bank. Correcting November's list to \$8,400 and removing the bank's error gives \$8,400 + \$64,000 - \$60,800 = \$11,600. Each check on the list is compared with the checks paid on the statements; otherwise a check that cleared long ago stays on the list and hides a difference.

```drawing
id: FIG-FAR-01217
# The list of outstanding checks rolls like an account
text: A running total: November list, $9,600; cleared in November, minus $1,200; written in December, plus $64,000; Bear's checks paid, minus $60,800; December list, $11,600.
bridge h=380 $
- (start) November // list | 9600
- Cleared in // November | -1200
- Written in // December | +64000
- Bear's checks // paid | -60800
- (total) December // list | 11600
[phone]
table | Amount
- November list | $9,600
- Cleared in November | (1,200)
- Written in December | 64,000
- Bear's checks paid | (60,800)
- (total) December list | $11,600
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00914">

Bear Co.'s check 3112 paid a \$1,870 invoice from Sloth Security that Bear had recorded in accounts payable. The check cleared the bank at \$1,870, its correct amount, but Bear recorded it in its cash disbursements journal as \$1,780. Bear's November 30, Year 2, bank reconciliation also lists \$9,600 of outstanding checks. Which of the following entries corrects Bear's books?

- Debit cash \$90; credit accounts payable \$90
  > This runs the correction the wrong way. Bear recorded \$90 too little paid, so its cash is \$90 too high, and the invoice it paid still shows \$90 owed.
- [o] Debit accounts payable \$90; credit cash \$90
  > Bear's books understate the payment by \$90, so cash is \$90 too high and the invoice still carries a \$90 balance in payables. The entry completes the payment on the books.
- Debit miscellaneous expense \$90; credit cash \$90
  > The \$90 is part of an invoice already recorded, not a new expense. Charging it to expense would leave \$90 in accounts payable for an invoice that has been paid in full.
- Debit accounts payable \$1,870; credit cash \$1,870
  > This records the whole check again. Bear already recorded \$1,780 of it, so only the \$90 difference is missing.

The check cleared at its correct amount, so the bank is right and the error is in the books. On the reconciliation, the \$90 is subtracted from the balance per books; in the books, the correction finishes paying the invoice. The \$90 is divisible by 9, the mark of a transposition.

```journal
Nov 30, Year 2
Dr. Accounts payable[l] 90
    Cr. Cash[a] 90
```

```drawing
id: FIG-FAR-01218
# The last $90 of the payment is not in the books
text: A bar. Check 3112, as the bank paid it: $1,870: $1,780 (recorded) and $90 (still to record).
stack max=1870 Check 3112, as the bank paid it: $1,870
- gray 1780 $1,780 ;; Recorded
- green 90 $90 ;; Still to record
```

</MultipleChoice>

### Corrected Reconciliation and Entry {/* #corrected-reconciliation-and-entry */}

| Balance per bank | | Balance per books | |
|---|---:|---|---:|
| Balance, Nov 30 | \$52,500 | Balance, Nov 30 | \$52,375 |
| Add: deposit in transit | 6,400 | Add: interest | 60 |
| Add: bank error | 700 | Less: error on check 2209 | (540) |
| Less: outstanding checks | (9,600) | Less: NSF check | (1,850) |
| | | Less: service charge | (45) |
| **Adjusted balance** | **\$50,000** | **Adjusted balance** | **\$50,000** |

Bear records only the book-side items, in one entry. The NSF check goes back to Panda Industries' receivable, because Panda still owes the money, and the check error is corrected against Sloth Security's payable:

```journal
Nov 30
Dr. Accounts receivable[a] 1,850
Dr. Bank service charge expense[x] 45
Dr. Accounts payable[l] 540
    Cr. Interest income[r] 60
    Cr. Cash[a] 2,375
```

The ledger now shows \$50,000, the adjusted cash balance. The debit to receivables must post to Panda's account in the subledger too, or next month's receivables reconciliation will be off by \$1,850. Had the staff entry been booked instead, cash would have been understated by \$1,900, the cleared check still on the outstanding list and the bank error, and December's reconciliation would not have balanced when the bank reversed the \$700.

<MultipleChoice id="MCQ-FAR-00915">

Panda Industries' bank statement shows a balance of \$41,200 at December 31, Year 1, and its general ledger shows \$38,950. Panda has recorded none of the bank's charges or collections. The reconciliation turns up the following:

| Item | Amount |
|---|---:|
| Deposit recorded December 31, credited by the bank January 2 | \$3,600 |
| Checks written in December that have not cleared | 5,300 |
| Check 501, carried on November's outstanding check list, which cleared in December | 1,100 |
| Another bank customer's check charged to Panda's account in error | 400 |
| Note receivable collected by the bank for Panda | 2,000 |
| Customer's check returned for insufficient funds | 1,015 |
| Bank service charge | 35 |

What amount should Panda report as cash in its December 31, Year 1, balance sheet?

- \$38,800
  > This subtracts check 501 as if it were still outstanding. It cleared in December, so the bank balance already reflects it, and subtracting it again counts it twice.
- \$39,500
  > This ignores the bank's error. The \$400 charge belongs to another customer, so it is added back to the balance per bank, and Panda asks the bank to reverse it.
- [o] \$39,900
  > Bank side: \$41,200 + \$3,600 - \$5,300 + \$400 = \$39,900. Book side: \$38,950 + \$2,000 - \$1,015 - \$35 = \$39,900.
- \$40,915
  > This leaves out the returned check. The customer's payment was never collected, so the \$1,015 comes out of cash and goes back to accounts receivable.

Both sides reach \$39,900. Only the book-side items are recorded; the deposit in transit, the outstanding checks, and the bank error are fixed on the bank side or clear on their own.

```journal
Dec 31, Year 1
Dr. Cash[a] 950
Dr. Accounts receivable[a] 1,015
Dr. Bank service charge expense[x] 35
    Cr. Note receivable[a] 2,000
```

```drawing
id: FIG-FAR-01219
# Only three items change the bank's side
text: A running total: Balance per bank, $41,200; deposit in transit, plus $3,600; outstanding checks, minus $5,300; bank error, plus $400; cash, $39,900. Check 501 has cleared, so it is not outstanding.
bridge h=360 min=35000 $
- (start) Balance // per bank | 41200
- Deposit in // transit | +3600
- Outstanding // checks | -5300
- Bank // error | +400
- (total) Cash | 39900
small The columns start at $35,000. Check 501 has cleared, so it is not outstanding.
[phone]
table | Amount
- Balance per bank | $41,200
- Deposit in transit | 3,600
- Outstanding checks | (5,300)
- Bank error | 400
- (total) Cash | $39,900
small Check 501 has cleared, so it is not outstanding.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00916">

Grizzly Inc.'s December 31, Year 2, bank reconciliation identifies the following items. Grizzly has recorded none of the bank's charges or credits.

| Item | Amount |
|---|---:|
| Deposits in transit | \$4,200 |
| Outstanding checks | 6,900 |
| Note receivable collected by the bank for Grizzly, \$3,000 plus \$90 of interest | 3,090 |
| Interest credited by the bank on the account | 150 |
| Bank service charge | 60 |
| Customer's check returned for insufficient funds | 2,300 |
| Another customer's deposit credited to Grizzly's account by the bank in error | 800 |

Grizzly also recorded a \$530 customer remittance in its cash receipts journal as \$350. By what net amount should Grizzly's adjusting entry increase cash in its general ledger?

- \$700
  > This corrects the remittance error in the wrong direction. Grizzly recorded \$180 too little cash, so the correction adds \$180.
- \$970
  > This leaves out the \$90 of interest the bank collected with the note. Grizzly earned that interest, and the bank has deposited it, so it is a book-side addition.
- [o] \$1,060
  > The book-side items: \$3,090 + \$150 + \$180 - \$60 - \$2,300. The deposits in transit, the outstanding checks, and the bank's error adjust the balance per bank.
- \$1,860
  > This adds the \$800 the bank credited in error as if it were a collection for Grizzly. The deposit belongs to another customer, so it is subtracted from the balance per bank, and Grizzly records nothing.

Only book-side items are recorded: the bank's credits that Grizzly has not recorded (the note, its interest, and the interest on the account), the bank's charges (the service charge and the NSF check), and Grizzly's own error.

```journal
Dec 31, Year 2
Dr. Cash[a] 1,060
Dr. Accounts receivable[a] 2,300
Dr. Bank service charge expense[x] 60
    Cr. Note receivable[a] 3,000
    Cr. Interest income[r] 240
    Cr. Accounts receivable[a] 180
```

```drawing
id: FIG-FAR-01220
# Only five items reach Grizzly's ledger
text: A running total: Note and interest, $3,090; account interest, plus $150; receipt error, plus $180; service charge, minus $60; returned check, minus $2,300; net increase, $1,060.
bridge h=360 $
- (start) Note and // interest | 3090
- Account // interest | +150
- Receipt // error | +180
- Service // charge | -60
- Returned // check | -2300
- (total) Net // increase | 1060
[phone]
table | Amount
- Note and interest | $3,090
- Account interest | 150
- Receipt error | 180
- Service charge | (60)
- Returned check | (2,300)
- (total) Net increase | $1,060
```

</MultipleChoice>

### Certified and Stale Checks {/* #certified-and-stale-checks */}

Two kinds of checks on the outstanding list need a second look. A **certified check** is one the bank has guaranteed. When Bear asks its bank to certify a check, the bank deducts the amount from Bear's account at once and holds it to pay the check, so the balance per bank already reflects the payment, even if the payee has not yet cashed it. A certified check is therefore never an outstanding check; listing it subtracts it twice. On the books it is recorded when it is issued, like any other check.

<Picture name="stale-check" />

A **stale check** is one that has been outstanding for a long time, often six months or more, because the payee lost it or never cashed it. Banks are not required to pay checks more than six months old, and many companies void them. Voiding takes the check off the outstanding list and puts the cash back on the books, but it does not cancel the debt the check was meant to pay. A liability is removed only when it is paid or the creditor legally releases the debtor, so the void reinstates the payable (or records a liability for unclaimed property), never income. If the payee cannot be found, state unclaimed property laws require the amount to be remitted to the state after a dormancy period, and that remittance settles the liability.

Bear Co. finds that check 1942, \$800 to a former supplier, has been on its outstanding list for 14 months. Bear voids it:

```journal
Dec 31
Dr. Cash[a] 800
    Cr. Accounts payable[l] 800
```

Both sides of the reconciliation rise by \$800: the check leaves the outstanding list, and the books take the cash back.

<MultipleChoice id="MCQ-FAR-00917">

Polar Co.'s bank statement shows a balance of \$84,600 at December 31, Year 2. Polar's checks that the bank has not yet paid total \$12,300, including a \$4,000 check that the bank certified on December 28. Deposits in transit total \$5,200, and the statement shows a \$40 service charge that Polar has not recorded. What amount should Polar report as cash in its December 31, Year 2, balance sheet?

- \$76,300
  > This leaves out the deposits in transit. Polar has recorded the \$5,200 of deposits, and the bank will credit them in January, so they are added to the balance per bank.
- \$77,500
  > This lists the certified check as outstanding. The bank deducted the \$4,000 when it certified the check, so the balance per bank already reflects it, and subtracting it again counts it twice.
- \$81,460
  > This subtracts the service charge from the balance per bank. The bank has already deducted it; it is a book-side item that Polar records.
- [o] \$81,500
  > The balance per bank, plus the deposits in transit, less the \$8,300 of checks that are truly outstanding: \$84,600 + \$5,200 - \$8,300.

As far as the bank balance is concerned, a certified check is paid on the day it is certified. Only the other \$8,300 of checks are outstanding, so the adjusted balance per bank is \$84,600 + \$5,200 - \$8,300 = \$81,500. The \$40 service charge is a book-side item: Polar records it, and its adjusted balance per books should then reach the same \$81,500.

```drawing
id: FIG-FAR-01221
# The certified check is no longer outstanding
text: A bar. Checks not yet paid: $12,300: $8,300 (outstanding: comes off the $84,600) and $4,000 (certified: already off it).
stack max=12300 Checks not yet paid: $12,300
- green 8300 $8,300 ;; Outstanding: comes off the $84,600
- (hatch) 4000 $4,000 ;; Certified: already off it
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00918">

In February, Year 1, Bear Co. wrote a \$2,600 check to pay a recorded account payable for office supplies. The check is still outstanding, the supplier has closed, and Bear cannot find its owners. The state's unclaimed property law requires unclaimed payments to be remitted to the state after three years. Bear voids the check on December 31, Year 2. Which of the following entries should Bear record?

- Debit accounts payable \$2,600; credit cash \$2,600
  > This records the payment a second time. The check was recorded when it was written; voiding it reverses that entry, which increases cash.
- Debit cash \$2,600; credit miscellaneous income \$2,600
  > Voiding the check does not cancel the debt. A liability is removed only when it is paid or the creditor legally releases Bear, and the unclaimed property law will require Bear to remit the amount to the state.
- Debit cash \$2,600; credit supplies expense \$2,600
  > Bear received and used the supplies, so their cost stands. Only the payment is undone, and the debt it was meant to settle comes back.
- [o] Debit cash \$2,600; credit accounts payable \$2,600
  > Voiding reverses the payment: the cash returns to the books, and Bear again owes the \$2,600, to the supplier's owners or, if they are never found, to the state.

A stale check comes off the outstanding list when it is voided, and the book balance rises by the same \$2,600, so both sides of the reconciliation move together. The obligation remains. Bear carries the liability until it pays the supplier's owners or remits the amount to the state under its unclaimed property law, and either payment settles it.

```drawing
id: FIG-FAR-01222
# Voiding the check brings the debt back
text: A timeline. February, Year 1: Bear writes the check. December 31, Year 2: Check voided. After three years: The state is paid. A period: No debt in the books. A period: Bear owes $2,600.
timeline 0..40 pad=60
- 2 w=460 February, Year 1 ;; Bear writes the check
- 24 w=460 December 31, Year 2 ;; Check voided
- 38 w=440 After three years ;; The state is paid
- span gray 2..24 No debt in the books
- span green 24..38 Bear owes $2,600
```

</MultipleChoice>

### Undelivered (Held) Checks {/* #undelivered-held-checks */}

Another common exam trap is a check written and recorded in the cash disbursements journal before year-end, then kept in the company's safe or desk drawer and mailed in Year 2. Because the check has not left the company's control by December 31, no payment has occurred. An **undelivered (held) check** is **not** an outstanding check: listing it as outstanding would understate both cash and accounts payable at year-end (sometimes used improperly to dress up the current ratio).

Leave the held check off the outstanding check list and reverse the disbursement on the books as of December 31. For example, if Bear Co. wrote and recorded a \$3,200 check to a vendor on December 30, Year 1, but held it in the safe until January 4, Year 2, Bear reverses it at year-end:

```journal
Dec 31, Year 1
Dr. Cash[a]                      3,200
    Cr. Accounts payable[l]          3,200
```

When Bear actually mails the check on January 4, Year 2, it records the payment in Year 2 (`Dr. Accounts payable`, `Cr. Cash`). By contrast, a check actually mailed on December 31 has left the company's control: it is a valid outstanding check (deducted on the bank side) and needs no book adjustment.

### Transfers Between Bank Accounts {/* #transfers-between-bank-accounts */}

<Picture name="moves-cash" />

Companies with more than one bank account move cash among them, and each transfer appears in two reconciliations. When Bear writes a check on its operating account and deposits it in its payroll account, its books should record both sides on the same date, a disbursement from one account and a receipt in the other, so total cash does not change. The banks take a few days to catch up. Until the paying bank pays it, the transfer is an outstanding check in the operating account's reconciliation; until the receiving bank credits it, it is a deposit in transit in the payroll account's. Both are bank-side timing items, and neither needs an entry.

Trouble starts when the two sides are recorded in different periods. If the receipt is recorded before year-end and the disbursement after, the same cash is counted in both accounts, and cash is overstated; recorded the other way round, the cash is in neither account, and cash is understated. Either way the books are wrong, and the side recorded late is recorded in the right period. The auditor's bank transfer schedule, which looks for the first pattern, is covered in [Kiting](../../aud/auditing-specific-accounts-and-transactions/auditing-cash-and-investments.md#kiting).

<Picture name="coin-move" />

On December 30, Bear transfers \$15,000 from its operating account to its payroll account by check and records both sides that day. The payroll bank credits the deposit on January 2, and the operating bank pays the check on January 3. At December 31, the \$15,000 is an outstanding check in the operating account's reconciliation and a deposit in transit in the payroll account's, and Bear's total cash is unaffected.

```drawing
id: FIG-FAR-00186
# On December 31, neither bank has moved the money
text: A timeline across year-end. Bear Co. records both sides of the $15,000 transfer on December 30. It is a deposit in transit in the payroll account until January 2, when the payroll bank credits it, and an outstanding check in the operating account until January 3, when the operating bank pays it.
slide: far/3.2/trans
timeline pad=0 0..8
- year gray 0..3 Year 1
- year gray 3..8 Year 2
- 1 w=400 December 30 ;; Bear Co. records // both sides
- 4.6 w=330 January 2 ;; The payroll bank // credits it
- 7 w=330 January 3 ;; The operating bank // pays it
- span green 1..4.6 Payroll: deposit in transit
- span gray 1..7 row=2 Operating: outstanding check
```

<MultipleChoice id="MCQ-FAR-00919">

On December 30, Year 2, Grizzly Inc. recorded a \$25,000 check drawn on First Bear Bank and deposited in its Cub Savings account. Cub Savings credited it on December 31, but First Bear paid it on January 4. First Bear's December 31 statement shows \$140,000. Other uncleared checks on First Bear total \$18,000, and a \$6,000 deposit is in transit to it. What is the adjusted cash balance of the First Bear account at December 31, Year 2?

- \$97,000
  > This leaves out the \$6,000 deposit in transit, which Grizzly has recorded and the bank will credit in January.
- [o] \$103,000
  > The transfer check is outstanding at First Bear like any other check: \$140,000 + \$6,000 - \$18,000 - \$25,000.
- \$128,000
  > This leaves the transfer check off the outstanding list because the cash stayed within Grizzly. First Bear had not paid it by December 31, so its balance still includes \$25,000 that Grizzly's books have already moved to Cub Savings.
- \$153,000
  > This treats the transfer as a deposit in transit in the account it came from. It is a deposit only in the receiving account; in the paying account it is an outstanding check.

Each side of a transfer appears in the reconciliation of its own account. Grizzly recorded the disbursement from First Bear on December 30, and the bank paid it in January, so it is an outstanding check: \$140,000 + \$6,000 - \$18,000 - \$25,000 = \$103,000. At Cub Savings, which credited the deposit on December 31, the transfer is not a reconciling item at all. Grizzly's total cash counts the \$25,000 once, in Cub Savings.

```drawing
id: FIG-FAR-01223
# First Bear still holds $25,000 that Grizzly has moved
text: A bar. First Bear's balance and the deposit in transit: $146,000: $103,000 (Grizzly's cash in First Bear), $25,000 (the transfer) and $18,000 (other checks).
stack max=146000 First Bear's balance and the deposit in transit: $146,000
- green 103000 $103,000 ;; Grizzly's cash in First Bear
- dark 25000 $25,000 ;; The transfer
- gray 18000 $18,000 ;; Other checks
```

</MultipleChoice>

#### A Schedule of Transfers Around Year-End {/* #a-schedule-of-transfers-around-year-end */}

A company with several accounts can check all of its transfers at once. A **schedule of transfers** lists each one made in the days before and after year-end with four dates: when the money left one account and when it reached the other, by the books and by the banks. This is Grizzly Inc.'s for December 31, Year 1:

| Transfer | Out, books | In, books | Out, bank | In, bank | Cash at year-end |
|---|---|---|---|---|---|
| 1: \$6,000 | Dec. 30 | Dec. 30 | Jan. 3 | Jan. 2 | Right |
| 2: \$9,000 | **Jan. 2** | Dec. 31 | Jan. 4 | Jan. 3 | \$9,000 too high |
| 3: \$4,000 | Dec. 31 | **Jan. 2** | Jan. 4 | Jan. 3 | \$4,000 too low |

```drawing
id: FIG-FAR-00187
# Where is each transfer on December 31?
text: Two timelines across year-end. In transfer 2, $9,000 goes into payroll on December 31 and out of the main account on January 2, so on December 31 it is in both accounts, and cash is too high. In transfer 3, $4,000 goes out of the main account on December 31 and into payroll on January 2, so on December 31 it is in neither, and cash is too low.
slide: far/3.3/years/2
cap Transfer 2, $9,000: in both, so cash is too high
timeline pad=0 0..8
- year gray 0..4 Year 1
- year gray 4..8 Year 2
- 3 w=400 December 31 ;; Into payroll
- 5.6 w=400 January 2 ;; Out of main
- span green 3..5.6
cap Transfer 3, $4,000: in neither, so cash is too low
timeline pad=0 0..8
- year gray 0..4 Year 1
- year gray 4..8 Year 2
- 3 w=400 December 31 ;; Out of main
- 5.6 w=400 January 2 ;; Into payroll
- span gray 3..5.6
```

Read the books' two dates first. When both are on the same side of year-end, as in transfer 1, total cash is right, whatever the banks did. When the money comes in before year-end and goes out after it, as in transfer 2, it is in both accounts on December 31. When it goes out before and comes in after, as in transfer 3, it is in neither. The banks' dates only say which transfers are reconciling items: transfer 1 is an outstanding check in one account and a deposit in transit in the other.

Together, the two mistakes leave Grizzly's cash \$5,000 too high (\$9,000 - \$4,000). The correction moves the late side of each into December: the payment of transfer 2 and the receipt of transfer 3. Because the late side is always in January, a schedule that stops at December 31 would miss both.

<Picture name="government" />

A transfer that nobody makes is missing from the schedule altogether. In the City of Fulton, New York, one checking account took in and paid out money for the city's other accounts, which made it necessary to settle up among them. The state's auditors found that in 2024 "Routine transfers between City bank accounts totaling \$5.3 million were not completed." That may explain, they said, why single accounts did not agree with the bank: at the end of 2024, the books of 21 of the city's 22 accounts did not, and as of May 2026 its last completed reconciliations were for December 2022. It could not explain why cash was off by about \$1.0 million for all of the accounts together, since a transfer changes no total. For that, the auditors pointed to collections and payments that had not been recorded properly ([audit report 2026M-87](https://www.osc.ny.gov/files/local-government/audits/2026/pdf/fulton-city-2026-87.pdf), September 2026). They did not accuse anyone of taking money.

<Picture name="visiting-cash" />

Every date can also be right while the balance still gives a wrong picture. The SEC found that on December 26, 2019, a related business sent the cannabis company Acreage Holdings about \$4.2 million, which Acreage had promised to send back, and that the money went back on January 3, 2020. With it, Acreage's internal records showed \$30.7 million of cash at December 31 rather than \$26.5 million. In the SEC's words, Acreage "engaged in a round-trip transfer of cash with an affiliated but unconsolidated entity". Acreage settled without admitting or denying the findings, with a \$225,000 penalty ([order of January 10, 2025](https://www.sec.gov/files/litigation/admin/2025/34-102141.pdf)). The \$30.7 million never reached its published statements, because the entry was reversed after employees raised it. The money really moved, so this is not kiting. What gives it away is January's side of the schedule, and the question of what each transfer was for.

<MultipleChoice id="MCQ-FAR-01587">

Bear Co. made three transfers between its own bank accounts around December 31, Year 2, on the following dates:

| Transfer | Paid, per books | Received, per books | Paid, per bank | Received, per bank |
|---:|---|---|---|---|
| \$15,000 | Dec. 31 | Dec. 31 | Jan. 4 | Jan. 2 |
| 10,000 | Jan. 2 | Dec. 31 | Jan. 5 | Jan. 3 |
| 7,000 | Dec. 30 | Jan. 2 | Jan. 4 | Jan. 3 |

By what net amount is the total cash in Bear's books overstated at December 31, Year 2?

- [o] \$3,000
  > The \$10,000 is in both accounts at year-end, and the \$7,000 is in neither: \$10,000 - \$7,000.
- \$10,000
  > This misses the \$7,000 transfer. Its payment was recorded in December and its receipt in January, so it is in neither account and offsets part of the overstatement.
- \$17,000
  > This adds the two errors as if both overstated cash. A payment recorded before its receipt leaves the cash out of both accounts, which understates it.
- \$18,000
  > This also counts the \$15,000 transfer because the banks processed it in January. Bear recorded both sides on December 31, so its total cash is right.

Compare the two dates in the books. Both sides of the \$15,000 transfer are in December, so total cash is right, and the banks' January dates only make it a reconciling item in each account. The \$10,000 came in before year-end and went out after it, so it is counted twice. The \$7,000 went out before year-end and came in after it, so it is not counted at all. Bear corrects the late side of each: the payment of the \$10,000 and the receipt of the \$7,000.

```drawing
id: FIG-FAR-01224
# Once, twice, or not at all
text: A table. $15,000, In December's books: In and out: once; Cash is off by: $0. 10,000, In December's books: In only: twice; Cash is off by: 10,000. 7,000, In December's books: Out only: not at all; Cash is off by: (7,000). Overstated, Cash is off by: $3,000.
table The transfer | In December's books | Cash is off by
- $15,000 | In and out: once | $0
- 10,000 | In only: twice | 10,000
- 7,000 | Out only: not at all | (7,000)
- (total) Overstated | | __$3,000__
[phone]
table Transfer | Counted | Off by
- $15,000 | Once | $0
- 10,000 | Twice | 10,000
- 7,000 | Not at all | (7,000)
- (total) Too high | | __$3,000__
```

</MultipleChoice>

---

## Exercise 2: Polar Co. (Trade Receivables) {/* #exercise-2-polar-co-trade-receivables */}

{/* #EX-FAR-00003 */}

Polar Co. sells outdoor equipment to retailers on 30-day terms. It began Year 1 with the year-end balances from the [allowance example in Cash and Receivables](../assets/cash-and-receivables.md#recording-the-allowance-write-offs-and-recoveries): gross receivables of \$200,000 and an allowance for credit losses of \$6,000, both agreed to the prior year's audited financial statements. The allowance is measured under the [CECL model](../assets/cash-and-receivables.md#the-allowance-for-credit-losses-cecl) with an aging schedule.

### Source Data {/* #source-data-1 */}

1. **Sales journal.** Credit sales for Year 1 were \$960,000.
2. **Cash receipts journal.** Receipts for Year 1 total \$950,000: collections on account of \$914,000, cash sales of \$30,000, and \$6,000 from the sale of a delivery van. The collections include \$1,000 from Sun Bear Outfitters, whose account was written off in the prior year. Polar reinstated the account (debit receivables, credit the allowance) before recording the collection.
3. **Credit memo register.** Credit memos for Year 1 total \$22,000. They include memo CM-418, dated December 20, for \$4,000: an allowance granted to Panda Sports for damaged goods it agreed to keep.
4. **Write-offs.** The credit manager approved write-offs of \$8,000.
5. **General ledger.** The receivables control account shows \$221,600 at December 31. Credit memos posted to it during the year total \$18,000. The allowance has a \$1,000 debit balance before the year-end adjustment.
6. **Subledger.** The aged trial balance totals \$210,500. The staff accountant ran it on Monday, January 4, Year 2, without entering an as-of date, so it includes \$9,000 of customer payments received and applied that day, all against invoices 1-30 days past due. It also lists invoice 7731 to Moon Bear Gear (\$2,500, dated October 20) twice.
7. **Shipping log.** A \$10,000 order for Black Bear Sports (cost \$6,000) shipped FOB shipping point on December 31 and was invoiced and recorded on January 4. Polar relieves inventory when it records an invoice.
8. **Loss rates.** Polar's aging uses expected loss rates of 1% for current balances, 5% for 1-30 days past due, 10% for 31-90 days, and 30% over 90 days.

### Staff Draft {/* #staff-draft-1 */}

The rollforward:

| Trade receivables, Year 1 | Amount |
|---|---:|
| Balance, January 1 | \$200,000 |
| Add: credit sales | 960,000 |
| Less: credit memos | (22,000) |
| Less: write-offs | (8,000) |
| Less: collections (balancing figure) | (908,400) |
| **Balance, December 31, per general ledger** | **\$221,600** |

The subledger reconciliation:

| Item | Amount |
|---|---:|
| Balance per general ledger | \$221,600 |
| Balance per subledger | 210,500 |
| **Difference** | **\$11,100** |
| CM-418, in subledger only; reverse it in the subledger | \$4,000 |
| Invoice 7731 entered twice in subledger; delete the duplicate | (2,500) |
| Unreconciled; write off to credit loss expense (under 5% of receivables) | 9,600 |
| **Total** | **\$11,100** |

For the allowance, the staff applied Polar's loss rates to the aged trial balance as run:

| Age | Balance | Rate | Required |
|---|---:|---:|---:|
| Current | \$150,000 | 1% | \$1,500 |
| 1-30 days past due | 31,000 | 5% | 1,550 |
| 31-90 days past due | 20,500 | 10% | 2,050 |
| Over 90 days past due | 9,000 | 30% | 2,700 |
| **Total** | **\$210,500** | | **\$7,800** |

The staff proposed credit loss expense of \$8,800, enough to turn the \$1,000 debit balance into a \$7,800 credit balance.

<MultipleChoice id="MCQ-FAR-00920">

At December 31, Year 2, Polar Co.'s receivables control account shows \$318,000. The aged trial balance, run on January 4, Year 3, without an as-of date, totals \$311,000 because it reflects payments that customers made that day. Polar computes its allowance for credit losses from the aging. Which of the following responses is appropriate?

- Write the \$7,000 off to credit loss expense as unreconciled
  > The difference is explained: the report was run four days late. Writing it off would charge credit loss expense for balances that customers paid days after year-end.
- Record the payments as collections in December, Year 2
  > The customers paid in January. Recording the payments in Year 2 would understate receivables and overstate cash at December 31, a cutoff error.
- Reverse the payments in the subledger to agree with the ledger
  > The payments are real and were applied correctly. Reversing them would make the customers' accounts wrong; the report, not the subledger, needs to change.
- [o] Make no entry, and rerun the aging as of December 31
  > Both records are right as of their own dates, so neither needs an entry. The aging is rerun as of December 31 to complete the reconciliation and because the allowance is computed on it.

This is a report-date difference: the ledger is as of December 31, and the aging as of January 4. Rerun as of December 31, the aging should total \$318,000 and agree with the ledger, and the \$7,000 of balances that were open at year-end return to their aging buckets, where the allowance for credit losses is computed on them.

```drawing
id: FIG-FAR-01225
# The aging was run four days too late
text: A timeline. December 31: The ledger: $318,000. January 4: The aging: $311,000. A period: Customers pay $7,000.
timeline 0..8 pad=0
- year gray 0..3 Year 2
- year gray 3..8 Year 3
- 2.4 w=480 December 31 ;; The ledger: $318,000
- 6.4 w=480 January 4 ;; The aging: $311,000
- span green 2.4..6.4 Customers pay $7,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00921">

Polar Co. finds a \$600 manual entry for one customer, posted by the sales manager, that debits the receivables control account and credits sales revenue. No invoice or subledger charge supports it, and the customer was billed at the contract price. Polar's materiality is \$40,000. Which of the following responses is appropriate?

- Enter a matching charge in the customer's subledger account
  > This makes the two records agree by making both wrong. The customer owes nothing more, so the subledger is right.
- Leave the entry, since it is far below materiality
  > Size is not the only test. The entry is unsupported revenue, and it shows that someone outside accounting can post to a control account and to revenue.
- [o] Reverse it against revenue and report it to the controller
  > The entry has no support, so the receivable and the revenue are reversed. Because someone outside accounting could post it, it is also a control finding to report.
- Reverse it to credit loss expense, as an uncollectible balance
  > The \$600 was never owed, so it is not a credit loss. Charging it to expense would leave \$600 of unsupported revenue in place.

The entry has no invoice behind it and no match in the subledger, and the customer was billed correctly, so the \$600 of receivables and revenue are unsupported. Polar reverses it:

```journal
Dec 31, Year 2
Dr. Sales revenue[r] 600
    Cr. Accounts receivable[a] 600
```

The amount is small, but the entry shows that someone outside accounting could post directly to a control account and to revenue. That is a control finding to report, not only an error to correct.

</MultipleChoice>

### Review Findings {/* #review-findings-1 */}

**The rollforward solves for collections.** Every line was available from a source, and collections on account are in the cash receipts journal: \$914,000, not \$908,400. Rebuilt from sources, the rollforward also needs a line the staff left out, the \$1,000 recovery reinstated, because reinstatement debits receivables before the collection credits them. The rebuilt rollforward ends at \$217,000 (\$200,000 + \$960,000 + \$1,000 - \$914,000 - \$22,000 - \$8,000), so the ledger holds \$4,600 that the source documents do not support. The staff's balancing figure absorbed that \$4,600 and the \$1,000 recovery, which is why it was \$5,600 short. Subtracting the cash receipts journal's \$950,000 total would have been wrong in the other direction, because cash sales and the van proceeds never touched receivables.

<Picture name="torn-tent" />

**CM-418 is a ledger error, not a subledger error.** The memo was approved, it is in the register, and the customer is entitled to it. Credit memos posted to the ledger total only \$18,000, so the \$4,000 memo never reached the ledger. Reversing it in the subledger, as the staff proposed, would make the two records agree and both be wrong. The ledger needs the entry.

**The duplicate invoice is a subledger error.** The staff handled it correctly: delete it from the subledger, with no ledger entry. It also inflated the 31-90 day bucket, which matters for the allowance.

**The "unreconciled" \$9,600 is two different things.** First, the aged trial balance includes the \$9,000 of January 4 receipts. That is a report-date difference: both records are right as of their own dates, so no entry is needed, but the aging must be rerun as of December 31. Writing it off would have charged \$9,000 of credit loss expense on balances that were collected four days later. Second, scanning the control account for postings that did not come from the subledger turns up one: an October 15 manual entry by the sales manager, debiting receivables and crediting sales for \$600, described as a "pricing correction" for Cub Outfitters. No invoice was issued, Cub's subledger account shows no such charge, and the credit department confirms Cub was billed at the contract price. The entry is unsupported and must be reversed. It is also a control finding: someone outside accounting could post directly to a control account and to revenue, and that should be reported to the controller, not only corrected.

With CM-418 and the duplicate invoice, that explains the whole \$11,100, and it shows that neither record was right. Corrected for these items, both come to the \$217,000 of the rebuilt rollforward:

```drawing
id: FIG-FAR-00188
# From the subledger to the ledger
text: A running total. The subledger as run is $210,500. Adding back $9,000 of January 4 receipts and taking off the $2,500 duplicate invoice gives $217,000, the balance that the documents support. The ledger is higher than that by the $4,000 credit memo it missed and the $600 manual entry, at $221,600.
bridge h=420 max=223000 min=204000 $
- (start) Subledger // as run | 210500
- January 4 // receipts | +9000
- Invoice // 7731 | -2500
- (total) Rollforward | 217000
- CM-418 | +4000
- Manual // entry | +600
- (total) Ledger | 221600
small The columns start at $204,000
[phone]
svg h=728
<text x="0" y="32" font-weight="500">Subledger as run</text><text x="816" y="32" text-anchor="end" font-weight="500">$210,500</text>
<bar x="0" y="48" width="295" class="dark" height="34" />
<text x="0" y="136">January 4 receipts</text><text x="816" y="136" text-anchor="end">+$9,000</text>
<bar x="295" y="152" width="408" class="green" height="34" />
<text x="0" y="240">Invoice 7731</text><text x="816" y="240" text-anchor="end">-$2,500</text>
<bar x="589" y="256" width="113" class="gray" height="34" />
<text x="0" y="344" font-weight="500">Rollforward</text><text x="816" y="344" text-anchor="end" font-weight="500">$217,000</text>
<bar x="0" y="360" width="589" class="dark" height="34" />
<text x="0" y="448">CM-418</text><text x="816" y="448" text-anchor="end">+$4,000</text>
<bar x="589" y="464" width="181" class="green" height="34" />
<text x="0" y="552">Manual entry</text><text x="816" y="552" text-anchor="end">+$600</text>
<bar x="771" y="568" width="27" class="green" height="34" />
<text x="0" y="656" font-weight="500">Ledger</text><text x="816" y="656" text-anchor="end" font-weight="500">$221,600</text>
<bar x="0" y="672" width="798" class="dark" height="34" />
small The bars start at $204,000
```

<Picture name="shipping-log" />

**A shipment is missing from both records.** The shipping log shows the December 31 shipment to Black Bear Sports. Under FOB shipping point terms, control passed to the customer at shipment, so the sale and receivable [belong in Year 1](../special-topics-and-transactions/revenue-recognition.md#satisfaction-at-a-point-in-time). Because it is missing from both the ledger and the subledger, no reconciliation could find it; only the shipping log does. This is a cutoff error, so it needs an entry, for both the revenue and the cost.

**The allowance used the wrong population.** The required allowance must be computed on the corrected aging as of December 31: the January 4 receipts restored to the 1-30 day bucket, the duplicate invoice removed from the 31-90 day bucket, and the Black Bear Sports invoice added to current balances.

<MultipleChoice id="MCQ-FAR-00922">

Polar Co.'s allowance for credit losses had a credit balance of \$14,000 at January 1, Year 2, and \$18,000 at December 31, Year 2, after the year-end adjustment. Polar's Year 2 income statement reports credit loss expense of \$21,000. During Year 2, Polar reinstated and collected \$1,500 of accounts it had written off in Year 1. Gross receivables rose from \$300,000 to \$350,000 during the year. What amount of accounts did Polar write off during Year 2?

- \$17,000
  > This leaves out the recovery. Reinstating a written-off account credits the allowance, so the allowance had \$1,500 more to absorb write-offs.
- [o] \$18,500
  > \$14,000 + \$21,000 of expense + \$1,500 reinstated - \$18,000 ending balance.
- \$21,000
  > This assumes that write-offs equal credit loss expense, as under the direct write-off method. Under the allowance method, the expense sets the allowance's balance, and write-offs reduce it.
- \$26,500
  > This reverses the beginning and ending balances. The rollforward starts with the January 1 balance and ends with the December 31 balance.

The allowance rolls forward like any account: beginning balance + credit loss expense + recoveries reinstated - write-offs = ending balance. \$14,000 + \$21,000 + \$1,500 - write-offs = \$18,000, so write-offs are \$18,500. The change in gross receivables is not needed.

```drawing
id: FIG-FAR-01226
# Write-offs are the one line left to find
text: A T account of Allowance for credit losses: debit side, Write-offs, $18,500; credit side, January 1, $14,000; credit side, Expense, $21,000; credit side, Recoveries, $1,500; credit side, December 31, $18,000.
tacct Allowance for credit losses
- left __Write-offs__ | __18,500__
- right January 1 | 14,000
- right Expense | 21,000
- right Recoveries | 1,500
- right (total) December 31 | 18,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00923">

Polar Co. relieves its perpetual inventory when it records an invoice. On December 31, Year 2, it shipped goods costing \$6,000 FOB shipping point, and it invoiced the customer \$10,000 on January 4, Year 3. If the error is not corrected, what is its effect on Year 2 gross profit and year-end Year 2 inventory, respectively?

- No effect; overstated
  > This sees that the goods are still in the inventory records but misses the sale. Control passed at shipment, so Year 2 is missing \$10,000 of revenue and \$6,000 of cost of goods sold.
- Overstated; understated
  > This runs in the opposite direction, as if Polar had recorded a January sale in December. Here a December sale was left out.
- Understated; no effect
  > This misses that Polar relieves inventory only when it records the invoice. Until then, the \$6,000 of goods it no longer owns stays in its inventory records.
- [o] Understated; overstated
  > Gross profit is understated by \$4,000 (\$10,000 of revenue less \$6,000 of cost), and inventory is overstated by the \$6,000 of goods that belonged to the customer at year-end.

Under FOB shipping point terms, control passes when the goods ship, so the sale belongs in Year 2. Leaving it out understates revenue by \$10,000, cost of goods sold by \$6,000, and gross profit by \$4,000. Because Polar relieves inventory only when it records the invoice, its December 31 inventory still includes \$6,000 of goods it no longer owns, and receivables are understated by \$10,000.

```drawing
id: FIG-FAR-01227
# One missed sale, in two parts
text: A bar. The $10,000 sale left out of Year 2: $6,000 (cost: still counted in inventory) and $4,000 (gross profit: missing).
stack max=10000 The $10,000 sale left out of Year 2
- gray 6000 $6,000 ;; Cost: still counted in inventory
- green 4000 $4,000 ;; Gross profit: missing
```

</MultipleChoice>

### Corrected Schedules and Entries {/* #corrected-schedules-and-entries */}

| Trade receivables, Year 1 | Amount |
|---|---:|
| Balance, January 1 | \$200,000 |
| Add: credit sales per sales journal | 960,000 |
| Add: December 31 shipment invoiced in January | 10,000 |
| Add: recoveries reinstated | 1,000 |
| Less: collections on account | (914,000) |
| Less: credit memos | (22,000) |
| Less: write-offs | (8,000) |
| **Balance, December 31** | **\$227,000** |

| Balance per ledger | | Balance per subledger | |
|---|---:|---|---:|
| Balance | \$221,600 | Balance as run | \$210,500 |
| Less: CM-418 not posted | (4,000) | Add: January 4 receipts | 9,000 |
| Less: unsupported entry | (600) | Less: duplicate invoice 7731 | (2,500) |
| Add: December 31 shipment | 10,000 | Add: December 31 shipment | 10,000 |
| **Corrected** | **\$227,000** | **Corrected** | **\$227,000** |

| Age | Balance | Rate | Required |
|---|---:|---:|---:|
| Current | \$160,000 | 1% | \$1,600 |
| 1-30 days past due | 40,000 | 5% | 2,000 |
| 31-90 days past due | 18,000 | 10% | 1,800 |
| Over 90 days past due | 9,000 | 30% | 2,700 |
| **Total** | **\$227,000** | | **\$8,100** |

The allowance rolls forward from \$6,000, less \$8,000 of write-offs, plus the \$1,000 recovery, to a \$1,000 debit balance before adjustment. Bringing it to the required \$8,100 credit takes \$9,100 of credit loss expense, \$300 more than the staff proposed. Polar records:

```journal
Dec 31
Dr. Sales returns and allowances[cr] 4,000
    Cr. Accounts receivable[a] 4,000
```

```journal
Dec 31
Dr. Sales revenue[r] 600
    Cr. Accounts receivable[a] 600
```

```journal
Dec 31
Dr. Accounts receivable[a] 10,000
Dr. Cost of goods sold[x] 6,000
    Cr. Sales revenue[r] 10,000
    Cr. Inventory[a] 6,000
```

```journal
Dec 31
Dr. Credit loss expense[x] 9,100
    Cr. Allowance for credit losses[ca] 9,100
```

Polar reports receivables of \$227,000 less an allowance of \$8,100, or \$218,900 net. The staff's proposals would have charged \$18,400 to credit loss expense (\$8,800 plus the \$9,600 write-off), left the \$600 unsupported revenue in place, and missed the December 31 sale.

<MultipleChoice id="MCQ-FAR-00924">

Polar Co.'s allowance for credit losses had a \$9,000 credit balance at January 1, Year 2. During Year 2, Polar wrote off \$12,000 of accounts and reinstated and collected \$2,000 written off in Year 1. Its year-end aging calls for a \$12,500 allowance but lists twice a \$5,000 invoice that is over 90 days past due, with an expected loss rate of 30%. What amount should Polar report as credit loss expense for Year 2?

- [o] \$12,000
  > The corrected aging requires \$11,000 (\$12,500 - 30% of \$5,000). Before adjustment, the allowance has a \$1,000 debit balance (\$9,000 - \$12,000 + \$2,000), so the expense is \$12,000.
- \$13,500
  > This uses the aging as run. The duplicate invoice adds \$1,500 (30% of \$5,000) to the required allowance, so the allowance must be computed on the corrected aging.
- \$14,000
  > This leaves out the recovery. Reinstating the account credits the allowance by \$2,000, which reduces the expense needed to reach the required balance.
- \$16,000
  > This subtracts the recovery as if it were another write-off. Reinstating a written-off account debits receivables and credits the allowance, so it increases the allowance.

Roll the allowance forward first: \$9,000 - \$12,000 of write-offs + \$2,000 reinstated = a \$1,000 debit balance before adjustment. The required balance comes from the corrected aging, \$12,500 - \$1,500 = \$11,000. Reaching an \$11,000 credit from a \$1,000 debit takes \$12,000 of expense.

```journal
Dec 31, Year 2
Dr. Credit loss expense[x] 12,000
    Cr. Allowance for credit losses[ca] 12,000
```

```drawing
id: FIG-FAR-01228
# The expense has a $1,000 hole to fill as well
text: A bar. Credit loss expense: $12,000: $11,000 (the allowance that the corrected aging needs) and $1,000 (debit balance). Write-offs of $12,000 were more than the $9,000 and the $2,000.
stack max=12000 Credit loss expense: $12,000
- green 11000 $11,000 ;; The allowance that the corrected aging needs
- dark 1000 $1,000 ;; Debit balance
small Write-offs of $12,000 were more than the $9,000 and the $2,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00925">

Before its year-end adjustments, Panda Industries' receivables control account shows \$412,000 at December 31, Year 2, and its allowance for credit losses has a credit balance of \$3,000. The receivables reconciliation and the cutoff review find three errors:

| Item | Amount |
|---|---:|
| Approved credit memo entered in the subledger; its posting to the ledger failed | \$5,000 |
| Manual entry debiting receivables and crediting sales, with no invoice or other support | 8,000 |
| Sale shipped FOB shipping point December 30, invoiced and recorded January 3, Year 3 | 21,000 |

Panda's expected credit loss rate is 2% of gross receivables. What amount should Panda report as net accounts receivable in its December 31, Year 2, balance sheet?

- \$403,760
  > This applies the 2% rate to the ledger as it stands. The ledger must first be corrected for the credit memo, the unsupported entry, and the missing sale.
- [o] \$411,600
  > Corrected receivables are \$420,000 (\$412,000 - \$5,000 - \$8,000 + \$21,000), and the allowance is 2% of that, \$8,400.
- \$417,000
  > This corrects receivables but leaves the allowance at its unadjusted \$3,000. The allowance must be raised to its required balance, 2% of the corrected receivables.
- \$419,440
  > This leaves the unsupported \$8,000 entry in receivables. An entry with no invoice behind it is reversed; it is not a receivable.

Correct the gross balance first, then compute the allowance on it. Receivables fall by the unposted credit memo and the unsupported entry and rise by the December 30 sale: \$412,000 - \$5,000 - \$8,000 + \$21,000 = \$420,000. The required allowance is \$8,400, so net receivables are \$411,600.

```drawing
id: FIG-FAR-01229
# Correct the receivables, and then take the 2%
text: A running total: Ledger, $412,000; credit memo, minus $5,000; manual entry, minus $8,000; December sale, plus $21,000; gross, $420,000; allowance at 2%, minus $8,400; net, $411,600.
bridge h=380 min=390000 $
- (start) Ledger | 412000
- Credit // memo | -5000
- Manual // entry | -8000
- December // sale | +21000
- (total) Gross | 420000
- Allowance // at 2% | -8400
- (total) Net | 411600
small The columns start at $390,000.
[phone]
table | Amount
- Ledger | $412,000
- Credit memo | (5,000)
- Manual entry | (8,000)
- December sale | 21,000
- (total) Gross | $420,000
- Allowance at 2% | (8,400)
- (total) Net | $411,600
```

</MultipleChoice>

### Reductions That Are Not Collections {/* #reductions-that-are-not-collections */}

Polar's rollforward has three decreases: collections, credit memos, and write-offs. Some reductions take receivables off the books with no cash from the customer at all, and a rollforward that solves for collections, or treats every decrease as one, counts them as cash.

Two are common. When a customer with a past-due account signs a note for the balance, the company debits notes receivable and credits accounts receivable: the amount moves to another asset, and the customer's account in the subledger is cleared. When a company factors receivables in a transfer that qualifies as a sale under the conditions in [Transfers of Receivables](../assets/cash-and-receivables.md#transfers-of-receivables), the receivables leave at their face amount, though the cash received is less: the factor's fee is a loss, and any holdback is a receivable from the factor, not from customers. Each is a separate line in the rollforward, and each must also be removed from the customers' accounts in the subledger, or the subledger will exceed the ledger.

Receivables that are only pledged as collateral for a loan stay in the rollforward and the subledger, because the company still owns and collects them. The loan is recorded as a liability, and the pledge is disclosed. The same is true of receivables transferred in a transfer that fails the sale conditions, which is accounted for as a borrowing.

```drawing
id: FIG-FAR-00189
# What comes off receivables without a collection
text: Three cases. When a customer signs a note, its balance moves to notes receivable. When accounts are sold to a factor, they come off at their face amount. When accounts are only pledged, nothing comes off.
slide: far/3.7/reduce
buckets h=190
- ![contract] A customer signs a note
  - The balance moves to // notes receivable
- ![handshake] Accounts are sold // to a factor
  - They come off // at face amount
- ![locked-files] Accounts are pledged
  - __Nothing__ comes off
```

Bear Co. begins the year with \$100,000 of receivables, makes \$600,000 of credit sales, writes off \$5,000, and ends with \$110,000. During the year it converted a \$15,000 account into a note and sold \$40,000 of receivables to a factor, receiving \$37,600. Collections from customers are \$530,000 (\$100,000 + \$600,000 - \$5,000 - \$15,000 - \$40,000 - \$110,000), not the \$585,000 that a rollforward without the two lines would show.

<MultipleChoice id="MCQ-FAR-00926">

Kodiak Partners' trade accounts receivable were \$240,000 at January 1, Year 2, and \$265,000 at December 31, Year 2. During Year 2, Kodiak made credit sales of \$1,300,000 and cash sales of \$45,000, issued \$18,000 of credit memos, and wrote off \$9,000 of accounts. On October 1, Year 2, a customer signed an 8%, six-month note for its \$30,000 past-due balance, and Kodiak recorded the note. What amount did Kodiak collect from customers on account during Year 2?

- [o] \$1,218,000
  > \$240,000 + \$1,300,000 - \$18,000 of credit memos - \$9,000 of write-offs - \$30,000 converted to a note - \$265,000.
- \$1,227,000
  > This treats the write-offs as collections. A write-off removes an account from receivables against the allowance, with no cash coming in.
- \$1,236,000
  > This leaves out the credit memos. Returns and allowances reduce what customers owe without any cash changing hands.
- \$1,248,000
  > This treats the note as a collection. Converting the account moved \$30,000 from accounts receivable to notes receivable; Kodiak has not received the cash.

Solve the rollforward with every noncash reduction on its own line: \$240,000 + \$1,300,000 - \$18,000 - \$9,000 - \$30,000 - \$265,000 = \$1,218,000. The cash sales never passed through receivables, and the note and its interest will be collected on the note, not on accounts receivable.

```journal
Oct 1, Year 2
Dr. Notes receivable[a] 30,000
    Cr. Accounts receivable[a] 30,000
```

```drawing
id: FIG-FAR-01230
# Not everything that left receivables was collected
text: A bar. January 1 balance and credit sales: $1,540,000: $1,218,000 (collected), $265,000 (still owed) and $57,000 (no cash). No cash came from the $30,000 note, the $18,000 of credit memos, or the $9,000 written off.
stack max=1540000 January 1 balance and credit sales: $1,540,000
- green 1218000 $1,218,000 ;; Collected
- gray 265000 $265,000 ;; Still owed
- dark 57000 $57,000 ;; No cash
small No cash came from the $30,000 note, the $18,000 of credit memos, or the $9,000 written off.
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00927">

Panda Industries' trade accounts receivable were \$200,000 at January 1, Year 2. For Year 2, credit sales were \$1,100,000, collections on account \$950,000, and write-offs \$10,000. In November, Panda factored \$60,000 of receivables in a transfer that qualifies as a sale, receiving \$52,200 after a 3% fee and a 10% holdback, and in December it pledged \$80,000 of others for a \$50,000 loan. What amount should Panda report as gross trade accounts receivable at December 31, Year 2?

- \$200,000
  > This also removes the pledged receivables. Panda still owns them and will collect them; the pledge secures the loan and is disclosed.
- [o] \$280,000
  > \$200,000 + \$1,100,000 - \$950,000 - \$10,000 - the \$60,000 of receivables sold.
- \$287,800
  > This removes only the \$52,200 of cash received. In a sale, the receivables leave at their \$60,000 face amount; the fee is a loss, and the holdback is a receivable from the factor.
- \$340,000
  > This leaves the factored receivables in the rollforward. The transfer qualified as a sale, so they belong to the factor, which now collects them.

A sale of receivables is a reduction of its own, at face: \$200,000 + \$1,100,000 - \$950,000 - \$10,000 - \$60,000 = \$280,000. Panda records a \$1,800 loss for the fee and a \$6,000 receivable from the factor, which is not a trade receivable, and removes the \$60,000 from its customers' accounts in the subledger. The pledged receivables stay in the balance, and the pledge is disclosed.

```journal
November, Year 2
Dr. Cash[a] 52,200
Dr. Due from factor[a] 6,000
Dr. Loss on sale of receivables[lo] 1,800
    Cr. Accounts receivable[a] 60,000
```

```drawing
id: FIG-FAR-01231
# Sold receivables leave, and pledged ones stay
text: A bar. Before the two deals: $340,000: $200,000 (in neither deal), $80,000 (pledged: still counted) and $60,000 (sold: gone).
stack max=340000 Before the two deals: $340,000
- gray 200000 $200,000 ;; In neither deal
- green 80000 $80,000 ;; Pledged: still counted
- (hatch) 60000 $60,000 ;; Sold: gone
```

</MultipleChoice>

---

## Review Checklist {/* #review-checklist */}

- **Same date, right balances.** Each balance agrees to its report (trial balance, bank statement, aged trial balance), all as of the same date and cutoff, and the rollforward's beginning balance agrees to last period's closing balance.
- **Every line from a source.** Each rollforward line traces to a journal or document; journal totals are split into the parts that affect the account; nothing is a balancing figure.
- **Every item traced and classified.** Each reconciling item is supported and labeled as a ledger error, a subledger or outside-record error, a timing difference, a cutoff error, or unexplained.
- **Gross, not net.** Each aging bucket is reconciled separately; a net agreement is not a conclusion.
- **Outside the books.** Shipping records around year-end cover what both records may have missed.
- **Entries only where the ledger is wrong.** Subledger and outside-record errors are fixed where they occurred; timing differences get no entry.
- **Downstream effects.** The allowance is recomputed on the corrected aging.
- **Follow-through.** Timing items clear next period; stale items (old outstanding checks, unapplied cash) are investigated; control findings are reported.

<MultipleChoice id="MCQ-FAR-00928">

Polar Co. shipped goods to a customer FOB shipping point on December 31, Year 2, but recorded the sale in neither its receivables subledger nor its general ledger until it issued the invoice on January 5, Year 3. Which of the following procedures would most likely detect the error?

- [o] Comparing late-December shipping log entries with sales invoices
  > The shipping log is a record outside the books. Tracing shipments near year-end to invoices shows a December shipment that was invoiced in January.
- Reconciling the subledger total to the receivables control account
  > The sale is missing from both records, so they still agree. A reconciliation finds only differences between the records it compares.
- Footing the aged trial balance and tracing its total to the ledger
  > Footing confirms that the listed balances add up and agree with the ledger. It cannot show a sale that was never listed.
- Recomputing the allowance for credit losses on the corrected aging
  > The allowance is computed on the receivables that were recorded. Recomputing it does not test whether every sale was recorded.

A reconciliation cannot find what is in neither record. Cutoff errors like this one are found by comparing records from outside the books, such as shipping logs, with the sales recorded around year-end.

```drawing
id: FIG-FAR-01232
# In December, only the shipping log has the sale
text: A timeline. December 31: The shipping log. January 5: The subledger and the ledger. A period: Missing from both records.
timeline 0..8 pad=0
- year gray 0..3 Year 2
- year gray 3..8 Year 3
- 2.2 w=480 December 31 ;; __The shipping log__
- 6.6 w=560 January 5 ;; The subledger and the ledger
- span gray 2.2..6.6 Missing from both records
```

</MultipleChoice>

## Common Traps {/* #common-traps */}

The most common trap is the plug, in either form: a residual booked to miscellaneous expense, or a rollforward line solved for instead of sourced. Both make the schedule agree and destroy its value as evidence. Close behind is accepting a small net difference, which can hide larger errors that offset each other.

<Picture name="invoice" />

The second trap is fixing the wrong record. The record that matches the source document is right, whichever it is. Reversing a valid credit memo makes the records agree by making both wrong. The mirror-image error is booking entries for timing items such as deposits in transit and outstanding checks.

The third trap is forgetting that a reconciliation cannot find what is in neither record. A December shipment invoiced in January turns up only in the shipping log. On the exam, a fact pattern that mentions shipping terms or shipping dates is pointing at cutoff.

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| Rollforward | Beginning + increases - decreases = ending; every line from a source, none solved for |
| Subledger reconciliation | Two halves, each corrected for its own errors, ending at the same balance |
| Ledger error | Correct the general ledger |
| Subledger or outside-record error | Correct that record; no ledger entry |
| Timing difference | No entry if the cutoff is right; record in the right period if it is not |
| Unexplained difference | Investigate until explained; never plug; consider materiality and controls |
| Cash | Entries only for book-side items: bank charges, NSF checks, interest, bank collections, book errors |
| Receivables | Use collections on account, not total receipts; include recoveries; compute the allowance on the corrected aging |

<MultipleChoice id="MCQ-FAR-00929">

In Polar Co.'s Year 2 rollforward of trade receivables, every line comes from its source record except collections on account. The staff entered collections as the amount needed to end at the \$227,000 general ledger balance. What does the rollforward's agreement with the ledger show about the ledger balance and the collections figure?

- [o] Nothing, since the solved line makes them agree by construction
  > A rollforward that solves for one of its lines agrees with the ledger by construction. Any error in the ledger is absorbed into the solved figure, so the agreement is evidence of nothing.
- That the ledger balance is right, since every other line is sourced
  > The sourced lines are only part of the test. The solved collections figure absorbs whatever difference exists, so the rollforward would agree whether the ledger is right or not.
- That collections are right, since the rollforward ties to the ledger
  > The collections figure was chosen to make the rollforward agree, so the agreement cannot confirm it. Collections on account come from the cash receipts journal.
- That both are right, if collections are less than total cash receipts
  > Total cash receipts include cash sales and other receipts that never touched receivables, so being smaller than the total does not show that a solved figure is right.

Each rollforward line comes from its own source. Polar should take collections on account from the cash receipts journal, separated from cash sales and other receipts, and include any recoveries reinstated. The rollforward then produces an ending balance that can be compared with the ledger, and a difference is where the investigation starts.

```drawing
id: FIG-FAR-01233
# A solved line agrees with any ledger balance
text: A table. Right, The solved collections are: Right; The two agree: Always. Too high, The solved collections are: Too low; The two agree: Always. Too low, The solved collections are: Too high; The two agree: Always.
table If the ledger is | The solved collections are | The two agree
- Right | Right | __Always__
- Too high | Too low | __Always__
- Too low | Too high | __Always__
[phone]
table Ledger | Collections | Agree
- Right | Right | __Always__
- Too high | Too low | __Always__
- Too low | Too high | __Always__
```

</MultipleChoice>

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-FAR-00007 */} Sloth Security's June 30 bank statement shows \$30,000. Deposits in transit are \$4,000 and outstanding checks \$6,500. The statement also shows a \$2,000 note receivable collected by the bank for Sloth, a \$30 service charge, and a \$900 customer check returned NSF, none of which Sloth has recorded. What is the adjusted cash balance, and what was the balance per books before adjustment?

2. {/* #PRB-FAR-00008 */} Bruin Co.'s draft bank reconciliation shows an adjusted book balance \$1,260 higher than the adjusted bank balance. The draft subtracts a \$630 deposit in transit from the balance per bank. What is the likely cause of the difference, and what is wrong with recording the \$1,260 as miscellaneous expense?

3. {/* #PRB-FAR-00009 */} Panda Industries begins the year with receivables of \$80,000. During the year, credit sales are \$500,000, credit memos \$6,000, and write-offs \$3,000. The cash receipts journal totals \$540,000, including cash sales and \$470,000 of collections on account. The collections include \$500 from a customer whose account was written off last year and reinstated. What ending balance does the rollforward support? The ledger shows \$104,000; what should the reviewer do?

4. {/* #PRB-FAR-00010 */} Grizzly Inc.'s receivables reconciliation has shown an unexplained difference every month this year, growing from \$200 in January to \$4,800 in June, always with the ledger higher than the subledger. Materiality for the financial statements is \$50,000. The staff suggests writing the \$4,800 off. What should the controller do?

:::tip[Answers]

1. **Adjusted balance \$27,500; book balance \$26,430.** The bank side is \$30,000 + \$4,000 - \$6,500 = \$27,500. The book side reaches the same figure by adding the \$2,000 note and subtracting the \$30 charge and the \$900 NSF check, so the book balance before adjustment was \$27,500 - \$2,000 + \$30 + \$900 = \$26,430. All three book-side items need an entry.

2. **A sign error.** The difference is twice the \$630 deposit in transit, which should be added to the balance per bank, not subtracted. Correcting the sign raises the adjusted bank balance by \$1,260 and clears the difference. Booking \$1,260 of miscellaneous expense would reduce cash below its true balance by \$1,260 to cover an error in the reconciliation itself, not in the books.

3. **\$101,500.** \$80,000 + \$500,000 + \$500 reinstated - \$470,000 - \$6,000 - \$3,000 = \$101,500. The cash receipts journal's \$540,000 is the wrong figure, because cash sales never passed through receivables. The ledger is \$2,500 higher than the rollforward. The reviewer investigates before adjusting: compare the ledger's postings with each source total (credit memos and write-offs posted, recoveries), and look for manual entries to the control account. Only a ledger error found that way is adjusted.

4. **Investigate, not write off.** A difference that grows every month in the same direction means something fails systematically, such as a batch of transactions that reaches the ledger but not the subledger, or manual entries to the control account. It could also be a sign of lapping or another misappropriation. Its size relative to materiality does not settle the matter. The controller should find when and how it arises (the January differences are the place to start), correct the record that is wrong, and treat the failure as a control deficiency to fix and report.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-FAR-00930">

At December 31, Year 2, Polar Co.'s receivables control account exceeds its customer subledger by \$1,700. Which of the following errors, if it were the only one, would explain the difference?

- A \$1,700 credit memo posted to the ledger but not to the subledger
  > This would leave the ledger \$1,700 lower than the subledger, not higher. A credit memo reduces receivables.
- An \$850 invoice entered twice in the subledger
  > This would make the subledger \$850 higher than the ledger. The difference runs the other way and is half the size.
- An \$850 customer payment posted to the ledger but not to the subledger
  > This would leave the ledger \$850 lower than the subledger. A payment reduces receivables.
- [o] An \$850 credit memo posted to the ledger as a debit
  > The ledger rose by \$850 instead of falling by \$850, so it exceeds the subledger by \$1,700, twice the item.

Work out what each error does to each record. Posting an \$850 credit memo as a debit raises the ledger by \$850 when it should have lowered it by \$850, a difference of \$1,700. A difference of twice an item points to a sign error; the other errors run the other way or produce a difference of \$850.

```drawing
id: FIG-FAR-01234
# The memo went up when it should have come down
text: A bar. The ledger's extra $1,700: $850 (should have come off) and $850 (was added instead).
stack max=1700 The ledger's extra $1,700
- gray 850 $850 ;; Should have come off
- green 850 $850 ;; Was added instead
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00931">

At December 31, Year 2, Bear Co. shows a \$50,000 receivable from its wholly owned subsidiary, Polar Co., which shows a \$44,000 payable to Bear. The difference is a \$6,000 fee for December management services that Bear billed on December 31 and Polar received on January 5. Which of the following should be done before consolidation?

- Bear reverses the fee to agree with Polar's payable
  > The fee is a valid charge for December services, so Bear's receivable is right. Reversing it would make the two records agree by making both wrong.
- [o] Polar records the fee and the payable at December 31
  > Polar received the services in December, so it owed the fee at year-end. Once Polar records it, both balances are \$50,000, and the pair is eliminated in full.
- The group eliminates \$44,000 and expenses the difference
  > This plugs a difference whose cause is known. Polar owes the fee, so the fix is Polar's entry, after which the whole \$50,000 is eliminated.
- Polar records the fee when the bill arrives in January
  > Polar received the services in December. Recording the fee in January puts its expense and payable in the wrong year, and the balances still disagree at December 31.

Intercompany balances must agree before they are eliminated, and the company that has not caught up records the item in the right period. Polar records the December fee (debit management fee expense, credit payable to Bear), both balances become \$50,000, and the consolidation eliminates the receivable and payable in full, along with Bear's fee revenue and Polar's fee expense.

```drawing
id: FIG-FAR-01235
# Polar has one more December bill to record
text: Bars to compare. Bear's receivable: $50,000 (the fee is in it). Polar's payable: $44,000 (recorded) and $6,000 (the fee).
stack max=50000 Bear's receivable
- gray 50000 $50,000 ;; The fee is in it
stack max=50000 Polar's payable
- gray 44000 $44,000 ;; Recorded
- green 6000 $6,000 ;; The fee
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00932">

Grizzly Inc.'s draft bank reconciliation at December 31, Year 2, shows:

| Item | Amount |
|---|---:|
| Balance per bank | \$96,000 |
| Add: deposits in transit | 3,000 |
| Less: outstanding checks | (14,500) |
| **Adjusted balance per bank** | **\$84,500** |
| **Balance per books** | **\$84,500** |

The outstanding checks include check 8790 for \$5,500, on which Grizzly stopped payment on December 15 after it was lost in the mail. Grizzly issued a replacement check, which cleared on December 28. Grizzly's ledger recorded both checks but not the void. What amount should Grizzly report as cash at December 31, Year 2?

- \$79,000
  > This records the void as a further reduction of cash. A void reverses the original check's entry, which adds the \$5,500 back.
- \$84,500
  > This accepts the draft. It agrees with the ledger only because two errors offset: the stopped check is listed as outstanding, and the ledger is missing the void.
- [o] \$90,000
  > The bank will never pay the stopped check, so outstanding checks are \$9,000: \$96,000 + \$3,000 - \$9,000. The books reach the same figure once the void is recorded.
- \$95,500
  > This adds the \$5,500 to the balance per bank as well as removing it from the outstanding checks. The bank never paid the stopped check, so its balance needs no correction; only the list does.

A check on which payment was stopped will never clear, so it comes off the outstanding check list. The draft balanced only because the ledger had the same \$5,500 error: it recorded the lost check and its replacement but not the void. Corrected, both sides show \$90,000, and Grizzly records the void:

```journal
Dec 31, Year 2
Dr. Cash[a] 5,500
    Cr. Accounts payable[l] 5,500
```

```drawing
id: FIG-FAR-01236
# The two sides agreed because both had the same error
text: Bars to compare. Cash per bank: $90,000: $84,500 (in the draft) and $5,500 (lost check, still on the list). Cash per books: $90,000: $84,500 (in the draft) and $5,500 (its void, never recorded).
stack max=90000 Cash per bank: $90,000
- gray 84500 $84,500 ;; In the draft
- green 5500 $5,500 ;; Lost check, still on the list
stack max=90000 Cash per books: $90,000
- gray 84500 $84,500 ;; In the draft
- green 5500 $5,500 ;; Its void, never recorded
```

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00933">

Panda Industries' \$1,850 check to Bear Co. was returned for insufficient funds in November, Year 2. Bear recorded the return in its ledger but not in the customer subledger. At December 31, the two records differ by \$1,850, which Panda still owes. Which of the following responses is appropriate?

- Reverse the ledger entry so that the ledger agrees with the subledger
  > The ledger is right: Panda's check bounced, so Panda owes the \$1,850 again. Reversing the entry would understate receivables and overstate cash.
- Write the \$1,850 off to credit loss expense as unreconciled
  > The difference is explained, and Panda still owes the money. Writing it off would charge credit loss expense for a receivable that may well be collected, and Panda's account would still be wrong.
- Ask the bank to correct its December statement
  > The bank handled the returned check correctly, and Bear has already recorded it. The error is in Bear's subledger, not in an outside record.
- [o] Enter the \$1,850 charge in Panda's subledger account
  > The ledger entry was right, but it never reached Panda's account. The subledger is the record that is wrong, so it is corrected there, with no ledger entry.

A returned NSF check puts the receivable back, and the entry has to reach both records: the control account and the customer's account in the subledger. Here only the ledger got it, so the subledger is corrected. Panda's account then shows the \$1,850 it still owes, where collection efforts and the aging will pick it up.

</MultipleChoice>

<MultipleChoice id="MCQ-FAR-00934">

In Year 2, Polar Co. collected \$1,400 on an account written off in Year 1, debiting cash and crediting accounts receivable without reinstating the account. At year-end, it adjusts its allowance to the balance its aging requires, which the error does not affect. What is the effect on year-end gross accounts receivable and Year 2 credit loss expense, respectively?

- No effect; no effect
  > Cash is right, but the \$1,400 credit went to receivables instead of the allowance. Both of those accounts are affected, and so is the expense that adjusts the allowance.
- Understated; no effect
  > This sees the receivables effect but misses the allowance. Reinstatement would have credited the allowance \$1,400; without it, the year-end adjustment needs \$1,400 more expense to reach the required balance.
- [o] Understated; overstated
  > Receivables are \$1,400 too low because the collection reduced them without the reinstatement that should have raised them first. The allowance lacks the \$1,400 credit, so the year-end adjustment overstates expense by \$1,400.
- Understated; understated
  > This runs the expense effect the wrong way. The allowance is missing the \$1,400 credit that reinstatement would have given it, so the year-end adjustment needs more expense, not less.

A recovery takes two entries: reinstate the account (debit receivables, credit the allowance), then record the collection (debit cash, credit receivables). Skipping the first leaves receivables \$1,400 too low and the allowance \$1,400 too low before adjustment, and adjusting the allowance to its required balance then charges \$1,400 too much to credit loss expense.

```journal
Dec 31, Year 2
Dr. Accounts receivable[a] 1,400
    Cr. Allowance for credit losses[ca] 1,400
```

```drawing
id: FIG-FAR-01237
# The skipped step leaves receivables $1,400 short
text: A table. Reinstate the account, Both steps: $1,400; Polar's one step: $0. Record the collection, Both steps: (1,400); Polar's one step: (1,400). Effect, Both steps: $0; Polar's one step: ($1,400). The allowance is $1,400 short too, and extra expense fills it.
table Receivables | Both steps | Polar's one step
- Reinstate the account | $1,400 | $0
- Record the collection | (1,400) | (1,400)
- (total) Effect | $0 | __=yellow ($1,400)__
small The allowance is $1,400 short too, and extra expense fills it.
[phone]
table Receivables | Both steps | Polar
- Reinstate | $1,400 | $0
- Collect | (1,400) | (1,400)
- (total) Effect | $0 | __=yellow ($1,400)__
small The allowance is $1,400 short too, and extra expense fills it.
```

</MultipleChoice>
