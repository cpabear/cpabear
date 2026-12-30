---
number: 10.12
title: Simulation: // two long-term contracts // and an expected loss
subtitle: One gets better, and one goes bad
bear: calculator
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## A job that takes years (hook)

```screen
# When is __@ti1 a long job__ revenue?
[left 38]
image water-plant 1:1 w=500
[right]
big @h1 Often, __@h1+0.8 as the work is done__
list plain
- @h2 One way to measure the work: // __@h2+1.4 the cost so far__ ÷ the total cost
- @h3 If the job will lose money, // __@h3+1.4=yellow the whole loss__ counts now
--- @bo
# Boeing's price __@ti2=yellow is fixed__
logo boeing
[left 38]
image plane 1:1 w=500
[right]
big @b1 Two 747s, for about __@b1b $4 billion__
list plain
- @b2 Added to its loss in 2024: __@b2+2 $379 million__
- @b3 Added in 2025: __@b3+0.6 $60 million__
small Boeing's Form 10-K for 2025
--- @bq
# It can't __@bq+0.9=yellow wait to record it__
logo boeing
[left 38]
image loss-inside 1:1 w=460
[right]
big @b4 The loss expected on the whole job
text "a provision for __@b5=line the entire reach-forward loss__ // on the long-term contract is recognized."
small Boeing's Form 10-K for 2025
```

This video is about contracts that take years, and when [ti1] a long job becomes revenue. [h1] Often, that's little by little, as the work is done. [h2] One way to measure the work is the cost so far, divided by the total cost you expect. [h3] But if the job is expected to lose money, the whole loss counts now. [bo] Boeing agreed to turn [b1] two 747s into the new Air Force One, and [ti2] the price is fixed, [b1b] at about $4 billion. The work has cost more than planned. [b2] In 2024, Boeing added $379 million to its loss on the contract, [b3] and in 2025, $60 million more. [bq] And Boeing can't wait to record it. Its annual report says that it recognizes [b5] "the entire reach-forward loss." [b4] That's the loss expected on the whole job. [title] In this video, we'll work through a simulation with two contracts. We'll see [view] what's on the screen, set [price] the price, and measure [progress] the progress. Then we'll find [revenue profit] each year's revenue and profit, write [entry] the entry for the loss, and fill in [balances] the balance sheet. At the end, we'll see [facts] what a new fact changes, [ifs] and ask what if.

## What is on the screen (view)

```screen
# Gillmoor Environmental has __@ti1 two big jobs__
buckets h=190
- @a1 ![water-plant] The water plant
  - @a1b For Carraway Water District
  - @a2 __@a2+0.3 $8,000,000__, and a bonus
- @a3 ![airport-dig] The airport
  - @a3b For Dunholme Airport Authority
  - @a4 __@a4+0.3 $5,000,000__, and a bonus
--- @shot
# There are __@ti2 four exhibits__ and four parts
[left 68]
shot exam-view.png
- @exh (until@open) box 36,400,1916,206 ;; 1
- @open (until@cells) box 2008,228,940,1056 ;; 2
- @cells box 834,1190,1000,262 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @open Costs and billings ;; __@cum=yellow Totals to date__, // not one year
- @cells Part 1 ;; __@col Carraway__: plant // __@col2 Dunholme__: airport
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @parts
# Three __@ti3 more parts__ are below it
cards h=230
- @p2 ![ledger] Part 2 ;; The entry for // __@p2+1.4 the expected loss__
- @p3 ![scale] Part 3 ;; Three lines of // __@p3+1.6 the balance sheet__
- @p4 ![magnifier] Part 4 ;; What new facts change: // __@p5* read it first__
```

