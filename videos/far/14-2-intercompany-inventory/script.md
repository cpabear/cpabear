---
number: 14.2
title: Consolidation 2: intercompany inventory
subtitle: When a sale inside the group turns into real profit
bear: bicycle
links: Consolidated Financial Statements: the chapter, practice questions, and simulations
question: MCQ-FAR-01329
---

## A $40,000 profit (hook)

```screen
# Grizzly Inc. sells to its own subsidiary
svg h=470
<ellipse data-at="ring" data-fx="fade" cx="560" cy="235" rx="555" ry="229" style="fill:var(--track)" />
<text data-at="ring" x="560" y="70" text-anchor="middle" style="fill:var(--quiet)">The group</text>
<text x="210" y="248" text-anchor="middle" font-weight="500">Grizzly</text>
<text x="910" y="248" text-anchor="middle" font-weight="500">Cub</text>
<path data-at="sale" data-fx="draw" d="M320 235H824" pathLength="1000" style="stroke-dasharray:1000 1000;stroke:var(--text);stroke-width:6;fill:none" /><path data-at="sale+0.7" data-fx="fade" d="M802 215L830 235L802 255" fill="none" style="stroke:var(--text);stroke-width:6" />
<text data-at="sale" x="575" y="208" text-anchor="middle">Price $100,000</text>
<text data-at="cost" x="575" y="290" text-anchor="middle">Cost $60,000</text>
eq @earned How much has the group earned? | @zero! **$0**
```

Grizzly Inc. owns 80% of Cub Entertainment. [sale] This year, Grizzly sells some goods to Cub for $100,000. [cost] They cost Grizzly $60,000. So Grizzly books a $40,000 profit. And it did nothing wrong. That entry belongs in its own books. [ring] But now draw a circle around the two of them, and look at them as one company. All that happened is that some goods moved from one shelf to another. [earned] So how much has the group earned? [zero] Nothing. Not until somebody outside the circle buys them. [title] In this video, you'll learn how to take that sale out, how much of the profit has to wait, and who pays for the wait.

## What the group really did (group)

```screen
# Only the sale to customers counts
svg h=360
<ellipse data-at="start+0.4" data-fx="fade" cx="560" cy="180" rx="555" ry="174" style="fill:var(--track)" />
<text data-at="start+0.4" x="560" y="60" text-anchor="middle" style="fill:var(--quiet)">The group</text>
<text x="210" y="193" text-anchor="middle" font-weight="500">Grizzly</text>
<text x="910" y="193" text-anchor="middle" font-weight="500">Cub</text>
<path data-at="start+0.6" data-fx="draw" d="M320 180H824" pathLength="1000" style="stroke-dasharray:1000 1000;stroke:var(--text);stroke-width:6;fill:none" /><path data-at="start+0.6+0.7" data-fx="fade" d="M802 160L830 180L802 200" fill="none" style="stroke:var(--text);stroke-width:6" />
<text data-at="start+0.6" x="575" y="153" text-anchor="middle">Price $100,000</text>
<text data-at="start+0.6" x="575" y="235" text-anchor="middle">Cost $60,000</text>
<text data-at="out" x="1560" y="193" text-anchor="middle" font-weight="500">Customers</text>
<path data-at="out" data-fx="draw" d="M1000 180H1434" pathLength="1000" style="stroke-dasharray:1000 1000;stroke:var(--green);stroke-width:6;fill:none" /><path data-at="out+0.7" data-fx="fade" d="M1412 160L1440 180L1412 200" fill="none" style="stroke:var(--green);stroke-width:6" />
<text data-at="out" x="1270" y="153" text-anchor="middle">75% sold</text>
<text data-at="out" x="1270" y="235" text-anchor="middle">for $120,000</text>
<text data-at="left" x="865" y="275" text-anchor="middle">25% still here</text>
table What the group did | Sales | Cost: 75% × $60,000 | Gross profit
- To customers | @s $120,000 | @c ($45,000) | @p **$75,000**
```

By the end of the year, some of the goods are gone. [out] Cub has sold 75% of them to its customers, for $120,000. [left] The other 25% are still in Cub's warehouse. Before you make any entries, work out what the group really did. It's a good way to check yourself at the end. [s] It sold goods to outsiders for $120,000. [c] Those goods cost the group 75% of $60,000, and that's $45,000. Not what Cub paid. What Grizzly paid, when the goods first came into the circle. [p] So the group earned $75,000. That's the number we have to land on.

