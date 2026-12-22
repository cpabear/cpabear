---
chapter: aud-sampling-for-substantive-tests
---

## sample-size-factors
title: Sample size factors for details
section: tolerable-misstatement-and-sample-size

In a test of details, what happens to the sample size when each of these rises: tolerable misstatement, expected misstatement, and the acceptable risk of incorrect acceptance?

???

- Tolerable misstatement: sample size **decreases**
- Expected misstatement: sample size **increases**
- Acceptable risk of incorrect acceptance: sample size **decreases**

## classical-only-factors
title: Factors in classical methods only
section: tolerable-misstatement-and-sample-size

Which two factors drive sample size only in classical variables sampling, and in which direction?

???

1. **Variability of the population:** a larger standard deviation means a larger sample.
2. **Acceptable risk of incorrect rejection:** a lower acceptable risk means a larger sample.

## nonstatistical-sample-size
title: Sizing a nonstatistical sample
section: sizing-a-nonstatistical-sample

Panda Industries' receivables total \$3,000,000, including \$1,000,000 of large balances the auditor will test in full. Tolerable misstatement is \$50,000, and the assurance factor is 1.5. What is the sample size?

???

**60 balances**, plus the large ones tested in full.

(\$3,000,000 - \$1,000,000) ÷ \$50,000 × 1.5 = 40 × 1.5 = 60

Items tested in full are not part of the sample, so their amount comes out of the population first.

## pps-sampling-unit
title: Sampling unit in PPS
section: probability-proportional-to-size-pps-sampling

In probability-proportional-to-size (PPS) sampling, what is the sampling unit, and how much more likely is a \$30,000 balance to be selected than a \$2,000 balance?

???

**Each individual dollar.** The \$30,000 balance is **15 times** as likely to be selected.

When a dollar is selected, the auditor tests the whole item that contains it.

## pps-size-and-interval
title: PPS sample size and interval
section: sample-size-and-sampling-interval

Receivables are recorded at \$4,000,000. Tolerable misstatement is \$120,000, the reliability factor is 3.00, and no misstatements are expected. Compute the PPS sampling interval and sample size.

???

- **Interval:** \$120,000 ÷ 3.00 = **\$40,000**
- **Sample size:** \$4,000,000 ÷ \$40,000 = **100**

Or start with the size: \$4,000,000 × 3.00 ÷ \$120,000 = 100.

## certain-selection
title: Items certain to be selected
section: sample-size-and-sampling-interval

Which items are certain to be selected in a PPS sample?

???

**Every item recorded at the sampling interval or more**, whatever the random start. That is why PPS automatically tests every large item.

## pps-expected-misstatement
title: PPS sample size with expected misstatement
section: sample-size-when-misstatements-are-expected

Receivables are \$3,000,000, tolerable misstatement \$140,000, and expected misstatement \$25,000. The reliability factor is 3.00 and the expansion factor 1.6. What is the PPS sample size?

???

**90 items.**

1. Set aside room for expected misstatement: \$140,000 - (\$25,000 × 1.6) = \$100,000.
2. \$3,000,000 × 3.00 ÷ \$100,000 = 90.

Expected misstatement shrinks the interval and enlarges the sample.

## pps-selection
title: Selecting items with PPS
section: selecting-the-sample

The sampling interval is \$10,000 and the random start \$3,000. Which customers are selected?

| Customer | Recorded |
|---|---:|
| A | \$2,500 |
| B | 6,000 |
| C | 4,000 |
| D | 5,000 |
| E | 9,000 |

???

**B, D, and E.** The selected dollars are \$3,000, \$13,000, and \$23,000.

| Customer | Cumulative | Selected |
|---|---:|---:|
| A | \$2,500 | |
| B | 8,500 | \$3,000 |
| C | 12,500 | |
| D | 17,500 | \$13,000 |
| E | 26,500 | \$23,000 |

## projection-rule
title: Projecting a PPS misstatement
section: evaluating-a-pps-sample

In a PPS sample, how is a misstatement projected when the item is smaller than the sampling interval, and when it is at least as large?

???

- **Smaller:** tainting percentage (misstatement ÷ recorded amount) × the interval
- **At least the interval:** use the misstatement **as found**, because every dollar of the item was effectively tested

## projection-computation
title: Computing projected misstatement
section: evaluating-a-pps-sample

The sampling interval is \$20,000. The auditor finds two overstatements. What is the total projected misstatement?

| Item | Recorded | Audited |
|---|---:|---:|
| X | \$4,000 | \$3,000 |
| Y | 30,000 | 28,000 |

???

**\$7,000.**

- **X:** tainting is \$1,000 ÷ \$4,000 = 25%, and 25% × \$20,000 = \$5,000
- **Y:** larger than the interval, so \$2,000 as found

## upper-misstatement-limit
title: Upper misstatement limit
section: evaluating-a-pps-sample

What three amounts make up the upper misstatement limit in a PPS sample?

???

1. **Projected misstatement**
2. **Basic precision:** the reliability factor for zero misstatements × the interval
3. **Incremental allowance** for each misstatement in an item smaller than the interval

