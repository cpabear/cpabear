---
chapter: isc-enterprise-and-accounting-information-systems
---

## erp-integration
title: ERP integration
section: enterprise-resource-planning-erp-systems

What makes an ERP system integrated, and what does that mean for a control weakness in one module?

???

All of its modules read from and write to **one shared database**, so one entry updates every module it touches and nobody re-keys the data.

A weakness travels the same way: an unapproved price override in the sales module flows into revenue, receivables, and margin reports.

## master-data-segregation
title: Vendor master data and fraud
section: master-data-controls

At Grizzly Inc., one payables clerk can both add new vendors and enter vendor invoices. What fraud does this allow, and what is the fix?

???

The clerk can **create a fictitious vendor and bill the company**. The group that adds or changes master records should not also process the transactions that use them.

Someone independent should also review a system-generated report of master data changes and trace each one to its approval.

## vendor-bank-account-change
title: Vendor bank account change
section: master-data-controls

A vendor's email asks Panda Industries to send future payments to a new bank account and gives a phone number to confirm. How should Panda verify the request?

???

Call the vendor at the phone number **already on file**, never one given in the request. One change to master data redirects every later payment to that vendor.

## documents-by-process
title: Documents by business process
section: accounting-information-systems-ais

Which AIS business process does each record belong to: remittance advice, receiving report, payment voucher, and material requisition?

???

- **Remittance advice:** cash collections.
- **Receiving report:** purchasing.
- **Payment voucher:** disbursements.
- **Material requisition:** production.

## batch-vs-real-time
title: Batch vs. real-time processing
section: batch-and-real-time-processing

How do batch and online real-time processing differ in when the master files are updated, and what does each suit?

???

- **Batch:** together, in one run, so the files are out of date between runs. It suits large volumes of similar transactions, such as payroll.
- **Real-time:** as soon as each transaction is entered. It suits order entry, where the next clerk needs current figures.

## real-time-controls
title: Controls in real-time processing
section: batch-and-real-time-processing

Real-time processing has no batch to total. What three kinds of control does it rely on instead?

???

1. **Edit checks** at the point of entry.
2. **Access controls** over who can enter transactions.
3. **Logs** that record each transaction, user, and time.

It also needs a way to rebuild the files after a failure, such as a backup plus the log of transactions since then.

## audit-trail-elements
title: Elements of an audit trail
section: the-audit-trail

What four elements make up the electronic audit trail in an AIS?

???

1. A **unique identifier** for each transaction.
2. A record of **who entered and approved it, and when**.
3. **Links** between related records, such as the order, shipping document, invoice, and entry for one sale.
4. **Logs of changes** to data after entry.

## correcting-posted-entries
title: Correcting a posted entry
section: the-audit-trail

A clerk posts a repair bill to supplies expense by mistake. How should a sound AIS have the clerk correct it?

???

With **new entries**: a reversing entry, followed by the correct one. The original, the correction, and who made each all stay visible.

Letting users edit or delete a posted entry in place is what most often breaks the audit trail.

## interface-controls
title: Interface controls
section: systems-that-interact-with-erp-and-ais

A web store sends each day's orders to the ERP system. What four typical controls help show that the data crossed the interface complete, accurate, and only once?

???

1. **Record counts and control totals** compared on both sides.
2. **Edit checks** on incoming data.
3. **Error queues** that someone reviews.
4. **Reconciliations** between the two systems.

## edi-definition
title: Electronic data interchange
section: electronic-data-interchange-edi

What is electronic data interchange (EDI), and why does no one have to re-enter the documents?

???

The **computer-to-computer exchange of business documents**, such as purchase orders and invoices, between trading partners. The documents are in a **standard format**, so the receiving system can process them directly.

## value-added-network
title: Value-added network
section: electronic-data-interchange-edi

In electronic data interchange (EDI), what does a value-added network (VAN) do, and is one required?

???

It is a **third-party network provider** that receives, stores, and forwards each partner's documents. It is not required: partners can also connect directly over the internet.

## edi-risks
title: Risks of EDI
section: electronic-data-interchange-edi

EDI removes the paper trail and most human review. What three risks follow?

???

1. Unauthorized or fictitious transactions.
2. Transmission errors.
3. Duplicate processing.

Common controls are a trading partner agreement, authentication of each partner, encryption in transit, acknowledgments, edit checks, and logs.

## blockchain-tamper-evidence
title: Changing an old blockchain record
section: blockchain

Why would changing an old record on a blockchain be obvious to everyone on the network?

???

Each block carries a **cryptographic hash of the block before it**, so changing an old record breaks the chain. The ledger is also shared across the participants (nodes) rather than held by one party.

## consensus-vs-smart-contract
title: Consensus mechanism vs. smart contract
section: blockchain

On a blockchain, what is the difference between a consensus mechanism and a smart contract?

???

- **Consensus mechanism:** the rules participants follow to agree which new blocks are valid.
- **Smart contract:** a program that executes automatically when specified conditions are met, such as releasing a payment when a shipment is recorded.

## blockchain-and-the-ledger
title: Blockchain and the general ledger
section: blockchain

Kodiak Corp. settles payments with suppliers on a shared blockchain. Does the blockchain replace Kodiak's own accounting records?

???

**No.** Kodiak still records its transactions in its general ledger. The blockchain is one more system that exchanges data with the ERP system through an interface, so ask whether its data is complete and accurate, whether it reconciles to the ledger, and who controls the private keys.

## suite-vs-best-of-breed
title: Integrated suite vs. best-of-breed
section: integrated-suites-and-best-of-breed-systems

A company moves from an integrated ERP suite to best-of-breed systems. What does it gain, and what two control needs does the move create?

???

It gains stronger features in each area. It then needs:

