---
uid: isc-planning-and-performing-soc-engagements
description: "SOC 1, SOC 2, and SOC 3: the parties, trust services criteria, assertions, and planning. Free ISC chapter with practice questions."
---

# Planning and Performing SOC Engagements

<Picture name="many-clients-one-provider" />

Companies hand more and more of their work to outside providers: payroll to a payroll processor, servers to a cloud host, claims to a third-party administrator. Each customer, and each customer's auditor, needs to know whether the provider's controls work, but hundreds of customers cannot all inspect the same provider. A **System and Organization Controls (SOC) report** solves the problem: one independent CPA examines the provider's system and controls, and the report serves all of its customers.

This chapter covers the work before and during a SOC examination. It starts with the parties and the types of SOC reports, then the Trust Services Criteria and management's assertions. It moves on to planning matters (independence, materiality, risk assessment, and subservice organizations), then the system itself: service commitments and system requirements, the system description (covered in depth in [The System Description](./the-system-description.md)), and complementary user entity controls. It ends with reporting mechanisms, testing operating effectiveness, written representations, and events after the period. The blueprint tests Area III at the Remembering and Understanding and Application levels. For SOC 1® engagements the exam covers planning, certain procedures, and reporting, but not the testing of controls over financial reporting itself.

---

## The Parties {/* #the-parties */}

| Party | Role | Example |
|---|---|---|
| **Service organization** | Provides services to other entities; its system and controls are the subject of the report | **Bear Co.**, a payroll processor |
| **User entity** | A customer of the service organization | A small business that uses Bear Co. for payroll |
| **User auditor** | The auditor of a user entity's financial statements, who uses a SOC 1® report as audit evidence | The small business's CPA firm |
| **Service auditor** | The CPA who examines and reports on the service organization's system and controls | The firm Bear Co. engages for its SOC report |
| **Subservice organization** | A vendor of the service organization whose controls, together with the service organization's, are needed to achieve the objectives | **Kingfisher Industries**, which hosts Bear Co.'s servers |

<MultipleChoice id="MCQ-ISC-00606">

Bear Co. processes payroll for Grizzly Inc. on servers hosted by Kingfisher Industries. Honeycomb & Hollow LLP issues a SOC 1® Type 2 report on Bear Co.'s system. A different CPA firm, which audits Grizzly's financial statements, uses the report to assess control risk. Which of the following roles does the firm that audits Grizzly play?

- Service auditor
  > The service auditor is the CPA that examines and reports on the service organization's system and controls, here Honeycomb & Hollow. Reading the report does not make a firm the service auditor.
- Subservice organization
  > A subservice organization is a vendor of the service organization whose controls are needed to achieve the objectives, such as Kingfisher, which hosts Bear Co.'s servers.
- [o] User auditor
  > A user auditor audits a user entity's financial statements and uses the SOC 1® report as audit evidence, which is what Grizzly's CPA firm does.
- User entity
  > The user entity is the service organization's customer, here Grizzly itself, not the firm that audits it.

Bear Co. provides payroll services and is the service organization whose system and controls are the subject of the report. Grizzly, its customer, is a user entity. Kingfisher, whose hosting controls are needed together with Bear Co.'s, is a subservice organization. Honeycomb & Hollow, which examines Bear Co.'s controls, is the service auditor. The CPA firm that audits Grizzly's financial statements and uses the SOC 1® report as audit evidence is the user auditor.

```drawing
id: FIG-ISC-00602
# Each side of the service has an auditor of its own
text: A table. The company, Runs the payroll: Bear Co., service organization; Uses the payroll: Grizzly, user entity. Its auditor, Runs the payroll: Honeycomb & Hollow, service auditor; Uses the payroll: Another CPA firm, user auditor.
table | Runs the payroll | Uses the payroll
- The company | Bear Co., // service organization | Grizzly, // user entity
- Its auditor | Honeycomb & Hollow, // service auditor | Another CPA firm, // __user auditor__
[phone]
table | Runs payroll | Uses payroll
- Company | Service organization | User entity
- Auditor | Service auditor | __User auditor__
```

</MultipleChoice>

---

## Types of SOC Reports {/* #types-of-soc-reports */}

The blueprint asks you to recall the purpose and intended users of four kinds of report:

| Report | Subject Matter | Criteria | Intended Users |
|---|---|---|---|
| **SOC 1®** | Controls at a service organization relevant to user entities' internal control over financial reporting (ICFR) | Control objectives specified by management under the SOC 1® attestation standards | **Restricted**: management of the service organization, user entities, and user auditors |
| **SOC 2®** | Controls at a service organization relevant to security, availability, processing integrity, confidentiality, or privacy | Trust Services Criteria, and Description Criteria (DC 200) for the system description | **Restricted**: management, user entities, and other specified parties with enough knowledge to understand it, such as business partners, prospective customers, and regulators |
| **SOC 3®** | The same subject as SOC 2®, without the detailed description or tests | Trust Services Criteria | **General use**: anyone; often posted on a company's website |
| **SOC for Cybersecurity** | An entity's whole cybersecurity risk management program; any entity, not just a service organization | Description criteria for the program, and control criteria such as the Trust Services Criteria | **General use**: boards, investors, analysts, business partners |

<Picture name="three-folders" />

SOC 1® engagements are performed under the AICPA attestation standards for reporting on controls at a service organization and the SOC 1® guide. SOC 2®, SOC 3®, and SOC for Cybersecurity engagements are attestation examinations under the general examination standards, with AICPA guides for each. The AICPA also offers SOC for Supply Chain, an examination of an entity's controls over a system that produces, manufactures, or distributes products, using the Trust Services Criteria. The blueprint does not list it.

```drawing
id: FIG-ISC-00126
# Three questions lead to the right report
text: Three questions sort the four reports. If the subject is a company's whole cybersecurity program rather than one service's system, it is SOC for Cybersecurity. If the controls matter to user entities' financial reporting, it is SOC 1. If readers do not need the detailed description and tests, it is SOC 3. Otherwise it is SOC 2.
stairs
- Is it about the system // behind a service? | No > SOC for Cybersecurity
- Does it affect users' // financial reporting? | Yes > SOC 1
- Do readers need // the detailed tests? | No > SOC 3
- (end) SOC 2
```

SOC 1® and SOC 2® reports come in two types:

| Attribute | Type 1 | Type 2 |
|---|---|---|
| **Covers** | A **point in time** (as of a specific date) | A **period of time**, commonly 6 to 12 months |
| **Opinion addresses** | The description and the **suitability of design** of controls | The description, the suitability of design, **and the operating effectiveness** of controls throughout the period |
| **Testing** | Procedures to confirm the controls exist and are designed suitably | Tests of controls (inquiry, observation, inspection, reperformance) across the period, usually on samples |

:::warning

A Type 1 report says nothing about whether controls **operated** effectively. A user auditor who plans to rely on a service organization's controls to reduce control risk generally needs a **Type 2** report covering a period that overlaps the user entity's fiscal year.

:::

<MultipleChoice id="MCQ-ISC-00607">

Illini Entertainment outsources its payroll processing to Bear Co. Illini Entertainment's auditor plans to rely on Bear Co.'s controls over payroll processing to reduce control risk in the audit of Illini Entertainment's financial statements for the year ended December 31, Year 2. Which of the following reports from Bear Co.'s service auditor would best support that plan?

- [o] A SOC 1® Type 2 report for the year ended December 31, Year 2
  > A SOC 1® report addresses controls relevant to user entities' internal control over financial reporting, and a Type 2 report gives an opinion on operating effectiveness throughout a period, here one that matches the year under audit.
- A SOC 1® Type 1 report as of December 31, Year 2
  > A Type 1 report covers only the description and the suitability of design at a point in time. It gives no evidence that the controls operated during the year, which reliance requires.
- A SOC 2® Type 2 report for the year ended December 31, Year 2
  > A SOC 2® report addresses security, availability, and the other Trust Services categories, not controls over financial reporting. It is not designed to support a financial statement audit.
- A SOC 3® report for the year ended December 31, Year 2
  > A SOC 3® report is a short general-use report with no detailed description and no tests of controls, so it gives a user auditor too little to assess control risk.

A user auditor who wants to rely on a service organization's controls needs evidence that the controls relevant to the audit operated effectively during the period under audit. A SOC 1® Type 2 report provides it: an opinion on the description, the design, and the operating effectiveness of controls over the services that affect user entities' financial reporting, for a period that overlaps the user entity's fiscal year. A Type 1 report stops at design, and SOC 2® and SOC 3® reports address the Trust Services categories rather than financial reporting. The auditor would also check that Illini Entertainment performs any complementary user entity controls the report lists.

```drawing
id: FIG-ISC-00603
# Two tests leave one report standing
text: Questions in order. Is it about financial reporting? If no: SOC 2 or SOC 3. Does it cover how controls ran all year? If no: SOC 1 Type 1. At the end: SOC 1 Type 2.
stairs
- Is it about // financial reporting? | No > SOC 2 or SOC 3
- Does it cover how // controls ran all year? | No > SOC 1 Type 1
- (end) SOC 1 Type 2
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00608">

Polar Inc. runs Polar Ledger, a cloud accounting platform. Its sales team asks for a report from Honeycomb & Hollow LLP on Polar Ledger's controls over security and availability that Polar can post on its public website, where prospective customers and anyone else can read it. Which report fits that purpose?

- A SOC 1® Type 2 report
  > A SOC 1® report addresses controls relevant to user entities' financial reporting, not security and availability, and its use is restricted to Polar's management, its user entities, and their auditors.
- [o] A SOC 3® report
  > A SOC 3® report covers the same Trust Services categories as a SOC 2® report but leaves out the detailed description and tests, so it is a general-use report that Polar can post for anyone to read.
- A SOC 2® Type 1 report
  > A SOC 2® report addresses security and availability, but it is a restricted-use report for specified parties with enough knowledge to understand it, not for anyone who visits a website.
- A SOC 2® Type 2 report
  > Adding operating effectiveness does not lift the restriction. A SOC 2® Type 2 report, with its detailed description and tests of controls, is still meant only for specified parties.

The intended users decide the report. SOC 1® and SOC 2® reports are restricted-use: a SOC 1® report to the service organization's management, its user entities, and their auditors, and a SOC 2® report to management, user entities, and other specified parties who understand the system, which can include prospective customers. A SOC 3® report addresses the same Trust Services categories as a SOC 2® report without the detailed description and the tests of controls, which is why it can be a general-use report posted on a website. Prospective customers who want the detail can ask to be specified parties of Polar's SOC 2® report; the public at large cannot.

</MultipleChoice>

### SOC for Cybersecurity Examinations {/* #soc-for-cybersecurity-examinations */}

<Picture name="night-watch" />

A SOC for Cybersecurity examination asks a broader question than a SOC 2® examination. A SOC 2® report looks at one system that a service organization uses to serve its customers, and only specified parties may use it. A SOC for Cybersecurity report looks at how an entity of any kind manages cybersecurity risk across the whole organization, and it is a general-use report for anyone with an interest in that: the board, investors, analysts, lenders, and business partners.

The report has three parts:

1. **Management's description** of the entity's cybersecurity risk management program, prepared under the AICPA's description criteria for such a program. These criteria are separate from the SOC 2® description criteria in DC section 200. They ask about the nature of the business and the information at risk, the program's objectives, the factors that drive the entity's inherent cybersecurity risks, and how the entity governs, assesses, communicates about, monitors, and controls those risks.
2. **Management's assertion** that the description is presented in accordance with the description criteria and that the controls within the program were effective to achieve the entity's cybersecurity objectives based on the control criteria.
3. **The practitioner's report**, with an opinion on the same two matters.

The two sets of criteria do different jobs: the description criteria measure the description, and the control criteria measure the controls. For the control criteria, management may use the Trust Services Criteria for security, availability, and confidentiality, or another framework that is suitable and available to users, such as the NIST Cybersecurity Framework or ISO/IEC 27001.

**Example:** **Grizzly Inc.** makes outdoor gear and provides no services to other entities. Its board wants to show investors and lenders how Grizzly manages cybersecurity risk. A SOC 2® examination does not fit, since Grizzly runs no system for user entities and a SOC 2® report is restricted. A SOC for Cybersecurity examination covers the whole program, and its report can go to anyone.

<MultipleChoice id="MCQ-ISC-00609">

Grizzly Inc. engages Honeycomb & Hollow LLP for a SOC for Cybersecurity examination. Grizzly, which has 2,400 employees and no user entities, prepares a description of its cybersecurity risk management program and selects the NIST Cybersecurity Framework as its control criteria. Against which of the following criteria will the practitioner evaluate the description itself?

- The NIST Cybersecurity Framework that management selected
  > The framework management selected is the control criteria, used to evaluate whether the controls were effective to achieve Grizzly's cybersecurity objectives. The description is measured by a different set of criteria.
- The SOC 2® description criteria for a service organization's system
  > DC section 200 governs the description of a service organization's system in a SOC 2® report. A cybersecurity risk management program has description criteria of its own.
- The common criteria of the Trust Services Criteria
  > The common criteria are control criteria. They could have measured Grizzly's controls had management chosen them, but they do not measure a description.
- [o] The description criteria for a cybersecurity program
  > A SOC for Cybersecurity description is prepared and evaluated under the AICPA's description criteria for an entity's cybersecurity risk management program.

A SOC for Cybersecurity examination uses two sets of criteria. The description criteria for a cybersecurity risk management program measure management's description: the nature of the business and the information at risk, the program's objectives, the factors that drive inherent risk, and the governance, risk assessment, communication, monitoring, and control processes. The control criteria, here the NIST Cybersecurity Framework, measure whether the controls within the program were effective to achieve the entity's cybersecurity objectives. The practitioner's opinion addresses both matters.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00610">

For its SOC for Cybersecurity examination, Panda Industries wants to use ISO/IEC 27001, rather than the Trust Services Criteria, as the control criteria. It plans to give the report to investors and lenders. What should the practitioner conclude about management's choice?

- Panda may not, since the Trust Services Criteria are required
  > The Trust Services Criteria for security, availability, and confidentiality are one suitable choice of control criteria, not the only one.
- Panda may not, since ISO/IEC 27001 is not issued by the AICPA
  > Criteria need not come from the AICPA. Frameworks issued by other bodies, such as ISO/IEC 27001 and the NIST Cybersecurity Framework, can serve if they are suitable and available.
- [o] Panda may, if the framework is suitable and available to users
  > Management selects the control criteria, and a framework that is suitable for evaluating the controls and available to the report's users may serve.
- Panda may, but the report is then restricted to Panda's management
  > A SOC for Cybersecurity report is a general-use report. Using criteria that are suitable and available to users does not make it restricted.

In a SOC for Cybersecurity examination, management selects the control criteria used to evaluate whether the controls within its cybersecurity risk management program were effective to achieve its cybersecurity objectives. The Trust Services Criteria for security, availability, and confidentiality are one suitable choice; another framework, such as ISO/IEC 27001 or the NIST Cybersecurity Framework, may be used if it is suitable and available to users. The description is still measured against the description criteria for a cybersecurity risk management program, and the report remains a general-use report that Panda can give to investors and lenders.

</MultipleChoice>

### Choosing Type 1 or Type 2 {/* #choosing-type-1-or-type-2 */}

<Picture name="too-new-for-history" />

A Type 2 report needs history. The service auditor can test whether controls operated effectively throughout a period only after they have operated for one, so a new service organization, or one that has just launched a system or rebuilt its controls, has nothing yet for a Type 2 report to cover. That is why a service organization's first report is often a Type 1. Speaking as of a date, it tells users whether the description presents the system as designed and implemented on that date and whether the controls are suitably designed, and it can be issued soon after the controls are in place.

A Type 1 report is a starting point, not a substitute. User auditors who plan to rely on controls, and customers who want to know that controls worked, need a Type 2 report, so the service organization moves to Type 2 once its controls have run for a period, usually 6 to 12 months. After that, each report usually picks up where the last one ended, so users have no gap in coverage.

**Example:** **Kodiak Corp.** starts processing insurance claims for clients on a new system on September 1, Year 2. Its clients want a report before their year-end audits. Honeycomb & Hollow LLP can issue a SOC 1® Type 1 report as of November 30, Year 2. Kodiak then plans a Type 2 report for the six months ending June 30, Year 3, followed by a Type 2 report every year.

```drawing
id: FIG-ISC-00127
# Type 1 is one day, and Type 2 is a period
text: Kodiak Corp.'s first reports. Its new system starts on September 1, Year 2. A Type 1 report speaks as of one day, November 30, Year 2. A Type 2 report then covers the six months that end June 30, Year 3, and another follows for every year after that.
timeline 0..16
- year gray 0..4 Year 2
- year gray 4..16 Year 3
- 0 September 1 ;; System starts
- 3 November 30 ;; Type 1 report
- span green 4..10 Type 2, six months
- span gray 10..16 Type 2, every year
```

<MultipleChoice id="MCQ-ISC-00611">

Sun Bear Co. began administering employee benefits on a new system on October 1, Year 2. Before their auditors begin work in January, Year 3, employers want a SOC 1® report on whether the controls are suitably designed and in place. Which of the following reports fits Sun Bear's situation?

- A Type 2 report for the year ended December 31, Year 2
  > The system did not exist until October 1, so neither the description nor the controls could cover a year that began nine months earlier.
- [o] A Type 1 report as of November 30, Year 2
  > A Type 1 report speaks as of a date and addresses the description and the suitability of design of the controls in place on that date, so it can be issued soon after a new system starts.
- A Type 2 report for the year ending September 30, Year 3
  > A report on that period cannot be issued until after September 30, Year 3, long after the employers' auditors need it.
- A SOC 3® report for the period ending December 31, Year 2
  > A SOC 3® report addresses the Trust Services Criteria for a general audience. It does not address controls relevant to employers' financial reporting, and it has no detailed description for their auditors.

A Type 2 report covers operating effectiveness throughout a period, so it requires controls that have operated for that period. A new system has no such history, which is why a service organization's first report is often a Type 1: as of a date, it covers the description and whether the controls in place were suitably designed. Sun Bear's employers asked for exactly that, before January, so a Type 1 report as of November 30, Year 2, fits. Once the controls have run for a period, usually 6 to 12 months, Sun Bear can move to Type 2 reports, which user auditors need if they plan to rely on the controls.

```drawing
id: FIG-ISC-00604
# A Type 2 report could not be ready by January
text: A timeline. October 1: System starts. November 30: Type 1 report. January: Auditors begin. A period: The shortest usual period for a Type 2.
timeline 0..6
- year gray 0..3 Year 2
- year gray 3..6 Year 3
- 0 October 1 ;; System starts
- 2 November 30 ;; __Type 1 report__
- 3.7 January ;; Auditors begin
- span gray 0..6 The shortest usual period for a Type 2
```

</MultipleChoice>

---

## The Trust Services Criteria {/* #the-trust-services-criteria */}

<Picture name="disaster-hot-site" />

The **Trust Services Criteria (TSC)** are criteria issued by the AICPA's Assurance Services Executive Committee for evaluating controls over **security, availability, processing integrity, confidentiality, and privacy**. They are the measuring stick in SOC 2® and SOC 3® engagements, and they can serve as control criteria in SOC for Cybersecurity.

The criteria are not limited to service organizations. A practitioner can be engaged to report, using the TSC, on controls within a service organization's system, on an entity's cybersecurity risk management program, on a system that produces or distributes products, or on controls at any level of an entity: the whole entity, a division or unit, a single function, or a particular type of information.

<MultipleChoice id="MCQ-ISC-00612">

Grizzly Inc. provides no services to other entities. Its audit committee wants a CPA to examine whether the controls in Grizzly's accounts payable department, which holds vendors' confidential banking details, were effective in meeting the confidentiality criteria throughout Year 2. Can the CPA use the Trust Services Criteria as the criteria for this engagement?

- No, because the criteria apply only to a service organization's system
  > The criteria are not limited to service organizations. A practitioner can use them for controls within an entity's own operations as well as for a service organization's system.
- No, because the criteria can be applied only to an entity as a whole
  > Controls across a whole entity are one possible subject matter, but so are controls at a division or unit, at a single function, or over a particular type of information.
- Yes, but only within an examination of its cybersecurity risk management program
  > A cybersecurity risk management program is one subject matter the criteria can address. They can also be used on their own, for controls at a single function.
- [o] Yes, because the criteria can address a single function of an entity
  > The Trust Services Criteria can be applied to controls at any level of an entity, including a single function such as accounts payable or a particular type of information such as vendors' banking details.

The Trust Services Criteria are not tied to SOC 2® reports. A practitioner can be engaged to report, using them, on controls within a service organization's system, on an entity's cybersecurity risk management program, on a system that produces, manufactures, or distributes products, or on controls at any level of an entity: the whole entity, a division or unit, a single function, or a particular type of information. Grizzly's accounts payable department is a single function, and the confidentiality of vendors' banking details is a category the criteria address, so the CPA can use them.

</MultipleChoice>

### How the Criteria Are Organized {/* #how-the-criteria-are-organized */}

```drawing
id: FIG-ISC-00128
# Security is the base for all the others
text: A wide base with four blocks on it. The base is security, evaluated by the common criteria, which apply in every SOC 2 engagement. The four blocks are the categories management may add: availability, processing integrity, confidentiality, and privacy.
svg h=414
<rect x="0" y="0" width="411" height="230" fill="var(--track)" /><picture name="power-button" x="205.5" y="164" width="140" height="140" /><text x="205.5" y="204" text-anchor="middle">Availability</text>
<rect x="423" y="0" width="411" height="230" fill="var(--track)" /><picture name="shape-sorter" x="628.5" y="164" width="140" height="140" /><text x="628.5" y="204" text-anchor="middle">Processing integrity</text>
<rect x="846" y="0" width="411" height="230" fill="var(--track)" /><picture name="whispered-merger" x="1051.5" y="164" width="140" height="140" /><text x="1051.5" y="204" text-anchor="middle">Confidentiality</text>
<rect x="1269" y="0" width="411" height="230" fill="var(--track)" /><picture name="blinds-on-windows" x="1474.5" y="164" width="140" height="140" /><text x="1474.5" y="204" text-anchor="middle">Privacy</text>
<rect x="0" y="242" width="1680" height="170" fill="#ecffef" /><picture name="shield" x="90" y="398" width="142" height="142" /><text x="190" y="318" font-weight="500">Security</text><text x="190" y="366">The common criteria, in every SOC 2 report</text>
[phone]
svg h=630 w=760
<rect x="0" y="0" width="374" height="220" fill="var(--track)" /><picture name="power-button" x="187" y="154" width="130" height="130" /><text x="187" y="194" text-anchor="middle">Availability</text>
<rect x="386" y="0" width="374" height="220" fill="var(--track)" /><picture name="shape-sorter" x="573" y="154" width="130" height="130" /><text x="573" y="194" text-anchor="middle">Processing integrity</text>
<rect x="0" y="232" width="374" height="220" fill="var(--track)" /><picture name="whispered-merger" x="187" y="386" width="130" height="130" /><text x="187" y="426" text-anchor="middle">Confidentiality</text>
<rect x="386" y="232" width="374" height="220" fill="var(--track)" /><picture name="blinds-on-windows" x="573" y="386" width="130" height="130" /><text x="573" y="426" text-anchor="middle">Privacy</text>
<rect x="0" y="464" width="760" height="164" fill="#ecffef" /><picture name="shield" x="64" y="604" width="112" height="112" /><text x="128" y="538" font-weight="500">Security</text><text x="128" y="584">The common criteria, in every report</text>
```

The **common criteria** apply in every SOC 2® engagement. They are the complete criteria for the security category and the foundation for every other category. They have two parts.

**CC1 through CC5** follow the COSO *Internal Control - Integrated Framework* (2013): each of COSO's 17 principles appears as a criterion, grouped by COSO's five components.

| COSO Component | Criteria | Topics |
|---|---|---|
| **Control environment** | CC1.1-CC1.5 | Integrity and ethics, board oversight, structure and authority, competence, accountability |
| **Communication and information** | CC2.1-CC2.3 | Quality information, internal communication, external communication |
| **Risk assessment** | CC3.1-CC3.4 | Objectives, risk identification and analysis, fraud risk, significant changes |
| **Monitoring activities** | CC4.1-CC4.2 | Ongoing and separate evaluations, communicating deficiencies |
| **Control activities** | CC5.1-CC5.3 | Selecting control activities, general controls over technology, policies and procedures |

**CC6 through CC9** are **supplemental criteria**. They add detail that COSO's principles do not spell out but that matters for security: CC6 for logical and physical access, CC7 for system operations (detecting and responding to security events), CC8 for change management, and CC9 for risk mitigation (business disruption and vendor risk).

<Picture name="locked-files" />

The **additional specific criteria** apply only when the related category is in scope: availability (A1.1-A1.3), processing integrity (PI1.1-PI1.5), confidentiality (C1.1-C1.2), and privacy (P1 through P8). The earlier chapters on [Availability](../information-systems/availability.md), [Enterprise and Accounting Information Systems](../information-systems/enterprise-and-accounting-information-systems.md), and [Confidentiality and Privacy](../confidentiality-privacy-and-incident-response/confidentiality-and-privacy.md) describe these.

Each criterion comes with **points of focus** (revised in 2022): characteristics that are often relevant to the criterion, offered as guidance. They are not criteria themselves, and management need not address every point of focus for a criterion to be met.

In late 2026 the AICPA exposed proposed revisions to both the Trust Services Criteria and the SOC 2® description criteria, adding points of focus and guidance on AI and other newer technologies. They are only proposals, with comments due January 15, 2027, and even if adopted, the revised Trust Services Criteria would apply to engagements beginning on or after December 31, 2027. The exam References name the 2017 criteria with the 2022 points of focus, so study those.

:::tip[Exam Tip]

**Security is always in scope.** Because the common criteria are the criteria for security and also underlie every other category, a SOC 2® report always covers security. Availability, processing integrity, confidentiality, and privacy are added when they are relevant to the service organization's commitments.

:::

<MultipleChoice id="MCQ-ISC-00613">

Polar Inc.'s customers care mainly about whether its cloud accounting platform stays up, so Polar's management engages Honeycomb & Hollow LLP for a SOC 2® examination addressing the availability category. Management sees no need for the examination to address security. Which Trust Services Criteria apply?

- Criteria A1.1 to A1.3, without the common criteria
  > The availability criteria are additional specific criteria that build on the common criteria. They are never used alone.
- The common criteria, without criteria A1.1 to A1.3
  > The common criteria apply in every SOC 2® examination, but once availability is in scope, its additional criteria (capacity, environmental protections, backups and recovery infrastructure, and recovery testing) apply as well.
- [o] The common criteria together with criteria A1.1 to A1.3
  > A complete set of criteria for availability is all of the common criteria plus the availability criteria. Because the common criteria are the criteria for security, security is covered whether or not management wanted it.
- All of the criteria in the five Trust Services categories
  > The processing integrity, confidentiality, and privacy criteria apply only when those categories are in scope. Polar chose availability.

The Trust Services Criteria have two layers. The common criteria (CC1 through CC9) are the complete criteria for security and apply in every SOC 2® examination. The additional specific criteria apply only for the categories in scope: A1.1 to A1.3 for availability, PI1.1 to PI1.5 for processing integrity, C1.1 and C1.2 for confidentiality, and P1 through P8 for privacy. Polar's examination therefore uses the common criteria plus A1.1 to A1.3. Security cannot be left out, because the common criteria are both the security criteria and the foundation of every other category.

```drawing
id: FIG-ISC-00605
# Security comes along with every other category
text: Always in: Security: CC1 to CC9. Polar's choice: Availability: A1.1 to A1.3. Not in scope: PI1.1 to PI1.5; C1.1 and C1.2; P1 to P8.
buckets
- Always in ;; Security
  - __CC1 to CC9__
