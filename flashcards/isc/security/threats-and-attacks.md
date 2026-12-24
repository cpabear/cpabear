---
chapter: isc-threats-and-attacks
---

## internal-vs-external-threat
title: Internal vs. external threats
section: types-of-threat-agents

Ex-temp misuses a still-active login: internal or external threat?

???

**Internal** (an insider threat). The access came from an authorized relationship with the organization, even though that relationship has ended. The root cause is a failure to revoke access.

A careless employee who means no harm is an internal threat too.

## advanced-persistent-threat
title: Advanced persistent threat
section: types-of-threat-agents

Advanced persistent threat (APT)

???

A **highly skilled group, often state-sponsored**, that gains access and **stays hidden for long periods**. It seeks long-term intelligence and intellectual property.

At the other end are script kiddies: inexperienced attackers using ready-made tools.

## hacker-hats
title: White-hat, gray-hat, and black-hat hackers
section: types-of-threat-agents

Hacker with no permission, no ill intent: which hat?

???

**Gray-hat.** The hacker has no malicious intent but also no permission.

**Permission** separates a white hat, such as a penetration tester, from the rest. A black hat breaks in for gain or harm.

## stolen-credentials-threat-agent
title: Attack through a stolen password
section: stolen-credentials-and-recruited-insiders

Attacker uses a controller's phished password: internal or external?

???

**External.** The label follows the **person** behind the activity, not the account it runs under, and this person never had an authorized relationship with the organization.

If carelessness let the password go, the controller is also an unintentional internal threat. Multi-factor authentication answers stolen passwords.

## recruited-insider
title: Recruited insider
section: stolen-credentials-and-recruited-insiders

Competitor pays an employee for secrets: how many threat agents?

???

**Two.** The **employee is internal**, acting through access the organization gave, and the **competitor is external**.

Least privilege, segregation of duties, and background checks answer people who hold access legitimately.

## threat-agent-motives
title: Threat agents and their motives
section: types-of-threat-agents

Hacktivists vs. organized crime vs. nation-state actors: motive

???

- **Hacktivists:** a political or social cause.
- **Organized crime:** money, through fraud, extortion, and data theft.
- **Nation-state actors:** espionage, sabotage, or political advantage for a government. They are the most sophisticated.

## physical-attack-matching
title: Physical attacks and their defenses
section: physical-attacks

Physical attack?

(a) Following staff in

(b) Reading over shoulders

(c) Searching trash

???

(a) **Tailgating (piggybacking):** a mantrap, which admits one person at a time, or a guard.

(b) **Shoulder surfing:** privacy screens and clean-desk rules.

(c) **Dumpster diving:** cross-cut shredding, and wiping or destroying old drives.

## ddos-target
title: DDoS attack
section: distributed-denial-of-service-ddos

DDoS: confidentiality, integrity, or availability?

???

**Availability.** It floods a system with traffic so that legitimate users cannot reach it, rather than stealing data.

The traffic usually comes from a **botnet**, a network of compromised computers and devices the attacker controls.

## virus-worm-trojan
title: Virus, worm, and Trojan horse
section: malware

Virus vs. worm vs. Trojan horse

???

- **Virus:** attaches to a legitimate file or program and needs a **user action**, such as opening the file.
- **Worm:** replicates **by itself** across networks through vulnerabilities.
- **Trojan horse:** is **disguised** as useful software that the user installs.

## ransomware-spyware-rootkit
title: Three more kinds of malware
section: malware

Ransomware vs. spyware vs. rootkit

???

- **Ransomware:** encrypts the victim's data and demands payment for the key. Many groups also threaten to publish stolen data.
- **Spyware:** secretly monitors activity and collects information. A **keylogger** records keystrokes.
- **Rootkit:** hides deep in the operating system for persistent, hidden access.

## logic-bomb
title: Code triggered by an event
section: logic-bombs-and-fileless-malware

Code that deletes files if its author leaves: name?

???

**A logic bomb.** Antivirus software has no signature for it, so the answer is **controls over program changes**: independent review and approval of every change, and developers who cannot move their own changes into production.

Prompt removal of access when someone leaves matters too.

## fileless-malware
title: Fileless malware
section: logic-bombs-and-fileless-malware

Why does antivirus miss fileless malware?

???

It **writes no program file to disk**. It runs in memory through tools already in the operating system, such as PowerShell, so a file scan finds nothing to flag.

