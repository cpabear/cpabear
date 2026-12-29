---
uid: aud-tests-of-controls
description: "Tests of controls: when they are required, how to do them, deviations, timing, and the effect on risk. Free AUD chapter with practice questions."
---

# Tests of Controls

Once the auditor understands an entity's internal control and has identified the controls that address the risks of material misstatement, the next decision is whether to **test** them. A test of controls asks a simple question: did this control actually work, consistently, throughout the period? The answer drives the auditor's assessment of **control risk** and therefore how much substantive testing is needed. This chapter covers when tests of controls are required, the procedures used, how deviations are evaluated, timing and the use of evidence from prior audits, and dual-purpose tests. The AICPA standard is AU-C 330; the PCAOB standards are AS 2301 and, in an integrated audit, AS 2201.

Testing controls is different from understanding them. During risk assessment, the auditor evaluates the **design** of relevant controls and determines whether they have been **implemented** (see [Risk Assessment Procedures](../audit-planning-and-risk-assessment/risk-assessment-procedures.md)). That tells the auditor a control exists and could work. Only a test of **operating effectiveness** shows that it did work over the period.

---

## When Tests of Controls Are Required {/* #when-tests-of-controls-are-required */}

| Situation | Why Testing Is Required |
|---|---|
| **The auditor plans to rely on controls** | If the risk assessment assumes controls operate effectively, so that substantive testing can be reduced, the auditor must test them to support that assumption |
| **Substantive procedures alone cannot provide sufficient evidence** | In highly automated processes with little or no paper trail, evidence about the amounts may exist only if the controls over processing are effective |
| **Integrated audit of an issuer** | When an issuer's auditor must report on internal control over financial reporting under SOX Section 404(b), AS 2201 requires testing controls to support that opinion |

Otherwise, testing controls is a choice. The auditor may decide that a **substantive approach** is more efficient, for example when there are few, large transactions. In that case, control risk is assessed at the **maximum**, so the risk of material misstatement equals inherent risk, and substantive procedures carry the full load.

```drawing
# Testing a control has to save more work than it adds
text: Two ways to get the evidence for one assertion. In the first, the auditor tests the control, finds that it works, and assesses control risk below the maximum, so it tests fewer payments. In the second, the substantive approach, it leaves the control untested, assesses control risk at the maximum, and tests many more payments.
slide: aud/8.1/why
stack max=100 Rely on the control: control risk is below the maximum
- green 28 Test the control
- gray 40 Test fewer payments
stack max=100 Substantive approach: control risk is at the maximum
- gray 100 Test more payments
```

**Example:** Bear Co. requires two authorized signatures on every disbursement over \$10,000, a control that addresses the **occurrence** of recorded expenses (that only authorized, legitimate payments are made). To test it, the auditor selects a sample of disbursements over \$10,000 and inspects them for both signatures.

<MultipleChoice id="MCQ-AUD-00488">

Honeycomb & Hollow LLP is planning its audit of Panda Industries, a nonissuer. In which of the following situations must Honeycomb test the operating effectiveness of Panda's controls?

- Panda has a few large equipment sales, and Honeycomb prefers a substantive approach
  > With few, large transactions, a substantive approach is often more efficient. Choosing it means control risk is assessed at the maximum, and no tests of controls are required.
- [o] Panda's online sales leave no evidence outside its systems for substantive testing
  > When substantive procedures alone cannot provide sufficient appropriate evidence, as with a highly automated process that leaves no trail outside the system, the auditor must test the controls over it.
- Panda's sales controls are well designed and have been implemented
  > Evaluating design and implementation is part of risk assessment on every audit. It shows that a control exists, but it does not by itself require testing whether the control operated effectively.
- Panda's revenue has a significant risk that Honeycomb will address with tests of details
  > A significant risk requires an evaluation of the related controls' design and implementation and a specific substantive response. Its controls must be tested only if Honeycomb plans to rely on them.

Under AU-C 330, tests of operating effectiveness are required in two situations: when the auditor's risk assessment assumes that controls operate effectively (the auditor plans to rely on them), and when substantive procedures alone cannot provide sufficient appropriate evidence at the assertion level. An integrated audit of an issuer adds a third. Otherwise testing controls is a choice, and a substantive approach with control risk at the maximum is acceptable.

</MultipleChoice>

---

## Procedures Used to Test Controls {/* #procedures-used-to-test-controls */}

### Inquiry {/* #inquiry */}

**Inquiry** means asking the people who perform or oversee a control how it works, how consistently it is applied, and what happens when exceptions occur. It is a useful starting point, but **inquiry alone is never sufficient** to test operating effectiveness.

**Example:** Grizzly Inc.'s accounts payable clerk explains in detail how she matches each invoice to the purchase order and receiving report before approving payment. The explanation is helpful but is not evidence that she actually does it.

### Observation {/* #observation */}

**Observation** means watching the control being performed. It is good evidence for the moment observed and weak evidence for any other time, because people tend to follow procedures more carefully when the auditor is watching.

**Example:** The auditor watches Polar Inc.'s warehouse supervisor count an incoming shipment and compare it to the packing slip before signing the receiving report. That shows the control operated on the day of the visit.

### Inspection {/* #inspection */}

**Inspection** means examining documents or records for evidence that the control was performed, such as signatures, initials, or electronic approvals. It is the most practical test for controls that leave a **documentary trail**.

**Example:** The auditor selects journal entries at Kodiak Partners and inspects each for evidence of supervisory approval in the accounting system.

### Reperformance {/* #reperformance */}

**Reperformance** means the auditor independently executes the control to see whether it produces the right result. It provides the **strongest evidence** of operating effectiveness.

**Example:** Cub Entertainment's sales system is supposed to reject orders that exceed a customer's credit limit. The auditor enters test transactions over the limit and confirms that the system rejects them.

For a manual control, such as the matching that Grizzly's clerk does, the auditor does the same work again. Suppose the clerk initialed the invoice for this purchase:

