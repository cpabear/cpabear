---
uid: isc-nist-cis-and-cobit
description: "The NIST CSF, NIST Privacy Framework, NIST SP 800-53, CIS Controls v8.1, and COBIT 2019. Free ISC chapter with practice questions."
---

# NIST, CIS, and COBIT Frameworks

<Picture name="privacy-shredder-vault" />

Laws such as HIPAA and the GDPR say what an organization must protect, but they say little about how to organize the work. That is the job of frameworks: published structures that an organization adopts to decide what its security and privacy program should achieve, which controls to put in place, and how its board and management should govern technology. Most are voluntary, yet they are everywhere in practice. A CISO's report to the board, a company's security policies, and the control lists that auditors test all tend to speak their language, so a CPA who advises on or tests a security program needs to recognize them.

This chapter covers the five frameworks in the ISC References. It continues [HIPAA, GDPR, and PCI DSS](./regulations-standards-and-frameworks.md), which covers the two laws and the industry standard and has an overview table of all eight sources. Like those three, the frameworks are tested only from the sections of each source listed in the blueprint References, and the chapter serves five blueprint tasks, each at the **Remembering and Understanding** level:

- "Recall the three parts of the NIST CSF (Core, Tiers, Organizational Profiles)."
- "Recall the three parts of the NIST Privacy Framework (Framework Core, Framework Profiles, Framework Implementation Tiers)."
- "Recall the purpose, applicability, target audience and organizational responsibilities of NIST SP 800-53."
- "Recall the overview of each CIS Control."
- "Recall the governance system principles, governance framework principles and the components of a governance system according to COBIT 2019."

The chapter takes the three NIST publications first: the Cybersecurity Framework, the Privacy Framework, and the SP 800-53 control catalog. It then covers the CIS Controls and COBIT 2019, shows how the five fit together, and closes with a summary and practice questions. The controls these frameworks call for come back in [Mitigation](../security/mitigation.md), which explains how they prevent, detect, and correct attacks.

---

## NIST Cybersecurity Framework (CSF) {/* #nist-cybersecurity-framework-csf */}

<Picture name="law-scale" />

The **NIST Cybersecurity Framework (CSF)**, published by the National Institute of Standards and Technology, is a voluntary, risk-based framework for managing cybersecurity risk. The current version, **CSF 2.0**, was released in February 2024. It broadened the framework's audience from critical infrastructure to organizations of every size and sector, and it added a sixth function, Govern. The framework has three parts:

| Part | What It Is |
|---|---|
| **CSF Core** | A taxonomy of cybersecurity outcomes, organized into Functions, then Categories, then Subcategories |
| **CSF Tiers** | Four levels describing how rigorous an organization's cybersecurity risk governance and management practices are |
| **CSF Organizational Profiles** | Descriptions of an organization's current or target cybersecurity posture in terms of Core outcomes |

<MultipleChoice id="MCQ-ISC-00383">

Grizzly Inc. manages its cybersecurity risk with NIST CSF 2.0, and it uses the CIS Controls to choose specific safeguards. Its audit committee asks the CISO to describe how the CSF itself is put together, and the CISO says the framework has three parts. Which of the following lists names the three parts of NIST CSF 2.0?

- Core, Implementation Groups, and Organizational Profiles
  > Implementation Groups (IG1, IG2, and IG3) belong to the CIS Controls, which Grizzly also uses. The CSF's middle part is its Tiers.
- [o] Core, Tiers, and Organizational Profiles
  > The CSF has three parts: the Core of cybersecurity outcomes, the Tiers that describe how rigorous an organization's practices are, and the Organizational Profiles that describe its current or target posture.
- Functions, Categories, and Subcategories
  > These are the three levels into which the Core organizes its outcomes. They describe one part of the framework, the Core, not the three parts.
- Control families, controls, and control enhancements
  > This is how NIST SP 800-53 organizes its control catalog. The CSF describes outcomes rather than listing controls.

NIST CSF 2.0 has three parts. The CSF Core is a taxonomy of cybersecurity outcomes, organized into Functions, then Categories, then Subcategories. The CSF Tiers are four levels describing how rigorous an organization's cybersecurity risk governance and management practices are. The CSF Organizational Profiles describe an organization's current or target posture in terms of the Core's outcomes. Implementation Groups come from the CIS Controls, and control families and enhancements come from SP 800-53.

</MultipleChoice>

### The Core: Six Functions {/* #the-core-six-functions */}

| Function | Outcome | Example Categories |
|---|---|---|
| **Govern (GV)** | The organization's cybersecurity risk management strategy, expectations, and policy are established, communicated, and monitored | Organizational context, risk management strategy, roles and responsibilities, policy, oversight, supply chain risk management |
| **Identify (ID)** | The organization's current cybersecurity risks are understood | Asset management, risk assessment, improvement |
| **Protect (PR)** | Safeguards to manage cybersecurity risks are used | Identity management, authentication, and access control; awareness and training; data security; platform security; infrastructure resilience |
| **Detect (DE)** | Possible attacks and compromises are found and analyzed | Continuous monitoring, adverse event analysis |
| **Respond (RS)** | Actions regarding a detected incident are taken | Incident management, analysis, reporting and communication, mitigation |
| **Recover (RC)** | Assets and operations affected by an incident are restored | Recovery plan execution, recovery communication |

<Picture name="board" />

The functions are meant to operate at the same time and continuously, not in sequence. Govern sits at the center, informing how the organization carries out the other five. Govern also took over activities that CSF 1.1 had placed under Identify, including risk management strategy and **cybersecurity supply chain risk management**: setting the cybersecurity requirements suppliers must meet, assessing suppliers before entering into a relationship, and monitoring them for as long as it lasts.

CSF 2.0 also gathered improvement into one place. Identify now includes an **Improvement** Category: improvements to the organization's cybersecurity risk management processes, procedures, and activities are identified across all six Functions, from evaluations, from security tests and exercises, and from lessons learned after incidents. CSF 1.1 had listed improvements separately under Respond and under Recover.

```drawing
# NIST CSF 2.0 Core: Govern informs five concurrent cybersecurity Functions
text: Architecture of the six NIST CSF 2.0 Core Functions. Across the top sits Govern (GV), added in CSF 2.0, which establishes strategy, policy, roles, oversight, and cybersecurity supply chain risk management and continuously informs the other five Functions. Below Govern, five Functions operate concurrently rather than in sequence: Identify (ID, covering asset management, risk assessment, and Improvement), Protect (PR, safeguards such as access control, training, and data security), Detect (DE, continuous monitoring and adverse event analysis), Respond (RS, incident handling, mitigation, and reporting), and Recover (RC, restoring assets and operations and recovery communication).
svg h=564
<rect x="4" y="4" width="1672" height="162" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<icon name="compass" x="62" y="30" size="54" class="green" />
<text x="110" y="68" font-weight="500">Govern (GV) - added in CSF 2.0</text>
<text class="sm" x="110" y="114" fill="var(--on-tint)">Strategy, policy, roles, oversight, and supply chain risk management</text>
<text class="sm" x="110" y="150" font-weight="500">Sits at the center and informs every other Function continuously</text>
<path d="M164 170V218M154 206L164 218L174 206" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<path d="M502 170V218M492 206L502 218L512 206" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<path d="M840 170V218M830 206L840 218L850 206" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<path d="M1178 170V218M1168 206L1178 218L1188 206" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<path d="M1516 170V218M1506 206L1516 218L1526 206" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="4" y="226" width="320" height="248" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="search" x="164" y="250" size="46" />
<text x="164" y="336" text-anchor="middle" font-weight="500">Identify (ID)</text>
<text class="ax sm" x="164" y="382" text-anchor="middle">Asset inventory,</text>
<text class="ax sm" x="164" y="420" text-anchor="middle">risk assessment,</text>
<text class="sm" x="164" y="458" text-anchor="middle" fill="var(--green-text)" font-weight="500">Improvement</text>
<rect x="342" y="226" width="320" height="248" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="shield" x="502" y="250" size="46" />
<text x="502" y="336" text-anchor="middle" font-weight="500">Protect (PR)</text>
<text class="ax sm" x="502" y="382" text-anchor="middle">Access control,</text>
<text class="ax sm" x="502" y="420" text-anchor="middle">training, data,</text>
<text class="ax sm" x="502" y="458" text-anchor="middle">platform security</text>
<rect x="680" y="226" width="320" height="248" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="eye" x="840" y="250" size="46" />
<text x="840" y="336" text-anchor="middle" font-weight="500">Detect (DE)</text>
<text class="ax sm" x="840" y="382" text-anchor="middle">Continuous</text>
<text class="ax sm" x="840" y="420" text-anchor="middle">monitoring and</text>
<text class="ax sm" x="840" y="458" text-anchor="middle">event analysis</text>
<rect x="1018" y="226" width="320" height="248" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="zap" x="1178" y="250" size="46" />
<text x="1178" y="336" text-anchor="middle" font-weight="500">Respond (RS)</text>
<text class="ax sm" x="1178" y="382" text-anchor="middle">Containment,</text>
<text class="ax sm" x="1178" y="420" text-anchor="middle">mitigation, and</text>
<text class="ax sm" x="1178" y="458" text-anchor="middle">incident reporting</text>
<rect x="1356" y="226" width="320" height="248" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<icon name="rotate-ccw" x="1516" y="250" size="46" />
<text x="1516" y="336" text-anchor="middle" font-weight="500">Recover (RC)</text>
<text class="ax sm" x="1516" y="382" text-anchor="middle">Backup restore,</text>
<text class="ax sm" x="1516" y="420" text-anchor="middle">recovery plan,</text>
<text class="ax sm" x="1516" y="458" text-anchor="middle">communication</text>
<rect x="4" y="496" width="1672" height="62" rx="10" fill="var(--building)" />
<text class="sm" x="840" y="538" text-anchor="middle">All six Functions operate concurrently and continuously, not in sequence (G-I-P-D-R-R)</text>
[phone]
svg h=1040 w=760
<rect x="4" y="4" width="752" height="194" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="28" y="56" font-weight="500">Govern (GV) - added in CSF 2.0</text>
<text class="sm" x="28" y="106" fill="var(--on-tint)">Strategy, policy, roles, oversight, and</text>
<text class="sm" x="28" y="146" fill="var(--on-tint)">supply chain risk; informs all five below</text>
<path d="M380 202V238M368 226L380 238L392 226" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="4" y="248" width="752" height="122" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="296" font-weight="500">Identify (ID)</text>
<text class="ax sm" x="28" y="344">Assets, risk assessment, and Improvement</text>
<rect x="4" y="388" width="752" height="122" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="436" font-weight="500">Protect (PR)</text>
<text class="ax sm" x="28" y="484">Access control, training, data security</text>
<rect x="4" y="528" width="752" height="122" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="576" font-weight="500">Detect (DE)</text>
<text class="ax sm" x="28" y="624">Continuous monitoring and event analysis</text>
<rect x="4" y="668" width="752" height="122" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="716" font-weight="500">Respond (RS)</text>
<text class="ax sm" x="28" y="764">Containment, mitigation, reporting</text>
<rect x="4" y="808" width="752" height="122" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="856" font-weight="500">Recover (RC)</text>
<text class="ax sm" x="28" y="904">Restore operations and communicate</text>
<rect x="4" y="950" width="752" height="82" rx="10" fill="var(--building)" />
<text class="sm" x="380" y="1002" text-anchor="middle">All 6 run concurrently (not in sequence)</text>
```

:::tip[Exam Tip]

**Govern** is new in CSF 2.0; earlier versions had five functions. A simple way to remember the six is **G-I-P-D-R-R**: Govern, Identify, Protect, Detect, Respond, Recover.

:::

<MultipleChoice id="MCQ-ISC-00384">

Polar Inc. uses NIST CSF 2.0. Its board sets the cybersecurity requirements that suppliers must meet, and management builds a program that assesses each supplier before Polar signs a contract and monitors the supplier's cybersecurity for as long as the contract lasts. Under CSF 2.0, which Function includes these cybersecurity supply chain risk management activities?

- [o] Govern
  > CSF 2.0 places cybersecurity supply chain risk management in Govern, alongside organizational context, risk management strategy, roles, policy, and oversight.
- Identify
  > CSF 1.1 put supply chain risk management under Identify. CSF 2.0 moved it to the new Govern Function, so this answer reflects the earlier version.
- Protect
  > Protect covers safeguards such as access control, awareness and training, and data security. Setting requirements for suppliers and overseeing their risk is a governance activity.
- Detect
  > Detect covers finding and analyzing possible attacks, as through continuous monitoring of networks and systems. Monitoring a supplier's cybersecurity over a contract is part of supply chain risk management, which sits in Govern.

CSF 2.0 added Govern as a sixth Function and gathered into it the activities that set direction for the cybersecurity program: organizational context, risk management strategy, roles and responsibilities, policy, oversight, and cybersecurity supply chain risk management. Setting supplier requirements, assessing suppliers before contracting, and monitoring them over the relationship all belong to that last Category.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00385">

Bear Co. uses NIST CSF 2.0. After its team disconnects servers infected with ransomware to stop the spread and restores its systems from backups, a lessons-learned review identifies improvements to asset tracking, access, and incident handling. Which Functions include the Categories for identifying the improvements and for disconnecting the servers, respectively?

- Govern; Respond
  > Disconnecting the servers is incident mitigation, under Respond. But identifying improvements across all Functions is the Improvement Category, which sits in Identify, not in Govern's strategy, policy, and oversight.
- [o] Identify; Respond
  > CSF 2.0 places the Improvement Category in Identify, and containing an incident to stop its spread is incident mitigation, under Respond.
- Identify; Recover
  > The improvements belong in Identify, but disconnecting infected servers contains the incident, which is Respond. Recover covers executing the recovery plan, such as the restore from backups, and communicating during recovery.
- Respond; Respond
  > Containment is Respond, but improvement is not. CSF 1.1 listed improvements under Respond and Recover; CSF 2.0 moved them into a single Category in Identify.

CSF 2.0 gathered improvement into one Category under Identify, alongside asset management and risk assessment. Bear's lessons reach beyond incident handling to asset tracking and access control, which is why the framework places improvement where the organization understands its risks rather than inside Respond or Recover, as CSF 1.1 did. Containing the attack is a Respond activity (incident mitigation), and restoring from backups is Recover.

</MultipleChoice>

### Tiers {/* #tiers */}

| Tier | Name | Characteristics |
|---|---|---|
| **1** | Partial | Ad hoc and reactive; limited awareness of cybersecurity risk |
| **2** | Risk Informed | Practices are approved by management but may not be set as organization-wide policy |
| **3** | Repeatable | Practices are formally approved, expressed as policy, and updated regularly |
| **4** | Adaptive | Practices adapt based on lessons learned and predictive indicators; continuous improvement |

Tiers describe the maturity of the organization's approach, not a score to maximize; an organization picks the Tier that fits its risks and resources.

<MultipleChoice id="MCQ-ISC-00386">

Kodiak Partners' cybersecurity risk management practices are formally approved and expressed as organization-wide policy. Each year, Kodiak reviews and updates them to reflect changes in its business, the threats it faces, and its technology. Its board would like the company to reach the highest Tier within three years. Which of the following NIST CSF 2.0 Tiers best describes Kodiak's current practices?

- Tier 1, Partial
  > Tier 1 describes ad hoc, reactive practices with limited awareness of cybersecurity risk. Kodiak's practices are formal, approved policy.
- Tier 2, Risk Informed
  > At Tier 2, practices are approved by management but may not be established as organization-wide policy. Kodiak's practices are organization-wide policy.
- [o] Tier 3, Repeatable
  > At Tier 3, practices are formally approved, expressed as policy, and updated regularly as business needs, threats, and technology change, which matches Kodiak.
