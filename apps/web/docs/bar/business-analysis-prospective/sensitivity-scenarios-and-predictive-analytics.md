---
uid: bar-sensitivity-scenarios-and-predictive-analytics
description: "Sensitivity analysis, what-if scenarios, and predictive analytics such as regression. Free BAR chapter with practice questions."
---

# Sensitivity, Scenarios, and Predictive Analytics

<Picture name="what-if-weather" />

A positive net present value or a comfortable margin of safety says that a plan works if its estimates hold. This page asks what happens when they miss. Sensitivity analysis changes one assumption at a time to find which one matters most and where the decision flips. What-if scenarios change several assumptions together, around a coherent story such as a recession, and weigh the outcomes by their probabilities. Predictive analytics uses statistical models to forecast the inputs that the other techniques depend on, such as next year's sales volume.

The BAR blueprint tests these three techniques, with cost-benefit and breakeven analysis, in one task at the **Analysis** skill level: "Prepare and interpret the results of planning techniques including cost benefit analysis, sensitivity analysis, what-if scenarios, breakeven analysis and predictive analytics." Preparing the numbers is half the task. The other half is saying what they mean: which assumption to check first, whether a decision survives a bad year, and what management should conclude.

This page builds on [Planning Techniques](./planning-techniques.md), which teaches cost-benefit and breakeven analysis, and continues its running case, [Bear Co. Considers Automation](./planning-techniques.md#the-running-case-bear-co-considers-automation). Bear Co. makes two insulated coolers, the Standard (a \$120 price and an \$80 variable cost) and the Premium (\$240 and \$150), and budgets 10,000 coolers a year in a 60/40 mix, with fixed costs of \$360,000 and a 25% income tax rate. It is considering an automated line that costs \$600,000 installed and would last five years with no salvage value, so straight-line depreciation is \$120,000 a year. The line would cut direct labor by \$30 a cooler and needs a service contract and a technician that together cost \$90,000 a year. Bear Co. requires a 10% return.

<Picture name="one-slider-at-a-time" />

Planning Techniques found that the line adds \$187,500 a year of after-tax cash flow, for an NPV of \$110,773 at 10% (3.79079 is the present value factor for a five-year ordinary annuity at 10%). Automation raises fixed costs to \$570,000 and the weighted-average contribution margin from \$60 to \$90 a cooler, so breakeven rises from 6,000 to 6,333 coolers, operating income at the budgeted 10,000 coolers rises from \$240,000 to \$330,000, and the degree of operating leverage rises from 2.50 to 2.73. The two plants earn the same operating income at 7,000 coolers, the indifference point. And the factors the NPV leaves out would have to cost Bear Co. more than about \$39,000 a year before tax to reverse the decision.

This page ranks Bear Co.'s assumptions and finds where the decision flips; builds base, best, and worst cases, weighs them by probability, and measures their spread, with decision trees and simulation as further tools; and then tests the volume forecast with a regression model and reads a classification model. A review checklist and an integrated case pull the results of both pages into a recommendation, followed by a summary, common traps, and practice questions. Simple regression is introduced in [Budgeting, Forecasting, and Projection](./budgeting-forecasting-and-projection.md#forecasting-techniques).

---

## Sensitivity Analysis {/* #sensitivity-analysis */}

<Picture name="npv-cash-ladder" />

Sensitivity analysis changes **one assumption at a time**, holds the others at their base values, and watches the result. It answers three questions: how much does the result move, which assumption moves it most, and how far can an assumption move before the decision changes? For Bear Co., the result is the NPV of automating, and every assumption enters through one formula, where Q is annual volume:

$$
\text{NPV} = \big[(\$30 \times Q - \$90{,}000) \times (1 - 0.25) + \$120{,}000 \times 0.25\big] \times 3.79079 - \$600{,}000
$$

### One Assumption at a Time {/* #one-assumption-at-a-time */}

The simplest sensitivity table moves each assumption 10% in each direction:

| Assumption | Base | NPV, 10% lower | NPV, 10% higher | NPV change |
|---|---:|---:|---:|---:|
| Annual volume | 10,000 | \$25,480 | \$196,065 | ±77.0% |
| Labor savings per cooler | \$30 | \$25,480 | \$196,065 | ±77.0% |
| Investment | \$600,000 | \$159,400 | \$62,145 | ±43.9% |
| Service contract | \$90,000 | \$136,360 | \$85,185 | ±23.1% |
| Discount rate | 10% | \$129,310 | \$92,981 | +16.7%, -16.1% |

Volume and savings per cooler tie for first because the labor benefit is their product: a 10% miss on either cuts the \$300,000 benefit by \$30,000. Each 1,000 coolers is worth \$85,293 of NPV (1,000 × \$30 × 0.75 × 3.79079). The NPV is **highly sensitive** to both: a 10% miss on either wipes out more than three-quarters of it.

<MultipleChoice id="MCQ-BAR-00236">

Cub Entertainment is evaluating \$600,000 of ticket kiosks that would save \$6 of cash cost before tax on each of 30,000 tickets a year for five years. At its 25% tax rate, straight-line depreciation saves \$30,000 of tax a year. At its 10% required return, the five-year annuity factor is 3.790787 and the NPV is \$25,480. What is the NPV if ticket volume is 10% lower and nothing else changes?

- (\$42,754)
  > This takes the lost savings before tax, 3,000 × \$6 = \$18,000 a year. The savings are taxed, so Cub loses only \$13,500 a year after tax.
- (\$37,068)
  > This cuts the whole annual cash flow by 10%, including the \$30,000 depreciation tax shield. The shield depends on the investment, not on volume.
- [o] (\$25,696)
  > Selling 3,000 fewer tickets costs 3,000 × \$6 × 75% = \$13,500 a year after tax, worth \$51,176 today, so the NPV falls from \$25,480 to (\$25,696).
- \$22,932
  > This lowers the NPV by 10%, as if it moved in proportion to volume. The investment is fixed, so a 10% drop in volume moves the NPV by far more than 10%.

At 27,000 tickets, the annual after-tax cash flow is 27,000 × \$6 × 75% + \$30,000 = \$151,500, and the NPV is \$151,500 × 3.790787 - \$600,000 = (\$25,696). A 10% miss on volume swings the NPV by \$51,176, about twice the base-case NPV, and turns the decision from accept to reject. Volume is an assumption Cub should verify before it commits.

```drawing
id: FIG-BAR-00869
# A 10% miss on volume sinks the project
text: Bars to compare. At 30,000 tickets, the cash is worth $625,480 today: $600,000 (pays for the kiosks) and $25,480 (NPV). At 27,000 tickets: $574,304 and $25,696 short.
stack max=625480 At 30,000 tickets, the cash is worth $625,480 today
- gray 600000 $600,000 ;; Pays for the kiosks
- green 25480 $25,480 ;; NPV
stack max=625480 At 27,000 tickets
- gray 574304 $574,304
- (hatch) 51176 __$25,696 short__
```

</MultipleChoice>

### Ranking the Assumptions: A Tornado Table {/* #ranking-the-assumptions-a-tornado-table */}

<Picture name="trend" />

Equal percentage changes treat every assumption as equally uncertain, and they are not. Bear Co.'s engineers can measure labor time per cooler closely, but next year's volume depends on the economy and on dealers. A better ranking moves each assumption across its own plausible range, listed below from the unfavorable end to the favorable end, and sorts the results by the **swing** between the two ends. Drawn as a bar chart, the widest bar sits on top and the chart looks like a tornado, which gives the method its name.

| Assumption | Range tested | NPV, unfavorable end | NPV, favorable end | Swing |
|---|---|---:|---:|---:|
| Annual volume | 7,500 to 11,500 | (\$102,459) | \$238,712 | \$341,171 |
| Labor savings per cooler | \$28 to \$32 | \$53,911 | \$167,634 | \$113,723 |
| Discount rate | 12% to 8% | \$75,896 | \$148,633 | \$72,737 |
| Investment | \$650,000 to \$580,000 | \$70,249 | \$126,982 | \$56,733 |
| Service contract | \$100,000 to \$85,000 | \$82,342 | \$124,988 | \$42,646 |

Read the table from the top. Volume's swing is three times the next one, and **volume is the only assumption whose plausible range crosses zero**. Any other assumption could land at its worst value and the project would still have a positive NPV. Management should check the volume forecast first, then the labor savings, and spend little effort on the service contract.

```drawing
id: FIG-BAR-00052
# Only volume could turn the project into a loss
text: A tornado chart of Bear Co.'s five assumptions, widest first. Annual volume moves the net present value from a loss of $102,459 to a gain of $238,712, and is the only bar that crosses zero. Labor savings run from $53,911 to $167,634, the discount rate from $75,896 to $148,633, the investment from $70,249 to $126,982, and the service contract from $82,342 to $124,988.
svg h=470
<path d="M814 56V452" stroke="var(--text)" stroke-width="3" /><text x="814" y="34" text-anchor="middle" font-weight="500">$0</text>
<text x="0" y="110" font-weight="500">Annual volume</text><bar x="466" y="70" width="1160" height="56" class="green" />
<text x="0" y="188">Labor savings</text><bar x="997" y="148" width="387" height="56" class="gray" />
<text x="0" y="266">Discount rate</text><bar x="1072" y="226" width="247" height="56" class="gray" />
<text x="0" y="344">Investment</text><bar x="1053" y="304" width="193" height="56" class="gray" />
<text x="0" y="422">Service contract</text><bar x="1094" y="382" width="145" height="56" class="gray" />
small Net present value over each plausible range
[phone]
svg h=620 w=760
<path d="M234 54V610" stroke="var(--text)" stroke-width="3" /><text x="234" y="38" text-anchor="middle" font-weight="500">$0</text>
<text x="254" y="90" font-weight="500">Annual volume</text><bar x="16" y="106" width="727" height="44" class="green" />
<text x="349" y="202">Labor savings</text><bar x="349" y="218" width="242" height="44" class="gray" />
<text x="396" y="314">Discount rate</text><bar x="396" y="330" width="155" height="44" class="gray" />
<text x="384" y="426">Investment</text><bar x="384" y="442" width="121" height="44" class="gray" />
<text x="410" y="538">Service contract</text><bar x="410" y="554" width="91" height="44" class="gray" />
small Net present value over each plausible range
```

<MultipleChoice id="MCQ-BAR-00237">

Grizzly Inc.'s analyst prepared this sensitivity analysis for a proposed product line with a base-case net present value of \$80,000. The selling price is set by a three-year contract with Grizzly's largest customer, so its plausible range is narrow.

| Assumption | NPV change for a 10% move | NPV at unfavorable end of plausible range | NPV at favorable end of plausible range |
|---|---:|---:|---:|
| Selling price | ±\$95,000 | \$35,000 | \$125,000 |
| Unit sales | ±\$45,000 | (\$50,000) | \$170,000 |
| Labor cost | ±\$30,000 | \$20,000 | \$115,000 |
| Discount rate | ±\$12,000 | \$60,000 | \$98,000 |

Which assumption should management verify first?

- [o] Unit sales
  > Unit sales have the widest swing over their plausible range, \$220,000, and they are the only assumption whose range turns the NPV negative.
- Selling price
  > Price has the largest effect of a 10% move, but a 10% table treats every assumption as equally uncertain. Over its narrow plausible range, price moves the NPV by \$90,000 and never turns it negative.
- Labor cost
  > Labor cost swings the NPV by \$95,000 over its plausible range, well under half the swing for unit sales, and the NPV stays positive even at the unfavorable end.
- Discount rate
  > The discount rate has the narrowest swing, \$38,000, and the smallest effect in the 10% table, so it deserves the least attention.

A tornado ranking sorts the assumptions by the swing in NPV between the two ends of each one's plausible range: unit sales \$220,000, labor cost \$95,000, selling price \$90,000, and discount rate \$38,000. Unit sales lead the ranking, and theirs is the only range that crosses zero, so they are the assumption that could reverse the decision. The 10% table ranks price first only because it moves every assumption by the same percentage, which ignores how uncertain each one really is.

```drawing
id: FIG-BAR-00870
# Only unit sales could turn the project into a loss
text: A tornado chart of Grizzly's four assumptions, widest first. Unit sales move the net present value from a loss of $50,000 to a gain of $170,000, a swing of $220,000, and are the only bar that crosses zero. Labor cost swings it by $95,000, the selling price by $90,000, and the discount rate by $38,000, all of them above zero.
svg h=392
<path d="M670 56V376" stroke="var(--text)" stroke-width="3" /><text x="670" y="34" text-anchor="middle" font-weight="500">$0</text><text x="1680" y="34" text-anchor="end" fill="var(--quiet)">Swing</text>
<text x="0" y="110" font-weight="500">Unit sales</text><bar x="460" y="70" width="924" height="56" class="green" /><text x="1680" y="110" text-anchor="end" font-weight="500">$220,000</text>
<text x="0" y="188">Labor cost</text><bar x="754" y="148" width="399" height="56" class="gray" /><text x="1680" y="188" text-anchor="end">$95,000</text>
<text x="0" y="266">Selling price</text><bar x="817" y="226" width="378" height="56" class="gray" /><text x="1680" y="266" text-anchor="end">$90,000</text>
<text x="0" y="344">Discount rate</text><bar x="922" y="304" width="160" height="56" class="gray" /><text x="1680" y="344" text-anchor="end">$38,000</text>
small Net present value over each plausible range
[phone]
svg h=508 w=760
<path d="M176 54V498" stroke="var(--text)" stroke-width="3" /><text x="176" y="38" text-anchor="middle" font-weight="500">$0</text><text x="760" y="38" text-anchor="end" fill="var(--quiet)">Swing</text>
<text x="196" y="90" font-weight="500">Unit sales</text><text x="760" y="90" text-anchor="end" font-weight="500">$220,000</text><bar x="16" y="106" width="704" height="44" class="green" />
<text x="196" y="202">Labor cost</text><text x="760" y="202" text-anchor="end">$95,000</text><bar x="240" y="218" width="304" height="44" class="gray" />
<text x="196" y="314">Selling price</text><text x="760" y="314" text-anchor="end">$90,000</text><bar x="288" y="330" width="288" height="44" class="gray" />
<text x="196" y="426">Discount rate</text><text x="760" y="426" text-anchor="end">$38,000</text><bar x="368" y="442" width="122" height="44" class="gray" />
small Net present value over each plausible range
```

</MultipleChoice>

### Where the Decision Flips {/* #where-the-decision-flips */}

<Picture name="tipping-point" />

The most useful sensitivity result is often a breakeven of a different kind: the value of each assumption at which the NPV is exactly zero. For volume, the annual after-tax cash flow must reach \$600,000 ÷ 3.79079 = \$158,278, so:

$$
(\$30Q - \$90{,}000) \times 0.75 + \$30{,}000 = \$158{,}278
$$

$$
Q = 8{,}701 \text{ coolers}
$$

| Assumption | Base | NPV is zero at | Change from base |
|---|---:|---:|---:|
| Annual volume | 10,000 | 8,701 | -13.0% |
| Labor savings per cooler | \$30 | \$26.10 | -13.0% |
| Investment | \$600,000 | \$736,678 | +22.8% |
| Service contract | \$90,000 | \$128,962 | +43.3% |
| Discount rate | 10% | 17.0% | +7.0 points |

The flip value for the discount rate is the project's IRR. The table turns an abstract NPV into a question management can judge: how confident are we that Bear Co. will sell at least 8,701 coolers a year for five years? Notice that 8,701 is well above the 7,000-cooler [indifference point](./planning-techniques.md#comparing-cost-structures-the-indifference-point). At 7,000 coolers, automation only gets its \$600,000 back over five years; at 8,701, it also earns the 10% the money could earn elsewhere.

<MultipleChoice id="MCQ-BAR-00238">

Grizzly Inc. is considering a \$400,000 machine with a five-year life and no salvage value, depreciated straight-line, that would save \$25 of direct labor per unit and add a service contract costing \$50,000 a year. Grizzly budgets 8,000 units a year, its tax rate is 25%, and the five-year ordinary annuity factor at its 10% required return is 3.790787. At approximately what annual volume would the machine's net present value be zero?

- 5,200 units
  > At this volume the machine adds no operating income: \$25 × 5,200 = \$130,000 just covers the \$50,000 contract and \$80,000 of depreciation. The cash flows then only return the \$400,000, with nothing earned on it, so the NPV at 10% is negative.
- 6,221 units
  > This ignores income taxes: it sets the pre-tax savings, less the \$50,000 contract, equal to the \$105,519 needed each year. The savings are taxed at 25%, and depreciation saves tax.
- [o] 6,561 units
  > The machine must return \$400,000 ÷ 3.790787 = \$105,519 a year after tax. Depreciation saves \$20,000 of tax, so after-tax savings must be \$85,519, or \$114,025 before tax, and (\$114,025 + \$50,000) ÷ \$25 = 6,561.
- 7,628 units
  > This leaves out the \$20,000 a year of tax saved by depreciation (\$80,000 × 25%), so it asks the after-tax savings, net of the contract, to cover all \$105,519.

The NPV is zero when the annual after-tax cash flow equals \$400,000 ÷ 3.790787 = \$105,519:

$$
(\$25Q - \$50{,}000) \times 0.75 + \$80{,}000 \times 0.25 = \$105{,}519
$$

$$
Q = 6{,}561 \text{ units}
$$

Volume could fall about 18% from the budgeted 8,000 units before the machine stops earning its 10% return. The 5,200-unit volume, where the machine's added operating income is zero, is lower because it ignores the time value of money.

```drawing
id: FIG-BAR-00871
# Covering its costs is not yet earning 10%
text: A line chart of the machine's net present value by units a year. At 5,200 units, where added operating income is zero, the net present value is still about $97,000 below zero. It reaches zero at 6,561 units, and is about $102,000 at the budgeted 8,000.
chart h=480 x=5000..8200 y=-120000..120000:60000 $ xt="5200 Income is zero, 6561 NPV is zero, 8000 Budget"
- line gray 5200,-96737 8000,102279
- dot dark 5200,-96737 at=5320,-100000 ;; 5,200 units
- dot green 6561,0 at=6680,-22000 ;; 6,561 units
- dot dark 8000,102279 at=7340,104000 ;; 8,000 units
small Net present value, by units a year. Income is the added operating income.
[phone]
chart h=500 x=5000..8200 y=-120000..120000:60000 $ xt="5200 Too few, 8000 Budget"
- line gray 5200,-96737 8000,102279
- dot dark 5200,-96737 at=5500,-100000 ;; 5,200 units
- dot green 6561,0 at=6720,-26000 ;; 6,561 units
- dot dark 8000,102279 at=6560,104000 ;; 8,000 units
small Net present value, by units a year. At 5,200 units, added operating income is zero.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00239">

Sun Bear Co. is negotiating the price of a machine, quoted at \$300,000, that would save \$100,000 a year of cash operating costs before tax. The machine has a five-year life and no salvage value and would be depreciated straight-line. Sun Bear's tax rate is 25%, and the five-year ordinary annuity factor at its 10% required return is 3.790787. What is the highest price, approximately, at which the machine's NPV would still be zero or more?

- \$284,309
  > This discounts only the \$75,000 of after-tax savings and leaves out the tax saved by depreciation, which is part of the cash flow at any price.
- \$341,171
  > This holds the depreciation tax shield at \$15,000 a year, its amount at the quoted price. A higher price raises depreciation and the tax it saves.
- [o] \$350,799
  > At a price of P, the annual cash flow is \$75,000 + 25% × P ÷ 5. Its present value equals P when P = \$284,309 ÷ (1 - 0.05 × 3.790787) = \$350,799.
- \$379,079
  > This ignores income taxes, discounting the \$100,000 of pre-tax savings. The savings are taxed at 25%, and the depreciation tax shield gives back only part of that tax.

At the quoted price, the annual cash flow is \$75,000 of after-tax savings plus \$15,000 of tax saved by depreciation, and the NPV is \$90,000 × 3.790787 - \$300,000 = \$41,171. To find where the decision flips, let the price be P. Depreciation is P ÷ 5, so the tax shield is 0.05P, and the NPV is zero when (\$75,000 + 0.05P) × 3.790787 = P, or \$284,309 + 0.189539P = P. Then P = \$284,309 ÷ 0.810461 = \$350,799, about 17% above the quote. Because the shield grows with the price, the flip value is higher than the \$341,171 present value of the cash flows at the quoted price.

```drawing
id: FIG-BAR-00872
# A higher price also saves more tax
text: Bars to compare. At the $300,000 quote, the cash is worth $341,171: $284,309 (after-tax savings) and $56,862 (tax saved). At a price of $350,799, it is worth just the price: $284,309 (after-tax savings) and $66,490 (tax saved).
stack max=350799 At the $300,000 quote, the cash is worth $341,171
- gray 284309 $284,309 ;; After-tax savings
- green 56862 $56,862 ;; Tax saved
stack max=350799 At a price of $350,799, it is worth just the price
- gray 284309 $284,309 ;; After-tax savings
- green 66490 $66,490 ;; Tax saved
```

</MultipleChoice>

---

## What-If Scenarios {/* #what-if-scenarios */}

<Picture name="dominoes" />

Sensitivity analysis moves one assumption and freezes the rest. Real outcomes rarely behave that way: a recession lowers volume, pushes buyers toward the cheaper model, and loosens the labor market all at once. **What-if scenario analysis** changes several assumptions together, each set built around a coherent story.

### Base, Best, and Worst Cases {/* #base-best-and-worst-cases */}

Bear Co.'s worst case is a recession: fewer coolers, a mix that shifts to 70/30, and softer wages that shrink the labor saving to \$28 a cooler. The best case is a strong economy with a tight labor market, which raises both volume and the saving. The service contract has a fixed price, so it stays at \$90,000 in all three.

| Item | Worst | Base | Best |
|---|---:|---:|---:|
| Probability | 25% | 50% | 25% |
| Annual volume (coolers) | 7,500 | 10,000 | 11,500 |
| Mix, Standard to Premium | 70/30 | 60/40 | 60/40 |
| Labor savings per cooler | \$28 | \$30 | \$32 |
| After-tax cash flow from automating | \$120,000 | \$187,500 | \$238,500 |
| **NPV of automating** | **(\$145,106)** | **\$110,773** | **\$304,103** |
| Operating income, current plant | \$52,500 | \$240,000 | \$330,000 |
| Operating income, automated plant | \$52,500 | \$330,000 | \$488,000 |

<Picture name="three-folders" />

Three readings stand out. The decision does not survive the worst case. Automation widens the range of operating income, to \$52,500 to \$488,000 from \$52,500 to \$330,000, as its higher operating leverage predicts. And the mix shift lowers operating income under either plant but does not change the NPV of automating, because the labor saving is the same on both models. A scenario can include assumptions that matter for the budget but not for the decision, and the analyst should say which are which.

The worst case also shows why accounting profit is the wrong test for an investment. Both plants earn \$52,500, so automating adds nothing to operating income. The \$120,000 a year it adds to cash flow is just the depreciation coming back, which returns the \$600,000 over five years with nothing earned on it, a negative NPV at 10%.

<MultipleChoice id="MCQ-BAR-00240">

A machine would save Kodiak Partners \$12 of direct labor on every unit of both of its products. In its recession scenario, unit sales fall 20%, the mix shifts from the tent toward the lower-margin backpack, the labor saving falls to \$10 a unit, and the required return rises one percentage point. Which of these changes would lower the scenario's operating income but leave the machine's NPV unchanged?

- The 20% drop in total unit sales
  > Fewer units mean less total labor saving each year, so the drop lowers the machine's NPV as well as operating income.
- The fall in the labor saving to \$10 a unit
  > A smaller saving per unit lowers the machine's annual cash flow, and with it the NPV, as well as operating income.
- The one-point rise in the required return
  > A higher discount rate lowers the NPV but has no effect on operating income, the reverse of what the question asks.
- [o] The shift in mix toward the backpack
  > The machine saves the same amount on each product, so the mix does not change its total savings or its NPV. The mix lowers operating income because the backpack earns less.

A scenario can include assumptions that matter for the budget but not for the decision. Because the labor saving is the same on both products, the machine's cash flow depends on total units and the saving per unit, not on which products are sold. The shift toward the lower-margin backpack lowers operating income whether or not Kodiak buys the machine, so it does not change the NPV of buying it. The analyst should say which assumptions drive the decision and which only affect the budget.

```drawing
id: FIG-BAR-00873
# One change touches the budget and not the decision
text: A table. Sales fall 20%, Operating income: Lower; The machine's NPV: Lower. Mix shifts to the backpack, Operating income: Lower; The machine's NPV: No change. Labor saving falls to $10, Operating income: Lower; The machine's NPV: Lower. Required return rises, Operating income: No change; The machine's NPV: Lower.
table In the recession | Operating income | The machine's NPV
- Sales fall 20% | Lower | Lower
- Mix shifts to the backpack | __Lower__ | __No change__
- Labor saving falls to $10 | Lower | Lower
- Required return rises | No change | Lower
[phone]
table Recession | Income | NPV
- Sales fall | Lower | Lower
- Mix shifts | __Lower__ | __Same__
- Saving falls | Lower | Lower
- Return rises | Same | Lower
```

</MultipleChoice>

### Probability-Weighted Expected Value {/* #probability-weighted-expected-value */}

When management can attach probabilities to the scenarios, the **expected value** combines them into one number:

$$
E(\text{NPV}) = \sum (\text{Probability}_i \times \text{NPV}_i)
$$

For Bear Co., the expected NPV is 0.25 × (-\$145,106) + 0.50 × \$110,773 + 0.25 × \$304,103 = -\$36,276 + \$55,386 + \$76,026 = **\$95,136**. On average, automation creates value. But the average hides a one-in-four chance of an NPV of about -\$145,000, and whether Bear Co. can accept that is a judgment the numbers inform but do not make. The probabilities are estimates too, so an expected value is only as good as the judgment behind them.

<MultipleChoice id="MCQ-BAR-00241">

Panda Industries is evaluating a \$300,000 investment with a five-year life. Its analyst prepared three scenarios for the annual after-tax cash flow:

| Scenario | Probability | Annual after-tax cash flow |
|---|---:|---:|
| Worst | 30% | \$40,000 |
| Base | 50% | 90,000 |
| Best | 20% | 120,000 |

Panda's required return is 10%, and the present value of an ordinary annuity of \$1 for five periods at 10% is 3.790787. What is the expected net present value of the investment?

- [o] \$7,054
  > The expected annual cash flow is 0.30 × \$40,000 + 0.50 × \$90,000 + 0.20 × \$120,000 = \$81,000, and \$81,000 × 3.790787 - \$300,000 = \$7,054.
- \$15,899
  > This gives each scenario equal weight, using a simple average cash flow of \$83,333. The worst case is more likely (30%) than the best case (20%), so the weights must be the probabilities.
- \$41,171
  > This is the NPV of the base case alone. The expected value weights all three scenarios by their probabilities.
- \$105,000
  > This does not discount the cash flows: \$81,000 × 5 - \$300,000. Cash received over five years is worth less than \$300,000 spent today.

The scenario NPVs are -\$148,369 for the worst case, \$41,171 for the base case, and \$154,894 for the best case. Weighting them by their probabilities gives 0.30 × (-\$148,369) + 0.50 × \$41,171 + 0.20 × \$154,894 = \$7,054, the same as discounting the expected cash flow. The expected NPV is barely positive, and it hides a 30% chance of losing about \$148,000 in present value, which management must decide whether it can accept.

```drawing
id: FIG-BAR-00874
# The worst case takes back most of what the others add
text: A running total: Best case, 20%, $30,979; base case, 50%, plus $20,586; worst case, 30%, minus $44,511; expected NPV, $7,054. Each case's NPV, times its probability.
bridge h=360 $
- (start) Best case, // 20% | 30979
- Base case, // 50% | +20586
- Worst case, // 30% | -44511
- (total) Expected // NPV | 7054
small Each case's NPV, times its probability
[phone]
table | Amount
- Best case, 20% | $30,979
- Base case, 50% | 20,586
- Worst case, 30% | (44,511)
- (total) Expected NPV | $7,054
small Each case's NPV, times its probability
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00242">

Sun Bear Co. estimates the NPV of a new product line at -\$120,000 in a worst case (30% probability), \$60,000 in a base case (50%), and \$230,000 in a best case (20%). The expected NPV is \$40,000. Which conclusion is best supported?

- It will create \$40,000 of value, the amount the analysis predicts
  > An expected value is a probability-weighted average, not an outcome. The product line will produce something like one of the three results, and none of them is \$40,000.
- It should be rejected, because one of its scenarios has a negative NPV
  > One bad scenario does not make a project unacceptable. The expected NPV is positive; the downside is a risk for management to weigh, not an automatic reason to reject.
- [o] It creates value on average but has a 30% chance of a large loss
  > The expected NPV is positive, but the average hides a 30% chance of losing about \$120,000 in present value, which management must decide whether it can accept.
- Its base-case NPV of \$60,000 is the best single estimate of its value
  > The base case ignores the other two scenarios. The expected value weights all three by their probabilities, and here the worst case is more likely than the best.

The expected NPV is 0.30 × (-\$120,000) + 0.50 × \$60,000 + 0.20 × \$230,000 = -\$36,000 + \$30,000 + \$46,000 = \$40,000. On average, the product line creates value. But the average combines very different outcomes, including a 30% chance of a loss of about \$120,000, and whether Sun Bear can accept that is a judgment the numbers inform but do not make. The probabilities are estimates too.

```drawing
id: FIG-BAR-00875
# The $40,000 average hides a 30% chance of a large loss
text: A bar. Chances, with the NPV of each case: 30% (-$120,000), 50% ($60,000) and 20% ($230,000).
stack max=100 Chances, with the NPV of each case
- green 30 30% ;; __-$120,000__
- gray 50 50% ;; $60,000
- gray 20 20% ;; $230,000
```

</MultipleChoice>

#### Measuring Dispersion: Standard Deviation and the Coefficient of Variation {/* #measuring-dispersion-standard-deviation-and-the-coefficient-of-variation */}

<Picture name="ripples" />

An expected value says nothing about how widely the outcomes spread around it, and the spread is the risk. The **standard deviation** measures it: square each outcome's difference from the expected value, weight the squares by their probabilities, add them, and take the square root.

$$
\sigma = \sqrt{\sum \text{Probability}_i \times (\text{NPV}_i - E(\text{NPV}))^2}
$$

A larger standard deviation means a wider range of likely results. But a large project naturally has larger swings in dollars than a small one, so to compare the risk of projects of different sizes, divide the standard deviation by the expected value. The result, the **coefficient of variation** (CV), is the risk carried for each dollar of expected NPV, and the project with the lower CV offers less risk per dollar.

$$
CV = \frac{\sigma}{E(\text{NPV})}
$$

**Example (Bear Co.):** Automation's three NPVs differ from the expected \$95,136 by -\$240,242 in the worst case, \$15,637 in the base case, and \$208,967 in the best case. Squaring those differences, weighting them 25%, 50%, and 25%, adding, and taking the square root gives a standard deviation of about \$159,600, so the CV is \$159,600 ÷ \$95,136 = 1.68. A smaller project with an expected NPV of \$40,000 and a standard deviation of \$50,000 swings less in dollars, and it also carries less risk per dollar, with a CV of 1.25.

```drawing
id: FIG-BAR-00053
# Automation carries more risk for each dollar it earns
text: Two projects compared by expected NPV and standard deviation. Automation has an expected NPV of $95,136 and a standard deviation of $159,600, a coefficient of variation of 1.68. The smaller project has an expected NPV of $40,000 and a standard deviation of $50,000, a coefficient of variation of 1.25.
columns h=360 $
- (legend) gray Expected NPV
- (legend) green Standard deviation
- Automation // CV of 1.68 | 95136 | 159600
- Smaller project // CV of 1.25 | 40000 | 50000
[phone]
columns h=360 $
- (legend) gray Expected NPV
- (legend) green Standard deviation
- Automation, CV 1.68 | 95 | 160
- Smaller one, CV 1.25 | 40 | 50
small In thousands, rounded
```

<MultipleChoice id="MCQ-BAR-00243">

Grizzly Inc. estimates the NPV of a new store at -\$200,000 (25% probability), \$100,000 (50%), or \$200,000 (25%), for an expected NPV of \$50,000. Grizzly's required return is 12%. What is the standard deviation of the store's NPV?

- \$125,000
  > This weights the differences from the expected NPV without squaring them: 0.25 × \$250,000 + 0.50 × \$50,000 + 0.25 × \$150,000. The standard deviation squares the differences first and takes the square root at the end.
- [o] \$150,000
  > The squared differences from \$50,000, weighted by probability, add up to 22,500 in thousands of dollars squared, and the square root of 22,500 is 150, or \$150,000.
- \$158,114
  > This squares the NPVs themselves rather than their differences from the expected NPV of \$50,000. The standard deviation measures spread around the expected value.
- \$169,967
  > This gives each outcome a weight of one-third, both in finding the average (a simple mean of \$33,333 rather than \$50,000) and in weighting the squared differences from it. The base case is twice as likely as either of the others, so the weights must be the probabilities.

The differences from the expected NPV of \$50,000 are -\$250,000, \$50,000, and \$150,000. Working in thousands of dollars, the weighted squares are 0.25 × 62,500 + 0.50 × 2,500 + 0.25 × 22,500 = 15,625 + 1,250 + 5,625 = 22,500, and the square root is 150, so the standard deviation is \$150,000. The required return is already reflected in the NPVs and is not needed. With a CV of \$150,000 ÷ \$50,000 = 3.0, the store is risky for the value it is expected to add.

```drawing
id: FIG-BAR-00876
# Square each distance from $50,000, then weight it
text: A table. -$200, Distance: -$250; Squared: 62,500; Chance: 25%; Weighted: 15,625. $100, Distance: $50; Squared: 2,500; Chance: 50%; Weighted: 1,250. $200, Distance: $150; Squared: 22,500; Chance: 25%; Weighted: 5,625. Total, Weighted: 22,500. In thousands. The square root of 22,500 is 150, or $150,000.
table NPV | Distance | Squared | Chance | Weighted
- -$200 | -$250 | 62,500 | 25% | 15,625
- $100 | $50 | 2,500 | 50% | 1,250
- $200 | $150 | 22,500 | 25% | 5,625
- (total) Total | | | | 22,500
small In thousands. The square root of 22,500 is 150, or $150,000.
[phone]
table NPV | Squared | Chance | Share
- -$200 | 62,500 | 25% | 15,625
- $100 | 2,500 | 50% | 1,250
- $200 | 22,500 | 25% | 5,625
- (total) Total | | | 22,500
small In thousands, with each distance from $50 squared. The square root is 150.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00244">

Panda Industries is choosing between two projects. The North project has an expected NPV of \$200,000 and a standard deviation of \$160,000. The South project has an expected NPV of \$80,000 and a standard deviation of \$96,000. Which project carries less risk for each dollar of expected NPV, and what is that project's coefficient of variation, respectively?

- [o] North; 0.80
  > North's CV is \$160,000 ÷ \$200,000 = 0.80, lower than South's \$96,000 ÷ \$80,000 = 1.20, so it carries less risk per dollar even though it swings more in dollars.
- North; 1.25
  > This divides the expected NPV by the standard deviation, \$200,000 ÷ \$160,000. The CV divides the standard deviation by the expected NPV.
- South; 0.83
  > This inverts the ratio for both projects, expected NPV over standard deviation, and then picks the lower. Inverted, the lower number marks the riskier project.
- South; 1.20
  > South has the smaller standard deviation, but it is also a much smaller project. Its CV of 1.20 is higher than North's 0.80, so it carries more risk per dollar.

The coefficient of variation is the standard deviation divided by the expected value. North's is \$160,000 ÷ \$200,000 = 0.80 and South's is \$96,000 ÷ \$80,000 = 1.20. South's standard deviation is smaller in dollars only because the project is smaller. Per dollar of expected NPV, North is the less risky project, and it also has the higher expected NPV.

```drawing
id: FIG-BAR-00877
# Per dollar expected, the smaller project is riskier
text: Bars to compare. North: $160,000 ÷ $200,000: $0.80 of risk for each dollar. South: $96,000 ÷ $80,000: $1.20 of risk for each dollar.
stack max=1.2 North: $160,000 ÷ $200,000
- green 0.8 $0.80 of risk for each dollar
stack max=1.2 South: $96,000 ÷ $80,000
- gray 1.2 $1.20 of risk for each dollar
```

</MultipleChoice>

#### Decision Trees and the Value of Information {/* #decision-trees-and-the-value-of-information */}

<Picture name="decision-tree-path" />

A **decision tree** lays out a choice in the order it unfolds: a decision, then the uncertain outcomes that can follow it, each with a probability and a payoff. To solve it, work backward from the payoffs. At each uncertain point, take the expected value of the outcomes; at each decision, choose the branch with the highest expected value.

Trees make it easy to put a price on information. Information is valuable when it could change the decision. The **expected value of perfect information** (EVPI) is the expected value of deciding after learning the outcome, less the expected value of deciding now. It is the most the company should pay for a perfectly reliable forecast, and because real forecasts are imperfect, it is a ceiling on what any forecast is worth.

**Example (Bear Co.):** Bear is deciding whether to launch a new cooler line. There is a 40% chance the line succeeds, with an NPV of \$500,000, and a 60% chance it fails, with an NPV of -\$200,000. Launching has an expected NPV of 0.40 × \$500,000 + 0.60 × (-\$200,000) = \$80,000, better than the \$0 of not launching, so Bear would launch. A market test that revealed the outcome for certain would let Bear launch only if the line will succeed, for an expected NPV of 0.40 × \$500,000 = \$200,000. The EVPI is \$200,000 - \$80,000 = \$120,000, which equals the expected loss the test lets Bear avoid, 0.60 × \$200,000. If such a test costs \$30,000, buying it leaves Bear with an expected NPV of \$170,000, well above the \$80,000 of launching blind.

```drawing
id: FIG-BAR-00054
# Knowing the outcome first is worth $120,000
text: Two ways for Bear Co. to decide on the new cooler line. If it launches now, there is a 40% chance of a gain of $500,000 and a 60% chance of a loss of $200,000, worth $80,000 on average. If a perfect test comes first, Bear launches only when the line will succeed, so the 60% branch costs nothing and the choice is worth $200,000. The difference is $120,000.
svg h=430
<g fill="none" stroke="var(--quiet)" stroke-width="4"><path d="M300 90H400L500 40H590" /><path d="M400 90L500 140H590" /><path d="M300 320H400L500 270H590" /><path d="M400 320L500 370H590" /></g>
<text x="0" y="104" font-weight="500">Launch now</text><text x="0" y="334" font-weight="500">Test, then decide</text>
<text x="620" y="54">Succeeds, 40%</text><text x="1190" y="54" text-anchor="end">$500,000</text>
<text x="620" y="154">Fails, 60%</text><text x="1190" y="154" text-anchor="end">-$200,000</text>
<text x="620" y="284">Succeeds, 40%</text><text x="1190" y="284" text-anchor="end">$500,000</text>
<text x="620" y="384">Fails, 60%: stay out</text><text x="1190" y="384" text-anchor="end" fill="var(--green-text)" font-weight="500">$0</text>
<text x="1330" y="104" font-weight="500">Worth $80,000</text><text x="1330" y="334" font-weight="500" fill="var(--green-text)">Worth $200,000</text>
[phone]
svg h=640 w=760
<text x="0" y="40" font-weight="500">Launch now</text><text x="760" y="40" text-anchor="end" font-weight="500">Worth $80,000</text>
<g fill="none" stroke="var(--quiet)" stroke-width="4"><path d="M24 70V216H70" /><path d="M24 130H70" /><path d="M24 410V556H70" /><path d="M24 470H70" /></g>
<text x="96" y="146">Succeeds, 40%</text><text x="760" y="146" text-anchor="end">$500,000</text>
<text x="96" y="232">Fails, 60%</text><text x="760" y="232" text-anchor="end">-$200,000</text>
<text x="0" y="380" font-weight="500">Test, then decide</text><text x="760" y="380" text-anchor="end" font-weight="500" fill="var(--green-text)">Worth $200,000</text>
<text x="96" y="486">Succeeds, 40%</text><text x="760" y="486" text-anchor="end">$500,000</text>
<text x="96" y="572">Fails, 60%: stay out</text><text x="760" y="572" text-anchor="end" font-weight="500" fill="var(--green-text)">$0</text>
```

<MultipleChoice id="MCQ-BAR-00245">

Kodiak Partners is deciding whether to launch a new product. It estimates a 30% chance of an NPV of \$600,000 and a 70% chance of an NPV of -\$150,000. For \$40,000, Kodiak can run a market test that will tell it for certain which outcome will occur, and it would then launch only if the test shows success. What is Kodiak's expected NPV if it buys the test?

- \$35,000
  > This subtracts the test's cost from the expected NPV of launching without it. The test changes the decision: Kodiak would not launch when it shows failure, which avoids the expected loss.
- \$75,000
  > This is the expected NPV of launching without the test, 0.30 × \$600,000 - 0.70 × \$150,000. With the test, Kodiak avoids launching a product that will fail.
- [o] \$140,000
  > With the test, Kodiak launches only on success, for an expected NPV of 0.30 × \$600,000 = \$180,000, and pays \$40,000 for the test.
- \$180,000
  > This is the expected NPV of deciding with perfect information, but it leaves out the \$40,000 Kodiak pays for the test.

Without the test, launching has an expected NPV of 0.30 × \$600,000 + 0.70 × (-\$150,000) = \$180,000 - \$105,000 = \$75,000. With the test, Kodiak launches only when the product will succeed, so the expected NPV is 0.30 × \$600,000 + 0.70 × \$0 = \$180,000, less the \$40,000 test, or \$140,000. The test is worth buying: the information is worth \$105,000, the expected loss it avoids, and costs only \$40,000.

```drawing
id: FIG-BAR-00878
# The test costs $40,000 and avoids a $105,000 loss
text: A running total: Launch untested, $75,000; failures avoided, plus $105,000; cost of the test, minus $40,000; test, then decide, $140,000.
bridge h=360 $
- (start) Launch // untested | 75000
- Failures // avoided | +105000
- Cost of // the test | -40000
- (total) Test, then // decide | 140000
[phone]
table | Amount
- Launch untested | $75,000
- Failures avoided | 105,000
- Cost of the test | (40,000)
- (total) Test, then decide | $140,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00246">

Grizzly Inc. is deciding whether to build a plant. It estimates a 40% chance that demand will be strong, giving the plant an NPV of \$800,000, and a 60% chance that demand will be weak, giving an NPV of -\$300,000. A consulting firm offers a study that would tell Grizzly for certain which level of demand will occur before it decides. What is the most Grizzly should pay for the study?

- \$120,000
  > This weights the \$300,000 loss avoided by the 40% probability of strong demand. The study avoids the loss only when demand is weak, which has a 60% probability.
- \$140,000
  > This is the expected NPV of building without the study. The study is worth the improvement it makes to that expected value.
- [o] \$180,000
  > Deciding with the study is worth 0.40 × \$800,000 = \$320,000, against \$140,000 for building now, so perfect information is worth \$180,000.
- \$300,000
  > This is the loss the study avoids if demand is weak, but weak demand has only a 60% probability. The study's value is the expected loss avoided.

Without the study, building has an expected NPV of 0.40 × \$800,000 + 0.60 × (-\$300,000) = \$320,000 - \$180,000 = \$140,000, so Grizzly would build. With perfect information, it builds only when demand will be strong: 0.40 × \$800,000 = \$320,000. The expected value of perfect information is \$320,000 - \$140,000 = \$180,000, the same as the expected loss avoided, 0.60 × \$300,000. Grizzly should pay no more than \$180,000.

</MultipleChoice>

### Sensitivity Analysis Versus Scenario Analysis {/* #sensitivity-analysis-versus-scenario-analysis */}

| Feature | Sensitivity analysis | Scenario (what-if) analysis |
|---|---|---|
| What changes | One assumption at a time | Several assumptions together |
| Question answered | Which assumption matters most, and where does the decision flip? | What happens if a coherent set of conditions occurs? |
| Typical output | Sensitivity table, tornado ranking, flip values | Base, best, and worst cases; expected value |
| Weakness | Ignores assumptions that move together | Covers only the few stories chosen |

The two work best together. Sensitivity analysis tells Bear Co. that volume drives the decision, and the scenarios show what volume looks like alongside everything that moves with it in a recession.

<MultipleChoice id="MCQ-BAR-00247">

Polar Inc.'s analyst tested a project's NPV by moving each assumption 10% up and down while holding the others at their base values. Polar's CFO points out that in a recession, unit sales, selling prices, and wage rates would all fall at the same time. Which technique addresses the CFO's concern, and what is that technique's main weakness, respectively?

- [o] Scenario analysis; it covers only the few stories chosen
  > Scenario analysis changes several assumptions together around a coherent story such as a recession. Its weakness is that it covers only the stories the analyst chooses to build.
- Scenario analysis; it ignores assumptions that move together
  > Scenario analysis is the right technique, but ignoring assumptions that move together is the weakness of sensitivity analysis, the very problem the CFO raised.
- Sensitivity analysis; it covers only the few stories chosen
  > Sensitivity analysis is what the analyst already did. It moves one assumption at a time, so it cannot show the combined effect the CFO describes.
- A tornado ranking; it ignores assumptions that move together
  > A tornado ranking is a form of sensitivity analysis. It moves each assumption across its own range, but still one at a time.

Sensitivity analysis changes one assumption at a time and holds the rest at their base values, so it misses assumptions that move together, as sales, prices, and wages do in a recession. Scenario analysis changes several assumptions together, each set built around a coherent story, but it covers only the few stories chosen. The two work best together: sensitivity analysis finds the assumptions that matter, and scenarios show how they move in combination.

```drawing
id: FIG-BAR-00879
# In a recession, nothing moves alone
text: Sensitivity analysis: Sales move, and prices and wages stay put; Then the next one moves. Scenario analysis: Sales, prices, and wages all fall together; But only in the few stories chosen.
buckets
- Sensitivity analysis
  - Sales move, and prices // and wages stay put
  - Then the next one moves
- Scenario analysis
  - Sales, prices, and wages // all fall together
  - But only in the few // stories chosen
```

</MultipleChoice>

### Monte Carlo Simulation {/* #monte-carlo-simulation */}

<Picture name="lottery-balls" />

Three scenarios are a coarse picture of risk. **Monte Carlo simulation** fills in the picture. Instead of one estimate or three cases, the analyst gives each uncertain input a probability distribution: volume might center on 10,000 coolers with most outcomes between 8,000 and 12,000, and the labor saving might fall anywhere from \$27 to \$33 a cooler. The analyst also specifies which inputs move together, such as volume and mix in a recession. A computer then draws a value for every input, computes the NPV, and repeats the process thousands of times. The output is a distribution of NPVs, from which the analyst can read the average, the spread, and the probability of any result, such as a negative NPV.

Suppose Bear Co. runs 10,000 trials and 1,700 of them produce a negative NPV. The estimated probability that automation fails to earn its 10% return is about 17%. The three scenarios gave only a rough version of that answer: one case in four, the worst case, was negative, but the scenarios say nothing about the many outcomes between the cases.

Simulation does not remove judgment. The distributions and the links between inputs are estimates, so a model built on poor inputs produces a precise-looking but unreliable answer. And like an expected value, the result informs the decision rather than making it: management still has to decide whether a 17% chance of losing value is acceptable.

<MultipleChoice id="MCQ-BAR-00248">

Polar Inc.'s analyst has prepared base, best, and worst cases for a project's NPV, each built around a coherent story. The CFO asks the analyst to run a Monte Carlo simulation as well, with a probability distribution for each uncertain input. What will the simulation add to the analysis?

- [o] A distribution of NPVs drawn from thousands of trials
  > The simulation computes the NPV thousands of times with inputs drawn from their distributions, so it shows the whole range of outcomes and the probability of each, such as a negative NPV.
- An NPV that does not depend on management's estimates
  > The distributions and the links between inputs are management's estimates, so the simulation is only as good as they are.
- The NPV when several assumptions change together
  > Polar's scenarios already change several assumptions together. The simulation adds thousands of combinations and their probabilities, not just a few stories.
- A decision that no longer needs management's judgment
  > Like an expected value, a simulation informs the decision. Management still decides whether the chance of a loss is acceptable.

Scenario analysis shows a few coherent stories. Monte Carlo simulation draws each uncertain input from its probability distribution, computes the NPV, and repeats the process thousands of times, producing a distribution of NPVs. From it the analyst can read the average, the spread, and the probability of results such as a negative NPV. Its inputs are still estimates, and the decision is still management's.

```drawing
id: FIG-BAR-00880
# Three cases are three dots, and thousands are a shape
text: A curve of how often each net present value comes up in a simulation, low for a large loss, highest near the average, and low again for a large gain. Under it, the worst, base, and best cases are only three points.
chart h=420 x=0..10 y=0..10:20 xt="1.5 Worst case, 5.5 Base case, 9 Best case"
- area green 0,0 1,0.5 2,1.5 3,3.5 4,6.5 5,8.8 5.5,9.2 6,8.8 7,6.5 8,3.5 9,1.5 10,0.5 10,0 at=4.35,3 ;; Thousands of trials
- dot dark 1.5,0
- dot dark 5.5,0
- dot dark 9,0
small How often each NPV comes up, from a loss at the left to a gain at the right
[phone]
chart h=420 x=0..10 y=0..10:20 xt="1.5 Worst, 5.5 Base, 9 Best"
- area green 0,0 1,0.5 2,1.5 3,3.5 4,6.5 5,8.8 5.5,9.2 6,8.8 7,6.5 8,3.5 9,1.5 10,0.5 10,0 at=3.6,3 ;; Trials
- dot dark 1.5,0
- dot dark 5.5,0
- dot dark 9,0
small How often each NPV comes up, from a loss at the left to a gain at the right
```

</MultipleChoice>

### Worked Example: Should Grizzly Air Buy a Plane? {/* #worked-example-should-grizzly-air-buy-a-plane */}

<Picture name="plane" />

One more company, from the first guess to the last, with round numbers that you can follow on a basic calculator. Grizzly Air flies tourists over the mountains. It can buy a second plane for \$400,000 and would fly it for five years. It expects 2,500 passengers a year, who leave a contribution margin of \$70 each, and the pilot and the hangar cost \$50,000 a year. The discount rate is 8%, and the present value factor for five equal yearly amounts is 3.992710. Leave taxes out. Net present values are rounded to the nearest \$1,000.

**1. The plan.** The plane brings in 2,500 × \$70 - \$50,000 = \$125,000 a year. Its NPV is \$125,000 × 3.992710 - \$400,000 = **\$99,000**, so on the plan, Grizzly Air buys it.

**2. Where the decision flips.** Work backward from an NPV of zero. To pay back \$400,000 at 8%, the plane has to bring in \$400,000 ÷ 3.992710 = \$100,183 a year. Add back the \$50,000 of fixed costs, and the passengers together have to leave \$150,183. Divide that by the \$70 margin to get the passengers, or by the 2,500 passengers to get the margin:

| It flips at zero | The plan | Flips at | Room |
|---|---:|---:|---:|
| Passengers a year | 2,500 | 2,146 | 14% |
| Margin on each passenger | \$70 | \$60 | 14% |
| Price of the plane | \$400,000 | \$499,000 | 25% |

Passengers and margin have the same room, because the two are multiplied together. They do not carry the same risk: Grizzly Air sets its own ticket price, but a rainy summer could easily keep more than 14% of the passengers away.

**3. Three stories.** In a weak economy, fewer people travel, and Grizzly Air cuts its price to fill the seats. In a strong one, both go up:

| | Worst | Base | Best |
|---|---:|---:|---:|
| Passengers a year | 1,800 | 2,500 | 2,900 |
| Margin on each passenger | \$64 | \$70 | \$74 |
| Cash from the plane each year | \$65,200 | \$125,000 | \$164,600 |
| NPV | (\$140,000) | \$99,000 | \$257,000 |
| Probability | 25% | 50% | 25% |

The expected NPV is 0.25 × (-\$140,000) + 0.50 × \$99,000 + 0.25 × \$257,000 = -\$35,000 + \$49,500 + \$64,250 = **\$78,750**.

**4. Is something else less risky?** With the same money, Grizzly Air could open a gift shop instead. Its NPV would be -\$40,000 (20% likely), \$30,000 (50%), or \$80,000 (30%), so its expected NPV is -\$8,000 + \$15,000 + \$24,000 = \$31,000. To measure its spread, take each result's distance from \$31,000, square it, weight it, add, and take the square root:

| In thousands | Distance from \$31 | Squared | Probability | Weighted |
|---|---:|---:|---:|---:|
| Worst, (\$40) | (71) | 5,041 | 20% | 1,008.2 |
| Base, \$30 | (1) | 1 | 50% | 0.5 |
| Best, \$80 | 49 | 2,401 | 30% | 720.3 |
| **Variance** | | | | **1,729.0** |

The square root of 1,729 is 41.6, so the standard deviation is about \$42,000. The same steps give about \$142,000 for the plane.

```drawing
id: FIG-BAR-01502
# The plane pays more, and can lose more
text: The three possible net present values of each project, in thousands of dollars. The plane's are a loss of $140, $99, and $257, and its expected value is $78.75. The gift shop's are a loss of $40, $30, and $80, much closer together, and its expected value is $31.
svg h=440
<path d="M860 30V186M860 244V370" stroke="var(--line)" stroke-width="3" />
<text class="ax" x="860" y="424" text-anchor="middle">$0</text>
<text x="0" y="122" font-weight="500">The plane</text>
<path d="M440 110H1631" stroke="var(--line)" stroke-width="6" />
<path d="M1095 66V154" stroke="var(--green)" stroke-width="8" />
<text class="ax" x="1095" y="42" text-anchor="middle">Expected: $78.75</text>
<circle cx="440" cy="110" r="17" fill="var(--text)" /><circle cx="1157" cy="110" r="17" fill="var(--text)" /><circle cx="1631" cy="110" r="17" fill="var(--text)" />
<text x="440" y="186" text-anchor="middle">-$140</text><text x="1157" y="186" text-anchor="middle">$99</text><text x="1631" y="186" text-anchor="middle">$257</text>
<text x="0" y="292" font-weight="500">The gift shop</text>
<path d="M740 280H1100" stroke="var(--line)" stroke-width="6" />
<path d="M953 244V316" stroke="var(--green)" stroke-width="8" />
<text class="ax" x="953" y="226" text-anchor="middle">Expected: $31</text>
<circle cx="740" cy="280" r="17" fill="var(--text)" /><circle cx="950" cy="280" r="17" fill="var(--text)" /><circle cx="1100" cy="280" r="17" fill="var(--text)" />
<text x="740" y="356" text-anchor="middle">-$40</text><text x="950" y="356" text-anchor="middle">$30</text><text x="1100" y="356" text-anchor="middle">$80</text>
small Net present value, in thousands
[phone]
svg h=560 w=760
<path d="M297 112V250M297 368V480" stroke="var(--line)" stroke-width="3" />
<text class="ax" x="297" y="526" text-anchor="middle">$0</text>
<text x="0" y="40" font-weight="500">The plane</text>
<path d="M40 150H715" stroke="var(--line)" stroke-width="6" />
<path d="M444 108V192" stroke="var(--green)" stroke-width="8" />
<text class="ax" x="460" y="90" text-anchor="middle">Expected: $78.75</text>
<circle cx="40" cy="150" r="16" fill="var(--text)" /><circle cx="479" cy="150" r="16" fill="var(--text)" /><circle cx="715" cy="150" r="16" fill="var(--text)" />
<text x="50" y="230" text-anchor="middle">-$140</text><text x="479" y="230" text-anchor="middle">$99</text><text x="712" y="230" text-anchor="middle">$257</text>
<text x="0" y="310" font-weight="500">The gift shop</text>
<path d="M223 400H444" stroke="var(--line)" stroke-width="6" />
<path d="M354 366V434" stroke="var(--green)" stroke-width="8" />
<text class="ax" x="354" y="350" text-anchor="middle">Expected: $31</text>
<circle cx="223" cy="400" r="16" fill="var(--text)" /><circle cx="352" cy="400" r="16" fill="var(--text)" /><circle cx="444" cy="400" r="16" fill="var(--text)" />
<text x="216" y="474" text-anchor="middle">-$40</text><text x="352" y="474" text-anchor="middle">$30</text><text x="450" y="474" text-anchor="middle">$80</text>
small Net present value, in thousands
```

Divide each standard deviation by its expected NPV. The plane's coefficient of variation is \$142,000 ÷ \$78,750 = 1.80, and the gift shop's is \$42,000 ÷ \$31,000, or 1.34 before rounding. So the gift shop carries less risk for each dollar that Grizzly Air can expect, and the plane is worth more on average. Neither number makes the decision. If losing \$140,000 would sink the company, the plane's higher average does not help it.

---

## Predictive Analytics {/* #predictive-analytics */}

<Picture name="weather-vane-data" />

Predictive analytics uses historical data and statistical or machine-learning models to predict an outcome that is not yet known. It follows **descriptive** analytics (what happened) and **diagnostic** analytics (why), and it comes before **prescriptive** analytics (what to do about it). The two models you will meet most often are **regression**, which predicts a number such as next year's unit sales, and **classification**, which predicts a category such as whether a dealer will leave. Simple regression (intercept, slope, correlation, and $R^2$) is introduced in [Budgeting, Forecasting, and Projection](./budgeting-forecasting-and-projection.md#forecasting-techniques). This section reads a full regression output and uses it to test the assumption the sensitivity analysis flagged: Bear Co.'s volume.

<MultipleChoice id="MCQ-BAR-00249">

Moon Bear Outdoors wants to predict, for each of its 500 dealers, whether the dealer will stop carrying its products next year, so that its sales team can visit those most at risk. Which of the following tools fits that question best?

- A descriptive report of the dealers that left last year
  > Descriptive analytics reports what happened. It can show which dealers left, but it does not predict which ones will leave next.
- A regression model that predicts each dealer's unit purchases
  > Regression predicts a number, such as unit purchases. The question asks for a category for each dealer: leaves or stays.
- A prescriptive model that chooses which dealers to visit
  > Prescriptive analytics comes after prediction: it recommends what to do once the risk is known. Moon Bear first needs the prediction.
- [o] A classification model that flags dealers likely to leave
  > Whether a dealer will leave is a category, and predicting a category for each case is what a classification model does.

Analytics runs from descriptive (what happened) to diagnostic (why), predictive (what will happen), and prescriptive (what to do about it). Moon Bear's question is predictive, and its answer for each dealer is a category, leave or stay, so it calls for a classification model. A regression model would fit a question whose answer is a number, such as how many units each dealer will buy.

</MultipleChoice>

### Reading Regression Output {/* #reading-regression-output */}

Bear Co. sells through dealers in 30 sales territories. To test the sales team's forecast of 10,000 coolers, an analyst regressed each territory's 2026 unit sales on three possible drivers: the number of dealers, the advertising budget in thousands of dollars, and the sales rep's years of experience. The territories had 6 to 15 dealers and \$6,000 to \$20,000 of advertising each, and together they sold 9,355 coolers through 300 dealers on \$376,000 of advertising. The output, as an exam exhibit would show it:

**Regression statistics**

| Statistic | Value |
|---|---:|
| Multiple R | 0.936 |
| R Square | 0.876 |
| Adjusted R Square | 0.862 |
| Standard Error | 19.31 |
| Observations | 30 |

**Coefficients**

| Variable | Coefficient | Standard Error | t Stat | P-value |
|---|---:|---:|---:|---:|
| Intercept | 57.13 | 24.91 | 2.29 | 0.030 |
| Dealers | 19.64 | 1.55 | 12.64 | 0.000 |
| Advertising (\$000) | 5.06 | 0.81 | 6.22 | 0.000 |
| Rep experience (years) | -0.57 | 0.94 | -0.60 | 0.551 |

Read it in this order:

- **Coefficients** give the predicted change in sales for a one-unit change in each driver, holding the others constant: about 19.64 more coolers a year for each additional dealer and 5.06 more for each additional \$1,000 of advertising. The prediction equation is Units = 57.13 + 19.64 × Dealers + 5.06 × Advertising - 0.57 × Experience. The intercept is the prediction for a territory with no dealers and no advertising, which does not exist in the data, so it has no business meaning on its own.
- **R Square** (0.876) is the share of the variation in territory sales that the model explains, 87.6%. **Multiple R** (0.936) is its square root. **Adjusted R Square** (0.862) charges a penalty for each added variable, so use it to compare models with different numbers of variables.
- **Standard Error** (19.31) is the standard error of the estimate, the typical size of a prediction miss in coolers. Roughly 95% of actual results fall within two standard errors (about 39 coolers) of the prediction.
- **t Stat** is the coefficient divided by its standard error, and the **P-value** is the probability of a t that large if the true coefficient were zero. A p-value below 0.05, or a t above about 2, is the usual test for a **statistically significant** driver. Dealers and advertising pass easily. Rep experience fails (p = 0.551): the data give no reason to think it predicts sales, and its negative sign does not mean that experienced reps sell less.

Dropping rep experience leaves R Square almost unchanged (0.874) and raises adjusted R Square to 0.865, so the simpler model is the better one.

<MultipleChoice id="MCQ-BAR-00250">

Sun Bear Co. regressed the monthly shipping cost of its 36 warehouses on three possible drivers. The output shows:

| Statistic | Value |
|---|---:|
| Multiple R | 0.900 |
| R Square | 0.810 |
| Adjusted R Square | 0.792 |
| Standard Error | 4,200 |

| Variable | Coefficient | Standard Error | t Stat | P-value |
|---|---:|---:|---:|---:|
| Intercept | 12,500 | 5,100 | 2.45 | 0.020 |
| Orders shipped | 3.20 | 0.40 | 8.00 | 0.000 |
| Average package weight (pounds) | 450 | 120 | 3.75 | 0.001 |
| Temporary workers | 150 | 300 | 0.50 | 0.620 |

Which of the following conclusions does the output support?

- The model explains 90% of the variation in monthly shipping cost.
  > 0.900 is Multiple R. The share of the variation explained is R Square, 0.810, or 81%.
- Each added temporary worker raises monthly shipping cost by about \$150.
  > The p-value of 0.620 is far above 0.05, so the data give no reason to think temporary workers affect cost at all.
- Adding more drivers would improve the model, because R Square would rise.
  > R Square rises whenever a variable is added, even one that is pure noise. Adjusted R Square and the p-values are the tests of whether a variable belongs.
- [o] Each added order shipped is associated with about \$3.20 of added cost.
  > The orders coefficient is 3.20, with a t of 8.00 and a p-value below 0.001, so it is significant. It measures the change in cost per order with the other drivers held constant.

Read each coefficient with its p-value. Orders shipped (p = 0.000) and package weight (p = 0.001) are significant drivers; temporary workers (p = 0.620) are not. The orders coefficient means each added order is associated with about \$3.20 more monthly cost, holding package weight and staffing constant. R Square of 0.810 means the model explains 81% of the variation in cost, and Multiple R is its square root. The standard error of 4,200 means a typical prediction misses by about \$4,200.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00251">

Grizzly Inc. regressed the monthly maintenance cost of its plants on four possible drivers. Part of the output:

| Variable | Coefficient | Standard Error |
|---|---:|---:|
| Intercept | 2,400 | 900 |
| Machine hours | 4.20 | 0.70 |
| Batches run | 85.00 | 25.00 |
| Average batch size (units) | -9.00 | 3.00 |
| Overtime hours | 6.50 | 4.10 |

Using the usual rule of thumb for statistical significance, which driver should Grizzly consider dropping from the model?

- Machine hours
  > Its coefficient is the smallest, but a coefficient's size depends on the units the driver is measured in. Its t statistic is 4.20 ÷ 0.70 = 6.0, well above 2.
- Batches run
  > It has the largest standard error, but significance depends on the coefficient relative to its standard error: 85.00 ÷ 25.00 = 3.4.
- Average batch size
  > Its coefficient is negative, but the test looks at the size of t, not its sign. A t of -3.0 is significant: cost falls as batches get larger.
- [o] Overtime hours
  > Its t statistic is 6.50 ÷ 4.10 = 1.6, below the rule-of-thumb 2, so the data give no reliable evidence that overtime drives maintenance cost.

The t statistic is each coefficient divided by its standard error: 6.0 for machine hours, 3.4 for batches run, -3.0 for average batch size, and 1.6 for overtime hours. A t above about 2 in absolute value (or a p-value below 0.05) marks a significant driver, so only overtime hours fails. Grizzly should consider dropping it and check that adjusted R Square holds up or improves without it.

```drawing
id: FIG-BAR-00881
# Only overtime hours falls short of 2
text: Columns. Machine hours: 6. Batches run: 3.4. Batch size: 3. Overtime hours: 1.6. The t statistic, without its sign: each coefficient, divided by its standard error.
columns h=340
- gray Machine hours | 6.0
- gray Batches run | 3.4
- gray Batch size | 3.0
- green Overtime hours | 1.6
small The t statistic, without its sign: each coefficient, divided by its standard error
[phone]
table Driver | t, without its sign
- Machine hours | 6.0
- Batches run | 3.4
- Batch size | 3.0
- Overtime hours | __1.6__
```

</MultipleChoice>

### Using the Model to Predict {/* #using-the-model-to-predict */}

<Picture name="plan" />

The sales team's 2027 plan adds 10 dealers (to 310) and raises advertising by \$24,000 (to \$400,000), with the same reps. A regression with an intercept reproduces the total of the data it was fitted on, so the model's 2027 forecast is the 2026 total plus the predicted effect of the changes:

$$
9{,}355 + (19.64 \times 10) + (5.06 \times 24) = 9{,}355 + 196.4 + 121.4 = 9{,}672.8 \text{, or } 9{,}673 \text{ coolers}
$$

The model supports 9,673 coolers, about 3% below the sales team's 10,000 but above the 8,701-cooler flip point. The same equation predicts a single territory: one with 12 dealers, \$15,000 of advertising, and a rep with 5 years' experience should sell 57.13 + 235.68 + 75.90 - 2.85 = 366 coolers, with a rough 95% range of 327 to 404 (two standard errors either side).

**A second test: the sales team's record.** The regression tests a forecast before the year begins. The team's past misses test the people who made it. Suppose that in 2026, the sales team forecast each quarter's coolers too (an error is actual minus forecast, as in [Measuring Forecast Accuracy](./budgeting-forecasting-and-projection.md#measuring-forecast-accuracy)):

| 2026 quarter | Forecast | Actual | Error | Without the sign | As a percent of actual |
|---|---:|---:|---:|---:|---:|
| First | 2,300 | 2,200 | -100 | 100 | 4.5% |
| Second | 2,900 | 2,750 | -150 | 150 | 5.5% |
| Third | 2,600 | 2,650 | +50 | 50 | 1.9% |
| Fourth | 1,955 | 1,755 | -200 | 200 | 11.4% |
| **Year** | **9,755** | **9,355** | **-400** | **500** | |
| **Average** | | | **-100** | **125** | **5.8%** |

The MAD is 125 coolers, and the MAPE is 5.8%. The bias is -100: on average, the team forecast 100 coolers a quarter too many, or 400 a year. If it is as hopeful about 2027, its 10,000 is really about 9,600. The regression, which knows nothing about the team's record, says 9,673. When two tests that use different evidence land that close together, the budget should start near their answer and not at 10,000.

<MultipleChoice id="MCQ-BAR-00252">

Polar Inc. fitted the following regression to the unit sales of its territories, which have 5 to 20 dealers and \$10,000 to \$40,000 of advertising each:

Units = 80 + 18 × Dealers + 4.5 × Advertising (in thousands of dollars)

The intercept's standard error is 30, and the standard error of the estimate is 22. Using two standard errors, in what range should about 95% of actual results fall for a territory with 12 dealers and \$20,000 of advertising?

- 262 to 350 units
  > This leaves out the intercept of 80 and centers the range on 306 units. The prediction includes the intercept: 80 + 216 + 90 = 386 units.
- 326 to 446 units
  > This uses the intercept's standard error of 30. The spread of actual results around a prediction is measured by the standard error of the estimate, 22.
- [o] 342 to 430 units
  > The prediction is 80 + 18 × 12 + 4.5 × 20 = 386 units, and two standard errors of the estimate are 2 × 22 = 44 units.
- 364 to 408 units
  > This is one standard error either side of 386, which covers only about two-thirds of actual results. The rough 95% range is two standard errors either side.

The prediction is 80 + (18 × 12) + (4.5 × 20) = 80 + 216 + 90 = 386 units; advertising is measured in thousands, so \$20,000 enters as 20. Two standard errors of the estimate are 2 × 22 = 44 units, so the rough 95% range is 342 to 430 units. The territory's 12 dealers and \$20,000 of advertising lie inside the range of the data, so the prediction is not an extrapolation.

```drawing
id: FIG-BAR-00882
# The prediction is the middle of a range
text: A timeline. 342 units: 44 below. 386 units: The prediction. 430 units: 44 above. A period: About 95% of actual results.
timeline 320..452
- 342 w=300 342 units ;; 44 below
- 386 w=340 __386 units__ ;; The prediction
- 430 w=300 430 units ;; 44 above
- span green 342..430 About 95% of actual results
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00253">

Sun Bear Co. regressed the Year 1 unit sales of its 25 territories on two drivers:

Units = 200 + 20 × Reps + 3 × Advertising (in thousands of dollars)

In total, the territories had 300 reps and \$2,400,000 of advertising and sold 18,200 units. For Year 2, Sun Bear will add 10 reps and \$100,000 of advertising, keeping each territory within the range of the data. With nothing else changing, what total unit sales does the model forecast for Year 2?

- 13,900 units
  > This applies the territory equation once to the company totals: 200 + 20 × 310 + 3 × 2,500. That counts the intercept once instead of once for each of the 25 territories.
- [o] 18,700 units
  > The model reproduces the Year 1 total, so the forecast is 18,200 + (20 × 10) + (3 × 100) = 18,700 units.
- 18,900 units
  > This adds the intercept to the effect of the changes. The intercept is already in each territory's prediction; only the added reps and advertising add units.
- 23,700 units
  > This adds the intercept for every territory, 25 × 200 = 5,000 units, on top of the Year 1 total, which already includes it.

A regression with an intercept reproduces the total of the data it was fitted on: 25 × 200 + 20 × 300 + 3 × 2,400 = 18,200 units. The Year 2 forecast is that total plus the predicted effect of the changes: 10 more reps add 200 units, and \$100,000 more advertising, entered as 100, adds 300, for 18,700 units. Summing the equation over the 25 territories with the new totals gives the same answer: 5,000 + 6,200 + 7,500 = 18,700.

```drawing
id: FIG-BAR-00883
# Start from last year's total and add the changes
text: A running total: Year 1 units, 18,200; 10 more reps, plus 200; $100,000 more advertising, plus 300; Year 2 forecast, 18,700.
bridge h=360 min=17500
- (start) Year 1 // units | 18200
- 10 more // reps | +200
- $100,000 more // advertising | +300
- (total) Year 2 // forecast | 18700
small The columns start at 17,500 units.
[phone]
table | Amount
- Year 1 units | 18,200
- 10 more reps | 200
- $100,000 more advertising | 300
- (total) Year 2 forecast | 18,700
```

</MultipleChoice>

### Limits: Extrapolation, Causation, and Overfitting {/* #limits-extrapolation-causation-and-overfitting */}

**Extrapolation.** A model is reliable only within the range of its data. Change the territory above to 25 dealers and the model returns 621 coolers, but nothing in data drawn from 6 to 15 dealers says the relationship stays linear that far out; dealers crowded into one territory may take sales from each other. The same caution applies across time: a model fitted on one year's territories says nothing about a recession that lowers sales everywhere at once.

```drawing
id: FIG-BAR-00055
# The data stop at 15 dealers, and the line does not
text: A line chart of predicted cooler sales for a territory with $15,000 of advertising. Within the data, from 6 to 15 dealers, the model can be trusted: 12 dealers should sell 366 coolers. Past 15 dealers, the line runs on to 621 coolers at 25 dealers, where there are no data behind it.
slide: bar/4.7/range
chart h=480 x=0..25 y=0..750:250 xt="6 6 dealers, 15 15 dealers, 25 25 dealers"
- area green 6,0 6,750 15,750 15,0 at=8.2,640 ;; Where the data are
- line dark 6,248 15,425
- line gray 15,425 25,621 dash=1
- dot dark 12,366 at=10.8,235 ;; 366 coolers
- dot gray 25,621 at=20.4,680 ;; 621 coolers?
[phone]
chart h=500 x=0..25 y=0..750:250 xt="6 6, 15 15, 25 25 dealers"
- area green 6,0 6,750 15,750 15,0 at=7.2,640 ;; The data
- line dark 6,248 15,425
- line gray 15,425 25,621 dash=1
- dot dark 12,366 at=9.7,225 ;; 366
- dot gray 25,621 at=20,690 ;; 621?
small Coolers sold in a territory, by number of dealers
```

**Correlation is not causation.** The advertising coefficient says territories with bigger budgets sold more, not that the budgets caused the sales. If Bear Co. sets each territory's budget from its past sales, strong territories get more advertising because they are strong, and the coefficient overstates what an extra \$24,000 will buy. A controlled test, raising advertising in some comparable territories and not in others, is the way to find out.

**Overfitting.** Adding a variable never lowers R Square and almost always raises it, even when the variable is noise, because the model bends to fit the quirks of the sample. A model with many variables and few observations can match the past closely and predict the future badly. The defenses are to prefer the simpler model when adjusted R Square supports it, drop variables that are not significant, and test the model on data it was not fitted on (a holdout sample) before relying on it.

<MultipleChoice id="MCQ-BAR-00254">

Moon Bear Outdoors fitted two regression models to 24 months of sales data. Model 1 uses two drivers, both statistically significant. Model 2 adds six more drivers, none of them significant at the 5% level.

| Statistic | Model 1 | Model 2 |
|---|---:|---:|
| R Square | 0.78 | 0.80 |
| Adjusted R Square | 0.76 | 0.69 |

Which conclusion is best supported?

- Model 2 is better, because it explains more of the variation in past sales.
  > R Square always rises when a variable is added, even one that is pure noise, so Model 2's higher R Square does not show that the six drivers help.
- [o] Model 1 is better, because adjusted R Square penalizes the six added drivers.
  > Adjusted R Square charges for each added variable, and Model 2's falls to 0.69 from Model 1's 0.76. None of the six drivers is significant, so Model 2 is fitting noise.
- Model 2 is better, because each added driver makes its forecasts more precise.
  > Variables that are not significant add noise, not precision. A model fitted closely to a small sample usually predicts new data worse.
- The two models are equally good, because their R Square values are nearly equal.
  > Comparing models with different numbers of variables calls for adjusted R Square, where Model 1 is clearly ahead.

Adding a variable always raises R Square, because the model bends to fit the quirks of the sample. Adjusted R Square charges a penalty for each variable, so it is the right measure for comparing models of different sizes: Model 1's 0.76 beats Model 2's 0.69. With eight drivers and only 24 observations, none of the six additions significant, Model 2 is overfitted: it matches the past slightly better and is likely to predict the future worse. Testing both models on months they were not fitted on would confirm it.

```drawing
id: FIG-BAR-00884
# Six weak drivers raise one measure and lower the other
text: Columns. Model 1: two drivers: 0.78 (R Square), 0.76 (Adjusted R Square). Model 2: eight drivers: 0.8 (R Square), 0.69 (Adjusted R Square).
columns h=340
- (legend) gray R Square
- (legend) green Adjusted R Square
- Model 1: two drivers | 0.78 | 0.76
- Model 2: eight drivers | 0.80 | 0.69
[phone]
columns h=340
- (legend) gray R Square
- (legend) green Adjusted
- Two drivers | 0.78 | 0.76
- Eight drivers | 0.80 | 0.69
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00255">

Kodiak Partners sets each territory's advertising budget at 3% of its prior-year sales. A regression of unit sales on advertising gives a coefficient of 6.0 units per \$1,000, with a p-value of 0.001. Budgets ranged from \$20,000 to \$90,000. A manager forecasts 300 more units from adding \$5,000 in each of 10 territories, all within that range. Which of the following responses is best supported?

- [o] The coefficient may overstate the effect, because budgets follow past sales
  > Strong territories get bigger budgets because they are strong, so part of the link between advertising and sales runs from sales to advertising. A controlled test would measure the true effect.
- The forecast is reliable, because the coefficient is statistically significant
  > A low p-value shows that advertising and sales move together, not that advertising causes the sales. Here the budgets are set from past sales.
- The model should add drivers until its R Square is as high as possible
  > R Square rises with every added variable, even pure noise, so chasing it leads to overfitting. It does not answer whether advertising causes sales.
- The forecast cannot be used, because the added spending is an extrapolation
  > Every territory stays within the \$20,000 to \$90,000 range of the data, so the forecast is not an extrapolation. The problem is cause and effect.

Correlation is not causation. Because Kodiak sets advertising from each territory's past sales, territories that sell more get more advertising, and the regression picks up that link along with any effect of advertising on sales. The coefficient therefore probably overstates what an extra \$50,000 will buy. Raising advertising in some comparable territories and not in others would show how much of the 6.0 units per \$1,000 is real.

```drawing
id: FIG-BAR-00885
# Strong sales come first, and the budget follows
text: A timeline. Strong sales last year. A large budget: 3% of those sales. Strong sales again: The budget's work, or not?
timeline 0..2
- 0 w=460 Strong sales last year
- 1 w=460 A large budget ;; 3% of those sales
- 2 w=460 Strong sales again ;; __The budget's work, or not?__
```

</MultipleChoice>

#### Drivers That Move Together: Multicollinearity {/* #drivers-that-move-together-multicollinearity */}

<Picture name="own-mirror" />

A regression works out each driver's coefficient from the times that driver changes while the others do not. When two drivers almost always rise and fall together, the data give it almost nothing to go on, and it cannot tell their effects apart. This is **multicollinearity**. Bear Co.'s model separates dealers and advertising cleanly because its territories' budgets vary independently of their dealer counts. Had Bear set every territory's budget at a fixed amount per dealer, the two drivers would move in lockstep, and the model could not say how much of a territory's sales came from its dealers and how much from its advertising.

The symptoms are distinctive. R Square is high and the model as a whole fits well, yet the correlated drivers have large standard errors and low t statistics, so neither looks significant on its own. Their coefficients can take signs that make no business sense and can swing sharply when a few observations are added or dropped.

Multicollinearity does not ruin the model for every use. Its predictions remain reasonable as long as the drivers keep moving together as they did in the data. What cannot be trusted is any one coefficient, such as the effect of raising advertising alone. The usual remedies are to drop one of the correlated drivers, to combine them into a single measure, or to gather data in which they move independently.

<MultipleChoice id="MCQ-BAR-00256">

Panda Industries regressed its stores' monthly sales on their television and online advertising budgets. It sets each store's online budget at about half of its television budget. R Square is 0.91, but the two coefficients' t statistics are only 1.1 and 0.9, and the online coefficient is negative. Which of the following most likely explains these results?

- Advertising has no reliable link to Panda's monthly sales
  > A model that explains 91% of the variation in sales with these two drivers shows that advertising, taken together, is strongly linked to sales. What the data cannot do is split the effect between the two budgets.
- Online advertising lowers sales, so Panda should cut it
  > The negative sign is a symptom of the two budgets moving together, not evidence that online advertising hurts sales. With correlated drivers, individual coefficients are unreliable.
- The model is being applied outside the range of its data
  > Nothing in the facts involves predicting beyond the data. Extrapolation affects predictions, not the t statistics of a model fitted to the data.
- [o] The two advertising budgets move too closely together
  > Because the online budget is set at about half the television budget, the model cannot separate their effects. That produces a high R Square with low t statistics and an odd sign.

A high R Square with low t statistics and a coefficient whose sign makes no sense is the classic sign of multicollinearity. Panda's two budgets rise and fall together, so the regression cannot tell how much of the sales each one explains. The model may still predict well as long as Panda keeps setting the budgets the same way, but it cannot say what would happen if Panda changed one budget alone. Dropping one driver or combining the two into a total advertising budget would fix it.

```drawing
id: FIG-BAR-00886
# A good fit with no clear driver points to one cause
text: Questions in order. Does the model as a whole fit well? If no: Weak drivers. Is each driver significant by itself? If yes: A healthy model. Do the drivers move together? If no: Look elsewhere. At the end: Multicollinearity.
fork
- Does the model as a whole fit well? | No > Weak drivers
- Is each driver significant by itself? | Yes > A healthy model
- Do the drivers move together? | No > Look elsewhere
- (end) Multicollinearity
```

</MultipleChoice>

### Classification Models {/* #classification-models */}

<Picture name="sorting" />

A classification model predicts a category. Bear Co.'s sales team uses one to score each dealer's risk of dropping the line, since lost dealers mean lost volume. Tested against what actually happened to its 300 dealers in 2026, the model's results were:

| Prediction | Actually left | Actually stayed | Total |
|---|---:|---:|---:|
| Flagged as at risk | 27 | 18 | 45 |
| Not flagged | 9 | 246 | 255 |
| **Total** | **36** | **264** | **300** |

**Accuracy**, the share of all predictions that were right, is (27 + 246) ÷ 300 = 91%. **Precision**, the share of flagged dealers that actually left, is 27 ÷ 45 = 60%. **Recall**, the share of departing dealers that the model caught, is 27 ÷ 36 = 75%. Accuracy alone flatters the model: because most dealers stay, a rule that predicts nobody will ever leave is right 264 ÷ 300 = 88% of the time and catches no one. Precision and recall show what the model is worth. If the sales team visits the 45 flagged dealers, 60% of the visits go to dealers who really are at risk, and the visits reach three of every four dealers who would otherwise leave.

<MultipleChoice id="MCQ-BAR-00257">

Moon Bear Outdoors tested a model that flags dealers likely to stop carrying its products. Of its 500 dealers, the model flagged 60, and 36 of the flagged dealers left. In all, 48 dealers left. What is the model's precision?

- [o] 60.0%
  > Precision is the share of flagged dealers that actually left: 36 ÷ 60.
- 75.0%
  > This is recall, the share of departing dealers the model caught: 36 ÷ 48. Precision looks at the flagged dealers instead.
- 90.4%
  > This is the accuracy of a rule that predicts no dealer will leave: 452 ÷ 500. It is a benchmark for accuracy, not the model's precision.
- 92.8%
  > This is accuracy: the 36 departing dealers flagged plus the 428 staying dealers not flagged, 464 of 500. Accuracy counts every correct prediction, not only the flags.

Of the 60 flagged dealers, 36 left and 24 stayed; of the 440 not flagged, 12 left and 428 stayed. Precision is 36 ÷ 60 = 60%, recall is 36 ÷ 48 = 75%, and accuracy is (36 + 428) ÷ 500 = 92.8%, only a little better than the 90.4% a rule predicting that nobody leaves would score. Precision tells the sales team that 60% of its visits to flagged dealers would go to dealers who really are at risk.

```drawing
id: FIG-BAR-00887
# Precision goes by the flags, recall by who left
text: Bars to compare. Precision: of the 60 dealers flagged: 36 left (60%) and 24 stayed. Recall: of the 48 dealers who left: 36 flagged (75%) and 12 missed.
stack max=60 Precision: of the 60 dealers flagged
- green 36 36 left ;; 60%
- gray 24 24 stayed
stack max=60 Recall: of the 48 dealers who left
- green 36 36 flagged ;; 75%
- gray 12 12 missed
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00258">

Cub Entertainment is choosing between two models that flag corporate customers likely to default on their accounts. About 5% of customers default. Missing a customer who later defaults costs Cub about \$40,000 on average, while reviewing a flagged customer who would have paid costs about \$300. Which of the following measures should Cub weigh most heavily in choosing a model?

- [o] Recall
  > Recall is the share of actual defaulters the model catches. Each miss costs far more than a false alarm, so catching defaulters matters most.
- Accuracy
  > With only 5% of customers defaulting, a model that flags no one is 95% accurate and catches no defaulters. Accuracy flatters a model when the event is rare.
- Adjusted R Square
  > Adjusted R Square judges regression models, which predict a number. Classification models are judged by accuracy, precision, and recall.
- Precision
  > Precision is the share of flagged customers who actually default. It matters most when reviewing a flag is costly, but here a false alarm costs only \$300.

Precision and recall trade off against each other: flagging more customers catches more defaulters (higher recall) but adds false alarms (lower precision). Which to favor depends on the costs. A missed defaulter costs Cub about \$40,000, more than a hundred times the \$300 cost of reviewing a customer who would have paid, so Cub should favor the model that catches more of the defaulters and accept the extra reviews.

```drawing
id: FIG-BAR-00888
# One miss costs over a hundred times one extra review
text: Bars to compare. One customer who defaults, missed: $40,000. One good customer, reviewed: $300.
stack max=40000 One customer who defaults, missed
- green 40000 $40,000
stack max=40000 One good customer, reviewed
- gray 300 $300
```

</MultipleChoice>

#### Choosing a Cutoff: The Cost of Each Error {/* #choosing-a-cutoff-the-cost-of-each-error */}

<Picture name="height-bar" />

A classification model usually produces a score, such as each dealer's estimated chance of leaving, and the user chooses the cutoff above which a case is flagged. Lowering the cutoff flags more cases. Every case flagged before is still flagged, so recall can only rise, but the added flags are cases the model is less sure of, so precision usually falls. Raising the cutoff does the reverse. No cutoff is right in general: the best one depends on what each kind of error costs.

The model can be wrong in two ways. A **false positive** flags a case that turns out fine, such as a visit to a dealer who would have stayed. A **false negative** misses a real case, such as a dealer who leaves without a visit. Compare cutoffs by their total cost:

$$
\text{Total Cost} = \text{Cases Flagged} \times \text{Cost of Acting on a Flag} + \text{False Negatives} \times \text{Cost of a Miss}
$$

**Example (Bear Co.):** Suppose a sales visit costs \$1,000 and keeps a dealer who would otherwise leave, and each lost dealer costs Bear \$20,000 of contribution margin. At the current cutoff, the model flags 45 dealers and misses 9 who leave, for a total cost of 45 × \$1,000 + 9 × \$20,000 = \$225,000. At a lower cutoff, it flags 70 dealers and catches 33 of the 36 who would leave, missing only 3, for a total cost of 70 × \$1,000 + 3 × \$20,000 = \$130,000. Precision falls from 60% to 47% (33 ÷ 70), but recall rises from 75% to 92% (33 ÷ 36): the 25 extra visits cost \$25,000 and save 6 dealers worth \$120,000. When a miss costs far more than a false alarm, a lower cutoff pays.

```drawing
id: FIG-BAR-00056
# More visits cost less than more lost dealers
text: What two cutoffs cost Bear Co. At the current cutoff, 45 visits cost $45,000 and 9 lost dealers cost $180,000, $225,000 in all. At a lower cutoff, 70 visits cost $70,000 and 3 lost dealers cost $60,000, $130,000 in all.
stack max=225000 Current cutoff: $225,000
- gray 45000 $45,000 ;; 45 visits
- dark 180000 $180,000 ;; 9 dealers lost
stack max=225000 Lower cutoff: $130,000
- gray 70000 $70,000 ;; 70 visits
- dark 60000 $60,000 ;; 3 dealers lost
```

<MultipleChoice id="MCQ-BAR-00259">

Sun Bear Co. calls customers whom a classification model flags as likely to pay late. To reach more of the late payers, Sun Bear lowers the score at which the model flags a customer. What will most likely happen to the model's precision and recall, respectively?

- [o] Decrease; increase
  > Every customer flagged before is still flagged, so the model catches at least as many late payers, and recall rises. The added flags are customers the model is less sure of, so a larger share of all flags are false alarms.
- Increase; decrease
  > This is the effect of raising the cutoff, which flags fewer customers, each more likely to pay late. Lowering it flags more.
- Increase; increase
  > Recall rises, but the added flags go to customers with lower scores, more of whom will pay on time, so precision usually falls rather than rises.
- Decrease; decrease
  > Recall cannot fall when the cutoff is lowered. The model still flags every customer it flagged before, so it catches at least as many late payers.

Lowering the cutoff flags more customers. Recall, the share of actual late payers the model catches, rises because the model now flags every customer it flagged before plus more. Precision, the share of flagged customers who actually pay late, usually falls, because the added customers have lower scores and more of them will pay on time. Whether the trade is worth making depends on what a call costs and what a late payment costs.

```drawing
id: FIG-BAR-00889
# A lower cutoff catches more, good payers included
text: Twelve customers in a row, from the highest score to the lowest. The high cutoff flags the first four, three of whom pay late. The lower cutoff flags nine, which takes in all six late payers and three who pay on time, so recall rises and precision falls.
svg h=300
<g fill="var(--green)"><circle cx="100" cy="150" r="42" /><circle cx="235" cy="150" r="42" /><circle cx="370" cy="150" r="42" /><circle cx="640" cy="150" r="42" /><circle cx="910" cy="150" r="42" /><circle cx="1180" cy="150" r="42" /></g>
<g fill="none" stroke="var(--quiet)" stroke-width="5"><circle cx="505" cy="150" r="40" /><circle cx="775" cy="150" r="40" /><circle cx="1045" cy="150" r="40" /><circle cx="1315" cy="150" r="40" /><circle cx="1450" cy="150" r="40" /><circle cx="1585" cy="150" r="40" /></g>
<g stroke="var(--text)" stroke-width="5" stroke-dasharray="16 12"><path d="M572 60V240" /><path d="M1247 60V240" /></g>
<text x="572" y="40" text-anchor="middle" font-weight="500">Cutoff now</text><text x="1247" y="40" text-anchor="middle" font-weight="500">Lower cutoff</text>
<text x="58" y="280" fill="var(--quiet)">Highest score</text><text x="1627" y="280" text-anchor="end" fill="var(--quiet)">Lowest score</text>
small A filled circle is a customer who pays late. Those left of a cutoff are flagged.
[phone]
svg h=230 w=760
<g fill="var(--green)"><circle cx="40" cy="116" r="24" /><circle cx="102" cy="116" r="24" /><circle cx="164" cy="116" r="24" /><circle cx="288" cy="116" r="24" /><circle cx="412" cy="116" r="24" /><circle cx="536" cy="116" r="24" /></g>
<g fill="none" stroke="var(--quiet)" stroke-width="4"><circle cx="226" cy="116" r="22" /><circle cx="350" cy="116" r="22" /><circle cx="474" cy="116" r="22" /><circle cx="598" cy="116" r="22" /><circle cx="660" cy="116" r="22" /><circle cx="722" cy="116" r="22" /></g>
<g stroke="var(--text)" stroke-width="4" stroke-dasharray="12 9"><path d="M257 56V176" /><path d="M567 56V176" /></g>
<text x="257" y="38" text-anchor="middle" font-weight="500">Cutoff now</text><text x="567" y="38" text-anchor="middle" font-weight="500">Lower cutoff</text>
<text x="16" y="216" fill="var(--quiet)">Highest score</text><text x="746" y="216" text-anchor="end" fill="var(--quiet)">Lowest</text>
small A filled circle is a customer who pays late. Those left of a cutoff are flagged.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00260">

Polar Inc. tested two fraud-detection models on last year's 2,000 invoices, 40 of which were fraudulent. Model A, the more accurate, flagged 60 invoices, 30 of them fraudulent. Model B flagged 140, 38 of them fraudulent. Investigating a flagged invoice costs \$250 and stops any fraud it finds, while each missed fraud costs \$4,000. If last year is typical, what is the total yearly cost of investigations and missed fraud under the model Polar should choose?

- \$33,500
  > This charges the \$250 only for the 102 false alarms under Model B. Every flagged invoice must be investigated, including the 38 that prove fraudulent.
- \$35,000
  > This is the cost of investigating Model B's 140 flags, but it leaves out the 2 frauds Model B misses, which cost \$8,000.
- [o] \$43,000
  > Model B costs 140 × \$250 + 2 × \$4,000 = \$43,000, less than Model A's 60 × \$250 + 10 × \$4,000 = \$55,000, so Polar should choose Model B.
- \$55,000
  > This is the cost of Model A, the more accurate model. Model A misses 10 frauds at \$4,000 each, so its total cost is higher despite its fewer flags.

Total cost is the number of flags times the cost of investigating each, plus the number of missed frauds times the cost of each. Model A: 60 × \$250 + (40 - 30) × \$4,000 = \$15,000 + \$40,000 = \$55,000. Model B: 140 × \$250 + (40 - 38) × \$4,000 = \$35,000 + \$8,000 = \$43,000. Model A is more accurate (98.0% against 94.8%) and more precise (50% against 27%), but a missed fraud costs 16 times as much as an investigation, so Model B's higher recall makes it cheaper.

```drawing
id: FIG-BAR-00890
# More reviews cost less than more missed fraud
text: Bars to compare. Model A: $55,000: $15,000 (60 reviews) and $40,000 (10 frauds missed). Model B: $43,000: $35,000 (140 reviews) and $8,000 (2 missed).
stack max=55000 Model A: $55,000
- gray 15000 $15,000 ;; 60 reviews
- dark 40000 $40,000 ;; 10 frauds missed
stack max=55000 Model B: $43,000
- gray 35000 $35,000 ;; 140 reviews
- green 8000 $8,000 ;; 2 missed
```

</MultipleChoice>

---

## Reviewing a Planning Analysis {/* #reviewing-a-planning-analysis */}

<Picture name="analysis-review-list" />

Whether you prepared an analysis or someone else did, work through it in this order before drawing a conclusion:

1. **Frame the decision as a comparison.** State the alternatives and include only the costs and benefits that differ between them. Sunk costs stay out.
2. **Trace each key assumption to evidence:** history, a contract, an engineering study, or a documented management decision.
3. **Check the cost structure and the mix.** Are costs split correctly into fixed and variable within the relevant range? Is breakeven weighted by the planned mix?
4. **Time and discount the cash flows.** Use after-tax cash flows, count depreciation only through the tax it saves, and discount multi-year benefits.
5. **Stress the assumptions.** Rank them with a tornado table, find the values at which the decision flips, and build scenarios for conditions that move several assumptions together.
6. **Test the forecasting model.** Check significance, the range of the data, whether a correlation could be causal, and performance on data outside the sample.
7. **Weigh what the numbers leave out, and state the conclusion with its conditions.** "Automate, provided volume holds above a stated level" is more useful than "automate."

---

## Integrated Case: Bear Co.'s Recommendation {/* #integrated-case-bear-cos-recommendation */}

<Picture name="controller-recommends" />

Bear Co.'s controller must recommend whether to automate. She has every result above and in [Planning Techniques](./planning-techniques.md), and one new fact: if Bear Co. prefers, the vendor will price the service contract at \$9 per cooler instead of \$90,000 a year. These are the questions the board will ask, with her analysis.

**1. Using the regression forecast, what is automation worth, and how much room is there?** At 9,673 coolers, the annual after-tax cash flow is (\$30 × 9,673 - \$90,000) × 0.75 + \$30,000 = \$180,143, and the NPV is \$180,143 × 3.79079 - \$600,000 = \$82,882. That is still positive, but the cushion above the 8,701-cooler flip point is only 972 coolers, about 10% of the forecast.

**2. Which assumption should management verify first?** Volume. It has the widest swing in the tornado table, it is the only assumption whose plausible range crosses zero, and the worst case shows what a recession would do to it. Verifying it means testing what drives the regression forecast: are the 10 new dealers signed or only hoped for, and will the extra advertising really produce 121 coolers when the coefficient may overstate cause and effect? The sales team should also visit the 45 dealers the classification model flagged. The labor savings come second, because the two assumptions compound: if the saving is \$28 rather than \$30, the flip point rises to 9,323 coolers and the cushion below the forecast shrinks to 350.

**3. How does automation change the risk in the 2027 budget?** Breakeven rises from 6,000 to 6,333 coolers, the margin of safety falls from 40.0% to 36.7%, and DOL rises from 2.50 to 2.73. Above 7,000 coolers the automated plant earns more than the current plant, and below it, less. Bear Co. would earn more in a normal year and swing harder in a bad one.

**4. Should Bear Co. take the per-cooler service price?** Yes. At 10,000 coolers the two prices cost the same, so the base NPV stays at \$110,773. But pricing per cooler turns a fixed cost into a variable one, which lowers operating leverage where it matters most. At 7,500 coolers, the NPV improves from (\$102,459) to (\$38,490); at the 9,673-cooler forecast, it rises to \$91,249; and the flip point falls from 8,701 to 8,145 coolers.

**5. What should management conclude?** Automate, with the per-cooler service contract, provided the volume check confirms sales comfortably above the flip point. The expected NPV is positive (\$95,136 even with the fixed contract), every assumption other than volume can land at its worst value without reversing the decision, and the intangible factors would have to cost about \$39,000 a year before tax to outweigh the base-case NPV. The recommendation should also state the downside plainly: in a recession, automation would leave Bear Co. worse off than doing nothing, and the board must decide whether it can accept that one-in-four risk.

<MultipleChoice id="MCQ-BAR-00261">

Grizzly Inc.'s only product has a contribution margin of \$50 a unit. Fixed costs of \$500,000 a year include a \$100,000 service contract, which the vendor offers to price at \$5 a unit instead, the same cost at the budgeted 20,000 units. If Grizzly accepts the offer, what will its breakeven volume be?

- 8,000 units
  > This drops the \$100,000 from fixed costs but does not add the \$5 a unit to variable cost, so it keeps the contribution margin at \$50.
- [o] 8,889 units
  > Fixed costs fall to \$400,000 and the contribution margin to \$45, so breakeven is \$400,000 ÷ \$45 = 8,889 units.
- 10,000 units
  > This is breakeven under the fixed price. The two prices cost the same only at 20,000 units, and the change in cost structure moves breakeven.
- 11,111 units
  > This adds the \$5 a unit but leaves the \$100,000 in fixed costs, so it counts the contract twice.

Pricing the contract per unit turns a fixed cost into a variable one. Fixed costs fall to \$400,000 and the contribution margin to \$45, so breakeven falls from 10,000 units to about 8,889. At the budgeted 20,000 units, operating income is \$500,000 either way, but the degree of operating leverage falls from 2.0 (\$1,000,000 ÷ \$500,000) to 1.8 (\$900,000 ÷ \$500,000). Grizzly gives up a little income above 20,000 units for less risk below it.

</MultipleChoice>

---

## Summary {/* #summary */}

| Technique | Question it answers | Key output or formula |
|---|---|---|
| Sensitivity analysis | Which assumption matters most, and where does the decision flip? | Sensitivity table, tornado ranking, flip values |
| Scenario analysis | What if several conditions change together? | Base, best, and worst cases; expected value |
| Regression | What number should we expect? | Coefficients, $R^2$, standard error, p-values |
| Classification | Which category will each case fall in? | Accuracy, precision, recall |

---

## Common Traps {/* #common-traps */}

:::caution[Common Traps]

- **Confusing sensitivity and scenario analysis.** Sensitivity analysis moves one assumption at a time; scenario analysis moves several together.
- **Reading a regression coefficient as cause and effect,** or using a model outside the range of its data.
- **Keeping a variable because R Square went up.** R Square almost always rises when a variable is added, whether or not the variable matters. Look at adjusted R Square and the p-values.
- **Judging a classification model by accuracy alone** when the event it predicts is rare.

:::

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-BAR-00020 */} **Panda Industries** is evaluating a \$190,000 machine that would produce after-tax cash flows of \$50,000 a year for six years. Its required return is 8%, and the six-year annuity factor is 4.6229. Compute the NPV and the annual cash flow at which the decision flips.

