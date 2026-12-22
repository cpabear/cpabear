---
chapter: aud-sampling-for-tests-of-controls
---

## approval-missing-amount-right
title: Missing approval, correct amount
section: how-attribute-sampling-works

A sampled payment lacks the required approval, but the amount is right and the vendor is real. Is it a deviation?

???

**Yes.** In attribute sampling, each item is evaluated yes or no: either the control was performed as prescribed or it was not. The dollar amount of any misstatement does not matter.

## controls-not-sampled
title: Controls tested without sampling
section: how-attribute-sampling-works

How does the auditor test an automated control, and a control that leaves no documents, such as segregation of duties, if not by sampling?

???

- **Automated control:** usually test one or a few instances, and rely on effective IT general controls for the rest.
- **No documentary trail:** use observation and inquiry.

## one-sample-many-attributes
title: One sample for several controls
section: testing-several-attributes-with-one-sample

One sample of vouchers will test three controls, which call for 60, 90, and 45 items. How many vouchers must it have, and how are the results evaluated?

???

**90**, the largest size any attribute requires.

The auditor evaluates each attribute **separately**, with its own deviation rate, upper deviation rate, and tolerable rate. One attribute can pass while another fails.

## population-covers-the-period
title: Period covered by the population
section: defining-the-population-and-sampling-unit

The auditor plans to rely on a control for the whole year but samples only documents from January through September. What must the auditor do?

???

**Extend testing to the remaining months, or perform other procedures** to cover them. The results say nothing about October through December.

The population must include every item subject to the control during the period of planned reliance.

## sampling-unit-daily-review
title: Sampling unit for a daily control
section: defining-the-population-and-sampling-unit

A supervisor reviews the cash receipts reconciliation each business day. What are the population and the sampling unit for a test of the review?

???

- **Population:** all business days during the year
- **Sampling unit:** one day's reconciliation

The unit matches the way the control operates, so it is not an individual receipt.

## control-changes-midyear
title: Control replaced during the year
section: when-the-control-changes-during-the-period

On July 1, Polar Inc. replaced a manual approval with an automated one. How does the auditor test approval if it plans to rely on it for the whole year?

???

**Treat each version as its own population:**

- **January to June:** an attribute sample of the items approved manually
- **July to December:** one or a few instances of the automated control, supported by effective IT general controls

Results from one control cannot stand in for the other.

## tolerable-deviation-rate
title: Tolerable deviation rate
section: tolerable-deviation-rate

What is the tolerable deviation rate, and how does planned reliance on the control affect it?

???

The **highest rate of deviation** the auditor can accept and still rely on the control at the planned level.

The more the auditor plans to rely on the control, the **lower** the tolerable rate and the larger the sample.

## sample-size-factors
title: Sample size factors for controls
section: factors-that-drive-sample-size

In attribute sampling, what happens to the sample size when each of these rises: the confidence level, the tolerable deviation rate, and the expected deviation rate?

???

- Confidence level: sample size **increases**
- Tolerable deviation rate: sample size **decreases**
- Expected deviation rate: sample size **increases**

Only the tolerable rate moves in the opposite direction.

## population-size-effect
title: Effect of population size
section: factors-that-drive-sample-size

A client's purchase orders double from 20,000 to 40,000, and nothing else changes. What happens to the sample size for a test of controls?

???

**Almost nothing.** Population size has little effect on the sample size, except for very small populations.

## expected-above-tolerable
title: Expected rate above the tolerable rate
section: factors-that-drive-sample-size

The auditor expects a deviation rate at or above the tolerable rate. Should the auditor test the control?

???

**No.** The test cannot support reliance, so the auditor assesses control risk at the maximum and does not perform it.

## allowance-computation
title: Computing the allowance for sampling risk
section: step-2-determine-the-upper-deviation-rate

The auditor finds 3 deviations in a sample of 150. The upper deviation rate from the table is 5.1%. What are the sample deviation rate and the allowance for sampling risk?

???

- **Sample deviation rate:** 3 ÷ 150 = **2%**
- **Allowance for sampling risk:** 5.1% - 2% = **3.1 percentage points**

The upper deviation rate is always the sample rate plus this allowance.

## zero-deviations
title: Sample with no deviations
section: step-2-determine-the-upper-deviation-rate

A sample has no deviations. Is the upper deviation rate zero?

???

**No.** It is still above zero, because the auditor did not test the whole population. The allowance for sampling risk is added to a sample rate of 0%.

## reliance-decision
title: Deciding whether to rely
section: step-3-compare-to-the-tolerable-deviation-rate

A sample of 100 has 3 deviations. The upper deviation rate is 7.6% at 95% confidence, and the tolerable rate is 7%. Can the auditor rely on the control as planned?

???

**No.** The upper deviation rate of 7.6% exceeds the 7% tolerable rate.

The trap is comparing the 3% sample rate with the tolerable rate. The decision always turns on the **upper** deviation rate.

## nature-of-deviations
title: Looking beyond the deviation rate
section: step-4-consider-the-nature-of-the-deviations

The upper deviation rate is below the tolerable rate. What must the auditor still consider before relying on the control?

???

**The nature of the deviations:** whether they were intentional, cluster in one period or with one employee, or suggest management override or fraud.

A single deviation that points to fraud calls for investigation far beyond what the rate would suggest.

## nonstatistical-yardstick
title: Judging a nonstatistical control sample
section: evaluating-a-nonstatistical-sample

A nonstatistical sample has no upper deviation rate. With what does the auditor compare the sample deviation rate instead?

???

The **expected deviation rate** used to plan the sample. If the sample rate exceeds it, the auditor generally does not rely on the control as planned.

Being below the tolerable rate is not enough on its own, because the true rate could be higher than the sample shows.

## nonstatistical-decision
title: Nonstatistical sample decision
section: evaluating-a-nonstatistical-sample

A nonstatistical sample of 50 has 2 deviations. The expected rate was 2%, and the tolerable rate is 8%. Does the auditor rely on the control as planned?

???

**Generally, no.** The sample rate is 2 ÷ 50 = 4%, which is below the 8% tolerable rate but **exceeds the 2% expected rate**. The risk that the true rate is above 8% is unacceptably high.

## control-fails-response
title: Response to a failed control test
section: when-the-control-fails

The upper deviation rate exceeds the tolerable rate. What four things does the auditor do?

???

1. Reassess **control risk** at a higher level.
2. Expand **substantive procedures**.
3. Look for **other controls** that address the same risk and could be tested instead.
4. Evaluate the deviation as a **control deficiency**, which may need to be communicated.

## testing-more-items
title: Extending a failed sample
section: when-the-control-fails

A sample fails, and the auditor tests more items. How are the results evaluated?

???

**The original and additional items together, as one sample.** The auditor cannot discard the original deviations or keep adding items until the results look acceptable.

## discovery-sampling
title: Discovery sampling
section: discovery-sampling

What is discovery sampling designed to do, and when is it used?

???

It is attribute sampling designed to find **at least one deviation** if deviations exist at or above a very low (critical) rate.

It is used when the expected rate is near zero and a **single deviation would be significant**, such as an unauthorized wire transfer.

## discovery-sample-clean
title: Discovery sample with no deviations
section: sizing-a-discovery-sample

At 95% confidence and a critical rate of 3%, a discovery sample of 99 payments has no deviations. What does the auditor conclude?

???

With **95% confidence, the deviation rate is below 3%.** The auditor has not shown that it is zero.

If even one deviation had appeared, that conclusion would not be possible, and the auditor would typically stop sampling and investigate it directly.
