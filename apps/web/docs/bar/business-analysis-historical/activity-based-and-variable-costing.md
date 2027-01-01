---
uid: bar-activity-based-and-variable-costing
description: "Activity-based costing, and absorption and variable costing compared, with income reconciled between the two. Free BAR chapter with practice questions."
---

# Activity-Based, Absorption, and Variable Costing

<Picture name="warehouse" />

Every manufacturer chooses how to accumulate product costs, job by job or department by department, as [Job Order and Process Costing](./costing-methods.md) explains. It makes two other choices as well, and they are the subject of this chapter. The first is how finely to assign overhead. **Activity-based costing** traces overhead to the activities that cause it, such as setups and inspections, and then to the products and customers that use those activities, and it often shows that low-volume specialty products cost far more than a single volume-based rate suggests. The second is what to put in inventory. **Absorption costing**, which GAAP requires, inventories fixed manufacturing overhead, while **variable costing** expenses it as incurred. The two can report very different incomes in the same year, which matters to any manager whose bonus depends on reported profit.

The BAR blueprint tests this in Area I, Group A, Topic 3, at the **Application** skill level: "Describe and use the different costing methods including absorption, variable, activity-based, process and job order costing." This chapter covers activity-based, absorption, and variable costing. Expect to allocate overhead with activity rates and to reconcile absorption and variable costing income.

