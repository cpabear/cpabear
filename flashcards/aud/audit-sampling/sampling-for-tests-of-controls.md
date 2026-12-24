---
chapter: aud-sampling-for-tests-of-controls
---

## approval-missing-amount-right
title: Missing approval, correct amount
section: how-attribute-sampling-works

Approval missing, amount right: a deviation?

???

**Yes.** In attribute sampling, each item is evaluated yes or no: either the control was performed as prescribed or it was not. The dollar amount of any misstatement does not matter.

## controls-not-sampled
title: Controls tested without sampling
section: how-attribute-sampling-works

Testing automated vs. undocumented controls

???

- **Automated control:** usually test one or a few instances, and rely on effective IT general controls for the rest.
- **No documentary trail:** use observation and inquiry.

## one-sample-many-attributes
title: One sample for several controls
section: testing-several-attributes-with-one-sample

One sample for three controls needing 60, 90, and 45 items: size?

???

**90**, the largest size any attribute requires.

The auditor evaluates each attribute **separately**, with its own deviation rate, upper deviation rate, and tolerable rate. One attribute can pass while another fails.

## population-covers-the-period
title: Period covered by the population
section: defining-the-population-and-sampling-unit

Control sampled through September, relied on all year: what else?

???

**Extend testing to the remaining months, or perform other procedures** to cover them. The results say nothing about October through December.

The population must include every item subject to the control during the period of planned reliance.

## sampling-unit-daily-review
title: Sampling unit for a daily control
section: defining-the-population-and-sampling-unit

Daily reconciliation review: population, sampling unit

???

- **Population:** all business days during the year
- **Sampling unit:** one day's reconciliation

The unit matches the way the control operates, so it is not an individual receipt.

## control-changes-midyear
title: Control replaced during the year
section: when-the-control-changes-during-the-period

Approval automated on July 1: how to test the full year?

???

**Treat each version as its own population:**

- **January to June:** an attribute sample of the items approved manually
- **July to December:** one or a few instances of the automated control, supported by effective IT general controls

Results from one control cannot stand in for the other.

## tolerable-deviation-rate
title: Tolerable deviation rate
section: tolerable-deviation-rate

Tolerable deviation rate

???

The **highest rate of deviation** the auditor can accept and still rely on the control at the planned level.

The more the auditor plans to rely on the control, the **lower** the tolerable rate and the larger the sample.

## sample-size-factors
title: Sample size factors for controls
section: factors-that-drive-sample-size

Attribute sampling: sample size as three factors rise

???

- Confidence level: sample size **increases**
- Tolerable deviation rate: sample size **decreases**
- Expected deviation rate: sample size **increases**

Only the tolerable rate moves in the opposite direction.

## population-size-effect
title: Effect of population size
section: factors-that-drive-sample-size

Population doubles: effect on attribute sample size

???

**Almost nothing.** Population size has little effect on the sample size, except for very small populations.

## expected-above-tolerable
title: Expected rate above the tolerable rate
section: factors-that-drive-sample-size

Expected deviations above tolerable: test the control?

???

**No.** The test cannot support reliance, so the auditor assesses control risk at the maximum and does not perform it.

## allowance-computation
title: Computing the allowance for sampling risk
section: step-2-determine-the-upper-deviation-rate

3 deviations in a sample of 150, upper deviation rate 5.1%.

Sample deviation rate, and allowance for sampling risk?

???

- **Sample deviation rate:** 3 ÷ 150 = **2%**
- **Allowance for sampling risk:** 5.1% - 2% = **3.1 percentage points**

The upper deviation rate is always the sample rate plus this allowance.

## zero-deviations
title: Sample with no deviations
section: step-2-determine-the-upper-deviation-rate

No sample deviations: is the upper deviation rate zero?

???

**No.** It is still above zero, because the auditor did not test the whole population. The allowance for sampling risk is added to a sample rate of 0%.

## reliance-decision
title: Deciding whether to rely
section: step-3-compare-to-the-tolerable-deviation-rate

Sample of 100, 3 deviations. Upper deviation rate 7.6% at 95% confidence, tolerable rate 7%.

Rely on the control as planned?

???

**No.** The upper deviation rate of 7.6% exceeds the 7% tolerable rate.

The trap is comparing the 3% sample rate with the tolerable rate. The decision always turns on the **upper** deviation rate.

## nature-of-deviations
title: Looking beyond the deviation rate
section: step-4-consider-the-nature-of-the-deviations

Upper deviation rate below tolerable: what else?

???

**The nature of the deviations:** whether they were intentional, cluster in one period or with one employee, or suggest management override or fraud.

A single deviation that points to fraud calls for investigation far beyond what the rate would suggest.

## nonstatistical-yardstick
title: Judging a nonstatistical control sample
section: evaluating-a-nonstatistical-sample

Nonstatistical control test: compare sample rate to what?

???

The **expected deviation rate** used to plan the sample. If the sample rate exceeds it, the auditor generally does not rely on the control as planned.

Being below the tolerable rate is not enough on its own, because the true rate could be higher than the sample shows.

## nonstatistical-decision
title: Nonstatistical sample decision
section: evaluating-a-nonstatistical-sample

Nonstatistical sample of 50, 2 deviations. Expected rate 2%, tolerable rate 8%.

Rely on the control as planned?

???

**Generally, no.** The sample rate is 2 ÷ 50 = 4%, which is below the 8% tolerable rate but **exceeds the 2% expected rate**. The risk that the true rate is above 8% is unacceptably high.

## control-fails-response
title: Response to a failed control test
section: when-the-control-fails

Upper deviation rate above tolerable: four responses

???

1. Reassess **control risk** at a higher level.
2. Expand **substantive procedures**.
3. Look for **other controls** that address the same risk and could be tested instead.
4. Evaluate the deviation as a **control deficiency**, which may need to be communicated.

## testing-more-items
title: Extending a failed sample
section: when-the-control-fails

Failed sample, more items tested: evaluate how?

???

**The original and additional items together, as one sample.** The auditor cannot discard the original deviations or keep adding items until the results look acceptable.

## discovery-sampling
title: Discovery sampling
section: discovery-sampling

Discovery sampling

???

It is attribute sampling designed to find **at least one deviation** if deviations exist at or above a very low (critical) rate.

It is used when the expected rate is near zero and a **single deviation would be significant**, such as an unauthorized wire transfer.

## discovery-sample-clean
title: Discovery sample with no deviations
section: sizing-a-discovery-sample

Discovery sample: 95% confidence, 3% critical rate, 99 payments, no deviations.

Conclusion?

???

With **95% confidence, the deviation rate is below 3%.** The auditor has not shown that it is zero.

If even one deviation had appeared, that conclusion would not be possible, and the auditor would typically stop sampling and investigate it directly.