- Polar's choice ;; Availability
  - A1.1 to A1.3
- Not in scope
  - PI1.1 to PI1.5
  - C1.1 and C1.2
  - P1 to P8
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00614">

In Kodiak Corp.'s SOC 2® examination covering security, the service auditor maps each of Kodiak's controls to the Trust Services Criteria. Which of the following controls maps to the supplemental criteria (CC6 through CC9) rather than to a criterion that restates one of COSO's principles?

- [o] Each production change is tested and approved before it is deployed
  > Change management is criterion CC8, one of the supplemental criteria that add security detail COSO's principles do not spell out.
- The audit committee meets quarterly to oversee the system of internal control
  > Board oversight of internal control is one of COSO's control environment principles, restated in criterion CC1.2.
- Management assesses the potential for fraud when it identifies risks each year
  > Considering the potential for fraud is one of COSO's risk assessment principles, restated as criterion CC3.3.
- Internal audit performs separate evaluations of whether controls are functioning
  > Ongoing and separate evaluations are one of COSO's monitoring principles, restated as criterion CC4.1.

The common criteria have two parts. CC1 through CC5 restate COSO's 17 principles, grouped by COSO's five components: control environment (CC1), information and communication (CC2), risk assessment (CC3), monitoring activities (CC4), and control activities (CC5). CC6 through CC9 are supplemental criteria for logical and physical access (CC6), system operations (CC7), change management (CC8), and risk mitigation (CC9). Kodiak's change control maps to CC8; board oversight, the fraud risk assessment, and internal audit's separate evaluations map to criteria that restate COSO principles.

```drawing
id: FIG-ISC-00606
# Five groups restate COSO, and four add security detail
text: CC1 to CC5: From COSO: Audit committee oversight: CC1; Fraud risk assessment: CC3; Internal audit's work: CC4. CC6 to CC9: Supplemental: Change approval: CC8.
buckets
- CC1 to CC5 ;; From COSO
  - Audit committee oversight: CC1
  - Fraud risk assessment: CC3
  - Internal audit's work: CC4
- CC6 to CC9 ;; Supplemental
  - __Change approval: CC8__
```

</MultipleChoice>

### Matching Categories to Commitments {/* #matching-categories-to-commitments */}

<Picture name="promise-to-customers" />

Security is always in a SOC 2® examination, but management decides which of the other four categories to add. The guide is the service organization's commitments: management usually adds a category when it has made commitments to users about it and users want assurance on them. Each category asks its own question:

| Category | The Category Addresses Whether... |
|---|---|
| **Security** | Information and systems are protected against unauthorized access, unauthorized disclosure of information, and damage that could compromise them |
| **Availability** | Information and systems are available for operation and use to meet the entity's objectives |
| **Processing integrity** | System processing is complete, valid, accurate, timely, and authorized to meet the entity's objectives |
| **Confidentiality** | Information designated as confidential is protected to meet the entity's objectives |
| **Privacy** | Personal information is collected, used, retained, disclosed, and disposed of to meet the entity's objectives |

Two pairs are easy to mix up. Availability asks whether the system is up and can be used; processing integrity asks whether what it processes comes out complete, accurate, and on time. A system can be available all year and still post a payment twice. Confidentiality covers any information designated as confidential, such as a customer's business plans or financial records; privacy covers only personal information about individuals, and it adds matters such as notice, consent, and individuals' access to their data.

**Example:** **Polar Inc.** promises Polar Ledger customers 99.95% uptime, promises that bank transactions imported into their ledgers will be posted completely and accurately each day, and promises to keep each customer's financial data from anyone the customer has not authorized. Those commitments point to availability, processing integrity, and confidentiality, on top of security. Polar Ledger holds little personal information, so Polar leaves privacy out.

<MultipleChoice id="MCQ-ISC-00615">

Kingfisher Industries keeps backup copies of its hosting customers' databases, which hold the customers' contracts, pricing, and unreleased financial results. Its agreements commit Kingfisher to keep the backups from anyone a customer has not authorized and to destroy them within 30 days after a customer leaves. Kingfisher's SOC 2® examination will cover security. Which of the following other categories addresses these commitments?

- Availability
  > Availability asks whether information and systems are available for operation and use. Kingfisher's commitments are about who may see the backups and how they are destroyed.
- [o] Confidentiality
  > Confidentiality covers information designated as confidential, such as customers' contracts, pricing, and financial results, including identifying and maintaining it (C1.1) and disposing of it as committed (C1.2).
- Privacy
  > Privacy covers personal information about individuals. Contracts, pricing, and financial results are business information, so the commitments call for the confidentiality category.
- Processing integrity
  > Processing integrity asks whether system processing is complete, valid, accurate, timely, and authorized. Keeping backups from the wrong people and destroying them on schedule is a matter of protecting information, not of processing it correctly.

Security is always covered, and management adds the other categories that match its commitments. Each answers a different question: availability, whether systems are up and usable; processing integrity, whether processing is complete, valid, accurate, timely, and authorized; confidentiality, whether information designated as confidential is protected and disposed of as committed; and privacy, whether personal information about individuals is handled as committed. Kingfisher's commitments concern keeping customers' business information from unauthorized parties and destroying it on schedule, which is confidentiality.

</MultipleChoice>

---

## Management's Assertions {/* #managements-assertions */}

<Picture name="management-signs-assertion" />

Service organization management prepares the system description and gives the service auditor a **written assertion** about it and about its controls. The assertion is a precondition of the engagement: if management refuses to provide one, the service auditor withdraws from the engagement where law or regulation permits. The service auditor's opinion addresses the same matters as the assertion. The assertions differ by report type:

| Report | Management Asserts That... |
|---|---|
| **SOC 1® Type 1** | (a) The description fairly presents the system as designed and implemented **as of a date**; (b) the controls related to the control objectives were suitably designed as of that date to achieve those objectives |
| **SOC 1® Type 2** | (a) The description fairly presents the system as designed and implemented **throughout the period**; (b) the controls were suitably designed throughout the period; (c) the controls operated effectively throughout the period to achieve the control objectives |
| **SOC 2® Type 1** | (a) The description presents the system as designed and implemented **as of a date** in accordance with the description criteria; (b) the controls were suitably designed as of that date to provide reasonable assurance that the service commitments and system requirements would be achieved based on the applicable Trust Services Criteria |
| **SOC 2® Type 2** | (a) The description presents the system as designed and implemented **throughout the period** in accordance with the description criteria; (b) the controls were suitably designed throughout the period; (c) the controls operated effectively throughout the period to provide reasonable assurance that the service commitments and system requirements were achieved based on the applicable Trust Services Criteria |
| **SOC 3®** | The controls within the system were effective **throughout the period** to provide reasonable assurance that the service commitments and system requirements were achieved based on the applicable Trust Services Criteria |

Notice the pattern. A SOC 1® description must **fairly present** the system; a SOC 2® description must be **presented in accordance with the description criteria**. Type 1 assertions stop at design; Type 2 assertions add operating effectiveness. A SOC 3® report has no detailed description, so its assertion is a single statement about the effectiveness of controls over a period.

**Example:** An assertion reads, "The description is presented in accordance with the description criteria as of September 30, Year 2." The words "in accordance with the description criteria" belong to SOC 2®, and "as of" a single date belongs to Type 1. So this is a SOC 2® Type 1 engagement, and a reader learns nothing from it about whether the controls worked during the rest of the year. If management says that every word is true but will not sign, its oral assurance does not take the place of the assertion, and neither does a qualified opinion. The precondition is not met.

<MultipleChoice id="MCQ-ISC-00616">

Bear Co.'s management asserts that, as of June 30, Year 2, the description presents its system in accordance with the description criteria and the controls were suitably designed to achieve its service commitments and system requirements based on the applicable trust services criteria. For which of the following engagements is this assertion written?

- A SOC 1® Type 1 examination
  > A SOC 1® assertion says that the description fairly presents the system and that controls were suitably designed to achieve the control objectives. It does not refer to description criteria or trust services criteria.
- [o] A SOC 2® Type 1 examination
  > The references to the description criteria and the trust services criteria mark a SOC 2® assertion, and an assertion limited to design as of a single date marks Type 1.
- A SOC 2® Type 2 examination
  > A Type 2 assertion covers a period rather than a date and adds a third part: that the controls operated effectively throughout the period.
- A SOC 3® examination
  > A SOC 3® assertion is a single statement that controls were effective throughout a period. A SOC 3® report has no detailed description presented in accordance with the description criteria.

Two features identify an assertion. The wording identifies the kind of report: a SOC 1® description "fairly presents" the system and the controls achieve "control objectives," while a SOC 2® description is "presented in accordance with the description criteria" and the controls are measured against the trust services criteria. The time frame identifies the type: "as of" a date, with design only, is Type 1; "throughout the period," with operating effectiveness added, is Type 2. Bear Co.'s assertion uses the SOC 2® wording and stops at design as of June 30, Year 2.

