---
uid: isc-change-management
description: "Change management: environments, testing, conversion approaches, patches, and emergency changes. Free ISC chapter with practice questions."
---

# Change Management

<Picture name="cicd-release-gate" />

Information systems change constantly. Vendors release patches, developers fix bugs and add features, and administrators adjust configurations as the business grows. Each change is a chance to introduce an error, open a security hole, or knock a critical system offline. **Change management** is the set of processes and controls that govern how changes to systems are requested, approved, tested, put into production, and monitored afterward.

Change management failures are among the deficiencies the exam tests most often, because one weak spot (a developer who can push code straight to production) breaks several control principles at once. This chapter covers the purpose of change management, the tools and documentation it relies on, the separate environments changes move through, the types of testing, approaches to converting to a new system, patch management, emergency changes, and configuration settings. It closes with how to test change control policies, including in organizations that deploy code continuously.

---

## Purpose of Change Management {/* #purpose-of-change-management */}

A sound change management process makes sure that every change to a system is:

- **Authorized**, so that only approved changes are made.
- **Tested**, so that it works and does not break anything else before it reaches users.
- **Documented**, so that there is a record of what changed, who changed it, and when.
- **Segregated**, so that the person who writes a change is not the one who approves it and moves it into production.
- **Reversible**, so that a failed change can be rolled back.

<Picture name="conveyor" />

Without these, an unauthorized change can slip in malicious code or errors, an untested change can corrupt data, and an undocumented change makes problems impossible to trace. The risks apply to hardware as much as to software: replacing a server or reconfiguring a firewall needs the same discipline as changing application code.

Change management carries on the discipline of the **system development life cycle (SDLC)**, the sequence of phases through which a new system is planned, analyzed (requirements gathered), designed, developed or acquired, tested, implemented, and then maintained. Once a system is in production, each change to it makes a small trip through the same phases: someone requests and justifies it, it is designed and built, it is tested, it is approved, and it is deployed. In a SOC 2® engagement, these controls are evaluated against common criterion **CC8.1**, under which the entity "authorizes, designs, develops or acquires, configures, documents, tests, approves, and implements changes to infrastructure, data, software, and procedures to meet its objectives."

<MultipleChoice id="MCQ-ISC-00084">

Bear Co.'s policy requires each change to its financial reporting systems to be requested in a ticket, approved, tested, and documented. An administrator changed a firewall rule protecting the accounting servers without a ticket, saying that it was not program code. Which of the following statements about the change is correct?

- It falls outside change management, because it changed no program code
  > This is the administrator's mistake. Change management covers changes to infrastructure, data, software, and procedures, and a firewall rule can open the accounting servers to outsiders as surely as bad code can corrupt them.
- It needed approval but no testing, because no software was modified
  > A firewall change can block legitimate traffic or let the wrong traffic through, so it needs to be tested or validated like any other change, not just approved.
- [o] It needed to go through the same change process as a code change
  > Change management applies to hardware, network, and configuration changes as much as to code: each needs a request, approval, testing, documentation, and a way to roll it back.
- It needed only to be logged, because network staff are independent of developers
  > Independence from developers does not authorize or test a change. Logging records the change after the fact but does not replace approval and testing.

A sound process makes every change authorized, tested, documented, segregated, and reversible, and the risks it addresses apply to infrastructure as much as to software. SOC 2® criterion CC8.1 says the same thing in its scope: changes "to infrastructure, data, software, and procedures." A firewall rule changed with no ticket is an unauthorized, untested, undocumented change to a control that protects the financial systems, whoever made it.

</MultipleChoice>

---

## Tools and Documentation {/* #tools-and-documentation */}

The blueprint names several kinds of tools that support change management:

| Tool | Purpose |
|---|---|
| **Change tracking and ticketing systems** | Record each change request, its approvals, and its status (for example, Jira or ServiceNow) |
| **Version control systems** | Keep every version of the source code so changes can be compared and reversed (for example, Git) |
| **Test libraries** | Store test cases, scripts, and results for regression and acceptance testing |
| **Build automation tools** | Compile, package, and deploy code changes automatically |
| **Monitoring and logging tools** | Watch system behavior before and after a change to catch unexpected effects |

It also names the documentation that keeps the process accountable:

| Document | Purpose |
|---|---|
| **System component inventory** | A complete list of the hardware, software, and configuration items in the environment |
| **Baseline configuration** | The approved configuration of a system at a point in time; later changes are measured against it |
| **Change requests** | Formal requests describing a proposed change, its reason, its risk, and the approvals needed |
| **Ticketing records** | The history of each change from request through approval, testing, deployment, and closure |
| **Rollback procedures** | The steps for reversing a change that causes problems after deployment |

<Picture name="pipeline" />

These records are also the auditor's evidence, and the direction of a test matters. Ticketing records show the changes someone asked for; version control history and the production system's own change logs show the changes that were actually made. Selecting tickets and tracing each one to production shows whether ticketed changes were approved and tested, but it can never find a change that skipped the ticketing system. To find those, start from the system's record of changes and trace each one back to an approved ticket.

```drawing
# Start from the production log to catch changes with no ticket
text: Comparison of 5 approved tickets against 7 changes recorded in the production deployment log. Tracing backward from the production system's own deployment log to approved tickets matches 5 changes and exposes 2 unauthorized changes (Interest accrual on Oct 12 and Month-end job on Oct 31) that bypassed the ticketing system.
slide: isc/3.2/back
svg h=630
<rect x="0" y="0" width="620" height="618" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect x="930" y="0" width="750" height="618" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g><text x="40" y="60" font-weight="500">Tickets</text><text x="580" y="60" class="ax" text-anchor="end">Approved</text><path class="gr" d="M40 96H580" /><text x="40" y="168" class="ax">301</text><text x="140" y="168">Cost center report</text><text x="40" y="236" class="ax">302</text><text x="140" y="236">Sales tax rates</text><text x="40" y="372" class="ax">303</text><text x="140" y="372">Bank file format</text><text x="40" y="440" class="ax">304</text><text x="140" y="440">Faster posting</text><text x="40" y="508" class="ax">305</text><text x="140" y="508">Asset screen fix</text></g>
<g><text x="970" y="60" font-weight="500">Deployment log</text><text x="1640" y="60" class="ax" text-anchor="end">System record</text><path class="gr" d="M970 96H1640" /></g>
<g><text x="970" y="168" class="ax">Oct 3</text><text x="1104" y="168">Cost center report</text><path d="M904 156H654M670 142L650 156L670 170" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g><text x="970" y="236" class="ax">Oct 7</text><text x="1104" y="236">Sales tax rates</text><path d="M904 224H654M670 210L650 224L670 238" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<rect x="1100" y="292" width="270" height="16" fill="var(--marker)" />
<g><text x="970" y="304" class="ax">Oct 12</text><text x="1104" y="304">Interest accrual</text><path d="M904 292H712" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><circle cx="674" cy="292" r="22" fill="var(--quiet)" /><path d="M665 283L683 301M683 283L665 301" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" /></g>
<g><text x="970" y="372" class="ax">Oct 14</text><text x="1104" y="372">Bank file format</text><path d="M904 360H654M670 346L650 360L670 374" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g><text x="970" y="440" class="ax">Oct 20</text><text x="1104" y="440">Faster posting</text><path d="M904 428H654M670 414L650 428L670 442" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<g><text x="970" y="508" class="ax">Oct 24</text><text x="1104" y="508">Asset screen fix</text><path d="M904 496H654M670 482L650 496L670 510" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" /></g>
<rect x="1100" y="564" width="256" height="16" fill="var(--marker)" />
<g><text x="970" y="576" class="ax">Oct 31</text><text x="1104" y="576">Month-end job</text><path d="M904 564H712" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /><circle cx="674" cy="564" r="22" fill="var(--quiet)" /><path d="M665 555L683 573M683 555L665 573" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" /></g>
<text x="775" y="62" text-anchor="middle" font-weight="500">5 of 7</text>
[phone]
table tight Production log | <Approved ticket?
- Oct 3 Cost center report | <Ticket 301
- Oct 7 Sales tax rates | <Ticket 302
- Oct 12 Interest accrual | <__None (bypassed)__
- Oct 14 Bank file format | <Ticket 303
- Oct 20 Faster posting | <Ticket 304
- Oct 24 Asset screen fix | <Ticket 305
- Oct 31 Month-end job | <__None (bypassed)__
note Audit direction matters ;; Tracing tickets forward misses changes that never had a ticket
```

<MultipleChoice id="MCQ-ISC-00085">

An IT auditor at Kodiak Corp. suspects that some changes to the general ledger application reach production without going through Kodiak's ticketing system. Kodiak keeps its source code in a version control system, and the production server logs every change deployed to it. Which procedure would best detect changes that bypassed the ticketing system?

- [o] Trace changes in the production change log back to approved tickets
  > A change that skipped the ticketing system still shows up in the production server's own log. Starting there and looking for a matching approved ticket is the direction that can find it.
- Trace a sample of approved tickets forward to changes in production
  > Starting from tickets tests whether ticketed changes were deployed as approved. A change with no ticket can never be selected, so this direction cannot find one.
- Inspect the rollback procedures documented for each ticketed change
  > Rollback procedures matter when a change fails. Reviewing them for ticketed changes says nothing about changes that never had a ticket.
- Ask the developers whether any change has been deployed without a ticket
  > Inquiry alone is weak evidence, and a developer who bypassed the process has little reason to say so.

The population a test starts from decides what it can find. Tickets list the changes that went through the process, so tracing tickets to production tests the authorization and testing of those changes. The production log lists every change that was actually made, so tracing it back to tickets tests completeness: any change with no approved ticket is an exception. To detect changes that bypassed the process, the auditor starts from the production log or the version control history.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00086">

A new release of Panda Industries' billing application introduced an error in its discount calculation. Panda's developers need to see exactly which lines of source code changed between the last two releases and to restore the earlier version of that code. Which of the following tools supports this most directly?

- [o] A version control system
  > Version control keeps every version of the source code, so developers can compare two versions line by line and reverse a change.
- A change tracking and ticketing system
  > A ticketing system records each change request, its approvals, and its status. It shows that the discount change was requested and approved, not which lines of code changed.
- A test library
  > A test library stores test cases, scripts, and results. It helps confirm that a fix works, but it holds no history of the code.
- A build automation tool
  > Build automation compiles, packages, and deploys code. It deploys whichever version it is given; keeping and comparing versions is the job of version control.

