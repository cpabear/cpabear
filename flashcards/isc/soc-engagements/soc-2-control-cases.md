---
chapter: isc-soc-2-control-cases
---

## file-that-never-arrives
title: File that never arrives
section: case-1-processing-integrity

Panda Industries checks each nightly claims file's record count and dollar total against the control totals in its trailer record. One hospital's file never arrives, and no one notices for a week. For processing integrity, is this a design deficiency or an operating deviation?

???

**Design deficiency.** The check runs only on files that arrive, so it would miss an absent file even if it worked perfectly. A control needed for complete inputs is missing.

## clean-test-unmet-criterion
title: Clean test, unmet criterion
section: case-1-processing-integrity

In a SOC 2® Type 2 report, how can the results for a control read "No exceptions noted" when the criterion it addresses is not met?

???

The control did what it was designed to do, but **another control the criterion needs is missing**. Testing the controls that exist cannot reveal one that does not.

The opinions on design and operating effectiveness are both modified all the same.

## cuec-too-late
title: CUEC offered as a fix
section: case-1-processing-integrity

Kodiak commits to posting transactions by the next morning but has no control to detect missing files. Management says a CUEC covers the gap: customers reconcile their accounts monthly. Does the CUEC make the design suitable?

???

**No.** A monthly reconciliation by the customer cannot achieve a next-morning commitment. Another control helps only if it addresses the risk in time.

## control-added-late
title: Control added late in the period
section: case-1-processing-integrity

Polar Co. had no control over missing files until it added an alert on November 1. Its SOC 2® Type 2 period is the calendar year. Does the alert make the design suitable for the period?

???

**No.** The gap was open for 10 of the 12 months, and a later fix does not erase it.

The alert is also a change during the period that the system description must cover.

## sequence-check-results
title: Sequence check on incoming files
section: sequence-checks-for-missing-and-duplicate-files

An import job compares each file's number with the last one received from that sender. What should it do when file 31 arrives after file 29, and what when file 29 arrives a second time?

???

- **File 31 after 29:** file 30 is **missing**. Hold file 31 until file 30 is found.
- **File 29 again:** it is a **duplicate**. Reject it.

## sequence-check-blind-spot
title: Blind spot of a sequence check
section: sequence-checks-for-missing-and-duplicate-files

When does a sequence check on incoming files fail to reveal a missing file, and what control covers that gap?

???

When the sender's files **stop arriving**: no later file comes in to show a gap in the numbers.

A **schedule of expected files**, with an alert when one has not arrived by its deadline, covers it.

## skipped-restore-test
title: Skipped restore test
section: case-2-availability

Koala Co. skipped one quarterly test of restoring data from backup. That same quarter, its annual recovery exercise, a separate control that was tested with no exceptions, restored every database. For SOC 2®, is the recovery-testing criterion (A1.3) met, and what is reported?

???

**It is met**, because another tested control covered the same risk in time. The opinion is unmodified.

The skipped test is still an operating deviation, so it is **reported as an exception**. The results do not say that the annual exercise made up for it.

## capacity-warning-period
title: Capacity alert timing
section: testing-capacity-monitoring

A storage alert goes off at 85% of capacity, and at peak, usage grows 3 percentage points a day. The control allows 2 days to respond, and adding storage takes 4 days. Is the design suitable for managing capacity (A1.1)?

???

**No, it is a design deficiency.** The warning period is 15 points ÷ 3 a day = 5 days, but the team needs 2 + 4 = 6.

Storage would run out a day before the new capacity is ready, even if every alert were answered on time.

## failed-access-removal-opinion
title: Failed access removal and the opinion
section: case-3-security

An automated tool that disables departed users' access broke for three weeks. No other control would have removed the access in time, so criterion CC6.2 was not met. Which opinions in the SOC 2® Type 2 report are modified, and how?

???

**Only the opinion on operating effectiveness**, qualified for CC6.2, since the problem is confined to one criterion.

The opinion on design is not modified, because the control would meet the criterion if it worked.

## access-review-follow-through
title: Accounts marked in an access review
section: following-up-an-access-review

In an access review, managers marked 10 accounts for removal within 5 business days. A month later, the system shows 3 of them still active. What does the service auditor conclude?

???

There are **3 operating deviations** in the review control. Marking an account removes nothing: the control was designed to finish the job and did not.

If the control as described stopped at marking accounts, the gap would be in its **design**.

## legal-hold-evidence
title: Data kept under a legal hold
section: case-4-confidentiality-and-privacy

A sampled customer's data was not deleted by the deadline. The manager says it was on legal hold, which the deletion control allows. What evidence makes this neither a deficiency nor a deviation?

???

The **hold notice itself**, approved by the general counsel, dated **before the deletion date**, and recorded in the legal hold register.

The manager's explanation alone is not enough. With that evidence, the control worked as designed, and there is no exception to report.

## one-control-two-criteria
title: One control, two criteria
section: case-4-confidentiality-and-privacy

One data deletion control addresses both a confidentiality criterion (C1.2) and a privacy criterion (P4.3). It fails for one sampled contract. How many deviations are there, and how are they evaluated?

???

**One deviation**, evaluated **against each criterion**. Serving two criteria does not turn it into two.

## backup-deletion-deadline
title: Deleting data from backups on time
section: deletion-and-backup-copies

Koala Co. commits to deleting a customer's data from all systems, backups included, within 60 days after the contract ends. It keeps nightly backups for 14 days. By what day must it delete the production data?

???

**Day 46** (60 - 14), because the last backup holding the data expires 14 days after the production data is deleted.

A script scheduled for day 60 would leave copies until day 74, a design deficiency however reliably it runs.

## crypto-shredding
title: Crypto-shredding
section: deletion-and-backup-copies

Backups cannot easily be edited to remove one customer's data. How does crypto-shredding solve the problem?

???

Each customer's data is encrypted with **that customer's own key**, and the **key is destroyed** at deletion. The backup copies still exist, but no one can read them.

## deletion-script-failures
title: Two deletion failures
section: deletion-and-backup-copies

A provider commits to deleting all copies of a customer's data. Its deletion script (a) skipped one customer and (b) was never built to reach the backups, which outlast the deadline. Classify each problem.

???

- **(a) Operating deviation:** the script was meant to run for every customer, and it missed one.
- **(b) Design deficiency:** the script could not meet the commitment even if it ran perfectly every time.
