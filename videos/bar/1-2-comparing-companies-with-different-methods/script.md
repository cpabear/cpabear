---
number: 1.2
title: A fair comparison: // LIFO and FIFO, // leased and owned
subtitle: Two companies that only look different
bear: high-five
voice: Tegan
spoken: shine
links: Financial Statement Analysis: the chapter, its practice questions, and simulations
---

## Two lumber yards (hook)

```screen
# One kind of business, __@ti1 two accounting methods__
[left 38]
image sawmill 1:1 w=480
[right]
big @two Two lumber yards on one road
list plain
- @s1 The same __@s1b boards__
- @s2 The same __@s2b kind of customers__
- @s3 The same __@s3b selling price__
text @s4 They only __@s4b* count differently__
--- @rep
# Which one is __@ti2 run better__?
table | Grizzly Inc. | Kodiak Corp.
- @gm Gross margin | __@gm1 25%__ | __@gm2 23%__
- @to Inventory turnover | __@to1 5.0__ | __@to2 7.7__
- @cr Current ratio | __@cr1 2.0__ | __@cr2 1.6__
text @no None of these gaps is about __@nob=yellow* how the yards are run__
```

When you compare two companies, look at [ti1] their accounting methods first. They can make the same business look different. [two] Here are two lumber yards, across the road from each other. [s1] They sell the same [s1b] boards, [s2] to the same [s2b] kind of customers, [s3] at the same [s3b] price. [s4] They only [s4b] count differently. [rep] So look at what you'd see in their reports. [gm] Grizzly Inc. has a gross margin of [gm1] 25%, and Kodiak Corp. has [gm2] 23%. So it looks as if Grizzly makes more on each board. [to] But Kodiak sells its whole inventory [to2] almost eight times a year, and Grizzly does it only [to1] five times. [cr] Then there's the current ratio. That's current assets divided by current liabilities. [cr1] Grizzly looks safer, [cr2] and Kodiak looks a little tight. Which one is [ti2] run better? [no] You can't tell yet, because none of these gaps [nob] is about how the yards are run. [title] In this video, we'll see what happens when two yards [pile] count the same boards in two ways, and [looks] which ratios change. We'll use [reserve] the LIFO reserve to fix the balance sheet, and then [cogs] cost of goods sold. After that, we'll compare [lease] a company that rents with one that owns, [kinds] watch out for the kind of lease, and [before] list what to check before you compare anybody.

## Two ways to count one pile (pile)

