---
number: 10.14
title: Three ways to change // a contract
subtitle: Separate contract, fresh start, or catch-up
bear: biplane
voice: Rob
spoken: shine
strip: Combine | Separate | Fresh start | Catch-up
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## One contract, three possible forks (hook)

```screen
# A midstream change takes __@ti1 one of three paths__
[left 42]
image contract-modification-fork 4:3 w=540
[right]
big @h1 Under ASC 606, a modification // depends on what is distinct
list plain
- @h2 Path 1: __@h2b* Separate contract__
- @h3 Path 2: __@h3b* Prospective fresh start__
- @h4 Path 3: __@h4b* Cumulative catch-up__
--- @why
# Pick the wrong path, and __@ti2=yellow revenue lands wrong__
[left 38]
image signing 1:1 w=450
[right]
list plain
- @w1 Revenue shifts into __@w1b the wrong year__
- @w2 Past revenue gets __@w2b=yellow rewritten by mistake__
- @w3 Sometimes two papers must first // __@w3b* combine into one__
```

Customers rarely leave an agreement untouched from start to finish. [h1] Under ASC 606, a contract modification takes [ti1] one of three paths based on what is distinct and how the change is priced. [h2] Path one treats the change as a [h2b] separate contract. [h3] Path two gives everything remaining a [h3b] prospective fresh start. [h4] Path three stays inside the existing contract with a [h4b] cumulative catch-up. [why] Pick the wrong branch, and [ti2] revenue lands in the wrong place: [w1] sales shift into [w1b] the wrong period, [w2] or prior results get [w2b] rewritten by mistake. [w3] And first, two papers signed near the same time sometimes have to [w3b] combine into one contract. [title] In this video, we'll check [combine] contract combination, walk through [fork] the two-question test, trace Grizzly Robotics across [separate] a separate contract, [prospective] a prospective blend, and [catchup] a cumulative catch-up, then put [compare] all three paths side by side.

## When two contracts must combine first (combine)

```screen
strip 1
# Two papers signed __@ti1 three days apart__
[left 46]
doc Contract A ;; January 2, Year 1
- @c1 Sorting arm | $15,000
- @c1b Standalone price | $60,000
[right]
doc Contract B ;; January 5, Year 1
- @c2 Two-year tuning | $65,000
- @c2b Standalone price | $20,000
--- @tst
# Combine if __@ti2 any one test__ is met
[left 36]
image contract 1:1 w=430
[right]
big @t0 Same customer, near the same time
list numbers
- @t1 Negotiated as __@t1b* a single package__
- @t2 One price __@t2b* depends on the other__
- @t3 Promises form __@t3b* one obligation__
--- @stk
strip done 1 @s4 Combined
# Combining fixes __@ti3 the split of $80,000__
stack max=80000 Stated on the two papers: $80,000
- @s1 gray 15000 __@s1b $15,000__ ;; Arm
- @s2 gray 65000 __@s2b $65,000__ ;; Tuning (2 years)
stack @s3 max=80000 Combined by standalone prices (75% / 25%)
- @s4 green 60000 __@s4b $60,000__ ;; Arm
- @s5 gray 20000 __@s5b $20,000__ ;; Tuning ($10,000/yr)
--- @imp
# Year 1 revenue jumps by __@ti4 $22,500__
columns h=350 $
- (legend) gray Kept apart ($15,000 + $32,500)
- (legend) green Combined ($60,000 + $10,000)
- @m1 Year 1 revenue | ((@m1b=black 47500)) | ((@m1c 70000))
- @m2 Year 2 revenue | ((@m2b=black 32500)) | ((@m2c 10000))
text @m3 Same $80,000 total, but __@m3b* timing changes completely__
```

Start with contract combination: Grizzly Robotics signs [ti1] two contracts with the same buyer three days apart. [c1] On January 2, Year 1, Contract A sells a sorting arm for $15,000, [c1b] even though it sells alone for four times as much. [c2] On January 5, Contract B sells two years of cloud tuning for $65,000, [c2b] when its standalone price is far lower. Neither price makes economic sense on its own. [tst] [t0] For contracts with the same customer entered near the same time, combine them if [ti2] any one of three tests applies: [t1] negotiated as [t1b] one commercial package, [t2] one price [t2b] depends on the price or performance of the other, [t3] or the promises form [t3b] one single obligation. Here, the cheap arm depends directly on the overpriced tuning. [stk] Combine them into one deal. [s1] Kept apart, the arm shows [s1b] only $15,000 [s2] and tuning takes [s2b] $65,000. [s3] Combined on standalone prices, [ti3] the split becomes 75% and 25%: [s4] [s4b] $60,000 goes to the arm at delivery, [s5] and [s5b] $20,000 spreads over two years of tuning. [imp] Watch Year 1: [m1] kept apart reports [m1b] $47,500; combined lifts Year 1 [ti4] by $22,500 to [m1c] $70,000. [m2] Year 2 drops from [m2b] $32,500 to [m2c] $10,000. [m3] Same cash total, [m3b] completely different timing across years.

