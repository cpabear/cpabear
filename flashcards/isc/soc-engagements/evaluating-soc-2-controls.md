---
chapter: isc-evaluating-soc-2-controls
---

## suitably-designed
title: Suitability of design
section: suitability-of-design

In a SOC 2® engagement, when is a control suitably designed, and what does that test assume about CUECs and CSOCs?

???

When, **operating as described**, it would provide **reasonable assurance** that the service commitments and system requirements are achieved based on the applicable Trust Services Criteria.

The test assumes that the CUECs and CSOCs in the description are performed.

## missing-evidence
title: No record of performance
section: operating-effectiveness

A manager says a weekly log review was always done, but one of the sampled weeks has no record of it. How does the service auditor treat that week?

???

**As a deviation.** A control with no evidence that it was performed counts as one, and inquiry alone cannot clear it.

## type-1-findings
title: Findings in a Type 1 report
section: type-1-and-type-2-engagements

Which kind of finding cannot arise in a SOC 2® Type 1 engagement: a design deficiency or an operating deviation?

???

**An operating deviation.** A Type 1 report has no tests of operation. It covers design and implementation as of a date, so a design deficiency goes straight to the opinion on design.

## design-deficiency-opinions
title: Opinions a design deficiency affects
section: type-1-and-type-2-engagements

In a SOC 2® Type 2 report, a criterion is not met because of a design deficiency. Which opinions on the controls are modified?

???

**Both design and operating effectiveness.** A control that could not meet the criterion even when performed perfectly cannot have operated effectively to meet it.

## design-vs-operation-question
title: Design deficiency vs. operating deviation
section: telling-them-apart

What one question tells a design deficiency from an operating deviation?

???

**"If this control worked perfectly every time, would it meet the criterion?"**

- **No:** design deficiency.
- **Yes, but it did not always work:** operating deviation.
- **It did what it was designed to do every time:** neither.

## too-slow-control
title: Classifying a monthly scan
section: telling-them-apart

Kodiak commits to fixing critical vulnerabilities within 7 days of their release. Its only control for finding them is a monthly scan, run on schedule every month. Design deficiency, operating deviation, or neither?

???

**Design deficiency.** The scan is too infrequent for the commitment, so even perfect performance would not meet it. It ran every time, so there is no deviation.

## shared-cause-deviations
title: Contractors who kept access
section: telling-them-apart

Three sampled contractors kept access after leaving because contractor departures are never entered in the HR system, which triggers removal. Design deficiency or operating deviation?

???

**Design deficiency.** The cause is built into the process: the control would miss every contractor even if it worked perfectly. This is why each deviation is investigated before it is classified.

## control-never-operated
title: Control that never had to operate
section: when-the-control-never-had-to-operate

No emergency changes occurred during the period, so the emergency approval control never operated. What do the SOC 2® test results say?

???

That **no emergency changes occurred, and the control's operating effectiveness was therefore not tested**. "No exceptions noted" would tell readers it was tested and worked.

Management's word is only inquiry, so the service auditor corroborates it from the system's records for the whole period.

## encryption-off-images-unscanned
title: Encryption gap and scanning gap
section: telling-them-apart

Design deficiency or operating deviation: (a) required backup encryption was turned off for 6 weeks during a tool upgrade, (b) the vulnerability scanning procedure leaves out the container images the platform runs on?

???

(a) **Operating deviation:** the control is suitably designed but was switched off for part of the period.

(b) **Design deficiency:** even performed perfectly, the procedure would leave the container images unscanned.

## customer-skipped-its-cuec
title: Customer that skipped its control
section: telling-them-apart

A customer never removed its departed bookkeeper's access to Polar Inc.'s platform, a step Polar's SOC 2® description lists as a CUEC. Is this a design deficiency or an operating deviation for Polar?

???

**Neither.** The CUEC is the **customer's** control, outside the examination. The opinion is already conditioned on user entities performing it.

## backups-in-the-same-region
title: Backups in the same region
section: suitability-of-design

Panda Industries commits to recovering from the loss of a cloud region within 4 hours, but copies its backups only within the same region as production. What is the finding under A1.2, and why?

???

**A design deficiency.** A regional outage would take the backups down with production, so even perfectly run backups could not support recovery within 4 hours.

## design-finding-in-a-type-1
title: Design finding in Type 1
section: type-1-and-type-2-engagements

In a SOC 2® Type 1 examination, a design deficiency leaves one criterion unmet. Which opinion on the controls is modified, and how?