```screen
# The same boards, with __@ti1 different costs__ on them
svg h=390
<g data-at="kod" data-fx="fade"><text x="0" y="36" font-weight="500" hl="lif">Kodiak Corp.: LIFO</text><rect x="0" y="64" width="360" height="44" fill="var(--track)" /><rect x="0" y="64" width="360" height="4" fill="var(--quiet)" /><rect x="0" y="118" width="360" height="44" fill="var(--track)" /><rect x="0" y="118" width="360" height="4" fill="var(--quiet)" /><rect x="0" y="172" width="360" height="44" fill="var(--track)" /><rect x="0" y="172" width="360" height="4" fill="var(--quiet)" /><rect x="0" y="226" width="360" height="44" fill="var(--track)" /><rect x="0" y="226" width="360" height="4" fill="var(--quiet)" /><rect x="0" y="280" width="360" height="44" fill="var(--track)" /><rect x="0" y="280" width="360" height="4" fill="var(--quiet)" /><rect x="0" y="334" width="360" height="44" fill="var(--track)" /><rect x="0" y="334" width="360" height="4" fill="var(--quiet)" /></g>
<g data-at="sold" data-fx="fade"><text x="400" y="158" font-weight="500" hl="soldb">Sold: $770,000</text><text x="400" y="202" class="ax">The newest costs</text></g>
<g data-at="left" data-fx="fade"><rect x="0" y="280" width="360" height="44" fill="var(--tint)" /><rect x="0" y="280" width="360" height="4" fill="var(--green)" /><rect x="0" y="334" width="360" height="44" fill="var(--tint)" /><rect x="0" y="334" width="360" height="4" fill="var(--green)" /><text x="400" y="334" font-weight="500" hl="leftb">Left: $100,000</text><text x="400" y="378" class="ax">Costs from years ago</text></g>
<g data-at="gri" data-fx="fade"><text x="880" y="36" font-weight="500" hl="fif">Grizzly Inc.: FIFO</text><rect x="880" y="64" width="360" height="44" fill="var(--track)" /><rect x="880" y="64" width="360" height="4" fill="var(--quiet)" /><rect x="880" y="118" width="360" height="44" fill="var(--track)" /><rect x="880" y="118" width="360" height="4" fill="var(--quiet)" /><rect x="880" y="172" width="360" height="44" fill="var(--track)" /><rect x="880" y="172" width="360" height="4" fill="var(--quiet)" /><rect x="880" y="226" width="360" height="44" fill="var(--track)" /><rect x="880" y="226" width="360" height="4" fill="var(--quiet)" /><rect x="880" y="280" width="360" height="44" fill="var(--track)" /><rect x="880" y="280" width="360" height="4" fill="var(--quiet)" /><rect x="880" y="334" width="360" height="44" fill="var(--track)" /><rect x="880" y="334" width="360" height="4" fill="var(--quiet)" /></g>
<g data-at="sold2" data-fx="fade"><text x="1280" y="270" font-weight="500" hl="sold2b">Sold: $750,000</text><text x="1280" y="314" class="ax">The oldest costs</text></g>
<g data-at="left2" data-fx="fade"><rect x="880" y="64" width="360" height="44" fill="var(--tint)" /><rect x="880" y="64" width="360" height="4" fill="var(--green)" /><rect x="880" y="118" width="360" height="44" fill="var(--tint)" /><rect x="880" y="118" width="360" height="4" fill="var(--green)" /><text x="1280" y="112" font-weight="500" hl="left2b">Left: $160,000</text><text x="1280" y="156" class="ax">This year's costs</text></g>
note @why Lumber costs more every year ;; So it matters __@why2* which costs are left in the pile__
```

[kod] Here are Kodiak's boards for the year, [gri] and here are Grizzly's. Each yard sold the same number, and each has the same number left. [why] But lumber gets more expensive every year. So what matters is [why2] which costs stay with the boards in the pile. [lif] Kodiak uses LIFO, which means last in, first out. [sold] The newest, highest costs go to cost of goods sold, and that's [soldb] $770,000. [left] The boards in the pile keep the costs from years ago, [leftb] only $100,000. [fif] Grizzly uses FIFO, first in, first out. [sold2] The oldest costs go out first, and that's [sold2b] $750,000. [left2] The pile keeps this year's costs, [left2b] $160,000. So it's the same pile of boards, with [ti1] different costs on it.

## What that does to the ratios (looks)

```screen
# LIFO makes the margin look __@ti1 lower__
table Gross margin | Grizzly Inc., FIFO | Kodiak Corp., LIFO
- @a1 Sales | $1,000,000 | $1,000,000
- @a2 Cost of goods sold | 750,000 | __@a2b=black 770,000__
- @a3 Gross profit | $250,000 | $230,000
- @a4 (total) ÷ sales | __@a4b 25%__ | __@a4c=yellow* 23%__
--- @tu
# And the turnover look __@ti2 faster__
[left 32]
image forklift 1:1 w=380
[right]
cap @b0 Cost of goods sold ÷ average inventory
eq @b1 Grizzly Inc.: $750,000 | @b2 ÷ $150,000 | @b3 = ((@b3b=black 5.0))
eq @b4 Kodiak Corp.: $770,000 | @b5 ÷ $100,000 | @b6 = ((@b6b 7.7))
text @b7 Nobody at Kodiak Corp. is __@b7b* moving boards any faster__
--- @cu
# And the current ratio look __@ti3 weaker__
stack max=300 Current assets, Grizzly Inc.
- @c1 gray 140 $140,000 ;; Cash and receivables
- @c2 green 160 __@c2b $160,000__ ;; Inventory
stack max=300 Current assets, Kodiak Corp.
- @c3 gray 140 $140,000 ;; Cash and receivables
- @c4 green 100 __@c4b $100,000__ ;; Inventory
text @c5 Each owes $150,000: __@c5b 2.0__ for Grizzly Inc., __@c5c 1.6__ for Kodiak Corp.
```

