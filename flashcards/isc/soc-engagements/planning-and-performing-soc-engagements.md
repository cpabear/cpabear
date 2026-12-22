---
chapter: isc-planning-and-performing-soc-engagements
---

## service-auditor-vs-user-auditor
title: Service auditor vs. user auditor
section: the-parties

Firm A examines a payroll processor's system and controls. Firm B audits the financial statements of a small business that uses the processor. Which firm is the service auditor, and which is the user auditor?

???

**Firm A is the service auditor**: it reports on the service organization's system and controls. **Firm B is the user auditor**: it uses the SOC 1® report as audit evidence.

The payroll processor is the service organization, and the small business is a user entity.

## soc-1-purpose-and-users
title: SOC 1® purpose and users
section: types-of-soc-reports

Which controls does a SOC 1® report cover, and who may use it?

???

Controls at a service organization that are relevant to **user entities' internal control over financial reporting (ICFR)**.

Its use is **restricted** to management of the service organization, user entities, and user auditors.

## soc-2-vs-soc-3
title: SOC 2® vs. SOC 3®
section: types-of-soc-reports

A SOC 3® report covers the same subject as a SOC 2® report. What does it leave out, and who may use it?

???

It leaves out the **detailed system description and the tests**, and it is for **general use**, so a company can post it on its website.

A SOC 2® report's use is restricted to management, user entities, and other specified parties with enough knowledge to understand it.

## type-1-vs-type-2
title: Type 1 vs. Type 2
section: types-of-soc-reports

What does a Type 2 SOC report cover that a Type 1 report does not?

???

The **operating effectiveness** of controls, tested throughout a **period of time**, commonly 6 to 12 months.

A Type 1 report speaks as of a specific date and stops at the description and the suitability of the controls' design.

## report-needed-for-reliance
title: Relying on a provider's controls
section: types-of-soc-reports

A user auditor plans to rely on a service organization's controls to reduce control risk. Which type of report does the auditor generally need, and which period should it cover?

???

A **Type 2** report covering a period that **overlaps the user entity's fiscal year**. A Type 1 report says nothing about whether the controls operated effectively.

## soc-for-cybersecurity-use
title: Reporting on a cybersecurity program
section: soc-for-cybersecurity-examinations

Panda Industries makes furniture and provides no services to other entities. It wants an independent report on how it manages cybersecurity risk that it can give to lenders and investors. Which SOC examination fits?

???

**SOC for Cybersecurity.** It covers the whole cybersecurity risk management program of any kind of entity, and its report is for general use.

SOC 2® does not fit: it covers a system that a service organization uses to serve its customers, and the report is restricted.

## first-report-on-new-system
title: First report on a new system
section: choosing-type-1-or-type-2

Koala Co. launched its hosting system last month, and its customers want a SOC 2® report soon. Which type can it get now, and why not the other?

???

**Type 1.** A Type 2 report tests whether controls operated effectively throughout a period, and a new system has no history to test.

Koala moves to Type 2 once its controls have run for a period, usually 6 to 12 months.

## trust-services-categories
title: Trust Services categories
section: how-the-criteria-are-organized

What five categories do the Trust Services Criteria cover, and which one is in every SOC 2® report?

???

Security, availability, processing integrity, confidentiality, and privacy. **Security is always in scope**, because the common criteria are the criteria for security and also underlie every other category.

The other four are added when they are relevant to the service organization's commitments.

## common-criteria-cc1-cc5
title: Common criteria CC1 through CC5
section: how-the-criteria-are-organized

In the Trust Services Criteria, which framework do CC1 through CC5 follow, and what does each number cover?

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

In the Trust Services Criteria, what does each of the four supplemental common criteria, CC6 through CC9, address?

???

- **CC6:** logical and physical access
- **CC7:** system operations (detecting and responding to security events)
- **CC8:** change management
- **CC9:** risk mitigation (business disruption and vendor risk)

## points-of-focus
title: Points of focus
section: how-the-criteria-are-organized

Must management address every point of focus for a Trust Services criterion to be met?

???

**No.** Points of focus are characteristics that are often relevant to a criterion, offered as guidance. They are not criteria themselves.

## availability-vs-processing-integrity
title: Availability vs. processing integrity
section: matching-categories-to-commitments

Polar Co.'s platform was up all year, but it posted some customer payments twice. Which Trust Services category does the problem fall under: availability or processing integrity?

???

**Processing integrity.** It asks whether processing is complete, valid, accurate, timely, and authorized.

Availability asks only whether the system is up and can be used, which it was.

## description-wording-soc-1-vs-soc-2
title: Assertions about the description
section: managements-assertions

What must the system description do, in the words of management's assertion, in a SOC 1® engagement and in a SOC 2® engagement?

???

- **SOC 1®:** the description **fairly presents** the system.
- **SOC 2®:** the description presents the system **in accordance with the description criteria**.

