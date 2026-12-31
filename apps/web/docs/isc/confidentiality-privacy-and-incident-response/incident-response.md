---
uid: isc-incident-response
description: "Security events and incidents, the incident response plan and its phases, and cyber insurance. Free ISC chapter with practice questions."
---

# Incident Response

<Picture name="alarm-watch" />

Sooner or later, every organization has a security incident. What separates a contained problem from a disaster is usually the response: how quickly the incident is recognized, who takes charge, what is shut down, who is told, and how fast normal operations resume. **Incident response** is the organized approach to detecting, containing, and recovering from security incidents, and an **incident response plan** is the document that sets that approach out in advance.

This chapter first distinguishes security events from incidents, then covers cyber insurance as a way to mitigate an incident's financial impact. It describes what an incident response plan contains, including the notification deadlines it must track, and the phases of a response. It closes with the procedures a CPA performs to test whether an entity actually followed its plan, which the blueprint tests at the Application level.

---

## Security Events and Security Incidents {/* #security-events-and-security-incidents */}

Security tools record millions of occurrences, and nearly all of them are harmless. The first job is to separate the few that matter.

| Term | Definition | Examples |
|---|---|---|
| **Security event** | Any observable occurrence in a system or network that may be relevant to security | A user logging in, a firewall blocking a port scan, antivirus flagging a file, a single failed login |
| **Security incident** | An event, or series of events, that actually or imminently jeopardizes the confidentiality, integrity, or availability of information or systems, or violates security policy | Ransomware encrypting servers, an outsider logged in to a financial system, customer data copied out of the network |

<Picture name="firewall-shield-wall" />

Every incident begins as one or more events, but few events become incidents. A firewall blocking a port scan is an event: the control worked and nothing was compromised. Malware that runs on a laptop and begins contacting an outside server is an incident.

The AICPA's Trust Services Criteria, which a SOC 2® examination uses, word the distinction a little differently. Their **security event** is narrower: an occurrence, arising from actual or attempted unauthorized access or use, that impairs or could impair the availability, integrity, or confidentiality of information or systems. A **security incident** is "a security event that requires action on the part of an entity in order to protect information assets and resources." Four common criteria trace the path from anomaly to recovery: under **CC7.2** the entity monitors its systems for anomalies and analyzes them to find security events; under **CC7.3** it evaluates security events to find those that could cause, or have caused, it to miss its objectives (its security incidents); under **CC7.4** it responds to them through a defined incident response program that understands, contains, remediates, and communicates them; and under **CC7.5** it recovers from them. Under either vocabulary, the test is the same: an incident is an event that threatens the entity's information or objectives and calls for a response.

<Picture name="disaster-hot-site" />

Organizations decide whether to escalate an event using defined criteria: its actual or likely **impact** on confidentiality, integrity, or availability; its **scope** (how many systems, users, or records); the **sensitivity** of the data involved; whether it could trigger **legal notification** duties; and its **business impact**. Incidents are then given a severity level that sets the speed of the response. A typical scheme:

| Level | Description | Example | Response |
|---|---|---|---|
| **Critical** | Confirmed compromise of sensitive data or systems with major business impact | Ransomware encrypts production databases | Full response team activated immediately |
| **High** | Likely compromise or active threat that could cause major harm | An attacker controls a privileged account | Response team activated within an hour |
| **Medium** | Suspicious activity needing investigation, no confirmed compromise | Unusual outbound data transfers | Investigated within hours |
| **Low** | Minor events handled by routine operations | Malware caught and quarantined by antivirus | Logged and monitored |

**Example:** **Bear Co.**'s security information and event management (SIEM) system collects about 10,000 events a day and uses correlation rules to find the few that matter. One morning it links a burst of failed logins on the CFO's account, a successful login from an unfamiliar country, and a large download from the finance file share. The combination is escalated automatically as a **high-severity incident**.

<MultipleChoice id="MCQ-ISC-00571">

Bear Co.'s security information and event management (SIEM) system logged the following occurrences on the same day. Which of them is a security incident rather than only a security event?

- A firewall blocked a port scan from an outside address
  > The firewall did what it was designed to do, and nothing was compromised. A blocked scan is an event worth logging, not an incident.
- [o] Malware on a laptop began sending files to an outside server
  > Malware sending files out of the network is an actual compromise of confidentiality, so this event has become an incident that calls for a response.
- An administrator signed in at night to apply a scheduled patch
  > Authorized activity at an unusual hour is still authorized. Without signs of misuse, a scheduled administrator sign-in is an ordinary event.
- An employee mistyped a password once and then signed in
  > A single failed login followed by a successful one is a routine event. Thousands of failures followed by a success from an unknown address would be a different matter.

A security event is any observable occurrence that may be relevant to security. A security incident is an event, or series of events, that actually or imminently jeopardizes the confidentiality, integrity, or availability of information or systems. The blocked scan, the scheduled sign-in, and the single mistyped password threaten nothing. Malware sending files to an outside server is an actual compromise, so Bear should escalate it under its severity criteria. In the Trust Services Criteria's words, it is a security event that requires action to protect information assets.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00572">

Bear Co.'s SOC 2® examination covers the security category. One of Bear's controls reads: "When a security incident is declared, the response team follows the incident response program to isolate the affected systems, remove the cause, and notify affected customers." To which common criterion does this control most directly relate?

- CC7.2, monitoring system components for anomalies
  > CC7.2 covers watching systems for anomalies and analyzing them to find security events. Bear's control starts after an incident has been declared.
- CC7.3, evaluating security events to identify incidents
  > CC7.3 covers deciding which security events are incidents. Here the incident has already been declared, and the control describes what the team does next.
- [o] CC7.4, responding to identified security incidents
  > CC7.4 calls for a defined incident response program to understand, contain, remediate, and communicate incidents. Isolating systems contains, removing the cause remediates, and notifying customers communicates.
- CC7.5, recovering from identified security incidents
  > CC7.5 covers recovery: restoring the affected environment, communicating about the incident and the recovery, finding the root cause, and preventing a recurrence. Isolating systems and removing the cause are containment and remediation, which come under CC7.4.

The common criteria trace a path. Under CC7.2 the entity monitors for anomalies and finds security events; under CC7.3 it evaluates those events to identify incidents; under CC7.4 it responds to incidents through a defined program that understands, contains, remediates, and communicates them; and under CC7.5 it recovers. Bear's control describes containment, remediation, and communication once an incident is declared, so it relates most directly to CC7.4. A service auditor testing it would trace declared incidents through those steps.

</MultipleChoice>

### Incidents and Breaches {/* #incidents-and-breaches */}

<Picture name="siem-log-radar" />

Every data breach is a security incident, but not every incident is a breach. Notification laws apply to breaches, and each law defines the term in its own words.

The GDPR defines a **personal data breach** as "a breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to, personal data transmitted, stored or otherwise processed." The definition reaches all three security properties: disclosure and access (confidentiality), alteration (integrity), and destruction and loss (availability). Ransomware that encrypts a customer database is a personal data breach even if no record leaves the network, because the controller has lost the use of the data. A denial-of-service attack that takes down a public website holding no personal data is an incident but not a personal data breach.

HIPAA defines a **breach** as the acquisition, access, use, or disclosure of protected health information in a manner its Privacy Rule does not permit, which compromises the information's security or privacy. It then excludes three narrow cases:

- an unintentional acquisition, access, or use by a workforce member acting in good faith and within the scope of authority, if the information is not further used or disclosed improperly;
- an inadvertent disclosure from one person authorized to access protected health information to another at the same covered entity or business associate, if the information is not further used or disclosed improperly; and
- a disclosure to an unauthorized person who could not reasonably have retained the information.

**Example:** A nurse at **Polar Clinic** hands a patient the discharge papers of another patient, notices at once, and takes them back before the patient reads them. Polar documents why the patient could not reasonably have retained the information. Under the third exception, this is not a breach, and no notices are due.

```drawing
# From routine security events to a legally notifiable data breach
text: A four-stage narrowing funnel from top to bottom. Stage 1, Security events (for example, 10,000 daily SIEM logs such as logins and blocked port scans), are monitored under CC7.2. Stage 2, Correlated alerts, narrow to suspicious anomalies analyzed under CC7.2 and CC7.3. Stage 3, Security incidents, are events that actually or imminently threaten confidentiality, integrity, or availability and require action under CC7.3, CC7.4, and CC7.5. Stage 4, Data breaches, are the subset of incidents that compromise personal data under the GDPR or unsecured protected health information under HIPAA (without an exception), triggering legal notification duties.
svg h=620 w=1640
<polygon points="10,20 1050,20 980,148 80,148" fill="var(--track)" />
<text x="530" y="76" text-anchor="middle" font-weight="600">1. Security events (10,000+ daily logs)</text>
<text class="ax sm" x="530" y="120" text-anchor="middle">Logins, blocked port scans, quarantined files</text>
<polygon points="94,168 966,168 896,296 164,296" fill="var(--building)" />
<text x="530" y="224" text-anchor="middle" font-weight="600">2. Correlated SIEM alerts</text>
<text class="ax sm" x="530" y="268" text-anchor="middle">Failed logins + foreign sign-in + download</text>
<polygon points="178,316 882,316 812,444 248,444" fill="var(--tint)" />
<text x="530" y="372" text-anchor="middle" font-weight="600" fill="var(--on-tint)">3. Security incident (action required)</text>
<text class="sm" x="530" y="416" text-anchor="middle">Jeopardizes CIA or security policy</text>
<polygon points="262,464 798,464 736,596 324,596" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="530" y="520" text-anchor="middle" font-weight="600" fill="var(--on-tint)">4. Data breach</text>
<text class="sm" x="530" y="564" text-anchor="middle">Triggers legal notice duties</text>
<pointer from="1062 84" to="1116 84" class="gray" bend="0" />
<text x="1132" y="78" font-weight="600">CC7.2  Monitor</text><text class="ax sm" x="1132" y="118">Watch for anomalies &amp; events</text>
<pointer from="978 232" to="1116 232" class="gray" bend="0" />
<text x="1132" y="226" font-weight="600">CC7.3  Evaluate</text><text class="ax sm" x="1132" y="266">Classify events as incidents</text>
<pointer from="894 380" to="1116 380" class="green" bend="0" />
<text x="1132" y="374" font-weight="600" fill="var(--on-tint)">CC7.4 &amp; CC7.5  Respond</text><text class="ax sm" x="1132" y="414">Contain, remediate, recover</text>
<pointer from="810 530" to="1116 530" class="green" bend="0" />
<text x="1132" y="520" font-weight="600" fill="var(--on-tint)">GDPR &amp; HIPAA scope</text><text class="ax sm" x="1132" y="560">GDPR includes loss/outages;</text><text class="ax sm" x="1132" y="596">HIPAA has 3 narrow exclusions</text>
[phone]
svg h=740
<rect x="8" y="12" width="804" height="146" rx="10" fill="var(--track)" />
<text x="410" y="60" text-anchor="middle" font-weight="600">1. Security events (CC7.2)</text>
<text class="ax sm" x="410" y="102" text-anchor="middle">10,000+ daily logs: logins, blocked scans</text>
<text class="ax sm" x="410" y="138" text-anchor="middle">Harmless occurrences recorded by SIEM</text>
<pointer from="410 162" to="410 190" class="gray" bend="0" />
<rect x="52" y="196" width="716" height="140" rx="10" fill="var(--building)" />
<text x="410" y="244" text-anchor="middle" font-weight="600">2. Correlated alerts (CC7.2-CC7.3)</text>
<text class="ax sm" x="410" y="286" text-anchor="middle">Suspicious patterns flagged for evaluation</text>
<text class="ax sm" x="410" y="320" text-anchor="middle">Analysts check impact, scope, sensitivity</text>
<pointer from="410 340" to="410 368" class="green" bend="0" />
<rect x="96" y="374" width="628" height="146" rx="10" fill="var(--tint)" />
<text x="410" y="422" text-anchor="middle" font-weight="600" fill="var(--on-tint)">3. Security incident (CC7.4-CC7.5)</text>
<text class="sm" x="410" y="464" text-anchor="middle">Threatens CIA or violates policy</text>
<text class="ax sm" x="410" y="500" text-anchor="middle">Triggers incident response plan</text>
<pointer from="410 524" to="410 552" class="green" bend="0" />
<rect x="140" y="558" width="540" height="162" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="410" y="606" text-anchor="middle" font-weight="600" fill="var(--on-tint)">4. Data breach</text>
<text class="sm" x="410" y="648" text-anchor="middle">GDPR personal data / HIPAA PHI</text>
<text class="ax sm" x="410" y="690" text-anchor="middle">Starts legal notification clocks</text>
```