## Two steps on the worksheet (steps)

```screen
# From two income statements to one
table | Grizzly | Cub | Step 1 | Step 2 | Group
- Sales | @r $100,000 | @r2 $120,000 | @e1 ($100,000) | | @g $120,000
- Cost of goods sold | @r (60,000) | @r2 (75,000) | @e1b 100,000 | @e2 (10,000) | @g (45,000)
- (total)(hl@sum) Gross profit | @r $40,000 | @r2 $45,000 | @e1c $0 | @e2b ($10,000) | @g $75,000
text @s1 Step 1: take out the **whole sale**
text @s2 Step 2: take out the profit **still on the shelf**
```

Here's what the two companies recorded. [r] Grizzly has sales of $100,000, and a cost of $60,000. [r2] Cub has sales of $120,000. Its cost is 75% of what it paid Grizzly, so $75,000. [sum] Add them together, and you'd get $85,000 of profit. That's $10,000 too much. [s1] Step 1: take out the sale between them. All of it. [e1] Sales go down by $100,000, [e1b] and so does cost of goods sold. [e1c] Profit doesn't change yet. [s2] Step 2: take out the profit on the goods that are still in the circle. [e2] That's $10,000, and I'll show you where it comes from in a second. It goes into cost of goods sold, [e2b] so the profit goes down. [g] Now add across. Sales of $120,000, a cost of $45,000, and a profit of $75,000. That's what we said.

## The profit on the shelf (shelf)

```screen
# What Cub still holds
stack max=25000 In Cub's books: 25% × $100,000 = $25,000
- @cost gray 15000 $15,000 ;; What it cost the group
- @prof green 10000 $10,000 ;; Profit not earned yet
eq @short The short way: $40,000 × 25% **= $10,000**
--- @entries
# Two entries, and only on the worksheet
journal Step 1: the whole sale
- @a1 Dr Sales | 100,000
- @a2 Cr Cost of goods sold | 100,000
journal Step 2: the profit on the shelf
- @b1 Dr Cost of goods sold | 10,000
- @b2 Cr Inventory | 10,000
```

So where did the $10,000 come from? Look at the shelf. Cub has 25% of the goods left, and it carries them at what it paid: $25,000. [cost] But they cost the group only $15,000. [prof] The other $10,000 is Grizzly's profit, and it's sitting inside Cub's inventory. [short] The short way is to take the whole $40,000 of profit, times the 25% that's left. And all $10,000 has to wait, never just 80% of it. The ownership percentage has nothing to do with this. [entries] Here are the two entries. [a1] Debit sales, [a2] and credit cost of goods sold, for the full $100,000. [b1] Then debit cost of goods sold, [b2] and credit inventory, for the $10,000. That second entry fixes both statements. It lowers the profit, and it takes the inventory down to $15,000, its real cost.

## The profit comes back (next)

```screen
# The profit waits, then it comes back
timeline 0..4 pad=60
- @y1 span gray 0..2 Year 1: $10,000 waits
- @y2 span green 2..4 Year 2: $10,000 is earned
- @y1 2 December 31 ;; On Cub's shelf
- @y2 3.4 Sold to customers
table Adjust cost of goods sold | Year 1 | Year 2
- @t1 Profit in beginning inventory | $0 | @t2 ($10,000)
- @t1 Profit in ending inventory | 10,000 | @t3 14,000
- @t1 (total) Net change | $10,000 | @t4 $4,000
```

That $10,000 isn't gone. [y1] It only has to wait. [y2] In Year 2, Cub sells those goods to its customers, and now the group has earned it. So the adjustment turns around. [t1] In Year 1, the profit in ending inventory raised cost of goods sold by $10,000. [t2] In Year 2, those same goods are the beginning inventory, so the $10,000 lowers cost of goods sold. [t3] And if there's new profit on the shelf at the end of Year 2, say $14,000, that raises it again. [t4] The net change is $4,000. Here's how to remember it. Profit in ending inventory: add. Profit in beginning inventory: subtract.

## Who gives up the profit? (who)

