---
number: 5.8
title: Gifts, bundles, trades, // and slow payments
subtitle: What an asset costs when nobody pays cash for it
bear: trophy
voice: Tegan
spoken: shine
strip: Gifts | Bundles | Trades | Slow payments
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## When there is no simple price (hook)

```screen
# What does an asset cost __@ti1 without a cash price__?
[left 38]
image truck-key 1:1 w=500
[right]
list plain
- @h1 Pay cash for a truck, and the cost is easy: // it's __@h1b what you paid__
- @h2 But it may be a gift, // or you may __@h2b trade for it__
- @h3 Then you need __@h3b* another number__
--- @four
# Ask what it is __@ti2 worth today__
table How you got it | What goes on the books
- @c1 A gift | __@c1b Its fair value__
- @c2 A bundle, for one price | A share of the price, __@c2b by fair value__
- @c3 A trade | Usually __@c3b the fair value__ of what you gave
- @c4 Slow payments | What the payments are __@c4b worth today__
```

When you pay cash for a truck, [h1] it's easy to say what it cost. It's [h1b] what you paid. But what does an asset cost [ti1] when there's no cash price? [h2] Maybe it was a gift, [h2b] or you traded something for it. [h3] Then you need [h3b] another number. [four] And there's one question that helps every time: what is it [ti2] worth today? [c1] A gift goes on the books at [c1b] its fair value. [c2] If you buy a bundle of things for one price, you share out the price [c2b] by their fair values. [c3] In a trade, you usually use [c3b] the fair value of what you gave up. [c4] And if you pay slowly, over years, you use what those payments are [c4b] worth today. [title] In this video, we'll follow one company through all four: [gifts] a gift, [bundles] a bundle, and a trade. Trades have the most rules, so we'll see [substance] what makes a trade real, [yes] one that is, [no] one that isn't, [boot] and what happens when you get cash back. Then we'll end with [slow] slow payments.

## A gift (gifts)

```screen
strip 1
# A foundation gives Panda Builders Inc. __@ti1 an office__
[left 38]
image office 1:1 w=480
[right]
table The building | Amount
- @g1 On the foundation's books | __@g1b=yellow $350,000__
- @g2 For property taxes | __@g2b=yellow 480,000__
- @g3 (double) Fair value on that day | ((@g3b $600,000))
--- @who
# Who gave it? __@ti2 That decides the credit__
buckets h=210
- @w1 ![gift] Somebody else
  - @w2 It is __@w2b* income__
  - @w3 Contribution revenue, // or a gain
- @w4 ![handshake] One of the owners
  - @w5 It is not income
  - @w6 It is __@w6b paid-in capital__
--- @gj
strip done 1 @j1 $600,000
# So the gift is __@ti3 income of this year__
journal The day that Panda Builders Inc. gets it
- @j1 Dr __@j1b Building__ | 600,000
- @j2 Cr __@j2b Contribution revenue__ | 600,000
eq @j3 $600,000 ÷ 40 years | @j4 = __@j4b $15,000__ of depreciation a year
```

Panda Builders is a construction company. A foundation likes its work, and gives it [ti1] an office building, for free. What goes on the books? [g1] The foundation had it at [g1b] $350,000, [g2] and for property taxes, it's [g2b] $480,000. Neither one matters. [g3] You need its fair value on the day of the gift, and that's [g3b] $600,000. [who] The building is the debit. [ti2] The credit depends on who gave it. [w1] A foundation isn't an owner, so [w2] the gift is [w2b] income. [w3] You call it contribution revenue, or a gain. [w4] If one of the owners had given it, [w5] it wouldn't be income. [w6] It would be [w6b] paid-in capital, like any other money that an owner puts in. [gj] So [j1] debit [j1b] the building for $600,000, [j2] and credit [j2b] contribution revenue. [ti3] All of that income is in this year. [j3] After that, it's a building like any other. Over 40 years, with no salvage value, [j4] that's [j4b] $15,000 of depreciation a year.

## A bundle (bundles)

