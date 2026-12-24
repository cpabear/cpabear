---
chapter: isc-evaluating-soc-2-controls
---

## suitably-designed
title: Suitability of design
section: suitability-of-design

SOC 2®: suitably designed control

???

When, **operating as described**, it would provide **reasonable assurance** that the service commitments and system requirements are achieved based on the applicable Trust Services Criteria.

The test assumes that the CUECs and CSOCs in the description are performed.

## missing-evidence
title: No record of performance
section: operating-effectiveness

Sampled review with no record, only a manager's word: treatment?

???

**As a deviation.** A control with no evidence that it was performed counts as one, and inquiry alone cannot clear it.

## type-1-findings
title: Findings in a Type 1 report
section: type-1-and-type-2-engagements

Cannot arise in a SOC 2® Type 1: design deficiency or operating deviation?

???

**An operating deviation.** A Type 1 report has no tests of operation. It covers design and implementation as of a date, so a design deficiency goes straight to the opinion on design.

## design-deficiency-opinions
title: Opinions a design deficiency affects
section: type-1-and-type-2-engagements

SOC 2® Type 2: design deficiency fails a criterion. Opinions modified?

???

**Both design and operating effectiveness.** A control that could not meet the criterion even when performed perfectly cannot have operated effectively to meet it.

## design-vs-operation-question
title: Design deficiency vs. operating deviation
section: telling-them-apart

Design deficiency vs. operating deviation: the deciding question

???

**"If this control worked perfectly every time, would it meet the criterion?"**

- **No:** design deficiency.
- **Yes, but it did not always work:** operating deviation.
- **It did what it was designed to do every time:** neither.

## too-slow-control
title: Classifying a monthly scan
section: telling-them-apart

Must fix critical flaws in 7 days; only scan is monthly, always run.

Design deficiency, operating deviation, or neither?

???

**Design deficiency.** The scan is too infrequent for the commitment, so even perfect performance would not meet it. It ran every time, so there is no deviation.

## shared-cause-deviations
title: Contractors who kept access
section: telling-them-apart

Contractor exits never reach HR, so access stays: design deficiency or deviation?

???

**Design deficiency.** The cause is built into the process: the control would miss every contractor even if it worked perfectly. This is why each deviation is investigated before it is classified.

## control-never-operated
title: Control that never had to operate
section: when-the-control-never-had-to-operate

SOC 2® results: emergency change control never had to operate

???

That **no emergency changes occurred, and the control's operating effectiveness was therefore not tested**. "No exceptions noted" would tell readers it was tested and worked.

Management's word is only inquiry, so the service auditor corroborates it from the system's records for the whole period.

## encryption-off-images-unscanned
title: Encryption gap and scanning gap
section: telling-them-apart

Design deficiency or operating deviation?

(a) Required backup encryption off for 6 weeks

(b) Scan procedure omits container images

???

(a) **Operating deviation:** the control is suitably designed but was switched off for part of the period.

(b) **Design deficiency:** even performed perfectly, the procedure would leave the container images unscanned.

## customer-skipped-its-cuec
title: Customer that skipped its control
section: telling-them-apart

Customer skips a CUEC: design deficiency, operating deviation, or neither?

???

**Neither.** The CUEC is the **customer's** control, outside the examination. The opinion is already conditioned on user entities performing it.

## backups-in-the-same-region
title: Backups in the same region
section: suitability-of-design

Promises 4-hour recovery from loss of a cloud region; backups stay in that region.

Type of finding under A1.2?

???

**A design deficiency.** A regional outage would take the backups down with production, so even perfectly run backups could not support recovery within 4 hours.

## design-finding-in-a-type-1
title: Design finding in Type 1
section: type-1-and-type-2-engagements

SOC 2® Type 1, one criterion unmet by design: which opinion is modified?

???

The opinion on **suitability of design**. It is **qualified** if the problem is confined to that criterion.

A Type 1 report has no tests of operation, so there is no opinion on operating effectiveness.

## fraud-deviation
title: Deviation caused by fraud
section: investigating-deviations

Deviation caused by fraud: service auditor's added step

???

**Reassess the risks** that the description is misstated and that controls were not suitably designed or did not operate effectively.

## isolated-vs-systematic
title: Isolated vs. systematic deviations
section: isolated-or-systematic

Isolated vs. systematic deviation: next step

???

- **Isolated** (a one-time cause): extend the sample. Finding nothing more helps confirm it.
- **Systematic** (a cause that affects every item it touches, such as a broken interface): identify **every affected item**, since more sampling adds little.

## clustered-deviations
title: Deviations that cluster
section: isolated-or-systematic

Deviations all in one location and month: isolated or systematic?

???

**Systematic.** Deviations that cluster in one month, location, or employee point to a cause that affects every item it touches.

## relying-on-another-control
title: Relying on another control
section: other-controls-that-address-the-criterion

SOC 2®: three conditions to rely on a compensating control

???

1. It is **in the description**.
2. It was **tested and operated effectively**.
3. It addresses the risk **in time to meet the commitment**.

A quarterly access review, for example, comes too late to make up for a failure to remove access within 24 hours.

## no-harm-done
title: Deviations with no harm
section: is-the-criterion-still-met

Late access removals caused no harm: criterion met?

???

**No.** Whether harm occurred is not the test. The service auditor weighs the deviation rate against the tolerable rate, along with factors such as privileged access, how long the failure lasted, intent, and whether a commitment failed.

## deviation-outside-the-sample
title: Deviations outside the sample
section: deviations-found-outside-the-sample

Clean sample of 25, but internal audit found 3 failures: do they count?

???

**Yes.** They are known deviations. A clean sample estimates failures not yet seen; it cannot cancel one already known.

