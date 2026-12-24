---
chapter: isc-mitigation
---

## segmentation-techniques
title: Choosing a segmentation technique
section: segmentation-and-isolation

Segmentation technique?

(a) Public web servers

(b) Fully isolated system

(c) Guest Wi-Fi

???

(a) **DMZ:** a perimeter network between the internet and the internal network.

(b) **Air gap:** complete physical isolation.

(c) **VLAN:** logical separation of traffic on the same physical network.

All three limit lateral movement, an attacker's spread from one zone to another.

## vpn-types-split-tunneling
title: VPN types and split tunneling
section: virtual-private-networks-vpns

Remote access vs. site-to-site VPN

???

**Remote access:** connects one user, such as an employee at home, to the network. **Site-to-site:** connects two whole networks, such as headquarters and a branch.

**Split tunneling** lets a connected device reach the internet directly, **bypassing corporate defenses**.

## weak-wireless-measures
title: Weak wireless protections
section: wireless-network-security

Two easily defeated wireless security measures

???

**Hidden network names (SSIDs)** and **MAC address filtering.** They add only obscurity, and device addresses can be spoofed.

The strong measures are WPA3 encryption, 802.1X authentication of each user or device, and a separate guest network.

## endpoint-security-tools
title: Two endpoint security tools
section: endpoint-security

EDR vs. MDM

???

**Endpoint detection and response (EDR):** watches a device continuously for **suspicious behavior** and can respond automatically.

**Mobile device management (MDM):** enforces **security settings** on mobile devices, such as encryption and a passcode, and allows **remote wipe**.

## system-hardening
title: System hardening
section: system-hardening

System hardening, and three typical steps

???

It **shrinks a system's attack surface** by removing everything the system does not need. Typical steps:

- Disable unused services and ports.
- Remove default accounts and change default passwords.
- Uninstall unneeded software.

Hardening is a **preventive** control.

## ids-vs-ips
title: IDS vs. IPS
section: intrusion-detection-and-prevention

IDS vs. IPS during an attack

???

**IDS:** detects and **alerts**. It passively watches a copy of the traffic, so it is a detective control.

**IPS:** detects and **blocks**. It sits inline in the traffic path, so it is a preventive control. Its main risk is blocking legitimate traffic.

## signature-vs-anomaly
title: Signature vs. anomaly detection
section: intrusion-detection-and-prevention

Catches some zero-days: signature or anomaly detection?

???

**Anomaly-based.** It learns normal behavior and flags departures from it, at the cost of **more false positives**.

Signature-based detection compares traffic with known attack patterns, so it works well only against known threats.

## packet-filter-vs-stateful
title: Packet-filtering vs. stateful firewalls
section: firewall-types

Stateful vs. packet-filtering firewall

???

A **stateful** firewall tracks the state of each connection, so it can admit replies to connections started from inside while refusing unsolicited traffic. A packet filter checks each packet's header by itself.

**Neither reads the content** of the traffic.

## proxy-vs-next-generation
title: Two more firewall types
section: firewall-types

Proxy vs. next-generation firewall (NGFW)

???

**Application-level (proxy):** relays traffic for specific applications and **reads its content**, so it can block malicious content, but it is slower.

**NGFW:** **stateful inspection plus** awareness of applications and users, usually with **intrusion prevention built in**.

## web-application-firewall
title: Firewall for a web form attack
section: firewall-types

Database commands typed in a web form: which firewall stops them?

???

**A web application firewall (WAF).** It reads the content of web requests, so it can block SQL injection and cross-site scripting.

The network firewall must leave the web server's port open to customers, and the attack looks like ordinary web traffic.

## vulnerability-management-definition
title: Vulnerability management
section: vulnerability-management

Vulnerability management: definition and purpose

???

The **ongoing process of finding, ranking, and fixing** security weaknesses in systems and software.

Its purpose is to **shrink the window** in which an attacker can exploit a known weakness.

## vulnerability-management-cycle
title: Vulnerability management cycle
section: vulnerability-management

Vulnerability management cycle: five steps

???

1. **Discover** the assets.
2. **Scan** them for known vulnerabilities.
3. **Assess and prioritize** by severity and the importance of the system.
4. **Remediate** by patching, reconfiguring, or adding a compensating control.
5. **Verify** the fix, then start again.

You cannot scan what you do not know about, so discovery comes first.

## scan-vs-penetration-test
title: Vulnerability scan vs. penetration test
section: vulnerability-management