???

The opinion on **suitability of design**. It is **qualified** if the problem is confined to that criterion.

A Type 1 report has no tests of operation, so there is no opinion on operating effectiveness.

## fraud-deviation
title: Deviation caused by fraud
section: investigating-deviations

A deviation turns out to have been caused by fraud by service organization personnel. What must the service auditor do beyond investigating it?

???

**Reassess the risks** that the description is misstated and that controls were not suitably designed or did not operate effectively.

## isolated-vs-systematic
title: Isolated vs. systematic deviations
section: isolated-or-systematic

How does the service auditor's next step differ for an isolated deviation and a systematic one?

???

- **Isolated** (a one-time cause): extend the sample. Finding nothing more helps confirm it.
- **Systematic** (a cause that affects every item it touches, such as a broken interface): identify **every affected item**, since more sampling adds little.

## clustered-deviations
title: Deviations that cluster
section: isolated-or-systematic

All the deviations in a service auditor's sample come from one location in one month. Does that point to an isolated or a systematic cause?

???

**Systematic.** Deviations that cluster in one month, location, or employee point to a cause that affects every item it touches.

## relying-on-another-control
title: Relying on another control
section: other-controls-that-address-the-criterion

A control had deviations. What three conditions must a redundant or compensating control meet before it can help show the criterion was met?

???

1. It is **in the description**.
2. It was **tested and operated effectively**.
3. It addresses the risk **in time to meet the commitment**.

A quarterly access review, for example, comes too late to make up for a failure to remove access within 24 hours.

## no-harm-done
title: Deviations with no harm
section: is-the-criterion-still-met

Five former employees kept access for two weeks past the deadline, but logs show that none of them used it. Does the lack of harm mean the criterion was met?

???

**No.** Whether harm occurred is not the test. The service auditor weighs the deviation rate against the tolerable rate, along with factors such as privileged access, how long the failure lasted, intent, and whether a commitment failed.

## deviation-outside-the-sample
title: Deviations outside the sample
section: deviations-found-outside-the-sample

The service auditor's sample of 25 is clean, but an internal audit report shows that the same control failed 3 times during the period. Do the 3 failures count?

???

**Yes.** They are known deviations. A clean sample estimates failures not yet seen; it cannot cancel one already known.

The service auditor investigates them, weighs them in its conclusion, and reports them with how they were found.

## late-only-overnight
title: Tickets late only overnight
section: isolated-or-systematic

Security tickets must be escalated within 1 hour, but no one watches the queue overnight, and two sampled tickets were late. What does the cause suggest, and what does the service auditor do?

???

It is **systematic**: every overnight ticket would be late. The service auditor identifies **all overnight tickets** rather than extending the sample.

It also considers whether this is really a **design deficiency**, since the control has no overnight coverage.

## sample-size-factors
title: Factors that set the sample size
section: tolerable-deviations-and-sample-sizes

In a test of controls, how does each of these change the sample size: a lower tolerable rate of deviation, a higher expected rate, and a control that operates more often?

???

**Each makes the sample larger.** The tolerable rate is the highest rate at which a control can fail and still be considered effective. The service auditor sets it, and the expected rate, before testing.

## missed-quarterly-control
title: Miss in a quarterly control
section: tolerable-deviations-and-sample-sizes

A control operates quarterly. The service auditor tests 2 quarters and finds that one was missed. What does it conclude about the control?

???

It **did not operate effectively**. A sample of 1 or 2 cannot absorb a deviation, so one miss is enough for an annual, quarterly, or monthly control.

Another tested control may still let the criterion be met.

## extended-sample-rate
title: Deviation rate after extending a sample
section: tolerable-deviations-and-sample-sizes

A sample of 30 finds 1 deviation with an isolated cause. The service auditor tests 20 more items and finds none. What deviation rate does it evaluate, and is the deviation still reported?

???

**2%:** 1 deviation in all 50 items, evaluated together.

**It is still reported**, even if the service auditor concludes that the control operated effectively.

## prior-year-evidence
title: Clean results last year
section: tolerable-deviations-and-sample-sizes

Last year's SOC 2® Type 2 tests of a control found no deviations. May the service auditor test fewer items this year?

???

**No.** Evidence from prior engagements does not reduce the testing of operating effectiveness, even when combined with evidence from the current period.

## test-of-one
title: Testing an automated control
section: testing-automated-controls

When can a single test of each condition support a conclusion on an automated control for the whole period?

???

