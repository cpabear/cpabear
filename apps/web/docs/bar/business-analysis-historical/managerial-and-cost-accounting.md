---
uid: bar-managerial-and-cost-accounting
description: "Cost behavior, the high-low method, breakeven and CVP analysis, and an introduction to costing. Free BAR chapter with practice questions."
---

# Managerial and Cost Accounting

<Picture name="factory" />

Financial accounting reports to outsiders under GAAP. Managerial and cost accounting serves the people inside the business: it measures what products, services, and activities cost so that managers can plan, set prices, and control operations. Almost every tool it offers starts from one question: how does a cost behave when activity changes?

The BAR blueprint covers managerial and cost accounting in Area I, Group A, Topic 3, with four representative tasks. This chapter serves the first, at the **Application** skill level: "Calculate fixed, variable and mixed costs." It also covers cost-volume-profit (CVP) analysis, which puts that cost behavior to work and whose breakeven calculations the blueprint also lists under budgeting and planning. The other three tasks have chapters of their own. [Job Order and Process Costing](./costing-methods.md) and [Activity-Based, Absorption, and Variable Costing](./activity-based-and-variable-costing.md) cover the task to "Describe and use the different costing methods including absorption, variable, activity-based, process and job order costing," and [Variance Analysis](./variance-analysis.md) and [Mix, Yield, and Sales Variances](./mix-yield-and-sales-variances.md) cover the two Analysis tasks: deriving the right variance analysis for a business scenario, and interpreting sales results by price, volume, and mix.

The chapter begins with how costs are classified, then shows how to split a mixed cost into its fixed and variable parts with the high-low method, and then uses those parts in CVP analysis to find the breakeven point, the volume needed for a target profit, and the margin of safety. It ends with short guides to the two chapters that follow and a summary of formulas.

---

## Cost Classifications {/* #cost-classifications */}

Before choosing a costing method, you need to know how each cost behaves when activity changes.

### Fixed, Variable, and Mixed Costs {/* #fixed-variable-and-mixed-costs */}

| Cost Behavior | Definition | Example |
|---|---|---|
| **Fixed** | Total cost stays the same within the relevant range, whatever the activity level | Annual building lease of \$120,000 |
| **Variable** | Total cost changes in direct proportion to activity | Direct materials at \$4 per unit |
| **Mixed (semi-variable)** | Has both a fixed component and a variable component | Utility bill with a \$500 base charge plus \$0.08 per machine-hour |
| **Step-fixed** | Fixed over a range of activity, then jumps to a new level once a threshold is crossed | One supervisor per 30 employees; a second is hired at employee 31 |

The **relevant range** is the band of activity over which these patterns hold. Outside it, a "fixed" cost such as rent may change because the company needs another building.

```drawing
id: FIG-BAR-00014
# Four ways a total cost can move
text: Four small graphs of total cost as activity rises. A fixed cost, the $120,000 lease, stays flat. A variable cost, $4 a unit, rises from zero. A mixed cost, the utility bill, starts at $500 and rises $0.08 an hour. A step-fixed cost stays flat and then jumps, as when each 30 employees need another supervisor.
svg h=440
<path d="M2 0V262H360M442 0V262H800M882 0V262H1240M1322 0V262H1680" fill="none" stroke="var(--line)" stroke-width="3" />
<path d="M2 90H350M442 262L790 40M882 190L1230 60M1322 206H1436V136H1550V66H1670" fill="none" stroke="var(--green)" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" />
<text x="0" y="334" font-weight="500">Fixed</text><text class="ax" x="0" y="380">A $120,000 lease</text>
<text x="440" y="334" font-weight="500">Variable</text><text class="ax" x="440" y="380">$4 a unit</text>
<text x="880" y="334" font-weight="500">Mixed</text><text class="ax" x="880" y="380">$500, and $0.08</text><text class="ax" x="880" y="426">an hour</text>
<text x="1320" y="334" font-weight="500">Step-fixed</text><text class="ax" x="1320" y="380">A supervisor for</text><text class="ax" x="1320" y="426">each 30 people</text>
[phone]
svg h=760 w=760
<path d="M2 0V202H340M422 0V202H760M2 400V602H340M422 400V602H760" fill="none" stroke="var(--line)" stroke-width="3" />
<path d="M2 80H330M422 202L750 30M2 540L330 440M422 560H530V500H638V440H750" fill="none" stroke="var(--green)" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" />
<text x="0" y="262" font-weight="500">Fixed</text><text class="ax" x="0" y="308">A $120,000 lease</text>
<text x="420" y="262" font-weight="500">Variable</text><text class="ax" x="420" y="308">$4 a unit</text>
<text x="0" y="662" font-weight="500">Mixed</text><text class="ax" x="0" y="708">$500, and $0.08</text><text class="ax" x="0" y="754">an hour</text>
<text x="420" y="662" font-weight="500">Step-fixed</text><text class="ax" x="420" y="708">A supervisor for</text><text class="ax" x="420" y="754">each 30 people</text>
```

:::tip[Exam Tip]

On a per-unit basis the behavior flips. Fixed cost per unit **falls** as volume rises, because the same total is spread over more units, while variable cost per unit **stays constant**. Questions often test whether you can tell total behavior from per-unit behavior.

:::

<MultipleChoice id="MCQ-BAR-00057">

At its normal volume of 4,000 kayaks a month, Bear Co.'s monthly assembly costs are \$480,000 for components (variable), \$60,000 for the factory lease (fixed), \$24,000 for supervisors, and \$13,000 for utilities. Bear needs one supervisor, paid \$6,000 a month, for each 1,000 kayaks of monthly volume or part of 1,000. Utilities are a mixed cost: \$5,000 a month plus \$2 per kayak. What total assembly cost should Bear budget for a month in which it makes 4,500 kayaks?

- \$638,000
  > This holds supervisors at \$24,000 as if they were a fixed cost. Supervision is step-fixed, and 4,500 kayaks cross the 4,000 threshold, so Bear needs a fifth supervisor.
- \$641,000
  > This raises supervision in proportion to volume (\$24,000 × 4,500 ÷ 4,000 = \$27,000), as if it were variable. A step cost jumps by a whole supervisor's \$6,000.
- [o] \$644,000
  > Components are \$120 × 4,500 = \$540,000, the lease \$60,000, supervisors 5 × \$6,000 = \$30,000, and utilities \$5,000 + \$9,000 = \$14,000.
- \$649,125
  > This multiplies the \$577,000 total by 4,500 ÷ 4,000, which treats every cost as variable. Only the components and the variable part of utilities rise in proportion to volume.

Budget each cost by its behavior. Components are variable at \$480,000 ÷ 4,000 = \$120 a kayak, or \$540,000. The lease stays at \$60,000. Supervision steps up to five supervisors, because 4,500 kayaks is more than 4,000, so it is \$30,000. Utilities are \$5,000 + (\$2 × 4,500) = \$14,000. The total is \$644,000. Cost per kayak falls from \$144.25 at 4,000 kayaks to about \$143.11 at 4,500, because the fixed costs are spread over more units.

