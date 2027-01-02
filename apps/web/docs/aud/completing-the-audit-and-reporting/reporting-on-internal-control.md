---
uid: aud-reporting-on-internal-control
description: "Integrated audits: the top-down approach, material weaknesses, and the opinion on ICFR. Free AUD chapter with practice questions."
---

# Reporting on Internal Control

<Picture name="locked-files" />

In an ordinary financial statement audit, the auditor considers internal control only to plan the work and never says publicly whether the controls are effective. In an **integrated audit**, the auditor goes further and gives a separate opinion on the effectiveness of the entity's **internal control over financial reporting (ICFR)**. For larger public companies, SOX requires it. This chapter explains when an integrated audit is required, the top-down approach the auditor uses, how deficiencies are classified and communicated, the possible opinions and what the report contains, how the two opinions relate, and the choice between combined and separate reports.

The governing standard for issuers is **PCAOB integrated audit standards (AS 2201)** for an audit of internal control over financial reporting that is integrated with an audit of financial statements. A nonissuer can also engage its auditor for an integrated audit under **AICPA auditing standards (GAAS)**, which follow the same model. Banks subject to FDICIA are a common example.

---

## When an Integrated Audit Is Required {/* #when-an-integrated-audit-is-required */}

<Picture name="shareholders" />

Under SOX Section 404(a), the management of every public company must assess and report on the effectiveness of ICFR each year, using a suitable framework (almost always COSO). A newly public company starts with its second annual report. Under Section 404(b), the company's auditor must also attest to ICFR, but only for **accelerated filers and large accelerated filers**. Smaller public companies (non-accelerated filers) and emerging growth companies provide management's assessment without an auditor's opinion on ICFR.

In an integrated audit, the auditor:

- plans and performs the audit of ICFR together with the audit of the financial statements, so that each audit informs the other;
- forms an opinion on whether the company maintained effective ICFR **as of** its fiscal year-end (a point in time), while the financial statement opinion covers the **period**; and
- opines on the effectiveness of ICFR directly, not on management's assessment of it.

**Example:** Bear Co. is a large accelerated filer. Its auditor issues two opinions each year: one on whether the financial statements are fairly presented for the year, and one on whether Bear Co. maintained effective ICFR as of December 31.

```drawing
id: FIG-AUD-00375
# One opinion covers a year, and the other covers a day
text: A timeline of one fiscal year. The opinion on the financial statements covers the whole year. The opinion on internal control over financial reporting is as of one day, December 31.
slide: aud/13.6/two/2
timeline 0..13.4 pad=0
- year gray 0..12 The fiscal year
- span green 0..12 The financial statements, for the year
- 12 w=440 December 31 ;; Internal control, // as of this day
```

<MultipleChoice id="MCQ-AUD-01002">

Honeycomb & Hollow LLP audits the financial statements of each of the following companies. For which of the following companies does SOX Section 404(b) require the auditor to express an opinion on internal control over financial reporting?

- A non-accelerated filer whose shares trade on a national exchange
  > Non-accelerated filers provide management's assessment of ICFR under Section 404(a), but they are exempt from the auditor attestation in Section 404(b).
- An emerging growth company in its second year after its initial public offering
  > Emerging growth companies are exempt from Section 404(b) while they keep that status, although management still reports on ICFR.
- A privately held manufacturer that borrows heavily from banks
  > SOX applies to public companies. A private company may engage its auditor for an integrated audit under AICPA auditing standards, but SOX does not require one.
- [o] An accelerated filer that is not an emerging growth company
  > Section 404(b) requires the auditor to attest to ICFR for accelerated filers and large accelerated filers that are not emerging growth companies, so this company needs an integrated audit.

Section 404(a) requires the management of every public company to assess and report on ICFR each year. Section 404(b) adds the auditor's attestation, an opinion on ICFR in an integrated audit under PCAOB standards, but only for accelerated and large accelerated filers. Non-accelerated filers and emerging growth companies give management's assessment without an auditor's opinion. A nonissuer may engage its auditor for an integrated audit under AICPA auditing standards (banks subject to FDICIA are a common example), but SOX does not require it.

