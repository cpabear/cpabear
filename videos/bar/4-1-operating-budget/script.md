---
number: 4.1
title: From a sales forecast // to a purchase order
subtitle: Start at the end, and work backward
bear: knitting
voice: Brendon
spoken: shine
links: Budgeting, Forecasting, and Projection: the chapter, its practice questions, and a simulation
---

## An easy order (hook)

```screen
# __@ti1* An operating budget__ is a plan
cards h=240
- @a ![salesperson] What will we sell?
- @b ![conveyor] What must we make?
- @c ![packages] What must we buy?
--- @kw
# __@ti2 How much wool__ should Koala Inc. buy?
[left 40]
image home 1:1 w=480
[right]
table Koala Inc., October | 
- @k1 Blankets to sell | ((@k1b 1,000))
- @k2 Wool in each one | ((@k2b 3 pounds))
- (total) @k3 An easy order | ((@k3b=black 3,000 pounds))
--- @short
# The easy order __@ti3=yellow comes up short__
stack max=3600 What Koala Inc. should order
- @b1 gray 3000 3,000 pounds ;; The easy order
- @b2 green 600 __@b2b 600 pounds__ ;; What is this for?
text @b3 It is for things that __@b3b nobody will buy in October__
```

[ti1] An operating budget is a company's plan for the months ahead. [a] It says what the company will sell, [b] how much it has to make, [c] and how much it has to buy. [kw] Take Koala Inc., which makes wool blankets. [k1] It thinks it'll sell [k1b] 1,000 of them in October, [k2] and each one takes [k2b] 3 pounds of wool. So [ti2] how much wool should it buy? [k3] 1,000 times 3 is [k3b] 3,000 pounds. That's an easy order to write. [short] But if Koala sends it, it'll [ti3] come up short. [b1] It needs those 3,000 pounds, [b2] and [b2b] 600 more. So what are they for? [b3] They're for things that [b3b] nobody will buy in October. [title] In this video, we'll see [map] why every budget starts with sales. Then we'll work backward, from [make] the blankets to make, [next] month by month, to [wool] the wool to buy. We'll put [cost] dollars on it, add [oh] the overhead, and see [profit] what it does to profit. Last, we'll see [ripple] what happens when the forecast changes, [socks] and what happens when sales go down.

## Everything starts with sales (map)

```screen
# Budgets come in __@ti1 three types__
buckets h=200
- @o ![conveyor] __@o1* Operating__
  - @o2 What we sell, // make, and spend
- @f ![cash] __@f1* Financial__
  - @f2 Cash, and the // balance sheet
- @k ![warehouse-going-up] __@k1* Capital__
  - @k2 Machines and // buildings
text @mb Together, they are __@mb2* the master budget__
--- @tr
# It starts with __@ti2* the sales forecast__
tree
- @s Sales
  - @p Production
    - @m Materials
    - @l Labor
    - @v Overhead
  - @x Selling and admin
--- @fd
# The statements __@ti3 come last__
svg h=420
<trail y="170" stops="g1 200, g2 760, g3 1320" />
<g data-at="g1"><icon name="clipboard-list" x="200" y="84" size="68" /><text x="200" y="248" text-anchor="middle" class="sm">Operating budget</text></g>
<g data-at="g2"><icon name="wallet" x="760" y="84" size="68" /><text x="760" y="248" text-anchor="middle" class="sm">Cash budget</text></g>
<g data-at="g3"><icon name="file-text" x="1320" y="84" size="68" /><text x="1320" y="248" text-anchor="middle" class="sm">Budgeted statements</text></g>
text @bad If the sales forecast is wrong, __@bad2=yellow everything after it is wrong__
```

In the videos on variances, somebody handed you a budget. Now you're the one who has to build it. Budgets come in [ti1] three types. [o] The [o1] operating budget [o2] covers what you sell, make, and spend. [f] The [f1] financial budget [f2] covers cash and the balance sheet. [k] And the [k1] capital budget [k2] is for machines and buildings that last for years. [mb] The whole set is called [mb2] the master budget. [tr] It has an order, and it starts with [ti2] the sales forecast. [s] How many units, and at what price? [p] Sales tell you how many to make. [m] What you make tells you how much material to buy, [l] how many hours of labor you need, [v] and how much overhead to expect. [x] Selling and admin costs come right from sales. [fd] [g1] All of that is the operating budget. [g2] It feeds the cash budget, [g3] and the budgeted statements [ti3] come last. [bad] So if the sales forecast is wrong, [bad2] everything after it is wrong, too. That's why you can't start anywhere else.