```screen
strip 2
# One price for __@ti1 three kinds of things__
[left 40]
image three-assets-on-the-lawn 4:3 w=540
[right]
table From a builder who retires | Worth
- @b1 Land | __@b1b $500,000__
- @b2 Machines | __@b2b 300,000__
- @b3 Trucks | __@b3b 200,000__
- @b4 (total) Together | ((@b4b=black $1,000,000))
--- @sp
# Panda Builders Inc. pays less, __@ti2 so split what it pays__
eq @s0 $780,000 | @s1 + __@s1b $20,000__ of closing costs | @s2 = ((@s2b $800,000))
table Three assets | Share of the value | Cost
- @s3 Land | 50% | @s3b __@s3b+0.2 $400,000__
- @s4 Machines | 30% | @s4b __@s4b+0.2 240,000__
- @s5 Trucks | 20% | @s5b __@s5b+0.2 160,000__
--- @wy
# Each one __@ti3 wears out at its own speed__
table Over | Cost | Depreciation a year
- @y1 Land, never | $400,000 | __@y1b=yellow $0__
- @y2 Machines, 10 years | 240,000 | __@y2b 24,000__
- @y3 Trucks, 5 years | 160,000 | __@y3b 32,000__
- @y4 (total) Together | $800,000 | ((@y4b=black $56,000))
--- @tr
strip done 2 @t5 $800,000
# The seller's books __@ti4=yellow give the wrong shares__
table On the seller's books | Amount | Share
- @t1 Land, bought long ago | $100,000 | __@t1b=yellow 25%__
- @t2 Machines | 200,000 | 50%
- @t3 Trucks | 100,000 | 25%
text @t4 The land would get only $200,000, __@t4b=yellow half of what it should__
text @t5 And depreciation would be __@t5b=yellow* too high__ every year
```

Next, a bundle. Another builder is retiring, and sells [ti1] everything for one price. An appraiser says what it's worth: [b1] the land, [b1b] $500,000, [b2] the machines, [b2b] $300,000, [b3] and the trucks, [b3b] $200,000. [b4] That's [b4b] $1 million. [sp] But Panda pays less than that. [s0] The price is $780,000, [s1] and there are [s1b] $20,000 of closing costs. Those belong to the whole deal, so add them first, [s2] and there's [s2b] $800,000 [ti2] to split. [s3] The land is half of the value, [s3b] so it gets half of the cost, $400,000. [s4] The machines are 30%, [s4b] so $240,000. [s5] And the trucks are 20%, [s5b] so $160,000. [wy] Why does the split matter? [ti3] Because each one wears out at its own speed. [y1] Land [y1b] is never depreciated. [y2] The machines last 10 years, so that's [y2b] $24,000 a year. [y3] The trucks last 5 years, so that's [y3b] $32,000. [y4] Together, it's [y4b] $56,000 a year. [tr] You may also see what these things were on [ti4] the seller's books. Leave that out. [t1] The land was bought long ago, for very little, so it would get [t1b] 25%. [t2] [t3] The machines and the trucks would get the rest. [t4] So the land would have only $200,000, [t4b] half of what it should. [t5] And since more of the cost would be in the machines and the trucks, depreciation would be [t5b] too high.

## Is the trade real? (substance)

```screen
strip 3
# Two trades, and __@ti1 only one changes anything__
cards h=230
- @a1 ![excavator] An old truck // for an excavator ;; __@a1b* Panda Builders Inc. can dig now__
- @a2 ![three-trucks] An old truck // for the same kind of truck ;; __@a2b=yellow Nothing is different__
--- @cs
# What makes a trade __@ti2 real__?
big @m0 Commercial substance: the company's // future cash is going to change __@m0b* a lot__
cards h=190
- @m1 ![calendar] __@m1b When__ it comes
- @m2 ![cash] __@m2b How much__ comes
- @m3 ![shield] __@m3b How sure__ it is
```

