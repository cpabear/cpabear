---
chapter: isc-planning-and-performing-soc-engagements
---

## service-auditor-vs-user-auditor
title: Service auditor vs. user auditor
section: the-parties

Firm A examines a processor; Firm B audits its client.

Service auditor? User auditor?

???

**Firm A is the service auditor**: it reports on the service organization's system and controls. **Firm B is the user auditor**: it uses the SOC 1® report as audit evidence.

The payroll processor is the service organization, and the small business is a user entity.

## soc-1-purpose-and-users
title: SOC 1® purpose and users
section: types-of-soc-reports

SOC 1® report: controls covered, who may use it

???

Controls at a service organization that are relevant to **user entities' internal control over financial reporting (ICFR)**.

Its use is **restricted** to management of the service organization, user entities, and user auditors.

## soc-2-purpose-and-users
title: SOC 2® purpose and users
section: types-of-soc-reports

SOC 2® report: controls covered, who may use it

???

Controls at a service organization relevant to **security, availability, processing integrity, confidentiality, or privacy**.

Its use is **restricted** to management, user entities, and other parties with enough knowledge to understand it, such as business partners, **prospective customers**, and regulators.

## soc-1-vs-soc-2-criteria
title: SOC 1® vs. SOC 2® criteria
section: types-of-soc-reports

SOC 1® vs. SOC 2®: controls are measured against what?

???

- **SOC 1®:** **control objectives** that management specifies, relevant to user entities' financial reporting.
- **SOC 2®:** the AICPA's **Trust Services Criteria**.

## soc-2-vs-soc-3
title: SOC 2® vs. SOC 3®
section: types-of-soc-reports

What a SOC 3® leaves out of a SOC 2®

???

It leaves out the **detailed system description and the tests**, and it is for **general use**, so a company can post it on its website.

A SOC 2® report's use is restricted to management, user entities, and other specified parties with enough knowledge to understand it.

## soc-restricted-or-general-use
title: Restricted use or general use
section: types-of-soc-reports

Restricted or general use: SOC 1®, SOC 2®, SOC 3®, SOC for Cybersecurity?

???

- **Restricted:** SOC 1® and SOC 2®, Type 1 and Type 2 alike
- **General use:** SOC 3® and SOC for Cybersecurity

## type-1-vs-type-2
title: Type 1 vs. Type 2
section: types-of-soc-reports

What a Type 2 SOC report adds to a Type 1

???

The **operating effectiveness** of controls, tested throughout a **period of time**, commonly 6 to 12 months.

A Type 1 report speaks as of a specific date and stops at the description and the suitability of the controls' design.

## report-needed-for-reliance
title: Relying on a provider's controls
section: types-of-soc-reports

User auditor relying on a provider's controls: report needed

???

A **Type 2** report covering a period that **overlaps the user entity's fiscal year**. A Type 1 report says nothing about whether the controls operated effectively.

## soc-for-cybersecurity-use
title: Reporting on a cybersecurity program
section: soc-for-cybersecurity-examinations

Furniture maker's cybersecurity report for investors: which SOC?

???

**SOC for Cybersecurity.** It covers the whole cybersecurity risk management program of any kind of entity, and its report is for general use.

SOC 2® does not fit: it covers a system that a service organization uses to serve its customers, and the report is restricted.

## first-report-on-new-system
title: First report on a new system
section: choosing-type-1-or-type-2

SOC 2® on Koala's month-old system: which type?

???

**Type 1.** A Type 2 report tests whether controls operated effectively throughout a period, and a new system has no history to test.

Koala moves to Type 2 once its controls have run for a period, usually 6 to 12 months.

## trust-services-categories
title: Trust Services categories
section: how-the-criteria-are-organized

Five Trust Services categories

???

Security, availability, processing integrity, confidentiality, and privacy. **Security is always in scope**, because the common criteria are the criteria for security and also underlie every other category.

The other four are added when they are relevant to the service organization's commitments.

## matching-trust-services-categories
title: Matching promises to categories
section: matching-categories-to-commitments

