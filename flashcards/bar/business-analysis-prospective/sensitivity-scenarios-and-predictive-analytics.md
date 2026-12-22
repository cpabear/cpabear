---
chapter: bar-sensitivity-scenarios-and-predictive-analytics
---

## tornado-table
title: Tornado table
section: ranking-the-assumptions-a-tornado-table

How does a tornado table rank the assumptions behind a plan, and why is that better than moving each one by the same 10%?

???

It moves each assumption across **its own plausible range** and sorts the results by the **swing** between the two ends, widest on top.

Equal percentage changes treat every assumption as equally uncertain, and they are not.

## assumption-to-check-first
title: Which assumption to verify first
section: ranking-the-assumptions-a-tornado-table

Across its plausible range, volume moves a project's NPV from -\$20,000 to \$90,000, price from \$10,000 to \$80,000, and wages from \$30,000 to \$60,000. Which should management verify first, and why?

???

**Volume.** It has the widest swing (\$110,000), and it is the only assumption whose range **crosses zero**, so it alone could reverse the decision.

## decision-flip-value
title: Cash flow at which a decision flips
section: where-the-decision-flips

A \$379,079 investment is expected to return \$125,000 a year for 5 years. The annuity factor at 10% is 3.790787. How far can the annual cash flow fall before the decision flips?

???

**To \$100,000, a drop of 20%.** NPV is zero when the annual cash flow is \$379,079 ÷ 3.790787.

Management can then judge how confident it is that cash flow will stay above that level.

## flip-value-of-discount-rate
title: Flip value for the discount rate
section: where-the-decision-flips

In a sensitivity analysis of NPV, what is another name for the discount rate at which the decision flips?

???

The project's **internal rate of return**: the rate at which NPV is exactly zero.

## cushion-before-npv-flips
title: Cushion before NPV turns negative
section: where-the-decision-flips

A \$190,000 machine is expected to return \$50,000 a year after tax for six years. The annuity factor at 8% is 4.6229. By what percentage can the annual cash flow fall before NPV reaches zero?

???

**17.8%.** NPV is zero at \$190,000 ÷ 4.6229 = \$41,100 a year, which is \$8,900 below the \$50,000 expected.

## expected-npv
title: Probability-weighted NPV
section: probability-weighted-expected-value

A project's NPV is -\$100,000 in the worst case (30% likely), \$40,000 in the base case (50%), and \$150,000 in the best case (20%). What is its expected NPV, and what does that number hide?

???

**\$20,000.** -\$30,000 + \$20,000 + \$30,000.

The average hides a 30% chance of a -\$100,000 NPV. Whether the company can accept that is a judgment the expected value does not make.

## coefficient-of-variation
title: Coefficient of variation
section: measuring-dispersion-standard-deviation-and-the-coefficient-of-variation

Project A has an expected NPV of \$200,000 and a standard deviation of \$100,000. Project B has \$50,000 and \$40,000. Which carries less risk per dollar of expected NPV?

???

**Project A.** Coefficient of variation = standard deviation ÷ expected value: 0.5 for A and 0.8 for B.

A's swings are larger in dollars, but standard deviation alone does not compare projects of different sizes.

## solving-a-decision-tree
title: Solving a decision tree
section: decision-trees-and-the-value-of-information

In what direction do you solve a decision tree, and what do you do at an uncertain point and at a decision point?

???

Work **backward from the payoffs**.

- At an **uncertain** point, take the expected value of the outcomes.
- At a **decision** point, choose the branch with the highest expected value.

## value-of-perfect-information
title: Expected value of perfect information
section: decision-trees-and-the-value-of-information

A product launch has a 50% chance of a \$300,000 NPV and a 50% chance of -\$100,000. Not launching is worth \$0. What is the most the company should pay for a perfectly reliable forecast?

???

**\$50,000.**

- Launching now: \$150,000 - \$50,000 = \$100,000.
- Launching only if it will succeed: 50% × \$300,000 = \$150,000.

The difference is the expected value of perfect information, a **ceiling** on what any forecast is worth.

## sensitivity-vs-scenario
title: Sensitivity vs. scenario analysis
section: sensitivity-analysis-versus-scenario-analysis

What changes in a sensitivity analysis, what changes in a scenario analysis, and what is the weakness of each?

???

**Sensitivity:** one assumption at a time, with the others held constant. It ignores assumptions that move together.

