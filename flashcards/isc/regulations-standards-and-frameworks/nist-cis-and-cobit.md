---
chapter: isc-nist-cis-and-cobit
---

## csf-three-parts
title: Three parts of the NIST CSF
section: nist-cybersecurity-framework-csf

What are the three parts of the NIST Cybersecurity Framework (CSF)?

???

- **Core:** cybersecurity outcomes, organized into Functions, Categories, and Subcategories.
- **Tiers:** four levels of how rigorous the organization's cybersecurity risk governance and management practices are.
- **Organizational Profiles:** its current or target posture, in terms of Core outcomes.

## csf-six-functions
title: NIST CSF 2.0 Functions
section: the-core-six-functions

Name the six Functions of the NIST CSF 2.0 Core. Which one is new in version 2.0?

???

**Govern, Identify, Protect, Detect, Respond, Recover** (G-I-P-D-R-R). **Govern** is new.

They operate at the same time and continuously, not in sequence, with Govern at the center informing the other five.

## csf-supplier-requirements-function
title: Function for supplier requirements
section: the-core-six-functions

Under NIST CSF 2.0, which Function covers setting the cybersecurity requirements suppliers must meet and monitoring them over the relationship?

???

**Govern.** Cybersecurity supply chain risk management is one of its Categories, along with risk management strategy, roles and responsibilities, policy, and oversight.

The trap is Identify, where CSF 1.1 had placed it.

## csf-identify-vs-protect
title: Matching activities to CSF Functions
section: the-core-six-functions

Koala Co. (a) performs a cybersecurity risk assessment and (b) runs security awareness training for employees. Which NIST CSF 2.0 Function does each belong to?

???

(a) **Identify**, which is about understanding the organization's current cybersecurity risks.

(b) **Protect**, which is about using safeguards to manage those risks. Awareness and training is one of its Categories.

## csf-respond-vs-recover
title: Respond vs. Recover
section: the-core-six-functions

In the NIST CSF, what separates the Respond Function from the Recover Function?

???

**Respond** takes action on a detected incident: managing, analyzing, reporting, and mitigating it.

**Recover** restores the assets and operations the incident affected.

Containing malware is Respond; bringing systems back from backup is Recover.

## csf-four-tiers
title: The four CSF Tiers
section: tiers

Name the four NIST CSF Tiers in order, with the trait that marks each.

???

1. **Partial:** ad hoc and reactive.
2. **Risk Informed:** approved by management, but may not be organization-wide policy.
3. **Repeatable:** formally approved, expressed as policy, and updated regularly.
4. **Adaptive:** adapts from lessons learned and predictive indicators.

An organization picks the Tier that fits its risks and resources. The highest is not always the goal.

## csf-tier-scenario
title: Placing a company in a Tier
section: supplier-risk-and-information-sharing-across-the-tiers

Kodiak Co. routinely shares cybersecurity information throughout the company and puts baseline security requirements in written supplier agreements. It does not use real-time supplier risk information. Which NIST CSF Tier fits?

???

**Tier 3, Repeatable.** Sharing is routine, and supplier risk is handled formally.

At Tier 2, sharing is informal and action on supplier risk is inconsistent. At Tier 4, sharing is constant and reaches authorized third parties, and supplier information is real-time or near real-time.

## csf-current-vs-target-profile
title: Types of CSF Profile
section: organizational-profiles

In the NIST CSF, how do a Current Profile, a Target Profile, and a Community Profile differ?

???

- **Current:** the Core outcomes the organization achieves now.
- **Target:** the outcomes it wants to achieve. The gap between the two becomes the action plan.
- **Community:** a shared baseline that a sector or other group develops for organizations with similar needs.

## csf-tier-vs-profile
title: CSF Tier vs. CSF Profile
section: organizational-profiles

An executive asks which cybersecurity outcomes the company achieves today. Does the NIST CSF answer that with a Tier or a Profile?

???

**A Profile**, here the Current Profile, which describes **outcomes** from the Core.

A Tier describes how rigorous and mature the organization's risk governance and management **practices** are, not what they accomplish.

## csf-profile-steps
title: Creating and using a CSF Profile
section: creating-and-using-a-profile

What five steps does NIST CSF 2.0 set out for creating and using an Organizational Profile?

???

1. **Scope** the Profile.
2. **Gather** the information needed.
3. **Create** the Profile (current and target).
4. **Analyze the gaps** and create an action plan.
5. **Implement** the plan and update the Profile.

