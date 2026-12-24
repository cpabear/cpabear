---
chapter: isc-the-system-description
---

## who-drafts-description
title: Drafting the system description
section: what-the-description-is-and-who-relies-on-it

System description: who prepares it?

???

**Service organization management** prepares it, as the responsible party.

A service auditor who drafted it would be assuming a management responsibility and then evaluating its own work, which **threatens independence**.

## answering-managements-questions
title: Answering management's questions
section: what-the-description-is-and-who-relies-on-it

May a service auditor answer questions about the description?

???

**Yes.** The service auditor may answer management's questions. What it should not do is draft the description.

## clean-opinion-on-description
title: Unmodified opinion on the description
section: what-the-description-is-and-who-relies-on-it

Clean opinion on a SOC 2® description: what it says of controls

???

**Nothing.** The description is a subject matter of its own. Whether controls were suitably designed and operated effectively is covered by separate opinions.

## source-of-description-criteria
title: Source of the description criteria
section: what-the-description-is-and-who-relies-on-it

Description criteria source: SOC 1® vs. SOC 2®

???

- **SOC 1®:** management's own criteria, stated in its assertion, which must include at least the elements listed in AT-C section 320.
- **SOC 2®:** the AICPA's nine published description criteria, **DC1 to DC9**, in DC section 200.

## criteria-without-soc-1-counterpart
title: Criteria with no SOC 1® counterpart
section: what-the-description-is-and-who-relies-on-it

Three SOC 2® description criteria SOC 1® lacks

???

1. **DC2:** service commitments and system requirements
2. **DC4:** system incidents
3. **DC8:** criteria that are not relevant

SOC 1® relies instead on management's **control objectives**, which the service auditor judges for reasonableness.

## reasonable-control-objectives
title: Evaluating control objectives
section: the-soc-1-criteria-in-at-c-section-320

Why judge control objectives for reasonableness only in SOC 1®?

???

In SOC 1®, **management writes its own control objectives**, so the service auditor asks whether they cover the services that affect user entities' financial statements. In SOC 2®, **the criteria are fixed**.

## errors-in-transaction-flow
title: Transaction flow in a SOC 1® description
section: transactions-errors-and-other-events

SOC 1® description covers only clean items: what is missing?

???

**How errors are corrected:** how the system rejects or suspends an input that fails an edit check, who investigates it, and how the corrected item is resubmitted. Errors are where misstatements begin, so user auditors care most about these procedures.

## non-transaction-events
title: Events other than transactions
section: transactions-errors-and-other-events

SOC 1® non-transaction event: early loan payoff or rate reset?

???

**The rate reset.** The system captures it on its own, with no transaction behind it. The description must explain how the system captures it and how the result reaches user entities' records and reports.

## suitable-criteria
title: Suitable criteria
section: suitable-and-available-criteria

Suitable criteria: four characteristics

???

1. **Relevant** to the subject matter
2. **Objective:** free from bias
3. **Measurable:** they permit reasonably consistent evaluations
4. **Complete:** they do not leave out factors that could reasonably be expected to affect users' decisions

The criteria must also be **available** to the intended users.

## description-not-in-accordance
title: Statements that fail the criteria
section: the-soc-2-description-criteria-one-by-one

SOC 2® description: three kinds of failing statements

???

1. It states or implies that **IT components exist** when they do not.
2. It states or implies that **processes and controls have been implemented** when they are not being performed.
3. It contains statements that **cannot be objectively evaluated**, such as advertising claims.

## true-but-incomplete-description
title: True but incomplete description
section: the-soc-2-description-criteria-one-by-one

SOC 2® description true but incomplete by oversight: criteria met?

???

**No.** The description must not omit or distort such information, whether **inadvertently or intentionally**.

## principal-commitments
title: Commitments to disclose under DC2
section: dc1-and-dc2-services-commitments-and-requirements

DC2: state 99.9% uptime promised to all, or one customer's custom report? Is citing the contracts enough?

???

**The uptime commitment.** DC2 asks for the principal commitments, those that help a broad range of users understand the service and the controls.

It must actually be stated: referring readers to the contracts does not meet DC2.

## five-system-components
title: Components of a system
section: dc3-system-components-and-boundaries

DC3: five components of a system

???