2. {/* #PRB-BAR-00021 */} **Kodiak Partners** estimates the NPV of a new product line at -\$80,000 in a worst case (30% probability), \$60,000 in a base case (50%), and \$150,000 in a best case (20%). Compute the expected NPV. What else should management consider, and what would a sensitivity analysis add?

3. {/* #PRB-BAR-00022 */} Using Bear Co.'s regression output: (a) Predict sales for a territory with 8 dealers, \$10,000 of advertising, and a rep with 10 years' experience. (b) Should rep experience stay in the model? (c) A manager wants to use the model for a new territory with 25 dealers. How do you respond?

4. {/* #PRB-BAR-00023 */} **Polar Inc.** uses a model to flag customers likely to default. Of 400 customers, the model flagged 50. Twenty of the flagged customers defaulted, and 10 customers who were not flagged also defaulted. Compute accuracy, precision, and recall, and compare the model's accuracy with a rule that predicts no one will default.

:::tip[Answers]

1. NPV = \$50,000 × 4.6229 - \$190,000 = **\$41,145**. The NPV is zero when the annual cash flow is \$190,000 ÷ 4.6229 = **\$41,100**, a drop of \$8,900, or 17.8%. The project survives a moderate shortfall, but the drivers of that cash flow deserve a close look.

2. Expected NPV = -\$24,000 + \$30,000 + \$30,000 = **\$36,000**. It is positive, but there is a 30% chance of losing \$80,000 in present value, so management should ask whether Kodiak can absorb that and how reliable the probabilities are. A sensitivity analysis would show which single assumption drives the worst case and the value at which the NPV turns negative, so management knows what to verify or protect against.

