---
chapter: isc-incident-response
---

## event-vs-incident
title: Security event vs. security incident
section: security-events-and-security-incidents

What separates a security incident from a security event?

???

- **Event:** any observable occurrence that may be relevant to security, such as one failed login.
- **Incident:** one or more events that **actually or imminently jeopardize** the confidentiality, integrity, or availability of information or systems, or violate security policy.

## classifying-occurrences
title: Classifying two occurrences
section: security-events-and-security-incidents

At Koala Co., a firewall blocks a port scan, and malware on a laptop starts contacting an outside server. Which is only an event, and which is an incident?

???

- Blocked port scan: **event** only. The control worked and nothing was compromised.
- Malware contacting an outside server: **incident**. It has run on the laptop and threatens its data.

## escalation-criteria
title: Criteria for escalating an event
section: security-events-and-security-incidents

What five criteria help an organization decide whether to escalate a security event?

???

1. **Impact** on confidentiality, integrity, or availability, actual or likely.
2. **Scope:** how many systems, users, or records.
3. **Sensitivity** of the data.
4. Whether it could trigger **legal notification** duties.
5. **Business impact.**

## incident-common-criteria
title: From anomaly to recovery in SOC 2®
section: security-events-and-security-incidents

Four common criteria in the trust services criteria (CC7.2 to CC7.5) trace the path from anomaly to recovery. What does the entity do under each?

???

- **CC7.2:** monitors systems for anomalies and analyzes them to find security events.
- **CC7.3:** evaluates events to find the security incidents.
- **CC7.4:** responds to incidents through a defined program.
- **CC7.5:** recovers from them.

## ransomware-as-gdpr-breach
title: Ransomware with no data taken
section: incidents-and-breaches

Ransomware encrypts Panda Industries' customer database, but no record leaves the network. Is it a personal data breach under the GDPR?

???

**Yes.** The GDPR's definition covers loss, destruction, and alteration as well as disclosure, and Panda has lost the use of the data.

An attack that only takes down a public website holding no personal data is an incident but not a personal data breach.

## failed-logins-then-success
title: Failed logins, then a success
section: security-events-and-security-incidents

A SIEM shows 3,000 failed logins to the payroll system in ten minutes, then a successful one from an unknown IP address. Is this an event or an incident?

???

An **incident**. The pattern points to a brute-force or credential-stuffing attack that likely succeeded, which threatens sensitive payroll data. Escalate it immediately, as likely high or critical.

## first-vs-third-party-coverage
title: First-party vs. third-party coverage
section: cyber-insurance

In a cyber insurance policy, what does each cover: first-party coverage and third-party coverage?

???

- **First-party:** the insured's **own losses**, such as forensic investigation, notification, data restoration, and business interruption.
- **Third-party:** **claims by others**, such as customer lawsuits, regulatory defense costs, and payment card assessments.

## insurer-required-controls
title: Security controls an insurer requires
section: cyber-insurance

Polar Inc. paid every cyber insurance premium on time but never turned on the multi-factor authentication its policy requires. After a ransomware attack, can the insurer deny the claim?

???

**Yes, likely.** Required security controls are conditions of coverage, and paying the premiums does not waive them.

Late notice of the incident can also jeopardize coverage, so the incident response plan should include notifying the insurer.

## retention-sub-limit-waiting-period
title: Terms that reduce an insurance payout
section: retentions-sub-limits-and-waiting-periods

In a cyber insurance policy, what do a retention, a sub-limit, and a waiting period each do?

???

- **Retention:** the part of a claim the insured pays first, like a deductible.
- **Sub-limit:** caps what the policy pays for one kind of loss, inside the overall limit.
- **Waiting period:** the first hours of an outage, whose lost income is not covered.

## cyber-claim-computation
title: Computing a cyber insurance payment
section: retentions-sub-limits-and-waiting-periods