Now trades. Panda has an old truck, and it could trade it in [ti1] two ways. [a1] It could get an excavator. That's a big change, because [a1b] now it can dig, and take on new kinds of work. [a2] Or it could get another truck of the same kind. It had a truck before, and it has a truck now, so [a2b] nothing is different. [cs] The rule has a name for a trade that's [ti2] real. [m0] It has commercial substance. That means that the company's future cash is going to change [m0b] a lot. [m1] It may come [m1b] at a different time. [m2] There may be [m2b] more of it, or less. [m3] Or you may be [m3b] more sure of it, or less. Everything about a trade starts with this question.

## A trade that changes something (yes)

```screen
strip 3
# First, is there __@ti1 a gain__ on the old truck?
[left 36]
image cheap-truck 1:1 w=450
[right]
table The old truck | Amount
- @d1 Cost | $90,000
- @d2 Depreciation so far | (60,000)
- @d3 (total) On the books | __@d3b=black $30,000__
- @d4 Worth today | __@d4b 42,000__
text @d5 If it is traded at $42,000, the gain is __@d5b* $12,000__
--- @ex
# What does __@ti2 the excavator__ cost?
[left 36]
image excavator 1:1 w=450
[right]
stack max=50000 What Panda Builders Inc. gives
- @e1 green 42000 __@e1b $42,000__ ;; The truck, at fair value
- @e2 gray 8000 __@e2b $8,000__ ;; Cash
eq @e3 $42,000 + $8,000 | @e4 = ((@e4b $50,000))
--- @ej
# A real trade shows __@ti3 the whole gain__
journal For the excavator
- @f1 Dr __@f1b Excavator__ | 50,000
- @f2 Dr __@f2b Accumulated depreciation__ | 60,000
- @f3 Cr __@f3b Truck__ | 90,000
- @f4 Cr __@f4b Cash__ | 8,000
- @f5 Cr __@f5b* Gain on exchange__ | 12,000
```

Take the excavator first. Is there [ti1] a gain on the old truck? [d1] It had cost $90,000, [d2] and it's had $60,000 of depreciation. [d3] So it's on the books at [d3b] $30,000. [d4] But it's worth [d4b] $42,000 today. [d5] So giving it up brings a gain of [d5b] $12,000. [ex] And what does [ti2] the excavator cost? It costs what Panda gives for it. [e1] That's the truck, at [e1b] $42,000, [e2] and [e2b] $8,000 of cash. [e3] Add the two, [e4] and the excavator is [e4b] $50,000. [ej] The trade is real, so the books show [ti3] the whole gain. [f1] Debit [f1b] the excavator for $50,000. [f2] Debit [f2b] the old depreciation, [f3] and credit [f3b] the truck, so that it's gone. [f4] Credit [f4b] the cash. [f5] And what's left is [f5b] the gain.

## A trade that changes nothing (no)

```screen
strip 3
# For the same kind of truck, __@ti1=yellow the gain waits__
[left 38]
image three-trucks 1:1 w=480
[right]
list plain
- @k1 The same old truck, and the same $8,000
- @k2 The new truck is worth __@k2b=black $50,000__
- @k4 If that made income, companies // could __@k4b swap trucks just for the gain__
- @k3 So the $12,000 is __@k3b=yellow not income yet__
--- @nt
# So the new truck starts __@ti2 from the old amount__
stack max=50000 The new truck
- @l1 gray 30000 __@l1b $30,000__ ;; The old truck, on the books
- @l2 green 8000 __@l2b $8,000__ ;; Cash
- @l3 (hatch) 12000 __@l3b=yellow $12,000__ ;; The gain that waits
eq @l4 $30,000 + $8,000 | @l5 = ((@l5b $38,000))
--- @later
# Where does __@ti3 the gain__ go?
table Over 5 years | Cost | Depreciation a year
- @n1 With the gain in income | $50,000 | __@n1b=black $10,000__
- @n2 With the gain left out | 38,000 | __@n2b 7,600__
- @n3 (total) Less expense each year | | ((@n3b $2,400))
text @n4 Five years of $2,400 is __@n4b* the whole $12,000__
--- @loss
# But __@ti4 a loss__ never waits
[left 36]
image truck-sale 1:1 w=450
[right]
table If the old truck is worth $27,000 | Amount
- @o1 On the books | $30,000
- @o2 Worth today | (27,000)
- @o3 (total) Loss, in income now | ((@o3b=yellow $3,000))
eq @o4 New truck: $27,000 + $8,000 | @o5 = __@o5b $35,000__
```

