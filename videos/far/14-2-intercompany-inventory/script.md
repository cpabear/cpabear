---
number: 14.2
title: Consolidation 2: intercompany inventory
subtitle: When a sale inside the group turns into real profit
bear: bicycle
voice: Boyd
spoken: shine
links: Consolidated Financial Statements: the chapter, practice questions, and simulations
---

## A sale inside the group (hook)

```screen
# A sale inside the group __@ti1 is not a sale__
[left 40]
image shelf-to-shelf 4:3 w=600
[right]
list plain
- @h1 One company in a group // __@h1b sells goods to another__
- @h2 The seller __@h2b books a profit__
- @h3 The group only __@h3b moved the goods__
- @h4 No profit until __@h4b* an outsider buys them__
--- @int
# Intel's chip factories sell __@ti2 mostly to Intel__
logo intel
stack max=17.8 Their revenue in 2025: __@i1b $17.8 billion__
- @i2 gray 17.5 __@i2b Almost all of it__ ;; From the rest of Intel
- @i3 green 0.3 __@i3b $0.3 billion__ ;; From outside
text @i9 Here, both sides are __@i9b parts of Intel__, not a parent and a subsidiary
small From Intel's Form 10-K for 2025
--- @int2
# So Intel __@ti3 takes out two things__
logo intel
[left 36]
image chip 1:1 w=460
[right]
text @i4 "Intersegment sales and related // __@i5=line gross profit on inventory__ recorded // at the end of the period ... // __@i7=line is eliminated__"
list plain
- @i6 The sale, __@i6b* and the profit on the shelf__
small From Intel's Form 10-K for 2025
```

When one company in a group sells goods to another, the group's statements have to [ti1] leave that sale out. [h1] One company [h1b] sells, the other one buys, [h2] and the seller [h2b] books a profit. [h3] But the group has only [h3b] moved the goods from one shelf to another. [h4] It earns nothing until [h4b] somebody outside buys them. [int] This happens on a huge scale. [i1b] In 2025, Intel's own chip factories had $17.8 billion of revenue. [i2] [i2b] Almost all of it came from the rest of [ti2] Intel. [i3] Only about [i3b] $0.3 billion came from outside. [i9] Here, both sides are [i9b] parts of the same company, and not a parent and a subsidiary, but the idea is the same. [int2] So on the way to its total, Intel [ti3] takes out two things: [i4] the sales inside the company, and [i5] the profit on chips that are still in inventory. [i7] All of that is eliminated. [i6] Those are the two steps that we need: the sale, [i6b] and then the profit on the shelf. [title] In this video, we'll see [group] what a group really earned, and then get there with [sale] one entry for the sale, and [shelf] another one for the profit on the shelf. We'll see [next] that profit come back, and [who] who has to wait for it. Then we'll look at [markup] a trap with percentages, and at [own] the parent's own books.

## What did the group really do? (group)

```screen
# Grizzly Inc. sells toys __@ti1 to its own subsidiary__
[left 40]
image park-shop 1:1 w=520
[right]
list plain
- @g1 Grizzly Inc., __@g1b* the parent__, makes toys
- @g2 It owns 80% of Cub Entertainment, // __@g2b a theme park with a gift shop__
- @g3 The toys cost it __@g3b $60,000__
- @g4 The gift shop pays __@g4b* $100,000__
--- @road
# At year-end, __@ti2 a quarter of the toys are left__
svg h=520
<building x="0" y="20" width="560" height="270" data-at="r1" /><building x="1020" y="20" width="560" height="270" data-at="r1" />
<text x="280" y="196" text-anchor="middle" class="ax" data-at="r1">$40,000 of profit?</text>
<road y="222" from="620" to="960" data-at="r1" />
<text x="790" y="180" text-anchor="middle" data-at="r1">$100,000</text>
<g data-at="r2" data-fx="left"><many picture="toys" count="4" across="4" x="1062" y="172" size="112" step="121" gone="2 3 4" data-at="r3" /></g>
<text x="280" y="366" text-anchor="middle" font-weight="500" data-at="r1">Grizzly Inc.</text>
<text x="1300" y="366" text-anchor="middle" font-weight="500" data-at="r1">Cub Entertainment's gift shop</text>
<g data-at="r3"><text x="1300" y="428" text-anchor="middle" hl="r3b">75% sold to visitors, for $120,000</text></g>
<g data-at="r4"><text x="1300" y="490" text-anchor="middle" hl="r4b*">25% still on the shelf</text></g>
--- @cst
# What did the sold toys __@tc cost the group__?
buckets h=230
- @x1 ![shopkeeper] What the gift shop paid
  - @x1b 75% × $100,000 = $75,000
  - @x1c __@x1d=yellow* Not the group's cost__
- @x2 ![factory] What it cost to make them
  - @x2b 75% × $60,000 = $45,000
  - @x2c __@x2d* The group's cost__
--- @real
# Count only __@ti3 what outsiders paid__
table What the group did | Amount
- @c1 Sales to visitors | ((@c1b $120,000))
- @c2 What those toys cost to make | ((@c2b=black (45,000)))
- @c3 (total) What the group earned | ((@c3b $75,000))
```

