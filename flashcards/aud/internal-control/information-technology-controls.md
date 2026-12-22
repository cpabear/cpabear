---
chapter: aud-information-technology-controls
---

## it-environment
title: IT environment
section: the-it-environment

An entity's IT environment has three parts, together with the personnel who manage them. What are they?

???

1. **IT applications:** the programs that process transactions and data, such as an ERP system.
2. **IT infrastructure:** the network, operating systems, databases, and hardware, on-site or in the cloud.
3. **IT processes:** managing access, managing program and other changes, and managing IT operations.

## relevant-applications
title: Applications relevant to the audit
section: the-it-environment

Give two reasons an auditor would identify an IT application as relevant to the audit.

???

1. The auditor plans to **rely on its automated controls**.
2. It produces **reports or data the auditor will use as evidence**.

For those applications, the auditor identifies the risks arising from the use of IT and evaluates the design and implementation of the general IT controls that address them.

## packaged-vs-custom
title: Packaged vs. custom software
section: the-it-environment

Koala Co. uses a packaged application whose source code it cannot change. Panda Industries' own programmers maintain its billing system. Where does the auditor's work on IT controls focus in each case?

???

- **Koala (packaged):** access, and how the entity configures the software. The risk of unauthorized program changes is low.
- **Panda (custom):** program change controls need more attention, because its own programmers can change the code.

## cloud-models
title: Three cloud service models
section: cloud-computing-arrangements

In IaaS, PaaS, and SaaS arrangements, what does the cloud provider manage?

???

- **IaaS:** the infrastructure (data centers, servers, storage, networks)
- **PaaS:** the infrastructure plus the operating systems and other software that applications run on
- **SaaS:** the infrastructure, the platform, and the application itself

## saas-entity-controls
title: What a SaaS customer still manages
section: cloud-computing-arrangements

Kodiak Inc. moves its accounting to a SaaS application. What three things does Kodiak still manage itself?

???

1. **User access**
2. **Configuration settings**
3. **Its own data**

Moving to the cloud never shifts all general IT controls to the provider. For the controls the provider performs, the auditor usually looks to its SOC 1 report.

## general-vs-application
title: General IT vs. application controls
section: general-it-controls-and-application-controls

Classify each as a general IT control or an application control: approval of every program change, rejection of an invoice with no customer number, and removal of a departed employee's access.

???

- Program change approval: **general IT control**
- Rejecting the invoice: **application control**
- Removing access: **general IT control**

General IT controls apply across many applications. An application control works on one business process or class of transactions.

## itgc-foundation
title: Dependence on general IT controls
section: general-it-controls-and-application-controls

Grizzly Inc.'s system automatically blocks orders over a customer's credit limit, and the control is well designed. Program change controls are ineffective. Can the auditor rely on the block?

???

**No.** Someone could have altered the program without anyone knowing.

An automated control can be trusted only if nobody could have changed the program that runs it or bypassed it through unauthorized access.

## access-principles
title: Principles of access management
section: managing-access

What five principles does effective access management rest on?

???

1. **Least privilege:** only the access the job requires
2. **Segregation of incompatible access**
3. Careful control of **privileged** (administrator) access
4. Prompt **removal** when employees leave or change jobs
5. **Periodic reviews** in which managers confirm that access is still appropriate

## privileged-access-risk
title: Privileged access
section: privileged-access

Why is privileged access, such as a database administrator's, the most dangerous access an entity grants?

???

A privileged user can **go around application controls entirely**: change a vendor's bank account with no approval workflow, edit a posted transaction, or, if logging is weak, erase the trail.

It cannot simply be taken away, so controls limit it and watch it.

## privileged-activity-review
title: Reviewing administrator activity
section: privileged-access

At Bear Co., a system administrator reviews the log of the administrator's own activity each week. What is wrong, and what would a sound control look like?

???

Reviewing one's own activity **is not a control**.

The log should be **protected from the administrators** and reviewed by **someone independent of them**.

## program-change-controls
title: Program change controls
section: managing-program-and-other-changes

What are the key elements of controls over program changes?

???

1. A formal **change request**
2. **Testing** in a separate environment
3. **Approval** by both IT and the business owner
4. **Separate** development, testing, and production environments
5. A rule that the person who wrote a change does **not move it into production**

## emergency-changes
title: Emergency program changes
section: emergency-changes

A programmer fixes a failed payment program overnight without the usual testing and approvals. What must happen afterward?

???

The programmer's temporary production access is disabled as soon as the fix is in place. Then the change promptly goes **back through the normal controls**: it is tested, and the IT manager and the business owner review and approve it after the fact.

## emergency-change-count
title: Rising number of emergency changes
section: emergency-changes

Management sees the number of emergency changes rising each quarter. What does that suggest?

???

People may be using the emergency path **to avoid the normal change process**.

## parallel-run
title: Parallel run
section: data-conversion

In a change of systems, what is a parallel run?