## Two questions decide every modification (fork)

```screen
# Ask __@ti1 two questions__, in strict order
fork
- @q1 Added goods distinct, and priced // at __@q1b* standalone selling price__? | @y1 Yes > Separate contract ;; Old deal untouched
- @q2 Remaining goods distinct from // __@q2b* what was already delivered__? | @y2 Yes > Prospective ;; Blend remaining pool
- @q3 (end) __@q3b* Cumulative catch-up__ (adjust today)
--- @ord
# Grizzly Robotics Inc.'s __@ti2 1,000-sensor contract__
[left 38]
image factory-machine 1:1 w=460
[right]
big @o0 Original deal signed January 1, Year 1
list plain
- @o0a __@o0b 1,000 distinct sensors__ at $100 each
- @o0c Total original price: __@o0d $100,000__
- @o0e Each sensor transfers at __@o0f delivery__
--- @stat
# Status on __@ti4 June 30, Year 1__
stack max=1000 Halfway through Year 1
- @o1 gray 400 __@o1b 400 delivered__ ;; $40,000 revenue booked
- @o2 green 600 __@o2b 600 still to come__ ;; $60,000 remaining
text @o3 First 400 sensors are already __@o3b satisfied and recorded__
--- @cal
# On July 1, the buyer adds __@ti3 200 sensors__
[left 38]
image phonecall 1:1 w=460
[right]
big @k1 Same distinct robotic sensors
list plain
- @k2 Standalone selling price (SSP) on July 1: // __@k2b* $85 a sensor__
- @k3 Second half of Year 1: __@k3b 500 sensors__ delivered
- @k4 Year 2: final __@k4b 300 sensors__ delivered
```

Now turn to modifying a live contract. Whenever scope or price changes, ask [ti1] two questions in strict order. [q1] First, are the added goods distinct, and does the price increase by their [q1b] standalone selling price? [y1] If yes, record a separate contract and leave the old deal untouched. [q2] If no, ask whether everything remaining is distinct from [q2b] what was already delivered. [y2] If yes, go prospective: treat the old contract as terminated and start fresh for everything left. [q3] If no, stay inside the original contract with a [q3b] cumulative catch-up adjustment today. [ord] Trace Grizzly Robotics across this fork. [o0] On January 1, Year 1, it signs [ti2] a sensor contract: [o0a] [o0b] 1,000 distinct robotic sensors at $100 each, [o0c] a [o0d] $100,000 deal [o0e] recognized as each unit reaches [o0f] delivery. [stat] Check [ti4] June 30 status: [o1] [o1b] 400 sensors are delivered and booked, [o2] leaving [o2b] 600 undelivered. [o3] Those first 400 are [o3b] already satisfied and closed out. [cal] On July 1, the buyer calls to add [ti3] 200 more of the same [k1] distinct sensors. [k2] Today's standalone selling price, or {SSP|S S P}, has dropped to [k2b] $85. [k3] Grizzly ships [k3b] 500 sensors in the second half [k4] and the last [k4b] 300 in Year 2.

## Path 1: a separate contract (separate)