Here's our deal. [g1] Grizzly Incorporated is [g1b] the parent, and it makes toys. [g2] Its subsidiary is Cub Entertainment, [g2b] a theme park with a gift shop. Grizzly owns 80% of it. [g3] This year, Grizzly makes some toys for [g3b] $60,000, [g4] and [ti1] sells them to Cub for [g4b] $100,000. [road] [r1] So Grizzly books a profit of $40,000, and in its own books, that's correct. [r2] The toys are on Cub's shelves now. [r3] By the end of the year, visitors have bought [r3b] 75% of them, for $120,000. [r4] The other [ti2] [r4b] 25% are still there. [cst] So what did the sold toys [tc] cost the group? [x1] Cub would say what it paid for them: [x1b] 75% of $100,000. [x1c] But that money [x1d] never left the group. [x2] What did leave is what Grizzly spent to make them: [x2b] 75% of $60,000, or $45,000. [x2c] That's [x2d] the group's cost. [real] Now you know what the group really did, before you make any entry. [c1] Outsiders [ti3] paid [c1b] $120,000. [c2] The toys that they bought cost [c2b] $45,000. [c3] So the group earned [c3b] $75,000. That's the number that we have to land on.

## Step 1: take out the sale (sale)

```screen
# Add the two together, and you get __@ti1=yellow too much__
table Year 1 | Grizzly Inc. | Cub Entertainment | Added up
- Sales | @a1 $100,000 | @a2 $120,000 | @a3 __@a3b=yellow $220,000__
- Cost of goods sold | @a1 (60,000) | @a2 __@a2b (75,000)__ | @a3 (135,000)
- (total) Gross profit | @a1 $40,000 | @a2 $45,000 | @a3 ((@a3c=black $85,000))
--- @cmp
# The same toys __@ti4 got counted twice__
table Year 1 | Added up | What the group did
- Sales | $220,000 | @b1 __@b1b* $120,000__
- Cost of goods sold | (135,000) | @b2 (45,000)
- (total) Gross profit | $85,000 | @b2 ((@b2b $75,000))
--- @e1
# So take out __@ti2 the whole sale__
journal Step 1, on the worksheet
- @j1 Dr __@j1b* Sales__ (Grizzly Inc.) | 100,000
- @j2 Cr __@j2b* Cost of goods sold__ | 100,000
text @j5 For the group, it was __@j5b* not a sale, and not a purchase__
--- @aft
# Now the sales are right, but __@ti3=yellow the profit is not__
table Year 1 | Added up | Step 1 | Now
- Sales | $220,000 | ($100,000) | @j3 __@j3b* $120,000__
- Cost of goods sold | (135,000) | 100,000 | @j4 (35,000)
- (total) Gross profit | $85,000 | $0 | @j4 __@j4b=yellow* $85,000__
text @j6 Still __@j6b=yellow $10,000 too high__
```