```drawing
id: FIG-AUD-01340
# The requirement takes three yes answers
text: Questions in order. Is it a public company? If no: Not required, The private manufacturer. Is it an accelerated filer, large or not? If no: Management's report alone. Is it past being an emerging growth company? If no: Management's report alone. At the end: The auditor's opinion, too.
fork
- Is it a public company? | No > Not required ;; The private manufacturer
- Is it an accelerated filer, large or not? | No > Management's report alone
- Is it past being an emerging growth company? | No > Management's report alone
- (end) The auditor's opinion, too
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01003">

Bear Co., a large accelerated filer with a December 31 year-end, has an integrated audit for Year 2. The auditor's report is dated February 25, Year 3, and management's annual report concludes that Bear's internal control over financial reporting (ICFR) is effective. What does the auditor's opinion on ICFR address?

- Whether ICFR operated effectively throughout the year ended December 31, Year 2
  > The financial statement opinion covers a period, but the ICFR opinion speaks as of a point in time, the fiscal year-end.
- [o] Whether Bear maintained effective ICFR as of December 31, Year 2
  > The ICFR opinion addresses whether the company maintained effective ICFR as of its fiscal year-end, and the auditor opines on ICFR directly.
- Whether management's assessment of ICFR is fairly stated in all respects
  > Under PCAOB standards, the auditor opines on the effectiveness of ICFR itself, not on management's assessment, although it evaluates management's report.
- Whether ICFR was effective as of the date of the auditor's report
  > The opinion speaks as of the fiscal year-end, December 31, Year 2, not the report date of February 25, Year 3.

In an integrated audit, the auditor forms two opinions: whether the financial statements are fairly presented for the period, and whether the company maintained effective ICFR as of its fiscal year-end, a point in time. PCAOB standards have the auditor opine on the effectiveness of ICFR directly rather than on management's assessment of it. Bear's ICFR opinion therefore speaks as of December 31, Year 2, not over the year and not as of the report date.

</MultipleChoice>

---

## The Top-Down, Risk-Based Approach {/* #the-top-down-risk-based-approach */}

The auditor does not test every control. PCAOB standards require a **top-down approach** that focuses on the controls that matter most:

1. **Begin at the financial statement level**, with an understanding of the overall risks to ICFR.
2. **Evaluate entity-level controls**, which can affect how much testing is needed at the process level.
3. **Identify significant accounts and disclosures and their relevant assertions**, those with a reasonable possibility of containing a material misstatement.
4. **Understand the likely sources of misstatement**, usually by performing walkthroughs that follow a transaction from initiation through recording.
5. **Select the controls to test**, those that address the risk of misstatement for each relevant assertion, and test their design and operating effectiveness.

The amount of evidence the auditor needs for each control depends on the risk associated with it. Higher-risk controls get more testing, and the auditor can use the work of others, such as internal auditors, for lower-risk areas.

```drawing
id: FIG-AUD-00376
# From the whole company down to the controls to test
text: A funnel with five levels, each narrower than the one above it. The financial statements as a whole, entity-level controls, significant accounts and assertions, likely sources of misstatement, and, at the bottom, the controls to test.
slide: aud/13.6/path
svg h=450
<path d="M90 4H1590L1567.2 80H112.8Z" fill="var(--track)" /><text x="840" y="55" text-anchor="middle">The financial statements as a whole</text>
<path d="M195 94H1485L1462.2 170H217.8Z" fill="var(--track)" /><text x="840" y="145" text-anchor="middle">Entity-level controls</text>
<path d="M300 184H1380L1357.2 260H322.8Z" fill="var(--track)" /><text x="840" y="235" text-anchor="middle">Significant accounts and assertions</text>
<path d="M405 274H1275L1252.2 350H427.8Z" fill="var(--track)" /><text x="840" y="325" text-anchor="middle">Likely sources of misstatement</text>
<path d="M560 364H1120L1097.2 440H582.8Z" fill="var(--tint)" /><text x="840" y="415" text-anchor="middle" font-weight="500">Controls to test</text>
[phone]
svg w=760 h=470
<path d="M0 4H760L736 84H24Z" fill="var(--track)" /><text x="380" y="57" text-anchor="middle">The financial statements as a whole</text>
<path d="M14 98H746L722 178H38Z" fill="var(--track)" /><text x="380" y="151" text-anchor="middle">Entity-level controls</text>
<path d="M28 192H732L708 272H52Z" fill="var(--track)" /><text x="380" y="245" text-anchor="middle">Significant accounts and assertions</text>
<path d="M60 286H700L676 366H84Z" fill="var(--track)" /><text x="380" y="339" text-anchor="middle">Likely sources of misstatement</text>
<path d="M170 380H590L566 460H194Z" fill="var(--tint)" /><text x="380" y="433" text-anchor="middle" font-weight="500">Controls to test</text>
```

**Entity-level controls** include controls related to the control environment; controls over management override; the company's risk assessment process; centralized processing and controls, including shared service centers; controls that monitor results of operations; controls that monitor other controls, such as internal audit, the audit committee, and self-assessment programs; controls over the **period-end financial reporting process**; and policies on significant business control and risk management practices. Some are precise enough to prevent or detect misstatements on their own; others, like the control environment, matter because they affect how well every other control works.

<MultipleChoice id="MCQ-AUD-01004">

In planning the integrated audit of Polar Inc., an issuer, the auditor follows the top-down approach and evaluates entity-level controls before selecting the process-level controls to test. Which of the following is an entity-level control?

- [o] Controls over the period-end financial reporting process
  > PCAOB standards list controls over the period-end financial reporting process among entity-level controls, because the process that produces the financial statements affects every significant account and disclosure.
- Matching vendor invoices to purchase orders and receiving reports
  > The three-way match is a process-level control in the expenditure cycle, addressing specific assertions about purchases and payables.
- Approving customer credit before goods are shipped to them
  > Credit approval is a process-level control in the revenue cycle, addressing the collectibility, and so the valuation, of receivables.
- Comparing physical inventory counts with the perpetual records
  > Comparing counts with the perpetual records is a process-level control over the existence and accuracy of inventory.

The top-down approach begins at the financial statement level and evaluates entity-level controls before moving to significant accounts, their relevant assertions, and the process-level controls that address them. Entity-level controls include the control environment, controls over management override, the risk assessment process, centralized processing and controls, controls that monitor results of operations and other controls (such as internal audit and the audit committee), controls over the period-end financial reporting process, and policies on significant business control and risk management practices. Strong entity-level controls can reduce the testing needed at the process level, and the period-end financial reporting process is always an important one to evaluate.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01005">

In the integrated audit of Grizzly Industries, an issuer, the auditor has evaluated entity-level controls and identified revenue as a significant account, with occurrence and cutoff as relevant assertions. The auditor now wants to understand the likely sources of misstatement in revenue before selecting the controls to test. Which of the following procedures would the auditor usually perform for this purpose?

- Confirming year-end receivable balances with a sample of customers
  > Confirmations are substantive evidence about receivables. They do not show how sales are initiated, processed, and recorded, or where errors could arise.
- [o] Performing a walkthrough of a sale from initiation through recording
  > Following a transaction from initiation through recording, using the same documents and technology as company personnel, is usually how the auditor understands the likely sources of misstatement.
- Testing the operating effectiveness of every control in the revenue cycle
  > The top-down approach tests the controls that address the risk for each relevant assertion, not every control, and it selects them only after understanding the likely sources of misstatement.
- Reevaluating the control environment and other entity-level controls
  > Entity-level controls were evaluated earlier in the top-down approach. They do not trace how a sale is processed or show where a misstatement in revenue could arise.

Under PCAOB standards, the top-down approach begins at the financial statement level, evaluates entity-level controls, identifies significant accounts and disclosures and their relevant assertions, has the auditor understand the likely sources of misstatement, and then selects the controls to test. Walkthroughs, which follow a transaction from initiation through recording, are usually the way the auditor gains that understanding. Confirmations are substantive procedures, and the auditor tests the controls that matter rather than every control.

```drawing
id: FIG-AUD-01341
# One sale, followed from start to finish
text: A timeline. The order: Is the sale real? Shipping: Did it happen? The invoice: In the right period? The records: Revenue. Where could an error get in? A control there is one to test.
timeline 0..12 pad=40
- 1 w=300 The order ;; __Is the sale real?__
- 4.4 w=300 Shipping ;; Did it happen?
- 7.8 w=300 The invoice ;; In the right period?
- 11 w=300 The records ;; Revenue
small Where could an error get in? A control there is one to test.
```

</MultipleChoice>

### How Precise an Entity-Level Control Is {/* #how-precise-an-entity-level-control-is */}

An entity-level control can save testing further down, but how much it saves depends on its **precision**: how small a misstatement it would catch, and how reliably. There are three kinds.

| Kind of entity-level control | Example | Effect on testing |
|---|---|---|
| Indirect | The tone at the top | It changes how much testing other controls need, but does not replace it |
| Monitors other controls | Internal audit checks that a control is performed | The auditor may test that control less |
| Precise enough by itself | A review that would catch a material misstatement in time | No further testing may be needed for that risk |

**Example:** At Panda Supply Inc., a misstatement of \$800,000 is material. Two people do a review every month.

- **Payroll:** The controller compares each warehouse's pay with its staff and follows up any difference over \$20,000. This review is precise enough to catch a material misstatement. If it works, the auditor may not need to test another control over that risk.
- **Purchases:** The CFO compares total spending with the budget and follows up any difference over \$2.5 million. A misstatement of \$1 million is material, and the review would let it pass, so the auditor still tests controls over individual purchases.

The rank of the person who does a review says little about its precision. What counts is the detail the reviewer looks at, how closely it is tied to an account and an assertion, and the size of the difference that gets followed up.

### From Significant Accounts to the Controls Tested {/* #from-significant-accounts-to-the-controls-tested */}

The auditor picks significant accounts and relevant assertions **before** considering the controls over them. "The controls are good, so inventory is not significant" has the order backward: inventory is significant because a material misstatement is reasonably possible, and that is why its controls are worth testing.

A small balance can be significant too, when the risk is that something is missing. Panda Supply reports accrued liabilities of \$180,000, far below its \$800,000 materiality. The balance can be overstated by no more than \$180,000, but nothing on the books says how much was left out. Prepaid insurance of \$90,000, a simple asset that could only be overstated by its own small amount, may not be significant at all.

Then, for each relevant assertion, the auditor tests **enough controls to address the risk, and no more**. Suppose the risk is a sale recorded in the wrong year. The system will not bill a customer until the truck leaves, and a clerk also compares the two dates by hand. Either control covers the risk, so the second is **redundant**, and the auditor can test only the first. A third control, a manager's monthly look at the list of bills, is not precise enough to catch a few bills dated too early, so testing it would add little.

Last year's tests do not carry over by themselves. The opinion on ICFR speaks as of this year-end, so the auditor tests the selected controls each year, although what it learned before can change how much testing is needed.

### Timing of Tests and Changes in Controls {/* #timing-of-tests-and-changes-in-controls */}

<Picture name="calendar" />

Because the opinion on ICFR speaks as of year-end, timing matters. Testing a control over a longer period gives more evidence than testing it over a short one, and testing closer to year-end gives more evidence than testing earlier in the year. The auditor balances the two: it tests close enough to year-end to support an opinion as of that date, over a period long enough to show that the control operates effectively.

When the auditor tests controls at an interim date, it determines what **additional evidence** it needs about how they operated during the **remaining period**. That roll-forward depends on the specific control and its risks, the results of the interim tests, how much evidence they provided, the length of the remaining period, and the possibility of significant changes in ICFR since the interim date. A low-risk control with clean interim results and a short remaining period needs less additional evidence than a high-risk control tested months before year-end.

Management may also change a control before year-end, often to fix a deficiency. If the new control achieves the control objective and has been in effect long enough for the auditor to test its design and operating effectiveness, the auditor need not test the superseded control for the ICFR opinion. The superseded control can still matter in the financial statement audit, which covers the whole year: if the auditor's control risk assessment depends on it, the auditor tests it too.

**Example.** In June, Grizzly Industries' auditor finds that the review of manual journal entries is not being performed, a deficiency that would be a material weakness if it still existed at year-end. Grizzly puts a new review process in place in August, and the auditor tests it in November and December and finds it designed and operating effectively. With no other material weakness, the opinion on ICFR as of December 31 is unqualified. For the months before August, the auditor does not rely on the journal entry review in the financial statement audit and tests journal entries substantively instead.

```drawing
id: FIG-AUD-00377
# Grizzly fixes its controls before December 31
text: A timeline for Grizzly Industries. In June, the auditor finds that nobody reviews manual journal entries. In August, a new review starts. In November and December, the auditor tests it. On December 31, with no other material weakness, the opinion on internal control is unqualified. For the months before August, the auditor tests journal entries substantively in the audit of the statements.
slide: aud/13.6/time
timeline 0..13.6 pad=0
- year gray 0..12 The fiscal year
- 5.5 w=300 June ;; No review of // journal entries
- 7.6 w=300 August ;; A new review
- 12 w=380 December 31 ;; The opinion on // ICFR is unqualified
- span gray 0..7.6 Substantive tests of entries
- span green 10..12 Control tests
```

<RealExample logos="macys" title="A weakness fixed by the last day of the year">

Macy's shows how much one day decides. In the fall of 2024, it found a material weakness. In December, it said that its report on ICFR as of February 3, 2024, and its auditor's opinion on it, ["should no longer be relied upon."](https://www.sec.gov/Archives/edgar/data/794367/000162828024050691/n-20241211.htm) The statements for that year were not withdrawn. Macy's put new controls in place and tested them, and management concluded that the weakness was fixed as of February 1, 2025, the last day of the next fiscal year. So [the auditor's next opinion on ICFR](https://www.sec.gov/Archives/edgar/data/794367/000162828025014315/m-20250201.htm) was clean.

</RealExample>

<MultipleChoice id="MCQ-AUD-01006">

Honeycomb & Hollow LLP performs the integrated audit of Polar Inc., an issuer with a December 31 year-end. It tests the operating effectiveness of Polar's controls over revenue as of September 30 and finds them effective. What should Honeycomb do about the period from October 1 to December 31?

- [o] Determine what additional evidence it needs about the remaining period
  > When the auditor tests controls at an interim date for an opinion as of year-end, it determines what additional evidence it needs about their operation during the remaining period, considering the risks, the interim results, the length of the period, and any changes.
- Nothing, because controls found effective at an interim date are presumed to stay so
  > The opinion speaks as of December 31, not September 30. Controls can change or break down, so the auditor obtains additional evidence for the remaining period.
- Retest every revenue control from the beginning of the year as of December 31
  > The interim tests still count. The auditor obtains only the additional evidence the remaining period calls for, not a full repetition of the testing.
- Rely only on management's representation that the controls did not change
  > A representation by itself does not show how controls operated. The auditor decides what additional evidence about the remaining period it needs, based on risk and the other factors.

The opinion on ICFR speaks as of year-end, so evidence from interim tests has to be carried forward. PCAOB standards require the auditor to determine what additional evidence it needs about the operation of the controls for the remaining period. The answer depends on the specific control and its risks, the interim results, the evidence obtained at the interim date, the length of the remaining period, and the possibility of significant changes in ICFR since then. For Polar, the auditor plans roll-forward procedures for October through December rather than repeating the year's testing or relying on a representation.

```drawing
id: FIG-AUD-01342
# The tests stop in September, and the opinion does not
text: A timeline. January 1. September 30: Controls tested. December 31: The opinion. A period: Tests of controls. A period: More evidence?
timeline 0..12 pad=40
- 0 w=260 January 1
- 9 w=300 September 30 ;; Controls tested
- 12 w=260 December 31 ;; The opinion
- span green 0..9 Tests of controls
- span gray 9..12 __=yellow More evidence?__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01007">

