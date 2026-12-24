---
uid: aud-sampling-for-substantive-tests
description: "Variables sampling: PPS, mean-per-unit, ratio, and difference methods, sample size, and projecting errors. Free AUD chapter with practice questions."
---

# Sampling for Substantive Tests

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

</MultipleChoice>

### Sizing a Nonstatistical Sample {/* #sizing-a-nonstatistical-sample */}

A nonstatistical sample needs a size too, and it should be about as large as a well-designed statistical sample for the same test. The AICPA's audit sampling guide offers a formula that ties the size to the same factors:

$$
\text{Sample Size} = \frac{\text{Population Recorded Amount}}{\text{Tolerable Misstatement}} \times \text{Assurance Factor}
$$

Two details matter. First, the population recorded amount **excludes the items the auditor will test in full**, such as every balance over a threshold, because those items are not part of the sample. Second, the **assurance factor** comes from a table in the guide and reflects two judgments: the assessed risk of material misstatement, and the risk that other substantive procedures aimed at the same assertion will fail to detect a material misstatement. The factor is 3.0 when both are at the maximum and falls to 1.0 when both are low. The result is a guide rather than a rule, and the auditor can adjust it with judgment.

**Example.** Bear Co.'s receivables total \$2,400,000. The auditor will confirm all 8 balances over \$100,000, which total \$900,000, and sample the rest. Tolerable misstatement is \$60,000, and the auditor's risk assessments call for an assurance factor of 2.3. The sample size is (\$2,400,000 - \$900,000) ÷ \$60,000 × 2.3 = 25 × 2.3 = 57.5, rounded up to 58 balances, in addition to the 8 balances tested in full.

<MultipleChoice id="MCQ-AUD-00639">

The auditor of Grizzly Industries plans a nonstatistical sample to test the pricing of inventory recorded at \$3,600,000. It will test every item over \$50,000, which together total \$1,200,000, and sample the rest. Performance materiality is \$150,000, tolerable misstatement for inventory is \$120,000, and the auditor's risk assessments call for an assurance factor of 2.1. Using the formula in the AICPA's audit sampling guide, how many items should the sample contain, not counting the items tested in full?

- 20
  > This divides the population to be sampled by tolerable misstatement (\$2,400,000 ÷ \$120,000 = 20) and leaves out the assurance factor, which reflects the assessed risks.
- 34
  > This uses performance materiality instead of tolerable misstatement (\$2,400,000 ÷ \$150,000 × 2.1 = 33.6, rounded up). The sample is sized to the tolerable misstatement set for this test.
- [o] 42
  > The items tested in full are excluded: (\$3,600,000 - \$1,200,000) ÷ \$120,000 × 2.1 = 20 × 2.1 = 42.
- 63
  > This includes the \$1,200,000 of items tested in full (\$3,600,000 ÷ \$120,000 × 2.1 = 63). Those items are not part of the sample, so they are left out of the population amount.

The formula divides the recorded amount of the population to be sampled by tolerable misstatement and multiplies the result by the assurance factor. Items tested in full are not sampled, so the population is \$3,600,000 - \$1,200,000 = \$2,400,000. Then \$2,400,000 ÷ \$120,000 = 20, and 20 × 2.1 = 42 items, in addition to the items over \$50,000 examined in full. Performance materiality does not enter the formula; tolerable misstatement is set at or below it.

</MultipleChoice>

---

## Probability-Proportional-to-Size (PPS) Sampling {/* #probability-proportional-to-size-pps-sampling */}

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

The auditor of Grizzly Industries plans a PPS sample of accounts receivable, which have a recorded balance of \$3,000,000. No misstatements are expected. Performance materiality for the engagement is \$120,000, and the auditor sets tolerable misstatement for this test at \$90,000. The auditor will accept a 10% risk of incorrect acceptance and a 5% risk of incorrect rejection. The reliability factors for zero misstatements are 3.00 at 95% confidence and 2.31 at 90% confidence. What sample size should the auditor use?

- 34
  > This divides the recorded balance by tolerable misstatement (\$3,000,000 ÷ \$90,000 = 33.3, rounded up) and leaves out the reliability factor, which reflects the confidence level.
- 58
  > This uses performance materiality instead of tolerable misstatement (\$3,000,000 × 2.31 ÷ \$120,000 = 57.75, rounded up). The sample is sized to the tolerable misstatement set for this test.