```screen
strip 2
# Priced at $85, the 200 units stand __@ti1 on their own__
[left 38]
image price-list 1:1 w=440
[right]
big @p0 Buyer pays __@p0b $85 each__ ($17,000)
list
- (v@p1) @p1 Added sensors are __@p1b distinct__
- (v@p2) @p2 $85 matches today's __@p2b* standalone price__
- (v@p3) @p3 Old deal stays __@p3b untouched at $100__
--- @sep
# Today's SSP counts, __@ti2 not the old price__
stack max=1200 Two separate contracts side by side
- @e1 gray 400 $100 each ;; 400 done (Contract 1)
- @e2 gray 600 __@e2b $100 each__ ;; 600 left (Contract 1)
- @e3 green 200 __@e3b $85 each__ ;; 200 new (Contract 2)
text @e4 SSP may reflect __@e4b lower selling costs__ on a repeat order
--- @je1
# Second half of Year 1: __@ti3 500 old sensors__
[left 38]
image delivery-truck 1:1 w=440
[right]
journal July to December, Year 1
- @j1 Dr __@j1b Accounts receivable__ | 50,000
- @j2 Cr __@j2b* Sales revenue__ | 50,000
text @j3 500 Contract 1 sensors × $100 = __@j3b $50,000__
--- @y2s
# Year 2 finishes __@ti5 both separate contracts__
big @s0 Remaining 300 sensors delivered in Year 2
eq @s1 Old: 100 × $100 = $10,000 | @s2 + New: 200 × $85 = $17,000
eq @s3 Year 2 total | @s4 = ((@s5 **$27,000**))
--- @st1
strip done 2 @u3 $90,000 Y1
# Path 1 revenue across __@ti4 Year 1 and Year 2__
statement Grizzly Robotics Inc. ;; Path 1: separate contract | Year 1 | Year 2
- @u1 > First half: 400 × $100 | $40,000 | -
- @u2 > Second half: 500 × $100 | 50,000 | -
- @u4 > Year 2: 100 × $100 + 200 × $85 | - | ((@u4b $27,000))
- (total) @u3 Total revenue ($117,000) | ((@u3b $90,000)) | $27,000
```

Test Path one first. [p0] Suppose the buyer agrees to pay [p0b] $85 for each added sensor. Check both tests carefully: [p1] each added sensor is [p1b] distinct, [p2] and the new price matches today's [p2b] standalone selling price. [p3] That means the 200 units stand [ti1] on their own, leaving Contract 1 [p3b] untouched at $100. [sep] Watch a common exam trap: [e1] [e2] Contract 1 stays at [e2b] $100 [e3] while Contract 2 uses [e3b] $85. Even when today's price is below the old contract rate, [ti2] today's {SSP|S S P} is what counts, [e4] reflecting [e4b] lower selling costs on a repeat order. [je1] In the second half of Year 1, Grizzly delivers [ti3] 500 Contract 1 sensors: [j1] debit [j1b] receivables [j2] and credit [j2b] sales revenue [j3] for [j3b] $50,000. [y2s] In Year 2, [s0] Grizzly [ti5] finishes both separate contracts: [s1] 100 remaining old sensors [s2] plus 200 new sensors [s3] [s4] equal [s5] $27,000. [st1] Across [ti4] both years, [u1] first-half sales plus [u2] second-half sales bring Year 1 [u3] to [u3b] $90,000, [u4] and Year 2 adds [u4b] $27,000.

## Path 2: a prospective fresh start (prospective)

