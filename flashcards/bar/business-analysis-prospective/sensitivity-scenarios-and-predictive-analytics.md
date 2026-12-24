---
chapter: bar-sensitivity-scenarios-and-predictive-analytics
---

## tornado-table
title: Tornado table
section: ranking-the-assumptions-a-tornado-table

Tornado table: how it ranks assumptions, and why not equal 10% changes

???

It moves each assumption across **its own plausible range** and sorts the results by the **swing** between the two ends, widest on top.

Equal percentage changes treat every assumption as equally uncertain, and they are not.

## assumption-to-check-first
title: Which assumption to verify first
section: ranking-the-assumptions-a-tornado-table

NPV range by assumption: volume -\$20,000 to \$90,000, price \$10,000 to \$80,000, wages \$30,000 to \$60,000.

Verify which first, and why?

???

**Volume.** It has the widest swing (\$110,000), and it is the only assumption whose range **crosses zero**, so it alone could reverse the decision.

## decision-flip-value
title: Cash flow at which a decision flips
section: where-the-decision-flips

Investment \$379,079, \$125,000 a year for 5 years, annuity factor 3.790787.

How far can annual cash flow fall before the decision flips?

???

**To \$100,000, a drop of 20%.** NPV is zero when the annual cash flow is \$379,079 ÷ 3.790787.

Management can then judge how confident it is that cash flow will stay above that level.

## flip-value-of-discount-rate
title: Flip value for the discount rate
section: where-the-decision-flips

Discount rate at which an NPV decision flips

???

The project's **internal rate of return**: the rate at which NPV is exactly zero.

## cushion-before-npv-flips
title: Cushion before NPV turns negative
section: where-the-decision-flips

Machine \$190,000, \$50,000 a year after tax for six years, annuity factor 4.6229.

Percentage drop in cash flow before NPV is zero?

???

**17.8%.** NPV is zero at \$190,000 ÷ 4.6229 = \$41,100 a year, which is \$8,900 below the \$50,000 expected.

## expected-npv
title: Probability-weighted NPV
section: probability-weighted-expected-value

NPV: worst -\$100,000 (30%), base \$40,000 (50%), best \$150,000 (20%).

Expected NPV, and what it hides?

???

**\$20,000.** -\$30,000 + \$20,000 + \$30,000.

The average hides a 30% chance of a -\$100,000 NPV. Whether the company can accept that is a judgment the expected value does not make.

## coefficient-of-variation
title: Coefficient of variation
section: measuring-dispersion-standard-deviation-and-the-coefficient-of-variation

Expected NPV and standard deviation: A \$200,000 and \$100,000, B \$50,000 and \$40,000.

Less risk per dollar of expected NPV?

???

**Project A.** Coefficient of variation = standard deviation ÷ expected value: 0.5 for A and 0.8 for B.

A's swings are larger in dollars, but standard deviation alone does not compare projects of different sizes.

## solving-a-decision-tree
title: Solving a decision tree
section: decision-trees-and-the-value-of-information

Solving a decision tree

???

Work **backward from the payoffs**.

- At an **uncertain** point, take the expected value of the outcomes.
- At a **decision** point, choose the branch with the highest expected value.

## value-of-perfect-information
title: Expected value of perfect information
section: decision-trees-and-the-value-of-information

Launch: 50% chance of \$300,000 NPV, 50% of -\$100,000. No launch: \$0.

Most to pay for a perfect forecast?

???

**\$50,000.**

- Launching now: \$150,000 - \$50,000 = \$100,000.
- Launching only if it will succeed: 50% × \$300,000 = \$150,000.

The difference is the expected value of perfect information, a **ceiling** on what any forecast is worth.

## sensitivity-vs-scenario
title: Sensitivity vs. scenario analysis
section: sensitivity-analysis-versus-scenario-analysis

Sensitivity vs. scenario analysis

???

**Sensitivity:** one assumption at a time, with the others held constant. It ignores assumptions that move together.

