---
number: 4.7
title: Can you trust // the forecast?
subtitle: Regression output, relevant range, MAD, and forecast bias
bear: crystal-ball
voice: Rob
spoken: shine
---

## Testing a forecast before and after it runs (hook)

```screen
# Two ways to test whether a forecast __@ti1 deserves trust__
cards h=210
- @b1 ![dashboard-inspector] __@b1+0.2* Before the period__ ;; Read the __@b1a* regression output__ // and check the relevant range
- @b2 ![tilted-scale] __@b2+0.2* After actuals arrive__ ;; Measure __@b2a* MAD__ (accuracy) // and __@b2b* bias__ (direction)
--- @far
# Where FAR stops, and __@ti2 BAR tests the model__
buckets h=190
- @f1 ![bookkeeper] FAR
  - @f2 Compares actuals against // the finished budget
- @b3 ![trend] BAR
  - @b4 Tests whether the __@b5* forecast model__ // holds up, and how badly it misses
```

Anybody can type a sales number into a spreadsheet and call it a forecast. The harder question is whether you can trust it. [ti1] Analysts test a forecast at two moments. [b1] Before the period starts, you read the [b1a] regression output to see which drivers actually matter and check whether the prediction stays inside the data's range. [b2] After actual results arrive, you measure how close past forecasts came using [b2a] mean absolute deviation, or MAD, and check for [b2b] bias. [far] In FAR, [f1] [f2] you compare actual results to a budget that's already set. [b3] In [ti2] BAR, [b4] you look inside the [b5] forecast model itself to decide whether management's numbers hold water. [title] In this video, we'll inspect [setup] Bear Co.'s territory regression, read [fit] R Square, Adjusted R Square, and Standard Error, test [coeff] coefficients with t-stats and p-values, catch [predict] the relevant-range trap when predicting, and measure [errors mad] forecast error, MAD, and bias once actual sales come in.

## Bear Co.'s territory regression (setup)

```screen
# Bear Co. tests a __@ti1 10,000-cooler__ sales plan
[left 40]
image shops 1:1 w=460
[right]
big @s1 30 sales territories in Year 1
list plain
- @s2 Sold __@s2a 9,355 coolers__ in total
- @s3 Across __@s3a 300 dealers__ (6 to 15 per territory)
- @s4 On __@s4a $376,000__ of ads ($6k to $20k each)
- @s5 Three candidate drivers tested: // __@d1* Dealers__, __@d2* Advertising__, // and __@d3* Rep experience__
```

Here's the problem on the analyst's desk at Bear Co. The sales team wants to budget [ti1] 10,000 coolers for Year 2. [s1] Bear sells through dealers in thirty territories, and the analyst has full Year 1 data for every one of them. [s2] Together, those thirty territories sold [s2a] 9,355 coolers [s3] through [s3a] 300 dealers, with each territory having between six and fifteen dealers, [s4] and [s4a] $376,000 in advertising, between $6,000 and $20,000 per territory. [s5] To test whether 10,000 coolers makes sense, the analyst runs a multiple regression with three possible drivers: [d1] number of dealers, [d2] advertising in thousands of dollars, [d3] and the sales rep's years of experience. Now let's read the two tables the software prints out, in the exact order an exam exhibit gives them.

## Reading the fit statistics (fit)

```screen
# How well does the __@ti1 whole model fit__?
[left 52]
table Regression statistics | Value
- @r1 Multiple R | ((@v1=black 0.936))
- (hl@rsq) @r2 R Square | ((@v2 0.876))
- @r3 Adjusted R Square | ((@v3 0.862))
- @r4 Standard Error | ((@v4 19.31))
- @r5 Observations | 30
[right]
cap @m What each line means
list plain
- @m1 __@m1a* R Square (87.6%):__ share of // sales variation explained
- @m2 __@m2a=yellow Multiple R:__ square root only, // not percent explained
- @m3 __@m3a* Adjusted R Square:__ penalizes // extra useless variables
- @m4 __@m4a* Standard Error:__ typical miss // (~95% within ±2 SE, or ±39)
```

