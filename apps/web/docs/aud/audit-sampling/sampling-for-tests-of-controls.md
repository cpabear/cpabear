---
uid: aud-sampling-for-tests-of-controls
description: "Attribute sampling: tolerable and expected deviation rates, sample size, and the upper deviation limit. Free AUD chapter with practice questions."
---

# Sampling for Tests of Controls

<Picture name="filing-pile" />

When the auditor plans to rely on a control to reduce substantive testing, the auditor needs evidence that the control actually worked throughout the period. Attribute sampling provides that evidence by estimating how often the control failed. This chapter walks through the process in the order the auditor performs it: defining what a deviation is and what population to sample, deciding how many items to test, evaluating the results, and responding when the control does not hold up. It ends with discovery sampling, a variation used when even one deviation matters.

---

## How Attribute Sampling Works {/* #how-attribute-sampling-works */}

Each item in an attribute sample is evaluated on a **yes/no basis**: either the control was performed as prescribed, or it was not. The auditor cares about the **rate** of deviations, not the dollar amount of any misstatement that resulted. That is why attribute sampling is the method for tests of controls, while variables sampling is the method for tests of details.

<Picture name="checklist" />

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

The auditor of Grizzly Industries plans to rely on four controls over sales. The auditor has tested Grizzly's IT general controls and found them effective. For which of the following controls would the auditor most likely test one or a few instances rather than an attribute sample?

- A supervisor's approval of each credit memo over \$500
  > A manual approval depends on the person performing it each time, so the auditor needs a sample to estimate how often it was skipped.
- A clerk's match of each invoice to its shipping document
  > A manual comparison can be performed carefully on one day and skipped on another, so it calls for an attribute sample.
- The controller's monthly review of sales by region
  > A manual review performed each month is tested with a sample of months, because its performance can vary from one month to the next.
- [o] A system edit rejecting sales over a credit limit
  > An automated control performs the same way every time, so with effective IT general controls the auditor usually tests one or a few instances rather than a sample.

Attribute sampling suits manual controls that leave evidence of performance and may be performed inconsistently. An automated control, such as a system edit that rejects a sale over the customer's credit limit, performs the same way each time it runs. When the IT general controls that protect it, such as controls over program changes, are effective, the auditor usually tests one or a few instances and relies on those IT general controls for the rest of the period.

```drawing
id: FIG-AUD-00475
# The system does the same thing every time
text: Questions in order. Does the system perform it, without a person? If no: Take an attribute sample. Are the IT general controls effective? If no: One instance proves little. At the end: Test one or a few instances.
fork
- Does the system perform it, without a person? | No > Take an attribute sample
- Are the IT general controls effective? | No > One instance proves little
- (end) Test one or a few instances
```

</MultipleChoice>

### Testing Several Attributes With One Sample {/* #testing-several-attributes-with-one-sample */}

<Picture name="folder-tower" />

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

```drawing
id: FIG-AUD-00476
# The voucher that lacks both counts once in each column
text: A table. Lacks this one only, Approval: 1; Receiving report: 2. Lacks both, Approval: 1; Receiving report: 1. Deviations, Approval: 2; Receiving report: 3. Rate, out of 60, Approval: 3.3%; Receiving report: 5.0%.
table | Approval | Receiving report
- Lacks this one only | 1 | 2
- Lacks both | 1 | 1
- Deviations | 2 | 3
- (total) Rate, out of 60 | __3.3%__ | 5.0%
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00621">

The auditor will test one sample of Grizzly Industries' sales invoices for three attributes. At 95% confidence, credit approval requires 29 invoices, the shipping document 59, and the price check 93. What is the smallest sample that supports all three tests as planned?

- 29
  > This is enough for credit approval only. The shipping document and the price check need more items to give the planned assurance.
- 61
  > This averages the three sizes (181 ÷ 3 = 60.3, rounded up). The price check would then be tested with fewer items than the 93 it requires.
- [o] 93
  > A sample of 93 meets the largest requirement, and each invoice is examined for all three attributes, so it also covers the two attributes that need fewer items.
- 181
  > This adds the three sizes, as if each attribute needed its own invoices. One sample serves all three, because each invoice is examined for every attribute.

When one sample serves several attributes, the size each attribute requires is determined separately, from its own tolerable and expected deviation rates. A single sample serves them all only if it is as large as the largest requirement, here 93 invoices for the price check. The other two attributes are then tested with more items than they strictly need, which costs little because the invoices are already pulled.

```drawing
id: FIG-AUD-00477
# The sample has to cover the largest need
text: Columns. Credit approval: 29. Shipping document: 59. Price check: 93.
columns h=340
- Credit // approval | 29
- Shipping // document | 59
- green Price // check | 93
```

</MultipleChoice>

---

## Defining the Population and Sampling Unit {/* #defining-the-population-and-sampling-unit */}

<Picture name="aud/9.2/owen" />

The population must include **every item that was subject to the control** during the period the auditor intends to rely on it. If the auditor tests Polar Inc.'s purchase order approval control using only January through September purchase orders, the results say nothing about October through December. The auditor must either extend testing to the remaining months or perform other procedures to cover them.

The **sampling unit** is the individual item the auditor selects and examines. It should match the way the control operates.

| Control being tested | Population | Sampling unit |
|---|---|---|
| Approval of purchase orders at Bear Co. | All purchase orders issued during the year | Individual purchase order |
| Three-way match before payment at Kodiak Partners | All cash disbursements during the year | Individual disbursement (check or EFT) |
| Daily review of cash receipts reconciliation at Grizzly Industries | All business days during the year | One day's reconciliation |

A few practical rules follow from the definition of a deviation. If a selected document has been properly voided, the auditor replaces it with another item, because a voided purchase order was never subject to the control. If a selected document cannot be found, the auditor treats it as a **deviation**, because there is no evidence the control was performed.

```drawing
id: FIG-AUD-00231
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