The service auditor's opinion addresses the same matters as the assertion.

## assertion-refused
title: Refusal to provide an assertion
section: managements-assertions

Service organization management refuses to give the service auditor a written assertion. What does the service auditor do?

???

**Withdraws from the engagement**, where law or regulation permits. The written assertion about the description and the controls is a precondition of the engagement.

## scope-too-narrow
title: Request for a narrow scope
section: accepting-the-engagement

Kodiak Corp. processes insurance claims. It wants a SOC 1® report on the mailing of claim letters only, leaving out claim calculation and payment. Should the service auditor accept?

???

**No, unless Kodiak broadens the scope.** One condition for accepting is that the scope is not so limited that the report is unlikely to be useful to users. This one would tell user auditors almost nothing about the claims in their clients' financial statements.

## independence-from-whom
title: Independence in a SOC engagement
section: independence

From which of these should a service auditor be independent: the service organization, its user entities, and its subservice organizations?

???

- **Service organization:** yes, always.
- **User entities:** no.
- **Subservice organizations:** only under the **inclusive method**, because their controls are then part of what the service auditor reports on. Under the carve-out method, independence from them is not required.

## readiness-then-examination
title: Readiness assessment before an examination
section: readiness-assessments

May one CPA firm perform a SOC 2® readiness assessment for a client and later perform the client's SOC 2® examination?

???

**Yes, if the readiness work does not impair its independence.** The firm may point out gaps and recommend fixes, but management must decide which controls to adopt and must design, implement, and operate them.

If the firm set up a control itself, it would later be examining its own work.

## soc-materiality
title: Materiality in a SOC engagement
section: materiality

In a SOC engagement, what does materiality relate to, and what kind of factors carry great weight?

???

It relates to the **subject matter**: the system description and the controls, not the financial statements of any user entity.

**Qualitative** factors carry great weight, because much of the subject matter cannot be measured in dollars.

## subservice-organization-test
title: Subservice organization test
section: subservice-organizations

What two conditions must a vendor meet to be a subservice organization?

???

1. Its services are **part of the service organization's system** provided to user entities.
2. Its **controls are necessary**, in combination with the service organization's controls, for the objectives to be achieved.

## vendor-work-fully-reviewed
title: Vendor whose work is checked
section: subservice-organizations

A vendor keys data into Bear Co.'s payroll system. Bear Co.'s staff check every item the vendor enters, and those checks alone are enough to achieve the control objectives. Is the vendor a subservice organization?

???

**No.** The vendor's work is part of the system, but its controls are not necessary: Bear Co.'s own controls achieve the objectives by themselves. Both conditions must hold.

## inclusive-vs-carve-out
title: Inclusive vs. carve-out method
section: inclusive-and-carve-out-methods

How do the inclusive and carve-out methods differ in what the service auditor tests?

???

- **Inclusive:** the subservice organization's relevant controls are in scope and **tested**. Its management also gives a written assertion.
- **Carve-out:** its controls are excluded and **not tested**. The service auditor still tests the service organization's own controls for **monitoring** the subservice organization.

## changing-the-method
title: Switching methods mid-engagement
section: choosing-and-changing-the-method

The service auditor finds deviations at a subservice organization presented by the inclusive method. Management asks to switch it to the carve-out method. Should the service auditor agree?

???

**No.** A change in terms needs a **reasonable justification**, such as a change in circumstances that affects users' needs. Keeping deviations out of the report is not one.

If management will not let the original engagement continue, the service auditor withdraws where law or regulation permits.

## carved-out-hosting-provider
title: Hosting provider carved out
section: inclusive-and-carve-out-methods

Bear Co. carves out Kingfisher Industries, which hosts its servers. Which does Bear Co.'s service auditor test: Kingfisher's data center access controls, or Bear Co.'s monitoring of Kingfisher?

???

**Only Bear Co.'s monitoring of Kingfisher.**

Kingfisher's controls are excluded. Bear Co.'s description identifies Kingfisher, describes its hosting services, and lists the controls it is assumed to perform (**CSOCs**).

## assurance-over-a-carved-out-host
title: Assurance over a carved-out host
section: inclusive-and-carve-out-methods

A payroll processor's SOC 2® report carves out the company that hosts its servers. Where can the processor's customers get assurance about physical security at the hosting company?

???

Usually from the hosting company's **own SOC report**. The processor's report gives no assurance over controls it carves out.

## commitment-vs-requirement
title: Service commitment vs. system requirement
section: service-commitments-and-system-requirements

Polar Co. promises customers that support will answer within 4 hours. To meet the promise, its policy requires two agents on every shift. In a SOC 2® engagement, which is the service commitment and which the system requirement?

???

The 4-hour promise is the **service commitment**: a declaration to user entities about the system. The staffing policy is a **system requirement**: a specification of how the system should function to meet commitments.

Achieving both is the "entity's objectives" that the Trust Services Criteria refer to.

