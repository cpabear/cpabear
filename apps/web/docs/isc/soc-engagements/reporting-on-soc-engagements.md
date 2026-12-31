---
uid: isc-reporting-on-soc-engagements
description: "SOC reports: opinions, carve-out and inclusive methods, CUECs, and form and content. Free ISC chapter with practice questions."
---

# Reporting on SOC Engagements

<Picture name="cloud-shared-layers" />

All the planning and testing in a SOC engagement ends in a report, and the report is what users actually read. A user auditor deciding how much to rely on a payroll processor, or a customer deciding whether to trust a cloud provider with its data, will look first at the opinion, then at the system description, and then at the exceptions in the test results. The service auditor has to put each of those pieces together correctly.

This chapter covers how complementary user entity controls and subservice organizations show up in the report, the types of opinions and when each is issued, how test results and exceptions are presented in a SOC 2® report, and the overall form and content of SOC 1® and SOC 2® reports. The tasks are at the Remembering and Understanding and Application levels: expect to explain report features and to choose or prepare the right content for a given situation.

---

## The Effect of CUECs on the Report {/* #the-effect-of-cuecs-on-the-report */}

**Complementary user entity controls (CUECs)** are controls that the service organization's system assumes user entities will perform, such as reconciling output reports or removing access for their own departed employees. They appear in three places in the report:

- **The system description** lists them, so users know what is expected of them.
- **The service auditor's report** explains that the description includes CUECs, that the service auditor did not evaluate them, and that the control objectives or criteria can be achieved only if user entities perform them.
- **The opinion itself is conditioned on them.** It says, in effect, that the controls were suitably designed (and, in a Type 2 report, operated effectively) to achieve the objectives **if** user entities applied the complementary controls assumed in the design.

<Picture name="soc-trust-boundary" />

The existence of CUECs does not cause a modified opinion; nearly every SOC report has them. Their effect falls on the users. A user auditor relying on a SOC 1® report must consider whether the client actually performs the CUECs relevant to its audit, and a SOC 2® user should check the same for its own operations.

**Example:** **Grizzly Inc.** outsources payroll to **Bear Co.** Bear Co.'s SOC 1® report lists a CUEC: "User entities reconcile payroll registers to their general ledger each pay period." Before relying on Bear Co.'s controls, Grizzly Inc.'s auditor needs evidence that Grizzly Inc. actually performs that reconciliation. If it does not, the controls described in Bear Co.'s report do not, by themselves, achieve the related control objective for Grizzly Inc.

<MultipleChoice id="MCQ-ISC-00786">

Polar Inc.'s SOC 2® Type 2 description lists a complementary user entity control (CUEC): user entities remove access to Polar Ledger for their own employees who leave. How does this CUEC affect Honeycomb & Hollow LLP's report?

- The opinion is qualified, because the CUEC was not tested
  > The existence of CUECs never modifies the opinion; nearly every SOC report has them. The service auditor is not expected to test controls that operate at user entities.
- [o] The opinion is conditioned on user entities applying the CUEC
  > The report explains that the description includes CUECs that were not evaluated, and the opinion states that the controls meet the criteria only if user entities apply the complementary controls assumed in the design.
- The results include tests of the CUEC at a sample of user entities
  > CUECs operate at user entities, outside the scope of the examination, so the service auditor does not test them.
- The CUEC has no effect, since it operates outside Polar Inc.
  > The CUEC is listed in the description and referred to in the scope section and the opinion, so it shapes how users must read the report.

CUECs appear in three places: the description lists them, the service auditor's report explains that they were not evaluated and that the criteria can be met only if user entities perform them, and the opinion is conditioned on their being applied. They do not modify the opinion. Their effect falls on users: each user entity, and any user auditor relying on the report, must consider whether the user entity actually performs the CUECs. A Polar customer that never removes departed employees' access has a gap that the report does not cover.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00787">

Bear Co.'s SOC 1® Type 2 report, which contains an unmodified opinion, lists a CUEC: user entities reconcile payroll registers to their general ledger. Grizzly Inc., a user entity, stopped doing so in March. Grizzly's auditor plans to rely on the report to reduce control risk for payroll expense. What should the auditor conclude?

- Grizzly's auditor can rely on the report, since its opinion is unmodified
  > The opinion is conditioned on user entities applying the CUECs. An unmodified opinion says nothing about whether Grizzly performs them.
- Bear Co.'s service auditor should modify its opinion for the unperformed CUEC
  > The service auditor did not evaluate CUECs and has no reason to modify its opinion. Grizzly's failure affects Grizzly's auditor, not Bear Co.'s report.
- Bear Co.'s controls over payroll registers have a deficiency to report
  > The gap is at Grizzly, the user entity. Bear Co.'s controls may operate as described; they were designed on the assumption that user entities reconcile.
- [o] The report alone cannot support reducing control risk for payroll
  > The controls achieve the related control objective only if user entities perform the CUEC. Grizzly does not, so its auditor cannot use the report as planned and must obtain other evidence.

A SOC 1® opinion is conditioned on user entities applying the complementary controls assumed in the system's design. A user auditor relying on the report must therefore obtain evidence that its client performs the CUECs relevant to the audit. Grizzly stopped reconciling payroll registers in March, so Bear Co.'s controls alone do not achieve the related control objective for Grizzly, and its auditor cannot use the report to reduce control risk for payroll as planned. The auditor plans other procedures instead, such as more extensive substantive tests of payroll expense. Bear Co.'s report and opinion are unaffected.

</MultipleChoice>

---

## Reporting Under the Carve-Out and Inclusive Methods {/* #reporting-under-the-carve-out-and-inclusive-methods */}

[Inclusive and Carve-Out Methods](./planning-and-performing-soc-engagements.md#inclusive-and-carve-out-methods) explained how management chooses between the two methods for presenting a **subservice organization**. The choice changes the report in specific ways:

| Report Element | Carve-Out Method | Inclusive Method |
|---|---|---|
| **System description** | Identifies the subservice organization, describes the services it provides, and lists the **complementary subservice organization controls (CSOCs)** assumed to operate there | Describes the subservice organization's relevant services, components, and controls, and identifies which parts of the system belong to it |
| **Management's assertion** | Only service organization management's assertion | Assertions from both service organization and subservice organization management |
| **Scope of the service auditor's report** | States that the subservice organization's controls are excluded and were not evaluated | Covers the subservice organization's relevant controls |
| **Opinion** | Conditioned on the CSOCs operating as assumed, as well as on the CUECs | Covers the subservice organization's controls directly |
| **Tests and results** | No tests of the subservice organization's controls (only of the service organization's monitoring of it) | Tests of the subservice organization's controls are included |
| **What users must do** | Obtain separate assurance over the subservice organization, usually its own SOC report | Rely on one report for the whole chain |

CSOCs work like CUECs, one level over: they are controls the service organization assumes its **subservice organization** performs, disclosed but not tested. The carve-out method is the more common in practice, because many subservice organizations, especially large cloud providers, will not take part in their customers' examinations. The inclusive method is most practical when the two organizations are closely related, such as members of the same corporate group, and the subservice organization agrees to participate.

```drawing
# Examination boundary: carve-out vs. inclusive reporting
text: Two diagrams comparing the examination boundary under the carve-out and inclusive methods across the user entity, Bear Co. (service organization), and Kingfisher Industries (subservice organization). Under the carve-out method, the examination boundary wraps Bear Co. alone (one management assertion); Kingfisher's controls are excluded as CSOCs, and the opinion is conditioned on both CUECs and CSOCs, so users need Kingfisher's own SOC report. Under the inclusive method, the examination boundary wraps both Bear Co. and Kingfisher (written assertions from both managements); Kingfisher's controls are described and tested directly, and one report covers the chain, conditioned on CUECs.
svg h=500
<text x="0" y="34" font-weight="500">Carve-out method (most common)</text>
<rect x="0" y="54" width="320" height="154" rx="8" fill="var(--track)" />
<text x="160" y="114" text-anchor="middle" font-weight="500" style="font-size:32px">User entity</text>
<text x="160" y="158" text-anchor="middle" class="ax" style="font-size:28px">CUECs assumed</text>
<rect x="356" y="54" width="440" height="154" rx="8" fill="#ffffff" stroke="var(--green)" stroke-width="3" />
<text x="576" y="104" text-anchor="middle" font-weight="500" style="font-size:32px">Bear Co. (examined)</text>
<text x="576" y="148" text-anchor="middle" class="ax" style="font-size:27px">1 assertion; monitors vendor</text>
<text x="576" y="186" text-anchor="middle" class="ax" style="font-size:27px">Tests Bear's controls only</text>
<rect x="832" y="54" width="400" height="154" rx="8" fill="var(--track)" stroke="var(--line)" stroke-width="2" stroke-dasharray="8 6" />
<text x="1032" y="104" text-anchor="middle" font-weight="500" style="font-size:31px">Kingfisher (carved out)</text>
<text x="1032" y="148" text-anchor="middle" class="ax" style="font-size:27px">CSOCs listed, not tested</text>
<text x="1032" y="186" text-anchor="middle" class="ax" style="font-size:27px">Needs own SOC report</text>
<text x="1264" y="114" font-weight="500" style="font-size:31px">Opinion conditioned on</text>
<text x="1264" y="158" style="font-size:30px">CUECs and CSOCs</text>
<path class="gr" d="M0 242H1680" fill="none" />
<text x="0" y="294" font-weight="500">Inclusive method (both organizations participate)</text>
<rect x="0" y="314" width="320" height="154" rx="8" fill="var(--track)" />
<text x="160" y="374" text-anchor="middle" font-weight="500" style="font-size:32px">User entity</text>
<text x="160" y="418" text-anchor="middle" class="ax" style="font-size:28px">CUECs assumed</text>
<rect x="356" y="314" width="876" height="154" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="794" y="364" text-anchor="middle" font-weight="500" style="font-size:32px">Bear Co. + Kingfisher (both examined)</text>
<text x="794" y="408" text-anchor="middle" style="font-size:29px">2 written assertions; vendor controls tested</text>
<text x="794" y="446" text-anchor="middle" class="ax" style="font-size:28px">One report covers the entire chain</text>
<text x="1264" y="374" font-weight="500" style="font-size:31px">Opinion covers both;</text>
<text x="1264" y="418" style="font-size:30px">conditioned on CUECs</text>
[phone]
buckets
- Carve-out method ;; Most common
  - Examines Bear Co. only (1 assertion); tests monitoring of Kingfisher
  - Kingfisher controls excluded; CSOCs listed in Section III
  - Opinion conditioned on CUECs and CSOCs; users get Kingfisher's SOC report
- Inclusive method ;; Requires vendor cooperation
  - Examines Bear Co. and Kingfisher together (2 written assertions)
  - Kingfisher's controls described and tested in Section IV
  - One report covers both organizations; conditioned on CUECs
```

