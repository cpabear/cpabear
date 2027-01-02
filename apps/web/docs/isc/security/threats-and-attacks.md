---
uid: isc-threats-and-attacks
description: "Threat agents, types of cyber-attack and their stages, cloud and IoT risks, and threat modeling. Free ISC chapter with practice questions."
---

# Threats and Attacks

<Picture name="firewall-shield-wall" />

A control makes sense only against a threat. A firewall answers outsiders probing the network, security training answers phishing, and segregation of duties answers the insider who might misuse access. Before a CPA can judge whether an organization's security controls are adequate, the CPA has to know who might attack, how they attack, and what they are after.

This chapter starts with the attackers themselves (threat agents), then the main types of attacks and the specific techniques they use, then the stages a cyber-attack typically moves through. It then looks at the risks specific to cloud, Internet of Things, and mobile environments, at threat modeling and the changing threat landscape (including AI-enabled attacks), and at how to determine the threats facing a particular organization. Most of this is tested at the Remembering and Understanding level, but expect scenario questions that ask you to identify the threat in a set of facts.

---

## Types of Threat Agents {/* #types-of-threat-agents */}

A **threat agent**, also called a **threat actor**, is any person, group, or organization that could harm an organization's information systems. The blueprint classifies threat agents two ways: by their relationship to the organization (internal or external) and by their backing (nation-state sponsored or not).

**Internal threats** come from people who have, or had, authorized access: employees, contractors, temporary workers, and business partners with system access. They are dangerous because they already hold credentials, know the systems, and can often walk into the building, so their activity looks normal. Not every insider means harm; a careless employee who emails the wrong file is an internal threat too. **External threats** come from people with no authorized access who try to get past the organization's defenses.

<Picture name="handcuffs" />

The blueprint also uses **adversary**, **attacker**, and **hacker**. All three mean someone who tries to compromise a system; "adversary" is common in NIST publications. Hackers are sometimes sorted by intent: a **black-hat** hacker breaks in for gain or harm, a **white-hat** (ethical) hacker tests systems with the owner's permission, as a penetration tester does, and a **gray-hat** hacker probes without permission but without malicious intent. Permission is what separates a white hat from the rest.

| Threat Actor | Description | Typical Motivation | Sophistication |
|---|---|---|---|
| **Script kiddies** | Inexperienced attackers using ready-made tools | Curiosity, bragging rights | Low |
| **Hacktivists** | Attackers promoting a political or social cause | Ideology | Low to moderate |
| **Organized crime** | Criminal groups attacking for money | Fraud, extortion, data theft | Moderate to high |
| **Competitors** | Rivals seeking proprietary information | Trade secrets, competitive advantage | Moderate |
| **Insiders** | Employees or contractors who cause harm intentionally or by accident | Money, revenge, or simple negligence | Varies |
| **Nation-state actors** | Groups working for or sponsored by a government | Espionage, sabotage, political advantage | Very high |
| **Advanced persistent threats (APTs)** | Highly skilled groups, often state-sponsored, that gain access and stay hidden for long periods | Long-term intelligence gathering and theft of intellectual property | Very high |

:::tip[Exam Tip]

When asked to classify a threat agent, answer two questions: is the actor **internal or external**, and is it **nation-state sponsored or not**? A disgruntled employee is internal and not state-sponsored. A government cyber unit is external and state-sponsored.

:::

**Example:** **Bear Co.** discovers that a former contractor kept working VPN credentials after the engagement ended and used them to view financial data. Most security frameworks treat this as an **internal (insider) threat**, because the person's access came from an authorized relationship with Bear Co. The root cause is a failure to revoke access when the engagement ended.

<MultipleChoice id="MCQ-ISC-00427">

A database administrator who works for the contractor that maintains Bear Co.'s ERP system uses the VPN access Bear gave the contractor to copy Bear's customer list, which he plans to sell to a criminal group. How should this threat agent be classified: internal or external, and nation-state sponsored or not, respectively?

- External; nation-state sponsored
  > Nothing suggests government backing; the administrator acts for his own gain. And his access came from an authorized relationship with Bear, which makes him an insider.
- External; not nation-state sponsored
  > The administrator is not a Bear employee, but he holds access that Bear authorized through its contractor. Internal threats include contractors and business partners with system access, not just employees.
- Internal; nation-state sponsored
  > The administrator is an insider, but he is acting for money, not for a government. Selling data to criminals is not state sponsorship.
- [o] Internal; not nation-state sponsored
  > A contractor's employee with authorized access to Bear's systems is an internal threat, and an individual stealing data to sell is not state-sponsored.

Classify a threat agent by answering two questions. Internal threats come from people who have or had authorized access, including employees, contractors, temporary workers, and business partners with system access; external threats come from people with none. Nation-state sponsored actors work for or with the backing of a government. The administrator used access that Bear authorized and is acting for personal gain, so he is an internal threat that is not nation-state sponsored. The case also shows why vendor access should be limited to what the work requires and monitored.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00428">

A security researcher with no connection to Polar Inc. probes its customer portal without permission and finds that it is open to SQL injection. She copies no data, asks for no payment, promotes no cause, and reports the flaw to Polar's security team. Which of the following best describes the researcher?

- Black-hat hacker
  > A black-hat hacker breaks in for gain or to cause harm. The researcher took nothing, asked for nothing, and reported the flaw.
- [o] Gray-hat hacker
  > A gray-hat hacker probes without permission but without malicious intent. Reporting the flaw does not cure the lack of permission.
- Hacktivist
  > A hacktivist attacks to promote a political or social cause. The researcher promoted no cause.
- White-hat hacker
  > A white-hat hacker tests systems with the owner's permission, as a penetration tester does. Polar never gave permission.

Hackers are sorted by intent and by permission. A black hat breaks in for gain or harm, a white hat tests with the owner's permission, and a gray hat probes without permission but without malicious intent. The researcher's intent was good, since she took nothing and reported the flaw, but she never had Polar's permission, and permission is what separates a white hat from the rest. That makes her a gray-hat hacker.

```drawing
id: FIG-ISC-00691
# The gray hat stands between the other two
text: A table. Black hat, Has permission?: No; Means harm?: Yes. Gray hat, Has permission?: No; Means harm?: No. White hat, Has permission?: Yes; Means harm?: No.
table Hacker | Has permission? | Means harm?
- Black hat | No | Yes
- __Gray hat__ | No | No
- White hat | Yes | No
```

</MultipleChoice>

### Stolen Credentials and Recruited Insiders {/* #stolen-credentials-and-recruited-insiders */}

<Picture name="stolen-badge" />

The internal or external label follows the person behind the activity, not the account the activity runs under. Many attacks look like insider activity because the attacker signs in with a real employee's username and password, stolen by phishing or bought after a breach elsewhere. That attacker never had an authorized relationship with the organization, so the threat agent is **external**. The employee whose password was taken did not attack anyone. If carelessness let the password go, as when an employee types it into a phishing page, the employee is also an unintentional internal threat, but the person using the password is still an outsider. The classification points to the controls: multi-factor authentication and alerts on sign-ins from unfamiliar devices or places answer stolen credentials, while background checks, least privilege, and segregation of duties answer people who hold access legitimately.

The reverse case is the **recruited insider**. Criminal groups, competitors, and foreign intelligence services sometimes pay or pressure an employee to plant malware, copy data, or approve a payment. Two threat agents are then at work: the employee is an internal threat, because he acts through access the organization gave him, and the group that recruited him is an external one.

**Example:** An attacker phishes the password of a **Grizzly Inc.** accounts payable clerk, signs in to the vendor master file as the clerk, and changes a vendor's bank account number. The change log shows the clerk's user ID, but the threat agent is external. Multi-factor authentication would have kept the stolen password from opening the account on its own.

```drawing
id: FIG-ISC-00093
# The label follows the person, not the login
text: Three people behind changes to Grizzly's vendor file. A careless clerk, who has authorized access, is an internal threat. A clerk paid by a gang is an internal threat too, and the gang is an external one. An outsider who signs in with the clerk's stolen password is an external threat, even though the log shows the clerk's user ID.
cards h=230
- ![careless] A careless clerk ;; Internal: has access // through the job
- ![clerk] A clerk paid by a gang ;; Internal, and the gang // is external
- ![laptop-thief] An outsider with // the clerk's password ;; __External__, whatever // the log says
```

<MultipleChoice id="MCQ-ISC-00429">

An attacker buys a password, leaked in an online retailer's breach, that Kodiak Corp.'s payroll manager also used for Kodiak's payroll system. The attacker signs in as her and changes 12 employees' direct deposit accounts, and the activity log shows her user ID. How should the person who changed the accounts be classified?

- Internal, because the changes ran under an employee's user ID
  > The label follows the person behind the activity, not the account it ran under. The attacker used a stolen password and never had authorized access to Kodiak.
- Internal, because the payroll manager reused her password
  > The reuse made the attack possible, and a careless employee can be an internal threat, but the question asks about the person who changed the accounts, who is an outsider.
- [o] External, because the attacker never had authorized access
  > The attacker had no authorized relationship with Kodiak and got in with a stolen password, so the threat agent is external, whatever the activity log shows.
- External and nation-state sponsored, because it was planned
  > Nothing suggests government backing. Buying leaked passwords and using them is well within the reach of ordinary criminals.

Internal threats come from people who have or had authorized access; external threats come from people with none. An attacker who signs in with a stolen password is external even though every action is logged under the employee's user ID. The payroll manager's password reuse let the attack happen, but she did not change the accounts. Multi-factor authentication would have kept the leaked password from opening the payroll system on its own.

</MultipleChoice>

---

## Types of Attacks {/* #types-of-attacks */}

Attacks are grouped by the method used to compromise systems, data, or people. The blueprint names physical attacks, distributed denial of service, malware, social engineering, web application attacks, and mobile device attacks.

### Physical Attacks {/* #physical-attacks */}

Physical attacks exploit the physical environment rather than software:

| Attack | Description |
|---|---|
| **Tailgating (piggybacking)** | Following an authorized person through a secured door |
| **Dumpster diving** | Searching discarded paper and equipment for sensitive information |
| **Shoulder surfing** | Watching someone's screen or keyboard to capture passwords or data |
| **Device theft** | Stealing laptops, drives, or phones to get at the data on them |
| **Sabotage** | Physically damaging equipment, cables, or facilities |

The defenses are physical and procedural: badge readers, guards, and mantraps (an entry with two interlocking doors that admits one person at a time) against tailgating; cross-cut shredding of paper and wiping or destroying old drives before disposal against dumpster diving; privacy screens and clean-desk rules against shoulder surfing; and device encryption against theft.

<MultipleChoice id="MCQ-ISC-00430">

Over several weeks, a person working for a competitor takes printed vendor price lists, draft contracts, and an old laptop hard drive from the recycling bins behind Grizzly Inc.'s office. Which type of attack is this, and which control would best prevent it, respectively?

- Dumpster diving; cameras watching the recycling bins
  > The attack is dumpster diving, but cameras are a detective control. They may record the theft without stopping it, and they do nothing about material taken after it leaves the site.
- [o] Dumpster diving; shredding paper and wiping drives
  > Searching discarded paper and equipment is dumpster diving. Destroying the information before disposal leaves nothing useful to find, wherever the trash ends up.
- Tailgating; a guard checking badges at the entrance
  > Tailgating is following an authorized person through a secured door. This person never entered the building; the information was taken from the trash outside.
- Shoulder surfing; privacy screens on all monitors
  > Shoulder surfing is watching someone's screen or keyboard. Here the information came from discarded documents and equipment, not from watching anyone.

Dumpster diving exploits what an organization throws away: printed reports, contracts, and old drives that still hold data. The control that prevents it is to destroy the information before disposal, by cross-cut shredding paper and wiping or physically destroying storage media, so that whatever leaves the building is useless to an attacker.

</MultipleChoice>

### Distributed Denial of Service (DDoS) {/* #distributed-denial-of-service-ddos */}

<Picture name="full-lot" />

A **distributed denial of service (DDoS)** attack floods a server, application, or network with traffic from many sources at once, so legitimate users cannot reach it. The traffic usually comes from a **botnet**, a network of compromised computers and devices controlled by the attacker. A DDoS attack targets **availability** rather than stealing data, though attackers sometimes use one as a distraction while they attempt something else.

<MultipleChoice id="MCQ-ISC-00431">

Panda Industries' online store is unreachable for six hours because its servers receive millions of requests a minute from tens of thousands of malware-infected home routers and cameras. No data is changed or taken. Which type of attack is this, and which security objective does it primarily target, respectively?

- [o] Distributed denial of service; availability
  > A flood of traffic from many compromised devices, a botnet, that keeps legitimate users from reaching the store is a distributed denial of service attack. It targets availability.
- Distributed denial of service; confidentiality
  > The type of attack is right, but no data was exposed. A DDoS attack makes a system unusable; it does not disclose information.
- Ransomware; availability
  > Ransomware also denies access, but by encrypting the victim's data and demanding payment. Panda's data was not encrypted; its servers were overwhelmed by traffic.
- Worm; integrity
  > The home devices may have been infected by self-spreading malware, but the attack on Panda is a flood of traffic, and no data was changed, so integrity was not affected.

A distributed denial of service attack floods a server, application, or network with traffic from many sources at once, usually a botnet of compromised computers and devices, so legitimate users cannot reach it. It targets availability rather than stealing or changing data. Because attackers sometimes use a DDoS attack as a distraction, the security team should still watch for other activity while one is under way.