<MultipleChoice id="MCQ-ISC-00573">

Ransomware encrypts the personal data of Bear Co.'s employees. Bear, a controller subject to the GDPR, finds no sign that any data left the network and restores the data from a clean backup after three days. Which of the following statements about the incident is correct under the GDPR?

- [o] It is a personal data breach, because Bear lost the use of the data
  > The GDPR's definition includes the loss of personal data, not only its disclosure. For three days Bear could not use its employees' data, which is a loss of availability.
- It is not a personal data breach, because no data left the network
  > Disclosure is only one kind of personal data breach. The definition also covers destruction, loss, and alteration, so a breach can occur without any data leaving.
- It is not a personal data breach, because Bear restored all of the data
  > Restoring the data limits the harm and bears on whether Bear must notify anyone, but it does not undo the breach. Bear must at least document it.
- It is a personal data breach only if the attackers could read the data
  > Reading the data would add a breach of confidentiality, but the loss of availability is enough on its own.

The GDPR defines a personal data breach as a breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to, personal data. Ransomware that makes personal data unavailable causes a loss of that data, so this is a personal data breach even though nothing left the network. Bear must document it, and whether it must also notify the supervisory authority depends on whether the breach is likely to result in a risk to the employees, a judgment the quick restoration and the absence of exfiltration bear on.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00574">

Polar Clinic is a covered entity under HIPAA. Which of the following events is excluded from HIPAA's definition of a breach?

- A thief steals a laptop that holds 50 patients' unencrypted records
  > Theft of unsecured protected health information is an acquisition the Privacy Rule does not permit, and no exception applies. It is presumed to be a breach unless a risk assessment shows a low probability of compromise.
- [o] A nurse's misdirected email reaches a billing clerk, who reports and deletes it
  > The clerk, a workforce member, received the information unintentionally, acted in good faith within the scope of her job, and used it no further. The exceptions for good-faith, unintentional acquisition and for inadvertent disclosure between authorized people both fit.
- A receptionist browses a famous patient's chart out of curiosity
  > Looking up a record with no work reason is neither unintentional nor within the scope of authority, so no exception applies.
- A letter mailed to a patient's old address is opened and kept by the new resident
  > The new resident is an unauthorized person who read and kept the information, so the exception for recipients who could not retain it does not apply.

HIPAA defines a breach as an acquisition, access, use, or disclosure of protected health information that the Privacy Rule does not permit and that compromises the information's security or privacy. It excludes three cases: unintentional acquisition, access, or use by a workforce member acting in good faith and within the scope of authority, with no further improper use; inadvertent disclosure between people authorized to access the information at the same entity; and disclosure to someone who could not reasonably have retained the information. The misdirected email fits the first two. The stolen laptop, the curious receptionist, and the opened letter fit none, so each is presumed to be a breach unless Polar's risk assessment shows a low probability of compromise.

</MultipleChoice>

---

## Cyber Insurance {/* #cyber-insurance */}

**Cyber insurance** pays for some of the financial consequences of security incidents and data breaches. It does not prevent incidents. As a risk response, it **transfers** part of the financial impact to the insurer, which mitigates the cost to the organization of an incident that does occur.