<MultipleChoice id="MCQ-ISC-00788">

Bear Co. presents Kingfisher Industries, the subservice organization that hosts its payroll servers, using the inclusive method in its SOC 2® Type 2 report. Which of the following will the report include?

- A list of CSOCs Bear Co. assumes Kingfisher performs, without tests of them
  > Listing complementary subservice organization controls without testing them is the carve-out method. Under the inclusive method, Kingfisher's controls are described and tested.
- A statement that Kingfisher's controls were excluded from the examination
  > Excluding the subservice organization's controls is the carve-out method's scope statement. Under the inclusive method they are included.
- [o] A written assertion from Kingfisher's management as well as Bear Co.'s
  > Under the inclusive method, the subservice organization's controls are part of the subject matter, so its management provides an assertion too.
- A statement that users must obtain separate assurance about Kingfisher
  > Users of a carve-out report look to Kingfisher's own SOC report. An inclusive report covers the whole chain in one report.

Under the inclusive method, the subservice organization's relevant services, components, and controls are described, the service auditor tests its controls along with the service organization's, and subservice organization management provides its own written assertion, so the opinion covers both. The carve-out method is the mirror image: the subservice organization is identified and its services described, the CSOCs are listed but not tested, the scope section states that its controls were excluded, the opinion is conditioned on the CSOCs, and users look to the subservice organization's own report. The inclusive method needs the subservice organization's cooperation, which is why it is the less common choice.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00789">

Bear Co.'s SOC 2® Type 2 report presents Kingfisher Industries, its hosting provider, by the carve-out method. The description lists complementary subservice organization controls (CSOCs) for Kingfisher's physical access and environmental protections and complementary user entity controls (CUECs) for Bear Co.'s customers. On which complementary controls is Honeycomb & Hollow LLP's unmodified opinion conditioned?

- Only the CUECs that Bear Co.'s user entities perform
  > Under the carve-out method, the opinion is also conditioned on the CSOCs, because Kingfisher's controls were excluded from the examination but are needed to meet the criteria.
- [o] Both the CUECs and the CSOCs assumed at Kingfisher
  > A carve-out opinion states that the controls meet the criteria if user entities apply the CUECs and Kingfisher applies the CSOCs assumed in the design of Bear Co.'s controls.
- Only the CSOCs assumed at Kingfisher
  > The carve-out method adds the CSOCs to the conditions; it does not replace the CUECs, on which every opinion with CUECs in the description is conditioned.
- Neither, since both kinds operate outside Bear Co.
  > Operating outside Bear Co. is why they are not tested, and also why the opinion is conditioned on them: Bear Co.'s controls meet the criteria only together with them.

Under the carve-out method, Kingfisher's controls are excluded from the examination: the description identifies Kingfisher, describes its services, and lists the CSOCs, the scope section states that Kingfisher's controls were not evaluated, and the opinion is conditioned on the CSOCs operating as assumed, as well as on user entities applying the CUECs. Neither condition modifies the opinion. Bear Co.'s customers must check that they perform the CUECs and obtain separate assurance about Kingfisher, usually from Kingfisher's own SOC report.

</MultipleChoice>

---

## Types of Opinions and Report Modifications {/* #types-of-opinions-and-report-modifications */}

<Picture name="audit" />

In a SOC 1® or SOC 2® report, the service auditor's opinion addresses the same matters as management's assertion: (1) the description (fairly presented in SOC 1®, or presented in accordance with the description criteria in SOC 2®), (2) the suitability of design of the controls, and, in a Type 2 report, (3) their operating effectiveness throughout the period.

| Opinion | When It Is Issued |
|---|---|
| **Unmodified** | The description, design, and (for Type 2) operation all meet the criteria in all material respects |
| **Qualified** | A material problem exists but is confined to a specific part of the report, such as one control objective or one criterion; the rest is fairly stated |
| **Adverse** | The problems are both material and pervasive, so the description or the controls as a whole fail to meet the criteria |
| **Disclaimer** | The service auditor cannot obtain sufficient appropriate evidence, and the possible effects are pervasive, so no opinion is expressed |

```drawing
# Three opinion gates in a SOC 2 Type 2 report
text: Three gates in a SOC 2 Type 2 opinion: Gate 1 covers the System Description (DC1 through DC9), Gate 2 covers Suitability of Design (would controls meet criteria if performed perfectly?), and Gate 3 covers Operating Effectiveness throughout the period (omitted in Type 1 reports). A summary below shows how failures cascade: an uncorrected description misstatement modifies Gate 1 only (though any adverse opinion makes all three adverse); a design deficiency leaving a criterion unmet modifies both Gate 2 and Gate 3 in Type 2; operating deviations leaving a criterion unmet modify Gate 3 only; and passing all three yields an unmodified opinion even if Section IV reports immaterial or covered exceptions.
svg h=540
<path d="M160 198V96a95 95 0 0 1 190 0V198Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" />
<path d="M115 198H395" stroke="var(--text)" stroke-width="4" fill="none" />
<icon name="scroll-text" x="255" y="74" size="80" />
<text x="255" y="248" text-anchor="middle" font-weight="500">1. Description</text>
<text x="255" y="290" text-anchor="middle" class="ax">Presented per DC1-DC9?</text>
<path d="M745 198V96a95 95 0 0 1 190 0V198Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-linejoin="round" />
<path d="M700 198H980" stroke="var(--text)" stroke-width="4" fill="none" />
<icon name="ruler" x="840" y="74" size="80" />
<text x="840" y="248" text-anchor="middle" font-weight="500">2. Design</text>
<text x="840" y="290" text-anchor="middle" class="ax">Would controls meet criteria?</text>
<path d="M1330 198V96a95 95 0 0 1 190 0V198Z" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" />
<path d="M1285 198H1565" stroke="var(--text)" stroke-width="4" fill="none" />
<icon name="calendar-check" x="1425" y="74" size="80" class="green" />
<text x="1425" y="248" text-anchor="middle" font-weight="500">3. Operation (Type 2)</text>
<text x="1425" y="290" text-anchor="middle" class="ax">Did controls work all period?</text>
<path class="gr" d="M0 326H1680" fill="none" />
<text x="0" y="378" font-weight="500">Description misstatement</text>
<text x="640" y="378">Modifies Gate 1 only <tspan class="ax">(if adverse, all 3 become adverse)</tspan></text>
<text x="0" y="432" font-weight="500">Design deficiency</text>
<text x="640" y="432">Modifies Gate 2 and Gate 3 <tspan class="ax">(Type 1 stops at Gate 2)</tspan></text>
<text x="0" y="486" font-weight="500">Operating deviation (unmet)</text>
<text x="640" y="486">Modifies Gate 3 only <tspan class="ax">(met criteria stay unmodified)</tspan></text>
[phone]
cards
- :scroll-text: 1. Description ;; Presented per DC1-DC9?
- :ruler: 2. Design ;; Would controls meet criteria?
- :calendar-check: 3. Operation (Type 2) ;; Did controls work all period?
table tight Unmet issue | Opinions modified
- Description misstatement | Gate 1 (adverse hits all 3)
- Design deficiency | Gates 2 and 3 (Type 2)
- Operating deviation | Gate 3 only
```

The causes of modification and their usual results:

| Cause | Likely Result |
|---|---|
| The description is materially misstated or omits required information | Qualified or adverse, depending on pervasiveness |
| Controls are not suitably designed to achieve a control objective or meet a criterion | Qualified or adverse |
| Deviations show that controls did not operate effectively enough to achieve an objective or meet a criterion (Type 2 only) | Qualified or adverse |
| A scope limitation prevents the service auditor from obtaining sufficient evidence | Qualified or disclaimer, depending on pervasiveness |

<Picture name="signs-report" />

Keep the two pervasive outcomes apart. An **adverse** opinion means the service auditor obtained the evidence, and it shows that the description or the controls fail to meet the criteria with pervasive effects; a **disclaimer** means the service auditor could not obtain enough evidence to form an opinion at all. Pervasive control failures that the evidence documents call for an adverse opinion, not a disclaimer.

A deviation in test results does **not** automatically modify the opinion. The question is whether, considering all the evidence (including other controls that address the same objective or criterion), the control objective was still achieved or the criterion still met. A Type 2 report often contains exceptions alongside an unmodified opinion.

When the opinion is modified, a paragraph before the opinion describes all the reasons for the modification, and the opinion is phrased to fit. A qualified opinion in a SOC 2® Type 2 report might read: "In our opinion, except for the effects of the matter giving rise to the modification described in the preceding paragraph, in all material respects... the controls stated in the description operated effectively throughout the period..." The opinion is expressed **directly on the subject matter** (the description and the controls). The attestation examination standards require a qualified or adverse opinion caused by a misstatement to be expressed that way, even if management revises its assertion to acknowledge the problem. A disclaimer, by contrast, does not describe the procedures the service auditor performed, because doing so might overshadow the disclaimer, but it still identifies any deficiencies the service auditor found.

```drawing
# Cause and pervasiveness: choosing the modified opinion
text: Two-by-two matrix showing how cause and pervasiveness determine a modified SOC opinion. Row 1, evidence obtained showing a material misstatement or control failure: confined to one area leads to a qualified opinion ("except for the effects"), while pervasive leads to an adverse opinion. Row 2, inability to obtain sufficient evidence (scope limitation): confined possible effects lead to a qualified opinion ("except for the possible effects"), while pervasive possible effects lead to a disclaimer of opinion (omitting procedures performed, while still identifying any deficiencies found).
svg h=420
<text x="546" y="38" class="ax">Material, but confined</text>
<text x="1126" y="38" class="ax">Material and pervasive</text>
<rect x="0" y="62" width="518" height="160" rx="8" fill="var(--track)" />
<text x="26" y="128" font-weight="500">Evidence obtained</text>
<text x="26" y="176" class="ax" style="font-size:29px">Misstatement or control failure</text>
<rect x="544" y="62" width="554" height="160" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="572" y="124" font-weight="500">Qualified opinion</text>
<text x="572" y="172" class="ax" style="font-size:29px">"Except for the effects..."</text>
<rect x="1124" y="62" width="548" height="160" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<text x="1152" y="124" font-weight="500">Adverse opinion</text>
<text x="1152" y="172" style="font-size:29px">Evidence proves pervasive failure</text>
<rect x="0" y="246" width="518" height="160" rx="8" fill="var(--track)" />
<text x="26" y="312" font-weight="500">Evidence not obtained</text>
<text x="26" y="360" class="ax" style="font-size:29px">Scope limitation</text>
<rect x="544" y="246" width="554" height="160" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="572" y="308" font-weight="500">Qualified opinion</text>
<text x="572" y="356" class="ax" style="font-size:29px">"Except for the possible effects..."</text>
<rect x="1124" y="246" width="548" height="160" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="2.5" />
<text x="1152" y="308" font-weight="500">Disclaimer of opinion</text>
<text x="1152" y="356" class="ax" style="font-size:29px">Omit procedures; report findings</text>
[phone]
table tight Cause | Confined | Pervasive
- Misstatement or control failure | Qualified ("effects") | Adverse
- Scope limitation (no evidence) | Qualified ("possible effects") | Disclaimer
note Keep the pervasive pair apart ;; Adverse rests on evidence of failure; disclaimer means evidence could not be obtained.
```

