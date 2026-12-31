---
uid: isc-enterprise-and-accounting-information-systems
description: "ERP and accounting information systems, transaction cycles, and processing integrity controls. Free ISC chapter with practice questions."
---

# Enterprise and Accounting Information Systems

<Picture name="conveyor" />

A sale at a modern company does not get typed into a journal. Someone enters an order, and the system takes it from there: it checks credit, reserves inventory, triggers shipping, creates an invoice, and posts revenue, receivables, and cost of goods sold to the general ledger. The systems that do this work are **enterprise resource planning (ERP) systems** and **accounting information systems (AIS)**. Because so much of the accounting happens inside them, a CPA has to understand how they are built, what other systems feed them, and which controls keep their processing complete and accurate.

This chapter describes ERP systems and the business processes an AIS supports, then the other systems that exchange data with them, including electronic data interchange and blockchain. It then covers controls over processing integrity, summarizes how an actual process is reconciled to its documentation (taught in full in [Reconciling and Improving Processes](../data-management/reconciling-and-improving-processes.md)), and describes ways to improve an AIS. The exam tests this topic at all three skill levels ISC uses, from summarizing what these systems do up to detecting processing integrity deficiencies in a SOC 2® engagement.

---

## Enterprise Resource Planning (ERP) Systems {/* #enterprise-resource-planning-erp-systems */}

<Picture name="ledger" />

An **ERP system** is an integrated software platform that runs an organization's core business processes from one shared database. Instead of separate programs for finance, purchasing, sales, and human resources, each with its own copy of the data, the ERP system's modules all read from and write to the same records.

| Module | Business Functions |
|---|---|
| **Financial accounting** | General ledger, accounts payable, accounts receivable, fixed assets, financial reporting |
| **Management accounting** | Cost centers, profit centers, product costing |
| **Human resources** | Payroll, benefits, time tracking |
| **Procurement** | Requisitions, purchase orders, vendor management, receiving |
| **Sales and distribution** | Sales orders, pricing, shipping, billing, customer records |
| **Production planning** | Bills of materials, production scheduling, capacity planning |
| **Treasury** | Cash management, bank reconciliation, investments |

The value of an ERP system is **integration**: one entry updates every module it touches.

```mermaid
graph LR
    A["Sales Order<br/>(Sales Module)"] --> B["Invoice<br/>(AR Module)"]
    B --> C["Revenue Entry<br/>(GL Module)"]
    A --> D["Inventory Reduction<br/>(Inventory Module)"]
    D --> E["COGS Entry<br/>(GL Module)"]
```

**Example:** When **Polar Inc.** enters a sales order, its ERP system creates the receivable, reduces inventory, records cost of goods sold, and posts the related journal entries, all from that one entry. Nobody re-keys the data, so transcription errors disappear and the ledger is current.

Integration cuts both ways, though. If the sales module lets a clerk override prices without approval, the wrong price flows automatically into revenue, receivables, and margin reports. When you evaluate an ERP system, follow a control weakness downstream to every module it feeds.

```drawing
# One shared database links every ERP module and carries errors downstream
text: Five ERP modules (Sales, Procurement, Inventory, Receivables and payables, and General ledger and reporting) connected to one shared database. Because every module reads and writes the same records, one entry updates all related accounts without rekeying, and an unapproved price override in Sales flows automatically into Receivables, Revenue, and margin reports.
slide: isc/1.4/hub
svg h=560
<g><path d="M140 220V384" stroke="var(--marker)" stroke-width="40" /></g><g><path d="M488 220V384" stroke="var(--building)" stroke-width="40" /></g><g><path d="M836 220V384" stroke="var(--building)" stroke-width="40" /></g><g><path d="M1184 220V384" stroke="var(--marker)" stroke-width="40" /></g><g><path d="M1532 220V384" stroke="var(--marker)" stroke-width="40" /></g>
<g><icon name="shopping-cart" x="140" y="0" size="88" class="green" /><text x="140" y="144" text-anchor="middle" font-weight="500">Sales</text><text x="140" y="190" text-anchor="middle" class="ax sm">Order-to-cash</text></g>
<g><icon name="truck" x="488" y="0" size="88" /><text x="488" y="144" text-anchor="middle" font-weight="500">Procurement</text><text x="488" y="190" text-anchor="middle" class="ax sm">Procure-to-pay</text></g>
<g><icon name="package" x="836" y="0" size="88" /><text x="836" y="144" text-anchor="middle" font-weight="500">Inventory</text><text x="836" y="190" text-anchor="middle" class="ax sm">Stock &amp; COGS</text></g>
<g><icon name="receipt" x="1184" y="0" size="88" class="green" /><text x="1184" y="144" text-anchor="middle" font-weight="500">AR and AP</text><text x="1184" y="190" text-anchor="middle" class="ax sm">Subledgers</text></g>
<g><icon name="notebook-pen" x="1532" y="0" size="88" class="green" /><text x="1532" y="144" text-anchor="middle" font-weight="500">General ledger</text><text x="1532" y="190" text-anchor="middle" class="ax sm">Revenue &amp; margin</text></g>
<g><rect x="0" y="380" width="1680" height="164" rx="8" fill="var(--tint)" /><icon name="database" x="590" y="420" size="84" class="green" /><text x="664" y="476" font-weight="500">One shared ERP database</text></g>
note Entered once, updated everywhere ;; An unapproved price override in Sales flows automatically into AR, Revenue, and margin reports
[phone]
svg w=760 h=450
<g><rect x="0" y="0" width="236" height="128" rx="8" fill="var(--tint)" /><icon name="shopping-cart" x="118" y="20" size="48" class="green" /><text x="118" y="108" text-anchor="middle" class="sm" font-weight="500">Sales</text></g>
<g><rect x="262" y="0" width="236" height="128" rx="8" fill="var(--building)" /><icon name="truck" x="380" y="20" size="48" /><text x="380" y="108" text-anchor="middle" class="sm" font-weight="500">Procurement</text></g>
<g><rect x="524" y="0" width="236" height="128" rx="8" fill="var(--building)" /><icon name="package" x="642" y="20" size="48" /><text x="642" y="108" text-anchor="middle" class="sm" font-weight="500">Inventory</text></g>
<g><rect x="110" y="152" width="250" height="128" rx="8" fill="var(--tint)" /><icon name="receipt" x="235" y="172" size="48" class="green" /><text x="235" y="260" text-anchor="middle" class="sm" font-weight="500">AR and AP</text></g>
<g><rect x="400" y="152" width="250" height="128" rx="8" fill="var(--tint)" /><icon name="notebook-pen" x="525" y="172" size="48" class="green" /><text x="525" y="260" text-anchor="middle" class="sm" font-weight="500">General ledger</text></g>
<g><rect x="0" y="316" width="760" height="126" rx="8" fill="var(--tint)" /><icon name="database" x="150" y="352" size="56" class="green" /><text x="206" y="392" font-weight="500">One shared ERP database</text></g>
note Entered once, updated everywhere ;; Follow any weak input control downstream to every module it feeds
```

<MultipleChoice id="MCQ-ISC-00027">

Bear Co. has replaced separate programs with an ERP system whose modules share one database and post entries as transactions are entered. A sales clerk overrides a price without approval and enters an order at 40% below the list price. Which of the following is the most likely effect of the error?

- A general ledger clerk will catch it while rekeying the day's sales
  > The ERP system removed the rekeying step. No one reenters the sale, so no one sees it a second time.
- It will stay in the sales module until a month-end posting run
  > The ERP modules share one database and post entries as transactions are entered, so the sale does not wait for a batch run.
- [o] It will flow at once into receivables, revenue, and margin reports
  > One entry updates every module it touches, so the wrong price moves straight into the invoice, the receivable, revenue, and margin reporting.
- It will affect only the sales module's own copy of the price list
  > ERP modules do not keep their own copies of the data. They all read from and write to the same records.

Integration is the strength of an ERP system: one entry updates every module it touches, removes rekeying errors, and keeps the ledger current. It is also the risk. A weak input control in one module, such as a price override with no approval, sends the error automatically to every module the transaction feeds. That is why a control weakness in an ERP system is followed downstream, and why controls at the point of entry matter so much.

</MultipleChoice>

### Master Data Controls {/* #master-data-controls */}

<Picture name="two-books" />

Every module of an ERP system draws on the same **master data**: the relatively permanent records about customers, vendors, employees, products, prices, and the chart of accounts. Transactions come and go, but each one picks up its details from the master records. A vendor's bank account is entered once and used for every payment to that vendor, and a customer's credit limit is set once and checked against every order. That makes a single change to master data as powerful as thousands of transactions: change one vendor's bank account, and every later payment to that vendor goes to the new account.

Master data therefore gets controls of its own. Only a small group, often a master data team, can add or change master records, and that group does not also process the transactions that use them: a clerk who can both add vendors and enter vendor invoices can create a fictitious vendor and bill the company. Each change needs approval and support, and changes that invite fraud are verified independently. A request to change a vendor's bank account, for instance, is confirmed by calling the vendor at a phone number already on file, never one given in the request. Finally, someone independent reviews a system-generated report of master data changes and traces each change to its approval.

**Example:** Bear Co.'s controller reviews the ERP system's weekly report of master data changes. One line shows a customer's credit limit raised from \$50,000 to \$500,000 by a sales clerk. Sales clerks should not be able to change credit limits at all, so the controller has IT remove the access and asks the credit manager to review the customer's orders since the change.

<MultipleChoice id="MCQ-ISC-00028">

Kodiak Corp.'s ERP system assigns access by role, and Kodiak's purchases run through its procurement and payables modules. Which combination of access rights in one employee's role creates the greatest risk of payments to a fictitious vendor?

- [o] Adding new vendors and entering vendor invoices
  > With both rights, the employee can set up a vendor that does not exist and then enter invoices from it, which the system will schedule for payment.
