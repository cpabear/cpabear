---
chapter: isc-reconciling-and-improving-processes
---

## walkthrough
title: Walkthrough
section: the-walkthrough

What is a walkthrough, and how are the transactions for it chosen?

???

Following **a real transaction through the process from start to finish**, from initiation through processing, recording, and reporting, and comparing each step with the documentation. Trace one transaction for each significant variation, such as a small and a large invoice.

## inquiry-alone
title: Inquiry in a walkthrough
section: the-walkthrough

Why is asking people how they perform a process not enough, and what else does a walkthrough need?

???

People describe a process **the way it is supposed to work**. **Observation and inspection** of the evidence (the document, the screen, the log, the approval) show what actually happens.

## four-classifications
title: Classifying process differences
section: deciding-what-each-difference-means

What four classifications sort the differences between a documented process and the observed one?

???

- **Documentation update:** the process changed for an acceptable reason, and the risk is still covered.
- **Inefficiency:** a step that adds cost or delay but no control.
- **Control gap:** no control addresses a risk.
- **Deviation:** a well-designed control is not performed, or not as designed.

## control-gap-vs-deviation
title: Control gap vs. deviation
section: deciding-what-each-difference-means

Which is a deficiency in design and which a failure in operation: a control gap or a deviation? What is the response to each?

???

- **Control gap: design.** Add or redesign a control.
- **Deviation: operation.** Enforce the control, and find out why and how often it was skipped.

A documented control that was never put in place, or that would fail even if performed perfectly, is a gap.

## classify-process-differences
title: Classifying walkthrough findings
section: deciding-what-each-difference-means

A walkthrough finds two problems with controls. Classify each.

1. Documented bank reconciliations were skipped in two months.
2. No one, on paper or in practice, reviews credit memos.

???

1. **Deviation:** a well-designed control was not performed.
2. **Control gap:** no control addresses the risk.

## differences-that-weaken-no-control
title: Differences that weaken no control
section: deciding-what-each-difference-means

A walkthrough finds two differences that leave no risk uncovered. Classify each.

1. Staff retype a report the system already produces.
2. A stronger system approval has replaced a paper one.

???

1. **Inefficiency:** a step that adds cost or delay but no control.
2. **Documentation update:** the process changed for an acceptable reason, and the risk is still covered.

## gap-and-deviation-together
title: Email approval with a system override
section: deciding-what-each-difference-means

Policy requires a manager to approve large invoices in the ERP system. The manager approves by email instead, and the system lets a clerk release the invoice. How is the difference classified?

???

**Both a deviation and a control gap.** Approving by email is a well-designed control not performed as designed. A system that can release the invoice without the approval fails to address the risk of an unapproved payment.

## compensating-control-conditions
title: Requirements for a compensating control
section: compensating-controls

What must be true of another control before it compensates for a control gap or deviation?

???

1. It addresses the **same risk**.
2. It is performed by someone **independent** of the weakness.
3. It is **precise and frequent enough** to catch the problem.
4. It **actually operates**.

## compensating-control-effect
title: Effect of a compensating control
section: compensating-controls

If a compensating control works, is the control gap still reported?

???

**Yes.** A compensating control does not erase the finding, which is still recorded and still fixed. It lowers the risk that remains until then, because an error or fraud would probably be caught elsewhere.

## compensating-control-scenario
title: Budget review as a compensating control
section: compensating-controls

Small invoices are paid without a three-way match. Management compares each department's quarterly spending with its budget. Does that compensate?

???

**No.** It is **not precise enough**. A \$900 bill for goods never received disappears inside a department's quarterly total.

## walkthrough-limits
title: Limits of a walkthrough
section: what-a-walkthrough-does-not-show

A walkthrough shows a manager properly approving one invoice in November. What does that support about the control, and what does it not support?

???

It supports the **design and that the control has been implemented**. It does not show the control **operated throughout the period**. That takes testing a sample over the period, or, for an automated control, testing it along with the IT general controls that keep it from changing.

## event-log-fields
title: Event log fields for process mining
section: process-mining

What three fields must each event in a log have for process mining?

???

1. **Case ID:** ties the event to one transaction, such as an invoice number.
2. **Activity:** what was performed, such as "invoice approved".
3. **Timestamp:** when it happened.

Most logs also carry the user ID of whoever performed it.

## discovery-vs-conformance
title: Discovery vs. conformance checking
section: process-mining

In process mining, what does discovery produce, and what does conformance checking produce?

???

