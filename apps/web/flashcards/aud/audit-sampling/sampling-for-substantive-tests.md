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

## items-to-test-in-full
title: Choosing items to test in full
section: which-items-to-test-in-full

Before sampling a balance: which items to test in full?

???

Items for which the auditor accepts **no sampling risk**:

- **Large:** its misstatement alone could reach tolerable misstatement
- **High risk, whatever its size:** such as a balance with a related party, or one long past due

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

## size-in-proportion
title: Tolerable amount vs. recorded balance
section: how-much-each-factor-moves-the-size

PPS, none expected: halve tolerable misstatement vs. halve the balance

???

- **Tolerable misstatement halved:** the sample **doubles**
- **Balance halved:** the sample **halves**
- **Both halved:** the **same** size

Only the balance divided by tolerable misstatement counts, times the reliability factor.

## expected-misstatement-growth
title: Rising expected misstatement
section: how-much-each-factor-moves-the-size

Expected misstatement climbs toward tolerable: effect on PPS sample size

???

It grows **faster and faster**. Each dollar expected, times the expansion factor, uses up tolerable misstatement, so less is left to divide by.

When a great deal is expected, a larger sample or an examination of every item may be appropriate.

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

## projecting-each-stratum
title: Projecting stratum by stratum
section: when-one-group-is-tested-in-full

Total projected misstatement, using the average per item?

| Group | Items | Tested | Misstated |
|---|---:|---:|---:|
| Large | 10 | 10 | \$5,000 |
| Medium | 200 | 40 | 800 |
| Small | 2,000 | 50 | 100 |

???

**\$13,000.**

- **Large:** tested in full, so \$5,000 as found
- **Medium:** \$800 ÷ 40 = \$20, and \$20 × 200 = \$4,000
- **Small:** \$100 ÷ 50 = \$2, and \$2 × 2,000 = \$4,000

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

## nonstatistical-sample-steps
title: Steps of a nonstatistical sample
section: one-nonstatistical-sample-from-start-to-finish

Nonstatistical sample of balances: five steps

???

1. Test the large and high-risk items **in full**.
2. **Size** the sample from the amount that is left.
3. **Divide** it among groups of similar items.
4. **Pick** the items so that every one has a chance.
5. **Project** each group on its own, and add the misstatements in the items tested in full.

## sampled-balances-below-average
title: Sampled balances below the average
section: one-nonstatistical-sample-from-start-to-finish

Sampled balances smaller than average: ratio or difference projection?

???

**Ratio**, when misstatements grow with the balance. It projects the rate per dollar, so it allows for the small balances in the sample.

The difference method projects an average per balance, which here comes out **too low**.

## projection-above-expected
title: Projected vs. expected misstatement
section: judging-the-result-without-a-computed-allowance

Nonstatistical projection below tolerable but above expected: accept?

???

**Not automatically.** The auditor may conclude that the sampling risk is unacceptable and get more evidence. The sample was sized for less misstatement than it found.

## unsupported-balance-in-sample
title: Sampled balance with no support
section: judging-the-result-without-a-computed-allowance

Sample of \$40,000 from \$800,000: \$400 misstated, and one more balance of \$600 has no evidence at all.

Ratio projection?

???

**\$20,000.**

1. Count the unsupported balance as a misstatement: \$400 + \$600 = \$1,000.
2. Find the rate: \$1,000 ÷ \$40,000 = 2.5%.
3. Project it: 2.5% × \$800,000 = \$20,000.
