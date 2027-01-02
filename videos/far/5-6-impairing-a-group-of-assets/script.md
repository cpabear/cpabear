---
number: 5.6
title: Impairing a group of assets
subtitle: One loss, shared by the assets that work together
bear: biplane
voice: Wren
spoken: shine
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## One loss, several assets (hook)

```screen
# One loss, and __@ti1 several assets to share it__
cards h=260
- @h1 ![ice-cream] __@h1+0.3 Test them together__
- @h2 ![scale] __@h2+0.3 Find one loss__
- @h3 ![three-dishes] __@h3+0.3 Share it__
--- @gp
# What does Gap test __@ti2 in one of its stores__?
logo gap
[left 38]
image closed-store 1:1 w=480
[right]
big @g0 One store is a group
list plain
- @g1 __@g1+0.3 What is inside__ the store
- @g2 And __@g2b* the right to use the space__
small Gap Inc.'s Form 10-K for fiscal 2020, Note 1
--- @gl
# Gap wrote its stores down by __@ti3 $526 million__
logo gap
stack max=526 The loss in fiscal 2020, in millions
- @g4 green 391 __@g4+0.4 $391__ ;; Off the right to use the space
- @g5 gray 135 __@g5+0.4 $135__ ;; Off what was inside
small Gap Inc.'s Form 10-K for fiscal 2020, Notes 1 and 6
```

When a company impairs a group of assets, there's one loss, and [ti1] several assets to share it. [h1] You test them together, [h2] you find the loss, [h3] and then each one takes its part. [gp] Take Gap, the clothing company. It usually tests [ti2] each store by itself, [g0] as a group. [g1] That's everything inside the store, [g2] and since Gap rents almost all of its stores, it's also [g2b] the right to use the space. [gl] In fiscal 2020, with the pandemic, Gap wrote its stores down by [ti3] $526 million. [g4] $391 million came off the rights to use the space, [g5] and $135 million off what was inside. [title] In this video, we'll see [group] which assets go together, [test] how to test them, and [share] how to share the loss. Then we'll meet [floor] an asset that can't take its whole share, and make [books] the entry. And after that, the company [sale] plans to sell the group, and [back real] changes its mind.

## What goes in the group (group)

```screen
# Which assets are __@ti1 tested together__?
[left 38]
image ice-cream-line 1:1 w=500
[right]
big @a1 An asset group
list plain
- @a2 __@a2b The smallest set__ of assets
- @a3 With cash that is __@a3b* largely its own__
--- @bs
# Five bus routes, and __@ti2=yellow one loses money__
[left 38]
image buses 1:1 w=480
[right]
list plain
- @b1 The city's contract __@b1b requires all five__
- @b2 So they are __@b2b* one group__
- @b3 If the company could drop one, // it would be __@b3b tested by itself__
--- @hq
# A headquarters has __@ti4=yellow no cash of its own__
[left 38]
image office 1:1 w=480
[right]
list plain
- @a4 Nothing is __@a4b sold there__
- @a5 The rest of the company pays for it
- @a6 So it is usually tested // with __@a6b* the whole company__
--- @pl
# Polar Co. tests __@ti3 one of its plants__
statement One plant, December 31, Year 1 | Carrying amount
- @p1 > __@p1+0.2 Receivables__ | $100,000
- @p2 > __@p2+0.2 Inventory__ | 200,000
- @p3 > __@p3+0.2 Building__ | 900,000
- @p4 > __@p4+0.2 Machines__ | 600,000
- @p5 > __@p5+0.2 Trucks__ | 300,000
- @p6 (total) The group | ((@p6+0.4 $2,100,000))
text @p7 The first two follow __@p8* their own rules__, before the test
```

So which assets are [ti1] tested together? Most of them don't bring in cash alone. An ice cream machine needs a building, and a truck. [a1] An asset group is [a2] [a2b] the smallest set of assets [a3] whose cash flows are [a3b] largely independent of the rest of the company's. [bs] Say a company runs five bus routes, [ti2] and one of them loses money. Do you test that one alone? [b1] No, because its contract with the city [b1b] requires all five. [b2] So the five are [b2b] one group. [b3] If the company could drop the bad route, [b3b] you'd test it by itself. [hq] And what about a headquarters? [a4] Nothing is [a4b] sold there, so [ti4] it has no cash of its own. [a5] The rest of the company pays for it. [a6] So you usually test it with [a6b] the whole company. [pl] Now take Polar, which makes ice cream in several plants. A large customer left, so Polar tests [ti3] one of them. [p1] It has receivables, [p2] inventory, [p3] a building, [p4] machines, [p5] and trucks. [p6] That's $2.1 million in all. [p7] The receivables and the inventory follow [p8] their own rules, and you do that before the test.

