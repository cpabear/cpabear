---
uid: isc-soc-2-control-cases
description: "Four SOC 2 cases on processing integrity, availability, security, and confidentiality. Free ISC chapter with practice questions."
---

# SOC 2® Control Cases

<Picture name="disaster-hot-site" />

The ISC blueprint asks you to detect deficiencies in the suitability of the design and deviations in the operation of controls in a SOC 2® engagement four times over, once each for processing integrity, availability, security, and confidentiality and privacy. [Evaluating SOC 2® Controls](./evaluating-soc-2-controls.md) sets out the method that all four share: whether a control would meet its criterion if performed perfectly, whether it actually operated that way all period, how deviations are investigated, how tolerable rates set sample sizes, and how a test result reaches the report. This chapter applies that method to four cases, one for each category, the way an exam simulation does, from a set of evidence to a conclusion.

Each case opens with a table of the evidence the service auditor gathered: the control as described, the test performed, the population and sample, the exceptions, and what inquiry turned up. It then classifies the finding as a design deficiency, an operating deviation, or neither, decides whether the criterion is still met, and shows the effect on the report, often with the results entry written out. A short section after each case extends it to a related control in the same category.

<Picture name="soc-trust-boundary" />

All four cases are set in the engagement that [Evaluating SOC 2® Controls](./evaluating-soc-2-controls.md#the-engagement-polar-inc) describes. **Polar Inc.** sells Polar Ledger, a cloud accounting platform that 1,850 small and midsize businesses use to keep their books, import bank activity, run payroll, and produce financial reports, so it holds confidential business data and personal information about its customers' employees. **Honeycomb & Hollow LLP** performed its SOC 2® Type 2 examination for calendar year 2025, covering all five categories. The platform runs in two data centers operated by **Kingfisher Industries**, which Polar Inc. presents under the carve-out method. Each case tests one of Polar Inc.'s service commitments or system requirements:

| Case | Category | Commitment or Requirement | Main Criterion |
|---|---|---|---|
| 1 | Processing integrity | Bank transactions appear in customers' ledgers by 6:00 a.m. the day after the bank sends them | PI1.2 |
| 2 | Availability | The platform can be recovered from backup within 4 hours after a failure | A1.3 |
| 3 | Security | A departing user's access is disabled within 24 hours of termination | CC6.2 |
| 4 | Confidentiality and privacy | Customer data is deleted within 90 days after a contract ends, unless it is on legal hold | C1.2 and P4.3 |

<Picture name="audit" />

Honeycomb & Hollow's sample sizes are the ones in [Tolerable Deviations and Sample Sizes](./evaluating-soc-2-controls.md#tolerable-deviations-and-sample-sizes): 25 items for a control that operates daily or more often, which may be extended by 15 when a single deviation has an isolated cause, 2 for a quarterly control, and a single test of each condition for an automated control. The [Summary Decision Table](./evaluating-soc-2-controls.md#summary-decision-table) shows where each case lands.

```drawing
# Four cases, one evaluation pipeline from evidence to opinion
text: Synthesis diagram showing the four-step evaluation method applied across Polar Inc.'s four SOC 2 Type 2 cases. Step 1: Gather and corroborate evidence (population completeness, testing, and incident logs). Step 2: Classify the finding as a design deficiency, an operating deviation, or neither. Step 3: Evaluate whether the criterion is met, weighing tolerable rates, qualitative factors, and compensating controls. Step 4: Write the factual Section IV test result and determine the opinion effect. Below are the four cases: Case 1 PI1.2 (design deficiency despite clean test), Case 2 A1.3 (Q2 deviation covered by May 17 exercise), Case 3 CC6.2 (systematic February cluster qualifying operation), and Case 4 C1.2 and P4.3 (2 legal holds plus 1 isolated miss in 40, unmodified).
svg h=426
<rect x="10" y="14" width="356" height="148" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="34" y="62" font-weight="500" style="font-size:33px">1. Evidence</text>
<text x="34" y="108" class="ax" style="font-size:29px">Test sample, logs,</text>
<text x="34" y="144" class="ax" style="font-size:29px">and corroboration</text>
<road y="88" from="380" to="434" />
<rect x="448" y="14" width="356" height="148" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="472" y="62" font-weight="500" style="font-size:33px">2. Classify</text>
<text x="472" y="108" class="ax" style="font-size:29px">Design, operation,</text>
<text x="472" y="144" class="ax" style="font-size:29px">or neither</text>
<road y="88" from="818" to="872" />
<rect x="886" y="14" width="356" height="148" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="910" y="62" font-weight="500" style="font-size:33px">3. Criterion met?</text>
<text x="910" y="108" class="ax" style="font-size:29px">Rates, cause, and</text>
<text x="910" y="144" class="ax" style="font-size:29px">other controls</text>
<road y="88" from="1256" to="1310" class="green" />
<rect x="1324" y="14" width="346" height="148" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<text x="1348" y="62" font-weight="500" style="font-size:33px">4. Report effect</text>
<text x="1348" y="108" style="font-size:29px">Section IV facts</text>
<text x="1348" y="144" style="font-size:29px">plus opinion impact</text>
<path class="gr" d="M0 196H1680" fill="none" />
<rect x="10" y="222" width="396" height="186" rx="8" fill="var(--track)" />
<text x="34" y="268" font-weight="500" style="font-size:32px">Case 1: PI1.2</text>
<text x="34" y="312" class="ax" style="font-size:27px">Clean test, missing file</text>
<text x="34" y="352" class="ax" style="font-size:27px">Design deficiency</text>
<text x="34" y="392" font-weight="500" style="font-size:28px">Qualified (design + op)</text>
<rect x="430" y="222" width="396" height="186" rx="8" fill="var(--track)" />
<text x="454" y="268" font-weight="500" style="font-size:32px">Case 2: A1.3</text>
<text x="454" y="312" class="ax" style="font-size:27px">Q2 missed; May 17 DR</text>
<text x="454" y="352" class="ax" style="font-size:27px">Covered in time</text>
<text x="454" y="392" font-weight="500" style="font-size:28px">Unmodified + Sec. IV</text>
<rect x="850" y="222" width="396" height="186" rx="8" fill="var(--track)" />
<text x="874" y="268" font-weight="500" style="font-size:32px">Case 3: CC6.2</text>
<text x="874" y="312" class="ax" style="font-size:27px">18 late in Feb cluster</text>
<text x="874" y="352" class="ax" style="font-size:27px">Systematic failure</text>
<text x="874" y="392" font-weight="500" style="font-size:28px">Qualified (op only)</text>
<rect x="1270" y="222" width="400" height="186" rx="8" fill="var(--track)" />
<text x="1294" y="268" font-weight="500" style="font-size:32px">Case 4: C1.2 / P4.3</text>
<text x="1294" y="312" class="ax" style="font-size:27px">2 holds + 1/40 isolated</text>
<text x="1294" y="352" class="ax" style="font-size:27px">Within tolerable rate</text>
<text x="1294" y="392" font-weight="500" style="font-size:28px">Unmodified + Sec. IV</text>
[phone]
list numbers
- Evidence ;; Corroborate sample, logs, and inquiry
- Classify ;; Design deficiency, operating deviation, or neither
- Criterion met? ;; Weigh tolerable rate, cause, and other controls
- Report effect ;; Factual Section IV entry plus opinion impact
table tight Case | Classification | Opinion
- 1 (PI1.2) | Design deficiency | Qualified (design + op)
- 2 (A1.3) | Covered deviation | Unmodified + exception
- 3 (CC6.2) | Systematic deviation | Qualified (op only)
- 4 (C1.2/P4.3) | 1/40 isolated | Unmodified + exception
```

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

```drawing
# Case 1 (PI1.2): clean trailer checks miss the 40th bank file
text: Design gap diagram for Polar Inc.'s nightly bank feed import from 40 partner banks. Top path: the 39 files that arrive pass through the trailer record count and dollar total check (and all 25 sampled rejected files were resolved within 1 business day), so Section IV reports "No exceptions noted." Bottom path: the 40th bank file never arrives (bank outage on February 18 and address change on July 8) and bypasses the trailer check completely; for 273 days Polar had no missing-file alert, customers noticed 4 to 6 days later (455 affected), and a monthly customer CUEC is too late for the 6:00 a.m. next-day promise. Result: design deficiency qualifying both design and Type 2 operating effectiveness for PI1.2.
svg h=450
<rect x="10" y="144" width="290" height="150" rx="8" fill="var(--track)" />
<text x="155" y="208" text-anchor="middle" font-weight="500" style="font-size:32px">40 partner banks</text>
<text x="155" y="254" text-anchor="middle" class="ax" style="font-size:29px">Nightly files</text>
<path d="M300 194H360V92H412M300 244H360V344H412" fill="none" stroke="var(--road)" stroke-width="3.5" />
<path d="M403 83L412 92L403 101M403 335L412 344L403 353" fill="none" stroke="var(--road)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="420" y="18" width="560" height="150" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="446" y="66" font-weight="500" style="font-size:31px">39 arriving files: trailer check</text>
<text x="446" y="110" class="ax" style="font-size:28px">Checks record counts and totals;</text>
<text x="446" y="148" class="ax" style="font-size:28px">25 of 120 rejected files resolved</text>
<path d="M980 92H1050" fill="none" stroke="var(--road)" stroke-width="3.5" />
<path d="M1041 83L1050 92L1041 101" fill="none" stroke="var(--road)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="1060" y="18" width="610" height="150" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="1086" y="66" font-weight="500" style="font-size:32px">Section IV test result</text>
<text x="1086" y="110" style="font-size:29px">"No exceptions noted"</text>
<text x="1086" y="148" class="ax" style="font-size:28px">Trailer check operated as built</text>
<rect x="420" y="258" width="560" height="170" rx="8" fill="var(--track)" stroke="var(--green)" stroke-width="3" stroke-dasharray="9 6" />
<text x="446" y="308" font-weight="500" style="font-size:31px">40th file never arrives (bypass)</text>
<text x="446" y="354" style="font-size:29px">No missing-file alert (273 days)</text>
<text x="446" y="398" class="ax" style="font-size:28px">Feb 18 and Jul 8; 455 customers hit</text>
<path d="M980 344H1050" fill="none" stroke="var(--green)" stroke-width="4" />
<path d="M1041 335L1050 344L1041 353" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="1060" y="258" width="610" height="170" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<text x="1086" y="308" font-weight="500" style="font-size:32px">Design deficiency (PI1.2)</text>
<text x="1086" y="354" style="font-size:29px">Qualified on design and operation</text>
<text x="1086" y="398" class="ax" style="font-size:28px">Monthly CUEC too late for 6 a.m. SLA</text>
[phone]
buckets
- 39 arriving files ;; Trailer check operates cleanly
  - Record counts and totals match on every received file
  - 25 of 120 rejected files resolved within 1 business day
  - Section IV result: "No exceptions noted"
- 40th missing file ;; Design gap bypasses check
  - Feb 18 and Jul 8 files never arrived (455 customers affected)
  - No missing-file alert for 273 days; monthly CUEC too slow for 6 a.m. promise
  - Qualified opinion on PI1.2 design and Type 2 operation
```

<MultipleChoice id="MCQ-ISC-00771">

Nothing in Bear Co.'s payroll import detects a duplicate file, and during its SOC 2® Type 2 examination period, one caused 300 employees to be paid twice. PI1.2 alone is not met, and the description does not mention the duplicate payments. How should the opinions on the description and on operating effectiveness be affected, respectively?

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

Panda Industries commits to post orders to customers' inventory records by 7:00 a.m. the next day (PI1.2) but has nothing to detect an order file that never arrives. Its description lists a complementary user entity control (CUEC): each quarter, customers reconcile those records to their own order records. Why does this CUEC not make Panda's controls suitably designed for the commitment?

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

<Picture name="notes-check" />

A trailer comparison checks each file against itself, so it cannot notice a file that never arrives or one that arrives twice. A common control for both is a sequence check. Each sender numbers its files consecutively, and the import job compares each file's number with the last one received from that sender. A gap (file 142 arrives after file 140) means a file is missing, and the job holds the later file until the missing one is found; a number already received means a duplicate, which the job rejects.

The sequence check has one blind spot. It notices a missing file only when the next one arrives, so if a sender's files stop arriving, as one bank's did in Case 1 when it changed its transfer address, no later file arrives to reveal the gap. That is why a sequence check is usually paired with a schedule of expected files and an alert when a file has not arrived by its deadline, like the missing-file alert Polar added in October.

<Picture name="plan" />

Because the sequence check is automated, the service auditor tests it as it would any automated control: once for each condition it handles, a gap and a duplicate, provided the general IT controls over changes to it operated effectively all period.

**Example:** **Bear Co.** receives payroll files from 30 client companies, each numbering its own files. When a client's file 57 arrives after its file 55, the import job holds file 57 and alerts an analyst, who obtains file 56 from the client. When file 55 arrives a second time, the job rejects it, so no employee is paid twice.

<MultipleChoice id="MCQ-ISC-00773">

Each night, Kodiak Corp. imports payment files from 12 banks, each of which numbers its files consecutively (PI1.2). The import job holds any file that follows a gap in the numbering, rejects any number already received, and compares each file's record count and dollar total with its trailer. Which of the following failures would these controls **not** detect?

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

```drawing
# Case 2 (A1.3): Q2 restore miss covered by the May 17 failover exercise
text: Timeline of Polar Inc.'s 2025 recovery testing under criterion A1.3. The quarterly database restore test was completed and signed in Q1 (Jan-Mar), Q3 (Jul-Sep), and Q4 (Oct-Dec), but missed in Q2 (Apr-Jun) during a backup tool migration, an operating deviation (1 of 4 quarters). On May 17 (inside Q2), Polar performed its described and separately tested annual disaster recovery exercise, failing over and restoring all 6 production databases in 3 hours 10 minutes (50 minutes inside the 4-hour objective). Because recovery was tested in every quarter, A1.3 is met and the opinion is unmodified, while the missed Q2 test is still reported in Section IV.
svg h=500
<text x="0" y="34" font-weight="500">Quarterly restore test (4 quarters tested)</text>
<rect x="0" y="56" width="388" height="122" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="26" y="106" font-weight="500" style="font-size:34px">Q1 (Jan-Mar)</text>
<text x="26" y="152" class="ax" style="font-size:30px">Done and signed</text>
<rect x="430" y="56" width="388" height="122" rx="8" fill="var(--track)" stroke="var(--text)" stroke-width="2.5" stroke-dasharray="8 6" />
<text x="456" y="106" font-weight="500" style="font-size:34px">Q2 (Apr-Jun)</text>
<text x="456" y="152" font-weight="500" style="font-size:30px">Missed (1 of 4)</text>
<rect x="860" y="56" width="388" height="122" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="886" y="106" font-weight="500" style="font-size:34px">Q3 (Jul-Sep)</text>
<text x="886" y="152" class="ax" style="font-size:30px">Done and signed</text>
<rect x="1290" y="56" width="386" height="122" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="1316" y="106" font-weight="500" style="font-size:34px">Q4 (Oct-Dec)</text>
<text x="1316" y="152" class="ax" style="font-size:30px">Done and signed</text>
<path d="M624 182V226" stroke="var(--green)" stroke-width="4" fill="none" />
<path d="M614 216L624 226L634 216" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="0" y="232" width="1676" height="136" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<text x="32" y="284" font-weight="500" style="font-size:35px">Compensating coverage in Q2: May 17 annual disaster recovery failover exercise</text>
<text x="32" y="336" style="font-size:31px">All 6 databases restored in 3 h 10 min (50 min inside 4-hour RTO); described, tested, and effective</text>
<rect x="0" y="396" width="818" height="94" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="28" y="438" font-weight="500" style="font-size:34px">Section IV test results</text>
<text x="28" y="476" class="ax" style="font-size:30px">Exception noted: 1 of 4 quarters missed (facts only)</text>
<rect x="858" y="396" width="818" height="94" rx="8" fill="#ffffff" stroke="var(--green)" stroke-width="2.5" />
<text x="886" y="438" font-weight="500" style="font-size:34px">Opinion on A1.3</text>
<text x="886" y="476" style="font-size:30px">Unmodified (recovery tested in every quarter)</text>
[phone]
timeline 0..12
- 1.5 Q1 (Jan-Mar) ;; Restore test signed
- 4.5 Q2 (Apr-Jun) ;; Restore test missed (1 of 4)
- 5 May 17 ;; Annual DR failover exercise: // all 6 databases in 3 h 10 min
- 7.5 Q3 (Jul-Sep) ;; Restore test signed
- 10.5 Q4 (Oct-Dec) ;; Restore test signed
- span green 3..6 Covered by May 17 exercise (4-hour RTO met)
note Report outcome ;; Section IV lists the Q2 exception; opinion on A1.3 stays unmodified
```

<MultipleChoice id="MCQ-ISC-00774">

Each month, Bear Co.'s backup administrator reviews a report of failed backup jobs and reruns them (A1.2). Testing 2 of the 12 months, as its methodology calls for, the service auditor finds one review overlooked during a busy month-end close, though every job that month succeeded. What should it conclude about the monthly review?

- It operated effectively, since every backup that month succeeded
  > Whether harm occurred is not the test. The review did not happen, and if a job had failed that month, no one would have rerun it.
- It operated effectively if 2 more months show no deviations
  > Extending the sample suits a sample of 25 with one isolated deviation. A sample of 2 cannot absorb a deviation, so testing more months cannot rescue the control.
- [o] It did not operate effectively during the period
  > For a monthly control, one missed instance in the sample means the control did not operate effectively throughout the period.
- It was not suitably designed, since one month was missed
  > A monthly review of failed backups is a sound design. Missing one month is a failure to operate, not a flaw in the design.

Samples for controls that operate monthly, quarterly, or annually are small, so they cannot absorb a deviation: one missed review means the control did not operate effectively. The deviation is reported in the results with the number of months tested. Whether A1.2 was still met depends on whether another described control that was tested and operated effectively addressed the same risk in time.

</MultipleChoice>

### Testing Capacity Monitoring {/* #testing-capacity-monitoring */}

<Picture name="servers" />

Case 2 tests recovery under A1.3. The first availability criterion, A1.1, asks the entity to monitor and manage its processing capacity so it can meet demand, adding capacity when needed. A typical control sets a threshold, such as 80% of storage or processing capacity, and sends an alert when usage crosses it, so that the operations team can add capacity before it runs out.

Whether that design is suitable turns on timing. The threshold buys a warning period: the time between the alert and full use, which is the headroom above the threshold divided by how fast usage grows at peak. The design works only if the warning period is longer than the time the team needs to add capacity, counting any time the control allows before work begins. If it is shorter, even an alert answered the moment it arrives leaves the system full before new capacity is ready, and that is a design deficiency for A1.1. If the design is suitable, the remaining question is operation: the service auditor tests a sample of alerts for a timely response, and an alert that sat unanswered is a deviation.

**Example:** Polar Inc.'s database storage sends an alert at 80% of capacity, and at peak, usage grows 4 percentage points a day. The alert therefore comes 5 days before the storage is full: 20 points of headroom divided by 4 points a day. Polar can add storage within 3 days, so the design is suitable. If adding storage took 7 days, the alert would leave Polar 2 days short, a design deficiency.

<MultipleChoice id="MCQ-ISC-00775">

Panda Industries commits to 99.9% availability. Its control alerts the operations team when processing usage reaches 75% of capacity (A1.1), and every alert was sent when it should have been. At peak, usage grows 5 percentage points a day, and adding capacity takes 7 days. How many days of warning does the alert give, and is the control suitably designed, respectively?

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

Polar Inc.'s alert at 80% of storage capacity gives 5 days of warning at peak growth. An engineer must begin adding storage, which takes 3 days, within 24 hours. Testing 25 alerts, the service auditor finds that 2 went unanswered for 4 days, though storage never reached 100%. Under which criterion does this control fall, and how should the 2 alerts be classified, respectively?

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

<Picture name="zero-trust-keycard" />

Because the cause was known and bounded in time, Honeycomb & Hollow obtained all 18 terminations recorded from February 10 through February 26 rather than extend the sample. Every one was disabled on February 28, 2 to 18 days after termination, and 3 of the 18 had privileged access to production. Sign-in logs showed that none of the accounts was used after termination.

**Classification: operating deviation.** Automatic disabling backed by a daily check for failures would meet the 24-hour requirement if it worked. It stopped working for 18 days, and the monitoring meant to catch that failure did not operate either. The cause is systematic within the window: every termination in it failed, 18 of the year's 210 (8.6%). The root cause also raises questions for change management (CC8.1) and monitoring (CC7.2).

**Is the criterion met? No.** Four deviations in 25 far exceed what the sample can tolerate, and no other control would have removed access in time: production sign-in uses an authenticator app on the user's own phone, so collecting a laptop does not cut off access, and the quarterly access review came too late. Three privileged accounts were left active on a platform holding the financial data of 1,850 businesses. That no one used them is good fortune, not a control.

**Report effect.** The result reads:

> Exception noted. For 4 of the 25 terminations sampled, access was disabled between 4 and 17 days after the termination date. Inquiry of the identity manager indicated that, after an HR system upgrade, the connector between the HR system and the identity management system rejected all terminations from February 10 through February 27, 2025, and that failure alerts were sent to a distribution list that had been deleted. The service auditor inspected all 18 terminations recorded from February 10 through February 26, 2025, and noted that access for each was disabled on February 28, 2025, between 2 and 18 days after the termination date.

The opinion on operating effectiveness is qualified for CC6.2; the design opinion is not, because the design was suitable. The paragraph before the opinion might read:

> **Basis for Qualified Opinion.** Polar Inc. states in its description that user access is disabled within 24 hours of termination. However, as noted in section IV, access for the 18 users whose employment ended from February 10 through February 26, 2025, including 3 users with privileged access, was not disabled until 2 to 18 days after termination. As a result, controls were not operating effectively throughout the period to provide reasonable assurance that Polar Inc.'s service commitments and system requirements were achieved based on the applicable trust services criterion CC6.2.

```drawing
# Case 3 (CC6.2): 25 sampled terminations reveal a February cluster
text: Scatter plot of Polar Inc.'s 25 sampled employee terminations across 2025 by days until access was disabled. Twenty-one accounts were disabled within the 24-hour (1-day) requirement across the year. Four sampled accounts (16%) clustered between February 11 and February 24 with delays of 17, 14, 9, and 4 days, all disabled on February 28 after IT fixed a broken HR connector whose failure alerts had gone to a deleted distribution list. Scoping all 18 terminations from February 10 through February 26 revealed 18 late removals (including 3 privileged accounts), leading to a qualified opinion on operating effectiveness for CC6.2.
svg h=480
<rect x="316" y="42" width="88" height="348" fill="var(--marker)" />
<path d="M160 390H1640" stroke="var(--text)" stroke-width="4" fill="none" />
<path class="gr" d="M160 298H1640" fill="none" />
<text x="140" y="310" class="ax" text-anchor="end">5 d</text>
<path class="gr" d="M160 207H1640" fill="none" />
<text x="140" y="219" class="ax" text-anchor="end">10 d</text>
<path class="gr" d="M160 115H1640" fill="none" />
<text x="140" y="127" class="ax" text-anchor="end">15 d</text>
<text x="140" y="402" class="ax" text-anchor="end">0</text>
<text x="160" y="446" class="ax">Jan</text>
<text x="530" y="446" class="ax">Apr</text>
<text x="900" y="446" class="ax">Jul</text>
<text x="1270" y="446" class="ax">Oct</text>
<text x="1640" y="446" class="ax" text-anchor="end">Dec</text>
<circle cx="192" cy="382" r="11" fill="var(--quiet)" />
<circle cx="242" cy="376" r="11" fill="var(--quiet)" />
<circle cx="290" cy="380" r="11" fill="var(--quiet)" />
<circle cx="445" cy="378" r="11" fill="var(--quiet)" />
<circle cx="498" cy="382" r="11" fill="var(--quiet)" />
<circle cx="556" cy="376" r="11" fill="var(--quiet)" />
<circle cx="612" cy="380" r="11" fill="var(--quiet)" />
<circle cx="670" cy="378" r="11" fill="var(--quiet)" />
<circle cx="728" cy="382" r="11" fill="var(--quiet)" />
<circle cx="786" cy="376" r="11" fill="var(--quiet)" />
<circle cx="848" cy="380" r="11" fill="var(--quiet)" />
<circle cx="908" cy="378" r="11" fill="var(--quiet)" />
<circle cx="968" cy="382" r="11" fill="var(--quiet)" />
<circle cx="1026" cy="376" r="11" fill="var(--quiet)" />
<circle cx="1088" cy="380" r="11" fill="var(--quiet)" />
<circle cx="1150" cy="378" r="11" fill="var(--quiet)" />
<circle cx="1216" cy="382" r="11" fill="var(--quiet)" />
<circle cx="1285" cy="376" r="11" fill="var(--quiet)" />
<circle cx="1368" cy="380" r="11" fill="var(--quiet)" />
<circle cx="1465" cy="378" r="11" fill="var(--quiet)" />
<circle cx="1570" cy="382" r="11" fill="var(--quiet)" />
<circle cx="330" cy="78" r="14" fill="var(--green)" />
<circle cx="342" cy="133" r="14" fill="var(--green)" />
<circle cx="363" cy="225" r="14" fill="var(--green)" />
<circle cx="383" cy="317" r="14" fill="var(--green)" />
<path d="M404 148H456" stroke="var(--green)" stroke-width="4" fill="none" />
<rect x="460" y="34" width="1180" height="236" rx="8" fill="#ffffff" stroke="var(--green)" stroke-width="2.5" />
<text x="490" y="86" font-weight="500" style="font-size:33px">Systematic cluster (Feb 10-27): 4 of 25 sampled (16%)</text>
<text x="490" y="138" style="font-size:31px">Feb 11 (17 d), Feb 14 (14 d), Feb 19 (9 d), Feb 24 (4 d); all off Feb 28</text>
<text x="490" y="190" class="ax" style="font-size:30px">Cause: HR upgrade broke connector; alerts sent to deleted email list</text>
<text x="490" y="242" font-weight="500" style="font-size:31px">Scoped all 18 leavers (3 privileged): Qualified on CC6.2 operation</text>
<text x="1635" y="352" class="ax" text-anchor="end" style="font-size:32px">21 of 25 disabled within 24 hours</text>
[phone]
text Days until access was disabled (4 late items of 25 sampled, all cleared Feb 28)
columns h=300 max=18
- green Feb 11 | 17
- green Feb 14 | 14
- green Feb 19 | 9
- green Feb 24 | 4
note Systematic cluster (Feb 10-27) ;; HR upgrade broke connector and alerts went to a deleted list. All 18 leavers in window (3 privileged) were late; CC6.2 operation is qualified.
```

<MultipleChoice id="MCQ-ISC-00777">

In Bear Co.'s SOC 2® examination, tests show that its security information and event management (SIEM) system sent no alerts for 16 days (CC7.2) after an engineer edited its alert rules in production without the required testing and approval. Besides CC7.2, which criterion's controls does this cause most directly call into question?

- CC6.2, user access
  > CC6.2 covers registering, authorizing, and removing users. The engineer was an authorized user; the failure was in how the change was made.
- [o] CC8.1, change management
  > The edit reached production without the required testing and approval, so the cause points to the change management controls under CC8.1.
- CC9.1, business disruption
  > CC9.1 covers mitigating the risk of business disruption, such as through insurance and continuity planning. The cause here was an uncontrolled change, not a gap in that planning.
- CC9.2, vendor management
  > CC9.2 covers vendors and business partners. Bear's own engineer made the change, so no vendor was involved.

Investigating a deviation's cause can reveal problems under other criteria. Here a monitoring failure was caused by a change that skipped testing and approval, so the service auditor considers whether the change management controls operated effectively, and whether other unapproved changes reached production.

</MultipleChoice>

### Following Up an Access Review {/* #following-up-an-access-review */}

<Picture name="explains-books" />

In Case 3 the quarterly access review came too late to stand in for automatic removal, but it is a control in its own right, and testing it takes two steps. A periodic access review is detective: a manager reads a list of who has access and marks accounts that should not have it. Marking an account removes nothing. The control as usually described also requires every marked account to be removed or changed within a set time, and until that happens, the risk the review found is still open.

So the service auditor tests both halves. For the review, it checks that the right person performed it on time and that the list was complete, generated from the system and covering every account. For the follow-through, it takes the accounts the reviewer marked and checks in the system itself, not just in a ticket, that each was removed by the deadline. A marked account still active after the deadline is an operating deviation in the review control: the control was designed to finish the job and did not. If the control as described stopped at marking accounts, with no step for removing them, the gap would be in its design.

**Example:** In Polar Inc.'s second-quarter review, managers marked 6 accounts, each to be removed within 5 business days. The identity system shows 4 disabled on time and 2 still active in September. Those are 2 deviations, reported with the number of marked accounts tested.

<MultipleChoice id="MCQ-ISC-00778">

Each quarter, Bear Co.'s department managers mark payroll system access that is no longer needed. The identity team must remove it within 10 business days. For the third quarter, an authorized manager reviewed a complete, system-generated list on time and marked 8 accounts of staff who had changed jobs at Bear. Two months later, 3 were still active. How should the service auditor classify the 3 accounts?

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

<Picture name="privacy-shredder-vault" />

To learn whether the third item was isolated, Honeycomb & Hollow tested 15 more contracts, with no exceptions, and queried all 180 tickets for any closed without a script log, finding only this one.

**Classification: neither for the legal holds; an operating deviation for the third item.** The control provides for legal holds, and the service auditor did not rely on the explanation alone: it inspected hold notices approved by the general counsel, dated before the deletion dates, and recorded in the register. Those two items show the control working as designed. The third is a suitably designed control that was not performed, with an isolated cause: 1 deviation in 40 contracts sampled (2.5%), and 1 ticket in 180 closed without a log.

**Is the criterion met? Yes, for both criteria.** One deviation in 40 is within what the methodology tolerates, the population query supports the isolated cause, and the retained data stayed behind Polar Inc.'s access and encryption controls with no sign of access. Because one control serves both C1.2 and P4.3, the deviation is evaluated against each criterion, but it is still one deviation.

**Report effect.** The opinion is unmodified, and the result reads:

> Exception noted. For 1 of the 40 contracts sampled, the customer's data had not been deleted when inspected on August 25, 2025, 113 days after the deletion due date, and the deletion ticket had been closed without a script log. Inquiry of the data operations manager indicated that the engineer processed two deletion tickets together and ran the deletion script for only one of them.

The legal holds are not exceptions, and the test description already says hold notices were inspected. If Polar Inc. deleted the data after the service auditor raised it, that belongs in management's response.

```drawing
# Case 4 (C1.2 and P4.3): sorting 3 retained accounts out of 25
text: Triage of Polar Inc.'s 25 sampled ended contracts plus 15 extended contracts (40 total). Twenty-two of 25 were deleted on time within 90 days. Two of the 3 retained accounts had corroborated legal holds approved by general counsel before their due dates and recorded in the hold register, so they are neither design deficiencies nor deviations. One account had its ticket closed on May 2 with no script log and remained 113 days past due, an isolated operating deviation. Testing 15 more contracts (all clean) and querying all 180 tickets (only 1 missing a log) yields 1 deviation in 40 (2.5%), within the tolerable rate, so both C1.2 and P4.3 are met with an unmodified opinion and an exception in Section IV.
svg h=420
<rect x="8" y="130" width="276" height="160" rx="8" fill="var(--track)" />
<text x="146" y="198" text-anchor="middle" font-weight="500">25 contracts</text>
<text x="146" y="244" text-anchor="middle" class="ax" style="font-size:30px">sampled (of 180)</text>
<path d="M284 210H336V62H382M336 210H382M336 210V352H382" fill="none" stroke="var(--road)" stroke-width="3.5" />
<path d="M373 53L382 62L373 71M373 201L382 210L373 219M373 343L382 352L373 361" fill="none" stroke="var(--road)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="392" y="10" width="548" height="104" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="418" y="54" font-weight="500" style="font-size:34px">22 deleted on time</text>
<text x="418" y="94" class="ax" style="font-size:29px">Within 90-day commitment</text>
<rect x="392" y="158" width="548" height="104" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="418" y="202" font-weight="500" style="font-size:34px">2 corroborated legal holds</text>
<text x="418" y="242" class="ax" style="font-size:29px">GC approved before due date; in register</text>
<rect x="392" y="300" width="548" height="110" rx="8" fill="#ffffff" stroke="var(--green)" stroke-width="3" />
<rect x="392" y="300" width="548" height="52" rx="8" fill="var(--tint)" />
<text x="418" y="338" font-weight="500" style="font-size:34px">1 closed with no script log</text>
<text x="418" y="390" class="ax" style="font-size:29px">113 days late; isolated engineer error</text>
<path d="M940 210H1014M940 355H1014" fill="none" stroke="var(--road)" stroke-width="3.5" />
<path d="M1005 201L1014 210L1005 219M1005 346L1014 355L1005 364" fill="none" stroke="var(--road)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
<rect x="1024" y="158" width="648" height="104" rx="8" fill="var(--track)" />
<text x="1050" y="202" font-weight="500" style="font-size:34px">Neither deficiency nor deviation</text>
<text x="1050" y="242" class="ax" style="font-size:29px">Control allows holds; not an exception</text>
<rect x="1024" y="294" width="648" height="116" rx="8" fill="var(--tint)" />
<text x="1050" y="338" font-weight="500" style="font-size:33px">Extend +15 (0 more): 1 of 40 (2.5%)</text>
<text x="1050" y="388" style="font-size:30px">Unmodified opinion; report in Section IV</text>
[phone]
table tight Sample outcome | Classification and result
- 22 of 25 deleted on time | Clean (within 90 days)
- 2 of 25 corroborated legal holds | Neither; control provides for GC-approved holds
- (hl) 1 of 25 closed without log | Isolated deviation; extend +15 (all clean)
note Final result (C1.2 and P4.3) ;; 1 of 40 (2.5%) within tolerable rate; unmodified opinion with Section IV exception
```

<MultipleChoice id="MCQ-ISC-00779">

Bear Co.'s control deletes a client's data within 90 days after the contract ends unless the general counsel has placed it on legal hold (C1.2). In a sample of 25 ended contracts, data is still present for 2 clients. The data operations manager says that it is on hold. Before treating the 2 items as handled by the control, what should the service auditor do?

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

For 1 of 40 ended contracts tested, a Bear Co. engineer skipped the script that deletes a former client's data, a control that addresses both C1.2 (confidential information) and P4.3 (personal information). The cause is isolated, and the service auditor's methodology tolerates 1 deviation in 40. How should the service auditor treat the finding?

- As two deviations, one for each criterion the control addresses
  > The control failed once, for one client. Counting it once per criterion would overstate the deviations.
- [o] As one deviation, evaluated against each criterion
  > One control serves both criteria, so its single failure is evaluated against C1.2 and against P4.3, but it remains one deviation.
- As one deviation, evaluated against C1.2 only
  > The control also addresses P4.3, on personal information. The deviation must be evaluated against both criteria.
- As a design deficiency, since one control cannot serve two criteria
  > A single control can address more than one criterion. Deleting client data serves both confidentiality and privacy.

When one control addresses two criteria, a failure of the control is still one deviation, but the service auditor evaluates it against each criterion, since each conclusion is reached for the criterion as a whole. Here 1 deviation in 40 with an isolated cause is within the tolerable rate, so both C1.2 and P4.3 can be met, and the deviation is reported in the results with the number of contracts tested.

</MultipleChoice>

### Deletion and Backup Copies {/* #deletion-and-backup-copies */}

<Picture name="data-center" />

A deletion commitment is tested against its own words. If a service organization promises to delete a customer's data "from all systems," the production databases are only part of what must be covered: backups, replicas, and exported files hold copies too. Backups are the hard part, because a backup is usually kept whole until it expires and cannot easily be edited to remove one customer.

A service organization can design around this in several ways. It can state the commitment to match what it does, for example that data is deleted from production within 90 days and from backups when they expire, within 13 months, and describe that in its system description. It can encrypt each customer's data with that customer's own key and destroy the key at deletion, which leaves the backup copies unreadable (often called crypto-shredding). Or it can keep backups for a short enough time that they expire within the deadline. If none of these is in place and the commitment says every copy is deleted by the deadline, the control cannot meet the commitment even if every deletion script runs perfectly: a design deficiency for C1.2 and P4.3. A script that skipped one customer, as in Case 4, is a deviation; a script that was never meant to reach the backups is a gap in design.

**Example:** **Panda Industries** promises to delete a customer's data from all systems, backups included, within 90 days after the contract ends, and it keeps nightly backups for 35 days. The last backup holding the data expires 35 days after the production data is deleted, so Panda's deletion script must run by day 55. A script scheduled for day 90 would leave copies until day 125: a design deficiency, however reliably the script runs.

```drawing
# Backup retention overlap: Day 90 fail vs. Day 55 cutoff
text: Two timelines comparing deletion scripts under a 90-day "all systems including backups" promise with 35-day backup retention. Top: deleting production data on Day 90 leaves backup copies alive for 35 more days until Day 125, a design deficiency. Bottom: running the deletion script by Day 55 lets the last backup expire on Day 90. Three cards below summarize compliant designs: delete by Day 55 (or shorten retention), use crypto-shredding by destroying a per-customer encryption key, or align the commitment to state backups expire on schedule (such as 13 months).
svg h=625
<text x="0" y="36" font-weight="500">Design deficiency: script runs on Day 90</text>
<text x="0" y="106" class="ax">Production</text>
<bar x="240" y="64" width="900" height="60" class="gray" />
<text x="0" y="190" class="ax">Backups</text>
<bar x="240" y="148" width="900" height="60" class="gray" />
<bar x="1146" y="148" width="350" height="60" class="green" />
<text x="1512" y="190" font-weight="500">Day 125</text>
<text x="1320" y="132" text-anchor="middle" font-weight="500">+35 days late</text>
<path d="M1140 54V222" stroke="var(--text)" stroke-width="3.5" stroke-dasharray="10 8" fill="none" />
<text x="1140" y="262" text-anchor="middle" class="ax">Day 90 deadline</text>
<path class="gr" d="M0 302H1680" fill="none" />
<text x="0" y="362" font-weight="500">Suitable design: script runs by Day 55</text>
<text x="0" y="432" class="ax">Production</text>
<bar x="240" y="390" width="550" height="60" class="gray" />
<text x="0" y="516" class="ax">Backups</text>
<bar x="240" y="474" width="550" height="60" class="gray" />
<bar x="796" y="474" width="344" height="60" class="green" />
<text x="968" y="458" text-anchor="middle" font-weight="500">35-day expiry</text>
<path d="M1140 380V548" stroke="var(--text)" stroke-width="3.5" stroke-dasharray="10 8" fill="none" />
<path d="M240 552H1660" stroke="var(--text)" stroke-width="3.5" fill="none" />
<text x="240" y="602" class="ax">Day 0 (contract ends)</text>
<text x="790" y="602" text-anchor="middle" font-weight="500">Day 55</text>
<text x="1140" y="602" text-anchor="middle" font-weight="500">Day 90 deadline</text>
cards
- :calendar-clock: Delete by Day 55 ;; Run script early, or shorten // backup retention
- :key-round: Crypto-shredding ;; Destroy per-customer key so // backup copies are unreadable
- :file-text: Align the commitment ;; Disclose backups expire on // schedule (e.g., 13 months)
[phone]
timeline 0..125
- 0 Day 0 ;; Contract ends
- 55 Day 55 ;; Cutoff to meet 90-day promise // with 35-day backups
- 90 Day 90 ;; "All systems" deadline
- 125 Day 125 ;; Backups expire if script // waited until Day 90
- span gray 0..90 Production active if deleted Day 90
- span green 90..125 35-day backup overlap (design gap)
cards
- :calendar-clock: Delete by Day 55 ;; Run script early, or shorten backup retention
- :key-round: Crypto-shredding ;; Destroy per-customer key so backup copies are unreadable
- :file-text: Align the commitment ;; State backups expire on schedule (e.g., 13 months)
```

<MultipleChoice id="MCQ-ISC-00781">

Bear Co. commits to erase a client's data from all systems, including backups, within 60 days after the contract ends (C1.2 and P4.3). Its script deleted production data on day 30 for all 25 contracts sampled. Backups, encrypted with a single key that Bear holds, are kept for 12 months. How should the service auditor classify the matter?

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

## Summary {/* #summary */}

| Case | Category & Criteria | What the Evidence Showed | Classification & Report Effect |
|---|---|---|---|
| **Case 1: Processing Integrity** | PI1.2 (completeness of inputs) | Import check caught bad record counts cleanly, but no control detected a missing daily file | Design deficiency; test results show "no exceptions noted" on existing control, yet opinion on design (and Type 2 operation) is modified for PI1.2 |
| **Case 2: Availability** | A1.2, A1.3 (backups and recovery testing) | One missed quarterly restore test exceeded tolerable rate, but another tested failover control met the recovery objective | Operating deviation reported in test results; unmodified opinion because another tested control satisfied the criterion in time |
| **Case 3: Security** | CC6.2 (timely access removal) | Multiple late removals clustered during a staffing gap (systematic cause), with no compensating control | Operating deviation above tolerable rate; exception reported and opinion on operating effectiveness modified for CC6.2 even though no unauthorized access occurred |
| **Case 4: Confidentiality & Privacy** | C1.2, P4.3 (timely data disposal) | One isolated missed deletion in 40 contracts within tolerable rate; legal-hold records kept as allowed by policy are not deviations | Isolated operating deviation reported with unmodified opinion; failing to cover backup copies in a "delete from all systems" promise is a design deficiency |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00782">

Grizzly Inc. commits to post customers' sales files by 6:00 a.m. each day (PI1.2). Its import control rejects any file whose record count disagrees with its trailer, and all 25 rejected files tested were handled as described. Nothing detects a file that never arrives, a problem confined to PI1.2. What should the import control's results entry say, and how should the opinion on design be affected, respectively?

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

Bear Co.'s payroll import job holds any file that follows a gap in a client's numbering and rejects any number already received (PI1.2). The job processed 9,000 files in the period, and change management (CC8.1) and logical access (CC6) controls over it operated effectively. Which testing would ordinarily be enough to conclude that this sequence check operated effectively throughout the period?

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

Grizzly Inc. missed its quarterly restore test (A1.3) in one of the 2 quarters the service auditor tested. In that quarter, its annual disaster recovery exercise, another described control that was tested and found effective, restored all production systems from backup. A1.3 has no other problems. How should the opinion on operating effectiveness and the results for the quarterly test be handled, respectively?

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

Bear Co.'s control deletes a client's data within 90 days after the contract ends unless the general counsel has placed it on legal hold (C1.2). One client's data, due for deletion on March 1, was still present in June. The hold notice, which the general counsel approved and recorded in the register, is dated April 15. How should the service auditor classify the item?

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