```drawing
id: FIG-AUD-00478
# A voided voucher is replaced, and a missing one counts
text: Questions in order. Was it properly voided before use? If yes: Two vouchers: replace them. Can the auditor find it? If no: One voucher: a deviation. At the end: Check it for the approval.
fork
- Was it properly voided before use? | Yes > Two vouchers: replace them
- Can the auditor find it? | No > One voucher: __a deviation__
- (end) Check it for the approval
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00623">

In October, the auditor of Polar Inc. tests 60 purchase orders issued January through September and finds no deviations from the required approval. What must the auditor do to rely on the approval control for all of Year 2?

- [o] Obtain evidence about the control for October to December
  > The sample says nothing about the last three months. The auditor extends testing to those months or performs other procedures to cover them.
- Rely on the control for the full year without further testing
  > Nine months of results do not cover the period of reliance. The population must include every item subject to the control while the auditor relies on it.
- Project the January to September results to the whole year
  > A sample represents only the population it was drawn from. October to December purchase orders had no chance of selection, so the results cannot be projected to them.
- Treat the October to December purchase orders as deviations
  > A selected document that cannot be found is treated as a deviation, but these orders are not missing. They simply were not part of the population tested.

The population for a test of controls must include every item subject to the control during the period the auditor intends to rely on it. A sample drawn from January through September supports a conclusion about those nine months only. To rely on the control for the full year, the auditor either extends testing to October through December or performs other procedures that cover those months.

```drawing
id: FIG-AUD-00479
# The test stops three months short
text: A timeline. January 1. September 30. December 31. A period: 60 orders tested. A period: No evidence.
timeline 0..12
- year gray 0..12 Year 2
- 0 January 1
- 9 September 30
- 12 December 31
- span green 0..9 60 orders tested
- span gray 9..12 __=yellow No evidence__
```

</MultipleChoice>

### When the Control Changes During the Period {/* #when-the-control-changes-during-the-period */}

The population is defined by the control, not just by the transactions it covers. If the entity replaces one control with a substantially different one partway through the year, the auditor considers each control separately: each version is its own population, covering the part of the period it operated, and the auditor needs evidence about each one for the part of the period it plans to rely on it. Lumping the two together would let results from one control stand in for a different control.

<Picture name="servers" />

The method can differ too. A manual control is tested with an attribute sample drawn from the items it covered. An automated control that replaced it can usually be tested with one or a few instances, supported by effective IT general controls for the months it ran.

**Example.** Through April, Bear Co.'s purchasing manager approved each purchase order by signing it. On May 1, Bear moved approvals into its purchasing system, which blocks any order that a manager has not approved electronically. To rely on approval for the whole year, the auditor samples the signed purchase orders from January through April and separately tests the system's approval workflow, together with Bear's IT general controls, for May through December.

```drawing
id: FIG-AUD-00232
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

After June 30, Year 2, an automated approval workflow with effective IT general controls replaced a supervisor's signature on Kodiak Partners' disbursement vouchers. The auditor plans to rely on approval for all of Year 2. How should the auditor obtain evidence about it?

- Sample all of Year 2's disbursements as a single population
  > The signature and the workflow are substantially different controls. Results for one cannot stand in for the other, so each is tested as its own population.
- Test only the new workflow, since it operated at year-end
  > Testing the workflow covers only July to December. To rely on approval for the whole year, the auditor also needs evidence about the signature control for January to June.
- Sample January to June only, since automated controls need no testing
  > An automated control still needs testing, though usually only one or a few instances, supported by effective IT general controls.
- [o] Sample January to June, and test the new workflow separately
  > Each version of the control is tested for the part of the year it operated: an attribute sample of the signed vouchers, and a test of one or a few instances of the workflow.

When substantially different controls operate at different times during the period, the auditor considers each separately. The signed approvals from January through June form one population, tested with an attribute sample. The automated workflow, which ran from July through December, is tested separately; because it performs the same way every time and Kodiak's IT general controls are effective, one or a few instances usually suffice. Together the two tests cover the whole period of reliance.

```drawing
id: FIG-AUD-00480
# Two controls in one year need two tests
text: A timeline. January 1. June 30: The workflow replaces the signature. December 31. A period: Signatures: a sample. A period: Workflow: one or a few tests.
timeline 0..12
- year gray 0..12 Year 2
- 0 January 1
- 6 June 30 ;; The workflow replaces the signature
- 12 December 31
- span gray 0..6 Signatures: a sample
- span green 6..12 Workflow: one or a few tests
```

</MultipleChoice>

---

## Determining the Sample Size {/* #determining-the-sample-size */}

### Tolerable Deviation Rate {/* #tolerable-deviation-rate */}

The **tolerable deviation rate** is the highest rate of deviation the auditor can accept and still rely on the control at the planned level. The auditor sets it before selecting the sample, based on how much reliance the auditor plans to place on the control. The more the auditor wants to rely on a control (and the more substantive testing that reliance will replace), the lower the tolerable rate and the larger the sample. If the auditor plans no reliance at all, the control is not tested.

<MultipleChoice id="MCQ-AUD-00625">

The auditor of Bear Co. plans heavy reliance on the three-way match before payment (Control 1) and moderate reliance on the review of monthly sales reports (Control 2). Compared with Control 2, what tolerable deviation rate and sample size does Control 1 call for, respectively?

- Higher; larger
  > Heavier reliance calls for a lower tolerable rate, not a higher one. A higher tolerable rate would also mean a smaller sample, not a larger one.
- Higher; smaller
  > This reverses the link between reliance and the tolerable rate. The more the auditor relies on a control, the less deviation it can tolerate.
- [o] Lower; larger
  > Heavier reliance means a lower tolerable deviation rate, and a lower tolerable rate requires a larger sample.
- Lower; smaller
  > The tolerable rate is right, but a lower tolerable rate requires a larger sample, because the auditor must show that the true rate is below a tighter limit.

The tolerable deviation rate is the highest rate of deviation the auditor can accept and still rely on the control at the planned level. The more the auditor relies on a control, and the more substantive testing that reliance replaces, the lower the tolerable rate, and the tolerable rate moves opposite to sample size. Control 1 therefore gets a lower tolerable rate and a larger sample than Control 2. A control the auditor does not plan to rely on at all is not tested.