Gillmoor Environmental Systems has [ti1] two big jobs. [a1] It's rebuilding a water treatment plant [a1b] for the Carraway Water District. [a2] The price is $8,000,000, and a bonus. [a3] And it's cleaning fuel out of the soil under an airport, [a3b] for the Dunholme Airport Authority. [a4] That's $5,000,000, and a bonus. [shot] This is the simulation, in our practice exam view. It's linked below the video. [exh] There are [ti2] four exhibits along the top: the contracts, the costs, a memo, and the accounting policies. [open] The cost report says "cumulative," so its Year 2 columns are [cum] totals to date, and not one year. [cells] Part 1 asks for revenue and gross profit. [col] The Carraway column is the water plant, [col2] and Dunholme is the airport. [parts] Scroll down, and there are three [ti3] more parts. [p2] Part 2 is the entry for the expected loss. [p3] Part 3 is three lines of the balance sheet. [p4] Part 4 asks what each new fact changes. [p5] Read it first, because part 1 depends on it.

## Set the price first (price)

```screen
# Does the water plant's bonus __@ti1 count__?
[left 38]
image water-test 1:1 w=500
[right]
big @c1 $600,000, if the plant passes // the state's tests the first time
list plain
- @c2 Year 1: a new design, so __@c2+2.4=yellow not yet__
- @c3 Year 2: __@c3+1.6 the first half passed__
--- @st
# When does __@st+0.7 a bonus count__?
stairs
- @st1 Most likely // to earn it? | @st1n No > Leave it out, // as in Year 1
- @st2 Probable: no // significant reversal? | @st2n No > Leave it out
- @st3 (end) Year 2: // count it
--- @dl
# The airport job will __@ti2=yellow miss its deadline__
timeline 0..12
- @d0 year gray 0..12 Year 3
- @d1 6 __@d1+0.3 June 30__ ;; The deadline
- @d2 10.2 __@d2+0.8=yellow November__ ;; The earliest finish
text @d3 Its $250,000 bonus __@d3+0.7=yellow stays out__ of the price
--- @pr
# So __@ti3 what's the price__?
table | Year 1 | Year 2
- @t1 Water plant | __@t1+0.6=black $8,000,000__ | ((@t1b $8,600,000))
- @t2 Airport | $5,000,000 | ((@t2b=black $5,000,000))
```

Set the price first. Does the water plant's bonus [ti1] count? [c1] It's $600,000, if the plant passes the state's tests the first time. [c2] In Year 1, the design was new, and nobody could say if it would pass. [c3] In November of Year 2, the first half of the plant passed easily. [st] So when does a bonus count? [st1] First, is earning it the most likely outcome? [st1n] In Year 1, it wasn't, so leave it out. [st2] Second, it must be probable that a significant reversal of cumulative revenue won't happen. [st2n] Otherwise, leave it out. [st3] In Year 2, both are met, so it counts. [dl] The airport has a bonus, too, but that job will [ti2] miss its deadline. [d0] In Year 3, [d1] the work has to be done by June 30, [d2] and it won't be done before November. [d3] So that bonus stays out. [pr] So [ti3] what's the price? [t1] The water plant's was $8,000,000, [t1b] and now it's $8,600,000. [t2] The airport's was $5,000,000, [t2b] and it still is.

## How much of the work is done? (progress)

```screen
# The company measures work __@ti1 by its cost__
stack max=7000000 Water plant at the end of Year 2: $7,000,000 in all
- @g1 green 4900000 __@g1+0.7 $4,900,000__ ;; Cost to date
- @g2 gray 2100000 __@g2+0.7 $2,100,000__ ;; Cost to complete
eq @g3 $4,900,000 ÷ $7,000,000 = ((@g4 70%))
--- @fu
# The fuel goes __@ti2=yellow twice as deep__
[left 38]
image fuel-depth 1:1 w=500
[right]
table Airport, Year 2 | Amount
- @f1 Cost to date | $3,120,000
- @f2 Cost to complete | 2,080,000
- (total) @f3 Total cost | ((@f3+0.6 $5,200,000))
eq @f4 $3,120,000 ÷ $5,200,000 = __@f4+0.4 60%__
--- @al
# Do the same __@ti3 for Year 1__
[left 36]
image calendar 1:1 w=440
[right]
table Work done | Year 1 | Year 2
- @k1 Water plant | ((@k1+0.6 30%)) | 70%
- @k2 Airport | ((@k2+0.5 20%)) | 60%
small $1,950,000 ÷ $6,500,000, // and $900,000 ÷ $4,500,000
--- @en
# The engineer says __@ti4=yellow 75%__
[left 38]
image engineer-visit 1:1 w=500
[right]
big @e1 Don't use it
list plain
- @e2 It measures __@e2+1.1 the finished work__
- @e3 The company's policy measures __@e3+0.7 cost__
- @e4 One job gets __@e4+0.5* one method__
```