- **Discovery:** a map of the process as it actually ran, with every path the cases took, how many took each, and the waits between steps.
- **Conformance checking:** a list of every case that departed from the documented process, such as payments released before approval.

## mining-vs-walkthrough
title: Process mining vs. a walkthrough
section: process-mining

What can process mining do that a walkthrough cannot, and what does it miss?

???

It covers **every transaction**, so it shows how often each path occurs. It misses **whatever the system does not record**, such as an approval by email or a spreadsheet kept on the side.

The two complement each other: the walkthrough shows how people work and why.

## credit-limit-check-now-automated
title: Credit limit review moved into ERP
section: deciding-what-each-difference-means

The narrative says the credit manager reviews orders over a credit limit before entry. The ERP system now blocks those orders until the manager approves them. How is this classified, and what should be tested?

???

**Documentation update.** The risk is still covered, by a stronger control. Update the narrative, and **test the system's block**.

## packing-slip-check-skipped
title: Packing slips not compared
section: deciding-what-each-difference-means

Cub Supply's narrative says the warehouse compares each order with its packing slip. On two of three days observed, it shipped without comparing. How is this classified, and what comes next?

???

**Deviation.** The control is well designed but was not performed. Enforce it, and find out **why and how often** it is skipped.

## shipments-never-compared
title: Shipments not compared with invoices
section: deciding-what-each-difference-means

Neither the narrative nor the staff compare shipments in the warehouse system with invoices in the ERP system. How is this classified, and what is the risk?

???

**Control gap.** Nothing ensures that **every shipment is billed**.

## testing-an-automated-match
title: Testing an automated match
section: what-a-walkthrough-does-not-show

After walking one invoice through a new automated three-way match, a manager says the match "is operating effectively". What three things must still be tested or confirmed?

???

1. Its **configuration**: the tolerance, coverage of every PO invoice, and restricted overrides.
2. The **IT general controls**, such as change management and access, that keep it unchanged.
3. That someone **works the exception queue**.

## order-of-improvements
title: Order of improvement options
section: choosing-improvements

Five ways to improve a process are outsourcing, a new system, configuring the existing ERP system, robotic process automation, and eliminating steps. In roughly what order should they be considered?

???

1. Eliminate steps.
2. Configure the system you have.
3. Robotic process automation (RPA).
4. Outsourcing and shared services.
5. System changes.

Before eliminating a step, confirm that it is not a control. Eliminate before automating, since automating a useless step only makes it faster.

## when-rpa-fits
title: Robotic process automation
section: choosing-improvements

What kind of work suits robotic process automation (RPA), and what are its two weaknesses?

???

**Stable, high-volume, rule-based work** between systems that cannot be connected directly.

1. A bot breaks when the screens it reads change.
2. It repeats a flawed process faithfully.

## controls-over-a-bot
title: Controls over a software bot
section: choosing-improvements

What three controls does a robotic process automation (RPA) bot need?

???

1. **A bot account of its own with least privilege**, not a borrowed employee login.
2. **Change management** over the bot's rules.
3. **Monitoring** of its output and exceptions.

## controls-when-outsourcing
title: Controls when outsourcing a process
section: choosing-improvements

Bear Co. outsources invoice processing to a service organization. Who is responsible for the process, and what should Bear obtain and put in place?

???

**Bear keeps responsibility.** It needs:

1. Due diligence and service levels.
2. The provider's **SOC 1 Type 2 report**.
3. The **complementary user entity controls** that the report assumes Bear performs.

## saving-payback-net-benefit
title: Saving, payback, and net benefit
section: comparing-costs-and-benefits

Matching invoices by hand costs Grizzly Inc. \$40,000 a year. A bot would cut that to \$8,000, plus a \$7,000 annual fee, and cost \$12,500 to build. What are the annual saving, the payback period, and the 3-year net benefit?

???

- **Annual saving: \$25,000** (\$40,000 - \$8,000 - \$7,000).
- **Payback: 6 months** (\$12,500 ÷ \$25,000 × 12).
- **3-year net benefit: \$62,500** (3 × \$25,000 - \$12,500).

## choosing-among-options
title: Choosing among improvement options
section: comparing-costs-and-benefits

When several process changes all pay back quickly, what usually marks the best one?

???

It **removes the root cause and keeps the control in the system of record**, with the new controls the change requires. A bot that repeats what the ERP system can do itself leaves the cause in place and adds something to maintain.

## early-payment-discount-benefit
title: Benefit from early-payment discounts
section: benefits-beyond-clerk-time

