---
number: 10.10
title: Auditing cost of sales // and inventory prices
subtitle: Price tests, overhead, idle capacity, and write-downs
bear: piggy
voice: Rob
spoken: shine
links: Auditing Inventory and Cost of Sales: the chapter, practice questions, and simulations
---

## Why inventory errors hit cost of sales (hook)

```screen
# One formula links __@ti1 two major accounts__
[left 38]
image price-list 1:1 w=480
[right]
big @eq0 Cost of sales formula
eq @eq1 Beg. inventory | @eq2 + Purchases | @eq3 - End. inventory
text @eq4 Every __@eq4b=yellow* $1 overstated__ in ending inventory // understates cost of sales by __@eq4c=yellow* $1__
--- @pa
# Meet __@ti2 Panda Components Co.__
[left 38]
image factory 1:1 w=480
[right]
big @pa Panda Components Co. ;; Year 2 audit by Bear Partners LLP
list plain
- @p1 Makes and sells __@p1b industrial sensors__, using FIFO
- @p2 A plant shutdown cut Year 2 output to __@p2b 160,000 units__
- @p3 December gross margin jumped to __@p3b=yellow 41%__
--- @two
# Valuation under __@ti3 ASC 330__ has two halves
buckets h=200
- @b1 ![invoice] Test cost
  - @b1a Vouch unit prices to __@b1b invoices__
  - @b1c Check __@b1d* overhead__ and capacity
- @b2 ![sale-coat] Test realizable value
  - @b2a Compare cost with __@b2b later sales__
  - @b2c Catch obsolete __@b2d* write-downs__
```

Inventory and cost of sales are locked together by [ti1] one accounting formula. [eq0] [eq1] Beginning inventory [eq2] plus purchases or manufacturing cost [eq3] minus ending inventory equals cost of sales. [eq4] That means every [eq4b] dollar overstated in ending inventory understates cost of sales and overstates profit by [eq4c] one full dollar. [pa] We'll audit both at [ti2] Panda Components Co. in its Year 2 audit by Bear Partners. [p1] Panda makes [p1b] industrial sensors and uses first-in, first-out, or FIFO. [p2] A Year 2 plant shutdown cut output to [p2b] 160,000 units, [p3] and December gross margin suddenly jumped to [p3b] 41%. [two] Under [ti3] ASC 330, auditing inventory valuation means testing two halves. [b1] First, test cost: [b1a] vouch unit prices to [b1b] vendor invoices [b1c] and check factory [b1d] overhead allocation. [b2] Second, test realizable value: [b2a] compare cost to [b2b] selling prices after year-end [b2c] to catch [b2d] write-downs. [title] In this video, we'll start with [price] price tests and listing checks, then work through [idle] fixed overhead and abnormal idle capacity. Next, we'll calculate [nrv] write-downs, run [ratios] gross margin and turnover analytics, [open] and handle opening inventory and disclosures.

## Price tests and listing checks (price)

```screen
# Check the __@ti1 final listing__ before pricing
[left 38]
image watched-count 1:1 w=460
[right]
list numbers
- @tg1 Account for all __@tg1b* prenumbered tags__ // (used, unused, voided: __@tg1c completeness & existence__)
- @tg2 Trace your __@tg2b test counts__ to the listing
- @tg3 Investigate large __@tg3b perpetual adjustments__
--- @pur
# Testing __@ti2 purchased goods__ on the listing
[left 38]
image invoice 1:1 w=480
[right]
list numbers
- @pr1 Vouch unit costs to __@pr1b* vendor invoices__
- @pr2 Check the __@pr2b costing method__ (FIFO or average)
- @pr3 Recalculate __@pr3b* quantity × price__ and foot totals
--- @mfg
# Testing __@ti3 manufactured goods__ takes three inputs
[left 38]
image canvas-rolls 1:1 w=460
[right]
big @mf0 Cost of each finished sensor
list plain
- @mf1 __@mf1b Direct materials__: vouch to supplier invoices
- @mf2 __@mf2b Direct labor__: trace to payroll and time logs
- @mf3 __@mf3b* Production overhead__: test how it is allocated
--- @dir
# Why auditors test __@ti4 overhead allocation__ closely
table Risk in overhead | Ending inventory | Net income
- @dr1 Capitalizing __@dr1b=yellow idle plant costs__ | __@dr1c=yellow Overstated__ | __@dr1d=yellow Overstated__
- @dr2 Leaving out valid __@dr2b factory overhead__ | Understated | Understated
text @dr3 The main exam risk runs one way: __@dr3b=yellow* overstating inventory__ in a slow year
```