<MultipleChoice id="MCQ-ISC-00790">

In Polar Inc.'s SOC 2® Type 2 examination, the service auditor obtained all the evidence it needed. Controls over logical access, change management, and security monitoring failed for most of the period, leaving most of the criteria unmet, with material and pervasive effects. What opinion on operating effectiveness should the service auditor express?

- An unmodified opinion, with every exception listed in the results
  > Exceptions alone do not modify an opinion, but these deviations leave criteria unmet. Listing them under an unmodified opinion would mislead users.
- A qualified opinion, since each failure is in a specific control
  > A qualified opinion fits a material problem confined to one or a few criteria. These failures reach most of the criteria in scope.
- A disclaimer of opinion, since the problems are pervasive
  > A disclaimer is for a pervasive inability to obtain sufficient evidence. The service auditor obtained the evidence, and it shows that the controls failed.
- [o] An adverse opinion, since the effects are material and pervasive
  > When controls fail to meet the criteria and the effects are both material and pervasive, the opinion on operating effectiveness is adverse.

The type of modified opinion depends on the cause and on pervasiveness. Controls that fail to meet the criteria, through design deficiencies or operating deviations, lead to a qualified opinion when the problem is confined to one or a few criteria and an adverse opinion when it is material and pervasive. A disclaimer is reserved for scope limitations whose possible effects are pervasive. Polar's failures span access, change management, and monitoring and leave most of the criteria unmet, so the opinion on operating effectiveness is adverse, with a paragraph before the opinion describing the reasons.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00791">

In Polar Inc.'s SOC 2® Type 2 examination, a database failure destroyed the only evidence of change approvals for March through May. The possible effects on criterion CC8.1 are material but confined to that criterion, and every other test found no exceptions. What opinion on operating effectiveness should the service auditor express?

- An unmodified opinion, with the missing records described in the results
  > The service auditor could not obtain sufficient evidence for CC8.1 for three months, and the possible effects are material. That calls for a modified opinion, not just a note in the results.
- [o] A qualified opinion, for the possible effects of the missing records
  > A scope limitation whose possible effects are material but confined to one criterion leads to a qualified opinion: except for the possible effects of the matter, the controls operated effectively.
- An adverse opinion, since CC8.1 was not met for three months
  > An adverse opinion rests on evidence that controls failed, with pervasive effects. Here the service auditor does not know whether the changes were approved, and the matter is confined to one criterion.
- A disclaimer of opinion, since evidence could not be obtained
  > A disclaimer is for a scope limitation whose possible effects are pervasive. This one is confined to CC8.1.

The cause and its pervasiveness decide the modification. A scope limitation, an inability to obtain sufficient appropriate evidence, leads to a qualified opinion when its possible effects are material but confined, as here to CC8.1, and to a disclaimer when they are pervasive. Controls that the evidence shows did not operate effectively lead instead to a qualified or adverse opinion. A paragraph before the opinion explains that the approval records for March through May were destroyed, and the opinion reads "except for the possible effects of the matter."

</MultipleChoice>

### Emphasis-of-Matter Paragraphs {/* #emphasis-of-matter-paragraphs */}

<Picture name="torn-report" />

Not every paragraph the service auditor adds to the report modifies the opinion. The attestation examination standards let the service auditor add an **emphasis-of-matter paragraph** to draw users' attention to a matter that is appropriately presented or disclosed in the description or the assertion and that, in the service auditor's judgment, is so important that it is fundamental to users' understanding. The paragraph refers only to information already presented or disclosed, and adding it does not modify the opinion. A related **other-matter paragraph** points to something that is not in the description or the assertion but is relevant to users' understanding of the engagement, the service auditor's responsibilities, or the report.

The limit lies in the condition. Emphasis can only point to something that is presented appropriately. If the description omits or misstates a matter that the criteria require, the description is misstated, and the remedy is a modified opinion, qualified or adverse depending on pervasiveness, not a paragraph of emphasis.

**Example:** In June, **Polar Inc.** replaced its whole change management process with an automated pipeline. Its description discloses the change, as the description criteria require for significant changes during the period, and describes the controls before and after it. Honeycomb & Hollow LLP finds the description and the controls in order, but judges the change so central to how users should read the report that it adds an emphasis-of-matter paragraph pointing to the disclosure. The opinion is unmodified.

```drawing
# Emphasis-of-matter vs. other-matter vs. modified opinion
text: A three-question decision fork for adding an explanatory paragraph or modifying the opinion. First, is the matter appropriately presented or disclosed under the criteria? If no, issue a modified opinion (qualified or adverse), because emphasis cannot cure an omission or misstatement. Second, is the matter already in the description or assertion? If no, use an other-matter paragraph (which covers the engagement, responsibilities, or report). Third, is the matter fundamental to users' understanding? If no, issue a standard unmodified report. If yes to all three, add an emphasis-of-matter paragraph referencing the existing disclosure; the opinion stays unmodified.
fork branch=760
- Is the matter appropriately presented // and disclosed under the criteria? | No > Modified opinion ;; Qualified or adverse (emphasis cannot cure an omission)
- Is it already presented inside the // system description or assertion? | No > Other-matter paragraph ;; Engagement, responsibilities, or report matter
- Is it fundamental to users' // understanding of the report? | No > Standard unmodified report ;; No added paragraph needed
- (end) Emphasis-of-matter paragraph (unmodified opinion)
note Key condition ;; Refers only to information already appropriately presented or disclosed.
[phone]
fork branch=190
- Appropriately presented and disclosed? | No > Modified opinion (emphasis cannot fix omissions)
- Inside the description or assertion? | No > Other-matter paragraph
- Fundamental to users' understanding? | No > Standard unmodified report
- (end) Emphasis-of-matter paragraph
note Key condition ;; Unmodified opinion; refers only to existing disclosure.
```

<MultipleChoice id="MCQ-ISC-00792">

Polar Inc. replaced its identity management system in July. Its description for its Year 2 SOC 2® Type 2 examination discloses this, describes the controls before and after, and meets the description criteria. The controls were effective, but the service auditor judges the replacement fundamental to users' understanding of the report. What may the service auditor do?

- [o] Add an emphasis paragraph and leave the opinion unmodified
  > An emphasis-of-matter paragraph may draw attention to a matter that is appropriately presented or disclosed and fundamental to users' understanding. It does not modify the opinion.
- Qualify the opinion on the description to highlight the change
  > A qualified opinion is for a material misstatement or a scope limitation. The description presents the change appropriately, so there is nothing to qualify.
- Disclaim an opinion on the controls for the months before the change
  > A disclaimer is for a pervasive inability to obtain evidence. The service auditor obtained evidence for the whole period, including the months before July.
- Add an emphasis paragraph and qualify the opinion for the change
  > Emphasis and modification answer different problems. An emphasis paragraph points to a matter that is presented appropriately, so it never calls for a modified opinion by itself.

An emphasis-of-matter paragraph draws users' attention to a matter that is appropriately presented or disclosed in the description or the assertion and that the service auditor judges fundamental to users' understanding. It refers only to what is already disclosed and does not modify the opinion. Polar's description discloses the replacement and describes the controls before and after it, the description meets the criteria, and the controls were effective, so the opinion is unmodified, and the service auditor may add an emphasis paragraph pointing to the disclosure.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00793">

Kodiak Corp.'s description for its Year 2 SOC 2® Type 2 examination presents an automated change pipeline as in place all year, although it replaced the change advisory board in June. The omission is material but confined to change management. Management will not revise the description and suggests an emphasis-of-matter paragraph. What should the service auditor do?

- Agree, and add an emphasis paragraph on the change
  > An emphasis paragraph may point only to a matter that is appropriately presented or disclosed. The change is missing from the description, so there is nothing appropriate to emphasize.
- Add an other-matter paragraph, since the change is undisclosed
  > An other-matter paragraph addresses matters relevant to users' understanding of the engagement, the service auditor's responsibilities, or the report. It is not a way to supply what the description should have said.
- [o] Qualify the opinion on the description for the omission
  > A description that leaves out a significant change, and the controls in place for half the period, is not presented in accordance with the description criteria. Because the omission is material but confined, the opinion on the description is qualified.
- Disclaim an opinion, since management declined to revise
  > A disclaimer is for a scope limitation with pervasive possible effects. The service auditor has the evidence, and it shows a misstatement confined to one area.

An emphasis-of-matter paragraph can only draw attention to a matter that is appropriately presented or disclosed; it cannot cure a description that leaves something out. The description criteria require disclosure of significant changes during the period, and a description that presents the pipeline as if it had operated all year also leaves out the controls that operated through June. Because the omission is material but confined to change management, the opinion on the description is qualified, with a paragraph before the opinion explaining the matter. The service auditor separately considers what its tests of the board's approvals through June mean for the other opinions.

</MultipleChoice>

---

## Preparing Test Results for a SOC 2® Report {/* #preparing-test-results-for-a-soc-2-report */}

<Picture name="cicd-release-gate" />

A SOC 2® Type 2 report includes the service auditor's **description of the tests of controls and the results**, usually as a separate section. The blueprint asks you to prepare these results, including when a test found an exception.

### What Each Entry Contains {/* #what-each-entry-contains */}

| Column | Content |
|---|---|
| **Criterion** | The Trust Services criterion the control addresses, such as CC6.2 |
| **Control** | The service organization's control, as stated in the description |
| **Test performed** | What the service auditor did, including the nature of the test and the sample tested |
| **Results** | "No exceptions noted," or a factual description of each exception |

The tests themselves are the familiar ones:

| Test | Description | Example |
|---|---|---|
| **Inquiry** | Asking personnel how the control works | Asked the security manager how access reviews are performed |
| **Observation** | Watching the control being performed | Observed a quarterly access review meeting |
| **Inspection** | Examining documents, records, or system settings | Inspected sign-offs for a sample of 25 access reviews |
| **Reperformance** | Performing the control independently | Reperformed the comparison of terminated employees to active accounts for a sample of 20 terminations |

Inquiry alone is never enough to conclude that a control operated effectively. It is always combined with observation, inspection, or reperformance.

<MultipleChoice id="MCQ-ISC-00794">

Polar Inc.'s security manager must review and sign off on a report of privileged account activity every week. In Polar's SOC 2® Type 2 report, the result for this control reads "No exceptions noted." Which entry in the test performed column describes a test that supports that result?