| Coverage | What It Pays For |
|---|---|
| **First-party coverage** (the insured's own losses) | Forensic investigation, legal advice, notifying affected people, credit monitoring, restoring data, business interruption losses, crisis communications, and in some policies ransom payments where lawful |
| **Third-party coverage** (claims by others) | Defending and settling lawsuits by customers and others, regulatory defense costs, regulatory fines where insurable, and payment card assessments |

<Picture name="insurance" />

Policies commonly **exclude** acts of war (and, in many policies, certain state-backed attacks), incidents that began before the policy started, losses caused by failing to maintain security controls the policy requires, intentional acts by the insured, and failures of infrastructure such as power grids.

Insurance and incident response are tied together in several ways:

- **Required controls.** Insurers often require specific controls, such as multi-factor authentication, endpoint protection, and offline backups, as a condition of coverage, and they ask about them at every renewal.
- **Approved vendors.** Many policies require the insured to use the insurer's approved forensic firms, lawyers, and notification vendors.
- **Prompt notice.** Policies require the insured to notify the insurer quickly; late notice can jeopardize coverage, so the response plan should include it.
- **Limits.** Policies have overall limits and smaller sub-limits for particular costs, which may be far less than an actual incident costs.

**Example:** **Polar Inc.** carries a cyber policy with a \$5 million limit. After ransomware encrypts its accounting systems, the insurer pays for the forensic investigation (\$250,000), business interruption losses (\$800,000), and notification costs (\$150,000). It denies the data recovery claim, however, because Polar Inc. had not kept the offline backups the policy required. Insurance supplements a security program; it does not replace one.

<MultipleChoice id="MCQ-ISC-00575">

Kingfisher Industries buys a cyber insurance policy with first-party and third-party coverage. As a condition of coverage, the policy requires multi-factor authentication on all remote access to Kingfisher's network. Which of the following best describes how the policy addresses Kingfisher's cybersecurity risk?

- [o] It transfers part of the financial cost of a covered incident to the insurer
  > Insurance is a risk transfer: the insurer pays some of the costs of a covered incident, such as forensics, notification, business interruption, and lawsuits, up to the policy's limits. That mitigates the financial impact of an incident that does occur.
- It lowers the likelihood that an attacker breaches Kingfisher's network
  > A policy pays for consequences; it does not stop attacks. The multi-factor authentication it requires lowers the likelihood, but that is a control Kingfisher must operate, not something the insurance does.
- It pays for a covered incident whether or not Kingfisher keeps multi-factor authentication
  > Required controls are conditions of coverage. If Kingfisher lets multi-factor authentication lapse, the insurer may deny a claim, and paying premiums on time does not waive the requirement.
- It satisfies Kingfisher's legal duty to notify people whose data is exposed
  > The policy may pay the cost of sending notices, but the legal duty to notify regulators and affected people on time stays with Kingfisher.

Cyber insurance does not prevent incidents. As a risk response, it transfers part of an incident's financial impact to the insurer: first-party coverage pays Kingfisher's own costs, such as forensics, notification, and business interruption, and third-party coverage pays claims by others, such as customer lawsuits. Coverage is capped by limits and sub-limits and conditioned on required controls such as multi-factor authentication, and the insured keeps its legal duties, including notification. That is why the incident response plan should build in the policy's control and notice requirements.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00576">

Polar Inc. carries a cyber insurance policy with first-party and third-party coverage. A ransomware attack halts Polar's online sales for four days, and the attackers also steal cardholder data, for which the card brands later levy assessments on Polar. Under which coverage would the policy pay Polar's lost income from the outage and the card brands' assessments, respectively?

- First-party; first-party
  > Lost income is a first-party loss, but card brand assessments are demands by others against Polar, which third-party coverage pays.
- [o] First-party; third-party
  > Business interruption is Polar's own loss, paid under first-party coverage. The assessments are demands by others, paid under third-party coverage along with lawsuits and insurable regulatory fines.
- Third-party; first-party
  > This reverses the two. The outage cost Polar its own income, and the assessments come from outside parties.
- Third-party; third-party
  > The card brand assessments are third-party, but lost income from Polar's own outage is a first-party loss.

First-party coverage pays the insured's own losses: forensic investigation, legal advice, notification, credit monitoring, data restoration, business interruption, and crisis communications. Third-party coverage pays claims made by others: lawsuits, regulatory defense costs and insurable fines, and payment card assessments. Polar's lost sales during the outage are its own loss, and the card brands' assessments are claims by others. Both payments remain subject to the policy's limits, sub-limits, exclusions, and conditions, such as any controls the policy requires.

</MultipleChoice>

### Retentions, Sub-limits, and Waiting Periods {/* #retentions-sub-limits-and-waiting-periods */}

<Picture name="privacy-shredder-vault" />

A policy's limit is only the ceiling. Three other terms decide how much of a covered loss the insurer actually pays. The **retention**, the cyber policy's word for a deductible, is the part of a claim the insured pays before coverage begins. A **sub-limit** caps what the policy pays for one kind of loss, such as ransom payments or regulatory fines, and it sits inside the overall limit rather than adding to it. And business interruption coverage usually begins only after a **waiting period**, a number of hours the outage must last; income lost during those first hours is not covered, though the rest of the outage is.

The insurer pays the covered loss above the retention, or after the waiting period, up to the applicable sub-limit or limit, and the insured bears everything else. An entity choosing its coverage should compare these terms with the losses its own business impact analysis predicts. A 12-hour waiting period matters far more to an online retailer whose sales stop with its website than to a firm that can work offline for a day.

**Example:** **Polar Inc.**'s policy has a \$1 million limit, a \$50,000 retention on costs, and a 12-hour waiting period, instead of a retention, for lost income. After a ransomware attack, Polar spends \$230,000 on forensic and legal work, and its online store is down for 40 hours, losing \$4,000 of income an hour. The insurer pays \$180,000 of the costs (\$230,000 less the \$50,000 retention) and \$112,000 of the lost income (28 hours × \$4,000), a total of \$292,000. Polar bears the \$50,000 retention and the \$48,000 of income lost in the first 12 hours.

```drawing
# How retention and the waiting period split Polar Inc.'s ransomware loss
text: A running total for Polar Inc.'s ransomware loss. Total covered losses are $390,000 ($230,000 of forensic and legal costs plus $160,000 of lost income over 40 hours at $4,000 an hour). Subtracting Polar's $50,000 retention on costs and $48,000 of income lost during the 12-hour waiting period leaves $292,000 paid by the insurer, while Polar bears $98,000 plus any losses above sub-limits or excluded for missing required controls.
bridge h=420 $
- (start) Total loss // ($230k + $160k) | 390000
- Retention // (costs) | -50000
- 12-hr waiting // period | -48000
- (total) green Insurer // pays | 292000
small Polar bears $98,000 ($50,000 retention + $48,000 waiting period), plus any excess over sub-limits or excluded claims.
[phone]
stack max=390 Total ransomware loss: $390,000
- green 292 $292,000 ;; Insurer pays ($180k costs + $112k income)
- dark 50 $50,000 ;; Retention borne by Polar
- gray 48 $48,000 ;; 12-hour waiting period borne by Polar
small Polar also bears any costs over sub-limits or denied under exclusions.
```

<MultipleChoice id="MCQ-ISC-00577">

Bear Co.'s cyber policy covers lost income from an outage after an 8-hour waiting period, with a \$600,000 sub-limit for lost income. Its \$75,000 retention applies only to costs, such as forensic work, and not to lost income. A ransomware attack shuts down Bear's online store for 50 hours, and Bear loses \$9,000 of income for each hour the store is down. How much will the insurer pay for Bear's lost income?

- \$72,000
  > This is the income lost during the 8-hour waiting period, which is the part the policy does not cover.
- \$303,000
  > This also deducts the \$75,000 retention, which the policy applies only to costs. Lost income has the waiting period instead.
- [o] \$378,000
  > The policy covers the 42 hours after the 8-hour waiting period: 42 × \$9,000 = \$378,000, which is within the \$600,000 sub-limit.
- \$450,000
  > This covers all 50 hours. Income lost during the first 8 hours falls within the waiting period and is not covered.

Business interruption coverage begins after the waiting period, so the insurer pays for 50 - 8 = 42 hours of lost income, or 42 × \$9,000 = \$378,000. That is below the \$600,000 sub-limit, so the sub-limit does not reduce it, and the retention applies only to costs. Bear bears the \$72,000 of income lost in the first 8 hours, plus the retention on any covered costs.

</MultipleChoice>

---

## The Incident Response Plan {/* #the-incident-response-plan */}

<Picture name="search" />

An **incident response plan (IRP)** documents how the organization will detect, respond to, contain, and recover from incidents. Senior management should approve it, and it should be tested (for example, through tabletop exercises) and updated after every significant incident. The blueprint lists roles, responsibilities, methods, steps, and timelines as typical contents:

| Component | What It Covers |
|---|---|
| **Purpose and scope** | What counts as an incident, which systems the plan covers, and the plan's objectives |
| **Roles and responsibilities** | Who is on the response team and what each person does |
| **Classification and escalation** | How incidents are rated and when they are escalated |
| **Methods** | The tools and techniques for detecting and analyzing incidents, such as SIEM alerts and log analysis |
| **Response steps** | Containment, eradication, and recovery procedures |
| **Communication** | Who must be told, inside and outside the organization, and how |
| **Timelines** | Target response times for each severity level and the legal deadlines for notifications |
| **Documentation and evidence** | What to record during the incident and how to preserve evidence |
| **Post-incident review** | How lessons learned are captured and the plan is updated |

<MultipleChoice id="MCQ-ISC-00578">

Grizzly Inc.'s incident response plan defines incidents, names the response team, rates incidents by severity, and sets out containment and recovery procedures. It does not say how the team will spot or investigate an incident, such as which SIEM alerts or logs it watches. Which of the following components is missing?

- Purpose and scope
  > Purpose and scope defines what counts as an incident and which systems the plan covers. Grizzly's plan already does that.
- Classification and escalation
  > This component rates incidents and sets when they are escalated, which Grizzly's severity ratings cover. Rating an incident comes after it has been spotted.
- [o] Methods
  > The methods component sets out the tools and techniques for detecting and analyzing incidents, such as SIEM alerts and log analysis.
- Response steps
  > Response steps are the containment, eradication, and recovery procedures, which the plan already sets out. They begin once an incident has been found.

The blueprint lists roles, responsibilities, methods, steps, and timelines as typical contents of an incident response plan. Grizzly's plan covers scope, roles, classification, and response steps, but without methods the team has no agreed way to detect an incident or analyze its scope, and detection depends on whoever happens to notice something. The plan should name the tools, such as SIEM correlation rules, and the techniques, such as log analysis, that the team relies on.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00579">

Kodiak Corp.'s senior management approved its incident response plan a year ago, and every member of the response team has read it. Kodiak has had no significant incident since. Before a real incident occurs, which step would best show whether the team can carry out the plan?

- [o] Run a tabletop exercise that walks the team through a scenario
  > A tabletop exercise has the team talk through a realistic incident step by step. It shows whether people know their roles, whether contacts and tools work, and where the plan has gaps, without waiting for a real incident.
- Have senior management approve the plan again at its next meeting
  > Approval gives the plan management's authority, which it already has. It shows nothing about whether the team can carry the plan out.
- Wait to update the plan until after the next significant incident
  > The plan should be updated after every significant incident, but waiting for one makes the first real test of the plan the incident itself.
- Email the plan to every employee and record who opens it
  > Sending the plan out builds awareness, but opening or reading it is not the same as being able to perform it under pressure.

An incident response plan should be approved by senior management, tested, and updated after every significant incident. Testing is what shows that the plan works. A tabletop exercise walks the team through a scenario, such as ransomware on the accounting servers, to see who does what, whether escalation and notification steps work, and what the plan leaves out. Its lessons then feed an update to the plan, just as the lessons from a real incident would.

</MultipleChoice>

### Roles and Responsibilities {/* #roles-and-responsibilities */}

| Role | Responsibilities |
|---|---|
| **Incident commander** | Overall authority during the incident; decides on escalation and resources |
| **Response team lead** | Directs the hands-on technical response |
| **Security and IT analysts** | Investigate, contain, eradicate, and recover |
| **Legal counsel** | Advises on notification duties, evidence preservation, and liability |
| **Communications** | Handles messages to customers, the media, and employees |
| **Executive management** | Receives briefings and makes major decisions, such as shutting down a business system |
| **Human resources** | Joins when an insider is involved or discipline may follow |
| **Outside specialists** | Forensic firms, outside counsel, and notification services, often arranged in advance |

<MultipleChoice id="MCQ-ISC-00580">

Kingfisher Industries discovers that an attacker copied files holding customers' personal data. Before anyone contacts customers or regulators, the incident commander wants advice on whether state laws and the GDPR require notice, by when, and how evidence should be preserved in case the incident leads to litigation. Under a typical incident response plan, which of the following roles gives this advice?

- [o] Legal counsel, who advises on notice duties and evidence
  > Legal counsel advises on notification duties, evidence preservation, and liability, often with outside counsel arranged in advance.
- Communications, which handles messages to customers and the media
  > The communications team drafts and sends the messages, but whether a law requires notice, and by when, is a legal question.
- Forensic specialists, who collect and analyze the technical evidence
  > Forensic firms gather and analyze evidence, and preserve it as counsel directs, but they do not advise on legal duties.
- Executive management, which makes major decisions for the business
  > Executives are briefed and make major business decisions, such as shutting down a system. They rely on counsel for legal advice.

An incident response plan assigns each role in advance. The incident commander holds overall authority, the response team lead directs the technical work, communications handles messages, executives make major business decisions, and outside specialists such as forensic firms do specialized work. Legal counsel advises on notification duties, evidence preservation, and liability, which is what Kingfisher needs before it notifies anyone. Bringing counsel in early matters, because deadlines such as the GDPR's 72 hours start to run when the entity becomes aware of the breach.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00581">

The incident response team at Bear Co. has an incident commander, security analysts, and legal counsel. It finds that a current salesperson copied customer price lists to a personal cloud account. Under a typical incident response plan, which of the following roles should join the team because of this finding?

- Communications, to handle messages to customers and the media
  > Communications may be needed later if customers must be told, but the finding that an employee is involved does not call for it.
- Executive management, to decide whether to shut down a system
  > Executives make major business decisions, such as shutting down a business system. Nothing here calls for that, and the employee matter belongs to another role.
- Outside forensic specialists, to collect and analyze evidence
  > Forensic specialists may help gather evidence, but the team's analysts are already doing that. What is new is an insider, which brings in another role.
- [o] Human resources, to handle the employee matter
  > Human resources joins when an insider is involved or discipline may follow. It handles the employment side and works with legal counsel on how the employee is interviewed and how evidence is used.

A plan assigns roles in advance so that the right people join at the right time. Human resources joins when an insider is involved or discipline may follow: it holds the employment records and the procedures for interviewing and disciplining an employee, and it works with legal counsel so that the investigation is handled fairly and its evidence holds up. The incident commander, analysts, and counsel stay on the team, and communications joins only if customers or others must be told.

</MultipleChoice>

### Communication and Escalation {/* #communication-and-escalation */}

The communication protocol sets who is told what, and when. A simple version:

```mermaid
graph TD
    A["Incident detected"] --> B["Response team lead notified;<br/>incident classified"]
    B --> C{"Severity?"}
    C -->|"Critical or high"| D["Incident commander activates team;<br/>executives, legal counsel,<br/>and cyber insurer notified"]
    C -->|"Medium or low"| E["Response team handles it<br/>with routine reporting"]
    D --> F["External notices as required:<br/>regulators, affected people,<br/>customers"]
```

<MultipleChoice id="MCQ-ISC-00582">

Polar Inc.'s response team lead rates a new incident as high severity: an attacker controls a privileged account, and the team does not yet know whether any customer data was taken. Under a typical communication protocol, which of the following outside parties should Polar notify at this stage, before any external notices required by law are decided?

- Affected customers
  > Notices to affected people go out as the law requires, once the team knows whose data, if anyone's, was taken. That has not yet been established.
- [o] Polar's cyber insurer
  > Critical and high incidents are escalated at once to executives, legal counsel, and the cyber insurer, because policies require prompt notice and late notice can jeopardize coverage.
- The state attorney general
  > State breach laws often require notice to the attorney general, but only once a notifiable breach is established, a question for legal counsel.
- Major news outlets
  > Media notice is required only in particular cases, such as a HIPAA breach affecting more than 500 residents of a state. It comes with the external notices, not at escalation.

A communication protocol separates escalation from external notice. When an incident is rated critical or high, the incident commander activates the team, and executives, legal counsel, and the cyber insurer are told right away. The insurer is on that list because policies require prompt notice, and many require the insured to use the insurer's approved forensic firms and lawyers. Notices to regulators, affected people, and customers follow as required, after the team and counsel establish what was compromised and which laws apply.

</MultipleChoice>

#### Out-of-Band Communication {/* #out-of-band-communication */}

<Picture name="shield" />

A communication protocol assumes that the organization's channels work and are private, and during a serious incident neither may be true. An attacker inside the network may be reading email and chat, and watching the response team plan its moves would tell the attacker when to hide or strike again. Ransomware may take email and the phone system down altogether. The plan should therefore provide **out-of-band communication**: channels that do not depend on the affected systems, such as mobile phones, a messaging service hosted outside the organization's network, or an outside conference line.

The plan should also keep the contact list for the response team, executives, legal counsel, the insurer, and outside specialists where it can be reached when internal systems are down, for example in print and on team members' phones, and it should say who decides to move the team to the backup channels. Tabletop exercises should test the switch, since a backup channel no one has used is unlikely to work smoothly in a crisis.

**Example:** When **Grizzly Inc.**'s security team finds that an attacker has administrator access to its email server, the incident commander moves the team to a messaging service hosted outside Grizzly's network, reached on company mobile phones, and tells everyone to say nothing about the investigation in company email.

<MultipleChoice id="MCQ-ISC-00583">

Kodiak Corp.'s response team confirms that an attacker has had administrator access to Kodiak's email and chat servers for several weeks. The incident commander must coordinate the response with executives, legal counsel, and an outside forensic firm without alerting the attacker. Kodiak's chat system keeps a log of every message for one year. Which of the following channels should the team use?

- Company email, with each message marked as confidential
  > A label does not stop an attacker with administrator access to the email server from reading the messages.
- Company email, from a new mailbox created for the incident
  > A new mailbox sits on the same compromised server, where an administrator can read any mailbox.
- The company chat system, in a private channel for the team
  > Private channels are private only from other users. An attacker with administrator access to the chat servers can read them.
- [o] An outside messaging service, used on mobile phones
  > A service that does not depend on Kodiak's compromised servers keeps the team's plans out of the attacker's view.

Out-of-band communication uses channels that do not depend on the affected systems. Kodiak's email and chat servers are in the attacker's hands, so anything the team says there, in any mailbox or channel, may reach the attacker and warn of the team's next steps. The team should move to a separately hosted service on mobile phones, using a contact list kept outside the compromised systems, and keep the investigation out of company email and chat until the attacker is removed. How long the chat system keeps its logs does not change the answer.

</MultipleChoice>

### Notification Deadlines the Plan Must Track {/* #notification-deadlines-the-plan-must-track */}

Many incidents trigger legal duties to notify regulators or affected people within fixed periods, so the plan's timelines must reflect every regime that applies to the organization:

| Regime | Who Is Notified | Deadline |
|---|---|---|
| **GDPR** | The supervisory authority; affected individuals when the risk to them is high | Authority within 72 hours of becoming aware, unless the breach is unlikely to result in a risk to individuals; individuals without undue delay |
| **HIPAA Breach Notification Rule** | Affected individuals, HHS, and, when more than 500 residents of a state are affected, the media | Individuals and the media without unreasonable delay and within 60 days of discovery; HHS at the same time if 500 or more people are affected, otherwise within 60 days after the end of the calendar year |
| **SEC rules for public companies** | Investors, through a Form 8-K filing | Within four business days after the company determines the incident is material |
| **SEC Regulation S-P** (broker-dealers, investment advisers, and other covered financial firms) | Affected individuals whose sensitive customer information was involved | As soon as practicable, and within 30 days of becoming aware of the breach |
| **FTC Safeguards Rule** (nonbank financial institutions under the Gramm-Leach-Bliley Act, including tax preparers) | The FTC, when unencrypted information about 500 or more consumers is involved | As soon as possible, and within 30 days of discovery |
| **State breach notification laws** | Affected residents, and often the state attorney general | Varies by state |
| **Cyber insurance policy** | The insurer | As the policy requires, often immediately |

Of these regimes, only the GDPR and the HIPAA Breach Notification Rule fall within the ISC References. Know their deadlines; treat the rest of the table as background for how a real plan is built.

```drawing
# Breach notification clocks: when each deadline runs out
text: Six breach notification deadlines ordered from shortest to longest, with the two regimes in the ISC References highlighted in green. First, cyber insurance policies typically require immediate or prompt notice at escalation. Second, the GDPR requires notifying the supervisory authority within 72 hours of becoming aware (in phases if needed) and affected individuals without undue delay when risk is high. Third, SEC Form 8-K Item 1.05 requires public companies to file within four business days of determining an incident is material. Fourth, SEC Regulation S-P and the FTC Safeguards Rule allow up to 30 days. Fifth, HIPAA requires notifying affected individuals, HHS (for 500 or more people), and the media (for more than 500 residents of one state) without unreasonable delay and within 60 days of discovery. Sixth, HIPAA breaches affecting fewer than 500 people are logged and reported to HHS within 60 days after the calendar year ends. State breach notification laws vary by state.
svg h=680 w=1640
<text x="10" y="34" font-weight="600">Regime</text><text x="460" y="34" font-weight="600">Relative window and deadline trigger</text>
<line x1="10" y1="54" x2="1630" y2="54" stroke="var(--line)" stroke-width="2" />
<text x="10" y="102" font-weight="600">Cyber insurance</text><text class="ax sm" x="10" y="138">Contractual policy</text>
<bar x="460" y="76" width="60" height="58" class="dark" />
<text x="546" y="102" font-weight="600">Prompt / immediate</text><text class="ax sm" x="546" y="138">At escalation; late notice can jeopardize coverage</text>
<text x="10" y="198" font-weight="600" fill="var(--on-tint)">GDPR (Authority)</text><text class="ax sm" x="10" y="234">ISC Reference</text>
<bar x="460" y="172" width="140" height="58" class="green" />
<text x="626" y="198" font-weight="600" fill="var(--on-tint)">72 hours from awareness</text><text class="ax sm" x="626" y="234">Phased details allowed; individuals if high risk</text>
<text x="10" y="294" font-weight="600">SEC Form 8-K</text><text class="ax sm" x="10" y="330">Public companies</text>
<bar x="460" y="268" width="210" height="58" class="gray" />
<text x="696" y="294" font-weight="600">4 business days</text><text class="ax sm" x="696" y="330">After materiality determination (Item 1.05)</text>
<text x="10" y="390" font-weight="600">Reg S-P &amp; FTC</text><text class="ax sm" x="10" y="426">Financial firms</text>
<bar x="460" y="364" width="350" height="58" class="gray" />
<text x="836" y="390" font-weight="600">Within 30 days</text><text class="ax sm" x="836" y="426">From awareness (Reg S-P) or discovery (FTC)</text>
<text x="10" y="486" font-weight="600" fill="var(--on-tint)">HIPAA (500+)</text><text class="ax sm" x="10" y="522">ISC Reference</text>
<bar x="460" y="460" width="510" height="58" class="green" />
<text x="996" y="486" font-weight="600" fill="var(--on-tint)">Within 60 days of discovery</text><text class="ax sm" x="996" y="522">Individuals, HHS, media (>500 in state)</text>
<text x="10" y="582" font-weight="600" fill="var(--on-tint)">HIPAA (&lt;500 HHS)</text><text class="ax sm" x="10" y="618">ISC Reference</text>
<bar x="460" y="556" width="540" height="58" class="green" />
<text x="1026" y="582" font-weight="600" fill="var(--on-tint)">60 days after year-end</text><text class="ax sm" x="1026" y="618">Annual HHS log (people still 60 days)</text>
<text class="ax sm" x="10" y="668">State breach laws vary by state. Green bars mark regimes in the ISC References.</text>
[phone]
svg h=960
<rect x="8" y="8" width="804" height="122" rx="8" fill="var(--track)" />
<text x="30" y="52" font-weight="600">Cyber insurance: immediate / prompt</text>
<text class="ax sm" x="30" y="96">Notify at escalation; late notice risks coverage</text>
<rect x="8" y="148" width="804" height="132" rx="8" fill="var(--tint)" />
<text x="30" y="192" font-weight="600" fill="var(--on-tint)">GDPR (ISC Ref.): 72 hours</text>
<text class="ax sm" x="30" y="234">Authority from awareness (phased allowed);</text>
<text class="ax sm" x="30" y="268">individuals without undue delay if high risk</text>
<rect x="8" y="298" width="804" height="122" rx="8" fill="var(--track)" />
<text x="30" y="342" font-weight="600">SEC Form 8-K: 4 business days</text>
<text class="ax sm" x="30" y="386">After determining incident is material</text>
<rect x="8" y="438" width="804" height="122" rx="8" fill="var(--track)" />
<text x="30" y="482" font-weight="600">SEC Reg S-P &amp; FTC Safeguards: 30 days</text>
<text class="ax sm" x="30" y="526">Covered financial firms; FTC if 500+ consumers</text>
<rect x="8" y="578" width="804" height="132" rx="8" fill="var(--tint)" />
<text x="30" y="622" font-weight="600" fill="var(--on-tint)">HIPAA 500+ (ISC Ref.): 60 days</text>
<text class="ax sm" x="30" y="664">From discovery (any workforce member);</text>
<text class="ax sm" x="30" y="698">individuals, HHS, and media (&gt;500 in state)</text>
<rect x="8" y="728" width="804" height="132" rx="8" fill="var(--tint)" />
<text x="30" y="772" font-weight="600" fill="var(--on-tint)">HIPAA &lt;500 HHS (ISC Ref.): 60d post-year</text>
<text class="ax sm" x="30" y="814">Logged and sent to HHS after calendar year;</text>
<text class="ax sm" x="30" y="848">affected individuals still within 60 days</text>
<text class="ax sm" x="14" y="904">State breach notification laws vary by state.</text>
```

:::note[SEC Cybersecurity Disclosure Rules]

These SEC rules are not in the ISC References, so treat them as background, but they shape how public companies plan incident response. Since December 2023, a public company that experiences a cybersecurity incident must determine without unreasonable delay whether it is material. If it is, the company reports it under **Form 8-K Item 1.05** within four business days of that determination; the filing can be delayed only if the U.S. Attorney General finds that disclosure would pose a substantial risk to national security or public safety. Separately, **Regulation S-K Item 106** requires each annual report on Form 10-K to describe the company's processes for assessing and managing cybersecurity risk, the board's oversight of that risk, and management's role. Foreign private issuers make similar disclosures on Forms 6-K and 20-F. SEC staff have said that incidents not yet determined to be material, or found immaterial, may be disclosed voluntarily under Item 8.01 instead of Item 1.05.

:::

<MultipleChoice id="MCQ-ISC-00584">

On March 3, a health plan that is a covered entity under HIPAA discovers a breach of unsecured protected health information affecting 300 individuals, all residents of one state. Under the HIPAA Breach Notification Rule, by when must the health plan notify the Secretary of Health and Human Services (HHS)?

- Within 72 hours after discovering the breach
  > This is the GDPR's deadline for notifying the supervisory authority. The HIPAA Breach Notification Rule has no 72-hour deadline.
- Within 30 days after discovering the breach
  > Thirty days is the deadline under the FTC Safeguards Rule and SEC Regulation S-P, which apply to certain financial institutions, not to a HIPAA covered entity.
- Within 60 days after discovering the breach
  > Sixty days from discovery is the outer limit for notifying the affected individuals, and for notifying HHS only when 500 or more people are affected. This breach involves 300.
- [o] Within 60 days after the calendar year ends
  > For a breach affecting fewer than 500 people, the covered entity logs the breach and reports it to HHS no later than 60 days after the end of the calendar year in which it was discovered.

HIPAA's deadlines depend on the size of the breach. The affected individuals must be notified without unreasonable delay and within 60 days of discovery, whatever the size, so the health plan must notify the 300 individuals by May 2 at the latest. When 500 or more people are affected, HHS is notified at the same time as the individuals, and when more than 500 residents of one state are affected, prominent media outlets there are notified too. Smaller breaches, like this one, are logged and reported to HHS within 60 days after the end of the calendar year.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00585">

Illini Entertainment, a controller subject to the GDPR, became aware at 9 a.m. on May 11 that an attacker had copied customer records on the evening of May 8. The breach is likely to result in a high risk to the customers. When must Illini notify the supervisory authority and the customers, respectively?

- [o] By 9 a.m. on May 14; without undue delay
  > The authority must be notified without undue delay and, where feasible, within 72 hours after the controller becomes aware of the breach, which happened at 9 a.m. on May 11. Because the risk to customers is high, they must be told without undue delay.
- By the evening of May 11; without undue delay
  > This counts 72 hours from when the breach occurred. The GDPR starts the clock when the controller becomes aware of the breach.
- By 9 a.m. on May 14; within 60 days of discovery
  > The authority deadline is right, but 60 days from discovery is HIPAA's outer limit for notifying individuals. The GDPR requires telling them without undue delay.
- Within 60 days of discovery; within 60 days of discovery
  > Sixty days is a HIPAA deadline. The GDPR gives the authority 72 hours and sets no fixed period for individuals beyond "without undue delay."

Under Article 33 of the GDPR, a controller notifies the supervisory authority without undue delay and, where feasible, within 72 hours after becoming aware of a personal data breach, unless the breach is unlikely to result in a risk to individuals; a later notice must give the reasons for the delay. Under Article 34, when a breach is likely to result in a high risk to individuals, the controller also tells them without undue delay. Illini became aware at 9 a.m. on May 11, so its 72 hours run to 9 a.m. on May 14, whenever the attacker actually got in.

</MultipleChoice>

#### When the HIPAA Clock Starts {/* #when-the-hipaa-clock-starts */}

<Picture name="filing-cabinet" />

HIPAA's 60 days run from the day a breach is **discovered**, and the rule defines that day broadly. A breach is treated as discovered on the first day it is known to the covered entity or, by exercising reasonable diligence, would have been known to it. And the entity is treated as knowing whatever any workforce member or agent knows, other than the person who committed the breach. So the clock can start when a help desk analyst notices the problem, not when the report reaches the privacy officer, and a breach that went unnoticed only because no one reviewed the access logs may be treated as discovered when a reasonable review would have found it.

The 60 days are an outer limit, not a grace period. Notice must go out without unreasonable delay, so an entity that has what it needs by day 10 should not wait until day 60. The one permitted delay is at the request of law enforcement: when an official states that notice would impede a criminal investigation or damage national security, the entity delays for the period a written statement specifies, or for up to 30 days after an oral statement that is not confirmed in writing (164.412).

**Example:** On June 2, a nurse at **Polar Clinic** faxes a patient's records to the wrong number, and Polar's risk assessment cannot show a low probability that the information was compromised. A coworker sees the error on June 4 and tells the nurse's supervisor, who reports it to the privacy officer on June 20. The breach was discovered on June 4, when a workforce member other than the nurse knew of it, so Polar must notify the patient by August 3 at the latest.

<MultipleChoice id="MCQ-ISC-00586">

On March 2, a receptionist at Polar Clinic, a covered entity under HIPAA, looked up 40 neighbors' records without a work reason. An IT analyst noticed the breach on March 9, and the privacy officer learned of it on March 30. By what date must Polar notify the patients at the latest?

- April 8
  > This counts 30 days, the deadline under rules such as the FTC Safeguards Rule. HIPAA allows up to 60 days from discovery.
- May 1
  > This counts 60 days from March 2, when the receptionist looked up the records. Her own knowledge does not count, because she committed the breach.
- [o] May 8
  > The breach was discovered on March 9, when the IT analyst, a workforce member other than the receptionist, knew of it. Sixty days later is May 8.
- May 29
  > This counts from March 30, when the privacy officer learned of the breach. The entity is treated as knowing what any workforce member knows, so the clock started on March 9.

A breach is treated as discovered on the first day it is known, or by reasonable diligence would have been known, to any workforce member or agent other than the person who committed it. The receptionist committed the breach, so her knowledge on March 2 does not start the clock; the IT analyst's knowledge on March 9 does. Sixty days after March 9 is May 8: 22 days remain in March, 30 days pass in April, and 8 more reach May 8. That is the outer limit. Polar should notify the patients without unreasonable delay, and the 21 days the report took to reach the privacy officer do not extend it.

</MultipleChoice>

#### What the Notice to the Authority Contains {/* #what-the-notice-to-the-authority-contains */}

<Picture name="three-folders" />

A GDPR controller rarely knows everything about a breach within 72 hours, and the regulation does not ask it to wait until it does. The GDPR lists what the notice to the supervisory authority must contain, at a minimum:

- the nature of the breach, including, where possible, the categories and approximate number of people and of records concerned;
- the name and contact details of the data protection officer or another contact point;
- the likely consequences of the breach; and
- the measures taken or proposed to address it, including, where appropriate, measures to reduce its possible harm.

Where the controller cannot provide all of this at once, it may provide it **in phases**, without undue further delay. So the plan should have the team file an initial notice within the 72 hours with what it knows, then follow up as the investigation finds more; incomplete facts are not a reason to miss the deadline. Whether or not it notifies, the controller must document every breach: the facts, its effects, and the remedial action taken.

**Example:** **Illini Entertainment** becomes aware of a breach at 9 a.m. on a Monday. By Wednesday evening it knows which database the attacker reached but not how many customers were affected. It notifies the supervisory authority that evening with an estimate, the likely consequences, the steps taken so far, and its contact point, and it sends the final count the following week.

<MultipleChoice id="MCQ-ISC-00587">

Polar Inc., a controller subject to the GDPR, became aware at 10 a.m. Tuesday of a breach likely to result in a risk, but not a high risk, to customers. At 8 a.m. Friday, it still does not know how many customers were affected. What should Polar do about notifying the supervisory authority?

- [o] Notify it by 10 a.m. Friday with what it knows, then add the rest
  > The 72 hours run out at 10 a.m. Friday. The GDPR lets a controller provide the information in phases, so missing facts are no reason to wait.
- Wait for the final count, then notify with reasons for the delay
  > A late notice must give reasons for the delay, but incomplete facts are not a good one, since the GDPR allows the information to be provided in phases.
- Notify it within 60 days of discovery, once the facts are complete
  > Sixty days from discovery is HIPAA's outer limit for notifying individuals. The GDPR gives the supervisory authority 72 hours.
- Give no notice, since the breach is not likely to result in a high risk
  > High risk is the test for telling the customers. The authority must be notified unless the breach is unlikely to result in any risk, and this one is likely to result in a risk.

Under Article 33, a controller notifies the supervisory authority without undue delay and, where feasible, within 72 hours after becoming aware of a breach, unless it is unlikely to result in a risk to individuals. Polar became aware at 10 a.m. Tuesday, so its 72 hours end at 10 a.m. Friday. The notice should describe the breach, including the approximate number of people and records where possible, give a contact point, and describe the likely consequences and the measures taken. What Polar cannot yet provide, it may provide in phases without undue further delay. Because the risk is not high, Polar need not tell the customers, but it must document the breach.

</MultipleChoice>

### Encrypted Data and the Duty to Notify {/* #encrypted-data-and-the-duty-to-notify */}

<Picture name="bank-umbrella" />

Notification duties generally attach to data that an outsider can read, so encryption can decide whether a loss must be reported at all:

- **HIPAA** requires notice only for a breach of *unsecured* protected health information. Information encrypted as HHS guidance specifies is secured, as long as the key was not compromised too, which is why the guidance says to keep keys apart from the data they protect. An impermissible use or disclosure of unsecured information is presumed to be a breach unless a documented risk assessment shows a low probability that the information was compromised.
- **The GDPR** does not require the controller to tell individuals about a breach of data that was unintelligible to anyone not authorized to see it, such as encrypted data (Article 34), and a breach that is unlikely to result in a risk to individuals need not be reported to the supervisory authority (Article 33). Every breach must still be documented.
- **Most state breach laws** exempt encrypted personal information unless the key was acquired as well.

So a lost laptop with full-disk encryption and its key kept elsewhere may need no notices, while the same laptop with its password taped to the lid is treated as unencrypted. The plan should have the team establish early whether the data was encrypted and whether the key was safe, because the answer can start, or stop, every clock in the table above.

```drawing
# Does encryption stop the breach notification clock?
text: Three questions in order. First, was the lost or exposed data encrypted using an accepted standard such as AES or HHS guidance? If no, the data is unsecured and legal notification clocks apply. Second, was the decryption key kept separate and safe (not taped to the drive or stolen)? If no, the data is treated as unencrypted and notification applies. Third, is a clean copy retained with no remaining high risk to individuals? If no, assess notification duties such as a GDPR availability loss. If all three are yes, breach notices are generally not required, though the entity must still investigate and document the incident.
stairs
- Encrypted to // accepted standard? | No > Unsecured data: // notify under law
- Encryption key // kept safe & apart? | No > Treated as // unencrypted
- Clean copy safe // (no high risk)? | No > Assess notice // (e.g., GDPR loss)
- (end) Notices generally // not required
small Still investigate and document every incident (the GDPR requires documenting every breach even when no notice is owed).
```

<MultipleChoice id="MCQ-ISC-00588">

Polar Clinic, a health care provider that is a covered entity under HIPAA, has three incidents in the same month:

| Incident | Patients affected |
|---|---:|
| A laptop is stolen from an employee's car. Its drive was encrypted as HHS guidance specifies, and the key was not stored on or with the laptop. | 4,000 |
| An employee emails an unencrypted spreadsheet of patient records to the wrong outside address. Polar's risk assessment cannot show a low probability that the information was compromised. | 300 |
| A backup drive is stolen from a storage room. The drive was encrypted, but the password that decrypts it was written on a label attached to the drive. | 1,500 |

How many patients must Polar notify under the HIPAA Breach Notification Rule?

- 300 patients
  > This treats the backup drive as secured because it was encrypted. With the password on the drive, the key was compromised, so the information there is unsecured.
- 1,500 patients
  > This leaves out the misdirected email. Sending records to the wrong outside address is an impermissible disclosure, presumed to be a breach because Polar cannot show a low probability of compromise.
- [o] 1,800 patients
  > The email (300 patients) and the backup drive (1,500) involved unsecured information. The laptop's encryption, with its key kept elsewhere, made its 4,000 records secured.
- 5,800 patients
  > This ignores the rule that notice is required only for unsecured information. The laptop's records were encrypted as HHS specifies, and the key was safe.

The HIPAA Breach Notification Rule applies to unsecured protected health information. Encryption that meets HHS guidance secures information only while the key stays safe, so the laptop needs no notices but the backup drive, with its password attached, does. The misdirected email is an impermissible disclosure of unencrypted information, and without a risk assessment showing a low probability of compromise it is a breach. Polar notifies 300 + 1,500 = 1,800 patients. Because the backup drive affects 500 or more people, Polar also notifies HHS at the same time; the email breach goes in the log Polar reports to HHS after the year ends.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00589">

Bear Co., a controller subject to the GDPR, loses a USB drive of customer data encrypted with AES-256. Bear alone holds the key, has a complete copy of the data, and concludes that the loss is unlikely to result in a risk to the customers. What does the GDPR require Bear to do?

- Notify the supervisory authority within 72 hours and tell the customers without undue delay
  > This treats the loss as a high-risk breach. Individuals need not be told when the data was unintelligible to anyone not authorized, and the authority need not be told of a breach unlikely to result in a risk.
- Notify the supervisory authority within 72 hours, but not the customers
  > The 72-hour notice applies unless the breach is unlikely to result in a risk to individuals. Bear's assessment found exactly that, so no notice to the authority is due.
- [o] Record the breach in its own records, without notifying anyone
  > Every personal data breach must be documented, with its facts, effects, and the action taken, so that the supervisory authority can check compliance later. No notice is due for a breach unlikely to result in a risk.
- Take no action, because encrypted data falls outside the GDPR
  > Encrypted personal data is still personal data, and losing it is still a breach. Encryption can remove the duties to notify, but not the duty to document the breach.

The GDPR sets three duties after a personal data breach. The controller notifies the supervisory authority within 72 hours unless the breach is unlikely to result in a risk to individuals (Article 33). It tells individuals without undue delay when the risk to them is high, unless, among other exceptions, the data was unintelligible to anyone not authorized to see it, as encrypted data is (Article 34). And it documents every breach, whatever the risk. Strong encryption with the key kept elsewhere, plus a complete copy of the data, supports Bear's conclusion, so Bear owes no notices but must still record the loss and its reasoning.

</MultipleChoice>

---

## Phases of Incident Response {/* #phases-of-incident-response */}

<Picture name="board" />

The most widely taught model of the response itself comes from NIST's *Computer Security Incident Handling Guide* (SP 800-61, Revision 2), which describes four phases. In practice the phases loop: new findings during containment often send the team back to analysis.

| Phase | Objective | Key Activities |
|---|---|---|
| **1. Preparation** | Be ready before an incident occurs | Write the plan, assign roles, acquire tools, train the team, run tabletop exercises, arrange outside specialists and insurance |
| **2. Detection and analysis** | Recognize and confirm an incident | Monitor alerts, analyze logs, correlate events, determine scope and severity, document initial findings |
| **3. Containment, eradication, and recovery** | Limit the damage, remove the threat, and restore operations | Isolate affected systems, preserve evidence, remove malware, close the vulnerability, restore from clean backups, verify systems before returning them to service |
| **4. Post-incident activity** | Learn and improve | Hold a lessons-learned review, write the incident report, fix control gaps, update the plan and detection rules |

<Picture name="tracker" />

In April 2025 NIST replaced Revision 2 with Revision 3, *Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile*. Revision 3 treats incident response as part of everyday cybersecurity risk management rather than a separate cycle, and organizes it around the six functions of the NIST Cybersecurity Framework (CSF) 2.0. Govern, Identify, and Protect are the preparation layer, broader risk management activities that also support incident response. Detect, Respond, and Recover are the incident response itself. Lessons learned from every function feed the Improvement category of Identify, at any time rather than only after an incident closes. NIST maps the old phases to the functions this way:

| Revision 2 Phase | CSF 2.0 Functions in Revision 3 |
|---|---|
| Preparation | Govern, Identify, Protect |
| Detection and analysis | Detect |
| Containment, eradication, and recovery | Respond, Recover |
| Post-incident activity | Identify (its Improvement category) |

The four-phase model remains the standard way textbooks describe the work, so expect either vocabulary in a question.

**Example:** **Illini Entertainment** notices unusual queries against its customer data table (detection and analysis). The team isolates the database server from the network (containment), finds that an attacker exploited an unpatched SQL injection flaw and patches it (eradication), and restores verified clean data from backups (recovery). The lessons-learned review leads to automated patching for all database servers (post-incident activity).

```drawing
# NIST incident response lifecycle (SP 800-61 Rev. 2) and CSF 2.0 mapping
text: Four phases of NIST SP 800-61 Revision 2 run left to right: 1. Preparation (plan, roles, tools, tabletop exercises), 2. Detection and analysis (SIEM alerts, logs, scope, severity), 3. Containment, eradication, and recovery (isolate systems, preserve evidence, patch flaws, restore clean backups), and 4. Post-incident activity (lessons learned, report, fix gaps, update plan). A feedback loop runs from Phase 3 back to Phase 2 when containment reveals new findings, and another runs from Phase 4 back to Phase 1. Below each phase sits its NIST SP 800-61 Revision 3 mapping to CSF 2.0 functions: Govern, Identify, and Protect for Phase 1; Detect for Phase 2; Respond and Recover for Phase 3; and the Improvement category of Identify for Phase 4.
svg h=696 w=1640
<text x="10" y="34" font-weight="600">SP 800-61 Rev. 2 four-phase lifecycle</text>
<rect x="10" y="136" width="368" height="252" rx="10" fill="var(--track)" />
<icon name="clipboard-check" x="58" y="164" size="44" /><text x="96" y="196" font-weight="600">1. Preparation</text>
<text class="ax sm" x="30" y="246">Write plan &amp; roles</text><text class="ax sm" x="30" y="284">Acquire SIEM tools</text><text class="ax sm" x="30" y="322">Tabletop exercises</text><text class="ax sm" x="30" y="360">Insurer &amp; counsel</text>
<pointer from="384 262" to="422 262" class="gray" bend="0" />
<rect x="428" y="136" width="368" height="252" rx="10" fill="var(--track)" />
<icon name="search" x="476" y="164" size="44" /><text x="514" y="196" font-weight="600">2. Detection</text>
<text class="ax sm" x="448" y="246">Monitor alerts</text><text class="ax sm" x="448" y="284">Correlate logs</text><text class="ax sm" x="448" y="322">Rate severity</text><text class="ax sm" x="448" y="360">Assess scope</text>
<pointer from="802 262" to="840 262" class="green" bend="0" />
<rect x="846" y="136" width="368" height="252" rx="10" fill="var(--tint)" />
<icon name="shield-alert" x="894" y="164" size="44" class="green" /><text x="932" y="196" font-weight="600" fill="var(--on-tint)">3. Contain &amp; fix</text>
<text class="ax sm" x="866" y="246">Isolate systems</text><text class="ax sm" x="866" y="284">Preserve evidence</text><text class="ax sm" x="866" y="322">Eradicate cause</text><text class="ax sm" x="866" y="360">Clean recovery</text>
<pointer from="1220 262" to="1258 262" class="gray" bend="0" />
<rect x="1264" y="136" width="368" height="252" rx="10" fill="var(--track)" />
<icon name="refresh-cw" x="1312" y="164" size="44" /><text x="1350" y="196" font-weight="600">4. Post-incident</text>
<text class="ax sm" x="1284" y="246">Lessons learned</text><text class="ax sm" x="1284" y="284">Incident report</text><text class="ax sm" x="1284" y="322">Fix control gaps</text><text class="ax sm" x="1284" y="360">Update plan/rules</text>
<path d="M1030 132 C1030 92, 612 92, 612 130" fill="none" stroke="var(--green)" stroke-width="3" />
<path d="M602 118 L612 132 L622 118" fill="none" stroke="var(--green)" stroke-width="3" />
<text class="sm" x="821" y="90" text-anchor="middle" fill="var(--on-tint)">New findings loop back</text>
<path d="M1448 394 C1448 448, 194 448, 194 396" fill="none" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="8 8" />
<path d="M184 410 L194 394 L204 410" fill="none" stroke="var(--quiet)" stroke-width="3" />
<text class="ax sm" x="821" y="470" text-anchor="middle">Lessons strengthen preparation for next incident</text>
<line x1="10" y1="502" x2="1632" y2="502" stroke="var(--line)" stroke-width="2" />
<text x="10" y="546" font-weight="600">SP 800-61 Rev. 3 mapping to NIST CSF 2.0 functions</text>
<rect x="10" y="568" width="368" height="114" rx="8" fill="var(--track)" /><text x="30" y="612" font-weight="600">Govern, Identify,</text><text x="30" y="654" font-weight="600">Protect</text>
<rect x="428" y="568" width="368" height="114" rx="8" fill="var(--track)" /><text x="448" y="618" font-weight="600">Detect</text><text class="ax sm" x="448" y="658">Find &amp; analyze</text>
<rect x="846" y="568" width="368" height="114" rx="8" fill="var(--tint)" /><text x="866" y="618" font-weight="600" fill="var(--on-tint)">Respond, Recover</text><text class="ax sm" x="866" y="658">Incident response</text>
<rect x="1264" y="568" width="368" height="114" rx="8" fill="var(--track)" /><text x="1284" y="618" font-weight="600">Identify</text><text class="ax sm" x="1284" y="658">Improvement (ongoing)</text>
[phone]
svg h=880
<rect x="8" y="8" width="804" height="170" rx="10" fill="var(--track)" />
<text x="30" y="52" font-weight="600">1. Preparation</text>
<text class="ax sm" x="30" y="96">Plan, roles, tools, tabletop exercises, insurer</text>
<text class="sm" x="30" y="148" fill="var(--on-tint)">CSF 2.0: Govern, Identify, Protect</text>
<pointer from="410 184" to="410 218" class="gray" bend="0" />
<rect x="8" y="224" width="804" height="170" rx="10" fill="var(--track)" />
<text x="30" y="268" font-weight="600">2. Detection and analysis</text>
<text class="ax sm" x="30" y="312">Monitor SIEM alerts, logs, scope, severity</text>
<text class="sm" x="30" y="364" fill="var(--on-tint)">CSF 2.0: Detect</text>
<pointer from="410 400" to="410 434" class="green" bend="0" />
<rect x="8" y="440" width="804" height="184" rx="10" fill="var(--tint)" />
<text x="30" y="484" font-weight="600" fill="var(--on-tint)">3. Containment, eradication, recovery</text>
<text class="ax sm" x="30" y="528">Isolate, preserve evidence, patch, clean restore</text>
<text class="ax sm" x="30" y="566">New findings loop back to Detection &amp; analysis</text>
<text class="sm" x="30" y="606" fill="var(--on-tint)">CSF 2.0: Respond, Recover</text>
<pointer from="410 630" to="410 664" class="gray" bend="0" />
<rect x="8" y="670" width="804" height="184" rx="10" fill="var(--track)" />
<text x="30" y="714" font-weight="600">4. Post-incident activity</text>
<text class="ax sm" x="30" y="758">Lessons learned, report, fix gaps, update plan</text>
<text class="sm" x="30" y="810" fill="var(--on-tint)">CSF 2.0: Identify (Improvement, continual)</text>
```

<MultipleChoice id="MCQ-ISC-00590">

Two weeks after Illini Security closes a phishing incident, its response team meets to discuss what went wrong, writes the incident report, and adds a SIEM correlation rule that would have flagged the attacker's logins sooner. In the four-phase model of NIST SP 800-61 Revision 2, to which of the following phases do these activities belong?

- Preparation
  > Preparation readies the organization before an incident: the plan, tools, training, and exercises. These activities come out of a specific incident that has just closed.
- Detection and analysis
  > The new SIEM rule will improve detection, but writing it is not detecting or analyzing a live incident. It is a lesson drawn from one that is over.
- Containment, eradication, and recovery
  > That phase limits the damage, removes the threat, and restores operations. Those steps ended when the incident closed.
- [o] Post-incident activity
  > A lessons-learned review, the incident report, and updates to the plan and detection rules make up the post-incident phase.

NIST's four phases are preparation; detection and analysis; containment, eradication, and recovery; and post-incident activity. After an incident closes, the team holds a lessons-learned review, writes the incident report, fixes control gaps, and updates the plan and detection rules, which is what Illini did. The phases loop: these improvements make the team better prepared for the next incident and better able to detect it, but the activities themselves are post-incident work.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00591">

Bear Co.'s incident response plan follows NIST SP 800-61 Revision 3, which is organized around the six functions of the NIST Cybersecurity Framework (CSF) 2.0. Bear wants to act on lessons learned continually, not only after an incident closes. In which of the following functions does this activity belong?

- Govern, which sets cybersecurity strategy and policy
  > Govern belongs to the preparation layer and sets strategy and expectations, but Revision 3 does not place lessons learned there.
- [o] Identify, through its Improvement category
  > Revision 3 maps the old post-incident phase to the Improvement category of Identify, which takes in lessons learned from every function at any time.
- Respond, which manages a detected incident
  > Respond covers handling an incident once it is detected. Revision 3 moves the learning out of the response cycle and into ongoing risk management.
- Recover, which restores affected assets and operations
  > Recover restores operations after an incident. Improvements identified along the way are captured under Identify, not Recover.

Revision 3 replaced Revision 2's four-phase cycle with the six CSF 2.0 functions. Govern, Identify, and Protect form the preparation layer; Detect, Respond, and Recover are the incident response itself. Lessons learned, which Revision 2 treated as a final phase, now feed the Improvement category of Identify from any function at any time, so improvement becomes part of everyday risk management rather than a step at the end of each incident.

</MultipleChoice>

### Preserving Evidence {/* #preserving-evidence */}

<Picture name="dark-office" />

Containment and evidence pull in opposite directions. The quickest ways to stop an attack, shutting a server down or wiping it, can destroy what the team needs to learn how the attacker got in and what was taken, and what the entity may later need for a lawsuit, a regulator, an insurance claim, or a prosecution. The plan's documentation and evidence component sets out how to do both.

Evidence is collected in **order of volatility**, the most fleeting first. The contents of memory, such as running processes, open network connections, and encryption keys in use, vanish when a machine is powered off, so responders capture memory before any shutdown and contain the machine by disconnecting it from the network instead. They then make a **forensic image** of each disk, an exact bit-for-bit copy, and record its hash. Analysts work on copies of the image, and a matching hash later shows that the image has not changed since it was made.

Each item of evidence also needs a **chain of custody**: a record of who collected it, when and where, and everyone who has held it since, with the date and purpose of each transfer, kept for as long as the evidence may be needed. A gap in the chain lets an opposing party argue that the evidence could have been altered, which can keep it out of court.

**Example:** **Illini Security** finds malware on a file server. Rather than pulling the plug, the responder disconnects the server from the network, captures its memory to an external drive, and only then shuts it down. A forensic firm images the disk and records the image's SHA-256 hash, and each transfer of the drive and the image is logged on a chain-of-custody form.

```drawing
# Preserving evidence in order of volatility without losing the trail
text: Four sequential containment and forensic steps sit above two courtroom pillars. Step 1: Isolate the system from the network without powering off, stopping data transfer while keeping memory intact. Step 2: Capture volatile memory (RAM) first, including running processes, open connections, and encryption keys. Step 3: Power down and make a bit-for-bit forensic disk image so analysts work only on copies. Step 4: Record the image's SHA-256 hash and log every handoff. Below, the two courtroom pillars explain what each proves: the SHA-256 hash proves integrity (the image has not changed), while the chain-of-custody log proves possession (who collected and held the evidence at every transfer).
svg h=560 w=1640
<text x="10" y="34" font-weight="600">Forensic sequence (most volatile first)</text>
<trail y="146" stops="180, 606, 1034, 1460" />
<icon name="network" x="180" y="64" size="50" class="green" /><text x="180" y="198" text-anchor="middle" font-weight="600" fill="var(--on-tint)">1. Isolate network</text><text class="ax sm" x="180" y="236" text-anchor="middle">Do not pull the plug</text><text class="ax sm" x="180" y="272" text-anchor="middle">Keep power ON</text>
<icon name="memory-stick" x="606" y="64" size="50" class="green" /><text x="606" y="198" text-anchor="middle" font-weight="600" fill="var(--on-tint)">2. Capture RAM</text><text class="ax sm" x="606" y="236" text-anchor="middle">Processes, open ports,</text><text class="ax sm" x="606" y="272" text-anchor="middle">active keys in memory</text>
<icon name="hard-drive" x="1034" y="64" size="50" /><text x="1034" y="198" text-anchor="middle" font-weight="600">3. Image disk</text><text class="ax sm" x="1034" y="236" text-anchor="middle">Shut down; exact</text><text class="ax sm" x="1034" y="272" text-anchor="middle">bit-for-bit copy</text>
<icon name="clipboard-check" x="1460" y="64" size="50" /><text x="1460" y="198" text-anchor="middle" font-weight="600">4. Hash &amp; log</text><text class="ax sm" x="1460" y="236" text-anchor="middle">Work only on copies;</text><text class="ax sm" x="1460" y="272" text-anchor="middle">track every transfer</text>
<line x1="10" y1="316" x2="1630" y2="316" stroke="var(--line)" stroke-width="2" />
<text x="10" y="362" font-weight="600">Two proofs required if evidence goes to court</text>
<rect x="10" y="386" width="790" height="156" rx="10" fill="var(--track)" />
<icon name="shield-check" x="64" y="438" size="50" /><text x="114" y="440" font-weight="600">SHA-256 hash: proves integrity</text><text class="ax sm" x="114" y="484">Matching hash confirms the forensic</text><text class="ax sm" x="114" y="520">image has not changed since capture</text>
<rect x="840" y="386" width="790" height="156" rx="10" fill="var(--tint)" />
<icon name="file-check" x="894" y="438" size="50" class="green" /><text x="944" y="440" font-weight="600" fill="var(--on-tint)">Chain of custody: proves possession</text><text class="ax sm" x="944" y="484">Records who collected and held each</text><text class="ax sm" x="944" y="520">item, with dates and transfer reasons</text>
[phone]
svg h=860
<text x="10" y="34" font-weight="600">Collect in order of volatility</text>
<rect x="8" y="54" width="804" height="114" rx="10" fill="var(--tint)" /><text x="30" y="98" font-weight="600" fill="var(--on-tint)">1. Isolate network (keep power ON)</text><text class="ax sm" x="30" y="142">Stops exfiltration without erasing RAM</text>
<rect x="8" y="186" width="804" height="114" rx="10" fill="var(--tint)" /><text x="30" y="230" font-weight="600" fill="var(--on-tint)">2. Capture volatile memory (RAM)</text><text class="ax sm" x="30" y="274">Running processes, connections, keys</text>
<rect x="8" y="318" width="804" height="114" rx="10" fill="var(--track)" /><text x="30" y="362" font-weight="600">3. Shut down &amp; forensic disk image</text><text class="ax sm" x="30" y="406">Bit-for-bit copy; analyze copies only</text>
<rect x="8" y="450" width="804" height="114" rx="10" fill="var(--track)" /><text x="30" y="494" font-weight="600">4. Record hash &amp; chain of custody</text><text class="ax sm" x="30" y="538">Preserve trail before eradication/restore</text>
<text x="10" y="618" font-weight="600">Two proofs for court</text>
<rect x="8" y="638" width="804" height="96" rx="10" fill="var(--track)" /><text x="30" y="680" font-weight="600">SHA-256 hash = Integrity</text><text class="ax sm" x="30" y="718">Proves the image has not changed</text>
<rect x="8" y="750" width="804" height="96" rx="10" fill="var(--tint)" /><text x="30" y="792" font-weight="600" fill="var(--on-tint)">Chain of custody = Possession</text><text class="ax sm" x="30" y="830">Proves who held evidence at every step</text>
```

<MultipleChoice id="MCQ-ISC-00592">

Bear Co.'s security analyst finds that a server holding customer records is sending data to an unknown outside address. The server is still running. Bear's incident response plan calls for preserving evidence in case of prosecution, and the server was last backed up two days ago. Which of the following actions should the analyst take first?

- Power the server off at once to stop the data transfer
  > Powering off stops the transfer, but it also erases the server's memory, including the running processes and network connections that show what the attacker is doing.
- [o] Isolate it from the network, then capture its memory
  > Disconnecting the server stops the transfer without powering it off, so the analyst can capture memory, the most volatile evidence, before anything else.
- Restore the server from the backup made two days ago
  > Restoring overwrites the evidence before it is collected, and a two-day-old backup may already hold the attacker's tools. Recovery comes after containment and evidence collection.
- Run antivirus software to delete the malware it finds
  > Deleting the malware changes the disk and loses evidence of how the attack works, and it may miss other footholds. Eradication follows evidence collection.

Containment and evidence preservation must be balanced. Evidence is collected in order of volatility, and memory is the most volatile: it holds running processes, open connections, and keys in use, and it is lost when the server is powered off. Disconnecting the server from the network contains the attack while keeping memory intact for capture. The team can then image the disk, remove the malware, and restore clean data, in that order. The age of the last backup matters for recovery, not for the first step.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00593">

In Year 1, a forensic firm imaged the disk of a compromised laptop for Polar Inc., and Polar may offer the image as evidence in a lawsuit in Year 3. Polar's counsel must show who has had possession of the laptop's drive and the image at every point since they were collected. Which of the following records provides that showing?

- [o] The chain-of-custody log for the drive and the image
  > A chain-of-custody log records who collected each item, when and where, and everyone who has held it since, with the date and purpose of each transfer.
- The SHA-256 hash recorded when the image was made
  > A matching hash shows that the image has not changed since it was made, but not who has held it along the way.
- The incident ticket that recorded the incident's severity
  > The ticket records how the incident was classified and handled. It does not track who held the evidence.
- The lessons-learned report written after the incident closed
  > The report captures what the organization learned and how it will improve. It says nothing about custody of the evidence.

Evidence that may go to court needs two kinds of support. Its integrity is shown by hashes: a forensic image whose hash still matches the one recorded when it was made has not changed. Its custody is shown by the chain-of-custody log, which accounts for every person who held the drive and the image from collection on. Counsel needs the log to answer the question of possession, and a gap in it would let the other side argue that the evidence could have been altered.

</MultipleChoice>

---

## Testing Whether the Entity Followed Its Plan {/* #testing-whether-the-entity-followed-its-plan */}

<Picture name="burned" />

The blueprint asks you to perform procedures to test whether an entity responded to cybersecurity incidents in accordance with its incident response plan. The approach is to select actual incidents from the period and compare the response with what the plan required.

| Procedure | Purpose | Evidence |
|---|---|---|
| **Inspect the incident log and tickets** | Confirm incidents were recorded and classified as the plan requires | Tickets, SIEM alerts, severity ratings, timestamps |
| **Trace selected incidents through the plan's steps** | Confirm the response followed the documented steps | Containment, eradication, and recovery records compared with the plan |
| **Compare timing with the plan** | Confirm response times met the plan's targets | Timestamps for detection, escalation, containment, and resolution |
| **Inspect notifications** | Confirm required notices went to regulators, affected people, and the insurer on time | Notification letters, regulatory filings, insurer correspondence |
| **Inspect documentation and evidence handling** | Confirm required records were kept and evidence preserved | Incident reports, chain-of-custody logs, communication records |
| **Inspect post-incident reviews** | Confirm lessons learned were identified and the plan updated | Lessons-learned reports, plan revision history, updated detection rules |
| **Interview response team members** | Confirm people know their roles and followed the escalation path | Interview notes compared with the plan |

Common findings, and why they matter:

| Finding | Implication |
|---|---|
| Incidents not classified using the severity criteria | Response priorities are inconsistent |
| Response times beyond the plan's targets | More damage, and missed commitments to customers |
| Required notifications late or missing | Fines, legal exposure, and possible loss of insurance coverage |
| No post-incident review | The same weakness can be exploited again |
| Team members unaware of their roles | The plan exists on paper only |

**Example:** **Bear Co.**'s plan requires containment within 2 hours after a critical incident is declared. The CPA selects all three critical incidents from the year and traces each one. In one, containment took 8 hours because the on-call analyst could not be reached and the plan named no backup. The CPA reports two things: an **operating deviation** (the 2-hour target was missed for that incident) and a **design deficiency** (the escalation procedure has no backup contact, so the same failure can recur).

<MultipleChoice id="MCQ-ISC-00594">

Bear Co.'s incident response plan requires the incident commander to notify Bear's cyber insurer within 24 hours after a critical incident is declared. A CPA is testing whether Bear followed its plan for the four critical incidents of Year 2. Which of the following procedures provides the most persuasive evidence that the insurer was notified on time?

- Inquire of the incident commander about when the insurer was told
  > Inquiry is a useful start, but on its own it is the least persuasive evidence. The CPA needs records that show when notice was actually given.
- Inspect the plan to confirm it assigns insurer notice to a named role
  > This shows the plan gives the task a clear owner, a design question. It says nothing about whether notice was actually given within 24 hours for these four incidents.
- [o] Compare each declaration time with the dated notice to the insurer
  > Matching the time each incident was declared with the dated notice to the insurer tests the actual response against the plan's 24-hour timeline, incident by incident.
- Read the policy to confirm that its notice deadline matches the plan's
  > This checks that the plan's timeline reflects the policy, another design question. It does not show that Bear met the timeline for any incident.

Testing whether an entity followed its plan means selecting actual incidents and comparing what happened with what the plan required. For a timeline, the evidence is timestamps: when each incident was detected and declared, and when each required step was taken. Inspecting the plan and the policy addresses design, and inquiry alone is weak. Comparing the declaration times in the incident tickets with the dated correspondence to the insurer, for all four incidents, shows whether each notice met the 24-hour requirement. A late notice would be an operating deviation, and a serious one, since late notice can jeopardize coverage.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00595">

Polar Inc.'s incident response plan requires every SIEM alert that meets its incident criteria to be recorded as a ticket in the incident log and classified by severity. A CPA testing whether Polar followed its plan in Year 2 wants evidence that no qualifying alert went unrecorded. Which of the following procedures best provides that evidence?

- Select tickets from the incident log and trace each to its SIEM alert
  > Starting from the log shows that recorded incidents came from real alerts. An alert that never became a ticket cannot be selected this way.
- Recompute the severity rating of each ticket in the incident log
  > Recomputing ratings tests whether recorded incidents were classified correctly. It cannot find incidents that were never recorded.
- Ask the response team lead whether any qualifying alerts went unlogged
  > Inquiry alone is weak evidence. The CPA needs records showing that each qualifying alert reached the log.
- [o] Select qualifying alerts from the SIEM and trace each to a ticket
  > Starting from the alerts, the population that should have been recorded, and looking for each one in the log is how to find any that were missed.

The direction of a test decides what it can find. To show that every qualifying event was recorded, the CPA starts from the source population, here the SIEM alerts that met the plan's incident criteria, and traces each to the log. Tracing from the log back to the alerts tests the opposite assertion, that each recorded incident is real. For any alert with no ticket, the CPA asks why, and whether the incident still received the response the plan requires.

</MultipleChoice>

### When No Incident Occurred {/* #when-no-incident-occurred */}

<Picture name="soc-trust-boundary" />

Testing a response requires incidents to test. In a SOC 2® Type 2 examination, a period with no security incidents leaves the service auditor nothing to trace through the controls that operate only when an incident occurs, such as a control requiring containment within two hours after a critical incident is declared. The auditor cannot test the operating effectiveness of such a control. That is not a deviation, since the control did not fail; it simply had no occasion to operate. The description of tests and results says so, noting that no incidents occurred during the period and that the control was therefore not tested.

The auditor still has work to do. First, it confirms that no incidents really occurred, because an empty incident log may mean that incidents went unrecognized or unrecorded. It does that by starting from the source rather than the log: it examines the period's SIEM alerts and checks that none that met the plan's incident criteria went unrecorded. Second, it tests the related controls that did operate during the period, such as daily monitoring of alerts, the annual review and approval of the plan, and the tabletop exercise.

**Example:** **Kodiak Corp.** had no security incidents during its Type 2 period. The service auditor examines the SIEM's high-priority alerts for the period and the tickets that closed them, confirming that none met Kodiak's incident criteria. It tests the plan's annual review and the year's tabletop exercise, and it reports that the containment control did not operate during the period because no incident occurred.

<MultipleChoice id="MCQ-ISC-00596">

Bear Co.'s SOC 2® Type 2 examination covers Year 2. One control requires customers to be notified within 72 hours after a critical incident is declared, but the incident log shows none in Year 2 and two in Year 1. Which of the following should the service auditor do about this control?

- Report a deviation, since the control never operated in the period
  > A deviation is an instance in which a control did not operate as designed when it should have. With no critical incident, the control had no occasion to operate.
- Conclude that the control operated effectively, since no notice was missed
  > The absence of failures is not evidence that the control works. Without an instance to test, there is no evidence of operation either way.
- Test the control on the two critical incidents from Year 1
  > Year 1 incidents fall outside the examination period, so they cannot show how the control operated during Year 2.
- [o] Confirm none occurred, and state that the control was not tested
  > The auditor first makes sure the empty log is complete, then reports that no critical incidents occurred, so the control's operation could not be tested.

A control that operates only when an incident occurs cannot be tested in a period with no incidents. That is neither a deviation nor evidence of effective operation, and incidents from outside the period cannot take their place. The service auditor confirms that the log is complete by tracing qualifying SIEM alerts to it, states in the description of tests and results that no critical incidents occurred and the control was not tested, and tests the related controls that did operate, such as monitoring and the tabletop exercise.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Events and incidents | An event is any observable occurrence; an incident actually or imminently compromises confidentiality, integrity, or availability |
| Cyber insurance | Transfers part of an incident's financial impact; first-party and third-party coverage; required controls and exclusions matter |
| Incident response plan | Roles, responsibilities, methods, steps, communication, timelines, documentation, and post-incident review |
| Notification deadlines | GDPR 72 hours; HIPAA within 60 days; SEC Form 8-K four business days after a materiality determination; state laws vary; encrypted data whose key stayed safe is often exempt |
| Response phases | Preparation; detection and analysis; containment, eradication, and recovery; post-incident activity; SP 800-61 Rev. 3 maps them to the CSF 2.0 functions |
| Testing compliance | Trace actual incidents through the plan; check timing, notifications, documentation, and lessons learned |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00065 */} **Kingfisher Industries**' SIEM records 50,000 events a day. An analyst sees 3,000 failed logins to the payroll system within ten minutes, followed by a successful login from an IP address not associated with any employee. Is this an event or an incident, and why?