3. (a) 57.13 + 157.12 + 50.60 - 5.70 = about **259 coolers**. (b) **No.** Its p-value of 0.551 is far above 0.05, and dropping it raises adjusted R Square from 0.862 to 0.865. (c) The model was fitted on territories with 6 to 15 dealers, so 25 dealers is **extrapolation**. The model will produce a number, but nothing supports it; look for other evidence, such as results in similar markets or a pilot.

4. The 340 customers who were neither flagged nor defaulted were correctly predicted. **Accuracy** is (20 + 340) ÷ 400 = **90%**, **precision** is 20 ÷ 50 = **40%**, and **recall** is 20 ÷ 30 = **66.7%**. A rule that predicts no defaults is right 370 ÷ 400 = **92.5%** of the time, more accurate than the model, but it catches no defaults. The model is worth using if the cost of a missed default outweighs the cost of reviewing 30 false alarms.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00262">

Kodiak Partners' budget shows sales of \$2,000,000, variable costs of \$1,200,000, and fixed costs of \$600,000. Its analyst tests the budget one assumption at a time. Holding everything else at budget, by what percentage would operating income fall if the selling price were 10% lower, and by what percentage would it fall if unit volume were 10% lower, respectively?

- 10%; 10%
  > This assumes operating income moves in proportion to the change. Fixed costs magnify both changes, and a price cut does not reduce variable costs at all.
