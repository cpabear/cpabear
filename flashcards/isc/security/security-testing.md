---
chapter: isc-security-testing
---

## awareness-program-procedures
title: Evaluating an awareness program
section: procedures-to-understand-and-evaluate-the-program

What five procedures can a CPA use to understand and evaluate an entity's security awareness training program?

???

1. **Inspect training materials** against policy and current threats.
2. **Inspect completion records**, including contractors'.
3. **Analyze phishing simulation results** and their trend.
4. **Interview personnel** about what they know.
5. **Observe behavior**, such as locked screens and clean desks.

## phishing-simulation-trends
title: Reading phishing simulation results
section: procedures-to-understand-and-evaluate-the-program

In an entity's phishing simulations, what trends in the click rate and the reporting rate suggest that security awareness training is working?

???

**A falling click rate and a rising reporting rate.**

A flat click rate, even with high course completion, suggests the training is not changing behavior.

## awareness-design-vs-operation
title: Flaws in an awareness program
section: common-deficiencies

In a SOC 2® examination, (a) 12% of employees missed the year's required security training, and (b) the program has no way to test whether employees can spot phishing. How is each finding classified?

???

(a) **An operating deviation:** the entity did not follow its own training requirement.

(b) **A weakness in design:** the program lacks something it needs, so perfect attendance would not fix it.

## training-completion-rate
title: Training completion rate
section: testing-completion-against-the-hr-roster

A training system shows 380 of 400 enrolled people completed the course. All are current employees. HR lists 420 employees, and the policy also covers 55 contractors. What is the completion rate?

???

**80%.** The denominator is everyone **required** to be trained, not everyone enrolled: 380 ÷ (420 + 55) = 380 ÷ 475.

The system's 95% leaves out the 75 people who were never enrolled.

## training-population-source
title: Population for a training test
section: testing-completion-against-the-hr-roster

Why should a CPA compare the training system's enrollment with HR's roster and the contractor list before relying on its completion report?

???

The report covers **only the people enrolled**. A new hire or contractor who was never enrolled is not shown as late. That person is missing from the report altogether.

An independent list of everyone the policy covers makes the population complete.

## finding-five-elements
title: Elements of a finding
section: security-assessment-reports

What five elements should each finding in a security assessment report contain, and what question does each answer?

???

1. **Condition:** what did we find?
2. **Criteria:** what should have happened?
3. **Cause:** why did it happen?
4. **Effect:** what is the risk?
5. **Recommendation:** what should be done?

## finding-element-matching
title: Labeling parts of a finding
section: security-assessment-reports

Label each statement as a finding's condition, criteria, cause, or effect: (a) "Policy requires weekly backups to be tested," (b) "The task had no assigned owner," (c) "No test was run for five weeks."

???

(a) **Criteria:** what should have happened.

(b) **Cause:** why it did not.

(c) **Condition:** what was found.

The missing element is the effect, such as the risk that data could not be restored when needed.

## recommendation-fixes-cause
title: What a recommendation should fix
section: writing-recommendations

Testing finds three former employees with active accounts, because HR never tells IT about departures. Which recommendation is better: disable the three accounts, or have HR's system notify IT of each departure automatically?

???

**The automatic notice.** A recommendation should fix the **cause**, not just the condition. Disabling the three accounts clears the condition, but the same finding will turn up at the next test.

Where possible, replace a step that depends on memory with one the system enforces.

## risk-rating-likelihood-impact
title: Rating a finding
section: rating-findings-by-likelihood-and-impact

Polar Co. multiplies likelihood by impact (each 1 to 5): 5-9 is medium, 10-16 high, and 20-25 critical. A weakness scores 4 and 4. Monitoring then cuts the likelihood to 2. What are the two ratings?

???

**High, then medium:** 4 × 4 = 16, and 2 × 4 = 8.

A compensating control such as monitoring lowers **likelihood**. **Impact** depends on the data, systems, and processes at stake.

## closing-a-finding
title: Closing a finding
section: following-up-on-findings

Management marks the ticket for a security finding closed and says the problem is fixed. Is that enough to close the finding?

???

**No.** A finding stays open until there is **evidence that the fix works**, usually from a retest, such as rescanning a system or testing instances of the control.

Management's statement is where follow-up starts, not where it ends.

## retest-after-fix
title: Choosing items for a retest
section: following-up-on-findings

Six late access removals led to a new HR-to-IT workflow. To retest, should the auditor look at those six accounts or at departures after the workflow went live?

???

**Departures after the workflow went live.** The original six show only that those accounts were corrected, not that the cause was fixed.

A control that operates quarterly cannot be retested until at least one quarter has passed under the new process.

## walkthrough-steps
title: Steps in a walkthrough
section: walkthroughs-of-it-security-procedures

What are the six steps of a walkthrough of an IT security procedure?

???

1. **Select** the procedure.
2. **Read** the documentation.
3. **Observe or trace** it being performed.
4. **Ask questions** of the people who perform it.
5. **Compare** practice with the documented requirement.
6. **Document** any differences.

The core of it is comparing what people do with what policy requires.