- [o] 77
  > A 10% risk of incorrect acceptance means 90% confidence, so the factor is 2.31: \$3,000,000 × 2.31 ÷ \$90,000 = 77.
- 100
  > This uses the 95% factor, taking the 5% risk of incorrect rejection as the confidence level. The reliability factor depends on the risk of incorrect acceptance.

PPS sample size equals the recorded balance times the reliability factor, divided by tolerable misstatement, when no misstatements are expected. The reliability factor depends on the confidence level, which is 1 minus the risk of incorrect acceptance: 100% - 10% = 90%, a factor of 2.31. The sample size is \$3,000,000 × 2.31 ÷ \$90,000 = 77, and the sampling interval is \$3,000,000 ÷ 77, about \$38,961. The risk of incorrect rejection and performance materiality do not enter the formula.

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

**Example.** Cub Entertainment's receivables are recorded at \$2,000,000. Tolerable misstatement is \$100,000, the auditor expects \$10,000 of misstatement, and it wants 95% confidence. The denominator is \$100,000 - (\$10,000 × 1.6) = \$84,000, so the sample size is \$2,000,000 × 3.00 ÷ \$84,000 = 71.4, rounded up to 72, and the sampling interval is about \$28,000. Had no misstatement been expected, 60 items would have been enough. The expected misstatement shrinks the interval and enlarges the sample, which leaves room for the misstatements the auditor expects to find.

<MultipleChoice id="MCQ-AUD-00641">

The auditor of Polar Inc. plans a PPS sample to test the pricing of inventory recorded at \$4,000,000. Tolerable misstatement is \$200,000, the auditor expects \$25,000 of misstatement, and it will accept a 5% risk of incorrect acceptance. The reliability factor for zero misstatements is 3.00 at 95% confidence and 2.31 at 90% confidence. The expansion factor is 1.6 at 95% confidence and 1.5 at 90% confidence. What sample size should the auditor use?

- 60
  > This ignores the expected misstatement (\$4,000,000 × 3.00 ÷ \$200,000 = 60). Expecting misstatement calls for a larger sample.
- 69
  > This subtracts the \$25,000 of expected misstatement without the expansion factor (\$4,000,000 × 3.00 ÷ \$175,000 = 68.6, rounded up). The expected misstatement is first multiplied by 1.6.
- [o] 75
  > The denominator is \$200,000 - (\$25,000 × 1.6) = \$160,000, and \$4,000,000 × 3.00 ÷ \$160,000 = 75.
- 96
  > This multiplies the expected misstatement by the reliability factor (\$25,000 × 3.00 = \$75,000) instead of the expansion factor, leaving \$125,000 in the denominator.

With expected misstatement, the sample size is the recorded balance times the reliability factor for zero misstatements, divided by tolerable misstatement less the expected misstatement times the expansion factor. A 5% risk of incorrect acceptance means 95% confidence, so the factors are 3.00 and 1.6: \$200,000 - (\$25,000 × 1.6) = \$160,000, and \$4,000,000 × 3.00 ÷ \$160,000 = 75. The sampling interval is \$4,000,000 ÷ 75, about \$53,333. The 90% factors do not apply.

</MultipleChoice>

#### Selecting the Sample {/* #selecting-the-sample */}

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

The auditor found only \$5,500 of actual misstatement, but the best estimate of misstatement in the population is \$21,500. That projection is still only a point estimate, so the auditor adds an **allowance for sampling risk** to get the **upper misstatement limit**:

$$
\text{Upper Misstatement Limit} = \text{Projected Misstatement} + \text{Basic Precision} + \text{Incremental Allowance}
$$

- **Basic precision** is the allowance the auditor would need even if the sample contained no misstatements: the reliability factor for zero misstatements times the interval, here 3.00 × \$50,000 = \$150,000.
- The **incremental allowance** covers the extra uncertainty each misstatement adds. The auditor ranks the projected misstatements of items smaller than the interval from largest to smallest and multiplies each by the increase in the reliability factor for one more misstatement, minus 1. At 95% confidence the factors for zero, one, and two misstatements are 3.00, 4.75, and 6.30, so the multipliers are 0.75 (4.75 - 3.00 - 1) and 0.55 (6.30 - 4.75 - 1). Customer C's \$12,500 × 0.75 = \$9,375, and Customer B's \$5,000 × 0.55 = \$2,750, for a total of \$12,125. Customer A gets no allowance, because every dollar of it was tested.