```drawing
id: FIG-ISC-00607
# Two clues in the wording name the engagement
text: Questions in order. Does it name the description criteria? If no: SOC 1 or SOC 3. Does it stop at design, as of one date? If no: SOC 2 Type 2. At the end: SOC 2 Type 1.
stairs
- Does it name the // description criteria? | No > SOC 1 or SOC 3
- Does it stop at design, // as of one date? | No > SOC 2 Type 2
- (end) SOC 2 Type 1
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00617">

Bear Co. engages Honeycomb & Hollow LLP for a SOC 2® Type 2 examination. Bear Co.'s management prepares its system description but refuses to provide a written assertion, saying that the service auditor's opinion should be enough for its customers. Nothing in law or regulation prevents Honeycomb & Hollow from withdrawing. What should the service auditor do?

- Issue a qualified opinion because of the scope limitation
  > A qualified opinion is one possible result when management refuses some written representations. The assertion is a precondition of the engagement, so its absence is not handled by modifying the opinion.
- Draft the assertion for management and attach it to the report
  > The assertion is management's own statement about its description and controls. A service auditor who wrote it would be taking on management's responsibility.
- Rely on management's oral assurances in place of the assertion
  > The assertion must be written. Oral assurances do not meet the precondition.
- [o] Withdraw from the engagement where law or regulation permits
  > Management's written assertion is a precondition of the engagement. When management refuses to provide one, the service auditor withdraws where law or regulation permits.

Service organization management prepares the system description and gives the service auditor a written assertion about it and about its controls, and the service auditor's opinion addresses the same matters as that assertion. The assertion is a precondition of the engagement, not a piece of evidence that can be done without. Bear Co.'s refusal therefore leads the service auditor to withdraw, since nothing prevents it. The service auditor may not write the assertion for management or accept oral assurances instead.

</MultipleChoice>

### Accepting the Engagement {/* #accepting-the-engagement */}

<Picture name="checklist" />

Management's written assertion is one of several conditions the service auditor confirms before it accepts a SOC engagement. The AICPA attestation standards set out those engagement preconditions for both SOC 1® and SOC 2® examinations. The service auditor accepts only if:

- It has the competence and capabilities to perform the engagement, including the IT knowledge the system calls for.
- The criteria will be suitable and available to the report's users.
- It expects to have access to sufficient appropriate evidence.
- The scope of the engagement and the description will not be so limited that the report is unlikely to be useful to users.
- Management acknowledges and accepts its responsibilities: preparing the description and the assertion, having a reasonable basis for the assertion, selecting the criteria (and, in SOC 1®, specifying the control objectives), identifying the risks that threaten the objectives, designing and implementing the controls, providing access to all relevant information and unrestricted access to the personnel from whom the service auditor needs evidence, and providing written representations at the end.

If a condition is not met, the service auditor explains what is missing and declines unless management fixes it.

**Example:** **Bear Co.** asks Honeycomb & Hollow LLP for a SOC 1® report but wants it to cover only the printing of paper paychecks, which few of its employers use, and to leave out payroll calculation, tax withholding, and direct deposit. A report that narrow would tell user auditors almost nothing about the services that drive their clients' payroll expense, so Honeycomb & Hollow should decline unless Bear Co. broadens the scope.

The criteria can be the obstacle too. Suppose that Polar Inc. wants its controls measured against a checklist of its own, and will not let anyone outside the company see it. Readers of the report could not know what "effective" means, so the criteria are not available to them, whatever the checklist says. Polar Inc. has to use criteria that readers can get, such as the Trust Services Criteria, or the service auditor turns the engagement down.

Once the conditions are met, the service auditor and the client put the terms in writing, usually in an **engagement letter**. It states the objective and scope of the engagement, the criteria, the responsibilities of the service auditor and of management (including management's agreement to provide written representations at the end), and the inherent limitations of an examination. Agreeing on these points before the work starts prevents an argument later about what the report was supposed to cover.

<MultipleChoice id="MCQ-ISC-00618">

Kodiak Corp., which decides and pays medical claims for health insurers, asks Honeycomb & Hollow LLP for a SOC 1® Type 2 report whose only control objectives cover visitor sign-in at its headquarters and the formatting of statements it mails to insurers. Which of the following should Honeycomb & Hollow do?

- [o] Decline unless the objectives cover the claims services
  > A scope this narrow would make the report unlikely to be useful to user entities and their auditors, which is a reason not to accept. Broadening the objectives to the services that affect insurers' financial reporting would cure it.
- Accept, since management specifies the control objectives
  > Management does specify the control objectives in a SOC 1® engagement, but the service auditor accepts only if the scope and the description will not be so limited that the report is unlikely to be useful.
- Accept, and state the excluded services in the opinion
  > Describing what was left out does not make the report useful. The problem is the scope itself, which the service auditor considers before accepting.
- Accept, and restrict the report to Kodiak's management
  > A SOC 1® report is meant for user entities and their auditors. Restricting it to management would not make a report on visitor sign-in useful to the insurers whose financial reporting the claims services affect.

One condition for accepting a SOC 1® engagement is that the scope of the engagement and management's description will not be so limited that they are unlikely to be useful to user entities and their auditors. Management specifies the control objectives, but they must be reasonable in the circumstances, covering the services likely to be relevant to user entities' internal control over financial reporting. Visitor sign-in and statement formatting do not touch the claims decisions and payments that drive insurers' claims expense, so the service auditor should decline unless Kodiak broadens the objectives.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00619">

Polar Inc. asks Honeycomb & Hollow LLP to perform its SOC 2® Type 2 examination. Polar's CEO says that the firm may inspect any records but may not question or observe the system administrators, who operate most of the access and change controls. What should Honeycomb & Hollow do?

- Accept and rely on inspection of records in place of inquiry
  > Inquiry and observation of the people who run the controls are part of the evidence the service auditor needs, and management must agree in advance to unrestricted access to them. Inspection cannot make up for what the restriction removes.
- Accept and plan to qualify the opinion for the scope limitation
  > Management's agreement to give the service auditor access to the personnel it needs is a condition of accepting the engagement. Accepting with a known restriction and planning to qualify the opinion skips that condition.
- [o] Decline unless Polar grants access to its administrators
  > Providing unrestricted access to the personnel from whom the service auditor determines it needs evidence is one of the responsibilities management must accept before the engagement begins. Without that agreement, the service auditor declines.
- Accept if Polar's assertion discloses the restriction on access
  > Disclosing a restriction in the assertion does not remove it. The condition is management's agreement to provide access.

Before accepting a SOC engagement, the service auditor confirms that it has the competence to do the work, that the criteria are suitable and available, that it can obtain sufficient appropriate evidence, that the scope is not too limited to be useful, and that management accepts its responsibilities, including providing access to all relevant information and unrestricted access to the personnel from whom the service auditor determines it needs evidence. Polar's administrators operate the controls being examined, so asking them how the controls work and watching them work is part of that evidence. Honeycomb & Hollow should explain the requirement and decline unless Polar agrees.

</MultipleChoice>

---

## Independence {/* #independence */}

<Picture name="independence-fence" />

The service auditor must be **independent of the service organization**, under the AICPA Code of Professional Conduct. The service auditor does not need to be independent of each user entity. For subservice organizations, the answer depends on the reporting method: under the **inclusive method**, the subservice organization's controls are part of what the service auditor reports on, so the service auditor should be independent of it as well; under the **carve-out method**, its controls are excluded and independence from it is not required.

The usual threats to independence apply:

| Threat | Example in a SOC Engagement |
|---|---|
| **Self-review** | The firm helped design or implement the controls it is now examining |
| **Management participation** | The firm operates or monitors controls for the service organization |
| **Advocacy** | The firm promotes the service organization's services to prospective customers |
| **Familiarity** | Long, close relationships between the engagement team and service organization management |

**Example:** **Sloth Security** designed and set up **Polar Inc.**'s user access controls last year, and Polar Inc. now asks Sloth Security to perform its SOC 2® examination. Sloth Security would be examining its own work (a self-review threat), and designing an attest client's controls is a management responsibility. Sloth Security should not accept the examination.

<MultipleChoice id="MCQ-ISC-00620">

Last year, Honeycomb & Hollow LLP designed and implemented physical access controls at Kingfisher Industries, a subservice organization that hosts Bear Co.'s payroll servers. The firm, which is independent of Bear Co., is now asked to perform Bear Co.'s SOC 2® Type 2 examination. Under which approach could the firm accept the engagement?

- [o] If Bear Co. presents Kingfisher using the carve-out method
  > Under the carve-out method, Kingfisher's controls are excluded from the examination and not tested, so Honeycomb & Hollow would not evaluate its own work, and independence from Kingfisher is not required.
- If Bear Co. presents Kingfisher using the inclusive method
  > Under the inclusive method, Kingfisher's controls are part of the subject matter and are tested, so Honeycomb & Hollow should be independent of Kingfisher. Testing physical access controls it designed would be a self-review threat.
- Under either method, since Bear Co. is its only attest client
  > This overlooks the inclusive method, which brings the subservice organization's controls into the examination and calls for independence from it as well.
- Under neither method, since Kingfisher's controls are needed
  > Kingfisher's controls being necessary is what makes it a subservice organization, but independence from it matters only when its controls are included in the examination.

The service auditor must be independent of the service organization, here Bear Co. Independence from a subservice organization depends on how it is presented. Under the inclusive method, its controls are part of what the service auditor examines and reports on, and its management provides an assertion, so the service auditor should be independent of it; testing controls the firm itself designed would mean reviewing its own work. Under the carve-out method, those controls are excluded and listed as complementary subservice organization controls, so independence from Kingfisher is not required. Honeycomb & Hollow can accept only if Kingfisher is carved out.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00621">

Honeycomb & Hollow LLP has been asked to perform Bear Co.'s SOC 2® Type 2 examination for Year 2. Bear Co. presents its only subservice organization by the carve-out method. Which of the following would impair Honeycomb & Hollow's independence for the engagement?

- A partner on the engagement team owns shares of Grizzly Inc., one of Bear Co.'s user entities
  > The service auditor must be independent of the service organization, not of each user entity, so an interest in Grizzly does not impair independence for Bear Co.'s examination.
- Honeycomb & Hollow also audits the financial statements of Grizzly Inc., a user entity
  > Auditing a user entity does not involve the firm in Bear Co.'s controls, and independence from user entities is not required.
- [o] During Year 2, Honeycomb & Hollow staff monitored Bear Co.'s security alerts as a control
  > Operating or monitoring a control for an attest client is a management responsibility, and the firm would then be testing its own work. Independence is impaired.
- Honeycomb & Hollow told management whether a vendor is a subservice organization
  > Answering management's questions, while management decides and prepares its own description, is not a management responsibility and does not impair independence.

The service auditor must be independent of the service organization, here Bear Co., under the AICPA Code of Professional Conduct. It need not be independent of user entities, so an engagement partner's shares in Grizzly or an audit of Grizzly's financial statements does not impair it, and it needs to be independent of a subservice organization only under the inclusive method. Within Bear Co., operating a control such as monitoring security alerts is a management responsibility: it creates management participation and self-review threats, and performing management responsibilities for an attest client impairs independence whatever the safeguards.

</MultipleChoice>

### Readiness Assessments {/* #readiness-assessments */}

<Picture name="gym-training" />

Before a first SOC 2® examination, many service organizations hire a CPA firm for a **readiness assessment**: the firm compares the organization's controls with the Trust Services Criteria, points out gaps, and recommends fixes. It is an advisory service, not an attest engagement, so it ends in findings for management, not an opinion for users. A firm can perform the readiness assessment and later the examination for the same client, but only if the readiness work does not impair its independence.

The AICPA Code's general requirements for nonattest services set the conditions. The firm must not assume any management responsibility, such as deciding which controls to adopt, designing or implementing them, or operating them. And the firm must be satisfied that management will:

- Assume all management responsibilities.
- Oversee the service, through an individual, preferably in senior management, with suitable skill, knowledge, or experience.
- Evaluate the adequacy and results of the service.
- Accept responsibility for the results.

The firm also documents its understanding with the client: the objectives of the service, the work to be performed, management's acceptance of its responsibilities, and the firm's responsibilities.

**Example:** Honeycomb & Hollow LLP performs a readiness assessment for **Polar Inc.** and finds that new employees receive access without any documented approval (criterion CC6.2). It recommends an approval step. Polar's security director, who oversees the assessment, decides on a ticket-based approval, and Polar's engineers build it. Honeycomb & Hollow can then perform the examination. Had the firm configured the approval workflow itself, it would be examining its own work, and its independence would be impaired.

Two shortcuts do not help. A different team in the same firm could not perform the examination, because independence is judged for the firm as a whole. And telling the report's readers what the firm built does not restore it. The person who oversees the service also has to be a real choice: Polar's security director can judge whether a recommendation makes sense, while a new assistant with no background in security cannot. That person does not need to be able to do the firm's work, only to understand it well enough to evaluate it.

<MultipleChoice id="MCQ-ISC-00622">

In a readiness assessment against the Trust Services Criteria, Honeycomb & Hollow LLP finds that no one at Kodiak Corp. reviews changes to firewall rules. The firm will perform Kodiak's first SOC 2® Type 2 examination next year. Which of the following arrangements for closing the gap would allow the firm to remain independent?

- The firm writes and installs a firewall review procedure for Kodiak
  > Designing and implementing a control is a management responsibility. A firm that did so would later be examining its own work, and its independence would be impaired.
- [o] Kodiak's IT director oversees the work and decides on every fix
  > The general requirements for nonattest services are met when management assumes all management responsibilities and designates a qualified individual to oversee the service, evaluate it, and accept responsibility for the results. Deciding on each fix stays with Kodiak.
- The firm's consulting staff, not its audit team, designs the fix
  > Independence rules apply to the firm, not only to the engagement team. Designing a control is a management responsibility whichever staff do it.
- Kodiak's description discloses that the firm designed the review
  > Disclosure does not cure an impairment. Designing the control would still be a management responsibility performed for an attest client.

A firm may perform a readiness assessment for a client and later examine it, but only if the readiness work meets the AICPA Code's general requirements for nonattest services. The firm must not assume management responsibilities, such as designing, implementing, or operating controls. Management must assume all management responsibilities, designate an individual with suitable skill, knowledge, or experience to oversee the service, evaluate its adequacy and results, and accept responsibility for the results, and the firm documents that understanding. Honeycomb & Hollow can recommend a review of firewall rule changes; Kodiak's IT director decides what to adopt, and Kodiak puts it in place.

```drawing
id: FIG-ISC-00608
# The firm may point out the gap but not close it
text: Honeycomb & Hollow may: Compare controls with the criteria; Point out the gap; Recommend a review of changes. Kodiak must: Decide what to adopt; Put it in place; Accept responsibility for it.
buckets
- Honeycomb & Hollow may
  - Compare controls with the criteria
  - Point out the gap
  - Recommend a review of changes
- Kodiak must
  - __Decide what to adopt__
  - Put it in place
  - Accept responsibility for it
