---
uid: aud-sampling-for-tests-of-controls
description: "Attribute sampling: tolerable and expected deviation rates, sample size, and the upper deviation limit. Free AUD chapter with practice questions."
---

# Sampling for Tests of Controls

When the auditor plans to rely on a control to reduce substantive testing, the auditor needs evidence that the control actually worked throughout the period. Attribute sampling provides that evidence by estimating how often the control failed. This chapter walks through the process in the order the auditor performs it: defining what a deviation is and what population to sample, deciding how many items to test, evaluating the results, and responding when the control does not hold up. It ends with discovery sampling, a variation used when even one deviation matters.

---

## How Attribute Sampling Works {/* #how-attribute-sampling-works */}

Each item in an attribute sample is evaluated on a **yes/no basis**: either the control was performed as prescribed, or it was not. The auditor cares about the **rate** of deviations, not the dollar amount of any misstatement that resulted. That is why attribute sampling is the method for tests of controls, while variables sampling is the method for tests of details.

The process follows a predictable sequence:

1. **Define the objective and the deviation.** State which control is being tested and exactly what counts as a failure (for example, "an invoice over \$1,000 paid without two approvals").
2. **Define the population and sampling unit.**
3. **Determine the sample size** from the confidence level, the tolerable deviation rate, and the expected deviation rate.
4. **Select the sample** using a random-based method, so the sample can be expected to represent the population.
5. **Perform the test** on each item.
6. **Evaluate the results** by comparing the upper deviation rate to the tolerable deviation rate and considering the nature of any deviations.
7. **Conclude** whether the control can be relied on as planned.

