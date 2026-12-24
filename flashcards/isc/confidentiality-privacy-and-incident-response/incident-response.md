---
chapter: isc-incident-response
---

## event-vs-incident
title: Security event vs. security incident
section: security-events-and-security-incidents

Security event vs. security incident

???

- **Event:** any observable occurrence that may be relevant to security, such as one failed login.
- **Incident:** one or more events that **actually or imminently jeopardize** the confidentiality, integrity, or availability of information or systems, or violate security policy.

## classifying-occurrences
title: Classifying two occurrences
section: security-events-and-security-incidents

Event or incident: blocked port scan, active malware

???

- Blocked port scan: **event** only. The control worked and nothing was compromised.
- Malware contacting an outside server: **incident**. It has run on the laptop and threatens its data.

## escalation-criteria
title: Criteria for escalating an event
section: security-events-and-security-incidents

Escalating a security event: five criteria

???

1. **Impact** on confidentiality, integrity, or availability, actual or likely.
2. **Scope:** how many systems, users, or records.
3. **Sensitivity** of the data.
4. Whether it could trigger **legal notification** duties.
5. **Business impact.**

## incident-severity-levels
title: Severity levels
section: security-events-and-security-incidents

Severity?

(a) Quarantined malware

(b) Production hit by ransomware

(c) Hijacked admin

???

(a) **Low:** routine operations handled it, so log and monitor.

(b) **Critical:** a confirmed compromise with major business impact.

(c) **High:** an active threat that could cause major harm.

**Medium** is suspicious activity with no confirmed compromise. The severity level sets the speed of the response.

## incident-vs-breach
title: Incident vs. breach
section: incidents-and-breaches

Security incident vs. data breach

???

Every breach is an incident, but **not every incident is a breach**. An incident threatens any information or system; a breach meets a law's own definition, such as a compromise of personal data or PHI.

**Notification laws apply to breaches.**

## incident-common-criteria
title: From anomaly to recovery in SOC 2®
section: security-events-and-security-incidents

Common criteria CC7.2 to CC7.5

???

- **CC7.2:** monitors systems for anomalies and analyzes them to find security events.
- **CC7.3:** evaluates events to find the security incidents.
- **CC7.4:** responds to incidents through a defined program.
- **CC7.5:** recovers from them.

## ransomware-as-gdpr-breach
title: Ransomware with no data taken
section: incidents-and-breaches

Ransomware locks Panda's customer data, none leaves: GDPR breach?

???

**Yes.** The GDPR's definition covers loss, destruction, and alteration as well as disclosure, and Panda has lost the use of the data.

An attack that only takes down a public website holding no personal data is an incident but not a personal data breach.

## cyber-insurance-role
title: What cyber insurance does
section: cyber-insurance

Cyber insurance: which risk response, and what it does not do

???

It **transfers (shares)** part of the financial impact of an incident to the insurer.

It **does not prevent incidents**, and it does not replace a security program: policies have limits, exclusions, and required controls.

## failed-logins-then-success
title: Failed logins, then a success
section: security-events-and-security-incidents

3,000 failed payroll logins in ten minutes, then a success from an unknown IP address.

Event or incident?

???

An **incident**. The pattern points to a brute-force or credential-stuffing attack that likely succeeded, which threatens sensitive payroll data. Escalate it immediately, as likely high or critical.

## first-vs-third-party-coverage
title: First-party vs. third-party coverage
section: cyber-insurance

Cyber insurance: first-party vs. third-party

???

- **First-party:** the insured's **own losses**, such as forensic investigation, notification, data restoration, and business interruption.
- **Third-party:** **claims by others**, such as customer lawsuits, regulatory defense costs, and payment card assessments.

## insurer-required-controls
title: Security controls an insurer requires
section: cyber-insurance

Required MFA never on: can a cyber insurer deny the claim?

???

**Yes, likely.** Required security controls are conditions of coverage, and paying the premiums does not waive them.