Next, the progress. Gillmoor measures its work [ti1] by its cost. [g1] For the water plant, the cost to date is $4,900,000, [g2] and it'll take $2,100,000 to complete. [g3] So $4,900,000 of the $7,000,000 is spent, [g4] and 70% of the work is done. [fu] At the airport, they found in October that the fuel goes [ti2] twice as deep as planned. [f1] The cost to date is $3,120,000, [f2] and there's $2,080,000 to go. [f3] That's $5,200,000 in all, [f4] so 60% is done. [al] Do the same [ti3] for Year 1, with the estimates from that year. [k1] The water plant was 30% done, [k2] and the airport was 20%. [en] But the memo says that the district's engineer put the water plant at [ti4] 75%. [e1] Don't use it. [e2] The engineer looked at the finished work, [e3] and Gillmoor's policy measures cost. [e4] One job gets one method, from beginning to end.

## Revenue, one year at a time (revenue)

```screen
# Year 1 uses __@ti1 the old price__
table Year 1 | Price | Done | Revenue
- @r1 Water plant | __@r1+0.5=black $8,000,000__ | 30% | ((@r1b $2,400,000))
- @r2 Airport | $5,000,000 | 20% | ((@r2b $1,000,000))
--- @y2
# Year 2 starts from __@ti2 the total to date__
table Revenue | Water plant | Airport
- @q1 Price now | $8,600,000 | $5,000,000
- @q2 Done | 70% | 60%
- @q3 Total to date | __@q3+0.7=black $6,020,000__ | __@q3b=black $3,000,000__
- @q4 Less Year 1 | (2,400,000) | (1,000,000)
- (total) @q5 Year 2 | ((@q5+0.3 $3,620,000)) | ((@q5b $2,000,000))
--- @qq
# How much is left __@ti5 for Year 3__?
stack max=8600000 The water plant's price: $8,600,000
- @q6 gray 6020000 $6,020,000 ;; Years 1 and 2
- @q7 green 2580000 __@q7+0.3 $2,580,000__ ;; Left
stack max=8600000 The airport's price: $5,000,000
- @q8 gray 3000000 $3,000,000 ;; Years 1 and 2
- @q9 green 2000000 __@q9+0.3 $2,000,000__ ;; Left
```

Now you can find the revenue. Year 1 uses [ti1] the old price, because the bonus didn't count then. [r1] So the water plant is 30% of $8,000,000, [r1b] or $2,400,000. [r2] The airport is 20% of $5,000,000, [r2b] or $1,000,000. [y2] For Year 2, start from [ti2] the total to date. [q1] Take the price now, [q2] times the part that's done now. [q3] The water plant's total is $6,020,000, [q3b] and the airport's is $3,000,000. [q4] Take away what Year 1 already reported. [q5] Year 2 is $3,620,000 for the water plant, [q5b] and $2,000,000 for the airport. [qq] And how much is left [ti5] for Year 3? [q6] For the water plant, two years have used $6,020,000 of the price, [q7] so $2,580,000 is left. [q8] For the airport, [q9] it's $2,000,000.

## A profit on one, a loss on the other (profit)