Before testing unit prices, make sure the [ti1] final listing accurately reflects the count. [tg1] Account for every [tg1b] prenumbered count tag, used, unused, and voided, so no tags were lost or added afterward; that supports [tg1c] completeness and existence. [tg2] Trace your [tg2b] test counts to the listing, [tg3] and investigate large [tg3b] perpetual record adjustments. [pur] For [ti2] purchased goods, price testing follows three clear steps. [pr1] Vouch unit costs on the final listing directly to [pr1b] vendor invoices. [pr2] Confirm the [pr2b] costing method, such as FIFO or weighted average, is applied consistently from year to year. [pr3] And recalculate [pr3b] quantity times price and foot the listing totals. [mfg] For [ti3] manufactured goods like Panda's sensors, [mf0] unit cost combines three distinct inputs. [mf1] Vouch [mf1b] direct materials to supplier invoices. [mf2] Trace [mf2b] direct labor to payroll and time records. [mf3] And test how [mf3b] production overhead is accumulated and allocated across units. [dir] Auditors watch [ti4] overhead allocation closely. [dr1] Loading [dr1b] idle plant costs into inventory leaves both [dr1c] ending inventory and [dr1d] net income overstated. [dr2] Leaving out valid [dr2b] factory overhead pushes both down. [dr3] The classic exam risk is [dr3b] overstating inventory during a slow production year.

## Fixed overhead and abnormal capacity (idle)

```screen
# Allocate fixed overhead at __@ti1 normal capacity__
[left 38]
image strike 1:1 w=480
[right]
big @id0 ASC 330 fixed overhead rule
list plain
- @id1 Base the unit rate on __@id1b* normal capacity__
- @id2 Abnormally __@id2b low output__: rate does __@id2c=yellow* not rise__
- @id3 Unallocated overhead is __@id3b* expensed immediately__
--- @dat
# Panda Components Co.'s __@ti2 shutdown year__
[left 54]
doc Fixed production overhead ;; Year 2
- @d1 Fixed overhead incurred | $2,000,000
- @d2 Normal capacity | __@d2b 200,000 units__
- @d3 Actual Year 2 output | __@d3b=yellow 160,000 units__
- @d4 Units left in ending inventory | __@d4b 40,000 units__
[right]
note @d5 Normal rate ;; $2,000,000 ÷ 200,000 = __@d5b* $10.00/unit__
--- @cmp
# A shutdown does not make each unit __@ti3 cost more__
stack max=2000000 At normal capacity ($10.00 per unit): GAAP
- @c1 gray 1600000 $1,600,000 ;; To 160,000 units
- @c2 green 400000 __@c2b* $400,000__ ;; Idle-plant expense
stack max=2000000 Spread over 160,000 units (__@c3c=yellow $12.50 per unit__): wrong
- @c3 dark 2000000 __@c3b=yellow $2,000,000__ ;; All loaded into units
--- @trp
# How much is __@ti4 ending inventory__ overstated?
table Where the 160,000 units went | Wrong ($12.50) | GAAP ($10.00) | Difference
- @t1 120,000 units sold | __@t1a=yellow $1,500,000__ | __@t1c $1,200,000__ | __@t1b $300,000__
- @t2 40,000 in ending inventory | __@t2a=yellow $500,000__ | __@t2c $400,000__ | ((@t2b $100,000))
- @t3 Idle-capacity expense | $0 | __@t3b* $400,000__ | (400,000)
--- @why
# Why the answer is __@ti6 $100,000__, not $400,000
table Exam trap | Why it is wrong
- @wy1 $400,000 | Total idle cost; __@wy1b=yellow $300,000 already hit__ cost of sales
- @wy2 $500,000 | Total fixed overhead in inventory; __@wy2b=yellow $400,000 is allowed__
text @wy3 Only the __@wy3b* 40,000 unsold units__ carry $2.50 too much
--- @adj
# Propose __@ti5 the inventory adjustment__
journal December 31, Year 2
- @a1 Dr __@a1b Cost of sales__ | 100,000
- @a2 Cr __@a2b Inventory__ | 100,000
text @a3 Brings total expense up to __@a3b* $1,600,000__ and ending overhead down to __@a3c* $400,000__
--- @hi
# What if output is __@ti7 abnormally high__?
columns h=320 $
- @hi1 gray Normal capacity // (200,000 units) | 10
- @hi2 green High output // (250,000 units) | ((@hi2b 8))
text @hi3 Rate __@hi3b* drops to $8.00/unit__ so inventory never exceeds __@hi3c* actual cost__ ($2,000,000)
```

