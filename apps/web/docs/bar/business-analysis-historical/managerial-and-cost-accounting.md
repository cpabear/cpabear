---
uid: bar-managerial-and-cost-accounting
description: "Cost behavior, the high-low method, breakeven and CVP analysis, and an introduction to costing. Free BAR chapter with practice questions."
---

# Managerial and Cost Accounting

<Picture name="factory" />

Financial accounting reports to outsiders under GAAP. Managerial and cost accounting serves the people inside the business: it measures what products, services, and activities cost so that managers can plan, set prices, and control operations. Almost every tool it offers starts from one question: how does a cost behave when activity changes?

The BAR blueprint covers managerial and cost accounting in Area I, Group A, Topic 3, with four representative tasks. This chapter serves the first, at the **Application** skill level: "Calculate fixed, variable and mixed costs." It also covers cost-volume-profit (CVP) analysis, which puts that cost behavior to work and whose breakeven calculations the blueprint also lists under budgeting and planning. The other three tasks have chapters of their own. [Job Order and Process Costing](./costing-methods.md) and [Activity-Based, Absorption, and Variable Costing](./activity-based-and-variable-costing.md) cover the task to "Describe and use the different costing methods including absorption, variable, activity-based, process and job order costing," and [Variance Analysis](./variance-analysis.md) and [Mix, Yield, and Sales Variances](./mix-yield-and-sales-variances.md) cover the two Analysis tasks: deriving the right variance analysis for a business scenario, and interpreting sales results by price, volume, and mix.

<Picture name="dashboard-inspector" />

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
# Four total-cost patterns inside the relevant range
text: Two-by-two grid plotting total cost vertically against activity horizontally for four cost behaviors. Top left: Fixed cost stays flat at $120,000 (annual building lease), so fixed cost per unit falls as volume rises. Top right: Variable cost starts at $0 and rises straight at $4 per unit, so variable cost per unit stays constant. Bottom left: Mixed cost starts at a $500 base charge and slopes up at $0.08 per machine-hour. Bottom right: Step-fixed cost stays flat over each 30-employee band and jumps upward at 31 and 61 employees.
svg h=540
<text x="410" y="34" text-anchor="middle" font-weight="600" class="sm">Fixed cost (total flat; per unit falls)</text>
<path d="M120 62V210H700" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M120 120H700" stroke="var(--green)" stroke-width="6" fill="none" />
<text x="104" y="130" text-anchor="end" class="g sm">$120k</text>
<text x="410" y="248" text-anchor="middle" class="ax sm">Activity (relevant range)</text>
<text x="1250" y="34" text-anchor="middle" font-weight="600" class="sm">Variable cost (total slopes; per unit flat)</text>
<path d="M960 62V210H1540" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M960 210L1540 76" stroke="var(--green)" stroke-width="6" fill="none" />
<text x="1300" y="182" class="g sm">+$4 / unit</text>
<text x="1250" y="248" text-anchor="middle" class="ax sm">Activity (units)</text>
<text x="410" y="316" text-anchor="middle" font-weight="600" class="sm">Mixed cost (fixed base + variable slope)</text>
<path d="M120 344V492H700" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M120 434H700" stroke="var(--quiet)" stroke-width="2.5" stroke-dasharray="8 8" fill="none" />
<path d="M120 434L700 356" stroke="var(--green)" stroke-width="6" fill="none" />
<circle cx="120" cy="434" r="7" fill="var(--green)" />
<text x="104" y="444" text-anchor="end" class="g sm">$500</text>
<text x="540" y="470" class="ax sm">+$0.08 / hr</text>
<text x="410" y="530" text-anchor="middle" class="ax sm">Machine-hours</text>
<text x="1250" y="316" text-anchor="middle" font-weight="600" class="sm">Step-fixed cost (jumps at thresholds)</text>
<path d="M960 344V492H1540" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M960 456H1150V410H1340V364H1540" stroke="var(--green)" stroke-width="6" fill="none" stroke-linejoin="miter" />
<text x="1150" y="530" text-anchor="middle" class="ax sm">30</text>
<text x="1340" y="530" text-anchor="middle" class="ax sm">60 employees</text>
<text x="1055" y="442" text-anchor="middle" class="ax sm">1 sup.</text>
<text x="1245" y="396" text-anchor="middle" class="ax sm">2 sup.</text>
<text x="1440" y="352" text-anchor="middle" class="g sm">3 sup.</text>
[phone]
svg h=560 w=820
<text x="210" y="32" text-anchor="middle" font-weight="600" class="sm">Fixed ($120k)</text>
<path d="M50 56V210H370" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M50 120H370" stroke="var(--green)" stroke-width="5.5" fill="none" />
<text x="210" y="248" text-anchor="middle" class="ax sm">Per unit falls</text>
<text x="610" y="32" text-anchor="middle" font-weight="600" class="sm">Variable ($4/u)</text>
<path d="M450 56V210H770" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M450 210L770 74" stroke="var(--green)" stroke-width="5.5" fill="none" />
<text x="610" y="248" text-anchor="middle" class="ax sm">Per unit constant</text>
<text x="210" y="322" text-anchor="middle" font-weight="600" class="sm">Mixed ($500 + $0.08/hr)</text>
<path d="M50 348V502H370" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M50 444H370" stroke="var(--quiet)" stroke-width="2" stroke-dasharray="8 6" fill="none" />
<path d="M50 444L370 364" stroke="var(--green)" stroke-width="5.5" fill="none" />
<text x="210" y="542" text-anchor="middle" class="ax sm">Base + variable</text>
<text x="610" y="322" text-anchor="middle" font-weight="600" class="sm">Step-fixed (per 30)</text>
<path d="M450 348V502H770" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M450 468H556V422H662V376H770" stroke="var(--green)" stroke-width="5.5" fill="none" />
<text x="610" y="542" text-anchor="middle" class="ax sm">Jumps at thresholds</text>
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

