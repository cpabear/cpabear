---
uid: aud-attestation-engagements
description: "Attestation under the SSAEs: examinations, reviews, agreed-upon procedures, and prospective information. Free AUD chapter with practice questions."
---

# Attestation Engagements

<Picture name="contract" />

CPAs are asked to report on far more than historical financial statements: a company's compliance with a loan agreement, the controls at a service organization, a financial forecast, or the effects of an acquisition shown in pro forma statements. The AICPA's **Statements on Standards for Attestation Engagements (SSAEs)** give all of these engagements a common framework. This chapter first sets out the shared vocabulary, then covers the three engagement types (examination, review, and agreed-upon procedures), and finally the special subject matters the exam likes to test: prospective financial information, pro forma information, and compliance.

---

## The Building Blocks: Subject Matter, Criteria, and Assertions {/* #the-building-blocks-subject-matter-criteria-and-assertions */}

Every attestation engagement measures a **subject matter** against **criteria**. The subject matter is the thing being reported on, such as an entity's cybersecurity program, its compliance with a contract, or a forecast. The criteria are the benchmarks used to measure or evaluate it, such as a published control framework or the terms of the contract.

<Picture name="measuring" />

The practitioner may accept an engagement only if the criteria are **suitable**, which means they are:

- **Relevant** to the subject matter
- **Objective** (free from bias)
- **Measurable**, so that measurements are reasonably consistent
- **Complete**, so that no relevant factors are omitted

The criteria must also be available to the intended users, either publicly or in the practitioner's report. When the criteria suit only a limited group of users (for example, because those users helped develop them) or are available only to specified parties, the examination or review report includes an **alert that restricts its use** to those parties.

The **responsible party** is the party responsible for the subject matter, usually management. In many engagements the responsible party gives the practitioner a written **assertion** about the subject matter (for example, "Bear Co. complied with the covenants in Section 6 of its loan agreement"). The practitioner must be **independent** in every examination, review, and agreed-upon procedures engagement.

**Example:** Bear Co. engages a CPA to examine its cybersecurity risk management program. The subject matter is management's description of the program and the effectiveness of its controls. The criteria are the description criteria and trust services criteria the AICPA publishes for cybersecurity examinations. Because those criteria are suitable and publicly available, the engagement can proceed.

```drawing
id: FIG-AUD-00407
# The three parts of Bear's cybersecurity examination
text: Three parts. The subject matter is Bear's program, its description and its controls. The criteria are the AICPA's published criteria. The responsible party is Bear's management.
slide: aud/15.5/parts
cards h=230
- ![servers] Subject matter ;; Bear's program: its // description and controls
- ![checklist] Criteria ;; What the AICPA // publishes for this
- ![boss] Responsible party ;; Bear's management
```

<MultipleChoice id="MCQ-AUD-01131">

A CPA is asked to examine Bear Co.'s schedule of royalties payable to Grizzly Inc. The criteria, the terms of a confidential license agreement, are relevant, objective, measurable, and complete but available only to Bear and Grizzly. How does this limited availability affect the engagement?

- The CPA must decline, because suitable criteria must be publicly available
  > Criteria must be available to the intended users, not necessarily to the public. Criteria available only to specified parties are acceptable when the report's use is restricted to those parties.
- The CPA may perform agreed-upon procedures, but not an examination
  > Nothing about the criteria rules out an examination. Limited availability affects who may use the report, not which engagement is possible.
- [o] The CPA may examine it, but the report must restrict its use
  > When suitable criteria are available only to specified parties, the examination report includes an alert restricting its use to those parties, here Bear and Grizzly.
- The CPA may examine it and issue a report for general use
  > A general-use report would reach readers who cannot see the criteria the schedule was measured against, so the report must be restricted to the parties that have them.

Suitable criteria are relevant, objective, measurable, and complete, and they must also be available to the intended users. The license terms meet the first test, and they are available to Bear and Grizzly, so the CPA can examine the schedule. Because the criteria are available only to those specified parties, the examination report includes an alert restricting its use to them. The same alert is needed when criteria suit only a limited group of users, such as the parties that helped develop them.

