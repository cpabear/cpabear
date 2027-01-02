---
number: 5.4
title: Impairment of assets you keep
subtitle: Can you get it back, and if not, how much is lost?
bear: balloons
voice: Gillian
spoken: shine
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## What impairment means (hook)

```screen
# Impairment: the books __@ti1=yellow show too much__
[left 38]
image factory-machine 1:1 w=480
[right]
list plain
- @mor The books show __@mor2 more than // the company can get back__
- @cst Depreciation was __@cst2=yellow not fast enough__
- @wr So the company __@wr2* writes it down__
- @ls The loss goes in __@ls2 this year's income__
--- @kro
# Kroger built __@ti2 automated warehouses__
logo kroger
[left 38]
image robot-warehouse 1:1 w=500
[right]
big @onl To fill __@onl2 online grocery orders__
list plain
- @cl In 2025, it decided to close __@cl3 three__, // and to cancel __@cl4 a fourth__
- @bk The books showed more for each one // than __@bk2* all of the cash it expected__
small Kroger's Form 10-K for fiscal 2025, Note 19
--- @chg
# Kroger's charges came to __@c25 $2.5 billion__
logo kroger
stack @chg max=2.5 __@irc Impairment and related charges__, fiscal 2025
- @chg green 2.15 Write-downs and other charges
- @oc (hatch) 0.35 $350 million ;; __@oc2 Paid to a partner__
stack @op max=2.5 Operating profit, fiscal 2025
- @op gray 1.9 __@o19 $1.9 billion__
small Kroger's Form 10-K for fiscal 2025
```

Impairment means that [ti1] the books show too much for an asset: [mor] [mor2] more than the company can ever get back from it. [cst] Depreciation takes the cost down a little each year, but sometimes, that [cst2] isn't fast enough. [wr] So the company [wr2] writes the asset down, [ls] and the loss goes in [ls2] this year's income. [kro] Kroger, the supermarket chain, built [ti2] automated warehouses [onl] to fill [onl2] online grocery orders. [cl] In 2025, it decided to close [cl3] three of them, and to cancel [cl4] a fourth. [bk] For each one, the books showed more than [bk2] all of the cash that Kroger expected from using it and selling it. [chg] So Kroger wrote them down, and recorded [c25] $2.5 billion of [irc] impairment and related charges. [oc] About $350 million of that was [oc2] a payment to a partner. [op] And after all of it, Kroger's operating profit for the year was [o19] $1.9 billion. [title] In this video, we'll see [when] when to test an asset, and the two steps: [step1] is there a loss, and [step2] how big is it? Then we'll see [two kart] why the two steps use different numbers, [after] what happens in the years after, and [group] what changes when assets work together in a group.

## When to test (when)

```screen
# Cub Entertainment runs __@ti1 a theme park__
[left 38]
image coaster 1:1 w=500
[right]
big @cst Its roller coaster
list plain
- @nev Does it test the ride __@nev2=yellow every year__? No
- @sg Only when __@sg2* something goes wrong__, // and the cost may not come back
--- @v1
# In Year 3, __@ti2 the riders stop coming__
[left 38]
image lone-rider 1:1 w=500
[right]
columns h=380 max=95000
- (legend) gray Riders in a year
- @v1 Year 1 | ((@r1=black 90000))
- @v2 Year 2 | ((@r2=black 85000))
- @v3 green Year 3 | ((@r3 40000))
--- @ev
# A __@ti3* triggering event__ starts the test
cards h=230
- @t1 ![share-drop] The __@m1 market price // drops__ a lot
- @t2 ![closed-hill] Its use __@m2 changes // for the worse__
- @t3 ![trend] It __@m3 keeps losing // money__
text @nt No triggering event, __@nt2=yellow* no test__
```

[ti1] Cub Entertainment runs a theme park, and [cst] one of its rides is a roller coaster. [nev] Does it have to test the coaster for impairment [nev2] every year? No. [sg] It tests the ride only [sg2] when something goes wrong, and the cost may not come back. [v1] Look at the riders. In Year 1, [r1] 90,000 people rode the coaster. [v2] In Year 2, [r2] 85,000. [v3] Then a bigger park opened nearby, and [ti2] in Year 3, only [r3] 40,000 came. [ev] That's called [ti3] a triggering event, and there are other kinds. [t1] The asset's [m1] market price could drop a lot. [t2] Its use could [m2] change for the worse, like a ski lift with no snow. [t3] Or it could [m3] keep losing money, year after year. [nt] So look for an event like one of these first. Without a triggering event, there's [nt2] no test.

## Step 1: will the cost come back? (step1)

