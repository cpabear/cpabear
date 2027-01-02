---
number: 5.9
title: Components, composite rates, // and depletion
subtitle: A roof, a fleet of trucks, and a mine
bear: bicycle
voice: Brendon
spoken: shine
strip: A roof | A fleet | A mine
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## When one life doesn't fit (hook)

```screen
# One asset, one life. __@ti1=yellow That doesn't always fit__
cards h=230
- @a1 ![warehouse] __@a1b A roof__ ;; It wears out long // before the walls do
- @a2 ![three-trucks] __@a2b A fleet__ ;; Too many trucks // to follow one by one
- @a3 ![depletion-mine-fleet] __@a3b A mine__ ;; It doesn't wear out. // It gets used up
--- @way
# So there are __@ti2 three other ways__
table Name | How it spreads the cost
- @b1 Component depreciation | One asset, __@b1b in parts__
- @b2 Composite depreciation | Many assets, __@b2b at one rate__
- @b3 Depletion | A mine, __@b3b by the ton__
```

You usually depreciate an asset as one thing, with one life. But that [ti1] doesn't always fit. [a1] A warehouse has [a1b] a roof that wears out long before the walls do. [a2] A company with [a2b] a whole fleet has too many trucks to follow one by one. [a3] And [a3b] a mine doesn't wear out at all. It gets used up. [way] So there are [ti2] three other ways to spread a cost. [b1] Component depreciation takes one asset [b1b] in parts. [b2] Composite depreciation puts many assets together, [b2b] at one rate. [b3] And depletion spreads the cost of a mine [b3b] by the ton. [title] In this video, we'll use all three, for one company. We'll start with [comp] a warehouse, in two parts, and see [replace] what happens when it loses its roof. Then we'll take [fleet] a fleet of trucks, [retire] and sell one of them. Last, we'll open [mine] a mine, [ore] dig up the ore, [revise] and find out that there's more of it than we thought.

## A warehouse in two parts (comp)

```screen
strip 1
# Kodiak Mining Co.'s warehouse has __@ti1 two lives__
[left 38]
image warehouse 1:1 w=500
[right]
table Part | Cost | It lasts
- @c1 The roof | __@c1b $200,000__ | __@c1c 10 years__
- @c2 Everything else | __@c2b 800,000__ | __@c2c 40 years__
- @c3 (total) The warehouse | ((@c3b=black $1,000,000)) |
--- @each
# Each part has __@ti2 its own depreciation__
table A year of depreciation | | Amount
- @d1 The roof | $200,000 ÷ 10 years | __@d1b $20,000__
- @d2 Everything else | $800,000 ÷ 40 years | __@d2b 20,000__
- @d3 (total) In two parts | | ((@d3b $40,000))
text @d4 U.S. GAAP __@d4b* allows this, but doesn't require it__
--- @one
# As one asset, __@ti3 the expense is lower__
columns h=300 max=48000 $
- @e1 One asset | ((@e1b=black 25000))
- @e2 Two parts | ((@e2b 40000))
text @e3 In parts, the roof's cost is used up __@e3b* when the roof is__
```

Kodiak Mining Co. buys a warehouse for a million dollars. But it won't all last [ti1] equally long. [c1] The roof is [c1b] $200,000 of that, and it lasts [c1c] 10 years. [c2] Everything else is [c2b] $800,000, [c2c] and it lasts 40. [c3] [c3b] So Kodiak treats it as two assets. [each] Each part gets [ti2] its own depreciation. To keep it simple, there's no salvage value. [d1] The roof is [d1b] $20,000 a year. [d2] The rest is [d2b] $20,000, too. [d3] So together, it's [d3b] $40,000 a year. [d4] U.S. GAAP [d4b] allows this, but it doesn't make anyone do it. [one] What if Kodiak treats the warehouse as one asset? [e1] Then a million dollars over 40 years is [e1b] $25,000 a year. [e2] In two parts, it was [e2b] $40,000. So the early years have [ti3] less expense. But that's as if the roof would last as long as the walls. [e3] In parts, its cost is used up [e3b] when the roof is.

## The roof is gone (replace)