- Tier 4, Adaptive
  > Tier 4 is the board's goal, not the current state. It calls for practices that adapt continuously based on lessons learned and predictive indicators, not an annual update.

The CSF Tiers describe how rigorous an organization's cybersecurity risk governance and management practices are. Formal approval, organization-wide policy, and regular updates mark Tier 3, Repeatable. Tier 4, Adaptive, goes further: the organization continuously improves its practices using lessons learned and predictive indicators. Tiers are not scores to maximize, so the board's goal says nothing about where Kodiak stands today.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00387">

Panda Industries, a regional distributor with a small IT staff and a modest budget, is at Tier 2, Risk Informed, under NIST CSF 2.0. A consultant says any organization using the CSF that has not reached Tier 4, Adaptive, is failing to meet it. Which of the following is the best response?

- The consultant is right: the CSF requires every organization to reach Tier 4
  > The CSF is voluntary, and its Tiers are not a compliance level. Reading Tier 4 as a requirement treats the Tiers as a score to maximize.
- Tier 4 would mean Panda achieves every outcome in the CSF Core
  > Which Core outcomes Panda achieves is what its Organizational Profiles describe. Tiers describe how rigorous its risk governance and management practices are.
- Tiers apply only to critical infrastructure, so Panda need not pick one
  > CSF 2.0 broadened the framework's audience from critical infrastructure to organizations of every size and sector, so its Tiers apply to Panda too.
- [o] Panda should pick the Tier that fits its risks and resources
  > Tiers describe the maturity of an organization's approach, not a score to maximize, and each organization picks the Tier that suits its risks and resources.

The CSF Tiers run from Tier 1, Partial, to Tier 4, Adaptive, and describe how rigorous an organization's cybersecurity risk governance and management practices are. They are not grades. A small distributor may reasonably aim for Tier 3, Repeatable, if formal, regularly updated policies match its risks and budget, while an organization facing greater risks may need the continuous, predictive practices of Tier 4. The Tier says nothing about which Core outcomes Panda achieves; that is the job of its Profiles.

</MultipleChoice>

#### Supplier Risk and Information Sharing Across the Tiers {/* #supplier-risk-and-information-sharing-across-the-tiers */}

<Picture name="plan" />

The Tier table above sums up each Tier in a phrase. CSF 2.0 describes each one more fully, along two lines: cybersecurity risk **governance**, which is how the organization sets and applies its risk strategy and priorities (the work of Govern), and cybersecurity risk **management**, which is how it carries out the other five Functions. Two parts of the management description change in ways that are easy to observe, so they help place an organization on the scale: how it shares cybersecurity information internally, and how it handles the risks that come from its suppliers and from the products and services it buys.

| Tier | Sharing Cybersecurity Information | Supplier Risk |
|---|---|---|
| **1 Partial** | May have no process for sharing it within the organization | Generally unaware of the risks its suppliers bring |
| **2 Risk Informed** | Shared informally | Aware of supplier risks but does not act on them consistently or formally |
| **3 Repeatable** | Routinely shared throughout the organization | Acts on them formally, through written agreements that set baseline requirements, governance bodies such as risk councils, and policies it monitors |
| **4 Adaptive** | Constantly shared throughout the organization and with authorized third parties | Uses real-time or near real-time information to understand and act on them consistently |

For example, Polar Inc.'s IT staff pass threat news to other departments in occasional emails, and Polar knows its cloud host could expose it to attack, but no contract says what the host must do. On these two lines Polar is at Tier 2. Once it writes security requirements into its supplier contracts, has a risk council review its key suppliers, and sends threat reports to every department on a regular schedule, it reaches Tier 3.

```drawing
# NIST CSF 2.0 Implementation Tiers: from Partial (1) to Adaptive (4)
text: Four ascending steps showing the NIST CSF 2.0 Implementation Tiers. Tier 1 (Partial) is ad hoc and reactive, with no process for internal sharing and little awareness of supplier risks. Tier 2 (Risk Informed) has management-approved practices that are not yet organization-wide policy, informal sharing, and awareness of supplier risk without formal rules, where Polar Inc. starts. Tier 3 (Repeatable, highlighted green) has formal organization-wide policies updated regularly, routine sharing across the organization, and written supplier requirements monitored by a risk council, where Polar moves. Tier 4 (Adaptive) continuously adapts using predictive indicators, real-time supplier information, and constant sharing internally and with authorized third parties. Tiers are not grades; an organization chooses the Tier that fits its risks and resources.
svg h=564
<rect x="4" y="8" width="820" height="122" rx="10" fill="var(--track)" />
<text class="sm" x="28" y="58" font-weight="500">Tiers measure practice rigor, not Core outcomes</text>
<text class="ax sm" x="28" y="102">Pick the Tier that fits risks and resources (not a score)</text>
<text x="16" y="294" font-weight="500">Tier 1: Partial</text>
<text class="ax sm" x="16" y="334">Ad hoc and reactive</text>
<rect x="4" y="352" width="404" height="204" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text class="ax sm" x="26" y="404">No sharing process;</text>
<text class="ax sm" x="26" y="446">generally unaware of</text>
<text class="ax sm" x="26" y="488">supplier risks</text>
<text x="438" y="214" font-weight="500">Tier 2: Risk Informed</text>
<text class="ax sm" x="438" y="254">Approved, not yet policy</text>
<rect x="426" y="272" width="404" height="284" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text class="ax sm" x="448" y="324">Informal sharing;</text>
<text class="ax sm" x="448" y="366">aware of supplier risks</text>
<text class="ax sm" x="448" y="408">without formal action</text>
<text class="sm" x="448" y="512" font-weight="500">Polar Inc. starts here</text>
<text x="860" y="134" font-weight="500" fill="var(--green-text)">Tier 3: Repeatable</text>
<text class="ax sm" x="860" y="174">Formal policy, updated</text>
<rect x="848" y="192" width="404" height="364" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text class="sm" x="870" y="244" fill="var(--on-tint)">Routine sharing across</text>
<text class="sm" x="870" y="286" fill="var(--on-tint)">the organization;</text>
<text class="sm" x="870" y="338" fill="var(--on-tint)">written supplier rules</text>
<text class="sm" x="870" y="380" fill="var(--on-tint)">and risk council review</text>
<text class="sm" x="870" y="512" font-weight="500">Polar reaches Tier 3</text>
<text x="1282" y="54" font-weight="500">Tier 4: Adaptive</text>
<text class="ax sm" x="1282" y="94">Continuous, predictive</text>
<rect x="1270" y="112" width="406" height="444" rx="10" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text class="ax sm" x="1292" y="164">Constant internal and</text>
<text class="ax sm" x="1292" y="206">authorized third-party</text>
<text class="ax sm" x="1292" y="248">information sharing;</text>
<text class="ax sm" x="1292" y="302">near real-time supplier</text>
<text class="ax sm" x="1292" y="344">risk monitoring and</text>
<text class="ax sm" x="1292" y="386">lessons-learned updates</text>
[phone]
svg h=880 w=760
<rect x="4" y="8" width="752" height="100" rx="10" fill="var(--track)" />
<text class="sm" x="24" y="52" font-weight="500">Pick the Tier that fits risks and resources</text>
<text class="ax sm" x="24" y="90">Measures practice rigor, not Core outcomes</text>
<rect x="4" y="130" width="540" height="162" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="24" y="180" font-weight="500">Tier 1: Partial</text>
<text class="ax sm" x="24" y="226">Ad hoc and reactive; no sharing</text>
<text class="ax sm" x="24" y="266">process; unaware of supplier risks</text>
<rect x="4" y="312" width="610" height="162" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="24" y="362" font-weight="500">Tier 2: Risk Informed</text>
<text class="ax sm" x="24" y="408">Approved but not org-wide policy;</text>
<text class="ax sm" x="24" y="448">informal sharing (Polar starts here)</text>
<rect x="4" y="494" width="680" height="174" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="24" y="544" font-weight="500">Tier 3: Repeatable</text>
<text class="sm" x="24" y="590" fill="var(--on-tint)">Formal policy, routine sharing, written</text>
<text class="sm" x="24" y="632" fill="var(--on-tint)">supplier rules and council (Polar's goal)</text>
<rect x="4" y="688" width="752" height="182" rx="10" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text x="24" y="738" font-weight="500">Tier 4: Adaptive</text>
<text class="ax sm" x="24" y="784">Continuous adaptation with predictive data,</text>
<text class="ax sm" x="24" y="826">real-time supplier alerts, third-party sharing</text>
```

<MultipleChoice id="MCQ-ISC-00388">

Grizzly Inc. sets baseline security requirements for key suppliers in written agreements, acts on near real-time alerts about them, and constantly shares cybersecurity information internally and with an authorized industry group. Its Current Profile shows gaps in the Recover Function. Which NIST CSF 2.0 Tier best describes its supplier risk and information sharing practices?

- Tier 1, Partial
  > At Tier 1 an organization is generally unaware of its supplier risks and may have no process for sharing cybersecurity information. Grizzly tracks and acts on supplier risks continuously.
- Tier 2, Risk Informed
  > At Tier 2 an organization is aware of supplier risks but does not act on them consistently or formally, and it shares information informally. Grizzly acts formally and shares constantly.
- Tier 3, Repeatable
  > Written agreements that set baseline requirements are a Tier 3 practice, but Grizzly goes further. Near real-time supplier information and sharing with authorized third parties mark Tier 4.
- [o] Tier 4, Adaptive
  > At Tier 4 an organization uses real-time or near real-time information to act on supplier risks and shares cybersecurity information constantly, inside the organization and with authorized third parties.

CSF 2.0 describes each Tier's risk management practices, including how the organization shares cybersecurity information and how it handles the risks its suppliers bring. Grizzly's written agreements would be enough for Tier 3, but its near real-time view of its suppliers and its constant sharing with an authorized outside group are the marks of Tier 4, Adaptive. The gaps in Recover do not change the answer: they describe which outcomes Grizzly achieves, which is the job of its Profile, not its Tier.

</MultipleChoice>

### Organizational Profiles {/* #organizational-profiles */}

<Picture name="checklist" />

A **Current Profile** describes the Core outcomes an organization is achieving now. A **Target Profile** describes the outcomes it wants to achieve. The gap between them becomes the action plan. CSF 2.0 also describes **Community Profiles**, shared baselines that a sector or other group develops for organizations with similar needs.

<MultipleChoice id="MCQ-ISC-00389">

Kodiak Partners has used NIST CSF 2.0 to describe the cybersecurity outcomes it achieves today. Its board wants a description of the outcomes it should achieve within two years, to plan how to close the gaps. Kodiak's industry association publishes a baseline of outcomes for its sector. What should Kodiak prepare?

- A Current Profile
  > A Current Profile describes the outcomes Kodiak achieves now, which it has already done. The board wants the outcomes Kodiak should achieve.
- A Community Profile
  > A Community Profile is a shared baseline that a sector group develops, like the association's. Kodiak can draw on it, but the board wants Kodiak's own goals.
- A Tier 4, Adaptive, rating
  > Tiers describe how rigorous Kodiak's risk management practices are, not which outcomes it achieves. A higher Tier would not show which gaps to close.
- [o] A Target Profile
  > A Target Profile describes the outcomes an organization wants to achieve. Comparing it with the Current Profile shows the gaps, which become the action plan.

Organizational Profiles describe an organization's cybersecurity posture in terms of the Core's outcomes: the Current Profile shows what it achieves now and the Target Profile what it wants to achieve. The gap between them drives the action plan. Tiers answer a different question, how rigorous the organization's practices are, so a Tier rating cannot stand in for a Profile. A Community Profile can be a useful starting point for the Target Profile, but it is a sector's shared baseline, not Kodiak's own goal.

</MultipleChoice>

#### Creating and Using a Profile {/* #creating-and-using-a-profile */}

CSF 2.0 sets out five steps for creating and using an Organizational Profile:

1. **Scope the Profile.** Document the high-level facts and assumptions it rests on. A Profile can cover the whole organization or only part of it, such as one division or a set of systems, so an organization may keep several Profiles, each with its own scope.
2. **Gather the information needed to prepare it,** such as policies, risk management priorities and resources, enterprise risk profiles, business impact analyses, the cybersecurity requirements and standards the organization follows, and its practices and tools.
3. **Create the Profile.** Decide what information to record for each selected CSF outcome, and document it: current practices for the Current Profile, and desired outcomes and practices for the Target Profile.
4. **Analyze the gaps and create an action plan.** Compare the Current and Target Profiles and develop a prioritized plan for closing the differences, such as a risk register or a plan of action and milestones.
5. **Implement the action plan and update the Profile.** Carry out the plan to move toward the Target Profile, and update the Profile as the work proceeds.

<Picture name="customer-cards" />

Because cybersecurity risk management never ends, an organization repeats the steps as needed. For example, Bear Co. scopes a Profile to its online store, gathers the store's policies and business impact analysis, and documents its current and target outcomes. The comparison shows that customer data is backed up but restores have never been tested, so the action plan assigns quarterly restore tests to the IT manager, with a deadline. Once the tests are running, Bear updates its Current Profile, and the next gap analysis starts from there.

