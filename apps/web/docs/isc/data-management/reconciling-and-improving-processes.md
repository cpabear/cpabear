---
uid: isc-reconciling-and-improving-processes
description: "Comparing the process people follow to the one on paper, and choosing improvements. Free ISC chapter with practice questions."
---

# Reconciling and Improving Processes

<Picture name="watched-count" />

A process model shows how a process is supposed to work. This chapter is about the two jobs that come after reading one: finding out how the process really runs and where it departs from its documentation, and deciding what to change. Internal auditors, IT auditors, and external auditors do the first with a walkthrough, tracing real transactions through the process and sorting each difference they find by what it means for control. The second weighs the ways to improve a process, from dropping a step to configuring the ERP system, adding software bots, outsourcing, or replacing a system, by their costs and benefits and by the controls each one needs.

The ISC blueprint tests two tasks here, both under enterprise and accounting information systems:

- **Analysis**: "Reconcile the actual sequence of steps and the information, documents, tools and technology used in a key business process of an accounting information system (e.g., sales, cash collections, purchasing, disbursements, human resources, payroll, production, treasury, fixed assets, general ledger, reporting) to the documented process (e.g., flowchart, business process diagram, narrative)."
- **Application**: "Determine potential changes to business processes to improve the performance of an accounting information system (e.g., robotic process automation, outsourcing, system changes)."

This chapter builds on [Business Process Models](./business-process-models.md), which draws the process in three notations and reads the drawings for improvements. It explains how a walkthrough reconciles the observed process to the documented one, how to classify each difference it finds, what a walkthrough cannot show, and how process mining extends it to every transaction. It then compares the ways to improve a process, with their costs, benefits, and controls, and closes with the full case, in which you reconcile a documented process to walkthrough notes and redesign it, followed by a summary and practice questions.