```screen
# The seller's owners give up the profit
stack max=10000 Downstream: Grizzly sold to Cub
- @down green 10000 $10,000 ;; All from Grizzly's share
stack max=10000 Upstream: Cub sold to Grizzly
- @up green 8000 $8,000 ;; From Grizzly's share, 80%
- @up2 gray 2000 $2,000 ;; The others, 20%
small @same The group's net income is $10,000 lower either way
```

Now, who gives up the $10,000? Ask who recorded it. [down] Here, the parent sold to the subsidiary. That's called a downstream sale. The profit was in Grizzly's books, so all $10,000 comes out of Grizzly's share. [up] Turn it around, and say that Cub sold to Grizzly. That's upstream. Now the profit was in Cub's income, and Cub has two sets of owners. Grizzly gives up 80%, or $8,000, [up2] and the noncontrolling interest gives up 20%, or $2,000. [same] The group's net income is the same in both cases. The direction only decides how you split it.

## Markup or margin? (markup)

```screen
# 20% of what?
stack max=60000 A markup of 20% **on cost**
- @m1 gray 50000 $50,000 cost
- @m2 green 10000 $10,000 profit
stack max=60000 A gross margin of 20% **on sales**
- @g1 gray 48000 $48,000 cost
- @g2 green 12000 $12,000 profit
eq @f $60,000 × 20/120 **= $10,000** | @f2 but $60,000 × 20% **= $12,000**
```

One more trap. Sometimes, a question doesn't give you the cost. It gives you a percentage. Cub still holds $60,000 of goods, at the price it paid Grizzly. How much of that is profit? Say that Grizzly adds a markup of 20% on cost. [m1] Then a cost of $50,000 [m2] gets $10,000 on top. [f] So the profit is 20 out of every 120 dollars that Cub paid. But if Grizzly earns a gross margin of 20% on its sales, [g1] the cost is $48,000, [g2] and the profit is $12,000, [f2] a straight 20%. Same percentage, and two different answers. So read what it's a percentage of.

## The whole thing on one screen (recap)

```screen
# Take out the sale, then the profit on the shelf
recap
- @r1 The sale inside the group | @r1b Out, 100%
- @r2 Profit in ending inventory | @r2b Adds to cost of goods sold
- @r3 Profit in beginning inventory | @r3b Lowers cost of goods sold
- @r4 Downstream | @r4b All from the parent's share
- @r5 Upstream | @r5b Shared with the other owners
```

Here it is on one screen. [r1] The sale inside the group [r1b] comes out, all of it. [r2] Profit that's still in ending inventory [r2b] adds to cost of goods sold. [r3] Profit in beginning inventory [r3b] lowers it, because now it's been earned. [r4] When the parent sold, [r4b] the parent gives up all of the profit. [r5] When the subsidiary sold, [r5b] the other owners share it.

## Your turn (question)

Now you try one from the book. Polar Co. sells goods to its parent, Bear Co., and Bear still has some of them. You want what those goods cost the group. Check what the 20% is a percentage of, and don't use a number just because it's there. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The group carries the goods at $72,000
[left 56]
stack max=90 What Bear paid Polar: $90,000
- @c gray 72 $72,000 ;; Cost to the group
- @p green 18 $18,000 ;; Profit
table fit
- @a1 In Bear's books | $90,000
- @p Profit, at 20% | (18,000)
- (double) @c For the group | $72,000
[right]
answers
- @c $72,000
- @w1 $75,000 ;; Uses a markup on cost
- @w2 $77,400 ;; Takes out only 70% of it
- @w3 $90,000 ;; Leaves the profit in
```

[a1] Bear carries the goods at what it paid Polar, $90,000. [p] Polar earns a gross margin of 20% on its sales. That's a percentage of the price, so take 20% of the $90,000. $18,000 is profit that the group hasn't earned yet. [c] Take it out, and the goods cost the group $72,000. Now the wrong answers. [w1] $75,000 divides by 1.2, and that's for a markup of 20% on cost. [w2] $77,400 takes out only 70% of the profit, because Bear owns 70% of Polar. But all of it has to come out. The percentage only decides who gives it up. [w3] And $90,000 leaves Polar's profit in the inventory. The $300,000 of sales for the year? You didn't need it.

## Where to go next (outro)

That's intercompany inventory. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation with sales going in both directions. [next] In the next video, the thing they sell each other is a machine, and it stays in the group for years. [date] See you there.