Panda Industries buys \$200,000 a month on terms of 2/10, net 30 and takes no discounts. Faster approval would let it pay 75% of the invoices within 10 days. What is the annual benefit?

???

**\$36,000.** \$200,000 × 12 × 75% × 2%.

Count a benefit only if it follows from the change and can be estimated reasonably, and count it for every option that produces it.

## blocking-vs-warning
title: Blocking vs. warning controls
section: blocking-and-warning-controls

In an ERP system, how does a blocking control differ from a warning control?

???

- **Blocking** (hard stop): the transaction cannot go on until the condition is met.
- **Warning** (soft stop): the user can acknowledge a message and carry on.

## reviewing-warning-overrides
title: Making a warning control effective
section: blocking-and-warning-controls

An ERP system warns of a possible duplicate invoice, but users can acknowledge the message and carry on. What two things does this control need to be effective?

???

1. A **log** of who passed each warning and when.
2. A **regular review of the log** by someone independent of those users.

## block-with-an-override
title: Block that a role can override
section: blocking-and-warning-controls

An ERP system blocks the release of an unapproved invoice, but the clerks' role lets them override the block. How strong is the control?

???

It is in effect **a warning without a review**. A block is reliable only when no one can get around it.

## bot-with-borrowed-login
title: Bot using a supervisor's login
section: choosing-improvements

An RPA bot posts approved invoices under the AP supervisor's user ID, which can also approve invoices and change vendor records. What three problems does this cause?

???

1. The logs **cannot tell the bot from the supervisor**.
2. The bot can **approve invoices and change vendors**, though it only needs to post.
3. The supervisor's **password sits in the bot's script**.

## bot-credentials
title: Credentials for a software bot
section: choosing-improvements

A robotic process automation (RPA) bot needs to log in to the ERP system. What kind of user ID should it have, and where should the password be kept?

???

**Its own user ID with least privilege**, only the access its task needs. Keep the credentials in a **secured vault**, not in the bot's script.

## saving-from-partial-automation
title: Saving when a bot handles most
section: comparing-costs-and-benefits

Kodiak Partners reviews 2,000 expense reports a month by hand, at 9 minutes each and \$45 an hour. A bot costing \$15,000 a year would leave 20% of them to reviewers. What is the annual saving?

???

**\$114,600**

- Today: 300 hours a month × 12 × \$45 = \$162,000.
- With the bot: 60 hours a month × 12 × \$45 = \$32,400, plus \$15,000 = \$47,400.

## beyond-the-bot-numbers
title: Questions beyond a bot's payback
section: comparing-costs-and-benefits

A bot that approves compliant expense reports would pay back in about three months. What four other questions should be asked before adopting it?

???

1. Are the policy rules **stable** enough to automate?
2. Could the **expense system** do the checks itself?
3. What **controls** does the bot need?
4. Who will **sample** the auto-approved reports, which no one now reviews?

## partial-match-by-count-and-value
title: Match skipped on small invoices
section: solution-the-reconciliation

Policy requires a three-way match of every invoice, but clerks skip those under \$2,000: 900 of the month's 1,200 invoices, worth \$500,000 of \$2,500,000. What share goes unmatched, by count and by value, and what is the fraud risk?

???

**75% by count and 20% by value.** The company may pay for goods never received, and a fictitious invoice kept under \$2,000 is never compared with a receipt.

## access-never-restricted
title: Access differing from the narrative
section: solution-the-reconciliation

The narrative says accounts payable has view-only access to vendor records, but the ERP roles were never set up that way, and the clerks change them. Is this a deviation or a control gap?

???

**A control gap.** The described control does not exist, so there is nothing to perform.

The risk: a clerk who can change a vendor's bank account and also record and release its invoices could redirect payments.

## replaced-control
title: Control that no longer exists
section: solution-the-reconciliation

The narrative has the controller signing checks, but the company now pays by ACH, with a second person approving each batch in the bank portal. How is the difference classified, and what work remains?

???

**Documentation update**, because the risk is still covered by a reasonable replacement. The narrative and flowchart must be rewritten, and the **new control must be assessed and tested**, since nobody has done so yet.

## payment-file-reconciliation
title: Payment file sent to the bank
section: solution-the-reconciliation

An analyst exports the ERP system's ACH payment file to a shared folder and uploads it to the bank portal, where the treasurer approves it. What check is missing?

???

**Agreeing the batch's count and total to the ERP payment proposal** before the treasurer approves, since the file could be altered in the shared folder. Restrict the folder too, or send the file to the bank over a secured connection.