The auditor of Bear Co., an issuer with a December 31, Year 2, year-end, finds its only material weakness in May, an unperformed inventory reconciliation. In July, Bear automates it, and fourth-quarter tests show it is effective. What opinion should the auditor express on internal control over financial reporting (ICFR)?

- Adverse, because a material weakness existed during Year 2
  > The ICFR opinion speaks as of year-end, not over the year. By December 31, Year 2, the missed reconciliation had been replaced by an effective control.
- Qualified, excepting the months before the new control began
  > There is no qualified opinion on ICFR, and the opinion does not cover parts of the year. It speaks as of December 31, Year 2.
- [o] Unqualified, because the new control was effective as of year-end
  > The new control achieves the objective and was in effect long enough for the auditor to test its design and operating effectiveness, so no material weakness existed as of December 31, Year 2.
- A disclaimer, because the old reconciliation can no longer be tested
  > The auditor need not test a superseded control for the ICFR opinion when the replacement has been in effect long enough to test. Nothing restricted the scope of the audit.

The opinion on ICFR speaks as of a point in time. When management replaces a deficient control before year-end, and the new control achieves the control objective and has operated long enough for the auditor to test its design and operating effectiveness, the auditor need not test the superseded control for the ICFR opinion. Bear's automated reconciliation was effective at December 31, Year 2, and no other material weakness exists, so the opinion is unqualified. In the financial statement audit, the auditor cannot rely on the reconciliation for the months before July and responds with substantive procedures for that period.

</MultipleChoice>

---

## Classifying Control Deficiencies {/* #classifying-control-deficiencies */}

PCAOB standards use three levels of severity.

| Classification | Definition |
|---|---|
| **Deficiency** | The design or operation of a control does not allow management or employees, in the normal course of performing their assigned functions, to prevent or detect misstatements on a timely basis |
| **Significant deficiency** | A deficiency, or combination of deficiencies, that is less severe than a material weakness, yet important enough to merit attention by those responsible for oversight of the company's financial reporting |
| **Material weakness** | A deficiency, or combination of deficiencies, such that there is a **reasonable possibility** that a material misstatement of the company's annual or interim financial statements will not be prevented or detected on a timely basis |

A **reasonable possibility** exists when the likelihood is either "reasonably possible" or "probable," as those terms are used in ASC 450. In other words, the test is whether the chance is more than remote. Severity depends on the likelihood and magnitude of what *could* go wrong, not on whether a misstatement actually occurred.

Some situations are **indicators of a material weakness**: fraud of any size by senior management; a restatement of previously issued financial statements to correct a material misstatement; a material misstatement found by the auditor that the company's controls would not have caught; and ineffective oversight of financial reporting by the audit committee.

**Example:** During Polar Inc.'s integrated audit, the auditor finds that the accounts payable clerk who processes cash disbursements also prepares the bank reconciliation, and no one reviews it. No compensating control exists, and the cash balance is material. Because there is a reasonable possibility that a material misstatement of cash would not be prevented or detected, the deficiency is a **material weakness**.

```drawing
id: FIG-AUD-00378
# Is Polar's deficiency a material weakness?
text: Three questions, in order, about Polar Inc. Is a misstatement reasonably possible? Yes: one clerk pays the bills and reconciles the bank account. Could it be material? Yes: the cash balance is material. Would it go undetected? Yes: nobody reviews the reconciliation. So it is a material weakness. If any answer were no, it would be a less severe deficiency.
slide: aud/13.6/weak/3
fork
- Is a misstatement reasonably possible? ;; One clerk pays bills and reconciles | No > A less severe deficiency
- Could it be material? ;; The cash balance is material | No > A less severe deficiency
- Would it go undetected? ;; Nobody reviews the reconciliation | No > A less severe deficiency
- (end) Material weakness
```

