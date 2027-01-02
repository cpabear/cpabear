---
uid: aud-controls-in-business-processes
description: "Controls in business processes: automated and manual controls over cash receipts, payroll, inventory, and equipment. Free AUD chapter with practice questions."
---

# Controls in Business Processes

<Picture name="plan" />

Once the auditor has traced a significant process and listed what could go wrong at each step, the next question is what stops it. [Business Processes and Walkthroughs](./business-processes-and-walkthroughs.md) covers the first half of that work: identifying the significant processes and data flows, documenting them, walking a transaction through, and asking what could go wrong (WCGW) at each step. After a brief refresher on how automated and manual controls fit into a transaction flow, this chapter walks through four major business cycles in detail: **cash receipts**, **payroll**, **inventory and production**, and **property and equipment** (while order-to-cash is worked out in full in [Risk and Control Matrices](./risk-and-control-matrices.md), and purchasing risks are introduced in [Business Processes and Walkthroughs](./business-processes-and-walkthroughs.md)).

The 2027 AUD blueprint tests this in Area II, Group C, Topic 3, "Business processes and the design of internal controls, including the IT environment":

- **Application:** "Perform tests of the design and implementation of relevant automated and manual transaction-level internal controls (e.g., authorizations and approvals, reconciliations, verifications, physical or logical controls, segregation of duties)."
- **Analysis:** "Identify and document the relevant automated and manual controls within the flow of an entity's transactions for a significant business process and consider the effect of these controls on the completeness, accuracy and reliability of an entity's data."

---

## Automated and Manual Controls in the Flow {/* #automated-and-manual-controls-in-the-flow */}

