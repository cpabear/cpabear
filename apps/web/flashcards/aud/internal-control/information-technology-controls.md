---
chapter: aud-information-technology-controls
---

## it-environment
title: IT environment
section: the-it-environment

IT environment: three parts

???

1. **IT applications:** the programs that process transactions and data, such as an ERP system.
2. **IT infrastructure:** the network, operating systems, databases, and hardware, on-site or in the cloud.
3. **IT processes:** managing access, managing program and other changes, and managing IT operations.

## relevant-applications
title: Applications relevant to the audit
section: the-it-environment

IT application relevant to the audit: two common reasons

???

1. The auditor plans to **rely on its automated controls**.
2. It produces **reports or data the auditor will use as evidence**.

For those applications, the auditor identifies the risks arising from the use of IT and evaluates the design and implementation of the general IT controls that address them.

## packaged-vs-custom
title: Packaged vs. custom software
section: the-it-environment

Packaged vs. custom software: which IT controls the auditor focuses on

???

- **Packaged** (source code cannot be changed): access, and how the entity configures the software. The risk of unauthorized program changes is low.
- **Custom:** program change controls need more attention, because the entity's own programmers can change the code.

## cloud-models
title: Three cloud service models
section: cloud-computing-arrangements

IaaS vs. PaaS vs. SaaS

???

- **IaaS:** the infrastructure (data centers, servers, storage, networks)
- **PaaS:** the infrastructure plus the operating systems and other software that applications run on
- **SaaS:** the infrastructure, the platform, and the application itself

## saas-entity-controls
title: What a SaaS customer still manages
section: cloud-computing-arrangements

SaaS customer: three things it still manages

???

1. **User access**
2. **Configuration settings**
3. **Its own data**

Moving to the cloud never shifts all general IT controls to the provider. For the controls the provider performs, the auditor usually looks to its SOC 1 report.

## general-vs-application
title: General IT vs. application controls
section: general-it-controls-and-application-controls

ITGC or application control? Change approval, invoice edit check, access removal

???

- Program change approval: **general IT control**
- Rejecting the invoice: **application control**
- Removing access: **general IT control**

General IT controls apply across many applications. An application control works on one business process or class of transactions.

## itgc-foundation
title: Dependence on general IT controls
section: general-it-controls-and-application-controls

Program change controls fail: rely on an automated control?

???

**No.** Someone could have altered the program without anyone knowing.

An automated control can be trusted only if nobody could have changed the program that runs it or bypassed it through unauthorized access.

## sort-itgc-processes
title: Sorting general IT controls
section: general-it-controls

ITGC process: leaver's login disabled, change tested, nightly backup

???

- Disabling the login: **managing access**
- Testing the change: **managing program and other changes**
- Running the backup: **managing IT operations**

## access-principles
title: Principles of access management
section: managing-access

Access management: five principles

???

1. **Least privilege:** only the access the job requires
2. **Segregation of incompatible access**
3. Careful control of **privileged** (administrator) access
4. Prompt **removal** when employees leave or change jobs
5. **Periodic reviews** in which managers confirm that access is still appropriate

## incompatible-access
title: Incompatible system access
section: managing-access

Incompatible system access: vendor files, program changes

???

- Whoever can **create vendors** should not be able to **approve payments**.
- Whoever **writes a program change** should not **move it into production**.

## privileged-access-risk
title: Privileged access
section: privileged-access

Danger of privileged access

???

A privileged user can **go around application controls entirely**: change a vendor's bank account with no approval workflow, edit a posted transaction, or, if logging is weak, erase the trail.

It cannot simply be taken away, so controls limit it and watch it.

## privileged-access-controls
title: Controls over privileged access
section: privileged-access

Privileged access: four controls

???

1. **Few accounts**, each assigned to a named person rather than shared
2. Ordinary accounts for **ordinary work**
3. Elevated access **approved, then removed** after the task
4. Activity **logged**, with the log reviewed by someone independent

## privileged-activity-review
title: Reviewing administrator activity
section: privileged-access

Administrator reviews own activity log: what is wrong?

???

Reviewing one's own activity **is not a control**.

The log should be **protected from the administrators** and reviewed by **someone independent of them**.

## program-change-controls
title: Program change controls
section: managing-program-and-other-changes

Program change controls: key elements

???

