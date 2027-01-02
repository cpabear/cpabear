---
uid: isc-change-management
description: "Change management: environments, testing, conversion approaches, patches, and emergency changes. Free ISC chapter with practice questions."
---

# Change Management

<Picture name="jenga-system" />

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

<Picture name="open-gate" />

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

<Picture name="notes-check" />

These records are also the auditor's evidence, and the direction of a test matters. Ticketing records show the changes someone asked for; version control history and the production system's own change logs show the changes that were actually made. Selecting tickets and tracing each one to production shows whether ticketed changes were approved and tested, but it can never find a change that skipped the ticketing system. To find those, start from the system's record of changes and trace each one back to an approved ticket.

```drawing
id: FIG-ISC-00021
# Only the system's own log shows the missing ticket
text: Five changes in the system's own log, which lists every change that was made, each traced to an approved ticket. Four lead to a ticket, and one leads to none. A test that starts from the tickets, which list the changes that were asked for, could never find that one.
slide: isc/3.2/back
svg h=350
<picture name="code-screen" x="680" y="126" width="126" height="126" />
<path d="M680 136V198" fill="none" stroke="var(--road)" stroke-width="3" />
<picture name="ticket" x="680" y="332" width="126" height="126" />
<picture name="code-screen" x="900" y="126" width="126" height="126" />
<path d="M900 136V198" fill="none" stroke="var(--road)" stroke-width="3" />
<picture name="ticket" x="900" y="332" width="126" height="126" />
<picture name="code-screen" x="1120" y="126" width="126" height="126" />
<path d="M1120 136V198" fill="none" stroke="var(--road)" stroke-width="3" />
<picture name="ticket" x="1120" y="332" width="126" height="126" />
<picture name="code-screen" x="1340" y="126" width="126" height="126" />
<path d="M1340 136V198" fill="none" stroke="var(--green)" stroke-width="4" stroke-dasharray="12 10" />
<picture name="code-screen" x="1560" y="126" width="126" height="126" />
<path d="M1560 136V198" fill="none" stroke="var(--road)" stroke-width="3" />
<picture name="ticket" x="1560" y="332" width="126" height="126" />
<text x="0" y="56" font-weight="500">The system&apos;s own log</text>
<text class="ax" x="0" y="102">Every change that was made</text>
<text x="0" y="262" font-weight="500">Approved tickets</text>
<text class="ax" x="0" y="308">Every change that was asked for</text>
<text x="1340" y="284" text-anchor="middle" font-weight="500" fill="var(--green-text)">No ticket</text>
[phone]
svg h=520 w=760
<picture name="code-screen" x="62" y="218" width="118" height="118" />
<path d="M62 228V280" fill="none" stroke="var(--road)" stroke-width="3" />
<picture name="ticket" x="62" y="406" width="118" height="118" />
<picture name="code-screen" x="221" y="218" width="118" height="118" />
<path d="M221 228V280" fill="none" stroke="var(--road)" stroke-width="3" />
<picture name="ticket" x="221" y="406" width="118" height="118" />
<picture name="code-screen" x="380" y="218" width="118" height="118" />
<path d="M380 228V280" fill="none" stroke="var(--road)" stroke-width="3" />
<picture name="ticket" x="380" y="406" width="118" height="118" />
<picture name="code-screen" x="539" y="218" width="118" height="118" />
<path d="M539 228V280" fill="none" stroke="var(--green)" stroke-width="4" stroke-dasharray="12 10" />
<picture name="code-screen" x="698" y="218" width="118" height="118" />
<path d="M698 228V280" fill="none" stroke="var(--road)" stroke-width="3" />
<picture name="ticket" x="698" y="406" width="118" height="118" />
<text x="0" y="32" font-weight="500">The system&apos;s own log</text>
<text class="ax" x="0" y="78">Every change that was made</text>
<text x="539" y="360" text-anchor="middle" font-weight="500" fill="var(--green-text)">No ticket</text>
<text x="0" y="462" font-weight="500">Approved tickets</text>
<text class="ax" x="0" y="508">Every change that was asked for</text>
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
%% FIG-ISC-00022
graph LR
    A["Development"] -->|"Code complete"| B["Staging"]
    B -->|"Tested and<br/>approved"| C["Production"]
```

Keeping these environments separate is a control in its own right. Developers should not be able to change production directly; changes should move from development to staging to production through a controlled promotion step performed by someone other than the developer. Production data should not be copied into development or test environments unless it has been masked or anonymized.

<Picture name="test-kitchen-first" />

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

```drawing
id: FIG-ISC-00447
# The same person stands at both ends
text: Writes it: Programmer. Tests it: QA team. Approves it: IT manager. Moves it live: The same programmer.
cards h=180
- ![brown-admin] Writes it ;; Programmer
- ![polar-clerk] Tests it ;; QA team
- ![panda-manager] Approves it ;; IT manager
- ![brown-admin] __=yellow Moves it live__ ;; The same programmer
```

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