```screen
# Water plant: use __@ti1 one year's costs__
[left 36]
image calculator-tape 1:1 w=440
[right]
table Year 2 | Amount
- @m1 Revenue | $3,620,000
- @m2 Costs, less Year 1's | (2,950,000)
- (total) @m3 Gross profit | ((@m3+0.4 $670,000))
eq @m2b $4,900,000 - $1,950,000 = ((@m2c=black $2,950,000))
--- @lo
# The airport job costs __@ti2=yellow more than its price__
stack max=5200000 Price: $5,000,000
- @l1 green 5000000 $5,000,000 ;; Contract price
stack max=5200000 Total cost: $5,200,000
- @l2 gray 5000000 $5,000,000 ;; Covered by price
- @l3 (hatch) 200000 __@l3b=yellow $200,000__ ;; Expected loss
text @l4 Expect a loss, and you record __@l4+0.9* all of it now__
--- @tb
# How far does __@ti3 Year 2__ have to go?
[left 38]
image airport-dig 1:1 w=480
[right]
table Airport's gross profit | Amount
- @n1 Year 1 reported | $100,000
- @n2 Take that back | (100,000)
- @n3 The whole loss | (200,000)
- (total) @n4 Year 2 | ((@n4+0.5 ($300,000)))
text @n5 An answer of $200,000 // __@n5b=yellow forgets Year 1's profit__
--- @ck
# Do the two years __@ti4 add up__?
table Gross profit | Water plant | Airport
- @ck1 Year 1 | $450,000 | $100,000
- @ck2 Year 2 | 670,000 | (300,000)
- (total) @ck3 To date | ((@ck3+0.5 $1,120,000)) | ((@ck5 ($200,000)))
- @ck4 It should be | __@ck4+0.8 70% of $1,600,000__ | __@ck6 the whole loss__
```

Next is gross profit. For the water plant, use only [ti1] one year's costs. [m1] The revenue is $3,620,000. [m2b] Costs to date are $4,900,000, less Year 1's $1,950,000, [m2] so Year 2's costs are [m2c] $2,950,000. [m3] The gross profit is $670,000. [lo] The airport job is different, because it costs [ti2] more than its price. [l1] The price is $5,000,000. [l2] The total cost is $5,200,000, [l3] so the whole job will lose [l3b] $200,000. [l4] When you expect a loss, you record all of it now, even though only 60% of the work is done. [tb] So how far does [ti3] Year 2 have to go? [n1] Year 1 reported a profit of $100,000. [n2] Take that back, [n3] and add the whole loss. [n4] Year 2 is a loss of $300,000. [n5] If your answer was $200,000, [n5b] you forgot to take back Year 1's profit. [ck] Check it. Do the two years [ti4] add up? [ck1] The water plant made $450,000 in Year 1, [ck2] and $670,000 in Year 2. [ck3] That's $1,120,000, [ck4] and 70% of the whole profit, $1,600,000, is the same. [ck5] The airport is at a loss of $200,000, [ck6] which is the whole loss.

## The entry for the loss (entry)

```screen
# Part of the loss is __@ti1 already there__
eq @o3 $3,120,000 of costs - $3,000,000 of revenue = ((@o3b=black $120,000))
stack max=200000 The whole loss: $200,000
- @o1 gray 120000 __@o1+0.4 $120,000__ ;; In the accounts: 60%
- @o2 green 80000 __@o2+0.6* $80,000__ ;; To add: 40%
--- @je
# So the entry __@ti2 adds the rest__
journal December 31, Year 2
- @j1 Dr Contract costs | 80,000
- @j2 Cr Liability for contract losses | 80,000
text @j3 With $200,000, you'd count __@j3+1.3=yellow $120,000 twice__
--- @y3
# What happens in __@ti3 Year 3__?
[left 38]
image excavator 1:1 w=480
[right]
table Airport, Year 3 | Amount
- @u1 Revenue, the last 40% | $2,000,000
- @u2 Costs | (2,080,000)
- @u3 Use up the liability | 80,000
- (total) @u4 Gross profit | ((@u4+0.4 $0))
```