1. A formal **change request**
2. **Testing** in a separate environment
3. **Approval** by both IT and the business owner
4. **Separate** development, testing, and production environments
5. A rule that the person who wrote a change does **not move it into production**

## emergency-changes
title: Emergency program changes
section: emergency-changes

Emergency program fix, untested: what must follow

???

Temporary production access is **disabled** once the fix is in place. Then the change promptly goes **back through the normal controls**: testing, and approval by IT and the business owner after the fact.

A rising count of emergency changes suggests people are avoiding the normal process.

## parallel-run
title: Parallel run
section: data-conversion

Parallel run

???

Running the **old and new systems side by side** for a period and **comparing their results**. Some entities use it as a control when they convert from one system to another.

## conversion-and-reliance
title: Relying on controls after a conversion
section: data-conversion

System replaced May 1, full-year control reliance: three kinds of evidence

???

1. Evidence about the **old system's** controls for January to April
2. Evidence about the **new system's** controls for May to December
3. Evidence that the **balances were converted** completely and accurately

Evidence about one system says nothing about the other.

## it-operations-controls
title: IT operations controls
section: managing-it-operations

IT operations: four kinds of controls

???

1. **Job scheduling**, so batch processes run on time and in order
2. **Monitoring** that alerts staff to failures
3. **Backup and recovery** procedures that are tested periodically
4. **Incident management** to identify and resolve problems

## input-checks
title: Naming the input check
section: application-controls

Input check? 95 hours in a week, customer number not on file, no delivery date

???

- 95 hours: **limit or range check**
- Customer number not on file: **validity check**
- Missing delivery date: **completeness check**

## check-digit
title: Swapped digits in a customer number
section: application-controls

Input control for swapped digits that form a valid number

???

A **check digit**. It is computed from the other digits and stored as part of the number, so a swap leaves digits that no longer fit the formula.

A **validity check** misses the error, because the wrong number is on the approved list.

## input-processing-output
title: Input, processing, or output control
section: application-controls

Input, processing, or output? Report access, run-to-run totals, batch totals

???

- Restricting the report's distribution: **output**
- Run-to-run totals: **processing**
- Batch totals: **input**

Sequence checks that flag missing or duplicate document numbers are processing controls too.

## batch-totals
title: Batch totals
section: application-controls

Batch totals: what is compared, and when

???

**Record counts, dollar totals, or hash totals** of a batch, **before and after entry**. A difference shows that items were lost, added, or keyed wrong.

## sequence-check
title: Sequence check
section: application-controls

Sequence check: errors it flags

???

**Missing or duplicate document numbers**, such as an invoice that was never processed or was processed twice.

## output-controls
title: Output controls
section: application-controls

Output controls: three examples

???

1. **Reconciling** output totals to input totals
2. **Restricting distribution** of sensitive reports
3. Management's review of **exception reports**

## automated-vs-manual
title: Automated vs. manual controls
section: automated-and-manual-controls

Automated or manual control? High volume; unusual or complex items

???

- **Large volume: automated.** It performs the same way every time.
- **Unusual or complex items: manual.** An automated control cannot handle situations it was not programmed for.

Manual controls are subject to error and fatigue and become less reliable as volume grows.

## one-test-of-automated-control
title: Testing an automated control once
section: automated-and-manual-controls

One test of an automated control for the whole period: when?

???

Only when **general IT controls** show that the program was **not changed** and the control was **not bypassed**.

If those controls are weak, the auditor must test the automated control more extensively or get the evidence some other way.

## end-user-computing
title: End-user computing
section: spreadsheets-and-other-end-user-computing

Why a spreadsheet is riskier than the ERP system

???

Spreadsheets and other end-user tools usually sit **outside IT's change management and access controls**.

Formulas change without review, anyone may be able to edit the file, several versions circulate, the logic may never have been tested, and no record shows who changed what.

## ai-risks
title: Risks of AI tools
section: artificial-intelligence-and-other-emerging-technologies

AI in financial reporting: four distinct risk features

???

1. Its outputs depend on the **quality of its data**.
2. It can be **changed or retrained** without formal change management.
3. Its outputs can be **hard to explain**, or wrong while looking authoritative.
4. It can carry **bias** from its data.

## ai-controls
title: Controls over an AI tool
section: artificial-intelligence-and-other-emerging-technologies

AI tool that codes invoices: four controls

???

