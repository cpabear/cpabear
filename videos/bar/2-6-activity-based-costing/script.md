---
number: 2.6
title: Activity-based costing: // the product that was // losing money
subtitle: One rate for everything can hide a loss
bear: bicycle
voice: Brendon
spoken: shine
---

## The star of the lineup (hook)

```screen
# Activity-based costing asks __@ti1* what the overhead was for__
cards h=250
- @a ![machine-setup] Setting up
- @b ![forklift] Moving
- @c ![bike-design] Designing
text @q Which __@q2 product__ was it for?
--- @two
# Which bike should __@ti2 Panda Industries__ push?
[left 38]
image bike-line 1:1 w=450
[right]
table For one bike | City | Racing
- @p Price | __@p1 $200__ | __@p2 $400__
- @m Materials and labor | __@m1 (130)__ | __@m2 (250)__
- @o Overhead | __@o1 (60)__ | __@o2 (60)__
- (total) @r Profit | ((@r1=black $10)) | ((@r2=black $90))
--- @win
# The Racing bike __@ti3 looks like the winner__
[left 38]
image race-winner 1:1 w=450
[right]
list plain
- @w1 But __@w1b that $60__ is not true for either bike
- @w2 Panda Industries is __@w2b=yellow losing money on every racing bike__
```

A factory's overhead pays people to do things. [a] They set up machines. [b] They move materials. [c] They change a design. Activity-based costing, or A-B-C, asks [ti1] what the overhead was for. [q] When somebody set up a machine, which [q2] product was it for? A small question like that can turn your best product into your worst one. [two] [ti2] Panda Industries makes two bikes. [p] The City bike sells for [p1] $200, and the Racing bike for [p2] $400. [m] Take off the materials and the labor. That's [m1] $130, and [m2] $250. [o] Then take off the overhead, which is [o1] $60 [o2] for each one. [r] The City bike makes [r1] $10. The Racing bike makes [r2] $90. [win] So the Racing bike [ti3] looks like the winner, and every salesperson wants to sell more of them. [w1] But [w1b] that $60 isn't true for either bike. [w2] Panda is really [w2b] losing money on every racing bike that goes out the door. [title] In this video, we'll see [rate] where the $60 came from, and [setup] what one setup costs. We'll [pools] sort the overhead by activity, [used] see which bike used it, and [reveal] watch that $90 disappear. Then we'll look at [levels] the four levels of cost, and at [care] what to ask before you drop a product.

## One rate for everything (rate)

```screen
# Where did the $60 come from? __@ti1 One rate__
[left 44]
table In one year | How many
- @b1 City bikes | __@b1b 9,000__
- @b2 Racing bikes | __@b2b 1,000__
- (total) @b3 Labor hours, __@b3c one for each bike__ | __@b3b 10,000__
[right]
eq @e1 $600,000 of overhead
eq @e2 ÷ 10,000 labor hours
eq @e3 = ((@e3b **$60 an hour**))
--- @shr
# So the City bikes got __@ti2 90% of the overhead__
stack @s1 max=600 Overhead by labor hours: $600,000
- @s1 gray 540 __@s1b $540,000__ ;; City bikes
- @s2 green 60 __@s2b $60,000__ ;; Racing
text @s3 But does __@s3b=yellow an hour of labor__ cause every dollar?
```

Where did the $60 come from? [ti1] From one rate for everything. [b1] Panda makes [b1b] 9,000 City bikes in a year, [b2] and [b2b] 1,000 Racing bikes. [b3] Each one takes [b3c] an hour of labor, so that's [b3b] 10,000 hours. [e1] It has $600,000 of overhead. [e2] Divide that by the 10,000 hours, [e3] and it's [e3b] $60 an hour. We built a rate like that in the job costing video. [shr] So the City bikes got [ti2] 90% of the overhead, because they had 90% of the hours. [s1] That's [s1b] $540,000. [s2] The Racing bikes got [s2b] $60,000. But this takes something for granted. [s3] It says that [s3b] an hour of labor is what causes every dollar. Is it?

## One setup (setup)