```drawing
id: FIG-BAR-00501
# Each cost answers the extra 500 kayaks in its own way
text: A table. Components, $120 each, 4,000 kayaks: $480,000; 4,500 kayaks: $540,000. Factory lease, 4,000 kayaks: 60,000; 4,500 kayaks: 60,000. Supervisors, $6,000 each, 4,000 kayaks: 24,000; 4,500 kayaks: 30,000. Utilities, 4,000 kayaks: 13,000; 4,500 kayaks: 14,000. Total, 4,000 kayaks: $577,000; 4,500 kayaks: $644,000.
table Assembly cost | 4,000 kayaks | 4,500 kayaks
- Components, $120 each | $480,000 | $540,000
- Factory lease | 60,000 | 60,000
- Supervisors, $6,000 each | 24,000 | __30,000__
- Utilities | 13,000 | 14,000
- (total) Total | $577,000 | $644,000
[phone]
table Kayaks | 4,000 | 4,500
- Components | $480,000 | $540,000
- Lease | 60,000 | 60,000
- Supervisors | 24,000 | __30,000__
- Utilities | 13,000 | 14,000
- (total) Total | $577,000 | $644,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00058">

Panda Industries makes one product. At 20,000 units a month, its total manufacturing cost is \$500,000, of which \$200,000 is fixed and the rest is variable. Its relevant range is 15,000 to 30,000 units a month. What will Panda's manufacturing cost per unit be in a month in which it makes 16,000 units?

- \$15.00
  > This is the variable cost per unit alone (\$300,000 ÷ 20,000). Each unit also carries a share of the \$200,000 of fixed cost, \$12.50 at 16,000 units.
- \$25.00
  > This holds cost per unit at its 20,000-unit level, as if every cost were variable. At 16,000 units the same \$200,000 of fixed cost is spread over fewer units, so fixed cost per unit rises.
- [o] \$27.50
  > Variable cost is \$15.00 a unit, and fixed cost is \$200,000 ÷ 16,000 = \$12.50 a unit.
- \$31.25
  > This divides the whole \$500,000 by 16,000 units, as if every cost were fixed. Variable cost falls to \$240,000 when Panda makes 4,000 fewer units.

Within the relevant range, total fixed cost stays at \$200,000 and variable cost per unit stays at \$15.00 (\$300,000 ÷ 20,000). At 16,000 units, total cost is \$200,000 + (16,000 × \$15.00) = \$440,000, or \$27.50 a unit, up from \$25.00 at 20,000 units. Per-unit cost rises as volume falls because fixed cost per unit rises; variable cost per unit does not change.

```drawing
id: FIG-BAR-00502
# With fewer units, each one carries more fixed cost
text: Bars to compare. One of 20,000 units: $25.00: $15.00 (variable) and $10.00 (fixed). One of 16,000 units: $27.50: $15.00 (variable) and $12.50 (fixed).
stack max=27.5 One of 20,000 units: $25.00
- gray 15 $15.00 ;; Variable
- dark 10 $10.00 ;; Fixed
stack max=27.5 One of 16,000 units: $27.50
- gray 15 $15.00 ;; Variable
- green 12.5 $12.50 ;; Fixed
```

</MultipleChoice>

### Direct and Indirect Costs {/* #direct-and-indirect-costs */}

| Classification | Definition | Example |
|---|---|---|
| **Direct cost** | Can be traced to a specific cost object economically and conveniently | Wood used in a furniture product line |
| **Indirect cost** | Cannot be conveniently traced, so it must be allocated | Factory rent shared by all product lines |

Whether a cost is direct or indirect depends on the **cost object** (the product, department, or activity being costed). A department manager's salary is a direct cost of the department but an indirect cost of each product the department makes.

For decisions, one more classification matters: a cost is **relevant** only if it differs between the alternatives being considered. Sunk costs, already incurred, never are. The [Investment Alternatives](../business-analysis-prospective/investment-alternatives.md) chapter applies this idea to make-or-buy and replacement decisions.

<MultipleChoice id="MCQ-BAR-00059">

Polar Inc. makes ice cream in two departments, Mixing and Freezing, and each department works on every flavor Polar sells. Polar costs both its departments and its flavors. Which of the following is a direct cost of the Mixing Department but an indirect cost of each flavor?

- Cream added to each batch of a flavor
  > Cream can be traced to the batches of each flavor, so it is a direct cost of the flavor as well as of the department.
- Rent on the factory that both departments share
  > Rent is shared by both departments, so it is indirect even to the Mixing Department and has to be allocated.
- Depreciation of the Freezing Department's equipment
  > This is a direct cost of the Freezing Department, not of Mixing. It is also indirect to each flavor.
- [o] Salary of the Mixing Department supervisor
  > The salary belongs entirely to the Mixing Department, but the supervisor oversees every flavor, so it cannot be traced to any one flavor and must be allocated.

Direct and indirect describe a cost's relationship to a cost object, so the same cost can be both. The Mixing supervisor's salary traces entirely to the Mixing Department, which makes it direct to the department, but it supports all the flavors at once, which makes it indirect to each flavor. Cream is direct to both cost objects, factory rent is indirect to both, and the Freezing Department's depreciation belongs to a different department.

```drawing
id: FIG-BAR-00503
# Direct or indirect depends on what you are costing
text: A table. Cream, To the Mixing Department: Direct; To a flavor: Direct. Mixing supervisor's salary, To the Mixing Department: Direct; To a flavor: Indirect. Factory rent, To the Mixing Department: Indirect; To a flavor: Indirect.
table Cost | To the Mixing Department | To a flavor
- Cream | Direct | Direct
- Mixing supervisor's salary | __Direct__ | __Indirect__
- Factory rent | Indirect | Indirect
[phone]
table Cost | To Mixing | To a flavor
- Cream | Direct | Direct
- Mixing supervisor | __Direct__ | __Indirect__
- Factory rent | Indirect | Indirect
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00060">

Kodiak Partners can buy 5,000 brackets or make them for \$8 a unit of direct materials and direct labor plus \$5,000 for a fixture used only for this order. Making them would use a machine bought two years ago for \$60,000, now carried at \$36,000, with depreciation of \$12,000 a year and no other use or resale value. The brackets would be allocated \$10,000 of plant overhead, which would not change in total. What total cost of making the brackets is relevant to the decision?

- [o] \$45,000
  > Only costs that differ between making and buying are relevant: \$40,000 of materials and labor (5,000 × \$8) and the \$5,000 fixture, which Kodiak would buy only to make the brackets.
- \$55,000
  > This adds the \$10,000 of allocated plant overhead. Total plant overhead is the same whether Kodiak makes or buys, so the allocation only moves existing cost around.
- \$57,000
  > This adds a year's depreciation on the machine. Depreciation spreads a cost already incurred, and it will be recorded either way.
- \$81,000
  > This adds the machine's \$36,000 carrying amount. The machine was paid for two years ago and has no other use or resale value, so its cost is sunk.

A cost is relevant only if it differs between the alternatives. Making the brackets adds \$40,000 of direct materials and direct labor and the \$5,000 fixture, a total of \$45,000, which Kodiak would compare with the supplier's price. The machine's original cost, carrying amount, and depreciation are sunk: they were incurred, or will be recorded, whatever Kodiak decides. The allocated plant overhead does not change in total, so it is not relevant either.

```drawing
id: FIG-BAR-00504
# Only the money that making the brackets would add
text: A table. Materials and labor, 5,000 at $8, Amount: $40,000; Changes?: Yes. The fixture, Amount: 5,000; Changes?: Yes. The machine, already bought, Amount: 36,000; Changes?: No. Allocated overhead, Amount: 10,000; Changes?: No. Relevant, Amount: $45,000.
table Cost | Amount | Changes?
- Materials and labor, 5,000 at $8 | $40,000 | __Yes__
- The fixture | 5,000 | __Yes__
- The machine, already bought | 36,000 | No
- Allocated overhead | 10,000 | No
- (total) Relevant | $45,000 |
[phone]
table Cost | Amount | Changes?
- Materials and labor | $40,000 | __Yes__
- The fixture | 5,000 | __Yes__
- The old machine | 36,000 | No
- Overhead | 10,000 | No
- (total) Relevant | $45,000 |
```

</MultipleChoice>

### Traceable and Common Fixed Costs {/* #traceable-and-common-fixed-costs */}

<Picture name="shops" />

The direct and indirect distinction matters most for fixed costs when a company reports by segment, such as a product line, a division, or a store. A **traceable fixed cost** exists because of the segment and would go away in time if the segment did: the product line's advertising, its manager's salary, equipment used only for it. A **common fixed cost** supports several segments and would remain if any one of them were dropped, such as headquarters rent or the chief executive's salary. A segment income statement in contribution format subtracts only the segment's traceable fixed costs:

$$
\text{Segment Margin} = \text{Contribution Margin} - \text{Traceable Fixed Costs}
$$