Part 2 asks for the entry. The costs and the revenue are recorded, so part of the loss is [ti1] already there. How much? [o3] The costs to date are $3,120,000, and the revenue to date is $3,000,000, [o3b] so $120,000 of the loss is in. [o1] That's 60% of it, like the work. [o2] The other $80,000 is for work that isn't done yet. [je] So the entry [ti2] adds the rest. [j1] Debit contract costs, $80,000, [j2] and credit the liability for contract losses. [j3] If you write $200,000, you count $120,000 twice. [y3] And if the estimate holds, what happens in [ti3] Year 3? [u1] The last 40% is $2,000,000 of revenue. [u2] The costs are $2,080,000, [u3] and the liability covers the difference. [u4] So the gross profit is zero, because the whole loss is already in Year 2.

## Three lines of the balance sheet (balances)

```screen
# A receivable is billed, but __@ti1 not collected__
table To date | Water plant | Airport
- @v1 Billed | $6,300,000 | $2,600,000
- @v2 Collected | (5,900,000) | (2,350,000)
- (total) @v3 Not collected | $400,000 | $250,000
eq @v4 Accounts receivable = ((@v4+0.4 $650,000))
--- @wk
# Then compare the work __@ti2 with the bills__
stack max=6300000 The airport's work: $3,000,000
- @w1 gray 2600000 $2,600,000 ;; Billed
- @w2 green 400000 __@w2+0.5 $400,000__ ;; Contract asset
stack max=6300000 The water plant's bills: $6,300,000
- @w3 gray 6020000 $6,020,000 ;; Work done
- @w4 (hatch) 280000 __@w4+0.6 $280,000__ ;; Contract liability
--- @nn
# Don't net __@ti3=yellow two contracts__
[left 38]
image two-clients 1:1 w=520
[right]
list plain
- @x1 Contract assets: __@x1+0.8 $400,000__
- @x2 Contract liabilities: __@x2+0.8 $280,000__
- @x3 Not one line of __@x3+0.6=yellow $120,000__
- @x4 Contract losses: $80,000, // on __@x4+1.2* a line of its own__
--- @pf
# Can you __@ti4 prove it from the cash__?
bridge h=400 $
- @pf1 (start) Receivables | 650000
- @pf2 Contract assets | +400000
- @pf3 Contract liabilities | -280000
- @pf4 (total) Not collected | ((@pf4+0.5 770000))
eq @pf5 Revenue __@pf5b+0.3 $9,020,000__ - cash __@pf5c+0.3 $8,250,000__ = __@pf6 $770,000__
```

Part 3 is the balance sheet. A receivable is what you've billed, but [ti1] not collected. [v1] Take what was billed, [v2] less what was collected. [v3] The water district still has to pay $400,000, and the airport, $250,000. [v4] So receivables are $650,000. [wk] For the other two lines, compare the work [ti2] with the bills. [w1] At the airport, Gillmoor did $3,000,000 of work and billed $2,600,000. [w2] The $400,000 that isn't billed yet is a contract asset. [w3] The water plant is the other way around. The bills are ahead of the work, [w4] by $280,000. That's a contract liability. [nn] Don't net the [ti3] two contracts. [x1] Report assets of $400,000, [x2] and liabilities of $280,000, [x3] and not one line of $120,000. [x4] The $80,000 for contract losses has a line of its own. [pf] Can you [ti4] prove it from the cash? [pf1] Take the receivables, [pf2] add the contract assets, [pf3] and take away the contract liabilities. [pf4] That's $770,000. [pf5] And the two contracts have [pf5b] $9,020,000 of revenue to date, less [pf5c] $8,250,000 of cash. [pf6] It's the same $770,000.

## What does a new fact change? (facts)

```screen
# Was __@ti1 Year 1 wrong__?
table New fact in Year 2 | Year 1 | Year 2
- @z1 The bonus clears the constraint | __@z1b No change__ | __@z1c The effect to date__
- @z2 The fuel is deeper | __@z2b No change__ | __@z2c The effect to date__
- @z3 The engineer says 75% | __@z3b=yellow No effect__ | __@z3c=yellow No effect__
--- @cu
# Year 2 __@ti2 catches up__ on the bonus
stack max=420000 In Year 2's revenue: 70% × $600,000 = __@s0 $420,000__
- @s1 green 180000 __@s1+0.4 $180,000__ ;; For Year 1's work
- @s2 gray 240000 $240,000 ;; For Year 2's work
```

