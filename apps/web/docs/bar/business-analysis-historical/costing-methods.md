---
uid: bar-costing-methods
description: "Job order and process costing: product costs, cost flows, equivalent units, and spoilage. Free BAR chapter with practice questions."
---

# Job Order and Process Costing

<Picture name="factory-machine" />

A company that makes things has to answer a deceptively simple question: what did each unit cost? The answer sets the value of inventory on the balance sheet and cost of goods sold on the income statement, and it is the starting point for pricing, bidding, and deciding which products to keep. No single method answers it for every business. A furniture shop that builds each order to a customer's design tracks costs job by job. An ice cream plant that runs the same product through the same tanks all month averages its costs over everything it made. Either one can refine how it spreads overhead, and either can choose whether fixed factory costs belong in inventory at all.

The BAR blueprint tests this in Area I, Group A, Topic 3, at the **Application** skill level: "Describe and use the different costing methods including absorption, variable, activity-based, process and job order costing." This chapter covers job order and process costing. Expect to compute a predetermined overhead rate and the over- or underapplied balance, and to work equivalent units and a cost per unit.

The chapter starts with the product costs that every method assigns and the accounts they flow through. It then works a full year of job order costing at Bear Co. and a month of process costing at Polar Inc. under both the weighted average and FIFO methods. It ends with a summary of formulas and practice questions. Activity-based costing, absorption and variable costing, and a comparison of all the methods are in [Activity-Based, Absorption, and Variable Costing](./activity-based-and-variable-costing.md). How costs behave (fixed, variable, and mixed) is covered in [Managerial and Cost Accounting](./managerial-and-cost-accounting.md#cost-classifications), and how standard costs are used to measure performance is covered in [Variance Analysis](./variance-analysis.md).

---

## Product Costs and the Flow of Costs {/* #product-costs-and-the-flow-of-costs */}

<Picture name="factory" />

A manufacturer's costs fall into two groups. **Product costs** are the costs of making the goods: direct materials, direct labor, and **manufacturing overhead**, which is every other factory cost (indirect materials such as glue and screws, supervisors' wages, factory rent, utilities, and depreciation of equipment). Product costs are inventoried, so they become an expense only when the goods are sold, as cost of goods sold. **Period costs**, such as selling and administrative expenses, are expensed in the period they are incurred. Two groupings recur in questions: **prime cost** is direct materials plus direct labor, and **conversion cost** is direct labor plus manufacturing overhead, the cost of converting materials into a product.

Product costs move through three inventory accounts on their way to cost of goods sold:

```mermaid
%% FIG-BAR-00019
flowchart TB
  RM[Raw Materials] -->|direct<br/>materials| WIP[Work in Process]
  LAB[Factory labor] -->|direct<br/>labor| WIP
  RM -->|indirect<br/>materials| MOH[Manufacturing<br/>Overhead]
  LAB -->|indirect<br/>labor| MOH
  MOH -->|applied<br/>overhead| WIP
  WIP -->|goods finished| FG[Finished Goods]
  FG -->|goods sold| COGS[Cost of Goods Sold]
```

The cost of the goods finished during a period is the **cost of goods manufactured**: beginning work in process, plus the direct materials, direct labor, and overhead added during the period, minus ending work in process. The methods in this chapter and in [Activity-Based, Absorption, and Variable Costing](./activity-based-and-variable-costing.md) differ in how they get costs into Work in Process (by job or by department), how they spread overhead, and whether fixed overhead enters the inventory accounts at all.

<MultipleChoice id="MCQ-BAR-00075">

Panda Industries reported the following for Year 2. All of the materials it used in production were direct materials.

| Item | Amount |
|---|---:|
| Raw materials, January 1 | \$30,000 |
| Purchases of raw materials | 250,000 |
| Raw materials, December 31 | 40,000 |
| Direct labor | 180,000 |
| Manufacturing overhead applied | 150,000 |
| Work in process, January 1 | 45,000 |
| Work in process, December 31 | 60,000 |
| Finished goods, January 1 | 70,000 |
| Finished goods, December 31 | 50,000 |
| Selling and administrative expenses | 95,000 |

What was Panda's cost of goods manufactured for Year 2?

- [o] \$555,000
  > Direct materials used are \$30,000 + \$250,000 - \$40,000 = \$240,000. With direct labor and overhead, \$570,000 of cost was added, and the \$15,000 increase in work in process leaves \$555,000 for the goods finished.
- \$565,000
  > This uses the \$250,000 of materials purchased instead of the \$240,000 used. The \$10,000 increase in raw materials was bought but not yet put into production.
- \$570,000
  > This is the manufacturing cost added during the year. Cost of goods manufactured also adjusts for work in process, which grew by \$15,000 because some of that cost is in unfinished goods.
- \$575,000
  > This is cost of goods sold: cost of goods manufactured plus the \$20,000 decrease in finished goods. Cost of goods manufactured stops before the finished goods adjustment.

Direct materials used are beginning raw materials plus purchases minus ending raw materials: \$30,000 + \$250,000 - \$40,000 = \$240,000. Manufacturing cost added is \$240,000 + \$180,000 + \$150,000 = \$570,000. Cost of goods manufactured is beginning work in process plus cost added minus ending work in process: \$45,000 + \$570,000 - \$60,000 = \$555,000. Cost of goods sold would be \$555,000 + \$70,000 - \$50,000 = \$575,000. Selling and administrative expenses are period costs and never enter the inventory accounts.