**Endpoint detection and response (EDR)** can catch it, because it watches behavior rather than files.

## targeted-email-attacks
title: Targeted email attacks
section: social-engineering

Spear phishing vs. whaling vs. business email compromise

???

- **Spear phishing:** aimed at a particular person or organization, using personal details.
- **Whaling:** spear phishing aimed at **senior executives**.
- **Business email compromise:** **impersonates** an executive or vendor so that staff send money or change payment details.

## phishing-vs-pretexting
title: Phishing vs. pretexting
section: social-engineering

Phishing vs. pretexting

???

**Phishing:** mass messages that impersonate a trusted party to steal credentials or deliver malware.

**Pretexting:** an invented, believable scenario that wins trust and draws out information, in any medium.

Both are **social engineering**, which manipulates people rather than technology.

## executive-in-email-attacks
title: The executive in an email attack
section: social-engineering

Executive's part: whaling vs. business email compromise

???

In **whaling**, the executive is the **target**.

In **business email compromise**, the executive may be the **disguise**: the attacker poses as the executive to get staff to send money.

## social-engineering-matching
title: Other social engineering attacks
section: social-engineering

Attack name?

(a) Fake link by text

(b) Fake help desk call

(c) Infected USB left outside

???

(a) **Smishing**, phishing by text message

(b) **Vishing**, phishing by voice

(c) **Baiting**

An invented story used to win trust, such as the fake help desk's, is **pretexting**, which can use any medium. Security awareness training is the key control.

## pharming
title: Right address, fake site
section: pharming-and-watering-hole-attacks

Right address typed, fake site reached: attack?

???

**Pharming.** The attacker corrupts the lookup that turns a web address into a server's numeric address, such as DNS records or the computer's hosts file. The user did nothing wrong.

The defenses protect the lookup: DNSSEC, control over who can change DNS records, and heeding certificate warnings.

## watering-hole
title: Attack through a trusted website
section: pharming-and-watering-hole-attacks

Infecting a site the targets often visit: attack?

???

**A watering hole attack.** The site is real but compromised, and visitors are infected simply by visiting it.

Defenses: prompt browser security updates, web filtering, and endpoint protection.

In pharming, by contrast, the site the user reaches is a fake.

## sim-swapping
title: Phone that loses service
section: web-application-and-mobile-device-attacks

Phone loses service, then accounts are taken: attack?

???

**SIM swapping.** The attacker persuades the carrier to move the number to a new SIM card, then receives the text-message codes.

Codes from an **authenticator app** or a **hardware security key** resist it, because they are not tied to the phone number.

## password-attack-types
title: Telling password attacks apart
section: password-attacks

Password attack?

(a) All combinations

(b) One password, many IDs

(c) Stolen logins reused

???

(a) **Brute force**

(b) **Password spraying**

(c) **Credential stuffing**, which bets that people reuse passwords

A **dictionary attack** narrows brute force to common words and passwords and their usual variations.

## spraying-vs-lockout
title: Password spraying and lockout
section: password-attacks

Lockout after 5 failures. Attacker tries 4 passwords on each of 1,500 accounts, one an hour.

Guesses? Lockouts?

???

**6,000 guesses (4 × 1,500) and no lockouts**, because no account sees 5 failures.

The defenses must work across accounts: multi-factor authentication, screening new passwords against common and breached lists, and monitoring for failed sign-ins spread over many accounts.

## sql-injection-vs-xss
title: SQL injection vs. cross-site scripting
section: cyber-attack-techniques

SQL injection vs. XSS

???

**SQL injection:** runs in the application's **database query**, where it can read, change, or delete data or bypass a login.

**XSS:** runs in **other users' browsers**, where it can steal sessions or credentials.

**Input validation** and secure coding prevent both, because both exploit software that trusts its input.

## csrf-vs-session-hijacking
title: Two attacks on a logged-in user
section: web-application-and-mobile-device-attacks

Cross-site request forgery vs. session hijacking

???

**Cross-site request forgery:** tricks a logged-in user's **own browser** into an action the user did not intend.

**Session hijacking:** steals or predicts a session token, so the **attacker** can act as the logged-in user.

## sql-injection-login
title: Always-true login entry
section: cyber-attack-techniques

`' OR 1=1 --` typed in a username field: attack and prevention

???

**SQL injection.** The entry makes the login query's condition always true, so the attacker gets in without a password.

