---
chapter: isc-change-management
---

## change-management-goals
title: Goals of change management
section: purpose-of-change-management

What five things should a sound change management process make sure is true of every change?

???

1. **Authorized:** only approved changes are made.
2. **Tested** before it reaches users.
3. **Documented:** what changed, who changed it, and when.
4. **Segregated:** the person who writes it does not approve it or move it into production.
5. **Reversible:** a failed change can be rolled back.

## one-person-change
title: Change handled by one person
section: purpose-of-change-management

The person who developed a change to the inventory module also approved it and deployed it to production. What deficiency is this, and what could go wrong?

???

A **segregation of duties** deficiency. One person could put an **unauthorized or untested change** into production, so different people should develop, approve, and deploy it.

## baseline-configuration
title: Baseline configuration
section: tools-and-documentation

What is a baseline configuration, and how is it used?

???

The **approved configuration of a system at a point in time**. Later changes are measured against it, so comparing the live settings with the baseline shows any that have drifted.

## direction-of-change-tests
title: Direction of a change test
section: tools-and-documentation

An auditor wants to find production changes that skipped the ticketing system. Where should the sample come from, and what is it traced to?

???

From the **system's own record of changes** (production change logs or version control history), traced **back to approved tickets**.

Starting from tickets and tracing to production tests only the changes someone asked for. It can never find one that bypassed ticketing.

## three-environments
title: Change environments
section: environments

Name the three separate environments a change moves through, in order, and what happens in each.

???

1. **Development:** developers write and change code.
2. **Staging (test or QA):** testers check the change in conditions that mirror production.
3. **Production:** the live system the business uses.

Someone other than the developer performs the promotion to production.

## developer-production-access
title: Developer access to production
section: environments

Developers at Kodiak Corp. can update the live billing system directly. What deficiency is this, and how is it fixed?

???

A **segregation of duties** deficiency. Remove the developers' access to production and have a separate person or team promote approved changes.

## production-data-in-testing
title: Production data in test environments
section: environments

What must be done before production data is copied into a development or test environment?

???

It must be **masked or anonymized**. Otherwise it should not be copied there.

## four-levels-of-testing
title: Levels of testing
section: types-of-testing

What does each level of testing confirm: unit, integration, system, and acceptance?

???

- **Unit:** each component works on its own.
- **Integration:** the components work correctly together.
- **System:** the complete system meets its specifications.
- **Acceptance:** the system meets users' needs. It is usually the last step before deployment.

## regression-testing
title: Regression testing
section: types-of-testing

What is regression testing, and what does it confirm?

???

**Rerunning earlier tests after a change**, to confirm that the change did not break something that used to work.

## uat-sign-off
title: User acceptance sign-off
section: acceptance-criteria-and-user-sign-off

Who should perform and sign off on user acceptance testing (UAT), and why not IT?

???

The **users or the business owner** of the system. Only the people who asked for the change can say whether it does what the business needs. An IT employee who signs off is grading IT's own work.

Developers run unit tests, and a QA or test team runs integration and system testing.

## acceptance-criteria-timing
title: Timing of acceptance criteria
section: acceptance-criteria-and-user-sign-off

When should the acceptance criteria for a change be set, and why then?

???

**When the change is requested, before anyone builds it**, in agreement with the business owner. Criteria written afterward tend to describe whatever was built.

## direct-vs-parallel-conversion
title: Risk of system conversion approaches
section: system-conversion-approaches

Which system conversion approach carries the highest risk, which the lowest, and why?

???

- **Highest: direct (cutover).** The old system is turned off at once, so there is nothing to fall back on. It costs the least.
- **Lowest: parallel.** Both systems run side by side and their results are compared. It costs the most, because work is duplicated.

## pilot-vs-phased-conversion
title: Telling conversion approaches apart
section: system-conversion-approaches

Polar Inc. can switch its Denver office to the whole new system first, or switch every office to the new payables module first. Which approach is each?

???

- Denver first: **pilot**. One group or location gets the new system, then everyone.
- Payables module first: **phased**. The system is introduced in stages, such as one module at a time.

Both carry moderate risk and moderate cost.

## conversion-control-totals
title: Control totals in a data conversion
section: data-conversion-controls

After a data conversion, totals from the old and new systems are compared. What does each result point to?

- The record count differs.
- Only the dollar total differs.
- Only a hash total of vendor numbers differs.

???

- Record count: records were **dropped or duplicated**.
- Dollar total: **amounts were altered**.
- Hash total: **identifying fields were changed**, so some records carry the wrong vendor number.

## post-implementation-review
title: Post-implementation review
section: data-conversion-controls

When is a post-implementation review held, and what does it ask?

???

**A few months after go-live.** It asks whether the new system meets the objectives in its business case, whether its controls work as designed, and what the project can teach the next one.

## converting-a-payroll-system
title: Replacing a payroll system
section: system-conversion-approaches

A payroll error would affect every employee, so Bear Co. wants the lowest-risk way to replace its payroll system. Which conversion approach fits, and what two protections does it give?

???

**Parallel conversion.** Running both systems side by side:

1. Lets Bear **compare results** before retiring the old system.
2. Keeps a **fallback** if the new one fails.

## patch-steps
title: Patch management steps
section: patch-management

A vendor releases a routine patch for Panda Industries' accounting system. After IT learns of it, what three steps normally come before it is deployed to production?

???

1. **Prioritize** it by the severity of the vulnerability and the importance of the affected systems.
2. **Test** it in a non-production environment.
3. **Schedule** it for a window that limits disruption.

