---
chapter: aud-soc-reports
---

## four-parties
title: Naming the four parties
section: why-soc-reports-matter

SOC roles: Koala, processor PayBear, auditor Honeycomb, PayBear's CPA Fir & Birch

???

- Koala Co.: the **user entity**
- Honeycomb & Hollow: the **user auditor**
- PayBear Inc.: the **service organization**
- Fir & Birch CPAs: the **service auditor**

## degree-of-interaction
title: Interaction with an investment manager
section: degree-of-interaction

Panda's discretionary investment manager: degree of interaction

???

**Low.** The manager initiates and records the transactions itself, so Panda may have no practical way to check the work. The controls that matter sit mostly **at the service organization**.

## high-degree-of-interaction
title: Interaction with a payroll processor
section: degree-of-interaction

Panda approves payroll changes, checks registers: degree of interaction

???

**High.** Panda authorizes the transactions and can check what comes back, so it can apply **effective controls of its own** over the processing.

## bank-clearing-checks
title: Bank that clears a company's checks
section: degree-of-interaction

Bank only clears a company's checks: service organization?

???

**No.** Services limited to processing transactions the entity **specifically authorizes** in its own account at a financial institution are outside the service organization requirements.

The auditor uses its usual procedures, such as bank confirmations and a review of the reconciliations.

## soc-1-subject
title: SOC 1 report
section: types-of-soc-reports

SOC 1 report: what it covers

???

Controls at the service organization relevant to **user entities' internal control over financial reporting**.

Its use is restricted to management of the service organization, user entities, and user auditors.

## soc-2-categories
title: SOC 2 categories
section: types-of-soc-reports

SOC 2: five categories

???

**Security** is in every SOC 2 report. The other four are included when relevant to the service:

- Availability
- Processing integrity
- Confidentiality
- Privacy

They are evaluated against the AICPA's Trust Services Criteria.

## soc-2-vs-soc-3
title: SOC 2 vs. SOC 3
section: types-of-soc-reports

SOC 2 vs. SOC 3: users and detail

???

- **SOC 2:** restricted to specified parties with sufficient knowledge of the system, and includes the detailed description of tests and results.
- **SOC 3:** for general use, such as posting on a website, and short, without that detail.

## soc-2-as-substitute
title: SOC 2 report in a financial statement audit
section: types-of-soc-reports

SOC 2 report in place of a SOC 1: acceptable?

???

**No.** A SOC 2 report may hold useful information about IT controls, but it is not designed to address financial reporting assertions.

## type-1-vs-type-2
title: Type 1 vs. Type 2
section: type-1-and-type-2-reports

SOC report: Type 1 vs. Type 2

???

- **Type 1:** whether the system description is fairly presented and the controls are **suitably designed**, **as of a specified date**.
- **Type 2:** the same, plus whether the controls **operated effectively throughout a specified period**, with the tests and their results described.

## type-1-reliance
title: Reliance on a Type 1 report
section: type-1-and-type-2-reports

SOC 1 Type 1: enough for control risk below the maximum?

???

**No.** It helps the auditor understand the controls but gives no evidence that they operated.

The auditor needs a **Type 2** report covering an appropriate period, or must perform other tests of those controls.

## evaluating-service-auditor
title: Evaluating the service auditor
section: using-a-soc-1-report

Using a SOC 1 report: three checks on the service auditor

???

1. The service auditor's **professional competence**
2. Its **independence from the service organization**
3. The **adequacy of the standards** under which the report was issued

## modified-control-objective
title: Modified opinion on a control objective
section: using-a-soc-1-report

SOC opinion modified on a relevant objective: user auditor's response

???

It **cannot rely on that control as planned**, so it does **more work at the client**: testing the client's own controls over the outsourced data, or performing more substantive procedures.

## no-report-available
title: No SOC report available
section: using-a-soc-1-report

No suitable SOC report: three other ways to get evidence

???

1. Perform procedures **at the service organization**.
2. Have **another auditor** perform them.
3. Perform more **substantive procedures** on the records the user entity keeps.