## How many blankets to make (make)

```screen
# It ends each month with __@ti1 some on the shelf__
[left 40]
image tent-count 1:1 w=480
[right]
big @pol 20% of __@pol1* next month's sales__
table Koala Inc. | Blankets to sell
- @f1 October | ((@f1b 1,000))
- @f2 November | ((@f2b 1,500))
--- @bars
# Draw __@ti2* two bars__ of the same length
stack @n max=1300 What October needs
- @n1 gray 1000 1,000 ;; Blankets to sell
- @n2 gray 300 300 ;; On the shelf at the end
stack @h max=1300 Where they come from
- @h1 gray 200 200 ;; On hand
- @h2 green 1100 __@h2b* 1,100__ ;; Blankets to make
--- @rule
# What you need is __@ti3 what you have, plus what you make__
table Units to make | Blankets
- @u1 Sales | 1,000
- @u2 Plus the ending stock | __@u2b 300__
- @u3 Less the beginning stock | __@u3b (200)__
- (total) @u4 To make | ((@u4b 1,100))
```

Let's start with the blankets. Koala never wants to run out, so it ends every month with [ti1] some on the shelf. [pol] How many? 20% of [pol1] the next month's sales. [f1] The forecast is [f1b] 1,000 blankets for October, [f2] and [f2b] 1,500 for November. [bars] To find out how many it makes, draw [ti2] two bars. [n] The first one is what October needs. [n1] That's the 1,000 blankets it'll sell, [n2] and 300 to leave on the shelf, which is 20% of November. So that's 1,300. [h] The second bar is where they come from. [h1] Some are here already. September ended with 20% of October's sales, so there are 200 on the shelf. [h2] Koala has to make the rest, [h2b] 1,100. [rule] The two bars are always the same length, because [ti3] what you need is what you have, plus what you make. So that's the formula. [u1] Take the sales, [u2] [u2b] add what you want at the end, [u3] and [u3b] subtract what you had at the start. [u4] You get [u4b] 1,100. If you can draw the bars, you never have to memorize which one to add.

## The next month (next)

```screen
# One month's ending is __@ti1* the next one's beginning__
table Blankets | October | November
- @a Sales | 1,000 | @a2 ((@a2b 1,500))
- @b Plus the ending stock | ((@b1=black 300)) | @b2 ((@b2b 400))
- @c Less the beginning stock | (200) | @c2 ((@c2b (300)))
- (total) @d To make | 1,100 | @d2 ((@d2b 1,600))
text @w December's forecast is __@w2 2,000 blankets__
--- @trap
# The shelf was __@ti2=yellow not empty__ at the start
[left 40]
image growing-pains-stock 1:1 w=460
[right]
cap @y0 October, without the 200
eq @y1 1,000 + 300 = | @y2 __@y2b=yellow 1,300__
text @y3 That is __@y3b 200 too many__
```

We need November, too. You'll see why in a minute. [a] [b] [c] [d] So here are both months as a schedule. [a2] November sells [a2b] 1,500 blankets. [w] The forecast for December is [w2] 2,000, [b2] so November has to end with 20% of that, or [b2b] 400. [c2] And it starts with [c2b] 300, because that's what October left behind. [d2] So it makes [d2b] 1,600. Look at [b1] that 300 again. It's in both months, and [ti1] one month's ending is always the next one's beginning. [trap] A lot of people add the ending stock, and then forget that the shelf was [ti2] not empty at the start. [y0] Leave out October's 200, [y1] and you get 1,000 plus 300, [y2] or [y2b] 1,300 blankets. [y3] That's [y3b] 200 too many.

## Now do it again, in pounds (wool)

