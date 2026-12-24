---
chapter: isc-reconciling-and-improving-processes
---

## walkthrough
title: Walkthrough
section: the-walkthrough

Walkthrough

???

Following **a real transaction through the process from start to finish**, from initiation through processing, recording, and reporting, and comparing each step with the documentation. Trace one transaction for each significant variation, such as a small and a large invoice.

## inquiry-alone
title: Inquiry in a walkthrough
section: the-walkthrough

Walkthrough: why inquiry is not enough

???

People describe a process **the way it is supposed to work**. **Observation and inspection** of the evidence (the document, the screen, the log, the approval) show what actually happens.

## four-classifications
title: Classifying process differences
section: deciding-what-each-difference-means

Documented vs. observed process: four classifications

???

- **Documentation update:** the process changed for an acceptable reason, and the risk is still covered.
- **Inefficiency:** a step that adds cost or delay but no control.
- **Control gap:** no control addresses a risk.
- **Deviation:** a well-designed control is not performed, or not as designed.

## control-gap-vs-deviation
title: Control gap vs. deviation
section: deciding-what-each-difference-means

Control gap vs. deviation

???

- **Control gap: design.** Add or redesign a control.
- **Deviation: operation.** Enforce the control, and find out why and how often it was skipped.

A documented control that was never put in place, or that would fail even if performed perfectly, is a gap.

## classify-process-differences
title: Classifying walkthrough findings
section: deciding-what-each-difference-means

Classify each walkthrough finding:

1. Documented bank reconciliations skipped in two months
2. No credit memo review, on paper or in practice

???

1. **Deviation:** a well-designed control was not performed.
2. **Control gap:** no control addresses the risk.

## differences-that-weaken-no-control
title: Differences that weaken no control
section: deciding-what-each-difference-means

Classify each walkthrough difference:

1. Retyping a report the system produces
2. Stronger system approval replaced a paper one

???

1. **Inefficiency:** a step that adds cost or delay but no control.
2. **Documentation update:** the process changed for an acceptable reason, and the risk is still covered.

## gap-and-deviation-together
title: Email approval with a system override
section: deciding-what-each-difference-means

ERP approval done by email, clerk can release anyway: classify

???

**Both a deviation and a control gap.** Approving by email is a well-designed control not performed as designed. A system that can release the invoice without the approval fails to address the risk of an unapproved payment.

## compensating-control-conditions
title: Requirements for a compensating control
section: compensating-controls

Compensating control: what must be true of it

???

1. It addresses the **same risk**.
2. It is performed by someone **independent** of the weakness.
3. It is **precise and frequent enough** to catch the problem.
4. It **actually operates**.

## compensating-control-effect
title: Effect of a compensating control
section: compensating-controls

Compensating control works: is the gap still reported?

???

**Yes.** A compensating control does not erase the finding, which is still recorded and still fixed. It lowers the risk that remains until then, because an error or fraud would probably be caught elsewhere.

## three-way-match
title: Three-way match
section: the-documented-process

Three-way match

???

Comparing the **vendor's invoice** with the **purchase order** and the **receiving record** before payment.

It stops payment for goods that were never ordered or never received, or that were billed at the wrong price or quantity.

## compensating-control-scenario
title: Budget review as a compensating control
section: compensating-controls

No three-way match: does a quarterly budget review compensate?

???

**No.** It is **not precise enough**. A \$900 bill for goods never received disappears inside a department's quarterly total.

## walkthrough-limits
title: Limits of a walkthrough
section: what-a-walkthrough-does-not-show

Walkthrough shows one proper approval: supports what?

???

It supports the **design and that the control has been implemented**. It does not show the control **operated throughout the period**. That takes testing a sample over the period, or, for an automated control, testing it along with the IT general controls that keep it from changing.

## event-log-fields
title: Event log fields for process mining
section: process-mining

Process mining: three fields each event needs

???

1. **Case ID:** ties the event to one transaction, such as an invoice number.
2. **Activity:** what was performed, such as "invoice approved".
3. **Timestamp:** when it happened.

