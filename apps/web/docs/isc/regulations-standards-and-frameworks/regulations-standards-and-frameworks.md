---
uid: isc-regulations-standards-and-frameworks
description: "HIPAA, GDPR, and PCI DSS: whom each one covers, what it requires, and how they overlap. Free ISC chapter with practice questions."
---

# HIPAA, GDPR, and PCI DSS

<Picture name="telehealth-visit" />

A hospital system that takes credit card payments and offers telehealth visits to patients in Europe can be bound by HIPAA, the GDPR, and PCI DSS all at once. Two of these are laws and the third is an industry standard enforced by contract, and each one reaches a different kind of data: health information, the personal data of people in the EU, and payment card data. CPAs who advise on or test a security program need to know what each source requires and who it applies to. These sources also supply the vocabulary for the rest of Area II: when a later chapter talks about breach notification, a business associate, or data minimization, it is drawing on the material here.

Area II of the blueprint begins with eight regulations, standards, and frameworks. All eight are tested at the Remembering and Understanding level, and only from the sections of each source listed in the blueprint References. This chapter covers the two laws and the industry standard, and it serves three blueprint tasks, each at the **Remembering and Understanding** level:

- "Recall the covered entities and permitted uses and disclosures of the HIPAA Security and Privacy Rules."
- "Recall the scope of the GDPR and the six principles and key concepts for personal data."
- "Recall the requirements of the PCI DSS."

The other five sources are frameworks that an organization uses to organize its security and privacy program: the NIST Cybersecurity Framework, the NIST Privacy Framework, NIST SP 800-53, the CIS Controls, and COBIT 2019. They are in the next chapter, [NIST, CIS, and COBIT Frameworks](./nist-cis-and-cobit.md). The table below sets all eight side by side.

| Source | Type | Applies To | Mandatory? |
|---|---|---|---|
| **HIPAA** | U.S. federal law and HHS regulations | Covered entities and their business associates | Yes |
| **GDPR** | European Union regulation | Controllers and processors within its scope | Yes |
| **PCI DSS** | Industry standard | Entities that store, process, or transmit payment card data | Required by the card brands through contracts |
| **NIST CSF** | Framework | Any organization | No (voluntary) |
| **NIST Privacy Framework** | Framework | Any organization | No (voluntary) |
| **NIST SP 800-53** | Control catalog | Federal information systems; any organization may adopt it | Yes for federal systems |
| **CIS Controls** | Prioritized set of security controls | Any organization | No (voluntary) |
| **COBIT 2019** | Governance framework | Any enterprise | No (voluntary) |

This chapter takes HIPAA, the GDPR, and PCI DSS in turn, then follows one organization that is subject to all three through a data breach, and closes with a summary and practice questions.

---

## HIPAA {/* #hipaa */}

<Picture name="doctor" />

The **Health Insurance Portability and Accountability Act of 1996 (HIPAA)** led to national rules, issued by the Department of Health and Human Services (HHS), that protect individually identifiable health information, called **protected health information (PHI)**. PHI held or sent in electronic form is **electronic PHI (ePHI)**.

### Who HIPAA Covers {/* #who-hipaa-covers */}

HIPAA applies to three kinds of **covered entities**:

| Covered Entity | Description | Examples |
|---|---|---|
| **Health plans** | Entities that provide or pay the cost of medical care | Health insurers, HMOs, employer group health plans, Medicare, Medicaid |
| **Health care clearinghouses** | Entities that convert nonstandard health information into standard formats, or the reverse | Billing services, repricing companies |
| **Health care providers** | Providers that transmit health information electronically in standard transactions, such as claims | Hospitals, physicians, dentists, pharmacies |

A **business associate** is a person or organization that performs services for a covered entity involving the use or disclosure of PHI, such as a cloud host, a billing company, or an IT consultant. The covered entity must have a **business associate agreement (BAA)** with each one, and business associates are directly subject to parts of the HIPAA rules. The chain continues downstream: a **subcontractor** that creates, receives, maintains, or transmits PHI on behalf of a business associate is itself a business associate. The business associate, not the covered entity, must have a business associate agreement with that subcontractor.

<MultipleChoice id="MCQ-ISC-00340">

Each of the following organizations holds health information about individuals in the United States. Which of them is a covered entity under HIPAA?

- [o] A billing service that converts physicians' nonstandard claim data into standard formats
  > This is a health care clearinghouse, one of the three kinds of covered entities, along with health plans and health care providers that conduct standard electronic transactions.
- A cloud company that stores a hospital's patient records under a business associate agreement
  > The cloud company performs a service for a covered entity that involves PHI, so it is a business associate. Business associates are directly subject to parts of the HIPAA rules, but they are not covered entities.
- A fitness app maker that stores users' heart rates and sleep data for its own service
  > The app maker is not a health plan, a clearinghouse, or a provider that bills electronically, and it is not working for one. HIPAA does not reach it, even though the data is about health.
- A physician practice that is paid only in cash and bills no one electronically
  > A health care provider is a covered entity only if it transmits health information electronically in a standard transaction, such as a claim. A practice that never does is outside HIPAA.

HIPAA applies to three kinds of covered entities: health plans, health care clearinghouses, and health care providers that transmit health information electronically in standard transactions. A billing service that turns nonstandard data into standard claim formats is a clearinghouse. A vendor that handles PHI for a covered entity is a business associate, a separate category with its own obligations, and a company that collects health data for its own consumer service is neither.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00341">

Ursa Cloud stores patient records for Grizzly Health, a hospital that bills insurers electronically, under a business associate agreement. Ursa hires Den Backup Services, which has no contract with Grizzly Health, to keep backup copies of the records. Under HIPAA, which of the following is correct?

- Den is outside HIPAA, because it has no contract with Grizzly Health
  > A subcontractor that maintains PHI for a business associate is itself a business associate. HIPAA reaches Den through Ursa, not through a contract with the hospital.
- [o] Den is a business associate, and Ursa must have an agreement with it
  > Den maintains PHI on behalf of Ursa, a business associate, so Den is a business associate too. Ursa, not Grizzly Health, must obtain a business associate agreement from it.
- Den is a business associate, and Grizzly Health must sign an agreement with it
  > Den is a business associate, but the agreement runs between Ursa and Den. A covered entity does not need agreements with its business associates' subcontractors.
- Den is a covered entity, because it maintains patient records
  > Covered entities are health plans, clearinghouses, and providers that bill electronically. Storing records for others makes Den a business associate, not a covered entity.

HIPAA's obligations follow PHI down the chain of vendors. A covered entity needs a business associate agreement with each business associate, and each business associate needs one with any subcontractor that creates, receives, maintains, or transmits PHI on its behalf. The subcontractor is itself a business associate, directly subject to parts of the HIPAA rules, even though it has no contract with the covered entity.

```drawing
id: FIG-ISC-00519
# Each link in the chain needs its own agreement
text: A timeline. Grizzly Health: Covered entity. Ursa Cloud: Business associate. Den Backup Services: Business associate too. A period: Agreement. A period: Agreement.
timeline 0..2
- 0 w=420 Grizzly Health ;; Covered entity
- 1 w=420 Ursa Cloud ;; Business associate
- 2 w=420 Den Backup Services ;; __Business associate too__
- span gray 0..0.97 Agreement
- span green 1.03..2 Agreement
```

</MultipleChoice>

#### Who Is Not a Business Associate {/* #who-is-not-a-business-associate */}

<Picture name="hospital-janitor" />

A business associate creates, receives, maintains, or transmits PHI on behalf of a covered entity, or provides it a service that involves PHI. Several parties that handle PHI still fall outside the definition:

- **Workforce members.** Employees, volunteers, trainees, and others whose work is under the covered entity's direct control are its workforce, whether or not they are paid. The covered entity trains and supervises them itself, with no business associate agreement.
- **Providers receiving PHI for treatment.** A practice that sends records to a specialist to treat a patient needs no business associate agreement with the specialist.
- **Mere conduits.** HHS treats a courier such as the Postal Service, or an internet service provider that only carries data and stores it no longer than the transmission requires, as a conduit rather than a business associate.

The conduit idea is narrow, and storage does not fit it. A company that **maintains** ePHI, such as a cloud host that stores a hospital's records, is a business associate even if the records are encrypted and it has no key to read them. HHS's reasoning is that encryption protects the records' confidentiality but not their integrity and availability, which the host still controls, for example through its backups and its defenses against malware.

For example, Grizzly Health's billing clerks, the cardiologist it refers patients to, and the internet provider that carries its claims to insurers need no business associate agreements. The firm that stores its encrypted backup tapes offsite needs one.

```drawing
id: FIG-ISC-00080
# Only the storage firm needs an agreement
text: Four parties that handle Grizzly Health's records. Three need no business associate agreement: its billing clerks, who are its own workforce, the cardiologist, who treats the patient, and the internet provider, which only carries the data. The firm that stores its encrypted backup tapes keeps the records, so it needs one.
svg h=362
<picture name="clerk" x="170" y="234" width="170" height="170" />
<text x="170" y="298" text-anchor="middle" font-weight="500">Billing clerks</text>
<text class="ax" x="170" y="346" text-anchor="middle">Its own workforce</text>
<picture name="medicine" x="560" y="234" width="170" height="170" />
<text x="560" y="298" text-anchor="middle" font-weight="500">Cardiologist</text>
<text class="ax" x="560" y="346" text-anchor="middle">Treats the patient</text>
<picture name="router" x="950" y="234" width="170" height="170" />
<text x="950" y="298" text-anchor="middle" font-weight="500">Internet provider</text>
<text class="ax" x="950" y="346" text-anchor="middle">Only carries data</text>
<picture name="storage-units" x="1470" y="234" width="170" height="170" />
<text x="1470" y="298" text-anchor="middle" font-weight="500" fill="var(--green-text)">Backup storage</text>
<text class="ax" x="1470" y="346" text-anchor="middle">Keeps the records</text>
<text class="ax" x="560" y="34" text-anchor="middle">No agreement needed</text>
<text class="ax" x="1470" y="34" text-anchor="middle">Agreement needed</text>
<path d="M1210 10V356" fill="none" stroke="var(--line)" stroke-width="4" />
[phone]
svg h=716 w=760
<text class="ax" x="0" y="34">No agreement needed</text>
<picture name="clerk" x="60" y="180" width="120" height="120" /><text x="148" y="112" font-weight="500">Billing clerks</text><text class="ax" x="148" y="158">Its own workforce</text>
<picture name="medicine" x="60" y="322" width="120" height="120" /><text x="148" y="254" font-weight="500">Cardiologist</text><text class="ax" x="148" y="300">Treats the patient</text>
<picture name="router" x="60" y="464" width="120" height="120" /><text x="148" y="396" font-weight="500">Internet provider</text><text class="ax" x="148" y="442">Only carries data</text>
<path d="M0 500H760" fill="none" stroke="var(--line)" stroke-width="4" />
<text class="ax" x="0" y="566">Agreement needed</text>
<picture name="storage-units" x="60" y="714" width="120" height="120" /><text x="148" y="646" font-weight="500" fill="var(--green-text)">Backup storage</text><text class="ax" x="148" y="692">Keeps the records</text>
```

<MultipleChoice id="MCQ-ISC-00342">

Panda Medical Group is a physician practice that bills insurers electronically. Which of the following parties, each of which handles its patients' protected health information, is a business associate of Panda under HIPAA?

- A courier service that delivers sealed envelopes of patient records to other practices
  > A courier that only transports PHI, with no access beyond what delivery requires, is a conduit, which HHS does not treat as a business associate.
- A hospital that receives patient records from Panda in order to treat the patients
  > Disclosures to a health care provider for treatment are excluded from the definition, so Panda needs no business associate agreement with the hospital.
- [o] A cloud service that stores Panda's encrypted ePHI and holds no key to read it
  > A cloud service that maintains ePHI is a business associate even without the key, because it still controls the records' integrity and availability.
- A nursing student who volunteers at Panda's front desk under Panda's supervision
  > Volunteers whose work is under Panda's direct control are members of its workforce, whether or not they are paid, so they are not business associates.

A business associate creates, receives, maintains, or transmits PHI on behalf of a covered entity. The definition excludes members of the covered entity's workforce, such as a supervised volunteer, and health care providers that receive PHI for treatment, and HHS treats mere conduits, such as couriers that only transport PHI, as outside it too. A cloud service that stores ePHI maintains it, so it is a business associate even when the data is encrypted and it holds no key, and Panda must have a business associate agreement with it.

</MultipleChoice>

### Permitted Uses and Disclosures {/* #permitted-uses-and-disclosures */}

<Picture name="authorization-signed" />

The **Privacy Rule** starts from a simple position: a covered entity may not use or disclose PHI unless the rule permits or requires it, or the individual gives written **authorization**. Two disclosures are **required**: to the individual (when the individual asks for his or her own information) and to HHS (when it investigates compliance). The rule then **permits** use and disclosure without authorization in six situations:

1. **To the individual** who is the subject of the information.
2. **For treatment, payment, and health care operations**, such as quality review, training, and auditing.
3. **With an opportunity to agree or object**, such as listing a patient in a hospital directory or talking with family members involved in the patient's care.
4. **Incident to** an otherwise permitted use, such as being overheard despite reasonable safeguards.
5. **For public interest and benefit activities**, such as uses required by law, public health activities, reporting abuse, judicial proceedings, law enforcement, and preventing a serious threat to health or safety.
6. **As a limited data set** (PHI with direct identifiers removed) for research, public health, or health care operations, under a data use agreement.

Most other uses, such as marketing, require the individual's written authorization. When PHI is used or disclosed, the **minimum necessary** standard generally limits it to the least information needed for the purpose. The standard has exceptions, including disclosures to a health care provider for treatment, disclosures to the individual, uses or disclosures the individual has authorized, disclosures to HHS, and uses or disclosures required by law. It does apply to the routine uses and disclosures for payment and health care operations, including disclosures to business associates, so a physician practice sends its billing company only the data needed to bill a claim.

:::tip[Exam Tip]

Remember **TPO**: treatment, payment, and health care operations. These are the everyday uses that need no authorization. Note also the vocabulary: HIPAA speaks of an individual's "authorization," not "consent."

:::

```drawing
id: FIG-ISC-00081
# Three noes, and the records stay private
text: Three questions under the Privacy Rule. If the patient asks for his or her own information, or HHS asks for it in an investigation, the hospital must disclose it. If the use is one of the six permitted ones, such as treatment, payment, or operations, it may disclose. If the patient signed an authorization, it may disclose. If every answer is no, the information stays private.
stairs
- Did the patient // or HHS ask? | Yes > Must disclose
- Is it one of the six // permitted uses? | Yes > May disclose
- Did the patient sign // an authorization? | Yes > May disclose
- (end) Keep it private
```

<MultipleChoice id="MCQ-ISC-00343">

Panda Medical Group, a physician practice that bills insurers electronically, made the following disclosures of a patient's protected health information during one week. To which of these disclosures does HIPAA's minimum necessary standard apply?