Segment margin is the best measure of a segment's long-run profitability, because it charges the segment only with costs it causes. Allocating common costs as well can make a profitable segment look like a loser. Bear Co.'s canoe line has sales of \$400,000 and variable costs of \$260,000, a contribution margin of \$140,000. Its traceable fixed costs are \$90,000, so its segment margin is \$50,000. After \$70,000 of allocated common costs, the line shows a loss of \$20,000, but dropping it would cost Bear \$140,000 of contribution margin to save at most \$90,000, and the \$70,000 of common costs would simply be allocated to the other lines.

<Picture name="canoe-machine" />

A traceable cost is not always avoidable. Depreciation on equipment used only by the line is traceable, but if the equipment has no other use and no resale value, the cost is sunk and continues whether the line is kept or dropped. For a keep-or-drop decision, compare the contribution margin lost with the fixed costs that would actually be avoided.

```drawing
id: FIG-BAR-00015
# Dropping the canoe line loses more than it saves
text: What Bear Co. gives up and saves if it drops its canoe line. It loses $140,000 of contribution margin. It saves at most $90,000, the line's own fixed costs. The $70,000 of common costs that were allocated to the line stay.
stack max=160000 What Bear would lose
- dark 140000 $140,000 ;; Contribution margin
stack max=160000 What Bear would save
- green 90000 $90,000 ;; The line's own fixed costs
- (hatch) 70000 $70,000 ;; Common costs, which stay
```

<MultipleChoice id="MCQ-BAR-00061">

Panda Industries reports its results by product line. In Year 2, its Outdoor line had sales of \$900,000, variable manufacturing costs of \$420,000, and sales commissions of \$60,000. Fixed costs traceable to the line were \$250,000, and Panda allocated \$150,000 of common corporate costs to it. What was the Outdoor line's segment margin for Year 2?

- \$20,000
  > This also deducts the \$150,000 of allocated common costs. Those costs would remain if the line were dropped, so segment margin stops after the traceable fixed costs.
- [o] \$170,000
  > The contribution margin is \$900,000 - \$420,000 - \$60,000 = \$420,000, and subtracting the \$250,000 of traceable fixed costs leaves \$170,000.
- \$230,000
  > This leaves out the sales commissions. Commissions vary with sales, so they are deducted, with the variable manufacturing costs, to reach the contribution margin.
- \$420,000
  > This is the line's contribution margin. Segment margin also deducts the \$250,000 of fixed costs that exist because of the line.

Segment margin is the contribution margin less the fixed costs traceable to the segment. The Outdoor line's variable costs are the \$420,000 of manufacturing costs and the \$60,000 of commissions, so its contribution margin is \$420,000, and its segment margin is \$420,000 - \$250,000 = \$170,000. After the \$150,000 of allocated common costs, the line would show \$20,000 of operating income, but that figure depends on how Panda chose to allocate costs it would incur anyway.