**Input validation** and **parameterized queries** prevent it: the input is treated as data, never as part of the command.

## overflow-vs-return-oriented
title: Buffer overflow vs. return-oriented programming
section: cyber-attack-techniques

Buffer overflow vs. return-oriented programming

???

A **buffer overflow** sends more data than a memory buffer can hold, overwriting adjacent memory, sometimes with the **attacker's own code**.

**Return-oriented programming** chains together short pieces of code **already in memory**, so it gets around defenses that block injected code.

## mobile-code
title: Mobile code
section: cyber-attack-techniques

Mobile code

???

Code **downloaded from a remote source and run on the user's device**, such as a script in a web page or an email. Malicious mobile code can act on the device without the user's authorization.

The name refers to code that moves, not to mobile phones.

## replay-vs-covert-channel
title: Telling two attack techniques apart
section: cyber-attack-techniques

Replay attack vs. covert channel

???

**A replay attack** captures valid authentication data or messages and resends them later. **Timestamps and one-time tokens** defeat it.

**A covert channel** moves information through a path such as timing patterns, in violation of security policy, so data leaves undetected.

## race-condition-loss
title: Simultaneous gift card orders
section: race-conditions-in-practice

Gift card holds \$80. Four \$80 orders sent at once are all approved.

Flaw, and store's loss?

???

**A race condition**, with a loss of **\$240**: \$320 of goods for an \$80 card.

It exploits the gap between checking a condition and acting on it. Input validation finds nothing wrong. The fix is to make the check and the update **one indivisible step**, such as by locking the record.

## attack-stages-order
title: Stages of a cyber-attack
section: stages-of-a-cyber-attack

Cyber-attack: six stages in order

???

1. Reconnaissance
2. Gaining access
3. Escalation of privileges
4. Maintaining access
5. Network exploitation
6. Covering tracks

The earlier the defender breaks the chain, the less damage the attack does.

## attack-stage-matching
title: Placing actions in attack stages
section: stages-of-a-cyber-attack

Attack stage?

(a) Backdoor

(b) Clerk to admin rights

(c) Researches staff

(d) Copies files

???

(a) **Maintaining access**, so it survives reboots and password changes

(b) **Escalation of privileges**

(c) **Reconnaissance**

(d) **Network exploitation**

## gaining-vs-maintaining-access
title: Two access stages compared
section: stages-of-a-cyber-attack

Gaining access vs. maintaining access

???

**Gaining access:** getting in, by exploiting a vulnerability, using stolen credentials, or tricking a user.

**Maintaining access:** staying in, with **backdoors, rootkits, or new accounts** that survive reboots and password changes.

## cyber-kill-chain
title: Cyber Kill Chain steps
section: stages-of-a-cyber-attack

Lockheed Martin Cyber Kill Chain: seven steps

???

1. Reconnaissance
2. Weaponization
3. Delivery
4. Exploitation
5. Installation
6. **Command and control**, when the compromised system contacts the attacker for instructions
7. Actions on objectives

## protecting-logs
title: Logs an attacker could erase
section: covering-tracks-and-protecting-logs

Protecting logs from an attacker with admin rights

???

**Sending each log entry, as it is written, to a central log server or SIEM system run by different people**, such as the security team rather than the server administrators.

Clearing a log should also set off an alert.

## cloud-storage-exposure
title: Exposed cloud storage
section: cloud-environments

Panda's cloud storage is open to the internet: which risk?

???

**Misconfiguration, and it is Panda's responsibility.** Under the shared responsibility model, the customer configures access to its own data. The provider supplies the tools.

## cloud-risks
title: Risks specific to the cloud
section: cloud-environments

Cloud risk?

(a) Layer nobody secures

(b) Poorly isolated customers

(c) Flawed interfaces

???

(a) **Shared responsibility gap:** each side assumes the other secures it.

(b) **Multi-tenancy:** customers share the infrastructure, so one's data could be exposed to another.

(c) **Insecure APIs**

Others are misconfiguration, account hijacking, provider insiders, and data location.

## iot-controls
title: Controls around IoT devices
section: internet-of-things-iot

IoT devices: three controls

???

1. **Change default credentials** before the device goes into service.
2. **Apply firmware updates** when they exist.
3. **Put the devices on their own network segment**, allowed to reach only the systems they need.

Devices left with default passwords are often drafted into botnets for DDoS attacks.