Under ASC 330, you must [ti1] allocate fixed production overhead using [id0] [id1] [id1b] normal capacity: expected output over normal periods. [id2] When production is abnormally [id2b] low from a strike or shutdown, the unit rate does [id2c] not rise. [id3] Leftover overhead is [id3b] expensed immediately. [dat] Work this on Panda's [ti2] shutdown year. [d1] Fixed overhead is $2,000,000, [d2] and normal capacity is [d2b] 200,000 units, [d5] giving a normal rate of [d5b] $10 a unit. [d3] A shutdown cut output to [d3b] 160,000 units, [d4] with [d4b] 40,000 left in ending inventory. [cmp] See why a shutdown never makes each unit [ti3] cost more. [c1] Under GAAP, 160,000 units absorb $1,600,000 at $10 each, [c2] and [c2b] $400,000 is expensed right away. [c3] Panda instead spread [c3b] all $2,000,000 over 160,000 units, inflating the rate to [c3c] $12.50 each. [trp] Now see how much [ti4] ending inventory is overstated. [t1] On 120,000 units sold, [t1a] $1,500,000 versus [t1c] $1,200,000 puts [t1b] $300,000 into cost of sales. [t2] On 40,000 units still in inventory, [t2a] $500,000 versus [t2c] $400,000 leaves a [t2b] $100,000 overstatement. [t3] Under GAAP, [t3b] $400,000 is expensed directly. [why] Notice why the overstatement is [ti6] $100,000 and not $400,000. [wy1] $400,000 is total idle cost, but [wy1b] $300,000 already flowed into cost of sales on sold units. [wy2] And $500,000 is all fixed overhead in inventory, when [wy2b] $400,000 is allowed. [wy3] Only [wy3b] 40,000 unsold units carry $2.50 too much. [adj] So you propose [ti5] the adjustment: [a1] debit [a1b] cost of sales [a2] and credit [a2b] inventory for $100,000, [a3] lifting expense to [a3b] $1,600,000 and cutting ending overhead to [a3c] $400,000. [hi] Remember the flip side: what if output is [ti7] abnormally high? [hi1] Normal capacity gives $10 a unit, [hi2] but making 250,000 units drops the rate to [hi2b] $8. [hi3] The rate [hi3b] falls so inventory never exceeds [hi3c] actual cost.

## Write-downs to net realizable value (nrv)

```screen
# Which rule applies under __@ti1 ASC 330__?
[left 38]
image sale-coat 1:1 w=460
[right]
table tight Costing method | Inventory reported at lower of
- @r1 __@r1b* FIFO__ or weighted average | Cost and __@r1c* net realizable value (NRV)__
- @r2 __@r2b* LIFO__ or retail method | Cost or __@r2c* market__
text @r3 NRV = estimated selling price minus // __@r3b* costs to complete and sell__
--- @sen
# Panda Components Co.'s __@ti2 discontinued sensors__
[left 56]
doc 2,000 sensors (FIFO) ;; Dec 31, Year 2
- @s1 Historical cost | $50
- @s2 January selling price | __@s2b $48__
- @s3 Selling commission | __@s3b $3__
- @s4 Replacement cost | $44
- @s5 Normal profit margin | $4
[right]
image unsold-candles 1:1 w=400
--- @cal
# Compute __@ti3 the NRV write-down__
columns h=300 $
- @k1 gray Cost // per unit | 50
- @k2 gray January // price | 48
- @k3 green Net realizable // value (NRV) | 45
eq @k4 ($50 - $45) × 2,000 | @k5 = ((@k5b $10,000 write-down))
--- @wde
# Record __@ti6 the write-down__ in Year 2
journal December 31, Year 2
- @wd1 Dr __@wd1b Loss on inventory write-down__ | 10,000
- @wd2 Cr __@wd2b Inventory__ | 10,000
text @wd3 January sales before the report date are __@wd3b* direct evidence__ of year-end NRV
--- @err
# Three __@ti4=yellow valuation traps__ to avoid
table Wrong write-down | What went wrong
- @e1 $4,000 | Used $48 price; forgot the __@e1b=yellow $3 commission__
- @e2 $12,000 | Used __@e2b=yellow $44 replacement cost__ (LIFO rule, not FIFO)
- @e3 $18,000 | Used __@e3b=yellow $41 market floor__ (LIFO rule, not FIFO)
--- @fnd
# How auditors spot __@ti5 obsolete goods__
[left 38]
image lamp-shelf 1:1 w=460
[right]
list ticks
- (v@f1) @f1 Compare cost to __@f1b* January selling prices__
- (v@f2) @f2 Run __@f2b aging and turnover__ analytics
- (v@f3) @f3 Note __@f3b damaged or dusty stock__ at the count
- (v@f4) @f4 __@f4b* Inquire__ of sales and production staff
```