```drawing
id: FIG-BAR-00505
# Segment margin stops before the common costs
text: A running total: Sales, $900,000; variable manufacturing, minus $420,000; commissions, minus $60,000; traceable fixed costs, minus $250,000; segment margin, $170,000. The $150,000 of common costs comes after the segment margin.
bridge h=360 $
- (start) Sales | 900000
- Variable // manufacturing | -420000
- Commissions | -60000
- Traceable // fixed costs | -250000
- (total) Segment // margin | 170000
small The $150,000 of common costs comes after the segment margin.
[phone]
table | Amount
- Sales | $900,000
- Variable manufacturing | (420,000)
- Commissions | (60,000)
- Traceable fixed costs | (250,000)
- (total) Segment margin | $170,000
small The $150,000 of common costs comes after the segment margin.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00062">

Grizzly Inc.'s cooler line has sales of \$300,000, variable costs of \$180,000, traceable fixed costs of \$100,000, and allocated common costs of \$45,000, an operating loss of \$25,000. The traceable fixed costs include \$30,000 of depreciation on equipment with no other use or resale value; the rest would be eliminated with the line. Common costs would not change. What would be the effect on Grizzly's total operating income if it dropped the line?

- (\$120,000)
  > This counts the contribution margin lost but no costs saved. The \$70,000 of traceable fixed costs other than depreciation would be eliminated with the line.
- [o] (\$50,000)
  > Grizzly would lose \$120,000 of contribution margin and save \$70,000 of avoidable fixed costs. The depreciation and the common costs would continue.
- (\$20,000)
  > This is the line's segment margin, which assumes all \$100,000 of traceable fixed costs would be saved. The \$30,000 of depreciation on equipment with no other use or resale value continues either way.
- \$25,000
  > This assumes the reported loss would disappear with the line. The \$45,000 of allocated common costs would be charged to the other lines, and the line's \$50,000 of contribution margin above its avoidable costs would be lost.

Dropping the line gives up its contribution margin, \$300,000 - \$180,000 = \$120,000, and avoids only the fixed costs that would actually go away, \$100,000 - \$30,000 = \$70,000. Total operating income falls by \$50,000. The equipment's depreciation is traceable to the line but not avoidable, and the common costs stay with the company whatever it decides about the line.

```drawing
id: FIG-BAR-00506
# Dropping the coolers gives up more than it saves
text: Bars to compare. What Grizzly would lose: $120,000 (contribution margin). What Grizzly would save: $70,000 (avoidable fixed costs) and $50,000 short. The $30,000 of depreciation and $45,000 of common costs stay.
stack max=120000 What Grizzly would lose
- gray 120000 $120,000 ;; Contribution margin
stack max=120000 What Grizzly would save
- green 70000 $70,000 ;; Avoidable fixed costs
- (hatch) 50000 $50,000 short
small The $30,000 of depreciation and $45,000 of common costs stay.
```

</MultipleChoice>

---

## Separating Mixed Costs: The High-Low Method {/* #separating-mixed-costs-the-high-low-method */}

To budget a mixed cost, you need its fixed and variable parts. The high-low method estimates them from two observations: the periods with the highest and lowest **activity** (not the highest and lowest cost).

$$
\text{Variable Cost per Unit} = \frac{\text{Cost at High Activity} - \text{Cost at Low Activity}}{\text{High Activity} - \text{Low Activity}}
$$

Once the variable rate is known, solve for fixed cost at either point:

$$
\text{Fixed Cost} = \text{Total Cost} - (\text{Variable Rate} \times \text{Activity Level})
$$

### Worked Example: Bear Co. Utilities {/* #worked-example-bear-co-utilities */}

Bear Co. recorded these utility costs over six months:

| Month | Machine-Hours | Utility Cost |
|---|--:|--:|
| January | 2,000 | \$2,100 |
| February | 3,200 | \$2,860 |
| March | 2,800 | \$2,580 |
| April | 4,000 | \$3,300 |
| May | 1,600 | \$1,860 |
| June | 3,600 | \$3,060 |

The high point is April (4,000 hours, \$3,300) and the low point is May (1,600 hours, \$1,860).

$$
\text{Variable Rate} = \frac{\$3{,}300 - \$1{,}860}{4{,}000 - 1{,}600} = \frac{\$1{,}440}{2{,}400} = \$0.60 \text{ per machine-hour}
$$

$$
\text{Fixed Cost} = \$3{,}300 - (\$0.60 \times 4{,}000) = \$3{,}300 - \$2{,}400 = \$900
$$

The cost formula is **Total Utility Cost = \$900 + \$0.60 per machine-hour**. Using the low point gives the same answer: \$1,860 - (\$0.60 × 1,600) = \$900. To budget a month with 3,000 machine-hours, Bear Co. would expect \$900 + \$1,800 = \$2,700.

The method is quick, but it uses only two data points, so one unusual month can distort the estimate. Regression analysis uses every observation and is more accurate (see the [worked regression example](../business-analysis-prospective/budgeting-forecasting-and-projection.md#forecasting-techniques)). The exam tests both, with high-low appearing most often in calculations.

```drawing
id: FIG-BAR-00016
# Only April and May set the line
text: Bear Co.'s six months of utility costs against machine-hours. The high-low line runs through the lowest month, May, at 1,600 hours and $1,860, and the highest, April, at 4,000 hours and $3,300. Carried back to zero hours, it meets the axis at $900, the fixed cost. The other four months lie close to the line but do not set it.
chart h=500 x=0..4400 y=0..4000:1000 $ xt="0 0, 1000 1, 2000 2, 3000 3, 4000 4"
- line gray 0,900 4000,3300
- dot gray 2000,2100
- dot gray 2800,2580
- dot gray 3200,2860
- dot gray 3600,3060
- dot green 1600,1860 at=1650,1350 ;; May: $1,860
- dot green 4000,3300 at=3560,3750 ;; April: $3,300
- dot dark 0,900 at=100,350 ;; Fixed cost: $900
small Utility cost, by thousands of machine-hours
[phone]
chart h=560 x=0..4400 y=0..4000:1000 $ xt="0 0, 1000 1, 2000 2, 3000 3, 4000 4"
- line gray 0,900 4000,3300
- dot gray 2000,2100
- dot gray 2800,2580
- dot gray 3200,2860
- dot gray 3600,3060
- dot green 1600,1860 at=1700,1350 ;; May: $1,860
- dot green 4000,3300 at=2900,3750 ;; April: $3,300
- dot dark 0,900 at=150,350 ;; Fixed cost: $900
small Utility cost, by thousands of machine-hours
```

<MultipleChoice id="MCQ-BAR-00063">

Cub Co. recorded the following maintenance costs for the first five months of Year 2:

| Month | Machine hours | Maintenance cost |
|---|---:|---:|
| January | 6,000 | \$25,200 |
| February | 4,000 | 20,000 |
| March | 8,000 | 33,500 |
| April | 9,000 | 32,500 |
| May | 4,500 | 19,500 |

Using the high-low method, what amount should Cub budget for maintenance cost in a month with 7,000 machine hours?

- \$17,500
  > This is only the variable part, 7,000 hours × \$2.50. The high-low method also gives a fixed cost of \$10,000 a month, which belongs in the budget.
- \$25,278
  > This treats maintenance as entirely variable, at April's average of about \$3.61 per hour (\$32,500 ÷ 9,000). A mixed cost has a fixed part, so its average cost per hour changes with volume.
- [o] \$27,500
  > The variable rate is (\$32,500 - \$20,000) ÷ (9,000 - 4,000) = \$2.50 per hour, and fixed cost is \$32,500 - \$22,500 = \$10,000. The budget is \$10,000 + (\$2.50 × 7,000).
- \$29,500
  > This uses March and May, the months with the highest and lowest cost, which gives \$4.00 per hour and \$1,500 of fixed cost. The high-low method uses the months with the highest and lowest activity.

The high and low points are chosen by activity: April (9,000 hours, \$32,500) and February (4,000 hours, \$20,000). The variable rate is \$12,500 ÷ 5,000 = \$2.50 per machine hour, and fixed cost is \$32,500 - (\$2.50 × 9,000) = \$10,000, which the low point confirms: \$20,000 - (\$2.50 × 4,000) = \$10,000. A month with 7,000 hours should cost \$10,000 + \$17,500 = \$27,500. March has the highest cost, perhaps because of a repair, but not the highest activity, which is why the method picks its points by hours rather than by cost.

```drawing
id: FIG-BAR-00507
# March cost the most, but April had the most hours
text: Cub Co.'s five months of maintenance cost against machine hours. The high-low line runs through the month with the fewest hours, February, at 4,000 hours and $20,000, and the one with the most, April, at 9,000 hours and $32,500. March, at 8,000 hours and $33,500, lies above the line and does not set it. At 7,000 hours, the line gives $27,500.
chart h=520 x=0..10000 y=0..40000:10000 $ xt="0 0, 2000 2, 4000 4, 6000 6, 7000 7, 9000 9"
- line gray 0,10000 9000,32500
- dot gray 6000,25200
- dot gray 4500,19500
- dot green 4000,20000 at=2500,25500 ;; February: $20,000
- dot green 9000,32500 at=8300,25500 ;; April: $32,500
- dot dark 8000,33500 at=6600,37000 ;; March: $33,500
- dot dark 7000,27500 at=6600,15500 ;; 7,000 hours: $27,500
small Maintenance cost, by thousands of machine hours
[phone]
chart h=580 x=0..10000 y=0..40000:10000 $ xt="0 0, 2000 2, 4000 4, 7000 7, 9000 9"
- line gray 0,10000 9000,32500
- dot gray 6000,25200
- dot gray 4500,19500
- dot green 4000,20000 at=200,27000 ;; February: $20,000
- dot green 9000,32500
- dot dark 8000,33500 at=3900,37000 ;; March: $33,500
- dot dark 7000,27500 at=3500,12500 ;; 7,000 hours: $27,500
small Maintenance cost, by thousands of machine hours. The last dot is April.
```

</MultipleChoice>

### High-Low With Per-Unit Data {/* #high-low-with-per-unit-data */}

<Picture name="trend" />

Cost data sometimes comes as an average cost per unit at each activity level rather than as a total. The averages cannot go into the high-low formula directly. Average cost per unit falls as volume rises, because the fixed cost is spread over more units, so the difference between two averages is not the variable rate. Convert each average back to a total cost by multiplying it by its activity level, and then apply the high-low method to the totals.

Bear Co.'s maintenance cost averaged \$5.00 per machine hour in a month with 10,000 hours and \$4.40 per hour in a month with 15,000 hours, its lowest and highest months of activity. The totals are \$50,000 and \$66,000, so the variable rate is \$16,000 ÷ 5,000 = \$3.20 per hour, and fixed cost is \$50,000 - (\$3.20 × 10,000) = \$18,000 a month. A month with 12,000 hours should cost \$18,000 + (\$3.20 × 12,000) = \$56,400, or \$4.70 an hour. Neither average is the variable rate, and multiplying 12,000 hours by either of them would misstate the budget.

<MultipleChoice id="MCQ-BAR-00064">

Sun Bear Co.'s shipping cost averaged \$9.00 per order in a month in which it shipped 2,000 orders and \$7.50 per order in a month in which it shipped 3,200 orders. These were its lowest and highest months of activity, and both fall within its relevant range. Sun Bear's average sale is \$120 per order. Using the high-low method, what amount should Sun Bear budget for shipping cost in a month with 2,800 orders?

- [o] \$22,000
  > The totals are \$18,000 and \$24,000, so the variable rate is \$6,000 ÷ 1,200 = \$5.00 an order, and fixed cost is \$18,000 - \$10,000 = \$8,000. The budget is \$8,000 + (\$5.00 × 2,800).
- \$22,400
  > This interpolates the average cost per order between \$9.00 and \$7.50, which gives \$8.00 at 2,800 orders. Average cost does not change in a straight line with volume; the high-low method works with total cost.
- \$23,100
  > This multiplies 2,800 orders by the mean of the two averages, \$8.25. Each average includes a share of fixed cost, so neither one, nor their mean, is a variable rate.
- \$25,200
  > This treats the \$9.00 average at 2,000 orders as a variable rate. That average includes \$4.00 an order of fixed cost, which does not grow with the number of orders.

Convert the averages to totals first: 2,000 × \$9.00 = \$18,000 and 3,200 × \$7.50 = \$24,000. The variable rate is (\$24,000 - \$18,000) ÷ (3,200 - 2,000) = \$5.00 an order, and fixed cost is \$18,000 - (\$5.00 × 2,000) = \$8,000 a month, which the high point confirms: \$24,000 - \$16,000 = \$8,000. A month with 2,800 orders should cost \$8,000 + \$14,000 = \$22,000, about \$7.86 an order. The average sale per order is not needed.

```drawing
id: FIG-BAR-00508
# The same $8,000 sits in every month's shipping cost
text: Bars to compare. 2,000 orders at $9.00: $18,000: $8,000 (fixed) and $10,000 (2,000 at $5.00). 3,200 orders at $7.50: $24,000: $8,000 (fixed) and $16,000 (3,200 at $5.00). 2,800 orders: $22,000: $8,000 (fixed) and $14,000 (2,800 at $5.00).
stack max=24000 2,000 orders at $9.00: $18,000
- dark 8000 $8,000 ;; Fixed
- gray 10000 $10,000 ;; 2,000 at $5.00
stack max=24000 3,200 orders at $7.50: $24,000
- dark 8000 $8,000 ;; Fixed
- gray 16000 $16,000 ;; 3,200 at $5.00
stack max=24000 2,800 orders: __$22,000__
- dark 8000 $8,000 ;; Fixed
- green 14000 $14,000 ;; 2,800 at $5.00
```

</MultipleChoice>

---

## Cost-Volume-Profit (CVP) Analysis {/* #cost-volume-profit-cvp-analysis */}

<Picture name="jar-over" />

CVP analysis asks how operating income changes when volume, price, or costs change. It rests on the **contribution margin (CM)**: what remains of each sales dollar after variable costs, available first to cover fixed costs and then to provide profit.

$$
\text{CM per Unit} = \text{Selling Price} - \text{Variable Cost per Unit}
$$

$$
\text{CM Ratio} = \frac{\text{CM per Unit}}{\text{Selling Price}}
$$

The **breakeven point** is the volume at which CM exactly covers fixed costs. Adding a target profit to the numerator gives the volume needed to earn it. The **margin of safety** measures how far sales could fall before the company reaches breakeven.

$$
\text{Breakeven (units)} = \frac{\text{Total Fixed Costs}}{\text{CM per Unit}}
$$

$$
\text{Breakeven (dollars)} = \frac{\text{Total Fixed Costs}}{\text{CM Ratio}}
$$

$$
\text{Units for Target Profit} = \frac{\text{Fixed Costs} + \text{Target Profit}}{\text{CM per Unit}}
$$

$$
\text{Margin of Safety} = \text{Budgeted (or Actual) Sales} - \text{Breakeven Sales}
$$

$$
\text{Margin of Safety \%} = \frac{\text{Margin of Safety}}{\text{Budgeted (or Actual) Sales}}
$$

<MultipleChoice id="MCQ-BAR-00065">

Grizzly Inc. sells a camp stove for \$50 a unit. Variable manufacturing cost is \$15 a unit, and Grizzly pays its sales staff a commission of 10% of the selling price. Fixed costs are \$420,000 a year, and Grizzly's target operating income for the year is \$60,000. What is Grizzly's breakeven point in sales dollars?

- \$600,000
  > This leaves out the sales commission, giving a contribution margin of \$35 and a CM ratio of 70%. The commission rises with each sale, so it is a variable cost.
- [o] \$700,000
  > The contribution margin is \$50 - \$15 - \$5 commission = \$30, a CM ratio of 60%, so breakeven is \$420,000 ÷ 0.60.
- \$800,000
  > This adds the \$60,000 target operating income to fixed costs, which gives the sales needed to earn the target. At breakeven, operating income is zero.
- \$1,050,000
  > This divides fixed costs by the variable cost ratio of 40% (\$20 ÷ \$50) instead of the CM ratio of 60%.

The commission is 10% × \$50 = \$5 a unit, so total variable cost is \$15 + \$5 = \$20 and the contribution margin is \$30 a unit. The CM ratio is \$30 ÷ \$50 = 60%, and breakeven sales are \$420,000 ÷ 0.60 = \$700,000. As a check, breakeven in units is \$420,000 ÷ \$30 = 14,000 stoves, and 14,000 × \$50 = \$700,000. The target operating income is not used: breakeven is the point at which operating income is zero.

```drawing
id: FIG-BAR-00509
# Each $50 stove leaves $30 for fixed costs
text: A bar. One stove: $15 (manufacturing), $30, or 60% (contribution margin) and $5 (commission). At 60 cents a sales dollar, $420,000 of fixed costs takes $700,000 of sales.
stack max=50 One stove
- gray 15 $15 ;; Manufacturing
- green 30 $30, or 60% ;; Contribution margin
- dark 5 $5 ;; Commission
small At 60 cents a sales dollar, $420,000 of fixed costs takes $700,000 of sales.
```

</MultipleChoice>

### Worked Example: Polar Inc. {/* #worked-example-polar-inc */}

Polar Inc. sells its product for \$50 per unit. Variable cost is \$30 per unit, and total fixed costs are \$160,000.

- **CM per unit** = \$50 - \$30 = \$20, and the **CM ratio** = \$20 ÷ \$50 = 40%
- **Breakeven** = \$160,000 ÷ \$20 = **8,000 units**, or \$160,000 ÷ 0.40 = **\$400,000** of sales
- A **target profit** of \$60,000 requires (\$160,000 + \$60,000) ÷ \$20 = **11,000 units**
- If budgeted sales are 10,000 units (\$500,000), the **margin of safety** is \$500,000 - \$400,000 = **\$100,000**, or 20% of sales

These results hold only under CVP's assumptions: costs are linear and can be split cleanly into fixed and variable, the selling price does not change with volume, and for a company with several products, the sales mix stays constant. When a question changes one of those facts, the breakeven point changes too. [Planning Techniques](../business-analysis-prospective/planning-techniques.md#breakeven-analysis-beyond-the-basics) takes CVP further, to breakeven for several products with a sales mix, after-tax profit targets, and operating leverage.

```drawing
id: FIG-BAR-00017
# Past 8,000 units, each one adds to profit
text: Polar Inc.'s sales and total cost as volume rises. Total cost starts at $160,000 of fixed costs and rises $30 a unit. Sales rise $50 a unit. They meet at the breakeven point, 8,000 units and $400,000. Past it, the gap between the lines is profit.
chart h=520 x=0..12000 y=0..600000:200000 $ xt="0 0, 4000 4, 8000 8, 12000 12"
- area green 8000,400000 12000,600000 12000,520000
- line dark 0,160000 12000,520000 at=1500,310000 ;; Total cost
- line green 0,0 12000,600000 at=3700,90000 ;; Sales
- dot dark 8000,400000 at=6000,480000 ;; Breakeven: $400,000
small Thousands of units
[phone]
chart h=560 x=0..12000 y=0..600000:200000 $ xt="0 0, 4000 4, 8000 8, 12000 12"
- area green 8000,400000 12000,600000 12000,520000
- line dark 0,160000 12000,520000 at=900,330000 ;; Total cost
- line green 0,0 12000,600000 at=5000,110000 ;; Sales
- dot dark 8000,400000 at=3400,500000 ;; Breakeven
small Thousands of units
```

<MultipleChoice id="MCQ-BAR-00066">

Cub Co. sells its product for \$40 a unit. Variable cost is \$24 a unit, fixed costs are \$192,000 a year, and Cub expects to sell 15,000 units. Cub is considering cutting the price to \$36, which it expects would raise sales to 18,000 units, with no change in costs. What would Cub's margin of safety in sales dollars be at the new price?

- \$24,000
  > This is operating income at the new price: 18,000 × \$12 - \$192,000. The margin of safety measures how far sales could fall before reaching breakeven, not the profit earned.
- [o] \$72,000
  > At \$36 the contribution margin is \$12 a unit, so breakeven is \$192,000 ÷ \$12 = 16,000 units, or \$576,000 of sales. Expected sales of \$648,000 exceed that by \$72,000.
- \$120,000
  > This is the margin of safety at the current \$40 price: \$600,000 of sales less breakeven sales of \$480,000 (12,000 units). The question asks about the new price.
- \$168,000
  > This compares the new sales of \$648,000 with breakeven at the old price, \$480,000. The price cut lowers the contribution margin to \$12, which raises breakeven to 16,000 units.

At the new price, the contribution margin is \$36 - \$24 = \$12 a unit and the CM ratio is \$12 ÷ \$36 = one third. Breakeven is \$192,000 ÷ \$12 = 16,000 units, or \$576,000. Expected sales are 18,000 × \$36 = \$648,000, so the margin of safety is \$72,000, or about 11% of sales. At the current price it is \$120,000, or 20% of sales: the price cut raises volume but leaves Cub closer to breakeven. As a check, the margin of safety times the CM ratio equals operating income: \$72,000 × one third = \$24,000.

```drawing
id: FIG-BAR-00510
# More sales, but less room above breakeven
text: Bars to compare. At $40: sales of $600,000: $480,000 (breakeven) and $120,000 (margin of safety). At $36: sales of $648,000: $576,000 (breakeven) and $72,000.
stack max=648000 At $40: sales of $600,000
- gray 480000 $480,000 ;; Breakeven
- green 120000 $120,000 ;; Margin of safety
stack max=648000 At $36: sales of $648,000
- gray 576000 $576,000 ;; Breakeven
- green 72000 $72,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00067">