2. {/* #PRB-ISC-00066 */} **Bear Co.**'s insurer denies its ransomware claim because Bear Co. had not implemented multi-factor authentication, which the policy required. Bear Co.'s IT director argues that the claim should be paid because every premium was paid on time. Is the denial likely valid? Give **two** lessons for organizations.

3. {/* #PRB-ISC-00067 */} **Illini Security** had a data breach six months ago. In a SOC 2® engagement, the CPA must evaluate whether the company responded in accordance with its incident response plan. Describe **three** procedures and the evidence each produces.

:::tip[Answers]

1. An **incident**. Thousands of failed attempts followed by a success from an unknown address point to a brute-force or credential-stuffing attack that has likely succeeded, which threatens the confidentiality and integrity of payroll data. Payroll data is sensitive personal and financial information, and a successful login could expose every record in the system. The analyst should escalate immediately under the severity criteria; this is likely high or critical.

2. The denial is **likely valid**. Required security controls are conditions of coverage, and paying premiums does not waive them. **Lesson 1:** Read the policy's control requirements and make sure every one is in place, and stays in place, for the whole policy period. **Lesson 2:** Build the policy into the incident response plan, including the required controls and the insurer's notification requirements, so the organization does not lose coverage through oversight.

3. Any three of these: **(1) Trace the incident through the plan's steps.** Obtain the incident timeline and compare the actual detection, containment, eradication, and recovery steps with the plan; evidence includes tickets, SIEM logs, and containment and recovery records. **(2) Compare timing and notifications with the plan and the law.** Compare timestamps for detection, escalation, containment, and notification with the plan's targets and legal deadlines; evidence includes timestamps, notification letters, and regulatory filings. **(3) Inspect the post-incident review.** Confirm the root cause was identified and the plan updated; evidence includes the lessons-learned report, the plan's revision history, and updated detection rules. **(4) Interview the response team.** Confirm people followed the escalation path and knew their roles; evidence is interview notes compared with the plan.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00597">