```drawing
id: FIG-AUD-00481
# More reliance leaves less room for deviations
text: A table. Planned reliance, Control 1: Heavy; Control 2: Moderate. Tolerable deviation rate, Control 1: Lower; Control 2: Higher. Sample size, Control 1: Larger; Control 2: Smaller.
table | Control 1 | Control 2
- Planned reliance | Heavy | Moderate
- Tolerable deviation rate | __Lower__ | Higher
- (total) Sample size | __Larger__ | Smaller
```

</MultipleChoice>

### Factors That Drive Sample Size {/* #factors-that-drive-sample-size */}

| Factor | Effect on sample size |
|---|---|
| **Confidence level** (1 minus the risk of assessing control risk too low) | Higher confidence, larger sample |
| **Tolerable deviation rate** | Lower tolerable rate, larger sample |
| **Expected population deviation rate** | Higher expected rate, larger sample |
| **Population size** | Little effect, except for very small populations |

Confidence level and the expected deviation rate move in the **same direction** as sample size. The tolerable deviation rate moves in the **opposite direction**. If the auditor expects the deviation rate to be at or above the tolerable rate, the test cannot support reliance, so the auditor assesses control risk at the maximum and does not perform it.

<Picture name="notes" />

To see the size of the effect, consider a sample planned at 95% confidence with no deviations expected. A tolerable rate of 5% requires 59 items. Doubling the tolerable rate to 10% cuts the sample to 29 items. The expected rate pushes the other way: keeping the 5% tolerable rate, an expected rate of 1% raises the sample to 93 items, and an expected rate of 2% raises it to 181. These sizes come from published sampling tables, so you do not need to memorize them; what you need to know is which way each factor moves the sample size.

