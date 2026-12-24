---
chapter: isc-enterprise-and-accounting-information-systems
---

## erp-integration
title: ERP integration
section: enterprise-resource-planning-erp-systems

ERP integration

???

All of its modules read from and write to **one shared database**, so one entry updates every module it touches and nobody re-keys the data.

A weakness travels the same way: an unapproved price override in the sales module flows into revenue, receivables, and margin reports.

## erp-vs-ais
title: ERP system vs. AIS
section: accounting-information-systems-ais

ERP system vs. accounting information system (AIS)

???

- **ERP system:** an integrated platform that runs the organization's **core processes** (finance, purchasing, sales, HR, production) from one shared database.
- **AIS:** the part that collects, records, stores, and processes **financial data**.

An AIS may be a set of ERP modules or a standalone application.

## master-data
title: Master data
section: master-data-controls

Master data vs. transactions

???

**Master data** is the relatively **permanent** records about customers, vendors, employees, products, prices, and the chart of accounts. **Transactions** come and go, but each one draws on the master records.

One changed master record can therefore affect every later transaction.

## master-data-segregation
title: Vendor master data and fraud
section: master-data-controls

One clerk adds vendors and enters invoices: what fraud?

???

The clerk can **create a fictitious vendor and bill the company**. The group that adds or changes master records should not also process the transactions that use them.

Someone independent should also review a system-generated report of master data changes and trace each one to its approval.

## vendor-bank-account-change
title: Vendor bank account change
section: master-data-controls

Vendor emails a new bank account: how to verify?

???

Call the vendor at the phone number **already on file**, never one given in the request. One change to master data redirects every later payment to that vendor.

## documents-by-process
title: Documents by business process
section: accounting-information-systems-ais

AIS process: remittance advice? Receiving report? Payment voucher? Material requisition?

???

- **Remittance advice:** cash collections.
- **Receiving report:** purchasing.
- **Payment voucher:** disbursements.
- **Material requisition:** production.

## batch-vs-real-time
title: Batch vs. real-time processing
section: batch-and-real-time-processing

Batch vs. real-time processing

???

- **Batch:** together, in one run, so the files are out of date between runs. It suits large volumes of similar transactions, such as payroll.
- **Real-time:** as soon as each transaction is entered. It suits order entry, where the next clerk needs current figures.

## real-time-controls
title: Controls in real-time processing
section: batch-and-real-time-processing

Real-time processing: three controls in place of batch totals

???

1. **Edit checks** at the point of entry.
2. **Access controls** over who can enter transactions.
3. **Logs** that record each transaction, user, and time.

It also needs a way to rebuild the files after a failure, such as a backup plus the log of transactions since then.

## audit-trail-elements
title: Elements of an audit trail
section: the-audit-trail

Electronic audit trail: four elements

???

1. A **unique identifier** for each transaction.
2. A record of **who entered and approved it, and when**.
3. **Links** between related records, such as the order, shipping document, invoice, and entry for one sale.
4. **Logs of changes** to data after entry.

## correcting-posted-entries
title: Correcting a posted entry
section: the-audit-trail

Bill posted to the wrong account: how should an AIS correct it?

???

With **new entries**: a reversing entry, followed by the correct one. The original, the correction, and who made each all stay visible.

Letting users edit or delete a posted entry in place is what most often breaks the audit trail.

## interface-controls
title: Interface controls
section: systems-that-interact-with-erp-and-ais

Web store orders sent to an ERP: four interface controls

???

1. **Record counts and control totals** compared on both sides.
2. **Edit checks** on incoming data.
3. **Error queues** that someone reviews.
4. **Reconciliations** between the two systems.

## edi-definition
title: Electronic data interchange
section: electronic-data-interchange-edi

Electronic data interchange (EDI)

???

The **computer-to-computer exchange of business documents**, such as purchase orders and invoices, between trading partners. The documents are in a **standard format**, so the receiving system can process them directly.

## value-added-network
title: Value-added network
section: electronic-data-interchange-edi

Value-added network (VAN) in EDI

???

It is a **third-party network provider** that receives, stores, and forwards each partner's documents. It is not required: partners can also connect directly over the internet.

## edi-risks
title: Risks of EDI
section: electronic-data-interchange-edi

EDI: three risks

???

1. Unauthorized or fictitious transactions.
2. Transmission errors.
3. Duplicate processing.

Common controls are a trading partner agreement, authentication of each partner, encryption in transit, acknowledgments, edit checks, and logs.

## blockchain-tamper-evidence
title: Changing an old blockchain record
section: blockchain

Blockchain: why changing an old record is obvious

???

Each block carries a **cryptographic hash of the block before it**, so changing an old record breaks the chain. The ledger is also shared across the participants (nodes) rather than held by one party.

## public-vs-permissioned-blockchain
title: Public vs. permissioned blockchain
section: blockchain

Public vs. permissioned blockchain

???

- **Public:** **anyone** can participate.
- **Private or permissioned:** only **approved members** can.

## consensus-vs-smart-contract
title: Consensus mechanism vs. smart contract
section: blockchain