```drawing
# Current Profile vs. Target Profile: gaps across CSF Functions drive the action plan
text: Horizontal gap bars comparing Bear Co.'s illustrative Current Profile with its Target Profile across all six NIST CSF 2.0 Functions. Gray bars show current outcomes achieved, green bars show the gap to each Function's Target Profile marker, and Recover has the widest gap because backups are not yet tested for restoration. The bottom strip summarizes the five steps to build and use a Profile: scope, gather information, create Current and Target Profiles, analyze gaps into a prioritized action plan, and implement and update.
svg h=610
<rect x="260" y="10" width="32" height="24" rx="4" fill="var(--road)" />
<text class="ax sm" x="306" y="34">Current Profile (achieved now)</text>
<rect x="820" y="10" width="32" height="24" rx="4" fill="var(--green)" />
<text class="sm" x="866" y="34" font-weight="500">Gap to Target Profile (action plan)</text>
<text x="0" y="104" font-weight="500">Govern (GV)</text>
<bar x="260" y="68" width="680" height="44" class="gray" />
<bar x="948" y="68" width="140" height="44" class="hatch" />
<path d="M1092 60V120" stroke="var(--text)" stroke-width="4" />
<text class="ax sm" x="1116" y="102">Small policy gap</text>
<text x="0" y="176" font-weight="500">Identify (ID)</text>
<bar x="260" y="140" width="650" height="44" class="gray" />
<bar x="918" y="140" width="130" height="44" class="hatch" />
<path d="M1052 132V192" stroke="var(--text)" stroke-width="4" />
<text class="ax sm" x="1076" y="174">Asset inventory update</text>
<text x="0" y="248" font-weight="500">Protect (PR)</text>
<bar x="260" y="212" width="560" height="44" class="gray" />
<bar x="828" y="212" width="300" height="44" class="green" />
<path d="M1132 204V264" stroke="var(--text)" stroke-width="4" />
<text class="sm" x="1156" y="246">Expand MFA coverage</text>
<text x="0" y="320" font-weight="500">Detect (DE)</text>
<bar x="260" y="284" width="540" height="44" class="gray" />
<bar x="808" y="284" width="220" height="44" class="hatch" />
<path d="M1032 276V336" stroke="var(--text)" stroke-width="4" />
<text class="ax sm" x="1056" y="318">Alert tuning</text>
<text x="0" y="392" font-weight="500">Respond (RS)</text>
<bar x="260" y="356" width="590" height="44" class="gray" />
<bar x="858" y="356" width="190" height="44" class="hatch" />
<path d="M1052 348V408" stroke="var(--text)" stroke-width="4" />
<text class="ax sm" x="1076" y="390">Playbook drills</text>
<text x="0" y="464" font-weight="500" fill="var(--green-text)">Recover (RC)</text>
<bar x="260" y="428" width="380" height="44" class="gray" />
<bar x="648" y="428" width="480" height="44" class="green" />
<path d="M1132 420V480" stroke="var(--green)" stroke-width="5" />
<text class="sm" x="1156" y="462" fill="var(--green-text)" font-weight="500">Priority: quarterly restore tests</text>
<rect x="0" y="514" width="1676" height="86" rx="10" fill="var(--track)" />
<text class="sm" x="28" y="568"><tspan font-weight="500">5 steps:</tspan> 1. Scope | 2. Gather info | 3. Create Profiles | 4. Analyze gaps and plan | 5. Implement and update</text>
[phone]
svg h=790 w=760
<rect x="4" y="8" width="28" height="22" rx="4" fill="var(--road)" />
<text class="ax sm" x="44" y="30">Current achieved</text>
<rect x="354" y="8" width="28" height="22" rx="4" fill="var(--green)" />
<text class="sm" x="394" y="30" font-weight="500">Gap to Target</text>
<text class="sm" x="4" y="96" font-weight="500">Govern</text>
<bar x="210" y="64" width="340" height="38" class="gray" />
<bar x="558" y="64" width="76" height="38" class="hatch" />
<path d="M638 56V110" stroke="var(--text)" stroke-width="4" />
<text class="sm" x="4" y="168" font-weight="500">Identify</text>
<bar x="210" y="136" width="325" height="38" class="gray" />
<bar x="543" y="136" width="70" height="38" class="hatch" />
<path d="M617 128V182" stroke="var(--text)" stroke-width="4" />
<text class="sm" x="4" y="240" font-weight="500">Protect</text>
<bar x="210" y="208" width="280" height="38" class="gray" />
<bar x="498" y="208" width="160" height="38" class="green" />
<path d="M662 200V254" stroke="var(--text)" stroke-width="4" />
<text class="sm" x="4" y="312" font-weight="500">Detect</text>
<bar x="210" y="280" width="270" height="38" class="gray" />
<bar x="488" y="280" width="115" height="38" class="hatch" />
<path d="M607 272V326" stroke="var(--text)" stroke-width="4" />
<text class="sm" x="4" y="384" font-weight="500">Respond</text>
<bar x="210" y="352" width="295" height="38" class="gray" />
<bar x="513" y="352" width="100" height="38" class="hatch" />
<path d="M617 344V398" stroke="var(--text)" stroke-width="4" />
<text class="sm" x="4" y="456" font-weight="500" fill="var(--green-text)">Recover</text>
<bar x="210" y="424" width="190" height="38" class="gray" />
<bar x="408" y="424" width="250" height="38" class="green" />
<path d="M662 416V470" stroke="var(--green)" stroke-width="5" />
<rect x="4" y="502" width="752" height="104" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text class="sm" x="28" y="548" font-weight="500">Bear Co.'s top gap: Recover (RC)</text>
<text class="sm" x="28" y="588" fill="var(--on-tint)">Action plan: quarterly restore tests</text>
<rect x="4" y="624" width="752" height="156" rx="10" fill="var(--track)" />
<text class="sm" x="28" y="670" font-weight="500">5 Profile steps (repeat as risks change):</text>
<text class="ax sm" x="28" y="714">1. Scope  2. Gather info  3. Create Profiles</text>
<text class="ax sm" x="28" y="756">4. Analyze gaps and plan  5. Implement</text>
```

<MultipleChoice id="MCQ-ISC-00390">

Panda Industries, at Tier 2, Risk Informed, is preparing a NIST CSF 2.0 Organizational Profile. Its CISO has limited the Profile to the e-commerce division, gathered the division's policies, business impact analysis, and standards, and recorded current practices and target outcomes for each selected Subcategory. What should the CISO do next?

- Scope the Profile to the division's systems
  > Scoping is the first step, and the CISO has already taken it by limiting the Profile to the e-commerce division.
- Gather the division's policies and risk information
  > Gathering information is the second step, and it is done: the CISO has the policies, the business impact analysis, and the standards the division follows.
- [o] Analyze the gaps and create an action plan
  > With the Current and Target Profiles documented, the fourth step compares them and builds a prioritized plan, such as a risk register, for closing the differences.
- Implement the action plan and update the Profile
  > This is the fifth step. Until the gaps between the two Profiles have been analyzed, there is no action plan to carry out.

CSF 2.0's five steps are to scope the Profile, gather the information needed, create the Profile, analyze the gaps between the Current and Target Profiles and create an action plan, and implement the plan and update the Profile. Panda's CISO has finished the first three: the scope is the e-commerce division, the information is gathered, and the current practices and target outcomes are recorded. The next step is the gap analysis and the action plan. Panda's Tier does not change the order of the steps.

</MultipleChoice>

### Online Resources That Support the CSF {/* #online-resources-that-support-the-csf */}

The CSF itself is short and deliberately general. Its Subcategories say what outcome to achieve, not how to achieve it. NIST supplements the framework with online resources that it can update without revising the framework:

| Resource | What It Provides |
|---|---|
| **Informative References** | Mappings that show how Core outcomes relate to other standards, guidelines, and regulations, such as the controls in SP 800-53 |
| **Implementation Examples** | Notional, action-oriented examples of steps an organization might take to achieve each Subcategory's outcome |
| **Quick-Start Guides** | Brief documents on specific topics, often written for a particular audience, such as small businesses |

Implementation Examples are illustrations, not requirements. They are not a complete list of the actions that could achieve an outcome, and they are not a baseline of actions every organization must take. Take the Identify outcome that inventories of the organization's hardware are maintained. One Implementation Example suggests monitoring networks continuously to detect new hardware and update the inventory automatically. An Informative Reference points instead to the SP 800-53 control for system component inventory, which an organization may already have in place. A small company that does not yet know where to begin might start with neither and read a Quick-Start Guide written for small businesses.

<MultipleChoice id="MCQ-ISC-00391">

Bear Co.'s IT manager wants concrete, action-oriented examples of steps toward the NIST CSF 2.0 outcome that hardware inventories are maintained. She already has NIST's mapping of the outcome to SP 800-53 controls. Which of the following CSF online resources is designed to provide the examples?

- Community Profiles
  > A Community Profile is a shared baseline of outcomes that a sector or other group develops for organizations with similar needs. It says which outcomes matter, not what steps achieve one.
- [o] Implementation Examples
  > Implementation Examples give notional, action-oriented steps for achieving each Subcategory's outcome, such as monitoring networks to detect new hardware and update the inventory automatically.
- Informative References to SP 800-53
  > Informative References map Core outcomes to other standards, guidelines, and regulations. The manager already has this mapping; she wants example steps, not related controls.
- Quick-Start Guides
  > Quick-Start Guides are brief documents on specific topics, often for particular audiences such as small businesses. They are not examples written for each Subcategory.

The CSF states outcomes, and NIST supplements it with online resources. Informative References map outcomes to other documents, such as SP 800-53; Implementation Examples illustrate steps for achieving each Subcategory's outcome; and Quick-Start Guides give brief guidance on a topic for a particular audience. The manager wants steps for one specific outcome, which is what Implementation Examples provide. They are notional illustrations rather than requirements.

</MultipleChoice>

---

## NIST Privacy Framework {/* #nist-privacy-framework */}

<Picture name="filing-cabinet" />

The **NIST Privacy Framework** is a voluntary tool for managing privacy risk as part of enterprise risk management. Version 1.0 was issued in January 2020. NIST released version 1.1 in final form on December 8, 2026; it keeps the five Core Functions and calls the other two parts Organizational Profiles and Tiers, as the CSF does. The 2027 Blueprint uses version 1.0's names, so study those.

The framework's starting point is the overlap between privacy and cybersecurity. Cybersecurity risk comes from threats to the confidentiality, integrity, or availability of systems and data. Privacy risk comes from **data processing** that causes problems for individuals, such as surveillance, discrimination, or loss of trust. The two overlap in **cybersecurity-related privacy events**, such as a breach exposing personal data. But privacy risk can arise without any security failure: data processed exactly as designed can still harm the people it describes.

The framework mirrors the CSF's structure with three parts:

| Part | What It Is |
|---|---|
| **Framework Core** | Privacy activities and outcomes organized into Functions, Categories, and Subcategories |
| **Framework Profiles** | An organization's current or target privacy activities, selected from the Core |
| **Framework Implementation Tiers** | Four levels (Partial, Risk Informed, Repeatable, Adaptive) describing how mature the organization's privacy risk management is |

The Core has five functions:

| Function | Purpose |
|---|---|
| **Identify-P** | Understand the privacy risks to individuals that arise from data processing |
| **Govern-P** | Build the governance structure for ongoing privacy risk management |
| **Control-P** | Manage data with enough granularity to manage privacy risks, such as honoring individuals' preferences, letting them view or delete their data, and destroying data under policy |
| **Communicate-P** | Give organizations and individuals a reliable understanding of how data is processed and the related privacy risks, such as through privacy notices and ways for individuals to give feedback |
| **Protect-P** | Put data processing safeguards in place to prevent cybersecurity-related privacy events |

Protect-P covers the security safeguards that protect privacy. For detecting, responding to, and recovering from cybersecurity-related privacy events, the Privacy Framework points organizations to the CSF's Detect, Respond, and Recover functions, which is one reason the two frameworks are designed to be used together.

```drawing
# Where the NIST Privacy Framework meets NIST CSF 2.0
text: Diagram showing how the NIST Privacy Framework and NIST CSF 2.0 overlap. On the left, privacy risk from data processing without a security breach is addressed by Identify-P, Govern-P, Control-P, and Communicate-P. In the green overlap at the center, cybersecurity-related privacy events such as a breach of personal data are addressed by Protect-P alongside CSF Protect, and when a breach occurs the Privacy Framework hands off to CSF Detect, Respond, and Recover. On the right, pure cybersecurity threats to confidentiality, integrity, or availability sit in NIST CSF 2.0 (Govern, Identify, Detect, Respond, and Recover).
svg h=536
<rect x="4" y="48" width="590" height="440" rx="16" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<rect x="1086" y="48" width="590" height="440" rx="16" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<rect x="556" y="12" width="568" height="512" rx="16" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="32" y="106" font-weight="500">Privacy risk only</text>
<text class="ax sm" x="32" y="148">Harm from data processing</text>
<text class="ax sm" x="32" y="184">even with no breach</text>
<text class="sm" x="32" y="250" font-weight="500">Identify-P</text>
<text class="ax sm" x="210" y="250">Map data risks</text>
<text class="sm" x="32" y="308" font-weight="500">Govern-P</text>
<text class="ax sm" x="210" y="308">Privacy policy</text>
<text class="sm" x="32" y="366" font-weight="500">Control-P</text>
<text class="ax sm" x="210" y="366">User choices</text>
<text class="sm" x="32" y="424" font-weight="500">Communicate-P</text>
<text class="ax sm" x="292" y="424">Notices</text>
<text x="840" y="72" text-anchor="middle" font-weight="500">Shared overlap</text>
<text class="sm" x="840" y="116" text-anchor="middle" fill="var(--on-tint)">Cybersecurity-related</text>
<text class="sm" x="840" y="156" text-anchor="middle" fill="var(--on-tint)">privacy events (breaches)</text>
<rect x="592" y="188" width="496" height="120" rx="12" fill="var(--page)" stroke="var(--green)" stroke-width="3" />
<text x="840" y="240" text-anchor="middle" font-weight="500">Protect-P and Protect (PR)</text>
<text class="ax sm" x="840" y="284" text-anchor="middle">Safeguards to prevent breaches</text>
<rect x="592" y="332" width="496" height="156" rx="12" fill="var(--page)" stroke="var(--green)" stroke-width="3" />
<text x="840" y="384" text-anchor="middle" font-weight="500">Breach response handoff</text>
<text class="ax sm" x="840" y="426" text-anchor="middle">Privacy points to CSF:</text>
<text class="sm" x="840" y="466" text-anchor="middle" fill="var(--green-text)" font-weight="500">Detect, Respond, and Recover</text>
<text x="1152" y="106" font-weight="500">Cybersecurity risk (CIA)</text>
<text class="ax sm" x="1152" y="148">Threats to systems and data</text>
<text class="ax sm" x="1152" y="184">(NIST CSF 2.0)</text>
<text class="sm" x="1152" y="250" font-weight="500">Govern / Identify</text>
<text class="ax sm" x="1440" y="250">Strategy</text>
<text class="sm" x="1152" y="308" font-weight="500">Detect (DE)</text>
<text class="ax sm" x="1376" y="308">Find attacks</text>
<text class="sm" x="1152" y="366" font-weight="500">Respond (RS)</text>
<text class="ax sm" x="1396" y="366">Contain</text>
<text class="sm" x="1152" y="424" font-weight="500">Recover (RC)</text>
<text class="ax sm" x="1396" y="424">Restore</text>
[phone]
svg h=950 w=760
<rect x="4" y="8" width="752" height="314" rx="14" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="58" font-weight="500">Privacy risk only (data processing)</text>
<text class="sm" x="28" y="114" font-weight="500">Identify-P:</text><text class="ax sm" x="220" y="114">Understand processing risks</text>
<text class="sm" x="28" y="168" font-weight="500">Govern-P:</text><text class="ax sm" x="220" y="168">Privacy governance and policy</text>
<text class="sm" x="28" y="222" font-weight="500">Control-P:</text><text class="ax sm" x="220" y="222">User preferences and deletion</text>
<text class="sm" x="28" y="276" font-weight="500">Communicate-P:</text><text class="ax sm" x="296" y="276">Notices and feedback</text>
<rect x="4" y="346" width="752" height="270" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="28" y="396" font-weight="500">Overlap: cybersecurity-related privacy</text>
<text class="sm" x="28" y="446" fill="var(--on-tint)">Protect-P + CSF Protect prevent breaches</text>
<text class="sm" x="28" y="498" fill="var(--on-tint)">For breach detection and recovery, Privacy</text>
<text class="sm" x="28" y="538" fill="var(--on-tint)">points to CSF Detect, Respond, Recover</text>
<text class="sm" x="28" y="592" font-weight="500">Example: attacker steals customer addresses</text>
<rect x="4" y="640" width="752" height="302" rx="14" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="690" font-weight="500">Cybersecurity risk (NIST CSF 2.0)</text>
<text class="ax sm" x="28" y="742">Protects CIA of all systems and data</text>
<text class="sm" x="28" y="798" font-weight="500">Detect (DE):</text><text class="ax sm" x="240" y="798">Spot attacks and anomalies</text>
<text class="sm" x="28" y="852" font-weight="500">Respond (RS):</text><text class="ax sm" x="266" y="852">Contain and mitigate</text>
<text class="sm" x="28" y="906" font-weight="500">Recover (RC):</text><text class="ax sm" x="266" y="906">Restore from backups</text>
```

<MultipleChoice id="MCQ-ISC-00392">

Polar Inc. uses the NIST Privacy Framework. Its loyalty app lets users turn location tracking off and view or delete their location history, which is destroyed automatically after 90 days. A notice explains what the app collects. Which Privacy Framework Core Function do the settings and the automatic deletion support most directly?

- Govern-P
  > Govern-P builds the governance structure for privacy risk management, such as policies, roles, and the risk strategy. The settings and deletion work at the level of the data itself.
- [o] Control-P
  > Control-P covers managing data with enough granularity to manage privacy risk, including honoring individuals' preferences and requests and destroying data under policy.
- Communicate-P
  > Communicate-P covers telling individuals how data is processed, as Polar's notice does. Giving shoppers the means to stop and delete the processing is Control-P.
- Protect-P
  > Protect-P covers safeguards against cybersecurity-related privacy events, such as access controls and encryption. Turning tracking off and deleting history manage the processing itself, not its security.