???

Running the **old and new systems side by side** for a period and **comparing their results**. Some entities use it as a control when they convert from one system to another.

## conversion-and-reliance
title: Relying on controls after a conversion
section: data-conversion

Polar Inc. replaced its receivables system on May 1. The auditor wants to rely on controls for the whole year. What three kinds of evidence are needed?

???

1. Evidence about the **old system's** controls for January to April
2. Evidence about the **new system's** controls for May to December
3. Evidence that the **balances were converted** completely and accurately

Evidence about one system says nothing about the other.

## it-operations-controls
title: IT operations controls
section: managing-it-operations

What four kinds of controls keep IT operations running as intended day to day?

???

1. **Job scheduling**, so batch processes run on time and in order
2. **Monitoring** that alerts staff to failures
3. **Backup and recovery** procedures that are tested periodically
4. **Incident management** to identify and resolve problems

## input-checks
title: Naming the input check
section: application-controls

Name the input check: a payroll system rejects 95 hours in one week, a sales system rejects a customer number not on file, and a purchasing system rejects an order with no delivery date.

???

- 95 hours: **limit or range check**
- Customer number not on file: **validity check**
- Missing delivery date: **completeness check**

## check-digit
title: Swapped digits in a customer number
section: application-controls

A clerk swaps two digits in a customer number, and the result is another customer's valid number. Which input control catches the error?

???

A **check digit**. It is computed from the other digits and stored as part of the number, so a swap leaves digits that no longer fit the formula.

A **validity check** misses the error, because the wrong number is on the approved list.

## input-processing-output
title: Input, processing, or output control
section: application-controls

Classify each as an input, processing, or output control: restricting who receives the payroll report, run-to-run totals, and comparing batch totals before and after entry.

???

- Restricting the report's distribution: **output**
- Run-to-run totals: **processing**
- Batch totals: **input**

Sequence checks that flag missing or duplicate document numbers are processing controls too.

## automated-vs-manual
title: Automated vs. manual controls
section: automated-and-manual-controls

Which kind of control, automated or manual, is better for a large volume of similar transactions, and which for unusual or complex items?

???

- **Large volume: automated.** It performs the same way every time.
- **Unusual or complex items: manual.** An automated control cannot handle situations it was not programmed for.

Manual controls are subject to error and fatigue and become less reliable as volume grows.

## one-test-of-automated-control
title: Testing an automated control once
section: automated-and-manual-controls

When can an auditor test an automated control once and rely on it for the whole period?

???

Only when **general IT controls** show that the program was **not changed** and the control was **not bypassed**.

If those controls are weak, the auditor must test the automated control more extensively or get the evidence some other way.

## end-user-computing
title: End-user computing
section: spreadsheets-and-other-end-user-computing

Why does a reserve calculated in an accountant's spreadsheet usually carry more risk than one calculated in the ERP system?

???

Spreadsheets and other end-user tools usually sit **outside IT's change management and access controls**.

Formulas change without review, anyone may be able to edit the file, several versions circulate, the logic may never have been tested, and no record shows who changed what.

## ai-risks
title: Risks of AI tools
section: artificial-intelligence-and-other-emerging-technologies

What four features make the risks of an AI tool used in financial reporting different from those of an ordinary program?

???

1. Its outputs depend on the **quality of its data**.
2. It can be **changed or retrained** without formal change management.
3. Its outputs can be **hard to explain**, or wrong while looking authoritative.
4. It can carry **bias** from its data.

## ai-controls
title: Controls over an AI tool
section: artificial-intelligence-and-other-emerging-technologies

An entity uses an AI tool to code vendor invoices to accounts. What controls should it have over the tool?

???

1. **Restricted access** to the model and its data
2. **Change management** over the model
3. **Monitoring** of its performance
4. **Management's review** of its outputs before they are recorded

## cyber-incident
title: Ransomware during the year
section: cybersecurity

Ransomware locks Honey Entertainment's billing system for ten days. Which assertion about the period's billings most needs testing, and what else does the auditor evaluate?

???

**Completeness**, because the disruption may have left transactions unrecorded.

The auditor also asks how transactions were recorded during the outage and how data was restored, and evaluates the accounting for and disclosure of costs, customer claims, and insurance recoveries.

## pervasive-itgc-weakness
title: Reach of a general IT control weakness
section: how-it-controls-affect-the-audit

Program change controls over an ERP system are ineffective. Which of the system's automated controls and reports are in question?

???

**All of them.** A weakness in a general IT control is **pervasive** within the applications it covers.

The auditor generally moves toward a substantive approach for the affected applications.

## substantive-not-enough
title: Limit of a substantive approach
section: how-it-controls-affect-the-audit

When must an auditor test the controls over electronic processing, rather than fall back on a fully substantive approach?

???

When the entity processes **large volumes of transactions electronically with little or no paper trail**, so substantive procedures alone may not provide sufficient appropriate evidence.
