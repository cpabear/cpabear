---
chapter: isc-threats-and-attacks
---

## internal-vs-external-threat
title: Internal vs. external threats
section: types-of-threat-agents

A temporary worker's login still works two months after the job ended, and the worker uses it to copy customer lists. Is this an internal or an external threat?

???

**Internal** (an insider threat). The access came from an authorized relationship with the organization, even though that relationship has ended. The root cause is a failure to revoke access.

A careless employee who means no harm is an internal threat too.

## advanced-persistent-threat
title: Advanced persistent threat
section: types-of-threat-agents

What marks an advanced persistent threat (APT), and what is it usually after?

???

A **highly skilled group, often state-sponsored**, that gains access and **stays hidden for long periods**. It seeks long-term intelligence and intellectual property.

At the other end are script kiddies: inexperienced attackers using ready-made tools.

## hacker-hats
title: White-hat, gray-hat, and black-hat hackers
section: types-of-threat-agents

A hacker probes a company's website without permission, finds a flaw, and means no harm. Is this a white-hat, gray-hat, or black-hat hacker?

???

**Gray-hat.** The hacker has no malicious intent but also no permission.

**Permission** separates a white hat, such as a penetration tester, from the rest. A black hat breaks in for gain or harm.

## stolen-credentials-threat-agent
title: Attack through a stolen password
section: stolen-credentials-and-recruited-insiders

An attacker phishes a controller's password and signs in with it to change records. The logs show the controller's user ID. Is the threat agent internal or external?

???

**External.** The label follows the **person** behind the activity, not the account it runs under, and this person never had an authorized relationship with the organization.

If carelessness let the password go, the controller is also an unintentional internal threat. Multi-factor authentication answers stolen passwords.

## recruited-insider
title: Recruited insider
section: stolen-credentials-and-recruited-insiders

A competitor pays an employee to copy trade secrets. How many threat agents are there, and how is each classified?

???

**Two.** The **employee is internal**, acting through access the organization gave, and the **competitor is external**.

Least privilege, segregation of duties, and background checks answer people who hold access legitimately.

## six-month-intrusion
title: Six months inside a network
section: types-of-threat-agents

For six months, a well-funded attacker has hidden in a manufacturer's network, using custom malware to copy files about a secret production process. What kind of threat agent is this, and is it likely internal or external?

???

An **advanced persistent threat (APT)**, very likely **external** and sponsored by a nation-state, though not every APT group is.

The signs are the long, stealthy presence, the custom malware, the focus on intellectual property, and the resources.

## physical-attack-matching
title: Physical attacks and their defenses
section: physical-attacks

Name each physical attack and a defense against it: (a) following an employee through a secured door, (b) reading a password over someone's shoulder, (c) searching a company's trash.

???

(a) **Tailgating (piggybacking):** a mantrap, which admits one person at a time, or a guard.

(b) **Shoulder surfing:** privacy screens and clean-desk rules.

(c) **Dumpster diving:** cross-cut shredding, and wiping or destroying old drives.

## ddos-target
title: DDoS attack
section: distributed-denial-of-service-ddos

Which does a distributed denial of service (DDoS) attack target: confidentiality, integrity, or availability? Where does its traffic usually come from?

???

**Availability.** It floods a system with traffic so that legitimate users cannot reach it, rather than stealing data.

The traffic usually comes from a **botnet**, a network of compromised computers and devices the attacker controls.

## virus-worm-trojan
title: Virus, worm, and Trojan horse
section: malware

How do a virus, a worm, and a Trojan horse each spread?

???

- **Virus:** attaches to a legitimate file or program and needs a **user action**, such as opening the file.
- **Worm:** replicates **by itself** across networks through vulnerabilities.
- **Trojan horse:** is **disguised** as useful software that the user installs.

## logic-bomb
title: Code triggered by an event
section: logic-bombs-and-fileless-malware

A programmer hides code that deletes files if the programmer's name ever leaves the payroll. What is this called, and which controls answer it?

???

**A logic bomb.** Antivirus software has no signature for it, so the answer is **controls over program changes**: independent review and approval of every change, and developers who cannot move their own changes into production.

Prompt removal of access when someone leaves matters too.

## fileless-malware
title: Fileless malware
section: logic-bombs-and-fileless-malware

Why does signature-based antivirus software miss fileless malware, and what kind of tool can catch it?

???

It **writes no program file to disk**. It runs in memory through tools already in the operating system, such as PowerShell, so a file scan finds nothing to flag.

**Endpoint detection and response (EDR)** can catch it, because it watches behavior rather than files.

## targeted-email-attacks
title: Targeted email attacks
section: social-engineering

How do spear phishing, whaling, and business email compromise differ?

???