- Records sent to a cardiologist who has taken over the patient's treatment
  > Disclosures to a health care provider for treatment are an exception to the standard, so the treating cardiologist can receive whatever the treatment calls for.
- [o] Claim data sent to the billing company that bills its insurers
  > This is a disclosure for payment, made to a business associate, and no exception covers it. The standard applies, so Panda should send only the data the billing company needs to bill the claim.
- A copy of the patient's records given to the patient at her request
  > Disclosures to the individual who is the subject of the information are an exception to the standard. The patient is entitled to her own records.
- Records sent to a life insurer under an authorization the patient signed
  > Uses and disclosures that the individual has authorized are an exception to the standard; the authorization itself defines what may be disclosed.

The minimum necessary standard limits a use or disclosure of PHI to the least information needed for its purpose. It does not apply to disclosures to a health care provider for treatment, disclosures to the individual, or uses and disclosures under the individual's authorization, among a few other exceptions. It does apply to the routine disclosures for payment and health care operations, including those made to business associates, so the claim data sent to the billing company is the only disclosure here that it limits.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00344">

Panda Medical Group, a physician practice that bills insurers electronically, receives four requests for a patient's protected health information. The patient has signed no authorization. Which disclosure does the HIPAA Privacy Rule require Panda to make, rather than merely permit it to make?

- [o] Records HHS asks for while investigating a complaint about Panda
  > The Privacy Rule requires only two disclosures: to the individual who asks for his or her own information, and to HHS when it investigates compliance.
- Records a specialist asks for in order to treat the patient
  > Disclosure for treatment is permitted without authorization, but the Privacy Rule does not require it.
- Claim details the patient's insurer needs in order to pay a claim
  > Disclosure for payment is permitted without authorization, but the Privacy Rule does not require it.
- Information the patient's daughter asks for while helping with his care
  > Disclosure to a family member involved in the patient's care is permitted if the patient has had a chance to agree or object. It is never required.

The Privacy Rule bars a covered entity from using or disclosing PHI unless the rule permits or requires it or the individual authorizes it. Most disclosures, including those for treatment, payment, and health care operations and those made with an opportunity to agree or object, are permitted: the covered entity may make them but need not. Only two are required: to the individual on request, and to HHS when it investigates or reviews the covered entity's compliance.

</MultipleChoice>

#### De-identified Information {/* #de-identified-information */}

<Picture name="scissors" />

The Privacy Rule protects individually identifiable health information. Health information that does not identify an individual, and for which there is no reasonable basis to believe it could be used to identify one, is **de-identified**. It is not PHI, so the rule's limits on use and disclosure do not apply to it. The rule recognizes two ways to meet this standard: a qualified expert determines that the risk of identifying anyone is very small, or the covered entity removes a specified list of identifiers (the safe harbor method) and has no actual knowledge that what remains could identify someone. The list reaches well beyond names and Social Security numbers. It includes street addresses and other geographic units smaller than a state (for a populous area, the first three digits of a ZIP code may stay) and every element of a date except the year, such as dates of birth, admission, and service.

A **limited data set** sits in between. It removes direct identifiers, such as names, street addresses, telephone numbers, and account numbers, but may keep dates, towns or cities, states, and ZIP codes. It is still PHI. A covered entity may use or disclose it without authorization only for research, public health, or health care operations, and only under a **data use agreement** in which the recipient promises, among other things, not to identify or contact the individuals.

<Picture name="university" />

For example, Bear Co., a health insurer, can give Polar University's researchers claims data with names, street addresses, and Social Security numbers removed but dates of service and full ZIP codes kept, as a limited data set under a data use agreement. To release the data free of the Privacy Rule's restrictions, Bear would have to de-identify it.

<MultipleChoice id="MCQ-ISC-00345">

For a cost study, Bear Co., a health insurer, will give Polar University researchers a file of members' claims without names, Social Security numbers, or other direct identifiers but with birth and service dates and five-digit ZIP codes. No expert has reviewed it. Under the HIPAA Privacy Rule, which of the following is correct?

- [o] The file is a limited data set, so Bear needs a data use agreement
  > With direct identifiers removed but dates and ZIP codes kept, the file is a limited data set. Bear may disclose it for research without authorization, under a data use agreement.
- The file is de-identified, so Bear may release it without restriction
  > Removing names and Social Security numbers is not enough. The dates of birth and service and the five-digit ZIP codes keep the file from meeting the safe harbor method, and no expert has found the risk of identification very small.
- The file is PHI, so each member must sign an authorization first
  > The file is PHI, but a limited data set may be disclosed for research without authorization when the recipient signs a data use agreement.
- The file is PHI, so Bear may not disclose it for research at all
  > Research is one of the three purposes, with public health and health care operations, for which a covered entity may disclose a limited data set.

De-identified information is not PHI, but meeting the standard takes more than removing names. Under the safe harbor method, Bear would also have to remove the dates (except years) and shorten the ZIP codes, and no expert has determined the file to be de-identified. A file that drops direct identifiers but keeps dates and ZIP codes is a limited data set. It is still PHI, and Bear may disclose it for research without the members' authorization only under a data use agreement in which the researchers promise, among other things, not to identify or contact the members.

```drawing
id: FIG-ISC-00520
# Taking out the names is only part of the way
text: A table. Names, Social Security numbers, De-identified: Out; Limited data set: Out. Birth and service dates, De-identified: Only the year; Limited data set: May stay. Five-digit ZIP codes, De-identified: Shortened; Limited data set: May stay. Still protected?, De-identified: No; Limited data set: Yes, under an agreement.
table In the file | De-identified | Limited data set
- Names, Social Security numbers | Out | Out
- Birth and service dates | Only the year | __May stay__
- Five-digit ZIP codes | Shortened | __May stay__
- (total) Still protected? | No | Yes, under an agreement
[phone]
table In the file | De-identified | Limited
- Names | Out | Out
- Full dates | Year only | __May stay__
- Full ZIP codes | Shortened | __May stay__
- (total) Protected? | No | Yes
```

</MultipleChoice>

### The Three HIPAA Rules {/* #the-three-hipaa-rules */}

| Rule | What It Does | Key Requirements |
|---|---|---|
| **Privacy Rule** | Sets standards for when PHI may be used and disclosed | Permitted uses and disclosures, minimum necessary, individual rights (access, amendment, an accounting of disclosures), notice of privacy practices |
| **Security Rule** | Sets standards for protecting ePHI | Administrative, physical, and technical safeguards that protect the confidentiality, integrity, and availability of ePHI |
| **Breach Notification Rule** | Requires notice after a breach of unsecured PHI | Notify affected individuals without unreasonable delay and within 60 days of discovery; notify HHS; notify the media when a breach affects more than 500 residents of a state or jurisdiction |

The Breach Notification Rule's timing depends on size. A breach affecting **500 or more** individuals must be reported to HHS at the same time as the individual notices. Smaller breaches may be logged and reported to HHS within 60 days after the end of the calendar year. A business associate that discovers a breach must notify the covered entity without unreasonable delay and within 60 days.

The Security Rule is flexible and risk-based: each covered entity chooses safeguards suited to its size and risks, starting from a risk analysis.

| Safeguard Category | Examples |
|---|---|
| **Administrative** | Security management process and risk analysis, workforce training, contingency planning, business associate agreements |
| **Physical** | Facility access controls, workstation use and security, device and media controls |
| **Technical** | Access controls, audit controls, integrity controls, authentication, transmission security |

<Picture name="paper-spoken-electronic" />

The two rules reach different information. The Security Rule's safeguards apply only to ePHI. The Privacy Rule covers PHI in every form, on paper and spoken as well as electronic, and it carries its own, more general requirement that a covered entity keep appropriate administrative, technical, and physical safeguards to protect the privacy of that information.

```drawing
id: FIG-ISC-00082
# The Security Rule stops at electronic records
text: Three forms of health information: electronic, on paper, and spoken. The bar of the Privacy Rule runs under all three. The bar of the Security Rule runs under the electronic form alone.
svg h=410
<picture name="monitor" x="690" y="150" width="150" height="150" />
<text x="690" y="194" text-anchor="middle">Electronic</text>
<picture name="form" x="1090" y="150" width="150" height="150" />
<text x="1090" y="194" text-anchor="middle">On paper</text>
<picture name="phonecall" x="1490" y="150" width="150" height="150" />
<text x="1490" y="194" text-anchor="middle">Spoken</text>
<text x="0" y="276" font-weight="500">Privacy Rule</text>
<bar x="500" y="236" width="1180" height="60" class="gray" />
<text x="0" y="376" font-weight="500" fill="var(--green-text)">Security Rule</text>
<bar x="500" y="336" width="380" height="60" class="green" />
[phone]
svg h=486 w=760
<picture name="monitor" x="125" y="140" width="140" height="140" />
<text x="125" y="182" text-anchor="middle">Electronic</text>
<picture name="form" x="380" y="140" width="140" height="140" />
<text x="380" y="182" text-anchor="middle">On paper</text>
<picture name="phonecall" x="635" y="140" width="140" height="140" />
<text x="635" y="182" text-anchor="middle">Spoken</text>
<text x="0" y="260" font-weight="500">Privacy Rule</text>
<bar x="0" y="280" width="760" height="56" class="gray" />
<text x="0" y="398" font-weight="500" fill="var(--green-text)">Security Rule</text>
<bar x="0" y="418" width="250" height="56" class="green" />
```