Because regression tests repeat cases whose right answers are already known, a computer can run them, and many organizations run the whole library automatically after every change.

No level of testing finds what nobody thought to test for. Suppose a developer adds a line that pays one account a little extra. Every test can pass, because no test looks for that line. The control for hidden code is a **code review**: someone other than the author reads the lines that changed and asks what each one is for.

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

```drawing
id: FIG-ISC-00448
# Regression tests go back over what did not change
text: What changed: Sales tax calculation. What is tested again: Invoice numbering; Discounts; Credit memos.
buckets
- What changed
  - Sales tax calculation
- __What is tested again__
  - Invoice numbering
  - Discounts
  - Credit memos
```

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

```drawing
id: FIG-ISC-00449
# The module works alone, so now the handoffs are tested
text: Sales tax module: Already tested on its own: Accounts receivable: Did the right tax arrive?; General ledger: Did the right tax arrive?.
tree
- Sales tax module ;; Already tested on its own
  - Accounts receivable ;; Did the right tax arrive?
  - General ledger ;; Did the right tax arrive?
```

</MultipleChoice>

### Acceptance Criteria and User Sign-Off {/* #acceptance-criteria-and-user-sign-off */}

<Picture name="owner-signs-off" />

Each level of testing has a natural owner. Developers run unit tests on their own code, a quality assurance (QA) or test team runs integration and system testing, and the users or the business owner of the system run acceptance testing, usually called **user acceptance testing (UAT)**. The owner matters most at the last step. Acceptance testing asks whether the change does what the business needs, and only the people who asked for the change can answer that. An IT employee who signs off on acceptance is grading IT's own work.

UAT is measured against **acceptance criteria**: the conditions a change must meet, agreed with the business owner when the change is requested, before anyone builds it. Criteria set in advance keep the test honest, because criteria written afterward tend to describe whatever was built. A good criterion can be answered with a yes or a no. "The order page should be fast" cannot, because nobody has said how fast, while "the order page opens within 2 seconds" can. When the tests pass, the business owner signs off that the criteria were met, and the sign-off and the test results are kept with the change ticket. That record is the evidence an auditor inspects when testing the acceptance criteria policy.

**Example:** Grizzly Inc. asks for a change so that its billing system gives a 2% discount only on invoices paid within 10 days. When the request is approved, the billing manager writes the acceptance criteria in the ticket: an invoice paid on day 10 gets the discount, an invoice paid on day 11 does not, and the discount posts to the sales discounts account. After the QA team's system tests pass, the billing staff run those cases in staging, and the billing manager records the acceptance in the ticket.