When the **general IT controls** around it operated effectively all period: changes to its settings or code were authorized, tested, and approved, and only authorized people could make them.

## test-of-one-falls-short
title: When one test falls short
section: testing-automated-controls

The general IT controls around an automated control did not operate effectively during the period. What does one successful test of the automated control show, and what more is needed?

???

Only that the control worked **on the day it was tested**.

The service auditor needs **direct evidence about the rest of the period**, such as the system's record of changes to the setting.

## population-completeness
title: Completeness of the population
section: is-the-population-complete

To test whether a list of terminated employees is complete before sampling from it, does the service auditor trace from the list to payroll records, or from payroll records to the list?

???

**From payroll records**, an independent source, **into the list**. An item the list leaves out never had a chance of being selected, and tracing from the list could never reveal it.

## management-selected-items
title: Items management chooses
section: selecting-the-items

Management offers 25 well-documented change tickets for the service auditor to test. Why can they not serve as the sample?

???

They show **only the items management chose to show**. The service auditor selects the items, from the whole population for the whole period, by a method that gives every item a chance of selection and that the service organization cannot predict.

## two-deviations-in-forty
title: Two missed days in a sample
section: tolerable-deviations-and-sample-sizes

A firm's method supports a daily control only if a sample of 40 has at most 1 deviation. The service auditor finds 2. What is the sample deviation rate, and did the control operate effectively?

???

**5%** (2 ÷ 40), and the control **did not operate effectively**.

At 90% confidence, 2 in 40 leaves open a population rate as high as 12.8%, above the tolerable 10%.

## contents-of-an-exception
title: Reporting a deviation in the results
section: writing-the-test-result

When a test finds deviations, what must the results in a SOC 2® Type 2 report state?

???

- The **extent of testing**, including the **number of items tested**
- The **number and nature** of the deviations

The cause helps users too, where the service auditor has identified it. Words such as "minor," "not significant," or "since corrected" do not belong.

## immaterial-deviation
title: Deviation that changes nothing
section: writing-the-test-result

A test finds one deviation, and the service auditor concludes that the criterion was still met. Must the SOC 2® report disclose the deviation?

???

**Yes.** Every deviation is reported. Materiality decides the **opinion**, not whether a deviation is disclosed, because one that does not change the opinion may still matter to a particular user.

## evaluating-internal-audit
title: Using internal audit's work
section: using-internal-audits-work

What three things about an internal audit function does the service auditor evaluate before using its work as evidence?

???

1. Its **objectivity**, such as reporting to the audit committee rather than to the managers whose controls it tests
2. Its **competence**
3. Whether it applies a **systematic and disciplined approach**, including quality control

The service auditor also tests the work itself, for example by reperforming some items.

## internal-audit-in-the-report
title: Internal audit in the report
section: using-internal-audits-work

The service auditor used internal audit's work in a SOC 2® Type 2 engagement. Which part of the report describes that, and which part never mentions it?

???

The **description of tests and results** describes internal audit's work and the service auditor's own procedures on it.

The **opinion** never mentions it. Internal auditors are not independent of the service organization, and the service auditor alone is responsible for the opinion.

## failed-review-with-backup-alerts
title: Opinion after a failed daily review
section: when-the-opinion-is-modified

A daily review of failed sign-ins (CC7.2) did not operate effectively. When can the SOC 2® opinion still be unmodified, and what is it otherwise?

???

**Unmodified** if other tested controls meet CC7.2 in time, such as automated alerts on repeated failed sign-ins.

Otherwise, it is **qualified** for CC7.2. Either way, the results report the deviations.

## late-escalation-results-entry
title: Results entry for late escalations
section: writing-the-test-result

Security tickets must be escalated within 1 hour. Of 25 sampled, 2 took 3 and 5 hours. The support manager says both came overnight, when no one watches the queue. Write the results entry.

???

"Exception noted. For 2 of the 25 tickets sampled, the ticket was escalated to the security team 3 hours and 5 hours after it was submitted. Inquiry of the support manager indicated that both were submitted overnight, when the support queue is not monitored."

## failure-at-a-vendor
title: Control failure at a vendor
section: deviations-at-an-included-subservice-organization

A subservice organization skips one of its controls. How does the service auditor treat the failure under the inclusive method, and how under the carve-out method?

???

- **Inclusive:** it is a **deviation within the examination**, investigated, evaluated, and reported like any other.
- **Carve-out:** it is **not a deviation** in the service organization's controls. The service auditor tests the service organization's own **monitoring** of the vendor instead.