```drawing
# The initials are there, and the match still failed
text: Three documents for one purchase at Grizzly. The purchase order and the receiving report show 100 units, and the vendor's invoice shows 120 units and carries the clerk's initials. Inspecting the invoice for initials finds nothing wrong. Matching the three documents again finds the 20 extra units.
slide: aud/8.1/four/3
svg h=300
<rect x="2" y="2" width="516" height="286" rx="8" fill="none" stroke="var(--line)" stroke-width="3" />
<icon name="file-text" x="64" y="36" size="52" /><text x="112" y="78" font-weight="500">Purchase order</text>
<text x="38" y="164">100 units</text>
<rect x="582" y="2" width="516" height="286" rx="8" fill="none" stroke="var(--line)" stroke-width="3" />
<icon name="package-check" x="644" y="36" size="52" /><text x="692" y="78" font-weight="500">Receiving report</text>
<text x="618" y="164">100 units</text>
<rect x="1162" y="2" width="516" height="286" rx="8" fill="none" stroke="var(--line)" stroke-width="3" />
<icon name="receipt-text" x="1224" y="36" size="52" /><text x="1272" y="78" font-weight="500">Vendor's invoice</text>
<rect x="1186" y="118" width="166" height="62" rx="8" class="hl" fill="var(--tint)" /><text x="1198" y="164">120 units</text>
<text x="1198" y="250" class="ax">Initialed by the clerk</text>
list plain
- Inspection: the initials are there
- Reperformance: the invoice bills for __20 units too many__
[phone]
svg h=330
<icon name="file-text" x="28" y="20" size="50" /><text x="80" y="58">Purchase order</text><text x="740" y="58" text-anchor="end">100 units</text>
<path class="gr" d="M0 96H760" />
<icon name="package-check" x="28" y="120" size="50" /><text x="80" y="158">Receiving report</text><text x="740" y="158" text-anchor="end">100 units</text>
<path class="gr" d="M0 196H760" />
<icon name="receipt-text" x="28" y="220" size="50" /><text x="80" y="258">Vendor's invoice</text><text x="740" y="258" text-anchor="end">120 units</text>
list plain
- Inspection: the initials are there
- Reperformance: the invoice bills // for __20 units too many__
```

| Procedure | Strength of Evidence | Best Used For |
|---|---|---|
| **Inquiry** | Weakest; never sufficient alone | Understanding the control; always combined with another procedure |
| **Observation** | Moderate; point in time only | Controls that leave no documentation, such as physical controls |
| **Inspection** | Strong | Controls that leave evidence (signatures, approvals, reviewed reconciliations) |
| **Reperformance** | Strongest | Calculations, reconciliations, and automated controls |

**Automated controls** behave consistently unless the program changes. So if the IT general controls over program changes and access are effective, testing a single operation of an automated control can provide sufficient evidence for the whole period. If the ITGCs are deficient, that conclusion does not hold.

<MultipleChoice id="MCQ-AUD-00489">

Grizzly Inc.'s billing system automatically computes the sales tax on every invoice from rates stored in a table. The auditor plans to rely on this automated control. Tests of the IT general controls over program changes and access found them effective throughout the year, and the change log shows no changes to the billing program or the rate table. Which approach to testing the automated control is most appropriate?

- [o] Test the calculation on one or a few invoices and rely on the IT general controls
  > An automated control performs the same way every time unless the program or its data change. With effective program change and access controls, testing a single operation can support reliance for the whole year.
- Recalculate the sales tax on a statistical sample of 60 invoices from across the year
  > Attribute sampling suits manual controls, which people can perform inconsistently. Effective IT general controls already support the consistency of an automated calculation, so a large sample adds little.
- Ask the IT manager whether the calculation has changed during the year
  > Inquiry alone is never sufficient evidence of operating effectiveness, and asking about changes does not show that the calculation produces the right result.
- Observe the billing clerk entering invoices into the system on one day
  > Watching the clerk enter data shows how invoices are input, not whether the system computes the tax correctly, and observation covers only the moment observed.

Automated controls behave consistently, so the auditor can test one or a few operations, such as recomputing the tax on a handful of invoices or processing test transactions, and rely on effective IT general controls over program changes and access for the rest of the period. If the IT general controls were deficient, or the program or rate table had changed, that conclusion would not hold, and more testing would be needed.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00490">

Kodiak Partners separates its cash receipts duties: one employee opens the mail and lists the checks received, and a different employee records the receipts in the accounting system. The separation leaves no documentary evidence. Which procedure, combined with inquiry, would best test whether the separation of duties operated as designed?

- [o] Observing the employees as they open the mail and record the receipts
  > A control that leaves no documentation is tested by watching it performed, together with inquiry. Observation covers only the times observed, so the auditor may observe on more than one occasion.
- Inspecting the daily check listings for the initials of the employee who prepared them
  > Initials on a listing show who prepared it, not that a different person recorded the receipts, so inspection cannot show that the duties were separated.
- Reperforming the posting of a sample of the listed checks to customer accounts
  > Reperformance tests whether the postings were correct, not who performed each duty. It says nothing about the separation.
- Asking each employee to describe the duties that the other one performs
  > This is more inquiry. Inquiry alone is never sufficient to test operating effectiveness, however many people are asked.

Each procedure suits different controls. Inquiry is never sufficient alone. Observation shows that a control operated at the moment observed and suits controls that leave no documentation, such as segregation of duties. Inspection suits controls that leave evidence, such as signatures and approvals, and reperformance suits calculations, reconciliations, and automated controls. Because this separation leaves no trail, the auditor combines inquiry with observation, keeping in mind that people tend to follow procedures more carefully while the auditor is watching.

</MultipleChoice>

### Testing Management Review Controls {/* #testing-management-review-controls */}

Many important controls are reviews. A controller compares each month's expenses with budget and investigates large variances; a credit manager reviews a report of customers over their credit limits and stops their orders. A signature or initials on the report shows that someone looked at it. It does not show that the review would catch a misstatement, so inspecting sign-offs is not enough to test a review control.

To test one, the auditor finds out what the reviewer looks for and what triggers follow-up, such as a dollar threshold, then selects items that met those criteria and inspects how the reviewer investigated and resolved them. The auditor also judges whether the review is **precise** enough to detect a misstatement that could be material. Precision is measured against materiality, not against the size of the account: a review that investigates only variances larger than materiality cannot address the risk, however carefully it is signed. And because most reviews work from system reports, the auditor determines whether it needs evidence that the report is complete and accurate. AU-C 330 calls controls that the tested control depends on, such as IT general controls over the report, **indirect controls**.

**Example:** Grizzly Inc.'s controller investigates every expense variance from budget over \$50,000, and materiality is \$400,000. The auditor selects three months, identifies the variances over \$50,000 in each, and inspects the controller's notes and the corrections that followed. Had the threshold been \$1,000,000, the review could not address the risk of a material misstatement of expenses, however consistently it was performed.

```drawing
# Could the review catch a material misstatement?
text: Dollar amounts for Grizzly's expense review. The controller investigates variances over $50,000, far below materiality of $400,000, so the review is precise enough. A threshold of $1,000,000 would be above materiality, and the review could not address the risk.
slide: aud/8.1/review/4
columns h=340 $ lines=2
- green Grizzly's // threshold | 50000
- dark Materiality | 400000
- gray A threshold // too high | 1000000
```

Audit teams still get these tests wrong. About half of the comments that the PCAOB's staff made on audits of internal control in its 2025 inspections, by its [own estimate](https://assets.pcaobus.org/pcaob-dev/docs/default-source/documents/staff-update-2025-inspections-public-audits-spotlight.pdf), were about testing review controls, as in the two years before. That is a share of the comments, not of the audits.