Bear Co. sells camping lanterns for \$45 each. Variable cost is \$27 a lantern, and fixed costs are \$216,000 a year. Bear's budget for the year assumes sales of 16,000 lanterns, and its target operating income is \$54,000. How many lanterns must Bear sell to earn its target operating income?

- 6,000
  > This divides fixed costs plus the target, \$270,000, by the \$45 selling price instead of the \$18 contribution margin per lantern.
- 10,000
  > This divides \$270,000 by the \$27 variable cost per lantern instead of the \$18 contribution margin.
- 12,000
  > This is the breakeven point, \$216,000 ÷ \$18. It leaves out the \$54,000 target operating income, which each lantern's contribution margin must also cover.
- [o] 15,000
  > Each lantern contributes \$45 - \$27 = \$18, and (\$216,000 + \$54,000) ÷ \$18 = 15,000 lanterns.

The contribution margin is \$45 - \$27 = \$18 a lantern. To earn the target, the contribution margin must cover fixed costs and the target operating income: (\$216,000 + \$54,000) ÷ \$18 = 15,000 lanterns. As a check, 15,000 × \$18 = \$270,000 of contribution margin, less \$216,000 of fixed costs, leaves \$54,000. The budgeted 16,000 lanterns are not needed to answer the question.

```drawing
id: FIG-BAR-00511
# Fixed costs take 12,000 lanterns, and the target 3,000 more
text: A bar. Lanterns, at $18 of contribution margin each: 12,000 lanterns (cover the $216,000 of fixed costs) and 3,000 lanterns (earn $54,000). The dotted end is the 1,000 lanterns budgeted beyond the target.
stack max=16000 Lanterns, at $18 of contribution margin each
- gray 12000 12,000 lanterns ;; Cover the $216,000 of fixed costs
- green 3000 3,000 lanterns ;; Earn $54,000
- (hatch) 1000
small The dotted end is the 1,000 lanterns budgeted beyond the target.
```