```

</MultipleChoice>

---

## Materiality {/* #materiality */}

<Picture name="scale" />

In a SOC engagement, materiality relates to the **subject matter**, meaning the system description and the controls, not to the financial statements of any user entity. The service auditor asks whether a misstatement or omission in the description, or a control deficiency or deviation, would matter to the decisions of the report's users. Because much of a SOC subject matter cannot be measured in dollars, **qualitative** factors carry great weight; the AICPA's guidance on materiality for subject matters that cannot be quantitatively measured is part of the exam References.

| Aspect | SOC 1® | SOC 2® |
|---|---|---|
| **What is evaluated** | Fair presentation of the description and the design and operation of controls to achieve the control objectives | Presentation of the description in accordance with the description criteria and the design and operation of controls to meet the applicable Trust Services Criteria |
| **Whose decisions** | User entities and user auditors assessing ICFR | User entities and other specified users relying on the system's security, availability, and so on |
| **Qualitative factors** | The nature of the control objective, the importance of the transactions processed to user entities' financial reporting, whether a deviation was intentional | The nature of the criterion, the sensitivity of the data, the effect on users, whether a deviation was intentional, whether an omitted item (such as a system incident) would mislead |
| **Quantitative factors** | Tolerable rates of deviation in tests of operating effectiveness; the volume and dollar value of transactions affected | Tolerable rates of deviation in tests of operating effectiveness |

Qualitative judgment can make a small number decisive. A single instance of an administrator account left active after its owner left might be material in a SOC 2® engagement even though no dollar amount is involved.

**Example:** **Polar Inc.** encrypts every file before it sends the file to anyone outside the company. In a SOC 2® Type 2 examination, the service auditor tests 50 such files against a tolerable deviation rate of 5%.

- **Count:** 49 files were encrypted and 1 was not, a rate of 2% (1 of 50), which is under the 5% that the service auditor could accept.
- **What it was:** the one file held a customer's payroll, with the bank account of every employee, and somebody in a hurry had skipped the step on purpose.
- **Conclusion:** by the count alone, the control passes. But the data is sensitive, the people it could hurt are many, and the deviation was intentional. So the service auditor may judge this one deviation **material**, even if nobody else ever opened the file.

Either way, the deviation is listed with the results of the tests.

<MultipleChoice id="MCQ-ISC-00623">

Honeycomb & Hollow LLP is planning Bear Co.'s SOC 1® Type 2 examination of its payroll system. Bear Co. processes payroll for 640 employers, the largest of which pays \$90 million in wages each year. In planning and performing the examination, the service auditor considers materiality with respect to which of the following?

- The financial statements of Bear Co.'s largest user entity
  > The report serves all of Bear Co.'s user entities and their auditors, so materiality is not set by reference to any one user entity's financial statements, however large.
- [o] The system description and the controls it states
  > In a SOC engagement, materiality relates to the subject matter: the fair presentation of the description and the design and operating effectiveness of the controls that achieve the control objectives.
- The combined financial statements of all 640 user entities
  > No set of financial statements is the subject matter. Combining user entities' statements would not show whether the description or the controls could mislead users.
- Bear Co.'s own financial statements and its payroll revenue
  > Bear Co.'s financial statements are the subject of its own audit, not of the SOC 1® examination, which reports on the system it uses to serve user entities.

In a SOC engagement, materiality relates to the information being reported on, not to the financial statements of any user entity or of the service organization. The service auditor asks whether a misstatement or omission in the description, or a deficiency or deviation in the controls, would influence the decisions of the report's users. In SOC 1® some quantitative factors apply, such as tolerable rates of deviation and the volume and dollar value of the transactions affected, but qualitative factors carry great weight. The \$90 million of wages shows how much the service matters to one user entity; it is not a base for materiality.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00624">

Honeycomb & Hollow LLP is planning Polar Inc.'s SOC 2® Type 2 examination, which covers security and confidentiality. Polar's platform holds confidential business data for 1,850 customers. In considering materiality for the engagement, which of the following is a quantitative factor?

- The sensitivity of the data the system processes
  > The sensitivity of the data is a qualitative factor: it bears on how much a deviation would matter to users, but it is not measured in numbers.
- [o] Tolerable rates of deviation in tests of controls
  > Tolerable rates of deviation in tests of operating effectiveness are the quantitative factor in a SOC 2® engagement.
- The volume and dollar value of the transactions affected
  > The volume and dollar value of transactions are quantitative factors in a SOC 1® engagement, which concerns user entities' financial reporting. In SOC 2®, the quantitative factor is tolerable rates of deviation.
- Whether a deviation in a control was intentional
  > Whether a deviation was intentional is a qualitative factor, in both SOC 1® and SOC 2® engagements.

In a SOC engagement, materiality relates to the description and the controls, and because much of the subject matter cannot be measured in dollars, qualitative factors carry great weight. In SOC 2®, those include the nature of the criterion, the sensitivity of the data, the effect on users, whether a deviation was intentional, and whether an omitted item would mislead. The quantitative factor is the tolerable rate of deviation in tests of operating effectiveness. SOC 1® adds the volume and dollar value of the transactions affected, since its subject is controls relevant to financial reporting.

</MultipleChoice>

---

## Risk Assessment {/* #risk-assessment */}

**The service organization's risk assessment.** Management must identify the risks that threaten its objectives (the control objectives in SOC 1®, or the service commitments and system requirements in SOC 2®) and design controls to address them. In SOC 1®, management's identification of those risks is one of the criteria for deciding whether controls are suitably designed. In SOC 2®, the risk assessment is itself evaluated under the common criteria (CC3): specifying objectives, identifying and analyzing risks, considering fraud, and assessing significant changes.

**The service auditor's risk assessment.** The service auditor obtains an understanding of the service organization's system and its environment, then assesses the risks that the description is not presented as required and that controls were not suitably designed or did not operate effectively. Those risks drive the nature, timing, and extent of testing. Among other things, the service auditor considers:

- How complex the system is and how much it relies on IT and automated controls.
- Significant changes to the system or controls during the period.
- Deviations and other problems reported in prior SOC reports.
- The work of the service organization's internal audit function.
- **Fraud risk**, such as the risk that management misstates the description or that personnel override or circumvent controls.

**Example:** In planning **Polar Inc.**'s SOC 2® Type 2 examination, the service auditor learns that Polar moved its customer database to a new platform in May and that Polar's internal audit function tested the backup controls during the year. The platform move raises the risk for the controls it touched, so the service auditor plans more extensive tests of database access and change controls, covering the months before and after the move. Internal audit's testing does not replace the service auditor's own tests of the backup controls, but the service auditor may consider it in deciding how extensive those tests need to be.

<MultipleChoice id="MCQ-ISC-00625">

Bear Co.'s SOC 1® Type 2 description states a control objective that changes to the payroll master file are authorized. The service auditor learns that Bear Co.'s management never identified the risks that threaten that objective; its controls were carried over unchanged from a prior system. Which of the following matters does this most directly affect?

- [o] Whether the controls are suitably designed for the objective
  > In a SOC 1® engagement, management's identification of the risks that threaten a control objective is one of the criteria for deciding whether the controls are suitably designed to achieve it.
- Whether criterion CC3.2 on identifying and analyzing risk is met
  > The common criteria, including CC3 on risk assessment, are the criteria in a SOC 2® engagement. They are not the criteria for a SOC 1® engagement.
- Whether the controls operated effectively throughout the period
  > Operating effectiveness asks whether controls operated as designed during the period. Whether they address the right risks is a question of design.
- Whether the control objectives are reasonable in the circumstances
  > Reasonableness asks whether management's objectives cover the services that matter to user entities' financial reporting. The master file objective does; the gap is in identifying the risks to it.

The service organization's risk assessment matters in both kinds of engagement, but it enters the evaluation differently. In SOC 1®, management must identify the risks that threaten the control objectives, and that identification is one of the criteria for suitability of design: the service auditor judges whether the controls, operating as described, would keep those risks from preventing the objectives from being achieved. In SOC 2®, the risk assessment is itself evaluated under the common criteria on risk assessment (CC3). Bear Co.'s gap therefore goes to the design of the master file controls.

```drawing
id: FIG-ISC-00609
# Nobody asked what could go wrong
text: A timeline. Objective: Changes to the master file are authorized. Risks: Never identified. Controls: Carried over from the prior system.
timeline 0..2
- 0 w=420 Objective ;; Changes to the // master file are authorized
- 1 w=420 __Risks__ ;; Never identified
- 2 w=420 Controls ;; Carried over from // the prior system
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00626">

Honeycomb & Hollow LLP is planning Polar Inc.'s SOC 2® Type 2 examination for Year 2 and assessing the risk that Polar's change management controls did not operate effectively. Which of the following findings would most likely lead the service auditor to increase its testing of those controls?

- Polar's internal audit function tested the controls during Year 2 and found no deviations
  > Competent, objective work by internal audit can help the service auditor plan its own procedures. It does not raise the risk that the controls failed.
- The change management controls are unchanged since Polar's Year 1 examination
  > Stable controls point to lower risk, not higher. They still need testing for the whole period, but stability is no reason to expand that testing.
- The controls are automated, and the general IT controls over them were effective
  > Automated controls protected by effective general IT controls operate consistently, which lowers the risk of deviations.
- [o] Polar's Year 1 SOC 2® report listed several deviations in the same controls
  > Deviations reported in a prior SOC report signal a higher risk that the controls did not operate effectively, so the service auditor responds with more extensive testing.

The service auditor's risk assessment drives the nature, timing, and extent of its tests. Factors that raise the risk that controls did not operate effectively include a complex system that relies heavily on IT, significant changes to the system or controls during the period, deviations and other problems reported in prior SOC reports, and fraud risk. Internal audit's work, automated controls with effective general IT controls, and controls that have not changed point the other way. Deviations in the same controls last year are the clearest signal here.

</MultipleChoice>

---

## Subservice Organizations {/* #subservice-organizations */}

<Picture name="company-behind-company" />

A **subservice organization** is a vendor used by the service organization whose controls are necessary, together with the service organization's own controls, to achieve the control objectives (SOC 1®) or the service commitments and system requirements (SOC 2®). Not every vendor qualifies. A vendor is a subservice organization when:

1. It performs services that are **part of the service organization's system** provided to user entities; and
2. Its **controls are necessary**, in combination with the service organization's controls, for the objectives to be achieved.

If the service organization's own controls over the vendor's work, such as reviewing every output the vendor produces, are enough to achieve the objectives by themselves, the vendor is not a subservice organization.

**Example:** **Bear Co.** processes payroll for hundreds of small businesses. All of its payroll data is stored and processed on servers in **Kingfisher Industries**' data center, and Kingfisher's physical access and environmental controls are needed to protect that data. Kingfisher is a subservice organization. Bear Co.'s office cleaning company is not, because nothing it does is part of the payroll system.

<MultipleChoice id="MCQ-ISC-00627">

Bear Co., a payroll processor, is preparing for a SOC 1® Type 2 examination of its payroll system. Which of the following vendors is most likely a subservice organization?

- A cleaning company that services Bear Co.'s offices each night
  > Nothing the cleaning company does is part of the payroll system provided to user entities, so it fails the first condition.
- A law firm that drafts the service agreements Bear Co. signs with clients
  > Drafting contracts supports Bear Co.'s business but is not part of the payroll services it provides to user entities, and no control objective depends on the law firm's controls.
- [o] A data center operator that hosts and secures the payroll servers
  > Hosting is part of the payroll system, and the operator's physical access and environmental controls are needed, together with Bear Co.'s own controls, to protect the system and its data. Both conditions are met.
- A data entry firm whose every batch Bear Co. reconciles to client control totals
  > The firm's work is part of the system, but Bear Co.'s own reconciliation of every batch achieves the input objectives without relying on the firm's controls, so the firm is not a subservice organization.

A vendor is a subservice organization only when both conditions are met: it performs services that are part of the system the service organization provides to user entities, and its controls are necessary, together with the service organization's, to achieve the control objectives (SOC 1®) or the service commitments and system requirements (SOC 2®). The cleaning company and the law firm fail the first condition. The data entry firm meets the first but fails the second, because Bear Co.'s own controls over its output are enough. The data center operator meets both, so Bear Co.'s description must present it by the inclusive or the carve-out method.

```drawing
id: FIG-ISC-00610
# Two tests make a vendor a subservice organization
text: Questions in order. Is its work part of the payroll system? If no: Cleaning company, law firm. Are its controls needed with Bear Co.'s own? If no: Data entry firm. At the end: Data center operator.
fork
- Is its work part of the payroll system? | No > Cleaning company, law firm
- Are its controls needed with Bear Co.'s own? | No > Data entry firm
- (end) Data center operator
```

</MultipleChoice>

### Inclusive and Carve-Out Methods {/* #inclusive-and-carve-out-methods */}

Management chooses one of two ways to present each subservice organization:

| Feature | Inclusive Method | Carve-Out Method |
|---|---|---|
| **Scope** | The subservice organization's relevant controls are **included** | The subservice organization's controls are **excluded** |
| **System description** | Describes the subservice organization's relevant services, system components, and controls | Describes the nature of the services it provides and lists the **complementary subservice organization controls (CSOCs)** the service organization assumes it performs |
| **Testing** | The service auditor tests the subservice organization's controls | The service auditor does not test them, but does test the service organization's own controls for monitoring the subservice organization |
| **Assertions** | Subservice organization management also provides a written assertion | Only service organization management asserts |
| **Independence** | The service auditor should be independent of the subservice organization | Not required |

<Picture name="signing" />

The inclusive method gives users one report that covers the whole chain, but it requires the subservice organization to cooperate: to allow testing, to provide an assertion, and to accept the service auditor's access. Large providers such as major cloud hosts rarely agree, so the **carve-out method** is far more common in practice. Users of a carve-out report then obtain assurance about the subservice organization separately, usually from its own SOC report. The inclusive method is most practical when the subservice organization is closely related to the service organization, such as another member of the same corporate group, and agrees to take part.

**Example:** If **Bear Co.** carves out **Kingfisher Industries**, Bear Co.'s description identifies Kingfisher, describes the hosting services it provides, and lists the CSOCs it assumes Kingfisher performs, such as restricting physical access to the data center and protecting servers against fire and power loss. The service auditor does not test those controls. It does test Bear Co.'s own controls over Kingfisher, such as Bear Co.'s annual review of Kingfisher's SOC 2® report.

Bear Co.'s review also has to look at dates. If Kingfisher's Type 2 report ends on September 30 and Bear Co.'s period runs to December 31, three months are not covered. Bear Co. can ask Kingfisher's management for a **bridge letter**, which says whether anything important has changed since the report's period ended. Nobody has examined that statement, so it is weaker evidence than the report, and the longer the gap, the less it is worth. [Monitoring a Subservice Organization](./the-system-description.md#monitoring-a-subservice-organization) describes what else Bear Co. can do, such as visit the data center or meet regularly with the people who run it.

```drawing
id: FIG-ISC-00129
# Where the service auditor's tests stop
text: Three parties: the service auditor, Bear Co., and a vendor that Bear Co. relies on. Under the inclusive method, the service auditor tests the controls of both Bear Co. and the vendor. Under the carve-out method, the service auditor tests only Bear Co., including how Bear Co. reviews the vendor's own SOC report.
svg h=520
<picture name="it-auditor-at-rack" x="480" y="200" width="250" height="200" /><picture name="office" x="960" y="200" width="250" height="200" /><picture name="servers" x="1440" y="200" width="250" height="200" />
<text x="480" y="254" text-anchor="middle" font-weight="500">Service auditor</text><text x="960" y="254" text-anchor="middle" font-weight="500">Bear Co.</text><text x="1440" y="254" text-anchor="middle" font-weight="500">Its vendor</text>
<text x="0" y="353">Inclusive</text><arrow x="480" y="300" width="960" class="green" text="The auditor tests both" />
<text x="0" y="473">Carve-out</text><arrow x="480" y="420" width="470" class="green" text="Tests Bear Co." /><arrow x="970" y="420" width="470" class="gray" text="Reviews its report" />
[phone]
svg h=690 w=760
<picture name="it-auditor-at-rack" x="120" y="160" width="200" height="160" /><picture name="office" x="380" y="160" width="200" height="160" /><picture name="servers" x="640" y="160" width="200" height="160" />
<text x="120" y="212" text-anchor="middle" font-weight="500">Auditor</text><text x="380" y="212" text-anchor="middle" font-weight="500">Bear Co.</text><text x="640" y="212" text-anchor="middle" font-weight="500">Its vendor</text>
<text x="0" y="306">Inclusive: tests both</text><arrow x="120" y="332" width="520" class="green" />
<text x="0" y="480">Carve-out: tests Bear Co., which</text><text x="0" y="526">reviews its vendor's own report</text><arrow x="120" y="552" width="252" class="green" /><arrow x="388" y="552" width="252" class="gray" />
```

:::tip[Exam Tip]

**Inclusive = included** in scope and tested. **Carve-out = cut out**: the subservice organization's controls are excluded and listed as CSOCs. Only the inclusive method requires the service auditor to be independent of the subservice organization.

:::

<MultipleChoice id="MCQ-ISC-00628">

Bear Co. is preparing for its first SOC 2® Type 2 examination and must decide how to present each of its subservice organizations. Which of the following circumstances would most likely lead Bear Co. to present a subservice organization by the inclusive method?

- The subservice organization is a large cloud host with its own SOC 2® report
  > A large cloud host rarely agrees to be tested in a customer's examination, and its own SOC 2® report gives users separate assurance. That points to the carve-out method.
- The subservice organization's management declines to provide a written assertion
  > The inclusive method requires an assertion from subservice organization management. Without one, Bear Co. must use the carve-out method.
- [o] The subservice organization is Bear Co.'s affiliate and agrees to be tested
  > The inclusive method needs the subservice organization to cooperate: to allow testing and access, and to provide its own assertion. An affiliate in the same group that agrees is the typical case.
- The subservice organization's controls are not necessary to meet the commitments
  > A vendor whose controls are not necessary is not a subservice organization at all, so neither method applies to it.

Management chooses the method for each subservice organization. The inclusive method gives users one report covering the whole chain, but it depends on the subservice organization's cooperation: its controls are described and tested, its management provides a written assertion and representations, and the service auditor must be independent of it. That is most practical with a related company that agrees to take part. The carve-out method fits a vendor that will not participate, such as a large cloud host, whose own SOC report gives users separate assurance.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00629">

Bear Co. presents Kingfisher Industries, which hosts its payroll servers, by the carve-out method in its SOC 2® Type 2 examination. Bear Co.'s description lists complementary subservice organization controls (CSOCs) for Kingfisher's physical access and environmental protections. Which of the following will the service auditor test?

- Kingfisher's controls restricting physical access to the data center
  > Under the carve-out method, Kingfisher's controls are excluded from the examination. They are listed as CSOCs but not tested.
- [o] Bear Co.'s review of exceptions in Kingfisher's SOC 2® report
  > The service auditor tests the service organization's own controls for monitoring the subservice organization, such as Bear Co.'s review of Kingfisher's report and follow-up of the exceptions in it.
- Kingfisher's environmental protections against fire and power loss
  > These are CSOCs too. The carve-out method excludes them from testing, and users look to Kingfisher's own report for assurance about them.
- Kingfisher's CSOCs, through inquiry of its data center manager
  > Carved-out controls are not tested at all, by inquiry or by any other procedure. Inquiry alone would not be enough to test a control in any case.

Under the carve-out method, the subservice organization's controls are excluded from the examination. Bear Co.'s description identifies Kingfisher, describes the services it provides, and lists the CSOCs that Bear Co. assumes it performs, but the service auditor does not test them by any means. What it does test are Bear Co.'s own controls for monitoring Kingfisher, such as reviewing Kingfisher's SOC 2® report and following up on its exceptions, because those controls are part of Bear Co.'s system.

</MultipleChoice>

### Choosing and Changing the Method {/* #choosing-and-changing-the-method */}

<Picture name="include-or-leave-out" />

Management chooses the method for each subservice organization separately, so one report can use both. A service organization might carve out a large cloud host that will not take part and present an affiliate that agrees to be tested by the inclusive method. The description then makes clear which subservice organizations are carved out, with their CSOCs, and which are included, with their controls, and the service auditor's report follows the same split.

Once the engagement is under way, the method is not a tool for managing the opinion. The service auditor agrees to a change in the terms of an engagement only if there is a reasonable justification for it, such as a change in circumstances that affects users' needs. The AICPA's guidance gives examples of requests that lack one: dropping a control objective because the opinion on it would likely be modified, and switching a subservice organization from the inclusive to the carve-out method to keep deviations found there out of the report. If management will not let the original engagement continue, the service auditor withdraws where law or regulation permits and considers whether it must report the circumstances to anyone.

**Example:** **Bear Co.** carves out Kingfisher Industries and presents its affiliate **Cub Co.**, which prints and mails pay stubs, by the inclusive method. In November, Honeycomb & Hollow LLP finds deviations in Cub Co.'s access controls, and Bear Co. asks to switch Cub Co. to the carve-out method. Nothing else about the arrangement has changed, so the request has no reasonable justification, and Honeycomb & Hollow does not agree to it.

<MultipleChoice id="MCQ-ISC-00630">

Polar Inc.'s cloud host, which has its own SOC 2® report, will not allow testing of its controls for Polar's SOC 2® Type 2 examination. Polar's subsidiary, Polar Ltd., agrees to be tested and to provide a written assertion, and Polar wants its controls covered. How should Polar present these two subservice organizations?

- [o] Carve out the host and include the subsidiary
  > Each subservice organization gets its own method. The host's refusal to take part calls for the carve-out method, and the cooperating subsidiary can be included, as Polar wants.
- Carve out both, since one report must use one method
  > Management chooses the method for each subservice organization separately, so one report can use both. Carving out both would be allowed, but it would leave out the subsidiary's controls, which Polar wants its report to cover.
- Include both, since the subsidiary agrees to be tested
  > The inclusive method needs each subservice organization's cooperation. The cloud host will not allow testing or provide an assertion, so it cannot be included.