Late notice of the incident can also jeopardize coverage, so the incident response plan should include notifying the insurer.

## retention-sub-limit-waiting-period
title: Terms that reduce an insurance payout
section: retentions-sub-limits-and-waiting-periods

Cyber insurance: retention, sub-limit, waiting period

???

- **Retention:** the part of a claim the insured pays first, like a deductible.
- **Sub-limit:** caps what the policy pays for one kind of loss, inside the overall limit.
- **Waiting period:** the first hours of an outage, whose lost income is not covered.

## cyber-insurance-exclusions
title: Cyber insurance exclusions
section: cyber-insurance

Cyber insurance: common exclusions

???

- Acts of war, and in many policies certain state-backed attacks
- Incidents that **began before the policy started**
- Losses from **not maintaining required controls**
- Intentional acts by the insured
- Failures of infrastructure, such as power grids

## cyber-claim-computation
title: Computing a cyber insurance payment
section: retentions-sub-limits-and-waiting-periods

Cyber policy: \$40,000 retention on costs, 8-hour waiting period. Loss: \$190,000 of forensics, 20-hour outage at \$5,000 an hour.

Insurer pays?

???

**\$210,000**

- Costs: \$190,000 - \$40,000 = \$150,000.
- Lost income: (20 - 8) hours × \$5,000 = \$60,000.

The insured bears the other \$80,000.

## response-plan-contents
title: Contents of a response plan
section: the-incident-response-plan

Incident response plan: common contents

???

- Purpose and scope
- **Roles and responsibilities**
- Classification and escalation
- **Methods** for detecting and analyzing incidents
- **Response steps:** containment, eradication, recovery
- Communication
- **Timelines**, including legal deadlines
- Documentation and evidence
- Post-incident review

## response-plan-upkeep
title: Keeping a response plan current
section: the-incident-response-plan

Incident response plan: who approves it, and when it is updated

???

**Senior management** approves it. It is **tested**, for example with tabletop exercises, and **updated after every significant incident**.

## incident-commander
title: Incident commander vs. team lead
section: roles-and-responsibilities

Incident commander vs. response team lead

???

- **Incident commander:** has overall authority during the incident and decides on escalation and resources.
- **Response team lead:** directs the hands-on technical response.

## legal-hr-communications-roles
title: Nontechnical response roles
section: roles-and-responsibilities

Incident response role: legal counsel, communications, human resources

???

- **Legal counsel:** advises on notification duties, evidence preservation, and liability.
- **Communications:** handles messages to customers, the media, and employees.
- **Human resources:** joins when an insider is involved or discipline may follow.

## out-of-band-communication
title: Communicating during an email compromise
section: out-of-band-communication

Attacker controls email: how should responders communicate?

???

By **out-of-band communication**: channels that do not depend on the affected systems, such as mobile phones or a messaging service hosted outside the network.

The attacker may be reading email and chat, and could see when to hide or strike again. The contact list must also be reachable when internal systems are down.

## hipaa-discovery-date
title: When the HIPAA notice clock starts
section: when-the-hipaa-clock-starts

Clerk causes a HIPAA breach May 1, coworker notices May 5, privacy officer hears May 20.

60 days run from?

???

**May 5.** The clinic is treated as knowing whatever any workforce member or agent knows, **other than the person who committed the breach**.

A breach also counts as discovered when reasonable diligence would have found it. The 60 days are an outer limit: notice is due without unreasonable delay.

## gdpr-incomplete-facts
title: GDPR notice with incomplete facts
section: what-the-notice-to-the-authority-contains

GDPR breach, 72-hour deadline near, facts incomplete: do what?

???

**Notify the supervisory authority now** with what it knows, then supply the rest **in phases**, without undue further delay. Incomplete facts are not a reason to miss the deadline.

Whether or not it notifies, the controller must document every breach.

## encryption-and-notification
title: Lost laptop with an encrypted drive
section: encrypted-data-and-the-duty-to-notify