</MultipleChoice>

### The Contribution Format Income Statement {/* #the-contribution-format-income-statement */}

<Picture name="ledger" />

A traditional income statement groups costs by function: cost of goods sold, then selling and administrative expenses, with gross margin as the key subtotal. Each line mixes fixed and variable costs, so the statement cannot show how income responds to volume. The **contribution format** groups costs by behavior instead: sales less all variable costs, manufacturing and nonmanufacturing, gives the contribution margin, and the contribution margin less all fixed costs gives operating income. Here are both formats for Polar Inc. at 10,000 units, with production equal to sales. Its \$30 of variable cost per unit is \$24 of manufacturing cost and a \$6 sales commission, and its \$160,000 of fixed costs is \$100,000 of manufacturing overhead and \$60,000 of selling and administrative cost.

```statement
Polar Inc.
Income Statement (Traditional Format)

| Amount
Sales | $500,000
Cost of goods sold ($240,000 variable, $100,000 fixed) | 340,000
---
Gross margin | 160,000
Selling and administrative ($60,000 variable, $60,000 fixed) | 120,000
---
Operating income | $40,000
===
```

```statement
Polar Inc.
Income Statement (Contribution Format)

| Amount
Sales | $500,000
Variable costs ($240,000 manufacturing, $60,000 commissions) | 300,000
---
Contribution margin | 200,000
Fixed costs ($100,000 manufacturing, $60,000 selling and administrative) | 160,000
---
Operating income | $40,000
===
```

Within the relevant range, and with the price and fixed costs unchanged, the change in operating income is the CM ratio times the change in sales. If Polar's sales rise by \$50,000, its operating income rises by 40% × \$50,000 = \$20,000. The 32% gross margin ratio cannot be used that way, because cost of goods sold includes fixed overhead that does not grow with sales, and selling expenses include commissions that do.

<MultipleChoice id="MCQ-BAR-00068">

Kodiak Partners' Year 2 income statement shows sales of \$1,000,000, cost of goods sold of \$600,000, selling and administrative expenses of \$250,000, and operating income of \$150,000. Cost of goods sold includes \$200,000 of fixed manufacturing overhead, and the only variable selling and administrative cost is \$100,000 of sales commissions. If Kodiak makes and sells 10% more units in Year 3, with no change in price, variable cost per unit, or fixed costs, by how much should its operating income increase?

- \$15,000
  > This raises operating income by 10%, as if every cost were variable. Fixed costs do not grow with sales, so operating income grows faster than 10%.
- \$30,000
  > This treats all of cost of goods sold as variable, giving a CM ratio of 30%. The \$200,000 of fixed manufacturing overhead does not grow with sales.
- \$40,000
  > This uses the 40% gross margin ratio, which treats all of cost of goods sold as variable and all of selling and administrative expense as fixed. The fixed overhead and the commissions are both misclassified.
- [o] \$50,000
  > Variable costs are \$400,000 of manufacturing cost and \$100,000 of commissions, so the CM ratio is 50%, and 50% × \$100,000 of added sales = \$50,000.

Regroup the costs by behavior. Variable costs are \$600,000 - \$200,000 = \$400,000 of manufacturing cost plus \$100,000 of commissions, so the contribution margin is \$500,000 and the CM ratio 50%. A 10% increase in volume at the same price adds \$100,000 of sales and 50% × \$100,000 = \$50,000 of operating income, which rises to \$200,000. Fixed costs of \$200,000 + \$150,000 = \$350,000 do not change.

```drawing
id: FIG-BAR-00512
# Half of each new sales dollar reaches income
text: Bars to compare. Year 2: sales of $1,000,000: $500,000 (variable costs), $350,000 (fixed costs) and $150,000 (income). Year 3: sales of $1,100,000: $550,000 (variable costs), $350,000 (fixed costs) and $200,000 (income).
stack max=1100000 Year 2: sales of $1,000,000
- gray 500000 $500,000 ;; Variable costs
- dark 350000 $350,000 ;; Fixed costs
- green 150000 $150,000 ;; Income
stack max=1100000 Year 3: sales of $1,100,000
- gray 550000 $550,000 ;; Variable costs
- dark 350000 $350,000 ;; Fixed costs
- green 200000 $200,000 ;; Income
```

</MultipleChoice>

### Breakeven When Fixed Costs Step Up {/* #breakeven-when-fixed-costs-step-up */}

<Picture name="shifts" />

The breakeven and target profit formulas assume one level of fixed costs. When a step-fixed cost, such as a second shift or another machine, raises fixed costs above some volume, compute the answer at each level of fixed costs and keep only a result that falls inside the range where that level applies. A result outside its own range is not a solution, and a company can have more than one breakeven point.

Suppose Polar Inc. can make only 10,000 units a year on one shift, and a second shift would raise its fixed costs from \$160,000 to \$220,000. Breakeven on one shift is \$160,000 ÷ \$20 = 8,000 units, inside the one-shift range, so it holds. The \$60,000 target profit needs (\$160,000 + \$60,000) ÷ \$20 = 11,000 units on one shift, but one shift cannot make 11,000. With the second shift, it needs (\$220,000 + \$60,000) ÷ \$20 = 14,000 units, which is inside the two-shift range, so that is the answer. Note also that the second shift has its own breakeven point, \$220,000 ÷ \$20 = 11,000 units: at volumes just above 10,000, adding the shift would turn a \$40,000 profit into a loss.