The chapter works an activity-based allocation at Grizzly Industries and extends it to customer profitability, then follows two years of absorption and variable costing at Kodiak Partners and the GAAP rule for abnormally low production. It closes by comparing all of the methods, job order and process costing included, and the hybrid operation costing that borrows from both, followed by a summary of formulas and practice questions. It builds on the product costs and the predetermined overhead rate explained in [Job Order and Process Costing](./costing-methods.md#the-predetermined-overhead-rate). How costs behave (fixed, variable, and mixed) is covered in [Managerial and Cost Accounting](./managerial-and-cost-accounting.md#cost-classifications), and how standard costs are used to measure performance is covered in [Variance Analysis](./variance-analysis.md).

---

## Activity-Based Costing (ABC) {/* #activity-based-costing-abc */}

<Picture name="conveyor" />

Traditional costing often spreads overhead using one broad base, such as labor hours. ABC refines this. It assigns overhead to **activities** (cost pools) and then to products using **cost drivers** that reflect how much of each activity a product actually consumes.

| Step | Action |
|---:|---|
| 1 | Identify the major activities (for example, machine setups, quality inspections, material handling) |
| 2 | Assign overhead costs to each activity cost pool |
| 3 | Select a cost driver for each pool (for example, number of setups, inspection hours) |
| 4 | Compute an activity rate for each pool |
| 5 | Allocate costs to products based on their use of each driver |

ABC also sorts activities by the level at which they consume resources. **Unit-level** activities happen for every unit (machine power, a final inspection of each unit). **Batch-level** activities happen once per batch, whatever its size (setups, purchase orders, moving materials). **Product-sustaining** activities support a product line whatever its volume (engineering design, keeping a parts list up to date), and **facility-level** activities support the plant as a whole (plant management, building depreciation). A rate based on volume treats every cost as if it were unit-level, which is why it misallocates batch-level and product-level costs. Facility-level costs have no good driver, and many ABC systems leave them unallocated rather than spread them arbitrarily.

<MultipleChoice id="MCQ-BAR-00107">

Grizzly Industries makes several products in batches of different sizes. It is designing an activity-based costing system and wants one cost pool for activities whose cost depends on the number of batches run, whatever the number of units in each batch. Which of the following activities belongs in that pool?

- Running the machines that shape each unit
  > This is a unit-level activity. Every unit needs machine time, so its cost rises with the number of units made, not the number of runs.
- [o] Setting up the machines before each run
  > A setup happens once per run, whether the run makes 50 units or 5,000, so its cost follows the number of batches. That makes it a batch-level activity.
- Maintaining the design of each product line
  > This is a product-sustaining activity. It supports a product line whatever its volume or the number of runs made.
- Insuring and heating the factory building
  > This is a facility-level activity. It supports the plant as a whole and has no driver that ties it to batches or products.

ABC sorts activities by the level at which they consume resources: unit-level (each unit), batch-level (each batch), product-sustaining (each product line), and facility-level (the plant). Setups are the standard batch-level example, and they are where a volume-based rate goes most wrong: a small batch needs as many setups as a large one, so a rate per labor or machine hour undercharges products made in small batches.

```drawing
id: FIG-BAR-00551
# One setup costs the same for a big batch and a small one
text: A table. Unit, What makes its cost grow: Each unit made; Example: Running the machines. Batch, What makes its cost grow: Each batch, whatever its size; Example: Setting up the machines. Product line, What makes its cost grow: Supporting the line; Example: Maintaining its design. Facility, What makes its cost grow: Supporting the plant; Example: Insuring and heating it.
table Level | What makes its cost grow | Example
- Unit | Each unit made | Running the machines
- Batch | __Each batch, whatever its size__ | Setting up the machines
- Product line | Supporting the line | Maintaining its design
- Facility | Supporting the plant | Insuring and heating it
[phone]
table Level | Cost grows with | Example
- Unit | Each unit | Machining
- Batch | __Each batch__ | Setups
- Product line | Each line | Design
- Facility | The plant | Insurance
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00108">

Grizzly Industries makes three product lines and uses activity-based costing. Like many ABC systems, it leaves facility-level costs unallocated rather than spread them arbitrarily. Its overhead for Year 2 was:

| Activity pool | Cost | Cost driver | Total driver volume |
|---|---:|---|---:|
| Machine setups | \$120,000 | Setups | 400 |
| Product engineering | 60,000 | Engineering change orders | 150 |
| Plant management | 90,000 | None | None |

Product Z, one of the three lines, required 50 setups and 30 engineering change orders. How much overhead should Grizzly's ABC system assign to Product Z?

- [o] \$27,000
  > Setups cost \$300 each (\$120,000 ÷ 400) and change orders \$400 each (\$60,000 ÷ 150), so Product Z is assigned \$15,000 + \$12,000. Plant management stays unallocated.
- \$35,000
  > This splits product engineering equally among the three lines (\$20,000 each). Engineering has its own driver, change orders, and Product Z caused 20% of them.
- \$38,250
  > This also spreads plant management on setups (50 ÷ 400 × \$90,000 = \$11,250). Plant management is a facility-level cost with no driver tied to products, which Grizzly leaves unallocated.
- \$57,000
  > This also gives Product Z a third of plant management (\$30,000). Facility-level costs support the plant as a whole, and Grizzly does not allocate them.

Each activity pool gets its own rate: \$120,000 ÷ 400 = \$300 per setup, a batch-level activity, and \$60,000 ÷ 150 = \$400 per engineering change order, a product-sustaining activity. Product Z is assigned (50 × \$300) + (30 × \$400) = \$27,000. Plant management is a facility-level cost: it supports the plant as a whole, has no driver that ties it to a product, and stays unallocated under Grizzly's policy.

```drawing
id: FIG-BAR-00552
# Each pool has its own rate, and one pool stays out
text: A table. Machine setups, Rate: $300; Product Z uses: 50 setups; Overhead: $15,000. Product engineering, Rate: 400; Product Z uses: 30 change orders; Overhead: 12,000. Plant management, Rate: None; Product Z uses: No driver; Overhead: Not assigned. Product Z, Overhead: $27,000.
table Pool | Rate | Product Z uses | Overhead
- Machine setups | $300 | 50 setups | $15,000
- Product engineering | 400 | 30 change orders | 12,000
- Plant management | None | No driver | __Not assigned__
- (total) Product Z | | | $27,000
[phone]
table Pool | Product Z uses | Cost
- Setups | 50 at $300 | $15,000
- Engineering | 30 at $400 | 12,000
- Management | No driver | __None__
- (total) Product Z | | $27,000
```

</MultipleChoice>

### Worked Example: Grizzly Industries {/* #worked-example-grizzly-industries */}

**Grizzly Industries** makes two products and has two activity pools:

| Activity Pool | Total Cost | Cost Driver | Total Driver Volume |
|---|---:|---|---:|
| Machine setups | \$180,000 | Number of setups | 600 |
| Quality inspections | \$90,000 | Inspection hours | 1,500 |

$$
\text{Setup Rate} = \frac{\$180{,}000}{600} = \$300 \text{ per setup}
$$

$$
\text{Inspection Rate} = \frac{\$90{,}000}{1{,}500} = \$60 \text{ per inspection hour}
$$

<Picture name="factory" />

Product A requires 200 setups and 900 inspection hours, so its allocated overhead is (200 × \$300) + (900 × \$60) = \$60,000 + \$54,000 = **\$114,000**. Product B, a low-volume specialty product, uses the other 400 setups and 600 inspection hours, so it is allocated (400 × \$300) + (600 × \$60) = **\$156,000**.

Compare a traditional system that spreads the same \$270,000 on direct labor hours. If high-volume Product A uses 80% of the labor hours, it receives \$216,000 and Product B only \$54,000:

| Allocation | Product A (high volume) | Product B (low volume) | Total |
|---|---:|---:|---:|
| Traditional (labor hours, 80% and 20%) | \$216,000 | \$54,000 | \$270,000 |
| Activity-based | \$114,000 | \$156,000 | \$270,000 |

Under the traditional rate, Product A was carrying \$102,000 of Product B's setup and inspection costs. ABC usually shifts overhead from high-volume products to low-volume products. A small specialty batch needs as many setups as a large standard batch, so under a volume-based rate the high-volume product carries part of the specialty product's cost.

Per unit, the difference is larger still. Suppose Grizzly sells 30,000 units of Product A and 2,000 units of Product B a year:

| Overhead per unit | Product A (30,000 units) | Product B (2,000 units) |
|---|---:|---:|
| Traditional | \$7.20 | \$27.00 |
| Activity-based | \$3.80 | \$78.00 |

A company that prices at cost plus a markup would, under the traditional system, overprice Product A and lose volume to competitors, while underpricing Product B and perhaps selling it at a loss without knowing. Expect questions that compare ABC with a traditional allocation and ask you to explain the difference.

```drawing
id: FIG-BAR-00025
# Activity-based costing moves $102,000 to Product B
text: Grizzly Industries' $270,000 of overhead, split two ways. By labor hours, high-volume Product A gets $216,000 and Product B gets $54,000. By setups and inspections, Product A gets $114,000 and Product B gets $156,000, so $102,000 moves from A to B.
stack max=270000 By labor hours
- gray 216000 $216,000 ;; Product A
- green 54000 $54,000 ;; Product B
stack max=270000 By setups and inspections
- gray 114000 $114,000 ;; Product A
- green 156000 $156,000 ;; Product B
```

<MultipleChoice id="MCQ-BAR-00109">

Polar Inc.'s vanilla ice cream uses 85% of its direct labor hours. Its small-batch seasonal flavors use 15% but cause 60% of its setups and inspections. If Polar replaces a plantwide overhead rate per labor hour with activity-based costing, what will most likely happen to the reported overhead cost per gallon of vanilla and of the seasonal flavors, respectively?

- Increase; decrease
  > This reverses the shift. The labor hour rate charges vanilla with 85% of the setup and inspection costs although it causes only 40% of them, so ABC moves cost away from vanilla.
- No change; increase
  > ABC does not change total overhead, only how it is assigned. The cost it adds to the seasonal flavors has to come off another product, and here that is vanilla.
- Decrease; no change
  > Cost that ABC takes off vanilla has to land on another product. The seasonal flavors cause most of the setups and inspections, so they receive it.
- [o] Decrease; increase
  > ABC charges setups and inspections to the flavors that cause them. The seasonal flavors' cost per gallon rises, and vanilla stops carrying part of their batch costs.

A rate per labor hour charges each product with overhead in proportion to its labor hours, so vanilla bears 85% of the setup and inspection costs even though the seasonal flavors cause 60% of them. Activity-based costing assigns those costs by the number of setups and inspections, which moves them to the small-batch seasonal flavors. Total overhead is unchanged, so vanilla's reported cost per gallon falls by the same total that the seasonal flavors' rises. This is the usual pattern: ABC shifts overhead from high-volume, simple products to low-volume, complex ones.

```drawing
id: FIG-BAR-00553
# Labor hours charge vanilla for the small batches' setups
text: Bars to compare. Setup cost charged by labor hours: 85% (vanilla) and 15% (seasonal). Setup cost charged by setups: 40% (vanilla) and 60% (seasonal flavors).
stack max=100 Setup cost charged by labor hours
- gray 85 85% ;; Vanilla
- green 15 15% ;; Seasonal
stack max=100 Setup cost charged by setups
- gray 40 40% ;; Vanilla
- green 60 60% ;; Seasonal flavors
```

</MultipleChoice>

### When ABC Is Worth It {/* #when-abc-is-worth-it */}

<Picture name="factory-machine" />

ABC costs more to design and run than a single plantwide rate: someone has to define the activities, track the drivers, and update the rates. It earns that cost when overhead is a large share of total cost, when products differ in batch sizes, complexity, or the support they need (so they consume activities in proportions that differ from their volumes), and when the company makes pricing, product mix, or outsourcing decisions based on product cost. A telling symptom is a company that keeps losing its high-volume products to competitors while winning the specialty work no one else wants: its traditional costs overstate the first and understate the second. When a company makes one product, or several products that use every activity in proportion to volume, ABC and traditional allocation give about the same answer and ABC is not worth the effort.

ABC is not limited to factories. Service firms use it to cost engagements and customers, and the same logic applies to selling and administrative costs: a customer who places many small rush orders consumes more order processing than one who places a few large ones. Use the results with care, though. An activity rate is still an average, and allocated facility-level and product-sustaining costs may not disappear if a product is dropped. For a keep-or-drop decision, the relevant costs are the ones that would actually change, as [Relevant Costs: Make, Buy, or Replace](../business-analysis-prospective/investment-alternatives.md#relevant-costs-make-buy-or-replace) explains.

<MultipleChoice id="MCQ-BAR-00110">

Moon Bear Outdoors makes a Standard and a Deluxe camp stove. It applies overhead at a single plantwide rate per machine hour and is testing activity-based costing with these cost pools:

| Activity pool | Cost | Cost driver | Total driver volume | Used by Deluxe |
|---|---:|---|---:|---:|
| Machine setups | \$240,000 | Setups | 400 | 60 |
| Material handling | 90,000 | Material moves | 1,500 | 150 |
| Machining | 360,000 | Machine hours | 18,000 | 1,200 |

This year Moon Bear made 19,000 Standard stoves and 1,000 Deluxe stoves. Each Deluxe stove uses \$40 of direct materials and \$25 of direct labor. What is the cost of one Deluxe stove under activity-based costing?

- \$69.00
  > This is the overhead per stove under ABC (\$69,000 ÷ 1,000). The product cost also includes the \$65 of direct materials and direct labor.
- \$99.50
  > This spreads the \$690,000 of overhead evenly over all 20,000 stoves (\$34.50 each). Allocating by units ignores how many setups and moves each product needs.
- \$111.00
  > This uses the plantwide rate: \$690,000 ÷ 18,000 machine hours is about \$38.33 per hour, or \$46,000 for Deluxe's 1,200 hours and \$46 per stove. That is the current system, not ABC.
- [o] \$134.00
  > Deluxe uses 60 setups × \$600, 150 moves × \$60, and 1,200 machine hours × \$20, a total of \$69,000, or \$69 per stove, plus \$65 of direct materials and labor.

The activity rates are \$240,000 ÷ 400 = \$600 per setup, \$90,000 ÷ 1,500 = \$60 per move, and \$360,000 ÷ 18,000 = \$20 per machine hour. Deluxe uses \$36,000 + \$9,000 + \$24,000 = \$69,000 of overhead, or \$69 per stove, so its cost is \$40 + \$25 + \$69 = \$134. The plantwide rate assigns it only \$46 of overhead per stove. Deluxe is a low-volume product that needs 15% of the setups and 10% of the moves but only about 7% of the machine hours, so a rate based on machine hours undercosts it.

```drawing
id: FIG-BAR-00554
# A machine-hour rate misses $23 of what a Deluxe stove uses
text: Bars to compare. Activity-based costing: $134: $40 (materials), $25 (labor) and $69 (overhead). One plantwide rate: $111: $40 (materials), $25 (labor), $46 (overhead) and Missed.
stack max=134 Activity-based costing: $134
- gray 40 $40 ;; Materials
- dark 25 $25 ;; Labor
- green 69 $69 ;; Overhead
stack max=134 One plantwide rate: $111
- gray 40 $40 ;; Materials
- dark 25 $25 ;; Labor
- green 46 $46 ;; Overhead
- (hatch) 23 Missed
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00111">

Which of the following companies would most likely benefit from replacing a single plantwide overhead rate with activity-based costing?

- A bottler that makes one soft drink in a continuous process
  > With one product, all overhead belongs to that product however it is spread, so ABC would add cost without changing the answer.
- A plant whose overhead is a small share of manufacturing cost
  > When overhead is a small part of cost, assigning it more precisely changes product costs very little, so ABC may not earn back its own cost.
- A plant whose products use every activity in proportion to volume
  > If every product consumes every activity in proportion to its volume, a volume-based rate already assigns overhead the way ABC would.
- [o] A maker of many products in batches of 20 to 20,000 units
  > Products made in very different batch sizes consume setups and other batch-level activities in proportions far from their volumes, so a single volume-based rate distorts their costs.

ABC earns its cost when overhead is a large share of total cost, when products consume activities in proportions that differ from their volumes (because of batch sizes, complexity, or the support they need), and when decisions such as pricing and product mix rely on product cost. A one-product company, a plant where overhead is small, or a plant whose products use every activity in proportion to volume would get about the same answer from a single rate.

```drawing
id: FIG-BAR-00555
# When one overhead rate is no longer good enough
text: Questions in order. Does the company make more than one product? If no: One rate will do. Is overhead a large share of cost? If no: One rate will do. Do products use activities out of step with their volume? If no: One rate will do. At the end: Activity-based costing pays off.
fork
- Does the company make more than one product? | No > One rate will do
- Is overhead a large share of cost? | No > One rate will do
- Do products use activities out of step with their volume? | No > One rate will do
- (end) Activity-based costing pays off
```

</MultipleChoice>

### Activity-Based Costing for Customers {/* #activity-based-costing-for-customers */}

<Picture name="delivery-truck" />

The activity rates that cost products can also cost customers. **Customer profitability analysis** starts with the gross margin on each customer's purchases and subtracts the cost of the activities that customer causes: processing its orders, making its deliveries, answering its service calls. Two customers that buy the same amount can earn very different profits, because one orders in large, planned lots and the other in small rush orders. These are selling and administrative costs, so they never enter inventory. The analysis serves internal decisions about prices, minimum order sizes, and service levels.

Polar Inc. sells ice cream to two grocery chains, Northway and Southway. Each buys \$500,000 a year, at a gross margin of \$150,000. Polar's customer activity rates are \$60 per order, \$150 per delivery, and \$50 per service call.

| Customer profitability | Northway | Southway |
|---|---:|---:|
| Gross margin | \$150,000 | \$150,000 |
| Orders: 50 and 400 at \$60 | (3,000) | (24,000) |
| Deliveries: 50 and 300 at \$150 | (7,500) | (45,000) |
| Service calls: 10 and 120 at \$50 | (500) | (6,000) |
| **Customer profit** | **\$139,000** | **\$75,000** |

<Picture name="store" />

Spreading the \$86,000 of customer costs in proportion to sales would charge each chain \$43,000 and make them look equally profitable. Activity-based costing shows that Southway's frequent small orders cost Polar \$64,000 more a year than Northway's. Polar might respond with a minimum order size, a delivery fee, or a discount for larger orders. Dropping Southway is another matter: it still earns \$75,000 after its activity costs, and some of those costs would not go away without it.

```drawing
id: FIG-BAR-00026
# The same margin, and very different customers
text: Northway and Southway each bring Polar a gross margin of $150,000. Northway's orders, deliveries, and calls cost $11,000, which leaves a profit of $139,000. Southway's cost $75,000, which leaves $75,000.
stack max=150000 Northway
- green 139000 $139,000 ;; Profit
- dark 11000 $11,000 ;; Orders, deliveries, and calls
stack max=150000 Southway
- green 75000 $75,000 ;; Profit
- dark 75000 $75,000 ;; Orders, deliveries, and calls
```

<MultipleChoice id="MCQ-BAR-00112">

Moon Bear Outdoors sells camping gear to two retailers, Trailhead and Summit. In Year 2, each bought \$300,000 of goods at a gross margin of \$90,000. Moon Bear assigns its customer-related costs with activity-based costing:

| Activity pool | Cost | Cost driver | Total driver volume |
|---|---:|---|---:|
| Order processing | \$30,000 | Orders | 600 |
| Deliveries | 42,000 | Deliveries | 350 |

Trailhead placed 100 orders and received 100 deliveries. Summit placed 500 orders and received 250 deliveries. Moon Bear's office rent of \$60,000 is not related to either customer. What was Summit's customer profit for Year 2?

- [o] \$35,000
  > Summit's 500 orders at \$50 cost \$25,000 and its 250 deliveries at \$120 cost \$30,000, so its profit is \$90,000 - \$55,000.
- \$54,000
  > This splits the \$72,000 of customer costs in proportion to sales, \$36,000 to each retailer. Activity-based costing assigns them by orders and deliveries, and Summit caused most of both.
- \$65,000
  > This charges Summit only for order processing (\$25,000) and leaves out its deliveries. Each activity the customer causes is charged at its own rate.
- \$90,000
  > This is Summit's gross margin, before the costs of serving it. Customer profitability analysis subtracts the activity costs the customer causes.

The activity rates are \$30,000 ÷ 600 = \$50 per order and \$42,000 ÷ 350 = \$120 per delivery. Summit causes (500 × \$50) + (250 × \$120) = \$55,000 of activity cost, so its customer profit is \$90,000 - \$55,000 = \$35,000. Trailhead causes (100 × \$50) + (100 × \$120) = \$17,000, so it earns \$73,000 on the same sales. The office rent is not caused by either customer and is left unassigned.

```drawing
id: FIG-BAR-00556
# The same $90,000 margin, and less than half the profit
text: Bars to compare. Trailhead: 100 orders, 100 deliveries: $73,000 (profit) and $17,000 (activities). Summit: 500 orders, 250 deliveries: $35,000 (profit), $25,000 (orders) and $30,000 (deliveries).
stack max=90000 Trailhead: 100 orders, 100 deliveries
- green 73000 $73,000 ;; Profit
- dark 17000 $17,000 ;; Activities
stack max=90000 Summit: 500 orders, 250 deliveries
- green 35000 __$35,000__ ;; Profit
- dark 25000 $25,000 ;; Orders
- dark 30000 $30,000 ;; Deliveries
```

</MultipleChoice>

---

## Absorption Costing and Variable Costing {/* #absorption-costing-and-variable-costing */}

Absorption and variable costing differ in one respect: the treatment of **fixed manufacturing overhead (FMOH)**.

| Feature | Absorption Costing | Variable Costing |
|---|---|---|
| Required by GAAP? | **Yes** | No (internal use only) |
| FMOH treatment | **Product cost** (inventoried) | **Period cost** (expensed immediately) |
| Income statement format | Traditional (COGS-based) | Contribution margin format |

Both methods treat direct materials, direct labor, and variable overhead as product costs, and both expense all selling and administrative costs, fixed and variable, as period costs. Under absorption costing, part of each period's fixed overhead sits in ending inventory until the goods are sold. That timing difference explains every gap between the two incomes (assuming the fixed overhead cost per unit is the same in the beginning and ending inventory):

$$
\text{Absorption Income} - \text{Variable Income} = \text{Change in Inventory (units)} \times \text{Fixed MOH per unit}
$$

<Picture name="packages" />

When production exceeds sales, inventory grows, fixed costs are deferred, and absorption income is **higher**. When sales exceed production, previously deferred fixed costs flow into cost of goods sold and absorption income is **lower**. When production equals sales, the two incomes are **the same**.

<MultipleChoice id="MCQ-BAR-00113">

Panda Industries makes one product and produced 50,000 units in Year 2. Its costs were:

| Cost | Amount |
|---|---:|
| Direct materials per unit | \$14 |
| Direct labor per unit | 9 |
| Variable manufacturing overhead per unit | 5 |
| Fixed manufacturing overhead for the year | 300,000 |
| Variable selling cost per unit sold | 3 |
| Fixed selling and administrative cost for the year | 200,000 |

What is the cost of one unit of Panda's inventory under variable costing?

- \$23
  > This leaves out variable manufacturing overhead. Variable costing treats only fixed manufacturing overhead as a period cost; variable overhead is a product cost under both methods.
- [o] \$28
  > Variable costing inventories every variable manufacturing cost: direct materials of \$14, direct labor of \$9, and variable overhead of \$5.
- \$31
  > This adds the \$3 variable selling cost. Selling costs are period costs under both methods, even those that vary with volume.
- \$34
  > This is the absorption cost, which adds fixed manufacturing overhead of \$6 a unit (\$300,000 ÷ 50,000). Variable costing expenses fixed overhead in the period it is incurred.

Under variable costing, product cost is direct materials, direct labor, and variable manufacturing overhead: \$14 + \$9 + \$5 = \$28 a unit. Absorption costing adds fixed manufacturing overhead of \$300,000 ÷ 50,000 = \$6 a unit, for \$34. Under both methods, selling and administrative costs, fixed or variable, are period costs and never enter inventory.

```drawing
id: FIG-BAR-00557
# Fixed overhead never gets into a unit of inventory
text: A bar. One unit under variable costing: $28: $14 (materials), $9 (labor), $5 (variable overhead) and $6 (fixed: only in absorption costing).
stack max=34 One unit under variable costing: $28
- gray 14 $14 ;; Materials
- gray 9 $9 ;; Labor
- gray 5 $5 ;; Variable // overhead
- (hatch) 6 $6 ;; Fixed: only in // absorption costing
```

</MultipleChoice>

### Worked Example: Kodiak Partners, Two Years {/* #worked-example-kodiak-partners-two-years */}

**Kodiak Partners** makes one product, which sells for \$100. Variable manufacturing cost is \$40 per unit, and fixed manufacturing overhead is \$200,000 a year. Variable selling and administrative cost is \$5 per unit sold, and fixed selling and administrative cost is \$150,000 a year. Kodiak produces 10,000 units each year, so fixed overhead is \$20 per unit and the absorption cost of a unit is \$60. It has no inventory at the start of Year 1, and it sells 8,000 units in Year 1 and 12,000 in Year 2, so inventory builds by 2,000 units in Year 1 and runs back down to zero in Year 2.

```statement
Kodiak Partners
Income Statements (Absorption Costing)

| Year 1 | Year 2
Sales | $800,000 | $1,200,000
Cost of goods sold at $60 per unit | 480,000 | 720,000
---
Gross profit | 320,000 | 480,000
Selling and administrative (variable and fixed) | 190,000 | 210,000
---
Operating income | $130,000 | $270,000
===
```

```statement
Kodiak Partners
Income Statements (Variable Costing)

| Year 1 | Year 2
Sales | $800,000 | $1,200,000
Variable costs:
  Cost of goods sold at $40 per unit | 320,000 | 480,000
  Selling and administrative at $5 per unit | 40,000 | 60,000
---
    Total variable costs | 360,000 | 540,000
---
Contribution margin | 440,000 | 660,000

Fixed costs:
  Manufacturing overhead | 200,000 | 200,000
  Selling and administrative | 150,000 | 150,000
---
    Total fixed costs | 350,000 | 350,000
---
Operating income | $90,000 | $310,000
===
```

```statement
Kodiak Partners
Reconciliation of Operating Income

| Year 1 | Year 2
Variable costing income | $90,000 | $310,000
Add fixed overhead deferred in ending inventory (2,000 × $20 in Year 1) | 40,000 | -
Less fixed overhead released from beginning inventory (2,000 × $20 in Year 2) | - | (40,000)
---
Absorption costing income | $130,000 | $270,000
===
```

In Year 1, absorption costing put \$40,000 of the year's fixed overhead into the 2,000 units of ending inventory, which it carries at \$120,000 against \$80,000 under variable costing, so its income is \$40,000 higher. In Year 2 those units were sold, and the \$40,000 deferred from Year 1 came out of inventory into cost of goods sold, so absorption income is \$40,000 lower. Over the two years production equals sales (20,000 units), and both methods report the same total income, \$400,000. The methods never change total profit over the life of the inventory. They change when fixed overhead is expensed.

If the fixed overhead per unit differs between years, because production volume or the fixed overhead budget changed, compute the amount deferred in ending inventory at the current year's rate and the amount released from beginning inventory at the prior year's rate. The shortcut formula above assumes the two rates are equal.

```drawing
id: FIG-BAR-00027
# The same $400,000, in different years
text: Kodiak Partners' operating income under two methods. In Year 1, when it makes more than it sells, variable costing reports $90,000 and absorption costing $130,000. In Year 2, when it sells more than it makes, variable costing reports $310,000 and absorption costing $270,000. Both add up to $400,000.
columns h=360 $
- (legend) gray Variable costing
- (legend) green Absorption costing
- Year 1 // Inventory grows | 90000 | 130000
- Year 2 // Inventory shrinks | 310000 | 270000
[phone]
columns h=360 $
- (legend) gray Variable costing
- (legend) green Absorption costing
- Year 1 | 90 | 130
- Year 2 | 310 | 270
small In thousands. Inventory grows in Year 1 and shrinks in Year 2.
```

<MultipleChoice id="MCQ-BAR-00114">

Kodiak Partners uses actual costing, so its fixed manufacturing overhead per unit is the year's fixed overhead divided by the units produced that year. Fixed manufacturing overhead was \$200,000 in each year, and variable costs per unit did not change. Kodiak had no inventory at the start of Year 1 and uses the FIFO method.

| Units | Year 1 | Year 2 |
|---|---:|---:|
| Produced | 10,000 | 12,500 |
| Sold | 8,000 | 13,000 |

Kodiak's Year 2 operating income under variable costing was \$300,000. What was its Year 2 operating income under absorption costing?

- [o] \$284,000
  > The 1,500 units in ending inventory defer 1,500 × \$16 = \$24,000 of Year 2 fixed overhead, and the 2,000 units from Year 1 release 2,000 × \$20 = \$40,000, so absorption income is \$16,000 lower.
- \$290,000
  > This applies the shortcut at Year 1's rate (500 fewer units × \$20). The units left at the end of Year 2 were made in Year 2 and carry \$16 of fixed overhead each, not \$20.
- \$292,000
  > This applies the shortcut at Year 2's rate (500 fewer units × \$16). The 2,000 units sold from beginning inventory carry Year 1's \$20 each, so the shortcut understates the overhead released.
- \$316,000
  > This adds the \$16,000 difference instead of subtracting it. Inventory fell, and the fixed overhead released from beginning inventory exceeds the amount deferred in ending inventory, so absorption income is lower.

Fixed overhead per unit is \$200,000 ÷ 10,000 = \$20 in Year 1 and \$200,000 ÷ 12,500 = \$16 in Year 2. Inventory was 2,000 units at the end of Year 1 and 2,000 + 12,500 - 13,000 = 1,500 units at the end of Year 2. Under FIFO, the 2,000 Year 1 units were sold in Year 2, bringing \$40,000 of Year 1 fixed overhead into cost of goods sold, while the 1,500 Year 2 units left at year-end defer \$24,000. Absorption income is \$300,000 + \$24,000 - \$40,000 = \$284,000. When the rate per unit changes, price the two layers separately rather than using the shortcut.

```drawing
id: FIG-BAR-00558
# Year 1's layer comes out at $20, Year 2's goes in at $16
text: A running total: Variable costing, $300,000; 2,000 old units sold, at $20, minus $40,000; 1,500 new units kept, at $16, plus $24,000; absorption costing, $284,000.
bridge h=360 min=240000 $
- (start) Variable // costing | 300000
- 2,000 old units // sold, at $20 | -40000
- 1,500 new units // kept, at $16 | +24000
- (total) Absorption // costing | 284000
small The columns start at $240,000.
[phone]
table | Amount
- Variable costing | $300,000
- 2,000 old units sold, at $20 | (40,000)
- 1,500 new units kept, at $16 | 24,000
- (total) Absorption costing | $284,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00115">

Moon Bear Outdoors had no inventory at the start of Year 1 or at the end of Year 2, and its fixed manufacturing overhead per unit was the same in both years. Its operating income was:

| Method | Year 1 | Year 2 |
|---|---:|---:|
| Absorption costing | \$260,000 | \$310,000 |
| Variable costing | 235,000 | ? |

What was Moon Bear's operating income under variable costing for Year 2?

- \$285,000
  > This subtracts the \$25,000 again, as if inventory had grown in Year 2 as it did in Year 1. Inventory fell to zero in Year 2, so absorption income is the lower one.
- \$310,000
  > This assumes production equaled sales in Year 2. Inventory fell from its Year 1 level to zero, so Year 2 released the fixed overhead deferred in Year 1.
- [o] \$335,000
  > Over the two years the methods report the same total income, \$570,000, because all the inventory built in Year 1 was sold by the end of Year 2. Year 2 variable income is \$570,000 - \$235,000.
- \$360,000
  > This adds back \$25,000 for the deferral in Year 1 and another \$25,000 for its release in Year 2. Only the release affects Year 2.

In Year 1, absorption income exceeded variable income by \$25,000, the fixed overhead deferred in the inventory built that year. Moon Bear ended Year 2 with no inventory, so that inventory was sold in Year 2, and the \$25,000 came out of inventory into absorption cost of goods sold. Absorption income is therefore \$25,000 lower than variable income in Year 2: \$310,000 + \$25,000 = \$335,000. Put another way, both methods earn the same total over the life of the inventory: \$260,000 + \$310,000 = \$235,000 + \$335,000 = \$570,000.

```drawing
id: FIG-BAR-00559
# Over the two years, both methods earn the same
text: A table. Absorption costing, Year 1: $260,000; Year 2: $310,000; Both years: $570,000. Variable costing, Year 1: 235,000; Year 2: 335,000; Both years: 570,000. Difference, Year 1: $25,000; Year 2: ($25,000); Both years: $0.
table Operating income | Year 1 | Year 2 | Both years
- Absorption costing | $260,000 | $310,000 | $570,000
- Variable costing | 235,000 | __335,000__ | 570,000
- (total) Difference | $25,000 | ($25,000) | $0
[phone]
table Income | Absorption | Variable
- Year 1 | $260,000 | $235,000
- Year 2 | 310,000 | __335,000__
- (total) Both years | $570,000 | $570,000
```

</MultipleChoice>

### Why the Choice Matters to Managers {/* #why-the-choice-matters-to-managers */}

<Picture name="open-dock" />

Absorption income rises when production rises, even if sales do not. A manager rewarded on absorption income can raise reported profit by producing more than customers buy, leaving the fixed costs in a warehouse full of inventory. Variable costing income moves only with sales, which is why managers use it, with its contribution margin format, for internal reporting, [cost-volume-profit analysis](./managerial-and-cost-accounting.md#cost-volume-profit-cvp-analysis), and performance evaluation, while the external financial statements use absorption costing.

| Production compared with sales | Inventory | Higher income |
|---|---|---|
| Production greater than sales | Increases | Absorption costing |
| Production less than sales | Decreases | Variable costing |
| Production equals sales | No change | Same under both |

<MultipleChoice id="MCQ-BAR-00116">

Sun Bear Co. began operations in Year 1. It produced 25,000 units and sold 20,000 units at \$60 each. Its costs for the year were:

| Cost | Amount |
|---|---:|
| Variable manufacturing cost per unit | \$24 |
| Fixed manufacturing overhead | 300,000 |
| Variable selling and administrative cost per unit sold | 3 |
| Fixed selling and administrative cost | 150,000 |

What amount should Sun Bear report as operating income for Year 1 under absorption costing?

- \$150,000
  > This subtracts the \$60,000 of fixed overhead in ending inventory from variable costing income instead of adding it. When production exceeds sales, absorption costing defers fixed overhead in inventory, so its income is higher.
- \$210,000
  > This is operating income under variable costing, which expenses all \$300,000 of fixed overhead. Absorption costing carries \$60,000 of it in the 5,000 unsold units.
- [o] \$270,000
  > Fixed overhead is \$12 per unit (\$300,000 ÷ 25,000), so each unit costs \$36. Sales of \$1,200,000 less cost of goods sold of \$720,000 and selling and administrative costs of \$210,000 leave \$270,000.
- \$300,000
  > This also treats the \$150,000 of fixed selling and administrative cost as a product cost (\$6 per unit) and defers \$30,000 of it in ending inventory. Selling and administrative costs are period costs under both methods.

Under absorption costing, fixed manufacturing overhead is a product cost: \$300,000 ÷ 25,000 units = \$12 per unit, for a unit cost of \$24 + \$12 = \$36. Cost of goods sold is 20,000 × \$36 = \$720,000, so gross profit is \$480,000. Selling and administrative costs are period costs under both methods: (20,000 × \$3) + \$150,000 = \$210,000, which leaves operating income of \$270,000. Variable costing income is \$210,000, and the \$60,000 difference is the fixed overhead in the 5,000 units of ending inventory (5,000 × \$12).

```drawing
id: FIG-BAR-00560
# One fifth of the fixed overhead waits in inventory
text: A bar. Fixed manufacturing overhead: 25,000 units at $12: $240,000 (20,000 units sold: cost of goods sold) and $60,000 (5,000 units left). So income is $270,000, not the $210,000 of variable costing.
stack max=300000 Fixed manufacturing overhead: 25,000 units at $12
- gray 240000 $240,000 ;; 20,000 units sold: cost of goods sold
- green 60000 $60,000 ;; 5,000 units left
small So income is $270,000, not the $210,000 of variable costing.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00117">

Grizzly Industries evaluates each plant manager on the plant's operating income measured under absorption costing. Which of the following actions by a plant manager would raise the plant's absorption costing income for the year while leaving its variable costing income unchanged?

- [o] Producing more units than it sells
  > Extra production spreads the year's fixed overhead over more units and leaves part of it in ending inventory, so absorption cost of goods sold falls. Variable costing expenses all of the year's fixed overhead, so its income does not move.
- Cutting fixed factory maintenance
  > Spending less on fixed overhead raises income under both methods. Variable costing expenses fixed overhead too, so it reports the saving in full.
- Lowering sales commissions per unit
  > Commissions are a selling cost, a period cost under both methods, so the saving raises both incomes by the same amount.
- Drawing down inventory instead of producing
  > Selling units carried over from earlier years releases the fixed overhead deferred in them into cost of goods sold, which lowers absorption income. Variable costing income does not change.

Absorption income rises with production even when sales do not, because each unit produced but not sold carries part of the year's fixed overhead onto the balance sheet. Variable costing income moves only with sales. That gap is why a manager rewarded on absorption income can raise reported profit by building inventory, and why many companies evaluate managers on variable costing income instead.

```drawing
id: FIG-BAR-00561
# Only absorption costing rewards a fuller warehouse
text: A table. Makes more than it sells, Absorption income: Rises; Variable income: No change. Uses up old inventory, Absorption income: Falls; Variable income: No change. Cuts maintenance, Absorption income: Rises; Variable income: Rises. Lowers commissions, Absorption income: Rises; Variable income: Rises.
table What the manager does | Absorption income | Variable income
- Makes more than it sells | __Rises__ | No change
- Uses up old inventory | Falls | No change
- Cuts maintenance | Rises | Rises
- Lowers commissions | Rises | Rises
[phone]
table What changes | Absorption | Variable
- Extra production | __Rises__ | No change
- Old stock used up | Falls | No change
- Less maintenance | Rises | Rises
- Lower commissions | Rises | Rises
```

</MultipleChoice>

### Normal Capacity and Abnormal Costs {/* #normal-capacity-and-abnormal-costs */}

If fixed overhead were simply divided by the units made, a bad year would load each unit with more fixed overhead, and inventory would carry the cost of an idle plant. U.S. GAAP (ASC 330) prevents that. Fixed production overhead is allocated to units on the basis of the plant's **normal capacity**, the production expected on average over a number of periods under normal circumstances, allowing for planned maintenance. Actual production may be used if it approximates normal capacity. The fixed overhead per unit is not increased because production is abnormally low or the plant is idle; the **unallocated overhead** is expensed in the period it is incurred. When production is abnormally high, the fixed overhead per unit is decreased, so inventory is not carried above cost. For the same reason, abnormal amounts of idle facility expense, freight, handling costs, and spoilage are charged to expense in the current period rather than included in inventory.

Kodiak Partners' normal capacity is 10,000 units a year, and its fixed overhead is \$200,000, so it inventories \$20 of fixed overhead per unit. Suppose a strike cuts Year 3 production to 6,000 units. The 6,000 units still carry \$20 each, \$120,000 in all, and the other \$80,000 is expensed in Year 3 as unallocated overhead, however many of the units are sold. Spreading the \$200,000 over 6,000 units, about \$33.33 each, would carry the cost of the strike forward in inventory. In an abnormally strong year of 12,500 units, the rate would instead fall to \$16 a unit, so that the units absorb no more than the \$200,000 actually incurred.

```drawing
id: FIG-BAR-00028
# A strike does not make each unit cost more
text: Kodiak Partners' $200,000 of fixed overhead in two years. In a normal year, it makes 10,000 units, and all $200,000 goes into inventory at $20 a unit. In the strike year, it makes 6,000 units, so $120,000 goes into inventory, still at $20 a unit, and $80,000 is expensed at once.
stack max=200000 A normal year: 10,000 units
- gray 200000 $200,000 ;; Into inventory, at $20 a unit
stack max=200000 The strike year: 6,000 units
- gray 120000 $120,000 ;; Into inventory, at $20 a unit
- green 80000 $80,000 ;; Expensed at once
```

<MultipleChoice id="MCQ-BAR-00118">

Panda Industries' plant has a normal capacity of 50,000 units a year, and its fixed manufacturing overhead is \$400,000 a year. In Year 2, an unusual equipment failure cut production to 40,000 units, an abnormally low level. Panda sold 36,000 units, and its variable manufacturing cost was \$12 a unit. It had no inventory at the start of Year 2. Under U.S. GAAP, how much fixed manufacturing overhead should Panda expense in Year 2?

- \$288,000
  > This expenses only the fixed overhead in the 36,000 units sold, at \$8 each. The \$80,000 that the 10,000 units not produced would have absorbed is unallocated overhead, expensed in Year 2.
- \$360,000
  > This spreads the \$400,000 over the 40,000 units actually produced, \$10 each. When production is abnormally low, the rate per unit stays at the normal-capacity rate of \$8.
- [o] \$368,000
  > The 36,000 units sold carry \$8 each, \$288,000, and the \$80,000 of overhead not allocated to production is expensed as incurred.
- \$400,000
  > This expenses all of the year's fixed overhead, as variable costing would. Under absorption costing, the 4,000 units in ending inventory carry \$32,000 of it.

The rate per unit is based on normal capacity: \$400,000 ÷ 50,000 = \$8. The 40,000 units produced absorb \$320,000, and the remaining \$80,000 is unallocated overhead, expensed in Year 2. Of the absorbed amount, the 36,000 units sold carry \$288,000 into cost of goods sold, and the 4,000 units in ending inventory carry \$32,000. The year's expense is \$288,000 + \$80,000 = \$368,000. The variable cost of \$12 a unit does not affect fixed overhead.

```drawing
id: FIG-BAR-00562
# Of the $400,000, only $32,000 stays in inventory
text: A bar. Fixed overhead, at the normal $8 a unit: $288,000 (36,000 units sold), $80,000 (10,000 never made) and $32,000. The $32,000 is for the 4,000 units still on hand. The rest is expense.
stack max=400000 Fixed overhead, at the normal $8 a unit
- green 288000 $288,000 ;; 36,000 units sold
- green 80000 $80,000 ;; 10,000 never made
- gray 32000 $32,000
small The $32,000 is for the 4,000 units still on hand. The rest is expense.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00119">

Grizzly Industries reports under U.S. GAAP. Which of the following costs should Grizzly include in the cost of its inventory?

- Air freight to rush materials after a purchasing error
  > Freight caused by an error is an abnormal amount of freight, which is charged to expense in the current period rather than included in inventory.
- Materials ruined in an unusual machine breakdown
  > Materials wasted in an unusual breakdown are abnormal spoilage, which is a current-period loss, not part of the cost of good units.
- Depreciation on a plant idled for months by a strike
  > Depreciation of a plant that a strike has idled is idle facility expense. Fixed overhead per unit is not increased for abnormally low production, so the cost is expensed as unallocated overhead.
- [o] Freight on materials bought from its usual supplier
  > Normal freight on materials is a cost of bringing them to the plant, so it is part of the cost of the materials and of the products made from them.

Inventory includes the costs normally incurred to bring goods to their present condition and location, such as the materials themselves and the usual freight to receive them. Under ASC 330, abnormal amounts of freight, handling costs, spoilage, and idle facility expense are charged to expense in the current period, and fixed overhead per unit is not increased because production is abnormally low. Rush freight after an error, materials ruined in an unusual breakdown, and depreciation on a plant idled by a strike are all abnormal costs.

```drawing
id: FIG-BAR-00563
# Only the normal costs of getting goods ready go into them
text: A table. Freight from the usual supplier, Normal?: Yes; Where it goes: Inventory. Rush freight after an error, Normal?: No; Where it goes: Expense. Materials ruined in a breakdown, Normal?: No; Where it goes: Expense. Depreciation during a strike, Normal?: No; Where it goes: Expense.
table Cost | Normal? | Where it goes
- Freight from the usual supplier | __Yes__ | Inventory
- Rush freight after an error | No | Expense
- Materials ruined in a breakdown | No | Expense
- Depreciation during a strike | No | Expense
```

</MultipleChoice>

---

## Comparing the Methods {/* #comparing-the-methods */}

<Picture name="three-folders" />

The methods answer different questions, so a company does not pick just one of them. It makes three separate choices. The first is **how to accumulate costs**: by job (job order costing) or by department (process costing), or a hybrid such as operation costing for batches of similar products. The second is **how to assign overhead**: one plantwide rate, departmental rates, or activity-based rates. The third is **what to inventory**: all manufacturing costs (absorption costing, required for external reporting) or only the variable ones (variable costing, for internal use). An ice cream maker such as Polar Inc. might use process costing with activity-based overhead rates, report under absorption costing, and evaluate its plant managers on variable costing.

| Method | Question it answers | Best fit | Key calculation |
|---|---|---|---|
| Job order | What did each job cost? | Distinct jobs, contracts, engagements | Predetermined overhead rate; job cost sheet |
| Process | What did each unit in a department cost? | Continuous production of identical units | Equivalent units; cost per equivalent unit |
| Activity-based | How should overhead be assigned? | Diverse products; large overhead | Activity rate for each cost pool |
| Absorption | Which costs are inventoried? All manufacturing costs | External reports under GAAP | Fixed overhead per unit in inventory |
| Variable | Which costs are inventoried? Variable manufacturing costs only | Internal decisions, CVP | Contribution margin |

<MultipleChoice id="MCQ-BAR-00120">

Panda Industries issues financial statements under U.S. GAAP to its lenders. Internally, it wants plant performance reports in which income rises and falls with sales, not with how much the plants produce. Which inventory costing method should Panda use in its external financial statements and in its internal plant reports, respectively?

- Absorption costing; absorption costing
  > Absorption costing is right for the external statements, but its income rises when a plant builds inventory, which is what Panda wants its internal reports to avoid.
- Variable costing; absorption costing
  > This reverses the two. GAAP requires absorption costing for external reporting, and variable costing is the internal method whose income moves with sales.
- Variable costing; variable costing
  > Variable costing suits the internal reports, but it is not acceptable under GAAP, which requires fixed manufacturing overhead to be included in inventory.
- [o] Absorption costing; variable costing
  > GAAP requires absorption costing in external statements, and variable costing, which expenses fixed overhead as incurred, gives an income that moves only with sales.

What to inventory is a separate choice from how costs are accumulated and how overhead is assigned, and a company can make it differently for different purposes. External statements under GAAP must use absorption costing, which inventories fixed manufacturing overhead. Internal reports often use variable costing, whose income depends on sales rather than production, so a plant manager cannot raise reported income by overproducing.

```drawing
id: FIG-BAR-00564
# One plant, with a method for each reader
text: A table. Method, For the lenders: Absorption costing; For the managers: Variable costing. Fixed overhead goes to, For the lenders: Inventory first; For the managers: Expense at once. Income follows, For the lenders: Sales and production; For the managers: Sales alone.
table | For the lenders | For the managers
- Method | Absorption costing | Variable costing
- Fixed overhead goes to | Inventory first | Expense at once
- Income follows | Sales and production | __Sales alone__
[phone]
table | Lenders | Managers
- Method | Absorption | Variable
- Fixed overhead | In inventory | Expensed
- Income follows | Sales and production | __Sales alone__
```

</MultipleChoice>

### Operation Costing {/* #operation-costing */}

<Picture name="sale-coat" />

Some products are made in batches that differ in their materials but go through the same standard operations. A clothing maker cuts and sews every jacket the same way, but a wool jacket and a nylon one use very different cloth, and only some jackets are waterproofed. **Operation costing** is the hybrid built for this. Like job order costing, it traces direct materials to each batch, or work order, because materials differ from batch to batch. Like process costing, it accumulates conversion costs (direct labor and overhead) by operation, computes one conversion cost per unit for each operation, and charges that amount to every unit that passes through the operation. A batch's cost is its own materials plus the conversion cost of each operation it goes through.

Panda Industries makes jackets in batches. Its conversion cost per jacket is \$6 in Cutting, \$14 in Sewing, and \$5 in Waterproofing. A batch of 500 rain jackets uses \$15,000 of materials and goes through all three operations, so it costs \$15,000 + 500 × (\$6 + \$14 + \$5) = \$27,500, or \$55 a jacket. A batch of 500 fleece jackets uses \$10,000 of materials and skips Waterproofing, so it costs \$10,000 + 500 × (\$6 + \$14) = \$20,000, or \$40 a jacket.

Process costing would average the two batches at \$47.50 a jacket, hiding the differences in materials and operations. Job order costing would track the labor and overhead on each batch separately, more record keeping than identical operations need.

```drawing
id: FIG-BAR-00029
# Both jackets pay the same for the same operation
text: What one jacket costs Panda Industries. A rain jacket costs $55: $30 of materials, $6 of cutting, $14 of sewing, and $5 of waterproofing. A fleece jacket costs $40: $20 of materials, and the same $6 of cutting and $14 of sewing, with no waterproofing.
stack max=55 A rain jacket: $55
- dark 30 $30 ;; Materials
- gray 6 $6 ;; Cutting
- gray 14 $14 ;; Sewing
- green 5 $5 ;; Waterproofing
stack max=55 A fleece jacket: $40
- dark 20 $20 ;; Materials
- gray 6 $6 ;; Cutting
- gray 14 $14 ;; Sewing
```

<MultipleChoice id="MCQ-BAR-00121">

Moon Bear Outdoors uses operation costing, with conversion costs per tent of \$8 in Cutting, \$20 in Sewing, and \$6 in Seam Sealing. Batch 41, 200 backpacking tents, used \$9,000 of materials and went through all three operations. Batch 42, 300 family tents, used \$12,000 of materials and went through Cutting and Sewing only. Selling costs are \$5 per tent. What is the cost of one tent in Batch 42?

- [o] \$68.00
  > Batch 42's own materials are \$12,000 ÷ 300 = \$40 a tent, and its two operations add \$8 + \$20 = \$28 of conversion cost.
- \$70.00
  > This averages the materials of both batches, \$21,000 ÷ 500 = \$42 a tent. Operation costing traces materials to each batch because they differ from batch to batch.
- \$72.40
  > This averages all the costs of both batches over all 500 tents, as process costing would. Operation costing keeps each batch's materials and operations separate.
- \$74.00
  > This also charges Seam Sealing's \$6 to Batch 42. A batch is charged only for the operations it goes through.

Under operation costing, Batch 42 carries its own materials, \$12,000, plus the conversion cost of the two operations it went through, 300 × (\$8 + \$20) = \$8,400. That is \$20,400, or \$68.00 a tent. Batch 41 costs \$9,000 + 200 × (\$8 + \$20 + \$6) = \$15,800, or \$79.00 a tent. Selling costs are period costs and are not part of the tents' cost.

```drawing
id: FIG-BAR-00565
# The family tents never see Seam Sealing
text: A table. Materials, Batch 41: $45; Batch 42: $40. Cutting, Batch 41: 8; Batch 42: 8. Sewing, Batch 41: 20; Batch 42: 20. Seam Sealing, Batch 41: 6; Batch 42: None. Cost, Batch 41: $79; Batch 42: $68.
table One tent | Batch 41 | Batch 42
- Materials | $45 | $40
- Cutting | 8 | 8
- Sewing | 20 | 20
- Seam Sealing | 6 | __None__
- (total) Cost | $79 | $68
```

</MultipleChoice>

---

## Summary of Key Formulas {/* #summary-of-key-formulas */}

| Formula | Equation |
|---|---|
| Activity rate | Activity cost pool ÷ Total driver volume |
| Absorption income - Variable income | Change in inventory units × Fixed MOH per unit |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-BAR-00006 */} Panda Industries' purchasing department costs \$48,000 a year and processes 400 purchase orders. Product X, a specialty product, accounts for 10% of direct labor hours but uses 50 purchase orders. How much purchasing cost does Product X receive under a direct labor hour allocation and under ABC, and what does the difference mean?

2. {/* #PRB-BAR-00007 */} **Cub Co.** produced 50,000 units and sold 46,000, with no beginning inventory. Fixed manufacturing overhead was \$300,000, and operating income under variable costing was \$180,000. What is operating income under absorption costing?

3. {/* #PRB-BAR-00008 */} Next year Cub Co. sells more units than it produces, and fixed overhead per unit is unchanged. Which method reports higher income, and why?

:::tip[Answers]

1. Under the labor hour allocation, Product X receives 10% × \$48,000 = **\$4,800**. Under ABC the rate is \$48,000 ÷ 400 = \$120 per purchase order, so it receives 50 × \$120 = **\$6,000**. The traditional allocation undercosts Product X by \$1,200, because a specialty product needs many small purchase orders relative to the labor it uses.

2. Fixed overhead is \$300,000 ÷ 50,000 = \$6 per unit, and inventory grew by 4,000 units, so absorption costing defers 4,000 × \$6 = \$24,000 in ending inventory. Absorption income is \$180,000 + \$24,000 = **\$204,000**.

3. **Variable costing.** When sales exceed production, inventory falls, and absorption costing releases fixed overhead deferred in the prior year's inventory into cost of goods sold. Variable costing expensed that overhead in the year it was incurred, so its income is higher in the year inventory declines.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00122">

Grizzly Industries' activity-based costing rates are \$600 per setup, \$150 per inspection, and \$20 per machine hour. It makes 12,000 units of Product Q a year in batches of 300, with one setup and one inspection per batch and 0.25 machine hours per unit. If it made the same 12,000 units in batches of 1,200, by what amount, if any, would the overhead assigned to Product Q decrease?

- \$0
  > This treats all the overhead as driven by volume. The units and machine hours stay the same, but batch-level costs fall with the number of batches.
- \$18,000
  > This counts only the setups saved (30 × \$600). Each batch also needs an inspection, another \$150 of batch-level cost.
- [o] \$22,500
  > The number of batches falls from 40 to 10, and each batch saved removes \$600 of setup cost and \$150 of inspection cost: 30 × \$750.
- \$30,000
  > This removes the batch-level cost of all 40 batches. The 10 larger batches still need a setup and an inspection each.

Batch-level costs depend on the number of batches, not the number of units. Product Q now takes 12,000 ÷ 300 = 40 batches, and in batches of 1,200 it would take 10. The 30 batches saved each remove \$600 + \$150 = \$750, a decrease of \$22,500. Machining cost is unit-level: 12,000 × 0.25 × \$20 = \$60,000 either way.

```drawing
id: FIG-BAR-00566
# Bigger batches save setups, not machine time
text: Bars to compare. Batches of 300: 40 setups and inspections: $60,000 (machining) and $30,000 (40 at $750). Batches of 1,200: 10 setups and inspections: $60,000 (machining), $7,500 and $22,500 saved.
stack max=90000 Batches of 300: 40 setups and inspections
- gray 60000 $60,000 ;; Machining
- green 30000 $30,000 ;; 40 at $750
stack max=90000 Batches of 1,200: 10 setups and inspections
- gray 60000 $60,000 ;; Machining
- green 7500 $7,500
- (hatch) 22500 $22,500 saved
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00123">

Bear Co. builds custom furniture. It has replaced its plantwide rate of \$15 per direct labor hour with activity-based rates: \$250 per setup, \$80 per design engineering hour, and \$30 per machine hour. Job 512, an order for 20 dining tables, used \$6,000 of direct materials and 200 direct labor hours at \$20 an hour. It needed 3 setups, 10 design engineering hours, and 40 machine hours. What is the cost of one table in Job 512?

- [o] \$637.50
  > Overhead is (3 × \$250) + (10 × \$80) + (40 × \$30) = \$2,750, and with \$6,000 of materials and \$4,000 of labor the job costs \$12,750, or \$637.50 a table.
- \$650.00
  > This applies the old plantwide rate, 200 hours × \$15 = \$3,000. Bear Co. now applies overhead with activity rates.
- \$850.00
  > This charges a setup for each of the 20 tables, as if setups were a unit-level activity. A setup is done once per batch, and Job 512 needed 3.
- \$877.50
  > This applies the \$30 machine hour rate to the job's 200 direct labor hours. Each activity rate is applied to its own driver, and the job ran 40 machine hours.

The job cost sheet collects the actual direct costs and the overhead applied at each activity rate. Direct materials are \$6,000 and direct labor is 200 × \$20 = \$4,000. Overhead is \$750 for setups, \$800 for design engineering, and \$1,200 for machining, or \$2,750. The job costs \$12,750, or \$12,750 ÷ 20 = \$637.50 a table. The old plantwide rate would have charged \$3,000 of overhead, because Job 512 uses a lot of labor but few setups and little machine time.

```drawing
id: FIG-BAR-00567
# Job 512 pays for the activities it uses
text: A running total: Materials, $6,000; labor, plus $4,000; 3 setups, plus $750; 10 design hours, plus $800; 40 machine hours, plus $1,200; 20 tables, $12,750. One table: $637.50.
bridge h=360 $
- (start) Materials | 6000
- Labor | +4000
- 3 setups | +750
- 10 design // hours | +800
- 40 machine // hours | +1200
- (total) 20 tables | 12750
small One table: $637.50
[phone]
table | Amount
- Materials | $6,000
- Labor | 4,000
- 3 setups | 750
- 10 design hours | 800
- 40 machine hours | 1,200
- (total) 20 tables | $12,750
small One table: $637.50
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00124">

Panda Industries began Year 2 with no inventory. It produced 40,000 units and sold 32,000 at \$45 each. Variable manufacturing cost was \$18 a unit, fixed manufacturing overhead was \$240,000, variable selling and administrative cost was \$3 per unit sold, and fixed selling and administrative cost was \$90,000. What amounts should Panda report as contribution margin under variable costing and as gross margin under absorption costing, respectively?

- \$768,000; \$576,000
  > This gross margin also deducts the \$3 variable selling cost in cost of goods sold. Selling costs are period costs, deducted after gross margin.
- [o] \$768,000; \$672,000
  > Contribution margin deducts all variable costs, \$21 a unit, from the \$45 price. Gross margin deducts the absorption cost of \$24 a unit, \$18 plus \$6 of fixed overhead.
- \$768,000; \$864,000
  > This gross margin deducts only variable manufacturing cost, as the variable costing format does. Absorption cost of goods sold also carries \$6 a unit of fixed overhead.
- \$864,000; \$672,000
  > This contribution margin leaves out the \$3 variable selling cost. Contribution margin deducts every variable cost, whether manufacturing or selling.

Sales are 32,000 × \$45 = \$1,440,000. Contribution margin deducts all variable costs: 32,000 × (\$18 + \$3) = \$672,000, leaving \$768,000. Under absorption costing, fixed overhead is \$240,000 ÷ 40,000 = \$6 a unit, so a unit costs \$24, cost of goods sold is 32,000 × \$24 = \$768,000, and gross margin is \$672,000. Fixed selling and administrative cost is deducted after both margins.

```drawing
id: FIG-BAR-00568
# Each margin leaves out a cost that the other takes off
text: A table. Sales, Variable costing: $1,440,000; Absorption costing: $1,440,000. Variable manufacturing, Variable costing: (576,000); Absorption costing: (576,000). Variable selling, Variable costing: (96,000); Absorption costing: Not yet. Fixed overhead, Variable costing: Not yet; Absorption costing: (192,000). Margin, Variable costing: $768,000; Absorption costing: $672,000.
table For 32,000 units sold | Variable costing | Absorption costing
- Sales | $1,440,000 | $1,440,000
- Variable manufacturing | (576,000) | (576,000)
- Variable selling | (96,000) | __Not yet__
- Fixed overhead | __Not yet__ | (192,000)
- (total) Margin | $768,000 | $672,000
[phone]
table In thousands | Variable | Absorption
- Sales | $1,440 | $1,440
- Variable manufacturing | (576) | (576)
- Variable selling | (96) | __Not yet__
- Fixed overhead | __Not yet__ | (192)
- (total) Margin | $768 | $672
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00125">

Grizzly Industries' plant has a normal capacity of 20,000 units a year, and its fixed manufacturing overhead is \$400,000 a year. It had no inventory at the start of Year 2. A strike cut Year 2 production to 16,000 units, an abnormally low level, and Grizzly sold 13,000 units. Its Year 2 operating income under variable costing was \$300,000. What was Grizzly's Year 2 operating income under absorption costing, as U.S. GAAP applies it?

- \$240,000
  > This subtracts the \$60,000 deferred in ending inventory. Inventory grew, so absorption costing expenses less fixed overhead than variable costing, and its income is higher.
- \$280,000
  > This also deducts the \$80,000 of unallocated overhead. Variable costing income already reflects all \$400,000 of fixed overhead, so only the amount deferred in inventory separates the two incomes.
- [o] \$360,000
  > The 3,000 units in ending inventory carry \$20 each of fixed overhead at the normal-capacity rate, so absorption costing defers \$60,000 that variable costing expenses.
- \$375,000
  > This spreads the fixed overhead over the 16,000 units actually produced, \$25 each, and defers \$75,000. When production is abnormally low, the rate stays at the normal-capacity rate of \$20.

The rate per unit is based on normal capacity: \$400,000 ÷ 20,000 = \$20. Production absorbs 16,000 × \$20 = \$320,000, and the other \$80,000 is unallocated overhead, expensed in Year 2. The 13,000 units sold carry \$260,000 into cost of goods sold, and the 3,000 units in ending inventory carry \$60,000. Absorption costing expenses \$260,000 + \$80,000 = \$340,000 of fixed overhead against variable costing's \$400,000, so its income is \$60,000 higher: \$360,000.

```drawing
id: FIG-BAR-00569
# The strike's idle overhead is expensed under both methods
text: Bars to compare. Variable costing expenses all of it: $400,000. Absorption costing, at the normal $20 a unit: $260,000 (13,000 units sold), $80,000 (4,000 never made) and $60,000 (in inventory). Absorption income is $60,000 higher: $360,000.
stack max=400000 Variable costing expenses all of it
- gray 400000 $400,000
stack max=400000 Absorption costing, at the normal $20 a unit
- gray 260000 $260,000 ;; 13,000 units sold
- dark 80000 $80,000 ;; 4,000 never made
- (hatch) 60000 $60,000 ;; In inventory
small Absorption income is $60,000 higher: $360,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00126">

In September, Polar Inc.'s Freezing Department added direct labor of \$70,000, variable overhead of \$30,000, and fixed overhead of \$50,000 for 20,000 equivalent units of conversion under the FIFO method. Transferred-in cost was \$15.00 per equivalent unit under variable costing. On September 30, 4,000 gallons were in process, 50% complete as to conversion. Under variable costing, what is the cost of Freezing's September 30 work in process?

- \$67,000
  > This costs conversion at direct labor alone, \$3.50 per equivalent unit. Variable overhead is a product cost under variable costing too.
- [o] \$70,000
  > Each of the 4,000 gallons holds \$15.00 of transferred-in cost, \$60,000, and the 2,000 equivalent units of conversion cost \$5.00 each, \$10,000.
- \$75,000
  > This includes fixed overhead in conversion cost, \$7.50 per equivalent unit, as absorption costing does. Variable costing expenses fixed overhead as it is incurred.
- \$80,000
  > This counts the 4,000 gallons as fully converted. They are 50% complete, so they hold 2,000 equivalent units of conversion.

Under variable costing, conversion cost includes only the variable costs: (\$70,000 + \$30,000) ÷ 20,000 = \$5.00 per equivalent unit. Transferred-in cost is treated like a material added at the start, so each gallon in process has all of it: 4,000 × \$15.00 = \$60,000. Conversion is 4,000 × 50% = 2,000 equivalent units at \$5.00, or \$10,000. Ending work in process is \$70,000. Under absorption costing, conversion would cost \$7.50 per equivalent unit, and ending work in process would be \$75,000.

```drawing
id: FIG-BAR-00570
# The gallons arrived complete, and half the freezing is done
text: Bars to compare. Transferred in, at $15.00 a gallon: 4,000 gallons ($60,000). Variable conversion, at $5.00: 2,000 ($10,000) and Still to do.
stack max=4000 Transferred in, at $15.00 a gallon
- gray 4000 4,000 gallons ;; $60,000
stack max=4000 Variable conversion, at $5.00
- green 2000 2,000 ;; $10,000
- (hatch) 2000 Still to do
```

</MultipleChoice>