## cuec-vs-csoc
title: CUECs vs. CSOCs
section: complementary-user-entity-controls-cuecs

Who performs complementary user entity controls (CUECs), who performs complementary subservice organization controls (CSOCs), and does the service auditor test either?

???

- **CUECs:** the user entities.
- **CSOCs:** a carved-out subservice organization.

Management assumes both in designing the system and lists both in the description. The service auditor tests **neither**, so a user auditor who relies on the report must consider whether the client performs the CUECs.

## separate-communication-lines
title: Separate communication lines
section: separate-communication-lines

In the Trust Services Criteria, what is a separate communication line for, and who should receive its reports?

???

It is a **fail-safe**, such as a whistleblower hotline, that lets people report anonymously or confidentially when the normal channels are inoperative or ineffective.

Reports should reach someone **outside the chain of command** they may concern, such as the audit committee or the chief compliance officer.

## testing-reporting-channels
title: Examining problem reporting channels
section: reporting-mechanisms-for-failures-incidents-concerns-and-complaints

Customers report outages through a help desk portal, and employees report concerns to a security mailbox. How does a service auditor learn how these channels work?

???

- **Inspect** the documents that tell people how to report, such as policies, training materials, and contracts.
- **Inquire** of staff and **observe** how reports are received, logged, and routed.
- **Trace** a sample of reports to their resolution.

## criteria-for-reporting-channels
title: Criteria on reporting problems
section: reporting-mechanisms-for-failures-incidents-concerns-and-complaints

Which common criteria expect a service organization to tell its personnel and its external users how to report failures, incidents, concerns, and complaints?

???

**CC2.2** for personnel (internal communication) and **CC2.3** for external users.

Incident response (CC7) depends on those reports reaching the right people.

## inquiry-alone
title: Relying on inquiry
section: testing-operating-effectiveness

Can a service auditor conclude from inquiry alone that a control operated effectively?

???

**No, never.** Inquiry is combined with **inspection, observation, or reperformance** to learn how the control was applied, how consistently, and by whom or by what means.

## superseded-control
title: Control replaced during the period
section: testing-operating-effectiveness

A Type 2 examination covers a calendar year. On August 1, a new control replaced an old one. Which control does the service auditor test?

???

**Both**, where the old (superseded) control matters to the objectives. The opinion covers the whole period, and the new control says nothing about January through July.

## representations-refused
title: Refusal to provide representations
section: managements-written-representations

Management refuses to provide written representations the service auditor requested. What kind of problem is this, and what can it lead to?

???

A **scope limitation**. It usually rules out an unmodified opinion. Depending on which representations are missing, it can lead to a **qualified opinion, a disclaimer, or withdrawal**.

Representations are required in every SOC 1® and SOC 2® engagement and are dated as of the service auditor's report.

## subsequent-event-vs-discovered-fact
title: Subsequent event vs. discovered fact
section: subsequent-events-and-subsequently-discovered-facts

In a SOC engagement, which date separates a subsequent event from a subsequently discovered fact?

???

The **date of the service auditor's report**.

- **Subsequent events** fall between the end of the period and that date.
- **Subsequently discovered facts** become known to the service auditor after it.

## duty-to-look-for-events
title: Duty to look for later events
section: subsequent-events-and-subsequently-discovered-facts

Must a service auditor look for events that occur between the end of the period and its report date? Must it look for facts after the report date?

???

**Before the report date, yes.** It asks management about subsequent events and performs other procedures, such as reading minutes.

**After the report date, no.** But it must respond if facts come to light that might have changed the report.

## two-kinds-of-subsequent-event
title: Classifying subsequent events
section: subsequent-events-and-subsequently-discovered-facts

A SOC 2® period ended December 31, Year 1. In January, before the report date, Kodiak (a) learns that a hacker had access to its system in October and (b) replaces its database platform. Which can affect the opinion on Year 1?

???

**Only (a).** It is evidence about conditions during the period, so it may change the description or the opinion on the controls.

(b) arose after the period. It does not affect the opinion, but it should be disclosed if users would be misled without knowing it.

## fabricated-evidence-found-later
title: Fabricated evidence comes to light
section: subsequent-events-and-subsequently-discovered-facts

A SOC 1® report is dated November 14. On December 5, the service auditor learns that a key control failed for half the period and its evidence was fabricated. Is this a subsequent event or a subsequently discovered fact?

???

**A subsequently discovered fact.** The facts existed at the report date but became known only **after** it.

Had they been known, the opinion would likely have been modified.

## response-to-discovered-facts
title: Responding to facts found later
section: subsequent-events-and-subsequently-discovered-facts

After its report date, a service auditor learns of facts that would have changed the report. What should it do?

???

1. Discuss the facts with management promptly.
2. Ask management to **inform users** who rely on the report, and consider issuing a **revised report**.
3. If management refuses, **act itself** to prevent further reliance, usually with legal advice.