```screen
# __@ti1 Step one__ asks if there is a loss
stairs
- @q0 Did something // go wrong? | @q0+1.2 No > No test
- @q1 Is the __@q1c cash__ less than // the __@q1d carrying amount__? | @q1+1.2 No > No loss
- @q2 (end) Write it down // to fair value
--- @two
# Cub Entertainment tests __@ti2 two rides__
cards h=280
- @car ![carousel] The carousel ;; On the books at __@c8 $800,000__
- @coa ![coaster] The roller coaster ;; On the books at __@c9 $800,000__
text @ca __@ca2* Carrying amount__: cost, less the depreciation so far
--- @un
# Will __@ti3 the cash__ cover it?
[left 38]
image register 1:1 w=460
[right]
big @un __@un0* Undiscounted cash flows__
list plain
- @un1 All of the cash that the ride // is __@un1b expected to bring in__
- @un4 And what it __@un4b would sell for__ at the end
- @un2 Simply __@un2b added up__
- @un3 __@un3b=yellow Nothing taken off__ for the wait
--- @cs
# The carousel __@ti4 earns its cost back__
stack max=850 Carrying amount
- @cs gray 800 $800,000
stack @cf max=850 $170,000 a year, for five years
- @cf green 170 Year 4
- @cf+0.4 green 170 Year 5
- @cf+0.8 green 170 Year 6
- @cf+1.2 green 170 Year 7
- @cf+1.6 green 170 Year 8
eq @c85 __@c85+0.3 $850,000__ is more than $800,000, | @stp __@stp2* so stop: no loss__
--- @f6
# A low fair value __@ti7 is not enough__
[left 38]
image carousel 1:1 w=500
[right]
table The carousel |
- @f6 Fair value | ((@f6c=black $600,000))
- @f6 Carrying amount | $800,000
- @f6b (total) Loss to record | ((@f0 $0))
text @kp __@kp2* It passed step one__, so stop there
--- @rc
# The roller coaster __@ti5=yellow does not__
stack max=850 Carrying amount
- @rc gray 800 $800,000
stack @cc max=850 $150,000 a year, for four years
- @cc green 150 Year 4
- @cc+0.4 green 150 Year 5
- @cc+0.8 green 150 Year 6
- @cc+1.2 green 150 Year 7
eq @c60 __@c60+0.3 $600,000__ is less than $800,000, | @go __@go2* so go on to step two__
--- @ex
# Only __@ti6 a shortfall__ leads to step two
table The cash, undiscounted | Carrying amount | Is there a loss?
- @x1 $850,000 | $800,000 | __@x1b No__
- @x2 ((@x2+0.3 $800,000)) | $800,000 | @x2b __@x2b+0.2* No__
- @x3 $600,000 | $800,000 | __@x3b=yellow Yes__
```

There are two steps, and [ti1] step one asks if there's a loss at all. [q0] Something has gone wrong at the park. [q1] So compare [q1c] the cash that the ride will bring in with [q1d] the amount on the books, which is called the carrying amount. [q2] You write the ride down only if the cash is less. [two] Fewer people are coming to the whole park, so Cub tests [ti2] two rides: [car] a carousel, which is on the books at [c8] $800,000, [coa] and the coaster, which is also at [c9] $800,000. [ca] That [ca2] carrying amount is the cost, less all of the depreciation so far. [un] If Cub just keeps running the ride, will [ti3] the cash cover that? For this step, use [un0] the undiscounted cash flows. [un1] Take all the cash that the ride is [un1b] expected to bring in, [un4] and anything that it [un4b] would sell for at the end, [un2] and [un2b] add it up. Cub's two rides won't sell for anything by then. [un3] You [un3b] don't take anything off for the wait. [cs] Start with the carousel. [cf] It should bring in $170,000 a year for five more years. [c85] That's $850,000, [ti4] so the cost comes back, [stp] and [stp2] you stop. There's no loss. [f6] But a buyer would pay only [f6c] $600,000 for the carousel today. Isn't that a loss? No, [ti7] that isn't enough. [kp] The carousel [kp2] passed step one, [f6b] so Cub records [f0] nothing. [rc] Now the coaster. [cc] It should bring in $150,000 a year, for four more years. [c60] That's $600,000, [ti5] which doesn't cover $800,000. [go] So the coaster [go2] goes on to step two. [ex] In short, only [ti6] a shortfall counts. [x1] With $850,000 of cash, there was [x1b] no loss. [x3] With $600,000, [x3b] there was. [x2] And with exactly $800,000? The cost still comes back, so there's [x2b] no loss.

## Step 2: how much is lost? (step2)

