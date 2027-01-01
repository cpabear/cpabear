---
uid: bar-variance-analysis
description: "Static and flexible budgets, and the standard cost variances for materials, labor, and overhead. Free BAR chapter with practice questions."
---

# Variance Analysis

<Picture name="plan" />

A budget is a plan, and a variance is the gap between the plan and what happened. Variance analysis turns that gap into an explanation: how much came from selling fewer units, how much from paying more for materials, and how much from a crew that took longer than it should have. The explanation matters more than the number, because it tells managers where to look and who can fix the problem.

The BAR blueprint tests this in Area I, Group A, Topic 3, at the **Analysis** skill level. This chapter covers the cost side of the first of its two tasks: "Derive the appropriate variance analysis method to measure the key cost drivers by analyzing business scenarios." Analysis means you will be given a business scenario and asked not just to compute a variance, but to choose the one that answers the question and to say what it means.

The chapter starts with the framework that every variance fits into: the static budget, the flexible budget, and actual results. It then builds the standard cost variances for materials, labor, and overhead from one month at Panda Industries, reconciles them to the total, and shows how variances are closed at period-end and measured for batch-level costs. It ends with a summary of formulas and practice questions. [Mix, Yield, and Sales Variances](./mix-yield-and-sales-variances.md) continues from here: it splits the materials quantity variance into mix and yield, analyzes sales price, volume, and mix (the topic's second task), and then turns to interpreting variances and choosing the right one in four scenario cases. Cost behavior and CVP analysis are in [Managerial and Cost Accounting](./managerial-and-cost-accounting.md), and the costing systems that standard costs plug into are in [Job Order and Process Costing](./costing-methods.md) and [Activity-Based, Absorption, and Variable Costing](./activity-based-and-variable-costing.md). A related Analysis task, "Compare current period financial statement accounts to prior periods or budget and explain variances," applies the same thinking to whole financial statements and is covered in [Financial Statement Analysis](./financial-statement-analysis.md#comparing-actual-results-to-budget).

---

## The Variance Framework {/* #the-variance-framework */}

<Picture name="budget-blueprint-desk" />

Every variance compares an actual amount with a benchmark, and the skill lies in choosing the benchmark. A **static budget** is set for the volume planned at the start of the period. A **flexible budget** restates revenues and costs for the volume actually achieved, using the budgeted prices and cost behavior (see [Budgeting, Forecasting, and Projection](../business-analysis-prospective/budgeting-forecasting-and-projection.md#budget-approaches)). Comparing actual results with the static budget mixes two different things: the effect of selling a different number of units, and the effect of how well the entity priced and spent. The flexible budget pulls them apart:

- The **sales volume variance** (flexible budget minus static budget) asks whether the entity sold as many units as planned.
- The **flexible budget variance** (actual minus flexible budget) asks how well the entity priced and spent, given the units it actually sold. Standard cost variances break its cost portion down further.

A variance is **favorable (F)** if it makes operating income higher than the benchmark and **unfavorable (U)** if it makes operating income lower. More revenue is favorable; more cost is unfavorable.

<MultipleChoice id="MCQ-BAR-00127">

Cub Co.'s plant budgeted manufacturing costs for 10,000 units: variable costs of \$20 a unit and fixed costs of \$50,000. Demand was strong, and the plant made 12,000 units at a total cost of \$280,000. The plant manager's report compares that with the \$250,000 budget and shows costs \$30,000 over budget. What is the plant's flexible budget variance for manufacturing costs?

- [o] \$10,000 favorable
  > The flexible budget for 12,000 units is 12,000 × \$20 + \$50,000 = \$290,000, and actual costs of \$280,000 are \$10,000 less.
- \$20,000 favorable
  > This also flexes the fixed costs, raising them to \$60,000 for 12,000 units. Fixed costs stay at the budgeted \$50,000 whatever the volume.
- \$30,000 unfavorable
  > This is the static budget variance, which compares the cost of 12,000 units with a budget for 10,000. Part of the gap is just the cost of making 2,000 more units.
- \$40,000 unfavorable
  > This is the difference between the flexible budget and the static budget, the variable cost of the 2,000 extra units. It reflects volume, not how well the plant controlled costs.

The flexible budget restates the budget for the 12,000 units actually made: variable costs of 12,000 × \$20 = \$240,000 plus the fixed \$50,000, a total of \$290,000. Actual costs were \$280,000, so the flexible budget variance is \$10,000 favorable. The \$30,000 unfavorable static budget variance combines that with the \$40,000 of extra cost that 2,000 more units should have caused. Judged against the volume it actually produced, the plant spent less than it should have.

```drawing
id: FIG-BAR-00256
# The plant spent less than 12,000 units should cost
text: Bars to compare. Budget for 10,000 units: $200,000 (variable) and $50,000 (fixed). Budget for the 12,000 units made: $240,000 (variable) and $50,000 (fixed). Actual cost: $280,000 and $10,000 less.
stack max=290000 Budget for 10,000 units
- gray 200000 $200,000 ;; Variable
- dark 50000 $50,000 ;; Fixed
stack max=290000 Budget for the 12,000 units made
- gray 240000 $240,000 ;; Variable
- dark 50000 $50,000 ;; Fixed
stack max=290000 Actual cost
- green 280000 $280,000
- (hatch) 10000 __$10,000 less__
```

</MultipleChoice>

### Worked Example: Polar Inc. {/* #worked-example-polar-inc */}

**Polar Inc.** budgeted to sell 10,000 units at \$50, with variable costs of \$30 per unit and fixed costs of \$160,000. It actually sold 9,000 units at \$52 each, with variable costs of \$31 per unit and fixed costs of \$165,000.

| Item | Actual | Flexible Budget Variance | Flexible Budget (9,000 units) | Sales Volume Variance | Static Budget (10,000 units) |
|---|---:|---:|---:|---:|---:|
| Revenue | \$468,000 | \$18,000 F | \$450,000 | \$50,000 U | \$500,000 |
| Variable costs | \$279,000 | \$9,000 U | \$270,000 | \$30,000 F | \$300,000 |
| Contribution margin | \$189,000 | \$9,000 F | \$180,000 | \$20,000 U | \$200,000 |
| Fixed costs | \$165,000 | \$5,000 U | \$160,000 | \$0 | \$160,000 |
| **Operating income** | **\$24,000** | **\$4,000 F** | **\$20,000** | **\$20,000 U** | **\$40,000** |

Polar missed its static budget by \$16,000, and the flexible budget shows why. Selling 1,000 fewer units than planned cost \$20,000 of contribution margin (1,000 × \$20). Given the units it did sell, Polar did \$4,000 better than the flexible budget: the \$2 higher price added \$18,000, which more than covered \$9,000 of extra variable cost and \$5,000 of extra fixed cost. Compared with the static budget, variable costs look \$21,000 favorable, but only because Polar made fewer units. Against the flexible budget they ran \$9,000 over, and the materials, labor, and variable overhead variances described below would show where.

```drawing
id: FIG-BAR-00030
# Lower volume cost Polar more than anything else
text: Polar Inc.'s operating income, from the static budget of $40,000 to the actual $24,000. Lower volume takes off $20,000. The higher price adds $18,000. Variable costs take off $9,000 and fixed costs $5,000.
slide: bar/3.1/walk
bridge h=420 $
- (start) Static budget | 40000
- Volume | -20000
- Price | +18000
- Variable costs | -9000
- Fixed costs | -5000
- (total) Actual | 24000
[phone]
table Operating income | Amount
- Static budget | $40,000
- Lower volume | -$20,000
- Higher price | $18,000
- Variable costs | -$9,000
- Fixed costs | -$5,000
- (total) Actual | $24,000
```

<MultipleChoice id="MCQ-BAR-00128">

Sun Bear Co. budgeted to sell 20,000 units at \$25 each, with variable costs of \$15 per unit and fixed costs of \$120,000. It actually sold 22,000 units at \$24 each, with variable costs of \$15.50 per unit and fixed costs of \$125,000. What is Sun Bear's flexible budget variance for operating income?

- \$18,000 unfavorable
  > This is the static budget variance: actual operating income of \$62,000 against the static budget of \$80,000. It mixes the effect of selling 2,000 extra units with the effect of prices and costs.
- \$20,000 favorable
  > This is the sales volume variance: 2,000 extra units × \$10 of budgeted contribution margin. It compares the flexible budget with the static budget, not actual results with the flexible budget.
- \$33,000 unfavorable
  > This includes the \$22,000 price variance and the \$11,000 variable cost variance but leaves out the \$5,000 by which fixed costs exceeded the budget.
- [o] \$38,000 unfavorable
  > The flexible budget for 22,000 units earns \$100,000 (22,000 × \$10 - \$120,000), and actual operating income is \$62,000 (22,000 × \$8.50 - \$125,000).

The flexible budget restates the plan for the 22,000 units actually sold: contribution margin of 22,000 × (\$25 - \$15) = \$220,000, less \$120,000 of fixed costs, gives \$100,000. Actual operating income is 22,000 × (\$24 - \$15.50) - \$125,000 = \$62,000. The flexible budget variance is \$38,000 unfavorable: \$22,000 from the lower price (22,000 × \$1), \$11,000 from the higher variable cost (22,000 × \$0.50), and \$5,000 from fixed costs. The \$20,000 favorable sales volume variance offsets part of it, for a static budget variance of \$18,000 unfavorable.

```drawing
id: FIG-BAR-00257
# At 22,000 units, three things took $38,000 off income
text: A running total: Flexible budget, $100,000; price, $1 lower, minus $22,000; variable cost, $0.50 higher, minus $11,000; fixed costs, minus $5,000; actual, $62,000.
bridge h=360 $
- (start) Flexible // budget | 100000
- Price, // $1 lower | -22000
- Variable cost, // $0.50 higher | -11000
- Fixed costs | -5000
- (total) Actual | 62000
[phone]
table | Amount
- Flexible budget | $100,000
- Price, $1 lower | (22,000)
- Variable cost, $0.50 higher | (11,000)
- Fixed costs | (5,000)
- (total) Actual | $62,000
```

</MultipleChoice>

### The Variance Map {/* #the-variance-map */}

<Picture name="signpost" />

Every variance in this chapter and in [Mix, Yield, and Sales Variances](./mix-yield-and-sales-variances.md) is a branch of the static budget variance. Read the map from left to right as a series of questions. Did operating income miss the plan because of volume, or because of performance at the volume achieved? If volume, was it the total number of units or the mix? If performance, was it the prices charged, the prices paid for inputs, or the quantity of inputs used?

```mermaid
%% FIG-BAR-00031
flowchart LR
  S[Static budget<br/>variance] --> V[Sales volume<br/>variance]
  S --> FB[Flexible budget<br/>variance]
  V --> Q[Sales quantity<br/>variance]
  V --> MX[Sales mix<br/>variance]
  FB --> SP[Sales price<br/>variance]
  FB --> C[Cost<br/>variances]
  C --> PR[Price, rate, and<br/>spending variances]
  C --> QE[Quantity and<br/>efficiency variances]
  QE --> MY[Materials mix<br/>and yield variances]
```

One variance is missing from the map on purpose: the fixed overhead **production volume variance**. A flexible budget holds fixed costs at the budgeted amount whatever the volume, so fixed costs never create a volume effect in the flexible budget. The production volume variance arises only when a standard costing system applies fixed overhead to each unit, as the overhead section below explains.

<MultipleChoice id="MCQ-BAR-00129">

Grizzly Inc. applies fixed manufacturing overhead at a standard rate based on 10,000 units a month. In April, it made 9,000 units, its actual fixed overhead equaled the budget, and \$12,000 of fixed overhead was underapplied. Which of the following variances is the \$12,000?

- Fixed overhead spending variance
  > The spending variance compares actual fixed overhead with the budget. They were equal, so it is zero.
- Sales volume variance
  > The sales volume variance compares the flexible budget with the static budget, and both hold fixed costs at the budgeted amount. It measures the contribution margin lost on units not sold, not fixed overhead left unapplied.
- Variable overhead efficiency variance
  > This variance concerns variable overhead and the inputs used to make the output. Fixed overhead is a lump sum that no input quantity drives.
- [o] Production volume variance
  > Grizzly applied fixed overhead to 9,000 units but budgeted it for 10,000, so 1,000 units' worth went unapplied. That is the production volume variance, \$12,000 unfavorable.

Because actual fixed overhead equaled the budget, the whole underapplied balance comes from volume. The rate is \$12 a unit (\$12,000 ÷ 1,000 units), so the budget is \$120,000 for 10,000 units, and the 9,000 units made absorbed only \$108,000. The \$12,000 production volume variance is the cost of capacity left unused. It exists only because standard costing applies fixed overhead per unit; the flexible budget, which holds fixed costs constant, has no equivalent.

```drawing
id: FIG-BAR-00258
# The 1,000 units not made leave $12,000 unabsorbed
text: Bars to compare. Fixed overhead, budgeted and actual: $120,000 (10,000 units at $12). Applied to April's output: $108,000 (9,000 units at $12) and $12,000 (volume).
stack max=120000 Fixed overhead, budgeted and actual
- gray 120000 $120,000 ;; 10,000 units at $12
stack max=120000 Applied to April's output
- green 108000 $108,000 ;; 9,000 units at $12
- (hatch) 12000 $12,000 ;; Volume
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00130">

In Year 2, Panda Industries sold its budgeted total number of crates at budgeted prices and costs, but more of them than planned were the model with the lower contribution margin. Which variance measures this effect, and which broader variance is it part of, respectively?

- Sales quantity variance; sales volume variance
  > The sales quantity variance measures selling more or fewer units in total at the budgeted mix. Panda's total units were on budget, so its quantity variance is zero.
- Sales mix variance; flexible budget variance
  > The flexible budget variance measures performance at the volume achieved: the prices charged and the costs incurred. The mix of units sold is a volume effect.
- Materials mix variance; materials quantity variance
  > The materials mix variance concerns the proportions of inputs used in production, not the proportions of products sold.
- [o] Sales mix variance; sales volume variance
  > Selling a different proportion of products than planned is the sales mix variance, which together with the sales quantity variance makes up the sales volume variance.

The variance map splits the static budget variance into the sales volume variance and the flexible budget variance. The sales volume variance splits again into the sales quantity variance (total units) and the sales mix variance (proportions). Panda sold the budgeted number of crates, so its quantity variance is zero and its whole volume variance is mix, unfavorable because the mix shifted toward the lower-margin model. Materials mix variances sit on the cost side of the map, under the quantity and efficiency variances.

```drawing
id: FIG-BAR-00259
# The same number of crates, but fewer of the better ones
text: The static budget variance splits into the flexible budget variance, which is zero here because prices and costs were as budgeted, and the sales volume variance. The sales volume variance splits into the sales quantity variance, zero because total crates were as budgeted, and the sales mix variance, where the whole effect is.
tree
- Static budget variance
  - Flexible budget variance ;; Zero: prices and costs as planned
  - Sales volume variance
    - Sales quantity variance ;; Zero: total crates as planned
    - __Sales mix variance__ ;; More of the lower-margin model
[phone]
table What changed | Variance
- Prices and costs | Zero
- Total crates | Zero
- Mix of the crates | __Unfavorable__
small The last two make up the sales volume variance.
```

</MultipleChoice>

### Step Costs in the Flexible Budget {/* #step-costs-in-the-flexible-budget */}

A flexible budget is only as good as its cost formula, and a formula of a fixed amount plus a rate per unit holds only within the **relevant range**, the band of activity over which fixed costs stay fixed and the variable rate stays the same. Many costs that are fixed within that range are **step costs**: a supervisor, a leased machine, or a second shift has to be added once volume passes a certain point. When actual volume crosses a step, the flexible budget must include the step that volume requires. Otherwise the flexible budget variance charges the manager for a cost that the plan itself would have called for at that volume.

Suppose Sun Bear Co.'s packing department budgets variable costs of \$4 a carton and supervision of \$12,000 a month for up to 10,000 cartons, rising to \$18,000 for 10,001 to 15,000 cartons because a second supervisor is needed. The static budget was 9,000 cartons: 9,000 × \$4 + \$12,000 = \$48,000. The department packed 11,000 cartons at a cost of \$63,000. Flexing only the variable costs gives 11,000 × \$4 + \$12,000 = \$56,000 and an apparent overrun of \$7,000. The correct flexible budget includes the second supervisor, 11,000 × \$4 + \$18,000 = \$62,000, so the flexible budget variance is only \$1,000 unfavorable. The extra \$6,000 of supervision is a result of the higher volume, so it belongs in the difference between the flexible and static budgets, not in the flexible budget variance.

```drawing
id: FIG-BAR-00032
# At 11,000 cartons, the budget has a second supervisor
text: Sun Bear Co.'s flexible budget for its packing department. It rises $4 a carton, and jumps by $6,000 past 10,000 cartons, where a second supervisor is needed. At 11,000 cartons it allows $62,000. The actual cost of $63,000 is only $1,000 over.
chart h=500 x=8000..12000 y=40000..70000:10000 $ xt="8000 8, 9000 9, 10000 10, 11000 11, 12000 12"
- line gray 10000,52000 12000,60000 dash=1 at=10900,51500 ;; Without the step
- line dark 8000,44000 10000,52000 10000,58000 12000,66000 at=8150,55500 ;; Flexible budget
- dot green 11000,63000 at=10450,67000 ;; Actual: $63,000
small Cost, by thousands of cartons. The scale starts at $40,000.
[phone]
chart h=560 x=8000..12000 y=40000..70000:10000 $ xt="8000 8, 10000 10, 12000 12"
- line gray 10000,52000 12000,60000 dash=1
- line dark 8000,44000 10000,52000 10000,58000 12000,66000 at=8150,56500 ;; Budget
- dot green 11000,63000 at=8900,67000 ;; Actual: $63,000
small Cost, by thousands of cartons. The dashed line leaves out the step.
```

<MultipleChoice id="MCQ-BAR-00131">

Polar Inc.'s warehouse budgets variable costs of \$3 per order shipped. It leases forklifts for \$20,000 a month, enough for up to 8,000 orders; above 8,000 orders it must lease more, and the monthly lease cost rises to \$26,000 for up to 12,000 orders. The static budget for June assumed 7,500 orders. In June the warehouse shipped 9,000 orders, and its actual costs were \$54,500. What is the warehouse's flexible budget variance for June?

- [o] \$1,500 unfavorable
  > The flexible budget for 9,000 orders is 9,000 × \$3 + \$26,000 = \$53,000, including the extra forklifts that volume above 8,000 orders requires. Actual costs exceeded it by \$1,500.
- \$3,500 unfavorable
  > This flexes the \$20,000 lease in proportion to volume, as if it were a variable cost (\$20,000 × 9,000 ÷ 7,500 = \$24,000). The lease is a step cost: \$26,000 at 9,000 orders.
- \$7,500 unfavorable
  > This flexes only the variable costs and keeps the lease at \$20,000. At 9,000 orders the warehouse needs the larger \$26,000 lease, so the flexible budget must include it.
- \$12,000 unfavorable
  > This is the static budget variance, which compares actual costs for 9,000 orders with a budget of \$42,500 for 7,500 orders.

A flexible budget restates the budget for the volume actually achieved, and for a step cost that means the step the actual volume requires. At 9,000 orders, variable costs are 9,000 × \$3 = \$27,000 and the forklift lease is \$26,000, a flexible budget of \$53,000. Actual costs of \$54,500 exceed it by \$1,500. The other \$10,500 of the \$12,000 static budget variance is the cost of the extra 1,500 orders, \$4,500 of variable cost and \$6,000 for the added forklifts, which the warehouse's spending did not cause.

```drawing
id: FIG-BAR-00260
# Past 8,000 orders, the budget needs the larger lease
text: Bars to compare. Static budget, 7,500 orders: $22,500 (orders at $3) and $20,000 (forklifts). Flexible budget, 9,000 orders: $27,000 (orders at $3) and $26,000 (forklifts). Actual costs: $53,000 (as the flexible budget allows) and $1,500 (over).
stack max=54500 Static budget, 7,500 orders
- gray 22500 $22,500 ;; Orders at $3
- dark 20000 $20,000 ;; Forklifts
stack max=54500 Flexible budget, 9,000 orders
- gray 27000 $27,000 ;; Orders at $3
- dark 26000 $26,000 ;; Forklifts
stack max=54500 Actual costs
- gray 53000 $53,000 ;; As the flexible budget allows
- green 1500 $1,500 ;; Over
```

</MultipleChoice>

---

## Standard Costs {/* #standard-costs */}

<Picture name="price-list" />

A **standard cost** is a predetermined cost for one unit of output: how much of each input it should use, and what each input should cost. Comparing actual costs with the standard costs allowed for the actual output produces **variances**, which point management to the cost drivers that need attention. Standards are usually set at **attainable** (practical) levels that allow for normal waste, breaks, and machine downtime, rather than **ideal** levels that only perfect conditions could achieve. Ideal standards produce unfavorable variances every period, and managers soon learn to ignore them.

Each input cost splits into a **price effect** (paying more or less per unit of input than standard) and a **quantity effect** (using more or less input than standard for the output achieved). In every cost variance formula below, a positive result is **unfavorable** (actual exceeded standard) and a negative result is **favorable**.

<MultipleChoice id="MCQ-BAR-00132">

Grizzly Inc. sets its direct labor standards at ideal levels, which assume no breaks, machine downtime, or waste. Its competitors use attainable standards. Which of the following results is most likely at Grizzly?

- Favorable variances that overstate how well the crews perform
  > Ideal standards are harder to meet than attainable ones, so they push variances toward unfavorable, not favorable.
- Small variances that are easy to explain at each month-end
  > Ideal standards allow nothing for normal breaks and downtime, so the variances are large every period.
- Standards that match actual costs under normal conditions
  > That describes attainable standards, which allow for normal waste, breaks, and machine downtime.
- [o] Persistent unfavorable variances that managers stop heeding
  > Only perfect conditions could meet an ideal standard, so variances are unfavorable every period, and managers soon learn to ignore them.

Attainable (practical) standards allow for normal waste, breaks, and machine downtime, so a variance signals something out of the ordinary. Ideal standards assume perfect conditions, so normal operations produce unfavorable variances every month. Because the variances are always there, managers stop treating them as signals, which defeats their purpose. That is why most companies set standards at attainable levels.

```drawing
id: FIG-BAR-00261
# A variance that is always there says nothing
text: A table. Allows for normal waste, Ideal standard: No; Attainable standard: Yes. A normal month shows, Ideal standard: An unfavorable variance; Attainable standard: Little or none. So a variance means, Ideal standard: Nothing new; Attainable standard: Something is wrong.
table | Ideal standard | Attainable standard
- Allows for normal waste | No | Yes
- A normal month shows | An unfavorable variance | Little or none
- So a variance means | __Nothing new__ | Something is wrong
[phone]
table Standard | Ideal | Attainable
- Normal waste | Not allowed | Allowed
- Normal month | Unfavorable | Little or none
- A variance means | __Nothing new__ | Trouble
```

</MultipleChoice>

### The Standard Cost Card: Panda Industries {/* #the-standard-cost-card-panda-industries */}

**Panda Industries** makes bamboo storage crates. Its standard cost card for one crate is:

| Input | Standard quantity | Standard price | Standard cost |
|---|---:|---:|---:|
| Direct materials | 3 lbs | \$5.00 per lb | \$15.00 |
| Direct labor | 0.5 hours | \$18.00 per hour | \$9.00 |
| Variable overhead | 0.5 labor hours | \$8.00 per hour | \$4.00 |
| Fixed overhead | 0.5 labor hours | \$30.00 per hour | \$15.00 |
| **Total** | | | **\$43.00** |

<Picture name="hourjar" />

Overhead is applied on direct labor hours. The fixed overhead rate comes from the budget: \$33,000 of fixed overhead a month divided by a **denominator level** of 1,100 direct labor hours (the hours needed for 2,200 crates, the planned monthly production), or \$30 per hour.

In March, Panda made 2,000 crates. Its actual results were:

- It purchased 6,500 lbs of material at \$5.20 per lb (\$33,800) and used 6,300 lbs.
- It worked 1,050 direct labor hours at \$17.50 per hour (\$18,375).
- It incurred \$8,820 of variable overhead and \$34,000 of fixed overhead.

The standard cost of 2,000 crates is 2,000 × \$43 = \$86,000. Each quantity variance compares actual inputs with the **standard quantity allowed for the actual output**: 6,000 lbs of material (2,000 × 3) and 1,000 labor hours (2,000 × 0.5). That is the flexible budget idea applied to inputs: Panda is judged against what 2,000 crates should have used, not against the 2,200 it planned to make.

<MultipleChoice id="MCQ-BAR-00133">

Cub Co.'s standard cost card allows 2 pounds of material at \$6.00 a pound and 1.5 direct labor hours at \$20.00 an hour for each unit. Cub planned to make 4,000 units in June but made 3,600. It used 7,500 pounds of material that cost \$6.20 a pound and worked 5,600 hours at \$21.00 an hour. What total standard cost of direct materials and direct labor is allowed for June's output?

- [o] \$151,200
  > The 3,600 units made allow 7,200 pounds × \$6.00 = \$43,200 of materials and 5,400 hours × \$20.00 = \$108,000 of labor.
- \$157,000
  > This prices the actual inputs at standard (7,500 × \$6.00 + 5,600 × \$20.00). That amount is the benchmark for the price and rate variances, not the cost the output should have taken.
- \$164,100
  > This is the actual cost of the inputs (7,500 × \$6.20 + 5,600 × \$21.00). The standard allowed is what the inputs should have cost for the output achieved.
- \$168,000
  > This is the standard cost of the 4,000 units planned, a static budget figure. Variances compare actual cost with the standard allowed for the 3,600 units actually made.

The standard cost allowed is the standard quantity for the actual output at standard prices: each unit allows \$12.00 of materials and \$30.00 of labor, so 3,600 units allow 3,600 × \$42.00 = \$151,200. Actual cost was \$164,100, so the materials and labor variances total \$12,900 unfavorable: a price variance of \$1,500 U and a quantity variance of \$1,800 U for materials, and a rate variance of \$5,600 U and an efficiency variance of \$4,000 U for labor.

```drawing
id: FIG-BAR-00262
# The standard cost follows the 3,600 units made
text: A table. Materials, 2 pounds at $6.00, One unit: $12.00; 3,600 units: $43,200. Labor, 1.5 hours at $20.00, One unit: 30.00; 3,600 units: 108,000. Cost allowed, One unit: $42.00; 3,600 units: $151,200.
table Standard | One unit | 3,600 units
- Materials, 2 pounds at $6.00 | $12.00 | $43,200
- Labor, 1.5 hours at $20.00 | 30.00 | 108,000
- (total) Cost allowed | $42.00 | $151,200
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00134">

Moon Bear Outdoors' standard cost card for a camp chair allows 2 pounds of material at \$4.00 a pound and 0.4 direct labor hours at \$20.00 an hour. It applies variable overhead at \$6.00 per direct labor hour, and it applies fixed overhead on direct labor hours using a monthly budget of \$48,000 and a denominator level of 2,000 hours (5,000 chairs). In March, Moon Bear made 4,500 chairs. What is the standard cost of one chair?

- \$18.40
  > This leaves out fixed overhead. The standard cost card also carries fixed overhead of 0.4 hours × \$24 = \$9.60 per chair.
- [o] \$28.00
  > Material of \$8.00, labor of \$8.00, variable overhead of \$2.40 (0.4 × \$6), and fixed overhead of \$9.60 (0.4 × \$24) total \$28.00.
- \$29.07
  > This sets the fixed overhead rate from the 1,800 hours that March's 4,500 chairs allow (\$48,000 ÷ 1,800). The rate comes from the denominator level of 2,000 hours, set before the month began.
- \$46.00
  > This adds the overhead rates of \$6 and \$24 as if they were per chair. They are per labor hour, and each chair uses 0.4 hours.

The fixed overhead rate is \$48,000 ÷ 2,000 hours = \$24 per direct labor hour. The standard cost of a chair is material of 2 × \$4.00 = \$8.00, labor of 0.4 × \$20.00 = \$8.00, variable overhead of 0.4 × \$6.00 = \$2.40, and fixed overhead of 0.4 × \$24.00 = \$9.60, a total of \$28.00. March's output does not change the standard. It determines the standard cost allowed (4,500 × \$28.00 = \$126,000) and the production volume variance, (2,000 - 1,800) × \$24 = \$4,800 unfavorable.

```drawing
id: FIG-BAR-00263
# What goes into one chair at standard: $28.00
text: A bar. One chair, with 0.4 hours of labor: $8.00 (material), $8.00 (labor), $2.40 and $9.60 (fixed overhead, at $24 an hour). The $2.40 is variable overhead, at $6 an hour.
stack max=28 One chair, with 0.4 hours of labor
- gray 8 $8.00 ;; Material
- gray 8 $8.00 ;; Labor
- dark 2.4 $2.40
- green 9.6 $9.60 ;; Fixed overhead, at $24 an hour
small The $2.40 is variable overhead, at $6 an hour.
```

</MultipleChoice>

#### Output Measured in Equivalent Units {/* #output-measured-in-equivalent-units */}

<Picture name="bamboo-saw" />

The standard quantity allowed depends on the output of the period, and when a department has work in process at the start or end of the month, that output is not simply the units completed. A department that uses process costing measures it in **equivalent units of work done this period**, the figure the FIFO method uses, and the count can differ by input: materials are often added at the start of the process, while conversion (labor and overhead) happens evenly throughout. Work done on the beginning inventory in an earlier month does not count, because that month's variances already covered it.

Suppose Panda Industries' assembly department adds all materials at the start and converts evenly. In April it began with 400 crates, 40% converted, completed 2,000 crates, and ended with 300 crates, 50% converted. The work done in April was:

| Work | Materials | Conversion |
|---|---:|---:|
| Finish the 400 crates in beginning inventory | 0 | 240 |
| Start and complete 1,600 crates | 1,600 | 1,600 |
| Start the 300 crates in ending inventory | 300 | 150 |
| **Equivalent units of work done in April** | **1,900** | **1,990** |

At 0.5 labor hours per crate, April's output allows 1,990 × 0.5 = 995 standard hours, not the 1,000 hours that 2,000 completed crates would suggest, and at 3 pounds per crate it allows 1,900 × 3 = 5,700 pounds of material. Using units completed would credit or charge the department for work done in another month.

<MultipleChoice id="MCQ-BAR-00135">

Sun Bear Co.'s assembly department adds all materials at the start of the process and adds conversion costs evenly. Its standard allows 2 direct labor hours per unit at \$20 an hour. In May the department began with 500 units in process, 60% converted, started 4,000 units, completed 3,800 units, and ended with 700 units in process, 30% converted. Employees worked 7,700 hours. What was the department's labor efficiency variance for May?

- \$2,000 unfavorable
  > This allows hours for the 3,800 units completed (7,600 hours). Part of their conversion was done in April, and the 700 units still in process received work in May, so output is measured in equivalent units of work done in May.
- [o] \$5,600 unfavorable
  > May's work was 200 equivalent units to finish beginning inventory, 3,300 units started and completed, and 210 for ending inventory, 3,710 in all, which allow 7,420 hours. The 280 extra hours × \$20 = \$5,600.
- \$6,000 favorable
  > This allows hours for all 4,000 units started, as if they had all been completed. The 700 units in ending inventory are only 30% converted.
- \$6,400 favorable
  > This uses weighted-average equivalent units of 4,010, which include the conversion done on beginning inventory in April. Standard hours allowed cover only the work done this month.

Standard hours allowed are based on the equivalent units of conversion work done in May. Finishing the 500 units in beginning inventory took 500 × 40% = 200 equivalent units, 3,800 - 500 = 3,300 units were started and completed, and the 700 units in ending inventory are 30% converted, 210 equivalent units. The total, 3,710, allows 3,710 × 2 = 7,420 hours. The department worked 7,700, so the labor efficiency variance is (7,700 - 7,420) × \$20 = \$5,600 unfavorable.

```drawing
id: FIG-BAR-00264
# Count only the conversion work done in May
text: A table. In process on May 1, Count: 500; Done in May: 40%; Equivalent units: 200. Started and completed, Count: 3,300; Done in May: 100%; Equivalent units: 3,300. In process on May 31, Count: 700; Done in May: 30%; Equivalent units: 210. Work done, Equivalent units: 3,710. At 2 hours each, they allow 7,420 hours. Workers took 7,700.
table Units | Count | Done in May | Equivalent units
- In process on May 1 | 500 | 40% | 200
- Started and completed | 3,300 | 100% | 3,300
- In process on May 31 | 700 | 30% | 210
- (total) Work done | | | 3,710
small At 2 hours each, they allow 7,420 hours. Workers took 7,700.
[phone]
table Units | Done in May | Equivalent
- First 500 | 40% | 200
- Next 3,300 | 100% | 3,300
- Last 700 | 30% | 210
- (total) Work done | | 3,710
small At 2 hours each, they allow 7,420 hours. Workers took 7,700.
```

</MultipleChoice>

### Direct Materials Variances {/* #direct-materials-variances */}

$$
\text{Materials Price Variance (MPV)} = \text{AQ} \times (\text{AP} - \text{SP})
$$

$$
\text{Materials Quantity Variance (MQV)} = (\text{AQ Used} - \text{SQ Allowed}) \times \text{SP}
$$

AQ is the actual quantity, AP the actual price, SP the standard price, and SQ the standard quantity allowed for the actual output. Panda's quantity variance is (6,300 - 6,000) × \$5.00 = **\$1,500 U**: it used 300 lbs more than 2,000 crates should need. Because the quantity variance is priced at standard, a change in the market price of bamboo cannot leak into it.

The price variance depends on **when** it is measured, and the AQ in its formula changes with that choice.

**At purchase**, the price variance uses the quantity purchased: 6,500 × (\$5.20 - \$5.00) = **\$1,300 U**. It is recorded when the materials are bought, and Raw Materials is carried at standard cost:

```journal
Materials purchased
Dr. Raw Materials[a] 32,500
Dr. Materials Price Variance[var] 1,300
Cr. Accounts Payable[l] 33,800
```

```journal
Materials used
Dr. Work in Process[a] 30,000
Dr. Materials Quantity Variance[var] 1,500
Cr. Raw Materials[a] 31,500
```

**At use**, the price variance uses the quantity used: 6,300 × (\$5.20 - \$5.00) = **\$1,260 U**.

<Picture name="bamboo-truck" />

The choice matters for two reasons. Measuring at purchase is the more common method and the better control, because it reports the variance when the purchasing manager acts, not weeks later when production happens to draw the materials, and it lets all raw materials be carried at standard. Measuring at use matches the variance to production, so the materials variances add up exactly to the difference between the actual cost of materials used and their standard cost. The \$40 difference between the two is the price variance on the 200 lbs still in the storeroom (200 × \$0.20). When purchases equal usage, the two methods give the same answer. Exam questions often give both quantities, so read whether the price variance is to be measured at purchase or at use.

```drawing
id: FIG-BAR-00033
# The price variance depends on when it is measured
text: Panda Industries' bamboo in pounds. It bought 6,500 pounds, on which the price variance is $1,300. It used 6,300, on which the price variance would be $1,260. The standard allowed 6,000, so the quantity variance is $1,500, for 300 pounds.
svg h=486
<picture name="delivery-truck" x="250" y="180" width="180" height="180" /><picture name="factory" x="840" y="180" width="180" height="180" /><picture name="checklist" x="1430" y="180" width="180" height="180" />
<trail y="240" stops="250, 840, 1430" />
<text x="250" y="328" text-anchor="middle" font-weight="500">Bought: 6,500 pounds</text><text class="ax" text-anchor="middle"><tspan x="250" y="390">$1,300 price variance,</tspan><tspan x="250" dy="44">measured at purchase</tspan></text>
<text x="840" y="328" text-anchor="middle" font-weight="500">Used: 6,300 pounds</text><text class="ax" text-anchor="middle"><tspan x="840" y="390">$1,260 price variance,</tspan><tspan x="840" dy="44">measured at use</tspan></text>
<text x="1430" y="328" text-anchor="middle" font-weight="500">Allowed: 6,000 pounds</text><text class="ax" text-anchor="middle"><tspan x="1430" y="390">$1,500 quantity variance,</tspan><tspan x="1430" dy="44">either way</tspan></text>
[phone]
svg h=580 w=760
<picture name="delivery-truck" x="70" y="130" width="130" height="130" /><text x="158" y="42" font-weight="500">Bought: 6,500 pounds</text><text class="ax" x="158" y="88">$1,300 price variance,</text><text class="ax" x="158" y="130">measured at purchase</text>
<picture name="factory" x="70" y="340" width="130" height="130" /><text x="158" y="252" font-weight="500">Used: 6,300 pounds</text><text class="ax" x="158" y="298">$1,260 price variance,</text><text class="ax" x="158" y="340">measured at use</text>
<picture name="checklist" x="70" y="550" width="130" height="130" /><text x="158" y="462" font-weight="500">Allowed: 6,000 pounds</text><text class="ax" x="158" y="508">$1,500 quantity variance,</text><text class="ax" x="158" y="550">either way</text>
```

<MultipleChoice id="MCQ-BAR-00136">

Bear Co.'s standard cost card allows 4 pounds of material per unit at \$6.00 per pound. In June, Bear bought 50,000 pounds of material for \$315,000 and used 46,000 pounds to make 11,000 units. Bear records the materials price variance when it buys materials. What are the materials price variance and the materials quantity variance for June, respectively?

- \$13,800 U; \$12,000 U
  > This measures the price variance on the 46,000 pounds used. Bear records it at purchase, so it applies to all 50,000 pounds bought.
- [o] \$15,000 U; \$12,000 U
  > The actual price is \$6.30 (\$315,000 ÷ 50,000), so the price variance is 50,000 × \$0.30. The quantity variance is (46,000 - 44,000) × \$6.00.
- \$15,000 U; \$12,600 U
  > This prices the 2,000 extra pounds at the actual \$6.30. The quantity variance uses the standard price, so that the price difference is counted only once, in the price variance.
- \$15,000 U; \$36,000 U
  > This compares the 50,000 pounds purchased, rather than the 46,000 used, with the 44,000 allowed. Material still in the storeroom has not been used inefficiently.

The standard quantity allowed for 11,000 units is 44,000 pounds. The price variance at purchase is 50,000 × (\$6.30 - \$6.00) = \$15,000 U, and the quantity variance is (46,000 - 44,000) × \$6.00 = \$12,000 U. Because the price variance is taken at purchase, Raw Materials carries the 4,000 pounds still on hand at the \$6.00 standard. Measured at use, the price variance would be 46,000 × \$0.30 = \$13,800 U.

```drawing
id: FIG-BAR-00265
# Pounds bought set one variance, pounds used the other
text: Bars to compare. Price: every pound bought cost $0.30 too much: 50,000 pounds ($15,000 U). Quantity: 46,000 pounds used, when output allowed 44,000: 44,000 pounds and 2,000 ($12,000 U).
stack max=50000 Price: every pound bought cost $0.30 too much
- green 50000 50,000 pounds ;; $15,000 U
stack max=50000 Quantity: 46,000 pounds used, when output allowed 44,000
- gray 44000 44,000 pounds
- green 2000 2,000 ;; $12,000 U
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00137">

Black Bear Outfitters' standard price for plastic resin is \$3.00 a pound, and it records the materials price variance when it buys materials. In April it bought 18,000 pounds of resin for \$56,700 and used 16,500 pounds. The standard quantity allowed for April's output was 16,000 pounds. What amount should Black Bear debit to Raw Materials for the April purchase?

- \$49,500
  > This is the standard cost of the 16,500 pounds used, the amount later credited to Raw Materials when the resin goes into production.
- \$51,975
  > This is the actual cost of the 16,500 pounds used. The purchase entry records all 18,000 pounds bought.
- [o] \$54,000
  > With the price variance taken at purchase, Raw Materials is carried at standard: 18,000 pounds × \$3.00.
- \$56,700
  > This records the purchase at actual cost. When the price variance is recorded at purchase, the \$2,700 difference goes to Materials Price Variance and Raw Materials is carried at standard.

The actual price was \$56,700 ÷ 18,000 = \$3.15 a pound. Because the price variance is recorded at purchase, it is 18,000 × \$0.15 = \$2,700 unfavorable, and the resin enters Raw Materials at its \$3.00 standard:

```journal
April purchase
Dr. Raw Materials[a] 54,000
Dr. Materials Price Variance[var] 2,700
Cr. Accounts Payable[l] 56,700
```

When the resin is used, Work in Process is debited for the 16,000 pounds allowed at standard, \$48,000, and the 500 extra pounds go to a materials quantity variance of \$1,500 unfavorable. The 1,500 pounds still on hand stay in Raw Materials at \$4,500.

```drawing
id: FIG-BAR-00266
# The resin goes on the books at its standard price
text: A bar. The $56,700 invoice for 18,000 pounds: $54,000 ($3.00 a pound: Raw Materials) and $2,700 ($0.15 a pound: price variance).
stack max=56700 The $56,700 invoice for 18,000 pounds
- green 54000 $54,000 ;; $3.00 a pound: Raw Materials
- gray 2700 $2,700 ;; $0.15 a pound: price variance
```

</MultipleChoice>

### Direct Labor Variances {/* #direct-labor-variances */}

$$
\text{Labor Rate Variance (LRV)} = \text{AH} \times (\text{AR} - \text{SR})
$$

$$
\text{Labor Efficiency Variance (LEV)} = (\text{AH} - \text{SH Allowed}) \times \text{SR}
$$

AH is actual hours, AR the actual rate, SR the standard rate, and SH the standard hours allowed for the actual output. For Panda:

- **Labor rate variance** = 1,050 × (\$17.50 - \$18.00) = -\$525, or **\$525 F**
- **Labor efficiency variance** = (1,050 - 1,000) × \$18.00 = **\$900 U**

The two labor variances may be linked. Panda may have used less experienced workers at a lower rate, who then took longer to do the work.

<MultipleChoice id="MCQ-BAR-00138">

Polar Inc.'s standard allows 0.75 direct labor hours per unit at \$24.00 an hour. In August, Polar made 8,000 units. Its employees worked 6,300 hours, and the August direct labor payroll was \$148,050. What were Polar's labor rate variance and labor efficiency variance for August, respectively?

- \$3,000 F; \$7,200 U
  > This multiplies the \$0.50 rate difference by the 6,000 standard hours. The rate variance applies to the hours actually worked and paid, 6,300.
- \$3,150 F; \$7,050 U
  > This prices the 300 extra hours at the actual rate of \$23.50. The efficiency variance uses the standard rate, so that the rate difference is counted only once.
- [o] \$3,150 F; \$7,200 U
  > The actual rate is \$148,050 ÷ 6,300 = \$23.50, so the rate variance is 6,300 × \$0.50 favorable. The 8,000 units allow 6,000 hours, and 300 extra hours × \$24.00 is the efficiency variance.
- \$3,150 U; \$7,200 U
  > This labels the rate variance unfavorable. Polar paid \$23.50 an hour against a standard of \$24.00, which lowers cost, so the rate variance is favorable.

The actual rate is \$148,050 ÷ 6,300 hours = \$23.50. The rate variance is AH × (AR - SR) = 6,300 × (\$23.50 - \$24.00) = \$3,150 favorable. The standard hours allowed are 8,000 × 0.75 = 6,000, so the efficiency variance is (6,300 - 6,000) × \$24.00 = \$7,200 unfavorable. Together they explain the \$4,050 by which actual payroll exceeded the \$144,000 standard cost allowed (6,000 × \$24.00). A cheaper crew that works more slowly is a common cause of this pattern.

```drawing
id: FIG-BAR-00267
# Cheaper hours, but 300 more of them
text: A running total: 6,000 hours allowed, $144,000; 300 more hours, plus $7,200; $0.50 less an hour, minus $3,150; payroll, $148,050.
bridge h=360 min=130000 $
- (start) 6,000 hours // allowed | 144000
- 300 more // hours | +7200
- $0.50 less // an hour | -3150
- (total) Payroll | 148050
small The columns start at $130,000.
[phone]
table | Amount
- 6,000 hours allowed | $144,000
- 300 more hours | 7,200
- $0.50 less an hour | (3,150)
- (total) Payroll | $148,050
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00139">

Kodiak Inc.'s standard allows 1.5 direct labor hours per unit at \$22.00 an hour. In September, Kodiak made 4,000 units. Its labor efficiency variance was \$4,400 favorable, and its labor rate variance was \$2,900 unfavorable. What was Kodiak's direct labor payroll for September?

- \$124,700
  > This subtracts the unfavorable rate variance from the actual hours at the standard rate. An unfavorable rate variance means Kodiak paid more than standard, so it is added.
- \$127,600
  > This is the 5,800 actual hours at the \$22.00 standard rate. It leaves out the \$2,900 unfavorable rate variance.
- [o] \$130,500
  > The efficiency variance shows that Kodiak worked 200 fewer hours than the 6,000 allowed, or 5,800 hours. Adding the \$2,900 rate variance to 5,800 × \$22.00 gives \$130,500, or \$22.50 an hour.
- \$132,000
  > This is the standard cost allowed, 6,000 hours × \$22.00. It ignores both variances.

Work backward through the formulas. The 4,000 units allow 6,000 hours. The efficiency variance is (AH - 6,000) × \$22 = -\$4,400, so AH = 5,800. The rate variance is 5,800 × (AR - \$22) = \$2,900, so AR = \$22.50, and payroll is 5,800 × \$22.50 = \$130,500. As a check, the standard cost allowed of \$132,000, less the \$4,400 favorable efficiency variance, plus the \$2,900 unfavorable rate variance, is \$130,500.

```drawing
id: FIG-BAR-00268
# From the standard cost to the payroll, one step at a time
text: A running total: 6,000 hours at $22, $132,000; 200 hours saved, minus $4,400; $0.50 more an hour, plus $2,900; payroll, $130,500.
bridge h=360 min=120000 $
- (start) 6,000 hours // at $22 | 132000
- 200 hours // saved | -4400
- $0.50 more // an hour | +2900
- (total) Payroll | 130500
small The columns start at $120,000.
[phone]
table | Amount
- 6,000 hours at $22 | $132,000
- 200 hours saved | (4,400)
- $0.50 more an hour | 2,900
- (total) Payroll | $130,500
```

</MultipleChoice>

#### Recording Labor Variances {/* #recording-labor-variances */}

<Picture name="overtime" />

Labor variances are recorded much like the materials variances, with one difference: labor cannot be stored, so the rate variance is always measured on the hours actually worked, and there is no choice between purchase and use. Work in Process is charged with the standard cost allowed for the output (standard hours allowed × standard rate), the liability is recorded at the actual payroll, and the two variances absorb the difference. An unfavorable variance is a debit and a favorable one a credit. For Panda's March labor:

```journal
March direct labor
Dr. Work in Process[a] 18,000
Dr. Labor Efficiency Variance[var] 900
Cr. Labor Rate Variance[var] 525
Cr. Wages Payable[l] 18,375
```

The debits and the credits each total \$18,900, the actual hours at the standard rate (1,050 × \$18). Because Work in Process receives only the standard cost, every crate carries the same \$9 of labor however much the crew was paid or however long it took, and the variance accounts collect the differences until they are closed at the end of the period.

<MultipleChoice id="MCQ-BAR-00140">

Bear Co.'s standard allows 1.5 direct labor hours per unit at \$24 an hour. In October, Bear made 3,000 units. Its employees worked 4,400 hours at \$23 an hour, for a payroll of \$101,200. What amount should Bear debit to Work in Process for October's direct labor?

- \$101,200
  > This is the actual payroll, which is credited to Wages Payable. In a standard costing system, Work in Process is charged at standard cost, and the differences go to the variance accounts.
- \$103,500
  > This prices the 4,500 standard hours at the actual rate of \$23. Work in Process is charged at the standard rate, so the rate difference stays in the rate variance.
- \$105,600
  > This is the 4,400 actual hours at the \$24 standard rate. It is the benchmark that separates the rate variance from the efficiency variance, not the standard cost allowed for the output.
- [o] \$108,000
  > The 3,000 units allow 4,500 hours, and 4,500 × \$24 = \$108,000 is the standard cost allowed for the output.

Work in Process is charged with standard hours allowed × standard rate: 3,000 × 1.5 = 4,500 hours × \$24 = \$108,000. The rate variance is 4,400 × (\$23 - \$24) = \$4,400 favorable, and the efficiency variance is (4,400 - 4,500) × \$24 = \$2,400 favorable. Both are credits:

```journal
October direct labor
Dr. Work in Process[a] 108,000
Cr. Labor Rate Variance[var] 4,400
Cr. Labor Efficiency Variance[var] 2,400
Cr. Wages Payable[l] 101,200
```

Both variances are favorable because Bear paid less than standard per hour and needed fewer hours than its output allowed.

```drawing
id: FIG-BAR-00269
# Work in Process takes what was allowed, not what was paid
text: A table. Allowed for the output, Hours: 4,500; Rate: $24; Amount: $108,000. Worked, at standard, Hours: 4,400; Rate: 24; Amount: 105,600. Paid, Hours: 4,400; Rate: 23; Amount: 101,200. The $2,400 and $4,400 between the rows are the two favorable variances.
table Labor | Hours | Rate | Amount
- Allowed for the output | 4,500 | $24 | __$108,000__
- Worked, at standard | 4,400 | 24 | 105,600
- Paid | 4,400 | 23 | 101,200
small The $2,400 and $4,400 between the rows are the two favorable variances.
```

</MultipleChoice>

### Variable Overhead Variances {/* #variable-overhead-variances */}

Variable overhead is applied on labor hours, so its variances mirror the labor variances:

$$
\text{Variable OH Spending Variance} = \text{Actual Variable OH} - (\text{AH} \times \text{Standard Variable OH Rate})
$$

$$
\text{Variable OH Efficiency Variance} = (\text{AH} - \text{SH Allowed}) \times \text{Standard Variable OH Rate}
$$

For Panda, the spending variance is \$8,820 - (1,050 × \$8) = \$8,820 - \$8,400 = **\$420 U**, and the efficiency variance is (1,050 - 1,000) × \$8 = **\$400 U**.

Despite its name, the efficiency variance says nothing about using overhead efficiently. It measures the extra overhead that the 50 extra labor hours are assumed to have driven, so it moves with the labor efficiency variance whenever both use the same base. The spending variance captures everything else: paying more for supplies and power, or using more of them per labor hour (Panda spent \$8.40 per actual hour against a standard of \$8.00).

<MultipleChoice id="MCQ-BAR-00141">

Kodiak Inc. applies variable overhead on machine hours at a standard rate of \$12 per machine hour, and its standard allows 2 machine hours per unit. In October, Kodiak made 5,000 units. It ran 10,400 machine hours, and its employees worked 7,800 direct labor hours against the 7,500 the standard allows for that output. Actual variable overhead was \$121,680. What were Kodiak's variable overhead spending variance and variable overhead efficiency variance for October, respectively?

- \$1,680 U; \$4,800 U
  > The first amount compares actual overhead with the flexible budget for standard hours (10,000 × \$12 = \$120,000), which is the total variable overhead variance. The spending variance uses the budget for actual hours, \$124,800.
- \$3,120 F; \$3,600 U
  > This measures efficiency in labor hours (300 extra × \$12). Kodiak applies variable overhead on machine hours, so the efficiency variance counts extra machine hours.
- \$3,120 F; \$4,680 U
  > This prices the 400 extra machine hours at the actual rate of \$11.70. The efficiency variance uses the standard rate, so that the rate difference stays in the spending variance.
- [o] \$3,120 F; \$4,800 U
  > Actual overhead of \$121,680 is \$3,120 less than 10,400 actual machine hours × \$12. The 5,000 units allow 10,000 machine hours, and 400 extra hours × \$12 is the efficiency variance.

The variable overhead variances use whatever base the overhead is applied on, here machine hours. The spending variance is \$121,680 - (10,400 × \$12) = \$3,120 favorable: Kodiak spent \$11.70 per machine hour against a standard of \$12. The efficiency variance is (10,400 - 10,000) × \$12 = \$4,800 unfavorable. Together they make up the \$1,680 unfavorable total. The labor hours are not used: when overhead is applied on machine hours, the overhead efficiency variance follows machine time, not the labor efficiency variance.

```drawing
id: FIG-BAR-00270
# Machine hours set the variances, not labor hours
text: A running total: 10,000 hours at $12, $120,000; 400 more hours, plus $4,800; $0.30 less an hour, minus $3,120; actual, $121,680.
bridge h=360 min=110000 $
- (start) 10,000 hours // at $12 | 120000
- 400 more // hours | +4800
- $0.30 less // an hour | -3120
- (total) Actual | 121680
small The columns start at $110,000.
[phone]
table | Amount
- 10,000 hours at $12 | $120,000
- 400 more hours | 4,800
- $0.30 less an hour | (3,120)
- (total) Actual | $121,680
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00142">

Polar Inc. applies variable overhead at \$8 per direct labor hour. In September its crews worked 200 hours more than the standard allows for their output, and its variable overhead efficiency variance was \$1,600 unfavorable. What does the \$1,600 represent?

- Higher prices paid for supplies and electricity
  > Paying more for supplies and power is part of the variable overhead spending variance, not the efficiency variance.
- Supplies and power wasted in each hour worked
  > Using more supplies or power per labor hour also falls in the spending variance. The efficiency variance assumes overhead per hour is at standard.
- [o] Overhead assumed to be driven by the extra labor hours
  > The efficiency variance is the 200 extra labor hours × the \$8 standard rate. It measures how many more hours were used, not how efficiently the overhead itself was used.
- Fixed overhead left unabsorbed because output fell short
  > Unabsorbed fixed overhead is the production volume variance. The variable overhead efficiency variance concerns variable overhead only.

Despite its name, the variable overhead efficiency variance says nothing about using overhead efficiently. Because variable overhead is applied on labor hours, the standard assumes that each extra labor hour drives \$8 of overhead, so 200 extra hours × \$8 = \$1,600. The variance moves with the labor efficiency variance. Paying more for supplies and power, or using more of them per hour, falls in the spending variance instead.

```drawing
id: FIG-BAR-00271
# The efficiency variance counts labor hours, not overhead
text: Efficiency variance: More labor hours than allowed; 200 hours × $8 = $1,600. Spending variance: Higher prices for supplies and power; More of them used in each hour.
buckets
- Efficiency variance
  - More labor hours // than allowed
  - 200 hours × $8 // = $1,600
- Spending variance
  - Higher prices for // supplies and power
  - More of them used // in each hour
```

</MultipleChoice>

### Fixed Overhead Variances {/* #fixed-overhead-variances */}

Fixed overhead is a budgeted lump sum, so there is no quantity of it to use efficiently. Its two variances answer different questions:

$$
\text{Fixed OH Spending (Budget) Variance} = \text{Actual Fixed OH} - \text{Budgeted Fixed OH}
$$

$$
\text{Production Volume Variance} = \text{Budgeted Fixed OH} - (\text{SH Allowed} \times \text{Fixed OH Rate})
$$

The volume variance can also be written as (Denominator Hours - SH Allowed) × Fixed OH Rate. For Panda:

- **Fixed overhead spending variance** = \$34,000 - \$33,000 = **\$1,000 U**
- **Production volume variance** = \$33,000 - (1,000 × \$30) = \$33,000 - \$30,000 = **\$3,000 U**, or (1,100 - 1,000) × \$30

The spending variance is a control measure: Panda spent \$1,000 more on fixed costs than it budgeted. The production volume variance is not about spending at all. Panda budgeted \$33,000 of fixed costs to support 2,200 crates and applied \$15 of them to each crate it made. It made only 2,000, so 200 crates' worth of fixed cost (\$3,000) was never applied to production. That is the cost of capacity left unused. An unfavorable volume variance signals output below the denominator level, and a favorable one signals output above it. Neither changes the fixed costs actually incurred.

<MultipleChoice id="MCQ-BAR-00143">

Panda Industries budgets fixed manufacturing overhead of \$180,000 a month and applies it at \$15 per machine hour, based on a denominator level of 12,000 machine hours. In November, strong demand let Panda make output that allowed 12,800 standard machine hours, and the plant actually ran 13,100 machine hours. Actual fixed overhead was \$184,500. What were Panda's fixed overhead spending variance and production volume variance for November, respectively?

- \$4,500 U; \$12,000 U
  > The spending variance is right, but the volume variance is favorable. Output above the denominator level absorbs more fixed overhead than the budget.
- [o] \$4,500 U; \$12,000 F
  > Actual fixed overhead exceeded the \$180,000 budget by \$4,500. Applied overhead was 12,800 × \$15 = \$192,000, which is \$12,000 more than the budget.
- \$4,500 U; \$16,500 F
  > This applies fixed overhead to the 13,100 actual machine hours. Overhead is applied to the standard hours allowed for the output, 12,800.
- \$7,500 F; \$12,000 F
  > The \$7,500 is the net overapplied overhead (\$192,000 applied less \$184,500 incurred). The spending variance compares actual fixed overhead with the budget, not with the amount applied.

The spending variance is \$184,500 - \$180,000 = \$4,500 unfavorable: Panda spent more on fixed costs than it budgeted. The volume variance is \$180,000 - (12,800 × \$15) = -\$12,000, or \$12,000 favorable, because output allowed 800 more hours than the 12,000-hour denominator. Together they equal the \$7,500 of overapplied fixed overhead. The favorable volume variance reflects capacity used beyond plan; it does not mean fixed costs were lower.

```drawing
id: FIG-BAR-00272
# Output beyond plan absorbs more than the budget
text: Bars to compare. Actual fixed overhead: $180,000 and $4,500 (overspent). Budget, for 12,000 hours at $15: $180,000. Applied, for 12,800 hours at $15: $180,000 and $12,000 (volume, F).
stack max=192000 Actual fixed overhead
- gray 180000 $180,000
- dark 4500 $4,500 ;; Overspent
stack max=192000 Budget, for 12,000 hours at $15
- gray 180000 $180,000
stack max=192000 Applied, for 12,800 hours at $15
- gray 180000 $180,000
- green 12000 $12,000 ;; Volume, F
```

</MultipleChoice>

#### The Denominator Level and Variable Costing {/* #the-denominator-level-and-variable-costing */}

<Picture name="factory-machine" />

The production volume variance depends on a choice made before the period begins: the **denominator level** used to set the fixed overhead rate. **Theoretical capacity** assumes the plant runs at full speed with no downtime, an ideal it never reaches. **Practical capacity** allows for unavoidable downtime such as maintenance, setups, and holidays. **Normal capacity utilization** is the average demand expected over several years, and **master-budget capacity utilization** is the demand expected for the current period, the level Panda uses. The same budgeted fixed overhead spread over a larger denominator gives a lower rate, so when output falls short of the denominator, the production volume variance is larger. That is the argument for practical capacity: it shows the cost of capacity the business has but does not use, which managers can act on, while a denominator set to expected demand buries that cost in a higher rate.

Suppose Panda had set its rate on practical capacity of 1,320 hours rather than the 1,100 hours planned. The rate would be \$33,000 ÷ 1,320 = \$25 per hour, Panda would apply 1,000 × \$25 = \$25,000, and the production volume variance would be \$8,000 unfavorable instead of \$3,000. The spending variance would still be \$1,000 unfavorable, because it compares actual fixed overhead with the budget, which the denominator does not change.

**Variable costing** has no production volume variance at all. It treats fixed manufacturing overhead as a period cost, expensed in full as incurred rather than applied to units, so no fixed overhead is left unabsorbed. Its only fixed overhead variance is the spending (budget) variance.

<MultipleChoice id="MCQ-BAR-00144">

Cub Co. budgets fixed manufacturing overhead of \$480,000 for Year 2. Its plant's practical capacity is 40,000 machine hours, and its normal capacity utilization is 32,000 machine hours. Cub sets its fixed overhead rate on practical capacity. In Year 2 the output allowed 30,000 standard machine hours, and actual fixed overhead was \$486,000. What was Cub's production volume variance for Year 2?

- \$6,000 unfavorable
  > This is the fixed overhead spending variance, actual fixed overhead of \$486,000 less the \$480,000 budget.
- \$30,000 unfavorable
  > This sets the rate on normal capacity utilization (\$480,000 ÷ 32,000 = \$15) and gives (32,000 - 30,000) × \$15. Cub uses practical capacity as its denominator.
- \$96,000 unfavorable
  > This prices the gap between practical capacity and normal capacity utilization, (40,000 - 32,000) × \$12. The volume variance compares the denominator with the standard hours allowed for the output actually made.
- [o] \$120,000 unfavorable
  > At \$480,000 ÷ 40,000 = \$12 per hour, Cub applied 30,000 × \$12 = \$360,000, which is \$120,000 less than the budget.

The rate is \$480,000 ÷ 40,000 practical capacity hours = \$12 per machine hour. Output allowed 30,000 hours, so Cub applied \$360,000, and the production volume variance is \$480,000 - \$360,000 = \$120,000 unfavorable, the cost of the 10,000 hours of practical capacity that went unused. Had Cub used normal capacity utilization, the rate would have been \$15 and the variance only \$30,000, with the rest of the idle capacity's cost buried in the higher rate. The spending variance, \$6,000 unfavorable, is the same either way.

```drawing
id: FIG-BAR-00273
# Practical capacity brings all the idle hours to light
text: Bars to compare. Practical capacity: 40,000 hours at $12: 30,000 hours used and 10,000 idle ($120,000 U). Normal utilization: 32,000 hours at $15: 30,000 hours used and 2,000 idle ($30,000 U).
stack max=40000 Practical capacity: 40,000 hours at $12
- gray 30000 30,000 hours used
- green 10000 10,000 idle ;; $120,000 U
stack max=40000 Normal utilization: 32,000 hours at $15
- gray 30000 30,000 hours used
- green 2000 2,000 idle ;; $30,000 U
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00145">

Sun Bear Co. budgets fixed manufacturing overhead of \$120,000 a month. For its external reports, it applies fixed overhead at \$15 per machine hour, based on a denominator level of 8,000 machine hours. For its internal reports, it uses standard costs on a variable costing basis. In July the output allowed 7,400 standard machine hours, and actual fixed overhead was \$122,500. What total fixed overhead variance does Sun Bear's variable costing report show for July?

- \$0
  > Variable costing does not apply fixed overhead to units, but it still compares actual fixed overhead with the budget. The \$2,500 overrun is a spending variance.
- [o] \$2,500 unfavorable
  > Under variable costing, fixed overhead is expensed as incurred, so the only fixed overhead variance is spending: \$122,500 - \$120,000.
- \$9,000 unfavorable
  > This is the production volume variance, (8,000 - 7,400) × \$15. It arises only when fixed overhead is applied to units, as in Sun Bear's absorption costing reports.
- \$11,500 unfavorable
  > This is the total underapplied fixed overhead under absorption costing, \$122,500 less \$111,000 applied. Variable costing applies no fixed overhead, so nothing is underapplied.

Variable costing treats fixed manufacturing overhead as a period cost: the full \$122,500 is expensed in July, and none is applied to units. With nothing applied, there is no production volume variance. The variable costing report compares actual fixed overhead with the \$120,000 budget and shows a spending variance of \$2,500 unfavorable. Sun Bear's absorption costing reports, which apply \$15 per standard machine hour, show the same spending variance plus a \$9,000 unfavorable production volume variance.

```drawing
id: FIG-BAR-00274
# With nothing applied to units, no volume variance is left
text: A table. Spending variance, Variable costing: $2,500 U; Absorption costing: $2,500 U. Volume variance, Variable costing: None; Absorption costing: 9,000 U. Total, Variable costing: $2,500 U; Absorption costing: $11,500 U.
table July | Variable costing | Absorption costing
- Spending variance | $2,500 U | $2,500 U
- Volume variance | __None__ | 9,000 U
- (total) Total | $2,500 U | $11,500 U
[phone]
table Variance | Variable | Absorption
- Spending | $2,500 U | $2,500 U
- Volume | __None__ | 9,000 U
- (total) Total | $2,500 U | $11,500 U
```

</MultipleChoice>

### Two-Way, Three-Way, and Four-Way Analysis {/* #two-way-three-way-and-four-way-analysis */}

Panda's actual overhead was \$42,820 (\$8,820 + \$34,000), and it applied 1,000 standard hours × \$38 (\$8 + \$30) = \$38,000, so overhead was **\$4,820 underapplied**. Exam questions combine the four overhead variances in different ways:

| Analysis | Variances | Panda |
|---|---|---|
| Four-way | Variable spending, variable efficiency, fixed spending, volume | \$420 U, \$400 U, \$1,000 U, \$3,000 U |
| Three-way | Spending (variable and fixed), efficiency, volume | \$1,420 U, \$400 U, \$3,000 U |
| Two-way | Budget (controllable), volume | \$1,820 U, \$3,000 U |

<Picture name="calculator-tape" />

The three-way **spending variance** is actual overhead minus the flexible budget for actual hours: \$42,820 - (\$33,000 + 1,050 × \$8) = **\$1,420 U**. The two-way **budget (controllable) variance** is actual overhead minus the flexible budget for standard hours allowed: \$42,820 - (\$33,000 + 1,000 × \$8) = **\$1,820 U**. Every version ends with the same volume variance, and every version adds up to the \$4,820 underapplied.

```drawing
id: FIG-BAR-00034
# Every analysis ends with the same volume variance
text: Panda Industries' $4,820 of underapplied overhead, split three ways. Four-way: $420 of variable spending, $1,000 of fixed spending, $400 of efficiency, and $3,000 of volume. Three-way: $1,420 of spending, $400 of efficiency, and $3,000 of volume. Two-way: a budget variance of $1,820 and $3,000 of volume.
stack max=4820 Four-way
- gray 420 $420
- gray 1000 $1,000
- gray 400 $400
- green 3000 $3,000 ;; Volume
stack max=4820 Three-way
- gray 1420 $1,420 ;; Spending
- gray 400 $400
- green 3000 $3,000 ;; Volume
stack max=4820 Two-way
- gray 1820 $1,820 ;; Budget variance
- green 3000 $3,000 ;; Volume
[phone]
stack max=4820 Four-way: $420, $1,000, $400
- gray 420
- gray 1000
- gray 400
- green 3000
stack max=4820 Three-way: $1,420, $400
- gray 1420
- gray 400
- green 3000
stack max=4820 Two-way: $1,820
- gray 1820
- green 3000 $3,000 ;; Volume, the same in all three
```

<MultipleChoice id="MCQ-BAR-00146">

Grizzly Inc. applies overhead on direct labor hours. Its monthly budget is \$90,000 of fixed overhead, based on a denominator level of 6,000 hours, plus variable overhead of \$4 per hour. In May, the standard hours allowed for actual output were 5,500, and employees worked 5,800 hours. Actual overhead was \$116,500, of which \$24,000 was variable and \$92,500 fixed. Using two-way analysis, what is Grizzly's overhead budget (controllable) variance for May?

- [o] \$4,500 U
  > Actual overhead of \$116,500 exceeds the flexible budget for the standard hours allowed, \$90,000 + (5,500 × \$4) = \$112,000, by \$4,500.
- \$6,300 U
  > This compares actual overhead with overhead applied on actual hours (5,800 × \$19 = \$110,200). The budget variance compares actual overhead with the flexible budget for standard hours allowed, with fixed overhead at its budgeted amount.
- \$7,500 U
  > This is the production volume variance, (6,000 - 5,500) × \$15. It is the other half of the two-way analysis.
- \$12,000 U
  > This is the total underapplied overhead, \$116,500 less \$104,500 applied (5,500 × \$19). It is the sum of the budget and volume variances.

The fixed overhead rate is \$90,000 ÷ 6,000 = \$15 per hour, so overhead is applied at \$19 per standard hour: 5,500 × \$19 = \$104,500, which leaves \$12,000 underapplied. Two-way analysis splits that into the budget variance, \$116,500 - \$112,000 = \$4,500 U, and the volume variance, \$112,000 - \$104,500 = \$7,500 U. Three-way analysis would split the \$4,500 further into a spending variance of \$3,300 U (\$116,500 - \$90,000 - 5,800 × \$4) and an efficiency variance of \$1,200 U (300 extra hours × \$4).

```drawing
id: FIG-BAR-00275
# Two-way analysis keeps the $4,500 in one piece
text: Bars to compare. Two-way: $12,000 underapplied: $7,500 (volume) and $4,500 (budget variance). Three-way: the same $12,000: $7,500 (volume), $3,300 (spending) and $1,200 (efficiency).
stack max=12000 Two-way: $12,000 underapplied
- gray 7500 $7,500 ;; Volume
- green 4500 $4,500 ;; Budget variance
stack max=12000 Three-way: the same $12,000
- gray 7500 $7,500 ;; Volume
- dark 3300 $3,300 ;; Spending
- dark 1200 $1,200 ;; Efficiency
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00147">

Sun Bear Co. applies overhead on machine hours. Its monthly budget is \$120,000 of fixed overhead, based on a denominator level of 8,000 machine hours, plus variable overhead of \$5 per machine hour. In June, the plant ran 7,600 machine hours, the standard hours allowed for actual output were 7,200, and actual overhead was \$161,000. Using three-way analysis, what is Sun Bear's overhead spending variance for June?

- [o] \$3,000 U
  > Actual overhead of \$161,000 exceeds the flexible budget for actual hours, \$120,000 + (7,600 × \$5) = \$158,000, by \$3,000.
- \$5,000 U
  > This is the two-way budget variance, which uses the flexible budget for the 7,200 standard hours allowed, \$156,000. The three-way spending variance uses actual hours.
- \$9,000 U
  > This compares actual overhead with overhead applied on actual hours (7,600 × \$20 = \$152,000). The spending variance holds fixed overhead at its \$120,000 budget.
- \$17,000 U
  > This is the total underapplied overhead, \$161,000 less \$144,000 applied (7,200 × \$20). It also includes the efficiency and volume variances.

The fixed overhead rate is \$120,000 ÷ 8,000 = \$15 per machine hour, so overhead is applied at \$20 per standard hour: 7,200 × \$20 = \$144,000, leaving \$17,000 underapplied. Three-way analysis splits that into a spending variance of \$161,000 - \$158,000 = \$3,000 U, an efficiency variance of (7,600 - 7,200) × \$5 = \$2,000 U, and a volume variance of \$120,000 - (7,200 × \$15) = \$12,000 U. The two-way budget variance, \$5,000 U, is the spending and efficiency variances combined.

```drawing
id: FIG-BAR-00276
# Three steps from overhead applied to overhead spent
text: A running total: applied, $144,000; the volume variance, plus $12,000; the efficiency variance, plus $2,000; the spending variance, plus $3,000; actual, $161,000.
bridge h=360 min=135000 $
- (start) Applied | 144000
- gray Volume | +12000
- gray Efficiency | +2000
- Spending | +3000
- (total) Actual | 161000
small The columns start at $135,000.
[phone]
table | Amount
- Applied | $144,000
- Volume | 12,000
- Efficiency | 2,000
- Spending | 3,000
- (total) Actual | $161,000
```

</MultipleChoice>

### Reconciling the Month {/* #reconciling-the-month */}

Every variance is a step between actual cost and standard cost, so together they must account for the whole difference. With the materials price variance measured at use:

| Input | Actual cost | Actual input at standard price | Standard cost allowed |
|---|---:|---:|---:|
| Direct materials (6,300 lbs used) | \$32,760 | \$31,500 | \$30,000 |
| Direct labor | \$18,375 | \$18,900 | \$18,000 |
| Variable overhead | \$8,820 | \$8,400 | \$8,000 |
| Fixed overhead | \$34,000 | \$33,000 (budget) | \$30,000 (applied) |
| **Total** | **\$93,955** | | **\$86,000** |

The step from the first column to the second is the price, rate, or spending variance, and the step from the second to the third is the quantity, efficiency, or volume variance:

| Variance | Amount |
|---|---:|
| Materials price (at use) | \$1,260 U |
| Materials quantity | \$1,500 U |
| Labor rate | \$525 F |
| Labor efficiency | \$900 U |
| Variable overhead spending | \$420 U |
| Variable overhead efficiency | \$400 U |
| Fixed overhead spending | \$1,000 U |
| Production volume | \$3,000 U |
| **Total (\$93,955 - \$86,000)** | **\$7,955 U** |

Measured at purchase, the materials price variance would be \$1,300 and the variances would total \$7,995 U. The extra \$40 belongs to the 200 lbs still in Raw Materials, which the purchase method carries at standard cost. At period-end, immaterial variance balances are usually closed to cost of goods sold, much as over- or underapplied overhead is in [job order costing](./costing-methods.md#overapplied-and-underapplied-overhead).

Read the list as a manager would. The largest item, the \$3,000 volume variance, is not a cost overrun: it reflects making 200 fewer crates than planned. Materials cost \$2,760 more than standard, \$1,260 for price and \$1,500 for 300 extra pounds. Labor and variable overhead together ran \$1,195 over standard: \$775 traces to the crew's lower rate and longer hours, which is taken up in [Mix, Yield, and Sales Variances](./mix-yield-and-sales-variances.md#interrelated-variances), and \$420 to overhead spending.

```drawing
id: FIG-BAR-00035
# The largest variance is not a cost overrun
text: Panda Industries' month, from a standard cost of $86,000 to the actual $93,955. Materials add $2,760, labor and variable overhead $1,195, and fixed overhead spending $1,000. The largest step, $3,000, is the volume variance, from making 200 fewer crates than planned.
bridge h=420 min=84000 $
- (start) Standard | 86000
- gray Materials | +2760
- gray Labor, variable // overhead | +1195
- gray Fixed // spending | +1000
- Volume | +3000
- (total) Actual | 93955
small The columns start at $84,000.
[phone]
table Cost of the month | Amount
- Standard | $86,000
- Materials | $2,760
- Labor and variable overhead | $1,195
- Fixed overhead spending | $1,000
- Volume | $3,000
- (total) Actual | $93,955
```

<MultipleChoice id="MCQ-BAR-00148">

Bear Co.'s standard price for material is \$4.00 a pound, and it records the materials price variance when it buys materials. Bear had no material on hand at the start of May. In May, it bought 12,500 pounds and recorded a materials price variance of \$3,000 unfavorable. It used 12,000 pounds, and the standard quantity allowed for May's output was 11,400 pounds. What was the actual cost of the material Bear used in May?

- \$48,000
  > This prices the 12,000 pounds used at the \$4.00 standard. Bear actually paid \$0.24 a pound more than standard.
- [o] \$50,880
  > The actual price was \$4.00 + (\$3,000 ÷ 12,500) = \$4.24 a pound, and 12,000 pounds × \$4.24 = \$50,880.
- \$51,000
  > This adds the whole \$3,000 price variance to the standard cost allowed and the quantity variance. Because the variance was taken at purchase, \$120 of it belongs to the 500 pounds still in the storeroom.
- \$53,000
  > This is the actual cost of all 12,500 pounds purchased. Only the 12,000 pounds used went into production.

The actual price is \$4.24 a pound, so the material used cost 12,000 × \$4.24 = \$50,880. The variances reconcile it to the \$45,600 standard cost allowed (11,400 × \$4.00): a quantity variance of (12,000 - 11,400) × \$4.00 = \$2,400 U and the price variance on the pounds used, 12,000 × \$0.24 = \$2,880 U. The other \$120 of the \$3,000 price variance recorded at purchase relates to the 500 pounds still in Raw Materials, which Bear carries at the \$4.00 standard.

```drawing
id: FIG-BAR-00277
# Most of the price variance goes with the pounds used
text: A bar. All 12,500 pounds cost $0.24 too much: $3,000: 12,000 used ($2,880) and 500 on hand ($120). Standard cost of 12,000 pounds, $48,000, plus $2,880 is $50,880.
stack max=12500 All 12,500 pounds cost $0.24 too much: $3,000
- green 12000 12,000 used ;; $2,880
- gray 500 500 on hand ;; $120
small Standard cost of 12,000 pounds, $48,000, plus $2,880 is $50,880.
```

</MultipleChoice>

### Disposing of Variances at Period-End {/* #disposing-of-variances-at-period-end */}

<Picture name="books-close" />

The variance accounts are closed at the end of the year, and how they are closed depends on their size. When the net variances are immaterial, the usual practice is to close them all to cost of goods sold: unfavorable variances, which are debit balances, increase it, and favorable variances decrease it. When they are material, that shortcut would leave inventory at a standard cost far from its actual cost, and GAAP accepts standard costs for inventory only when they reasonably approximate cost under a recognized method such as FIFO. A material variance is therefore **prorated**: allocated among work in process, finished goods, and cost of goods sold in proportion to the standard cost of the related input in each. A materials price variance recorded at purchase also relates to materials still in the storeroom, so its proration includes Raw Materials as well.

Suppose Grizzly Inc. ends the year with a \$40,000 unfavorable labor efficiency variance, which is material. The standard direct labor cost of the year's production is \$20,000 in ending work in process, \$60,000 in ending finished goods, and \$320,000 in cost of goods sold, \$400,000 in all. Proration assigns 5% of the variance to work in process (\$2,000), 15% to finished goods (\$6,000), and 80% to cost of goods sold (\$32,000). Only \$32,000 reduces this year's income; the other \$8,000 stays in inventory until those units are sold. Closing the whole variance to cost of goods sold would have reduced this year's income by \$40,000.

<MultipleChoice id="MCQ-BAR-00149">

Black Bear Outfitters ends Year 2 with a materials quantity variance of \$40,000 unfavorable, which it considers material. The standard cost of materials in the year's production is \$100,000 in ending work in process, \$60,000 in ending finished goods, and \$240,000 in cost of goods sold. Black Bear prorates material variances in proportion to these amounts. What amount of the variance should Black Bear add to cost of goods sold?

- \$16,000
  > This is the part of the variance that stays in inventory, \$10,000 in work in process and \$6,000 in finished goods. Cost of goods sold receives the rest.
- [o] \$24,000
  > Cost of goods sold holds \$240,000 of the \$400,000 total standard materials cost, or 60%, so it receives 60% of the \$40,000 variance.
- \$32,000
  > This prorates between finished goods and cost of goods sold only (\$240,000 ÷ \$300,000). The units still in work in process also carry standard materials cost, so they take their share.
- \$40,000
  > This closes the whole variance to cost of goods sold, the practice for immaterial variances. A material variance is prorated so that inventory is not left at a standard cost far from actual cost.

The standard materials cost totals \$100,000 + \$60,000 + \$240,000 = \$400,000. Prorating the \$40,000 variance in proportion gives work in process 25% (\$10,000), finished goods 15% (\$6,000), and cost of goods sold 60% (\$24,000). Black Bear's Year 2 cost of goods sold rises by \$24,000, and the \$16,000 assigned to inventory will be expensed when those units are sold.

```drawing
id: FIG-BAR-00278
# The variance follows the materials it belongs to
text: A bar. The $40,000 variance, split like the standard cost: $10,000, or 25% (work in process), $6,000, 15% (finished goods) and $24,000, or 60% (cost of goods sold).
stack max=40000 The $40,000 variance, split like the standard cost
- gray 10000 $10,000, or 25% ;; Work in process
- gray 6000 $6,000, 15% ;; Finished goods
- green 24000 $24,000, or 60% ;; Cost of goods sold
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00150">

Polar Inc. ended Year 2 with the following standard cost variance balances, which together are immaterial:

| Variance | Balance |
|---|---:|
| Materials price | \$6,000 U |
| Labor efficiency | 4,000 F |
| Variable overhead spending | 3,000 U |

Polar closes immaterial variances to cost of goods sold. What is the effect of closing them on Polar's Year 2 cost of goods sold?

- [o] \$5,000 increase
  > The variances net to \$5,000 unfavorable (\$6,000 + \$3,000 - \$4,000), a net debit balance that is closed to cost of goods sold, increasing it.
- \$5,000 decrease
  > The net amount is right, but the direction is reversed. Unfavorable variances are debit balances, so closing them to cost of goods sold increases it.
- \$9,000 increase
  > This closes only the unfavorable variances. The \$4,000 favorable labor efficiency variance is a credit balance, and closing it reduces cost of goods sold.
- \$13,000 increase
  > This treats the favorable variance as unfavorable and adds all three. A favorable variance reduces cost of goods sold when it is closed.

Immaterial variances are closed to cost of goods sold rather than prorated. Unfavorable variances are debit balances and favorable variances are credit balances, so the closing entry credits the two unfavorable variances, debits the favorable one, and debits Cost of Goods Sold for the \$5,000 net:

```journal
Close immaterial variances
Dr. Cost of Goods Sold[x] 5,000
Dr. Labor Efficiency Variance[var] 4,000
Cr. Materials Price Variance[var] 6,000
Cr. Variable Overhead Spending Variance[var] 3,000
```

Cost of goods sold rises by \$5,000, so Polar's Year 2 operating income falls by the same amount.

```drawing
id: FIG-BAR-00279
# Two debits and a credit leave $5,000 of extra cost
text: A running total: Materials price, U, $6,000; overhead spending, U, plus $3,000; labor efficiency, F, minus $4,000; added to cost of goods sold, $5,000.
bridge h=340 $
- (start) Materials // price, U | 6000
- Overhead // spending, U | +3000
- Labor // efficiency, F | -4000
- (total) Added to cost // of goods sold | 5000
[phone]
table | Amount
- Materials price, U | $6,000
- Overhead spending, U | 3,000
- Labor efficiency, F | (4,000)
- (total) Added to cost of goods sold | $5,000
```

</MultipleChoice>

### Variances for Batch-Level Costs {/* #variances-for-batch-level-costs */}

<Picture name="tool-cabinet" />

Not every cost moves with units or labor hours. Setup costs are driven by the number of batches, so a company that uses activity-based costing builds their flexible budget on batches. Actual output divided by the budgeted batch size gives the number of batches the output should have needed, and the setup hours allowed follow from that. The variances then mirror the variable overhead variances: an **efficiency variance** for setup hours above or below those allowed, priced at the budgeted rate, and a **spending variance** for paying more or less than the budgeted rate per setup hour.

Suppose Panda Industries plans its crates in batches of 250, with 5 setup hours per batch and variable setup costs of \$40 per setup hour. In March it made 2,000 crates in 10 batches of 200, using 52 setup hours at a cost of \$2,340. The 2,000 crates should have needed 2,000 ÷ 250 = 8 batches and 8 × 5 = 40 setup hours, a flexible budget of 40 × \$40 = \$1,600.

- **Setup efficiency variance** = (52 - 40) × \$40 = **\$480 U**
- **Setup spending variance** = \$2,340 - (52 × \$40) = **\$260 U**, from paying \$45 per setup hour instead of \$40

Together they explain the \$740 by which setup costs exceeded the flexible budget. Most of the efficiency variance traces to batch size: 10 batches at the standard 5 hours would have taken 50 hours, so 10 of the 12 extra hours came from running 2 extra batches, and only 2 from setups that took longer than standard. Before asking whether the setup crew worked well, a manager should ask why production ran smaller batches, which is usually a scheduling decision.

<MultipleChoice id="MCQ-BAR-00151">

Kodiak Inc. makes cable assemblies in batches and uses activity-based costing. Its budget assumes batches of 400 units, 3 setup hours per batch, and variable setup costs of \$60 per setup hour. In June, Kodiak made 12,000 units in 40 batches of 300 units, using 126 setup hours at a total cost of \$7,434. What was Kodiak's setup efficiency variance for June?

- \$360 unfavorable
  > This allows 3 hours for each of the 40 batches actually run, 120 hours. The hours allowed come from the batches the output should have needed at the budgeted batch size, 30, so the extra batches count against efficiency.
- \$2,034 unfavorable
  > This is the total setup cost variance, \$7,434 less the \$5,400 flexible budget. It includes a \$126 favorable spending variance.
- \$2,124 unfavorable
  > This prices the 36 extra setup hours at the actual rate of \$59. The efficiency variance uses the budgeted rate of \$60, so the rate difference stays in the spending variance.
- [o] \$2,160 unfavorable
  > The 12,000 units allow 30 batches and 90 setup hours. Kodiak used 126, and 36 extra hours × \$60 = \$2,160.

At the budgeted batch size, 12,000 units should have taken 12,000 ÷ 400 = 30 batches and 30 × 3 = 90 setup hours, a flexible budget of \$5,400. Kodiak used 126 hours, so the efficiency variance is (126 - 90) × \$60 = \$2,160 unfavorable. Running 10 extra, smaller batches accounts for 30 of the 36 extra hours; the other 6 came from setups that took longer than standard. The actual rate was \$7,434 ÷ 126 = \$59 an hour, so the spending variance is 126 × \$1 = \$126 favorable.

```drawing
id: FIG-BAR-00280
# Smaller batches took most of the extra setup hours
text: A bar. 126 setup hours: 90 hours (30 batches, as budgeted), 30 hours (10 more batches) and 6 hours (slow setups). The 36 extra hours at $60 make the $2,160.
stack max=126 126 setup hours
- gray 90 90 hours ;; 30 batches, as budgeted
- green 30 30 hours ;; 10 more batches
- dark 6 6 hours ;; Slow setups
small The 36 extra hours at $60 make the $2,160.
```

</MultipleChoice>

---

## Summary of Key Formulas {/* #summary-of-key-formulas */}

For cost variances, a positive result is unfavorable. For sales variances, a positive result is favorable.

| Variance | Formula |
|---|---|
| Static budget variance | Actual result - Static budget amount |
| Sales volume variance (flexible budget) | Flexible budget amount - Static budget amount |
| Flexible budget variance | Actual result - Flexible budget amount |
| Materials price | AQ purchased (or used) × (AP - SP) |
| Materials quantity | (AQ used - SQ allowed) × SP |
| Labor rate | AH × (AR - SR) |
| Labor efficiency | (AH - SH allowed) × SR |
| Variable overhead spending | Actual variable OH - (AH × Variable OH rate) |
| Variable overhead efficiency | (AH - SH allowed) × Variable OH rate |
| Fixed overhead spending (budget) | Actual fixed OH - Budgeted fixed OH |
| Production volume | Budgeted fixed OH - (SH allowed × Fixed OH rate) |
| Overhead spending (three-way) | Actual OH - (Budgeted fixed OH + Variable OH rate × AH) |
| Overhead budget (two-way) | Actual OH - (Budgeted fixed OH + Variable OH rate × SH allowed) |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-BAR-00009 */} A component has a standard price of \$3.00 per lb. **Sun Bear Co.** bought 10,000 lbs at \$3.10 and used 9,200 lbs, and the standard quantity allowed for actual output was 9,000 lbs. Compute the materials price variance at purchase and at use, and the materials quantity variance.

2. {/* #PRB-BAR-00010 */} **Panda Industries'** standard labor rate in another plant is \$20 per hour. Standard hours allowed for actual output were 4,000, the labor efficiency variance was \$2,000 favorable, and actual payroll was \$79,950. How many hours were worked, and what is the labor rate variance?

3. {/* #PRB-BAR-00011 */} **Polar Inc.** budgets fixed overhead of \$60,000 a month on a denominator of 12,000 machine hours. Standard hours allowed for actual output were 11,000, and actual fixed overhead was \$61,200. Compute the fixed overhead spending and production volume variances. Which one should the production manager answer for?

4. {/* #PRB-BAR-00012 */} **Bear Co.'s** static budget called for 5,000 units at \$80, with variable cost of \$50 per unit and fixed costs of \$100,000. It actually sold 5,400 units at \$78, with variable cost of \$51 per unit and fixed costs of \$98,000. Compute the sales volume variance and the flexible budget variance in operating income, and break the flexible budget variance into its parts.

:::tip[Answers]

1. At purchase: 10,000 × (\$3.10 - \$3.00) = **\$1,000 U**. At use: 9,200 × \$0.10 = **\$920 U**. Quantity: (9,200 - 9,000) × \$3.00 = **\$600 U**. The \$80 difference between the two price variances is the price variance on the 800 lbs still in inventory.

2. The efficiency variance is (AH - 4,000) × \$20 = -\$2,000, so AH = **3,900 hours**. The actual rate is \$79,950 ÷ 3,900 = \$20.50, so the rate variance is 3,900 × (\$20.50 - \$20.00) = **\$1,950 U**.

3. The rate is \$60,000 ÷ 12,000 = \$5 per hour. Spending: \$61,200 - \$60,000 = **\$1,200 U**. Volume: (12,000 - 11,000) × \$5 = **\$5,000 U**. Together they equal the \$6,200 of underapplied fixed overhead (\$61,200 - \$55,000 applied). The production manager answers for the spending variance. The volume variance reflects how much of the plant's capacity was used, which usually depends on demand and scheduling decisions above the production manager.

4. Static budget operating income is 5,000 × \$30 - \$100,000 = \$50,000. The flexible budget for 5,400 units is 5,400 × \$30 - \$100,000 = \$62,000. Actual operating income is 5,400 × (\$78 - \$51) - \$98,000 = \$47,800. The **sales volume variance is \$12,000 F** (400 extra units × \$30 of budgeted CM). The **flexible budget variance is \$14,200 U**: a sales price variance of 5,400 × (\$78 - \$80) = \$10,800 U, a variable cost variance of 5,400 × \$1 = \$5,400 U, and a fixed cost variance of \$2,000 F. Overall, Bear Co. missed its static budget by \$2,200: it sold more units, but at lower prices and higher unit costs.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00152">

Sun Bear Co. budgeted to make and sell 20,000 units, with variable costs of \$15 a unit. Strong demand let it make and sell 22,000 units, and its variable costs came to \$341,000, which is \$41,000 above the static budget. To judge how well the plant manager controlled variable costs, which of the following comparisons should Sun Bear use?

- Actual costs against the static budget for 20,000 units
  > The static budget is set for 20,000 units, so this comparison charges the plant manager for the cost of 2,000 units that strong demand added. Most of the \$41,000 is that volume effect.
- The flexible budget for 22,000 units against the static budget
  > This difference is the variable cost that 2,000 extra units should cause, a volume effect. It says nothing about how well the plant controlled costs.
- Actual cost per unit against last year's actual cost per unit
  > Last year's actual cost is history, not a standard, and it may carry last year's inefficiencies into the comparison. Cost control is judged against what this year's output should have cost.
- [o] Actual costs against the flexible budget for 22,000 units
  > The flexible budget restates the budget for the 22,000 units actually made, 22,000 × \$15 = \$330,000, so the \$11,000 by which actual costs exceeded it reflects spending and efficiency, not volume.

To judge cost control, compare actual costs with what the actual volume should have cost. At the budgeted \$15 a unit, 22,000 units should have cost \$330,000. Actual variable costs were \$341,000, a flexible budget variance of \$11,000 unfavorable. The other \$30,000 of the \$41,000 gap from the static budget is the variable cost of the 2,000 extra units, which came with the extra sales rather than from the plant manager's spending.

```drawing
id: FIG-BAR-00281
# Only the last $11,000 is the plant manager's
text: A running total: the budget for 20,000 units, $300,000; 2,000 more units, plus $30,000; spent above $15 a unit, plus $11,000; actual, $341,000.
bridge h=360 min=280000 $
- (start) Budget for // 20,000 units | 300000
- gray 2,000 // more units | +30000
- Spent above // $15 a unit | +11000
- (total) Actual | 341000
small The columns start at $280,000.
[phone]
table | Amount
- Budget for 20,000 units | $300,000
- 2,000 more units | 30,000
- Spent above $15 a unit | 11,000
- (total) Actual | $341,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00153">

Moon Bear Outdoors budgeted to sell 8,000 lanterns at \$40 each, with a variable cost of \$25 a lantern. It sold 8,500 lanterns at \$38 each, and its variable cost per lantern was as budgeted. What is Moon Bear's flexible budget variance for revenue?

- \$3,000 favorable
  > This is the static budget variance for revenue, \$323,000 actual against \$320,000 budgeted for 8,000 lanterns. It mixes the extra volume with the lower price.
- \$16,000 unfavorable
  > This applies the \$2 price cut to the 8,000 lanterns budgeted. The flexible budget compares revenue at the 8,500 lanterns actually sold.
- [o] \$17,000 unfavorable
  > The flexible budget for 8,500 lanterns is 8,500 × \$40 = \$340,000, and actual revenue was 8,500 × \$38 = \$323,000.
- \$20,000 favorable
  > This is the sales volume variance measured in revenue, 500 extra lanterns × \$40. It compares the flexible budget with the static budget.

The flexible budget restates budgeted revenue for the 8,500 lanterns actually sold: 8,500 × \$40 = \$340,000. Actual revenue was \$323,000, so the flexible budget variance for revenue is \$17,000 unfavorable. That equals the sales price variance, (\$38 - \$40) × 8,500, because at the volume actually sold, only the price can move revenue. The \$3,000 favorable static budget variance combines it with the \$20,000 favorable volume effect.

```drawing
id: FIG-BAR-00282
# At the volume sold, only the price can move revenue
text: Bars to compare. 8,500 lanterns at the budgeted $40: $340,000. The same 8,500 lanterns at $38: $323,000 and $17,000 U.
stack max=340000 8,500 lanterns at the budgeted $40
- gray 340000 $340,000
stack max=340000 The same 8,500 lanterns at $38
- green 323000 $323,000
- (hatch) 17000 $17,000 U
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00154">

Sun Bear Co.'s standard price for material is \$4.00 a pound, and in July it bought exactly the amount of material it used. Its materials quantity variance for July was \$2,000 favorable, the standard quantity allowed for July's output was 12,000 pounds, and the material cost \$47,150 in total. What was Sun Bear's materials price variance for July?

- \$850 favorable
  > This is the total materials variance, \$47,150 against the \$48,000 standard cost allowed. It combines the \$1,150 unfavorable price variance with the \$2,000 favorable quantity variance.
- [o] \$1,150 unfavorable
  > The favorable quantity variance means Sun Bear used 500 pounds less than allowed, or 11,500 pounds. At standard they would cost \$46,000, so paying \$47,150 is \$1,150 over standard.
- \$1,200 unfavorable
  > This applies the \$0.10 price difference to the 12,000 pounds allowed. The price variance applies to the 11,500 pounds actually bought.
- \$2,850 favorable
  > This adds the 500 pounds to the standard quantity instead of subtracting them, giving 12,500 pounds. A favorable quantity variance means less material was used than allowed.

Work backward from the quantity variance: (AQ - 12,000) × \$4.00 = -\$2,000, so AQ = 11,500 pounds. At the standard price they would cost \$46,000. Sun Bear paid \$47,150, or \$4.10 a pound, so the price variance is \$47,150 - \$46,000 = \$1,150 unfavorable. As a check, the two variances net to \$850 favorable, the difference between actual cost and the \$48,000 standard cost allowed (12,000 × \$4.00).

```drawing
id: FIG-BAR-00283
# 500 pounds saved, but ten cents too much for the rest
text: A running total: 12,000 pounds at $4.00, $48,000; 500 pounds saved, minus $2,000; $0.10 more a pound, plus $1,150; actual, $47,150.
bridge h=360 min=42000 $
- (start) 12,000 pounds // at $4.00 | 48000
- 500 pounds // saved | -2000
- $0.10 more // a pound | +1150
- (total) Actual | 47150
small The columns start at $42,000.
[phone]
table | Amount
- 12,000 pounds at $4.00 | $48,000
- 500 pounds saved | (2,000)
- $0.10 more a pound | 1,150
- (total) Actual | $47,150
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00155">

Cub Co. assembles bunk beds with a standard of 2 labor hours per bed at \$24 an hour, and it applies variable overhead at \$10 per labor hour. In August its labor efficiency variance was \$3,600 unfavorable and its labor rate variance was \$2,400 favorable. What was Cub's variable overhead efficiency variance for August?

- \$500 unfavorable
  > This nets the rate variance against the efficiency variance first (\$1,200 ÷ \$24 = 50 hours). The rate variance concerns the wage paid per hour, not the number of hours, so it does not drive overhead.
- [o] \$1,500 unfavorable
  > The labor efficiency variance shows 150 extra hours (\$3,600 ÷ \$24), and overhead applied on labor hours charges 150 × \$10 for them.
- \$3,000 unfavorable
  > This charges each extra hour with \$20 of overhead, the overhead for a whole bed (2 hours × \$10). The rate is \$10 per labor hour.
- \$3,600 unfavorable
  > This copies the dollar amount of the labor efficiency variance. The two variances count the same extra hours but price them at different rates, \$24 for labor and \$10 for overhead.

Because Cub applies variable overhead on labor hours, both efficiency variances count the same extra hours. A labor efficiency variance of \$3,600 at \$24 an hour means the crews worked 150 hours more than standard. Those hours drive variable overhead at \$10 each, a variable overhead efficiency variance of 150 × \$10 = \$1,500 unfavorable. The favorable rate variance reflects the wage per hour and does not change the number of hours.

```drawing
id: FIG-BAR-00284
# The same 150 hours, charged at two rates
text: A table. Labor, Hours: 150; Rate: $24; Efficiency variance: $3,600 U. Variable overhead, Hours: 150; Rate: 10; Efficiency variance: $1,500 U.
table Extra hours | Hours | Rate | Efficiency variance
- Labor | 150 | $24 | $3,600 U
- Variable overhead | 150 | 10 | __$1,500 U__
[phone]
table 150 extra hours | Rate | Variance
- Labor | $24 | $3,600 U
- Variable overhead | 10 | __$1,500 U__
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00156">

Kodiak Inc.'s four-way overhead analysis for May showed a variable overhead spending variance of \$1,200 favorable, a variable overhead efficiency variance of \$2,000 unfavorable, a fixed overhead spending variance of \$3,000 unfavorable, and a production volume variance of \$6,000 unfavorable. Using two-way analysis, what was Kodiak's overhead budget (controllable) variance for May?

- \$800 unfavorable
  > This combines only the two variable overhead variances. The two-way budget variance also includes the fixed overhead spending variance.
- \$1,800 unfavorable
  > This is the three-way spending variance, the variable and fixed spending variances combined. The two-way budget variance also includes the efficiency variance.
- [o] \$3,800 unfavorable
  > The budget variance is everything except the volume variance: \$2,000 + \$3,000 - \$1,200.
- \$9,800 unfavorable
  > This is the total underapplied overhead, which also includes the \$6,000 production volume variance. Two-way analysis reports that separately.

Every version of overhead analysis ends with the same production volume variance; the versions differ only in how they split the rest. Two-way analysis combines the variable spending, variable efficiency, and fixed spending variances into one budget variance: -\$1,200 + \$2,000 + \$3,000 = \$3,800 unfavorable. Three-way analysis would show a spending variance of \$1,800 unfavorable and an efficiency variance of \$2,000 unfavorable. With the \$6,000 volume variance, every version adds up to \$9,800 of underapplied overhead.

```drawing
id: FIG-BAR-00285
# Two-way analysis rolls three variances into one
text: A running total: Fixed spending, U, $3,000; variable efficiency, U, plus $2,000; variable spending, F, minus $1,200; budget variance, U, $3,800. The $6,000 volume variance stays on its own.
bridge h=340 $
- (start) Fixed // spending, U | 3000
- Variable // efficiency, U | +2000
- Variable // spending, F | -1200
- (total) Budget // variance, U | 3800
small The $6,000 volume variance stays on its own.
[phone]
table | Amount
- Fixed spending, U | $3,000
- Variable efficiency, U | 2,000
- Variable spending, F | (1,200)
- (total) Budget variance, U | $3,800
small The $6,000 volume variance stays on its own.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00157">

Panda Industries' standard cost of a crate is \$43: \$15 of direct materials, \$9 of direct labor, \$4 of variable overhead, and \$15 of fixed overhead, based on planned production of 2,200 crates a month. In May, Panda made 2,100 crates, and its actual manufacturing costs totaled \$93,000. Panda measures the materials price variance when materials are used. What is the net total of all of Panda's manufacturing cost variances for May?

- \$1,200 unfavorable
  > This leaves out the \$1,500 unfavorable production volume variance, (2,200 - 2,100) × \$15. It is not a spending overrun, but it is one of the variances that reconcile actual cost with standard cost.
- \$1,600 favorable
  > This compares actual cost with the standard cost of the 2,200 crates planned (\$94,600). Variances measure actual cost against the standard cost allowed for the 2,100 crates made.
- [o] \$2,700 unfavorable
  > The standard cost allowed is 2,100 × \$43 = \$90,300, and actual cost of \$93,000 exceeds it by \$2,700.
- \$4,200 unfavorable
  > This adds the \$1,500 production volume variance on top of the full difference between actual and standard cost, counting it twice.

Every variance is a step between actual cost and the standard cost allowed for the output, so together they account for the whole difference. The standard cost allowed is 2,100 × \$43 = \$90,300, and actual cost was \$93,000, so the variances net to \$2,700 unfavorable. Of that, \$1,500 is the production volume variance, from making 100 fewer crates than the 2,200 the fixed overhead rate assumed. The other \$1,200 is the net of the price, quantity, rate, efficiency, and spending variances.

```drawing
id: FIG-BAR-00286
# More than half of the gap is only lower volume
text: A running total: 2,100 crates at $43, $90,300; 100 crates not made, plus $1,500; all other variances, plus $1,200; actual, $93,000. The volume step is 100 × $15.
bridge h=360 min=88000 $
- (start) 2,100 crates // at $43 | 90300
- 100 crates // not made | +1500
- All other // variances | +1200
- (total) Actual | 93000
small The columns start at $88,000. The volume step is 100 × $15.
[phone]
table | Amount
- 2,100 crates at $43 | $90,300
- 100 crates not made | 1,500
- All other variances | 1,200
- (total) Actual | $93,000
small The volume step is 100 × $15.
```

</MultipleChoice>