Vulnerability scan vs. penetration test

???

**Scan:** automated and non-intrusive. It lists potential weaknesses and runs often, such as weekly or monthly.

**Penetration test:** skilled testers try to **exploit** weaknesses as a real attacker would. It is intrusive and periodic, such as annual.

## cve-vs-cvss
title: CVE vs. CVSS
section: vulnerability-management

CVE vs. CVSS, and the severity of a 7.4 score

???

**CVE** is a standard **identifier** for a publicly known vulnerability. **CVSS** rates its **severity** from 0.0 to 10.0.

A 7.4 is **High**: Low is 0.1-3.9, Medium 4.0-6.9, High 7.0-8.9, and Critical 9.0-10.0.

## credentialed-scan
title: Two types of vulnerability scan
section: credentialed-and-uncredentialed-scans

Credentialed vs. uncredentialed vulnerability scan

???

A **credentialed** scan signs in, so it reads installed software, patch levels, and settings. It finds far more and gives fewer false positives.

An **uncredentialed** scan probes from outside, seeing open ports and the services on them.

The scanner's account is privileged and needs that level of protection.

## unpatched-critical-flaw
title: Breach through a known flaw
section: vulnerability-management

Flaw (CVSS 9.2) exploited after 45 days unpatched. IT director: "The IDS should have prevented it."

Two problems?

???

1. **Vulnerability and patch management failed:** a critical flaw went unpatched for 45 days.
2. **The IT director misunderstands the IDS:** it alerts but does not block. Blocking takes an intrusion **prevention** system.

## defense-in-depth
title: Defense in depth
section: layered-security-and-defense-in-depth

Second, identical firewall: why little defense in depth?

???

Defense in depth needs layers of **different** controls, so that if one fails, others still protect the asset. Two identical firewalls fail in the same way.

A firewall plus encryption plus monitoring adds much more.

## control-type-classification
title: Physical, technical, or administrative
section: layered-security-and-defense-in-depth

Physical, technical, or administrative: background check, badge reader, anti-malware?

???

- **Background check:** administrative
- **Badge reader:** physical
- **Anti-malware software:** technical (also called logical)

Administrative controls are policies, procedures, and controls over people, so segregation of duties is administrative too.

## least-privilege-vs-need-to-know
title: Two principles that limit access
section: least-privilege-zero-trust-allowlisting-and-need-to-know

Which principle?

- Clerk enters, cannot approve
- Accountant sees only own clients' files

???

**Least privilege** limits the clerk: it restricts the **level** of access (read, change, approve).

**Need to know** limits the accountant: it restricts **which information** a person can see.

## allowlist-vs-denylist
title: Allowlist vs. denylist
section: least-privilege-zero-trust-allowlisting-and-need-to-know

Stops never-seen malware: allowlist or denylist?

???

**An allowlist.** Only approved items may run, so anything new is blocked by default.

A denylist blocks known-bad items and lets everything else through, including malware it has never seen.

## zero-trust-ideas
title: Zero trust
section: zero-trust

Zero trust: three core ideas

???

1. **Verify explicitly:** authenticate and authorize every request.
2. **Use least privilege:** grant the minimum access for the minimum time.
3. **Assume breach:** design as if an attacker is already inside.

## zero-trust-vs-castle-and-moat
title: Zero trust vs. castle and moat
section: zero-trust

Zero trust vs. "castle and moat"

???

**Castle and moat** trusts everyone inside the network perimeter.

**Zero trust** trusts no location. An employee at headquarters is verified as carefully as one working from home, with checks on identity and device and only the minimum access granted.

## acceptable-use-policy
title: Acceptable use policy
section: technology-acceptable-use-policies

Technology acceptable use policy (AUP): purpose

???

It sets the rules for how employees and other users **may use the organization's technology**.

It sets clear expectations, reduces security and legal risk, supports compliance, and gives a **basis for discipline** when rules are broken.

## acceptable-use-policy-contents
title: Acceptable use policy contents
section: technology-acceptable-use-policies

Acceptable use policy: six typical sections

???

1. **Scope:** the people and systems covered
2. **Permitted use**
3. **Prohibited activities**
4. **Security responsibilities**, such as password rules and reporting incidents
5. **Monitoring:** notice that use may be monitored
6. **Consequences** of violations

## byod-policy-responses
title: BYOD risks and policy responses
section: byod-and-mobile-devices

BYOD policy response?

