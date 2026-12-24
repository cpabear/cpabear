---
chapter: isc-reporting-on-soc-engagements
---

## cuecs-and-the-opinion
title: CUECs and the opinion
section: the-effect-of-cuecs-on-the-report

Do CUECs cause a modified SOC opinion?

???

**No.** Nearly every SOC report has them. Instead, the opinion is **conditioned** on them: the controls were suitably designed (and, in Type 2, operated effectively) **if** user entities applied the complementary controls assumed in the design.

The report also says the service auditor did not evaluate the CUECs.

## user-auditor-and-a-cuec
title: User auditor and a CUEC
section: the-effect-of-cuecs-on-the-report

SOC 1® CUEC: client approves exception reports weekly.

User auditor's step before relying?

???

**Test whether the client actually reviews and approves the reports weekly.** The service auditor does not test CUECs, but the control objectives are achieved only if user entities perform them.

## carve-out-in-the-report
title: Carve-out method in the report
section: reporting-under-the-carve-out-and-inclusive-methods

Carve-out: what the report says of subservice controls

???

It says they are **excluded and were not evaluated**, and the opinion is **conditioned** on the complementary subservice organization controls (CSOCs) operating as assumed.

Users need separate assurance, usually the subservice organization's **own SOC report**.

## carved-out-cloud-provider
title: Cloud provider that is carved out
section: reporting-under-the-carve-out-and-inclusive-methods

SOC 2® carve-out of a cloud provider: mentioned? Controls tested?

???

**It mentions the provider but does not test its controls.** The description identifies the provider and lists the controls assumed to operate there (CSOCs), and the opinion is conditioned on them.

## adverse-vs-disclaimer
title: Adverse opinion vs. disclaimer
section: types-of-opinions-and-report-modifications

Pervasive control failures, ample evidence: adverse or disclaimer?

???

**Adverse.** The evidence was obtained, and it shows failures that are material and pervasive.

A **disclaimer** is for when the service auditor cannot obtain sufficient appropriate evidence and the possible effects are pervasive.

## exceptions-and-the-opinion
title: Exceptions and the opinion
section: types-of-opinions-and-report-modifications

Type 2 SOC report with exceptions: unmodified opinion possible?

???

**Yes, and many do.** The question is whether, considering all the evidence, including other controls that address the same objective or criterion, the control objective was still **achieved** or the criterion still **met**.

## opinion-on-subject-matter
title: Assertion that admits the problem
section: types-of-opinions-and-report-modifications

Assertion admits a material failure: modified opinion addresses what?

???

**Directly on the subject matter** (the description and the controls), not on the assertion. Management's admission does not make the opinion unmodified.

A paragraph before the opinion describes all the reasons for the modification.

## disclaimer-content
title: Contents of a disclaimer
section: types-of-opinions-and-report-modifications

Service auditor's disclaimer: what it omits

???

It does not describe the **procedures performed**, because doing so might overshadow the disclaimer.

It still identifies any **deficiencies the service auditor found**.

## emphasis-for-an-omission
title: Emphasis paragraph for an omission
section: emphasis-of-matter-paragraphs

SOC 2® omits a required change: is an emphasis-of-matter paragraph enough?

???

**No.** An emphasis-of-matter paragraph can point only to a matter that is **appropriately presented or disclosed**. If management does not correct the omission, the remedy is a **qualified or adverse** opinion, depending on pervasiveness.

## emphasis-vs-other-matter
title: Emphasis-of-matter vs. other-matter
section: emphasis-of-matter-paragraphs

Attestation: emphasis-of-matter vs. other-matter paragraph

???

- **Emphasis-of-matter:** something **already presented or disclosed** in the description or assertion that is fundamental to users' understanding.
- **Other-matter:** something **not** in the description or assertion that helps users understand the engagement, the report, or the service auditor's responsibilities.

## emphasis-on-a-disclosed-change
title: Emphasis on a disclosed change
section: emphasis-of-matter-paragraphs

Does an emphasis-of-matter paragraph modify the opinion?

???

**No.** An emphasis-of-matter paragraph draws attention to something already properly presented or disclosed. The opinion stays unmodified.

## late-removals-and-the-opinion
title: Twelve late access removals
section: types-of-opinions-and-report-modifications

12 of 40 sampled access removals were late.

Service auditor evaluates what?

???

Whether the **30% deviation rate** means the related **criterion was not met**.