```drawing
id: FIG-BAR-00519
# What goes into production, less what is not finished yet
text: A T account of Work in Process: debit side, January 1, $45,000; debit side, Direct materials used, $240,000; debit side, Direct labor, $180,000; debit side, Overhead applied, $150,000; credit side, Finished goods, $555,000; debit side, December 31, $60,000.
tacct Work in Process
- left January 1 | 45,000
- left Direct materials used | 240,000
- left Direct labor | 180,000
- left Overhead applied | 150,000
- right Finished goods | 555,000
- left (total) December 31 | 60,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00076">

Kodiak Corp. builds custom trailers. Its manufacturing costs for March, Year 2, were:

| Cost | Amount |
|---|---:|
| Direct materials used | \$84,000 |
| Direct labor | 56,000 |
| Indirect materials | 9,000 |
| Indirect labor | 21,000 |
| Factory rent and utilities | 30,000 |
| Sales commissions | 14,000 |

What was Kodiak's conversion cost for March?

- \$60,000
  > This is manufacturing overhead alone (\$9,000 + \$21,000 + \$30,000). Conversion cost also includes direct labor, the other cost of turning materials into a product.
- [o] \$116,000
  > Conversion cost is direct labor of \$56,000 plus manufacturing overhead of \$60,000, which is the indirect materials, the indirect labor, and the factory rent and utilities.
- \$130,000
  > This counts the \$14,000 of sales commissions as overhead. Commissions are a selling cost, a period cost that never enters the inventory accounts.
- \$140,000
  > This is prime cost, direct materials plus direct labor. Conversion cost pairs direct labor with manufacturing overhead instead of with materials.

Manufacturing overhead is every factory cost other than direct materials and direct labor: \$9,000 + \$21,000 + \$30,000 = \$60,000. Conversion cost is direct labor plus overhead, \$56,000 + \$60,000 = \$116,000, and prime cost is direct materials plus direct labor, \$84,000 + \$56,000 = \$140,000. Direct labor belongs to both groupings. Sales commissions are a period cost and belong to neither.

```drawing
id: FIG-BAR-00520
# Direct labor belongs to both groupings
text: Bars to compare. Prime cost: $140,000: $84,000 (direct materials) and $56,000 (direct labor). Conversion cost: $116,000: $56,000 (direct labor) and $60,000 (overhead).
stack max=200000 Prime cost: $140,000
- gray 84000 $84,000 ;; Direct materials
- green 56000 $56,000 ;; Direct labor
- (hatch) 60000
stack max=200000 Conversion cost: $116,000
- (hatch) 84000
- green 56000 $56,000 ;; Direct labor
- dark 60000 $60,000 ;; Overhead
```

</MultipleChoice>

### Overtime Premium and Idle Time {/* #overtime-premium-and-idle-time */}

<Picture name="overtime" />

Not every dollar paid to the people who build the products is direct labor. When a furniture maker works overtime at time and a half, the extra half, the **overtime premium**, is usually charged to manufacturing overhead rather than to the job that happened to be on the bench after hours. Jobs are scheduled more or less at random, and the overtime was caused by the total volume of work, so every job should share its cost through the overhead rate. The exception is a rush order: when one customer's demand for early delivery causes the overtime, the premium is charged to that customer's job. **Idle time**, paid hours in which workers wait for materials, a repair, or the next order, is also overhead, because no job caused it. Pay at the regular rate for the hours actually spent on jobs stays direct labor.

Suppose a Bear Co. furniture maker paid \$20 an hour works 50 hours in a week, 10 of them overtime at time and a half, and spends 2 of the 50 hours waiting for a late delivery of walnut. Her pay is (50 × \$20) + (10 × \$10) = \$1,100. Direct labor is the 48 hours spent on jobs at the regular rate, \$960. Manufacturing overhead gets the other \$140: the \$100 premium and \$40 for the 2 idle hours. Had the overtime been worked to finish one customer's rush order, the \$100 premium would have gone to that order's job instead.

```drawing
id: FIG-BAR-00020
# $140 of a week's pay belongs to every job
text: A Bear Co. furniture maker's pay for the week is $1,100. The 48 hours worked on jobs, at $20 an hour, are $960 of direct labor. The other $140 is manufacturing overhead, shared by all the jobs: the $100 overtime premium and $40 for 2 idle hours.
stack max=1100 A furniture maker's week: $1,100
- gray 960 $960 ;; Direct labor, for the 48 hours on jobs
- green 140 $140 ;; Overhead, for the premium and idle time
```

<MultipleChoice id="MCQ-BAR-00077">

Grizzly Inc. pays its cabinetmaking crew \$24 an hour, with time and a half for overtime, and applies overhead at \$15 per direct labor hour. The 500 hours it paid for in one week included 60 overtime hours worked to reduce a general backlog and 20 idle hours during a saw repair. What amount of this pay should Grizzly charge to manufacturing overhead?

- \$480
  > This counts only the idle time and charges the overtime premium to the jobs worked during the overtime hours. The overtime came from the general backlog, so every job should share the premium through overhead.
- \$720
  > This counts only the overtime premium and treats the 20 idle hours as direct labor. No job caused the idle time, so its cost is overhead.
- [o] \$1,200
  > Overhead gets the overtime premium, 60 hours × \$12 = \$720, and the idle time, 20 hours × \$24 = \$480.
- \$2,640
  > This charges all of the overtime pay, 60 hours × \$36 = \$2,160, to overhead, plus the idle time. Only the premium, the extra \$12 an hour, is overhead; the regular pay for overtime hours spent on jobs is direct labor.

The crew earned 500 × \$24 = \$12,000 at the regular rate plus an overtime premium of 60 × \$12 = \$720, or \$12,720 in all. Manufacturing overhead receives the \$720 premium, because the overtime came from the overall volume of work rather than from one job, and the cost of the 20 idle hours, 20 × \$24 = \$480, because no job caused them: \$1,200 in all. The other 480 hours at \$24, or \$11,520, are direct labor charged to the jobs. The \$15 rate is how overhead is applied to jobs; it does not change how the payroll itself is classified.

```drawing
id: FIG-BAR-00521
# Two parts of the pay belong to no one job
text: A table. 480 hours of work at $24, Amount: $11,520; Charged to: The jobs. Overtime premium: 60 hours at $12, Amount: 720; Charged to: Overhead. 20 idle hours at $24, Amount: 480; Charged to: Overhead. 500 hours paid, Amount: $12,720.
table The crew's pay | Amount | Charged to
- 480 hours of work at $24 | $11,520 | The jobs
- Overtime premium: 60 hours at $12 | 720 | __Overhead__
- 20 idle hours at $24 | 480 | __Overhead__
- (total) 500 hours paid | $12,720 |
[phone]
table Pay | Amount | Goes to
- 480 hours at $24 | $11,520 | Jobs
- Premium, 60 at $12 | 720 | __Overhead__
- 20 idle hours | 480 | __Overhead__
- (total) 500 hours | $12,720 |
```

</MultipleChoice>

---

## Job Order Costing {/* #job-order-costing */}

<Picture name="builder" />

Job order costing tracks costs to **individual jobs, batches, or contracts**. It fits work where each job is distinct and the customer pays for that job, such as custom furniture, construction projects, and print runs. Service firms use it too: for an audit or consulting engagement, the job is the engagement and its main cost is professional time.

Direct materials and direct labor are traced to each job from materials requisitions and time records. Manufacturing overhead cannot be traced, so it is **applied** to jobs at a rate. This combination of actual direct costs and applied overhead is called **normal costing**. A standard costing system goes one step further and charges standard amounts for all three, as [Variance Analysis](./variance-analysis.md#standard-costs) explains.

<MultipleChoice id="MCQ-BAR-00078">

Grizzly Inc. builds custom cabinets and uses a normal costing system. Which of the following does Grizzly charge to each job?

- [o] Actual direct materials, actual direct labor, and applied overhead
  > Direct materials and direct labor are traced to each job at their actual cost, from requisitions and time records, and overhead, which cannot be traced, is applied at a predetermined rate.
- Actual direct materials, actual direct labor, and actual overhead
  > This is actual costing. Actual overhead is not known until the year ends, so normal costing charges jobs with overhead at a predetermined rate instead.
- Standard direct materials, standard direct labor, and applied overhead
  > This describes a standard costing system, which charges standard amounts for all three costs. Normal costing charges each job its actual direct costs.
- Actual direct materials and actual direct labor, with no overhead
  > Overhead is a product cost even though it cannot be traced to a job. Every job carries its share through the predetermined rate.

Normal costing combines actual direct costs with applied overhead: each job is charged the materials and labor it actually used, plus the predetermined overhead rate times its actual use of the allocation base. The difference between applied and actual overhead is dealt with at year-end as over- or underapplied overhead. A standard costing system goes further and charges standard amounts for materials and labor as well.

```drawing
id: FIG-BAR-00522
# Normal costing estimates only the overhead
text: A table. Direct materials, Normal costing: Actual; Standard costing: Standard. Direct labor, Normal costing: Actual; Standard costing: Standard. Overhead, Normal costing: Applied at a set rate; Standard costing: Standard.
table Charged to each job | Normal costing | Standard costing
- Direct materials | Actual | Standard
- Direct labor | Actual | Standard
- Overhead | __Applied at a set rate__ | Standard
[phone]
table On each job | Normal | Standard
- Materials | Actual | Standard
- Labor | Actual | Standard
- Overhead | __Applied__ | Standard
```

</MultipleChoice>

### The Predetermined Overhead Rate {/* #the-predetermined-overhead-rate */}

Overhead is applied with a **predetermined overhead rate (POHR)**, set at the start of the year from estimates:

$$
\text{POHR} = \frac{\text{Estimated Total Manufacturing Overhead}}{\text{Estimated Total Allocation Base}}
$$

Why not use actual overhead? Because it is not known until the year ends, and jobs need costs, and prices, now. A rate computed each month from actual costs would also make identical jobs cost more in a month with a large heating bill, or in a slow month that spreads the same rent over fewer hours. One annual rate smooths those swings. The allocation base should be the activity that best drives overhead: direct labor hours in a labor-intensive shop, machine hours in an automated one.

**Bear Co.** builds custom furniture. For 2026 it estimates manufacturing overhead of \$600,000 and 40,000 direct labor hours (DLH):

$$
\text{POHR} = \frac{\$600{,}000}{40{,}000 \text{ DLH}} = \$15 \text{ per DLH}
$$

Every job is charged \$15 of overhead for each direct labor hour it actually uses.

Some companies use direct labor **cost** as the base, which makes the rate a percentage. Had Bear Co. estimated its direct labor cost at \$800,000 (40,000 hours at \$20), the rate would be \$600,000 ÷ \$800,000 = 75% of direct labor cost, and a job with \$2,400 of direct labor would be charged \$1,800 of overhead. Whatever the base, the rate is applied to the job's actual use of that same base: hours for an hourly rate, labor dollars for a percentage of labor cost.

<MultipleChoice id="MCQ-BAR-00079">

Panda Industries makes custom store fixtures. Its heating bills peak in the winter, and its production varies by month. Which of the following is the main advantage of applying overhead at a predetermined annual rate based on direct labor hours, rather than at a rate computed each month from actual overhead and hours?

- It assigns each job the overhead the job actually caused
  > A predetermined rate charges an estimate, the rate times the job's hours, not the overhead the job caused. Overhead cannot be traced to jobs.
- It makes applied overhead equal actual overhead for the year
  > The rate is an estimate, so applied overhead rarely equals actual overhead. The difference is the over- or underapplied balance closed at year-end.
- It leaves fixed factory costs out of the cost of each job
  > The rate includes fixed factory costs such as rent and depreciation. Leaving them out of product cost is variable costing, a separate choice.
- [o] It costs jobs promptly and evens out monthly swings
  > Actual overhead is not known until the year ends, and jobs need costs, and prices, before then. One annual rate also keeps identical jobs from costing more in a cold month or a slow one.

The predetermined rate is estimated annual overhead divided by the estimated annual allocation base, so Panda can cost and price a job as soon as it is done. A rate computed monthly from actual costs would charge an identical job more in a month with a large heating bill, or in a slow month that spreads the same rent over fewer hours. Because the rate is an estimate, applied overhead will differ from actual overhead, and the difference is closed at year-end.

```drawing
id: FIG-BAR-00523
# A monthly rate makes the same job dearer in winter
text: A line chart of overhead for each labor hour over a year, with no amounts. A rate worked out each month is high in the winter and low in the summer. One annual rate stays level all year.
chart h=420 x=1..12 y=0..10:20 xt="1 January, 6.5 Summer, 12 December"
- line gray 1,8.6 2,8 3,6.6 4,5 5,3.9 6,3.4 7,3.2 8,3.4 9,4 10,5.2 11,6.8 12,8.2 at=7.6,1.3 ;; A rate worked out each month
- line green 1,5.4 12,5.4 at=5.4,7.6 ;; One annual rate
[phone]
chart h=480 x=1..12 y=0..10:20 xt="1.6 January, 6.5 Summer, 11 December"
- line gray 1,8.6 2,8 3,6.6 4,5 5,3.9 6,3.4 7,3.2 8,3.4 9,4 10,5.2 11,6.8 12,8.2 at=3.4,1.3 ;; A rate each month
- line green 1,5.4 12,5.4 at=4.6,7.8 ;; One annual rate
```

</MultipleChoice>

### The Job Cost Sheet {/* #the-job-cost-sheet */}

<Picture name="receipts" />

Each job has a **job cost sheet**, the subsidiary record that collects its costs. The cost sheets of unfinished jobs support the Work in Process balance, and those of finished but unsold jobs support Finished Goods.

In March, Bear Co. built 20 conference tables for a hotel chain as Job 301. Bear Co. pays its furniture makers \$20 an hour. The job's cost sheet shows:

| Cost | Source | Detail | Amount |
|---|---|---|---:|
| Direct materials | Requisition 1101 | Walnut and hardware | \$4,200 |
| Direct materials | Requisition 1124 | Glass tops | \$2,600 |
| Direct labor | Time tickets | 120 hours × \$20 | \$2,400 |
| Overhead applied | POHR | 120 hours × \$15 | \$1,800 |
| **Total job cost** | | | **\$11,000** |
| **Cost per table** | | 20 tables | **\$550** |

The \$550 per table is the basis for the job's gross margin and for bidding on similar work. Notice that the \$1,800 of overhead is an estimate, \$15 for every hour worked, and not the overhead the job actually caused.

<MultipleChoice id="MCQ-BAR-00080">

Sun Bear Co. applies overhead at a predetermined rate based on machine hours. For Year 2, it estimated overhead of \$720,000, 48,000 machine hours, and 30,000 direct labor hours; actual overhead was \$750,000. Job 52, for 30 display cases, used \$3,000 of direct materials, 150 direct labor hours at \$18 an hour, and 90 machine hours. What is the cost of one display case in Job 52?

- \$190
  > This leaves out overhead. A job's cost includes the overhead applied to it as well as its direct materials and direct labor.
- [o] \$235
  > The rate is \$720,000 ÷ 48,000 = \$15 per machine hour, so the job's 90 machine hours carry \$1,350 of overhead. With \$3,000 of materials and \$2,700 of labor, the job costs \$7,050, or \$235 a case.
- \$265
  > This multiplies the machine hour rate by the job's 150 direct labor hours. A rate is applied to the base it was built on, and Job 52 ran 90 machine hours.
- \$310
  > This builds the rate on direct labor hours (\$720,000 ÷ 30,000 = \$24) and applies \$3,600 of overhead. Sun Bear's allocation base is machine hours.

The predetermined rate is estimated overhead divided by the estimated base: \$720,000 ÷ 48,000 machine hours = \$15. Job 52 is charged 90 × \$15 = \$1,350 of overhead, so its cost is \$3,000 + \$2,700 (150 hours × \$18) + \$1,350 = \$7,050, or \$7,050 ÷ 30 = \$235 a case. The \$750,000 of actual overhead does not change the job cost sheet. Under normal costing, jobs carry applied overhead, and the difference from actual overhead is handled at year-end as over- or underapplied overhead.

```drawing
id: FIG-BAR-00524
# Job 52 pays the estimated rate, whatever overhead really is
text: A running total: Materials, $3,000; 150 hours of labor at $18, plus $2,700; 90 machine hours at $15, plus $1,350; job 52, $7,050. For 30 display cases, $235 each.
bridge h=360 $
- (start) Materials | 3000
- 150 hours // of labor at $18 | +2700
- 90 machine // hours at $15 | +1350
- (total) Job 52 | 7050
small For 30 display cases, $235 each.
[phone]
table | Amount
- Materials | $3,000
- 150 hours of labor at $18 | 2,700
- 90 machine hours at $15 | 1,350
- (total) Job 52 | $7,050
small For 30 display cases, $235 each.
```

</MultipleChoice>

### Journal Entries for the Flow of Costs {/* #journal-entries-for-the-flow-of-costs */}

Bear Co.'s 2026 transactions, summarized for the year, show how costs flow through the accounts. Raw Materials began the year at \$25,000. To keep the example simple, there were no jobs in process and no finished jobs on hand at the start of the year.

Bear Co. bought \$420,000 of materials on account. Requisitions sent \$380,000 of direct materials to jobs and \$30,000 of indirect materials (glue, sandpaper, and finishes) to the factory floor, leaving \$35,000 in Raw Materials at year-end.

```journal
Materials purchased
Dr. Raw Materials[a] 420,000
Cr. Accounts Payable[l] 420,000
```

```journal
Materials requisitioned
Dr. Work in Process[a] 380,000
Dr. Manufacturing Overhead[clr] 30,000
Cr. Raw Materials[a] 410,000
```

Furniture makers worked 41,000 direct labor hours at \$20, or \$820,000. Supervisors, maintenance staff, and material handlers earned \$150,000 of indirect labor.

```journal
Factory labor
Dr. Work in Process[a] 820,000
Dr. Manufacturing Overhead[clr] 150,000
Cr. Wages Payable[l] 970,000
```

<Picture name="ledger" />

Other actual overhead included \$240,000 of depreciation on factory equipment and \$215,000 of factory rent, utilities, and insurance. Actual overhead is debited to Manufacturing Overhead as it is incurred. Overhead is applied to jobs at \$15 for each of the 41,000 hours actually worked, or \$615,000, and credited to the same account.

```journal
Other overhead incurred
Dr. Manufacturing Overhead[clr] 455,000
Cr. Accumulated Depreciation[ca] 240,000
Cr. Accounts Payable[l] 215,000
```

```journal
Overhead applied
Dr. Work in Process[a] 615,000
Cr. Manufacturing Overhead[clr] 615,000
```

Jobs costing \$1,615,000 were finished during the year, and jobs costing \$1,315,000 were delivered to customers. Bear Co. also records each sale at the price billed (debit Accounts Receivable, credit Sales).

```journal
Jobs completed
Dr. Finished Goods[a] 1,615,000
Cr. Work in Process[a] 1,615,000
```

```journal
Jobs sold
Dr. Cost of Goods Sold[x] 1,315,000
Cr. Finished Goods[a] 1,315,000
```

The job cost sheets show where the year's \$1,815,000 of manufacturing costs ended up:

| Account | Materials | Labor | Overhead | Total |
|---|---:|---:|---:|---:|
| Work in Process | \$56,500 | \$82,000 | \$61,500 | \$200,000 |
| Finished Goods | \$84,750 | \$123,000 | \$92,250 | \$300,000 |
| Cost of Goods Sold | \$238,750 | \$615,000 | \$461,250 | \$1,315,000 |
| **Total** | **\$380,000** | **\$820,000** | **\$615,000** | **\$1,815,000** |

The cost of goods manufactured is the \$1,815,000 of costs added, minus the \$200,000 still in process at year-end, or \$1,615,000. Cost of goods sold is that amount minus the \$300,000 of finished jobs not yet delivered, or \$1,315,000.

<MultipleChoice id="MCQ-BAR-00081">

Cub Co. builds custom boats and applies manufacturing overhead at 150% of direct labor cost. At December 31, Year 2, its job cost sheets show the following:

| Job | Status | Direct materials | Direct labor |
|---|---|---:|---:|
| 16 | Finished, awaiting delivery | \$9,000 | \$4,800 |
| 17 | In process | 8,000 | 4,000 |
| 18 | In process | 5,000 | 2,000 |

What amount should Cub report as work in process in its December 31, Year 2, balance sheet?

- [o] \$28,000
  > Jobs 17 and 18 hold \$13,000 of direct materials and \$6,000 of direct labor, and overhead at 150% of the \$6,000 of labor adds \$9,000.
- \$38,500
  > This applies the 150% rate to the \$13,000 of direct materials. The rate was set as a percentage of direct labor cost, so it is applied to direct labor cost.
- \$47,500
  > This applies the 150% rate to prime cost, the \$19,000 of materials and labor together. The base is direct labor cost alone, \$6,000.
- \$49,000
  > This also counts Job 16, which carries \$21,000 of cost. A finished job that has not been delivered is reported in finished goods, not work in process.

Work in process is supported by the cost sheets of the jobs still unfinished, Jobs 17 and 18. Each carries its direct materials, its direct labor, and overhead at 150% of its direct labor cost: Job 17 is \$8,000 + \$4,000 + \$6,000 = \$18,000, and Job 18 is \$5,000 + \$2,000 + \$3,000 = \$10,000, a total of \$28,000. Job 16's cost of \$21,000 (\$9,000 + \$4,800 + \$7,200) sits in finished goods until the boat is delivered, when it moves to cost of goods sold.

```drawing
id: FIG-BAR-00525
# Only the unfinished boats are in process
text: A table. 16, Cost with overhead: $21,000; Where it is: Finished goods. 17, Cost with overhead: 18,000; Where it is: Work in process. 18, Cost with overhead: 10,000; Where it is: Work in process. In process, Cost with overhead: $28,000.
table Job | Cost with overhead | Where it is
- 16 | $21,000 | Finished goods
- 17 | 18,000 | __Work in process__
- 18 | 10,000 | __Work in process__
- (total) In process | $28,000 |
[phone]
table Job | Cost | Where it is
- 16 | $21,000 | Finished
- 17 | 18,000 | __In process__
- 18 | 10,000 | __In process__
- (total) In process | $28,000 |
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00082">