```screen
# __@ti1 Step two__ asks how big the loss is
[left 38]
image offer 1:1 w=480
[right]
big @fv __@fv2* Fair value__
list plain
- @fv3 What a buyer would __@fv4 pay today__
- @c50 The roller coaster's is __@c50b $500,000__
--- @b1
# Write it __@ti2 down to fair value__
bridge h=460 $
- @b1 (start) Carrying amount | ((@b8=black 800,000))
- @ls Impairment loss | ((@l3 -300,000))
- @b2 (total) Fair value | ((@b5 500,000))
--- @je
# The entry takes the loss __@ti3 this year__
journal December 31, Year 3
- @dr Dr __@dr2* Impairment loss__ | 300,000
- @cr Cr __@cr2 Accumulated depreciation__ | 300,000
--- @stm
# Where the $300,000 __@ti4 lands__
statement Cub Entertainment ;; December 31, Year 3 | Before | After
- @bs (label) Balance sheet | |
- @bs > __@bs2=arrow Roller coaster, net__ | $800,000 | ((@s5 $500,000))
- @is (label) Income statement | |
- @is > __@is2=arrow Impairment loss__ | | (300,000)
text @oi It is part of __@oi2* operating income__
--- @kst
# Kroger did __@ti5 the same math__
logo kroger
stack max=212 Other long-lived assets, fiscal 2025
- @k1 gray 212 __@k212 $212 million__ ;; Carrying amount
stack max=212
- @k2 gray 75 __@k75 $75 million__ ;; Fair value, the new cost
- @k3 green 137 __@k137 $137 million__ ;; Impairment loss
small Kroger's Form 10-K for fiscal 2025, Note 7
```

[ti1] Step two asks how big the loss is, and it uses a different number: [fv] [fv2] fair value. [fv3] That's what a buyer would [fv4] pay for the asset today. [c50] For the coaster, it's [c50b] $500,000. [b1] So start with the carrying amount, [b8] $800,000, [b2] and go [ti2] down to fair value, [b5] $500,000. [ls] The loss is the difference, [l3] $300,000. [je] Now record it, [ti3] this year. [dr] Debit [dr2] impairment loss, because that part of the cost isn't coming back. [cr] And credit [cr2] accumulated depreciation, which brings the coaster down. [stm] Here's where it [ti4] lands. [bs] On the balance sheet, [bs2] the coaster is at [s5] $500,000. [is] On the income statement, [is2] there's a $300,000 loss, [oi] and it's part of [oi2] operating income. It's easy to put it lower down, next to interest, but that's wrong. [kst] Kroger did [ti5] the same math with other assets in 2025, including stores that it planned to close. [k1] They were on the books at [k212] $212 million. [k2] Their fair value was [k75] $75 million, [k3] so the loss was [k137] $137 million.

## Two questions, two numbers (two)

```screen
# Each question has __@ti1 a number of its own__
buckets h=200
- @q1 ![magnifier] Is there a loss?
  - @q1a Use the __@q1b* undiscounted cash flows__
  - @q1a $600,000
- @q2 ![scale] How big is it?
  - @q2a Use __@q2b* fair value__
  - @q2a $500,000
--- @tr
# The mistake is to __@ti2=yellow mix them up__
table Take $800,000, and subtract | The loss
- @tr The cash flows, __@tr6 $600,000__ | __@bad=yellow $200,000__
- @rt Fair value, __@rt5 $500,000__ | ((@rt3 $300,000))
--- @wh
# Why is it worth __@ti3 only $500,000__?
timeline 0..4.6
- @wh 0 Today
- @p1 1 __@p15 $150,000__ ;; Year 4
- @p1+0.4 2 $150,000 ;; Year 5
- @p1+0.8 3 $150,000 ;; Year 6
- @p1+1.2 4 $150,000 ;; Year 7
- @wt span gray 0..4 __@wt2 Four years to wait__
eq 4 × $150,000 = __@p6* $600,000__
text @by A buyer pays __@by2 less today__ for cash that __@by3 comes later__
--- @ez
# So step one is __@ti4 easier to pass__
[left 38]
image coin-jar 1:1 w=480
[right]
list plain
- @ez Step one __@ez2=yellow ignores the wait__
- @fl An asset has to be __@fl2* in real trouble__ // to fail it
```