```screen
strip 1
# In Year 9, __@ti1=yellow a storm takes the roof__
[left 36]
image torn-roof 1:1 w=460
[right]
big @f1 The roof is __@f1b eight years old__
stack max=200000 What the old roof cost: $200,000
- @f2 gray 160000 __@f2b $160,000__ ;; Already depreciated
- @f3 (hatch) 40000 __@f3b=yellow $40,000__ ;; Not yet
--- @out
# What was left of the old roof is __@ti2=yellow a loss__
journal January 1, Year 9
- @g1 Dr __@g1b Accumulated depreciation__ | 160,000
- @g2 Dr __@g2b=yellow* Loss on disposal__ | 40,000
- @g3 Cr __@g3b Building: old roof__ | 200,000
--- @new
strip done 1 @h3 $44,000 a year
# The new roof is __@ti3 a new asset__
journal January 1, Year 9
- @h1 Dr __@h1b Building: new roof__ | 240,000
- @h1 Cr Cash | 240,000
eq @h2 $240,000 ÷ 10 years = __@h2b $24,000__ a year
eq @h3 Year 9: $24,000 + $20,000 for the rest = ((@h3b $44,000))
--- @whole
# What if the warehouse was __@ti4=yellow one asset__?
list plain
- @i1 Nobody knows __@i1b what the old roof cost__
- @i2 So it may show __@i2b=yellow no loss__ for the old roof
- @i3 The new roof still goes __@i3b* on the books__ ;; @i4 Debit the building, or its accumulated depreciation
- @i5 Either way, the warehouse goes up __@i5b by $240,000__
```

Now watch what the parts are good for. At the start of Year 9, [ti1] a storm takes the roof, and it isn't insured. [f1] The roof is [f1b] eight years old. [f2] So [f2b] $160,000 of its cost is already depreciated, [f3] and [f3b] $40,000 isn't. [out] That roof is gone, so take it off the books. [g1] Debit [g1b] its accumulated depreciation, [g3] and credit [g3b] what it cost. [g2] The $40,000 between them is [ti2] [g2b] a loss. [new] Then Kodiak puts on [ti3] a new roof. [h1] That's a new asset, so [h1b] debit it for what it costs, $240,000. [h2] It lasts 10 years, so that's [h2b] $24,000 a year. [h3] Add $20,000 for the rest of the building, and Year 9's depreciation is [h3b] $44,000. [whole] And what if Kodiak had treated it all as [ti4] one asset? [i1] Then its records don't say [i1b] what the old roof cost. [i2] If it can't work that out, there's [i2b] no loss to show. [i3] The new roof still goes [i3b] on the books. [i4] You debit the building, or you take it out of accumulated depreciation. [i5] Either way, the warehouse goes up [i5b] by $240,000.

## One rate for a fleet (fleet)

```screen
strip 2
# Too many to follow __@ti1 one by one__
buckets h=210
- @j1 ![three-trucks] Group depreciation
  - @j1b Assets __@j1c of the same kind__
- @j2 ![loader] Composite depreciation
  - @j2b __@j2c Different kinds__ together
text @j3 Both have one rate, and __@j3b* one accumulated depreciation account__
--- @sch
# First, __@ti2 a year of depreciation__ for each kind
table The fleet | Cost | Less salvage | Years | A year
- @k1 Trucks | __@k1a $300,000__ | __@k1b $270,000__ | __@k1c 6__ | __@k1d $45,000__
- @k2 Loaders | 180,000 | 144,000 | 8 | __@k2b 18,000__
- @k3 Trailers | 120,000 | 90,000 | 10 | __@k3b 9,000__
- @k4 (total) The fleet | ((@k4b=black $600,000)) | ((@k4c=black $504,000)) | | ((@k4d $72,000))
--- @rate
# The rate is a share of __@ti3 the whole cost__
eq @l1 $72,000 ÷ $600,000 of cost | @l2 = ((@l2b 12%)) a year
list plain
- @l3 Don't divide by __@l3b=yellow the $504,000__
- @l4 The salvage value is __@l4b* already out__ of the $72,000
--- @life
# And its life comes from __@ti4 what is depreciated__
eq @m1 $504,000 ÷ $72,000 a year | @m2 = ((@m2b 7 years))
stack max=504000 The fleet's $504,000, seven years of $72,000
- @m3 green 72000 Year 1
- @m3+0.3 green 72000 Year 2
- @m3+0.6 green 72000 Year 3
- @m3+0.9 green 72000 Year 4
- @m3+1.2 green 72000 Year 5
- @m3+1.5 green 72000 Year 6
- @m3+1.8 green 72000 Year 7
--- @ent
# One entry for __@ti5 the whole fleet__
journal December 31, Year 1
- @n1 Dr __@n1b Depreciation expense__ | 72,000
- @n2 Cr __@n2b Accumulated depreciation: fleet__ | 72,000
eq @n3 12% × $600,000 = __@n3b $72,000__
```