The Privacy Framework Core has five Functions. Control-P is about managing data with enough granularity to manage privacy risk: letting individuals choose what is processed, letting them see and delete their data, and disposing of data under policy. The location settings and the 90-day deletion are Control-P activities. The notice is a Communicate-P activity, and safeguards against breaches belong to Protect-P.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00393">

Panda Industries' privacy officer is sorting four recent events using the NIST Privacy Framework. Which of the following is a cybersecurity-related privacy event?

- [o] An attacker copies a file of customers' names and home addresses
  > A security failure, the loss of confidentiality, exposed personal data. That is where cybersecurity risk and privacy risk overlap.
- A flood of traffic takes Panda's product catalog website offline
  > This is a cybersecurity event, a loss of availability, but the catalog holds no personal data, so no individual's privacy is affected.
- Panda's app, working as designed, shares shoppers' locations with advertisers
  > This is a privacy problem, but it arises from data processing that works as designed, with no security failure, so it is not cybersecurity-related.
- A software bug corrupts the quantities in Panda's inventory database
  > This is an integrity failure, a cybersecurity event, but inventory quantities are not personal data.

The Privacy Framework separates two kinds of risk. Cybersecurity risk comes from threats to the confidentiality, integrity, or availability of systems and data; privacy risk comes from data processing that causes problems for individuals. They overlap in cybersecurity-related privacy events, where a security failure affects personal data, as when an attacker steals customer records. A security failure with no personal data is a cybersecurity matter only, and data processing that works as designed but still harms people is a privacy matter only.

</MultipleChoice>

### Privacy Risk Assessment {/* #privacy-risk-assessment */}

<Picture name="three-folders" />

Because privacy problems fall on the people the data describes, the Privacy Framework measures privacy risk from their side. It defines **privacy risk** as the likelihood that individuals will experience problems resulting from data processing, and the impact should they occur. Processing is broken into **data actions**, the operations in the data life cycle, such as collection, retention, logging, use, disclosure, sharing, transmission, and disposal. A data action that could cause an adverse effect for individuals, such as embarrassment, discrimination, or economic loss, is a **problematic data action**. Those problems can in turn cost the organization, through noncompliance costs, lost customers, or harm to its reputation, and connecting the two lets it manage privacy risk alongside its other enterprise risks.

A privacy risk assessment finds the problematic data actions, estimates how likely and how serious the problems would be, and helps the organization weigh the benefits of the processing against its risks. The framework describes four ways to respond:

| Response | What It Means |
|---|---|
| **Mitigate** | Apply technical or policy measures that reduce the risk to an acceptable level |
| **Transfer or share** | Use contracts to transfer or share the risk with other organizations, or privacy notices and consent mechanisms to share it with individuals |
| **Avoid** | Decide that the risks outweigh the benefits, and forgo or end the processing |
| **Accept** | Decide that problems for individuals are minimal or unlikely, so the benefits outweigh the risks and further mitigation is not needed |

<Picture name="zero-trust-keycard" />

For example, Grizzly Inc. plans to use purchase histories to infer which customers are expecting a baby and mail them coupons. Its assessment flags the inference as a problematic data action, since a coupon arriving at a shared home could reveal a pregnancy to others. Grizzly could mitigate the risk by showing the offers only inside each customer's password-protected account, share it by explaining the inference and asking customers to opt in, or avoid it by dropping the plan.

<MultipleChoice id="MCQ-ISC-00394">

Kodiak Partners gives its employees a wellness app that records how many steps each one walks every day. The app's security is strong, and it has never been breached. Kodiak's privacy officer is preparing a privacy risk assessment under the NIST Privacy Framework. Which two factors define the privacy risk she must assess?

- [o] The likelihood and impact of problems employees could experience
  > The Privacy Framework defines privacy risk as the likelihood that individuals will experience problems resulting from data processing, and the impact should they occur.
- The likelihood and impact of a threat exploiting a weakness in the app
  > That is cybersecurity risk, a threat to the confidentiality, integrity, or availability of the app and its data. Privacy risk can exist even when security is strong, because processing that works as designed can still cause problems.
- The volume and sensitivity of the data the app collects
  > How much data the app collects and how sensitive it is can affect the risk, but they are inputs to the assessment, not the two factors that define privacy risk.
- The likelihood and cost of a fine or lawsuit against Kodiak
  > Costs to Kodiak, such as noncompliance costs, follow from the problems employees experience and help Kodiak weigh privacy risk against its other risks, but privacy risk itself is measured by the problems for individuals.

The NIST Privacy Framework defines privacy risk as the likelihood that individuals will experience problems resulting from data processing, and the impact should they occur. A daily step count could, for example, lead a manager to draw conclusions about an employee's health, a problem that has nothing to do with whether the app is secure. Kodiak's privacy officer therefore looks for problematic data actions and estimates how likely and how serious the employees' problems would be. Security threats are cybersecurity risk, and costs to Kodiak are a consequence of privacy risk, not its measure.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00395">

Polar Inc. planned to sell its loyalty app's location histories to data brokers for about \$200,000 a year. After a privacy risk assessment under the NIST Privacy Framework, managers decide that the risk of others tracking shoppers outweighs the revenue and cancel the sale. Which response to privacy risk has Polar chosen?

- Accepting the risk
  > Accepting would mean going ahead with the sale because problems for shoppers are minimal or unlikely. Polar's assessment found the opposite.
- Mitigating the risk
  > Mitigating would apply technical or policy measures, such as selling only aggregated data, so the sale could go ahead at an acceptable level of risk. Polar is not going ahead.
- Transferring or sharing the risk
  > Transferring or sharing uses contracts with other organizations, or notices and consent with individuals. Polar has not shifted the risk to anyone; it has stopped the processing.
- [o] Avoiding the risk
  > Deciding that the risks outweigh the benefits and forgoing or ending the processing is how the Privacy Framework describes avoiding a risk.

A privacy risk assessment helps an organization weigh the benefits of processing against the risks to individuals and choose a response: mitigate, transfer or share, avoid, or accept. Polar weighed about \$200,000 a year of revenue against the risk that shoppers could be tracked, found the risk greater, and dropped the sale entirely. Forgoing the processing is avoiding the risk.

</MultipleChoice>

---

## NIST SP 800-53 {/* #nist-sp-800-53 */}

**NIST Special Publication 800-53, Revision 5**, *Security and Privacy Controls for Information Systems and Organizations*, is a catalog of security and privacy controls. The References limit the exam to its first two chapters, which explain the catalog's purpose, audience, and structure, so focus on those rather than on individual controls. (NIST has issued minor updates to the catalog itself since Rev. 5, most recently release 5.2.0 in August 2025, but those changes fall outside the tested chapters.)

**Purpose.** The catalog gives organizations controls to protect their operations and assets, individuals, other organizations, and the nation from a wide range of threats and risks, including hostile attacks, human errors, natural disasters, structural failures, foreign intelligence entities, and privacy risks.

**Applicability.** The controls are required for U.S. federal information systems under the Federal Information Security Modernization Act (FISMA) and related federal standards. Revision 5 wrote the controls as outcomes, without naming who must implement them, so that any organization (state and local governments, private companies, and others) can use them voluntarily.

**Target audience.** The publication is written for people with responsibilities across the system life cycle: system owners, developers, and security and privacy engineers; those who manage and oversee security and privacy, such as authorizing officials, chief information officers, and senior privacy officials; those who implement and operate controls; and those who assess and monitor them, such as auditors and assessors.