## iot-risks
title: Why IoT devices are risky
section: internet-of-things-iot

IoT devices: why hard to secure

???

- They ship with **default credentials** that are rarely changed.
- **Firmware updates may never come.**
- Limited computing power means many **cannot run encryption or security software**.
- They come in thousands, each an entry point, often in **public places** where they can be tampered with.

## mobile-device-risks
title: Risks of mobile devices
section: mobile-technologies

Mobile risk?

(a) Maker's restrictions removed

(b) Work files in a personal cloud account

???

(a) **Jailbreaking or rooting**, which disables the device's built-in protections

(b) **Data leakage**

Others are loss or theft, unsecured Wi-Fi, malicious apps, outdated software, and personal devices without the company's security controls.

## man-in-the-middle
title: Man-in-the-middle attack
section: mobile-technologies

Man-in-the-middle attack

???

An attacker **intercepts traffic** between two parties, such as an employee and the company's email server.

Public Wi-Fi exposes devices to it. A **VPN** protects the traffic by encrypting it.

## evil-twin
title: Evil twin access point
section: evil-twin-access-points

Does a posted hotel Wi-Fi password stop an evil twin?

???

**No.** The attacker sets up a network with the same name and the same password, then sits in the middle of the traffic.

An **always-on VPN** protects the guest by encrypting the traffic. On a company's own Wi-Fi, certificates (802.1X) let each device verify the real network before connecting.

## threat-modeling-questions
title: Threat modeling
section: threat-modeling-and-the-threat-landscape

Threat modeling, and its four questions

???

A structured way to find and address the threats to **a particular system**, ideally while it is being designed.

1. What are we working on?
2. What can go wrong?
3. What are we going to do about it?
4. Did we do a good enough job?

## threat-landscape
title: Threat landscape
section: threat-modeling-and-the-threat-landscape

Threat landscape

???

The **full set of threats facing an organization at a given time**. It depends on the industry, locations and laws, technology and attack surface, public profile, and current attack trends.

It keeps changing, so the organization reassesses it regularly.

## stride-categories
title: STRIDE threats and what they defeat
section: threat-modeling-and-the-threat-landscape

STRIDE: six threats and the property each defeats

???

| Threat | Defeats |
|---|---|
| **S**poofing | Authentication |
| **T**ampering | Integrity |
| **R**epudiation | Non-repudiation |
| **I**nformation disclosure | Confidentiality |
| **D**enial of service | Availability |
| **E**levation of privilege | Authorization |

## pasta-vs-attack-trees
title: Two threat modeling methods
section: threat-modeling-and-the-threat-landscape

PASTA vs. attack trees

???

**PASTA** (Process for Attack Simulation and Threat Analysis): a seven-stage method that ties threats to **business risk**.

**Attack trees:** diagrams with the **attacker's goal at the root** and the ways to reach it as branches.

## prompt-injection-vs-poisoning
title: Prompt injection vs. data poisoning
section: threat-modeling-and-the-threat-landscape

Prompt injection vs. data poisoning

???

**Prompt injection** hides instructions in the **input** an AI tool reads, so that it leaks data or takes an action it should not.

**Data poisoning** corrupts the **data a model learns from**.

## deepfake-payment-control
title: Control against a deepfake payment request
section: threat-modeling-and-the-threat-landscape

Control that stops a deepfake CFO's urgent wire

???

A **procedural** one: a **second approver** and a **call-back to a phone number already on file** for any new payee or urgent wire.

Training alone may not catch a convincing fake.

## vendor-connection-threat
title: Vendors with network access
section: determining-the-threats-to-an-organization

Vendors with network access: threat and controls

???

**Threat:** a compromised vendor becomes the **attacker's way in**, and vendors often hold more access than they need.

**Controls:** vendor risk assessments, SOC reports, least-privilege access, and network segmentation.

## customer-portal-threats
title: Customer portal threats
section: determining-the-threats-to-an-organization

Customer portal: main threats and controls

???

**Threats:** web application attacks, credential stuffing, and DDoS.

**Controls:** a web application firewall, rate limiting, and multi-factor authentication.

## supply-chain-attack
title: Malicious code in an update
section: determining-the-threats-to-an-organization

Malware arrives in a trusted vendor's software update: attack?

???

**A supply chain attack.** Malicious code is inserted into a trusted product or update.

Controls: vendor due diligence, verifying the software's integrity, and tracking third-party components.
