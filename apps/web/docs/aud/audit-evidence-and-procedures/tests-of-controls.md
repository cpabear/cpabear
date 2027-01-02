---
uid: aud-tests-of-controls
description: "Tests of controls: when they are required, how to do them, deviations, timing, and the effect on risk. Free AUD chapter with practice questions."
---

# Tests of Controls

<Picture name="shield" />

Once the auditor understands an entity's internal control and has identified the controls that address the risks of material misstatement, the next decision is whether to **test** them. A test of controls asks a simple question: did this control actually work, consistently, throughout the period? The answer drives the auditor's assessment of **control risk** and therefore how much substantive testing is needed. This chapter covers when tests of controls are required, the procedures used, how deviations are evaluated, timing and the use of evidence from prior audits, and dual-purpose tests under AICPA auditing standards (GAAS) and PCAOB standards.

Testing controls is different from understanding them. During risk assessment, the auditor evaluates the **design** of relevant controls and determines whether they have been **implemented** (see [Risk Assessment Procedures](../audit-planning-and-risk-assessment/risk-assessment-procedures.md)). That tells the auditor a control exists and could work. Only a test of **operating effectiveness** shows that it did work over the period.

---

## When Tests of Controls Are Required {/* #when-tests-of-controls-are-required */}

| Situation | Why Testing Is Required |
|---|---|
| **The auditor plans to rely on controls** | If the risk assessment assumes controls operate effectively, so that substantive testing can be reduced, the auditor must test them to support that assumption |
| **Substantive procedures alone cannot provide sufficient evidence** | In highly automated processes with little or no paper trail, evidence about the amounts may exist only if the controls over processing are effective |
| **Integrated audit of an issuer** | When an issuer's auditor must report on internal control over financial reporting under SOX Section 404(b), PCAOB standards require testing controls to support that opinion |

Otherwise, testing controls is a choice. The auditor may decide that a **substantive approach** is more efficient, for example when there are few, large transactions. In that case, control risk is assessed at the **maximum**, so the risk of material misstatement equals inherent risk, and substantive procedures carry the full load.

```drawing
id: FIG-AUD-00171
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

Under AICPA auditing standards, tests of operating effectiveness are required in two situations: when the auditor's risk assessment assumes that controls operate effectively (the auditor plans to rely on them), and when substantive procedures alone cannot provide sufficient appropriate evidence at the assertion level. An integrated audit of an issuer adds a third. Otherwise testing controls is a choice, and a substantive approach with control risk at the maximum is acceptable.

```drawing
id: FIG-AUD-01041
# Three reasons to test a control, and Panda has the second
text: Questions in order. Does the auditor plan to rely on it? If yes: Test it. Can substantive tests alone give enough evidence? If no: Test it, Panda's online sales. Is it an integrated audit? If yes: Test it. At the end: Testing is a choice.
fork
- Does the auditor plan to rely on it? | Yes > Test it
- Can substantive tests alone give enough evidence? | No > __Test it__ ;; Panda's online sales
- Is it an integrated audit? | Yes > Test it
- (end) Testing is a choice
```

</MultipleChoice>

---

## Procedures Used to Test Controls {/* #procedures-used-to-test-controls */}

### Inquiry {/* #inquiry */}

**Inquiry** means asking the people who perform or oversee a control how it works, how consistently it is applied, and what happens when exceptions occur. It is a useful starting point, but **inquiry alone is not sufficient** to test operating effectiveness. (An integrated audit has one narrow exception, for the last months of a year whose earlier months have been tested: see [When Inquiry Alone Can Be Enough](#when-inquiry-alone-can-be-enough).)

**Example:** Grizzly Inc.'s accounts payable clerk explains in detail how she matches each invoice to the purchase order and receiving report before approving payment. The explanation is helpful but is not evidence that she actually does it.

### Observation {/* #observation */}

<Picture name="robin-matches" />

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
id: FIG-AUD-00172
# The initials are there, and the match still failed
text: Three documents for one purchase at Grizzly. The purchase order and the receiving report show 100 units, and the vendor's invoice shows 120 units and carries the clerk's initials. Inspecting the invoice for initials finds nothing wrong. Matching the three documents again finds the 20 extra units.
slide: aud/8.1/four/3
svg h=340
<picture name="form" x="100" y="160" width="200" height="160" /><text x="20" y="216" font-weight="500">Purchase order</text><text x="20" y="268">100 units</text>
<picture name="packages" x="680" y="160" width="200" height="160" /><text x="600" y="216" font-weight="500">Receiving report</text><text x="600" y="268">100 units</text>
<picture name="invoice" x="1260" y="160" width="200" height="160" /><text x="1180" y="216" font-weight="500">Vendor's invoice</text><text x="1180" y="268">120 units</text><text x="1180" y="320" class="ax">Initialed by the clerk</text>
list plain
- Inspection: the initials are there
- Reperformance: the invoice bills for __20 units too many__
[phone]
svg h=400
<picture name="form" x="62" y="116" width="120" height="110" /><text x="150" y="74">Purchase order</text><text x="760" y="74" text-anchor="end">100 units</text>
<path class="gr" d="M0 130H760" />
<picture name="packages" x="62" y="252" width="120" height="110" /><text x="150" y="210">Receiving report</text><text x="760" y="210" text-anchor="end">100 units</text>
<path class="gr" d="M0 266H760" />
<picture name="invoice" x="62" y="388" width="120" height="110" /><text x="150" y="346">Vendor's invoice</text><text x="760" y="346" text-anchor="end">120 units</text>
list plain
- Inspection: the initials are there
- Reperformance: the invoice bills // for __20 units too many__
```

| Procedure | Strength of Evidence | Best Used For |
|---|---|---|
| **Inquiry** | Weakest; not sufficient alone | Understanding the control; always combined with another procedure |
| **Observation** | Moderate; point in time only | Controls that leave no documentation, such as physical controls |
| **Inspection** | Strong | Controls that leave evidence (signatures, approvals, reviewed reconciliations) |
| **Reperformance** | Strongest | Calculations, reconciliations, and automated controls |

**Automated controls** behave consistently unless the program changes. So if the IT general controls over program changes and access are effective, testing a single operation of an automated control can provide sufficient evidence for the whole period. If the ITGCs are deficient, that conclusion does not hold.

<MultipleChoice id="MCQ-AUD-00489">

The billing system at Grizzly Inc. automatically computes sales tax from a rate table. The IT general controls were effective all year, and neither the program nor the table changed. Which of the following approaches to testing the automated control is most appropriate?

- [o] Test the calculation on one or a few invoices and rely on the IT general controls
  > An automated control performs the same way every time unless the program or its data change. With effective program change and access controls, testing a single operation can support reliance for the whole year.
- Recalculate the sales tax on a statistical sample of 60 invoices from across the year
  > Attribute sampling suits manual controls, which people can perform inconsistently. Effective IT general controls already support the consistency of an automated calculation, so a large sample adds little.
- Ask the IT manager whether the calculation has changed during the year
  > Inquiry alone is not sufficient evidence of operating effectiveness, and asking about changes does not show that the calculation produces the right result.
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
  > This is more inquiry. Inquiry alone is not sufficient to test operating effectiveness, however many people are asked.

Each procedure suits different controls. Inquiry is not sufficient alone. Observation shows that a control operated at the moment observed and suits controls that leave no documentation, such as segregation of duties. Inspection suits controls that leave evidence, such as signatures and approvals, and reperformance suits calculations, reconciliations, and automated controls. Because this separation leaves no trail, the auditor combines inquiry with observation, keeping in mind that people tend to follow procedures more carefully while the auditor is watching.

</MultipleChoice>

### Testing Management Review Controls {/* #testing-management-review-controls */}

Many important controls are reviews. A controller compares each month's expenses with budget and investigates large variances; a credit manager reviews a report of customers over their credit limits and stops their orders. A signature or initials on the report shows that someone looked at it. It does not show that the review would catch a misstatement, so inspecting sign-offs is not enough to test a review control.

<Picture name="controller-calls" />

Testing a review control centers on three questions developed in the subsections below: whether the review is **precise** enough (measured against materiality, not account size) to catch a material misstatement; whether the system reports and budgets the reviewer uses are reliable, including any **indirect controls** (such as IT general controls) they depend on; and whether the reviewer actually investigated and resolved items meeting the follow-up criteria.

**Example:** Grizzly Inc.'s controller investigates every expense variance from budget over \$50,000, and materiality is \$400,000. The auditor selects three months, identifies the variances over \$50,000 in each, and inspects the controller's notes and the corrections that followed. Had the threshold been \$1,000,000, the review could not address the risk of a material misstatement of expenses, however consistently it was performed.

```drawing
id: FIG-AUD-00173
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

Each week, the credit manager of Kodiak Partners reviews a system report of customers over their credit limits, places a hold on their new orders, and initials the report. Which of the following procedures would provide the best evidence that the review operated effectively?

- Inspecting a sample of weekly reports for the credit manager's initials
  > Initials show that the credit manager looked at each report, not that the customers listed on it were stopped. A sign-off alone does not show that the review worked.
- Asking the credit manager to describe how each report is reviewed
  > Inquiry alone is not sufficient evidence of operating effectiveness. The credit manager's description must be corroborated with evidence of what was actually done.
- [o] Checking that holds were placed on customers listed on sampled reports
  > The review exists to stop orders from customers over their limits. Selecting customers from sampled reports and checking the order system for a hold shows whether the credit manager acted on what the report showed.
- Confirming the year-end balances of customers that exceeded their limits
  > Confirmation is a substantive test of whether the balances exist. It gives no evidence about whether the credit manager reviewed the reports and placed holds during the year.

A review control works only if the reviewer acts on what the review finds. Initials show that the credit manager looked at a report, not that the customers over their limits were stopped, and inquiry alone is not sufficient. So the auditor selects a sample of weekly reports and, for customers listed on them, checks that holds were placed and kept until the balances came down. Because the credit manager works from a system report, the auditor also determines whether it needs evidence that the report lists every customer over its limit, an indirect control. Confirming balances is a substantive test of existence, not a test of the review.

```drawing
id: FIG-AUD-01042
# The initials come before the part that matters
text: A timeline. Report: Lists customers over their limits. Initials: The manager has seen it. Holds: New orders are blocked. Payment: The hold comes off. A period: Shown by initials. A period: Shown by the holds.
timeline 0..3 pad=90
- 0 w=300 Report ;; Lists customers over their limits
- 1 w=300 Initials ;; The manager has seen it
- 2 w=300 Holds ;; New orders are blocked
- 3 w=300 Payment ;; The hold comes off
- span gray 0..1 Shown by initials
- span green 1..3 Shown by the holds
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00492">

Each quarter, the CFO of Polar Inc. investigates any change of more than \$3,000,000 in a region's revenue of about \$40,000,000. Materiality is \$1,500,000. The auditor finds that every such change was investigated. What should the auditor conclude about relying on the review to detect a material misstatement of revenue?

- Supported, because the CFO investigated every change over the threshold
  > The test shows that the review operated as designed, not that the design can catch a material misstatement. Whether a review operated and whether it is precise enough are separate questions.
- [o] Not supported, because the threshold is twice materiality
  > A misstatement of up to \$3,000,000 in a region, twice materiality, would not trigger an investigation, so the review is not precise enough to address the risk of material misstatement.
- Supported, because the threshold is under 10% of each region's revenue
  > Precision is judged against materiality, not against the size of the account. A threshold that is small next to \$40,000,000 of quarterly revenue can still let a material misstatement through.