- 40%; 40%
  > This treats the price cut like a volume drop, as if variable costs fell with revenue. A lower price leaves variable cost per unit unchanged, so all \$200,000 of lost revenue comes out of operating income.
- 100%; 10%
  > The price effect is right, but a 10% drop in volume cuts contribution margin by \$80,000, which is 40% of operating income, not 10%.
- [o] 100%; 40%
  > A 10% lower price cuts revenue by \$200,000 with no change in variable costs, wiping out all \$200,000 of operating income. A 10% lower volume cuts contribution margin by \$80,000, or 40%.

Budgeted operating income is \$2,000,000 - \$1,200,000 - \$600,000 = \$200,000. A 10% price cut lowers revenue by \$200,000 but leaves variable costs where they are, so operating income falls to \$0, a 100% drop. A 10% volume drop lowers revenue by \$200,000 and variable costs by \$120,000, cutting contribution margin by \$80,000, so operating income falls 40%, to \$120,000. Price is the more sensitive assumption, because a price change goes straight to the bottom line.

```drawing
id: FIG-BAR-00891
# A price cut takes it all, a volume drop takes 40%
text: Bars to compare. Budgeted operating income: $200,000. Volume 10% lower: $120,000 (variable costs fall too) and $80,000 lost. Price 10% lower: $0 is left (costs stay as they were).
stack max=200000 Budgeted operating income
- gray 200000 $200,000
stack max=200000 Volume 10% lower
- green 120000 $120,000 ;; Variable costs fall too
- (hatch) 80000 $80,000 lost
stack max=200000 Price 10% lower
- (hatch) 200000 __$0 is left__ ;; Costs stay as they were
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00263">

Panda Industries sells 10,000 lamps a year in a 50/50 mix of Basic, with a contribution margin of \$20 a lamp, and Deluxe, with \$60. Fixed costs are \$250,000, and operating income is \$150,000. In its worst case, a recession, total unit sales fall 20% and the mix shifts to 75% Basic and 25% Deluxe, with prices, variable cost per lamp, and fixed costs unchanged. What is Panda's operating income in the worst case?

- [o] (\$10,000)
  > At the new mix, the weighted contribution margin is 75% × \$20 + 25% × \$60 = \$30 a lamp, and 8,000 × \$30 - \$250,000 = (\$10,000).
- \$50,000
  > This shifts the mix but leaves volume at 10,000 lamps. The scenario changes both together: 10,000 × \$30 - \$250,000.
- \$70,000
  > This cuts volume to 8,000 but keeps the 50/50 mix and its \$40 weighted margin. The scenario also shifts the mix toward the lower-margin Basic.
- \$120,000
  > This cuts operating income by the same 20% as volume. Fixed costs do not fall with volume, and the mix shift lowers the margin on every lamp, so income falls much further.

A scenario changes several assumptions together. Fewer lamps and a mix weighted toward the Basic both lower contribution margin: 8,000 lamps at a weighted \$30 gives \$240,000, which does not cover the \$250,000 of fixed costs. Operating income falls from \$150,000 to a loss of \$10,000. Changing either assumption alone would still show a profit, which is why scenario analysis matters when assumptions move together.

```drawing
id: FIG-BAR-00892
# Either change alone leaves a profit, but not both
text: A running total: Budget, $150,000; 2,000 fewer lamps, minus $80,000; more Basic, less Deluxe, minus $80,000; worst case, $10,000.
bridge h=380 $
- (start) Budget | 150000
- 2,000 fewer // lamps | -80000
- More Basic, // less Deluxe | -80000
- (total) Worst case | -10000
[phone]
table | Amount
- Budget | $150,000
- 2,000 fewer lamps | (80,000)
- More Basic, less Deluxe | (80,000)
- (total) Worst case | ($10,000)
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00264">

