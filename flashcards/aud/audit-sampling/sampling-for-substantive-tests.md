---
chapter: aud-sampling-for-substantive-tests
---

## sample-size-factors
title: Sample size factors for details
section: tolerable-misstatement-and-sample-size

Tests of details: sample size as three factors rise

???

- Tolerable misstatement: sample size **decreases**
- Expected misstatement: sample size **increases**
- Acceptable risk of incorrect acceptance: sample size **decreases**

## classical-only-factors
title: Factors in classical methods only
section: tolerable-misstatement-and-sample-size

Classical variables sampling: two unique size factors

???

1. **Variability of the population:** a larger standard deviation means a larger sample.
2. **Acceptable risk of incorrect rejection:** a lower acceptable risk means a larger sample.

## nonstatistical-sample-size
title: Sizing a nonstatistical sample
section: sizing-a-nonstatistical-sample

Receivables \$3,000,000, of which \$1,000,000 tested in full. Tolerable \$50,000, assurance factor 1.5.

Nonstatistical sample size?

???

**60 balances**, plus the large ones tested in full.

(\$3,000,000 - \$1,000,000) ÷ \$50,000 × 1.5 = 40 × 1.5 = 60

Items tested in full are not part of the sample, so their amount comes out of the population first.

## pps-sampling-unit
title: Sampling unit in PPS
section: probability-proportional-to-size-pps-sampling

PPS: sampling unit, and odds for \$30,000 vs. \$2,000 balances

???

**Each individual dollar.** The \$30,000 balance is **15 times** as likely to be selected.

When a dollar is selected, the auditor tests the whole item that contains it.

## pps-size-and-interval
title: PPS sample size and interval
section: sample-size-and-sampling-interval

PPS: recorded \$4,000,000, tolerable misstatement \$120,000, none expected, reliability factor 3.00.

Interval and sample size?

???

- **Interval:** \$120,000 ÷ 3.00 = **\$40,000**
- **Sample size:** \$4,000,000 ÷ \$40,000 = **100**

Or start with the size: \$4,000,000 × 3.00 ÷ \$120,000 = 100.

## certain-selection
title: Items certain to be selected
section: sample-size-and-sampling-interval

PPS: which items are certain to be selected?

???

**Every item recorded at the sampling interval or more**, whatever the random start. That is why PPS automatically tests every large item.

## pps-expected-misstatement
title: PPS sample size with expected misstatement
section: sample-size-when-misstatements-are-expected

PPS: recorded \$3,000,000, tolerable \$140,000, expected \$25,000, reliability factor 3.00, expansion factor 1.6.

Sample size?

???

**90 items.**

1. Set aside room for expected misstatement: \$140,000 - (\$25,000 × 1.6) = \$100,000.
2. \$3,000,000 × 3.00 ÷ \$100,000 = 90.

Expected misstatement shrinks the interval and enlarges the sample.

## pps-selection
title: Selecting items with PPS
section: selecting-the-sample

PPS interval \$10,000, random start \$3,000. Which customers are selected?

| Customer | Recorded |
|---|---:|
| A | \$2,500 |
| B | 6,000 |
| C | 4,000 |
| D | 5,000 |

???

**B and D.** The selected dollars are \$3,000 and \$13,000.

The cumulative totals are \$2,500 (A), \$8,500 (B), \$12,500 (C), and \$17,500 (D), so the first selected dollar falls in B and the second in D.

## projection-rule
title: Projecting a PPS misstatement
section: evaluating-a-pps-sample

PPS projection: item below vs. at or above the interval

???

- **Smaller:** tainting percentage (misstatement ÷ recorded amount) × the interval
- **At least the interval:** use the misstatement **as found**, because every dollar of the item was effectively tested

## projection-computation
title: Computing projected misstatement
section: evaluating-a-pps-sample

PPS interval \$20,000. Total projected misstatement?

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

PPS upper misstatement limit: three amounts

???

1. **Projected misstatement**
2. **Basic precision:** the reliability factor for zero misstatements × the interval
3. **Incremental allowance** for each misstatement in an item smaller than the interval

The last two together are the allowance for sampling risk.

## basic-precision
title: PPS sample with no misstatements
section: evaluating-a-pps-sample

PPS interval \$40,000, reliability factor 3.00, no misstatements found.

Upper misstatement limit?

???

**\$120,000**, which is all basic precision: 3.00 × \$40,000.

The limit is not zero, because the auditor did not test the whole population.

## uml-computation
title: Evaluating a PPS sample
section: evaluating-a-pps-sample