Sun Bear Co. uses job order costing and applies overhead at \$20 per direct labor hour. During Year 2, it requisitioned \$310,000 of materials, of which \$25,000 were indirect materials. Factory employees earned \$520,000: \$440,000 for 22,000 direct labor hours and \$80,000 of indirect labor. Other actual overhead, including factory depreciation and utilities, was \$360,000. What total amount should Sun Bear debit to Work in Process for Year 2?

- \$725,000
  > This includes only the direct materials and direct labor. Work in Process is also debited for the overhead applied to jobs, 22,000 hours × \$20 = \$440,000.
- [o] \$1,165,000
  > Work in Process receives direct materials of \$285,000 (\$310,000 - \$25,000), direct labor of \$440,000, and applied overhead of \$440,000.
- \$1,190,000
  > This charges jobs with the \$465,000 of actual overhead. Actual overhead is debited to Manufacturing Overhead; Work in Process receives overhead at the predetermined rate.
- \$1,270,000
  > This debits all the materials and all the factory wages to Work in Process and adds applied overhead. Indirect materials and indirect labor go to Manufacturing Overhead and reach jobs only through the applied rate, so this counts them twice.

Work in Process collects the costs traced to jobs and the overhead applied to them. Direct materials are \$310,000 - \$25,000 = \$285,000, direct labor is \$440,000, and applied overhead is 22,000 × \$20 = \$440,000, a total of \$1,165,000. Actual overhead of \$25,000 + \$80,000 + \$360,000 = \$465,000 is debited to Manufacturing Overhead, which ends the year \$25,000 underapplied.

```drawing
id: FIG-BAR-00526
# Indirect costs reach the jobs only through the rate
text: A table. Direct materials, Work in Process: $285,000. Direct labor, Work in Process: 440,000. Indirect materials, Overhead account: $25,000. Indirect labor, Overhead account: 80,000. Other overhead, Overhead account: 360,000. Applied, at $20 an hour, Work in Process: 440,000; Overhead account: (440,000). Total, Work in Process: $1,165,000; Overhead account: $25,000.
table Year 2 | Work in Process | Overhead account
- Direct materials | $285,000 |
- Direct labor | 440,000 |
- Indirect materials | | $25,000
- Indirect labor | | 80,000
- Other overhead | | 360,000
- Applied, at $20 an hour | __440,000__ | (440,000)
- (total) Total | $1,165,000 | $25,000
[phone]
table In thousands | In process | Overhead
- Direct materials | $285 |
- Direct labor | 440 |
- Indirect materials | | $25
- Indirect labor | | 80
- Other overhead | | 360
- Applied | __440__ | (440)
- (total) Total | $1,165 | $25
```

</MultipleChoice>

### Overapplied and Underapplied Overhead {/* #overapplied-and-underapplied-overhead */}

Because the rate was an estimate, the overhead applied rarely equals the overhead incurred. Bear Co.'s Manufacturing Overhead account ends the year with these entries:

| Manufacturing Overhead | Amount |
|---|---:|
| Indirect materials | \$30,000 |
| Indirect labor | \$150,000 |
| Depreciation | \$240,000 |
| Rent, utilities, and insurance | \$215,000 |
| **Actual overhead (debits)** | **\$635,000** |
| Applied overhead, 41,000 DLH × \$15 (credits) | \$615,000 |
| **Underapplied overhead (debit balance)** | **\$20,000** |

<Picture name="books-close" />

A **debit** balance means overhead was **underapplied**: jobs were charged \$20,000 less than was spent, so they are undercosted. A **credit** balance means overhead was **overapplied**. Bear Co.'s 1,000 extra labor hours raised applied overhead \$15,000 above the \$600,000 estimate, but actual overhead ran \$35,000 above it, which leaves \$20,000 unabsorbed.

The balance is closed at year-end in one of two ways. If it is **immaterial**, the usual case, it is closed to Cost of Goods Sold, because most of the undercosted jobs have been sold anyway:

```journal
Dec 31, 2026
Dr. Cost of Goods Sold[x] 20,000
Cr. Manufacturing Overhead[clr] 20,000
```

If it is **material**, it is **prorated** among Work in Process, Finished Goods, and Cost of Goods Sold, because all three hold undercosted jobs. The most accurate basis is the applied overhead in each account's ending balance; some questions use the total ending balances instead. Bear Co.'s \$615,000 of applied overhead sits 10% in Work in Process (\$61,500), 15% in Finished Goods (\$92,250), and 75% in Cost of Goods Sold (\$461,250):

```journal
Dec 31, 2026
Dr. Work in Process[a] 2,000
Dr. Finished Goods[a] 3,000
Dr. Cost of Goods Sold[x] 15,000
Cr. Manufacturing Overhead[clr] 20,000
```

Closing the whole balance to cost of goods sold raises it to \$1,335,000. Prorating raises it to \$1,330,000 and leaves \$5,000 in inventory, to be expensed when those jobs are sold. The \$20,000 is about 3% of applied overhead, which most companies would treat as immaterial and close to cost of goods sold.

```drawing
id: FIG-BAR-00021
# Prorating leaves $5,000 of the cost in inventory
text: Two ways to close Bear Co.'s $20,000 of underapplied overhead. If it is immaterial, all $20,000 goes to cost of goods sold. If it is material, it is prorated: $15,000 goes to cost of goods sold and $5,000 to inventory, which is $2,000 to work in process and $3,000 to finished goods.
stack max=20000 Immaterial
- gray 20000 $20,000 ;; Cost of goods sold
stack max=20000 Material
- gray 15000 $15,000 ;; Cost of goods sold
- green 5000 $5,000 ;; Work in process // and finished goods
```

:::tip[Exam Tip]

Closing **underapplied** overhead to cost of goods sold **increases** cost of goods sold and **decreases** income. Closing **overapplied** overhead does the opposite. If a question asks how the year's income changes, the whole balance hits income only when it is closed entirely to cost of goods sold.

:::

<MultipleChoice id="MCQ-BAR-00083">

Kodiak Corp. builds custom trailers and applies manufacturing overhead to jobs using machine hours. At the start of Year 2, it estimated overhead of \$504,000 and 36,000 machine hours. During Year 2, its jobs used 34,000 machine hours, and actual overhead was \$487,000. Before any adjustment for overhead, cost of goods sold was \$1,250,000. Kodiak closes over- or underapplied overhead to cost of goods sold. What amount should Kodiak report as cost of goods sold for Year 2?

- \$1,233,000
  > This compares actual overhead with the \$504,000 estimate and treats the \$17,000 difference as overapplied. Over- or underapplied overhead compares actual overhead with the overhead applied to jobs, \$476,000.
- \$1,239,000
  > This finds the \$11,000 difference but treats it as overapplied. Actual overhead exceeded applied overhead, so the balance is underapplied and adds to cost of goods sold.
- \$1,250,000
  > This leaves the overhead balance open. Jobs were charged \$11,000 less overhead than Kodiak incurred, and closing that debit balance adds it to cost of goods sold.
- [o] \$1,261,000
  > Applied overhead is 34,000 hours × \$14 = \$476,000, so \$11,000 is underapplied, and closing it raises cost of goods sold from \$1,250,000.

The predetermined rate is \$504,000 ÷ 36,000 = \$14 per machine hour, so jobs absorbed 34,000 × \$14 = \$476,000 of overhead. Actual overhead of \$487,000 exceeds that by \$11,000, a debit (underapplied) balance in Manufacturing Overhead, which is closed to cost of goods sold:

```journal
Dec 31, Year 2
Dr. Cost of Goods Sold[x] 11,000
Cr. Manufacturing Overhead[clr] 11,000
```

Cost of goods sold becomes \$1,261,000. Closing underapplied overhead increases cost of goods sold and lowers income; closing overapplied overhead does the opposite.

