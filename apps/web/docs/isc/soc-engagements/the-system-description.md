---
uid: isc-the-system-description
description: "What a SOC 1 or SOC 2 system description must contain, and how its criteria work. Free ISC chapter with practice questions."
---

# The System Description

<Picture name="soc-trust-boundary" />

Every SOC 1® and SOC 2® report contains a long section written by the service organization, not the service auditor: the **description of the system**. It is the part of the report most users read. It tells a customer what the service is, what the provider promises, who can reach the data, which vendors take part, and which controls the customer must perform itself. It also sets the scope of the engagement, because the opinion on controls covers the controls the description states. A description that leaves out a vendor or a component quietly shrinks what the report covers, so the description is itself a subject of the opinion, and the service auditor compares it with its criteria one criterion at a time.

The ISC blueprint tests the description at two skill levels:

- **Remembering and Understanding:** "Explain the purpose and common sections of a system description subject to SOC 1® or SOC 2® engagements."
- **Application:** "Obtain an understanding of the system addressed by a SOC 2® engagement, including the clear identification of the boundaries of the system as defined by the service organization."

This chapter covers what the description is and who relies on it, its common sections, the SOC 1® description criteria, and the nine SOC 2® description criteria. It then shows how the service auditor understands the system and its boundaries, with a worked example for **Bear Co.** That understanding is what the service auditor measures management's draft against. A third blueprint task, preparing a comparison of management's description with the criteria, is the subject of [Evaluating the System Description](./evaluating-the-system-description.md), which shows how the comparison is prepared and judged and works a case comparing **Polar Inc.**'s draft SOC 2® description with the criteria, followed by a shorter SOC 1® comparison. The parties and subservice organizations are introduced in [Planning and Performing SOC Engagements](./planning-and-performing-soc-engagements.md), and the report wording is in [Reporting on SOC Engagements](./reporting-on-soc-engagements.md).

---

## What the Description Is and Who Relies on It {/* #what-the-description-is-and-who-relies-on-it */}

<Picture name="audit" />

The description is management's account of the system: the services, the infrastructure, software, people, procedures, and data that provide them, and the controls over them. **Service organization management** prepares it as the responsible party, and the **service auditor** evaluates it. The service auditor may answer management's questions, such as whether a vendor is a subservice organization, but should not draft the description: that would mean assuming a management responsibility and then evaluating its own work, which threatens independence.

**User entities** read the description to understand the service, the risks it creates for them, and the complementary user entity controls (CUECs) they must perform. **User auditors** use a SOC 1® description to understand the part of a client's information system that runs at the service organization, as the auditing standards for service organizations require. **Other specified parties** of a SOC 2® report, such as business partners, prospective customers, and regulators, use it to judge the risks of dealing with the service organization. For all of them the description sets the scope, since the opinions on design and operating effectiveness cover the controls it states. It is also a subject matter of its own: an unmodified opinion on the description says nothing about whether the controls work.

| Feature | SOC 1® | SOC 2® |
|---|---|---|
| **Criteria for the description** | The criteria in management's assertion, which must include at least the minimum elements required by the SOC 1® attestation standards | DC section 200, the 2018 description criteria (DC1-DC9), with implementation guidance revised in 2022 |
| **Opinion wording** | The description is **fairly presented** | The description is **presented in accordance with the description criteria** |
| **Built around** | Control objectives that management specifies | Service commitments and system requirements, measured with the Trust Services Criteria |
| **Content only it requires** | Classes of transactions, the records behind them, and the reports prepared for user entities | Principal commitments and requirements, the five system components, system incidents, and criteria that are not relevant |

The 2022 revision of DC section 200 changed only the implementation guidance, not the nine criteria. The AICPA's late-2026 proposals to revise the criteria are not in effect, so study the 2018 criteria.

```drawing
# SOC 1 (8 minimum elements) vs. SOC 2 (DC1-DC9): what overlaps and what differs
text: Three columns compare SOC 1 and SOC 2 system description criteria. Left column, SOC 1 only: opinion says "fairly presented"; management selects criteria (minimum 8 elements) stated in its assertion; built around management-specified control objectives whose reasonableness the auditor judges; uniquely covers classes of transactions, accounting records, user entity reports, and significant non-transaction events. Center column, shared by both: services provided, automated and manual procedures, implemented controls, CUECs, subservice organizations and carve-out or inclusive presentation, control environment and monitoring, and Type 2 changes during the period. Right column, SOC 2 only: opinion says "presented in accordance with DC section 200"; uses published AICPA criteria DC1 through DC9; built around service commitments and system requirements measured against the Trust Services Criteria; uniquely requires principal commitments (DC2), the five system components (DC3), system incidents (DC4), and criteria not relevant (DC8).
svg h=620 w=1640
<rect x="10" y="10" width="520" height="596" rx="12" fill="var(--track)" />
<text x="34" y="58" font-weight="600">SOC 1 only (8 elements)</text>
<line x1="34" y1="80" x2="506" y2="80" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="34" y="124" font-weight="600">Opinion wording</text>
<text class="ax sm" x="34" y="160">"Fairly presented"</text>
<text class="sm" x="34" y="214" font-weight="600">Criteria source</text>
<text class="ax sm" x="34" y="250">Management's assertion</text>
<text class="ax sm" x="34" y="286">(8-element minimum floor)</text>
<text class="sm" x="34" y="340" font-weight="600">Built around</text>
<text class="ax sm" x="34" y="376">Control objectives (auditor</text>
<text class="ax sm" x="34" y="412">judges reasonableness)</text>
<text class="sm" x="34" y="466" font-weight="600">Unique content</text>
<text class="ax sm" x="34" y="502">Transaction classes, records,</text>
<text class="ax sm" x="34" y="538">user reports, non-transaction</text>
<text class="ax sm" x="34" y="574">events (item 4)</text>
<rect x="560" y="10" width="520" height="596" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="2" />
<text x="584" y="58" font-weight="600" fill="var(--on-tint)">Shared by both reports</text>
<line x1="584" y1="80" x2="1056" y2="80" stroke="var(--green)" stroke-width="2" />
<text class="sm" x="584" y="126">1. Types of services provided</text>
<text class="sm" x="584" y="176">2. Automated &amp; manual steps</text>
<text class="sm" x="584" y="226">3. Implemented controls only</text>
<text class="sm" x="584" y="276">4. CUECs at user entities</text>
<text class="sm" x="584" y="326">5. Subservice orgs &amp; method</text>
<text class="ax sm" x="584" y="366">(carve-out CSOCs or inclusive)</text>
<text class="sm" x="584" y="420">6. Control env. &amp; monitoring</text>
<text class="sm" x="584" y="470">7. Changes in period (Type 2)</text>
<text class="ax sm" x="584" y="538">Prepared by management;</text>
<text class="ax sm" x="584" y="580">subject to auditor's opinion</text>
<rect x="1110" y="10" width="520" height="596" rx="12" fill="var(--track)" />
<text x="1134" y="58" font-weight="600">SOC 2 only (DC1-DC9)</text>
<line x1="1134" y1="80" x2="1606" y2="80" stroke="var(--line)" stroke-width="2" />
<text class="sm" x="1134" y="124" font-weight="600">Opinion wording</text>
<text class="ax sm" x="1134" y="160">"In accordance with DC 200"</text>
<text class="sm" x="1134" y="214" font-weight="600">Criteria source</text>
<text class="ax sm" x="1134" y="250">Published AICPA DC 200</text>
<text class="ax sm" x="1134" y="286">(DC1-DC9; 2018 / 2022)</text>
<text class="sm" x="1134" y="340" font-weight="600">Built around</text>
<text class="ax sm" x="1134" y="376">Service commitments &amp;</text>
<text class="ax sm" x="1134" y="412">system requirements (TSC)</text>
<text class="sm" x="1134" y="466" font-weight="600">Unique content</text>
<text class="ax sm" x="1134" y="502">Commitments (DC2), 5 system</text>
<text class="ax sm" x="1134" y="538">components (DC3), incidents</text>
<text class="ax sm" x="1134" y="574">(DC4), not relevant (DC8)</text>
[phone]
svg h=880
<rect x="8" y="8" width="804" height="270" rx="10" fill="var(--track)" />
<text x="30" y="54" font-weight="600">SOC 1 only (8 minimum elements)</text>
<text class="ax sm" x="30" y="98">Opinion: "fairly presented" (assertion criteria)</text>
<text class="ax sm" x="30" y="140">Built on management-specified control objectives</text>
<text class="ax sm" x="30" y="182">Unique: transaction classes, accounting records,</text>
<text class="ax sm" x="30" y="220">user reports, non-transaction events (item 4)</text>
<text class="ax sm" x="30" y="258">Auditor evaluates objective reasonableness</text>
<rect x="8" y="302" width="804" height="276" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="2" />
<text x="30" y="348" font-weight="600" fill="var(--on-tint)">Shared by both SOC 1 and SOC 2</text>
<text x="30" y="396">1. Services, procedures &amp; controls</text>
<text x="30" y="440">2. CUECs &amp; subservice orgs (CSOCs)</text>
<text x="30" y="484">3. Control environment, risk &amp; monitoring</text>
<text x="30" y="528">4. Significant changes during period (Type 2)</text>
<rect x="8" y="602" width="804" height="266" rx="10" fill="var(--track)" />
<text x="30" y="648" font-weight="600">SOC 2 only (AICPA DC1-DC9)</text>
<text class="ax sm" x="30" y="692">Opinion: "in accordance with DC 200"</text>
<text class="ax sm" x="30" y="734">Built on service commitments &amp; requirements</text>
<text class="ax sm" x="30" y="776">Unique: commitments (DC2), 5 components (DC3),</text>
<text class="ax sm" x="30" y="814">system incidents (DC4), not relevant (DC8)</text>
```

<MultipleChoice id="MCQ-ISC-00661">

Polar Inc. is having its first SOC 2® Type 2 examination. Which of the following statements about the description of Polar Inc.'s system in the report is accurate?

- The service auditor prepares it as part of its examination report
  > The description is management's account of its own system. A service auditor that drafted it would be assuming a management responsibility and then evaluating its own work.
- [o] Management prepares it, and the service auditor's opinion covers it
  > Management prepares the description as the responsible party, and the service auditor gives an opinion on whether it is presented in accordance with the description criteria, alongside the opinions on the controls.
- It is other information that the service auditor's opinion does not cover
  > Other information, such as management's responses to exceptions, sits in an optional separate section. The description is a subject matter of the opinion.
- It is limited to the controls that the service auditor chose to test
  > The description sets out the whole system: services, commitments, components, incidents, controls, CUECs, and subservice organizations. The service auditor tests the controls the description states, not the other way around.

The description is written by service organization management, not the service auditor, and has its own section of the report. It tells users about the service and what they must do themselves, and it sets the scope of the opinions on design and operating effectiveness, which cover the controls it states. It is also a subject matter of the opinion in its own right: in a SOC 2® report, the service auditor reports on whether it is presented in accordance with the description criteria in DC section 200. The service auditor may answer management's questions but should not draft it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00662">

Bear Co. is preparing two descriptions of its payroll system for the same period: one for a SOC 1® Type 2 examination and one for a SOC 2® Type 2 examination covering security. Which of the following disclosures must the SOC 2® description include that the minimum criteria the attestation standards set for a SOC 1® description do not require?

- The complementary user entity controls the system's design assumes
  > Both kinds of description list CUECs: the SOC 1® attestation standards include them with the control objectives and controls, and the SOC 2® description criteria in DC6.
- The subservice organizations used and the method used to present them
  > Both require it: the SOC 1® attestation standards ask for the services a subservice organization performs and whether the carve-out or inclusive method is used, and DC7 does the same for SOC 2®.
- [o] System incidents that occurred during the period
  > Disclosure of system incidents is a SOC 2® requirement (DC4) with no counterpart in the minimum SOC 1® criteria, which are built around control objectives rather than commitments.
- Relevant details of significant changes to the system during the period
  > A Type 2 description must include relevant details of changes during the period under both SOC 1® standards and DC9.

The two sets of criteria overlap: both ask for the services, the procedures, the controls, CUECs, subservice organizations and the method used to present them, and, in a Type 2 description, changes during the period. Some content only a SOC 2® description requires, because it is built around service commitments and system requirements: the principal commitments and requirements (DC2), the five system components (DC3), system incidents (DC4), and criteria that are not relevant (DC8). A SOC 1® description instead covers classes of transactions, the records behind them, and the reports prepared for user entities.

</MultipleChoice>

---

## Common Sections of a Description {/* #common-sections-of-a-description */}

<Picture name="report" />