<MultipleChoice id="MCQ-AUD-00491">

Each week, Kodiak Partners' credit manager reviews a system report listing the customers whose balances exceed their credit limits, places a hold on new orders from each of them until the balance is paid down, and initials the report. The auditor plans to rely on this review in testing the valuation of receivables. Which procedure would provide the best evidence that the review operated effectively?

- Inspecting a sample of weekly reports for the credit manager's initials
  > Initials show that the credit manager looked at each report, not that the customers listed on it were stopped. A sign-off alone does not show that the review worked.
- Asking the credit manager to describe how each report is reviewed
  > Inquiry alone is never sufficient evidence of operating effectiveness. The credit manager's description must be corroborated with evidence of what was actually done.
- [o] Checking that holds were placed on customers listed on sampled reports
  > The review exists to stop orders from customers over their limits. Selecting customers from sampled reports and checking the order system for a hold shows whether the credit manager acted on what the report showed.
- Confirming the year-end balances of customers that exceeded their limits
  > Confirmation is a substantive test of whether the balances exist. It gives no evidence about whether the credit manager reviewed the reports and placed holds during the year.

A review control works only if the reviewer acts on what the review finds. Initials show that the credit manager looked at a report, not that the customers over their limits were stopped, and inquiry alone is never sufficient. So the auditor selects a sample of weekly reports and, for customers listed on them, checks that holds were placed and kept until the balances came down. Because the credit manager works from a system report, the auditor also determines whether it needs evidence that the report lists every customer over its limit, an indirect control. Confirming balances is a substantive test of existence, not a test of the review.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00492">

Each quarter, Polar Inc.'s chief financial officer reviews a report comparing revenue in each of Polar's two regions with the same quarter of the prior year and investigates any change of more than \$3,000,000. Each region's revenue is about \$40,000,000 a quarter, and materiality for Polar's financial statements is \$1,500,000. The auditor selects two quarters and finds that the CFO investigated every change over \$3,000,000 and documented the explanations. What should the auditor conclude about relying on the review to address the risk that revenue is materially misstated?

- Supported, because the CFO investigated every change over the threshold
  > The test shows that the review operated as designed, not that the design can catch a material misstatement. Whether a review operated and whether it is precise enough are separate questions.
- [o] Not supported, because the threshold is twice materiality
  > A misstatement of up to \$3,000,000 in a region, twice materiality, would not trigger an investigation, so the review is not precise enough to address the risk of material misstatement.
- Supported, because the threshold is under 10% of each region's revenue
  > Precision is judged against materiality, not against the size of the account. A threshold that is small next to \$40,000,000 of quarterly revenue can still let a material misstatement through.
- Not supported, because the review detects errors instead of preventing them
  > Detective and preventive controls can both address a risk of material misstatement. The problem with this review is its precision, not its type.

Testing a review control asks two questions: did it operate as designed, and is it precise enough to detect a misstatement that could be material? The CFO followed the procedure, but the threshold for investigating is \$3,000,000, twice the \$1,500,000 materiality, so a misstatement of \$2,500,000 in a region could pass without investigation. The review cannot be relied on to address the risk that revenue is materially misstated. The auditor designs substantive procedures for revenue without that reliance and evaluates the imprecise design as a possible control deficiency.

</MultipleChoice>

---

## Evaluating Operating Effectiveness and Deviations {/* #evaluating-operating-effectiveness-and-deviations */}

The auditor evaluates how the control was applied at relevant times during the period, how **consistently** it was applied, **by whom**, and **by what means**. For a control that operates on every transaction (an approval), the auditor tests a sample of transactions. For a periodic control (a monthly reconciliation), the auditor tests a sample of the periods.

A **deviation** occurs when the control was not performed as designed. When deviations are found, the auditor:

1. Determines their **nature and cause** (an isolated lapse, a misunderstanding, or deliberate circumvention)
2. Compares the **sample deviation rate** with the **tolerable rate** set during planning, considering sampling risk
3. Decides whether the control can still be relied on and what that means for control risk
4. Evaluates whether the deviations indicate a **control deficiency**, and if so, how severe it is (see [Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md))

**Example:** The auditor selects 40 purchase orders at Sloth Security and tests whether each was approved by an authorized manager before ordering. Three lack approval, a sample deviation rate of 7.5% (3 ÷ 40). The tolerable rate is 5%. Because the sample rate already exceeds the tolerable rate, the auditor cannot rely on the control as planned, even though all three were small supply orders. Control risk for the related assertions goes up, substantive testing is expanded, and the deviations are evaluated as a possible control deficiency.

The statistics behind sample sizes and deviation rates (attribute sampling) are covered in the [Sampling for Tests of Controls](../audit-sampling/sampling-for-tests-of-controls.md) chapter.

<MultipleChoice id="MCQ-AUD-00493">

The auditor of Grizzly Inc. plans to rely on a control that requires a manager's approval of every credit memo, and set a tolerable deviation rate of 6% during planning. The auditor tests 50 credit memos issued during the year and finds 4 without approval. Each of the 4 was for a legitimate return of less than \$500 and was recorded correctly. What should the auditor conclude?

- Reliance is supported, because the four memos involved small amounts
  > The size of the transactions does not change the deviation rate. A control that was skipped on small memos may be skipped on large ones too.
- Reliance is supported, because none of the four memos was misstated
  > A deviation is a failure to perform the control, whether or not a misstatement resulted. The control test is evaluated on its deviation rate.
- Reliance is not supported, so the auditor must modify the opinion
  > Control deviations do not by themselves call for a modified opinion. The auditor responds by assessing control risk higher and expanding substantive procedures.
- [o] Reliance is not supported, so control risk is assessed higher
  > The sample deviation rate is 4 ÷ 50 = 8%, above the 6% tolerable rate, so the control cannot be relied on as planned. Control risk goes up and substantive testing expands.

The auditor compares the sample deviation rate with the tolerable rate set during planning, considering sampling risk. Here 4 ÷ 50 = 8%, which already exceeds 6%, so the control cannot be relied on as planned, however small or correctly recorded the memos were. Control risk for the related assertions is assessed higher, substantive procedures are expanded, and the deviations are evaluated as a possible control deficiency after the auditor determines their nature and cause.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00494">

Each month, Cub Entertainment's assistant controller reconciles the cash account in the general ledger to the bank statement, and the controller reviews and initials the reconciliation. About 3,000 checks and transfers clear Cub's bank account each month. The auditor plans to rely on the controller's review for the whole year. How should the auditor select items to test the control?

- [o] A sample of the monthly reconciliations, from across the year
  > The control operates once a month, so the population is the twelve monthly reconciliations. For each month sampled, the auditor looks past the controller's initials to how the reconciling items were followed up and resolved.