```screen
# Every blanket __@ti1* that is made__ takes wool
[left 40]
image sewing-tent 1:1 w=470
[right]
table October | Pounds
- @q1 Blankets sold: // 1,000 × 3 | __@q1b=yellow 3,000__
- @q2 Blankets made: // 1,100 × 3 | ((@q2b 3,300))
--- @res
# It keeps __@ti2 some wool in reserve__, too
table 20% of next month's wool | At the start | At the end
- @r1 Blankets to make | @r1 October: 1,100 | @r2 November: 1,600
- @r3 Wool they take | @r3 3,300 | @r4 4,800
- (total) @r5 Pounds in reserve | @r5 ((@r5b 660)) | @r6 ((@r6b 960))
--- @bars
# The same two bars, __@ti3 in pounds__
stack @n max=4260 What October needs
- @n1 gray 3300 3,300 ;; For 1,100 blankets
- @n2 gray 960 960 ;; In reserve at the end
stack @h max=4260 Where it comes from
- @h1 gray 660 660 ;; On hand
- @h2 green 3600 __@h2b* 3,600__ ;; Pounds to buy
--- @six
# So what are __@ti4 the other 600 pounds__ for?
cards h=220 join=+
- @x1 ![tent-count] 300 pounds ;; For 100 blankets // made and not sold
- @x2 ![warehouse] 300 pounds ;; For a larger reserve: // 960, up from 660
```

Now the wool, and it's the same picture in pounds. [q1] The easy order used the blankets that Koala sells. 1,000 times 3 is [q1b] 3,000 pounds. But the weavers use wool for every blanket [ti1] that's made. [q2] That's 1,100 blankets, so it's [q2b] 3,300 pounds. [res] Koala also keeps [ti2] some wool in reserve. At the end of each month, it wants 20% of what the next month will use. [r1] Start with October. It makes 1,100 blankets, [r3] which take 3,300 pounds. [r5] 20% of that is [r5b] 660, so that's what was there on October 1. [r2] November makes 1,600 blankets, [r4] which take 4,800 pounds. [r6] So October has to end with [r6b] 960. That's why we needed November. [bars] Now draw the two bars again, [ti3] in pounds. [n] October needs [n1] 3,300 pounds for its blankets, [n2] and 960 to leave in reserve. That's 4,260. [h] [h1] It starts with 660, [h2] so it buys [h2b] 3,600 pounds. There's the purchase order. [six] So what are [ti4] the other 600 pounds for? [x1] 300 of them go into 100 blankets that are made, and not sold yet. [x2] And 300 go into a larger reserve of wool.

## Put dollars on it (cost)

```screen
# The purchase order: __@ti1 $28,800__
[left 52]
doc Purchase order ;; Koala Inc., October
- @a1 Wool | @a1 3,600 pounds
- @a2 Price | @a2 $8 a pound
- (hl@a3b) @a3 Total | @a3 $28,800
[right]
image delivery-truck 1:1 w=480
--- @lab
# You cannot keep __@ti2 hours__ on a shelf
[left 40]
image workshop 1:1 w=460
[right]
table Labor in October | 
- @b1 Blankets made | __@b1b* 1,100__
- @b2 Hours for each | 0.5
- @b3 Hours in all | 550
- @b4 Pay an hour | $20
- (total) @b5 Direct labor | ((@b5b $11,000))
text @b6 With the 1,000 sold: __@b6b=yellow $1,000 short__
--- @which
# Which number of blankets: __@ti3 made, or sold__?
buckets h=190
- @m ![conveyor] __@m1* 1,100 made__
  - @m2 Wool
  - @m3 Labor
  - @m4 Factory overhead
- @s ![store] __@s1* 1,000 sold__
  - @s2 Sales revenue
  - @s3 Commissions
```

Now put dollars on it. [a1] Koala orders 3,600 pounds, [a2] and wool costs $8 a pound. [a3] So [ti1] the order is for [a3b] $28,800. [lab] Labor is easier, because you can't keep [ti2] hours on a shelf. There's no ending stock to plan for. [b1] But which blankets do you use? The [b1b] 1,100 that Koala makes. [b2] Each one takes half an hour, [b3] so that's 550 hours. [b4] At $20 an hour, [b5] the labor costs [b5b] $11,000. [b6] If you used the 1,000 that it sells, you'd be [b6b] $1,000 short. [which] So every time, ask whether the line goes with what's [ti3] made, or with what's sold. [m] [m1] What you make decides [m2] the wool, [m3] the labor, [m4] and the factory's overhead. [s] [s1] What you sell decides [s2] the sales revenue, [s3] and selling costs such as commissions.

## Two parts of overhead (oh)