```drawing
id: FIG-BAR-00527
# The jobs took on $11,000 too little overhead
text: A T account of Manufacturing Overhead: debit side, Actual cost, $487,000; credit side, Applied: 34,000 hours at $14, $476,000; debit side, To cost of goods sold, $11,000. Cost of goods sold goes from $1,250,000 to $1,261,000.
tacct Manufacturing Overhead
- left Actual cost | 487,000
- right Applied: 34,000 hours at $14 | 476,000
- left (total) To cost of goods sold | 11,000
small Cost of goods sold goes from $1,250,000 to $1,261,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00084">

Panda Industries applies overhead to jobs at a predetermined rate. For Year 2, it applied \$600,000 of overhead and incurred \$570,000. Before any adjustment for the overhead balance, its year-end accounts showed:

| Account | Ending balance | Applied overhead in the balance |
|---|---:|---:|
| Work in process | \$240,000 | \$120,000 |
| Finished goods | 160,000 | 60,000 |
| Cost of goods sold | 1,600,000 | 420,000 |

Panda considers the overhead balance material and prorates it on the basis of the applied overhead in each account. What amount should Panda report as cost of goods sold for Year 2?

- \$1,570,000
  > This closes the whole \$30,000 to cost of goods sold, the treatment for an immaterial balance. A material balance is shared with the two inventory accounts, which hold 30% of the applied overhead.
- \$1,576,000
  > This prorates on total ending balances, which puts 80% (\$1,600,000 ÷ \$2,000,000) of the adjustment in cost of goods sold. Panda prorates on applied overhead, of which cost of goods sold holds 70%.
- [o] \$1,579,000
  > Overhead was overapplied by \$30,000, and cost of goods sold holds 70% of the applied overhead (\$420,000 ÷ \$600,000), so it falls by \$21,000.
- \$1,621,000
  > This finds the right share but adds it. Applied overhead exceeded actual overhead, so jobs were overcosted, and the adjustment reduces cost of goods sold.

Applied overhead of \$600,000 exceeds actual overhead of \$570,000, so overhead is overapplied by \$30,000, a credit balance in Manufacturing Overhead. Prorated on applied overhead, the balance goes 20% to work in process (\$6,000), 10% to finished goods (\$3,000), and 70% to cost of goods sold (\$21,000), and closing it reduces all three:

```journal
Dec 31, Year 2
Dr. Manufacturing Overhead[clr] 30,000
Cr. Work in Process[a] 6,000
Cr. Finished Goods[a] 3,000
Cr. Cost of Goods Sold[x] 21,000
```

Cost of goods sold becomes \$1,600,000 - \$21,000 = \$1,579,000.

```drawing
id: FIG-BAR-00528
# Each account gives back its share of the extra overhead
text: A bar. The $30,000 applied beyond the actual cost: $6,000, or 20% (work in process), $3,000 (finished) and $21,000, or 70% (cost of goods sold). Cost of goods sold falls from $1,600,000 to $1,579,000.
stack max=30000 The $30,000 applied beyond the actual cost
- gray 6000 $6,000, or 20% ;; Work in process
- gray 3000 $3,000 ;; Finished
- green 21000 $21,000, or 70% ;; Cost of goods sold
small Cost of goods sold falls from $1,600,000 to $1,579,000.
```

</MultipleChoice>

### Plantwide and Departmental Rates {/* #plantwide-and-departmental-rates */}

<Picture name="machine-tags" />

Bear Co. applies all of its overhead with one **plantwide rate**. That works when overhead throughout the plant is driven by the same base. Many plants are not like that: a machining department's overhead (equipment depreciation, power, maintenance) follows machine hours, while an assembly department's overhead (supervision, small tools) follows labor hours. Such a plant can compute a **departmental rate** for each production department, from that department's own estimated overhead and allocation base, and charge each job at each department's rate for the base the job used there.

Kodiak Corp. builds custom trailers in two departments. For the year it estimates:

| Department | Estimated overhead | Allocation base | Estimated base | Rate |
|---|---:|---|---:|---:|
| Machining | \$480,000 | Machine hours | 16,000 | \$30 per machine hour |
| Assembly | \$240,000 | Direct labor hours | 30,000 | \$8 per direct labor hour |

Machining also expects 10,000 direct labor hours, so a plantwide rate on direct labor hours would be \$720,000 ÷ 40,000 = \$18. Job 640 uses 50 machine hours and 10 direct labor hours in Machining and 40 direct labor hours in Assembly. Departmental rates charge it (50 × \$30) + (40 × \$8) = \$1,820 of overhead. The plantwide rate would charge only 50 × \$18 = \$900, because it spreads Machining's costly overhead over every labor hour in the plant, and Job 640 uses far more machine time for its labor hours than the average job does. A job that spent all its hours in Assembly would be overcharged instead.

The two approaches give about the same job costs when every job uses the departments in about the same proportions. When jobs differ in how they use the departments, and the departments' rates differ, departmental rates cost the jobs more accurately. Activity-based costing, in [Activity-Based, Absorption, and Variable Costing](./activity-based-and-variable-costing.md#activity-based-costing-abc), takes the same idea further.

<MultipleChoice id="MCQ-BAR-00085">

Panda Industries builds custom store fixtures in two departments and applies overhead with departmental rates. For Year 2 it estimated:

| Department | Estimated overhead | Allocation base | Estimated base |
|---|---:|---|---:|
| Cutting | \$600,000 | Machine hours | 20,000 |
| Finishing | 360,000 | Direct labor hours | 24,000 |

Cutting also expected 6,000 direct labor hours. Job 88 used \$2,500 of direct materials, 40 machine hours and 8 direct labor hours in Cutting, and 30 direct labor hours in Finishing. How much overhead should Panda apply to Job 88?

- \$690
  > This applies Cutting's \$30 rate to the job's 8 labor hours in Cutting. Cutting's rate is per machine hour, so it is applied to the job's 40 machine hours there.
- \$1,216
  > This uses a plantwide rate, \$960,000 ÷ 30,000 total direct labor hours = \$32, on all 38 of the job's labor hours. Panda applies overhead with departmental rates.
- [o] \$1,650
  > Cutting charges 40 machine hours × \$30 = \$1,200, and Finishing charges 30 direct labor hours × \$15 = \$450.
- \$1,770
  > This charges Finishing's \$15 rate on the 8 labor hours in Cutting as well. Each department's rate applies only to the base the job used in that department, and Cutting's overhead reaches the job through machine hours.

The departmental rates are \$600,000 ÷ 20,000 = \$30 per machine hour in Cutting and \$360,000 ÷ 24,000 = \$15 per direct labor hour in Finishing. Job 88 is charged (40 × \$30) + (30 × \$15) = \$1,200 + \$450 = \$1,650. Direct materials are traced to the job separately and play no part in applying overhead. A plantwide rate would charge Job 88 only \$1,216, because the job uses much more machine time for its labor hours than Panda's average job.

```drawing
id: FIG-BAR-00529
# Departmental rates catch Job 88's machine time
text: Bars to compare. Departmental rates: $1,650: $1,200 (cutting: 40 machine hours at $30) and $450 (finishing: 30 hours at $15). One plantwide rate for its 38 labor hours: $1,216 and $434 missed.
stack max=1650 Departmental rates: $1,650
- green 1200 $1,200 ;; Cutting: 40 machine hours at $30
- gray 450 $450 ;; Finishing: 30 hours at $15
stack max=1650 One plantwide rate for its 38 labor hours
- gray 1216 $1,216
- (hatch) 434 $434 missed
```

</MultipleChoice>

### Allocating Service Department Costs {/* #allocating-service-department-costs */}

<Picture name="tool-cabinet" />

Departmental rates are computed for **production departments**, the ones that work on jobs. **Service departments**, such as maintenance and personnel, support production but never touch a job. Their costs are still product costs, so before computing departmental rates, a plant allocates each service department's costs to the production departments on a base that reflects the service used: maintenance hours for maintenance, number of employees for personnel.

Service departments also serve one another. The **direct method** ignores that and allocates each service department's costs only to the production departments, in proportion to their use. The **step-down (sequential) method** allocates the service departments one at a time, usually starting with the one that serves the other service departments most. Its costs go to the remaining service departments as well as to production, and once a department's costs are allocated, nothing comes back to it. A third method, the reciprocal method, recognizes all the services among service departments by solving simultaneous equations.

Kodiak Corp.'s plant has two service departments. Maintenance costs \$100,000 and is allocated on maintenance hours: 1,000 for Personnel, 3,000 for Machining, and 1,000 for Assembly. Personnel costs \$60,000 and is allocated on employees: 10 in Maintenance, 20 in Machining, and 30 in Assembly.

| Method | Machining | Assembly |
|---|---:|---:|
| Direct: Maintenance 3/4 and 1/4, Personnel 20/50 and 30/50 | \$99,000 | \$61,000 |
| Step-down, Maintenance first | \$92,000 | \$68,000 |

Under the step-down method, Maintenance sends \$20,000 (1,000 of its 5,000 hours) to Personnel, \$60,000 to Machining, and \$20,000 to Assembly. Personnel then allocates \$80,000, its own \$60,000 plus the \$20,000 it received, to Machining and Assembly alone, 20/50 and 30/50, or \$32,000 and \$48,000. Either way, all \$160,000 reaches the two production departments; the methods differ only in how it is split.

```drawing
id: FIG-BAR-00022
# Under step-down, Maintenance serves Personnel first
text: Kodiak Corp.'s step-down allocation. Maintenance's $100,000 goes out first: $20,000 to Personnel, $60,000 to Machining, and $20,000 to Assembly. Personnel then has $80,000, its own $60,000 and the $20,000, and sends $32,000 to Machining and $48,000 to Assembly. Machining ends with $92,000 and Assembly with $68,000.
svg h=440
<rect x="0" y="150" width="380" height="140" fill="var(--track)" /><text x="190" y="208" text-anchor="middle" font-weight="500">Maintenance</text><text class="ax" x="190" y="256" text-anchor="middle">$100,000</text>
<rect x="650" y="150" width="380" height="140" fill="var(--tint)" /><text x="840" y="208" text-anchor="middle" font-weight="500">Personnel</text><text class="ax" x="840" y="256" text-anchor="middle">$80,000 in all</text>
<rect x="1300" y="0" width="380" height="140" fill="var(--track)" /><text x="1490" y="58" text-anchor="middle" font-weight="500">Machining</text><text class="ax" x="1490" y="106" text-anchor="middle">$92,000</text>
<rect x="1300" y="300" width="380" height="140" fill="var(--track)" /><text x="1490" y="358" text-anchor="middle" font-weight="500">Assembly</text><text class="ax" x="1490" y="406" text-anchor="middle">$68,000</text>
<g fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
<path d="M190 138V50H1286M1271 41L1286 50L1271 59" stroke="var(--text)" />
<path d="M190 302V390H1286M1271 381L1286 390L1271 399" stroke="var(--text)" />
<path d="M394 220H636M621 211L636 220L621 229" stroke="var(--green)" />
<path d="M1044 196H1100V100H1286M1271 91L1286 100L1271 109" stroke="var(--green)" />
<path d="M1044 244H1100V340H1286M1271 331L1286 340L1271 349" stroke="var(--green)" />
</g>
<text class="sm" x="640" y="34" text-anchor="middle">$60,000</text><text class="sm" x="640" y="428" text-anchor="middle">$20,000</text>
<text class="sm" x="512" y="202" text-anchor="middle">$20,000</text><text class="sm" x="1122" y="158">$32,000</text><text class="sm" x="1122" y="308">$48,000</text>
[phone]
stack max=100000 First, Maintenance: $100,000
- green 20000 $20,000 ;; Personnel
- gray 60000 $60,000 ;; Machining
- dark 20000 $20,000 ;; Assembly
stack max=100000 Then Personnel: $60,000 and the $20,000
- gray 32000 $32,000 ;; Machining
- dark 48000 $48,000 ;; Assembly
```

<MultipleChoice id="MCQ-BAR-00086">

Sun Bear Co. uses the direct method to allocate Maintenance's \$120,000 of costs on maintenance hours (500 for Information Technology (IT), 2,700 for Fabrication, and 1,800 for Finishing) and IT's \$80,000 on help desk tickets (40 from Maintenance, 60 from Fabrication, and 100 from Finishing). What total service department cost should Sun Bear allocate to Fabrication?

- \$88,800
  > This divides by each service department's total usage, including the other service department's (54% of Maintenance and 30% of IT). The direct method ignores service between service departments and divides by the production departments' usage alone, so all of the cost reaches production.
- [o] \$102,000
  > Fabrication used 2,700 of the 4,500 maintenance hours worked for production, 60% of \$120,000 or \$72,000, and sent 60 of the 160 production tickets, 37.5% of \$80,000 or \$30,000.
- \$105,600
  > This is the step-down method, starting with IT: IT sends \$16,000 to Maintenance, and Fabrication then gets 60% of Maintenance's \$136,000 plus 30% of IT's \$80,000. Sun Bear uses the direct method.
- \$120,000
  > This applies Fabrication's 60% share of maintenance hours to both service departments' costs. Each service department is allocated on its own base, and Fabrication sent only 37.5% of the production departments' help desk tickets.

The direct method allocates each service department's costs to the production departments only, in proportion to their use. Maintenance: 2,700 ÷ (2,700 + 1,800) = 60%, so Fabrication gets \$72,000 and Finishing \$48,000. IT: 60 ÷ (60 + 100) = 37.5%, so Fabrication gets \$30,000 and Finishing \$50,000. Fabrication receives \$102,000 and Finishing \$98,000, which accounts for all \$200,000. The 500 hours Maintenance worked for IT and the 40 tickets Maintenance sent to IT are ignored.

```drawing
id: FIG-BAR-00530
# The two service departments send each other nothing
text: Bars to compare. Maintenance: $120,000 on 4,500 production hours: $72,000 (Fabrication, 60%) and $48,000 (Finishing). IT: $80,000 on 160 production tickets: $30,000 (Fabrication, 37.5%) and $50,000 (Finishing).
stack max=120000 Maintenance: $120,000 on 4,500 production hours
- green 72000 $72,000 ;; Fabrication, 60%
- gray 48000 $48,000 ;; Finishing
stack max=120000 IT: $80,000 on 160 production tickets
- green 30000 $30,000 ;; Fabrication, 37.5%
- gray 50000 $50,000 ;; Finishing
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00087">

Cub Co. builds custom boats in two production departments, Hull and Rigging, supported by two service departments, Personnel and Maintenance. It uses the step-down method and allocates Personnel first. Personnel's costs of \$40,000 are allocated on employees: 20 in Maintenance, 30 in Hull, and 50 in Rigging. Maintenance's own costs of \$152,000 are allocated on maintenance hours: 1,000 for Personnel, 3,000 for Hull, and 2,000 for Rigging. What total service department cost should Cub allocate to the Hull Department?

- \$92,000
  > This spreads Maintenance's \$160,000 over all 6,000 maintenance hours, including Personnel's 1,000, which gives Hull only half. Personnel's costs are already allocated, and under the step-down method nothing comes back to it, so Maintenance's costs go to Hull and Rigging alone.
- \$103,200
  > This allocates only Maintenance's own \$152,000 and leaves out the \$8,000 it received from Personnel in the first step. Maintenance passes on everything it holds, \$160,000.
- \$106,200
  > This is the direct method, which ignores the service Personnel gives Maintenance: Hull gets 30/80 of Personnel's \$40,000 (\$15,000) and 60% of Maintenance's \$152,000 (\$91,200).
- [o] \$108,000
  > Hull gets 30% of Personnel's \$40,000, or \$12,000, and 60% of Maintenance's \$160,000 after the first step, or \$96,000.

In the first step, Personnel's \$40,000 is allocated on the 100 employees outside Personnel: \$8,000 to Maintenance (20%), \$12,000 to Hull (30%), and \$20,000 to Rigging (50%). In the second step, Maintenance has \$152,000 + \$8,000 = \$160,000 to allocate, and it goes to Hull and Rigging on their 5,000 hours: \$96,000 and \$64,000. Hull receives \$12,000 + \$96,000 = \$108,000 and Rigging \$84,000, which accounts for all \$192,000.

```drawing
id: FIG-BAR-00531
# Maintenance passes on some of Personnel's cost too
text: A table. Its own cost, Maintenance: $152,000. From Personnel, $40,000, Maintenance: 8,000; Hull: $12,000; Rigging: $20,000. From Maintenance, Maintenance: (160,000); Hull: 96,000; Rigging: 64,000. Total, Maintenance: $0; Hull: $108,000; Rigging: $84,000.
table | Maintenance | Hull | Rigging
- Its own cost | $152,000 | |
- From Personnel, $40,000 | 8,000 | $12,000 | $20,000
- From Maintenance | __(160,000)__ | 96,000 | 64,000
- (total) Total | $0 | $108,000 | $84,000
[phone]
table Comes from | Hull | Rigging
- Personnel, $40,000 less $8,000 | $12,000 | $20,000
- Maintenance, $152,000 and $8,000 | 96,000 | 64,000
- (total) Total | $108,000 | $84,000
```

</MultipleChoice>

---

## Process Costing {/* #process-costing */}

<Picture name="chocolate-line" />

Process costing accumulates costs by **department or process** instead of by job. It fits continuous mass production of identical units, such as chemicals, beverages, paint, and food, where no one could say which gallon belongs to which customer. Each department has its own Work in Process account. Its costs for the period are spread over the units it worked on to get a cost per unit, and the cost of the units it finishes moves with them to the next department as **transferred-in cost**, or to Finished Goods from the last department.

The difficulty is that at the end of a period some units are only partly finished. Process costing handles them with **equivalent units of production (EUP)**: the number of whole units that the work done would have completed. Four hundred units that are 25% converted represent 100 equivalent units of conversion. Because materials and conversion are often added at different points, equivalent units are counted separately for each. A common pattern, used below, is that materials are added at the start of the process, so every unit in process has all of its materials, while conversion costs are added evenly, so a unit that is 25% complete has a quarter of its conversion cost.

<MultipleChoice id="MCQ-BAR-00088">

Cub Co. opened a new Tinting Department on March 1, Year 2, so the department had no beginning work in process. It adds all materials at the start of the process and conversion costs evenly. During March, it started 12,000 units and completed and transferred out 10,000. The 2,000 units still in process on March 31 were 30% complete as to conversion. How many equivalent units of conversion did the department produce in March?

- 10,000
  > This counts only the units completed. The 2,000 units in process have received 30% of their conversion, which is 600 equivalent units of work.
- [o] 10,600
  > The 10,000 completed units each received all their conversion, and the 2,000 units in process received 30% of theirs: 10,000 + 600.