Most logs also carry the user ID of whoever performed it.

## discovery-vs-conformance
title: Discovery vs. conformance checking
section: process-mining

Process mining: discovery vs. conformance checking

???

- **Discovery:** a map of the process as it actually ran, with every path the cases took, how many took each, and the waits between steps.
- **Conformance checking:** a list of every case that departed from the documented process, such as payments released before approval.

## mining-vs-walkthrough
title: Process mining vs. a walkthrough
section: process-mining

Process mining vs. a walkthrough

???

It covers **every transaction**, so it shows how often each path occurs. It misses **whatever the system does not record**, such as an approval by email or a spreadsheet kept on the side.

The two complement each other: the walkthrough shows how people work and why.

## testing-an-automated-match
title: Testing an automated match
section: what-a-walkthrough-does-not-show

Automated match, one invoice walked through: three more tests

???

1. Its **configuration**: the tolerance, coverage of every PO invoice, and restricted overrides.
2. The **IT general controls**, such as change management and access, that keep it unchanged.
3. That someone **works the exception queue**.

## order-of-improvements
title: Order of improvement options
section: choosing-improvements

Five process improvements, in order to consider

???

1. Eliminate steps.
2. Configure the system you have.
3. Robotic process automation (RPA).
4. Outsourcing and shared services.
5. System changes.

Before eliminating a step, confirm that it is not a control. Eliminate before automating, since automating a useless step only makes it faster.

## saving-payback-net-benefit
title: Saving, payback, and net benefit
section: comparing-costs-and-benefits

Matching by hand costs \$40,000 a year. Bot: \$8,000 a year plus a \$7,000 yearly fee, \$12,500 to build.

Annual saving, payback, and 3-year net benefit?

???

- **Annual saving: \$25,000** (\$40,000 - \$8,000 - \$7,000).
- **Payback: 6 months** (\$12,500 ÷ \$25,000 × 12).
- **3-year net benefit: \$62,500** (3 × \$25,000 - \$12,500).

## choosing-among-options
title: Choosing among improvement options
section: comparing-costs-and-benefits

Best of several fast-payback process changes: what marks it?

???

It **removes the root cause and keeps the control in the system of record**, with the new controls the change requires. A bot that repeats what the ERP system can do itself leaves the cause in place and adds something to maintain.

## early-payment-discount-benefit
title: Benefit from early-payment discounts
section: benefits-beyond-clerk-time

\$200,000 a month on 2/10, net 30, no discounts taken. Faster approval would pay 75% in time.

Annual benefit?

???

**\$36,000.** \$200,000 × 12 × 75% × 2%.

Count a benefit only if it follows from the change and can be estimated reasonably, and count it for every option that produces it.

## blocking-vs-warning
title: Blocking vs. warning controls
section: blocking-and-warning-controls

Blocking vs. warning control

???

- **Blocking** (hard stop): the transaction cannot go on until the condition is met.
- **Warning** (soft stop): the user can acknowledge a message and carry on.

## reviewing-warning-overrides
title: Making a warning control effective
section: blocking-and-warning-controls

Effective warning control: two requirements

???

1. A **log** of who passed each warning and when.
2. A **regular review of the log** by someone independent of those users.

## bot-with-borrowed-login
title: Bot using a supervisor's login
section: choosing-improvements

Posting bot uses the AP supervisor's login: three problems

???

1. The logs **cannot tell the bot from the supervisor**.
2. The bot can **approve invoices and change vendors**, though it only needs to post.
3. The supervisor's **password sits in the bot's script**.

## partial-match-by-count-and-value
title: Match skipped on small invoices
section: solution-the-reconciliation

Three-way match skipped under \$2,000: 900 of 1,200 invoices, \$500,000 of \$2,500,000.

Unmatched share by count and by value, and fraud risk?

???

**75% by count and 20% by value.** The company may pay for goods never received, and a fictitious invoice kept under \$2,000 is never compared with a receipt.
