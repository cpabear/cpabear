---
uid: aud-business-processes-and-walkthroughs
description: "Finding significant business processes, documenting them, and walking a transaction through. Free AUD chapter with practice questions."
---

# Business Processes and Walkthroughs

<Picture name="ana" />

Every number in the financial statements is the end of a process. A sale starts as a customer's order, passes through a credit check, a warehouse, a billing system, and the general ledger, and ends as a line called net sales and a note that breaks it down by product. Misstatements arise at specific points along that path, and controls are placed (or forgotten) at specific points too. To assess risk, the auditor has to see the path: which processes feed each significant account, how data moves between people and systems, what could go wrong at each step, and which controls are there to stop it.

The 2027 AUD blueprint tests this in Area II, Group C, Topic 3, "Business processes and the design of internal controls, including the IT environment". This page covers two of the topic's tasks:

- **Application:** "Identify and document the significant business processes and data flows that directly or indirectly impact an entity's financial statements."
- **Application:** "Perform a walkthrough of a significant business process and document (e.g., flow charts, process diagrams, narratives) the flow of relevant transactions and data from initiation through financial statement reporting and disclosure."

It also starts on the **Analysis** task, "Identify and document the relevant automated and manual controls within the flow of an entity's transactions for a significant business process and consider the effect of these controls on the completeness, accuracy and reliability of an entity's data," by asking what could go wrong at each step of a process and what that does to the entity's data.

This page follows the first half of the auditor's order of work: identifying significant processes and data flows, documenting a process, performing a walkthrough, and finding what could go wrong. It ends with a summary and practice questions. [Controls in Business Processes](./controls-in-business-processes.md) continues with the controls that address what could go wrong, and [Risk and Control Matrices](./risk-and-control-matrices.md) organizes both in a matrix and reaches and documents a conclusion on design and implementation, the blueprint's Evaluation task, with a full case on Bear Co.'s order-to-cash process. The COSO components are covered in [COSO Framework](./coso-framework.md), IT general controls in [Information Technology Controls](./information-technology-controls.md), and tests of operating effectiveness in [Tests of Controls](../audit-evidence-and-procedures/tests-of-controls.md).

---

## What a Business Process Is to the Auditor {/* #what-a-business-process-is-to-the-auditor */}

<Picture name="invoice" />

A **business process** is the set of activities that turns an economic event into recorded information. Every process has the same skeleton. A transaction is **initiated** (a customer places an order), **authorized** (credit is approved), **recorded** (a sales order and an invoice are entered), **processed** (the system prices, posts, and summarizes it, and errors are corrected), and **reported** (it reaches the general ledger, the financial statements, and the disclosures). AICPA auditing standards (GAAS) require the auditor to understand that flow, and the accounting records and IT that support it, for each significant class of transactions, account balance, and disclosure. PCAOB standards ask the same of an issuer's auditor.

```drawing
id: FIG-AUD-00125
# Every sale goes through five steps
text: Five steps in a row. A sale is initiated when the customer places an order, authorized when credit is approved, recorded when an order and an invoice are entered, processed when the system prices and posts it, and reported when it reaches the financial statements.
slide: aud/6.6/money/2
svg h=450
<trail y="256" stops="160, 500, 840, 1180, 1520" />
<g><picture name="form" x="160" y="196" width="220" height="190" /><text x="160" y="344" text-anchor="middle" font-weight="500">Initiated</text><text x="160" y="392" text-anchor="middle" class="ax">The customer</text><text x="160" y="436" text-anchor="middle" class="ax">places an order</text></g>
<g><picture name="contract" x="500" y="196" width="220" height="190" /><text x="500" y="344" text-anchor="middle" font-weight="500">Authorized</text><text x="500" y="392" text-anchor="middle" class="ax">Credit is</text><text x="500" y="436" text-anchor="middle" class="ax">approved</text></g>
<g><picture name="typing" x="840" y="196" width="220" height="190" /><text x="840" y="344" text-anchor="middle" font-weight="500">Recorded</text><text x="840" y="392" text-anchor="middle" class="ax">An order and an</text><text x="840" y="436" text-anchor="middle" class="ax">invoice are entered</text></g>
<g><picture name="servers" x="1180" y="196" width="220" height="190" /><text x="1180" y="344" text-anchor="middle" font-weight="500">Processed</text><text x="1180" y="392" text-anchor="middle" class="ax">The system prices</text><text x="1180" y="436" text-anchor="middle" class="ax">and posts it</text></g>
<g><picture name="report" x="1520" y="196" width="220" height="190" /><text x="1520" y="344" text-anchor="middle" font-weight="500">Reported</text><text x="1520" y="392" text-anchor="middle" class="ax">It reaches the</text><text x="1520" y="436" text-anchor="middle" class="ax">statements</text></g>
[phone]
svg h=876 w=760
<g><picture name="form" x="110" y="150" width="190" height="146" /><text x="270" y="62" font-weight="500">Initiated</text><text x="270" y="106" class="ax">The customer</text><text x="270" y="150" class="ax">places an order</text></g>
<g><picture name="contract" x="110" y="326" width="190" height="146" /><text x="270" y="254" font-weight="500">Authorized</text><text x="270" y="298" class="ax">Credit is approved</text></g>
<g><picture name="typing" x="110" y="502" width="190" height="146" /><text x="270" y="414" font-weight="500">Recorded</text><text x="270" y="458" class="ax">An order and an</text><text x="270" y="502" class="ax">invoice are entered</text></g>
<g><picture name="servers" x="110" y="678" width="190" height="146" /><text x="270" y="590" font-weight="500">Processed</text><text x="270" y="634" class="ax">The system prices</text><text x="270" y="678" class="ax">and posts it</text></g>
<g><picture name="report" x="110" y="854" width="190" height="146" /><text x="270" y="782" font-weight="500">Reported</text><text x="270" y="826" class="ax">It reaches the statements</text></g>
```