## Will the cash cover it? (test)

```screen
# How many years __@ti1 of cash do you count__?
[left 38]
image ice-cream-machine 1:1 w=480
[right]
table The plant's assets | Years left
- @y1 Building | __@y1+0.3 20__
- @y2 Machines | __@y2+0.3 10__
- @y3 Trucks | __@y3+0.3 4__
text @y4 The __@y4+0.4 primary asset__ sets the years: __@y5* 10__
text @y6 It cannot be __@y7=yellow land__
--- @es
# What goes __@ti2 into the estimate__?
list
- (x@e1) __@e1+0.3=yellow Discounting__
- (x@e2) __@e2+0.3=yellow Interest__ on the company's debt
- (v@e3) __@e3+0.3 New trucks__, when the old ones wear out
- (x@e4) __@e4+0.3=yellow A bigger plant__, and what it would earn
--- @ad
# The cash __@ti3=yellow does not cover__ the $2,100,000
stack max=2100000 Cash that the plant should bring in
- @s1 green 1600000 $1,600,000 ;; 10 years of $160,000
- @s2 green 300000 $300,000 ;; Sold after that
stack max=2100000 On the books
- @s3 gray 2100000 __@s3+0.3 $2,100,000__
text @s4 $1,900,000 is less, so go on to __@s5* fair value__
--- @sf
# With $600,000 at the end, there is __@ti4 no loss__
columns h=400 max=2400000 $
- @s6 gray Cash, if it sells // for $300,000 | 1900000
- @s7 green Cash, if it sells // for $600,000 | 2200000
- @s8 gray On // the books | 2100000
text @s9 Even if the plant were __@s9b=yellow worth much less__
```

Step one: will the cash that the group brings in cover that amount? And how many years [ti1] of cash do you count? [y1] The building has 20 years left, [y2] the machines 10, [y3] and the trucks 4. [y4] You go by the primary asset, the one that does the most to bring in the cash. Here, that's the machines, so it's [y5] 10 years. [y6] It can't be [y7] land, since land isn't depreciated. [es] Then you estimate the cash, and there are rules for [ti2] what goes in. [e1] You don't discount it. [e2] You leave out interest on the company's debt. [e3] You do take off the cost of new trucks, because the plant can't run without them. [e4] But a plan to make the plant bigger stays out, both the cost and what it would earn. [ad] After all of that, Polar expects $160,000 a year. [s1] For 10 years, that's $1.6 million. [s2] Then it should be able to sell what's left for $300,000. [s3] That's $1.9 million, and the plant is on the books at $2.1 million. [ti3] It isn't enough, [s4] so you go on to [s5] fair value. [sf] But look at how much rests on that last sale. [s6] With $300,000, the plant fails. [s7] With $600,000, the cash would be $2.2 million. [s8] That covers the books, so there would be [ti4] no loss at all, [s9] even if somebody would only pay [s9b] much less for the plant today.

## Sharing the loss (share)

```screen
# The loss is __@ti1 $540,000__
stack max=2100000 On the books
- @l1 gray 2100000 __@l1+0.3 $2,100,000__
stack max=2100000 Fair value of the whole plant
- @l2 green 1560000 __@l2+0.3 $1,560,000__
- @l3 (hatch) 540000 __@l4* $540,000__ ;; The loss
--- @wh
# Which assets __@ti2 take a share__?
buckets h=190
- @w0 ![invoice] No
  - @w1 __@w1+0.3=yellow Receivables__
  - @w2 __@w2+0.3=yellow Inventory__
- @w3 ![factory-machine] Yes
  - @w4 __@w4+0.3 The building__
  - @w5 __@w5+0.3 The machines__
  - @w6 __@w6+0.3 The trucks__
--- @by
# They share it __@ti3 by carrying amount__
[left 36]
image three-dishes 1:1 w=460
[right]
table Three assets | On the books | Loss
- @c1 Building | __@c1+0.3 $900,000__ | @c1b __@c1b+0.2 $270,000__
- @c2 Machines | __@c2+0.3 600,000__ | @c2b __@c2b+0.2 180,000__
- @c3 Trucks | __@c3+0.3 300,000__ | @c3b __@c3b+0.2 90,000__
- @c4 (total) Total | $1,800,000 | $540,000
```