Under the Trust Services Criteria's definitions, which of the following occurrences at Polar Inc. is a security event?

- An employee signs in with her own password at the start of her shift
  > Authorized use by an employee does not arise from unauthorized access or use, so it is not a security event under the TSC's narrower definition.
- [o] Guessed passwords for an administrator account are rejected
  > Password guessing is attempted unauthorized access that could impair the confidentiality or integrity of systems, which is what the TSC's definition requires, even though every attempt failed.
- A worn-out disk in a storage array fails and is rebuilt from parity
  > A hardware failure affects availability, but it does not arise from actual or attempted unauthorized access or use.
- A power outage shuts down a branch office's servers for an hour
  > The outage affects availability, but it is not caused by unauthorized access or use, so it falls outside the TSC's definition of a security event.

The general definition of a security event is broad: any observable occurrence that may be relevant to security. The Trust Services Criteria use a narrower one: an occurrence, arising from actual or attempted unauthorized access or use, that impairs or could impair the availability, integrity, or confidentiality of information or systems. The rejected password guesses are attempted unauthorized access, so they are a security event; whether they also become an incident depends on whether they require action to protect information assets, which Polar evaluates under CC7.3. The employee's sign-in is authorized, and the disk failure and power outage, however disruptive, do not arise from unauthorized access or use.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00598">