- Not supported, because the review detects errors instead of preventing them
  > Detective and preventive controls can both address a risk of material misstatement. The problem with this review is its precision, not its type.

Testing a review control asks two questions: did it operate as designed, and is it precise enough to detect a misstatement that could be material? The CFO followed the procedure, but the threshold for investigating is \$3,000,000, twice the \$1,500,000 materiality, so a misstatement of \$2,500,000 in a region could pass without investigation. The review cannot be relied on to address the risk that revenue is materially misstated. The auditor designs substantive procedures for revenue without that reliance and evaluates the imprecise design as a possible control deficiency.

```drawing
id: FIG-AUD-01043
# Half of what the CFO lets go is above materiality
text: A bar. Changes the CFO does not investigate: up to $3,000,000: $1,500,000 (up to materiality) and $1,500,000 (material, and missed).
stack max=3000000 Changes the CFO does not investigate: up to $3,000,000
- gray 1500000 $1,500,000 ;; Up to materiality
- green 1500000 $1,500,000 ;; __=yellow Material, and missed__
```

</MultipleChoice>

#### What a Signature Leaves Open {/* #what-a-signature-leaves-open */}

<Picture name="signs-report" />

The PCAOB's staff put the problem in one sentence, in [guidance for audits of public companies](https://pcaobus.org/Standards/QandA/10-24-2013_SAPA_11.pdf) from October 2013: "Verifying that a review was signed off provides little or no evidence by itself about the control's effectiveness." AICPA auditing standards lead to the same place: they require evidence of how a control was applied during the year, how consistently, and by whom, including whether that person has the authority and competence to perform it. A signature speaks only to the last of these, and only in part.

So the auditor asks the questions that a signature cannot answer. Most of them are about the **design** of the review: done exactly as planned, could it catch a material misstatement? The last is about its **operation**: was it done that way all year?

| Question | What the auditor wants to know |
|---|---|
| What is compared with what? | Whether the budget, forecast, or prior-year amount is a sound expectation, so that an error would stand out |
| In how much detail? | Whether amounts are compared by account, location, or product, or only in total |
| What triggers follow-up? | Whether the threshold is low enough, given materiality |
| Where do the numbers come from? | Whether the report and the budget are complete and accurate |
| Who reviews, and how often? | Whether the reviewer has the competence and authority, and reviews often enough to catch an error before it has a material effect |
| What happened to each difference? | Whether it was investigated and resolved, and the books corrected where they were wrong |

<MultipleChoice id="MCQ-AUD-02001">

Each month, the payroll director of Sloth Security compares each department's wages with budget and investigates differences over a set amount. Which of the following matters bears on whether the review operated effectively, rather than on whether it is well designed?

- Whether the amount that triggers an investigation is low enough, given materiality
  > The trigger is part of the design. A trigger that is too high would let a material misstatement through even if the director followed the procedure perfectly.
- Whether the budget is a sound expectation of each department's wages
  > What the wages are compared with is part of the design. If the budget is not a sound expectation, an error does not stand out, however carefully the comparison is made.
- [o] Whether the director resolved the differences that were over the set amount
  > This asks what the director did during the year. A review operates effectively only if the differences that met its criteria were investigated and resolved, and errors were corrected.
- Whether comparing wages by department is detailed enough to show an error
  > The level of detail is part of the design. It decides which errors could show up at all, before anyone performs the review.

The design of a review asks whether it could catch a material misstatement if it were done exactly as planned. That depends on what is compared with what, in how much detail, what triggers an investigation, and how reliable the budget and the report are. Operation asks whether the review was done that way all year, so the auditor looks at how the director followed up the differences over the set amount. The auditor needs evidence of both. A sound design that nobody follows does not support reliance, and neither does a poor one that everybody follows. The director's signature would settle neither question.

</MultipleChoice>

#### How Precise Is the Review? {/* #how-precise-is-the-review */}

The threshold is only part of a review's precision. The same PCAOB staff guidance names other factors, and they are useful in any audit:

- **Purpose.** A review meant to prevent or detect misstatements is generally more precise than one that only identifies and explains differences.
- **Level of detail.** A comparison by location or product line is generally more precise than one of company totals.
- **Consistency.** A review done routinely is generally more precise than one done now and then.
- **Link to the assertion.** A review that relates only indirectly to an assertion is less likely to catch a misstatement of it. For example, a sales manager's review of a summary of sales by region relates only indirectly to the completeness of sales, so it may address that risk less effectively than matching shipping documents with billing documents.
- **Predictability.** A review that compares amounts with a budget works for steady, routine expenses. For amounts that are complex or hard to predict, it may not be precise enough, and the auditor may need to test other controls along with it.

**Totals hide errors that offset.** In March, the warehouse expenses of Grizzly, a nonissuer, came to \$2,010,000 against a budget of \$2,000,000. In total, the difference is \$10,000, and nobody would look further. By account, two differences are over the controller's \$50,000 threshold, and both turn out to be errors:

| March | Budget | Recorded | Difference |
|---|---:|---:|---:|
| Wages | \$1,200,000 | \$1,080,000 | (\$120,000) |
| Freight | 400,000 | 400,000 | 0 |
| Rent | 300,000 | 300,000 | 0 |
| Repairs | 100,000 | 230,000 | 130,000 |
| **Total** | **\$2,000,000** | **\$2,010,000** | **\$10,000** |

<Picture name="packing-machine" />

One warehouse's pay of \$120,000 was left out of wages, and a \$130,000 packing machine that belongs in equipment was charged to repairs. A controller who read only the last line would have signed for both.

**Small errors add up.** A threshold well under materiality can still let the same error through every month. Suppose freight is recorded \$45,000 too high each month. No month reaches \$50,000, yet the year is off by 12 × \$45,000 = \$540,000, more than materiality of \$400,000. So the auditor asks whether the criteria would catch misstatements that are material in combination, not only one at a time. Grizzly's controller also compares the **year to date** with the budget, and there the error reaches \$90,000 by the end of February.

```drawing
id: FIG-AUD-00174
# $45,000 a month stays under the threshold, and passes materiality
text: Grizzly's freight is $45,000 too high each month, which is under the controller's threshold of $50,000. The total error grows by $45,000 a month, passes materiality of $400,000 in September, and reaches $540,000 in December.
slide: aud/8.3/limit/2
chart h=460 x=0..12 y=0..600000:200000 $ xt="1 January, 6 June, 12 December" right=300
- hline gray 400000 ;; Materiality
- line green 0,0 12,540000 at=5.2,60000 ;; The error so far
- ring 12,540000
- note 9.4,560000 ;; $540,000
[phone]
chart h=460 x=0..12.6 y=0..600000:200000 $ xt="1 Jan, 6 June, 12 Dec"
- hline gray 400000
- line green 0,0 12,540000 at=7,100000 ;; The error so far
- note 3.2,450000 ;; Materiality
- note 9,570000 ;; $540,000
```

<RealExample logos="jpmorgan-chase" title="A price check with limits twice as wide">