Start with the top table, which asks how well the [ti1] whole model fits Bear Co.'s thirty territories. [m] [r1] Multiple R is [v1] 0.936. [m2] Watch the exam trap: [m2a] Multiple R is just the square root of R Square; it is not the share of variation explained. [r2] [rsq] Look one row down at R Square: [v2] 0.876. [m1] [m1a] That means the model explains 87.6% of the variation in sales across territories. [r3] Next is Adjusted R Square: [v3] 0.862. [m3] Plain R Square climbs whenever you toss in another variable, even pure noise, so [m3a] Adjusted R Square charges a penalty for each extra driver. Use Adjusted R Square to compare models with different numbers of variables. [r4] Finally, Standard Error of the estimate: [v4] 19.31 coolers. [m4] [m4a] That's the typical size of a prediction miss in units. Roughly 95% of actual territories land within two standard errors, about thirty-nine coolers above or below the line. [r5] And Observations confirms all thirty territories are in.

## Testing each driver: t-stats and p-values (coeff)

```screen
# Which drivers __@ti1 actually belong__ in the model?
table Variable | Coeff. | Std. Error | t Stat | P-value
- @c1 Intercept | 57.13 | 24.91 | 2.29 | 0.030
- @c2 Dealers | ((@d1 19.64)) | 1.55 | ((@t1 12.64)) | __@p1* 0.000__
- @c3 Advertising ($000) | ((@d2 5.06)) | 0.81 | ((@t2 6.22)) | __@p2* 0.000__
- (hl@drop) @c4 Rep experience (yrs) | -0.57 | 0.94 | ((@t3=yellow -0.60)) | __@p3=yellow* 0.551__
--- @rule
# Significance test: __@ti2* t above 2__ or __@ti3* p below 0.05__
[left 40]
image magnifier 1:1 w=460
[right]
eq @e1 t Stat = Coefficient ÷ Standard Error
list plain
- @a1 __@a1a* Dealers & Ads:__ pass easily // (p = 0.000)
- @a2 __@a2a=yellow Rep experience:__ fails (p = 0.551) // negative sign is just noise
- @a3 Drop it: R Square holds at 0.874, // __@a3a* Adjusted R Square rises to 0.865__
--- @grizzly
# Do not judge a driver by __@ti4=yellow* coefficient size or sign__
[left 64]
table Grizzly Inc. maintenance | Coeff. | Std. Error | t Stat
- @g1 Machine hours | 4.20 | 0.70 | __@gt1* 6.0__
- @g2 Batches run | 85.00 | 25.00 | __@gt2* 3.4__
- @g3 Avg. batch size | -9.00 | 3.00 | __@gt3* -3.0__
- @g4 Overtime hours | 6.50 | 4.10 | __@gt4=yellow* 1.6__
[right]
image scale 1:1 w=420
```

Now read the bottom table to see which drivers [ti1] actually belong. [c1] The intercept is 57.13, the formula's starting point. [c2] Dealers has a coefficient of [d1] 19.64: holding other drivers constant, each extra dealer adds about 19.64 coolers a year. Its t-stat is [t1] 12.64 and its p-value is [p1] 0.000. [c3] Advertising is [d2] 5.06 coolers for each extra $1,000 of ads, with a t-stat of [t2] 6.22 and a p-value of [p2] 0.000. [c4] [drop] Now look at rep experience: coefficient minus 0.57, t-stat [t3] minus 0.60, p-value [p3] 0.551. [rule] Here's the rule of thumb for statistical significance: [e1] divide the coefficient by its standard error to get t. You want [ti2] absolute t above about 2, or [ti3] a p-value below 0.05. [a1] [a1a] Dealers and advertising pass easily. [a2] [a2a] Rep experience fails badly. A p-value of 0.551 means you'd see a result that big more than half the time by pure chance, so the negative sign doesn't mean experienced reps sell less. [a3] Drop rep experience, and R Square barely nudges to 0.874 while [a3a] Adjusted R Square rises to 0.865. Simpler is better. [grizzly] Watch Grizzly Inc.'s maintenance table for the classic trap: [ti4] never judge by coefficient size or sign alone. [g1] Machine hours has the smallest coefficient, 4.20, yet t is [gt1] 6.0. [g2] Batches run has the biggest standard error, 25, yet t is [gt2] 3.4. [g3] Batch size is negative, yet t is [gt3] minus 3.0, completely significant. [g4] Only overtime hours, with t of [gt4] 1.6, belongs on the chopping block.

## Predicting inside the relevant range (predict)