Trust Services category?

(a) 99.9% uptime

(b) Payments posted accurately

(c) Business plans kept secret

???

(a) **Availability:** the system is up and can be used.

(b) **Processing integrity:** processing is complete, valid, accurate, timely, and authorized.

(c) **Confidentiality:** information designated as confidential is protected. **Privacy** covers only personal information.

## common-criteria-cc1-cc5
title: Common criteria CC1 through CC5
section: how-the-criteria-are-organized

CC1 through CC5: framework and topics

???

The **COSO** *Internal Control - Integrated Framework*. Its 17 principles appear as criteria, grouped by component:

- CC1: control environment
- CC2: communication and information
- CC3: risk assessment
- CC4: monitoring activities
- CC5: control activities

## supplemental-criteria-cc6-cc9
title: Supplemental criteria CC6 through CC9
section: how-the-criteria-are-organized

CC6 through CC9: what each addresses

???

- **CC6:** logical and physical access
- **CC7:** system operations (detecting and responding to security events)
- **CC8:** change management
- **CC9:** risk mitigation (business disruption and vendor risk)

## common-vs-additional-criteria
title: Common vs. additional criteria
section: how-the-criteria-are-organized

Common criteria vs. additional specific criteria

???

- **Common criteria (CC1 to CC9):** apply in **every SOC 2®** engagement. They are the complete criteria for **security**, which has no others.
- **Additional specific criteria:** apply only when their category is in scope: availability (A), processing integrity (PI), confidentiality (C), and privacy (P).

## points-of-focus
title: Points of focus
section: how-the-criteria-are-organized

Trust Services: must every point of focus be addressed?

???

**No.** Points of focus are characteristics that are often relevant to a criterion, offered as guidance. They are not criteria themselves.

## trust-services-subject-matters
title: What the criteria can measure
section: the-trust-services-criteria

Trust Services Criteria: used only for service organizations?

???

**No.** A practitioner can report on controls:

- Within a service organization's system
- In an entity's **cybersecurity risk management program**
- Over a system that **produces or distributes products**
- At **any level of an entity**: the whole, a division, a function, or a type of information

## availability-vs-processing-integrity
title: Availability vs. processing integrity
section: matching-categories-to-commitments

System up, payments posted twice: availability or processing integrity?

???

**Processing integrity.** It asks whether processing is complete, valid, accurate, timely, and authorized.

Availability asks only whether the system is up and can be used, which it was.

## soc-assertion-matters
title: What management asserts
section: managements-assertions

SOC 1® or SOC 2® assertion: Type 1 vs. Type 2

???

**Type 1**, as of a date: the **description** and the **suitability of design** of controls.

**Type 2**, throughout a period: both of those **and the operating effectiveness** of controls.

## soc-3-assertion
title: SOC 3® assertion
section: managements-assertions

SOC 3®: what management asserts

???

One thing: the controls were **effective throughout the period** to provide reasonable assurance that the service commitments and system requirements were achieved, based on the applicable Trust Services Criteria.

It asserts nothing about a description, because a SOC 3® has no detailed one.

## description-wording-soc-1-vs-soc-2
title: Assertions about the description
section: managements-assertions

Assertion on the description: SOC 1® vs. SOC 2® wording

???

- **SOC 1®:** the description **fairly presents** the system.
- **SOC 2®:** the description presents the system **in accordance with the description criteria**.

The service auditor's opinion addresses the same matters as the assertion.

## assertion-refused
title: Refusal to provide an assertion
section: managements-assertions

Management refuses a SOC assertion: auditor's response

???

**Withdraws from the engagement**, where law or regulation permits. The written assertion about the description and the controls is a precondition of the engagement.

## scope-too-narrow
title: Request for a narrow scope
section: accepting-the-engagement

Kodiak processes claims; wants a SOC 1® report on letter mailing only. Accept?

???

**No, unless Kodiak broadens the scope.** One condition for accepting is that the scope is not so limited that the report is unlikely to be useful to users. This one would tell user auditors almost nothing about the claims in their clients' financial statements.