**Scenario (what-if):** several assumptions together, around a coherent story such as a recession. It covers only the few stories chosen.

## monte-carlo-simulation-output
title: Monte Carlo simulation
section: monte-carlo-simulation

What goes into a Monte Carlo simulation of a project's NPV, and what comes out?

???

**In:** a **probability distribution** for each uncertain input, and which inputs move together. A computer draws values and computes the NPV thousands of times.

**Out:** a **distribution of NPVs**. If 1,200 of 10,000 trials are negative, the estimated chance of a negative NPV is 12%.

## beyond-expected-npv
title: Questions to ask beyond expected NPV
section: probability-weighted-expected-value

A new product line has an expected NPV of \$36,000 but a 30% chance of an NPV of -\$80,000. What two questions should management ask before going ahead?

???

1. **Can the company absorb** the worst case?
2. **How reliable are the probabilities** behind the expected value?

## sensitivity-after-scenarios
title: Adding sensitivity to scenarios
section: sensitivity-analysis-versus-scenario-analysis

A company has already computed a project's NPV in a worst, base, and best case. What would a sensitivity analysis add?

???

It shows **which single assumption** drives the worst case, and **the value at which NPV turns negative**. Management then knows what to verify or protect against.

## four-kinds-of-analytics
title: Four kinds of analytics
section: predictive-analytics

What question does each kind of analytics answer: descriptive, diagnostic, predictive, and prescriptive?

???

- **Descriptive:** what happened?
- **Diagnostic:** why did it happen?
- **Predictive:** what will happen?
- **Prescriptive:** what should we do about it?

## regression-vs-classification
title: Regression vs. classification models
section: predictive-analytics

A company wants to predict next year's unit sales and which dealers will drop its product line. Which kind of predictive model fits each?

???

**Regression** for unit sales, because it predicts a **number**.

**Classification** for the dealers, because it predicts a **category** (leave or stay).

## regression-prediction
title: Predicting from regression output
section: reading-regression-output

A model gives these coefficients: intercept 40, dealers 12, and advertising (\$000) 5. How many units does it predict for a territory with 10 dealers and \$20,000 of advertising?

???

**260 units.** 40 + (12 × 10) + (5 × 20).

Advertising is measured in **thousands**, so enter 20, not 20,000. Each coefficient is the predicted change in units for a one-unit change in that driver, holding the others constant.

## r-square-vs-adjusted
title: R Square vs. adjusted R Square
section: reading-regression-output

Should you use R Square or adjusted R Square to compare two regression models with different numbers of variables, and why?

???

**Adjusted R Square**, which charges a penalty for each added variable.

Plain R Square always rises when a variable is added, even one that is only noise.

## standard-error-of-estimate
title: Range around a prediction
section: reading-regression-output

A regression model predicts sales of 500 units and has a standard error of the estimate of 20 units. In about what range will roughly 95% of actual results fall?

???

**460 to 540 units**, two standard errors on either side of the prediction. The standard error of the estimate is the typical size of a prediction miss.

## testing-a-coefficient
title: Testing whether a driver is significant
section: reading-regression-output

A regression coefficient is -8 with a standard error of 10. What is its t statistic, is the driver statistically significant, and what does the negative sign tell you?

???

**-0.8, not significant.** The t statistic is the coefficient ÷ its standard error. The usual test is a t above about 2 in size or a p-value below 0.05.

The sign tells you **nothing**, because the data give no reason to think the driver predicts the result.

## overfitting
title: Overfitting
section: limits-extrapolation-causation-and-overfitting

What is overfitting, and what three defenses are there against it?

???

A model with many variables and few observations matches the past closely but predicts the future badly.

1. Prefer the simpler model when adjusted R Square supports it.
2. Drop variables that are not significant.
3. Test the model on data it was not fitted on (a **holdout sample**).

## multicollinearity-symptoms
title: Strong model, weak coefficients
section: drivers-that-move-together-multicollinearity

A regression has a high R Square, but two drivers that rise and fall together both have large standard errors and low t statistics. What is the problem?

???

**Multicollinearity.** The two drivers move together so closely that the model cannot tell their effects apart, so neither looks significant on its own, though the model as a whole fits well.

Their coefficients can also take signs that make no business sense.

## multicollinearity-consequences
title: Using a model with multicollinearity
section: drivers-that-move-together-multicollinearity

When a regression model has multicollinearity, what can you still rely on, what can you not, and how is it fixed?