```screen
# Before each run, somebody __@ti1 sets up the machines__
[left 38]
image machine-setup 1:1 w=450
[right]
list plain
- @a One setup costs __@a2* $2,000__
- @b Then the run can have __@b2 one bike, or 450__
- @c The setup costs __@c2 the same__
--- @run
# The same setup, and __@ti2 very different runs__
svg h=430
<g data-at="r1" data-fx="fade"><text x="0" y="40" font-weight="500" hl="r1b">City bike</text><text x="0" y="86" class="ax">One setup</text></g>
<g data-at="r2" data-fx="fade"><bar x="380" y="6" width="1130" class="gray" /><text x="380" y="130" hl="r2b">450 bikes</text></g>
<g data-at="r3" data-fx="fade"><text x="1510" y="130" text-anchor="end" font-weight="500" ring="r3b">About $4 a bike</text></g>
<g data-at="q1" data-fx="fade"><text x="0" y="284" font-weight="500" hl="q1b">Racing bike</text><text x="0" y="330" class="ax">One setup</text></g>
<g data-at="q2" data-fx="fade"><bar x="380" y="250" width="43" lines="3" class="green" /><text x="380" y="374" hl="q2b">About 17 bikes</text></g>
<g data-at="q3" data-fx="fade"><text x="1510" y="374" text-anchor="end" font-weight="500" ring="q3b">About $120 a bike</text></g>
--- @so
# One activity already costs __@ti3 more than $60__
table For one Racing bike | Overhead
- (v) @x1 What its setups cost | __@x1b About $120__
- (x) @x2 What Panda Industries charged it __@x2b=yellow for everything__ | __@x2c $60__
text @x3 The hour is not __@x3b what causes the cost__
```

Let's look at one piece of it. Before each run, somebody has to [ti1] set up the machines. [a] That costs [a2] $2,000. [b] And it doesn't matter if the run has [b2] one bike, or 450 of them. [c] The setup costs [c2] the same. [run] So look at [ti2] the runs. [r1] The [r1b] City bike is made in long ones. One setup, [r2] and then [r2b] 450 bikes. [r3] That's [r3b] about $4 a bike. [q1] The [q1b] Racing bike is made a few at a time. It needs the same setup, [q2] and then there are only [q2b] about 17 bikes. [q3] So each of those costs [q3b] about $120 to set up. [so] And that's only [ti3] one activity. [x1] The setups alone cost [x1b] $120 a bike, [x2] and Panda was charging it, [x2b] for everything, [x2c] $60. An hour of labor can't tell you that, [x3] because the hour isn't [x3b] what causes the cost.

## Follow the activity (pools)

```screen
# Two words to know: __@ti1 pool and driver__
buckets h=240
- @a ![three-folders] __@a2* Cost pool__ ;; All the cost of one activity
- @b ![coins] __@b2* Cost driver__ ;; What makes that cost go up
--- @srt
# First, __@ti2 sort the $600,000__ by activity
table Cost pool | Cost | Cost driver
- @p1 Machining | __@p1b $200,000__ | __@p1c Machine hours__
- @p2 Setups | __@p2b 160,000__ | __@p2c Number of setups__
- @p3 Moving materials | __@p3b 120,000__ | __@p3c Number of moves__
- @p4 Design | __@p4b 120,000__ | __@p4c Number of changes__
- (total) @p5 Total | __@p5b $600,000__ |
--- @rts
# Then, find __@ti3 a rate for each pool__
table Cost pool | Cost ÷ driver | Rate
- @q1 Machining | __@q1b $200,000 ÷ 10,000 hours__ | __@q1c $20__
- @q2 Setups | __@q2b $160,000 ÷ 80 setups__ | __@q2c $2,000__
- @q3 Moving materials | __@q3b $120,000 ÷ 1,200 moves__ | __@q3c $100__
- @q4 Design | __@q4b $120,000 ÷ 60 changes__ | __@q4c $2,000__
```

So let's do it the other way. You need [ti1] two words. [a] A [a2] cost pool is all of the cost of one activity. [b] And a [b2] cost driver is what makes that cost go up. [srt] First, [ti2] sort the $600,000 by activity. [p1] Machining cost [p1b] $200,000, and [p1c] machine hours drive it. [p2] Setups cost [p2b] $160,000, and the driver is [p2c] the number of setups. [p3] Moving materials cost [p3b] $120,000, [p3c] and each move adds to it. [p4] And the design work cost [p4b] $120,000, [p4c] every time something changes. [p5] It's the same [p5b] $600,000. We've only sorted it. [rts] Then divide, to find [ti3] a rate for each pool. [q1] [q1b] There were 10,000 machine hours, so that's [q1c] $20 an hour. [q2] [q2b] There were 80 setups, [q2c] at $2,000 each. [q3] [q3b] 1,200 moves, [q3c] at $100. [q4] [q4b] And 60 design changes, [q4c] at $2,000.

## Which bike used it? (used)