- Neither, until the cloud host agrees to be tested
  > A subservice organization that will not take part is simply carved out. Its refusal does not stop the examination.

Management chooses the inclusive or carve-out method for each subservice organization, and one report can use both. The inclusive method requires the subservice organization to cooperate: to allow its controls to be tested, to provide a written assertion and representations, and to accept the service auditor's access. Polar Ltd. agrees, so it can be included, which puts its controls in the report as Polar wants; carving it out too would be allowed but would leave them out. The cloud host will not take part, so it is carved out: the description identifies it, describes its services, and lists the CSOCs, and users look to the host's own SOC 2® report for assurance about it.

```drawing
id: FIG-ISC-00611
# One report can use both methods
text: A table. Lets its controls be tested, Cloud host: No; Polar Ltd.: Yes. Gives a written assertion, Cloud host: No; Polar Ltd.: Yes. Where users find its controls, Cloud host: In its own SOC 2 report; Polar Ltd.: In Polar's report. Method, Cloud host: Carve out; Polar Ltd.: Include.
table | Cloud host | Polar Ltd.
- Lets its controls be tested | No | Yes
- Gives a written assertion | No | Yes
- Where users find its controls | In its own // SOC 2 report | In Polar's // report
- (total) Method | __Carve out__ | __Include__
[phone]
table | Cloud host | Polar Ltd.
- Can be tested | No | Yes
- Gives an assertion | No | Yes
- Its controls are in | Its own report | Polar's report
- (total) Method | __Carve out__ | __Include__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00631">

During Bear Co.'s SOC 1® Type 2 examination, Honeycomb & Hollow LLP finds deviations in the controls over timely payroll tax deposits. Expecting a qualified opinion on that control objective, Bear Co. asks to remove it from the description and from the engagement. How should the service auditor respond?

- Agree, since management specifies the control objectives in SOC 1®
  > Management does specify the control objectives, but once the engagement is under way a change in its terms needs a reasonable justification, and avoiding a modified opinion is not one.
- Agree, if Bear Co. revises its assertion to match the narrower scope
  > A revised assertion would match the narrower scope, but it would not supply a reasonable justification for the change.
- [o] Decline the change, since it lacks a reasonable justification
  > Excluding a control objective because the opinion on it would likely be modified is a standard example of a change without a reasonable justification.
- Agree, and describe the removed objective in other information
  > Other information is not covered by the opinion, so moving the objective there would still keep the deviations out of the opinion. It does not justify the change.

A change in the terms of an engagement needs a reasonable justification, such as a change in circumstances that affects users' needs. A request to exclude a control objective because the opinion on it would likely be modified has none; neither has a request to switch a subservice organization from the inclusive to the carve-out method to keep deviations out of the report. Honeycomb & Hollow should not agree to the change. If Bear Co. will not let the original engagement continue, the service auditor withdraws where law or regulation permits and considers whether it must report the circumstances to others.

</MultipleChoice>

---

## Service Commitments and System Requirements {/* #service-commitments-and-system-requirements */}

<Picture name="system-setup" />

In a SOC 2® engagement, the service organization's objectives are expressed as its **service commitments and system requirements**:

- **Service commitments** are declarations service organization management makes to user entities and others about the system: in contracts, service level agreements, or published statements such as a security practices statement. A promise of 99.95% uptime is a service commitment.
- **System requirements** are specifications about how the system should function to meet those commitments, to meet commitments to vendors and business partners, to comply with laws and regulations, and to achieve the organization's other relevant objectives. They are set in policies, procedures, and system designs.

The Trust Services Criteria refer throughout to the "entity's objectives." In a SOC 2® engagement, those objectives are achieving the service commitments and system requirements, so every criterion is evaluated against them.

**Example:** **Polar Inc.** runs a cloud accounting platform and promises customers 99.95% uptime (a service commitment). To meet it, Polar Inc. requires redundant data centers, automatic failover, and round-the-clock monitoring (system requirements). A SOC 2® engagement covering availability evaluates whether Polar Inc.'s controls provide reasonable assurance of achieving that commitment, using criteria A1.1-A1.3 and the common criteria.

<MultipleChoice id="MCQ-ISC-00632">

Polar Inc. documents each of the following about its Polar Ledger platform. Which of them is a system requirement rather than a service commitment?

- A promise in the published service level agreement of 99.95% monthly uptime
  > A declaration made to user entities in a service level agreement is a service commitment.
- A statement in Polar's published security practices that customer data is encrypted
  > A published statement to customers about the system, such as a security practices statement, is a service commitment.
- A clause in the subscription agreement to report breaches within 72 hours
  > A promise made to user entities in a contract is a service commitment.
- [o] An internal policy that every database be replicated to a second data center
  > A specification in Polar's own policies of how the system must work in order to meet its commitments is a system requirement.

Service commitments are declarations that management makes to user entities and others about the system, in contracts, service level agreements, or published statements. System requirements are specifications, set in policies, procedures, and system designs, of how the system should function to meet those commitments, to meet commitments to vendors and business partners, to comply with laws and regulations, and to achieve other objectives. In a SOC 2® engagement, achieving both is what the Trust Services Criteria call the entity's objectives. The uptime promise, the encryption statement, and the breach notice clause are commitments; replicating every database is part of how Polar meets them.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00633">

Polar Inc.'s SOC 2® Type 2 examination covers security and availability. Criterion A1.2 asks whether Polar manages its environmental protections, data backup processes, and recovery infrastructure "to meet its objectives." In this engagement, what are Polar's objectives?

- [o] Achieving its service commitments and system requirements
  > In a SOC 2® engagement, the entity's objectives that the Trust Services Criteria refer to are achieving the service commitments and system requirements, so every criterion is evaluated against them.
- The control objectives management specifies in its description
  > Control objectives specified by management are the criteria in a SOC 1® engagement, which addresses controls relevant to user entities' financial reporting.
- Its objectives for reliable financial reporting
  > Financial reporting objectives belong to SOC 1® engagements and financial statement audits, not to availability in a SOC 2® engagement.
- The objectives each user entity sets for its own internal controls
  > User entities' own objectives are not the measure. The criteria are evaluated against what Polar commits to its users and requires of its own system.

The Trust Services Criteria refer throughout to the "entity's objectives." In a SOC 2® engagement, those objectives are achieving the service commitments (such as Polar's promise of 99.95% uptime) and the system requirements that support them (such as redundant data centers and automatic failover). So the service auditor evaluates whether Polar's backup and recovery controls provide reasonable assurance of achieving those commitments and requirements.

</MultipleChoice>

---

## The System Description {/* #the-system-description */}

<Picture name="owner-writes-the-story" />

The **system description** is management's account of the system: the services, the infrastructure, software, people, procedures, and data that provide them, and the controls over them. Management prepares it, and the service auditor evaluates whether it is fairly presented (SOC 1®, against criteria that must include the minimum elements in the SOC 1® attestation standards) or presented in accordance with the description criteria (SOC 2®, criteria DC1-DC9 in DC section 200). [The System Description](./the-system-description.md) covers its purpose and common sections, each criterion, and how the service auditor understands the system and its boundaries, and [Evaluating the System Description](./evaluating-the-system-description.md) works a comparison of a draft description with the criteria.

---

## Complementary User Entity Controls (CUECs) {/* #complementary-user-entity-controls-cuecs */}

**Complementary user entity controls (CUECs)** are controls that management, in designing the service organization's system, assumed **user entities** would implement, and that are necessary, along with the service organization's controls, to achieve the objectives. The service organization lists them in its system description so users know what is expected of them.

| Characteristic | Description |
|---|---|
| **Identified by management** | Service organization management decides which user entity controls its system depends on |
| **Disclosed in the description** | CUECs are listed so user entities and user auditors can see them |
| **Not tested by the service auditor** | They operate at the user entities, outside the scope of the examination |
| **The user entity's responsibility** | Each user entity must actually perform them |
| **Relevant to the user auditor** | A user auditor relying on the SOC report must consider whether the client performs the CUECs |

Typical CUECs include managing the user entity's own user accounts in the service organization's application, notifying the service organization promptly when an authorized user leaves, reviewing and reconciling output reports, and keeping the devices used to reach the system secure.

Although the service auditor does not test CUECs, it does evaluate the list itself. The list should be complete, accurately described, and relevant. Suppose Polar Inc. starts to send each customer a monthly list of the people who can open its books. That control works only if somebody at the customer reads the list, so reading it is a CUEC, and a description that leaves it out is incomplete. The opposite mistake is a "CUEC" that tells customers to watch Polar Inc.'s servers for break-ins. Only Polar Inc. can do that, and a service organization cannot hand its own controls to its customers by adding them to a list. Nor is every customer duty a CUEC: paying the bill and entering accurate data are user entity responsibilities, and the test is whether the commitments or objectives would fail without the customer's control.

A customer that receives the report works through the list one line at a time: who performs this control here, and what evidence shows it? A line that nobody can answer is a gap to close.

**Example:** **Illini Entertainment** uses **Polar Inc.**'s cloud accounting platform. Polar Inc.'s SOC 2® report lists a CUEC: user entities are responsible for removing access for their own employees who leave. If Illini Entertainment never removes departed employees' accounts, the resulting gap is Illini Entertainment's, not Polar Inc.'s, and Polar Inc.'s report does not cover it. The [Reporting on SOC Engagements](./reporting-on-soc-engagements.md) chapter describes how CUECs appear in the report.

```drawing
id: FIG-ISC-00130
# The report tests only the part in the middle
text: Three parties whose controls together achieve the objectives. The vendor, for example, guards the data center. The service organization reviews the vendor each year. Each customer removes access for its people who leave. The service auditor tests only the service organization's controls. The other two are listed in the description as assumed, and not tested.
svg h=406
<rect x="0" y="0" width="552" height="326" fill="var(--track)" /><g style="filter:grayscale(1) opacity(0.5)"><picture name="data-center" x="276" y="168" width="146" height="146" /></g><text x="276" y="236" text-anchor="middle" font-weight="500">The vendor</text><text class="ax" x="276" y="284" text-anchor="middle">Guards the data center</text><text x="276" y="384" text-anchor="middle">Listed, not tested</text>
<rect x="564" y="0" width="552" height="326" fill="#ecffef" /><picture name="office" x="840" y="168" width="146" height="146" /><text x="840" y="236" text-anchor="middle" font-weight="500">The service organization</text><text class="ax" x="840" y="284" text-anchor="middle">Reviews the vendor each year</text><text x="840" y="384" text-anchor="middle" fill="var(--green-text)">Tested</text>
<rect x="1128" y="0" width="552" height="326" fill="var(--track)" /><g style="filter:grayscale(1) opacity(0.5)"><picture name="client-visit" x="1404" y="168" width="146" height="146" /></g><text x="1404" y="236" text-anchor="middle" font-weight="500">Each customer</text><text class="ax" x="1404" y="284" text-anchor="middle">Removes people who leave</text><text x="1404" y="384" text-anchor="middle">Listed, not tested</text>
[phone]
svg h=580 w=760
<rect x="0" y="0" width="760" height="180" fill="var(--track)" /><g style="filter:grayscale(1) opacity(0.5)"><picture name="data-center" x="84" y="155" width="130" height="130" /></g><text x="172" y="58" font-weight="500">The vendor</text><text class="ax" x="172" y="104">Guards the data center</text><text x="172" y="150">Listed, not tested</text>
<rect x="0" y="192" width="760" height="180" fill="#ecffef" /><picture name="office" x="84" y="347" width="130" height="130" /><text x="172" y="250" font-weight="500">The service organization</text><text class="ax" x="172" y="296">Reviews the vendor each year</text><text x="172" y="342" fill="var(--green-text)">Tested</text>
<rect x="0" y="384" width="760" height="180" fill="var(--track)" /><g style="filter:grayscale(1) opacity(0.5)"><picture name="client-visit" x="84" y="539" width="130" height="130" /></g><text x="172" y="442" font-weight="500">Each customer</text><text class="ax" x="172" y="488">Removes people who leave</text><text x="172" y="534">Listed, not tested</text>
```

<MultipleChoice id="MCQ-ISC-00634">

Bear Co.'s payroll system is designed on the assumption that each employer reviews its payroll register and approves it in the client portal before Bear Co. releases the direct deposit file. Bear Co.'s own controls cannot detect a wrong pay rate that an employer enters. How should Bear Co.'s SOC 1® Type 2 description handle the employers' review?

- [o] List it as a CUEC, which the service auditor will not test
  > Management assumed, in designing the system, that employers would perform the review, and the control objectives depend on it. That makes it a CUEC: disclosed in the description and not tested, because it operates at the user entities.
- List it as a CUEC, which the service auditor will test at a sample of employers
  > CUECs operate at user entities, outside the scope of the examination. Each employer's auditor, not the service auditor, considers whether the employer performs them.
- List it as a CSOC, since the employers perform it outside Bear Co.
  > CSOCs are controls assumed at a subservice organization, a vendor of Bear Co. The employers are user entities, so their controls are CUECs.
- Leave it out, since the employers rather than Bear Co. perform it
  > The description must disclose CUECs so that employers and their auditors know what they must do. Leaving this one out would hide a control the objectives depend on.

Complementary user entity controls are controls that management, in designing the system, assumed user entities would perform, and that are necessary, together with the service organization's controls, to achieve the control objectives. Management identifies them and lists them in the description. The service auditor does not test them, because they operate at the user entities; each user entity must perform them, and a user auditor relying on the report must consider whether its client does.

```drawing
id: FIG-ISC-00612
# Only the employer can catch its own wrong pay rate
text: A timeline. Employer enters a wrong rate: Bear Co. cannot detect it. Employer reviews the register: The CUEC: not tested. Bear Co. releases the direct deposits.
timeline 0..2
- 0 w=420 Employer enters // a wrong rate ;; Bear Co. cannot detect it
- 1 w=420 __Employer reviews // the register__ ;; The CUEC: not tested
- 2 w=420 Bear Co. releases // the direct deposits
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00635">

Bear Co.'s SOC 1® Type 2 report on its payroll system has an unmodified opinion and lists a complementary user entity control (CUEC): employers promptly notify Bear Co. when an authorized portal user leaves. The auditor of Grizzly Inc., an employer, plans to rely on Bear Co.'s controls. What should the auditor do about this CUEC?

- Rely on the report without further work, since the CUEC is disclosed
  > Disclosure tells user entities and their auditors what is expected of them. It does not show that Grizzly does it.
- Ask Bear Co.'s service auditor to test the CUEC at Grizzly
  > CUECs operate at user entities, outside the scope of the examination, so the service auditor does not test them.
- Obtain Bear Co.'s written representation that Grizzly performs it
  > Bear Co. cannot speak for what Grizzly does. The CUEC is Grizzly's responsibility, not Bear Co.'s.
- [o] Consider whether Grizzly actually performs the CUEC
  > Bear Co.'s controls achieve the objectives only together with the CUECs, so a user auditor relying on the report must consider whether its client performs them.

CUECs are controls that the service organization's management assumed user entities would perform, and that are needed, along with the service organization's controls, to achieve the objectives. They are listed in the description, not tested by the service auditor, and each user entity is responsible for performing them. The unmodified opinion therefore assumes that employers like Grizzly perform the CUEC. If Grizzly does not tell Bear Co. when portal users leave, the gap is Grizzly's, so its auditor must consider whether Grizzly performs the CUEC before relying on Bear Co.'s controls.

</MultipleChoice>

---

## Reporting Mechanisms for Failures, Incidents, Concerns, and Complaints {/* #reporting-mechanisms-for-failures-incidents-concerns-and-complaints */}

<Picture name="headphones" />

The common criteria on communication (CC2.2 for internal communication and CC2.3 for external communication) expect the service organization to tell its personnel and its external users how to report **system failures, incidents, concerns, and other complaints**. The blueprint asks you to perform procedures to understand how it does so: inspecting policies, training materials, customer contracts, and the service organization's website; asking personnel and examining how reports are received and tracked; and tracing a sample of reported issues to see that they reached the right people and were resolved.

| Mechanism | Description |
|---|---|
| **Service desk or support portal** | A central place for users and staff to report problems |
| **Security incident reporting channel** | A dedicated address, form, or line for suspected security incidents |
| **Ethics or whistleblower hotline** | A channel, often anonymous, for reporting misconduct |
| **Contractual notification procedures** | Procedures in customer agreements for reporting failures in either direction |
| **Published policies and notices** | Documents that tell personnel and customers where and how to report |