Lost encrypted laptop: what fact decides HIPAA notice?

???

**Whether the key was compromised too.** HIPAA requires notice only for a breach of unsecured information. If the key was kept elsewhere and stayed safe, the information is secured and no HIPAA notice is due.

If the key was lost with the laptop, the drive is treated as unencrypted.

## four-response-phases
title: Four phases of incident response
section: phases-of-incident-response

NIST SP 800-61, Revision 2: four response phases

???

1. **Preparation.**
2. **Detection and analysis.**
3. **Containment, eradication, and recovery.**
4. **Post-incident activity.**

The phases loop in practice: findings during containment often send the team back to analysis.

## containment-eradication-recovery
title: Containment, eradication, or recovery
section: phases-of-incident-response

Incident response part: patching, restoring, disconnecting

???

- Patching the flaw: **eradication**, which removes the threat.
- Restoring the data: **recovery**.
- Disconnecting the server: **containment**, which limits the damage.

Containment comes first, then eradication, then recovery.

## phases-to-csf-functions
title: Response phases and CSF 2.0 Functions
section: phases-of-incident-response

CSF 2.0 Functions: preparation vs. incident response

???

- **Preparation:** Govern, Identify, and Protect.
- **Incident response:** Detect, Respond, and Recover.

Lessons learned feed the Improvement category of **Identify**, at any time rather than only after an incident closes.

## order-of-volatility
title: Order of collecting evidence
section: preserving-evidence

Malware on a running server: first evidence to capture

???

**Memory first**, because its contents vanish when the machine is powered off. Evidence is collected in order of volatility, the most fleeting first.

Contain the server by **disconnecting it from the network**, not by shutting it down.

## forensic-image-hash
title: Forensic image and its hash
section: preserving-evidence

Forensic image

???

An **exact bit-for-bit copy** of a disk. Analysts work on copies of the image, and a matching hash later shows that **the image has not changed** since it was made.

## chain-of-custody
title: Chain of custody
section: preserving-evidence

Chain of custody

???

It records who collected the evidence, when and where, and **everyone who has held it since**, with the date and purpose of each transfer.

A gap lets an opposing party argue that the evidence could have been altered, which can keep it out of court.

## testing-plan-compliance
title: Testing whether a plan was followed
section: testing-whether-the-entity-followed-its-plan

CPA's basic test of incident response plan compliance

???

**Select actual incidents from the period and compare each response with what the plan required**: classification, steps, timing, notifications, evidence handling, and the post-incident review.

Reading the plan alone shows only how the response was designed.

## response-test-procedures
title: Evidence that a plan was followed
section: testing-whether-the-entity-followed-its-plan

Testing an incident response: evidence of steps, timing, notices, lessons

???

- **Steps:** tickets and containment, eradication, and recovery records
- **Timing:** timestamps for detection, escalation, and containment
- **Notices:** notification letters and regulatory filings
- **Lessons:** the lessons-learned report and the plan's revision history

## slow-response-findings
title: Findings from a slow response
section: testing-whether-the-entity-followed-its-plan

Escalation due in 1 hour took 6: manager unreachable, no backup named.

CPA's two findings?

???

1. **Operating deviation:** the 1-hour target was missed for that incident.
2. **Design deficiency:** the escalation procedure has no backup contact, so the same failure can recur.

## no-incidents-in-period
title: Period with no incidents
section: when-no-incident-occurred

SOC 2® Type 2: reporting an incident control with no incidents

???

As **not tested, because no incidents occurred** during the period. It is not a deviation: the control did not fail, it had no occasion to operate.

The auditor still tests related controls that did operate, such as daily alert monitoring and the tabletop exercise.

## empty-incident-log
title: Empty incident log
section: when-no-incident-occurred

Empty incident log: confirming no incidents occurred

???

**Start from the source**, such as the SIEM alerts that met the plan's incident criteria, and see how each was resolved.

An empty log may only mean that incidents went unrecognized or unrecorded.
