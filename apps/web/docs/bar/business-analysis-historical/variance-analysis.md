---
uid: bar-variance-analysis
description: "Static and flexible budgets, and the standard cost variances for materials, labor, and overhead. Free BAR chapter with practice questions."
---

# Variance Analysis

<Picture name="tilted-scale" />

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
# Polar Inc.'s operating income walk from static budget to actual
text: A waterfall bridge walking Polar Inc.'s operating income from the static budget of $40,000 down $20,000 for lower sales volume, up $18,000 for higher selling price, down $9,000 for variable costs, and down $5,000 for fixed costs to actual operating income of $24,000.
slide: bar/3.1/walk
bridge h=470 $
- (start) Static budget | 40,000
- green Volume | -20,000
- gray Price | +18,000
- gray Variable costs | -9,000
- gray Fixed costs | -5,000
- (total) Actual | 24,000
[phone]
svg h=624
<text x="0" y="32" font-weight="500">Static budget</text><text x="816" y="32" text-anchor="end" font-weight="500">$40,000</text>
<bar x="0" y="48" width="800" class="dark" height="34" />
<text x="0" y="136">Sales volume</text><text x="816" y="136" text-anchor="end">-$20,000</text>
<bar x="400" y="152" width="400" class="green" height="34" />
<text x="0" y="240">Selling price</text><text x="816" y="240" text-anchor="end">+$18,000</text>
<bar x="400" y="256" width="360" class="gray" height="34" />
<text x="0" y="344">Variable costs</text><text x="816" y="344" text-anchor="end">-$9,000</text>
<bar x="580" y="360" width="180" class="gray" height="34" />
<text x="0" y="448">Fixed costs</text><text x="816" y="448" text-anchor="end">-$5,000</text>
<bar x="480" y="464" width="100" class="gray" height="34" />
<text x="0" y="552" font-weight="500">Actual</text><text x="816" y="552" text-anchor="end" font-weight="500">$24,000</text>
<bar x="0" y="568" width="480" class="dark" height="34" />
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

</MultipleChoice>

### The Variance Map {/* #the-variance-map */}

<Picture name="plan" />

Every variance in this chapter and in [Mix, Yield, and Sales Variances](./mix-yield-and-sales-variances.md) is a branch of the static budget variance. Read the map from left to right as a series of questions. Did operating income miss the plan because of volume, or because of performance at the volume achieved? If volume, was it the total number of units or the mix? If performance, was it the prices charged, the prices paid for inputs, or the quantity of inputs used?