A cyber policy has a \$40,000 retention on costs and an 8-hour waiting period for lost income. An attack costs \$190,000 in forensic work and a 20-hour outage at \$5,000 of income an hour. What does the insurer pay, if no limit applies?

???

**\$210,000**

- Costs: \$190,000 - \$40,000 = \$150,000.
- Lost income: (20 - 8) hours × \$5,000 = \$60,000.

The insured bears the other \$80,000.

## keeping-cyber-coverage
title: Keeping cyber insurance coverage
section: cyber-insurance

An insurer can deny a cyber claim when a control the policy requires was missing or notice came late. What two steps protect an organization's coverage?

???

1. Read the policy's control requirements, and keep **every required control in place** for the whole policy period.
2. **Build the policy into the incident response plan**, including the insurer's notification requirements.

## incident-commander
title: Incident commander vs. team lead
section: roles-and-responsibilities

In an incident response plan, how does the incident commander's role differ from the response team lead's?

???

- **Incident commander:** has overall authority during the incident and decides on escalation and resources.
- **Response team lead:** directs the hands-on technical response.

## out-of-band-communication
title: Communicating during an email compromise
section: out-of-band-communication

An attacker has administrator access to Grizzly Inc.'s email server. How should the response team communicate, and why?

???

By **out-of-band communication**: channels that do not depend on the affected systems, such as mobile phones or a messaging service hosted outside the network.

The attacker may be reading email and chat, and could see when to hide or strike again. The contact list must also be reachable when internal systems are down.

## hipaa-discovery-date
title: When the HIPAA notice clock starts
section: when-the-hipaa-clock-starts

A clerk at Koala Clinic causes a breach of unsecured health information on May 1. A coworker notices it on May 5, and the privacy officer hears on May 20. From which date does HIPAA's 60-day limit run?

???

**May 5.** The clinic is treated as knowing whatever any workforce member or agent knows, **other than the person who committed the breach**.

A breach also counts as discovered when reasonable diligence would have found it. The 60 days are an outer limit: notice is due without unreasonable delay.

## gdpr-incomplete-facts
title: GDPR notice with incomplete facts
section: what-the-notice-to-the-authority-contains

A controller is 70 hours into its 72-hour GDPR deadline and still does not know how many people a breach affected. What should it do?

???

**Notify the supervisory authority now** with what it knows, then supply the rest **in phases**, without undue further delay. Incomplete facts are not a reason to miss the deadline.

Whether or not it notifies, the controller must document every breach.

## encryption-and-notification
title: Lost laptop with an encrypted drive
section: encrypted-data-and-the-duty-to-notify

A clinic's laptop holding patient records is lost. Its drive was encrypted as HHS guidance specifies. What one more fact decides whether HIPAA requires breach notices?

???

**Whether the key was compromised too.** HIPAA requires notice only for a breach of unsecured information. If the key was kept elsewhere and stayed safe, the information is secured and no HIPAA notice is due.

If the key was lost with the laptop, the drive is treated as unencrypted.

## four-response-phases
title: Four phases of incident response
section: phases-of-incident-response

What are the four phases of incident response in the widely taught NIST SP 800-61, Revision 2 model?

???

1. **Preparation.**
2. **Detection and analysis.**
3. **Containment, eradication, and recovery.**
4. **Post-incident activity.**

The phases loop in practice: findings during containment often send the team back to analysis.

## containment-eradication-recovery
title: Containment, eradication, or recovery
section: phases-of-incident-response

Which part of incident response is each?

- Patching the flaw the attacker used
- Restoring data from verified clean backups
- Disconnecting the infected server from the network

???

- Patching the flaw: **eradication**, which removes the threat.
- Restoring the data: **recovery**.
- Disconnecting the server: **containment**, which limits the damage.

Containment comes first, then eradication, then recovery.

## phases-to-csf-functions
title: Response phases and CSF 2.0 Functions
section: phases-of-incident-response