```drawing
id: FIG-ISC-00023
# The people who asked for the change test it last
text: The four levels of testing in order, with who runs each. Developers run unit tests on their own code. The quality assurance (QA) team runs integration and system testing. The users who asked for the change run acceptance testing, the last step, because only they can say whether it does what the business needs.
slide: isc/3.1/strip
svg h=370
<trail y="220" stops="210, 630, 1050, 1470" />
<picture name="software-code-sprint" x="210" y="160" width="160" height="160" />
<text x="210" y="308" text-anchor="middle" font-weight="500">Unit testing</text>
<text class="ax" x="210" y="356" text-anchor="middle">Developers</text>
<picture name="puzzle-fit" x="630" y="160" width="160" height="160" />
<text x="630" y="308" text-anchor="middle" font-weight="500">Integration testing</text>
<text class="ax" x="630" y="356" text-anchor="middle">The QA team</text>
<picture name="robot-test" x="1050" y="160" width="160" height="160" />
<text x="1050" y="308" text-anchor="middle" font-weight="500">System testing</text>
<text class="ax" x="1050" y="356" text-anchor="middle">The QA team</text>
<picture name="client-visit" x="1470" y="160" width="160" height="160" />
<text x="1470" y="308" text-anchor="middle" font-weight="500" fill="var(--green-text)">Acceptance testing</text>
<text class="ax" x="1470" y="356" text-anchor="middle">The users who asked</text>
[phone]
svg h=565 w=760
<path d="M54 116V140" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M54 264V288" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M54 412V436" fill="none" stroke="var(--line)" stroke-width="4" />
<picture name="software-code-sprint" x="54" y="108" width="108" height="108" />
<text x="132" y="61" font-weight="500">Unit testing</text>
<text class="ax" x="132" y="107">Developers</text>
<picture name="puzzle-fit" x="54" y="256" width="108" height="108" />
<text x="132" y="209" font-weight="500">Integration testing</text>
<text class="ax" x="132" y="255">The QA team</text>
<picture name="robot-test" x="54" y="404" width="108" height="108" />
<text x="132" y="357" font-weight="500">System testing</text>
<text class="ax" x="132" y="403">The QA team</text>
<picture name="client-visit" x="54" y="552" width="108" height="108" />
<text x="132" y="505" font-weight="500" fill="var(--green-text)">Acceptance testing</text>
<text class="ax" x="132" y="551">The users who asked</text>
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

```drawing
id: FIG-ISC-00450
# The last test never reached the payroll department
text: A table. Unit, Who should run it: Developer; Who ran it: Developer. Integration and system, Who should run it: QA team; Who ran it: QA team. Acceptance, Who should run it: Payroll users; Who ran it: IT project manager.
table Level | Who should run it | Who ran it
- Unit | Developer | Developer
- Integration and system | QA team | QA team
- Acceptance | Payroll users | __=yellow IT project manager__
[phone]
table Level | Should run it | Ran it
- Unit | Developer | Developer
- Integration | QA team | QA team
- System | QA team | QA team
- Acceptance | Payroll users | __=yellow Project manager__
```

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
id: FIG-ISC-00024
# Four ways to move from the old system to the new
text: The old system in gray and the new one in green, over time. Direct: the old system stops and the new one starts at once. Parallel: the new system starts while the old one still runs, and the old one stops later. Pilot: one location changes over first, and the others later. Phased: the modules change over one at a time.
svg h=556
<text class="ax" x="500" y="30">Old system</text>
<text x="1680" y="30" text-anchor="end" fill="var(--green-text)">New system</text>
<text x="0" y="98" font-weight="500">Direct</text>
<text class="ax" x="0" y="144">All at once</text>
<bar x="500" y="64" width="576" height="88" class="gray" />
<bar x="1090" y="64" width="590" height="88" class="green" />
<text x="0" y="230" font-weight="500">Parallel</text>
<text class="ax" x="0" y="276">Both run for a while</text>
<bar x="500" y="196" width="836" height="38" class="gray" />
<bar x="925" y="246" width="755" height="38" class="green" />
<text x="0" y="362" font-weight="500">Pilot</text>
<text class="ax" x="0" y="408">One location goes first</text>
<bar x="500" y="328" width="411" height="38" class="gray" />
<bar x="925" y="328" width="755" height="38" class="green" />
<bar x="500" y="378" width="836" height="38" class="gray" />
<bar x="1350" y="378" width="330" height="38" class="green" />
<text x="0" y="494" font-weight="500">Phased</text>
<text class="ax" x="0" y="540">One module at a time</text>
<bar x="500" y="460" width="281" height="24" class="gray" />
<bar x="795" y="460" width="885" height="24" class="green" />
<bar x="500" y="492" width="576" height="24" class="gray" />
<bar x="1090" y="492" width="590" height="24" class="green" />
<bar x="500" y="524" width="871" height="24" class="gray" />
<bar x="1385" y="524" width="295" height="24" class="green" />
[phone]
svg h=764 w=760
<text x="0" y="34" font-weight="500">Direct</text>
<text class="ax" x="760" y="34" text-anchor="end">All at once</text>
<bar x="0" y="58" width="366" height="88" class="gray" />
<bar x="380" y="58" width="380" height="88" class="green" />
<text x="0" y="238" font-weight="500">Parallel</text>
<text class="ax" x="760" y="238" text-anchor="end">Both run for a while</text>
<bar x="0" y="262" width="533" height="38" class="gray" />
<bar x="274" y="312" width="486" height="38" class="green" />
<text x="0" y="442" font-weight="500">Pilot</text>
<text class="ax" x="760" y="442" text-anchor="end">One location goes first</text>
<bar x="0" y="466" width="260" height="38" class="gray" />
<bar x="274" y="466" width="486" height="38" class="green" />
<bar x="0" y="516" width="533" height="38" class="gray" />
<bar x="547" y="516" width="213" height="38" class="green" />
<text x="0" y="646" font-weight="500">Phased</text>
<text class="ax" x="760" y="646" text-anchor="end">One module at a time</text>
<bar x="0" y="670" width="176" height="24" class="gray" />
<bar x="190" y="670" width="570" height="24" class="green" />
<bar x="0" y="702" width="366" height="24" class="gray" />
<bar x="380" y="702" width="380" height="24" class="green" />
<bar x="0" y="734" width="556" height="24" class="gray" />
<bar x="570" y="734" width="190" height="24" class="green" />
small Gray is the old system, green is the new one.
```

The table does not settle every case. Three points help in choosing:

- **Direct can be the only choice.** Some systems cannot run beside the ones they replace. The protection then has to come before the cutover: testing the new system under the amount of work it will really have, and writing down how the company would go back and who decides.
- **In a parallel run, a difference is a question.** It says that one of the two systems is wrong, and it may be the old one. Someone has to explain each difference before the old system is retired.
- **A pilot teaches most in a typical location.** The smallest office is the easiest to start with, but an office that handles a bit of everything meets the problems that the others will have. Even then, a pilot does not show how the system copes with every location at once.

