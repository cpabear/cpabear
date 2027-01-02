---
uid: isc-evaluating-soc-2-controls
description: "Testing SOC 2 controls: design, operation, deviations, sample sizes, and what to report. Free ISC chapter with practice questions."
---

# Evaluating SOC 2® Controls

<Picture name="good-plan-good-work" />

A SOC 2® report is only as good as the service auditor's judgment about each control in it. For every control the service auditor asks two questions: would the control, working as described, meet the Trust Services criterion it addresses, and did it actually work that way all period? A wrong answer misleads every customer who reads the report. Calling a missing control a "deviation" understates the problem, and treating one late ticket as a failed control overstates it.

The blueprint tests this at the **Analysis** level, in one task written four times: "Detect deficiencies in the suitability of the design and deviations in the operation of controls related to" each of the following "in a SOC 2® engagement using the Trust Services Criteria":

- "an information system's processing integrity"
- "a service organization's availability service commitments and system requirements"
- "a service organization's security service commitments and system requirements"
- "a service organization's confidentiality and privacy service commitments and system requirements"

A related **Application** task asks you to "Prepare results of testing of controls to be included in the SOC 2® report of the test of a control, including when there was an exception identified by the test."

<Picture name="audit" />

This chapter sets out the framework that all four tasks share: design versus operation, investigating deviations, tolerable rates and sample sizes, and how a test result reaches the report. Its examples come from one service organization, Polar Inc., whose engagement the first section describes. A decision table, common traps, and practice questions close the chapter. [SOC 2® Control Cases](./soc-2-control-cases.md) then applies the framework to four cases at Polar Inc., one for each category above, each starting from the evidence and ending with a classification, a conclusion on the criterion, and the effect on the report. [Planning and Performing SOC Engagements](./planning-and-performing-soc-engagements.md) introduces the criteria, and [Reporting on SOC Engagements](./reporting-on-soc-engagements.md) gives the report wording.

---

## The Engagement: Polar Inc. {/* #the-engagement-polar-inc */}

**Polar Inc.** sells Polar Ledger, a cloud accounting platform that 1,850 small and midsize businesses use to keep their books, import bank activity, run payroll, and produce financial reports, so it holds confidential business data and personal information about its customers' employees. Its SOC 2® Type 2 report from **Honeycomb & Hollow LLP** for calendar year 2025 covered all five categories. The platform runs in two data centers operated by **Kingfisher Industries**, which Polar Inc. presents under the carve-out method. ([Evaluating the System Description](./evaluating-the-system-description.md#case-polar-incs-draft-soc-2-description) follows Polar Inc.'s next examination, for 2026, which covers only security and availability.)

Each case in [SOC 2® Control Cases](./soc-2-control-cases.md) tests one of Polar Inc.'s service commitments or system requirements:

| Case | Category | Commitment or Requirement | Main Criterion |
|---|---|---|---|
| 1 | Processing integrity | Bank transactions appear in customers' ledgers by 6:00 a.m. the day after the bank sends them | PI1.2 |
| 2 | Availability | The platform can be recovered from backup within 4 hours after a failure | A1.3 |
| 3 | Security | A departing user's access is disabled within 24 hours of termination | CC6.2 |
| 4 | Confidentiality and privacy | Customer data is deleted within 90 days after a contract ends, unless it is on legal hold | C1.2 and P4.3 |

