---
uid: aud-controls-in-business-processes
description: "Controls in business processes: automated and manual, the risk and control matrix, and a full case. Free AUD chapter with practice questions."
---

# Controls in Business Processes

Once the auditor has traced a significant process and listed what could go wrong at each step, the next question is what stops it. [Business Processes and Walkthroughs](./business-processes-and-walkthroughs.md) covers the first half of that work: identifying the significant processes and data flows, documenting them, walking a transaction through, and asking what could go wrong (WCGW) at each step. This page covers the second half: finding the transaction-level controls that address each WCGW, organizing risks and controls in a risk and control matrix, and deciding whether each control is effectively designed and placed in operation.

The 2027 AUD blueprint tests this in Area II, Group C, Topic 3, "Business processes and the design of internal controls, including the IT environment":

- **Application:** "Perform tests of the design and implementation of relevant automated and manual transaction-level internal controls (e.g., authorizations and approvals, reconciliations, verifications, physical or logical controls, segregation of duties)."
- **Analysis:** "Identify and document the relevant automated and manual controls within the flow of an entity's transactions for a significant business process and consider the effect of these controls on the completeness, accuracy and reliability of an entity's data."
- **Evaluation:** "Conclude whether relevant automated and manual transaction-level internal controls are effectively designed and placed in operation."

The last task is at the Evaluation level, the highest on the AUD blueprint. Expect a simulation that hands you a process narrative and walkthrough notes and asks you to decide, control by control, whether each one is effectively designed and placed in operation, and why.