Grizzly Inc. bought its first cyber insurance policy, with first-party and third-party coverage, on March 1, Year 2. In May, Year 2, it discovers that an intruder has been in its network since January, Year 2. Which of the following losses is most likely excluded from the policy's coverage?

- [o] Costs of investigating the intrusion that began in January
  > Policies commonly exclude incidents that began before the policy started. The intrusion began in January, before the March 1 start date, even though it was found later.
- Forensic costs after ransomware struck Grizzly in June, Year 2
  > Forensic investigation is a standard first-party cost, and this incident began after the policy took effect.
- Settlements of customer lawsuits over a breach in July, Year 2
  > Defending and settling lawsuits by customers is the core of third-party coverage, and this breach occurred during the policy period.
- Income lost during an outage from an attack in August, Year 2
  > Business interruption losses are first-party coverage, and the attack occurred during the policy period.

Cyber insurance transfers part of an incident's financial impact, but only within the policy's terms. First-party coverage pays the insured's own costs, such as forensic investigation and business interruption, and third-party coverage pays claims by others, such as customer lawsuits. Common exclusions include acts of war, failure to maintain required security controls, intentional acts by the insured, infrastructure failures, and incidents that began before the policy started. The January intrusion predates the policy, so its costs are the most likely to be excluded, even though Grizzly found it after March 1.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00599">