```drawing
id: FIG-BAR-00018
# With a second shift, Polar breaks even twice
text: Polar Inc.'s operating income as volume rises. On one shift it breaks even at 8,000 units and earns $40,000 at 10,000, the most that one shift can make. The second shift adds $60,000 of fixed costs, so income falls to a loss of $20,000 and breaks even again at 11,000 units. It reaches the $60,000 target at 14,000 units.
chart h=520 x=6000..15000 y=-40000..80000:40000 $ xt="6000 6, 8000 8, 10000 10, 11000 11, 14000 14"
- line dark 6000,-40000 10000,40000 at=7600,42000 ;; One shift
- line green 10000,-20000 15000,80000 at=12700,5000 ;; Two shifts
- dot dark 8000,0
- dot green 11000,0
- dot green 14000,60000 at=11900,68000 ;; $60,000 target
small Operating income, by thousands of units
[phone]
chart h=560 x=6000..15000 y=-40000..80000:40000 $ xt="6000 6, 8000 8, 11000 11, 14000 14"
- line dark 6000,-40000 10000,40000 at=6300,50000 ;; One shift
- line green 10000,-20000 15000,80000 at=11300,-28000 ;; Two shifts
- dot dark 8000,0
- dot green 11000,0
- dot green 14000,60000
small Operating income, by thousands of units
```

<MultipleChoice id="MCQ-BAR-00069">

Moon Bear Outdoors sells a paddleboard for \$40, and its variable cost is \$25 a board. Its plant can make up to 10,000 boards a year on one shift with fixed costs of \$120,000. Above 10,000 boards, it must add a second shift, which raises fixed costs to \$165,000 a year. Moon Bear's target operating income is \$60,000. How many boards must Moon Bear sell to earn its target operating income?

- 8,000
  > This is the breakeven point on one shift, \$120,000 ÷ \$15. It leaves out the \$60,000 target, which the contribution margin must also cover.
- 11,000
  > This is the breakeven point with two shifts, \$165,000 ÷ \$15. It leaves out the \$60,000 target operating income.
- 12,000
  > This uses one shift's fixed costs: \$180,000 ÷ \$15. But 12,000 boards is more than one shift can make, so the result falls outside the range where \$120,000 applies.
- [o] 15,000
  > One shift tops out at 10,000 boards and \$30,000 of operating income. With two shifts, (\$165,000 + \$60,000) ÷ \$15 = 15,000 boards, which is inside the two-shift range.

The contribution margin is \$40 - \$25 = \$15 a board. On one shift, the target would need (\$120,000 + \$60,000) ÷ \$15 = 12,000 boards, more than the 10,000 one shift can make; at 10,000 boards, operating income is only \$150,000 - \$120,000 = \$30,000. With two shifts, the target needs (\$165,000 + \$60,000) ÷ \$15 = 15,000 boards, which lies above 10,000, inside the range where fixed costs are \$165,000. Check: 15,000 × \$15 = \$225,000, less \$165,000, leaves \$60,000.

```drawing
id: FIG-BAR-00513
# One shift cannot make the boards it would need
text: A table. Fixed costs, One shift: $120,000; Two shifts: $165,000. Target income, One shift: 60,000; Two shifts: 60,000. Boards needed, at $15 each, One shift: 12,000; Two shifts: 15,000. Most boards it can make, One shift: 10,000; Two shifts: More.
table | One shift | Two shifts
- Fixed costs | $120,000 | $165,000
- Target income | 60,000 | 60,000
- Boards needed, at $15 each | 12,000 | __15,000__
- Most boards it can make | __=yellow 10,000__ | More
[phone]
table Shifts | One | Two
- Fixed costs | $120,000 | $165,000
- Target income | 60,000 | 60,000
- Boards needed | 12,000 | __15,000__
- Most it makes | __=yellow 10,000__ | More
```

</MultipleChoice>

---

## Costing Methods {/* #costing-methods */}

<Picture name="factory-machine" />

Knowing how costs behave is the first step. The next is attaching costs to the units a company makes. Job order costing does that for distinct jobs and process costing for continuous production, activity-based costing assigns overhead more accurately, and absorption and variable costing decide whether fixed manufacturing overhead becomes part of inventory. [Job Order and Process Costing](./costing-methods.md) covers the first two with worked cases, including the journal entries for a job shop and a full production cost report under the weighted average and FIFO methods, and [Activity-Based, Absorption, and Variable Costing](./activity-based-and-variable-costing.md) covers the rest, including income statements under absorption and variable costing.

---

## Variance Analysis {/* #variance-analysis */}

Budgets and standard costs become control tools when actual results are compared with them. A flexible budget restates the budget for the volume actually achieved, standard cost variances split the difference into price and quantity effects for materials, labor, and overhead, and sales variances explain revenue and margin in terms of price, volume, and mix. [Variance Analysis](./variance-analysis.md) covers flexible budgets and standard cost variances, and [Mix, Yield, and Sales Variances](./mix-yield-and-sales-variances.md) covers sales variances and shows how to choose the variance that answers a manager's question. Comparing whole financial statements with a budget or a prior period is covered in [Financial Statement Analysis](./financial-statement-analysis.md#comparing-actual-results-to-budget).

---

## Summary of Key Formulas {/* #summary-of-key-formulas */}

| Formula | Equation |
|---|---|
| High-low variable rate | (Cost at high activity - Cost at low activity) ÷ (High activity - Low activity) |
| High-low fixed cost | Total cost at either point - (Variable rate × Activity at that point) |
| Cost formula | Total cost = Fixed cost + (Variable rate × Activity) |
| CM per unit | Selling price - Variable cost per unit |
| CM ratio | CM per unit ÷ Selling price |
| Breakeven (units) | Fixed costs ÷ CM per unit |
| Breakeven (dollars) | Fixed costs ÷ CM ratio |
| Units for target profit | (Fixed costs + Target profit) ÷ CM per unit |
| Margin of safety | Budgeted (or actual) sales - Breakeven sales |
| Margin of safety % | Margin of safety ÷ Budgeted (or actual) sales |