- A sample of the checks and transfers that cleared the bank during the year
  > Individual transactions are the population for a control applied to each transaction, such as an approval. This control operates once each period.
- The December reconciliation only, since it supports the year-end balance
  > Testing December alone gives evidence about the year-end balance, a substantive purpose. Reliance for the year needs evidence that the control operated throughout the period.
- A sample of the reconciling items on the year-end bank reconciliation
  > Testing reconciling items is a substantive test of the cash balance, not a test of whether the monthly review operated.

The auditor evaluates how a control was applied at relevant times during the period, how consistently, by whom, and by what means. For a control that operates on every transaction, such as an approval, the auditor samples transactions. For a periodic control, such as a monthly reconciliation and its review, the auditor samples the periods. Because initials alone do not show that a review worked, the auditor inspects, for each month selected, how the controller investigated and resolved the reconciling items. The 3,000 monthly transactions are not the population for this control, and the December reconciliation alone covers only one month of the year of reliance.

</MultipleChoice>

---

## Timing of Tests of Controls {/* #timing-of-tests-of-controls */}

### Testing at an Interim Date {/* #testing-at-an-interim-date */}

The auditor may test controls at an **interim date**. Because the auditor usually relies on a control for the whole year, the interim results must be **rolled forward** to year-end. AU-C 330 requires two steps: obtain evidence about any **significant changes** to the controls after the interim date, and determine what **additional evidence** is needed for the **remaining period**. The factors include the significance of the assessed risks, the controls tested and the results, the length of the remaining period, the planned reduction in substantive procedures, and the control environment.

**Example:** The auditor tests Bear Co.'s credit approval control on a sample of sales from January through September and finds no deviations. During year-end fieldwork, the auditor asks the credit manager whether the approval process, the people, or the credit limits in the system changed during October through December, inspects the change log for the credit module, and tests a small additional sample of fourth-quarter sales. Together, these procedures extend the conclusion to year-end.

```drawing
# Rolling the September results forward to year-end
text: Bear Co.'s year. The auditor tests the credit approval control on sales from January through September and finds no deviations. For the remaining period, October through December, it asks what changed, inspects the change log, and tests a small extra sample.
slide: aud/8.1/rest
timeline 0..12 pad=60
- year gray 0..12 The year under audit
- 9 September 30 ;; The interim date
- 12 December 31
- span green 0..9 Tested, no deviations
- span gray 9..12 Remaining period
text For the remaining period: ask what changed, inspect the change log, and test a few more sales
```