```screen
strip 3
# Cut the added price to $60, and __@ti1=yellow Path 1 fails__
[left 38]
image signing 1:1 w=440
[right]
big @f0 Buyer pays only __@f0b $60 each__ ($12,000)
list
- (v@f1) @f1 Added 200 sensors are distinct
- (x@f2) @f2 $60 is __@f2b=yellow below the $85 SSP__
- (v@f3) @f3 Remaining 800 are distinct from // __@f3b the first 400__
text @f4 Result: __@f4b* prospective method__ (fresh start)
--- @pl
# Pool everything __@ti2 not yet delivered__
[left 36]
image scale 1:1 w=430
[right]
table Remaining pool on July 1 | Units | Total
- @g1 Old left (× $100) | 600 | ((@g1b=black $60,000))
- @g2 Added (× $60) | 200 | ((@g2b=black 12,000))
- (total) @g3 Pooled total | 800 | ((@g3b $72,000))
--- @bl
# Every remaining sensor earns __@ti3* $90 of revenue__
eq @b1 $72,000 ÷ 800 sensors | @b2 = ((@b3 **$90 each**))
stack max=1200 Blended going forward
- @b4 gray 400 __@b4b $100 each__ ;; First 400: untouched
- @b5 green 800 __@b5b $90 each__ ;; Remaining 800: blended
text @b6 Past revenue ($40,000) __@b6b* is never adjusted__
--- @je2
# Billing $100 while earning $90 creates __@ti4 a liability__
journal July to December, Year 1 (500 delivered)
- @d1 Dr __@d1b Accounts receivable__ | 50,000
- @d2 Cr __@d2b* Sales revenue__ | 45,000
- @d3 Cr __@d3b Contract liability__ | 5,000
text @d4 Billed 500 × $100; earned 500 × $90; __@d4b $5,000__ deferred
--- @clt
# Watch the __@ti8 contract liability__ unwind in Year 2
tacct Contract liability
- @c1 right Year 1 over-billing (500 × $10) | 5,000
- @c2 left Year 2 release ($22,000 billed, $27,000 earned) | 5,000
- @c3 right (total) End of Year 2 | ((@c3b 0))
--- @je2b
# Year 2 clears the liability __@ti9 on final delivery__
journal Year 2 (final 300 sensors delivered)
- @z1 Dr __@z1b Accounts receivable__ | 22,000
- @z2 Dr __@z2b Contract liability__ | 5,000
- @z3 Cr __@z3b* Sales revenue__ | 27,000
text @z4 Billed 100 × $100 + 200 × $60; earned 300 × $90
--- @st2
strip done 3 @x3 $85,000 Y1
# Path 2 on __@ti5 both financial statements__
statement Grizzly Robotics Inc. ;; Path 2: prospective | Year 1 | Year 2
- (label) Income statement
- @x1 > First half: 400 × $100 | $40,000 | -
- @x2 > After change: blended at $90 | 45,000 | ((@x2b $27,000))
- (total) @x3 Total revenue ($112,000) | ((@x3b $85,000)) | $27,000
- (label) Balance sheet, December 31
- @x4 > Contract liability | ((@x4b $5,000)) | $0
--- @trp1
# Old prices first shifts __@ti6=yellow $5,000 too early__
columns h=340 $
- (legend) green Right: $90 blended
- (legend) gray Mistake: $100 first, then $60
- @r1 Year 1 revenue | ((@r1b 85000)) | ((@r1c=black 90000))
- @r2 Year 2 revenue | ((@r2b 27000)) | ((@r2c=black 22000))
text @r3 Overstates Year 1 by __@r3b=yellow $5,000__ and understates Year 2
--- @trp2
# Two more traps __@ti7=yellow to avoid__ on Path 2
buckets h=190
- @v1 ![price-list] Using the $85 SSP
  - @v1b 500 × $85 = __@v1c=yellow $42,500__
  - @v1d Revenue uses contract price, not SSP
- @v2 ![torn-contract] Averaging all 1,200 units
  - @v2b $112,000 ÷ 1,200 = __@v2c=yellow $93.33__
  - @v2d Never rewrite the first 400 units
```

Now change one number. [f0] Suppose the buyer negotiates a steep discount and pays only [f0b] $60 each for the 200 added sensors. Run the fork again. [f1] The added units are still distinct, [f2] yet $60 sits [f2b] well below the $85 {SSP|S S P}, so [ti1] Path one fails. [f3] Move to question two: all 800 remaining sensors are distinct from [f3b] the first 400 already delivered. [f4] That triggers the [f4b] prospective method, starting fresh for everything left. [pl] Pool everything [ti2] undelivered: [g1] 600 old units at $100 make [g1b] $60,000, [g2] plus 200 new at $60 make [g2b] $12,000, [g3] pooling [g3b] $72,000 across 800 remaining sensors. [bl] [b1] Divide that pool by 800 [b2] so every remaining unit earns [b3] [ti3] $90 of revenue. [b4] The first 400 stay untouched at [b4b] $100; [b5] all 800 remaining earn [b5b] $90. [b6] Past revenue [b6b] is never adjusted. [je2] Now ship 500 sensors in the second half. [d1] Billing the original invoice schedule debits [d1b] receivables for $50,000, [d2] while blended revenue is only [d2b] $45,000. [d3] That gap builds [ti4] a [d3b] contract liability, [d4] deferring [d4b] $5,000 of excess billing. [clt] Watch it [ti8] unwind across the T account: [c1] Year 1 adds $5,000; [c2] Year 2 releases it as the discounted units ship, [c3] ending at [c3b] zero. [je2b] Record [ti9] Year 2's final 300 units: [z1] debit [z1b] receivables for $22,000, [z2] clear [z2b] the $5,000 liability, [z3] and credit [z3b] sales revenue for $27,000, [z4] matching 300 units at $90. [st2] On [ti5] both statements, [x1] [x2] Year 1 totals [x3] [x3b] $85,000 [x4] with a [x4b] $5,000 liability, and Year 2 earns [x2b] $27,000. [trp1] Watch the exam's favorite error, using old prices first: [r1] Year 1 rises from [r1b] $85,000 to [r1c] $90,000 [r2] while Year 2 drops from [r2b] $27,000 to [r2c] $22,000, [r3] shifting [ti6] [r3b] $5,000 too early. [trp2] Dodge [ti7] two more traps too: [v1] never multiply by the $85 {SSP|S S P} [v1b] for [v1c] $42,500, because [v1d] contract consideration drives revenue; [v2] and never average all 1,200 units [v2b] at [v2c] $93.33, because [v2d] prospective never rewrites past deliveries.

