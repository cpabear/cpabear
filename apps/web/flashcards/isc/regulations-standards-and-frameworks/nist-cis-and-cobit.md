---
chapter: isc-nist-cis-and-cobit
---

## csf-three-parts
title: Three parts of the NIST CSF
section: nist-cybersecurity-framework-csf

Three parts of the NIST CSF

???

- **Core:** cybersecurity outcomes, organized into Functions, Categories, and Subcategories.
- **Tiers:** four levels of how rigorous the organization's cybersecurity risk governance and management practices are.
- **Organizational Profiles:** its current or target posture, in terms of Core outcomes.

## csf-six-functions
title: NIST CSF 2.0 Functions
section: the-core-six-functions

NIST CSF 2.0: six Functions, and the new one

???

**Govern, Identify, Protect, Detect, Respond, Recover** (G-I-P-D-R-R). **Govern** is new.

They operate at the same time and continuously, not in sequence, with Govern at the center informing the other five.

## csf-supplier-requirements-function
title: Function for supplier requirements
section: the-core-six-functions

NIST CSF 2.0 Function: supplier security requirements

???

**Govern.** Cybersecurity supply chain risk management is one of its Categories, along with risk management strategy, roles and responsibilities, policy, and oversight.

The trap is Identify, where CSF 1.1 had placed it.

## csf-identify-vs-protect
title: Matching activities to CSF Functions
section: the-core-six-functions

NIST CSF 2.0 Function?

(a) Risk assessment

(b) Awareness training

???

(a) **Identify**, which is about understanding the organization's current cybersecurity risks.

(b) **Protect**, which is about using safeguards to manage those risks. Awareness and training is one of its Categories.

## csf-respond-vs-recover
title: Respond vs. Recover
section: the-core-six-functions

NIST CSF: Respond vs. Recover

???

**Respond** takes action on a detected incident: managing, analyzing, reporting, and mitigating it.

**Recover** restores the assets and operations the incident affected.

Containing malware is Respond; bringing systems back from backup is Recover.

## csf-four-tiers
title: The four CSF Tiers
section: tiers

Four NIST CSF Tiers, in order

???

1. **Partial:** ad hoc and reactive.
2. **Risk Informed:** approved by management, but may not be organization-wide policy.
3. **Repeatable:** formal policy, updated regularly.
4. **Adaptive:** adapts from lessons learned and predictive indicators.

## csf-choosing-a-tier
title: Choosing a CSF Tier
section: tiers

NIST CSF: should every organization aim for Tier 4?

???

**No.** Tiers describe the maturity of an organization's approach, not a score to maximize. An organization picks the Tier that **fits its risks and resources**.

## csf-tier-scenario
title: Placing a company in a Tier
section: supplier-risk-and-information-sharing-across-the-tiers

Routine sharing, written supplier rules, no real-time data: NIST CSF Tier?

???

**Tier 3, Repeatable.** Sharing is routine, and supplier risk is handled formally.

At Tier 2, sharing is informal and action on supplier risk is inconsistent. At Tier 4, sharing is constant and reaches authorized third parties, and supplier information is real-time or near real-time.

## csf-current-vs-target-profile
title: Types of CSF Profile
section: organizational-profiles

NIST CSF: Current vs. Target vs. Community Profile

???

- **Current:** the Core outcomes the organization achieves now.
- **Target:** the outcomes it wants to achieve. The gap between the two becomes the action plan.
- **Community:** a shared baseline that a sector or other group develops for organizations with similar needs.

## csf-tier-vs-profile
title: CSF Tier vs. CSF Profile
section: organizational-profiles

NIST CSF: Tier or Profile for outcomes achieved today?

???

**A Profile**, here the Current Profile, which describes **outcomes** from the Core.

A Tier describes how rigorous and mature the organization's risk governance and management **practices** are, not what they accomplish.

## csf-profile-steps
title: Creating and using a CSF Profile
section: creating-and-using-a-profile

NIST CSF Organizational Profile: five steps

???

1. **Scope** the Profile.
2. **Gather** the information needed.
3. **Create** the Profile (current and target).
4. **Analyze the gaps** and create an action plan.
5. **Implement** the plan and update the Profile.

Scope comes first: a Profile can cover the whole organization or only part of it.