Each change management tool has its own job. Ticketing systems track requests and approvals, version control keeps every version of the source code, test libraries store the tests used for regression and acceptance testing, build automation compiles and deploys, and monitoring tools watch the system after a change. Comparing two releases and reversing a change is what version control is for, and the release's rollback procedure sets out how the restored version goes back into production.

</MultipleChoice>

---

## Environments {/* #environments */}

A controlled process keeps changes in **separate environments** until they are ready:

| Environment | Purpose | Who Has Access |
|---|---|---|
| **Development** | Where developers write and change code | Developers |
| **Staging (test or QA)** | Where changes are tested in conditions that mirror production as closely as possible | Testers and QA staff |
| **Production** | The live system the business uses | End users and authorized operations staff; developers should have **no direct access** |

```mermaid
graph LR
    A["Development"] -->|"Code complete"| B["Staging"]
    B -->|"Tested and<br/>approved"| C["Production"]
```

Keeping these environments separate is a control in its own right. Developers should not be able to change production directly; changes should move from development to staging to production through a controlled promotion step performed by someone other than the developer. Production data should not be copied into development or test environments unless it has been masked or anonymized.

**Example:** At **Polar Inc.**, a developer fixes a billing calculation error in the development environment. The fix is promoted to staging, where the QA team runs it against a set of test cases. Only after the tests pass and the change is approved does the release manager promote it to production. The developer never touches the production system.

:::tip[Exam Tip]

If a scenario says developers have direct access to production, that is a **segregation of duties** deficiency. The fix is to remove that access and have a separate person or team promote approved changes.

:::

<MultipleChoice id="MCQ-ISC-00087">

Kodiak Corp.'s programmers write each billing system change in development, the quality assurance team tests it in staging, and a ticket records the request, approvals, and test results. After the IT manager approves the change, the programmer who wrote it copies it into production. Which weakness does this process show?

- Inadequate authorization of changes
  > The IT manager approves every change before it reaches production. The weakness lies in who moves the change, not in whether it was approved.
- [o] Inadequate segregation of duties
  > The programmer who wrote the change also deploys it, so programmers must have access to production and could deploy code other than the version that was tested and approved.
- Inadequate testing of changes
  > Each change is tested by an independent quality assurance team in staging, the environment meant to mirror production.
- Inadequate change documentation
  > Each ticket records the request, the approvals, and the test results, so the change is documented.

A controlled process separates writing a change from approving it and from moving it into production. Kodiak authorizes, tests, and documents its changes, but the programmer who wrote each change also promotes it, which means programmers can reach the production environment. Nothing then stops a programmer from promoting untested code or changing production directly. The fix is to remove programmers' access to production and have a release manager or operations team, independent of the programmers, promote approved changes.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00088">

Polar Inc.'s developers want realistic data for testing changes to its payroll system. The database administrator copies the full production payroll database, including employees' Social Security numbers and bank account numbers, into the staging environment, where testers and several developers have access. Which of the following controls should Polar apply?

- Restrict the staging copy to the testers and remove developers' access
  > Fewer people would see the data, but the testers would still have Social Security and bank account numbers that testing does not need.
- Refresh the staging copy every night so that it matches production
  > A nightly refresh keeps the copy current but exposes even more real data. It does nothing to protect the sensitive fields.
- Log every query that is run against the staging copy
  > Logging records who looked at the data after the fact. It does not keep the numbers out of an environment that does not need them.
- [o] Mask or anonymize the sensitive fields before the data is copied
  > Production data should not be copied into a test environment unless it has been masked or anonymized. Masked records keep testing realistic while the real numbers stay in production.

Keeping development, staging, and production separate is a control in its own right, and it extends to data. A staging environment is built for testing, and more people can reach it than can reach production, so production data should not be copied into it unless it has been masked or anonymized. Polar can still test with realistic data: masked records keep the format and volume of the real ones, with fictitious values in place of the Social Security and bank account numbers.

</MultipleChoice>

---

## Types of Testing {/* #types-of-testing */}

Before a change reaches production, it is tested at increasing levels of scope:

| Test Type | Scope | Purpose |
|---|---|---|
| **Unit testing** | One component or module | Confirms each piece works on its own |
| **Integration testing** | Components working together | Confirms the pieces work correctly when combined |
| **System testing** | The entire system | Confirms the complete system meets its specifications |
| **Acceptance testing** | The business requirements | Confirms the system meets users' needs; usually the last step before deployment |

**Regression testing** reruns earlier tests after a change to confirm that the change did not break something that used to work.

<MultipleChoice id="MCQ-ISC-00089">

Polar Inc. changes the sales tax calculation in its billing system. Before the change is released, the quality assurance team reruns the full set of billing test cases the system passed last quarter, including invoice numbering, discounts, and credit memos, to confirm that features unrelated to the tax change still work. Which type of testing is this?

- Unit testing
  > Unit testing checks one component on its own, such as the new tax calculation. Rerunning the whole set of earlier test cases goes well beyond one unit.
- Acceptance testing
  > Acceptance testing confirms that the system meets users' business requirements, usually as the last step before deployment. Its purpose is not to look for features the change broke.
- [o] Regression testing
  > Regression testing reruns earlier tests after a change to confirm that the change did not break something that used to work.
- Integration testing
  > Integration testing checks that components work correctly when combined. The purpose here is to confirm that existing features still work after a change.

Testing moves from unit to integration to system to acceptance testing as its scope widens. Regression testing is different in kind: it can be run at any of those levels, and it reruns tests the system has already passed to confirm that a change did not break existing features. Rerunning the full billing test set after a tax change is regression testing. Test libraries keep these test cases so they can be rerun after every change.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00090">

Bear Co.'s developers have rewritten the sales tax module of its billing system and tested the module on its own. Next, the quality assurance team checks whether the module passes each invoice's tax amount correctly to the accounts receivable and general ledger modules. Which type of testing is the quality assurance team performing?

- Unit testing
  > Unit testing checks one component on its own, which the developers have already done. The team is now checking how components work together.
- [o] Integration testing
  > Integration testing confirms that components work correctly when combined, such as a tax amount passing from one module to the next.
- System testing
  > System testing checks the entire system against its specifications. This test focuses on the connections between three modules.
- User acceptance testing
  > Acceptance testing confirms that the system meets users' business requirements, usually as the last step before deployment. This test checks how modules pass data to each other.

Testing widens in scope as a change moves toward production: unit testing checks one component, integration testing checks components working together, system testing checks the entire system against its specifications, and acceptance testing confirms that the system meets users' needs. A tax amount handed from the billing module to receivables and the ledger is a question of integration, because each module can work correctly alone and still pass the wrong figure to the next.

</MultipleChoice>

### Acceptance Criteria and User Sign-Off {/* #acceptance-criteria-and-user-sign-off */}

<Picture name="three-gates" />

Each level of testing has a natural owner. Developers run unit tests on their own code, a quality assurance (QA) or test team runs integration and system testing, and the users or the business owner of the system run acceptance testing, usually called **user acceptance testing (UAT)**. The owner matters most at the last step. Acceptance testing asks whether the change does what the business needs, and only the people who asked for the change can answer that. An IT employee who signs off on acceptance is grading IT's own work.

UAT is measured against **acceptance criteria**: the conditions a change must meet, agreed with the business owner when the change is requested, before anyone builds it. Criteria set in advance keep the test honest, because criteria written afterward tend to describe whatever was built. When the tests pass, the business owner signs off that the criteria were met, and the sign-off and the test results are kept with the change ticket. That record is the evidence an auditor inspects when testing the acceptance criteria policy.

**Example:** Grizzly Inc. asks for a change so that its billing system gives a 2% discount only on invoices paid within 10 days. When the request is approved, the billing manager writes the acceptance criteria in the ticket: an invoice paid on day 10 gets the discount, an invoice paid on day 11 does not, and the discount posts to the sales discounts account. After the QA team's system tests pass, the billing staff run those cases in staging, and the billing manager records the acceptance in the ticket.

```drawing
# Four testing gates catch different defects from development to production
text: Promotion and testing gates across Development, Staging (test / QA), and Production. Developers run unit testing in Development to catch single-module errors (such as a wrong discount rate). In Staging, the QA team runs integration testing (checking data passed to receivables and the ledger) and system testing (checking full-system performance and specs), followed by business users running user acceptance testing (UAT) against pre-agreed acceptance criteria (such as day 10 vs. day 11). Only after sign-off does an independent release manager promote the change to Production.
slide: isc/3.1/strip
svg h=580
<text x="480" y="38" text-anchor="middle" font-weight="500">Development</text>
<text x="1070" y="38" text-anchor="middle" font-weight="500">Staging / Test</text>
<text x="1555" y="38" text-anchor="middle" font-weight="500">Production</text>
<path class="gr" d="M726 8V460" /><path class="gr" d="M1422 8V460" />
<g><bar x="598" y="70" width="44" height="118" lines="3" class="gray" /><bar x="598" y="244" width="44" height="42" lines="3" class="gray" /><bar x="598" y="342" width="44" height="42" lines="3" class="gray" /><bar x="598" y="440" width="44" height="20" lines="3" class="gray" /></g>
<text x="620" y="518" class="sm" text-anchor="middle" font-weight="500">Unit</text><text x="620" y="562" class="ax sm" text-anchor="middle">Developer</text>
<g><bar x="878" y="70" width="44" height="216" lines="3" class="gray" /><bar x="878" y="342" width="44" height="42" lines="3" class="gray" /><bar x="878" y="440" width="44" height="20" lines="3" class="gray" /></g>
<text x="900" y="518" class="sm" text-anchor="middle" font-weight="500">Integration</text><text x="900" y="562" class="ax sm" text-anchor="middle">QA team</text>
<g><bar x="1108" y="70" width="44" height="314" lines="3" class="gray" /><bar x="1108" y="440" width="44" height="20" lines="3" class="gray" /></g>
<text x="1130" y="518" class="sm" text-anchor="middle" font-weight="500">System</text><text x="1130" y="562" class="ax sm" text-anchor="middle">QA team</text>
<g><bar x="1338" y="70" width="44" height="390" lines="3" class="green" /></g>
<text x="1360" y="518" class="sm" text-anchor="middle" font-weight="500">UAT</text><text x="1360" y="562" class="ax sm" text-anchor="middle">Billing users</text>
<text x="0" y="130" class="sm">20% vs. 2% rate</text><road y="118" from="350" to="514" /><icon name="bug" x="556" y="90" size="54" class="green" />
<text x="0" y="228" class="sm">Wrong GL posting</text><road y="216" from="350" to="794" /><icon name="bug" x="836" y="188" size="54" class="green" />
<text x="0" y="326" class="sm">Batch too slow</text><road y="314" from="350" to="1024" /><icon name="bug" x="1066" y="286" size="54" class="green" />
<text x="0" y="424" class="sm">Day 10 missed</text><road y="412" from="350" to="1254" /><icon name="bug" x="1296" y="384" size="54" class="green" />
<icon name="store" x="1555" y="186" size="84" /><text x="1555" y="322" class="sm" text-anchor="middle" font-weight="500">Release mgr</text><text x="1555" y="366" class="ax sm" text-anchor="middle">Promotes clean</text>
small Regression testing reruns earlier tests at any level to confirm existing features still work.
[phone]
list numbers
- Unit testing (Development) ;; Developer checks one component alone
- Integration testing (Staging) ;; QA checks modules passing data together
- System testing (Staging) ;; QA checks full system against specs
- User acceptance testing (Staging) ;; Business owner verifies pre-agreed criteria and signs off
- Promotion to Production ;; Independent release manager deploys; developers stay out
small Regression testing reruns earlier tests at any level to confirm existing features still work.
```