The running case continues from [Business Process Models](./business-process-models.md#the-running-case). **Polar Inc.** runs its accounting in an ERP system. **Purchasing** sets up vendors in the vendor master file and issues purchase orders (POs), and **Receiving** records a receipt against the PO when goods arrive. **Accounts payable (AP)** records each vendor invoice and performs the **three-way match**, comparing the invoice with the PO and the receipt so that Polar pays only for goods it ordered and received, at the agreed price. AP handles about 1,500 invoices a month (18,000 a year), worth about \$7.8 million a month, and clerk time costs \$40 an hour.

---

## Reconciling the Observed Process to the Documented Process {/* #reconciling-the-observed-process-to-the-documented-process */}

<Picture name="dusty-files" />

Documentation drifts: people leave, systems change, volume grows, and shortcuts become habits. The reconciliation task compares the process as it really runs (its steps, information, documents, tools, and technology) with the documented process, whether that is a flowchart, a business process diagram (often in BPMN), or a **narrative** that describes the steps, controls, and people in words.

### The Walkthrough {/* #the-walkthrough */}

The tool is a **walkthrough**, following a transaction through the process from start to finish. The reviewer:

1. Lists each step, document, system, and control the documentation describes.
2. Selects a real transaction, or one for each significant variation (such as a small and a large invoice), and traces it from initiation through processing, recording, and reporting.
3. At each step, asks the person who performs it what they do and what they do when something is wrong, and inspects the evidence: the document, the screen, the log, the approval.
4. Compares each observed step, document, person, and tool with the documentation, and records every difference and its cause.

Inquiry alone is not enough, because people describe a process the way it is supposed to work; observation and inspection show what actually happens. Auditors use the same technique in a financial statement audit, as [Business Processes and Walkthroughs](../../aud/internal-control/business-processes-and-walkthroughs.md#performing-a-walkthrough) explains, and ISC applies it to [change management](../information-systems/change-management.md#walking-through-the-change-management-process).

Record each difference as a row of a **reconciliation table**: the documented step (with a reference), the observed step and the evidence seen, the difference, its cause (ask; do not guess), the risk it creates, its classification, and a recommendation with an owner. When the table gets too wide, keep cause, risk, and recommendation in notes numbered to match the rows, as the case below does.

<MultipleChoice id="MCQ-ISC-00308">

During a walkthrough of Panda Industries' sales process, the billing supervisor explains that the ERP system blocks any order that would take a customer over its credit limit until the credit manager approves it in the system. Which step would best confirm that the process works as she describes?

- [o] Trace an actual over-limit order through the ERP and inspect its approval
  > Tracing a real over-limit order shows whether the system blocked it and whether the credit manager's approval was recorded before release, which is evidence of what actually happens.
- Ask the credit manager to describe the approval process in the same detail
  > A second description corroborates the first, but both are still inquiry, and people describe a process the way it is supposed to work.
- Read the narrative to see whether it describes the block in the same way
  > The narrative is the documentation being reconciled. Agreement between the supervisor and the narrative says nothing about what the system does.
- Obtain a signed statement from the supervisor that the block works
  > A signed statement is written inquiry. It adds formality, not evidence of how the system behaves.

Inquiry alone is not enough in a walkthrough, because people describe a process the way it is supposed to work. The reviewer selects a real transaction, here an order that took a customer over its limit, and traces it through the system, inspecting the block, the approval, and who released the order. That shows the control has been implemented. Whether it operated all year needs more testing, such as testing the system's configuration and the IT general controls that keep it from changing.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00309">

Polar Inc.'s internal auditors plan a walkthrough of accounts payable. Invoices under \$10,000 are paid after the ERP's automatic match; invoices of \$10,000 or more also need the AP manager's approval in the ERP; and invoices for services, which have no purchase order, are approved by the requesting department's head by email. Which of the following selections best suits the walkthrough?

- The single largest invoice paid during the year
  > One invoice follows only one path. The largest invoice shows nothing about invoices under \$10,000 or about service invoices approved by email.
- [o] One invoice from each of the three paths, traced to payment
  > A walkthrough traces a real transaction for each significant variation of the process, so each path, with its own controls, is seen at least once.
- A random sample of 25 invoices from the year, tested for approval
  > Testing a sample over the period is a test of operating effectiveness, which comes after the walkthrough. A random sample may also miss the service invoices entirely.
- Every invoice of \$10,000 or more paid during the last month
  > This covers only one path, and it tests many items of that path rather than showing how each path works.

A walkthrough selects a real transaction, or one for each significant variation, and traces it from initiation through processing, recording, and reporting. Polar's invoices take three paths, each with different controls: a match only, a match plus the manager's approval in the ERP, and an emailed approval with no match at all. One invoice from each shows how every path works and whether its controls are in place. The service invoices deserve particular attention, because nothing in the system records their approval.

```drawing
id: FIG-ISC-00373
# Each path has controls that the others do not
text: Three paths to payment. An invoice under $10,000 goes through the ERP match. One of $10,000 or more goes through the ERP match and then to the AP manager. An invoice for services has no purchase order and goes only through an approval by email.
svg h=394 w=1376
<text x="0" y="54" font-weight="500">Under $10,000</text>
<text x="0" y="98" class="ax">A purchase order</text>
<path d="M430 62L480 62" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M467.6 53.5L480 62L467.6 70.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M506 20H774A16 16 0 0 1 790 36V88A16 16 0 0 1 774 104H506A16 16 0 0 1 490 88V36A16 16 0 0 1 506 20Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="640" y="75" text-anchor="middle">ERP match</text>
<path d="M804 62L1276 62" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1263.6 53.5L1276 62L1263.6 70.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1296" y="75">Paid</text>
<text x="0" y="186" font-weight="500">$10,000 or more</text>
<text x="0" y="230" class="ax">A purchase order</text>
<path d="M430 194L480 194" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M467.6 185.5L480 194L467.6 202.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M506 152H774A16 16 0 0 1 790 168V220A16 16 0 0 1 774 236H506A16 16 0 0 1 490 220V168A16 16 0 0 1 506 152Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="640" y="207" text-anchor="middle">ERP match</text>
<path d="M804 194L850 194" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M837.6 185.5L850 194L837.6 202.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M876 152H1144A16 16 0 0 1 1160 168V220A16 16 0 0 1 1144 236H876A16 16 0 0 1 860 220V168A16 16 0 0 1 876 152Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="1010" y="207" text-anchor="middle">AP manager</text>
<path d="M1174 194L1276 194" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1263.6 185.5L1276 194L1263.6 202.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1296" y="207">Paid</text>
<text x="0" y="318" font-weight="500">Services</text>
<text x="0" y="362" class="ax">No purchase order</text>
<path d="M430 326L480 326" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M467.6 317.5L480 326L467.6 334.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M506 284H774A16 16 0 0 1 790 300V352A16 16 0 0 1 774 368H506A16 16 0 0 1 490 352V300A16 16 0 0 1 506 284Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="640" y="339" text-anchor="middle">Email approval</text>
<path d="M804 326L1276 326" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1263.6 317.5L1276 326L1263.6 334.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1296" y="339">Paid</text>
[phone]
svg h=546 w=760
<text x="0" y="40" font-weight="500">Under $10,000</text>
<path d="M0 112L36 112" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M23.6 103.5L36 112L23.6 120.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M59 72H305A16 16 0 0 1 321 88V136A16 16 0 0 1 305 152H59A16 16 0 0 1 43 136V88A16 16 0 0 1 59 72Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="182" y="125" text-anchor="middle">ERP match</text>
<path d="M332 112L680 112" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M667.6 103.5L680 112L667.6 120.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="692" y="125">Paid</text>
<text x="0" y="230" font-weight="500">$10,000 or more</text>
<path d="M0 302L36 302" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M23.6 293.5L36 302L23.6 310.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M59 262H305A16 16 0 0 1 321 278V326A16 16 0 0 1 305 342H59A16 16 0 0 1 43 326V278A16 16 0 0 1 59 262Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="182" y="315" text-anchor="middle">ERP match</text>
<path d="M332 302L364 302" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M351.6 293.5L364 302L351.6 310.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M388 262H612A16 16 0 0 1 628 278V326A16 16 0 0 1 612 342H388A16 16 0 0 1 372 326V278A16 16 0 0 1 388 262Z" fill="none" stroke="var(--text)" stroke-width="4" /><text x="500" y="315" text-anchor="middle">AP manager</text>
<path d="M640 302L680 302" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M667.6 293.5L680 302L667.6 310.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="692" y="315">Paid</text>
<text x="0" y="420" font-weight="500">Services: no purchase order</text>
<path d="M0 492L36 492" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M23.6 483.5L36 492L23.6 500.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M59 452H305A16 16 0 0 1 321 468V516A16 16 0 0 1 305 532H59A16 16 0 0 1 43 516V468A16 16 0 0 1 59 452Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><text x="182" y="505" text-anchor="middle">Email approval</text>
<path d="M332 492L680 492" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M667.6 483.5L680 492L667.6 500.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="692" y="505">Paid</text>
```

</MultipleChoice>

### Deciding What Each Difference Means {/* #deciding-what-each-difference-means */}

<Picture name="sorting" />

Not every difference is a problem, and problems differ in kind. Two questions sort them. Does the difference affect a control, a step that prevents or detects an error or fraud? If it does, would the control as documented address the risk if people performed it?

| Classification | Test | Response |
|---|---|---|
| **Documentation update** | The process changed for an acceptable reason, and the risk is still covered | Update the documentation; assess and test any new control |
| **Inefficiency** | A step that adds cost or delay but no control | Eliminate, combine, or automate it |
| **Control gap** | No control addresses a risk: none was designed, the documented one was never put in place, or it would fail even if performed perfectly | Add or redesign a control |
| **Deviation** | A well-designed control is not performed, or not as designed | Enforce it; find out why and how often it was skipped |

A control gap is a deficiency in **design** and a deviation a failure in **operation**, the distinction drawn in [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md#telling-them-apart). One difference can be both: an approval given by email instead of in the system is a deviation, and if the system lets the invoice be released without it, that is a control gap too.

**Example:** Polar Inc.'s internal auditors walk through purchasing and find three differences. The flowchart requires a purchasing manager's approval for POs of \$15,000 or more, but a buyer issued a \$24,000 PO on her own authority while the manager was on leave: a **deviation**. Neither the flowchart nor the buyers look for a large purchase split into several POs under \$15,000: a **control gap**, which a monthly report of same-day POs to one vendor would close. And the flowchart shows paper requisitions, but since 2025 requisitions have been approved in ERP workflow, a stronger control: a **documentation update**.

```drawing
id: FIG-ISC-00072
# Three questions sort the differences
text: Three questions about a difference between the documents and the walkthrough. Does it affect a control? If not, it is an inefficiency. Would the control work if people performed it? If not, it is a control gap. Is it performed as designed? If not, it is a deviation. If all three answers are yes, it is a documentation update.
stairs
- Does it affect // a control? | No > Inefficiency
- Would the control // work if performed? | No > Control gap
- Is it performed // as designed? | No > Deviation
- (end) Documentation // update
```

<MultipleChoice id="MCQ-ISC-00310">

The payroll narrative at Panda Industries says that only human resources can add employees to the employee master file. An IT auditor finds that the payroll clerk, who enters hours and runs payroll, can also add them, though the change log shows that HR made every addition. How should the auditor classify this difference?

- [o] A control gap, because the restriction was never set up in the system
  > The narrative describes a restriction the system does not enforce, so there is nothing to perform and nothing to stop the clerk from adding a fictitious employee. That is a design problem, whether or not she has used the access.
- A deviation, because the clerk's role does not match the documented policy
  > A deviation is a well-designed control that was not performed. Here the control itself does not exist in the system, which is a design problem.
- A documentation update, because no unauthorized employee was ever added
  > A documentation update fits a process that changed for an acceptable reason with the risk still covered. The risk of a fictitious employee is not covered.
- No difference, because the clerk has not used the access to add employees
  > The difference lies between the documented control and the system as it is set up. Unused access is still a risk, because nothing stops it from being used.

Two questions sort a difference: does it affect a control, and would the control as documented address the risk if people performed it? Here the documented control, restricting additions to HR, was never put in place, so there is nothing to perform: a control gap, a deficiency in design. Because the payroll clerk can also enter hours and run payroll, she could add and pay a ghost employee. The clean change log shows that the gap has not been used, which matters for what to test, but it does not close the gap. The auditor would recommend removing the right from the payroll role and having someone independent review the employee master change log.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00311">

Bear Co.'s payroll supervisor reviews the payroll register before each payroll is released, as the payroll narrative says. The register shows only total hours and pay for each department, so an added employee or a changed pay rate would not stand out. How should an auditor classify this finding?

- A deviation, because the review does not work as the narrative intends
  > A deviation is a well-designed control that is not performed, or not performed as designed. The supervisor performs the review exactly as designed.
- [o] A control gap, because the review would fail even when performed
  > As designed, the review cannot detect an added employee or a changed rate. A control that would fail even when performed perfectly is a deficiency in design.
- A documentation update, because the register's format has changed
  > Nothing suggests the format changed, and a documentation update applies only when the risk is still covered. Here it is not.
- An inefficiency, because the review takes time and adds no control
  > An inefficiency is a step with no control purpose. This review is meant to be a control but is designed badly, which calls for a redesign rather than removal.

Two questions sort a finding: does it affect a control, and would the control as documented address the risk if people performed it? The supervisor's review is a control and is performed, but a register of department totals cannot reveal a ghost employee or a raised rate, so the control would fail even when performed perfectly: a control gap. The fix is a redesign, such as a report each period of changes to employee master data and pay rates, reviewed by someone independent of payroll.

</MultipleChoice>

#### Compensating Controls {/* #compensating-controls */}

<Picture name="safety-net-below" />

Before deciding how much a control gap or deviation matters, look for a **compensating control**: another control that addresses the same risk, often a detective one later in the process. A compensating control does not erase the finding. The gap or deviation is still recorded and still fixed, but the risk it leaves is lower, because an error or fraud that gets past the weakness would probably be caught elsewhere.

A control compensates only if it addresses the same risk, is performed by someone independent of the weakness (a clerk reviewing her own work catches nothing she wants hidden), and is precise enough, and frequent enough, to catch the problem the missing control would have stopped. Like any control the reviewer relies on, it must also actually operate. A quarterly comparison of total spending with the budget fails the precision test for unmatched small invoices: a \$1,250 bill for goods never received disappears inside a department's quarterly total.

**Example:** Polar Inc.'s AP clerks can change vendor records, a control gap the case below describes. A monthly review, by someone outside AP and Purchasing, of a system report listing every vendor master change, with a call to each vendor whose bank account changed, would compensate: it addresses the risk of redirected payments, it is independent, and it would catch a changed bank account within a month. The gap would still be reported and closed by fixing the clerks' roles, but until then a redirected payment would be far less likely to go unnoticed.

**Example:** **Grizzly Inc.**'s ERP system lets the clerk who enters a vendor's bill pay it too, so a clerk could make up a bill and pay it. Three other checks exist, and only the last one compensates:

| Existing check | Done by someone else? | Precise and frequent enough? |
|---|---|---|
| The clerk signs each payment | No: the clerk checks the clerk | |
| A manager compares total spending with the budget each quarter | Yes | No: a made-up bill of \$900 does not show in \$750,000 |
| The controller matches every payment to its bill each week | Yes | Yes: every payment, within a week |

<MultipleChoice id="MCQ-ISC-00312">

Kodiak Corp.'s ERP system lets the cash receipts clerk, who posts customer payments, also issue credit memos to customer accounts, so the clerk could keep a customer's check and hide the theft with a credit memo. Until the clerk's role is changed, which of the following existing controls would best compensate for this weakness?

- The clerk initials each credit memo she issues to show who prepared it
  > Initials record who issued a memo, but no one else looks at it. The clerk would not flag her own concealment.
- The controller compares each month's total sales with the budget
  > A comparison of monthly totals is far too coarse to reveal one credit memo that hides one stolen payment.
- [o] The credit manager reviews every credit memo against its support weekly
  > The review addresses the same risk, is performed by someone independent of cash receipts, and looks at each memo, so a memo with no valid support would surface within a week.
- Internal audit reviews the whole credit memo process once every three years
  > A review every three years is far too infrequent to catch a concealment in time, and it examines the process rather than each memo.

A compensating control addresses the same risk as the weakness, is performed by someone independent of it, and is precise and frequent enough to catch the error or fraud the weakness allows. A weekly review by the credit manager of every credit memo against its support meets all three tests: an unsupported memo hiding a stolen payment would surface within a week. The clerk's initials lack independence, a monthly comparison of sales with the budget lacks precision, and a review every three years comes too seldom. The weakness itself is still reported, and fixed by removing credit memo rights from the clerk's role.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00313">

Grizzly Inc.'s narrative says only human resources can change pay rates, but the payroll clerk's system role can too. Each pay period, an HR manager reviews every rate change against approved forms, and tests show that the review operated all year. How should the auditor treat the finding about the clerk's access?

- [o] Report it as a control gap whose severity the HR review lowers
  > The restriction the narrative describes was never set up in the system, a control gap. The HR review is an effective compensating control, so the gap matters less, but it is still reported and the clerk's access removed.
- Report it as a deviation, because a different control was performed
  > A deviation is a well-designed control that was not performed. Here the documented restriction was never set up, which is a problem of design.
- Report it as a documentation update that describes the HR review
  > A documentation update fits a process that changed for an acceptable reason with the risk still covered by design. The access the narrative forbids still exists.
- Close the finding, since the HR review fully covers the risk
  > A compensating control lowers the risk a weakness leaves; it does not remove the weakness. The clerk can still change pay rates, so the finding stands.

A compensating control lowers the severity of a weakness without erasing it. The clerk's ability to change pay rates is a control gap: the documented restriction does not exist in the system. The HR manager's review addresses the same risk, is independent of payroll, examines every change, and operated all year, so a raised pay rate would probably be caught within a pay period. The auditor reports the gap, takes the compensating control into account in judging how serious it is, and recommends removing the right from the clerk's role, which would prevent the problem rather than detect it.

</MultipleChoice>

### What a Walkthrough Does Not Show {/* #what-a-walkthrough-does-not-show */}

<Picture name="checklist" />

A walkthrough shows how a process works and whether a control has been implemented. It does not show that the control operated throughout a period: one invoice matched correctly in November says nothing about the other 17,999 that year. That takes testing a sample over the period, or testing an automated control along with the IT general controls that keep it from changing. A walkthrough that finds a deviation, though, already shows the control failed at least once; the next question is how often.

<MultipleChoice id="MCQ-ISC-00314">

In a walkthrough of Grizzly Inc.'s purchasing process, the auditor traces one \$32,000 purchase order and finds that the buyer issued it without the purchasing manager's approval, which the narrative requires for orders over \$25,000. The buyer says the manager was traveling that week. What should the auditor conclude from the walkthrough?

- The control operated all year apart from this one order
  > One order says nothing about the rest of the year. A walkthrough cannot show how a control operated throughout a period, in either direction.
- The control was never put in place at all, so this is a control gap
  > Nothing suggests the approval step is missing from the process; the buyer skipped it because the manager was away. Skipping a well-designed control is a deviation, not a gap.
- [o] The control failed at least once, and its frequency needs testing
  > A walkthrough that finds a deviation already shows the control failed once. The next question is how often, which takes testing a sample of large orders over the period.
- The deviation is isolated, because the buyer gave a reason for it
  > A reason explains a deviation; it does not make it isolated. The manager may travel often, and other buyers may skip the approval too.

A walkthrough shows how a process works and whether a control has been implemented; it does not show that a control operated throughout a period. Finding a deviation changes the question: the control failed at least once, so the auditor needs to know how often, by selecting orders over \$25,000 from the whole period and checking each for the manager's approval. The cause matters too. If the manager's travel regularly stalls approvals, a delegate with approval authority in the system would fix it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00315">

In a walkthrough of Bear Co.'s purchasing process, the auditor traces one \$40,000 purchase order and sees the purchasing manager's approval recorded in the ERP system before the order was issued, as the narrative requires for orders over \$25,000. Bear issued about 600 orders over \$25,000 during the year. What can the auditor conclude from the walkthrough alone?

- The approval control operated effectively all year
  > One order says nothing about the other 599. Concluding on the whole year takes testing a sample of large orders from across the period.
- The approval control is suitably designed but was bypassed
  > Nothing in the walkthrough shows a bypass. The one order traced was approved as the narrative requires.
- [o] The approval control has been implemented
  > A walkthrough shows how a process works and whether a control is in place. An approved order traced through the system shows that the approval step exists and is used.
- The approval control needs no further testing this year
  > Implementation is only the first question. Relying on the control still requires evidence that it operated throughout the period.

A walkthrough shows how a process works and whether a control has been implemented, not that it operated throughout a period. Bear's one approved order shows that the approval step exists in practice. To conclude that it operated all year, the auditor tests a sample of the 600 large orders from across the year, or, if the ERP itself blocks unapproved orders, tests that configuration along with the IT general controls that keep it from changing. Had the walkthrough found an unapproved order instead, it would already show that the control failed at least once.

</MultipleChoice>

### Process Mining {/* #process-mining */}

A walkthrough traces one transaction down each path; **process mining** looks at every transaction. Process mining software reads the **event log** that an ERP system writes as it works and rebuilds the process from it. Each event needs three fields: a **case ID** that ties the event to one transaction (an invoice number, say), the **activity** performed (invoice recorded, invoice matched, invoice approved, payment released), and a **timestamp**. Most logs also carry the user ID that performed the activity, which shows who did each step.

<Picture name="process-mining-tunnels" />

From those fields the software **discovers** the process as it actually ran: a map of every path the cases took, how many cases took each one, and how long they waited between steps. **Conformance checking** then compares each case with the documented process and lists every case that departed from it, such as invoices paid without a match, payments released before approval, or invoices approved by the user who entered them. Where a walkthrough of Polar Inc.'s accounts payable found one large invoice released by a clerk, conformance checking of a year's events would list every such invoice, with the user who released it.

Process mining sees only what the system records. An approval given by email, a spreadsheet kept on the side, or a step done on paper leaves no event, so mining complements the walkthrough rather than replacing it: the walkthrough shows how people work and why, and mining shows how often each path occurs across the whole population.

**Example:** A walkthrough at **Grizzly Inc.** shows that the clerk who enters a bill can also pay it. Did anyone ever do that? The event log answers. Here are its lines for two of the year's bills:

| Case ID | Activity | Timestamp | User |
|---|---|---|---|
| 407 | Entered | May 6, 9:05 | Clerk 4 |
| 407 | Paid | May 7, 10:30 | Clerk 7 |
| 408 | Entered | May 7, 9:12 | Clerk 4 |
| 408 | Paid | May 7, 9:18 | **Clerk 4** |

Two people handled bill 407, as the manual requires, and one clerk handled bill 408 alone. Conformance checking asks the same question of all 3,000 bills and finds 42 like bill 408. That is not proof of 42 frauds. It is a list of 42 bills whose support someone should now inspect.

```drawing
id: FIG-ISC-00800
# Mining finds every bill that one clerk handled alone
text: Grizzly Inc. had 3,000 bills in the year. For 2,958 of them, one person entered the bill and another paid it. For 42, the same clerk did both.
svg h=520
<picture name="invoice" x="200" y="310" width="250" height="250" /><text x="200" y="372" text-anchor="middle" font-weight="500">3,000 bills</text>
<path d="M350 230C460 230 460 110 570 110" fill="none" stroke="var(--road)" stroke-width="5" /><path d="M350 230C460 230 460 400 570 400" fill="none" stroke="var(--road)" stroke-width="5" />
<picture name="clerk" x="690" y="200" width="190" height="190" /><road y="120" from="810" to="960" /><picture name="signing" x="1080" y="200" width="190" height="190" /><text x="1240" y="110">Two people</text><text x="1240" y="164" font-weight="500">2,958 bills</text>
<picture name="clerk" x="690" y="490" width="190" height="190" /><road y="410" from="810" to="960" /><picture name="clerk" x="1080" y="490" width="190" height="190" /><text x="1240" y="400">The same clerk</text><text x="1240" y="454" font-weight="500">42 bills</text>
[phone]
table Who entered and who paid? | Bills
- Two people | 2,958
- The same clerk | __42__
- (total) The year's bills | 3,000
```

<MultipleChoice id="MCQ-ISC-00316">

Bear Co.'s internal auditors plan to apply process mining to the order-to-cash events recorded in Bear's ERP system. Which fields must every record in the event log contain?

- [o] A case ID, an activity, and a timestamp
  > The case ID ties each event to one transaction, the activity says what happened, and the timestamp puts the events in order. Those three are enough to rebuild the process.
- A user ID, an activity, and a document amount
  > Without a case ID the events cannot be grouped into transactions, and without a timestamp they cannot be put in order. A user ID and an amount are useful extras.
- A case ID, a customer ID, and a document amount
  > This identifies the transactions but says nothing about what happened to them or when, so no process can be rebuilt.
- A user ID, a department, and a timestamp
  > This records who acted and when, but not on which transaction or what was done, so the events cannot be linked into cases.

Process mining rebuilds a process from an event log in which each event has at least a case ID, an activity, and a timestamp. The case ID groups events into transactions (one sales order, say), the activity names each step, and the timestamps put the steps in order and measure the waits between them. User IDs, amounts, and other attributes enrich the analysis, for example by showing who performed each step, but the three core fields are what make discovery and conformance checking possible.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00317">

Kodiak Corp.'s internal auditors have completed a walkthrough of purchasing and now apply process mining to a year of purchasing events from the ERP system. Which of the following questions can process mining answer that the walkthrough could not?

- Why buyers phone some urgent orders to vendors before entering them
  > The reason for a practice comes from asking the people involved. An event log records what happened in the system, not why.
- Whether a buyer keeps a personal spreadsheet of open orders
  > A spreadsheet outside the ERP system leaves no event in its log. Only a walkthrough, by observing and asking, would find it.
- How the purchasing manager approves orders while traveling
  > If approvals are given outside the system, by email or phone, the log shows only what was entered later. The walkthrough is the way to see how they are given.
- [o] How many orders this year were issued before approval
  > Conformance checking compares every case in the log with the documented sequence, so it can count each order issued before its approval event across the whole year.

A walkthrough traces one transaction down each path and shows how people work and why; process mining reads the system's event log for every transaction and shows how often each path occurs. Only mining can count the orders issued before approval across a year, by checking each case's sequence of events against the documented process. Mining cannot see what the system does not record, such as phone calls, personal spreadsheets, and approvals given outside the system, or the reasons behind a practice, which is why the two techniques are used together.

</MultipleChoice>

---

## Choosing Improvements {/* #choosing-improvements */}

<Picture name="remove-a-step" />

Once the problems are known, the Application task asks what to change. Consider the options roughly in this order:

- **Eliminate steps.** Remove what adds nothing: a report nobody reads, a spreadsheet that duplicates the system. Confirm first that the step is not a control, and eliminate before you automate, since automating a useless step only makes it faster.
- **Configure the system you have.** Most ERP systems can capture invoice data from electronic invoices and scans, run the three-way match within a tolerance, route approvals through workflow (on a phone too), block payment until approval is recorded, and enforce segregation of duties through roles. The control then lives in the system of record, with an audit trail, under the same IT general controls as the rest of the ERP.
- **Robotic process automation (RPA).** Software bots perform repetitive, rule-based tasks through screens and files the way a person would. RPA suits stable, high-volume work between systems that cannot be connected directly, but a bot breaks when the screens it reads change, and it repeats a flawed process faithfully.
- **Outsourcing and shared services.** A service organization, or an internal shared-service center serving several business units, can cut cost through scale. The company keeps responsibility for the process.
- **System changes.** A new system, module, or interface can remove whole categories of manual work, at the price of project and [conversion](../information-systems/change-management.md#system-conversion-approaches) risk.

| Change | Controls it needs |
|---|---|
| Eliminate a step | Confirm the step was not a control; update the documentation |
| Configure the ERP | [Change management](../information-systems/change-management.md#configuration-parameters) over the configuration; roles that separate duties; tests of each automated control |
| RPA | A bot account of its own with [least privilege](../security/mitigation.md#least-privilege-zero-trust-allowlisting-and-need-to-know); change management over the bot's rules; monitoring of its output and exceptions |
| Outsource | Due diligence and service levels; a SOC 1® Type 2 report; the [complementary user entity controls](../soc-engagements/planning-and-performing-soc-engagements.md#complementary-user-entity-controls-cuecs) it assumes |
| Change systems | Project governance, testing, controls over data conversion, review after go-live |

```drawing
id: FIG-ISC-00073
# A bot works through the screens, like a clerk
text: Two ways to automate a task. With RPA, a bot reads one screen and types into the next, as a clerk would, so it breaks if a screen changes. With ERP configuration, the system captures the invoice, matches it, and records the approval, so the control stays in the system.
svg h=592
<text x="0" y="136" font-weight="500">RPA</text><text x="0" y="184" class="ax"><tspan x="0">Breaks if a</tspan><tspan x="0" dy="46">screen changes</tspan></text><picture name="monitor" x="600" y="154" width="140" height="140" /><text x="600" y="212" text-anchor="middle">Reads one screen</text><picture name="robot" x="1040" y="154" width="140" height="140" /><text x="1040" y="212" text-anchor="middle">Works like a clerk</text><picture name="monitor" x="1480" y="154" width="140" height="140" /><text x="1480" y="212" text-anchor="middle">Types into the next</text><road y="122" from="710" to="930" /><road y="122" from="1150" to="1370" />
<text x="0" y="452" font-weight="500">ERP configuration</text><text x="0" y="500" class="ax"><tspan x="0">The control stays</tspan><tspan x="0" dy="46">in the system</tspan></text><picture name="invoice" x="600" y="470" width="140" height="140" /><text x="600" y="528" text-anchor="middle">Invoice</text><picture name="database" x="1040" y="470" width="140" height="140" /><text x="1040" y="528" text-anchor="middle">Captures and matches</text><picture name="approval-seal" x="1480" y="470" width="140" height="140" /><text x="1480" y="528" text-anchor="middle">Approval recorded</text><road y="438" from="710" to="930" /><road y="438" from="1150" to="1370" />
[phone]
svg h=710 w=760
<text x="0" y="36" font-weight="500">RPA</text><text x="0" y="82" class="ax">Breaks if a screen changes</text><picture name="monitor" x="90" y="242" width="130" height="130" /><text x="90" y="290" text-anchor="middle" class="sm"><tspan x="90">Reads one</tspan><tspan x="90" dy="42">screen</tspan></text><picture name="robot" x="370" y="242" width="130" height="130" /><text x="370" y="290" text-anchor="middle" class="sm"><tspan x="370">Works like</tspan><tspan x="370" dy="42">a clerk</tspan></text><picture name="monitor" x="650" y="242" width="130" height="130" /><text x="650" y="290" text-anchor="middle" class="sm"><tspan x="650">Types into</tspan><tspan x="650" dy="42">the next</tspan></text><road y="212" from="172" to="288" /><road y="212" from="452" to="568" />
<text x="0" y="406" font-weight="500">ERP configuration</text><text x="0" y="452" class="ax">The control stays in the system</text><picture name="invoice" x="90" y="612" width="130" height="130" /><text x="90" y="660" text-anchor="middle" class="sm">Invoice</text><picture name="database" x="370" y="612" width="130" height="130" /><text x="370" y="660" text-anchor="middle" class="sm"><tspan x="370">Captures and</tspan><tspan x="370" dy="42">matches</tspan></text><picture name="approval-seal" x="650" y="612" width="130" height="130" /><text x="650" y="660" text-anchor="middle" class="sm"><tspan x="650">Approval</tspan><tspan x="650" dy="42">recorded</tspan></text><road y="582" from="172" to="288" /><road y="582" from="452" to="568" />
```

<MultipleChoice id="MCQ-ISC-00318">

Bear Co. plans to outsource payroll processing to a service organization, which will calculate pay, file payroll tax returns, and send direct deposits. Bear's management, and its external auditor, want to rely on the provider's controls over payroll throughout the year. Which of the following reports should Bear obtain from the provider?

- A SOC 1® Type 1 report on the design of the provider's controls as of a date
  > A Type 1 report covers only the design and implementation of controls as of a date. Relying on controls throughout the year requires evidence that they operated effectively over a period.
- [o] A SOC 1® Type 2 report on the provider's controls over a period
  > A SOC 1® report covers controls relevant to user entities' financial reporting, and a Type 2 report adds tests of their operating effectiveness over a period, which reliance on the payroll controls needs.
- A SOC 2® Type 2 report on the provider's security and availability controls
  > SOC 2® reports address the Trust Services categories, such as security and availability, not controls relevant to financial reporting. Payroll expense and liabilities call for a SOC 1® report.
- A SOC 3® report on the provider's controls, for general distribution
  > A SOC 3® report is a general-use summary of a SOC 2® examination. It covers the Trust Services categories, not financial reporting, and gives no detailed tests of controls.

Outsourcing moves the process but not the responsibility for it. For a process that feeds the financial statements, such as payroll, Bear needs a SOC 1® report, which covers controls relevant to financial reporting, and a Type 2 report, which adds tests of operating effectiveness over a period rather than design as of a date. Bear must also perform the complementary user entity controls the report assumes, such as approving the pay changes it sends to the provider and reviewing each payroll register, and it should monitor the provider's service levels.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00319">

Kodiak Corp. is considering robotic process automation (RPA) for four tasks. For which of the following tasks is RPA best suited?

- Deciding which disputed customer charges deserve a credit
  > Judging disputes calls for case-by-case judgment. A bot follows fixed rules and cannot weigh the facts of each dispute.
- Matching invoices to purchase orders, which the ERP's own match can do
  > When the system of record can do the work itself, configuring it is better than adding a bot to maintain. The control then lives in the ERP, with its audit trail.
- Keying data from a vendor portal whose screens change every month
  > A bot reads screens the way a person does, so it breaks when the screens change. Monthly changes would mean constant rework.
- [o] Copying daily rates from a carrier's site that offers no interface
  > The task is repetitive, rule-based, and stable, and it moves data between systems that cannot be connected directly, which is the work RPA suits.

RPA bots perform repetitive, rule-based tasks through screens and files the way a person would, and they suit stable, high-volume work between systems that cannot be connected directly. They are poor choices for work that needs judgment, for screens that change often, and for work the system of record can do itself, where configuring the ERP keeps the control in the system with its audit trail. Even a well-chosen bot needs controls of its own: its own least-privilege account, change management over its rules, and monitoring of its output and exceptions.

</MultipleChoice>

### Comparing Costs and Benefits {/* #comparing-costs-and-benefits */}

<Picture name="keying-hours-cost" />

Suppose Polar Inc. wants to cut the cost of entering and matching its 18,000 invoices a year. Done by hand as documented, entry takes 5 minutes an invoice and the match 6 more: 3,300 hours a year, or \$132,000 at \$40 an hour. Three options are on the table:

- **A. RPA.** A bot performs the match. 85% of invoices match, and clerks work the other 225 a month at 6 minutes each and still key every invoice: 1,770 hours a year. The bot costs \$20,000 to build and \$12,000 a year.
- **B. ERP configuration.** The ERP's invoice-capture module reads electronic invoices and scanned PDFs, and its own match runs on every invoice. Clerks check the captured data (1 minute an invoice) and work the same exceptions: 570 hours a year. Setup costs \$40,000, and the module \$18,000 a year.
- **C. Outsourcing.** A provider enters and matches invoices at \$4.00 each (\$72,000 a year). Polar keeps 240 hours a year of oversight: exceptions, the vendor master file, and the provider's SOC 1® report. The move costs \$15,000.

| Option | Annual cost | Annual saving | One-time cost | 3-year net benefit |
|---|---:|---:|---:|---:|
| Manual, as documented | \$132,000 | | | |
| A. RPA | \$82,800 | \$49,200 | \$20,000 | \$127,600 |
| B. ERP configuration | \$40,800 | \$91,200 | \$40,000 | \$233,600 |
| C. Outsourcing | \$81,600 | \$50,400 | \$15,000 | \$136,200 |

Annual cost is clerk hours at \$40 plus the option's fees; the 3-year net benefit is three years of savings less the one-time cost. All three pay back within six months (A in 4.9, B in 5.3, C in 3.6), so payback does not decide. Option B saves the most, and it alone captures each invoice once and keeps the match, the approval, and their evidence in the ERP system. Option A leaves the keying and adds a bot to maintain that does what the ERP can do itself. Option C saves less and makes Polar depend on a provider whose controls it must still monitor. Exam questions rarely turn on arithmetic alone: the best answer usually removes the root cause and keeps the control in the system of record, with the new controls the change requires.

```drawing
id: FIG-ISC-00074
# The costliest setup is the furthest ahead after a year
text: The net benefit of Polar Inc.'s three options over three years, after the one-time cost. ERP configuration starts lowest, at -$40,000, and ends highest, at $233,600. Outsourcing goes from -$15,000 to $136,200, and RPA from -$20,000 to $127,600.
chart h=560 x=0..3 y=-50000..250000:50000 $ right=240 xt="0 Setup, 1 Year 1, 2 Year 2, 3 Year 3"
- line gray 0,-20000 1,29200 2,78400 3,127600 at=2.2,30000 ;; RPA
- line dark 0,-15000 1,35400 2,85800 3,136200 ;; Outsourcing
- line green 0,-40000 1,51200 2,142400 3,233600 at=1.35,190000 ;; ERP configuration
[phone]
chart h=560 x=0..3 y=-100000..300000:100000 $ right=30 xt="0 Setup, 3 Year 3"
- line gray 0,-20000 1,29200 2,78400 3,127600 at=1.9,-20000 ;; RPA
- line dark 0,-15000 1,35400 2,85800 3,136200 at=0.05,130000 to=0.3 ;; Outsourcing
- line green 0,-40000 1,51200 2,142400 3,233600 at=0.7,250000 ;; ERP configuration
```

<MultipleChoice id="MCQ-ISC-00320">

Grizzly Inc.'s accounts payable clerks key and match 12,000 vendor invoices a year, worth about \$9,600,000, at 8 minutes an invoice and \$45 an hour. Grizzly is considering its ERP system's invoice-capture module. With it, clerks would check the captured data at 1 minute an invoice and resolve the 15% of invoices that fail the automatic match at 6 minutes each. The module costs \$30,000 to set up and \$12,000 a year. What is the module's 3-year net benefit?

- [o] \$98,700
  > Today the work takes 1,600 hours, or \$72,000 a year. With the module it takes 380 hours (\$17,100) plus the \$12,000 fee, or \$29,100. Three years of \$42,900 savings, less the \$30,000 setup cost, is \$98,700.
- \$123,000
  > This leaves out the 1,800 invoices that fail the match and the 180 hours a year spent resolving them, which overstates each year's saving by \$8,100.
- \$128,700
  > This is three years of savings without subtracting the \$30,000 setup cost.
- \$134,700
  > This leaves out the module's \$12,000 annual fee, so each year's saving is \$54,900 instead of \$42,900.

| Item | Hours a year | Annual cost |
|---|---:|---:|
| Today: 12,000 invoices × 8 minutes | 1,600 | \$72,000 |
| Check captured data: 12,000 × 1 minute | 200 | 9,000 |
| Resolve exceptions: 1,800 × 6 minutes | 180 | 8,100 |
| Module fee | | 12,000 |
| With the module | 380 | \$29,100 |

The annual saving is \$72,000 - \$29,100 = \$42,900, so the 3-year net benefit is 3 × \$42,900 - \$30,000 = \$98,700, and the setup cost pays back in about 8.4 months. The invoice value does not enter the calculation. Beyond the numbers, the module captures each invoice once and keeps the match in the system of record, but it needs controls of its own: change management over its tolerance and matching rules, and someone who works the exception queue.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00321">

Panda Industries spends \$120,000 a year to process vendor invoices by hand. It is comparing two improvements:

| Option | One-time cost | Annual cost after the change |
|---|---:|---:|
| RPA bot | \$10,000 | \$80,000 |
| ERP invoice-capture module | 60,000 | 50,000 |

Which option has the shorter payback period, and which has the higher 3-year net benefit, respectively?

- ERP invoice-capture module; ERP invoice-capture module
  > The module saves more each year (\$70,000 against \$40,000), but its \$60,000 cost takes about 10.3 months to recover, against 3 months for the bot. A larger saving does not mean a faster payback.
- ERP invoice-capture module; RPA bot
  > This reverses both comparisons. The bot pays back faster (3 months against about 10.3), and the module's 3-year net benefit is higher (\$150,000 against \$110,000).
- [o] RPA bot; ERP invoice-capture module
  > The bot recovers its \$10,000 from \$40,000 of annual savings in 3 months, against about 10.3 months for the module. Over three years, though, the module nets \$150,000 against the bot's \$110,000.
- RPA bot; RPA bot
  > The bot's low cost gives it the faster payback, but its smaller annual saving leaves it behind over three years: \$110,000 against the module's \$150,000.

| Option | Annual saving | Payback | 3-year net benefit |
|---|---:|---:|---:|
| RPA bot | \$40,000 | 3.0 months | \$110,000 |
| ERP invoice-capture module | 70,000 | 10.3 months | 150,000 |

Each annual saving is \$120,000 less the option's annual cost. Payback is the one-time cost divided by the annual saving (\$10,000 ÷ \$40,000 × 12 = 3.0 months; \$60,000 ÷ \$70,000 × 12 = 10.3 months), and the 3-year net benefit is three years of savings less the one-time cost. Payback measures only how fast the one-time cost comes back and ignores everything after that, so the two measures can disagree. When both options pay back within a year, the net benefit and the qualitative questions, such as whether the change removes the root cause and keeps the control in the system of record, decide; here both favor the module.

```drawing
id: FIG-ISC-00374
# The bot is ahead at first, and the module passes it
text: The net benefit of each option over three years, after its one-time cost. The RPA bot goes from -$10,000 to $30,000, $70,000, and $110,000. The ERP module goes from -$60,000 to $10,000, $80,000, and $150,000, so it passes the bot in the second year.
chart h=520 x=0..3 y=-100000..150000:50000 $ right=280 xt="0 Start, 1 Year 1, 2 Year 2, 3 Year 3"
- line gray 0,-10000 1,30000 2,70000 3,110000 ;; RPA bot
- line green 0,-60000 1,10000 2,80000 3,150000 ;; ERP module
[phone]
chart h=520 x=0..3 y=-100000..150000:50000 $ right=30 xt="0 Start, 3 Year 3"
- line gray 0,-10000 1,30000 2,70000 3,110000 at=0.05,55000 ;; RPA bot
- line green 0,-60000 1,10000 2,80000 3,150000 at=0.9,125000 ;; ERP module
```

</MultipleChoice>

#### Benefits Beyond Clerk Time {/* #benefits-beyond-clerk-time */}

<Picture name="early-discount-saved" />

The comparison above counts only clerk hours and fees, but a faster, better-controlled process often brings other benefits that can be measured. The largest is often **early-payment discounts**. Terms of 2/10, net 30 offer a 2% discount for paying within 10 days of the invoice date instead of 30, so an invoice that takes two weeks to approve loses the discount. Others are duplicate and erroneous payments avoided, late-payment fees no longer charged, and staff time freed for other work, though saved hours become a cash saving only if the work, or the cost of the staff, actually goes away.

Count a benefit only if it follows from the change and can be estimated reasonably, and count it for every option that produces it.

**Example:** Panda Industries buys \$500,000 a month from vendors whose terms are 2/10, net 30. Approval takes about 15 days, so Panda takes almost no discounts. A workflow change that let it pay 80% of those invoices within 10 days would earn \$500,000 × 12 × 80% × 2% = \$96,000 a year in discounts, a benefit that can outweigh the saving in clerk time and belongs in the comparison beside it.

<MultipleChoice id="MCQ-ISC-00322">

Grizzly Inc. buys \$600,000 a month from vendors whose terms are 2/10, net 30. Its approval process takes about 18 days, so Grizzly now takes no discounts. An ERP workflow module would let Grizzly pay 75% of those invoices within 10 days and would save 200 clerk hours a year at \$40 an hour. The module costs \$25,000 to set up and \$9,000 a year. What is the module's 3-year net benefit?

- (\$28,000)
  > This counts only the clerk time saved against the fee and the setup cost. The module's main benefit is the discounts, \$108,000 a year.
- \$272,000
  > This leaves out the \$8,000 a year of clerk time the module saves.
- [o] \$296,000
  > Discounts of \$108,000 plus clerk time of \$8,000, less the \$9,000 fee, give \$107,000 a year. Three years is \$321,000, less the \$25,000 setup cost.
- \$404,000
  > This assumes every invoice is paid within the discount period. Only 75% will be, so the discounts are \$108,000 a year, not \$144,000.

| Item | Annual amount |
|---|---:|
| Discounts: \$600,000 × 12 × 75% × 2% | \$108,000 |
| Clerk time: 200 hours × \$40 | 8,000 |
| Module fee | (9,000) |
| Net annual benefit | \$107,000 |

Three years of \$107,000 is \$321,000; less the \$25,000 setup cost, the 3-year net benefit is \$296,000. Counted on clerk time alone, the module would look like a loss of \$28,000, which is why benefits beyond clerk time belong in the comparison.

</MultipleChoice>

### Blocking and Warning Controls {/* #blocking-and-warning-controls */}

<Picture name="barrier-or-bump" />

Configuring a control in the ERP system raises a design choice: should the system **block** the transaction or only **warn** the user? A blocking control, often called a hard stop, will not let the transaction go on until the condition is met, such as refusing to release an invoice over \$10,000 until the manager's approval is recorded. A warning control, or soft stop, shows a message that the user can acknowledge before carrying on, such as a notice that an invoice's vendor, amount, and date match an invoice already recorded.

Warnings have their place where legitimate exceptions are common and a block would stop good work: a vendor may really send two invoices for the same amount on the same day. But a warning is only as strong as the review of the overrides. Each warning control needs a log of who passed each warning and when, and a regular review of that log by someone independent of the users who passed the warnings. A block needs less follow-up, provided no one can get around it: a block that a user's role can override is in effect a warning without a review. That is what the Polar Inc. case below shows, where the system was meant to block release without approval but the clerks' role allowed an override.

```drawing
id: FIG-ISC-00075
# A warning is only as strong as the review behind it
text: Two designs for a control in the ERP system. A block, or hard stop, makes the release wait until the manager approves. A warning, or soft stop, lets the clerk go on anyway, so the override has to be logged, and someone else has to review the log.
svg h=592
<text x="0" y="136" font-weight="500">Block</text><text x="0" y="184" class="ax">A hard stop</text><picture name="clerk" x="600" y="154" width="140" height="140" /><text x="600" y="212" text-anchor="middle">Clerk</text><picture name="closed-door" x="1040" y="154" width="140" height="140" /><text x="1040" y="212" text-anchor="middle">The release waits</text><picture name="boss" x="1480" y="154" width="140" height="140" /><text x="1480" y="212" text-anchor="middle">The manager approves</text><road y="122" from="710" to="930" /><road y="122" from="1150" to="1370" />
<text x="0" y="452" font-weight="500">Warning</text><text x="0" y="500" class="ax">A soft stop</text><picture name="clerk" x="600" y="470" width="140" height="140" /><text x="600" y="528" text-anchor="middle">Clerk goes on anyway</text><picture name="logbook" x="1040" y="470" width="140" height="140" /><text x="1040" y="528" text-anchor="middle">The override is logged</text><picture name="second-partner-review" x="1480" y="470" width="140" height="140" /><text x="1480" y="528" text-anchor="middle"><tspan x="1480">Someone else</tspan><tspan x="1480" dy="46">reviews the log</tspan></text><road y="438" from="710" to="930" /><road y="438" from="1150" to="1370" />
[phone]
svg h=660 w=760
<text x="0" y="36" font-weight="500">Block, a hard stop</text><picture name="clerk" x="90" y="206" width="130" height="130" /><text x="90" y="254" text-anchor="middle" class="sm">Clerk</text><picture name="closed-door" x="370" y="206" width="130" height="130" /><text x="370" y="254" text-anchor="middle" class="sm"><tspan x="370">The release</tspan><tspan x="370" dy="42">waits</tspan></text><picture name="boss" x="650" y="206" width="130" height="130" /><text x="650" y="254" text-anchor="middle" class="sm"><tspan x="650">The manager</tspan><tspan x="650" dy="42">approves</tspan></text><road y="176" from="172" to="288" /><road y="176" from="452" to="568" />
<text x="0" y="386" font-weight="500">Warning, a soft stop</text><picture name="clerk" x="90" y="556" width="130" height="130" /><text x="90" y="604" text-anchor="middle" class="sm"><tspan x="90">Clerk goes</tspan><tspan x="90" dy="42">on anyway</tspan></text><picture name="logbook" x="370" y="556" width="130" height="130" /><text x="370" y="604" text-anchor="middle" class="sm"><tspan x="370">The override</tspan><tspan x="370" dy="42">is logged</tspan></text><picture name="second-partner-review" x="650" y="556" width="130" height="130" /><text x="650" y="604" text-anchor="middle" class="sm"><tspan x="650">Someone else</tspan><tspan x="650" dy="42">reviews it</tspan></text><road y="526" from="172" to="288" /><road y="526" from="452" to="568" />
```

<MultipleChoice id="MCQ-ISC-00323">

When a new invoice's amount and date match an earlier invoice from the same vendor, Bear Co.'s ERP system shows a warning that the AP clerk can acknowledge before posting the invoice. Which of the following additional controls does this design most need?

- A second warning when the clerk acknowledges the first one
  > A second message is still answered by the same clerk. It adds a click, not an independent review.
- Training for clerks on reading each warning before posting
  > Training helps clerks judge warnings, but the clerk who passes a warning is still the only one who sees it.
- A monthly reconciliation of the AP subledger to the general ledger
  > A duplicate invoice is recorded in both ledgers, so they still agree. The reconciliation cannot find it.
- [o] An independent review of a report of overridden warnings
  > A warning is only as strong as the review of its overrides. Someone independent of the clerks reviewing each override would find a duplicate posted in error or on purpose.

A warning control lets the user carry on, so it depends on the review of overrides. A warning suits Bear's duplicate check, since a vendor may send two genuine invoices for the same amount on the same day, but each override should be logged and reviewed by someone independent of the clerks, who confirms that each invoice passed was not a duplicate. A second warning or more training still leaves the clerk as the only check, and a subledger reconciliation cannot detect a duplicate that is recorded in both ledgers.

</MultipleChoice>

---

## Case: Polar Inc. Purchase to Pay {/* #case-polar-inc-purchase-to-pay */}

In November 2026, Polar Inc.'s internal audit team, joined by an IT auditor, walks through accounts payable to reconcile the process to its documentation and recommend improvements. Try the reconciliation yourself before reading the solution.

### The Documented Process {/* #the-documented-process */}

Polar Inc.'s narrative, last revised in February 2025, reads:

> 1. The vendor master team in Purchasing sets up vendors and changes vendor details, including bank accounts, after verifying the vendor's tax ID and calling the vendor back at a number already on file. AP staff have view-only access to the vendor master file.
> 2. Buyers issue approved POs in the ERP system. Receiving records a receipt against the PO when goods arrive.
> 3. Vendors email invoices to the AP mailbox. An AP clerk keys each invoice into the ERP system.
> 4. The clerk performs a three-way match of every invoice against the PO and the receipt. Differences over 2% go back to the buyer.
> 5. Invoices over \$10,000 route through ERP workflow to the AP manager, who approves them in the ERP system. An invoice cannot be released for payment without the required approval.
> 6. Each Thursday the ERP system prints checks for invoices due. The controller reviews the check register and signs each check, and AP mails the checks.
> 7. The senior accountant reconciles the AP subledger to the general ledger each month.

The flowchart in the same file, with a box for each group in place of columns:

```mermaid
%% FIG-ISC-00076
flowchart TB
    subgraph PUR["Purchasing"]
        P1["Set up or<br/>change vendor"] --> VM[("Vendor<br/>master")]
        P2["Issue PO,<br/>record receipt"] --> PR[("POs and<br/>receipts")]
    end
    subgraph AP["AP clerk"]
        A1@{ shape: doc, label: "Vendor<br/>invoice" } --> A2@{ shape: sl-rect, label: "Key invoice<br/>into ERP" }
        A2 --> A3["Three-way<br/>match, every<br/>invoice"]
        A3 --> A4{"Over<br/>$10,000?"}
    end
    subgraph MGT["AP manager and controller"]
        M1["Manager<br/>approves<br/>in ERP"]
        M2[\"Controller<br/>signs check"/]
        M2 --> M3@{ shape: doc, label: "Check to<br/>vendor" }
    end
    VM --> A2
    PR --> A3
    A4 -->|Yes| M1
    M1 --> M2
    A4 -->|No| M2
    MGT@{ titlePosition: bottom-center }
```

<MultipleChoice id="MCQ-ISC-00324">

Polar Inc.'s narrative describes its accounts payable process in seven steps. Which of the following steps is designed to prevent an AP clerk from redirecting a vendor's payments to her own bank account?

- [o] Step 1, under which only the vendor master team changes vendor details
  > Bank accounts are kept in the vendor master file. Step 1 leaves changes to the vendor master team, so an AP clerk cannot change where a vendor's payments go.
- Step 4, under which the clerk matches every invoice to the PO and receipt
  > The match compares quantities and prices. It does not look at where the payment will go, so a changed bank account passes it.
- Step 5, under which the AP manager approves invoices over \$10,000
  > The manager approves the invoice, not the vendor's bank details, and invoices of \$10,000 or less need no approval at all.
- Step 7, under which the AP subledger is reconciled to the general ledger
  > Payments sent to a redirected account are still recorded in both ledgers, so the reconciliation would agree.

The risk of redirected payments sits in the vendor master file, where bank accounts are kept, so the control must sit there too: changes made only by the vendor master team, not by the clerks who handle invoices. That keeps the duty of changing whom Polar pays apart from recording and releasing invoices. A walkthrough would then test whether the ERP system's access rights enforce the design.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00325">

Polar Inc. documents accounts payable in a narrative and a flowchart. The flowchart follows each vendor invoice from its entry in the ERP system to the check that pays it. Which of the following controls, all described in the narrative, has no natural place on the flowchart?

- The three-way match of every invoice
  > The match happens to each invoice as it passes, so the flowchart shows it as a step, fed by the purchase order and receipt data.
- The AP manager's approval of invoices over \$10,000
  > The approval acts on single invoices, so the flowchart shows it after a decision symbol that asks whether the invoice is over \$10,000.
- The controller's signature on each check
  > The signature is part of making each payment, so the flowchart shows it as a manual operation, followed by the check to the vendor.
- [o] The monthly reconciliation of the AP subledger
  > The reconciliation compares whole ledgers once a month. It does not travel with any one invoice, so only the narrative describes it.

A flowchart follows each transaction: its documents, inputs, processing, decisions, and approvals. A control that runs apart from that flow, such as a monthly reconciliation of the subledger to the general ledger, has no natural place on it, so only the narrative records it. That is why a narrative fills in what diagrams leave out, and why the first step of a walkthrough lists every step, document, system, and control the documentation describes, whichever document describes it.

</MultipleChoice>

### The Walkthrough Notes {/* #the-walkthrough-notes */}

<Picture name="clerk-private-list" />

The team traced a \$14,600 invoice from Ursa Packaging LLC and a \$1,250 invoice from Kodiak Freight on November 17-19, 2026:

1. Invoices arrive as PDFs. The clerk first logs each one in a shared spreadsheet, the "AP log" (vendor, invoice number, PO, amount, due date), then keys the same fields into the ERP system: about 3 minutes for the log and 5 for the ERP. She says the log "is how we know what came in." No one else uses it; the ERP's open-invoice report shows the same fields.
2. For the Ursa Packaging invoice, the clerk opened the ERP match screen; quantities and prices agreed with the PO and receipt. For the Kodiak Freight invoice, she confirmed a PO number existed and posted it without matching. The clerks match only invoices over \$5,000, a practice the AP manager agreed to informally in 2025 when volume grew. In October, 1,200 of the 1,500 invoices were \$5,000 or less, totaling \$1.8 million; the other 300 totaled \$6.0 million.
3. The clerk sets up new vendors herself "when Purchasing is backed up." The ERP access listing shows the AP clerk role can create and change vendor records. The October change log shows 38 vendor master changes, 11 by AP clerks, including 2 changes to vendors' bank accounts.
4. The Ursa Packaging invoice needed the manager's approval, but the ERP shows the clerk released it. The manager had replied "OK to pay" to her email; he approves by email when away from his desk, and she then uses an override her role allows. Of October's 120 invoices over \$10,000, the ERP shows the manager's approval on 78 and a clerk's user ID on 42.
5. Asked to observe check signing, the controller said Polar stopped writing checks in March 2026 and pays every vendor by ACH. Each Thursday a treasury analyst exports the ERP's payment file to a shared folder and uploads it to the bank portal, where the treasurer approves the batch (the bank requires a second user). The team observed the November 19 run. No one compares the portal's batch total with the ERP payment proposal.
6. The October reconciliation of the AP subledger to the general ledger was prepared, reviewed, and agreed.

<MultipleChoice id="MCQ-ISC-00326">

Polar Inc.'s narrative says that the controller signs each check. A walkthrough finds that Polar stopped writing checks in March and now pays vendors by ACH: a treasury analyst uploads each payment file to the bank portal, where the treasurer approves it. How should the team classify this difference?

- A deviation, because the controller no longer signs checks
  > A deviation is a control that should have been performed and was not. The checks no longer exist, so there is nothing for the controller to sign.
- A control gap, because payments are no longer approved by anyone
  > Payments are still approved: the treasurer approves each file in the bank portal after the analyst uploads it.
- [o] A documentation update, because a new process replaced the old one
  > The process changed for an acceptable reason, and a new approval covers the payment risk, so the documentation must be updated and the new control assessed and tested.
- An inefficiency, because uploading the file adds a step to the process
  > An inefficiency is a step with no control purpose. The upload and the treasurer's approval are how payments are now made and approved.

A documented control can disappear for a good reason. Here the process it controlled is gone, because Polar stopped writing checks. The treasurer's approval of a file that someone else uploads replaces the controller's signature, so the payment risk is still covered and the difference is a documentation update: the narrative must be rewritten for ACH. That does not end the work. The new control was never documented, so the team should assess and test it, including whether the file could be changed before it is uploaded.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00327">

Polar Inc.'s narrative says that the AP clerk keys each vendor invoice into the ERP system. A walkthrough team sees the clerk first spend about 3 minutes logging each invoice in a shared "AP log" spreadsheet, which no one else uses, and then key it into the ERP system. The ERP system's open-invoice report shows the same fields as the log. How should the team classify the logging?

- [o] An inefficiency, because the log adds time but serves no control
  > The log takes about 3 minutes an invoice, no one else uses it, and the ERP's open-invoice report shows the same fields. A step that adds cost but no control is an inefficiency.
- A deviation, because the narrative does not mention the spreadsheet
  > A deviation is a well-designed control that is not performed, or not as designed. The clerk still keys every invoice into the ERP; the log is an extra step, not a skipped control.
- A control gap, because the spreadsheet keeps payables data outside the ERP
  > The ownerless copy is a risk worth removing, but no control is missing: the ERP remains the record of payables, and dropping the log loses nothing.
- A documentation update, because the clerk relies on the log to track invoices
  > A documentation update fits a process that changed for an acceptable reason. The log duplicates the ERP's report, so the response is to stop it, not to document it.

Two questions sort a difference: does it affect a control, and would the control as documented address the risk if performed? The log affects no control. It repeats fields the ERP already holds and shows in its open-invoice report, no one else uses it, and it costs about 3 minutes an invoice. That makes it an inefficiency, a document created but never used, and the response is to eliminate it. Its ownerless copy of payables data, which can disagree with the ERP, is one more reason to stop.

</MultipleChoice>

### Solution: The Reconciliation {/* #solution-the-reconciliation */}

| # | Documented | Observed | Classification |
|---:|---|---|---|
| 1 | Clerk keys each invoice into the ERP (step 3) | Clerk keys each invoice into a spreadsheet, then the ERP | Inefficiency |
| 2 | Three-way match of every invoice (step 4) | Match only over \$5,000: 80% of invoices, 23.1% of value, unmatched | Deviation |
| 3 | Only the vendor master team changes vendors (step 1) | AP clerks can and do change vendors, including bank accounts | Control gap |
| 4 | Manager approves invoices over \$10,000 in the ERP; no release without it (step 5) | Approval by email; clerk releases by override (42 of 120 in October) | Deviation and control gap |
| 5 | Controller signs checks (step 6) | No checks since March 2026; ACH batch approved in bank portal | Documentation update |
| 6 | Monthly AP reconciliation (step 7) | Performed as documented | No difference |

**1. Spreadsheet log.** A habit, and a document created but never used. It costs 75 clerk hours a month (900 hours, or \$36,000, a year) and keeps an ownerless copy of payables data that can disagree with the ERP. It is not a control, so dropping it loses nothing. **Recommendation:** stop the log and use the ERP report; then capture invoices directly (option B) so that no one keys them.

**2. Partial match.** A well-designed control is skipped for 80% of invoices by count and 23.1% by value, about \$21.6 million a year if October is typical. Matching every invoice by hand would take 150 hours a month; skipping the small ones cut that to 30, but no one approved the change or assessed its risk. Polar may pay for goods never received, and a fictitious invoice kept under \$5,000 is never compared with a receipt. **Recommendation:** turn on the ERP's automatic match for every PO invoice, with a tolerance and an exception queue. At an 85% match rate the exceptions take 22.5 hours a month, less than the 30 spent today matching a fifth of the invoices.

**3. Vendor master access.** The narrative says AP is view-only, but the ERP roles were never set up that way, so the described control does not exist and there is nothing to perform: a control gap rather than a deviation. And the clerks use the access. A clerk who can add a vendor or change its bank account, and also record and release its invoices, could pay a fictitious vendor or redirect a real vendor's payments to herself. The two October bank changes need follow-up now: confirm each with the vendor at an independently obtained number. **Recommendation:** remove vendor master rights from AP roles, route every change through the vendor master team and its callback, have someone outside AP and Purchasing review the monthly change report, and run the vendor and employee address match from [SQL Joins and Query Review](./sql-joins-and-query-review.md#string-functions).

**4. Email approval.** For 42 of 120 large invoices (35%), the system names a clerk as approver, so the approval cannot be shown or tested from system data: a deviation. The override is a control gap, because a large invoice could be paid with no approval at all. The cause is practical: the manager travels, and approving in the ERP requires a desk login. **Recommendation:** enable mobile approval in ERP workflow, remove the override from clerk roles, and have the controller review a monthly report of large invoices released without the manager's approval.

**5. Check signing.** The documented control is gone because the process it controlled is gone. Dual approval in the bank portal is a reasonable replacement, so the finding is out-of-date documentation, but the new control has never been assessed, and it has a weakness: the file sits in a shared folder where it could be altered, and nobody agrees the batch to the ERP. **Recommendation:** rewrite step 6 and the flowchart for ACH, agree the batch's count and total to the ERP proposal before the treasurer approves (or send the file from the ERP to the bank over a secured connection), restrict the folder, and test the new controls.

Difference 6 is a reminder to record what agrees as well as what does not.

```drawing
id: FIG-ISC-00077
# Skipping 80% of the invoices skipped 23% of the value
text: Polar Inc.'s three-way match in October, by count and by value. Of 1,500 invoices, 20% were matched and 80% were not. Those skipped were $5,000 or less, so they hold 23.1% of the value, and the matched ones hold 76.9%.
stack max=100 By count: 1,500 invoices
- green 20 20% ;; Matched
- gray 80 80% ;; Not matched
stack max=100 By value
- green 76.9 76.9% ;; Matched
- gray 23.1 23.1% ;; Not matched
```

<MultipleChoice id="MCQ-ISC-00328">

Under Kodiak Corp.'s narrative, the controller approves manual journal entries over \$50,000 in the ERP system before they post. When traveling, she approves them by email, and the senior accountant posts them with an override his ERP role allows. How should a walkthrough team classify the emailed approvals and the override, respectively?

- Control gap; control gap
  > The override is a control gap, but the approval itself is a sound control. Performing it by email rather than in the system is a deviation.
- Control gap; deviation
  > This reverses the two. The approval control is well designed but was performed by email, and the override is the flaw in the design.
- [o] Deviation; control gap
  > Approving by email instead of in the system is a well-designed control not performed as designed. The override lets an entry post with no approval at all, a flaw in the design.
- Deviation; deviation
  > The emailed approvals are a deviation, but the override is not a failure to perform a control. It is a hole in the design that lets a large entry post unapproved.

One difference can be both a deviation and a control gap. The documented approval is a sound control, so approving by email instead of in the ERP is a deviation: the approval leaves no evidence in the system and cannot be tested from system data. The override is a control gap, because the system lets a large entry post whether or not anyone approved it. The fixes match the two findings: let the controller approve in the ERP while traveling, for example through mobile workflow approval, remove the override from the accountant's role, and review a report of large entries posted without the controller's approval in the system.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00329">

Grizzly Inc.'s AP clerks match only invoices over \$3,000 to the purchase order and receiving record, an informal practice that no one approved. In June, which management says was a typical month, Grizzly recorded 1,400 invoices: 1,000 of \$3,000 or less, totaling \$900,000, and 400 over \$3,000, totaling \$5,100,000. If June is typical, what value of invoices goes unmatched each year?

- \$900,000
  > This is one month's unmatched value. The question asks for a year.
- [o] \$10,800,000
  > The 1,000 small invoices total \$900,000 a month, and twelve typical months give \$10,800,000 paid without a match.
- \$61,200,000
  > This is the value matched each year (\$5,100,000 × 12), the invoices over \$3,000, not the value that skips the match.
- \$72,000,000
  > This is the total value of all invoices for a year (\$6,000,000 × 12), matched and unmatched together.

The extent of a deviation is measured by count and by value. By count, 1,000 of 1,400 invoices, about 71%, skip the match; by value, \$900,000 of \$6,000,000, or 15%. Over a year, \$900,000 × 12 = \$10,800,000 is paid with no comparison to a receipt, so Grizzly could pay for goods it never received, and a fictitious invoice kept at \$3,000 or less would never be matched. Turning on the ERP's automatic match for every invoice, with a tolerance and an exception queue, would end the deviation, since the clerks would no longer choose which invoices to match.

</MultipleChoice>

### The Improved Process {/* #the-improved-process */}

```mermaid
%% FIG-ISC-00078
flowchart TB
    subgraph PUR["Purchasing"]
        VM[("Vendor<br/>master")]
        PR[("POs and<br/>receipts")]
    end
    subgraph ERP["ERP system"]
        I0@{ shape: doc, label: "E-invoice<br/>or PDF" } --> C1["Capture<br/>invoice data"]
        C1 --> C2["Match every<br/>invoice"]
        C2 --> G1{"Match?"}
        G1 -->|Yes| G2{"Over<br/>$10,000?"}
        C3["Send ACH<br/>file to bank"]
    end
    subgraph APC["AP clerk"]
        X1["Resolve<br/>exception"]
    end
    subgraph APR["Approvers"]
        M1["Manager<br/>approves<br/>in ERP"]
        M2["Treasurer<br/>approves in<br/>bank portal"]
    end
    VM --> C1
    PR --> C2
    G2 -->|Yes| M1
    M1 --> C3
    G2 -->|No| C3
    C3 --> M2
    G1 -->|No| X1
    X1 --> C2
    APC@{ titlePosition: bottom-center }
```

<Picture name="straight-through-invoice" />

Compare it with the documented flowchart. The manual input symbol is gone, because invoice data is captured once. The match has moved from the clerk's lane to the ERP lane and covers every invoice, leaving the clerk only the exceptions. Approvals stay in the system, and the check has become an ACH file approved by a second person at the bank. The vendor master stays in Purchasing, as designed; the ERP roles now enforce it.

The numbers support the change. The clerks now spend 230 hours a month on this work (75 on the log, 125 on ERP entry, 30 on matching), less than the documented 275 only because 120 hours of matching are skipped. The improved process takes 47.5 hours and matches every invoice. With the module's \$18,000 a year, it costs \$40,800 a year against \$110,400 today, a saving of \$69,600 that repays the \$40,000 setup in about 7 months. [Enterprise and Accounting Information Systems](../information-systems/enterprise-and-accounting-information-systems.md#improving-the-performance-of-an-ais) covers the same kinds of change from the AIS side.

```drawing
id: FIG-ISC-00079
# Clerk hours fall from 230 a month to 47.5
text: From the 230 clerk hours a month that Polar Inc.'s accounts payable takes today to the 47.5 of the improved process. Dropping the spreadsheet log saves 75 hours, capturing invoices instead of keying them saves 100, and the automatic match saves 7.5.
bridge
- (start) Today | 230
- No spreadsheet log | -75
- Invoices captured | -100
- Automatic match | -7.5
- (total) Improved | 47.5
[phone]
table
- Clerk hours a month today | 230
- No spreadsheet log | -75
- Invoices captured | -100
- Automatic match | -7.5
- (total) Improved process | 47.5
```

<MultipleChoice id="MCQ-ISC-00330">

Polar Inc.'s improved process moves the three-way match from the AP clerk to the ERP system, which matches every invoice automatically within a 2% tolerance and sends the rest to an exception queue. Which of the following new controls does this change require?

- [o] Change management over the match's tolerance and rules
  > Once the match is automated, whoever can change its tolerance or rules can change which invoices pass. Changes need approval, testing, and a record, under the ERP's IT general controls.
- A callback to the vendor before any bank account change
  > The callback belongs to the control over the vendor master file, which Polar needs whether or not the match is automated.
- The AP manager's approval of invoices over \$10,000
  > Approval of large invoices was required before the change and stays in place. Automating the match does not create this need.
- A monthly reconciliation of the AP subledger to the ledger
  > The reconciliation was performed before the change and still is. It does not address the new risk that the automated match is altered.

Every improvement needs controls of its own. Configuring the ERP to match invoices moves the control from a person to the system, where it runs the same way every time, but only as long as its configuration stays as approved. So Polar needs change management over the tolerance and matching rules, roles that restrict who can change them, tests of the automated match, and someone who works the exception queue. The other three controls were needed before the change and are still needed after it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00331">

Polar Inc.'s flowchart of accounts payable shows the vendor master file in Purchasing's box, but a walkthrough finds that AP clerks can create and change vendor records in the ERP system, including bank accounts. After Polar improves the process, its new flowchart still shows the file in Purchasing's box. How does the improved process deal with the finding?

- The vendor master file moves into the ERP system's box
  > The improved flowchart leaves the vendor master in Purchasing. Moving a symbol on a diagram would change nothing about who can edit the file.
- The AP clerk now handles vendor changes as exceptions
  > The clerk's lane holds only match exceptions. Giving AP any part in vendor changes would recreate the conflict.
- The treasurer approves vendor changes in the bank portal
  > The treasurer approves payment batches in the bank portal, not changes to vendor records in the ERP.
- [o] ERP roles now limit vendor changes to Purchasing
  > The documented design was always right; the system never enforced it. Removing vendor master rights from AP roles makes the ERP match the diagram.

A diagram shows who is supposed to do what; system access decides who can. Polar's documented design already kept the vendor master in Purchasing, but the ERP roles let AP clerks create and change vendors, a control gap no flowchart could show. The improved process keeps the design and enforces it: AP roles lose vendor master rights, every change goes through the vendor master team, with a callback to the vendor, and someone outside AP and Purchasing reviews the monthly change report. That is why a walkthrough inspects the access listing as well as the flowchart.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| Walkthroughs | Trace a transaction; compare each step, document, person, and tool with the documentation |
| Classifying differences | Documentation update, inefficiency, control gap (design), or deviation (operation) |
| Walkthrough limits | Shows implementation, not operating effectiveness over a period |
| Improvements | Eliminate, then configure, automate, outsource, or change systems; each change needs its own controls |
| Costs and benefits | Compare annual savings, one-time cost, and multi-year net benefit; prefer the change that fixes the root cause |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00035 */} A walkthrough of **Cub Supply Inc.**'s sales process finds four differences from the narrative. Classify each.
   - (a) The narrative says the credit manager reviews orders over a customer's credit limit before entry; the ERP now blocks them and routes them to her for approval in the system.
   - (b) The narrative says the warehouse compares each order with the packing slip; on two of three days observed, it shipped without comparing.
   - (c) Neither the narrative nor practice compares shipments in the warehouse system with invoices in the ERP.
   - (d) Billing clerks file a printed copy of each invoice that no one retrieves; the ERP keeps an image.

2. {/* #PRB-ISC-00036 */} After walking one invoice through Polar Inc.'s improved process, the AP manager says the automated match "is now operating effectively." Is that supported?

3. {/* #PRB-ISC-00037 */} **Grizzly Inc.** runs an RPA bot that posts approved vendor invoices under the AP supervisor's user ID and password, which can also approve invoices and change vendor records. What is wrong, and what controls should the bot have?

4. {/* #PRB-ISC-00038 */} **Kodiak Partners** reviews 2,000 expense reports a month by hand, at 9 minutes each and \$45 an hour. A bot could approve compliant reports and send the other 20% to reviewers, for \$30,000 to build and \$15,000 a year. What are the annual saving, the payback period, and the 3-year net benefit, and what else matters?

:::tip[Answers]

1. (a) **Documentation update**; test the system's block. (b) **Deviation**; find out how often the comparison is skipped. (c) **Control gap**; nothing ensures every shipment is billed. (d) **Inefficiency**; stop printing.

2. **No.** A walkthrough shows design and implementation at a point in time. For an automated control, test its configuration (tolerance, coverage of every PO invoice, restricted overrides) and the IT general controls, such as change management and access, that keep it unchanged over the period, and confirm that someone works the exception queue.

3. The logs cannot tell the bot's actions from the supervisor's, the bot can approve invoices and change vendors though it only needs to post, and the supervisor's password sits in the bot's script. The bot needs its own user ID with **least privilege**, credentials in a secured vault, change management over its rules, and monitoring of its output and exceptions.

4. Today: 2,000 × 9 minutes = 300 hours a month, or 3,600 hours and \$162,000 a year. With the bot: 400 reports, 60 hours a month, or 720 hours (\$32,400) plus \$15,000, for \$47,400. The **annual saving is \$114,600**, **payback about 3.1 months** (\$30,000 ÷ \$114,600 × 12), and the **3-year net benefit \$313,800** (3 × \$114,600 - \$30,000). Also consider whether the policy rules are stable enough to automate, whether the expense system could do the checks itself, the bot's own controls, and sampling of auto-approved reports, which no longer get a human review.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00332">

During a walkthrough of Panda Industries' payroll process, the reviewer finds that the monthly reconciliation of the payroll clearing account was prepared, reviewed, and approved exactly as the narrative describes. How should the reviewer treat this step in the reconciliation table?

- Leave it out, because the table records only differences
  > The table compares every documented step with what was observed. A step left out cannot be told apart from one that was never examined.
- [o] Record it as agreeing, with the evidence inspected
  > Recording what agrees, with the evidence seen, shows that the step was examined and found as documented, which completes the comparison.
- Classify it as a documentation update to confirm the narrative
  > A documentation update applies when the process has changed. This step has not changed, so the narrative needs nothing.
- Classify it as an inefficiency, since it raised no exceptions
  > A reconciliation that finds nothing is still a control. Finding no exceptions does not take away a step's control purpose.

A reconciliation compares every documented step, document, person, and tool with what was observed, so the result covers each step, not only the differences. A step that agrees is recorded as no difference, with the evidence inspected. Leaving it out would make a step that agreed look the same as one that was never examined. Agreement in a walkthrough shows that the step has been implemented; whether it operated all year still takes testing over the period.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00333">

Kodiak Corp.'s accounts payable team prints a 40-page vendor aging report each week and delivers copies to five managers. Asked about it, none of the managers uses the report, and none relies on it for any approval or review. The IT team proposes a software bot that would email the report automatically each week. What should Kodiak do?

- [o] Stop producing the report
  > The report is used by no one and serves no control, so the best change is to eliminate it. Automating a useless step only makes it faster.
- Have the bot email the report each week
  > This automates a step that adds nothing, and it adds a bot to maintain and control. Eliminate before you automate.
- Outsource preparing the report to a provider
  > Outsourcing moves the work and adds a provider to oversee, all for a report no one uses.
- Print the report monthly instead of weekly
  > Printing less often cuts the cost, but it still pays for a report no one uses.

Improvements are considered roughly in order: eliminate, then configure, automate, outsource, or change systems. A report no one reads is a document never used, and because the managers do not rely on it for any approval or review, it is not a control, so eliminating it loses nothing. Automating it, outsourcing it, or printing it less often all keep paying for something no one needs, and the bot would add an account and a set of rules that need controls of their own.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00334">

Grizzly Inc. is replacing its accounts payable system and will move 3,200 open vendor invoices, totaling \$4.6 million, from the old system to the new one over a weekend. Which of the following controls best addresses the risk that invoices are lost or changed in the move?

- Approval of the conversion plan by the project steering committee
  > Approving the plan is part of project governance, but it does not show whether the invoices arrived intact.
- Training for AP clerks on the new system before it goes live
  > Training prepares the clerks to use the system. It does not check the data moved into it.
- [o] Agreement of the invoices' count and total to the old system
  > Comparing the number of invoices and their total in the new system with the same figures from the old one shows whether invoices were lost, duplicated, or changed in amount in the move.
- Restriction of access to the new system by user role
  > Role-based access controls who can use the new system, not whether the converted data is complete and accurate.

A system change needs project governance, testing, controls over data conversion, and a review after go-live. The risk named here lies in the conversion: invoices dropped, duplicated, or altered as they move. Agreeing the record count and total amount loaded into the new system to the same figures from the old system, 3,200 invoices and \$4.6 million, shows whether anything was lost or changed; a hash total of invoice numbers, or a comparison invoice by invoice, adds detail and catches errors that happen to offset. Plan approval, training, and access restrictions are needed too, but none of them would detect a missing invoice.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00335">

Polar Inc. outsources the entry and matching of its vendor invoices to a service provider at \$4.00 an invoice. Which of the following tasks stays with Polar's own staff?

- Keying each vendor invoice into the provider's system
  > The provider enters the invoices; that is the work Polar pays \$4.00 an invoice for.
- Matching each invoice to its purchase order and receipt
  > Matching is also part of the outsourced work.
- [o] Reviewing the provider's SOC 1® report
  > Polar keeps responsibility for the process, so it evaluates the provider's controls through the SOC 1® report and performs the user controls the report assumes, along with handling exceptions and the vendor master file.
- Issuing the opinion in the provider's SOC 1® report
  > The opinion belongs to the service auditor, an independent CPA firm the provider engages. Polar uses the report; it does not prepare it.

Outsourcing moves the work but not the responsibility. The provider enters and matches invoices for \$4.00 each, but Polar keeps the oversight: resolving exceptions, maintaining the vendor master file, and reviewing the provider's SOC 1® report, including the complementary user entity controls it expects Polar to perform. The hours that takes are a cost of outsourcing, on top of the provider's fees. The report itself comes from the provider and its service auditor, who issues the opinion.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00336">

To process vendor invoices, Bear Co. can have an RPA bot key and match them in its ERP system or use the ERP system's own module to capture and match them. Both options have the same 3-year net benefit and pay back within six months. Which of the following considerations should decide between them?

- Which option recovers its one-time cost sooner
  > Both pay back within six months, so a difference of a few weeks says little, and payback ignores everything after the cost is recovered.
- Which option requires the smaller one-time outlay
  > The one-time cost is already in the 3-year net benefit, which is the same for both.
- Which option charges the lower fee each year
  > Annual fees are already in the 3-year net benefit, which is the same for both.
- [o] Which option removes the root cause, the keying
  > The module captures each invoice once and keeps the match, with its evidence, in the system of record. The bot leaves the keying in place, done by software, and adds a bot to maintain and control.

When the numbers tie, the qualitative questions decide, and the main one is whether a change removes the root cause and keeps the control in the system of record. Keying data that already exists electronically is the root cause of the cost and the errors. The bot keeps the keying, merely moving it to software that reads screens and breaks when they change, and it adds a bot account and rules that need their own controls. The ERP module captures each invoice once and keeps the match and its evidence in the ERP system. Payback, one-time cost, and annual fees are already reflected in the equal net benefits and short payback periods.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00337">

A walkthrough of accounts payable at Polar Inc. finds the four departures below from the documented process. Internal auditors then apply process mining to a year of events from the ERP system, including its log of vendor master changes. Which departure leaves no trace in the ERP system's event log?

- Clerks skip the match on invoices of \$5,000 or less
  > The log would show each of these invoices posted with no match event, so conformance checking would list them.
- [o] Clerks log each invoice in a shared spreadsheet first
  > The spreadsheet sits outside the ERP system, so logging an invoice in it leaves no event in the ERP's log. Only observation found it.
- Clerks release large invoices by override without approval
  > Each release under a clerk's user ID, with no approval event by the manager, would appear in the log.
- Clerks create and change vendor records, bank accounts included
  > The ERP's change log records each vendor master change and the user who made it, so the clerks' changes would surface.

Process mining sees only what the ERP system records. Three of these differences leave events: invoices posted without a match event, releases under a clerk's user ID with no manager approval, and vendor master changes made by clerks, all of which conformance checking or a query of the change log would list across the whole year. The spreadsheet is outside the system, so nothing in the ERP's log shows it; a walkthrough finds it by watching the clerks and asking what they do. That is why mining complements a walkthrough rather than replacing it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00338">

A treasury analyst at Polar Inc. exports the ERP system's payment file to a shared folder and uploads it to the bank portal, where the treasurer approves the batch. No one compares it with the ERP's payment proposal. Which of the following controls best addresses the risk that a payment is added or an amount changed in the folder?

- [o] Agreeing the batch's count and total to the ERP proposal
  > The comparison ties what the bank will pay back to what the ERP proposed, so a payment added or an amount changed in the folder would show as a difference before the treasurer approves.
- Having the treasurer also approve each invoice in the ERP
  > Invoice approval happens before the payment file exists, so it cannot detect a change made to the file afterward.
- Having a second analyst upload the file each week
  > A second person moving the same file compares nothing, so an altered file would be uploaded just the same.
- Reconciling the AP subledger to the ledger each month
  > Both ledgers record the payments the ERP proposed, so they would still agree with each other after the file was altered.

Between the ERP export and the bank upload, the payment file sits in a shared folder, where a payment could be added or an amount changed. The treasurer's approval in the portal would then approve the altered batch, because nothing ties it back to what the ERP proposed. Agreeing the batch's record count and total to the ERP's payment proposal before approval closes that gap. The case also recommends restricting the folder, or sending the file from the ERP to the bank over a secured connection, which removes the exposure altogether; a bank account number changed in the file with no change in amount would need those stronger measures, since the count and total would still agree.

```drawing
id: FIG-ISC-00375
# The file is open to change between two systems
text: The payment file goes from the ERP system, which proposed the payments, to a shared folder that is open to changes, then to the bank portal, where the treasurer approves the batch. A line from the bank portal back to the ERP shows the control: agree the count and the total.
svg h=384 w=1540
<picture name="database" x="150" y="160" width="150" height="150" />
<picture name="filing-cabinet" x="560" y="160" width="150" height="150" />
<picture name="bank" x="970" y="160" width="150" height="150" />
<picture name="signing" x="1380" y="160" width="150" height="150" />
<road y="105" from="247" to="463" />
<road y="105" from="657" to="873" />
<road y="105" from="1067" to="1283" />
<text x="150" y="210" text-anchor="middle"><tspan x="150">ERP: the payments</tspan><tspan x="150" dy="42">it proposed</tspan></text>
<text x="560" y="210" text-anchor="middle"><tspan x="560">Shared folder:</tspan><tspan x="560" dy="42">open to changes</tspan></text>
<text x="970" y="210" text-anchor="middle"><tspan x="970">Bank portal:</tspan><tspan x="970" dy="42">the uploaded file</tspan></text>
<text x="1380" y="210" text-anchor="middle"><tspan x="1380">Treasurer:</tspan><tspan x="1380" dy="42">approves the batch</tspan></text>
<path d="M970 272L970 322L150 322L150 272" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M141.5 284.4L150 272L158.5 284.4" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="560" y="368" text-anchor="middle" font-weight="500" fill="var(--green-text)">Agree the count and the total</text>
[phone]
svg h=338 w=760
<picture name="database" x="90" y="126" width="116" height="116" />
<picture name="filing-cabinet" x="290" y="126" width="116" height="116" />
<picture name="bank" x="490" y="126" width="116" height="116" />
<picture name="signing" x="680" y="126" width="116" height="116" />
<road y="86" from="162" to="218" />
<road y="86" from="362" to="418" />
<road y="86" from="562" to="608" />
<text x="90" y="172" class="sm" text-anchor="middle"><tspan x="90">ERP</tspan><tspan x="90" dy="40">proposal</tspan></text>
<text x="290" y="172" class="sm" text-anchor="middle"><tspan x="290">Shared</tspan><tspan x="290" dy="40">folder</tspan></text>
<text x="490" y="172" class="sm" text-anchor="middle"><tspan x="490">Bank</tspan><tspan x="490" dy="40">portal</tspan></text>
<text x="680" y="172" class="sm" text-anchor="middle"><tspan x="680">Treasurer</tspan><tspan x="680" dy="40">approves</tspan></text>
<path d="M490 230L490 276L90 276L90 230" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M81.5 242.4L90 230L98.5 242.4" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="290" y="322" text-anchor="middle" font-weight="500" fill="var(--green-text)">Agree the count and the total</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00339">

Polar Inc.'s ERP system captures 1,500 invoices a month. A clerk spends 1 minute checking each invoice's data and 6 minutes on each invoice that fails the automatic match, a total of 47.5 hours a month at an 85% match rate. At a 95% match rate, how many clerk hours a month would the process take?

- 7.5 hours
  > This counts only the 75 exceptions. The clerk still checks the captured data on all 1,500 invoices.
- 15.0 hours
  > This is the reduction from 47.5 hours, not the hours that remain.
- 25.0 hours
  > This counts only the checking of captured data and leaves out the 75 invoices that still fail the match.
- [o] 32.5 hours
  > Checking 1,500 invoices at 1 minute each takes 25 hours, and 75 exceptions at 6 minutes each take 7.5 hours, for 32.5 hours a month.

The clerk's time has two parts. Checking captured data takes 1,500 × 1 minute = 25 hours a month, whatever the match rate. Exceptions depend on it: at 95%, 5% of 1,500 = 75 invoices fail the match, and 75 × 6 minutes = 7.5 hours. The total is 32.5 hours, down from 47.5 hours at 85% (225 exceptions, 22.5 hours). Improving the purchase order data upstream so that fewer invoices fail is the same root-cause fix that a rework loop calls for.

```drawing
id: FIG-ISC-00376
# A better match rate cuts only the exceptions
text: Bars to compare. At an 85% match rate: 47.5 hours a month: 25 hours (checking every invoice) and 22.5 hours (225 exceptions). At a 95% match rate: 32.5 hours a month: 25 hours (checking every invoice) and 7.5 hours (75 exceptions).
stack max=47.5 At an 85% match rate: 47.5 hours a month
- gray 25 25 hours ;; Checking every invoice
- green 22.5 22.5 hours ;; 225 exceptions
stack max=47.5 At a 95% match rate: __32.5 hours__ a month
- gray 25 25 hours ;; Checking every invoice
- green 7.5 7.5 hours ;; 75 exceptions
```

</MultipleChoice>
