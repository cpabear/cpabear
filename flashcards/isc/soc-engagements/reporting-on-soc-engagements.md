---
chapter: isc-reporting-on-soc-engagements
---

## cuecs-and-the-opinion
title: CUECs and the opinion
section: the-effect-of-cuecs-on-the-report

Does the existence of complementary user entity controls (CUECs) cause a modified opinion in a SOC report?

???

**No.** Nearly every SOC report has them. Instead, the opinion is **conditioned** on them: the controls were suitably designed (and, in Type 2, operated effectively) **if** user entities applied the complementary controls assumed in the design.

The report also says the service auditor did not evaluate the CUECs.

## carve-out-in-the-report
title: Carve-out method in the report
section: reporting-under-the-carve-out-and-inclusive-methods

Under the carve-out method, what does the service auditor's report say about the subservice organization's controls, and where do users get assurance over them?

???

It says they are **excluded and were not evaluated**, and the opinion is **conditioned** on the complementary subservice organization controls (CSOCs) operating as assumed.

Users need separate assurance, usually the subservice organization's **own SOC report**.

## adverse-vs-disclaimer
title: Adverse opinion vs. disclaimer
section: types-of-opinions-and-report-modifications

The service auditor has ample evidence that controls failed across nearly every criterion. Does it express an adverse opinion or disclaim an opinion?

???

**Adverse.** The evidence was obtained, and it shows failures that are material and pervasive.

A **disclaimer** is for when the service auditor cannot obtain sufficient appropriate evidence and the possible effects are pervasive.

## exceptions-and-the-opinion
title: Exceptions and the opinion
section: types-of-opinions-and-report-modifications

Can a Type 2 SOC report list exceptions in its test results and still carry an unmodified opinion?

???

**Yes, and many do.** The question is whether, considering all the evidence, including other controls that address the same objective or criterion, the control objective was still **achieved** or the criterion still **met**.

## opinion-on-subject-matter
title: Assertion that admits the problem
section: types-of-opinions-and-report-modifications

Management revises its assertion to acknowledge a material control failure. How must the service auditor express its qualified or adverse opinion?

???

**Directly on the subject matter** (the description and the controls), not on the assertion. Management's admission does not make the opinion unmodified.

A paragraph before the opinion describes all the reasons for the modification.

## disclaimer-content
title: Contents of a disclaimer
section: types-of-opinions-and-report-modifications

When a service auditor disclaims an opinion, what does the report not describe, and what must it still identify?

???

It does not describe the **procedures performed**, because doing so might overshadow the disclaimer.

It still identifies any **deficiencies the service auditor found**.

## emphasis-for-an-omission
title: Emphasis paragraph for an omission
section: emphasis-of-matter-paragraphs

A SOC 2® description omits a significant change that the criteria require. Can the service auditor cover it with an emphasis-of-matter paragraph and leave the opinion unmodified?

???

**No.** An emphasis-of-matter paragraph can point only to a matter that is **appropriately presented or disclosed**. If management does not correct the omission, the remedy is a **qualified or adverse** opinion, depending on pervasiveness.

## emphasis-vs-other-matter
title: Emphasis-of-matter vs. other-matter
section: emphasis-of-matter-paragraphs

In an attestation report, what does an emphasis-of-matter paragraph refer to, and what does an other-matter paragraph refer to?

???

- **Emphasis-of-matter:** something **already presented or disclosed** in the description or the assertion that is fundamental to users' understanding.
- **Other-matter:** something **not** in the description or the assertion that is relevant to users' understanding of the engagement, the service auditor's responsibilities, or the report.

An emphasis-of-matter paragraph does not modify the opinion.

## test-result-columns
title: Parts of a test result entry
section: what-each-entry-contains

In a SOC 2® Type 2 report, what four things does each entry in the description of tests and results contain?

???

1. The **criterion**
2. The **control**, as stated in the description
3. The **test performed**, including its nature and the sample tested
4. The **results**

## naming-the-test
title: Naming the test of a control
section: what-each-entry-contains

A service auditor (a) watches managers hold an access review, (b) examines signed review forms, and (c) independently compares terminated employees with active accounts, as the control does. Name each kind of test.

???

- **(a) Observation**
- **(b) Inspection**
- **(c) Reperformance**