## Path 3: a cumulative catch-up (catchup)

```screen
strip 4
# One custom building is __@ti1 one single obligation__
[left 38]
image warehouse 1:1 w=460
[right]
big @w0 Custom automated warehouse, Year 1
list plain
- @w1 Original contract price: __@w1b $1,000,000__
- @w2 Estimated total cost: __@w2b $800,000__
- @w3 Year 1 costs: __@w3b $400,000__ (50% done)
- @w4 Year 1 revenue booked: __@w4b* $500,000__
--- @add
# Adding an integrated wing triggers __@ti2 a catch-up__
[left 38]
image builder 1:1 w=450
[right]
big @a0 January 2, Year 2 modification
list
- (x@a1) @a1 Integrated into __@a1b one structure__
- (x@a2) @a2 Remaining work is __@a2b=yellow not distinct__
- @a3 Price rises __@a3b +$200,000__ to $1,200,000
- @a4 Estimated cost rises __@a4b +$200,000__ to $1,000,000
--- @rec
# Recompute progress from __@ti3 day one__
table Custom warehouse | Before | After change
- @t1 Contract price | $1,000,000 | ((@t1b=black $1,200,000))
- @t2 Estimated total cost | 800,000 | ((@t2b=black 1,000,000))
- @t3 Progress ($400,000 ÷ cost) | 50% | ((@t3b 40%))
- (total) @t4 Cumulative revenue | $500,000 | ((@t4b $480,000))
text @t5 Adjustment today: $480,000 - $500,000 = __@t5b=yellow -$20,000__
--- @je3
strip done 4 @n2 -$20,000
# A catch-up can __@ti4=yellow reduce revenue today__
[left 36]
image ledger 1:1 w=420
[right]
journal January 2, Year 2
- @n1 Dr __@n1b=yellow* Revenue__ | 20,000
- @n2 Cr __@n2b Contract asset__ | 20,000
text @n3 Recorded in __@n3b Year 2__; never restate __@n3c=yellow Year 1__
--- @up
# Add $350,000 instead, and __@ti5 it flips upward__
table Same 40% progress, higher price | Before | After change
- @y1 Contract price (+$350,000) | $1,000,000 | ((@y1b=black $1,350,000))
- @y2 Progress ($400,000 ÷ $1,000,000) | 50% | 40%
- (total) @y3 Cumulative revenue | $500,000 | ((@y3b $540,000))
text @y0 Cumulative revenue rises by __@y0b* $40,000__ immediately
--- @je4
# Record the __@ti6 $40,000 upward catch-up__
[left 36]
image receipts 1:1 w=420
[right]
journal January 2, Year 2 (higher price)
- @y4 Dr __@y4b Contract asset__ | 40,000
- @y5 Cr __@y5b* Revenue__ | 40,000
text @y6 Recognized on the __@y6b modification date__ in Year 2
--- @dir
# Both catch-ups start from __@ti7 Year 1's $500,000__
columns h=340 $
- (legend) gray Before modification (50% done)
- (legend) green After modification (40% done)
- @d1 Added price +$200,000 | 500000 | ((@d1b=black 480000))
- @d2 Added price +$350,000 | 500000 | ((@d2b 540000))
text @d3 Same 40% progress: __@d3b -$20,000__ down vs. __@d3c +$40,000__ up
```