Next, Kodiak's fleet. It has trucks, loaders, and trailers, and nobody wants to follow them [ti1] one by one. [j1] If they were [j1b] all [j1c] of the same kind, you'd call it group depreciation. [j2] With [j2b] [j2c] different kinds together, it's composite. The work is the same. [j3] There's one rate, and [j3b] one accumulated depreciation account for all of them. [sch] To get the rate, start with [ti2] a year of depreciation for each kind. [k1] The trucks cost [k1a] $300,000. Less their salvage value, that's [k1b] $270,000. Over [k1c] six years, it's [k1d] $45,000 a year. [k2] The loaders come to [k2b] $18,000, [k3] and the trailers to [k3b] $9,000. [k4] So the fleet cost [k4b] $600,000. Kodiak will depreciate [k4c] $504,000 of that, at [k4d] $72,000 a year. [rate] [l1] Now divide the $72,000 by [ti3] the whole cost, [l2] and the rate is [l2b] 12%. [l3] It's easy to divide by [l3b] the $504,000 instead. [l4] But the salvage value is [l4b] already out of the $72,000, so you'd take it out twice. [life] The fleet has a life, too, and that one does come from [ti4] the $504,000. [m1] At $72,000 a year, [m2] it lasts [m2b] seven years. [m3] So after seven years like this, the whole $504,000 is used up. [ent] So every December, there's one entry for [ti5] the whole fleet. [n1] Debit [n1b] depreciation expense, [n2] and credit [n2b] the fleet's accumulated depreciation. [n3] It's 12% of the cost, or [n3b] $72,000.

## One truck leaves (retire)

```screen
strip 2
# In Year 3, __@ti1 one truck is sold__
[left 38]
image truck-sale 1:1 w=480
[right]
table January 1, Year 3 | Amount
- @o1 What the truck cost | __@o1b=black $50,000__
- @o2 What it sells for | __@o2b $18,000__
big @o3 Is that __@o3b=yellow a loss__?
text @o4 Nobody followed __@o4b one truck's depreciation__
--- @non
# There is __@ti2 no gain and no loss__
journal January 1, Year 3
- @p1 Dr __@p1b Cash__ | 18,000
- @p2 Dr __@p2b* Accumulated depreciation: fleet__ | 32,000
- @p3 Cr __@p3b Fleet__ | 50,000
--- @avg
# A fleet's rate __@ti3 expects this__
buckets h=170
- @q1 ![calendar] Some leave early
  - @q1b The account gives up __@q1c a little more__
- @q2 ![truck-repair] Some last longer
  - @q2b The account gives up __@q2c a little less__
text @q3 Over the whole fleet, __@q3b* it evens out__
--- @acct
# What is left in __@ti4 the account__?
tacct Accumulated depreciation: fleet
- @r1 right Year 1 | 72,000
- @r2 right Year 2 | 72,000
- @r3 left The truck | 32,000
- @r4 right (total) Left | ((@r4b $112,000))
--- @nxt
strip done 2 @s3 $66,000 in Year 3
# The rate stays, and __@ti5 the cost goes down__
eq @s1 $600,000 - $50,000 = __@s1b $550,000__ of cost left
eq @s2 12% × $550,000 | @s3 = ((@s3b $66,000)) in Year 3
text @s4 Not __@s4b=yellow $72,000__: that truck is gone
```

Two years later, Kodiak [ti1] sells one truck. [o1] It had cost [o1b] $50,000, [o2] and it sells for [o2b] $18,000. [o3] Is that [o3b] a loss? You can't say, [o4] because nobody followed [o4b] that one truck's depreciation. It's all in the fleet's account. [non] So there's [ti2] no gain and no loss. [p1] Debit [p1b] cash for the $18,000. [p3] Credit [p3b] the fleet for the truck's full cost. [p2] And the other $32,000 comes out of [p2b] accumulated depreciation. [avg] Why is that fair? Because the rate is an average, and it [ti3] expects this. [q1] Some trucks leave early, [q1b] and take [q1c] more out of the account than they put in. [q2] Others last longer than planned, [q2b] [q2c] and take less. [q3] Over the whole fleet, [q3b] it evens out. [acct] So what's left in [ti4] the account? [r1] $72,000 went in for Year 1, [r2] and another $72,000 for Year 2. [r3] The truck took out $32,000, [r4] so there's [r4b] $112,000. [nxt] In Year 3, [ti5] the rate stays at 12%, but the fleet is smaller. [s1] Its cost is now [s1b] $550,000, [s2] [s3] so depreciation is [s3b] $66,000. [s4] It isn't [s4b] $72,000 any more, because that truck is gone.