```mermaid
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

</MultipleChoice>

### Step Costs in the Flexible Budget {/* #step-costs-in-the-flexible-budget */}

A flexible budget is only as good as its cost formula, and a formula of a fixed amount plus a rate per unit holds only within the **relevant range**, the band of activity over which fixed costs stay fixed and the variable rate stays the same. Many costs that are fixed within that range are **step costs**: a supervisor, a leased machine, or a second shift has to be added once volume passes a certain point. When actual volume crosses a step, the flexible budget must include the step that volume requires. Otherwise the flexible budget variance charges the manager for a cost that the plan itself would have called for at that volume.

Suppose Sun Bear Co.'s packing department budgets variable costs of \$4 a carton and supervision of \$12,000 a month for up to 10,000 cartons, rising to \$18,000 for 10,001 to 15,000 cartons because a second supervisor is needed. The static budget was 9,000 cartons: 9,000 × \$4 + \$12,000 = \$48,000. The department packed 11,000 cartons at a cost of \$63,000. Flexing only the variable costs gives 11,000 × \$4 + \$12,000 = \$56,000 and an apparent overrun of \$7,000. The correct flexible budget includes the second supervisor, 11,000 × \$4 + \$18,000 = \$62,000, so the flexible budget variance is only \$1,000 unfavorable. The extra \$6,000 of supervision is a result of the higher volume, so it belongs in the difference between the flexible and static budgets, not in the flexible budget variance.

```drawing
# Crossing 10,000 cartons triggers a $6,000 step, leaving only $1,000 of overspending
text: Step-cost flexible budget chart for Sun Bear Co.'s packing department ($4 variable cost per carton plus $12,000 supervision up to 10,000 cartons, stepping to $18,000 above 10,000 cartons). At the static budget of 9,000 cartons, budgeted cost is $48,000. At actual volume of 11,000 cartons, flexing without the step (dashed line) gives $56,000 and a misleading $7,000 unfavorable variance against the $63,000 actual cost. The true flexible budget steps up $6,000 at 10,000 cartons to $62,000 at 11,000 cartons, leaving a true flexible budget variance of only $1,000 unfavorable.
svg h=500
<path class="gr" d="M200 60H1240M200 124H1240M200 188H1240M200 252H1240M200 316H1240M200 380H1240" />
<path d="M720 60V380" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="8 8" fill="none" />
<path d="M200 40V380H1240" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="176" y="72" text-anchor="end" class="ax">$80k</text>
<text x="176" y="136" text-anchor="end" class="ax">$70k</text>
<text x="176" y="200" text-anchor="end" class="ax">$60k</text>
<text x="176" y="264" text-anchor="end" class="ax">$50k</text>
<text x="176" y="328" text-anchor="end" class="ax">$40k</text>
<text x="176" y="392" text-anchor="end" class="ax">$30k</text>
<text x="200" y="428" text-anchor="middle" class="ax">6,000</text>
<text x="590" y="428" text-anchor="middle" class="ax">9,000</text>
<text x="720" y="428" text-anchor="middle" font-weight="600">10,000</text>
<text x="850" y="428" text-anchor="middle" font-weight="600">11,000</text>
<text x="1240" y="428" text-anchor="middle" class="ax">14,000</text>
<text x="720" y="478" text-anchor="middle" class="ax">Cartons packed (2nd supervisor required above 10,000)</text>
<path d="M200 341.6L720 239.2" stroke="var(--green)" stroke-width="6" fill="none" />
<path d="M720 239.2L1240 136.8" stroke="var(--quiet)" stroke-width="3.5" stroke-dasharray="10 8" fill="none" />
<path d="M720 239.2V200.8" stroke="var(--text)" stroke-width="3.5" stroke-dasharray="6 6" fill="none" />
<path d="M720 200.8L1240 98.4" stroke="var(--green)" stroke-width="6" fill="none" />
<circle cx="590" cy="264.8" r="8" fill="var(--green)" />
<circle cx="850" cy="213.6" r="8" fill="var(--quiet)" />
<circle cx="850" cy="175.2" r="9" fill="var(--green)" />
<circle cx="850" cy="156" r="9" fill="var(--text)" />
<text x="572" y="240" text-anchor="end" class="ax sm">Static (9k): $48k</text>
<text x="1264" y="106" class="g">True flex (2 sup.)</text>
<text x="1264" y="156" class="ax">Naive flex (1 sup.)</text>
<text x="850" y="114" text-anchor="middle" font-weight="600" class="sm">Actual $63k (+$1k U)</text>
<text x="876" y="254" class="ax sm">Naive $56k (wrong $7k U)</text>
<text x="702" y="186" text-anchor="end" font-weight="500" class="sm">+$6k step</text>
[phone]
svg h=480 w=820
<path class="gr" d="M140 60H740M140 140H740M140 220H740M140 300H740M140 380H740" />
<path d="M440 60V380" stroke="var(--line)" stroke-width="2" stroke-dasharray="8 8" fill="none" />
<path d="M140 40V380H740" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="126" y="70" text-anchor="end" class="ax sm">$80k</text>
<text x="126" y="150" text-anchor="end" class="ax sm">$67.5k</text>
<text x="126" y="230" text-anchor="end" class="ax sm">$55k</text>
<text x="126" y="310" text-anchor="end" class="ax sm">$42.5k</text>
<text x="126" y="390" text-anchor="end" class="ax sm">$30k</text>
<text x="140" y="424" text-anchor="middle" class="ax sm">6k</text>
<text x="440" y="424" text-anchor="middle" class="sm" font-weight="600">10k</text>
<text x="515" y="424" text-anchor="middle" class="sm" font-weight="600">11k</text>
<text x="740" y="424" text-anchor="middle" class="ax sm">14k</text>
<text x="440" y="468" text-anchor="middle" class="ax sm">Cartons packed</text>
<path d="M140 341.6L440 239.2" stroke="var(--green)" stroke-width="5.5" fill="none" />
<path d="M440 239.2L740 136.8" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="8 6" fill="none" />
<path d="M440 239.2V200.8" stroke="var(--text)" stroke-width="3" stroke-dasharray="5 5" fill="none" />
<path d="M440 200.8L740 98.4" stroke="var(--green)" stroke-width="5.5" fill="none" />
<circle cx="515" cy="213.6" r="7" fill="var(--quiet)" />
<circle cx="515" cy="175.2" r="8" fill="var(--green)" />
<circle cx="515" cy="156" r="8" fill="var(--text)" />
<text x="424" y="192" text-anchor="end" class="sm">+$6k step</text>
<text x="536" y="138" font-weight="600" class="sm">Actual $63k</text>
<text x="536" y="256" class="ax sm">Naive $56k</text>
<text x="160" y="114" class="g sm">True flex $62k ($1k U)</text>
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