Now look at Path three, where starting over is impossible. [w0] Grizzly Robotics is building one custom warehouse, [ti1] a single obligation satisfied over time using cost-to-cost progress. [w1] Original price is [w1b] $1,000,000, [w2] with an estimated total cost of [w2b] $800,000. [w3] Year 1 costs of [w3b] $400,000 put the building halfway done, [w4] booking [w4b] $500,000 of Year 1 revenue. [add] [a0] On January 2, Year 2, the buyer adds an integrated cold-storage wing tied into the same framing. [a1] Built into [a1b] one structure, [a2] remaining work is [a2b] not distinct from work already completed, forcing [ti2] a cumulative catch-up. [a3] Price rises [a3b] $200,000, [a4] and total estimated cost rises [a4b] $200,000 too. [rec] Recompute the contract [ti3] from day one. [t1] Price climbs to [t1b] $1,200,000; [t2] estimated cost climbs to [t2b] $1,000,000. [t3] Prior costs spent now equal only [t3b] 40%. [t4] Forty percent of the updated price is [t4b] $480,000, [t5] leaving a [t5b] $20,000 reduction today. [je3] Yes, a catch-up can [ti4] reduce revenue: [n1] debit [n1b] revenue [n2] and credit [n2b] contract asset. [n3] Book the drop in [n3b] Year 2, and never restate [n3c] Year 1. [up] Flip the direction: [y1] if the buyer instead added $350,000, lifting price to [y1b] $1,350,000 at [y2] 40% complete, [y3] cumulative revenue reaches [y3b] $540,000, [y0] [ti5] rising [y0b] $40,000 right away. [je4] Record [ti6] that upward catch-up immediately: [y4] debit [y4b] contract asset [y5] and credit [y5b] revenue [y6] right on the [y6b] modification date. [dir] Compare both outcomes [ti7] against Year 1: [d1] the smaller add-on pulls revenue down to [d1b] $480,000, [d2] while the larger add-on lifts it to [d2b] $540,000, [d3] swinging from [d3b] negative $20,000 to [d3c] positive $40,000.

## All three paths side by side (compare)

```screen
# One fork decides __@ti1 past and future revenue__
[left 42]
image contract-modification-fork 4:3 w=540
[right]
list plain
- @c1 __@c1b Separate__: distinct + at SSP
- @c2 __@c2b Prospective__: distinct left, // not at SSP
- @c3 __@c3b Catch-up__: remaining work // __@c3c=yellow not distinct__
--- @mat
# How each path treats __@ti2 past and future__
table | Past revenue | Remaining units or work
- @m1 Separate | Untouched | @m1b Old price on old, __@m1c* SSP on new__
- @m2 Prospective | Untouched | @m2b __@m2c* One blended price__ over all left
- @m3 Catch-up | @m3a __@m3b* Adjusted today__ | @m3c New total price and progress
```

Step back and see [ti1] the whole fork together. [c1] Go [c1b] separate only when added goods are distinct and priced at {SSP|S S P}. [c2] Go [c2b] prospective when remaining goods are distinct from prior deliveries, even at a discount. [c3] Go [c3b] catch-up when remaining work is [c3c] not distinct from work already built. [mat] Compare [ti2] past and future across all three rows. [m1] Separate leaves past revenue untouched, keeping [m1b] old prices on old units and [m1c] {SSP|S S P} on new ones. [m2] Prospective also leaves past revenue untouched while blending [m2b] [m2c] one unit price ahead. [m3] Only cumulative catch-up [m3a] [m3b] adjusts revenue to date immediately using [m3c] the updated price and progress.

## Every rule on one screen (recap)

```screen
strip off
# Contract changes __@ti1 on one screen__
recap
- @r1 :files: Combine deals | @r1b Package, linked price, or __@r1c* one obligation__
- @r2 :plus: Distinct + SSP | @r2b __@r2c* Separate contract__; old deal untouched
- @r3 :arrow-right: Distinct left, no SSP | @r3b __@r3c* Prospective__: blend what is left
- @r4 :receipt: Billed above blend | @r4b Difference sits in __@r4c* contract liability__
- @r5 :undo-2: Not distinct left | @r5b __@r5c* Cumulative catch-up__ today
- @r6 :scale: Catch-up direction | @r6b Can lift or __@r6c* cut revenue__ in current year
```

Here is the whole playbook [ti1] on one screen. [r1] Combine near-same-time contracts with the same buyer if they form a package, share linked prices, or create [r1b] [r1c] one obligation. [r2] Added distinct goods at standalone selling price become a [r2b] [r2c] separate contract. [r3] Distinct remaining goods at another price use [r3b] [r3c] prospective blending. [r4] Billing above the blended rate builds a [r4b] [r4c] contract liability that unwinds later. [r5] Non-distinct remaining work triggers a [r5b] [r5c] cumulative catch-up today, never restating prior years. [r6] And a catch-up can lift or [r6b] [r6c] cut current revenue.

## Where to go next (outro)

Whenever a contract changes midstream, ask what is distinct before touching a single number. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, Sales that come back, we'll tackle repurchase agreements, loyalty points, customer options, and gift card breakage. [date] See you there.