HHS proposed a major overhaul of the Security Rule in January 2025. It is still not final (HHS's regulatory agenda now projects final action in July 2027), and the exam tests the rule as currently in force. In November 2026 HHS did finalize narrower changes to the Privacy Rule, such as cutting the time a covered entity has to act on an individual's request for access to his or her PHI from 30 days to 15. Those changes take effect in January 2027. Under the AICPA's policy, a change in federal law becomes eligible for testing in the calendar quarter that begins six months after its effective date, so they are not tested before October 2027.

<MultipleChoice id="MCQ-ISC-00346">

On June 10, Year 1, Bear Co., a health insurer, discovers a breach of unsecured protected health information that affects 350 of its members, all of whom live in one state. Under the HIPAA Breach Notification Rule, which of the following must Bear do?

- Notify the members within 72 hours, and notify HHS at the same time
  > The 72-hour deadline comes from the GDPR, which requires a controller to notify the supervisory authority within 72 hours. HIPAA gives a covered entity up to 60 days to notify individuals.
- Notify the members within 60 days, and notify HHS at the same time
  > Notice to HHS at the same time as the individuals is required only when a breach affects 500 or more people. This breach affects 350.
- [o] Notify the members within 60 days, and report to HHS within 60 days after the year ends
  > Individuals must be notified without unreasonable delay and within 60 days of discovery. A breach affecting fewer than 500 people may be logged and reported to HHS within 60 days after the end of the calendar year.
- Notify the members, HHS, and prominent media outlets in the members' state within 60 days
  > Media notice is required only when a breach affects more than 500 residents of a state or jurisdiction. Only 350 members are affected, so no media notice is needed, and HHS can wait for the annual report.

Every breach of unsecured PHI requires notice to the affected individuals without unreasonable delay and no later than 60 days after discovery. What else is required depends on size. A breach affecting 500 or more individuals is reported to HHS at the same time, and one affecting more than 500 residents of a state also requires notice to prominent media outlets there. Smaller breaches, like this one, go in a log that the covered entity reports to HHS within 60 days after the end of the calendar year in which they were discovered.

```drawing
id: FIG-ISC-00521
# HHS hears about a small breach after the year ends
text: A timeline. June 10: Bear finds the breach. August 9: 350 members told. December 31. 60 days later: HHS told. A period: 60 days. A period: 60 days.
timeline 0..264
- 0 w=280 June 10 ;; Bear finds the breach
- 60 w=280 August 9 ;; __350 members told__
- 204 w=250 December 31
- 264 w=280 60 days later ;; __HHS told__
- span green 0..60 60 days
- span green 204..264 60 days
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00347">

Bear Co., a health insurer, keeps its members' printed claim files in an unlocked storage room that any employee or visitor can walk into. The files have never been scanned or stored electronically, and no one is known to have looked at them without permission. Which of the following statements best describes how HIPAA applies to this practice?

- The Security Rule applies, because its physical safeguards include facility access controls
  > Facility access controls are a Security Rule safeguard, but the Security Rule protects only ePHI. These records exist only on paper.
- The Breach Notification Rule applies, because the files were exposed to visitors
  > Notice is required after a breach of unsecured PHI, an impermissible use or disclosure. No one is known to have viewed the files, so there is no breach to report yet.
- No HIPAA rule applies, because the files hold no electronic PHI
  > HIPAA is not limited to electronic records. The Privacy Rule covers PHI in every form, including paper.
- [o] The Privacy Rule applies, because it requires safeguards for PHI in any form
  > The Privacy Rule covers paper and spoken PHI as well as electronic, and it requires a covered entity to keep reasonable safeguards to protect it. An unlocked room open to visitors falls short.

The Privacy Rule and the Security Rule reach different information. The Security Rule's administrative, physical, and technical safeguards apply only to ePHI, while the Privacy Rule covers PHI in any form and requires appropriate safeguards to protect its privacy. Paper claim files left where any visitor can reach them are a Privacy Rule problem. If someone did view them without permission, the Breach Notification Rule could then apply as well.

</MultipleChoice>

#### The Right to an Accounting of Disclosures {/* #the-right-to-an-accounting-of-disclosures */}

<Picture name="who-got-my-file" />

Among the individual rights in the Privacy Rule, the right to an **accounting of disclosures** is often misunderstood. It is not a record of everyone who looked at a patient's file. It is a list, given on the individual's request, of certain disclosures of his or her PHI that the covered entity made in the six years before the request.

The rule works by exception, leaving out the disclosures that the individual would expect or already knows about:

- disclosures for treatment, payment, and health care operations;
- disclosures to the individual, and those made under the individual's authorization;
- disclosures incident to an otherwise permitted use or disclosure;
- disclosures for a facility directory, or to family members and others involved in the individual's care;
- disclosures of a limited data set; and
- a few others, for national security and to correctional institutions or law enforcement about inmates.

What remains is mostly the public interest and benefit disclosures, which the individual would otherwise have no way of knowing about: reports to public health authorities, disclosures required by law, responses to court orders, disclosures to law enforcement, and the like. Disclosures that the rule did not permit at all also belong in the accounting.

For example, a patient asks Panda Medical Group for an accounting. Over the past year, Panda sent her records to her insurer to be paid and to a specialist who treated her, and it reported her case of a communicable disease to the state health department, as state law requires. Only the report to the health department appears in the accounting.

<MultipleChoice id="MCQ-ISC-00348">

A patient asks Grizzly Health, a hospital that bills insurers electronically, for an accounting of disclosures of her protected health information. Which of the following disclosures, all made during the past year, must appear in the accounting?

- Records sent to her health plan to obtain payment for her stay
  > Disclosures for payment are among the routine disclosures for treatment, payment, and health care operations, which the accounting leaves out.
- Her name and room number listed in the hospital's directory
  > Disclosures for a facility directory, made after she had a chance to agree or object, are excluded from the accounting.
- Records sent to a life insurer under an authorization she signed
  > Disclosures under the individual's own authorization are excluded. She already knows about them because she signed the authorization.
- [o] Records produced in response to a court order in a lawsuit
  > A disclosure for a judicial proceeding is a public interest and benefit disclosure, which the accounting must include.

An individual may request an accounting of certain disclosures of her protected health information made in the six years before the request. The accounting excludes disclosures for treatment, payment, and health care operations, disclosures to the individual or under her authorization, incidental disclosures, facility directory disclosures and those to people involved in her care, limited data sets, and a few others. Disclosures for public interest and benefit purposes, such as those in response to a court order, remain, so the court-ordered disclosure must be listed.

</MultipleChoice>

#### What Counts as a Breach {/* #what-counts-as-a-breach */}

<Picture name="snooping-in-the-records" />

The Breach Notification Rule defines a **breach** as the acquisition, access, use, or disclosure of PHI in a manner the Privacy Rule does not permit, which compromises the security or privacy of the PHI. Two parts of the definition settle most questions.

**The presumption.** An impermissible use or disclosure is presumed to be a breach unless the covered entity or business associate shows, through a risk assessment, a low probability that the PHI has been compromised. The assessment weighs at least four factors: the nature and extent of the PHI, including how easily the individuals could be identified; the unauthorized person who used it or received it; whether the PHI was actually acquired or viewed; and the extent to which the risk has been mitigated.

**The exceptions.** Three situations are not breaches at all:

- a workforce member or other person acting under the organization's authority unintentionally acquires, accesses, or uses PHI in good faith and within the scope of that authority, and it goes no further;
- a person authorized to access PHI inadvertently discloses it to another person authorized to access PHI at the same covered entity, business associate, or organized health care arrangement, and it goes no further; and
- the organization believes in good faith that the unauthorized recipient could not reasonably have retained the information, as when a letter mailed to the wrong address comes back from the post office unopened.

For example, a Bear Co. claims processor who opens the wrong member's file while looking up a claim, closes it at once, and tells no one has not caused a breach. But if Bear mails a member's explanation of benefits to another member, who opens it, Bear must treat the disclosure as a breach and give notice unless its risk assessment shows a low probability of compromise.

<MultipleChoice id="MCQ-ISC-00349">

A nurse at Grizzly Health, a hospital, mistakenly emails a patient's lab results to a pharmacist who is also authorized to access PHI there. The pharmacist deletes the email without using or forwarding it. Under the HIPAA Breach Notification Rule, how should Grizzly Health treat this event?

- A breach, because the pharmacist had no need for the results
  > An impermissible disclosure is usually presumed to be a breach, but the rule excludes an inadvertent disclosure between people authorized to access PHI at the same covered entity.
- A breach unless a risk assessment shows a low probability of compromise
  > The risk assessment is how a covered entity overcomes the presumption for disclosures outside the exceptions. This one falls within an exception, so it is not a breach in the first place.
- [o] Not a breach, because both people are authorized at the same hospital
  > An inadvertent disclosure by a person authorized to access PHI to another person authorized at the same covered entity, with no further use or disclosure, is excluded from the definition of a breach.
- Not a breach, because only one patient's information was involved
  > The number of people affected changes whom a covered entity must notify and when, not whether an event is a breach. One patient's PHI can be breached.

The Breach Notification Rule presumes that an impermissible use or disclosure of PHI is a breach, but three situations are excluded from the definition. One is an inadvertent disclosure by a person authorized to access PHI to another person authorized to access PHI at the same covered entity, business associate, or organized health care arrangement, when the information goes no further. The nurse and the pharmacist are both authorized at Grizzly Health, and the pharmacist deleted the email, so there is no breach and no notice is due.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00350">

Bear Co., a health insurer, mistakenly faxes three members' names and claim numbers to a dental office, itself a HIPAA covered entity. The office manager confirms in writing, within minutes, that the page was shredded unread. Under the HIPAA Breach Notification Rule, which of the following is correct?

- A breach requiring notice, because the disclosure was impermissible
  > This skips the risk assessment. An impermissible disclosure is presumed to be a breach, but the presumption can be overcome by showing a low probability that the PHI was compromised.
- [o] No breach, if a risk assessment shows a low probability of compromise
  > Bear may overcome the presumption with a risk assessment. The recipient is a covered entity that must protect PHI, the page was not read, and it was destroyed, all of which point to a low probability of compromise.
- No breach, because inadvertent disclosures to providers are excluded
  > The inadvertent disclosure exception covers disclosures between authorized people at the same covered entity, business associate, or organized health care arrangement. The dental office is a separate covered entity.
- No breach, because the Breach Notification Rule covers only electronic PHI
  > The Breach Notification Rule applies to unsecured PHI in any form, including paper. Only the Security Rule is limited to ePHI.

An impermissible disclosure is presumed to be a breach unless a risk assessment shows a low probability that the PHI has been compromised. The assessment weighs the nature and extent of the PHI, the person who received it, whether it was actually acquired or viewed, and how far the risk has been mitigated. Here the PHI was limited, the recipient is a covered entity bound by HIPAA, the page was never read, and it was shredded with written confirmation. If Bear documents that assessment, it may conclude that no breach occurred and that no notice is required.

```drawing
id: FIG-ISC-00522
# Only the last test saves Bear's fax
text: Questions in order. Was the disclosure permitted? If yes: No breach. Does one of the three exceptions fit? If yes: No breach. Is the chance of compromise low? If yes: No breach: Bear's fax. At the end: A breach, with notices due.
fork
- Was the disclosure permitted? | Yes > No breach
- Does one of the three exceptions fit? | Yes > No breach
- Is the chance of compromise low? | Yes > __No breach: Bear's fax__
- (end) A breach, with notices due
```

</MultipleChoice>

---

## GDPR {/* #gdpr */}

<Picture name="region" />

The **General Data Protection Regulation (GDPR)** is the European Union's law governing the processing of personal data. The References limit the exam to Articles 4 through 34, which cover definitions, principles, the rights of data subjects, the duties of controllers and processors, and breach notification.

### Scope {/* #scope */}

The GDPR applies to processing of personal data by:

- An organization **established in the EU**, wherever the processing takes place.
- An organization **outside the EU** that **offers goods or services** to people who are in the EU, or that **monitors their behavior** there.

**Example:** **Cub Entertainment**, a U.S. streaming service with no European office, sells subscriptions priced in euros to people living in Spain. Because it offers services to people in the EU, the GDPR applies to its processing of those subscribers' data.

Two points about this reach are often tested. First, for an organization outside the EU, what matters is where the people are when the organization offers them goods or services or monitors them, not their citizenship. A U.S. bank that serves French citizens living in Chicago is not brought under the GDPR by those customers, while a U.S. app that tracks users while they are in Italy is. Second, a website that people in the EU can visit does not by itself mean the organization offers goods or services to them. Signs that it does include prices in euros, a site in German or French with the option to order in that language, and delivery to EU addresses. **Monitoring** includes tracking people's behavior online, such as profiling them to target ads or predict their preferences.

```drawing
id: FIG-ISC-00083
# Where people are counts, not their citizenship
text: Customers of three U.S. organizations. Subscribers in Spain who pay Cub Entertainment in euros and people whom an app tracks while they are in Italy are in the EU, so the GDPR applies. French citizens living in Chicago, whom a U.S. bank serves, are outside the EU, so those customers do not bring the bank under it.
svg h=390
<rect x="0" y="0" width="1090" height="390" fill="#ecffef" /><rect x="1120" y="0" width="560" height="390" fill="var(--track)" />
<text x="36" y="56" font-weight="500" fill="var(--green-text)">In the EU, so the GDPR applies</text><text x="1156" y="56" font-weight="500">Outside the EU</text>
<picture name="television" x="111" y="244" width="150" height="150" /><text x="36" y="298" font-weight="500">Viewers in Spain</text><text x="36" y="346">Pay in euros</text>
<picture name="smartphone" x="641" y="244" width="150" height="150" /><text x="566" y="298" font-weight="500">App users in Italy</text><text x="566" y="346">Tracked by the app</text>
<picture name="bank" x="1231" y="244" width="150" height="150" /><text x="1156" y="298" font-weight="500">French citizens in Chicago</text><text class="ax" x="1156" y="346">Served by a U.S. bank</text>
[phone]
svg h=644 w=760
<rect x="0" y="0" width="760" height="394" fill="#ecffef" /><rect x="0" y="412" width="760" height="232" fill="var(--track)" />
<text x="30" y="56" font-weight="500" fill="var(--green-text)">In the EU, so the GDPR applies</text><text x="30" y="468" font-weight="500">Outside the EU</text>
<picture name="television" x="88" y="214" width="122" height="122" /><text x="172" y="144" font-weight="500">Viewers in Spain</text><text x="172" y="190">Pay in euros</text>
<picture name="smartphone" x="88" y="364" width="122" height="122" /><text x="172" y="294" font-weight="500">App users in Italy</text><text x="172" y="340">Tracked by the app</text>
<picture name="bank" x="88" y="620" width="122" height="122" /><text x="172" y="550" font-weight="500">French citizens in Chicago</text><text class="ax" x="172" y="596">Served by a U.S. bank</text>
```

<MultipleChoice id="MCQ-ISC-00351">

Four companies are established only in the United States and have no office, employees, or agents in the European Union. Which of the following is subject to the GDPR in its processing of personal data?

- A retailer whose English-language website can be viewed from the EU but that ships only to U.S. addresses
  > Merely having a website that people in the EU can visit is not offering goods or services to them. Nothing here, such as an EU currency, language, or delivery address, shows that the retailer targets people in the EU.
- A bank that holds checking accounts for French citizens who live and work in Chicago
  > The GDPR's reach to organizations outside the EU turns on where the people are, not on their citizenship. These customers are in the United States, so serving them does not bring the bank under the GDPR.
- A hospital that treats a German tourist who is injured while visiting Illinois
  > The patient was in the United States when the hospital treated her, and the hospital does not offer its services to people in the EU or monitor them there. Her nationality does not change that.
- [o] An app maker that tracks the browsing of users in Italy to build profiles for targeted ads
  > Tracking people's behavior online and profiling them is monitoring their behavior. Because these users are in the EU, the GDPR applies to that processing even though the app maker has no presence there.

The GDPR applies to an organization established in the EU wherever it processes data, and to an organization outside the EU that offers goods or services to people who are in the EU or monitors their behavior there. Online tracking and profiling of users in Italy is monitoring, so the app maker is covered. The other three companies neither target people in the EU nor monitor them: an accessible website is not enough, and the nationality of the customers and the patient does not matter.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00352">

Sun Bear Analytics is established in Dublin, and it runs its whole business from there. It sells subscriptions only to people who live in the United States, offers nothing to anyone in the EU, and processes its subscribers' personal data entirely on servers in Virginia. Does the GDPR apply to this processing?

- No, because the people whose data it processes are in the United States
  > Where the people are matters for an organization outside the EU. For one established in the EU, the GDPR applies to processing in the context of that establishment, whoever and wherever the data subjects are.
- No, because the processing takes place outside the EU
  > The GDPR applies to an EU establishment's processing wherever the processing takes place, so servers in Virginia do not take it outside the regulation.
- [o] Yes, because Sun Bear is established in the EU
  > An organization established in the EU is subject to the GDPR for processing in the context of that establishment, wherever the processing takes place.
- Yes, but only for the data of people who are EU citizens
  > The GDPR does not turn on citizenship. For an EU establishment, it covers all the personal data processed in the context of its activities.

The GDPR's reach has two branches. An organization established in the EU is covered for processing in the context of that establishment, wherever the processing happens and wherever the people are. An organization outside the EU is covered only when it offers goods or services to people in the EU or monitors their behavior there. Sun Bear falls under the first branch, so the U.S. location of its servers and of the data subjects does not matter.

```drawing
id: FIG-ISC-00523
# A Dublin company is in at the first question
text: Questions in order. Is the company established in the EU? If yes: GDPR applies: Sun Bear. Does it sell to people in the EU, or track them there? If yes: GDPR applies. At the end: GDPR does not apply. At the first question, it does not matter where the servers or the customers are.
fork
- Is the company established in the EU? | Yes > __GDPR applies: Sun Bear__
- Does it sell to people in the EU, or track them there? | Yes > GDPR applies
- (end) GDPR does not apply
small At the first question, it does not matter where the servers or the customers are.
```

</MultipleChoice>

#### Representatives of Organizations Outside the EU {/* #representatives-of-organizations-outside-the-eu */}

<Picture name="letter" />

When the GDPR reaches an organization with no establishment in the EU, because it offers goods or services to people in the EU or monitors their behavior there, Article 27 requires the controller or processor to **designate in writing a representative in the EU**. The representative must be established in one of the member states where the data subjects are. Supervisory authorities and data subjects can address it, in addition to or instead of the organization, on any issue related to the processing. Designating one does not shield the organization itself: legal action can still be brought against the controller or processor directly.

Two kinds of organizations are exempt. The first is a public authority or body. The second is an organization whose processing is **occasional**, does not include large-scale processing of special categories of data or of data about criminal convictions and offenses, and is unlikely to result in a risk to people's rights and freedoms. All three conditions must hold. An organization established in the EU never needs a representative, because it can already be reached there.

<Picture name="movie-night" />

For example, Cub Entertainment, the U.S. streaming service that sells subscriptions priced in euros to people in Spain, processes its subscribers' data continuously, not occasionally. It must designate a representative in writing, established in Spain, the member state where its subscribers are. If it later began selling to people in Portugal as well, one representative established in either country would meet the rule.

<MultipleChoice id="MCQ-ISC-00353">

For three years, Kingfisher Industries, established only in the United States, has delivered daily online orders, priced in euros, to customers in France and Germany. It processes no special categories of data. Under the GDPR, which of the following is correct?

- Kingfisher needs no EU representative, because it has no EU establishment
  > This reverses the rule. A representative is required precisely because an organization covered by the GDPR has no establishment in the EU.
- Kingfisher is exempt, because it processes no special categories of data
  > The exemption requires all three conditions: occasional processing, no large-scale processing of special categories or criminal data, and little risk. Daily sales over three years are not occasional.
- [o] Kingfisher must designate a representative established in France or Germany
  > Kingfisher is covered because it offers goods to people in the EU, its processing is not occasional, and the representative must be established in a member state where those customers are.
- Kingfisher must designate a representative, which may be established anywhere in the EU
  > A representative is required, but it must be established in one of the member states where the data subjects are, here France or Germany.

Article 27 requires a controller or processor that is subject to the GDPR but not established in the EU to designate a representative in the EU in writing. The exemption for occasional, low-risk processing that involves no large-scale processing of special categories or criminal data does not apply to daily sales over three years. The representative must be established in a member state where the data subjects are, so Kingfisher must choose France or Germany. Designating one does not shield Kingfisher from legal action against it directly.

```drawing
id: FIG-ISC-00524
# Three years of daily orders are not occasional
text: Questions in order. Does Kingfisher sell to people in the EU? If no: No representative. Is it established in the EU? If yes: No representative. Is its processing only occasional and low in risk? If yes: No representative. At the end: One in France or Germany.
fork
- Does Kingfisher sell to people in the EU? | No > No representative
- Is it established in the EU? | Yes > No representative
- Is its processing only occasional and low in risk? | Yes > No representative
- (end) One in France or Germany
```

</MultipleChoice>

### Principles of Processing {/* #principles-of-processing */}

The GDPR sets out six core principles for processing personal data that the blueprint refers to:

| # | Principle | Meaning |
|---|---|---|
| 1 | **Lawfulness, fairness, and transparency** | Process data lawfully, fairly, and openly with the data subject |
| 2 | **Purpose limitation** | Collect data for specified, explicit, legitimate purposes and do not use it in ways incompatible with them |
| 3 | **Data minimization** | Collect only data that is adequate, relevant, and limited to what the purpose needs |
| 4 | **Accuracy** | Keep data accurate and up to date; correct or erase inaccurate data without delay |
| 5 | **Storage limitation** | Keep data in identifiable form no longer than the purpose needs |
| 6 | **Integrity and confidentiality** | Protect data with appropriate security against unauthorized processing, loss, destruction, or damage |

<Picture name="signs-report" />

The GDPR also adds **accountability**: the controller is responsible for complying with these principles and must be able to demonstrate it. Some sources therefore count seven principles; the blueprint counts the six listed above.

Processing is lawful only on one of six bases in Article 6: the data subject's consent, performance of a contract, a legal obligation, the vital interests of a person, a task in the public interest, or the legitimate interests of the controller or a third party (unless overridden by the data subject's rights).

<MultipleChoice id="MCQ-ISC-00354">

Sun Bear Analytics, based in Dublin, still keeps the encrypted names and purchase histories of customers who closed their accounts five years ago. The records were collected only to fill orders, and no law requires keeping them. Which of the following GDPR principles does this practice most directly violate?

- Accuracy
  > Accuracy requires keeping data correct and up to date. The problem is not that the records are wrong but that they are still kept at all.
- Data minimization
  > Data minimization limits how much data is collected and processed for a purpose. Sun Bear collected only what it needed to fill orders; the problem is how long it kept the data.
- Purpose limitation
  > Purpose limitation forbids using data in ways incompatible with the purpose it was collected for. Sun Bear is not using the old records for anything new.
- [o] Storage limitation
  > Storage limitation allows personal data to be kept in identifiable form only as long as the purpose needs. That purpose ended when the accounts closed.

Storage limitation, one of the GDPR's six data protection principles, requires a controller to keep personal data in a form that identifies people no longer than its purpose requires. Once the accounts closed and Sun Bear had no further use for the records, it should have deleted or anonymized them. Encryption serves the integrity and confidentiality principle, but it does not cure keeping data too long.

```drawing
id: FIG-ISC-00525
# The purpose ended, and the records stayed
text: A timeline. Orders are filled. Accounts close. Five years later: Still on file. A period: Needed. A period: No purpose left.
timeline 0..8
- 0 w=300 Orders are filled
- 3 w=300 Accounts close
- 8 w=340 Five years later ;; Still on file
- span gray 0..2.95 Needed
- span dark 3..8 __=yellow No purpose left__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00355">

Sun Bear Analytics, based in Dublin, uses its employees' bank account details to pay the salaries their employment contracts promise. It also reports each employee's salary to the Irish tax authority, as Irish tax law requires. Under the GDPR, what is the lawful basis for paying the salaries and for reporting them to the tax authority, respectively?

- Consent; legal obligation
  > Consent is not needed when processing is necessary to perform a contract with the data subject, and an employee's consent is rarely freely given because the employer holds power over the job.
- [o] Performance of a contract; legal obligation
  > Paying salary is necessary to perform the employment contracts, and the tax report is necessary to comply with a legal obligation under Irish law.
- Performance of a contract; legitimate interests
  > Paying salary is performance of a contract, but the tax report is required by law, so it rests on a legal obligation rather than on Sun Bear's legitimate interests.
- Legal obligation; public interest
  > Paying salary performs the contracts Sun Bear signed. The public interest basis covers tasks a controller carries out in the public interest or under official authority, such as the tax authority's own work, not an employer's report.

Article 6 lists six lawful bases: consent, performance of a contract, legal obligation, vital interests, public interest, and legitimate interests. Each processing purpose needs its own basis. Paying employees is necessary to perform their contracts, and the tax report is necessary to comply with a legal obligation. Consent and legitimate interests are not needed for either, and consent is a poor fit in employment, where it is rarely freely given.

</MultipleChoice>

### Key Concepts {/* #key-concepts */}

| Concept | Meaning |
|---|---|
| **Personal data** | Any information relating to an identified or identifiable natural person (the **data subject**), such as a name, an ID number, location data, or an online identifier |
| **Special categories** | Sensitive personal data, such as health, genetic, biometric, racial or ethnic origin, religious beliefs, and sexual orientation, which may be processed only under narrow conditions |
| **Processing** | Any operation on personal data: collecting, recording, storing, using, disclosing, or erasing it |
| **Controller** | The organization that decides the purposes and means of processing |
| **Processor** | An organization that processes personal data on the controller's behalf |
| **Consent** | Freely given, specific, informed, and unambiguous agreement, as easy to withdraw as to give |
| **Pseudonymization** | Processing data so it cannot be linked to a person without separately held additional information; pseudonymized data is still personal data |
| **Data subject rights** | Rights of access, rectification, erasure ("right to be forgotten"), restriction of processing, data portability, and objection, plus the right not to be subject to a decision based solely on automated processing that significantly affects the person |
| **Data protection by design and by default** | Building data protection into systems from the start, and processing only the data needed by default |
| **Breach notification** | The controller notifies the supervisory authority within **72 hours** of becoming aware of a breach, unless the breach is unlikely to result in a risk to individuals; it notifies affected individuals without undue delay when the risk is high; a processor notifies the controller without undue delay |

:::tip[Exam Tip]

**Data minimization** is tested often. It does not mean collecting no data. It means collecting only what is adequate, relevant, and limited to what the stated purpose needs.

:::

In November 2025 the European Commission proposed amendments to the GDPR as part of its "Digital Omnibus" package, including a longer, 96-hour deadline for notifying the supervisory authority of a breach. As of late 2026 they are still working through the EU legislative process and are not law, so the exam tests the GDPR as currently in force, with the 72-hour deadline.

```drawing
id: FIG-ISC-00084
# The controller has 72 hours to tell the authority
text: Who tells whom about a breach under the GDPR. The processor tells the controller without undue delay. The controller tells the supervisory authority within 72 hours of becoming aware of the breach, unless it is unlikely to result in a risk, and tells the affected people without undue delay if the risk is high.
svg h=400
<picture name="data-center" x="110" y="276" width="180" height="180" /><text x="110" y="330" text-anchor="middle" font-weight="500">Processor</text>
<path d="M230 196H620" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M600 176L620 196L600 216" fill="none" stroke="var(--text)" stroke-width="4" /><text class="ax" x="425" y="164" text-anchor="middle">Without undue delay</text>
<picture name="office" x="740" y="276" width="180" height="180" /><text x="740" y="330" text-anchor="middle" font-weight="500">Controller</text>
<path d="M860 196C960 196 960 96 1040 96H1230" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M1210 76L1230 96L1210 116" fill="none" stroke="var(--green)" stroke-width="5" /><text x="1120" y="66" text-anchor="middle" font-weight="500" fill="var(--green-text)">Within 72 hours</text>
<path d="M860 196C960 196 960 316 1040 316H1230" fill="none" stroke="var(--text)" stroke-width="3" /><path d="M1210 296L1230 316L1210 336" fill="none" stroke="var(--text)" stroke-width="3" /><text class="ax" x="1090" y="374" text-anchor="middle">If the risk is high</text>
<picture name="government" x="1330" y="172" width="160" height="160" /><text x="1430" y="110" font-weight="500" fill="var(--green-text)">The authority</text>
<picture name="waiting-line" x="1330" y="394" width="160" height="160" /><text x="1430" y="330" font-weight="500">The people</text>
[phone]
svg h=800 w=760
<picture name="data-center" x="380" y="150" width="150" height="150" /><text x="474" y="90" font-weight="500">Processor</text>
<path d="M380 166V254" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M360 234L380 254L400 234" fill="none" stroke="var(--text)" stroke-width="4" /><text class="ax" x="414" y="222">Without undue delay</text>
<picture name="office" x="380" y="414" width="150" height="150" /><text x="474" y="354" font-weight="500">Controller</text>
<path d="M380 430C380 490 170 460 170 540" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M150 520L170 540L190 520" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M380 430C380 490 590 460 590 540" fill="none" stroke="var(--text)" stroke-width="3" /><path d="M570 520L590 540L610 520" fill="none" stroke="var(--text)" stroke-width="3" />
<picture name="government" x="170" y="700" width="144" height="144" /><text x="170" y="748" text-anchor="middle" font-weight="500" fill="var(--green-text)">The authority</text><text x="170" y="794" text-anchor="middle" fill="var(--green-text)">Within 72 hours</text>
<picture name="waiting-line" x="590" y="700" width="144" height="144" /><text x="590" y="748" text-anchor="middle" font-weight="500">The people</text><text class="ax" x="590" y="794" text-anchor="middle">If the risk is high</text>
```

<MultipleChoice id="MCQ-ISC-00356">

Ursa Cloud hosts customer data for Sun Bear Analytics, a Dublin company, under a contract that meets the GDPR's requirements for processors. Ursa processes the data only on Sun Bear's instructions. On Tuesday morning, Ursa discovers that an attacker has accessed Sun Bear's customer records. Under the GDPR, what must Ursa do?

- [o] Notify Sun Bear without undue delay
  > Ursa is a processor, and a processor that becomes aware of a personal data breach must notify the controller without undue delay. The controller then decides on the other notices.
- Notify the supervisory authority within 72 hours
  > The 72-hour notice to the supervisory authority is the controller's duty, so it falls on Sun Bear, not on Ursa.
- Notify the affected customers without undue delay
  > Telling the data subjects when the risk to them is high is also the controller's duty, not the processor's.
- Notify Sun Bear within 60 days of discovery
  > Sixty days is HIPAA's outer limit for a business associate to notify a covered entity. The GDPR requires a processor to notify the controller without undue delay.

The GDPR assigns breach duties by role. The processor tells the controller without undue delay. The controller notifies the supervisory authority within 72 hours of becoming aware of the breach, unless it is unlikely to result in a risk to individuals, and tells the affected individuals without undue delay when the risk to them is high. Sun Bear, as controller, owes those notices; Ursa's job is to tell Sun Bear at once.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00357">

A bank established in Dublin uses software that scores each online loan application and rejects low-scoring ones automatically, with no person involved in the decision. An applicant whose loan was rejected this way asks the bank to have a person look at her application and reconsider. Which of the following data subject rights most directly supports her request?

- The right to rectification, to correct inaccurate personal data about her
  > Rectification corrects inaccurate data. She is not saying her data is wrong; she objects to a decision that no person made.
- The right to restriction, to limit how the bank processes her data
  > Restriction pauses processing, for example while the accuracy of data is disputed. It does not give her a human review of a decision.
- The right to data portability, to move her data to another lender
  > Portability lets her receive her data in a machine-readable format and move it elsewhere. It has nothing to do with how the decision was made.
- [o] The right not to be subject to a solely automated decision
  > This right protects people from decisions made only by automated processing that significantly affect them, such as a loan refusal. Where such decisions are allowed, the person can ask for human intervention.

Among the GDPR's data subject rights is the right not to be subject to a decision based solely on automated processing that produces legal effects or similarly significant effects, such as refusing credit. Where an automated decision is allowed, for example because it is necessary for a contract, the controller must still let the person obtain human intervention, express her view, and contest the decision. The other rights deal with the data itself: correcting it, restricting its processing, or moving it.

</MultipleChoice>

#### When a Processor Hires Another Processor {/* #when-a-processor-hires-another-processor */}

<Picture name="processor-follows-orders" />

Article 28 governs the relationship between a controller and its processors. The contract it requires binds the processor to act only on the controller's documented instructions, keep the data confidential and secure, help the controller respond to data subjects, and delete or return the data when the service ends. Two further rules apply when processing passes down a chain or strays from the controller's instructions.

First, a processor **may not engage another processor** without the controller's prior written authorization, which may be specific (naming the other processor) or general. Under a general authorization, the processor must tell the controller of any intended addition or replacement of another processor, giving the controller the chance to object. The processor must bind the other processor by contract to the same data protection obligations, and if the other processor fails to meet them, the initial processor remains **fully liable** to the controller.

Second, a processor that starts deciding the **purposes and means** of processing for itself, such as by using a client's customer data to build products of its own, is treated as a controller for that processing.

HIPAA builds a similar chain by a different route: a business associate's subcontractor is itself a business associate, and the business associate signs the agreement with it, but HIPAA does not require the covered entity to approve the subcontractor in advance.

For example, Ursa Cloud hosts customer data for Sun Bear Analytics under a contract that gives Ursa general written authorization to use other processors. Before moving Sun Bear's backups to Den Backup Services, Ursa must tell Sun Bear, which may object, and must bind Den to the same obligations by contract.

<MultipleChoice id="MCQ-ISC-00358">

Ursa Cloud hosts customer records for Sun Bear Analytics, a Dublin company, under a contract that meets the GDPR's requirements for processors. Without Sun Bear's knowledge, Ursa begins analyzing the records to build a market research product that it sells to its other clients. Under the GDPR, how is Ursa treated for the market research processing?

- [o] As a controller, because it decides the purposes and means
  > A processor that determines the purposes and means of processing is treated as a controller for that processing, with a controller's obligations.
- As a processor, because its contract with Sun Bear meets the GDPR
  > The contract covers processing on Sun Bear's instructions. Processing that Ursa decides on for its own purposes falls outside it, and Ursa cannot claim to be a processor for it.
- As a processor, because Sun Bear remains liable for the data
  > Sun Bear is the controller only for the processing whose purposes and means it determines. Ursa, not Sun Bear, decided on the market research.
- As a sub-processor that needs Sun Bear's written authorization
  > Written authorization governs a processor's use of another processor for the controller's purposes. In the market research, Ursa is not acting for Sun Bear at all.

A processor processes personal data only on the controller's documented instructions. Article 28 provides that a processor that infringes the GDPR by determining the purposes and means of processing is considered a controller for that processing. Ursa decided on its own to use Sun Bear's customer records for a product it sells, so for that processing it is a controller, responsible for meeting the principles, having a lawful basis, and answering to data subjects. It has also broken its contract with Sun Bear.

</MultipleChoice>

#### Responding to Data Subject Requests {/* #responding-to-data-subject-requests */}

<Picture name="calendar" />

The data subject rights in the table above are exercised by request, and Article 12 sets the rules for answering. The controller must act on a request **without undue delay and in any event within one month** of receiving it. Where necessary, taking into account the complexity and number of requests, it may extend that period by **two further months**, but it must tell the data subject of the extension, with the reasons for the delay, within the first month. If it decides not to act, it must say so within one month, giving its reasons and noting that the person may complain to a supervisory authority or go to court. Responses are **free of charge**. Only when a request is manifestly unfounded or excessive, for example because it is repetitive, may the controller charge a reasonable fee or refuse to act, and the controller must be able to show that the request was.

The rights themselves have limits, and the **right to erasure** shows them most clearly. A person can require erasure when, for example, the data is no longer needed for its purpose, consent has been withdrawn, or the data was processed unlawfully. But the right does not apply to the extent that processing remains necessary for, among other things, complying with a legal obligation, public health, or establishing, exercising, or defending legal claims.

The **right to object** has one case with no such limits. When a person objects to processing that rests on the controller's legitimate interests, the controller must stop unless it shows compelling legitimate grounds that override the person's interests, or needs the data for legal claims. But a person may object to **direct marketing** at any time and without giving a reason, and the controller must then stop using the data for it.

For example, on March 3, a former customer asks Sun Bear Analytics to erase all of his data. Sun Bear must answer by April 3, or by June 3 if the request is complex and it explains the extension by April 3. It erases his marketing profile but keeps the invoices that Irish tax law requires it to retain, and it tells him why.

<MultipleChoice id="MCQ-ISC-00359">

On October 5, Year 1, Sun Bear Analytics, based in Dublin, receives a customer's request for a copy of her personal data. On October 20, it tells her that it needs more time to search six separate systems. Under the GDPR, by what date must Sun Bear respond?

- October 8, Year 1
  > Seventy-two hours is the GDPR's deadline for notifying the supervisory authority of a breach, not for answering a data subject's request.
- November 5, Year 1
  > One month is the normal deadline, but Sun Bear validly extended it: the request is complex, and Sun Bear told her of the extension and its reasons within the first month.
- December 5, Year 1
  > This adds only one month to the deadline. Article 12 allows an extension of two further months.
- [o] January 5, Year 2
  > This is one month from receipt plus the two-month extension that Sun Bear announced, with its reasons, within the first month.

Article 12 gives a controller one month from receipt to act on a data subject's request, extendable by two further months where necessary because of the complexity or number of requests, provided the controller tells the data subject of the extension and the reasons within the first month. Sun Bear received the request on October 5, Year 1, and told her of the extension on October 20, within the first month, so its deadline moves from November 5, Year 1, to January 5, Year 2.

```drawing
id: FIG-ISC-00526
# The notice came inside the first month
text: A timeline. October 5: Request received. October 20: She is told of the delay. November 5: First deadline. January 5: New deadline.
timeline 0..92
- 0 w=260 October 5 ;; Request received
- 15 ^ w=420 October 20 ;; She is told of the delay
- 31 w=260 November 5 ;; First deadline
- 92 w=260 January 5 ;; __New deadline__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00360">

A customer who closed his account last year makes a first request that Sun Bear Analytics, based in Dublin, erase his personal data. But he has sued Sun Bear over a bill, and its lawyers need his account records to defend the suit. Under the GDPR, which of the following is correct?

- Sun Bear must erase all of his data within one month of the request
  > The right to erasure does not apply to the extent processing is needed to establish, exercise, or defend legal claims, so Sun Bear need not erase the records its defense requires.
- [o] Sun Bear may keep the records it needs to defend the lawsuit
  > The right to erasure does not reach data needed to defend legal claims. Sun Bear keeps those records, erases the rest, and explains its reasons to him.
- Sun Bear may refuse because the request is manifestly unfounded
  > A first request with a valid ground, data no longer needed for its purpose, is neither manifestly unfounded nor excessive.
- Sun Bear may refuse because erasure rights end when an account closes
  > Closing the account is what ended Sun Bear's need for most of the data, which supports erasure rather than defeating it.

A data subject can require erasure when, among other grounds, the data is no longer needed for the purpose it was collected for, as is true of most of this customer's data. But the right does not apply to the extent processing is necessary to establish, exercise, or defend legal claims. Sun Bear should erase what it no longer needs, keep the account records its lawyers need for the lawsuit, and tell him within one month which data it is keeping and why. A first request with a valid ground is neither manifestly unfounded nor excessive.

</MultipleChoice>

---

## PCI DSS {/* #pci-dss */}

<Picture name="card" />

The **Payment Card Industry Data Security Standard (PCI DSS)** is a set of security requirements published by the PCI Security Standards Council, which the major card brands founded. It is not a law. The card brands and the banks that process card payments make compliance a condition of accepting or processing cards, so it is enforced by contract.

The current version is **PCI DSS v4.0.1**, published in June 2024 as a limited revision of v4.0 with clarifications and no new requirements. Version 4.0 was retired at the end of 2024, so v4.0.1 is the only active version, and the requirements that v4.0 had marked as future-dated became effective on March 31, 2025. The exam References cite "PCI DSS v4.x."

<MultipleChoice id="MCQ-ISC-00361">

Kodiak Outfitters completes a Self-Assessment Questionnaire each year. It adopted PCI DSS v4.0 but has not put in place the future-dated requirements, which its IT manager says remain best practices until Kodiak next revises its program. Which of the following statements about Kodiak's position is correct?

- [o] The future-dated requirements are now effective and must be met
  > The requirements v4.0 marked as future-dated were best practices only until their effective date, which has passed. They now apply in full.
- Version 4.0 remains active, so Kodiak may keep following it as written
  > Version 4.0 has been retired. PCI DSS v4.0.1 is now the only active version of the standard.
- Version 4.0.1 dropped the future-dated requirements from the standard
  > Version 4.0.1 was a limited revision that clarified wording and added no new requirements. It did not remove the future-dated ones, which are now in effect.
- PCI DSS is not a law, so Kodiak need not meet any of its requirements
  > PCI DSS is not a law, but the card brands and the banks that process card payments make compliance a condition of accepting cards, so it binds Kodiak by contract.

The current version of PCI DSS is v4.0.1, a limited revision of v4.0 with clarifications and no new requirements. Version 4.0 has been retired, and the requirements it marked as future-dated are now effective. Kodiak must put them in place to be compliant, whether it validates with a Self-Assessment Questionnaire or a Report on Compliance, because its acquiring bank makes compliance a condition of its contract.

</MultipleChoice>

### Scope {/* #scope-1 */}

PCI DSS protects **account data**, which has two parts:

- **Cardholder data**: the primary account number (PAN), the cardholder's name, the expiration date, and the service code.
- **Sensitive authentication data**: the full magnetic-stripe or chip data, the card verification code, and PINs. Sensitive authentication data may not be stored after a transaction is authorized, even in encrypted form.

The standard applies to every entity that stores, processes, or transmits account data (merchants, processors, acquirers, issuers, and service providers) and to any system that could affect the security of that data.

That last phrase reaches further than many entities expect. The systems that store, process, or transmit account data make up the **cardholder data environment**, and any system connected to it is in scope too. PCI DSS does not require **network segmentation**, isolating the cardholder data environment from the rest of the network with firewalls or similar controls, but segmentation is how an entity shrinks its scope. On a flat, unsegmented network, every system is in scope.

<MultipleChoice id="MCQ-ISC-00362">

Kodiak Outfitters, a retailer with stores and a website, wants to keep card data after each transaction is authorized so that repeat customers can check out faster. It will encrypt anything it keeps with strong cryptography and manage the keys securely. Under PCI DSS v4.0.1, which of the following may Kodiak keep after authorization?

- The card verification code
  > The card verification code is sensitive authentication data, which may not be stored after authorization, even encrypted.
- The full magnetic-stripe or chip data
  > Full track data from the stripe or chip is sensitive authentication data, which may not be kept after authorization, however well it is encrypted.
- [o] The primary account number
  > The PAN is cardholder data. Kodiak may store it after authorization if it protects it as Requirement 3 demands, which includes rendering it unreadable wherever it is stored, for example with strong cryptography.
- The PIN entered at the store's terminal
  > A PIN (or the encrypted PIN block) is sensitive authentication data, which may not be stored after authorization, even encrypted.

PCI DSS divides account data into cardholder data (the PAN, the cardholder's name, the expiration date, and the service code) and sensitive authentication data (full track data, the card verification code, and PINs). Cardholder data may be stored when there is a business need and it is protected under Requirement 3. Sensitive authentication data may not be kept after authorization at all, and encryption does not change that. Of the four items, only the PAN may be kept.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00363">

Kodiak Outfitters' card payment terminals, point-of-sale server, office computers, and time clock share one network. No firewall or other control separates them. The office computers and time clock never store, process, or transmit card data. Which of the following are within the scope of PCI DSS?

- Only the payment terminals, because they read the cards
  > The terminals are in scope, but so is every system that stores, processes, or transmits card data or is connected to one, starting with the point-of-sale server.
- [o] All of the devices, because the network is not segmented
  > On a flat network, every device could be used to reach the systems that handle card data, so every device is in scope, including the office computers and the time clock.
- The payment terminals and the point-of-sale server only
  > These two handle card data, but without segmentation the office computers and time clock sit on the same network and could affect its security.
- Only the devices that store card data after authorization
  > Scope covers systems that process or transmit card data, not only those that store it, and any system connected to them.

PCI DSS applies to the cardholder data environment, the systems that store, process, or transmit account data, and to every system that could affect its security. Without segmentation, that is every system on the network, because an attacker who compromises the time clock or an office computer can reach the payment systems from there. Segmentation is not required, but isolating the payment terminals and point-of-sale server behind a firewall would take the office computers and time clock out of scope.

</MultipleChoice>

### The 12 Requirements, Grouped by Six Goals {/* #the-12-requirements-grouped-by-six-goals */}

| Goal | Requirement |
|---|---|
| **Build and maintain a secure network and systems** | 1. Install and maintain network security controls |
| | 2. Apply secure configurations to all system components |
| **Protect account data** | 3. Protect stored account data |
| | 4. Protect cardholder data with strong cryptography during transmission over open, public networks |
| **Maintain a vulnerability management program** | 5. Protect all systems and networks from malicious software |
| | 6. Develop and maintain secure systems and software |
| **Implement strong access control measures** | 7. Restrict access to system components and cardholder data by business need to know |
| | 8. Identify users and authenticate access to system components |
| | 9. Restrict physical access to cardholder data |
| **Regularly monitor and test networks** | 10. Log and monitor all access to system components and cardholder data |
| | 11. Test security of systems and networks regularly |
| **Maintain an information security policy** | 12. Support information security with organizational policies and programs |

How an entity proves compliance is set by the card brands and acquiring banks, not by PCI DSS. In general, the largest merchants and service providers need an annual Report on Compliance prepared by a Qualified Security Assessor (QSA), while smaller merchants complete a Self-Assessment Questionnaire (SAQ). The transaction thresholds for these "merchant levels" are card-brand programs outside the exam References.

```drawing
id: FIG-ISC-00085
# A firewall shrinks what PCI DSS covers
text: Two networks, each with a card system and three other systems. On the flat network all four are in scope. On the other, a firewall isolates the card system from the rest, so only the card system is in scope.
svg h=318
<text x="0" y="34" font-weight="500">Flat network</text>
<text x="910" y="34" font-weight="500">With a firewall</text>
<rect x="0" y="76" width="770" height="170" fill="#ecffef" />
<picture name="register" x="100" y="228" width="134" height="134" />
<picture name="monitor" x="293" y="228" width="134" height="134" />
<picture name="monitor" x="477" y="228" width="134" height="134" />
<picture name="monitor" x="670" y="228" width="134" height="134" />
<rect x="910" y="76" width="200" height="170" fill="#ecffef" />
<rect x="1172" y="76" width="508" height="170" fill="var(--track)" />
<path d="M1141 64V258" fill="none" stroke="var(--text)" stroke-width="7" />
<picture name="register" x="1010" y="228" width="134" height="134" />
<g style="filter:grayscale(1) opacity(0.5)"><picture name="monitor" x="1272" y="228" width="134" height="134" /></g>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="monitor" x="1426" y="228" width="134" height="134" /></g>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="monitor" x="1580" y="228" width="134" height="134" /></g>
<text class="ax" x="0" y="302">Every system is in scope</text>
<text x="910" y="302" fill="var(--green-text)">Only the card systems are in scope</text>
[phone]
svg h=632 w=760
<text x="0" y="34" font-weight="500">Flat network</text>
<rect x="0" y="58" width="760" height="150" fill="#ecffef" />
<picture name="register" x="99" y="193" width="120" height="120" />
<picture name="monitor" x="289" y="193" width="120" height="120" />
<picture name="monitor" x="471" y="193" width="120" height="120" />
<picture name="monitor" x="661" y="193" width="120" height="120" />
<text class="ax" x="0" y="258">Every system is in scope</text>
<text x="0" y="372" font-weight="500">With a firewall</text>
<rect x="0" y="406" width="198" height="150" fill="#ecffef" />
<rect x="258" y="406" width="502" height="150" fill="var(--track)" />
<path d="M228 394V568" fill="none" stroke="var(--text)" stroke-width="7" />
<picture name="register" x="99" y="541" width="120" height="120" />
<g style="filter:grayscale(1) opacity(0.5)"><picture name="monitor" x="357" y="541" width="120" height="120" /></g>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="monitor" x="509" y="541" width="120" height="120" /></g>
<g style="filter:grayscale(1) opacity(0.5)"><picture name="monitor" x="661" y="541" width="120" height="120" /></g>
<text x="0" y="616" fill="var(--green-text)">Only the card systems are in scope</text>
```

<MultipleChoice id="MCQ-ISC-00364">

Kodiak Outfitters encrypts the card numbers stored in its customer database with strong cryptography and manages the keys securely. Its online checkout page, however, sends each card number to Kodiak's payment processor over the public internet without encryption. Which PCI DSS requirement does the checkout page fail?

- Requirement 1, install and maintain network security controls
  > Network security controls, such as firewalls, control which traffic may pass between networks. They do not make the card number unreadable while it travels.
- Requirement 3, protect stored account data
  > Requirement 3 covers card data at rest, and Kodiak already encrypts the stored card numbers. The weakness is data in transit.
- [o] Requirement 4, protect cardholder data in transmission
  > Requirement 4 calls for strong cryptography whenever cardholder data travels over open, public networks such as the internet, which the checkout page does not use.
- Requirement 6, develop and maintain secure systems and software
  > Requirement 6 covers secure development and patching of systems and software. Sending card data unencrypted over the internet is the specific failure Requirement 4 addresses.

PCI DSS protects account data at rest and in transit under two separate requirements. Requirement 3 protects stored account data, for example by rendering stored card numbers unreadable, which Kodiak does. Requirement 4 requires strong cryptography whenever cardholder data is sent over open, public networks. A checkout page that sends card numbers to the processor in plain text fails Requirement 4, however well the database is protected.

```drawing
id: FIG-ISC-00527
# Safe where it rests, and open on the way
text: A table. Encrypted?, In the database: Yes; On the way to the processor: No. PCI DSS requirement, In the database: 3, stored data; On the way to the processor: 4, data in transmission. Result, In the database: Met; On the way to the processor: Failed.
table Card numbers | In the database | On the way to the processor
- Encrypted? | Yes | No
- PCI DSS requirement | 3, stored data | 4, data in transmission
- (total) Result | Met | __Failed__
[phone]
table Card numbers | Stored | Sent
- Encrypted? | Yes | No
- Requirement | 3 | 4
- (total) Result | Met | __Failed__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00365">

Kodiak Outfitters processes about 400,000 card transactions a year. Its CFO asks whether Kodiak must hire a Qualified Security Assessor to prepare an annual Report on Compliance or may instead complete a Self-Assessment Questionnaire. Who sets the rules that answer the CFO's question?

- The PCI Security Standards Council, in PCI DSS itself
  > The Council publishes PCI DSS and the assessment forms, but the standard does not say which merchants must use a QSA. The card brands decide that.
- The Qualified Security Assessor that Kodiak hires
  > A QSA performs the assessment and prepares the report. It does not decide whether Kodiak needs one.
- The Federal Trade Commission, under federal law
  > PCI DSS is not a law, and no federal agency sets its validation rules. It is enforced by contract.
- [o] The card brands and Kodiak's acquiring bank
  > Each card brand runs its own compliance program, which sets merchant levels and the validation each level needs, and the acquiring bank enforces it through its contract with Kodiak.

PCI DSS sets the security requirements; it does not say how a particular entity proves it meets them. The card brands and the acquiring banks decide that, generally requiring the largest merchants and service providers to have an annual Report on Compliance by a Qualified Security Assessor and letting smaller merchants complete a Self-Assessment Questionnaire. Kodiak's transaction count matters only under the brands' programs, which set their own thresholds.

</MultipleChoice>

#### Defined and Customized Approaches {/* #defined-and-customized-approaches */}

<Picture name="two-ways-up-the-hill" />

PCI DSS v4.0.1 offers two ways to meet a requirement. Under the **defined approach**, the traditional one, the entity puts in place the controls the requirement states, and the assessor follows the testing procedures the standard gives for it. Under the **customized approach**, the entity meets the requirement's stated **customized approach objective** with controls it designs itself, which need not follow the requirement's wording. This approach is meant for entities with mature, robust risk management. For each requirement it meets this way, the entity documents its controls and performs a **targeted risk analysis**, and the assessor develops testing procedures to fit the controls. An entity may use the defined approach for some requirements and the customized approach for others.

A **compensating control** belongs to the defined approach. It is for an entity that cannot meet a requirement as stated because of a legitimate, documented technical or business constraint, but has reduced the risk with other controls. A compensating control must meet the intent and rigor of the original requirement, provide a similar level of defense, go above and beyond the other PCI DSS requirements (a control another requirement already demands does not count), and be commensurate with the added risk of not meeting the requirement. The entity documents it on a compensating controls worksheet. Compensating controls are not an option under the customized approach, which already lets the entity design its own controls.

For example, Kodiak Outfitters runs an old point-of-sale server whose vendor no longer releases security patches, so Kodiak cannot patch it as Requirement 6 calls for. Until it replaces the server, Kodiak documents the constraint and, as a compensating control, isolates the server on a network segment of its own that only the payment terminals can reach.

<MultipleChoice id="MCQ-ISC-00366">

Panda Industries could meet a PCI DSS v4.0.1 requirement as written. The company, which has a mature risk management program, has instead designed a different control that it believes better meets the requirement's objective. How may Panda use this control to meet the requirement?

- [o] Under the customized approach, backed by a targeted risk analysis
  > The customized approach lets an entity meet a requirement's stated objective with controls it designs. Panda documents the control and performs a targeted risk analysis, and the assessor develops tests to fit it.
- Under the defined approach, documented as a compensating control
  > A compensating control needs a legitimate, documented technical or business constraint that prevents meeting the requirement as stated. Panda could meet it as written; it simply prefers its own control.
- Under the defined approach, tested with the standard's procedures
  > The defined approach means putting in place the controls the requirement states. A control that departs from the requirement's wording does not fit the standard's testing procedures.
- Only after the PCI Security Standards Council approves the control
  > The Council publishes the standard; it does not approve individual entities' controls. Panda's assessor evaluates the customized control.

PCI DSS v4.0.1 offers two approaches. The defined approach puts each requirement in place as written and tests it with the standard's procedures; compensating controls are part of it, but only for an entity with a legitimate, documented constraint. The customized approach, meant for entities with mature risk management, lets an entity meet a requirement's customized approach objective with controls it designs, supported by documentation and a targeted risk analysis, and tested with procedures the assessor develops. Panda has no constraint, wants to use its own design, and has the risk management the approach expects, so the customized approach fits.

```drawing
id: FIG-ISC-00528
# Panda could comply as written, and chooses its own design
text: Questions in order. Will it meet the requirement as written? If yes: Defined approach. Does a documented constraint stand in the way? If yes: Compensating control. At the end: Customized approach. Panda also documents the control and performs a targeted risk analysis.
fork
- Will it meet the requirement as written? | Yes > Defined approach
- Does a documented constraint stand in the way? | Yes > Compensating control
- (end) Customized approach
small Panda also documents the control and performs a targeted risk analysis.
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00367">

Kodiak Outfitters has documented that it cannot patch an old point-of-sale server, as PCI DSS v4.0.1 requires, because the vendor no longer releases patches. It will use a compensating control under the defined approach. Which of the following must be true of the control?

- It may be a control that another PCI DSS requirement already calls for
  > A compensating control must go above and beyond the other PCI DSS requirements. A control Kodiak must have anyway, such as the network security controls of Requirement 1, does nothing to make up for the missing patches.
- It must be approved in advance by the PCI Security Standards Council
  > The Council does not approve individual entities' controls. Kodiak documents the compensating control on a worksheet, and its assessor evaluates it.
- It must provide more protection than the original requirement would
  > The control must provide a similar level of defense, not a greater one. Going "above and beyond" means going beyond the other PCI DSS requirements, not beyond the requirement it replaces.
- [o] It must meet the intent and rigor of the original requirement
  > This is one of the four criteria for a compensating control, along with a similar level of defense, going above and beyond the other requirements, and being commensurate with the added risk.

A compensating control is an option under the defined approach for an entity that cannot meet a requirement as stated because of a legitimate, documented technical or business constraint, as Kodiak cannot patch a system its vendor no longer supports. The control must meet the intent and rigor of the original requirement, provide a similar level of defense, go above and beyond the other PCI DSS requirements, and be commensurate with the added risk. Kodiak documents it on a compensating controls worksheet, and its assessor evaluates it. Isolating the server on a network segment of its own, which PCI DSS does not otherwise require, is the kind of control that can qualify.

</MultipleChoice>

#### Managing Third-Party Service Providers {/* #managing-third-party-service-providers */}

<Picture name="outsourced-payment-page" />

Many merchants hand card processing, hosting, or their payment pages to **third-party service providers (TPSPs)**. Outsourcing the work does not outsource the responsibility: PCI DSS states that using a compliant service provider does not make an entity compliant and does not remove its responsibility for its own compliance. Requirement 12.8 sets out how the entity manages every TPSP with which it shares account data or that could affect the security of that data. The entity must:

1. Keep a list of those TPSPs, with a description of the services each provides.
2. Keep written agreements in which each TPSP acknowledges that it is responsible for the security of the account data it possesses or stores, processes, or transmits for the entity, or to the extent it could affect the security of the entity's cardholder data environment.
3. Follow an established process, including due diligence, before engaging a TPSP.
4. Monitor each TPSP's PCI DSS compliance status at least once every 12 months.
5. Record which requirements each TPSP manages, which the entity manages, and which they share.

Requirement 12.9 gives service providers the matching duties: acknowledging that responsibility to their customers in writing, and providing information about their compliance status and responsibilities when customers ask. A service provider can show its compliance by undergoing its own annual assessment and giving customers the evidence, such as its **Attestation of Compliance**, or by having its services reviewed in each customer's assessment.

For example, when Kodiak Outfitters moves its checkout page to Ursa Cloud, it adds Ursa to its list, signs an agreement in which Ursa acknowledges its responsibility, and checks Ursa's Attestation of Compliance each year.

<MultipleChoice id="MCQ-ISC-00368">

Kodiak Outfitters moves its online checkout page to Ursa Cloud, whose current Attestation of Compliance shows that its hosting service meets PCI DSS. Kodiak's CFO says that PCI DSS no longer concerns its online sales. Under PCI DSS v4.0.1, which of the following must Kodiak do?

- Nothing more, because Ursa's compliance makes Kodiak's online sales compliant
  > Using a compliant service provider does not make Kodiak compliant or remove its responsibility for its own compliance, which includes managing Ursa under Requirement 12.8.
- [o] Monitor Ursa's PCI DSS compliance status at least once every 12 months
  > Requirement 12.8 calls for a program to monitor each service provider's compliance status at least once every 12 months. Ursa's current Attestation of Compliance is the usual evidence.
- Inspect Ursa's data centers on site at least once every 12 months
  > Kodiak must monitor Ursa's compliance status each year, not audit its facilities itself. Ursa shows its compliance through its own annual assessment and Attestation of Compliance.
- Get the PCI Security Standards Council's approval before engaging Ursa
  > The Council does not approve service providers for merchants. Before engaging Ursa, Kodiak itself must follow an established process that includes due diligence.

Outsourcing card processing does not outsource responsibility. Under Requirement 12.8, Kodiak must list Ursa among its service providers, with a description of its services; keep a written agreement in which Ursa acknowledges its responsibility for the security of the account data it handles; perform due diligence before engaging it; monitor its PCI DSS compliance status at least once every 12 months; and record which requirements Ursa manages, which Kodiak manages, and which they share. The CFO is wrong: Ursa's compliance helps, but it does not make Kodiak compliant.

```drawing
id: FIG-ISC-00529
# Ursa runs the page, and Kodiak's duties go on
text: A timeline. Before hiring: Due diligence. In writing: Ursa's duties, and who manages what. At least every 12 months: Check Ursa's compliance. A period: Kodiak stays responsible.
timeline 0..4
- 0 w=300 Before hiring ;; Due diligence
- 1.3 w=420 In writing ;; Ursa's duties, and who manages what
- 4 w=420 At least every 12 months ;; __Check Ursa's compliance__
- span green 0..4 Kodiak stays responsible
```

</MultipleChoice>

---

## One Organization Under All Three {/* #one-organization-under-all-three */}

<Picture name="one-hospital-three-hats" />

The three sources come from different places (a U.S. statute, an EU regulation, and a contract with the card brands), but they often land on the same organization. **Grizzly Health** is a U.S. hospital system based in Illinois. It bills insurers electronically, so it is a covered health care provider under HIPAA. Its telehealth service offers second-opinion consultations to patients in Ireland, marketed there and priced in euros, so the GDPR applies to those patients' data even though Grizzly Health has no office in the EU. It accepts credit cards for copays and telehealth fees, so its acquiring bank requires PCI DSS compliance. Its patient portal and payment page are hosted by **Ursa Cloud**.

| Question | HIPAA | GDPR | PCI DSS |
|---|---|---|---|
| **Why it applies** | A health care provider that bills electronically | Offers services to people in the EU | Accepts payment cards |
| **Grizzly Health is a** | Covered entity | Controller | Merchant |
| **Ursa Cloud is a** | Business associate | Processor | Service provider |
| **Required agreement** | Business associate agreement | Contract under Article 28 | Written agreement under Requirement 12.8 |
| **Data protected** | PHI | Personal data, with health data as a special category | Account data |
| **Enforced by** | HHS | EU supervisory authorities | Card brands and the acquiring bank, by contract |

One vendor carries three labels, each with its own required contract. An exam question may describe a cloud host or billing company and ask what it is called under one of the three sources.

**The breach.** On Monday, March 1, 2027, at 10:00 a.m., Grizzly Health confirms that an attacker could read the unencrypted portal records of 2,600 patients (2,100 Illinois residents, 380 Indiana residents, and 120 telehealth patients in Ireland) and had planted a script on the payment page that copied card numbers as patients typed them. Each source starts its own clock.

**HIPAA.** This is a breach of unsecured PHI. Grizzly Health must notify each affected patient without unreasonable delay and no later than 60 days after discovery, which is Friday, April 30, 2027. Because 500 or more individuals are affected, it notifies HHS at the same time. More than 500 Illinois residents are affected, so it also notifies prominent media outlets in Illinois; the 380 Indiana residents fall below that threshold. The two thresholds are not quite the same: a breach of exactly 500 patients, all in one state, would go to HHS at once but not to the media, which takes more than 500.

**GDPR.** For the 120 patients in Ireland, Grizzly Health is the controller. It must notify the supervisory authority, Ireland's Data Protection Commission, within 72 hours of becoming aware of the breach: by 10:00 a.m. on Thursday, March 4, 2027. Because exposed health records put the patients at high risk, it must also tell them without undue delay.

**PCI DSS.** PCI DSS sets no deadline for telling cardholders. Requirement 12.10.1 instead requires an incident response plan that includes notifying the payment brands and the acquirer, so Grizzly Health activates its plan and reports to its acquiring bank. The planted script also points to a gap under Requirement 6, which in v4.0.1 includes managing the scripts that run on payment pages.

Each source sets its own scope and its own clock, but one good control can count under more than one. Had the records been encrypted, with the key out of the attacker's reach, they would not have been "unsecured" PHI, so HIPAA's breach notices would not apply. Article 34 of the GDPR would not require notice to the patients either, though Grizzly Health would still document the breach and judge whether the authority must be told. PCI DSS takes the same view of stored card numbers, which Requirement 3 says must be rendered unreadable.

```drawing
id: FIG-ISC-00086
# One breach on March 1 starts three clocks
text: Three clocks that start when Grizzly Health learns of its breach on March 1, 2027, drawn to scale. Under the GDPR, it has 72 hours, until March 4, to notify Ireland's Data Protection Commission. Under HIPAA, it has 60 days at the latest, until April 30, to notify the patients and HHS. Under PCI DSS, its response plan starts, with notice to its bank and the card brands and no deadline for telling cardholders.
svg h=450
<text x="0" y="40" font-weight="500" fill="var(--green-text)">Ireland&apos;s authority</text>
<text class="ax" x="0" y="88">GDPR</text>
<bar x="440" y="18" width="59" height="64" class="green" />
<text x="523" y="62" font-weight="500" fill="var(--green-text)">72 hours, by March 4</text>
<text x="0" y="190" font-weight="500">Patients and HHS</text>
<text class="ax" x="0" y="238">HIPAA</text>
<bar x="440" y="168" width="1180" height="64" class="gray" />
<text x="458" y="286">60 days at the latest, by April 30</text>
<text x="0" y="372" font-weight="500">Bank and card brands</text>
<text class="ax" x="0" y="420">PCI DSS</text>
<path d="M440 376H1620" fill="none" stroke="var(--line)" stroke-width="4" stroke-dasharray="4 16" />
<circle cx="440" cy="376" r="13" fill="var(--text)" />
<text class="ax" x="440" y="434">The response plan starts, with no deadline for telling cardholders</text>
<path d="M440 0V376" fill="none" stroke="var(--text)" stroke-width="3" />
[phone]
svg h=520 w=760
<text x="0" y="34" font-weight="500" fill="var(--green-text)">Ireland&apos;s authority</text>
<text class="ax" x="760" y="34" text-anchor="end">GDPR</text>
<bar x="0" y="54" width="38" height="58" class="green" />
<text x="58" y="95" font-weight="500" fill="var(--green-text)">72 hours, by March 4</text>
<text x="0" y="190" font-weight="500">Patients and HHS</text>
<text class="ax" x="760" y="190" text-anchor="end">HIPAA</text>
<bar x="0" y="210" width="760" height="58" class="gray" />
<text x="0" y="312">60 days at the latest, by April 30</text>
<text x="0" y="406" font-weight="500">Bank and card brands</text>
<text class="ax" x="760" y="406" text-anchor="end">PCI DSS</text>
<path d="M0 446H760" fill="none" stroke="var(--line)" stroke-width="4" stroke-dasharray="4 16" />
<circle cx="13" cy="446" r="13" fill="var(--text)" />
<text class="ax" x="0" y="502">No deadline for telling cardholders</text>
```

**If someone knew sooner.** Suppose that on February 22, a billing clerk at Grizzly Health had noticed a stranger opening patients' records and told a manager, who was on vacation. HIPAA treats a covered entity as knowing what any of its workforce knows, other than the person who committed the breach, so the breach was discovered on February 22, and the last day to notify the patients would be April 23, a week earlier than the privacy office thinks. An auditor therefore asks who saw the problem first, not when the report reached the privacy office.

**If Ursa Cloud saw it first.** The vendor does not write to the patients. It tells Grizzly Health, which gives the notices. As a processor under the GDPR, Ursa must do so without undue delay, and as a business associate under HIPAA, without unreasonable delay and within 60 days of discovery.

<MultipleChoice id="MCQ-ISC-00369">

A stolen laptop holds the PHI of 2,000 members of Bear Co., a health insurer. The PHI is encrypted in a way that meets HHS's guidance, and the decryption key, kept elsewhere, is safe. Under the HIPAA Breach Notification Rule, what notice must Bear give?

- [o] No notice, because the PHI was not unsecured
  > The Breach Notification Rule applies only to unsecured PHI. Encryption that meets HHS's guidance, with the key kept safe, makes the PHI secured, so no notice is required.
- Notice to the members within 60 days of discovery
  > This would be the minimum if the PHI were unsecured. Encrypted PHI whose key is safe is not unsecured, so the rule's notices do not apply.
- Notice to the members and HHS within 60 days of discovery
  > If the PHI were unsecured, a breach affecting 500 or more people would require notice to the members and, at the same time, to HHS. Encryption removes that duty.
- Notice to the members and HHS within 72 hours of discovery
  > Seventy-two hours is the GDPR's deadline for notifying the supervisory authority. HIPAA has no 72-hour rule, and here no notice is due at all.

HIPAA's breach notices apply to unsecured PHI, meaning PHI not rendered unusable, unreadable, or indecipherable to unauthorized people under HHS's guidance. Encryption that meets that guidance, with the key kept separate and uncompromised, secures the PHI, so the theft of the laptop does not trigger notice to members, HHS, or the media. Had the data been unencrypted, the 2,000 members would have been notified within 60 days, with notice to HHS at the same time.

```drawing
id: FIG-ISC-00530
# Two things mean no notice for the stolen laptop
text: Questions in order. Is the data encrypted as HHS's guidance says? If no: Notify all 2,000 members. Is the key safe, away from the laptop? If no: Notify all 2,000 members. At the end: No notice.
fork
- Is the data encrypted as HHS's guidance says? | No > Notify all 2,000 members
- Is the key safe, away from the laptop? | No > Notify all 2,000 members
- (end) No notice
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00370">

Cub Billing Services handles patient payments for Grizzly Health, a U.S. hospital that offers telehealth consultations to patients in Ireland. Cub receives the patients' names, contact details, and visit information, and it processes their card payments, all under contracts with Grizzly Health and only on Grizzly Health's instructions. Under the GDPR and PCI DSS, what is Cub, respectively?

- Controller; merchant
  > Grizzly Health decides why and how the patients' data is processed and sells the services the cards pay for, so it is the controller and the merchant. Cub acts on its behalf.
- Business associate; service provider
  > Business associate is HIPAA's term for a vendor that handles PHI for a covered entity, and Cub may well be one. The GDPR's term for a vendor that processes data on a controller's behalf is processor.
- [o] Processor; service provider
  > Cub processes personal data on Grizzly Health's behalf, which makes it a processor, and it processes card payments for another business, which makes it a service provider under PCI DSS.
- Processor; merchant
  > Cub is a processor under the GDPR, but a merchant is the business that accepts cards for its own goods or services. Cub processes payments for Grizzly Health, so it is a service provider.

One vendor can carry a different label under each source. Under the GDPR, the organization that decides the purposes and means of processing is the controller, and a vendor that processes data on its behalf is a processor. Under PCI DSS, the business that accepts cards is the merchant, and a business that stores, processes, or transmits card data for it is a service provider. Under HIPAA, the same vendor would be a business associate of the hospital.

</MultipleChoice>

---

## Summary {/* #summary */}

| Source | Key Takeaway |
|---|---|
| HIPAA | Covered entities and business associates; TPO uses need no authorization; administrative, physical, and technical safeguards; breach notice within 60 days |
| GDPR | Reaches non-EU organizations that offer goods or services to, or monitor, people in the EU; six principles plus accountability; 72-hour breach notification |
| PCI DSS | v4.0.1; 12 requirements under 6 goals; protects cardholder data and sensitive authentication data; enforced by contract, not law |
| All three | One organization can be subject to all three, and one vendor can be a business associate, a processor, and a service provider at once |

The five frameworks in the blueprint (the NIST CSF and Privacy Framework, NIST SP 800-53, the CIS Controls, and COBIT 2019) are covered in [NIST, CIS, and COBIT Frameworks](./nist-cis-and-cobit.md).

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00039 */} **Bear Co.** is a health insurer. It contracts with a cloud provider to store member records, and the provider suffers a breach of unsecured PHI affecting 1,200 members. Which HIPAA rule applies, what notices are required, and what must the cloud provider do?