```screen
# Split the overhead into __@ti1* two parts__
[left 36]
image factory 1:1 w=460
[right]
table October's overhead | Cost
- @a __@a1* Variable__: 1,100 × $4 | ((@a2=black $4,400))
- @b __@b1* Fixed__: rent, and // the looms' depreciation | ((@b2=black 8,800))
- (total) @c Overhead | ((@c2 $13,200))
--- @why
# The split lets you __@ti2* restate the budget__
table Overhead | For 1,100 | For 1,200
- @d Variable, $4 each | @d $4,400 | @d2 ((@d3 $4,800))
- @e Fixed | @e 8,800 | @e2 __@e3 8,800__
- (total) @g In all | @g $13,200 | @g2 ((@g3 $13,600))
text @fx That is __@fx+0.2* a flexible budget__
```

Overhead has [ti1] two parts. [a] The [a1] variable part goes up with each blanket. At $4 a blanket, 1,100 blankets cost [a2] $4,400. [b] The [b1] fixed part doesn't change. That's the rent on the factory, and the depreciation on the looms, [b2] $8,800 a month. [c] So the overhead budget is [c2] $13,200. Why keep the two parts separate? [why] [d] [e] [g] Because then you can [ti2] restate the budget later. Say Koala ends up making 1,200 blankets. [d2] The variable part goes up to [d3] $4,800. [e2] The fixed part [e3] stays the same. [g2] So the budget for that many blankets is [g3] $13,600. That's [fx] a flexible budget, and it's what you compare the real costs with.

## What it does to profit (profit)

```screen
# What does __@ti1 one blanket__ cost to make?
stack max=46 Cost of one blanket: __@u4* $46__
- @u1 gray 24 $24 ;; Wool: 3 pounds × $8
- @u2 gray 10 $10 ;; Labor: 0.5 × $20
- @u3 gray 12 $12 ;; Overhead: $13,200 ÷ 1,100
--- @is
# The income statement counts __@ti2* what is sold__
statement Koala Inc. ;; Budgeted income statement ;; October | October
- @i1 Sales: 1,000 × $150 | $150,000
- @i2 Cost of goods sold: __@i2b 1,000__ × $46 | (46,000)
- (total) @i3 Gross profit | $104,000
- @i4 Selling and administrative | (54,000)
- (double) @i5 Operating income | $50,000
--- @ord
# The wool order is __@ti3=yellow not the expense__
cards h=230
- @o1 ![packages] $28,800 ordered ;; It goes in __@o1b the cash budget__
- @o2 ![store] $46,000 sold ;; It goes on __@o2b the income statement__
```

Now we can work out the profit. What does [ti1] one blanket cost to make? [u1] $24 of wool, [u2] $10 of labor, [u3] and $12 of overhead. That's $13,200, divided by the 1,100 blankets. [u4] So each one costs $46. We'll say that last month's did, too. [is] The budgeted income statement counts [ti2] what's sold. [i1] 1,000 blankets at $150 each bring in $150,000. [i2] The cost of goods sold is for the same [i2b] 1,000 blankets, $46,000. [i3] That leaves a gross profit of $104,000. [i4] Selling and administrative costs are $54,000, [i5] so the operating income is $50,000. [ord] Notice what isn't there. [ti3] The wool order isn't the expense. [o1] The $28,800 is money that Koala will pay, so it goes in [o1b] the cash budget. [o2] The $46,000 is the cost of the blankets it sold, and that goes on [o2b] the income statement.

## What if November changes? (ripple)

```screen
# The sales team __@ti1 raises November's forecast__
[left 38]
image phonecall 1:1 w=450
[right]
table Blankets to sell | Before | Now
- @a October | 1,000 | __@a2 1,000__
- @b November | 1,500 | ((@b2 1,650))
text @c Does __@c2 October's order__ change?
--- @blk
# First, __@ti2 the blankets to make__
table Blankets | October | November
- @d Sales | @d 1,000 | @h 1,650
- @e Plus the ending stock | @e ((@e2 330)) | @i 400
- @f Less the beginning stock | @f (200) | @j (330)
- (total) @g To make | @g ((@g2 1,130)) | @k ((@k2 1,720))
--- @lbs
# Then, __@ti3 the wool to buy__
table October's wool | Pounds
- @l For its blankets: 1,130 × 3 | 3,390
- @m Plus the ending reserve: // 20% × 1,720 × 3 | 1,032
- @n Less the beginning reserve | (660)
- (total) @o To buy | ((@o2 3,762))
--- @one
# November's sales move __@ti4* October's order__
[left 38]
image review-talk 4:3 w=500
[right]
big @q1 From 3,600 to 3,762 pounds: __@q2 162 more__
text @q3 So everybody works from // __@q4* the same forecast__
```