- Entering vendor invoices and viewing the open payables report
  > Viewing a report adds no ability to create a vendor or change a payment, and an invoice clerk normally sees open payables.
- Entering sales orders and viewing customer credit limits
  > These rights belong to the sales process and involve no vendors or payments.
- Approving purchase requisitions and viewing the vendor master file
  > Read-only access to the vendor file cannot create a vendor, and approving requisitions does not enter or pay invoices.

Master data is used by every transaction that draws on it, so the people who maintain it should not also process those transactions. An employee who can add a vendor and enter that vendor's invoices can invent a supplier and bill the company, and the ERP system will pay the invoices like any others. Separating vendor master maintenance from invoice processing, and reviewing a system report of new vendors, addresses the risk. The other combinations pair a transaction right with read-only access or involve no payments.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00029">

An email on what appears to be the letterhead of Panda Industries, a regular supplier, asks Polar Inc. to send future payments to a new bank account and gives a phone number for questions. Which of the following controls best prevents a fraudulent change to Panda's bank account?

- Calling the phone number in the email to confirm the request
  > The number came with the request, so it may reach the fraudster. Verification has to use contact details Polar already has.
- Comparing the letterhead and signature with Panda's earlier letters
  > Letterhead and signatures are easy to copy, and anyone imitating Panda would copy them.
- Reviewing a monthly report of vendor master file changes
  > A monthly review is detective and may come after payments have already gone to the new account. It supports, but cannot replace, verification before the change.
- [o] Calling Panda at a phone number already in the vendor file
  > Contact details Polar already has reach the real Panda, which can confirm or deny the request before any payment is redirected.

A change to a vendor's bank account redirects every later payment to that vendor, which makes it a favorite request of fraudsters. The defense is independent verification before the change is made: Polar calls Panda using contact details already on file, never ones supplied with the request, and changes the record only if Panda confirms. A later review of the master data change report is a useful detective control, but it may find the change only after money has been lost.

</MultipleChoice>

---

## Accounting Information Systems (AIS) {/* #accounting-information-systems-ais */}

<Picture name="calculator-tape" />

An **accounting information system (AIS)** is the part of an organization's information system that collects, records, stores, and processes financial data to produce information for decision makers. An AIS may be a set of modules within an ERP system or a standalone application. The blueprint lists the key business processes an AIS supports:

| Business Process | Key Activities | Key Documents and Records |
|---|---|---|
| **Sales** | Order entry, credit approval, shipping, billing | Sales orders, shipping documents, invoices |
| **Cash collections** | Receiving and depositing payments, applying cash to receivables | Remittance advices, deposit records, bank statements |
| **Purchasing** | Requisitioning, selecting vendors, issuing purchase orders, receiving | Requisitions, purchase orders, receiving reports |
| **Disbursements** | Matching invoices, authorizing and making payments | Vendor invoices, payment vouchers, checks and electronic payments |
| **Human resources and payroll** | Hiring, time tracking, payroll processing, withholding | Personnel files, timesheets, payroll registers |
| **Production** | Work orders, material issues, labor tracking, cost allocation | Work orders, material requisitions, production reports |
| **Treasury** | Cash forecasting, investments, borrowing | Cash projections, bank and broker statements |
| **Fixed assets** | Acquisition, depreciation, impairment, disposal | Asset register, depreciation schedules |
| **General ledger and reporting** | Journal entries, trial balance, financial statements | Journal entries, trial balance, financial statements |

<MultipleChoice id="MCQ-ISC-00030">

At Kodiak Corp., an accounts payable clerk compares each vendor's invoice with the purchase order a buyer issued and the receiving report the dock prepared. The system schedules payment only for invoices that agree. In which of the following AIS business processes does the clerk's comparison take place?

- Purchasing
  > Purchasing covers requisitioning, selecting vendors, issuing purchase orders, and receiving. It produces the purchase order and the receiving report, but the match against the invoice comes later.
- Cash collections
  > Cash collections covers receiving customers' payments and applying them to receivables. Kodiak is paying a vendor, not collecting from a customer.
- [o] Disbursements
  > Disbursements covers matching vendor invoices with purchase orders and receiving reports, and authorizing and making payments. The comparison decides whether Kodiak pays.
- General ledger and reporting
  > The general ledger process records journal entries and prepares the trial balance and financial statements. The invoice match happens before any payment is recorded.

The purchase-to-pay cycle spans two AIS business processes. Purchasing ends when the goods are received, with the requisition, the purchase order, and the receiving report as its records. Disbursements begins with the vendor's invoice: the three-way match of invoice, purchase order, and receiving report, then the authorization and payment. The facts about the buyer and the receiving dock describe purchasing, but the comparison the question asks about is the first control in disbursements.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00031">

At Panda Industries, the warehouse releases raw materials to the factory floor only against a material requisition that cites an open work order. A separate buying department issues purchase orders to vendors. In which of the following AIS business processes does the release of materials take place?

- Purchasing
  > Purchasing covers buying from vendors: purchase requisitions, purchase orders, and receiving. A material requisition asks the warehouse for goods Panda already owns, not a vendor.
- [o] Production
  > Production covers work orders, material issues, labor tracking, and cost allocation, and its documents include work orders and material requisitions. Issuing materials against a work order is a production activity.
- Sales
  > Sales covers order entry, credit approval, shipping, and billing to customers. The materials leave the warehouse for Panda's own factory, not for a customer.
- Human resources and payroll
  > Payroll covers timesheets and paying employees. The question asks about the release of materials.

Each AIS business process has its own activities and documents. A material requisition is an internal request that moves materials from the warehouse into work in process against a work order, so it belongs to production, along with labor tracking and cost allocation. Buying from vendors, with its purchase requisitions and purchase orders, is purchasing, and shipping to customers is sales. The buying department in the facts is part of purchasing, but it plays no part in releasing materials to the factory.

</MultipleChoice>

### Batch and Real-Time Processing {/* #batch-and-real-time-processing */}

<Picture name="system-setup" />

An AIS records transactions in one of two ways. In **batch processing**, transactions are collected over a period and processed together in a single run: a week of time cards becomes a payroll run, and a day's customer checks become a cash receipts run. Batch processing is efficient for large volumes of similar transactions that do not need an immediate response, and it suits batch totals, because each batch has a clear beginning and end. Its drawback is timing. Between runs the master files are out of date, so a customer's balance does not reflect payments received since the last run.

In **online real-time processing**, each transaction updates the master files as soon as it is entered. An ERP system's order entry works this way: when a clerk enters an order, inventory is reserved and the customer's available credit changes at once, so the next clerk sees current figures. Without a batch to total, real-time processing relies on edit checks at the point of entry, access controls over who can enter transactions, and logs that record each transaction, user, and time. Because the files change continuously, it also needs a way to rebuild them after a failure, such as a backup plus the log of transactions since the backup.

Many systems mix the two: orders are entered and edited online, while posting to the general ledger runs in a nightly batch.

**Example:** Polar Inc.'s web store checks inventory in real time, so a customer cannot order an item that is out of stock. Its payroll, by contrast, runs every two weeks as a batch of approved time records.

```drawing
# Batch processing vs. online real-time processing
text: Visual comparison of batch and online real-time processing. In batch processing, transactions such as biweekly time records are grouped over a period and processed together in one run, leaving master files stale between runs and relying on batch control totals. In online real-time processing, each transaction such as a web store order passes edit checks and updates master files immediately, keeping balances current and relying on edit checks, access controls, and transaction logs.
svg h=500
<text x="0" y="38" font-weight="500">Batch processing</text><text x="340" y="38" class="ax sm">(Polar Inc. biweekly payroll)</text>
<g><rect x="0" y="64" width="290" height="128" rx="8" fill="var(--building)" /><icon name="file-text" x="80" y="88" size="48" /><icon name="file-text" x="145" y="88" size="48" /><icon name="file-text" x="210" y="88" size="48" /><text x="145" y="172" text-anchor="middle" class="sm">Collect over period</text></g>
<road y="128" from="310" to="440" />
<g><rect x="460" y="64" width="260" height="128" rx="8" fill="var(--building)" /><icon name="layers" x="590" y="84" size="52" /><text x="590" y="172" text-anchor="middle" class="sm">One scheduled run</text></g>
<road y="128" from="740" to="870" />
<g><rect x="890" y="64" width="240" height="128" rx="8" fill="var(--building)" /><icon name="database" x="1010" y="84" size="52" /><text x="1010" y="172" text-anchor="middle" class="sm">Master files</text></g>
<g><text x="1170" y="114" font-weight="500" class="sm">Stale between runs</text><text x="1170" y="160" class="ax sm">Batch totals check each run</text></g>
<wave y="244" />
<text x="0" y="314" font-weight="500">Online real-time processing</text><text x="510" y="314" class="ax sm">(Polar Inc. web store)</text>
<g><rect x="0" y="340" width="290" height="128" rx="8" fill="var(--tint)" /><icon name="shopping-cart" x="145" y="360" size="52" class="green" /><text x="145" y="448" text-anchor="middle" class="sm">Single order</text></g>
<road y="404" from="310" to="440" class="green" />
<g><rect x="460" y="340" width="260" height="128" rx="8" fill="var(--tint)" /><icon name="shield-check" x="590" y="360" size="52" class="green" /><text x="590" y="448" text-anchor="middle" class="sm">Edit checks at entry</text></g>
<road y="404" from="740" to="870" class="green" />
<g><rect x="890" y="340" width="240" height="128" rx="8" fill="var(--tint)" /><icon name="database" x="1010" y="360" size="52" class="green" /><text x="1010" y="448" text-anchor="middle" class="sm">Updated at once</text></g>
<g><text x="1170" y="390" font-weight="500" class="sm">Always current</text><text x="1170" y="436" class="ax sm">Edit checks, access, and logs</text></g>
[phone]
buckets
- Batch processing ;; Biweekly payroll
  - Collects transactions over a period
  - Master files are stale between runs
  - Relies on batch totals (counts, dollars, hash)
- Online real-time ;; Web store orders
  - Updates master files at once on entry
  - Inventory and credit stay current
  - Relies on edit checks, access controls, and logs
```