**Organizational responsibilities.** Each organization decides which controls it needs. It manages risk through a defined process (NIST's Risk Management Framework, SP 800-37), selects and tailors controls to its systems and risk tolerance, implements them, assesses whether they work, and monitors them over time.

<MultipleChoice id="MCQ-ISC-00396">

Kodiak Partners, a private company with no government contracts, is choosing a source for its security and privacy controls, and its consultant recommends NIST SP 800-53, Revision 5. Which of the following best describes the publication's applicability?

- Voluntary for every organization, federal agencies included
  > Federal agencies have no choice: the controls are required for federal information systems under FISMA and related federal standards.
- Required for federal systems and closed to all other organizations
  > Revision 5 wrote the controls as outcomes, without naming who must carry them out, precisely so that state and local governments, private companies, and others can use them.
- Required for every organization that stores personal data about U.S. residents
  > No law makes SP 800-53 mandatory for a private organization because of the data it holds. The catalog includes privacy controls, but outside federal systems adopting it is voluntary.
- [o] Required for federal systems and open to voluntary use by others
  > SP 800-53 is mandatory for U.S. federal information systems, and any other organization, such as Kodiak, may adopt and tailor its controls.

NIST SP 800-53 is a catalog of security and privacy controls. Its controls are required for federal information systems under FISMA, and Revision 5 made them outcome-based so that any organization can use them. Kodiak may adopt the catalog voluntarily. As with any user, it decides which controls it needs by managing risk, then selects and tailors controls to its systems, implements them, assesses them, and monitors them.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00397">

Kodiak Partners decides to use NIST SP 800-53, Revision 5, as the source of its security and privacy controls. Its IT director proposes four ways to proceed. Which of the following approaches is consistent with the organizational responsibilities the publication describes?

- Implement all of the catalog's controls on every one of Kodiak's systems
  > The catalog is a menu, not a checklist. An organization selects the controls its systems need based on risk rather than implementing every one.
- Assign each control to the job title the catalog names as responsible
  > Revision 5 wrote the controls as outcomes and removed references to who carries them out, so the catalog names no job title for a control.
- [o] Select and tailor controls based on risk, then assess and monitor them
  > Each organization manages risk through a defined process, selects and tailors controls to its systems and risk tolerance, implements them, and assesses and monitors them over time.
- Implement the controls, then ask NIST to certify Kodiak's compliance
  > NIST publishes the catalog but does not certify organizations. Kodiak assesses its own controls or engages an assessor.

SP 800-53 gives organizations a catalog to draw from; it leaves the decisions to them. Each organization manages risk through a defined process (NIST's Risk Management Framework), selects the controls its systems need and tailors them to its risk tolerance, implements them, assesses whether they work, and monitors them over time. Because Revision 5 states controls as outcomes without naming who performs them, Kodiak also decides who in its organization carries out each one.

</MultipleChoice>

### How the Catalog Is Organized {/* #how-the-catalog-is-organized */}

The controls fall into **20 families**:

| ID | Family | ID | Family |
|---|---|---|---|
| AC | Access Control | PE | Physical and Environmental Protection |
| AT | Awareness and Training | PL | Planning |
| AU | Audit and Accountability | PM | Program Management |
| CA | Assessment, Authorization, and Monitoring | PS | Personnel Security |
| CM | Configuration Management | PT | PII Processing and Transparency |
| CP | Contingency Planning | RA | Risk Assessment |
| IA | Identification and Authentication | SA | System and Services Acquisition |
| IR | Incident Response | SC | System and Communications Protection |
| MA | Maintenance | SI | System and Information Integrity |
| MP | Media Protection | SR | Supply Chain Risk Management |

Each control has a base statement, optional **control enhancements** that strengthen it, a discussion, and a list of related controls. Controls can be implemented as **common controls** (provided once and inherited by many systems, such as a data center's physical security), **system-specific controls**, or **hybrid controls** that are partly each. Revision 5 also integrated privacy controls into the catalog and moved the control baselines to a separate publication (SP 800-53B).

<MultipleChoice id="MCQ-ISC-00398">

Under NIST SP 800-53, Polar Inc.'s security operations center provides one incident response policy, a trained team, and monitoring tools for all of its systems. The owner of each system adds a written procedure for handling incidents on it. How is the incident response control implemented for each system?

- As a common control
  > A common control is provided once and inherited in full by the systems that rely on it. Here each system adds a part of its own.
- As a system-specific control
  > A system-specific control is implemented entirely for one system. Here most of the capability is provided centrally and inherited.
- As a control enhancement
  > A control enhancement adds strength or function to a base control. It describes what the control does, not how it is implemented across systems.
- [o] As a hybrid control
  > A hybrid control is implemented partly as a common control and partly as a system-specific control: the shared capability is inherited, and each system adds its own procedure.

SP 800-53 distinguishes three ways to implement a control. A common control is provided once and inherited by many systems, such as a data center's physical security. A system-specific control is implemented for one system alone. A hybrid control is partly each: here the central policy, team, and tools are inherited by every system, and each system owner supplies a procedure for that system. Control enhancements are a different idea: optional additions that strengthen a control.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00399">

Kodiak Partners is looking in NIST SP 800-53, Revision 5, for the controls on backing up its billing system's data, arranging an alternate site for the system, and testing the plan for restoring operations after a disruption. In which of the following control families will it find these controls?

- [o] Contingency Planning (CP)
  > Contingency planning covers keeping a system running or restoring it after a disruption, including system backups, alternate processing sites, and testing the plan.
- Incident Response (IR)
  > Incident response covers handling security incidents, such as malware alerts. Planning for any disruption, including the loss of a data center, is contingency planning.
- Media Protection (MP)
  > Media protection covers access to, marking, storage, transport, and sanitization of media such as drives and tapes. Making backups and arranging an alternate site are contingency planning.
- System and Information Integrity (SI)
  > This family covers controls such as fixing flaws, protecting against malicious code, and monitoring systems, which keep systems and data correct. It does not cover recovering from a disruption.

SP 800-53 groups its controls into 20 families, each named for the job its controls do. Backups, an alternate processing site, and testing the plan all serve one purpose, keeping the billing system available or getting it back after a disruption, which is the Contingency Planning family. Incident Response handles security incidents such as malware, Media Protection protects physical and digital media, and System and Information Integrity keeps systems and data correct.

</MultipleChoice>

### Organization-Defined Parameters {/* #organization-defined-parameters */}

<Picture name="three-gates" />

A catalog written for federal agencies, state governments, and private companies alike cannot fix every number in advance. So many SP 800-53 controls leave blanks, called **organization-defined parameters**, which each organization fills in to fit its own risks and the requirements it must meet. They appear in brackets in two forms. An **assignment** asks the organization to supply a value, such as a number, a time period, or a frequency. A **selection** asks it to choose one or more options from a list the control provides. Once the organization sets the values, they become part of the control statement, and the control is assessed against the completed statement. Setting them is part of tailoring controls to the organization: it adapts a control without changing the base control or adding an enhancement.

The control on unsuccessful logon attempts (AC-7) shows both forms. It requires a system to enforce a limit of "[Assignment: organization-defined number] consecutive invalid logon attempts by a user during a [Assignment: organization-defined time period]." When the limit is exceeded, the system must automatically take one or more actions from a selection that includes locking the account for an organization-defined time period, locking it until an administrator releases it, delaying the next logon prompt, and notifying the system administrator.

Bear Co. sets the limit at five attempts in 15 minutes and selects two actions: lock the account until an administrator releases it, and notify the administrator. Grizzly Inc. sets three attempts in 10 minutes and a 30-minute lockout. Both organizations implement the same control.

<MultipleChoice id="MCQ-ISC-00400">

Kodiak Partners has adopted NIST SP 800-53, Revision 5. The control on logon attempts requires a system to enforce a limit of "[Assignment: organization-defined number] consecutive invalid logon attempts by a user during a [Assignment: organization-defined time period]." Which of the following statements about the bracketed text is correct?

- It lets Kodiak choose one option from a list in the control
  > That describes a selection operation. These brackets are assignment operations, which ask Kodiak to supply values of its own.
- It marks an optional control enhancement Kodiak may add
  > Control enhancements are separate additions that strengthen a base control. The bracketed text is a blank inside the base control itself.
- It is a value NIST fixes for every system in a baseline
  > The text says organization-defined: NIST leaves the value to each organization, so that one catalog can fit organizations with different risks.
- [o] It is a parameter whose value Kodiak sets for its systems
  > An assignment operation asks the organization to supply a value. Once Kodiak sets the number of attempts and the time period, they become part of the control, and the control is assessed against them.

Many SP 800-53 controls contain organization-defined parameters, written in brackets, so that one catalog can serve organizations with different risks and requirements. An assignment asks for a value, such as a number or a time period; a selection asks the organization to choose from listed options. Kodiak fills in both assignments in this control, for example with five attempts in 15 minutes, and the control is then assessed against those values.

</MultipleChoice>

---

## CIS Controls v8.1 {/* #cis-controls-v81 */}

<Picture name="policy-office" />

The **CIS Controls**, published by the Center for Internet Security, are a prioritized set of security actions that defend against the most common attacks. Version 8.1, released in 2024, kept the 18 Controls of version 8 and added a **Govern** security function to align with NIST CSF 2.0. Each Control contains specific actions called safeguards. The References cover each Control's overview and its "Why is this Control critical?" explanation.

| # | Control | Overview |
|---|---|---|
| 1 | **Inventory and Control of Enterprise Assets** | Know every device connected to the environment, so unmanaged ones can be found and removed |
| 2 | **Inventory and Control of Software Assets** | Know all software, so only authorized software is installed and runs |
| 3 | **Data Protection** | Identify, classify, securely handle, retain, and dispose of data |
| 4 | **Secure Configuration of Enterprise Assets and Software** | Set and maintain secure configurations for devices and software |
| 5 | **Account Management** | Manage the life cycle of user, administrator, and service accounts |
| 6 | **Access Control Management** | Create, assign, manage, and revoke access rights and privileges |
| 7 | **Continuous Vulnerability Management** | Continuously assess and remediate vulnerabilities |
| 8 | **Audit Log Management** | Collect, review, and retain logs that help detect and recover from attacks |
| 9 | **Email and Web Browser Protections** | Defend the email and web channels attackers use most |
| 10 | **Malware Defenses** | Prevent or control the installation and execution of malicious software |
| 11 | **Data Recovery** | Maintain backup and recovery practices to restore assets to a trusted state |
| 12 | **Network Infrastructure Management** | Securely manage network devices |
| 13 | **Network Monitoring and Defense** | Monitor and defend the network against threats |
| 14 | **Security Awareness and Skills Training** | Train the workforce to reduce human-driven risk |
| 15 | **Service Provider Management** | Evaluate service providers that hold sensitive data or run critical platforms |
| 16 | **Application Software Security** | Manage the security of software developed, hosted, or acquired |
| 17 | **Incident Response Management** | Build and maintain the capability to prepare for, detect, and respond to attacks |
| 18 | **Penetration Testing** | Test defenses by simulating an attacker's methods to find and exploit weaknesses |

The safeguards are grouped into three **Implementation Groups (IGs)** so an organization can start with what matters most:

| Group | Typical Organization | What It Includes |
|---|---|---|
| **IG1** | Small organizations with limited IT and security expertise | Essential cyber hygiene: the minimum every organization should do |
| **IG2** | Organizations with more complex IT and more sensitive data | IG1 plus safeguards for greater risk exposure |
| **IG3** | Organizations with security specialists and data subject to regulatory oversight | IG1 and IG2 plus advanced safeguards |

Each group builds on the one before it, so think of IG1 as essential hygiene, IG2 as intermediate, and IG3 as advanced.

```drawing
# CIS Controls v8.1 Implementation Groups build on each other
text: Three nested layers showing how CIS Controls v8.1 Implementation Groups accumulate. At the core is IG1 (essential cyber hygiene), the minimum baseline for small teams with limited IT and security staff. Around IG1 sits IG2 (intermediate), which includes all IG1 safeguards plus safeguards for organizations with more complex IT and sensitive customer data. Around both sits IG3 (advanced), which includes all IG1 and IG2 safeguards plus advanced protections for organizations with security specialists and regulated data. All 18 Controls map to NIST CSF 2.0's six Functions, including Govern added in v8.1.
svg h=510
<rect x="4" y="8" width="1672" height="424" rx="16" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<rect x="30" y="34" width="1084" height="372" rx="14" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<rect x="56" y="60" width="516" height="320" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="88" y="122" font-weight="500">IG1: Essential hygiene</text>
<text class="sm" x="88" y="172" fill="var(--on-tint)">Small teams, limited IT</text>
<text class="sm" x="88" y="212" fill="var(--on-tint)">and security expertise</text>
<path d="M88 242H540" stroke="var(--green)" stroke-width="2" />
<text class="sm" x="88" y="290" font-weight="500">Minimum starting point</text>
<text class="sm" x="88" y="330">for every organization</text>
<text x="606" y="122" font-weight="500">IG2: Intermediate</text>
<text class="ax sm" x="606" y="172">Complex IT systems and</text>
<text class="ax sm" x="606" y="212">sensitive customer data</text>
<path d="M606 242H1082" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="606" y="290" font-weight="500">IG1 safeguards plus</text>
<text class="sm" x="606" y="330">higher-risk controls</text>
<text x="1148" y="122" font-weight="500">IG3: Advanced</text>
<text class="ax sm" x="1148" y="172">Security specialists and</text>
<text class="ax sm" x="1148" y="212">data under regulation</text>
<path d="M1148 242H1644" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="1148" y="290" font-weight="500">IG1 + IG2 safeguards</text>
<text class="sm" x="1148" y="330">plus advanced defenses</text>
<text class="ax sm" x="840" y="484" text-anchor="middle">All 18 CIS Controls v8.1 map to NIST CSF 2.0's six Functions (Govern added in v8.1)</text>
[phone]
svg h=760 w=760
<rect x="4" y="8" width="752" height="678" rx="16" fill="var(--building)" stroke="var(--line)" stroke-width="3" />
<rect x="26" y="30" width="708" height="456" rx="14" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<rect x="48" y="52" width="664" height="224" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="74" y="106" font-weight="500">IG1: Essential cyber hygiene</text>
<text class="sm" x="74" y="156" fill="var(--on-tint)">Small teams with limited IT staff</text>
<text class="sm" x="74" y="208" font-weight="500">Baseline included in IG2 and IG3</text>
<text x="52" y="338" font-weight="500">IG2: IG1 + Intermediate</text>
<text class="ax sm" x="52" y="388">More complex IT and sensitive data;</text>
<text class="ax sm" x="52" y="430">adds safeguards for higher risk exposure</text>
<text x="30" y="544" font-weight="500">IG3: IG1 + IG2 + Advanced</text>
<text class="ax sm" x="30" y="594">Security specialists and regulated data;</text>
<text class="ax sm" x="30" y="636">adds advanced technical defenses</text>
<text class="ax sm" x="380" y="736" text-anchor="middle">18 Controls mapped to NIST CSF 2.0 Functions</text>
```

<MultipleChoice id="MCQ-ISC-00401">

Grizzly Inc.'s IT team finds that employees have installed unapproved file-sharing and screen-recording programs on their workstations, and no one can produce a list of the software running in the company. None of the programs contains malicious code. Which of the CIS Controls v8.1 most directly addresses this problem?

- Control 1, Inventory and Control of Enterprise Assets
  > Control 1 covers the devices connected to the environment, such as laptops and servers. The problem here is the software on those devices.
- [o] Control 2, Inventory and Control of Software Assets
  > Control 2 calls for an inventory of all software so that only authorized software is installed and runs, and unauthorized software is found and removed.
- Control 10, Malware Defenses
  > Malware defenses stop malicious software. These programs are unapproved but not malicious, and the missing software inventory is a separate gap.
- Control 16, Application Software Security
  > Control 16 manages the security of software the enterprise develops, hosts, or acquires, through practices such as secure coding and testing. It does not decide which programs employees may install.

The CIS Controls begin with two inventories: Control 1 for enterprise assets (the devices) and Control 2 for software. Control 2 asks the enterprise to know all of its software so that only authorized software is installed and can run, which addresses both the unapproved programs and the missing list. Allowlisting authorized software is one of its safeguards.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00402">

Each month, Grizzly Inc. runs automated scans of its servers and workstations for missing patches and known software flaws, ranks the findings by severity, and fixes each by a severity-based deadline. Once a year, an outside firm tries to break into its network. Which of the following CIS Controls v8.1 does the monthly work most directly carry out?

- Control 4, Secure Configuration of Enterprise Assets and Software
  > Control 4 sets and maintains secure configurations for devices and software. Finding and fixing missing patches and known flaws is vulnerability management.
- [o] Control 7, Continuous Vulnerability Management
  > Control 7 calls for continuously assessing assets for vulnerabilities and remediating them, which is what the monthly scans, severity rankings, and deadlines do.
- Control 13, Network Monitoring and Defense
  > Control 13 monitors network traffic and defends against threats as they occur. It does not scan systems for missing patches.
- Control 18, Penetration Testing
  > Control 18 describes the annual test by the outside firm, which simulates an attacker to find and exploit weaknesses. The question asks about the monthly scans.

The CIS Controls separate finding known weaknesses from testing defenses the way an attacker would. Control 7, Continuous Vulnerability Management, assesses assets for known vulnerabilities on a regular cycle and tracks each to remediation. Control 18, Penetration Testing, goes further: testers try to exploit weaknesses in people, processes, and technology to see whether an attack would succeed. Grizzly does both, but the monthly scanning and remediation is Control 7.

</MultipleChoice>

### Controls That Are Easy to Confuse {/* #controls-that-are-easy-to-confuse */}

<Picture name="explains-books" />

A few Controls sit side by side and sound alike. Their overviews and "Why is this Control critical?" sections draw the lines between them.

**Account Management (Control 5) and Access Control Management (Control 6).** Control 5 manages the accounts themselves: user, administrator, and service accounts. CIS explains that it is easier for an attacker to get in with valid credentials than to break in, so the Control targets the accounts attackers abuse, such as accounts with weak or shared passwords, dormant accounts, accounts still active after a user has left, and privileged accounts that administrators use for everyday work instead of keeping dedicated administrator accounts. Control 6 manages what those accounts can reach. In CIS's words, where Control 5 deals with account management, Control 6 focuses on the access the accounts have: each user gets only the access the role needs, access rights are defined consistently for each role, access is granted and revoked through set processes, and strong authentication, such as multifactor authentication, protects sensitive data and functions.

**Network Infrastructure Management (Control 12) and Network Monitoring and Defense (Control 13).** Control 12 covers the network devices themselves, such as firewalls, routers, switches, wireless access points, and gateways: a secure network architecture, devices kept up to date, documentation of the architecture, and tracking of changes. Control 13 starts from the premise that those defenses will not be perfect, so it watches the network: analyzing traffic, centralizing security alerts, and detecting and blocking intrusions as they happen.

In short, Control 5 asks whether the right accounts exist, Control 6 what each account may do, Control 12 whether the network is built and maintained securely, and Control 13 whether anyone would notice an attack crossing it.

<MultipleChoice id="MCQ-ISC-00403">

Grizzly Inc. inventories its ERP accounts, each with a unique password, and scans its ERP servers monthly for vulnerabilities. One broad role lets accounts payable clerks both add vendors and approve payments, and they sign in from home with a password alone. Which of the following CIS Controls v8.1 most directly addresses these weaknesses?

- Control 5, Account Management
  > Grizzly's accounts are inventoried and have unique passwords, which is what Control 5 asks for. The weaknesses are in what the accounts are allowed to do and how users authenticate.
- [o] Control 6, Access Control Management
  > Control 6 manages the access accounts have: each user gets only what the role needs, rights are defined consistently by role, and strong authentication, such as multifactor authentication, protects sensitive access.
- Control 7, Continuous Vulnerability Management
  > Grizzly's monthly scans already cover known software flaws in its servers. Neither weakness is a software vulnerability.
- Control 16, Application Software Security
  > Control 16 manages the security of software that Grizzly develops, hosts, or acquires, through practices such as secure coding and testing. It does not decide what rights each clerk receives.

The CIS Controls separate managing accounts from managing access. Control 5 makes sure the right accounts exist and are protected, and Grizzly has done that. Control 6 decides what each account can reach and how strongly access is authenticated. A role that lets one clerk both create vendors and pay them gives more access than the job needs, and remote sign-in with only a password lacks the strong authentication that sensitive access calls for. Both are Control 6 problems.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00404">

Polar Inc. keeps its network devices' software current, documents the network architecture, approves every device change, and trains staff on phishing. But no tool analyzes network traffic or centralizes security alerts, so a large overnight transfer to an unfamiliar address would go unnoticed. Which of the following CIS Controls v8.1 most directly addresses this gap?

- Control 10, Malware Defenses
  > Malware defenses prevent or control malicious software on enterprise assets. The gap is that no one watches the network's traffic for signs of an attack.
- Control 12, Network Infrastructure Management
  > Polar already manages its network devices well, with current software, a documented architecture, and controlled changes. That is Control 12's work, and it is in place.
- [o] Control 13, Network Monitoring and Defense
  > Control 13 assumes network defenses will not be perfect and calls for monitoring the network, analyzing traffic, and centralizing security alerts, so that an attack such as an unusual data transfer is noticed.
- Control 14, Security Awareness and Skills Training
  > Polar's phishing training carries out Control 14, and it is already in place. Training people does not watch the network for an attack in progress.

Controls 12 and 13 both concern the network but do different jobs. Control 12 manages the network devices themselves, which Polar does well. Control 13 watches the network, because even well-managed defenses can be bypassed: it calls for traffic analysis, centralized alerting, and intrusion detection and prevention. Without it, a large overnight transfer to an unfamiliar address would go unnoticed, which is the gap the facts describe.

</MultipleChoice>

---

## COBIT 2019 {/* #cobit-2019 */}

**COBIT 2019** is ISACA's framework for the governance and management of enterprise information and technology (I&T). The References cover *COBIT 2019 Framework: Introduction and Methodology*, Chapters 1 through 5. COBIT's starting point is that **governance** and **management** are different activities. Governance, usually the board's job, **evaluates** stakeholder needs, **directs** the enterprise by setting priorities, and **monitors** performance. Management **plans, builds, runs, and monitors** activities in line with that direction. COBIT organizes its 40 governance and management objectives into five domains on that basis: Evaluate, Direct and Monitor (EDM) for governance, and Align, Plan and Organize (APO); Build, Acquire and Implement (BAI); Deliver, Service and Support (DSS); and Monitor, Evaluate and Assess (MEA) for management.

<MultipleChoice id="MCQ-ISC-00405">

Each year, Polar Inc.'s board reviews the options for technology strategy, sets management's priorities and risk limits, and checks whether results meet that direction. Separately, an IT compliance team monitors whether IT controls comply with policy. Under COBIT 2019, in which of the following domains do the board's activities fall?

- [o] Evaluate, Direct and Monitor (EDM)
  > EDM is COBIT's governance domain. The board evaluates the options, directs management by setting priorities and risk appetite, and monitors results against that direction.
- Align, Plan and Organize (APO)
  > APO is a management domain in which management plans and organizes I&T in line with the direction it receives. Setting that direction is governance.
- Deliver, Service and Support (DSS)
  > DSS is a management domain covering the delivery and operation of I&T services. The board does not run day-to-day operations.
- Monitor, Evaluate and Assess (MEA)
  > MEA is management's monitoring, such as the IT compliance team's work. The board's monitoring of results against its own direction is part of EDM.

COBIT separates governance from management. Governance, usually the board's job, evaluates stakeholder needs, directs the enterprise, and monitors performance, and its objectives sit in the EDM domain. Management plans, builds, runs, and monitors in the four management domains (APO, BAI, DSS, and MEA). Both include monitoring, which is the trap: the board's monitoring is EDM, while management's monitoring of performance and compliance is MEA.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00406">

Bear Co.'s board directs management to replace its aging accounting system. Management's IT team selects and buys an ERP system, runs the project to install it, and controls the changes as it goes live. The service desk will then support users. Under COBIT 2019, in which domain do the IT team's activities fall?

- Evaluate, Direct and Monitor (EDM)
  > EDM is the governance domain. The board's decision to replace the system is governance, but selecting, buying, and installing the new one is management's work.
- Align, Plan and Organize (APO)
  > APO is where management plans and organizes I&T in line with the board's direction. The IT team has moved past planning to acquiring and implementing a solution.
- [o] Build, Acquire and Implement (BAI)
  > BAI is the management domain for building or acquiring solutions and putting them in place, including running the project and controlling the changes it brings.
- Deliver, Service and Support (DSS)
  > DSS covers delivering and operating I&T services, such as the service desk's support after go-live. The question asks about acquiring and implementing the system.

COBIT 2019 sorts its objectives by who does the work and what kind of work it is. The board's governance (evaluate, direct, and monitor) is EDM. Management's work follows a cycle: plan (APO), build (BAI), run (DSS), and monitor (MEA). Selecting, buying, and implementing a new ERP system and managing the changes as it goes live is building, so it falls in BAI. The service desk's support afterward is running, in DSS.

</MultipleChoice>

### Governance System Principles (Six) {/* #governance-system-principles-six */}

| # | Principle | Meaning |
|---|---|---|
| 1 | **Provide stakeholder value** | The governance system satisfies stakeholder needs and creates value from I&T |
| 2 | **Holistic approach** | The system is built from components of different types that work together |
| 3 | **Dynamic governance system** | The system adapts when design factors, such as strategy or technology, change |
| 4 | **Governance distinct from management** | Governance and management are separate activities with separate structures |
| 5 | **Tailored to enterprise needs** | The system is customized to the enterprise using design factors |
| 6 | **End-to-end governance system** | The system covers all of the enterprise's technology and information, not just the IT function |

<MultipleChoice id="MCQ-ISC-00407">

Polar Inc. is shifting its strategy from cutting costs to growing through acquisitions and moving its systems to the cloud. Its CIO tells the board that each such change calls for reconsidering and adjusting the governance system for I&T. Which COBIT 2019 governance system principle does the CIO describe?

- Provide stakeholder value
  > This principle says the governance system exists to meet stakeholder needs and create value from I&T. It does not speak to adapting the system when circumstances change.
- Tailored to enterprise needs
  > This principle uses design factors to customize the governance system when it is designed. Adjusting it each time a design factor changes is the dynamic principle.
- [o] Dynamic governance system
  > A dynamic governance system is reconsidered and adapted whenever one or more design factors, such as strategy or technology, change.
- Holistic approach
  > The holistic principle says the governance system is built from components of different types that work together. It does not address change over time.

Two of COBIT's six governance system principles involve design factors, which is what makes them easy to confuse. Tailored to enterprise needs uses design factors, such as strategy, risk profile, and the role of technology, to customize the governance system in the first place. Dynamic governance system means that when a design factor changes, as Polar's strategy and technology have, the enterprise considers the effect on its governance system and adapts it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00408">

Grizzly Inc. has thorough technology policies, but its projects keep failing: no committee decides among requests, staff lack skills, and no reports track projects. A consultant says decision-making bodies, skills, information, and technology must work together with the policies. Which COBIT 2019 governance system principle does the consultant describe?

- End-to-end governance system
  > This principle is about scope: the governance system covers all of the enterprise's information and technology, not only the IT function. The consultant's point is about combining different kinds of components.
- [o] Holistic approach
  > The holistic approach says a governance system is built from components of different types, such as structures, skills, information, and policies, that work together.
- Tailored to enterprise needs
  > This principle customizes the governance system using design factors such as strategy and risk profile. The consultant is not saying Grizzly's system fits it poorly, but that it relies on one kind of component.
- Governance distinct from management
  > This principle separates the board's governance from management's work, with separate structures for each. The consultant is describing how components work together, not who does which job.

COBIT's governance system principles describe what an enterprise's governance system should be. The holistic approach recognizes that no single component, however well written, can govern I&T alone. Grizzly's policies need decision-making bodies to apply them, people with the skills to carry them out, information to show how projects are doing, and technology to produce that information. Missing any of these, the policies fail, which is what the consultant has diagnosed.

</MultipleChoice>

### Governance Framework Principles (Three) {/* #governance-framework-principles-three */}

These describe the COBIT framework itself, rather than the governance system an enterprise builds with it:

| # | Principle | Meaning |
|---|---|---|
| 1 | **Based on a conceptual model** | The framework rests on a consistent model of key components and relationships |
| 2 | **Open and flexible** | The framework can take in new content and adapt to new issues |
| 3 | **Aligned to major standards** | The framework aligns with related standards, frameworks, and regulations |

<MultipleChoice id="MCQ-ISC-00409">

COBIT 2019 sets out six principles for an enterprise's governance system and three principles for the governance framework itself. Which of the following is one of the governance framework principles?

- Dynamic governance system
  > This is a governance system principle: the enterprise's governance system adapts when design factors, such as strategy or technology, change.
- End-to-end governance system
  > This is a governance system principle: the governance system covers all of the enterprise's information and technology, not only the IT function.
- [o] Open and flexible
  > This governance framework principle says the COBIT framework itself can take in new content and adapt to new issues.
- Tailored to enterprise needs
  > This is a governance system principle: the enterprise customizes its governance system using design factors.

COBIT's governance system principles describe what an enterprise's governance system should be: provide stakeholder value, holistic approach, dynamic governance system, governance distinct from management, tailored to enterprise needs, and end-to-end governance system. Its governance framework principles describe how the framework itself is built: based on a conceptual model, open and flexible, and aligned to major standards. Only "open and flexible" belongs to the second group.

</MultipleChoice>

### Components of a Governance System (Seven) {/* #components-of-a-governance-system-seven */}

| Component | Description |
|---|---|
| **Processes** | Organized practices and activities that achieve objectives and produce outputs |
| **Organizational structures** | The key decision-making bodies, such as the board and its committees |
| **Principles, policies, and procedures** | Guidance that turns desired behavior into practical day-to-day rules |
| **Information** | The information the enterprise produces and uses, including governance information such as reports and plans |
| **Culture, ethics, and behavior** | The behavior of individuals and of the enterprise, which is often underestimated as a success factor |
| **People, skills, and competencies** | The human capabilities needed to make good decisions and carry them out |
| **Services, infrastructure, and applications** | The technology and services that support governance and management |

:::warning

Do not confuse COBIT's **six governance system principles**, which describe what an enterprise's governance system should be, with its **three governance framework principles**, which describe how the COBIT framework itself is built.

:::

ISACA released COBIT 7 in November 2026. The 2027 Blueprint still cites COBIT 2019, and new versions are tested only once the References list them, so study COBIT 2019.

<MultipleChoice id="MCQ-ISC-00410">

Polar Inc.'s policy requires prompt reporting of suspected security incidents, its procedures are clear and current, and every employee is trained to report phishing. A survey finds that most keep quiet after clicking a suspicious link, because managers have publicly criticized those who reported. Which COBIT 2019 component of a governance system is weakest at Polar?

- [o] Culture, ethics, and behavior
  > Employees know the rule and how to follow it but choose not to, because reporting is punished. That is a problem of behavior and culture, the component COBIT says is often underestimated.
- Principles, policies, and procedures
  > Polar's policy and procedures already require prompt reporting and are clear and current. The rules are not the problem.
- People, skills, and competencies
  > Every employee has been trained to recognize and report phishing, so the skill is there. The problem is the willingness to use it.
- Organizational structures
  > Organizational structures are decision-making bodies such as the board and its committees. Nothing in the facts points to a missing or failing body.

COBIT's seven components of a governance system work together, and a weakness in one can undo the others. Polar's policies, procedures, and training are sound, but managers who blame people for reporting mistakes create a culture in which incidents go unreported. Culture, ethics, and behavior is the component COBIT singles out as often underestimated, and fixing it takes leadership action, such as thanking people who report incidents, rather than another policy.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00411">

Kodiak Partners' policy requires its IT steering committee to approve every large technology project and extension. The committee's experienced members meet monthly but receive no reports on project costs, schedules, or risks. Which COBIT 2019 component of a governance system is weakest at Kodiak?

- Organizational structures
  > The steering committee is the decision-making body, and it exists and meets monthly. The body is in place; it lacks what it needs to decide well.
- People, skills, and competencies
  > The committee's members have the experience to judge projects. Their skills cannot make up for the reports they never receive.
- Principles, policies, and procedures
  > Kodiak's policy already requires the committee to approve large projects and extensions. The rule exists; the committee lacks the facts to apply it.
- [o] Information
  > COBIT treats the information the enterprise produces and uses, including governance information such as reports, as a component of its own. The committee has none on project performance.

COBIT 2019 builds a governance system from seven components that must work together. Kodiak has the structure (the committee), the people (experienced members), and the policy (approval of large projects), but no information about how projects are doing, so its approvals are uninformed. Information, including the reports and plans that governance bodies rely on, is the component that is missing here, and fixing it means regular reports on cost, schedule, and risk to the committee.

</MultipleChoice>

### Design Factors and Focus Areas {/* #design-factors-and-focus-areas */}

<Picture name="review-talk" />

COBIT 2019 offers a core model of 40 governance and management objectives, but it does not expect every enterprise to give them equal weight. Two concepts adapt the model to the enterprise.

**Design factors** are factors that can influence the design of an enterprise's governance system and position it for success in its use of I&T. COBIT lists 11: enterprise strategy, enterprise goals, risk profile, I&T-related issues, threat landscape, compliance requirements, role of IT, sourcing model for IT, IT implementation methods, technology adoption strategy, and enterprise size. Four of them describe how the enterprise uses IT and are easy to mix up:

| Design Factor | What It Describes | Possible Values |
|---|---|---|
| **Role of IT** | How important IT is to running and innovating the business | Support, factory, turnaround, or strategic |
| **Sourcing model for IT** | Where the enterprise gets its IT | Outsourcing, cloud, insourced, or hybrid |
| **IT implementation methods** | How the enterprise builds and changes its IT | Agile, DevOps, traditional, or hybrid |
| **Technology adoption strategy** | How quickly the enterprise takes up new technology | First mover, follower, or slow adopter |

Design factors are what two of the governance system principles refer to: the enterprise uses them to tailor its governance system to its needs, and it revisits the design when one of them changes, which keeps the system dynamic.

A **focus area** is a governance topic, domain, or issue that a collection of governance and management objectives and their components can address. COBIT's examples include small and medium enterprises, cybersecurity, digital transformation, cloud computing, privacy, and DevOps. Guidance for a focus area can include variants of the generic components suited to the topic. Because new topics keep arising, the number of focus areas is virtually unlimited, which is part of what makes COBIT open and flexible.

<MultipleChoice id="MCQ-ISC-00412">

Panda Industries runs its accounting, payroll, and customer systems as cloud services, and a managed service firm runs its few servers. Its leaders adopt new technology only after competitors have proven it. Which of the following COBIT 2019 design factors describes Panda's reliance on cloud and managed service providers?

- [o] Sourcing model for IT
  > The sourcing model describes where the enterprise gets its IT: outsourcing, cloud, insourced, or a hybrid. Panda relies on cloud services and an outside firm.
- IT implementation methods
  > This factor describes how the enterprise builds and changes its IT, such as with agile, DevOps, or traditional methods. It says nothing about who provides the IT.
- Role of IT
  > The role of IT describes how important IT is to running and innovating the business, from support to strategic. It does not describe where the IT comes from.
- Technology adoption strategy
  > This factor describes how quickly an enterprise takes up new technology. Panda's wait-and-see habit is a separate fact; the question asks about its reliance on providers.

COBIT 2019 lists 11 design factors that shape an enterprise's governance system. Four of them describe how the enterprise uses IT: the role of IT (support, factory, turnaround, or strategic), the sourcing model for IT (outsourcing, cloud, insourced, or hybrid), IT implementation methods (agile, DevOps, traditional, or hybrid), and technology adoption strategy (first mover, follower, or slow adopter). Panda's reliance on cloud providers and a managed service firm is its sourcing model. Its habit of waiting for competitors to prove new technology describes its technology adoption strategy, a different factor.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00413">

The board of Bear Co., which relies more on cloud computing each year, wants COBIT 2019 guidance on the governance and management objectives most relevant to that topic, with versions of their components suited to it. Under COBIT 2019, what is cloud computing in this sense?

- A design factor
  > Design factors, such as the sourcing model for IT, describe the enterprise's situation and shape the design of its governance system. A topic addressed by a set of objectives and component variants is a focus area.
- [o] A focus area
  > A focus area is a governance topic, domain, or issue that a collection of governance and management objectives and their components can address, and cloud computing is one of COBIT's examples.
- A governance framework principle
  > The framework principles describe COBIT itself: based on a conceptual model, open and flexible, and aligned to major standards. Being open and flexible is what allows new focus areas, but a topic is not a principle.
- A management domain
  > The four management domains (APO, BAI, DSS, and MEA) group management objectives by the kind of work. Cloud computing is a topic that draws on objectives across them.

COBIT 2019 adapts its core model in two ways. Design factors, such as the enterprise's strategy, risk profile, and sourcing model, describe the enterprise and shape the design of its governance system. Focus areas are topics, such as small and medium enterprises, cybersecurity, digital transformation, cloud computing, privacy, and DevOps, each addressed by a collection of objectives and components, with variants suited to the topic. Bear's board is asking for guidance on a topic, so cloud computing here is a focus area. Bear's growing use of the cloud does bear on one of its design factors, the sourcing model for IT, but that is not what the board asked for.

</MultipleChoice>

### The Goals Cascade {/* #the-goals-cascade */}

<Picture name="courthouse" />

Stakeholder needs, such as "grow without breaking the law," are too broad to tell an enterprise which of COBIT's 40 objectives deserve the most attention. The **goals cascade** translates them in steps:

1. **Stakeholder drivers and needs.** Drivers such as changes in strategy, in regulation, or in technology shape what stakeholders need from the enterprise.
2. **Enterprise goals.** The needs become goals for the business. COBIT defines 13 generic enterprise goals, such as managed business risk and compliance with external laws and regulations, organized by the four dimensions of a balanced scorecard: financial, customer, internal, and growth.
3. **Alignment goals.** The enterprise goals become goals for I&T, stating what I&T must deliver to support the business. COBIT defines 13, also organized by balanced scorecard dimensions, such as managed I&T-related risk, and security of information, processing infrastructure and applications, and privacy.
4. **Governance and management objectives.** The enterprise gives priority to the objectives that serve its most important alignment goals.

Enterprise goals are also one of the 11 design factors, so the cascade is one way an enterprise tailors its governance system. For example, Bear Co.'s shareholders and regulators need it to comply with a growing body of privacy and financial reporting rules, so its board makes compliance with external laws and regulations a top enterprise goal. That goal cascades to the alignment goal of I&T compliance and support for business compliance with external laws and regulations, which leads Bear to emphasize objectives such as MEA03, Managed Compliance With External Requirements.

```drawing
# COBIT 2019 goals cascade into governance (EDM) and management (APO, BAI, DSS, MEA)
text: Two-part diagram of COBIT 2019. Across the top, the four-step goals cascade translates stakeholder drivers and needs into 13 enterprise goals, then into 13 alignment goals for I&T, and finally into 40 prioritized governance and management objectives. Below, those objectives split into two distinct layers: Governance by the board in the EDM domain (Evaluate, Direct, and Monitor), and Management in four domains that plan, build, run, and monitor: APO (Align, Plan, and Organize), BAI (Build, Acquire, and Implement), DSS (Deliver, Service, and Support), and MEA (Monitor, Evaluate, and Assess).
svg h=600
<rect x="4" y="8" width="368" height="134" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="188" y="60" text-anchor="middle" font-weight="500">1. Stakeholder needs</text>
<text class="ax sm" x="188" y="108" text-anchor="middle">Strategy, laws, tech</text>
<path d="M382 75H426M412 63L426 75L412 87" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="436" y="8" width="368" height="134" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="620" y="60" text-anchor="middle" font-weight="500">2. Enterprise goals</text>
<text class="ax sm" x="620" y="108" text-anchor="middle">13 business goals</text>
<path d="M814 75H858M844 63L858 75L844 87" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="868" y="8" width="368" height="134" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="1052" y="60" text-anchor="middle" font-weight="500">3. Alignment goals</text>
<text class="ax sm" x="1052" y="108" text-anchor="middle">13 I&amp;T delivery goals</text>
<path d="M1246 75H1290M1276 63L1290 75L1276 87" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="1300" y="8" width="376" height="134" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="1488" y="60" text-anchor="middle" font-weight="500">4. COBIT objectives</text>
<text class="sm" x="1488" y="108" text-anchor="middle" fill="var(--on-tint)">40 prioritized objectives</text>
<path d="M1488 148V200M1476 186L1488 200L1500 186" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="4" y="210" width="1672" height="122" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="36" y="260" font-weight="500">Governance (Board of Directors): EDM</text>
<text class="sm" x="36" y="306" fill="var(--on-tint)">Evaluate stakeholder needs, Direct priorities and risk limits, Monitor results against direction</text>
<path d="M460 338V394M448 380L460 394L472 380" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<text class="ax sm" x="486" y="378">Direction and priorities</text>
<path d="M1210 394V338M1198 352L1210 338L1222 352" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<text class="ax sm" x="1184" y="378" text-anchor="end">Performance reports</text>
<rect x="4" y="404" width="1672" height="188" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="36" y="452" font-weight="500">Management (Executive and IT): Plan, Build, Run, Monitor</text>
<rect x="22" y="476" width="396" height="96" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text x="220" y="518" text-anchor="middle" font-weight="500">APO (Plan)</text>
<text class="ax" style="font-size:28px" x="220" y="556" text-anchor="middle">Align, Plan, Organize</text>
<rect x="434" y="476" width="396" height="96" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text x="632" y="518" text-anchor="middle" font-weight="500">BAI (Build)</text>
<text class="ax" style="font-size:28px" x="632" y="556" text-anchor="middle">Build, Acquire, Implement</text>
<rect x="846" y="476" width="396" height="96" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text x="1044" y="518" text-anchor="middle" font-weight="500">DSS (Run)</text>
<text class="ax" style="font-size:28px" x="1044" y="556" text-anchor="middle">Deliver, Service, Support</text>
<rect x="1258" y="476" width="396" height="96" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text x="1456" y="518" text-anchor="middle" font-weight="500">MEA (Monitor)</text>
<text class="ax" style="font-size:28px" x="1456" y="556" text-anchor="middle">Monitor, Evaluate, Assess</text>
[phone]
svg h=1040 w=760
<rect x="4" y="8" width="752" height="72" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="380" y="56" text-anchor="middle" font-weight="500">1. Stakeholder drivers and needs</text>
<path d="M380 86V112M368 100L380 112L392 100" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="4" y="120" width="752" height="72" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="380" y="168" text-anchor="middle" font-weight="500">2. Enterprise goals (13 business goals)</text>
<path d="M380 198V224M368 212L380 224L392 212" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="4" y="232" width="752" height="72" rx="10" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="380" y="280" text-anchor="middle" font-weight="500">3. Alignment goals (13 I&amp;T goals)</text>
<path d="M380 310V336M368 324L380 336L392 324" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="4" y="344" width="752" height="72" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text class="sm" x="380" y="391" text-anchor="middle" font-weight="500">4. 40 Governance / management objectives</text>
<path d="M380 422V456M368 444L380 456L392 444" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="4" y="466" width="752" height="148" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="4" />
<text x="28" y="514" font-weight="500">Governance (Board): EDM</text>
<text class="sm" x="28" y="558" fill="var(--on-tint)">Evaluate needs, Direct priorities,</text>
<text class="sm" x="28" y="596" fill="var(--on-tint)">Monitor results against direction</text>
<path d="M380 620V656M368 644L380 656L392 644" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<rect x="4" y="666" width="752" height="366" rx="12" fill="var(--track)" stroke="var(--line)" stroke-width="3" />
<text x="28" y="714" font-weight="500">Management (Plan, Build, Run, Monitor)</text>
<rect x="24" y="734" width="712" height="62" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text x="44" y="776" font-weight="500">APO:</text><text class="ax sm" x="150" y="776">Align, Plan, and Organize</text>
<rect x="24" y="808" width="712" height="62" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text x="44" y="850" font-weight="500">BAI:</text><text class="ax sm" x="150" y="850">Build, Acquire, and Implement</text>
<rect x="24" y="882" width="712" height="62" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text x="44" y="924" font-weight="500">DSS:</text><text class="ax sm" x="150" y="924">Deliver, Service, and Support</text>
<rect x="24" y="956" width="712" height="62" rx="8" fill="var(--page)" stroke="var(--line)" stroke-width="3" />
<text x="44" y="998" font-weight="500">MEA:</text><text class="ax sm" x="150" y="998">Monitor, Evaluate, and Assess</text>
```

<MultipleChoice id="MCQ-ISC-00414">

Polar Inc.'s board has ranked managed business risk as its most important enterprise goal for the next three years. Polar's IT function combines in-house staff with cloud services. Before deciding which COBIT 2019 governance and management objectives to emphasize, Polar's CIO follows the goals cascade. Into what should the CIO translate the enterprise goal next?

- [o] Alignment goals, such as managed I&T-related risk
  > In the goals cascade, enterprise goals translate into alignment goals, which state what I&T must deliver to support them. The alignment goals then guide which objectives to prioritize.
- Stakeholder drivers and needs, such as new regulations
  > Drivers and needs start the cascade and come before enterprise goals. Polar has already moved past them by ranking its enterprise goals.
- Focus areas, such as cybersecurity and cloud computing
  > Focus areas are topics addressed by collections of objectives and components. They are not a step in the goals cascade.
- Components, such as processes and organizational structures
  > Components are what an enterprise uses to achieve its objectives. The cascade runs from goals to objectives, and the step between enterprise goals and objectives is alignment goals.

COBIT 2019's goals cascade turns stakeholder drivers and needs into enterprise goals, enterprise goals into alignment goals, and alignment goals into priorities among the governance and management objectives. Managed business risk is one of the 13 enterprise goals. It cascades to alignment goals such as managed I&T-related risk, which in turn point to the objectives Polar should emphasize. Polar's mix of in-house and cloud IT reflects a design factor, its sourcing model for IT, and does not change the order of the cascade.

</MultipleChoice>

---

## How the Frameworks Fit Together {/* #how-the-frameworks-fit-together */}

<Picture name="law-books" />

The five frameworks do not compete. Each answers a different question, and many organizations use several at once. It helps to sort them by level. **COBIT 2019** works at the level of enterprise **governance**: how the board and management govern and manage information and technology as a whole, of which cybersecurity is one part. The **NIST CSF** works at the level of **outcomes**: it describes what a cybersecurity program should achieve, and the **Privacy Framework** does the same for privacy, but neither says exactly which controls to use. **SP 800-53** and the **CIS Controls** work at the level of **controls**: they supply the specific safeguards that produce those outcomes, SP 800-53 as a comprehensive catalog to select from and the CIS Controls as a short, prioritized list.

| Framework | Main Question It Answers | Level | How It Scales |
|---|---|---|---|
| **NIST CSF 2.0** | What cybersecurity outcomes should we achieve? | Outcomes | Tiers 1-4; Current and Target Profiles |
| **NIST Privacy Framework** | What privacy outcomes should we achieve? | Outcomes | Implementation Tiers; Profiles |
| **NIST SP 800-53 Rev. 5** | Which security and privacy controls protect our systems? | Controls | Baselines (in SP 800-53B) and tailoring |
| **CIS Controls v8.1** | Which safeguards should we put in place first? | Controls | Implementation Groups IG1-IG3 |
| **COBIT 2019** | How should the enterprise govern and manage I&T? | Governance | Design factors tailor the governance system |

<Picture name="siem-log-radar" />

The frameworks are built to connect. The CSF calls its links to other documents **Informative References**, and NIST publishes mappings from CSF outcomes to SP 800-53 controls, among others. The CIS Controls assign each safeguard to one of the CSF's security functions, which is why version 8.1 added Govern, and CIS publishes a mapping of v8.1 to CSF 2.0. The Privacy Framework shares the CSF's structure and relies on the CSF's Detect, Respond, and Recover functions for privacy events caused by security failures. COBIT's principle that a framework should be **aligned to major standards** means it is designed to sit alongside the others, and its governance objectives meet the CSF where the CSF's Govern function sets strategy, roles, policy, and oversight.

**Example:** **Polar Inc.**'s board uses COBIT 2019's governance domain to evaluate the company's technology needs, direct its priorities (including how much cybersecurity risk it will accept), and monitor results. The CISO turns that direction into a CSF Target Profile, compares it with the Current Profile, and finds gaps in Protect and Recover. To close them, Polar adopts the CIS Controls' IG2 safeguards, such as multifactor authentication and tested data recovery. For one payroll system that Polar runs on behalf of a federal agency, the agency requires SP 800-53 controls, so Polar selects and tailors them for that system. When the marketing team plans a loyalty app that tracks shoppers' locations, the privacy officer uses the Privacy Framework to assess the risk to the shoppers. Each framework does a different job in the same program.

<MultipleChoice id="MCQ-ISC-00415">

After comparing Bear Co.'s NIST CSF Current Profile with its Target Profile, the CISO finds gaps in the Protect Function. With a small IT team and no security specialists, the CISO wants a short, prioritized list of specific safeguards with a clear starting point. Which of the following frameworks best meets this need?

- COBIT 2019
  > COBIT works at the level of enterprise governance of information and technology. It does not supply a prioritized list of security safeguards.
- NIST Privacy Framework
  > The Privacy Framework describes privacy outcomes, at the same level as the CSF. It does not supply specific security safeguards.
- NIST SP 800-53, Revision 5
  > SP 800-53 supplies controls, but as a comprehensive catalog from which an organization selects and tailors. It is not a short, prioritized list.
- [o] CIS Controls v8.1
  > The CIS Controls are a short, prioritized set of safeguards, and Implementation Group 1 gives a small team with limited expertise a clear place to start.

The frameworks work at different levels. COBIT governs I&T at the enterprise level, the CSF and the Privacy Framework describe outcomes, and SP 800-53 and the CIS Controls supply the controls that produce those outcomes. Between the two control sources, SP 800-53 is a comprehensive catalog to select and tailor from, while the CIS Controls are a short, prioritized list grouped into Implementation Groups, which suits a small team closing gaps in Protect.

</MultipleChoice>

---

## Summary {/* #summary */}

| Source | Key Takeaway |
|---|---|
| NIST CSF 2.0 | Core (six functions, G-I-P-D-R-R), Tiers (1-4), and Organizational Profiles (current and target) |
| NIST Privacy Framework | Core (Identify-P, Govern-P, Control-P, Communicate-P, Protect-P), Profiles, and Implementation Tiers |
| NIST SP 800-53 Rev. 5 | Control catalog; required for federal systems, usable by anyone; 20 families |
| CIS Controls v8.1 | 18 prioritized Controls; Implementation Groups IG1, IG2, and IG3 |
| COBIT 2019 | Governance distinct from management; 6 system principles, 3 framework principles, 7 components |
| How they fit | COBIT for governance, the CSF and Privacy Framework for outcomes, SP 800-53 and the CIS Controls for controls that map to those outcomes |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00046 */} **Polar Inc.** has completed a Current Profile under the NIST CSF, and its CISO recommends building a Target Profile. A board member asks how a Profile differs from a Tier. How should the CISO answer?

2. {/* #PRB-ISC-00047 */} **Grizzly Inc.** is building its CSF Current Profile. Assign each activity to one of the six CSF 2.0 Functions: (a) the board approves a cybersecurity risk management strategy and sets expectations for suppliers' cybersecurity; (b) IT keeps an inventory of the company's hardware, software, and data; (c) employees sign in with multifactor authentication; (d) a security team monitors network traffic for unusual activity; (e) after ransomware is found, the team contains it and reports it to law enforcement; (f) the team restores systems from backups and tells customers when service is back.

3. {/* #PRB-ISC-00048 */} **Panda Industries** gives its warehouse workers an app that tracks their locations to plan shifts. The app works exactly as designed and has never been breached, but it keeps recording workers' locations after they clock out. (a) Is this a privacy risk, a cybersecurity risk, or both? (b) Name the three parts of the NIST Privacy Framework and the five Functions of its Core. (c) If attackers later steal the location data, where does the Privacy Framework point Panda for detecting, responding to, and recovering from the event?

4. {/* #PRB-ISC-00049 */} A consultant tells **Kodiak Partners**, a private company, three things about NIST SP 800-53: (a) it applies only to federal agencies, so private companies cannot use it; (b) each control names the job title responsible for it; (c) the physical security of the data center that 30 of Kodiak's systems rely on must be implemented separately for each system. Evaluate each statement. Who decides which controls Kodiak needs?

5. {/* #PRB-ISC-00050 */} **Cub Accounting**, a 20-person firm with no security staff, wants to start with the CIS Controls. (a) Which Implementation Group fits it? (b) Which Control addresses each problem: (i) unknown laptops appear on the office network; (ii) the accounts of employees who left months ago are still active; (iii) after a ransomware attack, the firm could not restore its files; (iv) no one has ever evaluated the cloud payroll provider that holds employees' data; (v) staff keep clicking links in phishing emails?

6. {/* #PRB-ISC-00051 */} Classify each statement as a COBIT 2019 governance system principle, a governance framework principle, or a component of a governance system: (a) the board evaluates, directs, and monitors, while management plans, builds, runs, and monitors; (b) the framework is kept in line with related standards and frameworks so it can be used alongside them; (c) culture, ethics, and behavior; (d) the governance system covers information and technology used throughout the enterprise, not only in the IT department; (e) the framework can take in new content to address new issues; (f) an IT steering committee that oversees major technology projects.

7. {/* #PRB-ISC-00052 */} **Sun Bear Co.**'s CFO asks which of the five frameworks fits each need: (a) a short, prioritized list of safeguards for a small IT team; (b) a common language for telling the board which cybersecurity outcomes the company achieves now and which it wants to achieve; (c) the detailed control catalog required for a system the company operates on behalf of a federal agency; (d) a structure for how the board governs information and technology across the enterprise; (e) a way to manage the risks that individuals face from the company's use of their data.

:::tip[Answers]

1. **Tiers** (Partial, Risk Informed, Repeatable, Adaptive) describe how rigorous and mature the organization's cybersecurity risk governance and management **practices** are. **Profiles** describe the specific cybersecurity **outcomes** from the CSF Core that the organization achieves now (Current Profile) or wants to achieve (Target Profile). An organization at Tier 2 might have a Current Profile that is strong in Protect but weak in Respond and Recover. The Tier speaks to how the organization manages risk; the Profile speaks to what it accomplishes.

2. (a) **Govern**, which covers risk management strategy, policy, oversight, and supply chain risk management. (b) **Identify** (asset management). (c) **Protect** (identity management, authentication, and access control). (d) **Detect** (continuous monitoring). (e) **Respond** (incident mitigation and reporting). (f) **Recover** (recovery plan execution and recovery communication).

3. (a) A **privacy risk**, but not a cybersecurity risk. Nothing has threatened the confidentiality, integrity, or availability of the data; the problem comes from the data processing itself, which can harm workers even though the system works as designed. (b) The **Framework Core**, **Framework Profiles**, and **Framework Implementation Tiers**; the Core's Functions are **Identify-P, Govern-P, Control-P, Communicate-P, and Protect-P**. (c) A theft would be a cybersecurity-related privacy event. Protect-P covers the safeguards meant to prevent it, and for detecting, responding, and recovering, the Privacy Framework points Panda to the **CSF's Detect, Respond, and Recover** Functions.

4. (a) **Wrong.** The controls are required for federal information systems, but Revision 5 wrote them as outcomes so that any organization, including a private company, can adopt them voluntarily. (b) **Wrong.** Revision 5 removed references to who carries out each control, for the same reason. (c) **Wrong.** The data center's physical security can be a **common control**, implemented once and inherited by all 30 systems. Kodiak itself decides which controls it needs, by managing risk through a defined process, then selecting and tailoring controls to its systems and risk tolerance, implementing them, assessing them, and monitoring them over time.

5. (a) **IG1**, essential cyber hygiene for small organizations with limited IT and security expertise. (b) (i) Control 1, **Inventory and Control of Enterprise Assets**; (ii) Control 5, **Account Management**; (iii) Control 11, **Data Recovery**; (iv) Control 15, **Service Provider Management**; (v) Control 14, **Security Awareness and Skills Training**, with Control 9, **Email and Web Browser Protections**, as the technical defense.

6. (a) Governance system principle: **governance distinct from management**. (b) Governance framework principle: **aligned to major standards**. (c) Component: **culture, ethics, and behavior**. (d) Governance system principle: **end-to-end governance system**. (e) Governance framework principle: **open and flexible**. (f) Component: **organizational structures**.

7. (a) The **CIS Controls**, starting with IG1. (b) The **NIST CSF**, through its Current and Target Profiles. (c) **NIST SP 800-53**. (d) **COBIT 2019**. (e) The **NIST Privacy Framework**.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00416">

Grizzly Inc.'s new CISO plans to adopt NIST CSF 2.0 one Function at a time: Govern this year, Identify next year, and so on, reaching Recover in the sixth year. Grizzly's practices are at Tier 2, Risk Informed. Which of the following statements best evaluates the plan?

- The plan fits the CSF, which treats the Functions as a sequence
  > The CSF does not order the Functions. They are meant to operate at the same time and continuously, so Grizzly cannot leave Respond and Recover for later years.
- The plan should begin with Identify, since Govern was added last
  > Govern is the newest Function, but it does not come last in any sense: it sits at the center and informs how the organization carries out the other five.
- [o] The Functions work concurrently, with Govern informing the rest
  > All six Functions operate at the same time and continuously, with Govern at the center shaping the others, so a program that takes them one at a time misreads the framework.
- The plan needs only five years, because Govern replaced Identify
  > CSF 2.0 added Govern as a sixth Function. Govern took over some activities that CSF 1.1 had placed under Identify, such as risk management strategy, but Identify remains.

The CSF 2.0 Core has six Functions: Govern, Identify, Protect, Detect, Respond, and Recover. They are not steps to complete in order. They operate concurrently and continuously, and Govern sits at the center, informing how the organization carries out the other five. A plan that leaves incident response and recovery for the fifth and sixth years would leave Grizzly unable to handle an incident in the meantime. Grizzly's Tier describes how rigorous its practices are and does not change how the Functions relate.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00417">

Panda Industries' privacy officer inventories the systems that process employees' personal data, maps their data actions, and assesses which are problematic for employees and how likely and severe the problems would be. Panda also posts a notice of its data practices. Which NIST Privacy Framework Core Function includes the inventory, mapping, and assessment?

- [o] Identify-P
  > Identify-P is about understanding the privacy risks to individuals that arise from data processing, which starts with inventorying and mapping the processing and assessing its risks.
- Govern-P
  > Govern-P builds the governance structure for privacy risk management, such as policies, roles, and risk strategy. Finding and assessing the specific risks is Identify-P.
- Control-P
  > Control-P manages data with enough granularity to manage privacy risk, such as honoring preferences and deleting data. It acts on risks that Identify-P has found.
- Communicate-P
  > Communicate-P covers the notice, which explains Panda's practices to employees. The question asks about the inventory, mapping, and assessment.

The Privacy Framework Core's Identify-P Function builds the understanding needed to manage privacy risk to individuals from data processing. Inventorying systems and mapping their data actions shows what processing takes place, and a privacy risk assessment finds the problematic data actions and estimates the likelihood and impact of the problems they could cause. Those results then inform the work of the other four Functions.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00418">

Kodiak Partners' IT director tells its board that NIST SP 800-53, Revision 5, deals only with deliberate cyberattacks, so Kodiak will need a separate source of controls for floods, power failures, and employee mistakes. Kodiak is a private company with no government contracts. Which of the following statements best responds to the director?

- Its controls address hostile cyberattacks and nothing else
  > The catalog's purpose is broader. It protects against hostile attacks but also against human errors, natural disasters, structural failures, and other threats.
- [o] Its controls also address disasters, failures, and human errors
  > SP 800-53 aims to protect organizations, individuals, and the nation from a wide range of threats and risks, including natural disasters, structural failures, and human errors as well as hostile attacks.
- Its controls address only threats to federal information systems
  > The controls are required for federal systems, but Revision 5 made them usable by any organization, and the threats they address are not limited to federal systems.
- Its controls address only privacy risks from processing personal data
  > Revision 5 integrated privacy controls into the catalog, but it remains a catalog of security and privacy controls against a wide range of threats.

SP 800-53 states its purpose broadly: its security and privacy controls protect organizational operations and assets, individuals, other organizations, and the nation from a diverse set of threats and risks, including hostile attacks, human errors, natural disasters, structural failures, foreign intelligence entities, and privacy risks. Kodiak can draw its controls for floods, power failures, and employee mistakes from the same catalog: the Physical and Environmental Protection family, whose controls include emergency power and water damage protection, guards the facility itself, Contingency Planning restores operations after a disruption, and Awareness and Training reduces mistakes. As a private company, Kodiak uses the catalog voluntarily.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00419">

Kodiak Partners uses NIST SP 800-53, Revision 5, and the CIS Controls v8.1. Its email gateway filters malicious attachments, and it plans to train every employee to recognize and report phishing emails. In which SP 800-53 control family and which CIS Control will it find this training, respectively?

- [o] Awareness and Training (AT); Control 14, Security Awareness and Skills Training
  > SP 800-53's Awareness and Training family covers training the workforce, and CIS Control 14, Security Awareness and Skills Training, builds a program that makes the workforce security conscious.
- Awareness and Training (AT); Control 9, Email and Web Browser Protections
  > The family is right, but Control 9, Email and Web Browser Protections, is the technical defense, like Kodiak's gateway. Training people is Control 14.
- Personnel Security (PS); Control 14, Security Awareness and Skills Training
  > The CIS Control is right, but Personnel Security covers matters such as screening, transfers, and terminations. Training is in Awareness and Training.
- System and Information Integrity (SI); Control 14, Security Awareness and Skills Training
  > The CIS Control is right, but System and Information Integrity covers technical protections such as malicious code protection and monitoring. Training people is Awareness and Training.

Both frameworks treat training as a control of its own. In SP 800-53, the Awareness and Training (AT) family covers security and privacy awareness and training for the workforce. Among the CIS Controls, Control 14, Security Awareness and Skills Training, calls for a program that influences the workforce's behavior to reduce cybersecurity risk. Kodiak's email gateway is a technical control: Control 9 among the CIS Controls, and the System and Information Integrity family in SP 800-53.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00420">

Polar Inc. has an IT staff that manages its infrastructure, several departments with different risk profiles, and sensitive customer data. It employs no security specialists, and its data is not subject to special regulatory oversight. Polar is adopting the CIS Controls v8.1. Which of the following safeguards should it implement?

- IG1 safeguards only
  > IG1 is essential cyber hygiene for small organizations with limited IT and security expertise. Polar's more complex environment and sensitive data call for IG2.
- IG2 safeguards only
  > Polar fits IG2, but each Implementation Group builds on the one before it, so IG2 includes the IG1 safeguards.
- [o] IG1 and IG2 safeguards
  > Polar's complex IT and sensitive data fit IG2, and IG2 consists of the IG1 safeguards plus those for greater risk exposure.
- IG1, IG2, and IG3 safeguards
  > IG3 adds advanced safeguards for organizations with security specialists and data subject to regulatory oversight. Polar has neither.

The CIS Controls group their safeguards into three Implementation Groups. IG1 is essential cyber hygiene for small organizations with limited IT and security expertise; IG2 serves organizations with more complex IT and more sensitive data; and IG3 serves organizations with security specialists and data subject to regulatory oversight. Polar fits IG2. Because each group builds on the one before it, adopting IG2 means implementing the IG1 safeguards plus the IG2 safeguards.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00421">

Grizzly Inc. classifies its data by sensitivity, keeps an inventory of where its sensitive data is stored, sets a retention period for each type of data, and securely erases data when its retention period ends. Grizzly also backs up its servers every night. Which of the CIS Controls v8.1 do the classification, retention, and disposal practices carry out?

- Control 1, Inventory and Control of Enterprise Assets
  > Control 1 inventories the devices connected to the environment. Grizzly's inventory is of where its data is stored, and its practices govern the data itself.
- [o] Control 3, Data Protection
  > Control 3 calls for processes and controls to identify, classify, securely handle, retain, and dispose of data, which is what Grizzly does.
- Control 8, Audit Log Management
  > Control 8 collects, reviews, and retains audit logs that help detect and recover from attacks. Grizzly's retention periods apply to its business data, not to logs.
- Control 11, Data Recovery
  > Control 11 covers backup and recovery, like Grizzly's nightly backups. Classifying data and disposing of it on schedule is data protection.

CIS Control 3, Data Protection, covers the life cycle of data: identifying it, classifying it, handling it securely, retaining it as long as needed, and disposing of it securely. Grizzly's classification scheme, data inventory, retention periods, and secure erasure all serve that Control. Its nightly backups fall under Control 11, Data Recovery, which restores assets to a trusted state after an incident.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00422">

Polar Inc.'s IT operations team runs the daily processing schedule, handles users' service requests and incidents, finds the root causes of recurring problems, and keeps the continuity plan for its data center current. Polar's board approved the IT strategy last spring. Under COBIT 2019, in which of the following domains do the operations team's activities fall?

- Evaluate, Direct and Monitor (EDM)
  > EDM is the governance domain, where the board evaluates, directs, and monitors, as when it approved the IT strategy. Running daily operations is management's work.
- Align, Plan and Organize (APO)
  > APO is where management plans and organizes I&T, such as its strategy, architecture, and budgets. The operations team is running services, not planning them.
- Build, Acquire and Implement (BAI)
  > BAI covers building or acquiring solutions and putting them in place. The team is operating and supporting existing services.
- [o] Deliver, Service and Support (DSS)
  > DSS is the management domain for delivering and operating I&T services: running operations, handling service requests and incidents, managing problems, and keeping continuity plans current.

COBIT's four management domains follow a cycle of plan (APO), build (BAI), run (DSS), and monitor (MEA), under the board's governance in EDM. Running the processing schedule, handling service requests and incidents, managing recurring problems, and maintaining continuity are all part of running I&T services, so they fall in DSS. The board's approval of the strategy is governance, in EDM.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00423">

Bear Co.'s governance system for I&T covers only the systems its IT department runs, but sales and marketing have subscribed on their own to cloud applications that hold customer data. A consultant says the system must cover all information and technology used in the enterprise. Which COBIT 2019 governance system principle does the consultant describe?

- Holistic approach
  > The holistic approach is about building the governance system from different kinds of components that work together. The consultant's point is about how far the system reaches.
- Governance distinct from management
  > This principle separates the board's governance from management's work. The problem is not who does which job but that some technology sits outside the system.
- [o] End-to-end governance system
  > An end-to-end governance system covers all of the enterprise's information and technology, not just the IT function, including applications that business units buy on their own.
- Provide stakeholder value
  > This principle says the governance system exists to satisfy stakeholder needs and create value from I&T. It does not define what the system must cover.

COBIT 2019's end-to-end governance system principle says the governance system should cover the enterprise's information and technology as a whole, not only what the IT function runs. Cloud applications that sales and marketing bought directly, and the customer data in them, are part of the enterprise's I&T, so Bear's governance system must reach them. The other principles concern what the system is built from, who governs and who manages, and why the system exists.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00424">

Grizzly Inc. has an approved vendor evaluation policy, a vendor risk committee that meets monthly, and a process for collecting vendors' security reports. The analysts who review the reports were never trained to read them and have approved vendors with serious control failures. Which COBIT 2019 component of a governance system is weakest at Grizzly?

- Culture, ethics, and behavior
  > Nothing suggests that the analysts are unwilling to apply the policy or that the culture discourages them. They lack the knowledge to read the reports.
- Organizational structures
  > The vendor risk committee is the decision-making body, and it exists and meets monthly.
- Principles, policies, and procedures
  > Grizzly's policy for evaluating vendors is approved and in place. The rule exists; the people applying it cannot.
- [o] People, skills, and competencies
  > This component covers the human capabilities needed to make good decisions and carry them out. Analysts who cannot read security reports lack the skills their role requires.

COBIT's seven components of a governance system must work together. Grizzly has the policy, the committee, a process that gathers the reports, and the information in them, but the people reviewing the reports lack the skills to judge them, so serious failures slip through. The fix is training, or hiring for the needed competencies, rather than another policy or committee.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00425">

Bear Co. is comparing the control sources it could use for its security program. Which framework scales through Implementation Groups, and which scales through control baselines and tailoring, respectively?

- [o] CIS Controls v8.1; NIST SP 800-53, Revision 5
  > The CIS Controls group their safeguards into IG1, IG2, and IG3, and SP 800-53 scales through baselines, published in SP 800-53B, that organizations then tailor.
- CIS Controls v8.1; COBIT 2019
  > The CIS Controls use Implementation Groups, but COBIT adapts the governance system through design factors and focus areas, not control baselines.
- NIST CSF 2.0; NIST SP 800-53, Revision 5
  > SP 800-53 uses baselines and tailoring, but the CSF scales through its Tiers and its Current and Target Profiles, not Implementation Groups.
- NIST SP 800-53, Revision 5; CIS Controls v8.1
  > This reverses the two. Implementation Groups belong to the CIS Controls, and baselines and tailoring to SP 800-53.

The frameworks scale in different ways. The CIS Controls, a short prioritized list, let an organization start with IG1's essential hygiene and add the IG2 and IG3 safeguards as its risks grow. SP 800-53, a comprehensive catalog, offers control baselines in SP 800-53B as starting points, which organizations tailor to their systems, including by setting organization-defined parameters. The CSF scales through Tiers and Profiles, and COBIT through design factors.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00426">

Polar Inc.'s board uses COBIT 2019 to govern information and technology, and its CISO uses NIST CSF 2.0, SP 800-53, and the CIS Controls for the cybersecurity program. A director asks whether COBIT is meant to work alongside these other frameworks or to replace them. Which of the following COBIT 2019 principles answers the director's question?

- Open and flexible
  > This framework principle says COBIT can take in new content and adapt to new issues. It is about COBIT changing over time, not about working alongside other frameworks.
- [o] Aligned to major standards
  > This governance framework principle says COBIT aligns with related standards, frameworks, and regulations, so it is designed to be used alongside them rather than to replace them.
- Based on a conceptual model
  > This framework principle says COBIT rests on a consistent model of components and their relationships. It does not address other frameworks.
- End-to-end governance system
  > This is a governance system principle about the scope of the enterprise's governance system, which covers all of its information and technology. It does not address other frameworks.

COBIT 2019's three governance framework principles describe the framework itself: it is based on a conceptual model, open and flexible, and aligned to major standards. The last means COBIT is designed to sit alongside related standards, frameworks, and regulations. That is why Polar can govern I&T with COBIT while its cybersecurity program uses the CSF for outcomes and SP 800-53 and the CIS Controls for controls, with COBIT's governance objectives meeting the CSF at its Govern Function.

</MultipleChoice>