Now test the second half of valuation. Under [ti1] ASC 330, the costing method sets the rule. [r1] Companies using [r1b] FIFO or weighted average use the lower of cost and [r1c] net realizable value, or NRV. [r2] Companies using [r2b] LIFO or the retail method use the lower of cost or [r2c] market. [r3] NRV equals expected selling price minus [r3b] costs to complete and sell. [sen] Apply this to Panda's [ti2] 2,000 discontinued sensors, carried on FIFO. [s1] Cost is $50 each. [s2] In January, before the report date, Panda sells them for [s2b] $48 [s3] minus a [s3b] $3 selling commission. [s4] Replacement cost is $44, [s5] and normal profit is $4. [cal] Compute [ti3] the NRV write-down. [k1] Cost is $50, [k2] January price is $48, [k3] and subtracting the $3 commission leaves an NRV of $45. [k4] A $5 drop times 2,000 sensors [k5] gives a [k5b] $10,000 write-down. [wde] Record [ti6] the write-down in Year 2: [wd1] debit [wd1b] loss on inventory write-down [wd2] and credit [wd2b] inventory for $10,000. [wd3] January sales before the report date give [wd3b] direct evidence of year-end NRV. [err] Avoid [ti4] three exam traps. [e1] $4,000 ignores the [e1b] $3 commission. [e2] $12,000 uses [e2b] replacement cost, [e3] and $18,000 uses the [e3b] market floor; both apply to LIFO, not FIFO. [fnd] How do you spot [ti5] obsolete stock across the warehouse? [f1] Compare cost to [f1b] January selling prices, [f2] run [f2b] aging and turnover analytics, [f3] follow up [f3b] dusty stock noted at the count, [f4] and [f4b] inquire of sales and production staff.

## Gross margin and turnover analytics (ratios)

```screen
# Watch December __@ti1=yellow gross margin jump__
text Panda Components Co. monthly gross margin (periodic system)
columns h=340
- @m1 gray Jan to Nov // average | 30%
- @m2 green December | ((@m2b 41%))
text @m3 Prices, product mix, and suppliers __@m3b=yellow did not change__
--- @gmw
# Why __@ti2 overstated inventory__ lifts margin
table December (sales $400,000) | True | With $44,000 overstatement
- @g1 Cost of sales | $280,000 | __@g1b=yellow $236,000__
- @g2 Gross profit | $120,000 | $164,000
- (total) @g3 Gross margin | ((@g3b=black 30.0%)) | ((@g3c 41.0%))
--- @gmd
# Know which way __@ti5 each error__ moves margin
table Error in December (periodic) | Effect on gross margin
- @md1 __@md1b* Overstated__ ending inventory | __@md1c=yellow Jumps up__
- @md2 Understated ending inventory | __@md2b Drops down__
- @md3 Overstated December purchases | __@md3b Drops down__
- @md4 Understated December sales | __@md4b Drops down__
--- @trn
# Gather the inputs for __@ti3 inventory turnover__
[left 38]
image dashboard-inspector 1:1 w=460
[right]
big @tr0 Panda Components Co., Year 2
table tight | Amount
- @tr1 Cost of sales | $3,600,000
- @tr2 Sales (do not use) | $4,800,000
- @tr3 Inventory: Jan 1 to Dec 31 | $500k to $700k
- (total) @tr4 Average inventory | __@tr4b $600,000__
--- @trn2
# Turnover fell from __@ti4=yellow 9.0 to 6.0 times__
columns h=300
- @tv0 gray Year 1 // turnover | 9.0
- @tv1 green Year 2 // turnover | ((@tv1b 6.0))
eq @tv2 $3,600,000 ÷ $600,000 | @tv3 = ((@tv3b 6.0 times))
text @tv6 Falling turnover warns of __@tv6b=yellow* slow-moving or obsolete__ goods
--- @trp
# Avoid __@ti6=yellow two turnover traps__
table Wrong formula | Wrong result | Mistake
- @tv4 Sales ÷ average inventory | 8.0 times | Used __@tv4b=yellow sales__ instead of cost of sales
- @tv5 Cost of sales ÷ Jan 1 inventory | 7.2 times | Used __@tv5b=yellow beginning__ instead of average
text @tv7 Inventory is carried at cost, so turnover uses __@tv7b* cost of sales__
```