</MultipleChoice>

### Traceable and Common Fixed Costs {/* #traceable-and-common-fixed-costs */}

<Picture name="exhibits" />

The direct and indirect distinction matters most for fixed costs when a company reports by segment, such as a product line, a division, or a store. A **traceable fixed cost** exists because of the segment and would go away in time if the segment did: the product line's advertising, its manager's salary, equipment used only for it. A **common fixed cost** supports several segments and would remain if any one of them were dropped, such as headquarters rent or the chief executive's salary. A segment income statement in contribution format subtracts only the segment's traceable fixed costs:

$$
\text{Segment Margin} = \text{Contribution Margin} - \text{Traceable Fixed Costs}
$$

Segment margin is the best measure of a segment's long-run profitability, because it charges the segment only with costs it causes. Allocating common costs as well can make a profitable segment look like a loser. Bear Co.'s canoe line has sales of \$400,000 and variable costs of \$260,000, a contribution margin of \$140,000. Its traceable fixed costs are \$90,000, so its segment margin is \$50,000. After \$70,000 of allocated common costs, the line shows a loss of \$20,000, but dropping it would cost Bear \$140,000 of contribution margin to save at most \$90,000, and the \$70,000 of common costs would simply be allocated to the other lines.

<Picture name="trend" />

A traceable cost is not always avoidable. Depreciation on equipment used only by the line is traceable, but if the equipment has no other use and no resale value, the cost is sunk and continues whether the line is kept or dropped. For a keep-or-drop decision, compare the contribution margin lost with the fixed costs that would actually be avoided.