- 11,400
  > This treats 30% as the work remaining. The units in process are 30% complete, so they hold 2,000 × 30% = 600 equivalent units, not 1,400.
- 12,000
  > This counts every unit started as fully converted. That is the department's equivalent units of materials, which go in at the start, not of conversion.

An equivalent unit is the work that would finish one whole unit, so 2,000 units that are 30% converted represent 600 equivalent units of conversion. With no beginning work in process, March's equivalent units of conversion are the 10,000 units completed plus 600 in ending work in process, or 10,600, under either the weighted average or the FIFO method. Because materials go in at the start, equivalent units of materials are 12,000: every unit started has all of its materials.

```drawing
id: FIG-BAR-00532
# The units still in process count for 600
text: A bar. The 12,000 units started in March: 10,000 (completed), 600 and Still to do. The last 2,000 units are 30% converted: 600 units' worth of work.
stack max=12000 The 12,000 units started in March
- gray 10000 10,000 ;; Completed
- green 600 600
- (hatch) 1400 Still to do
small The last 2,000 units are 30% converted: 600 units' worth of work.
```

</MultipleChoice>

### The Production Cost Report {/* #the-production-cost-report */}

<Picture name="report" />

A department summarizes each period in a **production cost report**, built in five steps:

1. Account for the physical flow of units.
2. Compute equivalent units for materials and for conversion.
3. Total the costs to account for.
4. Compute the cost per equivalent unit.
5. Assign costs to the units transferred out and to ending work in process, and check that the two add up to the costs to account for.

The two methods differ only in how they treat **beginning work in process**:

| Method | Beginning WIP | Cost per equivalent unit reflects |
|---|---|---|
| **Weighted average** | Its costs and the work already done on it are blended with the current period's | A blend of last period's and this period's costs |
| **FIFO** | Its costs are kept separate; only the work to finish it counts this period | This period's costs only |

<MultipleChoice id="MCQ-BAR-00089">

Polar Inc.'s Freezing Department had gallons in process at both the start and the end of July, and it prepares a production cost report each month. Which of the following is true of the weighted average method but not of the FIFO method?

- Equivalent units count only the work done in July
  > This describes FIFO, which leaves the work done on beginning inventory in June. Weighted average counts all the work in the units completed and in ending inventory, whenever it was done.
- The cost per equivalent unit excludes June's costs
  > This also describes FIFO, which divides July's costs by July's work. Weighted average adds the costs carried in beginning inventory to July's.
- [o] The cost per equivalent unit includes June's costs
  > Weighted average adds the costs carried in beginning inventory to July's costs and spreads the total over all the work in the units, so its cost per equivalent unit blends the two months.
- Units completed exclude the units that were started in June
  > Both methods count the beginning units among the units completed in July. They differ in how they treat the cost of beginning inventory and the work already done on it.

Both methods follow the same five steps and differ only in beginning work in process. Weighted average treats the costs and work already in beginning inventory as if they belonged to the current month: equivalent units are the units completed plus the work in ending inventory, and the cost per equivalent unit is (beginning cost + current cost) ÷ those equivalent units. FIFO keeps beginning inventory separate, counts only the current month's work, and divides only the current month's costs, so its cost per equivalent unit reflects that month alone.

```drawing
id: FIG-BAR-00533
# Weighted average lets June into July's cost
text: A table. Costs in the rate, Weighted average: June and July; FIFO: July alone. Work counted, Weighted average: June and July; FIFO: July alone. Units in process on July 1, Weighted average: Blended in; FIFO: Kept apart.
table | Weighted average | FIFO
- Costs in the rate | __June and July__ | July alone
- Work counted | June and July | July alone
- Units in process on July 1 | Blended in | Kept apart
[phone]
table | Average | FIFO
- Costs | __June and July__ | July
- Work | June and July | July
- July 1 units | Blended in | Kept apart
```

</MultipleChoice>

### Worked Example: Polar Inc. Mixing Department {/* #worked-example-polar-inc-mixing-department */}

**Polar Inc.** makes ice cream in two departments, Mixing and Freezing. The Mixing Department adds all materials (cream, sugar, and flavorings) at the start of the process, and conversion costs evenly. Its units are gallons. For June it reports:

| Units | Gallons | Conversion complete |
|---|---:|---:|
| Beginning WIP, June 1 | 3,000 | 40% |
| Started in June | 18,000 | |
| Completed and transferred out | 17,000 | 100% |
| Ending WIP, June 30 | 4,000 | 25% |

| Costs | Materials | Conversion | Total |
|---|---:|---:|---:|
| Beginning WIP, from May | \$12,900 | \$10,200 | \$23,100 |
| Added in June | \$90,000 | \$168,000 | \$258,000 |
| **Costs to account for** | **\$102,900** | **\$178,200** | **\$281,100** |

**Step 1, physical flow.** The department had 21,000 gallons to account for (3,000 on hand plus 18,000 started). It transferred out 17,000, made up of the 3,000 beginning gallons it finished and 14,000 gallons it both started and completed in June, and it holds 4,000 in ending WIP. That is 21,000 gallons accounted for.

<MultipleChoice id="MCQ-BAR-00090">

Grizzly Industries' Assembly Department had 2,500 units in process on September 1, Year 2, that were 60% complete as to conversion. It started 22,000 units in September, and on September 30 it had 3,500 units in process that were 20% complete. How many units did the department both start and complete in September?

- [o] 18,500
  > Of the 22,000 units started, 3,500 are still in process, so 18,500 were started and finished in September. The other 2,500 units completed came from beginning inventory.
- 19,500
  > This subtracts the beginning units from the units started. The units started in September but not finished are the 3,500 in ending work in process.
- 21,000
  > This is all the units completed and transferred out. It includes the 2,500 beginning units, which were started in August.
- 24,500
  > This is the total units to account for: 2,500 on hand plus 22,000 started. Some of them are still in process.

The physical flow comes before any equivalent units. The department had 2,500 + 22,000 = 24,500 units to account for. With 3,500 in ending work in process, it completed 21,000: the 2,500 beginning units it finished plus 18,500 that it both started and completed. The percentages of completion matter for equivalent units, not for counting physical units.

```drawing
id: FIG-BAR-00534
# Of the 24,500 units, 18,500 came and went in September
text: A bar. Units to account for: 2,500 (August), 18,500 (started and completed) and 3,500 (in process).
stack max=24500 Units to account for
- gray 2500 2,500 ;; August
- green 18500 18,500 ;; Started and completed
- (hatch) 3500 3,500 ;; In process
```

</MultipleChoice>

#### Weighted Average {/* #weighted-average */}

Weighted average counts all the work embodied in the units completed and in ending WIP, whenever that work was done:

| Equivalent units | Materials | Conversion |
|---|---:|---:|
| Completed and transferred out | 17,000 | 17,000 |
| Ending WIP: 4,000 × 100% materials, 25% conversion | 4,000 | 1,000 |
| **Equivalent units** | **21,000** | **18,000** |

It then divides all the costs, beginning WIP plus June's, by those equivalent units:

$$
\text{Materials} = \frac{\$12{,}900 + \$90{,}000}{21{,}000} = \$4.90
$$

$$
\text{Conversion} = \frac{\$10{,}200 + \$168{,}000}{18{,}000} = \$9.90
$$

The total cost per equivalent unit is \$14.80, and costs are assigned at that rate:

| Assignment of costs | Amount |
|---|---:|
| Transferred out: 17,000 × \$14.80 | \$251,600 |
| Ending WIP, materials: 4,000 × \$4.90 | \$19,600 |
| Ending WIP, conversion: 1,000 × \$9.90 | \$9,900 |
| **Ending WIP** | **\$29,500** |
| **Costs accounted for** | **\$281,100** |

<MultipleChoice id="MCQ-BAR-00091">

Grizzly Industries' Molding Department uses the weighted average method, adding materials when units are 60% converted and conversion costs evenly. It began May with 2,000 units, 70% converted, carrying \$9,000 of materials and \$8,400 of conversion cost. In May it started 18,000 units and added \$66,000 of materials and \$127,600 of conversion cost. It ended May with 5,000 units, 40% converted. What cost should it assign to its May 31 work in process?

- [o] \$16,000
  > The ending units are 40% converted, short of the 60% point where materials go in, so they hold no materials. They hold 5,000 × 40% = 2,000 equivalent units of conversion at \$8.00 (\$136,000 ÷ 17,000).
- \$34,750
  > This treats materials as added at the start and counts 5,000 equivalent units of materials in ending work in process at \$3.75 (\$75,000 ÷ 20,000). Units that have not reached the 60% point have received no materials.
- \$52,750
  > This spreads all \$211,000 of cost over 20,000 physical units (\$10.55 each) and ignores equivalent units. Partly finished units carry only the work done on them.
- \$65,000
  > This costs the 5,000 ending units at the full \$13.00 a unit, as if they were finished. They have no materials yet and only 40% of their conversion.

The department completed 2,000 + 18,000 - 5,000 = 15,000 units. Under the weighted average method, equivalent units of materials are the 15,000 completed plus none in ending work in process, and equivalent units of conversion are 15,000 + (5,000 × 40%) = 17,000. Costs per equivalent unit are (\$9,000 + \$66,000) ÷ 15,000 = \$5.00 for materials and (\$8,400 + \$127,600) ÷ 17,000 = \$8.00 for conversion. Ending work in process is 2,000 × \$8.00 = \$16,000, and the 15,000 units transferred out carry 15,000 × \$13.00 = \$195,000, which accounts for all \$211,000. Before counting equivalent units, check where each input is added: units short of that point have none of it.

```drawing
id: FIG-BAR-00535
# The units in process have not reached their materials
text: A timeline. Start. 5,000 units are here: 40% converted. Materials go in. Done. They carry only conversion: 2,000 equivalent units at $8.00.
timeline 0..100
- 0 Start
- 40 ^ __5,000 units are here__ ;; 40% converted
- 60 Materials go in
- 100 Done
small They carry only conversion: 2,000 equivalent units at $8.00.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00092">

Grizzly Industries' Coating Department uses the weighted average method. It adds materials at the start of the process and conversion costs evenly. On August 1, Year 2, it had 4,000 gallons in process that were 50% converted, carrying \$12,000 of conversion cost. In August it started 20,000 gallons and added \$144,000 of conversion cost, and on August 31 it had 8,000 gallons in process that were 50% converted. What was the department's conversion cost per equivalent unit for August?

- \$6.50
  > This divides all \$156,000 of conversion cost by the 24,000 physical gallons completed or in process. The 8,000 gallons in ending work in process are only half converted, so they count as 4,000 equivalent units.
- \$7.20
  > This divides only August's \$144,000 by the weighted average equivalent units. Those units include the work already in beginning inventory, so the numerator must include the \$12,000 of cost that came with it.
- [o] \$7.80
  > Equivalent units are 16,000 gallons completed plus 8,000 × 50% = 20,000, and the conversion cost to account for is \$12,000 + \$144,000 = \$156,000.
- \$8.00
  > This is the FIFO cost: August's \$144,000 divided by August's 18,000 equivalent units of work. Weighted average blends in the cost and the work of beginning inventory.

The department completed 4,000 + 20,000 - 8,000 = 16,000 gallons. Weighted average equivalent units of conversion are the units completed plus the work in ending inventory: 16,000 + (8,000 × 50%) = 20,000. The numerator is all the conversion cost to account for, \$12,000 from July plus \$144,000 added in August, so the cost per equivalent unit is \$156,000 ÷ 20,000 = \$7.80. That blends July's \$6.00 per equivalent unit (\$12,000 ÷ 2,000) with August's \$8.00.

```drawing
id: FIG-BAR-00536
# Weighted average blends July's rate into August's
text: A table. Cost, July: $12,000; August: $144,000; Blended: $156,000. Equivalent units, July: 2,000; August: 18,000; Blended: 20,000. Cost of each, July: $6.00; August: $8.00; Blended: $7.80.
table Conversion | July | August | Blended
- Cost | $12,000 | $144,000 | $156,000
- Equivalent units | 2,000 | 18,000 | 20,000
- (total) Cost of each | $6.00 | $8.00 | $7.80
[phone]
table | July | August | Blended
- Cost | $12,000 | $144,000 | $156,000
- Units | 2,000 | 18,000 | 20,000
- (total) Each | $6.00 | $8.00 | $7.80
```

</MultipleChoice>

#### FIFO {/* #fifo */}

<Picture name="calendar" />

FIFO counts only the work done in June. The beginning gallons already had their materials and needed the remaining 60% of their conversion. The 14,000 gallons started and completed got all of both, and ending WIP got all of its materials and a quarter of its conversion:

| Equivalent units | Materials | Conversion |
|---|---:|---:|
| Finish beginning WIP: 3,000 × 0% materials, 60% conversion | 0 | 1,800 |
| Started and completed | 14,000 | 14,000 |
| Ending WIP: 4,000 × 100% materials, 25% conversion | 4,000 | 1,000 |
| **Equivalent units (work done in June)** | **18,000** | **16,800** |

It divides only June's costs by June's work:

$$
\text{Materials} = \frac{\$90{,}000}{18{,}000} = \$5.00
$$

$$
\text{Conversion} = \frac{\$168{,}000}{16{,}800} = \$10.00
$$

The total cost per equivalent unit is \$15.00. The beginning gallons carry their May costs plus the June cost of finishing them, and everything else is costed at June's rates:

| Assignment of costs | Amount |
|---|---:|
| Beginning WIP, costs from May | \$23,100 |
| Beginning WIP, conversion to finish: 1,800 × \$10.00 | \$18,000 |
| **Beginning WIP gallons completed (3,000 at \$13.70)** | **\$41,100** |
| Started and completed: 14,000 × \$15.00 | \$210,000 |
| **Transferred out** | **\$251,100** |
| Ending WIP, materials: 4,000 × \$5.00 | \$20,000 |
| Ending WIP, conversion: 1,000 × \$10.00 | \$10,000 |
| **Ending WIP** | **\$30,000** |
| **Costs accounted for** | **\$281,100** |

The transferred-out cost moves to the next department:

```journal
June 30
Dr. Work in Process (Freezing)[a] 251,100
Cr. Work in Process (Mixing)[a] 251,100
```

In the Freezing Department, the \$251,100 is **transferred-in cost**, treated like a material added at the start of that department's process.

<MultipleChoice id="MCQ-BAR-00093">

Moon Bear Outdoors' Molding Department uses the FIFO method, adding materials at the start and conversion costs evenly. On June 1, it had 4,000 units in process, 30% converted, carrying \$27,200 of costs from May. In June it started 16,000 units, and its costs per equivalent unit were \$5.00 for materials and \$7.50 for conversion. On June 30, 2,000 units were in process, 50% converted. What cost should the department transfer out for June?

- \$202,200
  > This leaves out the June cost of finishing the beginning units: 4,000 × 70% = 2,800 equivalent units of conversion at \$7.50, or \$21,000.
- \$211,200
  > This charges the beginning units for 30% of their conversion, the part done in May. The work done on them in June is the remaining 70%.
- [o] \$223,200
  > The beginning units carry their \$27,200 from May plus \$21,000 to finish them (2,800 × \$7.50), and the 14,000 units started and completed cost 14,000 × \$12.50 = \$175,000.
- \$225,000
  > This costs all 18,000 completed units at June's \$12.50. Under FIFO, the beginning units keep their May costs and are charged only for the work done on them in June.

The department completed 4,000 + 16,000 - 2,000 = 18,000 units: the 4,000 beginning units and 14,000 started and completed. Under FIFO, the beginning units are costed separately: \$27,200 from May plus 4,000 × 70% × \$7.50 = \$21,000 to finish them, or \$48,200. They need no June materials, because materials go in at the start. The units started and completed cost 14,000 × (\$5.00 + \$7.50) = \$175,000, so the cost transferred out is \$48,200 + \$175,000 = \$223,200. Ending work in process holds (2,000 × \$5.00) + (1,000 × \$7.50) = \$17,500.

```drawing
id: FIG-BAR-00537
# The beginning units leave with costs of their own
text: A bar. Transferred out in June: 18,000 units for $223,200: $27,200 (May), $21,000 (June) and $175,000 (14,000 started and completed, at $12.50). The first two parts are the 4,000 beginning units: 2,800 at $7.50 to finish them.
stack max=223200 Transferred out in June: 18,000 units for $223,200
- dark 27200 $27,200 ;; May
- green 21000 $21,000 ;; June
- gray 175000 $175,000 ;; 14,000 started and completed, at $12.50
small The first two parts are the 4,000 beginning units: 2,800 at $7.50 to finish them.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00094">