```drawing
id: FIG-AUD-00628
# Criteria that two parties have make a report for two parties
text: Questions in order. Are the criteria suitable? (Relevant, objective, measurable, complete). If no: Do not accept. Can the users see them? (Yes: Bear and Grizzly have the license). If no: Do not accept. Can everyone else see them too? If no: Examine, with restricted use. At the end: Examine, for general use.
fork
- Are the criteria suitable? ;; Relevant, objective, measurable, complete | No > Do not accept
- Can the users see them? ;; Yes: Bear and Grizzly have the license | No > Do not accept
- Can everyone else see them too? | No > __Examine, with restricted use__
- (end) Examine, for general use
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01132">

A CPA is asked to examine Panda Industries' statement that its plants met an energy-use target. The criteria, published by an independent engineering firm, spell out how to measure each kilowatt-hour but omit natural gas, 40% of the energy used. Which characteristic of suitable criteria do they lack?

- Relevance
  > The criteria do relate to the subject matter, the plants' energy use. The problem is not what they measure but what they leave out.
- Objectivity
  > Objective criteria are free from bias. An outside firm with no stake in the results wrote these, and nothing suggests they lean toward a particular outcome.
- Measurability
  > Measurable criteria allow reasonably consistent measurements. These spell out how to measure each kilowatt-hour, so different measurers reach the same totals.
- [o] Completeness
  > Complete criteria omit no relevant factors. Leaving out natural gas, 40% of the plants' energy, omits a factor that could change a user's view of whether the target was met.

Suitable criteria are relevant, objective, measurable, and complete. These criteria relate to energy use, were written by an independent party, and produce consistent measurements, and they are publicly available. But a statement about meeting an energy-use target that ignores 40% of the energy used leaves out a relevant factor, so the criteria are not complete. The practitioner may accept an attestation engagement only if the criteria are suitable, so Panda would need to add natural gas (or narrow the statement to electricity use) before the engagement could proceed.

```drawing
id: FIG-AUD-00629
# The rules measure only part of the energy
text: A bar. All the energy that the plants used: 60% (measured to the kilowatt-hour) and 40% (natural gas: left out).
stack max=100 All the energy that the plants used
- gray 60 60% ;; Measured to the kilowatt-hour
- (hatch) 40 __40%__ ;; Natural gas: left out
```

</MultipleChoice>

---

## Three Types of Attestation Engagements {/* #three-types-of-attestation-engagements */}

| Type | Level of Assurance | Nature of Procedures | Report Expression |
|---|---|---|---|
| **Examination** | Reasonable (high) | Extensive procedures, similar to an audit | Opinion: "In our opinion, ... is presented, in all material respects, in accordance with ..." |
| **Review** | Limited | Primarily inquiry and analytical procedures | Conclusion: "We are not aware of any material modifications that should be made ..." |
| **Agreed-upon procedures (AUP)** | None | Specific procedures the engaging party agrees to | Procedures and findings only, with no opinion or conclusion |

The assurance ladder mirrors the one for financial statements: an examination is like an audit, a review is like a review of financial statements, and an AUP engagement gives only findings.

```drawing
id: FIG-AUD-00408
# The same ladder, for statements and for almost anything else
text: A ladder with three levels of assurance: none, limited, and reasonable. On a nonissuer's financial statements, a preparation and a compilation give none and a review gives limited assurance, all under the SSARSs, and an audit gives reasonable assurance under the SASs. (An issuer's audit follows PCAOB standards.) On other subject matter, under the SSAEs, agreed-upon procedures give none, a review gives limited assurance, and an examination gives reasonable assurance. The SSAEs allow no review of prospective information, internal control, or compliance.
slide: aud/15.6/hook/2
svg h=708
<text class="ax" x="0" y="262">Assurance</text>
<path class="gr" d="M0 290H1580" />
<text x="520" y="262" text-anchor="middle" font-weight="500">None</text>
<column x="835" y="180" width="250" height="110" class="green" />
<text x="960" y="152" text-anchor="middle" font-weight="500">Limited</text>
<column x="1275" y="60" width="250" height="230" class="green" />
<text x="1400" y="32" text-anchor="middle" font-weight="500">Reasonable</text>
<text class="ax" x="0" y="356">On financial</text>
<text class="ax" x="0" y="408">statements</text>
<text x="520" y="356" text-anchor="middle">Preparation</text>
<text x="520" y="408" text-anchor="middle">Compilation</text>
<text class="ax" x="520" y="460" text-anchor="middle">SSARSs</text>
<text x="960" y="356" text-anchor="middle">Review</text>
<text class="ax" x="960" y="460" text-anchor="middle">SSARSs</text>
<text x="1400" y="356" text-anchor="middle">Audit</text>
<text class="ax" x="1400" y="460" text-anchor="middle">SASs</text>
<path class="gr" d="M0 502H1580" stroke-dasharray="6 10" />
<text class="ax" x="0" y="568">On almost</text>
<text class="ax" x="0" y="620">anything else</text>
<text x="520" y="568" text-anchor="middle">Agreed-upon</text>
<text x="520" y="620" text-anchor="middle">procedures</text>
<text class="ax" x="520" y="672" text-anchor="middle">SSAEs</text>
<text x="960" y="568" text-anchor="middle">Review</text>
<text class="ax" x="960" y="672" text-anchor="middle">SSAEs</text>
<text x="1400" y="568" text-anchor="middle">Examination</text>
<text class="ax" x="1400" y="672" text-anchor="middle">SSAEs</text>
small AICPA standards. An issuer's audit follows the PCAOB's. The SSAEs allow no review of prospective information, internal control, or compliance.
[phone]
svg w=760 h=790
<text x="0" y="40" font-weight="500">No assurance</text>
<path class="gr" d="M0 70H760" />
<text x="0" y="126">Preparation, compilation</text><text class="ax" x="760" y="126" text-anchor="end">SSARSs</text>
<text x="0" y="178">Agreed-upon procedures</text><text class="ax" x="760" y="178" text-anchor="end">SSAEs</text>
<text x="0" y="280" font-weight="500">Limited assurance</text>
<bar x="0" y="304" width="350" class="green" />
<text x="0" y="426">Review of statements</text><text class="ax" x="760" y="426" text-anchor="end">SSARSs</text>
<text x="0" y="478">Review of other subjects</text><text class="ax" x="760" y="478" text-anchor="end">SSAEs</text>
<text x="0" y="580" font-weight="500">Reasonable assurance</text>
<bar x="0" y="604" width="740" class="green" />
<text x="0" y="726">Audit of statements</text><text class="ax" x="760" y="726" text-anchor="end">SASs</text>
<text x="0" y="778">Examination</text><text class="ax" x="760" y="778" text-anchor="end">SSAEs</text>
small AICPA standards. An issuer's audit follows the PCAOB's. The SSAEs allow no review of prospective information, internal control, or compliance.
```

<MultipleChoice id="MCQ-AUD-01133">

Polar Inc. engages a CPA who is independent of it to report on its statement of greenhouse gas emissions for Year 2, measured against suitable, publicly available criteria. Polar's management provides a written assertion about the statement, and Polar's lenders want the highest level of assurance available under the SSAEs. Which of the following should the CPA's report contain?

- Procedures performed and findings, with no opinion or conclusion
  > This is an agreed-upon procedures report, which gives no assurance at all. Users draw their own conclusions from the findings.
- [o] An opinion on whether it is presented in accordance with the criteria
  > An examination gives reasonable assurance, the highest level under the SSAEs, and expresses an opinion on whether the subject matter is presented, in all material respects, in accordance with the criteria.
- A conclusion that the CPA is not aware of needed material modifications
  > This negative-form conclusion belongs to a review, which gives only limited assurance.
- A disclaimer, because the SSAEs cover only financial information
  > The SSAEs apply to any subject matter that can be measured against suitable criteria, including nonfinancial information such as emissions.

The SSAEs offer three levels of service. An examination gives reasonable (high) assurance through extensive procedures, and its report expresses an opinion. A review gives limited assurance, mainly through inquiry and analytical procedures, and its report expresses a negative-form conclusion. An agreed-upon procedures engagement gives no assurance; its report lists the procedures and findings. Polar's lenders want the highest level, so the CPA performs an examination and expresses an opinion. Emissions are a valid subject matter because suitable criteria exist.

```drawing
id: FIG-AUD-00630
# The highest level ends in an opinion
text: A table. Examination, Assurance: Reasonable; The report ends in: An opinion. Review, Assurance: Limited; The report ends in: A conclusion. Agreed-upon procedures, Assurance: None; The report ends in: Findings.
table Service | Assurance | The report ends in
- (hl) Examination | Reasonable | An opinion
- Review | Limited | A conclusion
- Agreed-upon procedures | None | Findings
[phone]
table Service | Assurance | Report
- (hl) Examination | Reasonable | Opinion
- Review | Limited | Conclusion
- Agreed-upon procedures | None | Findings
```

</MultipleChoice>

---

## Examination Engagements {/* #examination-engagements */}

<Picture name="stamp" />

An **examination** gives the highest level of assurance available under the SSAEs: **reasonable assurance**. The practitioner plans and performs procedures to obtain sufficient appropriate evidence and then expresses an **opinion**. There are two kinds of examination:

- In an **assertion-based examination**, the responsible party measures the subject matter against the criteria and provides a written assertion. The practitioner requests that assertion and may report on either the subject matter or the assertion.
- In a **direct examination**, the practitioner does the measuring or evaluating. No written assertion is needed, though the responsible party must still acknowledge responsibility for the underlying subject matter, and the opinion conveys the results of the practitioner's own measurement or evaluation.

The examination report includes a title with the word **"independent,"** identifies the subject matter, the criteria, and the responsible party, describes the responsibilities of the responsible party and the practitioner, states that the examination was conducted under AICPA attestation standards and that the practitioner is required to be independent, and gives the opinion, signature, city and state, and date.

When the subject matter is **materially misstated**, the practitioner expresses a **qualified** or **adverse** opinion, and the opinion is stated directly on the subject matter rather than on the assertion. A scope limitation can lead to a qualified opinion or a disclaimer.

<Picture name="cabinet-guard" />

**Example:** Kodiak Partners, a service organization, engages a CPA firm to examine its description of its system and the design and operating effectiveness of its controls, measured against the AICPA's trust services criteria. This is a SOC 2 engagement, an assertion-based examination, and the firm issues an opinion. A SOC 1 engagement, which covers controls relevant to user entities' financial reporting, is also an examination, performed under the AICPA's attestation standards for service organizations; the [SOC Reports](../internal-control/soc-reports.md) chapter compares the two.

<MultipleChoice id="MCQ-AUD-01134">

In examining Grizzly Inc.'s schedule of water usage, a CPA finds a material but not pervasive understatement at one of six plants. Management provided a written assertion but will not revise the schedule. How should the CPA report?

- [o] A qualified opinion directly on the schedule of water usage
  > A material misstatement that is not pervasive calls for a qualified opinion, and when the subject matter is materially misstated, the practitioner reports directly on it rather than on management's assertion.
- A qualified opinion on management's assertion about the schedule
  > Management's assertion that the schedule follows the criteria is itself wrong. When the subject matter is materially misstated, the opinion is expressed directly on the subject matter, not on the assertion.
- An adverse opinion directly on the schedule of water usage
  > An adverse opinion is for a misstatement that is both material and pervasive. This one is confined to one plant of six.
- An unmodified opinion, with a paragraph emphasizing the understatement
  > An emphasis paragraph cannot cure a misstatement. When the subject matter is materially misstated and not corrected, the opinion must be modified.

In an assertion-based examination under the AICPA attestation standards, the practitioner may usually report either on the subject matter or on the responsible party's assertion about it. Once the practitioner finds a material misstatement that is not corrected, the opinion is modified and is stated directly on the subject matter. The kind of modification follows the same logic as an audit: a qualified opinion when the misstatement is material but not pervasive, and an adverse opinion when it is also pervasive. The report also describes the matter that gives rise to the modification, here the understatement at the one plant.

```drawing
id: FIG-AUD-00631
# One plant out of six is material, but not pervasive
text: A bar. Water usage at the six plants: Five plants (no problem) and One plant (too low). A qualified opinion, on the schedule itself and not on management's assertion about it.
stack max=6 Water usage at the six plants
- gray 5 Five plants ;; No problem
- green 1 One plant ;; Too low
small A qualified opinion, on the schedule itself and not on management's assertion about it.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01135">