```screen
# The Racing bike's __@ti1 share of each driver__
svg h=520
<g data-at="s0"><text x="0" y="50" font-weight="500" hl="s0b">Labor hours</text></g><bar x="400" y="0" width="82" height="68" class="green" data-at="s0+0.4" /><bar x="498" y="0" width="802" height="68" class="gray" data-at="s0" />
<text data-at="s0+0.4" x="1480" y="50" text-anchor="end" font-weight="500" hl="s0p">10%</text>
<g data-at="s1"><text x="0" y="158" font-weight="500" hl="s1b">Machine hours</text></g><bar x="400" y="108" width="82" height="68" class="green" data-at="s1+0.4" /><bar x="498" y="108" width="802" height="68" class="gray" data-at="s1" />
<text data-at="s1+0.4" x="1480" y="158" text-anchor="end" font-weight="500" hl="s1p">10%</text>
<g data-at="s2"><text x="0" y="266" font-weight="500" hl="s2b">Setups</text></g><bar x="400" y="216" width="667" height="68" class="green" data-at="s2+0.4" /><bar x="1083" y="216" width="217" height="68" class="gray" data-at="s2" />
<text data-at="s2+0.4" x="1480" y="266" text-anchor="end" font-weight="500" ring="s2p">75%</text>
<g data-at="s3"><text x="0" y="374" font-weight="500" hl="s3b">Moves</text></g><bar x="400" y="324" width="217" height="68" class="green" data-at="s3+0.4" /><bar x="633" y="324" width="667" height="68" class="gray" data-at="s3" />
<text data-at="s3+0.4" x="1480" y="374" text-anchor="end" font-weight="500" hl="s3p">25%</text>
<g data-at="s4"><text x="0" y="482" font-weight="500" hl="s4b">Design changes</text></g><bar x="400" y="432" width="514" height="68" class="green" data-at="s4+0.4" /><bar x="930" y="432" width="370" height="68" class="gray" data-at="s4" />
<text data-at="s4+0.4" x="1480" y="482" text-anchor="end" font-weight="500" hl="s4p">58%</text>
--- @why
# Why so much? __@ti4 The Racing bike is made in small batches__
buckets h=230
- @w1 ![bike-packer] __@w1b A few at a time__ ;; 1,000 bikes
  - @w2 But __@w2b 60 of the 80 setups__
- @w3 ![race-winner] __@w3b Racers want something new__ ;; Every year
  - @w4 So __@w4b 35 of the 60 design changes__
--- @mul
# __@ti2 Rate × what it used__: the 1,000 Racing bikes
table Cost pool | Rate × used | Overhead
- @t1 Machining | __@t1b $20 × 1,000 hours__ | __@t1c $20,000__
- @t2 Setups | __@t2b $2,000 × 60__ | __@t2c 120,000__
- @t3 Moving materials | __@t3b $100 × 300__ | __@t3c 30,000__
- @t4 Design | __@t4b $2,000 × 35__ | __@t4c 70,000__
- (total) @t5 Total | | ((@t5b $240,000))
--- @cmp
# So __@ti3* $180,000__ moves to the Racing bikes
stack @u1 max=600 By labor hours
- @u1 gray 540 __@u1b $540,000__ ;; City bikes
- @u2 green 60 __@u2b $60,000__ ;; Racing
stack @u3 max=600 By activity
- @u4 gray 360 __@u4b $360,000__ ;; City bikes: __@u4c $40 each__
- @u3 green 240 __@u3b $240,000__ ;; Racing: __@u3c $240 each__
```

Now, how much of each activity did the Racing bike use? [ti1] Look at its share. [s0] It has [s0b] [s0p] 10% of the labor hours, so that's the share of overhead it was getting. [s1] It has [s1b] [s1p] 10% of the machine hours, too, so that part was fine. [s2] But look at [s2b] the setups. It has [s2p] 75% of them. [s3] It has [s3b] [s3p] 25% of the moves, [s4] and [s4b] [s4p] 58% of the design changes. [why] Why is it so much? Because [ti4] the Racing bike is made in small batches. [w1] There are only 1,000 of them, made [w1b] a few at a time, [w2] but they took [w2b] 60 of the 80 setups. [w3] And racers always [w3b] want something new, [w4] so they took [w4b] 35 of the 60 design changes. [mul] So [ti2] multiply each rate by what the Racing bikes used. [t1] For the machines, it's [t1b] $20, times 1,000 hours. That's [t1c] $20,000. [t2] For the setups, it's [t2b] $2,000, times 60, [t2c] or $120,000. [t3] For the moves, [t3b] $100, times 300, [t3c] is $30,000. [t4] And for design, [t4b] $2,000, times 35, [t4c] is $70,000. [t5] The total is [t5b] $240,000. [cmp] Put the two side by side. [u1] With one rate, the City bikes had [u1b] $540,000, [u2] and the Racing bikes had [u2b] $60,000. [u3] Now the Racing bikes have [u3b] $240,000. That's [u3c] $240 for each one. [u4] And the other [u4b] $360,000 belongs to the City bikes. Over 9,000 of them, it's [u4c] $40 each. So [ti3] $180,000 of overhead was on the wrong bike.