## csf-functions-before-an-incident
title: CSF Functions before an incident
section: the-core-six-functions

NIST CSF 2.0 Function?

1. Board approves a risk strategy
2. IT inventories hardware and data
3. Employees sign in with MFA

???

1. **Govern** (risk management strategy)
2. **Identify** (asset management)
3. **Protect** (authentication and access control)

## csf-functions-around-an-incident
title: CSF Functions around an incident
section: the-core-six-functions

NIST CSF 2.0 Function?

1. Watch traffic for unusual activity
2. Report ransomware to police
3. Tell customers service is back

???

1. **Detect** (continuous monitoring)
2. **Respond** (incident reporting)
3. **Recover** (recovery communication)

## privacy-framework-three-parts
title: Parts of the Privacy Framework
section: nist-privacy-framework

Three parts of the NIST Privacy Framework

???

- **Framework Core:** privacy activities and outcomes, in Functions, Categories, and Subcategories.
- **Framework Profiles:** current or target privacy activities, selected from the Core.
- **Framework Implementation Tiers:** how mature privacy risk management is, from Partial to Adaptive.

They mirror the CSF's three parts.

## privacy-vs-cybersecurity-risk
title: Privacy risk vs. cybersecurity risk
section: nist-privacy-framework

Can a system that is never breached create privacy risk?

???

**Yes.** Privacy risk comes from **data processing** that causes problems for individuals, such as an app that tracks workers off duty.

Cybersecurity risk comes from threats to confidentiality, integrity, or availability. A breach of personal data is **both**.

## privacy-core-functions
title: NIST Privacy Framework Functions
section: nist-privacy-framework

NIST Privacy Framework: five Core Functions

???

**Identify-P, Govern-P, Control-P, Communicate-P, and Protect-P.**

The CSF has no Control or Communicate Function. Like the CSF, the framework has three parts: a Core, Profiles, and Implementation Tiers.

## privacy-control-vs-communicate
title: Matching Privacy Framework Functions
section: nist-privacy-framework

NIST Privacy Framework Function?

(a) Deleting data on request

(b) Notice of data use

???

(a) **Control-P:** managing data with enough granularity to manage privacy risks, such as honoring preferences, deletion, and destruction under policy.

(b) **Communicate-P:** giving people a reliable understanding of how data is processed and the related risks.

## privacy-event-response
title: Responding to a privacy event
section: nist-privacy-framework

NIST Privacy Framework: where to turn after a data theft?

???

To the **CSF's Detect, Respond, and Recover Functions**. The Privacy Framework's own Protect-P covers only the safeguards meant to prevent cybersecurity-related privacy events, so the two frameworks are designed to be used together.

## problematic-data-action
title: Problematic data action
section: privacy-risk-assessment

Problematic data action

???

A **data action** (an operation in the data life cycle, such as collection, use, sharing, or disposal) that **could cause an adverse effect for individuals**, such as embarrassment, discrimination, or economic loss.

Privacy risk is the likelihood that individuals will experience such problems and the impact if they do.

## privacy-risk-responses
title: Responding to privacy risk
section: privacy-risk-assessment

NIST privacy risk response: asking customers' consent

???

**Transfer or share.** Notices and consent mechanisms share the risk with individuals; contracts share it with other organizations.

The other three are mitigate (reduce it with technical or policy measures), avoid (forgo or end the processing), and accept.

## sp-800-53-applicability
title: Who uses NIST SP 800-53
section: nist-sp-800-53

NIST SP 800-53, and who must use it

???

A **catalog of security and privacy controls**. It is **required for U.S. federal information systems**. Any other organization, public or private, may use it voluntarily.

Revision 5 states controls as outcomes, without naming who must implement them, so that anyone can use them.

## sp-800-53-purpose
title: Purpose of the control catalog
section: nist-sp-800-53

NIST SP 800-53: purpose

???

To give organizations **security and privacy controls** that protect their operations and assets, individuals, other organizations, and the nation from **a wide range of threats**, including hostile attacks, human errors, natural disasters, structural failures, and privacy risks.

## sp-800-53-audience
title: Audience of the control catalog
section: nist-sp-800-53

NIST SP 800-53: target audience

???

People with security and privacy responsibilities **across the system life cycle**: those who design and develop systems, manage and oversee risk, implement and operate controls, and **assess and monitor** them, such as auditors.