Kodiak Partners engages a CPA to measure its greenhouse gas emissions against a suitable, published protocol and express an opinion on the results. The company accepts responsibility for the emissions but has not measured them and will not provide a written assertion. Which engagement may the CPA perform?

- [o] A direct examination of the emissions
  > In a direct examination, the practitioner does the measuring or evaluating against the criteria. No written assertion from the responsible party is needed, though the responsible party must still acknowledge responsibility for the underlying subject matter, and the opinion conveys the results of the practitioner's own measurement.
- An assertion-based examination of the emissions
  > An assertion-based examination requires the responsible party to measure the subject matter and provide a written assertion. Kodiak has done neither.
- A review of the emissions
  > An attestation review gives limited assurance and a negative-form conclusion, not the opinion Kodiak asked for, and reviews are assertion-based only.
- No examination, because one requires an assertion
  > Direct examinations under the SSAEs let the practitioner examine subject matter without a written assertion, as long as the responsible party acknowledges responsibility for the underlying subject matter.

The SSAEs recognize two kinds of examination. In an assertion-based examination, the responsible party measures the subject matter against the criteria and gives the practitioner a written assertion. In a direct examination, the practitioner measures or evaluates the subject matter and expresses an opinion on the results, with no written assertion needed, though the responsible party must still acknowledge responsibility for the underlying subject matter. Kodiak accepts responsibility for its emissions, wants the CPA to do the measuring, and wants an opinion, so a direct examination fits.

```drawing
id: FIG-AUD-00632
# Who does the measuring decides the kind of examination
text: A table. Measures the emissions, Assertion-based: The company; Direct: The CPA. Written assertion, Assertion-based: Required; Direct: Not needed. Responsible for the emissions, Assertion-based: The company; Direct: The company.
table | Assertion-based | Direct
- Measures the emissions | The company | __The CPA__
- Written assertion | Required | Not needed
- Responsible for the emissions | The company | The company
[phone]
table | By assertion | Direct
- Measures | The company | __The CPA__
- Assertion | Required | Not needed
- Responsible | The company | The company
```

</MultipleChoice>

---

## Review Engagements {/* #review-engagements */}

A **review** under the AICPA attestation standards (SSAEs) provides **limited assurance**. Unlike examinations, attestation reviews are **assertion-based only**: there is no direct review engagement, so the responsible party must measure or evaluate the subject matter against the criteria and provide a written assertion. The practitioner performs mainly inquiry and analytical procedures and reports a conclusion in negative-assurance form. Reviews are useful when users want some comfort at a lower cost than an examination.

The review report follows the examination report's structure, with three important differences. It includes an **informative summary of the work performed** as a basis for the practitioner's conclusion; it states that the procedures in a review vary in nature and timing from an examination, are substantially less in extent, and provide no opinion; and it ends with a negative-form conclusion instead of an opinion: "Based on our review, we are not aware of any material modifications that should be made to [the subject matter] in order for it to be in accordance with [the criteria]." Like the examination report, it has a title with the word "independent" and states that the practitioner is required to be independent.

When the practitioner identifies material misstatements that are not corrected, the practitioner expresses a modified conclusion directly on the subject matter rather than on the assertion: a **qualified conclusion** if the effects are material but not pervasive, or an **adverse conclusion** if the effects are both material and pervasive (the practitioner does not simply withdraw when misstatements are pervasive). If a scope limitation prevents the practitioner from obtaining sufficient appropriate review evidence, the practitioner withdraws from the engagement rather than issuing a disclaimer.

<RealExample logos="google" title="Assurance on emissions and on green bonds">

<Picture name="windmills" />