2. {/* #PRB-ISC-00040 */} **Kingfisher Industries**, a U.S. manufacturer with no European offices, sells products through its website to customers in France and Germany. It stores customer data with **Sloth Security**, a U.S. hosting company. Kingfisher's CEO says the GDPR cannot apply because the company has no presence in Europe. Is the CEO right? Which company is the controller and which is the processor? Which principle would stop Kingfisher from requiring customers' dates of birth to complete a purchase?

3. {/* #PRB-ISC-00041 */} **Panda Medical Group**, a physician practice that bills insurers electronically, receives four requests for patient information: (a) a specialist asks for a patient's records to treat the patient; (b) a drug maker offers to pay for a list of patients with diabetes so it can market a new drug to them; (c) the state health department asks for the reports of a communicable disease that state law requires; (d) the practice's billing company needs claim data to bill insurers. Which of these needs the patient's written authorization? Does the minimum necessary standard apply to (a)? Separately, **Cub Fitness** sells an app that records its users' heart rates for Cub Fitness's own service. Does HIPAA apply to Cub Fitness?

4. {/* #PRB-ISC-00042 */} **Bear Co.**'s HIPAA compliance officer lists five Security Rule measures: (a) an annual risk analysis; (b) badge readers on the server room door; (c) automatic logoff on workstations that display ePHI; (d) security training for all staff; (e) encryption of ePHI sent over the internet. Classify each as an administrative, physical, or technical safeguard.