<MultipleChoice id="MCQ-ISC-00032">

Grizzly Inc.'s cashier keys customer checks as they arrive, and the payments post to customer accounts in one nightly run. At 3 p.m., a credit clerk looks up a customer whose \$40,000 check was keyed that morning but has not cleared the bank. Which of the following statements about the customer's balance is correct?

- It reflects the payment, since each check updates the account when keyed
  > Updating the account as each check is keyed is real-time processing. Grizzly's application posts payments in a nightly batch.
- It omits the payment, since the bank has not yet cleared the check
  > The AIS does not wait for the bank to clear checks before posting. The balance omits the payment because of when the batch runs.
- [o] It omits the payment, since payments post only in the nightly run
  > In batch processing, master files are updated only when the batch runs, so the customer's balance at 3 p.m. still shows the \$40,000 as owed.
- It omits the payment, since credit clerks cannot see cash receipts
  > What the clerk sees is the customer's balance in the master file. Access to the cash receipts application has nothing to do with whether that balance is current.

Grizzly collects payments during the day and posts them together each night, which is batch processing. Between runs, the customer master file is out of date: the \$40,000 keyed in the morning will not reduce the customer's balance until the nightly run. The credit clerk is therefore looking at a balance that overstates what the customer owes. Real-time posting would keep the balance current, at the cost of relying on edit checks at entry rather than batch totals.

</MultipleChoice>

### The Audit Trail {/* #the-audit-trail */}

<Picture name="firewall-shield-wall" />

An **audit trail** links every amount in the financial statements back to the transactions that make it up, and every transaction forward to where it was recorded and reported. In a paper system the trail was physical: source documents, journals, and ledgers. In an AIS it is electronic, and it exists only if the system is built to keep it. Its elements are a unique identifier for each transaction (a document number assigned by the system), a record of who entered and approved it and when (user IDs and timestamps), links between related records (the sales order, shipping document, invoice, and journal entry for one sale), and logs of any changes to data after entry.

The design choice that most often breaks the trail is letting users change or delete posted entries. A sound AIS does not allow a posted transaction to be deleted or edited in place. An error is corrected with new entries, such as a reversing entry followed by the correct one, so the original, the correction, and who made each stay visible. Logs must also be protected from alteration and kept long enough to support audits.

**Example:** A Bear Co. clerk posts a \$12,000 utility bill to rent expense by mistake. Bear's ERP system will not let her edit the posted entry, so she records a reversing entry and then a new entry to utilities expense. Anyone tracing the utility bill later sees all three entries, each with her user ID and the time.

<MultipleChoice id="MCQ-ISC-00033">

Kodiak Corp. is choosing settings for the general ledger module of its new ERP system. The module will post about 40,000 entries a month, and Kodiak closes its books within five days after month-end. Which of the following settings best preserves the audit trail?

- Letting accountants edit posted entries while the period is open
  > Editing a posted entry in place overwrites the original, so no one can later see what was first recorded or who changed it.
- Letting the controller delete posted entries that contain errors
  > Deleting an entry erases it from the trail, whoever does it. Seniority does not preserve the record.
- Purging the log of data changes every 30 days to save storage
  > The change log is part of the audit trail. It must be kept long enough to support audits, not purged each month.
- [o] Requiring errors in posted entries to be fixed with new entries
  > Correcting with new entries keeps the original entry, the correction, and who made each visible, which is what the audit trail needs.

The audit trail links each reported amount to its transactions and each transaction to where it was recorded, with user IDs, timestamps, and change logs along the way. It survives only if posted entries are never edited in place or deleted: errors are corrected with reversing and correcting entries, and logs are protected and retained. Editing, deleting, or purging each destroys part of the trail, whatever the volume of entries or the speed of the close.

</MultipleChoice>

---

## Systems That Interact with ERP and AIS {/* #systems-that-interact-with-erp-and-ais */}

<Picture name="packages" />

An ERP system rarely works alone. It receives orders from e-commerce sites, sends payment files to banks, exchanges documents with customers and suppliers, sends data to payroll providers and data warehouses, and in some industries reads from or writes to a blockchain. The blueprint asks you to **recognize** these other systems, and it names two: electronic data interchange and blockchain.

Every one of these connections is an **interface**, and interfaces are control points. Data must arrive complete, accurate, and authorized, and it must not be duplicated or lost on the way. Typical interface controls include record counts and control totals compared on both sides, edit checks on incoming data, error queues that someone reviews, and reconciliations between the two systems.

<MultipleChoice id="MCQ-ISC-00034">

Bear Co.'s website sends orders to its ERP system through an encrypted interface. Orders that fail edit checks wait in an error queue for a clerk to correct and resubmit, but nobody has reviewed the queue for three weeks, and it holds 140 orders. Which of the following is the most likely effect?

- Invalid orders post to revenue and receivables uncorrected
  > The edit checks keep a rejected order out of the ERP system. It sits in the queue and posts nothing until someone corrects and resubmits it.
- Orders already filled are processed a second time
  > Duplicate processing comes from an order sent or entered twice. An unreviewed queue holds orders back rather than repeating them.
- [o] Customer orders go unfilled and unbilled
  > Many orders in the queue are real orders with fixable errors. Until someone corrects and resubmits them, they never reach the ERP system, so they are not shipped, invoiced, or recorded.
- Order details are altered on the way to the ERP system
  > Alteration in transit is a different interface risk, addressed here by encryption. The queued orders arrived intact but failed the edit checks.

An interface must deliver data complete, accurate, and authorized, without losing or duplicating it. Edit checks protect accuracy and validity by stopping bad records at the interface, but the records they stop are not discarded: they wait in an error queue. The queue is a control only if someone reviews it. Left alone, it becomes a place where transactions disappear, so completeness fails: Bear's customers do not get their goods, and Bear does not record the sales or receivables.

</MultipleChoice>

### Electronic Data Interchange (EDI) {/* #electronic-data-interchange-edi */}

**Electronic data interchange (EDI)** is the computer-to-computer exchange of business documents, such as purchase orders, invoices, shipping notices, and payment remittances, between trading partners in a standard format. Because the format is standard, the receiving system can process the document without anyone re-entering it. Partners connect directly over the internet or through a third-party network provider called a **value-added network (VAN)**, which receives, stores, and forwards each partner's documents.

<Picture name="zero-trust-keycard" />

EDI speeds up the order-to-cash (selling and collecting) and purchase-to-pay (buying and paying) cycles and removes keying errors. It also removes the paper trail and lets transactions flow with little human review, so the risks are unauthorized or fictitious transactions, transmission errors, and duplicate processing. Common controls are a **trading partner agreement** that sets out each party's responsibilities, authentication of each partner, encryption in transit, acknowledgments confirming each transmission was received, edit checks on incoming documents, and logs of all transactions sent and received.

**Example:** **Polar Inc.** sends purchase orders to **Bear Co.** by EDI, and each order automatically becomes a sales order in Bear Co.'s ERP system. Bear Co.'s system checks every incoming order against its customer master file and approved price list, sends Polar Inc. an acknowledgment, and compares the day's count of orders received with the count Polar Inc. reports sending.

<MultipleChoice id="MCQ-ISC-00035">

Bear Co. receives customer purchase orders by EDI through a value-added network, and each order becomes a sales order in its ERP system without being rekeyed. Bear's controller is concerned that an order could be lost between a customer's system and the ERP system without anyone noticing. Which control would best detect a lost order?

- Encrypting each transmission between Bear and its trading partners
  > Encryption protects an order's confidentiality in transit. It does nothing to reveal an order that never arrives.
- [o] Comparing the daily count of orders received with the count customers sent
  > A lost order makes the count Bear received fall short of the count the customer sent, so comparing the two detects it. Acknowledgments of each transmission serve the same purpose.
- Checking each incoming order against the customer master file and approved price list
  > This validity check catches orders from unknown customers or at unapproved prices. It works only on orders that arrive, so it cannot detect one that was lost.
- Signing a trading partner agreement that sets out each party's duties
  > The agreement assigns responsibilities, which supports the other controls, but it does not detect any particular lost transmission.

EDI removes the rekeying and the paper trail, so the controls must be built into the exchange itself. Completeness of transmission is shown by comparing what was sent with what was received: record counts or control totals agreed between the partners, and acknowledgments confirming that each transmission arrived. Encryption addresses confidentiality and tampering in transit, validity and edit checks address the orders that do arrive, and the trading partner agreement assigns responsibilities. Only the count comparison would reveal an order that never arrived.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00036">

Bear Co.'s ERP system receives Polar Inc.'s purchase orders by EDI and checks them against the customer master file and approved price list. An outsider on the value-added network sends orders with Polar's customer number and approved products. Which of the following controls would best prevent Bear from accepting these orders?

- [o] Authenticating each trading partner that sends documents
  > Authentication confirms that a document really comes from the partner it claims to come from, so orders from the outsider are rejected before they become sales orders.
- Checking each order against the customer master file and price list
  > Bear already performs this validity check, and the fictitious orders pass it because they carry Polar's real customer number and approved products and prices.
- Encrypting each transmission between Bear and its trading partners
  > Encryption keeps documents confidential and protects them from tampering in transit. It does not establish who sent a document.
- Logging every document Bear sends and receives
  > A log records the fictitious orders along with the real ones. It helps later investigation but does not stop Bear from accepting them.