```drawing
id: FIG-AUD-00233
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
id: FIG-AUD-00234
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

```drawing
id: FIG-AUD-00482
# Only a higher tolerable rate makes the sample smaller
text: A table. Confidence level, From: 90%; To: 95%; Sample: Larger. Expected rate, From: 1%; To: 2%; Sample: Larger. Population, From: 5,000; To: 50,000; Sample: About the same. Tolerable rate, From: 5%; To: 8%; Sample: Smaller.
table Change | From | To | Sample
- Confidence level | 90% | 95% | Larger
- Expected rate | 1% | 2% | Larger
- Population | 5,000 | 50,000 | About the same
- (total) Tolerable rate | 5% | 8% | __Smaller__
```

</MultipleChoice>

### Why the Size of the Population Hardly Matters {/* #why-the-size-of-the-population-hardly-matters */}

<Picture name="two-pots" />

It feels as if a company with more invoices should need a larger sample. For a test of controls, AICPA auditing standards (GAAS) list the number of items in the population as a factor only "if the population is very small," and the reason is in how a sample works. Suppose that 5% of a company's invoices lack approval. Whether it has 1,000 invoices or 1,000,000, each one that the auditor picks has about a 5% chance of being one of them. So a sample of a given size is about as likely to catch a problem in either population.

These are the smallest samples that have a 95% chance of catching at least one deviation when 5% of the items are deviations. We worked them out from the exact odds:

| Items in the population | Sample size |
|--:|--:|
| 100 | 45 |
| 200 | 51 |
| 500 | 56 |
| 1,000 | 57 |
| 5,000 | 59 |
| 50,000 | 59 |

```drawing
id: FIG-AUD-00235
# Ten times the invoices, and the same sample
text: The smallest sample with a 95% chance of catching a deviation when 5% of the items are deviations. 45 out of 100 items, 56 out of 500, 59 out of 5,000, and 59 out of 50,000.
slide: aud/9.7/crowd
columns h=380
- 100 // invoices | 45
- 500 // invoices | 56
- 5,000 // invoices | 59
- 50,000 // invoices | 59
```

Below a few hundred items, the sample shrinks a little, because each item tested leaves noticeably fewer untested. Even then, the auditor of 100 items still needs 45 of them, about three quarters of the 59 that it would test out of 50,000. That is also why a fixed percentage, such as "test 10% of the invoices," is a poor rule: it gives 10 items out of 100, which is far too few, and 5,000 out of 50,000, which is far too many.

A federal audit in California shows it at full scale. In December 2018 the inspector general of the Department of Health and Human Services [reported on 7,072,052 people](https://oig.hhs.gov/documents/audit/9474/A-09-17-02002-Complete%20Report.pdf) for whom California's Medicaid program had paid \$11.3 billion in six months. The auditors wanted to know whether these people qualified, and they checked 125 of them, in four groups:

| Paid for each person | People | Tested |
|---|--:|--:|
| Under \$1,550 | 5,504,647 | 60 |
| \$1,550 to under \$9,200 | 1,453,603 | 30 |
| \$9,200 to under \$1,000,000 | 113,797 | 30 |
| \$1,000,000 or more | 5 | 5 |
| Total | 7,072,052 | 125 |

<Picture name="hospital" />

The second group is almost 13 times the size of the third, and both got 30. The same office [tested 240 claims at one hospital](https://oig.hhs.gov/documents/audit/7190/A-04-16-04049-Complete%20Report.pdf) in Charlotte, North Carolina, out of only 3,088. The two audits asked different questions, and the reports do not explain their sample sizes, so the comparison is ours, but it shows that the larger population did not get the larger sample. A small sample has a price, though. The auditors estimated that California had paid \$959 million for people who did not qualify, with a 90% range from \$545 million to \$1,627 million. Testing more people would narrow that range. The 7 million hardly affect it.

<MultipleChoice id="MCQ-AUD-01956">

For its planned confidence and deviation rates, Grizzly Industries' auditor finds a sample size of 59 in a table for large populations, but tests 10% of each population instead. What does this give for a control performed 200 times a year and one performed 60,000 times, respectively?

- [o] Too few items; too many items
  > The 20 items tested for the first control are far short of the roughly 50 that so small a population still needs. The 6,000 tested for the second are about 100 times what is needed.
- Too few items; about the right number
  > The first part is right, but the second takes a larger population to need a sample that grows with it. A sample of 59 serves 60,000 items as well as it serves 5,000.
- About the right number; too many items
  > The second part is right, but the first takes the sample to shrink in step with the population. For 200 items, the sample is only a little smaller than 59.
- Too many items; too few items
  > This reverses the two effects. A fixed percentage gives the least evidence where the population is small and the most work where it is large.

How much a random sample can show depends mainly on how many items are tested, not on what share of the population they are. For a large population, the size of the population has almost no effect, so 59 items are enough for 60,000. In a population of a few hundred, each item tested leaves noticeably fewer untested, so the sample can be somewhat smaller, but nowhere near in proportion. Testing 10% gives 20 and 6,000 items: too few for the first control, and far too many for the second.

```drawing
id: FIG-AUD-00483
# The same share is too few here and too many there
text: A table. 200 times a year, 10% gives: 20; What it takes: Somewhat under 59. 60,000 times a year, 10% gives: 6,000; What it takes: 59.
table Performed | 10% gives | What it takes
- 200 times a year | __=yellow 20__ | Somewhat under 59
- 60,000 times a year | __=yellow 6,000__ | 59
```

</MultipleChoice>

### The Same Factors in a Test of Details {/* #the-same-factors-in-a-test-of-details */}

A test of controls measures a rate and a test of details measures dollars, but the auditor sizes both samples with the same three judgments:

| Judgment | Test of controls | Test of details |
|---|---|---|
| How much can the auditor accept? | Tolerable deviation rate | Tolerable misstatement |
| How much does it expect to find? | Expected deviation rate | Expected misstatement |
| What risk of being wrong does it accept? | Risk of overreliance (assessing control risk too low) | Risk of incorrect acceptance |

Each one moves both samples the same way. Take Cub Entertainment, whose receivables of \$2,000,000 have a tolerable misstatement of \$100,000, or 5% of the balance. The auditor also tests a control over billing, with a tolerable deviation rate of 5%. The sizes for the control come from attribute sampling tables, and those for the balance from the formula for probability-proportional-to-size (PPS) sampling, [worked out in the next chapter](./sampling-for-substantive-tests.md#how-much-each-factor-moves-the-size):

| Judgments | Control: items | Balance: items |
|---|--:|--:|
| Tolerate 5% (\$100,000), expect none, 95% confidence | 59 | 60 |
| Tolerate 10% (\$200,000) | 29 | 30 |
| Tolerate 2% (\$40,000) | 149 | 150 |
| Expect 1% (\$20,000) | 93 | 89 |
| Expect 2% (\$40,000) | 181 | 167 |
| 90% confidence | 45 | 47 |

The two columns are so close because PPS sampling borrows the mathematics of attribute sampling and applies it to dollars.

```drawing
id: FIG-AUD-00236
# The same change moves both samples the same way
text: Sample sizes at Cub Entertainment for the control and for the balance. At the start, 59 items and 60. If the auditor accepts only 2%, 149 and 150. If it expects 2%, 181 and 167. If it is only 90% sure, 45 and 47.
slide: aud/9.7/tol
columns h=400
- (legend) gray The control
- (legend) green The balance
- At the start | 59 | 60
- Accept 2%, // not 5% | 149 | 150
- Expect 2%, // not 0% | 181 | 167
- 90% sure, // not 95% | 45 | 47
```

<Picture name="dominoes" />

The two tests are also linked. If the control fails, the auditor assesses a higher risk of material misstatement, accepts a lower risk of incorrect acceptance, and takes a larger sample of the balance. The nonstatistical formula shows how much is at stake. Cub's \$2,000,000 ÷ \$100,000 is 20. With an assurance factor of 1.0, when the risk of material misstatement and the risk that other substantive procedures will miss one are both low, the sample is 20 balances. With a factor of 3.0, when both are at the maximum, it is 60.

A test of details has two factors that a test of controls does not. In classical variables sampling, **variability** matters: the more the items differ from each other in amount, the larger the sample. And **stratification**, sorting the items into groups that are alike, makes the sample smaller.

<MultipleChoice id="MCQ-AUD-01957">

In sizing a sample to test Panda Industries' credit approvals, the auditor sets an acceptable risk of overreliance (assessing control risk too low). Which of the following plays the same part when the auditor sizes a sample for a test of details of receivables?

- Expected misstatement in receivables
  > This is the counterpart of the expected deviation rate: how much error the auditor thinks it will find.
- Tolerable misstatement for receivables
  > This is the counterpart of the tolerable deviation rate: how much error the auditor can accept.
- Risk of incorrect rejection
  > This is the counterpart of the risk of underreliance (assessing control risk too high). Both threaten the audit's efficiency, not its effectiveness.
- [o] Risk of incorrect acceptance
  > Each is the risk that the sample makes things look better than they are, and in each case a lower acceptable risk means a larger sample.

Both kinds of test are sized with the same three judgments: how much error the auditor can accept, how much it expects to find, and what risk of being wrong it accepts. In a test of controls, they are the tolerable deviation rate, the expected deviation rate, and the risk of overreliance. In a test of details, they are tolerable misstatement, expected misstatement, and the risk of incorrect acceptance. The risk of overreliance is relying on a control that does not work, and the risk of incorrect acceptance is accepting a balance that is materially misstated.

```drawing
id: FIG-AUD-00484
# The same three judgments, under two sets of names
text: A table. Error it can accept, Test of controls: Tolerable deviation rate; Test of details: Tolerable misstatement. Error it expects, Test of controls: Expected deviation rate; Test of details: Expected misstatement. Risk of trusting wrongly, Test of controls: Risk of overreliance; Test of details: Risk of incorrect acceptance.
table | Test of controls | Test of details
- Error it can accept | Tolerable deviation rate | Tolerable misstatement
- Error it expects | Expected deviation rate | Expected misstatement
- Risk of trusting wrongly | Risk of overreliance | __Risk of incorrect acceptance__
[phone]
table Test of controls | Test of details
- Tolerable deviation rate | Tolerable misstatement
- Expected deviation rate | Expected misstatement
- Risk of overreliance | __Risk of incorrect acceptance__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01958">

The auditor of Kodiak Corp. plans an attribute sample of payment vouchers to test their approval and a mean-per-unit sample of inventory to test its cost. Which of the following affects the size of the inventory sample but not the size of the voucher sample?

- How much error the auditor expects to find
  > This affects both: expected misstatement for the inventory, and the expected deviation rate for the vouchers. More expected error means a larger sample in each.
