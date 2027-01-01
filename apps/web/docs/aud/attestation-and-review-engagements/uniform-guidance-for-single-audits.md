---
uid: aud-uniform-guidance-for-single-audits
description: "Single audits under the Uniform Guidance: the threshold, the SEFA, major programs, findings, and reports. Free AUD chapter with practice questions."
---

# Uniform Guidance for Single Audits

<Picture name="many-auditors" />

A university or a large nonprofit may receive dozens of federal awards from different agencies. If every agency sent its own auditor, the entity would face a stream of overlapping audits. The **Single Audit Act** solves that problem by requiring one audit of the whole entity that serves every federal agency at once. The audit requirements are set by the Office of Management and Budget (OMB) in the **Uniform Guidance**. This chapter follows a single audit in the order the auditor works: deciding whether one is required, the layers of standards that apply, the schedule of federal expenditures, choosing major programs, testing compliance and internal control over compliance, and reporting. The blueprint tests when a single audit is required and how major programs are identified (Area II), the testing of federal award transactions (Area III), and the single audit reports (Area IV).

---

## Legal Background {/* #legal-background */}

The Single Audit Act was passed in 1984 and amended in 1996. The Uniform Guidance consolidated several older OMB circulars into one set of administrative, cost, and audit requirements. OMB revised the Uniform Guidance in 2024, and the revised audit requirements apply to **auditee fiscal years beginning on or after October 1, 2024**. The changes that matter most for the exam are the higher \$1,000,000 single audit threshold, the updated Type A program table, and the increase in the de minimis indirect cost rate to 15%, all covered below.

---

## When Is a Single Audit Required? {/* #when-is-a-single-audit-required */}

The Uniform Guidance audit requirements apply to non-federal entities: states, local governments, Indian tribes, institutions of higher education, and nonprofit organizations. The trigger is the total amount of federal awards the entity **expends** during its fiscal year, not the amount it is awarded or receives, and not the number of programs.

| Federal Awards Expended in the Fiscal Year | Audit Requirement |
|---|---|
| **Less than \$1,000,000** | No single audit required |
| **\$1,000,000 or more** | Single audit required (or, in limited cases, a program-specific audit) |

The \$1,000,000 threshold applies to fiscal years beginning on or after October 1, 2024. For earlier fiscal years the threshold was \$750,000, so older study materials and questions may show the lower figure.

<Picture name="soup-kitchen" />