## common-vs-hybrid-controls
title: NIST SP 800-53 control types
section: how-the-catalog-is-organized

One guarded data center protects 15 systems: NIST control type?

???

**A common control:** provided once and inherited by many systems.

A **system-specific** control serves one system, and a **hybrid** control is partly common and partly system-specific.

## organization-defined-parameters
title: Organization-defined parameters
section: organization-defined-parameters

Organization-defined parameters: two forms

???

- **Assignment:** supply a value, such as a number, time period, or frequency.
- **Selection:** choose one or more options from a list the control provides.

Each organization fills in the blanks to fit its risks and requirements, and the control is then assessed against the completed statement.

## sp-800-53-selecting-controls
title: Deciding which controls to use
section: nist-sp-800-53

NIST SP 800-53: who chooses the controls?

???

**The organization itself**, by managing risk through a defined process. It **selects and tailors** controls to its systems and risk tolerance, then **implements, assesses, and monitors** them.

## cis-controls-definition
title: CIS Controls
section: cis-controls-v81

CIS Controls: what they are, and how many

???

**18 prioritized Controls** from the Center for Internet Security that defend against the most common attacks. Each contains specific actions called **safeguards**. They are voluntary.

Version 8.1 added a **Govern** security function to align with NIST CSF 2.0.

## cis-implementation-groups
title: CIS Implementation Groups
section: cis-controls-v81

CIS Implementation Groups: which suits a small company?

???

**IG1** suits the small company.

- **IG1:** essential cyber hygiene, the minimum for every organization.
- **IG2:** IG1 plus safeguards for more complex IT and more sensitive data.
- **IG3:** IG1 and IG2 plus advanced safeguards, for organizations with security specialists and data under regulatory oversight.

## cis-matching-controls
title: Matching problems to CIS Controls
section: cis-controls-v81

CIS Control?

(a) Insecure default settings

(b) Logs never reviewed

(c) Vendor never vetted

???

(a) **Secure Configuration of Enterprise Assets and Software** (Control 4)

(b) **Audit Log Management** (Control 8)

(c) **Service Provider Management** (Control 15)

There are 18 Controls, each made up of specific actions called safeguards.

## cis-account-vs-access
title: Two easily confused CIS Controls
section: controls-that-are-easy-to-confuse

CIS Control?

(a) Ex-employee's account still active

(b) Clerk's rights exceed the role

???

(a) **Account Management** (Control 5), which asks whether the right accounts exist.

(b) **Access Control Management** (Control 6), which asks what each account may do.

## cis-passwords-vs-multifactor
title: CIS Controls for passwords and sign-in
section: controls-that-are-easy-to-confuse

CIS Controls: weak or shared passwords vs. MFA

???

- Weak or shared passwords: **Account Management** (Control 5).
- Multifactor authentication: **Access Control Management** (Control 6).

## cis-network-controls
title: The two CIS network Controls
section: controls-that-are-easy-to-confuse

CIS Controls: network infrastructure vs. network monitoring

???

- **Network Infrastructure Management** (Control 12) **builds and maintains** the network devices securely.
- **Network Monitoring and Defense** (Control 13) assumes those defenses will not be perfect, so it **watches the traffic** to detect and block intrusions.

## cis-first-steps-small-firm
title: CIS Controls for a small firm
section: cis-controls-v81

CIS Control?

1. Unknown laptops on the network
2. Files not restorable after ransomware

???

1. **Inventory and Control of Enterprise Assets** (Control 1)
2. **Data Recovery** (Control 11)

## cis-asset-vs-software-inventory
title: The first two CIS Controls
section: cis-controls-v81

CIS Control 1 vs. Control 2

???

**Control 1**, Inventory and Control of **Enterprise Assets:** know every **device** connected, so unmanaged ones can be found and removed.

**Control 2**, Inventory and Control of **Software Assets:** know all software, so only authorized software is installed and runs.

## cis-vulnerabilities-malware-testing
title: Three CIS Controls on weaknesses
section: cis-controls-v81

CIS Control?

(a) Months of unpatched flaws

(b) No anti-malware

(c) No simulated attacks

???

(a) **Continuous Vulnerability Management** (Control 7)

(b) **Malware Defenses** (Control 10)

(c) **Penetration Testing** (Control 18)