## independence-from-whom
title: Independence in a SOC engagement
section: independence

Service auditor: independent of whom?

???

- **Service organization:** yes, always.
- **User entities:** no.
- **Subservice organizations:** only under the **inclusive method**, because their controls are then part of what the service auditor reports on. Under the carve-out method, independence from them is not required.

## readiness-then-examination
title: Readiness assessment before an examination
section: readiness-assessments

Readiness assessment, then SOC 2® examination: same firm allowed?

???

**Yes, if the readiness work does not impair its independence.** The firm may point out gaps and recommend fixes, but management must decide which controls to adopt and must design, implement, and operate them.

If the firm set up a control itself, it would later be examining its own work.

## soc-materiality
title: Materiality in a SOC engagement
section: materiality

Materiality in a SOC engagement

???

It relates to the **subject matter**: the system description and the controls, not the financial statements of any user entity.

**Qualitative** factors carry great weight, because much of the subject matter cannot be measured in dollars.

## service-organization-risk-assessment
title: Service organization's risk assessment
section: risk-assessment

Risk assessment required of service organization management

???

**Identify the risks that threaten its objectives and design controls to address them.**

- **SOC 1®:** risks to achieving the control objectives.
- **SOC 2®:** risks to the service commitments and system requirements. The process itself is evaluated under **CC3**.

## service-auditor-risk-assessment
title: Service auditor's risk assessment
section: risk-assessment

Service auditor's risk assessment: risks of what, and what they drive

???

The risks that:

- The **description** is not presented as required.
- Controls were **not suitably designed** or did not **operate effectively**.

They drive the **nature, timing, and extent** of testing. The service auditor also considers fraud and recent system changes.

## subservice-organization-test
title: Subservice organization test
section: subservice-organizations

Subservice organization: two conditions

???

1. Its services are **part of the service organization's system** provided to user entities.
2. Its **controls are necessary**, in combination with the service organization's controls, for the objectives to be achieved.

## vendor-work-fully-reviewed
title: Vendor whose work is checked
section: subservice-organizations

Bear Co.'s own controls suffice: is its vendor a subservice organization?

???

**No.** The vendor's work is part of the system, but its controls are not necessary: Bear Co.'s own controls achieve the objectives by themselves. Both conditions must hold.

## inclusive-vs-carve-out
title: Inclusive vs. carve-out method
section: inclusive-and-carve-out-methods

Inclusive vs. carve-out method

???

- **Inclusive:** the subservice organization's relevant controls are in scope and **tested**. Its management also gives a written assertion.
- **Carve-out:** its controls are excluded and **not tested**. The service auditor still tests the service organization's own controls for **monitoring** the subservice organization.

## when-carve-out-fits
title: Choosing between the methods
section: inclusive-and-carve-out-methods

Inclusive or carve-out: which is more common, and why?

???

**Carve-out.** The inclusive method needs the subservice organization to **cooperate**: allow testing and give a written assertion. Large cloud hosts rarely agree.

Inclusive is most practical when the two are closely related, such as members of the same corporate group.

## changing-the-method
title: Switching methods mid-engagement
section: choosing-and-changing-the-method

Subservice deviations found: may management switch to carve-out?

???

**No.** A change in terms needs a **reasonable justification**, such as a change in circumstances that affects users' needs. Keeping deviations out of the report is not one.

If management will not let the original engagement continue, the service auditor withdraws where law or regulation permits.

## commitment-vs-requirement
title: Service commitment vs. system requirement
section: service-commitments-and-system-requirements

SOC 2®: Polar promises 4-hour support; its policy requires two agents per shift.

Commitment? Requirement?

???

The 4-hour promise is the **service commitment**: a declaration to user entities about the system. The staffing policy is a **system requirement**: a specification of how the system should function to meet commitments.

Achieving both is the "entity's objectives" that the Trust Services Criteria refer to.

## cuec-definition
title: Complementary user entity control
section: complementary-user-entity-controls-cuecs

Complementary user entity control (CUEC)