- **Spear phishing:** aimed at a particular person or organization, using personal details.
- **Whaling:** spear phishing aimed at **senior executives**.
- **Business email compromise:** **impersonates** an executive or vendor so that staff send money or change payment details.

## executive-in-email-attacks
title: The executive in an email attack
section: social-engineering

What part does the executive play in a whaling attack, and what part in a business email compromise?

???

In **whaling**, the executive is the **target**.

In **business email compromise**, the executive may be the **disguise**: the attacker poses as the executive to get staff to send money.

## social-engineering-matching
title: Other social engineering attacks
section: social-engineering

Name each attack: (a) a text message with a fake delivery link, (b) a phone call from a fake help desk asking for a password, (c) an infected USB drive left in a parking lot.

???

(a) **Smishing**, phishing by text message

(b) **Vishing**, phishing by voice

(c) **Baiting**

An invented story used to win trust, such as the fake help desk's, is **pretexting**, which can use any medium. Security awareness training is the key control.

## pharming
title: Right address, fake site
section: pharming-and-watering-hole-attacks

A user types a bank's correct web address and lands on a fake site. What attack is this, and why does phishing training not help?

???

**Pharming.** The attacker corrupts the lookup that turns a web address into a server's numeric address, such as DNS records or the computer's hosts file. The user did nothing wrong.

The defenses protect the lookup: DNSSEC, control over who can change DNS records, and heeding certificate warnings.

## watering-hole
title: Attack through a trusted website
section: pharming-and-watering-hole-attacks

Attackers infect an industry association's website because Grizzly Inc.'s engineers visit it often. What is this attack called, and what are the main defenses?

???

**A watering hole attack.** The site is real but compromised, and visitors are infected simply by visiting it.

Defenses: prompt browser security updates, web filtering, and endpoint protection.

In pharming, by contrast, the site the user reaches is a fake.

## sim-swapping
title: Phone that loses service
section: web-application-and-mobile-device-attacks

An employee's phone suddenly loses mobile service while still in the employee's hand, and then the employee's accounts are taken over. What attack is this, and which login codes resist it?

???

**SIM swapping.** The attacker persuades the carrier to move the number to a new SIM card, then receives the text-message codes.

Codes from an **authenticator app** or a **hardware security key** resist it, because they are not tied to the phone number.

## password-attack-types
title: Telling password attacks apart
section: password-attacks

Name each password attack: (a) trying every combination on one account, (b) trying one common password on thousands of accounts, (c) trying username and password pairs stolen from another site.

???

(a) **Brute force**

(b) **Password spraying**

(c) **Credential stuffing**, which bets that people reuse passwords

A **dictionary attack** narrows brute force to common words and passwords and their usual variations.

## spraying-vs-lockout
title: Password spraying and lockout
section: password-attacks

Accounts lock after 5 failed attempts. An attacker tries 4 common passwords on each of 1,500 accounts, one password an hour. How many guesses does the attacker get, and how many accounts lock?

???

**6,000 guesses (4 × 1,500) and no lockouts**, because no account sees 5 failures.

The defenses must work across accounts: multi-factor authentication, screening new passwords against common and breached lists, and monitoring for failed sign-ins spread over many accounts.

## sql-injection-vs-xss
title: SQL injection vs. cross-site scripting
section: cyber-attack-techniques

Where does the injected code act in a SQL injection attack, and where in a cross-site scripting (XSS) attack? What prevents both?

???

**SQL injection:** in the application's **database query**, where it can read, change, or delete data or bypass a login.

**XSS:** in **other users' browsers**, where it can steal sessions or credentials.

**Input validation** and secure coding prevent both, because both exploit software that trusts its input.

## overflow-vs-return-oriented
title: Buffer overflow vs. return-oriented programming
section: cyber-attack-techniques

How does a buffer overflow differ from return-oriented programming?

???

A **buffer overflow** sends more data than a memory buffer can hold, overwriting adjacent memory, sometimes with the **attacker's own code**.

**Return-oriented programming** chains together short pieces of code **already in memory**, so it gets around defenses that block injected code.

## replay-vs-covert-channel
title: Telling two attack techniques apart
section: cyber-attack-techniques

Which technique resends captured authentication data, and which leaks data through a path not meant for communication? What defeats the first?

???

**A replay attack** captures valid authentication data or messages and resends them later. **Timestamps and one-time tokens** defeat it.

**A covert channel** moves information through a path such as timing patterns, in violation of security policy, so data leaves undetected.

## race-condition-loss
title: Simultaneous gift card orders
section: race-conditions-in-practice

A gift card holds \$80. An attacker sends four \$80 orders at once, and the store approves each before any new balance is saved. What is this flaw, and how much does the store lose?

???

**A race condition**, with a loss of **\$240**: \$320 of goods for an \$80 card.