```drawing
# Dropping Bear Co.'s canoe line would lose $50,000 of segment margin
text: Contribution-format bridge for Bear Co.'s canoe line showing why allocated common costs mislead keep-or-drop decisions. Starting from $400,000 of sales, subtracting $260,000 of variable costs leaves $140,000 of contribution margin, and subtracting $90,000 of traceable fixed costs leaves a positive $50,000 segment margin. Subtracting $70,000 of allocated common fixed costs turns the report into a -$20,000 loss, yet those $70,000 of common costs remain if the line is dropped, so dropping the canoe line lowers total company profit by $50,000.
[left 58]
cap Canoe line profitability to segment margin
bridge h=380 $
- (start) Sales | 400,000
- gray Variable // costs | -260,000
- dark Traceable // fixed | -90,000
- (total) green Segment // margin | 50,000
small Contribution margin is $140,000 ($400k - $260k) before traceable fixed costs
[right]
buckets
- Keep canoe line
  - **Segment margin:** +$50,000 ;; Covers most of the $70k common costs
  - **Reported after common:** -$20,000 ;; $50k - $70k allocated common
- Drop canoe line
  - **Segment margin lost:** -$50,000 ;; Lose $140k CM, save at most $90k
  - **Common costs left:** -$70,000 ;; Shifts to other lines; company -$50k worse
[phone]
bridge h=360 $
- (start) Sales | 400,000
- gray Var. | -260,000
- dark Trace. | -90,000
- (total) green Margin | 50,000
table Item | Keep | Drop
- Segment margin | +$50,000 | $0
- Common costs | -$70,000 | -$70,000
- (total) Net impact | -$20,000 | -$70,000
small Dropping the line cuts company profit by $50,000 because common costs remain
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
# High-low fits the cost line through the lowest and highest activity months
text: Scatter plot of Bear Co.'s six monthly utility cost observations and the high-low cost line ($900 fixed plus $0.60 per machine-hour). The line connects the lowest-activity month, May (1,600 hours, $1,860), and the highest-activity month, April (4,000 hours, $3,300), giving a slope of $1,440 divided by 2,400 hours = $0.60 per hour. Extending the line back to zero hours intercepts the vertical axis at $900 of fixed cost. At 3,000 budgeted hours, the formula predicts $900 + $1,800 = $2,700. Intermediate months (Jan, Feb, Mar, Jun) sit close to the line but do not set it.
svg h=520
<path class="gr" d="M200 60H1200M200 150H1200M200 240H1200M200 330H1200M200 420H1200" />
<path d="M200 40V420H1200" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="176" y="72" text-anchor="end" class="ax">$3,600</text>
<text x="176" y="162" text-anchor="end" class="ax">$2,700</text>
<text x="176" y="252" text-anchor="end" class="ax">$1,800</text>
<text x="176" y="342" text-anchor="end" class="g">$900</text>
<text x="176" y="432" text-anchor="end" class="ax">$0</text>
<text x="200" y="464" text-anchor="middle" class="ax">0</text>
<text x="450" y="464" text-anchor="middle" class="ax">1,000</text>
<text x="700" y="464" text-anchor="middle" class="ax">2,000</text>
<text x="950" y="464" text-anchor="middle" font-weight="500">3,000</text>
<text x="1200" y="464" text-anchor="middle" font-weight="500">4,000</text>
<text x="700" y="510" text-anchor="middle" class="ax">Machine-hours (high-low picks May 1,600 and Apr 4,000 by activity)</text>
<path d="M200 330L600 234" stroke="var(--green)" stroke-width="4" stroke-dasharray="10 8" fill="none" />
<path d="M600 234L1200 90" stroke="var(--green)" stroke-width="6" fill="none" />
<path d="M600 234H1200V90" stroke="var(--text)" stroke-width="2.5" stroke-dasharray="6 6" fill="none" />
<circle cx="700" cy="210" r="8" fill="var(--quiet)" />
<circle cx="900" cy="162" r="8" fill="var(--quiet)" />
<circle cx="1000" cy="134" r="8" fill="var(--quiet)" />
<circle cx="1100" cy="114" r="8" fill="var(--quiet)" />
<circle cx="200" cy="330" r="9" fill="var(--green)" />
<circle cx="600" cy="234" r="10" fill="var(--green)" />
<circle cx="1200" cy="90" r="10" fill="var(--green)" />
<circle cx="950" cy="150" r="9" fill="var(--page, #ffffff)" stroke="var(--text)" stroke-width="4" />
<text x="224" y="376" class="g sm">Fixed intercept: $900</text>
<text x="220" y="196" class="g sm">Low: May (1,600, $1,860)</text>
<text x="1224" y="96" class="g">High: Apr (4,000, $3,300)</text>
<text x="1224" y="182" font-weight="500" class="sm">Rise: +$1,440</text>
<text x="900" y="280" text-anchor="middle" font-weight="500" class="sm">Run: +2,400 hrs  =  $0.60/hr</text>
<text x="932" y="114" text-anchor="end" class="sm">Budget (3,000): $2,700</text>
[phone]
svg h=480 w=820
<path class="gr" d="M148 60H748M148 150H748M148 240H748M148 330H748M148 396H748" />
<path d="M148 40V396H748" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="134" y="70" text-anchor="end" class="ax sm">$3.6k</text>
<text x="134" y="160" text-anchor="end" class="ax sm">$2.7k</text>
<text x="134" y="250" text-anchor="end" class="ax sm">$1.8k</text>
<text x="134" y="340" text-anchor="end" class="g sm">$900</text>
<text x="134" y="406" text-anchor="end" class="ax sm">$0</text>
<text x="148" y="436" text-anchor="middle" class="ax sm">0</text>
<text x="448" y="436" text-anchor="middle" class="ax sm">2k</text>
<text x="748" y="436" text-anchor="middle" class="sm" font-weight="500">4k</text>
<text x="448" y="474" text-anchor="middle" class="ax sm">Machine-hours</text>
<path d="M148 320L388 228" stroke="var(--green)" stroke-width="3.5" stroke-dasharray="8 6" fill="none" />
<path d="M388 228L748 90" stroke="var(--green)" stroke-width="5.5" fill="none" />
<path d="M388 228H748V90" stroke="var(--text)" stroke-width="2" stroke-dasharray="6 6" fill="none" />
<circle cx="448" cy="205" r="6" fill="var(--quiet)" />
<circle cx="568" cy="159" r="6" fill="var(--quiet)" />
<circle cx="628" cy="132" r="6" fill="var(--quiet)" />
<circle cx="688" cy="113" r="6" fill="var(--quiet)" />
<circle cx="148" cy="320" r="8" fill="var(--green)" />
<circle cx="388" cy="228" r="8" fill="var(--green)" />
<circle cx="748" cy="90" r="8" fill="var(--green)" />
<text x="166" y="366" class="g sm">Fixed: $900</text>
<text x="372" y="200" text-anchor="end" class="g sm">May $1,860</text>
<text x="734" y="72" text-anchor="end" class="g sm">Apr $3,300</text>
<text x="572" y="274" text-anchor="middle" class="sm">$1,440 / 2,400 = $0.60/hr</text>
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

</MultipleChoice>

### High-Low With Per-Unit Data {/* #high-low-with-per-unit-data */}

<Picture name="bike-packer" />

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

</MultipleChoice>

---

## Cost-Volume-Profit (CVP) Analysis {/* #cost-volume-profit-cvp-analysis */}

<Picture name="review-talk" />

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

</MultipleChoice>

### Worked Example: Polar Inc. {/* #worked-example-polar-inc */}

Polar Inc. sells its product for \$50 per unit. Variable cost is \$30 per unit, and total fixed costs are \$160,000.

- **CM per unit** = \$50 - \$30 = \$20, and the **CM ratio** = \$20 ÷ \$50 = 40%
- **Breakeven** = \$160,000 ÷ \$20 = **8,000 units**, or \$160,000 ÷ 0.40 = **\$400,000** of sales
- A **target profit** of \$60,000 requires (\$160,000 + \$60,000) ÷ \$20 = **11,000 units**
- If budgeted sales are 10,000 units (\$500,000), the **margin of safety** is \$500,000 - \$400,000 = **\$100,000**, or 20% of sales

These results hold only under CVP's assumptions: costs are linear and can be split cleanly into fixed and variable, the selling price does not change with volume, and for a company with several products, the sales mix stays constant. When a question changes one of those facts, the breakeven point changes too. [Planning Techniques](../business-analysis-prospective/planning-techniques.md#breakeven-analysis-beyond-the-basics) takes CVP further, to breakeven for several products with a sales mix, after-tax profit targets, and operating leverage.

```drawing
# Breakeven, margin of safety, and target profit on Polar Inc.'s CVP chart
text: Cost-volume-profit chart for Polar Inc. ($50 selling price, $30 variable cost, $20 contribution margin per unit, and $160,000 fixed costs). Total revenue rises from $0 to $600,000 at 12,000 units; total cost starts at the $160,000 fixed cost line and rises to $520,000 at 12,000 units. The lines cross at the breakeven point of 8,000 units and $400,000 of sales. At budgeted sales of 10,000 units ($500,000), the margin of safety is 2,000 units ($100,000, or 20% of sales) and operating income is $40,000. Reaching the $60,000 target profit requires 11,000 units ($550,000 of sales).
svg h=540
<polygon points="920,180 1280,60 1280,108" fill="var(--tint)" opacity="0.75" />
<path class="gr" d="M200 60H1280M200 180H1280M200 300H1280M200 420H1280" />
<path d="M920 180V420" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="8 8" fill="none" />
<path d="M1100 120V420" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="8 8" fill="none" />
<path d="M200 40V420H1280" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="176" y="72" text-anchor="end" class="ax">$600k</text>
<text x="176" y="192" text-anchor="end" class="ax">$400k</text>
<text x="176" y="312" text-anchor="end" class="ax">$200k</text>
<text x="176" y="432" text-anchor="end" class="ax">$0</text>
<text x="200" y="468" text-anchor="middle" class="ax">0</text>
<text x="560" y="468" text-anchor="middle" class="ax">4,000</text>
<text x="920" y="468" text-anchor="middle" font-weight="600">8,000</text>
<text x="1100" y="468" text-anchor="middle" font-weight="500">10,000</text>
<text x="1280" y="468" text-anchor="middle" class="ax">12,000</text>
<text x="740" y="518" text-anchor="middle" class="ax">Units sold (11,000 units = $60,000 target profit)</text>
<path d="M200 324H1280" stroke="var(--quiet)" stroke-width="3.5" stroke-dasharray="10 8" fill="none" />
<path d="M200 324L1280 108" stroke="var(--text)" stroke-width="5" fill="none" />
<path d="M200 420L1280 60" stroke="var(--green)" stroke-width="6" fill="none" />
<circle cx="920" cy="180" r="10" fill="var(--green)" />
<circle cx="1100" cy="120" r="8" fill="var(--green)" />
<circle cx="1190" cy="90" r="8" fill="var(--text)" />
<path d="M926 392H1094" stroke="var(--green)" stroke-width="4" fill="none" />
<path d="M940 382L924 392L940 402M1080 382L1096 392L1080 402" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<text x="1010" y="370" text-anchor="middle" class="g sm">Safety: 2k u</text>
<text x="1302" y="72" class="g">Revenue ($50/u)</text>
<text x="1302" y="122" font-weight="500">Total cost</text>
<text x="1302" y="160" class="ax sm">$160k + $30/u</text>
<text x="1302" y="336" class="ax">Fixed cost ($160k)</text>
<text x="896" y="154" text-anchor="end" class="g sm">Breakeven: 8k u ($400k)</text>
<text x="540" y="384" text-anchor="middle" class="ax sm">Loss zone</text>
[phone]
svg h=480 w=820
<polygon points="560,180 768,60 768,108" fill="var(--tint)" opacity="0.75" />
<path class="gr" d="M144 60H768M144 180H768M144 300H768M144 390H768" />
<path d="M560 180V390" stroke="var(--line)" stroke-width="2" stroke-dasharray="8 8" fill="none" />
<path d="M144 40V390H768" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="130" y="70" text-anchor="end" class="ax sm">$600k</text>
<text x="130" y="190" text-anchor="end" class="ax sm">$400k</text>
<text x="130" y="310" text-anchor="end" class="ax sm">$200k</text>
<text x="130" y="400" text-anchor="end" class="ax sm">$0</text>
<text x="144" y="432" text-anchor="middle" class="ax sm">0</text>
<text x="352" y="432" text-anchor="middle" class="ax sm">4k</text>
<text x="560" y="432" text-anchor="middle" class="sm" font-weight="600">8k</text>
<text x="664" y="432" text-anchor="middle" class="sm" font-weight="500">10k</text>
<text x="768" y="432" text-anchor="middle" class="ax sm">12k</text>
<text x="456" y="472" text-anchor="middle" class="ax sm">Units sold</text>
<path d="M144 306H768" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="8 6" fill="none" />
<path d="M144 306L768 108" stroke="var(--text)" stroke-width="4.5" fill="none" />
<path d="M144 390L768 60" stroke="var(--green)" stroke-width="5.5" fill="none" />
<circle cx="560" cy="180" r="8" fill="var(--green)" />
<circle cx="664" cy="125" r="7" fill="var(--green)" />
<text x="542" y="156" text-anchor="end" class="g sm">BE: 8k ($400k)</text>
<text x="756" y="346" text-anchor="end" class="ax sm">Fixed: $160k</text>
<text x="310" y="246" text-anchor="middle" class="sm">Total cost</text>
<text x="394" y="360" text-anchor="middle" class="g sm">Revenue</text>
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

