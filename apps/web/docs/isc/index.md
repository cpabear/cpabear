---
uid: isc
id: index
slug: /isc
title: Information Systems and Controls (ISC)
description: "Study for the ISC CPA exam: a free textbook on every topic of the 2027 blueprint, with practice questions, simulations, and flashcards. No paywall."
---

# Information Systems and Controls (ISC)

<Picture name="it-auditor-at-rack" />

**Information Systems and Controls (ISC)** is the Discipline section for candidates headed toward IT audit, advisory, and System and Organization Controls (SOC) work. It asks how an entity's systems process and protect information, which risks those systems face, and how a CPA tests the controls that address those risks. You will see the same scenario from several angles: a cloud provider hosting **Bear Co.**'s ERP system is an infrastructure question, a security question, and a SOC 2® question at once.

In 2025, about 68% of the ISC exams taken were passed, compared with 42% for BAR and 78% for TCP ([AICPA pass rates](https://www.aicpa-cima.com/resources/article/learn-more-about-cpa-exam-scoring-and-pass-rates)). Those exams came before the 2027 blueprints, and different candidates choose each Discipline, so choose the one that fits your work rather than the one with the highest rate.

This part of the book follows the exam's three content areas in order: information systems and data management, then security, confidentiality, and privacy, and finally SOC engagements. Each chapter opens with the ideas, then the rules and criteria, then worked scenarios and practice questions.

:::info[Exam Structure]

The ISC exam is **4 hours** long and contains **82 multiple-choice questions (MCQs)** and **6 task-based simulations (TBSs)**. The questions come in five testlets: two of 41 MCQs each, then three of simulations (1, 3, and 2 TBSs). MCQs count for **60%** of the score and TBSs for **40%**, the only section not weighted 50/50. ISC is one of three Discipline sections, alongside BAR (Business Analysis and Reporting) and TCP (Tax Compliance and Planning); candidates pass one of the three.

You work through the testlets in order. Once you submit one, you cannot go back to it, so check your answers before you move on. After the third testlet, you can take a 15-minute break that stops the clock. Any other break between testlets comes out of your four hours ([AICPA exam FAQ](https://www.aicpa-cima.com/resources/article/find-answers-to-frequently-asked-questions-about-cpa-exam)). The passing score is 75 on a scale that runs from 0 to 99, which is not the same as answering 75% of the questions correctly.

Discipline sections can be taken only in the first month of each calendar quarter. In 2027 the exam moves to a new delivery platform: no exams are given July 1-11, 2027, and the third-quarter Discipline window runs July 12 to August 12, 2027. The switch changes the interface, not what is tested. Discipline scores are released once for each window, several weeks after it closes. The 2027 target dates are March 16 (January window), June 9 (April window), September 28 (July 12 to August 12 window), and December 17 (October window). Check the AICPA's score release page before you schedule, because these target dates can change.

:::

```drawing
id: FIG-ISC-00788
# After each window, scores come out on one day
text: ISC's four testing windows in 2027, and the target date for the scores of each. The January window's scores come out on March 16, the April window's on June 9, the July 12 to August 12 window's on September 28, and the October window's on December 17.
timeline 0..12 pad=60
- span green 0..1 Jan
- span green 3..4 Apr
- span green 6.37..7.37 Jul
- span green 9..10 Oct
- 2.5 w=300 March 16 ;; January scores
- 5.3 w=300 June 9 ;; April scores
- 8.93 w=300 September 28 ;; July scores
- 11.55 w=300 December 17 ;; October scores
```

---

## The 2027 ISC Blueprint {/* #the-2027-isc-blueprint */}

<Picture name="blueprint-small-edits" />

This book follows the **2027 ISC Blueprint**, which the AICPA Board of Examiners approved on September 16, 2026 and which is effective January 1, 2027. The 2027 revisions are small. The weights, question counts, and skill levels are unchanged, and so is every reference source except one. The only change narrows how blockchain is tested:

- The COSO publication *Blockchain and Internal Control: The COSO Perspective* was removed from the References.
- The task asking how the COSO internal control framework can be used to evaluate blockchain risks in financial reporting was removed.
- The ERP task now asks you to "recognize other systems with which they interact (e.g., blockchain, electronic data interchange)." Blockchain is now tested only as one of the systems that exchange data with ERP and accounting systems.

| Content Area | What It Covers | Weight |
|---|---|---|
| **I. Information Systems and Data Management** | IT infrastructure and cloud computing, ERP and accounting information systems, availability, change management, data management, SQL, and business process models | 35-45% |
| **II. Security, Confidentiality and Privacy** | Regulations, standards, and frameworks; threats and attacks; mitigation; security testing; confidentiality and privacy; incident response | 35-45% |
| **III. Considerations for SOC Engagements** | Planning, performing, and reporting on SOC 1® and SOC 2® engagements; SOC 3® and SOC for Cybersecurity reports | 15-25% |

| Skill Level | Weight |
|---|---|
| Remembering and Understanding | 55-65% |
| Application | 20-30% |
| Analysis | 10-20% |

ISC leans more on Remembering and Understanding than any other section. Most of the Analysis tasks ask you to detect deficiencies in the design and operation of controls. The scoring leans the same way, toward multiple choice.

```drawing
id: FIG-ISC-00789
# In ISC, multiple choice counts for more
text: How much of the score comes from each kind of question. In every other section, multiple choice and simulations are 50% each. In ISC, multiple choice is 60% and simulations are 40%.
slide: isc/0.1/hours/2
stack max=100 In every other section
- gray 50 50% ;; Multiple choice
- gray 50 50% ;; Simulations
stack max=100 In ISC
- green 60 60% ;; Multiple choice
- gray 40 40% ;; Simulations
```

:::note[Started with 2026 materials?]

The last ISC window under the 2026 Blueprint ran October 1-31, 2026, so every ISC sitting from here on uses the 2027 Blueprint. Material written for 2026 still applies, except the COSO blockchain task and publication described above, which you can skip; the [Enterprise and Accounting Information Systems](./information-systems/enterprise-and-accounting-information-systems.md) chapter has a short note on it.

:::

For a section-by-section summary, see the [2027 blueprint guide](/blueprint/2027).

---

## What This Section Covers {/* #what-this-section-covers */}

### Area I: Information Systems and Data Management (35-45%) {/* #area-i-information-systems-and-data-management-35-45 */}

<Picture name="office-in-the-cloud" />

Area I treats information systems in a modern, largely cloud-based setting. [IT Infrastructure](./information-systems/it-infrastructure.md) introduces the parts of an IT environment, the cloud service and deployment models, and the shared responsibility between a cloud provider and its customer. [Enterprise and Accounting Information Systems](./information-systems/enterprise-and-accounting-information-systems.md) covers ERP systems, the business processes they run, the systems they exchange data with, and controls over processing integrity. [Availability](./information-systems/availability.md) covers continuity and recovery planning, backups, and availability measures, and [Change Management](./information-systems/change-management.md) covers how changes to systems are approved, tested, and moved into production. [Data Management](./data-management/data-management.md) covers storage types, the data life cycle, and data integration. [Relational Databases](./data-management/relational-databases.md) explains tables, keys, relationships, data integrity rules, and the data dictionary, and [Normalization and Database Review](./data-management/normalization-and-database-review.md) covers normalization and how to examine a database's structure. [SQL Queries](./data-management/sql-queries.md) starts SQL from the beginning and teaches you to read a query, and [SQL Joins and Query Review](./data-management/sql-joins-and-query-review.md) adds joins and shows how to judge whether the data a query returns is relevant and complete. [Business Process Models](./data-management/business-process-models.md) reads flowcharts, data flow diagrams, and BPMN diagrams for improvements, and [Reconciling and Improving Processes](./data-management/reconciling-and-improving-processes.md) closes the area: reconciling a walkthrough to the documented process and choosing among RPA, system changes, and outsourcing.

The higher-order tasks in this area ask you to trace a real process against its documentation and to spot where a control is missing or was not performed. Learn the vocabulary, but practice applying it to scenarios.

### Area II: Security, Confidentiality and Privacy (35-45%) {/* #area-ii-security-confidentiality-and-privacy-35-45 */}

<Picture name="law-and-lock" />

Area II starts with two chapters on the sources the rest of the area draws on, all tested at the Remembering and Understanding level: [HIPAA, GDPR, and PCI DSS](./regulations-standards-and-frameworks/regulations-standards-and-frameworks.md) covers the two laws and the industry standard, and [NIST, CIS, and COBIT Frameworks](./regulations-standards-and-frameworks/nist-cis-and-cobit.md) covers the NIST Cybersecurity Framework and Privacy Framework, NIST SP 800-53, the CIS Controls, and COBIT 2019. Together they supply the vocabulary for the rest of the area. [Threats and Attacks](./security/threats-and-attacks.md) describes who attacks and how, [Mitigation](./security/mitigation.md) covers the controls that prevent, detect, and correct those attacks, and [Security Testing](./security/security-testing.md) shows how a CPA tests those controls. [Confidentiality and Privacy](./confidentiality-privacy-and-incident-response/confidentiality-and-privacy.md) and [Incident Response](./confidentiality-privacy-and-incident-response/incident-response.md) finish the area.

### Area III: Considerations for SOC Engagements (15-25%) {/* #area-iii-considerations-for-soc-engagements-15-25 */}

Area III applies the first two areas to SOC engagements. [Planning and Performing SOC Engagements](./soc-engagements/planning-and-performing-soc-engagements.md) covers the Trust Services Criteria, the SOC report types and their users, management's assertions, materiality, subservice organizations, and complementary user entity controls. [The System Description](./soc-engagements/the-system-description.md) explains the purpose and common sections of SOC 1® and SOC 2® descriptions, the description criteria, and how to understand a system and its boundaries, and [Evaluating the System Description](./soc-engagements/evaluating-the-system-description.md) shows how to compare a draft description with the criteria. [Evaluating SOC 2® Controls](./soc-engagements/evaluating-soc-2-controls.md) teaches you to tell design deficiencies from operating deviations, investigate deviations, and write test results, and [SOC 2® Control Cases](./soc-engagements/soc-2-control-cases.md) works one case each for processing integrity, availability, security, and confidentiality and privacy. [Reporting on SOC Engagements](./soc-engagements/reporting-on-soc-engagements.md) covers opinions, report modifications, the presentation of test results and exceptions, and the form and content of SOC 1® and SOC 2® reports. The exam's SOC 1® coverage includes planning, certain procedures, and reporting, but not the testing of controls over financial reporting itself.

---

## One Break-In, Two Questions {/* #one-break-in-two-questions */}

Two of ISC's favorite distinctions show up in one bad night. **Koala Inc.** has an intrusion detection system (IDS) that watches its network. At 2:10 a.m. on a Saturday, the system spots an attack and sends an alert at once. The attacker gets into the payroll server anyway.

**Which control would have stopped the attack?** Not the one Koala has. An IDS reads a copy of the traffic and sends an alert, and then a person has to act. An intrusion prevention system (IPS) sits in the path of the traffic, so it can block the attack itself. One letter decides the answer. [Mitigation](./security/mitigation.md) covers both.

```drawing
id: FIG-ISC-00790
# An IDS warns you, and an IPS blocks the attack
text: An IDS, an intrusion detection system, watches a copy of the traffic and sends an alert, and somebody has to act on it. An IPS, an intrusion prevention system, sits in the path of the traffic and blocks the attack.
slide: isc/0.1/letter/3
buckets h=200
- ![guard-dog-and-camera] IDS
  - It watches a copy of the traffic
  - It sends an alert
- ![shield] IPS
  - It sits in the path
  - It __blocks the attack__
```

**Why did nobody act on the alert?** Koala wants somebody on every alert within an hour, but its rule is to read the alerts at 8:30 every weekday morning. This one waited until Monday. Everybody followed the rule, and the rule still could not meet the goal, so this is a **design deficiency**. If the rule had put somebody on call, and that person had slept through the alert, the rule would have been fine and the failure would have been an **operating deviation**. The two need different fixes: one needs a new rule, and the other needs people to follow the rule there is. [Evaluating SOC 2® Controls](./soc-engagements/evaluating-soc-2-controls.md) practices telling them apart.

```drawing
id: FIG-ISC-00791
# Nobody broke the rule, and the alert waited 54 hours
text: The alert came in on Saturday at 2:10 a.m. Somebody read it on Monday at 8:30 a.m., as the rule says, more than 54 hours later.
slide: isc/0.1/skills/3
timeline 0..60 pad=170
- 2.2 Saturday, 2:10 a.m. ;; The alert came in
- 56.5 Monday, 8:30 a.m. ;; Somebody read it
- span green 2.2..56.5 54 hours
```

---

## Key References {/* #key-references */}

The ISC References limit what can be tested: a task that names a framework is tested only from the sections the References list, and not from material those sources point to. The main sources are:

| Source | What It Is |
|---|---|
| **AICPA Trust Services Criteria (2017, revised points of focus 2022)** | Criteria for security, availability, processing integrity, confidentiality, and privacy in SOC 2® and SOC 3® engagements |
| **AICPA Description Criteria (DC 200, 2018, revised implementation guidance 2022)** | What a SOC 2® system description must contain |
| **AICPA SOC 1® and SOC 2® Guides, attestation standards (SSAEs)** | Guidance for planning, performing, and reporting on SOC engagements |
| **COSO guidance** | *Enterprise Risk Management for Cloud Computing* and *Managing Cyber Risk in a Digital Age* |
| **COBIT 2019** | ISACA's governance framework for enterprise information and technology (Introduction and Methodology, Chapters 1-5) |
| **NIST Cybersecurity Framework (CSF)** | Framework for managing cybersecurity risk; version 2.0 (2024) is current |
| **NIST Privacy Framework** | Framework for managing privacy risk (introduction, basics, and glossary); version 1.0 (2020), which version 1.1 replaced in December 2026 |
| **NIST SP 800-53 Rev. 5** | Catalog of security and privacy controls (Chapters 1 and 2) |
| **CIS Controls v8.1** | Eighteen prioritized controls (overview of each control) |
| **HIPAA** | Security, Breach Notification, and Privacy Rules for protected health information (45 CFR 164.103-164.530) |
| **GDPR** | EU General Data Protection Regulation (Articles 4-34) |
| **PCI DSS v4.x** | Requirements for protecting payment account data |

Several of these sources are being revised. The AICPA exposed proposed 2027 Trust Services Criteria for comment in October 2026, ISACA released COBIT 7 in November 2026, NIST released Privacy Framework 1.1 in December 2026, and HHS has proposed, but not finalized, an overhaul of the HIPAA Security Rule. None of these changes is in the 2027 References. Where the References name a version, that version is the one tested, so study the sources as listed above. [HIPAA, GDPR, and PCI DSS](./regulations-standards-and-frameworks/regulations-standards-and-frameworks.md) says where the HIPAA changes stand, and [NIST, CIS, and COBIT Frameworks](./regulations-standards-and-frameworks/nist-cis-and-cobit.md) does the same for NIST and COBIT.

---

## How to Study ISC {/* #how-to-study-isc */}

Start with Area I. It carries as much weight as Area II and gives you the technical base for everything else. Then work through Area II, beginning with the two chapters on regulations, standards, and frameworks so that the controls in later chapters have a "why" behind them. Finish with Area III, which assumes you already know the controls and asks how a service auditor examines and reports on them.

Throughout, learn the terms precisely. ISC questions often turn on one word: IaaS versus PaaS, an IDS versus an IPS, a design deficiency versus an operating deviation, the carve-out method versus the inclusive method. Then practice with scenarios, because a single TBS can draw on all three areas. A question about **Polar Inc.**'s cloud provider might require you to know the service model (Area I), the threat (Area II), and how the provider's SOC 2® report treats its subservice organizations (Area III).

Practice with a clock, too. At 90 seconds a question and 18 minutes a simulation, the pace of this site's practice clock, the 82 questions take 123 minutes and the 6 simulations take 108, which leaves only 9 of your 240 minutes. Many ISC questions ask what something is, and you either know it or you do not, so answer those and move on. At 75 seconds a question, you would have about 30 minutes to spare.

:::tip[The Common Pitfall]

Many candidates assume IT knowledge is enough. ISC tests IT through the lens of an engagement: you must know not only what a control is, but how to evaluate its design, test its operation, and describe a deficiency. Candidates who study only the technology often struggle with the application and analysis questions.

:::

Ready to begin? Start with the first chapter, **[IT Infrastructure](./information-systems/it-infrastructure.md)**.
