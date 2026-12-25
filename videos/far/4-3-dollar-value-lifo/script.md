---
number: 4.3
title: Dollar-value LIFO
subtitle: Layers of dollars, not layers of lamps
bear: birthday-cake
---

## Up by $85,000 (hook)

```screen
# Polar's inventory went up by $85,000
stack max=385000 January 1, Year 1
- @a gray 300000 $300,000
stack max=385000 December 31, Year 1
- @b gray 300000 $300,000
- @b+0.6 (hatch) 85000 $85,000
eq @q1 More goods, | @q2 or the same goods at higher prices?
```

[a] Polar Co. starts the year with $300,000 of inventory. [b] On December 31, it counts everything again, at that day's prices, and gets $385,000. That's $85,000 more. [q1] So does Polar have more goods than it did a year ago? [q2] Or does it have the same goods, and they just cost more? It turns out to be some of each. And under LIFO, you have to know how much of each, because only more goods can make a new layer. [title] In this video, you'll learn to pull the two apart in three steps, and you'll see what happens to the layers when inventory shrinks.

## How layers work (layers)

```screen
# Under LIFO, old costs stay at the bottom
[left 50]
svg h=320
<g data-at="y2" data-fx="fade"><text class="ax" x="0" y="63">Year 2</text><rect x="170.0" y="0" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="221" y="63" text-anchor="middle">$15</text></g>
<g data-at="y1" data-fx="fade"><text class="ax" x="0" y="173">Year 1</text><rect x="170.0" y="110" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="221" y="173" text-anchor="middle">$12</text><rect x="281.6" y="110" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="332" y="173" text-anchor="middle">$12</text><rect x="393.2" y="110" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="444" y="173" text-anchor="middle">$12</text></g>
<g data-at="base" data-fx="fade"><text class="ax" x="0" y="283">Base</text><rect x="170.0" y="220" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="221" y="283" text-anchor="middle">$10</text><rect x="281.6" y="220" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="332" y="283" text-anchor="middle">$10</text><rect x="393.2" y="220" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="444" y="283" text-anchor="middle">$10</text><rect x="504.8" y="220" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="556" y="283" text-anchor="middle">$10</text><rect x="616.4" y="220" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="667" y="283" text-anchor="middle">$10</text></g>
[right]
list
- @add Buys more than it sells ;; A new layer, at that year's cost
- @dip Sells more than it buys ;; Old layers go, from the top down
small @base Each block is 100 lamps
--- @liq
# Selling old layers makes profit look better
[left 50]
svg h=320
<g><text class="ax" x="0" y="63">Year 2</text><rect x="170.0" y="0" width="101.6" height="100" rx="8" style="fill:var(--track)" /><rect x="170.0" y="0" width="101.6" height="100" rx="8" style="fill:white" data-at="l1" data-fx="fade" data-hide="" /><rect x="171.5" y="1.5" width="98.6" height="97" rx="7" style="fill:none;stroke:var(--quiet)" stroke-width="3" stroke-dasharray="12 9" data-at="l1" data-fx="fade" data-hide="" /><text x="221" y="63" text-anchor="middle">$15</text></g>
<g><text class="ax" x="0" y="173">Year 1</text><rect x="170.0" y="110" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="221" y="173" text-anchor="middle">$12</text><rect x="281.6" y="110" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="332" y="173" text-anchor="middle">$12</text><rect x="393.2" y="110" width="101.6" height="100" rx="8" style="fill:var(--track)" /><rect x="393.2" y="110" width="101.6" height="100" rx="8" style="fill:white" data-at="l2" data-fx="fade" data-hide="" /><rect x="394.7" y="111.5" width="98.6" height="97" rx="7" style="fill:none;stroke:var(--quiet)" stroke-width="3" stroke-dasharray="12 9" data-at="l2" data-fx="fade" data-hide="" /><text x="444" y="173" text-anchor="middle">$12</text></g>
<g><text class="ax" x="0" y="283">Base</text><rect x="170.0" y="220" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="221" y="283" text-anchor="middle">$10</text><rect x="281.6" y="220" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="332" y="283" text-anchor="middle">$10</text><rect x="393.2" y="220" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="444" y="283" text-anchor="middle">$10</text><rect x="504.8" y="220" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="556" y="283" text-anchor="middle">$10</text><rect x="616.4" y="220" width="101.6" height="100" rx="8" style="fill:var(--track)" /><text x="667" y="283" text-anchor="middle">$10</text></g>
[right]
table The last 200 lamps | Cost
- @l1 100 at $15 | $1,500
- @l2 100 at $12 | 1,200
- @l3 (total) Cost of goods sold | $2,700
- @l4 At today's $20 | $4,000
- @l5 (hl@l5) Profit looks better by | $1,300
```