What each criterion covers is explained with its category: [processing integrity](../information-systems/enterprise-and-accounting-information-systems.md#processing-integrity-in-a-soc-2-engagement), [availability](../information-systems/availability.md#availability-controls-in-a-soc-2-engagement), [security](../security/security-testing.md#evaluating-security-controls-in-a-soc-2-engagement), and [confidentiality and privacy](../confidentiality-privacy-and-incident-response/confidentiality-and-privacy.md#soc-2-confidentiality-and-privacy-criteria).

---

## Design and Operation {/* #design-and-operation */}

Every control gets the same two questions, in order. The first is about the control as designed and built; the second is about what actually happened during the period.

### Suitability of Design {/* #suitability-of-design */}

<Picture name="bike-design" />

Design asks: if the control were performed perfectly, by the right person or system, every time, would that be enough? Precisely, a control is suitably designed if, operating as described, it would provide **reasonable assurance that the service commitments and system requirements are achieved based on the applicable Trust Services Criteria**, assuming that the complementary user entity and subservice organization controls (CUECs and CSOCs) in the description are performed. The service auditor identifies the risks to each commitment, links them to the controls meant to address them, and asks whether those controls would prevent the failure, or detect and correct it, in time. The evidence is inquiry, inspection of policies and settings, and a walkthrough confirming that the control is in place.

A **design deficiency** exists when a control needed to meet a criterion is missing, or when an existing control would not provide that assurance even if it operated exactly as described. If Polar Inc.'s only control over removing access were a monthly review of user lists, no amount of care could remove a departed employee's access within 24 hours: a design deficiency for CC6.2.

The same flaw hides in controls that look well run. Suppose Polar Inc. promised that customers would never lose more than one day of work but made its only backup every Sunday night. It could run every backup on time, with a manager's signature each week, and still lose six days of work if a system failed on a Saturday night. Testing would find no deviations, because the trouble is how seldom the control runs. Coverage can fall short in the same quiet way: a security class that every new employee attends in the first week is not enough if temporary staff, hired through an agency, are never on the list.

<MultipleChoice id="MCQ-ISC-00729">

Polar Inc. commits to applying critical security patches within 7 days of release. Its control is a monthly cycle that installs all patches released since the last one. In a SOC 2® Type 2 examination, the service auditor finds that every cycle ran on schedule with sign-off. How should the service auditor classify this matter?

- [o] A design deficiency in the patching control
  > A monthly cycle can leave a critical patch uninstalled for up to a month, so even performed perfectly it could not meet a 7-day commitment. The control is too infrequent for the requirement.
- An operating deviation in the patching control
  > Every cycle ran on schedule with sign-off, so the control operated as designed. The problem is what it was designed to do.
- Neither, since every cycle ran on schedule with sign-off
  > Performing a control faithfully does not make it suitable. The question is whether the control, working as described, would meet the commitment, and a monthly cycle would not.
- A failure of a complementary user entity control
  > Patching Polar's own servers is Polar's responsibility, not something its customers do, so no CUEC is involved.

Ask first whether the control, operating exactly as described, would provide reasonable assurance of meeting the commitment. A patch released the day after a monthly cycle would wait about four weeks to be installed, far beyond 7 days, so the control is not suitably designed. That is a design deficiency even though testing found no deviations. Unless another control closes the gap in time, it affects both the opinion on design and, in this Type 2 report, the opinion on operating effectiveness for the related criterion.

```drawing
id: FIG-ISC-00738
# A patch that just misses a cycle waits about four weeks
text: A timeline. Patch released: The day after a cycle. Day 7: Commitment. About day 28: Next monthly cycle. A period: In time. A period: Late, with every cycle on schedule.
timeline 0..28
- 0 w=380 Patch released ;; The day after a cycle
- 7 w=320 Day 7 ;; Commitment
- 28 w=320 About day 28 ;; Next monthly cycle
- span gray 0..7 In time
- span green 7..28 __Late, with every cycle on schedule__
```

</MultipleChoice>

### Operating Effectiveness {/* #operating-effectiveness */}

<Picture name="product-test" />

Operation asks whether the control actually worked as described, for every instance, throughout the period. The service auditor tests how the control was applied, how consistently, and by whom or by what means, always combining inquiry with inspection, observation, or reperformance. An **operating deviation** (the standards simply say "deviation") is an instance in which a suitably designed control did not operate as designed: it was skipped, performed late or by someone without the required authority, or, for an automated control, turned off or changed. A control with no evidence that it was performed counts as a deviation. If Polar Inc.'s identity system, which disables accounts automatically within 24 hours of a termination, missed 3 accounts during the year, the design is fine and the 3 misses are deviations.

<MultipleChoice id="MCQ-ISC-00730">

Polar Inc.'s control is a signed weekly review of firewall rule changes by the security manager. One of 5 sampled reports has no signature or other record of review. The security manager says she reviewed it but forgot to sign, and no unauthorized changes were made that week. How should the service auditor classify that week?

- As neither, since the security manager confirmed the review
  > Inquiry alone is not evidence that a control operated. Without a signature or other record, the service auditor cannot confirm the review happened.
- [o] As an operating deviation, for lack of evidence of review
  > A control with no evidence that it was performed counts as a deviation. The design, a signed weekly review, is suitable; this instance cannot be shown to have operated.
- As a design deficiency, since a signature is easy to forget
  > A review documented by a signature would meet the criterion if done every week. One missing signature is a failure to operate, not a flaw in the design.
- As neither, since no unauthorized changes were made that week
  > Whether harm occurred is not the test. The question is whether the control operated, and nothing shows that it did.

An operating deviation is an instance in which a suitably designed control did not operate as designed, and a control with no evidence that it was performed counts as one. The security manager's statement that she did the review is inquiry, which the service auditor must corroborate with inspection, observation, or reperformance, and here there is nothing to inspect. The service auditor then investigates the cause and evaluates the deviation with the rest of the sample.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00731">

Polar Inc.'s control requires the change manager to approve each production change before deployment (CC8.1). While the change manager was on vacation, 2 of 25 sampled changes were approved before deployment by a senior developer with no authority to do so. Neither caused a problem. How should the service auditor classify the 2 changes?

- As neither, since both changes were approved before deployment
  > An approval counts only if it comes from someone the control authorizes. The developer had no such authority, so the control did not operate as designed.
- As neither, since neither change caused a problem
  > Whether harm occurred is not the test. The question is whether the control operated as designed for these changes, and it did not.
- As a design deficiency, since the control has no backup approver
  > Approval by the change manager before every deployment would meet CC8.1 if performed every time. The missing backup explains why these instances failed; it is the cause of the deviations, not a flaw that keeps the control from meeting the criterion.
- [o] As operating deviations, since the approver lacked authority
  > A suitably designed control that is performed by someone without the required authority has not operated as designed. Each change is an operating deviation.

An operating deviation is an instance in which a suitably designed control did not operate as designed: skipped, performed late, or performed by someone without the required authority. Unlike an emergency path that a control itself provides for, approval by someone the control does not authorize is a deviation, whether or not the change caused harm. The cause, an absence with no backup assigned, touched every change made that week, so the service auditor would examine all changes deployed during the vacation and report the deviations with the number of items tested.

</MultipleChoice>

### Type 1 and Type 2 Engagements {/* #type-1-and-type-2-engagements */}

A **Type 1** report covers design and implementation **as of a date**. It has no tests of operation and so no operating deviations, but a design deficiency goes straight to the design opinion. A **Type 2** report covers a **period** and adds operating effectiveness. There, a design deficiency affects both parts of the opinion for its criterion, because a control that could not meet the criterion even when performed perfectly cannot have operated effectively to meet it.

<MultipleChoice id="MCQ-ISC-00732">

Panda Industries engages Honeycomb & Hollow LLP for its first SOC 2® examination, a Type 1 report as of June 30, Year 2. One control in Panda's description: the identity system disables a departing employee's accounts within 24 hours after HR records the termination. Which of the following procedures for this control fits the engagement?

- Testing a sample of 25 terminations from January through June
  > Testing a sample across a period gathers evidence of operating effectiveness, which a Type 1 report does not cover.
- Inquiring of the identity manager how the control works
  > Inquiry is a start, but on its own it cannot show that the control is designed as described and actually in place.
- Testing every termination recorded during the year to date
  > Testing every termination since January is a test of operation over a period, even broader than a sample. A Type 1 engagement does not call for it.
- [o] Inspecting the setup and tracing one recent termination
  > A Type 1 report covers design and implementation as of a date. Inspecting the system's configuration and walking one termination through it shows how the control is designed and that it is in place.

A Type 1 report covers whether the description is fairly presented and whether the controls were suitably designed and implemented as of a date. The evidence for design and implementation is inquiry combined with inspection of policies and settings and a walkthrough. A Type 2 report adds operating effectiveness over a period, which is where samples of instances drawn from across the period come in.

</MultipleChoice>

### Telling Them Apart {/* #telling-them-apart */}

:::tip[Exam Tip]

Ask: "If this control worked perfectly every time, would it meet the criterion?" If **no**, it is a **design deficiency**. If **yes**, but it did not always work during the period, it is an **operating deviation**. If it did what it was designed to do every time, it is **neither**, even if the result looks odd at first.

:::

| What You See | Points To |
|---|---|
| No control addresses a risk to the commitment | Design deficiency |
| The control covers only part of the population, such as a new data feed or contractors | Design deficiency |
| The control is too slow or too infrequent for the commitment | Design deficiency |
| The control's rule is too weak, such as a password policy allowing 4-character passwords | Design deficiency |
| The control was skipped, late, or undocumented for some items, or was switched off for a time | Operating deviation |
| The item was handled as the control provides, such as data kept under an approved legal hold, or an emergency change approved through the control's emergency procedure | Neither |

The cause of a finding can move it from one row to another. When several deviations share a cause built into the process, such as contractor terminations that never reach the HR system and so never trigger access removal, the real problem is design: the control would miss every contractor even if it worked perfectly. That is why every deviation is investigated before it is classified.

```drawing
id: FIG-ISC-00144
# Too weak by design, or a slip in use
text: Three findings to sort. A monthly review of user lists could never remove access within 24 hours, even done perfectly, so it is a design deficiency. A system that disables accounts within 24 hours, and missed 3 of them, is an operating deviation. Data kept under an approved legal hold is neither, because the control provides for it.
cards h=220
- ![access-list-review] A monthly review ;; Can never remove access // in 24 hours, as promised: // __design deficiency__
- ![zero-trust-keycard] An automatic shutoff ;; Works in 24 hours, but // missed 3 accounts: // __operating deviation__
- ![locked-files] A legal hold ;; Data kept as the control // provides: neither
```

**Example:** Polar Inc. promises that its help desk will lock a lost laptop within 4 hours of the report, on any day of the week. Of 25 reports tested, 22 were handled in time and 3 were late, by 12, 22, and 44 hours. That looks like three slips, until the service auditor puts the 25 reports on the days of the week: all 3 late ones came in on a Saturday or a Sunday, when nobody staffs the help desk. Staff who did the job exactly as it is set up would still miss every weekend report, so the three deviations point to one design deficiency.

```drawing
id: FIG-ISC-00818
# Three late laptops, and one empty desk
text: The 25 reports of lost laptops by day of the week. The 22 that came in from Monday to Friday were all handled within 4 hours. The 3 that came in on Saturday and Sunday were all late, because nobody staffs the help desk on a weekend.
svg h=366
<many name="laptop" count="5" across="1" x="40" y="0" size="48" step="56" /><many name="laptop" count="4" across="1" x="270" y="56" size="48" step="56" /><many name="laptop" count="5" across="1" x="500" y="0" size="48" step="56" /><many name="laptop" count="4" across="1" x="730" y="56" size="48" step="56" /><many name="laptop" count="4" across="1" x="960" y="56" size="48" step="56" /><many name="laptop" count="2" across="1" x="1190" y="168" size="48" step="56" green="1 2" /><many name="laptop" count="1" across="1" x="1420" y="224" size="48" step="56" green="1 1" />
<text x="64" y="330" text-anchor="middle">Mon</text><text x="294" y="330" text-anchor="middle">Tue</text><text x="524" y="330" text-anchor="middle">Wed</text><text x="754" y="330" text-anchor="middle">Thu</text><text x="984" y="330" text-anchor="middle">Fri</text><text x="1214" y="330" text-anchor="middle" font-weight="500">Sat</text><text x="1444" y="330" text-anchor="middle" font-weight="500">Sun</text>
<text x="1329" y="130" text-anchor="middle" font-weight="500" fill="var(--green-text)">All 3 late</text>
[phone]
svg h=376 w=760
<many name="laptop" count="5" across="1" x="10" y="0" size="48" step="56" /><many name="laptop" count="4" across="1" x="118" y="56" size="48" step="56" /><many name="laptop" count="5" across="1" x="226" y="0" size="48" step="56" /><many name="laptop" count="4" across="1" x="334" y="56" size="48" step="56" /><many name="laptop" count="4" across="1" x="442" y="56" size="48" step="56" /><many name="laptop" count="2" across="1" x="560" y="168" size="48" step="56" green="1 2" /><many name="laptop" count="1" across="1" x="678" y="224" size="48" step="56" green="1 1" />
<text x="34" y="334" text-anchor="middle">Mon</text><text x="142" y="334" text-anchor="middle">Tue</text><text x="250" y="334" text-anchor="middle">Wed</text><text x="358" y="334" text-anchor="middle">Thu</text><text x="466" y="334" text-anchor="middle">Fri</text><text x="584" y="334" text-anchor="middle" font-weight="500">Sat</text><text x="702" y="334" text-anchor="middle" font-weight="500">Sun</text>
<text x="643" y="130" text-anchor="middle" font-weight="500" fill="var(--green-text)">All 3 late</text>
```

<MultipleChoice id="MCQ-ISC-00733">

Polar Inc.'s change manager must approve each production change before deployment. The on-call lead may instead approve an emergency change, which the change manager must ratify within 2 business days. Two sampled emergency changes were approved by the on-call lead and ratified the next business day. How should the service auditor classify the 2 changes?

- As a design deficiency, since emergency changes skip prior approval
  > The change management criterion (CC8.1) expects a process for changes needed in emergencies, and approval by the on-call lead with prompt ratification is such a process. The control is designed to handle emergencies this way.
- As operating deviations, since the change manager approved them late
  > For an emergency change, the change manager's role is to ratify it within 2 business days, which happened. Judging these changes by the normal path ignores the control as described.
- [o] As neither, since both were handled as the control provides
  > Both changes followed the control's emergency path exactly: approval by the on-call lead and ratification within the 2 business days allowed.
- As operating deviations only if either change caused an incident
  > Whether a deviation exists depends on whether the control operated as designed, not on whether harm followed. These two changes followed the control.

Compare each item with the control as described, including any exceptions the control itself provides for. Polar's control has two paths, and both emergency changes followed the second: approval by the on-call lead and ratification by the change manager within 2 business days. They are not exceptions to report. The service auditor should still corroborate the emergency status and inspect the ratifications rather than rely on management's explanation, and it should watch for heavy use of the emergency path, which could signal a design or operating problem.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00734">

Bear Co.'s identity system disables accounts within 24 hours after a termination is recorded in the HR system (CC6.2). In a sample of 25 departures, three contractors' accounts were disabled 20 to 40 days late. Contractors are engaged through procurement and never entered in the HR system. How should the service auditor classify the matter?

- As three operating deviations with an isolated cause
  > The cause is not a one-time slip. Every contractor's departure misses the trigger, so extending the sample would only find more of the same.
- As three operating deviations with a systematic cause
  > The cause is systematic, but it is built into the process: the control would miss every contractor even if it worked perfectly. That makes it a design problem, not a failure to operate.
- As neither, since contractors are not Bear's employees
  > CC6.2 requires access to be removed when it is no longer authorized, whoever holds it. Contractors with system access are part of the population the control must cover.
- [o] As a design deficiency in the access removal control
  > The control is set off only by the HR system, which never contains contractors. It covers only part of the population, so even working perfectly it could not remove contractors' access on time.

The cause of a finding can move it from one classification to another. Three late removals look like deviations, but investigation shows a cause built into the process: contractors never enter the HR system, so the control would miss them every time. A control that covers only part of the population is a design deficiency. The service auditor would identify all contractor departures in the period to measure the effect and evaluate whether CC6.2 was met, considering any other controls that address the risk in time.

```drawing
id: FIG-ISC-00739
# The signal to remove access never comes for contractors
text: Two paths. An employee's termination is recorded in the HR system, which tells the identity system to disable the account within 24 hours. A contractor's departure goes through procurement, which has no link to the identity system, so the account stays open 20 to 40 days too long.
svg h=640
<text x="0" y="36" font-weight="500">Employees</text>
<picture name="id-badge" x="300" y="176" width="130" height="120" /><picture name="customer-cards" x="840" y="176" width="130" height="120" /><picture name="closed-door" x="1380" y="176" width="130" height="120" />
<trail y="222" stops="300, 840, 1380" />
<text x="300" y="282" text-anchor="middle">Leaves</text><text x="840" y="282" text-anchor="middle">HR system records it</text><text x="1380" y="282" text-anchor="middle">Off within 24 hours</text>
<text x="0" y="376" font-weight="500">Contractors</text>
<picture name="consultant" x="300" y="516" width="130" height="120" /><picture name="contract" x="840" y="516" width="130" height="120" /><picture name="open-door" x="1380" y="516" width="130" height="120" />
<trail y="562" stops="300, 840" />
<text x="300" y="622" text-anchor="middle">Leaves</text><text x="840" y="622" text-anchor="middle">Only procurement knows</text><text x="1380" y="622" text-anchor="middle" fill="var(--green-text)">Open 20 to 40 days too long</text>
[phone]
table Who leaves | Who knows | The account
- Employee | HR system | Off within 24 hours
- Contractor | Only procurement | __Weeks late__
```

</MultipleChoice>

### When the Control Never Had to Operate {/* #when-the-control-never-had-to-operate */}

<Picture name="fire-station" />

Some controls act only when an event happens: approving an emergency change, escalating a critical security alert, rerunning a failed job. If the event never occurred during the period, the control never operated. That is neither an operating deviation, since nothing the control was meant to handle went unhandled, nor a design deficiency, since the control as designed would still meet the criterion. It is not a clean test result either. The service auditor cannot test the operation of something that never happened, so the results say what happened: the circumstances that call for the control did not occur, and its operating effectiveness was therefore not tested. "No exceptions noted" would tell readers that the control was tested and worked.

Management's statement that the event never occurred is inquiry, so the service auditor corroborates it from the system's own records for the whole period. It might query the change system for every change flagged as an emergency, or compare the deployment log with the change tickets to look for changes that bypassed the normal path. The design can still be evaluated by inspecting the procedure and how the system is set up to route the event.

**Example:** **Polar Inc.**'s description provides an emergency path for production changes, approved by the on-call engineering lead and ratified by the change manager within 2 business days. Polar deployed 1,140 changes during the period. Honeycomb & Hollow queries the change system and finds none flagged as an emergency, and agrees every deployment in the pipeline log to a ticket with the change manager's prior approval. Its results for the emergency path read: "No emergency changes were made during the period. Therefore, the operating effectiveness of this control was not tested."

<MultipleChoice id="MCQ-ISC-00735">

Polar Inc.'s on-call engineer must open a ticket within 1 hour of a critical alert from the intrusion detection system (CC7.3). The security manager tells the service auditor that no critical alerts occurred during the period. The ticket system holds 14 tickets, all for lower-priority alerts. What should the service auditor do next?

- Report "No exceptions noted," since no critical alert went unhandled
  > The statement is unverified inquiry, and even if true, "No exceptions noted" would tell readers the control was tested and worked, which it was not.
- [o] Inspect the detection system's alert history for the whole period
  > Management's statement is inquiry to corroborate. The detection system's own record of alerts shows whether any critical alert occurred and needed a ticket.
- Report a deviation, since the control was never performed
  > A deviation is an instance the control should have handled but did not. If no critical alert occurred, there was nothing for the control to handle.
- Classify the control as a design deficiency, since it never operated
  > Whether the control would meet the criterion when an alert occurs does not depend on whether one occurred. Never operating is not a flaw in design.

A control that acts only when an event occurs may never operate during the period. That is neither a deviation nor a design deficiency, but the service auditor first corroborates that the event really did not occur, using the system's own records for the whole period rather than management's word. If the alert history confirms there were no critical alerts, the results say that the circumstances did not occur and the control's operating effectiveness was not tested. The 14 lower-priority tickets fall outside this control.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00736">

Bear Co.'s security manager must approve any request to send a client's files unencrypted (CC6.7). The service auditor's query of the file transfer system's request log, agreed to its configuration history, shows no such requests during the period. Which of the following results entries should appear in the report for this control?

- "No exceptions noted."
  > This tells readers the control was tested and operated as designed. With no requests to approve, there was nothing to test.
- "Exception noted. The control was not performed at any time during the period."
  > An exception is an instance the control should have handled but did not. With no requests, the control had no occasion to operate.
- "The control operated effectively, since no request ever required approval."
  > A results entry states facts, not conclusions, and a control that never had to operate cannot be shown to have operated effectively.
- [o] "No such requests were made during the period, so the control was not tested."
  > The entry states what the service auditor found: the circumstances that call for the control did not occur, so its operation was not tested.

When the event that triggers a control never occurs, the service auditor cannot test the control's operation. After corroborating that no requests were made, here from the system's request log and configuration history, the results state that fact and that the control was not tested. "No exceptions noted" would overstate what the testing showed, and calling it an exception would treat an absence of occasions as a failure.

```drawing
id: FIG-ISC-00740
# Nothing to test is not the same as nothing wrong
text: Questions in order. Did any request come in during the period? If no: The control was not tested. Did every request have the manager's approval? If no: Exception noted. At the end: No exceptions noted.
fork
- Did any request come in during the period? | No > __The control was not tested__
- Did every request have the manager's approval? | No > Exception noted
- (end) No exceptions noted
```

</MultipleChoice>

---

## Investigating Deviations {/* #investigating-deviations */}

<Picture name="why-did-it-fail" />

The attestation standards for SOC engagements set out the steps, and the SOC 2® guide applies the same approach. The service auditor investigates the **nature and cause** of every deviation and then decides whether the deviations are within the expected rate and acceptable (the control **operated effectively**), whether **more testing** of the control or of other controls is needed, or whether the control **did not operate effectively**. A deviation caused by fraud by service organization personnel also sends the service auditor back to reassess the risks that the description is misstated and that controls were not suitably designed or did not operate effectively. Four questions guide the investigation.

### Nature and Cause {/* #nature-and-cause */}

What exactly went wrong, and why? A review done two days late differs from one never done. The cause might be human error, an absence with no backup assigned, a system change, or deliberate circumvention. Management's explanation is itself evidence to corroborate: if a manager says a file was kept on purpose, the service auditor inspects the document that authorized it. And if a review page carries the signature of someone who was not at work that day, the problem is no longer a missed review but a false record, so the service auditor looks at everything else that person signed.

<MultipleChoice id="MCQ-ISC-00737">

Bear Co.'s control requires a manager's approval before any payroll system account is created (CC6.2). The service auditor finds an administrator account that a system administrator created for himself, with an approval ticket created afterward and backdated. Besides evaluating the deviation itself, which of the following should the service auditor do?

- [o] Reassess the risks of a misstated description and failed controls
  > A deviation caused by an intentional act of service organization personnel calls for reassessing the risks that the description is misstated and that controls were not suitably designed or did not operate effectively.
- Accept management's conclusion that the backdating was a one-time lapse
  > Management's explanation is evidence to corroborate, not a conclusion to accept. Deliberate concealment makes unverified explanations even less reliable.
- Extend the sample by 15 accounts and evaluate all 40 together
  > Extending the sample suits a deviation with an isolated, innocent cause. An intentional act raises wider questions about the description and other controls.
- Withdraw from the engagement, since fraud has been discovered
  > Fraud by personnel does not by itself require withdrawal. The service auditor first reassesses the risks and considers the effect on the engagement.

The service auditor investigates the nature and cause of every deviation. When the cause is an intentional act by service organization personnel, such as backdating an approval to hide unauthorized access, the service auditor reassesses the risks that the description is not fairly presented and that controls were not suitably designed or did not operate effectively. Someone willing to falsify one record may have circumvented other controls too, so the evidence planned for the rest of the engagement may need to change.

</MultipleChoice>

### Isolated or Systematic {/* #isolated-or-systematic */}

<Picture name="one-bad-apple" />

An **isolated** deviation has a one-time cause, such as a ticket closed by mistake; extending the sample and finding nothing more helps confirm it. A **systematic** deviation has a cause that affects every item it touches, such as a broken interface. More sampling adds little, so the service auditor identifies every affected item instead. Deviations that cluster in one month, location, or employee point to a systematic cause.

```drawing
id: FIG-ISC-00145
# A cluster points to a systematic cause
text: Two pictures of the items one control handled over 12 months. In the first, a single item fails, such as a ticket closed by mistake. The cause is isolated, and extending the sample helps confirm it. In the second, every item in one month fails. The cause is systematic, so the service auditor finds every item it touched.
svg h=350
<many name="file-text" count="48" across="12" x="0" y="0" size="44" step="58" green="19 19" />
<text x="0" y="284" font-weight="500">Isolated</text><text class="ax" x="0" y="330">One slip: extend the sample</text>
<many name="file-text" count="48" across="12" x="920" y="0" size="44" step="58" green="8 20 32 44" />
<text x="920" y="284" font-weight="500">Systematic</text><text class="ax" x="920" y="330">One bad month: find every item</text>
[phone]
svg h=800 w=760
<many name="file-text" count="48" across="12" x="0" y="0" size="46" step="62" green="19 19" />
<text x="0" y="300" font-weight="500">Isolated</text><text class="ax" x="0" y="346">One slip: extend the sample</text>
<many name="file-text" count="48" across="12" x="0" y="430" size="46" step="62" green="8 20 32 44" />
<text x="0" y="730" font-weight="500">Systematic</text><text class="ax" x="0" y="776">One bad month: find every item</text>
```

<MultipleChoice id="MCQ-ISC-00738">

Testing 25 of the 240 accounts created in Bear Co.'s payroll system, the service auditor finds 3 created without the required manager's approval (CC6.2). One administrator created all 3 while covering the help desk for two weeks, when he did not know that approval was required. What should the service auditor do next?

- Select 15 more accounts at random and evaluate all 40 together
  > Extending a random sample suits a deviation with a one-time cause. This cause touched every account the administrator created in those two weeks, so more random items add little.
- [o] Examine every account created during those two weeks of coverage
  > A cause that affects every item it touches is systematic within its window. Examining all accounts created in the two weeks shows the full extent of the failure.
- Obtain management's written statement that no other accounts lack approval
  > A representation is no substitute for evidence the service auditor can obtain directly by examining the affected accounts.
- Conclude the control was effective, since he no longer covers the help desk
  > Fixing the cause going forward does not change what happened during the period, and 3 deviations in 25 are far more than a sample of that size can support.

Every deviation is investigated for its nature and cause before the service auditor reaches a conclusion. An isolated deviation has a one-time cause, and extending the sample can help confirm it. A systematic deviation has a cause that affects every item it touches, here every account the covering administrator created without knowing the rule. The efficient and persuasive response is to identify the whole affected population, all accounts created during the two weeks, and examine each one. The service auditor then reports the deviations with the number of items tested and evaluates whether CC6.2 was met, considering any other controls that address the risk in time.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00739">

Polar Inc.'s help desk must record in the ticket that it confirmed a caller's identity before resetting a password (CC6.1). One of 25 sampled tickets has no such record because a fire drill, corroborated by the evacuation log, interrupted the technician. The tolerable deviation rate is 10%. What should the service auditor do next?

- Conclude the control operated effectively, since 1 in 25 is only 4%
  > The sample rate is not the test. One deviation in 25 leaves open a population rate as high as about 14.7% at 90% confidence, above the 10% tolerable rate.
- Conclude the control did not operate effectively
  > The conclusion is premature. A single deviation with an isolated cause can be evaluated further by extending the sample.
- [o] Test 15 more tickets and evaluate all 40 together
  > For one deviation with an isolated cause, the service auditor may extend the sample to 40. If no more deviations turn up, 1 in 40 supports the control.
- Examine every ticket the technician handled during the period
  > Examining a whole group of items suits a systematic cause tied to that technician. The cause here was a one-time interruption, not the technician's practice.

Samples are planned on the expectation of no deviations, so one deviation in 25 is more than the sample can support on its own: the population rate could be as high as about 14.7% at 90% confidence. Because the cause is isolated, the service auditor can test 15 more items. If none deviates, 1 in 40 limits the population rate to about 9.4%, within the 10% tolerable rate, and the control is supported. Either way, the deviation is reported in the results with the number of items tested.

```drawing
id: FIG-ISC-00741
# One miss in 25 could hide a rate of 14.7%
text: Two pairs of columns against a tolerable rate of 10%. With 1 deviation in 25 tickets, the sample rate is 4%, but the rate in all tickets could be as high as 14.7%. With 1 in 40, the sample rate is 2.5%, and the rate in all tickets is no more than 9.4%.
columns h=340
- (legend) gray Rate in the sample
- (legend) green Highest likely rate in all tickets
- 1 in 25 | 4% | 14.7%
- 1 in 40 | 2.5% | 9.4%
small Tolerable rate: 10%. Highest rates are at 90% confidence.
```

</MultipleChoice>

### Other Controls That Address the Criterion {/* #other-controls-that-address-the-criterion */}

A **redundant** control independently addresses the same risk; a **compensating** control makes up for a weakness in another. Either counts only if it is in the description, was tested and operated effectively, and addresses the risk **in time to meet the commitment**. A quarterly access review does not make up for a failure to remove access within 24 hours.

**Example:** Every morning, someone at Bear Co. reviews the server room's readings for heat, power, and water, and two of the mornings tested have no evidence of a review, more than the service auditor can tolerate. Bear also has a sensor in the room that calls the manager's phone as soon as the room overheats or water reaches the floor. If Bear's description includes the sensor, tests show that it worked all period, and the call comes in time to act, the sensor can support a conclusion that the criterion is still met. The morning review still did not operate effectively, and its exceptions are still reported.

```drawing
id: FIG-ISC-00146
# Can another control fill the gap?
text: Three questions about a redundant or compensating control. Is it in the description? Was it tested, and did it operate effectively? Does it address the risk in time to meet the commitment? If any answer is no, it does not count. If all are yes, it counts toward the criterion.
stairs
- Is it in the // description? | No > Does not count
- Did it pass // its tests? | No > Does not count
- Does it act // in time? | No > Does not count
- (end) It counts // for the criterion
```

<MultipleChoice id="MCQ-ISC-00740">

Bear Co. commits to disabling departing employees' access within 24 hours (CC6.2), but 4 of 25 sampled removals were 3 to 6 days late, more than the service auditor tolerates. HR's checkout records show that it collected all 25 employees' hardware tokens, which sign-in also requires, on their last day, but Bear's description omits this control. Which of the following keeps the service auditor from relying on it?

- [o] It is not included in Bear's description of its system
  > A redundant or compensating control counts only if it is in the description, was tested and operated effectively, and addresses the risk in time. The token collection is missing from the description, so the opinion cannot rest on it.
- It is performed by HR rather than by the identity team
  > Who performs a control does not matter, as long as it is in the description, tested, and timely. Many access controls rely on HR's part of the process.
- It is a physical control rather than a logical one
  > CC6 covers both logical and physical access, and a physical control can address a logical access risk. Taking back the token removes a credential needed to sign in.
- It occurs on the employee's last day, not within 24 hours
  > Collecting the token on the last day is sooner than the 24-hour commitment requires, so the timing is not the problem.

Another control can carry a criterion only if it is in the description, was tested and operated effectively, and addresses the same risk in time to meet the commitment. The service auditor's inspection of the checkout records suggests that the token collection meets the last two conditions, but the opinion covers the controls stated in the description, so a control left out of it cannot support the conclusion. If the collection was in place throughout the period, management could add it to the description, and the service auditor would then test it. The 4 late removals are reported in the results either way.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00741">

Bear Co. commits to disabling departing users' access within 24 hours (CC6.2). Its automated control was late for 4 of 25 sampled departures. Under a second described control, the identity team compares active accounts each evening with that day's HR terminations and disables any match, but 3 of 25 sampled days lack evidence of it. Both rates exceed what the service auditor tolerates. Can the comparison support a conclusion that CC6.2 was met?

- Yes, since it is in the description and runs every day
  > Being in the description is only one of the conditions. The comparison must also have been tested and operated effectively, and the test found too many days without it.
- No, since a manual control cannot back up an automated one
  > Nothing limits redundant controls by type. A manual control can carry a criterion if it is in the description, was tested and operated effectively, and addresses the risk in time.
- No, since an evening check is too late for the commitment
  > A comparison each evening of that day's terminations would disable access the same day, within 24 hours, so timing is not the problem.
- [o] No, since it did not operate effectively
  > Another control can carry the criterion only if it operated effectively. Three missed days in 25 are more than the methodology tolerates, so the comparison cannot fill the gap.

A redundant or compensating control counts only if it is in the description, was tested and operated effectively, and addresses the same risk in time to meet the commitment. Bear's evening comparison is described and would act within 24 hours, but it failed the middle condition. With neither control operating effectively and nothing else in place, CC6.2 is not met, and the deviations in both controls are reported in the results.

</MultipleChoice>

### Is the Criterion Still Met? {/* #is-the-criterion-still-met */}

The conclusion that drives the opinion is reached for the criterion as a whole, considering every control that addresses it. The service auditor weighs the deviation rate against the tolerable rate along with qualitative factors: whether privileged access or sensitive data was involved, how long the failure lasted, whether it was intentional, and whether a commitment actually failed. Whether harm occurred is not the test.

<MultipleChoice id="MCQ-ISC-00742">

Bear Co.'s security team is supposed to review a report of failed sign-in attempts each day (CC7.2). The service auditor tested 40 days and found 3 with no evidence of review, more deviations than its methodology tolerates. Which of the following additional findings would most likely support a conclusion that CC7.2 was still met?

- No security breach occurred on any of the 3 days missed
  > Whether harm occurred is not the test. The criterion asks whether controls provided reasonable assurance, and on those days nothing was watching.
- A quarterly review of user access rights found no inappropriate accounts
  > An access review addresses who has access, not attacks in progress, and once a quarter is far too late to catch failed sign-in attempts as they happen.
- Management has since named a backup reviewer for absences
  > A fix made after the deviations does not change what happened during the period. It belongs in management's response, not in the evaluation of the criterion.
- [o] A described SIEM alert on failed sign-ins tested effective all year
  > A redundant control counts when it is in the description, was tested and operated effectively, and addresses the same risk in time. An automated alert on repeated failed sign-ins does all of that.

A control that did not operate effectively does not decide the opinion by itself. The conclusion is reached for the criterion as a whole, considering every control that addresses it. Another control can carry the criterion only if it is in the description, was tested and operated effectively, and addresses the same risk in time to meet the commitment. An automated SIEM alert on repeated failed sign-ins meets all three conditions. The 3 deviations in the daily review are still reported in the results, with the 40 days tested.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00743">

Bear Co. commits to disabling a departing user's access within 24 hours (CC6.2). The service auditor finds 1 late removal in 40 departures, 5 days after the user left, within the rate its methodology tolerates. Which of the following additional findings would weigh most toward a conclusion that CC6.2 was not met?

- [o] The account removed late had privileged access to production
  > The conclusion weighs qualitative factors along with the deviation rate, and privileged access is one of them. An administrator account left active for 5 days is a far greater risk than an ordinary one.
- Bear has since automated the removal of departing users' access
  > A fix made after the deviation does not change what happened during the period. It belongs in management's response, not in the evaluation of the criterion.
- The departed user never signed in after leaving Bear
  > Whether harm occurred is not the test. Nothing happening on the account is good fortune, and it does not weigh toward either conclusion.
- The deviation will be described in the results of tests
  > Every deviation is reported, whether or not the criterion is met, so reporting it says nothing about the conclusion.

Whether a criterion is met is decided for the criterion as a whole, weighing the deviation rate against the tolerable rate along with qualitative factors: whether privileged access or sensitive data was involved, how long the failure lasted, whether it was intentional, and whether a commitment actually failed. One late removal in 40 is within the tolerable rate, but a privileged account left active for 5 days could lead the service auditor to conclude that CC6.2 was not met. Remediation, the absence of harm, and the reporting of the deviation do not enter the evaluation.

</MultipleChoice>

### Deviations Found Outside the Sample {/* #deviations-found-outside-the-sample */}

<Picture name="logbook" />

A sample is not the service auditor's only evidence. It also reads what the service organization has found for itself: internal audit reports, monitoring results, the incident log, customer complaints, and reports from regulators. If any of these shows that a control failed during the period, the failure is a known deviation, and it counts even though it fell outside the items sampled and the sample came back clean. A clean sample estimates the rate of failures the service auditor has not seen; it cannot cancel one it has.

The service auditor treats a deviation found this way like one found in testing. It investigates the nature and cause, decides whether the cause is isolated or systematic, tests further where needed (all the items a systematic cause could have touched), weighs the deviation in the conclusion on the criterion, and reports it in the results with how it was found. Case 1 in [SOC 2® Control Cases](./soc-2-control-cases.md#case-1-processing-integrity) shows the same principle on the design side: the sample of rejected files was clean, but the incident log revealed the files that never arrived.

**Example:** Honeycomb & Hollow tests 25 of the 300 firewall rules added at Polar Inc. during the period and finds that each was approved by the security manager before it was applied (CC6.6). Polar's internal audit report, which the service auditor reads, lists 4 rules applied without approval in the two weeks after a firewall upgrade in August. Because the cause is tied to the upgrade, the service auditor examines every rule added in those two weeks, and it reports the deviations it confirms along with its sample of 25.

<MultipleChoice id="MCQ-ISC-00744">

The service auditor tests 25 of 400 changes to Bear Co.'s payroll application and finds that the change manager approved every one before deployment (CC8.1). Bear's own monitoring report for October lists 3 changes, none in the sample, that a developer deployed without approval. What should the service auditor do?

- Rely on the clean sample, since none of the 3 changes was selected
  > A clean sample does not cancel deviations the service auditor already knows about. The 3 changes failed the control whether or not they were selected.
- Leave the 3 changes to management's response in the other information
  > Management's response holds management's explanations and fixes. Deviations the service auditor knows of belong in its own evaluation and results.
- [o] Investigate the 3 changes and weigh them in evaluating CC8.1
  > Known deviations are evidence about the control. The service auditor investigates their cause, tests further where needed, considers them in the conclusion on CC8.1, and reports them.
- Extend the sample by 15 changes and evaluate all 40 together
  > Extending the sample estimates the rate of failures not yet seen. It does nothing about the 3 deviations already known.

The service auditor considers all relevant evidence, including the service organization's own monitoring, not just the items it sampled. Deviations found that way are investigated for nature and cause, followed by further testing if the cause could reach other items (here, every change the developer deployed), and weighed in deciding whether CC8.1 was met. They are reported in the results with the extent of testing, even though the sample itself was clean.

```drawing
id: FIG-ISC-00742
# The 3 known changes count as much as the 25 sampled
text: Two groups of changes that the service auditor knows about. All 25 in its sample were approved. The 3 in Bear's own October report, outside the sample, were not.
svg h=290
<many name="file-text" count="25" across="13" x="0" y="0" size="58" step="76" />
<text x="0" y="200" font-weight="500">The sample</text><text class="ax" x="0" y="246">25 changes, all approved</text>
<many name="file-text" count="3" across="3" x="1160" y="0" size="58" step="76" green="1 2 3" />
<text x="1160" y="200" font-weight="500">Bear's own report</text><text class="ax" x="1160" y="246">3 changes, none approved</text>
[phone]
svg h=520 w=760
<many name="file-text" count="25" across="13" x="0" y="0" size="46" step="58" />
<text x="0" y="168" font-weight="500">The sample</text><text class="ax" x="0" y="214">25 changes, all approved</text>
<many name="file-text" count="3" across="3" x="0" y="300" size="46" step="58" green="1 2 3" />
<text x="0" y="410" font-weight="500">Bear's own report</text><text class="ax" x="0" y="456">3 changes, none approved</text>
```

</MultipleChoice>

---

## Tolerable Deviations and Sample Sizes {/* #tolerable-deviations-and-sample-sizes */}

<Picture name="height-bar" />

The **tolerable rate of deviation** is the highest rate at which a control can fail and still be considered effective. The service auditor sets it, and the rate it expects (usually none), before testing; with how often the control operates, those choices set the sample size. A lower tolerable rate, a higher expected rate, or a more frequent control means a larger sample. Firms set sizes in their own methodologies. Honeycomb & Hollow's is typical:

| How Often the Control Operates | Items Tested |
|---|---:|
| Annually | 1 |
| Quarterly | 2 |
| Monthly | 2 |
| Weekly | 5 |
| Daily, or many times a day | 25 |

Samples are planned on the expectation of no deviations. If a sample of 25 finds one deviation with an isolated cause, the service auditor may test 15 more items and evaluate all 40 together; the control is supported only if nothing else turns up. Samples of 1 or 2 cannot absorb a deviation, so one missed instance of an annual, quarterly, or monthly control means the control did not operate effectively. An automated control usually needs one instance tested, provided the general IT controls over changes to it operated effectively all period. Clean results from last year's examination do not shrink this year's sample: evidence from prior engagements does not reduce the testing of operating effectiveness, even when combined with evidence from the current period.

In plain terms, these sizes are built around tolerating about 1 failure in 10. If a control really failed 10% of the time, a random sample of 25 would come back clean only about 7% of the time. At 90% confidence, a clean sample of 25 shows that the population deviation rate is no more than 8.8%, and 1 deviation in 40 shows no more than 9.4%. Two deviations in 40 leave open a rate as high as 12.8%, more than the samples are built to tolerate. [Sampling for Tests of Controls](../../aud/audit-sampling/sampling-for-tests-of-controls.md#tolerable-deviation-rate) in AUD explains tolerable rates and the [upper deviation rate](../../aud/audit-sampling/sampling-for-tests-of-controls.md#step-2-determine-the-upper-deviation-rate). The exam tests the logic, not any firm's table.

```drawing
id: FIG-ISC-00147
# Two deviations in 40 could mean a rate above 10%
text: Three sample results at 90% confidence, against samples built to tolerate about 1 failure in 10. No deviations in 25 items show a rate of no more than 8.8%. One deviation in 40 shows no more than 9.4%. Two deviations in 40 leave open a rate as high as 12.8%, more than the samples tolerate.
svg h=390
<text x="1200" y="36" text-anchor="middle">Tolerable: about 10%</text>
<path d="M1200 58V390" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 9" fill="none" />
<text x="0" y="122">None in 25</text><bar x="300" y="72" width="792" class="gray" /><text x="1224" y="122">Up to 8.8%</text>
<text x="0" y="234">1 in 40</text><bar x="300" y="184" width="846" class="gray" /><text x="1224" y="234">Up to 9.4%</text>
<text x="0" y="346">2 in 40</text><bar x="300" y="296" width="888" class="gray" /><bar x="1212" y="296" width="240" class="green" /><text x="1476" y="346" fill="var(--green-text)">Up to 12.8%</text>
small Deviations found in the sample, and the highest rate they leave open
[phone]
svg h=490 w=760
<text x="0" y="38">None in 25</text><bar x="0" y="60" width="501.6" class="gray" /><text x="760" y="38" text-anchor="end">Up to 8.8%</text>
<text x="0" y="196">1 in 40</text><bar x="0" y="218" width="535.8" class="gray" /><text x="760" y="196" text-anchor="end">Up to 9.4%</text>
<text x="0" y="354">2 in 40</text><bar x="0" y="376" width="558" class="gray" /><bar x="582" y="376" width="147.6" class="green" /><text x="760" y="354" text-anchor="end" fill="var(--green-text)">Up to 12.8%</text>
<path d="M570 50V146M570 208V304M570 366V462" stroke="var(--text)" stroke-width="3" stroke-dasharray="10 9" fill="none" />
small The dashed line is the tolerable rate, about 10%.
```

<MultipleChoice id="MCQ-ISC-00745">

Honeycomb & Hollow LLP is planning its test of Polar Inc.'s daily review of security alerts in a SOC 2® Type 2 examination. Which of the following would allow the service auditor to select a smaller sample?

- Expecting some deviations rather than none
  > The more deviations the service auditor expects, the more items it must test to show that the rate stays below the tolerable rate. A higher expected rate calls for a larger sample.
- [o] Accepting a higher tolerable rate of deviation
  > A higher tolerable rate means the control can fail more often and still be considered effective, so fewer items are needed to support that conclusion.
- Clean results for this control in last year's examination
  > Evidence from prior engagements does not reduce the testing of operating effectiveness in the current period, even when combined with current evidence.
- Learning the review runs several times a day, not once
  > A control that operates more often has a larger population, which calls for at least as many items, not fewer.

Three planning choices drive the sample size for a test of controls: the tolerable rate of deviation, the expected rate of deviation, and how often the control operates. A higher tolerable rate reduces the sample; a higher expected rate increases it, and a more frequent control calls for at least as many items. The service auditor sets the tolerable and expected rates before testing, usually expecting no deviations. Prior years' results do not enter the calculation, because each Type 2 examination must obtain its own evidence that controls operated throughout the current period.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00746">

Honeycomb & Hollow LLP samples 25 of 365 daily reviews of Polar Inc.'s backup job report, a sample size built around tolerating about 1 failure in 10, and finds no deviations. Last year's examination also found none. Why does the clean sample support a conclusion that the review operated effectively?

- It proves the review was performed on every day of the period
  > A sample gives reasonable assurance, not proof. The other 340 days were not inspected, and a few of them could have been missed.
- It covers a large share of the period's 365 days
  > Twenty-five days is under 7% of the period. The sample size comes from the tolerable rate, not from the share of the population tested.
- [o] A 10% failure rate would rarely produce 25 clean days
  > If the review failed 1 day in 10, a random sample of 25 would come back clean only about 7% of the time. A clean result makes a rate that high unlikely.
- Combined with last year's results, it covers two full periods
  > Evidence from prior engagements does not reduce or add to the testing of operating effectiveness in the current period.

If the review truly failed 10% of the time, the chance that 25 randomly chosen days would all be clean is $0.9^{25}$, about 7%. So a clean sample is strong evidence that the failure rate is lower: at 90% confidence, a clean sample of 25 shows a population deviation rate of no more than 8.8%, within the roughly 10% the sample sizes are built to tolerate. The size of the sample, not its share of the population, gives this assurance, and last year's results play no part.

```drawing
id: FIG-ISC-00743
# If 1 review in 10 failed, 25 clean days would be rare
text: Chance that every sampled day is clean when 1 review in 10 really fails. It is 59% for 5 days, 35% for 10, 21% for 15, 12% for 20, and only 7% for 25.
columns h=340
- gray 5 days | 59%
- gray 10 days | 35%
- gray 15 days | 21%
- gray 20 days | 12%
- green 25 days | 7%
small Chance of a clean sample if the review fails 10% of the time
```

</MultipleChoice>

### Testing Automated Controls {/* #testing-automated-controls */}

<Picture name="test-once-machine" />

An automated control, such as a setting that rejects short passwords or a job that disables accounts when HR records a termination, does the same thing every time until someone changes it. So instead of drawing a sample, the service auditor tests it once for each condition it is meant to handle (a password one character too short is rejected; a recorded termination leads to a disabled account), often called a test of one. That single test speaks for the whole period only if the general IT controls around the automated control operated effectively all period: changes to its settings or code were authorized, tested, and approved (CC8.1), and only authorized people could make them (the logical access criteria in CC6).

When those general controls did not operate effectively, a test of one shows only that the control worked on the day it was tested. The service auditor then needs direct evidence about the rest of the period, such as the system's record of changes to the setting, or tests of the control at points spread across the period. Deviations in the general controls are reported under those controls and their criteria, not as deviations in the automated control.

```drawing
id: FIG-ISC-00148
# One test covers the period only if changes are controlled
text: Two rows of 12 months with one test of an automated control in each. Where the general IT controls over changes operated effectively all period, the one test speaks for all 12 months. Where they did not, it shows only that the control worked on the day it was tested, and the rest of the period needs evidence of its own.
svg h=420
<text x="0" y="36">General IT controls worked all period: the test speaks for every month</text>
<rect x="0" y="62" width="128" height="96" fill="var(--tint)" /><rect x="141" y="62" width="128" height="96" fill="var(--tint)" /><rect x="282" y="62" width="128" height="96" fill="var(--tint)" /><rect x="423" y="62" width="128" height="96" fill="var(--tint)" /><rect x="564" y="62" width="128" height="96" fill="var(--tint)" /><rect x="705" y="62" width="128" height="96" fill="var(--tint)" /><rect x="846" y="62" width="128" height="96" fill="var(--tint)" /><rect x="987" y="62" width="128" height="96" fill="var(--tint)" /><rect x="1128" y="62" width="128" height="96" fill="var(--tint)" /><rect x="1269" y="62" width="128" height="96" fill="var(--tint)" /><rect x="1410" y="62" width="128" height="96" fill="var(--tint)" /><rect x="1551" y="62" width="128" height="96" fill="var(--tint)" /><icon name="search-check" x="769" y="86" size="48" />
<text x="0" y="270">They did not: it speaks for the day of the test</text>
<rect x="0" y="296" width="128" height="96" fill="var(--track)" /><rect x="141" y="296" width="128" height="96" fill="var(--track)" /><rect x="282" y="296" width="128" height="96" fill="var(--track)" /><rect x="423" y="296" width="128" height="96" fill="var(--track)" /><rect x="564" y="296" width="128" height="96" fill="var(--track)" /><rect x="705" y="296" width="128" height="96" fill="var(--tint)" /><rect x="846" y="296" width="128" height="96" fill="var(--track)" /><rect x="987" y="296" width="128" height="96" fill="var(--track)" /><rect x="1128" y="296" width="128" height="96" fill="var(--track)" /><rect x="1269" y="296" width="128" height="96" fill="var(--track)" /><rect x="1410" y="296" width="128" height="96" fill="var(--track)" /><rect x="1551" y="296" width="128" height="96" fill="var(--track)" /><icon name="search-check" x="769" y="320" size="48" />
[phone]
svg h=480 w=760
<text x="0" y="36">General IT controls worked all period:</text><text x="0" y="82">the test speaks for every month</text>
<rect x="0" y="108" width="56" height="84" fill="var(--tint)" /><rect x="64" y="108" width="56" height="84" fill="var(--tint)" /><rect x="128" y="108" width="56" height="84" fill="var(--tint)" /><rect x="192" y="108" width="56" height="84" fill="var(--tint)" /><rect x="256" y="108" width="56" height="84" fill="var(--tint)" /><rect x="320" y="108" width="56" height="84" fill="var(--tint)" /><rect x="384" y="108" width="56" height="84" fill="var(--tint)" /><rect x="448" y="108" width="56" height="84" fill="var(--tint)" /><rect x="512" y="108" width="56" height="84" fill="var(--tint)" /><rect x="576" y="108" width="56" height="84" fill="var(--tint)" /><rect x="640" y="108" width="56" height="84" fill="var(--tint)" /><rect x="704" y="108" width="56" height="84" fill="var(--tint)" /><icon name="search-check" x="348" y="126" size="48" />
<text x="0" y="292">They did not: it speaks for</text><text x="0" y="338">the day of the test</text>
<rect x="0" y="364" width="56" height="84" fill="var(--track)" /><rect x="64" y="364" width="56" height="84" fill="var(--track)" /><rect x="128" y="364" width="56" height="84" fill="var(--track)" /><rect x="192" y="364" width="56" height="84" fill="var(--track)" /><rect x="256" y="364" width="56" height="84" fill="var(--track)" /><rect x="320" y="364" width="56" height="84" fill="var(--tint)" /><rect x="384" y="364" width="56" height="84" fill="var(--track)" /><rect x="448" y="364" width="56" height="84" fill="var(--track)" /><rect x="512" y="364" width="56" height="84" fill="var(--track)" /><rect x="576" y="364" width="56" height="84" fill="var(--track)" /><rect x="640" y="364" width="56" height="84" fill="var(--track)" /><rect x="704" y="364" width="56" height="84" fill="var(--track)" /><icon name="search-check" x="348" y="382" size="48" />
```

<MultipleChoice id="MCQ-ISC-00747">

The service auditor observes Polar Inc.'s identity platform reject a 13-character password, as its 14-character minimum requires (CC6.1). It also finds that administrators can change the platform's settings without approval and that 3 of 25 sampled changes had none (CC8.1). What should the service auditor do about the password control?

- Conclude that it operated effectively, based on the single test
  > One test shows only that the setting worked on the day tested. Because changes to the platform were not reliably controlled, it cannot speak for the rest of the period.
- Report three deviations in the password control
  > The three unapproved changes are deviations in the change management control and are reported there. Nothing yet shows that the password setting itself failed.
- [o] Check whether the setting changed during the period
  > With the change controls not operating effectively, the single test no longer covers the period. Direct evidence is needed, such as the platform's log of changes to the setting or tests at points across the period.
- Classify the password control as a design deficiency
  > A setting that rejects short passwords is suitably designed for the criterion. The open question is whether it stayed in place all period, which is a matter of operation.

An automated control can usually be tested once, because it does the same thing every time until someone changes it. That reasoning holds only if the general IT controls over changes to it operated effectively all period. When they did not, the service auditor obtains direct evidence that the control stayed as designed throughout the period, or tests it at several points. The change management deviations are reported under the change management control and evaluated against CC8.1.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00748">

Polar Inc.'s identity platform automatically disables a user's accounts when HR records a termination (CC6.2), which happened 210 times during the period. Controls over changes (CC8.1) and access (CC6) to the platform's configuration operated effectively all period. What is the least testing that would ordinarily support a conclusion that the automated control operated effectively throughout the period?

- Inquiry of the identity manager about how the control works
  > Inquiry alone never supports a conclusion on operating effectiveness. It must be combined with inspection, observation, or reperformance.
- [o] Tracing one recorded termination to its disabled accounts
  > An automated control does the same thing every time until someone changes it. With the general IT controls over changes and access effective all period, a test of one speaks for the whole period.
- A random sample of 25 terminations drawn across the period
  > A sample of 25 is the size for a manual control performed many times a day. An automated control does not vary from item to item, so sampling adds little.
- Examination of all 210 terminations recorded in the period
  > Testing every termination would support the conclusion, but it is far more than needed. The test of one, backed by effective general IT controls, already does.

An automated control is tested once for each condition it is meant to handle, often called a test of one: here, that a recorded termination leads to disabled accounts. That single test covers the whole period only because the general IT controls around the control operated effectively all period: changes to its settings or code were authorized, tested, and approved (CC8.1), and only authorized people could make them (CC6). Had those controls failed, the service auditor would need direct evidence about the rest of the period.

</MultipleChoice>

### Is the Population Complete? {/* #is-the-population-complete */}

<Picture name="missing-names-in-list" />

A sample can speak only for the population it was drawn from. If the list of terminations, changes, or tickets leaves some out, the missing items never had a chance of being selected, and a clean sample says nothing about them. So before selecting anything, the service auditor evaluates whether the population is complete and accurate. The list is information produced by the service organization, and the service auditor obtains evidence about its reliability: it checks the period and filters of the query or report that produced the list, and compares the list with an independent source. Tracing items from the independent source into the list is what tests completeness. Case 3 in [SOC 2® Control Cases](./soc-2-control-cases.md#case-3-security) does this by agreeing the count of terminations in the HR system to payroll records.

The same applies to a report that a control itself relies on. When a manager reviews a weekly system report of new privileged accounts, the review is only as good as the report: an account the report leaves out is never reviewed, however carefully the manager reads. The service auditor therefore tests the report too, by reperforming the query that produces it or by testing its logic along with the general IT controls that protect it.

**Example:** Before sampling Polar Inc.'s production changes, Honeycomb & Hollow obtains the change system's list of 1,140 changes for the period and agrees it to the deployment pipeline's log of every deployment. The two agree, so the population is complete. Had the log shown deployments with no ticket, those changes would have been missing from the population, and each would also have been a change made outside the approval control.

<MultipleChoice id="MCQ-ISC-00749">

To test how Bear Co. disables departing employees' access (CC6.2), a service auditor plans to sample 25 terminations. The examination covers January 1 through December 31, Year 2, but the HR system's list of 190 terminations was run on December 1 and ends at November 30. What should the service auditor do before selecting the sample?

- Select 25 from the 190 listed, since November 30 is close to year-end
  > December's terminations would have no chance of being selected, so the sample could say nothing about a month of the period.
- Reduce the sample to 23, in proportion to the 11 months covered
  > Sample size depends on how often the control operates and the tolerable rate, not on the share of the period listed. December would still be untested.
- Obtain management's written statement that December had no terminations
  > A representation is not evidence about the population. The service auditor can get December's terminations from the HR system directly.
- [o] Obtain December's terminations and include them in the population
  > The population must cover the whole period. Adding December's terminations, from a list whose period and filters the service auditor checks, gives every termination a chance of selection.

A sample speaks only for the population it is drawn from, so the service auditor first makes sure the population is complete for the whole period. A list run on December 1 leaves out December, so the service auditor obtains the missing month, checks the query's period and filters, and compares the list with an independent source such as payroll records before selecting 25 terminations from the full year.

```drawing
id: FIG-ISC-00744
# No one who left in December could be picked
text: Twelve months of terminations. The HR list, run on December 1, covers January through November, with 190 terminations. December is not on the list, so no December termination could be selected.
svg h=250
<text class="ax" x="0" y="36">January 1</text><text class="ax" x="1679" y="36" text-anchor="end">December 31</text>
<rect x="0" y="60" width="128" height="96" fill="var(--track)" /><rect x="141" y="60" width="128" height="96" fill="var(--track)" /><rect x="282" y="60" width="128" height="96" fill="var(--track)" /><rect x="423" y="60" width="128" height="96" fill="var(--track)" /><rect x="564" y="60" width="128" height="96" fill="var(--track)" /><rect x="705" y="60" width="128" height="96" fill="var(--track)" /><rect x="846" y="60" width="128" height="96" fill="var(--track)" /><rect x="987" y="60" width="128" height="96" fill="var(--track)" /><rect x="1128" y="60" width="128" height="96" fill="var(--track)" /><rect x="1269" y="60" width="128" height="96" fill="var(--track)" /><rect x="1410" y="60" width="128" height="96" fill="var(--track)" /><rect x="1551" y="60" width="128" height="96" fill="var(--tint)" />
<text x="0" y="214">On the list: 190 terminations</text><text x="1679" y="214" text-anchor="end" fill="var(--green-text)">Not on it: December</text>
[phone]
svg h=230 w=760
<text class="ax" x="0" y="36">January 1</text><text class="ax" x="760" y="36" text-anchor="end">December 31</text>
<rect x="0" y="60" width="56" height="84" fill="var(--track)" /><rect x="64" y="60" width="56" height="84" fill="var(--track)" /><rect x="128" y="60" width="56" height="84" fill="var(--track)" /><rect x="192" y="60" width="56" height="84" fill="var(--track)" /><rect x="256" y="60" width="56" height="84" fill="var(--track)" /><rect x="320" y="60" width="56" height="84" fill="var(--track)" /><rect x="384" y="60" width="56" height="84" fill="var(--track)" /><rect x="448" y="60" width="56" height="84" fill="var(--track)" /><rect x="512" y="60" width="56" height="84" fill="var(--track)" /><rect x="576" y="60" width="56" height="84" fill="var(--track)" /><rect x="640" y="60" width="56" height="84" fill="var(--track)" /><rect x="704" y="60" width="56" height="84" fill="var(--tint)" />
<text x="0" y="202">190 on the list</text><text x="760" y="202" text-anchor="end" fill="var(--green-text)">December missing</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00750">

Each week, Polar Inc.'s security manager reviews a system report of new privileged accounts (CC6.3). The service auditor inspects the signed reports and follow-up notes for 5 of the period's 52 weeks and finds no deviations. What other evidence does the service auditor need to conclude that the review operated effectively?

- Her written statement that she reviewed every weekly report
  > A representation is management's word, not evidence that the review was performed or that the report was complete.
- [o] Evidence that the report included every new privileged account
  > The review covers only what the report lists. Reperforming the report's query, or testing its logic and the general IT controls over it, shows that no new account was left out.
- Evidence that no privileged account was misused during the period
  > Whether harm occurred is not the test. The question is whether the control operated as designed.
- A walkthrough of one week's review with the security manager
  > A walkthrough shows how the control works and that it is in place. It says nothing about whether the report was complete.

When a control relies on a report produced by the service organization's system, the control is only as good as the report. A privileged account missing from the weekly report would never be reviewed, however carefully the security manager read it. So along with testing the review, the service auditor obtains evidence that the report is complete and accurate, by reperforming its query or by testing its logic and the general IT controls that protect it.

</MultipleChoice>

### Selecting the Items {/* #selecting-the-items */}

<Picture name="lottery-balls" />

The service auditor, not the service organization, chooses which items to test. It selects them from the whole population for the whole period, at random, systematically from a random start (every 10th change, say), or by another method that gives every item a chance of selection, so that the selection represents the population and the service organization cannot predict it. A set of items that management chooses, however well meant, is not a sample of the population: it shows only the items management chose to show.

Testing need not wait until the period ends. The service auditor often tests at an interim date and then covers the rest of the period, usually by selecting more items from the months after the interim test, so that the sample spans the whole period. Without that, nothing would show how the control operated in the last months.

**Example:** Polar Inc.'s daily backup review calls for 25 days. At an October interim visit, Honeycomb & Hollow selects 19 days at random from January through September, about three quarters of the year. After year-end it selects 6 more from October through December, so the 25 days span the whole period.

<MultipleChoice id="MCQ-ISC-00751">

The service auditor is about to sample Bear Co.'s 600 production changes for the period to test its change approval control (CC8.1). To save time, Bear's IT manager offers 25 change tickets she has already pulled and organized, which she describes as representative of the year's changes. What should the service auditor do?

- Test the 25 tickets, since the IT manager knows the population best
  > Knowing the population is no substitute for an unbiased selection. Items chosen by management show only what management chose to show.
- Test the 25 tickets and obtain a representation that they are typical
  > A representation does not turn management's selection into a sample. The items still did not have an equal chance of selection.
- [o] Decline and select its own items from the full population
  > The service auditor selects items itself, from the whole population for the whole period, by a method that gives every item a chance of selection and that management cannot predict.
- Test the 25 tickets and add 15 more selected at random
  > Adding random items does not fix the 25 chosen by management, and 15 random items alone are fewer than the methodology requires.

Items for a test of controls are selected by the service auditor, at random, systematically from a random start, or by another method that gives every item in the population a chance of selection. A selection prepared by the service organization could, intentionally or not, leave out the changes that skipped approval. The service auditor can still accept the IT manager's help in retrieving the tickets it selects.

</MultipleChoice>

---

## From Test Result to Report {/* #from-test-result-to-report */}

A Type 2 SOC 2® report usually presents the service auditor's tests of controls and results in its fourth section, next to the criteria and controls. [Reporting on SOC Engagements](./reporting-on-soc-engagements.md#preparing-test-results-for-a-soc-2-report) shows the layout.

### Writing the Test Result {/* #writing-the-test-result */}

<Picture name="typing" />

Each entry gives the criterion, the control as stated in the description, the test performed, and the results. The test description says what the service auditor did (inquiry, inspection, observation, or reperformance) and whether it covered all items or a selection, with the number tested. With no deviations, the result reads "No exceptions noted." With deviations, the attestation standards and the SOC 2® guide require the result to state:

- The **extent of testing** that found them, including the **number of items tested**.
- The **number and nature** of the deviations.
- Every deviation, **even if the criterion was still met**. Materiality decides the opinion, not whether a deviation is disclosed, because a deviation that does not change the opinion may still matter to a particular user.

It also helps users to give the **cause**, where the service auditor has identified it. Write facts, in the service auditor's voice. "Minor exception noted" minimizes the deviation and gives no count, "isolated and not significant" puts a conclusion where only facts belong, and "management has since corrected the issue" is management's claim, which does not change what happened during the period. Case 2 in [SOC 2® Control Cases](./soc-2-control-cases.md#case-2-availability) shows a result written properly.

<MultipleChoice id="MCQ-ISC-00752">

Polar Inc.'s control requires a second engineer to approve each production change before deployment (CC8.1). The service auditor finds no such approval for 2 of 25 sampled changes. It concludes that CC8.1 was still met because another tested control addressed the risk. Which results entry should appear in the report?

- [o] "Exception noted. For 2 of the 25 changes sampled, no approval was recorded before deployment."
  > This gives the number of items tested and the number and nature of the deviations, in factual terms. It is reported even though CC8.1 was met.
- "No exceptions noted. The 2 unapproved changes did not affect the achievement of CC8.1."
  > Every deviation is reported, even when the criterion is still met. The opinion, not the results, reflects the conclusion that CC8.1 was met.
- "Minor exception noted. The 2 unapproved changes were isolated and not significant."
  > "Minor" plays down the deviations, "isolated and not significant" states conclusions rather than facts, and the entry omits the number of items tested.
- "Exception noted. Management has since configured the pipeline to require approval for every change."
  > A fix is management's statement about events after the deviations. It belongs in management's response in the other information section, not in the service auditor's results.

When a test finds deviations, the results state the extent of testing, including the number of items tested, and the number and nature of the deviations, even if the service auditor concludes that the criterion was met. The entry is factual and in the service auditor's voice; adding the cause, where the service auditor has identified it, helps users. Conclusions about significance belong in the opinion, and management's fixes belong in its own response.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00753">

Polar Inc.'s database administrator reviews and signs a daily report of changes to database permissions (CC6.3). The service auditor inspected the signed report for a random selection of 25 of the 365 days in the period and found no deviations. Which of the following test descriptions should appear next to the control in Polar's SOC 2® report?

- "Tested the daily review and determined that it operated effectively."
  > A test description says what the service auditor did, not what it concluded. The conclusion belongs in the opinion, and the entry omits the number of days tested.
- [o] "Inspected the signed report for a sample of 25 of the 365 days."
  > It names the procedure (inspection), shows that it covered a selection rather than all items, and gives the number tested.
- "Inquired of the database administrator about the daily review."
  > Inquiry alone cannot support operating effectiveness, and this leaves out the inspection the service auditor actually performed.
- "Inspected the signed reports and noted that each was reviewed."
  > It names the procedure but not whether it covered all items or a selection, or how many were tested.

Each entry gives the criterion, the control as stated in the description, the test performed, and the results. The test description says what the service auditor did (inquiry, inspection, observation, or reperformance) and whether the test covered all items or a selection, with the number tested. Here the service auditor inspected 25 of 365 days, and with no deviations the results column reads "No exceptions noted." Whether the control operated effectively is a conclusion for the opinion.

```drawing
id: FIG-ISC-00745
# What a reader sees beside the control
text: A table. Criterion: CC6.3. Control: The administrator reviews and signs a daily report. Test: Inspected the signed report for 25 of the 365 days. Result: No exceptions noted.
table Part of the entry | What it says
- Criterion | CC6.3
- Control | The administrator reviews and signs a daily report
- __Test__ | Inspected the signed report for 25 of the 365 days
- Result | No exceptions noted
```

</MultipleChoice>

### Management's Response {/* #managements-response */}

<Picture name="letter-desk" />

Management's explanations and fixes are its own statements, so they do not go in the results. If included in the report, they go in a separate section of other information provided by the service organization, usually the fifth. The service auditor reads it for material inconsistencies with the description and results, and asks management to correct any, but does not cover it in the opinion.

<MultipleChoice id="MCQ-ISC-00754">

Polar Inc.'s SOC 2® Type 2 report will include a section of other information containing management's responses to exceptions. The service auditor's results report that the quarterly restore test was not performed in 2 of the 4 quarters. Management's draft response reads: "Restore tests were performed every quarter, as our policy requires." What should the service auditor do?

- Revise its results so that they agree with management's response
  > The results report what the service auditor found. Management's statement, which the evidence contradicts, is no reason to change them.
- [o] Ask management to correct the inconsistency
  > The service auditor reads the other information for material inconsistencies with the description and results. A response that contradicts a reported exception is one, and management should correct it.
- Extend its opinion to cover management's response
  > The opinion does not cover other information. Extending it would put the service auditor's assurance on management's own statements.
- Nothing, since the opinion does not cover other information
  > The opinion does not cover the section, but the service auditor still reads it and acts on material inconsistencies so that the report does not mislead users.

Management's responses are its own statements, so they go in a separate section of other information, not in the service auditor's results, and the opinion does not cover them. The service auditor still reads that section for material inconsistencies with the description and the results. A response saying every test was performed, when the results report two quarters without one, is a material inconsistency, and the service auditor asks management to correct it.

</MultipleChoice>

### When the Opinion Is Modified {/* #when-the-opinion-is-modified */}

Many unmodified Type 2 reports list exceptions. The opinion is modified only when, considering all the controls that address it, a **criterion is not met**:

- A **design deficiency** modifies the opinion on suitability of design and, in a Type 2 report, on operating effectiveness too.
- **Operating deviations** that leave a criterion unmet modify only the opinion on operating effectiveness.
- The opinion is **qualified** when the problem is confined to one or a few criteria, and **adverse** when it is pervasive.

A paragraph before the opinion explains the modification, and the opinion reads "except for" that matter. Separately, if a deficiency or deviation caused a **system incident**, a significant failure to achieve a commitment or requirement, description criterion DC4 requires the description to disclose it; if it does not, the opinion on the description is modified too. [Reporting on SOC Engagements](./reporting-on-soc-engagements.md#types-of-opinions-and-report-modifications) covers opinion types and wording.

<MultipleChoice id="MCQ-ISC-00755">

Bear Co. commits to encrypting all client data in transit. Its file transfer service, configured exactly as described, accepts unencrypted connections on request. No other control addresses the risk, so CC6.7, and only CC6.7, is not met. Which opinions should the service auditor modify in Bear's SOC 2® Type 2 report?

- The opinion on suitability of design only
  > That would be the effect in a Type 1 report, which has no opinion on operating effectiveness. In a Type 2 report, a control that could not meet the criterion even when performed perfectly cannot have operated effectively to meet it.
- The opinion on operating effectiveness only
  > Operating deviations in a suitably designed control affect only the opinion on operating effectiveness. Here the service works exactly as configured; the design is the problem.
- [o] The opinions on suitability of design and operating effectiveness
  > A design deficiency that leaves a criterion unmet modifies the opinion on design and, in a Type 2 report, the opinion on operating effectiveness too, each qualified for CC6.7.
- The opinions on the description, design, and operating effectiveness
  > The description states the configuration accurately, so it is presented in accordance with the description criteria. Only the controls fall short.

A design deficiency means the control would not meet the criterion even if it operated exactly as described. In a Type 2 report it therefore modifies both the opinion on suitability of design and the opinion on operating effectiveness for the affected criterion. Because the problem is confined to CC6.7, both are qualified rather than adverse, with a paragraph before the opinion explaining the matter. The opinion on the description is unaffected, because the description presents the system as it actually is.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00756">

As described, Bear Co.'s VPN requires multi-factor authentication, and alerts of changes to that setting are reviewed daily. The service auditor finds that an upgrade switched the setting off for five weeks and the alerts went unreviewed. No unauthorized access occurred, but no other control addresses the risk, so CC6.1 alone is not met. Which opinion should be modified in the SOC 2® Type 2 report?

- [o] The opinion on operating effectiveness only
  > The VPN setting and the daily alert review would meet CC6.1 if they operated as designed. They did not for five weeks, so only the opinion on operating effectiveness is qualified.
- The opinion on suitability of design only
  > The design is suitable: required multi-factor authentication plus a daily review of changes to the setting. The failure was in operation.
- The opinions on suitability of design and operating effectiveness
  > Both opinions are modified when the design is deficient. Here the controls were suitably designed and failed to operate, which affects only operating effectiveness.
- No opinion, since no unauthorized access occurred
  > Whether harm occurred is not the test. For five weeks, no control provided reasonable assurance, so CC6.1 was not met.

Operating deviations that leave a criterion unmet modify only the opinion on operating effectiveness; a design deficiency modifies the opinion on design and, in a Type 2 report, the opinion on operating effectiveness too. Because the problem is confined to CC6.1, the opinion is qualified rather than adverse, with a paragraph before the opinion explaining the matter. The results also report the deviations in both controls.

</MultipleChoice>

### Using Internal Audit's Work {/* #using-internal-audits-work */}

<Picture name="borrowed-helpers" />

Many service organizations have an internal audit function that tests controls during the year. The service auditor may use that work as evidence about operating effectiveness, but only after evaluating three things: the function's objectivity (its place in the organization and the policies that keep it apart from the operations it tests, such as reporting to the audit committee rather than to the managers whose controls it tests), its competence, and whether it applies a systematic and disciplined approach, including quality control. The more judgment a test calls for, or the higher the risk, the less the service auditor uses internal audit's work and the more it does itself. Before using the work, the service auditor tests it, for example by reperforming some of the items internal audit tested.

The use shows up in the report in the description of tests and results, which describes internal audit's work and the service auditor's own procedures with respect to that work, so readers can see whose testing supports each result. The opinion does not refer to internal audit at all: internal auditors are employees of the service organization, not independent of it, and the service auditor alone is responsible for the opinion.

**Example:** Polar Inc.'s internal audit team, which reports to the audit committee, inspected evidence of the weekly firewall rule review for all 52 weeks. Honeycomb & Hollow evaluates the team, reperforms its inspection for 5 of the weeks, and gets the same results. Its test description reads: "Internal audit inspected evidence of the review for each of the 52 weeks in the period. The service auditor reperformed internal audit's inspection for 5 of the 52 weeks and noted no differences." The result reads "No exceptions noted."

<MultipleChoice id="MCQ-ISC-00757">

In Polar Inc.'s SOC 2® Type 2 examination, Honeycomb & Hollow LLP used the internal audit function's testing of a quarterly access review as evidence, after evaluating the function's objectivity and competence and reperforming some of its tests. Where in the report should the use of internal audit's work be described?

- [o] In the description of tests, with the service auditor's procedures
  > The description of tests and results describes internal audit's work and the service auditor's procedures with respect to it, so readers know whose testing supports the result.
- In the opinion paragraph, dividing responsibility for the conclusion
  > The opinion makes no reference to internal audit. The service auditor alone is responsible for it, whatever work it used.
- In management's assertion, since internal audit is part of management
  > The assertion is management's statement about the description and controls. How the service auditor gathered its evidence is described in the service auditor's own tests and results.
- Nowhere, since the service auditor evaluated and tested the work
  > Evaluating and testing the work is what allows the service auditor to use it. Readers are still told, in the description of tests, that internal audit performed it.

When the service auditor uses the work of the internal audit function in testing controls, the description of tests and results describes that work and the service auditor's procedures with respect to it. The opinion does not mention internal audit, because internal auditors are not independent of the service organization and the service auditor's responsibility for the opinion is not shared or reduced by using their work.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00758">

Honeycomb & Hollow LLP is deciding whether to use the work of Polar Inc.'s internal audit function, which tested Polar's change management controls (CC8.1) during the year and found no deviations. Which of the following findings would most limit the service auditor's use of that work?

- Its staff are employees of Polar rather than outside contractors
  > Internal auditors are normally employees. Objectivity comes from the function's place in the organization and its policies, not from who employs the staff.
- It is not independent of Polar as the AICPA Code defines independence
  > Internal auditors are never independent of their employer in that sense. The test for using their work is objectivity and competence, not independence.
- It documents its tests in its own working paper format
  > The format of internal audit's documentation does not affect whether its work can be used, as long as the service auditor can evaluate and reperform it.
- [o] It reports to the CIO, who manages the controls it tested
  > A function that reports to the manager responsible for the controls it tests lacks objectivity, which sharply limits, and may rule out, use of its work for those controls.

Before using internal audit's work, the service auditor evaluates the function's objectivity, its competence, and whether it applies a systematic and disciplined approach. Objectivity depends on the function's status and policies: reporting to the audit committee supports it, while reporting to the CIO, whose change management controls it tested, undermines it. Internal auditors are not independent of the service organization in any case, which is why the service auditor tests their work and makes all significant judgments itself.

```drawing
id: FIG-ISC-00746
# Internal audit tests the work of its own boss
text: The CIO: Change management: Runs the controls; Internal audit: Tests those controls.
tree
- The CIO
  - Change management ;; Runs the controls
  - Internal audit ;; __Tests those controls__
```

</MultipleChoice>

---

## Summary Decision Table {/* #summary-decision-table */}

| What the Evidence Shows | Classification | Criterion Met? | Report Effect |
|---|---|---|---|
| A needed control is missing, or would fail even if performed perfectly ([Case 1](./soc-2-control-cases.md#case-1-processing-integrity)) | Design deficiency | Usually no | Modified opinion on design and, in Type 2, operation; disclose any system incident |
| Deviations with an isolated cause, within the tolerable rate ([Case 4](./soc-2-control-cases.md#case-4-confidentiality-and-privacy)) | Operating deviation | Yes | Exception in the results; unmodified opinion |
| Deviations above the tolerable rate, but another tested control meets the criterion in time ([Case 2](./soc-2-control-cases.md#case-2-availability)) | Operating deviation | Yes | Exception in the results; unmodified opinion |
| Deviations above the tolerable rate or systematic, with nothing else in place ([Case 3](./soc-2-control-cases.md#case-3-security)) | Operating deviation | No | Exception in the results; modified opinion on operation |
| Item handled as the control provides, such as a documented legal hold ([Case 4](./soc-2-control-cases.md#case-4-confidentiality-and-privacy)) | Neither | Yes | No exception |
| A user entity skipped a CUEC, or a carved-out vendor's control failed | Not the service organization's control | Not evaluated | No exception; the opinion is conditioned on CUECs and CSOCs |

---

## Common Traps {/* #common-traps */}

- **"No exceptions noted" does not mean the criterion is met.** Testing the controls that exist cannot reveal one that does not, as [Case 1](./soc-2-control-cases.md#case-1-processing-integrity) shows.
- **Fixing a problem does not erase it.** A deviation during the period stays in the results even if fixed before the report date, and a design gap closed in October still leaves the months before it. Remediation belongs in management's response.
- **No harm is not the test.** The accounts in [Case 3](./soc-2-control-cases.md#case-3-security) were never used, and CC6.2 was still not met.
- **An exception does not automatically modify the opinion,** and a deviation judged immaterial is still reported.
- **Missing evidence is a deviation; an exception the control allows is not.** Corroborate the explanation either way, since inquiry alone cannot clear an exception.
- **Know whose control failed.** A skipped CUEC, or a failed control at a carved-out subservice organization, is not a deviation in the service organization's controls. The service auditor tests the service organization's own monitoring of the subservice organization instead.
- **A described control that was never put in place is not a deviation.** The description does not present the system as implemented, and the criterion may be left without a suitably designed control.

<MultipleChoice id="MCQ-ISC-00759">

Polar Inc. carves out Kingfisher Industries, which operates its data centers, and has a control under which its security team reviews Kingfisher's SOC 2® report each year. The latest report discloses that departed Kingfisher staff kept badge access to a server room for three months. How should Polar's service auditor treat Kingfisher's exception?

- As a deviation in Polar's physical access controls
  > The badge control is Kingfisher's, not Polar's. Under the carve-out method, it is a complementary subservice organization control that Polar's examination does not test.
- As a design deficiency in Polar's physical access controls
  > Nothing shows that any of Polar's own controls is missing or too weak. The exception arose in a control the description assumes Kingfisher performs.
- [o] As a matter for testing Polar's monitoring of Kingfisher
  > The service auditor tests Polar's own monitoring control: whether Polar's team noticed the exception, evaluated its effect on Polar's commitments, and followed up with Kingfisher.
- As outside the examination, needing no further procedures
  > Kingfisher's controls are outside the examination, but Polar's monitoring of Kingfisher is inside it, and the exception is evidence for testing that control.

Know whose control failed. Under the carve-out method, the subservice organization's controls are excluded from the examination, and the opinion is conditioned on the complementary subservice organization controls (CSOCs) operating as assumed. A failure at Kingfisher is therefore not a deviation in Polar's controls. What the examination does cover is Polar's own monitoring of Kingfisher, so the service auditor tests whether Polar's annual review caught the exception and responded to it appropriately.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00760">

Polar Inc.'s description states that a data loss prevention tool blocks any email containing a customer's bank account number from leaving the company (CC6.7). During Polar's SOC 2® Type 2 examination, the service auditor learns that Polar bought the tool but never installed it. No other control addresses the risk. How should the service auditor view this matter?

- [o] As a description misstatement and a design deficiency
  > The description presents a control that was never put in place, so it is not fairly presented, and with no other control, CC6.7 is left without a suitably designed control.
- As an operating deviation in the tool for the period
  > A deviation is an instance in which a control in place did not operate as designed. This control never existed, so there was nothing to operate.
- As neither, since the tool was purchased as described
  > Buying a tool does not put a control in place. The description says the tool blocks emails, and it never blocked any.
- As a matter for management's response only
  > Management's response holds management's own explanations and fixes. A control that was never implemented goes to the description and to the design of controls.

A described control that was never put in place is not a deviation. The description does not present the system as it was actually designed and implemented, which affects the opinion on the description, and the criterion may be left without a suitably designed control. Here no other control addresses the risk of account numbers leaving by email, so the missing tool is also a design deficiency for CC6.7, which in a Type 2 report reaches operating effectiveness too.

</MultipleChoice>

### Deviations at an Included Subservice Organization {/* #deviations-at-an-included-subservice-organization */}

<Picture name="supplier-room-opened" />

The carve-out trap has a mirror image. Under the inclusive method, the subservice organization's relevant controls are part of the description, its management provides its own written assertion, and the service auditor tests its controls along with the service organization's. A failure at the subservice organization is then a deviation within the examination, not something outside it. The service auditor investigates its nature and cause, decides whether it is isolated or systematic, evaluates it with all the other controls that address the criterion, wherever they are performed, and reports it in the results like any other deviation. If the criterion is not met because of it, the opinion is modified just as it would be for a failure at the service organization itself.

So the first question about any failure at a vendor is how the vendor is presented. Under the carve-out method, the service auditor looks at the service organization's monitoring of the vendor; under the inclusive method, it evaluates the vendor's deviation directly.

**Example:** **Bear Co.** presents Kingfisher Industries, which operates its data center, by the inclusive method. Kingfisher's quarterly review of who holds server room badges (CC6.4) is in Bear's description. Honeycomb & Hollow selects 2 of the 4 quarters and finds that one review was not performed. For a quarterly control, one miss means the control did not operate effectively, so the service auditor reports the exception and considers whether another tested control, at Bear or at Kingfisher, addressed physical access in time.

```drawing
id: FIG-ISC-00149
# Is the vendor inside the examination?
text: Two ways to present a vendor whose control failed. Under the carve-out method, only the company is inside the examination, and the service auditor tests how the company monitors the vendor. Under the inclusive method, the company and the vendor are both inside, so the vendor's failure is a deviation in the examination.
svg h=420
<rect x="0" y="0" width="340" height="280" fill="var(--building)" /><picture name="office" x="170" y="190" width="160" height="160" /><text x="170" y="244" text-anchor="middle">The company</text><g style="filter:grayscale(1) opacity(0.5)"><picture name="servers" x="540" y="190" width="160" height="160" /></g><text x="540" y="244" text-anchor="middle">The vendor</text>
<text x="0" y="356" font-weight="500">Carve-out</text><text class="ax" x="0" y="402">Test how the company watches the vendor</text>
<rect x="920" y="0" width="720" height="280" fill="var(--building)" /><picture name="office" x="1090" y="190" width="160" height="160" /><text x="1090" y="244" text-anchor="middle">The company</text><picture name="servers" x="1470" y="190" width="160" height="160" /><text x="1470" y="244" text-anchor="middle">The vendor</text>
<text x="920" y="356" font-weight="500">Inclusive</text><text class="ax" x="920" y="402">The vendor's failure is a deviation</text>
[phone]
svg h=880 w=760
<rect x="0" y="0" width="360" height="280" fill="var(--building)" /><picture name="office" x="180" y="190" width="160" height="160" /><text x="180" y="244" text-anchor="middle">The company</text><g style="filter:grayscale(1) opacity(0.5)"><picture name="servers" x="570" y="190" width="160" height="160" /></g><text x="570" y="244" text-anchor="middle">The vendor</text>
<text x="0" y="342" font-weight="500">Carve-out</text><text class="ax" x="0" y="388">Test how the company watches it</text>
<rect x="0" y="480" width="760" height="280" fill="var(--building)" /><picture name="office" x="180" y="670" width="160" height="160" /><text x="180" y="724" text-anchor="middle">The company</text><picture name="servers" x="570" y="670" width="160" height="160" /><text x="570" y="724" text-anchor="middle">The vendor</text>
<text x="0" y="822" font-weight="500">Inclusive</text><text class="ax" x="0" y="868">The vendor's failure is a deviation</text>
```

<MultipleChoice id="MCQ-ISC-00761">

Bear Co. presents Kingfisher Industries, its data center operator, by the inclusive method. Kingfisher's control requires a departing employee's badge access to be removed on the last day of work (CC6.4), but 4 of 25 sampled removals were 2 to 3 weeks late. How should Bear's service auditor treat the 4 late removals?

- [o] As deviations to evaluate and report, like Bear's own
  > Under the inclusive method, Kingfisher's controls are part of the examination, so its deviations are investigated, evaluated against CC6.4, and reported like any other.
- As failures of CSOCs, which the examination does not test
  > CSOCs are the carve-out method's assumed controls. Under the inclusive method, Kingfisher's controls are described and tested.
- As evidence only for testing Bear's monitoring of Kingfisher
  > That is the approach under the carve-out method. Here Kingfisher's control is itself in the examination, so its deviations are evaluated directly.
- As matters for Kingfisher's own SOC report rather than Bear's
  > Under the inclusive method, Bear's report covers Kingfisher's controls, and the service auditor's opinion covers them too.

How a failure at a vendor is treated depends on how the vendor is presented. Under the carve-out method, the subservice organization's controls are excluded, and the service auditor tests the service organization's monitoring of them. Under the inclusive method, they are included in the description, covered by the subservice organization's own assertion, and tested, so 4 late removals in 25 are deviations within the examination. The service auditor investigates them, evaluates whether CC6.4 was met considering all controls that address it, and reports them in the results.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Design vs. operation | A design deficiency means a needed control is missing or too weak even if run perfectly; an operating deviation means a properly designed control failed to run as described |
| Investigating deviations | Always investigate nature and cause to decide whether the failure is isolated or systematic, and whether fraud or another criterion is involved |
| Sample sizes and extensions | Attribute sampling rates depend on control frequency and tolerable deviation rate; systematic deviations are scoped across the affected period rather than sampled away |
| Compensating controls | A failed control does not automatically modify the opinion if another tested control meets the criterion in time, though the exception is still reported |
| Carve-out vs. inclusive vendors | Under carve-out, test the service organization's monitoring of the vendor; under inclusive, evaluate the vendor's deviations directly inside the examination |
| Never-implemented control | A described control that was never put in place is a description misstatement and potentially a design deficiency, not an operating deviation |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00076 */} In Polar Inc.'s Type 2 examination, classify each finding as a design deficiency, an operating deviation, or neither. (a) Polar Inc. requires backups to be encrypted (CC6.1), but encryption was turned off for 6 weeks during a backup tool upgrade. (b) The vulnerability scanning procedure (CC7.1) covers Polar Inc.'s servers but not the container images the platform runs on. (c) A customer never removed its departed bookkeeper's access to the platform; the description lists removing customers' own users as a CUEC.

2. {/* #PRB-ISC-00077 */} Polar Inc.'s security team reviews a report of failed sign-in attempts every day (CC7.2). Honeycomb & Hollow tests 25 days and finds one with no evidence of review, then tests 15 more and finds another. What is the deviation rate, and what should the service auditor conclude and report?

3. {/* #PRB-ISC-00078 */} Polar Inc.'s control states that support tickets reporting a suspected security incident are escalated to the security team within 1 hour (CC7.3). The service auditor tests 25 of the 64 such tickets and finds 2 escalated after 3 hours and 5 hours. The support manager explains that both arrived overnight, when the queue is not monitored. Write the results entry, then say what the cause suggests.

4. {/* #PRB-ISC-00079 */} **Panda Industries** is getting its first SOC 2® report, a Type 1 as of March 31, 2026, covering security and availability. It commits to recovering from the loss of an entire cloud region within 4 hours, but copies its backups only within the same region as production. What is the finding, and how does it affect the report?

:::tip[Answers]

1. (a) An **operating deviation**: the encryption requirement is suitably designed and was switched off for part of the period. (b) A **design deficiency**: the procedure leaves out part of the population, so performing it perfectly would still leave the container images unscanned. (c) **Neither** for Polar Inc.: the CUEC is the customer's control, outside the examination, and the opinion is already conditioned on user entities performing it.

2. Two deviations in 40 days, a **5% sample rate**. The methodology supports at most 1 deviation in 40, and 2 in 40 leave open a population rate as high as 12.8% at 90% confidence, above the tolerable 10%. The **daily review did not operate effectively**. If other tested controls meet CC7.2 in time, such as automated alerts on repeated failed sign-ins, the opinion can be unmodified; if not, it is qualified for CC7.2. Either way, the result reports both: "For 2 of the 40 days sampled, there was no evidence that the failed sign-in report was reviewed."

3. "Exception noted. For 2 of the 25 tickets sampled, the suspected security incident was escalated to the security team 3 hours and 5 hours after the ticket was submitted. Inquiry of the support manager indicated that both tickets were submitted overnight, when the support queue is not monitored." The cause is **systematic**: every overnight ticket would be late. The service auditor should identify all overnight tickets rather than extend the sample, and should consider whether this is really a **design deficiency**, since a control with no overnight coverage cannot meet a 1-hour commitment around the clock however faithfully it is performed by day.

4. A **design deficiency** under A1.2 (backup and recovery infrastructure). A regional outage would take the backups down with production, so even perfectly run backups could not support recovery within 4 hours. A Type 1 report has no tests of operation, but its opinion on suitability of design is modified for the affected criterion, qualified if the problem is confined to it.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00762">

Honeycomb & Hollow LLP is performing Panda Industries' SOC 2® Type 2 examination for Year 2. It is evaluating whether Panda's controls are suitably designed to meet Panda's commitment that customer data is backed up every day (A1.2). Which of the following procedures is part of that evaluation of design?

- Inspecting the backup system's logs for 25 days spread across the period
  > Inspecting instances across the period tests operating effectiveness, the second question, not whether the controls would meet the commitment if performed perfectly.
- Setting the tolerable rate of deviation for the test of the backup job
  > The tolerable rate drives the sample size for testing operation. It plays no part in judging the design.
- [o] Identifying the risks that could keep the commitment from being met
  > Evaluating design starts from the risks to each commitment, which the service auditor links to the controls meant to address them before asking whether those controls would work in time.
- Reading management's response to last year's backup exceptions
  > Management's response is management's own statement in the other information. It does not show whether this year's controls are suitably designed.

Design asks whether the controls, operating as described, would provide reasonable assurance that the commitment is achieved. The service auditor identifies the risks to each commitment, links them to the controls meant to address them, and asks whether those controls would prevent the failure, or detect and correct it, in time, using inquiry, inspection of policies and settings, and a walkthrough. Samples drawn across the period and the tolerable rate belong to the separate test of operating effectiveness.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00763">

Grizzly Inc. commits to applying critical security patches within 10 days of release. Its monthly patch cycle alone could take weeks, but another described control, an expedited process that the service auditor found effective all year, installs them within 4 days. In the SOC 2® Type 2 report, how should the opinion on suitability of design be affected?

- [o] Unmodified, since the two controls together meet the commitment
  > The criterion is judged considering every control that addresses it. The expedited process, described, tested, and effective, installs critical patches within 4 days, inside the 10-day commitment.
- Qualified, since the monthly cycle alone is too slow to meet 10 days
  > On its own the monthly cycle would be a design deficiency, but the opinion is modified only when the criterion is not met considering all the controls that address it.
- Adverse, since a design deficiency affects every criterion
  > A design problem that leaves a criterion unmet leads to a qualified opinion when it is confined to that criterion, and here the criterion is met.
- Not addressed, since only a Type 1 report gives a design opinion
  > A Type 2 report also gives an opinion on suitability of design, and adds one on operating effectiveness.

A monthly cycle could not meet a 10-day commitment by itself, but the opinion turns on whether the criterion is met considering all the controls that address it. The expedited process is in the description, was tested and operated effectively, and acts in time, so together the controls are suitably designed and the opinion is unmodified. Had the expedited process been missing, the gap would modify the opinions on design and operating effectiveness.

```drawing
id: FIG-ISC-00747
# The fast path makes up for the slow one
text: Days to install a critical patch. Grizzly promises 10 days at most. The monthly cycle alone could take about 30 days. The expedited process takes 4 days at most.
stack max=30 The commitment
- gray 10 10 days
stack max=30 Monthly cycle alone
- (hatch) 30 Up to a month
stack max=30 Expedited process
- green 4 4 days
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00764">

Bear Co.'s automated removal of departing users' access (CC6.2) was late for 4 of 25 sampled departures, more than the service auditor tolerates. Under another described control, which operated effectively, IT collects departing employees' laptops on the last day. Staff sign in from any browser with a password and an authenticator app on their own phones. Can the laptop collection support a conclusion that CC6.2 was met?

- Yes, since it is in the description and operated effectively
  > Those are two of the conditions. Another control must also address the same risk in time, and taking back a laptop does not stop a departed user from signing in.
- No, since a physical control cannot back up a logical one
  > CC6 covers both logical and physical access, and a physical control can address a logical access risk if it removes something needed to sign in.
- [o] No, since it does not stop a departed user from signing in
  > Staff sign in from any browser with a password and their own phones, so collecting the laptop leaves access intact. It does not address the same risk as removing the accounts.
- No, since IT rather than the identity team performs it
  > Who performs a control does not matter, as long as it is described, tested, effective, and addresses the risk in time.

Another control can carry a criterion only if it is in the description, was tested and operated effectively, and addresses the same risk in time to meet the commitment. The laptop collection meets the first two conditions but not the third: a departed employee with a password and an authenticator app on a personal phone can still sign in from any browser. A collected hardware token needed for every sign-in would be different, because it would remove a credential.

```drawing
id: FIG-ISC-00748
# The laptop was never one of the keys
text: The laptop: Collected, but any browser will do. The password: Still in the user's head. The app: On the user's own phone.
cards h=190
- ![laptop] The laptop ;; Collected, but any browser will do
- ![sticky-notes] The password ;; Still in the user's head
- ![smartphone] The app ;; __On the user's own phone__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00765">

Before testing Polar Inc.'s daily review of security alerts (CC7.2), the service auditor set a tolerable deviation rate of 10%, expected no deviations, and selected 25 days. It found 2 days with no evidence of review. The engagement senior proposes raising the rate to 20% so that the review can pass. What should the service auditor do?

- Raise the rate, since the service auditor is the one who sets it
  > The service auditor sets the tolerable rate before testing. Changing it after seeing the results would let the results decide the standard they are judged by.
- [o] Keep the 10% rate set before testing and evaluate against it
  > The tolerable and expected rates are set before testing and drive the sample size. The results are evaluated against the rate that was planned.
- Raise the rate only if both deviations had an isolated cause
  > The cause matters in deciding whether to extend the sample or examine affected items. It does not justify changing the tolerable rate after testing.
- Raise the rate if management agrees to the change in writing
  > The tolerable rate is the service auditor's judgment. Management's agreement cannot make a rate chosen to fit the results appropriate.

The tolerable rate of deviation, the highest rate at which a control can fail and still be considered effective, is set before testing, along with the expected rate, and together with how often the control operates it determines the sample. The results are then evaluated against that rate. With 2 deviations in 25, far more than the sample can support at a 10% tolerable rate, the service auditor investigates their causes and evaluates whether CC7.2 was met through other controls.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00766">

Polar Inc.'s identity platform is set to reject passwords shorter than 14 characters (CC6.1). Its log shows that an administrator, without the approval that change management requires (CC8.1), lowered the minimum to 8 from March 1 to April 30. The setting was 14 when tested in December. How should the service auditor treat the two months?

- As neither, since the December test showed the setting working
  > A single test shows only that the setting worked on the day tested. The log shows it was not in place for two months.
- As a design deficiency, since 8 characters is too weak a minimum
  > The described control requires 14 characters, which is suitable. The 8-character setting was a departure from the design, which is a matter of operation.
- As a deviation in change management only, not in the password control
  > The unapproved change is a change management deviation, but the password control itself was changed and did not operate as designed for two months.
- [o] As a deviation in the password control and in change management
  > An automated control that was changed is an operating deviation for the time it was changed, and the unapproved change that did it is a separate deviation under CC8.1.

An automated control can usually be tested once, but only if the general IT controls protected it all period. When they did not, the service auditor looks for direct evidence about the rest of the period, and here it found that the setting was lowered for two months. A suitably designed automated control that is switched off or changed has not operated as designed, so the two months are a deviation in the password control under CC6.1, and the unapproved change is reported under the change management control and CC8.1.

```drawing
id: FIG-ISC-00749
# The December test could not see March and April
text: A timeline. March 1: Lowered to 8. April 30. December: Tested at 14. A period: Minimum 14. A period: Minimum 8. A period: Minimum 14.
timeline 0..12
- 2 w=270 March 1 ;; Lowered to 8
- 4 w=270 April 30
- 11.5 w=320 December ;; Tested at 14
- span gray 0..2 Minimum 14
- span green 2..4 __Minimum 8__
- span gray 4..12 Minimum 14
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00767">

Before sampling Bear Co.'s terminations to test its access removal control (CC6.2), the service auditor agrees the number of terminations on the HR system's list for the period to the final paychecks recorded in payroll, and traces 10 final paychecks back to the list. Bear recorded 210 terminations during the period. What does this procedure mainly test?

- [o] Whether the population of terminations is complete
  > Tracing from an independent source, payroll's final paychecks, into the HR list shows whether any termination was left off the population the sample will be drawn from.
- Whether each user's access was disabled within 24 hours
  > That is the test of the control itself, done on the sample by comparing termination dates with disable dates.
- Whether HR approved each termination before recording it
  > The procedure compares the list with payroll; it says nothing about approvals in HR.
- Whether the planned sample of 25 is large enough
  > Sample size comes from how often the control operates and the tolerable and expected rates, not from this comparison.

A sample can speak only for the population it is drawn from, so the service auditor first obtains evidence that the population, information produced by the service organization, is complete and accurate. Agreeing the HR list to payroll records, and tracing from payroll back into the list, would reveal terminations missing from the list. Only then is the sample of 25 drawn.

```drawing
id: FIG-ISC-00750
# Payroll shows who is missing from HR's list
text: Two lists side by side. Final paychecks in payroll are traced into HR's list of terminations. Most lead to a name on the list. One leads to nothing, which shows a termination that the list left out.
svg h=256 w=1500
<text class="ax" x="16" y="34">Start: final paychecks in payroll</text>
<text class="ax" x="866" y="34">HR's list of terminations</text>
<rect x="0" y="195" width="560" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H560" />
<path class="gr" d="M850 58H1480" />
<path d="M574 96H836" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M574 160H836" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M574 224H836" fill="none" stroke="var(--line)" stroke-width="4" stroke-dasharray="10 9" />
<text class="ax w" x="16" y="109">One former employee</text>
<text class="ax w" x="16" y="173">Another</text>
<text x="16" y="237">A third</text>
<text class="ax w" x="866" y="109">On the list</text>
<text class="ax w" x="866" y="173">On the list</text>
<text x="866" y="237" fill="var(--green-text)">Missing: could never be sampled</text>
[phone]
svg h=256 w=760
<text class="ax" x="16" y="34">Final paychecks</text>
<text class="ax" x="446" y="34">HR's list</text>
<rect x="0" y="195" width="330" height="58" fill="var(--tint)" />
<path class="gr" d="M0 58H330" />
<path class="gr" d="M436 58H760" />
<path d="M340 96H426" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M340 160H426" fill="none" stroke="var(--line)" stroke-width="4" />
<path d="M340 224H426" fill="none" stroke="var(--line)" stroke-width="4" stroke-dasharray="10 9" />
<text class="ax w" x="16" y="109">One employee</text>
<text class="ax w" x="16" y="173">Another</text>
<text x="16" y="237">A third</text>
<text class="ax w" x="446" y="109">On the list</text>
<text class="ax w" x="446" y="173">On the list</text>
<text x="446" y="237" fill="var(--green-text)">Missing</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00768">

For a SOC 2® Type 2 examination that covers the calendar year, the service auditor tested Polar Inc.'s daily backup review in September for 17 days selected from January through August and found no deviations. Its methodology calls for 25 days. What should the service auditor do before concluding on the review for the year?

- Conclude now, since a clean sample supports the whole period
  > The 17 days cover only January through August. Nothing yet shows how the review operated in the last four months.
- Retest the same 17 days at year-end to confirm the results
  > Retesting the same days adds nothing about September through December, which no item in the sample covers.
- [o] Test more days selected from September through December
  > After interim testing, the service auditor covers the rest of the period, here by selecting the remaining days from September through December so the 25 span the whole year.
- Rely on management's statement that nothing changed after August
  > Inquiry alone is never enough to support operating effectiveness, and a statement that nothing changed is not evidence that the review was performed.

A Type 2 opinion covers the whole period. Testing at an interim date is common, but the service auditor must then obtain evidence for the rest of the period, usually by selecting more items from the remaining months: here about 8 days from September through December, bringing the sample to 25 days spread across the year.

```drawing
id: FIG-ISC-00751
# The September test left four months unseen
text: A timeline. January 1. September: The interim test. December 31. A period: 17 days tested. A period: About 8 more to test.
timeline 0..12
- 0 w=300 January 1
- 8 w=360 September ;; The interim test
- 12 w=300 December 31
- span gray 0..8 17 days tested
- span green 8..12 __About 8 more to test__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00769">

Panda Industries' control disables departing employees' access within 24 hours (CC6.2). The service auditor found 3 of 25 sampled terminations late, all in a two-week maintenance window, and then found all 14 terminations in that window 3 to 9 days late. Its draft results entry gives the 3 late items and their cause. What else should the entry include?

- [o] Its inspection of all 14 terminations in the window, with the results
  > The results state the extent of testing that found the deviations. The service auditor's inspection of the whole window is part of that, as are the 14 late removals it found.
- A statement that the deviations were confined to the window and not significant
  > Whether deviations are significant is a conclusion for the opinion. The results state facts.
- Management's statement that maintenance windows now include manual checks
  > A fix is management's own statement about events after the deviations. It belongs in management's response in the other information.
- Nothing further, since the sample of 25 already discloses the exception
  > The entry must give the extent of testing, including the additional procedures that measured the full effect of the systematic cause.

When deviations have a systematic cause, the service auditor identifies every item the cause could have touched, here all 14 terminations in the maintenance window. The results then state the extent of testing, including the number of items tested, and the number and nature of the deviations, so they describe both the sample and the inspection of the window. Conclusions about significance belong in the opinion, and management's fixes in its own response.

```drawing
id: FIG-ISC-00752
# The entry has two tests to tell about, not one
text: Bars to compare. The sample: 25 terminations: 22 (on time) and 3 (late, all in the window). The maintenance window: all 14 terminations: 14 (late, by 3 to 9 days).
stack max=25 The sample: 25 terminations
- gray 22 22 ;; On time
- green 3 3 ;; Late, all in the window
stack max=25 The maintenance window: all 14 terminations
- green 14 14 ;; Late, by 3 to 9 days
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00770">

For six weeks, systematic deviations in Panda Industries' suitably designed control over departing users' access left CC6.2, and only CC6.2, unmet. A former employee used an account that should have been disabled to download 5,000 customer records, a significant failure of Panda's confidentiality commitment. Panda's description does not mention the download. Which opinions should be modified?

- The opinion on operating effectiveness only
  > The deviations do qualify operating effectiveness, but the download is a system incident that the description must disclose, and it does not.
- The opinions on design and operating effectiveness
  > The control was suitably designed; it failed to operate. Design is not affected, while the description, which omits the incident, is.
- The opinions on the description, design, and operating effectiveness
  > The description and operating effectiveness are affected, but nothing suggests a design deficiency. The control would have worked had it operated.
- [o] The opinions on the description and operating effectiveness
  > Operating deviations that leave CC6.2 unmet qualify operating effectiveness, and the omitted system incident misstates the description under DC4.

Operating deviations that leave a criterion unmet modify only the opinion on operating effectiveness, here qualified because the problem is confined to CC6.2. Separately, the download is a system incident: a significant failure to achieve a commitment, caused by controls that did not operate effectively. Description criterion DC4 requires the description to disclose it, so its omission modifies the opinion on the description as well.

```drawing
id: FIG-ISC-00753
# One failure, two opinions
text: Operating effectiveness: Qualified: Access left open for six weeks; So CC6.2 was not met. Description: Modified too: 5,000 customer records taken; And the description is silent.
buckets
- ![stamp] Operating effectiveness ;; __Qualified__
  - Access left open for six weeks
  - So CC6.2 was not met
- ![report] Description ;; __Modified too__
  - 5,000 customer records taken
  - And the description is silent
```

</MultipleChoice>