The page picks up Grizzly Inc.'s purchasing process where the other page left it. A buyer issues a purchase order only for an approved requisition, the dock counts the goods it receives, and an invoice reaches the payables subledger only after a three-way match of the purchase order, the receiving record, and the vendor's invoice; an AP clerk investigates any exception. The WCGWs found there, listed in [What Could Go Wrong](./business-processes-and-walkthroughs.md#what-could-go-wrong), are that goods are bought without authorization or received but never recorded; that an invoice is paid for goods not received, at the wrong price, or twice; that a purchase is coded to the wrong account or period; and that goods received but not yet invoiced are not accrued at month-end.

From there, the page describes automated and manual controls and the controls typical of cash receipts, payroll, inventory, and property; builds a risk and control matrix and chooses the controls to test; separates design and implementation from operating effectiveness; and shows how to reach, document, and act on a conclusion. It ends with a full case on Bear Co.'s order-to-cash process that applies both pages: it starts from the client's process narrative and the notes of a walkthrough and finishes with a risk and control matrix and a conclusion on each control. A summary and practice questions follow. The control activities themselves are described in [COSO Framework](./coso-framework.md#control-activities), IT general controls in [Information Technology Controls](./information-technology-controls.md), and tests of operating effectiveness in [Tests of Controls](../audit-evidence-and-procedures/tests-of-controls.md).

---

## Automated and Manual Controls in the Flow {/* #automated-and-manual-controls-in-the-flow */}

With the WCGWs listed, the auditor looks for the control that addresses each one. The blueprint names five kinds of transaction-level controls, the same ones described in [COSO Framework](./coso-framework.md#control-activities):

| Control type | Example in Grizzly's purchasing | Usually |
|---|---|---|
| **Authorization and approval** | The ERP issues no purchase order until the budget holder approves the requisition | Preventive |
| **Verification** | The three-way match; edit checks that reject unknown vendors and duplicate invoice numbers | Preventive |
| **Reconciliation** | Monthly reconciliation of the payables subledger to the general ledger and of vendor statements to the subledger | Detective |
| **Physical or logical** | A locked receiving area; ERP roles that let only the vendor master team add vendors | Preventive |
| **Segregation of duties** | Buyers cannot receive goods or add vendors; AP clerks cannot release payments | Preventive |

**Preventive** controls stop an error before it is recorded; **detective** controls find it afterward, in time to correct it. A sound process has both.

An **automated control**, such as the three-way match, works the same way every time, so seeing it work once shows how it works, provided nobody can change its program or configuration or get around it. That proviso is the job of the general IT controls over access and program changes, so an automated control is never more reliable than the ITGCs behind it ([Information Technology Controls](./information-technology-controls.md#general-it-controls-and-application-controls)). Settings matter too: a match that accepts price differences of up to 10% is far less precise than one set at 2%.

A **manual control**, such as a reconciliation or a review, depends on a person doing it on time, with the competence and authority to act. Many manual controls are **IT-dependent**: the reviewer works from a system report, so the control is only as good as the report. The auditor needs evidence that the report is complete and accurate, for example by testing its logic and parameters and agreeing its totals to the ledger. A manager who carefully reviews an aging report that leaves out a tenth of the customers controls nothing about that tenth.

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

</MultipleChoice>

### Controls in the Cash Receipts Process {/* #controls-in-the-cash-receipts-process */}

Cash is the asset most easily stolen, so the cash receipts process leans hardest on segregation of duties: the people who handle customers' payments should not post them to customer accounts or reconcile the bank account. Many entities take custody out of their own hands with a **lockbox**: customers mail payments to a post office box the bank controls, and the bank deposits them and sends the entity a file of the remittances to apply. Where checks still arrive at the entity, the classic design is:

1. Someone with no access to the accounting records opens the mail, lists each check on a **remittance list** (a prelisting), and restrictively endorses it "for deposit only" at once.
2. The checks go to the cashier, who deposits them intact each day. The remittance advices go to accounts receivable, which posts the customer accounts from them and never handles the checks.
3. Someone independent of both compares the remittance list with the validated deposit slip and with the postings, and someone who neither handles cash nor posts receivables reconciles the bank account.
4. Customer statements are sent by someone outside receivables, and customers' questions about their balances go to that person.

Each step answers a what-could-go-wrong. Listing and endorsing checks on arrival makes a stolen check visible before it is recorded anywhere. Depositing intact each day lets the bank's record serve as a check on the list. Comparing the list with the deposit and the postings exposes [lapping](../auditing-specific-accounts-and-transactions/auditing-cash-and-investments.md#lapping), in which a clerk steals one customer's payment and covers it with the next customer's. Independent statements bring out payments a customer made that never reached its account.

**Example:** At Honey Entertainment, the receptionist opens the mail, lists and endorses each check, and sends the checks to the cashier and the remittance advices to the receivables clerk. Each afternoon the assistant controller compares the list with the bank's deposit record and the day's postings. No one person could take a check and hide it.

```drawing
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

At Kodiak Corp., a mailroom employee lists each customer check received and restrictively endorses it. The checks go to the cashier for deposit, and the list goes to the receivables clerk for posting. Each day, the assistant controller, who handles neither cash nor receivables, compares the list with the validated deposit slip. Which misstatement is this comparison most likely to detect?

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

Polar Inc. has its customers mail their payments to a lockbox at its bank. The bank deposits the checks and sends Polar a daily file of the remittances, which the ERP uses to apply payments to open invoices. Which risk does the lockbox most directly reduce?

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
# Payroll works out the pay, and decides none of it
text: Human resources gives payroll the names and the pay rates, and supervisors give it the approved hours. Payroll works out the pay, and treasury sends it. An accountant outside all of this reconciles the payroll bank account.
slide: aud/6.9/plan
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

Two risks drive most of the design. Pay can go to **people who do not work for the entity**: a fictitious employee added to the file, or a terminated employee never removed, which misstates the occurrence of payroll expense. HR's exclusive control of the master file, prompt processing of terminations, and a periodic comparison of the payroll register with HR's list of active employees address that risk. Pay can also be **wrong in amount**, through unapproved hours or unauthorized rate changes. Supervisors' approval of hours, and review of the master file's change log by someone outside payroll, address that one. A department manager's review of each pay run's register for her own staff catches both after the fact, because she knows who works for her and roughly what each person earns.

In June 2026, Atlanta's city auditor [reported](https://www.atlaudit.org/uploads/3/9/5/8/39584481/26.03_ghost_employees_final_06.04.2026_1__2_.pdf) on its search for ghost employees, people who are paid and do not work there, in a payroll of more than 8,000. It found none. But 13 people in human resources could manage pay in the system, and 8 of those 13 could also create an employee. The auditor said that these rights "could be incompatible." Someone who holds both could add a name and then pay it, so the design can be weak even when nothing has gone wrong yet.

**Example:** Cub Entertainment's HR system sends hires, rate changes, and terminations to payroll electronically, and payroll staff have read-only access to the master file. Each quarter, an HR analyst compares the payroll register with HR's list of active employees and investigates every name that appears on one but not the other.

<MultipleChoice id="MCQ-AUD-00391">

Human resources at Sloth Security recorded an employee's resignation in March, but the notice to the payroll department was lost, and the former employee kept receiving direct deposits through June. Which control would most directly have detected the problem?

- Recalculation of gross pay and withholdings for a sample of employees each period
  > Recalculation checks the arithmetic. A former employee's pay is computed correctly from the rate and hours in the file, so it would pass.
- Approval of pay rate changes by human resources before they take effect
  > Rate approval addresses the amount paid to employees. No rate changed here; the problem is paying someone who is no longer an employee.
- Monthly reconciliation of the payroll bank account to the bank statement
  > The bank paid exactly what payroll sent, so the reconciliation would show no difference.
- [o] Comparison of the payroll register with HR's list of active employees
  > The former employee is on the payroll register but not on HR's list of active employees. Comparing the two finds exactly that kind of difference.

Payroll's main risks are paying people who do not work for the entity and paying the wrong amounts. A terminated employee left on the payroll misstates the occurrence of payroll expense. Prompt processing of terminations prevents it, and a periodic comparison of the payroll register with HR's active employee list, or a manager's review of the register for her own staff, detects it when the notice goes astray.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00392">

Panda Industries' hourly employees record their time in a timekeeping system, and the payroll department calculates pay from the hours recorded and the rates in the employee master file. Which control most directly addresses the risk that employees are paid for hours they did not work?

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

### Controls in the Inventory and Production Process {/* #controls-in-the-inventory-and-production-process */}

For a manufacturer, the inventory process follows goods as they move: received into the storeroom, issued to production, completed as finished goods, and shipped. Each move should leave a record, and each record is only as good as the authority behind the move.

```drawing
# Every move leaves a record
text: Goods pass through five places, and each move has its own record. From the vendor to the storeroom it is a receiving report, from the storeroom to production a materials requisition, from production to finished goods a move ticket, and from finished goods to the customer a shipping document.
svg h=262
<trail y="150" stops="100, 470, 840, 1210, 1580" />
<g><icon name="truck" x="100" y="0" size="72" /><text x="100" y="118" text-anchor="middle" font-weight="500">Vendor</text></g>
<g><icon name="warehouse" x="470" y="0" size="72" /><text x="470" y="118" text-anchor="middle" font-weight="500">Storeroom</text></g>
<g><icon name="factory" x="840" y="0" size="72" /><text x="840" y="118" text-anchor="middle" font-weight="500">Production</text></g>
<g><icon name="package" x="1210" y="0" size="72" /><text x="1210" y="118" text-anchor="middle" font-weight="500">Finished goods</text></g>
<g><icon name="store" x="1580" y="0" size="72" /><text x="1580" y="118" text-anchor="middle" font-weight="500">Customer</text></g>
<text x="285" y="206" text-anchor="middle" class="ax">Receiving</text><text x="285" y="250" text-anchor="middle" class="ax">report</text>
<text x="655" y="206" text-anchor="middle" class="ax">Materials</text><text x="655" y="250" text-anchor="middle" class="ax">requisition</text>
<text x="1025" y="206" text-anchor="middle" class="ax">Move</text><text x="1025" y="250" text-anchor="middle" class="ax">ticket</text>
<text x="1395" y="206" text-anchor="middle" class="ax">Shipping</text><text x="1395" y="250" text-anchor="middle" class="ax">document</text>
[phone]
svg h=846 w=760
<g><icon name="truck" x="156" y="6" size="72" /><text x="230" y="55" font-weight="500">Vendor</text></g>
<path d="M156 92L156 184M164.9 169.5L156 184L147.1 169.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="230" y="151" class="ax">Receiving report</text>
<g><icon name="warehouse" x="156" y="196" size="72" /><text x="230" y="245" font-weight="500">Storeroom</text></g>
<path d="M156 282L156 374M164.9 359.5L156 374L147.1 359.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="230" y="341" class="ax">Materials requisition</text>
<g><icon name="factory" x="156" y="386" size="72" /><text x="230" y="435" font-weight="500">Production</text></g>
<path d="M156 472L156 564M164.9 549.5L156 564L147.1 549.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="230" y="531" class="ax">Move ticket</text>
<g><icon name="package" x="156" y="576" size="72" /><text x="230" y="625" font-weight="500">Finished goods</text></g>
<path d="M156 662L156 754M164.9 739.5L156 754L147.1 739.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="230" y="721" class="ax">Shipping document</text>
<g><icon name="store" x="156" y="766" size="72" /><text x="230" y="815" font-weight="500">Customer</text></g>
```

- **Materials requisitions.** The storeroom releases materials only against an approved, prenumbered requisition tied to a production order, so nothing leaves without being charged to a job.
- **Move tickets and production reports.** Completed units go to the finished goods warehouse on prenumbered move tickets or system scans, the warehouse acknowledges receipt, and accounting accounts for the numerical sequence, so no completed units go unrecorded.
- **Perpetual records and counts.** The perpetual records are kept by people without custody of the goods, and people independent of both compare them with physical counts. Differences are investigated and approved before the records are adjusted.
- **Standard costs.** Production is costed from approved standards, and significant variances are investigated, which can reveal wrong quantities or costs.
- **Physical safeguards.** Storerooms are locked, and only storeroom staff may enter.

**Example:** Grizzly Inc.'s ERP lets the storekeeper issue raw materials only against a supervisor's approved requisition that names an open production order. The storekeeper scans each item as it leaves, and the ERP charges the order automatically, so the materials used and the costs recorded come from the same transaction.

<MultipleChoice id="MCQ-AUD-00393">

At Panda Industries, the storekeeper issues raw materials to the production floor whenever a supervisor phones in a request, and records the day's issues from memory at the end of each shift. Which control would most directly address the risk that materials leave the storeroom without being charged to production?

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

### Controls Over Property and Equipment {/* #controls-over-property-and-equipment */}

Property and equipment transactions are few but large, so the process relies less on automated transaction controls and more on authorization and periodic checks:

- **Capital budget and approval.** Purchases over a threshold need approval against an approved capital budget, with the largest going to the board.
- **Capitalization policy.** A written threshold and criteria decide what is capitalized and what is expensed, and accounting reviews the coding of large repair and maintenance invoices.
- **Fixed asset register.** A subledger lists each asset's cost, location, tag number, useful life, and accumulated depreciation, and is reconciled to the general ledger.
- **Disposals.** Sales and retirements need written authorization, and a notice of each goes to accounting, which removes the asset from the register.
- **Physical verification.** Periodically, someone independent of the people who use the assets compares the register with the assets on hand, in both directions.

The last control catches what the others miss. An asset scrapped or stolen without a disposal notice stays on the register and goes on being depreciated, a problem of **existence**. Tracing from the floor to the register finds assets that were bought but never recorded, often because their cost was expensed, a problem of **completeness**. The reconciliation of the register to the general ledger finds neither, because the register and the ledger still agree with each other.

**Example:** Honey Entertainment tags each asset when it arrives. Each year, internal audit visits two locations, traces register entries to tagged assets and tagged assets back to the register, and sends every difference to accounting to investigate.

<MultipleChoice id="MCQ-AUD-00394">

Sloth Security's fixed asset register lists 2,400 tagged items. Plant staff sometimes scrap worn-out equipment without telling accounting. Which control most directly addresses the risk that the register includes assets that no longer exist?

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

---

## The Risk and Control Matrix {/* #the-risk-and-control-matrix */}

A **risk and control matrix (RCM)** pulls the work together. Each row links a WCGW and its assertion to the control that addresses it, and describes the control well enough to evaluate and test: who performs it, how often, whether it is automated or manual and preventive or detective, and what evidence it leaves. For Grizzly, one row would read: "Invoice paid for goods not received or at the wrong price; occurrence and accuracy; the ERP blocks payment until the PO, receiving report, and invoice agree within 2%; automated, preventive, every invoice; evidence in the system settings and block log." The conclusions on design and implementation, and later any tests of operating effectiveness, are recorded against each row. The Bear Co. case below shows a full matrix.

Two habits make a matrix useful. Every relevant assertion should have at least one control mapped to it, or a note that none exists, which is itself a finding. And each control should be described as it actually operates, not as the policy manual says. Finding the difference is what the walkthrough is for.

<MultipleChoice id="MCQ-AUD-00395">

While completing the risk and control matrix for Kodiak Corp.'s payroll process, the auditor finds that no control addresses the risk that wages earned but unpaid at month-end are not accrued. Accrued payroll is a significant account, and completeness is a relevant assertion. What should the auditor do?

- Omit the row, because the matrix lists only the controls that exist
  > Every relevant assertion should have a control mapped to it or a note that none exists. Leaving the row out would hide the gap.
- Map the monthly payroll bank reconciliation to the assertion instead
  > A bank reconciliation shows whether payments were recorded correctly, not whether unpaid wages were accrued. Mapping a control that does not address the risk misstates the design.
- [o] Note that no control addresses it and evaluate the gap as a deficiency
  > A missing necessary control is itself a finding: a deficiency in design. Control risk for the assertion stays at the maximum, and the auditor plans substantive procedures for it.
- Assess control risk below the maximum, since other payroll controls work well
  > Controls over other risks do not address the completeness of the accrual. With no control over it, control risk for that assertion is at the maximum.

A risk and control matrix links each what-could-go-wrong and its assertion to the control that addresses it. Every relevant assertion should have at least one control mapped to it, or a note that none exists, and a missing necessary control is a deficiency in design. The auditor evaluates its severity, keeps control risk for the assertion at the maximum, and designs substantive procedures, such as recalculating the accrual from the first payroll after month-end.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00396">

Kodiak Corp.'s policy manual says the controller approves every manual journal entry before it posts. In the walkthrough, the auditor learns that the ERP routes only entries over \$50,000 to the controller; smaller entries post without anyone's review. How should the auditor describe this control in the risk and control matrix?

- [o] As it actually operates, for entries over \$50,000, and evaluate the gap
  > Each control should be described as it actually operates, not as the policy manual says. The entries of \$50,000 or less that no one reviews are a gap to evaluate as a possible deficiency.
- As the policy manual states it, with the walkthrough findings in a separate memo
  > Describing the control as written would overstate its reach in the matrix, the document that the conclusions and tests are recorded against. Finding the difference between policy and practice is what the walkthrough is for.
- As covering all entries, since every large entry is approved by the controller
  > Smaller entries can add up to a material amount, and override often uses entries kept under a review threshold. The matrix must show what the control does not reach.
- Leave it out of the matrix until Kodiak brings practice in line with its policy
  > A control that exists, even with a narrower reach than documented, belongs in the matrix with an accurate description. Leaving it out would hide both the control and the gap.

A risk and control matrix links each what-could-go-wrong and its assertion to the control that addresses it, described well enough to evaluate and test: who performs it, how often, whether it is automated or manual and preventive or detective, and what evidence it leaves. Each control should be described as it actually operates. Kodiak's approval covers only entries over \$50,000, so the matrix should say so, and the auditor evaluates whether the unreviewed entries leave a risk unaddressed.

</MultipleChoice>

### Choosing the Controls to Test {/* #choosing-the-controls-to-test */}

A matrix often shows more than one control for a risk, and one control can appear on several rows. When the auditor tests controls, it does not test everything on the matrix. AS 2201 states the rule for an integrated audit: the auditor tests the controls that are **important to its conclusion** about whether the entity's controls sufficiently address the assessed risk of misstatement for each relevant assertion. It is not necessary to test every control related to a relevant assertion, or to test **redundant** controls, unless redundancy is itself a control objective. Auditors often call the controls they select **key controls**.

Three habits guide the choice. Prefer a control that addresses the risk directly and precisely over one that touches it only broadly, such as a review of totals against budget. Prefer a control that covers several assertions or locations at once, which makes the testing more efficient. And weigh the evidence each would need: an automated control backed by effective general IT controls may need only one test, while a manual control needs a sample across the period. In a financial statement audit the logic is the same, applied to the controls the auditor plans to rely on.

**Example:** Grizzly's matrix shows two controls over invoices paid for goods not received: the automated three-way match and a monthly review of purchases by department against budget. The match addresses each invoice directly and precisely; the budget review would catch only large, sustained overbilling. The auditor selects the match as the key control, tests it and the general IT controls behind it, and does not test the budget review.

<MultipleChoice id="MCQ-AUD-00397">

In its integrated audit of Polar Inc., an issuer, the auditor's risk and control matrix shows three controls over the occurrence of purchases: an automated three-way match on every invoice, the AP supervisor's weekly review of payments over \$100,000, and a monthly comparison of purchases by department with budget. The auditor concludes that the match, supported by effective general IT controls, sufficiently addresses the risk by itself. Under PCAOB auditing standards, which controls must the auditor test for this assertion?

- All three, because each is mapped to the assertion in the matrix
  > AS 2201 does not require testing every control related to an assertion. Controls that are redundant to the one the conclusion rests on need not be tested.
- [o] The match, because it is the control important to the conclusion
  > The auditor tests the controls important to its conclusion that the risk is sufficiently addressed. Here the conclusion rests on the match, so the match, along with the general IT controls that support it, is what the auditor tests.
- The two manual controls, because an automated control needs no testing
  > An automated control still needs testing, though often less of it when general IT controls are effective. Its being automated is a reason to choose it, not to skip it.
- The budget comparison, because it covers every department's purchases
  > Breadth is not precision. A comparison of totals with budget would catch only large patterns, so it is a weak basis for concluding on each invoice.

AS 2201 directs the auditor to test the controls that are important to its conclusion about whether the entity's controls sufficiently address the assessed risk of misstatement for each relevant assertion. It is neither necessary to test all controls related to an assertion nor to test redundant controls, unless redundancy is itself a control objective. A precise automated control with effective general IT controls behind it is often the most efficient key control to test.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00398">

Honey Entertainment's auditor plans to rely on controls to reduce substantive testing of the accuracy of sales prices. The risk and control matrix maps four controls to that assertion. Which should the auditor select as the key control to test?

- [o] The ERP's pricing of every order from the approved price master
  > The automated pricing control addresses the accuracy of every price directly and precisely, and with effective general IT controls it may need only one test.
- The CFO's quarterly review of gross margin by product line
  > A margin review is broad and indirect. Many pricing errors would be too small, or too scattered, to move the margin enough to be noticed.
- The controller's monthly review of total sales against budget
  > A comparison of totals with budget is the least precise of the four. It would not find individual pricing errors.
- The monthly reconciliation of the receivables subledger to the ledger
  > A wrong price flows into both the subledger and the ledger, so the reconciliation does not address price accuracy at all.

When several controls are mapped to the same assertion, the auditor selects the ones that matter to its conclusion, preferring controls that address the risk directly and precisely and that are efficient to test. The automated pricing control acts on every order at the exact price; the reviews of margin and budget operate on totals and would miss most errors; and the reconciliation does not address price accuracy at all.

</MultipleChoice>

---

## Design and Implementation Versus Operating Effectiveness {/* #design-and-implementation-versus-operating-effectiveness */}

| | Design and implementation | Operating effectiveness |
|---|---|---|
| **Question** | Could the control, as designed, prevent or detect a material misstatement, and is it in use? | Did it operate as designed, consistently, by a competent person, throughout the period of reliance? |
| **When required** | Every audit, for the identified controls | When relying on the control, when substantive procedures alone are not enough, and in an integrated audit |
| **Procedures** | Inquiry plus observation, inspection, or reperformance, usually in a walkthrough | The same procedures, applied across the period |
| **Extent** | One transaction, or one occurrence of a periodic control | A sample of occurrences sized to the control's frequency and the reliance planned; one test for an automated control with effective ITGCs |
| **Timing** | During risk assessment, often at an interim date | Throughout the period of reliance, rolled forward from any interim date |
| **What it supports** | The risk assessment and the design of further procedures; control risk stays at the maximum | Control risk below the maximum and less substantive work; the opinion on internal control in an integrated audit |

Design and implementation come first. As AU-C 315 puts it, there is little point in assessing the implementation of a control that is not designed effectively, and no benefit in testing a control that is not designed or implemented effectively.

```drawing
# Ask about the design first
text: Two questions in order. Would the control work if everybody followed it? If not, it is a design deficiency. Is somebody really using it? If not, it is not implemented. A yes to both means that it is effectively designed and implemented, and only then can a test of its operation help.
slide: aud/6.7/first
fork
- Would it work, if everybody followed it? | No > Design deficiency
- Is somebody really using it? | No > Not implemented
- (end) Effectively designed and implemented
```

<MultipleChoice id="MCQ-AUD-00399">

In September, the auditor of Panda Industries, a nonissuer, observes the controller review one month's bank reconciliation and concludes that the review is effectively designed and implemented. The auditor performs no other procedures on the review. How may the auditor use this conclusion?

- To assess control risk for cash below the maximum for the year
  > Assessing control risk below the maximum requires evidence that the control operated effectively throughout the period of reliance, which takes a test of controls across the period.
- To reduce the substantive procedures on cash at year-end
  > Reducing substantive work depends on relying on the control, which requires a test of its operating effectiveness, not only of its design and implementation.
- To support the operating effectiveness of the review through December
  > A manual control observed once in September says nothing about the other months. Rolling forward requires tests of the later period.
- [o] To inform the risk assessment, with control risk at the maximum
  > Design and implementation support the risk assessment and the design of further procedures. Without tests of operating effectiveness, control risk stays at the maximum.

Design and implementation answer whether a control could prevent or detect a material misstatement and whether it is in use. They support the risk assessment and the design of further procedures, but not reliance: control risk stays at the maximum until the auditor tests operating effectiveness across the period of reliance. For a manual control such as a monthly review, that means testing a sample of months.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00400">

Cub Entertainment sells tickets online. Millions of low-value sales each year are initiated, recorded, and processed entirely by its IT systems, with no paper documents. Cub's auditor concludes that substantive procedures alone cannot provide sufficient appropriate evidence about the occurrence and completeness of these sales. What should the auditor do?

- Evaluate the design and implementation of the controls, with control risk at the maximum
  > Design and implementation support the risk assessment, but not reliance. When substantive procedures alone are not enough, the auditor needs evidence that the controls operated effectively.
- Increase the sample sizes for tests of details until the evidence is sufficient
  > The problem is not the size of the sample but the nature of the evidence: with no paper trail, larger samples of system records still depend on the system having processed them correctly.
- Modify the opinion, because the evidence cannot be obtained through substantive procedures
  > The auditor can still obtain sufficient appropriate evidence by testing the controls. A scope limitation arises only if no procedures can provide it.
- [o] Test the operating effectiveness of the controls over the processing of sales
  > When substantive procedures alone cannot provide sufficient appropriate evidence, the auditor must test the operating effectiveness of the relevant controls, whether or not it would prefer a substantive approach.

Testing operating effectiveness is required when the auditor plans to rely on controls, when substantive procedures alone cannot provide sufficient appropriate evidence, and in an integrated audit. High-volume sales processed electronically with no paper trail are the usual example of the second case: the evidence of occurrence and completeness exists only in the system, so the auditor tests the controls over that processing, including the general IT controls behind them, throughout the period.

</MultipleChoice>

---

## Concluding on Design and Implementation {/* #concluding-on-design-and-implementation */}

### Is the Control Effectively Designed? {/* #is-the-control-effectively-designed */}

A control is effectively designed if, operated as prescribed by people with the necessary authority and competence, it can prevent, or detect and correct, a material misstatement in the assertion it addresses, alone or with other controls. Work through seven questions:

1. **Risk.** Does it address a specific WCGW and assertion, or does it only sound relevant?
2. **Coverage.** Does it reach every customer, location, transaction type, and system, including unusual transactions?
3. **Precision.** Would it catch a misstatement that matters? A review that investigates only variances over \$500,000 will not reliably find a \$300,000 error.
4. **Timing.** Does it operate early and often enough for errors to be corrected before they reach the statements?
5. **Performer.** Is the control assigned to someone independent of the work it checks? A control performed by someone with incompatible duties is not effectively designed. (Whether the person who actually performs it has the necessary authority and competence is a question of operation, as described below.)
6. **Information.** Is the information it uses complete and accurate? For an automated control, do ITGCs protect its logic and settings?
7. **Follow-up.** Are exceptions investigated and resolved, with evidence that they were?

A "no" to any of these is a **design deficiency**: a necessary control is missing, or an existing control would not meet its objective even if it operated exactly as designed.

<Logos of="macys" />

In 2024, Macy's found that one employee, who no longer works there, had made false accounting entries for almost three years and had hidden about \$151 million of delivery expenses. The company [reported a material weakness](https://www.sec.gov/Archives/edgar/data/794367/000162828024050691/n-20241211.htm) and said that "the design of the controls did not consider the potential for employee circumvention of these controls." With a design like that, everyone else can do their part perfectly and the false entry still gets through.

<MultipleChoice id="MCQ-AUD-00401">

Kodiak Corp.'s ERP blocks payment of any invoice that does not agree with a purchase order and a receiving report. Purchases of services, about 35% of Kodiak's purchases, have no receiving report, so the ERP is set to skip the match for them and pay them as soon as the AP clerk enters them. In the walkthrough, the auditor saw the match block a mismatched inventory invoice. What should the auditor conclude about the match?

- Effectively designed, because it blocked the mismatched invoice in the walkthrough
  > Seeing the match work on an inventory invoice shows that it is implemented for those invoices. It does not show that the design reaches every purchase.
- [o] Not effectively designed, because it misses a significant class of purchases
  > A control must cover every transaction type the risk affects. Even operating perfectly, the match leaves 35% of purchases paid with no check that the services were received or approved.
- Effectively designed, but not implemented for purchases of services
  > The ERP works exactly as configured for services: it skips them. The problem is the configuration, a gap in design, not a failure to use the control.
- Not effectively designed, because automated controls need a manual review
  > Automated controls can be effectively designed on their own. The weakness here is what the control leaves out.

A control is effectively designed only if, operated as prescribed, it can prevent or detect a material misstatement in the assertion it addresses. One test of design is coverage: does the control reach every transaction type, location, and system the risk affects? A match that skips services leaves the occurrence and accuracy of a third of purchases unaddressed, so it is a design deficiency even though it works on the invoices it checks. The auditor would look for another control over service purchases, such as approval of each service invoice by the manager who ordered the service.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00402">

Sloth Security's ERP pays a vendor invoice without further review if the invoice price is within 15% of the purchase order price. Invoices outside that range go to a buyer who is independent of accounts payable, and she investigates and resolves each one within two days. Sloth buys about \$40 million of goods a year, and materiality is \$300,000. On which design question is the match most clearly deficient?

- Coverage
  > The match applies to every vendor invoice, so it reaches all purchases. Its weakness is what it lets through, not what it skips.
- Follow-up
  > Exceptions go to an independent buyer who investigates and resolves each one promptly, so follow-up is sound.
- [o] Precision
  > A 15% tolerance could let overbilling of up to \$6 million a year (15% of \$40 million) through without review, many times materiality. A control must be precise enough to catch a misstatement that matters.
- Timing
  > The match runs before each invoice is paid, and exceptions are cleared within two days, early enough for errors to be corrected.

A control is effectively designed if, operated as prescribed, it can prevent, or detect and correct, a material misstatement. One of the design questions is precision: would the control catch a misstatement that matters? Sloth's match covers every invoice, runs before payment, and has sound follow-up, but its 15% tolerance could let price differences of up to 15% of \$40 million, or \$6 million, pass without review, against materiality of \$300,000. A much tighter tolerance would make the match far more precise.

</MultipleChoice>

### Has It Been Placed in Operation? {/* #has-it-been-placed-in-operation */}

A control is implemented, or placed in operation, if it exists and the entity is using it. The auditor corroborates inquiry with at least one other procedure applied to a current transaction: inspecting the evidence of performance, observing the control, or reperforming it. Watch for the gap between paper and practice. A policy manual or job description shows that a control was designed, not that anyone performs it. Even signatures can mislead, because a reviewer who initials a reconciliation without reading it leaves the same mark as one who reads every line; probing questions about how the work is done expose the difference.

<Logos of="unitedhealth-group" />

A case about security rather than financial reporting shows how far apart the two can be. In February 2024, criminals used a stolen login to get into a remote access system at Change Healthcare, which handles medical claims, and nine days later they locked its systems with ransomware. Its parent, UnitedHealth, told the Senate that year that its [policy called for](https://www.finance.senate.gov/imo/media/doc/responses_for_questions_for_the_record_to_andrew_witty.pdf) multi-factor authentication, a second step at sign-in, but that "[the portal did not have](https://www.finance.senate.gov/imo/media/doc/0501_witty_testimony.pdf) multi-factor authentication." Reading the policy would not have shown that. Watching someone sign in would have.

<MultipleChoice id="MCQ-AUD-00403">

Polar Inc., a nonissuer, requires its controller to approve every manual journal entry over \$25,000 in the ERP system before it posts. Polar's policy manual describes the control, and the controller says she reviews the support for each entry before approving it. Which additional procedure would best allow Polar's auditor to conclude that the control has been implemented?

- Asking the assistant controller whether the controller approves the entries
  > This is more inquiry. Asking a second person does not corroborate the first, and inquiry alone never establishes that a control is implemented.
- Obtaining management's written representation that the controller approved every entry
  > A written representation is a form of inquiry, not corroborating evidence. Representations complement other evidence; they never substitute for it.
- [o] Inspecting a recent entry over \$25,000 for the controller's approval before posting
  > Inspecting evidence of performance on a current transaction corroborates the inquiry and shows that the control exists and is being used, which is what implementation means.
- Rereading the policy manual to confirm that the \$25,000 threshold is appropriate
  > The manual shows how the control was designed, not that anyone performs it. Judging the threshold is part of evaluating design, not implementation.

AU-C 315 requires the auditor to determine whether each identified control has been implemented by performing procedures in addition to inquiry. One current transaction is usually enough: inspecting evidence that the control was performed, observing it, or reperforming it, as in a walkthrough. That shows the control is in place; it does not show that it operated effectively all year, which takes a test of controls across the period.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00404">

At Panda Industries, a dock supervisor compares each outgoing load with its bill of lading before the truck is allowed to leave. The comparison leaves no signature or other record. Which procedure would best allow Panda's auditor to determine that the control has been implemented?

- Asking the dock supervisor to describe how she compares each load
  > This is inquiry alone, which never establishes that a control is implemented.
- [o] Observing the supervisor compare a current load with its bill of lading
  > When a control leaves no documentary evidence, the auditor corroborates inquiry by observing the control performed on a current transaction. That shows the control exists and is being used.
- Inspecting a sample of bills of lading for the supervisor's initials
  > The comparison leaves no initials or other record, so there is nothing to inspect, and unmarked bills of lading would show nothing either way.
- Reading the job description that assigns the comparison to the supervisor
  > A job description shows that the control was designed, not that anyone performs it.

A control is implemented, or placed in operation, if it exists and the entity is using it. The auditor corroborates inquiry with at least one other procedure applied to a current transaction: inspecting evidence of performance, observing the control, or reperforming it. A control that leaves no record cannot be inspected, so observation is the natural procedure. One observation shows implementation, not that the comparison happened for every load all year; that would take a test of operating effectiveness.

</MultipleChoice>

### Documenting the Conclusion {/* #documenting-the-conclusion */}

AU-C 315 requires the auditor to document its evaluation of design and its determination of implementation for each identified control. A good conclusion names the control and the risk and assertion it addresses, states the procedures and documents examined, gives the result and the conclusion on design and on implementation, and says what it means for the audit plan. For control C4 in the Bear Co. case below:

> C4. The ERP creates each invoice from a confirmed shipment, at shipped quantities and sales-order prices, dated with the ship date (occurrence, accuracy, cutoff). We inspected the invoicing configuration and agreed invoice INV-301562 to shipment SH-90417 and sales order SO-48213. Effectively designed and implemented. Automated; if the ERP general IT controls are tested and effective, this procedure also supports operating effectiveness for the year.

<MultipleChoice id="MCQ-AUD-00405">

A senior's workpaper on one of Polar Inc.'s controls reads in full: "Bank reconciliation not prepared or differences not resolved (existence and completeness of cash). The controller reviews and signs the monthly bank reconciliations. Effectively designed and implemented." Which of the following is the workpaper most clearly missing?

- [o] The procedures performed and the items examined
  > Without the procedures and the specific reconciliation examined, an experienced auditor could not tell what was done or what supports the conclusion.
- A conclusion on operating effectiveness throughout the year
  > Design and implementation are separate from operating effectiveness. A conclusion on operation is needed only if the auditor tests the control to rely on it.
- Management's written representation that the control operated
  > A representation is not required for each control and would not support the conclusion. What is missing is the auditor's own evidence.
- The names of all employees with access to the bank accounts
  > Access to the accounts may matter when evaluating segregation of duties, but a list of names is not what the conclusion lacks.

AU-C 315 requires the auditor to document its evaluation of design and its determination of implementation for each identified control, and AU-C 230 requires enough detail for an experienced auditor to understand the procedures, the evidence, and the conclusions. A good conclusion names the control and the risk and assertion it addresses, states the procedures performed and the documents examined (for example, the September reconciliation and the controller's dated signature), and gives the result and its effect on the audit plan.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00406">

Ursa Security is a nonissuer. Its auditor identified 14 controls that address risks of material misstatement at the assertion level: 4 address significant risks, 3 are controls over journal entries, 5 are controls whose operating effectiveness the auditor plans to test, and the other 2 the auditor identified on its own judgment. For how many of these controls must the auditor document its evaluation of design and its determination of implementation?

- 5
  > This limits the documentation to the controls the auditor will rely on. Design and implementation are evaluated, and documented, for every identified control, relied on or not.
- 7
  > This counts only the controls over significant risks and journal entries, which AU-C 315 requires the auditor to identify in every audit. Once a control is identified for any reason, its evaluation is documented.
- 12
  > This leaves out the controls identified on the auditor's judgment. They are identified controls too, so the same requirement applies.
- [o] 14
  > AU-C 315 requires the auditor to document its evaluation of design and its determination of implementation for each identified control.

AU-C 315 requires the auditor to identify controls over significant risks, controls over journal entries, controls whose operating effectiveness it plans to test, and others it judges appropriate, and then to evaluate the design of each and determine whether it has been implemented. The documentation requirement follows the same list: the evaluation and the determination are documented for each identified control, here all 14, in enough detail for an experienced auditor to understand the procedures performed and the conclusions reached.

</MultipleChoice>

### When the Answer Is No {/* #when-the-answer-is-no */}

A design gap is a **deficiency in design**. A **deficiency in operation** is a properly designed control that does not operate as designed, or one performed by someone who lacks the authority or competence to perform it effectively (AU-C 265).

```drawing
# One gate is badly designed, and the other is not used
text: Two gates. The first is locked, and there is a hole in the wall beside it: a deficiency in design, which stays however well people use the gate. The second is a good gate that nobody closes: a deficiency in operation.
slide: aud/6.7/hook/2
cards h=250
- ![gate-gap] Deficiency in design ;; A locked gate, with a hole in the wall beside it
- ![open-gate] Deficiency in operation ;; A good gate, and nobody closes it
```

Either way, the auditor:

1. **Does not rely on or test the control.** Control risk for the affected assertions is at the maximum (see [Risk Assessment Procedures](../audit-planning-and-risk-assessment/risk-assessment-procedures.md#control-risk)).
2. **Looks for other controls** that address the same risk, and evaluates their design and implementation.
3. **Changes the nature, timing, and extent of substantive procedures**: more persuasive procedures, at or near year-end, over larger samples or whole populations, aimed at the points where the process breaks.
4. **Considers fraud**, since a missing segregation of duties or an unreviewed override is an opportunity.
5. **Evaluates severity**, alone and in combination with other deficiencies affecting the same assertions, and communicates significant deficiencies and material weaknesses in writing to those charged with governance ([Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md#evaluating-severity)).

In an integrated audit of an issuer, AS 2201 also requires tests of operating effectiveness for controls over all relevant assertions, and a material weakness that exists at year-end leads to an adverse opinion on internal control over financial reporting. A control that management fixes before year-end can support that opinion if it operates long enough to be tested, but the financial statement audit still has to deal with the months when it was missing ([Reporting on Internal Control](../completing-the-audit-and-reporting/reporting-on-internal-control.md#the-top-down-risk-based-approach)).

<MultipleChoice id="MCQ-AUD-00407">

During walkthroughs at Sloth Security, the auditor makes the following findings. Which finding is a deficiency in design rather than a deficiency in operation?

- The warehouse manager skipped the monthly comparison of counts to records in two months
  > The comparison is properly designed; it was not performed as designed in two months. That is a deficiency in operation.
- [o] The cash receipts clerk also reconciles the bank account, and no one reviews it
  > Even performed perfectly, a reconciliation by the person who records the receipts is not independent: the clerk could hide a diversion of cash in it. The control would not meet its objective as designed.
- The sales manager approves credit memos by initialing them without reading the support
  > Approval of credit memos is a sound design. Signing without reviewing means the control is not operating as designed, a deficiency in operation.
- The ERP's duplicate-invoice check was switched off for a week during a system upgrade
  > The check is properly designed but did not operate for a week. That is a deficiency in operation, and the auditor would look at the invoices processed that week.

A deficiency in design exists when a necessary control is missing or an existing control would not meet its objective even if it operated exactly as designed. A deficiency in operation exists when a properly designed control does not operate as designed, or when the person performing it lacks the authority or competence to do it effectively. Giving a reconciliation to someone with incompatible duties fails the design test, so the clerk's reconciliation is a design deficiency whatever the quality of the work.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00408">

In an integrated audit of Polar Inc., an issuer with a December 31 year-end, the auditor finds that a material weakness in controls over revenue existed from January through July. On August 1, management put a properly designed replacement control in place, and the auditor's tests show that it operated effectively from then through December 31, long enough to support a conclusion. What opinion on internal control over financial reporting should the auditor most likely express?

- An adverse opinion, because the weakness existed for seven months of the year
  > The opinion on internal control speaks as of year-end. A weakness corrected and tested before December 31 does not exist at the date the opinion covers.
- A qualified opinion, limited to the months in which the weakness existed
  > AS 2201 does not provide for a qualified opinion because of a material weakness, and this weakness no longer exists at year-end anyway.
- [o] An unqualified opinion, because the opinion is as of December 31
  > The opinion on internal control over financial reporting is as of the end of the year. A replacement control that operated long enough to be tested supports it, although the financial statement audit must still deal with January through July.
- A disclaimer of opinion, because the controls in effect early in the year cannot be tested
  > The auditor does not need to test controls that were replaced before year-end to give an opinion as of December 31, so there is no scope limitation.

In an integrated audit, a material weakness that exists at year-end leads to an adverse opinion on internal control over financial reporting. Because that opinion is as of December 31, a control that management fixes before year-end can support an unqualified opinion if it operates long enough to be tested. The financial statement audit is a different matter: control risk for revenue stays at the maximum for January through July, and the auditor designs substantive procedures that cover those months.

</MultipleChoice>

---

## Case: Bear Co. Order to Cash {/* #case-bear-co-order-to-cash */}

**Bear Co.**, an outdoor gear manufacturer, is a nonissuer audited by **Honeycomb & Hollow LLP** for the year ending December 31, 2026. It sells to about 600 retailers on credit. Revenue for January through October was \$66,000,000, and overall materiality is \$400,000. Revenue (occurrence, completeness, accuracy, cutoff) and receivables (existence, valuation) are significant, and revenue recognition is a presumed fraud risk ([Fraud Risk](../audit-planning-and-risk-assessment/fraud-risk.md#revenue-recognition-a-presumed-fraud-risk)). Bear Co. uses a packaged ERP system for orders, billing, receivables, and the general ledger, and a separate warehouse management system (WMS) for shipping.

### The Client's Process Narrative {/* #the-clients-process-narrative */}

Bear Co.'s process documentation says, in summary:

1. **Order entry.** Customer service clerks enter customer orders in the ERP at prices from the price master file, which only the pricing manager can change.
2. **Credit.** For customers in the "New" credit class (their first 12 months), the ERP holds any order that would take the balance over the credit limit until the credit manager releases or rejects it. She reviews established customers' limits once a year.
3. **Customer records and credits.** So customers get answers in one call, clerks update customer records, including billing addresses and the credit limits the credit manager sets. Clerks also issue credit memos for returns and disputes; those over \$2,500 need the sales manager's approval in the ERP.
4. **Shipping and billing.** The warehouse records each shipment in the WMS. A nightly interface sends shipments to the ERP, which invoices them at shipped quantities and order prices, dated with the ship date (terms are FOB shipping point), and posts the invoices.
5. **Unbilled shipments.** Each morning the ERP emails the billing supervisor a report of WMS shipments with no matching invoice. The supervisor clears each item and initials the report in a review log.
6. **Cash receipts.** The ERP matches lockbox payments to invoices. (Cash receipts controls have their own matrix.)
7. **Month-end close.** A staff accountant reconciles the receivables subledger to the general ledger, and the controller reviews and signs it. Manual journal entries to revenue need the controller's approval in the ERP. The revenue disaggregation note comes from the ERP's sales-by-product-line report.

```mermaid
flowchart TD
    A[/Customer<br/>purchase order/] --> B[Clerk enters<br/>sales order]
    M[(Price and<br/>customer master)] --> B
    B --> C{"Credit check<br/>(New class only)"}
    C -- Over limit --> D[Credit manager<br/>releases or rejects]
    C -- Passed or<br/>not checked --> E[Warehouse ships;<br/>WMS records it]
    D --> E
    E -- Nightly<br/>interface --> F[ERP creates invoice<br/>from shipment]
    F -.-> R[/Shipments not<br/>invoiced report/]
    F --> G[(AR subledger<br/>and GL)]
    CM[Clerk posts<br/>credit memo] --> G
    G --> H[Cash receipts<br/>matched to invoices]
    H --> K[Month-end close:<br/>reconciliation, entries]
    K --> L(Financial statements<br/>and disclosures)
```

<MultipleChoice id="MCQ-AUD-00409">

Under Ursa Security's sales terms, title and control of goods pass to the customer when the goods leave Ursa's warehouse (FOB shipping point). Ursa's ERP creates each invoice from a confirmed shipment record, dates it with the ship date, and posts invoices to the ledger nightly. Which assertion about revenue does dating each invoice with the ship date most directly address?

- Classification
  > Classification concerns whether a sale is recorded in the proper account. The invoice date decides the period, not the account.
- Completeness
  > Completeness is addressed by controls that make sure every shipment is invoiced, such as a review of a report of shipments with no matching invoice.
- [o] Cutoff
  > Under FOB shipping point terms, control passes at shipment, so a sale belongs in the period in which the goods ship. Dating the invoice with the ship date records it in that period.
- Occurrence
  > Occurrence is addressed by creating invoices only from confirmed shipments, so that every recorded sale happened. The date determines when it is recorded.

Each feature of an automated invoicing control maps to an assertion. Invoicing only confirmed shipments addresses occurrence, billing shipped quantities at sales order prices addresses accuracy, and dating each invoice with the ship date addresses cutoff. Under FOB shipping point terms the sale belongs in the period the goods leave the warehouse, so a shipment on December 31 must be recorded as a December sale, whenever the invoice reaches the ledger.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00410">

At Grizzly Inc., customer service clerks enter sales orders. So that customers get answers in one call, the clerks also update customers' credit limits in the ERP when the credit manager emails an instruction, and no one compares the changes with her instructions. Which incompatible functions does the clerks' role combine?

- Custody of assets and recordkeeping
  > The clerks handle neither cash nor goods. Custody combined with recordkeeping is the classic theft risk, but it is not what this role combines.
- [o] Authorization and recordkeeping
  > A credit limit is authorization data: it decides which orders may be accepted. Clerks who can set limits and also enter orders can, in effect, authorize their own transactions.
- Authorization and custody of assets
  > The clerks do not handle the goods or the cash collected, so custody is not part of their role.
- None, since both duties are recordkeeping
  > Updating a credit limit looks like data entry, but the limit is what authorizes sales on credit. With no comparison to the credit manager's instructions, the clerks effectively hold that authority.

Segregation of duties separates authorization, recordkeeping, and custody of assets. Master data such as credit limits, prices, and vendor bank accounts carries authorization: whoever can change it decides which transactions the system accepts. Grizzly's clerks could raise a limit to push through an order the credit manager would refuse, so the role breaks the separation of authorization and recordkeeping. Restricting limit changes to the credit department, or having someone independent compare the change log with approved instructions, would fix the design.

</MultipleChoice>

### Walkthrough Notes: Sales Order SO-48213 {/* #walkthrough-notes-sales-order-so-48213 */}

On November 12, 2026, a senior on the engagement team walked one October sale through the process with the people who perform each step: an order from **Sun Bear Sporting**, a customer since 2019 in the "Established" credit class.

```drawing
# Sun Bear ordered 200 bags, and was billed for the 190 that shipped
text: Four papers for one order. The order of October 5 is for 120 tents and 200 sleeping bags, $35,000. The shipment of October 8 has 120 tents and 190 bags. The invoice of October 8 bills those for $34,360, and the payment of November 6 is for $34,360.
slide: aud/6.6/cash/3
svg h=310
<g><rect x="4" y="4" width="382" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="32" y="62" font-weight="500">Order</text><text x="32" y="108" class="ax">October 5</text><text x="32" y="176">120 tents</text><rect x="20" y="189" width="350" height="50" rx="4" fill="var(--tint)" /><text x="32" y="226">200 sleeping bags</text><text x="32" y="276" font-weight="500">$35,000</text></g>
<g><rect x="434" y="4" width="382" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="462" y="62" font-weight="500">Shipment</text><text x="462" y="108" class="ax">October 8</text><text x="462" y="176">120 tents</text><rect x="450" y="189" width="350" height="50" rx="4" fill="var(--tint)" /><text x="462" y="226">190 sleeping bags</text></g>
<g><rect x="864" y="4" width="382" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="892" y="62" font-weight="500">Invoice</text><text x="892" y="108" class="ax">October 8</text><text x="892" y="176">120 tents</text><rect x="880" y="189" width="350" height="50" rx="4" fill="var(--tint)" /><text x="892" y="226">190 sleeping bags</text><text x="892" y="276" font-weight="500">$34,360</text></g>
<g><rect x="1294" y="4" width="382" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="1322" y="62" font-weight="500">Payment</text><text x="1322" y="108" class="ax">November 6</text><text x="1322" y="176" font-weight="500">$34,360</text></g>
<path d="M390 154L428 154M413.5 145.1L428 154L413.5 162.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M820 154L858 154M843.5 145.1L858 154L843.5 162.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M1250 154L1288 154M1273.5 145.1L1288 154L1273.5 162.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
[phone]
svg h=636 w=760
<g><rect x="4" y="4" width="364" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="32" y="62" font-weight="500">Order</text><text x="32" y="108" class="ax">October 5</text><text x="32" y="176">120 tents</text><rect x="20" y="189" width="332" height="50" rx="4" fill="var(--tint)" /><text x="32" y="226">200 sleeping bags</text><text x="32" y="276" font-weight="500">$35,000</text></g>
<g><rect x="392" y="4" width="364" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="420" y="62" font-weight="500">Shipment</text><text x="420" y="108" class="ax">October 8</text><text x="420" y="176">120 tents</text><rect x="408" y="189" width="332" height="50" rx="4" fill="var(--tint)" /><text x="420" y="226">190 sleeping bags</text></g>
<g><rect x="4" y="330" width="364" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="32" y="388" font-weight="500">Invoice</text><text x="32" y="434" class="ax">October 8</text><text x="32" y="502">120 tents</text><rect x="20" y="515" width="332" height="50" rx="4" fill="var(--tint)" /><text x="32" y="552">190 sleeping bags</text><text x="32" y="602" font-weight="500">$34,360</text></g>
<g><rect x="392" y="330" width="364" height="300" rx="8" fill="none" stroke="var(--line)" stroke-width="4" /><text x="420" y="388" font-weight="500">Payment</text><text x="420" y="434" class="ax">November 6</text><text x="420" y="502" font-weight="500">$34,360</text></g>
```

1. **Order.** Inspected purchase order SB-7731 (October 5) for 120 tents at \$185 (\$22,200) and 200 sleeping bags at \$64 (\$12,800), a total of \$35,000, and agreed it to sales order SO-48213 (October 6) and the prices to the price master. Asked a clerk to change the price on a new order before saving it; the field was locked. Inspected the ERP roles: only the pricing manager can change the price master.
2. **Credit.** Sun Bear's limit is \$150,000. Its open balance on October 6 was \$128,400, so the order raised its exposure to \$163,400, \$13,400 over the limit, yet the order was not held. Asked the credit manager what stops an established customer from exceeding its limit: nothing in the system, she said; she looks at the aging monthly and resets limits yearly. Inspected the ERP setting: the credit check is active for the "New" class only. Established customers made up \$61,750,000 of the \$66,000,000 of sales (93.6%).
3. **Customer records and credits.** Inspected the ERP role held by all customer service clerks: it allows maintaining customer master records (credit limits, billing addresses, terms) and creating credit memos that post without approval up to \$2,500. The change log shows a clerk raised Sun Bear's limit from \$120,000 to \$150,000 in March, supported by the credit manager's email. No one reviews the change log. Clerks issued 1,140 credit memos totaling \$1,236,000 from January through October; 1,052 of them, totaling \$842,300, were \$2,500 or less and posted without approval.
4. **Shipment and invoice.** Inspected WMS shipment SH-90417 and bill of lading BOL-77105 (October 8): 120 tents and 190 sleeping bags, with 10 bags backordered. Agreed them to invoice INV-301562 (October 8) for \$34,360: 120 × \$185 = \$22,200 plus 190 × \$64 = \$12,160, billed at the shipped quantity and the order prices. The other 10 bags shipped October 20 on invoice INV-301977 for \$640. Inspected the posting:

```journal
Oct 8, 2026
Dr. Accounts Receivable[a] 34,360
Cr. Sales Revenue[r] 34,360
```

5. **Unbilled shipments.** Asked for the October 8 shipments-not-invoiced report with the supervisor's initials. The review log's last entry is August 21, the former billing supervisor's last day. The report still goes each morning to her old email address, which no one reads, and her replacement (who started September 14) did not know it existed. It has gone unreviewed for 59 weekdays (August 24 through November 12). Ran the report as of November 12:

| Days since shipment | Shipments | Amount |
|---|---:|---:|
| 0-30 | 15 | \$63,550 |
| 31-60 | 19 | \$88,100 |
| Over 60 | 12 | \$60,800 |
| **Total** | **46** | **\$212,450** |

6. **Cash.** Inspected the lockbox file: Sun Bear paid \$34,360 on November 6, and the ERP matched it to INV-301562 automatically.
7. **Close and reporting.** Inspected the October receivables reconciliation: no difference; prepared November 4, signed by the controller November 7. Inspected the three October manual entries to revenue; each shows the controller's approval before posting. Traced the revenue account to net sales in the financial statement mapping, and the invoice to the sales-by-product-line report behind the disaggregation note; the report's October total agreed to the general ledger.

<MultipleChoice id="MCQ-AUD-00411">

Polar Inc.'s ERP is designed to invoice each shipment at the quantity shipped and the price on the sales order. In a walkthrough, the auditor traces a sales order for 150 jackets at \$90 and 80 helmets at \$45. The warehouse shipped all 150 jackets and 60 helmets; the other 20 helmets are backordered. The customer's purchase order listed helmets at \$40, an outdated price that Polar's sales order corrected. If the control works as designed, what amount should the invoice for this shipment show?

- \$13,500
  > This bills only the jackets, as if a partly shipped line waited for the backorder. The control bills each shipment at the quantity actually shipped, including the 60 helmets.
- \$15,900
  > This prices the helmets at \$40 from the customer's purchase order. The control uses the sales order price, \$45.
- [o] \$16,200
  > The invoice bills the quantities shipped at the sales order prices: 150 × \$90 = \$13,500 plus 60 × \$45 = \$2,700.
- \$17,100
  > This bills all 80 helmets ordered. The 20 on backorder have not shipped, so billing them now would record a sale that has not occurred.

Reperforming an invoice in a walkthrough shows whether an automated billing control works as designed. Polar's control should bill the quantities that left the warehouse at the prices on the sales order: 150 × \$90 = \$13,500 for the jackets and 60 × \$45 = \$2,700 for the helmets, or \$16,200. The 20 backordered helmets are billed on a separate invoice when they ship. Billing shipped quantities addresses occurrence and accuracy, and billing at sales order prices addresses accuracy.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00412">

Kodiak Corp.'s ERP requires the sales manager's approval for any credit memo over \$1,000; smaller credit memos post as soon as a clerk enters them. From January through September, clerks issued 900 credit memos totaling \$1,000,000. Of these, 810, totaling \$450,000, were \$1,000 or less. Every credit memo over \$1,000 shows the sales manager's approval. Materiality is \$300,000. What should the auditor conclude about the approval control?

- [o] It is not effectively designed, since unapproved credits exceed materiality
  > Credits that need no approval have already reached \$450,000, one and a half times materiality, in nine months. Even operating exactly as configured, the control leaves a material amount of credits unauthorized.
- It is effectively designed, because each unapproved credit memo is immaterial
  > Small items add up. Whether a control is precise enough is judged against what it could let through in total, not one credit memo at a time.
- It is effectively designed but has not operated as designed during the year
  > The ERP enforces the threshold exactly as configured, and every credit memo over \$1,000 was approved. The weakness is the design, not a failure to operate.
- It has not been implemented, because most credit memos were never approved
  > The approval step exists and is used for every credit memo over \$1,000, so it is implemented. Implementing a deficient design does not cure it.

A control is effectively designed only if, operated as prescribed, it can prevent or detect a material misstatement. Kodiak's threshold leaves 810 of 900 credit memos (90%) and \$450,000 of \$1,000,000 (45%) approved by no one, and \$450,000 is 1.5 times materiality of \$300,000. That is a design deficiency affecting the occurrence and accuracy of credit memos, and so of net revenue, with an opportunity for fraud through a stream of small credits. Control risk stays at the maximum, and the auditor analyzes credit memos by clerk, customer, and amount, looking for clusters just under \$1,000.

</MultipleChoice>

### Risk and Control Matrix {/* #risk-and-control-matrix */}

| Ref | What could go wrong | Assertions | Control as documented |
|---|---|---|---|
| C1 | Orders billed at wrong prices | Accuracy | The ERP prices orders from the price master; clerks cannot change prices |
| C2 | Sales to customers who cannot pay | Valuation | The ERP holds New-class customers' orders over the limit for the credit manager |
| C3 | Unauthorized changes to customer records or unauthorized credits | Occurrence and accuracy (credit memos); valuation (receivables) | Clerks maintain customer records on the credit manager's instructions; credits over \$2,500 need sales manager approval |
| C4 | Billing for goods not shipped, at wrong quantities, or in the wrong period | Occurrence, accuracy, cutoff | The ERP invoices only confirmed shipments, at shipped quantities, dated at shipment |
| C5 | Shipments never billed | Completeness, cutoff | The billing supervisor reviews the daily shipments-not-invoiced report and clears every item |
| C6 | Subledger and ledger disagree | Completeness, accuracy | Monthly receivables reconciliation, reviewed by the controller |
| C7 | Unauthorized or wrong manual entries to revenue | Occurrence, accuracy, cutoff | The controller approves manual revenue entries in the ERP before they post |

| Ref | Automated or manual | Preventive or detective | Frequency | Evidence |
|---|---|---|---|---|
| C1 | Automated | Preventive | Each order | Configuration and roles |
| C2 | Automated, manual release | Preventive | Each order | Setting; release log |
| C3 | Manual, ERP workflow | Preventive | As needed | Change log; approvals |
| C4 | Automated | Preventive | Each shipment | Configuration; invoices agree to shipments |
| C5 | Manual, uses an ERP report | Detective | Daily | Initialed report in the log |
| C6 | Manual | Detective | Monthly | Signed reconciliation |
| C7 | Manual, ERP workflow | Preventive | Each entry | Approval record |

Before reading on, decide for each control whether it is effectively designed and whether it is placed in operation.

<MultipleChoice id="MCQ-AUD-00413">

Honey Entertainment's ERP prices each sales order from a price master file, and customer service clerks cannot change the price on an order. Only the pricing manager can update the price master. Which evidence would the auditor most likely examine to evaluate the design and implementation of this control?

- The pricing manager's signature on each month's sales invoice register
  > The control is automated and leaves no signature. A signed register would be evidence of a different, manual control.
- [o] The ERP's pricing setup and the roles allowed to change prices
  > An automated control's evidence is in the system: the configuration that prices orders from the master file and the user roles that limit who can change prices, together with a test entry in the walkthrough.
- Written statements from the clerks that they do not change prices
  > Written statements are a form of inquiry. They do not show that the system actually prevents price changes.
- The controller's monthly review of gross margin by product line
  > A margin review is a separate, less precise detective control. It is not evidence about how the ERP sets prices.

The evidence an auditor examines depends on the kind of control. A manual control often leaves a signature, initials, or a log; an automated control's evidence is in the system, in its configuration and its user roles, and can be confirmed in a walkthrough by trying a transaction the control should stop, such as a price change on a new order. Because an automated control is only as reliable as the general IT controls that protect its settings, the auditor also considers who can change the price master and the configuration.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00414">

Each month at Panda Industries, a staff accountant reconciles the accounts receivable subledger to the general ledger control account, and the controller reviews and signs the reconciliation. Which error would this control most likely detect?

- A shipment that the interface never sent to the ERP for invoicing
  > A shipment that was never invoiced is in neither the subledger nor the ledger, so the two still agree.
- An invoice billed to a customer at an outdated price
  > The wrong price flows into both the subledger and the ledger, so the reconciliation shows no difference.
- [o] A batch of invoices posted to the subledger but not to the ledger
  > A reconciliation finds differences between two records of the same balance. Invoices that reached the subledger but not the ledger create exactly such a difference.
- A sale approved for a customer that had exceeded its credit limit
  > The sale is recorded in both records at the same amount. Whether the customer can pay is a valuation question that credit controls address.

A subledger-to-ledger reconciliation compares two records of the same balance, so it detects errors that make them disagree, such as a batch posted to one and not the other or a manual entry to the control account with no subledger detail. It cannot detect errors that reach both records the same way, such as a wrong price, or transactions that reach neither, such as an unbilled shipment. That is why a sound order-to-cash process pairs it with controls over pricing, credit, and the completeness of billing.

</MultipleChoice>

### Solution {/* #solution */}

| Ref | Effectively designed? | Placed in operation? | Conclusion |
|---|---|---|---|
| C1 | Yes | Yes | Effectively designed and implemented |
| C2 | No | Yes, as designed | Design deficiency |
| C3 | No | Yes, as designed | Design deficiency |
| C4 | Yes | Yes | Effectively designed and implemented |
| C5 | Yes | No, not since August 21 | Deficiency in operation |
| C6 | Yes | Yes | Effectively designed and implemented |
| C7 | Yes | Yes | Effectively designed and implemented |

**C1 and C4: automated pricing and invoicing.** Both address their risks directly, cover every order and shipment, and leave no room for a clerk's judgment, so they are effectively designed. The walkthrough saw both work on a current transaction (the locked price field, and an invoice for the 190 bags shipped rather than the 200 ordered), so they are placed in operation. Their reliability for the rest of the year depends on the ERP's general IT controls, especially over who can change the price master and the invoicing setup. If those ITGCs are tested and effective, the walkthrough can also serve as the test of operating effectiveness of these automated controls, and the team can reduce its testing of invoice prices and quantities. Note C4's limit: it can bill only shipments that reach the ERP.

**C2: credit check, a design gap.** The check works as configured, so it is implemented, but implementing a deficient design does not help. It covers only New-class customers, 6.4% of sales; even operating perfectly, it leaves 93.6% of sales unchecked, as the walkthrough order showed by going \$13,400 over its limit without a hold. The monthly look at the aging is no substitute: it comes after the goods ship and does not compare balances with limits. Sales to customers who cannot pay affect the **valuation** of receivables and the allowance (and, since ASC 606 requires collection to be probable for a contract to exist, can raise occurrence questions). For the data, the credit limits in the master file go unused for most customers, so no one knows who is over the limit. Response: control risk at the maximum for valuation; at year-end, compare every customer's balance with its limit using data analytics (after agreeing the limits to the credit manager's approvals, because of C3), examine cash received after year-end from over-limit and past-due customers, and expand the work on the [allowance](../auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue.md#the-allowance-for-credit-losses).

```drawing
# The credit check sees 6.4% of sales
text: Sales for January through October were $66,000,000. Only the $4,250,000 to new customers went through the credit check. The other $61,750,000, to established customers, did not.
slide: aud/6.6/credit/2
stack max=66 New customers
- green 4.25 $4,250,000 ;; Checked
stack max=66 Established customers
- (hatch) 61.75 $61,750,000 ;; __=yellow Not checked__
```

**C3: customer records and credit memos, a design gap.** The clerks' role combines recording transactions (orders and credits) with control over the data that authorizes them (credit limits) and over where each customer's statement goes (billing addresses), and no one reviews the change log. That breaks the separation of authorization and recordkeeping ([Segregation of Duties](./coso-framework.md#segregation-of-duties)). Small credits are approved by no one: 92.3% of credit memos by count and 68.1% by amount, \$842,300 so far, more than twice materiality. A clerk could raise a limit to push through an order the credit manager would refuse, or give a cooperating customer a stream of small credits and change its billing address so its statements never show them. The role works as designed, so it is implemented; the design is the problem. It affects the occurrence and accuracy of credit memos (and so of net revenue) and the valuation of receivables, with a fraud risk on top, and it makes the customer master file (which feeds the credit check, customer statements, and the auditor's own confirmations) unreliable as a record of what was authorized. Response: control risk at the maximum; analyze all credit memos by clerk, customer, and amount, looking for clusters just under \$2,500 and credits after year-end; vouch a sample to return receipts and dispute files; review the change log for address or limit changes followed by credits; and verify [confirmation](../auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue.md#confirming-receivables) addresses independently of the master file.

```drawing
# The credits that nobody approved are more than twice materiality
text: Credit memos from January through October came to $1,236,000. The sales manager approved 88 of them, for $393,700. Nobody approved the other 1,052, for $842,300. Overall materiality is $400,000.
slide: aud/6.7/bad/2
stack max=1236000 Credit memos, January through October
- gray 393700 $393,700 ;; Approved: 88 memos
- dark 842300 $842,300 ;; Nobody approved: 1,052 memos
stack max=1236000 Overall materiality
- green 400000 $400,000
```

**C5: unbilled shipments review, an implementation failure.** The design is sound: a daily comparison of every WMS shipment with the ERP's invoices, reviewed by someone outside the warehouse, with every item cleared, would catch shipments lost in the interface (provided the report itself is complete and accurate, which the team would test before relying on it). But it has not been placed in operation since August 21, and 46 shipments totaling \$212,450, 53.1% of materiality, are unbilled, 31 of them (\$148,900) for more than 30 days. This deficiency in operation affects the **completeness** and **cutoff** of revenue and receivables, and the monthly reconciliation (C6) cannot catch it, because an unbilled sale is in neither the subledger nor the ledger. The potential misstatement is larger than what was found: Bear Co. ships about \$304,000 on an average weekday (76% of materiality), so an interface failure in late December could understate revenue materially. Response: ask management to bill the 46 shipments and assign the review; at year-end, match the full year's WMS shipments to ERP invoices with data analytics (after testing the completeness of the WMS data), expand [cutoff](../auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue.md#cutoff) testing, and accumulate any shipments still unbilled as misstatements. Even if the review resumes in November, it cannot be relied on for the year.

```drawing
# Nobody has read the report since August 21
text: A timeline of the report on shipments with no invoice. It was last initialed on August 21, the day the old billing supervisor left, and it still goes to an address that nobody reads. The new supervisor, who started on September 14, did not know about it. By the walkthrough on November 12, 46 shipments for $212,450 were not billed.
slide: aud/6.6/report/3
timeline -24..104
- span green -24..20 Reviewed each morning
- span gray 20..103 Sent to an address that nobody reads
- 20 w=260 August 21 ;; The last initials
- 44 w=260 September 14 ;; A new supervisor starts
- 103 w=360 November 12 ;; 46 shipments for $212,450 not billed
```

**C6 and C7: reconciliation and journal entry approval.** Both are effectively designed and were seen operating on October items; C7 is one of the journal entry controls AU-C 315 requires the auditor to evaluate in every audit. Because both are manual and the team saw one month, reliance would require testing a sample of months and entries.

**Severity and communication.** The deficiencies are evaluated alone and in combination, since C2 and C3 both affect the valuation of receivables and C3 also undermines C2. The final evaluation waits for the year-end results, but the facts already point well beyond minor deficiencies: C5 has let \$212,450 of revenue go unrecorded and could let a material amount through near year-end, and C3 leaves more than twice materiality in credits unapproved, with an opportunity for fraud. Significant deficiencies and material weaknesses are communicated in writing to those charged with governance ([Communicating Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md#communicating-deficiencies)). Were Bear Co. an issuer in an integrated audit, the team would also test operating effectiveness over all relevant assertions, and C2, C3, and C5 would count against the opinion on internal control unless fixed and tested before December 31.

<MultipleChoice id="MCQ-AUD-00415">

Cub Entertainment's warehouse system sends each day's shipments to the ERP in a nightly interface, and the ERP invoices them and posts the invoices to the receivables subledger and the general ledger. In March, the interface failed on two nights, and those shipments were never invoiced. Which of the following controls would most likely detect the problem?

- The monthly reconciliation of the receivables subledger to the general ledger
  > An unbilled shipment is in neither the subledger nor the ledger, so the two still agree. The reconciliation cannot find a sale that was never recorded.
- The controller's approval of manual journal entries to revenue before posting
  > This control addresses entries that someone makes, not transactions that never reach the system.
- The ERP's automatic matching of customer payments to open invoices
  > Customers rarely pay invoices they never received, and payment matching works only on invoices that exist.
- [o] A daily review of a report of shipments that have no matching invoice
  > Comparing every shipment in the warehouse system with the ERP's invoices finds shipments lost in the interface, which addresses the completeness of revenue and receivables.

A completeness risk needs a control that starts from the population that should have been recorded. A report of shipments with no matching invoice compares the warehouse system, where every shipment is recorded, with the ERP's invoices, so a failed interface shows up as unmatched shipments. Controls that work only on recorded data, such as a subledger-to-ledger reconciliation, cannot detect transactions that never reached the ledger, as the Bear Co. case shows with its unbilled shipments.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00416">

At Kodiak Corp., customer service clerks can change customers' billing addresses in the ERP and can issue credit memos of up to \$2,000 without approval, and no one reviews the change log. The auditor plans to confirm accounts receivable at year-end. Which procedure is most important in carrying out the confirmations?

- [o] Verifying addresses independently of the customer master file
  > Clerks who can change billing addresses could redirect a confirmation to a cooperating party, so the auditor checks addresses against independent sources, such as the customer's website or other public records.
- Sending the confirmations to the addresses in Kodiak's customer master file
  > The master file is exactly what the clerks can change without review, so its addresses cannot be trusted for this purpose.
- Using negative confirmations, which customers return only when they disagree
  > Negative confirmations give less persuasive evidence and suit only low-risk balances. A clerk-altered address would also mean the customer never sees the request.
- Having Kodiak's clerks mail the confirmations and collect the customers' replies
  > The auditor must keep control of confirmation requests and replies. Letting the clerks handle them would give the people who could conceal a misstatement the chance to intercept them.

When clerks can both change customer records and issue credits, a clerk could give a cooperating customer a stream of small credits and change its billing address so that its statements never show them. The same weakness makes the customer master file unreliable as a source of confirmation addresses. The auditor responds by verifying addresses independently of the master file and keeping control of the requests and replies, alongside an analysis of credit memos by clerk, customer, and amount.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **Standards** | AU-C 315: evaluate design and determine implementation of identified controls with more than inquiry; AS 2110.37-.38; AS 2201.34-.38 in an integrated audit |
| **Placed in operation** | The same as implemented: the control exists and is in use |
| **Controls** | Authorization, verification, reconciliation, physical and logical, segregation of duties; automated controls rely on ITGCs; report-based controls need reliable reports |
| **Conclusion** | Design first (risk, coverage, precision, timing, performer, information, follow-up), then implementation; a "no" is a deficiency, with control risk at the maximum and more substantive work |
| **Limit** | Design and implementation are not operating effectiveness, except for automated controls with effective ITGCs (AICPA) or possibly lower-risk controls (PCAOB) |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-AUD-00004 */} **Polar Inc.**'s controller reviews monthly revenue by region against budget and investigates any variance over \$500,000. Materiality is \$300,000. Is this control effectively designed to detect material misstatements of revenue? Why?

2. {/* #PRB-AUD-00005 */} At **Sloth Security**, every change to a vendor's bank account must be approved in the ERP by the AP manager, who cannot make changes herself and approves only after calling the vendor at the phone number on file. The auditor inspected the most recent change, which showed her approval and callback note before the change took effect, and watched a pending change stay inactive until approved. Is the control effectively designed and implemented? What does the conclusion not tell the auditor?

3. {/* #PRB-AUD-00006 */} **Cub Entertainment**'s documented control requires the warehouse manager to compare monthly counts of high-value items with the perpetual records and sign the count sheets. The last three months' sheets are signed. Asked how she does it, the manager says the stock clerk, who also maintains the perpetual records, counts and prepares the sheets, and she signs without checking. Is the control effectively designed and placed in operation?

4. {/* #PRB-AUD-00007 */} In the Bear Co. case, management reconfigures the credit check on December 1 so that it covers every customer. Can the auditor conclude that C2 is effectively designed and implemented, and rely on it for the valuation of receivables at December 31?

:::tip[Answers]

1. **No.** The threshold is above materiality, so a misstatement of \$300,000 to \$500,000 in a region need not trigger any investigation, and a budget is an imprecise expectation anyway. The review is not precise enough to address an assertion-level risk, though it may still be useful entity-level monitoring.

2. **Yes, on both counts.** The control is preventive, covers every change because the system enforces it, uses an approver who cannot make changes, and includes a callback that would expose a fraudulent request. Inspection and observation of current items show it is implemented. The conclusion does not show that the control **operated effectively throughout the year**: it is a manual approval, so reliance requires testing a sample of changes across the period, and it rests on ITGCs that keep anyone from bypassing the workflow.

3. **The documented design is reasonable, but the control is not placed in operation.** The comparison is meant to be an independent check of the records against the goods. In practice the person who keeps the records does the counting and the manager's signature is not a review, so the control is not performed as designed (a deficiency in operation). The signatures suggested it worked; the probing question exposed the gap. Control risk for inventory existence goes to the maximum, and the auditor does more substantive work at the year-end count.

4. **Not on its own.** The auditor can evaluate the new setting's design and implementation, for example by inspecting it and walking an established customer's over-limit order through, and relying on it would also take a test of its operation in December. But a check that started on December 1 does nothing about balances customers had already run up, including amounts past due from earlier in the year. And the design stays weak while clerks can change the limits it checks against (C3): a check against a limit the clerk can raise is not independent. Control risk for valuation stays at the maximum, and the planned substantive work on the balances and the allowance goes ahead.

:::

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

At Kodiak Corp.'s plant, completed units move to the finished goods warehouse on prenumbered move tickets, and each week accounting accounts for the numerical sequence of the tickets and investigates any missing number. Which assertion about finished goods inventory does this control most directly address?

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

<MultipleChoice id="MCQ-AUD-00420">

Honeycomb & Hollow LLP performs an integrated audit of Polar Inc., an issuer, and a financial statement audit of Panda Industries, a nonissuer. For Panda, the firm plans a fully substantive approach, and substantive procedures alone can provide sufficient evidence for every assertion. For the controls over revenue, what must the firm evaluate or test on the Polar audit and on the Panda audit, respectively?

- Design and implementation only; design and implementation only
  > This understates the integrated audit. AS 2201 requires the auditor to test the operating effectiveness of the controls important to its conclusion for each relevant assertion.
- Design and implementation only; design and operating effectiveness of key controls
  > This reverses the two audits. Testing operating effectiveness is required in the integrated audit, not in a fully substantive nonissuer audit.
- [o] Design and operating effectiveness of key controls; design and implementation only
  > In the integrated audit, the auditor tests the design and operating effectiveness of the controls important to its conclusion for each relevant assertion. In Panda's audit, the auditor evaluates the design and implementation of the identified controls and need not test their operation.
- Design and operating effectiveness of key controls; design and operating effectiveness of key controls
  > This applies the integrated audit's requirement to Panda. A nonissuer auditor tests operating effectiveness only when relying on controls or when substantive procedures alone are not enough.

This question combines the standards on walkthroughs, the choice of key controls, and the line between design and implementation and operating effectiveness. In every audit, the auditor evaluates the design and implementation of the controls it identifies. Testing operating effectiveness is required when the auditor relies on controls, when substantive procedures alone are not enough, and in an integrated audit, where AS 2201 calls for tests of the controls important to the conclusion on each relevant assertion.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00421">

Each night, Kodiak Corp.'s interface sends the day's shipments from its warehouse system to its ERP for invoicing and writes any rejected shipment to an error log. The billing supervisor, who is independent of shipping, reviews the log and corrects every rejected record, but she does so about three weeks after each month's books are closed, and the corrections are recorded in the following month. On which design question is the control weakest?

- Coverage
  > The log captures every rejected shipment, and the supervisor reviews all of them, so the control reaches the whole population.
- Performer
  > The supervisor is independent of shipping, so she is not checking her own work.
- [o] Timing
  > Corrections arrive after each month is closed, so shipments rejected in late December would be missing from the year-end statements, misstating the completeness and cutoff of revenue and receivables.
- Follow-up
  > Every rejected record is investigated and corrected, so follow-up is sound. The problem is when that happens.

This question combines hand-offs between systems with the design questions. An interface is a hand-off, where transactions can be lost, so a review of its error log is a sensible control. But a control is effectively designed only if it operates early and often enough for errors to be corrected before they reach the statements. Kodiak's review covers every rejected record and is performed by an independent supervisor, but it runs too late: errors from the last weeks of the year are corrected only in the next year.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00422">

Panda Industries' monthly review of slow-moving inventory is properly designed: the reviewer is to compare each item's recent sales with its quantity on hand and propose write-downs. Since a staff change, the review has been performed by a newly hired clerk with no training in inventory valuation. She signs the review each month but cannot judge which items are obsolete. How should the auditor classify the finding?

- [o] A deficiency in operation, because the performer lacks the needed competence
  > A deficiency in operation includes a properly designed control performed by someone who lacks the authority or competence to perform it effectively.
- A deficiency in design, because the control assigns the review to the wrong person
  > The design is sound: the review is assigned to a reviewer who is expected to judge obsolescence. The problem is who actually performs it.
- No deficiency, because the review is signed each month as designed
  > A signature shows that someone looked at the review, not that the review was effective. A performer who cannot judge obsolescence leaves the control ineffective.
- No deficiency, because obsolescence is tested substantively at year-end
  > Substantive procedures respond to the deficiency; they do not remove it. The control itself does not operate effectively.

AU-C 265 distinguishes two kinds of deficiency. A deficiency in design exists when a necessary control is missing or an existing control would not meet its objective even if it operated as designed. A deficiency in operation exists when a properly designed control does not operate as designed, or when the person performing it lacks the authority or competence to perform it effectively. Panda's review is well designed but is performed by someone who cannot do it, so it is a deficiency in operation, and control risk for the valuation of inventory stays at the maximum.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00423">

In the Bear Co. case, the billing supervisor's review of the shipments-not-invoiced report (C5) has not been performed since August 21. Which year-end procedure most directly addresses the risk that this control was meant to cover?

- Vouching a sample of recorded sales invoices to shipping documents
  > Vouching from invoices to shipments tests whether recorded sales occurred. It starts from the recorded population, so it cannot find shipments that were never billed.
- [o] Matching the year's warehouse shipments to ERP invoices with data analytics
  > The risk is unbilled shipments, a completeness and cutoff risk. Starting from every shipment in the warehouse system and looking for a matching invoice tests in the right direction and covers the whole population.
- Confirming a sample of receivables balances with customers
  > A confirmation asks customers about the balances Bear recorded. An unbilled shipment is not in any recorded balance, so customers are unlikely to report it.
- Testing the controller's monthly receivables reconciliations for the last quarter of the year
  > An unbilled sale is in neither the subledger nor the ledger, so the reconciliation cannot detect it, as the case itself points out.

This question combines the Bear Co. case with the direction of testing for completeness. C5 was designed to catch shipments lost between the warehouse system and the ERP, and with the review not performed, control risk for completeness and cutoff is at the maximum. The substantive response must start from the population that should have been recorded, the warehouse system's shipments (after testing the completeness of that data), and look for a matching invoice for each. Procedures that start from recorded sales or balances cannot find what was never recorded.

</MultipleChoice>