Cub Entertainment's ticket sales for the third quarter fell 12% below the same quarter last year. An analyst breaks the decline down by venue, event type, and sales channel, and finds that most of it came from one venue that was closed for repairs. Which of the following types of analytics has the analyst performed?

- Descriptive analytics
  > Descriptive analytics reports what happened, such as the 12% decline itself. The analyst went further and found its cause.
- Predictive analytics
  > Predictive analytics forecasts what will happen. The analyst explained a decline that has already happened.
- Prescriptive analytics
  > Prescriptive analytics recommends what to do. The analyst has explained the decline but has not recommended an action.
- [o] Diagnostic analytics
  > Diagnostic analytics asks why something happened. Breaking the decline down to find its cause, the closed venue, is diagnostic work.

Analytics runs from descriptive (what happened) to diagnostic (why it happened), predictive (what will happen), and prescriptive (what to do about it). The 12% decline is a descriptive fact. Tracing it to the closed venue explains why it happened, so the analysis is diagnostic.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00265">

Moon Bear Outdoors regressed the unit sales of its territories, which have 5 to 18 dealers and \$10,000 to \$50,000 of advertising each, on two drivers:

Units = 150 + 30 × Dealers + 4 × Advertising (in thousands of dollars)

R Square is 0.85, and the standard error of the estimate is 25 units. Which of the following statements best describes the intercept of 150?