The formulas for overhead rates and equivalent units are summarized in [Job Order and Process Costing](./costing-methods.md#summary-of-key-formulas), absorption and variable costing in [Activity-Based, Absorption, and Variable Costing](./activity-based-and-variable-costing.md#summary-of-key-formulas), and the variance formulas in [Variance Analysis](./variance-analysis.md#summary-of-key-formulas) and [Mix, Yield, and Sales Variances](./mix-yield-and-sales-variances.md#summary-of-key-formulas).

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00070">

Panda Industries makes wooden chairs, tables, and desks, and it costs each product line separately. Which of the following is a variable cost that is indirect to each product line?

- Wood that becomes part of each chair
  > The wood rises with the number of chairs made, so it is variable, but it can be traced to the chairs, so it is a direct cost of that line.
- Salary of the factory's plant manager
  > The plant manager's salary is indirect to each line, because it supports all of them, but it is fixed: it does not change with the number of units made.
- Rent on a machine that only one product uses
  > Rent on a machine used by one product line is traceable to that line, so it is direct, and it is fixed, because it does not change with volume.
- [o] Glue used in small amounts on all products
  > Glue use rises with production, so it is variable, but tracing small amounts to each line is not worth the effort, so it is treated as an indirect cost, part of overhead.

Cost behavior and traceability are separate classifications, so a cost can be variable and indirect at the same time. Glue increases with the number of units made, which makes it variable, but it is used in small amounts across every product, so it is not traced to any one line and is allocated with overhead as an indirect material. Wood is variable and direct, the plant manager's salary fixed and indirect, and the machine rent fixed and direct to the one line that uses it.

```drawing
id: FIG-BAR-00514
# Behavior and traceability are two separate questions
text: A table. Variable, Direct to one line: Wood; Indirect: Glue. Fixed, Direct to one line: Rent of one line's machine; Indirect: Plant manager's salary.
table | Direct to one line | Indirect
- Variable | Wood | __Glue__
- Fixed | Rent of one line's machine | Plant manager's salary
[phone]
table | Direct | Indirect
- Variable | Wood | __Glue__
- Fixed | One line's machine rent | Plant manager's salary
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00071">

Grizzly Inc., which has idle capacity, makes camp tables at a unit cost of \$10 for direct materials, \$8 for direct labor, \$4 for variable overhead, \$10 for allocated fixed overhead, and \$3 for a sales commission. A retailer offers a special price for 2,000 tables. No commission would be paid, and regular sales and fixed costs would not change. What is the lowest price per table Grizzly could accept without lowering its operating income?

- [o] \$22
  > Only the costs that the order would add are relevant: direct materials, direct labor, and variable overhead, \$10 + \$8 + \$4.
- \$25
  > This adds the \$3 commission. No commission would be paid on this order, so that cost would not be incurred.
- \$32
  > This adds the \$10 of allocated fixed overhead. Total fixed costs would not change, so the allocation only spreads costs Grizzly incurs anyway.
- \$35
  > This is the full cost per table, which includes the allocated fixed overhead and a commission that would not be paid. Neither would change if Grizzly took the order.

A cost is relevant only if it differs between accepting and rejecting the order. With idle capacity, the order adds only its variable manufacturing costs: \$10 + \$8 + \$4 = \$22 a table. Fixed manufacturing overhead stays the same in total, so the \$10 allocated to each table is not relevant, and the \$3 commission would not be paid. Any price above \$22 adds to operating income.

```drawing
id: FIG-BAR-00515
# The special order adds only $22 to each table's cost
text: A bar. The $35 unit cost of a camp table: $10 (materials), $8 (labor), $4 (variable), $10 (fixed: no change) and $3. The last $3 is the commission, which this order does not pay.
stack max=35 The $35 unit cost of a camp table
- green 10 $10 ;; Materials
- green 8 $8 ;; Labor
- green 4 $4 ;; Variable
- gray 10 $10 ;; Fixed: no change
- (hatch) 3 $3
small The last $3 is the commission, which this order does not pay.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00072">

Kodiak Partners sells paddles, among other products. Paddles sell for \$30 each and have variable costs of \$18 each. Fixed costs traceable to the paddle line are \$96,000 a year, and Kodiak allocates \$40,000 of common corporate costs to the line. How many paddles must Kodiak sell each year for the paddle line's segment margin to be zero?

- 3,200
  > This divides the traceable fixed costs by the \$30 selling price. Each paddle covers fixed costs with its contribution margin, \$30 - \$18 = \$12.
- 5,333
  > This divides the traceable fixed costs by the \$18 variable cost. The amount each paddle contributes toward fixed costs is its \$12 contribution margin.
- [o] 8,000
  > The paddle line's segment margin is zero when its contribution margin covers its traceable fixed costs: \$96,000 ÷ \$12 = 8,000 paddles.
- 11,333
  > This also covers the \$40,000 of allocated common costs. Those costs would remain if the line were dropped, so segment margin does not include them.

Segment margin is the contribution margin less the fixed costs traceable to the segment, so it is zero when the contribution margin equals the traceable fixed costs. Each paddle contributes \$30 - \$18 = \$12, and \$96,000 ÷ \$12 = 8,000 paddles. Above 8,000 paddles, the line helps pay the common costs; below it, the line does not even cover the costs it causes.

```drawing
id: FIG-BAR-00516
# The paddles first have to cover their own fixed costs
text: A bar. Fixed costs charged to the paddle line: $96,000 (its own: 8,000 paddles at $12) and $40,000 (common: not counted).
stack max=136000 Fixed costs charged to the paddle line
- green 96000 $96,000 ;; Its own: 8,000 paddles at $12
- (hatch) 40000 $40,000 ;; Common: not counted
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00073">

Sun Bear Co. makes one product, which sells for \$50 a unit. Its total costs for four months were:

| Month | Units made and sold | Total cost |
|---|---:|---:|
| January | 10,000 | \$480,000 |
| February | 14,000 | 600,000 |
| March | 13,000 | 615,000 |
| April | 11,000 | 510,000 |

March's costs include an unusual repair. Using the high-low method to separate Sun Bear's costs into fixed and variable parts, what is its monthly breakeven point in units?

- 3,600
  > This divides the \$180,000 of fixed cost by the \$50 selling price. Each unit covers fixed cost only with its contribution margin, \$50 - \$30 = \$20.
- 6,000
  > This uses March and January, the months with the highest and lowest cost, which gives a variable cost of \$45 a unit and fixed cost of \$30,000. The high-low method picks the months with the highest and lowest activity.
- [o] 9,000
  > February and January give a variable cost of \$120,000 ÷ 4,000 = \$30 a unit and fixed cost of \$480,000 - \$300,000 = \$180,000, so breakeven is \$180,000 ÷ \$20.
- 15,000
  > This finds the \$30 rate but computes fixed cost as February's total cost less January's variable cost (\$600,000 - \$300,000). Fixed cost must come from a single month: its total cost less the rate times its own volume.

The high and low points are chosen by activity: February (14,000 units, \$600,000) and January (10,000 units, \$480,000). The variable cost is \$120,000 ÷ 4,000 = \$30 a unit, and fixed cost is \$600,000 - (\$30 × 14,000) = \$180,000 a month, which January confirms. With a contribution margin of \$50 - \$30 = \$20 a unit, breakeven is \$180,000 ÷ \$20 = 9,000 units. April fits the same cost formula exactly; March does not, because of the repair.

```drawing
id: FIG-BAR-00517
# Sales catch up with cost at 9,000 units
text: Sun Bear Co.'s sales and total cost as volume rises. Total cost starts at $180,000 and rises $30 a unit through January and February, the months with the fewest and the most units. March lies above the line because of a repair. Sales rise $50 a unit and meet total cost at 9,000 units.
chart h=520 x=0..15000 y=0..800000:200000 $ xt="0 0, 5000 5, 9000 9, 10000 10, 14000 14"
- line gray 0,180000 15000,630000 at=1700,370000 ;; Total cost
- line green 0,0 15000,750000 at=5000,110000 ;; Sales
- dot gray 10000,480000
- dot gray 14000,600000
- dot gray 13000,615000
- dot dark 9000,450000 at=6400,590000 ;; Breakeven: 9,000
small Thousands of units. The gray dots are January, March, and February.
[phone]
chart h=560 x=0..15000 y=0..800000:200000 $ xt="0 0, 5000 5, 9000 9, 14000 14"
- line gray 0,180000 15000,630000 at=900,400000 ;; Total cost
- line green 0,0 15000,750000 at=6500,110000 ;; Sales
- dot gray 10000,480000
- dot gray 14000,600000
- dot gray 13000,615000
- dot dark 9000,450000 at=3000,620000 ;; Breakeven: 9,000
small Thousands of units. The gray dots are January, March, and February.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00074">

Bear Co.'s budget shows sales of \$800,000, a contribution margin ratio of 40%, and a margin of safety of 25% of budgeted sales. What is Bear's budgeted operating income?

- [o] \$80,000
  > The margin of safety is 25% × \$800,000 = \$200,000 of sales above breakeven, and only the contribution margin on those sales is profit: 40% × \$200,000.
- \$200,000
  > This is the margin of safety in sales dollars. Sales above breakeven still carry their variable costs, so only 40% of them is operating income.
- \$240,000
  > This is total fixed costs, the contribution margin at breakeven sales of \$600,000 (40% × \$600,000). Operating income is what remains after them.
- \$320,000
  > This is the total contribution margin, 40% × \$800,000. Operating income is what remains after the \$240,000 of fixed costs.

Breakeven sales are 75% of budgeted sales, or \$600,000, so fixed costs equal the contribution margin at breakeven, 40% × \$600,000 = \$240,000. Total contribution margin is 40% × \$800,000 = \$320,000, and operating income is \$320,000 - \$240,000 = \$80,000. The shortcut gives the same answer: every dollar of sales above breakeven adds its contribution margin to operating income, so operating income is the margin of safety times the CM ratio, \$200,000 × 40% = \$80,000.

```drawing
id: FIG-BAR-00518
# Income comes only from the sales above breakeven
text: Bars to compare. Budgeted sales: $800,000: $600,000 (breakeven sales) and $200,000 (margin of safety). The 40% that is contribution margin: $320,000: $240,000 (fixed costs) and $80,000 (income).
stack max=800000 Budgeted sales: $800,000
- gray 600000 $600,000 ;; Breakeven sales
- green 200000 $200,000 ;; Margin of safety
stack max=800000 The 40% that is contribution margin: $320,000
- gray 240000 $240,000 ;; Fixed costs
- green 80000 $80,000 ;; Income
```

</MultipleChoice>