(a) Lost phone

(b) Outdated phone

(c) Unapproved apps

???

(a) Require **encryption, a passcode, and remote wipe**.

(b) Require a **minimum operating system version** and current updates before granting access.

(c) Allow corporate data **only through approved apps**.

## byod-containerization
title: Containerization on personal phones
section: byod-and-mobile-devices

BYOD containerization

???

It keeps work data in a **separate, managed space** on the personal device.

That makes a **selective wipe** possible: the organization erases the work container and leaves the owner's photos, messages, and apps alone, which answers the main privacy objection to enrolling the phone.

## coso-cyber-erm-components
title: COSO ERM applied to cyber risk
section: coso-frameworks-for-cyber-risk

COSO ERM: five components

???

1. **Governance and culture** (board oversight)
2. **Strategy and objective-setting** (risk appetite)
3. **Performance** (identify, assess, prioritize, respond)
4. **Review and revision**
5. **Information, communication, and reporting**

## coso-cyber-guide
title: COSO guide for cyber risk
section: coso-frameworks-for-cyber-risk

COSO's *Managing Cyber Risk in a Digital Age*: framework applied, main idea

???

It applies COSO's 2017 **enterprise risk management (ERM)** framework to cyber risk.

**Cyber risk is a business risk**, managed with the same discipline as any other and overseen by the board, not just an IT problem.

## erm-or-internal-control
title: Components of two COSO frameworks
section: coso-frameworks-for-cyber-risk

COSO ERM or internal control?

1. Strategy and objective-setting
2. Control activities
3. Governance and culture
4. Control environment

???

1. **ERM**
2. **Internal control**
3. **ERM**
4. **Internal control**

## coso-risk-responses
title: COSO risk responses
section: choosing-a-risk-response

COSO ERM: five risk responses

???

**Accept, avoid, pursue, reduce, and share.** Buying insurance is **share**.

Sharing moves part of the financial consequences, not the responsibility. "Pursue" means taking on more risk for better performance. Many IT policies omit it and call reduce and share "mitigate" and "transfer."

## control-timing-classification
title: Preventive, detective, or corrective
section: preventive-detective-and-corrective-controls

Prevent, detect, correct?

(a) Logs

(b) Patches

(c) Encryption

(d) Quarantine

(e) Training

???

(a) **Detective**

(b) **Corrective**

(c) **Preventive**

(d) **Corrective**

(e) **Preventive**

Patches are the trap: they are corrective because they fix a known flaw, though one applied before an attack also prevents it.

## detection-prevention-timing
title: More controls by timing
section: preventive-detective-and-corrective-controls

Prevent, detect, correct?

(a) IDS

(b) IPS

(c) Restoring backups

(d) System hardening

???

(a) **Detective**

(b) **Preventive**

(c) **Corrective**

(d) **Preventive**

## anti-malware-control-type
title: Control with three roles
section: preventive-detective-and-corrective-controls

Anti-malware software: preventive, detective, or corrective?

???

**All three.** It **prevents** known malware from running, **detects** malware already present, and **quarantines** infected files, which is corrective.

If a question asks for one classification, choose the control's main purpose in the scenario.

## siem-correlation
title: What a SIEM system adds
section: log-analysis-and-siem

SIEM: what it does that separate logs cannot

???

It gathers logs from many sources and **correlates** them, linking events that look routine on their own into one pattern that raises an alert.

It is a **detective** control, and works as one only if someone, or something, acts on the alerts. A log no one reads detects nothing.

## trustworthy-logs
title: Logs as evidence
section: log-analysis-and-siem

Three things that make logs trustworthy

???

1. **Synchronized time**, so events from different systems can be put in order
2. **Protection from change**, by sending entries as they are written to a central store that the people recorded cannot alter
3. **Retention** long enough to investigate an incident found months later

## access-control-chain
title: Four links of access control
section: unique-user-ids-and-accountability

Identification vs. authentication vs. authorization vs. accountability

???

- **Identification:** who are you? A username claims an identity.
- **Authentication:** prove it.
- **Authorization:** what may you do?
- **Accountability:** which person took each logged action?

## authentication-factors
title: Authentication factors
section: identification-and-authentication

Three authentication factors, with examples

???

- **Something you know:** password, PIN, or security question
- **Something you have:** smart card, hardware token, authenticator app, or digital certificate
- **Something you are:** fingerprint, face, iris, or voice (**biometrics**)