No format is prescribed. Management may organize the description by the components of internal control, by the components of the system, or by a framework, as long as every required disclosure appears somewhere. In practice it is Section III of the report (see [Form and Content of SOC 1® and SOC 2® Reports](./reporting-on-soc-engagements.md#form-and-content-of-soc-1-and-soc-2-reports)) and follows a familiar order:

| Typical Section | SOC 1® (minimum elements below) | SOC 2® (DC 200) |
|---|---|---|
| Overview of the services in scope | Item 1 | DC1 |
| Service commitments and system requirements | None; control objectives play this role | DC2 |
| System components and boundaries | Not named; items 2 and 3 cover procedures and records | DC3 |
| How transactions or service activities flow | Items 2 to 5 | DC3 (procedures) |
| Control environment, risk assessment, information and communication, monitoring | Item 8 | DC5 and the introduction to DC 200 |
| Control objectives or criteria, and the related controls | Item 7 | DC5 |
| Subservice organizations | Items 6 and 7 | DC7 |
| Complementary user entity controls | Item 7 | DC6 |
| System incidents | None | DC4 |
| Criteria that are not relevant | None | DC8 |
| Changes during the period (Type 2) | Required | DC9 |

The controls are often listed in a table in Section IV, beside the service auditor's tests; when the description refers to that table, the table is part of the description. The detail must explain the risks without handing an attacker a map, and a process that does not matter to users, such as invoicing them, can be left out.

<MultipleChoice id="MCQ-ISC-00663">

Polar Inc.'s SOC 2® description states, in its section on controls, that "the controls that address each applicable criterion are listed in Section IV." Section IV is a table showing each criterion, Polar's related control, and the service auditor's tests and results. How should the list of Polar's controls in Section IV be treated?

- [o] As part of the description, which the opinion on the description covers
  > When the description refers to controls presented in Section IV, that presentation of the controls is part of the description, and the service auditor evaluates it against the description criteria.
- As the service auditor's information, since it appears beside the tests
  > The tests and results are the service auditor's, but the controls are management's. Placing them in the same table does not change who is responsible for them.
- As other information that the service auditor reads but does not opine on
  > Other information is management's information outside the description, such as responses to exceptions. Controls that the description refers to are part of it.
- As part of management's assertion, since management prepared the list
  > The assertion is a separate statement about the description and the controls. The controls themselves are presented in the description.

No format is prescribed for the description, and the controls are often listed in a table in Section IV beside the service auditor's tests, so that they are not repeated. When the description refers to that table, the controls in it are part of the description: management is responsible for them, and they are subject to the opinion on the description. The tests and results in the same table remain the service auditor's.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00664">

Bear Co.'s prior SOC 2® descriptions followed the order of the description criteria, DC1 through DC9. This year management wants to organize the description by the components of internal control instead, placing the commitments, incidents, CUECs, and subservice organization disclosures where they fit. How should the service auditor view this change?

- As a misstatement, since the order of DC1 to DC9 is required
  > DC section 200 does not prescribe a format or an order. The criteria say what the description must disclose, not where.
- As acceptable only if the service auditor reorganizes the final draft
  > The service auditor does not draft or rearrange the description; doing so would make it the author of what it reports on.
- As a change in presentation that requires a qualified opinion
  > A new format is not a misstatement. The opinion depends on whether the content meets the criteria.
- [o] As acceptable if every required disclosure still appears
  > Management may organize the description by the components of internal control, by the components of the system, or by a framework, provided it includes everything the criteria require.

The description criteria say what a description must disclose, not how it is organized. Management may follow the order of the criteria, the components of internal control, the components of the system, or a framework, as long as every required disclosure appears somewhere and the description is otherwise presented in accordance with the criteria. The service auditor's comparison simply maps each criterion to the passage that answers it, wherever that passage sits.

</MultipleChoice>

---

## The SOC 1® Description Criteria {/* #the-soc-1-criteria-in-at-c-section-320 */}

<Picture name="exhibits" />

In SOC 1® management chooses the criteria for its description and states them in its assertion, but the SOC 1® attestation standards set a floor. The criteria are suitable only if they include, at a minimum, whether the description presents how the system was designed and implemented, including, if applicable:

1. The types of services provided, including, as appropriate, the classes of transactions processed.
2. The procedures, automated and manual, by which services are provided, including how transactions are initiated, authorized, recorded, processed, corrected as necessary, and transferred to the reports prepared for user entities.
3. The information used in performing those procedures, including the related accounting records and supporting information.
4. How the system captures and addresses significant events and conditions other than transactions.
5. The process used to prepare reports and other information for user entities.
6. Services performed by a subservice organization, if any, and whether the carve-out or the inclusive method is used.
7. The specified control objectives and the controls designed to achieve them, including, as applicable, CUECs and complementary subservice organization controls (CSOCs).
8. Other aspects of the control environment, risk assessment process, information and communications, control activities, and monitoring activities relevant to the services.

A Type 2 description must also include relevant details of changes during the period, and every description must not omit or distort information relevant to the system, though it serves the common needs of a broad range of users and need not include every detail one user might want.

In evaluating fair presentation, the SOC 1® attestation standards point the service auditor to four matters: whether the **control objectives are reasonable** in the circumstances, whether the **controls were implemented**, whether CUECs and CSOCs are **adequately described**, and whether a subservice organization's services and the method used are adequately described. The first has no SOC 2® counterpart: because management writes its own control objectives, the service auditor asks whether they cover the services that affect user entities' financial statements, while in SOC 2® the criteria are fixed.

<MultipleChoice id="MCQ-ISC-00665">

In a SOC 1® examination, the attestation standards direct the service auditor to evaluate several matters in deciding whether management's description is fairly presented. Which of those matters has no counterpart in a SOC 2® examination?

- Whether the controls stated in the description were implemented
  > A SOC 2® description must also present only controls actually implemented. A description that presents a control nobody performs is not presented in accordance with the description criteria.
- Whether complementary user entity controls are adequately described
  > SOC 2® has the same requirement in description criterion DC6, which asks for the CUECs the system's design assumes.
- Whether a subservice organization's services are adequately described
  > SOC 2® has the same requirement in description criterion DC7, under either the inclusive or the carve-out method.
- [o] Whether the control objectives are reasonable in the circumstances
  > In SOC 1® management writes its own control objectives, so the service auditor must judge whether they cover the services that matter to user entities' financial reporting. In SOC 2® the trust services criteria are set by the AICPA.

The SOC 1® attestation standards point the service auditor to four matters in evaluating fair presentation: whether the control objectives are reasonable in the circumstances, whether the controls were implemented, whether CUECs and CSOCs are adequately described, and whether a subservice organization's services and the method used to present it are adequately described. The last three have direct counterparts in the SOC 2® description criteria. The first exists only because SOC 1® criteria are built on objectives management writes itself: a payroll processor that also files its clients' payroll taxes but states no objective for that service has an incomplete set.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00666">

Bear Co. prepares a custom labor-cost report for one payroll client, Grizzly Inc., whose auditor asks Bear Co. to explain it in detail in its SOC 1® Type 2 description. The description already covers the standard reports prepared for all clients. Must it include the custom report?

- Yes, because the description must cover every report prepared for user entities
  > The SOC 1® attestation standards ask for the process used to prepare reports for user entities, described for the common needs of users. It does not require every report prepared for a single client.
- [o] No, because it serves the common needs of a broad range of users
  > A SOC 1® description is prepared for the common needs of a broad range of user entities and their auditors, so it need not include every aspect that one user entity or its auditor may consider important.
- Yes, because Grizzly Inc.'s auditor is one of the report's intended users
  > User auditors are intended users, but the description serves all of them together. One user auditor's request does not set its content.
- No, because a SOC 1® description never describes reports for user entities
  > The process used to prepare reports and other information for user entities is one of the minimum SOC 1® description elements, so Bear Co.'s standard reports belong in the description.

The SOC 1® attestation standards require the description to include the minimum elements they list, among them the process used to prepare reports for user entities, and not to omit or distort information relevant to the system. It also recognizes that the description is prepared to meet the common needs of a broad range of user entities and their auditors, and so may not include every aspect of the system that each user entity and its auditor may consider important in its own environment. Grizzly's auditor can learn more about the custom report in other ways, such as through Grizzly itself.

</MultipleChoice>

### Transactions, Errors, and Other Events {/* #transactions-errors-and-other-events */}

<Picture name="checklist" />

Two of those minimum SOC 1® elements are easy to read past, and drafts often fall short on them. Item 2 follows each class of transactions through its whole life: initiated, authorized, recorded, processed, corrected as necessary, and transferred to the reports prepared for user entities. "Corrected as necessary" means the description also explains what happens when something goes wrong: how the system rejects or suspends an input that fails an edit check, who investigates it, and how the corrected item is resubmitted. A description that traces only the clean path leaves out the procedures that matter most to user auditors, because errors are where misstatements begin.

Item 4 reaches beyond transactions altogether. Some amounts in user entities' financial statements come from events and conditions that the system captures on its own, with no transaction from the user entity behind them, such as interest that accrues each day or a rate that changes when an index moves. The description explains how the system captures each significant event or condition and how the result reaches the user entities' records and reports.

**Example:** **Kodiak Corp.** services mortgage loans for community banks. Borrowers' payments are transactions, so under item 2 the description follows them from the lockbox to the banks' monthly loan reports, including how a payment that cannot be matched to a loan is held in a suspense account until it is identified and applied. The daily interest accrual on each loan and the annual reset of adjustable rates are events and conditions other than transactions, so under item 4 the description also explains how the system calculates and posts them.

<MultipleChoice id="MCQ-ISC-00667">

Bear Co.'s draft SOC 1® Type 2 description of its payroll system explains how employers upload hours, how pay is calculated, and how payroll registers are posted to the client portal. It does not say what happens to the uploads, about 3%, that fail edit checks. Which element required by the attestation standards does the draft fail to address?

- [o] The correction of transactions as necessary
  > Item 2 asks how transactions are initiated, authorized, recorded, processed, corrected as necessary, and transferred to the reports for user entities. The rejected uploads, and how they are investigated and resubmitted, are the part the draft skips.
- The classes of transactions the payroll service processes
  > The draft names the payroll transactions and follows them from upload to the registers. What it leaves out is what happens when one of them fails.
- The capture of events other than transactions
  > Item 4 covers amounts the system generates with no transaction behind them, such as accruals. A rejected upload is part of processing a transaction, so it falls under item 2.
- The process used to prepare reports for user entities
  > The draft already describes how payroll registers are prepared and posted to the portal, which is the item 5 process.

The SOC 1® attestation standards ask the description to present the procedures by which services are provided, including how transactions are initiated, authorized, recorded, processed, corrected as necessary, and transferred to the reports prepared for user entities. A draft that follows only the clean path leaves out how the system rejects or suspends inputs that fail its edit checks, who investigates them, and how corrected items are resubmitted. Those procedures keep errors from reaching employers' payroll records, so Bear Co. should add them. The 3% rejection rate shows why the gap matters.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00668">

Panda Industries provides custody and fund accounting services to investment funds and is preparing a SOC 1® Type 2 description. Which of the following should the description present as an event or condition other than a transaction?

- A fund's purchase of 10,000 shares through a broker
  > A purchase is a transaction the fund initiates. The description follows it under item 2, from the trade instruction to the fund's records.
- A shareholder's redemption of shares in one of the funds
  > A redemption is a transaction between a fund and its shareholder, processed under item 2.
- [o] The daily update of each fund's securities to market prices
  > A change in market prices is a condition, not a transaction: no one initiates it, yet it changes the amounts in the funds' financial statements. Item 4 asks how the system captures it.
- The payment of a fund's monthly management fee to its adviser
  > A fee payment is a transaction the fund makes, and it belongs with the other transactions under item 2.

Item 4 asks how the system captures significant events and conditions other than transactions. Purchases, redemptions, and fee payments are transactions: someone initiates each one, and item 2 follows it through processing to the reports. A change in the market price of a security the funds hold is a condition: nothing is initiated, but each day's prices change the values the funds report. The description should explain how Panda's system obtains the prices, applies them to the holdings, and reports the results to the funds.

</MultipleChoice>

### Suitable and Available Criteria {/* #suitable-and-available-criteria */}

<Picture name="notes-check" />

Every examination needs criteria that are **suitable** and **available** to the intended users, and the description is measured against criteria like any other subject matter. Under the attestation standards, suitable criteria are **relevant** to the subject matter, **objective** (free from bias), **measurable** (they permit reasonably consistent evaluations), and **complete** (a description prepared under them does not leave out relevant factors that could reasonably be expected to affect users' decisions).

SOC 1® and SOC 2® meet the test in different ways. The SOC 2® description criteria in DC section 200 were developed by the AICPA's Assurance Services Executive Committee for this purpose and are published, so they are suitable and available to anyone who reads the report. In SOC 1®, management selects its own criteria, which is why the SOC 1® attestation standards set the floor described above: criteria that leave out an applicable element are not complete, and so not suitable. Management makes its criteria available by stating them in its written assertion, which appears in the report, and the service auditor's opinion says that the description is fairly presented "based on the criteria described in" that assertion.

**Example:** **Bear Co.**'s draft SOC 1® assertion lists criteria that include every minimum SOC 1® element except item 6, because Bear Co. regards Kingfisher Industries as "just a landlord for our servers." Kingfisher's controls are needed to achieve Bear Co.'s control objectives, so criteria without item 6 would let the description omit a subservice organization that user auditors need to know about. The criteria are not complete, and Bear Co. must add the element before the service auditor can use them.

```drawing
# Suitable and available criteria: all four attributes must pass the gate
text: Four attribute gates run across the top and feed into suitable criteria, paired with availability below. Gate 1, Relevant: relates to the subject matter. Gate 2, Objective: free from bias. Gate 3, Measurable: permits reasonably consistent evaluations. Gate 4, Complete (highlighted in green): leaves out no relevant factor that could affect users' decisions; in SOC 1, omitting any applicable minimum element (such as item 6 on subservice organizations) fails completeness and makes the criteria unsuitable. Below, availability shows how users access the criteria: SOC 2 criteria are published by the AICPA in DC section 200, while SOC 1 criteria are stated in management's written assertion inside the report.
svg h=560 w=1640
<text x="10" y="34" font-weight="600">Suitable criteria require all four attributes</text>
<rect x="10" y="58" width="380" height="206" rx="10" fill="var(--track)" />
<icon name="circle-check" x="58" y="88" size="44" /><text x="96" y="120" font-weight="600">1. Relevant</text>
<text class="ax sm" x="30" y="172">Relates directly to the</text><text class="ax sm" x="30" y="210">subject matter being</text><text class="ax sm" x="30" y="246">evaluated</text>
<rect x="424" y="58" width="380" height="206" rx="10" fill="var(--track)" />
<icon name="scale" x="472" y="88" size="44" /><text x="510" y="120" font-weight="600">2. Objective</text>
<text class="ax sm" x="444" y="172">Free from bias; avoids</text><text class="ax sm" x="444" y="210">subjective claims such</text><text class="ax sm" x="444" y="246">as marketing slogans</text>
<rect x="838" y="58" width="380" height="206" rx="10" fill="var(--track)" />
<icon name="clipboard-check" x="886" y="88" size="44" /><text x="924" y="120" font-weight="600">3. Measurable</text>
<text class="ax sm" x="858" y="172">Permits reasonably</text><text class="ax sm" x="858" y="210">consistent evaluation</text><text class="ax sm" x="858" y="246">across practitioners</text>
<rect x="1252" y="58" width="380" height="206" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="2" />
<icon name="shield-check" x="1300" y="88" size="44" class="green" /><text x="1338" y="120" font-weight="600" fill="var(--on-tint)">4. Complete</text>
<text class="sm" x="1272" y="172">Omits no key factor</text><text class="ax sm" x="1272" y="210">(SOC 1: all 8 applicable</text><text class="ax sm" x="1272" y="246">elements required)</text>
<path d="M200 264 V300 M614 264 V300 M1028 264 V300 M1442 264 V300 M200 300 H1442 M820 300 V334" fill="none" stroke="var(--green)" stroke-width="3" />
<path d="M810 322 L820 338 L830 322" fill="none" stroke="var(--green)" stroke-width="3" />
<rect x="10" y="346" width="1622" height="196" rx="12" fill="var(--tint)" />
<text x="34" y="394" font-weight="600" fill="var(--on-tint)">Plus: criteria must be AVAILABLE to intended users</text>
<rect x="34" y="418" width="768" height="100" rx="8" fill="var(--page)" />
<text x="56" y="460" font-weight="600">SOC 1 (management selects)</text><text class="ax sm" x="56" y="500">Stated in management's assertion in report</text>
<rect x="838" y="418" width="768" height="100" rx="8" fill="var(--page)" />
<text x="860" y="460" font-weight="600">SOC 2 (AICPA DC section 200)</text><text class="ax sm" x="860" y="500">Published by AICPA; suitable &amp; available to all</text>
[phone]
svg h=820
<text x="10" y="34" font-weight="600">Suitable criteria: 4 mandatory attributes</text>
<rect x="8" y="54" width="804" height="104" rx="8" fill="var(--track)" /><text x="30" y="96" font-weight="600">1. Relevant</text><text class="ax sm" x="30" y="138">Relates directly to the subject matter</text>
<rect x="8" y="174" width="804" height="104" rx="8" fill="var(--track)" /><text x="30" y="216" font-weight="600">2. Objective</text><text class="ax sm" x="30" y="258">Free from bias; no advertising claims</text>
<rect x="8" y="294" width="804" height="104" rx="8" fill="var(--track)" /><text x="30" y="336" font-weight="600">3. Measurable</text><text class="ax sm" x="30" y="378">Permits reasonably consistent evaluations</text>
<rect x="8" y="414" width="804" height="114" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="2" /><text x="30" y="458" font-weight="600" fill="var(--on-tint)">4. Complete</text><text class="ax sm" x="30" y="502">Omits no applicable SOC 1 minimum element</text>
<pointer from="410 534" to="410 568" class="green" bend="0" />
<rect x="8" y="574" width="804" height="232" rx="10" fill="var(--tint)" />
<text x="30" y="620" font-weight="600" fill="var(--on-tint)">And AVAILABLE to intended users</text>
<text x="30" y="672" font-weight="600">SOC 1:</text><text class="ax sm" x="166" y="672">stated in management's assertion</text>
<text class="ax sm" x="166" y="710">(included inside the report)</text>
<text x="30" y="762" font-weight="600">SOC 2:</text><text class="ax sm" x="166" y="762">published in AICPA DC 200</text>
```

<MultipleChoice id="MCQ-ISC-00669">

Kodiak Corp.'s system calculates the daily interest that banks record on their mortgage loans. Management's criteria for its SOC 1® Type 2 description include every element the attestation standards require except how the system captures significant events and conditions other than transactions, because "interest accrues automatically." How should the service auditor view the criteria?

- As suitable, since management selects the criteria in a SOC 1® engagement
  > Management does select the criteria, but the SOC 1® attestation standards set a minimum. Criteria that leave out an applicable element are not suitable, whoever chose them.
- As suitable, as long as the assertion states which element was left out
  > Stating the gap makes the criteria available, not complete. The description could still leave out how the interest is calculated.
- As not suitable, since only the AICPA may issue criteria for a description
  > In SOC 1®, management selects the criteria, within the minimum the SOC 1® attestation standards set. The AICPA's description criteria in DC section 200 are for SOC 2®.
- [o] As not suitable, since without that element they are not complete
  > The daily accrual is a significant event other than a transaction, so the element applies. Criteria without it would let the description leave out something users need, which makes them incomplete.

Suitable criteria are relevant, objective, measurable, and complete, and the attestation standards make those eight elements the minimum for a SOC 1® description: criteria that omit an applicable element are not suitable. Kodiak's system produces an amount the banks record with no transaction behind it, so the element on events and conditions other than transactions applies. That the interest accrues automatically is the reason the description must explain it, not a reason to leave it out. Kodiak should add the element to its criteria, and its description must then explain how the system calculates and posts the accrual.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00670">

Bear Co.'s SOC 1® Type 2 report on its payroll system will be read by its user entities and their auditors. How are the criteria used to evaluate Bear Co.'s description made available to those readers?

- [o] Management states them in its assertion, which is part of the report
  > In SOC 1®, management selects the criteria and states them in its written assertion, which the report includes. The opinion refers to the criteria described there.
- The AICPA publishes them for every service organization to use
  > DC section 200 contains the description criteria for SOC 2® descriptions. SOC 1® criteria are management's own, built on the minimum elements in the SOC 1® attestation standards.
- The service auditor sends them to user auditors who request them
  > Readers do not have to ask. Management states the criteria in its assertion, so everyone who reads the report has them.
- The engagement letter lists them, and Bear Co. provides it on request
  > The engagement letter is an agreement between Bear Co. and the service auditor and is not part of the report. Readers find the criteria in the assertion.

Criteria must be suitable and also available to the intended users. In a SOC 2® engagement, the description criteria are published by the AICPA in DC section 200. In a SOC 1® engagement, management selects the criteria, so it states them in its written assertion, which appears in the report, and the service auditor's opinion says the description is fairly presented based on the criteria described in management's assertion. Every user entity and user auditor who reads Bear Co.'s report therefore sees the criteria the description was measured against.

</MultipleChoice>

---

## The SOC 2® Description Criteria, One by One {/* #the-soc-2-description-criteria-one-by-one */}

<Picture name="two-books" />

Under DC section 200, a description is ordinarily presented in accordance with the description criteria when it (a) describes the system actually implemented, (b) includes information about each criterion, to the extent relevant, and (c) does not inadvertently or intentionally omit or distort information likely to be relevant to users' decisions. It is **not** in accordance if it states or implies that IT components exist when they do not, states or implies that processes and controls have been implemented when they are not being performed, or contains statements that cannot be objectively evaluated, such as advertising claims. The nine criteria follow, grouped where they work together.

```drawing
# Map of the nine SOC 2 description criteria (DC1-DC9)
text: A three-by-three grid organizing the nine SOC 2 description criteria in DC section 200. Row 1 defines the system: DC1 types of services (plus controller or processor role when privacy is in scope), DC2 principal service commitments and system requirements (stated directly, not just linked to contracts), and DC3 the five system components and clear boundaries. Row 2 covers incidents and controls: DC4 system incidents (nature, timing, extent, and disposition), DC5 applicable Trust Services Criteria and implemented controls (who, what, how, when), and DC6 complementary user entity controls (CUECs). Row 3 covers vendors, gaps, and changes: DC7 subservice organizations (carve-out CSOCs or inclusive controls, plus monitoring), DC8 criteria not relevant and why (never for missing controls or outsourcing), and DC9 significant changes during the period (Type 2 only). A footer notes that nonexistent components, unimplemented controls, or advertising claims fail DC 200.
svg h=650 w=1640
<rect x="10" y="10" width="520" height="174" rx="10" fill="var(--track)" />
<text x="34" y="54" font-weight="600" fill="var(--on-tint)">DC1  Services provided</text>
<text class="ax sm" x="34" y="98">Types of services in scope;</text><text class="ax sm" x="34" y="136">processor vs. controller</text><text class="ax sm" x="34" y="170">(when privacy is in scope)</text>
<rect x="560" y="10" width="520" height="174" rx="10" fill="var(--track)" />
<text x="584" y="54" font-weight="600" fill="var(--on-tint)">DC2  Principal commitments</text>
<text class="ax sm" x="584" y="98">Service commitments &amp;</text><text class="ax sm" x="584" y="136">system requirements stated</text><text class="ax sm" x="584" y="170">(not just linked to contracts)</text>
<rect x="1110" y="10" width="520" height="174" rx="10" fill="var(--tint)" />
<text class="sm" x="1134" y="54" font-weight="600" fill="var(--on-tint)">DC3  Components &amp; boundary</text>
<text class="ax sm" x="1134" y="98">5 components (Infra, Software,</text><text class="ax sm" x="1134" y="136">People, Procedures, Data);</text><text class="ax sm" x="1134" y="170">name excluded functions</text>
<rect x="10" y="206" width="520" height="174" rx="10" fill="var(--tint)" />
<text x="34" y="250" font-weight="600" fill="var(--on-tint)">DC4  System incidents</text>
<text class="ax sm" x="34" y="294">Nature, timing, extent, &amp;</text><text class="ax sm" x="34" y="332">disposition of breaches or</text><text class="ax sm" x="34" y="366">outages (no exploit detail)</text>
<rect x="560" y="206" width="520" height="174" rx="10" fill="var(--track)" />
<text x="584" y="250" font-weight="600" fill="var(--on-tint)">DC5  Criteria &amp; controls</text>
<text class="ax sm" x="584" y="294">Implemented controls only:</text><text class="ax sm" x="584" y="332">who performs, what, how,</text><text class="ax sm" x="584" y="366">and when (testable detail)</text>
<rect x="1110" y="206" width="520" height="174" rx="10" fill="var(--track)" />
<text x="1134" y="250" font-weight="600" fill="var(--on-tint)">DC6  User entity controls</text>
<text class="ax sm" x="1134" y="294">CUECs assumed in system</text><text class="ax sm" x="1134" y="332">design (complete, accurate,</text><text class="ax sm" x="1134" y="366">and relevant to criteria)</text>
<rect x="10" y="402" width="520" height="174" rx="10" fill="var(--track)" />
<text x="34" y="446" font-weight="600" fill="var(--on-tint)">DC7  Subservice orgs</text>
<text class="ax sm" x="34" y="490">Carve-out (CSOCs) or</text><text class="ax sm" x="34" y="528">inclusive controls, plus</text><text class="ax sm" x="34" y="562">vendor monitoring controls</text>
<rect x="560" y="402" width="520" height="174" rx="10" fill="var(--track)" />
<text x="584" y="446" font-weight="600" fill="var(--on-tint)">DC8  Criteria not relevant</text>
<text class="ax sm" x="584" y="490">Only when activity is outside</text><text class="ax sm" x="584" y="528">system (never for missing</text><text class="ax sm" x="584" y="562">controls or outsourcing)</text>
<rect x="1110" y="402" width="520" height="174" rx="10" fill="var(--tint)" />
<text x="1134" y="446" font-weight="600" fill="var(--on-tint)">DC9  Changes (Type 2 only)</text>
<text class="ax sm" x="1134" y="490">Date of significant changes</text><text class="ax sm" x="1134" y="528">during period and system</text><text class="ax sm" x="1134" y="562">before vs. after change</text>
<text class="ax sm" x="10" y="628">Fails DC 200 if description implies nonexistent components, unimplemented controls, or marketing claims.</text>
[phone]
svg h=1070
<rect x="8" y="8" width="804" height="104" rx="8" fill="var(--track)" /><text x="30" y="50" font-weight="600" fill="var(--on-tint)">DC1  Services provided</text><text class="ax sm" x="30" y="92">Services in scope; processor/controller role</text>
<rect x="8" y="124" width="804" height="104" rx="8" fill="var(--track)" /><text x="30" y="166" font-weight="600" fill="var(--on-tint)">DC2  Principal commitments</text><text class="ax sm" x="30" y="208">Stated directly (not just contract links)</text>
<rect x="8" y="240" width="804" height="104" rx="8" fill="var(--tint)" /><text x="30" y="282" font-weight="600" fill="var(--on-tint)">DC3  Components &amp; boundaries</text><text class="ax sm" x="30" y="324">5 components; name excluded functions</text>
<rect x="8" y="356" width="804" height="104" rx="8" fill="var(--tint)" /><text x="30" y="398" font-weight="600" fill="var(--on-tint)">DC4  System incidents</text><text class="ax sm" x="30" y="440">Nature, timing, extent &amp; disposition</text>
<rect x="8" y="472" width="804" height="104" rx="8" fill="var(--track)" /><text x="30" y="514" font-weight="600" fill="var(--on-tint)">DC5  Criteria &amp; controls</text><text class="ax sm" x="30" y="556">Implemented only: who, what, how, when</text>
<rect x="8" y="588" width="804" height="104" rx="8" fill="var(--track)" /><text x="30" y="630" font-weight="600" fill="var(--on-tint)">DC6  CUECs</text><text class="ax sm" x="30" y="672">Assumed controls at user entities</text>
<rect x="8" y="704" width="804" height="104" rx="8" fill="var(--track)" /><text x="30" y="746" font-weight="600" fill="var(--on-tint)">DC7  Subservice organizations</text><text class="ax sm" x="30" y="788">Carve-out CSOCs or inclusive + monitoring</text>
<rect x="8" y="820" width="804" height="104" rx="8" fill="var(--track)" /><text x="30" y="862" font-weight="600" fill="var(--on-tint)">DC8  Criteria not relevant</text><text class="ax sm" x="30" y="904">Activity outside system (not missing control)</text>
<rect x="8" y="936" width="804" height="104" rx="8" fill="var(--tint)" /><text x="30" y="978" font-weight="600" fill="var(--on-tint)">DC9  Significant changes (Type 2)</text><text class="ax sm" x="30" y="1020">Change date and before vs. after details</text>
```

<MultipleChoice id="MCQ-ISC-00671">

Bear Co.'s draft SOC 2® description includes each of the following statements. Which statement, by its nature, would keep the description from being presented in accordance with the description criteria?

- Payroll data is encrypted at rest using keys managed by the security team
  > A specific statement about a control can be checked against evidence. If it is accurate, it belongs in the description.
- The billing system that invoices clients is outside the system boundaries
  > Saying clearly that a function users might assume is covered lies outside the boundaries is what DC3 asks for.
- Client user accounts are locked after five failed sign-in attempts
  > This is a precise, testable description of a control, the kind DC5 asks for.
- [o] Bear Co.'s payroll platform is the most secure in the industry
  > A claim like this cannot be objectively evaluated against any criterion, and a description that contains statements that cannot be objectively evaluated, such as advertising claims, is not presented in accordance with the criteria.

DC section 200 says that a description is not presented in accordance with the description criteria if it states or implies that IT components exist when they do not, states or implies that controls have been implemented when they are not being performed, or contains statements that cannot be objectively evaluated, such as advertising claims. A specific statement about encryption, account lockout, or the boundaries can be checked against evidence; "the most secure in the industry" cannot, so it should come out of the description.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00672">

Bear Co.'s draft SOC 2® Type 2 description, covering availability, states: "Payroll data is replicated each night to a standby site in Denver, which takes over if the primary data center fails." The Denver site is leased but has no equipment, and replication is planned to begin next year. How should the service auditor view the statement?

- As acceptable, since the lease for the Denver site is signed
  > A signed lease is not a standby site. The description must present the system actually implemented, and nothing is replicated to Denver.
- As acceptable if the description gives the planned start date
  > Plans for the future are not part of the system during the period. Management could describe them in a separate section of other information, but the statement must come out of the description.
- [o] As implying a component that does not exist
  > A description that states or implies that IT components exist when they do not is not presented in accordance with the description criteria. Nothing in Denver exists yet.
- As an operating deviation in the replication control
  > A deviation is an instance in which an implemented control did not operate as designed. Replication to Denver was never implemented, so the problem is in the description.

A description is presented in accordance with the description criteria when it describes the system actually implemented. It is not if it states or implies that IT components exist when they do not, states or implies that controls are performed when they are not, or contains claims that cannot be objectively evaluated. The Denver site is a plan, not a component, so Bear Co. should remove the statement. The service auditor then evaluates whether the availability criteria are met without a standby site; if management refused to remove it, the opinion on the description would be modified.

</MultipleChoice>

### DC1 and DC2: Services, Commitments, and Requirements {/* #dc1-and-dc2-services-commitments-and-requirements */}

**DC1** asks for the types of services, clearly enough that a reader knows which services the examination covers. When privacy is in scope, it includes whether the service organization acts as a data processor, a data controller, or both.

**DC2** asks for the **principal** service commitments and system requirements, those that help a broad range of users understand the service and the controls. A 99.95% availability commitment made to every customer is principal; a special promise in one customer's contract is not. The commitments must actually be stated: referring readers to the contracts does not meet DC2. Both terms are defined in [Service Commitments and System Requirements](./planning-and-performing-soc-engagements.md#service-commitments-and-system-requirements).

<MultipleChoice id="MCQ-ISC-00673">

Polar Inc.'s standard agreement, signed by all 1,850 customers, commits it to notify them within 72 hours of a breach of their data. One negotiated contract also requires Polar to store that customer's data only in Canada. Under description criterion DC2, is Polar's SOC 2® description required to present the breach notification and Canadian data commitments, respectively?

- Required; required
  > DC2 asks for principal commitments, those that help a broad range of users understand the service. A special promise made to one customer is not principal.
- [o] Required; not required
  > The breach notification commitment is made to every customer, so it is principal. The Canadian data promise applies to one customer only, so DC2 does not require it.
- Not required; required
  > This reverses the test. A commitment made to every customer is principal; a promise in one negotiated contract is not.
- Not required; not required
  > The breach notification commitment is made to all customers and helps every user understand the service, so it is a principal commitment that DC2 requires.

DC2 asks for the principal service commitments and system requirements: those that help a broad range of users understand the service and the controls. A commitment in the standard agreement that every customer signs, such as notifying customers of breaches within 72 hours, is principal and must be presented. A special promise negotiated by a single customer, such as keeping its data in Canada, is not principal, so DC2 does not require it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00674">

Polar Inc.'s draft SOC 2® description says: "Polar's service commitments to its customers are set out in each customer's subscription agreement, which is available on request." Every customer signs the same standard agreement, which commits Polar to 99.95% monthly availability and to notify customers of breaches within 72 hours. How should the service auditor evaluate the draft against DC2?

- [o] Not met, since the principal commitments are not stated
  > DC2 asks for the principal service commitments and system requirements, and they must actually be stated in the description. Referring readers to the contracts does not meet it.
- Met, since the agreement is available to every customer
  > Making the agreement available does not put the commitments in the description, and readers of the report may never see the agreement.
- Met, since the commitments apply to every customer alike
  > Applying to every customer is what makes these commitments principal, which is why DC2 requires them to be stated. It does not excuse leaving them out.
- Not met unless every contract's terms are summarized
  > DC2 asks only for principal commitments. Special promises in individual contracts need not be described.

DC2 asks for the principal service commitments and system requirements, those that help a broad range of users understand the service and the controls, and the commitments must actually be stated: referring readers to the contracts does not meet the criterion. Polar's availability and breach notification commitments appear in the agreement every customer signs, so they are principal, and the description should state them. Promises negotiated by individual customers can stay out.

</MultipleChoice>

### DC3: System Components and Boundaries {/* #dc3-system-components-and-boundaries */}

| Component | Description | Examples |
|---|---|---|
| **Infrastructure** | Physical and virtual resources | Data centers, servers, storage, networks, cloud environments |
| **Software** | Application programs and system software | The application, operating systems, databases, utilities |
| **People** | Personnel in governance, operations, security, and use of the system | Developers, operators, security and support staff |
| **Procedures** | Automated and manual procedures | Change management, incident response, access provisioning |
| **Data** | Information used and supported by the system | Transaction streams, files, databases, output |

The components also mark the system's **boundaries**: in DC section 200's words, the specific aspects of the infrastructure, software, people, procedures, and data necessary to provide the services. When users might be confused about whether a function belongs to the system, the description must say clearly that it does not. The criteria's own examples of functions that may lie outside are invoicing user entities, converting new customers when a separate system does that, and receiving data in ready-to-process form. Tools that help operate controls, such as firewalls and security information and event management (SIEM) tools, are likely inside. When confidentiality or privacy is in scope, the boundaries cover the information's whole life cycle.

<MultipleChoice id="MCQ-ISC-00675">

Kodiak Corp. provides managed hosting and is having a SOC 2® examination covering security. When a new customer signs up, a separate migration team uses its own tools, outside the hosting system, to convert the customer's data before it is loaded. Kodiak's customers may assume the examination covered the migration. How should Kodiak's description treat the migration?

- Describe it as part of the system, since customers' data passes through it
  > A function performed by a separate team with separate tools can lie outside the system. Data passing through it does not by itself make it a component of the hosting system.
- Present the migration team by the carve-out method, with its CSOCs
  > The carve-out method is for a subservice organization, a vendor whose controls are needed. Kodiak's own migration team is not a vendor.
- [o] State clearly that the migration is outside the boundaries of the system
  > Converting new customers' data with a separate system is one of the criteria's own examples of a function that may lie outside. Because users might assume it is covered, the description says clearly that it is not.
- Leave it out entirely, since it is outside the boundaries of the system
  > Silence would let customers assume the examination covered the migration. When users might be confused, the description must say the function is outside.

The boundaries of a system are the specific aspects of its infrastructure, software, people, procedures, and data needed to provide the services. DC section 200 gives examples of functions that may lie outside: invoicing user entities, converting new customers' data when a separate system does it, and receiving data in ready-to-process form. When users might be confused about whether such a function is part of the system, the description must say clearly that it is not. Leaving the migration out entirely would let customers believe the report covered it.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00676">

Polar Inc.'s SOC 2® examination covers security and confidentiality. Its draft description sets the system's boundaries as the Polar Ledger application and its production databases. Customer data is also copied to backup storage each night and deleted by a script when a contract ends. How should the service auditor evaluate the boundaries?

- Appropriate, since customers use only the application and production databases
  > With confidentiality in scope, the boundaries are not limited to where customers work. The backups and the deletion process handle the same confidential data.
- Appropriate, if the description says clearly that backups are outside
  > Stating clearly that a function is outside suits functions not needed to provide the services, such as invoicing. Backups and deletion of confidential data are needed to meet the confidentiality commitments.
- [o] Too narrow, since they must cover the data's whole life cycle
  > When confidentiality or privacy is in scope, the boundaries cover the information's whole life cycle, including its backups and its disposal.
- Too narrow, since every system Polar operates must be inside
  > Not every system belongs inside. Billing, marketing, and Polar's own HR records can lie outside; the test is whether a component is needed to provide the services and meet the commitments.

The boundaries of a system are the specific aspects of its infrastructure, software, people, procedures, and data needed to provide the services. When confidentiality or privacy is in scope, they cover the information's whole life cycle, so the backup storage and the deletion script belong inside along with the application and production databases. Leaving them out would let the report appear to cover the confidentiality commitments while omitting where the data is kept and how it is destroyed.

</MultipleChoice>

### DC4: System Incidents {/* #dc4-system-incidents */}

<Picture name="privacy-shredder-vault" />

DC section 200 defines a **system event** as an occurrence that could disrupt operations and lead to a failure to achieve the commitments or requirements, and a **system incident** as an event that requires action by management to prevent or reduce that impact. ([Incident Response](../confidentiality-privacy-and-incident-response/incident-response.md#security-events-and-security-incidents) compares these terms with the usual security vocabulary.)

**DC4** requires disclosure of incidents that (a) resulted from controls that were not suitably designed or operating effectively or (b) otherwise caused a significant failure to achieve a commitment or requirement, during the period (Type 2) or as of the date (Type 1). For each, the description gives its **nature**, its **timing**, and its **extent (or effect) and disposition**, without detail that would help an attacker. Signs that point toward disclosure include public disclosure required by law, fines, theft of sensitive information, and public knowledge of the incident. Incidents are not limited to breaches: an outage that caused a significant failure to meet an availability commitment is a system incident.

<Picture name="scale" />

Disclosing an incident makes the description right but does not cure the control failure behind it. The service auditor still evaluates whether the related criteria were met, and a disclosed incident often leads to a modified opinion on design or operating effectiveness.

<MultipleChoice id="MCQ-ISC-00677">

Bear Co. commits to its clients that its payroll system will be available at least 99.9% of each month, excluding maintenance announced 48 hours in advance. Which of the following events during its SOC 2® Type 2 period must the description disclose as a system incident under description criterion DC4?

- A phishing email that the mail filter quarantined before delivery
  > The mail filter worked as designed and nothing was compromised. This is an event the controls handled, not an incident.
- A port scan of the payroll servers that the firewall blocked
  > A blocked scan is a routine security event. No control failed and no commitment was missed.
- A 6-hour maintenance window announced to clients five days ahead
  > Announced maintenance is excluded from the availability commitment, so the downtime caused no failure to meet it.
- [o] A 14-hour outage after an untested configuration change
  > The outage resulted from a control that did not operate (the change was not tested) and caused a significant failure of the availability commitment, which allows only about 45 minutes of downtime in a 31-day month. It meets both DC4 conditions.

DC4 requires disclosure of system incidents that resulted from controls that were not suitably designed or not operating effectively, or that otherwise caused a significant failure to achieve a service commitment or system requirement. For each, the description gives the nature, the timing, and the extent (or effect) and disposition. Incidents are not limited to security breaches: an outage that breaks an availability commitment qualifies. The phishing email and the port scan were stopped by controls working as designed, and announced maintenance falls outside the commitment, so none of them is a system incident.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00678">

During Year 2, an attacker used a flaw in an unpatched web server to read 1,200 client records at Bear Co. Bear Co.'s SOC 2® Type 2 description for Year 2 will disclose the breach as a system incident under DC4. Which of the following details should the disclosure leave out?

- [o] The server's software version and the flaw exploited
  > Technical detail that would help an attacker exploit the same or a similar weakness stays out. The disclosure gives the nature, timing, extent, and disposition without it.
- The dates on which the breach began and was discovered
  > Timing is one of the elements every incident disclosure gives.
- The number of client records that the attacker read
  > The extent, or effect, of the incident is one of the elements every incident disclosure gives.
- The steps Bear Co. took to contain the breach and fix the flaw
  > The disposition, how the incident was resolved, is one of the elements every incident disclosure gives.

For each system incident DC4 requires, the description gives its nature, its timing, and its extent (or effect) and disposition. The disclosure should be detailed enough for users to understand the incident and how it affects them, but not so detailed that it helps an attacker, so software versions, configurations, and the exact weakness exploited stay out. A suitable disclosure might say that in a given month an unauthorized party exploited a vulnerability in an internet-facing server and read 1,200 client records, and that Bear Co. contained the incident, notified the affected clients, and patched the server.

</MultipleChoice>

### DC5 and DC6: Controls and CUECs {/* #dc5-and-dc6-controls-and-cuecs */}

**DC5** asks for the applicable Trust Services Criteria (the common criteria plus the criteria for any other category in scope) and the controls designed to meet them. Only controls actually implemented belong in the description, each described well enough to show **who** performs it, **what** it is applied to, **how** it works, and **when**.

**DC6** asks for the **CUECs**: controls management assumed, in designing the system, that user entities would implement, and that are necessary with the service organization's controls to meet the commitments and requirements. DC6 is met if the CUECs are complete, accurately described, and relevant. CUECs are narrower than **user entity responsibilities**, such as supplying accurate data, which are usually communicated in contracts and manuals; the description ordinarily says only how they are communicated. [Complementary User Entity Controls](./planning-and-performing-soc-engagements.md#complementary-user-entity-controls-cuecs) gives typical examples.

<MultipleChoice id="MCQ-ISC-00679">

Polar Inc.'s draft SOC 2® description includes four statements about its logical access controls. Which of the following statements describes a control in a way the service auditor can evaluate and test?

- Access to customer data is restricted using industry best practices and strong tools
  > "Industry best practices" and "strong tools" say nothing about who does what, or when. The statement cannot be objectively evaluated.
- [o] Each quarter, the security manager disables accounts not on HR's staff list
  > The statement says who performs the control, what it is applied to, how it works, and when, so the service auditor can determine whether it was implemented and test it.
- Polar is committed to ensuring that only authorized users can access its systems
  > A statement of commitment or intent is not a control. It does not say what is done to restrict access.
- Access is reviewed periodically by appropriate personnel to confirm it is needed
  > "Periodically" and "appropriate personnel" leave out when the control operates and who performs it, so the statement does not show how the control works.

DC5 asks for the controls designed to meet the applicable criteria. Only controls actually implemented belong in the description, and each should be described specifically enough that a reader understands it and the service auditor can evaluate it: who performs it, what it is applied to, how it works, and when. Vague language such as "periodically", "appropriate personnel", or "industry best practices", and statements of intent, describe no control that can be tested.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00680">

Bear Co.'s payroll servers are hosted by Kingfisher Industries, which Bear Co. presents by the carve-out method. Bear Co.'s draft SOC 2® description lists four items as complementary user entity controls (CUECs). Which of the following items belongs on that list?

- Bear Co.'s IT team removes access of Bear Co. staff who leave
  > This is Bear Co.'s own control, described under DC5. CUECs are controls the design assumes user entities perform.
- Kingfisher restricts physical access to the data center it runs
  > A control assumed at a carved-out subservice organization is a complementary subservice organization control (CSOC), presented under DC7, not a CUEC.
- User entities pay Bear Co.'s invoices within 30 days of receipt
  > Paying fees is a contractual obligation with no bearing on whether the commitments and requirements are met. It is not a control.
- [o] User entities disable portal access of their staff who leave
  > Bear Co. cannot know when a client's payroll clerk leaves, so its access controls depend on each client disabling that clerk's portal account. That is a control the system's design assumes user entities perform.

DC6 asks for the complementary user entity controls: controls that management, in designing the system, assumed user entities would implement, and that are necessary, with Bear Co.'s controls, to meet the commitments and requirements. DC6 is met if the list is complete, accurately described, and relevant. Bear Co.'s own controls belong under DC5, controls assumed at a carved-out subservice organization are CSOCs under DC7, and contractual duties such as paying fees are not controls at all. A client disabling its departed staff's portal access is a typical CUEC.

</MultipleChoice>

### DC7: Subservice Organizations {/* #dc7-subservice-organizations */}

**DC7** applies when a subservice organization's controls are necessary, with the service organization's, to meet the commitments and requirements. Under the **inclusive method**, the description gives the nature of the subservice organization's services, its relevant controls, the relevant aspects of its infrastructure, software, people, procedures, and data, and the portions of the system attributable to it, separately identified. Under the **carve-out method**, it gives the nature of the services, each applicable criterion intended to be met by controls at the subservice organization, and the types of controls assumed to operate there (the CSOCs), but not its detailed processing or controls. Either way, the description covers the service organization's own **monitoring** of the subservice organization, such as reviewing its SOC 2® report (see [Inclusive and Carve-Out Methods](./planning-and-performing-soc-engagements.md#inclusive-and-carve-out-methods)).

<MultipleChoice id="MCQ-ISC-00681">

Bear Co.'s payroll servers are hosted by Kingfisher Industries, whose physical access controls are necessary to meet Bear Co.'s security commitments. Bear Co. presents Kingfisher using the carve-out method. Under description criterion DC7, what must Bear Co.'s description include about Kingfisher?

- Nothing about Kingfisher, since its controls are excluded from the examination
  > Carving out a subservice organization excludes its controls from testing, not from the description. Users need to know the vendor exists and what it is assumed to do.
- Kingfisher's relevant controls and the portions of the system it operates
  > This is what DC7 asks for under the inclusive method, when Kingfisher's controls are part of the examination.
- [o] The criteria Kingfisher's controls are meant to meet and the CSOCs assumed
  > Under the carve-out method, the description gives the nature of Kingfisher's services, each applicable criterion intended to be met by its controls, and the types of controls Bear Co. assumes it performs.
- Kingfisher management's written assertion about the design of its controls
  > Subservice organization management provides an assertion only under the inclusive method, and an assertion is not part of the description in either case.

Under the carve-out method, the description identifies the subservice organization and gives the nature of the services it provides, each applicable trust services criterion intended to be met by its controls, and the types of controls that Bear Co. assumed, in designing its system, Kingfisher would implement: the complementary subservice organization controls (CSOCs). It does not describe Kingfisher's detailed processing or controls, which are not tested. Under either method, the description also covers Bear Co.'s own monitoring of the subservice organization, such as its annual review of Kingfisher's SOC 2® report.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00682">

In its SOC 2® Type 2 examination, Bear Co. presents its hosting provider, Kingfisher Industries, by the inclusive method. The draft description gives the nature of Kingfisher's services, its relevant controls and system components, and the portions of the system attributable to it, separately identified. What else does DC7 require the description to cover?

- The CSOCs Bear Co. assumes Kingfisher performs
  > CSOCs are listed under the carve-out method, in place of the subservice organization's controls. Under the inclusive method, Kingfisher's controls themselves are described.
- [o] Bear Co.'s own monitoring of Kingfisher
  > Under either method, the description covers the service organization's own monitoring of the subservice organization, such as reviewing its reports and following up on problems.
- The service auditor's tests of Kingfisher's controls
  > The tests and results are the service auditor's, presented in their own section of the report. The description is management's account of the system.
- Kingfisher management's written assertion
  > Under the inclusive method, Kingfisher's management provides its own assertion, but an assertion is not part of the description.

DC7 applies when a subservice organization's controls are necessary, with the service organization's, to meet the commitments and requirements. Under the inclusive method, the description presents the subservice organization's services, relevant controls, and components, and the portions of the system attributable to it, separately identified; under the carve-out method, it gives the services, the criteria its controls are meant to meet, and the CSOCs. Under either method, it also covers the service organization's own monitoring of the subservice organization, which Bear Co.'s draft leaves out.

</MultipleChoice>

#### Monitoring a Subservice Organization {/* #monitoring-a-subservice-organization */}

<Picture name="handover" />

Under either method, DC7 asks the description to cover the service organization's own monitoring of each subservice organization. Monitoring is a set of controls like any other, so it is described the way DC5 asks: who performs it, what it covers, how it works, and when. Under the carve-out method it matters even more, because the monitoring controls are often the only controls over the vendor's work that the service auditor tests.

The most common monitoring control is a review of the vendor's own SOC report, but obtaining a report is not a control. A review that counts checks that the report covers the services the service organization uses and enough of its period, reads the opinion and any deviations, evaluates how the deviations affect the service organization and follows up on them, and confirms that the service organization performs the CUECs the vendor's report lists. When a vendor has no SOC report, monitoring takes other forms: periodic site visits, questionnaires answered with supporting evidence, regular meetings to review the vendor's performance against its service level agreement, testing by internal audit at the vendor, and watching outside sources such as complaints and news of incidents. A contract clause requiring the vendor to keep controls in place is not monitoring. It is a promise; monitoring is how the service organization learns whether the promise is kept.

**Example:** Bear Co.'s description says that each year, within 30 days of receiving Kingfisher Industries' SOC 2® Type 2 report, Bear Co.'s IT director reads it, confirms that it covers the data center that hosts Bear Co.'s servers, evaluates each deviation for its effect on Bear Co., confirms that Bear Co. performs the CUECs the report lists, and records the review in a memo the chief information officer approves. That is a control the service auditor can test.

<MultipleChoice id="MCQ-ISC-00683">

Panda Industries' servers sit in a data center whose operator has no SOC report. In its SOC 2® Type 2 description, Panda presents the operator by the carve-out method and lists a CSOC for its physical access controls. Which of the following could the description present as Panda's monitoring of the operator?

- A contract clause requiring the operator to restrict physical access
  > A clause is a promise by the operator, not something Panda does to find out whether the promise is kept. It is not a monitoring control.
- [o] Quarterly site visits at which Panda inspects the badge access logs
  > Visiting the site and inspecting the access logs is something Panda itself does to learn whether the operator's physical access controls work, so it is a monitoring control Panda can describe and the service auditor can test.
- The CSOC that Panda assumes the operator performs over physical access
  > A CSOC is an assumption about the operator's controls, presented under DC7. Monitoring is what Panda does to check that the assumption holds.
- The service auditor's tests of the operator's badge access system
  > Under the carve-out method, the service auditor does not test the operator's controls, and tests by the service auditor are never part of management's description.

Under either method, DC7 asks the description to cover the service organization's own monitoring of the subservice organization, described like any other control: who performs it, what it covers, how, and when. With no SOC report to review, Panda must monitor in other ways, such as site visits, questionnaires answered with evidence, and reviews of the operator's performance. Quarterly visits at which Panda inspects the badge logs are such a control. A contract clause is a promise, a CSOC is an assumption, and the service auditor's procedures are not part of the description.

</MultipleChoice>

#### Shared Responsibility With a Cloud Provider {/* #shared-responsibility-with-a-cloud-provider */}

<Picture name="cloud-shared-layers" />

When a service organization runs its system on a public cloud, the cloud provider is usually a subservice organization, and the description has to draw the line between the provider's controls and the service organization's own. Cloud providers call that line the shared responsibility model, and it moves with the type of service. Under **infrastructure as a service (IaaS)**, the provider secures its data centers, hardware, network, and virtualization layer, while the customer is responsible for what it builds on top: operating systems and their patches, virtual networks and firewall rules, storage settings, encryption keys it manages, and who has access to all of it. Under **platform as a service (PaaS)**, the provider also runs and patches the operating system and the database or application platform, while the customer still controls its data, its code, and access to both.

The line decides where each control goes in the description. Controls on the provider's side are presented under DC7, as CSOCs when the provider is carved out. Controls on the service organization's side are its own, described under DC5 and tested by the service auditor, even though they are performed in the provider's console. Two errors are common: treating everything that runs in the cloud as the provider's job, which leaves out controls the service organization must perform, and describing the provider's physical security as if the service organization performed it.

**Example:** Grizzly Inc. runs its document storage service on IaaS virtual servers from a cloud provider that it presents by the carve-out method. Physical access to the provider's data centers and the security of its hypervisors are CSOCs. Grizzly's patching of its servers' operating systems and its quarterly review of who can administer its cloud account are Grizzly's own controls under DC5.

```drawing
# Cloud shared responsibility: moving from IaaS to PaaS shifts OS patching from DC5 to DC7
text: Two five-layer cloud stacks sit side by side comparing Infrastructure as a Service (IaaS) and Platform as a Service (PaaS) when the cloud provider is carved out. In both models, the top two layers (customer data, encryption keys, user access, and application code and virtual firewall settings) are the service organization's own controls under DC5 (tested by the service auditor), and the bottom two layers (hypervisor/virtualization and physical data centers, hardware, and power) are carved-out cloud provider CSOCs under DC7 (not tested). The middle layer, operating system and database platform patching, shifts across the dividing line: it is the service organization's own control under DC5 in IaaS, and moves down to a carved-out CSOC under DC7 in PaaS.
svg h=620 w=1640
<text x="10" y="34" font-weight="600">IaaS (virtual servers)</text>
<text x="845" y="34" font-weight="600">PaaS (managed database / platform)</text>
<rect x="10" y="60" width="785" height="88" rx="8" fill="var(--tint)" /><text x="34" y="114" font-weight="600" fill="var(--on-tint)">Data, own keys &amp; user access</text><text class="sm" x="772" y="114" text-anchor="end" fill="var(--on-tint)">DC5</text>
<rect x="10" y="160" width="785" height="88" rx="8" fill="var(--tint)" /><text x="34" y="214" font-weight="600" fill="var(--on-tint)">App code &amp; virtual firewalls</text><text class="sm" x="772" y="214" text-anchor="end" fill="var(--on-tint)">DC5</text>
<rect x="10" y="260" width="785" height="88" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="3" /><text x="34" y="314" font-weight="600" fill="var(--on-tint)">OS &amp; database patching</text><text class="sm" x="772" y="314" text-anchor="end" font-weight="600" fill="var(--on-tint)">DC5</text>
<line x1="10" y1="366" x2="795" y2="366" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 8" />
<rect x="10" y="384" width="785" height="88" rx="8" fill="var(--track)" /><text x="34" y="438" font-weight="500">Virtualization / hypervisor</text><text class="ax sm" x="772" y="438" text-anchor="end">DC7 CSOC</text>
<rect x="10" y="484" width="785" height="88" rx="8" fill="var(--track)" /><text x="34" y="538" font-weight="500">Physical data center &amp; power</text><text class="ax sm" x="772" y="538" text-anchor="end">DC7 CSOC</text>
<rect x="845" y="60" width="785" height="88" rx="8" fill="var(--tint)" /><text x="869" y="114" font-weight="600" fill="var(--on-tint)">Data, own keys &amp; user access</text><text class="sm" x="1607" y="114" text-anchor="end" fill="var(--on-tint)">DC5</text>
<rect x="845" y="160" width="785" height="88" rx="8" fill="var(--tint)" /><text x="869" y="214" font-weight="600" fill="var(--on-tint)">App code &amp; platform settings</text><text class="sm" x="1607" y="214" text-anchor="end" fill="var(--on-tint)">DC5</text>
<line x1="845" y1="266" x2="1630" y2="266" stroke="var(--text)" stroke-width="4" stroke-dasharray="10 8" />
<rect x="845" y="284" width="785" height="88" rx="8" fill="var(--track)" stroke="var(--quiet)" stroke-width="3" /><text x="869" y="338" font-weight="600">OS &amp; database patching</text><text class="ax sm" x="1607" y="338" text-anchor="end" font-weight="600">DC7 CSOC</text>
<rect x="845" y="384" width="785" height="88" rx="8" fill="var(--track)" /><text x="869" y="438" font-weight="500">Virtualization / hypervisor</text><text class="ax sm" x="1607" y="438" text-anchor="end">DC7 CSOC</text>
<rect x="845" y="484" width="785" height="88" rx="8" fill="var(--track)" /><text x="869" y="538" font-weight="500">Physical data center &amp; power</text><text class="ax sm" x="1607" y="538" text-anchor="end">DC7 CSOC</text>
<text class="sm" x="10" y="610" fill="var(--on-tint)">Green = Service org's own controls (DC5, tested)</text><text class="ax sm" x="1630" y="610" text-anchor="end">Gray = Carved-out provider CSOCs (DC7, not tested)</text>
[phone]
svg h=800
<text x="10" y="34" font-weight="600">Always Service Org (DC5, tested)</text>
<rect x="8" y="54" width="804" height="148" rx="10" fill="var(--tint)" />
<text x="30" y="100" font-weight="600" fill="var(--on-tint)">Data, own keys, user access</text>
<text class="ax sm" x="30" y="144">Application code, config, virtual firewalls</text>
<text class="ax sm" x="30" y="182">Remains DC5 under both IaaS and PaaS</text>
<text x="10" y="256" font-weight="600">The layer that moves (OS &amp; DB patching)</text>
<rect x="8" y="276" width="804" height="110" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="2" />
<text x="30" y="320" font-weight="600" fill="var(--on-tint)">Under IaaS: Service Org (DC5)</text>
<text class="ax sm" x="30" y="364">Customer patches virtual server OS</text>
<rect x="8" y="402" width="804" height="110" rx="10" fill="var(--track)" stroke="var(--quiet)" stroke-width="2" />
<text x="30" y="446" font-weight="600">Under PaaS: Cloud Provider (DC7 CSOC)</text>
<text class="ax sm" x="30" y="490">Provider patches OS &amp; managed database</text>
<text x="10" y="566" font-weight="600">Always Carved-out Provider (DC7 CSOC)</text>
<rect x="8" y="586" width="804" height="156" rx="10" fill="var(--track)" />
<text x="30" y="632" font-weight="600">Hypervisor &amp; virtualization layer</text>
<text class="ax sm" x="30" y="676">Physical data center, hardware, power/fire</text>
<text class="ax sm" x="30" y="716">Not tested by service org's auditor</text>
```

<MultipleChoice id="MCQ-ISC-00684">

Kodiak Corp. runs its claims processing application on virtual servers rented from a cloud provider under an infrastructure-as-a-service arrangement, and it presents the provider by the carve-out method in its SOC 2® description, which covers security. Kodiak's cloud bill is about \$40,000 a month. Which of the following belongs among Kodiak's own controls under DC5?

- Restricting physical access to the provider's data centers
  > Physical security of the data centers is on the provider's side of the line. Kodiak presents it as a CSOC under DC7.
- Patching the hypervisors that host Kodiak's virtual servers
  > Under IaaS, the provider secures the virtualization layer, so hypervisor patching is a CSOC, not a Kodiak control.
- [o] Configuring the firewall rules for Kodiak's virtual network
  > Under IaaS, the customer is responsible for what it builds on the provider's infrastructure, including its virtual network and firewall rules. Kodiak performs this control in the provider's console, and it is Kodiak's own.
- Protecting the provider's facilities against fire and power loss
  > Environmental protection of the data centers is on the provider's side of the line under IaaS, so Kodiak presents it as a CSOC under DC7.

Under infrastructure as a service, the provider secures its facilities, hardware, network, and virtualization layer, and the customer secures what it builds on them: operating systems, virtual networks and firewall rules, storage settings, keys it manages, and access. Kodiak's firewall rules are therefore its own control, described under DC5 and tested by the service auditor. The provider's physical security, environmental protection, and hypervisor patching are presented under DC7 as CSOCs, because the provider is carved out. The size of the cloud bill does not affect the answer.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00685">

Grizzly Inc. may move its customer database from virtual servers it manages under infrastructure as a service (IaaS) to a managed database service, a platform as a service (PaaS), at the same cloud provider, which it carves out. Which of the following controls would Grizzly describe as its own under IaaS but as a CSOC under PaaS?

- Restricting physical access to the provider's data centers
  > Physical security is the provider's under both arrangements, so it is a CSOC either way.
- [o] Patching the operating system the database runs on
  > Under IaaS, Grizzly manages the servers and patches their operating system. Under PaaS, the provider runs and patches the operating system and database software, so the control moves to the provider's side and becomes a CSOC.
- Reviewing which employees can query customer data
  > Under both arrangements, Grizzly controls access to its own data, so this stays Grizzly's control under DC5.
- Encrypting customer data with keys Grizzly manages
  > When Grizzly manages the keys, encryption with them is Grizzly's control under either arrangement.

The shared responsibility line moves with the type of service. Under IaaS, the provider secures the facilities, hardware, and virtualization layer, and the customer manages the operating system and everything above it. Under PaaS, the provider also runs and patches the operating system and the database platform, so operating system patching moves from Grizzly's controls under DC5 to the CSOCs under DC7. Physical security stays with the provider, and access to Grizzly's data and the keys it manages stay with Grizzly, whichever arrangement it chooses.

</MultipleChoice>

### DC8 and DC9: Criteria Not Relevant and Significant Changes {/* #dc8-and-dc9-criteria-not-relevant-and-significant-changes */}

**DC8** asks the description to identify any applicable criterion that is not relevant to the system, and why. If user entities, not the service organization, collect personal information and give individuals their choices, the privacy criterion on choice and consent (P2.1) may not be relevant. Two reasons do **not** make a criterion irrelevant. Outsourcing does not: if a cloud provider wipes retired storage devices, criterion CC6.5 still applies, met through CSOCs. And a policy forbidding an activity does not: a service organization whose policy prohibits disclosing personal information to third parties must still describe the controls that prevent or detect such disclosures.

**DC9** applies to Type 2 reports. It asks for the relevant details of significant changes to the system and controls during the period, including the **date** of each and how the system differed **before and after**. Examples include changes to the services, to IT and security personnel, to processes, architecture, and applications, to laws that affect the system requirements, and to the organizational structure. A Type 1 description has no DC9 disclosures: it presents the system as designed and implemented as of a specified date, so a change made before that date simply appears as part of the system.

```drawing
# How a mid-period system change appears in a Type 2 vs. Type 1 description (DC9)
text: Two timelines compare how a significant system change on March 1 (such as replacing backup software or an approval workflow) is described in a SOC 2 Type 2 report versus a Type 1 report. In the top Type 2 timeline (covering January 1 through June 30), DC9 applies: the description must disclose the March 1 change date and describe how the system operated both before (January to February) and after (March to June), and the service auditor tests both controls across their active months. In the bottom Type 1 timeline (speaking as of June 30 alone), DC9 does not apply: the description presents only the new system in place on June 30, with no DC9 disclosure of what operated before March 1.
svg h=560 w=1640
<text x="10" y="34" font-weight="600" fill="var(--on-tint)">Type 2 description (period: Jan 1 - Jun 30)  -  DC9 REQUIRED</text>
<rect x="10" y="64" width="540" height="86" rx="8" fill="var(--track)" />
<text x="280" y="102" text-anchor="middle" font-weight="600">Before change (Jan 1 - Feb 28)</text>
<text class="ax sm" x="280" y="136" text-anchor="middle">Old system / superseded control</text>
<line x1="575" y1="54" x2="575" y2="174" stroke="var(--green)" stroke-width="5" />
<rect x="600" y="64" width="1030" height="86" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="2" />
<text x="1115" y="102" text-anchor="middle" font-weight="600" fill="var(--on-tint)">After change (Mar 1 - Jun 30)</text>
<text class="sm" x="1115" y="136" text-anchor="middle">New system / new control</text>
<text x="575" y="212" text-anchor="middle" font-weight="600" fill="var(--on-tint)">Change date: Mar 1</text>
<text class="ax sm" x="10" y="256">Disclose change date + before and after details (DC9); auditor tests both controls.</text>
<line x1="10" y1="292" x2="1630" y2="292" stroke="var(--line)" stroke-width="2" />
<text x="10" y="342" font-weight="600">Type 1 description (as of Jun 30)  -  NO DC9 DISCLOSURE</text>
<line x1="10" y1="420" x2="1520" y2="420" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 8" />
<circle cx="575" cy="420" r="9" fill="var(--quiet)" /><text class="ax sm" x="575" y="468" text-anchor="middle">Mar 1 change (prior history not covered)</text>
<line x1="1520" y1="364" x2="1520" y2="452" stroke="var(--text)" stroke-width="5" />
<circle cx="1520" cy="420" r="14" fill="var(--text)" />
<text x="1520" y="492" text-anchor="end" font-weight="600">As of Jun 30</text>
<text class="ax sm" x="10" y="536">Presents only the new system as of June 30; no DC9 disclosure of earlier system.</text>
[phone]
svg h=720
<rect x="8" y="8" width="804" height="340" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="2" />
<text x="30" y="54" font-weight="600" fill="var(--on-tint)">Type 2 description (period of time)</text>
<text class="sm" x="30" y="96" font-weight="600" fill="var(--on-tint)">DC9 disclosure IS required</text>
<rect x="28" y="122" width="368" height="92" rx="8" fill="var(--page)" /><text x="48" y="162" font-weight="600">Before Mar 1</text><text class="ax sm" x="48" y="200">Old system/control</text>
<rect x="424" y="122" width="368" height="92" rx="8" fill="var(--page)" /><text x="444" y="162" font-weight="600">After Mar 1</text><text class="ax sm" x="444" y="200">New system/control</text>
<text class="ax sm" x="30" y="264">Must state change date and before vs. after.</text>
<text class="ax sm" x="30" y="308">Auditor tests both across their active months.</text>
<rect x="8" y="376" width="804" height="328" rx="10" fill="var(--track)" />
<text x="30" y="422" font-weight="600">Type 1 description (as of one date)</text>
<text class="ax sm" x="30" y="464" font-weight="600">NO DC9 disclosure</text>
<rect x="28" y="492" width="764" height="92" rx="8" fill="var(--page)" /><text x="48" y="532" font-weight="600">Snapshot as of June 30 only</text><text class="ax sm" x="48" y="570">Presents only the new system in operation</text>
<text class="ax sm" x="30" y="636">Prior system before March 1 is not described;</text>
<text class="ax sm" x="30" y="676">changes before the date appear as current state.</text>
```

<MultipleChoice id="MCQ-ISC-00686">

Bear Co. processes payroll for employers. The employers collect their employees' personal information, give them notice, and obtain their consent before sending it to Bear Co. Bear Co.'s draft SOC 2® description, covering privacy, lists criteria it considers not relevant. Which of the following reasons, if accurate, supports treating a criterion as not relevant?

- [o] Employers, not Bear Co., obtain the individuals' consent
  > When user entities collect the personal information and obtain consent, the choice and consent criterion (P2.1) can be identified as not relevant to Bear Co.'s system, with that reason.
- A carved-out vendor, not Bear Co., performs the activity
  > Outsourcing an activity does not make its criterion irrelevant. The criterion is met through the vendor's controls, which the description presents as CSOCs.
- Bear Co.'s written policy prohibits the activity
  > A policy forbidding an activity does not remove the risk that it happens. Bear Co. must describe the controls that prevent or detect it.
- Some of the criterion's points of focus do not apply to the system
  > Points of focus are guidance, not requirements. A criterion is still relevant, and can still be met, when some of its points of focus do not fit the system.

DC8 asks the description to identify any applicable criterion that is not relevant to the system and to explain why. A criterion is not relevant when the activity it addresses is not part of the service organization's system, as when user entities, not Bear Co., give individuals their choices and obtain consent. Two tempting reasons do not work: an activity performed by a carved-out vendor is still part of the system, met through CSOCs, and a policy prohibiting an activity calls for controls that enforce it. Points of focus never decide relevance, because management need not address every one for a criterion to be met.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00687">

Bear Co. is preparing a SOC 2® Type 1 description of its payroll system as of June 30, Year 2. On March 1, Year 2, it replaced its backup software, and the new software was in operation on June 30. Which of the following statements about how the description should handle the change is accurate?

- It gives the date of the change and how backups worked before and after
  > This is what DC9 asks for in a Type 2 description, which covers a period. A Type 1 description covers a single date.
- [o] It presents the new software, with no DC9 disclosure of the change
  > A Type 1 description presents the system as designed and implemented as of June 30, which includes the new backup software. DC9 applies only to the period a Type 2 description covers.
- It discloses the change as a system incident under DC4
  > Replacing software is a change, not an incident. A system incident is an event that required management's action and either resulted from a control failure or caused a significant failure to meet a commitment.
- It presents the old software, which operated for most of the half year
  > A Type 1 description presents the system as of its date, June 30, when the new software was in operation.

DC9 asks for the relevant details of significant changes to the system and controls during the period, including the date of each and how the system differed before and after. It applies only to a Type 2 description, which covers a period. A Type 1 description presents the system as designed and implemented as of a specified date, here June 30, Year 2, so it describes the new backup software as part of the system and need not describe how backups worked before March 1.

</MultipleChoice>

#### Not Relevant Versus Not Met {/* #not-relevant-versus-not-met */}

<Picture name="test-center" />

A third tempting reason for calling a criterion not relevant is that the service organization has no controls for it. That turns the test around. A criterion is **not relevant** when the activity or risk it addresses is not part of the system. It is **not met** when the activity is part of the system but the controls to address it are missing or do not work. A missing control is a finding about the controls: the service auditor evaluates it as a possible design deficiency, which can lead to modified opinions on the controls. Calling the criterion not relevant would hide that deficiency, so the DC8 statement is itself a description misstatement, and if management refuses to treat the criterion as relevant, an applicable criterion has been omitted, which leads to a disclaimer of opinion or withdrawal.

The question to ask is whether the system does what the criterion is about. If the system stores confidential information, that information is eventually disposed of; if it keeps backups and a recovery plan, the plan is meant to be tested.

**Example:** Grizzly Inc.'s SOC 2® examination covers security and confidentiality. Its draft lists criterion C1.2, on disposing of confidential information, as not relevant because Grizzly has no procedure for deleting customers' documents after their contracts end. Grizzly stores confidential documents and keeps them after customers leave, so disposal is part of its system. C1.2 is relevant, and with no disposal procedure, the service auditor evaluates whether it is met; most likely it is not.

<MultipleChoice id="MCQ-ISC-00688">

Panda Industries backs up customer data nightly and has a written recovery plan but has never tested a restore or the plan. Its draft SOC 2® Type 2 description, covering availability, lists criterion A1.3, on testing recovery plan procedures, as not relevant because Panda performs no such testing. How should the service auditor view this statement?

- [o] As a misstatement, since A1.3 is relevant to Panda's system
  > Panda has backups and a recovery plan, so testing them is part of its system and A1.3 applies. The missing testing is a possible design deficiency for the service auditor to evaluate, not a reason to drop the criterion.
- As acceptable, since the statement about Panda's testing is accurate
  > An accurate description of a gap does not make a criterion irrelevant. Relevance depends on whether the activity is part of the system, not on whether controls exist.
- As acceptable, since the draft gives the reason that DC8 requires
  > DC8 asks for a reason, but the reason must be a valid one. Having no controls is not a valid reason.
- As a misstatement, since A1.3 must be met through CSOCs at a vendor
  > Nothing in the facts involves a vendor. CSOCs apply when a subservice organization performs part of the activity; here Panda performs it, or should.

A criterion is not relevant only when the activity or risk it addresses is not part of the system. Panda keeps backups and a recovery plan to meet its availability commitments, so testing the plan is part of its system, and A1.3 applies. That Panda performs no testing makes the criterion likely not met, a possible design deficiency the service auditor evaluates for the opinions on the controls. The DC8 statement is a description misstatement; if management refused to treat A1.3 as relevant, an applicable criterion would be omitted, leading to a disclaimer of opinion or withdrawal.

</MultipleChoice>

---

## Understanding the System and Its Boundaries {/* #understanding-the-system-and-its-boundaries */}

<Picture name="watched-count" />

Before judging a description, the service auditor builds its own understanding of the system: the services, the components that provide them, how the system connects to other systems, where its boundaries lie, and how management prepared the description. That understanding is the yardstick: if the vendor list shows a provider the system depends on, the service auditor expects DC7 disclosures; if the change log shows a new platform, it expects DC9 disclosures.

| Procedure | What It Shows |
|---|---|
| **Inquiry** of management, IT, security, operations, and support staff | How the system works, who does what, recent incidents and changes; never enough alone |
| **Inspection** of contracts and service level agreements | The services and commitments (DC1, DC2) |
| **Inspection** of network diagrams, asset inventories, the vendor list, and the incident and change logs | Components, interfaces, possible subservice organizations, incidents (DC4), and changes (DC9) |
| **Reading** subservice organizations' SOC reports | Whether the assumed CSOCs operate there, and any CUECs that fall on the service organization |
| **Observation** and **walkthroughs** | Whether the system and controls the description presents have been implemented |

<Picture name="tilted-scale" />

A subservice organization's own SOC report usually lists CUECs of its own. The service organization is that provider's user entity, so those controls fall on it: if it does not perform them, the provider's controls may not work as the service organization assumes. The service auditor looks for them among the service organization's controls for monitoring the provider.

A **walkthrough** follows one transaction or event from origination to final disposition through the same people, systems, and documents the staff use, asking at each step what happens and inspecting the evidence. The technique is the one in [Reconciling and Improving Processes](../data-management/reconciling-and-improving-processes.md#the-walkthrough), with the same limit: it shows that a control exists, not that it operated all period (see [What a Walkthrough Does Not Show](../data-management/reconciling-and-improving-processes.md#what-a-walkthrough-does-not-show)).

<MultipleChoice id="MCQ-ISC-00689">

Polar Inc.'s draft SOC 2® Type 2 description states that no significant system incidents occurred during the period. Which of the following procedures would give the service auditor the best basis for its own expectation of the incidents the description should disclose under DC4?

- Inquire of the chief information officer whether any incidents occurred
  > Inquiry is a useful start, but it is never enough alone, and here it would simply repeat management's view, which the draft already states.
- Inspect Polar's subscription agreements and service level agreements
  > Contracts and service level agreements show the services and commitments (DC1 and DC2). They do not show what happened during the period.
- [o] Inspect the incident log and help desk event records
  > The incident log and help desk records show the events that occurred during the period and how Polar classified them, so the service auditor can judge which were incidents that DC4 requires to be disclosed.
- Walk through one customer's support request from receipt to resolution
  > A walkthrough shows that the system and controls have been implemented. One request says little about which incidents occurred during the period.

Before judging the description, the service auditor builds its own understanding of the system and uses it to set an expectation for each criterion. For DC4, the incident log and the help desk or ticketing records show the system events that occurred during the period and how management classified them. The service auditor reevaluates that classification and expects the description to disclose the incidents that resulted from control failures or caused a significant failure to meet a commitment or requirement. Inquiry, contracts, and walkthroughs support other parts of the understanding.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00690">

Bear Co.'s SOC 2® Type 2 description carves out Kingfisher Industries, which hosts its servers. Kingfisher's own SOC 2® report lists a CUEC: customers review monthly which of their staff may enter the data center and ask Kingfisher to remove those who no longer need access. What should Bear Co.'s service auditor expect to find?

- Bear Co.'s description listing the review as a CUEC for Bear Co.'s own clients
  > Bear Co.'s clients have no role at Kingfisher's data center. The CUEC falls on Kingfisher's customer, which is Bear Co.
- [o] Bear Co. performing the review as one of its controls over Kingfisher
  > Bear Co. is Kingfisher's user entity, so Kingfisher's CUEC is a control Bear Co. must perform for the physical access controls it relies on to work. It belongs among Bear Co.'s controls for monitoring Kingfisher.
- Evidence that Kingfisher's own staff perform the monthly review
  > The review is not Kingfisher's control; Kingfisher's design assumes its customers perform it. And under the carve-out method, Kingfisher's controls are not tested.
- Nothing, since Kingfisher's report is outside Bear Co.'s examination
  > Kingfisher's controls are carved out, but Bear Co.'s own controls, including those Kingfisher's design assumes Bear Co. performs, are part of Bear Co.'s system.

Reading a subservice organization's SOC report helps the service auditor understand the system in two ways: it shows whether the controls the service organization assumes the provider performs (the CSOCs) are covered there, and it lists the provider's own CUECs. Because Bear Co. is Kingfisher's customer, Kingfisher's CUECs are controls Bear Co. itself must perform, or Kingfisher's controls may not work as Bear Co. assumes. The service auditor therefore expects to find the monthly review of who may enter the data center among Bear Co.'s controls over Kingfisher.

</MultipleChoice>

### Worked Example: Bear Co.'s Payroll System {/* #worked-example-bear-cos-payroll-system */}

**Bear Co.** processes payroll for 640 small businesses and is having a SOC 2® Type 2 examination of its payroll system for 2026, covering security and availability. Employers upload hours through a client portal. The payroll application, on servers in **Kingfisher Industries**' data center (carved out), calculates pay, sends a direct deposit file to Bear Co.'s bank, and posts payroll registers to the portal. From inquiries, the network diagram, the vendor list, and a walkthrough of one client's payroll run, the service auditor tests management's proposed boundaries:

| Item | Inside or Outside? |
|---|---|
| 1. Client portal, payroll application, and databases | Inside |
| 2. Kingfisher's data center and servers | Inside, presented by the carve-out method |
| 3. Employers' own timekeeping systems | Outside |
| 4. Direct deposit file sent to the bank | Inside through transmission; the bank's processing is outside |
| 5. SIEM tool and vulnerability scanner | Inside |
| 6. Client service line and email box for reporting problems | Inside |
| 7. Billing system that invoices clients | Outside, and the description says so |
| 8. New-client data conversion by a separate team and toolset | Outside, and the description says so |
| 9. Bear Co.'s human resources system | Outside, but the termination notice it sends to IT is inside |
| 10. Office cleaning company | Outside |

<Picture name="signs-report" />

One question decides each item: is it needed to provide the payroll service or to meet Bear Co.'s commitments? Items 1 and 2 are the software, data, and infrastructure of the service; Kingfisher's controls are not tested under the carve-out method, but its services are part of the system, so the description discloses them and lists the CSOCs. Items 3 and 4 mark the edges, where data arrives ready to process and leaves for the bank. Item 5 operates Bear Co.'s security controls, and item 6 is how clients report errors and security concerns, which criterion CC2.3 and the incident criteria depend on. Items 7 and 8 are legitimately out, but a reader could assume the examination covered them, so the description names them. Item 9 is split: the HR system is not part of the service, but its termination notice starts the procedure for removing a departing employee's access. Item 10 has nothing to do with the service.

```drawing
# Five system components inside Bear Co.'s boundary vs. what stays outside
text: A system boundary diagram for Bear Co.'s payroll system. Inside the green boundary box on the left sit all five DC3 components needed to provide the service and meet commitments: Infrastructure (servers, SIEM, vulnerability scanner, plus Kingfisher's data center shown as a carved-out sub-box with CSOCs), Software (client portal, payroll app, databases), People (IT ops, security, client support line), Procedures (access removal triggered by HR's termination notice, change management, incident response), and Data (uploaded hours through direct deposit file sent to the bank). Outside the boundary on the right sit items not needed to provide the service: explicitly excluded functions that could confuse readers (client billing system and separate new-client data conversion), Bear Co.'s HR system (split so only the termination notice crosses inside), and edge or unrelated systems (employers' timekeeping, bank processing, and office cleaning).
svg h=690 w=1640
<rect x="10" y="10" width="1020" height="668" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="34" y="54" font-weight="600" fill="var(--on-tint)">INSIDE SYSTEM BOUNDARY (5 DC3 components)</text>
<rect x="34" y="76" width="972" height="106" rx="8" fill="var(--page)" />
<icon name="server" x="78" y="106" size="42" class="green" /><text x="120" y="118" font-weight="600">1. Infrastructure</text><text class="ax sm" x="120" y="158">Servers, SIEM, scanner; Kingfisher (carved out)</text>
<rect x="34" y="198" width="972" height="98" rx="8" fill="var(--page)" />
<icon name="layers" x="78" y="226" size="42" class="green" /><text x="120" y="238" font-weight="600">2. Software</text><text class="ax sm" x="120" y="276">Client portal, payroll app, production databases</text>
<rect x="34" y="312" width="972" height="98" rx="8" fill="var(--page)" />
<icon name="users" x="78" y="340" size="42" class="green" /><text x="120" y="352" font-weight="600">3. People</text><text class="ax sm" x="120" y="390">IT ops, security staff, client support line</text>
<rect x="34" y="426" width="972" height="106" rx="8" fill="var(--page)" />
<icon name="clipboard-check" x="78" y="456" size="42" class="green" /><text x="120" y="468" font-weight="600">4. Procedures</text><text class="ax sm" x="120" y="508">Access removal (HR notice), changes, IR</text>
<rect x="34" y="548" width="972" height="108" rx="8" fill="var(--page)" />
<icon name="database" x="78" y="580" size="42" class="green" /><text x="120" y="592" font-weight="600">5. Data</text><text class="ax sm" x="120" y="632">Uploaded hours through bank direct deposit file</text>
<rect x="1066" y="10" width="564" height="668" rx="14" fill="var(--track)" stroke="var(--road)" stroke-width="3" stroke-dasharray="10 8" />
<text x="1090" y="54" font-weight="600">OUTSIDE THE BOUNDARY</text>
<rect x="1090" y="76" width="516" height="176" rx="8" fill="var(--page)" />
<text x="1112" y="114" font-weight="600">Name explicitly as outside</text>
<text class="ax sm" x="1112" y="156">Client billing / invoicing</text>
<text class="ax sm" x="1112" y="196">Separate client conversion</text>
<text class="ax sm" x="1112" y="236">(avoids confusing readers)</text>
<rect x="1090" y="272" width="516" height="176" rx="8" fill="var(--page)" />
<text x="1112" y="310" font-weight="600">Split system (HR)</text>
<text class="ax sm" x="1112" y="352">Bear's HR stays outside, but</text>
<text class="ax sm" x="1112" y="392">its termination notice enters</text>
<text class="ax sm" x="1112" y="432">to trigger access removal</text>
<pointer from="1090 412" to="1014 478" class="green" bend="0" />
<rect x="1090" y="468" width="516" height="188" rx="8" fill="var(--page)" />
<text x="1112" y="508" font-weight="600">Edges &amp; unrelated items</text>
<text class="ax sm" x="1112" y="552">Employers' timekeeping</text>
<text class="ax sm" x="1112" y="592">Bank's own processing</text>
<text class="ax sm" x="1112" y="632">Office cleaning company</text>
[phone]
svg h=980
<rect x="8" y="8" width="804" height="540" rx="12" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="30" y="52" font-weight="600" fill="var(--on-tint)">INSIDE BOUNDARY (5 DC3 components)</text>
<rect x="28" y="74" width="764" height="82" rx="8" fill="var(--page)" /><text x="48" y="108" font-weight="600">1. Infrastructure</text><text class="ax sm" x="48" y="142">Servers, SIEM, Kingfisher (carved out)</text>
<rect x="28" y="168" width="764" height="82" rx="8" fill="var(--page)" /><text x="48" y="202" font-weight="600">2. Software</text><text class="ax sm" x="48" y="236">Portal, payroll app, production DBs</text>
<rect x="28" y="262" width="764" height="82" rx="8" fill="var(--page)" /><text x="48" y="296" font-weight="600">3. People</text><text class="ax sm" x="48" y="330">IT ops, security, client support line</text>
<rect x="28" y="356" width="764" height="82" rx="8" fill="var(--page)" /><text x="48" y="390" font-weight="600">4. Procedures</text><text class="ax sm" x="48" y="424">Access removal (HR notice), changes, IR</text>
<rect x="28" y="450" width="764" height="82" rx="8" fill="var(--page)" /><text x="48" y="484" font-weight="600">5. Data</text><text class="ax sm" x="48" y="518">Uploaded hours through bank transfer</text>
<rect x="8" y="576" width="804" height="390" rx="12" fill="var(--track)" stroke="var(--road)" stroke-width="3" stroke-dasharray="10 8" />
<text x="30" y="620" font-weight="600">OUTSIDE THE BOUNDARY</text>
<text x="30" y="672" font-weight="600">Name explicitly as outside:</text>
<text class="ax sm" x="30" y="712">Client billing; separate new-client conversion</text>
<text x="30" y="768" font-weight="600">Split system (HR):</text>
<text class="ax sm" x="30" y="808">HR is out, except termination feed sent to IT</text>
<text x="30" y="864" font-weight="600">Edges &amp; unrelated:</text>
<text class="ax sm" x="30" y="904">Employers' timekeeping, bank's processing,</text>
<text class="ax sm" x="30" y="942">and Bear Co.'s office cleaning company</text>
```

<MultipleChoice id="MCQ-ISC-00691">

Grizzly Inc. provides a cloud document storage service and is having a SOC 2® examination covering security. Management is deciding which items fall inside the boundaries of the system. Which of the following is most likely inside the boundaries?

- The website Grizzly uses to market the service to prospects
  > Marketing the service is not needed to provide it or to meet Grizzly's security commitments, so the website can stay outside.
- The billing system that invoices customers each month
  > Invoicing user entities is the description criteria's own example of a function that may lie outside the system. The description should say it is outside if users might assume otherwise.
- The general ledger system Grizzly uses for its own books
  > Grizzly's own accounting is not part of the service it provides to customers, so its general ledger is outside the system.
- [o] The key management service that encrypts stored documents
  > Encryption protects the stored documents, so the service that manages the keys operates security controls and is needed to meet the commitments. Tools that help operate controls are inside.

The boundaries of a system are the specific aspects of the infrastructure, software, people, procedures, and data needed to provide the services and meet the commitments. One question decides each item: is it needed to provide the service or to meet the commitments? Tools that operate controls, such as encryption key management, firewalls, and SIEM tools, are inside. Marketing, billing, and the company's own accounting are not needed to provide the service, so they can lie outside; when users might be confused, the description says clearly that a function is outside.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00692">

Polar Inc.'s SOC 2® examination of Polar Ledger covers security. Each day, the human resources system, which keeps the records of Polar's own employees, sends a file of departures and job changes to an identity management tool that disables or adjusts their access to the Polar Ledger production environment. How should Polar's description treat the human resources system?

- [o] Outside, except for the daily file that triggers access changes
  > The HR system is not part of the service, but the file it sends starts the procedure that removes or adjusts access to production, which the security commitments depend on. That part is inside.
- Entirely inside the boundaries, since it holds records about the system's people
  > Personnel records for Polar's own staff are not needed to provide Polar Ledger. Only the part of the HR system that starts access changes is.
- Entirely outside, since it serves only Polar's own employees
  > Most of the HR system is outside, but the daily file is part of the access procedure. Treating it as outside would remove the trigger for a key security control from the system.
- As a subservice organization presented by the carve-out method
  > A subservice organization is a vendor. Polar's own HR system is not a vendor; the question is only where the boundaries lie.

One question decides each item: is it needed to provide the service or to meet the commitments? An HR system that keeps records for the service organization's own employees is not part of the service, so most of it lies outside. The daily file of departures and job changes is different: it starts the procedure that removes or adjusts access to the production environment, which Polar's commitment to restrict access to authorized users depends on. The boundary therefore splits the system.

</MultipleChoice>

### Management's Process for Preparing the Description {/* #managements-process-for-preparing-the-description */}

<Picture name="torn-report" />

The description is management's, and so is the work of getting it right. Management needs a process that gives it a reasonable basis for its assertion that the description meets the criteria, and the service auditor's understanding of the system includes how that process worked. A weak process makes misstatements more likely, so it calls for more corroboration.

A sound process gathers each disclosure from the people and records that know it: commitments from the contracts and the legal team, incidents from the incident log and the security team, changes from the change records, vendors from procurement and the vendor list, and each control from the people who perform it. Someone outside the drafting team, such as the control owners or internal audit, then reviews the draft against the criteria before management signs its assertion.

Some signs point the other way: last year's description rolled forward with only the dates changed, a draft written by marketing staff who do not operate the system, or no review by the people who perform the controls. A rolled-forward description is especially risky, because what it misses is exactly what is new in the year: the incidents, the vendors, and the significant changes.

**Example:** Panda Industries prepared its draft by copying last year's description and changing the period dates. During the year it replaced its ticketing system and added a second hosting provider. The service auditor expects the draft to miss the change (DC9), the new provider (DC7), and possibly incidents recorded in the new ticketing system (DC4), so it plans more procedures on those disclosures.

<MultipleChoice id="MCQ-ISC-00693">

Kodiak Corp. provides managed hosting to 300 customers. During Year 2 it moved its backups to a new storage vendor and reorganized its operations team. Kodiak's compliance director describes how the draft of its Year 2 SOC 2® Type 2 description was prepared. Which of the following facts most increases the risk that the draft omits required disclosures?

- The draft is organized by the components of internal control
  > Management may organize the description however it likes, as long as every required disclosure appears. The structure says nothing about whether disclosures are missing.
- The security team drafted the incident section from the incident log
  > Drafting the incident disclosures from the incident log, with the people who handle incidents, is what a sound process does.
- Each control owner reviewed the description of the control
  > Review by the people who perform the controls makes the control descriptions more likely to be accurate, not less.
- [o] The draft is last year's description with new period dates
  > A description rolled forward with only its dates changed misses what is new in the year, here the new storage vendor and the reorganization, which are exactly the vendors and changes DC7 and DC9 ask about.

Management needs a process that gives it a reasonable basis for its assertion, and the service auditor's understanding of the system includes how the description was prepared. A sound process draws each disclosure from the people and records that know it and has the draft reviewed against the criteria. A description copied from last year with only the dates changed is a warning sign, because it will miss what changed during the year. Kodiak changed a vendor and its organization, so the service auditor expects gaps under DC7 and DC9 and plans more procedures there. The number of customers does not affect the answer.

</MultipleChoice>

### Records That Reveal Incidents and Changes {/* #records-that-reveal-incidents-and-changes */}

<Picture name="cloud-desk" />

The incident log and the change log are management's own records of what went wrong and what changed, so a description built from them inherits their gaps: an outage nobody logged as an incident, or a reorganization that no change ticket records. To test whether the DC4, DC7, and DC9 disclosures are complete, the service auditor also reads records kept for other purposes, which can reveal events the logs miss:

| Record | What It Can Reveal |
|---|---|
| Schedule of service credits paid to customers | Missed availability or performance commitments (DC4) |
| Customer complaints and escalated help desk tickets | Outages, errors, and security concerns never logged as incidents (DC4) |
| Minutes of the board, audit committee, and IT steering committee | Decisions on platforms, providers, and reorganizations (DC7, DC9) |
| Correspondence with regulators and breach notifications | Incidents that triggered legal duties (DC4) |
| Accounts payable vendor file and new contracts | Providers missing from the vendor list (DC7) |

Each record sets an expectation that the description must answer.

**Example:** Bear Co.'s incident log shows no availability incidents for the year, but its schedule of service credits shows credits paid to 300 clients for an outage in August. The service auditor expects to find the outage in the incident log and, because Bear Co. missed its availability commitment to those clients, considers whether it was a significant failure that DC4 requires the description to disclose.

<MultipleChoice id="MCQ-ISC-00694">

Grizzly Inc.'s contract commits to 99.9% availability each month and gives customers a service credit for any month below that. Its incident log shows no availability incidents during the period of its SOC 2® Type 2 examination. Which of the following records would best help the service auditor test whether the log is complete?

- [o] The schedule of service credits Grizzly paid during the period
  > A credit is paid only when availability fell below the commitment, so any credit points to an outage that the incident log should show and the description may need to disclose.
- The availability commitment in Grizzly's service level agreement
  > The agreement shows what Grizzly promised, which the service auditor already knows. It says nothing about what happened during the period.
- The list of administrator accounts in Grizzly's cloud console
  > Administrator accounts bear on access controls, not on whether outages occurred.
- Management's written representation that the log is complete
  > A representation repeats management's view. Testing completeness calls for a record kept for another purpose that could contradict the log.

The incident log is management's own record, so testing whether it is complete calls for a record kept for another purpose. Because Grizzly pays a credit for any month below 99.9%, the schedule of credits lists every month in which availability fell short, and each one points to an outage the log should contain. If the schedule shows credits, the service auditor expects the related outage in the log and considers whether it was a significant failure that DC4 requires the description to disclose.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00695">

Kodiak Corp. provides managed hosting and is having a SOC 2® Type 2 examination covering security. Its change log, which lists 85 changes for the period, records only software and infrastructure changes. Which of the following records would best help the service auditor learn whether Kodiak made significant changes to its organizational structure or its security personnel during the period?

- The accounts payable vendor file and new contracts
  > The vendor file and contracts reveal new providers, which bear on DC7. Reorganizations and personnel changes do not appear there.
- The schedule of service credits paid to customers
  > Service credits reveal missed commitments, which bear on DC4. They say nothing about how Kodiak is organized.
- [o] The minutes of board and IT steering committee meetings
  > Decisions to reorganize, to move the security function, or to replace key personnel are made and recorded by the board and its committees, so the minutes are where such changes show up.
- The firewall configuration reports prepared each quarter
  > Firewall reports show technical settings, whose changes belong in the change log. They do not show changes in structure or personnel.

Change logs record what goes through change management, typically software and infrastructure. Decisions to reorganize, to move the security function, or to replace key people are made and recorded elsewhere, most often in the minutes of the board and its committees, such as an IT steering committee. DC9's examples of significant changes include changes to IT and security personnel and to the organizational structure, so the service auditor reads the minutes to set its expectation. Vendor files point to new providers under DC7, service credits to missed commitments under DC4, and firewall reports to technical settings.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| Purpose | Informs users, sets the scope of the opinion on controls, and is itself a subject matter of the opinion |
| Preparer | Service organization management; the service auditor evaluates it and should not draft it |
| SOC 1® criteria | Management's criteria, which must include the eight minimum SOC 1® elements; opinion on **fair presentation** |
| SOC 2® criteria | DC1-DC9 in DC section 200; opinion on presentation **in accordance with the description criteria** |
| Boundaries | The components needed to provide the services; say what is outside when users might be confused |
| Understanding | Inquiry, inspection, observation, subservice organizations' reports, and walkthroughs set the expectations the draft is compared with |
| Not in accordance | States or implies components or controls that do not exist, omits or distorts relevant information, or makes claims that cannot be evaluated |

---

## Common Traps {/* #common-traps */}

- **DC4 is not only about breaches.** An outage that causes a significant failure to meet an availability commitment is a system incident.
- **Carved out does not mean not relevant.** A criterion met through a subservice organization's controls is still relevant; the description points to the CSOCs.
- **A vendor is a subservice organization when its controls are necessary**, not because its contract is large.
- **CUECs are not every customer duty.** They are the controls the system's design assumes customers perform.
- **The description covers the whole period.** A year-end description hides a mid-year change; DC9 asks for the date and the before and after.
- **Disclosure does not cure.** A disclosed incident can still come with a modified opinion on the controls, and an unmodified opinion on the description says nothing about whether controls work.
- **"Outside the boundaries" needs a reason.** A component that reaches customer data or receives incident reports is almost never outside.

<MultipleChoice id="MCQ-ISC-00696">

Polar Inc.'s SOC 2® examination covers security and availability. Its largest vendor contract, \$2 million a year, is with an advertising agency, and one of its smallest, \$40,000 a year, is with a firm that runs and secures nightly backups of customer data. Which of the following vendors is most likely a subservice organization under DC7?

- The advertising agency that runs Polar's campaigns
  > Contract size does not matter. Marketing is not part of the system that provides the service, and no commitment depends on the agency's controls.
- The law firm that drafts Polar's customer contracts
  > Drafting contracts supports Polar's business but is not part of the system, and the law firm's controls are not needed to meet the commitments.
- [o] The firm that runs and secures the nightly backups
  > Backups are part of the system, and the firm's controls over them are needed, with Polar's, to meet the availability commitments and protect customer data. A small contract does not change that.
- The company that hosts Polar's marketing website
  > The marketing website can lie outside the boundaries, so the company hosting it is not needed to provide the service or meet the commitments.

A vendor is a subservice organization when it performs services that are part of the system and its controls are necessary, together with the service organization's, to meet the commitments and requirements, not because its contract is large. The backup firm meets both conditions, so DC7 requires the description to present it by the inclusive or carve-out method and to cover Polar's monitoring of it. The advertising agency, the law firm, and the website host, whatever they cost, do nothing the system's commitments depend on.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00697">

Panda Industries' customers report outages and suspected security problems through a help desk portal, licensed from another company, that routes each report to Panda's incident response team. Management wants the portal outside the boundaries in its SOC 2® description because it "is not part of the product." How should the portal be treated?

- Outside, since the portal is software licensed from another company
  > Who wrote the software does not decide the boundaries. Licensed software that is needed to provide the service or meet the commitments is a component of the system.
- Outside, since it is not part of the product customers buy
  > The boundaries cover what is needed to provide the services and meet the commitments, not just the product customers see. Incident response depends on the portal.
- Outside, as long as the description says so clearly
  > Saying clearly that a function is outside suits functions that really are outside, such as invoicing. A component needed to meet the commitments cannot be moved outside by saying so.
- [o] Inside, since incident reports from customers arrive through it
  > The portal is how customers report outages and security problems, which the communication and incident response criteria depend on, so it is needed to meet the commitments.

A component that receives incident reports or reaches customer data is almost never outside the boundaries. The help desk portal is the channel through which customers tell Panda about failures and security problems, which criterion CC2.3 and the incident response criteria depend on, so it belongs inside whoever wrote it. If management insisted on placing it outside, the service auditor would evaluate the misstatement under DC3 and, if it were material, modify the opinion on the description.

</MultipleChoice>

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00071 */} Which SOC 2® description criterion does a Type 1 description never address, and which three SOC 2® criteria have no counterpart in the minimum SOC 1® description elements?

2. {/* #PRB-ISC-00072 */} **Kodiak Hosting**'s SOC 2® description says three things are outside the boundaries of its managed hosting system: the system that bills customers, the migration of new customers' data (done by a separate team with separate tools), and the vulnerability scanner the security team runs weekly. Evaluate each.

3. {/* #PRB-ISC-00073 */} During its SOC 2® Type 2 period, **Panda Industries** had two events. A denial-of-service attack was absorbed by its traffic filtering with no downtime. Later, an engineer whose production access should have been removed after a change of jobs deleted a customer database by mistake, and six hours of transactions were lost before it was restored. Which must the description disclose under DC4, and what must the disclosure include?

4. {/* #PRB-ISC-00074 */} Panda Industries processes health claims for employers, and its SOC 2® examination includes privacy. The employers collect their employees' personal information and give them notice and choices. Panda's draft says P2.1 (choice and consent) is not relevant because the employers handle consent, and that the criteria on disclosure to third parties are not relevant because Panda's policy forbids such disclosures. Evaluate both statements.

:::tip[Answers]

1. **DC9**, significant changes during the period, applies only to a Type 2 description, which covers a period. **DC2** (service commitments and system requirements), **DC4** (system incidents), and **DC8** (criteria not relevant) have no counterpart in the minimum SOC 1® description elements; SOC 1® relies instead on management's control objectives, which the service auditor judges for reasonableness.

2. The **billing system** can be outside: invoicing user entities is the description criteria's own example of a function that may be outside the system. The **migration** can be outside if it really is a separate system, but the description should say so clearly, since readers might assume the examination covered it. The **vulnerability scanner** belongs inside: tools that help operate controls are likely part of the system, and the controls that rely on it cannot be evaluated without it.

3. The **database deletion**. It resulted from a control that did not operate effectively (access was not removed when the engineer changed jobs), and losing six hours of transactions is likely a significant failure to meet commitments. The disclosure gives its **nature**, **timing**, and **extent (or effect) and disposition**, without detail that would help an attacker. The denial-of-service attack is a system event the controls handled as designed, with no failure to meet a commitment, so it ordinarily need not be disclosed.

4. The **P2.1 statement is acceptable** with its reason: when user entities collect the information and provide choice and consent, P2.1 can be disclosed as not relevant to Panda's system. The **third-party statement is not**: a policy prohibiting an activity does not make a criterion irrelevant, so Panda must describe the policies and the controls that prevent or detect such disclosures.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00698">

Polar Inc. has a SOC 2® Type 2 report on Polar Ledger, and Bear Co. has a SOC 1® Type 2 report on its payroll system. Which of the following readers could be a specified party of Polar's report but could not be an intended user of Bear Co.'s report?

- The external auditor of a company that uses the service
  > A user auditor is an intended user of a SOC 1® report: it uses the description to understand the part of its client's information system that runs at the service organization, as the auditing standards for service organizations require.
- [o] A business deciding whether to become a customer
  > A prospective customer is not a user entity, so it is not among the intended users of a SOC 1® report. It can be a specified party of a SOC 2® report, using the description to judge the risks of doing business with the service organization.
- A company that used the service during the period
  > A user entity of the system during the period is an intended user of a SOC 1® report, as well as a likely specified party of a SOC 2® report.
- The management of the service organization itself
  > A SOC 1® report is intended for the service organization's management as well as for user entities and their auditors.

Use of a SOC 1® report is restricted to the service organization's management, user entities of the system during some or all of the period, and the auditors of those user entities' financial statements, who rely on the description when auditing user entities that use service organizations. A SOC 2® report's specified parties can be broader: besides user entities, they may include business partners, prospective customers, and regulators who know enough about the service to understand the report. A business still deciding whether to buy the service fits only the second group.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00699">

Bear Co. prepares two descriptions of its payroll system: one for a SOC 2® examination, which presents its principal service commitments and system requirements, and one for a SOC 1® examination. In the SOC 1® description, what plays the role that the commitments and requirements play in the SOC 2® description?

- The Trust Services Criteria that apply to the system
  > The Trust Services Criteria measure a SOC 2® system's controls. They have no place in a SOC 1® description.
- The complementary user entity controls it lists
  > Both kinds of description list CUECs. They are controls the design assumes user entities perform, not the goals the service organization's controls aim at.
- The classes of transactions the system processes
  > The classes of transactions describe the services, the first minimum SOC 1® description element. They say what the system processes, not what its controls are meant to achieve.
- [o] The control objectives that management specifies
  > A SOC 1® description is built around control objectives that management specifies, which the service auditor judges for reasonableness, much as a SOC 2® description is built around commitments and requirements.

A SOC 2® description is built around the service organization's principal commitments and system requirements, with the Trust Services Criteria as the measure of its controls. A SOC 1® description has no section for commitments and requirements: control objectives that management specifies play that role, and the SOC 1® attestation standards direct the service auditor to judge whether they are reasonable in the circumstances. CUECs and classes of transactions appear in a SOC 1® description too, but neither sets the goals the controls must meet.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00700">

In Bear Co.'s SOC 1® Type 2 examination, the service auditor follows one employer's payroll run from the upload of hours to the posting of payroll registers, through the same people, systems, and documents the staff use, and observes each control the description states. What does this procedure mainly give evidence about?

- Whether the controls operated effectively throughout the period
  > A walkthrough follows one run, so it shows that controls exist, not that they operated throughout the period. In a Type 2 examination, tests of operating effectiveness answer that.
- Whether the control objectives are reasonable in the circumstances
  > Whether the objectives are reasonable depends on whether they cover the services that affect user entities' financial reporting, a judgment the walkthrough does not answer.
- [o] Whether the controls stated in the description were implemented
  > Following a run through the same people, systems, and documents and observing each control shows that the controls the description states are in place, one of the fair-presentation matters the SOC 1® attestation standards direct the service auditor to evaluate.
- Whether the CUECs are complete and adequately described
  > CUECs are controls that user entities perform. Watching Bear Co.'s own staff process a payroll run does not show whether the CUECs are complete.

In evaluating whether a SOC 1® description is fairly presented, the SOC 1® attestation standards direct the service auditor to consider, among other matters, whether the controls stated in the description were implemented. A walkthrough is the usual evidence: it follows one transaction through the same people, systems, and documents the staff use and shows that each control exists. Its limit is the one every walkthrough has: a single run shows that a control is in place, not that it operated throughout the period, which tests of operating effectiveness address.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00701">

A Year 2 state law raised the period for which Kodiak Corp. must keep medical claims records from seven years to ten, and on June 1, Year 2, Kodiak changed its retention and deletion procedures to comply. How should its SOC 2® Type 2 description for Year 2, covering confidentiality, address the law and Kodiak's response?

- [o] Present the ten-year requirement under DC2 and the June 1 change under DC9
  > The new retention period is a system requirement that comes from law, so DC2 presents it. Changing the procedures on June 1 was a significant change during the period, so DC9 gives its date and how retention worked before and after.
- Present the ten-year requirement under DC2 only, since the law itself sets it
  > DC2 presents the requirement as it now stands, but a Type 2 description covers the whole period. DC9 asks for the June 1 change, with how retention and deletion worked before and after it.
- Present the change under DC9 only, since laws are outside the system
  > System requirements include those that come from laws and regulations, so the ten-year requirement belongs among the principal requirements DC2 asks for.
- Disclose the change as a system incident under DC4, with its timing
  > A change is not an incident: nothing failed and no commitment was missed. DC9, not DC4, covers changes, including changes to laws that affect the system requirements.

System requirements include those that arise from laws and regulations, so the ten-year retention period is one of the principal system requirements DC2 asks the description to present. DC9 asks a Type 2 description for the relevant details of significant changes during the period, and its examples include changes to laws that affect the system requirements. Kodiak's description therefore gives the date of the change, June 1, Year 2, and how retention and deletion worked before it (seven years) and after it (ten years). Nothing failed, so DC4 does not apply.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00702">

Under description criterion DC3, Bear Co.'s SOC 2® description presents the components of its payroll system. Each pay period, Bear Co.'s payroll application produces a payroll register for each of its 640 employers and posts it to the client portal. As which of the following components should the description present the payroll registers?

- Infrastructure
  > Infrastructure is the physical and virtual resources, such as the servers the portal runs on, not the information they hold.
- Software
  > The payroll application that produces the registers is software. The registers it produces are not.
- Procedures
  > Producing and posting the registers are procedures, but the registers themselves are what the procedures handle.
- [o] Data
  > Data are the information the system uses and supports, including transaction streams, files, databases, and output. The registers are output.

DC3 asks the description to present the system's components: infrastructure, software, people, procedures, and data. Data are the information used and supported by the system, and the examples include output. The payroll registers are output, so they are data; the application that produces them is software, the servers it runs on are infrastructure, and the steps for producing and posting them are procedures. The number of employers does not affect the answer.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00703">

Grizzly Inc.'s SOC 2® Type 2 examination covers security and confidentiality. Four events occurred during the period, and none resulted from a control that was not suitably designed or not operating effectively. Which of the following most likely requires disclosure as a system incident under DC4?

- A denial-of-service attack that its traffic filtering absorbed in full
  > The filtering handled the attack as designed, with no downtime. It is a system event the controls dealt with, not an incident DC4 requires.
- [o] A theft of confidential files that the law required Grizzly to report
  > Theft of sensitive information and disclosure required by law are signs that point toward disclosure. Even with no control failure, losing customers' confidential files is a significant failure to meet Grizzly's confidentiality commitments.
- A phishing email that an employee reported before anyone clicked on it
  > The employee's report is the control working. Nothing was compromised and no commitment was missed.
- A two-minute slowdown during a system upgrade announced to customers
  > A brief slowdown during an announced upgrade caused no significant failure to meet any commitment.

DC4 requires disclosure of incidents that resulted from controls not suitably designed or operating effectively, or that otherwise caused a significant failure to achieve a commitment or requirement. Here no control failed, so only the second ground can apply. Signs that point toward disclosure include public disclosure required by law, fines, theft of sensitive information, and public knowledge of the incident. The theft of confidential files that the law required Grizzly to report has several of these signs and is a significant failure of Grizzly's confidentiality commitments. The other three events were handled as designed or missed no commitment.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00704">

Grizzly Inc.'s draft SOC 2® Type 2 description for Year 2 states that a second engineer approves every production change and an automated pipeline deploys it. The pipeline went live on August 1, Year 2; until then, a change advisory board approved changes at weekly meetings, 210 of the year's 500. Which description criteria does the draft therefore fail to meet?

- DC5 only, since the board's approvals are missing from the controls
  > DC5 is not met, but neither is DC9: replacing the board with the pipeline was a significant change, and the description must give its date and how approval worked before and after.
- [o] DC5 and DC9, since the board operated for part of the period
  > A Type 2 description covers the whole period. The board approved changes for seven months, so DC5 requires that control to be described along with the pipeline, and replacing it was a significant change that DC9 requires to be disclosed.
- DC9 only, since the pipeline was in place at the end of the period
  > The description must present the controls that operated throughout the period, not only those in place at its end. Leaving out the board also misstates the controls under DC5.
- DC4 and DC9, since replacing the board was a system incident
  > A planned change in how changes are approved is not an incident: nothing failed and no commitment was missed.

A Type 2 description presents the system throughout the period, not only on its last day. From January 1 to July 31, Year 2, a change advisory board approved changes, so DC5 requires that control to be described along with the pipeline, and the service auditor tests both. Replacing the board was a significant change in how 210 of the year's 500 changes, or 42%, were approved, so DC9 requires its date and how approval worked before and after it. Nothing failed, so DC4 is not involved.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00705">

Kodiak Corp.'s draft SOC 2® description states that its security team monitors alerts 24 hours a day, 7 days a week. The team covers weekdays from 7 a.m. to 7 p.m., and a managed security provider, whose controls are necessary to meet the monitoring and incident criteria, covers every other hour. What share of the week's hours does the provider cover, and under which description criterion must the description present it?

- 35.7%; DC7
  > 35.7% is Kodiak's own team's share: 60 of the week's 168 hours. The provider covers the other 108.
- 64.3%; DC6
  > The share is right, but a vendor whose controls the system needs is a subservice organization under DC7. DC6 covers controls that user entities perform.
- [o] 64.3%; DC7
  > Kodiak's team covers 12 hours on each of 5 weekdays, 60 of the week's 168 hours, so the provider covers 108, or 64.3%. Its controls are necessary to meet the criteria, so it is a subservice organization under DC7.
- 64.3%; DC8
  > Outsourcing an activity does not make its criteria irrelevant. The monitoring criteria are met partly through the provider, which DC7 presents.

A week has 7 × 24 = 168 hours. Kodiak's team covers 12 hours (7 a.m. to 7 p.m.) on each of 5 weekdays, or 60 hours, so the provider covers 168 - 60 = 108 hours, and 108 ÷ 168 = 64.3%. Because the provider's controls are necessary, with Kodiak's, to meet the monitoring and incident criteria, it is a subservice organization: DC7 asks the description to present it by the inclusive or the carve-out method, and the draft's claim of round-the-clock monitoring by Kodiak's own team must be corrected.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00706">

Bear Co.'s SOC 2® description says that it monitors its carved-out hosting provider, Kingfisher Industries, by reviewing Kingfisher's SOC 2® Type 2 report each year. This year's report describes deviations in Kingfisher's quarterly review of who may enter its data centers. For Bear Co.'s review to work as a monitoring control, what should it do about the deviations?

- [o] Assess the deviations' effect on Bear Co. and follow up on them
  > A review that counts as monitoring evaluates each deviation for its effect on Bear Co. and follows up, for example by asking Kingfisher how it corrected the review and checking Bear Co.'s own controls over who may enter.
- File the report, since Kingfisher's controls are carved out of scope
  > Carving Kingfisher out keeps its controls out of the service auditor's tests, not out of Bear Co.'s monitoring. Obtaining and filing a report is not a control.
- Add the deviations to the service auditor's results of tests
  > The results of tests describe the service auditor's tests of Bear Co.'s controls. Kingfisher's controls are carved out and are not tested in Bear Co.'s examination.
- Remove the CSOC for physical access from Bear Co.'s description
  > A CSOC states what Bear Co. assumes Kingfisher does. Deviations in Kingfisher's report do not remove the assumption; they are what Bear Co.'s monitoring must evaluate.

Under either method, DC7 asks the description to cover Bear Co.'s own monitoring of Kingfisher, and monitoring is a control like any other. Reviewing a subservice organization's SOC report counts only if the review does something with what it finds: it checks the report's coverage and period, reads the opinion and the deviations, evaluates how the deviations affect the service organization, follows up on them, and confirms that the service organization performs the CUECs the report lists. Deviations in Kingfisher's access reviews call for exactly that evaluation and follow-up.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00707">

Grizzly Inc. provides a cloud document storage service and is having a SOC 2® examination covering security. Management proposes to say nothing in the description about four items, on the ground that each is outside the boundaries of the system. For which of the following items is silence appropriate?

- The migration of new customers' data by a separate team
  > Converting new customers' data with a separate team and tools can lie outside the system, but customers might assume the examination covered it, so the description must say clearly that it is outside.
- The tool that collects and correlates security alerts
  > A tool that operates Grizzly's security controls is needed to meet its commitments, so it is inside the boundaries, not outside.
- [o] The company that cleans Grizzly's offices each night
  > Office cleaning has nothing to do with providing the storage service or meeting its commitments, and no reader would assume the examination covered it, so the description need not mention it.
- The data center a carved-out cloud provider operates
  > A carved-out provider's services are part of the system: its controls are not tested, but the description discloses the provider and lists the CSOCs.

Items outside the boundaries fall into two groups. Some are close enough to the service that a reader might assume the examination covered them, such as a separate migration of new customers' data; DC3 asks the description to say clearly that they are outside. Others have nothing to do with the service, such as office cleaning, and need no mention. The alert tool operates Grizzly's security controls, and the carved-out provider's data center hosts the service, so both are inside the boundaries, the data center presented by the carve-out method.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00708">

After each payroll run for a client, Panda Industries' application creates a direct deposit file with employees' bank account numbers and net pay and transmits it to Panda's bank, which moves the money. How should Panda's SOC 2® description, covering security, treat the direct deposit process in setting the boundaries of the system?

- Outside entirely, since the bank is the one that pays the employees
  > Creating the file and sending it are Panda's own processing, and the file holds employees' account numbers and pay. Both are needed to provide the service and to meet Panda's security commitments.
- [o] Inside until the file reaches the bank; the bank's work outside
  > Panda's system ends where the file reaches the bank: creating and transmitting it are Panda's processing, and protecting it in transit is part of meeting Panda's security commitments. The bank's own processing lies outside.
- Inside until the file is created; sending it to the bank outside
  > Transmission is still Panda's: the file must be protected until it reaches the bank, so sending it lies inside the boundaries.
- Inside through the bank's processing, since employees must be paid
  > The bank's processing is part of the bank's own system. Panda's service ends when the file reaches the bank.

The boundaries include what is needed to provide the service and meet the commitments. Creating the direct deposit file and transmitting it are part of Panda's payroll service, and the file holds sensitive data, so both lie inside the boundaries. Once the bank receives the file, its processing is the bank's own, outside Panda's system. The edges of a payroll system are where data arrives ready to process and where it leaves for the bank.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00709">

Bear Co.'s SOC 1® Type 2 description for the year ended September 30, Year 2, carves out Kingfisher Industries, which hosts its payroll servers, and reports no significant changes. The change log shows none, but IT steering committee minutes show that in March, Year 2, the servers moved to Kodiak Corp., whose controls are also necessary to achieve the control objectives. What should the service auditor's comparison conclude?

- Nothing is incomplete, since the change log shows no changes
  > The change log is incomplete: it missed the move. The minutes show a significant change, so the description falls short in two places.
- Only the subservice organization disclosures are incomplete
  > Kodiak must be presented, along with Kingfisher for the months before March, but the move is also a significant change whose relevant details a Type 2 description must include.
- Only the disclosure of significant changes during the period is incomplete
  > The move must be described, but the description also presents Kingfisher as the only provider. Kodiak's services, the method used to present it, and the CSOCs assumed there must be presented as well.
- [o] The changes and the subservice disclosures are both incomplete
  > A Type 2 description covers the whole period: it must give the relevant details of the move in March and present both providers, Kingfisher before the move and Kodiak after it, each with the method used and the CSOCs.

A SOC 1® Type 2 description must include relevant details of changes to the system during the period, and the SOC 1® attestation standards ask for the services performed by any subservice organization and whether the carve-out or inclusive method is used, with the CSOCs among the controls. Moving the payroll servers from Kingfisher to Kodiak in March changed both: the description must describe the move and present Kodiak, with the method and CSOCs, for the part of the period after it. The change log missed the move; the minutes of the IT steering committee are the kind of record that reveals decisions like this one.

</MultipleChoice>