## What a mine costs (mine)

```screen
strip 3
# A mine gets __@ti1 used up__
[left 42]
image depletion-mine-fleet 4:3 w=560
[right]
big @t1 The name for that is __@t1b* depletion__
list plain
- @t2 Mines, oil, gas, and __@t2b timber__
- @t3 The cost is spread over __@t3b the tons__
--- @law
# The law says: __@ti2 clean it up__ at the end
stack max=1300000 Cleaning up will cost $1,300,000, years from now
- @u1 green 700000 __@u1b $700,000__ ;; What that is worth today
- @u2 (hatch) 600000 __@u2b=yellow $600,000__ ;; An expense of later years
text @u3 Only __@u3b* what it's worth today__ goes into the mine
--- @add
# So what is there __@ti3 to spread__?
bridge h=400 $
- @v1 (start) The right // to dig | ((@v1b=black 7,300,000))
- @v2 Opening // the mine | ((@v2b +800,000))
- @v3 Cleaning // it up | ((@v3b +700,000))
- @v4 The land, // afterward | ((@v4b -400,000))
- @v5 (total) To spread | ((@v5b 8,400,000))
--- @ton
# One ton costs __@ti4 $2.40__
eq @w1 $8,400,000 ÷ __@w1b 3,500,000 tons__ | @w2 = ((@w2b $2.40 a ton))
text @w3 Nobody can count them yet, so it is __@w3b* an estimate__
```

Last, the mine. A mine doesn't get old, it gets [ti1] used up. [t1] The name for that is [t1b] depletion. [t2] You use it for mines, for oil and gas, and for [t2b] timber. [t3] And you spread the cost over [t3b] the tons, not the years. So what does a mine cost? One part is easy to get wrong. [law] The law makes Kodiak [ti2] clean up the land when it's done, and that will take $1.3 million. But it's years from now, [u1] so today it's worth only [u1b] $700,000. [u3] That's [u3b] the part that goes into the mine. [u2] The other [u2b] $600,000 comes in later, a little each year, as an expense. [add] Now add it all up. [v1] Kodiak pays [v1b] $7.3 million for the right to dig. [v2] It spends [v2b] $800,000 on roads and tunnels to open the mine. [v3] Cleaning up adds [v3b] the $700,000. [v4] When it's all over, the land can be sold for [v4b] $400,000, so take that off, like a salvage value. [v5] That leaves [v5b] $8,400,000 [ti3] to spread. [ton] [w1] Kodiak expects to get [w1b] 3,500,000 tons out of the ground. [w2] So every ton costs [ti4] [w2b] $2.40. [w3] But nobody can count what's still under the ground, so that's only [w3b] an estimate.

## From the mine to the customer (ore)

```screen
strip 3
# First, the cost goes into __@ti1 inventory__
eq @x1 __@x1b 400,000 tons__ dug up × $2.40 | @x2 = ((@x2b $960,000))
journal Year 1
- @x3 Dr __@x3b* Inventory: ore__ | 960,000
- @x4 Cr __@x4b Accumulated depletion__ | 960,000
--- @sold
# It is an expense __@ti2 when the ore is sold__
stack max=960000 The ore from Year 1: 400,000 tons
- @y1 green 840000 __@y1b $840,000__ ;; Sold, 350,000 tons: cost of goods sold
- @y2 gray 120000 __@y2b $120,000__ ;; In the yard, 50,000 tons
--- @bs
# The mine and the ore have __@ti3 a line each__
statement Kodiak Mining Co. ;; Balance Sheet, December 31, Year 1 | Amount
- @z1 Inventory: ore | __@z1b $120,000__
- @z2 Copper mine | __@z2b 8,800,000__
- @z3 Accumulated depletion | __@z3b (960,000)__
- @z4 (total) Copper mine, net | ((@z4b $7,840,000))
text @z5 The land's $400,000 is __@z5b=yellow* still in the cost__
```