Now run analytical procedures on cost of sales. Look at Panda's periodic system, where [ti1] December gross margin jumps. [m1] For eleven months, gross margin averages 30%. [m2] Then December leaps to [m2b] 41%, [m3] even though prices, mix, and suppliers [m3b] never changed. [gmw] See why [ti2] overstated ending inventory drives that spike. On $400,000 of December sales, [g1] overstating ending inventory by $44,000 cuts cost of sales from $280,000 to [g1b] $236,000. [g2] Gross profit climbs to $164,000, [g3] pushing margin from [g3b] 30.0% to [g3c] 41.0%. [gmd] Know which way [ti5] each error pushes margin. [md1] [md1b] Overstated ending inventory pushes margin [md1c] up. [md2] Understated ending inventory pushes it [md2b] down. [md3] Overstated purchases push it [md3b] down, [md4] and understated sales push it [md4b] down too. [trn] Next, gather the inputs for [ti3] inventory turnover. [tr0] For Year 2, [tr1] cost of sales is $3,600,000 [tr2] on $4,800,000 of sales. [tr3] Inventory rose from $500,000 to $700,000, [tr4] giving an average of [tr4b] $600,000. [trn2] [tv2] Divide $3,600,000 by $600,000: [tv3] [tv3b] 6.0 times, [tv0] down from 9.0 in Year 1 to [tv1] [ti4] [tv1b] 6.0. [tv6] Slower turnover means stock is piling up, warning of [tv6b] slow-moving or obsolete goods. [trp] Avoid [ti6] two formula traps: [tv4] using [tv4b] sales gives 8.0, [tv5] and using [tv5b] beginning inventory alone gives 7.2. [tv7] Inventory sits at cost, so turnover always uses [tv7b] cost of sales.

## Opening inventory and disclosures (open)

```screen
# First-year audit: __@ti1 opening inventory__ matters
[left 38]
image predecessor-auditor-handover 1:1 w=480
[right]
big @op0 Opening inventory flows into __@op0b* cost of sales__
list numbers
- @op1 Review the __@op1b* predecessor's workpapers__ // on the prior count
- @op2 Test prior-year __@op2b count sheets and costing__
- @op3 Observe a current count and __@op3b reconcile back__
--- @rep
# A written representation is __@ti6=yellow not enough__
[left 38]
image letter 1:1 w=440
[right]
list
- (x@rp1) @rp1 Management's letter __@rp1b=yellow never replaces__ // procedures you can perform
- (v@rp2) @rp2 Use the __@rp2b* predecessor's workpapers__ // or test prior records first
--- @spl
# If you __@ti2=yellow cannot get evidence__, split the opinion
[left 38]
image two-auditors-two-years 1:1 w=460
[right]
timeline 0..12 pad=40
- @sp1 0 __@sp1b=yellow Jan 1__ ;; Opening not observed
- @sp2 12 __@sp2b Dec 31__ ;; Count observed
- @sp3 span gray 0..12 Income and cash flows
text @sp4 Opening inventory touches __@sp4b the year__, not Dec 31 balances
--- @opn
# Match the __@ti3 opinion to each statement__
[left 28]
image scope-limitation-locked-door 1:1 w=360
[right]
table tight Statement | Material, not pervasive | Pervasive
- @o1 Balance sheet | __@o1b* Unmodified__ | __@o1c* Unmodified__
- @o2 Income statement & // cash flows | __@o2b=yellow* Qualified__ | __@o2c=yellow* Disclaimer__
--- @dis
# Check __@ti4 four inventory disclosures__
[left 36]
image notes 1:1 w=440
[right]
list plain
- @ds1 __@ds1b Costing method__ (FIFO, LIFO, or average)
- @ds2 __@ds2b Major categories__: raw materials, // work in process, finished goods
- @ds3 Significant __@ds3b* write-downs__
- @ds4 Inventory __@ds4b* pledged as collateral__
--- @plg
# Pledged goods __@ti5 stay in inventory__
table Item at Panda Components Co. | Audit rule
- @pg1 $1.2M finished goods pledged | __@pg1b* Stays in current inventory__
- @pg2 Omitted from the notes | Ask company to __@pg2b* disclose it__
- @pg3 Reported on bank confirmation | __@pg3b=yellow Not enough__: users never see confirmations
```