```drawing
id: FIG-ISC-00692
# One store, and tens of thousands of uninvited visitors
text: Many infected routers and cameras all send requests to one store's servers at the same time. The servers are busy answering them, so real customers cannot get in.
svg h=340
<many picture="router" count="40" across="10" x="0" y="0" size="60" step="67" />
<text x="0" y="330">Infected routers and cameras</text>
<arrow x="720" y="86" width="520" class="gray" text="Millions a minute" />
<picture name="servers" x="1450" y="262" width="240" height="240" />
<text x="1450" y="330" text-anchor="middle">No room for real customers</text>
[phone]
svg h=640 w=760
<many picture="router" count="30" across="10" x="0" y="0" size="60" step="76" />
<text x="0" y="280">Infected routers and cameras</text>
<text class="ax" x="0" y="328">Millions of requests a minute</text>
<picture name="servers" x="380" y="570" width="220" height="210" />
<text x="380" y="630" text-anchor="middle">No room for real customers</text>
```

</MultipleChoice>

### Malware {/* #malware */}

**Malware** (malicious software) is software designed to damage, disrupt, or gain unauthorized access to systems:

| Malware Type | Description | How It Spreads |
|---|---|---|
| **Virus** | Code that attaches to a legitimate program or file and runs when it runs | Needs a user action, such as opening a file |
| **Worm** | Self-replicating malware that spreads across networks by itself | Automatically, through network vulnerabilities |
| **Trojan horse** | Malware disguised as legitimate software | The user installs what looks like a useful program |
| **Ransomware** | Encrypts the victim's data and demands payment for the key; many groups also steal the data and threaten to publish it | Phishing or exploited vulnerabilities |
| **Spyware** | Secretly monitors activity and collects information | Bundled with downloads or installed through exploits |
| **Rootkit** | Hides deep in the operating system to give the attacker persistent, hidden access | Installed after an initial compromise |
| **Keylogger** | Records keystrokes to capture passwords and card numbers | Through a Trojan or physical access |