Now go back to the three ratios. [a1] Each yard has $1,000,000 of sales. [a2] Kodiak's cost of goods sold is [a2b] higher, because it has the newest prices in it. [a3] So its gross profit is lower, and its margin is [a4] [a4c] 23%, and [a4b] not 25%. That's all that [ti1] lower margin means. [tu] Next, turnover. [b0] That's cost of goods sold, divided by average inventory. [b1] For Grizzly, it's $750,000, [b2] divided by $150,000, [b3] and that's [b3b] 5.0. [b4] For Kodiak, it's $770,000, [b5] divided by only $100,000, [b6] and that's [b6b] 7.7. It looks [ti2] faster because you're dividing by old, low costs. [b7] Nobody in that warehouse is [b7b] moving boards any faster. [cu] And the current ratio. [c1] Grizzly has $140,000 in cash and receivables, [c2] and [c2b] $160,000 of inventory. [c3] Kodiak has the same cash and receivables, [c4] but only [c4b] $100,000 of inventory on its books. [c5] Each of them owes $150,000. So you get [c5b] 2.0 for Grizzly, and [c5c] 1.6 for Kodiak, which [ti3] looks weaker.

## The number in the notes (reserve)

```screen
# Move one of them, so that __@ti0 both use FIFO__
[left 38]
image warehouse 1:1 w=440
[right]
list
- (x@no1+0.6) @no1 Grizzly Inc. to LIFO ;; Its report has no old costs
- (v@ye1+0.6) @ye1 Kodiak Corp. to FIFO ;; It tells you the difference
--- @nt
# Kodiak Corp. gives you the number __@ti1 in its notes__
[left 54]
doc Kodiak Corp. ;; Note: inventory
- @n1 LIFO reserve, end of Year 1 | __@n1b $40,000__
- @n2 LIFO reserve, end of Year 2 | __@n2b $60,000__
[right]
text @def The __@def1* LIFO reserve__: inventory under FIFO, __@def2 minus inventory under LIFO__
--- @add
# On the balance sheet, __@ti2* add the whole reserve__
columns h=430 $ stacked
- (legend) gray Inventory on the balance sheet
- (legend) green LIFO reserve
- @g1 Grizzly Inc. | 160,000
- @k1 Kodiak Corp. | 100,000 | @k2 60,000
text @k3 The same pile now has __@k3b the same cost__
```

So how do you compare them? Move one yard, so that [ti0] both use the same method. [no1] You can't move Grizzly to LIFO, because its report doesn't give you its old costs. [ye1] But you can move Kodiak to FIFO, because it tells you the difference. [nt] The number is [ti1] in its notes. [def] It's called [def1] the LIFO reserve. That's what the inventory would be under FIFO, [def2] minus what it is under LIFO. [n1] It was [n1b] $40,000 at the end of Year 1, [n2] and it's [n2b] $60,000 at the end of Year 2. [add] So start with the balance sheet. [g1] Here's Grizzly's pile, at $160,000. [k1] Here's Kodiak's, at $100,000. [k2] Add Kodiak's reserve of $60,000, [ti2] the whole reserve, [k3] and the same pile has [k3b] the same cost.

## Cost of goods sold, and the change (cogs)

