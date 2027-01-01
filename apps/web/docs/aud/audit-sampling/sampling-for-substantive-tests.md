---
uid: aud-sampling-for-substantive-tests
description: "Variables sampling: PPS, mean-per-unit, ratio, and difference methods, sample size, and projecting errors. Free AUD chapter with practice questions."
---

# Sampling for Substantive Tests

<Picture name="magnifier" />

Tests of controls ask how often a control failed. Tests of details ask a different question: how many dollars of misstatement does the account contain? **Variables sampling** answers that question by measuring misstatements in a sample and projecting them to the population. This chapter starts with the factors that drive sample size, then covers the two families of variables sampling the exam tests: probability-proportional-to-size (PPS) sampling and classical variables sampling. It closes with stratification and with projecting misstatements from a nonstatistical sample.

---

## Tolerable Misstatement and Sample Size {/* #tolerable-misstatement-and-sample-size */}

**Tolerable misstatement** is the largest misstatement in an account or class of transactions that the auditor can accept and still conclude, at the planned confidence level, that the account is not materially misstated. It plays the same role in a test of details that the tolerable deviation rate plays in a test of controls. Tolerable misstatement is set at or below performance materiality, so that misstatements found in different accounts, plus misstatements nobody found, do not add up to a material amount.

| Factor | Effect on sample size |
|---|---|
| **Tolerable misstatement** | Smaller tolerable misstatement, larger sample |
| **Acceptable risk of incorrect acceptance** | Lower acceptable risk (higher confidence), larger sample |
| **Assessed risk of material misstatement** | Higher assessed risk, larger sample |
| **Expected misstatement** | More misstatement expected, larger sample |
| **Variability of the population** (classical methods) | Greater variability (larger standard deviation), larger sample |
| **Acceptable risk of incorrect rejection** (classical methods) | Lower acceptable risk, larger sample |
| **Number of items in the population** | Little effect for large populations |

<Picture name="mixed-boxes" />

The relationships most often tested are these: a **higher tolerable misstatement** means a **smaller** sample, **more expected misstatement** means a **larger** sample, and a **higher acceptable risk of incorrect acceptance** means a **smaller** sample. Assessed risk matters too, because when controls are weak or risk is high, the auditor needs more substantive evidence.

For example, Grizzly Industries' inventory runs from \$0.50 parts to \$200,000 machines, and the auditor found pricing errors in the prior year. Both facts push the sample size up: the wide range of values raises variability, and the prior errors raise expected misstatement.

<MultipleChoice id="MCQ-AUD-00638">

The auditor of Polar Inc. is planning a statistical sample for a substantive test of details of accounts receivable. Holding all other factors constant, which of the following changes would reduce the required sample size?

- [o] Raising the risk of incorrect acceptance from 5% to 10%
  > Accepting a higher risk of incorrect acceptance means working at a lower confidence level, 90% instead of 95%, which allows a smaller sample.
- Lowering tolerable misstatement from \$80,000 to \$60,000
  > A smaller tolerable misstatement means the auditor must be able to detect smaller misstatements, which requires a larger sample.
- Raising expected misstatement from \$10,000 to \$20,000
  > The more misstatement the auditor expects, the larger the sample needed to conclude that the total does not exceed tolerable misstatement.
- Raising the assessed risk of material misstatement to high
  > A higher assessed risk calls for more persuasive substantive evidence, which means a larger sample.

In a test of details, a higher tolerable misstatement, less expected misstatement, a higher acceptable risk of incorrect acceptance, and a lower assessed risk of material misstatement each reduce the sample size. Of the four changes, only raising the acceptable risk of incorrect acceptance, which lowers the confidence level from 95% to 90%, reduces the sample. Each of the other three increases it.

```drawing
id: FIG-AUD-00498
# Three changes ask for more evidence, and one for less
text: A table. Risk of incorrect acceptance, 5% to 10%: Smaller. Tolerable misstatement, $80,000 to $60,000: Larger. Expected misstatement, $10,000 to $20,000: Larger. Risk of material misstatement, up to high: Larger.
table Change | Sample
- Risk of incorrect acceptance, 5% to 10% | __Smaller__
- Tolerable misstatement, $80,000 to $60,000 | Larger
- Expected misstatement, $10,000 to $20,000 | Larger
- Risk of material misstatement, up to high | Larger
```

</MultipleChoice>

### Sizing a Nonstatistical Sample {/* #sizing-a-nonstatistical-sample */}

A nonstatistical sample needs a size too, and it should be about as large as a well-designed statistical sample for the same test. The AICPA's audit sampling guide offers a formula that ties the size to the same factors:

$$
\text{Sample Size} = \frac{\text{Population Recorded Amount}}{\text{Tolerable Misstatement}} \times \text{Assurance Factor}
$$

Two details matter. First, the population recorded amount **excludes the items the auditor will test in full**, such as every balance over a threshold, because those items are not part of the sample. Second, the **assurance factor** comes from a table in the guide and reflects two judgments: the assessed risk of material misstatement, and the risk that other substantive procedures aimed at the same assertion will fail to detect a material misstatement. The factor is 3.0 when both are at the maximum and falls to 1.0 when both are low. The result is a guide rather than a rule, and the auditor can adjust it with judgment.

**Example.** Bear Co.'s receivables total \$2,400,000. The auditor will confirm all 8 balances over \$60,000, which total \$900,000, and sample the rest. Tolerable misstatement is \$60,000, and the auditor's risk assessments call for an assurance factor of 2.3. The sample size is (\$2,400,000 - \$900,000) ÷ \$60,000 × 2.3 = 25 × 2.3 = 57.5, rounded up to 58 balances, in addition to the 8 balances tested in full.

```drawing
id: FIG-AUD-00242
# Only part of the balance is sampled
text: Bear Co.'s receivables of $2,400,000 in two parts. The 8 balances over $60,000 come to $900,000 and are all confirmed. The other $1,500,000 is the amount that goes into the formula, which gives a sample of 58 balances.
stack max=2400000 Bear Co.'s receivables: $2,400,000
- 900000 $900,000 ;; 8 balances, all tested
- green 1500000 $1,500,000 ;; 58 balances sampled
```

<MultipleChoice id="MCQ-AUD-00639">

The auditor of Grizzly Industries will test in full the inventory items over \$50,000, which total \$1,200,000 of a recorded \$3,600,000, and sample the rest. Performance materiality is \$150,000, tolerable misstatement is \$120,000, and the assurance factor is 2.1. Under the AICPA audit sampling guide's formula, what is the size of the nonstatistical sample?

- 20
  > This divides the population to be sampled by tolerable misstatement (\$2,400,000 ÷ \$120,000 = 20) and leaves out the assurance factor, which reflects the assessed risks.
- 34
  > This uses performance materiality instead of tolerable misstatement (\$2,400,000 ÷ \$150,000 × 2.1 = 33.6, rounded up). The sample is sized to the tolerable misstatement set for this test.
- [o] 42
  > The items tested in full are excluded: (\$3,600,000 - \$1,200,000) ÷ \$120,000 × 2.1 = 20 × 2.1 = 42.
- 63
  > This includes the \$1,200,000 of items tested in full (\$3,600,000 ÷ \$120,000 × 2.1 = 63). Those items are not part of the sample, so they are left out of the population amount.

The formula divides the recorded amount of the population to be sampled by tolerable misstatement and multiplies the result by the assurance factor. Items tested in full are not sampled, so the population is \$3,600,000 - \$1,200,000 = \$2,400,000. Then \$2,400,000 ÷ \$120,000 = 20, and 20 × 2.1 = 42 items, in addition to the items over \$50,000 examined in full. Performance materiality does not enter the formula; tolerable misstatement is set at or below it.

```drawing
id: FIG-AUD-00499
# Only what is sampled goes into the formula
text: A bar. Inventory: $3,600,000: $1,200,000 (tested in full) and $2,400,000 (sampled: 20 times tolerable misstatement). 20 × 2.1 = 42 items.
stack max=3600000 Inventory: $3,600,000
- gray 1200000 $1,200,000 ;; Tested in full
- green 2400000 $2,400,000 ;; Sampled: 20 times tolerable misstatement
small 20 × 2.1 = 42 items
```

</MultipleChoice>

### Which Items to Test in Full {/* #which-items-to-test-in-full */}

<Picture name="aging-piles" />

Before sizing a sample, the auditor decides what not to sample. Under PCAOB standards, the auditor examines every item for which it is not willing to accept any sampling risk, such as an item whose misstatement could by itself equal or exceed tolerable misstatement. AICPA auditing standards (GAAS) add a reason that has nothing to do with size: the auditor might first examine the items it considers high risk and then sample the rest. A balance with a related party could be one, and so could a balance that is long past due.

Items chosen this way are not a sample, however many there are. In a sample, every item in the population has a chance of being picked, so the picks can speak for the items left out. Items chosen because they are large speak only for themselves. Their misstatements count as found, and whatever is left still needs evidence of its own, usually from a sample.

<Picture name="fertilizer-top" />