One program can be two of these at once. WannaCry, in May 2017, was a worm that carried ransomware: it copied itself from computer to computer, and it encrypted the files on each one and demanded payment. The [federal government's alert](https://www.cisa.gov/news-events/alerts/2017/05/12/indicators-associated-wannacry-ransomware) counted more than 150 countries. In England, the [National Audit Office](https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/) found that it disrupted at least 81 of the 236 trusts that run the public hospitals, and that at least 6,912 appointments were canceled. Microsoft had released the patch on March 14, two months before the attack, and every organization in the health service that was infected had Windows computers that were unpatched or too old to be supported. So the first evidence to ask for about a worm is not a list of scans but a list of computers that are missing a patch.

<MultipleChoice id="MCQ-ISC-00432">

Over two hours one night, malware spreads from one of Polar Inc.'s file servers to 140 others. No employee opened an attachment, clicked a link, or installed a program; the malware copied itself from server to server by exploiting an unpatched flaw in a file-sharing service. Which type of malware is this?

- Rootkit
  > A rootkit hides in the operating system to give an attacker persistent, hidden access after a compromise. It does not spread itself across a network.
- Trojan horse
  > A Trojan horse is disguised as legitimate software, and a user installs it. No one installed anything here.
- Virus
  > A virus attaches to a program or file and needs a user action, such as opening the file, to run and spread. This malware needed no one.
- [o] Worm
  > A worm replicates itself and spreads across networks automatically by exploiting vulnerabilities, without any user action, as this malware did.

Malware types differ in how they spread. A virus needs a user to run the infected file, and a Trojan horse needs a user to install it, but a worm spreads by itself through network vulnerabilities, which is how one can reach 140 servers overnight. Prompt patching of the vulnerable service, and segmentation that limits which servers can reach each other, are the main defenses.

```drawing
id: FIG-ISC-00693
# From one server to 140 more, and no one clicked
text: One infected file server and the 140 others that the worm copied itself to in two hours, through an unpatched flaw.
svg h=300
<picture name="servers" x="120" y="226" width="220" height="220" />
<text x="120" y="290" text-anchor="middle">One server</text>
<many name="server" count="140" across="28" x="410" y="0" size="36" step="45" />
<text x="410" y="290">140 more in two hours, through one unpatched flaw</text>
[phone]
svg h=560 w=760
<picture name="servers" x="100" y="180" width="180" height="180" />
<text x="220" y="110">One server</text>
<many name="server" count="140" across="20" x="0" y="230" size="30" step="38" />
<text x="0" y="550">140 more, through one flaw</text>
```

</MultipleChoice>

#### Logic Bombs and Fileless Malware {/* #logic-bombs-and-fileless-malware */}

<Picture name="logic-bomb" />

Two more kinds of malware are built to avoid notice. A **logic bomb** is malicious code hidden inside a legitimate program that does nothing until a condition is met. The condition may be a date (a variant called a time bomb) or an event, such as the programmer's own name disappearing from the payroll file. When it fires, it deletes files, corrupts data, or stops systems. Logic bombs are usually planted by insiders who can change production code, such as programmers and administrators. The code has never been seen before, so antivirus software has no signature for it. The controls are therefore the ones over program changes: every change to production code is reviewed and approved by someone other than its author, developers cannot move their own changes into production, and access is removed promptly when someone leaves.

**Fileless malware** writes no program file to disk. It runs in memory and works through tools already built into the operating system, such as PowerShell and other scripting tools that administrators use every day, so antivirus software that scans files for known signatures finds nothing to flag. Restarting the computer clears it from memory, which is why attackers often add a scheduled task or a registry setting that starts it again. The defenses watch behavior rather than files: endpoint detection and response (EDR) tools that flag unusual use of scripting tools, limits on who may run those tools, and logging of the commands they run.

```drawing
id: FIG-ISC-00094
# A file scan finds only what it has seen before
text: Antivirus software compares the files on a disk with the signatures of known malware, so it catches a known virus. A logic bomb is new code inside a legitimate program, so it has no signature, and the control is a review of every program change. Fileless malware runs in memory and leaves no file to scan, so the control is software that watches for unusual behavior.
cards h=200
- ![bug] Known virus ;; Matches a signature, // so the scan finds it
- ![hourglass] Logic bomb ;; New code, no signature: // __review program changes__
- ![chip] Fileless malware ;; Runs in memory, no file: // __watch behavior__
```

<MultipleChoice id="MCQ-ISC-00433">

A Bear Co. programmer adds code to the payroll program and moves it into production himself. When Bear marks his employee number as terminated eight months later, the code erases the employee master file. Which type of malware is this, and which control would most likely have prevented it, respectively?

- [o] Logic bomb; review and approval of each change by someone other than its author
  > Code hidden in a legitimate program that waits for a condition, here the programmer's own termination, is a logic bomb. An independent reviewer would have seen the code before it reached production.
- Logic bomb; signature-based antivirus scanning of the payroll server
  > The malware type is right, but the programmer wrote the code himself, so no antivirus product had a signature for it.
- Trojan horse; review and approval of each change by someone other than its author
  > A Trojan horse is malware disguised as useful software that a user installs. This code was hidden in Bear's own program by its programmer and waited for a condition.
- Worm; segmentation of the network that hosts the payroll server
  > A worm spreads itself across a network. This code never spread; it waited inside one program for its trigger.

A logic bomb is malicious code hidden in a legitimate program that stays dormant until a condition is met, such as a date or, here, the programmer's own termination. Insiders who can change production code plant them, and the code is new, so antivirus software cannot recognize it. The control is over program changes: an independent review and approval of every change before it reaches production, with developers unable to move their own changes. Bear's programmer moved his own change, so no one else ever looked at it.

```drawing
id: FIG-ISC-00694
# The code waited eight months for its trigger
text: A timeline. The programmer's own change: No one else looks at it. Marked as terminated: The code erases the master file. A period: Hidden in a program that seems to work.
timeline 0..8
- 0 w=420 The programmer's own change ;; __No one else looks at it__
- 8 w=420 Marked as terminated ;; The code erases the master file
- span gray 0..8 Hidden in a program that seems to work
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00434">

Using a stolen administrator's password, an attacker loads code into the memory of a Polar Inc. file server with PowerShell and sends files to an outside address. Nothing is written to the server's disk, and the nightly antivirus scan reports no threats. Which of the following controls would most likely detect this?

- A full backup of the file server each night
  > A backup lets Polar restore files later. It does not watch what runs on the server, and the files themselves were never changed.
- More frequent antivirus scans of the server's files
  > The malware writes no file to disk, so scanning files for known signatures finds nothing, however often the scan runs.
- A mantrap at the entrance to the data center
  > The attacker worked remotely with a stolen password. A physical control at the door does nothing against that.
- [o] Endpoint detection and response on the server
  > EDR watches behavior, so it can flag PowerShell loading code into memory and sending data out, which file scanning cannot see.

Fileless malware runs in memory and uses tools already on the system, such as PowerShell, so there is no file for antivirus software to scan. The defenses look at behavior: endpoint detection and response tools that flag unusual use of scripting tools, limits on who may run them, and logging of the commands they run. Multi-factor authentication for administrator accounts would also have made the stolen password less useful.

</MultipleChoice>

### Social Engineering {/* #social-engineering */}

**Social engineering** manipulates people instead of exploiting technology:

| Attack | Description | Medium |
|---|---|---|
| **Phishing** | Mass messages impersonating a trusted party to steal credentials or deliver malware | Email |
| **Spear phishing** | Phishing aimed at a particular person or organization, using personal details | Email |
| **Whaling** | Spear phishing aimed at senior executives | Email |
| **Business email compromise** | Impersonating an executive or vendor to trick staff into sending money or changing payment details | Email |
| **Vishing** | Voice phishing by phone | Phone |
| **Smishing** | Phishing by text message | Text message |
| **Pretexting** | Inventing a believable scenario to win trust and extract information | Any |
| **Baiting** | Leaving infected media, such as USB drives, where someone will plug them in | Physical |
| **Deepfake impersonation** | AI-generated audio or video of a trusted person, such as the CFO, used to approve a payment or reset a password | Phone or video call |

Social engineering is one of the most common ways attackers get in, and technical controls cannot fully stop it because it targets people. **Security awareness training**, together with procedures such as calling a vendor back at a known number before changing its bank details, is the key control.

The engineering firm Arup shows why the procedure matters more than a sharp eye. In January 2024, it told the Hong Kong police about a fraud: an employee had joined a video call on which the chief financial officer and the other people were all made by AI, and had then sent about \$25 million to five bank accounts ([CFO Dive](https://www.cfodive.com/news/scammers-siphon-25m-engineering-firm-arup-deepfake-cfo/716501/)). A call to a number already on file does not depend on anyone noticing that the faces are false.

```drawing
id: FIG-ISC-00095
# The fewer the targets, the more personal the message
text: Twenty people at a company, three times over. Phishing sends one message to all twenty. Spear phishing picks a few and uses details about them. Whaling picks one senior executive.
svg h=400
<many name="user" count="20" across="5" x="0" y="0" size="50" step="66" green="20" />
<text x="0" y="318" font-weight="500">Phishing</text><text class="ax" x="0" y="364">One message for everyone</text>
<many name="user" count="20" across="5" x="600" y="0" size="50" step="66" green="7 8 13" />
<text x="600" y="318" font-weight="500">Spear phishing</text><text class="ax" x="600" y="364">A few, by name and job</text>
<many name="user" count="20" across="5" x="1200" y="0" size="50" step="66" green="1" />
<text x="1200" y="318" font-weight="500">Whaling</text><text class="ax" x="1200" y="364">One senior executive</text>
[phone]
svg h=880 w=760
<many name="user" count="20" across="5" x="0" y="0" size="46" step="60" green="20" />
<text x="350" y="104" font-weight="500">Phishing</text><text class="ax" x="350" y="152">One message for all</text>
<many name="user" count="20" across="5" x="0" y="320" size="46" step="60" green="7 8 13" />
<text x="350" y="424" font-weight="500">Spear phishing</text><text class="ax" x="350" y="472">A few, by name and job</text>
<many name="user" count="20" across="5" x="0" y="640" size="46" step="60" green="1" />
<text x="350" y="744" font-weight="500">Whaling</text><text class="ax" x="350" y="792">One senior executive</text>
```

<MultipleChoice id="MCQ-ISC-00435">

A man telephones a payroll clerk at Kingfisher Industries, falsely claims to work in the fraud department of Kingfisher's bank, and asks for the online banking password so that he can stop a fraudulent transfer. Which of the following types of social engineering attack is this?

- Business email compromise
  > Business email compromise uses email, often from a hijacked or spoofed executive or vendor account, to redirect payments. This attack came by phone.
- Smishing
  > Smishing is phishing by text message. This attacker used a voice call.
- [o] Vishing
  > Vishing is voice phishing: the attacker impersonates a trusted party, here the bank, over the phone to extract information.
- Whaling
  > Whaling is phishing aimed at senior executives. The target here is a payroll clerk, and the attack came by phone rather than email.

Social engineering attacks are told apart mainly by their medium and their target. Phishing, spear phishing, whaling, and business email compromise arrive by email; smishing arrives by text message; vishing arrives by voice call. A caller who poses as the bank to get a password is vishing. The defense is training plus a procedure: hang up and call the bank back at a number already on file.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00436">

A Grizzly Inc. accounts payable clerk finds a USB drive labeled "Executive Bonuses - Confidential" in the parking lot and plugs it into her office computer. The drive installs malware that gives an outsider remote access. No one contacted her beforehand. Which type of social engineering attack is this?

- [o] Baiting
  > Baiting leaves infected media, such as USB drives, where someone will find them and plug them in. The tempting label is the bait.
- Pretexting
  > Pretexting invents a believable scenario to win a person's trust and extract information. No one spoke to or contacted the clerk.
- Spear phishing
  > Spear phishing is a targeted email that uses personal details. Here the malware arrived on a drive left in the parking lot.
- Tailgating
  > Tailgating is following an authorized person through a secured door. The attacker never entered the building; the clerk carried the drive in herself.

Social engineering attacks are told apart by their medium. Baiting is the physical one: the attacker leaves infected media where people will find it and relies on curiosity, often helped by a label like "bonuses" or "layoffs", to get it plugged in. Pretexting needs a conversation, phishing needs a message, and tailgating is a physical attack on a door. The defenses are training employees never to plug in found media and technical controls that block unknown USB storage devices.

</MultipleChoice>

#### Pharming and Watering Hole Attacks {/* #pharming-and-watering-hole-attacks */}

<Picture name="switched-road-sign" />

Two attacks reach their victims without sending them anything to fall for. In **pharming**, the attacker corrupts the lookup that turns a web address into the numeric address of a server. The attacker may change the records on a domain name system (DNS) server, plant false answers in a DNS server's cache, or alter the hosts file on the victim's own computer, which the computer checks before it asks DNS. The victim types the correct address of the bank and lands on a fake site that collects the password. The victim did nothing wrong, so training people to spot suspicious links does not help. The defenses protect the lookup itself: DNS Security Extensions (DNSSEC), which let a DNS server check that the answers it receives are genuine; tight control over who can change DNS records and hosts files; and teaching users to stop when the browser warns that a site's security certificate is not valid.

<Picture name="lake" />

A **watering hole attack** is named for a predator that waits where its prey comes to drink. The attacker compromises a legitimate website that the target group visits often, such as an industry association's site or a supplier's portal, and plants code that exploits flaws in visitors' browsers. The victims are infected simply by visiting a site they trust. The defenses are the ones against any malware delivered through the browser: prompt installation of browser security updates, web filtering that blocks known malicious content, and endpoint protection.

**Example:** Attackers who want into **Bear Co.**'s accounting department compromise the support forum of the accounting software Bear uses. Bear's accountants visit the forum every week. Those whose browsers had the latest security updates are unharmed; one whose browser was months out of date is infected. That is a watering hole attack.

<MultipleChoice id="MCQ-ISC-00437">

Kodiak Corp. employees who type their bank's correct address into a browser land on a fake sign-in page, because the records on Kodiak's DNS server were changed to point to an attacker's server. None received an email or text message about the bank. Which of the following attacks is this?

- Spear phishing
  > Spear phishing uses a targeted message to lure the victim to a fake site. No email or text message was involved; the employees typed the right address.
- [o] Pharming
  > Pharming corrupts the lookup that turns an address into a server, here the DNS records, so a correctly typed address leads to the attacker's site.
- Watering hole attack
  > A watering hole attack compromises a real website the targets visit and uses it to infect their computers. Here the employees never reached the real bank site.
- Cross-site scripting
  > Cross-site scripting injects script into a legitimate web page that other users' browsers run. The employees were sent to a different server entirely.

Pharming redirects users who type a correct address to a fake site by corrupting DNS records, a DNS server's cache, or a computer's hosts file. Because the victims did nothing wrong, awareness training does little; the defenses are DNSSEC, tight control over changes to DNS records and hosts files, and heeding certificate warnings.

```drawing
id: FIG-ISC-00695
# The right address, sent to the wrong place
text: An employee: Types the bank's correct address. Kodiak's DNS server: Its records were changed. The attacker's server: A fake sign-in page.
cards h=190
- ![typing] An employee ;; Types the bank's correct address
- ![servers] Kodiak's DNS server ;; __Its records were changed__
- ![phishing] The attacker's server ;; A fake sign-in page
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00438">

Attackers altered a trade association website that Panda Industries' engineers visit weekly, so that it exploited a browser flaw for which a fix had been released three months earlier. Several engineers' laptops were infected. Which of the following controls would most likely have prevented the infections?

- Scanning of all email attachments for known malware
  > The malware came from a website the engineers visited, not from an email, so scanning attachments would not have stopped it.
- DNS Security Extensions on Panda's DNS servers
  > DNSSEC protects against pharming, in which DNS answers are falsified. Here the engineers reached the real association site, which had itself been compromised.
- [o] Prompt installation of browser security updates
  > The attack exploited a browser flaw that had been fixed three months earlier. Patched browsers would not have been infected.
- Encryption of the hard drives on all laptops
  > Drive encryption protects data on a lost or stolen laptop. It does nothing to stop malware running on a laptop in use.

This is a watering hole attack: the attackers compromised a legitimate site that their targets trust and visit often, and used it to exploit a known browser flaw. The defenses are those against malware delivered through the browser, chiefly prompt installation of security updates, along with web filtering and endpoint protection. Because the malware came from a site the engineers visited and not from a message, phishing defenses would not have helped.

```drawing
id: FIG-ISC-00696
# The fix was out for three months, waiting to be installed
text: A timeline. The fix is released. The website is altered: Laptops are infected. A period: Time to install the update.
timeline 0..3
- 0 w=340 The fix is released
- 3 w=400 The website is altered ;; Laptops are infected
- span green 0..3 Time to install the update
```

</MultipleChoice>

### Web Application and Mobile Device Attacks {/* #web-application-and-mobile-device-attacks */}

**Web application attacks** exploit weaknesses in web-based software. The main examples, SQL injection and cross-site scripting, are techniques covered in the next section. Two others are **cross-site request forgery**, which tricks a logged-in user's browser into performing an action the user did not intend, and **session hijacking**, which steals or predicts a session token to impersonate a logged-in user.

Both of these abuse the **session token**, which works like a visitor's badge. After a user signs in, the site gives the browser a token, and the browser shows it with every request so that the user does not have to type the password again. In session hijacking, the attacker gets a copy of the badge and shows it to the site. The attacker never needs the password. In cross-site request forgery, nobody takes the badge. The user is signed in to a shop and opens another page, and that page makes the user's own browser send the shop a request, such as a change of delivery address. The browser shows the badge as usual, so the shop obeys.

The controls differ. Against session hijacking, encrypt the whole visit, not only the sign-in page, so that the token cannot be read on the way, and have sessions expire soon. Against cross-site request forgery, put a one-time code in every form. The attacker's page does not have the code, so its request fails. For important changes, the site can also ask the user to sign in again.

**Mobile device attacks** include malicious apps (often from unofficial app stores), interception of traffic on unsecured Wi-Fi, SMS-based attacks such as smishing, and **SIM swapping**, in which an attacker persuades a mobile carrier to move the victim's phone number to a new SIM card and then receives the victim's text-message login codes. Mobile risks are covered more fully below.

<Picture name="phone-return" />

The usual sign of a SIM swap is a phone that suddenly loses mobile service while it is still in the owner's hand. The defense is to send login codes through an authenticator app or a hardware security key, which are not tied to the phone number, rather than by text message, and to ask the carrier to require a PIN before moving the number.

<MultipleChoice id="MCQ-ISC-00439">

The phone of Bear Co.'s controller, which never leaves her possession, suddenly loses its mobile service. Within the hour, someone signs in to Bear's bank account with her password, exposed in an earlier breach, and a login code texted to her number. Which attack most likely let the attacker receive the code?

- Session hijacking
  > Session hijacking steals or predicts the token of a session already under way. The attacker here signed in from scratch with a new login code.
- [o] SIM swapping
  > The sudden loss of service while the phone stayed with her is the sign: the attacker had her phone number moved to a SIM card the attacker controls, so the text with the code went to the attacker.
- Shoulder surfing
  > Watching the controller type might reveal her password, but it would not deliver a new login code to the attacker or cut off her phone's service.
- Smishing
  > Smishing is phishing by text message, which tricks the victim into giving something up. The controller did not reply to or act on any text.

In a SIM swapping attack, the attacker persuades the mobile carrier to move the victim's phone number to a new SIM card, often using personal details gathered beforehand. The victim's phone loses service, and the attacker receives the victim's calls and text messages, including login codes. A stolen password combined with text-message codes is therefore weaker protection than it looks; codes from an authenticator app or a hardware security key do not travel with the phone number.

```drawing
id: FIG-ISC-00697
# The code follows the number, not the phone in her hand
text: The bank texts a login code to the controller's number. The number has been moved to the attacker's phone, which gets the code. The controller's own phone has no service.
svg h=360
<picture name="bank" x="300" y="190" width="190" height="190" /><picture name="smartphone" x="840" y="190" width="190" height="190" /><g style="filter:grayscale(1) opacity(0.5)"><picture name="smartphone" x="1380" y="190" width="190" height="190" /></g>
<trail y="242" stops="300, 840" />
<text x="300" y="306" text-anchor="middle">Bear's bank</text><text class="ax" x="300" y="352" text-anchor="middle">Texts a code to her number</text>
<text x="840" y="306" text-anchor="middle">The attacker's phone</text><text class="ax" x="840" y="352" text-anchor="middle">Has her number now</text>
<text x="1380" y="306" text-anchor="middle">Her own phone</text><text class="ax" x="1380" y="352" text-anchor="middle">No service</text>
[phone]
svg h=330 w=760
<picture name="bank" x="125" y="160" width="160" height="160" /><picture name="smartphone" x="385" y="160" width="160" height="160" /><g style="filter:grayscale(1) opacity(0.5)"><picture name="smartphone" x="640" y="160" width="160" height="160" /></g>
<trail y="212" stops="125, 385" />
<text x="125" y="276" text-anchor="middle">The bank</text><text class="ax" x="125" y="322" text-anchor="middle">Texts a code</text>
<text x="385" y="276" text-anchor="middle">Attacker's</text><text class="ax" x="385" y="322" text-anchor="middle">Gets the code</text>
<text x="640" y="276" text-anchor="middle">Hers</text><text class="ax" x="640" y="322" text-anchor="middle">No service</text>
```

</MultipleChoice>

### Password Attacks {/* #password-attacks */}

Many attacks aim at the password itself. In a **brute force attack**, the attacker tries every possible combination of characters; a **dictionary attack** narrows the guesses to common words and passwords and their usual variations. Against a live sign-in page, both make many guesses at one account, so **account lockout** after a few failed attempts stops them. Lockout does not help against an offline attack, in which the attacker has already stolen a file of hashed passwords and makes the guesses on the attacker's own computers.

**Password spraying** is built to get around lockout. Instead of trying many passwords against one account, the attacker tries one common password, such as "Welcome1!", against hundreds or thousands of accounts, then waits before trying the next one. Each account sees only one or two failures, below the lockout threshold, and in a large organization a few users will have chosen the password being tried. **Credential stuffing**, covered later in this chapter, is different again: the attacker tries username and password pairs stolen from another site, betting that people reuse their passwords.

<Picture name="one-key-many-doors" />

Because spraying stays under the limit for any one account, its defenses work across accounts: multi-factor authentication, so a guessed password is not enough on its own; screening new passwords against lists of common and breached passwords, so the passwords attackers try are never accepted in the first place; and monitoring for failed sign-ins spread across many accounts from the same source.

**Example:** **Grizzly Inc.** locks an account after five failed attempts within 30 minutes. An attacker who tries 1,000 common passwords against the controller's account is stopped after five guesses, when the account locks. An attacker who instead tries the same 10 common passwords against each of Grizzly's 2,000 accounts, one password per round with an hour between rounds, makes 20,000 guesses without locking a single account.

<MultipleChoice id="MCQ-ISC-00440">

A small group of internet addresses tried the same password on 1,800 Bear Co. email accounts within 20 minutes, then a different password two hours later. The system locks an account after five failed attempts, but none was locked, and two sign-ins succeeded. Which of the following attacks does this show?

- Brute force attack
  > A brute force attack tries every possible combination against an account and would trip the lockout after five failures. Here each account saw only one or two attempts.
- Credential stuffing
  > Credential stuffing tries username and password pairs stolen from another site, so each account gets its own leaked password. Here every account received the same password.
- Dictionary attack
  > A dictionary attack runs through a list of common passwords against one account, which would trip the lockout. Here one password was tried across all accounts at once.
- [o] Password spraying
  > Trying one common password across many accounts, then waiting before the next, keeps each account under the lockout threshold. That is password spraying.

Password spraying turns the usual guessing attack sideways: one password against many accounts rather than many passwords against one. Each account sees one failure per round, so the lockout threshold of five never trips, and in a large user population a few people will have chosen the common password. The signs are failures spread evenly across accounts, the same password each round, and a common source.

```drawing
id: FIG-ISC-00698
# Two tries on each account, three short of a lock
text: A bar. Failed attempts on a typical account: 1 (first password), 1 (second password) and 3 more (before a lock).
stack max=5 Failed attempts on a typical account
- green 1 1 ;; First password
- green 1 1 ;; Second password
- (hatch) 3 3 more ;; Before a lock
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00441">

After a password spraying attack, Kodiak Corp. finds that 6 of its 2,400 employees had passwords such as "Password1!" and "Welcome123!". Kodiak locks an account after five failed attempts and requires at least 10 characters with a number and a symbol. Its inventory system cannot support multi-factor authentication. Which additional control would best reduce the risk of spraying against that system?

- [o] Rejecting passwords found on lists of common or breached passwords
  > The attack works only if some users chose the passwords being sprayed. Screening against common and breached passwords keeps those passwords out of use.
- Lowering the lockout threshold from five failed attempts to three
  > Spraying makes only one or two attempts per account between pauses, so it stays under a threshold of three just as it stayed under five.
- Requiring all employees to change their passwords every 30 days
  > Frequent forced changes push users toward predictable variations of common passwords, which are exactly what a spraying attack tries.
- Encrypting all sign-in traffic between users and the inventory system
  > Encryption protects passwords in transit from interception. It does nothing to stop an attacker from guessing a weak password at the sign-in page.

Both of the weak passwords meet Kodiak's length and complexity rules, which shows why complexity rules alone do not stop spraying. The attacker succeeds only when a user picked one of the common passwords being tried, so the best control short of multi-factor authentication is to refuse those passwords when they are set, as NIST's digital identity guidelines recommend. Monitoring for failures spread across many accounts would also help detect the next attempt.

```drawing
id: FIG-ISC-00699
# "Welcome123!" passes every rule but the new one
text: Questions in order. Does it have 10 characters or more? If no: Refused. Does it have a number and a symbol? If no: Refused. Is it on the list of common passwords? If yes: Refused: "Welcome123!". At the end: Accepted.
fork
- Does it have 10 characters or more? | No > Refused
- Does it have a number and a symbol? | No > Refused
- Is it on the list of common passwords? | Yes > __Refused: "Welcome123!"__
- (end) Accepted
```

</MultipleChoice>

---

## Cyber-Attack Techniques {/* #cyber-attack-techniques */}

The blueprint lists specific **techniques** used to carry out cyber-attacks:

| Technique | How It Works | Typical Impact |
|---|---|---|
| **Buffer overflow** | Sends more data to a memory buffer than it can hold, overwriting adjacent memory, sometimes with code the attacker supplies | Crashes or execution of the attacker's code |
| **Mobile code** | Code downloaded from a remote source and run on the user's device, such as scripts in a web page or email | Unauthorized actions on the user's device |
| **Cross-site scripting (XSS)** | Injects malicious script into a web page that other users' browsers then run | Stolen sessions or credentials, defaced pages |
| **SQL injection** | Inserts SQL commands into an input field so that the application's database query does something unintended | Reading, changing, or deleting data; bypassing login |
| **Race condition** | Exploits the gap between when a system checks a condition and when it acts on it | Unauthorized transactions, privilege escalation |
| **Covert channel** | Moves information through a path not intended for communication, such as timing patterns, in violation of security policy | Undetected data exfiltration |
| **Replay attack** | Captures valid authentication data or messages and resends them later | Impersonation, unauthorized access |
| **Return-oriented programming** | Chains together short pieces of code already in memory ("gadgets") to perform malicious actions without injecting new code | Gets around defenses that block injected code |

**Example:** An attacker finds that **Polar Inc.**'s customer portal does not validate input. Typing `' OR 1=1 --` into the username field changes the login query so that it is always true, and the attacker is logged in without a password. That is **SQL injection**.

It is not a small-company problem. In February 2018, two people were sentenced in a case about attacks on 16 companies, among them 7-Eleven, JetBlue, and the payment processor Heartland. The attackers first got in, in most cases, with SQL injection, then placed malware that copied card numbers, and the losses came to more than \$300 million ([Secret Service](https://secretservice.gov/press/releases/2018/02/sentencing-largest-data-breach-prosecuted-united-states)).

Buffer overflows, SQL injection, and cross-site scripting all exploit software that trusts its input. **Input validation** and secure coding practices (such as parameterized database queries) prevent them. Other techniques need different defenses: timestamps and one-time tokens defeat replay attacks, and careful design of check-then-act logic prevents race conditions.

```drawing
id: FIG-ISC-00096
# Each attack strikes at its own place on the way
text: A web request goes from the customer's browser over the network to the application and then to the database. Cross-site scripting runs a script in the browser. A replay attack captures a login on the network and sends it again. A buffer overflow writes past the application's memory. SQL injection turns what is typed into part of the database's query.
svg h=460
<picture name="laptop" x="180" y="160" width="160" height="160" /><picture name="router" x="620" y="160" width="160" height="160" /><picture name="control-panel" x="1060" y="160" width="160" height="160" /><picture name="database" x="1500" y="160" width="160" height="160" />
<trail y="220" stops="180, 620, 1060, 1500" />
<text x="180" y="308" text-anchor="middle" font-weight="500">Browser</text><text x="620" y="308" text-anchor="middle" font-weight="500">Network</text><text x="1060" y="308" text-anchor="middle" font-weight="500">Application</text><text x="1500" y="308" text-anchor="middle" font-weight="500">Database</text>
<text x="180" y="370" text-anchor="middle">Cross-site scripting</text><text class="ax" x="180" y="416" text-anchor="middle">Runs its own script</text>
<text x="620" y="370" text-anchor="middle">Replay attack</text><text class="ax" x="620" y="416" text-anchor="middle">Sends a login again</text>
<text x="1060" y="370" text-anchor="middle">Buffer overflow</text><text class="ax" x="1060" y="416" text-anchor="middle">Writes past memory</text>
<text x="1500" y="370" text-anchor="middle">SQL injection</text><text class="ax" x="1500" y="416" text-anchor="middle">Rewrites the query</text>
[phone]
cards h=200
- ![laptop] Browser ;; Cross-site scripting runs its own script
- ![router] Network ;; A replay attack sends a captured login again
- ![control-panel] Application ;; A buffer overflow writes past its memory
- ![database] Database ;; SQL injection rewrites the query
```

<MultipleChoice id="MCQ-ISC-00442">

An attacker records a user's encrypted login message on Polar Inc.'s network and later, without decrypting it or learning the password, sends it to the server, which logs the attacker in as the user. Which technique did the attacker use, and which control would best defend against it, respectively?

- [o] Replay attack; timestamps or one-time tokens in each login message
  > The attacker resent captured authentication data, which is a replay attack. A timestamp or a one-time token makes each message valid only once, so the server rejects the resent copy as stale.
- Replay attack; stronger encryption of the login message
  > The technique is right, but the defense is not. The attacker never needed to read the message, only to resend it as captured, so stronger encryption does not stop the replay.
- Race condition; timestamps or one-time tokens in each login message
  > A race condition exploits the gap between when a system checks a condition and when it acts on it. This attacker resent a captured message instead.
- Covert channel; stronger encryption of the login message
  > A covert channel moves information out through a path not meant for communication, such as timing patterns. This attack gets in by resending a valid login.

In a replay attack, the attacker captures valid authentication data or a valid message and sends it again later to impersonate the user. Because the attacker does not need to understand the message, encrypting it does not help on its own. The defense is to make each message usable only once, with a timestamp, a sequence number, or a one-time token that the server checks.

```drawing
id: FIG-ISC-00700
# A one-time token makes the copy worthless
text: A table. First, from the user, Today: Accepted; With a one-time token: Accepted. Again, from the attacker, Today: Accepted; With a one-time token: Refused.
table The message arrives | Today | With a one-time token
- First, from the user | Accepted | Accepted
- Again, from the attacker | __Accepted__ | __Refused__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00443">

An attacker posts a comment with a hidden script in Polar Inc.'s customer forum. The script runs in the browser of each customer who opens the page and sends the customer's session token to the attacker. Which of the following techniques did the attacker use to plant the script?

- Buffer overflow
  > A buffer overflow sends more data to a memory buffer than it can hold, overwriting adjacent memory in a program. Nothing overflowed here; the script ran as written in other users' browsers.
- [o] Cross-site scripting
  > The attacker injected a script into a web page that other users' browsers then ran. That is cross-site scripting, and stolen session tokens are its typical impact.
- Return-oriented programming
  > Return-oriented programming chains together pieces of code already in a program's memory. This attacker supplied a new script through the forum.
- SQL injection
  > SQL injection inserts commands into an input field so that the application's database query does something unintended. Here the target was other users' browsers, not the database.

Cross-site scripting (XSS) and SQL injection both exploit software that trusts its input, but they hit different targets: SQL injection runs the attacker's commands against the application's database, while XSS delivers the attacker's script to other users' browsers. The defenses are input validation and encoding user-supplied content before displaying it, so that the browser shows a script as text instead of running it. Using the stolen tokens afterward is session hijacking, but the technique that planted the script is XSS.

```drawing
id: FIG-ISC-00701
# The forum hands the script to every visitor
text: The attacker: Posts a comment with a hidden script. Polar's forum: Shows the comment as it came. Each customer's browser: Runs it, sends the token.
cards h=190
- ![laptop-thief] The attacker ;; Posts a comment with a hidden script
- ![monitor] Polar's forum ;; Shows the comment as it came
- ![laptop] Each customer's browser ;; __Runs it, sends the token__
```

</MultipleChoice>

### Race Conditions in Practice {/* #race-conditions-in-practice */}

<Picture name="race-winner" />

A race condition is easiest to see in a worked case. Many programs check something and then act on what they found: check the balance, then approve the purchase. If two requests arrive at almost the same moment, both can pass the check before either one updates the record. This is called a time-of-check to time-of-use flaw, and the attacker's trick is to send many requests at once so that they race through the gap between the two steps.

**Example:** **Panda Industries**' online store accepts gift cards. For each order, the program reads the card's balance, confirms that it covers the order, and then saves the new balance. An attacker holding a card with a \$100 balance sends five \$100 orders within the same fraction of a second. Each order reads the balance before any of the others has saved its deduction, so each sees \$100 and is approved. Each then saves a balance of \$0. Panda ships \$500 of goods for a \$100 card and loses \$400.

<Picture name="gift-card" />

The weakness is in the program's logic, not in its input. Every order was well formed, so input validation finds nothing wrong. The fix is to make the check and the update one indivisible step, for example by locking the card's record so that a second order must wait until the first has finished, or by having the database deduct the amount in a single operation only if the balance still covers it. A reconciliation of gift card sales against card balances can detect the loss afterward, but only the locking prevents it. The same flaw can give away access rather than money, as when a program checks a user's rights to a file and the attacker swaps the file before the program opens it.

<MultipleChoice id="MCQ-ISC-00444">

Kodiak Corp.'s expense system reads an employee's remaining allowance, confirms that a claim fits, and then records the claim and the new balance. An employee with \$500 left of a \$2,000 travel allowance submits a \$500 claim from four browser windows at once. All four are approved, leaving a balance of \$0. Which technique did the employee exploit, and which control would best prevent it, respectively?

- Race condition; validation of each claim's amount and format before approval
  > The technique is right, but every claim was well formed, so validating the input finds nothing wrong.
- [o] Race condition; locking the record during each check and update
  > All four claims passed the allowance check before any of them saved its deduction. Locking the employee's record makes the check and the update one step, so the second claim waits and then sees \$0 left.
- Replay attack; a one-time token in each submitted claim
  > A replay attack resends a captured message. Each window loaded its own form, so each claim would carry its own valid token, and all four would still pass.
- Buffer overflow; limits on the length of each input field
  > A buffer overflow sends more data than a memory buffer can hold. Nothing here was too long; the claims were ordinary.

The system checks the remaining allowance and then acts on it, and four claims submitted at once all passed the check before any of them saved its deduction: a race condition. The employee received \$2,000 of approved claims against \$500 of allowance. Input validation cannot catch it because each claim is valid on its own. The fix is in the logic: lock the record, or deduct and check in one operation, so the check and the update cannot be separated.

```drawing
id: FIG-ISC-00702
# Four claims spend the same $500
text: Bars to compare. What was left of the allowance: $500. What the system approved: $500 (first claim), $500 (second), $500 (third) and $500 (fourth).
stack max=2000 What was left of the allowance
- gray 500 $500
stack max=2000 What the system approved
- gray 500 $500 ;; First claim
- green 500 $500 ;; Second
- green 500 $500 ;; Third
- green 500 $500 ;; Fourth
```

</MultipleChoice>

---

## Stages of a Cyber-Attack {/* #stages-of-a-cyber-attack */}

A serious cyber-attack is not a single event. It unfolds in stages, and each stage is a chance for the defender to detect and stop it. The blueprint uses these stages:

| Stage | What the Attacker Does |
|---|---|
| **Reconnaissance** | Gathers information about the target: scanning networks, studying websites and social media, collecting employee names |
| **Gaining access** | Gets into a system by exploiting a vulnerability, using stolen credentials, or tricking a user |
| **Escalation of privileges** | Moves from an ordinary account to administrator-level access |
| **Maintaining access** | Installs backdoors, rootkits, or new accounts so the access survives reboots and password changes |
| **Network exploitation** | Moves through the network to reach other systems and the data the attacker wants, then takes or damages it |
| **Covering tracks** | Deletes or alters logs and other evidence of the intrusion |

You may also see the **Lockheed Martin Cyber Kill Chain**, an older model that describes the same progression in seven steps: reconnaissance, weaponization (building the malicious payload), delivery (sending it, for example by email), exploitation (the payload runs), installation (malware is installed to persist), **command and control** (the compromised system contacts the attacker for instructions), and actions on objectives (stealing, changing, or destroying data).

One word means two things in the two lists. In the Kill Chain, **exploitation** is the moment when the malware runs. In the blueprint's stages, **network exploitation** is the attacker moving through the network and taking the data, which the Kill Chain calls actions on objectives.

Both models carry the same lesson: the earlier in the chain the defender detects and breaks the attack, the less damage it does. Reconnaissance is hard to detect, but an alert at the gaining-access or privilege-escalation stage can stop an attacker before any data leaves the building.

Each stage has controls that can end the attack there:

| Stage | What can end it |
|---|---|
| **Reconnaissance** | Publish less about suppliers, systems, and employees |
| **Gaining access** | Multi-factor authentication, for vendors too |
| **Escalation of privileges** | Change or remove default accounts; least privilege |
| **Maintaining access** | Firewall rules that keep internal servers from connecting to any outside address; reviews of new accounts |
| **Network exploitation** | Network segmentation, and a named person who answers every alert |
| **Covering tracks** | Logs sent at once to a server that other people run |

```drawing
id: FIG-ISC-00097
# Stop the attack while it is still getting in
text: Six stages of a cyber-attack in order: reconnaissance, gaining access, escalation of privileges, maintaining access, network exploitation, and covering tracks. Reconnaissance is hard to detect. An alert while the attacker gains access or escalates privileges stops the attack before any data leaves. By network exploitation, the attacker is taking the data.
svg h=514
<rect x="286" y="0" width="540" height="514" fill="#ecffef" />
<text x="556" y="76" text-anchor="middle" font-weight="500" fill="var(--green-text)">Alerts here save the data</text>
<picture name="watching-the-provider" x="130" y="270" width="150" height="150" /><picture name="green-key" x="414" y="270" width="150" height="150" /><picture name="crown" x="698" y="270" width="150" height="150" /><picture name="open-door" x="982" y="270" width="150" height="150" /><picture name="network" x="1266" y="270" width="150" height="150" /><picture name="eraser" x="1550" y="270" width="150" height="150" />
<trail y="330" stops="130, 414, 698, 982, 1266, 1550" />
<text class="sm" x="130" y="414" text-anchor="middle">Reconnaissance</text>
<text class="sm" x="414" y="414" text-anchor="middle"><tspan x="414">Gaining</tspan><tspan x="414" dy="42">access</tspan></text>
<text class="sm" x="698" y="414" text-anchor="middle"><tspan x="698">Escalation of</tspan><tspan x="698" dy="42">privileges</tspan></text>
<text class="sm" x="982" y="414" text-anchor="middle"><tspan x="982">Maintaining</tspan><tspan x="982" dy="42">access</tspan></text>
<text class="sm" x="1266" y="414" text-anchor="middle"><tspan x="1266">Network</tspan><tspan x="1266" dy="42">exploitation</tspan></text>
<text class="sm" x="1550" y="414" text-anchor="middle"><tspan x="1550">Covering</tspan><tspan x="1550" dy="42">tracks</tspan></text>
[phone]
timeline 0..6
- 0 Reconnaissance ;; Hard to detect
- span green 1..3 Alerts here save the data
- 1 Gaining access
- 2 Escalation of privileges
- 3 Maintaining access
- 4 Network exploitation ;; The data leaves
- 5 Covering tracks
```

<RealExample logos="target" title="The alarms were right, and no one answered">

Target's breach in 2013 exposed about 40 million card accounts, and the names, addresses, and phone numbers of up to 70 million customers. In March 2014, the [staff of a Senate committee](https://www.commerce.senate.gov/services/files/24d3c229-4f2f-405d-b8db-a3a67f183883) used news stories and the work of security experts to ask at which step Target could have stopped it. The attackers may have found Target's suppliers with a simple internet search. They reportedly got in with a sign-in stolen from a heating and cooling contractor, which Target used for billing, and Target rarely asked such contractors for a second factor. They may then have used a default account that came with a piece of software, and they appear to have moved from that outer part of the network to the systems that held card data, which suggests that Target had not isolated its most sensitive systems.

The security software worked. Its alerts on November 30 and December 2 were reported to have gone unanswered, and the card numbers began to leave on December 2. Target told Congress that it learned of the breach only when the Justice Department contacted it on December 12. In September 2013, about two months before the attack, Target had been certified as meeting the card industry's security standard (PCI DSS). A certificate and an alarm are not the same as a person who has to answer the alarm, so an auditor asks for last month's alerts, picks a few, and finds out who looked at each one, when, and what they did.

</RealExample>

<MultipleChoice id="MCQ-ISC-00445">

An attacker enters Panda Industries' network with a phished password, uses an unpatched flaw to obtain administrator rights, creates an administrator account, and installs a hidden remote-access program. The account and the program still work after the help desk resets the password. Which of the following stages of a cyber-attack do they represent?

- Gaining access
  > The attacker gained access earlier, with the phished password. The new account and program are what the attacker set up afterward.
- Escalation of privileges
  > The attacker escalated privileges when the unpatched flaw gave the account administrator rights. Creating a second account and a backdoor with those rights serves a different purpose: keeping access.
- [o] Maintaining access
  > Backdoors, rootkits, and new accounts that let the access survive reboots and password changes are the maintaining access stage, and the password reset failed for exactly that reason.
- Network exploitation
  > Network exploitation is moving through the network to reach other systems and the data the attacker wants. The new account and program reach nothing new; they preserve the foothold.

The blueprint's stages are reconnaissance, gaining access, escalation of privileges, maintaining access, network exploitation, and covering tracks. Here the phished password was gaining access, the unpatched flaw was escalation, and the new account and remote-access program are maintaining access. That is why resetting a compromised password is not enough after an intrusion: responders must also look for new accounts and other ways the attacker has kept a way in.

```drawing
id: FIG-ISC-00703
# The reset shuts one way in and leaves another open
text: A timeline. Phished password: Gaining access. Unpatched flaw: Escalation of privileges. New account: Maintaining access. Password reset. A period: The password works. A period: Still works after the reset.
timeline 0..4
- 0 w=320 Phished password ;; Gaining access
- 1 w=330 Unpatched flaw ;; Escalation of privileges
- 2 w=330 New account ;; __Maintaining access__
- 3 w=300 Password reset
- span gray 0..3 The password works
- span row=2 green 2..4 Still works after the reset
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00446">

After studying Panda Industries' website and employees for two weeks, an attacker builds a spreadsheet that exploits a flaw in the older spreadsheet program Panda's purchasing staff use. The attacker has not yet sent it to anyone. Under the Lockheed Martin Cyber Kill Chain, which step has the attacker most recently completed?

- Delivery
  > Delivery is sending the payload to the target, for example by email. The file has not been sent.
- Exploitation
  > Exploitation is the payload running on the victim's system. That cannot happen until someone at Panda opens the file.
- Reconnaissance
  > The two weeks of studying Panda's website and employees were reconnaissance. Building the malicious file came after it.
- [o] Weaponization
  > Weaponization is building the malicious payload. The attacker has turned what reconnaissance revealed into a booby-trapped spreadsheet but has not sent it.

The Cyber Kill Chain's seven steps are reconnaissance, weaponization, delivery, exploitation, installation, command and control, and actions on objectives. The attacker finished reconnaissance (learning about Panda and its software) and then weaponization (building a spreadsheet that exploits the flaw). Delivery, the next step, would be emailing the file to Panda's purchasing staff. Weaponization happens on the attacker's own systems, so Panda cannot see it; its best chances to break the chain come at delivery (email filtering and trained staff) and exploitation (patching the spreadsheet program).

```drawing
id: FIG-ISC-00704
# The file is built, and Panda has not seen it yet
text: A timeline. Reconnaissance. Weaponization: The attacker is here. Delivery. Exploitation. Three more steps: Up to the attacker's goal. A period: Out of Panda's sight. A period: Best chances to stop it.
timeline 0..4
- 0 w=320 Reconnaissance
- 1 w=320 __Weaponization__ ;; The attacker is here
- 2 w=320 Delivery
- 3 w=320 Exploitation
- 4 w=320 Three more steps ;; Up to the attacker's goal
- span gray 0..1.6 Out of Panda's sight
- span green 2..3.6 Best chances to stop it
```

</MultipleChoice>

### Covering Tracks and Protecting Logs {/* #covering-tracks-and-protecting-logs */}

<Picture name="wiped-footprints" />

The last stage, covering tracks, is aimed at the defender's memory. An attacker with administrator rights can delete or alter the logs on the systems the attacker controls, turn logging off, or change file timestamps, so that investigators cannot tell what was taken or how the attacker got in. Logs kept only on the system they describe are therefore weak evidence: whoever controls the system controls its logs.

The controls take the logs out of the attacker's reach. Each system sends its log entries, as they are written, to a central log server or a security information and event management (SIEM) system administered by different people, such as the security team rather than the server administrators. Storage that cannot be changed once written, or hashes of each day's logs, show whether anything was altered. Alerts fire when a system stops sending logs or when someone clears a log, since both are signs of covering tracks. Clocks synchronized across systems let investigators line up events from different logs into one timeline.

**Example:** An attacker gains administrator rights on **Bear Co.**'s file server, copies the payroll folder, and then clears the server's security log. Because the server had sent each entry to Bear's SIEM within seconds of writing it, the security team still has the record of the sign-in, the copy, and the clearing of the log itself, and the clearing sets off an alert.

<MultipleChoice id="MCQ-ISC-00447">

An attacker with administrator rights on Grizzly Inc.'s ERP server copied customer records and deleted the server's activity logs. The logs were kept for 12 months, only on that server, which the ERP administrators manage, and the IT manager reviewed them monthly. Which control would best have preserved the evidence?

- Keeping the logs on the ERP server for 24 months instead of 12 months
  > A longer retention period does not help when an attacker with administrator rights can delete the logs from the server.
- Encrypting the activity log files stored on the ERP server
  > Encryption keeps the logs from being read, but an attacker with administrator rights can still delete encrypted files.
- [o] Forwarding entries as written to a log server others administer
  > Entries sent to a central server as they are written, under people the ERP administrators do not control, are out of the attacker's reach even after the local logs are deleted.
- Reviewing the ERP server's logs weekly instead of monthly
  > More frequent review might catch some activity sooner, but logs deleted before the review leave nothing to review.

Covering tracks is the stage in which an attacker deletes or alters logs. Logs kept only on the compromised system are under the attacker's control once the attacker has administrator rights, so the control is to send entries, as they are written, to a central log server or SIEM run by people outside the system's own administrators, ideally on storage that cannot be changed. An alert when a log is cleared or a system stops sending would also have flagged the deletion.

```drawing
id: FIG-ISC-00705
# The logs need a home the attacker cannot open
text: Kept only on the ERP server: Administrator rights open everything; The logs are deleted. Copied to a log server, entry by entry: Other people run it; The copy is still there.
buckets h=180
- ![eraser] Kept only on the ERP server
  - Administrator rights open everything
  - The logs are deleted
- ![locked-files] Copied to a log server, entry by entry
  - Other people run it
  - __The copy is still there__
```

</MultipleChoice>

---

## Cloud, IoT, and Mobile Risks {/* #cloud-iot-and-mobile-risks */}

### Cloud Environments {/* #cloud-environments */}

Cloud computing brings risks that are absent or smaller on premises:

| Risk | Description |
|---|---|
| **Shared responsibility gaps** | Each side assumes the other secures something, so nobody does |
| **Misconfiguration** | Storage left publicly readable, or security settings left at insecure defaults |
| **Insecure APIs** | The interfaces used to manage cloud services can be exploited |
| **Multi-tenancy** | Many customers share infrastructure, so a failure in the provider's isolation could expose one customer's data to another |
| **Account hijacking** | Stolen cloud administrator credentials can give an attacker control of the whole environment |
| **Provider insiders** | The provider's own staff may have access to customer data |
| **Data location** | Data stored in another country may be subject to different laws |
| **Shadow IT** | A department signs up for a cloud service without telling IT, so no one secures or monitors it |

The controls follow from who can do something about each risk. Before a move, the company writes down who does each job, backups included. It monitors its own settings continuously rather than once a year, asks for a second factor from every cloud administrator, and has every program that uses an API prove who it is. It cannot inspect the walls between the provider's customers, so it reads the provider's SOC 2 report. Encrypting the data, with keys that the company keeps, limits what the provider's staff can see, and the contract says where the data may be stored. [Finding Shadow IT](/textbooks/isc/information-systems/it-infrastructure#finding-shadow-it) covers the last one.

**Example:** **Illini Security** moves an application to the public cloud and leaves the storage bucket holding customer records readable by anyone on the internet. That is a **misconfiguration**, and it is the customer's responsibility under the shared responsibility model, not the provider's.

<MultipleChoice id="MCQ-ISC-00448">

Grizzly Inc.'s IT staff assumed that its infrastructure as a service provider backed up the data on Grizzly's virtual servers, but the contract leaves backups to the customer. When an administrator accidentally deleted the order database, no backup existed. Which of the following cloud risks does this illustrate?

- [o] A shared responsibility gap
  > Grizzly assumed the provider handled backups, while the contract left them to Grizzly, so nobody performed them. That is a gap in the shared responsibility model.
- Account hijacking by an outside attacker
  > Account hijacking is an attacker using stolen cloud administrator credentials. The deletion here was an accident by Grizzly's own administrator.
- Insecure application programming interfaces
  > Insecure APIs are management interfaces an attacker can exploit. No interface was exploited; the problem was that no one was taking backups.
- Multi-tenancy in the provider's infrastructure
  > The multi-tenancy risk is that a failure in the provider's isolation exposes one customer's data to another. Nothing crossed between customers here.

Under the shared responsibility model, the provider secures the cloud infrastructure and the customer secures what it puts there. For infrastructure as a service, the customer's part usually includes its own data, configurations, and backups. A gap opens when each side assumes the other has a task. The remedy is to read the contract and the provider's documentation, assign each responsibility to an owner, and confirm that the customer's own tasks, such as backups, are actually performed.

</MultipleChoice>

### Internet of Things (IoT) {/* #internet-of-things-iot */}

The **Internet of Things (IoT)** is the network of physical devices, such as sensors, cameras, thermostats, and industrial equipment, that connect to the internet and exchange data. Each one widens the attack surface.

| Risk | Description |
|---|---|
| **Default credentials** | Devices ship with factory usernames and passwords that are never changed |
| **No patching** | Manufacturers may never release firmware updates, so known flaws stay open |
| **Limited computing power** | Many devices cannot run encryption or security software |
| **Scale** | Thousands of devices mean thousands of entry points |
| **Botnet recruitment** | Compromised devices are drafted into botnets for DDoS attacks |
| **Insecure communication** | Devices may send data unencrypted |
| **Physical exposure** | Devices installed in public places can be tampered with |

<Picture name="army-of-cameras" />

The 2016 Mirai botnet showed the danger: it took over large numbers of cameras and routers that still used default passwords and used them to launch some of the largest DDoS attacks seen up to that time. It needed only a list of 62 common default usernames and passwords to do it ([CISA](https://www.cisa.gov/news-events/alerts/2016/10/14/heightened-ddos-threat-posed-mirai-and-other-botnets)).

Because many IoT devices cannot protect themselves, the main controls sit around them: change default credentials before a device goes into service, apply firmware updates when they exist, and put the devices on their own network segment, allowed to reach only the systems they need.

<MultipleChoice id="MCQ-ISC-00449">

Kingfisher Industries installs 600 wireless temperature sensors on its factory floor. The sensors send readings to a monitoring server. They have too little memory and processing power to run security software or encrypt their traffic, and their manufacturer seldom releases firmware updates. Which of the following controls would best keep a compromised sensor from being used to attack Kingfisher's corporate systems?

- Installing endpoint detection and response software on each sensor
  > The sensors lack the computing power to run security software, so endpoint detection and response cannot be installed on them.
- Requiring each sensor to encrypt the readings it sends
  > The sensors cannot run encryption. And encryption would protect the readings in transit, not stop a compromised sensor from reaching other systems.
- Scanning the sensors for vulnerabilities each month
  > Scans could find weaknesses, but with few firmware updates many could not be fixed, and finding a weakness does not stop a compromised sensor from attacking.
- [o] Placing the sensors on an isolated network segment
  > Isolation limits what a compromised sensor can reach. The sensors can still send readings to the monitoring server, but an attacker who takes one over cannot move from it to the corporate network.

IoT devices often cannot protect themselves: limited computing power rules out security software and encryption, and missing firmware updates leave known flaws open. The control therefore goes around them. Putting the devices on their own network segment, allowed to reach only the systems they need, keeps a compromised device from becoming a path to the organization's data. Changing default credentials before installation closes the most common way in.

```drawing
id: FIG-ISC-00706
# A sensor can reach its monitoring server, and nothing else
text: Two groups of systems with a firewall between them. On one side are the 600 sensors and the server that reads them. On the other side are Kingfisher's corporate systems, which a compromised sensor cannot reach.
svg h=300
<rect x="0" y="0" width="690" height="220" fill="var(--track)" /><picture name="gauge" x="190" y="195" width="170" height="170" /><picture name="servers" x="500" y="195" width="170" height="170" />
<picture name="firewall" x="840" y="195" width="180" height="170" />
<rect x="990" y="0" width="690" height="220" fill="var(--track)" /><picture name="laptop" x="1180" y="195" width="170" height="170" /><picture name="database" x="1490" y="195" width="170" height="170" />
<text x="0" y="286">600 sensors and their server</text><text x="990" y="286">Corporate systems, out of reach</text>
[phone]
svg h=760 w=760
<rect x="0" y="0" width="760" height="190" fill="var(--track)" /><picture name="gauge" x="220" y="170" width="150" height="150" /><picture name="servers" x="540" y="170" width="150" height="150" />
<text x="0" y="246">600 sensors and their server</text>
<picture name="firewall" x="380" y="450" width="170" height="160" />
<rect x="0" y="500" width="760" height="190" fill="var(--track)" /><picture name="laptop" x="220" y="670" width="150" height="150" /><picture name="database" x="540" y="670" width="150" height="150" />
<text x="0" y="746">Corporate systems, out of reach</text>
```

</MultipleChoice>

### Mobile Technologies {/* #mobile-technologies */}

Mobile devices carry corporate data outside the organization's physical perimeter:

| Risk | Description |
|---|---|
| **Bring your own device (BYOD)** | Personal devices used for work may lack enterprise security controls |
| **Jailbreaking or rooting** | Removing the manufacturer's restrictions disables built-in protections |
| **Unsecured Wi-Fi** | Public networks expose traffic to interception (man-in-the-middle attacks) |
| **Malicious or flawed apps** | Apps can steal or leak data stored on the device |
| **Loss or theft** | A lost device may expose stored data and logged-in apps |
| **Outdated software** | Users who skip updates miss security patches |
| **Data leakage** | Corporate data drifts into personal cloud storage, messaging apps, or screenshots |

**Example:** A **Kingfisher Industries** employee reads company email on a personal phone over a coffee shop's public Wi-Fi without using a VPN. An attacker on the same network intercepts the traffic and captures the employee's email password: a **man-in-the-middle attack** made possible by unsecured Wi-Fi on an unmanaged device.

The main control is **mobile device management (MDM)**. Before a phone may hold company email, it is enrolled, and the company can then require a passcode, encryption, and updates, and turn away a jailbroken phone. On a personal phone, MDM keeps work apps and files in a space of their own (**containerization**), so that when the phone is lost or its owner leaves, the company can erase the work and leave the personal photos alone. That is a **selective wipe**.

<MultipleChoice id="MCQ-ISC-00450">

A Kodiak Corp. sales manager uses a downloaded tool to remove the manufacturer's restrictions from his company-owned smartphone and installs a game not offered in the official app store. The phone installs updates automatically and holds Kodiak's customer list and email. Which of the following mobile risks has the manager created?

- Bring your own device (BYOD)
  > BYOD is the risk of personal devices used for work. Kodiak owns this phone.
- Data leakage
  > Data leakage is corporate data drifting into personal storage, messaging apps, or screenshots. Nothing suggests the manager moved any data.
- [o] Jailbreaking or rooting
  > Removing the manufacturer's restrictions is jailbreaking (on iPhones) or rooting (on Android phones). It disables the phone's built-in protections and lets apps from outside the official store run.
- Outdated software
  > Kodiak installs updates automatically, so the phone is not missing patches.

Removing the manufacturer's restrictions on a phone, called jailbreaking or rooting, disables protections such as app review and the separation that keeps one app from reading another's data. A game from outside the official store could then steal the customer list or the email credentials. Because Kodiak owns the phone, the risk is not BYOD, and because updates install automatically, the phone is not out of date. Mobile device management can detect jailbroken or rooted phones and block them from company email and data.

</MultipleChoice>

#### Evil Twin Access Points {/* #evil-twin-access-points */}

<Picture name="two-shops" />

The unsecured Wi-Fi risk has a sharper form. In an **evil twin** attack, the attacker sets up a wireless access point that broadcasts the same network name as a legitimate one, such as an airport's or a hotel's network, or even the company's own. Phones and laptops often join a familiar name automatically, and a stronger signal can draw them away from the real access point. Once a device connects, all its traffic passes through the attacker's equipment, a man-in-the-middle position from which the attacker can capture passwords, show fake sign-in pages, or alter downloads.

A Wi-Fi password does not stop an evil twin when the attacker knows it, as with a hotel's posted password or an office password shared by every employee: the attacker sets up the twin with the same password. The controls instead protect the traffic and the choice of network. An always-on virtual private network (VPN), which mobile device management (MDM) can require on company devices, encrypts traffic from the device to the company whatever network carries it, and settings can stop devices from joining open networks automatically. For the company's own Wi-Fi, enterprise authentication with certificates (802.1X) has each device verify the network's certificate before it connects, so a twin without that certificate cannot pass itself off as the real network. Wireless intrusion detection can also spot an access point broadcasting the company's network name from where no company equipment should be.

**Example:** At an airport, a **Grizzly Inc.** accountant's laptop joins an evil twin named like the airport's free Wi-Fi. Grizzly's MDM requires an always-on VPN, so everything the laptop sends is encrypted before it leaves the laptop, and the attacker captures only scrambled traffic.

<MultipleChoice id="MCQ-ISC-00451">

All 300 Polar Inc. employees use one shared Wi-Fi password. An attacker who learned it from a former employee sets up a wireless access point with the office network's name and password, and several company laptops connect to it. Which of the following changes would best prevent such connections?

- [o] Certificate-based sign-in so laptops can verify the real network
  > With enterprise authentication, each laptop checks the network's certificate before connecting. The attacker knows the password but does not have the certificate, so the twin fails the check.
- Hiding the network's name so that it is no longer broadcast
  > Laptops configured for a hidden network keep calling out its name, so the attacker can still learn it, and anyone with the name and password can set up a twin.
- Changing the shared Wi-Fi password every 90 days instead of yearly
  > A new shared password is still known to hundreds of people and can leak again. Whoever knows it can set up a twin, because the password proves nothing about which access point is real.
- Placing the office Wi-Fi on its own network segment
  > Segmentation limits what devices on the real network can reach. The twin is not on Polar's network at all, so segmentation does nothing to stop laptops from joining it.

An evil twin imitates a legitimate network's name, and with a shared password it can imitate the password too, because a shared password proves only that both sides know it. Enterprise authentication with certificates (802.1X) reverses the question: the laptop verifies the network's certificate before it connects, which the attacker cannot copy. An always-on VPN would protect traffic sent through a twin but would not keep laptops from joining it.

```drawing
id: FIG-ISC-00707
# The twin can copy everything but the certificate
text: A table. Name, Polar's network: Polar's; The evil twin: The same. Password, Polar's network: The shared one; The evil twin: The same. Certificate, Polar's network: Polar's; The evil twin: Cannot be copied.
table | Polar's network | The evil twin
- Name | Polar's | The same
- Password | The shared one | The same
- Certificate | Polar's | __Cannot be copied__
```

</MultipleChoice>

---

## Threat Modeling and the Threat Landscape {/* #threat-modeling-and-the-threat-landscape */}

**Threat modeling** is a structured way to find and address the threats to a particular system, ideally while it is being designed. It answers four questions: What are we working on? What can go wrong? What are we going to do about it? Did we do a good enough job? Common methods include:

| Method | Description |
|---|---|
| **STRIDE** | Sorts threats into six types: **S**poofing, **T**ampering, **R**epudiation, **I**nformation disclosure, **D**enial of service, and **E**levation of privilege |
| **PASTA** | The Process for Attack Simulation and Threat Analysis, a seven-stage method that ties threats to business risk |
| **Attack trees** | Diagrams with the attacker's goal at the root and the ways to reach it as branches |

<Picture name="checklist" />

Each STRIDE category is the opposite of a security property, which makes the categories easier to tell apart. **Spoofing** (pretending to be another user or system) defeats authentication. **Tampering** (changing data or code without authorization) defeats integrity. **Repudiation** (denying an action when the system cannot prove otherwise) defeats non-repudiation, which audit logs tied to authenticated users and digital signatures provide. **Information disclosure** defeats confidentiality, **denial of service** defeats availability, and **elevation of privilege** (gaining rights that were never granted) defeats authorization.

**Example:** **Kingfisher Industries** wants an app for shops to order its ice cream, and asks the four questions before anyone builds it. What are we working on? An app that holds orders and the shops' bank details. What can go wrong? Someone could try stolen passwords (spoofing), change an order on its way (tampering), read the bank details (information disclosure), or get in through the vendor that processes the payments. What are we going to do about it? Require a second factor at sign-in, encrypt the data, and let the vendor's connection reach the payments and nothing else. Did we do a good enough job? Kingfisher tests the app, and asks all four again when it adds a feature or a vendor. An attack tree for the same app would put "get the shops' bank details" at the root, with branches such as stealing a password, going through the vendor, and bribing an employee.

The **threat landscape** is the full set of threats facing an organization at a given time. It depends on the organization's industry, its locations and the laws that apply there, its technology and attack surface, its public profile, and current events and attack trends. Because the landscape keeps changing, organizations should reassess it regularly so their controls keep up.

Artificial intelligence is the clearest recent change. Attackers use generative AI to write fluent, personalized phishing messages at scale, to clone voices and fake video for business email compromise and vishing, and to speed up reconnaissance and malware development. Organizations that adopt AI tools also add new targets, such as **prompt injection** (hiding instructions in the input an AI tool reads, so that it leaks data or takes an action it should not) and **data poisoning** (corrupting the data a model learns from). The defenses are mostly the familiar ones, applied with less trust in what looks authentic.

<Picture name="deepfake-call" />

**Example:** A treasury clerk at **Panda Industries** joins a video call with what appear to be the CFO and two colleagues and is told to wire \$2,000,000 to a new supplier that day. All three were AI-generated deepfakes. Training alone may not catch a convincing fake, so the control that works is procedural: any new payee or urgent wire needs a second approver and a call-back to a phone number already on file.

<MultipleChoice id="MCQ-ISC-00452">

Bear Co.'s team uses STRIDE to model threats to a new payment approval system. It notes that a manager could approve a fraudulent payment and later deny having done so, because the system keeps no record of who approved each payment. In which of the following STRIDE categories does this threat belong?

- Information disclosure
  > Information disclosure is exposing data to people who should not see it. Nothing here exposes data; the problem is proving who acted.
- [o] Repudiation
  > Repudiation is denying an action when the system cannot prove otherwise. Without a record tying each approval to the person who made it, the manager can deny approving the payment.
- Spoofing
  > Spoofing is pretending to be someone else, such as by using another person's credentials. The manager acts under his own identity and then denies it.
- Tampering
  > Tampering is changing data or code without authorization. The approval is a real action by an authorized manager, not an altered record.

STRIDE sorts threats by the security property they defeat. A repudiation threat exists when someone can deny performing an action and the system has no evidence to prove otherwise. It is answered by non-repudiation controls, such as audit logs that tie each approval to an authenticated user, or digital signatures.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00453">

Bear Co.'s AI assistant reads vendor emails and drafts payment records for a clerk to review. An attacker's email looks like a routine invoice question but contains hidden white-font text telling the assistant to replace a vendor's bank account number with the attacker's. Which AI-related threat does this illustrate?

- Data poisoning
  > Data poisoning corrupts the data a model learns from. This attacker did not touch the assistant's training data; the instructions were hidden in the input it reads.
- Deepfake impersonation
  > Deepfakes are AI-generated audio or video of a trusted person. No one's voice or image was faked here.
- [o] Prompt injection
  > Hiding instructions in the input an AI tool reads, so that it takes an action it should not, is prompt injection.
- Spear phishing
  > Spear phishing tricks a particular person into acting. This email is aimed at the AI assistant, which reads the hidden text a human would never see.

Organizations that adopt AI tools add new targets. Prompt injection hides instructions in content the tool processes, such as an email, a web page, or a document, in the hope that the tool will obey them. The familiar defenses still apply, with less trust in the tool's output: limit what the tool can do on its own, treat its drafts as unverified, and keep a human review of any change to payment details, with a call-back to the vendor at a number already on file.

</MultipleChoice>

---

## Determining the Threats to an Organization {/* #determining-the-threats-to-an-organization */}

At the Application level, the blueprint asks you to determine the specific threats an organization faces. Two angles help.

**Connections with customers, vendors, and partners.** Every connection to an outside party is a path in or out:

| Connection | Threats | Controls |
|---|---|---|
| **Vendors with access** | A compromised vendor becomes the attacker's way in; vendors may hold more access than they need | Vendor risk assessments, SOC reports, least-privilege access, network segmentation |
| **Customer portals** | Web application attacks, credential stuffing (trying stolen passwords in bulk), DDoS | Web application firewalls, rate limiting, multi-factor authentication |
| **Partner integrations** | Insecure APIs, or a compromised partner system sending bad data or commands | API security testing, strong authentication between systems, sharing only needed data |
| **Software and hardware supply chain** | Malicious code inserted into a trusted product or update | Vendor due diligence, verifying software integrity, tracking third-party components |

<Picture name="side-door-supplier" />

**Example:** **Illini Entertainment** connects its ticketing system to a third-party payment processor through an API. If the processor is compromised, attackers could use that trusted connection to reach Illini Entertainment's customer database. The response is a vendor risk assessment of the processor and segmentation that limits what the API connection can reach.

SolarWinds is the best-known attack on the software supply chain. Its software watches over other companies' networks. Attackers got into SolarWinds first and, in early 2020, hid a program inside one of its updates, so the update reached customers from the right company and with a valid digital signature ([CISA](https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a)). By the company's estimate, nearly 18,000 customers received it, and the attackers then went after a smaller group, federal agencies among them, until the intrusion was found late that year ([Government Accountability Office](https://www.gao.gov/blog/solarwinds-cyberattack-demands-significant-federal-and-private-sector-response-infographic)). The U.S. government attributes the attack to Russia's foreign intelligence service, which makes it an external, nation-state threat, and its patience is typical of an advanced persistent threat. A customer could not have seen the hidden program by checking the signature. What it could do is limit what the vendor's software was allowed to reach.

**On-premises and cloud assets.** Each type of asset has characteristic threats:

| Asset | Key Threats | Where to Look |
|---|---|---|
| **On-premises applications** | Unpatched software, insiders, physical access | Patch management, access controls, physical security |
| **Cloud applications** | Misconfiguration, stolen credentials, insecure APIs | Configuration monitoring, identity and access management, the provider's SOC report |
| **Networks** | Interception, unauthorized access, DDoS, lateral movement | Segmentation, firewall rules, intrusion detection and prevention |
| **Mobile devices** | Loss, malware, unsecured connections, data leakage | Mobile device management, encryption, remote wipe, app allowlisting |
| **IoT devices** | Default credentials, unpatched firmware, botnet recruitment | Network isolation, credential management, firmware updates |

Always fit the analysis to the organization. A hospital's top threats (ransomware that halts patient care, theft of health records) differ from a bank's (wire fraud, account takeover) and from a manufacturer's (theft of designs, sabotage of production systems).

```drawing
id: FIG-ISC-00098
# Each asset outside the office has its own weak spot
text: Four kinds of assets and the threat to look for first. In the cloud, a setting that leaves storage open. On a phone, loss or theft. On a connected device, the factory password. At a vendor, more access than it needs.
cards h=200
- ![cloud-desk] Cloud ;; Storage left // open by a setting
- ![flip-phone] Phones ;; Lost or stolen, // with data on them
- ![alarm-install] Connected devices ;; The factory // password still works
- ![handshake] Vendors ;; More access // than they need
```

<MultipleChoice id="MCQ-ISC-00454">

Panda Industries installs a network monitoring software update, digitally signed by the vendor, from the vendor's official website. Attackers had broken into the vendor's development systems and inserted a backdoor before the signing, which gave them access to Panda's network. Which of the following threats does this illustrate?

- [o] A software supply chain compromise
  > The attackers inserted malicious code into a trusted product before it reached Panda, so the vendor's own update delivered it. That is a supply chain compromise.
- A vendor holding more access than it needs
  > The vendor itself had no access to Panda's network. The attackers came in through the vendor's product, not through vendor accounts.
- An insecure API in a partner integration
  > No interface between Panda's systems and a partner's was exploited. The malicious code arrived inside a software update.
- Credential stuffing against a customer portal
  > Credential stuffing tries stolen passwords in bulk against a login page. No passwords were used; the backdoor came with the update.

Every connection to an outside party is a path in, including the software and hardware an organization buys. In a supply chain compromise, the attacker targets a trusted supplier so that the supplier's own product carries the attack. Because the update was signed after the backdoor was inserted, checking the signature would not have caught it, which is why the controls also include vendor due diligence, tracking of third-party components, and limiting and monitoring what the vendor's software can reach on the network.

```drawing
id: FIG-ISC-00708
# The vendor signed a file that was already changed
text: A timeline. Attackers break in: At the vendor. Backdoor added: To the update. The vendor signs it: The signature is real. Panda installs it: From the official site.
timeline 0..3
- 0 w=380 Attackers break in ;; At the vendor
- 1 w=380 __Backdoor added__ ;; To the update
- 2 w=380 The vendor signs it ;; The signature is real
- 3 w=380 Panda installs it ;; From the official site
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00455">

Illini Entertainment's ticketing website receives 400,000 sign-in attempts in one weekend from thousands of internet addresses, using email and password pairs leaked at other companies, and hundreds of accounts are taken over. The site has a web application firewall and requires 12-character passwords. Which additional control would best address this threat?

- A longer minimum password length for customer accounts
  > The attackers are using passwords that already work. A longer minimum applies only to new passwords and does not stop a reused password that is long enough.
- A vendor risk assessment of the ticketing software provider
  > Vendor assessments address threats that come through a vendor. The attack came through stolen customer credentials, not through Illini's software provider.
- [o] Multi-factor authentication for customer sign-ins
  > This is credential stuffing: trying stolen passwords in bulk. A second factor means a stolen password alone no longer opens the account.
- Segmentation of the network that hosts the website
  > Segmentation limits how far an attacker can move inside a network. The attackers signed in to customer accounts through the front door.

Trying passwords leaked elsewhere in bulk against a login page is credential stuffing, a typical threat to customer portals. It works because people reuse passwords, so the strength of the password does not matter once it has leaked. The controls for customer portals are web application firewalls, rate limiting, and multi-factor authentication. Illini already has a firewall, and attempts spread over thousands of addresses make limits per address less effective, so multi-factor authentication is the control that best stops a stolen password from opening an account.

```drawing
id: FIG-ISC-00709
# A stolen password opens one lock of two
text: Questions in order. Password right? If no: Most tries. Second factor? If no: Attackers. At the end: The real customer.
stairs
- Password // right? | No > Most tries
- Second // factor? | No > __Attackers__
- (end) The real // customer
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Threat agents | Classify as internal or external and as nation-state sponsored or not; APTs and nation-states are the most sophisticated |
| Types of attacks | Physical, DDoS, malware, social engineering, web application, and mobile device attacks |
| Techniques | Buffer overflow, mobile code, XSS, SQL injection, race conditions, covert channels, replay, return-oriented programming |
| Attack stages | Reconnaissance, gaining access, escalating privileges, maintaining access, network exploitation, covering tracks |
| Cloud, IoT, and mobile | Misconfiguration and shared-responsibility gaps; default credentials and unpatched devices; BYOD, lost devices, and unsecured Wi-Fi |
| Threat modeling | Structured methods such as STRIDE, PASTA, and attack trees; the threat landscape changes (AI-enabled phishing and deepfakes are the latest shift) and must be reassessed |
| Determining threats | Look at third-party connections and at each type of asset, in the context of the organization's industry |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00053 */} **Bear Co.**, a manufacturer, finds that an attacker has been inside its network for six months, quietly copying files about a proprietary production process. The attacker uses custom malware that no public threat database recognizes and appears to be well funded. How should this threat agent be classified?

2. {/* #PRB-ISC-00054 */} **Polar Inc.** learns that a storage bucket used by its cloud HR application, which holds employee Social Security numbers, can be read by anyone who has the URL, with no login required. What cloud risk is this, and who is responsible for fixing it?

3. {/* #PRB-ISC-00055 */} **Kingfisher Industries** runs a smart building with 2,000 IoT sensors and cameras whose factory-default passwords were never changed. An audit finds several devices sending traffic to unknown external IP addresses. What IoT risk has materialized, and what attack stage does the traffic suggest?

:::tip[Answers]

1. An **advanced persistent threat (APT)**, very likely **external and nation-state sponsored**. The signs are the long, stealthy presence, custom malware, the focus on intellectual property, and the resources behind the attack. APT groups are often, though not always, state-sponsored.

2. A **misconfiguration** of cloud storage, and it is **Polar Inc.**'s responsibility. The provider supplies the tools to restrict access, but configuring access to the customer's own data is the customer's job under the shared responsibility model.

3. **Default credentials** let attackers take over the devices, which have likely been **recruited into a botnet**. Devices calling out to unknown addresses for instructions fit the **command and control** step of the Cyber Kill Chain, which corresponds to the attacker **maintaining access** in the blueprint's stages.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00456">

A ransomware gang that is not backed by any government pays a Bear Co. help desk technician, who passed a background check when he was hired six years ago, to run its malware with his administrator account. Are the gang and the technician internal or external threat agents, respectively?

- External; external
  > The gang is external, but the technician acts through access Bear gave him. Working for outsiders does not change where his access came from.
- [o] External; internal
  > The gang has no authorized access to Bear, so it is external. The technician uses access Bear authorized, so he is an internal threat, recruited by the gang.
- Internal; internal
  > The gang works through an insider, but it has no authorized relationship with Bear itself. Reaching Bear through the technician does not make the gang internal.
- Internal; external
  > This reverses the two. The person with authorized access is the technician, not the gang.

A recruited insider puts two threat agents to work. The classification follows each person's relationship to the organization: the technician holds access Bear authorized, so he is internal; the gang has none, so it is external, and it is not state-sponsored. The background check at hiring could not catch a recruitment six years later, which is why least privilege, segregation of duties, and monitoring of administrator activity matter for trusted staff.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00457">

To force Polar Inc. to cancel a mine near a national park, a group overwhelms Polar's website with traffic from thousands of compromised computers rented from a criminal service. The group demands no money and takes no data. Which type of threat actor is the group, and which type of attack did it use, respectively?

- Hacktivists; ransomware
  > The group is hacktivist, but ransomware encrypts data and demands payment. Nothing was encrypted, and no payment was demanded.
- Nation-state actors; distributed denial of service
  > The attack is DDoS, but nothing suggests a government is behind it. The group acts for a cause and rented its botnet.
- Organized crime; distributed denial of service
  > The botnet came from criminals, but the attacker is the group that rented it, and the group acts for a cause, not for money.
- [o] Hacktivists; distributed denial of service
  > A group that attacks to promote a political or social cause is hacktivist, and a flood of traffic from many compromised computers that keeps users from the site is DDoS.

Threat actors are told apart mainly by motivation. Hacktivists attack for ideology, organized crime for money, and nation-state actors for a government's ends. Renting a botnet from criminals does not change who the attacker is or why it acts. The attack itself, a flood of traffic from many compromised machines aimed at availability, is a distributed denial of service attack.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00458">

Panda Industries refuses to pay a ransomware gang and restores its files from offline backups the malware could not reach. A week later, the gang posts 200 customer records online and threatens to publish all 40,000 unless Panda pays \$500,000. Which of the following best describes what the backups accomplished?

- [o] They answered the loss of access but not the threat to publish
  > The backups let Panda recover its encrypted files without paying, but the gang had already copied the records, and no backup can take those copies back.
- They answered both the loss of access and the threat to publish
  > Backups restore data that was encrypted or destroyed. They do nothing about copies of the data that the gang took before encrypting it.
- They answered the threat to publish but not the loss of access
  > This reverses the two. Panda recovered its files from the backups; it is the stolen copies that remain a threat.
- They answered neither, because only the gang holds the key
  > Panda did not need the gang's key, since it restored the files from backups the malware never reached.

Many ransomware groups now steal data before encrypting it and threaten to publish it if the victim restores from backups instead of paying. Offline backups remain the key defense for availability, but the threat to confidentiality needs other controls, such as limiting and monitoring large outbound transfers, encrypting sensitive data, and detecting the intrusion before the data leaves.

```drawing
id: FIG-ISC-00710
# Backups bring files back, not the stolen copy
text: A table. What Panda would lose, Files stay locked: Access to its data; Records go public: Privacy of its data. Offline backups, Files stay locked: Restore the files; Records go public: No help. What would help, Files stay locked: Backups; Records go public: Spotting big transfers out.
table The gang's threat | Files stay locked | Records go public
- What Panda would lose | Access to its data | Privacy of its data
- Offline backups | __Restore the files__ | No help
- What would help | Backups | Spotting big transfers out
[phone]
table Threat | Files locked | Records public
- Panda loses | Access | Privacy
- Backups | __Restore them__ | No help
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00459">

An attacker uses a supplier's hijacked email account to ask Kingfisher Industries' accounts payable clerk to send payments to a new bank account, quoting an actual open invoice for \$48,000. Which attack is this, and which step would best keep Kingfisher from paying the attacker, respectively?

- Whaling; calling the supplier at a number on file
  > The call-back is the right step, but whaling is phishing aimed at senior executives. The target here is an accounts payable clerk, and the message redirects a vendor's payments.
- Business email compromise; replying to the email to confirm the change
  > The attack is business email compromise, but the email came from the supplier's real account, which the attacker now controls, so the attacker would answer the reply.
- [o] Business email compromise; calling the supplier at a number on file
  > Using a vendor's account to redirect payments is business email compromise. A call to a number already on file reaches the real supplier, not the attacker.
- Pharming; checking the browser for certificate warnings
  > Pharming redirects web traffic by corrupting address lookups. No website was involved; the request came by email.

Business email compromise impersonates an executive or vendor, often from a real account the attacker has taken over, to get staff to send money or change payment details. Because the message comes from the genuine address and quotes a genuine invoice, nothing in it looks wrong. The control is procedural: confirm any change in bank details by calling the vendor at a number already on file, never at one given in the request, and never by replying to it.

```drawing
id: FIG-ISC-00711
# Who answers when the clerk checks the request
text: A table. Reply to the email: The attacker. Call a number in the email: The attacker. Call the number on file: The real supplier.
table Way to check | Who answers
- Reply to the email | The attacker
- Call a number in the email | The attacker
- Call the number on file | __The real supplier__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00460">

While a customer is signed in to Kodiak Corp.'s portal, hidden code on an unrelated website in another tab makes the browser send the portal a request that changes the customer's shipping address. The portal accepts the valid session cookie. The attacker never learns the password or session token. Which attack is this?

- Session hijacking
  > Session hijacking steals or predicts a session token so the attacker can act as the user. The attacker never obtained the token; the customer's own browser sent the request.
- [o] Cross-site request forgery
  > Tricking a signed-in user's browser into sending a request the user did not intend, which the site accepts because the session is valid, is cross-site request forgery.
- Cross-site scripting (XSS)
  > XSS injects a script into the target site's own pages so that other users' browsers run it. Here the hidden code sat on an unrelated site and sent a forged request to Kodiak's portal.
- Replay attack
  > A replay attack captures a valid message and sends it again later. This request was new, created by the hidden code and sent by the customer's browser.

Cross-site request forgery rides on a session the user already has. The hidden code makes the browser send a request to a site where the user is signed in, and the site, seeing a valid session, carries it out. The attacker never needs the password or the session token, which is what separates it from session hijacking.

```drawing
id: FIG-ISC-00712
# The browser vouches for a request it was tricked into
text: Another tab: Hidden code asks for a change. The customer's browser: Adds the session cookie. Kodiak's portal: Sees a valid session and obeys.
cards h=190
- ![monitor] Another tab ;; Hidden code asks for a change
- ![laptop] The customer's browser ;; __Adds the session cookie__
- ![servers] Kodiak's portal ;; Sees a valid session and obeys
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00461">

A Grizzly Inc. engineer's program sends design files to a server he controls by hiding them in the timing between his workstation's ordinary network messages. The company's data loss prevention tool, which inspects email attachments and file uploads, finds nothing. Which of the following techniques did the engineer use?

- Mobile code
  > Mobile code is code downloaded from a remote source and run on a user's device. The engineer wrote and ran his own program to send data out.
- Race condition
  > A race condition exploits the gap between when a system checks a condition and when it acts on it. Timing matters here only as a way to carry the data.
- Return-oriented programming
  > Return-oriented programming chains pieces of code already in memory to get around defenses against injected code. Nothing here involves running code in another program's memory.
- [o] Covert channel
  > Moving information through a path not meant for communication, here the timing of ordinary network traffic, in violation of security policy is a covert channel.

A covert channel hides information in something that is not meant to carry it, such as timing patterns, so the transfer does not look like a transfer at all. That is why the data loss prevention tool, which inspects attachments and uploads, saw nothing. Covert channels are used for undetected data exfiltration, often by insiders like this engineer.

```drawing
id: FIG-ISC-00713
# The messages are ordinary, and the gaps carry the secret
text: A row of ordinary network messages with short and long gaps between them. A short gap stands for 0 and a long one for 1, so the timing spells out 0, 1, 1, 0, 1, 0, 0, 1, and no message holds anything to inspect.
svg h=230
<path d="M40 110H1560" stroke="var(--line)" stroke-width="4" fill="none" />
<text class="ax" x="28" y="40">Messages with nothing to hide</text>
<circle cx="40" cy="110" r="16" fill="var(--text)" /><circle cx="160" cy="110" r="16" fill="var(--text)" /><circle cx="420" cy="110" r="16" fill="var(--text)" /><circle cx="680" cy="110" r="16" fill="var(--text)" /><circle cx="800" cy="110" r="16" fill="var(--text)" /><circle cx="1060" cy="110" r="16" fill="var(--text)" /><circle cx="1180" cy="110" r="16" fill="var(--text)" /><circle cx="1300" cy="110" r="16" fill="var(--text)" /><circle cx="1560" cy="110" r="16" fill="var(--text)" />
<text x="100" y="190" text-anchor="middle" fill="var(--green-text)">0</text><text x="290" y="190" text-anchor="middle" fill="var(--green-text)">1</text><text x="550" y="190" text-anchor="middle" fill="var(--green-text)">1</text><text x="740" y="190" text-anchor="middle" fill="var(--green-text)">0</text><text x="930" y="190" text-anchor="middle" fill="var(--green-text)">1</text><text x="1120" y="190" text-anchor="middle" fill="var(--green-text)">0</text><text x="1240" y="190" text-anchor="middle" fill="var(--green-text)">0</text><text x="1430" y="190" text-anchor="middle" fill="var(--green-text)">1</text>
[phone]
svg h=230 w=760
<path d="M20 110H740" stroke="var(--line)" stroke-width="4" fill="none" />
<text class="ax" x="8" y="40">Messages with nothing to hide</text>
<circle cx="20" cy="110" r="14" fill="var(--text)" /><circle cx="75" cy="110" r="14" fill="var(--text)" /><circle cx="200" cy="110" r="14" fill="var(--text)" /><circle cx="325" cy="110" r="14" fill="var(--text)" /><circle cx="380" cy="110" r="14" fill="var(--text)" /><circle cx="505" cy="110" r="14" fill="var(--text)" /><circle cx="560" cy="110" r="14" fill="var(--text)" /><circle cx="615" cy="110" r="14" fill="var(--text)" /><circle cx="740" cy="110" r="14" fill="var(--text)" />
<text x="47" y="190" text-anchor="middle" fill="var(--green-text)">0</text><text x="137" y="190" text-anchor="middle" fill="var(--green-text)">1</text><text x="262" y="190" text-anchor="middle" fill="var(--green-text)">1</text><text x="352" y="190" text-anchor="middle" fill="var(--green-text)">0</text><text x="442" y="190" text-anchor="middle" fill="var(--green-text)">1</text><text x="532" y="190" text-anchor="middle" fill="var(--green-text)">0</text><text x="587" y="190" text-anchor="middle" fill="var(--green-text)">0</text><text x="677" y="190" text-anchor="middle" fill="var(--green-text)">1</text>
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00462">

From a Bear Co. workstation compromised by a phishing email, an attacker scans the network and uses a captured password to sign in to the payroll database server, which shares a network with every workstation. Which stage of a cyber-attack is this, and which control would best limit the damage, respectively?

- [o] Network exploitation; segmentation that limits which systems can reach each other
  > Moving through the network from the first foothold to other systems and the data the attacker wants is network exploitation. Segmentation would have kept the workstation from reaching the payroll server at all.
- Escalation of privileges; segmentation that limits which systems can reach each other
  > Escalation is moving from ordinary to administrator rights. The attacker here is moving across the network to another system.
- Gaining access; filtering of incoming email
  > Gaining access happened earlier, with the phishing email. Filtering might have stopped that, but the question asks about the stage now under way.
- Covering tracks; forwarding logs to a central server
  > Covering tracks is deleting or altering evidence. Nothing suggests the attacker has touched the logs yet.

The phishing email was gaining access; scanning and moving to the payroll server is network exploitation, often called lateral movement. On a flat network every workstation can reach every server, so one compromised workstation reaches everything. Segmentation, with firewall rules that let only the systems that need the payroll server reach it, limits how far an attacker can move from a single foothold.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00463">

An attacker phishes the password of Polar Inc.'s cloud administrator, signs in to the provider's management console with it, and deletes Polar's virtual servers. Which cloud risk does this illustrate, and is the attacker an internal or external threat agent, respectively?

- Account hijacking; internal
  > The risk is right, but the attacker only used the administrator's stolen password and never had authorized access to Polar.
- Insecure APIs; external
  > The attacker is external, but insecure APIs are management interfaces with flaws an attacker can exploit. This attacker signed in normally with a stolen password.
- [o] Account hijacking; external
  > Stolen cloud administrator credentials that give an attacker control of the environment are account hijacking, and a person using a stolen password is an external threat.
- Provider insiders; internal
  > Provider insiders are the cloud provider's own staff. This attacker is an outsider who phished Polar's administrator.

Account hijacking is the cloud risk of stolen administrator credentials, which can give an attacker control of the whole environment. The internal or external label follows the person, not the account, so an outsider using the administrator's password is external. Multi-factor authentication on administrator accounts is the main control.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00464">

A Kodiak Corp. sales representative leaves her company smartphone in a taxi. The phone holds customer price lists she downloaded and is signed in to Kodiak's email. Kodiak's office network is divided into segments, and all of its laptops use an always-on VPN. Which of the following controls would best protect the data on the phone?

- Network segmentation that isolates the sales team's systems
  > Segmentation limits what devices on the network can reach. It does nothing for data stored on a phone that is no longer in Kodiak's hands.
- An always-on VPN required on the phone
  > A VPN encrypts traffic between the phone and Kodiak. It does not protect data stored on the phone or close the email session already open on it.
- Detection of jailbroken or rooted phones
  > Jailbreak detection finds phones whose built-in protections have been removed. The risk here is loss, not a tampered phone.
- [o] Mobile device management with encryption and remote wipe
  > Encryption keeps the stored data unreadable without the passcode, and remote wipe lets Kodiak erase the phone and its email access once the loss is reported.

Loss or theft is one of the main mobile risks: a lost phone can expose stored data and apps that are still signed in. The controls for mobile devices are mobile device management, encryption, and remote wipe. Segmentation and a VPN protect the network and traffic, not the data sitting on a phone in a taxi.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00465">

In designing an expense system, Polar Inc. finds that an employee without administrator rights can open the administration page by typing its address and create user accounts there. Every action is logged under the employee's own user ID. Using STRIDE, in which category does this threat belong?

- Spoofing
  > Spoofing is pretending to be another user or system. The employee acts under his own user ID.
- [o] Elevation of privilege
  > Gaining rights that were never granted, here the administrator's power to create accounts, is elevation of privilege. It defeats authorization.
- Information disclosure
  > Information disclosure exposes data to people who should not see it. The threat here is that an ordinary user can take administrator actions.
- Repudiation
  > Repudiation is denying an action when the system cannot prove otherwise. Every action here is logged under the employee's own ID.

Each STRIDE category defeats a security property. Elevation of privilege, gaining rights that were never granted, defeats authorization. Here the system checks that the user is signed in but not whether the user may open the administration page, so the fix is to check the user's rights on every administrative request.

```drawing
id: FIG-ISC-00714
# The system asks the first question and skips the second
text: Questions in order. Signed in? If no: Sign-in page. Allowed on this page? If no: Never checked. At the end: Administration page.
stairs
- Signed in? | No > Sign-in page
- Allowed on // this page? | No > __Never checked__
- (end) Administration // page
```

</MultipleChoice>