JPMorgan Chase had a review whose limits let almost everything through. In 2012, a unit of the bank checked, at each month-end, the prices that its traders in London had put on a large portfolio of credit derivatives. It compared each price with an outside one and corrected any that was too far away. At the end of March, the portfolio had 132 positions, and one person did the check. In some cases, "too far" was set twice as wide as the bank's policy called for, and the check lowered the portfolio's value by about \$17 million. With the right limits, the bank's internal auditors worked out, it would have been \$307 million. The unit "was understaffed, insufficiently supervised, and did not adequately document its actual price-testing policies," says the [SEC's order](https://www.sec.gov/litigation/admin/2013/34-70458.pdf) of September 2013. JPMorgan admitted the facts in an annex to the order, which include the limits and both amounts. The bank restated its first-quarter results, reported a material weakness, and paid the SEC a \$200 million penalty. So a review can be done on time, every month, and still miss almost everything it is there to catch.

```drawing
id: FIG-AUD-00175
# The same price, checked against two limits
text: A trader's price is some way from the outside price. With the right limits, it falls outside them, so the reviewer corrects it. With limits set twice as wide, the same price falls inside them, so the reviewer lets it go.
slide: aud/8.3/bank/3
svg h=360
<path d="M840 30V300" stroke="var(--green)" stroke-width="5" /><text x="840" y="350" text-anchor="middle">The outside price</text>
<rect x="690" y="50" width="300" height="80" fill="var(--tint)" /><rect x="690" y="50" width="4" height="80" fill="var(--green)" /><rect x="986" y="50" width="4" height="80" fill="var(--green)" /><text x="0" y="102">The right limits</text>
<rect x="540" y="200" width="600" height="80" fill="var(--tint)" /><rect x="540" y="200" width="4" height="80" fill="var(--green)" /><rect x="1136" y="200" width="4" height="80" fill="var(--green)" /><text x="0" y="252">Limits twice as wide</text>
<circle cx="1065" cy="90" r="13" fill="var(--text)" /><text x="1230" y="102">Outside: correct it</text>
<circle cx="1065" cy="240" r="13" fill="var(--text)" /><text x="1230" y="252">Inside: let it go</text>
small The dot is a trader's price
[phone]
svg h=500
<path d="M380 60V168M380 260V420" stroke="var(--green)" stroke-width="5" /><text x="380" y="470" text-anchor="middle">The outside price</text>
<text x="0" y="40">The right limits: correct it</text>
<rect x="250" y="70" width="260" height="80" fill="var(--tint)" /><rect x="250" y="70" width="4" height="80" fill="var(--green)" /><rect x="506" y="70" width="4" height="80" fill="var(--green)" /><circle cx="575" cy="110" r="13" fill="var(--text)" />
<text x="0" y="240">Twice as wide: let it go</text>
<rect x="120" y="270" width="520" height="80" fill="var(--tint)" /><rect x="120" y="270" width="4" height="80" fill="var(--green)" /><rect x="636" y="270" width="4" height="80" fill="var(--green)" /><circle cx="575" cy="310" r="13" fill="var(--text)" />
small The dot is a trader's price
```

</RealExample>

<MultipleChoice id="MCQ-AUD-02002">

Each month, the finance director of Cub Entertainment compares the total expenses of its 15 theaters with budget, investigates differences over \$40,000, and signs the report. Which of the following changes would most likely make the review more precise?

- [o] Comparing expenses by theater and account, as well as in total
  > Totals can hide errors that offset, such as one theater's missing wages and another's overstated repairs. A comparison in more detail lets each of them show.
- Having a second officer sign the report after the director
  > Another signature shows that another person looked at the report. It does not change what the review compares or which differences are investigated.
- Raising the threshold to \$60,000 to focus on large differences
  > A higher threshold lets larger errors pass without an investigation, so the review becomes less precise.
- Making the comparison only in months when time allows
  > A review done routinely is generally more precise than one done now and then. Errors in the months left out would never be compared with budget.

Precision is how small a misstatement a review would catch. It depends on more than the threshold: a review is generally more precise when its purpose is to find misstatements, when it compares amounts in detail instead of in total, when it is done consistently, when it relates directly to the assertion, and when the amounts are predictable enough to compare with a budget. Comparing by theater and account keeps errors in opposite directions from canceling out in the total. A second signature adds nothing to precision, and a higher threshold or an occasional comparison reduces it.

```drawing
id: FIG-AUD-01044
# Two errors can hide in one total
text: A table. Against budget, One theater: Too high; Another theater: Too low; All 15 together: No difference.
table Expenses | One theater | Another theater | All 15 together
- Against budget | Too high | Too low | __=yellow No difference__
[phone]
table Expenses | Against budget
- One theater | Too high
- Another theater | Too low
- (total) All 15 together | __=yellow No difference__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02003">

Each month, the controller of Panda Industries investigates any expense that differs from that month's budget by more than \$30,000. Rent, otherwise on budget, is overstated by \$24,000 every month. Materiality is \$250,000. What should the auditor conclude about the review's precision?

- Precise enough, because the threshold is well below materiality
  > A threshold below materiality is necessary but may not be sufficient. The same error can pass under it every month and add up to more than materiality.
- Precise enough, because no month's error is over the threshold
  > This is why the review misses the error, not a reason to rely on it. An error that never triggers an investigation is never corrected.
- Not precise enough, because any threshold lets some errors through
  > A review does not have to catch every error. It has to catch misstatements that could be material, alone or in combination.
- [o] Not precise enough, because the year's error would be material
  > The error adds up to 12 × \$24,000 = \$288,000, more than materiality of \$250,000, and no single month's difference reaches the \$30,000 that triggers an investigation.

The auditor asks whether a review's criteria would catch misstatements that are material in combination, not only one at a time. Each month's error of \$24,000 is under the \$30,000 threshold, so the controller never investigates it, but over the year it grows to 12 × \$24,000 = \$288,000, which is more than materiality of \$250,000. A comparison of the year to date with budget would show \$48,000 by the end of the second month and trigger an investigation. As it is, the auditor does not rely on the review for this risk and evaluates the gap as a possible control deficiency.

```drawing
id: FIG-AUD-01045
# Small enough every month, and too large over the year
text: Bars to compare. One month's error, under the $30,000 threshold: $24,000. Materiality: $250,000. The year's error, never investigated: $288,000.
stack max=288000 One month's error, under the $30,000 threshold
- gray 24000 $24,000
stack max=288000 Materiality
- gray 250000 $250,000
stack max=288000 The year's error, never investigated
- green 288000 __$288,000__
```

</MultipleChoice>

#### The Report That the Reviewer Reads {/* #the-report-that-the-reviewer-reads */}

<Picture name="missing-warehouse" />

A reviewer can react only to what the report shows. Say that Grizzly opens a new warehouse in August, and nobody adds it to the monthly expense report. The ledger has \$2,150,000 of warehouse expenses for August, and the report shows \$2,000,000, right on budget. The controller sees nothing to chase and signs. The new warehouse's \$150,000 a month is never reviewed at all, and nothing on the report says so.

```drawing
id: FIG-AUD-00176
# August's report leaves out the new warehouse
text: August's warehouse expenses in two places. The report shows $2,000,000, right on budget. The ledger has the same $2,000,000 and another $150,000 from the new warehouse, which nobody reviewed.
slide: aud/8.3/data/2
stack max=2150000 On the report
- gray 2000000 $2,000,000 ;; Right on budget
stack max=2150000 In the ledger
- gray 2000000 $2,000,000
- green 150000 $150,000 ;; __=yellow Never reviewed__
```

So the auditor tests the report as well as the review, in one of two ways:

- **The report itself.** Agree its total to the general ledger, which would show the missing \$150,000. Agree a selection of its amounts to their source, and check the dates and filters that it was run with (see [Procedures to Validate Reliability](reliability-of-data-and-information.md#procedures-to-validate-reliability)).
- **The controls behind it.** When a system produces the report, IT general controls, such as those over who can change the program, support its accuracy month after month. Under AICPA auditing standards, these **indirect controls** must be evaluated whenever the review depends on them, and PCAOB staff guidance similarly notes that supporting a conclusion on a review involves testing both the review and the controls over the data and reports it uses.

The other side of the comparison needs the same care. A budget that is updated during the year to match what was recorded will agree with the books whether or not the books are right.

<MultipleChoice id="MCQ-AUD-02004">

Each month, the controller of Kodiak Partners reviews a report of repairs expense by plant and investigates large differences from budget. An assistant builds the report by selecting which plants to include. Which of the following procedures would best show whether the report is complete?

- Vouching a sample of amounts on the report to repair invoices
  > This starts from what the report already shows, so it tests whether those amounts are accurate. A plant that was left out could not be selected.
- [o] Agreeing the report's total to repairs expense in the general ledger
  > The ledger holds the repairs of every plant. If the assistant left one out, the report's total would be smaller than the ledger's, and the difference would show it.
- Recalculating the differences between the report's amounts and budget
  > This checks the arithmetic for the plants on the report. A missing plant has no line to recalculate.
- Inspecting the controller's notes on the differences investigated
  > The notes show how the controller followed up what the report showed. The controller could not question a plant that was not on the report.

A reviewer can react only to what the report shows, so the auditor tests the report as well as the review. For completeness, the test has to start from something outside the report that includes every plant. Agreeing the report's total to the general ledger does that. Vouching from the report, recalculating its differences, and reading the controller's notes all begin with items already on it, so none of them can find what is missing. When a system produces the report, tests of the controls over it, such as those over who can change the program, can also support its completeness and accuracy.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-02005">

Each quarter, the CFO of Polar Inc. compares recorded revenue by region with a forecast and investigates differences over \$200,000. During the quarter, the sales staff revise the forecast to match recorded revenue. How do the revisions affect the review?

- [o] They weaken it, because an error in revenue may cause no difference
  > Once the forecast is changed to match the books, it agrees with them whether or not they are right, so a misstatement no longer stands out.
- They weaken it, because more differences will exceed the threshold
  > Revising the forecast to match recorded revenue makes the differences smaller, so fewer of them, not more, reach \$200,000.
- They strengthen it, because the forecast reflects the latest information
  > The latest information here is the recorded revenue itself. A forecast is useful in a review only if it is independent of the amounts it is compared with.
- They do not affect it, because the threshold is the same
  > The threshold is only one part of the review. An unchanged threshold does no good when an error causes no difference to compare with it.

A review compares two sides, and the auditor considers whether each is reliable. The forecast is the CFO's expectation, and it can reveal an error in revenue only if it comes from somewhere other than the recorded amounts. When the sales staff revise it to match the books, the two sides agree even if a region's revenue is overstated by \$500,000, and nothing reaches the \$200,000 threshold. The auditor should find out who can change the forecast, when, and on what basis before relying on the review.

```drawing
id: FIG-AUD-01046
# A forecast copied from the books agrees with any error
text: Bars to compare. Forecast left alone, revenue $500,000 too high: $500,000 difference (over $200,000, so the CFO investigates). Forecast revised to match the books: $0 difference (nothing to investigate).
stack max=500000 Forecast left alone, revenue $500,000 too high
- green 500000 $500,000 difference ;; Over $200,000, so the CFO investigates
stack max=500000 Forecast revised to match the books
- (hatch) 500000 $0 difference ;; __=yellow Nothing to investigate__
```

</MultipleChoice>

#### Following a Difference to Its End {/* #following-a-difference-to-its-end */}

To test operation, the auditor gets the information that the reviewer used, **reperforms** the comparison, and makes a list of the differences that should have been investigated. If the reviewer's list is shorter, the review missed something. Then the auditor follows each difference to its end: whom the reviewer asked, what evidence the reviewer saw, what was concluded, and whether the books were corrected when they were wrong. A month with no difference over the threshold says little about the follow-up, so the auditor selects months that have some.

**Example:** For Grizzly's review, the auditor selects March, June, and October. All three reports carry the controller's signature.

| Difference over \$50,000 | What the controller did | What the auditor found |
|---|---|---|
| March: repairs, \$130,000 over | Found the machine on an invoice, and moved it to equipment | The invoice and the entry agree. The review worked. |
| March: wages, \$120,000 under | Found that a warehouse's pay was left out, and recorded it | The payroll report and the entry agree. The review worked. |
| June: freight, \$60,000 over | Read the carrier's new price list, and changed nothing | The new prices explain the \$60,000. The review worked, since a difference need not be an error. |
| October: freight, \$80,000 over | Wrote "timing" and signed | No one can say what the note means. One carrier's bill of \$80,000 was recorded twice. |

<Picture name="double-bill" />

October is a deviation. The controller saw the difference and did not resolve it, so the signature covers an error of \$80,000 that the review was there to catch. The auditor asks for the error to be corrected, but the correction does not repair the control. The auditor finds out why it happened, decides whether the review can still be relied on, and evaluates the deviation as a possible control deficiency, as the next section describes.

The reverse does not hold. If the auditor's own tests had found no error in freight, that would not show that the review works: under AICPA auditing standards, the absence of misstatements found by substantive procedures is not evidence that a control is effective.

Some reviews happen in a meeting, and the minutes may say only that it took place. In 2024, the PCAOB's staff [described](https://assets.pcaobus.org/pcaob-dev/docs/default-source/documents/banking-spotlight.pdf) auditors who tested a bank credit committee's review of the allowance for credit losses by reading minutes that did not have enough detail to show how the review was done. Among the good practices it saw were auditors who sat in on such meetings.

<MultipleChoice id="MCQ-AUD-02006">

The auditor of Bear Co. repeats the controller's monthly expense review for four months and finds 12 differences over the threshold. The controller had corrected 7, supported 2 with new utility rates, marked 1 "seasonal" with no support, and left 2 without investigation. How many deviations did the auditor find?

- 1
  > This counts only the difference marked "seasonal". The two differences that the controller never investigated met the review's criteria too, so they are also deviations.
- 2
  > This counts only the differences that were never investigated. A note with no support does not resolve a difference, so the one marked "seasonal" is also a deviation.
- [o] 3
  > The review failed for the 2 differences not investigated and the 1 marked "seasonal" without support. The other 9 were resolved with a correction or a supported explanation.
- 5
  > This adds the 2 differences supported with new utility rates. A difference need not be an error, and one with a supported explanation was resolved as the review requires.

The auditor repeats the comparison to make its own list of differences that should have been investigated, then follows each one to its end. A difference is resolved when an error is corrected (7) or when evidence supports an explanation (2). It is a deviation when nobody investigated it (2) or when it was given a label that nothing supports (1), so there are 2 + 1 = 3 deviations. Had the auditor started from the controller's own list, it would have missed the two that were never investigated. The auditor then finds out why the three occurred and whether the review can still be relied on.

```drawing
id: FIG-AUD-01047
# Three differences were never really settled
text: A bar. 12 differences over the threshold: 7 (corrected), 2 (supported) and 3 deviations (1 unsupported, 2 ignored).
stack max=12 12 differences over the threshold
- gray 7 7 ;; Corrected
- gray 2 2 ;; Supported
- green 3 __3 deviations__ ;; 1 unsupported, 2 ignored
```

</MultipleChoice>

---

## Evaluating Operating Effectiveness and Deviations {/* #evaluating-operating-effectiveness-and-deviations */}

<Picture name="stamp" />

The auditor evaluates how the control was applied at relevant times during the period, how **consistently** it was applied, **by whom**, and **by what means**. For a control that operates on every transaction (an approval), the auditor tests a sample of transactions. For a periodic control (a monthly reconciliation), the auditor tests a sample of the periods.

A **deviation** occurs when the control was not performed as designed. When deviations are found, the auditor:

1. Determines their **nature and cause** (an isolated lapse, a misunderstanding, or deliberate circumvention)
2. Compares the **sample deviation rate** with the **tolerable rate** set during planning, considering sampling risk
3. Decides whether the control can still be relied on and what that means for control risk
4. Evaluates whether the deviations indicate a **control deficiency**, and if so, how severe it is (see [Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md))

**Example:** The auditor selects 40 purchase orders at Sloth Security and tests whether each was approved by an authorized manager before ordering. Three lack approval, a sample deviation rate of 7.5% (3 ÷ 40). The tolerable rate is 5%. Because the sample rate already exceeds the tolerable rate, the auditor cannot rely on the control as planned, even though all three were small supply orders. Control risk for the related assertions goes up, substantive testing is expanded, and the deviations are evaluated as a possible control deficiency.

The statistics behind sample sizes and deviation rates (attribute sampling) are covered in the [Sampling for Tests of Controls](../audit-sampling/sampling-for-tests-of-controls.md) chapter.

<MultipleChoice id="MCQ-AUD-00493">

The auditor of Grizzly Inc. plans to rely on a manager's approval of credit memos and set a tolerable deviation rate of 6%. Of 50 credit memos tested, 4 lacked approval, although each was under \$500 and recorded correctly. What should the auditor conclude?

- Reliance is supported, because the four memos involved small amounts
  > The size of the transactions does not change the deviation rate. A control that was skipped on small memos may be skipped on large ones too.
- Reliance is supported, because none of the four memos was misstated
  > A deviation is a failure to perform the control, whether or not a misstatement resulted. The control test is evaluated on its deviation rate.
- Reliance is not supported, so the auditor must modify the opinion
  > Control deviations do not by themselves call for a modified opinion. The auditor responds by assessing control risk higher and expanding substantive procedures.
- [o] Reliance is not supported, so control risk is assessed higher
  > The sample deviation rate is 4 ÷ 50 = 8%, above the 6% tolerable rate, so the control cannot be relied on as planned. Control risk goes up and substantive testing expands.

The auditor compares the sample deviation rate with the tolerable rate set during planning, considering sampling risk. Here 4 ÷ 50 = 8%, which already exceeds 6%, so the control cannot be relied on as planned, however small or correctly recorded the memos were. Control risk for the related assertions is assessed higher, substantive procedures are expanded, and the deviations are evaluated as a possible control deficiency after the auditor determines their nature and cause.

```drawing
id: FIG-AUD-01048
# The rate decides, however small the memos were
text: Columns. Tolerable rate: 6%. Sample: 4 of 50: 8%.
columns h=300 max=8
- gray Tolerable rate | 6%
- green Sample: // 4 of 50 | 8%
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00494">

Each month, the controller of Cub Entertainment reviews and initials the bank reconciliation. The auditor plans to rely on this review for the whole year. How should the auditor select items to test the control?

- [o] A sample of the monthly reconciliations, from across the year
  > The control operates once a month, so the population is the twelve monthly reconciliations. For each month sampled, the auditor looks past the controller's initials to how the reconciling items were followed up and resolved.
- A sample of the checks and transfers that cleared the bank during the year
  > Individual transactions are the population for a control applied to each transaction, such as an approval. This control operates once each period.
- The December reconciliation only, since it supports the year-end balance
  > Testing December alone gives evidence about the year-end balance, a substantive purpose. Reliance for the year needs evidence that the control operated throughout the period.
- A sample of the reconciling items on the year-end bank reconciliation
  > Testing reconciling items is a substantive test of the cash balance, not a test of whether the monthly review operated.

The auditor evaluates how a control was applied at relevant times during the period, how consistently, by whom, and by what means. For a control that operates on every transaction, such as an approval, the auditor samples transactions. For a periodic control, such as a monthly reconciliation and its review, the auditor samples the periods. Because initials alone do not show that a review worked, the auditor inspects, for each month selected, how the controller investigated and resolved the reconciling items. The transactions that clear the bank are not the population for this control, and the December reconciliation alone covers only one month of the year of reliance.

</MultipleChoice>

---

## Timing of Tests of Controls {/* #timing-of-tests-of-controls */}

### Testing at an Interim Date {/* #testing-at-an-interim-date */}

<Picture name="hourglass" />

The auditor may test controls at an **interim date** rather than waiting until year-end. Because the auditor usually relies on a control for the whole year, those interim results must be **rolled forward** to year-end. Under AICPA auditing standards, rolling forward requires two steps: obtaining evidence about any **significant changes** to the controls after the interim date, and determining what **additional evidence** is needed for the **remaining period** based on the factors detailed in the Moon Bear example below.

**Example:** The auditor tests Bear Co.'s credit approval control on a sample of sales from January through September and finds no deviations. During year-end fieldwork, the auditor asks the credit manager whether the approval process, the people, or the credit limits in the system changed during October through December, inspects the change log for the credit module, and tests a small additional sample of fourth-quarter sales. Together, these procedures extend the conclusion to year-end.

```drawing
id: FIG-AUD-00177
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

<Picture name="file-inspectors" />

Asking is usually only the first part. In 2012, the PCAOB [reported on its inspections](https://pcaobus.org/Inspections/Documents/12102012_Release_2012_06.pdf) of how eight U.S. firms audited internal control. One audit team had tested controls six months before year-end, and to cover those six months it only asked questions, even about controls with higher risk. The PCAOB said that this was not enough. Elsewhere in the report, it gives the rule: "Inquiry alone does not provide sufficient evidence to support a conclusion about the effectiveness of a control."

<MultipleChoice id="MCQ-AUD-00495">

The auditor of Polar Inc., a nonissuer, tests the approval of purchase orders on a sample drawn from January through September, Year 1, and finds no deviations. The auditor plans to rely on the control for all of Year 1. What must the auditor do about the period from October through December?

- Nothing more, because the interim tests found no deviations
  > Interim results do not cover the rest of the year. If the auditor relies on the control for the whole year, it needs evidence that reaches year-end.
- Repeat the full interim sample on purchase orders from the fourth quarter
  > Testing more purchase orders may be part of the response, but the standard does not require repeating the full sample. How much more evidence is needed depends on factors such as the length of the remaining period and the planned reliance.
- [o] Obtain evidence about significant changes and decide what more is needed
  > AICPA auditing standards require two steps when controls are tested at an interim date: obtain evidence about significant changes to the controls after that date, and determine what additional evidence is needed for the remaining period.
- Obtain a written representation that the control did not change
  > Written representations do not replace evidence about how a control operated. The auditor needs evidence such as inquiry combined with inspection of change logs, or further testing.

When controls are tested at an interim date and relied on for the full period, AICPA auditing standards require the auditor to obtain evidence about any significant changes to those controls after the interim date and to determine what additional evidence is needed for the remaining period. The factors include the significance of the assessed risks, the results of the interim tests, the length of the remaining period, the planned reduction in substantive procedures, and the control environment.

</MultipleChoice>

#### Choosing the Roll-Forward Work {/* #choosing-the-roll-forward-work */}

The two steps do not say how much more to do. The factors decide that, and most of them come down to a question: how likely is it that the control stopped working after the interim date, and how much rests on it?

**Example:** Moon Bear Grocers, a nonissuer with 12 grocery stores, pays its workers from an electronic time clock. Every Monday, each store's manager approves the hours for the past week before payroll pays them. By September 30, 39 weeks have passed, so there have been 12 × 39 = 468 approvals. In October, the auditor tests 40 of them and finds no deviations. (Testing early spreads the work over the year, and leaves time to respond when a control has failed.) The remaining 13 weeks will bring 12 × 13 = 156 more.

After year-end, the auditor asks the head of payroll what changed since September, and then inspects the time system's change log and the list of store managers. The system is the same. Two of the 12 stores have new managers.

| Factor | At Moon Bear Grocers | How much more work? |
|---|---|---|
| Significant changes since the interim date | Two stores have new managers | More, at those two stores |
| Results of the interim tests | 40 approvals, no deviations | Less |
| Length of the remaining period | 13 of 52 weeks, a quarter of the year | Some |
| Planned reduction in substantive procedures | Large: very few paychecks will be tested | More |
| Significance of the assessed risk | Not a significant risk | Less |
| Control environment | Good: the head office follows up with the stores | Less |

<Picture name="head-office" />

AICPA auditing standards name two ways to get the additional evidence, and the auditor may use either or both:

- **Extend the tests:** The auditor inspects one approval from the fourth quarter at each of the ten stores with the same manager, and three at each of the two with new managers: 10 + 6 = **16 more approvals**.
- **Test the monitoring:** Each Tuesday, a payroll supervisor at the head office checks that all 12 approvals came in, and calls any store whose hours look unusual. If the auditor tests that this check worked from October through December, it is evidence about the approvals under it.

Finding no errors in December's paychecks is not a third way. As with Grizzly's freight above, it does not show that the control worked.

<MultipleChoice id="MCQ-AUD-02007">

In an audit of financial statements alone, the auditor of Grizzly Inc., a nonissuer, tests regional managers' approvals of refunds through September and plans to rely on them all year. Which of the following would best show that the approvals operated effectively from October through December?

- Finding no misstatements in a sample of fourth-quarter refunds
  > The absence of misstatements found by substantive procedures is not evidence that a control worked. The refunds may be right because no errors happened to occur.
- Testing a larger sample of approvals from January through September
  > More items from the same nine months say more about those months. They say nothing about whether the managers kept approving refunds afterward.
- Asking each regional manager whether the approvals continued
  > In an audit of financial statements alone, inquiry is not sufficient by itself, even to update an interim test. It has to be combined with another procedure.
- [o] Testing the head office's fourth-quarter check of refund approvals
  > The check monitors the managers' approvals. Evidence that it worked from October through December is evidence about the approvals under it for those months.

When controls are tested at an interim date, AICPA auditing standards require evidence about significant changes afterward and a decision about what additional evidence is needed for the remaining period. The auditor can get that evidence by extending its tests of the approvals into the fourth quarter, by testing the company's monitoring of them, or both. Either way, the evidence has to concern the control and has to come from October through December. A larger interim sample covers the wrong months, refunds without errors do not show that anyone approved them, and inquiry alone is not enough.

```drawing
id: FIG-AUD-01049
# The evidence has to pass two tests, and one kind does
text: A table. More approvals, January to September, About the approvals?: Yes; From October on?: No. Fourth-quarter refunds with no errors, About the approvals?: No; From October on?: Yes. Head office's fourth-quarter check, About the approvals?: Yes; From October on?: Yes.
table Evidence | About the approvals? | From October on?
- More approvals, January to September | Yes | No
- Fourth-quarter refunds with no errors | No | Yes
- Head office's fourth-quarter check | __Yes__ | __Yes__
[phone]
table Evidence | Approvals? | October on?
- More approvals to September | Yes | No
- Refunds with no errors | No | Yes
- Head office's check | __Yes__ | __Yes__
```

</MultipleChoice>

#### When a Control Stops for a While {/* #when-a-control-stops-for-a-while */}

Suppose instead that Moon Bear's time clocks go down for the last three weeks of December. Workers write their hours on paper, and the store managers sign the sheets. That is a **different control**, with 12 × 3 = 36 approvals of its own, and no test of the electronic approvals says anything about it. The auditor tests the paper approvals separately, or treats those three weeks as a time with no control to rely on and tests the pay itself (see [Testing for the Period of Reliance](#testing-for-the-period-of-reliance)).

```drawing
id: FIG-AUD-00178
# What if the clocks stop in December?
text: The 52 weeks of the year at Moon Bear Grocers. The first 39 weeks, with 468 approvals, were tested at the interim date. The next 10 weeks, with 120 approvals, are covered by rolling that test forward. In the last 3 weeks, 36 approvals were made on paper, and neither covers them.
slide: aud/8.2/paper
svg h=206
<bar x="0" y="0" width="1260" class="green" /><text x="0" y="136" font-weight="500">39 weeks, 468 approvals</text><text class="ax" x="0" y="190">Tested at the interim date</text>
<bar x="1272" y="0" width="310" class="gray" /><text x="1272" y="136" font-weight="500">10 weeks, 120</text><text class="ax" x="1272" y="190">Rolled forward</text>
<bar x="1594" y="0" width="86" class="hatch" />
text The last 3 weeks: 36 approvals on paper, __=yellow a different control__
[phone]
svg w=760 h=580
<bar x="0" y="0" width="570" class="green" /><text x="0" y="130" font-weight="500">39 weeks, 468 approvals</text><text class="ax" x="0" y="180">Tested at the interim date</text>
<bar x="0" y="250" width="146" class="gray" /><text x="0" y="380" font-weight="500">10 weeks, 120 approvals</text><text class="ax" x="0" y="430">Rolled forward</text>
<bar x="0" y="500" width="44" class="hatch" />
text The last 3 weeks: 36 approvals on paper, __=yellow a different control__
```

<Picture name="dark-clock" />

This happened to many employers at once. In December 2021, a ransomware attack on the company behind Kronos, a widely used time system, put it out of service. Harford County, Maryland, used it, and the county's auditor was still at work on a report about payroll controls for the two years through June 2021, a period with about 88,000 payments. [The report](https://www.harfordcountymd.gov/ArchiveCenter/ViewFile/Item/2036) came out in March 2022, and found the controls generally effective. By then, the county had gone back to older systems, and the report says plainly what the work did not cover: "We did not confirm the accuracy of the time tracked or test the controls in place during the outage since it was after the audit period." The auditor then went back to look at the next ten months, July 2021 through April 2022, and [reported again](https://www.harfordcountymd.gov/ArchiveCenter/ViewFile/Item/2066) in May 2022 that the data had been fully restored. This was the county's own auditor, not an audit of financial statements, but the thinking is the same: a test covers the period that was tested, and no more. New York's transit agency, the MTA, met the same outage: in its [report on overtime for 2021](https://www.mta.info/document/84736), the figures on how often employees were available for work stop at the end of November.

```drawing
id: FIG-AUD-00179
# The first report covers nothing after June 2021
text: Four dates at Harford County. June 2021, the auditor's tests stop. December 2021, the time system goes down. March 2022, the report comes out. May 2022, a second report looks at July 2021 through April 2022.
slide: aud/8.2/hook/3
svg h=386
<trail y="230" stops="210, 630, 1050, 1470" />
<picture name="plan" x="210" y="170" width="170" height="170" /><text x="210" y="318" text-anchor="middle">June 2021</text><text class="ax" x="210" y="370" text-anchor="middle">The tests stop here</text>
<picture name="unplugged" x="630" y="170" width="170" height="170" /><text x="630" y="318" text-anchor="middle">December 2021</text><text class="ax" x="630" y="370" text-anchor="middle">The time system fails</text>
<picture name="report" x="1050" y="170" width="170" height="170" /><text x="1050" y="318" text-anchor="middle">March 2022</text><text class="ax" x="1050" y="370" text-anchor="middle">The report</text>
<picture name="marked-return" x="1470" y="170" width="170" height="170" /><text x="1470" y="318" text-anchor="middle">May 2022</text><text class="ax" x="1470" y="370" text-anchor="middle">A second report</text>
[phone]
timeline 0..11
- 0 June 2021 ;; The tests stop here
- 5.4 December 2021 ;; The time system fails
- 8.2 March 2022 ;; The report
- 11 May 2022 ;; A second report
```

<MultipleChoice id="MCQ-AUD-02008">

Cub Entertainment's automated approval of purchase orders operated effectively for 48 weeks, but the system was down for the last four weeks of the year. During the outage, managers approved orders by phone and kept no record. How should the auditor respond for those four weeks?

- Extend the results for the automated approval to the whole year
  > The automated approval did not operate during the outage, so tests of it say nothing about those weeks, however short they were.
- [o] Assess control risk at the maximum and test the purchases themselves
  > The phone approvals are a different control, and with no record of them the auditor has no sound basis for reliance. Substantive procedures carry the full load for those weeks.
- Test more automated approvals from the 48 weeks before the outage
  > A larger sample adds evidence about the weeks when the system worked. It cannot show what happened while the system was down.
- Rely on the managers' statements that they approved every order by phone
  > Inquiry alone is not sufficient evidence of operating effectiveness, and nothing is left to inspect that would support what the managers say.

A test of a control supports reliance only for the time when that control operated. The phone approvals that took its place are a different control, which would need tests of its own, and because the managers kept no record, there is little that the auditor could test. So the auditor treats the four weeks as a time with no control to rely on: control risk for those purchases is at the maximum, and the auditor designs substantive procedures for them, such as vouching orders to receiving reports and invoices. The results for the other 48 weeks still support reliance for those weeks.

```drawing
id: FIG-AUD-01050
# The control's good record ends with week 48
text: A bar. The year's 52 weeks of purchases: 48 weeks (automated approval: rely on it) and 4 weeks (no control left to test: test the purchases).
stack max=52 The year's 52 weeks of purchases
- gray 48 48 weeks ;; Automated approval: rely on it
- green 4 4 weeks ;; No control left to test: __test the purchases__
```

</MultipleChoice>

#### When Inquiry Alone Can Be Enough {/* #when-inquiry-alone-can-be-enough */}

<Picture name="review-talk" />

In an **integrated audit**, PCAOB standards leave one narrow opening: when the factors point to a low risk that a control is no longer effective, inquiry alone **might** be sufficient as a roll-forward procedure. That covers only the update since the interim date: the interim test itself always needs more than inquiry. AICPA standards for a nonissuer's integrated audit say the same. The standards for an audit of financial statements alone contain no such exception, so at Moon Bear Grocers, asking is not enough by itself.

The PCAOB's staff has [explained when that fits](https://pcaobus.org/Standards/QandA/10-24-2013_SAPA_11.pdf):

| Asking might be enough when | Asking is unlikely to be enough when |
|---|---|
| The risk associated with the control is low | The control has a higher risk, or is complex or subjective |
| The interim tests gave nearly all of the evidence, with no exceptions | The interim tests were limited, or found exceptions |
| The remaining period is short | The remaining period is a large part of the year |
| Nothing significant has changed | Something significant has changed |

Moon Bear Grocers would not fit even if it were an issuer with an integrated audit. With two new managers and a quarter of the year to go, the auditor should plan to inspect some approvals as well.

<MultipleChoice id="MCQ-AUD-02009">

In four audits with December 31 year-ends, the auditor tested a control at an interim date, found no deviations, and knows of no significant changes since. In which audit might inquiry alone be sufficient to update the results to year-end?

- [o] An issuer's integrated audit, for a low-risk approval tested through November
  > In an integrated audit, inquiry alone might be sufficient as a roll-forward procedure when the factors point to a low risk that the control is no longer effective. Here the control is low risk and only one month remains.
- An issuer's integrated audit, for a complex review tested through November
  > Inquiry alone is unlikely to be enough for a control that is complex or subjective, even with only a month to go. The auditor needs further tests.
- An issuer's integrated audit, for a low-risk approval tested through March
  > Nine months remain, most of the year. The longer the remaining period, the more likely it is that the control stopped working, so asking is unlikely to be enough.
- A nonissuer's audit of financial statements alone, for a low-risk approval tested through November
  > The opening exists only for integrated audits. The standards for an audit of financial statements alone do not say that inquiry might be sufficient by itself.

Inquiry alone is not sufficient to test whether a control operated effectively. There is one narrow opening, under PCAOB and AICPA integrated audit standards, and it covers only the update of an interim test in an integrated audit: when the factors point to a low risk that the control is no longer effective, inquiry alone might be sufficient for the remaining period. The factors point that way when the control has a low risk, the interim tests gave nearly all of the evidence with no exceptions, the remaining period is short, and nothing significant has changed. Only the approval tested through November in the issuer's integrated audit meets all of these. The interim test itself always needs more than inquiry.

</MultipleChoice>

### Using Evidence From Prior Audits {/* #using-evidence-from-prior-audits */}

The AICPA and PCAOB standards differ here, and the exam tests the difference.

<Picture name="two-kinds" />

Under **AICPA auditing standards** (for a financial statement audit), the auditor may use evidence about operating effectiveness obtained in a prior audit, but only after confirming that the control has **not changed**. That confirmation requires inquiry combined with observation or inspection. If the control has changed, it must be tested in the current audit. If it has not changed, the auditor must still test it **at least once every third audit** and should test some controls in each audit. Controls that address a **significant risk** must be tested in the current period.

Under **PCAOB standards** (and in any integrated audit of internal control), there is no three-year rotation. The auditor obtains evidence each year about the controls it relies on, although knowledge from prior audits can reduce the amount of testing needed.

```drawing
id: FIG-AUD-00180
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

Honeycomb & Hollow LLP found four controls of Bear Co., a nonissuer, effective in Year 2, and none has changed. The only significant risk is improper revenue recognition on bill-and-hold sales. To rely on the controls in Year 3, which of the following must Honeycomb test again?

- The approval of purchase orders over \$5,000 by a department manager
  > This control has not changed, was tested in the prior audit, and does not address a significant risk, so Honeycomb may use the Year 2 evidence this year.
- The monthly reconciliation of the payables subledger to the general ledger
  > This control is unchanged, was tested last year, and does not address a significant risk, so the Year 2 evidence may be used.
- The ERP's automated three-way match of orders, receipts, and invoices
  > This control is unchanged and was tested last year, so the Year 2 evidence may be used, as for any other control that does not address a significant risk.
- [o] The controller's review of each bill-and-hold sale before it is recorded
  > This control addresses the significant risk. AICPA auditing standards do not allow reliance on prior-audit evidence for such a control, so Honeycomb must test it in the current audit.

Under AICPA auditing standards, the auditor may use evidence about operating effectiveness from a prior audit if inquiry combined with observation or inspection shows that the control has not changed. Unchanged controls must still be tested at least once in every third audit, and some controls should be tested in each audit. Controls that mitigate a significant risk must be tested in the current period. In an issuer audit, PCAOB standards have no rotation: the auditor obtains evidence each year about the controls it relies on.

```drawing
id: FIG-AUD-01051
# A significant risk uses up last year's evidence
text: Questions in order. Does it address a significant risk? If yes: Test it again, The bill-and-hold review. Has it changed since Year 2? If yes: Test it again. At the end: Year 2's evidence can serve.
fork
- Does it address a significant risk? | Yes > __Test it again__ ;; The bill-and-hold review
- Has it changed since Year 2? | Yes > Test it again
- (end) Year 2's evidence can serve
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00497">

Honeycomb & Hollow LLP found a control of Polar Inc., a nonissuer, effective in Year 1 and plans to rely on it in later audits. The control addresses no significant risk and is not expected to change. What is the latest audit in which Honeycomb must test it again?

- The Year 2 audit
  > Testing every relied-on control every year is the PCAOB approach for issuers. For a nonissuer, AICPA auditing standards let the auditor use prior-audit evidence about an unchanged control that does not address a significant risk.
- The Year 3 audit
  > This allows only one audit without testing. Under the rule of at least once in every third audit, the Year 1 test can support reliance in both the Year 2 and Year 3 audits.
- [o] The Year 4 audit
  > Testing at least once in every third audit lets the Year 1 evidence be used in the next two audits, Year 2 and Year 3, so the control must be tested again no later than the Year 4 audit.
- The Year 5 audit
  > This allows three audits without testing. After the Year 1 test, an unchanged control may go untested for only the next two audits.

Under AICPA auditing standards, the auditor may use evidence from a prior audit about an unchanged control that does not address a significant risk, after confirming through inquiry combined with observation or inspection that it has not changed. Such a control must still be tested at least once in every third audit, so a test in Year 1 can support the Year 2 and Year 3 audits, and the next test comes no later than Year 4. The auditor should also test some controls in each audit, so that the testing of all relied-on controls does not fall in a single year.

```drawing
id: FIG-AUD-01052
# One test can carry two more audits, and no further
text: A timeline. A period: Test. A period: Confirm that nothing has changed. A period: Test again.
timeline 0..4 pad=0
- year gray 0..1 Year 1
- year gray 1..2 Year 2
- year gray 2..3 Year 3
- year gray 3..4 Year 4
- span green 0..1 Test
- span gray 1..3 Confirm that nothing has changed
- span green 3..4 Test again
```

</MultipleChoice>

#### Which Changes Matter {/* #which-changes-matter */}

Before the auditor uses last year's evidence, it asks whether the control changed and inspects something that would show it, such as the log of changes to the system. Not every change counts. What matters is whether the change affects the **relevance** of the old evidence, as two examples show:

- **A new report from the same data** probably does not matter. If Moon Bear Grocers' time system starts to print a weekly summary for each store, the managers still approve the same hours in the same way.
- **Data accumulated or calculated differently** does matter. If the system used to count overtime by the day and now counts it by the week, last year's test of the overtime calculation says nothing about this year's.

<MultipleChoice id="MCQ-AUD-02010">

The auditor of Polar Inc., a nonissuer, tested four automated controls in Year 1 and found them effective. None addresses a significant risk. After changes to Polar's systems in Year 2, which of the following controls must the auditor test in Year 2 to rely on it?

- An overdue accounts report that is now emailed instead of printed
  > The report still draws the same accounts in the same way. How it is delivered does not affect the relevance of the Year 1 evidence.
- A credit check whose rejections now also appear in a weekly summary
  > A new summary of the same data leaves the check itself as it was. The Year 1 test still describes how the control works.
- A three-way match whose exceptions are now listed by vendor name
  > The match still compares the same documents and finds the same exceptions. Only the order in which they are shown has changed.
- [o] A commission calculation now based on cash collected, not sales
  > The system now calculates commissions from different data, so the Year 1 test, which covered the old calculation, is no longer relevant to the control.

Under AICPA auditing standards, the auditor of a nonissuer may use evidence from a prior audit only if the control has not changed in a way that affects the relevance of that evidence. A new report or display of the same data probably does not. A change in how data are accumulated or calculated does: once commissions are based on cash collected, last year's test of a calculation based on sales says nothing about whether the new one is right. For the other three controls, the auditor still asks about the changes, and observes or inspects to confirm that the controls themselves work as they did.

</MultipleChoice>

#### What Shortens the Time Between Tests {/* #what-shortens-the-time-between-tests */}

Every third audit is the longest that an auditor may wait, not a schedule that suits every control. The higher the risk of material misstatement and the more the auditor relies on the control, the shorter the time should be. Six conditions may shorten the interval, or rule out last year's evidence altogether:

| What shortens the time | Example at Moon Bear Grocers |
|---|---|
| A deficient control environment | The owners tell store managers to ignore the rules when a store is busy |
| Deficient monitoring of controls | The head office no longer checks that the approvals came in |
| A significant manual element | A person approves the hours, so the control depends on that person every week |
| Changes in the people who matter to the control | A new manager runs the store |
| Circumstances that call for the control to change | The company doubles its stores, and the approvals still work as they did for six |
| Deficient general IT controls | Programmers can change the time system without approval |

An automated control in a system with strong general IT controls is at the other end. It can usually wait longer than a manager's signature.

<MultipleChoice id="MCQ-AUD-02011">

The auditor of Panda Industries, a nonissuer, found four controls effective last year. None has changed since, and none addresses a significant risk. In deciding how soon to test each one again, which of the following controls should the auditor most likely test first?

- An automated price check in a system with strong general IT controls
  > Strong general IT controls keep the program from changing without approval, so an automated control under them can usually wait longer.
- [o] A manual approval that was not updated after the company's sales doubled
  > A manual control depends on people every time, and a doubling of sales is a circumstance that calls for the control to change. That it stayed the same is a reason for concern.
- An automated discount calculation whose results are closely monitored
  > It is deficient monitoring that shortens the time between tests. Good monitoring makes it more likely that a failure would be noticed.
- An automated credit check on which the auditor plans to place little reliance
  > The more the auditor relies on a control, the sooner it should be tested again. Little reliance points to a longer time, not a shorter one.

Under AICPA auditing standards, every third audit is the longest that the auditor of a nonissuer may wait, not a schedule for every control. The time should be shorter as the risk of material misstatement and the reliance on the control increase, and when certain conditions are present: a deficient control environment, deficient monitoring, a significant manual element, changes in the people who matter to the control, circumstances that call for the control to change, or deficient general IT controls. The manual approval has two of these. An unchanged control is not always good news: an approval designed for half the sales may no longer be enough.

</MultipleChoice>

#### Planning Three Years of Tests {/* #planning-three-years-of-tests */}

<Picture name="no-review" />

To meet the requirement to test **some controls in every audit**, the auditor staggers its rotation rather than testing every unchanged control in Year 1 and none in Years 2 and 3. Staggering keeps fresh evidence flowing into the audit file each year and helps show that the control environment remains effective.

**Example:** The auditor of Moon Bear Grocers relies on seven controls. Control A addresses a significant risk. The other six, B through G, do not, and none of them has changed since it was last tested. The auditor plans to test A every year and to take the other six in turn, two a year:

| Control | Year 1 | Year 2 | Year 3 | Year 4 |
|---|---|---|---|---|
| A (significant risk) | Test | Test | Test | Test |
| B and C | Test | Check | Check | Test |
| D and E | Check | Test | Check | Check |
| F and G | Check | Check | Test | Check |

"Check" means that the auditor uses the evidence from an earlier audit, and asks and inspects to confirm that the control has not changed. That is three controls tested each year.

```drawing
id: FIG-AUD-00181
# Taking turns, or testing everything in Year 1
text: The number of Moon Bear Grocers' seven controls tested each year under two plans. If they take turns, three are tested in each of Years 1, 2, and 3. If all seven are tested in Year 1, only control A, which addresses a significant risk, is tested in Years 2 and 3.
slide: aud/8.2/plan/2
columns h=340 lines=1
- (legend) green They take turns
- (legend) gray All in Year 1
- Year 1 | 3 | 7
- Year 2 | 3 | 1
- Year 3 | 3 | 1
```

**What if a control changes?** Suppose control G is replaced in Year 2. It cannot wait for Year 3, so Year 2's tests are A, D, E, and G. Year 3 then has only A and F, and G's next turn comes no later than Year 5.

In each audit, the auditor documents its conclusions about relying on the controls that it did not test that year.

<MultipleChoice id="MCQ-AUD-02012">

The auditor of Kodiak Partners, a nonissuer, plans to rely on five controls in Year 4. All were effective when last tested.

| Control | Last tested | Changed since? | Significant risk? |
|---|---|---|---|
| A | Year 3 | No | Yes |
| B | Year 1 | No | No |
| C | Year 3 | Yes | No |
| D | Year 2 | No | No |
| E | Year 3 | No | No |

Which controls must the auditor test in Year 4?

- A and C only
  > This leaves out B. An unchanged control must be tested at least once in every third audit, and B's Year 1 test already served the Year 2 and Year 3 audits.
- B and C only
  > This leaves out A. A control that addresses a significant risk must be tested in the current period, even if it was tested last year and has not changed.
- [o] A, B, and C only
  > A addresses a significant risk, B has gone two audits without a test, and C has changed. D and E are unchanged, were tested within the last two audits, and address no significant risk.
- All five controls
  > Obtaining evidence every year about each control relied on is the PCAOB's approach for issuers. For a nonissuer, the auditor may use earlier evidence about D and E.

Under AICPA auditing standards, three rules decide which controls the auditor of a nonissuer must test this year: those that address a significant risk (A), those that have changed since they were last tested (C), and those that would otherwise go more than two audits without a test (B). For D and E, the auditor may use the earlier evidence after inquiry combined with observation or inspection confirms that they have not changed, and it documents that conclusion. D must be tested no later than Year 5 and E no later than Year 6. Testing A, B, and C also meets the rule that some controls be tested in every audit.

```drawing
id: FIG-AUD-01053
# Three controls are due in Year 4, each for its own reason
text: A table. A, Year 3: Tested; Year 4: Test: significant risk. B, Year 1: Tested; Year 4: Test: third audit since. C, Year 3: Tested; Year 4: Test: it changed. D, Year 2: Tested; Year 4: Due by Year 5. E, Year 3: Tested; Year 4: Due by Year 6.
table | Year 1 | Year 2 | Year 3 | Year 4
- A | | | Tested | __Test: significant risk__
- B | Tested | | | __Test: third audit since__
- C | | | Tested | __Test: it changed__
- D | | Tested | | Due by Year 5
- E | | | Tested | Due by Year 6
[phone]
table | Last tested | In Year 4
- A | Year 3 | __Test__: significant risk
- B | Year 1 | __Test__: third audit since
- C | Year 3 | __Test__: it changed
- D | Year 2 | Due by Year 5
- E | Year 3 | Due by Year 6
```

</MultipleChoice>

#### Last Year's Evidence Under PCAOB Standards {/* #last-years-evidence-under-pcaob-standards */}

For an issuer, prior-audit results still matter, even though current-year evidence is required for every relied-on control: they help determine **how much** evidence the auditor needs this year. Key factors include inherent risk, the potential materiality of misstatements, changes in transaction volume or nature, error history, the competence and turnover of the people operating the control, and reliance on general IT controls.

<Picture name="expected-visit" />

In an integrated audit, PCAOB standards also require the auditor to **vary** the nature, timing, and extent of tests from year to year so they do not become predictable. It might test at a different interim date, adjust sample sizes, or combine procedures differently. If the same auditor always came in the first week of October, a store manager would soon know which approvals to be careful with.

<MultipleChoice id="MCQ-AUD-02013">

In the Year 1 integrated audit of Sloth Security, an issuer, the auditor tested the manual controls it relied on and found no deviations. None of the controls has changed. Which of the following plans for Year 2 is consistent with PCAOB standards?

- Use the Year 1 results for controls that inquiry and inspection show are unchanged
  > This is the AICPA's approach for nonissuers. PCAOB standards require evidence about each control relied on during the current year's audit.
- Test half of the controls in Year 2 and the other half in Year 3
  > PCAOB standards have no rotation. In Year 2, half of the controls would have no current evidence behind them.
- Repeat the Year 1 tests on the same dates and with the same sample sizes
  > In an integrated audit, the auditor varies its tests from year to year, so that the people who perform the controls cannot predict them.
- [o] Test each control again, on different dates and with smaller samples
  > Each control gets current evidence, what the auditor learned in Year 1 supports testing fewer items, and the new dates keep the tests from becoming predictable.

Under PCAOB standards, the auditor obtains evidence every year about the controls it relies on. What it learned in prior audits affects how much evidence it needs this year, not whether it needs any. After a clean Year 1 with no changes, smaller samples may be enough. In an integrated audit, the auditor also varies the nature, timing, and extent of its tests from year to year to keep them unpredictable, for example by testing at a different interim date or changing the number of items. Using last year's evidence for an unchanged control, and taking turns over three years, are allowed only under AICPA standards.

```drawing
id: FIG-AUD-01054
# What a clean Year 1 buys the auditor in Year 2
text: A table. New tests each year?, Nonissuer, AICPA: No, by the third audit; Issuer, PCAOB: Yes. A clean Year 1 allows, Nonissuer, AICPA: Skipping a test; Issuer, PCAOB: Smaller samples.
table | Nonissuer, AICPA | Issuer, PCAOB
- New tests each year? | No, by the third audit | __Yes__
- A clean Year 1 allows | Skipping a test | Smaller samples
[phone]
table | AICPA | PCAOB
- Tests each year? | No | __Yes__
- A clean Year 1 allows | Skipping a test | Smaller samples
```

</MultipleChoice>

#### Benchmarking Automated Controls {/* #benchmarking-automated-controls */}

In an integrated audit, PCAOB standards allow a practical strategy for **automated** controls, called **benchmarking**. An automated control does what its program tells it to, every time, unless the program or the data it uses changes. Once the auditor has tested the control (the **baseline**), it may conclude in a later year that the control is still effective without repeating those tests, if two things hold: the IT general controls over program changes, access to programs, and computer operations are effective and are tested again in the current year, and the auditor verifies that the control's program has not changed since the baseline. The auditor still obtains evidence each year; it simply comes from the IT general controls and the check for changes rather than from retesting the control.

<Picture name="system-setup" />

Benchmarking suits stable applications whose controls can be traced to a defined program, especially purchased software whose code the company cannot change, and a reliable report of the dates programs were placed in production makes the check for changes easier. It does not apply to manual controls, which can break down through human failure. Nor is the baseline permanent: after a period that depends on the circumstances, such as the IT control environment, the changes made to the programs, and the consequences of an error, the auditor tests the control again to set a new one.

**Example:** Cub Entertainment, an issuer, uses purchased ticketing software that applies group discounts from a table of rates. The auditor tested the discount calculation in its Year 1 integrated audit. In Year 2, it finds the IT general controls effective, confirms that the discount table was not changed, and finds no change to the program in the production report, so it need not retest the calculation.

<MultipleChoice id="MCQ-AUD-00498">

At Sloth Security, an issuer, the ERP system's IT general controls are effective in Year 2, but programmers can change the billing system without approval. Which of the following controls, all found effective in Year 1, may the auditor rely on without repeating its Year 1 tests?

- An automated credit check in the ERP system, whose program changed in Year 2
  > Benchmarking requires verifying that the program has not changed since the baseline. A changed control must be tested again, which sets a new baseline.
- An automated late-fee calculation in the billing system, unchanged per its log
  > Benchmarking depends on effective IT general controls over program changes. Because programmers can change the billing system without approval, its log cannot reliably show that the program is unchanged.
- A manager's monthly review of an exception report from the ERP system
  > Benchmarking applies only to automated controls. A manual review can break down through human failure, so its operating effectiveness is tested each year.
- [o] An automated three-way match in the ERP system, unchanged per its log
  > The match is automated, the ERP system's IT general controls were tested in Year 2 and found effective, and the log shows no change since the Year 1 baseline, so benchmarking applies.

Under PCAOB standards, the auditor obtains evidence each year about the controls it relies on. For an automated control, benchmarking lets that evidence come from current tests of the IT general controls over program changes, access, and computer operations, plus verification that the program has not changed since the auditor last tested the control. All three conditions hold only for the three-way match: it is automated, the ERP system's IT general controls are effective, and its program is unchanged. The credit check has changed, the billing system's change controls are deficient, and the review is manual, so the auditor must test each of those three controls in Year 2.

```drawing
id: FIG-AUD-01055
# Only the three-way match meets all three conditions
text: Questions in order. Is the control automated? If no: The manual review. Do its system's change controls work? If no: The billing system's control. Is its program unchanged? If no: The credit check. At the end: The three-way match.
fork
- Is the control automated? | No > The manual review
- Do its system's change controls work? | No > The billing system's control
- Is its program unchanged? | No > The credit check
- (end) The three-way match
```

</MultipleChoice>

### Testing for the Period of Reliance {/* #testing-for-the-period-of-reliance */}

<Picture name="tent-count" />

How much of the year a test of controls must cover depends on when the control operates and how long the auditor relies on it. Some controls matter only at one point in time. Controls over a **year-end physical inventory count**, such as prenumbered count tags, counting in pairs, and recounts by supervisors, operate only while the count is taken, so evidence from the count itself can be enough, and there is no earlier operation to test. A control the auditor relies on **over a period**, as with most controls over the flow of transactions, must be tested at relevant times throughout that period.

The same idea applies when a control **changes during the year**. The old and new versions are different controls, and each is tested for the time it operated. Suppose Cub Entertainment replaced a supervisor's manual approval of refunds with an automated refund limit on July 1. An auditor relying on refund controls for the whole year tests the manual approval for January through June and the automated limit, with its IT general controls, for July through December. Testing only the new control supports reliance for the second half of the year. For the first half, control risk stays at the maximum, and the substantive procedures for refunds recorded in those months are designed accordingly.

```drawing
id: FIG-AUD-00182
# Cub changes a control on July 1, so there are two to test
text: Cub Entertainment's year. A supervisor approves refunds from January through June, and an automated limit applies from July 1 through December. The auditor tests each control for the months when it operated.
slide: aud/8.1/rest/4
timeline 0..12 pad=60
- 6 July 1 ;; The control changes
- span gray 0..6 Test the supervisor's approval
- span green 6..12 Test the automated limit
```

<MultipleChoice id="MCQ-AUD-00499">

Polar Inc. counts all of its inventory on December 31, Year 1, its year-end. The auditor plans to rely on controls over the count, such as prenumbered tags, counting in pairs, and recounts by supervisors. When should the auditor test these controls?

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

On July 1, Year 1, Grizzly Inc. replaced a manager's manual approval of purchase orders over \$5,000 with an automated workflow. The auditor found the workflow and its IT general controls effective. To rely on approval controls for all of Year 1, what else must the auditor do?

- Nothing more, since the workflow was effective at year-end
  > Reliance for the whole year needs evidence for the whole year. The workflow did not exist in the first half, so its effectiveness says nothing about January through June.
- Extend the results for the workflow back to January 1
  > Results can be extended only over a period when the tested control operated. The workflow began on July 1, and the manual approval in effect before it is a different control.
- [o] Test the manual approval for January through June
  > The manual approval was the control in place for the first six months. Reliance for the full year requires evidence that it operated effectively during that time.
- Obtain a written representation about the manual approval
  > A written representation is not evidence that a control operated. The manual approval must be tested like any other control the auditor relies on.

When a control changes during the year, the old and new versions are different controls, and each is tested for the time it operated. Grizzly's workflow, tested along with its IT general controls, supports reliance from July 1 through year-end. For January through June, the auditor must test the manual approval, for example by inspecting a sample of purchase orders from those months for the manager's approval. Had the auditor chosen not to, control risk for purchases in the first half would be at the maximum, and substantive procedures would be designed accordingly.

```drawing
id: FIG-AUD-01056
# Two controls shared the year, and one is still untested
text: A timeline. July 1: The workflow starts. A period: Manager's approval: not tested. A period: Workflow: effective.
timeline 0..12 pad=60
- 6 w=340 July 1 ;; The workflow starts
- span gray 0..6 Manager's approval: __=yellow not tested__
- span green 6..12 Workflow: effective
```

</MultipleChoice>

---

## Using the Results: Control Risk and Substantive Testing {/* #using-the-results-control-risk-and-substantive-testing */}

Under AICPA auditing standards, the auditor assesses inherent risk and control risk **separately**. The results of tests of controls set control risk, and control risk and the needed amount of substantive testing move in the same direction: the more effective the controls, the lower the control risk and the less substantive work is needed.

| Test Results | Assessed Control Risk | Effect on Substantive Procedures |
|---|---|---|
| Controls operated effectively, with deviations within the tolerable rate | Below maximum | May be reduced in nature, timing, or extent |
| Deviations exceed the tolerable rate, or controls did not operate effectively | Maximum (or close to it) | Expanded to compensate |
| Controls not tested (substantive approach) | Maximum | Full substantive procedures; RMM equals inherent risk |

**Example:** The auditor tests Bear Co.'s three-way match (purchase order, receiving report, and vendor invoice) on a sample of 50 purchases and finds no deviations. Control risk for the occurrence of purchases and existence of accounts payable is assessed as low, so the auditor vouches a smaller sample of recorded disbursements than it otherwise would.

A smaller sample is a change in **extent**, and there are two other ways to do less. The auditor can change the **nature** of the work, such as by comparing monthly totals with an expectation rather than examining documents one by one, or its **timing**, such as by doing some of it in October rather than after year-end.

Even with excellent controls, substantive procedures can be reduced but never eliminated for the relevant assertions of significant classes of transactions, account balances, and disclosures. The [Risk Assessment Procedures](../audit-planning-and-risk-assessment/risk-assessment-procedures.md) chapter shows how control risk fits into the audit risk model.

<MultipleChoice id="MCQ-AUD-00501">

Honeycomb & Hollow LLP evaluates the design and implementation of Panda Industries' payroll controls but decides not to test whether they operate effectively. It assessed inherent risk for payroll as moderate. How should Honeycomb assess the risk of material misstatement for payroll?

- Below inherent risk, because the controls are designed well and implemented
  > Design and implementation show that a control exists, not that it worked. Without tests of operating effectiveness, control risk cannot be assessed below the maximum.
- Above inherent risk, because untested controls must be treated as deficient
  > Choosing not to test controls is not a finding that they are deficient. Control risk at the maximum leaves the risk of material misstatement equal to inherent risk, not above it.
- At the maximum, whatever inherent risk is, because no controls were tested
  > This confuses control risk with the combined risk. Control risk is at the maximum, but the risk of material misstatement still reflects the moderate inherent risk.
- [o] Equal to inherent risk, because control risk is at the maximum
  > When controls are not tested, control risk is assessed at the maximum, so the risk of material misstatement equals inherent risk, and substantive procedures carry the full load.

Under AICPA auditing standards, the auditor assesses inherent risk and control risk separately. Tests of operating effectiveness can support control risk below the maximum; without them, control risk is at the maximum, so the risk of material misstatement equals inherent risk, here moderate, and substantive procedures are designed for that level. Evaluating design and implementation is part of every audit's risk assessment, but it does not by itself support a lower control risk.

</MultipleChoice>

### What a Failed Control Changes {/* #what-a-failed-control-changes */}

A control can fail its test although every amount behind it was right. Suppose a manager at Panda Medical Inc. has to approve each credit for returned goods. The auditor tests 50 credits, and 4 have no approval. The deviation rate is 4 ÷ 50 = 8%, and the tolerable rate is 6%. All four credits were small, and their amounts were correct. That does not save the control: the test was about the approval, not the amount, and without the approval nobody may stop the next credit that is wrong.

The auditor then has three things to do:

1. **Raise control risk** to the maximum, or close to it, for the assertions that the control was meant to protect, and **expand the substantive procedures** to match.
2. Or look for a **compensating control**, another control that does the same job, such as a controller's monthly review of every credit over a set amount. The auditor has to test that one too before relying on it.
3. In either case, ask why the control failed, and evaluate the deviations as a possible **control deficiency**.

A failed control does not by itself change the opinion on the financial statements. If the expanded procedures show that the amounts are not materially misstated, that opinion can still be unmodified.

---

## Dual-Purpose Tests {/* #dual-purpose-tests */}

<Picture name="audit" />

A **dual-purpose test** uses the same sample of transactions for a test of controls and a substantive test of details at the same time. It is efficient, and it is common in practice.

**Example:** The auditor selects 50 sales invoices at Panda Industries. For each one, the auditor:

- **Tests the control:** inspects for evidence that a supervisor approved the customer's credit before shipment
- **Tests the details:** agrees the invoice amount, date, and customer to the shipping document and customer order

Two rules apply. The sample must be large enough for **both** objectives. And the results must be **evaluated separately**: a missing credit approval is a control deviation, while a wrong price is a monetary misstatement. One can occur without the other, and they have different consequences. If the control test reveals deviations, the auditor also reconsiders whether the planned substantive testing is still enough.

```drawing
id: FIG-AUD-00183
# One invoice, and two results to evaluate
text: One of Panda's 50 invoices answers two questions. Did a supervisor approve the credit? If not, it is a control deviation. Do the amount, date, and customer agree with the documents? If not, it is a misstatement.
slide: aud/8.1/both/2
tree
- One of Panda's 50 invoices
  - Was the credit approved? ;; If not, a control deviation
  - Does it agree with the documents? ;; If not, a misstatement
```

<MultipleChoice id="MCQ-AUD-00502">

Of 50 sales invoices in a dual-purpose test at Panda Industries, four lack evidence of credit approval. Two were billed at the wrong price: one of those four and one that was approved. What is the sample deviation rate for the credit approval control?

- 4%
  > This counts the two pricing errors (2 ÷ 50). A wrong price is a monetary misstatement in the test of details; the control deviations are the missing approvals.
- [o] 8%
  > Four of the 50 invoices lack credit approval, so the deviation rate is 4 ÷ 50 = 8%. Whether an invoice was also mispriced does not affect the control test.
- 10%
  > This counts every invoice with any exception (5 ÷ 50), adding the approved invoice with a pricing error. That error is a misstatement, not a control deviation.
- 12%
  > This adds the 4 missing approvals and the 2 pricing errors (6 ÷ 50), mixing the two tests and counting one invoice twice.

A dual-purpose test uses one sample for two objectives, and the results are evaluated separately. The control deviations are the invoices without credit approval, 4 of 50, or 8%, which the auditor compares with the tolerable rate. The two pricing errors are monetary misstatements, evaluated in the test of details. One can occur without the other, as the approved but mispriced invoice shows.

```drawing
id: FIG-AUD-01057
# One sample, and two different questions
text: A table. Right price, Credit approved: 45; No approval: 3; Total: 48. Wrong price, Credit approved: 1; No approval: 1; Total: 2. Total, Credit approved: 46; No approval: 4; Total: 50.
table 50 invoices | Credit approved | No approval | Total
- Right price | 45 | 3 | 48
- Wrong price | 1 | 1 | 2
- (total) Total | 46 | __4__ | 50
[phone]
table Price | Approved | Not approved
- Right | 45 | 3
- Wrong | 1 | 1
- (total) 50 invoices | 46 | __4__
```

</MultipleChoice>

### Sizing a Dual-Purpose Sample {/* #sizing-a-dual-purpose-sample */}

Because the sample has to be large enough for both objectives, its size is the **larger** of the two that the auditor would have used for separate tests, not their sum. The auditor then performs both tests on every item.

**Example:** For Panda Medical Inc.'s sales invoices, the test of the credit approval needs 60 invoices. The test of the amounts needs 40, if control risk is low.

- **Sample size:** the auditor selects 60 invoices, the larger number, and checks both the approval and the amount on all 60.
- **Result of the control test:** 6 invoices have no approval. The deviation rate is 6 ÷ 60 = 10%, over the tolerable rate of 6%, so control risk goes to the maximum.
- **New need for the details:** with control risk at the maximum, the test of the amounts needs 90 invoices.
- **Additional invoices:** 90 - 60 = **30**, from the same population.

The plan called for checking the amounts on only 40, but the auditor checked them on all 60, and all 60 count.

```drawing
id: FIG-AUD-01707
# The invoices already checked still count
text: With control risk at the maximum, the test of the amounts needs 90 invoices. The auditor has checked 60 already, so 30 more are needed.
bridge h=340
- (start) Needed now | 90
- Checked already | -60
- (total) Still to check | 30
```

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| **Purpose** | Evidence that controls operated effectively throughout the period of reliance |
| **When required** | Planned reliance on controls; substantive procedures alone insufficient; integrated audit of an issuer |
| **Procedures** | Inquiry (not alone), observation, inspection, reperformance (strongest) |
| **Deviations** | Compare the sample rate with the tolerable rate; consider cause; evaluate as a possible deficiency |
| **Interim testing** | Obtain evidence about significant changes after the interim date; decide what more is needed for the remaining period |
| **Prior-year evidence** | AICPA: allowed if unchanged, test at least every third audit, significant-risk controls every year; PCAOB: no rotation |
| **Effect on substantive work** | Effective controls reduce, but never eliminate, substantive procedures |
| **Dual-purpose tests** | One sample, two objectives; evaluate deviations and misstatements separately |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00503">

In an integrated audit of Sloth Security, an issuer, Honeycomb & Hollow LLP would prefer a substantive approach to revenue, a significant account, for the financial statement audit alone. What must Honeycomb do about Sloth's controls over revenue?

- Nothing beyond risk assessment, because a substantive approach is more efficient
  > A substantive approach is a choice for a nonissuer, or in a financial statement audit alone. An opinion on internal control over financial reporting requires evidence that the controls operated.
- Evaluate their design and implementation, but not their operation
  > Design and implementation show that a control exists and could work. The opinion on internal control also requires evidence that the controls operated effectively.
- Rely on the tests that management performed for its own assessment
  > Management's assessment is the subject of the auditor's opinion, so its tests cannot take the place of the auditor's own. PCAOB standards let the auditor use the work of competent, objective others to reduce its own testing, not to replace it.
- [o] Test their operating effectiveness to support the internal control opinion
  > An integrated audit requires the auditor to test the operating effectiveness of the controls important to its conclusion about each relevant assertion in a significant account, such as revenue.

Outside an integrated audit, testing controls is required only when the auditor plans to rely on them or when substantive procedures alone cannot provide sufficient appropriate evidence; otherwise a substantive approach, with control risk at the maximum, is a choice. An integrated audit adds a third requirement. To report on Sloth's internal control over financial reporting under SOX Section 404(b), Honeycomb must test the operating effectiveness of the controls important to its conclusion about each relevant assertion in a significant account, and revenue is one. Design and implementation alone do not support that opinion, and management's own tests cannot replace Honeycomb's.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00504">

Kodiak Partners' purchasing manager, or a designated backup during absences, must approve purchase orders before they are placed, by signature or in the system. Of 50 orders tested, two were approved after ordering, a third by a buyer without authority, a fourth by the backup during the manager's vacation, and a fifth only in the system. The tolerable rate is 5%. What is the sample deviation rate?

- 2%
  > This counts only the buyer's approval (1 ÷ 50). An approval given after the goods were ordered is also a deviation, because the control requires approval before the order is placed, when it can still stop an unauthorized purchase.
- [o] 6%
  > Three orders were not approved as designed: two approved only after ordering and one approved by a buyer without authority. 3 ÷ 50 = 6%.
- 8%
  > This adds the backup manager's approval (4 ÷ 50). Kodiak's policy designates the backup to approve while the purchasing manager is away, so that order was approved as designed.
- 10%
  > This counts every order with anything unusual (5 ÷ 50), including the backup's approval and the approval entered in the system, both of which Kodiak's policy allows.

A deviation is a failure to perform the control as designed, and the auditor looks at when and by whom the control was applied, not only whether it was. An approval given after the goods were ordered cannot prevent an unauthorized purchase, and a buyer without authority cannot give the approval the control requires. Approvals by the designated backup and in the purchasing system are allowed by Kodiak's policy, so they are not deviations. The sample deviation rate is 3 ÷ 50 = 6%, above the 5% tolerable rate, so the auditor cannot rely on the control as planned and evaluates the deviations as a possible control deficiency.

```drawing
id: FIG-AUD-01058
# Late or unauthorized approvals count as none
text: Questions in order. Was it approved before ordering? If no: 2 deviations. Did the manager or the backup approve it? If no: 1 deviation. At the end: The other 47 follow the policy. 3 deviations in 50 orders make 6%.
fork
- Was it approved before ordering? | No > 2 deviations
- Did the manager or the backup approve it? | No > 1 deviation
- (end) The other 47 follow the policy
small 3 deviations in 50 orders make 6%.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00505">

In its Year 2 audit of Panda Industries, a nonissuer, Honeycomb & Hollow LLP plans to use Year 1 evidence that a monthly review of payroll rate changes operated effectively. Which of the following procedures would be sufficient to establish that the review has not changed?

- [o] Inquiry of the payroll manager and inspection of a Year 2 review
  > AICPA auditing standards require inquiry combined with observation or inspection. Inspecting a review performed in Year 2 corroborates the payroll manager's answer that the review still works as it did in Year 1.
- Inquiry of the payroll manager and of the controller about changes
  > Asking two people is still inquiry alone, which is not sufficient. AICPA auditing standards require inquiry combined with observation or inspection.
- A written representation from management that it has not changed
  > A written representation does not replace evidence. The auditor must corroborate inquiry with observation or inspection.
- A comparison of Year 2 payroll expense with Year 1 payroll expense
  > An analytical comparison is a substantive procedure about the expense. It says nothing about whether the review has changed.

Under AICPA auditing standards, the auditor may use evidence from a prior audit about a control that does not address a significant risk, but only after confirming that the control has not changed, through inquiry combined with observation or inspection. Inquiry alone is not sufficient, however many people are asked, and a written representation is not evidence about how a control works. If the inquiry and inspection showed that the review had changed, Honeycomb would have to test it in Year 2.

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

Under AICPA auditing standards, the auditor assesses inherent risk and control risk separately. Tests of controls with no deviations support control risk below the maximum, here low, so the risk of material misstatement for the occurrence of disbursements is lower than the moderate inherent risk alone would make it. Substantive procedures may then be reduced in nature, timing, or extent, for example by vouching a smaller sample of disbursements. They cannot be eliminated, because substantive procedures are required for each relevant assertion of each significant class of transactions, account balance, and disclosure, whatever the assessed risk.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00507">

Because of deviations in a dual-purpose test of 60 purchase vouchers at Polar Inc., the auditor assesses control risk at the maximum. The test of details requires 40 vouchers at low control risk and 90 at the maximum. How many more vouchers must the auditor examine for that test?

- 0
  > This keeps the original plan. The 60 vouchers exceed the 40 needed at low control risk, but control risk is now at the maximum, so the test of details needs 90.
- [o] 30
  > With control risk at the maximum, the test of details needs 90 vouchers. The 60 already tested for details count toward that, so 30 more are needed.
- 50
  > This subtracts the 40 originally planned for the test of details from 90, forgetting that the test of details was performed on all 60 vouchers in the dual-purpose sample.
- 90
  > This ignores the 60 vouchers already tested for details. They remain valid evidence for the test of details and count toward the 90 needed.

A dual-purpose sample must be large enough for both objectives, so the auditor selected 60 vouchers, the size the control test needed, and performed the test of details on all 60. The two tests are evaluated separately. Because the control test found too many deviations, the auditor reconsiders whether the planned substantive testing is still enough: with control risk at the maximum, the test of details needs 90 vouchers. The 60 already tested count toward that, so the auditor selects 90 - 60 = 30 more from the same population.

```drawing
id: FIG-AUD-01059
# The 60 vouchers already tested still count
text: Bars to compare. Needed at low control risk: 40 vouchers. Needed with control risk at the maximum: 90: 60 (already tested) and 30 more.
stack max=90 Needed at low control risk
- gray 40 40 vouchers
stack max=90 Needed with control risk at the maximum: 90
- gray 60 60 ;; Already tested
- green 30 __30 more__
```

</MultipleChoice>