1. **More interface controls**, because every connection between applications is another interface.
2. A decision on **which system holds the authoritative copy** of each master record, so the copies do not drift apart.

## duplicate-edi-orders
title: EDI orders processed twice
section: electronic-data-interchange-edi

Kingfisher Industries receives customer purchase orders by electronic data interchange (EDI), and several were processed twice. What two controls would catch this?

???

1. A **duplicate check** that rejects a second order with the same customer purchase order number.
2. Comparing the **daily count** of orders received with the count the customer reports sending.

## processing-integrity-definition
title: Processing integrity
section: controls-over-processing-integrity

What five qualities must system processing have to meet the processing integrity category of the trust services criteria?

???

Processing is **complete, valid, accurate, timely, and authorized** to meet the entity's objectives.

## which-input-check
title: Matching input checks to errors
section: controls-over-processing-integrity

Which input check is built to catch each error?

- An employee number that is not in the employee master file
- 400 hours entered for one week
- A blank purchase order number
- A mistyped bank routing number

???

- Not in the master file: **validity check**.
- 400 hours: **range (limit) check**.
- Blank field: **completeness check**.
- Mistyped number: **check digit**, which applies a formula to the number.

## hash-total
title: Hash total
section: controls-over-processing-integrity

A batch has one invoice from each of vendors 110, 225, and 340. What is the hash total of vendor numbers, and what does a total of 450 after processing suggest?

???

**675** (110 + 225 + 340). A total of 450 is 225 short, which suggests that **vendor 225's record was dropped**.

A hash total has no meaning as a figure. It exists only to show that a record was added, dropped, or altered.

## processing-integrity-criteria
title: Processing integrity criteria in SOC 2®
section: processing-integrity-in-a-soc-2-engagement

What five areas do the additional processing integrity criteria (PI1.1 to PI1.5) cover, in order?

???

1. **Definitions and specifications** of what the entity processes.
2. **Inputs.**
3. **Processing.**
4. **Output**, delivered completely, accurately, and on time.
5. **Storage** of inputs, items in processing, and outputs.

They apply on top of the common criteria.

## run-to-run-total
title: Mismatch between two payroll runs
section: run-to-run-totals-and-sequence-checks

The pay calculation run closes with gross pay of \$84,000, but the posting run posts \$81,500. Which control catches this, and why would a batch total miss it?

???

A **run-to-run total**, which carries a control total from one processing step to the next.

A batch total compares a control figure with what was keyed and stops at entry, so it cannot see records lost, duplicated, or altered between runs.

## sequence-check
title: Sequence check
section: run-to-run-totals-and-sequence-checks

A sequence check finds a gap in Polar Inc.'s shipping document numbers. What error might the gap point to, and what makes the check effective?

???

A **shipment that was never billed**. The check works only if someone investigates every gap and duplicate it reports.

## sensitive-output
title: Payroll register on a shared printer
section: output-controls

Koala Co.'s payroll register prints on a shared office printer. Which type of processing integrity control is weak, and what would fix it?

???

An **output control**: output must reach only authorized recipients. Deliver the register through an access-controlled folder or portal, with a distribution list and a log of who received it.

## order-for-a-discontinued-product
title: Order for a discontinued product
section: controls-over-processing-integrity

Bear Co.'s ERP system accepted an order for a product that had been removed from the product master file. What input control is missing, and how would it work?

???

A **validity check**. The system would confirm that the product code exists in the current product master file and reject the order if it does not.

## skipped-second-approval
title: Second approval skipped
section: reconciling-actual-processes-to-documented-procedures

Policy requires two approvals for payments over \$10,000. A walkthrough shows that the second is routinely skipped for long-standing vendors. Is this a design deficiency or an operating deviation?

???

An **operating deviation**. The documented control is suitably designed, but it is not being performed consistently.

## rpa-suitable-tasks
title: Tasks suited to RPA
section: improving-the-performance-of-an-ais

What kind of task suits robotic process automation (RPA), and what happens if the underlying process is flawed?

???

**Repetitive, rule-based** work on stable systems, such as matching invoices to purchase orders and receiving reports.

A bot automates whatever process it is given, **flaws included**, and it can break when the systems it reads from change.

## rpa-controls
title: Controls over an RPA bot
section: improving-the-performance-of-an-ais

What three controls does an RPA bot need of its own?

???

1. **Change management** over the bot's logic.
2. **Monitoring** of its output.
3. **Least-privilege access** for its credentials: a bot that matches invoices should not be able to approve payments.

## rpa-hours-saved
title: Hours saved by a bot
section: improving-the-performance-of-an-ais

Clerks match 3,000 invoices a month by hand at 4 minutes each. A bot will match 85% automatically, and clerks will handle the rest at the same pace. How many clerk hours a month does the bot save?

???

**170 hours.**

- Now: 3,000 × 4 = 12,000 minutes, or 200 hours.
- After: 3,000 × 15% = 450 invoices × 4 = 1,800 minutes, or 30 hours.

## outsourcing-responsibility
title: Outsourcing a process
section: improving-the-performance-of-an-ais

Bear Co. outsources payroll to a service organization. Who is responsible for the process now, and what two things must Bear still do about controls?

???

**Bear keeps the responsibility.** It must:

1. Get the provider's **SOC report** to understand the provider's controls.
2. Perform the **complementary user entity controls** the report assumes.

## bot-after-a-format-change
title: Bank reconciliation bot that fails
section: improving-the-performance-of-an-ais

A bank changes its statement format, and Bear Co.'s reconciliation bot starts to misclassify transactions. Nobody notices until quarter-end. Which two controls over the bot failed?

???

1. **Change management:** a change to a system the bot depends on should trigger review and testing of the bot.
2. **Monitoring:** someone should check the bot's output, so errors are caught quickly.