## cis-data-software-incident
title: Three more CIS Controls
section: cis-controls-v81

CIS Control?

(a) No data classification

(b) Insecure in-house code

(c) No plan for attacks

???

(a) **Data Protection** (Control 3)

(b) **Application Software Security** (Control 16)

(c) **Incident Response Management** (Control 17)

## cis-phishing-controls
title: CIS Controls against phishing
section: cis-controls-v81

CIS Controls for phishing: behavior vs. technical defense

???

- Behavior: **Security Awareness and Skills Training** (Control 14).
- Technical defense: **Email and Web Browser Protections** (Control 9).

## cobit-governance-vs-management
title: COBIT governance vs. management
section: cobit-2019

COBIT 2019: governance vs. management

???

**Governance**, usually the board's job, **evaluates** stakeholder needs, **directs** by setting priorities, and **monitors** performance (the EDM domain).

**Management plans, builds, runs, and monitors** activities in line with that direction (the APO, BAI, DSS, and MEA domains).

## cobit-domains
title: COBIT domains
section: cobit-2019

COBIT 2019: five domains, governance vs. management

???

**Governance:** Evaluate, Direct and Monitor (EDM)

**Management:**

- Align, Plan and Organize (APO)
- Build, Acquire and Implement (BAI)
- Deliver, Service and Support (DSS)
- Monitor, Evaluate and Assess (MEA)

## cobit-system-principles
title: COBIT governance system principles
section: governance-system-principles-six

COBIT 2019: six governance system principles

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

COBIT 2019: three governance framework principles

???

1. Based on a conceptual model
2. Open and flexible
3. Aligned to major standards

They describe how the COBIT framework itself is built. Do not mix them up with the six governance **system** principles.

## cobit-components
title: Components of a governance system
section: components-of-a-governance-system-seven

COBIT 2019: seven governance system components

???

1. Processes
2. Organizational structures
3. Principles, policies, and procedures
4. Information
5. Culture, ethics, and behavior
6. People, skills, and competencies
7. Services, infrastructure, and applications

## cobit-design-factor-vs-focus-area
title: Design factor vs. focus area
section: design-factors-and-focus-areas

COBIT 2019 digital transformation: design factor or focus area?

???

**A focus area:** a governance topic, domain, or issue that a collection of objectives and their components can address.

A **design factor** influences how the enterprise designs its governance system. There are 11, such as enterprise strategy, risk profile, and the sourcing model for IT.

## cobit-goals-cascade
title: COBIT goals cascade
section: the-goals-cascade

COBIT 2019 goals cascade: four steps in order

???

1. Stakeholder drivers and needs
2. Enterprise goals (for the business)
3. Alignment goals (for information and technology)
4. Governance and management objectives

The trap is swapping the middle two: business goals come first, then what I&T must deliver to support them.

## cobit-classify-principles
title: Classifying COBIT principles
section: governance-framework-principles-three

COBIT 2019: system or framework principle?

(a) Covers technology outside IT too

(b) Allows new content

(c) Works with other standards

???

(a) **System** principle: end-to-end governance system.

(b) **Framework** principle: open and flexible.

(c) **Framework** principle: aligned to major standards.

## cobit-steering-committee
title: IT steering committee in COBIT
section: components-of-a-governance-system-seven

COBIT 2019 component: IT steering committee

???

- The committee: **organizational structures**.
- Often underestimated: **culture, ethics, and behavior**.

## frameworks-by-level
title: Frameworks sorted by level
section: how-the-frameworks-fit-together

Governance, outcomes, or controls?

COBIT 2019, NIST CSF, NIST Privacy Framework, NIST SP 800-53, CIS Controls

???

- **Governance:** COBIT 2019
- **Outcomes:** the NIST CSF and the NIST Privacy Framework
- **Controls:** NIST SP 800-53 (a comprehensive catalog) and the CIS Controls (a short, prioritized list)

The outcome frameworks do not say exactly which controls to use. The control sources supply the safeguards.

## framework-for-controls-or-governance
title: Matching needs to frameworks
section: how-the-frameworks-fit-together

Which framework?

1. Prioritized safeguards for a small IT team
2. Control catalog for a federal system
3. Board governance of technology

???

1. **CIS Controls**, starting with IG1
2. **NIST SP 800-53**
3. **COBIT 2019**