- Inquired of the security manager about how the weekly review is performed
  > Inquiry alone never supports a conclusion that a control operated effectively. It must be combined with inspection, observation, or reperformance.
- Inspected the security policy that requires a weekly review and sign-off
  > The policy shows how the control was designed. It gives no evidence that reviews actually took place during the period.
- [o] Inquired of the manager and inspected sign-offs for 10 of the 52 weeks
  > Inquiry combined with inspection of evidence for a sample drawn from the period supports a conclusion on operating effectiveness, and the entry states both the nature of the tests and their extent.
- Obtained management's written representation that every review was done
  > A representation is management's statement, not a test of the control. The results must rest on the service auditor's own procedures.

Each entry in the description of tests gives the criterion, the control, the test performed, and the results. The test performed states the nature of the test (inquiry, observation, inspection, or reperformance) and its extent, such as the number of items tested. Inquiry alone never supports a conclusion that a control operated effectively, a policy shows only the design, and a representation is not a test, so only the inquiry combined with inspection of a sample from across the year supports "No exceptions noted."

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00795">

Each week, Polar Inc.'s identity team compares HR's list of terminated employees with the active accounts and disables any that remain. For a sample of 5 weeks, the service auditor obtained both lists and made the comparison itself, independently of the team. Which of the following tests did the service auditor perform?

- [o] Reperformance of the comparison
  > The service auditor performed the control itself, independently of the identity team, which is reperformance.
- Inspection of the team's sign-offs
  > Inspection examines documents, records, or settings, such as the team's sign-offs on each comparison. The service auditor went further and did the comparison itself.
- Observation of the comparison
  > Observation is watching the control being performed, such as sitting with the identity team while it runs the comparison. The service auditor did the work without the team.
- Inquiry of the identity team
  > Inquiry is asking personnel how the control works. Nothing here involved asking the team.

The four tests of controls are inquiry (asking), observation (watching the control being performed), inspection (examining documents, records, or settings), and reperformance (performing the control independently). Here the service auditor repeated the identity team's comparison on its own, so the test performed column would read something like "Reperformed the comparison of terminated employees to active accounts for a sample of 5 weeks." Reperformance gives direct evidence that the control achieved its purpose, rather than evidence that someone signed off on it.

</MultipleChoice>

### Results With and Without Exceptions {/* #results-with-and-without-exceptions */}

| Criterion | Control | Test Performed | Results |
|---|---|---|---|
| CC6.1 | Access to production systems requires multi-factor authentication | Inspected the authentication settings for all production servers | No exceptions noted |
| CC7.2 | Security events are monitored with a SIEM tool that alerts on anomalies | Inspected the SIEM alert rules and, for a sample of 25 days, evidence that alerts were reviewed | No exceptions noted |
| CC6.2 | Access is removed within 24 hours of an employee's termination | Inspected access removal records for a sample of 30 employees terminated during the period | **Exception noted:** For 3 of the 30 terminations sampled, access was removed 2 to 5 days after termination |

<Picture name="report" />