**Scenario (what-if):** several assumptions together, around a coherent story such as a recession. It covers only the few stories chosen.

## monte-carlo-simulation-output
title: Monte Carlo simulation
section: monte-carlo-simulation

Monte Carlo simulation of NPV: inputs and output

???

**In:** a **probability distribution** for each uncertain input, and which inputs move together. A computer draws values and computes the NPV thousands of times.

**Out:** a **distribution of NPVs**. If 1,200 of 10,000 trials are negative, the estimated chance of a negative NPV is 12%.

## beyond-expected-npv
title: Questions to ask beyond expected NPV
section: probability-weighted-expected-value

Expected NPV \$36,000, but a 30% chance of -\$80,000.

Two questions to ask before going ahead?

???

1. **Can the company absorb** the worst case?
2. **How reliable are the probabilities** behind the expected value?

## sensitivity-after-scenarios
title: Adding sensitivity to scenarios
section: sensitivity-analysis-versus-scenario-analysis

Sensitivity analysis: what it adds to scenario analysis

???

It shows **which single assumption** drives the worst case, and **the value at which NPV turns negative**. Management then knows what to verify or protect against.

## four-kinds-of-analytics
title: Four kinds of analytics
section: predictive-analytics

Descriptive, diagnostic, predictive, prescriptive analytics

???

- **Descriptive:** what happened?
- **Diagnostic:** why did it happen?
- **Predictive:** what will happen?
- **Prescriptive:** what should we do about it?

## regression-vs-classification
title: Regression vs. classification models
section: predictive-analytics

Predictive model for unit sales vs. for which dealers will leave

???

**Regression** for unit sales, because it predicts a **number**.

**Classification** for the dealers, because it predicts a **category** (leave or stay).

## regression-prediction
title: Predicting from regression output
section: reading-regression-output

Coefficients: intercept 40, dealers 12, advertising (\$000) 5.

Predicted units for 10 dealers and \$20,000 of advertising?

???

**260 units.** 40 + (12 × 10) + (5 × 20).

Advertising is measured in **thousands**, so enter 20, not 20,000. Each coefficient is the predicted change in units for a one-unit change in that driver, holding the others constant.

## r-square-vs-adjusted
title: R Square vs. adjusted R Square
section: reading-regression-output

Comparing regressions: R Square or adjusted R Square?

???

**Adjusted R Square**, which charges a penalty for each added variable.

Plain R Square never falls when a variable is added, even one that is only noise.

## standard-error-of-estimate
title: Range around a prediction
section: reading-regression-output

Predicted sales 500 units, standard error of the estimate 20.

Range for about 95% of actual results?

???

**460 to 540 units**, two standard errors on either side of the prediction. The standard error of the estimate is the typical size of a prediction miss.

## testing-a-coefficient
title: Testing whether a driver is significant
section: reading-regression-output

Regression coefficient -8, standard error 10: t statistic, and significant?

???

**-0.8, not significant.** The t statistic is the coefficient ÷ its standard error. The usual test is a t above about 2 in size or a p-value below 0.05.

The sign tells you **nothing**, because the data give no reason to think the driver predicts the result.

## overfitting
title: Overfitting
section: limits-extrapolation-causation-and-overfitting

Overfitting: definition and three defenses

???

A model with many variables and few observations matches the past closely but predicts the future badly.

1. Prefer the simpler model when adjusted R Square supports it.
2. Drop variables that are not significant.
3. Test the model on data it was not fitted on (a **holdout sample**).

## multicollinearity-symptoms
title: Strong model, weak coefficients
section: drivers-that-move-together-multicollinearity

High R Square, but low t statistics on drivers that move together

???

**Multicollinearity.** The two drivers move together so closely that the model cannot tell their effects apart, so neither looks significant on its own, though the model as a whole fits well.

Their coefficients can also take signs that make no business sense.

## multicollinearity-consequences
title: Using a model with multicollinearity
section: drivers-that-move-together-multicollinearity

Multicollinearity: what is still reliable, what is not