Step two: how big is the loss? [l1] The books say $2.1 million. [l2] The whole plant's fair value is $1,560,000. [l3] The difference is the loss: [ti1] [l4] $540,000. [wh] Now, which assets [ti2] take a share of it? [w0] [w1] Not the receivables, [w2] and not the inventory. They're already at the right amounts. [w3] Only the long-lived assets share it: [w4] the building, [w5] the machines, [w6] and the trucks. [by] And they share it [ti3] by carrying amount. Together, the three are $1.8 million. [c1] The building is half of that, so it takes half of the loss, [c1b] $270,000. [c2] The machines are a third, [c2b] so $180,000. [c3] And the trucks are a sixth, [c3b] $90,000. [c4] Together, that's the whole $540,000.

## The floor (floor)

```screen
# The trucks __@ti1=yellow cannot take $90,000__
[left 38]
image full-truck 1:1 w=500
[right]
list plain
- @f1 On the books: __@f1+0.3 $300,000__
- @f2 Worth by themselves: __@f2+0.3 $260,000__
- @f3 So they take only __@f3+0.3* $40,000__
text @f4 No asset goes below __@f5 its own fair value__
--- @ov
# The other $50,000 goes __@ti2 to the other two__
stack max=1050000 What they have now
- @o1 green 630000 __@o1+0.3 $630,000__ ;; Building
- @o2 gray 420000 __@o2+0.3 $420,000__ ;; Machines
stack max=50000 The other $50,000
- @o4 green 30000 __@o4+0.3 $30,000__ ;; Building, 60%
- @o5 gray 20000 __@o5+0.3 $20,000__ ;; Machines, 40%
--- @tb
# Now the plant is __@ti3 at its fair value__
table tight One plant | Before | First | Second | After
- @t0 Receivables, inventory | $300,000 | | | $300,000
- @t1 Building | 900,000 | (270,000) | (30,000) | __@t1+0.3 600,000__
- @t2 Machines | 600,000 | (180,000) | (20,000) | __@t2+0.3 400,000__
- @t3 Trucks | 300,000 | (90,000) | __@t3+0.8 50,000__ | __@t3+0.3 260,000__
- @t4 (total) Total | $2,100,000 | ($540,000) | $0 | ((@t4+0.3 $1,560,000))
--- @ag
# Then check __@ti4 the floors again__
table If the building is worth $610,000 | Second round | Then
- @x1 Building | __@x1b=yellow $30,000__ | @x2 __@x2+0.3 $20,000__
- @x3 Machines | 20,000 | @x3 __@x3+0.3 30,000__
text @x4 Every asset at its floor? The rest is __@x5=yellow* not recorded__
```

But the trucks [ti1] can't take $90,000. [f1] They're on the books at $300,000, [f2] and Polar could sell them for $260,000. [f3] So they take only $40,000. [f4] That's the floor: no asset goes below [f5] its own fair value, as long as you can find that value without a lot of cost and effort. [ov] So what happens to the other $50,000? It goes [ti2] to the other two, by what they have now. [o1] The building is down to $630,000, [o2] and the machines to $420,000. That's 60 percent and 40 percent. [o4] So the building takes $30,000 more, [o5] and the machines $20,000 more. [tb] Put the two rounds together. [t0] The first two never moved. [t1] The building ends at $600,000, [t2] the machines at $400,000, [t3] and the trucks at $260,000, right on their floor. [t4] And the plant's at [ti3] its fair value. [ag] After every round, check [ti4] the floors again. [x1] If you knew that the building was worth $610,000, it couldn't take [x1b] all $30,000. [x2] It would take $20,000, [x3] and the last $10,000 would go to the machines. [x4] And if every asset gets to its floor, the rest of the loss is [x5] not recorded.

## The entry, and the years after (books)

```screen
# One loss, and __@ti1 three credits__
journal December 31, Year 1
- @j1 Dr __@j1+0.3 Impairment loss__ | 540,000
- @j2 Cr __@j2+0.3 Accumulated depreciation, building__ | 300,000
- @j3 Cr __@j3+0.3 Accumulated depreciation, machines__ | 200,000
- @j4 Cr __@j4+0.3 Accumulated depreciation, trucks__ | 40,000
text @j5 The loss is in income from __@j6* continuing operations__
--- @dp
# Depreciation starts from __@ti2 the new amounts__
table A year | New amount | Years left | Depreciation
- @d1 Building | $600,000 | 20 | __@d1+0.8 $30,000__
- @d2 Machines | 400,000 | 10 | __@d2+0.8 40,000__
- @d3 Trucks | 260,000 | 4 | __@d3+0.8 65,000__
- @d4 (total) Total | | | ((@d4+0.3 $135,000))
- @d7 (quiet) Before the loss | | | 180,000
--- @nv
# The loss stays, even if __@ti3 the customer comes back__
[left 38]
image delivery-truck 1:1 w=480
[right]
list plain
- @d8 The next years look better, because // more of the cost __@d8b is in Year 1__
- @d5 While the assets are in use, // the loss is __@d6=yellow* never reversed__
```

