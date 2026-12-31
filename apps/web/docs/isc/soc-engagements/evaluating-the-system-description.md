---
uid: isc-evaluating-the-system-description
description: "Comparing a SOC 2 or SOC 1 system description to its criteria, with a marked-up case. Free ISC chapter with practice questions."
---

# Evaluating the System Description

[The System Description](./the-system-description.md) explains what management's description of a service organization's system must contain: the minimum elements the attestation standards set for a SOC 1® description, the nine SOC 2® description criteria in DC section 200, and how the service auditor builds its own understanding of the system and its boundaries. This chapter puts those pieces to work. The service auditor compares the draft description with its criteria, one criterion at a time, and decides whether each difference is a misstatement, whether it is material, and what happens to the report if management will not correct it. The stakes are real: a description that leaves out a vendor, an incident, or a change goes out in a report that customers and their auditors rely on, and it quietly narrows what the opinion covers.

<Picture name="soc-trust-boundary" />

The ISC blueprint tests this at the **Application** level: "Prepare a comparison of management's system description to suitable criteria in a SOC 1® engagement or to the description criteria in a SOC 2® engagement."

The chapter starts with the comparison itself: the worksheet, the four kinds of description misstatement, and how materiality, intent, scope limitations, and management's corrections shape the opinion on the description. The centerpiece is a case comparing **Polar Inc.**'s draft SOC 2® description with the criteria, followed by a shorter SOC 1® comparison for **Bear Co.** Each row of a worksheet applies a criterion explained in [The SOC 2® Description Criteria, One by One](./the-system-description.md#the-soc-2-description-criteria-one-by-one) or [The SOC 1® Description Criteria](./the-system-description.md#the-soc-1-criteria-in-at-c-section-320), and the expectations the draft is measured against come from [Understanding the System and Its Boundaries](./the-system-description.md#understanding-the-system-and-its-boundaries). The report wording is in [Reporting on SOC Engagements](./reporting-on-soc-engagements.md).

---

## Comparing the Description to the Criteria {/* #comparing-the-description-to-the-criteria */}

The comparison is a worksheet with one row for each criterion: DC1 to DC9 for SOC 2®, or the minimum SOC 1® description elements and fair-presentation matters. Work it in this order:

1. **Set expectations** from your understanding: the vendors that belong under DC7, the incidents under DC4, the changes under DC9.
2. **Map the draft**, noting which passage answers each criterion. A criterion with no passage is already a finding.
3. **Corroborate** each statement of fact: does the component exist, is the control performed, is the vendor's role as described?
4. **Look for omissions** by comparing the draft with your expectations.
5. **Look for overstatements**: controls never implemented, components that do not exist, claims that cannot be evaluated, and criteria declared not relevant without a valid reason.
6. **Conclude** on each row, ask management to correct each misstatement, and accumulate those not corrected, other than clearly trivial ones, to evaluate together.

```drawing
# Six-step workflow for comparing a draft description to criteria
text: Six steps in order for evaluating a draft SOC system description. Step 1: Set expectations from your understanding (vendors for DC7, incidents for DC4, changes for DC9). Step 2: Map the draft, matching passages to each criterion. Step 3: Corroborate statements of fact (components, controls, vendor roles). Step 4: Look for omissions by comparing the draft against expectations. Step 5: Look for overstatements (unimplemented controls, nonexistent components, unverifiable claims, invalid "not relevant" claims). Step 6: Conclude on each row, request corrections, and accumulate uncorrected misstatements (other than clearly trivial) to evaluate together.
svg h=420
<rect x="10" y="14" width="470" height="168" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<circle cx="52" cy="64" r="24" fill="var(--text)" />
<text x="52" y="75" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:30px">1</text>
<text x="92" y="75" font-weight="500" style="font-size:34px">Set expectations</text>
<text x="36" y="132" class="ax" style="font-size:30px">Vendors, incidents, changes</text>
<road y="98" from="498" to="588" />
<rect x="605" y="14" width="470" height="168" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<circle cx="647" cy="64" r="24" fill="var(--text)" />
<text x="647" y="75" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:30px">2</text>
<text x="687" y="75" font-weight="500" style="font-size:34px">Map the draft</text>
<text x="631" y="132" class="ax" style="font-size:30px">Match passages to DC1-DC9</text>
<road y="98" from="1093" to="1183" />
<rect x="1200" y="14" width="470" height="168" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<circle cx="1242" cy="64" r="24" fill="var(--text)" />
<text x="1242" y="75" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:30px">3</text>
<text x="1282" y="75" font-weight="500" style="font-size:34px">Corroborate facts</text>
<text x="1226" y="132" class="ax" style="font-size:30px">Verify controls and vendors</text>
<rect x="10" y="236" width="470" height="168" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<circle cx="52" cy="286" r="24" fill="var(--text)" />
<text x="52" y="297" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:30px">4</text>
<text x="92" y="297" font-weight="500" style="font-size:34px">Find omissions</text>
<text x="36" y="354" class="ax" style="font-size:30px">Draft vs. your expectations</text>
<road y="320" from="498" to="588" />
<rect x="605" y="236" width="470" height="168" rx="8" fill="#ffffff" stroke="var(--line)" stroke-width="2" />
<circle cx="647" cy="286" r="24" fill="var(--text)" />
<text x="647" y="297" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:30px">5</text>
<text x="687" y="297" font-weight="500" style="font-size:34px">Spot overclaims</text>
<text x="631" y="354" class="ax" style="font-size:30px">Unbuilt controls and puffery</text>
<road y="320" from="1093" to="1183" class="green" />
<rect x="1200" y="236" width="470" height="168" rx="8" fill="var(--tint)" stroke="var(--green)" stroke-width="2.5" />
<circle cx="1242" cy="286" r="24" fill="var(--green)" />
<text x="1242" y="297" text-anchor="middle" font-weight="500" style="fill:#ffffff;font-size:30px">6</text>
<text x="1282" y="297" font-weight="500" style="font-size:34px">Conclude</text>
<text x="1226" y="354" style="font-size:30px">Amend or evaluate together</text>
[phone]
list numbers
- Set expectations ;; Vendors (DC7), incidents (DC4), changes (DC9)
- Map the draft ;; Match passages to each criterion; blanks are findings
- Corroborate facts ;; Verify components, controls, and vendor roles
- Look for omissions ;; Compare the draft against your expectations
- Look for overstatements ;; Unbuilt controls, puffery, invalid exclusions
- Conclude ;; Request corrections; accumulate uncorrected items
```

A **description misstatement** is a difference between the description and the criteria, including an omission. The SOC 2® guide gives four kinds:

| Kind | Example |
|---|---|
| **Inappropriate information** | "World-class security," or controls for a category not in scope |
| **Omission of necessary information** | A missing commitment, CUEC, CSOC, incident, change, or subsequent event |
| **Change without reasonable justification** | Switching a subservice organization from the inclusive to the carve-out method partway through the engagement without good reason |
| **Misstatement of fact** | A control described that has not been implemented |

```drawing
# Four kinds of description misstatements
text: Four cards summarizing the four kinds of SOC 2 description misstatements. Inappropriate information includes unverifiable claims like "world-class security" or out-of-scope controls. Omission of necessary information leaves out a commitment, CUEC, CSOC, incident, change, or subsequent event. Unjustified change switches a vendor from inclusive to carve-out without good reason. Misstatement of fact describes a control that was never implemented.
cards
- :megaphone: Inappropriate info ;; Unverifiable puffery ("world-class") // or out-of-scope controls
- :file-minus: Omitted info ;; Missing commitment, CUEC, // CSOC, incident, or change
- :shuffle: Unjustified change ;; Switching inclusive to carve-out // partway without good reason
- :file-x: Misstatement of fact ;; Control written in policy // but never implemented
```

<MultipleChoice id="MCQ-ISC-00710">

Bear Co.'s draft SOC 2® description states that a security analyst reviews all privileged accounts every week and removes any that are no longer needed. The service auditor learns that the review was added to Bear Co.'s security policy at the start of the period but has never been performed. How should the service auditor treat this finding?

- As an operating deviation to report in the results of tests
  > A deviation is an instance in which an implemented control did not operate as designed. A control that was never put in place cannot deviate; the description itself is wrong.
- [o] As a misstatement of fact in the description
  > The description states that a control is performed when it is not. That is a misstatement of fact, which management should correct by removing the control.
- As inappropriate information that cannot be evaluated
  > Puffery such as "world-class security" cannot be evaluated. A weekly review is a specific, testable claim; the problem is that it is false.
- As an omission of necessary information
  > Nothing required was left out. The problem is a statement that is in the description and should not be.

A description is not presented in accordance with the description criteria if it states or implies that controls have been implemented when they are not being performed. Here the description presents a control that exists only in policy, a misstatement of fact. Management should remove it, and the service auditor then evaluates whether the related criteria are met without it, which may reveal a design deficiency. If management refused, the service auditor would modify the opinion on the description. Either way, the finding is not reported as a deviation, because there was never a control to deviate from.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00711">

Honeycomb & Hollow LLP has compared Bear Co.'s draft SOC 2® description with the description criteria. Bear Co. corrected most of the misstatements the comparison found but declines to correct the three that remain. The service auditor judges each of the three immaterial by itself, and none is clearly trivial. What should the service auditor do with the three?

- Disregard them, since none of them is material by itself
  > Misstatements that are immaterial one by one can be material together. They are not set aside until the service auditor has evaluated them in the aggregate.
- Qualify the opinion on the description, since management refused to correct them
  > A refusal to correct leads to a modified opinion only if the uncorrected misstatements are material. The service auditor must first decide whether they are, taken together.
- List them in the results of tests, alongside any control deviations
  > The results describe the service auditor's tests of controls. Description misstatements are evaluated for their effect on the opinion on the description.
- [o] Evaluate them together to decide whether they are material in total
  > Uncorrected misstatements, other than clearly trivial ones, are accumulated and evaluated together. If, alone or together, they would influence users' judgments, the opinion on the description is modified.

The service auditor asks management to correct each description misstatement it finds and accumulates those not corrected, other than clearly trivial ones, to evaluate together. Materiality asks whether there is a substantial likelihood that a misstatement, alone or with others, would influence the judgments of the report's users. If the three together are material, the service auditor modifies the opinion on the description; if not, the opinion on the description can be unmodified despite them.

</MultipleChoice>

### Materiality and the Effect on the Report {/* #materiality-and-the-effect-on-the-report */}

<Picture name="disaster-hot-site" />

Because the description is mostly narrative, materiality is mostly qualitative: is there a substantial likelihood that a misstatement, alone or with others, would influence the judgments of the report's specified parties? Factors include the importance of the disclosure, whether the wording omits or distorts, whether deficiencies found in the controls contradict the description, whether laws are involved, and whether the misstatement was intentional. The SOC 2® guide's examples show the range: omitting the CSOCs for a carved-out vendor that runs the back office is material, while omitting physical controls over a site storing encrypted backup tapes is not, because the encryption protects the data. ([Materiality](./planning-and-performing-soc-engagements.md#materiality) covers the controls.)

Most misstatements end with an amended description. If management refuses to amend a material misstatement, the service auditor modifies the **opinion on the description** and describes the matter in a paragraph before the opinion:

| Situation | Likely Effect |
|---|---|
| Material misstatement confined to a specific part of the description | Qualified opinion on the description ("except for") |
| Material and pervasive: not confined, a substantial part, or fundamental to users' understanding | Adverse opinion on the description |
| A subservice organization omitted altogether | Often pervasive, because it distorts DC3, DC5, and DC7 at once |
| An applicable Trust Services criterion omitted | Disclaimer of opinion, or withdrawal |

The opinion on the description is separate from the opinions on design and operating effectiveness, so one can be qualified while the others are not, but the SOC 2® guide says that if any of the three is adverse, the others should be adverse too. A SOC 1® report works the same way, with "fairly presented" in place of "in accordance with the description criteria"; The SOC 1® attestation standards also require the service auditor to describe in its report any significant changes the description leaves out. The wording is in [Types of Opinions and Report Modifications](./reporting-on-soc-engagements.md#types-of-opinions-and-report-modifications).

```drawing
# How an uncorrected description issue shapes the opinion
text: A four-step decision fork for evaluating a description misstatement or omitted criterion. First, did management amend the draft before issuance? If yes, issue an unmodified opinion with no mention of the draft error. Second, is an applicable Trust Services criterion omitted? If yes, disclaim an opinion or withdraw from the engagement. Third, is the uncorrected misstatement material (alone or aggregated with others)? If no, issue an unmodified opinion. Fourth, is the misstatement pervasive across the description (such as omitting a subservice organization, distorting DC3, DC5, and DC7 at once)? If yes, issue an adverse opinion on the description (and on design and operating effectiveness too). If no, issue a qualified opinion on the description ("except for").
fork branch=760
- Did management amend the draft // before report issuance? | Yes > Unmodified opinion ;; Corrected draft errors leave no trace
- Is an applicable Trust Services // criterion omitted? | Yes > Disclaimer or withdrawal ;; Missing criterion is not merely qualified
- Is the uncorrected misstatement // material (alone or in aggregate)? | No > Unmodified opinion ;; Immaterial issues do not modify
- Is the effect pervasive across // the description (e.g., omitted vendor)? | Yes > Adverse opinion ;; All three opinions become adverse
- (end) Qualified opinion on the description ("except for")
[phone]
fork branch=190
- Amended before issuance? | Yes > Unmodified (no mention in report)
- Applicable criterion omitted? | Yes > Disclaimer or withdrawal
- Material alone or in aggregate? | No > Unmodified opinion
- Pervasive across description? | Yes > Adverse (all opinions adverse)
- (end) Qualified opinion ("except for")
```

<MultipleChoice id="MCQ-ISC-00712">

On June 1, during its SOC 2® Type 2 examination period, Bear Co. replaced its backup software. Its backup controls operated effectively before and after, but management refuses to describe the change, an omission the service auditor judges material but confined to backups. What should the report contain?

- An unmodified opinion, since both backup tools operated effectively
  > The opinion on the description is separate from the opinions on the controls. Controls that worked do not cure a description that omits required information.
- A qualified opinion on operating effectiveness for backups
  > The backup controls operated effectively before and after the change. The misstatement is in the description, so that is the opinion to modify.
- [o] A qualified opinion on the description, explaining the omission
  > A material misstatement confined to one part of the description leads to a qualified opinion on the description, with a paragraph before the opinion that explains it.
- An adverse opinion on the description and on the controls
  > An adverse opinion requires effects that are material and pervasive. This omission is confined to backups, and the controls themselves met the criteria.

DC9 requires a Type 2 description to give the relevant details of significant changes during the period, including the date of each and how the system worked before and after it. The opinion on the description is separate from the opinions on design and operating effectiveness. A material misstatement in the description that management will not correct leads to a modified opinion on the description: qualified when the misstatement is confined to a specific part, and adverse when it is pervasive. Here the omission is material but confined, and the backup controls passed their tests, so only the opinion on the description is qualified.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00713">

Which of the following omissions from Polar Inc.'s draft SOC 2® Type 2 description, which covers security, would the service auditor most likely judge immaterial?

- The CSOCs for a carved-out vendor that runs Polar's customer support
  > When a carved-out vendor performs an important function, users need the CSOCs to know what Polar assumes the vendor does. Omitting them is material.
- A breach in which an attacker read 2,000 customers' records
  > A breach that exposed customer records is a system incident DC4 requires, and users of a security report would weigh it heavily.
- The replacement of its change approval board by a pipeline in July
  > A change in how changes were approved for much of the year is a significant change under DC9, and users would want to know how controls worked before and after it.
- [o] Physical controls over a site storing encrypted backups
  > Because the backups are encrypted, someone who reached them could not read customer data, so omitting these controls is unlikely to influence users' judgments.

Materiality for the description is mostly qualitative: is there a substantial likelihood that the omission, alone or with others, would influence the judgments of the report's users? Factors include the importance of the information, whether the omission distorts the picture of the system, and whether it hides deficiencies or incidents. Omitting the CSOCs for a vendor that runs a key function, a breach, or a significant change to change management would mislead users of a security report. Physical controls at a site that stores only encrypted backups matter little, because the encryption protects the data even if someone gets to the backups.

</MultipleChoice>

#### Intentional Misstatements {/* #intentional-misstatements */}

<Picture name="four-envelopes" />

Whether a misstatement was intentional is one of the qualitative factors listed above, and it can outweigh size. A misstatement management made on purpose, such as deleting an incident from the draft to protect contract renewals, is more likely to be material than the same omission made by oversight, because the description was shaped to influence the users who rely on it.

Intent also reaches beyond the misstatement itself. A deliberate misstatement raises doubt about management's integrity, so the service auditor reconsiders how far it can rely on management's written representations and on other evidence that comes from management, such as the incident log and the answers given in inquiries, and considers whether to extend its procedures. If the doubt is serious enough, the service auditor considers withdrawing from the engagement, where law or regulation permits.

**Example:** Kodiak Corp.'s draft SOC 2® description disclosed a two-hour outage caused by a change deployed without the required testing, a control failure that DC4 requires the description to disclose. The service auditor learns that the compliance director deleted the disclosure from the final draft after the chief executive said it would "look bad during the renewal season." Left out by mistake, a short outage might have been a borderline matter. Deleted on purpose to influence customers, the omission is likely material, and the service auditor now also tests more of what management has told it, starting with the completeness of the incident log.

<MultipleChoice id="MCQ-ISC-00714">

Grizzly Inc.'s chief operating officer removed a three-hour outage, caused by an unapproved firewall change, from the draft SOC 2® description so that a large customer considering renewal would not see it. How does the reason for the removal bear on the service auditor's evaluation of the omission?

- It has no effect, since materiality depends on the outage's size
  > For a description, materiality is mostly qualitative. Size is one consideration, not the only one, and intent is a factor of its own.
- [o] It makes the omission more likely to be material to users
  > Intent is one of the qualitative factors in judging materiality. An omission made on purpose to influence users is more likely to be material than the same omission made by oversight.
- It has no effect, since management's motives are outside the criteria
  > The criteria measure the description, but materiality asks whether a misstatement would influence users' judgments, and whether it was intentional is part of that judgment.
- It requires adverse opinions on the description and the controls
  > An adverse opinion requires a misstatement that is material and pervasive. Intent bears on materiality, but one omitted outage is confined to the incident disclosures.

Materiality for the description is mostly qualitative: would the misstatement, alone or with others, influence the judgments of the report's users? Whether it was intentional is one of the factors. A deliberate removal, made so that a customer would not see the outage, shows that the description was shaped to influence users, so the omission is more likely to be material. If management will not restore the disclosure, the service auditor modifies the opinion on the description, qualified if the effect is confined, and reconsiders its reliance on management's representations.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00715">

During Kodiak Corp.'s SOC 2® Type 2 examination, management deliberately removed a required incident disclosure from the draft description, restoring it only when the service auditor raised the matter. The service auditor had already relied on the incident log and inquiries of management. What else should it do?

- Nothing more, since management has restored the disclosure
  > Restoring the disclosure corrects the description, but not the doubt the removal raises about management's integrity, which affects other evidence.
- Qualify the opinion on the description for the removal
  > The description has been corrected, so no misstatement remains to qualify the opinion for. The concern is the reliability of other evidence from management.
- Reduce testing elsewhere, since management cooperated in the end
  > Restoring the disclosure only after it was found is not a sign of reliability. The removal calls for more skepticism, not less testing.
- [o] Reconsider its reliance on management's representations
  > A deliberate misstatement raises doubt about management's integrity, so the service auditor reconsiders how far it can rely on management's representations and other evidence from management, and extends its procedures where needed.

A deliberate misstatement matters beyond the misstatement itself. Even after the disclosure is restored, the removal raises doubt about management's integrity, so the service auditor reconsiders how far it can rely on management's written representations and on other evidence from management, such as the incident log and answers to inquiries, and extends its procedures where needed. If the doubt were serious enough, it would consider withdrawing from the engagement where law or regulation permits. Because the description was corrected, there is no misstatement left to qualify the opinion for.

</MultipleChoice>

#### Scope Limitations on the Description {/* #scope-limitations-on-the-description */}

<Picture name="signs-report" />

Sometimes the problem is not a misstatement the service auditor has found but evidence it cannot get. If management will not let the service auditor see the help desk records, or a year's records were lost when a system was replaced, the service auditor cannot tell whether the description's disclosures are complete. That is a **scope limitation**. A misstatement is a known difference between the description and the criteria; a scope limitation leaves an unknown, and the opinion is worded to match.

When the service auditor cannot obtain sufficient appropriate evidence about part of the description and other procedures do not fill the gap, it considers how far the possible effects reach. If they could be material but are confined to a specific part of the description, it expresses a qualified opinion: except for the possible effects of the matter, the description is presented in accordance with the criteria. If they could be both material and pervasive, it disclaims an opinion. When management imposes the limitation, the service auditor also considers whether to withdraw from the engagement, if law or regulation permits, because a refusal says something about management's cooperation as well.

**Example:** Bear Co. replaced its help desk system in May, and the tickets for January through April could not be recovered. The service auditor turns to other records, such as the schedule of service credits and complaints clients sent by email. If they were not enough, and the possible effect were material but confined to the incident disclosures, the opinion on the description would be qualified for the possible effects.

<MultipleChoice id="MCQ-ISC-00716">

In Panda Industries' SOC 2® Type 2 examination, management withholds help desk tickets, the only evidence of whether the incident disclosures are complete. The service auditor does not withdraw and judges the possible effects material but confined to those disclosures. Which of the following opinions on the description is most appropriate?

- A qualified opinion stating that incidents were omitted
  > No omitted incident has been found. Stating that incidents were omitted would describe a known misstatement, when the problem is evidence the service auditor could not obtain.
- An adverse opinion, since management refused the request
  > An adverse opinion answers a known misstatement that is material and pervasive. A scope limitation leads to a qualified opinion or a disclaimer, not an adverse opinion.
- [o] A qualified opinion for the possible effects of the limitation
  > When the possible effects of a scope limitation could be material but are confined to one part of the description, the opinion is qualified for those possible effects.
- A disclaimer of opinion, since management imposed the limitation
  > A disclaimer is for possible effects that could be both material and pervasive. A limitation imposed by management calls for considering withdrawal, but here the effects are confined and the service auditor stays.

The service auditor has not found a misstatement; it lacks evidence about whether the incident disclosures are complete. That is a scope limitation. When the possible effects could be material but are confined to a specific part of the description, the service auditor expresses a qualified opinion on the description, except for the possible effects of the matter; when they could be material and pervasive, it disclaims an opinion. Because management imposed the limitation, the service auditor also considered withdrawing, and decided to stay.

</MultipleChoice>

#### When Management Corrects the Description {/* #when-management-corrects-the-description */}

<Picture name="torn-report" />

Most description misstatements end with an amended description, and once management corrects one, it leaves no trace in the service auditor's report. The opinion addresses the description as finally presented, so a misstatement fixed before the report is issued is not mentioned in the opinion, in a paragraph before it, or anywhere else in the service auditor's report. Users read the corrected description and have no need to know what the draft said.

Deviations in a Type 2 report work differently. The service auditor's description of tests of controls and results reports the deviations it found, even when management later fixed the control and even when the service auditor concluded that the criteria were met despite them. The results describe what happened during the period, and a control fixed in November did not operate as designed in March. Management may explain its corrective action in its own words, as other information that the opinion does not cover, but the deviation stays in the results.

**Example:** Honeycomb & Hollow LLP's comparison of a client's draft found an advertising claim and an omitted CUEC, and management corrected both. Testing found two quarterly access reviews performed late, after which management added a reminder in its ticketing system. The report says nothing about the advertising claim or the CUEC, and it lists the two late reviews in the results of tests.

```drawing
# Corrected draft errors vanish; fixed control deviations stay
text: Two columns contrasting how the service auditor's report handles issues management corrects. Left column: a description misstatement corrected before issuance (removing an advertising claim and adding a missing CUEC) leaves no trace anywhere in the report because the opinion addresses the final description. Right column: a control deviation fixed later in the period (two late quarterly access reviews followed by a November ticketing reminder) remains in Section IV test results even when the criterion was met; management may explain its fix in Section V other information.
buckets
- Amended description misstatement ;; Corrected before report issuance
  - Advertising claim removed and missing CUEC added
  - Opinion addresses the final, amended description
  - __Leaves no trace__ in the service auditor's report
- Remediated control deviation ;; Control fixed later in the period
  - Two late quarterly access reviews; reminder added in November
  - Section IV reports what actually happened during the period
  - __=yellow Both late reviews stay__ in Section IV test results ;; Management may describe its fix in Section V
```

<MultipleChoice id="MCQ-ISC-00717">

Before its SOC 2® Type 2 report was issued, Polar Inc. corrected a draft description that called its security "bank-grade" and omitted a CUEC. Two of its four quarterly access reviews were late, but Polar added a reminder in November, and the related criteria were met. Which of these matters does the service auditor's report present?

- [o] The late reviews in the test results, but not the misstatements
  > Deviations stay in the results of tests even when the control is later fixed and the criteria were met. Corrected description misstatements leave no trace, because the opinion addresses the description as finally presented.
- The late reviews and the corrected misstatements, each with Polar's fix
  > A corrected misstatement is not reported, because the opinion covers the corrected description. Polar may describe its fix to the reviews as other information, outside the service auditor's tests.
- Neither the late reviews nor the misstatements, since both were fixed
  > Fixing a control does not erase the deviations: the results of tests report what happened during the period. Only the corrected description misstatements go unmentioned.
- The corrected misstatements in a paragraph before an unmodified opinion
  > A paragraph before the opinion explains a material misstatement that remains in the description. Once corrected, a misstatement is not mentioned.

The opinion on the description addresses the description as finally presented, so misstatements that management corrected before the report was issued, such as the "bank-grade" claim and the omitted CUEC, are not mentioned anywhere in the service auditor's report. Deviations are different: the description of tests and results reports the two late access reviews, because they happened during the period, even though Polar fixed the control in November and the criteria were met. Polar may explain its fix as other information that the opinion does not cover.

</MultipleChoice>

---

## Case: Polar Inc.'s Draft SOC 2® Description {/* #case-polar-incs-draft-soc-2-description */}

**Polar Inc.** sells Polar Ledger, a cloud accounting platform used by 1,850 small and midsize businesses, **Illini Entertainment** among them. **Honeycomb & Hollow LLP** is performing Polar's SOC 2® Type 2 examination of Polar Ledger for January 1 to December 31, 2026, covering security and availability. Polar's systems run in two data centers operated by **Kingfisher Industries**, presented by the carve-out method. In January 2027 the engagement team compares management's draft description with the criteria. Try the comparison before reading the solution.

### Excerpts From the Draft {/* #excerpts-from-the-draft */}

> 1. **Services (Section III.A).** Polar Inc. provides Polar Ledger, a cloud accounting platform that small and midsize businesses use to keep their general ledger, bill their customers, and pay their vendors.
> 2. **Commitments and requirements (III.B).** Polar commits to (a) make Polar Ledger available at least 99.95% of each calendar month, excluding maintenance announced 72 hours in advance; (b) encrypt customer data in transit and at rest and restrict access to it to authorized users; and (c) notify customers within 72 hours of a security breach affecting their data. To meet these commitments, Polar requires redundant data centers with automatic failover and round-the-clock monitoring of security and system health alerts.
> 3. **Infrastructure (III.C).** Polar Ledger runs in two Kingfisher Industries data centers, with automatic failover between them, and is protected by industry-leading, bank-grade security.
> 4. **People (III.D).** Polar's security operations team monitors security and system health alerts 24 hours a day, 7 days a week.
> 5. **Boundaries (III.E).** The system consists of the Polar Ledger application, its production databases, and the supporting infrastructure. Polar's billing system, marketing website, and customer support tools are outside the boundaries.
> 6. **Controls (III.F, excerpt).** Every change to production is approved by a second engineer in the code repository and deployed through an automated pipeline that runs the required tests. The network team reviews firewall rules each quarter and removes rules no longer needed.
> 7. **Subservice organizations (III.G).** Kingfisher Industries provides data center facilities, servers, and storage (carve-out method). Polar assumes that Kingfisher restricts physical access to its data centers to authorized personnel (CC6.4) and protects them against fire, flooding, and power loss (A1.2). Polar reviews Kingfisher's SOC 2® Type 2 report each year.
> 8. **CUECs (III.H).** User entities are responsible for removing access for their own employees who leave.
> 9. **System incidents (III.I).** No significant system incidents occurred during the period.
> 10. **Criteria not relevant (III.J).** Criterion CC6.4 is not relevant because Polar operates no data centers of its own.
> 11. **Changes (III.K).** There were no significant changes to the system during the period.

### What the Engagement Team Found {/* #what-the-engagement-team-found */}

1. **Monitoring.** Since 2024 **Sun Bear Security**, a managed security provider, has monitored Polar's alerts outside business hours. Polar's team covers weekdays from 8 a.m. to 6 p.m., 50 of the 168 hours in a week; Sun Bear covers the other 118 (70.2%), triaging alerts and escalating incidents to Polar's on-call engineer within 30 minutes. Polar reviews Sun Bear's SOC 2® report each year and a monthly escalation report.
2. **Incidents.** The help desk portal logged 214 security and availability events in 2026; Polar classified 9 as incidents, and the team's reevaluation found eight of them minor. The ninth began at 2:10 a.m. on Tuesday, March 10, 2026, when a failed database update took Polar Ledger down. Sun Bear escalated at 2:25 a.m. Failover to the second data center did not work, because its configuration had not been updated after a February database upgrade, and service returned at 11:10 a.m., 9 hours later. No maintenance was scheduled in March. Polar paid service credits and, since April, tests failover after every database change. Management says the outage "was not a security incident."
3. **Changes.** The automated pipeline went live on July 1, 2026. Before that, a Change Advisory Board (CAB) approved changes weekly; it last met on June 26. Of 456 production changes in 2026, 146 (32.0%) went through the CAB and 310 (68.0%) through the pipeline.
4. **Firewall rules.** No firewall rule review was performed in any quarter of 2026. The review was written into policy in 2025 but never started.
5. **Support.** A walkthrough of a support request showed that Polar's 24 support agents use a support console to view a customer's ledger once the customer grants permission, 3,100 times in 2026. Customers report outages and suspected security problems through the help desk portal, licensed software where the 214 events were logged.
6. **Sign-in and integrations.** 420 of the 1,850 customers (22.7%) have users sign in through the customer's own identity provider; for them Polar Ledger skips its own password and multi-factor authentication settings. 610 customers (33.0%) have created API keys that let other systems, such as bank feeds, read and post to their ledgers.
7. **Physical access.** Kingfisher's SOC 2® report covers physical access to both data centers.
8. **Services and commitments.** Excerpts 1 and 2 agree with the subscription agreement, the published service level agreement, and the website.

### The Comparison Worksheet {/* #the-comparison-worksheet */}

| Criterion | The Draft Says | The Team Found | Conclusion |
|---|---|---|---|
| **DC1** | Cloud accounting platform (1) | Agrees (note 8) | Met |
| **DC2** | 99.95% monthly availability and other commitments (2) | Agrees (note 8) | Met |
| **DC3** | Support tools outside; Polar staff monitor 24/7 (4, 5) | Support console and portal deliver the service; Sun Bear covers 70.2% of hours (1, 5) | Not met |
| **DC4** | No incidents (9) | March 10 outage (2) | Not met |
| **DC5** | Pipeline for all changes; quarterly firewall review (6) | Pipeline only from July 1; review never performed (3, 4) | Not met |
| **DC6** | One CUEC (8) | Sign-in and API keys depend on customers (6) | Not met |
| **DC7** | Kingfisher (7) | Kingfisher adequate; Sun Bear omitted (1) | Not met |
| **DC8** | CC6.4 not relevant (10) | CC6.4 met through Kingfisher (7) | Not met |
| **DC9** | No changes (11) | CAB replaced on July 1 (3) | Not met |
| **Overall** | "Industry-leading, bank-grade" (3) | Cannot be evaluated | Misstatement |

```drawing
# Polar Inc.'s draft description beside what the team found
text: Polar Ledger's draft description excerpts marked against DC1 through DC9 alongside the team's findings. Services (DC1) and the 99.95% commitment (DC2) agree. Bank-grade security must come out. Support tools belong inside (DC3). Weekly monitoring is 50 hours by Polar and 118 hours (70.2%) by omitted vendor Sun Bear Security (DC7). Production changes were 146 through the CAB and 310 (68.0%) through the July 1 pipeline (DC5 and DC9). The firewall review was never performed (DC5), two CUECs are missing (DC6), CC6.4 remains relevant through Kingfisher (DC8), and the 9-hour (540-minute) March 10 outage exceeded the 22 minutes allowed at 99.95% (DC4).
[left 52]
doc Polar Ledger draft ;; Marked up
- Cloud accounting; 99.95% uptime | OK
- ~~Bank-grade security~~ | Out
- Support tools outside boundaries | DC3
- Polar monitors alerts 24/7 | DC7
- Pipeline all year; no changes | DC5, DC9
- Quarterly firewall review | DC5
- Only 1 CUEC listed | DC6
- No significant incidents | DC4
- CC6.4 not relevant | DC8
[right]
stack max=168 Weekly monitoring: 168 hours
- gray 50 50 hrs ;; Polar
- green 118 118 hrs ;; Sun Bear (70.2%, DC7)
stack max=456 Production changes: 456 total
- gray 146 146 ;; CAB
- green 310 310 ;; Pipeline (Jul-Dec, DC9)
note March 10 outage (DC4) ;; 540 min down vs. 22 min allowed at 99.95% (98.79% uptime)
```

### Solution {/* #solution */}

**DC1 and DC2: met.** The services and commitments agree with what customers actually receive. The March outage shows the availability commitment was missed, but DC2 asks only that it be disclosed.

**DC3: components left outside the boundaries.** The support console is software that reaches customer data, the 24 agents are people with that access, and the help desk portal is how customers report outages and security problems. All are needed to provide the service and to meet the commitment to restrict access to authorized users, so they belong inside, with the controls over support access described; that the portal is another company's software does not move it outside. The billing system and website can stay out.

**DC4: an incident is missing.** The outage qualifies on both grounds: a control failed (the failover configuration was not updated when the database changed), and a principal commitment was significantly missed. A 99.95% commitment allows about 22 minutes of downtime in a 31-day month; 9 hours is more than 24 times that, and March availability was 98.79%. That it was not a security incident is irrelevant, because DC4 covers availability failures. A suitable disclosure: "On March 10, 2026, a failed database update made Polar Ledger unavailable for nine hours because automatic failover did not occur. Availability for March was 98.79%, below the 99.95% commitment, and affected customers received service credits. Since April, Polar tests failover after every database change."

**DC5: three statements about controls are wrong.** The pipeline governed changes only from July 1, so the CAB approval that operated before then must be described too, and the team will test both. The firewall review does not exist, so it comes out, and the team then judges whether criterion CC6.6 (protection against threats from outside the system's boundaries) is met without it. And the monitoring controls under CC7.2 must say who performs them.

**DC6: CUECs are missing.** Polar's access controls assume that customers using their own identity provider enforce strong authentication there, including multi-factor authentication, and that customers keep API keys to authorized integrations and revoke unneeded ones. Both are necessary, and they affect 22.7% and 33.0% of customers. Two CUECs must be added.

**DC7: an undisclosed subservice organization.** Sun Bear's triage and escalation are necessary, with Polar's controls, to meet the monitoring and incident criteria (CC7.2 and CC7.3) and the availability commitment; on March 10 it was Sun Bear that raised the alarm. Under the carve-out method the description gives Sun Bear's services, the criteria its controls are intended to meet, the CSOCs (such as escalating incidents within 30 minutes), and Polar's monitoring of Sun Bear. The Kingfisher disclosures already meet DC7.

**DC8: CC6.4 is relevant.** Outsourcing does not make a criterion irrelevant, and excerpt 7 itself relies on Kingfisher for physical access. Excerpt 10 comes out, replaced by a note that CC6.4 is met through Kingfisher's CSOC.

**DC9: a significant change is missing.** Replacing the CAB with a pipeline changed how 68.0% of the year's changes were approved. The description must give the date and how approval worked before and after it. [Change Management](../information-systems/change-management.md#continuous-integration-and-continuous-deployment-cicd) explains how controls move into a pipeline.

**Overall: puffery.** "Industry-leading, bank-grade security" cannot be measured against any criterion and should be removed.

<MultipleChoice id="MCQ-ISC-00718">

Users at 420 of Polar Inc.'s 1,850 customers sign in to Polar Ledger through their company's own identity provider, bypassing its password and multi-factor authentication (MFA) settings. Polar's draft SOC 2® description lists one complementary user entity control (CUEC): customers remove departed employees' access. Which CUEC does this arrangement require Polar to add?

- Customers remove access for their own employees who leave
  > This CUEC is already listed. It covers departed users, not how the remaining users prove who they are.
- [o] Customers enforce MFA at their own identity provider
  > For these customers, the customer's identity provider authenticates users in place of Polar Ledger, so Polar's access controls assume the customer enforces strong authentication, including multi-factor authentication, there.
- Customers limit API keys to integrations they authorize
  > A CUEC over API keys would address other systems that read and post to ledgers, not users signing in.
- Polar requires MFA for every customer's users at sign-in
  > A control Polar performs would be described under DC5, not as a CUEC. And for these customers, Polar skips its own settings, so the statement would not describe the system.

DC6 asks for the controls that management, in designing the system, assumed user entities would perform and that are necessary with the service organization's controls to meet the commitments. When a customer's own identity provider authenticates its users, Polar's commitment to restrict access to authorized users depends on that customer enforcing strong authentication, including multi-factor authentication. Because 22.7% of customers sign in this way, the CUEC is necessary and must be added.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00719">

Polar Inc.'s SOC 2® description presents its principal service commitments, including 99.95% monthly availability, exactly as they appear in its subscription agreement and published service level agreement. During the period, a nine-hour outage brought March availability down to 98.79%. How does the missed commitment affect the evaluation of the description against DC2?

- [o] It does not; DC2 asks only that the commitments be presented
  > DC2 asks for the principal commitments and requirements the service organization made. Whether they were achieved is a matter for DC4, which requires the outage to be disclosed, and for the evaluation of the controls.
- DC2 is not met, since the commitment was not achieved in March
  > DC2 is about presenting the commitments, not achieving them. Missing one does not make its presentation wrong.
- DC2 is not met, since the stated 99.95% could mislead users
  > The figure is what Polar promised, and users need it to judge the service. What keeps them from being misled about March is the disclosure of the outage under DC4.
- DC2 is not met unless March's availability is disclosed under it
  > The outage is disclosed as a system incident under DC4, with its nature, timing, extent, and disposition. DC2 needs no addition.

DC2 asks only that the principal service commitments and system requirements be presented, and Polar's agree with its contracts and published service level agreement, so DC2 is met. The missed commitment matters elsewhere: the outage is a system incident that DC4 requires the description to disclose, and the control failure behind it bears on whether the related criteria were met. Keeping these questions apart avoids treating a control failure as a description problem, or the reverse.

</MultipleChoice>

### Conclusions and Report Effect {/* #conclusions-and-report-effect */}

<Picture name="firewall-shield-wall" />

Polar's management accepts every change but one. It adds Sun Bear with its CSOCs, corrects the monitoring description, adds the two CUECs, discloses the March incident, describes the CAB and the July 1 change, deletes the firewall review and the advertising claim, and replaces excerpt 10. It refuses to bring the support console and help desk portal inside the boundaries, saying support "is not part of the product."

The remaining misstatement is **material**: 24 people can view customer ledgers through a path the report would not cover, which bears directly on the access commitment users of a security report rely on. It is **not pervasive**: it is confined to the support function, and the rest of the description now meets the criteria. The result is a **qualified opinion on the description**, with a paragraph before the opinion such as:

> The accompanying description states that Polar Inc.'s customer support tools are outside the boundaries of the system. Based on inquiries of personnel, observation, and inspection of records, we determined that Polar Inc.'s support agents use a support console to view customer data in Polar Ledger and that customers report outages and suspected security incidents through a help desk portal. Description criterion DC3 requires disclosure of the components of the system used to provide the services.

The opinions on design and operating effectiveness rest on separate evaluations that the comparison set up: whether the failed failover means criteria A1.2 (recovery infrastructure) and CC8.1 (changes) were not met, whether CC6.6 is met without a firewall review, and whether the access criteria are met with support access left out. Had management refused more, the outcome would have been worse:

| If Management Had Refused To... | Likely Effect |
|---|---|
| Disclose Sun Bear | Likely pervasive (DC3, DC5, and DC7 all misstated), so an adverse opinion on the description, and then on design and operating effectiveness too |
| Treat CC6.4 as relevant | An applicable criterion omitted: disclaim an opinion or withdraw |
| Delete the firewall review | A paragraph stating the control was not implemented, a modified opinion on the description, and a likely design deficiency |
| Delete the advertising claim | A paragraph stating the claim cannot be objectively evaluated, and a modified opinion on the description |

<MultipleChoice id="MCQ-ISC-00720">

During Polar Inc.'s SOC 2® Type 2 examination period, automatic failover failed because its configuration was not updated after a database upgrade. Polar Ledger was down for nine hours, breaking Polar's availability commitment. Polar adds the disclosure that DC4 requires. What remains for the service auditor regarding the outage?

- [o] Evaluating whether the related criteria were met despite the failure
  > Disclosure makes the description right but does not cure the control failure. The service auditor still evaluates whether criteria such as A1.2 (recovery infrastructure) and CC8.1 (changes) were met, which may lead to modified opinions on design or operating effectiveness.
- Nothing, since the disclosure corrects both the description and the controls
  > Disclosure corrects the description only. The failure behind the outage still bears on the opinions on the controls.
- Qualifying the opinion on the description because of the outage
  > Once the incident is properly disclosed, the description meets DC4, so the outage no longer gives a reason to modify the opinion on the description.
- Requiring Polar to lower the availability commitment it describes
  > DC2 asks for the commitments Polar actually made. Rewriting them to fit what happened would misstate them; the incident disclosure shows that the commitment was missed.

Disclosure and evaluation are separate. DC4 requires the description to disclose the incident, and once it does, the description is right on that point. But the failure behind the outage, a failover configuration not updated when the database changed, still bears on whether the controls were suitably designed and operated effectively. The service auditor evaluates whether criteria such as A1.2 and CC8.1 were met; if they were not, the opinions on design or operating effectiveness are modified even though the opinion on the description is not.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00721">

Polar Inc.'s SOC 2® description carves out Kingfisher Industries, which operates its data centers, and lists a CSOC for physical access. But management insists that criterion CC6.4 (restricting physical access) is not relevant to Polar, which operates no data centers. What is the likely effect on the service auditor's report?

- No effect, since Kingfisher's own report covers physical access
  > Kingfisher's report gives users separate assurance about Kingfisher's controls, but CC6.4 still applies to Polar's system, met through the CSOC. Declaring it not relevant omits an applicable criterion.
- A qualified opinion on the description only
  > A qualified opinion on the description answers a material misstatement confined to one part of it. The omission of an applicable criterion leads to a more severe result.
- An adverse opinion on the description only
  > An adverse opinion on the description answers a material and pervasive misstatement. The omission of an applicable criterion leads instead to a disclaimer or withdrawal.
- [o] A disclaimer of opinion, or withdrawal from the engagement
  > When an applicable Trust Services criterion is omitted, the service auditor disclaims an opinion or withdraws from the engagement.

Outsourcing an activity does not make its criterion irrelevant: Polar's description itself relies on Kingfisher for physical access, so CC6.4 is met through Kingfisher's CSOC and should be described that way. Most uncorrected description misstatements lead to a qualified or adverse opinion on the description, depending on pervasiveness. Omitting an applicable criterion is treated more severely: the service auditor disclaims an opinion or withdraws.

</MultipleChoice>

---

## A Shorter SOC 1® Comparison: Bear Co. {/* #a-shorter-soc-1-comparison-bear-co */}

**Bear Co.** is having a SOC 1® Type 2 examination for October 1, 2025 to September 30, 2026. Besides processing payroll for 640 clients, it calculates, deposits, and files payroll taxes for 544 of them (85.0%). Its draft description states six control objectives (client input, master file changes, payroll calculation, direct deposits and output reports, logical access, and program changes), carves out Kingfisher Industries with CSOCs, and lists one CUEC: user entities reconcile payroll registers to their general ledger each pay period. The service auditor finds that Bear Co. reviews Kingfisher's SOC report each year and that the change log shows no significant changes.

| SOC 1® Description Element | The Draft Says | Finding | Conclusion |
|---|---|---|---|
| Item 1: Services | Payroll processing | Tax service for 85.0% of clients not described | Not met |
| Item 7 and .25a: Control objectives | Six, none for taxes | Taxes affect clients' payroll tax liabilities and expense | Not reasonable in the circumstances |
| Item 6 and .25d: Subservice organization | Kingfisher, carve-out, CSOCs | Bear Co.'s monitoring of Kingfisher not described | Not met |
| Item 7 and .25c: CUECs | Reconcile payroll registers | Agrees with the design | Met |
| Changes (Type 2) | None | Agrees with the change log | Met |

<Picture name="audit" />

The tax service is the serious finding: it produces amounts in most clients' financial statements, so leaving it out omits information user auditors need and leaves the control objectives incomplete. Bear Co. adds the service and an objective such as "Controls provide reasonable assurance that payroll taxes are calculated, deposited, and filed accurately and on time," with the related controls for the service auditor to evaluate and test, and it describes its monitoring of Kingfisher. Had it refused, the service auditor would have modified the opinion on fair presentation. Notice what the SOC 1® comparison did not need (incidents, commitments, criteria declared not relevant) and what it needed instead: a judgment on whether management's own control objectives fit the services.

The same judgment works in the other direction. A SOC 1® examination addresses controls likely to be relevant to user entities' internal control over financial reporting, so the description must cover the services that feed clients' financial statements and the records behind them, but it need not cover a service that produces nothing for them. The tax service had to come in because it creates liabilities and expense that clients record; an advisory service with no effect on clients' accounting could stay out without making the description unfair or the control objectives incomplete.

```drawing
# SOC 1 vs. SOC 2 description comparisons: what changes
text: Two columns comparing SOC 1 and SOC 2 description evaluations. SOC 1 (Bear Co.) focuses on services feeding user entities' internal control over financial reporting, requires management's control objectives to be reasonable (including IT general controls), and omits non-financial services without declaring them not relevant. SOC 2 (Polar Inc.) evaluates against DC1 through DC9, requires principal service commitments and system requirements (DC2), system incidents (DC4), significant changes (DC9), and accounting for all applicable Trust Services Criteria (DC8).
buckets
- SOC 1 (Bear Co.) ;; Controls relevant to clients' ICFR
  - Cover every service feeding financial statements ;; Payroll plus the 85.0% tax service
  - Judge management's control objectives ;; Must be reasonable, including IT general controls
  - Omit non-financial services cleanly ;; No "not relevant" criterion needed
- SOC 2 (Polar Inc.) ;; Nine description criteria (DC1-DC9)
  - Disclose commitments and requirements ;; DC2: stated promises, such as 99.95% uptime
  - Disclose incidents and changes ;; DC4 (outages and breaches) and DC9 (pipeline switch)
  - Keep outsourced criteria relevant ;; DC8: point to Kingfisher's CSOCs for CC6.4
```

<MultipleChoice id="MCQ-ISC-00722">

Kodiak Corp.'s SOC 1® Type 2 description covers its processing of medical claims for employers' health plans and the reports employers use to record plan costs. It omits a wellness newsletter that 30% of its clients buy for their employees. How should the service auditor view the omission?

- As an omitted service, so the description is not fairly presented
  > A SOC 1® description need not cover every service. It must cover the services likely to be relevant to user entities' internal control over financial reporting.
- As a sign that the control objectives are not reasonable in the circumstances
  > Control objectives must cover the services that affect user entities' financial statements. A newsletter does not, so no objective is missing.
- [o] As acceptable, since it does not affect clients' financial reporting
  > The newsletter produces nothing that reaches clients' financial statements or the records behind them, so leaving it out of a SOC 1® description is appropriate.
- As acceptable only if the description lists it as a criterion not relevant
  > Identifying criteria that are not relevant is a SOC 2® requirement (DC8). A SOC 1® description simply covers the services relevant to user entities' financial reporting.

A SOC 1® examination addresses controls at a service organization that are likely to be relevant to user entities' internal control over financial reporting, so the description covers those services. Kodiak's claims processing and claims reports feed the plan costs employers record, so they must be described, with control objectives that cover them. A wellness newsletter, however many clients buy it, produces nothing for their financial statements, so leaving it out is neither a misstatement nor a gap in the control objectives. Declaring criteria not relevant is a SOC 2® device with no SOC 1® counterpart.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00723">

Panda Industries' draft SOC 1® Type 2 description and control objectives cover payroll processing but not the payroll taxes that it also calculates, deposits, and files for 720 of its 900 clients. Management says that taxes are "a separate service line." What should the service auditor conclude?

- [o] The objectives are incomplete; a tax objective must be added
  > The tax service produces payroll tax liabilities and expense in most clients' financial statements, so leaving it out makes the description incomplete and the control objectives not reasonable in the circumstances.
- The omission is acceptable, since taxes are a separate service line
  > How management organizes its service lines does not decide the scope. A SOC 1® description covers the services likely to be relevant to user entities' internal control over financial reporting, and payroll taxes are.
- The tax service belongs in a separate SOC 2® examination
  > Payroll taxes affect user entities' financial statements, the subject of a SOC 1® report. A SOC 2® report addresses the Trust Services categories, not controls over financial reporting.
- The omission is acceptable if the clients' auditors are told of it
  > Telling user auditors privately does not fix the report. The description itself must cover the service, or the opinion on fair presentation is modified.

A SOC 1® description must cover the services likely to be relevant to user entities' internal control over financial reporting, and management's control objectives must be reasonable in the circumstances. Calculating, depositing, and filing payroll taxes for 80% of clients creates liabilities and expense those clients record, so the description must describe the service and add an objective, such as "Controls provide reasonable assurance that payroll taxes are calculated, deposited, and filed accurately and on time," with related controls for the service auditor to evaluate and test. If Panda refused, the opinion on fair presentation would be modified.

</MultipleChoice>

### Control Objectives for IT General Controls {/* #control-objectives-for-it-general-controls */}

<Picture name="zero-trust-keycard" />

Four of Bear Co.'s six control objectives follow the payroll itself: client input, master file changes, payroll calculation, and direct deposits and output reports. The other two, logical access and program changes, follow the IT environment the payroll runs in, and they are there for a reason. Much of Bear Co.'s processing is automated: the application checks each upload, calculates pay, and builds the direct deposit file. An automated control keeps working the same way only if no one can change the program without authorization and no one can reach the programs and data without permission. If either fails, the automated controls under the business process objectives cannot be relied on.

So when a SOC 1® description relies on automated processing or automated controls, a set of control objectives that is reasonable in the circumstances usually includes objectives for the IT general controls that support them: logical access to programs and data, changes to application programs and the infrastructure they run on, and often computer operations, such as job scheduling, monitoring of processing, and backups. A draft that states only business process objectives for a heavily automated service is incomplete in the same way as Bear Co.'s draft without a tax objective: user auditors would have nothing in the report on whether the programs stayed as they were when tested.

**Example:** Bear Co.'s program change objective reads: "Controls provide reasonable assurance that changes to application programs are authorized, tested, approved, and implemented." When Bear Co. updates its calculation engine for new tax rates, the update goes through those controls before it reaches any client's payroll, and the service auditor tests them over the period.

<MultipleChoice id="MCQ-ISC-00724">

Automated rules, which the IT team updates about 40 times a year, adjudicate most medical claims that Kodiak Corp. processes for employers. Its draft SOC 1® Type 2 description has control objectives for claims adjudication, claims payment, and the monthly reports employers use to record plan costs. Which of the following additional objectives is most needed?

- The claims website is available 99.9% of the time each month
  > Availability is a Trust Services category for a SOC 2® report. A SOC 1® objective addresses controls relevant to user entities' financial reporting.
- [o] Changes to adjudication rules are authorized, tested, and approved
  > The automated rules decide how much each plan pays. Without an objective over changes to them, nothing in the report shows that the rules stayed reliable through 40 updates.
- Personal information is collected only with the individual's consent
  > Consent is a privacy matter for a SOC 2® report that includes privacy. It does not bear on the amounts employers record.
- Employers reconcile the monthly claims reports to their own records
  > This is a control the user entities perform, a CUEC, not an objective for Kodiak's own controls.

When a SOC 1® description relies on automated processing, a reasonable set of control objectives usually includes objectives for the IT general controls that support it, such as program changes and logical access. Kodiak's adjudication rules determine the plan costs employers record, and they change about 40 times a year, so user auditors need assurance that each change was authorized, tested, and approved. Availability and consent belong to SOC 2® categories, and a reconciliation by employers is a CUEC rather than a Kodiak objective.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| Comparison | One row per criterion: set expectations, map the draft, corroborate, look for omissions and overstatements, and conclude |
| Misstatements | Inappropriate information, omission of necessary information, a change without reasonable justification, or a misstatement of fact |
| Not in accordance | States or implies components or controls that do not exist, omits or distorts relevant information, or makes claims that cannot be evaluated |
| Materiality | Mostly qualitative: would the misstatement influence specified parties' judgments? |
| Report effect | Amend; otherwise a qualified (material) or adverse (material and pervasive) opinion on the description; an omitted applicable criterion leads to a disclaimer or withdrawal |

---

## Common Traps {/* #common-traps */}

- **DC4 is not only about breaches.** An outage that causes a significant failure to meet an availability commitment is a system incident.
- **Carved out does not mean not relevant.** A criterion met through a subservice organization's controls is still relevant; the description points to the CSOCs.
- **Disclosure does not cure.** A disclosed incident can still come with a modified opinion on the controls, and an unmodified opinion on the description says nothing about whether controls work.
- **"Outside the boundaries" needs a reason.** A component that reaches customer data or receives incident reports is almost never outside.
- **A control that exists only in policy is not a deviation.** The description misstates it, so it comes out, and the service auditor then judges whether the criteria are met without it.

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00075 */} Polar Inc.'s draft says that "all customer data is backed up hourly to a third data center." Backups actually run every 24 hours, and management will not change the wording because "hourly sounds better to customers." What kind of misstatement is this, and how might it affect the report?

:::tip[Answers]

1. A **misstatement of fact**: the description states that a control operates in a way it does not. Because backup frequency determines how much data customers could lose, it is likely **material**. If management will not correct it, the service auditor modifies the **opinion on the description**, usually a qualified opinion because the problem is confined to backups, and separately evaluates whether daily backups meet the availability commitments.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00725">

Before reading Kodiak Corp.'s draft SOC 2® description closely, the service auditor reviews Kodiak's vendor list, incident log, and change log and notes the vendors, incidents, and changes it expects the description to present. The draft runs to 60 pages. Why does the comparison begin this way?

- To choose the controls to test for operating effectiveness
  > Selecting controls to test belongs to planning the tests of controls. These expectations are about what the description should disclose.
- To draft the sections that management's description leaves out
  > The service auditor does not draft the description, which would make it the author of what it reports on. It asks management to correct omissions.
- [o] To have its own basis for spotting omissions in the draft
  > An omission cannot be seen by reading the draft alone, because nothing in it points to what is missing. Expectations formed from the service auditor's own understanding are what the draft is compared with.
- To set a numerical materiality threshold for the description
  > Materiality for the description is mostly qualitative and is judged on the misstatements found, not set as a number at the start.

The comparison begins by setting expectations from the service auditor's own understanding of the system: the vendors that belong under DC7, the incidents under DC4, and the changes under DC9. Only then is the draft mapped to the criteria, corroborated, and searched for omissions and overstatements. Omissions are the hardest misstatements to find, because a draft gives no sign of what it leaves out; comparing it with independently formed expectations is how they come to light. The length of the draft does not affect the answer.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00726">

Kodiak Corp.'s SOC 2® Type 2 description states that every server is scanned for vulnerabilities each month. The scan has never been performed, but management refuses to remove the statement. The service auditor concludes that CC7.1 (detecting vulnerabilities) is not met without the scans. Which opinions are most likely modified?

- [o] The opinion on the description and the opinions on the controls
  > Two problems arise. The description states a control that is not performed, a misstatement management refuses to correct, so the opinion on the description is modified. And CC7.1 is not met without the control, so the opinions on the controls are modified too.
- The opinion on the description only, since the scan never existed
  > The uncorrected misstatement calls for a modified opinion on the description, but the service auditor also evaluates whether the criteria are met without the scans. CC7.1 is not, which affects the opinions on the controls.
- The opinions on the controls only, since the scan is a control
  > The missing control does affect the opinions on the controls, but the description still claims the scans are performed. Because management will not remove the claim, the opinion on the description is modified as well.
- None, since the missing scans are reported as deviations in the tests
  > A deviation is an instance in which an implemented control did not operate as designed. A control that was never implemented cannot deviate; the description is wrong and the criterion is unmet.

A described control that has never been performed is a misstatement of fact in the description. Because management refuses to remove it, the service auditor modifies the opinion on the description, with a paragraph stating that the control was not implemented. Separately, the service auditor evaluates whether the criteria are met without the control. CC7.1 is not, a design deficiency, so the opinions on the controls are modified as well. Nothing is reported as a deviation, because there was never a control to deviate from.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00727">

Illini Entertainment uses Polar Ledger and reads Polar Inc.'s SOC 2® Type 2 report. The service auditor's opinion on the description is unmodified, and so is the opinion on design. The opinion on operating effectiveness is qualified, because one access control did not operate effectively during the period. What should Illini conclude from these opinions?

- [o] The description meets the criteria; one control did not operate effectively
  > The opinion on the description is separate from the opinions on the controls. The description is presented in accordance with the description criteria, and the qualification tells Illini that one control did not operate effectively during the period.
- The controls all worked, since the opinion on the description is unmodified
  > An unmodified opinion on the description says nothing about whether the controls work. The opinion on operating effectiveness answers that, and it is qualified.
- The description is likely misstated, since the opinions always move together
  > The three opinions are separate, and one can be qualified while the others are not. A control that failed in operation does not make the description wrong.
- None of the report can be used, since one modified opinion makes all adverse
  > The SOC 2® guide's rule is that if any opinion is adverse, the others should be adverse too. A qualified opinion triggers no such rule, and the rest of the report can be relied on.

The description is a subject matter of its own, and the opinion on it is separate from the opinions on design and operating effectiveness. An unmodified opinion on the description means the description is presented in accordance with the description criteria; it says nothing about whether the controls worked. That is the job of the opinion on operating effectiveness, qualified here for one access control. Illini can rely on the description and on the opinion on design, and it should consider how the failed control affects its own use of Polar Ledger.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00728">

The controls of a managed service provider that runs Grizzly Inc.'s network operations center and firewalls are necessary to meet several security criteria. The SOC 2® Type 2 description credits this work to Grizzly's own staff, and management refuses to mention the provider, an omission the service auditor judges material and pervasive. What is the likely effect on the report?

- A qualified opinion on the description, since only DC7 is affected
  > The omission distorts the components under DC3 and the controls under DC5 as well as DC7, so it is not confined to one part. A material and pervasive misstatement leads to an adverse opinion.
- A disclaimer of opinion, since the provider's controls were not tested
  > A disclaimer answers a scope limitation or an omitted applicable criterion. Here the service auditor knows what is wrong: the description is misstated.
- An adverse opinion on the description, with unmodified opinions on the controls
  > The SOC 2® guide says that if any of the three opinions is adverse, the others should be adverse too, so the opinions on design and operating effectiveness follow the opinion on the description.
- [o] Adverse opinions on the description and on the controls
  > A pervasive misstatement of the description leads to an adverse opinion on it, and when any of the three opinions is adverse, the SOC 2® guide says the others should be adverse too.

Omitting a subservice organization altogether is often pervasive, because it distorts several criteria at once: the components under DC3, the controls under DC5, and the subservice organization disclosures under DC7. A material and pervasive misstatement that management will not correct leads to an adverse opinion on the description, and the SOC 2® guide says that if any of the three opinions is adverse, the others should be adverse too. A qualified opinion fits a misstatement confined to one part, and a disclaimer follows from omitting an applicable criterion, not from misstating the description.

</MultipleChoice>