With the WCGWs listed, the auditor looks for the control that addresses each one. The blueprint groups transaction-level controls into the same five types covered in [COSO Framework](./coso-framework.md#control-activities): **authorizations and approvals**, **verifications**, **reconciliations**, **physical or logical controls**, and **segregation of duties**, split between **preventive** controls (stopping an error before it is recorded) and **detective** controls (finding it afterward in time to correct it). In Grizzly Inc.'s purchasing process ([What Could Go Wrong](./business-processes-and-walkthroughs.md#what-could-go-wrong)), preventive controls such as budget-holder approvals, automated three-way matching, duplicate-invoice checks, restricted vendor-master access, and separated buyer/receiver/payables roles work alongside detective controls such as monthly reconciliations of vendor statements and the payables subledger to the general ledger.

Whether a control is automated or manual determines what else the auditor must test (see [Information Technology Controls](./information-technology-controls.md#automated-and-manual-controls)). An **automated control** (an IT application control such as a three-way match) performs consistently every time, so one test can cover the period only if effective ITGCs protect its program and settings, and its configuration (for example, a 2% versus 10% price tolerance) is precise enough for the risk. A **manual control** depends on a competent, independent person performing it on time, and many manual controls are **IT-dependent manual controls** that rely on system-generated reports (IPE): the review is only as good as the report, so the auditor also needs evidence that the report is complete and accurate (for example, by testing its logic and parameters, agreeing totals to the ledger, and testing the ITGCs behind it).

<MultipleChoice id="MCQ-AUD-00387">

Each week, Cub Entertainment's credit manager reviews a system-generated report of every customer whose balance exceeds its credit limit, and she follows up on each customer listed. The auditor plans to rely on this review to reduce substantive testing of the valuation of receivables. Besides testing the credit manager's review itself, what evidence does the auditor most likely need?

- No further evidence, because a manual review does not depend on IT
  > The review is IT-dependent: the credit manager can follow up only on customers the report lists. Treating it as purely manual ignores the report it relies on.
- An inquiry of the IT manager about how the report is produced
  > Inquiry helps the auditor understand the report, but inquiry alone does not show that the report is complete and accurate.
- A test of every weekly review, because manual controls cannot be sampled
  > Manual controls are routinely tested by sampling occurrences across the period. Testing all 52 reviews is not required, and it would still not address the report.
- [o] Evidence that the report it uses is complete and accurate
  > A review is only as good as its report. If the report leaves out some over-limit customers, the review controls nothing about them, so the auditor tests the report's logic and parameters and the general IT controls behind it.

Many manual controls are IT-dependent: the person performing them works from a system report. When the auditor relies on such a control, it needs evidence that the information the control uses is complete and accurate, for example by testing the report's logic and parameters, agreeing its totals to the ledger, and testing the general IT controls over the application that produces it.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00388">

Which of the following controls in Grizzly Inc.'s purchasing process is a detective control?

- The ERP rejects an invoice number already entered for the same vendor
  > The duplicate check stops the invoice before it is recorded, so it is a preventive verification.
- The budget holder approves each requisition before a purchase order is issued
  > Approval before the purchase order is issued stops an unauthorized purchase before it happens, a preventive authorization.
- ERP roles let only the vendor master team add new vendors to the system
  > Restricting who can add vendors keeps fictitious vendors from being set up, a preventive logical access control.
- [o] Accounting reconciles vendor statements to the payables subledger monthly
  > A reconciliation compares recorded balances with an independent source after the fact, so it finds errors already recorded, in time to correct them. That makes it detective.

Preventive controls stop an error before it is recorded; detective controls find it afterward, in time to correct it. Authorizations, verifications such as edit checks and matches, physical and logical access restrictions, and segregation of duties usually work before the fact. Reconciliations work after the fact: the monthly comparison of vendor statements with the subledger would reveal an unrecorded invoice or a payment posted to the wrong vendor. A sound process has both kinds.

```drawing
id: FIG-AUD-01509
# Three controls stand before the entry, and one after it
text: A timeline. Requisition: The budget holder approves it. Vendor: Only one team adds it. Invoice entered: Duplicates are rejected. Month-end: Vendor statements are reconciled. A period: Prevent. A period: Detect.
timeline 0..4 pad=60
- 0 w=330 Requisition ;; The budget holder approves it
- 1.4 w=300 Vendor ;; Only one team adds it
- 2.6 w=330 Invoice entered ;; Duplicates are rejected
- 4 w=330 __Month-end__ ;; Vendor statements are reconciled
- span gray 0..2.6 Prevent
- span green 2.6..4 Detect
```

</MultipleChoice>

### Controls in the Cash Receipts Process {/* #controls-in-the-cash-receipts-process */}

<Picture name="cash" />

Cash is the asset most easily stolen, so the cash receipts process leans hardest on segregation of duties: the people who handle customers' payments should not post them to customer accounts or reconcile the bank account. Many entities take custody out of their own hands with a **lockbox**: customers mail payments to a post office box the bank controls, and the bank deposits them and sends the entity a file of the remittances to apply. Where checks still arrive at the entity, the classic design is:

1. Someone with no access to the accounting records opens the mail, lists each check on a **remittance list** (a prelisting), and restrictively endorses it "for deposit only" at once.
2. The checks go to the cashier, who deposits them intact each day. The remittance advices go to accounts receivable, which posts the customer accounts from them and never handles the checks.
3. Someone independent of both compares the remittance list with the validated deposit slip and with the postings, and someone who neither handles cash nor posts receivables reconciles the bank account.
4. Customer statements are sent by someone outside receivables, and customers' questions about their balances go to that person.

<Picture name="soap-mail" />

Each step answers a what-could-go-wrong. Listing and endorsing checks on arrival makes a stolen check visible before it is recorded anywhere. Depositing intact each day lets the bank's record serve as a check on the list. Comparing the list with the deposit and the postings exposes [lapping](../auditing-specific-accounts-and-transactions/auditing-cash-and-investments.md#lapping), in which a clerk steals one customer's payment and covers it with the next customer's. Independent statements bring out payments a customer made that never reached its account.

**Example:** At Honey Entertainment, the receptionist opens the mail, lists and endorses each check, and sends the checks to the cashier and the remittance advices to the receivables clerk. Each afternoon the assistant controller compares the list with the bank's deposit record and the day's postings. No one person could take a check and hide it.

```drawing
id: FIG-AUD-00133
# The checks and the paper go different ways
text: Three things leave the receptionist, who opens Honey Entertainment's mail. The checks go to the cashier, who deposits them. The remittance advices go to the receivables clerk, who posts from them. The list goes to the assistant controller, who compares it with the bank's deposit record and the day's postings.
svg h=540
<g><rect x="2" y="15" width="300" height="520" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="152" y="266" text-anchor="middle">Receptionist</text><text x="152" y="310" text-anchor="middle" class="ax">opens the mail</text></g>
<text x="318" y="57">Checks</text>
<text x="318" y="257">Remittance list</text>
<text x="318" y="457">Remittance advices</text>
<path d="M306 75L674 75M659.5 66.1L674 75L659.5 83.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M306 275L1202 275M1187.5 266.1L1202 275L1187.5 283.9" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M306 475L674 475M659.5 466.1L674 475L659.5 483.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="682" y="15" width="328" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="846" y="66" text-anchor="middle">Cashier</text><text x="846" y="110" text-anchor="middle" class="ax">deposits them</text></g>
<g><rect x="682" y="415" width="328" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="846" y="466" text-anchor="middle">Receivables clerk</text><text x="846" y="510" text-anchor="middle" class="ax">posts from them</text></g>
<path d="M1014 75L1202 75M1187.5 66.1L1202 75L1187.5 83.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M1014 475L1202 475M1187.5 466.1L1202 475L1187.5 483.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="1210" y="15" width="468" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1444" y="88" text-anchor="middle">Bank's deposit record</text></g>
<g><rect x="1210" y="415" width="468" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1444" y="488" text-anchor="middle">The day's postings</text></g>
<g><rect x="1210" y="215" width="468" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="1444" y="266" text-anchor="middle">Assistant controller</text><text x="1444" y="310" text-anchor="middle" class="ax">compares all three</text></g>
<path d="M1444 139L1444 209M1452.9 194.5L1444 209L1435.1 194.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M1444 411L1444 341M1435.1 355.5L1444 341L1452.9 355.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
[phone]
svg h=768 w=760
<g><rect x="2" y="2" width="756" height="110" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="380" y="48" text-anchor="middle">Receptionist</text><text x="380" y="92" text-anchor="middle" class="ax">opens the mail</text></g>
<text x="125" y="216" text-anchor="middle">Checks</text>
<text x="380" y="172" text-anchor="middle">Remittance</text>
<text x="380" y="216" text-anchor="middle">list</text>
<text x="635" y="172" text-anchor="middle">Remittance</text>
<text x="635" y="216" text-anchor="middle">advices</text>
<path d="M125 234L125 288M133.9 273.5L125 288L116.1 273.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M380 234L380 636M388.9 621.5L380 636L371.1 621.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M635 234L635 288M643.9 273.5L635 288L626.1 273.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="2" y="294" width="246" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="125" y="345" text-anchor="middle">Cashier</text><text x="125" y="389" text-anchor="middle" class="ax">deposits</text></g>
<g><rect x="512" y="294" width="246" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="635" y="345" text-anchor="middle">Receivables</text><text x="635" y="389" text-anchor="middle" class="ax">clerk posts</text></g>
<path d="M125 418L125 464M133.9 449.5L125 464L116.1 449.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M635 418L635 464M643.9 449.5L635 464L626.1 449.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="2" y="470" width="246" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="125" y="521" text-anchor="middle">The bank's</text><text x="125" y="565" text-anchor="middle">record</text></g>
<g><rect x="512" y="470" width="246" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="635" y="521" text-anchor="middle">The day's</text><text x="635" y="565" text-anchor="middle">postings</text></g>
<path d="M125 594L125 636M133.9 621.5L125 636L116.1 621.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M635 594L635 636M643.9 621.5L635 636L626.1 621.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="2" y="644" width="756" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="380" y="695" text-anchor="middle">Assistant controller</text><text x="380" y="739" text-anchor="middle" class="ax">compares all three</text></g>
```

<MultipleChoice id="MCQ-AUD-00389">

At Kodiak Corp., a mailroom employee lists each customer check received before the cashier deposits it. Each day, the assistant controller, who handles neither cash nor receivables, compares the list with the validated deposit slip. Which misstatement is this comparison most likely to detect?

- [o] A check listed in the mailroom but missing from the day's deposit
  > The list records every check when it arrives, and the deposit slip records what reached the bank. A check that the cashier, or anyone after the mailroom, diverted shows up as a difference between the two.
- A payment the receivables clerk posted to the wrong customer's account in the subledger
  > The comparison covers the list and the deposit, not the postings. Catching a misposting would take a comparison with the postings or customer statements sent independently.
- A customer check that the bank returns unpaid after the deposit
  > A check returned for insufficient funds was listed and deposited, so the list and the deposit agree. The bank's notice of the returned check reveals it.
- A shipment that was never billed to the customer
  > An unbilled sale produces no payment to list or deposit. Completeness of billing is addressed by a review of shipments with no matching invoice.

The cash receipts process relies on segregation of duties: the mailroom lists and endorses checks, the cashier deposits them intact, receivables posts from the remittance advices, and someone independent compares the records. Comparing the remittance list with the validated deposit slip shows whether every check received reached the bank. A comparison of the list with the postings, and statements sent to customers by someone outside receivables, address errors in posting.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00390">

Polar Inc. has its customers mail their payments to a lockbox at its bank. The bank deposits the checks and sends Polar a daily file of the remittances, which the ERP uses to apply payments to open invoices. Which of the following risks does the lockbox most directly reduce?

- Payments applied to the wrong customer invoices
  > Payments still have to be applied from the bank's file, and an application error can occur with or without a lockbox. The lockbox changes who receives the checks.
- [o] Employees diverting customer checks before they are recorded
  > With a lockbox, checks go straight to the bank, and Polar's employees never handle them. That removes custody of incoming cash from the entity, the point at which checks are most easily stolen.
- Customers failing to pay balances that are past due
  > How customers pay does not make them pay on time. Collection risk is addressed by credit approval and follow-up on past-due accounts.
- Receivables being reported at more than their collectible amount
  > Collectibility is a valuation matter addressed by credit controls and the allowance. A lockbox speeds and protects collections but does not make the balances more collectible.

Cash is the asset most easily stolen, so the cash receipts process separates custody of receipts from recording them and reconciling the bank account. A lockbox goes further: customers pay the bank directly, the bank deposits the checks, and the entity receives a file of remittances to apply. No employee handles the checks, so the risk that receipts are diverted before they are recorded drops sharply. Controls over applying the payments and over collectibility are still needed.

</MultipleChoice>

#### What Each Cash Control Stops {/* #what-each-cash-control-stops */}

Three papers follow a payment. The **remittance advice** is the part of the invoice that the customer sends back with the check, so it names the customer and what is being paid. The **remittance list** is the company's own first record of what arrived. The **validated deposit slip** is stamped by the bank, so it shows what the bank received, rather than what somebody says was taken there. The stamp on the check does a job too. Restrictive endorsement rules under commercial law require the bank that first takes a check endorsed "for deposit only" to apply the money as the endorsement says or answer for it, so the check is hard for a thief to cash.

Set beside what could go wrong, each control has a job of its own:

| What could go wrong | What it misstates | What stops or finds it |
|---|---|---|
| A check is taken as the mail is opened, before anyone has listed it | Receivables are too high, since the customer has paid and still shows as owing (existence) | Two people open the mail together, or a lockbox; statements sent to customers |
| A check on the list never reaches the bank | The books show cash that the bank does not have (existence) | The endorsement; the list compared with the validated deposit slip; an independent bank reconciliation |
| Some of the day's receipts pay for small purchases | The receipt and the purchase can both go unrecorded (completeness) | Receipts deposited intact each day, with every payment made another way |
| A payment is banked and never posted to the customer | Receivables are too high (existence) | The postings compared with the list and the deposit |
| A payment is posted to the wrong customer | The total is right, and two customers' balances are wrong (accuracy, valuation, and allocation) | The postings compared with the list name by name; statements sent to customers by someone outside receivables |
| A receipt is recorded in the wrong month | Cash and receivables at the end of the month (cutoff) | Daily deposit and posting; the bank reconciliation |
| A credit or a write-off is entered with no reason behind it | If the customer still owes, receivables are too low (completeness). If the customer paid and the money was taken, the theft passes for a bad debt | Approval by someone with no access to cash or to customers' accounts |

<MultipleChoice id="MCQ-AUD-01977">

Bear Co.'s cashier buys small supplies with cash from the day's counter sales and deposits what is left. Neither the supplies nor the sales that paid for them are recorded. Which of the following controls would most directly prevent this?

- Restrictively endorsing each customer check as soon as it arrives
  > An endorsement makes a stolen check hard to cash. It does nothing about currency that the cashier spends before the deposit.
- Reconciling the bank account each month, by someone who does not handle cash
  > The books and the bank both show only what was deposited, so they agree. A reconciliation also works after the fact: it detects a difference between two records and prevents nothing.
- [o] Depositing all of each day's receipts and paying for purchases another way
  > When everything that comes in goes to the bank, no purchase can be hidden in the receipts. The sales are recorded in full, and each purchase has a payment record of its own.
- Mailing monthly statements to customers, sent by someone outside receivables
  > Statements go to customers with open accounts. A customer who paid cash at the counter owes nothing and gets no statement, so nobody would object.

Receipts deposited intact, meaning all of them, let the bank's record serve as a check on what came in. Once some of the cash is spent first, the sale and the purchase can both go unrecorded, a problem of completeness, and the records that remain agree with one another. That is why the control has two halves: the whole of each day's receipts goes to the bank, and every purchase is paid for in some other way, such as by check or company card.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01978">

At Koala Co., the receivables clerk can write off customers' balances without approval. The auditor is concerned that a write-off could clear the balance of a customer whose payment was stolen. Which of the following controls would most directly prevent such a write-off?

- [o] Approval of each write-off by a manager with no access to cash or receivables
  > The manager could not have taken the payment and cannot post the entry, and has to be given a reason before the balance is removed. A write-off with no support stops there.
- Weekly reconciliation of the accounts receivable subledger to the general ledger
  > A write-off is posted to both the subledger and the general ledger, so the two still agree. A reconciliation finds a difference between two records, not an entry that both share.
- Daily comparison of the remittance list with the validated deposit slip
  > This finds a check that was listed and never reached the bank. It covers the payments, and it does not stop anyone from removing a customer's balance.
- Monthly follow-up by the credit manager on every balance that is past due
  > Once a balance is written off, it is no longer on the list of past-due accounts, so the follow-up never reaches it.

A write-off lowers what a customer owes with no cash coming in, so it can make a stolen payment look like an ordinary bad debt: the customer is never asked again for money it already paid. A write-off or credit memo with no reason behind it also leaves receivables too low when the customer still owes, a problem of completeness. The control is approval, before the entry is made, by someone who has no access to cash or to customers' accounts.

</MultipleChoice>

#### Reading the Three Totals {/* #reading-the-three-totals */}

<Picture name="soap-bars" />

The daily comparison gives more than a yes or a no. Which total is short says where to look.

**Example:** Polar Soap Co. sells soap to hotels and shops, which mail it their checks. Nell opens the mail and makes the list, Otto is the cashier, and Pearl posts the payments to customers' accounts. Hugo, an accountant who does none of that, compares three totals for each day:

| Day | Remittance list | Validated deposit slip | Postings |
|---|---:|---:|---:|
| Monday | \$9,400 | \$9,400 | \$9,400 |
| Tuesday | \$7,500 | \$6,300 | \$7,500 |
| Wednesday | \$8,100 | \$8,100 | \$7,350 |

- **Monday:** The totals agree, so every check on the list reached both the bank and the customers' accounts.
- **Tuesday:** The deposit is **\$1,200 short**. A check from Lakeside Inn was listed and posted, and it never reached the bank. Hugo asks what happened after the list was made, starting with the cashier.
- **Wednesday:** The postings are **\$750 short**. The money is in the bank, and a customer who paid still shows as owing. Hugo asks receivables.

```drawing
id: FIG-AUD-00134
# The total that's short says where to look
text: On Tuesday, the list and the postings are $7,500 and the deposit is $6,300, so $1,200 went missing between the list and the bank. On Wednesday, the list and the deposit are $8,100 and the postings are $7,350, so $750 is in the bank and not in the customers' accounts.
slide: aud/6.10/days/2
[left 50]
text **Tuesday**: ask the cashier
columns h=320 $
- gray List | 7500
- green Deposit | 6300
- gray Postings | 7500
[right]
text **Wednesday**: ask receivables
columns h=320 $
- gray List | 8100
- gray Deposit | 8100
- green Postings | 7350
```

The comparison works only because the deposit is made every day and **intact**, meaning all of it. A check that waits in a drawer can be lost, and near the end of a month it can be recorded in the wrong one. Suppose that Monday's receipts had included some cash, and that Otto had paid \$150 of it for stamps. The bank would show \$9,250, and Hugo could not tell an honest purchase from a theft by looking at the totals.

<Picture name="phonecall" />

Two problems leave all three totals equal. A check taken before the list is made is missing from all three. And a payment from Lakeside Inn that is posted to Lakeside Lodge is in all three, at the right amount, under the wrong name. Comparing the list with the postings name by name, and not only in total, would find the second. What finds both is the customer: the next statement asks Lakeside Inn for \$1,200 that it has already paid, and it calls. That call has to go to someone outside receivables, because a clerk who caused the difference could explain it away.

<MultipleChoice id="MCQ-AUD-01979">

For one day's receipts, an accountant at Ursa Security who handles neither cash nor customer accounts compares three totals:

| Record | Total |
|---|---:|
| Remittance list | \$18,600 |
| Validated deposit slip | \$18,600 |
| Postings to customer accounts | \$17,150 |

Which of the following most likely explains the difference?

- A check on the list was taken before the deposit was made
  > The deposit would then be lower than the list. Here the two agree, so every check on the list reached the bank.
- [o] A payment in the deposit was not posted to a customer's account
  > The list and the deposit both show \$18,600, so the money arrived and is in the bank. Only the postings are short, by \$1,450, so a customer who paid still shows as owing that amount.
- A check was taken from the mail before the list was made
  > That check would be missing from the list, the deposit, and the postings alike, so all three totals would agree.
- A payment was posted at its full amount to the wrong customer's account
  > The total of the postings would still be \$18,600. Two customers' balances would be wrong, and the total would be right.

Which total is short says where to look. The remittance list is the first record of what arrived, the validated deposit slip shows what the bank received, and the postings show what customers were credited with. When the deposit alone is short, a listed check never reached the bank, and the questions start with the cashier. When the postings alone are short, the money is in the bank and a customer has not been credited, so the questions go to receivables.

```drawing
id: FIG-AUD-01510
# The bank has all the money, and one customer lacks a credit
text: Bars to compare. Remittance list: $18,600. Validated deposit slip: $18,600. Postings to customer accounts: $17,150 and $1,450 not posted.
stack max=18600 Remittance list
- gray 18600 $18,600
stack max=18600 Validated deposit slip
- gray 18600 $18,600
stack max=18600 Postings to customer accounts
- gray 17150 $17,150
- (hatch) 1450 $1,450 not posted
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01980">

Every day in May, Kodiak Partners' remittance list, validated deposit slip, and postings to customer accounts had the same total. Comparing the three totals is the only check that anyone made. What could still have gone wrong in May?

- The cashier kept one of the checks on the list instead of depositing it
  > The check is on the list and not in the deposit, so the deposit slip would have been short that day.
- The cashier paid a courier with some of the currency on the list
  > The list includes the currency, and the bank did not receive all of it, so the deposit would have been short.
- The receivables clerk set one of the listed payments aside without posting it
  > The payment is on the list and in the deposit but not in the postings, so the postings would have been short.
- [o] The receivables clerk credited one customer with another customer's payment
  > The right amount was posted under the wrong name, so all three totals agree. Comparing the postings with the list name by name, or a statement to the customer who paid, would bring it out.

Equal totals show that every payment on the list reached the bank and was posted to somebody. They do not show that the right customer was credited, and they say nothing about a check that was taken before the list was made, which is missing from all three. Both problems leave a customer owing money that it has already paid, so statements to customers, with questions going to someone outside receivables, can find what the totals miss.

</MultipleChoice>

#### Lockboxes and Electronic Payments {/* #lockboxes-and-electronic-payments */}

A lockbox closes the gap before the list, because no employee opens the mail. An electronic payment leaves no check to take at all: the money goes from the customer's bank to the company's. Both take custody out of the company's hands, and leave it the other half of the work. Somebody still has to apply each payment to the right customer, compare the payments applied with the deposits on the bank's record, reconcile the bank account, and send the statements.

<Picture name="mail-crates" />

Somebody also has to ask whether everything that came in was deposited. In 2001, Mellon Bank ran a lockbox in Pittsburgh for the Internal Revenue Service. Taxpayers mailed their returns and checks there, and the bank opened the mail and deposited the checks. The April mail had to be done by midnight on April 29, and the bank did not have enough people. That afternoon, one of its officers [told the IRS](https://webarchive.library.unt.edu/eot2008/20090118202743mp_/http://judiciary.house.gov/hearings/pdf/deferredprosecution/Mellon060817.pdf) that the work was completed. It was not. Employees hid tens of thousands of returns and checks, and then destroyed them, about 77,000 in all, [according to the Justice Department](https://www.justice.gov/archive/opa/pr/2007/June/07_civ_469.html). The [General Accounting Office](https://www.gao.gov/products/gao-03-299), now the Government Accountability Office, put the payments that were lost or destroyed at more than \$1.2 billion. The bank paid more than \$34 million in two settlements, in 2002 and 2007. Nobody had to cash a check for the payments to go missing, and the bank's word that it had finished was not a control. A comparison of the mail that came in with the checks deposited is one.

<MultipleChoice id="MCQ-AUD-01981">

Panda Industries' customers used to mail checks to its office. Now every customer pays by electronic transfer from its own bank to Panda's bank account. Which of the following controls over customer payments does Panda still need?

- Two employees working together whenever the mail is opened
  > Two people at the mail keep a check from being taken before it is listed. With electronic transfers, no payment comes in the mail.
- [o] A comparison of the payments applied with the bank's deposits
  > The money now goes straight to the bank, but Panda's staff still credit each payment to a customer. Comparing what was applied with what the bank received finds a payment that was missed or applied at the wrong amount.
- A restrictive endorsement on each payment as soon as it arrives
  > An endorsement for deposit only protects a paper check from being cashed by a thief. A transfer has nothing to endorse or to steal on the way.
- A remittance list prepared before the payments go to the cashier
  > The list is the first record of checks that employees are about to handle. No payment passes through the cashier's hands now, and the bank's own record shows what came in.

Electronic payments, like a lockbox, take custody of customers' payments out of the company's hands. The recordkeeping half of the work stays. Someone still has to apply each payment to the right customer, compare the payments applied with the deposits on the bank's record, reconcile the bank account, and send customers their statements. The controls that drop away are the ones that protected paper checks on their way through the office.

</MultipleChoice>

#### Cash Over the Counter {/* #cash-over-the-counter */}

<Picture name="soap-tour" />

A check in the mail comes with a name, and an invoice stays open until it is paid. Cash over a counter has neither. If a sale is never recorded, no customer is asked to pay again, and nobody calls. So the record has to be made at the moment of the sale, and it has to be one that the cashier cannot change later:

- **A record that the customer sees.** The register shows the price and prints a receipt, so the customer is a witness to the sale.
- **Prenumbered tickets.** The numbers say how many were sold, and someone other than the cashier accounts for all of them.
- **A count of what should have come in.** Someone who does not hold the cash, or a machine, counts the cars, the guests, or the gallons.
- **Two people at the end of the shift.** The cashier counts the cash, and a supervisor reads the register's total and compares the two.

**Example:** Polar Soap Co. gives tours of its factory for \$10, in cash at the door, and a turnstile counts the visitors.

- **What should be there:** 90 visitors × \$10 = \$900
- **What the cashier turns in:** \$870
- **The difference:** \$30, or **3 visitors**

The \$30 does not say what happened. Three children may have come in free, the turnstile may have miscounted, or somebody may have kept the money. But the question gets asked on the same day. It never would be if the only count of the visitors were the cashier's own.

<Picture name="parking-booth" />

In 2004, the Smithsonian's inspector general [reviewed the parking lot](https://webarchive.library.unt.edu/eot2008/20090115215413mp_/http:/www.si.edu/oig/AuditReports/Audit0406.pdf) at its air and space museum near Washington, where a contractor's cashiers charged \$12 a car. Over three and a half months, 18,636 of 147,411 visitors, or 13%, had been allowed to park without paying, some because the museum let people leave for lunch and come back. But a log that the contractor sent "contained inaccurate vehicle counts," so nobody could compare the cars with the money. The museum's rules and the contractor's procedures together, the review said, "increased the risk that cashiers could charge a visitor \$12 for a daily parking pass and pocket the money without detection." The museum agreed, and wrote new procedures. In a separate case, after another contractor had taken over, some of its employees [stole more than \$1.3 million](https://www.oversight.gov/sites/default/files/oig-sa-reports/Semiannual_Report_033113.pdf) in parking fees over about three years, starting in April 2009.

<MultipleChoice id="MCQ-AUD-01982">

Honey Entertainment's parking attendants collect \$5 a car in cash. After each shift, a supervisor compares the cash with the attendant's own count of the cars. Which of the following changes would most directly expose an attendant who keeps some of the money?

- Having each attendant sign the count before turning in the cash
  > A signature shows who made the count. An attendant who leaves out a car can sign a false count as easily as a true one.
- Mailing statements to customers from someone outside the parking office
  > Drivers who pay cash have no account with Honey, so there is nobody to send a statement to and no open balance to question.
- Reconciling the bank account to the recorded parking receipts every month
  > The books and the bank both show only the cash that was turned in. Money that was never recorded is missing from both, so they agree.
- [o] Comparing the cash with a count made by a machine at the gate
  > The machine says how much cash there should be, and the attendant cannot change it. Any shortage shows up the same day.

Cash over a counter comes with no name and no open invoice, so if a sale is never recorded, no customer is asked to pay again and nobody complains. The record has to be made at the moment of the sale, by something or someone other than the person who holds the cash: a register that prints a receipt, prenumbered tickets, or an independent count of the cars, the guests, or the gallons. When the only count is the attendant's own, one person controls both the cash and the evidence of how much there should be.

</MultipleChoice>

### Controls in the Payroll Process {/* #controls-in-the-payroll-process */}

Payroll divides into four functions, and a sound design keeps them apart:

| Function | Performed by | Key controls |
|---|---|---|
| Personnel | Human resources | Approves hires, pay rates, and terminations; alone can change the employee master file |
| Timekeeping | Employees and supervisors | Hours captured by the timekeeping system; supervisors approve their staff's hours |
| Payroll preparation | Payroll department | Pay calculated from approved hours and master-file rates; payroll cannot change the master file |
| Payment | Treasury | Releases the net pay transfer after payroll is approved; has no part in preparing payroll or reconciling the payroll bank account |

The **payroll bank account** is reconciled by someone outside all of this, such as an accountant in the controller's office. Whoever releases the pay should not also be the one who checks that the bank paid the right amounts.

```drawing
id: FIG-AUD-00135
# Payroll works out the pay, and decides none of it
text: Human resources gives payroll the names and the pay rates, and supervisors give it the approved hours. Payroll works out the pay, and treasury sends it. An accountant outside all of this reconciles the payroll bank account.
slide: aud/6.12/plan
svg h=442
<g><rect x="2" y="2" width="420" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="212" y="53" text-anchor="middle">Human resources</text><text x="212" y="97" text-anchor="middle" class="ax">Names and pay rates</text></g>
<g><rect x="2" y="218" width="420" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="212" y="269" text-anchor="middle">Supervisors</text><text x="212" y="313" text-anchor="middle" class="ax">Approved hours</text></g>
<g><rect x="640" y="110" width="400" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="840" y="161" text-anchor="middle">Payroll</text><text x="840" y="205" text-anchor="middle" class="ax">Works out the pay</text></g>
<g><rect x="1228" y="110" width="450" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1453" y="161" text-anchor="middle">Treasury</text><text x="1453" y="205" text-anchor="middle" class="ax">Sends the pay</text></g>
<path d="M426 62L530 62L530 150L632 150M617.5 141.1L632 150L617.5 158.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M426 278L530 278L530 190L632 190M617.5 181.1L632 190L617.5 198.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M1044 170L1220 170M1205.5 161.1L1220 170L1205.5 178.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="1228" y="318" width="450" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1453" y="369" text-anchor="middle">An accountant</text><text x="1453" y="413" text-anchor="middle" class="ax">Reconciles the account</text></g>
<path d="M1453 312L1453 236" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 10" /><path d="M1444.1 250.5L1453 236L1461.9 250.5" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
[phone]
svg h=724 w=760
<g><rect x="2" y="2" width="366" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="185" y="53" text-anchor="middle">Human resources</text><text x="185" y="97" text-anchor="middle" class="ax">Names and rates</text></g>
<g><rect x="392" y="2" width="366" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="575" y="53" text-anchor="middle">Supervisors</text><text x="575" y="97" text-anchor="middle" class="ax">Approved hours</text></g>
<path d="M185 126L185 170L320 170L320 216M328.9 201.5L320 216L311.1 201.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M575 126L575 170L440 170L440 216M448.9 201.5L440 216L431.1 201.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="160" y="224" width="440" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="380" y="275" text-anchor="middle">Payroll</text><text x="380" y="319" text-anchor="middle" class="ax">Works out the pay</text></g>
<path d="M380 348L380 404M388.9 389.5L380 404L371.1 389.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="160" y="412" width="440" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="380" y="463" text-anchor="middle">Treasury</text><text x="380" y="507" text-anchor="middle" class="ax">Sends the pay</text></g>
<path d="M380 594L380 538" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 10" /><path d="M371.1 552.5L380 538L388.9 552.5" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="160" y="600" width="440" height="120" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="380" y="651" text-anchor="middle">An accountant</text><text x="380" y="695" text-anchor="middle" class="ax">Reconciles the account</text></g>
```

<Picture name="notes-check" />

Two risks drive most of the design. Pay can go to **people who do not work for the entity**: a fictitious employee added to the file, or a terminated employee never removed, which misstates the occurrence of payroll expense. HR's exclusive control of the master file, prompt processing of terminations, and a periodic comparison of the payroll register with HR's list of active employees address that risk. Pay can also be **wrong in amount**, through unapproved hours or unauthorized rate changes. Supervisors' approval of hours, and review of the master file's change log by someone outside payroll, address that one. A department manager's review of each pay run's register for her own staff catches both after the fact, because she knows who works for her and roughly what each person earns.

In June 2026, Atlanta's city auditor [reported](https://www.atlaudit.org/uploads/3/9/5/8/39584481/26.03_ghost_employees_final_06.04.2026_1__2_.pdf) on its search for ghost employees, people who are paid and do not work there, in a payroll of more than 8,000. It found none. But 13 people in human resources could manage pay in the system, and 8 of those 13 could also create an employee. The auditor said that these rights "could be incompatible." Someone who holds both could add a name and then pay it, so the design can be weak even when nothing has gone wrong yet.

**Example:** Cub Entertainment's HR system sends hires, rate changes, and terminations to payroll electronically, and payroll staff have read-only access to the master file. Each quarter, an HR analyst compares the payroll register with HR's list of active employees and investigates every name that appears on one but not the other.

That comparison has a blind spot: it is only as good as HR's own list. Say that a manager at Cub resigns on September 12, and nobody tells HR until October 10. At the end of September, the name is on the register and on HR's list too, so the two agree, and both are wrong. The manager's supervisor is the one who knows. A review by each department head of the names paid in the department would find it, as long as the reviews leave a record that the auditor can inspect.

<MultipleChoice id="MCQ-AUD-00391">

Human resources at Sloth Security recorded an employee's resignation in March, but the notice to the payroll department was lost, and the former employee kept receiving direct deposits through June. Which of the following controls would most directly have detected the problem?

- Recalculation of gross pay and withholdings for a sample of employees each period
  > Recalculation checks the arithmetic. A former employee's pay is computed correctly from the rate and hours in the file, so it would pass.
- Approval of pay rate changes by human resources before they take effect
  > Rate approval addresses the amount paid to employees. No rate changed here; the problem is paying someone who is no longer an employee.
- Monthly reconciliation of the payroll bank account to the bank statement
  > The bank paid exactly what payroll sent, so the reconciliation would show no difference.
- [o] Comparison of the payroll register with HR's list of active employees
  > The former employee is on the payroll register but not on HR's list of active employees. Comparing the two finds exactly that kind of difference.

Payroll's main risks are paying people who do not work for the entity and paying the wrong amounts. A terminated employee left on the payroll misstates the occurrence of payroll expense. Prompt processing of terminations prevents it, and a periodic comparison of the payroll register with HR's active employee list, or a manager's review of the register for her own staff, detects it when the notice goes astray.

```drawing
id: FIG-AUD-01511
# Two lists disagree until June, and nobody compares them
text: A timeline. March: Resigns, and HR records it. June: Still being paid. A period: On the register, not on HR's list.
timeline 0..4 pad=0
- 0.5 w=330 March ;; Resigns, and HR records it
- 3.6 w=300 June ;; Still being paid
- span green 0.9..3.6 On the register, not on HR's list
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00392">

Panda Industries' hourly employees record their time in a timekeeping system, and the payroll department calculates pay from the hours recorded and the rates in the employee master file. Which of the following controls most directly addresses the risk that employees are paid for hours they did not work?

- [o] Supervisors approve each employee's recorded hours before payroll runs
  > A supervisor knows who worked and for how long. Approving the hours before pay is calculated prevents payment for time that was not worked.
- Human resources approves each employee's pay rate before it enters the master file
  > Rate approval addresses whether the rate is authorized. Pay for unworked hours can be calculated at a properly approved rate.
- The controller's office reconciles the payroll bank account each month
  > The reconciliation shows that the bank paid what payroll sent. It cannot tell whether the hours behind each payment were worked.
- Payroll recalculates net pay from gross pay and withholdings
  > Recalculating net pay checks the deductions, not the hours that produced gross pay.

Payroll divides into personnel, timekeeping, payroll preparation, and payment, with controls in each. The amount paid is right only if both the hours and the rate are right. Supervisors' approval of hours addresses the hours, and HR's approval of rates and its exclusive control of the master file address the rate. Each control addresses only its own part of the calculation.

</MultipleChoice>

#### The Records Behind a Pay Run {/* #the-records-behind-a-pay-run */}

Each function leaves a record, and the next one works from it. What could go wrong follows the records:

| Record | What could go wrong | What stops or finds it |
|---|---|---|
| **Personnel action form**, for a hire, a raise, or a termination | Pay to someone who does not work there (occurrence), or at a rate that nobody approved (accuracy) | HR approves it and enters it; someone outside payroll reviews the log of changes |
| **Time record** | Pay for hours that were not worked (occurrence), or hours left out (completeness) | The supervisor approves the hours; the system holds back what is not approved and reports it |
| **Payroll register**, with each person's gross pay, withholdings, and net pay | A wrong computation (accuracy) | Someone outside payroll reviews the register before the pay goes out |
| **Payment file**, or the paychecks | Pay changed after the register was approved, or sent to another account (occurrence; accuracy) | Treasury releases only the total on the approved register; the employee confirms any new bank account |
| **Payroll entry** | Pay in the wrong department's account (classification) or the wrong period (cutoff), or withholdings that are not recorded as owed (completeness) | A manager approves department codes; accounting accrues unpaid days at the end of the period |

<Picture name="check" />

Where paychecks are still paper, one that nobody picks up goes to someone outside payroll, not back to the person who prepared it. An unclaimed check can be a sign of an employee who does not exist.

A wrong department code needs a check of its own. It moves pay from one account to another, such as from inventory to selling expense, and leaves total payroll as it was. So comparing the total with the budget can never find it. Someone has to compare each code with the person's job.

A count of names is a quick test of the whole run.

**Example:** Cub Entertainment paid 214 people in May. HR then processed 9 hires and 5 terminations, all as of June 1.

- **Names that June's register should have:** 214 + 9 - 5 = 218
- **Names that it has:** 220, so **two need an explanation**
- **The first:** one of the 5, a manager whose last day was May 31. HR entered the termination after the June run, so the pay went on for a month that nobody worked.
- **The second:** a name with no hiring form in HR. Someone outside payroll finds out who added it, and holds the pay until then.

The total alone might not have shown either one. Two people are about 1% of the run, a change that could pass for overtime.

<MultipleChoice id="MCQ-AUD-01983">

At Grizzly Inc., a payroll clerk could raise the amount paid to a friend in the payment file after the payroll register has been approved. Which control would most directly prevent the extra pay from going out?

- Approval by human resources of every pay rate in the employee master file
  > The rate in the master file has not changed. The clerk changed the amount in the payment file, after pay was worked out from approved rates.
- [o] Release of the pay by treasury only if the total agrees with the register
  > The larger payment makes the file's total higher than the approved register's. Treasury holds the file back, so the money does not leave.
- Monthly reconciliation of the payroll bank account by the controller's office
  > The reconciliation could show that the bank paid more than the register, but only after the pay has gone. It detects the change and does not prevent it.
- Approval by department managers of the department charged with each person's pay
  > This addresses classification, whether pay is charged to the right department. It does not look at the amounts sent to the bank.

Each step in payroll leaves a record, and the next step works from it. Human resources' forms support who is paid and at what rate, time records support the hours, and the payroll register shows each person's gross pay, withholdings, and net pay. After the register is approved, the risk moves to the payment file. Treasury, which has no part in preparing payroll, releases only the total on the approved register. A change that sends pay to a different account leaves the total alone, so the employee should also confirm any new bank account.

```drawing
id: FIG-AUD-01512
# The change comes after the approval, so the check must too
text: A timeline. Register: Approved. Payment file: The clerk raises one amount. Treasury: Compares the file's total with the register's. The bank: Pays.
timeline 0..3 pad=60
- 0 w=330 Register ;; Approved
- 1 w=330 Payment file ;; __=yellow The clerk raises one amount__
- 2 w=360 __Treasury__ ;; Compares the file's total with the register's
- 3 w=300 The bank ;; Pays
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01984">

Kodiak Corp. paid 462 employees in August. Human resources then processed 17 hires and 9 terminations, all effective September 1. September's payroll register has 473 names. How many more names are on the register than human resources' records support?

- [o] 3 names
  > The register should have 462 + 17 - 9 = 470 names. It has 473, so 3 names need an explanation.
- 6 names
  > This adds the 17 hires, for 479, and leaves out the 9 terminations. The register differs from 479 by 6.
- 8 names
  > This is the net change that human resources processed, 17 - 9 = 8. It is the part of the increase that the records do support.
- 11 names
  > This is the whole increase since August, 473 - 462 = 11. Hires and terminations explain 8 of those names.

A count of names tests a whole pay run at once. Start with the number paid last time, add the hires, and take away the terminations that human resources processed: 462 + 17 - 9 = 470. The register has 473, which is 3 too many. They may be people who have left and are still being paid, or people that human resources never hired. Someone outside payroll finds out who they are by comparing the names on the register with human resources' list of active employees.

```drawing
id: FIG-AUD-01513
# Human resources can account for 470 of the 473 names
text: A running total: Paid in August, 462; hires, plus 17; terminations, minus 9; unexplained, plus 3; on the register, 473.
bridge h=360 min=440
- (start) Paid in // August | 462
- Hires | +17
- Terminations | -9
- __Unexplained__ | +3
- (total) On the // register | 473
small The columns start at 440.
[phone]
table | Amount
- Paid in August | 462
- Hires | 17
- Terminations | (9)
- __Unexplained__ | 3
- (total) On the register | 473
```

</MultipleChoice>

### Controls in the Inventory and Production Process {/* #controls-in-the-inventory-and-production-process */}

For a manufacturer, the inventory process follows goods as they move: received into the storeroom, issued to production, completed as finished goods, and shipped. Each move should leave a record, and each record is only as good as the authority behind the move.

```drawing
id: FIG-AUD-00136
# Every move leaves a record
text: Goods pass through five places, and each move has its own record. From the vendor to the storeroom it is a receiving report, from the storeroom to production a materials requisition, from production to finished goods a move ticket, and from finished goods to the customer a shipping document.
svg h=420
<trail y="276" stops="100, 470, 840, 1210, 1580" />
<g><picture name="truck" x="100" y="160" width="160" height="160" /><text x="100" y="206" text-anchor="middle" font-weight="500">Vendor</text></g>
<g><picture name="warehouse" x="470" y="160" width="160" height="160" /><text x="470" y="206" text-anchor="middle" font-weight="500">Storeroom</text></g>
<g><picture name="factory" x="840" y="160" width="160" height="160" /><text x="840" y="206" text-anchor="middle" font-weight="500">Production</text></g>
<g><picture name="packages" x="1210" y="160" width="160" height="160" /><text x="1210" y="206" text-anchor="middle" font-weight="500">Finished goods</text></g>
<g><picture name="store" x="1580" y="160" width="160" height="160" /><text x="1580" y="206" text-anchor="middle" font-weight="500">Customer</text></g>
<text x="285" y="364" text-anchor="middle" class="ax">Receiving</text><text x="285" y="408" text-anchor="middle" class="ax">report</text>
<text x="655" y="364" text-anchor="middle" class="ax">Materials</text><text x="655" y="408" text-anchor="middle" class="ax">requisition</text>
<text x="1025" y="364" text-anchor="middle" class="ax">Move</text><text x="1025" y="408" text-anchor="middle" class="ax">ticket</text>
<text x="1395" y="364" text-anchor="middle" class="ax">Shipping</text><text x="1395" y="408" text-anchor="middle" class="ax">document</text>
[phone]
svg h=890 w=760
<g><picture name="truck" x="156" y="122" width="120" height="120" /><text x="230" y="75" font-weight="500">Vendor</text></g>
<path d="M156 124L156 186M164.9 171.5L156 186L147.1 171.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="230" y="171" class="ax">Receiving report</text>
<g><picture name="warehouse" x="156" y="312" width="120" height="120" /><text x="230" y="265" font-weight="500">Storeroom</text></g>
<path d="M156 314L156 376M164.9 361.5L156 376L147.1 361.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="230" y="361" class="ax">Materials requisition</text>
<g><picture name="factory" x="156" y="502" width="120" height="120" /><text x="230" y="455" font-weight="500">Production</text></g>
<path d="M156 504L156 566M164.9 551.5L156 566L147.1 551.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="230" y="551" class="ax">Move ticket</text>
<g><picture name="packages" x="156" y="692" width="120" height="120" /><text x="230" y="645" font-weight="500">Finished goods</text></g>
<path d="M156 694L156 756M164.9 741.5L156 756L147.1 741.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="230" y="741" class="ax">Shipping document</text>
<g><picture name="store" x="156" y="882" width="120" height="120" /><text x="230" y="835" font-weight="500">Customer</text></g>
```

- **Materials requisitions.** The storeroom releases materials only against an approved, prenumbered requisition tied to a production order, so nothing leaves without being charged to a job.
- **Move tickets and production reports.** Completed units go to the finished goods warehouse on prenumbered move tickets or system scans, the warehouse acknowledges receipt, and accounting accounts for the numerical sequence, so no completed units go unrecorded.
- **Perpetual records and counts.** The perpetual records are kept by people without custody of the goods, and people independent of both compare them with physical counts. Differences are investigated and approved before the records are adjusted.
- **Standard costs.** Production is costed from approved standards, and significant variances are investigated, which can reveal wrong quantities or costs.
- **Physical safeguards.** Storerooms are locked, and only storeroom staff may enter.

**Example:** Grizzly Inc.'s ERP lets the storekeeper issue raw materials only against a supervisor's approved requisition that names an open production order. The storekeeper scans each item as it leaves, and the ERP charges the order automatically, so the materials used and the costs recorded come from the same transaction.

<MultipleChoice id="MCQ-AUD-00393">

At Panda Industries, the storekeeper issues raw materials to the production floor whenever a supervisor phones in a request, and records the day's issues from memory at the end of each shift. Which of the following controls would most directly address the risk that materials leave the storeroom without being charged to production?

- Locking the finished goods warehouse and limiting access to it
  > This protects completed goods. The risk is in the raw materials storeroom, where materials leave on a phone call.
- Investigating material usage variances from standard each month
  > A variance analysis works on the quantities charged to production. It is too broad and too late to make sure each issue is recorded when the materials leave.
- [o] Issuing materials only against approved, prenumbered requisitions
  > An approved requisition authorizes each issue and documents it as it happens, and accounting for the prenumbered forms shows that every issue was charged to production.
- Comparing the raw materials perpetual records with a physical count at year-end
  > A count would reveal a shortage at year-end, long after the fact, and could not show which jobs the missing materials went to.

In the inventory and production process, each movement of goods should be authorized and recorded when it happens. Materials requisitions authorize issues from the storeroom and charge them to production orders; move tickets record transfers to finished goods; perpetual records kept apart from custody are compared with counts; and variances from standard are investigated. Panda's phone requests leave no record at the moment of issue, so an approved, prenumbered requisition is the direct fix.

</MultipleChoice>

#### What Could Go Wrong in the Plant {/* #what-could-go-wrong-in-the-plant */}

The materials are ordered, received, and paid for in the purchasing process, which [Auditing Payables and Expenses](../auditing-specific-accounts-and-transactions/auditing-payables-and-expenses.md#controls-in-the-expenditure-cycle) teaches. From the storeroom on, each move has its own risk, and the record of that move is what shows it:

| What could go wrong | What it misstates | What stops or finds it |
|---|---|---|
| Materials leave the storeroom with no record | Raw materials in the books are not on the shelf (existence) | Issues only against an approved, prenumbered requisition that names a production order |
| Units are scrapped, and nobody reports it | Work in process holds units that will never be finished (existence) | Scrap tickets; units started compared with units finished and scrapped |
| Finished units reach the warehouse with no record | Finished goods are too low (completeness) | Prenumbered move tickets, with every number accounted for |
| A move ticket reports units that were never finished | Finished goods are too high (existence) | The warehouse counts what arrives before it signs |
| Goods leave the dock with no shipping document | Finished goods are too high (existence), and a sale may never be billed (completeness of revenue) | Nothing leaves without a prenumbered shipping document; each one is matched with an invoice |
| A standard cost is wrong or out of date | Every unit made since then carries the wrong cost (accuracy, valuation, and allocation) | Approved changes, regular reviews, and a look into variances |
| Goods are stolen, damaged, or out of style | Fewer goods than the books show (existence), or goods worth less (accuracy, valuation, and allocation) | Locks and limited access; counts; a report of slow-moving items |

<MultipleChoice id="MCQ-AUD-01985">

At Polar Inc.'s plant, workers sometimes throw away ruined units without reporting them, so the cost of those units stays in work in process. Which of the following controls would most directly detect the unreported units?

- Accounting for every number in the sequence of move tickets
  > A move ticket is written when a finished unit goes to the warehouse. A ruined unit never gets one, so it leaves no gap in the numbers.
- Issuing materials only against approved, prenumbered requisitions
  > The materials for these units were properly requested and issued. What nobody recorded is what happened to them afterward.
- Matching each shipping document with a sales invoice
  > This finds finished goods that were shipped and not billed. The ruined units were never finished or shipped.
- [o] Comparing units started with units finished and scrapped
  > Every unit started should end up finished, reported as scrap, or still in process. Units that are none of these are the ones that nobody reported.

Each move in a plant has its own risk, and the record of that move is what shows it. Requisitions cover materials leaving the storeroom, move tickets cover units reaching the warehouse, and shipping documents cover goods leaving the dock. Scrap is the move with no destination, so it is easy to leave unrecorded. Work in process then holds units that will never be finished, an existence problem. Scrap tickets record the loss, and comparing units started with units finished and scrapped shows when a ticket is missing.

</MultipleChoice>

#### Following One Production Order {/* #following-one-production-order */}

<Picture name="storekeeper" />

**Example:** Sun Bear Shelving Co. makes wooden bookcases. Each one takes five boards: two sides and three shelves. The papers for one production order tell its whole story:

- **Received:** 600 boards go into the storeroom, on a receiving report.
- **Issued:** The order is for 100 bookcases. A supervisor signs a requisition for 100 × 5 = 500 boards, and Cal, the storekeeper, gives out 500. The storeroom has 100 left.
- **Finished:** Move tickets send 94 bookcases to the finished goods warehouse, which counts them and signs.
- **Scrapped:** Scrap tickets report 20 ruined boards, enough for 4 bookcases.
- **Not explained:** 94 + 4 = 98 bookcases, so the wood for 2 of them, **10 boards**, has no record.
- **Shipped:** Shipping documents show 60 bookcases sent to customers, so 34 should be in the warehouse.

```drawing
id: FIG-AUD-00137
# Wood for 100 bookcases, and records for 98
text: The storeroom issued 500 boards, enough for 100 bookcases. 94 bookcases are finished and on move tickets, 4 bookcases' worth of boards is on scrap tickets, and the wood for 2 bookcases, 10 boards, has no record.
slide: aud/6.11/make
svg h=440
<many name="rows-3" count="94" across="16" x="0" y="0" size="46" step="58" green="94" />
<many name="rows-3" count="4" across="4" x="1120" y="0" size="46" step="58" green="0" />
<many name="rows-3" count="2" across="2" x="1120" y="232" size="46" step="58" green="0" />
<text x="0" y="410">94 finished: 470 boards</text>
<text x="1120" y="106">4 scrapped: 20 boards</text>
<text x="1120" y="338">2 with no record: 10 boards</text>
[phone]
svg h=880 w=760
<many name="rows-3" count="94" across="12" x="0" y="0" size="50" step="62" green="94" />
<many name="rows-3" count="4" across="4" x="0" y="650" size="50" step="62" green="0" />
<many name="rows-3" count="2" across="2" x="430" y="650" size="50" step="62" green="0" />
<text x="0" y="570">94 finished: 470 boards</text>
<text x="0" y="764">4 scrapped:</text><text x="0" y="812">20 boards</text>
<text x="430" y="764">2 with no record:</text><text x="430" y="812">10 boards</text>
```

The papers do not say what became of the 10 boards. They could have been scrapped without a ticket, be on the floor in a half-built bookcase, or have been taken home. But because every move was recorded, somebody can ask in the week that it happened, and not at a count months later. Until somebody does, their cost stays in the books. At \$6 a board, the requisition put 500 × \$6 = \$3,000 of boards into work in process. The move tickets take out \$2,820 of it and the scrap tickets \$120, which leaves **\$60** for bookcases that may never exist.

<Picture name="delivery-truck" />

The numbers on the papers do the same job for papers that go missing. If the move tickets in accounting run 341, 342, and 344, somebody looks for 343. It may have been voided. Or it may be for bookcases that are in the warehouse and not in the records. A gap in the shipping documents can mean goods that left and were never billed.

<MultipleChoice id="MCQ-AUD-01986">

Koala Co. issues 1,200 steel tubes costing \$8 each to make 300 chairs, four tubes to a chair. When the order closes, move tickets report 281 finished chairs, and scrap tickets report 56 ruined tubes. What is the cost of the tubes that no record explains?

- \$40
  > This multiplies the 5 chairs that are not accounted for by the cost of one tube. Each chair takes four tubes.
- [o] \$160
  > The finished chairs took 281 × 4 = 1,124 tubes, and 56 were scrapped, which explains 1,180. The other 20 tubes cost 20 × \$8 = \$160.
- \$448
  > This is the cost of the scrapped tubes, 56 × \$8. The scrap tickets do explain those.
- \$608
  > This is the cost of every tube not in a finished chair, 76 × \$8. It leaves out the 56 tubes on the scrap tickets.

The papers for one production order should account for everything that was issued to it. The requisition charged 1,200 tubes to work in process. The move tickets explain 1,124 of them and the scrap tickets 56, or 1,180 in all, so 20 tubes, enough for 5 chairs, have no record. Their cost, \$160, stays in work in process until somebody finds out whether they were scrapped without a ticket, are still on the floor, or were taken.

```drawing
id: FIG-AUD-01514
# Every tube should end up in a chair or on a scrap ticket
text: A table. Issued for 300 chairs, Number: 1,200; Cost: $9,600. In 281 finished chairs, Number: (1,124); Cost: (8,992). On scrap tickets, Number: (56); Cost: (448). In no record, Number: 20; Cost: $160.
table Steel tubes | Number | Cost
- Issued for 300 chairs | 1,200 | $9,600
- In 281 finished chairs | (1,124) | (8,992)
- On scrap tickets | (56) | (448)
- (total) In no record | 20 | $160
```

</MultipleChoice>

#### Counts, and What They Have to Look At {/* #counts-and-what-they-have-to-look-at */}

Three jobs stay apart here: keeping the goods, keeping the records, and counting. If Cal kept the storeroom's records too, Cal could take ten boards, write down ten fewer, and every count would agree.

**Example:** Sun Bear Shelving Co.'s perpetual records show 34 bookcases in the warehouse, and a count finds 33. The records are not changed at once. Someone else counts again. Then Iris, who keeps the records, looks for a paper that was never entered, such as a shipping document for one bookcase. If there is none, the loss is written off, with the approval of someone who neither keeps the goods nor the records:

```journal
Dr. Cost of Goods Sold[x] 50
Cr. Finished Goods Inventory[a] 50
```

A difference that comes back month after month in the same place is a question about the place, and not only an entry.

<Picture name="aud/6.11/syrup-barrels" />

A count also has to look at what it is counting. Quebec's federation of maple syrup producers keeps syrup in a warehouse. In July 2012, a routine inventory check there [found barrels containing water instead of maple syrup](https://scc-csc.gc.ca/pdf/cb/2022/39162-eng.pdf), according to a summary by the Supreme Court of Canada. The stolen syrup was worth over \$18 million in Canadian dollars, and the police arrested 16 people. A barrel of water still counts as one barrel, so somebody has to open some of them. In a plant, the same step is to open a few of the boxes, and to check that what is inside is what the label says. [Auditing Inventory and Cost of Sales](../auditing-specific-accounts-and-transactions/auditing-inventory-and-cost-of-sales.md#observing-the-physical-count) covers what the auditor does at the count.

<MultipleChoice id="MCQ-AUD-01987">

A count of the goods in Cub Entertainment's souvenir warehouse finds three fewer jackets than the perpetual records show. The storekeeper has no access to the records. What should Cub do next?

- Lower the records to the count, since a count is better evidence than a record
  > The count may be wrong, or the records may be waiting for a document. Changing them at once also ends the search for the cause.
- Let the storekeeper correct the records, since the storekeeper handles the goods
  > This gives one person both the goods and the records. A storekeeper who had taken the jackets could then make the shortage disappear.
- [o] Have someone else count the jackets again, and look for a document never entered
  > A second count tests the first, and a search may turn up a shipping document that was not recorded. Only a difference that remains is written off, with approval.
- Leave the records as they are, and see whether the next count finds the same thing
  > A question asked now can still be answered. By the next count, nobody may remember, and the records would overstate inventory until then.

A difference between a count and the perpetual records is a question before it is an entry. Someone else counts again, and the person who keeps the records looks for a document that was never entered. If nothing explains the difference, the loss is written off with the approval of someone who keeps neither the goods nor the records. Keeping custody, recordkeeping, and counting apart is what makes the difference show in the first place.

```drawing
id: FIG-AUD-01515
# A difference is a question first, and an entry last
text: Questions in order. Does a second count find the same? If no: The first count was wrong. Are all the documents entered? If no: Enter the missing one. Does someone independent approve? If no: No write-off yet. At the end: Write off the three jackets.
fork
- Does a second count find the same? | No > The first count was wrong
- Are all the documents entered? | No > Enter the missing one
- Does someone independent approve? | No > No write-off yet
- (end) Write off the three jackets
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01988">

Twice a year, employees from outside the warehouse count Grizzly Inc.'s sealed drums of solvent, and the counts agree with the records. Someone has been emptying drums and refilling them with water. Which of the following changes would most directly find this?

- [o] Opening some of the drums and testing what is inside
  > The number of drums is right, and their contents are not. Only a look inside can show that a drum on the records no longer holds solvent.
- Counting the drums every month rather than twice a year
  > A drum of water still counts as one drum, however often it is counted.
- Having a second team repeat each count on the same day
  > A second count finds counting mistakes. Both teams would count the same sealed drums and get the same number.
- Using prenumbered tags so that no drum is counted twice
  > Tags keep items from being counted twice or missed. The count was already complete and correct.

A physical count compares quantities with the records, so it finds goods that are gone. It does not find goods that have been swapped for something worthless in the same container. The count has to look at what it is counting: open some of the boxes, barrels, or drums, and check that what is inside is what the label says. More counts, better tags, and independent counters all improve the number, and the number was never the problem.

</MultipleChoice>

#### Keeping Standard Costs Current {/* #keeping-standard-costs-current */}

A manufacturer that uses standard costs prices everything that it makes from one file. The **bill of materials** says what goes into one unit, and the standard cost file says what each part of it should cost. A change in either is an [indirect data flow](./business-processes-and-walkthroughs.md#direct-and-indirect-data-flows): it is not a transaction, and it reaches every unit made afterward. So the right to change the file belongs to someone who neither buys the materials nor runs production, because a standard set too high hides a bad price from the first and waste from the second. Each change is approved, and the standards are reviewed on a schedule. GAAP accepts standard costs for inventory only when they [reasonably approximate cost](../../bar/business-analysis-historical/variance-analysis.md#disposing-of-variances-at-period-end) under a recognized method such as FIFO.

<Picture name="bookcase" />

**Example:** Sun Bear Shelving Co.'s standard cost for a bookcase is \$50: five boards at \$6, or \$30, plus \$14 of labor and \$6 of overhead. The price of a board has gone up to \$8 and stayed there, and nobody has updated the file.

- **On each purchase:** the variance is \$2 a board, unfavorable. On 600 boards, that is \$1,200.
- **On each bookcase:** five boards now cost \$40, so a bookcase costs \$40 + \$14 + \$6 = \$60. The books say \$50.
- **At year-end:** 700 bookcases are carried at 700 × \$50 = \$35,000, and they cost 700 × \$60 = \$42,000. Inventory is **\$7,000 too low**, if the whole variance has gone to cost of goods sold.

```drawing
id: FIG-AUD-00138
# A bookcase that costs $60, carried at $50
text: The standard cost file still says $30 of boards, $14 of labor, and $6 of overhead, or $50. The boards now cost $40, so a bookcase costs $60.
slide: aud/6.11/stale
text In the standard cost file: **$50**
stack max=60
- gray 30 $30 ;; Boards
- gray 14 $14 ;; Labor
- gray 6 $6 ;; Overhead
text What it costs now: **$60**
stack max=60
- green 40 $40 ;; Boards
- gray 14 $14 ;; Labor
- gray 6 $6 ;; Overhead
```

Whoever reviews the variances could have seen it in the first month. One large variance is a question about one purchase. A variance that comes back every month, in the same direction, says that the standard itself is out of date.

<RealExample logos="american-apparel" title="Standard costs that fell out of date">

<Picture name="tshirt-line" />

American Apparel made its own clothes. In 2011, it [told investors](https://www.sec.gov/Archives/edgar/data/0001336545/000144530511000880/app0331201110q.htm) that its internal control had several material weaknesses. Among the deficiencies behind them was how it identified and evaluated "manufacturing variances resulting from out-of-date standard costs and recent changes in the manufacturing process." Its answer was partly about who owns the file. It moved the job of maintaining standard costs from the production planning department to the accounting department, and it improved its production reports so that it could record and analyze variances separately.

</RealExample>

<MultipleChoice id="MCQ-AUD-01989">

Polar Inc. prices everything it makes from one standard cost file, and a second person approves each change to the file. Who should be responsible for keeping the standards up to date?

- The purchasing manager, who knows what each material costs today
  > A standard price set too high would hide a bad purchase price, since no unfavorable variance would appear. The buyer should not set the measure of the buyer's own work.
- The production manager, who knows what each unit ought to use
  > A standard quantity set too high would hide waste on the plant floor. The person who runs production has a reason to want a loose standard.
- The storekeeper, who sees the materials issued to every order
  > The storekeeper has custody of the materials. A standard quantity set too high would let extra materials leave the storeroom with no unusual variance.
- [o] A cost accountant, who values inventory for monthly reports
  > The cost accountant neither buys the materials nor runs production, so the variances do not measure the accountant's own work, and there is nothing to gain from a loose standard.

One wrong standard reaches every unit made after it, so the right to change the file matters more than any single transaction. The variances from standard measure the people who buy the materials and the people who use them. If either could change the standard, they could make their own variances disappear. The file therefore belongs to someone who does neither, usually in accounting. Buyers and production can supply facts for a change, but someone else enters it, and each change is approved.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01990">

Kodiak Corp.'s standard cost for a pump is \$90, which includes 3 pounds of copper at \$12 a pound. Copper has cost \$16 a pound all year. The price variance was charged to cost of goods sold, and the other standards are current. What is the misstatement of 500 finished pumps on hand at year-end?

- \$2,000 understated
  > This multiplies the \$4 increase by 500 pumps, as if each pump took one pound of copper. Each takes 3 pounds.
- \$6,000 overstated
  > The amount is right and the direction is not. Copper costs more than the standard says, so the pumps cost more than the \$90 at which they are carried.
- [o] \$6,000 understated
  > Each pump costs 3 × (\$16 - \$12) = \$12 more than its standard cost, and 500 × \$12 = \$6,000.
- \$24,000 understated
  > This is the whole cost of the copper at the new price, 500 × 3 × \$16. The standard already includes \$12 a pound, so only the increase is missing.

A standard cost is acceptable for inventory only when it reasonably approximates actual cost. When the price of a material rises for good and the file is not updated, every unit made afterward carries too low a cost. Each pump costs \$90 + 3 × \$4 = \$102, so 500 of them cost \$51,000 and are carried at \$45,000, which is \$6,000 too low. The variance that belongs to those pumps went to cost of goods sold, so expense is too high by the same amount.

</MultipleChoice>

### Controls Over Property and Equipment {/* #controls-over-property-and-equipment */}

Property and equipment transactions are few but large, so the process relies less on automated transaction controls and more on authorization and periodic checks:

- **Capital budget and approval.** Purchases over a threshold need approval against an approved capital budget, with the largest going to the board.
- **Capitalization policy.** A written threshold and criteria decide what is capitalized and what is expensed, and accounting reviews the coding of large repair and maintenance invoices.
- **Fixed asset register.** A subledger lists each asset's cost, location, tag number, useful life, and accumulated depreciation, and is reconciled to the general ledger.
- **Disposals.** Sales and retirements need written authorization, and a notice of each goes to accounting, which removes the asset from the register.
- **Physical verification.** Periodically, someone independent of the people who use the assets compares the register with the assets on hand, in both directions.
- **Segregation of duties.** The people who use the assets do not keep the register, and neither they nor the person who keeps it can approve a disposal alone. Someone who had a machine and its record could take the one and erase the other.

The last control catches what the others miss. An asset scrapped or stolen without a disposal notice stays on the register and goes on being depreciated, a problem of **existence**. Tracing from the floor to the register finds assets that were bought but never recorded, often because their cost was expensed, a problem of **completeness**. The reconciliation of the register to the general ledger finds neither, because the register and the ledger still agree with each other.

**Example:** Honey Entertainment tags each asset when it arrives. Each year, internal audit visits two locations, traces register entries to tagged assets and tagged assets back to the register, and sends every difference to accounting to investigate.

<MultipleChoice id="MCQ-AUD-00394">

Sloth Security's fixed asset register lists 2,400 tagged items. Plant staff sometimes scrap worn-out equipment without telling accounting. Which of the following controls most directly addresses the risk that the register includes assets that no longer exist?

- Approval of capital purchases under the annual capital budget
  > Capital budget approval controls what is bought. It does nothing about assets that leave without a record.
- A written policy setting the threshold for capitalizing purchases
  > A capitalization policy decides what goes on the register in the first place, not whether recorded assets are still there.
- [o] Periodically tracing assets on the register to the plant floor
  > Comparing the register with the assets actually on hand finds items that were scrapped without a disposal notice, which addresses the existence of property and equipment.
- Reconciling the fixed asset register to the general ledger monthly
  > The scrapped assets remain in both the register and the ledger, so the two still agree. A reconciliation finds differences between two records, not an error that both records share.

Property and equipment controls rely on authorization and periodic checks: a capital budget, a capitalization policy, a fixed asset register reconciled to the ledger, authorized disposals, and physical verification. When disposals go unreported, only a comparison of the register with the assets on hand will catch them, and the auditor's own existence procedures follow the same direction, from the register to the floor.

</MultipleChoice>

#### From the Request to the Disposal {/* #from-the-request-to-the-disposal */}

An asset leaves records at the start, in the middle, and at the end of its life, and most of what goes wrong is a record that was never made:

| What could go wrong | What it misstates | What stops or finds it |
|---|---|---|
| An asset is bought that nobody approved | The books may be right, but the money went to something that nobody agreed to buy | A purchase request, approved against the capital budget, before the order |
| A machine is charged to repairs, or a repair to equipment | Property too low (completeness) or too high (existence), and expense the other way | The capitalization policy, and a review of large repair invoices |
| An asset is in use, and accounting does not know | Depreciation starts late, so property is too high (accuracy, valuation, and allocation) | A notice of the day it was placed in service; a monthly review of construction in progress |
| An asset is sold, traded in, or scrapped with no notice | Property and depreciation too high (existence), and no gain or loss recorded | A prenumbered disposal form; an inquiry into any cash from scrap; the physical check |
| An asset is moved to another plant | The total is right, and depreciation goes to the wrong department (classification) | A transfer form, signed by the department that receives it |

<Picture name="factory-machine" />

**Example:** Panda Industries' register lists 40 machines at one plant. Internal audit goes to look, and works in both directions.

- **From the register to the floor:** 37 machines are there. The other 3 were scrapped, and nobody sent a notice. They cost \$60,000, with accumulated depreciation of \$45,000, so the carrying amount was \$15,000. Panda got nothing for them.
- **From the floor to the register:** 2 machines have no tag. They cost \$9,000 together and were charged to repairs expense, though each was over the capitalization threshold. They belong on the register.

The entry for the 3 that are gone takes them off the books and records the loss that nobody reported:

```journal
Dr. Accumulated Depreciation[ca] 45,000
Dr. Loss on Disposal of Equipment[lo] 15,000
Cr. Equipment[a] 60,000
```

The register had agreed with the general ledger every month. Both carried the same three machines, and neither had the other two.

A missing notice at the start of an asset's life costs depreciation. Panda also builds a conveyor for its own plant, at a cost of \$120,000, and expects to use it for 10 years, with no salvage value. It is ready for use on May 1, but accounting hears of it on November 1, so its cost waits in construction in progress for six months:

- **Monthly depreciation:** \$120,000 / 120 months = \$1,000
- **Depreciation missed:** 6 months × \$1,000 = **\$6,000**

Depreciation expense is \$6,000 too low, and property is \$6,000 too high. The day the conveyor was ready is what counts, not the day accounting heard.

Nobody can check what nobody counts. In 2008, the Government Accountability Office [counted the computer equipment](https://www.gao.gov/products/gao-08-727) at the headquarters of the Indian Health Service, a federal agency. Of the 3,155 items on the books in 2007, 1,140, or about 36%, were lost, stolen, or unaccounted for. Only a comparison of the list with what was there could show it.

<MultipleChoice id="MCQ-AUD-01991">

Cub Entertainment's new stage equipment is often in use for months before accounting hears of it. Until then, its cost stays in construction in progress. What is the most likely effect on Cub's financial statements?

- Property is understated, because the equipment was never recorded
  > The cost is recorded, in construction in progress, which is part of property. What is missing is the depreciation.
- [o] Property is overstated, because depreciation starts late
  > Construction in progress is not depreciated. Depreciation should start when the equipment is ready for use, so months of it are missing, and the carrying amount is too high.
- Repairs expense is overstated, because it includes the equipment
  > That happens when a purchase is charged to expense. Here the cost was capitalized and is waiting in construction in progress.
- Depreciation expense is overstated, because it starts too soon
  > This is the reverse. The equipment is in use, and no depreciation has been recorded.

An asset's cost can be recorded correctly and its carrying amount still be wrong. Construction in progress holds the cost of assets that are not ready for use, so nothing in it is depreciated. When an asset goes into use and nobody tells accounting, depreciation starts late, and property is too high, a matter of accuracy, valuation, and allocation. The controls are a notice to accounting of the day each asset is placed in service and a monthly review of what is still in construction in progress.

```drawing
id: FIG-AUD-01516
# Depreciation waits until accounting hears about it
text: A timeline. In use: It should start here. Accounting hears: It starts here. A period: No depreciation: property too high. A period: Depreciated.
timeline 0..10 pad=0
- 1 w=330 In use ;; It should start here
- 6.5 w=380 Accounting hears ;; It starts here
- span gray 1..6.5 __=yellow No depreciation: property too high__
- span green 6.5..10 Depreciated
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01992">

At year-end, Bear Co.'s internal auditor finds two errors. A machine that cost \$48,000, with accumulated depreciation of \$39,000, was scrapped for nothing and is still recorded. A new machine that cost \$7,000, delivered on the last day of the year, was charged to repairs expense. What is the net misstatement of property?

- [o] \$2,000 overstated
  > The scrapped machine's carrying amount, \$48,000 - \$39,000 = \$9,000, should come off, and the new machine's \$7,000 should go on. The net is \$2,000 too high.
- \$7,000 understated
  > This is the effect of the new machine alone. The scrapped machine is still recorded, which works the other way.
- \$9,000 overstated
  > This is the effect of the scrapped machine alone. The new machine is missing from property, which offsets part of it.
- \$41,000 overstated
  > This takes the \$7,000 from the scrapped machine's full cost. Its accumulated depreciation of \$39,000 comes off the books with it, so only \$9,000 is overstated.

A physical check of property works in both directions. Going from the register to the floor finds the scrapped machine, which is recorded and gone, an existence problem. Going from the floor to the register finds the new machine, which is there and not recorded as property, a completeness problem. The first overstates property by its carrying amount of \$9,000, and the second understates it by \$7,000, so the net is \$2,000 too high. A register that agrees with the general ledger would show neither error, because the two records share both.

```drawing
id: FIG-AUD-01517
# One error found in each direction, and they partly offset
text: A table. Found by going from, Scrapped machine: Register to floor; New machine: Floor to register. On the floor, Scrapped machine: No; New machine: Yes. On the register, Scrapped machine: Yes, at $9,000; New machine: No. Property, Scrapped machine: $9,000 too high; New machine: $7,000 too low. Net: $2,000 too high.
table | Scrapped machine | New machine
- Found by going from | Register to floor | Floor to register
- On the floor | No | Yes
- On the register | Yes, at $9,000 | No
- (total) Property | $9,000 too high | $7,000 too low
small Net: $2,000 too high.
[phone]
table | Scrapped | New
- Found from | Register to floor | Floor to register
- On the floor | No | Yes
- Recorded | $9,000 | No
- (total) Property | $9,000 too high | $7,000 too low
small Net: $2,000 too high.
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **Kinds of controls** | Authorization, verification, reconciliation, physical and logical controls, and segregation of duties; each is preventive or detective, and automated or manual |
| **Automated controls** | Rely on general IT controls; a control that uses a report needs a complete and accurate report |
| **Cash receipts** | Keep the checks and the records in different hands; compare a list made at the first point of receipt with the deposit |
| **The three totals** | The one of the list, the deposit, and the postings that is short says where to look; statements to customers find what all three miss |
| **Cash over a counter** | Compare the cash with a count of what should have come in, made by someone who does not hold it |
| **Payroll** | Payroll works out the pay; hiring, rates, and hours are approved elsewhere |
| **Inventory and production** | Every move leaves a record; custody and records stay apart |
| **Standard costs** | One wrong standard reaches every unit; keep the file away from buyers and production, and look into variances |
| **Property and equipment** | Approve additions and disposals, and compare the register with the assets |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00417">

In Honey Entertainment's cash receipts process, which combination of duties for a single employee creates the greatest risk that a customer's payment is stolen and concealed?

- Depositing checks and preparing the bank deposit slip
  > Preparing the deposit slip is part of making the deposit, so both duties are custody. The remittance list and the bank's record still check them.
- Opening the mail, listing each check, and endorsing it for deposit only
  > Listing and endorsing checks on arrival is itself a control. The mail opener has no access to the records, so a stolen check would surface when the customer's account showed it unpaid.
- [o] Depositing checks and posting payments to customer accounts
  > Custody of receipts combined with recordkeeping lets one person take a payment and hide the theft in the customer accounts, for example by lapping.
- Reviewing the aging and following up on past-due accounts
  > Reviewing the aging and pursuing past-due accounts is a credit function with no custody of cash.

This question combines the cash receipts process with segregation of duties. Separating authorization, recordkeeping, and custody keeps any one person from both taking an asset and hiding it. In cash receipts, the critical split is between handling customers' payments and posting them to customer accounts: an employee who does both can divert a check and conceal it by lapping or by recording a false credit.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01993">

A customer's \$3,000 check reached Sloth Security on December 29, Year 1, for an invoice dated in November. It sat in a drawer until January 4, Year 2, when it was deposited and posted. How does this affect Sloth's December 31, Year 1, balance sheet?

- [o] Cash is understated, and receivables are overstated
  > The check was in hand at year-end, so it was cash, and the customer no longer owed the \$3,000. The records show neither until January.
- Cash is understated, and receivables are correct
  > The payment settles the customer's invoice as well as adding to cash. Until it is posted, the customer still shows as owing \$3,000.
- Cash is correct, and receivables are overstated
  > This counts a check as cash only once the bank has it. A customer's check in hand at year-end is part of cash, so cash is too low by the same \$3,000.
- Neither is misstated, because the check was deposited in January
  > The date that counts is when Sloth received the check, not when it went to the bank or was posted.

A receipt recorded in the wrong period is a cutoff error. Sloth had the check on December 29, so its December 31 balance sheet should show \$3,000 more cash and \$3,000 less in receivables. Total assets are the same either way, which is why nothing looks wrong in total. The control is to deposit and post receipts every day, so that no check waits in a drawer over the end of a period.

```drawing
id: FIG-AUD-01518
# Year-end came while the check was in the drawer
text: A timeline around year-end. The $3,000 check arrives on December 29, Year 1, and is deposited and posted on January 4, Year 2. At year-end it is in a drawer and not in the records.
timeline -4..6 pad=0
- year gray -4..0 Year 1
- year gray 0..6 Year 2
- -2 w=340 December 29 ;; The check arrives
- 4 w=340 January 4 ;; Deposited, posted
- span green -2..4 $3,000 in a drawer
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01994">

Each quarter, an analyst at Bear Co. compares the payroll register with a system report of active employees. Because of an error in the report's logic, employees who have left stay on it. Which of the following is the effect on the comparison?

- None, because the analyst performs the comparison by hand
  > The comparison is manual, but it works from a system report, so it is only as good as that report.
- It will flag every former employee who is still being paid
  > This is what the comparison would do with a correct report. With the error, a former employee is on both lists, so nothing looks different.
- [o] It will miss pay that continues after an employee leaves
  > A former employee who is still paid is on the register and on the faulty report too. The two agree, and the pay goes on.
- It will miss pay to a person whom Bear never hired
  > That name would be on the register and not on the report, so the analyst would still see it. The error keeps old names on the report and adds no new ones.

This question combines payroll controls with controls that depend on IT. Comparing the payroll register with a list of active employees is a detective control over pay to people who do not work for the company. It depends on a report that a system produces, so it works only if the report is complete and accurate. Before relying on the comparison, the auditor needs evidence about the report, for example by testing its logic and comparing a few terminations in human resources' files with it.

```drawing
id: FIG-AUD-01519
# A name on both lists raises no question
text: A table. Still works there, Register: Paid; Active list: On it; The analyst sees: A match. Left, still paid, Register: Paid; Active list: On it, by error; The analyst sees: A match. Never hired, Register: Paid; Active list: Not on it; The analyst sees: A difference.
table Employee | Register | Active list | The analyst sees
- Still works there | Paid | On it | A match
- Left, still paid | Paid | __=yellow On it, by error__ | A match
- Never hired | Paid | Not on it | A difference
[phone]
table Employee | On the list? | Result
- Works there | Yes | A match
- Left, still paid | __=yellow Yes, by error__ | A match
- Never hired | No | A difference
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00418">

Which of the following controls in Cub Entertainment's payroll process is detective and addresses payments to people who do not work for Cub?

- Only human resources can add employees to the payroll master file
  > Restricting additions to the master file stops a fictitious employee from being set up, so it is preventive.
- Supervisors approve each employee's hours before payroll runs
  > Approving hours before pay is calculated is preventive, and it addresses the hours paid more than whether the person is an employee.
- The system rejects any week's hours above 80 for one employee
  > A limit check stops an unreasonable entry before it is processed, so it is a preventive control over accuracy.
- [o] Managers review each pay run's register for their own staff
  > The review takes place after the pay run, so it is detective, and a manager would notice a name on the register that does not belong to her department.

This question combines payroll controls with the difference between preventive and detective controls. Preventive controls stop an error before it is recorded, as HR's exclusive control of the master file, supervisors' approval of hours, and limit checks do. Detective controls find errors afterward, in time to correct them. A manager's review of the register for her own staff after each pay run is detective and catches both fictitious and terminated employees.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00419">

At Kodiak Corp.'s plant, completed units move to the finished goods warehouse on prenumbered move tickets, and each week accounting accounts for the numerical sequence of the tickets and investigates any missing number. Which of the following assertions about finished goods inventory does this control most directly address?

- Existence
  > Existence is about whether recorded goods are really there, which a comparison of the records with a physical count addresses. Accounting for the sequence looks for transfers that were never recorded.
- [o] Completeness
  > A missing ticket number means a transfer may never have been recorded. Investigating every gap makes sure all completed units reach the finished goods records.
- Accuracy, valuation, and allocation
  > The sequence check does not test the quantities or costs on each ticket. Standard costs and variance reviews address those.
- Rights and obligations
  > Whether Kodiak owns the goods is not in question. The control is about whether each transfer is recorded.

This question combines the inventory and production process with what-could-go-wrong analysis. Prenumbered documents are a completeness control: when someone independent accounts for the full sequence and investigates gaps, every movement the documents represent reaches the records. Existence is addressed in the other direction, by comparing the records with the goods on hand.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01995">

At Koala Co., goods sometimes leave the loading dock for customers with no shipping document, and no invoice is ever prepared for them. Which of the following describes the effect on finished goods inventory and revenue, respectively?

- Overstated; overstated
  > Inventory is overstated, but no revenue was recorded for goods that nobody billed, so these goods cannot make revenue too high.
- [o] Overstated; understated
  > The records still hold goods that are gone, and a sale that took place was never billed.
- Overstated; not affected
  > Inventory is overstated, but a sale took place when the goods went to the customer. Without an invoice, it was never recorded, so revenue is too low.
- Not affected; understated
  > Revenue is understated, but inventory is wrong too. Nothing took the goods out of the records, so they show more than the warehouse holds.

One missing document causes two misstatements. The perpetual records are reduced, and the invoice is prepared, from the shipping document. Without it, finished goods still include items that have left, an existence problem, and the sale goes unrecorded, a completeness problem for revenue. The control is that nothing leaves the dock without a prenumbered shipping document, and that each one is matched with an invoice.

```drawing
id: FIG-AUD-01520
# One missing paper, two misstatements
text: No shipping document: The goods stay on the records: Inventory overstated; No invoice is prepared: Revenue understated.
tree
- No shipping document
  - The goods stay on the records ;; Inventory overstated
  - No invoice is prepared ;; Revenue understated
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01996">

Each of four employees at Panda Industries has the two duties described below. Which of them could most easily take an asset and hide the loss in the records?

- A cashier who prepares the deposit slip and takes the deposit to the bank
  > Both duties are custody of cash. The remittance list and the postings are made by others, so a missing check would show.
- A treasurer who signs checks to vendors and releases the approved payroll
  > Both duties are paying out what others have approved. The treasurer prepares neither the records nor the bank reconciliation.
- [o] An office manager who keeps the spare laptops and updates the asset register
  > This combines custody with recordkeeping. A manager who took a laptop could remove it from the register, and a check of the register against the shelf would find nothing missing.
- A storekeeper who receives materials and issues them against approved requisitions
  > Both duties are custody of materials. The perpetual records are kept by someone else, so a shortage would show up in a count.

This question combines the controls over cash, payroll, inventory, and property. In every process, the duties to keep apart are the same: approving a transaction, recording it, and holding the asset. Two duties of the same kind, such as preparing a deposit and taking it to the bank, add little risk. The danger is one person who holds an asset and also keeps the record of it, because that person can make the record agree with whatever is left.

</MultipleChoice>