The upper misstatement limit is \$21,500 + \$150,000 + \$12,125 = \$183,625, which exceeds the \$150,000 tolerable misstatement. In fact, basic precision alone used up the entire tolerable misstatement, so any misstatement at all would have pushed the limit over. (Had the sample turned up no misstatements, the limit would have been exactly \$150,000, and the auditor could have accepted the balance.) The auditor cannot conclude that receivables are fairly stated at 95% confidence and would ask Polar Inc. to investigate and correct the population, perform additional testing, or propose an adjustment. Had the auditor expected some misstatement during planning, the sample would have been larger and left room for these findings.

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

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00644">

The auditor of Kodiak Corp. uses PPS sampling to test accounts receivable at 95% confidence, with a sampling interval of \$60,000 and tolerable misstatement of \$180,000. The reliability factors at 95% confidence are 3.00 for zero misstatements and 4.75 for one misstatement. The only misstatement found is in a customer balance recorded at \$15,000 with an audited amount of \$12,000. What is the upper misstatement limit?

- \$185,250
  > This uses the \$3,000 actually found instead of projecting it. The balance is smaller than the interval, so its 20% tainting is applied to the \$60,000 interval, giving a projected misstatement of \$12,000.
- \$192,000
  > This adds the projected misstatement (\$12,000) to basic precision (\$180,000) but leaves out the incremental allowance for the misstatement found.
- [o] \$201,000
  > Projected misstatement of \$12,000, plus basic precision of \$180,000 (3.00 × \$60,000), plus an incremental allowance of \$9,000 (\$12,000 × 0.75).
- \$213,000
  > This multiplies the projected misstatement by the full increase in the reliability factor (1.75) instead of the increase minus 1 (0.75). The projected misstatement itself is already counted once.

The balance of \$15,000 is smaller than the \$60,000 interval, so its misstatement is projected: the tainting is \$3,000 ÷ \$15,000 = 20%, and 20% × \$60,000 = \$12,000. Basic precision is 3.00 × \$60,000 = \$180,000. The incremental allowance is \$12,000 × (4.75 - 3.00 - 1) = \$9,000. The upper misstatement limit is \$12,000 + \$180,000 + \$9,000 = \$201,000. It exceeds the \$180,000 tolerable misstatement, so the auditor cannot conclude at 95% confidence that receivables are not materially misstated.

</MultipleChoice>

### Advantages and Disadvantages {/* #advantages-and-disadvantages */}

PPS is popular because it is efficient when few misstatements are expected. It automatically emphasizes large items, so no separate stratification step is needed. Its sample size does not depend on the population's standard deviation, which the auditor would otherwise have to estimate. Sample selection can begin before the complete population is available, for example by applying the interval to transactions as they are processed.

The weaknesses come from the same design. Items recorded at small amounts are unlikely to be selected, and items recorded at zero (or not recorded at all) cannot be selected, so PPS is poorly suited to finding **understatements**. Credit balances in a debit population need separate treatment. When many misstatements exist, the allowance for sampling risk grows quickly and the projection can be overly conservative.

:::warning

PPS is well suited to testing for **overstatement**, such as the existence of receivables, and poorly suited to testing for **understatement**, such as the completeness of payables. An unrecorded liability has no recorded dollars, so it has no chance of being selected.

:::

<MultipleChoice id="MCQ-AUD-00645">

The auditor of Bear Co. is deciding which of four substantive tests of details to perform with probability-proportional-to-size sampling. For which test would PPS sampling be **least** appropriate?

- [o] Testing the completeness of Bear's accounts payable
  > PPS selects recorded dollars, so a liability recorded at too small an amount is unlikely to be chosen and one not recorded at all cannot be. It is poorly suited to finding understatements.
- Testing the existence of Bear's accounts receivable
  > Existence is an overstatement concern, and PPS is well suited to it: every recorded dollar has a chance of selection, and large balances are certain to be tested.
- Testing a population in which few misstatements are expected
  > PPS is most efficient when few misstatements are expected. Many expected misstatements make its allowance for sampling risk grow quickly.
- Testing inventory pricing where a few large items dominate the balance
  > PPS automatically emphasizes large items, so it handles a population dominated by large balances without a separate stratification step.