```screen
# Cost of goods sold moves by __@ti1 this year's change__
stack max=60000 The reserve at the end of Year 2: $60,000
- @old gray 40000 __@oldb $40,000__ ;; Built up before this year
- @new green 20000 __@newb* $20,000__ ;; Added this year
table Kodiak Corp.'s cost of goods sold | Amount
- @c1 Under LIFO | __@c1b $770,000__
- @c2 The increase in the reserve | __@c2b (20,000)__
- @c3 (total) On a FIFO basis | __@c3b* $750,000__
--- @tr
# Taking off all $60,000 is __@ti2=yellow the trap__
table Take off | Cost of goods sold | Gross margin
- @t1 The whole reserve, $60,000 | __@t1b=yellow $710,000__ | __@t1c=yellow 29%__
- @t2 The increase, $20,000 | __@t2b $750,000__ | __@t2c* 25%__
--- @both
# Now the two yards __@ti3* match__
table Kodiak Corp. | As reported | On a FIFO basis | Grizzly Inc.
- @f1 Gross margin | 23% | __@f1b 25%__ | __@f1c 25%__
- @f2 Inventory turnover | 7.7 | __@f2b 5.0__ | __@f2c 5.0__
- @f3 Current ratio | 1.6 | __@f3b 2.0__ | __@f3c 2.0__
text @f4 Average inventory: ($140,000 + $160,000) ÷ 2 = __@f4b $150,000__
--- @dn
# The reserve can __@ti4 go down__, too
[left 38]
image old-and-new-stock 1:1 w=440
[right]
list
- @d1 The reserve went up: // __@d1b subtract__ the increase
- @d2 The reserve went down: // __@d2b* add__ the decrease
text @d3 Prices fell, or __@d3b old boards were sold__
```

Now the income statement, and here's where people slip. The reserve is $60,000, but [old] [oldb] $40,000 of it was already there when the year began. Those costs went through earlier years. [new] Only [newb] $20,000 was added this year, [ti1] and only that much went through this year's cost of goods sold. [c1] So take the [c1b] $770,000 that Kodiak reported, [c2] subtract the [c2b] $20,000 increase, [c3] and you get [c3b] $750,000, the same as Grizzly's. [tr] The exam sets [ti2] a trap here. [t1] If you take off the whole reserve, you get [t1b] $710,000, and a gross margin of [t1c] 29%, and that's too high. [t2] Take off the increase, and it's [t2b] $750,000, [t2c] and 25%. [both] So do the ratios again. [f1] Kodiak's gross margin goes to [f1b] 25%, [f1c] just like Grizzly's. [f2] For the turnover, you need the average inventory, with the reserve added at both ends. [f4] That's $140,000 and $160,000, [f4b] so the average is $150,000, [f2b] and the turnover is 5.0, [f2c] like Grizzly's. [f3] And if you leave taxes aside, the current ratio is [f3b] 2.0, [f3c] and that's the same, too. So the two yards [ti3] match. [dn] One more rule. The reserve can [ti4] go down, too. [d1] When it goes up, you [d1b] subtract the increase from cost of goods sold, as we did. [d2] When it goes down, you [d2b] add the decrease. [d3] That happens when prices fall, or when a company [d3b] sells off its old boards.

## One rents, and one owns (lease)