```screen
# Bear Co.'s Year 2 plan: __@ti1 +10 dealers__ and __@ti2 +$24,000 ads__
[left 70]
bridge h=440 coolers
- @b1 (start) Year 1 actual | 9,355
- @b2 green +10 dealers (× 19.64) | +196
- @b3 green +$24k ads (× 5.06) | +121
- @b4 (total) Model forecast | 9,672
text @b5 Model supports __@b5a* 9,673 coolers__, about 3% below the sales team's __@b5b=yellow 10,000__
[right]
image budget-blueprint-desk 1:1 w=380
--- @range
# Stay inside the __@ti3* relevant range__
chart h=480 x=0..25 y=0..500:100 coolers xt="0 0, 6 6, 15 15, 25 25 dealers"
- @a1 area green 6,0 6,500 15,500 15,0 at=10.5,70 ;; Relevant range (6 to 15)
- @l1 line dark 6,175 15,352 at=9,440 ;; Fitted line
- @l2 line gray 0,57 6,175 at=2.5,240 ;; Extrapolated
- @l3 line gray 15,352 25,500 at=20.5,220 ;; Extrapolated
- @d1 dot gray 0,57
note @n1 Intercept (57.13) sits at __@n1a=yellow* 0 dealers__ ;; Outside the data, so it has no standalone business meaning
```

Now put Bear Co.'s equation to work. In Year 2, the sales team plans to add [ti1] ten dealers, to 310, and [ti2] $24,000 of advertising, to $400,000. [b1] Because a regression with an intercept reproduces the total of its own data, start from Year 1's 9,355 coolers. [b2] Ten more dealers at 19.64 each adds about 196 coolers. [b3] Twenty-four more thousand-dollar blocks of ads at 5.06 adds about 121 coolers. [b4] Together, [b5] the model supports [b5a] 9,673 coolers, about 3% shy of the sales team's [b5b] 10,000 target. [range] Now look at the biggest forecasting trap: [ti3] the relevant range. [a1] Bear Co.'s territories all had between six and fifteen dealers, and $6,000 to $20,000 of advertising. [l1] Inside that green band, the fitted line is grounded in real evidence. [l3] Push it out to twenty-five dealers, and the straight-line assumption breaks down as territories saturate. [l2] [d1] Pull it back to zero dealers, and you land on the intercept of 57.13 coolers. [n1] A territory with [n1a] zero dealers doesn't exist in the data, so the intercept is just a mathematical anchor, not a promise that Bear sells fifty-seven coolers with no dealers.

## Forecast error, MAD, and bias (errors)

```screen
# Forecast error = __@ti1* Actual minus Forecast__
table Kodiak Partners | Forecast | Actual | Error (A - F) | Abs. error
- @m1 January | $100,000 | $92,000 | ((@e1=black -$8,000)) | $8,000
- @m2 February | 120,000 | 126,000 | ((@e2 +$6,000)) | 6,000
- @m3 March | 110,000 | 100,000 | ((@e3=black -$10,000)) | 10,000
- (total) @m4 Total (3 months) | | | ((@sb=yellow -$12,000)) | ((@sa $24,000))
--- @two
# Two measures do __@ti2 two different jobs__
buckets h=190
- @k1 ![calculator-tape] __@k1a* MAD__ (accuracy)
  - @k2 Average without signs: // $24,000 ÷ 3 = __@k2a* $8,000__
  - @k3 Typical size of a miss // (lower is better; __@k3a* MAPE__ in %)
- @k4 ![tilted-scale] __@k4a* Bias__ (direction)
  - @k5 Average with signs: // -$12,000 ÷ 3 = __@k5a=yellow* -$4,000__
  - @k6 Forecasts ran __@k6a=yellow $4,000 too high__ // on average
```

Regression tests a model before the year begins. Once actuals arrive, check how accurate past forecasts really were. [ti1] Forecast error is actual minus forecast. Watch Kodiak Partners across three months. [m1] January: forecast $100,000, actual $92,000, [e1] error minus $8,000. [m2] February: forecast $120,000, actual $126,000, [e2] error plus $6,000. [m3] March: forecast $110,000, actual $100,000, [e3] error minus $10,000. [m4] Look at the two totals at the bottom: signed errors add to [sb] minus $12,000, while absolute errors add to [sa] $24,000. [two] Those two totals feed [ti2] two measures with two different jobs. [k1] First, [k1a] {MAD|M A D}, mean absolute deviation. [k2] Drop the plus and minus signs so misses don't cancel out, and divide by three: [k2a] $8,000. [k3] {MAD|M A D} measures accuracy, the typical size of a miss. Comparing two forecasting methods, the lower {MAD|M A D} wins, and [k3a] {MAPE|M A P E}, mean absolute percentage error, states the same idea as a percent of actual. [k4] Second, [k4a] bias. [k5] Keep the signs and divide by three: [k5a] minus $4,000. [k6] On average, Kodiak's forecasts ran [k6a] $4,000 too high.