Now look at what the two companies recorded. [a1] Grizzly has sales of $100,000, and a cost of $60,000. [a2] Cub has sales of $120,000, and a cost of [a2b] $75,000, because that's what it paid for the toys that it sold. [a3] Just add them up, and you get [a3b] $220,000 of sales, [a3c] and $85,000 of profit. That's [ti1] too much. [cmp] The same toys [ti4] got counted twice: once when Grizzly sold them to Cub, and again when Cub sold them to visitors. [b1] The group sold only [b1b] $120,000 to outsiders, [b2] and it earned only [b2b] $75,000. [e1] So step 1 is to take out [ti2] the whole sale between them. [j1] On the worksheet, debit [j1b] Grizzly's sales for $100,000, [j2] and credit [j2b] cost of goods sold for the same amount. [j5] When you move toys to your own shop, it's [j5b] not a sale, and it's not a purchase, either. [aft] [j3] Now the sales are right, at [j3b] $120,000. [j4] But both sides moved by the same amount, so [ti3] the profit didn't change. It's still [j4b] $85,000. [j6] The group earned $75,000, so that's [j6b] $10,000 too high.

## Step 2: the profit on the shelf (shelf)

```screen
# There is a profit __@ti1 hiding in the inventory__
[left 36]
image toy-shelf 1:1 w=460
[right]
stack max=25000 In Cub Entertainment's books: __@s1b $25,000__
- @s2 gray 15000 __@s2b $15,000__ ;; What they cost to make
- @s3 green 10000 __@s3b* $10,000__ ;; Grizzly Inc.'s profit
--- @sh
# The short way: __@ti2 the profit, times what is left__
eq @q1 $40,000 | @q2 × 25% | @q3 = ((@q3+0.1 **$10,000**))
note @q4 Do not multiply by 80% ;; __@q4b All of the $10,000__ has to wait. The parent's share does not matter here
--- @hm
# How much has to wait? It depends on __@th what is left__
columns h=380 max=44000 $
- @n1 All of the // toys are sold | ((@n1b=black 0))
- @n2 A quarter // are left | ((@n2b 10,000))
- @n3 None of them // are sold | ((@n3b=black 40,000))
--- @e2
# Then __@ti3 the profit has to wait__
journal Step 2, on the worksheet
- @k1 Dr __@k1b* Cost of goods sold__ | 10,000
- @k2 Cr __@k2b* Inventory__ (Cub Entertainment) | 10,000
text @k2c Those toys cost the group __@k2d* $15,000__, not $25,000
text @k3 It fixes __@k3b* the income statement__ and __@k3c* the balance sheet__
--- @wk
# Now the group __@ti4 is right__
table Year 1 | After step 1 | Step 2 | The group
- Sales | $120,000 | | @w1 __@w1b $120,000__
- Cost of goods sold | (35,000) | (10,000) | @w2 __@w2b (45,000)__
- (total) Gross profit | $85,000 | ($10,000) | @w3 ((@w3b $75,000))
--- @bal
# How much __@tb inventory__ does the group have?
table On the balance sheet, December 31, Year 1 | Amount
- @b1 Grizzly Inc.'s toys, at cost | $200,000
- @b2 Everything on Cub Entertainment's shelves | 90,000
- @b3 Grizzly Inc.'s profit inside it | __@b3b (10,000)__
- @b4 (total) The group's inventory | ((@b4b $280,000))
```

Where's that extra $10,000? Look at [ti1] the shelf. [s1b] Cub paid $25,000 for the toys that are left. [s2] But they cost [s2b] only $15,000 to make. [s3] The other [s3b] $10,000 is Grizzly's profit, and it's hiding inside Cub's inventory. [sh] There's [ti2] a short way to find it. [q1] Take the profit on the whole sale, [q2] times the part that's still here, [q3] and that's $10,000. [q4] And don't multiply that by 80%. [q4b] All of it has to wait. [hm] The amount depends on [th] what's left. [n1] If visitors had bought every toy, you'd need step 1, [n1b] and nothing more. [n2] With a quarter left, it's [n2b] $10,000. [n3] And if they hadn't bought any, [n3b] the whole $40,000 would wait. [e2] So step 2 is another entry on the worksheet, and it makes that profit [ti3] wait. [k1] Debit [k1b] cost of goods sold, because the group can't count that profit yet. [k2] And credit [k2b] inventory, [k2c] because those toys cost the group [k2d] $15,000, not $25,000. [k3] So this one entry fixes [k3b] the income statement and [k3c] the balance sheet. [wk] Then add across. [w1] Sales are [w1b] $120,000. [w2] The cost is [w2b] $45,000. [w3] And the profit is [w3b] $75,000, exactly [ti4] what we said. [bal] A question may ask for [tb] the inventory instead. [b1] Say that Grizzly has $200,000 of toys, [b2] and Cub has $90,000 of goods, with ours among them. [b3] Take out [b3b] the $10,000 of profit, [b4] and the group reports [b4b] $280,000.