Sampling is not the right tool for every control. An automated control (such as a system edit that rejects a sale over the customer's credit limit) performs the same way every time, so the auditor usually tests one or a few instances and relies on effective IT general controls for the rest. A control that leaves no documentary trail, such as segregation of duties, is tested by observation and inquiry rather than by sampling documents.

<MultipleChoice id="MCQ-AUD-00619">

The auditor of Grizzly Industries plans to rely on four controls over sales. The auditor has tested Grizzly's IT general controls and found them effective. For which control would the auditor most likely test one or a few instances rather than an attribute sample?

- A supervisor's approval of each credit memo over \$500
  > A manual approval depends on the person performing it each time, so the auditor needs a sample to estimate how often it was skipped.
- A clerk's match of each invoice to its shipping document
  > A manual comparison can be performed carefully on one day and skipped on another, so it calls for an attribute sample.
- The controller's monthly review of sales by region
  > A manual review performed each month is tested with a sample of months, because its performance can vary from one month to the next.
- [o] A system edit rejecting sales over a credit limit
  > An automated control performs the same way every time, so with effective IT general controls the auditor usually tests one or a few instances rather than a sample.

Attribute sampling suits manual controls that leave evidence of performance and may be performed inconsistently. An automated control, such as a system edit that rejects a sale over the customer's credit limit, performs the same way each time it runs. When the IT general controls that protect it, such as controls over program changes, are effective, the auditor usually tests one or a few instances and relies on those IT general controls for the rest of the period.

</MultipleChoice>

### Testing Several Attributes With One Sample {/* #testing-several-attributes-with-one-sample */}

Auditors often examine one sample of documents for several controls at once, because pulling the documents is the costly part. A sample of Bear Co.'s disbursement vouchers might be checked for the controller's approval, an attached receiving report, and cancellation of the supporting documents to prevent a second payment. Each of these is a separate **attribute**, and the auditor plans and evaluates each one on its own.

Each attribute may call for a different sample size, because each has its own tolerable and expected deviation rates. One sample can serve all of them only if it is as large as the largest size any attribute requires. In evaluating the results, the auditor counts the deviations for each attribute separately, computes a separate sample deviation rate and upper deviation rate for each, and compares each with that attribute's tolerable rate. A voucher that fails two attributes is a deviation for each of them, and one attribute can pass while another fails.

**Example.** The auditor examines 80 of Bear's vouchers. Two lack the controller's approval, and one lacks a receiving report. The approval attribute has a sample deviation rate of 2 ÷ 80 = 2.5%, and the receiving report attribute a rate of 1 ÷ 80 = 1.25%. Each rate leads to its own upper deviation rate, which is compared with that attribute's own tolerable rate.

<MultipleChoice id="MCQ-AUD-00620">

The auditor of Kodiak Corp. examines a sample of 60 disbursement vouchers for two attributes: the controller's approval and an attached receiving report. Two vouchers lack the approval and three lack a receiving report; one of these vouchers lacks both. What is the sample deviation rate for the approval attribute?

- [o] 3.3%
  > Only the 2 vouchers without approval are approval deviations, so the rate is 2 ÷ 60 = 3.3%, whether or not they also lack a receiving report.
- 5.0%
  > This is the rate for the receiving report attribute (3 ÷ 60). The approval attribute counts only the vouchers that lack approval.
- 6.7%
  > This counts the 4 vouchers with any deviation (2 + 3 - 1) as approval deviations. A missing receiving report is not a deviation from the approval control.
- 8.3%
  > This adds the deviations for both attributes (5 ÷ 60). The attributes are evaluated separately, each with its own rate.

Each attribute is evaluated on its own. For the approval attribute, only the vouchers missing approval count: 2 ÷ 60 = 3.3%. The receiving report attribute has its own rate, 3 ÷ 60 = 5.0%, and the voucher missing both is a deviation for each attribute. Each rate then leads to its own upper deviation rate, which is compared with that attribute's tolerable rate.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00621">

The auditor of Grizzly Industries will examine one sample of sales invoices for three attributes: credit approval, a matching shipping document, and evidence that a clerk checked the price. At 95% confidence, the sampling table calls for 29 invoices to test credit approval, 59 to test the shipping document, and 93 to test the price check. Grizzly issued 24,000 invoices during the year. What is the smallest sample that lets the auditor evaluate all three attributes as planned?

- 29
  > This is enough for credit approval only. The shipping document and the price check need more items to give the planned assurance.
- 61
  > This averages the three sizes (181 ÷ 3 = 60.3, rounded up). The price check would then be tested with fewer items than the 93 it requires.
- [o] 93
  > A sample of 93 meets the largest requirement, and each invoice is examined for all three attributes, so it also covers the two attributes that need fewer items.
- 181
  > This adds the three sizes, as if each attribute needed its own invoices. One sample serves all three, because each invoice is examined for every attribute.

When one sample serves several attributes, the size each attribute requires is determined separately, from its own tolerable and expected deviation rates. A single sample serves them all only if it is as large as the largest requirement, here 93 invoices for the price check. The other two attributes are then tested with more items than they strictly need, which costs little because the invoices are already pulled. The number of invoices issued, 24,000, has little effect on the sample size for a population this large.

</MultipleChoice>

---

## Defining the Population and Sampling Unit {/* #defining-the-population-and-sampling-unit */}

The population must include **every item that was subject to the control** during the period the auditor intends to rely on it. If the auditor tests Polar Inc.'s purchase order approval control using only January through September purchase orders, the results say nothing about October through December. The auditor must either extend testing to the remaining months or perform other procedures to cover them.

The **sampling unit** is the individual item the auditor selects and examines. It should match the way the control operates.

| Control being tested | Population | Sampling unit |
|---|---|---|
| Approval of purchase orders at Bear Co. | All purchase orders issued during the year | Individual purchase order |
| Three-way match before payment at Kodiak Partners | All cash disbursements during the year | Individual disbursement (check or EFT) |
| Daily review of cash receipts reconciliation at Grizzly Industries | All business days during the year | One day's reconciliation |

A few practical rules follow from the definition of a deviation. If a selected document has been properly voided, the auditor replaces it with another item, because a voided purchase order was never subject to the control. If a selected document cannot be found, the auditor treats it as a **deviation**, because there is no evidence the control was performed.

```drawing
# A document that cannot be tested as planned
text: If a selected document was properly voided, the auditor replaces it with another item, because the control never applied to it. If a selected document cannot be found, it counts as a deviation, because nothing shows that the control was performed.
slide: aud/9.3/count/2
cards h=250
- ![strike-line] Properly voided ;; Replace it: the control // never applied to it
- ![lost-records] Cannot be found ;; __=yellow Count it as a deviation__: // nothing shows the control worked
```

<MultipleChoice id="MCQ-AUD-00622">

The auditor of Kodiak Partners tests the approval of disbursement vouchers using a random sample of 60 voucher numbers. Two of the selected vouchers were properly voided before they were used, and one selected voucher cannot be located. How should the auditor treat the two voided vouchers and the missing voucher, respectively?

- Replace them with other vouchers; replace it with another voucher
  > Replacing the voided vouchers is right, but a voucher that cannot be found is not simply swapped out. Without the document, there is no evidence the control was performed.
- [o] Replace them with other vouchers; count it as a deviation
  > A properly voided voucher was never subject to the approval control, so it is replaced. A missing voucher offers no evidence of approval, so it counts as a deviation.
- Count them as deviations; replace it with another voucher
  > This reverses the two rules. Properly voided vouchers did not fail the control, while a missing one is treated as a failure.
- Count them as deviations; count it as a deviation
  > A properly voided voucher was never processed or paid, so its lack of approval is not a control failure. Counting it overstates the deviation rate.

The sample must come from items subject to the control. A properly voided document never was, so the auditor replaces it with another randomly selected item. A selected document that cannot be found is different: the auditor has no evidence that the control was performed, so it is treated as a deviation. Here the auditor replaces the two voided vouchers and counts one deviation.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00623">

The auditor of Polar Inc. plans to rely on the approval of purchase orders for all of Year 2. During interim fieldwork in October, the auditor tests a random sample of 60 purchase orders drawn from those issued January through September and finds no deviations. What must the auditor do to support reliance on the control for the full year?

- [o] Obtain evidence about the control for October to December
  > The sample says nothing about the last three months. The auditor extends testing to those months or performs other procedures to cover them.
- Rely on the control for the full year without further testing
  > Nine months of results do not cover the period of reliance. The population must include every item subject to the control while the auditor relies on it.
- Project the January to September results to the whole year
  > A sample represents only the population it was drawn from. October to December purchase orders had no chance of selection, so the results cannot be projected to them.
- Treat the October to December purchase orders as deviations
  > A selected document that cannot be found is treated as a deviation, but these orders are not missing. They simply were not part of the population tested.

The population for a test of controls must include every item subject to the control during the period the auditor intends to rely on it. A sample drawn from January through September supports a conclusion about those nine months only. To rely on the control for the full year, the auditor either extends testing to October through December or performs other procedures that cover those months.

</MultipleChoice>

### When the Control Changes During the Period {/* #when-the-control-changes-during-the-period */}

The population is defined by the control, not just by the transactions it covers. If the entity replaces one control with a substantially different one partway through the year, the auditor considers each control separately: each version is its own population, covering the part of the period it operated, and the auditor needs evidence about each one for the part of the period it plans to rely on it. Lumping the two together would let results from one control stand in for a different control.

The method can differ too. A manual control is tested with an attribute sample drawn from the items it covered. An automated control that replaced it can usually be tested with one or a few instances, supported by effective IT general controls for the months it ran.

**Example.** Through April, Bear Co.'s purchasing manager approved each purchase order by signing it. On May 1, Bear moved approvals into its purchasing system, which blocks any order that a manager has not approved electronically. To rely on approval for the whole year, the auditor samples the signed purchase orders from January through April and separately tests the system's approval workflow, together with Bear's IT general controls, for May through December.

```drawing
# One year, two controls, two tests
text: From January through April, a manager signed each of Bear Co.'s purchase orders, so the auditor samples the signed orders. From May 1 through December, the system blocked any order without electronic approval, so the auditor tests the approval workflow with one or a few instances, together with IT general controls.
slide: aud/9.2/pile/2
timeline 0..12 pad=60
- 0 Jan. 1
- 4 May 1
- 12 Dec. 31
- span gray 0..4 A manager signs
- span green 4..12 The system blocks unapproved orders
table tight Control | How it is tested
- The signature | A sample of the signed orders
- The system | One or a few instances, plus IT general controls
```

<MultipleChoice id="MCQ-AUD-00624">

Through June 30, Year 2, a Kodiak Partners supervisor approved each disbursement voucher by signing it. On July 1, Kodiak replaced the signature with an automated approval workflow in its accounting system, which will not release a payment until an authorized manager approves it electronically. The auditor plans to rely on approval of disbursements for all of Year 2 and has found Kodiak's IT general controls effective. How should the auditor obtain evidence about approval?

- Sample all of Year 2's disbursements as a single population
  > The signature and the workflow are substantially different controls. Results for one cannot stand in for the other, so each is tested as its own population.
- Test only the new workflow, since it operated at year-end
  > Testing the workflow covers only July to December. To rely on approval for the whole year, the auditor also needs evidence about the signature control for January to June.
- Sample January to June only, since automated controls need no testing
  > An automated control still needs testing, though usually only one or a few instances, supported by effective IT general controls.
- [o] Sample January to June, and test the new workflow separately
  > Each version of the control is tested for the part of the year it operated: an attribute sample of the signed vouchers, and a test of one or a few instances of the workflow.

When substantially different controls operate at different times during the period, the auditor considers each separately. The signed approvals from January through June form one population, tested with an attribute sample. The automated workflow, which ran from July through December, is tested separately; because it performs the same way every time and Kodiak's IT general controls are effective, one or a few instances usually suffice. Together the two tests cover the whole period of reliance.

</MultipleChoice>

---

## Determining the Sample Size {/* #determining-the-sample-size */}

### Tolerable Deviation Rate {/* #tolerable-deviation-rate */}

The **tolerable deviation rate** is the highest rate of deviation the auditor can accept and still rely on the control at the planned level. The auditor sets it before selecting the sample, based on how much reliance the auditor plans to place on the control. The more the auditor wants to rely on a control (and the more substantive testing that reliance will replace), the lower the tolerable rate and the larger the sample. If the auditor plans no reliance at all, the control is not tested.

<MultipleChoice id="MCQ-AUD-00625">

The auditor of Bear Co. plans to test two controls. It plans to rely heavily on the three-way match performed before payment (Control 1), so that it can greatly reduce its substantive tests of accounts payable. It plans to rely only moderately on the review of monthly sales reports (Control 2). Compared with Control 2, what tolerable deviation rate and sample size should the auditor plan for Control 1, respectively?

- Higher; larger
  > Heavier reliance calls for a lower tolerable rate, not a higher one. A higher tolerable rate would also mean a smaller sample, not a larger one.
- Higher; smaller
  > This reverses the link between reliance and the tolerable rate. The more the auditor relies on a control, the less deviation it can tolerate.
- [o] Lower; larger
  > Heavier reliance means a lower tolerable deviation rate, and a lower tolerable rate requires a larger sample.
- Lower; smaller
  > The tolerable rate is right, but a lower tolerable rate requires a larger sample, because the auditor must show that the true rate is below a tighter limit.

The tolerable deviation rate is the highest rate of deviation the auditor can accept and still rely on the control at the planned level. The more the auditor relies on a control, and the more substantive testing that reliance replaces, the lower the tolerable rate, and the tolerable rate moves opposite to sample size. Control 1 therefore gets a lower tolerable rate and a larger sample than Control 2. A control the auditor does not plan to rely on at all is not tested.

</MultipleChoice>

### Factors That Drive Sample Size {/* #factors-that-drive-sample-size */}

| Factor | Effect on sample size |
|---|---|
| **Confidence level** (1 minus the risk of assessing control risk too low) | Higher confidence, larger sample |
| **Tolerable deviation rate** | Lower tolerable rate, larger sample |
| **Expected population deviation rate** | Higher expected rate, larger sample |
| **Population size** | Little effect, except for very small populations |

Confidence level and the expected deviation rate move in the **same direction** as sample size. The tolerable deviation rate moves in the **opposite direction**. If the auditor expects the deviation rate to be at or above the tolerable rate, the test cannot support reliance, so the auditor assesses control risk at the maximum and does not perform it.

To see the size of the effect, consider a sample planned at 95% confidence with no deviations expected. A tolerable rate of 5% requires 59 items. Doubling the tolerable rate to 10% cuts the sample to 29 items. The expected rate pushes the other way: keeping the 5% tolerable rate, an expected rate of 1% raises the sample to 93 items, and an expected rate of 2% raises it to 181. These sizes come from published sampling tables, so you do not need to memorize them; what you need to know is which way each factor moves the sample size.

```drawing
# Two rates that move the sample size
text: At 95% confidence with no deviations expected, a tolerable rate of 10% takes 29 items and a tolerable rate of 5% takes 59. With the tolerable rate held at 5%, an expected rate of 1% raises the sample to 93 items, and an expected rate of 2% raises it to 181.
slide: aud/9.2/dials/2
[left 40]
text Tolerable rate, with none expected
columns h=340 max=181
- 10% | 29
- green 5% | 59
[right]
text Expected rate, with 5% tolerable
columns h=340 max=181
- green 0% | 59
- 1% | 93
- 2% | 181
[phone]
text Tolerable rate, with none expected
columns h=150 max=61.6
- 10% | 29
- green 5% | 59
text Expected rate, with 5% tolerable
columns h=340 max=181
- green 0% | 59
- 1% | 93
- 2% | 181
```

Population size matters less than most people expect. In 2008 the Government Accountability Office (GAO) [reported on purchases that federal employees made with government credit cards](https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-08-333/html/GAOREPORTS-GAO-08-333.htm). It tested 96 purchases drawn at random from over 16 million, and another 96 drawn from over 600,000 larger ones. The first group was more than 25 times the size of the second, yet both estimates were about equally precise: within 10 percentage points, at 95% confidence. (The GAO was estimating a rate rather than testing a control against a tolerable rate, so its 96 does not come from the tables behind the sizes above.)

```drawing
# Two very different groups, the same sample
text: The GAO drew one sample of 96 from over 16 million purchases of more than $50, and another sample of 96 from over 600,000 purchases of more than $2,500. Bars drawn to scale show how much larger the first group was.
slide: aud/9.2/hook/3
svg h=360
<text x="0" y="36">Purchases over $50<tspan dx="24" class="ax">Over 16 million</tspan></text><bar x="0" y="62" width="1400" class="gray" /><text x="1480" y="113" font-weight="500">96 tested</text>
<text x="0" y="246">Purchases over $2,500<tspan dx="24" class="ax">Over 600,000</tspan></text><bar x="0" y="272" width="52" class="green" lines="4" /><text x="1480" y="323" font-weight="500">96 tested</text>
small Government credit card purchases, July 2005 to June 2006
[phone]
svg h=390
<text x="0" y="36">Purchases over $50</text><text x="800" y="36" text-anchor="end" font-weight="500">96 tested</text><bar x="0" y="62" width="800" class="gray" /><text x="0" y="180" class="ax">Over 16 million</text>
<text x="0" y="266">Purchases over $2,500</text><text x="800" y="266" text-anchor="end" font-weight="500">96 tested</text><bar x="0" y="292" width="30" class="green" lines="3" /><text x="60" y="342" class="ax">Over 600,000</text>
small Government credit card purchases, July 2005 to June 2006
```

<MultipleChoice id="MCQ-AUD-00626">

The auditor of Bear Co. is planning an attribute sample to test the approval of credit memos. Holding all other factors constant, which of the following changes would reduce the required sample size?

- Raising the confidence level from 90% to 95%
  > Higher confidence means a lower acceptable risk of assessing control risk too low, which requires a larger sample, not a smaller one.
- Raising the expected deviation rate from 1% to 2%
  > The more deviations the auditor expects, the larger the sample needed to conclude that the true rate does not exceed the tolerable rate.
- Increasing the population from 5,000 to 50,000 credit memos
  > Population size has little effect on sample size for large populations. If anything, a larger population increases the sample slightly.
- [o] Raising the tolerable deviation rate from 5% to 8%
  > The tolerable rate moves opposite to sample size. Accepting a higher rate of deviation, for example because the auditor plans less reliance on the control, allows a smaller sample.

In attribute sampling, the confidence level and the expected deviation rate move in the same direction as sample size, and the tolerable deviation rate moves in the opposite direction. Population size matters little except for very small populations. Of the four changes, only a higher tolerable deviation rate reduces the sample.

</MultipleChoice>

---

## Evaluating the Results {/* #evaluating-the-results */}

### Step 1: Compute the Sample Deviation Rate {/* #step-1-compute-the-sample-deviation-rate */}

$$
\text{Sample Deviation Rate} = \frac{\text{Number of Deviations Found}}{\text{Sample Size}}
$$

If the auditor examines 50 of Bear Co.'s purchase orders and 2 lack the required approval, the sample deviation rate is 2 ÷ 50 = 4%.

### Step 2: Determine the Upper Deviation Rate {/* #step-2-determine-the-upper-deviation-rate */}

The sample rate is the auditor's best estimate of the population rate, but the true rate could be higher. Using statistical tables or software, the auditor finds the **upper deviation rate** (also called the upper limit or achieved upper precision limit): the highest rate the population could have at the chosen confidence level. The difference between the two is the **allowance for sampling risk**:

$$
\text{Upper Deviation Rate} = \text{Sample Deviation Rate} + \text{Allowance for Sampling Risk}
$$

The upper deviation rate is always higher than the sample rate. Even a sample with zero deviations has an upper limit above zero.

### Step 3: Compare to the Tolerable Deviation Rate {/* #step-3-compare-to-the-tolerable-deviation-rate */}

| Comparison | Conclusion | Action |
|---|---|---|
| Upper deviation rate ≤ tolerable rate | The control is operating effectively | Rely on the control as planned |
| Upper deviation rate > tolerable rate | The control is **not** operating effectively enough to rely on | Assess control risk higher and expand substantive procedures |

### Worked Example: Honey Entertainment {/* #worked-example-honey-entertainment */}

Honey Entertainment requires two approvals on every vendor invoice over \$1,000. The auditor sets a tolerable deviation rate of 6%, works at 95% confidence, and tests 100 invoices.

| Deviations found | Sample rate | Upper deviation rate (95% confidence) | Compared to 6% tolerable | Conclusion |
|---|---|---|---|---|
| 1 | 1% | 4.7% | Below | Rely on the control |
| 2 | 2% | 6.2% | Above | Do not rely on the control |

The allowance for sampling risk is the gap between the two rates: 3.7 percentage points in the first row (4.7% - 1%) and 4.2 points in the second (6.2% - 2%). The second row is the classic exam trap. A 2% sample rate looks comfortably below the 6% tolerable rate, but once the allowance for sampling risk is added, the auditor cannot be 95% confident that the true rate is 6% or less. The decision always turns on the **upper** deviation rate, never the sample rate alone.

```drawing
# With one more deviation, the upper rate passes 6%
text: Honey Entertainment's sample of 100 invoices, against a tolerable rate of 6%. With one deviation, the 1% sample rate and an allowance of 3.7 points give an upper deviation rate of 4.7%, below the limit. With two, the 2% sample rate and an allowance of 4.2 points give 6.2%, above it.
slide: aud/9.3/compare
stack max=8 One deviation: 4.7%
- green 1 1% ;; Found
- 3.7 3.7% ;; Allowance
- (mark) 6 6% tolerable
stack max=8 Two deviations: __=yellow 6.2%__
- green 2 2% ;; Found
- 4.2 4.2% ;; Allowance
- (mark) 6 6% tolerable
```

The GAO's 2008 credit card report, mentioned earlier, also looked past the sample rate. It checked each of its 96 purchases of more than \$50 for two controls: was it approved, and did someone other than the buyer receive the goods? It estimated that 41% of all such purchases failed at least one, and it was 95% confident that the true rate was between 31% and 51%. The GAO set no tolerable rate, but even the low end of that range is far over the 6% that Honey Entertainment's auditor would tolerate. The GAO concluded that "both controls were ineffective." (This range runs both ways from the estimate. The upper deviation rate is a limit on the high side only.)

```drawing
# How often the two controls failed
text: The GAO's estimates for purchases over $50, each with its 95% confidence range. Not approved: 15%, with a range of 8% to 23%. Not received by someone else: 34%, with a range of 25% to 44%. Failed at least one of the two: 41%, with a range of 31% to 51%.
slide: aud/9.3/cards/3
svg h=476
<text x="0" y="53">Not approved</text><path d="M560 40H1500" stroke="var(--line)" stroke-width="5" stroke-linecap="round" /><path d="M685 40H920" stroke="var(--marker)" stroke-width="34" /><circle cx="795" cy="40" r="15" fill="var(--green)" /><text x="795" y="102" text-anchor="middle" font-weight="500">15%</text><text x="685" y="102" text-anchor="middle" class="ax">8%</text><text x="920" y="102" text-anchor="middle" class="ax">23%</text>
<text x="0" y="193">Not received by someone else</text><path d="M560 180H1500" stroke="var(--line)" stroke-width="5" stroke-linecap="round" /><path d="M952 180H1249" stroke="var(--marker)" stroke-width="34" /><circle cx="1093" cy="180" r="15" fill="var(--green)" /><text x="1093" y="242" text-anchor="middle" font-weight="500">34%</text><text x="952" y="242" text-anchor="middle" class="ax">25%</text><text x="1249" y="242" text-anchor="middle" class="ax">44%</text>
<text x="0" y="333">Failed at least one</text><path d="M560 320H1500" stroke="var(--line)" stroke-width="5" stroke-linecap="round" /><path d="M1046 320H1359" stroke="var(--marker)" stroke-width="34" /><circle cx="1202" cy="320" r="15" fill="var(--green)" /><text x="1202" y="382" text-anchor="middle" font-weight="500">41%</text><text x="1046" y="382" text-anchor="middle" class="ax">31%</text><text x="1359" y="382" text-anchor="middle" class="ax">51%</text>
<text x="560" y="450" text-anchor="middle" class="ax">0%</text><text x="1500" y="450" text-anchor="middle" class="ax">60%</text>
small The GAO's estimates in 2008, with 95% confidence ranges. Some purchases failed both controls
[phone]
svg h=640
<text x="0" y="40">Not approved</text><path d="M30 90H780" stroke="var(--line)" stroke-width="5" stroke-linecap="round" /><path d="M130 90H318" stroke="var(--marker)" stroke-width="34" /><circle cx="218" cy="90" r="15" fill="var(--green)" /><text x="218" y="152" text-anchor="middle" font-weight="500">15%</text><text x="130" y="152" text-anchor="middle" class="ax">8%</text><text x="318" y="152" text-anchor="middle" class="ax">23%</text>
<text x="0" y="238">Not received by someone else</text><path d="M30 288H780" stroke="var(--line)" stroke-width="5" stroke-linecap="round" /><path d="M342 288H580" stroke="var(--marker)" stroke-width="34" /><circle cx="455" cy="288" r="15" fill="var(--green)" /><text x="455" y="350" text-anchor="middle" font-weight="500">34%</text><text x="342" y="350" text-anchor="middle" class="ax">25%</text><text x="580" y="350" text-anchor="middle" class="ax">44%</text>
<text x="0" y="436">Failed at least one</text><path d="M30 486H780" stroke="var(--line)" stroke-width="5" stroke-linecap="round" /><path d="M418 486H668" stroke="var(--marker)" stroke-width="34" /><circle cx="542" cy="486" r="15" fill="var(--green)" /><text x="542" y="548" text-anchor="middle" font-weight="500">41%</text><text x="418" y="548" text-anchor="middle" class="ax">31%</text><text x="668" y="548" text-anchor="middle" class="ax">51%</text>
<text x="30" y="624" text-anchor="middle" class="ax">0%</text><text x="780" y="624" text-anchor="middle" class="ax">60%</text>
small The GAO's estimates in 2008, with 95% confidence ranges. Some purchases failed both controls
```

<MultipleChoice id="MCQ-AUD-00627">

The auditor of Bear Co. tests the required approval of credit memos using attribute sampling at 95% confidence, with a tolerable deviation rate of 7% and an expected deviation rate of 1%. The auditor examines 80 credit memos and finds 2 without the required approval. For these results, the statistical table gives an upper deviation rate of 7.7%. What should the auditor conclude?

- [o] The control cannot be relied on as planned, because 7.7% exceeds the 7% tolerable rate
  > The decision turns on the upper deviation rate. At 7.7%, the auditor cannot be 95% confident that the true rate is 7% or less, so control risk is assessed higher and substantive work expands.
- The control can be relied on, because the 2.5% sample deviation rate is below the 7% tolerable rate
  > Comparing the sample rate (2 ÷ 80 = 2.5%) with the tolerable rate ignores sampling risk. The true rate could be higher than the sample shows.
- The control can be relied on, because the 5.2% allowance for sampling risk is below the 7% rate
  > The allowance (7.7% - 2.5% = 5.2%) is not compared with the tolerable rate on its own. It is added to the sample rate, and that total is what is compared.
- The auditor should test 40 more credit memos and evaluate only those additional items
  > The auditor may extend the sample, but the original 80 items and their 2 deviations must be evaluated together with the new ones, not set aside.

The sample deviation rate is 2 ÷ 80 = 2.5%. Adding the allowance for sampling risk gives the upper deviation rate of 7.7%, which exceeds the 7% tolerable rate, so the auditor cannot rely on the control as planned. The auditor assesses control risk higher, expands substantive procedures, looks for other controls that address the same risk, and evaluates the deviations as a control deficiency. The 1% expected deviation rate affected the planned sample size, not the evaluation.

</MultipleChoice>

### Step 4: Consider the Nature of the Deviations {/* #step-4-consider-the-nature-of-the-deviations */}

Numbers are not the whole story. Even when the upper deviation rate is acceptable, the auditor asks whether the deviations were intentional, whether they cluster in one period or with one employee, and whether they suggest management override or fraud. A single deviation that points to fraud calls for investigation far beyond what the deviation rate would suggest.

<MultipleChoice id="MCQ-AUD-00628">

The auditor of Panda Industries tests the approval of vendor payments with a sample of 100 payments, at 95% confidence and a 6% tolerable deviation rate. It finds one deviation: the purchasing manager signed the approver's name on a payment to a vendor whose address is the manager's home. The upper deviation rate for the sample is 4.7%. What should the auditor do?

- Rely on the control, since 4.7% is below the 6% tolerable rate
  > The rates alone would support reliance, but the auditor also considers the nature of each deviation. A forged approval on a payment to the manager's own address suggests fraud.
- [o] Investigate the deviation as possible fraud
  > A deviation that points to fraud calls for investigation far beyond what the deviation rate suggests, including its effect on the auditor's risk assessment and other procedures.
- Replace the payment with another one and retest the control
  > Replacement is for items that were never subject to the control, such as properly voided documents. This payment was made without a valid approval.
- Ignore the deviation, since one in 100 is an isolated error
  > A single deviation matters when it suggests intentional override or fraud. Its nature, not its frequency, drives the response.

Numbers are not the whole story. Even when the upper deviation rate is below the tolerable rate, the auditor considers whether deviations were intentional, whether they cluster in one period or with one employee, and whether they suggest management override or fraud. A forged approval on a payment to an address linked to the manager is an indicator of fraud, so the auditor investigates it and considers its effect on the assessed risks and the rest of the audit, whatever the deviation rate says.

</MultipleChoice>

### Evaluating a Nonstatistical Sample {/* #evaluating-a-nonstatistical-sample */}

Steps 2 and 3 rely on statistical tables or software to turn the sample results into an upper deviation rate. A nonstatistical sample has no such measure of sampling risk, so the auditor needs another yardstick, and the AICPA's audit sampling guide uses the **expected deviation rate** from planning. If the sample deviation rate **exceeds** the expected rate used to plan the sample, the auditor generally concludes that the risk that the true rate exceeds the tolerable rate is unacceptably high, and it does not rely on the control as planned. If the sample deviation rate does not exceed the expected rate, the auditor can generally conclude that the risk is acceptable, after also considering the nature of the deviations as in Step 4.

The logic mirrors statistical sampling, where sample sizes are planned so that finding no more deviations than expected leaves room under the tolerable rate for sampling risk. A sample rate below the tolerable rate is not enough on its own, because the true rate could be higher than the sample shows.

**Example.** The auditor of Sloth Security plans a nonstatistical sample of 60 shipping documents, with an expected deviation rate of 1% and a tolerable rate of 7%. It finds 2 deviations, a sample rate of 3.3%. That is well below 7%, but it exceeds the 1% expected rate, so the auditor does not rely on the control as planned.

```drawing
# Below the tolerable rate, and still too high
text: Sloth Security's auditor expected a deviation rate of 1% and could tolerate 7%. The sample's rate was 3.3%, less than the tolerable rate but more than the expected rate, so the auditor does not rely on the control as planned.
slide: aud/9.3/kinds/2
timeline 0..8 pad=40 | phone: timeline 0..8 pad=40
- 0 0%
- 1 1% ;; Expected
- 3.3 __=yellow 3.3%__ ;; Found
- 7 7% ;; Tolerable
```

<MultipleChoice id="MCQ-AUD-00629">

The auditor of Polar Inc. uses nonstatistical sampling to test whether the human resources manager approved each payroll change. It planned the sample with an expected deviation rate of 1% and a tolerable deviation rate of 6%, and it examines 50 payroll change forms. Two forms lack the manager's approval. What should the auditor conclude?

- Rely on the control, since 4% is below the 6% tolerable rate
  > Comparing the sample rate with the tolerable rate ignores sampling risk. The true rate could be well above the 4% the sample shows.
- [o] Do not rely as planned, since 4% exceeds the 1% expected rate
  > The sample rate of 2 ÷ 50 = 4% exceeds the 1% expected rate used to plan the sample, so the risk that the true rate exceeds 6% is generally unacceptably high.
- Rely on the control, since nonstatistical samples carry no sampling risk
  > Every sample carries sampling risk. Nonstatistical sampling does not measure it, but the auditor must still allow for it.
- Rely on the control after replacing the two deviations
  > Replacement is only for items never subject to the control, such as voided forms. A form without the required approval is a deviation.

A nonstatistical sample yields no upper deviation rate, so the auditor compares the sample deviation rate with the expected rate used to plan the sample. Here 2 ÷ 50 = 4%, which exceeds the 1% expected rate. The auditor therefore generally concludes that the risk that the true deviation rate exceeds the 6% tolerable rate is unacceptably high and does not rely on the control as planned: it assesses control risk higher and expands substantive procedures, or tests other controls that address the same risk.

</MultipleChoice>

---

## When the Control Fails {/* #when-the-control-fails */}

If the upper deviation rate exceeds the tolerable rate, the auditor cannot rely on the control as planned. The auditor then:

1. **Reassesses control risk** for the related assertions at a higher level.
2. **Expands substantive procedures** to make up for the lost reliance.
3. **Looks for other controls** that address the same risk and could be tested instead.
4. **Evaluates the deviation as a control deficiency**, which may need to be communicated to management and those charged with governance (see [Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md)).

For example, the auditor of Panda Industries sets a 5% tolerable rate for the monthly review of bank reconciliations, but the upper deviation rate from the sample is 8.3%. The auditor stops relying on the review and expands substantive testing of cash, for example by obtaining a cutoff bank statement directly from the bank and testing the year-end reconciling items in detail.

:::warning[Common Pitfall]

An auditor whose initial sample fails may test more items, but the original and additional items must be evaluated together as one sample. The auditor cannot discard the original deviations or keep adding items until the results look acceptable.

:::

<MultipleChoice id="MCQ-AUD-00630">

The auditor of Grizzly Industries tested the review of vendor invoices before payment and found an upper deviation rate of 9.1%, well above the 5% tolerable rate. The auditor has decided to assess control risk higher for the related assertions and to expand its substantive procedures for accounts payable. What else should the auditor do with the deviations found?

- Propose an adjusting entry for the dollar amount of each one
  > A deviation means the control was not performed, not necessarily that an amount is wrong. Dollar misstatements are found and measured by substantive procedures.
- Replace each one with another randomly selected invoice
  > Replacement is only for items that were never subject to the control, such as voided documents. Deviations cannot be discarded.
- Disregard them, because the added substantive work covers them
  > Expanded substantive work responds to the higher risk but does not make the control failures go away. They still have to be evaluated.
- [o] Evaluate them as a possible control deficiency
  > When a control fails, the auditor evaluates the deviations as a control deficiency, which may need to be communicated to management and those charged with governance.

When the upper deviation rate exceeds the tolerable rate, the auditor reassesses control risk at a higher level, expands substantive procedures, looks for other controls that address the same risk, and evaluates the deviations as a control deficiency. Depending on its severity, the deficiency may need to be communicated to management and those charged with governance. Whether the failures led to dollar misstatements is a question for the substantive procedures.

</MultipleChoice>

---

## Discovery Sampling {/* #discovery-sampling */}

**Discovery sampling** is a form of attribute sampling designed to find **at least one** deviation if deviations exist at or above a very low rate. It is used when the expected deviation rate is near zero and a single deviation would be significant, such as testing whether any unauthorized wire transfers occurred at Grizzly Industries.

The auditor sets the sample size so that, if the deviation rate in the population were at or above the critical rate, the sample would almost certainly contain at least one. If the sample turns up no deviations, the auditor concludes, at the planned confidence level, that the rate is below the critical rate. If even one deviation appears, that conclusion is no longer possible, and the auditor typically stops sampling and investigates the deviation directly.

<MultipleChoice id="MCQ-AUD-00631">

The auditor of Polar Inc. is choosing a sampling approach for four procedures. For which procedure is discovery sampling most appropriate?

- Estimating the rate of missing approvals on purchase orders
  > Estimating a deviation rate for comparison with a tolerable rate is ordinary attribute sampling. Discovery sampling is for finding at least one occurrence of a critical deviation.
- Estimating the dollar misstatement in the pricing of inventory
  > Dollar amounts call for variables sampling, such as PPS or classical variables sampling, not an attribute method.
- [o] Determining whether any wire transfers lacked authorization
  > An unauthorized wire transfer is expected to be rare, and even one would be significant. Discovery sampling is designed to find at least one if they occur at or above a very low rate.
- Testing a control whose expected deviation rate is about 4%
  > Discovery sampling assumes an expected deviation rate near zero. A control expected to fail 4% of the time would produce deviations in almost any sample, so the method would add nothing.

Discovery sampling is a form of attribute sampling used when the expected deviation rate is near zero and a single deviation would be significant, as with fraud or unauthorized transactions. The sample is sized so that, if the population rate were at or above a critical rate, at least one deviation would almost certainly appear. Finding none supports the conclusion that the rate is below the critical rate; finding one usually leads the auditor to investigate rather than continue sampling.

</MultipleChoice>

### Sizing a Discovery Sample {/* #sizing-a-discovery-sample */}

A discovery sample is sized from two judgments: the confidence level and the **critical rate**, the lowest rate of deviation the auditor wants to be nearly sure of catching. Because no deviations are expected, the size is simply the attribute sample size for zero expected deviations, with the critical rate in the place of the tolerable rate. Published tables give the sizes:

| Critical rate | 90% confidence | 95% confidence |
|---|---:|---:|
| 5% | 45 | 59 |
| 3% | 76 | 99 |
| 2% | 114 | 149 |

The lower the critical rate and the higher the confidence, the larger the sample. As with other attribute samples, the size of a large population has little effect.

**Example.** To test whether any of Grizzly Industries' wire transfers lacked authorization, the auditor chooses 95% confidence and a critical rate of 2%, so it examines 149 randomly selected transfers. If unauthorized transfers made up 2% or more of the population, a sample of 149 would contain at least one of them with 95% probability. If the sample contains none, the auditor concludes, with 95% confidence, that the rate is below 2%.

```drawing
# The chance of catching at least one
text: If 2% of the wire transfers are unauthorized, the chance that a sample holds at least one of them rises quickly at first and then levels off. It reaches 90% at 114 transfers and 95% at 149.
chart h=520 x=0..200 y=0..100:25 % left=130 xt="0 0, 50 50, 100 100, 150 150, 200 200"
- line green 0,0.0 6,11.4 12,21.5 18,30.5 24,38.4 30,45.5 36,51.7 42,57.2 48,62.1 54,66.4 60,70.2 70,75.7 80,80.1 90,83.8 100,86.7 110,89.2 120,91.1 130,92.8 140,94.1 150,95.2 160,96.1 170,96.8 180,97.4 190,97.8 200,98.2
- dot dark 114,90.0 at=92,68 ;; 114 for 90%
- dot dark 149,95.1 at=142,84 ;; 149 for 95%
small Transfers tested, if 2% of all of them are unauthorized
```

<MultipleChoice id="MCQ-AUD-00632">

The auditor of Panda Industries uses discovery sampling to find out whether any of Year 2's 9,000 vendor payments went to vendors not on Panda's approved list. Management believes that such payments, if there are any, are well under 2% of the total. The auditor sets the critical rate at 3% and will accept a 5% risk of failing to find such a payment if they occur at that rate or above. The table of discovery sample sizes shows:

| Critical rate | 90% confidence | 95% confidence |
|---|---:|---:|
| 5% | 45 | 59 |
| 3% | 76 | 99 |
| 2% | 114 | 149 |

How many payments should the auditor examine?

- 59
  > This uses the 5% risk as the critical rate. The risk sets the confidence level at 95%; the critical rate is 3%.
- 76
  > This is the 90% confidence column. A 5% risk of failing to find a deviation means 95% confidence.
- [o] 99
  > At 95% confidence and a 3% critical rate, the table calls for 99 payments.
- 149
  > This uses management's estimate of 2% as the critical rate. The critical rate is the auditor's own judgment, here 3%.

Discovery sample size depends on the confidence level and the critical rate. A 5% risk of failing to find a deviation means 95% confidence, and the auditor's critical rate is 3%, so the table calls for 99 payments. If payments to unapproved vendors made up 3% or more of the 9,000, a random sample of 99 would contain at least one with 95% probability. Management's estimate does not set the critical rate, and the number of payments has little effect on the sample size.

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00633">

The auditor of Cub Entertainment plans to rely on four controls over cash receipts. For which control would the auditor most likely rely on observation and inquiry rather than an attribute sample of documents?

- [o] Separating the handling of cash from its recording
  > Segregation of duties leaves no documentary trail of performance, so the auditor tests it by observing who handles cash and who records it, and by inquiry.
- A supervisor's initials on each day's deposit summary
  > Initials on each deposit summary are documentary evidence of performance, so an attribute sample can estimate how often the review was skipped.
- A clerk's match of each remittance advice to the deposit
  > A documented match performed on each remittance can be sampled, because each match either was or was not performed.
- The controller's signature on each monthly bank reconciliation
  > A signed monthly reconciliation leaves evidence of performance that the auditor can examine for a sample of months.

Attribute sampling suits controls that leave documentary evidence of performance on each item. Segregation of duties leaves none: no document shows that the person who records receipts never handled the cash. The auditor therefore tests it by observation and inquiry, and by considering whether the same person can both receive and record cash. Each of the other controls leaves a signature, initials, or a documented match that the auditor can examine for a sample of items.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00634">

At Panda Industries, a billing clerk matches each prenumbered shipping document to a sales invoice and initials it, so that every shipment is billed. The auditor plans to rely on this control for Year 2 and to test it with an attribute sample. From which population should the auditor select the sample?

- Sales invoices recorded in the sales journal
  > Invoices were already billed. Starting from them cannot reveal a shipment that was never invoiced, which is the failure the control is meant to catch.
- Customer balances on the year-end aging
  > Year-end balances are a population for a substantive test of receivables, not for a control performed on each shipment during the year.
- [o] Shipping documents issued during the year
  > The control is performed on each shipping document, so the population is every shipping document issued during the period of reliance, and the sampling unit is one document.
- Cash receipts recorded during the year
  > Cash receipts relate to collections, not billing. A shipment that was never billed would never produce a receipt to select.

The population for a test of controls is every item subject to the control during the period of reliance, and the sampling unit should match the way the control operates. Panda's clerk matches each shipping document to an invoice so that every shipment is billed, so the auditor samples shipping documents from all of Year 2 and checks each for the clerk's match and initials. Sampling invoices would point in the wrong direction: a shipment that was never billed has no invoice to select.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00635">

The auditor of Honey Entertainment is planning a test of the review of employee expense reports. Last year's test of the same review, which has not changed, found a deviation rate of 6%, and the auditor expects a similar rate this year. The planned reliance calls for a tolerable deviation rate of 5%. What should the auditor do?

- Test a larger sample to offset the high expected rate
  > A larger sample cannot help when the expected rate is at or above the tolerable rate. The upper deviation rate can be expected to exceed the tolerable rate however many items are tested.
- Raise the tolerable rate to 7% so the test can support reliance
  > The tolerable rate follows from the planned reliance, not from the expected results. Raising it just to let the test pass would leave the auditor relying on the control more than the evidence supports.
- Use discovery sampling, since deviations are expected
  > Discovery sampling is for deviations expected to be near zero, where even one would be significant. It does not fit a control expected to fail 6% of the time.
- [o] Assess control risk at the maximum and not test it
  > When the expected rate is at or above the tolerable rate, the test cannot support reliance, so the auditor assesses control risk at the maximum, skips the test, and relies on substantive procedures.

Sample size grows as the expected deviation rate approaches the tolerable rate, and when the expected rate is at or above the tolerable rate, no sample can support reliance: the upper deviation rate would be expected to exceed the tolerable rate. The auditor therefore assesses control risk at the maximum for the related assertions, does not perform the test, and designs substantive procedures that do not depend on the review. It may also look for other controls that address the same risk.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00636">

The auditor of Polar Inc. planned to rely on the three-way match performed before each payment, which would have allowed a smaller substantive sample of accounts payable. The test of the control gives an upper deviation rate of 9%, above the 5% tolerable rate. How should the auditor change the planned substantive sample of accounts payable?

- Smaller, because the control failures have already been found
  > Finding deviations shows that the control did not work; it does not find the misstatements the control was meant to prevent. Substantive procedures still have to find those.
- [o] Larger, because the acceptable detection risk is now lower
  > With the control unreliable, control risk is assessed higher, so the auditor can accept less detection risk. A lower acceptable risk of incorrect acceptance calls for a larger substantive sample.
- Unchanged, because tests of controls and details are independent
  > The two tests are linked through the audit risk model. Reliance on the control is what allowed the smaller substantive sample, so losing it changes the plan.
- Larger, because each deviation is added to the misstatements
  > A deviation means the control was not performed, not that an amount is wrong. The sample grows because the assessed risk is higher, not because deviations count as misstatements.

Reliance on the three-way match was what allowed a smaller substantive sample. With an upper deviation rate of 9% against a 5% tolerable rate, the auditor cannot rely on the control, so it assesses control risk higher and expands its substantive procedures. A higher risk of material misstatement leaves less room for detection risk, so the auditor accepts a lower risk of incorrect acceptance in its substantive tests, which calls for a larger sample. The deviations themselves are evaluated as a control deficiency, not added to the misstatements.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00637">

The auditor of Kodiak Partners uses discovery sampling to test whether any of Year 2's wire transfers lacked authorization. It plans to examine 99 transfers, a sample sized for 95% confidence and a 3% critical rate. The 40th transfer examined lacks authorization and was sent to an account in the name of the assistant treasurer's brother. What should the auditor do?

- [o] Stop sampling and investigate it as possible fraud
  > In discovery sampling, one deviation rules out the planned conclusion, and a transfer to a relative's account suggests fraud. The auditor investigates it directly and reconsiders its risk assessment.
- Finish the sample and conclude the rate is below 3%
  > One deviation in 99 is a sample rate of about 1%, but discovery sampling supports a conclusion that the rate is below the critical rate only when the sample contains no deviations.
- Replace the transfer with another and continue sampling
  > Replacement is only for items never subject to the control, such as a voided transfer. This transfer was sent without authorization.
- Rely on the control, since one deviation is an isolated error
  > A single deviation that suggests fraud matters because of its nature, not its frequency. It calls for investigation, not reliance.

Discovery sampling is designed to find at least one deviation if deviations occur at or above the critical rate. Finding none would support a conclusion, at 95% confidence, that the rate is below 3%; finding one rules that conclusion out, and the auditor typically stops sampling and investigates the deviation. Here the deviation's nature also points to possible fraud: an unauthorized transfer to an account linked to the assistant treasurer. The auditor investigates it, considers its effect on the assessed risks of material misstatement due to fraud, and does not rely on the control as planned.

</MultipleChoice>