So why does [ti1] each step have a number of its own? [q1] Step one only asks if there's a loss. [q1a] It uses [q1b] the undiscounted cash flows. [q2] Step two asks how big it is, [q2a] and it uses [q2b] fair value. [tr] A common mistake is to [ti2] mix them up. If you subtract the cash flows, [tr6] $600,000, [bad] you get a loss of $200,000. That's wrong. [rt] Subtract fair value, [rt5] $500,000, and the loss is [rt3] $300,000. [wh] But the coaster will bring in [p6] $600,000. Why is it worth [ti3] only $500,000? [p1] Because the cash comes in slowly, [p15] $150,000 a year, [wt] and the last of it is [wt2] four years away. [by] Money is worth less when you have to wait for it, so a buyer pays [by2] less today for cash that [by3] comes later. [ez] Step one [ez2] ignores the wait, and that makes it [ti4] easier to pass. [fl] An asset has to be [fl2] in real trouble to fail it.

## A case with five numbers (kart)

```screen
# The go-kart track __@ti1 loses half its customers__
[left 38]
image kart-track 1:1 w=500
[right]
table The plan: __@kp* keep it__ |
- @n1 Cost | __@n1b $700,000__
- @n2 Accumulated depreciation | __@n2b 300,000__
- @n3 Undiscounted cash flows | __@n3b 350,000__
- @n4 Fair value | __@n4b 280,000__
- @n5 Costs to sell | __@n5b 15,000__
--- @wk
# First, find __@ti2 the carrying amount__
eq $700,000 | @w1 - $300,000 | @w2 = ((@w4 $400,000))
list numbers
- @s1 Is there a loss? __@s1b Yes__: $350,000 is less than $400,000
- @w5 How big is it? $400,000 - __@w5b $280,000__ = __@w12* $120,000__
--- @ms
# Three ways to __@ti3=yellow get it wrong__
table The mistake | The loss would be
- @m1 Use __@m1b=yellow the cash flows__ to measure the loss | ((@m5=black $50,000))
- @m2 Take off __@m2b=yellow the costs to sell__ | ((@m13=black 135,000))
- @m3 __@m3b=yellow Forget the depreciation__ so far | ((@m42=black 420,000))
```

Now a case with more numbers than you need. [ti1] Cub's go-kart track loses half of its customers, and Cub plans to [kp] keep it. [n1] It cost [n1b] $700,000, [n2] with [n2b] $300,000 of accumulated depreciation. [n3] The undiscounted cash flows are [n3b] $350,000. [n4] The fair value is [n4b] $280,000, [n5] and selling it would cost [n5b] $15,000. [wk] First, find [ti2] the carrying amount. [w1] Take the depreciation off the cost, [w2] and that's [w4] $400,000. [s1] Step one: is there a loss? [s1b] Yes, because the cash is only $350,000. [w5] Step two: subtract [w5b] the fair value, and the loss is [w12] $120,000. [ms] There are three easy ways to [ti3] get this wrong. [m1] Use [m1b] the cash flows, and you get [m5] $50,000. [m2] Take off [m2b] the costs to sell, and you get [m13] $135,000. But Cub is keeping the track, so it won't pay those. [m3] And if you [m3b] forget the depreciation so far, you get [m42] $420,000.

## The years after a loss (after)

```screen
# Fair value becomes __@ti1 the new cost__
table The roller coaster | Before the loss | After the loss
- @d1 Carrying amount | $800,000 | @d3 ((@d5 $500,000))
- @d1 Years left | 4 | @d3 4
- @d2 (total) Depreciation a year | ((@d20=black $200,000)) | @d4 ((@d12 $125,000))
small @d1 Straight-line, with no salvage value
--- @sm
# The expense comes __@ti2 sooner__, and adds up the same
stack max=800 __@tot $800,000__, with no loss
- @e1 gray 200 $200,000 ;; Year 4
- @e1+0.3 gray 200 $200,000 ;; Year 5
- @e1+0.6 gray 200 $200,000 ;; Year 6
- @e1+0.9 gray 200 $200,000 ;; Year 7
stack max=800 $800,000, with the loss
- @e2 green 300 __@e23 $300,000__ ;; Year 3, the loss
- @e3 gray 125 __@e125 $125,000__ ;; Year 4
- @e3+0.3 gray 125 $125,000 ;; Year 5
- @e3+0.6 gray 125 $125,000 ;; Year 6
- @e3+0.9 gray 125 $125,000 ;; Year 7
text @mv No new cost: __@mv2* the expense comes earlier__
--- @pop
# What if the riders __@ti3 come back__?
[left 38]
image full-coaster 1:1 w=500
[right]
table December 31, Year 4 |
- @f5 Fair value | ((@f55 $550,000))
- @f3 On the books | ((@f37=black $375,000))
text @nv Write it back up? __@nv2=yellow* Never__
--- @cht
# On the books, it __@ti4 only goes down__
chart h=520 x=0..4 y=0..600:200 $ xt="0 Year 3, 1 Year 4, 2 Year 5, 3 Year 6, 4 Year 7"
- @cht (hl@yr) line dark 0,500 1,375 2,250 3,125 4,0 at=0.35,140 ;; $125 less a year
- @dot (hl@nou) dot green 1,550 at=1.2,560 ;; Fair value: $550
small @cht On the books, in thousands of dollars
```