## practice-differs-from-policy
title: When practice differs from policy
section: walkthroughs-of-it-security-procedures

A walkthrough finds that practice differs from the documented policy. What three explanations should the CPA consider before recommending a fix?

???

1. People are **not following** the procedure.
2. The **policy is out of date**.
3. **Training is inadequate**.

Each leads to a different recommendation, so ask why the difference exists.

## risk-management-walkthrough
title: Walking through risk management
section: walking-through-it-risk-management

What is the best starting point for a walkthrough of an entity's IT risk management process, and what does the CPA trace?

???

**A recent significant change**, such as a new system or an acquisition. Trace whether it was assessed, rated, given an owner and a response, approved at the right level, and recorded in the risk register.

An annual assessment done on time can still miss a system that went live since then.

## trace-departures-forward
title: Testing removal of access
section: choosing-where-to-start-a-trace

To test whether everyone who left lost their access, should a CPA select from HR's list of departures or from IT's tickets for removed access?

???

**HR's list of departures.** Follow each departure forward to the person's account in the system.

IT's tickets show only removals that happened. A departure that never reached IT has no ticket, so it could never be selected.

## trace-accounts-backward
title: Finding access that should not exist
section: choosing-where-to-start-a-trace

A CPA wants to find accounts that were set up outside the normal process. Where should the trace start, and what is each item matched to?

???

**The system's list of active accounts.** Match each account back to a current employee or contractor with an approved request.

Starting from HR's records would miss test accounts, vendor accounts, and contractors HR never knew about.

## penetration-test-types
title: Penetration test types
section: using-vulnerability-scans-and-penetration-tests

Penetration testers receive a standard user account and a network diagram, but no source code. What type of test is this, and what are the other two types?

???

**Gray-box:** some information, as an insider with limited access or an attacker with a foothold would have.

- **Black-box:** nothing beyond what is public, like an outside attacker.
- **White-box:** full information, including system designs and source code.

## scans-and-pen-tests-criteria
title: Criteria for scans and penetration tests
section: using-vulnerability-scans-and-penetration-tests

In the Trust Services Criteria, vulnerability scans and penetration tests appear in the points of focus of two different criteria, CC7.1 (system operations) and CC4.1 (monitoring activities). Which goes with which?

???

**Vulnerability scans: CC7.1.** The entity scans periodically and after significant changes, and fixes what it finds on a timely basis.

**Penetration tests: CC4.1.** They are one kind of separate evaluation.

## reviewing-test-reports
title: Using the entity's scans and tests
section: using-vulnerability-scans-and-penetration-tests

A CPA usually inspects an entity's vulnerability scan and penetration test reports rather than running the tests. What four questions should the CPA ask?

???

1. Did the tests **cover** the systems in scope?
2. Were they done as **often** as policy requires?
3. Were the testers **qualified** and, for penetration tests, **independent** of those who run the systems?
4. Were findings **fixed or formally accepted** within the policy's deadlines?

## remediation-deadline-test
title: Testing remediation deadlines
section: testing-remediation-deadlines

Policy: fix high findings within 30 days. Which are deviations: (a) clean rescan on day 21, (b) ticket closed on day 25 but still in the day 40 scan, (c) open at period-end on day 12, (d) risk accepted on day 45?

???

**(b) and (d).**

- (b) The evidence of a fix is a **clean rescan**, not a closed ticket, so the clock kept running.
- (d) Acceptance **after** the deadline does not cure a late finding.

For (c), the deadline had not arrived by period-end.

## credentials-vs-access-rights
title: Credentials vs. access rights
section: matching-findings-to-the-cc6-criteria

Under the Trust Services Criteria, does each finding fall under CC6.2 or CC6.3: (a) a consultant's login still works after the engagement ended, (b) a clerk's role can both create and pay vendors?

???

(a) **CC6.2:** whether a user should have **credentials at all**, from registration and approval to removal.

(b) **CC6.3:** **what each user's access allows**, based on roles, least privilege, and segregation of duties.

## architecture-boundary-transmission
title: CC6.1, CC6.6, and CC6.7
section: matching-findings-to-the-cc6-criteria

Match each finding to CC6.1, CC6.6, or CC6.7 of the Trust Services Criteria: (a) client files emailed unencrypted, (b) an administration port open to the whole internet, (c) a system where staff share one login.

???

(a) **CC6.7:** information on its way out (transmission, movement, and removal).

(b) **CC6.6:** the boundary with the outside world.

(c) **CC6.1:** the logical access architecture inside the system.

## facilities-disposal-malware
title: CC6.4, CC6.5, and CC6.8
section: matching-findings-to-the-cc6-criteria

Match each finding to CC6.4, CC6.5, or CC6.8 of the Trust Services Criteria: (a) old servers sold without wiping their drives, (b) a data center door left propped open, (c) users can install any program.

???

(a) **CC6.5:** protections over physical assets end only after the data on them can no longer be read or recovered.

(b) **CC6.4:** physical access to facilities and protected information assets.

(c) **CC6.8:** unauthorized or malicious software.