<MultipleChoice id="MCQ-AUD-01008">

During an integrated audit of Grizzly Industries, an issuer, the auditor is evaluating the severity of the control deficiencies it has identified. Which of the following findings is an indicator of a material weakness in internal control over financial reporting?

- Retrospective adjustment of prior years for a voluntary change in accounting principle
  > Applying a new principle retrospectively is not the correction of an error. The indicator is a restatement of previously issued statements to correct a material misstatement.
- An immaterial misstatement that the company's own controls detected and corrected
  > A misstatement that the company's controls caught is evidence that the controls work. The indicator is a material misstatement found by the auditor that the company's controls would not have caught.
- A deficiency in a control over an account with only a remote chance of misstatement
  > A material weakness requires at least a reasonable possibility, meaning more than remote, of a material misstatement. A deficiency with only a remote chance does not meet that test.
- [o] Fraud, of any amount, committed by a member of senior management
  > Fraud by senior management is an indicator whatever its size, because it calls the control environment and the tone at the top into question.

PCAOB standards list four indicators of a material weakness: fraud of any magnitude on the part of senior management; a restatement of previously issued financial statements to correct a material misstatement; a material misstatement in the current period, found by the auditor, that the company's controls would not have detected; and ineffective oversight of financial reporting and ICFR by the audit committee. An indicator points strongly toward a material weakness, and the auditor then evaluates the deficiency's severity. The other three findings involve no error correction, a misstatement the controls caught, and a risk that is only remote.

</MultipleChoice>

### Likelihood, Magnitude, and Compensating Controls {/* #likelihood-magnitude-and-compensating-controls */}

PCAOB standards give the auditor specific factors for the two questions behind every classification.

**Likelihood.** Whether a misstatement is reasonably possible depends on factors such as the nature of the accounts, disclosures, and assertions involved; how susceptible the related asset or liability is to loss or fraud; how much subjectivity, complexity, or judgment the amount requires; how the control interacts with other controls, including whether they are interdependent or redundant; how the deficiencies interact; and the possible future consequences of the deficiency. The auditor need not express the likelihood as a percentage. Deficiencies that affect the same account, disclosure, relevant assertion, or component of internal control can together be a material weakness even if each alone is less severe.

**Magnitude.** The size of the potential misstatement depends on the financial statement amounts or total of transactions exposed to the deficiency and on the volume of activity in the current period or expected in future periods. The maximum amount by which an account balance or total of transactions can be **overstated** is generally its recorded amount, but an **understatement** can be larger. A small recorded balance does not limit how much may have been left out.

<Picture name="notes-check" />

**Compensating controls.** The auditor considers compensating controls, but one mitigates a deficiency only if it operates at a level of **precision** that would prevent or detect a misstatement that could be material.

PCAOB standards also have the auditor consider what would satisfy prudent officials in the conduct of their own affairs. A deficiency that might keep prudent officials from concluding that they have reasonable assurance that transactions are recorded as necessary to prepare financial statements in conformity with GAAP is an indicator of a material weakness.

**Example.** Polar Inc.'s controls over the completeness of accrued liabilities do not operate. The recorded balance is only \$90,000, against materiality of \$500,000, but unrecorded liabilities could be far larger. The CFO's quarterly review of total expenses flags only variances above \$2 million, so it is too coarse to catch a \$500,000 omission and does not compensate. The auditor concludes that a material misstatement is reasonably possible, so the deficiency is a material weakness.

```drawing
id: FIG-AUD-00379
# Which missing liabilities would anybody notice?
text: A bar for the size of a missing liability at Polar Inc. Under $500,000 is not material. From $500,000 to $2 million is material, and no control catches it. The CFO's review flags only variances above $2 million.
stack max=2500 The size of a missing liability
- gray 500 Under $500,000 ;; Not material
- (hatch) 1500 $500,000 to $2 million ;; __=yellow Material, and no control catches it__
- green 500 Above $2 million ;; The CFO's // review flags it
```

<MultipleChoice id="MCQ-AUD-01009">

The auditor of Kodiak Partners, an issuer, finds that no control addressed the completeness of accrued liabilities, recorded at \$80,000. The controller argues that this cannot be a material weakness because the balance is far below materiality of \$400,000. Which response is appropriate?

- Agree, because a misstatement cannot exceed the recorded balance
  > The recorded amount generally caps how much a balance can be overstated, not understated. A completeness deficiency is about liabilities left out, which can exceed the amount recorded.
- [o] Disagree, because unrecorded liabilities could exceed the recorded balance
  > The magnitude of a potential understatement is not limited by the recorded amount. With no control over completeness, unrecorded liabilities could exceed \$400,000.
- Agree, because severity depends on the misstatements actually found
  > Severity depends on whether there is a reasonable possibility that the controls will fail to prevent or detect a material misstatement, not on whether one has been found.
- Disagree, because every deficiency in controls over liabilities is a material weakness
  > Classification depends on the likelihood and magnitude of the potential misstatement in each case. No account makes every deficiency in its controls a material weakness.

In evaluating magnitude, the maximum amount by which an account balance can be overstated is generally its recorded amount, but understatements could be larger. Kodiak's deficiency concerns completeness: liabilities that should be recorded but are not. The \$80,000 balance therefore says nothing about how large the omission could be, and with no other control over completeness, a misstatement above the \$400,000 materiality may be reasonably possible. If so, the deficiency is a material weakness, whatever the recorded balance.