Let's start small, with one kind of lamp. [base] Polar begins with 500 lamps that cost $10 each. That's the base layer. [add] In Year 1, it buys more lamps than it sells. Under LIFO, the extra ones become a new layer, [y1] 300 lamps at that year's cost, $12. [y2] It happens again in Year 2, with 100 more at $15. Nothing disturbs the layers underneath, so those $10 lamps can sit on the balance sheet for years. [dip] But when Polar sells more than it buys, it has to dig into the old layers, and it starts at the top. [liq] Say that in Year 3, it sells 200 more lamps than it buys. [l1] The first 100 come from the Year 2 layer, at $15. [l2] The next 100 come from the Year 1 layer, at $12. [l3] So those 200 lamps put only $2,700 into cost of goods sold. [l4] At today's cost of $20, they would have put in $4,000. That's a LIFO liquidation. Old, low costs flow into cost of goods sold, [l5] and profit looks $1,300 better, even though nothing about the business got better.

## Step 1: take the prices out (divide)

```screen
# Step 1: take the price increase out
text @idx The price index was **1.00** in the base year, and it is **1.10** now
eq @e1 $385,000 ÷ 1.10 | @e2 **= $350,000** in base-year prices
stack max=385000 Polar's inventory at December 31, Year 1
- @e2 gray 350000 $350,000 ;; The goods
- @e3 (hatch) 35000 $35,000 ;; Only prices
```

That's fine for one lamp. But Polar sells thousands of products, and it can't keep layers for every one of them. So most LIFO companies measure their layers in dollars instead. That's dollar-value LIFO, and it runs on a price index. [idx] The index is 1.00 in the base year, when Polar started using the method. By the end of Year 1, it's 1.10, because prices are up 10%. [e1] So here's step one. Take Polar's $385,000 at year-end prices, and divide it by 1.10. [e2] You get $350,000. That's what the same goods would have cost in the base year. [e3] The other $35,000 isn't goods at all. It's only prices.

## Steps 2 and 3: find the layer, and price it (price)

```screen
# Step 2: compare it with last year
stack max=350000 Polar's inventory, in base-year prices
- @d1 gray 300000 $300,000 ;; What it started with
- @d2 green 50000 $50,000 ;; New layer
eq @d1 $350,000 - $300,000 | @d2 **= $50,000** of new goods
--- @three
# Step 3: price each layer at its own index
table Layer | Base-year prices | Index | Dollar-value LIFO
- @t1 Base | $300,000 | 1.00 | $300,000
- @t2 Year 1 | 50,000 | @t2b 1.10 | @t2c 55,000
- @t3 (total) Total | $350,000 | | $355,000
note @why Divide everything, and multiply only the new layer ;; The base layer was never bought at Year 1 prices.
```

Step two. [d1] Polar started with $300,000, and that was already in base-year prices. So now you're comparing like with like. $350,000 less $300,000 [d2] is $50,000. Those are goods that Polar didn't have a year ago, and they're the new layer. [three] Step three is to price each layer. [t1] The base layer stays at 1.00, so it's still $300,000. [t2] The new layer was added in Year 1, [t2b] so it gets the Year 1 index. [t2c] $50,000 times 1.10 is $55,000. [t3] Add them up, and Polar's inventory is $355,000. Now, you might be wondering why you'd divide by 1.10, only to multiply by 1.10 again. [why] Look at what you multiply. You divide the whole inventory, to find out how much of it is new. Then you multiply only the new part, because that's the only part that Polar bought at Year 1 prices.

## Another year, another layer (grow)