<MultipleChoice id="MCQ-ISC-00091">

Polar Inc. requires user acceptance testing of each payroll change. For a change to the overtime calculation, the developer passed unit tests, the QA team passed integration and system tests, and the IT project manager then ran and signed the acceptance tests in staging. Which of the following weaknesses does this change show?

- The acceptance tests were run in staging rather than in production
  > Staging is the right place for acceptance tests, because it mirrors production without putting live payroll data at risk.
- The system tests were finished before the acceptance tests began
  > System testing normally comes before acceptance testing, which is usually the last step before deployment. The order was right.
- The developer wrote and ran the unit tests on the change
  > Unit testing is the developer's job. The independence that matters here comes at the later levels of testing, above all at acceptance.
- [o] The acceptance was signed by IT rather than by payroll users
  > Acceptance testing asks whether the change meets the business's needs, so the users or the business owner must perform and approve it. An IT project manager who signs off is grading IT's own work.

Each level of testing has a natural owner: developers for unit tests, the QA team for integration and system tests, and the users or business owner for acceptance. Polar's change went through every level, in the right order and the right environment, but the last step was performed and approved by IT. The payroll department never confirmed that the new overtime calculation meets its acceptance criteria, so the policy's requirement of user acceptance was not met.

</MultipleChoice>

---

## System Conversion Approaches {/* #system-conversion-approaches */}

When an organization replaces a system, it must decide how to move from the old one to the new one. The approaches trade risk against cost:

| Approach | How It Works | Risk | Cost |
|---|---|---|---|
| **Direct (cutover)** | The old system is turned off and the new one goes live at once | **Highest**: nothing to fall back on if the new system fails | Lowest |
| **Parallel** | Both systems run side by side for a period, and their results are compared | **Lowest**: the old system remains as a fallback | Highest: two systems and duplicate work |
| **Pilot** | The new system goes live for one group or location first, then everywhere | **Moderate**: problems are contained, though some may surface only at full rollout | Moderate |
| **Phased** | The new system is introduced in stages, such as one module at a time | **Moderate**: each stage limits exposure | Moderate |

**Example:** **Kingfisher Industries** is replacing its legacy accounting system with a new ERP platform. Because the financial statements depend on it, management runs the two systems in **parallel** for three months, comparing outputs, before retiring the old system.

```drawing
# Direct, parallel, pilot, and phased system conversion timelines
text: Four system conversion timelines comparing the old system (gray) and new system (green). Direct cutover stops the old system and starts the new one at once (lowest cost, highest risk). Parallel runs both systems side by side and compares outputs before retiring the old one (highest cost, lowest risk). Pilot converts one location first and rolls out to the remaining locations later (moderate risk and cost). Phased introduces one module at a time across the organization (moderate risk and cost).
svg h=640
<text x="0" y="62" font-weight="500">Direct cutover</text><text x="0" y="102" class="ax sm">Lowest cost | Highest risk</text>
<bar x="520" y="40" width="560" height="54" class="gray" /><path d="M1094 26V110" stroke="var(--text)" stroke-width="4" /><bar x="1108" y="40" width="572" height="54" class="green" />
<path class="gr" d="M0 134H1680" />
<text x="0" y="210" font-weight="500">Parallel</text><text x="0" y="250" class="ax sm">Highest cost | Lowest risk</text>
<bar x="520" y="164" width="840" height="44" class="gray" /><bar x="860" y="220" width="820" height="44" class="green" />
<path d="M852 156V276M1368 156V276" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="8 8" /><text x="1110" y="302" text-anchor="middle" class="ax sm">Both run &amp; compare</text>
<path class="gr" d="M0 326H1680" />
<text x="0" y="386" font-weight="500">Pilot</text><text x="0" y="424" class="ax sm">One location first</text><text x="0" y="458" class="ax sm">Moderate risk &amp; cost</text>
<text x="504" y="388" text-anchor="end" class="ax sm">Site 1</text><bar x="526" y="356" width="320" height="40" class="gray" /><bar x="860" y="356" width="820" height="40" class="green" />
<text x="504" y="446" text-anchor="end" class="ax sm">Rest</text><bar x="526" y="414" width="754" height="40" class="gray" /><bar x="1294" y="414" width="386" height="40" class="green" />
<path class="gr" d="M0 482H1680" />
<text x="0" y="542" font-weight="500">Phased</text><text x="0" y="580" class="ax sm">One module at a time</text><text x="0" y="614" class="ax sm">Moderate risk &amp; cost</text>
<text x="504" y="532" text-anchor="end" class="ax sm">Mod 1</text><bar x="526" y="504" width="260" height="32" class="gray" /><bar x="800" y="504" width="880" height="32" class="green" />
<text x="504" y="576" text-anchor="end" class="ax sm">Mod 2</text><bar x="526" y="548" width="554" height="32" class="gray" /><bar x="1094" y="548" width="586" height="32" class="green" />
<text x="504" y="620" text-anchor="end" class="ax sm">Mod 3</text><bar x="526" y="592" width="854" height="32" class="gray" /><bar x="1394" y="592" width="286" height="32" class="green" />
small Gray: old system. Green: new system. Pilot limits where it goes live; phased limits which parts go live.
[phone]
svg w=760 h=600
<text x="0" y="34" class="sm" font-weight="500">Direct cutover</text><text x="760" y="34" text-anchor="end" class="ax sm">Low cost | High risk</text>
<bar x="0" y="50" width="368" height="38" class="gray" /><path d="M380 44V94" stroke="var(--text)" stroke-width="4" /><bar x="392" y="50" width="368" height="38" class="green" />
<text x="0" y="148" class="sm" font-weight="500">Parallel</text><text x="760" y="148" text-anchor="end" class="ax sm">High cost | Low risk</text>
<bar x="0" y="164" width="540" height="32" class="gray" /><bar x="220" y="206" width="540" height="32" class="green" />
<text x="0" y="298" class="sm" font-weight="500">Pilot (one site first)</text><text x="760" y="298" text-anchor="end" class="ax sm">Moderate</text>
<bar x="0" y="314" width="220" height="30" class="gray" /><bar x="234" y="314" width="526" height="30" class="green" />
<bar x="0" y="354" width="500" height="30" class="gray" /><bar x="514" y="354" width="246" height="30" class="green" />
<text x="0" y="446" class="sm" font-weight="500">Phased (by module)</text><text x="760" y="446" text-anchor="end" class="ax sm">Moderate</text>
<bar x="0" y="462" width="180" height="28" class="gray" /><bar x="194" y="462" width="566" height="28" class="green" />
<bar x="0" y="500" width="380" height="28" class="gray" /><bar x="394" y="500" width="366" height="28" class="green" />
<bar x="0" y="538" width="560" height="28" class="gray" /><bar x="574" y="538" width="186" height="28" class="green" />
small Gray: old system. Green: new system.
```

<MultipleChoice id="MCQ-ISC-00092">

Panda Industries installs all the modules of a new inventory system at one of its five plants and shuts the old system down there. Two months later, after fixing the problems found, it rolls the new system out to the other four plants. Which of the following conversion approaches is Panda using?

- Direct cutover
  > A direct cutover switches every location from the old system to the new one at once. Panda limited the first rollout to one plant.
- Parallel conversion
  > In a parallel conversion, the old and new systems run side by side on the same work and their results are compared. At the first plant, Panda shut the old system down.
- Phased conversion
  > A phased conversion introduces the new system in stages by function, such as one module at a time. Panda installed every module at once, at one location.
- [o] Pilot conversion
  > A pilot conversion puts the new system into use for one group or location first, then everywhere. The first plant was Panda's pilot.

The four approaches differ in how much is exposed at once. A direct cutover switches everything at once, the riskiest approach. A parallel conversion runs both systems side by side, the safest and most expensive. A phased conversion introduces the system in stages, such as one module at a time, and a pilot conversion introduces it for one group or location first. Panda's approach is a pilot: problems surface at one plant, where they can be fixed before the other four depend on the system. The distinction to remember is that a pilot limits where the new system goes live, and a phased conversion limits which parts of it go live.

</MultipleChoice>

### Data Conversion Controls {/* #data-conversion-controls */}

<Picture name="product-test" />

Whatever the approach, converting to a new system means moving data into it: master files such as customers, vendors, and employees, and the open balances and transactions the business still needs. Records lost, altered, or duplicated on the way in corrupt the new system from its first day, so the move needs controls of its own.

Before the move, the old data is cleaned: duplicate and obsolete records are removed and known errors fixed, so problems are not carried over. During the move, the team compares control totals from the old system with the same totals computed in the new one, as with batch controls over any input. A **record count** that differs means records were dropped or duplicated. If the count agrees but the **dollar total** differs, amounts were altered. If both agree but a **hash total** differs (the sum of a field with no meaning as a total, such as customer numbers), identifying fields were changed. Before go-live, the business owners reconcile key balances, such as the old system's closing trial balance and subledger totals, to the new system's opening balances and sign off on the conversion. The old data is kept, read-only, so converted records can be checked later.

<Picture name="system-setup" />

The work does not end at go-live. A **post-implementation review**, held a few months later, asks whether the new system meets the objectives in its business case, whether its controls work as designed, and what the project can teach the next one.

**Example:** Bear Co. converts 4,800 open receivable invoices totaling \$2,150,000. The new system shows 4,800 invoices totaling \$2,150,000, but the hash total of customer numbers differs. No invoice was lost and no amount changed, but some invoices now carry the wrong customer number, so Bear cannot sign off on the conversion until they are found and corrected.

<MultipleChoice id="MCQ-ISC-00093">