## When does the profit come back? (next)

```screen
# The profit __@ti1 waits, and then it comes back__
timeline 0..4 pad=60
- @y1 span gray 0..2 Year 1: $10,000 waits
- @y2 span green 2..4 Year 2: $10,000 is earned
- @y1 2 __@y1b December 31__ ;; On the shelf
- @y2 3.3 __@y2b* Sold to visitors__
--- @tab
# Beginning inventory __@ti2 turns it around__
table The same toys | Year 1 | Year 2
- @t1 Where they are | Ending inventory | @t2 __@t2a* Beginning inventory__
- @t1b Cost of goods sold | __@t1b+0.1* Up $10,000__ | @t2b __@t2b+0.1* Down $10,000__
--- @nw
# What if there are __@tn new toys on the shelf__, too?
table Cost of goods sold in Year 2 | Change
- @t3 Profit in ending inventory, on the new toys | __@t3b $14,000__
- @t5 Profit in beginning inventory, on the old ones | __@t5b (10,000)__
- @t4 (total) Net change | ((@t4b $4,000))
--- @rem
# Which way does it go?
buckets h=230
- @m1 ![toys] Profit in ending inventory
  - @m1b It is not earned yet
  - @m1c __@m1d* Add it__ to cost of goods sold
- @m2 ![packages] Profit in beginning inventory
  - @m2b The goods are sold now
  - @m2c __@m2d* Subtract it__
```

That $10,000 isn't lost. [y1] It's [ti1] waiting. [y1b] At the end of Year 1, the toys are still on the shelf. [y2] In Year 2, [y2b] visitors buy them, and now the group really has earned that profit. [tab] So the adjustment turns around. [t1] In Year 1, the toys are in ending inventory, and cost of goods sold goes [t1b] up by $10,000. [t2] A year later, those same toys are [t2a] the beginning inventory, so cost of goods sold goes [ti2] [t2b] down by $10,000. [nw] But Grizzly may send [tn] new toys, too. [t3] Say that they have [t3b] $14,000 of profit in them, at the end of Year 2. That raises cost of goods sold. [t5] The old toys [t5b] lower it by $10,000. [t4] So the net change is [t4b] $4,000. [rem] Here's how to keep it straight. [m1] Profit in ending inventory [m1b] isn't earned yet, [m1c] so [m1d] add it to cost of goods sold. [m2] With profit in beginning inventory, [m2b] the goods are sold by now, [m2c] so [m2d] subtract it.

## Who gives up the profit? (who)

```screen
# Whoever sold the goods __@ti1 has to wait__
big @d0 Whose __@d0b $10,000__ is it?
buckets h=230
- @d1 ![big-to-small] Downstream
  - @d2 The parent sells __@d2b* to the subsidiary__
- @u1 ![small-to-big] Upstream
  - @u2 The subsidiary sells __@u2b* to the parent__
  - @u3 Cub Entertainment paints toys // for Grizzly Inc.'s catalog
--- @spl
# The same __@ti2 $10,000__, split two ways
stack max=10000 Downstream: Grizzly Inc. sold the toys
- @p1 green 10000 __@p1b* $10,000__ ;; All of it from Grizzly Inc.'s share
stack max=10000 Upstream: Cub Entertainment sold them
- @p2 green 8000 __@p2b* $8,000__ ;; From Grizzly Inc.'s 80%
- @p3 gray 2000 __@p3b* $2,000__ ;; From the other owners' 20%
--- @sum
# The direction decides only __@ti3 how you split it__
table Who has to wait | Downstream | Upstream
- @p5 The parent | $10,000 | $8,000
- @p6 The other owners | 0 | 2,000
- @p4 (total) The group | __@p4b* $10,000__ | __@p4b+0.1* $10,000__
--- @nci
# An upstream sale changes __@tn the other owners' part__
table Cub Entertainment sold the goods | Amount
- @l1 Its income, after the rides' extra depreciation | $80,000
- @l2 Profit that has to wait | __@l2b (10,000)__
- @l3 (total) What it earned, for the group | $70,000
- @l4 The other owners' 20% | ((@l4b $14,000))
text @l5 After a downstream sale: __@l5b* 20% of the full $80,000__
```