Here's what makes this hard to do in your head. The sales team calls, and it [ti1] raises the forecast. [a] October's sales [a2] haven't changed. [b] But for November, it now expects [b2] 1,650 blankets, which is 10% more. [c] Does [c2] October's wool order change? [blk] As before, start with [ti2] the blankets. [d] October still sells 1,000. [e] But it has to leave 20% of 1,650 on the shelf, and that's [e2] 330. [f] It starts with the same 200, [g] so it makes [g2] 1,130. That's 30 more. [h] November sells 1,650, [i] still ends with 400, [j] and starts with the 330. [k] So it makes [k2] 1,720. [lbs] Then do the same for [ti3] the wool. [l] October's blankets take 3,390 pounds. [m] The reserve is 20% of what November will use, so that's 1,032. [n] The wool that's already there is still 660. [o] So Koala buys [o2] 3,762 pounds. [one] [q1] So the order goes up by [q2] 162 pounds. That's [ti4] October's order, and it moved because of November's sales. [q3] So this is what a budget is for. It gets the sales team, the weavers, and the person who buys the wool working from [q4] the same forecast.

## When sales go down (socks)

```screen
# Koala Inc. makes __@ti1 wool socks__, too
[left 38]
image odd-socks 1:1 w=440
[right]
table The plan | Pairs
- @a January sales | ((@a2 2,000))
- @b February sales | ((@b2 1,600))
- @c Ending stock | __@c2 25%__ of next month
--- @go
# It makes __@ti2 fewer than it sells__
table January | Pairs
- @g1 Sales | 2,000
- @g2 Plus the ending stock: 25% × 1,600 | ((@g2b=black 400))
- @g3 Less the beginning stock: 25% × 2,000 | ((@g3b=black (500)))
- (total) @g4 To make | ((@g4b 1,900))
--- @chk
# A quick way to __@ti3 check your answer__
buckets h=200
- @k1 ![coins] Sales go up
  - @k2 Make __@k2b* more than you sell__
- @k3 ![coins-down] Sales go down
  - @k4 Make __@k4b* less than you sell__
```

Sales don't always go up. Koala makes [ti1] wool socks, too. [a] It plans to sell [a2] 2,000 pairs in January, [b] and only [b2] 1,600 in February. [c] For socks, it ends each month with [c2] 25% of the next month's sales. So how many pairs does it make in January? [go] [g1] It sells 2,000. [g2] It has to end with 25% of February's 1,600, which is [g2b] 400. [g3] And it started with 25% of January's 2,000, which is [g3b] 500. [g4] So it makes [g4b] 1,900. That's [ti2] fewer than it sells, because the shelf can be a little emptier than before. [chk] That gives you a quick way to [ti3] check your answer. [k1] When sales are going up, [k2] you make [k2b] more than you sell. [k3] When they're going down, [k4] you make [k4b] less.

## The whole thing on one screen (recap)

```screen
# From __@ti1 a forecast__ to an order
recap
- @r1 :trending-up: Sales | @r1b Every budget __@r1c* starts here__
- @r2 :factory: Units to make | @r2b Sales, __@r2c* plus ending, less beginning__
- @r3 :package: Materials to buy | @r3b __@r3c* The same steps__, in pounds
- @r4 :users: Labor and overhead | @r4b They go with __@r4c* what is made__
- @r5 :receipt: Cost of goods sold | @r5b It goes with __@r5c* what is sold__
```

So here's the way from [ti1] a forecast to an order. [r1] Sales come first, [r1b] and every budget [r1c] starts there. [r2] For the units to make, [r2b] take the sales, [r2c] add the ending stock, and subtract the beginning stock. [r3] For the materials to buy, [r3b] take [r3c] the same steps again, in pounds. [r4] Labor and overhead [r4b] go with [r4c] what's made. [r5] And the cost of goods sold [r5b] goes with [r5c] what's sold.

## Where to go next (outro)

[links] So for any budget like this, draw the two bars. What do you need, and where does it come from? [next] In the next video, we'll turn these plans into cash, month by month. We'll look at a company whose sales are growing fast, and it needs a loan because of it.