- [o] How much the items differ in amount
  > In classical variables sampling, a more varied population needs a larger sample. An attribute test asks only whether each voucher was approved, so the amounts do not matter.
- How much error the auditor can accept
  > This affects both: tolerable misstatement for the inventory, and the tolerable deviation rate for the vouchers. The less the auditor can accept, the larger each sample.
- How sure the auditor wants to be of the result
  > This affects both. Higher confidence, which is a lower risk of incorrect acceptance or of overreliance, takes a larger sample of either kind.

A test of controls and a test of details share three factors: the error the auditor can accept, the error it expects, and the risk it accepts. Variability belongs to classical variables sampling alone. Mean-per-unit estimation projects an average cost, and an average from items that range widely in cost is less certain, so it takes more of them. An attribute sample records only yes or no for each voucher, so a \$50 voucher and a \$50,000 voucher count the same. Sorting the inventory into groups of similar cost would reduce the variability, and the sample with it.

```drawing
id: FIG-AUD-00485
# Amounts matter only where the sample projects an amount
text: A table. Error the auditor can accept, Vouchers: Yes; Inventory: Yes. Error the auditor expects, Vouchers: Yes; Inventory: Yes. How sure the auditor wants to be, Vouchers: Yes; Inventory: Yes. How much the items differ, Vouchers: No; Inventory: Yes.
table What sets the size | Vouchers | Inventory
- Error the auditor can accept | Yes | Yes
- Error the auditor expects | Yes | Yes
- How sure the auditor wants to be | Yes | Yes
- How much the items differ | No | __Yes__
```

</MultipleChoice>

### Finding the Factor Behind a Fact {/* #finding-the-factor-behind-a-fact */}

An exam question rarely names the factor. It gives a fact about the client or the plan, and the candidate has to see which judgment the fact changes. Ask what it does to the amount the auditor can accept, the amount it expects, or the risk it is willing to take:

| Fact | What it changes | Sample |
|---|---|---|
| The auditor wants to rely more on a control | Lower tolerable deviation rate | Larger |
| Performance materiality is reduced, and tolerable misstatement with it | Lower tolerable misstatement | Larger |
| Last year's audit found many pricing errors | Higher expected misstatement | Larger |
| Controls over billing turn out to be weak | Lower acceptable risk of incorrect acceptance | Larger |
| A precise analytical procedure covers the same assertion | Higher acceptable risk of incorrect acceptance | Smaller |
| The auditor sorts balances into groups of similar size | Less variability in each group | Smaller |
| The company sends twice as many invoices as last year, for the same total | Only the number of items | About the same |

Two traps come up often. The first is the confidence level and the risk, which are two ways to say one thing: raising the acceptable risk from 5% to 10% lowers the confidence from 95% to 90%, so the sample gets smaller.

```drawing
id: FIG-AUD-00237
# Risk is the other side of confidence
text: 95% confidence leaves a 5% risk. 90% confidence leaves a 10% risk. The auditor who accepts more risk tests fewer items.
slide: aud/9.7/sure/2
stack max=100 95% confident
- green 95 95% ;; Confidence
- gray 5 5% ;; Risk
stack max=100 90% confident
- green 90 90% ;; Confidence
- gray 10 10% ;; Risk
```

The second is growth. If the client's receivables double in dollars and tolerable misstatement stays the same, the test of details needs a larger sample, because the same tolerable amount is now a smaller share of the balance. If only the number of customers doubles, it does not.

<MultipleChoice id="MCQ-AUD-01959">

The auditor of Cub Entertainment is setting the size of a sample of receivables to be confirmed for existence. Which of the following facts, taken alone, would most likely allow a smaller sample than last year's?

- Performance materiality was lowered after Cub's profit fell
  > Tolerable misstatement is set at or below performance materiality, so it comes down too. A smaller tolerable misstatement means a larger sample.
- The sample confirmed last year contained several misstatements
  > Past misstatements raise the misstatement the auditor expects this year, which means a larger sample.
- Tests of controls over billing found many deviations
  > Weak controls raise the assessed risk of material misstatement, so the auditor accepts a lower risk of incorrect acceptance. That means a larger sample.
- [o] The auditor will also test cash collected after year-end
  > Cash that customers pay after year-end is evidence that their balances existed. With other evidence for the same assertion, the auditor can accept a higher risk of incorrect acceptance and test a smaller sample.

Each fact works through one judgment. Lower performance materiality brings tolerable misstatement down. Misstatements found last year raise expected misstatement. Weak controls lower the acceptable risk of incorrect acceptance. All three enlarge the sample. A second substantive procedure for the same assertion works the other way: it shares the work of detecting a misstatement, so the auditor can accept a higher risk of incorrect acceptance in this sample, which is a lower confidence level.