</MultipleChoice>

---

## Standard Costs {/* #standard-costs */}

<Picture name="factory" />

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

<Picture name="calendar" />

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

</MultipleChoice>

#### Output Measured in Equivalent Units {/* #output-measured-in-equivalent-units */}

<Picture name="warehouse" />

The standard quantity allowed depends on the output of the period, and when a department has work in process at the start or end of the month, that output is not simply the units completed. A department that uses process costing measures it in **equivalent units of work done this period**, the figure the FIFO method uses, and the count can differ by input: materials are often added at the start of the process, while conversion (labor and overhead) happens evenly throughout. Work done on the beginning inventory in an earlier month does not count, because that month's variances already covered it.

Suppose Panda Industries' assembly department adds all materials at the start and converts evenly. In April it began with 400 crates, 40% converted, completed 2,000 crates, and ended with 300 crates, 50% converted. The work done in April was:

| Work | Materials | Conversion |
|---|---:|---:|
| Finish the 400 crates in beginning inventory | 0 | 240 |
| Start and complete 1,600 crates | 1,600 | 1,600 |
| Start the 300 crates in ending inventory | 300 | 150 |
| **Equivalent units of work done in April** | **1,900** | **1,990** |

<Picture name="factory-machine" />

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

<Picture name="workshop" />

The choice matters for two reasons. Measuring at purchase is the more common method and the better control, because it reports the variance when the purchasing manager acts, not weeks later when production happens to draw the materials, and it lets all raw materials be carried at standard. Measuring at use matches the variance to production, so the materials variances add up exactly to the difference between the actual cost of materials used and their standard cost. The \$40 difference between the two is the price variance on the 200 lbs still in the storeroom (200 × \$0.20). When purchases equal usage, the two methods give the same answer. Exam questions often give both quantities, so read whether the price variance is to be measured at purchase or at use.