The service auditor investigates them, weighs them in its conclusion, and reports them with how they were found.

## late-only-overnight
title: Tickets late only overnight
section: isolated-or-systematic

Tickets late because no one watches overnight: isolated or systematic?

???

It is **systematic**: every overnight ticket would be late. The service auditor identifies **all overnight tickets** rather than extending the sample.

It also considers whether this is really a **design deficiency**, since the control has no overnight coverage.

## sample-size-factors
title: Factors that set the sample size
section: tolerable-deviations-and-sample-sizes

Sample size: lower tolerable rate, higher expected rate, more frequent control?

???

**Each makes the sample larger.** The tolerable rate is the highest rate at which a control can fail and still be considered effective. The service auditor sets it, and the expected rate, before testing.

## missed-quarterly-control
title: Miss in a quarterly control
section: tolerable-deviations-and-sample-sizes

Quarterly control: 2 quarters tested, one missed. Conclusion?

???

It **did not operate effectively**. A sample of 1 or 2 cannot absorb a deviation, so one miss is enough for an annual, quarterly, or monthly control.

Another tested control may still let the criterion be met.

## extended-sample-rate
title: Deviation rate after extending a sample
section: tolerable-deviations-and-sample-sizes

1 isolated deviation in 30 items; 20 more are clean.

Deviation rate?

???

**2%:** 1 deviation in all 50 items, evaluated together.

**It is still reported**, even if the service auditor concludes that the control operated effectively.

## prior-year-evidence
title: Clean results last year
section: tolerable-deviations-and-sample-sizes

SOC 2® Type 2: may last year's clean tests cut this year's testing?

???

**No.** Evidence from prior engagements does not reduce the testing of operating effectiveness, even when combined with evidence from the current period.

## test-of-one
title: Testing an automated control
section: testing-automated-controls

Automated control: when one test covers the whole period

???

When the **general IT controls** around it operated effectively all period: changes to its settings or code were authorized, tested, and approved, and only authorized people could make them.

## test-of-one-falls-short
title: When one test falls short
section: testing-automated-controls

General IT controls failed: what one test of an automated control shows

???

Only that the control worked **on the day it was tested**.

The service auditor needs **direct evidence about the rest of the period**, such as the system's record of changes to the setting.

## population-completeness
title: Completeness of the population
section: is-the-population-complete

Termination list completeness: trace from the list or from payroll?

???

**From payroll records**, an independent source, **into the list**. An item the list leaves out never had a chance of being selected, and tracing from the list could never reveal it.

## management-selected-items
title: Items management chooses
section: selecting-the-items

Why can't management pick the sample?

???

They show **only the items management chose to show**. The service auditor selects the items, from the whole population for the whole period, by a method that gives every item a chance of selection and that the service organization cannot predict.

## two-deviations-in-forty
title: Two missed days in a sample
section: tolerable-deviations-and-sample-sizes

Daily control: sample of 40 allows 1 deviation; 2 found.

Deviation rate? Effective?

???

**5%** (2 ÷ 40), and the control **did not operate effectively**.

At 90% confidence, 2 in 40 leaves open a population rate as high as 12.8%, above the tolerable 10%.

## contents-of-an-exception
title: Reporting a deviation in the results
section: writing-the-test-result

SOC 2® test with deviations: what the results must state

???

- The **extent of testing**, including the **number of items tested**
- The **number and nature** of the deviations

The cause helps users too, where the service auditor has identified it. Words such as "minor," "not significant," or "since corrected" do not belong.

## immaterial-deviation
title: Deviation that changes nothing
section: writing-the-test-result

SOC 2® criterion still met: must a deviation be disclosed?

???

**Yes.** Every deviation is reported. Materiality decides the **opinion**, not whether a deviation is disclosed, because one that does not change the opinion may still matter to a particular user.

## evaluating-internal-audit
title: Using internal audit's work
section: using-internal-audits-work

Using internal audit's work: three things to evaluate

???

1. Its **objectivity**, such as reporting to the audit committee rather than to the managers whose controls it tests
2. Its **competence**
3. Whether it applies a **systematic and disciplined approach**, including quality control

The service auditor also tests the work itself, for example by reperforming some items.

## internal-audit-in-the-report
title: Internal audit in the report
section: using-internal-audits-work

SOC 2® Type 2: where is internal audit's work described?

???

The **description of tests and results** describes internal audit's work and the service auditor's own procedures on it.

The **opinion** never mentions it. Internal auditors are not independent of the service organization, and the service auditor alone is responsible for the opinion.

## failed-review-with-backup-alerts
title: Opinion after a failed daily review
section: when-the-opinion-is-modified

Control for CC7.2 failed: when is the SOC 2® opinion still unmodified?

???

**Unmodified** if other tested controls meet CC7.2 in time, such as automated alerts on repeated failed sign-ins.

Otherwise, it is **qualified** for CC7.2. Either way, the results report the deviations.

## late-escalation-results-entry
title: Results entry for late escalations
section: writing-the-test-result

Of 25 tickets, 2 were escalated after 3 and 5 hours, not within 1. Support manager: both overnight, queue unwatched.

Results entry?

???

"Exception noted. For 2 of the 25 tickets sampled, the ticket was escalated to the security team 3 hours and 5 hours after it was submitted. Inquiry of the support manager indicated that both were submitted overnight, when the support queue is not monitored."

## failure-at-a-vendor
title: Control failure at a vendor
section: deviations-at-an-included-subservice-organization

Failed subservice control: inclusive vs. carve-out

???

- **Inclusive:** it is a **deviation within the examination**, investigated, evaluated, and reported like any other.
- **Carve-out:** it is **not a deviation** in the service organization's controls. The service auditor tests the service organization's own **monitoring** of the vendor instead.