## gap-period
title: Measuring the gap period
section: gap-periods-and-bridge-letters

SOC 1 Type 2 ends October 31, Year 2; client's year ends December 31: gap period?

???

**November and December, Year 2**, the two months after the report period ends.

A longer gap, or heavier reliance on the controls, calls for more evidence.

## bridge-letter
title: Bridge letter
section: gap-periods-and-bridge-letters

Bridge letter

???

**The service organization's management**, not the service auditor. It states whether the system or its controls have changed significantly since the report period ended.

It carries **no opinion**, and no one has examined it. The user auditor treats it as **inquiry evidence** and decides what else is needed.

## deviations-unmodified-opinion
title: Deviations with an unmodified opinion
section: deviations-in-an-unmodified-report

SOC Type 2 unmodified despite deviations: why?

???

The opinion is on whether the **control objectives** were achieved. A few deviations may not prevent that, for example because they were isolated or other controls supporting the same objective worked.

The deviations still appear in the description of tests and results.

## user-auditor-and-deviations
title: User auditor's reading of deviations
section: deviations-in-an-unmodified-report

Clean Type 2, deviations in a relied-on control: enough for the user auditor?

???

**No.** Its question is narrower: whether that specific control worked well enough to support its own risk assessment.

It considers the **nature and cause** of the deviations and may reduce its reliance and obtain more evidence at the user entity.

## cuec-definition
title: Complementary user entity controls
section: complementary-user-entity-controls

Complementary user entity controls

???

Controls that the service organization **assumes each customer performs**, such as reconciling its records to the provider's statements. They are listed in the **system description** in the SOC report.

The user auditor tests them if it plans to rely on them.

## cuec-not-performed
title: Customer skips its own controls
section: complementary-user-entity-controls

User entity skips complementary controls: effect on its audit

???

The report's **control objectives may not be achieved for that user entity**, whatever the provider does.

The auditor cannot rely on those controls without more testing.

## inclusive-vs-carve-out
title: Inclusive vs. carve-out method
section: subservice-organizations

Inclusive vs. carve-out method

???

- **Inclusive:** its relevant controls are **in** the description and the service auditor's testing.
- **Carve-out:** its services are described, but its controls are **excluded** from the description and testing.

## carve-out-response
title: User auditor's response to a carve-out
section: subservice-organizations

SOC 1 carves out a key data center: what does user auditor need?

???

Evidence about those controls **from another source**, such as the data center's own SOC 1 report.

The description also identifies **complementary subservice organization controls**: those the processor assumes the data center performs.

## who-prepares-description
title: Responsibility for the system description
section: who-is-responsible-for-what

SOC 1: who prepares the system description?

???

- **Service organization management** prepares the description, identifies the control objectives, and provides a written assertion.
- **The service auditor** examines the description and controls and gives the opinion.

## no-evidence-opinion
title: No evidence about a significant service
section: effect-on-the-auditors-report

Insufficient evidence on a key outsourced service: result

???

A **scope limitation**. The result is a **qualified opinion** if the possible effects are material but not pervasive, or a **disclaimer of opinion** if they are material and pervasive.

If they are pervasive, a nonissuer's auditor may instead withdraw, when practicable.

## referring-to-service-auditor
title: Mentioning the service auditor
section: effect-on-the-auditors-report

Can the user auditor's report refer to the service auditor?

???

**Not in an unmodified opinion**, unless law or regulation requires it. A reference could be misread as dividing responsibility or as a qualification.

If a reference helps explain a **modified** opinion, the report should state that it does not diminish the user auditor's responsibility.

## service-vs-referred-to-auditor
title: Service auditor vs. referred-to auditor
section: effect-on-the-auditors-report

Divide responsibility with: service auditor or component's auditor?

???

**Only the firm that audited the component.** In a group audit, the group auditor may decide to make reference to it as a **referred-to auditor**.

A user auditor never divides responsibility with a service auditor.
