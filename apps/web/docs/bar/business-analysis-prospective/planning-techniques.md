---
uid: bar-planning-techniques
description: "Cost-benefit and breakeven analysis, worked through one company's decision to automate. Free BAR chapter with practice questions."
---

# Planning Techniques

<Picture name="ledger" />

A budget is a single set of numbers, and every one of them is an estimate. Before management commits money to a plan, it needs to know whether the plan is worth doing, how much room for error it has, and which estimates could sink it. This page answers the first two questions. Cost-benefit analysis asks whether a proposal pays for itself. Breakeven analysis asks how far sales can fall before the plan loses money. The third question belongs to sensitivity analysis, what-if scenarios, and predictive analytics, which are covered in [Sensitivity, Scenarios, and Predictive Analytics](./sensitivity-scenarios-and-predictive-analytics.md).

The BAR blueprint tests all five techniques in one task at the **Analysis** skill level: "Prepare and interpret the results of planning techniques including cost benefit analysis, sensitivity analysis, what-if scenarios, breakeven analysis and predictive analytics." Preparing the numbers is half the task. The other half is saying what they mean: whether a project earns more than it costs, how much room for error a plan has, and how a change in cost structure shifts the risk.

<Picture name="factory-machine" />

The two pages run one decision through every technique, so that each builds on the last: Bear Co. is deciding whether to automate its plant. This page costs the project and works out how automation changes breakeven and operating leverage, and it ends with a summary, common traps, and practice questions. [Sensitivity, Scenarios, and Predictive Analytics](./sensitivity-scenarios-and-predictive-analytics.md) carries the same decision forward: it ranks the assumptions, builds base, best, and worst cases, tests the sales forecast with a regression model, and pulls the results of both pages into a recommendation with a review checklist and an integrated case. Single-product cost-volume-profit analysis is in [Managerial and Cost Accounting](../business-analysis-historical/managerial-and-cost-accounting.md#cost-volume-profit-cvp-analysis), budgets and forecasting methods are in [Budgeting, Forecasting, and Projection](./budgeting-forecasting-and-projection.md), and net present value is taught in [Investment Alternatives](./investment-alternatives.md#net-present-value-npv).

---

## The Running Case: Bear Co. Considers Automation {/* #the-running-case-bear-co-considers-automation */}

**Bear Co.** makes two insulated coolers. Its 2027 budget, before any change to the plant, looks like this:

| Item | Standard | Premium |
|---|---:|---:|
| Selling price | \$120 | \$240 |
| Variable cost per cooler | \$80 | \$150 |
| Contribution margin per cooler | \$40 | \$90 |
| Budgeted units | 6,000 | 4,000 |

Fixed costs are \$360,000 a year, so the budgeted 10,000 coolers produce contribution margin of \$600,000 (6,000 × \$40 + 4,000 × \$90) and operating income of \$240,000. Bear Co. has no debt, and its combined income tax rate is 25%.

The proposal is an automated molding and assembly line. It costs \$600,000 installed and would last five years with no salvage value, so straight-line depreciation is \$120,000 a year. It would cut direct labor by \$30 per cooler on both models, and it needs a service contract and a technician that together cost \$90,000 a year. Bear Co. requires a 10% return on investments of this kind.

| Item | Current plant | Automated plant |
|---|---:|---:|
| Variable cost, Standard | \$80 | \$50 |
| Variable cost, Premium | \$150 | \$120 |
| Contribution margin, Standard | \$40 | \$70 |
| Contribution margin, Premium | \$90 | \$120 |
| Annual fixed costs | \$360,000 | \$570,000 |

The automated plant's fixed costs are the current \$360,000 plus the \$90,000 contract and \$120,000 of depreciation. Automation trades variable cost for fixed cost, and almost every result in this chapter follows from that trade.

<MultipleChoice id="MCQ-BAR-00209">

Sun Bear Co. sells one product for \$90, with a variable cost of \$55 a unit and fixed costs of \$400,000 a year. It may buy a \$500,000 machine, depreciated straight-line over five years with no salvage value. The machine would cut variable cost by \$12 a unit but require a \$60,000 annual maintenance contract. With the machine, what will Sun Bear's annual fixed costs and contribution margin per unit be, respectively?

- \$460,000; \$47
  > This leaves out depreciation because it is not a cash cost. It is still a fixed cost of running the machine, so breakeven and operating income must cover it.
- \$560,000; \$23
  > This subtracts the \$12 saving from the contribution margin. The saving lowers variable cost, which raises the contribution margin from \$35 to \$47.
- [o] \$560,000; \$47
  > Fixed costs rise by the \$60,000 contract and \$100,000 of depreciation, and variable cost falls to \$43, so the contribution margin is \$90 - \$43 = \$47.
- \$960,000; \$47
  > This charges the machine's whole \$500,000 cost to one year: \$400,000 + \$60,000 + \$500,000. Its cost is spread over its five-year life as straight-line depreciation of \$100,000 a year.

Fixed costs become \$400,000 + \$60,000 + (\$500,000 ÷ 5) = \$560,000, and variable cost falls from \$55 to \$43, so the contribution margin rises from \$35 to \$47. The machine trades variable cost for fixed cost: breakeven rises from about 11,429 units (\$400,000 ÷ \$35) to about 11,915 (\$560,000 ÷ \$47).

```drawing
id: FIG-BAR-00696
# The machine adds $160,000 a year before it makes a unit
text: A running total: Fixed costs now, $400,000; maintenance, plus $60,000; depreciation, plus $100,000; with the machine, $560,000. In return, each unit's margin rises by $12, from $35 to $47.
bridge h=360 $
- (start) Fixed costs // now | 400000
- Maintenance | +60000
- Depreciation | +100000
- (total) With the // machine | 560000
small In return, each unit's margin rises by $12, from $35 to $47.
[phone]
table | Amount
- Fixed costs now | $400,000
- Maintenance | 60,000
- Depreciation | 100,000
- (total) With the machine | $560,000
small In return, each unit's margin rises by $12, from $35 to $47.
```

</MultipleChoice>

---

## Cost-Benefit Analysis {/* #cost-benefit-analysis */}

<Picture name="scale" />

Cost-benefit analysis compares what a decision costs with what it returns. The work is in listing every cost and benefit that changes because of the decision, placing each in the year it happens, and allowing for the fact that costs usually come first and benefits later.

### Identify and Time the Costs and Benefits {/* #identify-and-time-the-costs-and-benefits */}

Only **incremental** amounts count: costs and benefits that differ between automating and not automating. The cost of the existing plant, or of an engineering study already paid for, is the same either way and stays out. For Bear Co., the relevant cash flows are:

| Item | Year 0 | Each of Years 1-5 |
|---|---:|---:|
| Automated line, installed | (\$600,000) | |
| Labor savings (10,000 coolers × \$30) | | \$300,000 |
| Service contract and technician | | (\$90,000) |
| Pre-tax cash savings | | \$210,000 |
| Income tax on the cash savings (25%) | | (\$52,500) |
| Tax saved by depreciation (\$120,000 × 25%) | | \$30,000 |
| **Net cash flow** | **(\$600,000)** | **\$187,500** |

Depreciation is not a cash cost, so it appears only through the \$30,000 of tax it saves each year. This is the after-tax cash flow method taught in [Investment Alternatives](./investment-alternatives.md#estimating-the-cash-flows).

### Discount the Benefits {/* #discount-the-benefits */}

<Picture name="calendar" />

Added up without regard to timing, five years of savings (\$937,500) exceed the \$600,000 cost by \$337,500. That overstates the case, because the \$600,000 is spent now and the savings arrive over five years. Discounting the savings at Bear Co.'s 10% required return puts them in today's dollars:

$$
\text{PV of Savings} = \$187{,}500 \times 3.79079 = \$710{,}773
$$

$$
\text{NPV} = \$710{,}773 - \$600{,}000 = \$110{,}773
$$

Here 3.79079 is the present value factor for a five-year ordinary annuity at 10%. The positive NPV means the savings repay the investment and the 10% return Bear Co. requires on it, with \$110,773 to spare. Related measures say the same thing in other units: the **benefit-cost ratio** (the profitability index) is \$710,773 ÷ \$600,000 = 1.18, the internal rate of return is about 17%, and the payback period is \$600,000 ÷ \$187,500 = 3.2 years.

```drawing
id: FIG-BAR-00047
# In today's dollars, the savings beat the cost by $110,773
text: Two bars on one scale. Added up, five years of savings come to $937,500, which is $337,500 more than the $600,000 cost. Discounted at 10%, they are worth $710,773, which is still $110,773 more than the cost.
stack max=937500 Five years of savings, added up: $937,500
- gray 600000 $600,000 ;; Cost of the line
- (hatch) 337500 $337,500 ;; Overstated gain
stack max=937500 The same savings in today's dollars: $710,773
- gray 600000 $600,000 ;; Cost of the line
- green 110773 $110,773 ;; Net present value
```

<MultipleChoice id="MCQ-BAR-00210">

A \$240,000 inventory system would cut Polar Inc.'s cash operating costs by \$100,000, before tax, at the end of each of the next four years, over which it would be depreciated straight-line with no salvage value. Polar has already paid a consultant \$15,000 to evaluate it. Its income tax rate is 25%, and its required return is 8%. Present value factors at 8% for four periods are:

| Factor | Value |
|---|---:|
| Present value of an ordinary annuity of \$1 | 3.312127 |
| Present value of an annuity due of \$1 | 3.577097 |

What is the net present value of the system?

- (\$140,636)
  > This discounts the \$30,000 a year of added net income, (\$100,000 - \$60,000) × 75%, as if it were the cash flow. Depreciation is not a cash cost, so the annual cash flow is \$90,000.
- \$8,410
  > This discounts only the after-tax savings of \$75,000 a year. Depreciation of \$60,000 a year also saves \$15,000 of tax, which belongs in the cash flow.
- \$43,091
  > This also subtracts the \$15,000 consultant's fee. That cost is sunk: Polar has paid it whether or not it buys the system.
- [o] \$58,091
  > The annual cash flow is \$75,000 of after-tax savings plus \$15,000 of tax saved by depreciation, or \$90,000. Its present value is \$90,000 × 3.312127 = \$298,091, less the \$240,000 cost.

The relevant cash flows are the \$240,000 outlay now and, for four years, after-tax savings of \$100,000 × (1 - 25%) = \$75,000 plus the depreciation tax shield of \$60,000 × 25% = \$15,000. Discounting \$90,000 a year with the ordinary annuity factor gives \$298,091, so NPV = \$298,091 - \$240,000 = \$58,091 and the benefit-cost ratio is about 1.24. The annuity due factor does not apply, because the savings come at the end of each year; using it would overstate the NPV at \$81,939.

```drawing
id: FIG-BAR-00697
# Depreciation is no cash cost, but it saves $15,000 of tax
text: A bar. Cash the system brings in each year: $90,000: $75,000 (cost savings, after tax) and $15,000 (tax saved by depreciation). $90,000 × 3.312127 is $298,091 today, $58,091 more than the cost.
stack max=90000 Cash the system brings in each year: $90,000
- gray 75000 $75,000 ;; Cost savings, after tax
- green 15000 $15,000 ;; Tax saved by depreciation
small $90,000 × 3.312127 is $298,091 today, $58,091 more than the cost.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00211">

Grizzly Inc. is evaluating a \$400,000 project that would produce after-tax cash flows of \$125,000 at the end of each of the next five years. Its required return is 10%, and the present value of an ordinary annuity of \$1 for five periods at 10% is 3.790787. What is the project's benefit-cost ratio?

- 0.18
  > This divides the NPV of \$73,848 by the cost. The benefit-cost ratio divides the present value of all the benefits, \$473,848, by the cost.
- 0.84
  > This inverts the ratio, dividing the cost by the present value of the benefits. Benefits go on top, so a ratio above 1 means the project pays for itself.
- [o] 1.18
  > The benefits are worth \$125,000 × 3.790787 = \$473,848 today, and \$473,848 ÷ \$400,000 = 1.18.
- 1.56
  > This divides the undiscounted total of \$625,000 by the cost. The benefits arrive over five years, so they must be discounted before they are compared with a cost paid today.

The benefit-cost ratio, also called the profitability index, is the present value of the benefits divided by the present value of the costs. The cash flows are worth \$125,000 × 3.790787 = \$473,848 today, so the ratio is \$473,848 ÷ \$400,000 = 1.18: each dollar invested returns about \$1.18 in present value. A ratio above 1 says the same thing as the positive NPV of \$73,848.

```drawing
id: FIG-BAR-00698
# Each dollar spent brings back $1.18
text: Bars to compare. What the project costs: $400,000. What it brings in, in today's dollars: $473,848: $400,000 and $73,848 (18% more).
stack max=473848 What the project costs
- gray 400000 $400,000
stack max=473848 What it brings in, in today's dollars: $473,848
- gray 400000 $400,000
- green 73848 $73,848 ;; 18% more
```

</MultipleChoice>

#### Inflation: Keep the Cash Flows and the Rate Consistent {/* #inflation-keep-the-cash-flows-and-the-rate-consistent */}

A required return such as Bear Co.'s 10% is almost always a **nominal** rate: it includes compensation for the inflation investors expect. Cash flows can be stated two ways as well: in **nominal** dollars, the amounts the company actually expects to receive after prices rise, or in **real** dollars, at today's prices. The rule is consistency. Discount nominal cash flows at the nominal rate, or real cash flows at the real rate, where (1 + nominal rate) = (1 + real rate) × (1 + inflation rate). Mixing the two is the error. Discounting savings stated at today's prices with a nominal rate charges the project for inflation in the rate but never credits it in the cash flows, so it understates the NPV.

**Example (Bear Co.):** Suppose wages rise 3% a year. A labor saving of \$100,000 at today's wages becomes \$103,000 at the end of Year 1. Discounted at the nominal 10%, it is worth \$103,000 ÷ 1.10 = \$93,636. Discounting the real \$100,000 at the real rate gives the same answer: \$100,000 ÷ (1.10 ÷ 1.03) = \$93,636. Discounting \$100,000 at 10% gives only \$90,909, understating the saving by \$2,727.

Not every cash flow rises with prices. Tax depreciation is based on what the asset cost when it was bought, so the \$30,000 of tax that depreciation saves Bear Co. each year stays \$30,000 in nominal dollars, whatever happens to wages. In a nominal analysis, inflate the amounts that follow prices, such as wages and selling prices, and leave amounts that are fixed in dollars, such as depreciation tax savings, as they are.

<MultipleChoice id="MCQ-BAR-00212">

Kodiak Partners expects a new scheduling system to save \$50,000 a year after tax at today's prices, at the end of each of the next two years. Kodiak expects the savings to grow with inflation, at 5% a year. The system costs \$85,000, and Kodiak's 10% required return is a nominal rate. Present value of \$1 factors at 10% are 0.909091 for one period and 0.826446 for two periods. What is the present value of the savings?

- \$86,777
  > This discounts savings stated at today's prices at a nominal rate that includes inflation. Either inflate the savings or use the real rate.
- \$91,116
  > This inflates both years' savings by one year of inflation, using \$52,500 for each. By Year 2, prices have risen twice, so the saving is \$52,500 × 1.05 = \$55,125.
- [o] \$93,285
  > The nominal savings are \$52,500 in Year 1 and \$55,125 in Year 2, worth \$47,727 + \$45,558 = \$93,285 at the nominal 10%.
- \$107,625
  > This adds the nominal savings, \$52,500 + \$55,125, without discounting them.

Because the 10% rate is nominal, the cash flows must be nominal too: \$50,000 × 1.05 = \$52,500 in Year 1 and \$50,000 × 1.05 × 1.05 = \$55,125 in Year 2. Their present value is \$52,500 × 0.909091 + \$55,125 × 0.826446 = \$47,727 + \$45,558 = \$93,285. Compared with the \$85,000 cost, the NPV is \$8,285. Discounting the uninflated savings would give \$86,777 and an NPV of only \$1,777.

```drawing
id: FIG-BAR-00699
# The savings grow first, and then they are discounted
text: A timeline. Today: Worth $93,285. Year 1: $52,500: $47,727 today. Year 2: $55,125: $45,558 today. Each year's savings are 5% more than the last, from $50,000 at today's prices.
timeline 0..2
- 0 w=440 Today ;; __Worth $93,285__
- 1 w=440 Year 1: $52,500 ;; $47,727 today
- 2 w=440 Year 2: $55,125 ;; $45,558 today
small Each year's savings are 5% more than the last, from $50,000 at today's prices.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00213">

A project would save Polar Inc. labor of \$80,000 a year after tax at today's wage rates, which Polar expects to rise 3% each year, beginning in Year 1. Straight-line depreciation on the project's \$400,000 machine would save \$20,000 of income tax a year. In a nominal analysis at an 11% required return, what amounts should Polar use for the Year 2 labor savings and the Year 2 depreciation tax savings, respectively?

- \$80,000; \$20,000
  > This uses the labor savings at today's wage rates. With a nominal rate, the labor savings must be inflated to the wages Polar will actually pay in Year 2.
- \$82,400; \$20,000
  > This applies only one year of wage growth. By Year 2, wages have risen twice, so the saving is \$80,000 × 1.03 × 1.03.
- [o] \$84,872; \$20,000
  > The labor savings follow wages, \$80,000 × 1.03 × 1.03 = \$84,872, while the depreciation tax savings are fixed by the machine's cost and stay at \$20,000.
- \$84,872; \$21,218
  > This also inflates the depreciation tax savings. Depreciation is based on the machine's cost when bought, so its tax savings do not rise with prices.

A nominal rate calls for nominal cash flows. The labor savings rise with wages, to \$82,400 in Year 1 and \$84,872 in Year 2. Depreciation is fixed in dollars by the \$400,000 cost, so it saves \$20,000 of tax every year whatever inflation does. Inflating it would overstate the project's value.

```drawing
id: FIG-BAR-00700
# Wages rise with inflation, and depreciation does not
text: Labor savings rise from $80,000 at today's wages to $82,400 in Year 1 and $84,872 in Year 2. The tax saved by depreciation is $20,000 in both years.
chart h=440 x=0..2 y=0..100000:50000 $ xt="0 Today, 1 Year 1, 2 Year 2"
- line green 0,80000 1,82400 2,84872
- line dark 1,20000 2,20000
- dot green 2,84872 at=1.6,66000 ;; $84,872 of labor
- dot dark 2,20000 at=1.5,33000 ;; $20,000 of tax saved
[phone]
table | Year 1 | Year 2
- Labor saved | $82,400 | __$84,872__
- Tax saved | $20,000 | $20,000
```

</MultipleChoice>

### Intangible and Nonfinancial Factors {/* #intangible-and-nonfinancial-factors */}

<Picture name="warranty-fix" />

Some effects of automation are real but hard to price. On the benefit side, machines make more consistent coolers (perhaps fewer warranty returns) and reduce Bear Co.'s exposure to a tight labor market and to workplace injuries. On the cost side, the line is less flexible if designs change, Bear Co. will depend on one vendor for service, connected equipment brings cybersecurity risk, job cuts affect morale and the company's standing in its community, and installation will disrupt production for a while.

Quantify what you reasonably can (warranty costs have a history) and describe the rest. To weigh the rest, turn the NPV into an annual amount: \$110,773 ÷ 3.79079 = \$29,222 a year after tax, or about \$38,962 before tax. The factors left out would have to cost Bear Co. more than about \$39,000 a year to reverse the decision, a threshold management can judge even when it cannot price each factor.

<MultipleChoice id="MCQ-BAR-00214">

A four-year ticketing system has a net present value of -\$47,548 at Cub Entertainment's 10% required return, before counting higher customer satisfaction and less ticket fraud, which Cub cannot price. Cub's income tax rate is 25%, and the present value of an ordinary annuity of \$1 for four periods at 10% is 3.169865. What is the smallest annual pretax value those unpriced benefits must have for the system to be worth buying?

- \$15,000
  > This is the annual amount after tax, \$47,548 ÷ 3.169865. Benefits such as fraud savings would be taxed, so before tax they must be worth \$15,000 ÷ (1 - 25%).
- [o] \$20,000
  > Spreading the shortfall over four years gives \$47,548 ÷ 3.169865 = \$15,000 a year after tax, which is \$15,000 ÷ 0.75 = \$20,000 a year before tax.
- \$47,548
  > This is the whole shortfall in present value terms. The benefits would arrive each year for four years, so the shortfall must be turned into an annual amount.
- \$63,397
  > This grosses up the whole present value shortfall for tax (\$47,548 ÷ 0.75) but does not spread it over the four years.

To reverse a negative NPV, the unpriced benefits need a present value of at least \$47,548. Over four years at 10%, that is \$47,548 ÷ 3.169865 = \$15,000 a year after tax, or \$15,000 ÷ (1 - 25%) = \$20,000 a year before tax. Management cannot price the benefits exactly, but it can judge whether happier customers and less fraud are plausibly worth \$20,000 a year.

```drawing
id: FIG-BAR-00701
# A quarter of what the benefits bring goes to tax
text: A bar. Needed each year, before tax: $20,000: $15,000 (left after tax) and $5,000 (income tax). Four years of $15,000 are worth $47,548 today, which closes the gap.
stack max=20000 Needed each year, before tax: $20,000
- green 15000 $15,000 ;; Left after tax
- gray 5000 $5,000 ;; Income tax
small Four years of $15,000 are worth $47,548 today, which closes the gap.
```

</MultipleChoice>

### Reading the Result {/* #reading-the-result */}

A positive NPV says the project creates value **if the assumptions hold**. It says nothing about how likely they are to hold, and every number in the cash flow table is an estimate. The rest of this page and [Sensitivity, Scenarios, and Predictive Analytics](./sensitivity-scenarios-and-predictive-analytics.md) ask how far each estimate can move before the answer changes. The same logic reaches beyond capital projects: a new internal control, for example, is worth adding when the expected losses it prevents exceed its cost.

<MultipleChoice id="MCQ-BAR-00215">

Polar Inc. is considering a new control over vendor payments that would cost \$45,000 a year to run. Without the control, Polar estimates a 20% chance each year of losing \$400,000 to a fraudulent payment. With the control, the chance falls to 5%. Polar pays its vendors about \$30,000,000 a year. What is the annual net benefit (cost) of the control?

- (\$25,000)
  > This treats the 5% chance that remains as the reduction in risk (5% × \$400,000 = \$20,000). The control lowers the chance by 15 points, from 20% to 5%.
- [o] \$15,000
  > The control lowers expected losses from \$80,000 (20% × \$400,000) to \$20,000 (5% × \$400,000), preventing \$60,000 a year at a cost of \$45,000.
- \$35,000
  > This assumes the control removes the whole \$80,000 of expected loss. A 5% chance of the loss remains, so the control prevents \$60,000.
- \$355,000
  > This compares the cost with the full \$400,000 loss, as if the loss were certain without the control and impossible with it. Each outcome must be weighted by its probability.

A control is worth adding when the expected losses it prevents exceed its cost. Expected annual losses are 20% × \$400,000 = \$80,000 without the control and 5% × \$400,000 = \$20,000 with it, so the control prevents \$60,000 a year. Against its \$45,000 cost, the net benefit is \$15,000 a year. The \$30,000,000 of vendor payments does not enter the calculation.

```drawing
id: FIG-BAR-00702
# The control costs less than the losses it prevents
text: Bars to compare. Without the control: $80,000 (expected loss each year). With the control: $20,000 (expected loss), $45,000 (cost of the control) and $15,000 (saved).
stack max=80000 Without the control
- gray 80000 $80,000 ;; Expected loss each year
stack max=80000 With the control
- gray 20000 $20,000 ;; Expected loss
- dark 45000 $45,000 ;; Cost of the control
- green 15000 $15,000 ;; Saved
```

</MultipleChoice>

---

## Breakeven Analysis Beyond the Basics {/* #breakeven-analysis-beyond-the-basics */}

<Picture name="dashboard-inspector" />

Cost-benefit analysis looks at all five years. Breakeven analysis looks at one year's operating income and asks how automation changes the plan's room for error. Bear Co. sells two products, pays income tax, and is choosing between two cost structures, and each of those takes the single-product formulas a step further.

### Several Products and the Sales Mix {/* #several-products-and-the-sales-mix */}

With more than one product, there is no single breakeven volume until you fix the **sales mix**, the proportion in which the products sell. Bear Co. plans a 60/40 mix of Standard and Premium. Weight each product's contribution margin by its share of units:

$$
\text{Weighted-Average CM per Unit} = (0.60 \times \$40) + (0.40 \times \$90) = \$60
$$

$$
\text{Breakeven} = \frac{\$360{,}000}{\$60} = 6{,}000 \text{ coolers}
$$

Split the total by the mix: 3,600 Standard and 2,400 Premium. To check, 3,600 × \$40 + 2,400 × \$90 = \$360,000, exactly the fixed costs.

The **composite unit** method gives the same answer and is handy when the mix is stated as a ratio. A 60/40 mix is 3 Standard for every 2 Premium, so one composite unit is a bundle of 3 Standard and 2 Premium with contribution margin of 3 × \$40 + 2 × \$90 = \$300. Breakeven is \$360,000 ÷ \$300 = 1,200 bundles, which is 3,600 Standard and 2,400 Premium.

For breakeven in sales dollars, use the **weighted-average CM ratio**, total contribution margin divided by total revenue at the planned mix. A bundle sells for 3 × \$120 + 2 × \$240 = \$840, so the ratio is \$300 ÷ \$840 = 35.71%, and breakeven sales are \$360,000 ÷ (\$300 ÷ \$840) = \$1,008,000. Shortcuts that skip the weighting go wrong in both directions. A simple average of the two products' margins (\$65) ignores that Bear Co. sells more of the cheaper cooler and understates breakeven at 5,538 coolers. A simple average of their CM ratios (35.42%) ignores that the Premium cooler, with the higher ratio, brings in more of the revenue, and overstates breakeven sales at about \$1,016,000.

Under automation, the weighted-average CM is 0.60 × \$70 + 0.40 × \$120 = \$90, and breakeven is \$570,000 ÷ \$90 = 6,333 coolers (3,800 Standard and 2,533 Premium), or \$1,064,000 of sales. Breakeven rises because fixed costs rise 58% while contribution margin per cooler rises only 50%.

<MultipleChoice id="MCQ-BAR-00216">

Panda Industries sells two lanterns in a constant mix of four Standard lanterns for every Deluxe lantern. The Standard sells for \$20 and has a variable cost of \$12. The Deluxe sells for \$50 and has a variable cost of \$20. Fixed costs are \$310,000 a year. What amount of total sales revenue does Panda need to break even?

- \$620,000
  > This uses a simple average of the two contribution margin ratios, (40% + 60%) ÷ 2 = 50%. The Standard lantern brings in most of the revenue, so the weighted ratio is lower.
- [o] \$650,000
  > A bundle of four Standard and one Deluxe earns \$62 of contribution margin on \$130 of revenue. Breakeven is \$310,000 ÷ \$62 = 5,000 bundles, or 5,000 × \$130 of revenue.
- \$704,545
  > This weights the CM ratios by units (80% × 40% + 20% × 60% = 44%). A CM ratio applies to sales dollars, so its weights must be shares of revenue: the Standard brings in \$80 of every \$130, about 62%.
- \$875,000
  > This multiplies the 25,000 lanterns sold at breakeven by a simple average price of \$35. At the four-to-one mix, the average price is \$26 (\$130 ÷ 5).

A bundle of four Standard lanterns and one Deluxe has contribution margin of 4 × \$8 + \$30 = \$62 and revenue of 4 × \$20 + \$50 = \$130, so the weighted-average CM ratio is \$62 ÷ \$130, about 47.7%. Breakeven is \$310,000 ÷ \$62 = 5,000 bundles (20,000 Standard and 5,000 Deluxe lanterns), or \$310,000 ÷ (\$62 ÷ \$130) = \$650,000 of sales. Any shortcut that averages the two products without weighting them by the mix gets a different, wrong answer.

```drawing
id: FIG-BAR-00703
# One bundle sells for $130 and leaves $62
text: Bars to compare. What a bundle sells for: $130: $80 (four Standard) and $50 (one Deluxe). What it leaves for fixed costs: $62: $32 (four Standard) and $30 (one Deluxe). 5,000 bundles cover the $310,000, and they sell for $650,000.
stack max=130 What a bundle sells for: $130
- gray 80 $80 ;; Four Standard
- green 50 $50 ;; One Deluxe
stack max=130 What it leaves for fixed costs: $62
- gray 32 $32 ;; Four Standard
- green 30 $30 ;; One Deluxe
small 5,000 bundles cover the $310,000, and they sell for $650,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00217">

Kodiak Partners sells two Day packs for every three Expedition packs. The Day pack sells for \$30 and has a variable cost of \$18, and the Expedition pack sells for \$50 and has a variable cost of \$30. Fixed costs are \$336,000 a year. How many Expedition packs must Kodiak sell to break even?

- 4,000 packs
  > This is the number of bundles. Each bundle holds three Expedition packs, so breakeven is 12,000 of them.
- [o] 12,000 packs
  > A bundle of two Day packs and three Expedition packs earns \$84 of contribution margin, so breakeven is \$336,000 ÷ \$84 = 4,000 bundles, or 12,000 Expedition packs.
- 12,600 packs
  > This uses a simple average contribution margin of \$16, giving 21,000 packs in all, 60% of them Expedition. Weighted by the mix, the average is \$84 ÷ 5 = \$16.80 a pack.
- 20,000 packs
  > This is the total breakeven volume of both products. Only three of every five packs sold are Expedition packs.

The contribution margins are \$12 for the Day pack and \$20 for the Expedition pack. A bundle of two Day packs and three Expedition packs has contribution margin of 2 × \$12 + 3 × \$20 = \$84, so breakeven is \$336,000 ÷ \$84 = 4,000 bundles: 8,000 Day packs and 12,000 Expedition packs. To check, 8,000 × \$12 + 12,000 × \$20 = \$336,000, exactly the fixed costs.

```drawing
id: FIG-BAR-00704
# 4,000 bundles of five packs cover the fixed costs
text: A table. Day pack, In a bundle: 2; Margin each: $12; At breakeven: 8,000. Expedition pack, In a bundle: 3; Margin each: $20; At breakeven: 12,000. Bundle, In a bundle: 5; Margin each: $84 in all; At breakeven: 20,000.
table | In a bundle | Margin each | At breakeven
- Day pack | 2 | $12 | 8,000
- Expedition pack | 3 | $20 | __12,000__
- (total) Bundle | 5 | $84 in all | 20,000
[phone]
table Pack | In a bundle | At breakeven
- Day, $12 | 2 | 8,000
- Expedition, $20 | 3 | __12,000__
small Each bundle leaves $84 for the $336,000 of fixed costs.
```

</MultipleChoice>

### When the Mix Shifts {/* #when-the-mix-shifts */}

<Picture name="trend" />

A breakeven point is only as good as the mix behind it. Suppose a recession pushes buyers toward the cheaper model and the mix becomes 70/30. Under the current plant, the weighted-average CM falls to 0.70 × \$40 + 0.30 × \$90 = \$55, so breakeven rises to \$360,000 ÷ \$55 = 6,545 coolers, and operating income at 10,000 coolers falls from \$240,000 to \$190,000. Under automation, the weighted-average CM falls from \$90 to \$85, breakeven rises to 6,706 coolers, and operating income at 10,000 coolers falls from \$330,000 to \$280,000.

So when a company sells as many units as planned and still misses its profit target, look at the mix. Variance analysis measures the same effect after the fact as the [sales mix variance](../business-analysis-historical/mix-yield-and-sales-variances.md#sales-variances-price-volume-mix-and-quantity).

```drawing
id: FIG-BAR-00048
# The cheaper mix costs either plant $50,000
text: Bear Co.'s operating income at 10,000 coolers with two mixes. When the mix moves from 60% Standard and 40% Premium to 70% and 30%, the current plant's operating income falls from $240,000 to $190,000, and the automated plant's from $330,000 to $280,000.
columns h=360 $
- (legend) gray 60% Standard, 40% Premium
- (legend) green 70% Standard, 30% Premium
- Current plant | 240000 | 190000
- Automated plant | 330000 | 280000
small Operating income at 10,000 coolers
[phone]
columns h=360 $
- (legend) gray 60% Standard, 40% Premium
- (legend) green 70% Standard, 30% Premium
- Current plant | 240 | 190
- Automated plant | 330 | 280
small Operating income at 10,000 coolers, in thousands
```

<MultipleChoice id="MCQ-BAR-00218">

Kodiak Partners sells two camp chairs. The Basic sells for \$80 and has a variable cost of \$50, and the Pro sells for \$150 and has a variable cost of \$80. Fixed costs are \$450,000 a year. Kodiak's budget assumes it will sell 12,000 chairs in a mix of 60% Basic and 40% Pro. If Kodiak sells the 12,000 chairs but the mix shifts to 75% Basic and 25% Pro, what will its operating income be?

- [o] \$30,000
  > At the new mix, the weighted-average contribution margin is 0.75 × \$30 + 0.25 × \$70 = \$40, so operating income is 12,000 × \$40 - \$450,000 = \$30,000.
- \$102,000
  > This is the budgeted operating income at the 60/40 mix, where the weighted-average contribution margin is \$46. The shift toward the lower-margin Basic chair lowers it.
- \$150,000
  > This uses a simple average of the two contribution margins, (\$30 + \$70) ÷ 2 = \$50. The average must be weighted by the mix, which is now three Basic chairs for every Pro.
- \$270,000
  > This reverses the weights, applying 75% to the Pro chair's \$70 margin. The 75% share belongs to the Basic chair.

The contribution margins are \$30 for the Basic (\$80 - \$50) and \$70 for the Pro (\$150 - \$80). At the budgeted mix, the weighted-average contribution margin is \$46 and operating income is \$102,000. At the new mix it is \$40, so operating income falls to 12,000 × \$40 - \$450,000 = \$30,000, even though unit sales meet the budget. Breakeven rises too, from about 9,783 chairs to 11,250.

```drawing
id: FIG-BAR-00705
# The same 12,000 chairs earn $72,000 less
text: Bars to compare. The budgeted mix earns $102,000: 7,200 (Basic, $30 each) and 4,800 (Pro, $70 each). The new mix earns $30,000: 9,000 (Basic, $30 each) and 3,000 (Pro, $70 each).
stack max=12000 The budgeted mix earns $102,000
- gray 7200 7,200 ;; Basic, $30 each
- green 4800 4,800 ;; Pro, $70 each
stack max=12000 The new mix earns $30,000
- gray 9000 9,000 ;; Basic, $30 each
- green 3000 3,000 ;; Pro, $70 each
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00219">

Moon Bear Outdoors sells two tents, the Scout, with a budgeted contribution margin of \$40, and the Summit, with \$110. In Year 2, it sold the 8,000 tents it had budgeted. Prices, variable cost per tent, and fixed costs matched the budget, but operating income was \$84,000 below it. Which of the following variances explains the shortfall?

- [o] An unfavorable sales mix variance
  > With total units, prices, and costs all on budget, only the proportion of the two tents can have changed. Selling more Scouts and fewer Summits lowers the weighted-average contribution margin.
- An unfavorable sales price variance
  > Moon Bear sold at its budgeted prices, so the sales price variance is zero.
- An unfavorable sales quantity variance
  > The quantity variance measures selling more or fewer units in total at the budgeted mix. Moon Bear sold exactly the 8,000 tents it planned, so it is zero.
- An unfavorable fixed overhead spending variance
  > Fixed costs matched the budget, so there is no fixed cost spending variance.

When a company sells as many units as planned, at planned prices and costs, and still misses its profit target, the mix has shifted. The sales volume variance splits into a quantity variance, which is zero here, and a mix variance, which carries the whole \$84,000. A shift of 15 percentage points of the mix toward the Scout, 1,200 tents, would do it: each tent switched from the Summit to the Scout gives up \$70 of contribution margin, and 1,200 × \$70 = \$84,000.

```drawing
id: FIG-BAR-00706
# With price, cost, and volume on budget, only mix is left
text: Questions in order. Did prices or costs differ from the budget? If yes: Price or cost variance. Did it sell more or fewer tents? If yes: Sales quantity variance. At the end: Sales mix variance: too many Scouts.
fork
- Did prices or costs differ from the budget? | Yes > Price or cost variance
- Did it sell more or fewer tents? | Yes > Sales quantity variance
- (end) Sales mix variance: too many Scouts
```

</MultipleChoice>

### Target Profit After Tax {/* #target-profit-after-tax */}

Managers usually state goals as net income, but CVP formulas run on pre-tax income. Convert first:

$$
\text{Required Pre-Tax Income} = \frac{\text{Target Net Income}}{1 - \text{Tax Rate}}
$$

Bear Co. wants net income of \$180,000, which requires \$180,000 ÷ 0.75 = \$240,000 before tax. The current plant needs (\$360,000 + \$240,000) ÷ \$60 = 10,000 coolers, exactly the budget. The automated plant needs (\$570,000 + \$240,000) ÷ \$90 = 9,000 coolers (5,400 Standard and 3,600 Premium). Adding the \$180,000 straight to fixed costs, without grossing it up, would understate the current plant's requirement at 9,000 coolers.

<MultipleChoice id="MCQ-BAR-00220">

Panda Industries sells a lantern for \$40. Variable costs are \$24 a lantern, fixed costs are \$240,000 a year, and Panda's income tax rate is 30%. How many lanterns must Panda sell to earn net income of \$84,000?

- 15,000 lanterns
  > This is the breakeven volume, \$240,000 ÷ \$16. It covers the fixed costs but leaves no profit.
- 20,250 lanterns
  > This adds the \$84,000 after-tax target straight to fixed costs. CVP formulas run on pretax income, so the target must first be grossed up to \$120,000.
- 21,825 lanterns
  > This grosses up the target by multiplying it by 1.30 (\$109,200). Pretax income must be the target divided by 1 - 30%, or \$120,000, because tax takes 30% of pretax income, not 30% of net income.
- [o] 22,500 lanterns
  > Required pretax income is \$84,000 ÷ (1 - 30%) = \$120,000, so Panda needs (\$240,000 + \$120,000) ÷ \$16 = 22,500 lanterns.

The contribution margin is \$40 - \$24 = \$16 a lantern. Pretax income must be \$84,000 ÷ 0.70 = \$120,000, so the volume needed is (\$240,000 + \$120,000) ÷ \$16 = 22,500 lanterns. To check: contribution margin of \$360,000 less fixed costs of \$240,000 is \$120,000 before tax; tax of \$36,000 leaves \$84,000.

```drawing
id: FIG-BAR-00707
# The lanterns also have to pay the income tax
text: A bar. Contribution margin needed: $360,000: $240,000 (fixed costs), $36,000 (tax) and $84,000 (net income). At $16 a lantern, that takes 22,500 lanterns.
stack max=360000 Contribution margin needed: $360,000
- gray 240000 $240,000 ;; Fixed costs
- dark 36000 $36,000 ;; Tax
- green 84000 $84,000 ;; Net income
small At $16 a lantern, that takes 22,500 lanterns.
```

</MultipleChoice>

#### Targets Stated as a Percentage of Sales {/* #targets-stated-as-a-percentage-of-sales */}

<Picture name="stake" />

Some goals are stated as a percentage of sales rather than a fixed amount, such as operating income equal to 10% of revenue. A target like that grows with every unit sold, so it behaves like a variable cost: each unit must earn its share of the profit before it can help cover fixed costs. Subtract the target from the contribution margin per unit instead of adding it to fixed costs:

$$
\text{Required Units} = \frac{\text{Fixed Costs}}{\text{Contribution Margin per Unit} - (\text{Target \%} \times \text{Price})}
$$

**Example (Panda Industries):** Panda's lantern sells for \$40, its contribution margin is \$16, and fixed costs are \$240,000. To earn operating income of 10% of sales, each lantern must keep \$4 as profit, leaving \$16 - \$4 = \$12 to cover fixed costs, so Panda needs \$240,000 ÷ \$12 = 20,000 lanterns. To check, sales of \$800,000 produce contribution margin of \$320,000 and operating income of \$80,000, which is 10% of sales. In sales dollars, the same answer is \$240,000 ÷ (40% - 10%) = \$800,000.

An after-tax target is grossed up first, as before. If Panda's goal were net income of 7% of sales, at its 30% tax rate it would need pretax income of 7% ÷ 0.70 = 10% of sales, so the answer would again be 20,000 lanterns.

<MultipleChoice id="MCQ-BAR-00221">

Sun Bear Co. sells a camp lamp for \$50. Variable costs are \$30 a lamp, fixed costs are \$300,000 a year, and Sun Bear's income tax rate is 20%. Sun Bear sold 17,000 lamps last year. How many lamps must Sun Bear sell to earn net income equal to 8% of sales?

- 15,000 lamps
  > This is the breakeven volume, \$300,000 ÷ \$20. It covers the fixed costs but earns no profit.
- 16,667 lamps
  > This applies the 10% pretax target to the \$20 contribution margin instead of the \$50 price. The target is a percentage of sales, so each lamp must keep \$5 of profit.
- 18,750 lamps
  > This uses the 8% after-tax target as if it were pretax, keeping \$4 a lamp as profit. Income tax takes 20% of pretax income, so the pretax target is 8% ÷ 0.80 = 10% of sales.
- [o] 20,000 lamps
  > Pretax income must be 8% ÷ (1 - 20%) = 10% of sales, or \$5 a lamp, which leaves \$20 - \$5 = \$15 a lamp to cover fixed costs: \$300,000 ÷ \$15 = 20,000 lamps.

The contribution margin is \$50 - \$30 = \$20 a lamp. Net income of 8% of sales requires pretax income of 8% ÷ 0.80 = 10% of sales, or \$5 a lamp, so the volume needed is \$300,000 ÷ (\$20 - \$5) = 20,000 lamps. To check: sales of \$1,000,000 produce contribution margin of \$400,000 and pretax income of \$100,000; tax of \$20,000 leaves net income of \$80,000, which is 8% of sales.

```drawing
id: FIG-BAR-00708
# The profit goal leaves $15 a lamp for fixed costs
text: A bar. Each $50 lamp: $30 (variable cost), $5 (the goal) and $15 (for fixed costs). The goal is 8% of sales after tax, or 10% before it.
stack max=50 Each $50 lamp
- gray 30 $30 ;; Variable cost
- dark 5 $5 ;; The goal
- green 15 $15 ;; For fixed costs
small The goal is 8% of sales after tax, or 10% before it.
```

</MultipleChoice>

### Margin of Safety and Operating Leverage {/* #margin-of-safety-and-operating-leverage */}

<Picture name="seesaw" />

The **margin of safety** is how far budgeted sales can fall before the company reaches breakeven. **Operating leverage** describes how sharply operating income responds to a change in sales, and the **degree of operating leverage** (DOL) measures it at a given level of sales:

$$
\text{DOL} = \frac{\text{Contribution Margin}}{\text{Operating Income}} = \frac{\%\ \text{Change in Operating Income}}{\%\ \text{Change in Sales}} = \frac{1}{\text{Margin of Safety \%}}
$$

| At 10,000 coolers | Current plant | Automated plant |
|---|---:|---:|
| Contribution margin | \$600,000 | \$900,000 |
| Operating income | \$240,000 | \$330,000 |
| Margin of safety (coolers) | 4,000 | 3,667 |
| Margin of safety (%) | 40.0% | 36.7% |
| DOL | 2.50 | 2.73 |

DOL is a multiplier. With a DOL of 2.73, a 10% drop in volume cuts the automated plant's operating income by 27.3%, from \$330,000 to \$240,000, while the current plant's falls 25%, from \$240,000 to \$180,000. It works upward too: a 10% rise lifts automated income to \$420,000. The last form of the formula shows that DOL and the margin of safety are two views of the same risk: the thinner the margin, the higher the leverage.

DOL is not a constant. It climbs steeply as sales approach breakeven: at 7,000 coolers, the current plant's DOL is 7.0 and the automated plant's is 10.5. [Capital Structure](./capital-structure.md#operating-and-financial-leverage) pairs operating leverage with financial leverage.

```drawing
id: FIG-BAR-00049
# Leverage climbs steeply as sales near breakeven
text: A line chart of the degree of operating leverage from 7,000 to 12,000 coolers. At the budget of 10,000 coolers, it is 2.50 for the current plant and 2.73 for the automated plant. At 7,000 coolers, close to breakeven, it is 7.0 for the current plant and 10.5 for the automated plant.
chart h=480 x=7..12 y=0..12:3 xt="7 7, 8 8, 9 9, 10 10, 11 11, 12 12"
- line dark 7,7.00 7.25,5.80 7.5,5.00 7.75,4.43 8,4.00 8.5,3.40 9,3.00 10,2.50 11,2.20 12,2.00 at=7.35,0.9 ;; Current plant
- line green 7,10.50 7.25,7.91 7.5,6.43 7.75,5.47 8,4.80 8.5,3.92 9,3.38 10,2.73 11,2.36 12,2.12 at=7.9,8.2 ;; Automated plant
- dot green 7,10.5 at=7.12,10.6 ;; 10.5
- dot dark 7,7 at=7.02,4.7 ;; 7.0
- dot green 10,2.73 at=9.75,4.3 ;; 2.73 at the budget
small Degree of operating leverage, by thousands of coolers sold
[phone]
chart h=520 x=7..12 y=0..12:3 xt="7 7, 8 8, 9 9, 10 10, 11 11, 12 12"
- line dark 7,7.00 7.25,5.80 7.5,5.00 7.75,4.43 8,4.00 8.5,3.40 9,3.00 10,2.50 11,2.20 12,2.00 at=7.4,0.7 ;; Current plant
- line green 7,10.50 7.25,7.91 7.5,6.43 7.75,5.47 8,4.80 8.5,3.92 9,3.38 10,2.73 11,2.36 12,2.12 at=8.3,8.2 ;; Automated plant
- dot green 7,10.5 at=7.25,10.7 ;; 10.5
- dot dark 7,7 at=7.02,4.4 ;; 7.0
small Degree of operating leverage, by thousands of coolers sold
```

<MultipleChoice id="MCQ-BAR-00222">

Cub Entertainment's Year 2 budget shows sales of \$1,500,000, contribution margin of \$600,000, and fixed costs of \$450,000. What is Cub's budgeted margin of safety as a percentage of sales?

- 10%
  > This is operating income of \$150,000 as a percentage of sales, the operating margin. The margin of safety measures how far sales can fall before operating income reaches zero.
- [o] 25%
  > Breakeven sales are \$450,000 ÷ 40% = \$1,125,000, so sales can fall \$375,000, or 25% of \$1,500,000, before Cub breaks even.
- 40%
  > This is the contribution margin ratio (\$600,000 ÷ \$1,500,000). It is used to find breakeven sales, but it is not the margin of safety.
- 75%
  > This is breakeven sales as a percentage of budgeted sales (\$1,125,000 ÷ \$1,500,000). The margin of safety is the remaining 25%.

The contribution margin ratio is \$600,000 ÷ \$1,500,000 = 40%, so breakeven sales are \$450,000 ÷ 40% = \$1,125,000. The margin of safety is \$1,500,000 - \$1,125,000 = \$375,000, or 25% of budgeted sales. The shortcut gives the same answer: operating income is \$150,000, so DOL is \$600,000 ÷ \$150,000 = 4.0, and the margin of safety percentage is 1 ÷ 4.0 = 25%.

```drawing
id: FIG-BAR-00709
# Sales can fall by a quarter before Cub loses money
text: A bar. Budgeted sales: $1,500,000: $1,125,000 (needed to break even) and $375,000 (margin of safety, 25%).
stack max=1500000 Budgeted sales: $1,500,000
- gray 1125000 $1,125,000 ;; Needed to break even
- green 375000 $375,000 ;; Margin of safety, 25%
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00223">

Grizzly Inc. budgets Year 2 sales of \$2,400,000, a contribution margin ratio of 30%, and fixed costs of \$540,000. If sales instead come in 10% above budget, with no change in prices, cost structure, or sales mix, what will Grizzly's operating income be?

- \$184,500
  > This inverts the degree of operating leverage, using operating income ÷ contribution margin (0.25), so a 10% rise in sales lifts income only 2.5%.
- \$198,000
  > This raises operating income by the same 10% as sales. Fixed costs do not rise with sales, so operating income rises by a larger percentage.
- [o] \$252,000
  > The degree of operating leverage is \$720,000 ÷ \$180,000 = 4.0, so a 10% rise in sales lifts operating income 40%, from \$180,000 to \$252,000.
- \$420,000
  > This measures operating leverage as sales ÷ operating income (13.3), which would lift income 133%. The degree of operating leverage uses contribution margin, not sales.

The budgeted contribution margin is 30% × \$2,400,000 = \$720,000, and operating income is \$720,000 - \$540,000 = \$180,000, so the degree of operating leverage (contribution margin divided by operating income) is \$720,000 ÷ \$180,000 = 4.0. A 10% rise in sales raises operating income 4.0 × 10% = 40%, to \$252,000. The direct check agrees: contribution margin of 30% × \$2,640,000 = \$792,000, less \$540,000 of fixed costs, is \$252,000.

```drawing
id: FIG-BAR-00710
# Fixed costs stay put, so all of the growth is income
text: Bars to compare. The budget's contribution margin: $720,000: $540,000 (fixed costs) and $180,000 (income). With 10% more sales: $792,000: $540,000 (fixed costs) and $252,000 (income, 40% more).
stack max=792000 The budget's contribution margin: $720,000
- gray 540000 $540,000 ;; Fixed costs
- green 180000 $180,000 ;; Income
stack max=792000 With 10% more sales: $792,000
- gray 540000 $540,000 ;; Fixed costs
- green 252000 $252,000 ;; Income, 40% more
```

</MultipleChoice>

### Comparing Cost Structures: The Indifference Point {/* #comparing-cost-structures-the-indifference-point */}

<Picture name="signpost" />

When two alternatives have different cost structures, there is a volume, the **indifference point**, at which they earn the same operating income. Below it, the alternative with lower fixed costs earns more; above it, the one with the higher contribution margin does. Set the two profit equations equal and solve for volume, Q:

$$
\$60Q - \$360{,}000 = \$90Q - \$570{,}000
$$

$$
Q = \frac{\$570{,}000 - \$360{,}000}{\$90 - \$60} = 7{,}000 \text{ coolers}
$$

| Coolers sold | Current plant | Automated plant | Difference |
|---:|---:|---:|---:|
| 6,000 | \$0 | (\$30,000) | (\$30,000) |
| 7,000 | \$60,000 | \$60,000 | \$0 |
| 8,000 | \$120,000 | \$150,000 | \$30,000 |
| 10,000 | \$240,000 | \$330,000 | \$90,000 |
| 12,000 | \$360,000 | \$510,000 | \$150,000 |

Each cooler above 7,000 adds \$30 more to the automated plant's income than to the current plant's, and each cooler below takes \$30 away. The indifference point compares operating income, which charges the investment as depreciation and ignores the time value of money, so it is not the volume at which automating stops paying. The sensitivity analysis in [Sensitivity, Scenarios, and Predictive Analytics](./sensitivity-scenarios-and-predictive-analytics.md#where-the-decision-flips) finds that volume, and it is higher.

```drawing
id: FIG-BAR-00050
# Above 7,000 coolers, the automated plant earns more
text: Two profit lines from 5,000 to 12,000 coolers. They cross at 7,000 coolers, where both plants earn $60,000. Below that the current plant earns more. Above it the automated plant does: at the budget of 10,000 coolers, it earns $330,000 against $240,000.
chart h=520 x=5..12 y=-200000..600000:200000 $ xt="5 5, 6 6, 7 7, 8 8, 9 9, 10 10, 11 11, 12 12"
- hline gray 0
- line dark 5,-60000 12,360000 at=9.4,60000 ;; Current plant
- line green 5,-120000 12,510000 at=7.6,430000 ;; Automated plant
- (ring) dot dark 7,60000 at=5.4,230000 ;; $60,000 either way
small Operating income, by thousands of coolers sold
[phone]
chart h=520 x=5..12 y=-200000..600000:200000 $ xt="5 5, 7 7, 9 9, 11 11"
- hline gray 0
- line dark 5,-60000 12,360000 at=8.6,-90000 ;; Current plant
- line green 5,-120000 12,510000 at=5.6,480000 ;; Automated plant
- dot dark 7,60000 at=5.2,180000 ;; $60,000
small Operating income, by thousands of coolers sold
```

<MultipleChoice id="MCQ-BAR-00224">

Polar Inc. sells a product for \$35 a unit and can process it in one of two ways. Leasing a machine would cost \$180,000 a year plus \$14 a unit. Outsourcing would cost \$60,000 a year plus \$20 a unit. At what annual volume would the two methods produce the same operating income, and which would earn more at 18,000 units, respectively?

- 10,000 units; leasing
  > This divides only outsourcing's \$60,000 of fixed costs by the \$6 difference in variable cost. The indifference point divides the difference in fixed costs, \$120,000.
- [o] 20,000 units; outsourcing
  > (\$180,000 - \$60,000) ÷ (\$21 - \$15) = 20,000 units. At 18,000 units, outsourcing earns \$210,000 and leasing \$198,000.
- 20,000 units; leasing
  > The indifference point is right, but 18,000 units is below it, and below the indifference point the method with lower fixed costs earns more.
- 30,000 units; outsourcing
  > This divides leasing's full \$180,000 of fixed costs by the \$6 difference, forgetting that outsourcing has fixed costs of its own. Only the difference in fixed costs must be made up.

The contribution margin is \$35 - \$14 = \$21 a unit with leasing and \$35 - \$20 = \$15 with outsourcing. Setting \$21Q - \$180,000 = \$15Q - \$60,000 gives Q = 20,000 units. Above that volume, leasing's higher margin wins; below it, outsourcing's lower fixed costs win. At 18,000 units, leasing earns 18,000 × \$21 - \$180,000 = \$198,000 and outsourcing 18,000 × \$15 - \$60,000 = \$210,000. Outsourcing also has the lower breakeven (4,000 units against 8,571) and lower operating leverage.

```drawing
id: FIG-BAR-00711
# At 18,000 units, Polar is still on outsourcing's side
text: A timeline. 18,000 units: $210,000 against $198,000. 20,000 units: The two earn the same. A period: Outsourcing earns more. A period: Leasing earns more.
timeline 0..30
- 18 ^ w=340 __18,000 units__ ;; $210,000 against $198,000
- 20 w=340 20,000 units ;; The two earn the same
- span green 0..20 Outsourcing earns more
- span gray 20..30 Leasing earns more
```

</MultipleChoice>

### The Assumptions Behind Breakeven {/* #the-assumptions-behind-breakeven */}

<Picture name="warehouse" />

Every result above rests on CVP's simplifying assumptions, and an Analysis question may ask which one a scenario breaks. Revenue and costs are assumed linear within the **relevant range**, so the price does not fall to move more units and variable cost per unit does not change with volume. Costs split cleanly into fixed and variable, and fixed costs stay fixed (a second shift would add a step). The **sales mix is constant**. Volume is the only cost driver. And production equals sales, so no fixed overhead is deferred in inventory. When a fact pattern breaks one of these, recompute rather than adjust the old answer.

<MultipleChoice id="MCQ-BAR-00225">

Sun Bear Co. breaks even at 7,500 units of its only product. Its plant can make 12,000 units a year with its current staff and equipment. Marketing reports that selling more than 9,000 units a year would require a 5% price cut on every unit. Above 9,000 units, which of the following cost-volume-profit assumptions does the report call into question?

- Fixed costs stay the same throughout the relevant range
  > The plant can make 12,000 units with its current staff and equipment, so fixed costs do not step up at the volumes being considered.
- The sales mix of the company's products stays constant
  > Sun Bear sells a single product, so it has no sales mix to change.
- Units produced during the period equal units sold
  > Nothing in the report concerns building up or drawing down inventory. The report is about the price needed to sell more units.
- [o] The selling price per unit is the same at every volume
  > A price cut on every unit once sales pass 9,000 makes revenue nonlinear: contribution margin per unit falls above that volume, so results there must be recomputed.

Cost-volume-profit analysis assumes that revenue and costs are linear within the relevant range: the price does not fall to move more units, and variable cost per unit does not change with volume. Above 9,000 units, Sun Bear's contribution margin per unit would drop, so any target profit, margin of safety, or operating income computed at those volumes with the old price would be overstated. The 7,500-unit breakeven still holds, because it lies below 9,000 units.

```drawing
id: FIG-BAR-00712
# Past 9,000 units, one price no longer holds
text: A timeline. 7,500 units: Breakeven. 9,000 units. 12,000: The plant's limit. A period: The price stays the same. A period: 5% lower.
timeline 0..12
- 7.5 w=300 7,500 units ;; Breakeven
- 9 ^ w=300 9,000 units
- 12 w=300 12,000 ;; The plant's limit
- span gray 0..9 The price stays the same
- span green 9..12 5% lower
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00226">

Panda Industries' only product sells for \$50 and has a variable cost of \$30. One shift can make up to 10,000 units a year at fixed costs of \$180,000. A second shift would raise capacity to 20,000 units and add \$60,000 a year of fixed costs. How many units must Panda sell to earn operating income of \$50,000?

- 9,000 units
  > This is the breakeven volume with one shift, \$180,000 ÷ \$20. It covers fixed costs but earns no profit.
- 11,500 units
  > This uses the fixed costs of one shift. But 11,500 units is more than one shift can make, so the second shift's \$60,000 must be covered too.
- 12,000 units
  > This is the breakeven volume with two shifts, \$240,000 ÷ \$20. It leaves out the \$50,000 profit target.
- [o] 14,500 units
  > Above 10,000 units, fixed costs step up to \$240,000, so Panda needs (\$240,000 + \$50,000) ÷ \$20 = 14,500 units, within the second shift's capacity.

The contribution margin is \$50 - \$30 = \$20 a unit. With one shift, the target calls for (\$180,000 + \$50,000) ÷ \$20 = 11,500 units, which lies outside that shift's relevant range: one shift can make only 10,000 units and earn at most \$20,000. The second shift adds a step to fixed costs, so recompute with \$240,000: (\$240,000 + \$50,000) ÷ \$20 = 14,500 units. To check, 14,500 × \$20 - \$240,000 = \$50,000.

```drawing
id: FIG-BAR-00713
# One shift cannot reach the target at any volume
text: Contribution margin rises by $20 a unit. With one shift, up to 10,000 units, Panda needs $230,000 and can earn only $200,000. With two shifts it needs $290,000, which it reaches at 14,500 units.
chart h=500 x=0..20 y=0..400000:100000 $ xt="0 0, 5 5, 10 10, 14.5 14.5, 20 20"
- line green 0,0 20,400000
- line dark 0,230000 10,230000 10,290000 20,290000
- dot green 14.5,290000
- note 1,262000 ;; Needed with one shift: $230,000
- note 10.6,330000 ;; With two: $290,000
- note 8,100000 ;; Contribution margin, $20 a unit
small Dollars, by thousands of units
[phone]
chart h=560 x=0..20 y=0..400000:100000 $ xt="0 0, 10 10, 14.5 14.5, 20 20"
- line green 0,0 20,400000
- line dark 0,230000 10,230000 10,290000 20,290000
- dot green 14.5,290000
- note 0.5,262000 ;; One shift
- note 5,335000 ;; Two shifts
- note 9.5,90000 ;; $20 a unit
small Dollars needed and earned, by thousands of units
```

</MultipleChoice>

### Testing a Price Change {/* #testing-a-price-change */}

CVP analysis is also the quickest way to test a proposed price change. A price cut usually sells more units, but it lowers the margin on every unit, including the ones the company would have sold anyway. A price increase does the reverse: more margin on each unit kept, and the whole margin lost on each unit no longer sold. When fixed costs do not change, the comparison comes down to total contribution margin before and after.

Two questions are worth asking. First, given marketing's forecast of the new volume, does total contribution margin rise or fall? Second, what volume would the company need at the new price just to hold operating income where it is?

$$
\text{Volume to Hold Operating Income} = \frac{\text{Current Total Contribution Margin}}{\text{New Contribution Margin per Unit}}
$$

If the price change also changes fixed costs, such as an advertising campaign to announce it, add the change in fixed costs to the numerator.

**Example (Bear Co.):** At the current plant, the Standard cooler sells for \$120 with a contribution margin of \$40, and the budget of 6,000 coolers earns \$240,000 of contribution margin. Marketing proposes cutting the price \$10, to \$110, which cuts the margin to \$30. To hold its \$240,000, Bear must sell \$240,000 ÷ \$30 = 8,000 Standard coolers, a third more than the budget. A price cut of about 8% needs a third more volume just to stand still, because the whole \$10 comes out of a \$40 margin. Unless marketing expects sales to rise by more than 2,000 coolers, the cut lowers operating income.

<MultipleChoice id="MCQ-BAR-00227">

Grizzly Inc. sells 20,000 camp stoves a year at \$50 each. Variable costs are \$30 a stove, and fixed costs are \$250,000 a year. Grizzly is considering raising the price 10%, which its marketing staff expects would cut unit sales by 15%. Fixed costs would not change. By how much would the price increase change Grizzly's annual operating income?

- (\$60,000)
  > This counts the \$20 margin lost on each of the 3,000 stoves no longer sold but leaves out the extra \$5 earned on each of the 17,000 stoves still sold.
- [o] \$25,000
  > At \$55, the margin is \$25 a stove, and 17,000 × \$25 = \$425,000 of contribution margin, \$25,000 more than the current 20,000 × \$20 = \$400,000.
- \$85,000
  > This counts the extra \$5 on the 17,000 stoves still sold but leaves out the \$60,000 of margin lost on the 3,000 stoves no longer sold.
- \$100,000
  > This applies the extra \$5 to all 20,000 stoves, as if the price increase cost no sales. Marketing expects volume to fall to 17,000.

The price rises to \$55, so the contribution margin rises from \$20 to \$25 a stove, and volume falls to 20,000 × 85% = 17,000 stoves. Total contribution margin becomes 17,000 × \$25 = \$425,000, against \$400,000 now. Because fixed costs do not change, operating income rises by \$25,000, from \$150,000 to \$175,000. The same answer comes from the two pieces: \$5 more on 17,000 stoves (\$85,000) less \$20 lost on 3,000 stoves (\$60,000).

```drawing
id: FIG-BAR-00714
# $5 more on 17,000 stoves beats $20 lost on 3,000
text: A running total: Income now, $150,000; $5 more on 17,000, plus $85,000; $20 lost on 3,000, minus $60,000; income at $55, $175,000.
bridge h=360 $
- (start) Income // now | 150000
- $5 more on // 17,000 | +85000
- $20 lost on // 3,000 | -60000
- (total) Income at // $55 | 175000
[phone]
table | Amount
- Income now | $150,000
- $5 more on 17,000 | 85,000
- $20 lost on 3,000 | (60,000)
- (total) Income at $55 | $175,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00228">

Polar Inc. sells 12,000 water filters a year at \$80 each, with variable costs of \$56 a filter and fixed costs of \$180,000 a year. If it cuts its price by 10%, with no change in these costs, how many filters must it sell to keep its operating income at the current level?

- 11,250 filters
  > This is the breakeven volume at the new price, \$180,000 ÷ \$16. Holding operating income at its current \$108,000 takes far more.
- 13,200 filters
  > This assumes volume must rise by the same 10% that the price falls. The cut takes \$8 out of a \$24 margin, a third of it, so volume must rise by half.
- 13,333 filters
  > This keeps total revenue the same, \$960,000 ÷ \$72. With variable costs unchanged per filter, the same revenue on more filters earns less margin, so income falls.
- [o] 18,000 filters
  > The current contribution margin is 12,000 × \$24 = \$288,000. At \$72, the margin is \$16 a filter, so Polar must sell \$288,000 ÷ \$16 = 18,000 filters.

The contribution margin falls from \$80 - \$56 = \$24 to \$72 - \$56 = \$16 a filter. To earn the same \$288,000 of total contribution margin, and so the same operating income of \$288,000 - \$180,000 = \$108,000, Polar must sell \$288,000 ÷ \$16 = 18,000 filters, 50% more than now. A 10% price cut pays only if it lifts volume by more than half.

```drawing
id: FIG-BAR-00715
# A 10% price cut takes a third of the margin
text: Bars to compare. At $80 a filter: $56 (variable cost) and $24 (margin). At $72 a filter: $56 (variable cost) and $16 (margin). So it takes 18,000 filters to earn what 12,000 earn now.
stack max=80 At $80 a filter
- gray 56 $56 ;; Variable cost
- green 24 $24 ;; Margin
stack max=80 At $72 a filter
- gray 56 $56 ;; Variable cost
- green 16 $16 ;; Margin
small So it takes 18,000 filters to earn what 12,000 earn now.
```

</MultipleChoice>

### Cash Breakeven {/* #cash-breakeven */}

<Picture name="cash" />

Breakeven as computed so far covers all fixed costs, including depreciation. A company worried about running short of cash, rather than about reporting a loss, may ask a narrower question: what volume covers the fixed costs it must pay in cash? Depreciation and amortization use no cash, so they drop out:

$$
\text{Cash Breakeven Units} = \frac{\text{Fixed Costs} - \text{Noncash Fixed Costs}}{\text{Contribution Margin per Unit}}
$$

**Example (Bear Co.):** The automated plant's fixed costs of \$570,000 include \$120,000 of depreciation, so its cash fixed costs are \$450,000. At the budgeted mix, the contribution margin is \$90 a cooler, so the cash breakeven point is \$450,000 ÷ \$90 = 5,000 coolers, against an accounting breakeven point of \$570,000 ÷ \$90 = 6,333. Between 5,000 and 6,333 coolers, the plant would report an operating loss but still bring in more cash than it pays out. Income taxes do not enter the calculation: below the accounting breakeven point there is no operating income to tax.

Cash breakeven measures liquidity, not profitability. A plant that only breaks even in cash is not earning back the \$600,000 Bear spent on the line, so cash breakeven is a floor for surviving a bad year, not a target.

```drawing
id: FIG-BAR-00051
# From 5,000 to 6,333 coolers, only the books show a loss
text: Three stretches of the automated plant's volume. Below 5,000 coolers, it does not cover the $450,000 of fixed costs that it pays in cash. From 5,000 to 6,333, it brings in more cash than it pays out but reports an operating loss, because of $120,000 of depreciation. Above 6,333, it covers all $570,000 of fixed costs and reports a profit.
svg h=236
<rect x="0" y="0" width="860" height="86" fill="var(--track)" /><rect x="872" y="0" width="300" height="86" fill="var(--tint)" /><rect x="1184" y="0" width="496" height="86" fill="var(--track)" />
<text x="866" y="136" text-anchor="middle" font-weight="500">5,000 coolers</text><text x="1178" y="136" text-anchor="middle" font-weight="500">6,333</text>
<text x="0" y="200" class="ax">Runs short of cash</text>
<text x="1022" y="200" text-anchor="middle" class="ax">Cash in, loss on paper</text><text x="1680" y="200" text-anchor="end" class="ax">Reports a profit</text>
[phone]
stack max=8000
- gray 5000 Below 5,000 ;; Runs short of cash
- green 1333 From 5,000 to 6,333 ;; Cash comes in, and the books show a loss
- dark 1667 Above 6,333 ;; Reports a profit
```

<MultipleChoice id="MCQ-BAR-00229">

Kodiak Partners sells a tent for \$60, and its variable costs are \$36 a tent. Its fixed costs of \$900,000 a year include \$300,000 of depreciation. Kodiak's income tax rate is 25%. What is Kodiak's cash breakeven point?

- 12,500 tents
  > This divides the \$300,000 of depreciation by the margin. Depreciation is the part of fixed costs to remove; cash breakeven covers the other \$600,000.
- [o] 25,000 tents
  > The cash fixed costs are \$900,000 - \$300,000 = \$600,000, and \$600,000 ÷ \$24 = 25,000 tents.
- 33,333 tents
  > This applies the 25% tax rate to the \$24 margin, dividing by \$18. At cash breakeven Kodiak has an operating loss, so it pays no income tax.
- 37,500 tents
  > This is the accounting breakeven point, \$900,000 ÷ \$24. It includes depreciation, which uses no cash.

The contribution margin is \$60 - \$36 = \$24 a tent. Depreciation uses no cash, so the cash fixed costs are \$600,000, and the cash breakeven point is \$600,000 ÷ \$24 = 25,000 tents. Between 25,000 and 37,500 tents, Kodiak would report an operating loss but still cover its cash costs. The tax rate does not matter, because there is no operating income to tax below 37,500 tents.

```drawing
id: FIG-BAR-00716
# A third of the fixed costs take no cash
text: A bar. Fixed costs: $900,000: $600,000 (paid in cash) and $300,000 (depreciation). At $24 a tent, 25,000 tents cover the cash.
stack max=900000 Fixed costs: $900,000
- green 600000 $600,000 ;; Paid in cash
- (hatch) 300000 $300,000 ;; Depreciation
small At $24 a tent, 25,000 tents cover the cash.
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Technique | Question it answers | Key output or formula |
|---|---|---|
| Cost-benefit analysis | Is the proposal worth what it costs? | NPV of incremental after-tax cash flows; benefit-cost ratio above 1 |
| Multi-product breakeven | How many units, at this mix, cover fixed costs? | Fixed costs ÷ weighted-average CM, or composite units |
| Target profit after tax | What volume earns the net income goal? | (Fixed costs + Target ÷ (1 - tax rate)) ÷ CM |
| Margin of safety and DOL | How much room for error, and how much does income swing? | DOL = CM ÷ Operating income = 1 ÷ Margin of safety % |
| Indifference point | At what volume do two cost structures tie? | Difference in fixed costs ÷ difference in CM per unit |

---

## Common Traps {/* #common-traps */}

:::caution[Common Traps]

- **Averaging contribution margins without weighting.** Multi-product breakeven uses the CM weighted by the sales mix, not a simple average of the products' margins or ratios.
- **Stopping at composite units.** 1,200 bundles is not the answer. Multiply by the bundle's contents to get 3,600 Standard and 2,400 Premium.
- **Forgetting to gross up an after-tax target.** Divide target net income by (1 - tax rate) before adding it to fixed costs.
- **Using gross margin for breakeven.** Breakeven uses contribution margin. Gross margin can include fixed manufacturing overhead under absorption costing.
- **Treating DOL as a constant.** It applies at one level of sales and rises sharply near breakeven.
- **Comparing undiscounted benefits with today's costs,** or treating depreciation as a cash cost.

:::

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-BAR-00016 */} **Grizzly Inc.** sells two products in a fixed ratio of 3 Trail units to 1 Summit unit. Trail sells for \$50 with a variable cost of \$30, and Summit sells for \$100 with a variable cost of \$55. Fixed costs are \$315,000, and the tax rate is 25%. (a) Compute breakeven in units of each product and in sales dollars. (b) How many units of each must Grizzly sell to earn net income of \$126,000? (c) If the mix became 1 to 1, would breakeven in total units rise or fall?

2. {/* #PRB-BAR-00017 */} **Sun Bear Co.** reports contribution margin of \$800,000 and operating income of \$200,000. What is its DOL, what operating income should it expect if sales rise 5%, and what is its margin of safety percentage?

3. {/* #PRB-BAR-00018 */} **Cub Entertainment** is considering a customer portal with an NPV of -\$37,908 over five years at 10% (annuity factor 3.7908). Management believes the portal will improve customer satisfaction in ways it cannot price. How large must the annual after-tax value of those benefits be to justify the portal?

4. {/* #PRB-BAR-00019 */} **Moon Bear Outdoors** can make a product on a manual line (fixed costs of \$200,000 a year and variable cost of \$30 a unit) or an automated line (fixed costs of \$320,000 and variable cost of \$22). The price is \$50. At what volume do the two lines earn the same operating income? Which line should it choose if it expects to sell 18,000 units, and what is each line's DOL at that volume?

:::tip[Answers]

1. (a) A bundle of 3 Trail and 1 Summit has contribution margin of 3 × \$20 + \$45 = \$105 and revenue of \$250. Breakeven is \$315,000 ÷ \$105 = **3,000 bundles: 9,000 Trail and 3,000 Summit**, and in dollars \$315,000 ÷ 42% = **\$750,000**. (b) Pre-tax income must be \$126,000 ÷ 0.75 = \$168,000, so Grizzly needs (\$315,000 + \$168,000) ÷ \$105 = **4,600 bundles: 13,800 Trail and 4,600 Summit**. Ignoring the tax would give 4,200 bundles and miss the goal. (c) It would **fall**, because the mix shifts toward Summit, the product with the higher margin. A 1-to-1 bundle has CM of \$65, so breakeven drops to 4,846 bundles, or about 9,692 units in total, from 12,000.

2. DOL = \$800,000 ÷ \$200,000 = **4.0**. A 5% rise in sales should raise operating income 20%, to **\$240,000** (fixed costs are \$600,000, and \$840,000 - \$600,000 = \$240,000). The margin of safety is 1 ÷ 4.0 = **25%**: sales can fall a quarter before Sun Bear breaks even.

3. \$37,908 ÷ 3.7908 = **\$10,000 a year after tax**. If management believes the satisfaction benefits are worth at least that for five years, the portal is justified.

4. The automated line's CM is \$28 a unit against \$20. The lines tie at \$120,000 ÷ \$8 = **15,000 units**, where each earns \$100,000. At 18,000 units the **automated line** earns more: \$184,000 against \$160,000. Its DOL is \$504,000 ÷ \$184,000 = **2.74**, against \$360,000 ÷ \$160,000 = **2.25**, and its breakeven is higher (11,429 units against 10,000), so it earns more at the expected volume but carries more risk if sales fall short.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00230">

Grizzly Inc. is considering a \$320,000 robotic welder with a four-year life and no salvage value, which it would depreciate straight-line. The welder would cut labor costs by \$140,000 a year and add \$30,000 a year of maintenance. Grizzly's accounting system would also allocate \$25,000 a year of existing plant overhead to the welder. Grizzly's income tax rate is 25%. What is the welder's payback period?

- 1.97 years
  > This adds back the full \$80,000 of depreciation to the after-tax savings. Depreciation is not a cash flow; it adds only the \$20,000 of tax it saves.
- 2.91 years
  > This ignores income taxes, using the \$110,000 of pre-tax net savings. The savings are taxed, and depreciation saves tax, so the annual cash flow is \$102,500.
- [o] 3.12 years
  > The annual cash flow is (\$140,000 - \$30,000) × 75% + \$80,000 × 25% = \$82,500 + \$20,000 = \$102,500, and \$320,000 ÷ \$102,500 = 3.12 years.
- 3.82 years
  > This charges the \$25,000 of allocated overhead against the welder. That overhead exists whether or not Grizzly buys the welder, so it is not an incremental cost.

Only incremental cash flows count. The labor savings and the added maintenance change with the decision; the allocated overhead does not. Depreciation is \$320,000 ÷ 4 = \$80,000 a year and enters only through the \$20,000 of tax it saves. The annual cash flow is \$82,500 + \$20,000 = \$102,500, so payback is \$320,000 ÷ \$102,500 = 3.12 years.

```drawing
id: FIG-BAR-00717
# The welder brings in $102,500 a year
text: A running total: Labor saved, $140,000; added maintenance, minus $30,000; tax on $110,000, minus $27,500; tax saved by depreciation, plus $20,000; cash each year, $102,500. $320,000 ÷ $102,500 = 3.12 years. The allocated overhead stays out.
bridge h=380 $
- (start) Labor // saved | 140000
- Added // maintenance | -30000
- Tax on // $110,000 | -27500
- Tax saved by // depreciation | +20000
- (total) Cash // each year | 102500
small $320,000 ÷ $102,500 = 3.12 years. The allocated overhead stays out.
[phone]
table | Amount
- Labor saved | $140,000
- Added maintenance | (30,000)
- Tax on $110,000 | (27,500)
- Tax saved by depreciation | 20,000
- (total) Cash each year | $102,500
small $320,000 ÷ $102,500 = 3.12 years. The allocated overhead stays out.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00231">

Panda Industries is evaluating a \$250,000 warehouse system that would produce after-tax benefits of \$60,000 in Year 1, \$110,000 in Year 2, and \$130,000 in Year 3, received at the end of each year, with nothing after that. Last year Panda spent \$12,000 on a feasibility study. Its required return is 10%. Present value factors at 10% are:

| Factor | 1 period | 2 periods | 3 periods |
|---|---:|---:|---:|
| Present value of \$1 | 0.909091 | 0.826446 | 0.751315 |
| Present value of an ordinary annuity of \$1 | 0.909091 | 1.735537 | 2.486852 |

What is the net present value of the system?

- [o] (\$6,875)
  > Each year's benefit is discounted with its own factor: \$54,545 + \$90,909 + \$97,671 = \$243,125, which is \$6,875 less than the \$250,000 cost.
- (\$1,315)
  > This discounts the average benefit of \$100,000 with the three-year annuity factor. The benefits are uneven, and the largest arrive last, so each year must be discounted separately.
- \$50,000
  > This adds the benefits without discounting them, \$300,000 - \$250,000. The \$250,000 is spent today, and the benefits arrive over three years.
- \$243,125
  > This is the present value of the benefits. The NPV subtracts the \$250,000 cost.

The present value of the benefits is \$60,000 × 0.909091 + \$110,000 × 0.826446 + \$130,000 × 0.751315 = \$54,545 + \$90,909 + \$97,671 = \$243,125. The NPV is \$243,125 - \$250,000 = (\$6,875), so the system does not earn Panda's 10% return; its benefit-cost ratio is just under 1 (0.97). The feasibility study is sunk and stays out.

```drawing
id: FIG-BAR-00718
# Three years of benefits fall just short of the cost
text: A bar. The benefits in today's dollars, against $250,000: $54,545 (Year 1), $90,909 (Year 2), $97,671 (Year 3) and $6,875 (short).
stack max=250000 The benefits in today's dollars, against $250,000
- gray 54545 $54,545 ;; Year 1
- dark 90909 $90,909 ;; Year 2
- green 97671 $97,671 ;; Year 3
- (hatch) 6875 $6,875 ;; Short
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00232">

Sun Bear Co. sells two backpacks in a constant mix of three Trail packs for every Summit pack. The Trail sells for \$100 and has a variable cost of \$70. The Summit sells for \$200 and has a variable cost of \$80. Fixed costs are \$840,000 a year. Sun Bear's budget calls for 15,000 Trail packs and 5,000 Summit packs. What is Sun Bear's budgeted margin of safety in sales dollars?

- [o] \$500,000
  > Budgeted sales are \$2,500,000 and contribution margin \$1,050,000, a 42% ratio, so breakeven sales are \$840,000 ÷ 42% = \$2,000,000 and the margin of safety is \$500,000.
- \$633,333
  > This uses the simple average of the two contribution margin ratios, (30% + 60%) ÷ 2 = 45%. The ratio must be weighted by the sales mix: the Trail is 60% of sales revenue.
- \$1,100,000
  > This uses the simple average contribution margin per pack, (\$30 + \$120) ÷ 2 = \$75, which puts breakeven at \$840,000 ÷ \$75 = 11,200 packs, or \$1,400,000 of sales at the budgeted mix. The mix has three Trail packs for each Summit, so the weighted margin is \$52.50 a pack.
- \$2,000,000
  > This is breakeven sales. The margin of safety is how far budgeted sales of \$2,500,000 exceed that amount.

Budgeted sales are 15,000 × \$100 + 5,000 × \$200 = \$2,500,000, and contribution margin is 15,000 × \$30 + 5,000 × \$120 = \$1,050,000, a weighted ratio of 42%. Breakeven sales are \$840,000 ÷ 42% = \$2,000,000 (4,000 bundles of three Trail packs and one Summit). The margin of safety is \$2,500,000 - \$2,000,000 = \$500,000, or 20% of budgeted sales.

```drawing
id: FIG-BAR-00719
# The last 1,000 bundles are the margin of safety
text: A bar. Budgeted: 5,000 bundles at $500 each: 4,000 (to break even) and 1,000 ($500,000 of safety). A bundle is three Trail packs and one Summit, with $210 of margin.
stack max=5000 Budgeted: 5,000 bundles at $500 each
- gray 4000 4,000 ;; To break even
- green 1000 1,000 ;; $500,000 of safety
small A bundle is three Trail packs and one Summit, with $210 of margin.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00233">

Polar Inc.'s budget shows sales of \$2,000,000 and breakeven sales of \$1,600,000. Its contribution margin ratio is 35%. If actual sales fall 8% short of the budget, with prices, cost structure, and sales mix unchanged, by what percentage will operating income fall below the budgeted amount?

- 1.6%
  > This multiplies the 8% drop by the 20% margin of safety. The degree of operating leverage is the reciprocal of the margin of safety percentage, 1 ÷ 20% = 5.0, so the drop is multiplied by 5.
- 8.0%
  > This assumes operating income moves in proportion to sales. Fixed costs make it move by more: a 20% margin of safety means a DOL of 5.0.
- 10.0%
  > This divides the 8% drop by the 80% share of budgeted sales needed to break even. The DOL is 1 divided by the margin of safety percentage, 20%, not by 80%.
- [o] 40.0%
  > The margin of safety is \$400,000 ÷ \$2,000,000 = 20%, so DOL is 1 ÷ 20% = 5.0, and an 8% drop in sales cuts operating income by 5.0 × 8% = 40%.

The margin of safety is \$2,000,000 - \$1,600,000 = \$400,000, or 20% of budgeted sales, so the degree of operating leverage is 1 ÷ 20% = 5.0. An 8% shortfall cuts operating income by 5.0 × 8% = 40%. To check: budgeted operating income is \$400,000 × 35% = \$140,000; at sales of \$1,840,000 it is \$240,000 × 35% = \$84,000, which is \$56,000, or 40%, lower.

```drawing
id: FIG-BAR-00720
# The shortfall takes 40% of what lies above breakeven
text: A bar. Budgeted sales: $2,000,000: $1,600,000 (breakeven: earns no income), $240,000 (kept) and $160,000 (lost).
stack max=2000000 Budgeted sales: $2,000,000
- gray 1600000 $1,600,000 ;; Breakeven: earns no income
- green 240000 $240,000 ;; Kept
- (hatch) 160000 $160,000 ;; Lost
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00234">

Grizzly Inc. can make a product that sells for \$60 on a manual line, with fixed costs of \$150,000 a year and variable costs of \$36 a unit, or on an automated line, with \$330,000 and \$24. The company expects to sell 12,000 units a year. At that volume, which line would earn more operating income, and which would have the higher degree of operating leverage, respectively?

- Automated; automated
  > The automated line does have the higher DOL, but 12,000 units is below the 15,000-unit indifference point, where the line with lower fixed costs earns more: \$138,000 against \$102,000.
- Automated; manual
  > This reverses both parts. Below the indifference point the manual line earns more, and the automated line's higher fixed costs give it the higher DOL.
- [o] Manual; automated
  > At 12,000 units, the manual line earns \$288,000 - \$150,000 = \$138,000 with a DOL of 2.09, and the automated line \$432,000 - \$330,000 = \$102,000 with a DOL of 4.24.
- Manual; manual
  > The manual line earns more, but its DOL is only 2.09. The automated line's higher fixed costs give it a DOL of 4.24.

The lines earn the same operating income at (\$330,000 - \$150,000) ÷ (\$36 - \$24) = 15,000 units. Below that volume the manual line, with lower fixed costs, earns more: \$138,000 against \$102,000 at 12,000 units. The automated line still has the higher operating leverage, \$432,000 ÷ \$102,000 = 4.24 against \$288,000 ÷ \$138,000 = 2.09, so its income would swing harder if volume moved.

```drawing
id: FIG-BAR-00721
# The manual line earns more, and the automated swings more
text: A table. Manual line, Operating income: $138,000; Leverage: 2.09. Automated line, Operating income: $102,000; Leverage: 4.24. The two earn the same at 15,000 units.
table At 12,000 units | Operating income | Leverage
- Manual line | __$138,000__ | 2.09
- Automated line | $102,000 | __4.24__
small The two earn the same at 15,000 units.
[phone]
table Line | Income | Leverage
- Manual | __$138,000__ | 2.09
- Automated | $102,000 | __4.24__
small At 12,000 units. The two earn the same at 15,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00235">

Moon Bear Outdoors computed the breakeven point for its tents with the standard cost-volume-profit formula. A cost study then found that its setup and inspection costs rise with the number of production batches and the number of tent styles it makes, not with the number of tents. Which of the following cost-volume-profit assumptions does the study call into question?

- The sales mix of the products stays constant
  > Nothing in the study concerns the mix of tents sold. It concerns what causes setup and inspection costs to rise.
- Units produced during the period equal units sold
  > The study says nothing about building or drawing down inventory. It concerns what drives the costs.
- The selling price is the same at every volume
  > The study is about costs, not prices. Nothing suggests that Moon Bear must cut prices to sell more tents.
- [o] Volume is the only driver of costs
  > Setup and inspection costs that follow batches and styles are driven by something other than units, so a formula that treats every cost as fixed or variable with volume misstates them.

Cost-volume-profit analysis assumes that costs split cleanly into fixed and variable and that volume is the only cost driver. Moon Bear's setup and inspection costs depend on how many batches and styles it runs, so a change in the number of tents does not move them as the formula assumes. When a fact pattern breaks an assumption, recompute rather than adjust the old answer.

```drawing
id: FIG-BAR-00722
# Setup costs are neither fixed nor tied to tents
text: Questions in order. Does the cost rise with each tent made? If yes: Variable, as the formula assumes. Does it stay the same whatever is made? If yes: Fixed, as the formula assumes. At the end: Driven by batches and styles.
fork
- Does the cost rise with each tent made? | Yes > Variable, as the formula assumes
- Does it stay the same whatever is made? | Yes > Fixed, as the formula assumes
- (end) Driven by batches and styles
```

</MultipleChoice>