???

A control that management, in designing its system, **assumed user entities would perform**, and that is **necessary to achieve the objectives**.

It is listed in the system description so users know what is expected of them, such as removing their own departed employees' accounts.

## cuec-vs-csoc
title: CUECs vs. CSOCs
section: complementary-user-entity-controls-cuecs

CUECs vs. CSOCs

???

Both are controls management assumed **someone else** performs:

- **CUECs:** the **user entities**.
- **CSOCs:** a **carved-out subservice organization**.

Both are listed in the description, and the service auditor tests **neither**. A user auditor who relies on the report must consider whether the client performs the CUECs.

## separate-communication-lines
title: Separate communication lines
section: separate-communication-lines

Separate communication line

???

It is a **fail-safe**, such as a whistleblower hotline, that lets people report anonymously or confidentially when the normal channels are inoperative or ineffective.

Reports should reach someone **outside the chain of command** they may concern, such as the audit committee or the chief compliance officer.

## testing-reporting-channels
title: Examining problem reporting channels
section: reporting-mechanisms-for-failures-incidents-concerns-and-complaints

Problem reporting channels: service auditor's procedures

???

- **Inspect** the documents that tell people how to report, such as policies, training materials, and contracts.
- **Inquire** of staff and **observe** how reports are received, logged, and routed.
- **Trace** a sample of reports to their resolution.

## inquiry-alone
title: Relying on inquiry
section: testing-operating-effectiveness

Is inquiry alone enough to test a control?

???

**No, never.** Inquiry is combined with **inspection, observation, or reperformance** to learn how the control was applied, how consistently, and by whom or by what means.

## superseded-control
title: Control replaced during the period
section: testing-operating-effectiveness

Type 2, calendar year: control replaced August 1. Test which?

???

**Both**, where the old (superseded) control matters to the objectives. The opinion covers the whole period, and the new control says nothing about January through July.

## written-representations-required
title: Written representations in SOC engagements
section: managements-written-representations

SOC written representations: when required, date, and from whom

???

- **Required** in every SOC 1® and SOC 2® engagement.
- **Dated** as of the date of the service auditor's report.
- **From** service organization management, and also from subservice organization management under the **inclusive method**.

## representations-refused
title: Refusal to provide representations
section: managements-written-representations

SOC: written representations refused. Kind of problem?

???

A **scope limitation**. It usually rules out an unmodified opinion. Depending on which representations are missing, it can lead to a **qualified opinion, a disclaimer, or withdrawal**.

## subsequent-event-vs-discovered-fact
title: Subsequent event vs. discovered fact
section: subsequent-events-and-subsequently-discovered-facts

Subsequent event vs. subsequently discovered fact: dividing date

???

The **date of the service auditor's report**.

- **Subsequent events** fall between the end of the period and that date.
- **Subsequently discovered facts** become known to the service auditor after it.

## duty-to-look-for-events
title: Duty to look for later events
section: subsequent-events-and-subsequently-discovered-facts

Must a service auditor look for events before its report date? After?

???

**Before the report date, yes.** It asks management about subsequent events and performs other procedures, such as reading minutes.

**After the report date, no.** But it must respond if facts come to light that might have changed the report.

## two-kinds-of-subsequent-event
title: Classifying subsequent events
section: subsequent-events-and-subsequently-discovered-facts

January, before the Year 1 SOC 2® report: (a) October hack found, (b) database platform replaced.

Which can affect the opinion?

???

**Only (a).** It is evidence about conditions during the period, so it may change the description or the opinion on the controls.

(b) arose after the period. It does not affect the opinion, but it should be disclosed if users would be misled without knowing it.

## response-to-discovered-facts
title: Responding to facts found later
section: subsequent-events-and-subsequently-discovered-facts

Subsequently discovered facts: service auditor's three steps

???

1. Discuss the facts with management promptly.
2. Ask management to **inform users** who rely on the report, and consider issuing a **revised report**.
3. If management refuses, **act itself** to prevent further reliance, usually with legal advice.