</MultipleChoice>

### The Contribution Format Income Statement {/* #the-contribution-format-income-statement */}

<Picture name="factory-machine" />

A traditional income statement groups costs by function: cost of goods sold, then selling and administrative expenses, with gross margin as the key subtotal. Each line mixes fixed and variable costs, so the statement cannot show how income responds to volume. The **contribution format** groups costs by behavior instead: sales less all variable costs, manufacturing and nonmanufacturing, gives the contribution margin, and the contribution margin less all fixed costs gives operating income. Here are both formats for Polar Inc. at 10,000 units, with production equal to sales. Its \$30 of variable cost per unit is \$24 of manufacturing cost and a \$6 sales commission, and its \$160,000 of fixed costs is \$100,000 of manufacturing overhead and \$60,000 of selling and administrative cost.

| Traditional format | Amount |
|---|---:|
| Sales | \$500,000 |
| Cost of goods sold (\$240,000 variable, \$100,000 fixed) | 340,000 |
| **Gross margin** | **\$160,000** |
| Selling and administrative (\$60,000 variable, \$60,000 fixed) | 120,000 |
| **Operating income** | **\$40,000** |

| Contribution format | Amount |
|---|---:|
| Sales | \$500,000 |
| Variable costs (\$240,000 manufacturing, \$60,000 commissions) | 300,000 |
| **Contribution margin** | **\$200,000** |
| Fixed costs (\$100,000 manufacturing, \$60,000 selling and administrative) | 160,000 |
| **Operating income** | **\$40,000** |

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