Federal awards include awards received directly from a federal agency and awards received as a **subrecipient** through a **pass-through entity**, such as a state agency that passes federal money on to local nonprofits. Payments an entity earns as a **contractor** (a vendor selling goods or services under someone else's award) are not federal awards to it. Noncash assistance, such as donated property or food commodities, counts at fair market value when received, and a loan program counts new loans made during the year plus beginning balances of earlier loans that still carry compliance requirements. The Uniform Guidance audit requirements do not apply to for-profit entities. An entity below the threshold is exempt from federal audit requirements for that year, but its records must remain available to federal agencies, pass-through entities, and the GAO.

**Example:** Panda Community Clinic, a nonprofit, is awarded a \$2 million federal grant but spends only \$820,000 of it during its fiscal year. Because expenditures are below \$1,000,000, no single audit is required, even though the award is larger. The next year the clinic spends \$1.1 million of federal awards, and a single audit is required for that year.

```drawing
id: FIG-AUD-00428
# Only what the clinic spends counts
text: Two bars for Panda Community Clinic, with a line at the $1,000,000 threshold. This year, it spends $820,000 of its $2,000,000 grant, which is below the line, so no single audit is required. Next year, it spends $1,100,000 of federal awards, which is over the line, so a single audit is required.
slide: aud/15.9/trigger/2
stack max=2000000 This year: no single audit
- green 820000 $820,000 ;; Spent
- (hatch) 1180000 $1,180,000 ;; Awarded, and not spent yet
- (mark) 1000000 The threshold: $1,000,000
stack max=2000000 Next year: a single audit
- green 1100000 $1,100,000 ;; Spent
- (mark) 1000000 The threshold: $1,000,000
[phone]
stack max=2000000 This year
- green 820000 $820,000 ;; Spent: no single audit
- (hatch) 1180000 $1,180,000 ;; Awarded, and not spent yet
- (mark) 1000000 Threshold: $1,000,000
stack max=2000000 Next year
- green 1100000 $1,100,000 ;; Spent: a single audit
- (mark) 1000000 Threshold: $1,000,000
```

<MultipleChoice id="MCQ-AUD-01211">

Under the current Uniform Guidance, which of the following entities must have a single audit for the current fiscal year?

- [o] A nonprofit that expended \$1,200,000 of federal awards passed through by a state
  > Awards received as a subrecipient through a pass-through entity are federal awards, and \$1,200,000 of expenditures meets the \$1,000,000 threshold.
- A city that was awarded a \$3,000,000 federal grant and expended \$900,000 of it
  > The test is federal awards expended, not awarded. The city's \$900,000 of expenditures is below the \$1,000,000 threshold.
- A for-profit company that expended \$5,000,000 under federal research contracts
  > The Uniform Guidance single audit requirements apply to non-federal entities such as governments, tribes, universities, and nonprofits, not to for-profit companies.
- A nonprofit that expended \$700,000 of federal grants and earned \$500,000 as a vendor
  > Payments earned as a contractor selling goods or services are not federal awards to the vendor. Only the \$700,000 counts, which is below the threshold.

A non-federal entity (a state, local government, Indian tribe, institution of higher education, or nonprofit) that expends \$1,000,000 or more of federal awards in its fiscal year must have a single audit, or in limited cases a program-specific audit. Federal awards include those received directly from a federal agency and those received through a pass-through entity, but not payments a vendor earns under someone else's award. The test is expenditures during the year, not the size of the award. Only the nonprofit with \$1,200,000 of pass-through awards expended meets it.

```drawing
id: FIG-AUD-00725
# Only federal awards expended count toward $1,000,000
text: A table. Nonprofit, through a state, Federal awards expended: $1,200,000; Single audit?: Yes. City with a $3,000,000 award, Federal awards expended: $900,000; Single audit?: No. Nonprofit that is also a vendor, Federal awards expended: $700,000; Single audit?: No. For-profit company, Federal awards expended: $5,000,000; Single audit?: No: not covered.
table Entity | Federal awards expended | Single audit?
- Nonprofit, through a state | $1,200,000 | __Yes__
- City with a $3,000,000 award | $900,000 | No
- Nonprofit that is also a vendor | $700,000 | No
- For-profit company | $5,000,000 | No: not covered
[phone]
table Entity | Expended | Audit?
- Nonprofit, through a state | $1,200,000 | __Yes__
- City | $900,000 | No
- Nonprofit and vendor | $700,000 | No
- For-profit | $5,000,000 | No
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01212">

Bruin Community Foundation, a nongovernmental, not-for-profit entity, had the following federal activity in its current fiscal year:

| Item | Amount |
|---|---:|
| Expenditures under grants received directly from federal agencies | \$420,000 |
| Expenditures under a federal grant passed through by the state | 260,000 |
| Federal food commodities received, at fair market value when received | 150,000 |
| New loans made under a federal loan program | 100,000 |
| Beginning balance of earlier loans under that program that still carry compliance requirements | 300,000 |
| Unspent balance of a federal grant awarded late in the year | 500,000 |
| Fees earned as a vendor of training services under a city's federal award | 180,000 |

What amount of federal awards expended should Bruin use to determine whether it needs a single audit?

- \$930,000
  > This counts only the new loans. A loan program also counts the beginning balances of earlier loans that still carry compliance requirements.
- [o] \$1,230,000
  > Direct grants (\$420,000), the pass-through grant (\$260,000), the commodities at fair market value (\$150,000), the new loans (\$100,000), and the beginning balance of loans with continuing compliance requirements (\$300,000).
- \$1,410,000
  > This adds the \$180,000 of vendor fees. Payments earned as a contractor selling goods or services under someone else's award are not federal awards to the vendor.
- \$1,730,000
  > This adds the \$500,000 that has not been spent. The test is federal awards expended during the year, not the amount awarded.

Federal awards expended include awards received directly from federal agencies and through pass-through entities, noncash assistance at fair market value when received, and, for a loan program, new loans made during the year plus beginning balances of earlier loans that still carry compliance requirements. Payments earned as a contractor are not federal awards, and unspent awards are not expended. \$420,000 + \$260,000 + \$150,000 + \$100,000 + \$300,000 = \$1,230,000, which meets the \$1,000,000 threshold, so Bruin needs a single audit.

```drawing
id: FIG-AUD-00726
# Five of the seven items are federal awards expended
text: A running total: Direct grants, $420,000; through the state, plus $260,000; food, plus $150,000; new loans, plus $100,000; earlier loans, plus $300,000; expended, $1,230,000. Left out: the $500,000 not spent yet and the $180,000 of vendor fees.
bridge h=360 $
- (start) Direct // grants | 420000
- Through // the state | +260000
- Food | +150000
- New // loans | +100000
- Earlier // loans | +300000
- (total) Expended | 1230000
small Left out: the $500,000 not spent yet and the $180,000 of vendor fees.
[phone]
table | Amount
- Direct grants | $420,000
- Through the state | 260,000
- Food | 150,000
- New loans | 100,000
- Earlier loans | 300,000
- (total) Expended | $1,230,000
small Left out: the $500,000 not spent yet and the $180,000 of vendor fees.
```

</MultipleChoice>

### Subrecipients and Contractors {/* #subrecipients-and-contractors */}

When a non-federal entity passes part of a federal award to another organization, the money is a federal award to that organization only if it is a **subrecipient**, not a **contractor**. The pass-through entity decides which it is, using judgment: the substance of the relationship matters more than the form of the agreement, and no single characteristic settles it.

| Subrecipient | Contractor |
|---|---|
| Determines who is eligible for the program's assistance | Provides goods or services within its normal business operations |
| Has its performance measured against the program's objectives | Provides similar goods or services to many different purchasers |
| Makes programmatic decisions | Normally operates in a competitive environment |
| Must follow the program's compliance requirements and carries out its public purpose | Provides goods or services ancillary to the program and is not subject to its compliance requirements |

<Picture name="handshake" />

The classification matters on both sides. A subrecipient counts what it spends from the subaward as federal awards expended, toward its own \$1,000,000 threshold; a contractor counts nothing, because what it earns is payment for goods or services. The pass-through entity counts **both** kinds of payment as its own federal awards expended: disbursing funds to a subrecipient is an expenditure of the award, just as paying a contractor is. One organization can be a subrecipient under one agreement and a contractor under another.

**Example:** Bear County, a county, spends a federal job training grant. It pays \$400,000 to Bruin Community Foundation, which selects the trainees, designs the courses, and must follow the program's rules, and \$90,000 to Polar Inc., which sells the same scheduling software to many governments. Bruin is a subrecipient and counts the \$400,000 toward its own threshold; Polar is a contractor and counts nothing. Bear County counts both payments, along with what it spends directly.

```drawing
id: FIG-AUD-00429
# The same grant pays a subrecipient and a contractor
text: Bear County makes two payments from its job training grant. Bruin Community Foundation gets $400,000 to select the trainees and design the courses, so it is a subrecipient, and it counts the money toward its own $1,000,000 threshold. Polar Inc. gets $90,000 for software that it sells to many governments, so it is a contractor and has no federal award to count. Bear County counts both payments.
slide: aud/15.9/trigger/4
buckets h=200
- ![workshop] $400,000 to Bruin Community Foundation
  - It selects the trainees and designs the courses
  - __A subrecipient__: this counts toward its own threshold
- ![software-box] $90,000 to Polar Inc.
  - It sells the same software to many governments
  - __A contractor__: no federal award to count
text Bear County counts both payments
```

<MultipleChoice id="MCQ-AUD-01213">

Grizzly County, a county, spends a federal housing grant partly through four outside organizations. Which of the following is most likely a subrecipient, so that the money it receives is a federal award to it?

- An accounting firm that bid against others to process the program's payroll
  > Winning the work in a competition and providing a service the firm sells to many clients are characteristics of a contractor.
- A builder that repairs homes at its usual rates for many public and private customers
  > Providing goods or services within normal business operations, to many purchasers, marks a contractor, even when the work helps the program.
- A software company that licenses its case-tracking system to many counties
  > Selling the same product to many purchasers in a competitive market makes the company a contractor. Its fees are not federal awards to it.
- [o] A nonprofit that decides which families qualify for rental assistance
  > Determining who is eligible and making programmatic decisions under the program's rules are characteristics of a subrecipient, which counts its share as federal awards expended.

The Uniform Guidance distinguishes subrecipients from contractors by the substance of the relationship. A subrecipient carries out part of the program: it determines eligibility, has its performance measured against the program's objectives, makes programmatic decisions, and must follow the program's compliance requirements. A contractor provides goods or services in its normal business, to many purchasers, in a competitive market, and is not subject to the program's requirements. Only the nonprofit that decides which families qualify fits the first description.

```drawing
id: FIG-AUD-00727
# Three sell a service, and one runs part of the program
text: A table. Accounting firm, What it does: Processes the payroll; Role: Contractor. Builder, What it does: Repairs homes at its usual rates; Role: Contractor. Software company, What it does: Licenses its system; Role: Contractor. Nonprofit, What it does: Decides which families qualify; Role: Subrecipient.
table Organization | What it does | Role
- Accounting firm | Processes the payroll | Contractor
- Builder | Repairs homes at its usual rates | Contractor
- Software company | Licenses its system | Contractor
- (hl) Nonprofit | Decides which families qualify | Subrecipient
[phone]
table What it does | Role
- Processes payroll | Contractor
- Repairs homes | Contractor
- Licenses software | Contractor
- (hl) Picks the families | Subrecipient
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01214">

Bear County, a county, received a \$1,500,000 federal grant for a job training program. During the current fiscal year, it spent the following from the grant:

| Item | Amount |
|---|---:|
| Salaries of county staff who run the program | \$450,000 |
| Payments to Polar Inc. for scheduling software that Polar sells to many governments | 150,000 |
| Disbursements to Bruin Community Foundation, a subrecipient that selects the trainees | 500,000 |

The remaining \$400,000 of the grant was unspent at year-end. What amount of federal awards expended should Bear County count for this grant?

- \$600,000
  > This leaves out the disbursements to Bruin. They also count for Bruin as a subrecipient, but disbursing funds to a subrecipient is an expenditure of the award for Bear County too.
- \$950,000
  > This leaves out the payments to Polar. A contractor does not count what it earns as a federal award, but the pass-through entity's payments for goods and services are expenditures of its award.
- [o] \$1,100,000
  > Bear County counts its own program costs (\$450,000), its payments to the contractor (\$150,000), and its disbursements to the subrecipient (\$500,000).
- \$1,500,000
  > This counts the whole grant. The \$400,000 not spent by year-end is not an expenditure; the test is federal awards expended.

A pass-through entity's federal awards expended include its own program costs, its payments to contractors for goods and services used in the program, and its disbursements to subrecipients: \$450,000 + \$150,000 + \$500,000 = \$1,100,000. The classification of Polar and Bruin decides what they count: Bruin counts the \$500,000 as federal awards it expends, while Polar counts nothing. The unspent \$400,000 is not expended.

```drawing
id: FIG-AUD-00728
# The county counts all it spent, whoever received it
text: A bar. The $1,500,000 grant: $450,000 (county staff), $150,000 (Polar), $500,000 (Bruin) and $400,000 (unspent). Expended: $1,100,000.
stack max=1500000 The $1,500,000 grant
- green 450000 $450,000 ;; County staff
- green 150000 $150,000 ;; Polar
- green 500000 $500,000 ;; Bruin
- (hatch) 400000 $400,000 ;; Unspent
small Expended: $1,100,000
```

</MultipleChoice>

### Program-Specific Audits {/* #program-specific-audits */}

The table above allows a program-specific audit "in limited cases." The case is an auditee that expends federal awards under **only one federal program**. It may elect a program-specific audit instead of a single audit, but only if the program's statutes, regulations, and award terms **do not require a financial statement audit** of the auditee. Research and development is stricter: a program-specific audit of R&D is allowed only if all of the auditee's R&D awards come from the same federal agency (or the same agency and the same pass-through entity) and that agency or pass-through entity approves it in advance.

<Picture name="class-supplies" />

A program-specific audit is narrower than a single audit. The auditor does not audit the entity's financial statements or select major programs. It reports on the one program: the program's financial statements (at a minimum, a schedule of its expenditures), internal control over the program, and compliance with the program's requirements.

**Example:** Cub Arts Council expends \$1,300,000 under one federal arts education program, and its grant agreement does not require a financial statement audit, so it may elect a program-specific audit. Had the council also spent \$50,000 under a second federal program, it would need a single audit, because the election requires a single program.

<MultipleChoice id="MCQ-AUD-01215">

Each of the following non-federal entities expended \$1,300,000 of federal awards in its current fiscal year. Which of the following may elect a program-specific audit instead of a single audit?

- [o] A nonprofit whose awards all come from one program that requires no financial statement audit
  > The nonprofit expends awards under only one federal program, and the program does not require a financial statement audit, which are the two conditions for the election.
- A nonprofit whose awards come from two programs, neither of which requires a financial statement audit
  > The election is available only to an auditee that expends awards under one federal program. Expending awards under two programs calls for a single audit.
- A nonprofit whose awards all come from one program that requires a financial statement audit
  > When the program's statutes, regulations, or award terms require a financial statement audit, the auditee cannot elect a program-specific audit.
- A university whose awards are research and development grants from three agencies, with no advance approval
  > A program-specific audit of R&D requires that all of the R&D awards come from the same federal agency and that the agency approve it in advance.

An auditee that expends \$1,000,000 or more of federal awards normally has a single audit. It may elect a program-specific audit only if it expends awards under one federal program and that program's statutes, regulations, and award terms do not require a financial statement audit. R&D carries a further condition: all the awards must come from the same agency (or the same agency and pass-through entity), which must approve the election in advance. Only the first nonprofit meets every condition.

```drawing
id: FIG-AUD-00729
# What it takes to elect a program-specific audit
text: Questions in order. Do all the awards come from one program? If no: Single audit. Is there no requirement for a financial statement audit? If no: Single audit. For research and development: one agency, and its approval? If no: Single audit. At the end: It may elect one.
fork
- Do all the awards come from one program? | No > Single audit
- Is there no requirement for a financial statement audit? | No > Single audit
- For research and development: one agency, and its approval? | No > Single audit
- (end) __It may elect one__
```

</MultipleChoice>

---

## Layers of Standards {/* #layers-of-standards */}

A single audit stacks three sets of requirements:

1. **GAAS** (the AICPA's auditing standards) for both the financial statement audit and the compliance audit
2. **Government Auditing Standards** (the Yellow Book), which add ethics, competence, quality management, and the GAGAS reports on internal control and compliance
3. The **Uniform Guidance**, which adds major program determination, compliance testing of each major program, the schedule of expenditures of federal awards, and the schedule of findings and questioned costs

All three apply at the same time. GAAS is the foundation, the Yellow Book sits on top of it, and the Uniform Guidance adds the federal program layer.

```drawing
id: FIG-AUD-00430
# A single audit rests on three layers of rules
text: Three layers, one on top of the other. At the bottom is GAAS, from the AICPA: the opinion on the statements and the compliance audit rules. On it sits the Yellow Book, from the GAO: ethics, competence, quality management, and the GAGAS reports. On top is the Uniform Guidance, from the OMB: major programs, the SEFA, and the schedule of findings and questioned costs.
slide: aud/15.8/layers/3
svg h=442
<g><rect x="300" y="0" width="1380" height="142" fill="var(--track)" /><picture name="government" x="378" y="129" width="116" height="116" /><text x="470" y="60" font-weight="500">The Uniform Guidance, from the OMB</text><text class="ax" x="470" y="108">Major programs, the SEFA, and the schedule of findings</text></g>
<g><rect x="150" y="150" width="1530" height="142" fill="var(--track)" /><picture name="yellow-book" x="228" y="279" width="116" height="116" /><text x="470" y="210" font-weight="500">The Yellow Book, from the GAO</text><text class="ax" x="470" y="258">Ethics, competence, quality management, and the GAGAS reports</text></g>
<g><rect x="0" y="300" width="1680" height="142" fill="var(--track)" /><picture name="audit" x="78" y="429" width="116" height="116" /><text x="470" y="360" font-weight="500">GAAS, from the AICPA</text><text class="ax" x="470" y="408">The opinion on the statements, and the compliance audit rules</text></g>
[phone]
svg h=602 w=760
<g><rect x="0" y="0" width="760" height="194" fill="var(--track)" /><picture name="government" x="82" y="159" width="124" height="124" /><text x="172" y="54" font-weight="500">The Uniform Guidance (OMB)</text><text class="ax" x="172" y="102">Major programs, the SEFA,</text><text class="ax" x="172" y="150">and the schedule of findings</text></g>
<g><rect x="0" y="204" width="760" height="194" fill="var(--track)" /><picture name="yellow-book" x="82" y="363" width="124" height="124" /><text x="172" y="258" font-weight="500">The Yellow Book (GAO)</text><text class="ax" x="172" y="306">Ethics, competence, quality</text><text class="ax" x="172" y="354">management, GAGAS reports</text></g>
<g><rect x="0" y="408" width="760" height="194" fill="var(--track)" /><picture name="audit" x="82" y="567" width="124" height="124" /><text x="172" y="462" font-weight="500">GAAS (AICPA)</text><text class="ax" x="172" y="510">The opinion on the statements,</text><text class="ax" x="172" y="558">and the compliance audit rules</text></g>
```

<MultipleChoice id="MCQ-AUD-01216">

Honeycomb & Hollow LLP performs a single audit of Grizzly County, a county. Which of the following requirements comes from the Uniform Guidance, rather than from GAAS or Government Auditing Standards?

- [o] A risk-based determination of the major programs to test
  > The Uniform Guidance adds the federal program layer: major program determination, compliance testing of each major program, the SEFA, and the schedule of findings and questioned costs.
- An opinion on whether the financial statements are fairly presented
  > The opinion on the financial statements comes from GAAS, the foundation of a single audit.
- A report on internal control over financial reporting and on compliance
  > This report is a GAGAS requirement that comes with every Yellow Book financial audit, whether or not a single audit is required.
- CPE of 80 hours every two years for the audit staff
  > The CPE requirement comes from Government Auditing Standards, which add ethics, competence, and quality management requirements to GAAS.

A single audit stacks three layers that apply at the same time. GAAS, including its compliance audit requirements, is the foundation and supplies the opinion on the financial statements. Government Auditing Standards add ethics, competence (including the CPE requirement), quality management, and the GAGAS report on internal control and compliance. The Uniform Guidance adds the federal program layer: the risk-based selection of major programs, compliance testing of each, the SEFA, and the schedule of findings and questioned costs.

```drawing
id: FIG-AUD-00730
# Which set of rules each requirement comes from
text: A table. Opinion on the statements: GAAS. Report on controls and compliance: Government Auditing Standards. 80 hours of CPE: Government Auditing Standards. Major programs chosen by risk: The Uniform Guidance.
table Requirement | Comes from
- Opinion on the statements | GAAS
- Report on controls and compliance | Government Auditing Standards
- 80 hours of CPE | Government Auditing Standards
- Major programs chosen by risk | __The Uniform Guidance__
[phone]
table Requirement | Comes from
- Opinion on the statements | GAAS
- Report on controls and compliance | GAGAS
- 80 hours of CPE | GAGAS
- Programs chosen by risk | __Uniform Guidance__
```

</MultipleChoice>

---

## The Schedule of Expenditures of Federal Awards (SEFA) {/* #the-schedule-of-expenditures-of-federal-awards-sefa */}

<Picture name="typing" />

The **SEFA** lists every federal award the auditee expended during the period. **The auditee prepares it**, and the auditor audits it. It shows:

- Each federal program, grouped by federal agency, with its **Assistance Listing Number** (formerly the CFDA number)
- For awards received through a pass-through entity, the name of the pass-through entity and the award number it assigned
- Total federal awards expended for each program
- Amounts the auditee **passed through to subrecipients**
- For loan and loan guarantee programs, balances outstanding at year-end
- Notes describing the significant accounting policies used and whether the auditee elected to use the **15% de minimis indirect cost rate** (increased from 10% under the 2024 revision, for eligible entities without a negotiated indirect cost rate)

The auditor reports on whether the SEFA is fairly stated, in all material respects, **in relation to the financial statements as a whole** (an "in relation to" opinion, the same approach used for supplementary information).

**Example:** Polar University, a state university, lists 14 federal programs totaling \$18.5 million on its SEFA, including \$2.1 million passed through to research partners that are subrecipients.

<MultipleChoice id="MCQ-AUD-01217">

Polar University, a state university, prepares a schedule of expenditures of federal awards that lists 14 federal programs totaling \$18.5 million, including \$2.1 million passed through to subrecipients. Its auditor issues an unmodified opinion on the financial statements. How does the auditor report on the SEFA?

- [o] An opinion on it in relation to the statements as a whole
  > The auditor reports on whether the SEFA is fairly stated, in all material respects, in relation to the financial statements as a whole, the approach used for supplementary information.
- No report, since the university prepares the schedule
  > The auditee prepares the SEFA, just as it prepares the financial statements, but the auditor still audits it and reports on it.
- Negative assurance that nothing suggests it is misstated
  > Negative assurance is the form used in a review or a compliance report issued in connection with a financial statement audit. The SEFA receives an opinion.
- A stand-alone opinion that it is fairly stated in all material respects
  > The SEFA is audited in relation to the financial statements as a whole, not as a separate subject with its own opinion.

The auditee prepares the SEFA, which lists each federal program by agency with its Assistance Listing Number, the amount expended, amounts passed through to subrecipients, and loan balances. The auditor audits it and gives an in-relation-to opinion: whether the SEFA is fairly stated, in all material respects, in relation to the financial statements as a whole. That is the approach used for supplementary information, so the auditor does not express a stand-alone opinion on the schedule.

```drawing
id: FIG-AUD-00731
# The university prepares both, and the opinions differ
text: A table. Financial statements: An opinion of their own. The SEFA: In relation to the statements.
table Prepared by the university | The auditor's opinion
- Financial statements | An opinion of their own
- The SEFA | __In relation to the statements__
[phone]
table It prepares | The auditor's opinion
- The statements | On their own
- The SEFA | __In relation to them__
```

</MultipleChoice>

---

## Identifying Major Programs {/* #identifying-major-programs */}

The auditor does not test compliance for every program. Instead, the Uniform Guidance prescribes a **risk-based approach** for choosing the **major programs** that will be tested. It works in four steps.

### Step 1: Classify Programs as Type A or Type B {/* #step-1-classify-programs-as-type-a-or-type-b */}

**Type A programs** are those whose expenditures exceed the Type A threshold. All other programs are **Type B**. The threshold depends on the auditee's total federal awards expended:

| Total Federal Awards Expended | Type A Threshold |
|---|---|
| \$1,000,000 to \$34 million | \$1,000,000 |
| Over \$34 million to \$100 million | Total expenditures × 3% |
| Over \$100 million to \$1 billion | \$3 million |
| Over \$1 billion to \$10 billion | Total expenditures × 0.3% |
| Over \$10 billion to \$20 billion | \$30 million |
| Over \$20 billion | Total expenditures × 0.15% |

The 2024 revision raised the first tier. Before it, the minimum Type A threshold was \$750,000 and the 3% rate began above \$25 million, so older study materials show those figures.

Over the first three tiers, the threshold stays flat, climbs with the total, and goes flat again. An auditee that expends \$80 million, for example, is on the way up, and its threshold is 3% × \$80,000,000 = \$2,400,000.

```drawing
id: FIG-AUD-00431
# The Type A threshold in the first three tiers
text: A line chart. Across is the total of federal awards expended, and up is the Type A threshold. The threshold is $1 million up to a total of $34 million, then 3% of the total up to $100 million, and then $3 million. At a total of $80 million, it is $2.4 million.
slide: aud/15.9/line/2
chart h=520 x=0..140 y=0..4:1 $ xt="34 $34, 80 $80, 100 $100"
- line green 1,1 34,1 at=5,1.5 ;; $1 million
- line green 34,1.02 100,3 at=36,2.6 ;; 3% of the total
- line green 100,3 140,3 at=108,3.5 ;; $3 million
- dot dark 80,2.4 at=84,1.8 ;; $80 million in all: $2.4 million
small Across: federal awards expended in the year. Up: the threshold. Both are in millions.
[phone]
chart h=560 x=0..140 y=0..4:1 $ xt="34 $34, 100 $100"
- line green 1,1 34,1 34,1.02 100,3 140,3
- arrow 34,2.45 58,1.8 over=1 ;; 3% of the total
- note 1,1.3 ;; $1 million
- note 96,3.2 ;; $3 million
- note 76,1.75 ;; At $80 million:
- dot dark 80,2.4 at=76,1.48 ;; $2.4 million
small Across: federal awards expended in the year. Up: the threshold. Both are in millions.
```

<MultipleChoice id="MCQ-AUD-01218">

Polar University, a state university, expends \$60 million of federal awards across 30 programs in the current fiscal year, to which the current Uniform Guidance applies. Its largest program expends \$12 million, and it qualifies as a low-risk auditee. What is the Type A threshold for its single audit?

- \$180,000
  > This applies the 0.3% rate, which is used for total expenditures over \$1 billion to \$10 billion.
- \$1,000,000
  > This is the threshold for total expenditures of \$1,000,000 to \$34 million. Polar's \$60 million falls in the next tier.
- [o] \$1,800,000
  > Total expenditures of \$60 million fall in the over \$34 million to \$100 million tier, where the threshold is 3% of total expenditures.
- \$3,000,000
  > This is the flat threshold for total expenditures over \$100 million to \$1 billion.

The Type A threshold depends on total federal awards expended. For totals over \$34 million up to \$100 million, it is 3% of total expenditures: 3% × \$60,000,000 = \$1,800,000. Programs that expend more than \$1,800,000 are Type A, and the rest are Type B. Low-risk auditee status affects only the coverage percentage in Step 4, and the size of the largest program does not enter the computation.

```drawing
id: FIG-AUD-00732
# The total decides the threshold
text: A table. $1,000,000 to $34 million: $1,000,000. Over $34 million to $100 million: 3%: here, $1,800,000. Over $100 million to $1 billion: $3,000,000.
table Federal awards expended | Type A threshold
- $1,000,000 to $34 million | $1,000,000
- (hl) Over $34 million to $100 million | 3%: here, $1,800,000
- Over $100 million to $1 billion | $3,000,000
[phone]
table Total expended | Threshold
- Up to $34 million | $1,000,000
- (hl) Up to $100 million | 3%: $1,800,000
- Up to $1 billion | $3,000,000
```

</MultipleChoice>

#### Clusters of Programs {/* #clusters-of-programs */}

<Picture name="grant-bundle" />

Some federal programs are so closely related that they share common compliance requirements. The Uniform Guidance groups them into a **cluster of programs**, of three kinds: **research and development (R&D)**, **student financial assistance (SFA)**, and **other clusters** that OMB defines in the Compliance Supplement or that a state designates for awards it passes through to subrecipients.

A cluster counts as **one program** when the auditor determines major programs. The auditor adds up the expenditures of all the programs in the cluster to classify it as Type A or Type B, and a cluster selected as a major program is audited as one major program. R&D awards form a single cluster even when they come from several federal agencies.

**Example:** Polar University, a state university, expends \$9,000,000 of federal awards, so its Type A threshold is \$1,000,000. Its three student aid programs expend \$600,000, \$500,000, and \$300,000. Taken one at a time, each would be Type B; as the SFA cluster, they total \$1,400,000, and the cluster is a single Type A program.

<Picture name="lab" />

MIT shows how far one cluster can reach. In the year ended June 30, 2025, it spent about \$2.1 billion of federal money, so its Type A threshold was about \$6.4 million, or 0.3% of the total. About 98% of the money, by our arithmetic, went to research, in hundreds of grants, and all of them together counted as one program. Its auditor's [single audit report](https://vpf.mit.edu/sites/default/files/downloads/AuditReport/2025_mit_uniform_guidance_report.pdf) names that one major program and no other, and it covered far more than the 20% that Step 4, below, asks of a low-risk auditee such as MIT.

<MultipleChoice id="MCQ-AUD-01219">

Kodiak College, a nongovernmental, not-for-profit college, expends \$12,000,000 of federal awards in the current fiscal year, to which the current Uniform Guidance applies:

| Program | Expenditures |
|---|---:|
| Research and development cluster: 18 awards from four federal agencies, none over \$600,000 | \$5,800,000 |
| Student financial assistance cluster: three programs of \$700,000, \$500,000, and \$400,000 | 1,600,000 |
| Federal teacher training grant | 1,900,000 |
| Federal library services grant | 900,000 |
| Twelve other federal programs, none over \$300,000 | 1,800,000 |

How many Type A programs does Kodiak College have?

- 1
  > This treats every award in both clusters as a separate program, so only the teacher training grant exceeds the threshold. A cluster counts as one program.
- 2
  > This counts the SFA cluster as one program but treats each R&D award separately. R&D awards form one cluster even when they come from several agencies.
- [o] 3
  > The R&D cluster (\$5,800,000), the SFA cluster (\$1,600,000), and the teacher training grant (\$1,900,000) each exceed the \$1,000,000 Type A threshold.
- 4
  > This also counts the \$900,000 library services grant, as if the threshold were the former \$750,000. Under the current table, the threshold for \$12,000,000 of expenditures is \$1,000,000.

Total federal awards expended of \$12,000,000 fall in the \$1,000,000 to \$34 million tier, so the Type A threshold is \$1,000,000. Each cluster counts as one program, so the auditor adds its programs together: the R&D cluster totals \$5,800,000 and the SFA cluster \$1,600,000. With the \$1,900,000 teacher training grant, Kodiak has three Type A programs. The library services grant and the twelve small programs are Type B.

```drawing
id: FIG-AUD-00733
# Each cluster counts as one program
text: Columns. Research cluster: $5,800,000. Teacher training: $1,900,000. Student aid cluster: $1,600,000. Library services: $900,000. Type A programs expend more than $1,000,000. None of the other twelve is over $300,000.
columns h=360 $
- green Research // cluster | 5800000
- green Teacher // training | 1900000
- green Student aid // cluster | 1600000
- Library // services | 900000
small Type A programs expend more than $1,000,000. None of the other twelve is over $300,000.
[phone]
table Program | Expended | Type
- Research cluster | $5,800,000 | __A__
- Teacher training | $1,900,000 | __A__
- Student aid cluster | $1,600,000 | __A__
- Library services | $900,000 | B
```

</MultipleChoice>

### Step 2: Identify Low-Risk Type A Programs {/* #step-2-identify-low-risk-type-a-programs */}

A Type A program can be **low risk** only if it was audited as a major program in at least one of the two most recent audit periods and, in the most recent audit period, it had none of the following:

- A material weakness in internal control over compliance
- A modified opinion on the program
- Known or likely questioned costs exceeding 5% of the program's expenditures

Even when those tests are met, the auditor uses judgment: findings, weak oversight by the federal agency, or changes in personnel or systems can make a program high risk.

<MultipleChoice id="MCQ-AUD-01220">

No Type A program of Polar University had a material weakness in internal control over compliance last year, and the auditor knows of no other reason for high risk. Which of the following Type A programs can be low risk under the Uniform Guidance?

- Audited as a major program last year, when it received a qualified compliance opinion
  > A modified opinion on the program in the most recent audit period keeps it from being low risk.
- Audited as a major program last year, when likely questioned costs were 7% of its expenditures
  > Known or likely questioned costs above 5% of the program's expenditures in the most recent audit period keep it from being low risk.
- Not audited as a major program in either of the two most recent audit periods
  > A Type A program must have been audited as a major program in at least one of the two most recent audit periods before it can be low risk.
- [o] Audited as a major program last year, with a significant deficiency and 3% questioned costs
  > The program was recently audited as a major program, a significant deficiency is not a material weakness, and 3% questioned costs are within the 5% limit.

A Type A program can be low risk only if it was audited as a major program in at least one of the two most recent audit periods and, in the most recent period, had no material weakness in internal control over compliance, no modified opinion, and no known or likely questioned costs above 5% of its expenditures. A significant deficiency is a less severe finding than a material weakness, so it does not by itself disqualify the program. Even a program that meets every test can be judged high risk if the auditor's judgment, based on findings, oversight, or changes in personnel or systems, points that way.

```drawing
id: FIG-AUD-00734
# What keeps a Type A program from being low risk
text: A table. A qualified opinion: No. Questioned costs of 7%: No: over 5%. Not major in two periods: No. A significant deficiency: Yes, at 3% questioned costs.
table Its last audits | Can it be low risk?
- A qualified opinion | No
- Questioned costs of 7% | No: over 5%
- Not major in two periods | No
- A significant deficiency | __Yes, at 3% questioned costs__
[phone]
table Its last audits | Low risk?
- A qualified opinion | No
- Questioned costs of 7% | No: over 5%
- Not major in two periods | No
- A significant deficiency, and questioned costs of 3% | __It can be__
```

</MultipleChoice>

### Step 3: Identify High-Risk Type B Programs {/* #step-3-identify-high-risk-type-b-programs */}

The auditor assesses risk only for Type B programs that exceed **25% of the Type A threshold**; smaller programs are not risk-assessed. The auditor is not required to identify more high-risk Type B programs as major programs than **at least one-fourth of the number of low-risk Type A programs** identified in Step 2, **rounded up to the next whole number** (for example, 5 low-risk Type A programs ÷ 4 = 1.25, which rounds up to 2). If there are **zero low-risk Type A programs**, the auditor is **not required to perform risk assessments on Type B programs** at all.

<MultipleChoice id="MCQ-AUD-01221">

Polar University, a state university, expends \$30 million of federal awards across 22 programs during the current fiscal year. Its largest program expends \$9 million, and Polar qualifies as a low-risk auditee. Under the current Uniform Guidance, the auditor must perform a risk assessment on each Type B program whose expenditures exceed what amount?

- \$187,500
  > This is 25% of \$750,000, the minimum Type A threshold before the current table. For total expenditures of \$30 million, the current threshold is \$1,000,000.
- \$225,000
  > This applies the 3% rate: 3% of \$30 million is \$900,000, and 25% of that is \$225,000. The 3% rate applies only when total expenditures exceed \$34 million.
- [o] \$250,000
  > Total expenditures of \$30 million fall in the \$1,000,000 to \$34 million tier, so the Type A threshold is \$1,000,000, and Type B programs above 25% of it are risk-assessed.
- \$1,000,000
  > This is the Type A threshold itself, and every Type B program is at or below it. The auditor risk-assesses the Type B programs that exceed 25% of the threshold.

Step 1 sets the Type A threshold: total federal awards expended of \$30 million fall between \$1,000,000 and \$34 million, so the threshold is \$1,000,000. In Step 3, the auditor performs risk assessments only on Type B programs that exceed 25% of the Type A threshold: 25% × \$1,000,000 = \$250,000. Smaller Type B programs are not risk-assessed. Polar's status as a low-risk auditee lowers the coverage requirement in Step 4 to 20%, but it does not change either threshold, and neither does the size of the largest program.

```drawing
id: FIG-AUD-00735
# The cutoff for Type B is one-fourth of the threshold
text: Bars to compare. Type A threshold: $1,000,000. Risk assessment for Type B programs above: $250,000 (25% of it).
stack max=1000000 Type A threshold
- gray 1000000 $1,000,000
stack max=1000000 Risk assessment for Type B programs above
- green 250000 __$250,000__ ;; 25% of it
```

</MultipleChoice>

### Step 4: Determine the Major Programs and Check Coverage {/* #step-4-determine-the-major-programs-and-check-coverage */}

At a minimum, the major programs are:

1. All Type A programs that are **not** low risk
2. The high-risk Type B programs identified in Step 3
3. Any additional programs needed to meet the **percentage-of-coverage rule**: the major programs must cover at least **40%** of total federal awards expended, or **20%** for a **low-risk auditee**

### Worked Example {/* #worked-example */}

<Picture name="search" />

Grizzly Foundation expends \$20 million of federal awards across 10 programs, and it had a material weakness in last year's single audit, so it is **not** a low-risk auditee.

1. Total expenditures are under \$34 million, so the Type A threshold is **\$1,000,000**. Six programs exceed it and are Type A; together they total \$18 million. The other four programs (\$2 million in total) are Type B.
2. Four Type A programs are low risk. The other two, totaling \$6 million, are high risk.
3. The auditor risk-assesses only Type B programs over \$250,000 (25% of \$1,000,000). With four low-risk Type A programs, the auditor need not identify more than one high-risk Type B program. One \$500,000 program with recent findings is high risk.
4. The two high-risk Type A programs and the high-risk Type B program total \$6.5 million, or 32.5% of \$20 million. That falls short of the 40% coverage required for an auditee that is not low risk (\$8 million). The auditor adds one low-risk Type A program of \$2 million, bringing coverage to \$8.5 million, or 42.5%.

The auditor therefore audits four major programs.

```drawing
id: FIG-AUD-00432
# From ten programs to four major programs
text: Grizzly Foundation's 10 programs, $20 million in all, split in two. Of the 6 Type A programs, $18 million, 2 are not low risk, so both are tested, and 4 are low risk, of which 1 is added for coverage. Of the 4 Type B programs, $2 million, 1 is high risk, so it is tested, and the other 3 are not.
slide: aud/15.9/cover/3
tree
- 10 programs ;; $20 million
  - 6 Type A ;; $18 million
    - 2 not low risk ;; Both tested
    - 4 low risk ;; __1 added__ for coverage
  - 4 Type B ;; $2 million
    - 1 high risk ;; Tested
    - 3 others ;; Not tested
[phone]
tree
- 10 programs ;; $20 million
  - 6 Type A ;; $18 million
    - 2 not low risk ;; Both tested
    - 4 low risk ;; __1 added__
  - 4 Type B ;; $2 million
    - 1 high risk ;; Tested
    - 3 others ;; Not tested
```

The fourth one is there for its size alone. A low-risk program would not have to be tested, but the first three stop short of 40%.

```drawing
id: FIG-AUD-00433
# One more program gets the coverage past 40%
text: Two bars of the $20 million of federal awards, with a line at 40%, or $8 million. The three major programs from Steps 2 and 3 cover $6.5 million, or 32.5%, short of the line. With a low-risk Type A program of $2 million, the four cover $8.5 million, or 42.5%, past the line.
slide: aud/15.9/cover
stack max=20 Three major programs
- green 6.5 $6.5 million ;; 32.5% covered
- gray 13.5 The other seven
- (mark) 8 40%, or $8 million
stack max=20 Four major programs
- green 8.5 $8.5 million ;; 42.5% covered
- gray 11.5 The other six
- (mark) 8 40%, or $8 million
[phone]
stack max=20 Three tested
- green 6.5 $6.5 million ;; 32.5% covered
- gray 13.5 The other seven
- (mark) 8 40%
stack max=20 Four tested
- green 8.5 $8.5 million ;; 42.5% covered
- gray 11.5 The other six
- (mark) 8 40%
```

<MultipleChoice id="MCQ-AUD-01222">

Bear County, a low-risk auditee, expends \$24,000,000 of federal awards. Its major programs so far are a new \$2,500,000 Type A program and a high-risk \$600,000 Type B program. Under the percentage-of-coverage rule, what minimum additional federal expenditures must major programs include?

- [o] \$1,700,000
  > A low-risk auditee needs coverage of 20% × \$24,000,000 = \$4,800,000. The two major programs already cover \$3,100,000, leaving \$1,700,000.
- \$4,800,000
  > This is the whole 20% requirement. The \$3,100,000 already covered by the two major programs counts toward it.
- \$6,500,000
  > This applies the 40% rate (\$9,600,000) and subtracts the \$3,100,000 already covered. A low-risk auditee needs only 20% coverage.
- \$9,600,000
  > This is 40% of total expenditures with nothing subtracted. Bear County is a low-risk auditee, and its existing major programs count toward coverage.

Step 4 makes the major programs every Type A program that is not low risk, plus the high-risk Type B programs, and then adds programs until coverage reaches 40% of total federal awards expended, or 20% for a low-risk auditee. Here the required coverage is 20% × \$24,000,000 = \$4,800,000. The new Type A program and the high-risk Type B program cover \$2,500,000 + \$600,000 = \$3,100,000, so the auditor adds programs, usually low-risk Type A programs, totaling at least \$4,800,000 - \$3,100,000 = \$1,700,000.

```drawing
id: FIG-AUD-00736
# Two programs leave a gap of $1,700,000
text: A bar. Needed: 20% of $24,000,000, or $4,800,000: $2,500,000 (Type A), $600,000 (Type B) and $1,700,000 (still to cover).
stack max=4800000 Needed: 20% of $24,000,000, or $4,800,000
- gray 2500000 $2,500,000 ;; Type A
- gray 600000 $600,000 ;; Type B
- green 1700000 __$1,700,000__ ;; Still to cover
```

</MultipleChoice>

### Low-Risk Auditees {/* #low-risk-auditees */}

<Picture name="on-time" />

An auditee qualifies as **low risk**, and so needs only 20% coverage, if it meets all of these conditions for **each of the two preceding audit periods**:

- Single audits were performed annually and submitted on time
- The auditor's opinions on the financial statements and the in-relation-to opinion on the SEFA were unmodified
- No material weaknesses in internal control were reported under GAGAS
- The auditor did not report substantial doubt about the auditee's ability to continue as a going concern
- No Type A program had a material weakness in internal control over compliance, a modified compliance opinion, or known or likely questioned costs exceeding 5% of its expenditures

<MultipleChoice id="MCQ-AUD-01223">

Four non-federal entities each had a single audit in each of the two preceding audit periods. Apart from the matter described, each met every condition for low-risk status in both periods. Which of the following entities qualifies as a low-risk auditee for the current year?

- Its prior-year SEFA received a qualified in-relation-to opinion
  > The opinions on the financial statements and the in-relation-to opinion on the SEFA must have been unmodified in each of the two preceding periods.
- Its auditor reported going concern doubt in the earlier of the two periods
  > The auditor must not have reported substantial doubt about the auditee's ability to continue as a going concern in either of the two preceding periods.
- It submitted last year's reporting package four months late
  > Single audits must have been performed annually and submitted on time in each of the two preceding periods.
- [o] Its GAGAS report listed a significant deficiency in each year
  > The condition bars material weaknesses in internal control reported under GAGAS. A significant deficiency is less severe, so it does not disqualify the auditee.

An auditee is low risk, and needs only 20% coverage, if in each of the two preceding audit periods its single audits were performed annually and submitted on time; the opinions on the financial statements and the in-relation-to opinion on the SEFA were unmodified; no material weaknesses in internal control were reported under GAGAS; the auditor did not report substantial doubt about going concern; and no Type A program had a material weakness in internal control over compliance, a modified compliance opinion, or questioned costs above 5% of its expenditures. A significant deficiency falls short of a material weakness, so only that entity qualifies.

```drawing
id: FIG-AUD-00737
# Three of the four matters break a condition
text: A table. Qualified opinion on the SEFA: No. Going concern doubt: No. Package four months late: No. Significant deficiency: Yes: not a material weakness.
table Matter in the last two periods | Low-risk auditee?
- Qualified opinion on the SEFA | No
- Going concern doubt | No
- Package four months late | No
- Significant deficiency | __Yes: not a material weakness__
[phone]
table Matter | Low risk?
- Qualified SEFA opinion | No
- Going concern doubt | No
- Package four months late | No
- Significant deficiency | __Yes__
```

</MultipleChoice>

---

## Compliance Requirements and the Compliance Supplement {/* #compliance-requirements-and-the-compliance-supplement */}

For each major program, the auditor tests compliance with the requirements that could have a **direct and material effect** on the program. The **OMB Compliance Supplement**, updated each year, groups these into 12 types:

| Compliance Requirement | What It Covers |
|---|---|
| **Activities allowed or unallowed** | Funds are used only for authorized purposes |
| **Allowable costs/cost principles** | Costs charged meet federal cost principles (reasonable, allocable, consistently treated) |
| **Cash management** | Federal funds are drawn down in a way that minimizes the time federal cash is held |
| **Eligibility** | Only eligible individuals or entities receive benefits |
| **Equipment and real property management** | Federally funded assets are tracked, used, and disposed of properly |
| **Matching, level of effort, earmarking** | Cost-sharing, spending-level, and earmarking requirements are met |
| **Period of performance** | Costs are incurred within the authorized period |
| **Procurement and suspension and debarment** | Purchases follow federal procurement standards; contractors are not suspended or debarred |
| **Program income** | Income earned by the program is handled as required |
| **Reporting** | Required financial and performance reports are accurate and timely |
| **Subrecipient monitoring** | Pass-through entities monitor their subrecipients |
| **Special tests and provisions** | Requirements unique to a particular program |

Not every requirement applies to every program. The Compliance Supplement identifies which ones apply, and are subject to audit, for each program it covers, and it describes suggested audit procedures. For a program not covered, the auditor determines the applicable requirements from the Supplement's general guidance and the terms of the award.

**Example:** Kodiak Partners, a nonprofit, operates a \$1.2 million federal workforce development program that is a major program. The auditor tests **eligibility** by agreeing a sample of participant files to the program's income limits, **activities allowed** by comparing training costs to the grant agreement, **reporting** by agreeing quarterly reports to the accounting records and checking filing dates, and **period of performance** by confirming that no costs fell outside the grant period.

<MultipleChoice id="MCQ-AUD-01224">

The auditor of a major program at Polar University compares the dates on which Polar drew down federal funds with the dates on which it paid the related costs. Which type of compliance requirement does this procedure test?

- Allowable costs/cost principles
  > Allowable costs concern whether the costs charged meet the federal cost principles. This procedure looks at the timing of drawdowns, not at the costs themselves.
- [o] Cash management
  > Cash management requires drawing down federal funds so as to minimize the time between receiving and spending them, which is what comparing drawdown and payment dates tests.
- Period of performance
  > Period of performance is tested by comparing the dates costs were incurred with the start and end dates of the award, not with the dates of drawdowns.
- Reporting
  > Reporting is tested by agreeing required financial and performance reports to the records and checking that they were filed on time.

The OMB Compliance Supplement groups federal program requirements into 12 types, and each audit procedure is aimed at one of them. Comparing drawdown dates with disbursement dates tests cash management: an entity that draws federal cash weeks before it pays the related costs holds federal money longer than necessary, which is noncompliance to evaluate and, if material to the program, report. Allowable costs, period of performance, and reporting each call for different procedures.

```drawing
id: FIG-AUD-00738
# The gap between the two dates is the test
text: A timeline. Federal funds drawn: First date. Related costs paid: Second date. A period: Federal cash in Polar's hands: as short as possible.
timeline 0..10 pad=60
- 0 w=360 Federal funds drawn ;; First date
- 10 w=360 Related costs paid ;; Second date
- span green 0..10 __Federal cash in Polar's hands__: as short as possible
```

</MultipleChoice>

---

## Internal Control Over Compliance {/* #internal-control-over-compliance */}

Testing compliance is only half of the major program work. For each major program, the auditor must:

1. Obtain an understanding of internal control over compliance for each direct and material compliance requirement
2. **Plan the testing** of internal control over compliance to support a **low assessed level of control risk**
3. **Perform the tests of controls** as planned
4. Evaluate deficiencies and report significant deficiencies and material weaknesses in internal control over compliance

<Picture name="broken-bridge" />

This is stricter than a financial statement audit, where testing controls is required only when the auditor plans to rely on them or when substantive procedures alone are not enough. The one exception: if the controls over a compliance requirement are **likely to be ineffective**, the auditor does not have to plan and perform those tests. Instead, the auditor reports the matter as a significant deficiency or material weakness, assesses control risk at the maximum, and considers whether more compliance testing is needed.

Internal control over compliance is a separate subject from internal control over financial reporting. An entity can keep excellent accounting records and still have weak controls over who qualifies for its program.

**Example:** Cub Arts Council runs a federal arts education program. Its controls over compliance include an eligibility checklist reviewed before each participant enrolls, supervisory review of quarterly reports before they are filed, and a system control that blocks charges dated outside the grant period. The auditor tests each control, finds them operating effectively, and reports no deficiencies in internal control over compliance.

<MultipleChoice id="MCQ-AUD-01225">

No one has checked applicants' eligibility for a major program of Grizzly Foundation since an employee left in March, so the auditor concludes that those controls are likely to be ineffective. Which of the following does the Uniform Guidance require for this requirement?

- Plan and perform tests of the eligibility controls to support a low control risk
  > This is the normal requirement, but it does not apply when the controls over a compliance requirement are likely to be ineffective.
- Drop eligibility from the compliance tests, since its controls will not be relied on
  > Ineffective controls call for more compliance testing, not less. Eligibility remains a direct and material requirement for the program.
- [o] Report a deficiency, assess control risk at the maximum, and weigh more testing
  > When controls are likely to be ineffective, the auditor need not test them but reports a significant deficiency or material weakness, assesses control risk at the maximum, and considers whether more compliance testing is needed.
- Disclaim an opinion on the program's compliance, since the controls cannot be tested
  > A control weakness is not a scope limitation. The auditor can still test compliance directly, for example by agreeing participant files to the program's eligibility rules.

For each major program, the Uniform Guidance normally requires the auditor to plan and perform tests of internal control over compliance to support a low assessed level of control risk. The exception is a requirement whose controls are likely to be ineffective: testing them would only confirm what the auditor already knows. Instead, the auditor reports the matter as a significant deficiency or material weakness in internal control over compliance, assesses control risk at the maximum, and considers whether additional compliance tests are needed, such as examining more participant files for eligibility.

```drawing
id: FIG-AUD-00739
# Controls that are known to fail are reported, not tested
text: Questions in order. Are the controls likely to work? (No: no one has checked since March). If yes: Test them, to support a low control risk. At the end: Report it, at maximum control risk. The auditor then considers more tests of compliance, such as more participant files.
fork
- Are the controls likely to work? ;; No: no one has checked since March | Yes > Test them, to support a low control risk
- (end) Report it, at __maximum control risk__
small The auditor then considers more tests of compliance, such as more participant files.
```

</MultipleChoice>

---

## Reporting {/* #reporting */}

### The Auditor's Reports {/* #the-auditors-reports */}

A single audit produces these auditor's reports:

| Report | What It Says |
|---|---|
| **Opinion on the financial statements**, with an in-relation-to opinion on the SEFA | GAAS opinion; the SEFA is fairly stated in relation to the financial statements as a whole |
| **GAGAS report on internal control over financial reporting and on compliance** | Scope of testing and findings; no opinion |
| **Report on compliance for each major program** | An opinion for each major program: unmodified, qualified, adverse, or disclaimer |
| **Report on internal control over compliance** (usually combined with the major program report) | Scope of testing and any significant deficiencies or material weaknesses; no opinion |

Two of the four are about the financial statements, and two are about the major programs. In each pair, one report gives an opinion, and the other does not.

<MultipleChoice id="MCQ-AUD-01226">

Bear County, a county, has a single audit. The auditor issues an unmodified opinion on the financial statements, with an in-relation-to opinion on the SEFA, and finds one significant deficiency in internal control over compliance for a major program. Which of the following also expresses an opinion?

- The GAGAS report on internal control and compliance
  > This report describes the scope of the testing and the findings but expresses no opinion, because the testing was done as part of the financial statement audit.
- The report on internal control over compliance
  > This report describes the scope of the testing and reports significant deficiencies and material weaknesses, such as Bear County's, but gives no opinion on internal control.
- The schedule of findings and questioned costs
  > The schedule summarizes the auditor's results and presents the findings, including the significant deficiency, but it is not an opinion.
- [o] The report on compliance for each major program
  > A single audit includes an opinion on compliance for each major program, which may be unmodified, qualified, adverse, or a disclaimer.

A single audit produces four auditor's reports. Two carry opinions: the opinion on the financial statements, with the in-relation-to opinion on the SEFA, and the report on compliance for each major program, which gives a separate opinion for each. The GAGAS report on internal control over financial reporting and on compliance, and the report on internal control over compliance, describe the scope of testing and report deficiencies but give no opinion. The schedule of findings and questioned costs presents the findings rather than an opinion.

```drawing
id: FIG-AUD-00740
# Four reports, and two carry an opinion
text: A table. Financial statements and SEFA: Yes. GAGAS report: No. Compliance, for each major program: Yes. Internal control over compliance: No.
table Report | Opinion?
- Financial statements and SEFA | Yes
- GAGAS report | No
- Compliance, for each major program | __Yes__
- Internal control over compliance | No
```

</MultipleChoice>

#### Materiality and Modified Compliance Opinions {/* #materiality-and-modified-compliance-opinions */}

<Picture name="bad-crate" />

Materiality works differently in the two halves of a single audit. For the financial statements, the auditor judges misstatements against the statements as a whole. For compliance, the auditor judges noncompliance against **each major program** separately. An amount too small to matter to the entity's financial statements can be material to one program, and because the report gives a **separate opinion on each major program**, a problem in one program does not change the opinions on the others.

When the opinion on a program is modified, the type follows the same logic as an audit report:

| Cause | Material, but not pervasive to the program | Material and pervasive to the program |
|---|---|---|
| Noncompliance with a direct and material compliance requirement | Qualified opinion | Adverse opinion |
| Inability to obtain sufficient appropriate evidence | Qualified opinion | Disclaimer of opinion |

**Example:** Grizzly County expends \$30,000,000 of federal awards, and materiality for its financial statements is \$2,500,000. In a \$600,000 major program, the auditor finds \$75,000 of costs charged after the period of performance ended, noncompliance that is material to that program but not pervasive. That program receives a qualified opinion, the county's other major programs keep their unmodified opinions, and the opinion on the financial statements is unaffected. The noncompliance is also reported as a federal award finding, with the \$75,000 as questioned costs.

```drawing
id: FIG-AUD-00434
# $75,000 is small for the county and large for the program
text: The same $75,000 of questioned costs against two amounts. Next to the $2,500,000 of materiality for Grizzly County's financial statements, it is 3%. Next to the $600,000 that the major program expended, it is 12.5%, and the auditor judges it material to that program.
slide: aud/15.10/material
svg h=338
<g><text x="0" y="36">Materiality for the statements: $2,500,000</text><text x="1680" y="36" text-anchor="end" font-weight="500">$75,000 is 3%</text></g>
<g><bar x="0" y="66" width="44" class="green" /><bar x="56" y="66" width="1624" class="gray" /></g>
<g><text x="0" y="232">The major program: $600,000</text><text x="1680" y="232" text-anchor="end" font-weight="500">$75,000 is 12.5%</text></g>
<g><bar x="0" y="262" width="204" class="green" /><bar x="216" y="262" width="1464" class="gray" /></g>
[phone]
svg h=434
<g><text x="0" y="36">Materiality for the statements: $2,500,000</text><text x="0" y="84" font-weight="500">$75,000 is 3%</text></g>
<g><bar x="0" y="114" width="17" class="green" /><bar x="29" y="114" width="731" class="gray" /></g>
<g><text x="0" y="280">The major program: $600,000</text><text x="0" y="328" font-weight="500">$75,000 is 12.5%</text></g>
<g><bar x="0" y="358" width="89" class="green" /><bar x="101" y="358" width="659" class="gray" /></g>
```

Mississippi's [single audit for fiscal year 2019](https://www.osa.ms.gov/sites/default/files/2024-08/19sar.pdf) shows how far apart the two halves can be. The state auditor [questioned about \$94 million](https://www.osa.ms.gov/sites/default/files/2024-08/19sHuman%2520Services%2C%2520Department%2520of.pdf) of federal money for poor families that the state's Department of Human Services had passed to two nonprofit groups, over several years. Some of it was tied to particular payments, and the rest was questioned because the groups' records could not be relied on. The opinion on compliance for the welfare program was adverse, and the opinion on the state's financial statements was unmodified.

<MultipleChoice id="MCQ-AUD-01227">

The auditor of Bear County finds material noncompliance in only one of five major programs: \$60,000 of unallowable costs in a \$500,000 program, not pervasive to it. Materiality for the financial statements is \$3,000,000. How should the auditor report on compliance?

- An unmodified opinion on every program, since \$60,000 is immaterial to the statements
  > Materiality for compliance is judged against each major program, not against the financial statements. \$60,000 is material to the \$500,000 program.
- [o] A qualified opinion on that program and unmodified opinions on the other four
  > Material noncompliance that is not pervasive leads to a qualified opinion on the program affected, and each major program receives its own opinion.
- A qualified opinion on compliance for all five major programs
  > The report gives a separate opinion on each major program, so noncompliance in one does not modify the opinions on the others.
- An adverse opinion on that program and unmodified opinions on the other four
  > An adverse opinion is for noncompliance that is material and pervasive to the program. The auditor judged this noncompliance not pervasive.

In a single audit, materiality for compliance is judged separately for each major program, and the report on compliance gives a separate opinion on each. The \$60,000 of unallowable costs is far below the \$3,000,000 materiality for the financial statements but material to a \$500,000 program. Because it is not pervasive, that program receives a qualified opinion; the other four, with no material noncompliance, receive unmodified opinions.

```drawing
id: FIG-AUD-00741
# Weigh the $60,000 against its own program
text: Bars to compare. Materiality for the statements: $3,000,000: The rest and 2%. The program: $500,000: The rest and 12%. Material to that program alone, so only its opinion is qualified.
stack max=3000000 Materiality for the statements: $3,000,000
- gray 2940000 The rest
- green 60000 2%
stack max=500000 The program: $500,000
- gray 440000 The rest
- green 60000 __12%__
small Material to that program alone, so only its opinion is qualified.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01228">

A flood destroys Grizzly Foundation's participant files for a major program before the auditor can test eligibility, and no other records exist. The auditor judges the possible effects material and pervasive to the program. How should the auditor report on compliance for that program?

- An adverse opinion, because eligibility could not be shown
  > An adverse opinion answers noncompliance the auditor has found. Here the auditor found no noncompliance; it could not obtain the evidence.
- A qualified opinion, because only one requirement is affected
  > A qualified opinion fits a scope limitation whose possible effects are material but not pervasive. The auditor judged these effects pervasive to the program.
- An unmodified opinion, with the lost files reported as a finding
  > An unmodified opinion requires sufficient appropriate evidence about compliance, which the auditor could not obtain.
- [o] A disclaimer of opinion on the program's compliance
  > When the auditor cannot obtain sufficient appropriate evidence and the possible effects are material and pervasive to the program, the auditor disclaims an opinion on that program.

A modified compliance opinion follows the logic of an audit report. Noncompliance the auditor finds leads to a qualified opinion, or an adverse opinion if it is pervasive to the program. An inability to obtain sufficient appropriate evidence leads to a qualified opinion, or a disclaimer if the possible effects are pervasive. The lost files are a scope limitation the auditor judged pervasive to the program, so the auditor disclaims an opinion on that program's compliance.

```drawing
id: FIG-AUD-00742
# Lost files are missing evidence, not noncompliance
text: A table. Noncompliance found, Material: Qualified; And pervasive: Adverse. Evidence missing, Material: Qualified; And pervasive: Disclaimer.
table What went wrong | Material | And pervasive
- Noncompliance found | Qualified | Adverse
- Evidence missing | Qualified | __Disclaimer__
```

</MultipleChoice>

### Schedule of Findings and Questioned Costs {/* #schedule-of-findings-and-questioned-costs */}

<Picture name="receipts" />

The auditor also prepares the **schedule of findings and questioned costs**, which has three parts:

1. **Summary of the auditor's results**: the type of opinion on the financial statements, whether material weaknesses or significant deficiencies were found (for financial reporting and for compliance), the type of compliance opinion for each major program, the major programs, the Type A threshold, and whether the auditee qualified as low risk
2. **Financial statement findings** required to be reported under GAGAS
3. **Federal award findings and questioned costs**

**Questioned costs** are costs the auditor questions because they result from a violation of a requirement, are not supported by adequate documentation, or appear unreasonable. The federal award findings must include significant deficiencies and material weaknesses in internal control over major programs, material noncompliance related to a major program, known questioned costs whenever known or likely questioned costs exceed **\$25,000** for a type of compliance requirement in a major program, and known or likely fraud affecting a federal award. Each finding presents the federal program and award, the **criteria**, the **condition**, the **cause**, the **effect**, any **questioned costs**, whether it repeats a prior finding, a **recommendation**, and the views of responsible officials.

<Picture name="after-school" />

The \$25,000 test looks at likely questioned costs as well as known ones. Suppose that Bruin Community Foundation's after-school program expends \$600,000 and is a major program. The auditor tests \$150,000 of that, one-fourth, and finds \$9,000 of costs that break the allowable costs requirement. If the rest is like the part tested, the likely questioned costs for the whole program are \$9,000 × 4 = \$36,000. That is over \$25,000, so the auditor reports a finding with the known questioned costs, \$9,000.

```drawing
id: FIG-AUD-00435
# The likely amount is what gets past $25,000
text: Two bars. The auditor tested $150,000 of the after-school program's $600,000, or one-fourth. That fourth had $9,000 of known questioned costs. The other three-fourths would have $27,000 at the same rate, for likely questioned costs of $36,000, which is over the $25,000 line.
slide: aud/15.10/likely/2
stack max=600000 The program expended $600,000
- green 150000 $150,000 ;; Tested
- gray 450000 $450,000 ;; Not tested
stack max=36000 Likely questioned costs are $36,000
- green 9000 $9,000 ;; Known
- (hatch) 27000 $27,000 ;; Estimated for the rest
- (mark) 25000 The test: $25,000
[phone]
stack max=600000 The program expended $600,000
- green 150000 $150,000 ;; Tested
- gray 450000 $450,000 ;; Not tested
stack max=36000 Likely: $36,000
- green 9000 $9,000 ;; Known
- (hatch) 27000 $27,000 ;; Estimated for the rest
- (mark) 25000 The test: $25,000
```

**Example:** Sloth County, a local government, receives a qualified compliance opinion on its federal transit grant because \$85,000 of travel costs were not allowable. The finding gives the program and Assistance Listing Number, the condition (unallowable travel charged to the grant), the criteria (the grant agreement and the federal cost principles), the cause and effect, the \$85,000 of questioned costs, and a recommendation.

A finding does not need a dollar amount. For the year ended August 31, 2024, Stanford's auditor picked 25 students with federal grants. For 4 of them, the university had not reported a code to the government that says whether the student's application had been checked. The [report](https://doresearch.stanford.edu/sites/default/files/2025-05/Stanford%20Uniform%20Guidance%20Report_FY2024_2025-05-29-FINAL.pdf) gives the criteria, condition, cause, and effect, and next to "Questioned Costs" it says "None noted." The opinion on compliance was still unmodified. Stanford wrote a plan to fix the problem, and the [next year's report](https://doresearch.stanford.edu/sites/default/files/2026-05/Stanford%20University%20FY25%20Uniform%20Guidance%20Report_FINAL_2026-MAY-15.pdf) lists the finding as closed.

<MultipleChoice id="MCQ-AUD-01229">

In a sample from a major program of Kodiak Partners, the auditor finds \$12,000 of unallowable costs, not material to the program, and estimates total likely questioned costs at \$38,000. Which of the following must the auditor report in the federal award findings?

- No finding, since known questioned costs are below \$25,000
  > The \$25,000 test looks at known or likely questioned costs. Likely questioned costs of \$38,000 exceed it, so the known questioned costs must be reported.
- No finding, since the noncompliance is immaterial to the program
  > Material noncompliance is one reason to report a finding, but not the only one. Questioned costs above the \$25,000 test must be reported even when the noncompliance is not material.
- [o] A finding that reports the \$12,000 of known questioned costs
  > Likely questioned costs of \$38,000 exceed \$25,000 for this type of compliance requirement, so the auditor reports the known questioned costs, the \$12,000 specifically identified.
- A finding that reports \$50,000, the known plus likely costs
  > The likely questioned costs already include the \$12,000 found in the sample, so adding the two counts it twice.

Federal award findings include significant deficiencies and material weaknesses in internal control over major programs, material noncompliance, known or likely fraud, and known questioned costs whenever known or likely questioned costs exceed \$25,000 for a type of compliance requirement in a major program. The noncompliance here is not material, but likely questioned costs of \$38,000 exceed \$25,000, so the auditor reports a finding with the \$12,000 of known questioned costs, along with the criteria, condition, cause, effect, and a recommendation.

```drawing
id: FIG-AUD-00743
# The $38,000 triggers the finding, and it reports $12,000
text: Bars to compare. Likely questioned costs: $38,000: $12,000 (known, and reported) and $26,000 (estimated). The test: $25,000.
stack max=38000 Likely questioned costs: $38,000
- green 12000 __$12,000__ ;; Known, and reported
- (hatch) 26000 $26,000 ;; Estimated
stack max=38000 The test
- gray 25000 $25,000
```

</MultipleChoice>

### The Auditee's Documents {/* #the-auditees-documents */}

<Picture name="plan" />

The auditee, not the auditor, prepares the **summary schedule of prior audit findings** (the status of findings from earlier audits) and a **corrective action plan** for each current-year finding. The auditor follows up on prior findings, and if the summary schedule materially misrepresents the status of a prior finding, the auditor reports that as a current-year finding. The full reporting package (financial statements, SEFA, auditor's reports, schedule of findings and questioned costs, summary schedule of prior audit findings, and corrective action plan) is submitted electronically to the **Federal Audit Clearinghouse**, together with the **data collection form (Form SF-SAC)**, which summarizes the audit results. The auditee and the auditor each complete and sign their parts of the form.

<MultipleChoice id="MCQ-AUD-01230">

Grizzly County, a county, is assembling the reporting package for its single audit to submit to the Federal Audit Clearinghouse. Its auditor issued an unmodified opinion on the financial statements and identified two findings in a major program. Which of the following documents in the package does the auditor prepare, rather than the county?

- The schedule of expenditures of federal awards
  > The auditee prepares the SEFA, and the auditor reports on whether it is fairly stated in relation to the financial statements as a whole.
- The summary schedule of prior audit findings
  > The auditee prepares this schedule. The auditor follows up on it and reports a current-year finding if it materially misrepresents the status of a prior finding.
- The corrective action plan for current-year findings
  > Management is responsible for fixing the problems the audit found, so the auditee prepares a corrective action plan for each finding.
- [o] The schedule of findings and questioned costs
  > The auditor prepares this schedule: the summary of the auditor's results, the financial statement findings, and the federal award findings and questioned costs.

The single audit reporting package mixes the auditee's documents with the auditor's. Grizzly County prepares the financial statements, the SEFA, the summary schedule of prior audit findings, and a corrective action plan for each current-year finding. The auditor prepares its reports (the opinion on the financial statements with the in-relation-to opinion on the SEFA, the GAGAS report, and the report on compliance and internal control over compliance for major programs) and the schedule of findings and questioned costs. Both complete and sign their parts of the data collection form.

```drawing
id: FIG-AUD-00744
# One package, with papers from two sides
text: Grizzly County prepares: Financial statements and SEFA; Summary schedule of prior audit findings; Corrective action plan. The auditor prepares: Its reports; Schedule of findings and questioned costs.
buckets
- Grizzly County prepares
  - Financial statements and SEFA
  - Summary schedule of prior audit findings
  - Corrective action plan
- The auditor prepares
  - Its reports
  - __Schedule of findings and questioned costs__
[phone]
table Document | Prepared by
- Statements and SEFA | The county
- Prior audit findings | The county
- Corrective action plan | The county
- Findings and questioned costs | __The auditor__
```

</MultipleChoice>

### Submission Deadline {/* #submission-deadline */}

The submission is due by the **earlier of**:

- **30 calendar days** after the auditee receives the auditor's reports, or
- **Nine months** after the end of the audit period

**Example:** Sloth County's fiscal year ends June 30, and it receives the auditor's reports on October 15. The package is due November 14 (30 days after receipt), which is earlier than the nine-month deadline of March 31.

```drawing
id: FIG-AUD-00436
# Sloth County's package is due on the earlier date
text: A timeline. Sloth County's fiscal year ends on June 30, and it receives the auditor's reports on October 15. Thirty days later is November 14, and nine months after year-end is March 31. The earlier date counts, so the package is due on November 14.
slide: aud/15.10/filing/2
timeline 0..9.5 pad=60
- 0.2 w=300 June 30 ;; The fiscal year ends
- 3.7 w=460 October 15 ;; The county gets the reports
- 4.7 ^ w=320 __November 14__ ;; 30 days later
- 9.2 w=320 March 31 ;; Nine months after year-end
```

Late submission keeps an auditee from qualifying as low risk and can lead federal agencies to impose sanctions, such as withholding payments. The auditor, for its part, keeps the audit documentation for at least **three years** after the date of the auditor's reports, longer if a federal agency or pass-through entity asks in writing.

<MultipleChoice id="MCQ-AUD-01231">

Grizzly County, a county, has a fiscal year that ends June 30, Year 1. Its auditor's reports are dated March 10, Year 2, and the county receives them on March 15, Year 2. By what date must the county submit its single audit reporting package to the Federal Audit Clearinghouse?

- July 30, Year 1
  > This counts 30 days from the end of the fiscal year. The 30 days run from the date the auditee receives the auditor's reports.
- [o] March 31, Year 2
  > Nine months after June 30, Year 1, is March 31, Year 2, which comes before 30 days after receipt of the reports (April 14, Year 2).
- April 14, Year 2
  > This is 30 days after the county received the reports, but the deadline is the earlier of that date and nine months after the end of the audit period.
- December 15, Year 2
  > This measures nine months from the date the reports were received. The nine months run from the end of the audit period.

The reporting package is due by the earlier of 30 calendar days after the auditee receives the auditor's reports or nine months after the end of the audit period. Thirty days after March 15, Year 2, is April 14, Year 2; nine months after June 30, Year 1, is March 31, Year 2. The earlier date, March 31, Year 2, controls. The date of the auditor's reports does not affect the deadline. Submitting late would also keep the county from qualifying as a low-risk auditee.

```drawing
id: FIG-AUD-00745
# Two clocks run, and the first to stop sets the date
text: A table. June 30, Year 1: year-end, Runs for: Nine months; Ends: March 31, Year 2. March 15, Year 2: reports received, Runs for: 30 days; Ends: April 14, Year 2.
table Clock starts | Runs for | Ends
- June 30, Year 1: year-end | Nine months | __March 31, Year 2__
- March 15, Year 2: reports received | 30 days | April 14, Year 2
[phone]
table Starts | Runs for | Ends
- Year-end, June 30 | Nine months | __March 31__
- Receipt, March 15 | 30 days | April 14
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| **Threshold** | Single audit required at **\$1,000,000 or more** of federal awards expended (fiscal years beginning on or after October 1, 2024; \$750,000 before) |
| **Governing rules** | Single Audit Act and OMB Uniform Guidance; AICPA auditing standards (GAAS) and Government Auditing Standards (GAGAS) also apply |
| **SEFA** | Prepared by the auditee (including notes on whether the 15% de minimis indirect cost rate was elected); audited in relation to the financial statements as a whole |
| **Type A threshold** | \$1,000,000 for total expenditures up to \$34 million, rising on a sliding scale above that |
| **Major programs** | High-risk Type A, high-risk Type B (capped at one-fourth of low-risk Type A, rounded up; none if zero low-risk Type A), plus enough programs to reach 40% coverage (20% for a low-risk auditee) |
| **Compliance requirements** | 12 types in the Compliance Supplement; test those that are direct and material to each major program |
| **Internal control over compliance** | Plan and perform tests to support a low assessed level of control risk |
| **Reports** | Financial statement and SEFA opinions, GAGAS report, opinion on each major program, report on internal control over compliance |
| **Schedule of findings** | Summary of results, financial statement findings, federal award findings and questioned costs |
| **Submission** | Federal Audit Clearinghouse by the earlier of 30 days after receiving the reports or nine months after year-end |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-01232">

Honeycomb & Hollow LLP is planning the single audit of Bear County, a county. Which AICPA standards set the auditor's requirements for the audit of Bear County's compliance with the requirements of each major program?

- [o] The GAAS requirements for compliance audits
  > GAAS is the foundation of a single audit, and its compliance audit standards add the requirements for the compliance audit of the major programs.
- The GAAS requirements for compliance reports on contracts
  > Those GAAS standards cover a report, given with audited financial statements, on compliance with aspects of contracts or regulations, in the form of negative assurance. A single audit gives an opinion on each major program.
- The SSAEs' requirements for compliance examinations
  > The attestation standards (SSAEs) govern compliance examinations and agreed-upon procedures performed as attestation engagements. A single audit's compliance audit is performed under GAAS.
- The SSARSs' requirements for review engagements
  > The accounting and review standards (SSARSs) govern reviews of financial statements, which give limited assurance. A single audit tests compliance to support an opinion on each major program.

A single audit stacks three layers. GAAS is the foundation, including its compliance audit standards; Government Auditing Standards add ethics, competence, quality management, and the GAGAS reports; and the Uniform Guidance adds major program determination, the SEFA, and the schedule of findings and questioned costs. The audit of compliance with each major program's requirements therefore follows the GAAS requirements for compliance audits, not the attestation standards (SSAEs) or the accounting and review standards (SSARSs).

```drawing
id: FIG-AUD-00746
# Three sets of rules cover compliance, and one fits here
text: A table. Each major program's compliance: GAAS for compliance audits. Covenants, with an audit: GAAS for reports on contracts. Other compliance examinations: SSAEs.
table The CPA's work | Standards
- Each major program's compliance | __GAAS for compliance audits__
- Covenants, with an audit | GAAS for reports on contracts
- Other compliance examinations | SSAEs
[phone]
table The CPA's work | Standards
- Major programs | __GAAS, compliance audits__
- Covenants, with an audit | GAAS, reports on contracts
- Other compliance | SSAEs
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01233">

Polar University, a state university, expends \$50,000,000 of federal awards in the current fiscal year, to which the current Uniform Guidance applies. Last year's in-relation-to opinion on its SEFA was qualified, so it does not qualify as a low-risk auditee. What are the Type A threshold and the minimum amount of federal expenditures its major programs must cover, respectively?

- \$1,000,000; \$20,000,000
  > \$1,000,000 is the threshold for total expenditures of \$1,000,000 to \$34 million. Polar's \$50,000,000 falls in the next tier, where the threshold is 3% of the total.
- \$1,500,000; \$10,000,000
  > This applies 20% coverage, which is only for a low-risk auditee. The qualified SEFA opinion keeps Polar from qualifying, so it needs 40%.
- [o] \$1,500,000; \$20,000,000
  > The threshold is 3% of \$50,000,000, and an auditee that is not low risk needs major programs covering 40% of total federal awards expended.
- \$3,000,000; \$20,000,000
  > \$3,000,000 is the flat threshold for total expenditures over \$100 million to \$1 billion. Polar's total is lower.

Total federal awards expended of \$50,000,000 fall in the over \$34 million to \$100 million tier, so the Type A threshold is 3% × \$50,000,000 = \$1,500,000. A low-risk auditee needs unmodified opinions on its financial statements and SEFA in each of the two preceding audit periods; Polar's qualified SEFA opinion fails that test, so its major programs must cover at least 40% × \$50,000,000 = \$20,000,000.

```drawing
id: FIG-AUD-00747
# One qualified opinion doubles the coverage
text: Bars to compare. For a low-risk auditee: 20%: $10,000,000 and Not required. For Polar: 40%: $20,000,000 and Not required. The Type A threshold is the same either way: 3% of $50,000,000, or $1,500,000.
stack max=50000000 For a low-risk auditee: 20%
- gray 10000000 $10,000,000
- (hatch) 40000000 Not required
stack max=50000000 For Polar: 40%
- green 20000000 __$20,000,000__
- (hatch) 30000000 Not required
small The Type A threshold is the same either way: 3% of $50,000,000, or $1,500,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01234">

In a single audit, 8 of Bear County's 12 Type A programs are low risk. Of six Type B programs above 25% of the Type A threshold, five could be high risk. What is the maximum number of high-risk Type B programs the auditor must identify?

- 1
  > This is one-fourth of the 4 Type A programs that are not low risk. The limit is based on the number of low-risk Type A programs.
- [o] 2
  > The auditor need not identify more high-risk Type B programs than at least one-fourth of the number of low-risk Type A programs (rounded up to the next whole number): 8 ÷ 4 = 2.
- 3
  > This is one-fourth of all 12 Type A programs. The limit counts only the low-risk Type A programs.
- 5
  > This ignores the limit. The auditor is not required to identify more high-risk Type B programs than at least one-fourth of the number of low-risk Type A programs, rounded up.

In Step 3, the auditor risk-assesses the Type B programs that exceed 25% of the Type A threshold, but is not required to identify more high-risk Type B programs as major programs than at least one-fourth of the number of low-risk Type A programs identified in Step 2, rounded up to the next whole number (and if there are zero low-risk Type A programs, no Type B risk assessments are required). Bear County has 8 low-risk Type A programs, so the auditor must identify no more than 2 high-risk Type B programs, even though five could qualify.

```drawing
id: FIG-AUD-00748
# The low-risk Type A programs set the limit for Type B
text: Bars to compare. Low-risk Type A programs: 8: 2 (one-fourth) and 6. Type B programs that could be high risk: 5: 2 (required) and 3 (not required).
stack max=8 Low-risk Type A programs: 8
- green 2 __2__ ;; One-fourth
- gray 6 6
stack max=8 Type B programs that could be high risk: 5
- green 2 __2__ ;; Required
- (hatch) 3 3 ;; Not required
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01235">

The auditor of a major program of Kodiak Partners concludes that controls over the eligibility requirement are likely to be ineffective, a material weakness in internal control over compliance. How does the auditor report the material weakness?

- In an adverse opinion on internal control over compliance
  > The report on internal control over compliance expresses no opinion. It describes the scope of the testing and reports significant deficiencies and material weaknesses.
- Only in the GAGAS report on internal control over financial reporting and on compliance
  > That report covers matters from the financial statement audit. Deficiencies in internal control over a major program's compliance belong in the report on internal control over compliance and in the federal award findings.
- Only in the corrective action plan the auditee prepares
  > The auditee prepares the corrective action plan in response to the auditor's findings. The auditor must report the finding itself.
- [o] In the report on internal control over compliance and as a federal award finding
  > The report on internal control over compliance describes material weaknesses, and the schedule of findings and questioned costs includes them among the federal award findings.

When controls over a compliance requirement are likely to be ineffective, the auditor need not test them but reports the problem as a significant deficiency or material weakness and assesses control risk at the maximum. The material weakness appears in the report on internal control over compliance, which gives no opinion, and in the schedule of findings and questioned costs, whose federal award findings include significant deficiencies and material weaknesses in internal control over major programs. Kodiak then prepares a corrective action plan.

```drawing
id: FIG-AUD-00749
# One material weakness is reported in two places
text: Weak controls over eligibility: Report on internal control over compliance: With no opinion; Schedule of findings and questioned costs: As a federal award finding. Kodiak then prepares a corrective action plan.
tree
- Weak controls over eligibility
  - Report on internal control over compliance ;; With no opinion
  - Schedule of findings and questioned costs ;; As a federal award finding
small Kodiak then prepares a corrective action plan.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01236">

Grizzly County's summary schedule of prior audit findings reports that last year's finding on cash management was fully corrected. The auditor's follow-up shows that the county still draws federal cash weeks before it pays the related costs, so the schedule materially misrepresents the status of the finding. What should the auditor do?

- [o] Report a current-year finding on the misrepresentation
  > When the summary schedule materially misrepresents the status of a prior audit finding, the auditor reports that as a current-year audit finding.
- Revise the summary schedule to show the correct status
  > The auditee, not the auditor, prepares the summary schedule of prior audit findings.
- Prepare a corrective action plan for the county
  > The auditee prepares a corrective action plan for each current-year finding.
- Mention it only in a separate letter to the county's management
  > A material misrepresentation of a prior finding's status must be reported as a current-year audit finding, not left to an informal communication.

The auditee prepares the summary schedule of prior audit findings and the corrective action plan. The auditor follows up on prior findings, and when the summary schedule materially misrepresents the status of a prior finding, the auditor reports that as a current-year finding. The county's continued early drawdowns also bear on the cash management requirement in the current year's compliance testing.

```drawing
id: FIG-AUD-00750
# The county's schedule and the auditor's follow-up disagree
text: A table. The county's schedule says: Fully corrected. The auditor finds: Cash still drawn weeks early. The auditor reports: A current-year finding.
table Last year's finding | Status
- The county's schedule says | Fully corrected
- The auditor finds | Cash still drawn weeks early
- (total) The auditor reports | __A current-year finding__
[phone]
table Last year's finding | Status
- County's schedule | Fully corrected
- Auditor's work | Cash still drawn early
- (total) Auditor reports | __A new finding__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01237">

The single audit reports for Grizzly County's year ended September 30, Year 1, are dated May 12, Year 2. The county received them on May 20 and submitted its reporting package on June 25. By what date was the package due, and can the county be a low-risk auditee for the next year, respectively?

- June 11, Year 2; no
  > This counts 30 days from the date of the auditor's reports. The 30 days run from the date the auditee receives them.
- [o] June 19, Year 2; no
  > The package was due 30 days after the county received the reports, which is earlier than nine months after year-end. Filing on June 25 was late, which bars low-risk status for the next audit.
- June 19, Year 2; yes
  > The due date is right, but low-risk status requires that single audits were submitted on time in each of the two preceding audit periods. Last year's was late.
- June 30, Year 2; yes
  > June 30 is nine months after year-end, but the deadline is the earlier of that date and 30 days after the county received the reports.

The reporting package is due by the earlier of 30 calendar days after the auditee receives the auditor's reports (June 19, Year 2) or nine months after the end of the audit period (June 30, Year 2), so it was due June 19 and the June 25 submission was late. An auditee is low risk only if, in each of the two preceding audit periods, its single audits were performed annually and submitted on time, among other conditions. For the fiscal year ending September 30, Year 2, the preceding periods include the late one, so the county does not qualify.

```drawing
id: FIG-AUD-00751
# The package came in six days late
text: A timeline. May 20: Reports received. June 19: 30 days later: due. June 25: Submitted. June 30: Nine months after year-end. A late package keeps the county from being a low-risk auditee next year.
timeline 0..41 pad=60
- 0 w=300 May 20 ;; Reports received
- 30 w=300 __June 19__ ;; 30 days later: due
- 36 ^ w=300 June 25 ;; Submitted
- 41 w=340 June 30 ;; Nine months after year-end
small A late package keeps the county from being a low-risk auditee next year.
```

</MultipleChoice>