NIST SP 800-61, Revision 3 organizes incident response around the CSF 2.0 Functions. Which Functions are preparation, and which are the incident response itself?

???

- **Preparation:** Govern, Identify, and Protect.
- **Incident response:** Detect, Respond, and Recover.

Lessons learned feed the Improvement category of **Identify**, at any time rather than only after an incident closes.

## order-of-volatility
title: Order of collecting evidence
section: preserving-evidence

A responder finds malware on a running server. What evidence should be captured first, and how should the server be contained in the meantime?

???

**Memory first**, because its contents vanish when the machine is powered off. Evidence is collected in order of volatility, the most fleeting first.

Contain the server by **disconnecting it from the network**, not by shutting it down.

## forensic-image-hash
title: Forensic image and its hash
section: preserving-evidence

What is a forensic image, and why is its hash recorded when it is made?

???

An **exact bit-for-bit copy** of a disk. Analysts work on copies of the image, and a matching hash later shows that **the image has not changed** since it was made.

## chain-of-custody
title: Chain of custody
section: preserving-evidence

What does a chain of custody record, and what happens if it has a gap?

???

It records who collected the evidence, when and where, and **everyone who has held it since**, with the date and purpose of each transfer.

A gap lets an opposing party argue that the evidence could have been altered, which can keep it out of court.

## testing-plan-compliance
title: Testing whether a plan was followed
section: testing-whether-the-entity-followed-its-plan

What is the CPA's basic approach to testing whether an entity responded to incidents in accordance with its incident response plan?

???

**Select actual incidents from the period and compare each response with what the plan required**: classification, steps, timing, notifications, evidence handling, and the post-incident review.

Reading the plan alone shows only how the response was designed.

## slow-response-findings
title: Findings from a slow response
section: testing-whether-the-entity-followed-its-plan

Kodiak Corp.'s plan requires escalation within 1 hour. One incident took 6 hours because the on-call manager was unreachable and the plan names no backup. What two findings should the CPA report?

???

1. **Operating deviation:** the 1-hour target was missed for that incident.
2. **Design deficiency:** the escalation procedure has no backup contact, so the same failure can recur.

## no-incidents-in-period
title: Period with no incidents
section: when-no-incident-occurred

In a SOC 2® Type 2 examination, no security incident occurred during the period. How does the service auditor report on a control that operates only when one occurs?

???

As **not tested, because no incidents occurred** during the period. It is not a deviation: the control did not fail, it had no occasion to operate.

The auditor still tests related controls that did operate, such as daily alert monitoring and the tabletop exercise.

## empty-incident-log
title: Empty incident log
section: when-no-incident-occurred

A company's incident log is empty for the year. How does the auditor confirm that no incidents really occurred?

???

**Start from the source**, such as the SIEM alerts that met the plan's incident criteria, and see how each was resolved.

An empty log may only mean that incidents went unrecognized or unrecorded.

## response-test-evidence
title: Evidence that a plan was followed
section: testing-whether-the-entity-followed-its-plan

A CPA tests whether a company followed its incident response plan after a breach. What evidence would show each?

1. The response steps taken
2. Their timing, and the notices sent

???

1. **Tickets, SIEM logs, and containment and recovery records**, compared with the plan's steps.
2. **Timestamps, notification letters, and regulatory filings**, compared with the plan's targets and legal deadlines.

## post-incident-review-test
title: Testing the post-incident review
section: testing-whether-the-entity-followed-its-plan

What should a CPA confirm when inspecting a company's post-incident review, and what evidence shows it?

???

That the **root cause was identified** and the **plan was updated**. The evidence is the lessons-learned report, the plan's revision history, and updated detection rules.

## interviewing-response-team
title: Interviewing the response team
section: testing-whether-the-entity-followed-its-plan

When testing whether an incident response plan was followed, what does a CPA learn from interviewing the response team?

???

Whether people **followed the escalation path** and **knew their roles**. The evidence is the interview notes, compared with the plan.