It exploits the gap between checking a condition and acting on it. Input validation finds nothing wrong. The fix is to make the check and the update **one indivisible step**, such as by locking the record.

## attack-stages-order
title: Stages of a cyber-attack
section: stages-of-a-cyber-attack

What are the six stages of a cyber-attack, in order?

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

Name the stage of a cyber-attack: (a) installing a backdoor, (b) moving from a clerk's account to administrator rights, (c) collecting employee names from social media, (d) moving through the network to copy files.

???

(a) **Maintaining access**, so it survives reboots and password changes

(b) **Escalation of privileges**

(c) **Reconnaissance**

(d) **Network exploitation**

## protecting-logs
title: Logs an attacker could erase
section: covering-tracks-and-protecting-logs

An attacker with administrator rights clears a server's log. What control, already in place, would preserve the evidence?

???

**Sending each log entry, as it is written, to a central log server or SIEM system run by different people**, such as the security team rather than the server administrators.

Clearing a log should also set off an alert.

## log-kept-on-its-own-system
title: Log kept on its own server
section: covering-tracks-and-protecting-logs

A server's activity log is kept only on that server. Why is it weak evidence of what happened there?

???

Whoever **controls the system controls its log**. An attacker with administrator rights could delete or alter the entries.

## devices-awaiting-instructions
title: Devices that call out for instructions
section: stages-of-a-cyber-attack

Compromised devices contact unknown outside addresses for instructions. Which step of the Cyber Kill Chain is this, and which of the six stages of a cyber-attack does it correspond to?

???

The **command and control** step, which corresponds to **maintaining access**.

## cloud-storage-exposure
title: Exposed cloud storage
section: cloud-environments

Panda Industries' cloud storage holding customer records can be read by anyone on the internet. What cloud risk is this, and whose responsibility is it?

???

**Misconfiguration, and it is Panda's responsibility.** Under the shared responsibility model, the customer configures access to its own data. The provider supplies the tools.

## iot-controls
title: Controls around IoT devices
section: internet-of-things-iot

Many Internet of Things (IoT) devices cannot run security software. What three controls protect them from the outside?

???

1. **Change default credentials** before the device goes into service.
2. **Apply firmware updates** when they exist.
3. **Put the devices on their own network segment**, allowed to reach only the systems they need.

Devices left with default passwords are often drafted into botnets for DDoS attacks.

## evil-twin
title: Evil twin access point
section: evil-twin-access-points

A hotel's Wi-Fi has a posted password. Does that password protect a guest from an evil twin access point, and what control does?

???

**No.** The attacker sets up a network with the same name and the same password, then sits in the middle of the traffic.

An **always-on VPN** protects the guest by encrypting the traffic. On a company's own Wi-Fi, certificates (802.1X) let each device verify the real network before connecting.

## blaming-the-cloud-provider
title: Blaming the cloud provider
section: cloud-environments

Anyone with the URL can open Polar Inc.'s cloud storage of employee Social Security numbers, with no login. Polar says its cloud provider must fix this. Is Polar right?

???

**No.** This is a **misconfiguration**, and fixing it is Polar's job. Under the shared responsibility model, the provider supplies the tools to restrict access, and the customer configures access to its own data.

## sensors-with-default-passwords
title: Sensors that contact strangers
section: internet-of-things-iot

A smart building's sensors still have their factory-default passwords, and several are sending traffic to unknown outside addresses. What has likely happened?

???

Attackers used the **default credentials** to take over the devices and have likely recruited them into a **botnet**.

## stride-categories
title: STRIDE threats and what they defeat
section: threat-modeling-and-the-threat-landscape

What six types of threat does STRIDE name, and which security property does each defeat?

???

| Threat | Defeats |
|---|---|
| **S**poofing | Authentication |
| **T**ampering | Integrity |
| **R**epudiation | Non-repudiation |
| **I**nformation disclosure | Confidentiality |
| **D**enial of service | Availability |
| **E**levation of privilege | Authorization |

## prompt-injection-vs-poisoning
title: Prompt injection vs. data poisoning
section: threat-modeling-and-the-threat-landscape

Two attacks target AI tools themselves. How does prompt injection differ from data poisoning?

???

**Prompt injection** hides instructions in the **input** an AI tool reads, so that it leaks data or takes an action it should not.

**Data poisoning** corrupts the **data a model learns from**.

## deepfake-payment-control
title: Control against a deepfake payment request
section: threat-modeling-and-the-threat-landscape

On a video call, a convincing deepfake of the CFO orders an urgent wire to a new payee. What control works even if the employee is fooled?

???

A **procedural** one: a **second approver** and a **call-back to a phone number already on file** for any new payee or urgent wire.

Training alone may not catch a convincing fake.