Alphabet, Google's parent, has hired the same CPA firm for both a review and an examination. Each year the firm reviews Alphabet's environmental numbers, such as its greenhouse gas emissions, and its [report on 2025](https://sustainability.google/files/6b09a7cbecbf228f4d30ad089301578eb599425e/alphabet-fy2025-environmental-indicators-assurance-letter.pdf) says that it is "not aware of any material modifications that should be made." In 2022, the firm examined management's assertion that Alphabet had spent about \$5.7 billion raised with bonds on projects that met its environmental and social promises. [That report](https://www.gstatic.com/gumdrop/sustainability/alphabet-2022-sustainability-bond-report-of-independent-accountants.pdf) gives an opinion: the assertion "is fairly stated, in all material respects." So one job ended in limited assurance, and the other in reasonable assurance.

</RealExample>

:::caution

The SSAEs do **not** permit a review of **prospective financial information**, **internal control**, or **compliance** with specified requirements. For those subject matters, the choices are an examination or an agreed-upon procedures engagement (and, for prospective statements, a compilation). The exam tests this restriction often.

:::

<MultipleChoice id="MCQ-AUD-01136">

Panda Industries wants a CPA who is independent of it to provide limited assurance, at less cost than an examination, on one of several subject matters. Panda's historical financial statements are audited each year, as were those of a company it acquired this year. On which of the following may the CPA perform a review engagement under the SSAEs?

- Panda's financial forecast for the next two years
  > Prospective financial information may be examined, compiled, or subjected to agreed-upon procedures, but the SSAEs do not permit a review of it.
- The effectiveness of Panda's internal control over payroll processing
  > The SSAEs do not permit a review of internal control. The practitioner can examine it or perform agreed-upon procedures.
- Panda's compliance with the covenants of its loan agreement
  > Compliance with specified requirements cannot be reviewed. Under the SSAEs, the practitioner can examine it or perform agreed-upon procedures.
- [o] Pro forma financial information reflecting the acquisition
  > The SSAEs permit a review of pro forma financial information. The historical statements of Panda and the company it acquired are both audited, so even an examination would be possible.

The SSAEs allow a review of most subject matters, but not of prospective financial information, internal control, or compliance with specified requirements. For those, the practitioner may perform an examination or an agreed-upon procedures engagement (and, for prospective statements, a compilation). Pro forma financial information may be examined or reviewed under the SSAEs, as long as the assurance does not exceed the assurance on the historical statements it is built on. For an acquisition, that test applies to each significant part of the combined business. Panda's statements and the acquired company's were both audited, so they support either engagement, and a review gives the limited assurance Panda wants.

```drawing
id: FIG-AUD-00633
# Three subjects are never open to a review
text: A table. Financial forecast, Examination: Yes; Review: No. Internal control, Examination: Yes; Review: No. Compliance, Examination: Yes; Review: No. Pro forma information, Examination: Yes; Review: Yes. The pro forma information qualifies because both companies' statements were audited.
table Subject matter | Examination | Review
- Financial forecast | Yes | No
- Internal control | Yes | No
- Compliance | Yes | No
- (hl) Pro forma information | Yes | Yes
small The pro forma information qualifies because both companies' statements were audited.
```

</MultipleChoice>

---

## Agreed-Upon Procedures Engagements {/* #agreed-upon-procedures-engagements */}

In an **agreed-upon procedures (AUP) engagement** under the SSAEs, the practitioner performs specific procedures and reports the **findings**. The **engaging party** agrees to the procedures and acknowledges that they are appropriate for its purpose. The practitioner gives no opinion or conclusion; users draw their own conclusions from the findings. Because the findings must be factual, procedures have to be specific (for example, "compare the invoice total to the amount recorded in the receivables ledger"), not vague ("review the receivables for reasonableness").

<Picture name="strike-line" />

Under the current AICPA attestation standards, AUP engagements are flexible. The practitioner may help develop the procedures, and procedures may be added or changed during the engagement, as long as the engaging party acknowledges that they are appropriate before the report is issued. The responsible party no longer has to provide a written assertion. Independence is still required, but the AICPA Code applies a modified version of the independence rules: the practitioner needs to be independent only of the responsible party (the borrower, say, and not the lender that engages the CPA to perform procedures on the borrower's records).

```drawing
id: FIG-AUD-00409
# Three parties, when a lender hires the CPA
text: Three parties in an agreed-upon procedures engagement. The lender is the engaging party and agrees to the procedures. The borrower is the responsible party, and the CPA has to be independent of it. The CPA performs the procedures and reports the findings.
slide: aud/15.6/who/2
cards h=230
- ![bank] The lender ;; Engaging party: agrees // to the procedures
- ![bamboo-chairs] The borrower ;; Responsible party: the CPA // is __independent of it__
- ![preparer] The CPA ;; Performs the procedures, // reports the findings
```

The AUP report includes:

- A title with the word "independent"
- Identification of the engaging party, the responsible party, and the subject matter
- A statement that the engaging party has agreed to and acknowledged that the procedures are appropriate for the intended purpose, that the report may not be suitable for any other purpose, and that users are responsible for deciding whether the procedures meet their needs
- Each procedure performed and the related findings
- A statement that the engagement was conducted under the AICPA's attestation standards
- A statement that the practitioner was not engaged to perform, and did not perform, an examination or review and expresses no opinion or conclusion, and that additional procedures might have brought other matters to light
- A statement that the practitioner is required to be independent and to meet other ethical requirements
- An alert restricting the report's use, when the practitioner decides one is needed (an AUP report is not automatically restricted)
- The signature, city and state, and date

**Example:** Panda Industries is applying for a loan. The bank wants to know whether Panda's receivables aging schedule foots and whether selected customer balances agree to invoices. Panda engages a CPA to perform exactly those procedures. The CPA reports the procedures and the findings (for example, "The schedule footed without exception; two of 25 balances differed from the invoices by a total of \$3,400"). The CPA does not say whether the receivables are fairly stated.

<Picture name="counts-tickets" />

Big college sports programs get reports like this one for the National Collegiate Athletic Association (NCAA). For the year that ended June 30, 2024, Louisiana's state auditor went through a list of steps at Louisiana State University. It compared the tickets for football, baseball, and men's basketball with the revenue in the books, and compared the financial aid of 60 athletes with what the university had told the NCAA. After almost every step, [its report](https://lla.la.gov/publicreports.nsf/0/44d088a82b87970086258c2e005e30a3/%24file/00006d31.pdf) says the same thing: "We found no exceptions as a result of these procedures." It never says that the university's numbers are right, which would be a conclusion.

<MultipleChoice id="MCQ-AUD-01137">

A bank engages a CPA to perform agreed-upon procedures on the accounts receivable of Panda Industries, a loan applicant. During the engagement, the bank adds a procedure that the CPA helped word. Which of the following must the CPA obtain before reporting?

- A written assertion from Panda's management about its receivables
  > Under the current attestation standards, the responsible party does not have to provide a written assertion in an agreed-upon procedures engagement.
- [o] The bank's acknowledgment that the procedures suit its purpose
  > The engaging party must agree to the procedures and acknowledge that they are appropriate for its purpose. A procedure added during the engagement is fine, as long as that acknowledgment covers it before the report is issued.
- Evidence sufficient to give negative assurance on the receivables
  > An agreed-upon procedures report presents findings only, with no opinion or conclusion, so the CPA does not gather evidence to support negative assurance.
- A statement from the bank that the CPA did not develop the new procedure
  > Under the attestation standards, the practitioner may help develop the procedures. What matters is that the engaging party takes responsibility for their appropriateness.

The AICPA attestation standards make the engaging party (the bank) responsible for the procedures: it agrees to them and acknowledges that they are appropriate for its intended purpose. The practitioner may help develop the procedures, and procedures may be added or changed during the engagement, as long as the engaging party acknowledges their appropriateness before the report is issued. The responsible party (Panda) need not give a written assertion, and the report presents procedures and findings without an opinion or a conclusion. The CPA must still be independent of Panda.

```drawing
id: FIG-AUD-00634
# A late change is fine if the bank approves it in time
text: A timeline. Start: Procedures agreed. New procedure: Worded with the CPA. Bank acknowledges it: It suits the bank's purpose. Report: Findings only.
timeline 0..3 pad=60
- 0 w=300 Start ;; Procedures agreed
- 1 w=320 New procedure ;; Worded with the CPA
- 2 w=360 __Bank acknowledges it__ ;; It suits the bank's purpose
- 3 w=300 Report ;; Findings only
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01138">

Kodiak Bank engages a CPA to perform agreed-upon procedures on the accounts receivable records of Panda Industries, which has applied to Kodiak Bank for a loan. Panda's management is responsible for the records. Which of the following would impair the CPA's independence for this engagement?

- The CPA has a car loan from Kodiak Bank on normal lending terms
  > Kodiak Bank is the engaging party, not the responsible party, and the modified independence rules for agreed-upon procedures look only to the responsible party.
- The CPA's firm also audits Kodiak Bank's financial statements
  > Serving the engaging party in another role does not matter here. Independence is required only of Panda, the responsible party.
- [o] The CPA's spouse owns 5% of Panda's common stock
  > A spouse's direct financial interest is treated as the CPA's own, and Panda is the responsible party, the one party the CPA must be independent of.
- The CPA's spouse owns 5% of Kodiak Bank's common stock
  > This would matter if the bank were the responsible party. Under the modified rules, the CPA need not be independent of the engaging party.

Independence is required in every agreed-upon procedures engagement, but the AICPA Code applies a modified version of the rules: the practitioner must be independent of the responsible party only. Here the responsible party is Panda, the borrower whose records are tested, and the engaging party is Kodiak Bank. A direct financial interest held by the CPA's spouse is attributed to the CPA, so the spouse's stock in Panda impairs independence. The CPA's relationships with Kodiak Bank do not.

```drawing
id: FIG-AUD-00635
# The stock matters at the borrower, not at the bank
text: A table. Role, Panda: Responsible party; Kodiak Bank: Engaging party. CPA must be independent?, Panda: Yes; Kodiak Bank: No. Spouse owns 5%, Panda: Impaired; Kodiak Bank: No problem.
table | Panda | Kodiak Bank
- Role | Responsible party | Engaging party
- CPA must be independent? | Yes | No
- (total) Spouse owns 5% | __=yellow Impaired__ | No problem
[phone]
table | Panda | The bank
- Role | Responsible | Engaging
- Must the CPA be independent? | Yes | No
- (total) Spouse owns 5% | __=yellow Impaired__ | No problem
```

</MultipleChoice>

### Findings and Materiality Limits {/* #findings-and-materiality-limits */}

Because users draw their own conclusions in an AUP engagement, the practitioner reports **all** the findings from the procedures, not just the ones that seem important. Materiality, the filter that decides what matters in an audit or an examination, does not apply to the findings **unless the engaging party agrees to a materiality limit**. When it does, the limit is defined in advance (for example, differences under \$100 are not reported), and the practitioner's report **describes the agreed-upon limit**, so readers know what was left out. The findings themselves are facts that the procedures produced, stated plainly ("the invoice total differed from the ledger balance by \$650"), never an opinion, a conclusion, or a judgment such as "the balances appear reasonable."

<Picture name="two-forms" />

**Example:** Kodiak Bank engages a CPA to compare 30 of Panda Industries' customer balances with the related invoices and agrees that differences under \$100 need not be reported. The CPA finds five differences: \$40, \$60, \$95, \$180, and \$2,300. The report describes the \$100 limit and lists the two differences above it, \$180 and \$2,300. Without the agreed limit, the report would list all five, including the \$195 of small differences.

```drawing
id: FIG-AUD-00410
# Kodiak Bank's $100 limit leaves out three differences
text: The five differences, sorted by the agreed limit of $100. Under it are $40, $60, and $95, which the report leaves out. Over it are $180 and $2,300, which the report lists, and it describes the limit, too.
slide: aud/15.6/limit/2
buckets
- Under $100: left out
  - $40
  - $60
  - $95
- Over $100: in the report
  - $180
  - $2,300
  - And the __$100 limit__ itself
```

A real finding with an exception is just as plain. In [a report on Louisiana Tech University's athletics](https://lla.la.gov/publicreports.nsf/0/aa7b60d0986f417b86258d9b005a994f/%24file/00009b30a.pdf) for the year that ended June 30, 2025, the state's auditor wrote: "We noted the University reported \$298,954 as direct overhead and administrative expenses when the transaction should have been capitalized." The university corrected it. Because the engagement had a \$5,000 threshold, a \$7,065 fee waiver on the wrong line is in the report, too.

<MultipleChoice id="MCQ-AUD-01139">

Kodiak Bank engages a CPA to perform agreed-upon procedures on Panda Industries' receivables and agrees that differences under \$250 will not be reported. The CPA finds four such differences, totaling \$410, and three of \$900, \$1,600, and \$5,200. Which of the following should the report include?

- All seven differences, since materiality does not apply to findings
  > Materiality does not apply to findings unless the engaging party agrees to a limit. Kodiak Bank agreed to one, so the differences under \$250 are left out.
- The three larger differences, with no mention of the \$250 limit
  > Leaving out the small differences is right, but readers must be told why. The report describes any agreed-upon materiality limit.
- [o] The three larger differences and a description of the \$250 limit
  > Because the engaging party agreed to a materiality limit, the report lists only the differences of \$250 or more and describes the limit, so readers know what was left out.
- A conclusion that the receivables are not materially misstated
  > An agreed-upon procedures report presents procedures and findings only. It gives no opinion or conclusion, however small the differences.

In an agreed-upon procedures engagement, the practitioner reports all findings, because users draw their own conclusions from them. Materiality does not apply unless the engaging party agrees to a limit, and any agreed-upon limit must be described in the report. Kodiak Bank agreed that differences under \$250 need not be reported, so the report lists the three differences of \$900, \$1,600, and \$5,200 and describes the \$250 limit. The four small differences, \$410 in total, are left out under the limit. The report gives no conclusion on the receivables.

```drawing
id: FIG-AUD-00636
# The limit leaves out four differences, but not itself
text: A table. Four differences under $250: No. $900, $1,600, and $5,200: Yes. The $250 limit: Yes. A conclusion on the receivables: No.
table | In the report?
- Four differences under $250 | No
- $900, $1,600, and $5,200 | __Yes__
- The $250 limit | __Yes__
- A conclusion on the receivables | No
```

</MultipleChoice>

---

## Prospective Financial Statements {/* #prospective-financial-statements */}

**Prospective financial statements** look forward. They come in two forms that differ in their assumptions and in who may use them:

| Type | Definition | Use |
|---|---|---|
| **Forecast** | Expected financial position, results, and cash flows, based on the conditions the responsible party expects to exist and the course of action it expects to take | **General use**: may be distributed to any third party |
| **Projection** | Expected results given one or more **hypothetical assumptions** ("what if we build the new plant?") | **Limited use**: the responsible party and third parties negotiating directly with it |

<Picture name="telescope" />

A practitioner may **examine**, **compile**, or perform **agreed-upon procedures** on prospective financial statements, but may **not review** them. An examination of prospective financial information follows the AICPA's **attestation standards (SSAEs)**. In an examination, the practitioner reports on whether the statements are presented in conformity with AICPA presentation guidelines and whether the assumptions provide a reasonable basis for the forecast (or, for a projection, given the hypothetical assumptions).

**Example:** Grizzly Inc. prepares a three-year forecast assuming 8% annual revenue growth under current market conditions and asks its CPA to examine it. The CPA evaluates whether the assumptions are reasonable and the presentation follows AICPA guidelines, then issues an examination opinion. The report also warns that actual results will usually differ from the forecast.

Suppose Grizzly's revenue is \$10 million this year. At 8% a year, the forecast reaches about \$12.6 million in the third year. If Grizzly also showed revenue of \$16 million by then, supposing that it started selling abroad, that second set would be a projection, because it rests on a "what if" and not on what Grizzly expects:

```drawing
id: FIG-AUD-00411
# Grizzly's forecast, and a "what if"
text: Two lines of Grizzly's revenue from $10 million this year. The forecast, what Grizzly expects, grows 8% a year to about $12.6 million in Year 3. The projection, if it starts selling abroad, reaches $16 million in Year 3.
slide: aud/15.5/ahead
chart h=460 x=0..3 y=0..18:6 $ xt="0 This year, 1 Year 1, 2 Year 2, 3 Year 3"
- line dark 0,10 1,10.8 2,11.66 3,12.6 at=1.9,8 ;; Forecast: what it expects
- line green 0,10 1,10.8 2,13.2 3,16 dash=1 at=1.3,15.4 ;; Projection: if it sells abroad
small Revenue, in millions of dollars
[phone]
chart h=520 x=0..3 y=0..18:6 $ xt="0 Now, 1 Year 1, 2 Year 2, 3 Year 3"
- line dark 0,10 1,10.8 2,11.66 3,12.6 at=1.6,8 ;; Forecast
- line green 0,10 1,10.8 2,13.2 3,16 dash=1 at=0.9,15 ;; Projection
small Revenue, in millions of dollars
```

<MultipleChoice id="MCQ-AUD-01140">

Grizzly Inc. prepares financial statements for the next three years based on the hypothetical assumption that it builds a second plant, and it engages its CPA to examine them. Grizzly's historical statements are audited, and the CPA finds the assumptions reasonable. To which of the following may Grizzly appropriately give the statements and the CPA's examination report?

- [o] A bank negotiating directly with Grizzly for a loan
  > Statements built on a hypothetical assumption are a projection, which is for limited use: the responsible party and third parties negotiating directly with it, such as this bank.
- Investors buying Grizzly's bonds in a public offering
  > Public investors are not negotiating directly with Grizzly. Only a forecast, which rests on the conditions Grizzly expects, is suitable for general use such as an offering.
- Any shareholder who asks for a copy at the annual meeting
  > Shareholders who simply request a copy are not negotiating directly with Grizzly, so a projection is not appropriate for them.
- Trade creditors who download it from Grizzly's website
  > Posting statements on a website is general distribution, which suits a forecast but not statements built on a hypothetical assumption.

Building a second plant is a hypothetical assumption ("what if we build it?"), so these prospective statements are a projection, not a forecast. A projection is for limited use: the responsible party and third parties negotiating directly with it, who can ask about the assumptions. The examination report on a projection includes an alert restricting its use to those parties. A forecast, based on the conditions the responsible party expects to exist and the course of action it expects to take, is suitable for general use. The audited historical statements do not change the answer.

```drawing
id: FIG-AUD-00637
# A what-if goes only to those who can ask about it
text: A table. Assumes, Forecast: What Grizzly expects; Projection: What if it builds a plant? Examples of readers, Forecast: Bond investors; Projection: A bank in loan talks. Use, Forecast: General; Projection: Limited.
table | Forecast | Projection
- Assumes | What Grizzly expects | What if it builds a plant?
- Examples of readers | Bond investors | __A bank in loan talks__
- (total) Use | General | Limited
[phone]
table | Forecast | Projection
- Assumes | What it expects | A second plant
- For | Anyone | __A bank in talks__
- (total) Use | General | Limited
```

</MultipleChoice>

### Compiling Prospective Financial Statements {/* #compiling-prospective-financial-statements */}

The compilation option for prospective statements is not an attestation engagement at all. Both compilations and preparations of prospective financial information are governed by the **SSARSs**, alongside historical financial statements, rather than by the attestation standards. A compilation of a forecast or projection gives **no assurance**, and the accountant need not be independent, although a lack of independence is disclosed in the report.

<Picture name="what-if" />

The compilation report has the usual SSARS compilation report elements, including the statement that the accountant expresses no opinion, conclusion, or assurance, and adds two statements: the **forecasted or projected results may not be achieved**, and the accountant **assumes no responsibility to update the report** for events and circumstances occurring after its date. Two presentation requirements act as gatekeepers. The accountant does not issue a compilation report on prospective information that leaves out the **summary of significant assumptions**, and does not issue one on a projection that leaves out either the **identification of the hypothetical assumptions** or a **description of the limitations** on the presentation's usefulness.

**Example:** Kodiak Corp. asks its CPA to compile a forecast of its next two years' results. Kodiak's draft lists projected sales and expenses but no assumptions, so the CPA asks Kodiak to add the summary of significant assumptions (unit sales growth of 4%, a 2% price increase, and stable labor costs) before issuing any report. Once Kodiak adds it, the CPA's report states that the forecasted results may not be achieved and that the CPA assumes no responsibility to update the report.

<MultipleChoice id="MCQ-AUD-01141">

Polar Inc., a nonissuer, engages its CPA to compile a financial forecast of its results for the next two years, which Polar will give to its suppliers. The forecast includes a summary of significant assumptions, and the CPA is independent of Polar. Which of the following statements must the CPA's compilation report include?

- [o] The forecasted results may not be achieved
  > A compilation report on prospective financial information adds two statements to the usual elements: the forecasted or projected results may not be achieved, and the accountant assumes no responsibility to update the report.
- We will update this report if conditions change
  > This reverses the rule. The report states that the accountant assumes no responsibility to update it for events and circumstances occurring after its date.
- The assumptions provide a reasonable basis for the forecast
  > An opinion on the assumptions comes from an examination under the SSAEs. A compilation gives no assurance on the assumptions or on anything else.
- We are not aware of any material modifications to the forecast
  > This is a review conclusion, and prospective financial information cannot be reviewed.

A compilation of prospective financial information is an SSARS engagement. The report has the usual compilation report elements, including that the accountant expresses no opinion, conclusion, or assurance, and adds two statements: the forecasted results may not be achieved, and the accountant assumes no responsibility to update the report for events and circumstances occurring after its date. Because a compilation gives no assurance, the report says nothing about whether the assumptions are reasonable; that opinion would come from an examination.

```drawing
id: FIG-AUD-00638
# A compilation warns, and only an examination vouches
text: In a compilation report: Results may not be achieved; No duty to update the report; No assurance. Only after an examination: Assumptions are reasonable.
buckets
- In a compilation report
  - __Results may not be achieved__
  - No duty to update the report
  - No assurance
- Only after an examination
  - Assumptions are reasonable
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01142">

Bear Co. engages its CPA to compile a projection for Kodiak Bank that assumes an acquisition Bear's board has not approved. Management summarizes the significant assumptions but refuses to identify the acquisition as hypothetical or to describe the limitations on the projection's usefulness. What should the CPA do?

- Issue the compilation report, since a compilation gives no assurance
  > Giving no assurance does not relax the presentation requirements. The SSARSs bar a compilation report on a projection that lacks these items.
- [o] Decline to issue a compilation report on the projection
  > No compilation report may be issued on a projection that leaves out either the identification of the hypothetical assumptions or a description of the limitations on its usefulness.
- Issue the report with a paragraph describing the missing items
  > A separate paragraph is how a compilation report discloses a departure in historical statements. For a projection, these items are required before any report can be issued.
- Issue the report but restrict its use to Kodiak Bank
  > A projection is already for limited use. Restricting the report does not supply the hypothetical assumption or the limitations that users need.

A compilation of prospective financial information is an SSARS engagement. Users cannot understand a projection without knowing which assumptions are hypothetical and how its usefulness is limited, so the SSARSs do not allow a compilation report on a projection that leaves out either item. The same is true of any forecast or projection that leaves out the summary of significant assumptions. Bear's draft has the summary but not the other two items, so the CPA does not issue a report unless management adds them. A paragraph in the report or a restriction on its use cannot fix a presentation that lacks information users need.

```drawing
id: FIG-AUD-00639
# Two missing pieces stop the report
text: A table. Summary of significant assumptions: Yes. The acquisition named as hypothetical: No. Limits on its usefulness: No. Compilation report: None.
table A projection must have | Bear's draft
- Summary of significant assumptions | Yes
- The acquisition named as hypothetical | __=yellow No__
- Limits on its usefulness | __=yellow No__
- (total) Compilation report | None
```

</MultipleChoice>

---

## Pro Forma Financial Information {/* #pro-forma-financial-information */}

<Picture name="two-offices" />

**Pro forma financial information** shows the effects of a transaction, such as an acquisition or divestiture, on historical financial statements as if the transaction had occurred at an earlier date. Under the SSAEs, a practitioner may **examine** or **review** pro forma information. The historical statements it is built on must have been **audited or reviewed**, and the assurance on the pro forma information cannot exceed the assurance on the historical statements: an examination of pro forma information requires audited historical statements. For a business combination, the test applies to each significant constituent part, and the lowest level of assurance among them sets the limit: if the acquirer's statements were audited but a significant acquired company's were only reviewed, the pro forma information can be reviewed but not examined. An accountant can also compile pro forma information, but that is an SSARS engagement, not an attestation engagement.

**Example:** Cub Entertainment acquires a smaller media company and prepares pro forma statements showing combined operations as if the acquisition had occurred at the beginning of the year. Because Cub's historical statements were reviewed, not audited, the CPA can review the pro forma information but cannot examine it.

```drawing
id: FIG-AUD-00412
# The weakest historical statements set the limit
text: Two questions about the historical statements of every significant part of the combined company. Were all of them audited? If so, the CPA can examine or review the pro forma information. Were all of them at least reviewed? If so, the CPA can only review it. If not, the CPA can do neither.
slide: aud/15.5/asif/3
fork
- Were they all audited? | Yes > Examine or review
- Were they all at least reviewed? | Yes > __Review only__, as in Cub's case
- (end) Neither one
```

<MultipleChoice id="MCQ-AUD-01143">

Bear Co. prepares pro forma financial information as if it had acquired Polar Inc., a significant business, on January 1, Year 2. Bear's Year 2 statements were audited, but Polar's were only reviewed. What is the highest level of assurance the CPA may provide?

- A compilation, since Polar's statements were not audited
  > Reviewed statements support more than a compilation, which gives no assurance at all. Compiling pro forma information is also an SSARS engagement, not an attestation engagement.
- An examination, supported by Bear's audited statements
  > For a business combination, the assurance test applies to each significant constituent part. Looking only at the acquirer's audited statements overlooks Polar's.
- None until Polar's statements are audited
  > Reviewed historical statements support a review of pro forma information. An audit of every part is needed only for an examination.
- [o] A review, limited by Polar's reviewed statements
  > The lowest level of assurance among the significant constituent parts sets the limit. Polar's statements were only reviewed, so the pro forma information can be reviewed but not examined.

Under the SSAEs, a practitioner may examine or review pro forma financial information, but the assurance on it cannot exceed the assurance on the historical statements it is built on. For a business combination, each significant constituent part is tested, and the lowest level of assurance among them sets the limit. Bear's statements were audited, but Polar's were only reviewed, so the CPA may review the pro forma information but may not examine it. A compilation of pro forma information is possible too, under the SSARSs, and it gives no assurance.

```drawing
id: FIG-AUD-00640
# The weaker of the two sets of statements sets the limit
text: A table. Bear: audited: An examination or a review. Polar: reviewed: A review. The two together: A review.
table Historical statements | They support
- Bear: audited | An examination or a review
- Polar: reviewed | A review
- (total) The two together | __A review__
```

</MultipleChoice>

### What the Pro Forma Report Covers {/* #what-the-pro-forma-report-covers */}

The practitioner does not re-examine the historical amounts that pro forma information starts from; those were already audited or reviewed. The report focuses on what management adds: its assumptions about the transaction and the adjustments built from them. An examination opinion addresses three things:

1. Whether management's **assumptions** provide a reasonable basis for presenting the significant effects directly attributable to the transaction
2. Whether the related **pro forma adjustments** give appropriate effect to those assumptions
3. Whether the **pro forma column** reflects the proper application of those adjustments to the historical amounts

A review gives a negative-form conclusion on the same three matters. The report also explains that pro forma information shows what the significant effects might have been had the transaction occurred earlier, and that it is **not necessarily indicative** of the results that would have been attained, so readers do not take it for a prediction or a restatement.

<Picture name="banker" />

**Example:** Grizzly Inc. acquires a smaller company and presents a pro forma income statement as if the acquisition had occurred at the start of the year. Management assumes, among other things, that the \$1,000,000 loan used to pay for the acquisition would have carried 6% interest for the full year. The practitioner considers whether that assumption is a reasonable basis, checks that the adjustment adds \$60,000 of interest expense, and checks that the pro forma column adds the adjustment to the historical amounts correctly. The opinion does not say whether Grizzly's historical statements are fairly presented; the audit report on them does that.

<MultipleChoice id="MCQ-AUD-01144">

A CPA examines Bear Co.'s pro forma income as if it had sold a division on January 1, Year 2. Management's assumptions are reasonable, and the adjustments correctly remove \$2,000,000 of revenue, \$1,500,000 of expenses, and \$100,000 of interest expense. Audited pretax income of \$3,000,000 becomes \$2,400,000 in the pro forma column. Which part of the opinion does this affect?

- Whether the historical statements are presented fairly under GAAP
  > The pro forma opinion does not cover the historical statements, which were audited separately. The historical \$3,000,000 is not in question.
- Whether management's assumptions provide a reasonable basis
  > The practitioner found the assumptions reasonable. The problem arises after the assumptions and the adjustments are set.
- Whether the adjustments give appropriate effect to the assumptions
  > The adjustments column correctly removes the division's \$500,000 of income and the \$100,000 of interest expense. The error comes in combining the adjustments with the historical amounts.
- [o] Whether the pro forma column applies the adjustments properly
  > Historical income of \$3,000,000, less the division's \$500,000 of income, plus the \$100,000 of interest removed, is \$2,600,000. The column shows \$2,400,000 because it subtracts the interest instead of adding it back.

An examination opinion on pro forma financial information covers three matters: whether management's assumptions provide a reasonable basis for presenting the significant effects directly attributable to the transaction, whether the pro forma adjustments give appropriate effect to those assumptions, and whether the pro forma column reflects the proper application of those adjustments to the historical amounts. Removing the division takes away \$2,000,000 - \$1,500,000 = \$500,000 of income, and removing the interest expense adds \$100,000, so pro forma income before taxes should be \$3,000,000 - \$500,000 + \$100,000 = \$2,600,000. The column shows \$2,400,000 (\$3,000,000 - \$500,000 - \$100,000), so the adjustments were applied improperly, and that is the part of the opinion affected.

```drawing
id: FIG-AUD-00641
# The saved interest went the wrong way
text: A table. Audited pretax income, Should be: $3,000,000; Pro forma column: $3,000,000. Income of the division, Should be: (500,000); Pro forma column: (500,000). Interest no longer paid, Should be: 100,000; Pro forma column: (100,000). Pro forma income, Should be: $2,600,000; Pro forma column: $2,400,000.
table | Should be | Pro forma column
- Audited pretax income | $3,000,000 | $3,000,000
- Income of the division | (500,000) | (500,000)
- Interest no longer paid | 100,000 | __=yellow (100,000)__
- (total) Pro forma income | $2,600,000 | $2,400,000
[phone]
table | Should be | Column
- Audited | $3,000,000 | $3,000,000
- Division | (500,000) | (500,000)
- Interest | 100,000 | __=yellow (100,000)__
- (total) Pro forma | $2,600,000 | $2,400,000
```

</MultipleChoice>

---

## Compliance Attestation {/* #compliance-attestation */}

Under the **SSAEs**, a practitioner may **examine** an entity's compliance with specified requirements (laws, regulations, contracts, or grants) or perform **agreed-upon procedures** on compliance or on internal control over compliance. A review is not available. The [Reporting on Compliance](./reporting-on-compliance.md) chapter covers these engagements and their reports in detail.

---

## Using the Work of Other Practitioners {/* #using-the-work-of-other-practitioners */}

Some attestation engagements involve more than one firm. The AICPA's attestation standards, aligned with the quality management standards, replaced the old term "other practitioner" with two terms. A **participating practitioner** performs work on the engagement as a member of the engagement team, under the engagement partner's direction and supervision. A **referred-to practitioner** reports on part of the subject matter and is not on the engagement team; the practitioner's report may refer to that work. These definitions apply to attestation engagements beginning on or after December 15, 2025.

<MultipleChoice id="MCQ-AUD-01145">

In examining Bear Co.'s emissions, Honeycomb & Hollow LLP directs staff of Thicket & Den LLP and refers to a separate report on a subsidiary by Birch & Burrow CPAs, which is not on the engagement team. Under the AICPA attestation standards, what are Thicket & Den and Birch & Burrow, respectively?

- Participating practitioner; participating practitioner
  > Birch & Burrow is not on the engagement team and reports on its part separately. Doing work on part of the subject matter does not by itself make a firm a participating practitioner.
- Referred-to practitioner; participating practitioner
  > This reverses the terms. The firm working under the engagement partner's direction is the participating practitioner; the firm whose report is referred to is the referred-to practitioner.
- [o] Participating practitioner; referred-to practitioner
  > Thicket & Den works as part of the engagement team under the engagement partner's direction and supervision, and Birch & Burrow reports on part of the subject matter outside the team.
- Referred-to practitioner; referred-to practitioner
  > Thicket & Den issues no report of its own and works under Honeycomb & Hollow's supervision, so there is nothing to refer to. It is part of the engagement team.

The AICPA attestation standards replaced the old term "other practitioner" with two terms. A participating practitioner performs work on the engagement as a member of the engagement team, under the engagement partner's direction and supervision, as Thicket & Den does. A referred-to practitioner reports on part of the subject matter, is not on the engagement team, and may be referred to in the practitioner's report, as Birch & Burrow is.

```drawing
id: FIG-AUD-00642
# One firm is on the team, and the other is only referred to
text: Honeycomb & Hollow: Thicket & Den: On the team, supervised: participating; Birch & Burrow: Own report, not on the team: referred-to.
tree
- Honeycomb & Hollow
  - Thicket & Den ;; On the team, supervised: __participating__
  - Birch & Burrow ;; Own report, not on the team: __referred-to__
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Engagement | Assurance | Report Expression | Key Point |
|---|---|---|---|
| **Examination** | Reasonable | Opinion | Assertion-based or direct (responsible party still acknowledges responsibility for underlying subject matter) |
| **Review** | Limited | Conclusion (negative assurance) | Assertion-based only; report includes informative summary of work performed; allows qualified or adverse conclusion; not allowed for prospective information, internal control, or compliance |
| **Agreed-upon procedures** | None | Procedures and findings | Engaging party acknowledges the procedures are appropriate; use may be restricted |
| **Forecast** | Examination, compilation, or AUP | Varies | General use; no review |
| **Projection** | Examination, compilation, or AUP | Varies | Limited use; no review |
| **Pro forma** | Examination or review | Varies | Historical statements must be audited (for an examination) or reviewed |
| **Compliance** | Examination or AUP | Varies | No review |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-01146">

Kodiak Partners processes payroll for hundreds of employers. The auditors of those employers need a report on the design and operating effectiveness of Kodiak's controls that are relevant to their clients' financial reporting, and they want an opinion, not just findings. Kodiak's management will provide a written assertion. Which of the following engagements should Kodiak request?

- A SOC 2 examination against the trust services criteria
  > A SOC 2 report covers controls relevant to security, availability, processing integrity, confidentiality, or privacy, measured against the trust services criteria. User auditors need controls relevant to financial reporting.
- [o] A SOC 1 examination of its controls
  > A SOC 1 engagement is an examination of a service organization's controls relevant to user entities' internal control over financial reporting, and it ends in an opinion.
- A review of its controls
  > The SSAEs do not permit a review of internal control, and a review would give only limited assurance.
- Agreed-upon procedures on its controls
  > An agreed-upon procedures report presents findings with no opinion, and the user auditors want an opinion.

Controls at a service organization that matter to user entities' financial reporting are reported on in a SOC 1 engagement, an examination under the SSAEs that gives reasonable assurance and ends in an opinion on the description of the system and on the design and operating effectiveness of the controls. A SOC 2 engagement measures controls against the trust services criteria instead. The SSAEs do not permit a review of internal control, and agreed-upon procedures give findings rather than an opinion.

```drawing
id: FIG-AUD-00643
# Three needs lead to one engagement
text: Questions in order. Is it about clients' financial reporting? If no: SOC 2, on the trust services criteria. Is an opinion needed, not just findings? If no: Agreed-upon procedures. At the end: A SOC 1 examination.
fork
- Is it about clients' financial reporting? | No > SOC 2, on the trust services criteria
- Is an opinion needed, not just findings? | No > Agreed-upon procedures
- (end) A SOC 1 examination
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01147">

In an examination of Grizzly Inc.'s schedule of royalties receivable, one licensee withholds its sales records, and no other procedures can provide the evidence. How should the CPA report if the possible effects are material but not pervasive, and if material and pervasive, respectively?

- [o] Qualified opinion; disclaimer of opinion
  > A scope limitation is a lack of evidence, so it leads to a qualified opinion when the possible effects are material but not pervasive and to a disclaimer of opinion when they are pervasive.
- Qualified opinion; adverse opinion
  > An adverse opinion answers a material and pervasive misstatement that the practitioner has found. When evidence is missing, the practitioner cannot tell whether the schedule is misstated, so a pervasive limitation leads to a disclaimer.
- Adverse opinion; disclaimer of opinion
  > An adverse opinion requires a known misstatement. A scope limitation whose possible effects are material but not pervasive leads to a qualified opinion.
- Unmodified opinion with emphasis; qualified opinion
  > An emphasis paragraph cannot make up for missing evidence, and this choice treats each case one step too leniently. A pervasive limitation calls for a disclaimer.

An examination follows the same logic as an audit. A material misstatement that the practitioner finds leads to a qualified opinion, or to an adverse opinion if it is pervasive. A scope limitation, where the practitioner cannot obtain sufficient appropriate evidence, leads to a qualified opinion if the possible effects are material but not pervasive and to a disclaimer of opinion if they are pervasive. The missing licensee records are a scope limitation, so the answers are a qualified opinion and a disclaimer of opinion.

```drawing
id: FIG-AUD-00644
# Missing records are not the same as wrong amounts
text: A table. Evidence is missing, Not pervasive: Qualified; Pervasive: Disclaimer. Amounts are wrong, Not pervasive: Qualified; Pervasive: Adverse. Here, one licensee withholds its records, so evidence is missing.
table | Not pervasive | Pervasive
- Evidence is missing | __Qualified__ | __Disclaimer__
- Amounts are wrong | Qualified | Adverse
small Here, one licensee withholds its records, so evidence is missing.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01148">

Polar Inc. engages a CPA who is independent of it to review its statement of greenhouse gas emissions for Year 2, measured against a published emissions protocol. Polar's lenders accept limited assurance, and the review finds no problems. Which of the following statements should the CPA's review report include?

- Our review was designed to obtain reasonable assurance about the statement
  > Reasonable assurance is the aim of an examination. A review aims for limited assurance, mainly through inquiry and analytical procedures.
- We were not required to be independent of Polar for this review
  > Independence is required in every review, and the report states that the practitioner is required to be independent.
- [o] A review is substantially less in extent than an examination
  > The review report states that a review is substantially less in extent than an examination and that no opinion is expressed, includes an informative summary of the work performed, and gives a negative-form conclusion.
- Our procedures and findings are listed below, with no conclusion
  > Procedures and findings with no conclusion make up an agreed-upon procedures report. A review report ends with a conclusion.

A review under the SSAEs gives limited assurance, mainly through inquiry and analytical procedures. Its report follows the examination report's structure, but it includes an informative summary of the work performed as a basis for the conclusion, states that a review is substantially less in extent than an examination and that no opinion is expressed, and ends with a negative-form conclusion: the practitioner is not aware of any material modifications that should be made to the statement for it to be in accordance with the criteria. Like an examination report, it has a title with the word "independent" and states that the practitioner is required to be independent. Emissions can be reviewed because they are not prospective information, internal control, or compliance.

```drawing
id: FIG-AUD-00645
# What a review report adds to an examination report
text: A table. Independence required, Examination: Yes; Review: Yes. "Substantially less in extent", Examination: No; Review: Yes. Summary of the work performed, Examination: No; Review: Yes. Ends in, Examination: An opinion; Review: A conclusion.
table | Examination | Review
- Independence required | Yes | Yes
- "Substantially less in extent" | No | __Yes__
- Summary of the work performed | No | Yes
- Ends in | An opinion | A conclusion
[phone]
table | Examination | Review
- Independence required | Yes | Yes
- "Less in extent" | No | __Yes__
- Ends in | Opinion | Conclusion
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01149">

Kodiak Bank engages a CPA to perform agreed-upon procedures on Panda Industries' inventory records and acknowledges that the procedures suit its purpose. The CPA sees no need to restrict the report, which Panda's other lenders want to read. Which of the following is true of the report?

- Its use must be restricted to Kodiak Bank, the engaging party
  > An agreed-upon procedures report is not automatically restricted to the engaging party. It includes a restricted-use alert only when the practitioner decides one is needed.
- [o] It may be issued without an alert restricting its use
  > An agreed-upon procedures report is not automatically restricted. The practitioner adds an alert only when it decides one is needed, so this report may go to Panda's other lenders.
- It must include an opinion so other lenders can rely on it
  > An agreed-upon procedures report gives no opinion or conclusion, whoever reads it. Each reader draws its own conclusions from the findings.
- It must be restricted to Kodiak Bank and Panda, the parties named in it
  > Naming the engaging party and the responsible party in the report does not restrict its use. Restriction depends on the practitioner's judgment.

Under the AICPA attestation standards, an agreed-upon procedures report includes an alert restricting its use only when the practitioner decides one is needed. Because the CPA sees no need here, the report can be issued without the alert, and Panda's other lenders may read it. The report still states that it may not be suitable for any other purpose and that users are responsible for deciding whether the procedures meet their needs, and it presents procedures and findings, not an opinion or a conclusion.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01150">

Panda Industries engages a CPA who is independent of it to examine its financial forecast for the next two years, which it plans to include in a public offering document. The forecast assumes 6% annual sales growth under current market conditions, and its presentation follows the AICPA guidelines. Which of the following statements belongs in the CPA's examination report?

- [o] The assumptions provide a reasonable basis for the forecast
  > The opinion in an examination of a forecast states whether it is presented in conformity with the AICPA guidelines and whether the underlying assumptions provide a reasonable basis for it.
- The forecast is presented fairly in accordance with GAAP
  > GAAP governs historical statements. A forecast is measured against the AICPA's presentation guidelines and the reasonableness of its assumptions.
- The forecasted results will be achieved in all material respects
  > No practitioner can promise future results. The report warns that actual results will usually differ from the forecast and that the differences may be material.
- Use of this report is restricted to parties negotiating with Panda
  > Restriction to parties negotiating directly with the responsible party applies to a projection. A forecast is suitable for general use, including an offering.

An examination of prospective financial information under the SSAEs ends in an opinion on two things: whether the forecast is presented in conformity with the AICPA's presentation guidelines, and whether the underlying assumptions provide a reasonable basis for management's forecast. The report also warns that there will usually be differences between forecasted and actual results, and that they may be material. A forecast reflects the conditions management expects and the course of action it expects to take, so it is suitable for general use, including an offering document. Only a projection is limited to the responsible party and parties negotiating directly with it.

```drawing
id: FIG-AUD-00646
# The opinion is on the forecast, not on the future
text: The opinion covers: AICPA presentation guidelines; A reasonable basis. The opinion does not cover: Whether 6% growth will happen.
buckets
- The opinion covers
  - AICPA presentation guidelines
  - __A reasonable basis__
- The opinion does not cover
  - Whether 6% growth // will happen
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01151">

Kodiak Bank wants a CPA's examination, review, or agreed-upon procedures report on Panda Industries' compliance with its loan covenants. The bank offers to engage a CPA who serves on Panda's board of directors. What should the CPA do?

- Perform an examination and disclose the lack of independence in the report
  > Disclosing a lack of independence is allowed only in a compilation of financial statements under SSARSs. An examination requires independence, and disclosure does not cure its absence.
- Perform a review, since it provides only limited assurance
  > A review requires independence too, and the SSAEs do not permit a review of compliance with specified requirements in any case.
- Perform agreed-upon procedures, with Kodiak Bank as the engaging party
  > Having Kodiak Bank engage the CPA does not help. The modified independence rules for agreed-upon procedures require independence of the responsible party, and Panda is responsible for complying with the covenants.
- [o] Decline, because each of these engagements requires independence
  > Every examination, review, and agreed-upon procedures engagement requires independence, and in each the CPA would have to be independent of Panda. Serving on Panda's board rules that out.

The practitioner must be independent in every examination, review, and agreed-upon procedures engagement, and a CPA who serves on a client's board of directors is not independent of it. An examination of compliance under the SSAEs is therefore out. Agreed-upon procedures use modified independence rules that look only to the responsible party, but Panda is the responsible party whoever engages the CPA. A review of compliance is not available at all. Only a compilation of financial statements under SSARSs lets a CPA who is not independent proceed by disclosing that fact.

```drawing
id: FIG-AUD-00647
# No door is open to a CPA on Panda's board
text: A table. Examination, Ever available?: Yes; To this CPA?: No. Review, Ever available?: No; To this CPA?: No. Agreed-upon procedures, Ever available?: Yes; To this CPA?: No.
table Report on compliance | Ever available? | To this CPA?
- Examination | Yes | No
- Review | No | No
- Agreed-upon procedures | Yes | No
[phone]
table On compliance | Exists? | For this CPA?
- Examination | Yes | No
- Review | No | No
- Agreed-upon procedures | Yes | No
```

</MultipleChoice>
