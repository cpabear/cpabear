---
uid: aud-soc-reports
description: "SOC 1, SOC 2, and SOC 3 reports, Type 1 and Type 2, and how a user auditor relies on them. Free AUD chapter with practice questions."
---

# SOC Reports

<Picture name="team" />

Many entities hand important processes to outside providers: payroll to a payroll processor, investment custody to a bank, the entire accounting system to a cloud software company. When those providers process transactions that end up in the financial statements, their controls become part of the entity's system of internal control, and the auditor cannot ignore them just because they sit in someone else's building. The usual way the auditor learns about them is a **SOC report**, a report by the provider's own CPA on its controls. This chapter explains the types of SOC reports, the difference between Type 1 and Type 2 reports, how the auditor uses a report, complementary user entity controls, subservice organizations, and the effect on the auditor's report.

Some vocabulary first. The entity being audited is the **user entity**, and its auditor is the **user auditor**. The provider is the **service organization**, and the CPA who reports on its controls is the **service auditor**. **SOC** stands for **System and Organization Controls**. The user auditor's responsibilities are set by **AICPA auditing standards (GAAS)** for nonissuers and **PCAOB standards** for issuers. The service auditor reports under **AICPA attestation standards (SSAEs)**.

---

## Why SOC Reports Matter {/* #why-soc-reports-matter */}

<Picture name="client-visit" />

When a user entity outsources a process that is significant to its financial reporting, the controls over that process may sit partly or entirely at the service organization. The user auditor must understand them, and may need evidence that they worked, just as if they were the user entity's own controls. Visiting every service organization would be impractical for both sides, so service organizations engage a service auditor once and provide the resulting report to all their customers and their auditors.

<RealExample logos="adp" title="One payroll company, more than a million clients">