Blockchain: consensus mechanism vs. smart contract

???

- **Consensus mechanism:** the rules participants follow to agree which new blocks are valid.
- **Smart contract:** a program that executes automatically when specified conditions are met, such as releasing a payment when a shipment is recorded.

## blockchain-and-the-ledger
title: Blockchain and the general ledger
section: blockchain

Does a shared blockchain replace Kodiak's own ledger?

???

**No.** Kodiak still records its transactions in its general ledger. The blockchain is one more system that exchanges data with the ERP system through an interface, so ask whether its data is complete and accurate, whether it reconciles to the ledger, and who controls the private keys.

## processing-integrity-definition
title: Processing integrity
section: controls-over-processing-integrity

Processing integrity: five qualities

???

Processing is **complete, valid, accurate, timely, and authorized** to meet the entity's objectives.

## input-processing-output-controls
title: Input, processing, output controls
section: controls-over-processing-integrity

Input, process, or output?

(a) Run-to-run total

(b) Distribution list

(c) Validity check

???

(a) **Processing:** data is processed correctly and completely.

(b) **Output:** results are complete and accurate and reach only authorized recipients.

(c) **Input:** data entered is complete, accurate, and authorized.

## which-input-check
title: Matching input checks to errors
section: controls-over-processing-integrity

Input check for each error?

- Employee number not in master file
- 400 hours in one week
- Blank PO number
- Mistyped bank routing number

???

- Not in the master file: **validity check**.
- 400 hours: **range (limit) check**.
- Blank field: **completeness check**.
- Mistyped number: **check digit**, which applies a formula to the number.

## batch-control-totals
title: Three batch control totals
section: controls-over-processing-integrity

Record count vs. dollar total vs. hash total

???

Batch totals compared before and after processing:

- **Record count:** the number of transactions.
- **Dollar total:** the sum of the amounts.
- **Hash total:** the sum of a field with **no meaning as a total**, such as vendor numbers.

## hash-total
title: Hash total
section: controls-over-processing-integrity

One invoice each from vendors 110, 225, and 340.

Hash total? What does 450 after processing suggest?

???

**675** (110 + 225 + 340). A total of 450 is 225 short, which suggests that **vendor 225's record was dropped**.

A hash total has no meaning as a figure. It exists only to show that a record was added, dropped, or altered.

## processing-integrity-criteria
title: Processing integrity criteria in SOC 2®
section: processing-integrity-in-a-soc-2-engagement

Processing integrity criteria PI1.1 to PI1.5: five areas

???

1. **Definitions and specifications** of what the entity processes.
2. **Inputs.**
3. **Processing.**
4. **Output**, delivered completely, accurately, and on time.
5. **Storage** of inputs, items in processing, and outputs.

They apply on top of the common criteria.

## processing-integrity-findings
title: Processing integrity findings
section: processing-integrity-in-a-soc-2-engagement

Deficiency or deviation?

(a) Feed has no reconciliation

(b) Batch skipped its review

???

(a) **Design deficiency:** no control exists over the feed, so the criterion could not be met.

(b) **Operating deviation:** the review is suitably designed but was not performed as designed.

## run-to-run-total
title: Mismatch between two payroll runs
section: run-to-run-totals-and-sequence-checks

Pay calculation run closes at \$84,000, but \$81,500 is posted.

Control that catches this, and why would a batch total miss it?

???

A **run-to-run total**, which carries a control total from one processing step to the next.

A batch total compares a control figure with what was keyed and stops at entry, so it cannot see records lost, duplicated, or altered between runs.

## sequence-check
title: Sequence check
section: run-to-run-totals-and-sequence-checks

Gap in shipping document numbers: likely error

???

A **shipment that was never billed**. The check works only if someone investigates every gap and duplicate it reports.

## sensitive-output
title: Payroll register on a shared printer
section: output-controls

Payroll register on a shared printer: which control is weak?

???

An **output control**: output must reach only authorized recipients. Deliver the register through an access-controlled folder or portal, with a distribution list and a log of who received it.

## rpa-suitable-tasks
title: Tasks suited to RPA
section: improving-the-performance-of-an-ais

Robotic process automation (RPA): suitable tasks

???

**Repetitive, rule-based** work on stable systems, such as matching invoices to purchase orders and receiving reports.

A bot automates whatever process it is given, **flaws included**, and it can break when the systems it reads from change.

## rpa-controls
title: Controls over an RPA bot
section: improving-the-performance-of-an-ais

RPA bot: three controls of its own

???

1. **Change management** over the bot's logic.
2. **Monitoring** of its output.
3. **Least-privilege access** for its credentials: a bot that matches invoices should not be able to approve payments.

## outsourcing-responsibility
title: Outsourcing a process
section: improving-the-performance-of-an-ais

Bear outsources payroll: who is responsible, and two duties?

???

**Bear keeps the responsibility.** It must:

1. Get the provider's **SOC report** to understand the provider's controls.
2. Perform the **complementary user entity controls** the report assumes.