5. {/* #PRB-ISC-00043 */} **Sun Bear Analytics**, based in Dublin, replaces customer names in its data with random codes and keeps the key that links codes to names in a separate system. (a) Is the coded data still personal data under the GDPR? (b) A customer asks for her data in a structured, machine-readable format so she can move it to a competitor. Which right is she using? (c) Another customer asks Sun Bear to delete his data because it is no longer needed for the purpose it was collected for. Which right is he using?

6. {/* #PRB-ISC-00044 */} **Kodiak Outfitters**, an online and in-store retailer, receives five findings from its PCI DSS assessor: (a) the database keeps each customer's card verification code, encrypted, to speed up repeat purchases; (b) the store's point-of-sale terminals still use the vendor's default passwords; (c) cashiers share one administrator account; (d) no one keeps or reviews logs of access to cardholder data; (e) no penetration test has been run in two years. Which of the 12 requirements does each finding relate to? Is (a) acceptable because the codes are encrypted? Kodiak's CFO adds that PCI DSS cannot be enforced because it is not a law. Is the CFO right?

7. {/* #PRB-ISC-00045 */} For each organization, state which of HIPAA, the GDPR, and PCI DSS apply: (a) a U.S. dental practice that bills insurers electronically, has no patients outside the United States, and accepts only cash and checks; (b) a U.S. online bookstore that accepts credit cards and does not sell to or monitor anyone in the EU; (c) a retailer established in Germany that accepts credit cards; (d) a U.S. company that hosts electronic health records for U.S. hospitals and has no EU customers or card payments.