So the group has to wait for its profit. [d0] But whose [d0b] $10,000 is it? It depends on [ti1] who sold the goods. [d1] We've had a downstream sale, where [d2] the parent sells [d2b] to the subsidiary. [u1] Turn it around, and it's upstream: [u2] the subsidiary sells [u2b] to the parent. [u3] Say that Cub paints toys, and Grizzly buys them for its catalog. [spl] Either way, there's [ti2] $10,000 of profit left on a shelf. [p1] When Grizzly sold the goods, the profit was in Grizzly's books. So [p1b] all of it comes out of Grizzly's share. [p2] When Cub sold them, the profit was in Cub's books, and Cub has other owners, too. So Grizzly gives up [p2b] 80% of it, [p3] and the others give up [p3b] 20%. [sum] Side by side, [p5] the parent waits for $10,000, or for $8,000. [p6] The other owners wait for nothing, or for $2,000. [p4] But the group [p4b] waits for the same $10,000. The direction decides only [ti3] how you split it. [nci] So only an upstream sale changes [tn] the noncontrolling interest. [l1] Say that Cub's income is $80,000, after the extra depreciation on its rides. [l2] Take off [l2b] the profit that has to wait, [l3] and that leaves $70,000. [l4] The other owners get 20% of that, [l4b] $14,000. [l5] In a downstream sale, they'd get [l5b] 20% of the full $80,000.

## A percentage of what? (markup)

```screen
# A percentage __@ti1 of cost__, or of the price?
[left 38]
image toy-tag 1:1 w=480
[right]
list plain
- @k1 The gift shop still has toys // that it bought for __@k1b $60,000__
- @k2 Grizzly Inc.'s markup is __@k2b 20% of its cost__
- @k3 Or its gross margin is __@k3b 20% of the price__
--- @two
# The same 20%, and __@ti2 two answers__
stack max=60000 Markup: 20% __@m0 of the cost__
- @m1 gray 50000 $50,000 ;; Cost
- @m2 green 10000 __@m2b* $10,000__ ;; Profit
stack max=60000 Gross margin: 20% __@n0 of the price__
- @n1 gray 48000 $48,000 ;; Cost
- @n2 green 12000 __@n2b* $12,000__ ;; Profit
--- @wd
# So look for __@ti3 the word__ first
table What a question says | Multiply what is left by | The profit
- @f1 A markup of 20% on **cost** | __@f1b* 20/120__ | @f1c $10,000
- @f2 A gross margin of 20% on **sales** | __@f2b* 20%__ | @f2c $12,000
text @f3 With a markup, $100 of cost is sold for $120, and __@f3b $20 of that__ is profit
```

Sometimes, a question gives you a percentage instead of the cost. Then you have to ask: [ti1] a percentage of what? [k1] Say that in another year, Cub still has toys that it bought from Grizzly for [k1b] $60,000. How much of that is Grizzly's profit? [k2] That depends. Maybe Grizzly adds a markup of [k2b] 20% to its cost. [k3] Or maybe it earns a gross margin of [k3b] 20% on its price. [two] They sound the same, and they give [ti2] two different answers. [m0] With a markup, the 20% is on the cost. [m1] So $50,000 of cost [m2] gets [m2b] $10,000 on top. [n0] With a gross margin, the 20% is on the price. [n1] So the cost is $48,000, [n2] and the profit is [n2b] $12,000. [wd] So before you multiply, [ti3] look for one word in the question. [f1] If the percentage is on cost, [f1b] multiply by 20 over 120, [f1c] and you get $10,000. [f2] If it's on sales, [f2b] just multiply by 20%, [f2c] and you get $12,000. Why 120? [f3] Because with a markup, something that cost $100 is sold for $120, and [f3b] $20 of that is profit.