1. Infrastructure
2. Software
3. People
4. Procedures
5. Data

The specific aspects of these five that are necessary to provide the services mark the system's **boundaries**.

## functions-outside-boundaries
title: Functions outside the boundaries
section: dc3-system-components-and-boundaries

Users may wrongly assume invoicing was covered: SOC 2® description's duty

???

**Say clearly that invoicing is not part of the system.** The same goes for any function that users might be confused about, such as converting new customers' data in a separate system.

## system-event-vs-incident
title: System event vs. system incident
section: dc4-system-incidents

When a system event becomes a system incident

???

When it **requires action by management** to prevent or reduce its impact.

A system event is any occurrence that could disrupt operations and lead to a failure to achieve the service commitments or system requirements.

## incidents-to-disclose
title: Incidents DC4 covers
section: dc4-system-incidents

DC4: two kinds of incidents to disclose

???

Incidents that:

1. Resulted from controls that were **not suitably designed or operating effectively**, or
2. Otherwise caused a **significant failure to achieve a commitment or requirement**.

They are not limited to breaches: an outage that badly misses an availability commitment counts.

## incident-disclosure-content
title: Content of an incident disclosure
section: dc4-system-incidents

SOC 2® system incident disclosure: three items

???

1. Its **nature**
2. Its **timing**
3. Its **extent (or effect) and disposition**

It leaves out detail that would help an attacker.

## disclosed-incident-effect
title: Effect of disclosing an incident
section: dc4-system-incidents

Does disclosing an incident settle the failed control behind it?

???

**No.** Disclosure makes the description right, but it does not cure the control failure. The service auditor still evaluates whether the related criteria were met, and a disclosed incident often leads to a modified opinion on design or operating effectiveness.

## describing-a-control
title: Describing a control
section: dc5-and-dc6-controls-and-cuecs

SOC 2® description of a control: four things to show

???

**Who** performs it, **what** it is applied to, **how** it works, and **when**.

Only controls actually implemented belong in the description.

## cuec-vs-user-responsibility
title: CUEC vs. user entity responsibility
section: dc5-and-dc6-controls-and-cuecs

Which is a CUEC?

(a) Customers supply accurate data

(b) Customers remove departed users

???

**(b).** A CUEC is a control that management assumed user entities would implement when it designed the system, and that is necessary to meet the commitments.

(a) is a broader **user entity responsibility**. The description ordinarily says only how such duties are communicated, usually in contracts and manuals.

## carve-out-disclosures
title: Carve-out disclosures under DC7
section: dc7-subservice-organizations

SOC 2® carve-out disclosure: three items

???

1. The **nature of its services**
2. Each **applicable criterion** its controls are intended to meet
3. The **types of controls** assumed to operate there (the CSOCs)

It does not give the subservice organization's detailed processing or controls.

## reviewing-a-vendor-report
title: Monitoring through a vendor's SOC report
section: monitoring-a-subservice-organization

Bear Co. gets and files a vendor's SOC 2® report: monitoring control?

???

**No.** Obtaining a report is not a control. A review that counts:

- Checks that the report covers the services used and enough of the period.
- Reads the opinion and any deviations.
- Evaluates how the deviations affect Bear Co. and follows up.
- Confirms that Bear Co. performs the CUECs the report lists.

## cloud-control-placement
title: Controls in the cloud
section: shared-responsibility-with-a-cloud-provider

Kodiak on carved-out IaaS: who controls data center security? OS patching?

???

- **Data center security:** the provider's, listed as a CSOC under DC7.
- **Operating system patching:** Kodiak's own, described under DC5 and tested by the service auditor.

Under platform as a service (PaaS), the provider would patch the operating system.

## outsourced-criterion
title: Outsourced activity and DC8
section: dc8-and-dc9-criteria-not-relevant-and-significant-changes

Does outsourcing drive disposal make its criterion not relevant?

???

**No.** Outsourcing an activity does not make its criterion irrelevant: the criterion still applies and is met through CSOCs.

A policy that forbids an activity does not make a criterion irrelevant either. The description must still cover the controls that prevent or detect the activity.

## significant-change-disclosure
title: Changes during the period
section: dc8-and-dc9-criteria-not-relevant-and-significant-changes

SOC 2® Type 2: what to say of each significant change

???

The **date** of the change and how the system differed **before and after** it.