On July 31, Polar Inc.'s Freezing Department, which receives mix from the Mixing Department and adds conversion costs evenly, had 5,000 gallons in process, 60% converted. July's FIFO costs per equivalent unit were \$15.00 for transferred-in cost and \$6.00 for conversion. How many equivalent units of each, respectively, are in Freezing's July 31 work in process?

- 0; 3,000
  > This leaves out the transferred-in cost, as if it belonged only to the Mixing Department. The mix brings its Mixing cost into Freezing, where it counts like a material.
- 3,000; 3,000
  > This applies the 60% to transferred-in cost as well. The mix arrives complete, at the start of Freezing's process, so every gallon in process has all of it.
- [o] 5,000; 3,000
  > Transferred-in cost is treated like a material added at the start of Freezing's process, so each gallon has all of it. Conversion is 5,000 × 60% = 3,000.
- 5,000; 5,000
  > This counts the gallons as fully converted. They are 60% of the way through Freezing's process, so they hold 3,000 equivalent units of conversion.

In the Freezing Department, the cost transferred in from Mixing is treated like a material added at the start of the process: a gallon cannot enter Freezing without it. Every gallon in ending work in process therefore holds a full equivalent unit of transferred-in cost, 5,000 in all, and 60% of its conversion, 3,000. At July's costs, ending work in process is (5,000 × \$15.00) + (3,000 × \$6.00) = \$93,000.

```drawing
id: FIG-BAR-00538
# A gallon arrives with all of its mix
text: Bars to compare. Transferred-in cost: 5,000 (every gallon has all of it). Conversion: 3,000 (60% done) and Still to do.
stack max=5000 Transferred-in cost
- gray 5000 5,000 ;; Every gallon has all of it
stack max=5000 Conversion
- green 3000 3,000 ;; 60% done
- (hatch) 2000 Still to do
```

</MultipleChoice>

### Why the Two Methods Differ {/* #why-the-two-methods-differ */}

<Picture name="weigh-dates" />

The difference starts with equivalent units. Weighted average counts 3,000 more equivalent units of materials and 1,200 more of conversion than FIFO. That is exactly the work done on beginning WIP in May: 3,000 gallons with all their materials, and 40% of their conversion (3,000 × 40% = 1,200). Weighted average treats that work as if it had been done in June; FIFO leaves it in May.

The cost per equivalent unit follows. Weighted average's \$14.80 blends May's lower costs (\$4.30 a gallon for materials and \$8.50 per equivalent unit of conversion in beginning WIP) with June's \$5.00 and \$10.00. FIFO's \$15.00 is June's cost alone, which makes FIFO the better measure of the current month's performance: a manager can compare it with June's budget without May's costs mixed in.

Finally, the assignment. FIFO values ending WIP entirely at June's costs, \$30,000, and sends the cheaper May costs out with the beginning gallons, so transferred-out cost is \$251,100. Weighted average uses the blended rate for both, so ending WIP is \$500 lower (\$29,500) and transferred-out cost \$500 higher (\$251,600). Total cost is \$281,100 either way. When input prices are stable or beginning WIP is small, the two methods give nearly the same answer. They diverge when costs change from period to period and beginning inventory is large.

```drawing
id: FIG-BAR-00023
# FIFO counts only the work done in June
text: The conversion work on three groups of gallons in Polar Inc.'s Mixing Department. The 3,000 gallons on hand at the start had 1,200 equivalent units done in May and 1,800 in June. The 14,000 gallons started and finished had all their work done in June. The 4,000 gallons still in process had 1,000 equivalent units done in June and the rest left to do. FIFO counts June's 16,800. Weighted average adds May's 1,200, for 18,000.
stack max=100 On hand at the start: 3,000 gallons
- gray 40 1,200 ;; Done in May, so only // weighted average counts it
- green 60 1,800 ;; Done in June
stack max=100 Started and finished: 14,000 gallons
- green 100 14,000 ;; Done in June
stack max=100 Still in process: 4,000 gallons
- green 25 1,000 ;; Done in June
- (hatch) 75 Left to do
```

:::tip[Exam Tip]

FIFO equivalent units equal weighted average equivalent units minus the work already in beginning WIP (beginning units × percent complete at the start of the period). If a question gives you one, you can get the other in a single step. Read carefully whether the percentage given for beginning WIP is the work **already done** or the work **remaining**.

:::

<MultipleChoice id="MCQ-BAR-00095">

Cub Co.'s Mixing Department adds conversion costs evenly. On July 1, it had 5,000 gallons in process, 60% complete as to conversion. In July it started 30,000 gallons, and on July 31 it had 8,000 gallons in process, 25% complete as to conversion. Conversion costs added in July were \$520,000. Under the FIFO method, what are the department's equivalent units of conversion for July?

- 24,000
  > This counts the 22,000 gallons started and completed and the 2,000 equivalent units in ending work in process, but leaves out the work done in July to finish the beginning gallons.
- [o] 26,000
  > July's work is 2,000 equivalent units to finish the beginning gallons (5,000 × 40%), 22,000 gallons started and completed, and 2,000 in ending work in process (8,000 × 25%).
- 27,000
  > This counts the 60% of conversion done in June on the beginning gallons. FIFO counts the work done this period, which is the remaining 40%.
- 29,000
  > This is the weighted average count: 27,000 gallons completed plus 2,000 in ending work in process. It treats June's work on the beginning gallons as if it were done in July.

The department completed 5,000 + 30,000 - 8,000 = 27,000 gallons: the 5,000 beginning gallons and 22,000 started and completed. FIFO equivalent units measure only July's work: (5,000 × 40%) + 22,000 + (8,000 × 25%) = 2,000 + 22,000 + 2,000 = 26,000. As a check, the weighted average count of 29,000 less the 3,000 equivalent units already in beginning work in process (5,000 × 60%) also gives 26,000. July's conversion cost per equivalent unit is \$520,000 ÷ 26,000 = \$20.

```drawing
id: FIG-BAR-00539
# FIFO counts what July still had to do
text: A table. In process on July 1, Count: 5,000; Done in July: 40%; Equivalent units: 2,000. Started and completed, Count: 22,000; Done in July: 100%; Equivalent units: 22,000. In process on July 31, Count: 8,000; Done in July: 25%; Equivalent units: 2,000. July's work, Equivalent units: 26,000.
table Gallons | Count | Done in July | Equivalent units
- In process on July 1 | 5,000 | __40%__ | 2,000
- Started and completed | 22,000 | 100% | 22,000
- In process on July 31 | 8,000 | 25% | 2,000
- (total) July's work | | | 26,000
[phone]
table Gallons | In July | Equivalent
- First 5,000 | __40%__ | 2,000
- Next 22,000 | 100% | 22,000
- Last 8,000 | 25% | 2,000
- (total) July's work | | 26,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00096">

Under which of the following conditions are the weighted average and FIFO methods most likely to assign materially different costs to the units a process costing department transfers out?

- Input costs change little and beginning work in process is large
  > When costs change little from month to month, last month's costs are close to this month's, so blending them in barely moves the cost per equivalent unit, however large beginning inventory is.
- Input costs are stable and beginning work in process is small
  > Stable costs and a small beginning inventory are the case in which the two methods give nearly the same answer.
- Input costs are rising and beginning work in process is small
  > A small beginning inventory carries little of last month's cost, so blending it in changes the weighted average cost per unit only slightly.
- [o] Input costs are rising and beginning work in process is large
  > The methods differ only in how they treat beginning inventory. When it is large and its costs differ from the current month's, weighted average blends in much of last month's cost, while FIFO keeps it separate.

The two methods account for the same physical units and the same total cost; they differ only in whether beginning work in process is blended with the current period. That difference matters when beginning inventory is large and its cost per unit differs from the current period's. If either condition is missing, because beginning inventory is small or costs are stable, the two methods give nearly the same cost for the units transferred out.

```drawing
id: FIG-BAR-00540
# It takes both conditions to pull the two methods apart
text: Questions in order. Is beginning work in process large? If no: Nearly the same cost. Did the cost of each unit change since last month? If no: Nearly the same cost. At the end: The two methods give different costs.
fork
- Is beginning work in process large? | No > Nearly the same cost
- Did the cost of each unit change since last month? | No > Nearly the same cost
- (end) The two methods give different costs
```

</MultipleChoice>

### Spoiled Units in Process Costing {/* #spoiled-units-in-process-costing */}

<Picture name="product-test" />

Some units fail inspection and are scrapped. Process costing splits this **spoilage** into two kinds. **Normal spoilage** is what an efficient process produces anyway, such as the few gallons lost each time a line starts up. It is part of the cost of making good units, so its cost is added to the cost of the good units that pass inspection. **Abnormal spoilage** is spoilage beyond that level, from a machine breakdown or careless work. It is not part of what a good unit should cost, so U.S. GAAP charges it to expense in the period as a loss rather than carrying it in inventory.

Spoilage is identified at the inspection point. Spoiled units count in equivalent units for the work done on them up to that point, and normal spoilage is usually stated as a percentage of the good units that pass inspection. When inspection is at the end of the process, spoiled units are complete, and units still in process have not been inspected, so all of the normal spoilage cost goes to the units completed.

Polar Inc.'s Freezing Department inspects gallons at the end of its process and expects spoilage of 2% of the good gallons. In August, 20,000 gallons reached inspection: 19,000 passed and 1,000 were spoiled. Normal spoilage is 2% × 19,000 = 380 gallons, and the other 620 are abnormal. August's cost per equivalent unit, transferred-in cost and conversion together, was \$20.00, and every spoiled gallon is complete:

| Assignment of costs | Amount |
|---|---:|
| Good gallons: 19,000 × \$20.00 | \$380,000 |
| Normal spoilage: 380 × \$20.00 | \$7,600 |
| **Transferred to Finished Goods (\$20.40 per good gallon)** | **\$387,600** |
| Abnormal spoilage, a loss: 620 × \$20.00 | \$12,400 |

```journal
August 31
Dr. Finished Goods[a] 387,600
Dr. Loss from Abnormal Spoilage[lo] 12,400
Cr. Work in Process (Freezing)[a] 400,000
```

<MultipleChoice id="MCQ-BAR-00097">

Grizzly Industries' Finishing Department inspects units at the end of its process and uses the weighted average method. Normal spoilage is 2.5% of the good units that pass inspection. In March, Year 2, 26,000 units reached inspection: 25,000 passed and 1,000 were spoiled. On March 31, another 3,000 units were in process, 40% complete. The department's cost per equivalent unit for March was \$12.00. What amount should Grizzly report as a loss from abnormal spoilage for March?

- \$4,200
  > This computes normal spoilage on all 26,000 units that reached inspection (650 units), which leaves only 350 abnormal. Normal spoilage is stated as a percentage of the good units, 25,000.
- [o] \$4,500
  > Normal spoilage is 2.5% × 25,000 = 625 units, so the other 375 spoiled units are abnormal, at \$12.00 each.
- \$7,500
  > This is the cost of the normal spoilage, 625 × \$12.00. Normal spoilage is added to the cost of the good units; only the spoilage beyond it is a loss.
- \$12,000
  > This charges all 1,000 spoiled units to the loss. The 625 units of normal spoilage are part of the cost of making good units and go with them to finished goods.

Normal spoilage is 2.5% × 25,000 good units = 625 units, so abnormal spoilage is 1,000 - 625 = 375 units. Inspection is at the end, so every spoiled unit is complete and carries the full \$12.00: the loss is 375 × \$12.00 = \$4,500. The normal spoilage, 625 × \$12.00 = \$7,500, is added to the cost of the 25,000 good units. The 3,000 units in ending work in process have not reached inspection, so none of the spoilage cost goes to them.

```drawing
id: FIG-BAR-00541
# Spoilage past the normal 625 units is a loss
text: A bar. The 1,000 spoiled units: 625 normal (2.5% of the 25,000 good units) and 375 abnormal (a loss of $4,500).
stack max=1000 The 1,000 spoiled units
- gray 625 625 normal ;; 2.5% of the 25,000 good units
- green 375 375 abnormal ;; A loss of $4,500
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00098">