The British bank TSB shows what can go wrong when most of the move happens in one event. In April 2018, it moved its customers to a new platform. The data itself arrived, but the platform had technical failures at once, which disrupted branch, telephone, online, and mobile banking, and the bank did not return to business as usual until December. In 2022, [two regulators fined it £48.65 million](https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings). The [regulator's final notice](https://www.fca.org.uk/publication/final-notices/tsb-bank-plc-2022.pdf) says that going back to the old system was essentially impossible, and that a test of the new online and mobile channels had been cut back. The full test would probably have found the problem.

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

<Picture name="old-cards" />

Whatever the approach, converting to a new system means moving data into it: master files such as customers, vendors, and employees, and the open balances and transactions the business still needs. Records lost, altered, or duplicated on the way in corrupt the new system from its first day, so the move needs controls of its own.

Before the move, the old data is cleaned: duplicate and obsolete records are removed and known errors fixed, so problems are not carried over. During the move, the team compares control totals from the old system with the same totals computed in the new one, as with batch controls over any input. A **record count** that differs means records were dropped or duplicated. If the count agrees but the **dollar total** differs, amounts were altered. If both agree but a **hash total** differs (the sum of a field with no meaning as a total, such as customer numbers), identifying fields were changed. Before go-live, the business owners reconcile key balances, such as the old system's closing trial balance and subledger totals, to the new system's opening balances and sign off on the conversion. The old data is kept, read-only, so converted records can be checked later.

<Picture name="after-the-move-in" />

The work does not end at go-live. A **post-implementation review**, held a few months later, asks whether the new system meets the objectives in its business case, whether its controls work as designed, and what the project can teach the next one.

**Example:** Bear Co. converts 4,800 open receivable invoices totaling \$2,150,000. The new system shows 4,800 invoices totaling \$2,150,000, but the hash total of customer numbers differs. No invoice was lost and no amount changed, but some invoices now carry the wrong customer number, so Bear cannot sign off on the conversion until they are found and corrected.

When only the dollar total differs, the size of the difference can be a clue. A difference that divides evenly by 9 often means that two digits traded places, a **transposition error**: a bill for \$1,240 that arrives as \$2,140 puts the total off by \$900.

Matching totals are strong evidence, but not proof. If two invoices arrive with each other's customer numbers, the count, the dollars, and the hash total all stay the same. So the team also compares the records themselves, one by one, either all of them by computer or a sample.

```drawing
id: FIG-ISC-00794
# Every total agrees, and both customer numbers are wrong
text: Two invoices before and after the move. Invoice 501, for $400, goes from customer 12 to customer 37. Invoice 502, for $650, goes from customer 37 to customer 12. The dollars still add up to $1,050, and the customer numbers still add up to 49.
table Invoice | Dollars | Before | After
- 501 | $400 | 12 | __=yellow 37__
- 502 | $650 | 37 | __=yellow 12__
- (total) Total | $1,050 | 49 | 49
```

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

```drawing
id: FIG-ISC-00451
# Two totals match, so the trouble is in the amounts
text: Questions in order. Do the invoice counts match? If no: Invoices lost or added. Do the totals of vendor numbers match? If no: Wrong vendor numbers. Do the dollar totals match? If no: Some amounts altered. At the end: The invoices arrived intact.
fork
- Do the invoice counts match? | No > Invoices lost or added
- Do the totals of vendor numbers match? | No > Wrong vendor numbers
- Do the dollar totals match? | No > __Some amounts altered__
- (end) The invoices arrived intact
```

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

Validating is the step that gets skipped. A patching tool reports what it sent, which is not the same as what was installed, so the team compares the computers that have the patch with the inventory of all its computers before it closes the ticket.

**Example:** Moon Bear Clinics sends a patch to all 80 of its computers on a Monday night. On Tuesday morning, 75 have it. Four laptops were switched off, and one old computer, which runs an X-ray machine, cannot take it. If the clinic had closed the ticket on Monday night, four laptops would still have the vulnerability and nobody would know. The X-ray computer needs the treatment described in the next section.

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

```drawing
id: FIG-ISC-00452
# The ticket was closed one step too early
text: A timeline. Watch: Vendor advisories. Rank: Each patch. Test: In staging. Deploy: To 40 servers. Validate: Skipped: 6 failures missed. Close: The ticket.
timeline 0..5
- 0 w=250 Watch ;; Vendor advisories
- 1 w=250 Rank ;; Each patch
- 2 w=250 Test ;; In staging
- 3 w=250 Deploy ;; To 40 servers
- 4 w=270 __=yellow Validate__ ;; Skipped: 6 failures missed
- 5 w=250 Close ;; The ticket
```

</MultipleChoice>

### When a Patch Cannot Be Applied {/* #when-a-patch-cannot-be-applied */}

<Picture name="old-computer" />

Sometimes the normal process cannot finish. The vendor may have stopped supporting the software, so no patch will ever come. A patch may break an application the business depends on. Or a medical device or factory controller may be certified by its maker only in its current configuration. Leaving the system exposed and saying nothing is not an acceptable answer. Neither is a patch from an unofficial source, which could be an attack itself.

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

```drawing
id: FIG-ISC-00453
# The exception lasts only as long as the computer
text: A timeline. Today: No patch will come. In about a year: Replaced, and the exception ends. A period: Isolated, restricted, and closely monitored.
timeline 0..12
- 0 w=420 Today ;; No patch will come
- 12 w=420 In about a year ;; Replaced, and the exception ends
- span green 0..12 Isolated, restricted, and closely monitored
```

</MultipleChoice>

---

## Emergency Changes {/* #emergency-changes */}

<Picture name="night-repair-crew" />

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

<Picture name="three-folders" />

Emergency changes are one of three categories that many organizations use, following the ITIL service management framework, to match the review a change gets to its risk. A **normal change** follows the full process described in this chapter: it is requested, assessed, approved, tested, and scheduled. Higher-risk normal changes often go to a **change advisory board (CAB)**, a group drawn from IT operations, security, development, and the business areas affected, which weighs the change's risk, timing, and effect on other systems before it is authorized. An **emergency change** takes the expedited route described above.

A **standard change** is a low-risk change that is made often, follows a documented procedure, and has a known outcome, such as adding storage to a virtual server or installing a vendor's routine anti-malware signature updates. Management assesses and approves each type of standard change once, in advance, and lists it in a catalog. Each instance is then pre-authorized: it is still logged in a ticket and must follow the documented procedure, but it needs no approval of its own.

Pre-authorization changes the auditor's question. A standard change with no individual approval is not an exception if its type is in the approved catalog and its documented procedure was followed. It is an exception if the change did not qualify, such as a change to the three-way match tolerance logged as "standard" to avoid review. When testing, the auditor inspects the approval of the catalog itself, then checks each sampled standard change against it.

```drawing
id: FIG-ISC-00025
# Approval comes once, each time, or afterward
text: When three kinds of change are approved, with a badge for an approval and a rocket for a change that goes live. A standard change needs one approval of its type, in advance, and then each instance goes live without its own. A normal change is approved each time before it goes live. An emergency change goes live first, and its formal approval follows within a set period, such as the next business day.
svg h=510
<text x="0" y="44" font-weight="500">Standard change</text>
<text class="ax" x="0" y="92"><tspan x="0">Its type is approved once,</tspan><tspan x="0" dy="44">in advance</tspan></text>
<picture name="approval-seal" x="720" y="138" width="128" height="128" />
<picture name="rocket-ship" x="945" y="138" width="128" height="128" />
<picture name="rocket-ship" x="1170" y="138" width="128" height="128" />
<picture name="rocket-ship" x="1395" y="138" width="128" height="128" />
<picture name="rocket-ship" x="1620" y="138" width="128" height="128" />
<text x="0" y="220" font-weight="500">Normal change</text>
<text class="ax" x="0" y="268"><tspan x="0">Each one is approved</tspan><tspan x="0" dy="44">before it goes live</tspan></text>
<picture name="approval-seal" x="720" y="314" width="128" height="128" />
<picture name="rocket-ship" x="945" y="314" width="128" height="128" />
<picture name="approval-seal" x="1395" y="314" width="128" height="128" />
<picture name="rocket-ship" x="1620" y="314" width="128" height="128" />
<text x="0" y="396" font-weight="500">Emergency change</text>
<text class="ax" x="0" y="444"><tspan x="0">Formal approval follows,</tspan><tspan x="0" dy="44">often the next business day</tspan></text>
<picture name="rocket-ship" x="720" y="490" width="128" height="128" />
<picture name="approval-seal" x="945" y="490" width="128" height="128" />
small A seal is an approval, a rocket a change that goes live.
[phone]
svg h=882 w=760
<text x="0" y="34" font-weight="500">Standard change</text>
<text class="ax" x="0" y="82"><tspan x="0">Its type is approved once,</tspan><tspan x="0" dy="44">in advance</tspan></text>
<picture name="approval-seal" x="60" y="265" width="118" height="118" />
<picture name="rocket-ship" x="210" y="265" width="118" height="118" />
<picture name="rocket-ship" x="360" y="265" width="118" height="118" />
<picture name="rocket-ship" x="510" y="265" width="118" height="118" />
<picture name="rocket-ship" x="660" y="265" width="118" height="118" />
<text x="0" y="340" font-weight="500">Normal change</text>
<text class="ax" x="0" y="388"><tspan x="0">Each one is approved</tspan><tspan x="0" dy="44">before it goes live</tspan></text>
<picture name="approval-seal" x="60" y="571" width="118" height="118" />
<picture name="rocket-ship" x="210" y="571" width="118" height="118" />
<picture name="approval-seal" x="510" y="571" width="118" height="118" />
<picture name="rocket-ship" x="660" y="571" width="118" height="118" />
<text x="0" y="646" font-weight="500">Emergency change</text>
<text class="ax" x="0" y="694"><tspan x="0">Formal approval follows,</tspan><tspan x="0" dy="44">often the next business day</tspan></text>
<picture name="rocket-ship" x="60" y="877" width="118" height="118" />
<picture name="approval-seal" x="210" y="877" width="118" height="118" />
small A seal is an approval, a rocket a change that goes live.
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

<Picture name="system-setup" />

Much of a system's behavior is controlled not by code but by **configuration parameters**: settings chosen when the software is installed and adjusted afterward. In an ERP system these include the tolerance allowed in a three-way match, the dollar threshold that requires a second approval, password length and lockout rules, and which fields are mandatory. Changing one setting can switch a control on or off for every transaction, whether the software was developed in-house or bought from a vendor.

The blueprint asks you to test controls over how these parameters are **selected, implemented, maintained, and monitored**. A sound design documents the approved settings in a baseline configuration, restricts who can change them, routes every change through the change management process, and periodically compares the live settings with the baseline (often with an automated tool that flags differences). To test the design and implementation, you would inspect the documented baseline, inspect the system's access settings to see who can change parameters, compare a sample of live settings with the baseline, and trace a recent parameter change back to an approved change request.

**Example:** **Bear Co.**'s ERP system is supposed to block payment of any invoice that differs from its purchase order by more than 2%. The auditor finds the tolerance set at 20%, changed six months ago by an administrator with no change ticket. The control over configuration parameters failed, and every payment since then went through a much weaker match than management intended.

Resetting the tolerance to 2% is only the first step. The control did not work as intended for six months, so Bear also has to look at every invoice paid in that time that was more than 2% off and recover what it overpaid. The auditor does not need to know why the administrator changed the setting to report the deviation.

A percentage alone can also let large differences through: 2% of a \$90,000 invoice is \$1,800. Many companies therefore set two limits, such as 2% or \$500, whichever is less.

Testing an automated control like this one takes few cases, because a computer treats the same case the same way every time. The auditor can enter one invoice within the tolerance, which should be paid, and one outside it, which should stop. That result holds for the whole period only if the setting did not change, so the auditor also inspects the history of changes to it.

```drawing
id: FIG-ISC-00026
# One setting went from 2% to 20% with no ticket
text: The difference from the purchase order that Bear Co.'s ERP system lets through before it blocks a payment. The approved limit is 2%. Six months ago an administrator changed the setting to 20% with no change ticket, and it has stayed there until today.
slide: isc/3.5/dots
svg h=346
<path d="M840 240H1680" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="14 12" />
<path d="M0 240H840V10H1680" fill="none" stroke="var(--green)" stroke-width="6" />
<path d="M0 276H1680" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M840 268V284" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="0" y="216" font-weight="500">2%, the approved limit</text>
<text x="872" y="60" font-weight="500" fill="var(--green-text)">20%, set by an administrator</text>
<text class="ax" x="840" y="330" text-anchor="middle">Six months ago</text>
<text class="ax" x="1680" y="330" text-anchor="end">Today</text>
[phone]
svg h=346 w=760
<path d="M330 240H760" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="14 12" />
<path d="M0 240H330V10H760" fill="none" stroke="var(--green)" stroke-width="6" />
<path d="M0 276H760" fill="none" stroke="var(--text)" stroke-width="3" />
<path d="M330 268V284" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="0" y="216" font-weight="500">2%, approved</text>
<text x="354" y="60" font-weight="500" fill="var(--green-text)">20%, the live setting</text>
<text class="ax" x="330" y="330" text-anchor="middle">Six months ago</text>
<text class="ax" x="760" y="330" text-anchor="end">Today</text>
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

<Picture name="software-box" />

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

For each sampled change, compare dates and not only signatures. If a change went live on April 8 and was approved on April 13, it ran for five days without authorization. The late approval shows only that the approver knows about the change now, so it is an exception unless the change qualified as an emergency and followed the emergency policy.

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

```drawing
id: FIG-ISC-00454
# Live before anyone had approved it
text: A timeline. Passes its tests: In staging. Deployed. Approved: Two to five days later. A period: Live with no approval.
timeline 0..7
- 0 w=380 Passes its tests ;; In staging
- 2 w=380 Deployed
- 7 w=380 Approved ;; Two to five days later
- span green 2..7 Live with no approval
```

</MultipleChoice>

### Continuous Integration and Continuous Deployment (CI/CD) {/* #continuous-integration-and-continuous-deployment-cicd */}

<Picture name="bread-line-quality-gate" />

Many organizations now use **continuous integration (CI)**, in which developers merge code into a shared repository frequently and each merge triggers automated builds and tests, and **continuous deployment (CD)**, in which code that passes the automated tests is released to production automatically. Changes may go live many times a day with no person pressing a button. The letters CD can also stand for **continuous delivery**, in which the tested code is always ready to go live but a person still decides when to release it. Ask which one a company means, because the answer says where to look for the approval.

The control objectives do not change, but the controls move into the pipeline:

- **Authorization moves earlier.** With no manual release step, approval usually happens when the code is merged: the repository is set so that a change cannot be merged until someone other than the author has reviewed and approved it.
- **Automated tests become gates.** The pipeline must stop any change that fails a required test, and no one should be able to skip a gate.
- **The pipeline itself is protected.** Whoever can edit the pipeline's configuration can remove its gates, so changes to the pipeline need the same control as changes to code.
- **The trail is complete.** The pipeline should log every build, test result, approval, and deployment.

**Example:** **Illini Security** runs automated unit and integration tests on every commit and deploys automatically when they pass. That design can be acceptable. The deficiency the auditor finds is that developers can merge their own code into the main branch without anyone else's review, so no independent person authorizes any change before it reaches production.

```drawing
id: FIG-ISC-00027
# Every test passed, but nobody else saw the code
text: Illini Security's pipeline in four steps. A developer writes the code, then merges it into the main branch with no review by anyone else, which is the deficiency. Automated tests run on every commit, and the change is deployed to production automatically when they pass. So no independent person authorizes any change before it is live.
slide: isc/3.4/gates
svg h=416
<trail y="220" stops="210, 630, 1050, 1470" />
<picture name="code-screen" x="210" y="160" width="160" height="160" />
<text x="210" y="308" text-anchor="middle" font-weight="500">Written</text>
<text class="ax" x="210" y="356" text-anchor="middle">By a developer</text>
<picture name="open-door" x="630" y="160" width="160" height="160" />
<text x="630" y="308" text-anchor="middle" font-weight="500" fill="var(--green-text)">Merged</text>
<text class="ax" x="630" y="356" text-anchor="middle"><tspan x="630">With no review by</tspan><tspan x="630" dy="46">anyone else</tspan></text>
<picture name="robot-test" x="1050" y="160" width="160" height="160" />
<text x="1050" y="308" text-anchor="middle" font-weight="500">Tested</text>
<text class="ax" x="1050" y="356" text-anchor="middle"><tspan x="1050">Automatically, on</tspan><tspan x="1050" dy="46">every commit</tspan></text>
<picture name="rocket-ship" x="1470" y="160" width="160" height="160" />
<text x="1470" y="308" text-anchor="middle" font-weight="500">Live</text>
<text class="ax" x="1470" y="356" text-anchor="middle"><tspan x="1470">Deployed when the</tspan><tspan x="1470" dy="46">tests pass</tspan></text>
[phone]
svg h=565 w=760
<path d="M54 116V140" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M54 264V288" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M54 412V436" fill="none" stroke="var(--line)" stroke-width="4" />
<picture name="code-screen" x="54" y="108" width="108" height="108" />
<text x="132" y="61" font-weight="500">Written</text>
<text class="ax" x="132" y="107">By a developer</text>
<picture name="open-door" x="54" y="256" width="108" height="108" />
<text x="132" y="209" font-weight="500" fill="var(--green-text)">Merged</text>
<text class="ax" x="132" y="255">With no review by anyone else</text>
<picture name="robot-test" x="54" y="404" width="108" height="108" />
<text x="132" y="357" font-weight="500">Tested</text>
<text class="ax" x="132" y="403">Automatically, on every commit</text>
<picture name="rocket-ship" x="54" y="552" width="108" height="108" />
<text x="132" y="505" font-weight="500">Live</text>
<text class="ax" x="132" y="551">Deployed when the tests pass</text>
```

To test a pipeline's gates, the auditor does four things:

1. **Tries each gate.** A change that fails a test should stop, and so should a change that its own author tries to approve.
2. **Reads the history of the pipeline's settings for the whole period.** Trying a gate shows only that it works today. A gate that someone turned off for half an hour in June leaves its mark in the history.
3. **Looks at whether the reviews were real.** An approval of 400 changed lines after six seconds is a click, not a review.
4. **Looks for a way around.** If anyone can copy code straight to production, the gates do not matter.

Manual releases have risks of their own. In July 2012, the trading firm Knight Capital was putting new code on eight servers, and a technician missed one of them, which still held old code that the firm had stopped using years before. [The SEC found](https://www.sec.gov/files/litigation/admin/2013/34-70694.pdf) that no second technician reviewed the work and that no written procedure required a review. When the market opened on August 1, orders set off the old code. In about 45 minutes, while trying to fill 212 customer orders, the firm sent more than 4 million orders into the market, and it lost more than \$460 million. Knight [agreed to pay \$12 million](https://www.sec.gov/newsroom/press-releases/2013-222) to settle the SEC's charges, without admitting or denying the findings.

```drawing
id: FIG-ISC-00795
# One server of eight was missed
text: Eight servers in a row. Seven have the new code. The eighth still has old code that the firm had stopped using years before.
slide: isc/3.4/knight/2
svg h=290
<many picture="servers" count="8" across="8" x="0" y="0" size="160" step="198" green="1 2 3 4 5 6 7" />
<path d="M0 200H1346" fill="none" stroke="var(--green)" stroke-width="6" />
<text x="0" y="262">New code on seven</text>
<text x="1546" y="262" text-anchor="end">Old code</text>
[phone]
# One server of eight was missed
svg h=470
<many picture="servers" count="8" across="4" x="0" y="0" size="150" step="200" green="1 2 3 4 5 6 7" />
<text x="0" y="455">New code on seven</text>
<text x="750" y="455" text-anchor="end">Old code</text>
```

An automated pipeline copies the same code to every server and can check that it arrived. Knight's case also shows why every release needs a **back-out plan**, the steps for undoing it, written and tried before the release. While the orders were going out, the firm removed the new code from the seven servers that had it, which made the problem worse.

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

<Picture name="exhibits" />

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

**Example:** Brown Bear Foods sells food to restaurants online and charges \$15 for delivery. In March, its sales manager asks for free delivery on orders of \$200 or more. An auditor follows that change and asks for the record at every step:

| Step | The Record | Agrees with the Policy? |
|---|---|---|
| Request | A ticket dated March 3, which says that an order of \$200 pays no delivery charge and one of \$199.99 pays \$15 | Yes |
| Approval | The sales director's approval in the ticket, dated March 5; work began on March 6 | Yes |
| Testing | Results from the developer, the testers, and the sales team, and the sales manager's sign-off on March 12 | Yes |
| Regression testing | Nothing in the ticket | **No** |
| Deployment | The system's log, which names the release manager on March 14, and an access list with no developers on it | Yes |
| Monitoring | Order reports for a week; ticket closed on March 21 | Yes |

The team says that it ran the regression tests and did not save the results. That may be true, but the policy requires the results to be kept and the auditor cannot check what was not kept, so it is a deviation even if the change works perfectly. The next question is whether it happened once or often, which takes more tickets.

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

```drawing
id: FIG-ISC-00455
# One change followed closely does not stand for them all
text: A timeline. One change: From its request to its monitoring. To show that the controls kept working takes a sample from all of it.
timeline 0..12
- year gray 0..12 All the changes of the period
- 4 w=600 One change ;; From its request to its monitoring
small To show that the controls kept working takes a sample from all of it.
```

</MultipleChoice>

### Compensating Controls in Small IT Departments {/* #compensating-controls-in-small-it-departments */}

<Picture name="one-bear-it-shop" />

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

```drawing
id: FIG-ISC-00456
# The controller can check only what is on the list
text: A table. Who prepares it, Administrator's list: The administrator; System's own log: The system. Can a change be left off?, Administrator's list: Yes; System's own log: No. The controller sees, Administrator's list: Only what was listed; System's own log: Every change.
table | Administrator's list | System's own log
- Who prepares it | The administrator | The system
- Can a change be left off? | __=yellow Yes__ | No
- The controller sees | Only what was listed | Every change
[phone]
table | Typed list | System's log
- Prepared by | Administrator | The system
- Can one be left off? | __=yellow Yes__ | No
- Controller sees | What is listed | Every change
```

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

```drawing
id: FIG-ISC-00457
# The servers are safe, but the change is not finished
text: A timeline. Approval: By phone. Brief test. Deployed. Scan: Installed everywhere. After the fact: Documents, full testing, formal approval. A period: The emergency itself.
timeline 0..4
- 0 w=300 Approval ;; By phone
- 1 w=300 Brief test
- 2 w=300 Deployed
- 3 w=300 Scan ;; Installed everywhere
- 4 w=330 __After the fact__ ;; Documents, full testing, formal approval
- span gray 0..3 The emergency itself
```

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

```drawing
id: FIG-ISC-00458
# Do not judge an emergency by the normal rules
text: A table. Approval, Normal change: Before it goes live; Emergency change: By phone, then formally afterward. Test results, Normal change: Before it goes live; Emergency change: Afterward, in the ticket. Who deploys it, Normal change: Someone else; Emergency change: The developer, in a logged account.
table | Normal change | Emergency change
- Approval | Before it goes live | By phone, then formally afterward
- Test results | Before it goes live | Afterward, in the ticket
- Who deploys it | Someone else | __The developer__, in a logged account
[phone]
table | Normal | Emergency
- Formal approval | Before | Afterward
- Test results | Before | Afterward
- Deployed by | Someone else | __The developer__
```

</MultipleChoice>