The entry has one loss, and [ti1] three credits. [j1] Debit impairment loss for $540,000. [j2] Credit accumulated depreciation for the building, $300,000, [j3] for the machines, $200,000, [j4] and for the trucks, $40,000. [j5] On the income statement, the loss is in income from [j6] continuing operations. [dp] From here, each asset is depreciated from [ti2] its new amount, with no salvage value. [d1] The building's $600,000, over 20 years, is $30,000 a year. [d2] The machines are $40,000, [d3] and the trucks are $65,000. [d4] That's $135,000 a year, [d7] and it used to be $180,000. [nv] [d8] So the next years look better, but only because more of the cost [d8b] is in Year 1. And if the large customer [ti3] comes back? The loss stays. [d5] While you're using the assets, you [d6] never reverse it.

## A plan to sell the group (sale)

```screen
# A year later, Polar Co. plans __@ti1 to sell the plant__
[left 38]
image plant-for-sale 1:1 w=500
[right]
big @v1 A disposal group
list plain
- @v2 The building, machines, and trucks, __@v2b sold together__
- @v3 So they are measured __@v3b* as one unit__
--- @lo
# The lower amount is __@ti2 what a sale would leave__
[left 38]
image offer 1:1 w=480
[right]
table The whole group | Amount
- @u1 Fair value | __@u1+0.3 $1,100,000__
- @u2 Costs to sell | __@u2+0.3 (75,000)__
- @u3 (total) After a sale | ((@u3+0.4 $1,025,000))
- @u4 On the books | __@u4+0.3 1,125,000__
text @u5 One more loss: __@u6* $100,000__
--- @bl
# Three assets become __@ti3 one line__
statement Polar Co.'s balance sheet ;; December 31, Year 2 | Before | After
- @q1 > Building | $570,000 | 
- @q2 > Machines | 360,000 | 
- @q3 > Trucks | 195,000 | 
- @q4 > __@q4+0.2 Plant held for sale__ | | $1,025,000
- @q5 (total) Total | $1,125,000 | $1,025,000
text @q6 __@q7=yellow* No depreciation__, even while the plant still runs
```

A year later, Polar decides [ti1] to sell the building, the machines, and the trucks. [v1] That's a disposal group: [v2] assets that are [v2b] sold together. [v3] Once the group is held for sale, you measure it [v3b] as one unit, at the lower of its carrying amount and its fair value, less the costs to sell it. [lo] So start with the sale. [u1] The fair value is $1.1 million. [u2] Selling it would cost $75,000. [u3] So a sale would leave [ti2] $1,025,000. [u4] After a year of depreciation, the books say $1,125,000. [u5] So there's one more loss, [u6] $100,000, for the whole group. [bl] Now the balance sheet. It used to show [q1] the building at $570,000, [q2] the machines at $360,000, [q3] and the trucks at $195,000. [q4] All three become [ti3] one line, the plant held for sale, [q5] at $1,025,000. [q6] And from here on, there's [q7] no depreciation, even while the plant still makes ice cream.

## The plan changes back (back)

```screen
# Another year later, Polar Co. __@ti1 keeps the plant__
[left 38]
image sign-down 1:1 w=500
[right]
list plain
- @m1 For sale: measured __@m1b as one unit__
- @m2 Kept: measured __@m2b* one asset at a time__
--- @tw
# Each asset has __@ti5 two numbers__ now
cards h=260
- @n5 ![calendar] __@n5b As if depreciation // had never stopped__
- @n6 ![price-list] __@n6b Fair value, the day // the plan changed__
--- @lw
# For each asset, take __@ti2 the lower number__
table tight Year 3 | As if in use | Fair value | The lower
- @n1 Building | $540,000 | $560,000 | __@n1b $540,000__
- @n2 Machines | 320,000 | 290,000 | __@n2b 290,000__
- @n3 Trucks | 130,000 | 150,000 | __@n3b 130,000__
- @n4 (total) Total | $990,000 | $1,000,000 | ((@n4b $960,000))
--- @tr
# Do not compare __@ti3=yellow only the totals__
columns h=400 max=350000 $
- @r1 gray Machines, // from the totals | 320000
- @r2 green Machines, // fair value | 290000
text @r3 The machines would be __@r4=yellow* $30,000 too high__
--- @bk
# Going back costs __@ti4 $65,000__
journal December 31, Year 3
- @k1 Dr __@k1+0.3 Building__ | 540,000
- @k2 Dr __@k2+0.3 Machines__ | 290,000
- @k3 Dr __@k3+0.3 Trucks__ | 130,000
- @k4 Dr __@k4+0.3 Loss on write-down of plant held for sale__ | 65,000
- @k5 Cr __@k5+0.3 Plant held for sale__ | 1,025,000
text @k6 Discontinued operation? Its results __@k7* move back__, too
```