```drawing
id: FIG-AUD-00486
# Other evidence for the same assertion shares the work
text: A table. Lower performance materiality, What it changes: Tolerable misstatement falls; Sample: Larger. Misstatements last year, What it changes: Expected misstatement rises; Sample: Larger. Weak billing controls, What it changes: Acceptable risk falls; Sample: Larger. Cash collections tested too, What it changes: Acceptable risk rises; Sample: Smaller.
table The fact | What it changes | Sample
- Lower performance materiality | Tolerable misstatement falls | Larger
- Misstatements last year | Expected misstatement rises | Larger
- Weak billing controls | Acceptable risk falls | Larger
- Cash collections tested too | Acceptable risk rises | __Smaller__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01960">

Polar Inc.'s receivables doubled in dollars this year, and its payment vouchers doubled to 80,000. The auditor changes none of its tolerable amounts or confidence levels and still expects no errors. How will the PPS sample of receivables and the attribute sample of vouchers change in size, respectively?

- Doubles; doubles
  > The receivables sample doubles, but 80,000 vouchers need about the same sample as 40,000. The number of items has little effect on the sample of a large population.
- Little change; doubles
  > This reverses the two. The recorded amount enters the PPS formula, while the number of vouchers barely affects an attribute sample.
- [o] Doubles; little change
  > The same tolerable misstatement is now half as large a share of the receivables, so twice as many items are needed. The number of vouchers barely matters.
- Little change; little change
  > This is right for the vouchers. For the receivables, it would be right only if the number of customers had doubled and the dollars had not.

A PPS sample with no misstatement expected is the recorded balance times the reliability factor, divided by tolerable misstatement. If the balance doubles and tolerable misstatement stays the same, the sample doubles. An attribute sample is sized from the tolerable deviation rate, the expected deviation rate, and the confidence level, none of which changed, and a population of 40,000 is already so large that doubling it makes almost no difference.

```drawing
id: FIG-AUD-00487
# Twice the balance, with no more dollars to tolerate
text: A table. The population, Receivables: Doubles; Vouchers: Doubles. What the auditor tolerates, Receivables: The same dollars; Vouchers: The same rate. As a share of the population, Receivables: Half as much; Vouchers: No change. Sample, Receivables: Doubles; Vouchers: Little change.
table | Receivables | Vouchers
- The population | Doubles | Doubles
- What the auditor tolerates | The same dollars | The same rate
- As a share of the population | Half as much | No change
- (total) Sample | __Doubles__ | Little change
```

</MultipleChoice>

---

## Evaluating the Results {/* #evaluating-the-results */}

### Step 1: Compute the Sample Deviation Rate {/* #step-1-compute-the-sample-deviation-rate */}

$$
\text{Sample Deviation Rate} = \frac{\text{Number of Deviations Found}}{\text{Sample Size}}
$$

If the auditor examines 50 of Bear Co.'s purchase orders and 2 lack the required approval, the sample deviation rate is 2 ÷ 50 = 4%.

### Step 2: Determine the Upper Deviation Rate {/* #step-2-determine-the-upper-deviation-rate */}

<Picture name="crowd-few" />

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
id: FIG-AUD-00238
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

<Picture name="own-package" />

The GAO's 2008 credit card report, mentioned earlier, also looked past the sample rate. It checked each of its 96 purchases of more than \$50 for two controls: was it approved, and did someone other than the buyer receive the goods? It estimated that 41% of all such purchases failed at least one, and it was 95% confident that the true rate was between 31% and 51%. The GAO set no tolerable rate, but even the low end of that range is far over the 6% that Honey Entertainment's auditor would tolerate. The GAO concluded that "both controls were ineffective." (This range runs both ways from the estimate. The upper deviation rate is a limit on the high side only.)

```drawing
id: FIG-AUD-00239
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

In a sample of 80 Bear Co. credit memos, the auditor finds 2 deviations from the required approval. At 95% confidence, the upper deviation rate is 7.7%, and the tolerable deviation rate is 7%. Which of the following should the auditor conclude?

- [o] The control cannot be relied on as planned, because 7.7% exceeds the 7% tolerable rate
  > The decision turns on the upper deviation rate. At 7.7%, the auditor cannot be 95% confident that the true rate is 7% or less, so control risk is assessed higher and substantive work expands.
- The control can be relied on, because the 2.5% sample deviation rate is below the 7% tolerable rate
  > Comparing the sample rate (2 ÷ 80 = 2.5%) with the tolerable rate ignores sampling risk. The true rate could be higher than the sample shows.
- The control can be relied on, because the 5.2% allowance for sampling risk is below the 7% rate
  > The allowance (7.7% - 2.5% = 5.2%) is not compared with the tolerable rate on its own. It is added to the sample rate, and that total is what is compared.
- The auditor should test 40 more credit memos and evaluate only those additional items
  > The auditor may extend the sample, but the original 80 items and their 2 deviations must be evaluated together with the new ones, not set aside.

The sample deviation rate is 2 ÷ 80 = 2.5%. Adding the allowance for sampling risk gives the upper deviation rate of 7.7%, which exceeds the 7% tolerable rate, so the auditor cannot rely on the control as planned. The auditor assesses control risk higher, expands substantive procedures, looks for other controls that address the same risk, and evaluates the deviations as a control deficiency.

```drawing
id: FIG-AUD-00488
# The allowance takes the rate past the 7% limit
text: A bar. Upper deviation rate: 7.7%: 2.5% (found in the sample), 5.2% (allowance for sampling risk) and Limit: 7%.
stack max=8.5 Upper deviation rate: 7.7%
- gray 2.5 2.5% ;; Found in the sample
- green 5.2 5.2% ;; Allowance for sampling risk
- (mark) 7 Limit: 7%
```

</MultipleChoice>

### Step 4: Consider the Nature of the Deviations {/* #step-4-consider-the-nature-of-the-deviations */}

Numbers are not the whole story. Even when the upper deviation rate is acceptable, the auditor asks whether the deviations were intentional, whether they cluster in one period or with one employee, and whether they suggest management override or fraud. A single deviation that points to fraud calls for investigation far beyond what the deviation rate would suggest.

<MultipleChoice id="MCQ-AUD-00628">

In testing the approval of 100 Panda Industries vendor payments, the auditor finds one deviation: the purchasing manager signed the approver's name on a payment to a vendor at the manager's home address. The upper deviation rate, 4.7%, is below the 6% tolerable rate. What should the auditor do?

- Rely on the control, since 4.7% is below the 6% tolerable rate
  > The rates alone would support reliance, but the auditor also considers the nature of each deviation. A forged approval on a payment to the manager's own address suggests fraud.
- [o] Investigate the deviation as possible fraud
  > A deviation that points to fraud calls for investigation far beyond what the deviation rate suggests, including its effect on the auditor's risk assessment and other procedures.
- Replace the payment with another one and retest the control
  > Replacement is for items that were never subject to the control, such as properly voided documents. This payment was made without a valid approval.
- Ignore the deviation, since one in 100 is an isolated error
  > A single deviation matters when it suggests intentional override or fraud. Its nature, not its frequency, drives the response.

Numbers are not the whole story. Even when the upper deviation rate is below the tolerable rate, the auditor considers whether deviations were intentional, whether they cluster in one period or with one employee, and whether they suggest management override or fraud. A forged approval on a payment to an address linked to the manager is an indicator of fraud, so the auditor investigates it and considers its effect on the assessed risks and the rest of the audit, whatever the deviation rate says.