???

**Reliable:** its predictions, as long as the drivers keep moving together. **Not reliable:** any one coefficient, such as the effect of raising advertising alone.

Drop one of the correlated drivers, combine them into one measure, or gather data in which they move independently.

## accuracy-precision-recall
title: Accuracy, precision, and recall
section: classification-models

200 customers. Of 40 flagged, 30 default. Of 160 not flagged, 20 default.

Accuracy, precision, and recall?

???

- **Accuracy: 85%.** All correct predictions: (30 + 140) ÷ 200.
- **Precision: 75%.** Share of **flagged** cases that were real: 30 ÷ 40.
- **Recall: 60%.** Share of **real** cases that were flagged: 30 ÷ 50.

## accuracy-with-rare-events
title: Accuracy when the event is rare
section: classification-models

Only 5% of customers default: why is 95% accuracy a poor recommendation for a default model?

???

A rule that predicts **no one** will default is also right 95% of the time, and it catches no defaults.

When the event is rare, judge the model by its **precision and recall**.

## lowering-the-cutoff
title: Lowering a classification cutoff
section: choosing-a-cutoff-the-cost-of-each-error

Lower classification cutoff: effect on recall and precision

???

**Recall can only rise**, because every case flagged before is still flagged. **Precision usually falls**, because the added flags are cases the model is less sure of.

## cutoff-total-cost
title: Choosing between two cutoffs
section: choosing-a-cutoff-the-cost-of-each-error

Acting on a flag costs \$500, a missed case \$4,000. Cutoff A: 50 flags, 10 misses. B: 80 flags, 4 misses.

Better cutoff?

???

**Cutoff B**, at \$56,000 against \$65,000. Total cost = cases flagged × cost of acting + false negatives × cost of a miss.

- A: \$25,000 + \$40,000.
- B: \$40,000 + \$16,000.

When a miss costs far more than a false alarm, a lower cutoff pays.

## three-driver-prediction
title: Prediction with a negative coefficient
section: using-the-model-to-predict

Units = 57.13 + 19.64 × dealers + 5.06 × advertising (\$000) - 0.57 × rep's years.

8 dealers, \$10,000 of advertising, 10 years?

???

**About 259 units:** 57.13 + 157.12 + 50.60 - 5.70. Advertising of \$10,000 enters as 10.

## dropping-a-weak-driver
title: Keeping or dropping a driver
section: reading-regression-output

Sales driver with a p-value of 0.551; adjusted R Square rises without it.

Keep it?

???

**No.** Its p-value is far above 0.05, so the data give no reason to think it predicts sales, and the simpler model has the higher adjusted R Square.

## extrapolation
title: Predicting outside the data
section: limits-extrapolation-causation-and-overfitting

Regression fitted on 6 to 15 dealers, used for 25: what problem?

???

It is **extrapolation**: the model will produce a number, but nothing in the data supports it. Look for other evidence, such as results in similar markets or a pilot.

## precision-and-recall-computation
title: Computing precision and recall
section: classification-models

50 flagged as likely to default. Defaults: 20 flagged, 10 not flagged.

Precision and recall?

???

- **Precision:** 20 ÷ 50 flagged = **40%**
- **Recall:** 20 ÷ 30 that defaulted = **66.7%**

## less-accurate-model
title: Judging a default model's accuracy
section: classification-models

Model: 90% accurate, catches 20 of 30 defaults. Predicting no defaults: 92.5% accurate.

When is the model still worth using?

???

When **a missed default costs more than reviewing the false alarms**. The rule is right more often, but it catches no defaults at all.

## per-unit-service-pricing
title: Per-unit vs. fixed service pricing
section: integrated-case-bear-cos-recommendation

Service priced per unit, not a flat fee: effect on risk

???

It **lowers** it. A fixed cost becomes a variable one, which reduces **operating leverage**: if volume falls short, the service cost falls too.

The trade-off is that the service costs more than the flat fee if volume beats the budget.
