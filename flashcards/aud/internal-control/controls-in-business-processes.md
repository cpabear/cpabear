---
chapter: aud-controls-in-business-processes
---

## control-type-matching
title: Naming the type of control
section: automated-and-manual-controls-in-the-flow

Name the type of transaction-level control: a budget holder approves a requisition, the system rejects an invoice from an unknown vendor, and accounting agrees vendor statements to the payables subledger.

???

- Budget holder's approval: **authorization and approval**
- Rejecting the unknown vendor: **verification** (an edit check)
- Agreeing vendor statements to the subledger: **reconciliation**

The other two types are physical or logical controls and segregation of duties.

## match-tolerance
title: Comparing two automated matches
section: automated-and-manual-controls-in-the-flow

Two companies run the same automated three-way match. Koala Co.'s accepts price differences up to 1%, and Panda Industries' up to 8%. Which control is more precise, and what should the auditor look at besides whether the match runs?

???

**Koala's.** The match at 8% lets much larger price errors through, although it runs just as consistently.

The auditor looks at the control's **settings**, not only at whether it exists and runs.

## it-dependent-manual-control
title: Review that uses a system report
section: automated-and-manual-controls-in-the-flow

Each month, Kodiak Inc.'s controller carefully reviews a system-generated aging report. What is this kind of control called, and what besides the review itself needs evidence?

???

An **IT-dependent manual control**. The auditor also needs evidence that the **report is complete and accurate**, for example by testing its logic and parameters and agreeing its totals to the ledger.

A careful review of a report that omits customers controls nothing about those customers.

## cash-handling-duties
title: Duties of people who handle payments
section: controls-in-the-cash-receipts-process

Which two duties should be kept away from people who handle customers' payments?

???

1. **Posting** the payments to customer accounts
2. **Reconciling** the bank account

Cash is the asset most easily stolen, so this process leans hardest on segregation of duties.

## lockbox
title: Lockbox
section: controls-in-the-cash-receipts-process

How does a lockbox work, and what risk does it address?

???

Customers mail payments to a post office box **the bank controls**. The bank deposits them and sends the company a file of the remittances to apply.

It takes custody of the payments out of the company's own hands, since cash is the asset most easily **stolen**.

## opening-the-mail
title: Opening mailed checks
section: controls-in-the-cash-receipts-process

Customers mail checks to a company. Who should open the mail, and what two things should that person do at once?

???

Someone with **no access to the accounting records**, who:

1. lists each check on a **remittance list** (a prelisting), and
2. restrictively **endorses** it "for deposit only".

A stolen check is then visible before it is recorded anywhere.

## checks-and-remittance-advices
title: Routing checks and remittance advices
section: controls-in-the-cash-receipts-process

After the mail is opened, where should the checks go, and where should the remittance advices go?

???

- **Checks** go to the **cashier**, who deposits them intact each day.
- **Remittance advices** go to **accounts receivable**, which posts customer accounts from them and never handles the checks.

## remittance-list-comparison
title: Comparing the remittance list
section: controls-in-the-cash-receipts-process

To expose lapping by a receivables clerk, what should an independent person compare the remittance list with?

???

With the **validated deposit slip** and with the **postings to customer accounts**.

In lapping, a clerk steals one customer's payment and covers it with the next customer's, so the list, the deposit, and the postings stop agreeing. The person comparing them must be independent of both the cashier and receivables.

## payroll-functions
title: Four payroll functions
section: controls-in-the-payroll-process

A sound payroll design keeps four functions apart. What are they, and who performs each?

???

| Function | Performed by |
|---|---|
| Personnel | Human resources |
| Timekeeping | Employees and supervisors |
| Payroll preparation | Payroll department |
| Payment | Treasury |

## fictitious-employees
title: Payments to people who do not work there
section: controls-in-the-payroll-process

What three controls address the risk that payroll pays a fictitious or terminated employee, and which assertion is at stake?

???

1. HR's exclusive control of the employee master file
2. Prompt processing of terminations
3. A periodic comparison of the payroll register with HR's list of active employees

The assertion is **occurrence** of payroll expense.

## wrong-pay-amounts
title: Pay that is wrong in amount
section: controls-in-the-payroll-process

Which two controls address the risk that real employees are paid for unapproved hours or at unauthorized rates?

???

1. **Supervisors' approval** of their staff's hours
2. Review of the master file's **change log** by someone outside payroll

A department manager's review of each pay run's register also catches these errors, after the fact.

## materials-requisitions
title: Release of raw materials
section: controls-in-the-inventory-and-production-process

What document should a storeroom require before it releases raw materials to production, and what three features should it have?

???

A **materials requisition** that is **approved**, **prenumbered**, and **tied to a production order**.

Nothing then leaves the storeroom without being charged to a job.