Because PPS treats each recorded dollar as a sampling unit, the chance that an item is selected is proportional to its recorded amount. That makes PPS well suited to testing for overstatement, such as the existence of receivables, and efficient when few misstatements are expected. Items recorded at small amounts are unlikely to be selected, and unrecorded items cannot be, so PPS is poorly suited to testing for understatement, such as the completeness of payables. Credit balances in a debit population need separate treatment.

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

</MultipleChoice>

### Difference Estimation {/* #difference-estimation */}

The auditor computes the average difference between audited and recorded values in the sample and projects it to the population:

$$
\text{Estimated Population Misstatement} = \text{Mean Difference per Item} \times \text{Number of Items in Population}
$$

If 80 of Polar Inc.'s fixed asset records show an average overstatement of \$45 and the population has 2,000 items, the estimated overstatement is \$45 × 2,000 = \$90,000. Difference estimation works best when misstatements are **roughly constant in dollar amount**, regardless of item size.

Both ratio and difference estimation need the recorded value of each item, and both need a reasonable number of misstatements in the sample to produce a reliable estimate. When the sample contains few or no misstatements, PPS is usually the better choice.

| Feature | Mean-per-unit | Ratio estimation | Difference estimation |
|---|---|---|---|
| Needs recorded value of each item? | No | Yes | Yes |
| Works best when misstatements are | Not applicable | Proportional to item size | Similar in dollar amount |
| Relative sample size | Largest | Smaller | Smaller |
| Usable when detailed records are unreliable? | Yes | No | No |

<MultipleChoice id="MCQ-AUD-00648">

Panda Industries' perpetual inventory records list a recorded cost for each of its 6,000 items, and the auditor has tested the records and found them reliable. From prior years, the auditor expects to find many pricing errors, and those errors have been roughly proportional to each item's recorded cost: larger items have had larger errors. Which variables sampling method is most appropriate?

- Difference estimation
  > Difference estimation works best when misstatements are about the same dollar amount regardless of item size. Here they grow with the size of the item.
- Mean-per-unit estimation
  > Mean-per-unit ignores the recorded amounts, which makes it the choice when records are unreliable. With reliable records, it needs a larger sample than ratio estimation for the same precision.
- Probability-proportional-to-size sampling
  > PPS is efficient when few misstatements are expected. With many expected, its allowance for sampling risk grows quickly and the sample becomes large and conservative.
- [o] Ratio estimation
  > Ratio estimation applies the sample's ratio of audited to recorded value to the population's recorded total, which fits misstatements that are proportional to item size.

The classical methods differ in what they assume about misstatements. Mean-per-unit uses only audited values and works even when records are unreliable. Ratio and difference estimation use each item's recorded value and need a reasonable number of misstatements in the sample: ratio estimation when misstatements are proportional to recorded amounts, difference estimation when they are similar in dollar amount. PPS suits populations in which few misstatements, mostly overstatements, are expected.

</MultipleChoice>

### The Decision Rule {/* #the-decision-rule */}

The auditor compares the client's recorded amount to the confidence interval around the estimate. The width of that interval, called **precision** (the allowance for sampling risk in classical sampling), depends on the confidence level, the variability of the sample, and the sample size: a larger sample or a less variable population gives a tighter interval. Suppose the auditor estimates Kodiak Partners' receivables at \$4,850,000 with a precision of ±\$200,000, giving an interval of \$4,650,000 to \$5,050,000. The recorded balance of \$4,920,000 falls inside the interval, so the auditor concludes the balance is not materially misstated. A recorded amount outside the interval would mean the balance may be materially misstated, and the auditor would investigate further or propose an adjustment.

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

</MultipleChoice>

---

## Projecting Misstatements from a Nonstatistical Sample {/* #projecting-misstatements-from-a-nonstatistical-sample */}

Whatever the method, the auditor must project the misstatements found in the sample to the population. A sample's known misstatements are never the whole answer. In a nonstatistical sample, a common approach is the ratio of misstatement to the dollars sampled.

Bear Co.'s accounts payable total \$2,000,000. The auditor tests items totaling \$400,000 and finds \$6,000 of misstatement, a rate of 1.5%. The projected misstatement is 1.5% × \$2,000,000 = \$30,000. (Difference projection works the same way, using the average misstatement per item instead.)

When the auditor has also tested some items in full, such as every balance above a threshold, those items are not part of the sample. Their misstatements are added as found, not projected, and the sample's misstatement rate is applied only to the part of the population the sample was drawn from.

