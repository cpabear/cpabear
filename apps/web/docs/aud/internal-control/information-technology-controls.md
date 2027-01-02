---
uid: aud-information-technology-controls
description: "General IT controls and application controls, spreadsheets, and what they mean for the audit. Free AUD chapter with practice questions."
---

# Information Technology Controls

<Picture name="laptops" />

Almost every transaction an auditor tests today was initiated, recorded, or processed by a computer system. That is good news for consistency (a system performs the same calculation the same way every time) and a source of risk (a single unauthorized change can corrupt thousands of transactions without anyone noticing). The auditor therefore has to understand the entity's **IT environment** and the **controls** over it, both to assess risk and to decide whether the system's output can be trusted. This chapter explains the IT environment, the difference between general IT controls and application controls, the main categories of each, automated and manual controls, spreadsheets and other end-user tools, artificial intelligence, cybersecurity, and how all of this shapes the audit approach.

For nonissuers, **AICPA auditing standards (GAAS)** set the requirements; for issuers, **PCAOB standards** apply. Under both frameworks, the auditor must identify the risks arising from the entity's use of IT and the IT general controls (ITGCs) that address them.

---

## The IT Environment {/* #the-it-environment */}

<Picture name="servers" />

The **IT environment** consists of the entity's IT applications and the supporting IT infrastructure, together with the IT processes and personnel involved in managing them. In practice that includes:

- **IT applications**: the programs that process transactions and data, such as an ERP system, a payroll package, or a custom billing system;
- **IT infrastructure**: the network, operating systems, databases, and hardware, whether on-site or provided through **cloud computing or hosting arrangements**; and
- **IT processes**: the processes for managing access, managing program and other changes, and managing IT operations.

The auditor obtains an understanding of how the entity uses IT to capture, store, and process information, and identifies the **IT applications** that are relevant to the audit: for example, applications whose automated controls the auditor plans to rely on, or that produce reports or data the auditor will use as evidence. For those applications, the auditor identifies the **risks arising from the use of IT**, such as unauthorized access to data or unauthorized changes to programs, and the general IT controls that address them. The auditor then evaluates the **design** of each of those general IT controls and determines whether it has been **implemented**, as it does for other identified controls. This is not yet a test of operating effectiveness; that comes only if the auditor plans to rely on the controls.

The kind of software matters. A **packaged** application bought from a vendor, whose source code the entity cannot change, carries little risk of unauthorized program changes, so the auditor's work focuses on access and on how the entity configures it. A **custom** or heavily modified application, or an ERP system that the entity's own programmers can change, calls for more attention to program change controls.

When an application or its infrastructure is run by an outside provider, such as a cloud-based accounting system, the provider is a service organization. The auditor's understanding then often relies on a SOC 1 report, covered in [SOC Reports](/textbooks/aud/internal-control/soc-reports).

<MultipleChoice id="MCQ-AUD-00339">

Kodiak Corp. runs its general ledger and payables on a packaged accounting application licensed from a software vendor. Kodiak cannot change the application's source code, but its controller can change settings such as approval limits and the tolerance for matching invoices to purchase orders. Which general IT controls will the auditor most likely focus on for this application?

- Controls over changes to the application's program source code
  > With a packaged application whose code the entity cannot change, the risk of unauthorized program changes is low, so controls over the code are not the focus.
- Controls over the vendor's development of new versions
  > The vendor's software development is outside Kodiak's IT environment. Kodiak's risks lie in who can use the application and how it is set up.
- Backup and recovery controls for the server hardware
  > Backup and recovery matter for availability, but they do not address the main risks in a packaged application: who has access and who can change its settings.
- [o] Access controls and controls over configuration changes
  > For packaged software, the auditor's work focuses on access and on how the entity configures the application. Changing a setting such as a matching tolerance changes how every transaction is processed.

The kind of software affects which risks arising from IT matter. A packaged application whose source code the entity cannot modify carries little risk of unauthorized program changes, so the auditor focuses on logical access (who can use and administer it) and on configuration (who can change settings such as matching tolerances and approval limits, and how those changes are controlled). A custom or modifiable application calls for more attention to program change controls.

```drawing
id: FIG-AUD-01645
# What can change depends on who holds the source code
text: A table. The programs, Packaged, like Kodiak's: Hardly: the code is closed; Custom-built: Yes. The settings, Packaged, like Kodiak's: Yes, by the controller; Custom-built: Yes. Who can get in, Packaged, like Kodiak's: Yes; Custom-built: Yes.
table What can change | Packaged, like Kodiak's | Custom-built
- The programs | Hardly: the code is closed | __=yellow Yes__
- The settings | __Yes, by the controller__ | Yes
- Who can get in | __Yes__ | Yes
[phone]
table What can change | Packaged | Custom
- The programs | Hardly | __=yellow Yes__
- The settings | __Yes__ | Yes
- Who can get in | __Yes__ | Yes
```

</MultipleChoice>

### Cloud Computing Arrangements {/* #cloud-computing-arrangements */}

In a **cloud computing** arrangement, the entity uses computing resources that a provider owns and runs. Three service models are common, and they differ in how much of the IT environment the provider manages:

| Model | The provider manages | The entity still manages |
|---|---|---|
| **Infrastructure as a service (IaaS)** | Data centers, servers, storage, and networks | Operating systems, databases, applications, user access, and data |
| **Platform as a service (PaaS)** | The infrastructure plus the operating systems and other software that applications run on | The applications it builds or installs, user access, and data |
| **Software as a service (SaaS)** | The infrastructure, the platform, and the application itself | User access, configuration settings, and its own data |

<Picture name="cloud-desk" />

Moving to the cloud shifts some general IT controls to the provider, but never all of them. Even in a SaaS arrangement, where the provider runs and changes the application, the entity decides who gets access and what each user can do, sets up the application's configuration, and remains responsible for the data it enters and the reports it uses. For the controls the provider performs, such as physical security, backups, and changes to the application's code, the auditor usually looks to the provider's SOC 1 report. For the controls the entity keeps, the auditor obtains an understanding at the entity, as with any other application.

**Example:** Ursa Security moves its billing to a SaaS application. The provider patches the servers and releases new versions of the software. Ursa's billing manager approves each new user, assigns roles, and sets the rules that determine when an invoice is generated.

<MultipleChoice id="MCQ-AUD-00340">

Kodiak Corp. runs its general ledger on a software-as-a-service (SaaS) application. The provider hosts the application in its own data centers and develops and releases all changes to the software. Kodiak's auditor plans to use the provider's SOC 1 Type 2 report. Which of the following general IT controls is most likely Kodiak's own responsibility rather than the provider's?

- [o] Approving and removing users' access to the application
  > Even in a SaaS arrangement, the customer decides who may use the application and what each user can do. Kodiak grants, changes, and removes its own users' access.
- Backing up the application's databases and testing recovery
  > The SaaS provider runs the infrastructure and databases, so backup and recovery are among the controls its SOC 1 report would cover.
- Restricting physical access to the servers that run the application
  > The servers sit in the provider's data centers, so physical security is the provider's responsibility.
- Testing changes to the application's code before release
  > The provider develops and releases the changes, so change management over the code is its responsibility, covered by its SOC 1 report.

In a SaaS arrangement, the provider manages the infrastructure, the platform, and the application itself, including physical security, backups, and changes to the code. The customer still manages user access, the application's configuration settings, and its own data. The auditor looks to the provider's SOC 1 report for the provider's controls and obtains its understanding of the controls Kodiak keeps, such as access management, at Kodiak.

</MultipleChoice>

---

## General IT Controls and Application Controls {/* #general-it-controls-and-application-controls */}

IT controls fall into two broad categories. General IT controls are also called **IT general controls (ITGCs)**, the term the blueprint uses; the two names mean the same thing.

| Category | What it does | Scope |
|---|---|---|
| **IT general controls (ITGCs)** | Support the continued proper operation of the IT environment, including the effective functioning of application controls and the integrity of data | Apply across many applications and the infrastructure beneath them |
| **IT application controls (ITACs)** | Controls within a specific application (often automated) that address the completeness, accuracy, validity, and authorization of transactions | Apply to a particular business process or class of transactions |

ITGCs are the foundation for ITACs. An automated control can be trusted only if nobody could have changed the program that runs it or bypassed it through unauthorized access.

<Picture name="marlow" />

**Example:** Polar Inc.'s ERP system performs an automated three-way match of purchase orders, receiving reports, and vendor invoices before releasing payments. If Polar Inc. has no effective control over program changes, a programmer could alter the matching logic without anyone knowing, so the auditor could not rely on the three-way match even though it appears well designed.

The match is not the only thing at stake. Suppose that the same system also refuses vendors that are not on the approved list, stops an invoice number that has been paid before, and prints the report of unpaid invoices. All four rest on the same general IT controls.

```drawing
id: FIG-AUD-00115
# Everything in the system stands on general IT controls
text: Four boxes stand on one wide base. The boxes are what Polar Inc.'s ERP system does: it matches three documents, refuses unknown vendors, stops a second payment, and prints the report of unpaid invoices. The base is general IT controls: who can get in, who can change the programs, and how the system runs.
slide: aud/6.3/base/2
svg h=510 w=1640
<rect x="0" y="0" width="395" height="290" fill="var(--track)" /><picture name="three-folders" x="197" y="146" width="136" height="136" /><text x="197" y="182" text-anchor="middle">Matches three</text><text x="197" y="226" text-anchor="middle">documents</text><text class="ax sm" x="197" y="270" text-anchor="middle">Application control</text>
<rect x="415" y="0" width="395" height="290" fill="var(--track)" /><picture name="closed-door" x="612" y="146" width="136" height="136" /><text x="612" y="182" text-anchor="middle">Refuses unknown</text><text x="612" y="226" text-anchor="middle">vendors</text><text class="ax sm" x="612" y="270" text-anchor="middle">Application control</text>
<rect x="830" y="0" width="395" height="290" fill="var(--track)" /><picture name="refund-check" x="1027" y="146" width="136" height="136" /><text x="1027" y="182" text-anchor="middle">Stops a second</text><text x="1027" y="226" text-anchor="middle">payment</text><text class="ax sm" x="1027" y="270" text-anchor="middle">Application control</text>
<rect x="1245" y="0" width="395" height="290" fill="var(--track)" /><picture name="pay-stubs" x="1442" y="146" width="136" height="136" /><text x="1442" y="182" text-anchor="middle">Lists the unpaid</text><text x="1442" y="226" text-anchor="middle">invoices</text><text class="ax sm" x="1442" y="270" text-anchor="middle">Report</text>
<rect x="0" y="302" width="1640" height="190" fill="var(--tint)" /><text x="820" y="370" text-anchor="middle" font-weight="500">General IT controls</text>
<text x="275" y="448" text-anchor="middle">Who can get in</text><text x="820" y="448" text-anchor="middle">Who can change the programs</text><text x="1365" y="448" text-anchor="middle">How the system runs</text>
[phone]
svg h=880
<rect x="0" y="0" width="402" height="280" fill="var(--track)" /><picture name="three-folders" x="201" y="137" width="130" height="130" /><text x="201" y="174" text-anchor="middle">Matches three</text><text x="201" y="218" text-anchor="middle">documents</text><text class="ax sm" x="201" y="262" text-anchor="middle">Application control</text>
<rect x="418" y="0" width="402" height="280" fill="var(--track)" /><picture name="closed-door" x="619" y="137" width="130" height="130" /><text x="619" y="174" text-anchor="middle">Refuses unknown</text><text x="619" y="218" text-anchor="middle">vendors</text><text class="ax sm" x="619" y="262" text-anchor="middle">Application control</text>
<rect x="0" y="296" width="402" height="280" fill="var(--track)" /><picture name="refund-check" x="201" y="433" width="130" height="130" /><text x="201" y="470" text-anchor="middle">Stops a second</text><text x="201" y="514" text-anchor="middle">payment</text><text class="ax sm" x="201" y="558" text-anchor="middle">Application control</text>
<rect x="418" y="296" width="402" height="280" fill="var(--track)" /><picture name="pay-stubs" x="619" y="433" width="130" height="130" /><text x="619" y="470" text-anchor="middle">Lists the unpaid</text><text x="619" y="514" text-anchor="middle">invoices</text><text class="ax sm" x="619" y="558" text-anchor="middle">Report</text>
<rect x="0" y="592" width="820" height="270" fill="var(--tint)" /><text x="410" y="656" text-anchor="middle" font-weight="500">General IT controls</text><text x="410" y="720" text-anchor="middle">Who can get in</text><text x="410" y="772" text-anchor="middle">Who can change the programs</text><text x="410" y="824" text-anchor="middle">How the system runs</text>
```