The controls inside these flows are what the blueprint calls **transaction-level controls**. AICPA auditing standards (GAAS) call them **information-processing controls**, also known as transaction controls: controls in IT applications or manual processes that directly address risks to the integrity of information, meaning its completeness, accuracy, and validity. Entity-level controls such as the tone at the top work differently, by making process controls more reliable (see [Understanding the Entity and Its Environment](../audit-planning-and-risk-assessment/understanding-the-entity-and-its-environment.md#internal-control-and-the-it-environment)).

<MultipleChoice id="MCQ-AUD-00361">

In the audit of Grizzly Inc., a nonissuer, which of the following is an information-processing control?

- The CEO's quarterly message to all employees on the code of conduct
  > This is part of the control environment, an entity-level control that makes process controls more reliable but does not act on the data of individual transactions.
- The audit committee's oversight of the financial reporting process
  > Board and audit committee oversight belongs to the control environment. It works indirectly, not on individual transactions.
- Internal audit's annual evaluation of the purchasing process controls
  > A periodic evaluation of whether controls work is a monitoring activity, not a control over the processing of transactions.
- [o] An ERP edit check that rejects orders with no valid customer number
  > Information-processing controls are controls in IT applications or manual processes that directly address risks to the completeness, accuracy, and validity of information. An edit check on each order is one.

AICPA auditing standards (GAAS) call the transaction-level controls inside a business process information-processing controls: controls in IT applications or manual processes that directly address risks to the integrity of information, meaning its completeness, accuracy, and validity. Entity-level controls, such as the tone at the top, board oversight, and monitoring, work differently, by making the process controls more reliable.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00362">

Bear Co. is a nonissuer. Its ERP rejects any sales order without a valid customer number, and a clerk compares each day's shipping documents with the invoices the ERP created. In the auditing standards' terms, both are information-processing controls, which directly address risks to the integrity of information. What does the integrity of information mean in that definition?

- Its confidentiality, integrity, and availability
  > These are the objectives of information security (the CIA triad). They describe whether systems and data are protected, not the qualities of financial data that information-processing controls address.
- [o] Its completeness, accuracy, and validity
  > AICPA auditing standards (GAAS) define information-processing controls as controls that directly address risks to the integrity of information, meaning its completeness, accuracy, and validity. The edit check protects validity, and the comparison of shipping documents with invoices protects completeness.
- Its existence, rights and obligations, and valuation
  > These are assertions about account balances. Information-processing controls help address assertion-level risks, but the definition describes the integrity of the information itself.
- Its relevance, faithful representation, and comparability
  > These are qualitative characteristics of useful financial information in the FASB's conceptual framework, not the auditing standards' description of information integrity.

AICPA auditing standards (GAAS) call transaction-level controls information-processing controls: controls in IT applications or manual processes that directly address risks to the integrity of information, meaning its completeness, accuracy, and validity. An edit check that rejects orders with no valid customer number protects validity, and comparing shipping documents with invoices protects completeness. Entity-level controls support these controls but do not act on the data of individual transactions.

</MultipleChoice>

---

## Identifying Significant Processes and Data Flows {/* #identifying-significant-processes-and-data-flows */}

### From Significant Accounts to Processes {/* #from-significant-accounts-to-processes */}

The auditor does not document every process the entity runs. The work starts from the **significant** classes of transactions, account balances, and disclosures and their **relevant assertions** (see [Risk Assessment Procedures](../audit-planning-and-risk-assessment/risk-assessment-procedures.md#financial-statement-level-and-assertion-level)). For each one, the auditor asks which process creates the transactions and which IT applications capture, store, and process the data:

| Significant accounts | Process | Typical systems and data |
|---|---|---|
| Revenue, receivables, allowance | Order to cash | ERP order entry and billing, warehouse system, customer master file, bank lockbox file |
| Purchases, payables, expenses | Purchase to pay | ERP purchasing and payables, vendor master file, bank payment file |
| Inventory, cost of sales | Inventory and production | Warehouse system, cost records, count results |
| Payroll expense, accrued payroll | Payroll | HR and timekeeping systems, outsourced payroll provider |
| Every account and disclosure | Financial close and reporting | General ledger, journal entries, disclosure spreadsheets |

When part of a process runs at a service organization, such as a payroll provider, the understanding includes the provider's controls and the user entity controls that complement them (see [SOC Reports](./soc-reports.md#complementary-user-entity-controls)).

<MultipleChoice id="MCQ-AUD-00363">

Panda Industries outsources payroll to a service organization that maintains employee pay rates, calculates pay and withholdings, and issues payments. Payroll expense is a significant class of transactions for Panda. What should the auditor's understanding of the payroll process include?

- Only Panda's own controls, because the provider's controls are outside Panda's system
  > Controls at a service organization that processes the entity's transactions are part of the entity's system of internal control for the audit. The auditor cannot ignore them because they sit elsewhere.
- Only the provider's controls, because Panda has outsourced the entire process
  > The provider's controls usually assume that Panda performs complementary controls of its own, such as approving pay rate changes and reviewing payroll registers. Those belong in the understanding too.
- [o] The provider's relevant controls and the Panda controls that complement them
  > When part of a process runs at a service organization, the understanding includes the provider's controls and the user entity controls that complement them.
- Only the provider's security controls described in its SOC 2 report
  > A SOC 2 report addresses the Trust Services Criteria, not financial reporting. The auditor needs the controls over payroll transactions, usually from a SOC 1 report, plus Panda's complementary controls.

The auditor starts from the significant classes of transactions and asks which process creates them and which systems handle the data. When part of that process runs at a service organization, the understanding covers the provider's relevant controls, usually through a SOC 1 report, and the complementary user entity controls the provider assumes Panda performs.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00364">

Ursa Security runs many business processes, including order to cash, purchase to pay, payroll, an employee training program, and the scheduling of building maintenance. Its auditor is deciding which processes to understand and document as part of risk assessment. Which of the following approaches should the auditor take?

- Document every process Ursa runs, so that no possible source of misstatement is missed
  > The auditor does not document every process. A process that creates no significant transactions or data, such as the training program, adds work without addressing a risk of material misstatement.
- Document only the processes whose controls the auditor plans to test for reliance
  > The understanding is part of risk assessment and is required whether or not the auditor plans to rely on controls. A process behind a significant account must be understood even in a fully substantive audit.
- Document the processes that Ursa's internal auditors reviewed during the year
  > Internal audit's plan reflects its own priorities. The auditor's scope comes from its own identification of significant accounts and relevant assertions.
- [o] Start from the significant accounts and disclosures and their relevant assertions
  > For each significant class of transactions, account balance, and disclosure, the auditor asks which process creates the transactions and which IT applications capture, store, and process the data. Those are the processes to understand and document.

The auditor does not document every process the entity runs. The work starts from the significant classes of transactions, account balances, and disclosures and their relevant assertions, and for each one the auditor identifies the process that creates the transactions and the systems that handle the data. At Ursa, that points to order to cash, purchase to pay, payroll, and the financial close, which matters in every audit, but not to the training program or the maintenance schedule.

</MultipleChoice>

### Direct and Indirect Data Flows {/* #direct-and-indirect-data-flows */}

<Picture name="price-list" />

The blueprint asks for the data flows that **directly or indirectly** affect the financial statements. A direct flow carries data that becomes an amount, such as an invoice posting to revenue. An indirect flow supplies data that other steps rely on: the price master file that sets every invoice price, the credit limits that drive the credit check, the aging used to estimate the allowance, or the sales-by-product report behind the revenue disaggregation note. Indirect flows are easy to miss because no journal entry comes from them, yet a wrong credit limit or a stale price file can misstate thousands of transactions. The auditor also maps the **hand-offs**, where data moves between people or systems (a nightly interface, a file upload, a spreadsheet re-keyed into the ledger), because that is where transactions get lost, duplicated, or changed.

```drawing
id: FIG-AUD-00126
# Every step relies on data from somewhere else
text: Four steps of a sale carry data that becomes an amount: the order with its credit check, the invoice, the ledger with the allowance, and the statements and notes. Each one relies on other data, in the same order: the credit limits, the price master file, the receivables aging, and the sales-by-product report.
slide: aud/6.6/money/3
svg h=490
<text x="0" y="34" font-weight="500">Indirect: data that other steps rely on</text>
<g><path d="M0 86V174A180 16 0 0 0 360 174V86" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="180" cy="86" rx="180" ry="16" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="180" y="154.2" text-anchor="middle">Credit limits</text></g>
<path d="M180 198L180 292" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 10" /><path d="M188.9 277.5L180 292L171.1 277.5" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="0" y="300" width="360" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="180" y="351" text-anchor="middle">Order, with</text><text x="180" y="395" text-anchor="middle">a credit check</text></g>
<g><path d="M440 86V174A180 16 0 0 0 800 174V86" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="620" cy="86" rx="180" ry="16" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="620" y="154.2" text-anchor="middle">Price master file</text></g>
<path d="M620 198L620 292" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 10" /><path d="M628.9 277.5L620 292L611.1 277.5" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="440" y="300" width="360" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="620" y="373" text-anchor="middle">Invoice</text></g>
<g><path d="M880 86V174A180 16 0 0 0 1240 174V86" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1060" cy="86" rx="180" ry="16" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="1060" y="154.2" text-anchor="middle">Receivables aging</text></g>
<path d="M1060 198L1060 292" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 10" /><path d="M1068.9 277.5L1060 292L1051.1 277.5" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="880" y="300" width="360" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="1060" y="351" text-anchor="middle">Ledger, with</text><text x="1060" y="395" text-anchor="middle">the allowance</text></g>
<g><path d="M1320 86V174A180 16 0 0 0 1680 174V86" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1500" cy="86" rx="180" ry="16" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="1500" y="154.2" text-anchor="middle">Sales by product</text></g>
<path d="M1500 198L1500 292" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 10" /><path d="M1508.9 277.5L1500 292L1491.1 277.5" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="1320" y="300" width="360" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="1500" y="351" text-anchor="middle">Statements</text><text x="1500" y="395" text-anchor="middle">and notes</text></g>
<path d="M364 360L436 360M421.5 351.1L436 360L421.5 368.9" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M804 360L876 360M861.5 351.1L876 360L861.5 368.9" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M1244 360L1316 360M1301.5 351.1L1316 360L1301.5 368.9" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<text x="0" y="480" font-weight="500">Direct: data that becomes an amount</text>
[phone]
svg h=766 w=760
<text x="0" y="34" font-weight="500">Indirect</text>
<text x="430" y="34" font-weight="500">Direct</text>
<g><path d="M0 86V174A165 16 0 0 0 330 174V86" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="165" cy="86" rx="165" ry="16" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="165" y="154.2" text-anchor="middle">Credit limits</text></g>
<path d="M338 130L422 130" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 10" /><path d="M407.5 121.1L422 130L407.5 138.9" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="430" y="70" width="330" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="595" y="121" text-anchor="middle">Order, with</text><text x="595" y="165" text-anchor="middle">a credit check</text></g>
<path d="M595 194L595 252M603.9 237.5L595 252L586.1 237.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><path d="M0 276V364A165 16 0 0 0 330 364V276" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="165" cy="276" rx="165" ry="16" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="165" y="344.2" text-anchor="middle">Price master file</text></g>
<path d="M338 320L422 320" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 10" /><path d="M407.5 311.1L422 320L407.5 328.9" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="430" y="260" width="330" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="595" y="333" text-anchor="middle">Invoice</text></g>
<path d="M595 384L595 442M603.9 427.5L595 442L586.1 427.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><path d="M0 466V554A165 16 0 0 0 330 554V466" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="165" cy="466" rx="165" ry="16" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="165" y="534.2" text-anchor="middle">Receivables aging</text></g>
<path d="M338 510L422 510" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 10" /><path d="M407.5 501.1L422 510L407.5 518.9" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="430" y="450" width="330" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="595" y="501" text-anchor="middle">Ledger, with</text><text x="595" y="545" text-anchor="middle">the allowance</text></g>
<path d="M595 574L595 632M603.9 617.5L595 632L586.1 617.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><path d="M0 656V744A165 16 0 0 0 330 744V656" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="165" cy="656" rx="165" ry="16" fill="#ffffff" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" /><text x="165" y="724.2" text-anchor="middle">Sales by product</text></g>
<path d="M338 700L422 700" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="12 10" /><path d="M407.5 691.1L422 700L407.5 708.9" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<g><rect x="430" y="640" width="330" height="120" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><text x="595" y="691" text-anchor="middle">Statements</text><text x="595" y="735" text-anchor="middle">and notes</text></g>
```

<MultipleChoice id="MCQ-AUD-00365">

Grizzly Inc.'s auditor is mapping the data flows in Grizzly's order-to-cash process. Which of the following is an indirect data flow?

- The nightly posting of invoices to sales revenue and accounts receivable
  > Invoice postings carry data that becomes recorded amounts, so this is a direct flow.
- [o] The price master file that the ERP uses to price every sales order
  > No entry comes from the price file itself, but it sets the price on every order and invoice. An error there would misstate thousands of sales, which makes it an indirect flow the auditor must map.
- The application of lockbox receipts to customers' open invoices
  > Applying cash to invoices changes recorded receivables, so it is a direct flow.
- The month-end entry that records the estimated sales returns
  > A journal entry becomes an amount in the statements, so it is a direct flow, even though the amount is an estimate.

A direct data flow carries data that becomes an amount in the financial statements, such as an invoice posting or a journal entry. An indirect flow supplies data that other steps rely on: master files such as prices and credit limits, the aging used to estimate the allowance, or the report behind a disclosure. Indirect flows are easy to miss because no entry comes from them, yet an error in one can misstate every transaction that uses it.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00366">

A billing clerk at Kodiak Corp. exports each day's shipments from the warehouse system to a spreadsheet, adds freight charges, and keys the totals into the billing system, which posts the invoices to the ledger automatically. At which point are shipments most likely to be lost, duplicated, or changed?

- The warehouse system's recording of each shipment
  > This confuses where data originates with where it is most at risk. No data moves between people or systems when the warehouse system records a shipment.
- [o] The clerk's keying of spreadsheet totals into billing
  > Hand-offs, where data moves between people or systems, are where transactions get lost, duplicated, or changed. A spreadsheet re-keyed by hand is the riskiest kind, with nothing automatic to show that every shipment arrived intact.
- The billing system's automatic posting to the ledger
  > An automated posting inside one system works the same way every time, and its record is clean. It is less likely to fail than a manual transfer between systems.
- The ledger's summary of sales for the financial statements
  > Summarizing ledger balances changes no underlying data and involves no transfer between people or systems.

The auditor maps the data flows that directly or indirectly affect the statements, including the hand-offs, where data moves between people or systems through an interface, a file upload, or a spreadsheet re-keyed into another system. Those are the points where transactions get lost, duplicated, or changed. At Kodiak, the daily export and re-keying is a manual hand-off, so the auditor looks there for a control, such as a comparison of shipment counts and totals in the warehouse system with the invoices created.

```drawing
id: FIG-AUD-01503
# The one step in the middle is done by hand
text: Warehouse system: Holds the day's shipments. The clerk: Adds freight in a spreadsheet, and keys the totals into billing. Ledger: Gets the invoices automatically.
cards h=210
- ![warehouse] Warehouse system ;; Holds the day's shipments
- ![typing] __The clerk__ ;; Adds freight in a spreadsheet, and keys the totals into billing
- ![ledger] Ledger ;; Gets the invoices automatically
```

</MultipleChoice>

### The Financial Close and Journal Entry Process {/* #the-financial-close-and-journal-entry-process */}

One process is significant in every audit: **financial close and reporting**, which covers how transaction totals reach the general ledger, how journal entries are initiated, authorized, recorded, and processed, and how the statements and disclosures are prepared. Under AICPA auditing standards (GAAS), controls over journal entries are always among the controls the auditor must identify and evaluate, because management override usually works through entries made outside the normal flow (see [Limitations of Controls and Management Override](./limitations-of-controls-and-management-override.md#1-test-the-appropriateness-of-journal-entries-and-other-adjustments)). In an integrated audit, PCAOB standards require the auditor to evaluate the period-end financial reporting process, including its inputs and outputs, the IT involved, who participates, and the types of adjusting and consolidating entries.

<Picture name="books-close" />

The close gets this attention because of who does the work. All year, a system records a sale the same way every time. In the last few days, people type entries by hand, they are in a hurry, and some of them are the managers whose results are being measured. So the auditor asks who made each kind of entry, and what would stop a wrong one:

| Entry | Who makes it | What would stop a wrong one |
|---|---|---|
| **Standard** | The system posts it: daily sales, payroll, monthly depreciation | Controls built into the system, every time |
| **Nonstandard** | A person types it into the ledger: an estimate, a correction, a one-time transaction | A second person who reviews the support before it posts |
| **Top-side** | A person types it into the consolidation spreadsheet, and it never reaches a ledger | The same review, and a comparison of the spreadsheet with the ledgers |

For an issuer's period-end process, PCAOB standards list what the auditor looks at, and each item is a plain question: What goes in, what is done with it, and what comes out? How much of it does IT do, and where does a person take over? Who from management takes part? Which locations are involved? What types of adjusting and consolidating entries are made? And how do management, the board of directors, and the audit committee oversee it?

<MultipleChoice id="MCQ-AUD-00367">

The auditor of Ursa Security, a nonissuer, plans a substantive approach for every account and does not plan to test the operating effectiveness of any control. Which of the following controls must the auditor nonetheless identify and evaluate for design and implementation?

- [o] Controls over journal entries, including nonstandard entries
  > AICPA auditing standards (GAAS) always include controls over journal entries among the controls the auditor identifies, because management override usually works through entries made outside the normal flow.
- Controls over every relevant assertion for each significant account
  > Evaluating and testing controls over every relevant assertion is the scope of an integrated audit under PCAOB standards. AICPA auditing standards (GAAS) require the auditor to evaluate only the controls it identifies.
- Controls over the safeguarding of the entity's physical assets
  > Safeguarding controls matter when they affect the financial statements, but AICPA auditing standards (GAAS) do not single them out for evaluation on every audit.
- None, because design and implementation matter only when relying on controls
  > Evaluating the design and implementation of identified controls is required on every audit, whether or not the auditor plans to rely on them, because it informs the risk assessment.

Under AICPA auditing standards (GAAS), the auditor identifies the controls that address risks of material misstatement at the assertion level: controls over significant risks, controls over journal entries (including nonstandard entries for nonrecurring or unusual transactions), controls whose operating effectiveness the auditor plans to test, and others it judges appropriate. It then evaluates their design and determines whether they are implemented. Controls over journal entries are on the list in every audit, even a fully substantive one, because management override usually works through them.

```drawing
id: FIG-AUD-01504
# One yes puts a control on the auditor's list
text: Questions in order. Is it over journal entries? If yes: On the list, in every audit. Is it over a significant risk? If yes: On the list. Will the auditor test its operation? If yes: On the list. Does the auditor judge it appropriate? If yes: On the list. At the end: Not on the list.
fork
- Is it over journal entries? | Yes > __On the list, in every audit__
- Is it over a significant risk? | Yes > On the list
- Will the auditor test its operation? | Yes > On the list
- Does the auditor judge it appropriate? | Yes > On the list
- (end) Not on the list
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00368">

Polar Inc. is an issuer, and its auditor is performing an integrated audit. Polar's controller prepares the consolidated financial statements from the general ledger in a set of spreadsheets and records several topside consolidating entries each quarter. Under PCAOB auditing standards, what must the auditor evaluate about Polar's period-end financial reporting process?

- The controls over the standard entries that post automatically from the subledgers
  > Routine postings from the subledgers belong to the transaction processes. The period-end evaluation reaches the topside and consolidating entries, which are made outside the normal flow and are where override is most likely.
- The controls over the disclosures, since the amounts are tested through other processes
  > Disclosures are one output of the period-end process, but PCAOB standards also require evaluating its inputs, the entries made at period-end, and how the statements are prepared.
- The controls that internal audit has already tested and found effective this year
  > The auditor may use the work of others in some tests, but the standard, not internal audit's plan, sets what the auditor must evaluate.
- [o] Its inputs, outputs, IT, participants, and adjusting and consolidating entries
  > PCAOB standards require the auditor to evaluate the period-end financial reporting process, including its inputs and outputs, the extent of IT involvement, who from management participates, and the types of adjusting and consolidating entries.

Financial close and reporting is significant in every audit because every account passes through it. In an integrated audit, PCAOB standards require the auditor to evaluate the period-end financial reporting process: its inputs, procedures, and outputs; the extent of IT involvement; who participates from management; the locations involved; the types of adjusting and consolidating entries; and the oversight by management, the board, and the audit committee. Polar's spreadsheets and topside entries are exactly the kind of period-end activity that evaluation covers.

</MultipleChoice>

### Entries on the Consolidation Spreadsheet {/* #entries-on-the-consolidation-spreadsheet */}

<Picture name="spreadsheet" />

Polar Holdings Inc., an issuer, is a parent with three subsidiaries. North makes frozen food, South sells it to stores, and Cold Storage runs the freezers. Each has its own general ledger, and the parent adds the three together on a spreadsheet. Year 2 sales, in millions, look like this:

| | North | South | Cold Storage | Top-side | Consolidated |
|---|---:|---:|---:|---:|---:|
| Sales | \$12.4 | \$9.6 | \$6.2 | (\$1.2) | \$27.0 |

No ledger holds the \$27.0 million, so the auditor follows each number into the spreadsheet and asks what would catch a mistake on the way.

**A number typed wrong.** Suppose somebody reads \$12,400,000 in North's ledger and types \$14,200,000. Two digits trade places, and sales are \$1,800,000 too high. The control is a **tie-out**: somebody compares each subsidiary's column with its ledger, and clears every difference.

**An entry nobody reviews.** At Cold Storage, the controller prepares entries and posts them alone. The CFO reviews top-side entries, but only from \$250,000. Three entries of \$200,000 each put \$600,000 into the statements, and nobody has to look at any of them.

```drawing
id: FIG-AUD-01717
# Three entries under the limit, and nobody looks
text: The chief financial officer reviews top-side entries from $250,000. Three entries of $200,000 each stay under that line, so $600,000 reaches the statements without a review.
slide: aud/5.7/flaw/3
svg h=520
<path d="M0 90H1180" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 12" />
<text x="1210" y="78">$250,000</text><text class="ax" x="1210" y="126">The CFO reviews it</text>
<g><column x="80" y="162" width="250" height="288" class="green" /><text x="205" y="150" text-anchor="middle">$200,000</text><text class="ax" x="205" y="500" text-anchor="middle">First entry</text></g>
<g><column x="460" y="162" width="250" height="288" class="green" /><text x="585" y="150" text-anchor="middle">$200,000</text><text class="ax" x="585" y="500" text-anchor="middle">Second entry</text></g>
<g><column x="840" y="162" width="250" height="288" class="green" /><text x="965" y="150" text-anchor="middle">$200,000</text><text class="ax" x="965" y="500" text-anchor="middle">Third entry</text></g>
<text x="1210" y="330">$600,000</text><text class="ax" x="1210" y="384">In the statements</text>
[phone]
table Entry | Amount | Reviewed?
- First | $200,000 | No
- Second | $200,000 | No
- Third | $200,000 | No
- (total) In the statements | $600,000 |
```

Nobody broke the rule here. The control is **not designed effectively**, because it would miss this even if everyone followed it, so testing whether people follow it adds nothing. The auditor tests more journal entries, does not rely on the spreadsheet until it has been tested, and evaluates how severe the deficiency is. A significant deficiency or a material weakness goes to management and the audit committee in writing.

**An entry nobody makes.** During the year, North sold food that cost it \$900,000 to South for \$1,200,000. By year-end, South had sold half of it to stores. North's ledger shows a profit of \$300,000, but the group has sold only half of the food to an outsider, so only \$150,000 of that profit has been earned. The other \$150,000 sits in the cost of South's inventory. A top-side **elimination** takes it out:

```journal
December 31, Year 2 (on the consolidation spreadsheet)
Dr. Sales[r] 1,200,000
Cr. Cost of goods sold[x] 1,050,000
Cr. Inventory[a] 150,000
```

Without it, consolidated sales are \$1,200,000 too high, and inventory and pretax income are each \$150,000 too high. Each ledger is right by itself, so no check inside one subsidiary would notice. The auditor asks how Polar finds every sale between its companies, and how it knows what was still on hand at year-end.

### Processes Behind Accounting Estimates {/* #processes-behind-accounting-estimates */}

<Picture name="boss" />

Some significant accounts come from an estimate rather than a stream of transactions: the allowance for credit losses, a warranty reserve, an inventory write-down. An estimate has a process too, and AICPA auditing standards (GAAS) require the auditor to understand it: how management identifies the need for estimates, how it selects the **methods**, **assumptions**, and **data** it uses, how it addresses estimation uncertainty, the controls over the process, and how management reviews the outcomes of past estimates. PCAOB standards have a similar requirement for issuers.

The three inputs map neatly to what could go wrong. The **method** is the measurement technique, such as a spreadsheet model that applies a loss rate to each aging category; it can be the wrong technique or contain a broken formula. The **data** are the facts the method works on, such as the balances and invoice dates in the aging report; they can be incomplete or inaccurate. The **assumptions** are management's judgments about uncertain matters, such as how a coming slowdown will change loss rates; they can be unreasonable or biased. A well-designed process has a control over each: approval and protection of the model, agreement of the data to the ledger, and review of the assumptions by someone with the authority and expertise to challenge them. Comparing last year's estimate with what actually happened tells management, and the auditor, how good the process is.

**Example:** Sloth Security's allowance spreadsheet applies a loss rate to each aging category. A staff accountant agrees the aging report's total to the receivables control account before using it, the formulas are locked, the CFO approves the loss rates and their adjustment for the economic forecast each quarter, and the controller compares last year's allowance with the write-offs that followed.

<MultipleChoice id="MCQ-AUD-00369">

Bear Co. estimates its allowance for credit losses in a spreadsheet by applying a loss rate to each aging category of the receivables aging report that its ERP produces at month-end. Which of the following controls most directly addresses the risk that the data used in the estimate are incomplete?

- [o] Agreeing the aging report's total to the receivables control account
  > Agreeing the report's total to the general ledger shows that every receivable reached the aging, which addresses the completeness of the data the method uses.
- The controller's review of the allowance as a percentage of receivables
  > A ratio review looks at the result. A report missing some customers could still produce a ratio that looks reasonable, so it does not address the data directly.
- The CFO's annual approval of the loss rates
  > The loss rates rest on management's judgments, so approving them addresses the assumptions, not whether the aging is complete.
- Locking the spreadsheet's formulas against changes
  > Protecting the formulas addresses the method. A locked model still produces a wrong answer from incomplete data.

AICPA auditing standards (GAAS) require the auditor to understand how management makes its estimates, including the methods, assumptions, and data it uses and the controls over them. Each input has its own risk and its own control: the method (protected and approved formulas), the assumptions (review and approval of the loss rates management selects), and the data (agreeing the aging report to the receivables control account). Only the last addresses whether the data are complete.

```drawing
id: FIG-AUD-01505
# Each part of the estimate needs a control of its own
text: A table. Method, At Bear: Rates by aging category; Its control: Locked, approved formulas. Assumptions, At Bear: The loss rates; Its control: Review and approval. Data, At Bear: The aging report; Its control: Agree it to the ledger.
table Part | At Bear | Its control
- Method | Rates by aging category | Locked, approved formulas
- Assumptions | The loss rates | Review and approval
- Data | The aging report | __Agree it to the ledger__
[phone]
table Part | At Bear | Its control
- Method | The formulas | Lock them
- Assumptions | Loss rates | Approve them
- Data | The aging | __Agree its total__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00370">

Panda Industries estimates its allowance for credit losses by sorting receivables into aging categories, applying a historical loss rate to each category in a spreadsheet, and adjusting the rates for management's forecast of economic conditions. In understanding how management makes this estimate, which of the following should the auditor treat as an assumption?

- The receivables balances in each aging category
  > The balances are data: facts the method works on, drawn from the receivables records.
- The spreadsheet that multiplies each category by its rate
  > The spreadsheet calculation is the method, the measurement technique that turns data and assumptions into an estimate.
- [o] The adjustment for the forecast of economic conditions
  > A forecast of future conditions is a judgment by management, which is what an assumption is. It is also the input most open to bias.
- The invoice dates that determine each balance's age
  > Invoice dates are data recorded in the system. They decide which category a balance falls in, but no judgment is involved.

AICPA auditing standards (GAAS) have the auditor understand the methods, assumptions, and data management uses in making an estimate. The method is the measurement technique (here, the spreadsheet that applies rates to aging categories), the data are the facts it works on (balances and invoice dates), and assumptions are management's judgments about matters such as future conditions. The forecast adjustment is an assumption, and controls over it, such as review by someone with authority to challenge it, matter because judgments are where bias enters.

</MultipleChoice>

---

## Documenting a Process {/* #documenting-a-process */}

| Form | What it is | Best for |
|---|---|---|
| **Narrative** | A written description of each step: who does it, with what document or system, and what control applies | Simple processes, judgment-heavy steps, small entities |
| **Flowchart** | Symbols linked by arrows for documents, steps, decisions, and files | Seeing sequence, decisions, and who does what at a glance |
| **Process diagram** | Activities and hand-offs, often in a lane for each department or system, as in Business Process Model and Notation (BPMN) | Processes that cross several departments and systems |

<Picture name="chart-on-board" />

A narrative is easy to write but hard to scan; a gap can hide in its third paragraph. A flowchart makes gaps visible: a document that goes nowhere, a decision with no "no" branch, one person holding both the goods and the records of them. Whatever the form, the documentation should run from initiation to the statements and show the IT applications, the interfaces, and the points where controls operate. (The ISC section covers drawing and reading process models in more depth in [Business Process Models](../../isc/data-management/business-process-models.md).)

Flowcharts use a few standard symbols: a rounded box for the start or end, a rectangle for a processing step, a diamond for a decision, a parallelogram for a document or other input or output, and a cylinder for a file or database. (Traditional audit flowcharts draw a document with a wavy bottom edge; the parallelogram does the same job here.)

```drawing
id: FIG-AUD-00127
# Five shapes, and what each one means
text: Five flowchart symbols. A rounded box is the start or the end. A rectangle is a step. A diamond is a decision. A parallelogram is a document or other input or output. A cylinder is a file or a database.
slide: aud/6.6/draw/3
svg h=306
<g><rect x="2" y="18" width="230" height="110" rx="55" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="2" y="206" font-weight="500">Rounded box</text><text x="2" y="254" class="ax">The start</text><text x="2" y="298" class="ax">or the end</text></g>
<g><rect x="340" y="18" width="230" height="110" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="340" y="206" font-weight="500">Rectangle</text><text x="340" y="254" class="ax">A step</text></g>
<g><path d="M793 4L908 73L793 142L678 73Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="678" y="206" font-weight="500">Diamond</text><text x="678" y="254" class="ax">A decision</text></g>
<g><path d="M1052 18H1246L1210 128H1016Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1016" y="206" font-weight="500">Parallelogram</text><text x="1016" y="254" class="ax">A document, or other</text><text x="1016" y="298" class="ax">input or output</text></g>
<g><path d="M1416 22V118A115 16 0 0 0 1646 118V22" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="1531" cy="22" rx="115" ry="16" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1416" y="206" font-weight="500">Cylinder</text><text x="1416" y="254" class="ax">A file</text><text x="1416" y="298" class="ax">or a database</text></g>
[phone]
svg h=830 w=760
<g><rect x="2" y="18" width="200" height="100" rx="50" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="270" y="40" font-weight="500">Rounded box</text><text x="270" y="86" class="ax">The start</text><text x="270" y="130" class="ax">or the end</text></g>
<g><rect x="2" y="188" width="200" height="100" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="270" y="230" font-weight="500">Rectangle</text><text x="270" y="276" class="ax">A step</text></g>
<g><path d="M102 344L202 408L102 472L2 408Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="270" y="400" font-weight="500">Diamond</text><text x="270" y="446" class="ax">A decision</text></g>
<g><path d="M38 528H202L166 628H2Z" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="270" y="550" font-weight="500">Parallelogram</text><text x="270" y="596" class="ax">A document, or other</text><text x="270" y="640" class="ax">input or output</text></g>
<g><path d="M2 702V788A100 16 0 0 0 202 788V702" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><ellipse cx="102" cy="702" rx="100" ry="16" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="270" y="720" font-weight="500">Cylinder</text><text x="270" y="766" class="ax">A file</text><text x="270" y="810" class="ax">or a database</text></g>
```

Grizzly Inc.'s purchasing process uses all five:

```mermaid
%% FIG-AUD-00128
flowchart TD
    A(Start: need<br/>for goods) --> B[/Purchase<br/>requisition/]
    B --> C{Approved?}
    C -- No --> Z(Returned to<br/>requester)
    C -- Yes --> D[Buyer issues<br/>purchase order]
    D --> E[Dock receives<br/>and counts goods]
    V[/Vendor<br/>invoice/] --> F
    E --> F{"Three-way match:<br/>PO, receipt, invoice"}
    F -- Exception --> H[AP clerk<br/>investigates]
    H --> F
    F -- Match --> I[(AP subledger<br/>and GL)]
    I --> J(End: payment run)
```

Even this small chart raises the right questions. What happens to goods that arrive without a purchase order? Can the AP clerk who investigates an exception simply override the match? How are goods received but not yet invoiced accrued at month-end? A good flowchart is a list of questions for the walkthrough.

A process diagram of the same purchase gives each department a lane of its own, so every arrow that crosses a line is a hand-off:

```drawing
id: FIG-AUD-00129
# The purchase changes hands three times
text: Four lanes, one for each department. The requester's requisition goes to purchasing, which issues the purchase order. Receiving counts the goods and writes the receiving report. Accounts payable makes the three-way match and posts the invoice. The three arrows that cross from one lane to the next are hand-offs.
slide: aud/6.6/forms/2
svg h=600
<text x="0" y="88" font-weight="500">Requester</text>
<text x="0" y="238" font-weight="500">Purchasing</text>
<path class="gr" d="M0 150H1680" />
<text x="0" y="388" font-weight="500">Receiving</text>
<path class="gr" d="M0 300H1680" />
<text x="0" y="538" font-weight="500">Accounts payable</text>
<path class="gr" d="M0 450H1680" />
<g><rect x="325" y="24" width="250" height="102" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="450" y="88" text-anchor="middle">Requisition</text></g>
<g><rect x="585" y="174" width="310" height="102" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="740" y="238" text-anchor="middle">Purchase order</text></g>
<g><rect x="895" y="324" width="330" height="102" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1060" y="388" text-anchor="middle">Receiving report</text></g>
<g><rect x="1215" y="474" width="230" height="102" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1330" y="516" text-anchor="middle">Three-way</text><text x="1330" y="560" text-anchor="middle">match</text></g>
<g><rect x="1485" y="474" width="190" height="102" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="1580" y="538" text-anchor="middle">Post it</text></g>
<path d="M579 75L740 75L740 168M748.9 153.5L740 168L731.1 153.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M899 225L1060 225L1060 318M1068.9 303.5L1060 318L1051.1 303.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M1229 375L1330 375L1330 468M1338.9 453.5L1330 468L1321.1 453.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M1449 525L1479 525M1464.5 516.1L1479 525L1464.5 533.9" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
[phone]
svg h=814 w=760
<text x="0" y="98" font-weight="500">Requester</text>
<text x="0" y="268" font-weight="500">Purchasing</text>
<path class="gr" d="M0 170H760" />
<text x="0" y="438" font-weight="500">Receiving</text>
<path class="gr" d="M0 340H760" />
<text x="0" y="586" font-weight="500">Accounts</text><text x="0" y="630" font-weight="500">payable</text>
<path class="gr" d="M0 510H760" />
<g><rect x="330" y="34" width="430" height="102" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="545" y="98" text-anchor="middle">Requisition</text></g>
<g><rect x="330" y="204" width="430" height="102" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="545" y="268" text-anchor="middle">Purchase order</text></g>
<g><rect x="330" y="374" width="430" height="102" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="545" y="438" text-anchor="middle">Receiving report</text></g>
<g><rect x="330" y="544" width="430" height="102" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="545" y="608" text-anchor="middle">Three-way match</text></g>
<g><rect x="330" y="704" width="430" height="102" rx="4" fill="#ffffff" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /><text x="545" y="768" text-anchor="middle">Post it</text></g>
<path d="M545 140L545 198M553.9 183.5L545 198L536.1 183.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M545 310L545 368M553.9 353.5L545 368L536.1 353.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M545 480L545 538M553.9 523.5L545 538L536.1 523.5" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
<path d="M545 650L545 698M553.9 683.5L545 698L536.1 683.5" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
```

<MultipleChoice id="MCQ-AUD-00371">

While reviewing the flowchart of Panda Industries' purchasing process before the walkthrough, the auditor notes that the decision "Invoice agrees to PO and receiving report?" has a "Yes" branch leading to the payables subledger but no "No" branch. What should the auditor most likely do next?

- Conclude that the match is effectively designed, because matched invoices post correctly
  > A chart that shows only what happens to matched invoices says nothing about the ones that fail. That is a gap to investigate, not evidence of good design.
- Conclude that the match is a detective control rather than a preventive one
  > The missing branch does not change the type of control. A match before posting is preventive; the open question is what happens to the exceptions.
- [o] Ask in the walkthrough what happens to invoices that fail the match
  > A decision with no "No" branch is the kind of gap a flowchart makes visible. A probing question shows whether failed invoices are investigated or can simply be posted and paid.
- Replace the flowchart with a narrative of the purchasing process
  > A narrative is harder to scan and would make the gap easier to miss. The flowchart has done its job by revealing it.

A flowchart makes gaps visible: a document that goes nowhere, a decision with no "No" branch, or one person holding both the goods and the records of them. Each gap becomes a question for the walkthrough. Here the auditor needs to learn whether invoices that fail the match are routed for investigation or can be posted and paid anyway, which affects the occurrence and accuracy of purchases and payables.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00372">

Grizzly Inc.'s auditor is drawing a flowchart of the payroll process with the standard symbols. In the process, a payroll clerk enters approved time sheets, the system looks up each employee's pay rate in the employee master file, and the payroll manager decides whether to release the payroll run. Which of the following symbols should represent the employee master file?

- [o] A cylinder
  > A cylinder represents a file or database, such as a master file that the system reads.
- A diamond
  > A diamond represents a decision, such as the payroll manager's choice to release the run.
- A parallelogram
  > A parallelogram represents a document or other input or output, such as the time sheets.
- A rectangle
  > A rectangle represents a processing step, such as the clerk's entry of the time sheets.

Flowcharts use a few standard symbols: a rounded box for the start or end, a rectangle for a processing step, a diamond for a decision, a parallelogram for a document or other input or output, and a cylinder for a file or database. The employee master file is a stored file that the system reads, so it is a cylinder. Drawing each element with the right symbol lets a reader see at a glance where data is stored, where decisions are made, and where a branch is missing.

</MultipleChoice>

---

## Performing a Walkthrough {/* #performing-a-walkthrough */}

### What the Standards Require {/* #what-the-standards-require */}

<Picture name="walk-beside" />

A **walkthrough** follows a transaction from origination through the entity's processes, including its information systems, until it is reflected in the financial records, using the same documents and IT that the entity's personnel use. Walkthrough procedures usually combine inquiry, observation, inspection of relevant documentation, and reperformance of controls. AICPA auditing standards (GAAS) and PCAOB standards describe a walkthrough in almost the same words.

**Nonissuers (AICPA auditing standards, or GAAS).** Within the control activities component, the auditor identifies the controls that address risks of material misstatement at the assertion level: controls over **significant risks**, controls over **journal entries** and other adjustments, controls whose **operating effectiveness the auditor plans to test** (including controls over risks that substantive procedures alone cannot address), and **others** the auditor judges appropriate. The auditor then identifies the related IT applications and general IT controls. For each identified control, the auditor must **evaluate whether it is designed effectively** and **determine whether it has been implemented by performing procedures in addition to inquiry**. A walkthrough is not required, but a walkthrough that goes beyond inquiry ordinarily is sufficient for both.

<Picture name="checklist" />

**Issuers (PCAOB standards).** PCAOB risk assessment standards require the auditor to evaluate the design of controls relevant to the audit and determine whether they have been implemented, and describe walkthroughs as a way to do it. In an integrated audit, PCAOB standards require the auditor to understand the flow of transactions for each relevant assertion, verify that it has identified the points where a material misstatement (including one due to fraud) could arise, and identify the controls management has implemented over those misstatements and over the safeguarding of assets. The auditor must do this personally or supervise those providing direct assistance, and walkthroughs will frequently be the most effective way to do it.

:::tip[Exam Tip]

"Placed in operation" is the older standards' phrase for what today's standards call **implemented**: the control exists and the entity is using it. Under both AICPA and PCAOB standards, inquiry alone never establishes that a control is implemented.

:::

```drawing
id: FIG-AUD-00130
# Ask, and then do one of the other three
text: Four procedures of a walkthrough: inquiry, which asks the person who does the work; observation, which watches it done; inspection, which looks at the record it leaves; and reperformance, which does it again. Inquiry needs at least one of the other three beside it, under AICPA and PCAOB standards alike.
slide: aud/6.7/why/3
cards h=220
- ![phonecall] Inquiry ;; Ask the person who does it
- ![typing] Observation ;; Watch them do it
- ![report] Inspection ;; Look at the record it leaves
- ![calculator-tape] Reperformance ;; Do it again yourself
text Inquiry needs __at least one of the other three__
```

<MultipleChoice id="MCQ-AUD-00373">

Polar Inc. is an issuer, and its auditor is performing an integrated audit. Polar's internal audit department has prepared detailed walkthroughs of each significant process. Under PCAOB auditing standards, how may the auditor meet the requirement to understand the flow of transactions and identify the points at which a material misstatement could arise?

- By relying on internal audit's walkthroughs after evaluating its competence and objectivity
  > PCAOB standards let the auditor use the work of others in some tests of controls, but require the auditor to achieve these objectives personally or by supervising those who provide direct assistance.
- [o] By performing the procedures itself or supervising those who provide direct assistance
  > PCAOB standards require the auditor to perform these procedures personally or to supervise the work of others, such as internal auditors, who provide direct assistance to the auditor.
- By relying on management's documentation, since management is responsible for controls
  > Management's responsibility for internal control does not shift the auditor's responsibility for understanding the flow of transactions. Management's documentation is a starting point, not evidence.
- By obtaining the audit committee's approval to use internal audit's walkthroughs
  > The audit committee cannot waive a requirement of the auditing standards.

In an integrated audit, PCAOB standards require the auditor to understand the flow of transactions for each relevant assertion, verify the points at which a material misstatement could arise, and identify the controls over them. The auditor must do this personally or supervise others who provide direct assistance, so internal auditors may help only in that supervised role. Walkthroughs are frequently the most effective way to meet these objectives.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00374">

Panda Industries is a nonissuer. Its auditor has identified the controls in Panda's revenue process that address risks of material misstatement at the assertion level, and plans a fully substantive approach with no reliance on any of them. Which of the following is correct about the auditor's work on those controls?

- A walkthrough of each significant process is required in every audit
  > AICPA auditing standards (GAAS) do not require a walkthrough. A walkthrough is the usual way to go beyond inquiry, but other procedures, such as inspecting evidence that a control was performed, can serve.
- No work is required on them, because the auditor plans no reliance
  > Evaluating design and determining implementation of identified controls is required in every audit, because it informs the risk assessment, whether or not the auditor plans to rely on the controls.
- Inquiry of the people who perform them is enough to show implementation
  > Inquiry alone never establishes that a control is implemented. The auditor must corroborate it with observation, inspection, or reperformance.
- [o] Procedures beyond inquiry are needed; a walkthrough usually suffices
  > For each identified control, the auditor evaluates design and determines implementation by performing procedures in addition to inquiry. A walkthrough that goes beyond inquiry ordinarily is sufficient for both.

Under AICPA auditing standards (GAAS), the auditor identifies the controls that address risks of material misstatement at the assertion level, then evaluates whether each is designed effectively and determines whether it has been implemented by performing procedures in addition to inquiry. This is required in every audit, even a fully substantive one, because it shapes the risk assessment. A walkthrough is not required, but a walkthrough that goes beyond inquiry ordinarily is sufficient for both design and implementation.

</MultipleChoice>

### Steps and Probing Questions {/* #steps-and-probing-questions */}

1. **Select a typical transaction** from the current year, such as one sale from the sales journal.
2. **Start at origination**, with the source document (the customer's order), not the ledger.
3. **Follow it step by step** with the people who do the work, through each system and hand-off, to the general ledger, the trial balance, and the line item and disclosure in the statements.
4. **At each control point**, ask what the control requires, then corroborate: inspect the evidence that it was performed for this transaction, observe it, or reperform it. For an automated control, that can mean trying to enter a price change or an order over a credit limit and seeing whether the system stops it.
5. **Compare** what you saw with the entity's documentation and your flowchart, and update them.
6. **Record** the document numbers, the people spoken to, the procedures at each step, and the conclusion on each control.

At each point where important processing occurs, the standards direct the auditor to ask personnel what the prescribed procedures and controls require. These **probing questions** turn a walkthrough from a tour into an evaluation of design: "What do you do if the documents do not match?" "What happens when the nightly interface fails?" "Who does this review when you are on vacation?" "Can anyone change this field after approval?" "What other kinds of orders come through here?" The answers show where a necessary control is missing or poorly designed, and they reveal transaction types that one sample transaction cannot show.

<Picture name="water-meter" />

A good answer still needs a look at the latest example. The city of Baltimore sends the water bills for the county around it too. When the county saw an account with a problem, it sent the city a ticket: 11,747 of them in about three years. In December 2020, the inspectors general of the city and the county [reported](https://www.baltimorecity.gov/media/document/20-0040-iroifppdf) that 8,650 were still open, and that senior officials had been "unaware of the 8,650 open tickets." A list of exceptions is a control only if someone works through it. So after asking "What do you do when you find an error?", the auditor asks to see the last one.

**Example.** Kodiak Ski Co.'s written procedures say that only human resources (HR) changes a pay rate, from a form that HR's director signs, and that payroll can only read the rates. In November, the auditor follows one ski maker's pay for a week through the process.

- **Reperform the pay:** the supervisor approved 46 hours, and HR's form gives a rate of \$30. Gross pay should be 40 × \$30 = \$1,200, plus 6 × \$45 = \$270 of overtime, or **\$1,470**.
- **Compare it with the payroll register:** the register has \$1,568, which is \$98 more. Its regular pay of \$1,280 ÷ 40 hours is \$32 an hour.
- **Find out why:** the change log shows that a payroll clerk raised the rate to \$32 on October 4, after the supervisor sent an email. HR has no form for the change.
- **Conclude:** the control is designed effectively but **not implemented**, because the system lets payroll do what the procedures forbid. The risk left open is pay at a rate that HR did not approve (accuracy), for every employee and not only this one.

The raise itself may turn out to be fine. But if the auditor had only asked who changes pay rates, the answer would have been the one in the written procedures.

<MultipleChoice id="MCQ-AUD-00375">

Kodiak Corp.'s ERP is set to hold any sales order that would take a customer's balance over its credit limit until the credit manager releases it. During the walkthrough, the credit manager describes this automated control. Which of the following procedures would best corroborate her description?

- [o] Having a clerk enter an order over a customer's limit to see whether it is held
  > For an automated control, the auditor can reperform it in the walkthrough: try the transaction the control should stop and see whether the system stops it.
- Asking the credit manager's assistant how the credit limit check works
  > This is more inquiry. A second person's description does not corroborate the first.
- Reading Kodiak's credit policy, which describes the credit limit check
  > A policy shows how the control was designed, not that the system actually enforces it.
- Agreeing a sample of customers' credit limits to the credit manager's written approvals
  > This tests whether the limits in the customer master file were authorized, which is a different control. It does not show whether the ERP holds orders that exceed them.

A walkthrough corroborates inquiry at each control point by inspecting evidence that the control was performed, observing it, or reperforming it. For an automated control, reperformance can mean entering a transaction the control should stop, such as an order over a credit limit, and seeing whether the system stops it. A policy and further inquiries show the design or what people believe, not that the system does what they say.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00376">

Polar Inc.'s auditor is planning a walkthrough of Polar's sales process. Which of the following approaches follows the steps of a walkthrough?

- Select a sale from the revenue account and trace it back to the customer's order
  > This runs the path backward from the ledger. A walkthrough starts at origination, with the source document, and follows the transaction forward through each step.
- Select a sale from the prior year, whose collection and reporting are complete
  > The walkthrough uses a typical transaction from the current year, so that it shows the process and controls as they operate now.
- [o] Select a current-year sale and follow it forward from the customer's order
  > A walkthrough selects a typical current-year transaction, starts with the source document, and follows it step by step through each system and hand-off to the ledger and the statements.
- Review Polar's flowchart with the sales manager instead of tracing an actual sale
  > A flowchart is the auditor's map, not evidence. The walkthrough follows a real transaction using the same documents and IT that Polar's personnel use, and the results are compared with the flowchart.

A walkthrough follows a transaction from origination through the entity's processes and information systems until it is reflected in the financial records. The auditor selects a typical transaction from the current year, starts with the source document (the customer's order), follows it with the people who do the work through each system and hand-off to the general ledger and the statements, corroborates each control point, and then updates the flowchart and documentation for what it found.

</MultipleChoice>

### What a Walkthrough Can and Cannot Show {/* #what-a-walkthrough-can-and-cannot-show */}

A walkthrough can confirm the auditor's understanding of the flow, show what could go wrong and where, and support conclusions that controls are effectively designed and implemented. It cannot, on its own, show that a control operated effectively throughout the period: seeing a manual review performed on October 8 says nothing about March.

```drawing
id: FIG-AUD-00131
# One day in October says nothing about March
text: A timeline of the year under audit. The auditor sees the review performed on October 8. Nobody has seen whether it was performed in March.
slide: aud/6.7/proves
timeline 0..12
- year gray 0..12 The year under audit
- 2.5 w=340 March ;; Was it performed?
- 9.25 w=340 October 8 ;; The auditor sees the review performed
```

The two sets of standards differ a little on what a walkthrough can show.

| Point | AICPA auditing standards (GAAS) | PCAOB standards |
|---|---|---|
| Controls evaluated | The identified controls listed above, plus related general IT controls | Controls relevant to the audit; in an integrated audit, controls for each relevant assertion |
| Walkthrough required? | No, but usually the practical way to go beyond inquiry | No in a financial statement audit; in an integrated audit the transaction-flow understanding objectives are required, and walkthroughs are the usual way to meet them |
| Walkthrough as evidence of operating effectiveness | Only for an automated control, if the procedures meet the requirements of a test of controls and general IT controls provide for its consistent operation | Might be enough for a lower-risk control, depending on the procedures performed and their results |

<MultipleChoice id="MCQ-AUD-00377">

In a walkthrough, an auditor observes a supervisor perform one month's review of vendor statement reconciliations, a lower-risk manual control, and performs no other procedures on it. Could the walkthrough by itself provide sufficient evidence of the control's operating effectiveness in a nonissuer audit under AICPA standards and in an integrated audit of an issuer under PCAOB standards, respectively?

- No; no
  > This is right for AICPA standards but too strict for the PCAOB's: PCAOB standards allow that a walkthrough might be enough for a lower-risk control, depending on the procedures performed and their results.
- [o] No; possibly
  > Under AICPA standards, only an automated control backed by effective general IT controls can have its walkthrough serve as a test of operating effectiveness. Under PCAOB standards, a walkthrough might suffice for a lower-risk control.
- Yes; no
  > This reverses the two frameworks. AICPA standards allow it only for automated controls, while the PCAOB allows a walkthrough to be enough for some lower-risk controls.
- Yes; possibly
  > Under AICPA standards, seeing a manual control performed once says nothing about the other months. The auditor would test a sample of months.

A walkthrough confirms the auditor's understanding and supports conclusions on design and implementation, but seeing a manual control performed once says little about the rest of the period. Under AICPA auditing standards (GAAS), design and implementation procedures can double as a test of operating effectiveness only for an automated control, when they meet the requirements of a test of controls and general IT controls provide for its consistent operation. PCAOB standards allow that a walkthrough might provide sufficient evidence of operating effectiveness for a lower-risk control, depending on the procedures performed and their results.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00378">

The auditor of Kodiak Corp., a nonissuer, inspects the ERP's configuration and watches it reject an order below the approved price, procedures that meet the requirements of a test of controls. What else must be true for this walkthrough to serve as that test for the whole year?

- [o] General IT controls provide for its consistent operation
  > Under AICPA auditing standards (GAAS), design and implementation procedures on an automated control can serve as a test of operating effectiveness only if general IT controls, such as those over program changes and access, keep it operating the same way all period.
- The control addresses a risk that the auditor has assessed as lower
  > This borrows the PCAOB's view, under which a walkthrough might be enough for a lower-risk control. AICPA standards tie the exception to automated controls backed by effective general IT controls.
- The walkthrough was performed during the last month of the year
  > Timing near year-end does not show that the control worked the same way earlier in the year. Consistent operation comes from effective general IT controls.
- Internal audit has also tested the control during the same year
  > Internal audit's work can add to the auditor's evidence, but it is not the condition that lets a walkthrough stand as the test of an automated control.

A walkthrough confirms the auditor's understanding and supports conclusions on design and implementation, but it ordinarily does not show that a control operated throughout the period. AICPA auditing standards (GAAS) make one exception: for an automated control, design and implementation procedures can also serve as a test of operating effectiveness if they meet the requirements of a test of controls and general IT controls provide for the control's consistent operation. Without effective controls over program changes and access, no one could be sure the price check worked the same way all year.

```drawing
id: FIG-AUD-01506
# Three conditions turn one look into a year's evidence
text: Questions in order. Is the control automated? If no: Design and implementation only. Was the work enough for a test of controls? If no: Design and implementation only. Did general IT controls keep it the same? If no: Nothing shows the other months. At the end: Evidence for the whole year.
fork
- Is the control automated? | No > Design and implementation only
- Was the work enough for a test of controls? | No > Design and implementation only
- Did general IT controls keep it the same? | No > Nothing shows the other months
- (end) Evidence for the whole year
```

</MultipleChoice>

### When the Process Changes During the Year {/* #when-the-process-changes-during-the-year */}

<Picture name="old-computer" />

A walkthrough of one current transaction shows the process as it runs today. If the entity replaced a system or redesigned a process during the year, today's process is not the one that recorded the earlier months. Transactions processed under both versions end up in the financial statements, so the auditor's understanding has to cover each version that processed a significant class of transactions during the period, and the evaluation of design and implementation applies to the identified controls in each. The auditing standards list the installation of significant new IT systems related to financial reporting among the events and conditions that may indicate risks of material misstatement.

The changeover itself is also a key risk point: the auditor understands and evaluates the entity's **conversion controls** (such as reconciling record counts and control totals from the old system to the new one at cutover and clearing load exceptions), covered in full in [Data Conversion](./information-technology-controls.md#data-conversion).

<RealExample logos="hershey" title="New software before the Halloween season">

<Picture name="warehouse" />

A new system can also break a link in the process itself. In July 1999, Hershey switched on new software for its sales orders, warehouse messages, transportation, and billing. Orders came in, but in its peak season before Halloween the company had trouble filling them. Its [Form 10-K for 1999](https://www.sec.gov/Archives/edgar/data/0000047111/000004711100000070/0000047111-00-000070.txt) described problems with "customer service, warehousing and order fulfillment," and "lost sales, longer turnaround times." No fraud or misstatement was involved. But an auditor who had walked a sale through in the spring would have seen a process that was gone by the fall.

</RealExample>

**Example:** Polar Inc. replaced its billing system with a new ERP on July 1 (see [Data Conversion](./information-technology-controls.md#data-conversion) for the conversion controls over its 4,812 open invoices totaling \$9,630,000). To cover the full year's process, the auditor walks a November sale through the new ERP, updates its understanding of the old system by inquiry and by inspecting a March sale and its control evidence, and inspects the July 1 conversion reconciliation.

```drawing
id: FIG-AUD-00132
# Polar ran on two systems this year
text: A timeline of the year. The old system runs until July 1, and the auditor inspects a sale from March. On July 1, the auditor inspects the conversion reconciliation ($9,630,000). The new ERP runs from then on, and the auditor walks a November sale through it.
slide: aud/6.6/fix/3
timeline 0..12
- span gray 0..6 The old system
- span green 6..12 The new ERP
- 2.5 w=330 March ;; Inspect one sale
- 6 w=420 July 1 ;; Conversion reconciliation ($9,630,000)
- 10.5 w=330 November ;; Walk one sale through
```

<MultipleChoice id="MCQ-AUD-00379">

On June 1, Kodiak Corp., a calendar-year nonissuer, replaced its system for purchases, a significant class of transactions. The auditor plans a substantive approach and finds in a walkthrough that the new controls are effectively designed and implemented. What else should the auditor do about the process?

- Nothing more, because the walkthrough shows the process now in use
  > The walkthrough shows how purchases are processed since June 1. Purchases from January through May were processed in the old system, and they are in the financial statements too.
- [o] Understand the old process and its controls for January through May
  > The understanding must cover each version of the process that handled significant transactions during the period, so the auditor also understands the old system and evaluates the design and implementation of its identified controls.
- Test the operating effectiveness of the old controls for January through May
  > Tests of operating effectiveness are needed only if the auditor plans to rely on controls or substantive procedures alone are not enough. The auditor plans a substantive approach.
- Treat January through May as a scope limitation, since the old system is retired
  > The records of the old system, and the people who used it, are still available. Retiring a system does not by itself prevent the auditor from obtaining evidence.

A walkthrough of a current transaction shows the process as it runs now. When the entity changes a system or process during the year, the transactions recorded before the change are processed differently, so the auditor's understanding and its evaluation of design and implementation cover each version that processed significant transactions during the period. The auditor also understands how data were moved from the old system to the new one, because the conversion is itself a point where misstatements can arise.

```drawing
id: FIG-AUD-01507
# The walkthrough shows only the last seven months
text: A timeline. June 1: Data moves to the new system. A period: Old system: still to understand. A period: New system: walked through.
timeline 0..12 pad=0
- year gray 0..12 The year under audit
- 5 w=420 June 1 ;; Data moves to the new system
- span gray 0..5 __Old system__: still to understand
- span green 5..12 New system: walked through
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00380">

When Ursa Security moved its receivables to a new ERP, the project team loaded 6,200 open invoices from the old billing system. Which of the following controls most directly addresses the risk that invoices were lost or changed in the conversion?

- Training customer service clerks on the new ERP before go-live
  > Training helps people use the new system correctly from the start. It does nothing to show that the invoices already in the old system arrived intact.
- Restricting access to the new ERP to the employees who need it
  > Access restrictions protect data once it is in the new system. They do not compare what was loaded with what was in the old one.
- Having users sign off on test results for the new ERP's invoice layouts and reports
  > Testing invoice layouts and reports checks how the new system works, not whether the converted data are complete and accurate.
- [o] Reconciling invoice counts and totals from the old system to the new
  > Agreeing the number of invoices and their total amount loaded into the new system to the same figures from the old system shows whether any were lost, duplicated, or changed in the move.

A system change needs controls over the conversion of data as well as over the new system itself. The risk here lies in the move: invoices dropped, duplicated, or altered on their way from the old system to the new one. Reconciling record counts and control totals from the old system to the new one at cutover, and investigating every difference, addresses that risk directly. Training, access restrictions, and user testing all matter, but none of them would detect a missing invoice.

</MultipleChoice>

---

## What Could Go Wrong {/* #what-could-go-wrong */}

At each step, the auditor asks **what could go wrong** (WCGW) that would misstate the financial statements. The WCGW is the bridge between the process and the assertions ([Financial Statement Assertions](../audit-planning-and-risk-assessment/financial-statement-assertions.md)). A misstatement can arise only where data is created, changed, moved, or summarized, so those are the points to look for. In Grizzly's purchasing process:

| Step | What could go wrong | Assertion |
|---|---|---|
| Requisition | Goods are bought without authorization | Occurrence |
| Receiving | Goods are received but never recorded | Completeness |
| Three-way match | An invoice is paid for goods not received, at the wrong price, or twice | Occurrence, accuracy |
| Posting | A purchase is coded to the wrong account or period | Classification, cutoff |
| Month-end | Goods received but not invoiced are not accrued | Completeness |

<Picture name="packages" />

Each WCGW also affects the **data** the entity produces, which is how the blueprint frames the Analysis task. If receipts can go unrecorded, the "received not invoiced" report that Grizzly uses to accrue payables is incomplete, and so is any search for unrecorded liabilities based on it. If anyone can change the vendor master file, every payment drawn from it is less reliable. This is the link to **information produced by the entity**: before the auditor uses a report as evidence, or relies on a control that uses one, it needs evidence that the report is complete and accurate, and the process controls that produce the data are part of that evidence (see [Reliability of Data and Information](../audit-evidence-and-procedures/reliability-of-data-and-information.md#procedures-to-validate-reliability)).

<MultipleChoice id="MCQ-AUD-00381">

When the receiving clerk is away, Grizzly Inc.'s dock workers sometimes accept deliveries that are not entered in the receiving system until weeks later. Grizzly accrues goods received but not invoiced from that system's month-end report. Which assertion about accounts payable is most directly at risk?

- [o] Completeness
  > Deliveries missing from the receiving system are missing from the report Grizzly uses to accrue payables, so liabilities for goods already received can go unrecorded at month-end and at year-end.
- Existence
  > Existence is at risk when recorded payables may not be real, such as an invoice paid for goods never received. Here the problem is real receipts that are not recorded.
- Rights and obligations
  > Grizzly owes the vendors for goods it accepted, so the liabilities are its obligations. The problem is that some of them are not recorded at all.
- Accuracy, valuation, and allocation
  > The amounts of the recorded payables are not in question. The weakness affects whether some liabilities are recorded at all.

A what-could-go-wrong analysis ties a step in the process to an assertion. Receipts that never reach the receiving system make the received-not-invoiced report, and the accrual built from it, incomplete, so accounts payable and inventory are understated. The same weakness makes the report unreliable as audit evidence: a search for unrecorded liabilities based on it would miss exactly these items, so the auditor would rely instead on payments after year-end and vendor statements.

```drawing
id: FIG-AUD-01508
# A delivery that isn't entered is missing at month-end
text: A timeline. Delivery: Accepted at the dock. Month-end: The report and the accrual leave it out. Weeks later: Entered. A period: Grizzly owes for the goods.
timeline 0..10 pad=40
- 0 w=300 Delivery ;; Accepted at the dock
- 4 w=420 __Month-end__ ;; The report and the accrual leave it out
- 10 w=300 Weeks later ;; Entered
- span green 0..10 Grizzly owes for the goods
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00382">

At Grizzly Inc., accounts payable clerks choose the general ledger account for each vendor invoice when they enter it, and no one reviews the coding. The auditor finds that a \$90,000 invoice for legal services received, billed, and recorded in November was coded to advertising expense. Which of the following assertions is most directly at risk from this weakness?

- [o] Classification
  > A purchase coded to the wrong account is the posting risk tied to classification: whether transactions are recorded in the proper accounts.
- Cutoff
  > The services were received, billed, and recorded in November. Cutoff is at risk when a purchase is recorded in the wrong period.
- Occurrence
  > The services were received and the invoice is valid. Occurrence is at risk when recorded purchases did not happen, such as an invoice for services never received.
- Rights and obligations
  > Grizzly does owe the law firm, so the liability is its obligation. Only the expense account the invoice was charged to is wrong.

A what-could-go-wrong analysis links each step to an assertion. At posting, a purchase can be coded to the wrong account (classification) or the wrong period (cutoff). Here the amount, the period, and the purchase itself are all right; only the account is wrong, so classification is at risk. A sound design would add a control, such as default account coding by vendor or a review of the coding on invoices over a set amount.

</MultipleChoice>

### Nonroutine Transactions {/* #nonroutine-transactions */}

The processes in this chapter handle **routine** transactions: thousands of sales, purchases, and payroll runs that pass through the same steps and controls every day. Some transactions do not. The sale of a building, the settlement of a lawsuit, a business acquisition, or a contract with unusual terms happens rarely, often at management's initiative, and is usually recorded by a manual journal entry outside the systems that process routine transactions.

<Picture name="signing" />

**Nonroutine transactions** are unusual in size or nature, so they occur infrequently, and they are more likely to be misstated. They involve more management intervention in choosing the accounting, more manual handling of the data, and more complex calculations or accounting principles, and their nature can make it hard for the entity to build effective controls over them. The routine controls the walkthrough examined never touch them. For each kind of nonroutine transaction the entity had during the year, the auditor asks how it is identified, who decides the accounting, how the entry is prepared, and who reviews it. Most of the controls that answer those questions are part of the financial close and the controls over journal entries described earlier, such as review of the supporting agreement and the proposed entry by someone with the expertise and independence to challenge it.

**Example:** Ursa Security's revenue process is automated from order to ledger. This year Ursa also received \$2,000,000 to settle a patent lawsuit. The settlement never passed through the revenue process: the controller drafted the entry from the settlement agreement, and the CFO reviewed the agreement and the entry before it posted. That review is the control the auditor evaluates for the settlement.

**Example:** Polar Holdings Inc. sells an ice cream brand, the first brand it has ever sold, for \$4,500,000. The brand is on the books at \$3,200,000, so the gain is \$1,300,000. An accountant who has never recorded such a deal could put the whole \$4,500,000 into sales. The controls that run every day would not notice, because the deal never passes through them:

| Control | What it looks at | Would it catch the mistake? |
|---|---|---|
| The system checks the prices on orders | Orders for frozen food | No |
| The warehouse matches shipments to orders | Boxes that leave the freezer | No |
| The CFO reviews the contract and the entry before it posts | The brand sale itself | Yes, if the CFO knows the accounting well enough to question it |

The auditor reads the contract too, and looks for evidence that the review took place, such as the CFO's questions and the changes that followed.

<MultipleChoice id="MCQ-AUD-00383">

Grizzly Inc.'s controller recorded the sale of a warehouse building, its first property sale in a decade, with a manual journal entry. Which of the following controls would most directly address the risk that the sale is misstated?

- The ERP's three-way match of invoices, receipts, and purchase orders
  > The match works on vendor invoices in the purchasing process. The building sale never passes through it.
- The credit check the ERP applies to every sales order
  > The credit check applies to customer orders for goods. A property sale recorded by journal entry is outside the order-to-cash process.
- The monthly reconciliation of the receivables subledger to the ledger
  > The reconciliation compares two records of receivables. It says nothing about whether the gain on a building sale was computed and recorded correctly.
- [o] The CFO's review of the sale agreement and the entry before posting
  > Nonroutine transactions bypass the routine process controls. A review of the agreement and the proposed entry by someone with the expertise and independence to challenge it addresses the risk directly.

Nonroutine transactions are unusual in size or nature and occur infrequently. They involve more management intervention, manual handling, and complex accounting, and they pass outside the routine processes and their controls. The controls that matter for them are usually in the financial close: review of the supporting documents and the proposed entry before it posts. None of Grizzly's routine controls touches the building sale.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **Business process** | Initiate, authorize, record, process, report; transaction-level (information-processing) controls operate inside it |
| **Significant processes** | Start from significant accounts and relevant assertions; include indirect data flows, hand-offs, and the financial close |
| **Documentation** | Narratives, flowcharts, and process diagrams that show systems, hand-offs, and control points |
| **Walkthrough** | One transaction from origination to the statements with the entity's own documents and IT; inquiry plus observation, inspection, and reperformance; probing questions |
| **Standards** | AICPA auditing standards (GAAS): evaluate design and determine implementation of identified controls with more than inquiry; PCAOB standards: same in a financial statement audit, plus understanding transaction flows for every relevant assertion in an integrated audit |
| **Placed in operation** | The same as implemented: the control exists and is in use |
| **What could go wrong** | Ties each step to an assertion and to the completeness, accuracy, and reliability of data |
| **Limit** | Design and implementation are not operating effectiveness, except for automated controls with effective ITGCs (AICPA) or possibly lower-risk controls (PCAOB) |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-AUD-00001 */} **Panda Industries**' AP supervisor explains in detail how she investigates every invoice the three-way match rejects, and the auditor records her explanation in a narrative. Has the auditor determined that the control is implemented?

2. {/* #PRB-AUD-00002 */} **Grizzly Inc.**'s ERP blocks invoices that fail the three-way match, but an AP clerk can release a blocked invoice by entering a reason code, and no one reviews the releases. What could go wrong, which assertions are affected, and what does it mean for the data?

3. {/* #PRB-AUD-00003 */} **Honey Entertainment** is a nonissuer. In the walkthrough, the auditor inspected the ERP's setup and watched the system reject a duplicate invoice the AP clerk entered. The ERP's ITGCs have been tested and are effective for the year. Can the walkthrough serve as the test of operating effectiveness of the duplicate check for the year? Would the answer be the same for the AP supervisor's monthly review of vendor statement reconciliations, also seen in the walkthrough?

:::tip[Answers]

1. **No.** Inquiry alone does not establish implementation under AICPA or PCAOB standards. The auditor must corroborate it, for example by inspecting a recently investigated rejection or observing her clear the exception queue.

2. A clerk could release payment for goods never received, at the wrong price, or twice, affecting the **occurrence** and **accuracy** of purchases and payables and opening a door to theft. Because an unreviewed override can bypass the automated match, the control as a whole is **not effectively designed**, and an invoice's "matched" status no longer means it matched. A sound design limits overrides to a supervisor and has someone independent review an override report.

3. **Yes for the duplicate check.** Under AICPA auditing standards (GAAS), design and implementation procedures on an automated control can serve as its test of operating effectiveness for the period if they meet the requirements of a test of controls and the ITGCs provide for its consistent operation, as they do here. **No for the monthly review.** Seeing a manual control performed once says nothing about the other months, so the auditor would test a sample of months. (Under PCAOB standards, a walkthrough might suffice for a lower-risk control.)

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00384">

In Bear Co.'s order-to-cash process, which of the following steps is the authorization stage of a sale?

- A customer emails a purchase order for 120 tents
  > The customer's order is the event that starts the transaction, which is initiation.
- [o] The credit manager releases an order held over the credit limit
  > Releasing a held order approves the sale on credit. Credit approval is the authorization stage of order to cash.
- A clerk enters the order as a sales order in the ERP
  > Entering the order in the system is recording the transaction.
- The ERP prices the order, posts the invoice, and summarizes the day's sales
  > Pricing, posting, and summarizing are the system's processing of a transaction that has already been authorized and recorded. Its arrival in the general ledger and the statements would be reporting.

Every business process has the same skeleton. A transaction is initiated (the customer's order), authorized (credit is approved), recorded (the sales order and invoice are entered), processed (the system prices, posts, and summarizes it), and reported (it reaches the general ledger, the financial statements, and the disclosures). Identifying the stage of each step tells the auditor what could go wrong there: an authorization step guards against transactions the entity should not accept.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00385">

Ursa Security's purchase-to-pay process passes through purchasing, receiving, accounts payable, and treasury, and through three separate IT systems. The auditor wants documentation that shows at a glance where each hand-off between departments and systems occurs. Which of the following forms of documentation is best suited?

- [o] A process diagram with a lane for each department and system
  > A process diagram with a lane for each department or system shows every activity in its lane, so each hand-off appears where the flow crosses from one lane to another.
- A narrative that describes each step of the process in the order it occurs
  > A narrative is easy to write but hard to scan, and a hand-off can hide in the middle of a paragraph. It suits simple processes better than one that crosses four departments.
- A list of the general ledger accounts the process affects
  > A list of accounts shows where the process ends up, not how transactions move or who handles them along the way.
- The policy manual's description of the purchasing approvals
  > A policy manual describes how the process is supposed to work, and only part of it. The documentation should show the process as it actually operates.

Narratives, flowcharts, and process diagrams each have a use. A narrative suits simple processes and judgment-heavy steps; a flowchart shows sequence and decisions at a glance; and a process diagram, often with a lane for each department or system, suits processes that cross several departments and systems. Whatever the form, the documentation should run from initiation to the statements and show the IT applications, the interfaces, and the points where controls operate.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00386">

Bear Co.'s auditor plans to test the allowance for credit losses by recomputing it from the ERP's year-end receivables aging report and selecting past-due balances from the report for further testing. Before using the report as audit evidence, what should the auditor do?

- Nothing, because the report comes directly from the ERP system
  > A system report is only as reliable as its data and logic. A report that leaves out some customers or ages balances wrongly would mislead every test built on it.
- Ask the credit manager whether the report is accurate
  > Inquiry of the people who use the report does not show that it is complete and accurate.
- Compare the allowance with the prior year's allowance
  > A comparison with last year tests the result for reasonableness. It does not validate the report the recomputation and the sample are drawn from.
- [o] Obtain evidence that the report is complete and accurate
  > Before using information produced by the entity, the auditor obtains evidence of its completeness and accuracy, for example by agreeing the report's total to the receivables control account and testing how it ages balances, or by testing the controls over it.

This question combines information produced by the entity with the process behind an estimate. The aging report is the data in Bear's allowance process, and the auditor plans to use it twice: to recompute the estimate and to select items to test. Before doing either, the auditor needs evidence that the report is complete and accurate, either directly (agreeing its total to the ledger and testing its aging logic) or through the controls that produce it, such as management's own agreement of the aging to the receivables control account.

</MultipleChoice>