Scope comes first: a Profile can cover the whole organization or only part of it.

## privacy-vs-cybersecurity-risk
title: Privacy risk vs. cybersecurity risk
section: nist-privacy-framework

Under the NIST Privacy Framework, a system processes personal data exactly as designed and is never breached. Can it still create privacy risk?

???

**Yes.** Privacy risk comes from data processing that causes problems for individuals, such as surveillance or discrimination. No security failure is needed.

Cybersecurity risk comes from threats to confidentiality, integrity, or availability. The two overlap in cybersecurity-related privacy events, such as a breach of personal data.

## privacy-core-functions
title: NIST Privacy Framework Functions
section: nist-privacy-framework

Name the five Functions in the Core of the NIST Privacy Framework.

???

**Identify-P, Govern-P, Control-P, Communicate-P, and Protect-P.**

The CSF has no Control or Communicate Function. Like the CSF, the framework has three parts: a Core, Profiles, and Implementation Tiers.

## privacy-control-vs-communicate
title: Matching Privacy Framework Functions
section: nist-privacy-framework

Panda Industries (a) lets customers delete their data on request and (b) posts a notice describing how it uses data. Which NIST Privacy Framework Function does each serve?

???

(a) **Control-P:** managing data with enough granularity to manage privacy risks, such as honoring preferences, deletion, and destruction under policy.

(b) **Communicate-P:** giving people a reliable understanding of how data is processed and the related risks.

## privacy-event-response
title: Responding to a privacy event
section: nist-privacy-framework

Attackers steal personal data. Where does the NIST Privacy Framework point an organization for detecting, responding to, and recovering from the event?

???

To the **CSF's Detect, Respond, and Recover Functions**. The Privacy Framework's own Protect-P covers only the safeguards meant to prevent cybersecurity-related privacy events, so the two frameworks are designed to be used together.

## problematic-data-action
title: Problematic data action
section: privacy-risk-assessment

In the NIST Privacy Framework, what is a problematic data action?

???

A **data action** (an operation in the data life cycle, such as collection, use, sharing, or disposal) that **could cause an adverse effect for individuals**, such as embarrassment, discrimination, or economic loss.

Privacy risk is the likelihood that individuals will experience such problems and the impact if they do.

## privacy-risk-responses
title: Responding to privacy risk
section: privacy-risk-assessment

Grizzly Inc. handles a privacy risk by explaining a planned use of data to customers and asking for their consent. Which of the NIST Privacy Framework's four risk responses is this?

???

**Transfer or share.** Notices and consent mechanisms share the risk with individuals; contracts share it with other organizations.

The other three are mitigate (reduce it with technical or policy measures), avoid (forgo or end the processing), and accept.

## sp-800-53-applicability
title: Who uses NIST SP 800-53
section: nist-sp-800-53

What is NIST SP 800-53, and who must use it?

???

A **catalog of security and privacy controls**. It is **required for U.S. federal information systems**. Any other organization, public or private, may use it voluntarily.

Revision 5 states controls as outcomes, without naming who must implement them, so that anyone can use them.

## common-vs-hybrid-controls
title: NIST SP 800-53 control types
section: how-the-catalog-is-organized

Under NIST SP 800-53, one guarded data center provides physical security for 15 systems. What type of control is this, and what are the other two types?

???

**A common control:** provided once and inherited by many systems.

A **system-specific** control serves one system, and a **hybrid** control is partly common and partly system-specific.

## organization-defined-parameters
title: Organization-defined parameters
section: organization-defined-parameters

Many NIST SP 800-53 controls leave blanks, called organization-defined parameters. What two forms do they take?

???

- **Assignment:** supply a value, such as a number, time period, or frequency.
- **Selection:** choose one or more options from a list the control provides.

Each organization fills in the blanks to fit its risks and requirements, and the control is then assessed against the completed statement.

## cis-implementation-groups
title: CIS Implementation Groups
section: cis-controls-v81

How do the CIS Controls' three Implementation Groups differ, and which suits a small company with limited IT and security expertise?

???

**IG1** suits the small company.

- **IG1:** essential cyber hygiene, the minimum for every organization.
- **IG2:** IG1 plus safeguards for more complex IT and more sensitive data.
- **IG3:** IG1 and IG2 plus advanced safeguards, for organizations with security specialists and data under regulatory oversight.

## cis-matching-controls
title: Matching problems to CIS Controls
section: cis-controls-v81