<MultipleChoice id="MCQ-AUD-00341">

Kodiak Corp.'s auditor plans to rely on several automated controls in Kodiak's ERP system. Which of the following is a general IT control that the auditor would test to support that reliance?

- [o] Managers review each user's ERP access every quarter
  > Periodic access reviews are part of managing access, one of the three IT processes that general IT controls address. They support every application on the system rather than one class of transactions.
- The ERP rejects any vendor invoice that lacks a valid vendor number
  > A validity check on vendor invoices works inside one application on one class of transactions, so it is an application control.
- The ERP matches each invoice to its purchase order and receiving report
  > The three-way match operates on purchases in a specific application. It is an application control, one of the controls the general IT controls must support.
- The billing system calculates the sales tax on each customer invoice
  > An automated calculation on each invoice is a processing control within one application, not a general IT control.

General IT controls support the continued proper operation of the IT environment, including the effective functioning of application controls and the integrity of data, and they apply across many applications and the infrastructure beneath them. They are organized around managing access, managing program and other changes, and managing IT operations. Application controls work within a specific application on a particular class of transactions, such as edit checks, matches, and automated calculations, and they can be trusted only if the general IT controls behind them are effective.

</MultipleChoice>

---

## General IT Controls {/* #general-it-controls */}

ITGCs are organized around the three IT processes.

### Managing Access {/* #managing-access */}

Access controls restrict who can use systems and data and what they can do. **Logical access** controls protect software and data through user authentication (passwords, multi-factor authentication), role-based permissions, and restrictions on direct access to databases. **Physical access** controls protect the hardware through locked server rooms, badge readers, and cameras.

<Picture name="keys" />

Effective access management rests on a few principles: **least privilege** (users receive only the access their job requires), **segregation of incompatible access** (the same user cannot, for example, both create vendors and approve payments), careful control of **privileged** or administrator access, prompt **removal of access** when employees leave or change jobs, and **periodic reviews** in which managers confirm that each user's access is still appropriate.

<MultipleChoice id="MCQ-AUD-00342">

Polar Inc.'s IT department disables a user's ERP account only when the user's manager submits a request. The auditor finds 14 active accounts belonging to people who left Polar during the year, including two former accounts payable clerks. Which of the following controls would best address this risk?

- Requiring all users to change their ERP passwords every 90 days
  > A former employee who still has an active account can change the password too. Password rotation does not remove access that should not exist.
- [o] Using HR's termination records to trigger prompt removal of ERP access
  > Prompt removal of access when employees leave is a basic access principle. Driving removal from HR's records means it no longer depends on a manager remembering to ask.
- Restricting entry to the server room to IT staff with badge access
  > Badge access is a physical control over the hardware. Former employees can reach the ERP from any device with their credentials, so logical access is the issue.
- Requiring multi-factor authentication for system administrator accounts
  > Stronger authentication for administrators does nothing about ordinary user accounts that should have been disabled.

Access management rests on least privilege, segregation of incompatible access, control over privileged access, prompt removal of access when people leave or change jobs, and periodic access reviews. Polar's weakness is removal, which depends on managers remembering to ask. Driving removal from HR's termination records, backed by periodic reviews of user lists, closes the gap. Meanwhile, the auditor considers whether any former employee's account was used after the employee left.

```drawing
id: FIG-AUD-01646
# The job ends, and the account goes on
text: A timeline. A clerk leaves: HR's record could close it here. Today: Still active. A period: A clerk's account. A period: Nobody asked IT to close it.
timeline 0..12
- 4 w=520 A clerk leaves ;; __HR's record could close it here__
- 12 w=330 Today ;; Still active
- span gray 0..4 A clerk's account
- span green 4..12 Nobody asked IT to close it
```

</MultipleChoice>

#### Privileged Access {/* #privileged-access */}

Some users need more power than others. System administrators can create users and change their permissions, database administrators can change data directly in the database, and an application may have a "superuser" role that can do almost anything. This **privileged access** is necessary to keep systems running, but it is also the most dangerous access an entity grants, because a privileged user can go around application controls entirely: change a vendor's bank account without the approval workflow, edit a posted transaction, give its own account a role it should not have, or, if logging is weak, erase the trail.

<Picture name="glass-log" />

Because privileged access cannot simply be taken away, the controls aim to limit it and watch it. The entity keeps the number of privileged accounts small and assigns each to a named person rather than a shared login. Administrators use those accounts only for administrative work and ordinary accounts for everything else. Elevated access for a specific task is approved and removed afterward. And privileged activity is logged, with the logs protected from the administrators and reviewed by someone independent of them. An administrator's review of his or her own activity is not a control.

**Example:** Two database administrators at Bear Co. can update the ERP tables directly. Every direct change is written to a log that the administrators cannot edit, and each week the controller traces the logged changes to approved change tickets and investigates any that have none.

<MultipleChoice id="MCQ-AUD-00343">

Grizzly Industries' database administrator can change data in the payables tables directly, outside the ERP application and its approval workflow. Management says the access is needed to fix data errors. Which of the following controls would best address the risk that the administrator makes unauthorized changes to vendor payment data?

- Requiring the administrator to sign in with multi-factor authentication
  > Multi-factor authentication confirms who is signing in. It does nothing to limit what an authorized administrator does once signed in.
- Having the administrator review a log of his own changes each week
  > A review of one's own activity is not a control. An administrator who made an improper change would not report it.
- Restricting entry to the server room to IT staff with badges
  > Physical access controls protect the hardware. The administrator changes data logically, from a workstation.
- [o] Logging direct changes and having the controller review the log
  > Privileged access that is needed cannot simply be removed, so it is monitored. A log the administrator cannot edit, reviewed by someone independent such as the controller, reveals unauthorized changes.

Privileged users, such as database administrators, can bypass application controls entirely, for example by changing a vendor's bank account without the approval workflow. Because the access is needed, the controls limit and watch it: few privileged accounts, each assigned to a named person; elevated access approved for specific tasks and then removed; and logs of privileged activity that the administrators cannot alter, reviewed by someone independent of them.

</MultipleChoice>

### Managing Program and Other Changes {/* #managing-program-and-other-changes */}

Change management controls make sure that changes to applications, databases, and infrastructure are authorized, tested, approved, and documented before they reach the live (production) environment. Key elements are formal change requests, testing in a separate environment, approval by both IT and the business owner, separation of the development, testing, and production environments, and a rule that the person who wrote a change is not the person who moves it into production. The same discipline applies to developing or acquiring a new system and to converting data from an old system to a new one.

<Picture name="test-copy" />

**Example:** Grizzly Industries requires every change to its revenue module to go through a written change request, testing in a separate environment, sign-off by the IT manager and the controller, and migration to production by a different IT staff member, with each step recorded in a change log.