Panda Industries' Assembly Department, the last step in its process, inspects units at the end of the process. Normal spoilage is 5% of the good units that pass inspection. In October, Year 2, 12,000 units passed inspection and 800 were spoiled. The department's cost per equivalent unit for October was \$15.00, and its October 31 work in process held \$21,000 of cost. What cost should the department transfer to Finished Goods for October?

- \$180,000
  > This transfers only the good units' own cost. Normal spoilage of 600 units, or \$9,000, is part of the cost of making them and goes with them to Finished Goods.
- \$183,000
  > This adds the 200 units of abnormal spoilage instead of the 600 units of normal spoilage. Abnormal spoilage is a loss of the period, not a cost of the good units.
- [o] \$189,000
  > The good units carry their own cost, 12,000 × \$15.00 = \$180,000, plus normal spoilage of 5% × 12,000 = 600 units at \$15.00, or \$9,000.
- \$192,000
  > This adds all 800 spoiled units to the good units. Only the 600 units of normal spoilage are a product cost; the other 200 are abnormal and go to a loss.

Normal spoilage is 5% × 12,000 = 600 units, and the other 200 spoiled units are abnormal. The cost transferred to Finished Goods is (12,000 + 600) × \$15.00 = \$189,000, or \$15.75 per good unit. Abnormal spoilage, 200 × \$15.00 = \$3,000, is charged to a loss. Ending work in process has not reached inspection, so its \$21,000 is not affected.

```drawing
id: FIG-BAR-00542
# Good units carry the normal spoilage with them
text: A table. Good units, Units: 12,000; Cost at $15.00: $180,000. Normal spoilage, Units: 600; Cost at $15.00: 9,000. To Finished Goods, Units: 12,600; Cost at $15.00: $189,000. The 200 abnormal units, $3,000, are a loss.
table October | Units | Cost at $15.00
- Good units | 12,000 | $180,000
- Normal spoilage | 600 | __9,000__
- (total) To Finished Goods | 12,600 | $189,000
small The 200 abnormal units, $3,000, are a loss.
```

</MultipleChoice>

### Joint Products and By-Products {/* #joint-products-and-by-products */}

<Picture name="refinery" />

Some processes make several products from one input at once. A dairy separates raw milk into cream and skim milk; a refinery gets gasoline and diesel from the same crude. Products that come out of one process together, each with significant value, are **joint products**. They become separately identifiable at the **split-off point**. The costs incurred up to that point, the **joint costs**, benefit all the products and cannot be traced to any one of them, so for inventory costing they are allocated. Costs incurred after split-off to process one product further are **separable costs** and belong to that product alone.

Joint costs are allocated in one of three ways: by **physical units** (pounds or gallons), by **relative sales value at split-off**, or, when a product has no market at split-off, by **net realizable value (NRV)**, its final sales value less its separable costs. Suppose Polar Inc. spends \$60,000 to separate milk into 2,000 gallons of cream and 8,000 gallons of skim milk. It spends \$10,000 to process the cream into a mix that sells for \$100,000, an NRV of \$90,000, and sells the skim milk at split-off for \$30,000. By NRV, cream receives \$60,000 × 90/120 = \$45,000 of joint cost and skim milk \$15,000. By physical units, cream would receive \$12,000 and skim milk \$48,000, more than it sells for, which is why value-based methods are preferred when the products' values differ.

A **by-product** has a small sales value compared with the main products. Under the **production method**, its NRV is recorded as inventory when it is produced and deducted from the joint cost, and only the rest is allocated to the main products. Under the **sales method**, nothing is recorded until it is sold, and its net proceeds are reported as other income or a reduction of cost of goods sold.

Joint costs are sunk by the time the products split off, so they play no part in deciding whether to sell a product at split-off or process it further. Process it further only if the added revenue exceeds the separable costs.

```drawing
id: FIG-BAR-00024
# By gallons, skim milk costs more than it sells for
text: Polar Inc.'s skim milk sells for $30,000. Allocated by net realizable value, its share of the joint cost is $15,000. Allocated by gallons, it is $48,000, more than the milk sells for.
columns h=380 $
- gray Sells for | 30000
- gray Cost by net // realizable value | 15000
- green Cost // by gallons | 48000
```

<MultipleChoice id="MCQ-BAR-00099">

In Year 2, Panda Industries' \$250,000 joint process yielded 4,000 pounds of Alpha and 6,000 pounds of Beta, neither salable at split-off. Panda processed Alpha further for \$80,000 and sold it all for \$320,000, and processed Beta further for \$20,000 and sold it all for \$180,000. It allocates joint costs by the net realizable value method. What gross profit should Panda report on Alpha for Year 2?

- \$80,000
  > This allocates the joint cost by final sales value, so Alpha receives 64% (\$320,000 ÷ \$500,000), or \$160,000. The NRV method first deducts each product's separable costs.
- [o] \$90,000
  > Alpha's NRV is \$240,000 of the \$400,000 total, so it receives 60% of the joint cost, \$150,000. Its gross profit is \$320,000 - \$150,000 - \$80,000.
- \$140,000
  > This allocates the joint cost by pounds, so Alpha receives 40%, or \$100,000. Panda uses the NRV method, which weighs the products by value.
- \$170,000
  > This leaves out Alpha's \$80,000 of separable costs. Costs incurred after split-off to process Alpha further are part of Alpha's cost of goods sold.

The NRVs are \$320,000 - \$80,000 = \$240,000 for Alpha and \$180,000 - \$20,000 = \$160,000 for Beta, \$400,000 in all. Alpha receives \$250,000 × 240/400 = \$150,000 of joint cost and Beta \$100,000. Alpha's cost of goods sold is \$150,000 + \$80,000 = \$230,000, so its gross profit is \$320,000 - \$230,000 = \$90,000; Beta's is \$180,000 - \$120,000 = \$60,000. The allocation method changes how the total gross profit of \$150,000 is split, not the total.

```drawing
id: FIG-BAR-00543
# The joint cost follows what each product brings in
text: Bars to compare. Alpha sells for $320,000: $150,000 (joint cost), $80,000 (processing) and $90,000 (gross profit). The $250,000 joint cost, split 240 to 160: $150,000 (Alpha) and $100,000 (Beta).
stack max=320000 Alpha sells for $320,000
- dark 150000 $150,000 ;; Joint cost
- gray 80000 $80,000 ;; Processing
- green 90000 $90,000 ;; Gross profit
stack max=320000 The $250,000 joint cost, split 240 to 160
- dark 150000 $150,000 ;; Alpha
- gray 100000 $100,000 ;; Beta
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00100">

Sun Bear Co.'s \$120,000 joint process yielded 7,000 pounds of Product M and 3,000 pounds of Product N, with sales values at split-off of \$100,000 and \$60,000, and a by-product, a residue that will sell for \$8,000 and cost \$2,000 to sell. Sun Bear records the by-product when it is produced and allocates the remaining joint cost by relative sales value at split-off. How much should it allocate to Product M?

- \$70,000
  > This deducts the by-product's full \$8,000 sales value from the joint cost. The production method deducts its net realizable value, \$8,000 less \$2,000 of costs to sell.
- [o] \$71,250
  > The joint cost less the by-product's \$6,000 NRV leaves \$114,000, and Product M has \$100,000 of the \$160,000 sales value at split-off, or 62.5%.
- \$75,000
  > This allocates the full \$120,000 with no deduction for the by-product, as the sales method would. Sun Bear records the by-product when it is produced, which reduces the joint cost.
- \$79,800
  > This allocates by pounds: 7,000 of the 10,000 pounds, or 70%. Sun Bear allocates by relative sales value at split-off.

Under the production method, the by-product goes into inventory at its NRV, \$8,000 - \$2,000 = \$6,000, which reduces the joint cost to be allocated to \$120,000 - \$6,000 = \$114,000. By relative sales value at split-off, Product M receives \$114,000 × 100/160 = \$71,250 and Product N \$114,000 × 60/160 = \$42,750.

```drawing
id: FIG-BAR-00544
# The residue pays for a little of the joint cost first
text: A running total: Joint cost, $120,000; residue, net, minus $6,000; product N: 60/160, minus $42,750; product M: 100/160, $71,250.
bridge h=360 $
- (start) Joint cost | 120000
- Residue, net | -6000
- Product N: // 60/160 | -42750
- (total) Product M: // 100/160 | 71250
[phone]
table | Amount
- Joint cost | $120,000
- Residue, net | (6,000)
- Product N: 60/160 | (42,750)
- (total) Product M: 100/160 | $71,250
```

</MultipleChoice>

---

## Summary of Key Formulas {/* #summary-of-key-formulas */}

| Formula | Equation |
|---|---|
| Predetermined overhead rate | Estimated total MOH ÷ Estimated total allocation base |
| Applied overhead | POHR × Actual quantity of the allocation base |
| Over- or underapplied overhead | Actual MOH - Applied MOH (positive is underapplied) |
| Cost of goods manufactured | Beginning WIP + DM + DL + Applied MOH - Ending WIP |
| Equivalent units, weighted average | Units completed + (Ending WIP units × % complete) |
| Equivalent units, FIFO | (Beginning WIP units × % to complete) + Units started and completed + (Ending WIP units × % complete) |
| Cost per equivalent unit, weighted average | (Beginning WIP cost + Current period cost) ÷ Weighted average equivalent units |
| Cost per equivalent unit, FIFO | Current period cost ÷ FIFO equivalent units |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-BAR-00001 */} **Sun Bear Co.** applies overhead on machine hours. For the year it estimated \$900,000 of overhead and 60,000 machine hours. It actually used 58,000 machine hours and incurred \$880,000 of overhead. What is the predetermined overhead rate, how much overhead was applied, and was overhead over- or underapplied?

2. {/* #PRB-BAR-00002 */} Continuing question 1, Sun Bear Co. considers the balance material. Of the year's applied overhead, 20% is in ending Work in Process, 30% in ending Finished Goods, and 50% in Cost of Goods Sold. Give the entry to dispose of the balance.

3. {/* #PRB-BAR-00003 */} **Panda Industries'** Blending Department adds materials at the start of the process and conversion costs evenly. It began the month with 2,000 units that were 30% complete, started 10,000 units, and ended with 1,500 units that were 60% complete. Compute equivalent units for materials and conversion under the weighted average and FIFO methods.

4. {/* #PRB-BAR-00004 */} Continuing question 3, the Blending Department added \$54,000 of conversion costs during the month. Under FIFO, what is the conversion cost per equivalent unit, and how much conversion cost is assigned to ending work in process?

5. {/* #PRB-BAR-00005 */} Would each of these businesses use job order or process costing? (a) A regional CPA firm's audit engagements. (b) A soft drink bottler. (c) A shipyard building three ferries. (d) A paint manufacturer.

:::tip[Answers]

1. The rate is \$900,000 ÷ 60,000 = **\$15 per machine hour**. Applied overhead is 58,000 × \$15 = **\$870,000**. Actual overhead of \$880,000 exceeds it, so overhead was **underapplied by \$10,000**.

2. Debit Work in Process \$2,000 (20%), Finished Goods \$3,000 (30%), and Cost of Goods Sold \$5,000 (50%), and credit Manufacturing Overhead \$10,000. Underapplied overhead is a debit balance, so the entry adds cost to the three accounts that hold the undercosted units.

3. Units completed are 2,000 + 10,000 - 1,500 = 10,500. **Weighted average:** materials 10,500 + 1,500 = **12,000**; conversion 10,500 + (1,500 × 60%) = **11,400**. **FIFO:** materials **10,000** (only the units started this month received materials this month); conversion (2,000 × 70%) + 8,500 started and completed + 900 = **10,800**. The differences, 2,000 and 600, are the work already in beginning WIP.

4. \$54,000 ÷ 10,800 = **\$5.00 per equivalent unit**. Ending WIP holds 1,500 × 60% = 900 equivalent units of conversion, so it is assigned 900 × \$5.00 = **\$4,500** of conversion cost.

5. (a) **Job order**: each engagement is distinct and its costs, mainly staff hours, are tracked by client. (b) **Process**: identical units in continuous production. (c) **Job order**: each ferry is a separate contract. (d) **Process**: paint is mixed in continuous batches of identical product.

:::

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00101">

Kodiak Corp. builds custom trailers and applies manufacturing overhead to jobs at \$25 per direct labor hour. Its records for Year 2 show:

| Item | Amount |
|---|---:|
| Direct materials used | \$300,000 |
| Direct labor (10,000 hours) | 200,000 |
| Actual manufacturing overhead | 262,000 |
| Work in process, January 1 | 40,000 |
| Work in process, December 31 | 55,000 |
| Finished goods, January 1 | 80,000 |
| Finished goods, December 31 | 65,000 |
| Selling and administrative expenses | 90,000 |

Kodiak closes over- or underapplied overhead to cost of goods sold. What amount should Kodiak report as cost of goods sold for Year 2?

- \$732,000
  > This subtracts the \$15,000 decrease in finished goods from cost of goods manufactured and then adds the \$12,000 of underapplied overhead: \$735,000 - \$15,000 + \$12,000. Finished goods fell because more was sold than was finished, so the decrease adds to cost of goods sold.
- \$738,000
  > This treats the \$12,000 balance as overapplied and subtracts it. Actual overhead of \$262,000 exceeded the \$250,000 applied, so overhead was underapplied.
- \$750,000
  > This is cost of goods sold before the overhead adjustment. Jobs were charged \$12,000 less overhead than Kodiak incurred, and closing that balance adds it to cost of goods sold.
- [o] \$762,000
  > Cost of goods manufactured is \$735,000 with applied overhead of \$250,000, cost of goods sold before adjustment is \$750,000, and the \$12,000 of underapplied overhead raises it to \$762,000.

Applied overhead is 10,000 hours × \$25 = \$250,000. Cost of goods manufactured is \$40,000 + \$300,000 + \$200,000 + \$250,000 - \$55,000 = \$735,000, and cost of goods sold before adjustment is \$735,000 + \$80,000 - \$65,000 = \$750,000. Actual overhead of \$262,000 exceeds applied overhead by \$12,000, an underapplied balance that is closed to cost of goods sold: \$750,000 + \$12,000 = \$762,000. Selling and administrative expenses are period costs and never enter the inventory accounts.

```drawing
id: FIG-BAR-00545
# Overhead that jobs did not absorb joins at the end
text: A running total: Goods manufactured, $735,000; beginning finished goods, plus $80,000; ending finished goods, minus $65,000; underapplied overhead, plus $12,000; cost of goods sold, $762,000.
bridge h=360 min=600000 $
- (start) Goods // manufactured | 735000
- Beginning // finished goods | +80000
- Ending // finished goods | -65000
- Underapplied // overhead | +12000
- (total) Cost of // goods sold | 762000
small The columns start at $600,000.
[phone]
table | Amount
- Goods manufactured | $735,000
- Beginning finished goods | 80,000
- Ending finished goods | (65,000)
- Underapplied overhead | 12,000
- (total) Cost of goods sold | $762,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00102">