EDI lets orders flow into the ERP system with little human review, so the risk of unauthorized or fictitious transactions must be met by controls built into the exchange. A validity check confirms that the details on a document are acceptable, but an impostor can copy valid details. Only authentication of the sending partner addresses who sent the document. Encryption protects documents in transit, and logs and acknowledgments help detect problems afterward, but none of them keeps an impostor's orders out.

</MultipleChoice>

### Blockchain {/* #blockchain */}

A **blockchain** is a ledger that is shared across a network of participants (called nodes) instead of being held by one party. New transactions are grouped into blocks. Each block carries a cryptographic hash (a digital fingerprint) of the block before it, so changing an old record would break the chain and be obvious to everyone. The participants follow a **consensus mechanism**, a set of rules for agreeing which new blocks are valid. Public blockchains let anyone participate; private or permissioned blockchains limit participation to approved members. Many blockchains also run **smart contracts**, programs that execute automatically when specified conditions are met, such as releasing a payment when a shipment is recorded.

<Picture name="old-computer" />

For the exam, see blockchain as one more system that exchanges data with the ERP and accounting systems. A company might track inventory across its supply chain on a shared blockchain, settle payments on one, or hold digital assets recorded on one. The ERP system receives data from the blockchain, or sends data to it, through an interface. The blockchain does not replace the company's own books. The entity still records its transactions in its general ledger, and the same interface questions apply: is the data coming from the blockchain complete and accurate, does it reconcile to the ledger, and who controls the private keys that authorize transactions?

```drawing
# EDI and blockchain both connect to the ERP through controlled interfaces
text: Side-by-side architecture comparing EDI and blockchain. EDI exchanges standard business documents between trading partners directly or over a value-added network, relying on partner authentication, encryption, acknowledgments, and daily count comparisons. Blockchain shares hash-linked blocks across network nodes under consensus rules and smart contracts, making later tampering obvious. Both feed the company's ERP and general ledger through an interface that still requires completeness, accuracy, and reconciliation controls.
svg h=540
<text x="0" y="38" font-weight="500">EDI (partner exchange)</text>
<g><rect x="0" y="64" width="240" height="128" rx="8" fill="var(--building)" /><icon name="file-text" x="120" y="86" size="52" /><text x="120" y="172" text-anchor="middle" class="sm">Standard doc</text></g>
<road y="128" from="260" to="420" />
<g><rect x="440" y="64" width="280" height="128" rx="8" fill="var(--building)" /><text x="580" y="120" text-anchor="middle" font-weight="500" class="sm">Internet or VAN</text><text x="580" y="164" text-anchor="middle" class="ax sm">Auth &amp; encrypted</text></g>
<road y="128" from="740" to="950" class="green" />
<text x="0" y="232" class="ax sm">Partner agreement, auth, acknowledgments, counts</text>
<wave y="274" />
<text x="0" y="340" font-weight="500">Blockchain (shared ledger)</text>
<g><rect x="0" y="366" width="180" height="114" rx="8" fill="var(--building)" /><text x="90" y="416" text-anchor="middle" class="sm" font-weight="500">Block 1</text><text x="90" y="458" text-anchor="middle" class="ax sm">Hash A</text></g>
<icon name="link" x="218" y="400" size="46" />
<g><rect x="256" y="366" width="180" height="114" rx="8" fill="var(--building)" /><text x="346" y="416" text-anchor="middle" class="sm" font-weight="500">Block 2</text><text x="346" y="458" text-anchor="middle" class="ax sm">Prev: A</text></g>
<icon name="link" x="474" y="400" size="46" />
<g><rect x="512" y="366" width="208" height="114" rx="8" fill="var(--building)" /><text x="616" y="416" text-anchor="middle" class="sm" font-weight="500">Block 3</text><text x="616" y="458" text-anchor="middle" class="ax sm">Consensus</text></g>
<road y="423" from="740" to="950" class="green" />
<text x="0" y="522" class="ax sm">Hash integrity, private keys, GL reconciliation</text>
<g><rect x="970" y="64" width="320" height="416" rx="8" fill="var(--tint)" /><icon name="shield-check" x="1130" y="136" size="76" class="green" /><text x="1130" y="266" text-anchor="middle" font-weight="500">Interface</text><text x="1130" y="316" text-anchor="middle" class="ax sm">Counts &amp; totals</text><text x="1130" y="356" text-anchor="middle" class="ax sm">Edit checks</text><text x="1130" y="396" text-anchor="middle" class="ax sm">Error queue</text></g>
<road y="272" from="1310" to="1410" class="green" />
<g><rect x="1430" y="140" width="250" height="264" rx="8" fill="var(--building)" /><icon name="database" x="1555" y="186" size="72" /><text x="1555" y="314" text-anchor="middle" font-weight="500">ERP / GL</text><text x="1555" y="360" text-anchor="middle" class="ax sm">Company books</text></g>
[phone]
buckets
- EDI ;; Partner-to-partner
  - Standard POs, invoices, notices
  - Sent direct or via a VAN
  - Needs partner auth, encryption, acknowledgments, counts
- Blockchain ;; Shared across nodes
  - Hash-linked blocks resist tampering
  - Consensus and smart contracts
  - Needs private key controls and GL reconciliation
note Same interface rule for both ;; Neither replaces the general ledger; reconcile imported data and check counts on both sides
```

:::note[Removed for 2027]

The 2026 Blueprint also asked candidates to explain how the COSO internal control framework can be used to evaluate blockchain risks in financial reporting, based on COSO's *Blockchain and Internal Control: The COSO Perspective*. The 2027 Blueprint removed both that task and the publication, and the last ISC window under the 2026 Blueprint closed on October 31, 2026. If older review materials walk you through applying the five COSO components to blockchain, you can skip that material. What remains is recognizing blockchain as a system that exchanges data with the ERP system, and the interface questions above.

:::

<MultipleChoice id="MCQ-ISC-00037">

Polar Inc. and its suppliers record shipments on a permissioned blockchain, and Polar's ERP system imports the records each night through an interface. The controller says the data needs no further controls because every block carries a hash of the block before it. Which of the following is the best reply?

- Permissioned blockchains need interface controls, but public blockchains do not
  > Whether a blockchain is public or permissioned changes who may take part, not whether the data crossing an interface is complete and accurate. Both need interface controls.
- The blockchain replaces Polar's inventory records, so reconciliation is unnecessary
  > The blockchain does not replace Polar's own books. Polar still records inventory in its ledger and should reconcile it with the blockchain.
- Consensus among the nodes confirms that each recorded shipment actually occurred
  > The consensus mechanism checks that a new block follows the network's rules. It cannot confirm that a shipment entered by a member really happened as recorded.
- [o] Hashing reveals later tampering, not whether a record was accurate when entered
  > The hash links make a change to an old block obvious, but a shipment recorded wrongly in the first place stays wrong, and the import can still drop or duplicate records.

A blockchain is good at showing that its records have not been altered since they were added. It does not make those records accurate, and it does nothing for the interface that carries them into the ERP system. Polar still needs the usual interface controls (record counts or control totals compared on both sides, edit checks, and an error queue someone reviews), a reconciliation of the imported data with its ledger, and control over the private keys that authorize its own transactions.

</MultipleChoice>

### Integrated Suites and Best-of-Breed Systems {/* #integrated-suites-and-best-of-breed-systems */}

<Picture name="weigh-dates" />

Not every company runs one ERP suite for everything. Some choose the best application for each function: a specialized e-commerce platform, a separate payroll system, a planning tool for production, and an ERP or accounting system at the center. This **best-of-breed** approach buys stronger features in each area at the cost of more connections. Each separately bought application keeps its own database, so the same data (a customer, a product, an employee) may be held in several places, and every connection between applications is another interface that must deliver data complete and accurate.

An **integrated suite** makes the opposite trade. Its modules share one database, so data is entered once and there are few interfaces to control, but a module may do less than a specialized product would. Many companies land in between, with an ERP suite at the core and a few specialized systems connected to it.

For control purposes, the difference shows up in the interfaces and the master data. Moving from a suite toward best-of-breed systems adds interface controls (counts and totals compared on both sides, error queues, reconciliations), and it requires deciding which system holds the authoritative copy of each master record, so that the copies do not drift apart.

**Example:** Kodiak Corp. replaces its ERP suite's payroll module with a specialized payroll system. Employee records now live in both the human resources module and the payroll system, and each pay period's results come back to the general ledger through an interface. Kodiak names the human resources module as the source of employee master data, sends its changes to payroll automatically, and reconciles each payroll posting to the payroll register.

<MultipleChoice id="MCQ-ISC-00038">

Panda Industries plans to replace its ERP suite's sales module with another vendor's order management system, which will keep its own database and send each order to the ERP system for billing and posting. Which of the following control considerations does this change create most directly?

- Panda will no longer need edit checks on incoming orders
  > Orders still need edit checks wherever they are entered. Moving order entry to another system does not remove the need.
- [o] Every order will cross a new interface to the ERP system
  > A separate system with its own database sends each order to the ERP system through an interface, a new control point where orders can be lost, duplicated, or altered.
- The remaining ERP modules will stop sharing a single database
  > The ERP modules that stay, such as billing and the general ledger, still share their database. What changes is that order entry moves outside it.
- The new system will make the ERP general ledger unnecessary
  > The general ledger stays in the ERP system, and the new system sends it orders for billing and posting.

An integrated suite keeps its modules on one shared database, with few interfaces to control. Choosing a best-of-breed application for one function buys better features but adds a connection: Panda's orders will now be entered in one database and sent to another. That interface needs the usual controls, such as record counts and control totals compared on both sides, an error queue that someone reviews, and a reconciliation of orders sent with orders billed, and Panda must decide which system holds the authoritative customer and product records.

</MultipleChoice>

---

## Controls Over Processing Integrity {/* #controls-over-processing-integrity */}