Another year goes by. Nobody bought the plant, so Polar [ti1] keeps it. At what amount? [m1] While it was for sale, you measured it [m1b] as one unit. [m2] Now, you go [m2b] one asset at a time. [tw] And for each asset, there are [ti5] two numbers. [n5] One is what it would be [n5b] if you had never stopped its depreciation. [n6] The other is [n6b] its fair value on the day that the plan changed. [lw] Take [ti2] the lower one. [n1] The building is $540,000 or $560,000, so [n1b] $540,000. [n2] The machines are $320,000 or $290,000, so [n2b] $290,000. [n3] And the trucks are [n3b] $130,000. [n4] That's [n4b] $960,000 in all. [tr] But don't compare [ti3] only the totals. You'd pick the first column, [r1] with the machines at $320,000, [r2] and they're worth only $290,000. [r3] So they'd be [r4] $30,000 too high. [bk] The entry puts the assets back. [k1] Debit the building, [k2] the machines, [k3] and the trucks. [k5] Credit the one line, $1,025,000. [k4] And the difference is [ti4] a $65,000 loss, in continuing operations. [k6] If the plant was reported as a discontinued operation, its results [k7] move back, too, for every year on the page.

## An airplane maker that kept its business (real)

```screen
# Embraer's airliner depreciation __@ti1=line "ceased"__ in February 2019
logo embraer | @z1 boeing
[left 38]
image resting-jet 1:1 w=460
[right]
list plain
- @z1 Its airliner business was to join // __@z1b a venture with Boeing__
- @z2 April 2020: Boeing __@z2b ended the agreement__
- @z3 So Embraer __@z3b* kept the business__
small Embraer's results for the second quarter of 2020
--- @nm
# Then it had to __@ti2 catch up__
logo embraer
columns h=380 $M
- @z4 green Depreciation and // amortization it missed | 101.2
- @z5 gray Impairment // loss | 91.1
text @z6 It uses international rules, which are __@z7 close to U.S. GAAP here__
small Embraer's results for the second quarter of 2020, in millions
```

This happens to real companies, too. Embraer makes regional jets. It agreed to put its airliner business into [z1] [z1b] a venture with Boeing, and in February 2019, that business's depreciation [ti1] stopped. [z2] In April 2020, Boeing [z2b] ended the agreement, [z3] and Embraer [z3b] kept the business. [nm] So the depreciation had to [ti2] catch up. [z4] In one quarter, Embraer recorded $101 million for the months that it had stopped, [z5] and an impairment loss of $91 million. [z6] It uses international rules, and they're [z7] close to U.S. GAAP here.

## The whole thing on one screen (recap)

```screen
# From a group to its assets, and back
recap
- @i1 :boxes: The group | @i1b The smallest set with __@w1* largely its own cash__
- @i2 :calculator: The test | @i2b The primary asset's years, __@w2* not discounted__
- @i3 :chart-pie: The loss | @i3b By carrying amount, __@w3* long-lived assets only__
- @i4 :arrow-down-to-line: The floor | @i4b Its own fair value, and __@w4* the rest moves on__
- @i5 :tag: For sale | @i5b __@w5* One unit__, and no depreciation
- @i6 :undo-2: Kept after all | @i6b __@w6* One asset at a time__, the lower of two
```

Here's the whole thing. [i1] The group is [i1b] the smallest set with [w1] largely its own cash. [i2] The test [i2b] counts the cash over the primary asset's life, [w2] not discounted. [i3] The loss is shared [i3b] by carrying amount, [w3] and only by the long-lived assets. [i4] An asset stops [i4b] at its own fair value, and [w4] the rest moves on to the others. [i5] A group for sale is [i5b] [w5] one unit, with no depreciation. [i6] And if you keep it after all, [i6b] go [w6] one asset at a time, and take the lower number.

## Where to go next (outro)

[links] So before you ask what an asset is worth, ask what it works with. [next] In the next video, a company's list of its fixed assets doesn't match its ledger, and we'll find out why. [date] Talk to you soon.