Panda Industries applies manufacturing overhead with a predetermined rate per direct labor hour, set at the start of the year from its estimates of overhead and direct labor hours. Which of the following, by itself, would cause Panda's overhead to be overapplied at year-end?

- [o] Actual hours above the estimate, with overhead as estimated
  > Each extra hour applies another hour's worth of the rate, so applied overhead exceeds the estimate, while actual overhead equals it. Applied overhead above actual overhead is overapplied.
- Actual overhead above the estimate, with hours as estimated
  > With hours as estimated, applied overhead equals the estimate, so overhead spent above the estimate exceeds the amount applied. The balance is underapplied.
- Actual hours below the estimate, with overhead as estimated
  > Fewer hours apply less than the estimated overhead, while actual overhead equals the estimate, so the balance is underapplied.
- Actual overhead and actual hours both equal to the estimates
  > When both match the estimates, applied overhead equals actual overhead, and there is no balance to close.

Applied overhead is the predetermined rate times actual hours, so it rises and falls with hours, while actual overhead is whatever was spent. Overhead is overapplied when applied overhead exceeds actual overhead. If overhead comes in as estimated and hours exceed the estimate, applied overhead exceeds the estimate, which is also actual overhead, so the balance is overapplied. Overhead above the estimate, or hours below it, each make the balance underapplied.

```drawing
id: FIG-BAR-00546
# More hours than planned absorb more than was spent
text: Two bars. Actual overhead comes in just as estimated. Applied overhead is as long, and then longer, because of the hours above the estimate. The extra is overapplied.
stack max=115 Actual overhead
- gray 100 As estimated
stack max=115 Applied overhead
- gray 100 The estimated hours
- green 15 Extra hours ;; Overapplied
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00103">

Grizzly Inc. allocates service department costs by the direct method: Maintenance's \$120,000 on hours (2,000 for Personnel, 4,000 for Machining, and 2,000 for Assembly) and Personnel's \$50,000 on employees (10 in Maintenance, 20 in Machining, and 30 in Assembly). Assembly estimates its own overhead at \$300,000 and applies overhead on 20,000 estimated direct labor hours. Job 75 used 80 machine hours in Machining and 120 direct labor hours in Assembly. How much Assembly Department overhead should Grizzly apply to Job 75?

- \$1,800
  > This uses Assembly's own overhead alone, \$300,000 ÷ 20,000 = \$15 an hour. Service department costs are product costs too, and they reach jobs through the production departments' rates.
- \$2,040
  > This adds only Maintenance's \$40,000 to Assembly's overhead and leaves out Personnel. Assembly also receives 30 of the 50 production employees' share of Personnel's cost, \$30,000.
- \$2,130
  > This divides by each service department's total usage, including the other service department's, so Assembly gets 25% of Maintenance's cost and 50% of Personnel's. The direct method uses the production departments' usage alone.
- [o] \$2,220
  > Assembly receives \$40,000 from Maintenance (2,000 of 6,000 hours) and \$30,000 from Personnel (30 of 50 employees), so its rate is \$370,000 ÷ 20,000 = \$18.50, and 120 hours × \$18.50 = \$2,220.

Under the direct method, Maintenance's cost is allocated on the 6,000 hours worked for the production departments, so Assembly gets 2,000/6,000 × \$120,000 = \$40,000. Personnel's cost is allocated on the 50 production employees, so Assembly gets 30/50 × \$50,000 = \$30,000. Assembly's overhead is \$300,000 + \$40,000 + \$30,000 = \$370,000, or \$18.50 per direct labor hour, and Job 75 is charged 120 × \$18.50 = \$2,220 there. Its 80 machine hours are charged at Machining's own rate.

```drawing
id: FIG-BAR-00547
# Assembly's rate carries a share of both service departments
text: A running total: Assembly's own, $300,000; maintenance: 2,000 of 6,000, plus $40,000; personnel: 30 of 50, plus $30,000; on 20,000 hours, $370,000. Each hour is $18.50, and Job 75 used 120.
bridge h=360 min=250000 $
- (start) Assembly's // own | 300000
- Maintenance: // 2,000 of 6,000 | +40000
- Personnel: // 30 of 50 | +30000
- (total) On 20,000 // hours | 370000
small The columns start at $250,000. Each hour is $18.50, and Job 75 used 120.
[phone]
table | Amount
- Assembly's own | $300,000
- Maintenance: 2,000 of 6,000 | 40,000
- Personnel: 30 of 50 | 30,000
- (total) On 20,000 hours | $370,000
small Each hour is $18.50, and Job 75 used 120.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00104">

Sun Bear Co.'s Pressing Department uses the weighted average method, adding materials at the start and conversion costs evenly. On April 1, it had 2,000 units in process, 50% converted, carrying \$8,800 of materials and \$4,400 of conversion cost. In April it started 20,000 units and added \$101,200 of materials and \$166,600 of conversion cost. On April 30, 4,000 units were in process, 25% converted. What cost should the department transfer out for April?

- [o] \$252,000
  > The 18,000 units completed cost \$14.00 each: \$5.00 of materials (\$110,000 ÷ 22,000) and \$9.00 of conversion (\$171,000 ÷ 19,000).
- \$265,200
  > This adds the \$13,200 of beginning inventory cost to the units transferred out a second time. Weighted average already includes it in the cost per equivalent unit.
- \$280,000
  > This costs the 20,000 units started instead of the 18,000 completed. Of the units started, 4,000 are still in process.
- \$281,000
  > This transfers out all the costs to account for and leaves nothing in ending work in process, which holds \$29,000.

The department completed 2,000 + 20,000 - 4,000 = 18,000 units. Weighted average equivalent units are 18,000 + 4,000 = 22,000 for materials and 18,000 + (4,000 × 25%) = 19,000 for conversion. The costs per equivalent unit are (\$8,800 + \$101,200) ÷ 22,000 = \$5.00 and (\$4,400 + \$166,600) ÷ 19,000 = \$9.00. Units transferred out cost 18,000 × \$14.00 = \$252,000, and ending work in process holds (4,000 × \$5.00) + (1,000 × \$9.00) = \$29,000, which accounts for all \$281,000.

```drawing
id: FIG-BAR-00548
# Each cost has its own count of units
text: A table. From March, Materials: $8,800; Conversion: $4,400. Added in April, Materials: 101,200; Conversion: 166,600. Equivalent units, Materials: 22,000; Conversion: 19,000. Cost of each, Materials: $5.00; Conversion: $9.00. The 18,000 units transferred out take $14.00 each.
table | Materials | Conversion
- From March | $8,800 | $4,400
- Added in April | 101,200 | 166,600
- Equivalent units | 22,000 | 19,000
- (total) Cost of each | $5.00 | $9.00
small The 18,000 units transferred out take $14.00 each.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00105">

Grizzly Industries' Plating Department adds conversion costs evenly. On June 1, Year 2, it had 10,000 units in process that were 30% complete as to conversion, and on June 30 it had 8,000 units in process that were 60% complete. Its equivalent units of conversion for June under the weighted average method were 52,000. How many equivalent units of conversion did the department produce in June under the FIFO method?

- [o] 49,000
  > FIFO equivalent units are the weighted average count less the work already in beginning inventory when June began, 10,000 × 30% = 3,000.
- 52,000
  > This is the weighted average count, which includes the 3,000 equivalent units of work done on beginning inventory in May. FIFO counts only June's work.
- 55,000
  > This adds the 3,000 equivalent units done in May instead of subtracting them. They are in the weighted average count, but they are not June's work.
- 59,000
  > This adds the 7,000 equivalent units needed to finish the beginning units. The weighted average count already includes that work, as part of the units completed.

Weighted average counts all the work in the units completed and in ending work in process, including the 10,000 × 30% = 3,000 equivalent units done on beginning inventory in May. FIFO counts only June's work, so it is 52,000 - 3,000 = 49,000. As a check, the department completed 52,000 - (8,000 × 60%) = 47,200 units, and FIFO's count is 7,000 to finish the beginning units, plus 37,200 started and completed, plus 4,800 in ending work in process, or 49,000. Ending work in process enters both counts the same way.

```drawing
id: FIG-BAR-00549
# FIFO leaves out the work that May had done
text: Two bars. Weighted average counts 52,000 equivalent units: 3,000 done in May and 49,000 done in June. FIFO counts June's 49,000 alone. May's 3,000 are 30% of the 10,000 units in process on June 1.
stack max=52000 Weighted average: 52,000, with May's 3,000
- dark 3000
- gray 49000 49,000
stack max=52000 FIFO: June's work alone
- (hatch) 3000
- green 49000 49,000
small May's 3,000 are 30% of the 10,000 units in process on June 1.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00106">

Cub Co.'s Tinting Department uses the weighted average method, adds conversion costs evenly, and inspects units at the end of the process. In May, Year 2, 9,000 units passed inspection and 500 were spoiled. Normal spoilage is 4% of the good units. On May 31, 1,000 units were in process, 40% complete as to conversion. How many equivalent units of conversion did the department have for May?

- 9,400
  > This leaves out the 500 spoiled units. They received all of their conversion before they failed inspection, so they count in equivalent units.
- 9,500
  > This leaves out ending work in process. The 1,000 units in process are 40% converted, which is 400 equivalent units.
- 9,600
  > This counts the spoiled units at 40%, the completion of ending work in process. Inspection is at the end of the process, so the spoiled units were complete.
- [o] 9,900
  > The 9,000 good units and the 500 spoiled units are complete, and ending work in process holds 1,000 × 40% = 400 equivalent units.

Spoiled units count in equivalent units for the work done on them up to the inspection point. With inspection at the end, they are complete: 9,000 + 500 + 400 = 9,900. The split between normal spoilage (4% × 9,000 = 360 units) and abnormal spoilage (140 units) decides where the spoiled units' cost goes, to the good units or to a loss, not how many equivalent units there are.

```drawing
id: FIG-BAR-00550
# Spoiled units got all the work before they failed
text: A table. Passed inspection, Units: 9,000; Done: 100%; Equivalent units: 9,000. Spoiled, Units: 500; Done: 100%; Equivalent units: 500. In process, Units: 1,000; Done: 40%; Equivalent units: 400. Work done, Equivalent units: 9,900.
table May | Units | Done | Equivalent units
- Passed inspection | 9,000 | 100% | 9,000
- Spoiled | 500 | __100%__ | 500
- In process | 1,000 | 40% | 400
- (total) Work done | | | 9,900
[phone]
table May | Done | Equivalent
- 9,000 passed | 100% | 9,000
- 500 spoiled | __100%__ | 500
- 1,000 in process | 40% | 400
- (total) Work done | | 9,900
```

</MultipleChoice>