```screen
# One __@ti0 borrowed and bought__, and one rents
buckets h=230
- @y1 ![building-with-its-debt] Grizzly Inc.
  - @y2 Borrowed money, // and __@y2b bought its yard__
- @y3 ![sublease] Kodiak Corp.
  - @y4 Signed an operating lease, // and __@y4b rents its yard__
text @y5 Each has __@y5b $250,000__ of gross profit, on FIFO
--- @sp
# Each yard costs $100,000 a year, __@ti1 in different lines__
stack max=250 Grizzly Inc. borrowed money and bought its yard
- @w1 gray 100 $100,000 ;; Wages
- @dep green 60 __@depb $60,000__ ;; Depreciation
- @int green 40 __@intb $40,000__ ;; Interest
- @pb dark 50 __@pbb $50,000__ ;; Pretax income
stack @kod max=250 Kodiak Corp. rents its yard
- @w2 gray 100 $100,000 ;; Wages
- @rent green 100 __@rentb $100,000__ ;; Operating lease cost
- @pk dark 50 __@pkb $50,000__ ;; Pretax income
--- @ebi
# EBITDA leaves out __@ti2 only one of them__
cap @e0 Earnings before __@e0b interest, taxes, depreciation, and amortization__
table The cost of the yard | In EBITDA? | EBITDA
- @e1 Grizzly Inc.: depreciation and interest | __@e1a Left out__ | __@e1b $150,000__
- @e2 Kodiak Corp.: rent | __@e2a=yellow Still taken off__ | __@e2b=yellow $50,000__
--- @fix
# Add the rent back, and you have __@ti3* EBITDAR__
bridge h=400 $
- @r1 (start) Kodiak Corp.'s // EBITDA | 50000
- @r2 Operating // lease cost | +100000
- @r3 (total) Kodiak Corp.'s // EBITDAR | ((@r3b 150000))
- @r4 (total) Grizzly Inc.'s // EBITDA | ((@r4b=black 150000))
```

There's one more difference between these two, and it's the yard itself. [y1] Grizzly [ti0] borrowed money, [y2] and [y2b] bought its yard. [y3] Kodiak signed an operating lease, [y4] so it [y4b] rents. [y5] Once both are on FIFO, each has [y5b] $250,000 of gross profit. [sp] So see what each yard costs. [w1] Grizzly pays $100,000 in wages. Its yard shows up as [dep] [depb] $60,000 of depreciation, [int] and [intb] $40,000 of interest. [pb] That leaves [pbb] $50,000. [kod] Kodiak [w2] pays the same wages. [rent] Its lease costs [rentb] $100,000. [pk] So that leaves [pkb] $50,000, too. The yards cost the same, but the costs are [ti1] in different lines. [ebi] And that matters, because analysts like to compare EBITDA. [e0] That's earnings before [e0b] interest, taxes, depreciation, and amortization. [e1] So for Grizzly, EBITDA [e1a] leaves out the whole cost of the yard, and it's [e1b] $150,000. [e2] For Kodiak, [e2a] it doesn't, because rent isn't one of those letters. Kodiak's EBITDA is only [e2b] $50,000. EBITDA [ti2] leaves out only one of them. [fix] So add the rent back. [r1] Start with Kodiak's $50,000, [r2] add $100,000 of operating lease cost, [r3] and you get [r3b] $150,000. [r4] That's [r4b] the same as Grizzly's. It's called [ti3] EBITDAR, and the R is for rent.

## Check the kind of lease (kinds)

```screen
# Add back __@ti1 operating lease cost__ only
table Kind of lease | How the cost shows | In EBITDA?
- @o1 Operating lease | One lease cost, // in operating expenses | __@o1b* Yes, so add it back__
- @o2 Finance lease | Amortization // and interest | __@o2b=yellow* No, it is already out__
--- @dbl
# One company can have __@ti2 both kinds__
[left 34]
image truck 1:1 w=400
[right]
table Kodiak Corp. | Amount
- @m1 EBITDA | $50,000
- @m2 Operating lease: the yard | __@m2b 100,000__
- @m3 Finance lease: the trucks | __@m3b=yellow 0__
- @m4 (total) EBITDAR | __@m4b* $150,000__
```

But look at the kind of lease before you add anything. [o1] An operating lease has one lease cost, in operating expenses. EBITDA still has that cost in it, [o1b] so you add it back. [o2] The cost of a finance lease is amortization and interest, [o2b] so EBITDA has already left it out. [ti1] Add back operating lease cost only. [dbl] Say that Kodiak has [ti2] both kinds, because it also leases some trucks with a finance lease. [m1] Its EBITDA is still $50,000. [m2] You add [m2b] $100,000 for the yard. [m3] And for the trucks, you add [m3b] nothing. [m4] So EBITDAR is [m4b] $150,000. If you added the cost of the trucks, you'd count it twice.