```screen
# Year 2: more goods, so a third layer
eq @g1 $456,000 ÷ 1.20 | @g2 = $380,000, | @g3 up **$30,000** from last year
[left 46]
svg h=320
<g data-at="new" data-fx="fade"><text class="ax" x="0" y="63">Year 2</text><rect x="170.0" y="0" width="54.8" height="100" rx="8" style="fill:var(--tint)" /><text x="246.8" y="63.0" text-anchor="start" font-weight="600">$30,000</text></g>
<g><text class="ax" x="0" y="173">Year 1</text><rect x="170.0" y="110" width="91.3" height="100" rx="8" style="fill:var(--track)" /><text x="283.3333333333333" y="173.0" text-anchor="start" font-weight="600">$50,000</text></g>
<g><text class="ax" x="0" y="283">Base</text><rect x="170.0" y="220" width="548.0" height="100" rx="8" style="fill:var(--track)" /><text x="444.0" y="283.0" text-anchor="middle" font-weight="600">$300,000</text></g>
[right]
table tight Layer | Index | LIFO
- @h1 Year 2 | 1.20 | $36,000
- @h2 Year 1 | 1.10 | 55,000
- @h2+0.4 Base | 1.00 | 300,000
- @h3 (total) Total | | $391,000
```

Same steps for Year 2. [g1] At year-end prices, inventory is $456,000, and the index is up to 1.20. Divide. [g2] That's $380,000 in base-year prices. [g3] Last year it was $350,000, so Polar has $30,000 more goods. [new] That makes a third layer. [h1] Price it at the Year 2 index: $30,000 times 1.20 is $36,000. [h2] The other two layers don't change. The Year 1 layer keeps its 1.10 forever, and the base keeps its 1.00. [h3] The total is $391,000.

## When inventory shrinks (shrink)

```screen
# Year 3: it looks like more, and it is less
stack max=459000 At year-end prices
- @s1 gray 459000 $459,000 ;; Up from $456,000
stack max=459000 In base-year prices, ÷ 1.35
- @s2 gray 340000 $340,000 ;; Down from $380,000
- @s3 (hatch) 40000 $40,000 ;; Gone
--- @peel
# Peel the newest layer first
[left 46]
svg h=320
<g><text class="ax" x="0" y="63">Year 2</text><rect x="170.0" y="0" width="54.8" height="100" rx="8" style="fill:var(--track)" /><rect x="170.0" y="0" width="54.8" height="100" rx="8" style="fill:white" data-at="p2" data-fx="fade" data-hide="" /><rect x="171.5" y="1.5" width="51.8" height="97" rx="7" style="fill:none;stroke:var(--quiet)" stroke-width="3" stroke-dasharray="12 9" data-at="p2" data-fx="fade" data-hide="" /><text x="246.8" y="63.0" text-anchor="start" font-weight="600" data-at="p2" data-hide="">$0</text></g>
<g><text class="ax" x="0" y="173">Year 1</text><rect x="170.0" y="110" width="73.1" height="100" rx="8" style="fill:var(--track)" /><rect x="247.1" y="110" width="18.3" height="100" rx="8" style="fill:var(--track)" /><rect x="247.1" y="110" width="18.3" height="100" rx="8" style="fill:white" data-at="p3" data-fx="fade" data-hide="" /><rect x="248.6" y="111.5" width="15.3" height="97" rx="7" style="fill:none;stroke:var(--quiet)" stroke-width="3" stroke-dasharray="12 9" data-at="p3" data-fx="fade" data-hide="" /><text x="291.3333333333333" y="173.0" text-anchor="start" font-weight="600" data-at="p3" data-hide="">$40,000</text></g>
<g><text class="ax" x="0" y="283">Base</text><rect x="170.0" y="220" width="548.0" height="100" rx="8" style="fill:var(--track)" /><text x="444.0" y="283.0" text-anchor="middle" font-weight="600">$300,000</text></g>
[right]
table tight Layer | Index | LIFO
- @p2 Year 2 | 1.20 | $0
- @p3 Year 1 | @p4 1.10 | @p4 44,000
- @p5 Base | 1.00 | 300,000
- @p6 (total) Total | | $344,000
[full]
list
- @trap The Year 3 index, 1.35, **never prices** an old layer
- @back Goods added next year start a new layer, at that year's index
```