## The profit disappears (reveal)

```screen
# __@ti1=yellow The $90 profit is a $90 loss__
[left 38]
image bike-lift 1:1 w=430
[right]
table For one bike | City | Racing
- @p Price | __@p1 $200__ | __@p2 $400__
- @m Materials and labor | __@m1 (130)__ | __@m2 (250)__
- @o Overhead by activity | __@o1 (40)__ | __@o2 (240)__
- (total) @r Profit, or (loss) | ((@r1 $30)) | ((@r2=black (90)))
--- @sum
# The company's profit is __@ti2 the same either way__
table For all of the bikes | One rate | By activity
- @x1 9,000 City bikes | __@x1a $90,000__ | __@x1b $270,000__
- @x2 1,000 Racing bikes | __@x2a 90,000__ | __@x2b (90,000)__
- (total) @x3 Total profit | __@x3a $180,000__ | __@x3b $180,000__
text @x4 No new money: we found out __@x4b* who was making it__
--- @who
# What __@ti3 one rate__ usually gets wrong
[left 40]
image custom-vs-standard 1:1 w=520
[right]
list plain
- @y1 High volume is charged __@y1b* too much__
- @y2 Small batches are charged __@y2b* too little__
- @y3 So a company __@y3b=yellow loses its simple orders__
- @y4 And it __@y4b=yellow wins the special ones__ nobody else wants
```

So let's do the profit again. [p] The prices haven't changed. [p1] $200, [p2] and $400. [m] Neither have the materials and labor. [m1] [m2] But now the overhead is [o] [o1] $40 for the City bike, and [o2] $240 for the Racing bike. [r] The City bike makes [r1] $30, which is three times what Panda thought. And the Racing bike? It [r2] loses $90. [ti1] The $90 profit is a $90 loss. [sum] What about the whole company? [x1] The City bikes went from [x1a] $90,000 of profit [x1b] to $270,000. [x2] The Racing bikes went from [x2a] $90,000 [x2b] to a loss of $90,000. [x3] The total is [ti2] the same, [x3a] [x3b] $180,000. [x4] We didn't find any new money. We found out [x4b] who was making it. [who] And that's how [ti3] one rate usually goes wrong. [y1] The product with high volume is charged [y1b] too much. [y2] The one made in small batches is charged [y2b] too little. [y3] So a company that doesn't know this [y3b] loses its simple orders to cheaper competitors, [y4] and it [y4b] wins all the special ones that nobody else wants.

## Four levels of cost (levels)

```screen
# What would make the cost go up? __@ti1 One more...__
cards h=230
- @a ![bike-lift] __@a2 Bike__ ;; __@a3* Unit-level__
- @b ![bike-packer] __@b2 Batch__ ;; __@b3* Batch-level__
- @c ![bike-design] __@c2 Product__ ;; __@c3* Product-sustaining__
- @d ![factory] __@d2 Factory__ ;; __@d3* Facility-level__
--- @exs
# Now __@ti2 sort some costs__
table The cost | It comes with each... | Level
- @x1 Power for the machines | __@x1b Bike__ | __@x1c Unit__
- @x2 A setup | __@x2b Batch, of 17 or 450__ | __@x2c Batch__
- @x3 A new design | __@x3b Product__ | __@x3c Product-sustaining__
- @x4 The plant manager's pay | __@x4b Factory__ | __@x4c Facility__
--- @fac
# Facility-level costs have __@ti3 no good driver__
[left 38]
image factory 1:1 w=450
[right]
list plain
- @f1 Nothing that one bike does __@f1b changes the manager's pay__
- @f2 So many companies __@f2b* leave it out of the products__
```