Now trade it for the same kind of truck. [k1] The old truck and the cash are the same, [k2] and the new truck is worth [k2b] $50,000. But nothing really changed. [k4] If a trade like that made income, two companies could [k4b] swap trucks whenever they wanted a gain. [k3] So [ti1] the $12,000 isn't [k3b] income yet. [nt] The new truck starts [ti2] from the old amount. [l1] Take the [l1b] $30,000 that the old truck had on the books, [l2] and add [l2b] the $8,000 of cash. [l4] [l5] So the new truck is [l5b] $38,000. [l3] The [l3b] $12,000 stays out. [later] Is that gain lost? No, [ti3] it comes back slowly. [n1] At $50,000, the truck would have [n1b] $10,000 of depreciation a year. [n2] At $38,000, it has [n2b] $7,600. [n3] That's [n3b] $2,400 less expense each year, [n4] and in five years, that's [n4b] the whole $12,000. [loss] [ti4] A loss never waits. [o1] Say that the truck is on the books at $30,000, [o2] but it's worth only $27,000. [o3] The [o3b] $3,000 loss is in income now, in either kind of trade. [o4] And the new truck starts from the $27,000. Add the cash, [o5] and it's [o5b] $35,000.

## When you get cash back (boot)

```screen
strip 3
# A crane for a smaller one, __@ti1 and some cash__
[left 36]
image city-crane-project 1:1 w=450
[right]
table The old crane | Amount
- @p1 On the books | $80,000
- @p2 Worth today | __@p2b=black 100,000__
- @p3 (total) Gain | ((@p3b $20,000))
text @p4 It gets a crane worth __@p4b $90,000__, and $10,000 of __@p5* boot__, or cash
--- @part
# It sold __@ti2 a tenth of the crane__
stack max=100000 What Panda Builders Inc. gets
- @q1 gray 90000 __@q1b $90,000__ ;; The smaller crane
- @q2 green 10000 __@q2b* $10,000__ ;; Cash: 10%
eq @q3 $20,000 of gain | @q4 × 10% | @q5 = ((@q5b $2,000)), in income now
--- @base
# The rest of the gain __@ti3=yellow waits__
table The smaller crane | Amount
- @r1 Worth today | $90,000
- @r2 The gain that waits | (18,000)
- @r3 (total) On the books | ((@r3b $72,000))
eq @r4 Check: $80,000 - $10,000 + $2,000 | @r5 = __@r5b $72,000__
--- @quart
# At __@ti4 25% cash or more__, it is a sale
table Cash is | Under 25% | 25% or more
- @u1 If you get the cash | __@u1b Part of the gain__ | @u3 __@u3b* All of the gain__
- @u2 If you pay the cash | __@u2b=yellow None of it__ | @u4 __@u4b* All of it__
--- @big
# With $25,000 of cash, __@ti5 all of the gain counts__
stack max=100000 What Panda Builders Inc. gets
- @dd1 gray 75000 __@dd1b $75,000__ ;; The smaller crane
- @dd2 green 25000 __@dd2b* $25,000__ ;; Cash: 25%
table The same old crane | Amount
- @dd3 Gain in income | __@dd3b $20,000__
- @dd4 The smaller crane, at fair value | __@dd4b 75,000__
--- @map
strip done 3 @mp5 The gain waits, or not
# For any trade, ask __@ti6 these four questions__
table Ask, in this order | If yes, show
- @mp1 1. Is the cash 25% or more? | @mp1b __@mp1b+0.2 All of the gain or loss__
- @mp2 2. Will future cash change a lot? | @mp2b __@mp2b+0.2 All of the gain or loss__
- @mp3 3. Is there a loss? | @mp3b __@mp3b+0.2 All of the loss__
- @mp4 4. Did you get some cash? | @mp4b __@mp4b+0.2 That part of the gain__
- @mp5 (total) No to all four? | @mp5b __@mp5b+0.2=yellow The gain waits__
```