The auditor then compares projected misstatement to tolerable misstatement. If projected misstatement exceeds tolerable misstatement, the sample does not support the recorded amount. If it is well below, as \$30,000 is below a tolerable misstatement of \$100,000, the auditor can usually conclude the account is not materially misstated. If it is close, a nonstatistical sample cannot measure the remaining sampling risk, so the auditor generally performs more testing or asks the client to investigate and correct the population. The projected misstatement, not just the \$6,000 actually found, goes onto the summary of misstatements described in [Misstatements and Internal Control Deficiencies](../completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies.md).

<MultipleChoice id="MCQ-AUD-00651">

Panda Industries' accounts payable total \$3,000,000. The auditor tests all 10 balances over \$100,000, which total \$1,200,000, and finds overstatements of \$8,000. From the remaining \$1,800,000, the auditor selects a nonstatistical sample of balances with recorded amounts totaling \$360,000 and finds overstatements of \$4,500. Using the ratio of misstatement to dollars sampled, what is the total projected misstatement for accounts payable?

- \$12,500
  > This is only the misstatement actually found (\$8,000 + \$4,500). The \$4,500 found in the sample must be projected to the \$1,800,000 it was drawn from.
- [o] \$30,500
  > The sample's rate is \$4,500 ÷ \$360,000 = 1.25%, and 1.25% of the \$1,800,000 it was drawn from is \$22,500. The \$8,000 in the items tested in full is added as found.
- \$37,500
  > This applies the 1.25% rate to the whole \$3,000,000, including the balances tested in full. Those items were not part of the sample, so their actual misstatement is used instead of a projection.
- \$45,500
  > This applies the 1.25% rate to the whole \$3,000,000 and then adds the \$8,000 as well, counting the large balances twice.

Items tested 100% are not sampled, so their misstatements are not projected: the \$8,000 is used as found. The sample was drawn from the remaining \$1,800,000, so its misstatement rate of \$4,500 ÷ \$360,000 = 1.25% is applied to that amount, giving \$22,500. Total projected misstatement is \$8,000 + \$22,500 = \$30,500, which the auditor compares with tolerable misstatement and carries to the summary of misstatements.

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

</MultipleChoice>

### Misstatements That Look Isolated {/* #misstatements-that-look-isolated */}

Now and then a misstatement found in a sample looks like a one-off, such as a pallet counted twice on the one day a scanner malfunctioned. AU-C 530 gives the auditor no option to set it aside. The auditor investigates the **nature and cause** of every deviation and misstatement, evaluates its possible effect on the rest of the audit, and projects the sample's misstatements to the population, the one-off included. PCAOB standards also require projection with no such exception. A convincing explanation from management does not change this, and neither does the misstatement's size.

The rule is a deliberate difference from the international standard. ISA 530 lets the auditor treat a misstatement as an **anomaly**, and leave it out of the projection, in extremely rare circumstances and with a high degree of certainty that it is not representative of the population. The Auditing Standards Board left that option out because auditors would not read those terms consistently and could misuse them.

Knowing the cause is still useful. When several misstatements share a feature, such as a type of transaction, a location, or a period, the auditor may identify every item with that feature and extend its procedures to those items.

**Example.** Honey Entertainment's inventory is recorded at \$2,400,000. A nonstatistical sample of items with recorded amounts of \$300,000 turns up \$3,000 of pricing errors and a \$5,000 overstatement from a pallet counted twice when a handheld scanner malfunctioned during the year-end count. The auditor examines every count recorded on that scanner and finds no other errors. The double count is projected all the same: \$8,000 ÷ \$300,000 × \$2,400,000 = \$64,000. Projecting the pricing errors alone would have given only \$24,000.

<MultipleChoice id="MCQ-AUD-01889">

Kodiak Partners, a nonissuer, has accounts receivable of \$3,600,000, and no balances were tested in full. The auditor's nonstatistical sample of balances with recorded amounts of \$400,000 contains \$2,000 of pricing errors and one \$6,000 invoice that was billed twice when the billing system restarted after a power failure. The auditor examined every invoice billed that day and found no other duplicates. Using the ratio of misstatement to dollars sampled, what is the total projected misstatement?