:::tip[Answers]

1. The **Breach Notification Rule**. Bear Co. (a health plan, so a covered entity) must notify the affected members without unreasonable delay and no later than 60 days after discovery. Because the breach affects 500 or more individuals, it must notify HHS at the same time, and if more than 500 of the affected members live in one state or jurisdiction, it must also notify prominent media outlets there. The cloud provider is a **business associate**, so it must notify Bear Co. without unreasonable delay and within 60 days of discovering the breach.

2. The CEO is **wrong**. The GDPR applies to an organization outside the EU that offers goods or services to people in the EU, which Kingfisher does through its website. Kingfisher decides why and how the customer data is processed, so it is the **controller**; Sloth Security processes the data on Kingfisher's behalf, so it is a **processor**. The **data minimization** principle limits Kingfisher to data that is adequate, relevant, and necessary for the purpose. A shipping address is needed to deliver a product; a date of birth usually is not.

3. Only **(b)** needs written authorization: marketing, and especially marketing a third party pays for, is not a permitted use without it. Request (a) is **treatment**, (c) is a public health activity required by law, one of the **public interest and benefit** disclosures, and (d) is **payment**, made to a business associate under a business associate agreement. The minimum necessary standard does **not** apply to (a), because disclosures to a health care provider for treatment are an exception. HIPAA does **not** apply to Cub Fitness: it is not a health plan, a clearinghouse, or a provider that conducts standard electronic transactions, and it is not acting for one, so it is neither a covered entity nor a business associate. Other laws may still apply to the data it holds.