Name the CIS Control that addresses each problem: (a) new laptops run on insecure default settings, (b) no one collects or reviews logs, (c) a vendor running a critical platform was never evaluated.

???

(a) **Secure Configuration of Enterprise Assets and Software** (Control 4)

(b) **Audit Log Management** (Control 8)

(c) **Service Provider Management** (Control 15)

There are 18 Controls, each made up of specific actions called safeguards.

## cis-account-vs-access
title: Two easily confused CIS Controls
section: controls-that-are-easy-to-confuse

Bear Co. finds (a) a former employee's account still active and (b) a clerk's account with rights beyond the clerk's role. Which CIS Control addresses each?

???

(a) **Account Management** (Control 5): whether the right accounts exist. It covers weak or shared passwords, dormant accounts, and accounts still active after a user has left.

(b) **Access Control Management** (Control 6): what each account may do. It covers role-based rights, granting and revoking access, and multifactor authentication.

## cis-network-controls
title: The two CIS network Controls
section: controls-that-are-easy-to-confuse

How do the CIS Controls on Network Infrastructure Management and Network Monitoring and Defense differ?

???

**Network Infrastructure Management** (Control 12) builds and maintains the network devices securely: architecture, updates, documentation, and change tracking.

**Network Monitoring and Defense** (Control 13) assumes those defenses will not be perfect and watches the traffic, centralizing alerts and detecting and blocking intrusions.

## cobit-governance-vs-management
title: COBIT governance vs. management
section: cobit-2019

Under COBIT 2019, what does governance do, what does management do, and which is usually the board's job?

???

**Governance**, usually the board's job, **evaluates** stakeholder needs, **directs** by setting priorities, and **monitors** performance (the EDM domain).

**Management plans, builds, runs, and monitors** activities in line with that direction (the APO, BAI, DSS, and MEA domains).

## cobit-system-principles
title: COBIT governance system principles
section: governance-system-principles-six

What are COBIT 2019's six governance system principles?

???

1. Provide stakeholder value
2. Holistic approach
3. Dynamic governance system
4. Governance distinct from management
5. Tailored to enterprise needs
6. End-to-end governance system

They describe the governance system an enterprise builds, not the COBIT framework itself.

## cobit-framework-principles
title: COBIT governance framework principles
section: governance-framework-principles-three

What are COBIT 2019's three governance framework principles?

???

1. Based on a conceptual model
2. Open and flexible
3. Aligned to major standards

They describe how the COBIT framework itself is built. Do not mix them up with the six governance **system** principles.

## cobit-components
title: Components of a governance system
section: components-of-a-governance-system-seven

What are COBIT 2019's seven components of a governance system?

???

1. Processes
2. Organizational structures
3. Principles, policies, and procedures
4. Information
5. Culture, ethics, and behavior
6. People, skills, and competencies
7. Services, infrastructure, and applications

A board committee is an organizational structure. Culture is the one often underestimated as a success factor.

## cobit-design-factor-vs-focus-area
title: Design factor vs. focus area
section: design-factors-and-focus-areas

In COBIT 2019, is digital transformation an example of a design factor or a focus area, and what is the difference?

???

**A focus area:** a governance topic, domain, or issue that a collection of objectives and their components can address.

A **design factor** influences how the enterprise designs its governance system. There are 11, such as enterprise strategy, risk profile, and the sourcing model for IT.

## cobit-goals-cascade
title: COBIT goals cascade
section: the-goals-cascade

In what order does COBIT 2019's goals cascade move from stakeholders to the objectives an enterprise should emphasize?

???

1. Stakeholder drivers and needs
2. Enterprise goals (for the business)
3. Alignment goals (for information and technology)
4. Governance and management objectives

The trap is swapping the middle two: business goals come first, then what I&T must deliver to support them.

## frameworks-by-level
title: Frameworks sorted by level
section: how-the-frameworks-fit-together

Sort these by the level they work at (governance, outcomes, or controls): COBIT 2019, the NIST CSF, the NIST Privacy Framework, NIST SP 800-53, and the CIS Controls.

???

- **Governance:** COBIT 2019
- **Outcomes:** the NIST CSF and the NIST Privacy Framework
- **Controls:** NIST SP 800-53 (a comprehensive catalog) and the CIS Controls (a short, prioritized list)

The outcome frameworks do not say exactly which controls to use. The control sources supply the safeguards.