Panda Industries is converting its open accounts payable to a new ERP system. Before go-live, the conversion team compares totals from the old and new systems:

| Total | Old System | New System |
|---|---:|---:|
| Number of open invoices | 1,250 | 1,250 |
| Dollar total of open invoices | \$3,480,000 | \$3,435,000 |
| Hash total of vendor numbers | 9,876,540 | 9,876,540 |

The team also notes that 40 of the invoices are more than 90 days past due. Which of the following conclusions do the totals best support?

- Some invoices were dropped
  > A dropped invoice would lower the record count, and both systems show 1,250 invoices.
- Some invoices were duplicated
  > A duplicated invoice would raise the record count above 1,250, and the counts agree.
- [o] Some invoice amounts were altered
  > The record count and the hash total of vendor numbers agree, so the same invoices arrived for the same vendors. Only the dollar total differs, by \$45,000, so amounts changed on the way in.
- Some invoices went to the wrong vendors
  > Invoices moved to the wrong vendors would almost always change the hash total of vendor numbers, and the hash totals agree.

Each total answers a different question. The equal record counts (1,250) rule out dropped or duplicated invoices, and the equal hash totals of vendor numbers show that the identifying fields arrived intact. The dollar totals differ by \$3,480,000 - \$3,435,000 = \$45,000, so the amounts on some invoices were altered during the conversion. Panda's team must find and correct those invoices before the business owners sign off and the system goes live. How many invoices are past due has nothing to do with whether the conversion was accurate.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00094">

Six months after Kodiak Corp.'s new purchasing system went live, a team from internal audit and the purchasing department compares the system's actual costs and benefits with the approved business case, tests whether the approval controls configured in the system operate as designed, and records lessons for Kodiak's next system project. Which of the following activities is the team performing?

- [o] A post-implementation review
  > A post-implementation review, held after go-live, asks whether the system meets the objectives in its business case, whether its controls work as designed, and what the project can teach the next one.
- A parallel run of the old and new systems
  > A parallel run keeps the old and new systems side by side before the old one is retired. Kodiak's new system has been the only one in use for six months.
- A user acceptance test of the new system
  > User acceptance testing comes before go-live and asks whether the system meets users' requirements. It does not look back at costs, benefits, and lessons learned.
- A regression test of the new system
  > Regression testing reruns earlier tests after a change to confirm that nothing that used to work is broken. No change is being tested here.

Controls over a new system do not stop at go-live. A post-implementation review, held a few months later, compares the results with the business case, checks that the controls work as designed, and records lessons for future projects. Kodiak's team is doing all three, six months after the conversion.

</MultipleChoice>

---

## Patch Management {/* #patch-management */}

**Patch management** is the process of finding, testing, and applying patches: vendor updates that fix bugs, close security vulnerabilities, or add features. Unpatched systems are a favorite target of attackers, so patch management sits at the intersection of change management and security. The process typically runs:

1. **Monitoring** vendor releases and security advisories for new patches.
2. **Prioritizing** each patch by the severity of the vulnerability and the importance of the affected systems.
3. **Testing** the patch in a non-production environment to make sure it does not break anything.
4. **Scheduling** deployment for a window that limits disruption.
5. **Deploying** the patch to production.
6. **Validating** that the patch installed correctly and the system works, and monitoring the system afterward for unexpected effects.
7. **Documenting** what was patched, where, and with what result.

A critical vulnerability that attackers are already exploiting may justify the emergency change process described next, which shortens testing. Even then, the change should be documented and reviewed after deployment.

<MultipleChoice id="MCQ-ISC-00095">

Grizzly Inc.'s IT staff watch vendor advisories, rank each patch, test it in staging, deploy it, and close the ticket. Three weeks after a critical patch was deployed to all 40 production servers, a scan shows that it failed to install on 6 of them. Which step is missing from the procedure?

- Monitoring vendor releases and security advisories
  > Grizzly watches vendor advisories, which is how it found the patch. The failure came after deployment.
- Prioritizing the patch by severity and system importance
  > Grizzly ranks each patch, and it treated this one as critical and deployed it to every production server.
- Testing the patch in a non-production environment
  > Testing in staging checks that a patch does not break anything before it is deployed. It cannot show that the patch later failed to install on 6 servers.
- [o] Validating the installation after deployment
  > Validation confirms that the patch installed correctly and the system works. Closing the ticket with no such check left 6 servers exposed for three weeks.

Patch management runs from monitoring and prioritizing through testing, scheduling, deploying, validating, and documenting. Grizzly's procedure stops at deployment, so nothing confirmed that the patch actually installed. A check after deployment, such as a scan or a report from the patching tool showing the patch level of each server, would have found the 6 failures at once, and documenting what was patched, where, and with what result would have shown that the job was not finished.

</MultipleChoice>

### When a Patch Cannot Be Applied {/* #when-a-patch-cannot-be-applied */}

<Picture name="policy-office" />

Sometimes the normal process cannot finish. The vendor may have stopped supporting the software, so no patch will ever come. A patch may break an application the business depends on. Or a medical device or factory controller may be certified by its maker only in its current configuration. Leaving the system exposed and saying nothing is not an acceptable answer.

The accepted response is a documented **exception**. IT records the vulnerability, why the patch cannot be applied, and the risk that remains, and the system's business owner, or another manager with authority to accept the risk, approves the exception for a limited time. Meanwhile, **compensating controls** reduce the exposure: isolating the system on its own network segment, blocking the ports or services the vulnerability uses, limiting who can reach the system, adding an intrusion prevention rule that blocks known attacks on the flaw (sometimes called a virtual patch), and monitoring the system more closely. The exception carries an expiration date and a plan to patch, upgrade, or replace the system, and it is reviewed again when it expires.

**Example:** Grizzly Inc.'s warehouse scanners run an operating system the vendor no longer supports, and a critical vulnerability has been published for it. Grizzly moves the scanners to a separate network segment that can reach only the inventory server, blocks the vulnerable service at the firewall, and has the operations director approve a six-month exception while it buys new scanners.

<MultipleChoice id="MCQ-ISC-00096">

A computer that controls Polar Inc.'s packaging line runs an unsupported operating system with a critical vulnerability that the vendor will not patch. Polar will replace the computer, but that will take about a year. Which of the following responses is most appropriate in the meantime?

- Leave the computer as it is, since there is no patch to test or deploy
  > The patch process cannot finish, but the risk remains. Doing nothing leaves a known critical vulnerability open for a year, with no one accountable for it.
- Install a fix published on an independent security website
  > An unofficial fix comes from an untrusted source and has not been tested with the line's software. It could add malware or stop the line.
- Shut down the packaging line until the replacement system is installed
  > Stopping production for a year is far out of proportion to the risk when compensating controls can reduce the exposure.
- [o] Isolate the computer under an approved, time-limited exception
  > When a patch cannot be applied, management approves a documented, time-limited exception, and compensating controls such as network isolation reduce the exposure until the system is replaced.

When the normal patch process cannot finish, the risk still has to be managed. Polar should document the vulnerability and why it cannot be patched, have the business owner approve an exception that expires when the replacement is due, and reduce the exposure with compensating controls: put the computer on its own network segment, block the vulnerable services, limit who can reach it, and monitor it closely. The replacement plan is part of the exception, and the exception is reviewed again when it expires.

</MultipleChoice>

---

## Emergency Changes {/* #emergency-changes */}

<Picture name="search" />

Some changes cannot wait for the normal cycle: a production failure in the middle of month-end close, or a flaw that attackers are actively exploiting. A sound policy allows for these without letting "emergency" become a back door around the controls. It defines what qualifies as an emergency and who may authorize one, often a designated manager who can approve by phone. It grants any access needed to fix production through a temporary, logged emergency account (sometimes called a firefighter or break-glass account) rather than standing developer access. And it requires every emergency change to be documented, tested, and formally approved after the fact within a set period, such as the next business day, with a review of whether it was a genuine emergency.

To test the design, the auditor inspects the emergency change policy for these elements. To test operation, the auditor obtains the list of emergency changes for the period and, for a sample, inspects the after-the-fact approval, testing, and review, and compares the emergency account's activity log with the change tickets. A high share of changes labeled "emergency" is a warning sign in itself.

**Example:** At **Panda Industries**, 30 of the year's 120 production changes were logged as emergencies. For 8 of the 30, no one approved the change after the fact, and the emergency account was used for work that had no ticket at all. Its policy contains all of these elements, but it was not followed: these are operating deviations, and the 25% emergency rate suggests the emergency process is being used to skip normal review.

<MultipleChoice id="MCQ-ISC-00097">

Bear Co.'s emergency change policy lets an on-call manager approve an urgent production fix by phone, gives the developer a temporary, logged emergency account, and requires documented testing and formal approval of each emergency change by the next business day. An IT auditor wants to test whether the policy operated during the year. Which of the following procedures provides the best evidence?

- [o] Inspect next-day testing and approval for a sample of the year's emergency changes
  > Selecting from the population of emergency changes and inspecting the after-the-fact testing and approval for each shows whether the policy was followed over the period.
- Inspect the policy to confirm that it contains every element a sound emergency policy needs
  > Inspecting the policy tests its design. It shows what should happen, not whether anyone followed it during the year.
- Ask the on-call managers how they decide whether a change qualifies as an emergency
  > Inquiry alone does not show what actually happened, because people describe a process the way it is supposed to work.
- Inspect approvals before deployment for a sample of the year's normal change tickets
  > Normal changes follow a different process. Testing them says nothing about whether emergency changes received their after-the-fact testing and approval.

Testing design asks whether the policy, if followed, would control emergency changes; testing operation asks whether it was followed. For operation, the auditor obtains the complete list of emergency changes for the period, selects a sample, and inspects the testing, approval, and review performed after each one, and compares the emergency account's activity log with the change tickets to find emergency work with no ticket at all. Inspecting the policy tests only design, inquiry alone is not enough evidence, and a sample of normal changes comes from the wrong population.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00098">

Grizzly Inc.'s emergency change policy defines an emergency, names the managers who may approve one by phone, and requires documented testing and formal approval by the next business day. Every developer keeps permanent update access to production. Which of the following changes would best correct the policy's design?

- Require written approval from two managers before any emergency fix
  > An emergency cannot wait for written sign-offs, which is why approval by phone, documented the next business day, is acceptable. The weakness is the developers' standing access.
- Require approval after the fact on the same day, not the next
  > A shorter deadline tightens the follow-up, but every developer could still change production at any time, emergency or not.