Part 4 asks what each new fact changes. Was [ti1] Year 1 wrong? [z1] The bonus cleared the constraint in Year 2. [z1b] Year 1 was right, with what people knew then, so it doesn't change. [z1c] The whole effect to date goes in Year 2. [z2] The deeper fuel is the same: [z2b] a new estimate, not an error. [z2c] So Year 2 takes all of it. [z3] And the engineer's 75% [z3b] has no effect [z3c] on either year. [cu] That's why Year 2 [ti2] catches up. 70% of the bonus is in its revenue, [s0] or $420,000. [s1] $180,000 of that is for work from Year 1, [s2] and the rest is for Year 2.

## What if the facts were different? (ifs)

```screen
# What if the bonus were __@ti1=yellow still uncertain__?
columns h=330 $
- @i1 gray Without the bonus | ((@i1b=black 250000))
- @i2 green With the bonus | ((@i2b 670000))
eq @i3 $670,000 - $250,000 = __@i3+0.7 $420,000__, the bonus in Year 2
--- @wp
# What if the airport job __@ti2 still made a profit__?
table Year 2, with a total cost of $4,800,000 | Amount
- @i4 Revenue, at 65% done | $2,250,000
- @i5 Costs | (2,220,000)
- (total) @i6 Gross profit | ((@i6+0.4 $30,000))
eq @i4b 65% of $5,000,000, less Year 1's $1,000,000 = __@i4c $2,250,000__
--- @i7
# A bad year isn't always __@i9* a bad contract__
[left 38]
image coin-sprout 1:1 w=480
[right]
big The job will still make $200,000
list plain
- @i7+0.4 No loss to expect
- @i8 So there's __@i8+0.5=yellow no entry__
```

Now, what if the bonus were [ti1] still uncertain? You'd use the old price. [i1] The water plant's gross profit for Year 2 would be [i1b] $250,000, [i2] and not [i2b] $670,000. [i3] The difference is the $420,000 of bonus. [wp] And what if the deeper fuel cost less, and the airport job [ti2] still made a profit? Say that the total cost is $4,800,000, so 65% is done. [i4] Year 2's revenue would be [i4b] 65% of the price, less Year 1's $1,000,000, or [i4c] $2,250,000. [i5] Its costs are $2,220,000, [i6] so it makes only $30,000. [i7] But the whole job would still make $200,000. There's no loss to expect, [i8] so there's no entry. A bad year isn't always [i9] a bad contract.

## Six habits for a long contract (recap)

```screen
# __@ti9 Six habits__ for a long contract
recap
- @y4 :list-checks: Read every part first | @y4b The last part __@y4b+0.4* can change the first__
- @y5 :tag: Set the price | @y5b Count a bonus only when // __@y5b+0.7* no significant reversal__ is probable
- @y6 :gauge: Measure the work | @y6b __@y6b+0.3* One method__, latest estimates
- @y7 :calendar-minus: Start from the total to date | @y7b Then __@y7b+0.4* take away Year 1__
- @y8 :triangle-alert: Expect a loss? | @y8b __@y8b+0.4* Record all of it now__
- @y9 :split: Two contracts? | @y9b __@y9b+0.2=yellow No netting__
```

Here are [ti9] six habits for a long contract. [y4] Read every part first, [y4b] because the last part can change the first. [y5] Set the price. [y5b] Count a bonus only when it's probable there'll be no significant reversal. [y6] Measure the work [y6b] with one method, and the latest estimate. [y7] Start from the total to date, [y7b] and take away Year 1. [y8] If you expect a loss, [y8b] record all of it now. [y9] And with two contracts, [y9b] don't net them.

## Where to go next (outro)

On a long contract, the total to date is what has to be right, and the new year gets whatever it takes to reach it. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter on revenue. [next] In the next video, we'll begin with leases: is it a lease, and which kind? [date] See you there.