- [o] It predicts sales for a territory unlike any in the data
  > The intercept is the prediction for a territory with no dealers and no advertising. Every territory in the data has at least 5 dealers, so it has no business meaning on its own.
- It is a base level of sales that every territory earns
  > This reads the intercept as 150 units every territory sells before dealers or advertising. No territory in the data has zero dealers or zero advertising, so the data cannot say what such a territory would sell.
- It is the typical size of the model's prediction misses
  > That is the standard error of the estimate, 25 units. The intercept is part of the prediction itself.
- It shows 150 units of sales that the drivers cannot explain
  > The share of the variation in sales that the model leaves unexplained is 1 - R Square, 15%. The intercept is part of the prediction, not a measure of what the model misses.

The intercept is the predicted value when every driver is zero: a territory with no dealers and no advertising. The territories in the data have 5 to 18 dealers, so that prediction lies far outside the range of the data and has no business meaning on its own. It matters only as part of the equation. A territory with 10 dealers and \$30,000 of advertising, for example, is predicted to sell 150 + 300 + 120 = 570 units, give or take about 50.

```drawing
id: FIG-BAR-00893
# The intercept is for a territory that no one has
text: A timeline. No dealers: 150 units. 5 dealers. 18 dealers. A period: The territories in the data.
timeline 0..18
- 0 w=340 No dealers ;; 150 units
- 5 w=300 5 dealers
- 18 w=300 18 dealers
- span green 5..18 The territories in the data
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00266">

Polar Inc. is considering a \$400,000 machine with a five-year life and no salvage value, depreciated straight-line, that would save \$16 of direct labor on every unit sold. A regression on last year's sales by territory, 8,000 units in total, found that units = 60 + 25 × dealers + 4 × advertising (in thousands of dollars). Next year Polar will add 20 dealers and \$50,000 of advertising. The sales team forecasts 10,000 units. Polar's tax rate is 25%, and the five-year ordinary annuity factor at its 10% required return is 3.790787. Using the regression forecast for each of the five years, what is the machine's NPV?

- (\$4,242)
  > This discounts only the after-tax labor savings of \$104,400 a year and leaves out the \$20,000 of tax saved each year by depreciation.
- [o] \$71,574
  > The model forecasts 8,000 + 25 × 20 + 4 × 50 = 8,700 units, so the annual cash flow is 8,700 × \$16 × 75% + \$80,000 × 25% = \$124,400, worth \$471,574 today.
- \$130,710
  > This uses the sales team's forecast of 10,000 units. The question asks for the NPV at the regression forecast of 8,700 units.
- \$299,021
  > This adds the full \$80,000 of depreciation to the after-tax savings. Depreciation is not a cash flow; only the \$20,000 of tax it saves is.

A regression with an intercept reproduces the total of the data it was fitted on, so next year's forecast is last year's 8,000 units plus the effect of the changes: 25 × 20 dealers + 4 × 50 = 700 units, for 8,700. The annual after-tax cash flow is 8,700 × \$16 × 75% = \$104,400 of savings plus \$20,000 of depreciation tax savings, or \$124,400. NPV = \$124,400 × 3.790787 - \$400,000 = \$71,574. At the sales team's 10,000 units, the NPV would be \$130,710, so the forecast matters.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00267">

Cub Entertainment receives about 1,000 refund requests a month, and about 25 of them are fraudulent, averaging \$400 each. A classification model would flag 30 requests a month for review, 20 of them fraudulent, for an accuracy of 98.5%. Reviewing a flagged request costs \$50 and stops any fraud it finds, and running the model costs \$3,000 a month. Today Cub pays every refund without review. What is the model's net monthly benefit?

- \$1,500
  > This also subtracts the \$2,000 of fraud the model misses. Cub loses that fraud with or without the model, so it is not a cost of using it.
- [o] \$3,500
  > The model stops 20 × \$400 = \$8,000 of fraud a month. Reviews cost 30 × \$50 = \$1,500 and the model \$3,000, so the net benefit is \$3,500.
- \$5,000
  > This subtracts the model's \$3,000 cost but leaves out the \$1,500 of reviews. Every flagged request must be reviewed, including the 10 false alarms.
- \$6,500
  > This subtracts the cost of the reviews but leaves out the \$3,000 a month it costs to run the model.

Only the costs and benefits that change with the decision count. Without the model, Cub loses 25 × \$400 = \$10,000 a month to fraud. With it, Cub loses only the 5 frauds the model misses, \$2,000, but pays \$1,500 for reviews and \$3,000 to run the model, \$6,500 in all. The net benefit is \$10,000 - \$6,500 = \$3,500 a month, the same as the \$8,000 of fraud stopped less the \$4,500 of added costs.

```drawing
id: FIG-BAR-00894
# The model replaces $10,000 of fraud with $6,500 of cost
text: Bars to compare. Lost to fraud today: $10,000. With the model: $2,000 (missed), $1,500 (reviews), $3,000 (model) and $3,500 (net benefit).
stack max=10000 Lost to fraud today
- gray 10000 $10,000
stack max=10000 With the model
- gray 2000 $2,000 ;; Missed
- gray 1500 $1,500 ;; Reviews
- gray 3000 $3,000 ;; Model
- green 3500 $3,500 ;; Net benefit
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00268">