After deployment, IT validates and monitors the patch, then documents it.

## patch-exception
title: When a patch cannot be applied
section: when-a-patch-cannot-be-applied

A critical patch would break an application the business depends on, so it cannot be applied. What is the accepted response?

???

A documented **exception**, approved by the system's business owner or another manager with authority to accept the risk, plus **compensating controls** that reduce the exposure, such as isolating the system on its own network segment.

## patch-exception-expiry
title: Keeping a patch exception temporary
section: when-a-patch-cannot-be-applied

A manager approves an exception that lets a system run without a critical patch. What two things should it carry so that it does not become permanent?

???

1. An **expiration date**, when the exception is reviewed again.
2. A **plan** to patch, upgrade, or replace the system.

## emergency-change-requirements
title: Emergency change follow-up
section: emergency-changes

An emergency change goes into production before the usual approval and testing. What must happen afterward?

???

Within a set period, such as the next business day, it must be **documented, tested, and formally approved**, with a review of whether it was a genuine emergency.

A high share of changes labeled "emergency" is a warning sign that the process is being used to skip normal review.

## emergency-access
title: Access for emergency changes
section: emergency-changes

How should a developer get the access needed to fix a production failure in an emergency?

???

Through a **temporary, logged emergency account** (a firefighter or break-glass account), not standing access to production. The auditor compares the account's activity log with the change tickets.

## standard-normal-emergency
title: Three categories of change
section: standard-changes

Under the three-category approach that follows ITIL, how is each kind of change approved: standard, normal, and emergency?

???

- **Standard:** each type once, in advance.
- **Normal:** each change, through the full process.
- **Emergency:** quickly, by someone the policy names, with formal approval after the fact.

## what-makes-a-change-standard
title: Traits of a standard change
section: standard-changes

What makes a change "standard", such as a routine anti-malware signature update, and what record does each one still need?

???

It is **low-risk**, made **often**, follows a **documented procedure**, and has a known outcome. Each one must still be **logged in a ticket**, though it needs no approval of its own.

## change-advisory-board
title: Change advisory board
section: standard-changes

Which changes often go to a change advisory board (CAB), and what does the board weigh?

???

**Higher-risk normal changes.** The board, drawn from IT and the business areas affected, weighs the change's risk, timing, and effect on other systems before it is authorized.

## standard-change-exception
title: Standard change with no approval
section: standard-changes

An auditor samples a change logged as "standard" and finds no individual approval for it. When is that not an exception?

???

When its type is in the **approved catalog** of standard changes and its **documented procedure was followed**.

It is an exception if the change did not qualify, such as a change to a payment approval threshold logged as standard to avoid review.

## configuration-parameter-controls
title: Controls over configuration settings
section: configuration-parameters

What four controls make a sound design over an ERP system's configuration parameters, such as the match tolerance or an approval threshold?

???

1. Document the approved settings in a **baseline configuration**.
2. **Restrict** who can change them.
3. Route every change through **change management**.
4. Periodically **compare** the live settings with the baseline.

Changing one setting can switch a control off for every transaction.

## vendor-default-settings
title: Vendor default settings
section: selecting-parameters-for-acquired-software

Why is it risky to go live on a purchased system's default settings?

???

Defaults are chosen for easy installation and to suit many customers, so they may **leave controls off**, such as duplicate invoice checks, audit logging, and second approvals.

## deciding-control-settings
title: Deciding settings for purchased software
section: selecting-parameters-for-acquired-software

When a company installs purchased software, who should decide each setting that affects controls, and what should happen to those choices before go-live?

???

The **business process owner** for each area, such as the payables manager for match tolerances. The choices are approved, recorded in the baseline configuration, and tested.

## settings-after-an-upgrade
title: Settings after a vendor upgrade
section: selecting-parameters-for-acquired-software

Why should a company compare a system's settings with its baseline after a vendor upgrade?

???

An upgrade can **add new settings** with default values or **reset existing ones**.

## cicd-authorization
title: Authorization under continuous deployment
section: continuous-integration-and-continuous-deployment-cicd

Code that passes automated tests goes to production with no manual release step. At what point is a change authorized?

???

**Usually when the code is merged.** The repository should block a merge until someone other than the author has reviewed and approved the change.

If developers can merge their own code unreviewed, no independent person authorizes any change, however good the automated tests are.

## walkthrough-limits
title: Limits of a walkthrough
section: walking-through-the-change-management-process

An auditor follows one change through the whole process and finds no differences from policy. What does that show, and what two things does it not show?

???

It shows the controls are **implemented as documented**. It does not show that:

1. They **operated throughout the period**. That takes a sample drawn from across the period.
2. **No change bypassed the process.** That takes a population from the production system's own change log.

## small-it-compensating-control
title: Change control with one IT employee
section: compensating-controls-in-small-it-departments

Koala Co.'s only IT employee writes and installs every change. Each month that employee types up a list of changes for the controller to review. Why does this not compensate for the lack of segregation?

???

The list shows **only the changes that person chose to include**. The report must come from the system's own log, which IT cannot alter without that being recorded.

Someone outside IT should then match every logged change to an approved request and document the review.

## unit-tests-only-pipeline
title: Error that reached month-end close
section: continuous-integration-and-continuous-deployment-cicd

A CI/CD pipeline runs only unit tests. A developer's change, seen by no one else, passes them and goes live with a calculation error. What two control weaknesses does this show?

???

1. **Inadequate testing.** Unit tests check components in isolation. Integration, system, or acceptance testing is designed to catch such an error.
2. **No independent authorization** before the change reached production.