- [o] Use a temporary, logged emergency account for production access
  > A sound policy grants the access an emergency fix needs through a temporary, logged account rather than standing developer access, so the access exists only during an emergency and every use is recorded.
- Review a sample of the year's emergency changes at year-end
  > Reviewing a sample tests whether the policy was followed. It does not change a design that leaves every developer able to change production.

A sound emergency change policy defines what qualifies as an emergency, says who may authorize one, grants access through a temporary, logged emergency account (a firefighter or break-glass account), and requires documentation, testing, and formal approval after the fact. Grizzly's policy has every element but one. Permanent developer access to production is a segregation of duties weakness that lets any developer change production with no emergency at all, and replacing it with an emergency account closes that back door.

</MultipleChoice>

### Standard Changes {/* #standard-changes */}

<Picture name="law-scale" />

Emergency changes are one of three categories that many organizations use, following the ITIL service management framework, to match the review a change gets to its risk. A **normal change** follows the full process described in this chapter: it is requested, assessed, approved, tested, and scheduled. Higher-risk normal changes often go to a **change advisory board (CAB)**, a group drawn from IT operations, security, development, and the business areas affected, which weighs the change's risk, timing, and effect on other systems before it is authorized. An **emergency change** takes the expedited route described above.

A **standard change** is a low-risk change that is made often, follows a documented procedure, and has a known outcome, such as adding storage to a virtual server or installing a vendor's routine anti-malware signature updates. Management assesses and approves each type of standard change once, in advance, and lists it in a catalog. Each instance is then pre-authorized: it is still logged in a ticket and must follow the documented procedure, but it needs no approval of its own.

Pre-authorization changes the auditor's question. A standard change with no individual approval is not an exception if its type is in the approved catalog and its documented procedure was followed. It is an exception if the change did not qualify, such as a change to the three-way match tolerance logged as "standard" to avoid review. When testing, the auditor inspects the approval of the catalog itself, then checks each sampled standard change against it.

```drawing
# Standard, normal, and emergency change management paths
text: Three ITIL change management paths matched to risk. Standard changes are low-risk, routine, and pre-authorized once in an approved catalog, then logged and run by documented procedure with no individual approval. Normal changes go through the full cycle of request, risk assessment and CAB review for higher-risk items, approval before deployment, testing in staging, and scheduled deployment. Emergency changes allow urgent phone authorization and temporary logged break-glass access, followed by mandatory next-day documentation, testing, and formal approval.
svg h=540
<text x="0" y="76" font-weight="500">Standard</text><text x="0" y="118" class="ax sm">Low risk, routine</text>
<rect x="300" y="28" width="310" height="114" rx="8" fill="var(--tint)" /><text x="455" y="78" text-anchor="middle" class="sm" font-weight="500">Approved catalog</text><text x="455" y="118" text-anchor="middle" class="ax sm">Pre-authorized</text>
<road y="85" from="622" to="682" />
<rect x="694" y="28" width="290" height="114" rx="8" fill="var(--building)" /><text x="839" y="78" text-anchor="middle" class="sm" font-weight="500">Log ticket</text><text x="839" y="118" text-anchor="middle" class="ax sm">No extra approval</text>
<road y="85" from="996" to="1056" />
<rect x="1068" y="28" width="280" height="114" rx="8" fill="var(--building)" /><text x="1208" y="78" text-anchor="middle" class="sm" font-weight="500">Written steps</text><text x="1208" y="118" text-anchor="middle" class="ax sm">Known outcome</text>
<road y="85" from="1360" to="1420" />
<rect x="1432" y="28" width="248" height="114" rx="8" fill="var(--building)" /><text x="1556" y="96" text-anchor="middle" class="sm" font-weight="500">Deploy</text>
<path class="gr" d="M0 176H1680" />
<text x="0" y="264" font-weight="500">Normal</text><text x="0" y="306" class="ax sm">Full review cycle</text>
<rect x="300" y="216" width="310" height="114" rx="8" fill="var(--building)" /><text x="455" y="266" text-anchor="middle" class="sm" font-weight="500">Request &amp; assess</text><text x="455" y="306" text-anchor="middle" class="ax sm">Scope and risk</text>
<road y="273" from="622" to="682" />
<rect x="694" y="216" width="290" height="114" rx="8" fill="var(--tint)" /><text x="839" y="266" text-anchor="middle" class="sm" font-weight="500">Approve (CAB)</text><text x="839" y="306" text-anchor="middle" class="ax sm">Before deploy</text>
<road y="273" from="996" to="1056" class="green" />
<rect x="1068" y="216" width="280" height="114" rx="8" fill="var(--tint)" /><text x="1208" y="266" text-anchor="middle" class="sm" font-weight="500">Test in staging</text><text x="1208" y="306" text-anchor="middle" class="ax sm">User sign-off</text>
<road y="273" from="1360" to="1420" class="green" />
<rect x="1432" y="216" width="248" height="114" rx="8" fill="var(--building)" /><text x="1556" y="284" text-anchor="middle" class="sm" font-weight="500">Schedule</text>
<path class="gr" d="M0 364H1680" />
<text x="0" y="452" font-weight="500">Emergency</text><text x="0" y="494" class="ax sm">Urgent outage</text>
<rect x="300" y="404" width="310" height="114" rx="8" fill="var(--building)" /><text x="455" y="454" text-anchor="middle" class="sm" font-weight="500">Urgent auth</text><text x="455" y="494" text-anchor="middle" class="ax sm">On-call manager</text>
<road y="461" from="622" to="682" />
<rect x="694" y="404" width="290" height="114" rx="8" fill="var(--tint)" /><text x="839" y="454" text-anchor="middle" class="sm" font-weight="500">Break-glass ID</text><text x="839" y="494" text-anchor="middle" class="ax sm">Temp &amp; logged</text>
<road y="461" from="996" to="1056" class="green" />
<rect x="1068" y="404" width="220" height="114" rx="8" fill="var(--building)" /><text x="1178" y="472" text-anchor="middle" class="sm" font-weight="500">Fix live</text>
<road y="461" from="1300" to="1360" class="green" />
<rect x="1372" y="404" width="308" height="114" rx="8" fill="var(--tint)" /><text x="1526" y="454" text-anchor="middle" class="sm" font-weight="500">Next-day review</text><text x="1526" y="494" text-anchor="middle" class="ax sm">Test &amp; approve</text>
[phone]
buckets
- Standard ;; Pre-authorized catalog
  - Approved once by type in catalog
  - Logged in a ticket; follows written procedure
  - Control changes never qualify as standard
- Normal ;; Full review cycle
  - Request, assess risk (CAB for high risk)
  - Approved and tested in staging before deploy
- Emergency ;; Expedited + follow-up
  - Urgent manager auth + temporary logged break-glass ID
  - Next-day documentation, testing, and formal approval
```

<MultipleChoice id="MCQ-ISC-00099">

Kodiak Corp.'s catalog of pre-authorized standard changes covers adding storage, updating anti-malware signatures, and replacing failed disks. Of 5 changes logged as standard with no individual approval, four added storage by the written procedure, and one raised the amount above which payments need a second approval. How should an auditor evaluate the 5 changes?

- No exceptions, because all 5 were logged as standard changes
  > Logging a change as standard does not make it one. Only change types in the approved catalog are pre-authorized, and the payment threshold is not among them.
- [o] One exception, because the threshold change is not in the catalog
  > The four storage changes are a pre-authorized type and followed the procedure. Changing a payment approval threshold alters a control and is not a standard change, so it needed its own approval.
- Four exceptions, because storage changes need advisory board review
  > A change advisory board reviews higher-risk normal changes. Adding storage is in the approved catalog, so each instance is pre-authorized.
- Five exceptions, because every change needs an approval of its own
  > Standard changes are approved once, as a type, when the catalog is approved. Requiring a separate approval for each one is what the category exists to avoid.

Organizations match the review a change gets to its risk. Standard changes are low-risk, routine, and documented, so management approves each type once and each instance is pre-authorized, though still logged and done by the written procedure. The auditor therefore checks each sampled standard change against the approved catalog. The four storage changes pass. The threshold change does not qualify: it changes a payment control for every transaction, so it was a normal change that reached production with no approval, and it is the one exception.

</MultipleChoice>

---

## Configuration Parameters {/* #configuration-parameters */}

<Picture name="zero-trust-keycard" />

Much of a system's behavior is controlled not by code but by **configuration parameters**: settings chosen when the software is installed and adjusted afterward. In an ERP system these include the tolerance allowed in a three-way match, the dollar threshold that requires a second approval, password length and lockout rules, and which fields are mandatory. Changing one setting can switch a control on or off for every transaction, whether the software was developed in-house or bought from a vendor.

The blueprint asks you to test controls over how these parameters are **selected, implemented, maintained, and monitored**. A sound design documents the approved settings in a baseline configuration, restricts who can change them, routes every change through the change management process, and periodically compares the live settings with the baseline (often with an automated tool that flags differences). To test the design and implementation, you would inspect the documented baseline, inspect the system's access settings to see who can change parameters, compare a sample of live settings with the baseline, and trace a recent parameter change back to an approved change request.

**Example:** **Bear Co.**'s ERP system is supposed to block payment of any invoice that differs from its purchase order by more than 2%. The auditor finds the tolerance set at 20%, changed six months ago by an administrator with no change ticket. The control over configuration parameters failed, and every payment since then went through a much weaker match than management intended.