???

**Reliable:** its predictions, as long as the drivers keep moving together. **Not reliable:** any one coefficient, such as the effect of raising advertising alone.

Drop one of the correlated drivers, combine them into one measure, or gather data in which they move independently.

## accuracy-precision-recall
title: Accuracy, precision, and recall
section: classification-models

Of 200 customers, a model flags 40 as likely to default, and 30 of them do. Of the 160 it does not flag, 20 default. What are its accuracy, precision, and recall?

???

- **Accuracy: 85%.** All correct predictions: (30 + 140) ÷ 200.
- **Precision: 75%.** Share of **flagged** cases that were real: 30 ÷ 40.
- **Recall: 60%.** Share of **real** cases that were flagged: 30 ÷ 50.

## accuracy-with-rare-events
title: Accuracy when the event is rare
section: classification-models

Only 5% of a company's customers default. Why is 95% accuracy a poor recommendation for a model that predicts defaults?

???

A rule that predicts **no one** will default is also right 95% of the time, and it catches no defaults.

When the event is rare, judge the model by its **precision and recall**.

## lowering-the-cutoff
title: Lowering a classification cutoff
section: choosing-a-cutoff-the-cost-of-each-error

What happens to a classification model's recall and precision when the cutoff for flagging a case is lowered?

???

**Recall can only rise**, because every case flagged before is still flagged. **Precision usually falls**, because the added flags are cases the model is less sure of.

## cutoff-total-cost
title: Choosing between two cutoffs
section: choosing-a-cutoff-the-cost-of-each-error

Acting on a flag costs \$500, and a missed case costs \$4,000. Cutoff A flags 50 cases and misses 10. Cutoff B flags 80 and misses 4. Which is better?

???

**Cutoff B**, at \$56,000 against \$65,000. Total cost = cases flagged × cost of acting + false negatives × cost of a miss.

- A: \$25,000 + \$40,000.
- B: \$40,000 + \$16,000.

When a miss costs far more than a false alarm, a lower cutoff pays.

## three-driver-prediction
title: Prediction with a negative coefficient
section: using-the-model-to-predict

Units = 57.13 + 19.64 × dealers + 5.06 × advertising (\$000) - 0.57 × rep's years. What does the model predict for 8 dealers, \$10,000 of advertising, and a rep with 10 years?

???

**About 259 units:** 57.13 + 157.12 + 50.60 - 5.70. Advertising of \$10,000 enters as 10.

## dropping-a-weak-driver
title: Keeping or dropping a driver
section: reading-regression-output

In a sales regression, the sales rep's years of experience has a p-value of 0.551. Without it, adjusted R Square rises from 0.862 to 0.865. Should it stay in the model?

???

**No.** Its p-value is far above 0.05, so the data give no reason to think it predicts sales, and the simpler model has the higher adjusted R Square.

## extrapolation
title: Predicting outside the data
section: limits-extrapolation-causation-and-overfitting

A regression model was fitted on territories with 6 to 15 dealers. A manager wants to use it for a territory with 25 dealers. What is the problem, and what should the manager do instead?

???

It is **extrapolation**: the model will produce a number, but nothing in the data supports it. Look for other evidence, such as results in similar markets or a pilot.

## precision-and-recall-computation
title: Computing precision and recall
section: classification-models

Of 400 customers, a model flags 50 as likely to default. Twenty of the flagged customers default, and so do 10 it did not flag. What are its precision and recall?

???

- **Precision:** 20 ÷ 50 flagged = **40%**
- **Recall:** 20 ÷ 30 that defaulted = **66.7%**

## less-accurate-model
title: Judging a default model's accuracy
section: classification-models

A default model is 90% accurate and catches 20 of 30 defaults. A rule that predicts no one will default is 92.5% accurate. When is the model still worth using?

???

When **a missed default costs more than reviewing the false alarms**. The rule is right more often, but it catches no defaults at all.

## per-unit-service-pricing
title: Per-unit vs. fixed service pricing
section: integrated-case-bear-cos-recommendation

A vendor offers to charge for service per unit made instead of a flat annual fee. At budgeted volume, both cost the same. What does the per-unit price do to the company's risk?

???

It **lowers** it. A fixed cost becomes a variable one, which reduces **operating leverage**: if volume falls short, the service cost falls too.

The trade-off is that the service costs more than the flat fee if volume beats the budget.