Polar Inc.'s cyber policy requires prompt notice and use of the insurer's approved forensic firms. During a ransomware attack, Polar's IT director, unaware of these terms, hired another firm and told the insurer two weeks later. Which of the following changes to the incident response plan would best prevent a repeat?

- [o] Pre-arrange approved firms and notify the insurer on escalation
  > Outside specialists are often arranged in advance, and the plan should build in the policy's terms: the insurer's approved firms, and notice to the insurer when a serious incident is escalated.
- Have communications notify the insurer once the incident is closed
  > Policies require prompt notice, and late notice can jeopardize coverage. Notice belongs at escalation, not after the incident ends.
- Let the IT director pick whichever forensic firm can start fastest
  > That is what went wrong. A firm outside the insurer's list may not be paid for, however quickly it starts.
- Ask senior management to reapprove the plan after each renewal
  > Approval gives the plan authority, but it does not put the policy's vendor and notice terms into the plan.

Insurance and incident response are tied together. Many policies require the insured to use the insurer's approved forensic firms, lawyers, and notification vendors and to notify the insurer quickly, and late notice can jeopardize coverage. A plan that assigns roles in advance should list those approved firms among its outside specialists, and its communication protocol should notify the insurer, along with executives and legal counsel, as soon as a critical or high incident is escalated. Polar's plan left both to chance.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00600">