4. (a) **Administrative**: risk analysis is part of the security management process. (b) **Physical**: a facility access control. (c) **Technical**: automatic logoff is an access control on the system itself, even though it runs on a workstation. (d) **Administrative**: workforce training. (e) **Technical**: transmission security.

5. (a) **Yes.** Pseudonymized data is still personal data, because Sun Bear holds the additional information that links each code to a person. Pseudonymization reduces risk but does not take data outside the GDPR. (b) The right to **data portability**. (c) The right to **erasure**, often called the right to be forgotten. Sun Bear is established in the EU, so the GDPR applies to its processing wherever the processing takes place.

6. (a) **Requirement 3**, protect stored account data. It is **not** acceptable: the card verification code is sensitive authentication data, which may not be stored after the transaction is authorized, even encrypted. (b) **Requirement 2**, apply secure configurations to all system components. (c) **Requirement 8**, identify users and authenticate access, because a shared account means no one can tell which cashier did what. (d) **Requirement 10**, log and monitor all access to system components and cardholder data. (e) **Requirement 11**, test security of systems and networks regularly. The CFO is right that PCI DSS is not a law but **wrong** that it cannot be enforced: the card brands and the acquiring bank make compliance a condition of accepting cards, so it is enforced by contract.

7. (a) **HIPAA only**: the practice is a covered health care provider, but it has no EU patients and takes no cards. (b) **PCI DSS only**: it accepts cards, it is not a covered entity, and it neither offers goods or services to nor monitors people in the EU. (c) **The GDPR and PCI DSS**: it is established in the EU and accepts cards, and HIPAA does not reach a retailer. (d) **HIPAA**, as a **business associate**: it handles PHI on behalf of covered entities, so it must sign business associate agreements and is directly subject to parts of the HIPAA rules.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00371">

A physician at Grizzly Health, a hospital, discusses a patient's diagnosis with her in a semi-private room. The physician draws the curtain, speaks quietly, and shares no more than needed, but the patient in the next bed overhears. Under HIPAA, how should Grizzly Health treat what the roommate overheard?

- [o] As a permitted incidental disclosure, since reasonable safeguards were used
  > A disclosure incident to a permitted one, here the physician's talk with her own patient, is permitted when the covered entity used reasonable safeguards and limited the information to what was needed.
- As a breach, which Grizzly Health must report to the patient within 60 days
  > A breach is a use or disclosure that the Privacy Rule does not permit. An incidental disclosure despite reasonable safeguards is permitted, so there is nothing to report.
- As a disclosure that required the patient's written authorization
  > Authorization is needed only for uses and disclosures the rule does not otherwise permit. Talking with a patient about her own care is permitted, and so is what others overhear despite reasonable safeguards.
- As a permitted disclosure, because she had a chance to agree or object
  > She was given no such chance. The opportunity to agree or object covers disclosures such as a hospital directory listing or talking with family members involved in her care, not a roommate who overhears.

The Privacy Rule permits uses and disclosures incident to an otherwise permitted use or disclosure, such as being overheard despite reasonable safeguards. The physician's conversation with the patient about her own diagnosis is permitted, and drawing the curtain, speaking quietly, and sharing only what the discussion needed are reasonable safeguards. What the roommate overheard is therefore a permitted incidental disclosure. Because it is permitted, it is not a breach, and no authorization or notice is needed.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00372">

Panda Medical Group, a small physician practice that bills insurers electronically, keeps its patients' records in an electronic system. Its office manager asks which specific security products the HIPAA Security Rule requires a practice to buy, noting that Panda has 3,000 patients and a security budget of \$20,000 for the year. Which of the following statements best describes the Security Rule's approach?

- It requires every covered entity to buy the same specific products
  > The Security Rule sets standards, not a product list. Each covered entity decides how to meet them.