The PCAOB [penalized a small audit firm in Texas](https://assets.pcaobus.org/pcaob-dev/docs/default-source/enforcement/decisions/documents/105-2025-002-ssa.pdf?sfvrsn=5bc62ca7_2) in January 2025 for missing this difference, among other failures. The firm audited China Green Agriculture, a fertilizer company, and had identified revenue at one subsidiary as a fraud risk. For fiscal 2021 its only test of details of that revenue was the 35 largest customer sales, about \$6.5 million of \$59.4 million, or 11%. For fiscal 2022 it was sales to the 121 customers that owed the most at year-end, about \$8.6 million of \$54 million, or 16%. Not every sale had an opportunity to be picked, so "the selection did not constitute audit sampling," the order says, and its results could not be projected. More than 80% of the subsidiary's revenue went untested in each year. The order does not say that the revenue was misstated. The firm and its partner settled, with a \$65,000 penalty, without admitting or denying the findings.

```drawing
id: FIG-AUD-00243
# Most of the sales never had a chance to be picked
text: The subsidiary of China Green Agriculture had $59.4 million of sales in fiscal 2021. The firm tested the 35 largest, $6.5 million. The other $52.9 million was not tested in detail.
slide: aud/9.6/hook/3
columns h=360 $
- green The 35 largest // sales, tested | 6.5
- Not tested // in detail | 52.9
small China Green Agriculture's sales at one subsidiary in fiscal 2021, in millions.
```

<MultipleChoice id="MCQ-AUD-01948">

The auditor of Polar Inc., a nonissuer, will sample receivables. Tolerable misstatement is \$80,000, and no balance is over \$60,000. Which of the following would the auditor most likely take out of the population and examine in full?

- [o] A \$15,000 balance due from a company that Polar's CEO owns
  > A balance with a related party carries high risk whatever its size. The auditor may examine such items first and sample the rest.
- A \$55,000 balance due from a customer that always pays on time
  > This is the largest single balance of the four, but it is below tolerable misstatement and nothing marks it as high risk, so it can stay in the population to be sampled.
- A \$20,000 balance that was confirmed without exception last year
  > A clean reply last year is no reason to test the balance in full this year. The auditor looks for items that are large enough or risky enough to need it.
- The 300 smallest balances, which come to \$90,000 altogether
  > This compares a group's total with tolerable misstatement. The test is whether one item could hold that much misstatement by itself. Many small, similar balances are what a sample is for.

The auditor examines in full the items for which it will not accept any sampling risk. Size is one reason: a misstatement in the item could by itself reach tolerable misstatement. None of Polar's balances is large enough to be overstated by \$80,000. High risk is the other reason, and it has nothing to do with size. A balance owed by a company that the CEO controls may not be real or collectible on normal terms, so the auditor examines it and then samples the other receivables.

```drawing
id: FIG-AUD-00500
# A small balance can carry too much risk to leave to chance
text: Questions in order. Could it alone be overstated by $80,000? If yes: Examine it in full. Is it high risk for another reason? If yes: The CEO's company: in full. At the end: Leave it in the population to sample.
fork
- Could it alone be overstated by $80,000? | Yes > Examine it in full
- Is it high risk for another reason? | Yes > __The CEO's company: in full__
- (end) Leave it in the population to sample
```

</MultipleChoice>

---

## Probability-Proportional-to-Size (PPS) Sampling {/* #probability-proportional-to-size-pps-sampling */}

<Picture name="dollar-line" />

**PPS sampling**, also called **monetary unit sampling** or **dollar unit sampling**, treats each individual dollar in the population as a sampling unit. A \$40,000 receivable contains 40,000 dollars and is 40 times as likely to be selected as a \$1,000 receivable. When a dollar is selected, the auditor tests the whole item (the customer balance, invoice, or line item) that contains it. PPS borrows the mathematics of attribute sampling but expresses its conclusion in dollars, which is why it is used for tests of details.

### Sample Size and Sampling Interval {/* #sample-size-and-sampling-interval */}

When the auditor expects no misstatements, the formulas are simple:

$$
\text{Sample Size} = \frac{\text{Recorded Balance} \times \text{Reliability Factor}}{\text{Tolerable Misstatement}}
$$

$$
\text{Sampling Interval} = \frac{\text{Recorded Balance}}{\text{Sample Size}} = \frac{\text{Tolerable Misstatement}}{\text{Reliability Factor}}
$$

The **reliability factor** comes from a table and depends on the confidence level. For zero expected misstatements:

| Confidence level | Risk of incorrect acceptance | Reliability factor |
|---|---|---|
| 95% | 5% | 3.00 |
| 90% | 10% | 2.31 |
| 85% | 15% | 1.90 |
| 80% | 20% | 1.61 |

When the auditor expects some misstatement, the expected amount (multiplied by an expansion factor) is subtracted from tolerable misstatement before dividing, which shrinks the interval and enlarges the sample.

**Example.** Honey Entertainment's accounts receivable total \$6,000,000. Tolerable misstatement is \$200,000, and the auditor wants 95% confidence with no misstatements expected.

$$
\text{Sample Size} = \frac{\$6{,}000{,}000 \times 3.00}{\$200{,}000} = 90
$$

$$
\text{Sampling Interval} = \frac{\$6{,}000{,}000}{90} = \$66{,}667
$$

The auditor picks a random starting dollar between 1 and 66,667 and then selects every 66,667th dollar after it. Any customer balance of \$66,667 or more is certain to be selected, so PPS automatically tests every large item.

<MultipleChoice id="MCQ-AUD-00640">

Grizzly Industries' auditor plans a PPS sample of receivables recorded at \$3,000,000 and expects no misstatements. Performance materiality is \$120,000, tolerable misstatement is \$90,000, and the risks of incorrect acceptance and incorrect rejection are 10% and 5%, respectively. The reliability factors are 3.00 at 95% confidence and 2.31 at 90%. What is the sample size?

- 34
  > This divides the recorded balance by tolerable misstatement (\$3,000,000 ÷ \$90,000 = 33.3, rounded up) and leaves out the reliability factor, which reflects the confidence level.
- 58
  > This uses performance materiality instead of tolerable misstatement (\$3,000,000 × 2.31 ÷ \$120,000 = 57.75, rounded up). The sample is sized to the tolerable misstatement set for this test.
- [o] 77
  > A 10% risk of incorrect acceptance means 90% confidence, so the factor is 2.31: \$3,000,000 × 2.31 ÷ \$90,000 = 77.
- 100
  > This uses the 95% factor, taking the 5% risk of incorrect rejection as the confidence level. The reliability factor depends on the risk of incorrect acceptance.

PPS sample size equals the recorded balance times the reliability factor, divided by tolerable misstatement, when no misstatements are expected. The reliability factor depends on the confidence level, which is 1 minus the risk of incorrect acceptance: 100% - 10% = 90%, a factor of 2.31. The sample size is \$3,000,000 × 2.31 ÷ \$90,000 = 77, and the sampling interval is \$3,000,000 ÷ 77, about \$38,961. The risk of incorrect rejection and performance materiality do not enter the formula.

```drawing
id: FIG-AUD-00501
# The risk of incorrect acceptance picks the factor
text: A table. Incorrect acceptance, 10%, Factor: 2.31; In the formula?: Yes. Incorrect rejection, 5%, Factor: 3.00; In the formula?: No. $3,000,000 × 2.31 ÷ $90,000 = 77 items.
table Risk | Factor | In the formula?
- Incorrect acceptance, 10% | 2.31 | __Yes__
- Incorrect rejection, 5% | 3.00 | No
small $3,000,000 × 2.31 ÷ $90,000 = 77 items
```

</MultipleChoice>

#### Sample Size When Misstatements Are Expected {/* #sample-size-when-misstatements-are-expected */}

When the auditor expects to find some misstatement, the sample has to be large enough that, if the misstatements found are no larger than expected, the upper misstatement limit should still come in at or below tolerable misstatement. The AICPA's audit sampling guide does this by setting aside part of tolerable misstatement for the expected misstatement, multiplied by an **expansion factor** that allows for the extra sampling risk those misstatements bring:

$$
\text{Sample Size} = \frac{\text{Recorded Balance} \times \text{Reliability Factor}}{\text{Tolerable Misstatement} - (\text{Expected Misstatement} \times \text{Expansion Factor})}
$$

The reliability factor is still the one for zero misstatements. The expansion factor, like the reliability factor, depends on the confidence level:

| Confidence level | Risk of incorrect acceptance | Expansion factor |
|---|---|---|
| 95% | 5% | 1.6 |
| 90% | 10% | 1.5 |
| 85% | 15% | 1.4 |
| 80% | 20% | 1.3 |

<Picture name="cinema" />

**Example.** Cub Entertainment's receivables are recorded at \$2,000,000. Tolerable misstatement is \$100,000, the auditor expects \$10,000 of misstatement, and it wants 95% confidence. The denominator is \$100,000 - (\$10,000 × 1.6) = \$84,000, so the sample size is \$2,000,000 × 3.00 ÷ \$84,000 = 71.4, rounded up to 72, and the sampling interval is about \$28,000. Had no misstatement been expected, 60 items would have been enough. The expected misstatement shrinks the interval and enlarges the sample, which leaves room for the misstatements the auditor expects to find.

```drawing
id: FIG-AUD-00244
# Expecting misstatement makes the sample larger
text: Cub Entertainment's tolerable misstatement is $100,000. With no misstatement expected, all of it goes into the formula, and the sample is 60 balances. With $10,000 expected, $16,000 is set aside, only $84,000 goes into the formula, and the sample is 72 balances.
slide: aud/9.4/decide/4
stack max=100000 None expected: 60 balances
- green 100000 $100,000 ;; In the formula
stack max=100000 $10,000 expected: 72 balances
- green 84000 $84,000 ;; In the formula
- (hatch) 16000 $16,000 ;; Set aside
```

<MultipleChoice id="MCQ-AUD-00641">

Polar Inc.'s auditor plans a PPS sample of inventory recorded at \$4,000,000. Tolerable misstatement is \$200,000, expected misstatement is \$25,000, and the risk of incorrect acceptance is 5%. The reliability and expansion factors are 3.00 and 1.6 at 95% confidence and 2.31 and 1.5 at 90%. What is the sample size?

- 60
  > This ignores the expected misstatement (\$4,000,000 × 3.00 ÷ \$200,000 = 60). Expecting misstatement calls for a larger sample.
- 69
  > This subtracts the \$25,000 of expected misstatement without the expansion factor (\$4,000,000 × 3.00 ÷ \$175,000 = 68.6, rounded up). The expected misstatement is first multiplied by 1.6.
- [o] 75
  > The denominator is \$200,000 - (\$25,000 × 1.6) = \$160,000, and \$4,000,000 × 3.00 ÷ \$160,000 = 75.
- 96
  > This multiplies the expected misstatement by the reliability factor (\$25,000 × 3.00 = \$75,000) instead of the expansion factor, leaving \$125,000 in the denominator.

With expected misstatement, the sample size is the recorded balance times the reliability factor for zero misstatements, divided by tolerable misstatement less the expected misstatement times the expansion factor. A 5% risk of incorrect acceptance means 95% confidence, so the factors are 3.00 and 1.6: \$200,000 - (\$25,000 × 1.6) = \$160,000, and \$4,000,000 × 3.00 ÷ \$160,000 = 75. The sampling interval is \$4,000,000 ÷ 75, about \$53,333. The 90% factors do not apply.

```drawing
id: FIG-AUD-00502
# Expecting misstatement leaves less room in the formula
text: A bar. Tolerable misstatement: $200,000: $160,000 (left to divide by) and $40,000 ($25,000 × 1.6). $4,000,000 × 3.00 ÷ $160,000 = 75 items.
stack max=200000 Tolerable misstatement: $200,000
- green 160000 $160,000 ;; Left to divide by
- (hatch) 40000 $40,000 ;; $25,000 × 1.6
small $4,000,000 × 3.00 ÷ $160,000 = 75 items
```

</MultipleChoice>

#### How Much Each Factor Moves the Size {/* #how-much-each-factor-moves-the-size */}

The formula also shows how strongly each factor pulls. Start again from Cub Entertainment's \$2,000,000 of receivables, tolerable misstatement of \$100,000, 95% confidence, and no misstatement expected, which takes 60 balances. Then change one judgment at a time:

| Change | Computation | Sample size |
|---|---|--:|
| None | \$2,000,000 × 3.00 ÷ \$100,000 | 60 |
| Tolerable misstatement of \$200,000 | \$2,000,000 × 3.00 ÷ \$200,000 | 30 |
| Tolerable misstatement of \$40,000 | \$2,000,000 × 3.00 ÷ \$40,000 | 150 |
| \$20,000 of misstatement expected | \$2,000,000 × 3.00 ÷ (\$100,000 - \$32,000) | 89 |
| \$40,000 of misstatement expected | \$2,000,000 × 3.00 ÷ (\$100,000 - \$64,000) | 167 |
| 90% confidence | \$2,000,000 × 2.31 ÷ \$100,000 | 47 |

Tolerable misstatement moves the size in inverse proportion: half as much doubles the sample. Expected misstatement moves it faster and faster, because each dollar expected uses up \$1.60 of the \$100,000 that the auditor can tolerate, and the sample grows without limit as the room runs out. When the auditor expects a great deal of misstatement, AICPA auditing standards (GAAS) say that a larger sample or an examination of all the items may be appropriate.

The recorded amount matters as well, but only against what the auditor can tolerate. If Cub's receivables were \$4,000,000 and tolerable misstatement stayed at \$100,000, the sample would double to 120. If tolerable misstatement rose to \$200,000 along with them, it would be 60 again. The number of customers behind the \$2,000,000 does not enter the formula at all.

<MultipleChoice id="MCQ-AUD-01949">

Panda Industries' receivables rose from \$2,400,000 to \$3,600,000, and its customers doubled in number. The auditor raises tolerable misstatement from \$80,000 to \$120,000 and again expects no misstatement, at the same confidence level. How will the PPS sample compare in size with last year's?

- About half again as large, because the balance rose by half
  > The larger balance would have this effect if tolerable misstatement had stayed at \$80,000. It rose by half too, which cancels the effect.
- [o] The same size, because the two amounts rose in proportion
  > The size depends on the balance divided by tolerable misstatement, which is 30 in both years, times the same reliability factor.
- About one-third smaller, because tolerable misstatement rose
  > This would be the effect of the higher tolerable misstatement if the balance had stayed at \$2,400,000. The larger balance offsets it.
- About twice as large, because the customers doubled in number
  > The number of customers is not in the formula. PPS samples dollars, so only the recorded amount counts.

With no misstatement expected, the PPS sample size is the recorded balance times the reliability factor, divided by tolerable misstatement. The balance matters only against what the auditor can tolerate: \$2,400,000 ÷ \$80,000 = 30 last year, and \$3,600,000 ÷ \$120,000 = 30 this year. The confidence level, and so the reliability factor, is the same. At 95% confidence, a factor of 3.00 gives 90 items in both years.

```drawing
id: FIG-AUD-00503
# Both amounts grew by half, so the sample stays the same
text: A table. Recorded balance, Last year: $2,400,000; This year: $3,600,000. Tolerable misstatement, Last year: 80,000; This year: 120,000. Balance over tolerable, Last year: 30 times; This year: 30 times. Sample, at a factor of 3.00, Last year: 90; This year: 90.
table | Last year | This year
- Recorded balance | $2,400,000 | $3,600,000
- Tolerable misstatement | 80,000 | 120,000
- Balance over tolerable | 30 times | 30 times
- (total) Sample, at a factor of 3.00 | __90__ | __90__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01950">

The auditor of Sloth Security plans a PPS sample of inventory recorded at \$2,500,000. Tolerable misstatement is \$100,000, the reliability factor is 3.00, and the expansion factor is 1.6. How many more items must be tested if \$25,000 of misstatement is expected rather than none?

- 25
  > This subtracts the \$25,000 without the expansion factor: \$2,500,000 × 3.00 ÷ \$75,000 = 100, or 25 more than 75. The expected misstatement is first multiplied by 1.6.
- 30
  > The \$40,000 set aside is 40% of tolerable misstatement, and this adds 40% to the 75 items. Taking 40% off the amount the formula divides by raises the size by more than 40%.
- [o] 50
  > With none expected, the size is \$2,500,000 × 3.00 ÷ \$100,000 = 75. With \$25,000 expected, it is \$2,500,000 × 3.00 ÷ (\$100,000 - \$40,000) = 125, or 50 more.
- 125
  > This is the whole sample when \$25,000 is expected, not the number of items added to the 75 needed when none is expected.

The expected misstatement, times the expansion factor, is taken out of tolerable misstatement before the auditor divides: \$25,000 × 1.6 = \$40,000, which leaves \$60,000. The size goes from \$7,500,000 ÷ \$100,000 = 75 to \$7,500,000 ÷ \$60,000 = 125, an increase of 50 items, or two-thirds. The closer the expected misstatement comes to using up tolerable misstatement, the faster the sample grows.

```drawing
id: FIG-AUD-00504
# Less room to divide by means 50 more items
text: Bars to compare. None expected: divide by $100,000: 75 items. $25,000 expected: divide by $60,000: 75 items and 50 more.
stack max=125 None expected: divide by $100,000
- gray 75 75 items
stack max=125 $25,000 expected: divide by $60,000
- gray 75 75 items
- green 50 __50 more__
```

</MultipleChoice>

#### Selecting the Sample {/* #selecting-the-sample */}

<Picture name="big-stone" />

In practice the auditor applies the interval to a running (cumulative) total of the recorded amounts. Each item covers a range of dollars in that total, from the dollar after the previous item's cumulative total up to its own. The selected dollars are the random start, the start plus one interval, the start plus two intervals, and so on, and the auditor selects each item whose range contains a selected dollar.

**Example.** Bear Co.'s auditor uses an interval of \$5,000 and a random start of \$1,200, so the selected dollars are \$1,200, \$6,200, \$11,200, \$16,200, and so on.

| Customer | Recorded | Cumulative total | Selected dollar |
|---|---:|---:|---|
| 1 | \$900 | \$900 | None |
| 2 | 2,100 | 3,000 | \$1,200 |
| 3 | 7,500 | 10,500 | \$6,200 |
| 4 | 1,800 | 12,300 | \$11,200 |
| 5 | 3,400 | 15,700 | None |

Customer 2 covers dollars \$901 to \$3,000, so it contains the \$1,200th dollar. Customer 5 covers \$12,301 to \$15,700, and the next selected dollar, \$16,200, falls beyond it, so it is skipped. Customer 3 is larger than the interval, so it would have been selected whatever the random start.

Any logical unit (such as a customer balance or invoice) whose recorded book value equals or exceeds the sampling interval is automatically selected (100% tested), and a large logical unit may be hit by more than one selected monetary dollar. For instance, if Bear Co. had a \$12,000 balance with a \$5,000 interval, at least two selected dollars would land inside that single customer's range (and even Customer 3's \$7,500 balance could catch two selected dollars under a different random start). Because the auditor tests that logical unit only once, the number of **unique physical items** examined can be **fewer** than the calculated monetary-unit sample size.

```drawing
id: FIG-AUD-00245
# Every 5,000th dollar picks a customer
text: Bear Co.'s customers 1 to 5 laid end to end as a line of 15,700 dollars. Starting at $1,200, every 5,000th dollar is selected. The $1,200 falls in customer 2, the $6,200 in customer 3, and the $11,200 in customer 4. The $16,200 falls past the end, so customers 1 and 5 are not selected.
slide: aud/9.4/picking/2
svg h=286
<column x="0" y="100" width="84" height="80" class="gray" /><text x="42" y="230" text-anchor="middle" font-weight="500">1</text><text x="42" y="276" text-anchor="middle" class="ax">$900</text>
<column x="92" y="100" width="198" height="80" class="green" /><text x="191" y="230" text-anchor="middle" font-weight="500">2</text><text x="191" y="276" text-anchor="middle" class="ax">$2,100</text>
<column x="298" y="100" width="729" height="80" class="green" /><text x="662" y="230" text-anchor="middle" font-weight="500">3</text><text x="662" y="276" text-anchor="middle" class="ax">$7,500</text>
<column x="1035" y="100" width="168" height="80" class="green" /><text x="1119" y="230" text-anchor="middle" font-weight="500">4</text><text x="1119" y="276" text-anchor="middle" class="ax">$1,800</text>
<column x="1211" y="100" width="326" height="80" class="gray" /><text x="1374" y="230" text-anchor="middle" font-weight="500">5</text><text x="1374" y="276" text-anchor="middle" class="ax">$3,400</text>
<path d="M118 50V186" stroke="var(--text)" stroke-width="5" /><text x="118" y="34" text-anchor="middle" font-weight="500">$1,200</text>
<path d="M609 50V186" stroke="var(--text)" stroke-width="5" /><text x="609" y="34" text-anchor="middle" font-weight="500">$6,200</text>
<path d="M1099 50V186" stroke="var(--text)" stroke-width="5" /><text x="1099" y="34" text-anchor="middle" font-weight="500">$11,200</text>
<path d="M1590 50V186" stroke="var(--text)" stroke-width="5" /><text x="1590" y="34" text-anchor="middle" font-weight="500">$16,200</text>
<path d="M138 66H283M443 66H589" stroke="var(--quiet)" stroke-width="3" /><text x="363" y="78" text-anchor="middle" class="ax">$5,000</text>
<path d="M629 66H774M934 66H1079" stroke="var(--quiet)" stroke-width="3" /><text x="854" y="78" text-anchor="middle" class="ax">$5,000</text>
<path d="M1119 66H1264M1424 66H1570" stroke="var(--quiet)" stroke-width="3" /><text x="1344" y="78" text-anchor="middle" class="ax">$5,000</text>
small Customers 1 to 5, each as wide as its balance. The selected ones are green
[phone]
svg h=240
<column x="0" y="100" width="41" height="80" class="gray" /><text x="20" y="230" text-anchor="middle" font-weight="500">1</text>
<column x="49" y="100" width="97" height="80" class="green" /><text x="98" y="230" text-anchor="middle" font-weight="500">2</text>
<column x="154" y="100" width="367" height="80" class="green" /><text x="338" y="230" text-anchor="middle" font-weight="500">3</text>
<column x="529" y="100" width="82" height="80" class="green" /><text x="570" y="230" text-anchor="middle" font-weight="500">4</text>
<column x="619" y="100" width="162" height="80" class="gray" /><text x="700" y="230" text-anchor="middle" font-weight="500">5</text>
<path d="M60 50V186" stroke="var(--text)" stroke-width="5" /><text x="60" y="34" text-anchor="middle" font-weight="500">$1,200</text>
<path d="M310 50V186" stroke="var(--text)" stroke-width="5" /><text x="310" y="34" text-anchor="middle" font-weight="500">$6,200</text>
<path d="M560 50V186" stroke="var(--text)" stroke-width="5" /><text x="560" y="34" text-anchor="middle" font-weight="500">$11,200</text>
<path d="M810 50V186" stroke="var(--text)" stroke-width="5" /><text x="820" y="34" text-anchor="end" font-weight="500">$16,200</text>
small Customers 1 to 5, each as wide as its balance. The selected ones are green
```

<MultipleChoice id="MCQ-AUD-00642">

The auditor of Sloth Security selects a PPS sample of receivables with a sampling interval of \$10,000 and a random start of \$3,500. The first seven customers on Sloth's listing are:

| Customer | Recorded | Cumulative total |
|---|---:|---:|
| A | \$2,000 | \$2,000 |
| B | 4,500 | 6,500 |
| C | 6,000 | 12,500 |
| D | 1,500 | 14,000 |
| E | 12,000 | 26,000 |
| F | 3,000 | 29,000 |
| G | 5,500 | 34,500 |

Which of these customers are selected?

- A, C, D, and F
  > This picks the item just before each selected dollar. The \$3,500th dollar falls in Customer B's range (\$2,001 to \$6,500), not in Customer A's, which ends at \$2,000.
- [o] B, D, E, and G
  > The selected dollars are \$3,500, \$13,500, \$23,500, and \$33,500, which fall in the ranges of Customers B, D, E, and G.
- C, E, and G
  > This selects the \$10,000th, \$20,000th, and \$30,000th dollars, ignoring the random start. The first selected dollar is the random start, and each later one is a full interval after it.
- E only
  > Items at least as large as the interval are certain to be selected, but smaller items are selected too whenever a selected dollar falls within their range.

The selected dollars are the random start and every interval after it: \$3,500, \$13,500, \$23,500, and \$33,500. Each customer covers the dollars from just after the previous cumulative total up to its own, so \$3,500 falls in Customer B (\$2,001 to \$6,500), \$13,500 in Customer D (\$12,501 to \$14,000), \$23,500 in Customer E (\$14,001 to \$26,000), and \$33,500 in Customer G (\$29,001 to \$34,500). Customer E, at \$12,000, is larger than the interval and would have been selected whatever the random start.

```drawing
id: FIG-AUD-00505
# Every $10,000 along the list, one dollar picks its owner
text: The customers in a row, each as long as its balance in the running total. The dollar at $3,500 falls in B, the one at $13,500 in D, the one at $23,500 in E, and the one at $33,500 in G. None falls in A, C, or F.
timeline 0..34.5 pad=0
- year gray 0..2 A
- year green 2..6.5 B
- year gray 6.5..12.5 C
- year green 12.5..14 D
- year green 14..26 E
- year gray 26..29 F
- year green 29..34.5 G
- 3.5 $3,500
- 13.5 $13,500
- 23.5 $23,500
- 33.5 $33,500
```

</MultipleChoice>

### Evaluating a PPS Sample {/* #evaluating-a-pps-sample */}

For each misstatement found, the auditor computes a **projected misstatement**:

- If the item's recorded amount is **at least the sampling interval**, the misstatement is used as found. Every dollar of such an item was effectively tested, so there is nothing to project.
- If the item's recorded amount is **less than the interval**, the auditor computes the **tainting percentage** (misstatement divided by recorded amount) and multiplies it by the interval. The item stands in for the whole interval it was drawn from.

**Example.** Polar Inc.'s receivables total \$5,000,000. Tolerable misstatement is \$150,000, the confidence level is 95%, and no misstatements are expected, so the sample size is 100 and the interval is \$50,000. The auditor finds three overstatements:

| Customer | Recorded | Audited | Misstatement | Tainting | Projected misstatement |
|---|--:|--:|--:|---|---|
| A | \$80,000 | \$76,000 | \$4,000 | Not applicable (item exceeds interval) | \$4,000 |
| B | \$10,000 | \$9,000 | \$1,000 | 10% | 10% × \$50,000 = \$5,000 |
| C | \$2,000 | \$1,500 | \$500 | 25% | 25% × \$50,000 = \$12,500 |
| **Total** | | | **\$5,500** | | **\$21,500** |

<Picture name="calculator-tape" />

The smaller the item, the more its misstatement grows when it is projected: Customer B's is multiplied by 5, and Customer C's by 25, so the smallest misstatement found becomes the largest projected.

The auditor found only \$5,500 of actual misstatement, but the best estimate of misstatement in the population is \$21,500. That projection is still only a point estimate, so the auditor adds an **allowance for sampling risk** to get the **upper misstatement limit**:

$$
\text{Upper Misstatement Limit} = \text{Projected Misstatement} + \text{Basic Precision} + \text{Incremental Allowance}
$$

- **Basic precision** is the allowance the auditor would need even if the sample contained no misstatements: the reliability factor for zero misstatements times the interval, here 3.00 × \$50,000 = \$150,000.
- The **incremental allowance** covers the extra uncertainty each misstatement adds. The auditor ranks the projected misstatements of items smaller than the interval from largest to smallest and multiplies each by the increase in the reliability factor for one more misstatement, minus 1. At 95% confidence the factors for zero, one, and two misstatements are 3.00, 4.75, and 6.30, so the multipliers are 0.75 (4.75 - 3.00 - 1) and 0.55 (6.30 - 4.75 - 1). Customer C's \$12,500 × 0.75 = \$9,375, and Customer B's \$5,000 × 0.55 = \$2,750, for a total of \$12,125. Customer A gets no allowance, because every dollar of it was tested.

<Picture name="strike-line" />

The upper misstatement limit is \$21,500 + \$150,000 + \$12,125 = \$183,625, which exceeds the \$150,000 tolerable misstatement. In fact, basic precision alone used up the entire tolerable misstatement, so any misstatement at all would have pushed the limit over. (Had the sample turned up no misstatements, the limit would have been exactly \$150,000, and the auditor could have accepted the balance.) The auditor cannot conclude that receivables are fairly stated at 95% confidence and would ask Polar Inc. to investigate and correct the population, perform additional testing, or propose an adjustment. Had the auditor expected some misstatement during planning, the sample would have been larger and left room for these findings.

```drawing
id: FIG-AUD-00246
# Basic precision uses up the whole tolerable amount
text: Polar Inc.'s upper misstatement limit of $183,625, against tolerable misstatement of $150,000. Basic precision takes up the first $150,000, which is exactly the tolerable amount. The projected misstatement of $21,500 and the incremental allowance of $12,125 go past it.
slide: aud/9.4/decide
stack max=200000 Upper limit: $183,625
- 150000 $150,000 ;; Basic precision
- green 21500 $21,500 ;; Projected
- (hatch) 12125 $12,125 ;; Incremental
- (mark) 150000 $150,000 tolerable
```

<MultipleChoice id="MCQ-AUD-00643">

Kodiak Partners' accounts receivable total \$3,600,000. The auditor uses PPS sampling at 95% confidence (a reliability factor of 3.00 for zero misstatements), with tolerable misstatement of \$120,000 and no misstatements expected, which gives a sample of 90 items and a sampling interval of \$40,000. The auditor finds three overstatements:

| Customer | Recorded | Audited |
|---|---:|---:|
| A | \$64,000 | \$60,000 |
| B | 8,000 | 6,000 |
| C | 20,000 | 19,000 |

What is the total projected misstatement?

- \$7,000
  > This is the misstatement actually found. In PPS sampling, a misstatement in an item smaller than the interval stands for the whole interval it was drawn from, so it is projected.
- \$14,500
  > This projects Customer A's misstatement too (6.25% × \$40,000 = \$2,500). A \$64,000 balance is larger than the interval, so every dollar of it was tested, and its \$4,000 misstatement is used as found.
- [o] \$16,000
  > Customer A's \$4,000 is used as found. Customer B's tainting of 25% and Customer C's of 5% are each multiplied by the \$40,000 interval, giving \$10,000 and \$2,000.
- \$136,000
  > This adds basic precision (3.00 × \$40,000 = \$120,000) to the projected misstatement. Basic precision is part of the allowance for sampling risk used to compute the upper misstatement limit, not part of the projection.

For an item at least as large as the interval, the projected misstatement is the misstatement found: \$4,000 for Customer A. For a smaller item, it is the tainting percentage times the interval: \$2,000 ÷ \$8,000 = 25%, times \$40,000, is \$10,000 for Customer B, and \$1,000 ÷ \$20,000 = 5%, times \$40,000, is \$2,000 for Customer C. The total is \$16,000. Basic precision alone (\$120,000) brings the upper misstatement limit to \$136,000 before any incremental allowance, above the \$120,000 tolerable misstatement, so the auditor cannot accept the balance as recorded without further work.

```drawing
id: FIG-AUD-00506
# A small balance stands for a whole $40,000 interval
text: Bars to compare. Found: $7,000: $4,000 (A), $2,000 (B) and $1,000 (C). Projected: $16,000: $4,000 (A, as found), $10,000 (B, 25% of $40,000) and $2,000 (C, 5%).
stack max=16000 Found: $7,000
- gray 4000 $4,000 ;; A
- green 2000 $2,000 ;; B
- gray 1000 $1,000 ;; C
stack max=16000 Projected: __$16,000__
- gray 4000 $4,000 ;; A, as found
- green 10000 $10,000 ;; B, 25% of $40,000
- gray 2000 $2,000 ;; C, 5%
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00644">

Kodiak Corp.'s auditor uses PPS sampling at 95% confidence, with a sampling interval of \$60,000 and tolerable misstatement of \$180,000. The reliability factors are 3.00 for zero misstatements and 4.75 for one. The only misstatement found is in a customer balance recorded at \$15,000 but audited at \$12,000. What is the upper misstatement limit?

- \$185,250
  > This uses the \$3,000 actually found instead of projecting it. The balance is smaller than the interval, so its 20% tainting is applied to the \$60,000 interval, giving a projected misstatement of \$12,000.
- \$192,000
  > This adds the projected misstatement (\$12,000) to basic precision (\$180,000) but leaves out the incremental allowance for the misstatement found.
- [o] \$201,000
  > Projected misstatement of \$12,000, plus basic precision of \$180,000 (3.00 × \$60,000), plus an incremental allowance of \$9,000 (\$12,000 × 0.75).
- \$213,000
  > This multiplies the projected misstatement by the full increase in the reliability factor (1.75) instead of the increase minus 1 (0.75). The projected misstatement itself is already counted once.

The balance of \$15,000 is smaller than the \$60,000 interval, so its misstatement is projected: the tainting is \$3,000 ÷ \$15,000 = 20%, and 20% × \$60,000 = \$12,000. Basic precision is 3.00 × \$60,000 = \$180,000. The incremental allowance is \$12,000 × (4.75 - 3.00 - 1) = \$9,000. The upper misstatement limit is \$12,000 + \$180,000 + \$9,000 = \$201,000. It exceeds the \$180,000 tolerable misstatement, so the auditor cannot conclude at 95% confidence that receivables are not materially misstated.

```drawing
id: FIG-AUD-00507
# Basic precision already uses up the $180,000
text: A running total: Basic precision, $180,000; projected, plus $12,000; incremental allowance, plus $9,000; upper limit, $201,000.
bridge h=360 min=160000 $
- (start) Basic // precision | 180000
- Projected | +12000
- Incremental // allowance | +9000
- (total) Upper // limit | 201000
small The columns start at $160,000.
[phone]
table | Amount
- Basic precision | $180,000
- Projected | 12,000
- Incremental allowance | 9,000
- (total) Upper limit | $201,000
```

</MultipleChoice>

### Advantages and Disadvantages {/* #advantages-and-disadvantages */}

PPS is popular because it is efficient when few misstatements are expected. It automatically emphasizes large items, so no separate stratification step is needed. Its sample size does not depend on the population's standard deviation, which the auditor would otherwise have to estimate. Sample selection can begin before the complete population is available, for example by applying the interval to transactions as they are processed.

<Picture name="empty-page" />

The weaknesses come from the same design. Because PPS selects dollars from recorded book values, **zero-balance accounts** (and unrecorded items) have **zero chance of selection**, and **understated balances** have a lower probability of selection in proportion to how much they are understated. When understatement is a primary risk (such as the completeness of accounts payable or understated liabilities), PPS requires special design considerations or separate substantive testing (such as searching unrecorded items, testing zero or small balances separately, or using classical variables sampling). Credit balances in a debit population also need separate treatment. When many misstatements exist, the allowance for sampling risk grows quickly and the projection can be overly conservative.

```drawing
id: FIG-AUD-00247
# What PPS can and cannot see
text: A balance recorded too high has extra dollars, so it is more likely to be selected. A balance recorded too low has fewer dollars, so it is less likely to be selected. An amount that was never recorded has no dollars at all, so it can never be selected.
slide: aud/9.4/blind/2
buckets h=230
- ![cash] Recorded too high ;; More dollars, so more chances
- ![wallet] Recorded too low ;; Fewer dollars, so fewer chances
- ![lost-bill] Never recorded ;; No dollars, so __=yellow no chance__
```

:::warning

PPS is well suited to testing for **overstatement**, such as the existence of receivables, and poorly suited to testing for **understatement**, such as the completeness of payables. An unrecorded liability has no recorded dollars, so it has no chance of being selected.

:::

<MultipleChoice id="MCQ-AUD-00645">

The auditor of Bear Co. is deciding which of four substantive tests of details to perform with probability-proportional-to-size sampling. For which of the following tests would PPS sampling be **least** appropriate?

- [o] Testing the completeness of Bear's accounts payable
  > PPS selects recorded dollars, so a liability recorded at too small an amount is unlikely to be chosen and one not recorded at all cannot be. It is poorly suited to finding understatements.
- Testing the existence of Bear's accounts receivable
  > Existence is an overstatement concern, and PPS is well suited to it: every recorded dollar has a chance of selection, and large balances are certain to be tested.
- Testing a population in which few misstatements are expected
  > PPS is most efficient when few misstatements are expected. Many expected misstatements make its allowance for sampling risk grow quickly.
- Testing inventory pricing where a few large items dominate the balance
  > PPS automatically emphasizes large items, so it handles a population dominated by large balances without a separate stratification step.

Because PPS treats each recorded dollar as a sampling unit, the chance that an item is selected is proportional to its recorded amount. That makes PPS well suited to testing for overstatement, such as the existence of receivables, and efficient when few misstatements are expected. Items recorded at small amounts are unlikely to be selected, and unrecorded items cannot be, so PPS is poorly suited to testing for understatement, such as the completeness of payables. Credit balances in a debit population need separate treatment.

```drawing
id: FIG-AUD-00508
# Dollars that were never recorded cannot be picked
text: A bar. What Bear owes: Recorded (each dollar has a chance) and Left out (no chance). The lengths only illustrate the idea.
stack max=100 What Bear owes
- gray 78 Recorded ;; Each dollar has a chance
- (hatch) 22 Left out ;; __=yellow No chance__
small The lengths only illustrate the idea.
```

</MultipleChoice>

---

## Classical Variables Sampling {/* #classical-variables-sampling */}

Classical variables sampling uses the normal distribution to estimate the population's audited value and build a confidence interval (precision range) around that estimate. There are three methods.

### Mean-Per-Unit Estimation {/* #mean-per-unit-estimation */}

The auditor computes the average audited value of the sample items and multiplies it by the number of items in the population:

$$
\text{Estimated Population Value} = \text{Mean Audited Value per Item} \times \text{Number of Items in Population}
$$

If the auditor tests 100 of Panda Industries' 5,000 inventory items and the average audited value is \$82, the estimated population value is \$82 × 5,000 = \$410,000. Mean-per-unit does not need the recorded value of each item, so it works even when the client's detailed records are unreliable. Because it ignores recorded values, it usually needs the largest sample of the three methods.

<MultipleChoice id="MCQ-AUD-00646">

Cub Entertainment's inventory consists of 4,000 items with a recorded total of \$1,980,000. The auditor has found Cub's detailed inventory records unreliable and uses mean-per-unit estimation. A random sample of 200 items has an audited total of \$104,000 and a recorded total of \$100,000. What is the estimated value of the inventory?

- \$2,000,000
  > This multiplies the sample's mean recorded value (\$500) by 4,000 items. Mean-per-unit estimation uses the audited values.
- \$2,059,200
  > This is ratio estimation: the sample's ratio of audited to recorded value (1.04) applied to the \$1,980,000 recorded total. Ratio estimation relies on recorded values, which here are unreliable.
- \$2,060,000
  > This is difference estimation: the average difference of \$20 per item (\$4,000 ÷ 200) times 4,000 items, added to the recorded total. Difference estimation also relies on recorded values.
- [o] \$2,080,000
  > The mean audited value is \$104,000 ÷ 200 = \$520, and \$520 × 4,000 items = \$2,080,000.

Mean-per-unit estimation multiplies the mean audited value per sample item by the number of items in the population: \$104,000 ÷ 200 = \$520, and \$520 × 4,000 = \$2,080,000. It does not use recorded values, which is why it suits a population whose detailed records are unreliable. The recorded totals of the sample and the population are not needed.

```drawing
id: FIG-AUD-00509
# The sample's average stands for every item
text: A table. Items, Sample: 200; Inventory: 4,000. Average audited value, Sample: $520; Inventory: $520. Audited value, Sample: $104,000; Inventory: $2,080,000.
table | Sample | Inventory
- Items | 200 | 4,000
- Average audited value | $520 | $520
- (total) Audited value | $104,000 | __$2,080,000__
```

</MultipleChoice>

### Ratio Estimation {/* #ratio-estimation */}

The auditor computes the ratio of audited value to recorded value in the sample and applies it to the population's recorded total:

$$
\text{Estimated Population Value} = \frac{\text{Total Audited Value in Sample}}{\text{Total Recorded Value in Sample}} \times \text{Total Recorded Value of Population}
$$

If Bear Co.'s sampled receivables have a recorded value of \$150,000 and an audited value of \$147,000, the ratio is 0.98. Applied to a recorded population of \$3,000,000, the estimated value is \$2,940,000. Ratio estimation works best when misstatements are **proportional to the size** of the items.

<MultipleChoice id="MCQ-AUD-00647">

Panda Industries' accounts receivable have a recorded total of \$5,000,000 spread over 2,000 customer accounts. The auditor uses ratio estimation. The 100 accounts sampled have a recorded total of \$200,000 and an audited total of \$194,000. What is the estimated audited value of the receivables?

- [o] \$4,850,000
  > The sample's ratio of audited to recorded value is \$194,000 ÷ \$200,000 = 0.97, and 0.97 × \$5,000,000 = \$4,850,000.
- \$4,880,000
  > This is difference estimation: the average misstatement of \$60 per account (\$6,000 ÷ 100) times 2,000 accounts is \$120,000, subtracted from the recorded total. Ratio estimation projects in proportion to recorded dollars, not per item.
- \$4,994,000
  > This subtracts only the \$6,000 found in the sample from the recorded total. The sample's misstatement must be projected to the whole population.
- \$5,150,000
  > This adds the projected misstatement instead of subtracting it. The audited values in the sample are lower than the recorded values, so the receivables are overstated.

Ratio estimation applies the sample's ratio of audited to recorded value to the population's recorded total: \$194,000 ÷ \$200,000 = 0.97, and 0.97 × \$5,000,000 = \$4,850,000. The estimated overstatement is \$5,000,000 - \$4,850,000 = \$150,000. The method fits misstatements that are proportional to the size of the items; the number of accounts would matter only for mean-per-unit or difference estimation.

```drawing
id: FIG-AUD-00510
# Each recorded dollar is worth 97 cents
text: A bar. Recorded: $5,000,000: $4,850,000 (estimated audited value, 97%) and $150,000.
stack max=5000000 Recorded: $5,000,000
- green 4850000 $4,850,000 ;; Estimated audited value, 97%
- (hatch) 150000 $150,000
```

</MultipleChoice>

### Difference Estimation {/* #difference-estimation */}

The auditor computes the average difference between audited and recorded values in the sample and projects it to the population:

$$
\text{Estimated Population Misstatement} = \text{Mean Difference per Item} \times \text{Number of Items in Population}
$$

<Picture name="notes-check" />

If 80 of Polar Inc.'s fixed asset records show an average overstatement of \$45 and the population has 2,000 items, the estimated overstatement is \$45 × 2,000 = \$90,000. Difference estimation works best when misstatements are **roughly constant in dollar amount**, regardless of item size.

Both ratio and difference estimation need the recorded value of each item, and both need a reasonable number of misstatements in the sample to produce a reliable estimate. When the sample contains few or no misstatements, PPS is usually the better choice.

```drawing
id: FIG-AUD-00248
# Does the misstatement grow with the item?
text: Two patterns of misstatement, by the recorded amount of the item. If it is about 2% of each item, it rises from $20 on a $1,000 item to $100 on a $5,000 item, which suits ratio estimation. If it is about $45 on every item, whatever its size, it suits difference estimation.
slide: aud/9.5/choose
chart h=480 x=0..5000 y=0..100:25 $ xt="0 Small items, 5000 Large items" right=20
- line green 0,0 5000,100 at=2350,86 ;; 2% of each: ratio
- line gray 0,45 5000,45 at=3300,20 ;; $45 each: difference
small Misstatement of each item, for items of up to $5,000
[phone]
chart h=480 x=0..5000 y=0..100:25 $ xt="0 Small items, 5000 Large items" right=20
- line green 0,0 5000,100 at=700,84 ;; 2% of each: ratio
- line gray 0,45 5000,45 at=1900,25 ;; $45 each: difference
small Misstatement of each item, for items of up to $5,000
```

| Feature | Mean-per-unit | Ratio estimation | Difference estimation |
|---|---|---|---|
| Needs recorded value of each item? | No | Yes | Yes |
| Works best when misstatements are | Not applicable | Proportional to item size | Similar in dollar amount |
| Relative sample size | Largest | Smaller | Smaller |
| Usable when detailed records are unreliable? | Yes | No | No |

<MultipleChoice id="MCQ-AUD-00648">

Panda Industries' perpetual inventory records are reliable and list a cost for each of its 6,000 items. The auditor expects to find many pricing errors, roughly proportional to each item's recorded cost. Which of the following variables sampling methods is most appropriate?

- Difference estimation
  > Difference estimation works best when misstatements are about the same dollar amount regardless of item size. Here they grow with the size of the item.
- Mean-per-unit estimation
  > Mean-per-unit ignores the recorded amounts, which makes it the choice when records are unreliable. With reliable records, it needs a larger sample than ratio estimation for the same precision.
- Probability-proportional-to-size sampling
  > PPS is efficient when few misstatements are expected. With many expected, its allowance for sampling risk grows quickly and the sample becomes large and conservative.
- [o] Ratio estimation
  > Ratio estimation applies the sample's ratio of audited to recorded value to the population's recorded total, which fits misstatements that are proportional to item size.

The classical methods differ in what they assume about misstatements. Mean-per-unit uses only audited values and works even when records are unreliable. Ratio and difference estimation use each item's recorded value and need a reasonable number of misstatements in the sample: ratio estimation when misstatements are proportional to recorded amounts, difference estimation when they are similar in dollar amount. PPS suits populations in which few misstatements, mostly overstatements, are expected.

```drawing
id: FIG-AUD-00511
# What the misstatements look like picks the method
text: Questions in order. Are the recorded costs reliable? If no: Mean-per-unit estimation. Are many misstatements expected? If no: PPS sampling. Do they grow with an item's cost? If no: Difference estimation. At the end: Ratio estimation.
fork
- Are the recorded costs reliable? | No > Mean-per-unit estimation
- Are many misstatements expected? | No > PPS sampling
- Do they grow with an item's cost? | No > Difference estimation
- (end) Ratio estimation
```

</MultipleChoice>

### The Decision Rule {/* #the-decision-rule */}

The auditor compares the client's recorded amount to the confidence interval around the estimate. The width of that interval, called **precision** (the allowance for sampling risk in classical sampling), depends on the confidence level, the variability of the sample, and the sample size: a larger sample or a less variable population gives a tighter interval. Suppose the auditor estimates Kodiak Partners' receivables at \$4,850,000 with a precision of ±\$200,000, giving an interval of \$4,650,000 to \$5,050,000. The recorded balance of \$4,920,000 falls inside the interval, so the auditor concludes the balance is not materially misstated. A recorded amount outside the interval would mean the balance may be materially misstated, and the auditor would investigate further or propose an adjustment.

```drawing
id: FIG-AUD-00249
# The recorded balance falls inside the range
text: The auditor estimates Kodiak Partners' receivables at $4,850,000, with precision of $200,000 each way, so the interval runs from $4,650,000 to $5,050,000. The recorded balance of $4,920,000 is inside it.
slide: aud/9.5/room
timeline 4600..5100 pad=0 | phone: timeline 4600..5100 pad=0
- 4650 w=300 $4,650,000
- 4850 w=300 $4,850,000 ;; The estimate
- 5050 w=300 $5,050,000
- span green 4650..5050 $200,000 each way
- 4920 ^ w=320 __$4,920,000__ ;; Recorded
```

<MultipleChoice id="MCQ-AUD-00649">

Using mean-per-unit estimation, the auditor estimates the audited value of Grizzly Industries' inventory at \$3,600,000, with precision (the allowance for sampling risk) of ±\$150,000 at the planned confidence level. Tolerable misstatement for inventory is \$250,000. What is the highest recorded inventory balance the auditor could accept as not materially misstated?

- \$3,600,000
  > This is the point estimate. Any recorded amount within the precision range around it is consistent with the sample, including amounts above the estimate.
- [o] \$3,750,000
  > The interval runs from \$3,450,000 to \$3,750,000, the estimate plus or minus \$150,000. A recorded amount inside it is accepted.
- \$3,850,000
  > This adds tolerable misstatement to the point estimate. The decision rule compares the recorded amount with the precision range around the estimate.
- \$3,900,000
  > This adds twice the precision, treating the full width of the interval (\$300,000) as the distance from the estimate. The \$150,000 is measured on each side of the estimate.

In classical variables sampling, the auditor compares the recorded amount with the confidence interval around the estimate. Here the interval is \$3,600,000 ± \$150,000, or \$3,450,000 to \$3,750,000. A recorded balance within that range is accepted as not materially misstated. A recorded balance above \$3,750,000 would fall outside the interval, so the balance may be materially misstated, and the auditor would investigate further or propose an adjustment.

```drawing
id: FIG-AUD-00512
# The range stops at the precision, not at tolerable
text: A timeline. $3,450,000. $3,600,000: The estimate. $3,750,000: The highest. $3,850,000: Adds $250,000 instead. A period: Accept.
timeline 3400..3900 pad=40
- 3450 w=280 $3,450,000
- 3600 w=280 $3,600,000 ;; The estimate
- 3750 w=280 __$3,750,000__ ;; The highest
- 3850 ^ w=330 $3,850,000 ;; Adds $250,000 instead
- span green 3450..3750 Accept
```

</MultipleChoice>

---

## Stratification {/* #stratification */}

**Stratification** divides a population into groups (strata) of similar items, usually by dollar size, and samples each group separately. Because items within a stratum are more alike, variability falls, and a smaller total sample achieves the same precision. Stratification also guarantees attention to large items and lets the auditor apply different approaches to different strata.

Sloth Security has 3,000 customer accounts ranging from \$100 to \$750,000. The auditor stratifies the population:

| Stratum | Balance range | Number of accounts | Approach |
|---|---|--:|---|
| 1 | Over \$100,000 | 25 | Test all 25 (individually significant) |
| 2 | \$10,000 to \$100,000 | 275 | Select a sample |
| 3 | Under \$10,000 | 2,700 | Select a smaller sample |

Stratification matters most for classical variables sampling, where variability drives sample size. PPS stratifies automatically, because every dollar has an equal chance of selection and large items therefore dominate the sample.

<RealExample logos="humana" title="Three groups of Medicare members">

<Picture name="chart-check" />

Government auditors stratify too. In 2021 the inspector general of the Department of Health and Human Services [reported on one Medicare contract of the insurer Humana](https://oig.hhs.gov/documents/audit/8733/A-07-16-01165-Complete%20Report.pdf). Medicare pays insurers more for sicker members, and the auditors checked its payments for 2015 against medical records. They split 255,518 of the contract's members into three groups by health risk score and drew 200 at random. In the group with the highest scores, the net overpayment averaged \$1,827 for each of the 100 members sampled, and \$1,827 × the group's 85,145 members is about \$155.6 million. The report prints only the total, so the amount for each group is our own arithmetic. It is the arithmetic of difference estimation, done one stratum at a time.

```drawing
id: FIG-AUD-00250
# Each group is projected, and then they are added up
text: Estimated overpayments for 2015 on the Humana contract, projected group by group: about $20.6 million for the members with the lowest risk scores, $92.8 million for those in the middle, and $155.6 million for those with the highest, or about $269 million in all.
slide: aud/9.5/humana/3
bridge h=360 $
- (start) Lowest scores | 20.6
- Middle scores | +92.8
- Highest scores | +155.6
- (total) All three | 269.0
small Overpayments for 2015, in millions. We worked out each group's amount from the report's tables
```

The three groups together come to about \$269 million, the same as the report's own estimate. This was an audit of payments, not of financial statements, and its result is an estimate, not a finding of fraud. Humana disagreed with the findings and questioned the sampling method.

</RealExample>

<MultipleChoice id="MCQ-AUD-00650">

Sloth Security's 3,000 customer accounts range from \$100 to \$750,000. The auditor plans to use classical variables sampling and divides the accounts into three strata by size, testing every account over \$100,000 and sampling the other two strata separately. What is the main benefit of stratifying the population?

- No sampling risk in any of the three strata
  > Only the stratum tested in full has no sampling risk. The two sampled strata still carry it.
- No need to test any of the smallest balances
  > The smallest balances form their own stratum and are still sampled, often with a smaller sample relative to their number.
- No need to project the misstatements found
  > Misstatements found in the sampled strata are still projected, stratum by stratum. Only those in the stratum tested in full are used as found.
- [o] Less variability, so a smaller total sample
  > Items within a stratum are more alike, so variability falls, and a smaller total sample achieves the same precision.

Stratification divides a population into groups of similar items, usually by dollar size, and samples each group separately. Because the items within each stratum are more alike, the variability that drives classical variables sample sizes falls, and a smaller total sample gives the same precision. Stratification also guarantees attention to the large items, here the accounts over \$100,000, and lets the auditor apply different approaches to different strata.

```drawing
id: FIG-AUD-00513
# Without the giants, the sampled accounts are more alike
text: Bars to compare. One group, from $100 to $750,000: All sampled together. Three strata: Sampled and Over $100,000: every account tested.
stack max=750000 One group, from $100 to $750,000
- gray 750000 All sampled together
stack max=750000 Three strata
- green 100000 Sampled
- (hatch) 650000 Over $100,000: every account tested
[phone]
stack max=750000 One group
- gray 750000 $100 to $750,000 ;; All sampled together
stack max=750000 Three strata
- green 100000 Up to $100,000 ;; Sampled, in two strata
- (hatch) 650000 Over $100,000 ;; Every account tested
```

</MultipleChoice>

### When One Group Is Tested in Full {/* #when-one-group-is-tested-in-full */}

A stratum that the auditor tests in full has nothing left to project. Its misstatements are added as found, and only the sampled strata are projected.

<Picture name="school-bus-check" />

A government audit of school buses shows how much that difference is worth. In New Hampshire, schools billed Medicaid for driving students whose special education plans included medical services. In 2012 the inspector general of the Department of Health and Human Services [reported on 227,553 bills that it considered at high risk of overpayment](https://oig.hhs.gov/documents/audit/5695/A-01-11-00008-Complete%20Report.pdf), about \$15.8 million in all. The auditors tested every bill of \$15,000 or more, split the rest into two groups, and drew a random sample from each:

| Group | Bills | Tested | Errors found | Average error per bill tested | Total for the group |
|---|--:|--:|--:|--:|--:|
| \$15,000 or more | 15 | 15 | \$266,841 | | \$266,841 |
| One date of service | 207,009 | 60 | \$1,458 | \$24.30 | \$5,030,319 |
| Several dates | 20,529 | 40 | \$4,028 | \$100.70 | \$2,067,270 |
| Total | 227,553 | 115 | \$272,327 | | \$7,364,430 |

The last two columns are our own arithmetic from the report's tables. They use the difference method, and they come within \$500 of the report's estimate of \$7,364,913. The 15 large bills held 98% of the dollars found in error, but they make up only about 4% of the estimate, because they stand for no other bill. The \$5,486 found in the two samples stands for about \$7.1 million.

<Picture name="three-groups" />

The report gives the reason for the groups in one line: "the purpose of stratification is to group like items to reduce variability and result in a more accurate estimate." Like the Humana audit, this was a statistical sample in an audit of payments, and most of the errors came from the state's misreading of the rules. The state disputed some of the findings.

<MultipleChoice id="MCQ-AUD-01951">

The auditor of Kodiak Partners tests all 20 invoices over \$50,000 and finds \$12,000 of overstatements. A random sample of 80 of the other 1,980 invoices contains \$800 of overstatements. Using the average misstatement per invoice, what is the total estimated overstatement?

- \$12,800
  > This is only the misstatement found. The \$800 in the sample must be projected to the 1,980 invoices it was drawn from.
- [o] \$31,800
  > The sample averages \$800 ÷ 80 = \$10 per invoice, and \$10 × 1,980 = \$19,800. The \$12,000 from the invoices tested in full is added as found.
- \$32,000
  > This projects the \$10 average to all 2,000 invoices and then adds the \$12,000. The 20 large invoices were tested in full, so they are not part of what the sample stands for.
- \$256,000
  > This pools the two groups: \$12,800 ÷ 100 invoices tested = \$128, times 2,000. The errors in the large invoices stand for no other invoice, so they cannot be spread over the small ones.

A group tested in full has nothing left to project, so its misstatement is used as found: \$12,000. The sample speaks only for the 1,980 invoices it was drawn from. Its average overstatement is \$800 ÷ 80 = \$10, which projects to \$10 × 1,980 = \$19,800. The estimate is \$12,000 + \$19,800 = \$31,800. The large invoices held 94% of the dollars found, but they make up only 38% of the estimate.

```drawing
id: FIG-AUD-00514
# Most of the estimate comes from the invoices not seen
text: Bars to compare. Found: $12,800: $12,000 (large) and $800 (sampled). Estimated: $31,800: $12,000 (large, as found) and $19,800 (the others: $10 × 1,980).
stack max=31800 Found: $12,800
- gray 12000 $12,000 ;; Large
- green 800 $800 ;; Sampled
stack max=31800 Estimated: $31,800
- gray 12000 $12,000 ;; Large, as found
- green 19800 $19,800 ;; The others: $10 × 1,980
```

</MultipleChoice>

---

## Projecting Misstatements from a Nonstatistical Sample {/* #projecting-misstatements-from-a-nonstatistical-sample */}

Whatever the method, the auditor must project the misstatements found in the sample to the population. A sample's known misstatements are never the whole answer. In a nonstatistical sample, a common approach is the ratio of misstatement to the dollars sampled.

Bear Co.'s accounts payable total \$2,000,000. The auditor tests items totaling \$400,000 and finds \$6,000 of misstatement, a rate of 1.5%. The projected misstatement is 1.5% × \$2,000,000 = \$30,000. (Difference projection works the same way, using the average misstatement per item instead.)

When the auditor has also tested some items in full, such as every balance above a threshold, those items are not part of the sample. Their misstatements are added as found, not projected, and the sample's misstatement rate is applied only to the part of the population the sample was drawn from.

<Picture name="scale" />

The auditor then compares projected misstatement to tolerable misstatement. If projected misstatement exceeds tolerable misstatement, the sample does not support the recorded amount. If it is well below, as \$30,000 is below a tolerable misstatement of \$100,000, the auditor can usually conclude the account is not materially misstated. If it is close, a nonstatistical sample cannot measure the remaining sampling risk, so the auditor generally performs more testing or asks the client to investigate and correct the population. The projected misstatement, not just the \$6,000 actually found, goes onto the summary of misstatements described in [Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md).

<MultipleChoice id="MCQ-AUD-00651">

The auditor of Panda Industries tests in full the 10 payables over \$100,000, which total \$1,200,000 of a recorded \$3,000,000, and finds \$8,000 of overstatements. A nonstatistical sample of \$360,000 from the other \$1,800,000 contains \$4,500 of overstatements. Using the ratio approach, what is the total projected misstatement?

- \$12,500
  > This is only the misstatement actually found (\$8,000 + \$4,500). The \$4,500 found in the sample must be projected to the \$1,800,000 it was drawn from.
- [o] \$30,500
  > The sample's rate is \$4,500 ÷ \$360,000 = 1.25%, and 1.25% of the \$1,800,000 it was drawn from is \$22,500. The \$8,000 in the items tested in full is added as found.
- \$37,500
  > This applies the 1.25% rate to the whole \$3,000,000, including the balances tested in full. Those items were not part of the sample, so their actual misstatement is used instead of a projection.
- \$45,500
  > This applies the 1.25% rate to the whole \$3,000,000 and then adds the \$8,000 as well, counting the large balances twice.

Items tested 100% are not sampled, so their misstatements are not projected: the \$8,000 is used as found. The sample was drawn from the remaining \$1,800,000, so its misstatement rate of \$4,500 ÷ \$360,000 = 1.25% is applied to that amount, giving \$22,500. Total projected misstatement is \$8,000 + \$22,500 = \$30,500, which the auditor compares with tolerable misstatement and carries to the summary of misstatements.

```drawing
id: FIG-AUD-00515
# Only the sampled part of the balance is projected
text: A bar. Payables: $3,000,000: $1,200,000 (tested in full: $8,000 as found) and $1,800,000 (sampled: 1.25% of it is $22,500).
stack max=3000000 Payables: $3,000,000
- gray 1200000 $1,200,000 ;; Tested in full: __$8,000__ as found
- green 1800000 $1,800,000 ;; Sampled: 1.25% of it is __$22,500__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00652">

Polar Inc.'s accounts payable total \$4,000,000, and tolerable misstatement for payables is \$100,000. No balances were tested in full. The auditor selects a nonstatistical sample of balances with recorded amounts totaling \$500,000 and finds \$11,500 of overstatements. Using the ratio of misstatement to dollars sampled, what should the auditor conclude?

- Accept the balance, since \$11,500 is far below \$100,000
  > This compares only the misstatement found with tolerable misstatement. The sample's misstatement must first be projected to the \$4,000,000 population.
- [o] Do more testing, since \$92,000 is close to \$100,000
  > Projected misstatement is 2.3% of \$4,000,000, or \$92,000. That is close to tolerable misstatement, and a nonstatistical sample cannot measure the remaining sampling risk, so the auditor tests further or asks Polar to investigate and correct the population.
- Accept the balance, since \$92,000 is below \$100,000
  > Being below tolerable misstatement is not enough when the projection is this close. The sampling risk that a nonstatistical sample cannot measure could easily carry the true misstatement past \$100,000.
- Reject the balance, since \$103,500 exceeds \$100,000
  > This adds the \$11,500 found to the \$92,000 projection, counting the sample's misstatement twice. The projection already includes it.

The sample's misstatement rate is \$11,500 ÷ \$500,000 = 2.3%, and projected misstatement is 2.3% × \$4,000,000 = \$92,000. A projection well below tolerable misstatement usually supports the recorded amount, and one above it does not. When it is close, as \$92,000 is to \$100,000, a nonstatistical sample cannot measure the remaining sampling risk, so the auditor generally performs more testing or asks the client to investigate and correct the population. The projected \$92,000, not just the \$11,500 found, goes on the summary of misstatements.

```drawing
id: FIG-AUD-00516
# Only $8,000 of room is left for sampling risk
text: A bar. Projected: $92,000: $11,500 (found), $80,500 (estimated in the rest) and Tolerable.
stack max=115000 Projected: $92,000
- green 11500 $11,500 ;; Found
- gray 80500 $80,500 ;; Estimated in the rest
- (mark) 100000 Tolerable
```

</MultipleChoice>

### Misstatements That Look Isolated {/* #misstatements-that-look-isolated */}

Now and then a misstatement found in a sample looks like a one-off, such as a pallet counted twice on the one day a scanner malfunctioned. AICPA auditing standards (GAAS) give the auditor no option to set it aside. The auditor investigates the **nature and cause** of every deviation and misstatement, evaluates its possible effect on the rest of the audit, and projects the sample's misstatements to the population, the one-off included. PCAOB standards also require projection with no such exception. A convincing explanation from management does not change this, and neither does the misstatement's size.

<Picture name="bad-apple" />

The rule is a deliberate difference from International Standards on Auditing (ISAs), which let the auditor treat a misstatement as an **anomaly**, and leave it out of the projection, in extremely rare circumstances and with a high degree of certainty that it is not representative of the population. The Auditing Standards Board left that option out because auditors would not read those terms consistently and could misuse them.

Knowing the cause is still useful. When several misstatements share a feature, such as a type of transaction, a location, or a period, the auditor may identify every item with that feature and extend its procedures to those items.

**Example.** Honey Entertainment's inventory is recorded at \$2,400,000. A nonstatistical sample of items with recorded amounts of \$300,000 turns up \$3,000 of pricing errors and a \$5,000 overstatement from a pallet counted twice when a handheld scanner malfunctioned during the year-end count. The auditor examines every count recorded on that scanner and finds no other errors. The double count is projected all the same: \$8,000 ÷ \$300,000 × \$2,400,000 = \$64,000. Projecting the pricing errors alone would have given only \$24,000.

```drawing
id: FIG-AUD-00251
# Setting the one-off aside would hide $40,000
text: Honey Entertainment's projected misstatement of $64,000 in two parts: $24,000 from the pricing errors and $40,000 from the double count. The standards require both to be projected.
slide: aud/9.5/oneoff/2
stack max=64000 Projected misstatement: $64,000
- 24000 $24,000 ;; Pricing errors
- green 40000 $40,000 ;; The double count
```

<MultipleChoice id="MCQ-AUD-01889">

Kodiak Partners, a nonissuer, has receivables of \$3,600,000. A nonstatistical sample of \$400,000 contains \$2,000 of pricing errors and a \$6,000 invoice billed twice after a power failure, the only duplicate found among that day's invoices. Using the ratio approach, what is the total projected misstatement?

- \$18,000
  > This projects the pricing errors (0.5% of \$3,600,000) but drops the duplicate invoice. Every misstatement in the sample counts, even one whose cause seems isolated.
- \$24,000
  > This projects the pricing errors and adds the duplicate as found, the way International Standards on Auditing treat a proven anomaly. AICPA auditing standards (GAAS) have no such exception.
- [o] \$72,000
  > All of the misstatement in the sample is projected: \$8,000 ÷ \$400,000 = 2%, and 2% of \$3,600,000 is \$72,000.
- \$78,000
  > This projects the duplicate with the pricing errors and then adds it again as found, counting the invoice twice.

The auditor of a nonissuer follows AICPA auditing standards (GAAS), which require the sample's misstatements to be projected and make no exception for one that looks isolated. The sample's rate is (\$2,000 + \$6,000) ÷ \$400,000 = 2%, and 2% × \$3,600,000 = \$72,000, which the auditor compares with tolerable misstatement. Examining every invoice billed on the day of the power failure helps the auditor understand the cause and its reach, but it does not change the projection.

```drawing
id: FIG-AUD-00517
# The duplicate carries most of the projection
text: A bar. Projected at $9 for each dollar found: $18,000 (pricing errors) and $54,000 (the invoice billed twice).
stack max=72000 Projected at $9 for each dollar found
- gray 18000 $18,000 ;; Pricing errors
- green 54000 $54,000 ;; The invoice billed twice
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01890">

In a test of details of the receivables of Bear Co., a nonissuer, the auditor finds a \$9,000 misstatement that management attributes to a temporary clerk who worked in the billing department for one week in March. How should the auditor treat the misstatement when it evaluates the sample?

- Leave it out, because one week in March does not represent the whole year
  > U.S. standards do not let the auditor leave out a misstatement because it looks unrepresentative. The sample was selected to represent the population, errors included.
- [o] Project it with the others and consider testing all of the clerk's invoices
  > Every misstatement in the sample is projected. Because the clerk's invoices share a possible cause, the auditor may also extend its procedures to all of them.
- Leave it out if management represents in writing that it was a one-time event
  > A written representation does not change how the sample is evaluated. The auditor investigates the cause itself and projects the misstatement either way.
- Add it at its actual amount to the projection of the sample's other misstatements
  > This is how international standards treat a proven anomaly. U.S. standards left that treatment out, so the misstatement is projected with the rest.

Under AICPA auditing standards (GAAS), the auditor investigates the nature and cause of the misstatements in a sample and projects them to the population, with no exception for one that seems isolated. The cause still guides the work. Every invoice the temporary clerk prepared shares the same possible source of error, so the auditor may identify those invoices and extend its procedures to them, and it considers what the error says about supervision and review in the billing department.

</MultipleChoice>

### One Nonstatistical Sample from Start to Finish {/* #one-nonstatistical-sample-from-start-to-finish */}

<Picture name="canoe-shop" />

Kodiak Corp., a nonissuer, makes canoes, and its customers owe it \$1,600,000 at year-end. Tolerable misstatement is \$60,000. The auditor confirms balances with customers, and chooses and evaluates them without statistics.

1. **Test the large balances in full.** Five store chains owe more than \$60,000 each, \$400,000 in all. An error in any one of them could exceed tolerable misstatement by itself, so the auditor tests all five.
2. **Size the sample.** The other 660 balances come to \$1,200,000. The auditor puts both the risk of material misstatement and the risk that its other procedures miss one at the maximum, so the assurance factor is 3.0. The sample is \$1,200,000 ÷ \$60,000 × 3.0 = 60 balances.
3. **Divide it.** Of the \$1,200,000, 60 shops owe \$600,000, from \$5,000 to \$60,000 each, and 600 small customers owe the other \$600,000, less than \$5,000 each. Each group holds half of the dollars, so the auditor decides to take 30 balances from each.
4. **Pick the balances.** The auditor may use a random method or pick haphazardly. Haphazard is not careless: every balance must have a chance, so the auditor doesn't skip a customer who is hard to reach, or always start at the top of a page.
5. **Project each group on its own.** The auditor applies each sample's rate of misstatement to the group it came from.

```drawing
id: FIG-AUD-00252
# Half of the dollars, so half of the sample
text: Kodiak Corp.'s 665 customers in three groups. All 5 store chains, which owe $400,000, are tested. 30 of the 60 shops, which owe $600,000, are tested. 30 of the 600 small customers, which also owe $600,000, are tested.
slide: aud/9.6/pick/2
svg h=442
<text x="0" y="40">All 5 store chains</text><text x="0" y="84" class="ax">$400,000</text>
<text x="440" y="40">30 of the 60 shops</text><text x="440" y="84" class="ax">$600,000</text>
<text x="1040" y="40">30 of the 600 small customers</text><text x="1040" y="84" class="ax">$600,000</text>
<many picture="supermarket" count="5" across="3" x="0" y="116" size="104" step="116" green="5" />
<many picture="shop" count="60" across="10" x="440" y="116" size="50" step="54" green="1 3 4 6 9 10 12 15 16 18 20 21 23 26 27 29 30 32 35 36 38 41 43 44 47 49 52 54 57 60" />
<many name="circle" count="600" across="40" x="1040" y="116" size="11" step="16" green="8 31 47 66 89 104 127 142 163 188 201 226 239 262 281 297 318 335 356 377 391 414 433 452 470 493 511 536 558 587" />
[phone]
svg h=1010 w=800
<text x="0" y="40">All 5 store chains</text><text x="0" y="84" class="ax">$400,000</text>
<many picture="supermarket" count="5" across="5" x="0" y="104" size="92" step="108" green="5" />
<text x="0" y="250">30 of the 60 shops</text><text x="0" y="294" class="ax">$600,000</text>
<many picture="shop" count="60" across="15" x="0" y="318" size="50" step="53" green="1 3 4 6 9 10 12 15 16 18 20 21 23 26 27 29 30 32 35 36 38 41 43 44 47 49 52 54 57 60" />
<text x="0" y="600">30 of the 600 small customers</text><text x="0" y="644" class="ax">$600,000</text>
<many name="circle" count="600" across="40" x="0" y="668" size="14" step="20" green="8 31 47 66 89 104 127 142 163 188 201 226 239 262 281 297 318 335 356 377 391 414 433 452 470 493 511 536 558 587" />
```

| Group | Recorded | Tested | Overstatements found | Rate | Projected |
|---|--:|--:|--:|--:|--:|
| 5 store chains | \$400,000 | \$400,000 | \$3,000 | | \$3,000 |
| 60 shops | \$600,000 | \$300,000 | \$3,000 | 1% | \$6,000 |
| 600 small customers | \$600,000 | \$24,000 | \$480 | 2% | \$12,000 |
| Total | \$1,600,000 | \$724,000 | \$6,480 | | **\$21,000** |

<Picture name="big-fish" />

One rate for everything would be wrong. Dividing the \$6,480 by the \$724,000 tested, and applying that rate to \$1,600,000, gives only \$14,320. It lets the large balances, which were tested in full, hide the higher rate among the small ones. Both AICPA and PCAOB standards require projection to the population the sample came from, and when the auditor has split that population, the PCAOB says to project each group separately and add the results.

```drawing
id: FIG-AUD-00253
# More than half of it comes from the small balances
text: Kodiak Corp.'s projected misstatement. $3,000 from the 5 store chains, as found, plus $6,000 projected to the 60 shops, plus $12,000 projected to the 600 small customers, is $21,000.
slide: aud/9.6/rate/3
bridge h=400 $
- (start) 5 chains, // as found | 3,000
- 60 shops | +6,000
- 600 // small | +12,000
- (total) In all | 21,000
```

The auditor could project the average difference per balance instead:

- **Shops:** \$3,000 ÷ 30 = \$100 a balance, and \$100 × 60 = \$6,000
- **Small customers:** \$480 ÷ 30 = \$16 a balance, and \$16 × 600 = \$9,600
- **Total, with the \$3,000 as found:** \$18,600

The two methods agree on the shops and differ on the small customers. The 30 small balances tested average \$800, but the group's average is \$1,000. The ratio method allows for that and the difference method does not, so ratio is the better choice when misstatements grow with the size of the balance.

<MultipleChoice id="MCQ-AUD-01952">

The Bear Co. receivables to be sampled are 200 balances that total \$2,000,000 and 800 that total \$1,000,000. Tolerable misstatement is \$100,000, and the assurance factor is 3.0. If the auditor divides its nonstatistical sample by recorded amount, how many of the 200 balances will it test?

- 18
  > This divides the 90 items by number of balances: 200 of 1,000 is 20%, and 20% of 90 is 18. The 200 balances hold two-thirds of the dollars.
- 20
  > This leaves out the assurance factor: \$3,000,000 ÷ \$100,000 = 30, and two-thirds of 30 is 20. The factor brings in the auditor's assessment of the risks.
- 45
  > This splits the 90 items evenly between the two groups. That fits only when each group holds half of the recorded amount.
- [o] 60
  > The sample is \$3,000,000 ÷ \$100,000 × 3.0 = 90 balances, and the 200 balances hold two-thirds of the recorded amount: two-thirds of 90 is 60.

A nonstatistical sample can be sized by dividing the recorded amount to be sampled by tolerable misstatement and multiplying by the assurance factor: \$3,000,000 ÷ \$100,000 × 3.0 = 90. The group of 200 balances holds \$2,000,000 ÷ \$3,000,000, or two-thirds, of the dollars, so it gets 60 of the 90, and the 800 smaller balances get the other 30. When the results are in, the auditor projects each group's misstatements to that group alone and adds the two projections.

```drawing
id: FIG-AUD-00518
# Two-thirds of the dollars, so two-thirds of the sample
text: Bars to compare. Recorded amount: $2,000,000 (200 larger balances) and $1,000,000 (800 smaller ones). Sample of 90: 60 and 30.
stack max=3000000 Recorded amount
- green 2000000 $2,000,000 ;; 200 larger balances
- gray 1000000 $1,000,000 ;; 800 smaller ones
stack max=90 Sample of 90
- green 60 __60__
- gray 30 30
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01953">

Honey Entertainment's 500 smallest receivables average \$1,200, but the 50 that the auditor sampled average \$900. The misstatements found grow with the size of the balance. Which projection, ratio or difference, fits better, and is its result higher or lower than the other's, respectively?

- [o] Ratio; higher
  > The ratio method projects the misstatement per dollar, which fits these misstatements. The sample's balances are smaller than average, so this gives more than the average misstatement per balance does.
- Ratio; lower
  > The method is right, but the direction is reversed. The dollars grow from \$45,000 sampled to \$600,000, or 13.3 times, while the number of balances grows only 10 times.
- Difference; higher
  > The difference method fits misstatements of about the same amount on every balance. Here it also gives the lower result, because it does not allow for the small balances in the sample.
- Difference; lower
  > The difference method does give the lower result here, but that is because it takes no account of size. Misstatements that grow with the balance call for the ratio method.

The ratio method applies the sample's misstatement per dollar to the group's recorded amount. The difference method applies the average misstatement per balance to the number of balances. The sample covers \$900 × 50 = \$45,000 of \$1,200 × 500 = \$600,000, so the ratio method multiplies the misstatement found by 13.3, and the difference method multiplies it by 500 ÷ 50 = 10. Because the misstatements grow with the balance, the ratio method is the better fit. The two agree only when the sampled balances have the same average as the group.

```drawing
id: FIG-AUD-00519
# The sample has 10% of the balances but 7.5% of the dollars
text: A table. Goes by, Ratio: Dollars; Difference: Balances. In the sample, Ratio: $45,000; Difference: 50. In the group, Ratio: $600,000; Difference: 500. What was found, times, Ratio: 13.3; Difference: 10.
table | Ratio | Difference
- Goes by | Dollars | Balances
- In the sample | $45,000 | 50
- In the group | $600,000 | 500
- (total) What was found, times | __13.3__ | 10
```

</MultipleChoice>

### Judging the Result Without a Computed Allowance {/* #judging-the-result-without-a-computed-allowance */}

<Picture name="own-judgment" />

A nonstatistical sample gives no allowance for sampling risk to add to the projection, but the risk is still there, and the auditor has to weigh it. There are two comparisons to make.

**With tolerable misstatement.** The larger the gap, the less likely it is that the true misstatement is over the limit. The PCAOB's own example is an account of \$1 million with tolerable misstatement of \$50,000: a total projection of \$10,000 may leave the auditor reasonably assured, and one close to \$50,000 may not.

**With the misstatement expected.** Under AICPA auditing standards (GAAS), if the projection is greater than the misstatement the auditor expected when it set the sample size, the auditor may conclude that the sampling risk is unacceptable, even though the projection is below tolerable misstatement. A nonstatistical test of controls uses the same yardstick (see [Evaluating a Nonstatistical Sample](./sampling-for-tests-of-controls.md#evaluating-a-nonstatistical-sample)).

Kodiak's \$21,000 is far below its \$60,000, so the sample supports the balance, as long as it is also no more than the auditor expected. An auditor who had expected almost none might need to test more. The projection still counts at the end of the audit, when the auditor adds up the misstatements from every test (see [Accumulating Misstatements](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md#accumulating-misstatements)). If Kodiak corrects nothing, the whole \$21,000 goes on that list, not only the \$6,480 that the auditor found.

<Picture name="no-answer" />

Now suppose that one small customer in the sample, who owes \$1,200, never answers, and the auditor finds no payment, shipping record, or other evidence for the balance. AICPA auditing standards (GAAS) treat an item that cannot be tested as a misstatement:

- **Misstatement in the sample:** \$480 + \$1,200 = \$1,680
- **Rate:** \$1,680 ÷ \$24,000 = 7%
- **Projected to the group:** 7% × \$600,000 = \$42,000
- **Total for Kodiak:** \$3,000 + \$6,000 + \$42,000 = **\$51,000**

```drawing
id: FIG-AUD-00254
# One balance of $1,200 moves the projection to $51,000
text: A line from $0 to Kodiak Corp.'s tolerable misstatement of $60,000. The projection was $21,000 before the unanswered balance of $1,200, and it is $51,000 with it.
slide: aud/9.6/judge/5
timeline 0..60 pad=60
- 0 $0
- 21 w=300 $21,000 ;; Before
- 51 ^ w=300 $51,000 ;; With the $1,200
- 60 w=330 $60,000 ;; Tolerable misstatement
```

A single balance of \$1,200 added \$30,000, because each dollar tested in that group stands for 25. The total is still below \$60,000, but so close that the auditor could not conclude on it. It can ask management to look into the small balances and correct what is wrong, or test more of them itself. If misstatements are more frequent or larger than the assessed risk suggested, it also reconsiders that assessment and the other tests that depend on it.

<MultipleChoice id="MCQ-AUD-01954">

The auditor of Grizzly Inc. planned a nonstatistical sample of receivables with \$5,000 of expected and \$90,000 of tolerable misstatement. The misstatements found project to \$38,000. Which of the following is the best reason to seek more evidence before accepting the balance?

- The \$38,000 is an estimate and not a known misstatement
  > This is true of every projection, so it is no reason to doubt this one. A projection well below tolerable misstatement can support the balance.
- The \$38,000 is larger than the misstatement actually found
  > A projection to a population is always larger than the misstatement found in a sample of it. That says nothing about whether the sampling risk is acceptable.
- The sample was nonstatistical, so its results cannot be projected
  > The auditor must project the misstatements in a nonstatistical sample too. What such a sample lacks is a measured allowance for sampling risk.
- [o] The \$38,000 is larger than the \$5,000 expected in planning
  > The sample was sized for much less misstatement than it found, so the risk that the true amount is above tolerable misstatement may be unacceptable.

A nonstatistical sample gives no computed allowance for sampling risk, so the auditor makes two comparisons: the projection with tolerable misstatement, and the projection with the misstatement expected when the sample was sized. Here \$38,000 is below \$90,000 but more than seven times the \$5,000 expected. Under AICPA auditing standards (GAAS), a projection above the expected misstatement may lead the auditor to conclude that the sampling risk is unacceptable, even though the projection is below tolerable misstatement. The auditor can test more items or use other procedures.

```drawing
id: FIG-AUD-00520
# Well under the limit, but far over what was expected
text: A timeline. $5,000: Expected. $38,000: Projected. $90,000: Tolerable.
timeline 0..100 pad=60
- 5 $5,000 ;; Expected
- 38 w=300 __=yellow $38,000__ ;; Projected
- 90 w=300 $90,000 ;; Tolerable
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-01955">

A nonstatistical sample of \$50,000 from the \$1,000,000 of receivables of Cub Entertainment, a nonissuer, contains \$500 of overstatements. Another customer in the sample, who owes \$1,000, never replied, and no other evidence supports the balance. Using the ratio approach, what is the projected misstatement?

- \$10,000
  > This projects only the \$500 (1% of \$1,000,000) and treats the unsupported balance as correct. A sampled item that the auditor cannot test counts as a misstatement.
- \$11,000
  > This projects the \$500 and adds the unsupported \$1,000 as found. The balance is part of the sample, so it is projected with the other misstatements.
- [o] \$30,000
  > The unsupported balance counts as a misstatement: \$500 + \$1,000 = \$1,500, which is 3% of the \$50,000 sampled, and 3% of \$1,000,000 is \$30,000.
- \$31,500
  > This adds the \$1,500 in the sample to the \$30,000 projection, which already includes it.

An unanswered confirmation leads first to alternative procedures, such as examining cash received after year-end and shipping documents. When none of them gives evidence for a sampled balance, the auditor of a nonissuer treats the balance as a misstatement under AICPA auditing standards (GAAS). The sample's rate is (\$500 + \$1,000) ÷ \$50,000 = 3%, and the projection is 3% × \$1,000,000 = \$30,000. One balance of \$1,000 adds \$20,000 to it, because each dollar sampled stands for 20.

```drawing
id: FIG-AUD-00521
# One customer with no evidence triples the projection
text: A bar. Projected: $20 for each dollar in the sample: $10,000 (from $500 of overstatements) and $20,000 (from the $1,000 with no evidence).
stack max=30000 Projected: $20 for each dollar in the sample
- gray 10000 $10,000 ;; From $500 of overstatements
- green 20000 $20,000 ;; From the $1,000 with no evidence
```

</MultipleChoice>

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00655">

The auditor of Panda Industries plans a PPS sample of accounts receivable recorded at \$5,000,000, with tolerable misstatement of \$150,000, 90% confidence, and no misstatements expected. Holding all other factors constant, which of the following changes would increase the sampling interval?

- [o] Raising tolerable misstatement to \$180,000
  > The interval equals tolerable misstatement divided by the reliability factor, so a higher tolerable misstatement widens it and reduces the sample.
- Raising the confidence level to 95%
  > Higher confidence raises the reliability factor from 2.31 to 3.00, which narrows the interval and enlarges the sample.
- Raising expected misstatement to \$20,000
  > Expected misstatement, times the expansion factor, is subtracted from tolerable misstatement before dividing by the reliability factor, which narrows the interval and enlarges the sample.
- Raising the recorded balance to \$6,000,000
  > The interval is tolerable misstatement divided by the reliability factor, so the recorded balance does not change it. A larger balance divided by the same interval means a larger sample.

With no misstatements expected, the PPS sampling interval is tolerable misstatement divided by the reliability factor, and the sample size is the recorded balance divided by the interval. Raising tolerable misstatement from \$150,000 to \$180,000 widens the interval from \$150,000 ÷ 2.31, about \$64,935, to \$180,000 ÷ 2.31, about \$77,922, and shrinks the sample, consistent with the rule that a higher tolerable misstatement means a smaller sample. Higher confidence and expected misstatement both narrow the interval. A larger recorded balance leaves the interval unchanged and increases the sample size.

```drawing
id: FIG-AUD-00522
# Only more tolerable misstatement widens the interval
text: A table. Tolerable misstatement up: Wider: $64,935 to $77,922. Confidence up: Narrower. Expected misstatement up: Narrower. Recorded balance up: No change, but more items.
table Change | Interval
- Tolerable misstatement up | __Wider__: $64,935 to $77,922
- Confidence up | Narrower
- Expected misstatement up | Narrower
- Recorded balance up | No change, but more items
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00656">

Kodiak Corp.'s auditor plans to test the existence of receivables and to start selecting items at an interim date. Kodiak's records are reliable, few misstatements are expected, and the population's standard deviation cannot be estimated reliably. Which of the following sampling methods fits best?

- Mean-per-unit estimation
  > Mean-per-unit ignores recorded values and needs an estimate of the standard deviation to set its sample size, which is usually the largest of the methods.
- Ratio estimation
  > Ratio estimation needs a reasonable number of misstatements in the sample to give a reliable estimate, and few are expected here.
- Difference estimation
  > Like ratio estimation, difference estimation needs a reasonable number of misstatements, and its sample size also depends on the population's variability.
- [o] Monetary unit sampling
  > Monetary unit (PPS) sampling is efficient when few misstatements are expected, needs no estimate of the standard deviation, and lets selection begin before the full population is available.

PPS sampling, also called monetary unit sampling, fits every feature here. It is efficient when few misstatements are expected, its sample size does not depend on the population's standard deviation, it is well suited to testing for overstatement, such as the existence of receivables, and selection can begin before the complete population is available. The classical methods rely on the normal distribution, so their sample sizes depend on an estimate of variability, and ratio and difference estimation also need a reasonable number of misstatements in the sample.

```drawing
id: FIG-AUD-00523
# Each fact about Kodiak points to the same method
text: A table. Few misstatements expected, Monetary unit: Efficient; Classical: Ratio, difference: poor fit. No reliable standard deviation, Monetary unit: Not needed; Classical: Needed. Selection starts at an interim date, Monetary unit: Possible; Classical: Waits for the full list.
table The facts | Monetary unit | Classical
- Few misstatements expected | Efficient | Ratio, difference: poor fit
- No reliable standard deviation | Not needed | Needed
- Selection starts at an interim date | Possible | Waits for the full list
[phone]
table The facts | Monetary unit | Classical
- Few misstatements | Efficient | Ratio and difference fit poorly
- No standard deviation | Not needed | Needed
- Early start | Possible | Waits for the full list
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00657">

The auditor of Cub Entertainment tests 3,000 receivables recorded at \$5,200,000. A random sample of 120 has a recorded total of \$180,000 and an audited total of \$176,400. Using difference estimation with precision of ±\$60,000, what is the estimated audited value, and is the recorded balance inside or outside the confidence interval, respectively?

- [o] \$5,110,000; outside
  > The average overstatement of \$30 per account projects to \$90,000, so the estimate is \$5,110,000. The interval of \$5,050,000 to \$5,170,000 does not include the recorded \$5,200,000.
- \$5,110,000; inside
  > The estimate is right, but this treats the full width of the interval (\$120,000) as the distance from the estimate. The interval is \$5,110,000 ± \$60,000, which stops at \$5,170,000.
- \$5,196,400; inside
  > This subtracts only the \$3,600 found in the sample from the recorded total. The average difference per account must be projected to all 3,000 accounts.
- \$5,290,000; outside
  > This adds the projected \$90,000 instead of subtracting it. The audited values in the sample are lower than the recorded values, so receivables are overstated.

Difference estimation projects the average difference per item to the population. The sample's audited values are \$3,600 below its recorded values, an average overstatement of \$3,600 ÷ 120 = \$30 per account, or \$30 × 3,000 = \$90,000 for the population. The estimated audited value is \$5,200,000 - \$90,000 = \$5,110,000, and the confidence interval is \$5,050,000 to \$5,170,000. The recorded \$5,200,000 falls outside it, so the balance may be materially misstated, and the auditor would investigate further or propose an adjustment.

```drawing
id: FIG-AUD-00524
# The recorded balance lies $30,000 outside the range
text: A timeline. $5,050,000. $5,110,000: The estimate. $5,170,000. $5,200,000: Recorded. A period: $60,000 each way.
timeline 5030..5220 pad=40
- 5050 w=300 $5,050,000
- 5110 w=300 __$5,110,000__ ;; The estimate
- 5170 w=300 $5,170,000
- 5200 ^ w=300 __=yellow $5,200,000__ ;; Recorded
- span green 5050..5170 $60,000 each way
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00658">

The auditor of Sloth Security stratifies its receivables by size, tests every account in the first stratum, and selects a nonstatistical sample from each of the other two. It projects misstatements using the ratio of misstatement to dollars sampled. The results are:

| Stratum | Recorded amount | Recorded amount tested | Overstatements found |
|---|---:|---:|---:|
| 1 (over \$100,000) | \$3,000,000 | \$3,000,000 | \$8,000 |
| 2 (\$10,000 to \$100,000) | 4,000,000 | 480,000 | 4,800 |
| 3 (under \$10,000) | 2,000,000 | 20,000 | 600 |

What is the total projected misstatement for receivables?

- \$13,400
  > This is only the misstatement actually found. The misstatements in the two sampled strata must be projected to the strata they were drawn from.
- \$72,800
  > This pools the two sampled strata into one rate (\$5,400 ÷ \$500,000 = 1.08% of \$6,000,000 = \$64,800). Each stratum is projected at its own rate, and the small balances here have a much higher rate.
- \$100,000
  > This projects the two sampled strata correctly but leaves out the \$8,000 found in the first stratum. Misstatements in items tested in full are added as found.
- [o] \$108,000
  > Stratum 2 projects to 1% of \$4,000,000, or \$40,000, and stratum 3 to 3% of \$2,000,000, or \$60,000. Adding the \$8,000 found in stratum 1 gives \$108,000.

Items tested in full are not sampled, so stratum 1's \$8,000 is used as found. Each sampled stratum is projected separately: stratum 2's rate is \$4,800 ÷ \$480,000 = 1%, which applied to \$4,000,000 gives \$40,000, and stratum 3's rate is \$600 ÷ \$20,000 = 3%, which applied to \$2,000,000 gives \$60,000. The total projected misstatement is \$8,000 + \$40,000 + \$60,000 = \$108,000, which the auditor compares with tolerable misstatement.

```drawing
id: FIG-AUD-00525
# The smallest accounts project to the largest amount
text: A table. 1, tested in full, Rate found: As found; Projected: $8,000. 2, Rate found: 1%; Applied to: $4,000,000; Projected: 40,000. 3, Rate found: 3%; Applied to: 2,000,000; Projected: 60,000. Total, Projected: $108,000.
table Stratum | Rate found | Applied to | Projected
- 1, tested in full | As found | | $8,000
- 2 | 1% | $4,000,000 | 40,000
- 3 | 3% | 2,000,000 | 60,000
- (total) Total | | | $108,000
[phone]
table Stratum | Projected
- 1, as found | $8,000
- 2, 1% of $4,000,000 | 40,000
- 3, 3% of $2,000,000 | 60,000
- (total) Total | $108,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00659">

The auditor of Grizzly Industries sets overall materiality at \$250,000, performance materiality at \$180,000, and tolerable misstatement for accounts payable at \$120,000. Payables total \$4,000,000, and no balances were tested in full. A nonstatistical sample of balances with recorded amounts totaling \$400,000 contains \$14,000 of overstatements. Using the ratio of misstatement to dollars sampled, what should the auditor conclude?

- Supported, because the \$14,000 found is below tolerable misstatement
  > This compares only the misstatement found with tolerable misstatement. The sample's misstatement must first be projected to the \$4,000,000 population.
- Supported, because \$140,000 is below overall materiality
  > Overall materiality applies to the financial statements as a whole. A test of one account is evaluated against the tolerable misstatement set for it, which is lower to leave room for other misstatements.
- [o] Not supported, because \$140,000 exceeds tolerable misstatement
  > Projected misstatement is 3.5% of \$4,000,000, or \$140,000, which exceeds the \$120,000 tolerable misstatement, so the sample does not support the recorded amount.
- Supported, because \$140,000 is below performance materiality
  > Tolerable misstatement is set at or below performance materiality, and here it is \$120,000. Comparing the projection with the higher \$180,000 overstates how much misstatement the account can absorb.

The sample's misstatement rate is \$14,000 ÷ \$400,000 = 3.5%, and projected misstatement is 3.5% × \$4,000,000 = \$140,000. The projection is compared with the tolerable misstatement for the account, \$120,000, which is set at or below performance materiality so that misstatements in different accounts, plus misstatements nobody found, do not add up to a material amount. Because \$140,000 exceeds \$120,000, the sample does not support the recorded amount, and the auditor would ask Grizzly to investigate and correct the population, perform more testing, or propose an adjustment.

```drawing
id: FIG-AUD-00526
# The account's own limit is the first one it passes
text: A timeline. $120,000: Tolerable, for payables. $140,000: Projected. $180,000: Performance materiality. $250,000: Overall materiality.
timeline 100..270 pad=40
- 120 w=300 $120,000 ;; Tolerable, // for payables
- 140 ^ w=300 __=yellow $140,000__ ;; Projected
- 180 w=300 $180,000 ;; Performance // materiality
- 250 w=300 $250,000 ;; Overall // materiality
```

</MultipleChoice>