## Before you compare anybody (before)

```screen
# Take out the method, and __@ti1 what is left is real__
fork
- @q1 Do both count inventory the same way? | @a1 No > Use the __@a1b LIFO reserve__
- @q2 Do both rent, or do both own? | @a2 No > Use __@a2b EBITDAR__
- @q3 Are their other methods alike? | @a3 No > Adjust, __@a3b or say so__
- @fin (end) The gap that is left is __@finb* how they are run__
--- @life
# Other methods can do __@ti2 the same thing__
table The same truck, for $50,000 | Written off over | Depreciation each year
- @u1 One company | 5 years | __@u1b $10,000__
- @u2 The other | 10 years | __@u2b $5,000__
text @u3 The second one looks __@u3b=yellow more profitable__, and it is not
--- @who
# Then pick __@ti3 a fair match__
table Compare a company with | This is called
- @k1 Its own branches, or its own past | __@k1b Internal__ benchmarking
- @k2 Its competitors, or the industry average | __@k2b External__ benchmarking
- @k3 Whoever is best at one job, in any industry | __@k3b Functional__ benchmarking
text @k4 Look for __@k4b the same business__, in __@k5* the same kinds of places__
```

So before you compare a company with a competitor, or with the average of its industry, ask three questions. [q1] Do both count inventory the same way? [a1] If not, use [a1b] the LIFO reserve. [q2] Do both rent, or do both own? [a2] If not, use [a2b] EBITDAR. [q3] And are their other methods alike? [a3] If not, adjust for it if you can, [a3b] and say so if you can't. [fin] Once you've taken out the methods, [ti1] the gap that's left is real. It's [finb] how they're run, and that's the part to write about. [life] Here's an example of [ti2] those other methods. Two companies buy the same truck for $50,000. [u1] One writes it off over 5 years, so that's [u1b] $10,000 a year. [u2] The other uses 10 years, and that's [u2b] $5,000. [u3] So the second one looks [u3b] more profitable, and it's the same truck. [who] You also need [ti3] a fair match, and comparing like this is called benchmarking. [k1] If you compare a company with its own branches, or its own past, that's [k1b] internal. [k2] With its competitors, or the industry average, it's [k2b] external. [k3] And if you take one job, such as shipping, and compare it with whoever does that best in any industry, it's [k3b] functional. [k4] When you look outside, pick [k4b] the same business, in the same kinds of places. Margins can be different [k5] in another country for that reason alone.

## What to remember (recap)

```screen
# When prices rise, __@ti1 a LIFO company looks like this__
recap
- @r1 :chart-pie: Gross margin | Looks __@r1c* lower__
- @r2 :refresh-cw: Inventory turnover | Looks __@r2c* faster__
- @r3 :scale: Current ratio | Looks __@r3c* weaker__
- @r4 :package: Fix the inventory | Add __@r4c* the whole reserve__
- @r5 :receipt: Fix cost of goods sold | Subtract __@r5c* this year's increase__
- @r6 :key: One rents, one owns | Add back __@r6c* operating lease cost__
```

Here's what to remember. When prices are rising, [ti1] a LIFO company has [r1] a gross margin that looks [r1c] lower, [r2] a turnover that looks [r2c] faster, [r3] and a current ratio that looks [r3c] weaker. [r4] To fix the inventory, add [r4c] the whole reserve. [r5] To fix cost of goods sold, subtract [r5c] only this year's increase. [r6] And if one company rents and the other owns, add back [r6c] the operating lease cost.

## Where to go next (outro)

[links] So before you praise a company, or worry about it, check how it counts. [next] In the next video, a company's return on equity jumps in one year, and it didn't get any better at anything. We'll take the ratio apart, and see what moved. [date] Meet us there.