## move-tickets
title: Move tickets
section: controls-in-the-inventory-and-production-process

Completed units go to the finished goods warehouse on prenumbered move tickets, and accounting accounts for the numerical sequence. What error does this guard against?

???

**Completed units that go unrecorded**, a completeness problem. A gap in the sequence points to a transfer that never reached the records.

## perpetual-records-counts
title: Perpetual records and physical counts
section: controls-in-the-inventory-and-production-process

Who should keep the perpetual inventory records, and who should compare them with physical counts?

???

- **Kept by** people without custody of the goods.
- **Compared with counts by** people independent of both custody and recordkeeping.

Differences are investigated and approved before the records are adjusted.

## fixed-asset-direction
title: Fixed asset register and floor checks
section: controls-over-property-and-equipment

A company compares its fixed asset register with the assets on hand. Which assertion is tested by tracing register entries to assets, and which by tracing assets to the register?

???

- **Register to asset: existence.** It finds assets scrapped or stolen but still on the register.
- **Asset to register: completeness.** It finds assets bought but never recorded, often because their cost was expensed.

## register-to-ledger-reconciliation
title: Reconciling the register to the ledger
section: controls-over-property-and-equipment

Polar Inc. scrapped a machine, but no one sent accounting a disposal notice. Will reconciling the fixed asset register to the general ledger find the error?

???

**No.** The machine is still in both, so the register and the ledger agree with each other.

It takes a **physical verification**, performed by someone independent of the people who use the assets, to find it.

## risk-control-matrix
title: Risk and control matrix
section: the-risk-and-control-matrix

What does each row of a risk and control matrix link together, and what if a relevant assertion has no control?

???

Each row links **what could go wrong and its assertion** to **the control that addresses it**, described as it actually operates, not as the policy manual says.

If a relevant assertion has no control, the matrix should say so. The gap is itself a finding.

## redundant-controls
title: How many controls to test
section: choosing-the-controls-to-test

In an integrated audit, must the auditor test every control that relates to a relevant assertion?

???

**No.** The auditor tests the controls that are **important to its conclusion** about whether controls sufficiently address the assessed risk of misstatement for each relevant assertion.

Redundant controls need no testing, unless redundancy is itself a control objective.

## key-control-choice
title: Picking the key control
section: choosing-the-controls-to-test

Bear Co. has two controls over unauthorized overtime: a supervisor must approve each shift in the system before overtime is paid, and the CFO compares total payroll with budget each quarter. Which is the better key control to test?

???

**The approval of each shift.** It addresses the risk directly and precisely.

The budget comparison touches the risk only broadly and would catch only a large, sustained problem.

## operating-effectiveness-when-required
title: When to test operating effectiveness
section: design-and-implementation-versus-operating-effectiveness

Design and implementation of identified controls are evaluated on every audit. In which three situations does the auditor also test operating effectiveness?

???

1. When **relying on the control**
2. When **substantive procedures alone are not enough**
3. In an **integrated audit**

## control-risk-after-design-work
title: Control risk after design work alone
section: design-and-implementation-versus-operating-effectiveness

An auditor finds that a control is effectively designed and implemented but does not test its operating effectiveness. At what level does control risk stay?

???

**At the maximum.** Work on design and implementation supports the risk assessment and the design of further procedures.

Only evidence that the control operated effectively throughout the period of reliance supports control risk below the maximum.

## extent-of-control-work
title: How many items to examine
section: design-and-implementation-versus-operating-effectiveness

For a weekly manual control, how many occurrences does the auditor examine to evaluate implementation, and how many to test operating effectiveness?

???

- **Implementation:** one occurrence.
- **Operating effectiveness:** a sample across the period, sized to the control's frequency and the reliance planned.

An automated control with effective general IT controls may need only one test of its operation.

## one-approval-inspected
title: One approval inspected
section: design-and-implementation-versus-operating-effectiveness

The auditor inspects one approved change to a vendor's bank account and watches another stay inactive until a manager approves it. What does this show about the manual approval, and what does it not show?

???

It shows that the control is **implemented**, not that it **operated effectively throughout the year**. To rely on it, the auditor tests a sample of changes across the period and needs general IT controls that keep anyone from bypassing the approval.

## design-flaw-types
title: Finding the flaw in a design
section: is-the-control-effectively-designed

Name the design problem: a review investigates only variances larger than materiality, a credit check covers only one of three sales offices, and a clerk is assigned to check the clerk's own postings.

???

- Threshold above materiality: **precision**
- One office of three: **coverage**
- Checking one's own work: the **performer** is not independent

The other design questions cover risk, timing, information, and follow-up.

## design-deficiency
title: Design deficiency
section: is-the-control-effectively-designed

What are the two forms of a design deficiency?

???

1. A **necessary control is missing**.
2. An existing control **would not meet its objective even if it operated exactly as designed**.