```drawing
# Materials price variance uses quantity purchased or used; quantity variance always uses usage
text: Three-column direct materials variance diagram for Panda Industries (2,000 crates, standard 3 lbs per crate at $5.00 per lb = 6,000 lbs standard allowed; 6,500 lbs purchased at $5.20; 6,300 lbs used). Measuring price variance at purchase compares 6,500 lbs x $5.20 ($33,800) with 6,500 lbs x $5.00 ($32,500), giving $1,300 U. Measuring at use compares 6,300 lbs x $5.20 ($32,760) with 6,300 lbs x $5.00 ($31,500), giving $1,260 U; the $40 gap sits in the 200 lbs remaining in Raw Materials. The quantity variance compares 6,300 lbs used at $5.00 ($31,500) with 6,000 lbs allowed at $5.00 ($30,000), giving $1,500 U under either method.
svg h=500
<rect x="20" y="20" width="490" height="148" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="265" y="64" text-anchor="middle" font-weight="600" class="sm">At purchase: AQ(p) x AP</text>
<text x="265" y="106" text-anchor="middle" class="ax sm">6,500 lbs x $5.20</text>
<text x="265" y="146" text-anchor="middle" font-weight="600" class="g">$33,800</text>
<rect x="595" y="20" width="490" height="148" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="840" y="64" text-anchor="middle" font-weight="600" class="sm">Purchased at SP: AQ(p) x SP</text>
<text x="840" y="106" text-anchor="middle" class="ax sm">6,500 lbs x $5.00</text>
<text x="840" y="146" text-anchor="middle" font-weight="600" class="g">$32,500</text>
<path d="M510 94H595" stroke="var(--green)" stroke-width="4" fill="none" />
<rect x="1150" y="20" width="510" height="148" rx="14" fill="none" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="8 6" />
<text x="1405" y="68" text-anchor="middle" font-weight="600" class="g sm">MPV at purchase: $1,300 U</text>
<text x="1405" y="108" text-anchor="middle" class="ax sm">+$40 vs at use sits in 200 lbs</text>
<text x="1405" y="144" text-anchor="middle" class="ax sm">still in Raw Materials (200 x $0.20)</text>
<rect x="20" y="216" width="490" height="148" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="265" y="260" text-anchor="middle" font-weight="600" class="sm">At use: AQ(u) x AP</text>
<text x="265" y="302" text-anchor="middle" class="ax sm">6,300 lbs x $5.20</text>
<text x="265" y="342" text-anchor="middle" font-weight="600">$32,760</text>
<rect x="595" y="216" width="490" height="148" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="840" y="260" text-anchor="middle" font-weight="600" class="sm">Used at SP: AQ(u) x SP</text>
<text x="840" y="302" text-anchor="middle" class="ax sm">6,300 lbs x $5.00</text>
<text x="840" y="342" text-anchor="middle" font-weight="600">$31,500</text>
<rect x="1170" y="216" width="490" height="148" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="1415" y="260" text-anchor="middle" font-weight="600" class="sm">Standard allowed: SQ x SP</text>
<text x="1415" y="302" text-anchor="middle" class="ax sm">6,000 lbs (2k x 3) x $5.00</text>
<text x="1415" y="342" text-anchor="middle" font-weight="600">$30,000</text>
<path d="M265 364V418H832V364" stroke="var(--text)" stroke-width="4" fill="none" />
<path d="M848 364V418H1415V364" stroke="var(--green)" stroke-width="4" fill="none" />
<text x="548" y="468" text-anchor="middle" font-weight="600">MPV at use: $1,260 U</text>
<text x="1132" y="468" text-anchor="middle" font-weight="600" class="g">MQV (always usage): $1,500 U</text>
[phone]
table Direct materials variance | Computation | Result
- MPV (at purchase) | 6,500 x ($5.20 - $5.00) | $1,300 U
- MPV (at use) | 6,300 x ($5.20 - $5.00) | $1,260 U
- MQV (usage) | (6,300 - 6,000) x $5.00 | $1,500 U
small Difference ($40) = 200 lbs still in Raw Materials x $0.20 price gap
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

</MultipleChoice>

#### Recording Labor Variances {/* #recording-labor-variances */}

<Picture name="conveyor" />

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

</MultipleChoice>

### Variable Overhead Variances {/* #variable-overhead-variances */}

Variable overhead is applied on labor hours, so its variances mirror the labor variances:

$$
\text{Variable OH Spending Variance} = \text{Actual Variable OH} - (\text{AH} \times \text{Standard Variable OH Rate})
$$

$$
\text{Variable OH Efficiency Variance} = (\text{AH} - \text{SH Allowed}) \times \text{Standard Variable OH Rate}
$$

<Picture name="mixers" />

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

</MultipleChoice>

#### The Denominator Level and Variable Costing {/* #the-denominator-level-and-variable-costing */}

<Picture name="ledger" />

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

</MultipleChoice>

### Two-Way, Three-Way, and Four-Way Analysis {/* #two-way-three-way-and-four-way-analysis */}

Panda's actual overhead was \$42,820 (\$8,820 + \$34,000), and it applied 1,000 standard hours × \$38 (\$8 + \$30) = \$38,000, so overhead was **\$4,820 underapplied**. Exam questions combine the four overhead variances in different ways:

| Analysis | Variances | Panda |
|---|---|---|
| Four-way | Variable spending, variable efficiency, fixed spending, volume | \$420 U, \$400 U, \$1,000 U, \$3,000 U |
| Three-way | Spending (variable and fixed), efficiency, volume | \$1,420 U, \$400 U, \$3,000 U |
| Two-way | Budget (controllable), volume | \$1,820 U, \$3,000 U |

<Picture name="notes-check" />

The three-way **spending variance** is actual overhead minus the flexible budget for actual hours: \$42,820 - (\$33,000 + 1,050 × \$8) = **\$1,420 U**. The two-way **budget (controllable) variance** is actual overhead minus the flexible budget for standard hours allowed: \$42,820 - (\$33,000 + 1,000 × \$8) = **\$1,820 U**. Every version ends with the same volume variance, and every version adds up to the \$4,820 underapplied.

```drawing
# Four-way, three-way, and two-way overhead analyses all sum to $4,820 underapplied
text: Three-row aligned diagram showing how Panda Industries' $4,820 underapplied overhead ($42,820 actual minus $38,000 applied) groups under four-way, three-way, and two-way analysis. Four-way splits it into Variable OH Spending ($420 U), Fixed OH Spending ($1,000 U), Variable OH Efficiency ($400 U), and Production Volume ($3,000 U). Three-way merges the two spending variances into Total Spending ($1,420 U), keeping Efficiency ($400 U) and Production Volume ($3,000 U). Two-way merges Spending and Efficiency into the Budget or Controllable variance ($1,820 U), leaving the same Production Volume variance ($3,000 U).
svg h=500
<text x="20" y="106" font-weight="600">Four-way</text>
<text x="20" y="144" class="ax sm">(4 variances)</text>
<text x="20" y="250" font-weight="600">Three-way</text>
<text x="20" y="288" class="ax sm">(3 variances)</text>
<text x="20" y="394" font-weight="600">Two-way</text>
<text x="20" y="432" class="ax sm">(2 variances)</text>
<line x1="954" y1="36" x2="954" y2="452" stroke="var(--text)" stroke-width="3" stroke-dasharray="8 8" />
<rect x="240" y="58" width="220" height="104" rx="10" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="350" y="102" text-anchor="middle" font-weight="500" class="sm">VOH spend</text>
<text x="350" y="142" text-anchor="middle" class="ax sm">$420 U</text>
<rect x="468" y="58" width="264" height="104" rx="10" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="600" y="102" text-anchor="middle" font-weight="500" class="sm">FOH spend</text>
<text x="600" y="142" text-anchor="middle" class="ax sm">$1,000 U</text>
<rect x="740" y="58" width="206" height="104" rx="10" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="843" y="102" text-anchor="middle" font-weight="500" class="sm">VOH eff.</text>
<text x="843" y="142" text-anchor="middle" class="ax sm">$400 U</text>
<rect x="964" y="58" width="696" height="104" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="1312" y="102" text-anchor="middle" font-weight="600" class="sm">Production volume variance</text>
<text x="1312" y="142" text-anchor="middle" class="g sm">$3,000 U (same in all three)</text>
<rect x="240" y="202" width="492" height="104" rx="10" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="486" y="246" text-anchor="middle" font-weight="600" class="sm">Spending (VOH + FOH)</text>
<text x="486" y="286" text-anchor="middle" class="ax sm">$1,420 U ($420 + $1,000)</text>
<rect x="740" y="202" width="206" height="104" rx="10" fill="none" stroke="var(--text)" stroke-width="2.5" />
<text x="843" y="246" text-anchor="middle" font-weight="500" class="sm">Efficiency</text>
<text x="843" y="286" text-anchor="middle" class="ax sm">$400 U</text>
<rect x="964" y="202" width="696" height="104" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="1312" y="246" text-anchor="middle" font-weight="600" class="sm">Production volume variance</text>
<text x="1312" y="286" text-anchor="middle" class="g sm">$3,000 U</text>
<rect x="240" y="346" width="706" height="104" rx="10" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="593" y="390" text-anchor="middle" font-weight="600" class="sm">Budget (controllable) variance</text>
<text x="593" y="430" text-anchor="middle" class="ax sm">$1,820 U ($1,420 spend + $400 eff.)</text>
<rect x="964" y="346" width="696" height="104" rx="10" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="1312" y="390" text-anchor="middle" font-weight="600" class="sm">Production volume variance</text>
<text x="1312" y="430" text-anchor="middle" class="g sm">$3,000 U</text>
<text x="954" y="486" text-anchor="middle" class="ax sm">Actual OH $42,820 minus Applied OH $38,000 = $4,820 U underapplied across every row</text>
[phone]
table Method | Controllable part | Volume
- Four-way | $420 VSp + $1,000 FSp + $400 Eff | $3,000 U
- Three-way | $1,420 Spend + $400 Eff | $3,000 U
- Two-way | $1,820 Budget (controllable) | $3,000 U
small Every method sums to $4,820 U ($42,820 actual - $38,000 applied)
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
# Panda Industries' variances bridge $86,000 standard cost to $93,955 actual cost
text: Waterfall bridge walking Panda Industries' March manufacturing costs for 2,000 crates from the $86,000 standard cost allowed ($43 per crate) to $93,955 actual cost (with materials price measured at use, a net $7,955 unfavorable total variance). Materials variances add $2,760 U ($1,260 price plus $1,500 quantity), the favorable labor rate variance subtracts $525 F, labor and variable overhead efficiency variances add $1,300 U ($900 labor plus $400 VOH), variable and fixed overhead spending variances add $1,420 U ($420 VOH plus $1,000 FOH), and the production volume variance adds $3,000 U (200 fewer crates than the 2,200 denominator).
bridge h=440 $ min=84000
- (start) Standard // allowed | 86,000
- dark Materials // (P + Q) | +2,760
- green Labor // rate (F) | -525
- gray Labor & // VOH eff. | +1,300
- gray Overhead // spending | +1,420
- dark Prod. // volume | +3,000
- (total) Actual // cost | 93,955
small Materials at use ($1,260 P + $1,500 Q); efficiency ($900 DL + $400 VOH); OH spend ($420 VOH + $1,000 FOH)
[phone]
table Cost reconciliation (2,000 crates) | Variance
- Standard cost allowed (2k x $43) | $86,000
- Materials (price $1,260 U + qty $1,500 U) | +$2,760 U
- Labor rate variance | -$525 F
- Labor ($900 U) & VOH ($400 U) eff. | +$1,300 U
- VOH ($420 U) & FOH ($1,000 U) spend | +$1,420 U
- Production volume (200 crates) | +$3,000 U
- (double) Actual cost (at use) | $93,955
small Net total variance is $7,955 U ($7,995 U if MPV is taken at purchase)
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

</MultipleChoice>

### Disposing of Variances at Period-End {/* #disposing-of-variances-at-period-end */}

<Picture name="empty-warehouse" />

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

</MultipleChoice>

### Variances for Batch-Level Costs {/* #variances-for-batch-level-costs */}

<Picture name="three-folders" />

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

</MultipleChoice>