What if you get cash back? Panda trades [ti1] a crane for a smaller one of the same kind, so nothing really changed. [p1] The old crane is on the books at $80,000, [p2] and it's worth [p2b] $100,000. [p3] So there's a gain of [p3b] $20,000. [p4] Panda gets a crane worth [p4b] $90,000, and $10,000 in cash. Extra cash in a trade is called [p5] boot. [part] Think of it like this. [q1] Most of what Panda got is [q1b] another crane, and that part is only a swap. [q2] But [q2b] the cash is 10% of what it got, so it sold [ti2] a tenth of the old crane. [q3] So a tenth of the gain is real: [q4] [q5] [q5b] $2,000, in income now. [base] The other $18,000 [ti3] waits. [r1] So start with the new crane's $90,000, [r2] take off the gain that waits, [r3] and it goes on the books at [r3b] $72,000. [r4] You can check that from the other side. Take the old amount, less the cash, plus the gain, [r5] and it's [r5b] $72,000 again. [quart] And if there's a lot of cash, it isn't a swap any more. The line is [ti4] 25% of the whole deal. [u1] Under that, you show [u1b] part of the gain if you got the cash, [u2] and [u2b] none if you paid it. [u3] At 25% or more, it's a sale for both sides, so you show [u3b] all of it, [u4] and [u4b] so does the other company. [big] Say that Panda gets [dd1] a crane worth [dd1b] $75,000, [dd2] and [dd2b] $25,000 in cash. That's exactly 25%. [dd3] So [ti5] [dd3b] all $20,000 of the gain is in income, [dd4] and the new crane goes on the books at [dd4b] $75,000. [map] So for any trade, ask [ti6] four questions, in this order. [mp1] Is the cash 25% or more? [mp1b] Then show all of the gain, or all of the loss. [mp2] If not, does the trade change the company's future cash? [mp2b] Then it's all of it, too, like the excavator. [mp3] If it doesn't, is there a loss? [mp3b] Show all of that. [mp4] Did you get some cash? [mp4b] Show that part of the gain. [mp5] And if it's no every time, [mp5b] the gain waits, as it did for the new truck.

## Slow payments (slow)

```screen
strip 4
# "No interest" means __@ti1=yellow it is in the price__
[left 38]
image cost-to-place-asset 1:1 w=480
[right]
big @v1 A concrete mixing machine, // bought January 1, Year 1
list plain
- @v2 __@v2b $40,000__ today
- @v3 __@v3b $60,000__ at the end of each // of the next three years
- @v5 Nobody waits three years __@v5b=yellow for free__
- @v4 A loan like this costs __@v4b 8%__
--- @pv
# What are the payments __@ti2 worth today__?
eq @x1 $60,000 | @x2 × 2.577097 | @x3 = __@x3b $154,626__
eq @x4 $154,626 + $40,000 | @x5 = ((@x5b $194,626))
small @x2 Present value of $1 a year for three years, at 8%, when each payment comes at the end of the year
text @x6 Does it have a cash price? __@x6b* Use that instead__
--- @part2
# The other $25,374 is __@ti3 interest__
stack max=220000 What Panda Builders Inc. pays in all: $220,000
- @z1 gray 40000 __@z1b $40,000__ ;; Today
- @z2 green 154626 __@z2b $154,626__ ;; The payments, today
- @z3 (hatch) 25374 __@z3b=yellow $25,374__ ;; Interest
text @z4 The machine costs $194,626, and __@z4b* only that__ is depreciated
--- @sj
strip done 4 @aa1 $194,626
# The note has __@ti4 a discount__
journal January 1, Year 1
- @aa1 Dr __@aa1b Equipment__ | 194,626
- @aa2 Dr __@aa2b* Discount on notes payable__ | 25,374
- @aa3 Cr __@aa3b Cash__ | 40,000
- @aa4 Cr __@aa4b Notes payable__ | 180,000
--- @sch
# Each year, __@ti5 8% of what is still owed__
table Year | Owed on January 1 | Interest, 8% | Payment | Still owed
- @bb1 Year 1 | $154,626 | __@bb1b $12,370__ | $60,000 | __@bb1c=black $106,996__
- @bb2 Year 2 | 106,996 | __@bb2b 8,560__ | 60,000 | 55,556
- @bb3 Year 3 | 55,556 | __@bb3b 4,444__ | 60,000 | __@bb3c 0__
- @bb4 (total) Interest | | ((@bb4b $25,374)) | |
```