Cost of sales depends on two inventory balances, not one. In a first-year audit, you missed January 1, yet [ti1] [op0] opening inventory flows straight into [op0b] Year 2 cost of sales and net income. How do you get evidence? [op1] Review the [op1b] predecessor auditor's workpapers on the prior count, [op2] test prior-year [op2b] count sheets and costing, [op3] or observe a current count and [op3b] reconcile back through reliable perpetual records. [rep] Remember: [ti6] a written representation is not enough. [rp1] Management's letter supports other evidence, but [rp1b] never replaces procedures you can perform; [rp2] always inspect the [rp2b] predecessor's workpapers or prior records first. [spl] What if you still [ti2] cannot get sufficient evidence? Split the opinion. [sp1] January 1 was [sp1b] not observed, [sp3] affecting the year's income and cash flows. [sp2] Yet December 31 [sp2b] was observed, [sp4] so the scope limit touches [sp4b] the year's activity, not the year-end balance sheet. [opn] Match [ti3] the opinion to each statement. [o1] Financial position stays [o1b] [o1c] unmodified because the year-end count supports the balance sheet. [o2] Results of operations and cash flows get a [o2b] qualified opinion when material and not pervasive, or a [o2c] disclaimer when pervasive. [dis] Finally, check [ti4] four required disclosures: [ds1] the [ds1b] costing method, [ds2] [ds2b] major categories of raw materials, work in process, and finished goods, [ds3] significant [ds3b] write-downs, [ds4] and inventory [ds4b] pledged as collateral. [plg] Remember: [ti5] pledged goods stay in inventory. [pg1] $1.2 million of pledged finished goods [pg1b] stays in current inventory because Panda still owns them. [pg2] If omitted from the notes, ask management to [pg2b] disclose the pledge, and consider a modified opinion if they refuse. [pg3] A bank confirmation is [pg3b] never enough, because statement users never see confirmations.

## Everything on one screen (recap)

```screen
# Auditing cost of sales and __@ti1 inventory prices__
recap
- @r1 :receipt-text: Price tests | Vouch costs to __@r1b* invoices__; check __@r1c* extensions__
- @r2 :factory: Normal capacity | Expense __@r2b* idle overhead__ immediately (__@r2c* ASC 330__)
- @r3 :tag: Write-downs | FIFO uses __@r3b* NRV__; LIFO and retail use __@r3c* market__
- @r4 :trending-up: Gross margin | December spike signals __@r4b=yellow* overstated inventory__
- @r5 :gauge: Turnover | Divide __@r5b* cost of sales__ by __@r5c* average inventory__
- @r6 :file-check: Opening stock | Balance sheet __@r6b* clean__; income __@r6c=yellow* qualified or disclaimed__
```

So tie cost of sales and [ti1] inventory prices together. [r1] Vouch unit costs to [r1b] invoices and recalculate [r1c] extensions. [r2] Under [r2c] ASC 330, allocate fixed overhead at normal capacity and expense [r2b] idle overhead immediately. [r3] Write FIFO inventory down to [r3b] NRV, while LIFO and retail use [r3c] market. [r4] Watch a December gross margin spike for [r4b] overstated ending inventory. [r5] Compute turnover as [r5b] cost of sales over [r5c] average inventory. [r6] And in a first-year audit, unsupported opening inventory leaves the balance sheet [r6b] clean while [r6c] modifying income and cash flows.

## Where to go next (outro)

Every dollar wrong in inventory valuation travels straight into cost of sales and profit, so test both sides of the equation. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we leave inventory behind and start the search for unrecorded liabilities by checking what the company paid in January. [date] See you there.