```drawing
# Raising Bear Co.'s match tolerance from 2% to 20% let overbilled invoices pass
text: Scatter plot of Bear Co.'s paid invoice price variances against purchase orders over a 12-month year. From January through June, the approved 2% baseline tolerance keeps every paid invoice at or below 2%. In late June, an administrator raises the tolerance parameter to 20% with no change ticket, allowing numerous invoices between 2% and 20% over the purchase order to be paid automatically from July through December.
slide: isc/3.5/dots
svg h=570
<path d="M150 506H1680" fill="none" stroke="var(--quiet)" stroke-width="3" />
<text x="213" y="558" class="ax sm" text-anchor="middle">Jan</text>
<text x="465" y="558" class="ax sm" text-anchor="middle">Mar</text>
<text x="716" y="558" class="ax sm" text-anchor="middle">May</text>
<text x="968" y="558" class="ax sm" text-anchor="middle">Jul</text>
<text x="1220" y="558" class="ax sm" text-anchor="middle">Sep</text>
<text x="1471" y="558" class="ax sm" text-anchor="middle">Nov</text>
<g><path d="M150 461H1680" fill="none" stroke="var(--text)" stroke-width="4" /><text x="0" y="474" font-weight="500">2%</text><text x="168" y="440" class="ax sm">Approved baseline</text></g>
<g><path d="M150 66H1680" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="14 10" /><text x="0" y="79" font-weight="500">20%</text><text x="168" y="44" class="ax sm">Unauthorized live setting (no ticket)</text></g>
<path d="M905 84V506" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="8 8" /><text x="922" y="128" class="ax sm">Changed 6 months ago</text>
<g><circle cx="182" cy="488" r="10" fill="var(--quiet)" /><circle cx="226" cy="476" r="10" fill="var(--quiet)" /><circle cx="257" cy="492" r="10" fill="var(--quiet)" /><circle cx="314" cy="484" r="10" fill="var(--quiet)" /><circle cx="364" cy="474" r="10" fill="var(--quiet)" /><circle cx="427" cy="492" r="10" fill="var(--quiet)" /><circle cx="471" cy="479" r="10" fill="var(--quiet)" /><circle cx="509" cy="487" r="10" fill="var(--quiet)" /><circle cx="565" cy="476" r="10" fill="var(--quiet)" /><circle cx="622" cy="490" r="10" fill="var(--quiet)" /><circle cx="679" cy="481" r="10" fill="var(--quiet)" /><circle cx="729" cy="492" r="10" fill="var(--quiet)" /><circle cx="767" cy="477" r="10" fill="var(--quiet)" /><circle cx="823" cy="485" r="10" fill="var(--quiet)" /><circle cx="867" cy="478" r="10" fill="var(--quiet)" /><circle cx="930" cy="486" r="10" fill="var(--quiet)" /><circle cx="1012" cy="477" r="10" fill="var(--quiet)" /><circle cx="1106" cy="492" r="10" fill="var(--quiet)" /><circle cx="1251" cy="480" r="10" fill="var(--quiet)" /><circle cx="1396" cy="482" r="10" fill="var(--quiet)" /><circle cx="1528" cy="476" r="10" fill="var(--quiet)" /></g>
<g><circle cx="968" cy="412" r="13" fill="var(--green)" /><circle cx="1069" cy="346" r="13" fill="var(--green)" /><circle cx="1150" cy="394" r="13" fill="var(--green)" /><circle cx="1207" cy="245" r="13" fill="var(--green)" /><circle cx="1301" cy="308" r="13" fill="var(--green)" /><circle cx="1352" cy="112" r="13" fill="var(--green)" /><circle cx="1440" cy="204" r="13" fill="var(--green)" /><circle cx="1484" cy="96" r="13" fill="var(--green)" /><circle cx="1578" cy="164" r="13" fill="var(--green)" /><circle cx="1622" cy="88" r="13" fill="var(--green)" /></g>
<text x="1664" y="294" text-anchor="end" font-weight="500" style="fill:var(--green-text)">Paid automatically</text><text x="1664" y="336" text-anchor="end" class="ax sm">2% to 20% over PO</text>
[phone]
table tight Invoice vs. PO | <At 2% (baseline) | <At 20% (live)
- 1.5% over PO | <Paid | <Paid
- 8.0% over PO | <Blocked | <__Paid__
- 17.5% over PO | <Blocked | <__Paid__
- 23.0% over PO | <Blocked | <Blocked
note Baseline monitoring ;; Comparing live settings to the approved baseline catches unauthorized parameter changes
```

<MultipleChoice id="MCQ-ISC-00100">

Polar Inc.'s ERP system blocks payment of invoices that differ from the purchase order by more than 2%. The tolerance is recorded in a baseline configuration, and only two administrators may change it, with an approved change request. Which of the following controls would detect a change made without approval?

- Requiring an approved change request before any parameter is changed
  > This requirement is preventive and already in place. An administrator who changes the tolerance without a request leaves nothing for it to catch.
- [o] Comparing the live settings with the approved baseline every week
  > A periodic comparison with the baseline is detective: any change to the tolerance, approved or not, shows up as a difference to investigate.
- Limiting the ability to change parameters to two system administrators
  > Restricting access is preventive and already in place. It narrows who could make the change, but it would not reveal one of the two administrators making it.
- Documenting the approved tolerance in a baseline configuration
  > The baseline is the reference point a detective comparison needs, but writing it down does not by itself reveal a change to the live setting.

Controls over configuration parameters combine prevention and detection. Restricting who can change parameters and requiring an approved change request make an unauthorized change less likely, but they cannot reveal one that happens anyway. Comparing the live settings with the documented baseline, often with an automated tool, catches any difference, and tracing each difference to an approved change request separates authorized changes from unauthorized ones.

</MultipleChoice>

### Selecting Parameters for Acquired Software {/* #selecting-parameters-for-acquired-software */}

<Picture name="keys" />

The blueprint's first verb, *select*, matters most when software is bought. A purchased ERP system or cloud application arrives with **vendor default settings**, chosen to make installation easy and to suit as many customers as possible, not to fit any one company's controls. Defaults may leave the duplicate invoice check off, set wide match tolerances, let users post journal entries without a second approval, leave audit logging off, or include an administrator account with a published password. A company that goes live on the defaults has let the vendor design its application controls.

Sound practice treats each control-relevant setting as a decision. During implementation, the project team lists the settings that affect controls, and the business process owner for each area decides its values: the controller for posting and approval rules, say, and the payables manager for match tolerances. The decisions are approved and documented, the approved values become the baseline configuration, and the setup is tested before go-live to confirm that the system behaves as the documented settings say. Settings need attention again when the vendor releases an upgrade, because an upgrade can add new parameters with default values or reset existing ones, so testing an upgrade includes comparing the settings afterward with the baseline.

**Example:** Panda Industries implements a purchased payables application whose default allows two invoices with the same vendor and invoice number. The payables manager decides to block duplicates, the controller approves the decision, the setting is recorded in the baseline, and the team tests it by entering a duplicate invoice in staging, which the system rejects.

<MultipleChoice id="MCQ-ISC-00101">

Grizzly Inc. is implementing a purchased accounts payable application. To meet the go-live date, the implementation consultant proposes keeping the vendor's default settings, noting that the vendor has tested them with hundreds of customers. Which approach to the application's control-relevant settings is most appropriate?

- [o] Have process owners decide and approve each setting and record it in a baseline
  > Each control-relevant setting is a decision about Grizzly's controls, so the people who own those processes should make it, and the approved values become the baseline configuration.
- Keep the vendor's defaults, since the vendor has tested them with many customers
  > Defaults are chosen to make installation easy and to suit every customer. Testing shows that the software works, not that its settings fit Grizzly's controls.
- Have the consultant choose each setting, since the consultant knows the application best
  > The consultant knows the software but does not own Grizzly's processes or answer for its controls. The settings should be decided by Grizzly's process owners.
- Keep the defaults at go-live, then compare the live settings with them every week
  > A weekly comparison detects changes from a baseline, but a baseline built from the defaults would only confirm that the unexamined defaults are still in place.

Purchased software arrives with vendor defaults that suit as many customers as possible, not any one company's controls. Selecting parameters means deciding each control-relevant setting deliberately during implementation: Grizzly's process owners choose the values, management approves them, the approved values become the baseline configuration, and the setup is tested before go-live. Monitoring against that baseline then keeps the settings from drifting.

</MultipleChoice>

---

## Testing Change Control Policies {/* #testing-change-control-policies */}

The blueprint asks you to test the design and implementation of change control policies. These are the policies to look for and the questions to ask about each:

| Policy | What to Test |
|---|---|
| **Acceptance criteria** | Are there defined criteria a change must meet before it is promoted? |
| **Authorization** | Is each change approved by an appropriate person before deployment? |
| **Code review** | Does someone other than the developer review the code? |
| **Testing** | Are the required tests performed and their results documented? |
| **Logging and monitoring** | Are changes logged, and is the system monitored after deployment? |
| **Segregation of duties** | Is the person who writes a change different from the person who approves and deploys it? |
| **Access restrictions** | Is the ability to change production limited to authorized people? |

<MultipleChoice id="MCQ-ISC-00102">

Bear Co.'s policy requires the application owner to approve each billing system change before deployment. All 25 changes that an auditor samples passed their tests in staging, but 6, none of them logged as an emergency, were approved two to five days after deployment. How should the auditor evaluate the 6 changes?

- No exceptions, because every sampled change was approved and tested
  > The policy requires approval before deployment. An approval signed after the change is already live did not authorize it; it only acknowledged it.
- No exceptions, because after-the-fact approval is allowed for urgent fixes
  > After-the-fact approval is acceptable only for genuine emergencies under the emergency change process. None of the 6 changes was logged as an emergency.
- Exceptions in testing, because the changes were tested before approval
  > Testing a change before it is approved is the normal order. Each change passed its tests, so testing is not where these changes failed.
- [o] Exceptions in authorization, because approval must precede deployment
  > For 6 changes the approval came after deployment, so they reached production without authorization. Each is an exception in the authorization control.

The authorization policy asks whether each change was approved by an appropriate person before deployment. Comparing the approval date with the deployment date is part of testing that control: an approval dated after deployment means the change went live unauthorized, even though someone signed off later. Only a genuine emergency change, handled under the emergency policy, may be approved after the fact.

</MultipleChoice>

### Continuous Integration and Continuous Deployment (CI/CD) {/* #continuous-integration-and-continuous-deployment-cicd */}

<Picture name="broken-bridge" />

Many organizations now use **continuous integration (CI)**, in which developers merge code into a shared repository frequently and each merge triggers automated builds and tests, and **continuous deployment (CD)**, in which code that passes the automated tests is released to production automatically. Changes may go live many times a day with no person pressing a button.

The control objectives do not change, but the controls move into the pipeline:

- **Authorization moves earlier.** With no manual release step, approval usually happens when the code is merged: the repository is set so that a change cannot be merged until someone other than the author has reviewed and approved it.
- **Automated tests become gates.** The pipeline must stop any change that fails a required test, and no one should be able to skip a gate.
- **The pipeline itself is protected.** Whoever can edit the pipeline's configuration can remove its gates, so changes to the pipeline need the same control as changes to code.
- **The trail is complete.** The pipeline should log every build, test result, approval, and deployment.

**Example:** **Illini Security** runs automated unit and integration tests on every commit and deploys automatically when they pass. That design can be acceptable. The deficiency the auditor finds is that developers can merge their own code into the main branch without anyone else's review, so no independent person authorizes any change before it reaches production.