In Year 1, [x1] Kodiak digs up [x1b] 400,000 tons. [x2] At $2.40 each, that's [x2b] $960,000. Is that an expense? Not yet. [x3] The ore is something to sell, so the cost goes into [x3b] [ti1] inventory. The miners' pay goes there, too. [x4] And the credit goes to [x4b] accumulated depletion. [sold] It becomes an expense [ti2] when the ore is sold. [y1] Kodiak sells 350,000 tons, so [y1b] $840,000 moves to cost of goods sold. [y2] The other 50,000 tons are still in the yard, and [y2b] $120,000 stays with them. [bs] On the balance sheet, [ti3] each has a line. [z1] The ore is in inventory, at [z1b] $120,000. [z2] The mine is there at [z2b] $8.8 million, [z3] less [z3b] $960,000 of depletion. [z4] So it's [z4b] $7,840,000, net. [z5] Why $8.8 million, and not 8.4? Because what the land will bring in [z5b] only limits how much you deplete. It isn't taken out of the cost.

## There is more ore (revise)

```screen
strip 3
# In Year 2, a survey finds __@ti1 more copper__
[left 38]
image survey-truck 1:1 w=480
[right]
table Tons still in the ground | Tons
- @aa1 As planned | __@aa1b=black 3,100,000__
- @aa2 The new count | __@aa2b 3,720,000__
text @aa3 Year 1 __@aa3b* stays as it was__
text @aa4 The old count was __@aa4b the best estimate__ at the time
--- @nr
strip done 3 @bb5 $2.00 a ton
# Spread __@ti2 what is left__ over __@ti3 what is left__
table The mine | Amount
- @bb1 To spread, at the start | $8,400,000
- @bb2 Used up in Year 1 | (960,000)
- @bb3 (total) Left to spread | ((@bb3b=black $7,440,000))
eq @bb4 $7,440,000 ÷ 3,720,000 tons | @bb5 = ((@bb5b $2.00 a ton))
eq @bb6 Year 2: 450,000 tons × $2.00 | @bb7 = __@bb7b $900,000__
```

In Year 2, a survey of the mine finds [ti1] more copper. [aa1] After Year 1, there should've been [aa1b] 3.1 million tons left. [aa2] The new count is [aa2b] 3,720,000. What do you do with Year 1? [aa3] Nothing. It [aa3b] stays as it was, [aa4] because the old count was [aa4b] the best estimate at the time. You do the same when a machine turns out to last longer. [nr] You spread [ti2] the cost that's left over [ti3] the tons that are left. [bb1] Start with the $8.4 million, [bb2] and take off the $960,000 from Year 1. [bb3] There's [bb3b] $7,440,000 left to spread. [bb4] Divide by the new count, [bb5] and from now on, a ton costs [bb5b] $2.00. [bb6] If Kodiak digs up 450,000 tons in Year 2, [bb7] that's [bb7b] $900,000 into inventory.

## On one screen (recap)

```screen
strip off
# A roof, a fleet, and a mine
recap
- @cc1 :layers: Parts | @cc1b Each has __@cc1c* its own life__
- @cc2 :hammer: A part is replaced | @cc2b What was left is __@cc2c=yellow* a loss__
- @cc3 :percent: A fleet's rate | @cc3b A year's depreciation ÷ __@cc3c* the whole cost__
- @cc4 :truck: A truck leaves | @cc4b __@cc4c* No gain, no loss__
- @cc5 :pickaxe: A mine's cost | @cc5b Add __@cc5c* the cleanup__, and take off the land
- @cc6 :coins: A ton of ore | @cc6b __@cc6c* Inventory first__, an expense when it's sold
```

So what do you take from a roof, a fleet, and a mine? [cc1] When one asset is in parts, [cc1b] each part has [cc1c] its own life. [cc2] If a part is replaced early, [cc2b] what was left of it is [cc2c] a loss. [cc3] For a fleet, the rate is [cc3b] a year's depreciation divided by [cc3c] the whole cost. [cc4] When a truck leaves, there's [cc4b] [cc4c] no gain and no loss. [cc5] In a mine's cost, [cc5b] add [cc5c] the cleanup at today's value, and take off what the land will bring. [cc6] And each ton goes [cc6b] to [cc6c] inventory first, and becomes an expense when it's sold.

## Where to go next (outro)

[links] That's the last video on buildings and machines. [next] In the next one, we'll turn to investments: what a company does with the shares and bonds of other companies, and three questions that tell you how to account for them. [date] I'll see you there.