- It sets safeguards only for entities with 500 or more patients
  > No size threshold limits the Security Rule; it applies to every covered entity and business associate that holds ePHI. The 500 figure comes from the Breach Notification Rule's notice requirements.
- It leaves safeguards to Panda and does not require a risk analysis
  > The choice of safeguards is Panda's, but it starts from a risk analysis, which the rule requires as part of the security management process.
- [o] It lets Panda choose safeguards suited to its size and risks
  > The rule is flexible and risk-based: each covered entity picks safeguards that fit its size and risks, starting from a risk analysis.

The Security Rule requires administrative, physical, and technical safeguards that protect the confidentiality, integrity, and availability of ePHI, but it does not prescribe particular products. It is flexible and risk-based: each covered entity, large or small, chooses safeguards suited to its size and risks, starting from a risk analysis. Panda's patient count and budget bear on which safeguards are reasonable for it, not on whether the rule applies.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00373">

Bear Co., a health insurer, mistakenly mails the benefit statements of 620 members, 540 in Ohio and 80 in Kentucky, to other members, who open and read them. Its risk assessment cannot show a low probability of compromise. Under the HIPAA Breach Notification Rule, whom must Bear notify?

- No one, because the disclosures were unintentional
  > The exception for unintentional access covers a workforce member acting in good faith within the scope of his or her authority, with nothing going further. Mailing PHI to other members is an impermissible disclosure outside Bear, presumed to be a breach.
- The members and HHS only
  > HHS is notified at the same time as the members because 500 or more people are affected, but this misses the media notice that more than 500 affected residents of one state require.
- [o] The members, HHS, and prominent media outlets in Ohio
  > More than 500 Ohio residents are affected, so media notice is required there, and 620 affected members in all call for notice to HHS at the same time as the members.
- The members, HHS, and prominent media outlets in both states
  > Media notice is required only in a state or jurisdiction where more than 500 residents are affected. Kentucky's 80 fall well short.

An impermissible disclosure is presumed to be a breach unless a risk assessment shows a low probability of compromise, and Bear's cannot. No exception applies: the letters went to people outside Bear's workforce, and they were opened and read. Bear must notify all 620 members without unreasonable delay and within 60 days of discovery. Because 500 or more people are affected, it notifies HHS at the same time. Because more than 500 residents of Ohio are affected, it also notifies prominent media outlets serving Ohio. Kentucky, with 80, needs no media notice.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00374">

Sun Bear Analytics, based in Dublin, still mails invoices to a customer's old address three months after she reported her new one. It uses addresses only for invoices and deletes them two years after an account closes. Under the GDPR, which principle has it violated, and which right lets her have the record fixed, respectively?

- [o] Accuracy; rectification
  > Accuracy requires personal data to be kept accurate and up to date, and the right to rectification lets her require the correction without undue delay.
- Accuracy; erasure
  > Accuracy is the principle at stake, but erasure would delete her data. She wants it corrected, which is rectification.
- Data minimization; rectification
  > Sun Bear collected only the address it needs to send invoices. The problem is that the address is out of date, not that too much was collected.
- Storage limitation; restriction of processing
  > Sun Bear's two-year deletion rule meets storage limitation, which is not the problem here. Restriction pauses processing; it does not correct the record.

The GDPR's accuracy principle requires personal data to be accurate and kept up to date, with inaccurate data corrected or erased without delay. Sun Bear knew her address had changed and did not update it, so it failed that principle. The data subject's tool for fixing the record is the right to rectification. Data minimization and storage limitation concern how much data is collected and how long it is kept, and Sun Bear's practices on both are sound.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00375">

Sun Bear Analytics, based in Dublin, checks payment details to block fraud on its marketplace. No law requires this, customers have not been asked for consent, and Sun Bear has concluded that their interests do not override its own. Which of the following lawful bases under the GDPR best supports the checks?

- The data subject's consent
  > Sun Bear has not asked for consent, and it does not need to when another basis fits.
- Compliance with a legal obligation
  > This basis needs a law that requires the processing. No law requires Sun Bear to run these checks.
- A task carried out in the public interest
  > This basis covers tasks carried out in the public interest or under official authority. Protecting its own marketplace from fraud is Sun Bear's own interest.
- [o] The controller's legitimate interests
  > Preventing fraud is a legitimate interest, and Sun Bear has weighed it against its customers' interests and rights and found that theirs do not override it.

Article 6 lists six lawful bases: consent, performance of a contract, legal obligation, vital interests, public interest, and legitimate interests. The legitimate interests basis applies when processing is necessary for the legitimate interests of the controller or a third party, unless the data subject's interests or rights override them. Preventing fraud on its marketplace is Sun Bear's legitimate interest, and no law requires the checks, Sun Bear has not sought consent, and it is not performing a public task.

```drawing
id: FIG-ISC-00531
# The basis that is left when no other one fits
text: Questions in order. Have the customers consented? If yes: Consent. Does a law require the checks? If yes: Legal obligation. Do the customers' interests come first? If yes: No basis: stop the checks. At the end: Sun Bear's legitimate interests.
fork
- Have the customers consented? | Yes > Consent
- Does a law require the checks? | Yes > Legal obligation
- Do the customers' interests come first? | Yes > No basis: stop the checks
- (end) Sun Bear's legitimate interests
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00376">

Sun Bear Analytics, based in Dublin, holds personal data about its 120 employees. Which of the following is a special category of personal data under the GDPR?

- Bank account numbers used to pay their monthly salaries
  > Financial data is sensitive in everyday terms, but the GDPR does not list it as a special category. It is ordinary personal data.
- [o] Fingerprint templates that identify staff at the door
  > Biometric data processed to identify a person uniquely is a special category, which may be processed only under narrow conditions.
- Home addresses and personal mobile phone numbers
  > Contact details are personal data, but they are not a special category.
- Annual salaries and the ratings from performance reviews
  > Pay and performance data are personal data that an employer must protect, but they are not among the special categories.

The GDPR gives special protection to certain sensitive data: health data, genetic data, biometric data used to identify a person, racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, and sex life or sexual orientation. Such data may be processed only under narrow conditions. Fingerprint templates used to identify employees are biometric data of that kind. Bank details, contact details, and pay and performance data are ordinary personal data: protected, but not a special category.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00377">

Visitors to the website of Sun Bear Analytics, based in Dublin, agree to marketing emails by ticking an empty box next to a short, clear description. To stop the emails, they must mail a signed letter. Which of the following GDPR conditions for valid consent does this practice fail?

- It must be freely given, without a penalty for refusing
  > Nothing here penalizes a visitor who leaves the box empty. Giving consent is free; withdrawing it is the problem.
- It must be specific and informed about its purpose
  > The box sits beside a short, clear description of the emails, so visitors know what they are agreeing to.
- It must be an unambiguous indication of agreement
  > Ticking an empty box is a clear act of agreement. A box that was ticked in advance would not be.
- [o] It must be as easy to withdraw as to give
  > Consent is given with one click but can be withdrawn only by a signed letter, so withdrawing it is far harder than giving it.

Under the GDPR, consent must be freely given, specific, informed, and unambiguous, and it must be as easy to withdraw as to give. Sun Bear's sign-up meets the first conditions: the box starts empty, and the description is clear. But a visitor consents with one click and can withdraw only by mailing a signed letter, so the consent fails the withdrawal condition. Sun Bear should offer an equally easy way out, such as an unsubscribe link in each email.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00378">

On Tuesday at 2:00 p.m., Grizzly Health, a U.S. hospital that bills insurers electronically, confirms that an attacker read 60 Irish patients' unencrypted diagnoses, which puts them at high risk. It markets telehealth in Ireland, whose supervisory authority is the Data Protection Commission, but has no establishment in the EU. Under the GDPR, which notices must it give?

- The patients within 60 days of discovery, and the Commission at the same time
  > This is HIPAA's pattern for a large breach, with notice to HHS at the same time as the individuals. The GDPR sets its own deadlines.
- The Commission within 72 hours, and no notice to the patients
  > The Commission must be told within 72 hours, but a breach that puts the patients at high risk also requires telling them.
- [o] The Commission within 72 hours, and the patients without undue delay
  > The controller notifies the supervisory authority within 72 hours of becoming aware of the breach and, because the risk is high, the patients without undue delay.
- The Commission within 72 hours, and the patients within 60 days
  > Sixty days is HIPAA's outer limit for notifying individuals. The GDPR requires telling data subjects at high risk without undue delay.

The GDPR reaches Grizzly Health because it offers its telehealth service to people in the EU, and for the Irish patients' data it is the controller. A controller must notify the supervisory authority within 72 hours of becoming aware of a personal data breach, unless the breach is unlikely to result in a risk to individuals: here, by 2:00 p.m. on Friday. When the breach is likely to result in a high risk, as exposed diagnoses are, it must also tell the affected individuals without undue delay. Because Grizzly Health bills insurers electronically, it is also a HIPAA covered entity, so HIPAA's breach notices, to the patients no later than 60 days after discovery, apply separately and do not replace either GDPR notice.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00379">

Cub Payments runs a payment gateway. It receives card numbers from online merchants' checkout pages and passes them to the merchants' acquiring banks for authorization, but it never stores them. Cub sells nothing to cardholders itself. Is Cub subject to PCI DSS?

- [o] Yes, because it transmits account data for merchants
  > PCI DSS applies to every entity that stores, processes, or transmits account data. Passing card numbers to acquirers is transmitting them, so Cub must comply as a service provider.
- No, because it never stores account data
  > Storage is only one of three activities that bring an entity within PCI DSS. Processing or transmitting account data is enough.
- No, because it does not accept cards for its own sales
  > PCI DSS reaches service providers that handle account data for others, not only merchants that accept cards.
- No, because its merchants are responsible for the card data
  > Merchants remain responsible for their own compliance, but a service provider that handles their account data must meet PCI DSS too.

PCI DSS applies to every entity that stores, processes, or transmits account data, including merchants, processors, acquirers, issuers, and service providers, and to any system that could affect the security of that data. A gateway that passes card numbers from checkout pages to acquirers transmits account data, so Cub is in scope as a service provider even though it stores nothing and sells nothing to cardholders. Its merchants, in turn, must manage Cub as a third-party service provider.

```drawing
id: FIG-ISC-00532
# The numbers only pass through, and that is enough
text: A timeline. Merchant's checkout page: Takes the card number. Cub Payments: Passes it on, keeps nothing. Acquiring bank: Authorizes the sale. A period: Transmits: in scope.
timeline 0..2
- 0 w=420 Merchant's checkout page ;; Takes the card number
- 1 w=420 __Cub Payments__ ;; Passes it on, keeps nothing
- 2 w=420 Acquiring bank ;; Authorizes the sale
- span green 0.6..1.4 Transmits: in scope
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00380">

Kodiak Outfitters gives every employee in its warehouse a user account on the server that stores customers' encrypted card numbers. Each account has its own user ID and requires multi-factor authentication, but no warehouse job requires access to the server. Which of the following PCI DSS requirements does this practice fail?

- Requirement 3, protect stored account data
  > The card numbers are encrypted. The problem is who can reach the server, not how the stored data is protected.
- [o] Requirement 7, restrict access by business need to know
  > Requirement 7 limits access to system components and cardholder data to people whose jobs need it. The warehouse staff have no such need.
- Requirement 8, identify users and authenticate access
  > Each user has a unique ID and multi-factor authentication, so identification and authentication are in place. Requirement 8 confirms who a user is; it does not decide what the user may reach.
- Requirement 9, restrict physical access to cardholder data
  > The accounts give logical access to a server. Requirement 9 covers physical access, such as entry to the room where the server sits.

PCI DSS separates two access questions. Requirement 8 asks who a user is, through unique IDs and strong authentication, which Kodiak has. Requirement 7 asks what a user may reach: access to system components and cardholder data is restricted to those whose jobs need it. Giving warehouse staff accounts on the server that stores card numbers fails Requirement 7, however strong their authentication.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00381">

Grizzly Health, a U.S. hospital that bills insurers electronically, uses Ursa Cloud to host its patient portal, which holds patients' records, and the payment page where patients pay copays by credit card. Ursa gives Grizzly Health a current Attestation of Compliance. Under HIPAA and PCI DSS, respectively, what agreement must Grizzly Health have with Ursa?

- A business associate agreement; none, since Ursa is compliant
  > A business associate agreement is right for HIPAA, but Ursa's compliance does not remove the need for a written agreement under Requirement 12.8.
- [o] A business associate agreement; a service provider agreement
  > Ursa maintains PHI for a covered entity, so it is a business associate. It hosts the payment page, so it is a third-party service provider that must acknowledge its responsibility for the account data in a written agreement, which Requirement 12.8 calls for.
- A data use agreement; a service provider agreement
  > A data use agreement governs the disclosure of a limited data set. A vendor that maintains PHI for a covered entity needs a business associate agreement.
- A GDPR processor contract; a business associate agreement
  > A processor contract is the GDPR's agreement between a controller and a processor, and a business associate agreement is HIPAA's. Neither is the written agreement PCI DSS calls for with a service provider.

One vendor needs a different agreement under each source. Under HIPAA, Ursa maintains PHI on Grizzly Health's behalf, so it is a business associate, and Grizzly Health must have a business associate agreement with it. Under PCI DSS, Ursa is a third-party service provider that hosts the payment page, so Requirement 12.8 calls for a written agreement in which Ursa acknowledges its responsibility for the security of the account data. Ursa's Attestation of Compliance is evidence Grizzly Health uses to monitor Ursa's compliance each year, not a substitute for the agreement.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00382">

An attacker's script on Kodiak Outfitters' online payment page copied about 3,000 customers' card numbers. Kodiak is not a HIPAA covered entity and offers nothing to people in the EU. Under PCI DSS v4.0.1, what notice does Kodiak's response to the incident call for?

- Give no notice, because PCI DSS is enforced only by contract
  > PCI DSS is enforced by contract, but the contract binds Kodiak to it, and Requirement 12.10.1 calls for an incident response plan that includes notifying the acquirer and the card brands.
- Notify each affected cardholder within 60 days of discovery
  > Sixty days is HIPAA's deadline for notifying individuals. PCI DSS sets no deadline for telling cardholders.
- [o] Notify its acquirer and the card brands under its plan
  > Requirement 12.10.1 calls for an incident response plan that includes notifying the payment brands and the acquirer, so Kodiak activates its plan and reports to them.
- Notify the PCI Security Standards Council within 72 hours
  > Seventy-two hours is the GDPR's deadline for notifying a supervisory authority. The Council publishes the standard; incident reports go to the acquirer and the card brands.

PCI DSS has no breach notice rule with a deadline for telling cardholders. Requirement 12.10.1 instead requires an incident response plan, ready to be activated, that includes notifying the payment brands and the acquirer. Kodiak activates its plan and reports to its acquiring bank and the card brands. Other laws may require notice to the customers, but PCI DSS itself does not. The planted script also points to a gap under Requirement 6, which includes managing the scripts that run on payment pages.

</MultipleChoice>