The last two together are the allowance for sampling risk.

## basic-precision
title: PPS sample with no misstatements
section: evaluating-a-pps-sample

A PPS sample has an interval of \$40,000 and a reliability factor of 3.00. The auditor finds no misstatements. What is the upper misstatement limit?

???

**\$120,000**, which is all basic precision: 3.00 × \$40,000.

The limit is not zero, because the auditor did not test the whole population.

## uml-computation
title: Evaluating a PPS sample
section: evaluating-a-pps-sample

The interval is \$20,000, and tolerable misstatement \$70,000. One misstatement, in an item smaller than the interval, projects to \$5,000. Reliability factors are 3.00 for zero misstatements and 4.75 for one. Can the auditor accept the balance?

???

**Yes.** The upper misstatement limit of \$68,750 is below \$70,000.

- Projected misstatement: \$5,000
- Basic precision: 3.00 × \$20,000 = \$60,000
- Incremental allowance: \$5,000 × (4.75 - 3.00 - 1) = \$3,750

## pps-advantages
title: Advantages of PPS sampling
section: advantages-and-disadvantages

Name four advantages of PPS sampling.

???

1. It is efficient when **few misstatements** are expected.
2. It emphasizes **large items** automatically, so no separate stratification is needed.
3. Its sample size does not depend on the population's **standard deviation**.
4. Selection can begin **before the complete population is available**.

## pps-understatement
title: PPS and unrecorded payables
section: advantages-and-disadvantages

Why is PPS sampling poorly suited to testing the completeness of accounts payable?

???

**An unrecorded liability has no recorded dollars, so it has no chance of being selected.** Understated items are also less likely to be selected.

PPS is well suited to tests for **overstatement**, such as the existence of receivables.

## mean-per-unit
title: Mean-per-unit estimation
section: mean-per-unit-estimation

The auditor tests 60 of Koala Co.'s 4,000 inventory items. Their average audited value is \$120, and their average recorded value \$125. What does mean-per-unit estimation give as the population's value?

???

**\$480,000** (\$120 × 4,000).

Recorded values are not used, so the method works even when the client's detailed records are unreliable. It usually needs the largest sample of the classical methods.

## ratio-estimation
title: Ratio estimation
section: ratio-estimation

Sampled receivables are recorded at \$200,000 and audited at \$190,000. The population is recorded at \$2,000,000. What is its estimated value under ratio estimation?

???

**\$1,900,000.** The ratio of audited to recorded value is \$190,000 ÷ \$200,000 = 0.95, and 0.95 × \$2,000,000 = \$1,900,000.

## difference-estimation
title: Difference estimation
section: difference-estimation

A sample of 50 items is overstated by \$1,500 in total. The population has 3,000 items. What misstatement does difference estimation project?

???

**\$90,000 overstatement.** The mean difference is \$1,500 ÷ 50 = \$30 per item, and \$30 × 3,000 = \$90,000.

## choosing-variables-method
title: Choosing a variables sampling method
section: difference-estimation

Which method fits each case: misstatements proportional to item size, misstatements of similar dollar amounts, unreliable detailed records, and few or no misstatements expected?

???

- Proportional to size: **ratio estimation**
- Similar dollar amounts: **difference estimation**
- Unreliable detailed records: **mean-per-unit**
- Few or no misstatements: **PPS**

## classical-decision-rule
title: Decision rule in classical sampling
section: the-decision-rule

The auditor estimates a balance at \$3,000,000 with precision of ±\$100,000. The client's recorded balance is \$3,150,000. What does the auditor conclude?

???

**The balance may be materially misstated.** The recorded amount falls outside the interval of \$2,900,000 to \$3,100,000, so the auditor investigates further or proposes an adjustment.

## stratification
title: Stratification
section: stratification

What is stratification, and why does it reduce the sample size?

???

Dividing a population into groups of similar items, usually by dollar size, and sampling each group separately.

Items within a stratum are more alike, so **variability falls**, and a smaller total sample achieves the same precision. It matters most for classical variables sampling.

## projection-with-items-tested-in-full
title: Projecting when some items are tested in full
section: projecting-misstatements-from-a-nonstatistical-sample

Payables total \$1,000,000. The auditor tests \$200,000 of large items in full and finds \$5,000 of misstatement. A nonstatistical sample of \$100,000 from the rest has \$2,000. What is total projected misstatement?

???

**\$21,000.**

1. Sample rate: \$2,000 ÷ \$100,000 = 2%.
2. Project to the population sampled: 2% × \$800,000 = \$16,000.
3. Add the \$5,000 from the items tested in full, **as found**.

## projected-vs-tolerable
title: Concluding on a nonstatistical sample
section: projecting-misstatements-from-a-nonstatistical-sample

A nonstatistical sample's projected misstatement is below tolerable misstatement but close to it. What does the auditor generally do, and why?

???

**Perform more testing, or ask the client to investigate and correct the population.** A nonstatistical sample cannot measure the sampling risk that remains.

If the projection is well below tolerable misstatement, the auditor can usually accept the balance.