</MultipleChoice>

### Breakeven When Fixed Costs Step Up {/* #breakeven-when-fixed-costs-step-up */}

<Picture name="workshop" />

The breakeven and target profit formulas assume one level of fixed costs. When a step-fixed cost, such as a second shift or another machine, raises fixed costs above some volume, compute the answer at each level of fixed costs and keep only a result that falls inside the range where that level applies. A result outside its own range is not a solution, and a company can have more than one breakeven point.

Suppose Polar Inc. can make only 10,000 units a year on one shift, and a second shift would raise its fixed costs from \$160,000 to \$220,000. Breakeven on one shift is \$160,000 ÷ \$20 = 8,000 units, inside the one-shift range, so it holds. The \$60,000 target profit needs (\$160,000 + \$60,000) ÷ \$20 = 11,000 units on one shift, but one shift cannot make 11,000. With the second shift, it needs (\$220,000 + \$60,000) ÷ \$20 = 14,000 units, which is inside the two-shift range, so that is the answer. Note also that the second shift has its own breakeven point, \$220,000 ÷ \$20 = 11,000 units: at volumes just above 10,000, adding the shift would turn a \$40,000 profit into a loss.

```drawing
# A second shift drops profit by $60,000 at 10,000 units, creating two breakeven points
text: Profit-volume chart for Polar Inc. ($20 contribution margin per unit) across 6,000 to 15,000 units when fixed costs step from $160,000 on one shift (up to 10,000 units) to $220,000 on two shifts. On one shift, operating income crosses $0 at 8,000 units (first breakeven) and peaks at $40,000 at 10,000 units; the dashed extension to 11,000 units for $60,000 profit is infeasible on one shift. Adding the second shift drops operating income by $60,000 to -$20,000 just above 10,000 units, crosses $0 again at 11,000 units (second breakeven), and reaches the $60,000 target profit at 14,000 units.
svg h=500
<path class="gr" d="M200 60H1280M200 140H1280M200 300H1280M200 380H1280" />
<path d="M200 220H1280" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M200 40V380" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M680 60V380" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="8 8" fill="none" />
<text x="176" y="72" text-anchor="end" class="ax">+$80k</text>
<text x="176" y="152" text-anchor="end" class="ax">+$40k</text>
<text x="176" y="232" text-anchor="end" font-weight="600">$0</text>
<text x="176" y="312" text-anchor="end" class="ax">-$40k</text>
<text x="176" y="392" text-anchor="end" class="ax">-$80k</text>
<text x="200" y="432" text-anchor="middle" class="ax">6k</text>
<text x="440" y="432" text-anchor="middle" font-weight="500">8k</text>
<text x="680" y="432" text-anchor="middle" font-weight="500">10k</text>
<text x="800" y="432" text-anchor="middle" font-weight="500">11k</text>
<text x="1160" y="432" text-anchor="middle" font-weight="500">14k</text>
<text x="740" y="482" text-anchor="middle" class="ax">Annual units sold (Shift 1 cap: 10,000 units)</text>
<path d="M200 300L680 140" stroke="var(--green)" stroke-width="6" fill="none" />
<path d="M680 140L800 100" stroke="var(--quiet)" stroke-width="3.5" stroke-dasharray="8 8" fill="none" />
<path d="M680 140V260" stroke="var(--text)" stroke-width="3.5" stroke-dasharray="6 6" fill="none" />
<path d="M680 260L1280 60" stroke="var(--green)" stroke-width="6" fill="none" />
<circle cx="440" cy="220" r="9" fill="var(--green)" />
<circle cx="680" cy="140" r="9" fill="var(--green)" />
<circle cx="680" cy="260" r="8" fill="var(--text)" />
<circle cx="800" cy="220" r="9" fill="var(--green)" />
<circle cx="1160" cy="100" r="9" fill="var(--green)" />
<circle cx="800" cy="100" r="7" fill="none" stroke="var(--quiet)" stroke-width="3" />
<text x="430" y="196" text-anchor="end" class="g sm">BE #1: 8k</text>
<text x="660" y="122" text-anchor="end" font-weight="500" class="sm">+$40k max (1 shift)</text>
<text x="816" y="88" class="ax sm">11k infeasible (1 shift)</text>
<text x="702" y="294" font-weight="500" class="sm">-$60k step to -$20k</text>
<text x="820" y="256" class="g sm">BE #2: 11k</text>
<text x="1302" y="108" class="g">Target +$60k</text>
<text x="1302" y="148" class="ax sm">at 14,000 units</text>
[phone]
svg h=480 w=820
<path class="gr" d="M140 60H770M140 140H770M140 300H770M140 380H770" />
<path d="M140 220H770" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M140 40V380" stroke="var(--text)" stroke-width="3" fill="none" />
<path d="M420 60V380" stroke="var(--line)" stroke-width="2" stroke-dasharray="8 8" fill="none" />
<text x="126" y="70" text-anchor="end" class="ax sm">+$80k</text>
<text x="126" y="150" text-anchor="end" class="ax sm">+$40k</text>
<text x="126" y="230" text-anchor="end" font-weight="600" class="sm">$0</text>
<text x="126" y="310" text-anchor="end" class="ax sm">-$40k</text>
<text x="126" y="390" text-anchor="end" class="ax sm">-$80k</text>
<text x="140" y="424" text-anchor="middle" class="ax sm">6k</text>
<text x="280" y="424" text-anchor="middle" class="sm" font-weight="500">8k</text>
<text x="420" y="424" text-anchor="middle" class="sm" font-weight="500">10k</text>
<text x="490" y="424" text-anchor="middle" class="sm" font-weight="500">11k</text>
<text x="700" y="424" text-anchor="middle" class="sm" font-weight="500">14k</text>
<text x="455" y="468" text-anchor="middle" class="ax sm">Units sold</text>
<path d="M140 300L420 140" stroke="var(--green)" stroke-width="5.5" fill="none" />
<path d="M420 140V260" stroke="var(--text)" stroke-width="3" stroke-dasharray="6 6" fill="none" />
<path d="M420 260L770 60" stroke="var(--green)" stroke-width="5.5" fill="none" />
<circle cx="280" cy="220" r="8" fill="var(--green)" />
<circle cx="420" cy="140" r="8" fill="var(--green)" />
<circle cx="420" cy="260" r="7" fill="var(--text)" />
<circle cx="490" cy="220" r="8" fill="var(--green)" />
<circle cx="700" cy="100" r="8" fill="var(--green)" />
<text x="266" y="196" text-anchor="end" class="g sm">BE 8k</text>
<text x="440" y="294" class="sm">-$60k step</text>
<text x="512" y="256" class="g sm">BE 11k</text>
<text x="684" y="88" text-anchor="end" class="g sm">+$60k at 14k</text>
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

</MultipleChoice>

---

## Costing Methods {/* #costing-methods */}

<Picture name="warehouse" />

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

</MultipleChoice>
