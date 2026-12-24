---
uid: isc-soc-2-control-cases
description: "Four SOC 2 cases on processing integrity, availability, security, and confidentiality. Free ISC chapter with practice questions."
---

# SOC 2® Control Cases

The ISC blueprint asks you to detect deficiencies in the suitability of the design and deviations in the operation of controls in a SOC 2® engagement four times over, once each for processing integrity, availability, security, and confidentiality and privacy. [Evaluating SOC 2® Controls](./evaluating-soc-2-controls.md) sets out the method that all four share: whether a control would meet its criterion if performed perfectly, whether it actually operated that way all period, how deviations are investigated, how tolerable rates set sample sizes, and how a test result reaches the report. This chapter applies that method to four cases, one for each category, the way an exam simulation does, from a set of evidence to a conclusion.

Each case opens with a table of the evidence the service auditor gathered: the control as described, the test performed, the population and sample, the exceptions, and what inquiry turned up. It then classifies the finding as a design deficiency, an operating deviation, or neither, decides whether the criterion is still met, and shows the effect on the report, often with the results entry written out. A short section after each case extends it to a related control in the same category.

All four cases are set in the engagement that [Evaluating SOC 2® Controls](./evaluating-soc-2-controls.md#the-engagement-polar-inc) describes. **Polar Inc.** sells Polar Ledger, a cloud accounting platform that 1,850 small and midsize businesses use to keep their books, import bank activity, run payroll, and produce financial reports, so it holds confidential business data and personal information about its customers' employees. **Honeycomb & Hollow LLP** performed its SOC 2® Type 2 examination for calendar year 2025, covering all five categories. The platform runs in two data centers operated by **Kingfisher Industries**, which Polar Inc. presents under the carve-out method. Each case tests one of Polar Inc.'s service commitments or system requirements:

| Case | Category | Commitment or Requirement | Main Criterion |
|---|---|---|---|
| 1 | Processing integrity | Bank transactions appear in customers' ledgers by 6:00 a.m. the day after the bank sends them | PI1.2 |
| 2 | Availability | The platform can be recovered from backup within 4 hours after a failure | A1.3 |
| 3 | Security | A departing user's access is disabled within 24 hours of termination | CC6.2 |
| 4 | Confidentiality and privacy | Customer data is deleted within 90 days after a contract ends, unless it is on legal hold | C1.2 and P4.3 |

Honeycomb & Hollow's sample sizes are the ones in [Tolerable Deviations and Sample Sizes](./evaluating-soc-2-controls.md#tolerable-deviations-and-sample-sizes): 25 items for a control that operates daily or more often, which may be extended by 15 when a single deviation has an isolated cause, 2 for a quarterly control, and a single test of each condition for an automated control. The [Summary Decision Table](./evaluating-soc-2-controls.md#summary-decision-table) shows where each case lands.

---

## Case 1: Processing Integrity {/* #case-1-processing-integrity */}

The bank feed import control addresses PI1.2, which covers the completeness and accuracy of system inputs.

| Evidence | What Honeycomb & Hollow Found |
|---|---|
| **Control as described** | Each night, the import job loads the files received from Polar Inc.'s 40 partner banks and compares each file's record count and dollar total with the control totals in its trailer record. A file that does not agree is rejected to an exceptions queue, and an analyst resolves it within one business day. |
| **Test performed** | Inspected the job's configuration and change history (no changes during the period) and reperformed the comparison for one rejected file; for the analyst's step, inspected the queue tickets for a sample of rejected files. |
| **Population and sample** | One configuration; 120 rejected files, of which 25 were selected at random. |
| **Exceptions** | None. |
| **Inquiry follow-up** | Polar Inc.'s incident log shows that one bank's file never arrived on February 18, 2025 (an outage at the bank), and another's never arrived on July 8, 2025 (the bank changed its transfer address). Both times the import job ran without error, and customers' ledgers were missing a day of transactions until customers complained 4 and 6 days later; 455 customers were affected. Inquiry of the data operations manager confirmed that nothing checks whether every expected file arrives. Management pointed to a CUEC: customers reconcile their ledgers to their bank statements monthly. Polar Inc. added a missing-file alert on October 1, 2025. |

**Classification: design deficiency.** If the import check worked perfectly every night, a file that never arrived would still go unnoticed, because the check runs only on files that do arrive. A control needed for complete inputs is missing. Nothing designed failed to operate: the sample of 25 came back clean, as it should have. Nor does the CUEC rescue the design, because a monthly reconciliation by the customer cannot achieve a commitment that transactions appear the next morning.

**Is the criterion met? No.** For the first 273 days of the period, through September 30, Polar Inc. had no control over missing files, and the gap caused two actual failures of its commitment. The new alert covered only the last three months.

**Report effect.** The import control's result reads "No exceptions noted," since the control did what it was designed to do. The two missing-file incidents are system incidents that DC4 requires the description to disclose, and the new alert is a change the description must also cover. The opinion is qualified, with a paragraph explaining that Polar Inc. had no control to detect bank files that were not received, so controls were not suitably designed to provide reasonable assurance that its commitments were achieved based on PI1.2. In this Type 2 report the "except for" reaches operating effectiveness too. The problem is confined to one criterion, so the opinion is not adverse.

<MultipleChoice id="MCQ-ISC-00771">

Bear Co.'s SOC 2® Type 2 examination covers security and processing integrity. Bear's payroll import checks each file's record count and dollar total but has nothing to detect a file received twice. During the period, a duplicate file caused 300 employees of Bear's clients to be paid twice. No other control addresses duplicate files, so PI1.2 is not met, and the problem is confined to that criterion. Bear's description does not mention the duplicate payments. How should the service auditor's opinions on the description and on operating effectiveness be affected, respectively?

- Unmodified; unmodified
  > Testing found no deviations, but clean results cannot reveal a control that does not exist. And the description leaves out a system incident it must disclose.
- Unmodified; qualified
  > Operating effectiveness is qualified because of the design deficiency, but the description is also misstated: DC4 requires it to disclose the duplicate payments.
- Qualified; unmodified
  > The description is qualified for the missing incident, but in a Type 2 report a design deficiency also reaches operating effectiveness, because a control that could not meet the criterion cannot have operated effectively to meet it.
- [o] Qualified; qualified
  > The description omits a system incident that DC4 requires it to disclose, and the missing duplicate check is a design deficiency, which in a Type 2 report qualifies operating effectiveness as well as design.

The missing duplicate check is a design deficiency: no control, however well performed, would have caught the second file. In a Type 2 report it modifies the opinions on design and on operating effectiveness for PI1.2. The duplicate payments are a system incident, a significant failure to achieve a commitment caused by a control that was not suitably designed, so description criterion DC4 requires the description to disclose its nature, timing, extent, and disposition. Because the description omits it, the opinion on the description is qualified too.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00772">

Panda Industries runs a cloud inventory platform and commits to customers that orders received through its electronic data feed are posted to their inventory records by 7:00 a.m. the next day (PI1.2). Nothing at Panda detects a feed file that never arrives. Management points to a complementary user entity control in its description: each quarter, customers reconcile their inventory records to their own order records. Why does this CUEC not make Panda's controls suitably designed for the commitment?

- CUECs cannot be considered in evaluating the design of controls
  > Design is evaluated assuming the CUECs in the description are performed, so a CUEC can be part of a suitable design.
- The service auditor did not test whether customers performed it
  > The service auditor never tests CUECs. They are outside the examination, and the opinion is conditioned on user entities performing them.
- The reconciliation addresses accuracy, not completeness
  > A reconciliation to customers' own order records would reveal orders missing from the platform, so it does address completeness. Its problem is timing.
- [o] A quarterly check cannot meet a next-morning commitment
  > Even performed perfectly, a reconciliation each quarter would find a missing file weeks or months after the 7:00 a.m. deadline had passed.

A control is suitably designed if, operating as described and assuming the CUECs and CSOCs are performed, it would provide reasonable assurance that the commitment is achieved. A CUEC can therefore help, but only if it acts in time. A quarterly reconciliation by customers cannot get orders posted by the next morning, so the missing control over files that never arrive is a design deficiency at Panda. Panda needs its own control, such as an alert when an expected file has not been received.

</MultipleChoice>

### Sequence Checks for Missing and Duplicate Files {/* #sequence-checks-for-missing-and-duplicate-files */}

A trailer comparison checks each file against itself, so it cannot notice a file that never arrives or one that arrives twice. A common control for both is a sequence check. Each sender numbers its files consecutively, and the import job compares each file's number with the last one received from that sender. A gap (file 142 arrives after file 140) means a file is missing, and the job holds the later file until the missing one is found; a number already received means a duplicate, which the job rejects.

The sequence check has one blind spot. It notices a missing file only when the next one arrives, so if a sender's files stop arriving, as one bank's did in Case 1 when it changed its transfer address, no later file arrives to reveal the gap. That is why a sequence check is usually paired with a schedule of expected files and an alert when a file has not arrived by its deadline, like the missing-file alert Polar added in October.

Because the sequence check is automated, the service auditor tests it as it would any automated control: once for each condition it handles, a gap and a duplicate, provided the general IT controls over changes to it operated effectively all period.

**Example:** **Bear Co.** receives payroll files from 30 client companies, each numbering its own files. When a client's file 57 arrives after its file 55, the import job holds file 57 and alerts an analyst, who obtains file 56 from the client. When file 55 arrives a second time, the job rejects it, so no employee is paid twice.

<MultipleChoice id="MCQ-ISC-00773">

Kodiak Corp. imports payment files from 12 banks each night (PI1.2). Each bank numbers its files consecutively, and the import job checks each file's number against the last one received from that bank: it holds any file that follows a gap and rejects any number already received. The job also compares each file's record count and dollar total with its trailer record. Which failure would these controls **not** detect?

- A second copy of a file already loaded from a bank
  > The sequence check rejects any file number already received, so a duplicate is caught as it arrives.
- [o] A missing file from a bank that then stops sending
  > A sequence check notices a gap only when a later file arrives. If the bank sends nothing more, no file reveals the gap; an alert for expected files that have not arrived is needed.
- A file whose dollar total does not match its trailer
  > The trailer comparison catches a file whose total disagrees with its own control record.
- A file missing from the middle of a bank's series
  > When the next file arrives, its number shows the gap, and the job holds it until the missing file is found.

A sequence check catches duplicates as they arrive and gaps when the next file arrives, and the trailer comparison catches files that disagree with their own totals. None of them can notice a file from a sender that has gone silent, because no later file exists to reveal the gap. A schedule of expected files, with an alert when one has not arrived by its deadline, closes that last gap.

</MultipleChoice>

---

## Case 2: Availability {/* #case-2-availability */}

Two of Polar Inc.'s controls address A1.3, which requires the entity to test its recovery plan procedures: a quarterly restore test and an annual disaster recovery exercise.

| Evidence | What Honeycomb & Hollow Found |
|---|---|
| **Controls as described** | Quarterly: a production database is restored from backup and verified, with the director's sign-off (full wording in the report entry below). Annually: the platform is failed over to the second data center and all production databases are restored from backup against the 4-hour objective. |
| **Test performed** | Inspected each selected quarter's test record and sign-off, and the annual exercise report and restore logs. |
| **Population and sample** | Quarterly test: 4 quarters, of which 2 were selected under the methodology (January to March and April to June 2025). Annual exercise: the one performed, on May 17, 2025. |
| **Exceptions** | No restore test for April to June 2025. The other two quarters, then inspected, were done: 1 deviation in 4. The annual exercise had none: all 6 production databases were restored and verified in 3 hours 10 minutes, 50 minutes inside the objective. |
| **Inquiry follow-up** | The director of infrastructure explained that while backups were being moved to a new backup tool, the team treated the May 17 exercise as that quarter's test but never recorded it as one. |

**Classification: operating deviation.** Quarterly restore testing is suitably designed for A1.3; it was not performed one quarter. For a quarterly control, one miss is more than the methodology tolerates, so the control did not operate effectively throughout the period. The cause is isolated: a one-time migration, with the other quarters on schedule.

**Is the criterion met? Yes.** In the very quarter the restore test was skipped, the annual exercise restored all six production databases from the new tool's backups, a broader test than the quarterly one. It is in the description, was tested separately, and operated effectively, so recovery was tested in every quarter.

**Report effect.** The opinion is unmodified, and the exception is reported anyway:

| Report Column | Entry |
|---|---|
| **Criterion** | A1.3 |
| **Control** | Each quarter, the infrastructure team restores a production database from backup to an isolated recovery environment, compares row counts and checksums with the source, and records the results. The director of infrastructure reviews and signs each test record. |
| **Test performed** | Inspected the restore test record, including the row count and checksum comparison, and the director of infrastructure's sign-off for each of the 4 quarters in the period. |
| **Results** | Exception noted. For 1 of the 4 quarters tested (April 1 to June 30, 2025), no restore test was performed. Inquiry of the director of infrastructure indicated that the test was not performed while production backups were being moved to a new backup tool. |

The result gives the number tested (all 4 quarters), the number and nature of the deviation, when it happened, and its cause as learned through inquiry. It does not call the exception minor, say that the annual exercise made up for it, or say the process has been fixed; the conclusion that A1.3 was met appears only in the opinion. Management's response goes in the other information section: "The April to June 2025 restore test was replaced by the May 17, 2025, disaster recovery exercise, which restored all production databases. Quarterly tests are now scheduled as recurring tickets." Honeycomb & Hollow finds it consistent with the results.

<MultipleChoice id="MCQ-ISC-00774">

Bear Co.'s backup administrator reviews a report of failed backup jobs each month and reruns any job that failed (A1.2). Following its methodology, the service auditor selects 2 of the 12 months and finds no evidence that the report was reviewed in one of them. Inquiry indicates that the review was overlooked during a busy month-end close. Backup logs show that every job that month succeeded. What should the service auditor conclude about the monthly review?

- It operated effectively, since every backup that month succeeded
  > Whether harm occurred is not the test. The review did not happen, and if a job had failed that month, no one would have rerun it.
- It operated effectively if 2 more months show no deviations
  > Extending the sample suits a sample of 25 with one isolated deviation. A sample of 2 cannot absorb a deviation, so testing more months cannot rescue the control.
- [o] It did not operate effectively during the period
  > For a monthly control, one missed instance in the sample means the control did not operate effectively throughout the period.
- It was not suitably designed, since one month was missed
  > A monthly review of failed backups is a sound design. Missing one month is a failure to operate, not a flaw in the design.

Samples for controls that operate monthly, quarterly, or annually are small, so they cannot absorb a deviation: one missed review means the control did not operate effectively. The deviation is reported in the results with the number of months tested. Whether A1.2 was still met depends, as in Case 2, on whether another described control that was tested and operated effectively addressed the same risk in time.

</MultipleChoice>

### Testing Capacity Monitoring {/* #testing-capacity-monitoring */}

Case 2 tests recovery under A1.3. The first availability criterion, A1.1, asks the entity to monitor and manage its processing capacity so it can meet demand, adding capacity when needed. A typical control sets a threshold, such as 80% of storage or processing capacity, and sends an alert when usage crosses it, so that the operations team can add capacity before it runs out.

Whether that design is suitable turns on timing. The threshold buys a warning period: the time between the alert and full use, which is the headroom above the threshold divided by how fast usage grows at peak. The design works only if the warning period is longer than the time the team needs to add capacity, counting any time the control allows before work begins. If it is shorter, even an alert answered the moment it arrives leaves the system full before new capacity is ready, and that is a design deficiency for A1.1. If the design is suitable, the remaining question is operation: the service auditor tests a sample of alerts for a timely response, and an alert that sat unanswered is a deviation.

**Example:** Polar Inc.'s database storage sends an alert at 80% of capacity, and at peak, usage grows 4 percentage points a day. The alert therefore comes 5 days before the storage is full: 20 points of headroom divided by 4 points a day. Polar can add storage within 3 days, so the design is suitable. If adding storage took 7 days, the alert would leave Polar 2 days short, a design deficiency.

<MultipleChoice id="MCQ-ISC-00775">

Panda Industries' capacity control sends an alert when processing usage reaches 75% of capacity (A1.1). At peak, usage grows 5 percentage points a day, and Panda needs 7 days to add capacity. Panda's commitment to customers is 99.9% availability each month, and the alert went to the operations team every time it should have. How many days of warning does the alert give before capacity is used up, and is the control suitably designed, respectively?

- [o] 5 days; no
  > The headroom above the threshold is 25 points (100% - 75%), which runs out in 5 days at 5 points a day. Adding capacity takes 7 days, so even a prompt response leaves Panda 2 days short.
- 5 days; yes
  > The warning period is right, but it is shorter than the 7 days Panda needs to add capacity. An alert that always fires on time cannot fix a design that warns too late.
- 15 days; yes
  > This divides the threshold itself, 75 points, by the growth rate. The warning period is the headroom above the threshold, 25 points.
- 20 days; yes
  > This divides all 100 points of capacity by the growth rate, ignoring that usage is already at 75% when the alert fires.

The warning period is the headroom above the threshold divided by the peak growth rate: (100% - 75%) / 5 points a day = 5 days. Panda needs 7 days to add capacity, so even if every alert is answered at once, capacity would run out 2 days before new capacity arrives. That is a design deficiency for A1.1, whatever the alerts' operating record. A lower threshold, such as 60% (8 days of warning), or a faster way to add capacity would fix it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00776">

Polar Inc.'s control sends an alert when storage use reaches 80% of capacity, and the on-call engineer must begin adding storage within 24 hours. At peak growth the alert gives 5 days of warning, and adding storage takes 3 days once begun. Testing 25 of the period's 60 alerts, the service auditor finds 2 that no one acted on for 4 days, until a second engineer noticed them. Storage never reached 100%. Under which criterion does this fall, and how should the 2 alerts be classified, respectively?

- A1.1; design deficiency
  > A1.1 is the right criterion, but the design is suitable: up to 1 day to begin plus 3 days to add storage is 4 days, inside the 5 days of warning. The problem is that two alerts were not acted on.
- A1.2; operating deviation
  > A1.2 covers backup and recovery infrastructure. Monitoring and managing processing capacity is A1.1.
- [o] A1.1; operating deviation
  > Capacity monitoring falls under A1.1, and the design is suitable. Two alerts that went unanswered for 4 days, beyond the 24-hour requirement, are instances in which the control did not operate as designed.
- A1.3; design deficiency
  > A1.3 covers testing of recovery plan procedures, and the design here is suitable.

Capacity monitoring addresses A1.1. The control allows up to 1 day before work begins, and adding storage takes 3 more, so storage is added within 4 days of the alert, inside the 5 days of warning. The design is suitable, so the 2 unanswered alerts are operating deviations, reported in the results with the 25 alerts tested. That storage never filled up is good fortune, not a control; the service auditor evaluates the deviations against the tolerable rate and the qualitative factors in reaching a conclusion on A1.1.

</MultipleChoice>

---

## Case 3: Security {/* #case-3-security */}

The requirement that departing users lose access within 24 hours is tested against CC6.2, which requires credentials to be removed when access is no longer authorized.

| Evidence | What Honeycomb & Hollow Found |
|---|---|
| **Control as described** | When HR records a termination, an automated connector sends it to the identity management system, which disables the user's accounts within 24 hours. The identity team reviews a daily connector status alert and resolves any failure the same day. |
| **Test performed** | Agreed the count of terminations in the HR system to payroll records; for each selected termination, compared the termination date with the disable dates in the identity system's logs. |
| **Population and sample** | 210 terminations; 25 selected at random. |
| **Exceptions** | 4 of the 25 (16%) were disabled 4, 9, 14, and 17 days after termination, all for people who left between February 11 and February 24, 2025. |
| **Inquiry follow-up** | A February 10, 2025, HR system upgrade changed the format of the termination date, and the connector rejected every termination until IT fixed it on February 28. The daily failure alerts went to a distribution list deleted in a January email migration. |

Because the cause was known and bounded in time, Honeycomb & Hollow obtained all 18 terminations recorded from February 10 through February 26 rather than extend the sample. Every one was disabled on February 28, 2 to 18 days after termination, and 3 of the 18 had privileged access to production. Sign-in logs showed that none of the accounts was used after termination.

**Classification: operating deviation.** Automatic disabling backed by a daily check for failures would meet the 24-hour requirement if it worked. It stopped working for 18 days, and the monitoring meant to catch that failure did not operate either. The cause is systematic within the window: every termination in it failed, 18 of the year's 210 (8.6%). The root cause also raises questions for change management (CC8.1) and monitoring (CC7.2).

**Is the criterion met? No.** Four deviations in 25 far exceed what the sample can tolerate, and no other control would have removed access in time: production sign-in uses an authenticator app on the user's own phone, so collecting a laptop does not cut off access, and the quarterly access review came too late. Three privileged accounts were left active on a platform holding the financial data of 1,850 businesses. That no one used them is good fortune, not a control.

**Report effect.** The result reads:

> Exception noted. For 4 of the 25 terminations sampled, access was disabled between 4 and 17 days after the termination date. Inquiry of the identity manager indicated that, after an HR system upgrade, the connector between the HR system and the identity management system rejected all terminations from February 10 through February 27, 2025, and that failure alerts were sent to a distribution list that had been deleted. The service auditor inspected all 18 terminations recorded from February 10 through February 26, 2025, and noted that access for each was disabled on February 28, 2025, between 2 and 18 days after the termination date.

The opinion on operating effectiveness is qualified for CC6.2; the design opinion is not, because the design was suitable. The paragraph before the opinion might read:

> **Basis for Qualified Opinion.** Polar Inc. states in its description that user access is disabled within 24 hours of termination. However, as noted in section IV, access for the 18 users whose employment ended from February 10 through February 26, 2025, including 3 users with privileged access, was not disabled until 2 to 18 days after termination. As a result, controls were not operating effectively throughout the period to provide reasonable assurance that Polar Inc.'s service commitments and system requirements were achieved based on the applicable trust services criterion CC6.2.

<MultipleChoice id="MCQ-ISC-00777">

In Bear Co.'s SOC 2® Type 2 examination, the service auditor finds that Bear's security information and event management (SIEM) system sent no alerts for 16 days (CC7.2). Inquiry shows that an engineer edited the SIEM's alert rules in production without the testing and approval that Bear's change procedures require, and the edit accidentally disabled every alert. Besides CC7.2, which criterion's controls does this cause most directly call into question?

- CC6.2, user access
  > CC6.2 covers registering, authorizing, and removing users. The engineer was an authorized user; the failure was in how the change was made.
- [o] CC8.1, change management
  > The edit reached production without the required testing and approval, so the cause points to the change management controls under CC8.1.
- CC9.1, business disruption
  > CC9.1 covers mitigating the risk of business disruption, such as through insurance and continuity planning. The cause here was an uncontrolled change, not a gap in that planning.
- CC9.2, vendor management
  > CC9.2 covers vendors and business partners. Bear's own engineer made the change, so no vendor was involved.

Investigating a deviation's cause can reveal problems under other criteria. In Case 3, a failed HR system upgrade raised questions for change management (CC8.1) and monitoring (CC7.2). Here a monitoring failure was caused by a change that skipped testing and approval, so the service auditor considers whether the change management controls operated effectively, and whether other unapproved changes reached production.

</MultipleChoice>

### Following Up an Access Review {/* #following-up-an-access-review */}

In Case 3 the quarterly access review came too late to stand in for automatic removal, but it is a control in its own right, and testing it takes two steps. A periodic access review is detective: a manager reads a list of who has access and marks accounts that should not have it. Marking an account removes nothing. The control as usually described also requires every marked account to be removed or changed within a set time, and until that happens, the risk the review found is still open.

So the service auditor tests both halves. For the review, it checks that the right person performed it on time and that the list was complete, generated from the system and covering every account. For the follow-through, it takes the accounts the reviewer marked and checks in the system itself, not just in a ticket, that each was removed by the deadline. A marked account still active after the deadline is an operating deviation in the review control: the control was designed to finish the job and did not. If the control as described stopped at marking accounts, with no step for removing them, the gap would be in its design.

**Example:** In Polar Inc.'s second-quarter review, managers marked 6 accounts, each to be removed within 5 business days. The identity system shows 4 disabled on time and 2 still active in September. Those are 2 deviations, reported with the number of marked accounts tested.

<MultipleChoice id="MCQ-ISC-00778">

Bear Co.'s control: each quarter, department managers review a system-generated list of their staff's access to the payroll system and mark access that is no longer needed, and the identity team must remove marked access within 10 business days. For the third quarter, an authorized manager reviewed a complete list, signed on time, and marked 8 accounts, all belonging to staff who had moved to other jobs at Bear. The service auditor finds in the payroll system that 3 of the 8 were still active two months later. How should the service auditor classify the 3 accounts?

- As neither, since the review was signed on time
  > The signed review is only the first half of the control. It also requires marked access to be removed within 10 business days, and for 3 accounts that did not happen.
- As a design deficiency, since a review is only detective
  > A detective review that leads to removal within a set time can be suitably designed. Here the design includes removal; it was not carried out.
- As deviations in the control that removes departing users
  > The 8 accounts belong to staff who changed jobs, not to people who left Bear. Removing access the review marked is part of the review control.
- [o] As operating deviations in the access review control
  > The control requires marked access to be removed within 10 business days. Three accounts still active two months later are instances in which the control did not operate as designed.

A periodic access review is detective, and it works only if what it finds is acted on. The service auditor therefore tests both the review (the right reviewer, a complete list, on time) and the follow-through, checking in the system itself that marked access was removed by the deadline. Here the review was done properly, but 3 of the 8 marked accounts were not removed, so the control did not operate as designed for them. Had the control included no removal step, the problem would have been one of design.

</MultipleChoice>

---

## Case 4: Confidentiality and Privacy {/* #case-4-confidentiality-and-privacy */}

Polar Inc.'s commitment to delete customer data after a contract ends is tested against two criteria at once: C1.2 (disposing of confidential information) and P4.3 (securely disposing of personal information).

| Evidence | What Honeycomb & Hollow Found |
|---|---|
| **Control as described** | When a contract ends, the billing system opens a deletion ticket due in 90 days. Unless the general counsel has placed the customer's data on legal hold, a data operations engineer runs the deletion script and attaches its log to the ticket before closing it. |
| **Test performed** | For each selected contract, inspected the ticket and script log and searched the production databases and file storage for the customer's identifier; for any legal hold, inspected the hold notice and the legal hold register. |
| **Population and sample** | 180 contracts whose deletion date fell in the period; 25 selected at random. |
| **Exceptions** | Data remained for 3 of the 25 customers. |
| **Inquiry follow-up** | Two of the 3 were on legal hold because of subpoenas in lawsuits involving those customers. For the third, whose contract ended February 3, 2025, the ticket was closed on May 2 with no script log, and the data was still there on August 25, 2025, 113 days after the May 4 deletion date. The engineer had worked two tickets together and ran the script for only one. |

To learn whether the third item was isolated, Honeycomb & Hollow tested 15 more contracts, with no exceptions, and queried all 180 tickets for any closed without a script log, finding only this one.

**Classification: neither for the legal holds; an operating deviation for the third item.** The control provides for legal holds, and the service auditor did not rely on the explanation alone: it inspected hold notices approved by the general counsel, dated before the deletion dates, and recorded in the register. Those two items show the control working as designed. The third is a suitably designed control that was not performed, with an isolated cause: 1 deviation in 40 contracts sampled (2.5%), and 1 ticket in 180 closed without a log.

**Is the criterion met? Yes, for both criteria.** One deviation in 40 is within what the methodology tolerates, the population query supports the isolated cause, and the retained data stayed behind Polar Inc.'s access and encryption controls with no sign of access. Because one control serves both C1.2 and P4.3, the deviation is evaluated against each criterion, but it is still one deviation.

**Report effect.** The opinion is unmodified, and the result reads:

> Exception noted. For 1 of the 40 contracts sampled, the customer's data had not been deleted when inspected on August 25, 2025, 113 days after the deletion due date, and the deletion ticket had been closed without a script log. Inquiry of the data operations manager indicated that the engineer processed two deletion tickets together and ran the deletion script for only one of them.

The legal holds are not exceptions, and the test description already says hold notices were inspected. If Polar Inc. deleted the data after the service auditor raised it, that belongs in management's response.

<MultipleChoice id="MCQ-ISC-00779">

Bear Co.'s control deletes a client's data within 90 days after the client's contract ends, unless the general counsel has placed the data on legal hold (C1.2). In a sample of 25 ended contracts, the service auditor finds data still present for 2 clients. The data operations manager says both clients' data is on legal hold because of pending lawsuits. Before treating the 2 items as handled by the control, what should the service auditor do?

- [o] Inspect the hold notices, who approved them, and when
  > Management's explanation is evidence to corroborate. Hold notices approved by the general counsel and dated before the deletion due dates show that the control's exception was applied as designed.
- Obtain the data operations manager's written representation
  > A written representation is still management's word. It supports other evidence but cannot replace inspection of the holds themselves.
- Report both items as exceptions, with the manager's explanation
  > If the holds are valid, the control worked as designed and there is nothing to report. The service auditor must find out before deciding.
- Test 15 more contracts and evaluate all 40 together
  > Extending the sample does not tell the service auditor whether these two items are valid holds. Their status must be settled first.

The control provides for legal holds, so an item kept under a valid hold is handled as the control provides: neither a design deficiency nor an operating deviation. But inquiry alone cannot clear an exception. The service auditor inspects the hold notices, confirms that the general counsel approved them before the deletion due dates, and checks that they are recorded in the legal hold register. Only then are the 2 items treated as the control working; without that evidence, they are deviations.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00780">

Bear Co.'s control deletes a client's data within 90 days after the client's contract ends, and Bear's description lists it under both C1.2 (disposing of confidential information) and P4.3 (securely disposing of personal information). Testing 40 ended contracts, the service auditor finds one client whose data was not deleted because an engineer skipped the deletion script. The cause is isolated, and 1 deviation in 40 is within what the service auditor's methodology tolerates. How should the service auditor treat the finding?

- As two deviations, one for each criterion the control addresses
  > The control failed once, for one client. Counting it once per criterion would overstate the deviations.
- [o] As one deviation, evaluated against each criterion
  > One control serves both criteria, so its single failure is evaluated against C1.2 and against P4.3, but it remains one deviation.
- As one deviation, evaluated against C1.2 only
  > The client's data included personal information, and the control also addresses P4.3. The deviation must be evaluated against both criteria.
- As a design deficiency, since one control cannot serve two criteria
  > A single control can address more than one criterion. Deleting client data serves both confidentiality and privacy.

When one control addresses two criteria, a failure of the control is still one deviation, but the service auditor evaluates it against each criterion, since each conclusion is reached for the criterion as a whole. Here 1 deviation in 40 with an isolated cause is within the tolerable rate, so both C1.2 and P4.3 can be met, and the deviation is reported in the results with the number of contracts tested.

</MultipleChoice>

### Deletion and Backup Copies {/* #deletion-and-backup-copies */}

A deletion commitment is tested against its own words. If a service organization promises to delete a customer's data "from all systems," the production databases are only part of what must be covered: backups, replicas, and exported files hold copies too. Backups are the hard part, because a backup is usually kept whole until it expires and cannot easily be edited to remove one customer.

A service organization can design around this in several ways. It can state the commitment to match what it does, for example that data is deleted from production within 90 days and from backups when they expire, within 13 months, and describe that in its system description. It can encrypt each customer's data with that customer's own key and destroy the key at deletion, which leaves the backup copies unreadable (often called crypto-shredding). Or it can keep backups for a short enough time that they expire within the deadline. If none of these is in place and the commitment says every copy is deleted by the deadline, the control cannot meet the commitment even if every deletion script runs perfectly: a design deficiency for C1.2 and P4.3. A script that skipped one customer, as in Case 4, is a deviation; a script that was never meant to reach the backups is a gap in design.

**Example:** **Panda Industries** promises to delete a customer's data from all systems, backups included, within 90 days after the contract ends, and it keeps nightly backups for 35 days. The last backup holding the data expires 35 days after the production data is deleted, so Panda's deletion script must run by day 55. A script scheduled for day 90 would leave copies until day 125: a design deficiency, however reliably the script runs.

<MultipleChoice id="MCQ-ISC-00781">

Bear Co. commits in its client contracts to erase a client's data from all systems, including backups, within 60 days after the contract ends (C1.2 and P4.3). Its control runs a deletion script against the production databases 30 days after a contract ends. Backups are full copies of all clients' data, encrypted with a single key that Bear holds, and are kept for 12 months. In a sample of 25 ended contracts, every script ran on time. How should the service auditor classify the matter?

- As neither, since every deletion script ran on time
  > The script operated as designed, but it reaches only production. The commitment covers backups, which keep the data for 12 months.
- [o] As a design deficiency for C1.2 and P4.3
  > Even run perfectly, a control that deletes only production data cannot erase backups kept for 12 months within 60 days, so it cannot meet the commitment.
- As operating deviations for all 25 contracts sampled
  > The script did exactly what it was designed to do for each contract. The shortfall is in what it was designed to do.
- As neither, since the backups are encrypted at rest
  > The backups are encrypted with one key that Bear still holds, so each client's data in them can still be read. Encryption would help only if destroying a client's own key made that client's copies unreadable.

A deletion commitment is tested against its words. Bear promised erasure from all systems, backups included, within 60 days, but its control deletes only production data, and backups keep every client's data for 12 months. No matter how reliably the script runs, the copies outlast the deadline, so the control is not suitably designed for C1.2 and P4.3. Bear could fix the design by changing the commitment, shortening backup retention, or encrypting each client's data with its own key and destroying that key at deletion.

</MultipleChoice>

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00782">

Grizzly Inc. imports its customers' sales files each night and commits to posting them by 6:00 a.m. (PI1.2). Its control compares each file's record count with its trailer and rejects any file that disagrees, and the service auditor's test of 25 rejected files found each handled as described. Nothing detects a file that never arrives, no other control addresses that risk, and the problem is confined to PI1.2. What should the import control's results entry say, and how should the opinion on suitability of design be affected, respectively?

- No exceptions noted; unmodified
  > The results entry is right, but clean results cannot reveal a control that does not exist. The missing control leaves PI1.2 unmet.
- [o] No exceptions noted; qualified
  > The import control did what it was designed to do, so its results show no exceptions. The missing control over files that never arrive is a design deficiency that qualifies the design opinion for PI1.2.
- Exception noted; qualified
  > The opinion effect is right, but the import control itself operated as described. A missing control is not an exception in the control that exists.
- Exception noted; adverse
  > The import control had no exceptions, and a problem confined to one criterion leads to a qualified opinion, not an adverse one.

A trailer comparison runs only on files that arrive, so it cannot detect one that never does. The import control operated as designed, and its result reads "No exceptions noted." The gap is a missing control: a design deficiency that, with no other control addressing the risk, leaves PI1.2 unmet. The opinion on design is qualified, and in a Type 2 report the opinion on operating effectiveness is qualified too.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00783">

Bear Co.'s payroll import job checks each client file's number against the last one received from that client, holds any file that follows a gap, and rejects any number already received (PI1.2). The service auditor's tests found that change management (CC8.1) and logical access over the job's configuration (CC6) operated effectively all period. Bear received 9,000 files during the period. Which testing of the sequence check's operation would ordinarily be enough to conclude that it operated effectively throughout the period?

- One test of a file that follows a gap in the numbering
  > An automated control is tested once for each condition it handles. This covers gaps but not duplicates.
- A random sample of 25 files received during the period
  > A sample of 25 is the size for a manual control performed many times a day. An automated control does the same thing every time, so sampling adds little.
- Every file received from every client during the period
  > Testing all 9,000 files would support the conclusion, but it is far more than an automated control with effective general IT controls needs.
- [o] One test of a gap and one test of a duplicate
  > A sequence check handles two conditions, so it is tested once for each: a file that follows a gap is held, and a repeated number is rejected.

An automated control does the same thing every time until someone changes it, so with effective general IT controls over changes and access, the service auditor tests it once for each condition it is meant to handle. A sequence check has two: a gap, which should cause the later file to be held, and a duplicate, which should be rejected. One test of each speaks for the whole period.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00784">

Grizzly Inc.'s quarterly restore test (A1.3) was not performed in one of the 2 quarters the service auditor selected. In that same quarter, Grizzly's annual disaster recovery exercise, which is in its description, restored all production systems from backup, and the service auditor tested it and found that it operated effectively. No other problems affect A1.3. How should the opinion on operating effectiveness and the results for the quarterly restore test be handled, respectively?

- [o] Unmodified; exception reported
  > The annual exercise, described, tested, and effective, tested recovery in the missed quarter, so A1.3 is met. The missed restore test is still reported in the results.
- Unmodified; no exception reported
  > The opinion is right, but every deviation is reported, even when another control means the criterion is met.
- Qualified; exception reported
  > The quarterly control did not operate effectively, but the criterion is judged considering all the controls that address it, and the annual exercise covered the gap.
- Qualified; no exception reported
  > The criterion is met, so the opinion is not qualified, and the missed test is reported in the results whatever the opinion.

For a quarterly control, one miss in the sample means the control did not operate effectively. But the opinion turns on the criterion as a whole, and the annual exercise, a broader test of recovery performed in the same quarter, is in the description and operated effectively, so A1.3 is met and the opinion is unmodified. The results still report the missed quarterly test, with the number of quarters tested.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00785">

Bear Co.'s control deletes a client's data within 90 days after the client's contract ends unless the general counsel has placed the data on legal hold (C1.2). For one client in the sample, the deletion was due March 1, but the data was still present in June. The general counsel's hold notice for that client, approved and recorded in the legal hold register, is dated April 15, after a lawsuit was filed. How should the service auditor classify the item?

- As neither, since a valid legal hold now applies to the data
  > The hold makes keeping the data proper from April 15 on. On March 1, when deletion was due, there was no hold, and the data should have been deleted.
- As a design deficiency, since a hold can be placed at any time
  > A control that allows legal holds is suitably designed. The problem is that this client's data was not deleted when no hold existed.
- [o] As an operating deviation, since no hold existed on the due date
  > The control required deletion by March 1 unless a hold was in place. No hold existed until April 15, so the control did not operate as designed.
- As neither, since the general counsel approved and recorded the hold
  > The approval and recording are valid, but they came after the deletion due date. A later hold does not cover the earlier failure to delete.

An item kept under a valid legal hold is handled as the control provides, but only if the hold was in place when the deletion was due. That is why the service auditor checks that hold notices are dated before the deletion due dates. Here the data should have been deleted on March 1; the hold that arrived six weeks later explains why the data is kept now, not why it was kept then. The item is an operating deviation, reported in the results.

</MultipleChoice>