If so, the opinion is **qualified** if the problem is confined, or **adverse** if it is pervasive.

## process-fixed-afterward
title: Process fixed afterward
section: types-of-opinions-and-report-modifications

SOC 2® Type 2: criterion unmet, since fixed. Unmodified opinion?

???

**No.** Remediation after the fact does not erase deviations that occurred during the period.

## test-result-columns
title: Parts of a test result entry
section: what-each-entry-contains

SOC 2® Type 2 test result entry: four parts

???

1. The **criterion**
2. The **control**, as stated in the description
3. The **test performed**, including its nature and the sample tested
4. The **results**

## naming-the-test
title: Naming the test of a control
section: what-each-entry-contains

Type of test?

(a) Watches a review

(b) Reads signed forms

(c) Compares lists itself

???

- **(a) Observation**
- **(b) Inspection**
- **(c) Reperformance**

The fourth kind, **inquiry**, is asking personnel how the control works.

## writing-an-exception
title: Writing up an exception
section: results-with-and-without-exceptions

2 of 40 sampled changes were deployed before approval.

SOC 2® results entry?

???

**"Exception noted: For 2 of the 40 changes sampled, the change was deployed before it was approved."**

It gives the number tested and the number and nature of the deviations, factually and without minimizing them.

## managements-response-location
title: Management's response to an exception
section: results-with-and-without-exceptions

SOC 2®: where management's response to an exception goes

???

In a **separate section of other information** provided by the service organization, usually Section V. The **opinion does not cover it**.

It never belongs in the service auditor's test results, because it is management's statement and not the service auditor's finding.

## report-sections
title: Sections of a SOC report
section: form-and-content-of-soc-1-and-soc-2-reports

SOC 1® or SOC 2® report: five sections in order

???

1. Independent service auditor's report
2. Management's assertion
3. Description of the system
4. Control objectives or criteria, the related controls, and (Type 2) tests and results
5. Other information (optional)

## prospective-customer-as-user
title: Report for a prospective customer
section: soc-1-report

SOC 1® or SOC 2® report for a prospective customer?

???

**Only the SOC 2® report.** Its specified parties may include prospective user entities with enough knowledge to understand it.

A SOC 1® report is restricted to management of the service organization, existing user entities, and the auditors of their financial statements.

## inconsistent-other-information
title: Inconsistent other information
section: when-other-information-is-inconsistent

SOC 2® Section V contradicts the test results: opinion modified?

???

**No**, because the opinion does not cover the other information. Depending on the circumstances, the service auditor may instead:

- **Describe the inconsistency** in its own report.
- **Withhold the report** until the information is corrected or removed.
- **Withdraw** from the engagement.

## soc-2-plus
title: SOC 2+
section: additional-subject-matter-and-criteria

SOC 2+ report

???

A SOC 2® examination expanded to address **additional subject matter or additional criteria**, such as the HIPAA Security Rule. The description, assertion, procedures, and opinion all extend to the addition.

The Trust Services Criteria **still apply in full**.

## soc-2-specified-parties
title: Specified parties of a SOC 2® report
section: restricted-use-of-a-soc-2-report

Not a usual SOC 2® user: regulator, exposed partner, or investor?

???

**The investor.** A SOC 2® report's use is restricted to parties with sufficient knowledge and a connection to the system. A **SOC 3®** report is for readers without them, such as investors and the general public.

## earliest-report-date
title: Earliest report date
section: dating-the-report

Tests done October 28; review, November 4; final description and assertion, November 9.

Earliest SOC 2® report date?

???

**November 9.** The report is dated no earlier than when the service auditor has sufficient appropriate evidence, and that includes management's **final description and written assertion**.

The representation letter carries the same date as the report.

## type-1-on-operation
title: Operating effectiveness in a Type 1 report
section: what-a-type-1-report-leaves-out

Type 1 report: what it says about operating effectiveness

???

That it **did not perform any procedures** regarding operating effectiveness and, accordingly, **does not express an opinion** on it.

The section that would hold tests and results lists only the control objectives or criteria and the related controls.

## which-report-for-the-audit
title: Which report supports the audit
section: soc-1-and-soc-2-compared

SOC 1® or SOC 2® for the financial statement audit?

???

The auditor uses the **SOC 1®** report, which covers controls relevant to financial reporting.

The **SOC 2®** report is not designed to support that audit. It addresses operational and compliance concerns, such as the provider's security, availability, and confidentiality controls.