```drawing
id: FIG-AUD-00489
# The rate passes, but the forged approval does not
text: Questions in order. Is the upper rate within the tolerable rate? (Yes: 4.7% against 6%). If no: Do not rely as planned. Is the deviation an honest mistake? (No: the manager signed for someone else). If no: Investigate possible fraud. At the end: Rely as planned.
fork
- Is the upper rate within the tolerable rate? ;; Yes: 4.7% against 6% | No > Do not rely as planned
- Is the deviation an honest mistake? ;; No: the manager signed for someone else | No > __Investigate possible fraud__
- (end) Rely as planned
```

</MultipleChoice>

### Evaluating a Nonstatistical Sample {/* #evaluating-a-nonstatistical-sample */}

<Picture name="old-binder" />

Steps 2 and 3 rely on statistical tables or software to turn the sample results into an upper deviation rate. A nonstatistical sample has no such measure of sampling risk, so the auditor needs another yardstick, and the AICPA's audit sampling guide uses the **expected deviation rate** from planning. If the sample deviation rate **exceeds** the expected rate used to plan the sample, the auditor generally concludes that the risk that the true rate exceeds the tolerable rate is unacceptably high, and it does not rely on the control as planned. If the sample deviation rate does not exceed the expected rate, the auditor can generally conclude that the risk is acceptable, after also considering the nature of the deviations as in Step 4.

The logic mirrors statistical sampling, where sample sizes are planned so that finding no more deviations than expected leaves room under the tolerable rate for sampling risk. A sample rate below the tolerable rate is not enough on its own, because the true rate could be higher than the sample shows.

**Example.** The auditor of Sloth Security plans a nonstatistical sample of 60 shipping documents, with an expected deviation rate of 1% and a tolerable rate of 7%. It finds 2 deviations, a sample rate of 3.3%. That is well below 7%, but it exceeds the 1% expected rate, so the auditor does not rely on the control as planned.

```drawing
id: FIG-AUD-00240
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

```drawing
id: FIG-AUD-00490
# Compare 4% with what was expected, not with the limit
text: A timeline. 1%: Expected. 4%: Found: 2 of 50. 6%: Tolerable. A period: Rely. A period: Too much risk to rely as planned.
timeline 0..7 pad=60
- 1 1% ;; Expected
- 4 w=300 __=yellow 4%__ ;; Found: 2 of 50
- 6 6% ;; Tolerable
- span green 0..1 Rely
- span gray 1..7 Too much risk to rely as planned
```

</MultipleChoice>

---

## When the Control Fails {/* #when-the-control-fails */}

<Picture name="clear" />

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

<Picture name="hush-pay" />

The auditor sets the sample size so that, if the deviation rate in the population were at or above the critical rate, the sample would almost certainly contain at least one. If the sample turns up no deviations, the auditor concludes, at the planned confidence level, that the rate is below the critical rate. If even one deviation appears, that conclusion is no longer possible, and the auditor typically stops sampling and investigates the deviation directly.

<MultipleChoice id="MCQ-AUD-00631">

The auditor of Polar Inc. is choosing a sampling approach for four procedures. For which of the following procedures is discovery sampling most appropriate?

- Estimating the rate of missing approvals on purchase orders
  > Estimating a deviation rate for comparison with a tolerable rate is ordinary attribute sampling. Discovery sampling is for finding at least one occurrence of a critical deviation.
- Estimating the dollar misstatement in the pricing of inventory
  > Dollar amounts call for variables sampling, such as PPS or classical variables sampling, not an attribute method.
- [o] Determining whether any wire transfers lacked authorization
  > An unauthorized wire transfer is expected to be rare, and even one would be significant. Discovery sampling is designed to find at least one if they occur at or above a very low rate.
- Testing a control whose expected deviation rate is about 4%
  > Discovery sampling assumes an expected deviation rate near zero. A control expected to fail 4% of the time would produce deviations in almost any sample, so the method would add nothing.

Discovery sampling is a form of attribute sampling used when the expected deviation rate is near zero and a single deviation would be significant, as with fraud or unauthorized transactions. The sample is sized so that, if the population rate were at or above a critical rate, at least one deviation would almost certainly appear. Finding none supports the conclusion that the rate is below the critical rate; finding one usually leads the auditor to investigate rather than continue sampling.

```drawing
id: FIG-AUD-00491
# When one deviation would be enough to matter
text: Questions in order. Is the question how often, not how many dollars? If no: Variables sampling: inventory pricing. Is the expected rate near zero? If no: Ordinary attribute sampling. Would a single deviation be serious? If no: Ordinary attribute sampling. At the end: Discovery sampling: wire transfers.
fork
- Is the question how often, not how many dollars? | No > Variables sampling: inventory pricing
- Is the expected rate near zero? | No > Ordinary attribute sampling
- Would a single deviation be serious? | No > Ordinary attribute sampling
- (end) Discovery sampling: wire transfers
```

</MultipleChoice>

### Sizing a Discovery Sample {/* #sizing-a-discovery-sample */}

A discovery sample is sized from two judgments: the confidence level and the **critical rate**, the lowest rate of deviation the auditor wants to be nearly sure of catching. Because no deviations are expected, the size is simply the attribute sample size for zero expected deviations, with the critical rate in the place of the tolerable rate. Published tables give the sizes:

| Critical rate | 90% confidence | 95% confidence |
|---|---:|---:|
| 5% | 45 | 59 |
| 3% | 76 | 99 |
| 2% | 114 | 149 |

The lower the critical rate and the higher the confidence, the larger the sample. As with other attribute samples, the size of a large population has little effect.

<Picture name="lottery-balls" />

**Example.** To test whether any of Grizzly Industries' wire transfers lacked authorization, the auditor chooses 95% confidence and a critical rate of 2%, so it examines 149 randomly selected transfers. If unauthorized transfers made up 2% or more of the population, a sample of 149 would contain at least one of them with 95% probability. If the sample contains none, the auditor concludes, with 95% confidence, that the rate is below 2%.

```drawing
id: FIG-AUD-00241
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

```drawing
id: FIG-AUD-00492
# The auditor's 3% picks the row, not management's 2%
text: A table. 5%, 90% confidence: 45; 95% confidence: 59. 3%, set by the auditor, 90% confidence: 76; 95% confidence: 99. 2%, management's guess, 90% confidence: 114; 95% confidence: 149.
table Critical rate | 90% confidence | 95% confidence
- 5% | 45 | 59
- 3%, set by the auditor | 76 | __99__
- 2%, management's guess | 114 | 149
```

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00633">