There is no benefit in testing the operation of a control that is not effectively designed.

## evidence-of-implementation
title: Policy manuals and signatures
section: has-it-been-placed-in-operation

What does a policy manual show about a control, and why can a reviewer's signature mislead?

???

A manual shows that the control was **designed**, not that anyone performs it.

A reviewer who signs without reading leaves the same mark as one who reads every line. Probing questions about how the work is done expose the difference.

## design-vs-operation-deficiency
title: Design vs. operation deficiency
section: when-the-answer-is-no

One reconciliation is assigned to a clerk with incompatible duties. Another, well designed, is performed by someone who lacks the competence to do it. Which is a deficiency in design, and which in operation?

???

- **Incompatible duties: design.** The control was assigned to the wrong position.
- **Lack of competence or authority: operation.** The control is properly designed, but the person performing it cannot do so effectively.

## response-to-deficient-control
title: Responding to a deficient control
section: when-the-answer-is-no

The auditor concludes that a control is not effectively designed or implemented. What five things does the auditor do?

???

1. Does **not rely on** or test it, so control risk is at the maximum.
2. Looks for **other controls** over the same risk.
3. Changes the **substantive procedures**.
4. Considers **fraud**.
5. Evaluates **severity** and communicates serious deficiencies in writing.

## substantive-work-after-deficiency
title: Substantive work after a control fails
section: when-the-answer-is-no

A control over a relevant assertion is not effectively designed. How does the auditor change the nature, timing, and extent of substantive procedures?

???

- **Nature:** more persuasive procedures, aimed at the points where the process breaks
- **Timing:** at or near year-end
- **Extent:** larger samples or whole populations

## investigation-threshold
title: Threshold for investigating variances
section: is-the-control-effectively-designed

Polar Inc.'s controller reviews monthly revenue against budget and investigates variances over \$500,000. Materiality is \$300,000. Is the review effectively designed to detect material misstatements of revenue?

???

**No.** It is not **precise** enough: a misstatement of \$300,000 to \$500,000 need not trigger any investigation. It may still be useful entity-level monitoring.

## vendor-bank-change-approval
title: Approving vendor bank account changes
section: is-the-control-effectively-designed

The ERP holds every change to a vendor's bank account until the AP manager, who cannot make changes, calls the vendor at the number on file and approves it. What makes this control effectively designed?

???

- It is **preventive** and covers **every** change.
- The approver is **independent** of those who make changes.
- The **callback** would expose a fraudulent request.

## signed-count-sheets
title: Count sheets signed without checking
section: has-it-been-placed-in-operation

A warehouse manager must compare monthly counts of high-value items with the perpetual records and sign the count sheets. Every sheet is signed, but the manager admits signing without checking. Is the control placed in operation?

???

**No.** The design is reasonable, but the control is not performed as designed: a **deficiency in operation**. The signatures suggested that it worked, and a probing question exposed the gap.

## recordkeeper-does-the-count
title: Recordkeeper who counts the goods
section: when-the-answer-is-no

The clerk who keeps the perpetual inventory records also does the monthly counts, and no one checks them. How does this affect control risk for the existence of inventory and the auditor's work?

???

Control risk is at the **maximum**, because no one independent compares the records with the goods. The auditor does **more substantive work** at the year-end count.

## credit-check-fixed-in-december
title: Credit check extended in December
section: when-the-answer-is-no

On December 1, Bear Co. extends its automated credit check from new customers to every customer. Can the auditor rely on it for the valuation of receivables at December 31?

???

**Not on its own.** The check does nothing about balances customers had **already run up** before December 1. Relying on it for December would also take a test of its operation.

## clerks-who-change-limits
title: Clerks who can change credit limits
section: is-the-control-effectively-designed

An automated check blocks orders over a customer's credit limit. The clerks who enter orders can also change the limits, and no one reviews the changes. Is the check effectively designed?

???

**No.** A check against a limit that the clerk can raise is **not independent**. A clerk could raise a limit to push an order through.

## unbilled-shipments
title: Shipments never billed
section: solution

Some of Grizzly Inc.'s shipments were never invoiced. Will the monthly reconciliation of the receivables subledger to the general ledger find them, and which assertion is affected?

???

**No.** An unbilled sale is in neither the subledger nor the ledger, so the two agree. The **completeness** (and cutoff) of revenue and receivables is affected.

The control that addresses it compares shipping records with invoices.

## credit-memo-access
title: Clerks who issue credits
section: solution

Customer service clerks can issue small credit memos without approval and also change customers' billing addresses. What fraud does this combination allow?

???

A clerk could give a cooperating customer a **stream of small credits** and change its billing address, so its **statements never show them**.

It is a design deficiency affecting the occurrence and accuracy of credit memos and the valuation of receivables.