During a ransomware attack at Kingfisher Industries, one person decides whether to raise the incident's severity and whether to bring in more staff and an outside forensic firm, while another directs the analysts' hands-on work of isolating the affected servers. Kingfisher's plan follows a typical assignment of roles. Which roles do these two people hold, respectively?

- Executive management; incident commander
  > Executives receive briefings and make major business decisions, such as shutting down a business system. Escalation and resources belong to the incident commander, and the hands-on work to the team lead.
- Response team lead; incident commander
  > This reverses the two roles. The incident commander holds overall authority, and the response team lead directs the technical work.
- [o] Incident commander; response team lead
  > The incident commander has overall authority and decides on escalation and resources, while the response team lead directs the hands-on technical response.
- Incident commander; security and IT analysts
  > The analysts do the hands-on work of investigating and containing, but someone directs them, and that is the response team lead.

A typical plan separates authority from technical direction. The incident commander has overall authority during the incident and decides on escalation and resources, such as calling in a forensic firm. The response team lead directs the hands-on technical response, and the security and IT analysts carry it out. Executive management is briefed and makes major business decisions, and legal counsel, communications, and human resources join as the incident requires.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00601">

Kingfisher Industries' SIEM shows a file server sending far more data than normal to an outside address. An analyst finds no confirmed compromise, and the cause may be a misconfigured backup job. Under a typical severity scheme, what severity should the event receive, and how should it be handled, respectively?

- Low; logged and monitored as part of routine operations
  > Low is for minor events that routine operations handle, such as malware already quarantined. Unexplained transfers of data out of the network need investigation.
- [o] Medium; investigated within hours, with routine reporting
  > Suspicious activity with no confirmed compromise is medium severity. The response team investigates it within hours and reports it routinely, without activating the full team.
- High; executives, legal counsel, and the cyber insurer notified
  > High is for a likely compromise or active threat, such as an attacker controlling a privileged account. Nothing yet shows that the transfers are an attack.
- Critical; full response team activated immediately
  > Critical is for a confirmed compromise with major business impact, such as ransomware encrypting production databases. No compromise has been confirmed.

Incidents are rated by severity, and the rating sets the speed of the response and who is told. Activity that needs investigation but shows no confirmed compromise is medium: the response team investigates it within hours and handles it with routine reporting. If the investigation finds that an attacker is moving the data, the team raises the rating, and a high or critical rating brings in the incident commander, executives, legal counsel, and the cyber insurer.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00602">

Bear Co., a controller subject to the GDPR, assesses three personal data breaches in the same month:

| Breach | Bear's risk assessment |
|---|---|
| A USB drive is lost; its data was encrypted with AES-256, and the key is held only in Bear's key management system | Unlikely to result in a risk to the customers |
| A spreadsheet of 600 customers' names and work email addresses is emailed to the wrong business partner | Likely to result in a risk, but not a high risk |
| An attacker copies a database of 9,000 customers' passport numbers | Likely to result in a high risk |

For how many of these breaches must Bear notify the supervisory authority and the affected customers, respectively?

- 1; 1
  > This notifies the authority only of the high-risk breach. The authority must be told of every breach except one unlikely to result in a risk, which includes the misdirected spreadsheet.
- [o] 2; 1
  > The authority must be told of the spreadsheet and passport breaches, and only the passport breach, the one likely to result in a high risk, requires telling the customers.
- 2; 2
  > This tells the customers whenever the authority is told. Customers must be told only when the risk to them is high, which applies only to the passport breach.
- 3; 1
  > This notifies the authority of every breach. A breach unlikely to result in a risk, such as the encrypted USB drive, need only be documented.

The GDPR sets three tiers. A breach unlikely to result in a risk to individuals is documented but not reported. A breach likely to result in a risk is reported to the supervisory authority within 72 hours of becoming aware of it. A breach likely to result in a high risk is also communicated to the affected people without undue delay, unless an exception applies, such as data that was unintelligible to anyone not authorized to see it. Bear reports the spreadsheet and passport breaches to the authority, tells only the passport customers, and documents all three.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00603">

After removing ransomware and closing the flaw the attackers used, Illini Entertainment restores its accounting data from clean backups, checks that the systems work, and returns them to service. Under NIST SP 800-61 Revision 3, to which of the following CSF 2.0 functions do these restoration activities belong?

- Protect
  > Protect is part of the preparation layer: it covers safeguards, such as making the backups in the first place. Restoring operations after an incident belongs to a later function.
- Detect
  > Detect finds and analyzes possible incidents. Checking that restored systems work is part of returning them to service, not of detecting an incident.
- Respond
  > Respond covers handling a detected incident, including containment and eradication, which Illini has finished. Restoring operations comes next.
- [o] Recover
  > Revision 3 maps Revision 2's containment, eradication, and recovery phase to Respond and Recover, and restoring assets and operations falls under Recover.

Revision 3 of SP 800-61 organizes incident response around the six CSF 2.0 functions. Govern, Identify, and Protect form the preparation layer; Detect, Respond, and Recover are the incident response itself. Revision 2's containment, eradication, and recovery phase maps to Respond and Recover: removing the ransomware and closing the flaw were Respond activities, and restoring data from clean backups, verifying the systems, and returning them to service are Recover activities.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00604">

Polar Clinic's incident response plan adopts HIPAA's notification rules. After discovering a breach of 800 patients' unsecured records, at most 400 in any one state, on April 10, Year 2, Polar mailed the patient notices on May 20 and told HHS only in its small-breach log on February 15, Year 3. What should a CPA testing compliance with the plan conclude?

- No exception, since the patients were notified within 60 days
  > The patient notices were on time, but HIPAA also sets rules for notifying HHS, and Polar's plan adopts them.
- No exception, since HHS received the log within 60 days of year-end
  > The year-end log is for breaches affecting fewer than 500 people. With 800 affected, HHS had to be told at the same time as the patients.
- [o] An operating deviation, since HHS had to be told with the patients
  > A breach affecting 500 or more people is reported to HHS at the same time as the individual notices. Polar's plan required that, and Polar did not do it.
- An operating deviation, since the media in each state had to be told
  > Media notice is required only when more than 500 residents of one state are affected. No state here had more than 400.

HIPAA's notification duties depend on the breach's size. Affected individuals are notified without unreasonable delay and within 60 days of discovery, and Polar's May 20 notices met that. When 500 or more people are affected, HHS is notified at the same time as the individuals; only smaller breaches go in the log reported within 60 days after the end of the calendar year. Media notice is needed only when more than 500 residents of one state are affected. Polar's plan adopts these rules, but Polar treated an 800-patient breach as a small one, so the CPA reports an operating deviation.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00605">

Grizzly Inc.'s incident response plan requires a lessons-learned review within 30 days after each high-severity incident closes, then any needed changes to the plan and the SIEM's detection rules. For an incident that closed on March 10, which of the following would best show a CPA that the lessons were acted on?

- The incident ticket showing containment within the plan's target time
  > The ticket shows how the response went during the incident. Post-incident activity begins after the incident closes.
- An interview in which the response team lead describes the review
  > Inquiry is a useful start, but on its own it is weak evidence. The CPA needs records that show the changes were made.
- The lessons-learned report, dated March 28, listing needed changes
  > The report shows that the review was held within 30 days and what it recommended, but not that the plan or the rules were changed.
- [o] Plan revision history and SIEM rule changes dated after the review
  > Dated changes to the plan and the detection rules that match the report's recommendations show that the lessons were acted on, not only identified.

Post-incident activity has two parts: identifying lessons and acting on them. To test the plan's requirement, the CPA inspects the lessons-learned report to confirm that the review took place on time, then traces its recommendations to the plan's revision history and the SIEM's change records, looking for dated changes that carry them out. An interview can explain the review but cannot substitute for those records, and the incident ticket speaks to the response, not to what happened afterward. A recommendation with no matching change would be an operating deviation, and the weakness it addressed could be exploited again.

</MultipleChoice>