A Type 1 description presents the system as of one date, so an earlier change simply appears as part of the system.

## not-relevant-vs-not-met
title: Not relevant vs. not met
section: not-relevant-versus-not-met

Trust Services criterion: not relevant vs. not met

???

- **Not relevant:** the activity or risk it addresses is not part of the system.
- **Not met:** the activity is part of the system, but the controls to address it are missing or do not work.

Having no controls for a criterion never makes it irrelevant. That is a possible design deficiency.

## criterion-type-1-never-addresses
title: Criterion only for Type 2
section: dc8-and-dc9-criteria-not-relevant-and-significant-changes

Description criterion a SOC 2® Type 1 never addresses

???

**DC9**, significant changes during the period. A Type 1 description presents the system as of one date, so there is no period to cover.

## billing-system-and-scanner
title: Billing system and vulnerability scanner
section: dc3-system-components-and-boundaries

Inside the system boundaries: billing or the security scanner?

???

**The scanner.** Tools that help operate controls are likely part of the system, and the controls that rely on the scanner cannot be evaluated without it.

Billing can be outside: invoicing is one of the criteria's own examples.

## separate-data-migration
title: Migration of new customers' data
section: dc3-system-components-and-boundaries

Can a separate team's data migration be outside SOC 2® boundaries?

???

**Yes, if it really is a separate system.** The description should say so clearly, since readers might assume the examination covered it.

## attack-absorbed-database-lost
title: Two events to consider under DC4
section: dc4-system-incidents

Must DC4 disclose it?

(a) Attack absorbed, no downtime

(b) Database deleted through access overdue for removal

???

**Only (b).** It resulted from a control that did not operate effectively, and it is likely a significant failure to meet commitments.

In (a), the controls worked as designed and no commitment was missed, so it ordinarily need not be disclosed.

## consent-handled-by-employers
title: Consent handled by employers
section: dc8-and-dc9-criteria-not-relevant-and-significant-changes

Employers obtain consent: can P2.1 (consent) be not relevant to their processor?

???

**Yes, if it gives the reason.** When user entities collect the information and provide choice and consent, P2.1 can be disclosed as not relevant to the system.

## policy-against-disclosures
title: Policy against disclosures
section: dc8-and-dc9-criteria-not-relevant-and-significant-changes

Does a policy banning disclosures make their criteria not relevant?

???

**No.** A policy that prohibits an activity does not make a criterion irrelevant. The description must cover the policy and the **controls that prevent or detect** such disclosures.

## vendor-report-cuecs
title: CUECs in a vendor's own report
section: understanding-the-system-and-its-boundaries

CUECs in Bear Co.'s data center vendor's report: who performs them?

???

**Bear Co.** It is the vendor's user entity. If it does not perform them, the vendor's controls may not work as Bear Co. assumes, so its service auditor looks for them among Bear Co.'s controls for monitoring the vendor.

## boundary-question
title: Deciding what is inside the boundaries
section: worked-example-bear-cos-payroll-system

Inside the system boundaries: SIEM tool, problem-report email box, billing?

???

**The SIEM tool and the email box.** The question for each item is whether it is needed to **provide the service or meet the commitments**. The tool operates security controls, and the email box is how clients report errors and security concerns.

Billing can stay outside if the description says so.

## boundary-split-item
title: HR system and the boundaries
section: worked-example-bear-cos-payroll-system

HR system that notifies IT of departures: inside the system boundaries?

???

**No, but the notice is.** The HR system is not part of the service. Its termination notice starts the procedure for removing the employee's access, so the notice belongs inside.

## rolled-forward-description
title: Rolling forward last year's description
section: managements-process-for-preparing-the-description

SOC 2® description copied from last year: three likely errors

???

The ones about what is new this year:

- **Incidents** (DC4)
- **Vendors** (DC7)
- **Significant changes** (DC9)

A weak process calls for more corroboration by the service auditor.

## records-that-reveal-gaps
title: Records outside the logs
section: records-that-reveal-incidents-and-changes

Payments to an unlisted hosting company: description criterion in doubt?

???

**DC7, subservice organizations.** Records kept for other purposes test whether the disclosures are complete.

In the same way, service credits paid to customers and customer complaints can reveal incidents (DC4) that the incident log misses.