The last one is slow payments. [v1] Panda buys a machine that makes concrete. [v2] It pays [v2b] $40,000 today, [v3] and then [v3b] $60,000 at the end of each of the next three years. The seller says that there's no interest. [v5] But nobody waits three years [v5b] for free, [ti1] so the interest is in the price. [v4] A loan like this one would cost [v4b] 8%. [pv] So what are the payments [ti2] worth today? [x1] Take $60,000 a year, [x2] and multiply by the present value factor for three years, at 8%. [x3] That's [x3b] $154,626. [x4] Add the $40,000, [x5] and the machine costs [x5b] $194,626. [x6] If the seller also has a cash price, [x6b] use that instead. [part2] In all, Panda pays $220,000. [z1] [z1b] $40,000 is for today, [z2] [z2b] $154,626 is what the payments are worth, [z3] and [z3b] $25,374 is [ti3] interest. [z4] So you depreciate the cost, and [z4b] only the cost. [sj] In the entry, [aa1] debit [aa1b] the equipment for that cost. [aa2] The interest goes in [ti4] [aa2b] a discount on the note. [aa3] Credit [aa3b] the cash, [aa4] and credit [aa4b] the note for all $180,000. [sch] Then the discount turns into interest, a year at a time. [ti5] It's 8% of what's still owed. [bb1] In Year 1, that's [bb1b] $12,370. The payment is $60,000, so Panda still owes [bb1c] $106,996. [bb2] In Year 2, it owes less, so the interest is [bb2b] $8,560. [bb3] In Year 3, it's [bb3b] $4,444, [bb3c] and then nothing is owed. [bb4] Add them up, and it's all [bb4b] $25,374.

## On one screen (recap)

```screen
strip off
# What does it cost without a cash price?
recap
- @cc1 :gift: A gift | @cc1b __@cc1c* Fair value__, and it is income
- @cc2 :chart-pie: A bundle | @cc2b Closing costs first, then __@cc2c* share by fair value__
- @cc3 :arrow-left-right: A real trade | @cc3b Fair value, and __@cc3c* the whole gain__
- @cc4 :hourglass: A swap | @cc4b __@cc4c* The gain waits__, and a loss never does
- @cc5 :coins: Cash back | @cc5b __@cc5c* That part__ of the gain, and from 25%, all of it
- @cc6 :calendar-clock: Slow payments | @cc6b What they are __@cc6c* worth today__
```

Here's the whole thing. [cc1] A gift is at [cc1b] [cc1c] fair value, and it's income. [cc2] For a bundle, [cc2b] add the closing costs first, and then [cc2c] share the cost by fair value. [cc3] A trade that changes something [cc3b] is at fair value, with [cc3c] the whole gain. [cc4] If nothing changes, [cc4b] [cc4c] the gain waits, but a loss never does. [cc5] If you get cash back, [cc5b] [cc5c] that part of the gain is income, and from 25%, all of it is. [cc6] And with slow payments, [cc6b] use what they're [cc6c] worth today.

## Where to go next (outro)

[links] So when nobody hands you a price, ask what the thing is worth today, and whether anything really changed. [next] In the next video, we'll stay with these assets, and see how to depreciate a building in parts, a whole fleet at once, and a mine by the ton. [date] Until then.