Asking is usually only the first part. In 2012, the PCAOB [reported on its inspections](https://pcaobus.org/Inspections/Documents/12102012_Release_2012_06.pdf) of how eight U.S. firms audited internal control. One audit team had tested controls six months before year-end, and to cover those six months it only asked questions, even about controls with higher risk. The PCAOB said that this was not enough. Elsewhere in the report, it gives the rule: "Inquiry alone does not provide sufficient evidence to support a conclusion about the effectiveness of a control."

<MultipleChoice id="MCQ-AUD-00495">

The auditor of Polar Inc., a nonissuer, tests the approval of purchase orders on a sample drawn from January through September, Year 1, and finds no deviations. The auditor plans to rely on the control for all of Year 1. What must the auditor do about the period from October through December?

- Nothing more, because the interim tests found no deviations
  > Interim results do not cover the rest of the year. If the auditor relies on the control for the whole year, it needs evidence that reaches year-end.
- Repeat the full interim sample on purchase orders from the fourth quarter
  > Testing more purchase orders may be part of the response, but the standard does not require repeating the full sample. How much more evidence is needed depends on factors such as the length of the remaining period and the planned reliance.
- [o] Obtain evidence about significant changes and decide what more is needed
  > AU-C 330 requires two steps when controls are tested at an interim date: obtain evidence about significant changes to the controls after that date, and determine what additional evidence is needed for the remaining period.
- Obtain a written representation that the control did not change
  > Written representations do not replace evidence about how a control operated. The auditor needs evidence such as inquiry combined with inspection of change logs, or further testing.

When controls are tested at an interim date and relied on for the full period, AU-C 330 requires the auditor to obtain evidence about any significant changes to those controls after the interim date and to determine what additional evidence is needed for the remaining period. The factors include the significance of the assessed risks, the results of the interim tests, the length of the remaining period, the planned reduction in substantive procedures, and the control environment.

</MultipleChoice>

### Using Evidence From Prior Audits {/* #using-evidence-from-prior-audits */}

The AICPA and PCAOB standards differ here, and the exam tests the difference.

Under **AICPA standards (AU-C 330)**, the auditor may use evidence about operating effectiveness obtained in a prior audit, but only after confirming that the control has **not changed**. That confirmation requires inquiry combined with observation or inspection. If the control has changed, it must be tested in the current audit. If it has not changed, the auditor must still test it **at least once every third audit** and should test some controls in each audit. Controls that address a **significant risk** must be tested in the current period.

Under **PCAOB standards**, there is no three-year rotation. The auditor obtains evidence each year about the controls it relies on, although knowledge from prior audits can reduce the amount of testing needed.

```drawing
# When does the auditor have to test a control again?
text: Four years of audits after a control is tested in Year 1. Under AICPA standards, if nothing changes, the auditor checks for changes in Years 2 and 3 and tests again in Year 4. If the control changes in Year 2, it is tested in Year 2 and checked for changes in Years 3 and 4. If it covers a significant risk, it is tested every year. Under PCAOB standards, the auditor obtains evidence every year about any control it relies on.
slide: aud/8.1/last/2
svg h=500
<text x="780" y="40" text-anchor="middle" class="ax">Year 1</text><text x="1035" y="40" text-anchor="middle" class="ax">Year 2</text><text x="1290" y="40" text-anchor="middle" class="ax">Year 3</text><text x="1545" y="40" text-anchor="middle" class="ax">Year 4</text>
<path class="gr" d="M0 70H1680" /><text x="0" y="136">AICPA: nothing changes</text><text x="780" y="136" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="1035" y="136" text-anchor="middle">Check</text><text x="1290" y="136" text-anchor="middle">Check</text><text x="1545" y="136" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text>
<path class="gr" d="M0 174H1680" /><text x="0" y="240">AICPA: it changes in Year 2</text><text x="780" y="240" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="1035" y="240" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="1290" y="240" text-anchor="middle">Check</text><text x="1545" y="240" text-anchor="middle">Check</text>
<path class="gr" d="M0 278H1680" /><text x="0" y="344">AICPA: it covers a significant risk</text><text x="780" y="344" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="1035" y="344" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="1290" y="344" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="1545" y="344" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text>
<path class="gr" d="M0 382H1680" /><text x="0" y="448">PCAOB: any control relied on</text><text x="780" y="448" text-anchor="middle">Evidence</text><text x="1035" y="448" text-anchor="middle">Evidence</text><text x="1290" y="448" text-anchor="middle">Evidence</text><text x="1545" y="448" text-anchor="middle">Evidence</text>
small Check: ask, and observe or inspect, to confirm that the control has not changed
[phone]
svg h=700
<text x="90" y="40" text-anchor="middle" class="ax">Year 1</text><text x="285" y="40" text-anchor="middle" class="ax">Year 2</text><text x="480" y="40" text-anchor="middle" class="ax">Year 3</text><text x="675" y="40" text-anchor="middle" class="ax">Year 4</text>
<path class="gr" d="M0 70H760" /><text x="0" y="124" class="ax">AICPA: nothing changes</text><text x="90" y="182" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="285" y="182" text-anchor="middle">Check</text><text x="480" y="182" text-anchor="middle">Check</text><text x="675" y="182" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text>
<path class="gr" d="M0 222H760" /><text x="0" y="276" class="ax">AICPA: it changes in Year 2</text><text x="90" y="334" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="285" y="334" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="480" y="334" text-anchor="middle">Check</text><text x="675" y="334" text-anchor="middle">Check</text>
<path class="gr" d="M0 374H760" /><text x="0" y="428" class="ax">AICPA: it covers a significant risk</text><text x="90" y="486" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="285" y="486" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="480" y="486" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text><text x="675" y="486" text-anchor="middle" font-weight="500" style="fill:var(--green-text)">Test</text>
<path class="gr" d="M0 526H760" /><text x="0" y="580" class="ax">PCAOB: any control relied on</text><text x="90" y="638" text-anchor="middle">Evidence</text><text x="285" y="638" text-anchor="middle">Evidence</text><text x="480" y="638" text-anchor="middle">Evidence</text><text x="675" y="638" text-anchor="middle">Evidence</text>
small Check: ask, and observe or inspect, to confirm that the control has not changed
```

<MultipleChoice id="MCQ-AUD-00496">

Honeycomb & Hollow LLP audits Bear Co., a nonissuer. In the Year 2 audit, it tested four controls and found them operating effectively. In the Year 3 audit, it plans to rely on the same four controls, and inquiry combined with inspection shows that none of them has changed. The only significant risk identified in Year 3 is improper recognition of revenue on bill-and-hold sales. Which control must Honeycomb test in the Year 3 audit?

- The approval of purchase orders over \$5,000 by a department manager
  > This control has not changed, was tested in the prior audit, and does not address a significant risk, so Honeycomb may use the Year 2 evidence this year.
- The monthly reconciliation of the payables subledger to the general ledger
  > This control is unchanged, was tested last year, and does not address a significant risk, so the Year 2 evidence may be used.
- The ERP's automated three-way match of orders, receipts, and invoices
  > This control is unchanged and was tested last year, so the Year 2 evidence may be used, as for any other control that does not address a significant risk.
- [o] The controller's review of each bill-and-hold sale before it is recorded
  > This control addresses the significant risk. AU-C 330 does not allow reliance on prior-audit evidence for such a control, so Honeycomb must test it in the current audit.

Under AU-C 330, the auditor may use evidence about operating effectiveness from a prior audit if inquiry combined with observation or inspection shows that the control has not changed. Unchanged controls must still be tested at least once in every third audit, and some controls should be tested in each audit. Controls that mitigate a significant risk must be tested in the current period. In an issuer audit, PCAOB standards have no rotation: the auditor obtains evidence each year about the controls it relies on.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00497">

Honeycomb & Hollow LLP audits Polar Inc., a nonissuer, every year. In the Year 1 audit, it tested Polar's control over approving new vendors and found it operating effectively. Honeycomb plans to rely on the control in each later audit. The control does not address a significant risk, and in each audit, inquiry combined with inspection is expected to show that it has not changed. What is the latest audit in which Honeycomb must test the control's operating effectiveness again?

- The Year 2 audit
  > Testing every relied-on control every year is the PCAOB approach for issuers. For a nonissuer, AU-C 330 lets the auditor use prior-audit evidence about an unchanged control that does not address a significant risk.
- The Year 3 audit
  > This allows only one audit without testing. Under the rule of at least once in every third audit, the Year 1 test can support reliance in both the Year 2 and Year 3 audits.
- [o] The Year 4 audit
  > Testing at least once in every third audit lets the Year 1 evidence be used in the next two audits, Year 2 and Year 3, so the control must be tested again no later than the Year 4 audit.
- The Year 5 audit
  > This allows three audits without testing. After the Year 1 test, an unchanged control may go untested for only the next two audits.

Under AU-C 330, the auditor may use evidence from a prior audit about an unchanged control that does not address a significant risk, after confirming through inquiry combined with observation or inspection that it has not changed. Such a control must still be tested at least once in every third audit, so a test in Year 1 can support the Year 2 and Year 3 audits, and the next test comes no later than Year 4. The auditor should also test some controls in each audit, so that the testing of all relied-on controls does not fall in a single year.

</MultipleChoice>

#### Benchmarking Automated Controls {/* #benchmarking-automated-controls */}

In an integrated audit, the PCAOB's yearly evidence requirement has a practical strategy for **automated** controls, called **benchmarking** (AS 2201, Appendix B). An automated control does what its program tells it to, every time, unless the program or the data it uses changes. Once the auditor has tested the control (the **baseline**), it may conclude in a later year that the control is still effective without repeating those tests, if two things hold: the IT general controls over program changes, access to programs, and computer operations are effective and are tested again in the current year, and the auditor verifies that the control's program has not changed since the baseline. The auditor still obtains evidence each year; it simply comes from the IT general controls and the check for changes rather than from retesting the control.

Benchmarking suits stable applications whose controls can be traced to a defined program, especially purchased software whose code the company cannot change, and a reliable report of the dates programs were placed in production makes the check for changes easier. It does not apply to manual controls, which can break down through human failure. Nor is the baseline permanent: after a period that depends on the circumstances, such as the IT control environment, the changes made to the programs, and the consequences of an error, the auditor tests the control again to set a new one.

**Example:** Cub Entertainment, an issuer, uses purchased ticketing software that applies group discounts from a table of rates. The auditor tested the discount calculation in its Year 1 integrated audit. In Year 2, it finds the IT general controls effective, confirms that the discount table was not changed, and finds no change to the program in the production report, so it need not retest the calculation.

<MultipleChoice id="MCQ-AUD-00498">

Honeycomb & Hollow LLP performs integrated audits of Sloth Security, an issuer. In Year 1, it tested four of Sloth's controls and found them effective, and it plans to rely on all four in Year 2. Its Year 2 tests found the IT general controls over Sloth's ERP system effective, but found that programmers can move changes to Sloth's separate billing system into production without approval. For which control may Honeycomb conclude that the control remains effective without repeating its Year 1 tests?

- An automated credit check in the ERP system, whose program changed in Year 2
  > Benchmarking requires verifying that the program has not changed since the baseline. A changed control must be tested again, which sets a new baseline.
- An automated late-fee calculation in the billing system, unchanged per its log
  > Benchmarking depends on effective IT general controls over program changes. Because programmers can change the billing system without approval, its log cannot reliably show that the program is unchanged.
- A manager's monthly review of an exception report from the ERP system
  > Benchmarking applies only to automated controls. A manual review can break down through human failure, so its operating effectiveness is tested each year.
- [o] An automated three-way match in the ERP system, unchanged per its log
  > The match is automated, the ERP system's IT general controls were tested in Year 2 and found effective, and the log shows no change since the Year 1 baseline, so benchmarking applies.

Under PCAOB standards, the auditor obtains evidence each year about the controls it relies on. For an automated control, benchmarking lets that evidence come from current tests of the IT general controls over program changes, access, and computer operations, plus verification that the program has not changed since the auditor last tested the control. All three conditions hold only for the three-way match: it is automated, the ERP system's IT general controls are effective, and its program is unchanged. The credit check has changed, the billing system's change controls are deficient, and the review is manual, so Honeycomb must test each of those three controls in Year 2.

</MultipleChoice>

### Testing for the Period of Reliance {/* #testing-for-the-period-of-reliance */}

How much of the year a test of controls must cover depends on when the control operates and how long the auditor relies on it. Some controls matter only at one point in time. Controls over a **year-end physical inventory count**, such as prenumbered count tags, counting in pairs, and recounts by supervisors, operate only while the count is taken, so evidence from the count itself can be enough, and there is no earlier operation to test. A control the auditor relies on **over a period**, as with most controls over the flow of transactions, must be tested at relevant times throughout that period.

The same idea applies when a control **changes during the year**. The old and new versions are different controls, and each is tested for the time it operated. Suppose Cub Entertainment replaced a supervisor's manual approval of refunds with an automated refund limit on July 1. An auditor relying on refund controls for the whole year tests the manual approval for January through June and the automated limit, with its IT general controls, for July through December. Testing only the new control supports reliance for the second half of the year. For the first half, control risk stays at the maximum, and the substantive procedures for refunds recorded in those months are designed accordingly.

```drawing
# Cub changes a control on July 1, so there are two to test
text: Cub Entertainment's year. A supervisor approves refunds from January through June, and an automated limit applies from July 1 through December. The auditor tests each control for the months when it operated.
slide: aud/8.1/rest/4
timeline 0..12 pad=60
- 6 July 1 ;; The control changes
- span gray 0..6 Test the supervisor's approval
- span green 6..12 Test the automated limit
```

<MultipleChoice id="MCQ-AUD-00499">

Polar Inc. counts all of its inventory on December 31, Year 1, its year-end, and adjusts its records to the count. The auditor plans to rely on Polar's controls over the count, such as prenumbered count tags, counting in pairs, and recounts by supervisors, in designing its substantive procedures for inventory. Polar's warehouse also has controls over receiving and shipping that operate all year. When should the auditor test the controls over the count?

- [o] During the count, the only time the controls operate
  > Count controls operate while the count is taken. Evidence from that point in time covers the whole period in which the auditor relies on them.
- Throughout Year 1, using samples drawn from each quarter
  > Testing across the year suits controls that operate over a period, such as Polar's receiving and shipping controls. The count controls operate only on December 31.
- At an interim date, with a roll-forward to December 31
  > A roll-forward extends interim evidence about a control that operates throughout the year. Controls over a year-end count have no earlier operation to test or to roll forward.
- Before the count, by inspecting the written count instructions
  > Reading the instructions helps evaluate the design of the controls, not whether they operated. Operating effectiveness is tested while the count is under way.

How long a test must cover depends on how the control operates and how the auditor relies on it. Evidence about a single point in time can be enough for a control that operates only then, such as the controls over a year-end physical count. The auditor tests them during the count, for example by watching teams count in pairs, accounting for the tag numbers, and noting the supervisors' recounts. Controls that operate throughout the year, such as Polar's receiving and shipping controls, need tests that cover the period of reliance.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00500">

Until June 30, Year 1, a manager at Grizzly Inc. manually approved each purchase order over \$5,000. On July 1, Grizzly replaced the manual approval with an automated workflow that will not send a purchase order over \$5,000 until an authorized manager approves it in the system. The auditor tested the workflow and the related IT general controls and found them effective. The auditor plans to rely on approval controls over purchases for all of Year 1. What else must the auditor do to support that reliance?

- Nothing more, since the workflow was effective at year-end
  > Reliance for the whole year needs evidence for the whole year. The workflow did not exist in the first half, so its effectiveness says nothing about January through June.
- Extend the results for the workflow back to January 1
  > Results can be extended only over a period when the tested control operated. The workflow began on July 1, and the manual approval in effect before it is a different control.
- [o] Test the manual approval for January through June
  > The manual approval was the control in place for the first six months. Reliance for the full year requires evidence that it operated effectively during that time.
- Obtain a written representation about the manual approval
  > A written representation is not evidence that a control operated. The manual approval must be tested like any other control the auditor relies on.

When a control changes during the year, the old and new versions are different controls, and each is tested for the time it operated. Grizzly's workflow, tested along with its IT general controls, supports reliance from July 1 through year-end. For January through June, the auditor must test the manual approval, for example by inspecting a sample of purchase orders from those months for the manager's approval. Had the auditor chosen not to, control risk for purchases in the first half would be at the maximum, and substantive procedures would be designed accordingly.

</MultipleChoice>

---

## Using the Results: Control Risk and Substantive Testing {/* #using-the-results-control-risk-and-substantive-testing */}

Under SAS 145, the auditor assesses inherent risk and control risk **separately**. The results of tests of controls set control risk, and control risk and the needed amount of substantive testing move in the same direction: the more effective the controls, the lower the control risk and the less substantive work is needed.

| Test Results | Assessed Control Risk | Effect on Substantive Procedures |
|---|---|---|
| Controls operated effectively, with deviations within the tolerable rate | Below maximum | May be reduced in nature, timing, or extent |
| Deviations exceed the tolerable rate, or controls did not operate effectively | Maximum (or close to it) | Expanded to compensate |
| Controls not tested (substantive approach) | Maximum | Full substantive procedures; RMM equals inherent risk |

**Example:** The auditor tests Bear Co.'s three-way match (purchase order, receiving report, and vendor invoice) on a sample of 50 purchases and finds no deviations. Control risk for the occurrence of purchases and existence of accounts payable is assessed as low, so the auditor vouches a smaller sample of recorded disbursements than it otherwise would.

Even with excellent controls, substantive procedures can be reduced but never eliminated for the relevant assertions of significant classes of transactions, account balances, and disclosures. The [Risk Assessment Procedures](../audit-planning-and-risk-assessment/risk-assessment-procedures.md) chapter shows how control risk fits into the audit risk model.

<MultipleChoice id="MCQ-AUD-00501">

Honeycomb & Hollow LLP decides not to test Panda Industries' controls over payroll, because a substantive approach is more efficient for Panda's small, stable workforce. Honeycomb evaluated the design of the payroll controls and determined that they have been implemented, and it assessed inherent risk for payroll as moderate. How should Honeycomb assess the risk of material misstatement for payroll?

- Below inherent risk, because the controls are designed well and implemented
  > Design and implementation show that a control exists, not that it worked. Without tests of operating effectiveness, control risk cannot be assessed below the maximum.
- Above inherent risk, because untested controls must be treated as deficient
  > Choosing not to test controls is not a finding that they are deficient. Control risk at the maximum leaves the risk of material misstatement equal to inherent risk, not above it.
- At the maximum, whatever inherent risk is, because no controls were tested
  > This confuses control risk with the combined risk. Control risk is at the maximum, but the risk of material misstatement still reflects the moderate inherent risk.
- [o] Equal to inherent risk, because control risk is at the maximum
  > When controls are not tested, control risk is assessed at the maximum, so the risk of material misstatement equals inherent risk, and substantive procedures carry the full load.

Under SAS 145, the auditor assesses inherent risk and control risk separately. Tests of operating effectiveness can support control risk below the maximum; without them, control risk is at the maximum, so the risk of material misstatement equals inherent risk, here moderate, and substantive procedures are designed for that level. Evaluating design and implementation is part of every audit's risk assessment, but it does not by itself support a lower control risk.

</MultipleChoice>

---

## Dual-Purpose Tests {/* #dual-purpose-tests */}

A **dual-purpose test** uses the same sample of transactions for a test of controls and a substantive test of details at the same time. It is efficient, and it is common in practice.

**Example:** The auditor selects 50 sales invoices at Panda Industries. For each one, the auditor:

- **Tests the control:** inspects for evidence that a supervisor approved the customer's credit before shipment
- **Tests the details:** agrees the invoice amount, date, and customer to the shipping document and customer order

Two rules apply. The sample must be large enough for **both** objectives. And the results must be **evaluated separately**: a missing credit approval is a control deviation, while a wrong price is a monetary misstatement. One can occur without the other, and they have different consequences. If the control test reveals deviations, the auditor also reconsiders whether the planned substantive testing is still enough.

```drawing
# One invoice, and two results to evaluate
text: One of Panda's 50 invoices answers two questions. Did a supervisor approve the credit? If not, it is a control deviation. Do the amount, date, and customer agree with the documents? If not, it is a misstatement.
slide: aud/8.1/both/2
tree
- One of Panda's 50 invoices
  - Was the credit approved? ;; If not, a control deviation
  - Does it agree with the documents? ;; If not, a misstatement
```

<MultipleChoice id="MCQ-AUD-00502">

For a dual-purpose test at Panda Industries, the auditor selects 50 sales invoices. For each one, it inspects for evidence that a supervisor approved the customer's credit before shipment and agrees the invoice amount to the shipping document and customer order. Four invoices lack evidence of credit approval. Two invoices were billed at the wrong price: one of the four without approval, and one that was approved. What is the sample deviation rate for the test of the credit approval control?

- 4%
  > This counts the two pricing errors (2 ÷ 50). A wrong price is a monetary misstatement in the test of details; the control deviations are the missing approvals.
- [o] 8%
  > Four of the 50 invoices lack credit approval, so the deviation rate is 4 ÷ 50 = 8%. Whether an invoice was also mispriced does not affect the control test.
- 10%
  > This counts every invoice with any exception (5 ÷ 50), adding the approved invoice with a pricing error. That error is a misstatement, not a control deviation.
- 12%
  > This adds the 4 missing approvals and the 2 pricing errors (6 ÷ 50), mixing the two tests and counting one invoice twice.

A dual-purpose test uses one sample for two objectives, and the results are evaluated separately. The control deviations are the invoices without credit approval, 4 of 50, or 8%, which the auditor compares with the tolerable rate. The two pricing errors are monetary misstatements, evaluated in the test of details. One can occur without the other, as the approved but mispriced invoice shows.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| **Purpose** | Evidence that controls operated effectively throughout the period of reliance |
| **When required** | Planned reliance on controls; substantive procedures alone insufficient; integrated audit of an issuer |
| **Procedures** | Inquiry (never alone), observation, inspection, reperformance (strongest) |
| **Deviations** | Compare the sample rate with the tolerable rate; consider cause; evaluate as a possible deficiency |
| **Interim testing** | Obtain evidence about significant changes after the interim date; decide what more is needed for the remaining period |
| **Prior-year evidence** | AICPA: allowed if unchanged, test at least every third audit, significant-risk controls every year; PCAOB: no rotation |
| **Effect on substantive work** | Effective controls reduce, but never eliminate, substantive procedures |
| **Dual-purpose tests** | One sample, two objectives; evaluate deviations and misstatements separately |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00503">

Sloth Security is an issuer, and Honeycomb & Hollow LLP performs an integrated audit of its financial statements and its internal control over financial reporting. Sloth earns its revenue from about 40 large installation contracts a year, and revenue is a significant account. For the financial statement audit alone, Honeycomb would prefer a substantive approach to revenue. What must Honeycomb do about Sloth's controls over revenue?

- Nothing beyond risk assessment, because a substantive approach is more efficient
  > A substantive approach is a choice for a nonissuer, or in a financial statement audit alone. An opinion on internal control over financial reporting requires evidence that the controls operated.
- Evaluate their design and implementation, but not their operation
  > Design and implementation show that a control exists and could work. The opinion on internal control also requires evidence that the controls operated effectively.
- Rely on the tests that management performed for its own assessment
  > Management's assessment is the subject of the auditor's opinion, so its tests cannot take the place of the auditor's own. AS 2201 lets the auditor use the work of competent, objective others to reduce its own testing, not to replace it.
- [o] Test their operating effectiveness to support the internal control opinion
  > An integrated audit requires the auditor to test the operating effectiveness of the controls important to its conclusion about each relevant assertion in a significant account, such as revenue.

Outside an integrated audit, testing controls is required only when the auditor plans to rely on them or when substantive procedures alone cannot provide sufficient appropriate evidence; otherwise a substantive approach, with control risk at the maximum, is a choice. An integrated audit adds a third requirement. To report on Sloth's internal control over financial reporting under SOX Section 404(b), Honeycomb must test the operating effectiveness of the controls important to its conclusion about each relevant assertion in a significant account, and revenue is one. Design and implementation alone do not support that opinion, and management's own tests cannot replace Honeycomb's. The small number of large contracts still shapes how Honeycomb designs its substantive procedures for revenue.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00504">

Kodiak Partners requires its purchasing manager to approve each purchase order over \$5,000 before the order is placed. Kodiak's policy lets a designated backup manager approve orders while the purchasing manager is away, and an approval may be signed on the order or entered in the purchasing system. The auditor tests 50 purchase orders over \$5,000 and sets a tolerable deviation rate of 5%. Two orders were approved by the purchasing manager only after the goods had been ordered, one was approved by a buyer with no approval authority, one was approved by the backup manager while the purchasing manager was on vacation, and one was approved in the purchasing system and bears no signature. The rest were signed by the purchasing manager before the orders were placed. What is the sample deviation rate?

- 2%
  > This counts only the buyer's approval (1 ÷ 50). An approval given after the goods were ordered is also a deviation, because the control requires approval before the order is placed, when it can still stop an unauthorized purchase.
- [o] 6%
  > Three orders were not approved as designed: two approved only after ordering and one approved by a buyer without authority. 3 ÷ 50 = 6%.
- 8%
  > This adds the backup manager's approval (4 ÷ 50). Kodiak's policy designates the backup to approve while the purchasing manager is away, so that order was approved as designed.
- 10%
  > This counts every order with anything unusual (5 ÷ 50), including the backup's approval and the approval entered in the system, both of which Kodiak's policy allows.

A deviation is a failure to perform the control as designed, and the auditor looks at when and by whom the control was applied, not only whether it was. An approval given after the goods were ordered cannot prevent an unauthorized purchase, and a buyer without authority cannot give the approval the control requires. Approvals by the designated backup and in the purchasing system are allowed by Kodiak's policy, so they are not deviations. The sample deviation rate is 3 ÷ 50 = 6%, above the 5% tolerable rate, so the auditor cannot rely on the control as planned and evaluates the deviations as a possible control deficiency.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00505">

Honeycomb & Hollow LLP audits Panda Industries, a nonissuer. In the Year 1 audit, it tested Panda's monthly review of changes to payroll rates and found it operating effectively. In the Year 2 audit, Honeycomb plans to rely on the review again and to use the Year 1 evidence of its operating effectiveness. The review does not address a significant risk, and Panda's payroll expense rose 4% in Year 2. Which procedure would be sufficient to establish that the review has not changed?

- [o] Inquiry of the payroll manager and inspection of a Year 2 review
  > AU-C 330 requires inquiry combined with observation or inspection. Inspecting a review performed in Year 2 corroborates the payroll manager's answer that the review still works as it did in Year 1.
- Inquiry of the payroll manager and of the controller about changes
  > Asking two people is still inquiry alone, which is never sufficient. AU-C 330 requires inquiry combined with observation or inspection.
- A written representation from management that it has not changed
  > A written representation does not replace evidence. The auditor must corroborate inquiry with observation or inspection.
- A comparison of Year 2 payroll expense with Year 1 payroll expense
  > An analytical comparison is a substantive procedure about the expense. It says nothing about whether the review has changed.

Under AU-C 330, the auditor may use evidence from a prior audit about a control that does not address a significant risk, but only after confirming that the control has not changed, through inquiry combined with observation or inspection. Inquiry alone is never sufficient, however many people are asked, and a written representation is not evidence about how a control works. The 4% rise in payroll expense is a matter for substantive procedures. If the inquiry and inspection showed that the review had changed, Honeycomb would have to test it in Year 2.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00506">

Honeycomb & Hollow LLP tests Grizzly Inc.'s controls over cash disbursements, finds no deviations, and assesses control risk for the occurrence of disbursements as low. Inherent risk for that assertion is moderate, and disbursements are a significant class of transactions. How do these results affect Honeycomb's substantive procedures for the occurrence of disbursements?

- They may be omitted, because the controls operated effectively
  > Substantive procedures can be reduced but never eliminated for a relevant assertion of a significant class of transactions, however effective the controls.
- They are unchanged, because control risk does not affect substantive work
  > Control risk and the needed amount of substantive testing move in the same direction. Low control risk lowers the risk of material misstatement and allows less substantive work.
- [o] They may be reduced in nature, timing, or extent, but not eliminated
  > Effective controls support control risk below the maximum, so substantive procedures may be reduced, but some are always performed for a relevant assertion of a significant class of transactions.
- They must be expanded, because inherent risk is moderate
  > Moderate inherent risk combined with low control risk gives a risk of material misstatement below inherent risk, which calls for less substantive work than a substantive approach would, not more.

Under SAS 145, the auditor assesses inherent risk and control risk separately. Tests of controls with no deviations support control risk below the maximum, here low, so the risk of material misstatement for the occurrence of disbursements is lower than the moderate inherent risk alone would make it. Substantive procedures may then be reduced in nature, timing, or extent, for example by vouching a smaller sample of disbursements. They cannot be eliminated, because substantive procedures are required for each relevant assertion of each significant class of transactions, account balance, and disclosure, whatever the assessed risk.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00507">

Polar Inc.'s auditor plans a dual-purpose test of purchase vouchers: for each voucher, it will inspect for the accounts payable supervisor's approval and agree the amount to the vendor's invoice and the receiving report. The test of the approval control needs 60 vouchers. The test of details would need 40 vouchers if control risk were low and 90 if control risk were at the maximum. The auditor selects 60 vouchers and performs both tests on each. The control test finds a deviation rate well above the tolerable rate, and the auditor assesses control risk at the maximum. How many more vouchers must the auditor examine for the test of details?

- 0
  > This keeps the original plan. The 60 vouchers exceed the 40 needed at low control risk, but control risk is now at the maximum, so the test of details needs 90.
- [o] 30
  > With control risk at the maximum, the test of details needs 90 vouchers. The 60 already tested for details count toward that, so 30 more are needed.
- 50
  > This subtracts the 40 originally planned for the test of details from 90, forgetting that the test of details was performed on all 60 vouchers in the dual-purpose sample.
- 90
  > This ignores the 60 vouchers already tested for details. They remain valid evidence for the test of details and count toward the 90 needed.

A dual-purpose sample must be large enough for both objectives, so the auditor selected 60 vouchers, the size the control test needed, and performed the test of details on all 60. The two tests are evaluated separately. Because the control test found too many deviations, the auditor reconsiders whether the planned substantive testing is still enough: with control risk at the maximum, the test of details needs 90 vouchers. The 60 already tested count toward that, so the auditor selects 90 - 60 = 30 more from the same population.

</MultipleChoice>