## In the parent's own books (own)

```screen
# The parent may use __@ti1 the equity method__
[left 36]
image explains-books 4:3 w=560
[right]
list plain
- @o1 Only in Grizzly Inc.'s __@o1b own books__
- @o2 It puts __@o2b* 80% of Cub Entertainment's // income__ on one line
- @o4 The group's statements already have // __@o4b all of it__, line by line
- @o3 So the worksheet __@o3b* takes that line out__
--- @twice
# Leave it in, and the income __@ti2=yellow is counted twice__
table A year with no sales between them | Right | Wrong
- @v1 What Grizzly Inc. earned on its own | $300,000 | $300,000
- @v2 Cub Entertainment's income, all of it | __@v2b 80,000__ | 80,000
- @v3 Grizzly Inc.'s 80%, on one line | __@v3b* 0__ | @v4 __@v4b=yellow 64,000__
- @v5 (total) The group's net income | ((@v5b $380,000)) | @v4 $444,000
--- @mth
# The parent's method __@ti3 does not change the group__
table In Grizzly Inc.'s own books | At cost | Equity method
- @w1 Its income has | @w1 __@w1b Dividends it gets__ | @w2 __@w2b 80% of the income__
- @w3 The worksheet | @w3 __@w3b* Takes them out__ | @w3 Takes it out
- @w4 (total) Consolidated net income | $380,000 | @w4 __@w4b* $380,000__
```

One more thing that a question can put in your way. [o1] In its own books, a parent can use [ti1] [o1b] the equity method for its subsidiary. [o2] Then Grizzly's income has one line for [o2b] its 80% of Cub's income. That's fine in its own books. [o4] But a consolidated statement already has [o4b] all of Cub's revenue and expenses, line by line. [o3] So the worksheet [o3b] takes that one line out. [twice] Say that there's a year with no sales between them. [v1] Grizzly earned $300,000 on its own, [v2] and Cub earned [v2b] $80,000. [v3] Grizzly's one line, 80% of that, [v3b] comes out. [v5] So the group's net income is [v5b] $380,000. [v4] Leave the line in, and you've counted [v4b] $64,000 of it [ti2] twice. [mth] A parent can also keep its investment at cost. [w1] Then its own income has [w1b] the dividends that it gets, [w2] and not [w2b] a share of the income. [w3] The worksheet [w3b] takes those out, too, because that cash never left the group. [w4] So whichever way Grizzly keeps its own books, [ti3] the group reports [w4b] the same $380,000.

## The whole thing on one screen (recap)

```screen
# Take out the sale, then the profit on the shelf
recap
- @r1 :arrow-left-right: The sale inside the group | @r1b Comes out, __@z1* 100%__
- @r2 :package: Profit in ending inventory | @r2b __@z2* Adds to__ cost of goods sold
- @r3 :package-open: Profit in beginning inventory | @r3b __@z3* Lowers__ cost of goods sold
- @r4 :arrow-down: Downstream | @r4b __@z4* All from__ the parent's share
- @r5 :arrow-up: Upstream | @r5b __@z5* Shared__ with the other owners
- @r6 :percent: A percentage | @r6b Of __@z6* cost, or of sales__?
```

Here's all of it on one screen. [r1] The sale inside the group [r1b] comes out, [z1] all of it. [r2] The profit that's still in ending inventory [r2b] [z2] adds to cost of goods sold. [r3] The profit in beginning inventory [r3b] [z3] lowers it, because it's been earned by now. [r4] When the parent sold the goods, [r4b] [z4] all of the wait is the parent's. [r5] When the subsidiary sold them, [r5b] [z5] the other owners share it. [r6] And when you see a percentage, [r6b] ask if it's a percentage of [z6] cost, or of sales.

## Where to go next (outro)

[links] So if you only remember one thing from this video, a group earns its profit when somebody outside buys, and not a day before. [next] Toys get sold in a year or two. But what if the parent sells its subsidiary a piece of land, or a truck that will run for years? That's the next video.