```drawing
# CI/CD pipeline gates enforce separation of duties and testing
text: Automated CI/CD pipeline from writing code to live deployment across three mandatory gates: independent peer review by someone other than the author before merge (enforcing separation of duties), automated unit and integration tests that block failing code, and regression and protected pipeline checks before automatic deployment to production. The pipeline logs every review, test, and release, and its own configuration requires approval to edit.
slide: isc/3.4/gates
svg h=386
<g><icon name="terminal" x="110" y="60" size="104" /><text x="110" y="236" text-anchor="middle" font-weight="500">Write</text></g>
<g><icon name="git-merge" x="600" y="60" size="104" /><text x="600" y="236" text-anchor="middle" font-weight="500">Merge</text></g>
<g><icon name="flask-conical" x="1090" y="60" size="104" /><text x="1090" y="236" text-anchor="middle" font-weight="500">Test</text></g>
<g><icon name="server" x="1570" y="60" size="104" /><text x="1570" y="236" text-anchor="middle" font-weight="500">Production</text></g>
<g><bar x="333" y="0" width="44" height="224" lines="3" class="green" /><text x="355" y="320" text-anchor="middle" class="sm" font-weight="500">Peer review</text><text x="355" y="364" text-anchor="middle" class="ax sm">Not the author</text></g>
<g><bar x="823" y="0" width="44" height="224" lines="3" class="green" /><text x="845" y="320" text-anchor="middle" class="sm" font-weight="500">Automated tests</text><text x="845" y="364" text-anchor="middle" class="ax sm">Fail blocks build</text></g>
<g><bar x="1313" y="0" width="44" height="224" lines="3" class="green" /><text x="1335" y="320" text-anchor="middle" class="sm" font-weight="500">Locked gates</text><text x="1335" y="364" text-anchor="middle" class="ax sm">Cannot bypass</text></g>
<road y="112" from="194" to="307" />
<road y="112" from="403" to="516" />
<road y="112" from="684" to="797" />
<road y="112" from="893" to="1006" />
<road y="112" from="1174" to="1287" />
<road y="112" from="1383" to="1486" />
buckets
- Full automated audit trail
  - Logs every build, review, test result, and deployment
- Protect the pipeline itself
  - Editing pipeline config requires the same approval as code
[phone]
list numbers
- Write code ;; Developer submits changes on a branch
- Gate 1: Peer review before merge ;; Reviewer other than the author approves (separation of duties)
- Gate 2: Automated tests ;; Unit, integration, and regression tests block failures
- Gate 3: Protected pipeline & deploy ;; Config changes need review; every step is logged
```

<MultipleChoice id="MCQ-ISC-00103">

In Kodiak Corp.'s CI/CD pipeline, a developer other than the author must approve each change before it is merged. The pipeline deploys changes that pass automated tests to production many times a day, and all 30 developers can edit its configuration file without review. Which risk does this create most directly?

- [o] A developer could disable a gate and deploy an unreviewed change
  > Whoever can edit the pipeline's configuration can remove its review or test gates. With no review of those edits, any developer could switch off the controls and push code straight to production.
- Changes are approved by other developers rather than by an IT manager
  > Review and approval by someone other than the author is the independent authorization CI/CD relies on. It need not come from a manager.
- Changes reach production with no manual release step by operations staff
  > Automatic deployment of changes that pass the gates is an acceptable design. The controls move into the pipeline rather than a person pressing a button.
- Changes are deployed many times a day, too often to be tested
  > Every change is tested automatically before it can deploy, so frequent deployment is not itself a weakness.

In a CI/CD pipeline the control objectives stay the same, but the controls are built into the pipeline: independent review before merge and automated tests as gates that cannot be skipped. That makes the pipeline's own configuration a control point. If anyone can edit it without review, the gates can be removed, so changes to the pipeline need the same independent review as changes to code.

</MultipleChoice>

### Walking Through the Change Management Process {/* #walking-through-the-change-management-process */}

<Picture name="test-center" />

A walkthrough selects one change and follows it through the whole process to see whether the documented policy was followed:

1. **Select a change** from the change tracking system.
2. **Read the change request.** Was it documented and justified?
3. **Check authorization.** Did an appropriate person approve it before deployment?
4. **Check testing.** Were the required tests performed and their results kept?
5. **Check the environments.** Did the change move from development through staging to production?
6. **Check deployment.** Was it deployed by an authorized person other than the developer?
7. **Check monitoring.** Was the system watched after the change?
8. **Compare** what you observed with the documented policy.

Any difference between the observed procedure and the documented policy is a deviation to report.

Know what a walkthrough can and cannot show. Following one change through the process shows that the controls are implemented as documented. It does not show that they operated throughout the period, which takes a sample of changes drawn from across the period, or that no change bypassed the process, which takes a population drawn from the production system's own log of changes (see [Tools and Documentation](#tools-and-documentation)).

<MultipleChoice id="MCQ-ISC-00104">

An IT auditor at Polar Inc. selects one change to the payroll application from the change tracking system. She follows it from the request through the application owner's approval, testing in staging, deployment by the release manager, and monitoring after deployment. Every step agrees with Polar's documented change control policy. What does this walkthrough allow the auditor to conclude?

- Polar's change controls operated effectively throughout the year
  > One change cannot show how the controls operated over a period. That takes a sample of changes drawn from across the year.
- [o] Polar's change controls have been implemented as documented
  > Following one change through every step and finding that each agrees with the policy shows that the documented controls are in place.
- No change reached production during the year without a ticket
  > The change was selected from the tracking system, so the walkthrough looked only at a change that went through it. Finding changes that bypassed the process takes the production system's own log.
- The developer who wrote the change has no access to production
  > Seeing the release manager deploy this change shows who deployed it, not who could. The auditor would need to inspect the access settings for the production environment.

A walkthrough traces one transaction, here one change, through the process and compares what happens with the documentation. It is the usual way to confirm that controls are implemented, and it helps the auditor understand the process and spot design gaps. It is not a test of operating effectiveness, which needs a sample from the whole period, and it says nothing about changes that never entered the tracking system or about who else could reach production.

</MultipleChoice>

### Compensating Controls in Small IT Departments {/* #compensating-controls-in-small-it-departments */}

<Picture name="cloud-desk" />

Segregation of duties assumes there are enough people to split the work. A company with a one- or two-person IT department often cannot keep the person who writes or installs a change from also moving it into production. When duties cannot be separated, the answer is a **compensating control**: usually a detective control, performed by someone independent of IT, that would catch an unauthorized change after the fact.

The usual design has three parts. The system itself records every change to production, including program changes, parameter changes, and new or changed user accounts, in a log that the IT staff cannot edit or switch off without that, too, being recorded. Someone outside IT with enough authority, such as the controller or the CFO, receives a report generated from that log each month and matches every change on it to an approved change request. The reviewer follows up on any change that has no match and documents the review, so there is evidence that it happened.

The source of the report is the point. A list of changes prepared by the IT administrator who made them shows only the changes that person chose to list, so reviewing it compensates for nothing.

**Example:** Kodiak Corp.'s only IT administrator installs and configures every change to its accounting system. Each month the system emails its change log directly to the controller, who ties each entry to a request she approved, asks the administrator about any entry without one, and signs and files the log.

<MultipleChoice id="MCQ-ISC-00105">

Bear Co.'s IT department has two employees, and both write changes to Bear's accounting application and move them into production. Bear cannot hire a third IT employee this year. Which of the following controls best compensates for the lack of segregation of duties?

- The two employees review each other's changes before deploying them to production
  > Both reviewers work in IT and both can still deploy whatever they like, so a peer review is not independent and cannot catch a change one of them chose not to show the other.
- The two employees sign an annual statement that they followed the change policy
  > A signed statement is an assertion, not evidence. It would not reveal an unauthorized change.
- [o] The controller ties a system log of production changes to approved requests
  > A detective review by someone outside IT, using the system's own record of every production change, would catch a change that no one approved.
- The external auditor inspects a sample of change tickets at year-end
  > The external auditor's work is not one of Bear's controls, and tickets show only the changes that were ticketed, not the ones that bypassed the process.

When a small IT staff cannot separate writing changes from moving them into production, the compensating control is a detective review performed outside IT. The reviewer, here the controller, works from a log the system itself produces, which the IT employees cannot edit or switch off without a trace, and matches each change to an approved request, following up on any without one. Peer review inside IT, signed statements, and year-end inspection of tickets do none of this.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00106">

Polar Inc.'s only IT administrator makes every change to its accounting system. Each month the administrator lists the changes in a spreadsheet, and the controller checks that each has an approved request. An auditor reperforms the review and finds every listed change approved. What is the main weakness in this control?

- The controller is not independent of the IT function
  > The controller works outside IT, which is what a compensating review needs. Her independence is not the problem.
- [o] The list comes from the person whose changes are reviewed
  > A spreadsheet prepared by the administrator shows only the changes he chose to list. An unauthorized change would simply be left off, so the review cannot catch it.
- The review happens monthly rather than before each deployment
  > A compensating control for a small IT staff is usually detective and performed after the fact. A monthly review is a reasonable frequency.
- The controller lacks the technical knowledge to evaluate each change
  > The reviewer's job is to confirm that each change was authorized, not to evaluate the code, and that does not take programming expertise.

A compensating review is only as good as the population it starts from. The changes should come from a report the system generates from its own log, which the administrator cannot edit, delivered straight to the reviewer. Polar's controller reviews a list the administrator wrote himself, so the clean result of the auditor's reperformance shows only that the listed changes were approved. A change the administrator left off the list would never be seen.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Purpose | Changes must be authorized, tested, documented, segregated, and reversible |
| Tools and documentation | Ticketing, version control, test libraries, build automation, monitoring, baselines, rollback procedures |
| Environments | Development, staging, and production stay separate; developers do not change production |
| Testing | Unit, integration, system, and acceptance testing, plus regression testing |
| Conversion approaches | Direct (highest risk), parallel (lowest risk), pilot, and phased |
| Patch management | Monitor, prioritize, test, schedule, deploy, validate, document |
| Emergency changes | Defined criteria, temporary logged access, and documented approval and testing after the fact |
| Configuration parameters | Baseline the settings, restrict changes, route them through change management, and monitor for drift |
| CI/CD | Independent review before merge, test gates that cannot be bypassed, a protected pipeline, and a full log |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00011 */} **Bear Co.** is replacing its payroll system. Because payroll errors would affect every employee, the HR director wants the lowest-risk conversion approach. Which approach should Bear Co. use, and why?

2. {/* #PRB-ISC-00012 */} **Bear Co.** deploys its accounting application through a CI/CD pipeline that runs automated unit tests only. A developer's change passed the unit tests but contained a calculation error that was not found until month-end close. No one other than the developer reviewed the change. What change control weaknesses does this show?

