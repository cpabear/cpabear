---
chapter: isc-soc-2-control-cases
---

## file-that-never-arrives
title: File that never arrives
section: case-1-processing-integrity

Checks cover received files; one never arrives: design deficiency or deviation?

???

**Design deficiency.** The check runs only on files that arrive, so it would miss an absent file even if it worked perfectly. A control needed for complete inputs is missing.

## clean-test-unmet-criterion
title: Clean test, unmet criterion
section: case-1-processing-integrity

SOC 2®: no exceptions, yet the criterion is unmet. How?

???

The control did what it was designed to do, but **another control the criterion needs is missing**. Testing the controls that exist cannot reveal one that does not.

The opinions on design and operating effectiveness are both modified all the same.

## cuec-too-late
title: CUEC offered as a fix
section: case-1-processing-integrity

Next-morning posting promised: can a monthly CUEC cover missing files?

???

**No.** A monthly reconciliation by the customer cannot achieve a next-morning commitment. Another control helps only if it addresses the risk in time.

## control-added-late
title: Control added late in the period
section: case-1-processing-integrity

Missing-file alert added November 1: design suitable for a calendar-year Type 2?

???

**No.** The gap was open for 10 of the 12 months, and a later fix does not erase it.

The alert is also a change during the period that the system description must cover.

## sequence-check-results
title: Sequence check on incoming files
section: sequence-checks-for-missing-and-duplicate-files

File sequence check: file 31 after 29? File 29 again?

???

- **File 31 after 29:** file 30 is **missing**. Hold file 31 until file 30 is found.
- **File 29 again:** it is a **duplicate**. Reject it.

## sequence-check-blind-spot
title: Blind spot of a sequence check
section: sequence-checks-for-missing-and-duplicate-files

Blind spot of a file sequence check

???

When the sender's files **stop arriving**: no later file comes in to show a gap in the numbers.

A **schedule of expected files**, with an alert when one has not arrived by its deadline, covers it.

## skipped-restore-test
title: Skipped restore test
section: case-2-availability

Quarterly restore test skipped; annual recovery exercise clean that quarter.

SOC 2® A1.3 met?

???

**Yes**, because another tested control covered the same risk in time. The opinion is unmodified.

The skipped test is still an operating deviation, so it is **reported as an exception**. The results do not say that the annual exercise made up for it.

## capacity-warning-period
title: Capacity alert timing
section: testing-capacity-monitoring

Storage alert at 85%; usage grows 3 points a day; 2 days to respond, 4 days to add storage.

Suitable design (A1.1)?

???

**No, it is a design deficiency.** The warning period is 15 points ÷ 3 a day = 5 days, but the team needs 2 + 4 = 6.

Storage would run out a day before the new capacity is ready, even if every alert were answered on time.

## failed-access-removal-opinion
title: Failed access removal and the opinion
section: case-3-security

Type 2: access removal tool broke for three weeks, CC6.2 unmet.

Which opinions are modified?

???

**Only the opinion on operating effectiveness**, qualified for CC6.2, since the problem is confined to one criterion.

The opinion on design is not modified, because the control would meet the criterion if it worked.

## access-review-follow-through
title: Accounts marked in an access review
section: following-up-an-access-review

Access review: 10 accounts to remove in 5 days, 3 still active a month later.

Conclusion?

???

There are **3 operating deviations** in the review control. Marking an account removes nothing: the control was designed to finish the job and did not.

If the control as described stopped at marking accounts, the gap would be in its **design**.

## legal-hold-evidence
title: Data kept under a legal hold
section: case-4-confidentiality-and-privacy

Data undeleted on a claimed legal hold: evidence needed

???

The **hold notice itself**, approved by the general counsel, dated **before the deletion date**, and recorded in the legal hold register.

The manager's explanation alone is not enough. With that evidence, the control worked as designed, and there is no exception to report.

## one-control-two-criteria
title: One control, two criteria
section: case-4-confidentiality-and-privacy

Control serving two criteria fails once: how many deviations?

???

**One deviation**, evaluated **against each criterion**. Serving two criteria does not turn it into two.

## backup-deletion-deadline
title: Deleting data from backups on time
section: deletion-and-backup-copies

Delete all data within 60 days; backups kept 14 days.

Last day for production data?

???

**Day 46** (60 - 14), because the last backup holding the data expires 14 days after the production data is deleted.

A script scheduled for day 60 would leave copies until day 74, a design deficiency however reliably it runs.

## crypto-shredding
title: Crypto-shredding
section: deletion-and-backup-copies

Crypto-shredding

???

Each customer's data is encrypted with **that customer's own key**, and the **key is destroyed** at deletion. The backup copies still exist, but no one can read them.

## deletion-script-failures
title: Two deletion failures
section: deletion-and-backup-copies

Deletion script (a) skipped a customer, (b) was never built for backups: classify each

???

- **(a) Operating deviation:** the script was meant to run for every customer, and it missed one.
- **(b) Design deficiency:** the script could not meet the commitment even if it ran perfectly every time.