PPS interval \$20,000, tolerable \$70,000. One misstatement, item below interval, projects to \$5,000. Factors 3.00 (zero), 4.75 (one).

Accept balance?

???

**Yes.** The upper misstatement limit of \$68,750 is below \$70,000.

- Projected misstatement: \$5,000
- Basic precision: 3.00 × \$20,000 = \$60,000
- Incremental allowance: \$5,000 × (4.75 - 3.00 - 1) = \$3,750

## pps-advantages
title: Advantages of PPS sampling
section: advantages-and-disadvantages

Four advantages of PPS sampling

???

1. It is efficient when **few misstatements** are expected.
2. It emphasizes **large items** automatically, so no separate stratification is needed.
3. Its sample size does not depend on the population's **standard deviation**.
4. Selection can begin **before the complete population is available**.

## pps-understatement
title: PPS and unrecorded payables
section: advantages-and-disadvantages

Why PPS poorly tests the completeness of payables

???

**An unrecorded liability has no recorded dollars, so it has no chance of being selected.** Understated items are also less likely to be selected.

PPS is well suited to tests for **overstatement**, such as the existence of receivables.

## mean-per-unit
title: Mean-per-unit estimation
section: mean-per-unit-estimation

60 of 4,000 items tested. Average audited value \$120, recorded \$125.

Mean-per-unit estimate of the population?

???

**\$480,000** (\$120 × 4,000).

Recorded values are not used, so the method works even when the client's detailed records are unreliable. It usually needs the largest sample of the classical methods.

## ratio-estimation
title: Ratio estimation
section: ratio-estimation

Sample recorded at \$200,000, audited at \$190,000. Population recorded at \$2,000,000.

Ratio estimation value?

???

**\$1,900,000.** The ratio of audited to recorded value is \$190,000 ÷ \$200,000 = 0.95, and 0.95 × \$2,000,000 = \$1,900,000.

## difference-estimation
title: Difference estimation
section: difference-estimation

50 sampled items overstated by \$1,500 in total. Population: 3,000 items.

Difference estimation result?

???

**\$90,000 overstatement.** The mean difference is \$1,500 ÷ 50 = \$30 per item, and \$30 × 3,000 = \$90,000.

## choosing-variables-method
title: Choosing a variables sampling method
section: difference-estimation

Tests of details: best use of four sampling methods

???

- Proportional to size: **ratio estimation**
- Similar dollar amounts: **difference estimation**
- Unreliable detailed records: **mean-per-unit**
- Few or no misstatements: **PPS**

## classical-decision-rule
title: Decision rule in classical sampling
section: the-decision-rule

Classical sampling estimate: \$3,000,000 ± \$100,000. Recorded balance: \$3,150,000.

Conclusion?

???

**The balance may be materially misstated.** The recorded amount falls outside the interval of \$2,900,000 to \$3,100,000, so the auditor investigates further or proposes an adjustment.

## stratification
title: Stratification
section: stratification

Stratification in sampling

???

Dividing a population into groups of similar items, usually by dollar size, and sampling each group separately.

Items within a stratum are more alike, so **variability falls**, and a smaller total sample achieves the same precision. It matters most for classical variables sampling.

## projection-with-items-tested-in-full
title: Projecting when some items are tested in full
section: projecting-misstatements-from-a-nonstatistical-sample

Payables \$1,000,000. \$200,000 tested in full: \$5,000 misstated. \$100,000 sampled from the rest: \$2,000 misstated.

Total projected misstatement?

???

**\$21,000.**

1. Sample rate: \$2,000 ÷ \$100,000 = 2%.
2. Project to the population sampled: 2% × \$800,000 = \$16,000.
3. Add the \$5,000 from the items tested in full, **as found**.

## projected-vs-tolerable
title: Concluding on a nonstatistical sample
section: projecting-misstatements-from-a-nonstatistical-sample

Nonstatistical projection just under tolerable: do what?

???

**Perform more testing, or ask the client to investigate and correct the population.** A nonstatistical sample cannot measure the sampling risk that remains.

If the projection is well below tolerable misstatement, the auditor can usually accept the balance.

## isolated-looking-misstatement
title: Misstatement that looks like a one-off
section: misstatements-that-look-isolated

Sampled misstatement looks like a one-time error: project it?

???

**Yes.** AICPA and PCAOB standards give no option to leave it out, however small it is and however convincing management's explanation.

Knowing the cause still helps: the auditor can extend its procedures to every item that shares the feature.