What happens in Year 4? The coaster has [ti1] a new cost, and depreciation goes on from there. [d1] Before the loss, it was $800,000 over four more years, [d2] or [d20] $200,000 a year. [d3] Now it's [d5] $500,000 over four years, [d4] so [d12] $125,000 a year. [sm] In the end, [tot] the same $800,000 becomes an expense. [e1] Without a loss, it takes four equal years of $200,000. [e2] With the loss, [e23] $300,000 of it comes [ti2] sooner, in Year 3, [e3] and each of the four years after that has only [e125] $125,000. [mv] So impairment adds no new cost. It only makes [mv2] the expense come earlier. [pop] Now say that [ti3] the riders come back. [f5] At the end of Year 4, the coaster is worth [f55] $550,000, [f3] and it's on the books at [f37] $375,000. [nv] Can Cub write it back up? [nv2] Never. That's the rule in U.S. GAAP for an asset that you're keeping. [cht] So on the books, [ti4] it only goes down. Every year takes off [yr] another $125,000, until there's nothing left. [dot] A higher fair value in a later year [nou] changes none of that, so leave it alone.

## When assets work together (group)

```screen
# One ticket pays for __@ti1 the whole water park__
cards h=230 join=+
- @g1 ![water-slide] Slides
- @g2 ![wave-pool] Wave pool
- @g3 ![soda-crate] Drinks to sell
text @ag An __@ag2* asset group__: the lowest level with __@ag3 cash flows of its own__
small @kg At Kroger, each automated warehouse was tested as its own asset group
--- @sh
# Only __@ti2 the long-lived assets__ share the loss
buckets h=200
- @ll ![water-slide] Long-lived assets
  - @ll2 Share the loss __@ll3* by carrying amount__
  - @fl Never below __@fl2=yellow their own fair value__
- @iv ![soda-crate] Current assets
  - @iv2 __@iv3=yellow* No share__ of the loss
  - @iv4 Measured first, under // __@iv5 their own rules__
```

Some assets can't be tested alone. The coaster sells its own tickets, so Cub can test it by itself. But at Cub's [ti1] water park, one ticket pays for everything: [g1] the slides, [g2] the wave pool, [g3] and the drinks it sells inside. Nobody buys a ticket just for the wave pool, so Cub tests them together as [ag] [ag2] an asset group, the lowest level with [ag3] cash flows of its own. [kg] At Kroger, each automated warehouse was its own asset group, too. [sh] The group uses the same two steps, and if there's a loss, [ti2] only the long-lived assets share it. [ll] The slides and wave pool [ll2] split the loss [ll3] in proportion to their carrying amounts, [fl] though no asset goes [fl2] below its own fair value when that can be found without undue cost or effort. [iv] Current assets like the drinks take [iv2] [iv3] no share of the loss, [iv4] because they're [iv5] measured under their own rules first. That has a lesson of its own, coming up soon.

## The whole thing on one screen (recap)

```screen
# Two steps, and __@ti1 it stays down__
recap
- @r1 :triangle-alert: Something goes wrong | __@r1b* Then test__ the asset
- @r2 :scan-search: Is there a loss? | Too little __@r2b* undiscounted cash__
- @r3 :ruler: How big is it? | Carrying amount - __@r3b* fair value__
- @r4 :tag: Costs to sell | __@r4b=yellow* Ignore them__
- @r5 :trending-up: A later recovery | __@r5b=yellow* Never written up__
- @r6 :layers: An asset group | __@r6b* Long-lived assets__ // share the loss
```

Here it is on one screen. [r1] Wait for something to go wrong, [r1b] then test the asset. [r2] Is there a loss? Only if [r2b] the undiscounted cash flows are less than the carrying amount. [r3] How big is it? The carrying amount, less [r3b] fair value. [r4] You're keeping the asset, so [r4b] ignore the costs to sell. [r5] If it recovers later, [ti1] it stays down. [r5b] You never write it back up. [r6] And in a group, [r6b] only the long-lived assets share the loss.

## Where to go next (outro)

[links] So when an asset gets into trouble, ask two questions, and give each one its own number. [next] In the next video, the company decides to sell the asset instead, and this time, the books can go back up.