When an exception is found, the results should state **how many items were tested** and the **number and nature of the deviations**, factually and without minimizing them. The service auditor also investigates the cause of each deviation and considers its effect on whether the criterion was met; that evaluation shapes the opinion. [Evaluating SOC 2® Controls](./evaluating-soc-2-controls.md#writing-the-test-result) works through that evaluation and writes results for exceptions that do and do not change the opinion.

**Management's responses** to exceptions, such as "we installed automated termination triggers on September 1," are management's statements, not the service auditor's findings. They do not belong in the service auditor's test results. If management wants to include them, they usually go in a separate section of other information provided by the service organization, which the service auditor reads for material inconsistencies but does not cover in the opinion.

**Example:** The service auditor for **Illini Security**, a managed security provider, finds that 2 of 25 sampled terminations had access removed 25 to 48 hours after termination, against a 24-hour requirement. The results column reads: "Exception noted: For 2 of the 25 terminations sampled, access was removed between 25 and 48 hours after termination." The exception alone does not modify the opinion; the service auditor evaluates whether CC6.2 was still met.

```drawing
# Writing a Section IV test result: improper vs. proper entry
text: Side-by-side comparison of an improper and proper SOC 2 Type 2 Section IV test results entry for Illini Security's CC6.2 access removal control. The improper entry uses minimizing language ("Minor exception noted"), embeds a conclusion ("isolated and not significant"), omits the number of items tested, and includes management's remediation ("Management has since automated triggers"), which belongs in Section V. The proper entry states facts only in the service auditor's voice: "Exception noted. For 2 of the 25 terminations sampled, access was removed between 25 and 48 hours after termination."
[left 52]
doc Improper entry ;; What to remove
- ~~Minor exception noted~~ | Minimizes
- ~~Not significant~~ | Conclusion
- ~~Triggers now automated~~ | Section V
note Why this fails ;; Omits sample size, embeds an opinion conclusion, and mixes management remediation into Section IV
[right]
doc Proper factual entry ;; Illini Security (CC6.2)
- Exception noted. For __2 of the 25 terminations sampled__, access was removed __between 25 and 48 hours__ after termination.
note Rules for every entry ;; State total items tested (including any sample extension), report every deviation even if the criterion was met, and keep management fixes in Section V
```

<MultipleChoice id="MCQ-ISC-00796">

The service auditor inspected 30 days of Polar Inc.'s daily backup job reviews and found no evidence for 1 day, when the reviewer was on leave with no backup assigned. It inspected 20 more days, found no further deviations, and concluded that the criterion was met. Which entry belongs in the results column of Polar's SOC 2® Type 2 report?

- [o] Exception noted. For 1 of the 50 days sampled, there was no evidence of review.
  > The entry states the extent of testing, every day inspected including the extension, and the number and nature of the deviation, in factual terms.
- Exception noted. For 1 of the 30 days first sampled, there was no evidence of review.
  > This gives the extent of the first sample only. The number of items tested includes the 20 days added when the sample was extended.
- No exceptions noted. The 20 days added to the sample showed no further deviations.
  > Every deviation is reported, even when the service auditor extends its testing and concludes that the criterion was met.
- Exception noted. For 1 day, the review was skipped, which was within the tolerable rate.
  > The entry omits the number of items tested, and "within the tolerable rate" is the service auditor's conclusion, which does not belong in the factual results.

When a test finds deviations, the results state the extent of the testing, including the number of items tested, and the number and nature of the deviations, even when the service auditor concludes that the criterion was met. When the service auditor extends a sample after finding a deviation, the extent covers every item tested: 30 days plus 20 days, or 50 days. The cause, a reviewer on leave with no backup assigned, may be added to help users, but conclusions about whether the deviation matters belong in the service auditor's evaluation and opinion, not in the results.

</MultipleChoice>

---

## Form and Content of SOC 1® and SOC 2® Reports {/* #form-and-content-of-soc-1-and-soc-2-reports */}

SOC reports are commonly organized in the sections below. The numbering is convention, not a requirement, but the content is consistent.

### SOC 1® Report {/* #soc-1-report */}

| Section | Title | Contents |
|---|---|---|
| **I** | Independent Service Auditor's Report | Scope, responsibilities, inherent limitations, and the opinion on fair presentation of the description, suitability of design, and (Type 2) operating effectiveness |
| **II** | Management's Assertion | Management's written assertion about the description and the controls |
| **III** | Description of the System | Services provided, classes of transactions, processing procedures, records and reports, control objectives and controls, CUECs, subservice organizations (with CSOCs under the carve-out method), and (Type 2) relevant changes to the system during the period |
| **IV** | Control Objectives, Controls, and Tests | The control objectives and related controls; in a Type 2 report, the tests of controls and results |
| **V** | Other Information (optional) | Information from management not covered by the opinion, such as responses to exceptions |

<Picture name="exhibits" />

The service auditor's report in Section I ends by restricting its use to the specified parties: management of the service organization, user entities of the system (as of the date, in a Type 1 report, or during some or all of the period, in a Type 2 report), and the auditors who audit those user entities' financial statements. These parties are expected to understand the system well enough to consider the report, together with information about the user entities' own controls, in assessing the risks of material misstatement. Prospective customers are not among them, unlike in a SOC 2® report, whose specified parties may include prospective user entities.

<MultipleChoice id="MCQ-ISC-00797">

Honeycomb & Hollow LLP is issuing its report on Bear Co.'s SOC 1® Type 2 examination for the year ended September 30, Year 2. Bear Co. hopes to show the report to employers it is courting as new clients. To whom should the report restrict its use?

- Bear Co.'s management and its board of directors only
  > The report exists for user entities and their auditors, so restricting it to Bear Co.'s own management and board would exclude its main users.
- Bear Co.'s management, user entities, their auditors, and prospective user entities
  > Prospective user entities may be specified parties of a SOC 2® report, but a SOC 1® report is for user entities of the system during the period and their auditors.
- Any party Bear Co. chooses, since the opinion is unmodified
  > The opinion does not change a SOC 1® report's restricted use. General-use reports, such as a SOC 3® report, address other subject matter.
- [o] Bear Co.'s management, its user entities during the period, and their auditors
  > A SOC 1® Type 2 report is restricted to the service organization's management, user entities during some or all of the period, and their auditors, who use it in assessing the risks of material misstatement.

A SOC 1® report is a restricted-use report. The service auditor's report closes with a paragraph limiting its use to management of the service organization, user entities of the system during some or all of the period (or as of the date, in a Type 1 report), and their auditors, who have enough understanding to consider it, along with information about the user entities' own controls, in assessing the risks of material misstatement in user entities' financial statements. The employers Bear Co. hopes to sign are not user entities yet, so they are not among the specified parties.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00798">

Grizzly Inc.'s auditor obtains Bear Co.'s SOC 1® Type 2 report on its payroll system, organized in the usual five sections. Before relying on Bear Co.'s controls, the auditor wants the list of complementary user entity controls that Grizzly itself must perform. In which of the following sections of the report should the auditor look?

- Section I, Independent Service Auditor's Report
  > The service auditor's report explains that the description includes CUECs, that they were not evaluated, and that the opinion is conditioned on them, but it does not list them.
- Section II, Management's Assertion
  > Management's assertion states its conclusions about the description and the controls. The CUECs themselves are part of the description.
- [o] Section III, Description of the System
  > The description lists the services, processing procedures, control objectives and controls, CUECs, and subservice organizations, so users know what is expected of them.
- Section V, Other Information
  > Other information is management's additional material that the opinion does not cover, such as responses to exceptions. CUECs belong in the description, which the opinion does cover.

A SOC 1® report is commonly organized as the service auditor's report (Section I), management's assertion (Section II), the description of the system (Section III), the control objectives, controls, and tests (Section IV), and optional other information (Section V). The CUECs are listed in the description, so user entities and their auditors can see which controls the user entities must perform. The service auditor's report refers to them and conditions the opinion on them, and Grizzly's auditor must then consider whether Grizzly performs them.

</MultipleChoice>

### SOC 2® Report {/* #soc-2-report */}

| Section | Title | Contents |
|---|---|---|
| **I** | Independent Service Auditor's Report | Scope, responsibilities, inherent limitations, and the opinion on the description, suitability of design, and (Type 2) operating effectiveness against the applicable Trust Services Criteria |
| **II** | Management's Assertion | Management's assertion that the description follows the description criteria and that the controls provide reasonable assurance of achieving the service commitments and system requirements |
| **III** | Description of the System | Services, principal service commitments and system requirements, the five system components, relevant system incidents, the applicable criteria and related controls, CUECs, subservice organizations and CSOCs, and (Type 2) significant changes |
| **IV** | Criteria, Controls, Tests, and Results | The applicable criteria mapped to the related controls; in a Type 2 report, the tests and results |
| **V** | Other Information (optional) | Management's additional information, not covered by the opinion |

Section V is where management may put information that is not part of the description of the system during the period, such as its responses to exceptions or plans for future changes. The service auditor reads it for material inconsistencies with the description and the test results and asks management to correct any, but the opinion does not cover it, and the service auditor's report says that it expresses no opinion on that information.

```drawing
# Anatomy of a SOC report: Sections I through V
text: The five conventional sections of a SOC 1 or SOC 2 report. Section I is the Independent Service Auditor's Report (written by the service auditor). Section II is Management's Assertion (written by management). Section III is the Description of the System (written by management, covered by the opinion). Section IV is Criteria or Objectives, Controls, Tests, and Results (controls by management; Type 2 tests and results by the service auditor, covered by the opinion). Section V is Optional Other Information (management responses and plans, not covered by the opinion; read only for material inconsistencies).
svg h=560
<rect x="10" y="10" width="1210" height="92" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="58" y="68" text-anchor="middle" font-weight="500">I</text>
<text x="130" y="52" font-weight="500">Independent Service Auditor's Report</text>
<text x="130" y="88" class="ax" style="font-size:31px">Scope, CUECs/CSOCs, limitations, opinion, restricted use</text>
<text x="1250" y="66" class="ax">Service auditor</text>
<rect x="10" y="118" width="1210" height="92" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<text x="58" y="176" text-anchor="middle" font-weight="500">II</text>
<text x="130" y="160" font-weight="500">Management's Assertion</text>
<text x="130" y="196" class="ax" style="font-size:31px">Written assertion on description, design, and (Type 2) operation</text>
<text x="1250" y="174" class="ax">Management</text>
<rect x="10" y="226" width="1210" height="92" rx="8" fill="#ffffff" stroke="var(--green)" stroke-width="2.5" />
<rect x="10" y="226" width="96" height="92" rx="8" fill="var(--tint)" />
<text x="58" y="284" text-anchor="middle" font-weight="500">III</text>
<text x="130" y="268" font-weight="500">Description of the System</text>
<text x="130" y="304" class="ax" style="font-size:31px">Services, boundaries, controls, CUECs, CSOCs, incidents, changes</text>
<rect x="10" y="334" width="1210" height="92" rx="8" fill="#ffffff" stroke="var(--green)" stroke-width="2.5" />
<rect x="10" y="334" width="96" height="92" rx="8" fill="var(--tint)" />
<text x="58" y="392" text-anchor="middle" font-weight="500">IV</text>
<text x="130" y="376" font-weight="500">Criteria, Controls, Tests, and Results</text>
<text x="130" y="412" class="ax" style="font-size:31px">Controls mapped to criteria; Type 2 tests and factual results</text>
<path d="M1244 234H1264V418H1244" fill="none" stroke="var(--green)" stroke-width="4.5" />
<text x="1286" y="314" font-weight="500">Covered by</text>
<text x="1286" y="356" font-weight="500">the opinion</text>
<text x="1286" y="398" class="ax" style="font-size:31px">Subject matter</text>
<rect x="10" y="454" width="1210" height="92" rx="8" fill="var(--track)" stroke="var(--line)" stroke-width="2" stroke-dasharray="8 6" />
<text x="58" y="512" text-anchor="middle" font-weight="500">V</text>
<text x="130" y="496" font-weight="500">Other Information (optional)</text>
<text x="130" y="532" class="ax" style="font-size:31px">Management's responses to exceptions and future plans</text>
<text x="1250" y="496" font-weight="500">No opinion</text>
<text x="1250" y="532" class="ax" style="font-size:31px">Read for inconsistencies</text>
[phone]
table tight Section | Role and opinion coverage
- I: Auditor's Report | Scope, limitations, opinion, restricted use
- II: Assertion | Management's written assertion
- (hl) III: Description | System, CUECs, CSOCs (covered by opinion)
- (hl) IV: Tests and Results | Controls and Type 2 results (covered by opinion)
- V: Other Information | Management responses (no opinion; read for conflicts)
```

<MultipleChoice id="MCQ-ISC-00799">

After late removals of access were found in its SOC 2® Type 2 examination for Year 1, Polar Inc. installed automated termination triggers in February, Year 2. Management wants the report to explain that fix and to describe a data center move planned for Year 3. Where in the report should this information appear?

- In the description of the system, covered by the opinion on the description
  > The description presents the system during Year 1. A Year 2 fix and Year 3 plans are not part of that system, and placing them there would invite users to read them as covered by the opinion.
- In the results column, after each exception it addresses
  > The results are the service auditor's factual findings. Management's responses are management's statements and do not belong there.
- [o] In a separate section of other information that the opinion does not cover
  > Management's responses and plans go in a separate section of other information provided by the service organization. The service auditor reads it for material inconsistencies but expresses no opinion on it.
- Nowhere, since a SOC 2® report may contain no information from management
  > Management's assertion and the description are both management's information. The report may also include other information, set apart from what the opinion covers.

A SOC 2® opinion covers the description of the system during the period and the controls stated in it. Information that management adds beyond that, such as responses to exceptions and plans for the future, goes in a separate section of other information provided by the service organization, usually the fifth. The service auditor reads it for material inconsistencies with the description and the test results, asks management to correct any, and states in its report that it expresses no opinion on that information.

</MultipleChoice>

#### When Other Information Is Inconsistent {/* #when-other-information-is-inconsistent */}

<Picture name="scale" />

Reading the other information is not a formality. If the service auditor finds that it is materially inconsistent with the description or the test results, or that it contains a material misstatement of fact, it asks management to correct it. If management refuses, the opinion is not modified, because the opinion does not cover the other information. The service auditor takes other action instead. Depending on the circumstances, it may describe the inconsistency in its own report, withhold the report until the information is corrected or removed, or withdraw from the engagement, usually after consulting legal counsel.

**Example:** In Section V of **Polar Inc.**'s report, management states that "every exception identified in the examination was corrected during the period." The results in Section IV show late removals of access continuing through December, the last month of the period. Honeycomb & Hollow LLP asks Polar to correct the statement. If Polar refuses, Honeycomb & Hollow might add a paragraph to its report explaining that the statement is inconsistent with the test results, so users do not take it as covered by the examination.

<MultipleChoice id="MCQ-ISC-00800">

In Section V, other information, of Bear Co.'s SOC 2® Type 2 report, management states that Bear Co. "experienced no security incidents during the period." The description in Section III discloses an April incident that exposed one employer's payroll data. Management refuses to correct the statement. Which action may the service auditor take?

- [o] Describe the inconsistency in its own report
  > When management will not correct a material inconsistency in the other information, the service auditor can describe it in its report. Withholding the report or withdrawing, usually after legal advice, are the other options.
- Qualify the opinion on the description for the statement
  > The statement is in the other information, which the opinion does not cover. The description itself discloses the incident correctly.
- Take no action, since the opinion does not cover Section V
  > The opinion does not cover Section V, but the service auditor reads it, and a material inconsistency that management will not correct calls for further action.
- Rewrite the statement in Section V before issuing the report
  > Section V is management's information. The service auditor can ask management to correct it, but it does not rewrite management's statements.

The service auditor reads the other information for material inconsistencies with the description and the test results, and for material misstatements of fact, and asks management to correct any it finds. Bear Co.'s claim of no security incidents contradicts the incident disclosed in its own description. Because the opinion does not cover Section V, management's refusal does not lead to a modified opinion. Instead the service auditor considers further action: describing the inconsistency in its report, withholding the report, or withdrawing from the engagement, usually after consulting legal counsel.

</MultipleChoice>

#### Additional Subject Matter and Criteria {/* #additional-subject-matter-and-criteria */}

<Picture name="checklist" />

Some users want assurance on more than the Trust Services Criteria cover. A health insurer may want to know how a claims processor's controls address the requirements of the HIPAA Security Rule; a cloud customer may ask about the Cloud Security Alliance's Cloud Controls Matrix. Rather than arrange a separate engagement, a service organization can expand its SOC 2® examination to address **additional subject matter** or **additional criteria**, a report often called **SOC 2+**.

The expansion runs through the whole report. Management's description covers the additional subject matter or shows how the controls relate to the additional criteria, management's assertion addresses them, the service auditor's procedures and opinion extend to them, and the tests and results reflect them. The additional criteria must be suitable and available to users, like any criteria. The Trust Services Criteria themselves do not change: the common criteria and the criteria for each category in scope still apply in full.

**Example:** **Polar Inc.** signs a health care customer that wants assurance about controls over protected health information. Polar engages Honeycomb & Hollow LLP for a SOC 2® Type 2 examination of security and confidentiality that also addresses the requirements of the HIPAA Security Rule as additional criteria. Polar's controls are mapped to both sets of criteria, and the opinion covers both.

<MultipleChoice id="MCQ-ISC-00801">

Panda Industries' customers want assurance about its controls measured against the Cloud Security Alliance's Cloud Controls Matrix in addition to the Trust Services Criteria for security, and Panda prefers to give them a single report. Which of the following can Honeycomb & Hollow LLP provide?

- A SOC 1® report with control objectives taken from the matrix
  > A SOC 1® report addresses controls relevant to user entities' financial reporting. The customers want assurance about security, measured against the matrix and the Trust Services Criteria.
- Two separate reports, since a report cannot combine criteria
  > Additional criteria can be addressed in the same SOC 2® report. Panda's preference for a single report can be met.
- [o] A SOC 2® report that adds the matrix as additional criteria
  > A SOC 2® examination can be expanded to address additional criteria, such as the Cloud Controls Matrix, with the description, assertion, tests, and opinion covering them alongside the Trust Services Criteria.
- Nothing, since a SOC 2® report may use only the Trust Services Criteria
  > A SOC 2® report always uses the Trust Services Criteria, but it can also address additional subject matter and additional criteria that are suitable and available.

A service organization can expand its SOC 2® examination to address additional subject matter or additional criteria, a report often called SOC 2+. The description, management's assertion, the service auditor's procedures, the tests and results, and the opinion all extend to the additional criteria, which must be suitable and available to users. Panda's customers get one report covering both the Trust Services Criteria for security and the Cloud Controls Matrix. A SOC 1® report, by contrast, addresses controls relevant to user entities' financial reporting.

</MultipleChoice>

### The Service Auditor's Report {/* #the-service-auditors-report */}

<Picture name="notes-check" />

Deciding the appropriate form and content of the report comes down to including the right elements. A SOC 2® Type 2 report from the service auditor typically contains:

1. A **title** that includes the word "independent."
2. An **addressee**, usually the service organization's management or board.
3. A **scope** section identifying the description, the period, the criteria, and how CUECs, subservice organizations, and any other information are treated.
4. The **service organization's responsibilities** for the description, the assertion, the controls, and the commitments.
5. The **service auditor's responsibilities**, including that the examination was conducted under AICPA attestation standards to obtain reasonable assurance, and that the service auditor is required to be independent and to meet its other ethical responsibilities.
6. The **inherent limitations** of controls, including the risk of projecting conclusions to future periods.
7. A reference to the **description of tests of controls** and their results.
8. The **opinion**.
9. A **restricted use** paragraph naming the specified parties.
10. The firm's **signature**, its **city and state**, and the **report date**.

A Type 1 report omits the operating effectiveness opinion and the tests of operating effectiveness. A SOC 3® report is much shorter: a general-use report with the service auditor's opinion, management's assertion, and a brief description of the system and its boundaries, without a detailed description or test results.

<MultipleChoice id="MCQ-ISC-00802">

Polar Inc. receives both a SOC 2® Type 2 report and a SOC 3® report from Honeycomb & Hollow LLP on the same system for the same period. Which of the following appears in the SOC 2® Type 2 report but not in the SOC 3® report?

- Management's written assertion about the controls
  > Both reports include management's assertion. In a SOC 3® report it is a single statement that the controls were effective throughout the period.
- The service auditor's opinion on the controls
  > Both reports contain an opinion. The SOC 3® opinion addresses whether the controls were effective, without the detail of a SOC 2® report.
- A description of the boundaries of the system
  > A SOC 3® report includes a brief description of the system and its boundaries, although not the detailed description of a SOC 2® report.
- [o] The tests of controls and their results
  > A SOC 2® Type 2 report describes each test of controls and its results, including any exceptions. A SOC 3® report, written for general use, leaves them out.

A SOC 3® report covers the same system and criteria as a SOC 2® report but is written for general use, so it can be posted on a website. It contains the service auditor's opinion, management's assertion, and a brief description of the system and its boundaries. It leaves out what makes a SOC 2® report a restricted-use document: the detailed description of the system, including CUECs and subservice organization details, and the service auditor's description of the tests of controls and their results.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00803">

In September, Year 2, Grizzly Inc. reads Polar Inc.'s SOC 2® Type 2 report for the year ended December 31, Year 1, which contains unmodified opinions. Grizzly's controller concludes that Polar's controls must be operating effectively now. Which part of the service auditor's report warns against that conclusion?

- The restricted use paragraph naming the specified parties
  > The restricted use paragraph limits who may use the report. It says nothing about relying on the conclusions for later periods.
- [o] The section on the inherent limitations of controls
  > The inherent limitations section notes the limits of any system of internal control, such as human error and circumvention, and warns that projecting conclusions to future periods is risky, because controls may become inadequate or compliance with them may deteriorate.
- The statement of the service organization's responsibilities
  > That section sets out management's responsibility for the description, the assertion, the controls, and the commitments. It does not address later periods.
- The description of the tests of controls and their results
  > The tests show what the service auditor did during Year 1 and what it found. They do not warn about relying on the results for later periods.

Every SOC 2® service auditor's report includes a section on inherent limitations. It notes that the description serves the common needs of a broad range of users, that any system of internal control has inherent limitations, including the possibility of human error and the circumvention of controls, and that projecting any conclusions about the controls to future periods is subject to the risk that controls may become inadequate because of changes in conditions or that the degree of compliance with policies or procedures may deteriorate. Polar's Type 2 opinion covers Year 1 only; Grizzly needs other evidence about Polar's controls since then.

</MultipleChoice>

#### Restricted Use of a SOC 2® Report {/* #restricted-use-of-a-soc-2-report */}

<Picture name="disaster-hot-site" />

A SOC 2® report is restricted too, but its circle of specified parties is wider than a SOC 1® report's, because more kinds of readers have a stake in a service organization's security, availability, and the other categories. The restricted use paragraph in the AICPA's illustrative SOC 2® report names:

- Management of the service organization.
- User entities of the system during some or all of the period (or as of the date, in a Type 1 report).
- Business partners of the service organization subject to risks arising from interactions with the system.
- Practitioners providing services to those user entities and business partners.
- Prospective user entities and business partners.
- Regulators.

These parties must have sufficient knowledge and understanding to use the report: of the nature of the service, how the system interacts with user entities, business partners, subservice organizations, and others, internal control and its limitations, CUECs and CSOCs, user entity responsibilities, the applicable Trust Services Criteria, and the risks that threaten the service commitments and system requirements and how controls address them. The paragraph ends by stating that the report is not intended to be used by anyone else. Readers without that connection or background, such as investors or the general public, are who a SOC 3® report is for.

**Example:** **Bear Co.** may give its SOC 2® report to an employer that is considering becoming a client and to a regulator that oversees payroll providers. It should not post the report on its website or send it to a fund that is deciding whether to buy Bear Co.'s shares.

<MultipleChoice id="MCQ-ISC-00804">

Bear Co. has received an unmodified SOC 2® Type 2 report on its payroll system from Honeycomb & Hollow LLP. Several parties ask Bear Co. for a copy. Which of the following may receive the report as a specified party?

- A bank deciding whether to lend money to Bear Co.
  > A lender's interest is in Bear Co.'s finances. It is not a user entity, a business partner exposed to risks from interactions with the system, or one of the other specified parties.
- [o] A CPA firm advising a Bear Co. user entity on vendor risk
  > Practitioners providing services to user entities and business partners are among the specified parties, provided they have the knowledge and understanding the report requires.
- A fund deciding whether to invest in Bear Co.'s shares
  > Investors are not among the specified parties of a SOC 2® report. A general-use SOC 3® report is the one meant for readers like them.
- Visitors to Bear Co.'s website who want to see its controls
  > A SOC 2® report is restricted to specified parties and is not posted for anyone to read. Bear Co. could post a SOC 3® report instead.

The restricted use paragraph of a SOC 2® report names management of the service organization, user entities during some or all of the period, business partners subject to risks arising from interactions with the system, practitioners providing services to those user entities and business partners, prospective user entities and business partners, and regulators, all of whom must have sufficient knowledge and understanding of the service, the system, internal control, the complementary controls, the criteria, and the risks. A CPA firm advising one of Bear Co.'s user entities fits. Lenders, investors, and the general public do not; for them, Bear Co. could obtain a SOC 3® report.

</MultipleChoice>

#### Dating the Report {/* #dating-the-report */}

<Picture name="tilted-scale" />

The date on the service auditor's report marks how far the service auditor's responsibility for events runs. The service auditor considers subsequent events up to that date, and management's written representations carry the same date. The report is dated no earlier than the date on which the service auditor has obtained sufficient appropriate evidence to support its opinion. That evidence includes management's final description and written assertion, since the opinion addresses the same matters as the assertion, as well as the completed tests and the service auditor's review of its own documentation.

Two other dates are easy to confuse with the report date. The end of the period (or the as-of date of a Type 1 report) sets what the report covers, not when it is dated. And the date the tests are finished is too early if management's final description or assertion arrives later.

**Example:** **Bear Co.**'s SOC 2® Type 2 examination covers the year ended June 30, Year 2. Honeycomb & Hollow LLP finishes its tests on August 12, Year 2, completes its review of the documentation on August 16, and receives Bear Co.'s final description and signed assertion on August 19. The earliest date for the report is August 19, Year 2, and the representation letter is dated the same day as the report.

<MultipleChoice id="MCQ-ISC-00805">

In Kodiak Corp.'s SOC 2® Type 2 examination for the year ended March 31, Year 2, the service auditor finished its tests on May 6 and its review of the documentation on May 12. Kodiak delivered its final description and signed written assertion on May 16 and wants the report by May 31. What is the earliest date the report can bear?

- March 31, Year 2
  > The end of the period sets what the report covers, not when it can be dated. Most of the evidence did not exist yet.
- May 6, Year 2
  > The tests were finished, but the service auditor did not yet have management's final description and written assertion, which its opinion addresses.
- May 12, Year 2
  > The documentation had been reviewed, but management's final description and written assertion did not arrive until May 16.
- [o] May 16, Year 2
  > The report is dated no earlier than the date the service auditor has sufficient appropriate evidence, which here is complete only when the final description and written assertion arrive on May 16.

A service auditor's report is dated no earlier than the date on which the service auditor has obtained sufficient appropriate evidence to support its opinion, including management's final description and written assertion and the review of the engagement documentation. The last of those arrived on May 16, Year 2. The report can be dated that day or later, up to when Kodiak wants it, and management's written representations carry the same date as the report, so they cover events through the end of the service auditor's work.

</MultipleChoice>

#### What a Type 1 Report Leaves Out {/* #what-a-type-1-report-leaves-out */}

<Picture name="signing" />

A Type 1 report is built from the same elements, with differences that users sometimes miss. Its scope and opinion speak as of a date, not throughout a period, and they stop at the description and the suitability of design. The report also says so expressly: the service auditor states that it did not perform any procedures regarding the operating effectiveness of the controls and, accordingly, does not express an opinion on it. There is no description of tests of operating effectiveness and results; the section that would hold them lists the control objectives or criteria and the related controls only.

That statement matters to readers. A Type 1 report shows that controls were suitably designed and in place on one date; it gives no evidence about how consistently they operated. A user auditor who plans to rely on the service organization's controls to reduce control risk needs a Type 2 report covering a period that overlaps the user entity's year, and so does a customer who wants to know that the controls worked.

**Example:** **Kodiak Corp.**'s first SOC 1® report on its claims processing system is a Type 1 report as of November 30, Year 2. Section IV lists each control objective and the controls designed to achieve it, with no tests or results. User auditors can use the report to understand Kodiak's controls and their design, but not to reduce control risk.

<MultipleChoice id="MCQ-ISC-00806">

Sun Bear Co.'s SOC 1® Type 1 report as of September 30, Year 2, has an unmodified opinion. The auditor of Grizzly Inc., a client with a December 31 year-end, plans to rely on Sun Bear's controls to reduce control risk in the Year 2 audit. Which statement in the report bears most directly on that plan?

- That the controls were suitably designed as of September 30, Year 2
  > Suitable design is necessary for reliance but not enough. Reducing control risk requires evidence that the controls operated effectively during the year.
- [o] That no procedures were performed on operating effectiveness
  > A Type 1 report states that the service auditor performed no procedures regarding operating effectiveness and expresses no opinion on it, so on its own it cannot support reducing control risk.
- That the description fairly presents the system as of September 30
  > Fair presentation of the description helps the auditor understand the system, but it says nothing about whether the controls operated during Year 2.
- That the report is restricted to Sun Bear, its clients, and their auditors
  > Grizzly's auditor is one of the specified parties, so the restriction does not affect its plan.

A Type 1 report addresses the description and the suitability of design of controls as of a date, and it states that the service auditor performed no procedures regarding operating effectiveness and expresses no opinion on it. A user auditor who plans to reduce control risk needs evidence that the controls operated effectively during the period under audit, which a Type 2 report covering a period that overlaps Grizzly's year would provide. Grizzly's auditor can use the Type 1 report to understand Sun Bear's controls, but before reducing control risk it needs other evidence, such as a later Type 2 report or its own tests of the controls.

</MultipleChoice>

### SOC 1® and SOC 2® Compared {/* #soc-1-and-soc-2-compared */}

| Dimension | SOC 1® | SOC 2® |
|---|---|---|
| **Standard** | AICPA attestation standards for SOC 1® engagements and the SOC 1® guide | AICPA attestation examination standards and the SOC 2® guide |
| **Criteria** | Control objectives relevant to user entities' ICFR | Trust Services Criteria (security, plus any other categories selected) and the description criteria |
| **Primary users** | User auditors and user entity management | User entities and other specified parties: customers, business partners, regulators |
| **Use** | Restricted (Type 1 and Type 2) | Restricted (Type 1 and Type 2); SOC 3® is the general-use alternative |
| **Supports a financial statement audit?** | Yes, directly | Not designed to; it addresses operational and compliance concerns |

**Example:** **Kingfisher Industries** runs its accounting on a cloud ERP application and receives two reports from the provider. Its external auditor uses the **SOC 1®** report to evaluate controls relevant to financial reporting, such as controls over automated calculations, interfaces, and changes to the application. Kingfisher's IT governance team uses the **SOC 2®** report to evaluate the provider's security, availability, and confidentiality controls.

<MultipleChoice id="MCQ-ISC-00807">

Kingfisher Industries receives two reports on the cloud ERP application it uses for its accounting: a SOC 1® Type 2 report and a SOC 2® Type 2 report. Against what are the provider's controls evaluated in the SOC 1® report and in the SOC 2® report, respectively?

- [o] Control objectives specified by management; the Trust Services Criteria
  > A SOC 1® report measures controls against control objectives that service organization management specifies, relevant to user entities' financial reporting. A SOC 2® report measures them against the Trust Services Criteria.
- The Trust Services Criteria; control objectives specified by management
  > This reverses the two. Management writes its own control objectives in SOC 1®; the AICPA's Trust Services Criteria are the criteria for SOC 2®.
- Control objectives specified by management; the AICPA's description criteria
  > The description criteria in DC section 200 are the criteria for the SOC 2® description of the system. The controls themselves are evaluated against the Trust Services Criteria.
- The 17 principles of the COSO framework; the Trust Services Criteria
  > COSO's principles are restated within the SOC 2® common criteria, but a SOC 1® report does not evaluate controls against them. It uses the control objectives that management specifies.

The two kinds of examination differ first in their criteria. A SOC 1® engagement evaluates controls against control objectives that management specifies, which must be reasonable given the services that affect user entities' financial reporting. A SOC 2® engagement evaluates controls against the Trust Services Criteria for security and any other categories in scope, and evaluates the description against the description criteria in DC section 200. That is why Kingfisher's external auditor uses the SOC 1® report and its IT governance team the SOC 2® report.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00808">

Polar Inc. engages Honeycomb & Hollow LLP to perform a SOC 2® Type 2 examination of its cloud accounting platform, covering security and availability. Polar also receives a SOC 1® report on the same platform each year. Under which of the following professional standards does Honeycomb & Hollow perform the SOC 2® examination?

- [o] The attestation standards for examinations, with the SOC 2® guide
  > SOC 2® examinations are attestation engagements performed under the AICPA's general and examination attestation standards, applied through the SOC 2® guide.
- The attestation standard for controls relevant to user entities' financial reporting
  > That separate attestation standard governs SOC 1® engagements, which address controls relevant to user entities' financial reporting. It does not apply to a SOC 2® examination.
- The auditing standards for audits of financial statements
  > The auditing standards govern audits of financial statements. A SOC examination is an attestation engagement on a system and its controls, not an audit.
- The attestation standards for agreed-upon procedures
  > An agreed-upon procedures engagement reports findings without an opinion. A SOC 2® examination ends in an opinion, so it is performed under the examination standards.

SOC 1® engagements are performed under the attestation standards for reporting on controls at a service organization and the SOC 1® guide. SOC 2® examinations, like SOC 3® and SOC for Cybersecurity examinations, are performed under the general attestation examination standards, with an AICPA guide for each. Polar's SOC 1® report on the same platform does not change the standards that govern its SOC 2® examination.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| CUECs | Listed in the description, not tested, and built into the opinion's wording; their existence does not modify the opinion |
| Carve-out reporting | Subservice controls excluded; CSOCs listed; opinion conditioned on them; most common method |
| Inclusive reporting | Subservice controls included and tested; the subservice organization also asserts |
| Opinions | Unmodified, qualified (material but confined), adverse (material and pervasive), disclaimer (pervasive scope limitation) |
| Test results | Criterion, control, test performed, results; exceptions state items tested and number and nature of deviations; management responses belong in other information |
| Report form | Service auditor's report, management's assertion, system description, tests and results, optional other information |

---

## Practice Questions {/* #practice-questions */}

**1.** {/* #PRB-ISC-00080 */} **Illini Entertainment** relies on a SOC 1® Type 2 report from its payroll provider. The report lists a CUEC requiring user entities to review and approve payroll exception reports weekly. What should Illini Entertainment's external auditor do?

- A. Accept the SOC 1® report without further work, because the opinion is unmodified
- B. Ask the service auditor to test the CUEC next year
- C. Test whether Illini Entertainment actually reviews and approves the exception reports weekly
- D. Modify the audit opinion because a CUEC exists

**2.** {/* #PRB-ISC-00081 */} A service organization uses a cloud infrastructure provider as a subservice organization and reports under the **carve-out method**. How does the subservice organization appear in the SOC 2® report?

- A. Its controls are tested and the results appear with the other tests
- B. It is not mentioned anywhere in the report
- C. The description identifies it and lists CSOCs, but its controls are not tested
- D. The service auditor issues a separate opinion on it

**3.** {/* #PRB-ISC-00082 */} In a SOC 2® Type 2 examination, the service auditor inspects access removal records for 40 terminated employees and finds that 12 kept access for more than 72 hours, against a 24-hour policy. What is the most likely effect?

- A. None, because fewer than half of the items were exceptions
- B. The exceptions are listed in the results, but the opinion is unmodified because management has since fixed the process
- C. The service auditor evaluates whether the 30% deviation rate means the related criterion was not met, which would call for a qualified or adverse opinion
- D. The service auditor must disclaim an opinion

:::tip[Answers]

1. **C.** CUECs are outside the service auditor's testing but necessary for the control objectives to be achieved. The user auditor must obtain evidence that the client performs the CUEC before relying on the service organization's controls.

2. **C.** Under the carve-out method, the description identifies the subservice organization and lists the CSOCs assumed to operate there, but its controls are excluded from the examination, and the opinion is conditioned on those CSOCs.

3. **C.** A 30% deviation rate (12 of 40) is high. The service auditor must evaluate whether the deviations mean the related criterion was not met; if so, the opinion is qualified if the problem is confined, or adverse if it is pervasive. Remediation after the fact does not erase deviations during the period (so B is wrong), and nothing here limits the scope of the examination (so D is wrong).

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00809">

Grizzly Inc. wants to rely on Polar Inc.'s SOC 2® Type 2 report, which contains an unmodified opinion, in assessing the risks of using Polar Ledger for its accounting. The report presents Polar's cloud host by the carve-out method and lists complementary user entity controls (CUECs), such as removing departed employees' access. What should Grizzly do?

- Rely on the unmodified opinion for both the CUECs and the host
  > The opinion is conditioned on the CUECs and the CSOCs; it does not cover them. Neither the CUECs nor the host's controls were evaluated.
- Ask Polar's service auditor to test its CUECs and the host
  > CUECs operate at user entities, and carved-out controls are excluded from the examination. Polar's service auditor tests neither.
- [o] Check its own CUECs and obtain assurance about the host
  > Every user must check that it performs the CUECs the opinion assumes, and under the carve-out method users need separate assurance about the subservice organization, usually from its own SOC report.
- Check its own CUECs only, since the opinion covers the host
  > Under the carve-out method, the host's controls are excluded from Polar's examination. An opinion that covered the host would come from the inclusive method.

Two rules apply. The opinion in Polar's report is conditioned on user entities applying the CUECs assumed in the system's design, so each customer must check that it performs them, such as removing departed employees' access. And because the cloud host is carved out, its controls were excluded from Polar's examination: the opinion is conditioned on the CSOCs, and users obtain separate assurance about the host, usually from the host's own SOC report. Grizzly needs both before relying on the report.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00810">

Bear Co.'s SOC 2® Type 2 report presents Kingfisher Industries by the carve-out method, so Honeycomb & Hollow LLP does not evaluate Kingfisher's controls. All of Bear Co.'s own controls, including its monitoring of Kingfisher, met the criteria. What is the effect on the opinion of leaving Kingfisher's controls untested?

- Qualified, for a scope limitation over Kingfisher's controls
  > A scope limitation is an inability to obtain evidence about the subject matter. Under the carve-out method, Kingfisher's controls are not part of the subject matter, so there is no limitation.
- Disclaimed, since controls needed to meet the criteria were untested
  > A disclaimer is for a scope limitation with pervasive possible effects. Excluding a subservice organization is a way of presenting the system, not a failure to obtain evidence.
- [o] Unmodified, since carving out is not a scope limitation
  > The carve-out method defines what the examination covers. The report states that Kingfisher's controls were excluded and conditions the opinion on the CSOCs, but the opinion itself is unmodified.
- Adverse, since Kingfisher's controls are needed to meet the criteria
  > An adverse opinion requires evidence that controls failed with pervasive effects. Nothing here shows a failure.

Under the carve-out method, the description identifies Kingfisher, describes its services, and lists the CSOCs; the scope section states that Kingfisher's controls were excluded and not evaluated; and the opinion is conditioned on the CSOCs operating as assumed. None of this is a modification. Because Bear Co.'s own controls, including its monitoring of Kingfisher, met the criteria, the opinion is unmodified, and users look to Kingfisher's own report for assurance about Kingfisher's controls.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00811">

Polar Inc.'s SOC 2® Type 2 report for Year 1, covering security and availability, contains an unmodified opinion on operating effectiveness. Polar commits to 99.95% monthly uptime for Polar Ledger. What does the opinion on operating effectiveness tell a Polar customer?

- That Polar met its uptime commitment in every month of Year 1
  > The opinion is about controls, not a guarantee of results. Reasonable assurance is not absolute, and the opinion does not state that each commitment was met.
- [o] That controls gave reasonable assurance of meeting its commitments
  > The opinion addresses whether the controls operated effectively throughout the period to provide reasonable assurance that Polar's service commitments and system requirements were achieved, based on the applicable criteria.
- That the customer's own controls over its use of Polar Ledger were effective
  > The customer's controls, including the CUECs, were not evaluated. The opinion is conditioned on them instead.
- That Polar's controls will continue to operate effectively in Year 2
  > The report's inherent limitations section warns that projecting conclusions to future periods is risky. The opinion covers Year 1 only.

In a SOC 2® Type 2 report, the opinion on operating effectiveness, like management's assertion, says that the controls operated effectively throughout the period to provide reasonable assurance that the service commitments and system requirements were achieved based on the applicable Trust Services Criteria. Reasonable assurance is high but not absolute, the opinion concerns controls rather than results, it is conditioned on the CUECs, and it covers only the period examined.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00812">

In Bear Co.'s SOC 2® Type 2 examination for Year 2, a failed migration destroyed the only evidence of performance for nearly all of Bear Co.'s manual controls for the first nine months. The possible effects on the criteria are material and pervasive. What opinion on operating effectiveness should the service auditor express?

- An unmodified opinion, with the lost records described in the results
  > Without evidence for most controls over most of the period, the service auditor has no basis for concluding that they operated effectively.
- A qualified opinion, for the possible effects of the lost records
  > A qualified opinion fits a scope limitation whose possible effects are material but confined. These reach nearly all manual controls for nine months.
- An adverse opinion, since the controls cannot be shown to have operated
  > An adverse opinion rests on evidence that controls failed. Here the service auditor cannot tell whether they operated, which is a scope limitation.
- [o] A disclaimer of opinion, since the possible effects are pervasive
  > When a scope limitation's possible effects are both material and pervasive, the service auditor cannot form an opinion and disclaims.

The type of modification depends on the cause and on pervasiveness. A scope limitation leads to a qualified opinion when its possible effects are material but confined, and to a disclaimer when they are pervasive. Evidence that controls failed leads instead to a qualified or adverse opinion. Losing the evidence for nearly all manual controls for nine months is a scope limitation with pervasive possible effects, so the service auditor disclaims an opinion on operating effectiveness.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00813">

In Polar Inc.'s SOC 2® Type 2 examination, the service auditor concludes that Polar's controls did not meet criterion CC8.1 during the period, a matter that is material but confined to that criterion. Polar's management then revises its written assertion to say so. How should the service auditor express its opinion?

- Unmodified, on management's revised assertion, since it is now accurate
  > A revised assertion does not make the problem go away. The opinion is still modified, and it is expressed directly on the subject matter.
- [o] Qualified, expressed directly on the controls, not on the assertion
  > When a misstatement leads to a qualified or adverse opinion, the attestation examination standards require the opinion to be expressed directly on the subject matter, even if management revises its assertion to acknowledge the problem.
- Qualified, expressed on management's revised assertion
  > The modification is right, but its form is not. A qualified opinion caused by a misstatement is expressed directly on the subject matter, not on the assertion.
- Adverse, since management has acknowledged the problem
  > Management's acknowledgment does not make a confined problem pervasive. The problem is confined to CC8.1, so the opinion is qualified.

The service auditor's opinion addresses the same matters as management's assertion, and a material problem confined to one criterion calls for a qualified opinion. Under the attestation examination standards, a qualified or adverse opinion caused by a misstatement is expressed directly on the subject matter, here the controls, even when management revises its assertion to acknowledge the problem. A paragraph before the opinion describes the CC8.1 matter, and the opinion reads "except for" that matter.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00814">

Honeycomb & Hollow LLP disclaims an opinion in Kodiak Corp.'s SOC 2® Type 2 examination because of a scope limitation with pervasive possible effects. Before the limitation arose, it had identified a design deficiency in Kodiak's change management controls. What should the disclaimer report do?

- [o] Omit the procedures performed but describe the design deficiency
  > A disclaimer leaves out the procedures performed, because describing them might overshadow the disclaimer, but it still identifies the deficiencies the service auditor found.
- Describe the procedures performed so users see the work that was done
  > Describing the procedures could suggest that the service auditor reached conclusions it did not reach, overshadowing the disclaimer.
- Omit both the procedures and the design deficiency, since no opinion is given
  > A disclaimer still identifies deficiencies the service auditor found, so users are not left unaware of known problems.
- Describe the procedures and express an opinion on the deficient control
  > A disclaimer expresses no opinion, so it cannot also give one on the deficient control, and it does not describe the procedures.

When a scope limitation's possible effects are pervasive, the service auditor disclaims an opinion. The disclaimer does not describe the procedures performed, because doing so might overshadow the disclaimer, but it still identifies any deficiencies the service auditor found, such as Kodiak's design deficiency in change management, so users learn of known problems even without an opinion.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00815">

Bear Co.'s description states that a security guard checks the badge of every person entering the payroll processing room and turns away anyone without one. The checks leave no record. Bear Co.'s SOC 2® Type 2 examination covers a full year. Which of the following tests would provide the best evidence that this control operated?

- Inspected the badge access policy for the payroll processing room
  > A policy shows how the control is meant to work, which supports design. It is no evidence that the guard actually checked badges.
- Inquired of the guards about how badges are checked at the door
  > Inquiry alone is never enough to conclude that a control operated. It must be combined with observation, inspection, or reperformance.
- [o] Observed the guard checking badges at entry on several days
  > A control that leaves no record cannot be inspected or reperformed after the fact. Watching it performed on several occasions across the period is the evidence available.
- Reperformed the badge checks for a sample of the period's entries
  > Past badge checks left no record, so they cannot be reperformed. Reperformance needs something to redo, such as a reconciliation or a comparison.

The four tests of controls are inquiry, observation, inspection, and reperformance, and inquiry alone never supports a conclusion that a control operated. A control that leaves no documentary trail, like a guard's badge check, cannot be inspected or reperformed for past instances, so observation, combined with inquiry and repeated on several occasions across the period, is the main evidence. The test performed column might read: Observed the security guard checking badges at the entrance to the payroll processing room on six days during the period.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00816">

In Polar Inc.'s SOC 2® Type 2 examination, 2 of 40 sampled production changes were deployed without the required second approval. A separate weekly review of all deployments, tested without exceptions, detected both changes and confirmed that they were authorized. The service auditor concludes that criterion CC8.1 was met. How should the report reflect these findings?

- Omit the exceptions, since the criterion was met
  > Every deviation is reported in the results, with the number of items tested and the number and nature of the deviations, even when the criterion is met.
- Describe the exceptions only in management's other information section
  > The other information section holds management's information, which the opinion does not cover. The exceptions are the service auditor's findings and belong in its results.
- List the exceptions and qualify the opinion for CC8.1
  > A deviation does not modify the opinion when, considering other controls that address the same criterion, the criterion is still met.
- [o] List the exceptions in the results, with an unmodified opinion
  > The results report both exceptions factually, while the opinion stays unmodified because the weekly review means CC8.1 was still met.

Two rules combine. The results must state the number of items tested and the number and nature of the deviations: here, for 2 of the 40 changes sampled, the change was deployed without the required second approval. And a deviation modifies the opinion only if, considering all the evidence, including other controls that address the same criterion, the criterion was not met. The weekly review of all deployments caught both changes, so CC8.1 was met and the opinion is unmodified. A Type 2 report often contains exceptions alongside an unmodified opinion.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00817">

Kingfisher Industries receives both a SOC 1® Type 2 report and a SOC 2® Type 2 report on its cloud ERP provider's system. Which item appears in the description of the system in the SOC 2® report but has no counterpart in the SOC 1® description?

- [o] The principal service commitments and system requirements
  > Service commitments and system requirements are the objectives of a SOC 2® engagement, and the description presents the principal ones. A SOC 1® description is built around control objectives instead.
- The complementary user entity controls
  > Both descriptions list CUECs, so that user entities and their auditors know what they must do.
- The controls designed to meet the objectives or criteria
  > Both descriptions present controls: related to control objectives in SOC 1®, and to the applicable Trust Services Criteria in SOC 2®.
- The subservice organizations used and the CSOCs assumed there
  > Both descriptions identify subservice organizations and, under the carve-out method, list the CSOCs.

A SOC 1® description covers the services provided, classes of transactions, processing procedures, records and reports, control objectives and related controls, CUECs, subservice organizations, with CSOCs under the carve-out method, and, in a Type 2 report, relevant changes to the system during the period. A SOC 2® description covers the services, the principal service commitments and system requirements, the system components, relevant system incidents, the applicable criteria and related controls, CUECs, subservice organizations and CSOCs, and, in a Type 2 report, significant changes. Service commitments and system requirements, like system incidents, have no SOC 1® counterpart, because a SOC 1® engagement is measured against control objectives.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00818">

Honeycomb & Hollow LLP is drafting its report on Polar Inc.'s SOC 2® Type 2 examination. Which of the following statements belongs in the section of the report describing the service auditor's responsibilities?

- That the service auditor tested the CUECs at a sample of user entities
  > CUECs operate at user entities and are not evaluated, as the scope section of the report explains.
- That the service auditor is responsible for designing the controls
  > Designing and implementing controls is the service organization's responsibility, set out in its own section of the report.
- That the opinion covers the other information in Section V
  > The opinion does not cover other information, and the report says that the service auditor expresses no opinion on it.
- [o] That the service auditor must be independent and meet ethical duties
  > The service auditor's responsibilities section states that the examination was conducted under AICPA attestation standards to obtain reasonable assurance and that the service auditor is required to be independent and to meet its other ethical responsibilities.

A SOC 2® service auditor's report includes a section on the service auditor's responsibilities, stating that the examination was conducted under AICPA attestation standards to obtain reasonable assurance and that the service auditor is required to be independent of the service organization and to meet its other ethical responsibilities. The service organization's responsibilities for the description, the assertion, and the controls are in a separate section, the scope section explains the treatment of CUECs, and the report states that the service auditor expresses no opinion on other information.

</MultipleChoice>