ADP, which runs payroll for other companies, shows the size of the problem. In the year ended June 30, 2026, it had more than 1.1 million clients, paid one in six workers in the United States, and moved \$3.5 trillion ([Form 10-K](https://s205.q4cdn.com/887941133/files/content_files/Q4-FY26-Form-10K.pdf)). If the auditor of every client came to test the controls of a company like that, it would have time for nothing else.

</RealExample>

**Example:** Bear Co. outsources payroll to a payroll processor that maintains employee data, calculates pay and withholdings, issues payments, and files payroll tax returns. Payroll is a significant class of transactions for Bear Co., so its auditor needs to understand the processor's controls. The auditor obtains the processor's SOC 1 report.

```drawing
id: FIG-AUD-00150
# Two companies, each with an auditor of its own
text: Four parties. On the left, Bear Co. is the user entity, and below it is its auditor, the user auditor, who audits Bear's financial statements. On the right, the payroll processor is the service organization, and below it is the CPA it hires, the service auditor, who examines the processor's controls. Bear outsources its payroll to the processor. The service auditor's SOC 1 report goes, by way of the processor, to the user auditor.
slide: aud/6.13/who/2
svg h=750 w=1660
<picture name="office" x="250" y="200" width="230" height="200" /><text x="250" y="250" text-anchor="middle" font-weight="500">Bear Co.</text><text class="ax" x="250" y="298" text-anchor="middle">User entity</text>
<picture name="pay-stubs" x="1410" y="200" width="230" height="200" /><text x="1410" y="250" text-anchor="middle" font-weight="500">Payroll processor</text><text class="ax" x="1410" y="298" text-anchor="middle">Service organization</text>
<text x="830" y="96" text-anchor="middle">Bear outsources its payroll</text><pointer from="480 126" to="1180 126" class="gray" bend="0" />
<picture name="audit" x="250" y="640" width="230" height="200" /><text x="250" y="690" text-anchor="middle" font-weight="500">Bear's auditor</text><text class="ax" x="250" y="738" text-anchor="middle">User auditor</text>
<picture name="consultant" x="1410" y="640" width="230" height="200" /><text x="1410" y="690" text-anchor="middle" font-weight="500">The processor's CPA</text><text class="ax" x="1410" y="738" text-anchor="middle">Service auditor</text>
<pointer from="250 428" to="250 320" class="gray" bend="0" /><text class="ax" x="284" y="388">Audits the financial statements</text>
<pointer from="1410 428" to="1410 320" class="gray" bend="0" /><text class="ax" x="1376" y="388" text-anchor="end">Examines the controls</text>
<text x="830" y="536" text-anchor="middle" font-weight="500">SOC 1 report</text><pointer from="1180 566" to="480 566" class="green" bend="0" /><text class="ax" x="830" y="624" text-anchor="middle">The processor passes it on</text>
[phone]
svg h=900
<text x="410" y="36" text-anchor="middle">Bear outsources its payroll</text><pointer from="310 150" to="510 150" class="gray" bend="0" />
<picture name="office" x="170" y="230" width="230" height="170" /><text x="170" y="282" text-anchor="middle" font-weight="500">Bear Co.</text><text class="ax" x="170" y="330" text-anchor="middle">User entity</text>
<picture name="pay-stubs" x="645" y="230" width="230" height="170" /><text x="645" y="282" text-anchor="middle" font-weight="500">Payroll processor</text><text class="ax" x="645" y="330" text-anchor="middle">Service organization</text>
<pointer from="170 440" to="170 352" class="gray" bend="0" /><text class="ax" x="200" y="410">Audits Bear</text>
<pointer from="645 440" to="645 352" class="gray" bend="0" /><text class="ax" x="615" y="410" text-anchor="end">Examines</text>
<picture name="audit" x="170" y="640" width="230" height="170" /><text x="170" y="692" text-anchor="middle" font-weight="500">Bear's auditor</text><text class="ax" x="170" y="740" text-anchor="middle">User auditor</text>
<picture name="consultant" x="645" y="640" width="230" height="170" /><text x="645" y="692" text-anchor="middle" font-weight="500">The processor's CPA</text><text class="ax" x="645" y="740" text-anchor="middle">Service auditor</text>
<text x="420" y="546" text-anchor="middle" font-weight="500">SOC 1 report</text><pointer from="545 574" to="295 574" class="green" bend="0" />
<text class="ax" x="410" y="830" text-anchor="middle">The report goes to the processor,</text><text class="ax" x="410" y="876" text-anchor="middle">which passes it on</text>
```

<MultipleChoice id="MCQ-AUD-00424">

Polar Inc. uses several outside providers. Which provider's controls would Polar's auditor most likely need to understand as part of Polar's system of internal control?

- [o] A cloud company that processes Polar's sales and receivables
  > The provider processes transactions that end up in Polar's financial statements, so its controls over that processing are part of Polar's system of internal control for the audit.
- A cleaning company that maintains Polar's offices and warehouses
  > The cleaning company's work does not touch Polar's financial records. Polar records its invoices like any other vendor's, through its own payables process.
- An advertising agency that designs Polar's marketing campaigns
  > The agency provides a service but processes none of Polar's transactions. Its fees are recorded through Polar's own purchasing and payables controls.
- A staffing agency that supplies temporary workers for Polar's warehouse
  > The agency bills Polar for the workers, and Polar records the invoices through its own controls. The agency does not process Polar's transactions or keep its records.

When a user entity outsources a process that is significant to its financial reporting, such as processing its sales and receivables, the controls over that process sit partly or entirely at the service organization, and the user auditor must understand them as if they were the entity's own. A provider whose services do not touch the entity's transactions or records is simply a vendor. Because visiting every provider would be impractical, service organizations engage a service auditor once and give the resulting SOC report to their customers and their customers' auditors.

</MultipleChoice>

### Degree of Interaction {/* #degree-of-interaction */}

How much the user auditor depends on a service organization's controls turns on the **degree of interaction** between the two organizations: the extent to which the user entity can, and chooses to, implement effective controls of its own over the processing. Interaction is high when the user entity authorizes each transaction and the service organization processes it and does the accounting. The user entity can then check what comes back, for example by approving every payroll change before it is sent and reviewing the payroll register before payment. Interaction is low when the service organization initiates or initially records, processes, and accounts for the transactions itself, as an investment manager with discretion to buy and sell does. The user entity may then have no practical way to check the work, and the controls that matter sit mostly at the service organization.

<Picture name="ledger" />

At the far end of high interaction, the auditing requirements for service organizations do not apply at all. Services limited to processing transactions that the entity specifically authorizes, in the entity's own account at a financial institution (a bank clearing the entity's checks, or a broker executing the trades the entity orders), do not make the institution a service organization for the audit. The entity keeps its own records of those transactions, and the auditor uses its usual procedures, such as bank confirmations and a review of the reconciliations.

**Example:** Bear Co. holds a portfolio of bonds managed by an investment manager with full discretion to buy and sell, and the manager's monthly statements are Bear's only record of the trades. Bear's operating cash is in a checking account at its bank, and Bear records and reconciles every transaction itself. The investment manager's controls are central to the audit of the investments, so the auditor obtains its SOC 1 report. The bank's processing of Bear's checks falls outside the service organization requirements.

```drawing
id: FIG-AUD-00151
# The less Bear can check, the more the provider's controls matter
text: Three services in order. The bank only processes what Bear authorizes, and Bear keeps its own records, so service organization rules do not apply. The payroll processor has a high degree of interaction: Bear approves the changes and reviews the payroll register. The investment manager has a low degree of interaction: it decides on the trades, and its statements are the only record.
cards h=200
- ![bank] The bank ;; Not a service organization: // Bear keeps its own records
- ![pay-stubs] The payroll processor ;; High interaction: Bear can // check what comes back
- ![shares] The investment manager ;; Low interaction: Bear has // only its statements
```

<MultipleChoice id="MCQ-AUD-00425">

Polar Inc. uses four outside providers. For which of the following arrangements is Polar's auditor most likely to need evidence about controls at the provider, because Polar has little practical ability to control the processing itself?

- A payroll processor pays employees using hours and rates that Polar approves
  > Polar authorizes each payroll input and can review what the processor produces, a high degree of interaction. Polar's own controls can address much of the risk.
- A payment processor pays the vendor invoices that Polar approves each week
  > Polar authorizes every payment the processor makes, so its own approvals and reconciliations can address much of the risk.
- [o] An investment manager trades securities for Polar at its own discretion
  > The manager initiates, executes, and records the transactions, a low degree of interaction. Polar may have no practical way to check the processing, so the controls that matter sit at the manager.
- A tax preparer drafts returns from Polar's data for Polar to review and sign
  > Polar supplies the data and reviews the returns before signing them, so it can control the result itself.

The degree of interaction is the extent to which a user entity can, and chooses to, implement effective controls over the processing a service organization performs. It is high when the user entity authorizes transactions and can check what comes back, and low when the service organization initiates or initially records, processes, and accounts for the transactions itself. An investment manager with discretionary authority is the classic low-interaction case, so Polar's auditor will most likely need the manager's SOC 1 report or other evidence about its controls.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00426">

Grizzly Inc., a nonissuer, writes checks and makes deposits through a checking account at its bank. Grizzly records every transaction in its own cash records and reconciles the account each month. The bank has no SOC 1 report. How do the auditing requirements for an entity that uses a service organization affect the auditor's work on Grizzly's cash?

- [o] They do not apply, so the auditor uses its usual cash procedures
  > AICPA auditing standards (GAAS) for audits of entities that use a service organization do not apply to services limited to processing transactions the entity specifically authorizes, in its own account at a financial institution, such as a bank clearing the entity's checks.
- They apply, and the missing report limits the scope of the audit
  > A missing SOC 1 report could limit the scope only if the services fell under the service organization requirements and no other evidence were available. Neither is true here.
- They apply, so the auditor must test the bank's controls at the bank
  > The bank is not acting as a service organization for the audit. Grizzly authorizes each transaction and keeps its own records.
- They apply, so the auditor needs a SOC 1 report on the bank's processing
  > A bank processing an entity's authorized checking account transactions is outside the service organization requirements, so no SOC 1 report is needed.

AICPA auditing standards (GAAS) cover service organizations whose services are part of the user entity's information system relevant to financial reporting. They do not apply to services limited to processing transactions that the entity specifically authorizes, in the entity's own account at a financial institution, such as a bank's processing of checking account transactions or a broker's processing of the trades the entity orders. Grizzly authorizes every transaction and keeps its own records, so its auditor uses ordinary procedures, such as a bank confirmation and a review of the reconciliations.

</MultipleChoice>

---

## Types of SOC Reports {/* #types-of-soc-reports */}

| Report | Subject matter | Intended users |
|---|---|---|
| **SOC 1** | Controls at the service organization relevant to **user entities' internal control over financial reporting** | Management of the service organization, user entities, and user auditors (restricted use) |
| **SOC 2** | Controls relevant to **security, availability, processing integrity, confidentiality, or privacy**, evaluated against the AICPA Trust Services Criteria | Specified parties with sufficient knowledge of the system, such as customers, business partners, and regulators (restricted use) |
| **SOC 3** | The same Trust Services Criteria as SOC 2, in a short report without the detailed description of tests and results | Anyone (general use), for example posted on the provider's website |

<Picture name="report" />

A **SOC 1** report is the one built for financial statement audits. It describes the service organization's system, the **control objectives** (for example, "controls provide reasonable assurance that payroll changes are authorized"), and the controls designed to achieve them.

A **SOC 2** report addresses broader questions about a system, such as whether it is secure and available as promised. Every SOC 2 report covers **security**; the other four categories are included when they are relevant to the service. A SOC 2 report can contain useful information about IT controls, but it is not designed to address financial reporting assertions, so the user auditor cannot treat it as a substitute for a SOC 1 report.

:::tip[Exam Tip]

**SOC 1** is about financial reporting and is what the user auditor uses. **SOC 2** is about the Trust Services Criteria and goes to knowledgeable specified parties. **SOC 3** covers the same criteria as SOC 2 for general use. If the question involves a financial statement audit, the answer is almost always a SOC 1 report.

:::

<MultipleChoice id="MCQ-AUD-00427">

Kodiak Partners' cloud hosting provider engages a service auditor for a SOC 2 report. Its customers care most about whether the system is available when needed and whether their data is kept confidential. Besides availability and confidentiality, which of the following Trust Services categories must the report cover?

- None, because the provider chooses which categories to include
  > The provider chooses the other categories based on what is relevant to its service, but security is not optional.
- Privacy
  > Privacy is included only when it is relevant to the service, such as when the provider handles personal information under privacy commitments.
- Processing integrity
  > Processing integrity is included only when it is relevant, such as when customers rely on the provider to process transactions completely and accurately.
- [o] Security
  > Every SOC 2 report covers security. The other four categories, availability, processing integrity, confidentiality, and privacy, are added when they are relevant to the service.

A SOC 2 report addresses controls relevant to security, availability, processing integrity, confidentiality, or privacy, evaluated against the AICPA Trust Services Criteria. Security is always covered; the service organization adds the other categories that are relevant to its service and its customers. A SOC 2 report goes to specified parties with sufficient knowledge of the system, and it is not designed to address financial reporting assertions, so a user auditor looking for evidence about controls over financial reporting needs a SOC 1 report instead.

</MultipleChoice>

---

## Type 1 and Type 2 Reports {/* #type-1-and-type-2-reports */}

SOC 1 and SOC 2 reports come in two types.

| Feature | Type 1 | Type 2 |
|---|---|---|
| **What the service auditor reports on** | Whether management's description of the system is fairly presented and the controls are **suitably designed** | The same, plus whether the controls **operated effectively** |
| **Period** | **As of a specified date** | **Throughout a specified period**, such as January 1 through September 30 |
| **Tests of controls** | None | The service auditor tests operating effectiveness and describes the tests and results |
| **Use to the user auditor** | Helps the user auditor understand the controls, but provides no evidence that they worked | Can provide evidence of operating effectiveness that supports a control risk assessment below the maximum |

A **Type 1** report alone cannot support reliance on controls, because it says nothing about whether they operated. To rely on controls at the service organization, the user auditor needs a **Type 2** report covering an appropriate period, or must perform other tests of those controls.

<MultipleChoice id="MCQ-AUD-00428">

Grizzly Inc., whose year ends December 31, outsources payroll processing to a service organization. Payroll is a significant class of transactions, and Grizzly's auditor plans to assess control risk for payroll below the maximum by relying on controls at the service organization. Which of the following reports would best support that assessment?

- A SOC 1 Type 1 report on the controls as of September 30
  > A Type 1 report covers the description and the suitability of the design at a point in time. With no tests of operating effectiveness, it cannot support reliance.
- [o] A SOC 1 Type 2 report for January 1 through September 30
  > A SOC 1 report addresses controls relevant to user entities' financial reporting, and a Type 2 report includes the service auditor's tests of operating effectiveness over a period. The auditor still covers October through December, for example with a bridge letter and procedures at Grizzly.
- A SOC 2 Type 2 report on security and availability for the year
  > A SOC 2 report addresses the Trust Services Criteria, not financial reporting assertions, so it cannot substitute for a SOC 1 report even though it includes tests.
- A SOC 3 report on security posted on the provider's website
  > A SOC 3 report is a short general-use report on the Trust Services Criteria, with no description of the tests and results.

To rely on controls at a service organization, the user auditor needs evidence that they operated effectively. A SOC 1 Type 2 report provides that evidence for the controls and period it covers, provided the auditor is satisfied with the service auditor's competence and independence and the controls address Grizzly's relevant assertions. The auditor also tests any complementary user entity controls it relies on and obtains evidence about the months the report does not cover.

```drawing
id: FIG-AUD-01676
# Two questions leave only one report
text: Questions in order. Is it about financial reporting? If no: SOC 2 and SOC 3. Were the controls tested over time? If no: SOC 1 Type 1. At the end: SOC 1 Type 2.
fork
- Is it about financial reporting? | No > SOC 2 and SOC 3
- Were the controls tested over time? | No > SOC 1 Type 1
- (end) SOC 1 Type 2
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00429">

Ursa Security outsources payroll to a service organization. Ursa's auditor plans a substantive approach to payroll and does not intend to rely on the service organization's controls. The service organization provides only a SOC 1 Type 1 report as of September 30. How can Ursa's auditor use the report?

- To show that the controls operated effectively on September 30
  > A Type 1 report includes no tests of operating effectiveness, even at its report date. It covers the description and the suitability of the design of the controls.
- To support an assessment of control risk for payroll below the maximum
  > Assessing control risk below the maximum requires evidence that controls operated effectively, which a Type 1 report does not provide.
- [o] To help understand the controls over payroll processing
  > A Type 1 report covers the fairness of the description and the suitability of the design as of a date. That helps the auditor understand the controls and assess risk, even though it gives no evidence that they worked.
- To replace substantive procedures on payroll expense at year-end
  > No SOC report replaces the auditor's substantive procedures, and a Type 1 report provides no evidence about how the controls operated.

A Type 1 report covers whether management's description of the system is fairly presented and the controls are suitably designed as of a specified date; a Type 2 report adds whether the controls operated effectively throughout a period. A Type 1 report helps the user auditor understand the controls at the service organization, which is part of understanding the user entity's system of internal control, but it cannot support reliance. Ursa's auditor, who plans no reliance, can use it for its understanding and risk assessment.

```drawing
id: FIG-AUD-01677
# A Type 1 report speaks of one day
text: A timeline of the year. The Type 1 report is a point at September 30, when the controls were suitably designed. Whether they worked during the year stays without evidence.
timeline 0..12 pad=40
- 0 w=300 January 1
- 9 w=420 September 30 ;; __Designed well, on this day__
- 12 w=300 December 31
- span gray 0..12 Did the controls work? The report does not say
```

</MultipleChoice>

---

## Using a SOC 1 Report {/* #using-a-soc-1-report */}

The user auditor's work with a SOC 1 report follows a logical sequence.

1. **Understand the services.** Determine the nature and significance of the services the service organization provides and how they affect the user entity's internal control and its risks of material misstatement.
2. **Evaluate the service auditor and the report.** Be satisfied with the service auditor's professional competence and independence from the service organization, and with the adequacy of the standards under which the report was issued.
3. **Check relevance and timing.** Determine whether the controls and control objectives described address the assertions that matter to the user entity, and whether the report's date or period is appropriate for the audit. Check also that the report covers the service the user entity buys, since a provider may sell others that the report leaves out.
4. **Evaluate the tests and results (Type 2).** Decide whether the tests and their results provide sufficient appropriate evidence for the user auditor's purposes, and consider the effect of any **deviations** the service auditor found. If a relevant control did not operate effectively, or the service auditor's opinion on a relevant control objective is modified, the user auditor cannot rely on that control as planned and does more work at the user entity instead, such as testing the user entity's own controls over the outsourced data or performing more substantive procedures.
5. **Address the gap.** If the report period does not cover all of the user entity's year, obtain evidence about the remaining period, for example by asking the service organization about significant changes (often documented in a **bridge letter** from service organization management) and by performing procedures at the user entity.
6. **Consider complementary user entity controls.** Determine whether the user entity has the controls the service organization assumes its customers have, and test them if the auditor plans to rely on them.

<Picture name="explains-books" />

The user auditor also asks user entity management whether the service organization has reported any fraud, noncompliance with laws and regulations, or uncorrected misstatements affecting the user entity's financial statements, and evaluates how any such matters affect the audit.

If no suitable report is available, the user auditor can obtain evidence in other ways: by performing procedures at the service organization, by having another auditor perform them, or by performing more substantive procedures on the records the user entity keeps.

**Example:** Polar Inc. uses a cloud-hosted accounting platform. The service organization provides a SOC 1 Type 2 report covering January 1 through September 30, Year 1, with no deviations in the controls relevant to Polar Inc. Because Polar Inc.'s year ends December 31, the auditor obtains a bridge letter from the service organization stating that there were no significant changes to its controls in the fourth quarter, tests Polar Inc.'s own reconciliations of the platform's output for those months, and then relies on the report for the controls it covers.

The SOC report is evidence, not a substitute for judgment. The user auditor decides how much it supports and remains fully responsible for the conclusion.

<MultipleChoice id="MCQ-AUD-00430">

Grizzly Inc.'s auditor plans to rely on controls at Grizzly's payroll processor over changes to employees' pay rates. The processor's SOC 1 Type 2 report covers January 1 through September 30. The service auditor found deviations in the pay rate change control and qualified its opinion on that control objective. What should Grizzly's auditor most likely do?

- Rely on the control as planned, since the deviations are described in the report
  > Describing the deviations does not make the control effective. The service auditor's qualified opinion means the control objective was not achieved.
- Qualify the opinion on Grizzly's financial statements because of a scope limitation
  > The auditor can still obtain evidence at Grizzly, so there is no scope limitation. A deviation at the service organization changes the audit plan, not the opinion.
- Refer to the service auditor's qualified opinion in the auditor's report
  > A deviation at the service organization is not a reason to modify the opinion, and the user auditor does not refer to the service auditor's work in an unmodified opinion.
- [o] Perform more work at Grizzly, such as testing its own controls over pay rates
  > When a relevant control did not operate effectively, the user auditor cannot rely on it as planned and obtains evidence at the user entity instead, through its own controls or more substantive testing.

A Type 2 report supports reliance only on controls that operated effectively. When the service auditor finds deviations in a relevant control, or modifies its opinion on a relevant control objective, the user auditor cannot rely on that control as planned and obtains evidence elsewhere: by testing the user entity's own controls over the outsourced data, such as Grizzly's review of pay rate change reports, or by performing more substantive procedures on payroll. The auditor must still cover October through December as well.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00431">

Panda Industries is a nonissuer. Its auditor plans to use the SOC 1 Type 2 report of Panda's payroll processor as audit evidence. About which of the following must Panda's auditor be satisfied before using the report?

- [o] The service auditor's competence and independence from the processor
  > The user auditor must be satisfied with the service auditor's professional competence and independence from the service organization, and with the adequacy of the standards under which the report was issued.
- The service auditor's independence from Panda, the user entity
  > The service auditor reports on the processor's controls, not on Panda. Independence from the service organization is what matters.
- The service auditor's agreement to let Panda's auditor review its working papers
  > The user auditor evaluates the report itself; it does not need access to the service auditor's working papers before using the report.
- The service auditor's prior experience auditing Panda's own financial statements
  > The service auditor need not have any relationship with Panda. Its work is on the processor's controls, and the same report goes to all of the processor's customers.

The user auditor works through a sequence when using a SOC 1 report: understand the services, evaluate the service auditor and the report, check relevance and timing, evaluate the tests and results in a Type 2 report, cover any gap period, and consider complementary user entity controls. Evaluating the service auditor means being satisfied with its professional competence and its independence from the service organization, and with the adequacy of the standards under which it issued the report.

</MultipleChoice>

### Gap Periods and Bridge Letters {/* #gap-periods-and-bridge-letters */}

<Picture name="boss" />

Service organizations rarely time their reports to each customer's year-end. A SOC 1 Type 2 report may cover, say, October 1 through September 30, which leaves a gap of three months before a user entity's December 31 year-end. Step 5 above calls for evidence about that remaining period. A frequent source is a **bridge letter** (also called a gap letter): a letter from service organization management stating whether there have been significant changes in the system or its controls since the report period ended, and whether management is aware of any deficiencies.

A bridge letter is useful, but it is a representation by the service organization's management, not a report by the service auditor. No one has examined it, and it carries no opinion. The user auditor therefore treats it as inquiry evidence and decides what else is needed, considering how long the gap is, how significant the risks are, how much it plans to rely on the controls, and what controls the user entity itself has over the outsourced processing. A short gap and modest reliance may call for little more than the bridge letter and the user entity's own monitoring, such as its review of the reports the service organization sends. A long gap, or heavy reliance, calls for more, such as tests of the user entity's controls over the processing or more substantive procedures for the gap months. Waiting for the next report seldom helps: if a report runs through June, the one that covers the rest of the calendar year will not come out until the following summer, long after the audit report is due.

<RealExample logos="aws" title="A SOC 1 report with a three-month gap">

<Picture name="data-center" />

Amazon Web Services, which runs other companies' systems, shows how the pieces fit together. As of late 2026, it puts out a SOC 1 report every quarter, each covering 12 months, and [describes its readers](https://aws.amazon.com/compliance/soc-faqs/) as "Customer management and their auditors." A report comes out about nine or ten weeks after its period ends. The [one from fall 2026](https://aws.amazon.com/blogs/security/fall-2026-soc-1-2-and-3-reports-are-now-available-with-188-services-in-scope/) covers October 1, 2025, to September 30, 2026, so it leaves a gap of three months for a customer whose year ends in December. For the time since then, AWS writes a bridge letter of its own.

</RealExample>

**Example:** Panda Industries' payroll processor issues a SOC 1 Type 2 report for October 1, Year 1, through September 30, Year 2, and a bridge letter for October through December, Year 2. Panda's auditor, relying on the processor's controls for Year 2, also tests Panda's monthly review of the payroll register for October through December.

```drawing
id: FIG-AUD-00152
# The report ends three months before Panda's year does
text: Two bars. Panda's year runs from January 1 to December 31, Year 2. The processor's SOC 1 Type 2 report covers October 1, Year 1, to September 30, Year 2. The last three months of Panda's year are the gap, with a bridge letter and the auditor's own test of Panda's monthly review.
slide: aud/6.13/gap
svg h=480 w=1640
<text x="328" y="36" font-weight="500">Panda's year</text><bar x="328" y="60" width="1312" class="gray" /><text class="ax" x="328" y="184">January 1, Year 2</text><text class="ax" x="1640" y="184" text-anchor="end">December 31, Year 2</text>
<text x="0" y="276" font-weight="500">The SOC 1 Type 2 report</text><bar x="0" y="300" width="1304" class="green" /><text class="ax" x="0" y="424">October 1, Year 1</text><text class="ax" x="1304" y="424" text-anchor="end">September 30, Year 2</text>
<text x="1320" y="276" font-weight="500">The gap</text><bar x="1320" y="300" width="320" class="hatch" /><text class="ax" x="1640" y="424" text-anchor="end">Bridge letter,</text><text class="ax" x="1640" y="470" text-anchor="end">Panda's review</text>
[phone]
timeline 0..15
- 0 October 1, Year 1
- 3 January 1, Year 2
- 12 September 30, Year 2
- 15 December 31, Year 2
- span row=1 green 0..12 The SOC 1 Type 2 report
- span row=2 gray 3..15 Panda's year
- span row=1 dark 12..15 The gap ;; Bridge letter, Panda's review
```

<MultipleChoice id="MCQ-AUD-00432">

Bear Co.'s payroll processor provides a SOC 1 Type 2 report for January 1 through September 30 and a bridge letter, signed by the processor's management, stating that its controls did not change significantly from October 1 through December 31, Bear's year-end. Which of the following statements about the bridge letter is correct?

- It extends the service auditor's opinion through December 31
  > The service auditor's opinion covers only the report period. The bridge letter comes from the processor's management, and no CPA has examined it.
- It must be signed by the service auditor before it can be used
  > Bridge letters are issued by service organization management. The user auditor can use one as inquiry evidence without a CPA's signature.
- It replaces the need for evidence at Bear about those months
  > A representation is not a substitute for evidence. Depending on the length of the gap and the reliance planned, the auditor may need procedures at Bear as well.
- [o] It is management's representation, not examined by any CPA
  > A bridge letter is service organization management's statement about the gap period. It carries no opinion, so the user auditor treats it as inquiry evidence and decides what else it needs.

SOC reports rarely end on a user entity's year-end, so the user auditor obtains evidence about the remaining period. A bridge letter, issued by service organization management, states whether the system or its controls changed significantly after the report period and whether management knows of any deficiencies. It is useful, but it is a representation that no service auditor has examined, so the user auditor weighs it with other evidence, such as tests of Bear's own controls over the processor's output for October through December.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00433">

Grizzly Inc.'s auditor plans to rely on controls at Grizzly's payroll processor, using the processor's SOC 1 Type 2 report and a bridge letter for the months after the report period. Which of the following would most increase the additional evidence the auditor needs about those months?

- The bridge letter reports no significant changes in the processor's controls
  > A bridge letter reporting no changes is some evidence about the gap. It does not increase what the auditor needs.
- [o] The report period ends six months, rather than one month, before year-end
  > The longer the period the report does not cover, the more evidence the auditor needs about it, because more time has passed since the controls were tested.
- Grizzly reviews the processor's payroll registers each pay period
  > Effective controls at Grizzly over the processor's output give the auditor another source of evidence and reduce what it needs from elsewhere.
- The service auditor's opinion is unmodified, with no deviations noted
  > Clean test results for the report period are a reason for confidence in the controls, not for more evidence about the gap.

When a Type 2 report's period ends before the user entity's year-end, the user auditor decides what additional evidence it needs for the remaining months. That depends on the length of the gap, the significance of the risks, the extent of planned reliance, and the controls at the user entity. A six-month gap leaves half the year without tested evidence and calls for more than a bridge letter, such as tests of Grizzly's own controls over the processor's output or more substantive procedures.

```drawing
id: FIG-AUD-01678
# The longer the gap, the more evidence it needs
text: Bars to compare. Grizzly's year, if the report ends six months early: 6 months (tested by the service auditor) and 6 months (needs more than a letter). And if it ends one month early: 11 months (tested by the service auditor) and 1 month.
stack max=12 Grizzly's year, if the report ends six months early
- gray 6 6 months ;; Tested by the service auditor
- (hatch) 6 6 months ;; __Needs more than a letter__
stack max=12 And if it ends one month early
- gray 11 11 months ;; Tested by the service auditor
- (hatch) 1 1 month
```

</MultipleChoice>

### Deviations in an Unmodified Report {/* #deviations-in-an-unmodified-report */}

<Picture name="calculator-tape" />

A Type 2 report describes every test of controls and its results, including **deviations**: items in the service auditor's sample for which a control did not operate as described. Deviations do not always lead the service auditor to modify its opinion. The opinion is on whether the controls operated effectively to achieve the stated **control objectives**, and the service auditor may conclude that an objective was achieved despite a few deviations, for example because they were isolated or because other controls supporting the same objective worked. The deviations still appear in the description of tests and results.

The user auditor cannot stop at the opinion. Its question is narrower than the service auditor's: whether the specific controls it plans to rely on operated well enough to support its own risk assessment for the user entity's assertions. So for each relevant control, it reads the results and considers the nature and cause of any deviations; an isolated lapse is different from a control that was skipped for a month, or an automated check that an update turned off, so that it stopped nothing until someone noticed. Deviations in a control it plans to rely on may lead it to reduce that reliance and obtain more evidence at the user entity, even though the opinion is unmodified.

**Example:** Kodiak Partners' investment custodian receives an unmodified opinion. The report shows that, in a sample of 40 trades, the review of trade confirmations was not performed for 3, all in the same month, when the reviewer was on leave. Kodiak's auditor, who planned to rely on that review, considers the cause and extends its testing of Kodiak's own reconciliations of its holdings to cover that month.

```drawing
id: FIG-AUD-00153
# The opinion is clean, and one month is still a problem
text: The custodian's SOC 1 Type 2 report has an unmodified opinion. Of 40 trades sampled, 3 had no review of the trade confirmation, all in the same month. The service auditor asks whether the control objective was achieved, and the answer is yes. Kodiak's auditor asks whether it can rely on this review, and the answer is not for that month.
slide: aud/6.13/tests
[left 46]
doc SOC 1 Type 2 report ;; Review of trade confirmations
- Opinion | Unmodified
- Trades sampled | 40
- Not reviewed | __=yellow 3__
- When | All in one month
[right]
list plain
- The service auditor asks: ;; Was the control objective achieved?
- Yes
- Kodiak's auditor asks: ;; Can we rely on this review?
- __=yellow Not for that month__
```

<MultipleChoice id="MCQ-AUD-00434">

The SOC 1 Type 2 report of Panda Industries' payroll processor has an unmodified opinion but shows that 3 of 40 employee additions tested lacked a required second approval. Panda's auditor had planned to rely on that control. What should the auditor do?

- Rely on the control as planned, because the opinion is unmodified
  > The opinion addresses whether control objectives were achieved. Deviations in a specific control the auditor relies on still matter for its own risk assessment.
- [o] Evaluate the deviations' cause and effect on its planned reliance
  > The user auditor evaluates the tests and results for the controls it relies on. Deviations may lead it to reduce reliance and obtain more evidence at Panda, even when the opinion is unmodified.
- Ask the service auditor to modify its opinion on the control objective
  > Whether a control objective was achieved is the service auditor's judgment. The user auditor responds through its own audit, not by changing the service auditor's report.
- Treat the deviations as misstatements in Panda's payroll expense
  > A deviation is a failure of a control, not a misstatement. It may increase the risk of misstatement, which the auditor addresses with further procedures.

A Type 2 report describes each test and its results, including deviations, even when the service auditor concludes that the control objectives were achieved and gives an unmodified opinion. The user auditor asks a narrower question: whether the controls it plans to rely on operated well enough to support its risk assessment. Here 3 of 40 additions lacked approval, so Panda's auditor considers why, whether the lapses were isolated, and how they affect its planned reliance, and it may test Panda's own controls over new employees or do more substantive work on payroll.

</MultipleChoice>

---

## Complementary User Entity Controls {/* #complementary-user-entity-controls */}

Service organizations design their systems assuming that each customer will perform certain controls of its own. The system description lists these **complementary user entity controls (CUECs)**. The service organization's controls achieve their objectives only if the user entity's complementary controls are in place and working.

<Picture name="old-login" />

**Example:** Kodiak Partners uses an investment custodian whose SOC 1 Type 2 report covers trade processing and securities pricing. The report lists CUECs, including that each customer:

- reconciles its investment records to the custodian's statements monthly;
- restricts access to the custodian's online portal to authorized employees; and
- reviews and approves trade confirmations within two business days.

If Kodiak Partners does not perform these controls, the control objectives in the report may not be achieved for Kodiak Partners, whatever the custodian does. The auditor cannot rely on those controls without more testing.

```drawing
id: FIG-AUD-00154
# The objective rests on both sides
text: One control objective stands on two supports. On the left are the custodian's controls, which the service auditor tests. On the right are Kodiak's own controls, the CUECs, which are not tested in the report. Kodiak's auditor tests them if it plans to rely on them.
slide: aud/6.13/half
svg h=480 w=1640
<rect x="0" y="0" width="1640" height="110" fill="var(--tint)" /><text x="820" y="68" text-anchor="middle" font-weight="500">The control objective is achieved</text>
<rect x="0" y="122" width="810" height="340" fill="var(--track)" /><rect x="830" y="122" width="810" height="340" fill="var(--track)" />
<text x="50" y="196" font-weight="500">The custodian's controls</text><text x="50" y="256">Over trade processing</text><text x="50" y="304">and securities pricing</text><text class="ax" x="50" y="424">Tested by the service auditor</text>
<text x="880" y="196" font-weight="500">Kodiak's controls (CUECs)</text><text x="880" y="256">Reconcile, restrict access,</text><text x="880" y="304">and approve confirmations</text><text class="ax" x="880" y="424">Tested by Kodiak's auditor, to rely on them</text>
[phone]
svg h=690
<rect x="0" y="0" width="820" height="104" fill="var(--tint)" /><text x="410" y="65" text-anchor="middle" font-weight="500">The control objective is achieved</text>
<rect x="0" y="114" width="404" height="572" fill="var(--track)" /><rect x="416" y="114" width="404" height="572" fill="var(--track)" />
<text x="30" y="184" font-weight="500">The custodian's</text><text x="30" y="230" font-weight="500">controls</text><text x="30" y="306">Trade processing</text><text x="30" y="362">Securities pricing</text><text class="ax" x="30" y="560">Tested by the</text><text class="ax" x="30" y="606">service auditor</text>
<text x="446" y="184" font-weight="500">Kodiak's controls</text><text x="446" y="230" font-weight="500">(CUECs)</text><text x="446" y="306">Reconcile</text><text x="446" y="362">Restrict access</text><text x="446" y="418">Approve trade</text><text x="446" y="464">confirmations</text><text class="ax" x="446" y="560">Tested by Kodiak's</text><text class="ax" x="446" y="606">auditor, to rely</text><text class="ax" x="446" y="652">on them</text>
```

<MultipleChoice id="MCQ-AUD-00435">

The SOC 1 Type 2 report of Kodiak Partners' investment custodian shows no deviations and lists a complementary user entity control, monthly reconciliations to the custodian's statements, that Kodiak stopped performing in March. What is the most likely effect on the auditor's planned reliance on the custodian's controls?

- None, because the service auditor found no deviations in the custodian's controls
  > The service auditor tests the custodian's controls, not Kodiak's. The control objectives assume Kodiak's reconciliations, so a clean report is not enough when they are missing.
- [o] The auditor cannot rely on the related controls as planned without more work
  > The custodian's controls achieve their objectives only if Kodiak's complementary controls operate. Without the reconciliations, the auditor obtains more evidence, for example by confirming holdings with the custodian at year-end.
- The auditor should obtain a Type 1 report covering the period after March
  > A Type 1 report covers design at a point in time and provides no evidence of operation. The gap is at Kodiak, not at the custodian.
- The service auditor must modify its opinion to reflect Kodiak's missing control
  > The service auditor reports on the custodian's controls for all its customers. One customer's failure to perform its own controls does not change that report.

A service organization designs its controls assuming its customers perform complementary user entity controls, and the system description lists them. The control objectives in a SOC 1 report may not be achieved for a user entity that does not perform them, however well the service organization's controls work. The user auditor determines whether the user entity has the controls and tests them if it plans to rely on the related controls at the service organization. When they are missing, it does more substantive work instead.

```drawing
id: FIG-AUD-01679
# Kodiak's side of the bargain stopped in March
text: A timeline of the year. The custodian's controls show no deviations. Kodiak's monthly reconciliations to the custodian's statements stopped in March, and from then on nobody performed the control that the custodian assumes.
timeline 0..12 pad=40
- 0 w=300 January
- 2.5 w=420 March ;; __=yellow Reconciliations stop__
- 12 w=300 December
- span gray 0..12 The custodian's side: no deviations
- span green row=2 0..2.5 Kodiak's side
```

</MultipleChoice>

---

## Subservice Organizations {/* #subservice-organizations */}

A service organization may itself outsource part of its work to a **subservice organization**, as when a payroll processor uses a separate company to host its data center. The service organization's report handles the subservice organization in one of two ways.

| Method | What it means | Effect on the user auditor |
|---|---|---|
| **Inclusive method** | The subservice organization's relevant controls are included in the description and in the service auditor's testing | The report covers both organizations |
| **Carve-out method** | The subservice organization's services are described, but its controls are excluded from the description and testing | The user auditor may need evidence about the subservice organization's controls from another source, such as the subservice organization's own SOC 1 report |

Under the carve-out method, the description also identifies **complementary subservice organization controls (CSOCs)**: the controls the service organization assumes the subservice organization performs.

**Example:** Honey Entertainment uses a benefits administrator that relies on a subservice organization to process health claims. The administrator's SOC 1 report uses the carve-out method. If the claims processing is significant to Honey Entertainment's financial statements, its auditor obtains the subservice organization's SOC 1 report or performs other procedures to address those controls.

```drawing
id: FIG-AUD-00155
# What the administrator's report covers
text: The same two companies twice, with a dashed line around what the benefits administrator's SOC 1 report covers. The administrator is the service organization, and the claims processor is the subservice organization. Under the inclusive method, the line goes around both. Under the carve-out method, which Honey's administrator uses, it goes around the administrator alone, so Honey's auditor may need evidence about the claims processor from somewhere else.
slide: aud/6.13/half/3
svg h=510 w=1660
<text x="0" y="36" font-weight="500">Inclusive method</text><text x="880" y="36" font-weight="500">Carve-out method</text>
<rect x="4" y="66" width="772" height="300" rx="14" fill="none" stroke="var(--green)" stroke-width="5" stroke-dasharray="16 12" />
<rect x="34" y="96" width="346" height="240" fill="var(--tint)" /><text x="207" y="158" text-anchor="middle">Benefits</text><text x="207" y="204" text-anchor="middle">administrator</text><text class="ax sm" x="207" y="258" text-anchor="middle">Service</text><text class="ax sm" x="207" y="300" text-anchor="middle">organization</text><rect x="400" y="96" width="346" height="240" fill="var(--tint)" /><text x="573" y="158" text-anchor="middle">Claims</text><text x="573" y="204" text-anchor="middle">processor</text><text class="ax sm" x="573" y="258" text-anchor="middle">Subservice</text><text class="ax sm" x="573" y="300" text-anchor="middle">organization</text>
<rect x="884" y="66" width="406" height="300" rx="14" fill="none" stroke="var(--green)" stroke-width="5" stroke-dasharray="16 12" />
<rect x="914" y="96" width="346" height="240" fill="var(--tint)" /><text x="1087" y="158" text-anchor="middle">Benefits</text><text x="1087" y="204" text-anchor="middle">administrator</text><text class="ax sm" x="1087" y="258" text-anchor="middle">Service</text><text class="ax sm" x="1087" y="300" text-anchor="middle">organization</text><rect x="1310" y="96" width="346" height="240" fill="var(--track)" /><text x="1483" y="158" text-anchor="middle">Claims</text><text x="1483" y="204" text-anchor="middle">processor</text><text class="ax sm" x="1483" y="258" text-anchor="middle">Subservice</text><text class="ax sm" x="1483" y="300" text-anchor="middle">organization</text>
<text class="ax" x="0" y="432">The report covers both</text><text class="ax" x="880" y="432">Honey's auditor may need other evidence</text><text class="ax" x="880" y="480">about the claims processor</text>
[phone]
svg h=976
<text x="0" y="36" font-weight="500">Inclusive method</text>
<rect x="4" y="62" width="812" height="296" rx="14" fill="none" stroke="var(--green)" stroke-width="5" stroke-dasharray="16 12" />
<rect x="34" y="92" width="366" height="236" fill="var(--tint)" /><text x="217" y="154" text-anchor="middle">Benefits</text><text x="217" y="200" text-anchor="middle">administrator</text><text class="ax sm" x="217" y="254" text-anchor="middle">Service</text><text class="ax sm" x="217" y="296" text-anchor="middle">organization</text><rect x="420" y="92" width="366" height="236" fill="var(--tint)" /><text x="603" y="154" text-anchor="middle">Claims</text><text x="603" y="200" text-anchor="middle">processor</text><text class="ax sm" x="603" y="254" text-anchor="middle">Subservice</text><text class="ax sm" x="603" y="296" text-anchor="middle">organization</text>
<text class="ax" x="0" y="418">The report covers both</text>
<text x="0" y="532" font-weight="500">Carve-out method</text>
<rect x="4" y="558" width="426" height="296" rx="14" fill="none" stroke="var(--green)" stroke-width="5" stroke-dasharray="16 12" />
<rect x="34" y="588" width="366" height="236" fill="var(--tint)" /><text x="217" y="650" text-anchor="middle">Benefits</text><text x="217" y="696" text-anchor="middle">administrator</text><text class="ax sm" x="217" y="750" text-anchor="middle">Service</text><text class="ax sm" x="217" y="792" text-anchor="middle">organization</text><rect x="450" y="588" width="366" height="236" fill="var(--track)" /><text x="633" y="650" text-anchor="middle">Claims</text><text x="633" y="696" text-anchor="middle">processor</text><text class="ax sm" x="633" y="750" text-anchor="middle">Subservice</text><text class="ax sm" x="633" y="792" text-anchor="middle">organization</text>
<text class="ax" x="0" y="914">Honey's auditor may need other evidence</text><text class="ax" x="0" y="960">about the claims processor</text>
```

<MultipleChoice id="MCQ-AUD-00436">

The SOC 1 Type 2 report of Kodiak Partners' payroll processor uses the carve-out method for the data center, run by another company, that hosts its system. How should Kodiak's auditor obtain evidence about the data center's access controls, which are relevant to the audit?

- From the processor's report, because its service auditor tested the data center's controls
  > That describes the inclusive method. Under the carve-out method, the data center's controls are excluded from the description and from the service auditor's tests.
- From testing the complementary user entity controls described in the processor's report
  > Complementary user entity controls are controls Kodiak itself must perform. They complement the processor's controls but say nothing about the data center's.
- [o] From another source, such as the data center's own SOC 1 report or other procedures
  > The carve-out method leaves the subservice organization's controls outside the report, so the user auditor looks elsewhere for evidence about them when they are relevant.
- From an inquiry of the processor's management about the data center's controls
  > Inquiry of the processor's management alone does not show that controls at another company were designed and operated effectively.

A service organization's report handles a subservice organization in one of two ways. The inclusive method brings the subservice organization's relevant controls into the description and the tests; the carve-out method leaves them out and lists the complementary subservice organization controls the service organization assumes. Under the carve-out method, the user auditor obtains evidence about relevant subservice controls from another source, such as the subservice organization's own SOC 1 report or procedures performed there.

</MultipleChoice>

### When Two Holes Line Up {/* #when-two-holes-line-up */}

A report can have several holes at once, and the auditor cannot judge them one at a time, because what was going to fill one hole may itself be missing.

**Example:** Panda Retail Corp. pays its workers \$18 million a year, or \$1.5 million a month, through Polar Payroll Co. Its auditor sets materiality at \$600,000. Polar's SOC 1 Type 2 report runs from July 1, Year 1, through June 30, Year 2, and its opinion is unmodified.

- **The gap:** The last six months of Year 2, or \$9 million of payroll, are outside the report. Polar's managers send a bridge letter, but six months is too long and the amount too large for a letter alone.
- **The client's own control:** The report lists, as a CUEC, a review of each month's payroll report before the money goes out. Panda's payroll manager did that review, and the auditor planned to use it to cover the gap. The manager left at the end of September, and nobody took over.
- **Where they line up:** From January to June there is Polar's report, and from July to September there is the manager's review, which the auditor tests. From October to December there is neither. That is 3 × \$1.5 million = **\$4.5 million** with no control to rely on.
- **What fills it:** For those three months, the auditor tests the payroll itself: pay rates to contracts, hours to time records, and net pay to the bank. The review that stopped is also a deficiency in Panda's own internal control, which the auditor communicates, in writing if it is a significant deficiency or a material weakness.

```drawing
id: FIG-AUD-01719
# For three months, nothing covers the payroll
text: A timeline of Panda Retail Corp.'s Year 2. From January to June, Polar Payroll's SOC 1 report covers the payroll. From July to September, the payroll manager's monthly review does. From October to December, there is no control to rely on, for $4.5 million of payroll.
slide: aud/6.20/line/3
timeline 0..12 pad=0
- year gray 0..12 Year 2
- 6 w=300 June 30 ;; The report stops
- 9 w=340 September 30 ;; The review stops
- span green 0..6 Polar Payroll's report
- span green 6..9 Monthly review
- span gray 9..12 __=yellow Nothing__
```

If nothing could fill the hole, for example because the time records were gone, the auditor would have a scope limitation.

---

## Who Is Responsible for What {/* #who-is-responsible-for-what */}

| Party | Responsibilities |
|---|---|
| **Service organization management** | Prepares the description of the system; identifies control objectives, CUECs, and subservice organizations; provides a written assertion about the description, design, and (Type 2) operating effectiveness |
| **Service auditor** | Examines the description and controls and issues an opinion on them; for Type 2, tests operating effectiveness and describes the tests and results |
| **User entity management** | Monitors the service organization; designs and operates the CUECs |
| **User auditor** | Understands the services, evaluates and uses the SOC report, tests CUECs when relying on them, addresses any gap period, and decides on further procedures and the effect on the opinion |

<MultipleChoice id="MCQ-AUD-00437">

While reading the SOC 1 Type 2 report of Bear Co.'s payroll processor, Bear's auditor notices that the system description lists the complementary user entity controls but never mentions the data center company that hosts the processor's system. Whose responsibility was it to identify that subservice organization in the description?

- The processor's service auditor
  > The service auditor examines the description and gives an opinion on it, but it does not prepare it.
- [o] The processor's management
  > Service organization management prepares the description of the system and identifies the control objectives, the complementary user entity controls, and any subservice organizations.
- Bear Co.'s management
  > User entity management monitors the service organization and performs the complementary user entity controls. It does not write the processor's description.
- Bear Co.'s auditor
  > The user auditor evaluates and uses the report. It has no role in preparing the service organization's description.

Each party to a SOC report has its own job. Service organization management prepares the description of the system, identifies the control objectives, the complementary user entity controls, and any subservice organizations, and provides a written assertion about them. The service auditor examines the description and the controls and gives an opinion. User entity management monitors the provider and performs the complementary controls, and the user auditor evaluates and uses the report. Here Bear's auditor would also consider whether the data center's controls are relevant to the audit and, if so, how to obtain evidence about them.

</MultipleChoice>

---

## Effect on the Auditor's Report {/* #effect-on-the-auditors-report */}

<Picture name="locked-files" />

If a suitable SOC 1 Type 2 report is unavailable or unusable and the user auditor cannot obtain sufficient appropriate evidence about significant outsourced services through other means (such as testing controls at the service organization or performing substantive procedures at the user entity), the result is a **scope limitation**. Depending on how material and pervasive the possible effects are, the user auditor issues a **qualified opinion** or a **disclaimer of opinion** on the financial statements. Under AICPA auditing standards (GAAS), when the possible effects are pervasive, a nonissuer's auditor may instead withdraw from the engagement, where withdrawal is practicable under applicable law or regulation. For an issuer in an integrated audit under PCAOB standards, the auditor also evaluates the impact on internal control over financial reporting (ICFR): an inability to obtain sufficient evidence about controls at a significant service organization is a scope limitation that requires disclaiming an opinion on ICFR (or withdrawing), because PCAOB standards do not permit a qualified opinion on ICFR.

The user auditor should **not refer** to the work of the service auditor in a report containing an unmodified opinion, unless law or regulation requires it. A reference could be misread as dividing responsibility or as a qualification. If a reference is relevant to explaining a modification of the opinion, the report should state that the reference does not diminish the user auditor's responsibility for the opinion.

**Example:** Panda Industries, a private company, uses a service organization to process most of its sales. The service organization refuses to provide a SOC 1 report or allow the auditor to perform procedures, and Panda Industries' own records are not detailed enough to test sales substantively. The auditor concludes that the possible effects are material but not pervasive and issues a qualified opinion because of the scope limitation.

```drawing
id: FIG-AUD-00156
# Three answers lead Panda's auditor to a qualified opinion
text: Three questions in order. Is there a suitable SOC 1 report? If yes, use it. For Panda, no. Is there enough evidence from another source? If yes, use that. For Panda, no, which is a scope limitation. Are the possible effects pervasive as well as material? For Panda, no, so the opinion is qualified. If they were pervasive, it would be a disclaimer of opinion.
slide: aud/6.13/none/2
fork
- Is there a suitable // SOC 1 report? | Yes > Use the report
- Is there enough evidence // from another source? | Yes > Use that evidence
- (no) Are the possible material // effects also pervasive? | No > Qualified opinion
- (end) Disclaimer of opinion
```

:::tip[Exam Tip]

A user auditor never divides responsibility with a **service auditor**. Do not confuse this with a group audit, where the group auditor may decide to **make reference** to a **referred-to auditor**, another firm that audited a component and whose report the group auditor uses without supervising its work.

:::

<MultipleChoice id="MCQ-AUD-00438">

A service organization processes all sales, receivables, and cash receipts of Polar Inc., a nonissuer. No SOC 1 report, procedures there, or records at Polar can provide evidence about them, and the possible effects are material and pervasive. Which opinion should the auditor express?

- [o] A disclaimer of opinion
  > When the auditor cannot obtain sufficient appropriate evidence and the possible effects are both material and pervasive, the auditor disclaims an opinion.
- A qualified opinion
  > A qualified opinion fits a scope limitation whose possible effects are material but not pervasive. Here they are pervasive.
- An adverse opinion
  > An adverse opinion is for misstatements that are material and pervasive. The auditor has not found misstatements; it cannot obtain evidence.
- An unmodified opinion with an emphasis-of-matter paragraph
  > An emphasis-of-matter paragraph draws attention to a matter properly presented in the financial statements. It cannot make up for evidence the auditor could not obtain.

If the user auditor cannot obtain sufficient appropriate evidence about services that are significant to the user entity's financial statements, the result is a scope limitation. The opinion depends on how material and pervasive the possible effects are: a qualified opinion when they are material but not pervasive, and a disclaimer of opinion when they are also pervasive. Polar's sales, receivables, and cash receipts all run through the service organization, and Polar has no records that would let the auditor test them another way, so the possible effects reach much of the statements.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00439">

Kodiak Partners' auditor relied on a SOC 1 Type 2 report from Kodiak's investment custodian, found no problems, and is issuing an unmodified opinion on Kodiak's financial statements. No law or regulation requires a reference to the service auditor. How should the auditor's report treat the service auditor's work?

- Refer to it, to show that part of the evidence came from another CPA
  > A reference could be misread as dividing responsibility for the opinion or as a qualification, so it is not made in an unmodified opinion.
- Refer to it and state that responsibility is divided with the service auditor
  > A user auditor never divides responsibility with a service auditor. Making reference to another auditor belongs to group audits, with a referred-to auditor of a component.
- [o] Make no reference to it in the auditor's report
  > The user auditor does not refer to the work of a service auditor in a report containing an unmodified opinion, unless law or regulation requires it.
- Refer to it in an emphasis-of-matter paragraph
  > An emphasis-of-matter paragraph draws attention to a matter presented in the financial statements. The service auditor's work is not such a matter.

The user auditor remains fully responsible for the opinion, and the SOC report is evidence like any other. In a report containing an unmodified opinion, the user auditor does not refer to the service auditor's work unless law or regulation requires it, because a reference could be misread as dividing responsibility or as a qualification. If a reference is relevant to explaining a modified opinion, the report states that the reference does not diminish the user auditor's responsibility for the opinion.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key takeaway |
|---|---|
| **Roles and interaction** | User entity and user auditor rely on a service organization and its service auditor; lower user-entity interaction (such as a discretionary investment manager) means greater reliance on the provider's controls, while routine bank check clearing falls outside service organization rules |
| **SOC 1 vs. SOC 2 vs. SOC 3** | SOC 1 covers controls relevant to financial reporting (restricted use, built for financial audits); SOC 2 covers Trust Services Criteria (security always, plus availability, processing integrity, confidentiality, or privacy; restricted use); SOC 3 is a short general-use version of SOC 2 |
| **Type 1 vs. Type 2** | Type 1 covers description fairness and design suitability as of a date (understanding only, no reliance); Type 2 adds tests of operating effectiveness over a period (can support reliance) |
| **Using a SOC 1 Type 2 report** | Evaluate the service auditor's competence, independence, and standards; read past an unmodified opinion to inspect deviations; address gap periods with a bridge letter (inquiry evidence) plus user-entity procedures; ask user management about fraud, noncompliance, or uncorrected misstatements |
| **CUECs and subservice organizations** | Control objectives depend on complementary user entity controls (CUECs), which the user auditor tests to rely on them; subservice organizations use the inclusive method (controls included) or the carve-out method (controls excluded, with complementary subservice organization controls (CSOCs) listed) |
| **Effect on the auditor's report** | Never refer to the service auditor in an unmodified opinion unless required by law or regulation; if no suitable report or other evidence is available, a scope limitation leads to a qualified opinion or disclaimer (or withdrawal if practicable under GAAS), and for issuers also affects the ICFR opinion (disclaimer or withdrawal) |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00440">

The cloud provider that hosts Ursa Security's customer data wants to post a report on its public website so that anyone considering its services can see that an independent CPA examined its controls over security and availability. Which of the following reports fits this purpose?

- A SOC 1 Type 1 report
  > SOC 1 reports address controls relevant to user entities' financial reporting, and their use is restricted to the service organization, its user entities, and their auditors.
- A SOC 1 Type 2 report
  > A Type 2 report adds tests of operating effectiveness, but a SOC 1 report is still about financial reporting and is restricted in use.
- A SOC 2 Type 2 report
  > A SOC 2 report covers security and availability, but it includes a detailed description of tests and results and is restricted to specified parties with knowledge of the system.
- [o] A SOC 3 report
  > A SOC 3 report covers the same Trust Services Criteria as SOC 2 in a short general-use report, so it can be posted for anyone to read.

SOC 1 reports address controls relevant to user entities' financial reporting and go to the service organization, its user entities, and their auditors. SOC 2 reports address the Trust Services Criteria (security, plus availability, processing integrity, confidentiality, or privacy when relevant) and go to specified parties with sufficient knowledge of the system. SOC 3 reports cover the same criteria as SOC 2 without the detailed tests and results, for general use, which suits a public website.

```drawing
id: FIG-AUD-01680
# Only one of the three is written for everybody
text: A table. SOC 1, What it is about: Financial reporting; Who may read it: Customers and their auditors. SOC 2, What it is about: Security and more, with the tests; Who may read it: Parties who know the system. SOC 3, What it is about: Security and more, no tests; Who may read it: Anyone.
table Report | What it is about | Who may read it
- SOC 1 | Financial reporting | Customers and their auditors
- SOC 2 | Security and more, with the tests | Parties who know the system
- SOC 3 | Security and more, no tests | __Anyone__
[phone]
table Report | About | Readers
- SOC 1 | Financial reporting | Customers, auditors
- SOC 2 | Security, with tests | Those who know it
- SOC 3 | Security, no tests | __Anyone__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00441">

Bear Co.'s year ends December 31, Year 2. The SOC 1 Type 2 report from Bear's payroll processor covers October 1, Year 1, through March 31, Year 2, and reports no deviations. Bear's auditor plans to rely on the processor's controls for all of Year 2. What is the main limitation of the report for this purpose?

- [o] Its tests cover only the first three months of Bear's year
  > A Type 2 report supports reliance only for the period its tests cover. Here that is January through March of Year 2, leaving nine months for which the auditor needs other evidence.
- It is a Type 2 report rather than a Type 1 report
  > A Type 2 report is what the auditor needs for reliance, because it includes tests of operating effectiveness. A Type 1 report includes none.
- Its period includes three months of the prior year
  > The months from Year 1 are simply not relevant to the Year 2 audit. They do not weaken the evidence for the months of Year 2 that the report covers.
- It does not describe the tests the service auditor performed
  > A Type 2 report does describe the service auditor's tests and results. That is what makes it useful for reliance.

The user auditor checks whether a Type 2 report's period is appropriate for its purposes. This report overlaps Bear's year only from January through March, and the time since those tests grows as the year goes on. To rely on the processor's controls for all of Year 2, the auditor needs evidence about April through December, such as the processor's next report if it is available in time, a bridge letter together with tests of Bear's own controls over the processor's output, or more substantive procedures.

```drawing
id: FIG-AUD-01681
# The tests stop when Bear's year has just begun
text: A timeline of Year 1 and Year 2. The report covers October 1, Year 1, through March 31, Year 2, so it overlaps only the first three months of Bear's Year 2. The last nine months have no tests.
timeline -6..12 pad=0
- year gray -6..0 Year 1
- year gray 0..12 Year 2
- 3 w=420 March 31 ;; The report ends
- span gray -3..3 The report
- span green 3..12 __Nine months with no tests__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00442">

Kodiak Partners uses a service organization to process its investment transactions, and Kodiak's auditor has obtained the service organization's SOC 1 Type 2 report. Which of the following must the auditor ask Kodiak's management?

- Whether the service auditor is independent of Kodiak
  > The independence that matters is the service auditor's independence from the service organization, and the user auditor evaluates it itself rather than asking Kodiak's management.
- [o] Whether the service organization reported any fraud affecting Kodiak
  > The user auditor asks user entity management whether the service organization has reported, or management is otherwise aware of, any fraud, noncompliance with laws and regulations, or uncorrected misstatements affecting the user entity's financial statements.
- Whether Kodiak's management prepared the system description
  > Service organization management, not Kodiak's, prepares the description of the system.
- Whether Kodiak's management has tested the service organization's controls
  > User entity management monitors the service organization and performs the complementary user entity controls. It is not expected to test the service organization's controls.

Besides evaluating the SOC report, the user auditor asks user entity management whether the service organization has reported to it, or management is otherwise aware of, any fraud, noncompliance with laws and regulations, or uncorrected misstatements affecting the user entity's financial statements, and evaluates how any such matters affect the audit. Matters at the service organization can affect the user entity's statements even when the SOC report is clean.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00443">

A payroll processor's SOC 1 report uses the carve-out method for the data center company that hosts the processor's system. Besides describing the data center's services, what does the processor's description of its system include about the data center?

- The data center's controls, with the service auditor's tests and results
  > That describes the inclusive method. Under the carve-out method, the data center's controls are excluded from the description and from the service auditor's tests.
- The controls that the processor's customers must perform themselves
  > Those are complementary user entity controls, performed by the user entities, not by the data center.
- [o] The controls the processor assumes the data center performs
  > Under the carve-out method, the description identifies complementary subservice organization controls: the controls the service organization assumes the subservice organization performs.
- Nothing more, since carved-out services are left out entirely
  > The data center's services are still described. Only its controls are excluded from the description and the tests.

Under the inclusive method, the subservice organization's relevant controls are in the description and the service auditor's tests. Under the carve-out method, its services are described but its controls are left out, and the description identifies the complementary subservice organization controls that the service organization assumes the subservice organization performs. A user auditor for whom those controls are relevant obtains evidence about them from another source, such as the data center's own SOC 1 report.

```drawing
id: FIG-AUD-01682
# Carved out, the data center's controls are only assumed
text: A table. Services, Inclusive: Described; Carve-out: Described. Controls, Inclusive: Described and tested; Carve-out: Left out. Controls it is assumed to perform, Inclusive: Not needed; Carve-out: Listed.
table The data center's | Inclusive | Carve-out
- Services | Described | Described
- Controls | Described and tested | Left out
- Controls it is assumed to perform | Not needed | __Listed__
[phone]
table Data center's | Inclusive | Carve-out
- Services | Yes | Yes
- Controls | Tested | Left out
- Assumed controls | No need | __Listed__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00444">

Ursa Security, a nonissuer, has a service organization with no SOC 1 report process its fixed asset additions and depreciation. The auditor vouches the additions to Ursa's invoices and recalculates depreciation, obtaining sufficient appropriate evidence and finding no misstatements. Which opinion should the auditor express?

- A disclaimer of opinion, because no controls could be tested
  > A disclaimer is for a scope limitation whose possible effects are material and pervasive. The auditor obtained sufficient appropriate evidence substantively, so there is no scope limitation.
- A qualified opinion, because no SOC 1 report was available
  > A missing SOC report is not a scope limitation when the auditor can obtain sufficient appropriate evidence in other ways, as it did here.
- An unmodified opinion with an other-matter paragraph about the service organization
  > Nothing about the service organization needs to be communicated in the report, and an other-matter paragraph is not used to describe how the auditor obtained its evidence.
- [o] An unmodified opinion that makes no reference to the service organization
  > The auditor obtained sufficient appropriate evidence from Ursa's own records, so it expresses an unmodified opinion, and the report does not refer to the service organization or its work.

When no suitable SOC report is available, the user auditor can obtain evidence in other ways, including more substantive procedures on the records the user entity keeps. Ursa's invoices and depreciation schedules let the auditor test the additions and depreciation directly, so the lack of a SOC 1 report does not limit the scope of the audit. With sufficient appropriate evidence and no misstatements, the opinion is unmodified, and it makes no reference to the service organization.

</MultipleChoice>