Each mechanism is for a different kind of problem, so most companies need several. And a report has two places to go: to somebody who fixes the problem, and into the record. Suppose that a client of **Bear Co.** cannot open the portal and calls the service line, and operations has it working again by lunchtime. The client is satisfied, but if nobody enters the outage in the incident log, a system description that is written from the log will leave it out. That is why the service auditor follows a sample of reports to the end, and compares the log with [other records](./the-system-description.md#records-that-reveal-incidents-and-changes), such as credits paid to clients.

<MultipleChoice id="MCQ-ISC-00636">

Polar Inc.'s SOC 2® description states that customers report outages and suspected security problems through its help desk portal, which routes each report to the right team for resolution. Which of the following procedures would give the service auditor the best evidence that reports received through the portal reach the right people and are resolved?

- Inspect the support page on Polar's website that tells customers how to report
  > The website shows that external users are told how to report. It says nothing about what happens to a report once it arrives.
- Inquire of the help desk manager about how reports are routed and resolved
  > Inquiry explains the process but is never enough alone. It must be combined with procedures that show reports were handled as described.
- [o] Trace a sample of reports logged in the portal through to their resolution
  > Following actual reports from receipt to resolution shows that they reached the right team and were resolved, which is the matter in question.
- Inspect the security policy that assigns responsibility for reported incidents
  > A policy shows how reports should be handled, not that they were. It supports the design of the process rather than its operation.

The communication criteria (CC2.2 and CC2.3) expect the service organization to tell its personnel and external users how to report failures, incidents, concerns, and complaints, and incident response depends on those reports reaching the right people. To understand the mechanisms, the service auditor inspects the documents that tell people how to report (policies, training materials, contracts, the website), inquires of and observes the staff who receive reports, and traces a sample of reports to their resolution. Each procedure answers a different question; only tracing shows what actually happened to the reports.

```drawing
id: FIG-ISC-00613
# Tracing follows a report all the way to its end
text: Four steps in the life of a customer's report. The customer is told how to report, the report arrives, the right team gets it, and it is resolved. Inspecting documents shows only the first step. Tracing a sample follows reports through the other three.
timeline 0..3
- 0 w=340 Customers are // told how
- 1 w=340 A report // arrives
- 2 w=340 The right team // gets it
- 3 w=340 It is // resolved
- span gray 0..1 Inspecting documents
- span green 1..3 __Tracing a sample__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00637">

Polar Inc.'s subscription agreement tells customers how to report outages and suspected security problems to Polar and commits Polar to notify customers of any incident that affects their data. Polar's employee handbook tells staff to report security concerns to a security mailbox. Which of the following criteria do the subscription agreement's reporting procedures most directly address?

- CC2.2, internal communication
  > CC2.2 covers communication with the entity's own personnel, such as the handbook's instructions to staff. Customers are external users.
- [o] CC2.3, external communication
  > CC2.3 covers communication with external parties, including telling them how to report failures, incidents, concerns, and complaints. Contractual notification procedures do that for customers.
- CC7.3, evaluation of security events
  > CC7.3 covers evaluating security events to decide whether they are incidents. The agreement addresses how reports pass between Polar and its customers, which is communication.
- CC9.2, vendor and partner risk
  > CC9.2 covers risks from vendors and business partners. Customers are user entities, not vendors.

The common criteria on communication expect the service organization to tell its personnel (CC2.2) and its external users (CC2.3) how to report system failures, incidents, concerns, and complaints. Contractual notification procedures are one such mechanism, and because they run between Polar and its customers, they address external communication. The handbook's instructions to staff address internal communication under CC2.2. The service auditor would inspect the agreement and trace reports received from customers to see that the procedures work.

</MultipleChoice>

### Separate Communication Lines {/* #separate-communication-lines */}

Ordinary channels can fail exactly when they matter most. An employee who sees a supervisor bypass a control may not report it to that supervisor, and a customer whose complaints to the help desk go nowhere may give up. So the points of focus for the communication criteria (CC2.2 for personnel and CC2.3 for external parties) include **separate communication lines**: channels such as whistleblower hotlines that serve as a fail-safe, letting people report anonymously or confidentially when the normal channels are inoperative or ineffective.

<Picture name="anonymous-drop-box" />

A separate line works only if it really is separate. Reports should reach someone outside the chain of command they may concern, such as the audit committee or the chief compliance officer, either directly or through an outside hotline provider; people inside and outside the organization must know the line exists; and they must trust that using it will not bring retaliation. To understand the mechanism, the service auditor inspects the policy and the places the line is communicated (the employee handbook, training, the website for external users), asks who receives reports and how they are escalated, and inspects the log of reports received through the line and what was done about each.

**Example:** **Polar Inc.**'s staff report security concerns to their team leads. Polar also contracts with a hotline provider that takes anonymous reports by phone and web form and sends each one directly to the chair of Polar's audit committee. The hotline is the separate line: it still works if a team lead is the problem.

**A case for the second line:** At **Bear Co.**, a shift supervisor must review each pay run before signing it. A night clerk sees the supervisor sign without looking, and the poster on the wall says to report problems to the shift supervisor. A hotline run by an outside company takes the clerk's call, without a name, and sends it to the chair of the audit committee, so it passes neither the supervisor nor the supervisor's manager.

```drawing
id: FIG-ISC-00813
# The hotline goes around both bosses
text: A night clerk's report has two possible paths. The ordinary one runs through the supervisor and the supervisor's manager, who are the people that the report is about. The other goes to an outside hotline and from there to the chair of the audit committee.
slide: isc/11.9/round/2
svg h=590
<picture name="brown-clerk" x="160" y="490" width="160" height="160" /><text x="160" y="540" text-anchor="middle" font-weight="500">Night clerk</text>
<road y="425" from="265" to="485" />
<g style="filter:grayscale(1) opacity(0.5)"><picture name="panda-manager" x="590" y="490" width="160" height="160" /></g><text class="ax" x="590" y="540" text-anchor="middle">Supervisor</text>
<road y="425" from="695" to="915" />
<g style="filter:grayscale(1) opacity(0.5)"><picture name="boss" x="1020" y="490" width="160" height="160" /></g><text class="ax" x="1020" y="540" text-anchor="middle">Manager</text>
<road curve="180 325 210 190 400 100 690 96" class="green" />
<picture name="phone-tower" x="810" y="160" width="150" height="150" /><text x="810" y="212" text-anchor="middle" font-weight="500">Outside hotline</text>
<road curve="930 96 1110 96 1260 110 1370 190" class="green" />
<picture name="board" x="1480" y="340" width="180" height="180" /><text x="1480" y="392" text-anchor="middle" font-weight="500">Audit committee's chair</text>
[phone]
table Who hears the report? | <Ordinary line | <Hotline
- First | <Supervisor | <Outside company
- Then | <Manager | <__Audit chair__
```

The line does not have to be a telephone. Ask of any channel who reads the report first. A box for notes is not separate when the supervisor holds the key, and neither is an email address that sends each message back to the writer's own supervisor. A web form that takes reports without a name and delivers them to the chief compliance officer is.

<MultipleChoice id="MCQ-ISC-00638">

Bear Co.'s payroll operations staff are told to report concerns about controls, including suspected misconduct, to their shift supervisor, who logs each report in the operations ticket system. Bear Co. has 210 operations staff working three shifts. Which of the following additional mechanisms would serve as a separate communication line under the communication criteria?

- A new ticket category for control concerns in the same operations system
  > A new category in the same system still depends on the supervisors who log reports. It is the normal channel organized differently, not a separate line.
- A monthly meeting at which each shift supervisor asks staff for any concerns
  > A meeting run by the supervisors is part of the normal channel. A concern about a supervisor would still have to be raised with that supervisor.
- A rule that supervisors forward every report they receive to the COO each week
  > Forwarding depends on supervisors passing reports along. A supervisor involved in the problem could leave a report out, so the line is not separate from the channel it backs up.
- [o] An outside hotline that sends anonymous reports to the audit committee
  > A hotline outside the chain of command that allows anonymous reports and reaches the audit committee still works when the normal channel, a supervisor, is the problem. That is what a separate communication line is for.

The points of focus for CC2.2 (internal communication) and CC2.3 (external communication) include separate communication lines, such as whistleblower hotlines, that serve as a fail-safe for anonymous or confidential reporting when normal channels are inoperative or ineffective. Bear Co.'s normal channel runs through shift supervisors, so a separate line must bypass them, as an outside hotline reporting to the audit committee does. The service auditor would inspect the hotline policy and how it is communicated to staff, ask who receives the reports, and inspect the hotline log and the follow-up on the reports in it.

</MultipleChoice>

---

## Testing Operating Effectiveness {/* #testing-operating-effectiveness */}

<Picture name="samples-through-the-year" />

In a Type 2 engagement the service auditor has to show that each control in the description operated as designed **throughout the period**, not just on the day of a walkthrough. The exam does not test how a service auditor tests controls over financial reporting in a SOC 1® engagement, but the same approach produces the SOC 2® test results you may be asked to prepare or evaluate.

The attestation standards state the core requirements, and the SOC 2® guide applies the same approach. Inquiry alone is never enough: the service auditor combines it with inspection, observation, or reperformance to learn how the control was applied, how consistently, and by whom or by what means. Testing covers the whole period, and evidence from prior years' examinations does not reduce it, even when combined with current evidence. If a control was replaced during the period, the service auditor also tests the old (superseded) control where it matters to the objectives. How many items to test depends mainly on how often the control operates and on how many deviations the service auditor can tolerate; firms set sample sizes in their own methodologies, so a daily control calls for a much larger sample than a quarterly one. An automated control can often be tested with a single instance, provided the general IT controls over changes to it operated effectively all period.

<Picture name="stumble-in-the-line" />

A **deviation** is an instance in which a control did not operate as designed. The service auditor investigates the nature and cause of every deviation and then decides whether the deviations are within the expected rate and acceptable, whether more testing of that control or of other controls is needed, or whether the control did not operate effectively. A deviation caused by fraud by service organization personnel also sends the service auditor back to reassess the risks. Whatever the conclusion, every deviation is reported in the description of tests, with the number of items tested and the number and nature of the deviations. In a SOC 1® engagement, the attestation standards add a step when the service auditor learns of fraud, noncompliance with laws or regulations, or uncorrected errors at the service organization that may affect user entities: it determines whether management has told the affected user entities, and if management has not and will not, it takes appropriate action, such as obtaining legal advice, telling those charged with governance, or modifying its opinion.

**Example:** **Polar Inc.**'s operations team reviews backup job results every business day. The service auditor tests 25 days spread across the year and finds one day with no evidence of review, a deviation rate of 4% (1 of 25). The cause was a holiday on which no backup reviewer was assigned. The service auditor extends the test to 15 more days and finds no further deviations, so the rate is now 2.5% (1 of 40), and concludes that the control operated effectively. The test results still state: "For 1 of the 40 days sampled, there was no evidence of review."

[Evaluating SOC 2® Controls](./evaluating-soc-2-controls.md) shows how deviations are investigated, classified as design deficiencies or operating deviations, and reported, with a case for each Trust Services category.

<MultipleChoice id="MCQ-ISC-00639">

Polar Inc.'s SOC 2® Type 2 examination covers calendar Year 2. On July 1, an automated pipeline that requires a second engineer's approval replaced the change advisory board's weekly approval of production changes. Polar's description presents both controls. Which of the following testing approaches is appropriate?

- Test only the pipeline, since it was the control in place at the end of the period
  > A Type 2 opinion covers the whole period. Testing only the control in place at year-end would leave the first six months without evidence.
- [o] Test each control for the months it was in operation
  > When a control is replaced during the period, the service auditor tests the superseded control for the months it operated, as well as the new one, because both matter to meeting the criterion for the period.
- Test only the board's approvals, since manual controls carry more risk
  > Leaving the pipeline untested would give no evidence about the second half of the year. Each control is tested for the time it operated.
- Test the pipeline once and extend the conclusion back to January 1
  > A single test of an automated control can support its operation only while it existed and general IT controls protected it. It says nothing about the board's approvals before July 1.

A Type 2 opinion covers operating effectiveness throughout the period, so testing must cover the whole period. When a control is replaced during the period, the service auditor tests the superseded control for the time it was in place, here the board's weekly approvals from January to June, as well as the new control from July to December. Polar's description must also present both, with the date of the change and how approval worked before and after it.

```drawing
id: FIG-ISC-00614
# Two controls, and each had half of the year
text: A timeline. January 1. July 1: The pipeline replaces the board. December 31. A period: Test the board's approvals. A period: Test the second engineer's.
timeline 0..12
- 0 January 1
- 6 July 1 ;; The pipeline replaces // the board
- 12 December 31
- span gray 0..6 Test the board's approvals
- span green 6..12 Test the second engineer's
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00640">

Bear Co.'s quarterly user access review operated without deviations in its SOC 2® Type 2 examinations for Year 1 and Year 2. For Year 3, a senior proposes testing only the fourth-quarter review and relying on the prior years' results for the rest. Which of the following responses is appropriate?

- [o] Reject it, since prior years' evidence cannot reduce Year 3 testing
  > Evidence from prior examinations about how controls operated in prior periods does not provide a basis for reducing testing in the current period, even when combined with current evidence.
- Accept it, since the review operated without deviations in each of the two prior years
  > A clean history does not substitute for evidence about the current period. Each Type 2 report covers its own period.
- Accept it if management represents in writing that the review has not changed since Year 1
  > A representation is not evidence that the control operated, and even with one, prior years' results cannot reduce current testing.
- Accept it if the fourth-quarter review turns out to have no deviations
  > One quarter's result says nothing about the first three quarters of Year 3. The tests must cover the whole period.

A Type 2 report gives an opinion on whether controls operated effectively throughout its own period. Evidence obtained in prior examinations about the operation of controls in prior periods does not provide a basis for reducing testing in the current period, even when it is supplemented with evidence obtained during the current period. Unlike a financial statement audit, which may rely on evidence from earlier audits for some controls that have not changed, a SOC examination tests each control across its period every time. The service auditor draws its sample of Year 3 reviews from the whole year.

```drawing
id: FIG-ISC-00615
# Only Year 3's evidence counts for Year 3
text: A timeline. The senior's plan: fourth quarter only. A period: Clean results, but no help now. A period: Sample all of it.
timeline 0..12
- year gray 0..4 Year 1
- year gray 4..8 Year 2
- year gray 8..12 Year 3
- 11.5 w=420 The senior's plan: // fourth quarter only
- span gray 0..8 Clean results, but no help now
- span green 8..12 __Sample all of it__
```

</MultipleChoice>

---

## Management's Written Representations {/* #managements-written-representations */}

<Picture name="letter-desk" />

The service auditor must obtain **written representations** from service organization management in every SOC 1® and SOC 2® engagement, usually in a representation letter. They are dated as of the **date of the service auditor's report**. Typical representations confirm that management:

- Reaffirms its assertion about the description and the controls.
- Accepts responsibility for the description, the assertion, and selecting the criteria.
- Has provided all relevant information and access agreed to.
- Has disclosed any known deviations, design deficiencies, instances of fraud or noncompliance, and (in SOC 2®) system incidents that could affect the description or the controls.
- Has disclosed any events after the period, up to the report date, that could significantly affect its assertion.

Under the inclusive method, the service auditor obtains the same representations from **subservice organization management** as well.

If management refuses to provide requested representations, the service auditor discusses the matter with management, reconsiders management's integrity and the reliability of other evidence, and takes appropriate action. The refusal is a **scope limitation**. It usually rules out an unmodified opinion, and depending on which representations are missing, it can lead to a qualified opinion, a **disclaimer**, or **withdrawal** from the engagement.

**Example:** **Polar Inc.**'s period ends on December 31. On the day of the report, its management crosses out the representation that it has disclosed important events since then, because "that is next year's business." It is not. A break-in that comes to light in January may have started in the fall, and then it bears on the year that the report covers. The service auditor asks why management will not sign, and then asks whether the other things that management has said can still be trusted.

<MultipleChoice id="MCQ-ISC-00641">

In Polar Inc.'s SOC 2® Type 2 examination for the year ended December 31, Year 1, management delivered its assertion on February 10, Year 2, testing ended on February 20, and the service auditor's report is dated March 3. As of what date should management's written representations be made?

- December 31, Year 1, the end of the period
  > The representations address the period, but they must speak as of the end of the service auditor's work, which runs well past the period end. Events up to the report date matter too.
- February 10, Year 2, when management delivered its assertion
  > Management reaffirms its assertion in the representations, but dating them when the assertion was delivered would leave the weeks before the report date uncovered.
- February 20, Year 2, when testing was completed
  > The service auditor's inquiries about subsequent events continue up to the report date, so representations dated when testing ended would leave nearly two weeks uncovered.
- [o] March 3, Year 2, the date of the service auditor's report
  > Written representations are dated as of the date of the service auditor's report, so they cover what management knows up to the day the service auditor's work ends, including events after the period.

In every SOC 1® and SOC 2® engagement, the service auditor obtains written representations from management, usually in a letter. Among other things, management reaffirms its assertion, confirms that it has provided all relevant information and access, and states that it has disclosed known deviations, system incidents, and events after the period that could significantly affect its assertion. Because those representations must reach right up to the end of the service auditor's work, the letter is dated as of the date of the service auditor's report, here March 3, Year 2.

```drawing
id: FIG-ISC-00616
# The letter has to reach the last day of the work
text: A timeline. December 31: The period ends. February 10: Assertion delivered. February 20: Testing ends. March 3: Report and letter.
timeline 0..3
- 0 w=380 December 31 ;; The period ends
- 1 w=380 February 10 ;; Assertion delivered
- 2 w=380 February 20 ;; Testing ends
- 3 w=380 __March 3__ ;; Report and letter
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00642">

Bear Co. presents Kingfisher Industries, which hosts its payroll servers, by the inclusive method in its SOC 2® Type 2 examination. Honeycomb & Hollow LLP, the service auditor, is independent of both companies. Bear Co. has 640 user entities. From whom should the service auditor obtain written representations?

- Bear Co.'s management only, since Bear Co. engaged the firm
  > Under the inclusive method, Kingfisher's controls are part of what the service auditor reports on, so representations are not limited to the party that engaged the firm.
- Bear Co.'s management and each of Bear Co.'s user entities
  > User entities are not responsible for the description or the controls being examined, so they do not provide representations.
- Bear Co.'s management and Kingfisher's own service auditor
  > Kingfisher's service auditor reports on Kingfisher's own examination. Representations come from the management responsible for the description and controls.
- [o] Bear Co.'s management and Kingfisher's management
  > Under the inclusive method, the service auditor obtains the same written representations from subservice organization management as from service organization management.

Written representations are required in every SOC 1® and SOC 2® engagement and are dated as of the date of the service auditor's report. Under the inclusive method, the subservice organization's relevant controls are included in the description and tested, and its management provides its own assertion, so the service auditor obtains the same representations from Kingfisher's management as from Bear Co.'s. Under the carve-out method, only Bear Co.'s management would provide them.

</MultipleChoice>

---

## Subsequent Events and Subsequently Discovered Facts {/* #subsequent-events-and-subsequently-discovered-facts */}

<Picture name="newspaper" />

Two time windows follow the end of the period (or the as-of date of a Type 1 report), and the blueprint tests both.

**Subsequent events** occur between the end of the period and the date of the service auditor's report. The service auditor asks management whether it knows of any events in that window that could significantly affect its assertion, and performs other procedures such as reading internal audit and regulatory reports and minutes. Subsequent events fall into two groups:

| Kind | What It Reveals | Effect |
|---|---|---|
| **Evidence about conditions during the period** | Something that already existed during the period comes to light, such as a deviation or a security breach | It may require changes to the description or affect the opinion on design or operating effectiveness |
| **Conditions arising after the period** | Something new happens after the period ends, such as a major system replacement | It does not affect the opinion on the period, but if it is significant enough that users would be misled without knowing it, it should be disclosed; if management does not disclose it in the description, the service auditor discloses it in the report |

**Subsequently discovered facts** become known to the service auditor **after the report date**: facts that, had they been known at that date, might have caused the auditor to revise the report. The service auditor has no duty to look for them, but if they come to light, the auditor discusses them with management, determines whether the report would have been affected, and, if so, works with management to inform users who may rely on the report. If management will not cooperate, the service auditor takes action (often with legal advice) to keep users from continuing to rely on the report.

<Picture name="old-breach-found-later" />

**Example:** **Polar Inc.**'s SOC 2® Type 2 report covers calendar year 2025, and the report is dated February 27, 2026. On January 15, 2026, Polar Inc. discovers that a privileged account was compromised in November 2025. This **subsequent event provides evidence about a condition during the period**, so the service auditor evaluates its effect on the description (a system incident under DC4) and on the opinion on access controls. If Polar Inc. instead moved to a new data center on January 20, 2026, that would be a **condition arising after the period**: it does not affect the opinion on 2025, but it may need to be disclosed.

```drawing
id: FIG-ISC-00131
# When did it happen, and when did it come to light?
text: Polar Inc.'s report covers 2025 and is dated February 27, 2026. Between the two dates the service auditor asks about events, and after the report date it has no duty to look for facts. An account compromised in November and discovered on January 15 is evidence about the period, so it can change the opinion. A move to a new data center on January 20 came after the period, so it does not change the opinion but may need to be disclosed.
svg h=424
<rect x="0" y="0" width="900" height="96" fill="var(--ahead)" /><text x="36" y="61">2025, the period</text>
<rect x="912" y="0" width="468" height="96" fill="var(--tint)" /><text x="948" y="61">Until February 27, 2026</text>
<rect x="1392" y="0" width="288" height="96" fill="var(--track)" /><text x="1428" y="61">After</text>
<picture name="laptop-thief" x="66" y="262" width="132" height="132" /><text x="160" y="184">An account broken into in November,</text><text x="160" y="230">found on January 15</text><arrow x="860" y="152" width="200" class="green" way="back" /><text x="1100" y="208" fill="var(--green-text)">Can change the opinion</text>
<picture name="servers" x="66" y="422" width="132" height="132" /><text x="160" y="366">A new data center on January 20</text><text x="1100" y="366">Does not change the opinion</text>
[phone]
svg h=640 w=760
<rect x="0" y="0" width="400" height="90" fill="var(--ahead)" /><text x="24" y="57">2025, the period</text>
<rect x="410" y="0" width="350" height="90" fill="var(--tint)" /><text x="434" y="57">Until February 27</text>
<arrow x="340" y="116" width="140" class="green" way="back" />
<picture name="laptop-thief" x="65" y="376" width="130" height="130" /><text x="160" y="250">An account broken into</text><text x="160" y="296">in November, found</text><text x="160" y="342">on January 15</text><text x="160" y="390" fill="var(--green-text)">Can change the opinion</text>
<picture name="servers" x="65" y="616" width="130" height="130" /><text x="160" y="510">A new data center</text><text x="160" y="556">on January 20</text><text x="160" y="604">Does not change the opinion</text>
```

<MultipleChoice id="MCQ-ISC-00643">

Bear Co.'s SOC 2® Type 2 report for the year ended December 31, Year 1, will be dated March 6, Year 2. On February 10, Bear Co. moves its payroll system to a new hosting provider. Users would be misled without knowing of this, but management declines to mention it in the description. What should the service auditor do?

- [o] Disclose the move in the service auditor's report
  > When management does not disclose a subsequent event that users need to know about to avoid being misled, the service auditor discloses it in its own report.
- Qualify the opinion on operating effectiveness for Year 1
  > The move happened after the period, so it says nothing about how controls operated during Year 1. A condition arising after the period does not affect the opinion on that period.
- Take no action, since the move occurred after the period
  > A condition arising after the period does not change the opinion, but one significant enough that users would be misled without knowing of it must still be disclosed.
- Test the new provider's controls before dating the report
  > The examination covers Year 1, when the new provider played no part in the system. Its controls are outside the period and the subject matter.

Subsequent events occur between the end of the period and the date of the service auditor's report, and they come in two kinds. Evidence about conditions that existed during the period, such as a breach discovered in January that began in November, can change the description or the opinion. Conditions that arise after the period, such as this move, do not affect the opinion on Year 1, but if users would be misled without knowing of them, they must be disclosed. Management normally discloses such an event in its description; when it declines, the service auditor discloses the event in its report.

```drawing
id: FIG-ISC-00617
# A move after year-end is news, not evidence about Year 1
text: A timeline. December 31: The period ends. February 10: The payroll system moves. March 6: The report. A period: Year 1: the opinion stands. A period: Users must be told.
timeline 0..125
- 60 w=380 December 31 ;; The period ends
- 101 w=380 __February 10__ ;; The payroll system moves
- 125 w=380 March 6 ;; The report
- span gray 0..60 Year 1: the opinion stands
- span green 60..125 Users must be told
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00644">

In May, Year 2, after the report on Polar Inc.'s SOC 2® Type 2 examination for Year 1 was issued on March 3, a former employee tells the service auditor that the fourth quarter's weekly access reviews were never performed and their sign-offs were fabricated. What should the service auditor do first?

- Nothing, since its responsibility ended when the report was dated and issued
  > The service auditor has no duty to search for facts after the report date, but once facts like these come to its attention, it must act on them.
- Notify all users at once that the report should no longer be relied on
  > Notifying users comes later, if the facts would have changed the report and management does not inform users itself. First the service auditor must find out whether the facts are reliable and would have mattered.
- [o] Discuss it with management and determine its effect on the report
  > For facts discovered after the report date, the service auditor discusses the matter with management and determines whether the facts existed at that date and would have changed the report, before deciding what else to do.
- Perform new tests of the access reviews for the first quarter of Year 2
  > Year 2's controls are outside the reported period. The question is whether the Year 1 report would have been different had the facts been known.

Facts that become known after the report date, and that existed at that date, are subsequently discovered facts. The service auditor has no obligation to look for them, but once it learns of them it discusses them with management and determines whether they are reliable, whether they existed at the report date, and whether the report would have been different had they been known. If so, it works with management to inform users who are relying on the report and considers revising it; if management will not cooperate, the service auditor takes its own steps, usually with legal advice, to keep users from continuing to rely on the report.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Report types | SOC 1® (ICFR, restricted), SOC 2® (Trust Services categories, restricted), SOC 3® (general use), SOC for Cybersecurity (entity-wide program, general use) |
| Type 1 vs. Type 2 | Type 1 is as of a date and covers design; Type 2 covers a period and adds operating effectiveness |
| Trust Services Criteria | Common criteria CC1-CC5 (COSO's 17 principles) and CC6-CC9 (supplemental), plus additional criteria for availability, processing integrity, confidentiality, and privacy; security always included |
| Assertions | SOC 1® descriptions "fairly present"; SOC 2® descriptions are "presented in accordance with the description criteria"; Type 2 adds operating effectiveness |
| Independence | Required from the service organization, and from a subservice organization only under the inclusive method |
| Materiality | Relates to the description and controls, not to user entities' financial statements; heavily qualitative |
| Subservice organizations | Inclusive includes and tests their controls; carve-out excludes them and lists CSOCs |
| Service commitments and system requirements | The "entity's objectives" against which SOC 2® controls are evaluated |
| System description | Management's account of the system, evaluated against the minimum SOC 1® description elements or DC1-DC9 (SOC 2®); see [The System Description](./the-system-description.md) |
| CUECs | Assumed controls at user entities; disclosed, not tested |
| Testing (Type 2) | Inquiry plus other tests across the whole period; investigate every deviation and report it, even when the control is still judged effective |
| Representations | Written, dated as of the report date; refusal is a scope limitation that can lead to a qualified opinion, a disclaimer, or withdrawal |
| Events after the period | Subsequent events (period end to report date) vs. subsequently discovered facts (after the report date) |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00068 */} **Bear Co.**, a payroll processor, is having a SOC 2® Type 2 examination for calendar year 2025. Its servers are hosted by **Kingfisher Industries**, and Bear Co. uses the carve-out method. The service auditor notes that Kingfisher's physical access controls are essential to meeting the security criteria. How should the report handle this, and what does it mean for Bear Co.'s customers?

2. {/* #PRB-ISC-00069 */} **Polar Inc.**'s SOC 2® description says that customers report outages and suspected security problems through its help desk portal and that employees report concerns to a security mailbox. What procedures should the service auditor perform to understand these reporting mechanisms, and why do they matter?

3. {/* #PRB-ISC-00070 */} **Bear Co.**'s SOC 1® Type 2 report for April 1 to September 30, 2025 was dated and issued on November 14, 2025. On December 5, 2025, the service auditor learns that a key reconciliation control did not operate from July through September; the evidence the auditor examined had been fabricated by an employee who has since left. Is this a subsequent event or a subsequently discovered fact, and what should the service auditor do?

:::tip[Answers]

1. Under the **carve-out method**, Kingfisher's controls are **excluded** and not tested. Bear Co.'s description must identify Kingfisher as a subservice organization, describe the hosting services it provides, and list the **CSOCs** Bear Co. assumes Kingfisher performs, such as restricting physical access to the data center. The service auditor tests Bear Co.'s own controls for monitoring Kingfisher. Bear Co.'s customers cannot rely on Bear Co.'s report for assurance over Kingfisher's physical security; they need separate assurance, usually from Kingfisher's own SOC report.

2. The service auditor should **inspect** the documents that tell people how to report (security and incident policies, training materials for personnel, customer contracts, and the support pages on Polar Inc.'s website), **inquire** of support and security staff and **observe** how reports are received, logged, and routed, and **trace** a sample of reported issues from the portal and the mailbox to their resolution. These mechanisms matter because the communication criteria (CC2.2 and CC2.3) expect the service organization to tell its personnel and external users how to report failures, incidents, concerns, and complaints, and incident response (CC7) depends on those reports reaching the right people. A channel this central also belongs inside the system boundaries; the [Polar Inc. case](./evaluating-the-system-description.md#case-polar-incs-draft-soc-2-description) in Evaluating the System Description shows the effect on the report when management leaves its help desk portal outside.

3. A **subsequently discovered fact**. The facts became known on December 5, after the November 14 report date, and they existed at that date. The service auditor should discuss the matter with Bear Co.'s management promptly and determine whether the report would have been different had the facts been known. Here it would: the control failed for half the period, which would likely have led to a modified opinion. The service auditor should then ask management to inform users who are relying on the report, and consider whether to issue a revised report. If management refuses, the service auditor should take its own steps, usually with legal advice, to prevent further reliance on the report.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00645">

Bear Co. presents Kingfisher Industries, which hosts its payroll servers, by the carve-out method. Kingfisher engages its own service auditor for a SOC 2® Type 2 examination of its hosting services, and Bear Co. obtains Kingfisher's report each year to monitor it. In Kingfisher's examination, which of the following roles does Bear Co. play?

- Service organization
  > Bear Co. is the service organization in the examination of its own payroll system. In Kingfisher's examination, Kingfisher is the service organization.
- Subservice organization
  > A subservice organization is a vendor of the service organization. Bear Co. is Kingfisher's customer, not its vendor.
- [o] User entity
  > A user entity is a customer of the service organization. Bear Co. buys hosting from Kingfisher, so it is a user entity in Kingfisher's examination and one of the users of its report.
- User auditor
  > A user auditor audits a user entity's financial statements. Bear Co. reads Kingfisher's report to monitor its own vendor, not as anyone's auditor.

Roles belong to an examination, not to a company. In Bear Co.'s own examination, Bear Co. is the service organization, and Kingfisher, whose controls are needed together with Bear Co.'s, is a subservice organization. In Kingfisher's examination of its hosting services, Kingfisher is the service organization and its customers, including Bear Co., are user entities. Bear Co.'s review of Kingfisher's report is also one of Bear Co.'s own controls for monitoring Kingfisher, which Bear Co.'s service auditor tests under the carve-out method.

```drawing
id: FIG-ISC-00618
# A company's role changes with the examination
text: A table. Bear Co.'s payroll, Bear Co. is the: Service organization; Kingfisher is the: Subservice organization. Kingfisher's hosting, Bear Co. is the: User entity; Kingfisher is the: Service organization.
table Examination of | Bear Co. is the | Kingfisher is the
- Bear Co.'s payroll | Service organization | Subservice organization
- Kingfisher's hosting | __User entity__ | Service organization
[phone]
table Examined | Bear Co. | Kingfisher
- Bear Co.'s payroll | Service organization | Subservice organization
- Kingfisher's hosting | __User entity__ | Service organization
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00646">

In a SOC 2® Type 2 examination, Polar Inc.'s controls address all but one of the points of focus for criterion CC6.1 on logical access security. No deviations were found, and the remaining point concerns technology that Polar does not use. How does the unaddressed point affect whether CC6.1 is met?

- CC6.1 cannot be met until Polar adds a control for that point
  > Points of focus are guidance about characteristics often relevant to a criterion, not requirements. A point that does not fit Polar's system needs no control.
- [o] CC6.1 can be met, since points of focus are not requirements
  > Management need not address every point of focus for a criterion to be met. The question is whether Polar's controls, taken together, meet CC6.1 itself.
- CC6.1 is met only if the description lists the point as not relevant
  > The description criteria call for an explanation when a whole criterion is not relevant to the system. They do not require a list of the points of focus a service organization leaves unaddressed.
- CC6.1 is not met, and the opinion must be qualified for that point
  > An unaddressed point of focus is neither a deviation nor a design deficiency, and nothing here suggests that the criterion itself is unmet.

Each Trust Services criterion comes with points of focus that describe characteristics often relevant to the criterion. They are guidance, not criteria: management need not address every point of focus for a criterion to be met, and a point that does not fit the system can be left aside. The service auditor evaluates whether Polar's controls, taken together, meet CC6.1. With no deviations found and nothing else missing, the unaddressed point does not stand in the way.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00647">

Kodiak Corp. wants a report on its claims platform's controls over security and availability that it can post on its public website for anyone to read. Honeycomb & Hollow LLP will examine the controls for the year ended June 30, Year 2. Which of the following statements belongs in the assertion that Kodiak's management provides for that report?

- The description fairly presents the system as designed and implemented
  > Fair presentation of the description is part of a SOC 1® assertion. Kodiak's subject is security and availability, and a report for the public has no detailed description.
- The description is presented in accordance with the description criteria
  > This is part of a SOC 2® assertion. A SOC 2® report is restricted to specified parties, so it cannot be posted for anyone to read.
- The controls were suitably designed as of a date to meet the criteria
  > A design-only assertion as of a date is a Type 1 assertion. The assertion for a general-use report on the Trust Services Criteria covers effectiveness throughout a period.
- [o] The controls were effective throughout the period to meet the criteria
  > A report on security and availability for anyone to read is a SOC 3® report, and its assertion is a single statement that the controls were effective throughout the period, based on the applicable Trust Services Criteria.

Two steps lead to the answer. First, the intended users decide the report: SOC 1® and SOC 2® reports are restricted, while a SOC 3® report addresses the Trust Services categories for general use, so Kodiak needs a SOC 3® report. Second, the report decides the assertion: a SOC 3® report has no detailed description, so management asserts only that the controls within the system were effective throughout the period to provide reasonable assurance that its service commitments and system requirements were achieved based on the applicable Trust Services Criteria.

```drawing
id: FIG-ISC-00619
# Without a description, one statement is left
text: A table. The description meets its criteria, SOC 2 Type 2: Yes; SOC 3: No description. The controls were suitably designed, SOC 2 Type 2: Yes; SOC 3: Not stated. The controls were effective, SOC 2 Type 2: Yes; SOC 3: Yes.
table Management asserts that | SOC 2 Type 2 | SOC 3
- The description meets its criteria | Yes | No description
- The controls were suitably designed | Yes | Not stated
- The controls were effective | Yes | __Yes__
[phone]
table It asserts | SOC 2 Type 2 | SOC 3
- Description | Yes | None given
- Design | Yes | Not stated
- Effective controls | Yes | __Yes__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00648">

Honeycomb & Hollow LLP is performing Polar Inc.'s SOC 2® Type 2 examination. Polar's sales director asks the engagement partner to join sales calls with prospective customers to vouch for Polar Ledger's security and urge them to subscribe. Polar would pay a separate fee for the partner's time. Which of the following threats to independence would this create?

- [o] Advocacy
  > Promoting an attest client's services to its prospective customers is an advocacy threat: the firm would be championing the client's interests and position, which compromises its objectivity.
- Familiarity
  > A familiarity threat comes from a long or close relationship with the client's management. Here the problem is the firm promoting the client.
- Management participation
  > Management participation means operating or monitoring the client's controls or making its decisions. Vouching for the client to customers is promotion, not running its controls.
- Self-review
  > A self-review threat arises when the firm examines its own work, such as controls it designed. The firm is not reviewing anything it produced here.

The usual independence threats in a SOC engagement are self-review (examining controls the firm designed), management participation (operating or monitoring controls), advocacy (promoting the service organization's services), and familiarity (long, close relationships with management). Joining sales calls to vouch for Polar Ledger and urge prospects to subscribe promotes Polar's interests, an advocacy threat that would compromise the objectivity users expect from the examination of the same controls. The separate fee does not change the nature of the threat.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00649">

Testing 40 terminations in Polar Inc.'s SOC 2® Type 2 examination of security and confidentiality, the service auditor finds 1 deviation, within the 2 its plan allowed. A departed database administrator's access to every customer's confidential data lasted 5 weeks, not the 24 hours allowed. How should the service auditor evaluate the deviation?

- Treat it as immaterial, since the rate is within the tolerable rate
  > The tolerable rate is the quantitative factor, but qualitative factors carry great weight in a SOC 2® engagement. The nature of this account can matter more than the count.
- Omit it from the results, since the deviation rate is acceptable
  > Every deviation is reported in the description of tests and results, with the number of items tested and the number and nature of the deviations, even when the control is judged effective.
- [o] Weigh its nature, which can make it material despite the rate
  > Materiality in a SOC 2® engagement is heavily qualitative. A privileged account with access to all customers' confidential data left active for weeks can be material even though the count is within the tolerable rate.
- Disregard it, since no misuse of the account has been found
  > A deviation is an instance in which a control did not operate as designed, whether or not harm followed. The exposure it created is what the service auditor weighs.

Two rules apply. The service auditor investigates the nature and cause of every deviation, decides whether the control operated effectively, and reports the deviation in the results whatever it concludes. And in judging materiality in SOC 2®, qualitative factors, such as the nature of the criterion, the sensitivity of the data, and the effect on users, carry great weight beside the tolerable rate. One deviation is within the tolerable rate, but an administrator account with access to all customers' confidential data left active for 5 weeks may still be material to whether the access and confidentiality criteria were met.

```drawing
id: FIG-ISC-00620
# One deviation is few, but it went on for 35 days
text: Bars to compare. What the control allows: 1 day. What the administrator had: 35 days (access to every customer's confidential data). One deviation in 40 is within the 2 that the plan allowed.
stack max=35 What the control allows
- gray 1 1 day
stack max=35 What the administrator had
- green 35 35 days ;; Access to every customer's confidential data
small One deviation in 40 is within the 2 that the plan allowed.
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00650">

Polar Inc.'s risk assessment, documented for its SOC 2® Type 2 examination, identifies threats from outside attackers, system failures, and vendor problems. Polar's management did not consider the potential for fraud, such as employees altering customer data or managers overriding controls. Which of the following criteria does this omission most directly affect?

- CC1.1, commitment to integrity and ethical values
  > CC1.1 restates COSO's principle on commitment to integrity and ethical values, part of the control environment. A risk assessment that leaves out fraud falls under the risk assessment criteria.
- CC3.2, identification and analysis of risk
  > Polar did identify and analyze risks from attackers, failures, and vendors. The criterion that specifically calls for considering the potential for fraud is a separate one.
- [o] CC3.3, consideration of the potential for fraud
  > CC3.3 restates COSO's principle that the entity considers the potential for fraud in assessing risks to the achievement of its objectives, which Polar's risk assessment leaves out.
- CC4.1, ongoing and separate evaluations
  > CC4.1 covers ongoing and separate evaluations of whether controls are present and functioning, part of monitoring. The gap here is in the risk assessment itself.

In a SOC 2® engagement, the service organization's risk assessment is itself evaluated under the common criteria on risk assessment, CC3, which restate COSO's risk assessment principles: specifying objectives (CC3.1), identifying and analyzing risks (CC3.2), considering the potential for fraud (CC3.3), and identifying and assessing significant changes (CC3.4). Polar's assessment covers outside threats but not fraud, so CC3.3 is most directly affected, and the service auditor considers whether the gap means the criterion was not met.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00651">

In August, Year 2, Bear Co. moved its payroll database to a new platform. Management says that the access and change controls over it did not change, and the Year 1 SOC 2® Type 2 report showed no exceptions for them. How should the move affect the plan for the Year 2 examination?

- Test the controls only after the move, on the current platform
  > A Type 2 opinion covers the whole period. Testing only after August would leave the first seven months without evidence.
- Rely on management's statement that the controls did not change
  > Management's statement is inquiry, which must be corroborated, and a platform move raises the risk that controls did not operate as before, whatever management says.
- Plan the same tests as last year, since the controls are unchanged
  > Risk assessment drives the nature, timing, and extent of testing each year. A significant change during the period calls for more testing, and last year's clean results cannot reduce this year's.
- [o] Treat the move as a risk and test controls before and after it
  > A significant change to the system during the period raises the risk for the controls it touched, so the service auditor plans more extensive tests of them, covering the months before and after the move.

Among the matters the service auditor considers in assessing risk are significant changes to the system or controls during the period. Moving the payroll database to a new platform in August raises the risk that the access and change controls over the database did not operate effectively throughout the year. The service auditor therefore plans more extensive tests of those controls, with samples from both sides of August, corroborates management's statement that the controls stayed the same, and does not let the clean Year 1 results reduce its Year 2 testing.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00652">

Bear Co.'s SOC 2® Type 2 description, which carves out Kingfisher Industries, says that Bear Co. evaluates each exception in Kingfisher's annual SOC 2® report and follows up on those that affect it. For Year 2, the vendor manager signed off but did neither for two physical access exceptions. How should the service auditor treat this finding?

- As a deviation in Kingfisher's CSOCs, reported in Bear Co.'s results
  > Kingfisher's controls are carved out and not evaluated in Bear Co.'s examination. Kingfisher's own report already presents its exceptions.
- [o] As a deviation in Bear Co.'s control over monitoring Kingfisher
  > Bear Co.'s review and follow-up of Kingfisher's report is Bear Co.'s own control, which the service auditor tests under the carve-out method. Skipping the evaluation and follow-up the description promises is a deviation in it.
- As outside the examination, since Kingfisher's controls are carved out
  > The carve-out method excludes Kingfisher's controls, not Bear Co.'s controls for monitoring Kingfisher, which are part of Bear Co.'s system and are tested.
- As a matter for Kingfisher's own service auditor to report
  > Kingfisher's service auditor has already reported Kingfisher's exceptions. The failure to evaluate and follow up on them happened at Bear Co.

Under the carve-out method, the service auditor does not test the subservice organization's controls, but it does test the service organization's own controls for monitoring the subservice organization. A deviation is an instance in which a control did not operate as designed. Bear Co.'s control calls for evaluating each exception in Kingfisher's report and following up on those that affect Bear Co., and the vendor manager did neither for the two physical access exceptions. The service auditor reports the deviation in Bear Co.'s results, investigates its cause, and considers whether the related criterion, such as CC9.2 on vendor risk, was still met.

```drawing
id: FIG-ISC-00621
# A signature with no work behind it
text: A timeline. Kingfisher's report: Two exceptions. Evaluate each one: Not done. Follow up: Not done. Sign off: Done.
timeline 0..3
- 0 w=380 Kingfisher's report ;; Two exceptions
- 1 w=380 __Evaluate each one__ ;; Not done
- 2 w=380 __Follow up__ ;; Not done
- 3 w=380 Sign off ;; Done
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00653">

Polar Inc.'s SOC 2® description states that Polar tells customers how to report suspected security incidents, in its subscription agreement and on its support site. The description also lists a complementary user entity control: customers report suspected compromises of their users' credentials to Polar within 24 hours. Which of these will the service auditor test?

- [o] Polar's communication to customers about how to report incidents
  > Telling external users how to report incidents is part of Polar's own controls under CC2.3, so the service auditor tests it, for example by inspecting the agreement and the support site and tracing reports received.
- Whether customers reported compromised credentials within 24 hours
  > Customers' reporting is a CUEC. CUECs operate at user entities, outside the scope of the examination, so the service auditor does not test them.
- Both Polar's communication and customers' timely reporting
  > Only Polar's communication is within the examination. The customers' part is a CUEC, which is listed in the description but not tested.
- Neither, since incident reporting involves parties outside Polar
  > Polar's mechanisms for telling customers how to report are Polar's own controls, even though customers use them, so they are tested.

Two rules meet here. The communication criteria expect Polar to tell its external users how to report failures, incidents, concerns, and complaints, and the service auditor performs procedures on those mechanisms: inspecting the agreement and the support site, asking how reports are received, and tracing reports to resolution. The customers' own reporting is a complementary user entity control: assumed in the system's design, listed in the description, and not tested, because it operates at the user entities. The opinion is conditioned on customers performing it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00654">

Polar Inc.'s platform automatically rejects any bank feed file whose record count does not match its trailer. During Polar's SOC 2® Type 2 examination year, the platform checked 9,000 files, change management controls operated effectively, and the program did not change. What is the fewest instances of the check that could support its operation for the year?

- [o] 1 instance
  > An automated control performs the same way every time unless it is changed. With effective general IT controls over changes all year and no changes to the program, testing one instance can support its operation for the period.
- 25 instances, spread across the year
  > A sample of 25 suits a manual control performed daily, where a person can slip on any day. An automated control protected by effective change controls does not vary from day to day.
- 60 instances, spread across the year
  > A sample this large suits a manual control performed many times a day. How often an automated control runs does not drive the extent of testing.
- 365 instances, one for each day
  > Testing each day treats every run as separate evidence. With effective change controls, the program behaves the same way on every run.

Sample sizes for manual controls depend on how often the control operates and how many deviations the service auditor can tolerate. An automated control is different: it does what it is programmed to do every time, so if the general IT controls over changes to it operated effectively all period, a single instance can show that it worked throughout. The 9,000 files do not change that. Polar's change management controls were effective all year and the matching program was never changed, so testing one instance can be enough.

```drawing
id: FIG-ISC-00622
# Three facts make a single test enough
text: Questions in order. Is the check automated? If no: A sample, by how often it runs. Did change controls work all year? If no: One test is not enough. Did the program change? If yes: One test is not enough. At the end: 1 instance.
fork
- Is the check automated? | No > A sample, by how often it runs
- Did change controls work all year? | No > One test is not enough
- Did the program change? | Yes > One test is not enough
- (end) 1 instance
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00655">

In Bear Co.'s SOC 1® Type 2 examination, 2 of the 40 direct deposit changes sampled carried supervisor approvals forged by a payroll clerk, who redirected \$18,000. Bear Co. has dismissed the clerk and has told and repaid the affected employer. Besides reporting the deviations, what should the service auditor do?

- Nothing more, since Bear Co. has dismissed the clerk
  > Dismissing the clerk does not erase deviations during the period or show that other controls were sound. Fraud calls for more than reporting.
- Extend the sample for this control, and nothing more
  > Extending the sample addresses how often this control failed, but a deviation caused by fraud also calls into question the risk assessment and other controls the clerk could reach.
- Report the fraud directly to Bear Co.'s user entities
  > The service auditor determines whether management has told the affected user entities, and acts itself only if management has not and will not. Bear Co. has told the employer, and other users learn of the deviations from the report.
- [o] Reassess the risks, including for other controls
  > A deviation caused by fraud by service organization personnel sends the service auditor back to reassess the risks, including whether other controls the clerk could affect are reliable, and to plan any further procedures that calls for.

The service auditor investigates the nature and cause of every deviation. When the cause is fraud by service organization personnel, it also reassesses the risks it assessed in planning, since forged approvals suggest that other controls the clerk could reach may not have worked either, and it adjusts its procedures. The deviations, 2 of the 40 changes sampled, are reported in the results whatever the service auditor concludes, and the dismissal and the \$18,000 repayment do not remove them. The service auditor also confirms that the affected employer has been told, as it has here; had Bear Co. refused to tell it, the service auditor would take appropriate action. Management's written representations will also address the fraud known to management.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00656">

Honeycomb & Hollow LLP is completing Polar Inc.'s SOC 2® Type 2 examination for the year ended December 31, Year 1. In drafting the representation letter, which of the following should the service auditor ask Polar's management to confirm?

- That no deviations will occur in its controls during Year 2
  > Representations cover the period and events up to the report date. Management cannot represent what will happen in a later period.
- [o] That it has disclosed any system incidents it knows of
  > In a SOC 2® engagement, management represents that it has disclosed known deviations, design deficiencies, fraud, noncompliance, and system incidents that could affect the description or the controls.
- That every customer performed the complementary user entity controls
  > CUECs operate at user entities. Polar's management cannot speak for what its customers do, and the opinion is conditioned on them instead.
- That the service auditor's tests were enough to support the opinion
  > Whether the evidence is sufficient is the service auditor's judgment, not something management can confirm.

Written representations, dated as of the report date, confirm among other things that management reaffirms its assertion, accepts responsibility for the description, the assertion, and the criteria, has provided all relevant information and the access agreed to, and has disclosed known deviations, design deficiencies, fraud, noncompliance, and, in SOC 2®, system incidents, along with events after the period that could significantly affect its assertion. Management cannot represent what will happen in the future, what user entities do, or whether the service auditor's evidence is sufficient.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00657">

Near the end of Bear Co.'s SOC 1® Type 2 examination, Bear Co.'s management signs the representation letter but strikes out the representation that it has disclosed all instances of fraud known to it, saying the subject is confidential. The service auditor found no evidence of fraud in its procedures. What should the service auditor do first?

- Issue an unmodified opinion, since no fraud was found in testing
  > Finding no fraud does not replace management's representation. A refusal to provide a requested representation is a scope limitation that usually rules out an unmodified opinion.
- Withdraw at once, since every representation must be provided
  > Withdrawal is one possible outcome, but not the first step. The service auditor first discusses the refusal with management and weighs what it means.
- Accept an oral representation in place of the written one
  > Representations must be written. An oral assurance does not meet the requirement.
- [o] Discuss it with management and reassess its integrity
  > When management refuses a requested representation, the service auditor discusses the matter with management, reconsiders management's integrity and the reliability of other evidence, and then decides what action to take.

Management's written representations are required in every SOC 1® and SOC 2® engagement. If management refuses one, the service auditor first discusses the matter with management and reconsiders management's integrity and the reliability of the other evidence, including other representations. The refusal is a scope limitation: depending on which representation is missing and what the discussion shows, it can lead to a qualified opinion, a disclaimer, or withdrawal. A refusal to confirm that all known fraud has been disclosed raises serious doubts, since the service auditor's procedures are not designed to find every instance.

```drawing
id: FIG-ISC-00623
# A refusal starts a discussion, and the report comes last
text: A timeline. Management strikes out the line on fraud. Discuss it: The first step. Reassess: Its integrity, and the other evidence. Decide: Qualify, disclaim, or withdraw.
timeline 0..3
- 0 w=380 Management strikes out // the line on fraud
- 1 w=380 __Discuss it__ ;; The first step
- 2 w=380 Reassess ;; Its integrity, and // the other evidence
- 3 w=380 Decide ;; Qualify, disclaim, // or withdraw
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00658">

Polar Inc. commits to 99.95% monthly uptime. On January 20, Year 2, before the February 26 report date of its SOC 2® Type 2 examination for Year 1, which covers availability, Polar finds that a failover misconfiguration caused a 9-hour outage in October, recorded as planned maintenance. How should the service auditor treat this discovery?

- As a condition arising after the period, disclosed only if users would be misled
  > The outage happened in October, during the period. Finding it after the period ends does not make it a condition that arose after the period.
- [o] As evidence about the period, affecting the description and the opinion
  > A subsequent event that reveals a condition existing during the period can require changes to the description and affect the opinion. The outage breached the uptime commitment, making it a system incident to disclose, and the failed failover bears on the availability controls.
- As a subsequently discovered fact, since it was found after the period ended
  > Subsequently discovered facts become known after the report date. This came to light on January 20, before the report date, so it is a subsequent event.
- As a matter for next year's examination, when the fix will be tested
  > The outage and the failed failover occurred in Year 1, the period being reported on, so they must be dealt with in this report.

October has 744 hours, so 99.95% uptime allows about 22 minutes of downtime (744 × 0.05% = 0.372 hours). A 9-hour outage is a significant failure to meet the commitment, the kind of system incident the description must disclose, and the failover misconfiguration behind it bears on whether the availability controls were suitably designed and operated effectively. Because the outage existed during the period and came to light between the period end and the report date, it is a subsequent event that provides evidence about conditions during the period: the description may need to change, and the opinion may be affected. Recording the outage as planned maintenance does not change what happened.

```drawing
id: FIG-ISC-00624
# The outage ran to 24 times the downtime allowed
text: Bars to compare. What 99.95% allows in October: 22 minutes. The October outage: 540 minutes (found in January, but part of Year 1).
stack max=540 What 99.95% allows in October
- gray 22 22 minutes
stack max=540 The October outage
- green 540 540 minutes ;; Found in January, but part of Year 1
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00659">

Kodiak Corp.'s description for a SOC 1® Type 1 report as of June 30, Year 2, presents an automated edit check as in place. On July 25, before the August 12 report date, management says that the check was not switched on until July 10. How should the service auditor treat this information?

- As irrelevant, since it came to light after the as-of date
  > Events between the as-of date and the report date are subsequent events, and the service auditor considers them. This one reveals a condition on June 30 itself.
- As a subsequently discovered fact, since it arose after June 30
  > Subsequently discovered facts become known after the report date. Kodiak told the service auditor on July 25, before the August 12 report date.
- As a condition arising after June 30, to be disclosed if significant
  > Switching the check on in July was new, but what matters is what it reveals: the check the description presents as in place on June 30 was not. That is a condition at the as-of date.
- [o] As evidence about June 30 that affects the description and opinion
  > The information shows that a control the description presents as implemented on June 30 was not in place that day, so the description must change or the opinion is affected.

For a Type 1 report, subsequent events occur between the as-of date and the date of the service auditor's report. Some reveal conditions that existed at the as-of date; others are new conditions that arise afterward. Kodiak's news falls in the first group: the description presents the edit check as implemented on June 30, but it was not switched on until July 10. Management should correct the description; otherwise the opinion on the description, and on the design of the controls for the related control objective, may have to be modified.

```drawing
id: FIG-ISC-00625
# A check that was off on June 30 was not in place
text: A timeline. June 30: The report's date for the system. July 10: The check is switched on. July 25: The auditor learns of it. August 12: The report is dated.
timeline 0..43
- 0 w=330 __June 30__ ;; The report's date // for the system
- 10 w=330 July 10 ;; The check is // switched on
- 25 w=330 July 25 ;; The auditor // learns of it
- 43 w=330 August 12 ;; The report // is dated
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00660">

In June, Year 2, the service auditor that reported on Bear Co.'s SOC 2® Type 2 examination for Year 1 on March 6 learns that monthly firewall reviews were never performed in the second half of Year 1. Its opinion on operating effectiveness would have been qualified. Management refuses to tell customers. What should the service auditor do?

- [o] Act on its own, with legal advice, to stop reliance on the report
  > When management will not inform users, the service auditor takes its own steps, usually with legal advice, to keep users from continuing to rely on the report.
- Do nothing further, since informing users is management's responsibility
  > The service auditor first works with management to inform users, but management's refusal does not end the matter. The service auditor then acts itself.
- Wait and address the matter in its report on Bear Co.'s Year 2 controls
  > The Year 2 report covers a different period. Users of the Year 1 report would go on relying on an opinion the service auditor knows is wrong.
- Inform only the customers that ask about the Year 1 report
  > Waiting for questions would leave other users relying on the report. The aim is to prevent further reliance by anyone relying on it.

Facts that become known after the report date and that existed at that date are subsequently discovered facts. The service auditor discusses them with management and determines whether the report would have been different had they been known; here it would have been, with a qualified opinion on operating effectiveness. The service auditor then works with management to inform users relying on the report and considers revising it. When management refuses, the service auditor takes its own steps, usually after consulting legal counsel, to keep users from continuing to rely on the report.

```drawing
id: FIG-ISC-00626
# When the service auditor has to act alone
text: Questions in order. Was it true at the report date, March 6? If no: The report stands. Would it have changed the report? If no: The report stands. Will management tell customers? If yes: Work with management. At the end: Act alone, with legal advice.
fork
- Was it true at the report date, March 6? | No > The report stands
- Would it have changed the report? | No > The report stands
- Will management tell customers? | Yes > Work with management
- (end) Act alone, with legal advice
```

</MultipleChoice>