**Processing integrity** means that system processing is complete, valid, accurate, timely, and authorized to meet the entity's objectives. It is one of the five Trust Services categories, so it can be the subject of a SOC 2® engagement as well as an everyday control concern.

Processing controls are usually grouped by where they act:

| Control Type | Purpose | Examples |
|---|---|---|
| **Input controls** | Make sure data entered is complete, accurate, and authorized | Validation checks, required fields, approvals, batch totals |
| **Processing controls** | Make sure data is processed correctly and completely | Run-to-run totals, sequence checks, limit and reasonableness checks |
| **Output controls** | Make sure output is complete, accurate, and reaches only authorized recipients | Reconciling output to input, distribution lists, output logs |

Input validation deserves special attention because errors are cheapest to stop at the point of entry:

| Control | What It Does | Example |
|---|---|---|
| **Validity check** | Compares the entry with a list of valid values | The customer ID must exist in the customer master file |
| **Range (limit) check** | Confirms a value falls within set bounds | An hourly wage must be between \$7.25 and \$500.00 |
| **Completeness check** | Confirms required fields are filled in | An invoice cannot be saved without a purchase order number |
| **Check digit** | Uses a formula to catch mistyped identification numbers | Validates the last digit of a bank routing number |
| **Batch totals** | Compares control totals (record counts, dollar totals, hash totals) before and after processing | The total of invoices entered must equal the batch control total |
| **Duplicate check** | Rejects a transaction already entered | The system refuses a second payment of the same invoice number |

<Picture name="two-key-encryption" />

A **hash total** is the sum of a field that has no meaning as a total, such as vendor or employee numbers. Nobody uses the figure itself; it exists only so that a record added, dropped, or altered between two points changes the total and shows up.

```drawing
# Six input edit-check validation gates catch errors at entry
text: Six input controls stopping specific invalid entries before processing: a check digit catches a transposed customer ID (42136), a validity check catches an unknown customer or product code (ZX), a range or limit check catches an hourly wage above the $7.25 to $500.00 limit ($650.00), a completeness check stops an invoice missing a required purchase order number, a duplicate check stops a repeated vendor invoice number (3318), and a batch or hash total catches a record dropped or altered across the batch.
slide: isc/1.6/screen
svg h=740
<rect x="0" y="0" width="980" height="736" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="52" y="78" font-weight="500">Transaction entry</text><text x="928" y="78" text-anchor="end" class="ax">Before posting</text>
<rect x="494" y="167" width="130" height="16" fill="var(--marker)" /><text x="52" y="176" class="ax">Customer ID</text><text x="500" y="176">42136</text><path class="gr" d="M500 198H928" /><text x="1060" y="158" font-weight="500">Check digit</text><text x="1060" y="196" class="ax sm">Formula catches transposed digits</text>
<rect x="494" y="267" width="60" height="16" fill="var(--marker)" /><text x="52" y="276" class="ax">Product code</text><text x="500" y="276">ZX</text><path class="gr" d="M500 298H928" /><text x="1060" y="258" font-weight="500">Validity check</text><text x="1060" y="296" class="ax sm">Compares with master file list</text>
<rect x="494" y="367" width="150" height="16" fill="var(--marker)" /><text x="52" y="376" class="ax">Hourly wage</text><text x="500" y="376">$650.00</text><path class="gr" d="M500 398H928" /><text x="1060" y="358" font-weight="500">Range (limit) check</text><text x="1060" y="396" class="ax sm">Outside $7.25 to $500.00 bounds</text>
<rect x="494" y="467" width="170" height="16" fill="var(--marker)" /><text x="52" y="476" class="ax">Purchase order</text><text x="500" y="476" class="ax">(blank)</text><path class="gr" d="M500 498H928" /><text x="1060" y="458" font-weight="500">Completeness check</text><text x="1060" y="496" class="ax sm">Required field cannot be empty</text>
<rect x="494" y="567" width="104" height="16" fill="var(--marker)" /><text x="52" y="576" class="ax">Invoice number</text><text x="500" y="576">3318</text><path class="gr" d="M500 598H928" /><text x="1060" y="558" font-weight="500">Duplicate check</text><text x="1060" y="596" class="ax sm">Invoice 3318 was already paid</text>
<rect x="494" y="667" width="196" height="16" fill="var(--marker)" /><text x="52" y="676" class="ax">ID sum (batch)</text><text x="500" y="676">Off by 180</text><path class="gr" d="M500 698H928" /><text x="1060" y="658" font-weight="500">Batch / hash total</text><text x="1060" y="696" class="ax sm">Catches dropped or altered record</text>
[phone]
table tight Invalid entry | <Control that catches it
- Customer ID 42136 (transposed) | <Check digit
- Product code ZX (not on list) | <Validity check
- Hourly wage $650 (over $500) | <Range (limit) check
- Purchase order left blank | <Completeness check
- Invoice 3318 entered twice | <Duplicate check
- Batch ID sum off from slip | <Hash / batch total
```

<MultipleChoice id="MCQ-ISC-00039">

Panda Industries' production department sends a batch of 60 job time tickets to the payroll office with a control slip showing the sum of the 60 employee numbers on the tickets. After the tickets are keyed, the payroll system adds up the employee numbers entered and compares the result with the control slip. Which control is this?

- Check digit
  > A check digit is computed by formula from the other digits of a single identification number, and it catches that number being mistyped at entry. It is not a total of a batch.
- Record count
  > A record count compares the number of documents, 60 here. The slip shows the sum of the employee numbers, and a count alone would miss a ticket keyed under the wrong employee number.
- Dollar total
  > A dollar (financial) total adds a money field, such as gross pay. Employee numbers are not amounts and mean nothing when added together.
- [o] Hash total
  > A hash total sums a field that has no meaning as a total, such as employee numbers, so that a ticket added, dropped, or keyed under a different employee number changes the total.

Batch totals compare a control figure prepared before entry with the same figure computed after entry. A record count compares the number of items, a dollar total compares a money amount such as gross pay, and a hash total compares the sum of a field, such as employee numbers, that no one uses as a total. The control slip here holds the sum of the employee numbers, so the control is a hash total. It would catch a ticket charged to the wrong employee, which neither a record count nor a total of hours would reveal.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00040">

Grizzly Inc. entered and paid a vendor's invoice twice, once from a mailed copy and once from an emailed one. Both entries were complete, with the same invoice number, valid vendor number, and amount within the vendor's limit. Which of the following input controls would have prevented the second payment?

- Validity check
  > A validity check compares an entry with a list of valid values, such as the vendor master file. The vendor number was valid both times.
- [o] Duplicate check
  > A duplicate check rejects a transaction already entered, such as a second invoice with the same vendor and invoice number, which is exactly what was paid twice.
- Range check
  > A range or limit check confirms that a value falls within set bounds. The amount was within the vendor's limit both times.
- Completeness check
  > A completeness check confirms that required fields are filled in. Both entries were complete.

Each input validation control catches a different kind of error. The second entry here was valid, within range, and complete, so validity, range, and completeness checks all pass it. What made it wrong is that it repeated a transaction already recorded, and only a duplicate check, which compares a new invoice's vendor and invoice number with those already entered, would stop it.

</MultipleChoice>

### Processing Integrity in a SOC 2® Engagement {/* #processing-integrity-in-a-soc-2-engagement */}

In a SOC 2® engagement that includes processing integrity, the service auditor evaluates the service organization's controls against five additional criteria, on top of the common criteria that apply to every SOC 2® engagement:

| Criterion | In Plain English |
|---|---|
| **PI1.1** | The entity defines and communicates what it processes: data definitions and product and service specifications |
| **PI1.2** | Controls over inputs make them complete and accurate |
| **PI1.3** | Controls over processing produce the intended results |
| **PI1.4** | Output is delivered completely, accurately, and on time, in line with specifications |
| **PI1.5** | Inputs, items in processing, and outputs are stored completely and accurately |