Knight Capital, which traded stocks by computer, shows what one unchecked step can cost. In late July 2012, it set out to put new code on eight servers, and one of them was missed. The [SEC found](https://www.sec.gov/files/litigation/admin/2013/34-70694.pdf) that nobody else reviewed the work, and that Knight "had no written procedures that required such a review." On the morning of August 1, the eighth server ran old code. In 45 minutes, 212 customer orders became more than 4 million trades, and Knight lost more than \$460 million. It settled without admitting or denying the findings. That was a trading system, but the same control protects the programs that keep a company's books.

<MultipleChoice id="MCQ-AUD-00344">

Each change to Ursa Security's billing system requires a written request, separate testing, and approval by the IT manager and the controller. The programmer who wrote it then moves it into the live system, which programmers cannot otherwise access. Which feature should concern the auditor most?

- Changes are tested in an environment separate from the live system
  > Testing in a separate environment is one of the key elements of change management, not a weakness.
- [o] The programmer who wrote a change also moves it into production
  > The person who writes a change should not be the one who moves it into production. Otherwise the programmer could move code other than what was tested and approved, and no one would know.
- The controller, a business user, approves changes along with IT
  > Approval by both IT and the business owner is a key element of change management. The controller knows whether a change to billing does what the business needs.
- Programmers have no other access to the live billing system
  > Restricting programmers' access to production supports the separation of development and production. The gap is the migration step they still perform.

Change management controls make sure that changes to applications, databases, and infrastructure are authorized, tested, approved, and documented before they reach production. Key elements are formal change requests, testing in a separate environment, approval by IT and the business owner, separation of the development, testing, and production environments, and a rule that the person who wrote a change is not the person who moves it into production. Ursa's process has every element but the last, so the code that runs in production may not be the code that was tested and approved.

```drawing
id: FIG-AUD-01647
# Between approval and go-live, the code can still change
text: A timeline. Written: By the programmer. Tested: Separately. Approved: By IT and the controller. Moved live: By the programmer. A period: Checked by others. A period: Could still change.
timeline 0..3 pad=150
- 0 w=300 Written ;; By the programmer
- 1 w=300 Tested ;; Separately
- 2 w=440 Approved ;; By IT and the controller
- 3 w=330 Moved live ;; __=yellow By the programmer__
- span green 0..2 Checked by others
- span gray 2..3 Could still change
```

</MultipleChoice>

#### Emergency Changes {/* #emergency-changes */}

<Picture name="nat-changes" />

Sometimes a problem in production cannot wait for the normal process. If the billing system stops generating invoices at midnight, someone has to fix it before morning, without days of testing and sign-offs. Most entities allow such **emergency changes** through a faster path, and that path is a common weak spot: a route that skips the usual controls can become the way changes are routinely made.

A well-controlled emergency process keeps the shortcut temporary and visible. A programmer receives access to production only for the fix, often through a special account that is logged and disabled as soon as the fix is in place. The change is documented when it is made. Then, promptly (often by the next business day), it goes back through the normal controls: it is tested, and the IT manager and the business owner review and approve it after the fact, so that an inappropriate change is caught and reversed. Management also watches how many changes use the emergency path, because a rising count suggests that people are using it to avoid the normal process.

**Example:** On a Saturday night, Panda Records' payment program fails. The on-call programmer receives a temporary production account, fixes the code, and records the change, and the account is disabled when the fix is done. On Monday, the change is tested, and the IT manager and the controller approve it.

```drawing
id: FIG-AUD-00116
# The access closes quickly, and the approval comes after
text: A line from Saturday night to Monday. The payment program fails, the programmer gets a temporary account for production, the fix goes in and is recorded, and the account is disabled, all on Saturday night. On Monday, the change is tested and approved.
slide: aud/6.3/log/3
timeline 0..12 pad=0
- 1.1 w=300 Saturday night ;; The program fails
- 6.4 w=330 The fix goes in ;; It is recorded
- 10.9 w=330 Monday ;; __Tested and approved__
- span green 3.6..6.4 Temporary account
```

<MultipleChoice id="MCQ-AUD-00345">

Ursa Security allows emergency changes to its billing system when a problem must be fixed before the normal change process could be completed. A programmer receives temporary access to the live system, makes the fix, and records it in the change log. Which of the following additional controls is most important for these changes?

- Recording how long each emergency fix took to complete
  > Timing information does not show whether the change was appropriate. The risk is an untested, unapproved change in production.
- Having a second programmer watch over each fix as it is made
  > Another programmer is not the business owner and does not test or approve the change. A colleague's observation leaves no tested, approved record of what went into production.
- [o] Testing and approving each change soon after it is made
  > The emergency path skips testing and approval only temporarily. Sending each change back through those controls promptly catches an inappropriate change and keeps the shortcut from becoming a back door.
- Limiting emergency changes to nights and weekends
  > When a change is made does not matter. What matters is that it is tested and approved after the fact.

Emergency changes skip the normal process so that urgent problems can be fixed, which makes the emergency path a common weak spot. Good controls keep the shortcut temporary and visible: access to production only for the fix, documentation when the change is made, and prompt testing and approval afterward by IT and the business owner. Management also watches the number of emergency changes, since a rising count suggests the normal process is being avoided.

</MultipleChoice>

#### Data Conversion {/* #data-conversion */}

<Picture name="carry-records" />

When an entity replaces a system, it moves its balances and master data (open invoices, customer and vendor files, the fixed asset register) from the old system to the new one. A **data conversion** can introduce errors into thousands of records at once: records dropped, amounts truncated, fields mapped to the wrong place. The entity's controls over conversion therefore focus on proving that what arrived matches what left. Typical controls compare record counts and control totals (the number of open invoices and their total, say) between the old system and the new, investigate every difference, and have the business owner sign off before the new system goes live. Some entities also run both systems side by side for a period, a **parallel run**, and compare their results.

For the auditor, a conversion during the year is a significant change that affects the risk assessment, and it also splits the year in two. The auditor tests controls for the period in which it intends to rely on them, and the old system's controls and the new system's are different controls: evidence about one says nothing about the other. To rely on controls for the whole year, the auditor needs evidence about each system for the months it was used, plus evidence that the balances were converted completely and accurately. Otherwise, it relies on controls only for part of the year and responds substantively for the rest.

**Example:** Polar Inc. moves its receivables to a new ERP system on July 1. Before go-live, the accounting team agrees the 4,812 open invoices and their total of \$9,630,000 (\$9.63 million) in the new system to the old system's closing report, and the controller signs off.

```drawing
id: FIG-AUD-00117
# To rely on controls all year, the auditor needs three things
text: Polar's year, split at July 1. From January to June, evidence about the old system's controls. On July 1, evidence that the 4,812 invoices and their total of $9,630,000 were moved completely. From July to December, evidence about the new system's controls.
timeline 0..12
- span gray 0..6 The old system's controls
- span green 6..12 The new system's controls
- 0 w=300 January 1
- 6 w=560 July 1: the conversion ;; 4,812 invoices, $9,630,000
- 12 w=300 December 31
```

<MultipleChoice id="MCQ-AUD-00346">

Bear Co. will move its fixed asset register to a new ERP system at the start of Year 2. Which of the following controls would best ensure that the register is converted completely and accurately?

- Backing up all of the old system's data before the conversion
  > A backup lets Bear recover if the conversion fails. It does not show that the records that arrived in the new system match those that left the old one.
- [o] Agreeing record counts and cost totals between the two systems
  > Comparing the number of assets and their total cost, and investigating every difference, shows whether records were dropped, duplicated, or changed in conversion.
- Obtaining the software vendor's certification of its conversion tool
  > A certification says the tool can work, not that Bear's data was converted correctly. Mapping errors and dropped records are specific to Bear's data.
- Training the fixed asset accountant on the new system before go-live
  > Training helps people use the new system. It does not check the data moved into it.

A data conversion can introduce errors into many records at once, so the controls focus on proving that what arrived in the new system matches what left the old one. Typical controls agree record counts and control totals between the systems, investigate differences, and have the business owner sign off before go-live. Some entities also run the two systems in parallel for a period and compare the results.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00347">

Grizzly Industries replaced its payroll system on July 1, Year 2, and reconciled the data conversion. The auditor's October test found the new system's automated controls effective, and its general IT controls were effective through year-end. What else does the auditor need in order to rely on payroll controls for the whole year?

- No further evidence, since the new system's controls are effective
  > The new system ran only from July. Evidence about its controls says nothing about the system Grizzly used from January through June.
- A second test of the new system's controls at year-end
  > With effective general IT controls, one test of an automated control supports reliance for the months the new system operated. The gap is in the first half of the year.
- Management's written representation about the old system's controls
  > A representation does not provide evidence that controls operated effectively. The auditor needs tests of the old system's controls.
- [o] Tests of the old system's controls for January through June
  > The auditor tests controls for the period in which it intends to rely on them. Relying for the full year requires evidence about the controls that operated in each part of it.

The auditor tests controls for the particular time, or throughout the period, for which it intends to rely on them. When a system is replaced during the year, the old system's controls and the new system's are different controls, so the auditor needs evidence about each for the months it operated, plus evidence that balances were converted completely and accurately. Without tests of the old system's controls, Grizzly's auditor can rely on controls only for July through December and must respond substantively for the first half of the year.

```drawing
id: FIG-AUD-01648
# One test in October says nothing about the spring
text: A timeline. January 1. July 1: New system. October: Test. Year-end. A period: Old system: no evidence yet. A period: New system: tested.
timeline 0..12 pad=40
- 0 w=300 January 1
- 6 w=300 July 1 ;; New system
- 9.5 w=300 October ;; Test
- 12 w=250 Year-end
- span gray 0..6 Old system: __=yellow no evidence yet__
- span green 6..12 New system: tested
```

</MultipleChoice>

### Managing IT Operations {/* #managing-it-operations */}

<Picture name="night-alert" />

IT operations controls keep systems running as intended day to day: **job scheduling** so that batch processes run on time and in the right order, **monitoring** that alerts staff to failures, **backup and recovery** procedures that are periodically tested, and **incident management** for identifying and resolving problems.

**Example:** Bear Co. runs a nightly job that posts all subledger activity to the general ledger. Operations controls make sure the job runs every night, send an automated alert to IT if it fails, and require IT to confirm that a failed job was rerun completely before the next business day.

<MultipleChoice id="MCQ-AUD-00348">

Panda Industries runs a nightly batch job that posts the day's subledger activity to the general ledger. Last year the job failed on three nights, and no one noticed until the month-end close, when the ledger did not agree with the subledgers. Which of the following controls would best address this risk?

- Restricting the job scheduler to authorized IT operations staff
  > Restricting who can change the schedule is an access control. It does nothing to detect a job that fails while running as scheduled.
- Requiring approval and testing of changes to the posting program
  > Change management keeps the program from being altered without authorization. The failures here occurred in an unchanged program.
- [o] Alerting IT to failed jobs and confirming each complete rerun
  > IT operations controls include monitoring that alerts staff to failures and procedures to make sure a failed job is rerun completely, so the ledger is current before the next business day.
- Backing up the general ledger database to a second site each night
  > Backups let Panda recover lost data. They do not reveal that a posting job never ran.

IT operations controls keep systems running as intended day to day: job scheduling, so batch processes run on time and in order; monitoring that alerts staff to failures; backup and recovery procedures that are periodically tested; and incident management for identifying and resolving problems. An alert on each failed job, with confirmation that it was rerun completely, would have caught Panda's failures the next day instead of at month-end, protecting the completeness of the ledger.

```drawing
id: FIG-AUD-01649
# An alert finds the failure long before the close does
text: A timeline. One night: The job fails. Next morning: Alert, and a rerun. Month-end close: Found at last. A period: With no alert, the ledger is incomplete.
timeline 0..30 pad=40
- 9 ^ w=420 One night ;; The job fails
- 10 w=420 Next morning ;; __Alert, and a rerun__
- 30 w=420 Month-end close ;; Found at last
- span gray 9..30 With no alert, the ledger is incomplete
```

</MultipleChoice>

---

## Application Controls {/* #application-controls */}

**IT application controls (ITACs)** operate at the transaction level within a specific application (such as an ERP or billing module) and are usually grouped by the stage of processing they address.

**Input controls** make sure data entered into the system is complete, accurate, and authorized.

| Control | What it does |
|---|---|
| **Validity check** | Accepts only values on an approved list, such as existing customer numbers or account codes |
| **Limit or range check** | Rejects amounts outside reasonable bounds |
| **Check digit** | Detects transposition errors in identification numbers |
| **Completeness check** | Requires all mandatory fields before a transaction is accepted |
| **Batch totals** | Compare record counts, dollar totals, or hash totals of a batch before and after entry |

The checks complement each other. A validity check accepts any value on the approved list, so it cannot catch a customer number keyed with two digits swapped if the result happens to be another customer's number. A check digit can: it is computed from the other digits and stored as part of each number, and a swap leaves digits that no longer fit the formula.

<Picture name="wrong-bill" />

Batch totals complement each other, too. Suppose that a clerk at Panda Records enters a batch of five invoices and types customer 246 in place of customer 264. The number of invoices still agrees, and so do the dollars. Only the **hash total**, a sum that means nothing in itself, such as the sum of the customer numbers, comes out wrong. U.S. banks use the idea every day: each batch of direct deposits carries an "[Entry Hash](https://achdevguide.nacha.org/ach-file-details)," made by adding up the banks' routing numbers.

```drawing
id: FIG-AUD-00118
# Only the hash total notices the wrong customer
text: The batch as it was typed, five invoices for customers 218, 305, 142, 391, and 246, with amounts of $640, $1,250, $480, $910, and $720. The last customer should be 264. The record count is 5 on paper and 5 typed. The dollar total is $4,000 both times. The hash total, the sum of the customer numbers, is 1,320 on paper and 1,302 as typed.
slide: aud/6.4/three/4
[left 48]
doc What the clerk typed ;; Panda Records, five invoices
- Customer 218 | $640
- Customer 305 | $1,250
- Customer 142 | $480
- Customer 391 | $910
- Customer __=yellow 246__ | $720
[right]
table tight | On paper | Typed
- Record count | 5 | 5
- Dollar total | $4,000 | $4,000
- Hash total | 1,320 | __=yellow 1,302__
```

**Processing controls** make sure transactions are processed completely and accurately once entered, for example through run-to-run totals, sequence checks that flag missing or duplicate document numbers, and automated calculations of amounts such as sales tax or discounts.

**Output controls** make sure results are complete and accurate and reach only authorized people, for example by reconciling output totals to input totals, restricting the distribution of sensitive reports, and having management review exception reports.

<Picture name="exception-list" />

**Example:** Honey Entertainment's billing system accepts an invoice only if it has a valid customer number (validity check), an amount between \$1 and \$1,000,000 (range check), and a due date (completeness check). Rejected invoices go to an exception report that the billing supervisor reviews and clears daily.

<RealExample logos="citigroup" title="A warning that did not stop an $894 million mistake">

A check can also be there and not be enough. On August 11, 2020, Citibank meant to send about \$7.8 million of interest to the lenders of Revlon, the cosmetics company. Its program would pay back the whole loan too, unless three boxes were filled in. The person who entered the payment filled in one, and a second and a third person approved it, all believing that one was enough. The program warned that money would leave the bank, but not how much. About \$894 million of the bank's own money went out by mistake ([federal appeals court, 2022](https://www.govinfo.gov/content/pkg/USCOURTS-ca2-21-00487/pdf/USCOURTS-ca2-21-00487-0.pdf)). An automated limit on the amount does not depend on anyone reading a warning closely.

</RealExample>

<MultipleChoice id="MCQ-AUD-00349">

A clerk at Bear Co. keyed an \$8,400 order for customer account 40271 as account 40217. Account 40217 belongs to another active customer, so the order was billed to the wrong customer's account. Which of the following input controls would most likely have prevented this error?

- [o] Check digit
  > A check digit is computed from the other digits and stored as part of each account number. Swapping two digits produces a number that no longer fits the formula, so the system would have rejected the entry even though 40217 is a real customer.
- Completeness check
  > A completeness check rejects a transaction with a required field left blank. The account number field was filled in, just with the wrong number.
- Limit check
  > A limit or range check rejects amounts outside set bounds. The error was in the account number, and an \$8,400 order is an ordinary amount.
- Validity check
  > A validity check accepts any number on the approved customer list. Account 40217 is on that list, so the transposed number passes.

Transposition errors in identification numbers are what a check digit is designed to catch. A validity check is still useful, because it stops numbers that belong to no customer, but it cannot tell one valid number from another. That is why systems with large customer or vendor files often use both.

```drawing
id: FIG-AUD-01650
# A real customer's number gets past every check but one
text: Questions in order. Is the account number filled in? If no: Completeness check stops it. Is the amount within the limits? If no: Limit check stops it. Does the customer exist? If no: Validity check stops it. Do the digits fit the formula? If no: Check digit stops 40217. At the end: The order is billed.
fork
- Is the account number filled in? | No > Completeness check stops it
- Is the amount within the limits? | No > Limit check stops it
- Does the customer exist? | No > Validity check stops it
- Do the digits fit the formula? | No > __Check digit stops 40217__
- (end) The order is billed
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00350">

Polar Inc.'s payroll clerk enters each week's time cards in a batch. Before entry, a supervisor computes three control totals for the batch, and the system computes the same totals after entry:

| Control total | Before entry | After entry |
|---|---:|---:|
| Number of time cards | 40 | 40 |
| Total hours | 1,620 | 1,620 |
| Sum of employee numbers | 186,402 | 186,429 |

What does the difference most likely indicate?

- A time card was left out of the batch
  > A missing time card would reduce the number of time cards and, almost certainly, the total hours. Both agree.
- A time card was entered twice
  > A duplicate would raise the number of time cards and the total hours. Both agree.
- [o] An employee number was keyed wrong
  > Only the sum of employee numbers, a hash total, differs. The count and the hours agree, so the error is in an employee number, such as 1047 keyed as 1074, a transposition that adds 27.
- The hours on a time card were keyed wrong
  > A keying error in hours would change the total hours, which agree.

Batch totals compare record counts, dollar or quantity totals, and hash totals of a batch before and after entry. A hash total is the sum of a field that has no meaning of its own, such as employee numbers; it exists only to show that the identifying data was entered exactly. Here the count and the hours agree and the hash total is off by 27, so an employee number was keyed wrong. A difference divisible by 9, like 27, often points to transposed digits. Left uncorrected, the error would pay one employee's hours to another employee.

```drawing
id: FIG-AUD-01651
# How two swapped digits can make a difference of 27
text: An example of one employee number. It is 4625 on the time card and was keyed as 4652, so the sum of the employee numbers is 27 too high.
table For example | Employee number
- On the time card | 4625
- As keyed | __=yellow 4652__
- (total) Difference | 27
small Swapping two digits next to each other is always off by a multiple of 9.
```

</MultipleChoice>

---

## Automated and Manual Controls {/* #automated-and-manual-controls */}

| Characteristic | Automated controls | Manual controls |
|---|---|---|
| **Consistency** | Perform the same way every time | Subject to error, fatigue, and inconsistency |
| **Volume** | Handle large volumes efficiently | Become less reliable as volume grows |
| **Judgment** | Cannot handle situations they were not programmed for | Can deal with unusual or complex items |
| **Evidence** | Leave an electronic trail | Often leave a signature or sign-off |
| **Dependence on ITGCs** | Directly depend on effective ITGCs | Often depend on system-generated reports |

Because an automated control performs consistently, an auditor who tests it once can rely on it for the whole period, but only if ITGCs show that the program was not changed and the control was not bypassed. If ITGCs are weak, the auditor cannot simply rely on the automated control and must either test it more extensively or obtain the evidence some other way.

```drawing
id: FIG-AUD-00119
# One test can stand for a year, if the program stays the same
text: A year from January to December. The auditor tests an automated control once, in March, and it works. A band over the whole year shows the general IT controls, which give evidence that nobody changed the program or bypassed the control. Without that band, one test is not enough.
slide: aud/6.4/person/2
timeline 0..12
- 0 w=300 January 1
- 2.6 w=420 March ;; __Tested once__, and it works
- 12 w=300 December 31
- span green 0..12 General IT controls: no change to the program
```

<Picture name="late-list" />

Manual controls depend on IT more often than they seem to. A manual review or reconciliation that relies on a system-generated report (such as a manager reviewing a receivables aging report for unusual balances) is an **IT-dependent manual control**, and the review is only as good as the report behind it. That report is **Information Produced by the Entity (IPE)**. Whenever a control or a substantive procedure uses IPE, the auditor must obtain evidence that the information is complete and accurate, for example by testing the report's logic and parameters and the ITGCs over the application that produces it (see [Reliability of Data and Information](../audit-evidence-and-procedures/reliability-of-data-and-information.md#procedures-to-validate-reliability)). [Controls in Business Processes](./controls-in-business-processes.md) shows how the auditor finds automated and manual controls in the flow of a process, and [Risk and Control Matrices](./risk-and-control-matrices.md) how it records them in a matrix and concludes on their design and implementation.

<MultipleChoice id="MCQ-AUD-00351">

Kodiak Corp. is deciding whether to use an automated or a manual control for several risks. For which of the following would a manual control be better suited than an automated one?

- [o] Evaluating whether a nonroutine contract changes the accounting
  > Automated controls cannot handle situations they were not programmed for. Judging an unusual or complex item calls for a person with the right knowledge.
- Applying the approved price to each of 200,000 sales orders a month
  > Large volumes of routine transactions are where automated controls excel: they perform the same way every time, while manual controls become less reliable as volume grows.
- Rejecting any invoice whose number duplicates one already entered
  > A duplicate check is a simple, programmable rule that an automated control applies consistently to every invoice.
- Recalculating the sales tax on each invoice the billing system creates
  > An automated calculation applies the same formula to every invoice without fatigue or error, which suits a control over routine calculations.

Automated controls perform the same way every time, handle large volumes efficiently, and leave an electronic trail, but they cannot handle situations they were not programmed for, and they depend directly on effective general IT controls. Manual controls are subject to error, fatigue, and inconsistency and become less reliable as volume grows, but a person can deal with unusual or complex items. Routine, high-volume checks suit automation; judgments about nonroutine transactions suit people.

</MultipleChoice>

---

## Spreadsheets and Other End-User Computing {/* #spreadsheets-and-other-end-user-computing */}

**End-user computing** refers to spreadsheets, small databases, scripts, and similar tools that business users build and maintain outside the formal IT environment. They are common in exactly the places auditors care about, such as calculating reserves, allocations, and fair values. Because they usually sit outside IT's change management and access controls, they carry familiar risks: formulas changed without review, files on shared drives that anyone can edit, several versions in circulation, logic that was never tested, and no record of who changed what.

<Picture name="calculator-tape" />

**Example:** Honey Entertainment calculates its allowance for credit losses in a spreadsheet that one accountant maintains, using data exported from the ERP system. No one else reviews the formulas, and the file is not protected. The auditor treats the calculation as higher risk, tests the completeness of the exported data, and recalculates the allowance independently rather than relying on the spreadsheet.

One wrong formula is enough. Suppose that Honey's accountant adds a customer in row 5, but the total still adds up only rows 2 to 4. Someone who reads only the total would not know.

```drawing
id: FIG-AUD-00120
# This total leaves out the last customer
text: Honey Entertainment's spreadsheet for its allowance for credit losses. Four customers have expected losses of $3,000, $1,000, $2,000, and $2,500. The formula in the total adds up only rows 2 to 4, so it shows $6,000 and is $2,500 too low. The right total is $8,500.
slide: aud/6.4/sheet
[left 50]
svg h=560 w=780
<path class="gr" d="M90 60H760M90 132H760M90 204H760M90 276H760M90 348H760M90 420H760M90 492H760M90 60V492M470 60V492M760 60V492" /><text class="ax" x="280" y="40" text-anchor="middle">A</text><text class="ax" x="615" y="40" text-anchor="middle">B</text><text class="ax" x="50" y="109" text-anchor="middle">1</text><text class="ax" x="50" y="181" text-anchor="middle">2</text><text class="ax" x="50" y="253" text-anchor="middle">3</text><text class="ax" x="50" y="325" text-anchor="middle">4</text><text class="ax" x="50" y="397" text-anchor="middle">5</text><text class="ax" x="50" y="469" text-anchor="middle">6</text>
<text x="114" y="109" font-weight="500">Customer</text><text x="738" y="109" text-anchor="end" font-weight="500">Loss</text>
<text x="114" y="181">Customer 1</text><text x="738" y="181" text-anchor="end">$3,000</text><text x="114" y="253">Customer 2</text><text x="738" y="253" text-anchor="end">1,000</text><text x="114" y="325">Customer 3</text><text x="738" y="325" text-anchor="end">2,000</text><text x="114" y="397">Customer 4</text><text x="738" y="397" text-anchor="end">2,500</text>
<text x="114" y="469" font-weight="500">Total</text><text x="738" y="469" text-anchor="end" font-weight="500">$6,000</text><text class="ax" x="90" y="548">B6: =SUM(B2:B4)</text>
[right]
list plain
- The formula stops at row 4
- Row 5 is __=yellow left out__
- The total should be $8,500 ;; It is $2,500 too low
```

A right formula does not help if the wrong file is used. Say that an accountant at Kodiak Bakeries adds a store that may not pay its \$25,000, which brings the allowance to \$85,000, and saves the file on her own computer. The copy on the shared drive still shows \$60,000, and that is the amount that goes into the ledger.

The controls that help put the file under the discipline that IT applies to its own systems:

- **One copy,** in a folder that only a few people can open.
- **Locked formulas,** and an independent review of any change to them.
- **Data agreed to its source,** such as the customer list in the main system, so that nothing is left out.

Saving a copy each month keeps the mistake along with everything else, and a preparer who rechecks the same work tends to miss the same error.

<MultipleChoice id="MCQ-AUD-00352">

Bear Co. calculates its warranty reserve in a spreadsheet that a staff accountant maintains on a shared drive, using claims data exported from the ERP. Which of the following controls would best address the risks that the spreadsheet creates?

- Saving a copy of the spreadsheet at each month-end in a separate folder
  > Keeping copies preserves past versions, but it neither prevents nor detects unauthorized or mistaken formula changes.
- Having the staff accountant recheck the formulas each quarter
  > A preparer reviewing his or her own work is not an independent check, and errors in logic the preparer built are the hardest for that person to see.
- Giving every accountant edit access so errors can be fixed quickly
  > Broad edit access increases the risk of unauthorized or untracked changes, one of the main risks of end-user computing.
- [o] Locking formulas and having a second person review any change to them
  > Protecting the formulas and requiring an independent review of changes brings the spreadsheet under the kind of access and change controls that IT applies to its systems.

Spreadsheets and other end-user tools usually sit outside IT's access and change management controls, so formulas can be changed without review, anyone with access can edit them, and no one tracks who changed what. Effective controls apply the same discipline: restricted access, protected formulas, independent review of changes, and checks that the data imported from the ERP is complete. Without such controls, the auditor recalculates the reserve or tests the spreadsheet's logic and inputs itself.

</MultipleChoice>

---

## Artificial Intelligence and Other Emerging Technologies {/* #artificial-intelligence-and-other-emerging-technologies */}

The blueprint lists an entity's **adoption and use of technologies, including artificial intelligence**, among the factors that affect the risk of material misstatement. An entity might use AI to code vendor invoices to accounts, match customer payments to open invoices, flag unusual transactions, or help develop estimates. For the auditor, an AI tool is another IT application, and the same questions apply: What does it do in the financial reporting process? What could go wrong? Which controls address it?

The risks have some distinctive features. Outputs depend on the **quality and completeness of the data** the tool uses. A model can be **changed or retrained** without the formal change management that applies to ordinary programs. Some outputs are **hard to explain**, and some are simply **wrong** while looking authoritative. And a model can carry **bias** from the data it learned from. The controls follow the general IT control pattern (restricted access to models and data, change management over models, and monitoring of performance), plus management review of the tool's outputs before they are recorded. When the auditor uses information generated by such a tool as evidence, the auditor evaluates its reliability, as discussed in [Reliability of Data and Information](/textbooks/aud/audit-evidence-and-procedures/reliability-of-data-and-information).

**Example:** At Kodiak Bakeries, an AI tool picks an account for each vendor bill. In June, 2 of every 100 bills went to the wrong account. In July, someone taught it with half a year of new bills and switched on the new version without testing it, and the rate rose to 9 of every 100. Five ovens that cost \$6,000 each were charged to supplies expense, so expense was \$30,000 too high and equipment \$30,000 too low. Teaching the tool something new is a program change like any other: test the new version on past bills whose right accounts are known, have someone else approve it, and only then put it to use. After that, a monthly count of its mistakes would show a jump from 2 to 9. Encrypting the bills or backing up the model protects them, but does not make the answers right.

<MultipleChoice id="MCQ-AUD-00353">

Panda Industries uses an AI tool to code vendor invoices to general ledger accounts. Each month its data science team retrains the model on recent invoices and puts the new version into use the same day, outside the IT change management process. Which of the following controls would best address the risk that a retrained model starts miscoding invoices?

- Encrypting the invoice data that the model reads and stores
  > Encryption protects the confidentiality of data. It does nothing to show that a new version of the model codes invoices correctly.
- Backing up the model and its training data to a second site nightly
  > Backups let Panda recover a lost model, an IT operations control. They do not stop an inaccurate model from being put into use.
- [o] Testing and approving each new model version before it is used
  > A retrained model is a change to the program. Testing and approving it before it goes into use applies change management to the model, the control the retraining now skips.
- Giving the data scientists direct access to the production system
  > Direct access to production for the people who build the changes is the opposite of a control: it removes the separation between development and production.

An AI tool is another IT application, and one of its distinctive risks is a model that can be changed or retrained without the formal change management that applies to other programs. The general IT control pattern still applies: restricted access to models and data, change management over models (testing and approval before use), and monitoring of performance, together with management review of the tool's outputs. A model that miscodes invoices would misstate the classification of expenses and assets.

</MultipleChoice>

---

## Cybersecurity {/* #cybersecurity */}

<Picture name="locked-files" />

Cyber incidents such as data breaches, ransomware, and unauthorized access can affect the financial statements directly. Financial data can be lost or corrupted, unauthorized transactions can be processed, operations can be disrupted (affecting the completeness of recorded transactions), and the entity may face losses, contingent liabilities, and disclosure obligations. The auditor considers whether the entity has assessed its cybersecurity risks, how its access and network controls protect financial systems, whether any significant incidents occurred during the period, and how they were reflected in the financial statements.

**Example:** Panda Records suffers a ransomware attack in November that locks its billing system for two weeks. The auditor asks how transactions were recorded during the outage and how the data was restored, tests the completeness of billings for that period, and evaluates whether the company has properly accounted for and disclosed the costs, any customer claims, and any insurance recoveries.

A real attack shows how large the effect can be. In August 2023, Clorox found that someone had gotten into its computer systems. It took some of them offline and processed orders by hand, more slowly, and it ran short of products in stores. In its [quarterly report for September 30, 2023](https://www.sec.gov/Archives/edgar/data/21076/000002107623000048/clx-20230930.htm), it said that net sales fell 20%, mainly because of the attack, and that the attack had cost it about \$24 million in that quarter.

When sales are kept on paper for a while, the first worry is that some of the paper never gets typed in. So the auditor starts with the paper and traces it **to** the system. Suppose that ransomware locks Kodiak Bakeries' sales system for four weeks in September. Its drivers write 900 delivery slips, and after the system is back, it holds 862 bills for those weeks. Tracing the slips to the bills finds the 38 that are missing. Going the other way, from the 862 bills to the slips, would find a slip for every bill and suggest that nothing was wrong.

<MultipleChoice id="MCQ-AUD-00354">

In November, a ransomware attack locks Bear Co.'s billing system for two weeks. Staff keep shipping goods and record sales on paper for later entry. The system is restored in early December, before Bear's December 31 year-end. Which assertion about revenue is most directly at risk?

- Classification
  > Sales entered from the paper forms still post to the revenue accounts. Nothing about the outage makes misclassification the main risk.
- [o] Completeness
  > When transactions are recorded by hand during an outage and entered later, some can be lost or never entered, so recorded revenue may be incomplete. The auditor tests the completeness of billings for the outage period.
- Cutoff
  > The outage and the recovery both fall well within the year, so sales entered late are still recorded in the right year.
- Occurrence
  > The attack did not create fictitious sales. The risk is that real sales recorded on paper never reach the system.

Cyber incidents can affect the financial statements directly: data can be lost or corrupted, unauthorized transactions can be processed, and operations can be disrupted, which affects the completeness of recorded transactions. After an outage like Bear's, the auditor asks how transactions were recorded while the system was down and how the data was restored, tests the completeness of billings for that period, for example by matching shipping records with invoices, and evaluates the accounting for and disclosure of the incident's costs, any customer claims, and any insurance recoveries.

```drawing
id: FIG-AUD-01652
# For two weeks, sales existed only on paper
text: A timeline. November: The attack. Early December: Restored. December 31. A period: Shipped, on paper. A period: Was every sale entered?
timeline 0..8 pad=40
- 2 w=360 November ;; The attack
- 4.4 w=420 Early December ;; Restored
- 8 w=300 December 31
- span gray 2..4.4 Shipped, on paper
- span green 4.4..8 __Was every sale entered?__
```

</MultipleChoice>

---

## How IT Controls Affect the Audit {/* #how-it-controls-affect-the-audit */}

| IT control environment | Effect on the audit |
|---|---|
| **Effective ITGCs and application controls** | The auditor may test and rely on automated controls, assess control risk below the maximum, and reduce substantive testing |
| **Ineffective ITGCs** | The auditor cannot simply rely on automated controls or system reports in the affected applications; more substantive testing, or testing of the data itself, is needed |
| **Heavy reliance on spreadsheets** | The auditor evaluates controls over key spreadsheets or reperforms the calculations |
| **Recent cyber incident** | The auditor considers whether data integrity was compromised and expands procedures |

When IT controls are effective, the auditor can use a **combined approach**: tests of controls plus reduced substantive procedures. When they are not, the auditor generally moves toward a **substantive approach**. There is one important limit to that fallback. When an entity processes large volumes of transactions electronically with little or no paper trail, substantive procedures alone may not provide sufficient appropriate evidence, and the auditor must test the controls over that processing.

```drawing
id: FIG-AUD-00121
# Weak IT controls do not always leave a way around
text: Two questions in order. Are the general IT controls effective? If yes, use a combined approach: test controls and reduce substantive work. If no, are substantive procedures enough on their own? If yes, use a substantive approach. If no, as when there is little or no paper trail, the auditor must test the controls over the processing.
slide: aud/6.3/audit/3
fork
- Are general IT // controls effective? | Yes > Combined approach
- Are substantive procedures // enough on their own? | Yes > Substantive approach
- (end) Must test the controls
```

:::tip[Exam Tip]

A weakness in an ITGC is **pervasive** within the applications it covers. If program change controls over the ERP system are ineffective, every automated control and every system-generated report in that system is in question, not just one control.

:::

<RealExample logos="costco" title="Weak IT controls, and an adverse opinion">

Costco's annual report for fiscal 2018 shows how far such a weakness reaches. In October 2018, the company [told investors](https://s201.q4cdn.com/287523651/files/doc_news/2018/10/costco-wholesale-corporation-reports-fourth-quarter-and-10.pdf) that some of its IT general controls had not worked, "in the areas of user access and program change-management," and that no misstatements had been identified. Its auditor gave the financial statements a clean opinion, but its opinion on internal control was [adverse](https://www.sec.gov/Archives/edgar/data/0000909832/000090983218000013/cost10k9218.htm). The controls in the business processes that depended on those systems, automated and manual alike, were ineffective, too.

</RealExample>

<MultipleChoice id="MCQ-AUD-00355">

Programmers at Polar Inc. can move their own ERP changes into production without testing, approval, or review of the change log. Access and IT operations controls are effective. The auditor had planned to test the three-way match and duplicate invoice check once each. What is the most likely effect on the audit?

- Each automated control can still be tested once, because the access and operations controls are effective
  > A single test of an automated control covers the whole period only if program change controls show that its logic stayed the same. Effective access and operations controls do not fill that gap.
- Only programs that were changed during the year are affected, so extra work is limited to those changes
  > With no review of the change log, the auditor cannot even rely on the log to show which programs changed. A program change weakness is pervasive within the application.
- The auditor must modify the opinion, because the deficiency limits the scope of the audit
  > A control deficiency is not a scope limitation. The auditor can still obtain sufficient evidence by testing more extensively or substantively, so the opinion is not modified for this reason.
- [o] Neither automated control can be relied on from a single test, so more substantive work is likely
  > Without effective program change controls, no one can be sure the matching logic and the edit check worked the same way all year, so one test no longer covers the period.

Automated controls perform consistently only if their programs cannot be changed without authorization. A weakness in program change controls therefore undermines every automated control and system-generated report in the affected application, not just one. The auditor either obtains other evidence that the controls operated throughout the period or, more often, moves toward a substantive approach, and evaluates the weakness as a control deficiency.

</MultipleChoice>

### When a General IT Control Does Not Work {/* #when-a-general-it-control-does-not-work */}

A general IT control that fails does not put a wrong number in the financial statements by itself. What it takes away is the reason to trust everything that stands on it. The auditor then works out what the weakness touches, whether it did any harm, what other evidence there is, and how serious it is.

<RealExample logos="foot-locker" title="Weak IT controls at a chain of shoe stores">

<Picture name="shoe-store" />

In 2021, Foot Locker bought WSS, a chain of shoe stores. In its [annual report for fiscal 2022](https://www.sec.gov/Archives/edgar/data/850209/000143774923009723/formars.pdf), Foot Locker said that general IT controls at WSS did not work in two areas: who can get into the systems, and how the programs are changed. The weakness did not stay in the IT department. "As a result, process level automated controls and manual controls that are dependent on the completeness and accuracy of information derived from the affected information systems were also ineffective." Foot Locker reported a material weakness, and its auditor, KPMG, concluded that internal control over financial reporting was not effective as of January 28, 2023. Even so, KPMG gave the financial statements a clean opinion, and the company said that the deficiencies "did not result in any errors."

</RealExample>

<MultipleChoice id="MCQ-AUD-01969">

Programmers at Grizzly Industries could change the live billing system all year without anyone's approval. The auditor has not yet done any further work on billing. Which of the following conclusions is best supported at this point?

- Recorded revenue contains a material misstatement
  > The weakness shows how an error could get in, not that one did. No invoice has been found to be wrong.
- Every automated control in billing stopped working
  > Each control may have worked all year. What is missing is the evidence that its program stayed the same, which is a doubt and not a finding.
- The auditor's report must include a modified opinion
  > A control deficiency does not modify the opinion on the financial statements by itself. Other evidence may still show whether revenue is right.
- [o] Billing reports need other evidence behind them
  > A report comes from a program, and the programs could have been changed unseen. The auditor needs another reason to trust what the system produces.

General IT controls are the reason to trust the automated controls and reports that run on a system. When one fails, nothing has been proved wrong, but the auditor can no longer assume that the programs worked the same way all year. The auditor then works out what depends on the weak control, whether the risk actually occurred, what other evidence there is, and how serious the deficiency is. That work may show that revenue is right, that it is misstated, or that the evidence is not enough, and only then is the opinion in question.

</MultipleChoice>

#### What the Weakness Touches {/* #what-the-weakness-touches */}

Start with the application. The weakness reaches every automated control and every report in the applications that the general IT control covers, and every manual control that uses one of those reports. It does not reach another application whose own general IT controls work.

<Picture name="beach-hotel" />

**Example:** Cave Bear Hotels, a nonissuer, runs eight small hotels, where every room costs \$120 a night. Its auditor planned to test each automated control in the booking system once and rely on it for the whole year. Then the auditor finds that Nat, the programmer, can put a change into the live booking system without anybody's approval. Payroll runs on a different system, where every change is approved.

| Control or report | Does it stand on the weak control? |
|---|---|
| The booking system works out each guest's bill | Yes. One test no longer covers the year |
| The booking system stops a discount over 15% unless a manager enters a code | Yes. One test no longer covers the year |
| The booking system prints the list of unpaid bills | Yes. The list itself has to be tested |
| The credit manager uses that list to chase old bills | Yes, through the list, although a person performs the control |
| The payroll system works out overtime | No. It is a separate system, and its changes are controlled |

```drawing
id: FIG-AUD-00122
# The booking system is in doubt, and payroll is not
text: Two systems at Cave Bear Hotels, each with what stands on it. On the booking system, where nobody approves changes, stand the guests' bills, the discount limit, and the list of unpaid bills, so all three are in doubt. On the payroll system, where every change is approved, stands the workers' overtime, which is not affected.
slide: aud/6.5/reach
svg h=516
<rect x="0" y="0" width="310" height="300" fill="var(--track)" /><picture name="guest-check" x="155" y="166" width="150" height="150" /><text x="155" y="218" text-anchor="middle">Guests'</text><text x="155" y="266" text-anchor="middle">bills</text>
<rect x="330" y="0" width="310" height="300" fill="var(--track)" /><picture name="price-tag" x="485" y="166" width="150" height="150" /><text x="485" y="218" text-anchor="middle">Discount</text><text x="485" y="266" text-anchor="middle">limit</text>
<rect x="660" y="0" width="310" height="300" fill="var(--track)" /><picture name="bills" x="815" y="166" width="150" height="150" /><text x="815" y="218" text-anchor="middle">List of</text><text x="815" y="266" text-anchor="middle">unpaid bills</text>
<rect x="0" y="316" width="970" height="200" fill="var(--track)" /><text x="485" y="400" text-anchor="middle" font-weight="500">The booking system</text><text x="485" y="466" text-anchor="middle">Nobody approves changes</text>
<rect x="1150" y="0" width="530" height="300" fill="#ecffef" /><picture name="overtime" x="1415" y="166" width="150" height="150" /><text x="1415" y="218" text-anchor="middle">Workers'</text><text x="1415" y="266" text-anchor="middle">overtime</text>
<rect x="1150" y="316" width="530" height="200" fill="#ecffef" /><text x="1415" y="400" text-anchor="middle" font-weight="500">The payroll system</text><text x="1415" y="466" text-anchor="middle">Every change is approved</text>
[phone]
svg w=760 h=894
<rect x="0" y="0" width="244" height="240" fill="var(--track)" /><picture name="guest-check" x="122" y="125" width="110" height="110" /><text x="122" y="168" text-anchor="middle">Guests'</text><text x="122" y="212" text-anchor="middle">bills</text>
<rect x="258" y="0" width="244" height="240" fill="var(--track)" /><picture name="price-tag" x="380" y="125" width="110" height="110" /><text x="380" y="168" text-anchor="middle">Discount</text><text x="380" y="212" text-anchor="middle">limit</text>
<rect x="516" y="0" width="244" height="240" fill="var(--track)" /><picture name="bills" x="638" y="125" width="110" height="110" /><text x="638" y="168" text-anchor="middle">Unpaid</text><text x="638" y="212" text-anchor="middle">bills</text>
<rect x="0" y="254" width="760" height="160" fill="var(--track)" /><text x="380" y="322" text-anchor="middle" font-weight="500">The booking system</text><text x="380" y="376" text-anchor="middle">Nobody approves changes</text>
<rect x="0" y="494" width="760" height="226" fill="#ecffef" /><picture name="overtime" x="380" y="625" width="110" height="110" /><text x="380" y="680" text-anchor="middle">Workers' overtime</text>
<rect x="0" y="734" width="760" height="160" fill="#ecffef" /><text x="380" y="802" text-anchor="middle" font-weight="500">The payroll system</text><text x="380" y="856" text-anchor="middle">Every change is approved</text>
```

<MultipleChoice id="MCQ-AUD-01970">

At Panda Records, general IT controls over the royalty system are ineffective, and those over the separate payroll system are effective. Which of the following controls does the weakness most directly put in doubt?

- The payroll system's automated limit on overtime hours
  > The limit runs on the payroll system, whose own general IT controls work. A weakness does not reach another application that is controlled separately.
- [o] A manager's review of a report from the royalty system
  > A person performs the review, but it is only as good as the report, and the report comes from the affected system.
- A storekeeper's monthly count of the goods in the warehouse
  > The storekeeper counts what is on the shelves. The control uses nothing that the royalty system produces.
- The payroll manager's review of the payroll register
  > This review depends on a system report too, but the report comes from the payroll system, whose general IT controls are effective.

A weakness in a general IT control reaches every automated control and every report in the applications that it covers, and every manual control that uses one of those reports. So the test is not whether a person or a program performs the control, but where the control gets its facts. The weakness stops at the edge of the application: controls in another system, with its own effective general IT controls, are not affected, and neither is a control that uses no information from the affected system.

```drawing
id: FIG-AUD-01653
# Ask where a control gets its facts, not who performs it
text: A table. Overtime limit, Performed by: A program; Facts come from: Payroll system. Payroll register review, Performed by: A person; Facts come from: Payroll system. Count of goods, Performed by: A person; Facts come from: The shelves. Review of a royalty report, Performed by: A person; Facts come from: Royalty system.
table Control | Performed by | Facts come from
- Overtime limit | A program | Payroll system
- Payroll register review | A person | Payroll system
- Count of goods | A person | The shelves
- Review of a royalty report | A person | __=yellow Royalty system__
[phone]
table Control | Facts come from
- Overtime limit | Payroll system
- Payroll register review | Payroll system
- Count of goods | The shelves
- Review of a royalty report | __=yellow Royalty system__
```

</MultipleChoice>

#### Finding Out Whether It Did Harm {/* #finding-out-whether-it-did-harm */}

Guidance under AICPA auditing standards (GAAS) on a deficient general IT control starts with a question: did the risk actually **occur**? If users had access that they should not have had, for example, the auditor may inspect the system's logs to see whether they used it. That works only if those users could not get into the logs or change them.

**Example (continued):** The company that hosts the booking system keeps a log of every change to it, and Nat cannot edit the log. It shows 14 changes in the year. Twelve match a signed request, and two match nothing. In April, one of those two changed a color on the booking page, which cannot affect a bill. On July 1, the other one changed the way the system works out a bill.

<Picture name="late-checkout" />

An automated control works the same way until its program changes, so the year now holds two versions of this one, and the auditor tests each. Cave Bear's rule is that a guest who leaves after 6 p.m. pays for one more night.

- **January through June:** In May, a guest who slept three nights and left at 1 p.m. was billed 3 × \$120 = \$360, which is right. The log shows that no change touched the calculation in those months, so **one test covers them**.
- **July through December:** In August, a guest who also slept three nights and left at 1 p.m. was billed 4 × \$120 = \$480. Nat's change charges the extra night from noon on. **The control has not worked since July 1.**

```drawing
id: FIG-AUD-00123
# One change divides the year in two
text: A timeline of the year under audit at Cave Bear Hotels. Nat's change to the calculation of the bills, on July 1, divides it. From January through June, no change touched the calculation, so one test is enough. From July through December, the control did not work.
slide: aud/6.5/halves/4
timeline 0..12 pad=0
- year gray 0..12 The year under audit
- 6 w=420 July 1 ;; Nat changes the calculation
- span green 0..6 One test is enough
- span gray 6..12 The control did not work
```

If Nat could edit the log, it would prove nothing. The auditor could not say which programs changed, or when, and could not divide the year this way.

<MultipleChoice id="MCQ-AUD-01971">

Programmers at Kodiak Corp. can change the live inventory system without approval. The auditor wants to use the system's change log to learn which programs changed during the year. Which of the following matters most to whether the log can serve that purpose?

- [o] Whether the programmers could edit the log
  > The log is evidence about the programmers only if they could not alter it. If they could, a missing entry might be a deleted one.
- Whether the log shows only a few changes
  > A short log may mean that little changed, or that entries were removed. The number means something only once the log itself can be trusted.
- Whether the programmers say that it is complete
  > This asks the people whose changes are in question. Inquiry alone does not show that every change is in the log.
- Whether it records how long each change took
  > The time spent on a change does not show which programs changed or whether any entry is missing.

After finding that a general IT control does not work, the auditor asks whether the risk actually occurred. A log of changes, or of who used which access, can answer that, and it may show that no change touched a program that matters. But it can answer only if the people whose actions it records could not get into it or change it. Otherwise the auditor cannot say which programs changed, or when, and has to look for other evidence.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01972">

Bear Co.'s controls over changes to its sales system are weak. A log that nobody at Bear can edit shows that the commission calculation was changed once, on May 1. The auditor tested the calculation in March, and it worked. For which period does this test support reliance on the calculation?

- No part of the year
  > Weak change controls take away the assumption that the program stayed the same. The protected log supplies that evidence for the months before May 1.
- March only
  > An automated calculation gives the same result until its program changes. No change was made before May 1, so the test covers more than its own month.
- [o] January through April
  > The log shows that the program tested in March ran unchanged from January 1 until the change on May 1.
- January through December
  > From May 1 on, a different version did the work. The March test says nothing about it, so the auditor tests that version too.

An automated control works the same way until its program changes, so each version of the program is a control of its own. A reliable log shows when one version ended and the next began. Here, the version tested in March ran from January through April, and one test supports reliance for those months. The version in use from May 1 needs a test of its own. If it does not work, the auditor turns to other evidence for May through December.

```drawing
id: FIG-AUD-01654
# Each version of the program needs a test of its own
text: A timeline. January 1. March: Tested. May 1: The calculation changes. December 31. A period: Old version: reliance. A period: New version: no test yet.
timeline 0..12 pad=40
- 0 w=300 January 1
- 2.5 w=300 March ;; __Tested__
- 4 ^ w=420 May 1 ;; The calculation changes
- 12 w=300 December 31
- span green 0..4 Old version: reliance
- span gray 4..12 New version: no test yet
```

</MultipleChoice>

#### Looking for Another Control {/* #looking-for-another-control */}

<Picture name="bank" />

The same guidance then asks whether another control covers the same risk. It may be an **alternate or redundant** general IT control: an IT manager who compares the log with the approved requests every month would notice a change that nobody asked for. (Cave Bear has nobody who does this.) It may also be a control outside IT, when the information can be reconciled to an **external source**, such as a bank statement, or to a separate system that the weakness does not touch. The auditor evaluates such a control's design, determines that it has been implemented, and tests whether it worked, as for any control it relies on.

Two questions sort the useful controls from the ones that only sound useful: where does the control get its facts, and which risk does it cover?

| Another control at Cave Bear Hotels | Where its facts come from | Does it help? |
|---|---|---|
| Each hotel's manager reads a daily list of large discounts | The booking system | No. The list stands on the same weak control |
| The head office matches each day's card payments to the card company's statement | The card company | Yes, for whether the money came in. No, for whether the bill was right |

The second control would not have caught Nat's change. The guest in August was billed \$480 and paid \$480, so the two agree, and the right bill was \$360.

<MultipleChoice id="MCQ-AUD-01973">

Many users at Polar Inc. can change selling prices in the billing system, and nobody reviews the changes. Which of the following controls, if tested and found effective, would best address the risk that customers were billed at the wrong prices?

- The sales manager reads the system's daily report of unusual prices
  > The report takes its facts from the same billing system, so it stands on the weak control. It may also miss a wrong price that looks ordinary.
- The treasurer matches customers' payments with the bank statement
  > The bank is an outside source, but this control covers whether the money came in. A customer who pays an overpriced invoice in full leaves no difference.
- [o] A sales clerk compares billed prices with customers' contracts
  > The contracts come from outside the billing system, and the comparison covers the right risk, which is the price on the invoice.
- The billing system recomputes each invoice from its price file
  > The recomputation uses the prices that the users could change, so a wrong price passes. It also runs on the affected system.

When a general IT control does not work, another control can take its place only if it passes two tests. Its facts must come from somewhere that the weakness does not reach, such as an outside party, a signed document, or a separate system. And it must cover the same risk: here, the price, not the arithmetic or the collection. The auditor then evaluates its design, determines that it has been implemented, and tests whether it worked before relying on it.

```drawing
id: FIG-AUD-01655
# A control can take over only if it passes both tests
text: Questions in order. Does it check the price itself? If no: Matching payments to the bank. Do its facts come from outside billing? If no: The system's own report. At the end: Comparing prices with contracts.
fork
- Does it check the price itself? | No > Matching payments to the bank
- Do its facts come from outside billing? | No > The system's own report
- (end) Comparing prices with contracts
```

</MultipleChoice>

#### Testing the Numbers and the Reports {/* #testing-the-numbers-and-the-reports */}

Where no control can be relied on, the evidence has to come from substantive procedures. Control risk for the assertion goes up, to the maximum when nothing supports a lower assessment, and the auditor tests more. PCAOB standards say the same for an issuer: test other controls over the same assertion, or revise the assessment of control risk and modify the substantive procedures.

<Picture name="door-lock" />

**Example (continued):** The auditor needs facts that did not come from the booking system. The door locks in the hotels record when each guest leaves, and they run on a system of their own. So the auditor recomputes every bill since July 1 with the times from the locks.

- **The bills:** 400 guests left between noon and 6 p.m., and each was billed for one night too many. Revenue is overstated by 400 × \$120 = **\$48,000**, and the auditor asks Cave Bear to correct it.
- **The list of unpaid bills:** At year-end it adds up to \$310,000. The auditor checks the addition and agrees the total to the general ledger. Then it goes in both directions: from bills on the list to the guests' files, to see that each one is real and right, and from unpaid bills in the files to the list, to see that **none is missing**.

This way out is not always open. If the facts exist only inside the system, with no paper and no second source, more substantive testing may not provide sufficient evidence. The auditor then needs a control that works, and if there is none, it considers what that means for its opinion.

<MultipleChoice id="MCQ-AUD-01974">

Ursa Security's auditor cannot rely on controls over the system that lists unpaid customer invoices. The list adds up and agrees with the general ledger. Which of the following procedures would best test whether any unpaid invoices are missing from the list?

- [o] Tracing unpaid invoices in customers' files to the list
  > Starting from the files, outside the list, is the only way to find an invoice that the list leaves out.
- Vouching invoices on the list to customers' files
  > This direction shows that each listed invoice is real and right. An invoice that is not on the list cannot be selected from it.
- Confirming the balances of the customers shown on the list
  > This tests whether the listed balances exist and are right. A customer who was left out receives no confirmation request.
- Adding up the list again and comparing the totals
  > The arithmetic is already known to be right. A list can add up correctly and still leave invoices out.

When no control over a report can be relied on, the auditor tests the report itself. Adding it up and agreeing the total to the general ledger is a start, but the ledger may take its figures from the same system, so both could leave out the same invoice. Then the direction of the test matters. From the list to the files tests that each item is real and accurate, and from the files to the list tests completeness.

```drawing
id: FIG-AUD-01656
# Only the files can show what the list leaves out
text: The list of unpaid invoices on the left and the customers' files on the right. Going from the list to the files asks whether each invoice is real. Going from the files to the list asks whether any is missing, which is what the auditor wants to know.
svg h=470
<picture name="plan" x="170" y="380" width="230" height="230" />
<text x="170" y="444" text-anchor="middle" font-weight="500">The list</text>
<picture name="filing-cabinet" x="1400" y="380" width="250" height="250" />
<text x="1400" y="444" text-anchor="middle" font-weight="500">Customers' files</text>
<arrow x="350" y="40" width="850" class="gray" text="Is each invoice real?" />
<text x="374" y="186">Finds what should not be listed</text>
<arrow x="350" y="250" width="850" class="green" way="back" text="Is each invoice listed?" />
<text x="400" y="396">Finds what is missing</text>
[phone]
svg h=690 w=760
<picture name="plan" x="140" y="220" width="210" height="210" />
<text x="140" y="280" text-anchor="middle" font-weight="500">The list</text>
<picture name="filing-cabinet" x="600" y="220" width="210" height="210" />
<text x="600" y="280" text-anchor="middle" font-weight="500">Customers' files</text>
<arrow x="20" y="330" width="720" class="gray" text="Is each invoice real?" />
<text x="44" y="472">Finds what should not be listed</text>
<arrow x="20" y="520" width="720" class="green" way="back" text="Is each invoice listed?" />
<text x="70" y="662">Finds what is missing</text>
```

</MultipleChoice>

#### Judging How Serious It Is {/* #judging-how-serious-it-is */}

<Picture name="cracked-base" />

An IT control often would not prevent or detect a misstatement by itself, so its severity is judged through what depends on it. The PCAOB's staff [describes the chain](https://pcaobus.org/Standards/QandA/10-24-2013_SAPA_11.pdf): find the important controls that the deficient IT control weakens, and then ask how likely and how large the misstatements are that could result. As with [any deficiency](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md#evaluating-severity), the question is what **could** happen, not what did.

**Example (continued):** Materiality for Cave Bear is \$200,000, and the error was \$48,000. That does not make the weakness small. The program works out every bill behind \$9 million of room revenue, one person could change it unseen, and no other control checks what a bill should be. A material misstatement is reasonably possible, so this is a **material weakness**.

```drawing
id: FIG-AUD-00124
# From a weak IT control to the financial statements
text: The chain that decides how serious the weakness is. Nobody approves changes to the booking system, so any guest's bill could be wrong, and the bills add up to $9 million of room revenue. A material misstatement is reasonably possible, so it is a material weakness.
slide: aud/6.5/serious/2
svg h=396
<trail y="240" stops="260, 840, 1420" />
<picture name="no-review" x="260" y="180" width="180" height="180" /><text x="260" y="328" text-anchor="middle">Nobody approves</text><text x="260" y="380" text-anchor="middle">the changes</text>
<picture name="guest-check" x="840" y="180" width="180" height="180" /><text x="840" y="328" text-anchor="middle">Any bill</text><text x="840" y="380" text-anchor="middle">could be wrong</text>
<picture name="cash" x="1420" y="180" width="180" height="180" /><text x="1420" y="328" text-anchor="middle">$9 million</text><text x="1420" y="380" text-anchor="middle">of room revenue</text>
text A material misstatement is reasonably possible: __=yellow a material weakness__
[phone]
list numbers
- Nobody approves the changes
- Any bill could be wrong
- The bills add up to $9 million of room revenue
text A material misstatement is reasonably possible: __=yellow a material weakness__
```

What follows depends on the standards that apply.

| | Cave Bear Hotels, a nonissuer (AICPA) | An issuer's integrated audit (PCAOB) |
|---|---|---|
| **Communication** | In writing, to management and those charged with governance | In writing, to management and the audit committee |
| **Opinion on internal control** | None | Adverse, if the material weakness exists at year-end |
| **Opinion on the financial statements** | Can still be clean, once the error is corrected and the evidence is sufficient | Can still be clean, on the same terms |

A fix during the year does not reach back. Suppose that on October 1, Cave Bear corrects the calculation and takes away Nat's access to the live system, so that every change needs somebody else's approval. In the audit of the financial statements, the new control helps from October 1 on, and the bills from July through September still need the extra testing. For an issuer's opinion on internal control as of December 31, the fix counts if the new control has been in effect long enough to be tested (see [Timing of Tests and Changes in Controls](../completing-the-audit-and-reporting/reporting-on-internal-control.md#timing-of-tests-and-changes-in-controls)).

<MultipleChoice id="MCQ-AUD-01975">

One programmer can change, unseen, the program that sets the prices on Grizzly Industries' \$12 million of invoices, and no other control checks prices. The auditor found \$20,000 of errors, which Grizzly corrected. Materiality is \$300,000. How should the auditor most likely classify the deficiency?

- No deficiency, since the errors were corrected
  > Correcting the numbers does not repair the control. The programmer could still change the prices.
- A control deficiency only, since \$20,000 is immaterial
  > This judges the weakness by the error that was found. Severity depends on the misstatement that could result.
- A significant deficiency, since some errors did occur
  > An actual error is not what separates the levels. With nothing to stop a material misstatement, the weakness goes beyond a significant deficiency.
- [o] A material weakness, given the errors that could occur
  > Any price could be changed unseen across \$12 million of invoices, and no other control would catch it, so a material misstatement is reasonably possible.

An IT control is judged through what depends on it. The auditor finds the controls and amounts that the weakness affects, then asks how likely a misstatement is and how large it could be. Here the program sets every price behind \$12 million of invoices, 40 times materiality, and there is no other check. A reasonable possibility of a material misstatement makes it a material weakness, whether or not one occurred. The \$20,000 found is evidence that the risk is real, not a measure of its size.

```drawing
id: FIG-AUD-01657
# The errors found are a sliver of what could go wrong
text: Bars to compare. Invoices that the program prices: $12,000,000 (any price could be wrong). Materiality: $300,000. Errors found: $20,000.
stack max=12 Invoices that the program prices
- dark 12 $12,000,000 ;; Any price could be wrong
stack max=12 Materiality
- green 0.3 $300,000
stack max=12 Errors found
- gray 0.02 $20,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01976">

Honey Entertainment, an issuer, replaced its weak program change controls on September 1. Its auditor found the new controls effective through December 31, and there are no other deficiencies. How do the new controls affect the opinion on internal control as of December 31 and reliance on automated controls from January through August, respectively?

- Allow an unqualified opinion; allow reliance
  > The first part is right. But the new controls say nothing about whether programs changed before they were in place.
- [o] Allow an unqualified opinion; do not allow reliance
  > The opinion on internal control speaks as of year-end, when the new controls worked. The audit of the statements covers the whole year, and a fix does not reach back.
- Do not allow an unqualified opinion; allow reliance
  > This turns both rules around. The weakness no longer exists at year-end, and the months before the fix are the ones without support.
- Do not allow an unqualified opinion; do not allow reliance
  > The second part is right. But a weakness that was fixed and tested before year-end does not lead to an adverse opinion as of that date.

The two audits look at different times. An issuer's opinion on internal control speaks as of year-end, so a fix counts if the new control has been in effect long enough for the auditor to test it, as Honey's had. The financial statements cover the whole year. For January through August, the weak controls leave no support for automated controls and reports, so the auditor needs other evidence for those months, such as a protected log of changes or more substantive testing.

```drawing
id: FIG-AUD-01658
# The fix counts for December 31, not for the whole year
text: A timeline. January 1. September 1: New controls. December 31: Unqualified opinion. A period: No reliance: other evidence needed. A period: Tested, effective.
timeline 0..12 pad=40
- 0 w=300 January 1
- 8 w=420 September 1 ;; New controls
- 12 w=420 December 31 ;; __Unqualified opinion__
- span gray 0..8 __=yellow No reliance__: other evidence needed
- span green 8..12 Tested, effective
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key takeaway |
|---|---|
| **IT environment** | Includes IT applications, IT infrastructure (on-site or cloud: IaaS, PaaS, SaaS), and IT processes; even under SaaS, the entity remains responsible for user access, configuration settings, and its own data |
| **ITGCs vs. ITACs** | **IT general controls (ITGCs)** support the continued proper operation of the IT environment across systems (access management, change management, and IT operations); **IT application controls (ITACs)** operate at the transaction level (input, processing, and output controls) and rely on ITGCs |
| **Access and change controls** | Access rests on least privilege, segregation of incompatible access, prompt termination removal, periodic reviews, and independent monitoring of privileged access; change management separates development, testing, and production, keeps emergency changes temporary with prompt post-approval, and reconciles record counts and control totals during data conversions |
| **Automated, IT-dependent manual, and IPE** | One test of an automated control covers the period only if ITGCs are effective; **IT-dependent manual controls** rely on **Information Produced by the Entity (IPE)**, whose completeness and accuracy must be validated |
| **Spreadsheets, AI, and cybersecurity** | End-user computing and AI models sit outside standard IT controls unless protected by access, change management, and output review; cyber incidents threaten data integrity, completeness during outages, and disclosures |
| **When an ITGC fails** | Weakness is pervasive across dependent ITACs and reports in that application; check protected logs for whether the risk occurred, look for independent compensating controls, or expand substantive testing (noting that high-volume paperless processing may still require control testing), and judge severity by what could happen |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00356">

Polar Inc.'s auditor reviews the access rights that users have in Polar's ERP system. Which user's access should concern the auditor most?

- [o] An accounts payable clerk who can add vendors and release payments
  > Adding a vendor and paying it are incompatible duties. The clerk could set up a fictitious vendor and pay it without anyone else's involvement.
- A purchasing agent who can create purchase orders but not approve them
  > Creating purchase orders without being able to approve them is ordinary access for a purchasing agent. Someone else's approval is still required.
- A sales manager who can view, but not change, customer credit limits
  > Read-only access to credit limits lets the manager do the job without being able to change the limits, which is least privilege at work.
- A payroll clerk who can enter hours but cannot change pay rates
  > Entering hours is the clerk's job, and leaving pay rate changes to someone else separates incompatible duties.

Access management rests on least privilege and the segregation of incompatible access. A clerk who can both create a vendor in the master file and release payments can pay a fictitious vendor with no one else in a position to notice. Each of the other users has access limited to the job, with approvals or changes left to someone else.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00357">

Bear Co.'s payroll application includes the following controls. Which of them is an output control?

- A check that rejects any time card showing more than 80 hours
  > Rejecting unreasonable data as it is entered is a limit check, an input control.
- A sequence check that flags gaps in paycheck numbers during processing
  > Flagging missing or duplicate document numbers as transactions are processed is a processing control.
- [o] Delivery of the payroll register only to the payroll manager
  > Output controls make sure results are complete and accurate and reach only authorized people. Restricting who receives a sensitive report is an output control.
- A check digit that verifies each employee number as it is keyed
  > A check digit catches errors in identification numbers at entry, so it is an input control.

Application controls are grouped by the stage of processing they address. Input controls, such as limit checks, check digits, validity checks, and batch totals, make sure data entered is complete, accurate, and authorized. Processing controls, such as run-to-run totals and sequence checks, make sure entered data is processed completely and accurately. Output controls, such as reconciling output totals to input totals, restricting the distribution of reports, and reviewing exception reports, make sure results are complete and accurate and reach only authorized people.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00358">

Kodiak Corp.'s credit manager reviews a system-generated aged receivables report each month and follows up on balances more than 90 days past due. The auditor plans to rely on this review for the allowance for credit losses. Besides the review itself, what must the auditor obtain evidence about?

- The credit manager's initials on each month's report
  > Initials show that someone looked at the report. They do not show that the report lists every customer and ages each balance correctly.
- [o] Whether the aged receivables report is complete and accurate
  > The review is only as good as the report it uses. When a control uses information produced by the entity, the auditor obtains evidence that the information is complete and accurate.
- Whether the review could be replaced by an automated control in the ERP
  > Whether an automated control would work better is a question for management. The auditor tests the control Kodiak has.
- Whether each customer agrees with its balance at year-end
  > Confirming balances is a substantive test of existence. It does not show whether the report the review depends on is reliable.

A manual control that works from a system report depends on IT more than it seems. When a control or a substantive procedure uses information produced by the entity, the auditor obtains evidence that the information is complete and accurate, for example by testing the logic of the aging report and the general IT controls over the application that produces it. Without that evidence, the review could miss past-due balances that the report leaves out or ages wrongly.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00359">

Bear Co. uses an AI tool to estimate the allowance for credit losses on its small customer accounts. The tool's estimates look precise, but no one at Bear can explain how any particular estimate was produced. Which of the following controls would best address the risk that the tool's estimates are wrong?

- Encrypting the customer data that the tool reads and stores
  > Encryption protects the confidentiality of data. It does nothing to show that the estimates are right.
- Backing up the model and its data to a second site each night
  > Backups let Bear recover the tool if it is lost. They do not test whether its outputs are accurate.
- Limiting access to the tool and its training data to two data scientists
  > Restricting access reduces the risk of unauthorized changes, but a model used exactly as intended can still produce wrong estimates.
- [o] Reviewing the estimates against loss history before they are recorded
  > Outputs that are hard to explain can be wrong while looking authoritative. Management review of the outputs before they are recorded, comparing them with Bear's actual loss experience and with how the tool's past estimates turned out, addresses that risk directly.

For the auditor, an AI tool is another IT application with some distinctive risks: outputs that depend on the quality of the data, models that can be retrained outside change management, outputs that are hard to explain or simply wrong, and bias learned from the data. The controls follow the general IT control pattern of access, change management, and monitoring of performance, plus management review of the tool's outputs before they are recorded. Comparing the tool's past estimates with actual losses is the most direct check on its accuracy.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00360">

Panda Industries sells its products only through its website. About 300,000 orders a year are accepted, priced, shipped, billed, and recorded electronically, with no paper documents at any step. Panda's auditor would prefer a substantive approach to revenue. Which of the following conclusions is most appropriate?

- Substantive procedures can always replace tests of controls
  > A substantive approach is usually available when controls are weak, but not always. When processing is highly automated with little or no paper trail, substantive procedures alone may not provide sufficient appropriate evidence.
- [o] Controls over the processing may need to be tested
  > With large volumes processed electronically and no paper trail, substantive procedures alone may not provide sufficient appropriate evidence, and the auditor then must test the controls over that processing.
- The auditor must disclaim an opinion for lack of paper evidence
  > Electronic records can be audit evidence. The question is how to obtain enough of it, not whether the audit can be done.
- Automated controls can be relied on without being tested
  > Automated controls perform consistently only if the general IT controls are effective, and the auditor must test them before relying on them.

When IT controls are effective, the auditor can combine tests of controls with reduced substantive procedures; when they are not, it generally moves toward a substantive approach. That fallback has a limit: when an entity processes large volumes of transactions electronically with little or no paper trail, substantive procedures alone may not provide sufficient appropriate evidence. For Panda's revenue, the auditor will likely need to test the automated controls over order processing, together with the general IT controls that support them.

</MultipleChoice>