The fourth kind, **inquiry**, is asking personnel how the control works.

## writing-an-exception
title: Writing up an exception
section: results-with-and-without-exceptions

The control requires approval before each production change is deployed. The service auditor inspects 40 changes and finds 2 deployed before they were approved. Write the results entry for the SOC 2® report.

???

**"Exception noted: For 2 of the 40 changes sampled, the change was deployed before it was approved."**

It gives the number tested and the number and nature of the deviations, factually and without minimizing them.

## managements-response-location
title: Management's response to an exception
section: results-with-and-without-exceptions

Management wants the SOC 2® report to say it has fixed the cause of an exception. Where can that statement go, and does the opinion cover it?

???

In a **separate section of other information** provided by the service organization, usually Section V. The **opinion does not cover it**.

It never belongs in the service auditor's test results, because it is management's statement and not the service auditor's finding.

## report-sections
title: Sections of a SOC report
section: form-and-content-of-soc-1-and-soc-2-reports

By convention, what are the five sections of a SOC 1® or SOC 2® report, in order?

???

1. Independent service auditor's report
2. Management's assertion
3. Description of the system
4. Control objectives or criteria, the related controls, and (Type 2) tests and results
5. Other information (optional)

## prospective-customer-as-user
title: Report for a prospective customer
section: soc-1-report

Bear Co. has a SOC 1® report and a SOC 2® report. A business that is thinking of becoming a customer asks to see them. Which may it be given?

???

**Only the SOC 2® report.** Its specified parties may include prospective user entities with enough knowledge to understand it.

A SOC 1® report is restricted to management of the service organization, existing user entities, and the auditors of their financial statements.

## inconsistent-other-information
title: Inconsistent other information
section: when-other-information-is-inconsistent

Section V of a SOC 2® report contains a statement by management that is materially inconsistent with the test results, and management refuses to correct it. Is the opinion modified?

???

**No**, because the opinion does not cover the other information. Depending on the circumstances, the service auditor may instead:

- **Describe the inconsistency** in its own report.
- **Withhold the report** until the information is corrected or removed.
- **Withdraw** from the engagement.

## soc-2-plus
title: SOC 2+
section: additional-subject-matter-and-criteria

What is a SOC 2+ report, and what happens to the Trust Services Criteria in one?

???

A SOC 2® examination expanded to address **additional subject matter or additional criteria**, such as the HIPAA Security Rule. The description, assertion, procedures, and opinion all extend to the addition.

The Trust Services Criteria **still apply in full**.

## soc-2-specified-parties
title: Specified parties of a SOC 2® report
section: restricted-use-of-a-soc-2-report

A regulator, a business partner exposed to risks from the system, and an investor all want a service organization's SOC 2® report. Which of them is not one of its usual specified parties?

???

**The investor.** A SOC 2® report's use is restricted to parties with sufficient knowledge and a connection to the system. A **SOC 3®** report is for readers without them, such as investors and the general public.

## earliest-report-date
title: Earliest report date
section: dating-the-report

A SOC 2® Type 2 period ends September 30. The service auditor finishes its tests on October 28 and its documentation review on November 4. Management delivers its final description and signed assertion on November 9. What is the earliest date for the report?

???

**November 9.** The report is dated no earlier than when the service auditor has sufficient appropriate evidence, and that includes management's **final description and written assertion**.

The representation letter carries the same date as the report.

## type-1-on-operation
title: Operating effectiveness in a Type 1 report
section: what-a-type-1-report-leaves-out

What does the service auditor say about operating effectiveness in a Type 1 report?

???

That it **did not perform any procedures** regarding operating effectiveness and, accordingly, **does not express an opinion** on it.

The section that would hold tests and results lists only the control objectives or criteria and the related controls.

## which-report-for-the-audit
title: Which report supports the audit
section: soc-1-and-soc-2-compared

Kingfisher Industries receives a SOC 1® and a SOC 2® report from its cloud accounting provider. Which one does Kingfisher's external auditor use in the financial statement audit, and what is the other for?

???

The auditor uses the **SOC 1®** report, which covers controls relevant to financial reporting.

The **SOC 2®** report is not designed to support that audit. It addresses operational and compliance concerns, such as the provider's security, availability, and confidentiality controls.