The exam also asks what kind of cost something is, and there are four levels. Ask what would make the cost go up. [ti1] One more of what? [a] If it's one more [a2] bike, the cost is [a3] unit-level. [b] If it's one more [b2] batch, it's [b3] batch-level. [c] If it's one more kind of [c2] product, it's [c3] product-sustaining. [d] And if it's there for [d2] the whole factory, it's [d3] facility-level. [exs] So [ti2] let's sort some. [x1] Power for the machines goes up with [x1b] every bike. [x1c] That's unit-level. [x2] A setup comes with [x2b] every batch, if it's 17 bikes or 450. [x2c] That's batch-level. [x3] A new design is for [x3b] the product, however many you sell, [x3c] so it's product-sustaining. [x4] And the plant manager is there for [x4b] the whole factory. [x4c] That's facility-level. [fac] That last one is a problem, because there's [ti3] no good driver for it. [f1] Nothing that one bike does [f1b] changes the manager's pay. [f2] So many companies [f2b] leave it out, and don't charge it to the products at all.

## Before you drop a product (care)

```screen
# A loss is __@ti1 a question, not an order__
[left 38]
image pruning-the-losers 1:1 w=450
[right]
list plain
- @c1 __@c1b Raise the price__, or charge for each setup
- @c2 __@c2b Run bigger batches__, with fewer setups
- @c3 Drop it only if __@c3b* the cost would go away too__
- (x@c4) @c4 A setup crew __@c4b=yellow on a salary__ still gets paid
--- @cus
# It works for __@ti2 customers__, too
table Two stores that buy from Polar Inc. | Northway | Southway
- @n2 Orders in a year | __@n2a 50__ | __@n2b 400__
- @n1 Gross margin | __@n1a $150,000__ | __@n1b $150,000__
- @n3 Orders, deliveries, and calls | __@n3a (11,000)__ | __@n3b (75,000)__
- (total) @n4 Profit | ((@n4a $139,000)) | ((@n4b=black $75,000))
--- @wor
# Is activity-based costing __@ti3 worth the work__?
table The company | Worth it?
- (v) @v1 Its overhead is __@v1b large__ | @v1c Yes
- (v) @v2 Its products are __@v2b very different__ | @v2c Yes
- (x) @v3 It makes __@v3b=yellow only one product__ | @v3c No
```

So should Panda stop making the Racing bike? Not yet. A loss is [ti1] a question, not an order. [c1] Panda could [c1b] raise the price. [c2] It could [c2b] make the bikes in bigger batches, so that it needs fewer setups. [c3] And before it drops anything, it has to ask if [c3b] the cost would go away, too. [c4] If the setup crew is [c4b] on a salary, they'll still be paid next month. [cus] The same idea works for [ti2] customers. Polar Inc. sells ice cream to two store chains. [n2] Northway sends [n2a] 50 big orders a year, and Southway sends [n2b] 400 small ones. [n1] They look the same, because each one brings in [n1a] $150,000 [n1b] of gross margin. [n3] The orders, the deliveries, and the calls cost [n3a] $11,000 for Northway, [n3b] and $75,000 for Southway. [n4] So Northway is really worth [n4a] $139,000, and Southway [n4b] only $75,000. [wor] All of this takes a lot of work, so [ti3] is it worth it? [v1] Yes, when the overhead is [v1b] large, [v1c] [v2] and the products are [v2b] very different. [v2c] [v3] If a company makes [v3b] only one product, [v3c] no. It won't tell you anything new.

## How it works (recap)

```screen
# From __@ti1 one rate__ to many
recap
- @r1 :layers: Sort the overhead | @r1b One pool for __@r1c* each activity__
- @r2 :gauge: Pick a driver | @r2b __@r2c* What makes the cost go up__
- @r3 :divide: Find each rate | @r3b Pool ÷ __@r3c* total driver__
- @r4 :receipt: Charge the product | @r4b Rate × __@r4c* what it used__
- @r5 :package: Small batches | @r5b Often cost __@r5c* more than they show__
```

Here's the whole method, from [ti1] one rate to many. [r1] Sort the overhead, [r1b] with a pool for [r1c] each activity. [r2] Pick a driver, [r2b] which is [r2c] what makes that cost go up. [r3] Find each rate. [r3b] That's the pool, divided by [r3c] the total of its driver. [r4] Then charge each product, [r4b] and multiply the rate by [r4c] what it really used. [r5] And when you're done, small batches [r5b] will often cost [r5c] more than anybody thought.

## Where to go next (outro)

[links] So before you call a product your best one, ask who's been paying for its setups. [next] In the next video, a company sells the same number of sleds as last year, at the same price, and its profit goes up by $40,000. We'll find out where it came from.