- \$18,000
  > This projects the pricing errors (0.5% of \$3,600,000) but drops the duplicate invoice. Every misstatement in the sample counts, even one whose cause seems isolated.
- \$24,000
  > This projects the pricing errors and adds the duplicate as found, the way ISA 530 treats a proven anomaly. AU-C 530 has no such exception.
- [o] \$72,000
  > All of the misstatement in the sample is projected: \$8,000 ÷ \$400,000 = 2%, and 2% of \$3,600,000 is \$72,000.
- \$78,000
  > This projects the duplicate with the pricing errors and then adds it again as found, counting the invoice twice.

The auditor of a nonissuer follows AU-C 530, which requires the sample's misstatements to be projected and makes no exception for one that looks isolated. The sample's rate is (\$2,000 + \$6,000) ÷ \$400,000 = 2%, and 2% × \$3,600,000 = \$72,000, which the auditor compares with tolerable misstatement. Examining every invoice billed on the day of the power failure helps the auditor understand the cause and its reach, but it does not change the projection.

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

Under AU-C 530, the auditor investigates the nature and cause of the misstatements in a sample and projects them to the population, with no exception for one that seems isolated. The cause still guides the work. Every invoice the temporary clerk prepared shares the same possible source of error, so the auditor may identify those invoices and extend its procedures to them, and it considers what the error says about supervision and review in the billing department.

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

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00656">

The auditor of Kodiak Corp. plans a test of details of the existence of receivables, recorded at \$4,500,000 over 1,800 customer accounts. Kodiak's records are reliable and few misstatements are expected. The auditor has no reliable estimate of the population's standard deviation, and it wants to start selecting items at an interim date by applying a sampling interval to invoices as they are posted. Which sampling method fits best?

- Mean-per-unit estimation
  > Mean-per-unit ignores recorded values and needs an estimate of the standard deviation to set its sample size, which is usually the largest of the methods.
- Ratio estimation
  > Ratio estimation needs a reasonable number of misstatements in the sample to give a reliable estimate, and few are expected here.
- Difference estimation
  > Like ratio estimation, difference estimation needs a reasonable number of misstatements, and its sample size also depends on the population's variability.
- [o] Monetary unit sampling
  > Monetary unit (PPS) sampling is efficient when few misstatements are expected, needs no estimate of the standard deviation, and lets selection begin before the full population is available.

PPS sampling, also called monetary unit sampling, fits every feature here. It is efficient when few misstatements are expected, its sample size does not depend on the population's standard deviation, it is well suited to testing for overstatement, such as the existence of receivables, and selection can begin before the complete population is available. The classical methods rely on the normal distribution, so their sample sizes depend on an estimate of variability, and ratio and difference estimation also need a reasonable number of misstatements in the sample.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00657">

The auditor of Cub Entertainment uses difference estimation to test accounts receivable, recorded at \$5,200,000 over 3,000 customer accounts. A random sample of 120 accounts has a recorded total of \$180,000 and an audited total of \$176,400. At the planned confidence level, the precision (allowance for sampling risk) is ±\$60,000. What is the estimated audited value of the receivables, and does the recorded balance fall inside or outside the confidence interval, respectively?

- [o] \$5,110,000; outside
  > The average overstatement of \$30 per account projects to \$90,000, so the estimate is \$5,110,000. The interval of \$5,050,000 to \$5,170,000 does not include the recorded \$5,200,000.
- \$5,110,000; inside
  > The estimate is right, but this treats the full width of the interval (\$120,000) as the distance from the estimate. The interval is \$5,110,000 ± \$60,000, which stops at \$5,170,000.
- \$5,196,400; inside
  > This subtracts only the \$3,600 found in the sample from the recorded total. The average difference per account must be projected to all 3,000 accounts.
- \$5,290,000; outside
  > This adds the projected \$90,000 instead of subtracting it. The audited values in the sample are lower than the recorded values, so receivables are overstated.

Difference estimation projects the average difference per item to the population. The sample's audited values are \$3,600 below its recorded values, an average overstatement of \$3,600 ÷ 120 = \$30 per account, or \$30 × 3,000 = \$90,000 for the population. The estimated audited value is \$5,200,000 - \$90,000 = \$5,110,000, and the confidence interval is \$5,050,000 to \$5,170,000. The recorded \$5,200,000 falls outside it, so the balance may be materially misstated, and the auditor would investigate further or propose an adjustment.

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

</MultipleChoice>