## Spotting optimistic bias at Panda Industries (mad)

```screen
# Panda Industries' forecasts __@ti1 lean too high__ (MAD vs. bias)
table Panda Industries | Forecast | Actual | Error | Abs. error
- @q1 Q1 | $520,000 | $500,000 | -$20,000 | $20,000
- @q2 Q2 | 560,000 | 530,000 | -30,000 | 30,000
- @q3 Q3 | 540,000 | 550,000 | +10,000 | 10,000
- @q4 Q4 | 590,000 | 570,000 | -20,000 | 20,000
- (total) @q5 Average (÷ 4) | | | ((@bi=yellow -$15,000)) | ((@md $20,000))
--- @signs
# Why a __@ti2 small average error__ can hide big misses
[left 38]
image report 1:1 w=450
[right]
big @w1 Never use signed error to judge accuracy
list plain
- @w2 +$50k in Q1 and -$50k in Q2 // give __@w2a=yellow $0 bias__, yet __@w2b* $50k MAD__
- @w3 Panda Industries' __@w3a=yellow -$15k bias__ // points to systematic optimism
- @w4 Check __@w4a* both__: small MAD // and bias near zero
```

Run one more check on Panda Industries so you never mix up the sign of bias. [q1] Q1 missed by minus $20,000. [q2] Q2 missed by minus $30,000. [q3] Q3 beat forecast by plus $10,000. [q4] Q4 missed by minus $20,000. [q5] Drop the signs and average across four quarters: $80,000 divided by four gives a {MAD|M A D} of [md] $20,000. Keep the signs: minus $60,000 divided by four gives an average error of [bi] minus $15,000. Because actuals fell short of the forecast in three of the four quarters, [ti1] Panda's forecasts are biased too high, not too low. [signs] That's why [ti2] a single number isn't enough. [w1] Never judge accuracy by average signed error alone: [w2] missing high by $50,000 one quarter and low by $50,000 the next gives [w2a] zero bias, yet [w2b] a massive $50,000 {MAD|M A D}. [w3] Conversely, a forecast can have a modest {MAD|M A D} and still carry [w3a] systematic optimistic bias, like Panda's minus $15,000, showing that managers keep padding their assumptions. [w4] A forecast you can trust needs [w4a] both: a low {MAD|M A D} and a bias close to zero.

## The whole thing on one screen (recap)

```screen
# Can you trust the forecast?
recap
- @r1 :percent: R Square vs. Adjusted | R Square explains variation; __@r1a* Adjusted__ penalizes noise
- @r2 :sigma: Standard Error | Typical miss (~95% within __@r2a* ±2 standard errors__)
- @r3 :check-circle-2: Significant driver | __@r3a* Absolute t above 2__ or __@r3b* p below 0.05__
- @r4 :maximize-2: Relevant range | Never extrapolate __@r4a* outside the data__
- @r5 :ruler: MAD and MAPE | Average of __@r5a* absolute errors__ measures accuracy
- @r6 :compass: Bias | Average of __@r6a* signed errors__ (Actual - Forecast)
```

Here's the whole checklist for trusting a forecast. [r1] Read R Square for variation explained, and use [r1a] Adjusted R Square when comparing models with different numbers of drivers. [r2] Standard Error gives the typical unit miss, with roughly 95% of outcomes inside [r2a] two standard errors. [r3] Keep a driver when [r3a] absolute t clears 2 or [r3b] p drops below 0.05, and drop noise even if its coefficient looks large. [r4] Keep predictions [r4a] inside the relevant range of the data, and treat an out-of-range intercept as math only. [r5] Once actuals arrive, measure accuracy with [r5a] MAD or MAPE using absolute errors. [r6] And measure bias with [r6a] signed errors, actual minus forecast, so systematic optimism never slips by.

## Where to go next (outro)

A good forecast isn't just a neat line on a chart: its drivers pass the statistical test, its prediction stays inside the data's range, and its track record stays close and unbiased. [links] The full chapters on regression and forecasting are free on cpabear.com, with practice questions to test every table. [next] Next, we start Unit 5 on raising money and spending it, beginning with the weighted average cost of capital. [date] See you there.