```drawing
id: FIG-AUD-01343
# What is missing can be larger than what is there
text: Three bars. Materiality is $400,000. If the liability is too high, it can be wrong by at most the $80,000 recorded. If liabilities are missing, the amount has no limit, and it may be more than materiality.
stack max=600000 Materiality
- gray 400000 $400,000
stack max=600000 Most that it can be too high
- gray 80000 $80,000 ;; All that is recorded
stack max=600000 Most that it can be too low
- (hatch) 600000 __No limit__ ;; Nobody checks what is missing
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01010">

The auditor of Grizzly Industries, an issuer, finds that its three-way match was not performed. Management cites the CFO's monthly review of expense variances greater than \$3 million as a compensating control. Materiality is \$1 million. How should the auditor treat the review in evaluating the deficiency?

- [o] As no mitigation, because it is too imprecise to catch a material misstatement
  > A compensating control mitigates a deficiency only if it operates at a level of precision that would prevent or detect a misstatement that could be material. A review that looks only at variances above \$3 million would miss a \$1 million misstatement.
- As full mitigation, because a review by a senior officer always compensates
  > Who performs a review does not decide whether it compensates. What matters is whether it is precise enough to catch a material misstatement.
- As full mitigation, because the review was performed every month of the year
  > A control can operate every month and still be too coarse. Frequency does not make up for a threshold three times materiality.
- As no mitigation, because only automated controls can compensate for manual ones
  > Manual controls can compensate for other controls. This review fails because of its precision, not because it is manual.

PCAOB standards require the auditor to evaluate the effect of compensating controls in determining whether a deficiency is a material weakness, and a compensating control has a mitigating effect only if it operates at a level of precision that would prevent or detect a misstatement that could be material. The CFO investigates only variances above \$3 million, three times the \$1 million materiality, so a material misstatement of purchases could pass unnoticed. The review does not reduce the severity of the missing three-way match.

</MultipleChoice>

### Testing a Compensating Control {/* #testing-a-compensating-control */}

When a control fails, management often answers that another control would have caught the mistake. The auditor asks three questions before giving that second control any credit:

1. **Does it address the same risk?** It has to catch the kind of misstatement that the broken control was there to stop, for the same assertion.
2. **Does it really work?** The auditor tests it, as it would test any control it relies on. Asking the person who performs it is not enough, and neither is a test that finds months when nobody did it.
3. **Is it precise enough?** It has to catch a misstatement that could be material. The reviewer's title and how often the review is done do not change its precision. A lower threshold does.

<Picture name="wrong-net-for-fish" />

If all three answers are yes, the deficiency is less severe, and a material weakness may become a significant deficiency. It does not go away: the first control is still broken, so the auditor still classifies it and communicates it. A single no means that the second control changes nothing.

**Example.** Polar Kayak Co. is an issuer, and materiality is \$400,000. Its auditor finds four deficiencies:

| What failed | The second control | Classification |
|---|---|---|
| In December, nobody checked that every bill was recorded | The CFO reviews costs each month and asks about differences over \$1,500,000: not precise enough | Material weakness |
| Nobody checks the unit costs in the inventory system | Every kayak is counted at year-end: a different assertion | Material weakness |
| Many of the year's \$5,000,000 of purchase orders lack a second signature | The controller checks every order each month against the budget and the supplier list, and the auditor's tests find no exceptions: passes all three | Significant deficiency |
| Nobody approves one shop's fuel card, which spends \$15,000 a year | None, and none is needed, because the amount cannot be material | Deficiency |

The second row is the easiest to miss. Suppose the system says that 2,500 kayaks cost \$500 each when they really cost \$300. The count gets the number of kayaks exactly right, which supports **existence**, and inventory is still overstated by \$200 × 2,500 = \$500,000, an error in **valuation**.

The last row has an exception. If a senior manager had used the fuel card to steal, the amount would not matter: fraud by senior management, of any size, is an indicator of a material weakness.

---

## Communicating Deficiencies {/* #communicating-deficiencies */}

<Picture name="review-talk" />

PCAOB standards require the auditor to communicate **in writing**:

- **all material weaknesses** to management and the audit committee, before the report on ICFR is issued;
- **all significant deficiencies** to the audit committee; and
- **all deficiencies** of any severity to management, informing the audit committee that this communication was made.

That goes further than AICPA auditing standards in a financial statement audit of a nonissuer, where only significant deficiencies and material weaknesses must be communicated in writing, and other deficiencies that merit management's attention may be communicated orally (see [Misstatements and Internal Control Deficiencies](./misstatements-and-internal-control-deficiencies.md#communicating-deficiencies)).

If the auditor concludes that the audit committee's oversight of financial reporting and ICFR is ineffective, the auditor communicates that conclusion in writing to the board of directors. And because an audit of ICFR does not give assurance that every lesser deficiency was found, the auditor may not issue a report stating that no deficiencies less severe than a material weakness were noted.

**Example:** Grizzly Industries' auditor identifies three deficiencies in the revenue cycle, one of which is a significant deficiency. The auditor communicates all three to management in writing, tells the audit committee it has done so, and communicates the significant deficiency to the audit committee in writing. None of the deficiencies, alone or in combination, is a material weakness, so the opinion on ICFR is unqualified.

<MultipleChoice id="MCQ-AUD-01011">

During the integrated audit of Polar Inc., an issuer, the auditor concludes that the audit committee's oversight of Polar's external financial reporting and internal control over financial reporting is ineffective. To whom must the auditor communicate this conclusion in writing?

- The audit committee
  > The conclusion concerns the audit committee itself, so it goes to the body to which the committee answers.
- [o] The board of directors
  > PCAOB standards require the auditor to communicate in writing to the board of directors a conclusion that the audit committee's oversight is ineffective.
- The chief financial officer
  > The audit committee oversees management, not the other way around. A conclusion about the committee goes to the board.
- The Securities and Exchange Commission
  > PCAOB standards direct this communication to the company's board of directors, not to a regulator.

PCAOB standards require written communication of material weaknesses to management and the audit committee, significant deficiencies to the audit committee, and all deficiencies to management. Ineffective oversight by the audit committee is also an indicator of a material weakness, and because the conclusion concerns the committee itself, the auditor communicates it in writing to the board of directors.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01012">

In the integrated audit of Panda Industries, an issuer, the auditor identifies five control deficiencies in the expenditure cycle. None of them, alone or in combination, is a significant deficiency or a material weakness. What must the auditor do about these deficiencies?

- Communicate them in writing to the audit committee before the report
  > Written communication to the audit committee is required for significant deficiencies and material weaknesses. Lesser deficiencies go to management.
- Do nothing, because deficiencies below a significant deficiency are not reported
  > PCAOB standards require the auditor to communicate all deficiencies to management, whatever their severity.
- [o] Communicate them in writing to management and inform the audit committee
  > PCAOB standards require the auditor to communicate all deficiencies to management in writing and to tell the audit committee that it has done so.
- Communicate them orally to management, documenting the discussion
  > In a nonissuer's financial statement audit, AICPA auditing standards allow oral communication of deficiencies that merit management's attention, but PCAOB standards require every deficiency to be communicated to management in writing.

PCAOB standards call for three written communications: material weaknesses to management and the audit committee before the ICFR report is issued, significant deficiencies to the audit committee, and all deficiencies, of any severity, to management, with notice to the audit committee that the communication was made. Lesser deficiencies are not reported publicly and do not affect the ICFR opinion, but management must still hear about them in writing.

</MultipleChoice>

---

## The Opinion on Internal Control {/* #the-opinion-on-internal-control */}

The auditor forms the opinion by evaluating evidence from all sources: its own tests of controls, the misstatements found in the financial statement audit, and every deficiency identified. It also evaluates whether management's annual report on ICFR contains the required elements and is properly presented. The opinion on ICFR has only three possible forms.

| Situation | Opinion on ICFR |
|---|---|
| No material weakness | **Unqualified**: the company maintained, in all material respects, effective ICFR |
| Significant deficiencies only | **Unqualified** (the deficiencies are communicated to the audit committee, not reported publicly) |
| One or more material weaknesses | **Adverse** |
| Restriction on the scope of the engagement | **Disclaimer**, or withdrawal from the engagement |

<Picture name="one-chair-broken" />

There is no qualified opinion on ICFR. ICFR is either effective or it is not, and a single material weakness means it is not. When the opinion is adverse, the report includes the definition of a material weakness, states that one or more material weaknesses have been identified, and identifies them as described in management's assessment. If management's assessment does not include a material weakness the auditor found, the report says so and describes it.

:::warning

A financial statement opinion can be qualified; an ICFR opinion cannot. A material weakness always leads to an **adverse** ICFR opinion, and a scope limitation leads to a **disclaimer** or withdrawal.

:::

<MultipleChoice id="MCQ-AUD-01013">

The management of Kodiak Partners, an issuer, refuses to let the auditor test controls at a subsidiary with 40% of consolidated revenue, and no other evidence about them is available. No material weaknesses were found elsewhere. How should the auditor report on internal control over financial reporting (ICFR)?

- Express a qualified opinion on ICFR that excepts the subsidiary
  > There is no qualified opinion on ICFR. A restriction on the scope of the engagement leads to a disclaimer or to withdrawal.
- Express an adverse opinion on ICFR because of the restriction
  > An adverse opinion responds to a material weakness, and none has been identified. The problem here is missing evidence.
- [o] Disclaim an opinion on ICFR or withdraw from the engagement
  > When a restriction on the scope of the engagement keeps the auditor from obtaining sufficient evidence, PCAOB standards call for a disclaimer of opinion or withdrawal.
- Express an unqualified opinion based on the controls it tested
  > An unqualified opinion requires sufficient evidence about ICFR as a whole, and controls over 40% of revenue were not tested.

The opinion on ICFR has only three forms: unqualified when no material weakness exists, adverse when one or more material weaknesses exist, and a disclaimer when a scope restriction keeps the auditor from obtaining sufficient evidence, in which case the auditor may instead withdraw. There is no qualified ICFR opinion. Management's restriction blocks evidence about controls over a large part of Kodiak, so the auditor disclaims or withdraws.

```drawing
id: FIG-AUD-01344
# Three opinions on internal control, and none is qualified
text: Questions in order. Could the auditor get the evidence it needs? (Not for 40% of revenue). If no: Disclaim or withdraw. Is there a material weakness? If yes: Adverse opinion. At the end: Unqualified opinion.
fork
- Could the auditor get the evidence it needs? ;; Not for 40% of revenue | No > __Disclaim or withdraw__
- Is there a material weakness? | Yes > Adverse opinion
- (end) Unqualified opinion
```

</MultipleChoice>

### What the Report Contains {/* #what-the-report-contains */}

The report on ICFR follows the same plan as the PCAOB report on the financial statements. The **Opinion on Internal Control over Financial Reporting** section states whether the company maintained, in all material respects, effective ICFR as of year-end, **based on** the criteria management used, usually the COSO 2013 framework. The **Basis for Opinion** section identifies management's report on ICFR, states that management is responsible for maintaining effective ICFR and for assessing it, gives the firm's PCAOB registration and independence, and describes the audit: obtaining an understanding of ICFR, assessing the risk that a material weakness exists, and testing and evaluating the design and operating effectiveness of controls based on that risk. A section titled **Definition and Limitations of Internal Control over Financial Reporting** defines ICFR and warns that, because of its inherent limitations, ICFR may not prevent or detect misstatements, and that controls judged effective today may become inadequate as conditions change.

A material weakness is not the only reason to change the report. PCAOB standards also require a modification when, for example, elements of management's report are incomplete or improperly presented, the scope of the engagement is restricted, the auditor relies on and refers to another auditor's report for part of the company, or management's report includes additional information, such as the corrective actions it has taken since year-end. In the last case the auditor disclaims an opinion on that additional information.

<MultipleChoice id="MCQ-AUD-01014">

Grizzly Industries, an issuer, has a material weakness in inventory controls at December 31, Year 2, and its auditor's opinion on internal control over financial reporting (ICFR) is adverse. Management's ICFR report describes corrective actions taken in January, Year 3. How should the auditor's report deal with this information?

- Express an opinion that the corrective actions are effective
  > The corrective actions came after year-end and were not part of what the auditor audited. PCAOB standards do not call for an opinion on them.
- Change the ICFR opinion to unqualified, since the weakness was fixed
  > The opinion speaks as of December 31, Year 2, when the weakness existed. Fixing it in January does not change that.
- Say nothing, since management may add information to its report
  > Management may add the information, but the auditor's report must make clear that the auditor's opinion does not extend to it.
- [o] Disclaim an opinion on the information about corrective actions
  > When management's report on ICFR includes additional information, such as corrective actions taken after year-end, PCAOB standards require the auditor to disclaim an opinion on that information.

PCAOB standards require the auditor to modify its ICFR report in several situations besides a material weakness, including when management's report on ICFR contains additional information, such as corrective actions taken after year-end. The auditor disclaims an opinion on that information. The opinion on ICFR itself still speaks as of December 31, Year 2, when the material weakness existed, so it remains adverse.

```drawing
id: FIG-AUD-01345
# The fixes in January come after the day that counts
text: A timeline. December 31, Year 2: Weakness exists: adverse opinion. January, Year 3: Corrective actions. A period: Disclaim an opinion on what comes later.
timeline 0..10 pad=40
- 2 w=460 __December 31, Year 2__ ;; Weakness exists: // adverse opinion
- 7.5 w=420 January, Year 3 ;; Corrective actions
- span gray 2..10 Disclaim an opinion on what comes later
```

</MultipleChoice>

### Writing the Adverse Report {/* #writing-the-adverse-report */}

Black Bear Bikes Corp. is a large public company. One person in its office can add a new supplier, approve its bill, and send the payment, and nobody reviews any of it. At December 31, Year 2, that is a material weakness. Its auditor changes the report in three places:

1. **The opinion.** A clean report says that the company "maintained, in all material respects, effective internal control over financial reporting." This one says that, because of the effect of the material weakness, Black Bear Bikes Corp. "has not maintained" it as of December 31, Year 2. It never says "except for."
2. **The weakness.** A paragraph defines a material weakness, says that one has been identified, and identifies it as the one that management's assessment describes. The definition is "a deficiency, or a combination of deficiencies," that leaves "a reasonable possibility" of a material misstatement not being prevented or detected "on a timely basis."
3. **The other opinion.** The report says whether the weakness affected the opinion on the financial statements. It includes this whatever the answer is.

If management's assessment leaves the weakness out, the auditor's report says so. It then describes the weakness itself: what it is, and its actual and potential effect on the financial statements. The auditor also tells the audit committee in writing that management did not identify or disclose it. If management mentions the weakness but does not describe it fairly, the auditor's report says that and adds what a fair description needs.

Two of the other modifications have details to remember. When management's report lacks a required element, such as the framework it used, the auditor adds an explanatory paragraph that gives the reasons. And when a scope restriction leads to a disclaimer after the auditor has already found a material weakness, the report still defines the term and describes the weakness.

### Management's Report on ICFR {/* #managements-report-on-icfr */}

<Picture name="boss" />

The auditor's opinion sits beside management's own report on ICFR, which SEC rules (Regulation S-K, Item 308(a)) require in every public company's annual report. Management's report must include:

1. A statement of management's responsibility for establishing and maintaining adequate ICFR.
2. A statement identifying the framework management used to evaluate the effectiveness of ICFR, such as COSO 2013.
3. Management's assessment of the effectiveness of ICFR as of the end of the fiscal year, including a statement of whether ICFR is effective and disclosure of any material weakness management identified.
4. For a company whose auditor must attest under Section 404(b), a statement that the registered public accounting firm that audited the financial statements has issued an attestation report on ICFR.

Management's conclusion is as all-or-nothing as the auditor's opinion. Management may not conclude that ICFR is effective if one or more material weaknesses exist, so there is no "effective, except for" conclusion. A weakness fixed after year-end does not change the year-end conclusion either; management may describe its corrective actions, but, as noted above, the auditor disclaims an opinion on that information.

**Example.** Panda Industries' auditor identifies a material weakness in controls over revenue at December 31. Management's draft report says ICFR is "effective, except for the matter described below." Panda must instead state that ICFR is not effective and describe the material weakness. If management's final report still left the weakness out, the auditor's adverse report would say so and describe the weakness.

<MultipleChoice id="MCQ-AUD-01015">

Bear Co., an accelerated filer, has a material weakness in its controls over inventory at December 31, Year 2, which management has identified and which the auditor agrees exists. The financial statements, after expanded substantive procedures, are fairly presented. Which of the following conclusions may management state in its Year 2 report on internal control over financial reporting (ICFR)?

- ICFR is effective except for the inventory weakness, which is described
  > Management's conclusion is all or nothing. It may not conclude that ICFR is effective, with or without an exception, when a material weakness exists.
- ICFR is effective, because the financial statements are fairly presented
  > Fairly presented statements do not show that controls were effective. The statements here are right because of the auditor's expanded procedures, while a material weakness existed at year-end.
- ICFR is effective, because the weakness was corrected in January, Year 3
  > The assessment speaks as of December 31, Year 2, when the weakness existed. Management may describe the corrective action, but it does not change the year-end conclusion.
- [o] ICFR is not effective, with the material weakness described
  > SEC rules require management to disclose any material weakness it identifies and do not permit it to conclude that ICFR is effective if one or more material weaknesses exist.

Management's report on ICFR states management's responsibility for ICFR, identifies the framework used, gives management's assessment of whether ICFR is effective as of year-end with disclosure of any material weakness, and, for an accelerated filer, states that the auditor has issued an attestation report. Management may not conclude that ICFR is effective if one or more material weaknesses exist, so Bear must report that ICFR is not effective and describe the inventory weakness. The auditor's opinion on ICFR is adverse, and its opinion on the fairly presented statements can be unqualified.

</MultipleChoice>

---

## How the Two Opinions Relate {/* #how-the-two-opinions-relate */}

<Picture name="icfr-two-opinions" />

The two opinions are related but separate. A material weakness means the controls could fail to prevent or detect a material misstatement, not that one actually occurred. The auditor responds to a material weakness by revisiting the nature, timing, and extent of substantive procedures in the financial statement audit. If the expanded procedures show that the financial statements are fairly presented, the auditor can give an **unqualified opinion on the financial statements** (the PCAOB's term for what the AICPA calls an unmodified opinion) together with an **adverse opinion on ICFR**. That combination is common.

```drawing
id: FIG-AUD-00380
# Two opinions answer two questions
text: Two questions. For the financial statements: did a material misstatement stay in them? For internal control: could a material misstatement get through? The first can be no when the second is yes.
slide: aud/13.6/weak/2
cards h=280
- ![report] The financial statements ;; Did a material // misstatement stay in?
- ![open-workshop] Internal control ;; Could a material // misstatement get through?
text An open door is a weakness, even if nothing is gone
```

| Opinion on ICFR | Opinion on financial statements | Possible? |
|---|---|---|
| Unqualified | Unqualified | Yes, the most common outcome |
| Adverse | Unqualified | Yes, if expanded substantive procedures support it |
| Adverse | Qualified or adverse | Yes, if a material misstatement remains uncorrected |

<RealExample logos="wk-kellogg" title="Fair statements, and controls that were not effective">

WK Kellogg's 2024 audit ended with the second line of the table. In February 2025, its auditor said that the statements were fairly presented and that ICFR was effective. Then the company found an error and corrected the statements. [The auditor's new report](https://www.sec.gov/Archives/edgar/data/1959348/000162828025038568/klg-20241228.htm), in August 2025, says that the corrected statements "present fairly," but that the company "did not maintain" effective ICFR. One material weakness was enough, in the controls over an account related to inventory variances.

</RealExample>

:::tip[Exam Tip]

If a question asks whether an adverse opinion on ICFR requires a modified opinion on the financial statements, the answer is no. The auditor responds to the material weakness with more substantive testing, and the financial statement opinion depends on whether the statements themselves are fairly presented.

:::

<MultipleChoice id="MCQ-AUD-01016">

Failed cutoff controls at Panda Industries, an issuer, let revenue be materially overstated, a material weakness at December 31, Year 2. Management corrects the overstatement, and expanded procedures show that the statements are fairly presented. What opinions should the auditor express on the financial statements and on internal control over financial reporting, respectively?

- [o] Unqualified; adverse
  > The corrected statements are fairly presented, so the financial statement opinion is unqualified. A material weakness at year-end means ICFR was not effective, so the ICFR opinion is adverse.
- Unqualified; qualified
  > There is no qualified opinion on ICFR. ICFR is either effective or it is not, and a single material weakness at year-end makes it ineffective.
- Unqualified; unqualified
  > Correcting the misstatement fixes the financial statements, not the control. The cutoff control still failed, and the material weakness existed at year-end, so the ICFR opinion is adverse.
- Qualified; adverse
  > This assumes a material weakness forces a modified opinion on the financial statements. Management corrected the overstatement, and the expanded procedures support the statements, so they are fairly presented.

The two opinions answer different questions. The financial statement opinion asks whether the statements, as finally presented, are fairly stated: management corrected the overstatement and the expanded substantive procedures support the rest, so that opinion is unqualified. The ICFR opinion asks whether controls were effective as of year-end: a material misstatement that the company's controls did not catch is an indicator of a material weakness, and the auditor concluded one existed at December 31, Year 2, so that opinion is adverse. An unqualified opinion on the statements together with an adverse opinion on ICFR is a common combination.

</MultipleChoice>

### When the Auditor Finds an Error {/* #when-the-auditor-finds-an-error */}

Black Bear Bikes Corp.'s weakness, one person who handles suppliers, bills, and payments alone, leads the auditor to test 300 payments rather than the 50 it had planned. Suppose the tests show that one bill for \$6,000,000, a material amount, was recorded twice.

```drawing
id: FIG-AUD-01730
# The same bill, in the books twice
text: Black Bear Bikes Corp. owes $6,000,000 for one bill. Its books say $12,000,000, because the bill was recorded twice.
slide: aud/13.10/wrong
stack max=12 What Black Bear Bikes Corp. owes
- green 6 $6,000,000 ;; The bill
stack max=12 What its books say
- green 6 $6,000,000 ;; The bill
- gray 6 $6,000,000 ;; The same bill, again
```

If management corrects the error, the financial statements are right, and the opinion on them is unqualified. The opinion on ICFR is still adverse, because a corrected number does not fix a control. The finding makes the case stronger, in fact: a material misstatement that the auditor found and the controls missed is an indicator of a material weakness. If management refuses to correct it, the opinion on the statements is qualified, or adverse if the effect is pervasive, and the opinion on ICFR is adverse as well.

---

## Combined or Separate Reports {/* #combined-or-separate-reports */}

<Picture name="signs-report" />

The auditor may issue a **combined report** containing both opinions or **separate reports**. Either way, the reports must be **dated the same date**, because the two audits are performed together and end together.

When the reports are separate, each refers to the other, because a reader may see only one of them. Right after its opinion, each has a paragraph that says the auditor also performed the other audit, gives the date of that report, and says what opinion it expresses. When the ICFR opinion is adverse, the separate ICFR report also states whether the material weakness affected the auditor's opinion on the financial statements. Typically it says the weakness was considered in determining the nature, timing, and extent of the tests applied in the financial statement audit and does not affect the report on the financial statements.

**Example:** Kodiak Partners, a public company, has a material weakness in its controls over inventory valuation. After expanding substantive testing of inventory, the auditor concludes that the financial statements are fairly presented. The auditor issues a combined report, dated the same day for both opinions, with an unqualified opinion on the financial statements and an adverse opinion on ICFR that describes the inventory valuation weakness.

<MultipleChoice id="MCQ-AUD-01017">

Grizzly Industries, an issuer, has an integrated audit for Year 2, and the auditor issues separate reports on the financial statements and on internal control over financial reporting. The ICFR opinion is adverse because of a material weakness; after expanding its substantive procedures, the auditor expresses an unqualified opinion on the financial statements. Which of the following is correct?

- The ICFR report may be dated later than the report on the statements
  > The two audits are performed together and end together, so PCAOB standards require both reports to bear the same date.
- The report on the statements must be qualified because of the weakness
  > A material weakness does not by itself modify the financial statement opinion. The auditor responds with more substantive testing, and here the statements are fairly presented.
- [o] Each report is dated the same date and refers to the other report
  > When the reports are separate, they bear the same date, and each includes a paragraph referring to the other.
- The ICFR report must not mention the opinion on the financial statements
  > With an adverse ICFR opinion, the separate ICFR report states whether the weakness affected the opinion on the statements, typically that it was considered in planning the tests and does not affect that report.

The auditor may issue one combined report or two separate reports. Separate reports carry the same date and refer to each other: the report on the financial statements refers to the ICFR report, and the ICFR report refers to the report on the financial statements. When the ICFR opinion is adverse, the separate ICFR report also explains that the material weakness was considered in determining the nature, timing, and extent of the tests in the financial statement audit and does not affect the report on the statements. An adverse ICFR opinion alongside an unqualified opinion on the statements is a common combination.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| **When required** | Auditor attestation under SOX 404(b) for accelerated and large accelerated filers (PCAOB standards); optional for nonissuers (AICPA auditing standards) |
| **Approach** | Top-down and risk-based: financial statement level, entity-level controls, significant accounts and assertions, likely sources of misstatement, controls to test |
| **Material weakness** | Reasonable possibility (more than remote) of a material misstatement not being prevented or detected on a timely basis |
| **Communications** | In writing: material weaknesses to management and the audit committee (before the ICFR report is issued); significant deficiencies to the audit committee; all deficiencies to management |
| **ICFR opinions** | Unqualified, adverse (any material weakness), or disclaimer (scope limitation); never qualified |
| **Relationship of opinions** | An adverse ICFR opinion does not require a modified financial statement opinion |
| **Reports** | Combined or separate, dated the same date; separate reports refer to each other |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-01018">

In planning the integrated audit of Polar Inc., an issuer, the auditor is deciding how much evidence to obtain about each control it has selected for testing. Polar has an internal audit function whose competence and objectivity the auditor has assessed as high. Which of the following approaches is consistent with PCAOB auditing standards?

- Obtain the same amount of evidence for every control selected for testing
  > PCAOB integrated audit standards are risk-based. The evidence the auditor needs for each control depends on the risk associated with it, so it is not the same for every control.
- Test every control the company has, so that the ICFR opinion covers each one of them
  > The top-down approach tests the controls that address the risk of misstatement for each relevant assertion, not every control the company has.
- [o] Match evidence to each control's risk, using others' work in lower-risk areas
  > The amount of evidence the auditor needs for each control depends on the risk associated with it. Higher-risk controls get more testing, and the work of others, such as internal auditors, fits best in lower-risk areas.
- Rely on internal auditors' work mainly for the highest-risk controls
  > This reverses the approach. As risk rises, the auditor should do more of the work itself; the work of others is most useful for lower-risk controls.

Under PCAOB standards' top-down, risk-based approach, the auditor tests the controls that address the risk of misstatement for each relevant assertion, and the evidence it needs for each control depends on the risk associated with that control. Higher-risk controls get more testing by the auditor. Even a highly competent and objective internal audit function is used mainly for lower-risk areas, because the higher the risk, the more of the work the auditor should do itself.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01019">

The auditor of Kodiak Partners, an issuer, finds a deficiency in inventory valuation controls. No compensating control exists, and a material misstatement is reasonably possible, though not probable. How should the auditor classify the deficiency, and what opinion should it express on internal control over financial reporting (ICFR), respectively?

- Significant deficiency; unqualified
  > This reads "reasonable possibility" as "probable". A reasonable possibility exists when the likelihood is reasonably possible or probable, so a material misstatement need not be probable for a material weakness.
- Material weakness; qualified
  > The classification is right, but there is no qualified opinion on ICFR. A material weakness makes ICFR ineffective, so the opinion is adverse.
- Material weakness; disclaimer
  > A disclaimer responds to a restriction on the scope of the engagement. Here the auditor has the evidence it needs and has found a material weakness.
- [o] Material weakness; adverse
  > A reasonable possibility, meaning more than remote, of a material misstatement makes the deficiency a material weakness, and any material weakness at year-end leads to an adverse opinion on ICFR.

A material weakness is a deficiency, or combination of deficiencies, such that there is a reasonable possibility that a material misstatement will not be prevented or detected on a timely basis. A reasonable possibility exists when the likelihood is either reasonably possible or probable, as those terms are used in ASC 450. Kodiak's deficiency meets that test, inventory is material, and no compensating control exists, so it is a material weakness. The ICFR opinion has only three forms, and a material weakness calls for an adverse opinion.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01020">

The auditor of Panda Industries, an issuer, finds no material weaknesses and communicates two significant deficiencies to the audit committee in writing. The committee asks for a letter stating that no other deficiencies less severe than a material weakness were noted. What should the auditor do?

- [o] Decline, because the audit does not assure that all lesser deficiencies were found
  > An audit of ICFR does not give the auditor assurance that it has found every deficiency less severe than a material weakness, so PCAOB standards do not allow a report stating that no such deficiencies were noted.
- Issue the letter, because the significant deficiencies were already communicated
  > Having communicated the significant deficiencies does not make the statement supportable. The audit is not designed to find every deficiency less severe than a material weakness.
- Issue the letter, with an alert restricting its use to the audit committee and management
  > Restricting the letter's use does not cure the problem. PCAOB standards do not allow the statement at all.
- Issue the letter, since the opinion on ICFR will be unqualified anyway
  > An unqualified ICFR opinion means no material weakness exists as of year-end. It says nothing about whether every lesser deficiency was found.

PCAOB standards require the auditor to communicate in writing all material weaknesses to management and the audit committee, significant deficiencies to the audit committee, and all deficiencies to management. Because an audit of ICFR does not provide assurance that the auditor has identified every deficiency less severe than a material weakness, the auditor may not issue a report stating that no such deficiencies were noted. The auditor declines the request; its unqualified ICFR opinion and its written communications stand on their own.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01021">

Grizzly Industries, an issuer, receives an unqualified opinion on internal control over financial reporting (ICFR). Which of the following statements appears in the report's section titled Definition and Limitations of Internal Control over Financial Reporting?

- That the auditor tested the design and operation of every control the company maintains
  > The auditor tests the controls that address the risk of misstatement for each relevant assertion, not every control, and the report does not claim otherwise.
- [o] That controls may become inadequate in future periods as conditions change
  > The section warns that, because of its inherent limitations, ICFR may not prevent or detect misstatements, and that projecting an evaluation of effectiveness to future periods risks controls becoming inadequate as conditions change.
- That the auditor provides limited assurance on internal control
  > The auditor expresses an opinion on ICFR based on reasonable assurance. Limited assurance belongs to reviews, not to an audit of ICFR.
- That management's corrective actions after year-end are effective
  > The auditor does not opine on corrective actions taken after year-end. If management's report describes them, the auditor disclaims an opinion on that information.

The ICFR report includes a section titled Definition and Limitations of Internal Control over Financial Reporting. It defines ICFR and warns that, because of its inherent limitations, ICFR may not prevent or detect misstatements, and that projections of any evaluation of effectiveness to future periods are subject to the risk that controls may become inadequate because of changes in conditions, or that compliance with policies and procedures may deteriorate. The opinion section states, based on the criteria management used, whether the company maintained effective ICFR as of year-end.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01022">

Kodiak Partners, an issuer, has a material weakness in controls over accrued liabilities at December 31, Year 2, and refuses to correct a material but not pervasive understatement of them. What opinions should the auditor express on the financial statements and on internal control over financial reporting (ICFR), respectively?

- [o] Qualified; adverse
  > The uncorrected misstatement is material but not pervasive, so the financial statement opinion is qualified. The material weakness at year-end makes the ICFR opinion adverse.
- Unqualified; adverse
  > An adverse ICFR opinion does not by itself modify the financial statement opinion, but here a material misstatement remains uncorrected, so the statements are not fairly presented.
- Adverse; adverse
  > An adverse opinion on the financial statements is for misstatements that are material and pervasive. This one is material but not pervasive.
- Qualified; qualified
  > There is no qualified opinion on ICFR. A material weakness makes ICFR ineffective, so the ICFR opinion is adverse.

The two opinions answer different questions. The financial statement opinion depends on whether the statements are fairly presented: an uncorrected misstatement that is material but not pervasive leads to a qualified opinion. The ICFR opinion depends on whether controls were effective as of year-end: a material weakness makes it adverse, and there is no qualified ICFR opinion. So an adverse ICFR opinion can go with a qualified opinion on the statements.

```drawing
id: FIG-AUD-01346
# A correction would change only one of the opinions
text: A table. Financial statements, If corrected: Unqualified; Not corrected: Qualified. Internal control, If corrected: Adverse; Not corrected: Adverse.
table The understatement | If corrected | Not corrected
- Financial statements | Unqualified | __Qualified__
- Internal control | Adverse | Adverse
[phone]
table | If corrected | Not corrected
- Statements | Unqualified | __Qualified__
- Internal control | Adverse | Adverse
```

</MultipleChoice>