The auditor of Cub Entertainment plans to rely on four controls over cash receipts. For which of the following controls would the auditor most likely rely on observation and inquiry rather than an attribute sample of documents?

- [o] Separating the handling of cash from its recording
  > Segregation of duties leaves no documentary trail of performance, so the auditor tests it by observing who handles cash and who records it, and by inquiry.
- A supervisor's initials on each day's deposit summary
  > Initials on each deposit summary are documentary evidence of performance, so an attribute sample can estimate how often the review was skipped.
- A clerk's match of each remittance advice to the deposit
  > A documented match performed on each remittance can be sampled, because each match either was or was not performed.
- The controller's signature on each monthly bank reconciliation
  > A signed monthly reconciliation leaves evidence of performance that the auditor can examine for a sample of months.

Attribute sampling suits controls that leave documentary evidence of performance on each item. Segregation of duties leaves none: no document shows that the person who records receipts never handled the cash. The auditor therefore tests it by observation and inquiry, and by considering whether the same person can both receive and record cash. Each of the other controls leaves a signature, initials, or a documented match that the auditor can examine for a sample of items.

```drawing
id: FIG-AUD-00493
# Separated duties leave nothing to sample
text: A table. Supervisor reviews the deposit: Initials. Clerk matches the remittance: Matched documents. Controller reviews the bank reconciliation: Signature. Handling and recording kept apart: None: observe and ask.
table Control | Evidence on each item
- Supervisor reviews the deposit | Initials
- Clerk matches the remittance | Matched documents
- Controller reviews the bank reconciliation | Signature
- Handling and recording kept apart | __None: observe and ask__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00634">

At Panda Industries, a billing clerk matches each prenumbered shipping document to a sales invoice and initials it, so that every shipment is billed. The auditor plans to rely on this control for Year 2 and to test it with an attribute sample. From which of the following populations should the auditor select the sample?

- Sales invoices recorded in the sales journal
  > Invoices were already billed. Starting from them cannot reveal a shipment that was never invoiced, which is the failure the control is meant to catch.
- Customer balances on the year-end aging
  > Year-end balances are a population for a substantive test of receivables, not for a control performed on each shipment during the year.
- [o] Shipping documents issued during the year
  > The control is performed on each shipping document, so the population is every shipping document issued during the period of reliance, and the sampling unit is one document.
- Cash receipts recorded during the year
  > Cash receipts relate to collections, not billing. A shipment that was never billed would never produce a receipt to select.

The population for a test of controls is every item subject to the control during the period of reliance, and the sampling unit should match the way the control operates. Panda's clerk matches each shipping document to an invoice so that every shipment is billed, so the auditor samples shipping documents from all of Year 2 and checks each for the clerk's match and initials. Sampling invoices would point in the wrong direction: a shipment that was never billed has no invoice to select.

```drawing
id: FIG-AUD-00494
# A shipment that was never billed has no invoice to pick
text: Bars to compare. Shipping documents: every shipment: Billed and Never billed. Sales invoices: only what was billed: Billed and Not there to pick. The lengths only illustrate the idea.
stack max=100 Shipping documents: every shipment
- gray 82 Billed
- green 18 Never billed
stack max=100 Sales invoices: only what was billed
- gray 82 Billed
- (hatch) 18 Not there to pick
small The lengths only illustrate the idea.
```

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

```drawing
id: FIG-AUD-00495
# The expected rate alone is over the limit
text: A bar. Before any test: 6% (expected deviation rate), Allowance on top and 5% tolerable.
stack max=10 Before any test
- green 6 6% ;; Expected deviation rate
- (hatch) 3 Allowance on top
- (mark) 5 5% tolerable
```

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

```drawing
id: FIG-AUD-00496
# When the control fails, the dollar tests do more
text: A table. Control risk, As planned: Lower; After the test: Higher. Acceptable detection risk, As planned: Higher; After the test: Lower. Sample of payables, As planned: Smaller; After the test: Larger.
table | As planned | After the test
- Control risk | Lower | Higher
- Acceptable detection risk | Higher | Lower
- (total) Sample of payables | Smaller | __Larger__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00637">

In a discovery sample of 99 Kodiak Partners wire transfers, sized for 95% confidence and a 3% critical rate, the 40th transfer examined lacks authorization and was sent to the assistant treasurer's brother. Which of the following should the auditor do?

- [o] Stop sampling and investigate it as possible fraud
  > In discovery sampling, one deviation rules out the planned conclusion, and a transfer to a relative's account suggests fraud. The auditor investigates it directly and reconsiders its risk assessment.
- Finish the sample and conclude the rate is below 3%
  > One deviation in 99 is a sample rate of about 1%, but discovery sampling supports a conclusion that the rate is below the critical rate only when the sample contains no deviations.
- Replace the transfer with another and continue sampling
  > Replacement is only for items never subject to the control, such as a voided transfer. This transfer was sent without authorization.
- Rely on the control, since one deviation is an isolated error
  > A single deviation that suggests fraud matters because of its nature, not its frequency. It calls for investigation, not reliance.

Discovery sampling is designed to find at least one deviation if deviations occur at or above the critical rate. Finding none would support a conclusion, at 95% confidence, that the rate is below 3%; finding one rules that conclusion out, and the auditor typically stops sampling and investigates the deviation. Here the deviation's nature also points to possible fraud: an unauthorized transfer to an account linked to the assistant treasurer. The auditor investigates it, considers its effect on the assessed risks of material misstatement due to fraud, and does not rely on the control as planned.

```drawing
id: FIG-AUD-00497
# One deviation answers the question, at the 40th transfer
text: A timeline. First transfer. The 40th: Not authorized. The 99th. A period: Sampling. A period: Stop and investigate.
timeline 0..99
- 0 First transfer
- 40 The 40th ;; Not authorized
- 99 The 99th
- span gray 0..40 Sampling
- span green 40..99 __Stop and investigate__
```

</MultipleChoice>