## mfa-different-categories
title: What counts as multi-factor
section: identification-and-authentication

Which is MFA?

(a) Password and PIN

(b) Smart card and PIN

(c) Fingerprint and iris scan

???

**Only (b).** The factors must come from **different categories**: something you know, something you have, or something you are.

A password and a PIN are both something you know. A fingerprint and an iris scan are both something you are.

## single-sign-on
title: Single sign-on trade-off
section: identification-and-authentication

Single sign-on (SSO): benefit and risk

???

One authentication opens many applications, so users have **fewer passwords** to manage. The risk is that **one stolen login exposes everything**, so SSO should be paired with multi-factor authentication.

## biometric-error-rates
title: Biometric error rates
section: identification-and-authentication

Reader admits 10 of 1,000 unauthorized tries, refuses 20 of 500 authorized.

False acceptance and rejection rates? Meaning of the crossover error rate?

???

**False acceptance rate:** 10 ÷ 1,000 = **1%**.

**False rejection rate:** 20 ÷ 500 = **4%**.

The **crossover error rate** is the point where the two rates are equal. The lower it is, the more accurate the system.

## shared-accounts
title: Shared accounts
section: unique-user-ids-and-accountability

Shared user ID: which access control link does it break?

???

**Accountability:** the log cannot tie an action to the person who took it. The fix is one ID per person.

Where a system requires a shared account, keep its password in a vault, have each person check it out under his or her own ID, and change it after each use.

## phishing-resistant-mfa
title: Phishing-resistant MFA
section: phishing-resistant-mfa

Two MFA factors that resist a fake sign-in page

???

**FIDO2 security keys and PKI smart cards.** They use public key cryptography that answers only the genuine site or server, so there is nothing for a tricked user to hand over.

A user can type a code into a fake page, and repeated push requests can wear a user down (**MFA fatigue**).

## dac-rbac-mac
title: DAC, RBAC, and MAC
section: authorization-models

DAC vs. RBAC (role-based) vs. MAC

???

- **DAC:** the resource's **owner**. Most flexible, least controlled.
- **RBAC:** the user's **job role**. The most common in business systems, and useful for enforcing segregation of duties.
- **MAC:** the **system**, comparing labels on users (clearances) and data (classifications). Used in the military and government.

## dac-or-mac-scenario
title: Access model by scenario
section: authorization-models

DAC or MAC?

(a) File owner grants access

(b) Clearance must match the data's label

???

(a) **Discretionary (DAC).** The resource's owner decides.

(b) **Mandatory (MAC).** The system enforces a central policy, and no owner can override it.

## access-control-list
title: Access control list
section: authorization-models

Access control list (ACL)

???

A list **attached to a resource** stating **who may access it and how**, such as a file share that gives the finance group read access and denies everyone else.

Account restrictions (login hours, lockout) and physical barriers (badge readers) also put an access model into effect.

## role-based-vs-rule-based
title: Role-based vs. rule-based access
section: rule-based-and-attribute-based-access-control

No payroll sign-ins on weekends: role-based or rule-based?

???

**Rule-based.** An administrator's rule applies to every request, whoever makes it, as a firewall's rule list does.

Role-based control depends on the user's job. Both are sometimes abbreviated RBAC, so read the scenario, not the acronym.

## attribute-based-access
title: Access model for invoice approvals
section: rule-based-and-attribute-based-access-control

Access model that weighs department, amount, and device

???

**Attribute-based access control (ABAC).** One policy weighs attributes of the user, the resource, the action, and the environment.

Role-based control would need a separate role for every combination of department and limit. ABAC's price is complexity: its policies are harder to write, test, and review.

## segregation-through-roles
title: Segregation of duties through roles
section: authorization-models

Role-based access: two steps to segregate duties

???

1. Design roles so that **no single role holds conflicting permissions**, such as creating a vendor and approving payments to vendors.
2. Check that **no user is assigned two conflicting roles**.

## access-life-cycle
title: User access over time
section: authorization-models

User access from hire to departure: controls

???

1. **Provision** only on an approved request.
2. **Review** periodically, by managers or system owners.
3. **Change** when a person moves jobs.
4. **Remove** promptly when a person leaves.

## privileged-accounts
title: Privileged accounts
section: authorization-models

Privileged (administrator) accounts: extra controls

???

- **Separate accounts** used only for administrative work
- **Multi-factor authentication**
- **Logging** of what the administrators do
- Access **only for the time it is needed**