Kodiak Partners is considering a \$500,000 machine with a five-year life and no salvage value, depreciated straight-line, that would save \$40 of direct labor per unit. Its service contract costs either \$80,000 a year or \$8 per unit, and Kodiak will take the per-unit price. Kodiak budgets 7,000 units a year, its tax rate is 25%, and the five-year ordinary annuity factor at its 10% required return is 3.790787. At approximately what annual volume would the machine's NPV be zero?

- 4,122 units
  > This ignores income taxes, dividing the \$131,899 needed each year by the \$32 net saving per unit. The savings are taxed, and depreciation saves \$25,000 of tax a year.
- [o] 4,454 units
  > The machine must return \$500,000 ÷ 3.790787 = \$131,899 a year after tax. Depreciation saves \$25,000, so the after-tax savings must be \$106,899, or \$32 × 75% = \$24 a unit, and \$106,899 ÷ \$24 = 4,454.
- 5,496 units
  > This leaves out the \$25,000 a year of tax saved by depreciation (\$100,000 × 25%), so it asks the after-tax savings to cover all \$131,899.
- 5,563 units
  > This uses the fixed price of \$80,000 a year. Kodiak plans to take the per-unit price, which makes the contract a variable cost of \$8 a unit.

The NPV is zero when the annual after-tax cash flow equals \$500,000 ÷ 3.790787 = \$131,899. With the per-unit contract, each unit saves \$40 - \$8 = \$32 before tax:

$$
\$32Q \times 0.75 + \$100{,}000 \times 0.25 = \$131{,}899
$$

$$
Q = 4{,}454 \text{ units}
$$

Under the fixed price, the flip point would be 5,563 units. Turning the contract into a variable cost lowers the volume Kodiak needs, so the decision survives a deeper fall in sales below the 7,000-unit budget.

```drawing
id: FIG-BAR-00895
# A per-unit contract leaves more room for sales to fall
text: Bars to compare. Contract at $80,000 a year: 5,563 units (NPV is zero) and Room to fall. Contract at $8 a unit: 4,454 units (NPV is zero) and Room to fall. Each bar runs to the 7,000-unit budget.
stack max=7000 Contract at $80,000 a year
- gray 5563 5,563 units ;; NPV is zero
- (hatch) 1437 Room to fall
stack max=7000 Contract at $8 a unit
- green 4454 4,454 units ;; NPV is zero
- (hatch) 2546 Room to fall
small Each bar runs to the 7,000-unit budget.
```

</MultipleChoice>