3. {/* #PRB-ISC-00013 */} During a walkthrough at **Polar Inc.**, you see that the person who developed a change to the inventory module also approved it and deployed it to production. What control deficiency is this?

:::tip[Answers]

1. **Parallel conversion.** Running the old and new payroll systems side by side lets Bear Co. compare results before retiring the old system, and it keeps a fallback if the new system fails.

2. Two weaknesses. **Testing was inadequate:** unit tests check components in isolation and missed a calculation error that integration, system, or acceptance testing would have been designed to catch. **There was no independent authorization:** no one other than the developer reviewed or approved the change before it reached production.

3. A **segregation of duties** deficiency. Developing, approving, and deploying a change should be split among different people so that no one person can put an unauthorized or untested change into production.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00107">

Grizzly Inc. plans to deploy a change on Saturday night that restructures the customer table in its order processing database. The change has been approved, and it passed its tests in staging. Grizzly's change policy requires every change to be reversible. Which of the following documents should Grizzly prepare before the deployment to meet that requirement?

- A baseline configuration showing the server's approved settings
  > A baseline records a system's approved configuration so that later changes can be measured against it. It does not say how to undo this change.
- A system component inventory listing the affected hardware
  > The inventory lists the hardware, software, and configuration items in the environment. It does not set out how to reverse a change.
- A change request describing the change's purpose and risk
  > The change request supports approval, which Grizzly already has. It describes the change, not how to back it out.
- [o] A rollback procedure for restoring the earlier version
  > Rollback procedures set out the steps for reversing a change that causes problems after deployment, which is what makes a change reversible.

A sound process makes every change authorized, tested, documented, segregated, and reversible. Reversibility comes from a rollback procedure prepared before deployment; for a database change like this one, it would typically include a backup taken just before the change and the steps for restoring the earlier structure if the change fails. The other documents serve other purposes: the baseline configuration is the yardstick for later changes, the component inventory lists what exists, and the change request supports approval.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00108">

Polar Inc.'s QA team ran system tests on a change to its billing application in staging, using masked copies of production data, and every test passed. The release manager then promoted the change to production, where invoices failed to print, because production runs a newer version of the database software than staging does. Which of the following weaknesses does this show?

- The change was promoted by the release manager, not the developer
  > Promotion by someone other than the developer is the control the environments are built around, not a weakness.
- [o] The staging environment did not mirror production
  > Staging exists to test changes in conditions that mirror production as closely as possible. A different database version meant the tests could not show how the change would behave in production.
- The test data in staging was masked rather than copied as is
  > Production data should be masked before it is copied into a test environment. The failure came from the database software, not the data.
- The system tests were run by QA staff rather than by users
  > System testing is normally the QA team's job; users take part at acceptance. Who ran the tests did not cause the failure.

Changes move from development to staging to production, and staging is meant to mirror production as closely as possible so that a change that passes there will work in production. Polar's staging ran an older version of the database software, so its clean test results said little about production. Keeping staging's software versions and configuration in step with production fixes the weakness. The other facts describe sound practice: independent promotion, masked test data, and system testing by QA.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00109">

Kodiak Corp. will replace its payroll system over a holiday weekend: the old system is turned off on Friday, and the new system processes the first payroll on Monday. Compared with a parallel conversion, which risk is greater under Kodiak's approach?

- [o] The new system may fail with no old system to fall back on
  > In a direct cutover the old system is gone once the new one goes live, so an error in the new system reaches employees' paychecks with nothing to fall back on.
- Payroll staff must enter every transaction in both systems at once
  > Duplicate entry is a cost of a parallel conversion, in which both systems run on the same work. Kodiak runs only one system at a time.
- Some problems may surface only once the system reaches every location
  > That is a limitation of a pilot conversion, which goes live at one location first. Kodiak switches everything at once.
- Differences between the two systems' results must be reconciled
  > Comparing results is how a parallel conversion catches errors. Under a direct cutover there is no second set of results to compare.

Kodiak is using a direct cutover: the old system is turned off and the new one goes live at once. It is the cheapest approach and the riskiest, because if the new system fails or produces wrong results, there is nothing to fall back on and nothing to compare its output with. A parallel conversion costs more, since both systems run on the same work and their results must be compared, but it keeps the old system as a fallback, which is why it suits systems such as payroll, where an error affects every employee.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00110">

Attackers are exploiting a critical vulnerability in Bear Co.'s web servers. Under Bear's emergency change policy, the on-call manager approves the vendor's patch by phone, and IT deploys it after a brief test. A scan the next morning confirms that it installed on every server. What does a sound policy still require?

- No further steps, since emergency changes are exempt from review
  > Emergency status shortens the process but does not remove it. An emergency route with no follow-up would be a back door around the controls.
- Removal of the patch until it completes the normal testing cycle
  > Removing the patch would reopen a vulnerability that attackers are exploiting. The remaining testing is done after the fact, with the patch left in place.
- [o] Documentation, testing, and formal approval after the fact
  > Even when an exploited vulnerability justifies the emergency process, the change must be documented, tested, and formally approved within a set period, and reviewed to confirm that it was a genuine emergency.
- Written certification from the vendor that the patch is safe
  > A vendor's assurance is not one of Bear's change controls and does not replace Bear's own documentation, testing, and approval.

A critical vulnerability that attackers are already exploiting may justify the emergency change process, which shortens testing before deployment. The emergency policy then requires the change to be documented, tested, and formally approved after the fact within a set period, such as the next business day, with a review of whether it was a genuine emergency. The next-morning scan is the validation step of patch management; it confirms the installation but does not replace the after-the-fact approval and review.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00111">

Panda Industries' monitoring tool compares the live settings of its ERP system with the approved baseline configuration each week. This week it reports three differences:

| Setting | Baseline | Live | Change Request |
|---|---|---|---|
| Three-way match tolerance | 2% | 5% | Approved; baseline not yet updated |
| Duplicate invoice check | On | Off | None |
| Failed sign-ins before lockout | 5 | 10 | None |

How many of the differences are unauthorized changes?

- 0
  > This treats every difference as harmless drift, which defeats the purpose of the comparison. A difference with no approved change request is an unauthorized change.
- 1
  > This counts only the duplicate invoice check. Password and lockout rules are configuration parameters too, and the lockout change has no approved request.
- [o] 2
  > The duplicate invoice check and the lockout threshold were changed with no approved request. The tolerance change was approved; only the baseline is out of date.
- 3
  > The tolerance change has an approved request, so it was authorized. The baseline needs updating, but the change itself is not an exception.

Configuration parameters include match tolerances, approval thresholds, password and lockout rules, and which checks are switched on, and every change to them should go through change management. Comparing the live settings with the baseline flags every difference, and tracing each to an approved change request separates authorized changes from unauthorized ones. Two of Panda's three differences have no approved request. The approved tolerance change shows a smaller problem: the baseline should be updated when an approved change alters a setting, or the comparison will keep flagging it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00112">

A programmer's change to Grizzly Inc.'s interest calculation passed every test, and the business owner accepted it. It also moves fractions of a cent from each customer's interest to an account the programmer controls, amounts too small for the tests to flag. Which of the following is most likely to detect such code before deployment?

- Acceptance criteria agreed in advance with the business owner
  > Acceptance criteria say what the change must do. The change met them; the extra lines do something no criterion asks about.
- Restriction of production access to the release manager
  > The release manager would deploy the change as approved, hidden lines and all. Access restrictions stop unauthorized deployment, not unauthorized code inside an approved change.
- Monitoring of the application's logs after deployment
  > Monitoring watches the system once the change is live, so it cannot detect the code before deployment, and the transfers are built to look routine.
- [o] Review of the code by someone other than the programmer
  > An independent code review reads what the code actually does, so it can find logic that no test was designed to look for.

Tests confirm that a change does what it is supposed to do. They rarely reveal something extra that it also does, especially when the extra effect is designed to stay below notice. That is why change control policies include code review by someone other than the developer: a reviewer reading the change can see lines that have nothing to do with the requested interest calculation. Acceptance criteria, access restrictions, and monitoring each address other risks.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00113">

Polar Inc. uses continuous deployment: any change that passes the pipeline's automated tests is released to production with no manual release step. An auditor wants to confirm that someone other than a change's author authorizes it before it reaches production. Where should the auditor expect that authorization to occur?

- In a weekly meeting that approves the changes already deployed
  > Approval after deployment does not authorize a change before it reaches production. In continuous deployment, a change can be live within minutes of passing the tests.
- [o] When the code is merged, by a reviewer other than its author
  > With no manual release step, authorization moves earlier: the repository blocks a merge until someone other than the author has reviewed and approved the change.
- At release, when operations staff press the deployment button
  > Continuous deployment has no such button. Code that passes the automated tests is released without anyone pressing one.
- In the automated tests, which approve every change that passes
  > Automated tests are gates that stop failing changes. They check that the code works, not that an independent person approved it.

Continuous integration and continuous deployment keep the control objectives but move the controls into the pipeline. With no manual release step, independent authorization happens when the code is merged: the repository is set so that a change cannot be merged into the main branch until someone other than its author has reviewed and approved it. The auditor would inspect those repository settings, confirm that no one can bypass them, and check that the automated tests act as gates that cannot be skipped.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00114">

As Bear Co.'s emergency change policy provides, the on-call manager approved a fix to a failed month-end interface by phone on a Sunday, the developer deployed it using a temporary, logged emergency account, and test results and formal approval were added to the ticket the next morning. In a walkthrough, how should an auditor evaluate the developer's deployment?

- [o] No deviation, because the policy grants emergency access this way
  > The walkthrough compares what happened with the documented policy. Bear's policy gives the developer temporary, logged access in an emergency, and every step was followed.
- A deviation, because developers may never deploy changes to production
  > Developers should not have standing access to production, but a sound emergency policy grants temporary, logged access for genuine emergencies, which is what happened here.
- A deviation, because the emergency account was used on a weekend
  > Emergencies do not keep business hours. The account's use was approved and logged, whatever the day.
- A design deficiency, because approval must be written before deployment
  > A sound emergency policy allows approval by phone, followed by formal approval after the fact, because an emergency cannot wait for written sign-offs.

A walkthrough follows one change through the process and compares what is observed with the documented policy. For normal changes, deployment by someone other than the developer is the rule. The emergency process is the designed exception: it grants temporary, logged access through an emergency account and requires documentation, testing, and formal approval after the fact. Bear's change followed each step, so the walkthrough shows no deviation. The auditor would still confirm that the failure was a genuine emergency and that the emergency account's activity log matches the ticket.

</MultipleChoice>