1. **Restricted access** to the model and its data
2. **Change management** over the model
3. **Monitoring** of its performance
4. **Management's review** of its outputs before they are recorded

## cyber-incident
title: Ransomware during the year
section: cybersecurity

Ransomware locks billing system: assertion most at risk

???

**Completeness**, because the disruption may have left transactions unrecorded.

The auditor also asks how transactions were recorded during the outage and how data was restored, and evaluates the accounting for and disclosure of costs, customer claims, and insurance recoveries.

## cybersecurity-considerations
title: Considering cybersecurity in an audit
section: cybersecurity

Cybersecurity: four things the auditor considers

???

1. Has the entity **assessed** its cyber risks?
2. How do **access and network controls** protect financial systems?
3. Did any significant **incidents** occur during the period?
4. How were they **reflected in the statements**?

## pervasive-itgc-weakness
title: Reach of a general IT control weakness
section: how-it-controls-affect-the-audit

Weak ERP change controls: which automated controls in doubt?

???

**All of them.** A weakness in a general IT control is **pervasive** within the applications it covers.

The auditor generally moves toward a substantive approach for the affected applications.

## itgc-effect-on-approach
title: IT controls and the audit approach
section: how-it-controls-affect-the-audit

Audit approach: effective vs. ineffective general IT controls

???

- **Effective:** a **combined approach** is possible. Test and rely on automated controls, and reduce substantive work.
- **Ineffective:** a more **substantive approach**, or testing the data itself. The auditor cannot simply rely on automated controls or system reports.

## substantive-not-enough
title: Limit of a substantive approach
section: how-it-controls-affect-the-audit

When must controls over electronic processing be tested?

???

When the entity processes **large volumes of transactions electronically with little or no paper trail**, so substantive procedures alone may not provide sufficient appropriate evidence.

## failed-itgc-and-misstatement
title: What a failed IT control proves
section: when-a-general-it-control-does-not-work

General IT control fails: proof of a misstatement?

???

**No.** It takes away the reason to trust the automated controls and reports that depend on it.

The auditor still has to find out whether the risk occurred, and the numbers may turn out to be right.

## manual-control-on-system-report
title: Manual control that uses a system report
section: what-the-weakness-touches

Weak ITGC: can it undermine a manual control?

???

**Yes**, if the control uses a report from the affected application. A manager's review is only as good as the report.

A control in **another application, with its own effective general IT controls**, is not affected.

## change-log-as-evidence
title: Log of program changes
section: finding-out-whether-it-did-harm

Relying on a change log: the condition

???

The people whose changes it records **could not get into the log or alter it**.

Then it can show whether the risk occurred: which programs changed, and when. A log that they could edit proves nothing.

## program-changed-midyear
title: Automated control changed midyear
section: finding-out-whether-it-did-harm

Automated control's program changed May 1: what to test

???

**Both versions.** The control works the same way only until its program changes, so a test of one version says nothing about the other.

One test of each can be enough, if reliable evidence shows that nothing else changed.

## replacing-a-weak-itgc
title: Standing in for a weak IT control
section: looking-for-another-control

Another control over a weak ITGC's risk: two questions

???

1. **Where does it get its facts?** They must come from outside the affected system, such as from a bank or a separate system.
2. **Which risk does it cover?** It has to be the same one.

The auditor then tests whether it worked before relying on it.

## testing-a-weak-systems-report
title: Testing a report from a weak system
section: testing-the-numbers-and-the-reports

Unpaid invoice list from a weak system: four tests

???

1. **Add it up.**
2. **Agree the total** to the general ledger.
3. From the list to source documents: is each item **real and right**?
4. From source documents to the list: is it **complete**?

## itgc-deficiency-severity
title: Severity of an IT control weakness
section: judging-how-serious-it-is

Severity of an ITGC deficiency: judged by what?

???

By **what depends on it**. Find the important controls that it weakens, then ask how likely and how large the misstatements are that could result.

The question is what **could** happen, not the size of the error found.

## itgc-fixed-midyear
title: IT control fixed during the year
section: judging-how-serious-it-is

Weak ITGC fixed August 1: reliance in the audit of the year's statements

???

Only **from August 1 on**. A fix does not reach back, so January through July still need other evidence.

An issuer's opinion on internal control speaks **as of year-end**, so there the fix counts, if the new control ran long enough to be tested.