Year 3 is where the exam gets interesting. [s1] At year-end prices, inventory is $459,000, a little more than last year. So it looks like another layer. But prices jumped, and the index is now 1.35. [s2] Divide by it, and Polar has only $340,000 of goods in base-year prices. [s3] It had $380,000, so inventory didn't grow. It shrank by $40,000. [peel] When that happens, there's no new layer. You peel off the old ones, and the newest goes first. [p2] The whole Year 2 layer goes, and that's $30,000. [p3] The other $10,000 comes out of Year 1, so $40,000 of that layer is left. [p4] And what index does it get? 1.10, because that's still the year it was added. $44,000. [p5] The base layer hasn't been touched. [p6] So inventory is $344,000. [trap] Did you see what happened to the 1.35? We used it to find out how much was left, and then we put it away. If you use it to price an old layer, you'll land on one of the wrong answers. [back] And if Polar builds its inventory back up next year, it doesn't get the old layers back. It starts a new one, at that year's index.

## Two words to know (reserve)

```screen
# The gap between LIFO and today's cost has a name
stack max=459000 At December 31, Year 3
- @v1 gray 344000 $344,000 ;; Dollar-value LIFO
- @v2 green 115000 $115,000 ;; LIFO reserve
list
- @w1 LIFO reserve ;; Inventory at FIFO, or at current cost, less inventory at LIFO
- @w2 LIFO conformity rule ;; LIFO on the tax return means ==@w3 LIFO in the financial statements, too==
```

Two more terms, and they're quick ones. [v1] The balance sheet says $344,000, but at today's prices, those goods cost $459,000. [v2] That gap, $115,000, is the LIFO reserve. [w1] It's inventory at FIFO, or at current cost, less inventory at LIFO. LIFO companies commonly disclose it, so that you can see how far their costs are behind today's. [w2] The other one is the LIFO conformity rule. When prices are rising, LIFO reports the least income, and that's nice to have on a tax return. The catch is that a company that uses LIFO for its federal taxes has to use it [w3] in its financial statements, too. It can't show the IRS one story and its investors another.

## The whole thing on one screen (recap)

```screen
# Dollar-value LIFO, start to finish
recap
- @r1 Divide by this year's index | @r1b Everything is in base-year prices
- @r2 Compare it with last year | @r2b More goods, or fewer?
- @r3 More goods | @r3b A new layer, at this year's index
- @r4 Fewer goods | @r4b Take from the newest layer first
- @r5 Every old layer | @r5b Keeps the index of its own year
```

Here it is on one screen. [r1] Divide the year-end inventory by this year's index, [r1b] so that everything is in base-year prices. [r2] Compare that with last year, [r2b] and see whether there are more goods, or fewer. [r3] If there are more, [r3b] the difference is a new layer, at this year's index. [r4] If there are fewer, [r4b] take the difference out of the newest layer first. [r5] And every old layer [r5b] keeps the index of the year it was added.

## Your turn (question)

Now you try one from the book. Grizzly has two years of inventory and two indexes, and you need the balance at the end of the second year. Work out both years, because you'll need the first one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly Inc.: $205,250
[left 56]
table tight Base-year prices | Amount
- @a1 Year 1: $231,000 ÷ 1.05 | $220,000
- @a2 Year 2: $225,500 ÷ 1.10 | 205,000
- @a3 (total) Decrease | ($15,000)
table tight What is left | LIFO
- @a4 $200,000 × 1.00 | $200,000
- @a5 $5,000 × 1.05 | 5,250
- @ok (total) Inventory | $205,250
[right]
answers
- @ok $205,250
- @x1 $205,500 ;; Uses 1.10 on a Year 1 layer
- @x2 $221,000 ;; The Year 1 balance
- @x3 $225,500 ;; Never leaves year-end prices
```

Start with Year 1. [a1] $231,000 divided by 1.05 is $220,000. Grizzly started at $200,000, so the Year 1 layer is $20,000. [a2] Year 2: $225,500 divided by 1.10 is $205,000. [a3] So it went down by $15,000. That comes out of the newest layer, the $20,000 from Year 1, and it leaves $5,000. [a4] Now price what's left. The base is $200,000. [a5] The $5,000 was added in Year 1, so it gets 1.05. That's $5,250. [ok] Together, $205,250. Now the wrong answers. [x1] $205,500 gets all the way to the end, and then prices the $5,000 at 1.10. That's the Year 2 index, on a Year 1 layer. [x2] $221,000 is the balance at the end of Year 1, as if nothing had changed. [x3] And $225,500 is just the inventory at year-end prices. It never gets to LIFO at all.

## Where to go next (outro)

That's dollar-value LIFO. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, prices go the other way. We'll see what to do when inventory is worth less than it cost. [date] See you there.