The input, processing, and output controls above are the controls a service auditor maps to these criteria. Each finding is either a **design deficiency** (a needed control is missing, or would not meet the criterion even if performed perfectly, such as a data feed with no reconciliation at all) or an **operating deviation** (a suitably designed control that was not performed as designed, such as an unreconciled batch released without review). [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) explains how to tell the two apart and how a finding reaches the report, and the [processing integrity case](../soc-engagements/soc-2-control-cases.md#case-1-processing-integrity) in SOC 2® Control Cases follows a bank feed import check that could not detect files that never arrived.

<MultipleChoice id="MCQ-ISC-00041">

Honeycomb & Hollow LLP is performing a SOC 2® Type 2 engagement on Kingfisher Industries' claims processing system, with processing integrity in scope. Which of the following findings is a design deficiency rather than an operating deviation?

- [o] Claims received through the client portal are posted with no comparison of counts received and posted
  > No control addresses the risk that a claim received is never posted, so processing could be incomplete even if every existing control were performed perfectly. A missing control is a design deficiency.
- A supervisor released 3 of 40 sampled batches without reviewing their batch totals against the control report
  > The batch total review is a suitably designed control that was not performed for 3 batches. A designed control that is skipped is an operating deviation.
- An input edit check on claim amounts was switched off for two days during an upgrade, against company policy
  > The edit check is suitably designed, and policy required it to stay on. Switching it off for two days is a failure to operate as designed, an operating deviation.
- A reviewer signed off on a weekly exception report without investigating 4 of the items listed on the report
  > The exception review is a suitably designed control. Signing off without following up the listed items means it was not performed as designed, an operating deviation.

Each SOC 2® finding is either a design deficiency, where a needed control is missing or would not meet the criterion even if performed perfectly, or an operating deviation, where a suitably designed control was not performed as designed. Three of the findings describe controls that exist and are suitable but were skipped, switched off, or done carelessly. Only the portal finding describes a risk that no control addresses: nothing would show that every claim received was posted, which the processing integrity criteria over complete inputs and processing (PI1.2 and PI1.3) require. The service auditor treats it as a design deficiency whether or not any claim was actually lost.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00042">

Kingfisher Industries, a payroll processor, gives each client a document with the required file layout, field definitions, and deadlines and the specifications of the registers it returns. In a SOC 2® engagement on processing integrity, which of the following criteria does this control most directly address?

- [o] PI1.1, which covers defining and communicating processing specifications
  > PI1.1 asks the entity to define and communicate what it processes: data definitions and product and service specifications. Kingfisher's document does exactly that.
- PI1.2, which covers controls over the completeness and accuracy of inputs
  > The document tells clients how inputs must look, but PI1.2 is met by controls that check the inputs received, such as edit checks and batch totals.
- PI1.4, which covers delivering output completely, accurately, and on time
  > The document describes the registers Kingfisher returns, but PI1.4 is met by controls over the output itself, such as reconciling it to input before delivery.
- PI1.5, which covers storing inputs and outputs completely and accurately
  > PI1.5 concerns how inputs, items in processing, and outputs are stored. Publishing specifications to clients is not a storage control.

The processing integrity criteria follow the flow of data. PI1.1 comes first: the entity defines what it processes and communicates the data definitions and service specifications to the people who rely on them. PI1.2 through PI1.4 then cover controls over inputs, processing, and outputs, and PI1.5 covers storage. A document that tells clients how to format their files and what reports they will get is a PI1.1 control, even though it mentions inputs and outputs, because it defines the specifications rather than checking data against them.

</MultipleChoice>

### Run-to-Run Totals and Sequence Checks {/* #run-to-run-totals-and-sequence-checks */}

<Picture name="three-gates" />

Input controls stop errors at entry. Two of the processing controls in the first table catch what happens afterward, as data moves through the system.

A **run-to-run total** carries a control total from one processing step to the next. Payroll is the usual example. The time entry run closes with total hours; the pay calculation run must open with the same total hours, and the posting run must post the same total gross pay that the calculation produced. If a run's opening total differs from the previous run's closing total, records were lost, duplicated, or altered between the runs, even though each run worked correctly on whatever it received. A batch total cannot see this, because it compares a control figure with what was keyed and stops at entry.

A **sequence check** confirms that records are in order and that a series of prenumbered documents or system-assigned numbers has no gaps and no duplicates. A gap in check numbers may be a check that was voided, lost, or stolen. A gap in shipping document numbers may be a shipment that was never billed. The check works only if someone investigates every gap and duplicate it reports.

**Example:** Bear Co.'s time entry run for one week closes with 310 time cards and 12,480 hours. The pay calculation run opens with 309 cards and 12,440 hours. The run-to-run comparison shows that one card with 40 hours was lost between the runs, and payroll stops until the card is found and processed.

```drawing
# Run-to-run totals bridge each step and catch Bear Co.'s missing card
text: A bridge of Bear Co.'s weekly payroll hours across processing runs. The time entry run closes with 310 cards and 12,480 hours. One time card of 40 hours is lost between runs, so the pay calculation run opens with 309 cards and 12,440 hours. The mismatch halts payroll before the posting run starts.
[left 54]
bridge h=420 min=12380
- (start) Time entry // closes | 12480
- green Lost card // (1 of 310) | -40
- (total) Pay calc // opens | 12440
small Hours carried between runs (310 cards down to 309)
[right]
list numbers
- Time entry closes ;; 310 cards, 12,480 hours
- Pay calculation opens ;; 309 cards, 12,440 hours: __mismatch halts run__
- Posting run ;; Blocked until the missing 40-hour card is found
note Batch total vs. run-to-run ;; Batch totals check entry; run-to-run totals guard every handoff afterward
[phone]
bridge h=380 min=12380
- (start) Entry closes | 12480
- green Lost card | -40
- (total) Calc opens | 12440
list numbers
- Time entry closes ;; 310 cards, 12,480 hours
- Pay calc opens ;; 309 cards, 12,440 hours: __halted__
- Posting run ;; Held until missing card is found
note Batch total vs. run-to-run ;; Batch totals check entry; run-to-run totals guard every handoff afterward
```

<MultipleChoice id="MCQ-ISC-00043">

Panda Industries' time entry run compares the hours keyed for each batch of time cards with a control slip, then passes the records to a separate run that calculates gross pay. Which of the following controls would detect a time card keyed correctly but lost between the two runs?

- A batch total of hours checked against the control slip
  > The batch total compares the slip with what was keyed, and those agreed. It checks entry, so it cannot see a record lost afterward.
- [o] A run-to-run total of hours between the two runs
  > A run-to-run total compares the time entry run's closing hours with the pay calculation run's opening hours, so a card lost between the runs shows up as a difference.
- A hash total of employee numbers checked at entry
  > A hash total checked at entry also stops at entry. Like the batch total, it agreed when the cards were keyed.
- A range check on the hours keyed for each employee
  > A range check tests one value as it is entered. A card lost after entry leaves no value to test.

Each control total works between two specific points. Batch totals and hash totals checked at entry compare a figure prepared before keying with what was keyed, so they confirm the input. A run-to-run total compares the closing totals of one processing run with the opening totals of the next, so it is the control that sees records lost, duplicated, or altered between runs. Panda's card was keyed correctly and lost later, so only the run-to-run total would catch it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00044">

Grizzly Inc.'s accounts payable system prints prenumbered checks and records each check in the disbursements journal. Grizzly wants a daily report listing any check number that is missing from the journal or appears in it twice, since a missing number could mean a blank check was lost, stolen, or used without being recorded. Which of the following controls produces this report?

- [o] A sequence check
  > A sequence check confirms that a series of prenumbered documents has no gaps and no duplicates, and it reports each one for investigation.
- A duplicate check
  > A duplicate check rejects a transaction already entered, such as a second payment of the same invoice. It works on each entry as it is made, so it might stop a repeated number, but it cannot see a check that was never recorded.
- A limit check
  > A limit check confirms that a value falls within set bounds. A missing check has no amount to test.
- A completeness check
  > A completeness check confirms that the required fields of a record are filled in. It works on records that exist, not on a record that is missing from a series.

Prenumbered documents are a control only if someone accounts for the numbers. A sequence check does that automatically: it lists the gaps and duplicates in a series, here the check numbers in the disbursements journal, so that someone can find out whether a missing check was voided, lost, stolen, or used without being recorded. Duplicate, limit, and completeness checks all test entries as they are made, and none of them can notice an entry that was never made.

</MultipleChoice>

### Output Controls {/* #output-controls */}

<Picture name="robot-test" />

Output is where processing reaches people: reports, payroll registers, checks, invoices, and files sent to banks and customers. Output controls make sure it is complete and accurate and that it reaches only the people entitled to it.

For completeness and accuracy, output is reconciled to input and to control totals before it is released: the payroll register's total gross pay agrees with the pay calculation run, and the number of direct deposits agrees with the number of employees paid. Someone also scans the output for reasonableness, since a register that matches its control totals can still contain a figure no one would expect. Error and exception reports are output too, and they work only if someone reviews each item and follows it up.

For distribution, sensitive output goes only to authorized recipients. Reports are delivered through access-controlled folders or portals rather than shared printers or open email, a distribution list says who receives each report, and an output log records what was sent to whom. When output is no longer needed, it is kept for its required retention period and then destroyed securely, by shredding paper or securely deleting files.

**Example:** Kodiak Corp.'s payroll register lists every employee's pay rate, gross pay, and bank account. It used to print on a shared printer in the office. Kodiak now posts it to a folder that only the payroll manager and the controller can open, and the system logs each time the file is opened.

<MultipleChoice id="MCQ-ISC-00045">

Kingfisher Industries runs payroll for client companies. After each pay calculation run, it produces the client's payroll register and a direct deposit file for the client's bank. Which procedure, performed before the file is sent, gives the best assurance that the file is complete and accurate?

- Encrypting the file before sending it to the bank
  > Encryption protects the file's confidentiality in transit. It says nothing about whether the payments in it are complete and correct.
- Sending the file only to addresses on a distribution list
  > A distribution list controls who receives output, not whether the output is complete and accurate.
- [o] Agreeing the file's count and total to the payroll register
  > Reconciling output to control totals before release shows that the file holds the same number of payments, for the same total, as the register it came from.
- Keeping a copy of the file for the required retention period
  > Retention supports later review and audit, but it does not check the file before it is sent.

Output controls cover two things: whether output is complete and accurate, and whether it reaches only authorized recipients. Completeness and accuracy come from reconciling output to input and control totals before release, here agreeing the direct deposit file's record count and dollar total to the payroll register. Encryption and distribution lists protect who sees the file, and retention keeps it for later, but none of them would catch a payment missing from the file or an amount that changed.

</MultipleChoice>

---

## Reconciling Actual Processes to Documented Procedures {/* #reconciling-actual-processes-to-documented-procedures */}

<Picture name="test-center" />

Organizations document their processes as **flowcharts**, **business process diagrams** (often in the standard Business Process Model and Notation, BPMN), and **narratives** that describe the steps, controls, and people in words, and the blueprint asks you to reconcile what actually happens in a key process to what that documentation says. The tool is a **walkthrough**: trace a transaction from initiation through processing, recording, and reporting, and compare each observed step, document, person, and tool with the documentation. Each difference is then sorted as out-of-date documentation, an inefficient step, a control missing from the design, or a documented control that was not performed (a deviation), and a walkthrough shows only that a control is implemented, not that it operated throughout a period. The [Reconciling and Improving Processes](../data-management/reconciling-and-improving-processes.md#reconciling-the-observed-process-to-the-documented-process) chapter explains the method and works a full purchase-to-pay case.

<MultipleChoice id="MCQ-ISC-00046">

Bear Co.'s narrative says the receiving clerk signs a paper receiving report for every delivery. The auditor finds that the clerk instead scans each packing slip into the ERP system, which records the quantity, user ID, and time and blocks payment until the receipt is entered. Which of the following best describes this difference?

- [o] Out-of-date documentation
  > The control still operates, in electronic form, and does what the signed report did. The narrative simply has not caught up with the process and should be updated.
- An inefficient step
  > An inefficient step adds work without adding control. The electronic receipt replaced a manual step and still controls payment.
- A control missing from the design
  > Nothing is missing: the electronic receipt records who received the goods and blocks payment until it is entered, so the design still has the control.
- A deviation from a documented control
  > A deviation is a documented control that was not performed. Here the receiving control was performed, just in a different form than the narrative describes.

A walkthrough compares the observed process with the documentation, and each difference is sorted by what it means. When the process has changed but still achieves the same control, the documentation is out of date and should be revised. A deviation means a control was not performed, a design gap means a needed control does not exist, and an inefficient step is work that adds no control. The auditor would also note that the walkthrough shows the electronic control is implemented, not that it operated all year.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00047">

In a walkthrough of Kodiak Corp.'s sales process, every step matches the flowchart. Neither the process nor the flowchart includes a credit check before goods ship, and the order traced went on open account to a new customer with no credit history. Which of the following best describes this finding?

- Out-of-date documentation
  > Documentation is out of date when the process has changed but the flowchart has not. Here the flowchart and the process agree step for step.
- An inefficient step
  > An inefficient step is work that adds no control. The finding is not an extra step but a step that does not exist.
- A deviation from a documented control
  > A deviation is a documented control that was not performed. No credit check is documented, so none was skipped.
- [o] A control missing from the design
  > Neither the documentation nor the process addresses the risk of shipping to customers who cannot pay, so the design lacks a needed control.

A walkthrough sorts each finding by what it means. When the process and its documentation agree but neither includes a control the risks call for, the gap is in the design: performing the documented steps perfectly would still let goods ship to customers who cannot pay. A deviation needs a documented control that was skipped, out-of-date documentation needs a process that has moved away from its flowchart, and an inefficient step is work that adds nothing. Kodiak should add a credit check for new customers before shipment.

</MultipleChoice>

---

## Improving the Performance of an AIS {/* #improving-the-performance-of-an-ais */}

The blueprint also asks you to determine changes that would improve how an AIS performs. Three are named.

**Robotic process automation (RPA)** uses software "bots" to perform repetitive, rule-based tasks that people used to do by hand: matching invoices to purchase orders and receiving reports, comparing bank transactions to the ledger, posting recurring journal entries, or compiling standard reports. Bots work quickly, around the clock, and consistently, and they log what they do. The catch is that a bot automates whatever process it is given, flaws included. Bots also break when the systems they read from change, and each bot needs its own credentials, which should carry only the access the task requires. So RPA needs controls of its own: change management over the bot's logic, monitoring of its output, and least-privilege access.

**Example:** **Grizzly Inc.**'s accounts payable clerks match 2,000 vendor invoices a month to purchase orders and receiving reports by hand, at about 6 minutes each, or 200 hours a month. The work follows fixed rules and draws on stable systems, so it suits RPA. A bot matches the invoices that agree and routes the rest to a clerk. If 90% match automatically, the clerks review only 200 exceptions a month, about 20 hours of work. Grizzly Inc. should also add the bot's own controls: approval and testing of its matching rules, a clerk who works the exception queue every day, and a bot account that can match invoices but cannot approve payments.

```drawing
# RPA cuts Grizzly Inc.'s manual invoice matching from 200 hours to 20
text: Two bars on a 200-hour monthly scale for Grizzly Inc.'s 2,000 monthly vendor invoices. Before RPA, accounts payable clerks manually match all 2,000 invoices at 6 minutes each, taking 200 hours a month. After RPA, a bot matches 90% (1,800 invoices, saving 180 hours) and routes the remaining 200 exceptions to clerks for 20 hours of manual review. The bot still requires change management, daily exception review, and least-privilege credentials.
stack max=200 Before RPA: all 2,000 invoices matched by hand
- gray 200 200 hours ;; Clerks match 2,000 invoices (6 min each)
stack max=200 After RPA: 90% matched by bot, 10% reviewed by clerks
- green 180 180 hours saved ;; Bot matches 1,800 invoices
- dark 20 20 hours ;; 200 exceptions
note Bot controls required ;; Change management for rules, daily exception queue review, and least-privilege bot access
```

**Outsourcing** moves a process, such as payroll or IT hosting, to a service organization. It can lower costs and bring in specialized skills, but the entity keeps responsibility for the process. It will need the provider's SOC report to understand the provider's controls, and it must perform the complementary user entity controls the report assumes.

**System changes** such as upgrading or replacing an AIS can improve integration and automate controls. They also bring conversion risk, which the [Change Management](./change-management.md) chapter covers.

Often the cheapest improvement is none of these: removing a step that adds nothing, or turning on features the ERP system already has, such as automatic matching and workflow approval. The [Polar Inc. case](../data-management/reconciling-and-improving-processes.md#case-polar-inc-purchase-to-pay) in Reconciling and Improving Processes compares RPA, ERP configuration, and outsourcing for an accounts payable process, with their costs and the controls each needs.

<MultipleChoice id="MCQ-ISC-00048">

Bear Co. is considering robotic process automation (RPA) for several accounting tasks. Which task is the best candidate for a software bot?

- Estimating the allowance for credit losses on overdue customer accounts
  > The estimate requires judgment about each customer's ability to pay. A bot follows fixed rules and cannot make that judgment.
- Negotiating payment terms with new suppliers by email
  > Negotiation is judgmental and differs from supplier to supplier, so there are no fixed rules for a bot to follow.
- [o] Matching 3,000 monthly vendor invoices to purchase orders and receipts
  > This is high-volume, repetitive work that follows fixed rules and draws on stable data, which suits RPA. The bot can route the invoices that do not match to a clerk.
- Pulling data from a legacy billing system scheduled for replacement next month
  > A bot reads screens and files the way a person does, so it breaks when the system it reads from changes. Building one for a system about to be replaced wastes the effort.

RPA suits tasks that are repetitive, high in volume, rule-based, and drawn from stable systems, such as matching invoices to purchase orders and receiving reports. It does not suit judgment (estimates and negotiations) or systems that are about to change. Even for a good candidate, Bear would need the bot's own controls: approval and testing of its matching rules under change management, a bot account with only the access the task requires, and someone who monitors its output and works its exceptions every day.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00049">

Kingfisher Industries processes Polar Inc.'s payroll. Its SOC 1® Type 2 report says its controls achieve their objectives only if user entities review its reports of pay rate and bank account changes. Polar has never reviewed them, reasoning that outsourcing moved responsibility to Kingfisher. Which of the following statements is correct?

- Polar has no gap, because the Type 2 report shows Kingfisher's controls operated
  > The report's conclusions assume that user entities perform the controls it lists. Kingfisher's controls operating does not cover a review that only Polar can do.
- Polar has no gap, because outsourcing transferred responsibility for payroll
  > Outsourcing moves the work, not the responsibility. Polar remains responsible for its payroll and its financial reporting.
- Polar has a gap, but Kingfisher must close it by reviewing the reports itself
  > The review is assigned to user entities because only Polar knows which pay rate and bank account changes it authorized. Kingfisher cannot do it for Polar.
- [o] Polar has a gap, because it must perform the user controls the report assumes
  > The report lists the review as a complementary user entity control. Until Polar performs it, unauthorized changes to its payroll could go unnoticed.

Outsourcing can lower cost and bring in specialized skills, but the entity keeps responsibility for the outsourced process. It relies on the provider's SOC report to understand the provider's controls, and the report's conclusions hold only if the user entity performs the complementary user entity controls it lists. Polar should start reviewing the change reports each pay period, and its auditor would treat the missing review as a deficiency in Polar's own controls.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| ERP systems | One integrated database across business functions; a weakness in one module flows into others |
| AIS business processes | Sales, collections, purchasing, disbursements, payroll, production, treasury, fixed assets, and reporting |
| Interacting systems | EDI, blockchain, banks, e-commerce, and other systems connect through interfaces that need completeness and accuracy controls |
| Processing integrity | Input, processing, and output controls; in SOC 2®, criteria PI1.1-PI1.5 |
| Design vs. operation | A design deficiency fails even if performed perfectly; an operating deviation is a good control not performed as designed; see [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) |
| Walkthroughs | Trace a transaction, compare each step with the documentation, and classify the differences; see [Reconciling and Improving Processes](../data-management/reconciling-and-improving-processes.md) |
| Improving an AIS | RPA, outsourcing, and system changes, each with its own control needs |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00004 */} **Bear Co.**'s ERP system accepted a sales order for a product that had been discontinued and removed from the product master file. What input control is missing?

2. {/* #PRB-ISC-00005 */} **Polar Inc.**'s flowchart for cash disbursements requires two approvals for payments over \$10,000. In a walkthrough, the auditor sees that the second approval is routinely skipped for payments to long-standing vendors. Is this a design deficiency or an operating deviation?

3. {/* #PRB-ISC-00006 */} **Bear Co.** uses an RPA bot to prepare bank reconciliations. Six months after the bot goes live, the bank changes its statement format and the bot begins misclassifying transactions. Nobody notices until quarter-end. Which controls over the bot failed?

4. {/* #PRB-ISC-00007 */} **Kingfisher Industries** receives customer purchase orders electronically, in a standard format, directly into its ERP system. Last month several orders were processed twice. What kind of system is sending the orders, and which controls would catch the problem?

:::tip[Answers]

1. A **validity check**. The system should confirm that the product code on the order exists in the current product master file and reject the order if it does not.

2. An **operating deviation**. The documented control (two approvals over \$10,000) is suitably designed, but it is not being performed consistently.

3. **Change management and monitoring.** Changes to the systems a bot depends on should trigger review and testing of the bot, and someone should monitor the bot's output so errors are caught quickly.

4. The orders arrive through **electronic data interchange (EDI)**. A duplicate check on incoming documents (for example, rejecting a second order with the same customer purchase order number), together with comparing daily counts of orders received with the counts the customer reports sending, would catch the duplicates.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00050">

Bear Co.'s ERP system prices every sales order from the product master file. A clerk updating prices mistakenly changes one product's list price from \$400 to \$40. The error is noticed two weeks later, after 120 orders for the product have been entered and shipped. What was the effect of the error?

- Only the first order entered after the change was priced at \$40
  > A master record is used by every transaction that draws on it, not only the next one.
- [o] All 120 orders were billed at \$40, flowing into revenue
  > Every order picked up its price from the master file, and in an integrated system each order's price flowed into its invoice, the receivable, and revenue.
- The orders show \$40, but revenue was posted at the \$400 price
  > ERP modules share one database, so the invoice and the revenue posting use the same price as the order.
- No order was affected, since the change was never posted to the ledger
  > A master data change is not a journal entry. It takes effect in every later transaction as soon as it is saved.

Master data is used by every transaction that draws on it, so one change to it acts like thousands of transactions. Bear's ERP system priced all 120 orders at \$40, and integration carried that price into the invoices, receivables, revenue, and margin reports. The controls that would have prevented or caught the error are master data controls: approval of each price change by someone other than the person entering it, and an independent review of the system's report of master data changes.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00051">

Bear Co.'s cash collections clerk keys the customer's account number and the amount from each remittance advice. The clerk transposed two digits of an account number, and the payment went to another customer's valid account. Which of the following input controls would most likely have caught the error at entry?

- A validity check against the customer master file
  > The transposed number belonged to another customer, so it was in the master file and passed the validity check.
- A completeness check on the required fields
  > Every required field was filled in. The account number was wrong, not missing.
- A batch total of the dollar amounts deposited
  > The amount was keyed correctly, so a dollar total would agree. It cannot show which account received the payment.
- [o] A check digit in the customer account numbers
  > A check digit is computed by formula from the other digits, so transposing two digits almost always produces a number that fails the formula and is rejected.

Applying payments to customer accounts is part of the cash collections process, and keying account numbers is where it is most exposed to error. A validity check confirms only that a number exists, and a transposition that lands on another customer's number passes it. A check digit, built into every account number when the number is assigned, catches the transposition itself, because the rearranged digits no longer satisfy the formula. The completeness check and the dollar total test other things.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00052">

Kodiak Corp.'s ERP system receives customer orders by EDI, authenticates each trading partner, encrypts every transmission, and acknowledges each order. A customer that has never ordered more than 500 units mistakenly keys and sends an order for 50,000. Which of the following controls would best keep Kodiak from processing the order as received?

- [o] A limit check on the quantity ordered
  > A limit (range) check holds any quantity outside set bounds, so an order 100 times larger than any before would be stopped for review.
- Authentication of the trading partner sending the order
  > Authentication confirms that the order came from the real customer, and it did. The error was in what the customer sent.
- An acknowledgment confirming that the order was received
  > Acknowledgments confirm receipt, which supports completeness. Kodiak would acknowledge an order that contains an error.
- Encryption of each transmission between the partners
  > Encryption keeps the order confidential and protects it from tampering in transit. The order arrived exactly as the customer's system sent it.

EDI lets orders flow into the ERP system with little human review, so the edit checks that a clerk would once have applied by eye must be built into the system. Authentication, encryption, and acknowledgments protect the exchange itself: who sent the document, whether it was changed in transit, and whether it arrived. None of them questions the content. A limit check on incoming orders does, holding a quantity far outside the customer's normal range until someone confirms it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00053">

A service organization engages Honeycomb & Hollow LLP for a SOC 2® examination of its claims processing system, and processing integrity is one of the categories in scope. Against which of the following criteria does the service auditor evaluate the controls?

- [o] The common criteria plus PI1.1 through PI1.5
  > The common criteria apply to every SOC 2® engagement, and including processing integrity adds its five criteria on top of them.
- PI1.1 through PI1.5 only, because processing integrity is in scope
  > The processing integrity criteria are added to the common criteria, not used in their place.
- The common criteria only, because they already cover processing integrity
  > The common criteria do not address processing integrity's specific concerns, which is why the category has five criteria of its own.
- PI1.1 through PI1.5 plus the criteria of every other category
  > Only the categories in scope add criteria. Availability, confidentiality, and privacy criteria apply only if those categories are included.

Every SOC 2® engagement uses the common criteria. Each additional Trust Services category in scope adds its own criteria, and processing integrity adds PI1.1 through PI1.5: defining and communicating specifications, and controls over inputs, processing, outputs, and storage. The service auditor maps the entity's input, processing, and output controls to those five criteria and its other controls to the common criteria.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00054">

Kingfisher Industries' payroll system rejected every hourly rate above \$5,000, as its control describes. Clients pay between \$15 and \$90 an hour, but the system accepted some rates keyed as \$650 instead of \$65. In a SOC 2® Type 2 examination that includes processing integrity, how should the service auditor classify the finding?

- No finding, because the control rejected every rate above its limit
  > The control did what it was set to do, but a \$5,000 limit cannot catch the errors it exists to catch.
- An operating deviation, because rates of \$650 were processed
  > An operating deviation is a suitably designed control that was not performed as designed. This control performed exactly as designed.
- [o] A design deficiency, because the limit is too high to catch likely errors
  > Even performed perfectly, a \$5,000 limit lets through rates many times the highest real rate, so the control would not meet the criterion over accurate inputs.
- A design deficiency, because the check should be manual rather than automated
  > An automated range check is a sound design. The problem is where its limit is set, not that a system performs it.

A range (limit) check confirms that a value falls within set bounds, and it is only as good as the bounds. With real rates between \$15 and \$90, a \$5,000 ceiling stops almost nothing, so the control would not provide reasonable assurance of accurate inputs (PI1.2) even if it operated perfectly all period. That makes the finding a design deficiency, not an operating deviation: the system did exactly what the control says. Setting the ceiling near the highest real rate would have rejected the \$650 entries.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00055">

Polar Inc.'s ERP system records the approver's user ID and the time for each vendor invoice, as the flowchart shows. In a walkthrough, a clerk also prints and files each approval screen, which the flowchart omits. No one uses the printouts. Which of the following best describes the printing step?

- Out-of-date documentation
  > The flowchart describes the approval control correctly. The fix is to drop the printing, not to add it to the flowchart.
- [o] An inefficient step
  > Printing and filing a record the ERP system already keeps adds work without adding control, so the step can be removed.
- A control missing from the design
  > Nothing is missing: the electronic approval, with the approver's user ID and the time, is the control, and it is documented and performed.
- A deviation from a documented control
  > A deviation is a documented control that was not performed. The approval was performed; the printout is an extra step.

A walkthrough compares each observed step with the documentation and sorts every difference by what it means. The approval control matches the flowchart and was performed, so there is no deviation and no gap in the design. The printing step is a difference, but it adds no control: the ERP system already records who approved each invoice and when, and nobody uses the paper. Work that adds nothing is an inefficient step, and removing it is the kind of improvement the blueprint asks candidates to identify.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00056">

Kodiak Corp.'s accounts payable clerks match 1,500 vendor invoices a month to purchase orders and receiving reports by hand. Kodiak's ERP system already holds the purchase orders and receiving reports, and it includes an automatic three-way match feature that was never switched on. Kodiak is considering several changes. Which of the following is likely to be the least costly improvement?

- Building a software bot to perform the invoice matching
  > A bot would work, but it must be built, given credentials, maintained when systems change, and monitored, all to do what the ERP system can already do.
- Outsourcing accounts payable to a service organization
  > Outsourcing brings fees, a SOC report to obtain and evaluate, and complementary user entity controls for Kodiak to perform.
- Replacing the ERP system with one that matches invoices
  > Replacement is the most expensive option, brings conversion risk, and would buy a feature Kodiak already owns.
- [o] Switching on the ERP system's own matching feature
  > Turning on a feature the ERP system already has, configured and tested under change management, adds no new system, vendor, or bot.

The blueprint names RPA, outsourcing, and system changes as ways to improve an AIS, but often the cheapest improvement is none of them: turning on features the ERP system already has, such as automatic matching and workflow approval. Kodiak's system holds all three documents and can match them, so configuring and testing the feature, approved through change management, replaces most of the manual matching. The clerks would then work only the invoices that do not match.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00057">

Bear Co.'s RPA bot matches vendor invoices to purchase orders and receiving reports using the accounts payable supervisor's user ID, which can also approve payments and change vendor records. The bot's rules were approved and tested, and a clerk works its exceptions daily. Which of the following weaknesses does this setup create?

- The bot's matching rules are not under change management
  > The rules were approved and tested before the bot went live, which is what change management requires.
- The bot's exceptions are not reviewed by a person
  > A clerk works the exception queue every day.
- [o] The bot has more access than its task requires
  > A bot needs its own credentials with only the access its task requires. Under the supervisor's ID, the bot, and anyone who controls it, can approve payments and change vendor records, and its actions are logged under the supervisor's name.
- Invoice matching is too judgmental a task for a bot
  > Matching invoices to purchase orders and receiving reports is repetitive and rule-based, the kind of task RPA suits.

RPA needs controls of its own: change management over the bot's logic, monitoring of its output, and least-privilege access. Bear has the first two. The third fails because the bot runs under a supervisor's ID that combines matching with approving payments and maintaining vendor master data, rights that should be separated even for people. Bear should give the bot its own account that can match invoices and route exceptions but cannot approve payments or change vendor records, so that the log also shows which actions the bot took.

</MultipleChoice>
