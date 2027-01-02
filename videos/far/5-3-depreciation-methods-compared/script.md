---
number: 5.3
title: Depreciation methods compared
subtitle: One printing press, depreciated four ways
bear: chart
voice: Brendon
spoken: shine
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## The cost, a year at a time (hook)

```screen
# Depreciation __@ti1 spreads a cost__ over the years
[left 40]
image book-press 1:1 w=520
[right]
big @def A machine that lasts for years
list plain
- @yr1 Each year of use __@yr2* gets a part of the cost__
- @yr3 As __@yr3+0.2 an expense__
- @not Not __@not2=yellow what it would sell for__
--- @two
# It rests on __@ti2 two estimates__
cards h=240
- @life ![hourglass] __@life2* How long will it last__? ;; Its useful life
- @sal ![cash] __@sal2* What is it worth at the end__? ;; Its salvage value
--- @wm
# Waste Management __@ti3 changed both__, the SEC said
[left 38]
image garbage-truck 1:1 w=500
[right]
logo wm
big @wm1 Its garbage trucks, in the 1990s
list plain
- @l1 __@l1b Longer lives__
- @l2 __@l2b Higher salvage values__
- @l3 __@l3b=yellow Nothing to support it__
small SEC complaint against six former officers // of Waste Management, March 2002
--- @q
# Salvage value __@ti4=yellow doubled__ in 1993, the SEC said
logo wm
[left 40]
columns h=440 max=34000 $
- @q15 Before | ((@q15b=black 15000))
- @q30 After | ((@q30b 30000))
[right]
text @q "they doubled the salvage value // __@q1+1.6=line of all trucks__"
text @res The company later restated // its earnings by about __@res2* $1.7 billion__, // for this and other things
small @q Each truck. SEC complaint, March 2002
```

Depreciation takes [def] the cost of something that lasts for years, and [ti1] spreads it over those years. [yr1] So each year of use [yr2] gets a part of the cost, [yr3] as an expense. [not] It doesn't follow [not2] what the asset would sell for. [two] And it rests on [ti2] two estimates: [life] [life2] how long the asset will last, [sal] and [sal2] what it'll be worth at the end. That's called its salvage value. [wm] Do estimates matter that much? In the 1990s, the SEC said, top officers of Waste Management [ti3] changed both [wm1] for its garbage trucks. [l1] They gave the trucks [l1b] longer lives, [l2] and [l2b] higher salvage values, [l3] with [l3b] nothing to support it. [q] In 1993, the SEC said, [q1] "they [ti4] doubled the salvage value of all trucks," [q15] from [q15b] $15,000 [q30] to [q30b] $30,000. [res] The company later restated its earnings by about [res2] $1.7 billion, for this and other things. [title] In this video, we'll take one machine, and [facts] set up its numbers. Then we'll depreciate it [sl] evenly, [fast] and with two faster methods, and [compare] put them side by side. We'll do it [units] by how much it's used, and [part] for part of a year. Then we'll look at [groups] parts and groups, and at [mine] a mine.

## The numbers you need (facts)

```screen
# Only __@ti1 $90,000__ gets depreciated
[left 38]
image book-press 1:1 w=500
[right]
table Panda Industries' printing press |
- @cost __@cost2 Cost__ | $100,000
- @slv __@slv2 Salvage value__ | (10,000)
- @base (total) To depreciate | ((@base2 $90,000))
text @five Useful life: __@five2* five years__
--- @truck
# Same truck, __@ti2=yellow $4,875 less expense__ a year
logo wm
table One garbage truck | Before | After
- @pr Price, __@prn our own number__ | $150,000 | $150,000
- @a1 Useful life | __@a1b 8 years__ | @a2 __@a2b 10 years__
- @a1+1 Salvage value | $15,000 | @a2+1 $30,000
- @y1 (total) Expense each year | ((@y1b=black $16,875)) | @y2 ((@y2b $12,000))
small @truck Lives and salvage values: SEC complaint, March 2002. The rest is ours.
```

Panda Industries prints books, and it buys a printing press. [cost] It [cost2] costs $100,000, [five] it should last [five2] five years, [slv] and at the end, Panda expects to sell it for [slv2] $10,000. So how much of the cost gets depreciated? [base] Only the part that Panda won't get back, [ti1] and that's [base2] $90,000. [truck] Now see what the two estimates can do. Say that a garbage truck costs [pr] $150,000. That price is [prn] ours. The lives and the salvage values come from the SEC's complaint. [a1] With a life of [a1b] eight years, and $15,000 at the end, [y1] the expense is [y1b] $16,875 a year. [a2] With [a2b] ten years, and $30,000, [y2] it's [y2b] $12,000. It's the same truck, but each year's expense is [ti2] $4,875 less, so profit is higher.

## The same amount every year (sl)

```screen
# __@sl0 Straight-line__: __@ti1 the same expense__ every year
columns h=380 max=24000 $
- @s1 Year 1 | ((@s1b 18000))
- @s1+0.3 Year 2 | 18000
- @s1+0.6 Year 3 | 18000
- @s1+0.9 Year 4 | 18000
- @s1+1.2 Year 5 | ((@s5b=black 18000))
eq @e $90,000 ÷ 5 years | @e+0.8 = __@e2+0.7* $18,000 a year__
--- @ent
# The credit does not go to __@ti2=yellow the press itself__
journal December 31, Year 1
- @j1 Dr __@j1+0.4 Depreciation expense__ | 18,000
- @j2 Cr __@j2+0.4* Accumulated depreciation__ | 18,000
--- @bs
# Book value is __@ti3 the cost not used up yet__
statement Panda Industries ;; Balance sheet, end of year | Year 2 | Year 1
- @b1 __@b1+0.3 Printing press, at cost__ | $100,000 | $100,000
- @b2 __@b2+0.3 Accumulated depreciation__ | (36,000) | (18,000)
- @b3 (total) Book value | ((@b3c $64,000)) | ((@b3b=black $82,000))
text @b4 Not __@b4b=yellow the price__ that somebody would pay for it
```

The simplest method is called [sl0] straight-line. [e] Take the $90,000, divide it by five years, and [s1] every year gets [ti1] the same expense, [e2] $18,000. [s1b] Year 1 gets it, when the press is new, [s5b] and so does Year 5, when it's old. [ent] At the end of the year, [j1] debit depreciation expense, [j2] and credit accumulated depreciation. That's an account of its own, which sits under the press. So the credit doesn't go to [ti2] the press itself. [bs] So on the balance sheet, [b1] the press stays at its cost, [b2] and accumulated depreciation grows under it. [b3] What's left is called book value: [b3b] $82,000 after Year 1, and [b3c] $64,000 after Year 2. [b4] That isn't [b4b] the price that somebody would pay for the press. It's [ti3] the part of the cost that hasn't been used up yet.

## Two faster methods (fast)

```screen
# __@syd Sum-of-the-years'-digits__ __@ti1 counts down__
table Year | Years left | Share | Expense
- @y1 1 | __@y1a 5__ | 5/15 | __@y1b $30,000__
- @y2 2 | __@y2a 4__ | 4/15 | __@y2b 24,000__
- @y3 3 | 3 | 3/15 | 18,000
- @y3+0.4 4 | 2 | 2/15 | 12,000
- @y5 5 | 1 | 1/15 | __@y5b 6,000__
- @tot (total) Total | ((@add2=black 15)) | 15/15 | ((@tot2 $90,000))
--- @frm
# A quicker way to __@ti5 add up the years__
[left 38]
image calendar 1:1 w=460
[right]
big @frm1 Life × (life + 1) ÷ 2
list plain
- @fv5 5 years: 5 × 6 ÷ 2 =  __@fv5b* 15__
- @fv10 10 years: 10 × 11 ÷ 2 = __@fv10b* 55__
- @up2 Year 2 of 5 gets 4/15, __@up2b=yellow* not 2/15__
--- @ddb
# Double-declining-balance __@ti2 doubles the rate__
[left 38]
image trend 1:1 w=480
[right]
big @ddb1 Straight-line takes 1/5, or __@ddb2 20%__
list plain
- @dbl Double it: __@dbl2* 40%__
- @bvs Take 40% of __@bvs2* the book value__ // at the start of the year
- @ig Do not __@ig2=yellow subtract salvage value__
--- @run
# Each year starts __@ti3 lower than the last__
table Year | Book value at the start | 40% of it | Left
- @r1 1 | $100,000 | __@r1b $40,000__ | $60,000
- @r2 2 | 60,000 | __@r2b 24,000__ | 36,000
- @r3 3 | 36,000 | __@r3b 14,400__ | 21,600
- @r4 4 | 21,600 | __@r4b 8,640__ | 12,960
--- @fifth
# It __@ti4 stops at salvage value__
stack max=12960 The press at the start of Year 5: __@bv5 $12,960__
- @lim2 green 2960 __@lim3* $2,960__ ;; Year 5's expense
- @lim gray 10000 __@limb $10,000__ ;; Salvage value
eq @f $12,960 × 40% = $5,184, | @f1 __@f2=yellow too much__
```

Other methods put more of the expense in the early years. The first is called [syd] sum-of-the-years'-digits, and it [ti1] counts down. Five, plus four, plus three, plus two, plus one, is [add2] 15. [y1] Year 1 has [y1a] five years left, so it gets five fifteenths of the $90,000, or [y1b] $30,000. [y2] Year 2 has [y2a] four left, so it gets [y2b] $24,000. [y3] It keeps going down like that, [y5] to [y5b] $6,000 in Year 5. [tot] And that makes [tot2] $90,000. [frm] For a longer life, there's a quicker way to [ti5] add up the years. [frm1] Multiply the life by the life plus one, and divide by two. [fv5] For five years, that's [fv5b] 15. [fv10] For ten, it's [fv10b] 55. [up2] And don't count up. Year 2 of this press gets four fifteenths, [up2b] not two. [ddb] The other one is called double-declining-balance. [ddb1] Straight-line takes a fifth every year, or [ddb2] 20%. [dbl] [ti2] Double that, to [dbl2] 40%. [bvs] Then take 40% of [bvs2] the book value at the start of each year. [ig] Here, don't [ig2] subtract the salvage value first. [run] [r1] So Year 1 is 40% of $100,000, or [r1b] $40,000. [r2] Year 2 [ti3] starts lower, at $60,000, so it gets [r2b] $24,000. [r3] Then [r3b] $14,400, [r4] and [r4b] $8,640. [fifth] Year 5 is different. The press is down to [bv5] $12,960. [f] 40% of that is $5,184, [f1] and that's [f2] too much. [lim] It can't go below its salvage value of [limb] $10,000. [lim2] So [ti4] it stops there, and Year 5 gets only [lim3] $2,960.

## The methods side by side (compare)

```screen
# Two ways down to __@ti1 the same $10,000__
chart h=500 x=0..5 y=0..100:20 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- @c1 (hl@c1+1.5) line dark 0,100 1,82 2,64 3,46 4,28 5,10 at=2.2,76 ;; Straight-line
- @c2 (hl@c2+1.5) line green 0,100 1,60 2,36 3,21.6 4,12.96 5,10 at=0.35,28 ;; Double-declining-balance
- @cs! dot dark 1,82 at=0.55,95 ;; $82
- @cf! dot green 1,60 at=1.15,66 ;; $60
small @c1 Book value of the press, in thousands of dollars
--- @tab
# Early or late, __@ti2 the total never changes__
table Expense | Straight-line | Years'-digits | Double-declining
- @t1 Year 1 | ((@t1a=black $18,000)) | ((@t1b=black $30,000)) | ((@t1c $40,000))
- @t2 Year 5 | ((@t2a=black 18,000)) | ((@t2b=black 6,000)) | ((@t2c 2,960))
- @t3 (total) All five years | $90,000 | __@t3b $90,000__ | $90,000
--- @inc
# The method decides __@ti3 which year__ looks better
columns h=400 max=70000 $
- (legend) gray Straight-line
- (legend) green Double-declining-balance
- @i1 Year 1 | ((@i1a=black 42000)) | ((@i1b 20000))
- @i2 Year 5 | ((@i2a=black 42000)) | ((@i2b 57040))
text @inc Income of __@i60 $60,000__ a year, less each year's depreciation
```

Put two of them on one chart, and follow the book value. [c1] Straight-line comes down by the same amount every year. [c2] Double-declining drops fast, and then slows down. After one year, [cs] straight-line has the press at $82,000, [cf] and double-declining, at only $60,000. But both end at [ti1] $10,000. [tab] Here are all three. [t1] In Year 1, the expense is [t1a] $18,000, [t1b] 30,000, or [t1c] 40,000. [t2] By Year 5, the order turns around: [t2a] 18,000, [t2b] 6,000, and [t2c] only 2,960. [t3] And [ti2] the total [t3b] is always $90,000. [inc] So what does that do to income? Say that Panda makes [i60] $60,000 a year before depreciation. [i1] In Year 1, its income is [i1a] $42,000 with straight-line, and only [i1b] $20,000 with the faster method. [i2] In Year 5, it's still [i2a] $42,000 with straight-line, but [i2b] $57,040 with the other. Nothing about the press changed. The method only decides [ti3] which year gets the expense.

## By how much it is used (units)

```screen
# __@uop Units of production__ follows __@ti1 use, not time__
[left 40]
image book-piles 3:2 w=560
[right]
big @u1 Books in the press's life: __@u1b 300,000__
list plain
- @u2 $90,000 ÷ 300,000 // = __@u2b* $0.30 a book__
--- @year
# A busy year __@ti2 costs more__
columns h=400 max=28000 $
- @n1 Year 1: 70,000 books | ((@n1b 21000))
- @n2 Year 2: 40,000 books | ((@n2b=black 12000))
small @n1 Depreciation expense, at $0.30 a book
--- @up
# Union Pacific counts __@ti3 the tons__
[left 38]
image railcars 1:1 w=500
[right]
logo union-pacific
big @up1 Rail on its busiest lines
list plain
- @up2 It wears out __@up2b with use__
- @up3 So its unit is __@up3b+0.8* a ton that rolls over it__
small Union Pacific's Form 10-K for 2025, Properties note
```

What if a press wears out from printing, and not from age? Then [uop] units of production makes more sense, because it follows [ti1] use, not time. [u1] Say that this press will print [u1b] 300,000 books in its life. [u2] $90,000, divided by 300,000, is [u2b] 30 cents a book. [year] So a busy year [ti2] costs more. [n1] If Panda prints 70,000 books, the expense is [n1b] $21,000. [n2] If it prints 40,000 the next year, it's [n2b] $12,000. [up] Union Pacific does this with some of its track. [up1] On its busiest lines, [up2] the rail wears out [up2b] with use. [up3] So it counts [ti3] [up3b] the tons that roll over it.

## Bought in the middle of a year (part)

```screen
# Bought on July 1, so __@ti1 half a year__ counts
timeline 0..12 pad=70
- @p0 0 January 1
- @p1 6 __@p1b* July 1__ ;; Bought
- @p0 12 December 31
- @p2 span green 6..12 __@p2b 6 of 12 months__
eq @p3 $18,000 × 6/12 | @p3+0.7 = __@p3b* $9,000__ of straight-line depreciation
--- @dd
# In Year 2, start from __@ti2 the book value__
table Double-declining-balance | Start of year | × 40% | Expense
- @d1 Year 1, six months | $100,000 | $40,000 | ((@d1b=black $20,000))
- @d2 Year 2, a full year | __@d2b $80,000__ | $32,000 | ((@d2c $32,000))
text @tr Not $24,000: __@tr2=yellow that needs a full first year__
--- @sy
# The years'-digits year __@ti3 runs July to June__
timeline 0..30 pad=70
- @sy 0 January 1, // Year 1
- @sy1 6 July 1
- @sy 12 January 1, // Year 2
- @sy 24 December 31, // Year 2
- @sy1 span gray 6..18 Year 1 of the press: __@sy1b $30,000__
- @sy2 span gray 18..30 Its second: __@sy2b $24,000__
- @sy3 span row=2 green 12..24 __@sy3b Half of each__
eq @sy4 $15,000 + $12,000 | @sy4+1 = __@sy5* $27,000__ for Year 2
```

[p0] Panda won't always buy on January 1. [p1] Say that it bought the press on [p1b] July 1. The usual way is to count to the nearest month, [p2] so Year 1 gets [p2b] six months out of 12, [ti1] half a year. [p3] With straight-line, that's half of $18,000, or [p3b] $9,000. [dd] With double-declining, [d1] Year 1 is half of $40,000, or [d1b] $20,000. [d2] Now be careful with Year 2. Start from [ti2] the book value, which is [d2b] $80,000, and take 40%. That's [d2c] $32,000. [tr] It isn't the $24,000 that we had before, because [tr2] that came after a full first year. [sy] Sum-of-the-years'-digits needs more care. [sy1] The press's own first year [ti3] runs from July to June, and it's worth [sy1b] $30,000. [sy2] Its second year is worth [sy2b] $24,000. [sy3] Panda's Year 2 takes in [sy3b] half of each. [sy4] So that's $15,000, plus $12,000, [sy5] or $27,000.

## Parts and groups (groups)

```screen
# One asset, __@ti1 depreciated in parts__
[left 40]
image plane-engine 1:1 w=520
[right]
big @c1 __@c1+0.3* Component depreciation__
list plain
- @c2 The engines have __@c2b one life__
- @c3 The rest of the plane __@c3b has another__
- @c4 U.S. GAAP __@c4b* allows it__, // and does not require it
--- @pln
# The parts __@ti4 change the expense__
table A $10,000,000 plane | Cost | Life | A year
- @k1 Engines | __@k1b $4,000,000__ | 10 years | __@k1c $400,000__
- @k2 The rest | __@k2b 6,000,000__ | 25 years | __@k2c 240,000__
- @k3 (total) In parts | $10,000,000 | | ((@k3b $640,000))
- @k4 As one asset | $10,000,000 | 25 years | ((@k4b=black $400,000))
small @pln __@own Our own numbers__, with no salvage value
--- @grp
# Many assets, and __@ti2 one rate__
[left 40]
image delivery-vans 3:2 w=560
[right]
big __@grp+0.6* Group (or composite) depreciation__
table __@g1+0.6 All of Panda Industries' vans__ |
- @g2 A year of depreciation | __@g2b $36,000__
- @g3 Total cost | __@g3b $200,000__
- @g4 (total) The rate | ((@g4b 18%))
--- @ret
# Sell one van, and there is __@ti3 no gain or loss__
journal A $30,000 van, sold for $8,000
- @j1 Dr __@j1+0.3 Cash__ | 8,000
- @j2 Dr __@j2+0.3* Accumulated depreciation__ | 22,000
- @j3 Cr __@j3+0.3 Vans__ | 30,000
text @no Nobody tracks __@no2* the book value of one van__
--- @up
# Union Pacific __@ti5 depreciates in groups__
[left 40]
image rail-yard 3:2 w=560
[right]
logo union-pacific
table Group | Useful life
- @w1 Rail | __@w1b 45 years__
- @w2 Ties | __@w2b 34 years__
- @w4 Locomotives | __@w4b 18 years__
text @w5 "__@w5b=line no gain or loss is recognized__"
small @up In the ordinary course of business. Form 10-K for 2025
```

Next, [c1] component depreciation. A plane's engines and its body may not last equally long. So a company can depreciate them [ti1] in parts, [c2] with [c2b] one life for the engines, [c3] and [c3b] another for the rest. [c4] U.S. GAAP [c4b] allows it, but doesn't require it. [pln] It [ti4] changes the expense. Here are [own] numbers of our own. [k1] The engines cost [k1b] $4 million, and last ten years. That's [k1c] $400,000 a year. [k2] The rest costs [k2b] $6 million, and lasts 25, so that's [k2c] $240,000. [k3] Together, it's [k3b] $640,000. [k4] As one asset that lasts 25 years, it would be only [k4b] $400,000. [grp] Group, or composite, depreciation goes the other way, with [ti2] one rate for many assets. [g1] Panda does this with its delivery vans. [g2] A year of depreciation on all of them is [g2b] $36,000, [g3] and they cost [g3b] $200,000, [g4] so the rate is [g4b] 18%. [ret] What if Panda sells one? This van cost $30,000, and it sells for $8,000. [j1] Debit cash, [j3] credit the vans for the full cost, [j2] and debit accumulated depreciation for the rest. There's [ti3] no gain or loss, [no] because in a group, nobody tracks [no2] the book value of one van. [up] Union Pacific [ti5] does this, too. It has too many rails and ties to depreciate them one at a time. [w1] Its rail has a life of [w1b] 45 years, [w2] its ties [w2b] 34, [w4] and its locomotives [w4b] 18. [w5] When one is retired in the ordinary course of business, [w5b] no gain or loss is recognized.

## A mine is used up, too (mine)

```screen
# __@dep Depletion__: __@ti1 the cost of one ton__
[left 38]
image copper-mine 1:1 w=500
[right]
table Bear Co.'s copper mine |
- @m1 Price | __@m1b $5,000,000__
- @m2 Getting it ready | __@m2b 500,000__
- @m3 Restoring the land | __@m3b 300,000__
- @m4 (total) Cost | __@m4c $5,800,000__
eq @m5 $5,800,000 ÷ 2,000,000 tons | @m5+1 = __@m4b* $2.90 a ton__
--- @jr
# The debit goes to __@ti4 inventory__
journal Year 1: Bear Co. digs up 250,000 tons
- @g1 Dr __@g1+0.4* Inventory__ | 725,000
- @g2 Cr __@g2+0.4 Accumulated depletion__ | 725,000
eq @g0 250,000 tons × $2.90 = __@g0b $725,000__
--- @dig
# It is an expense __@ti2 when the ore is sold__
stack max=725 The copper from Year 1: $725,000
- @sold green 580 __@sold2 $580,000__ ;; Sold: cost of goods sold
- @left gray 145 __@left2 $145,000__ ;; Not sold: inventory
eq @sold 200,000 tons × $2.90 = $580,000
--- @cp
# Oil and gas __@ti3 work the same way__
[left 38]
image oil-pump 1:1 w=500
[right]
logo conocophillips
big @cp1 One line on its income statement
text @cp2 "Depreciation, depletion // __@cp2+0.6=line and amortization__"
text @cp3 In 2025: __@cp3b* $11.5 billion__, all three together
small ConocoPhillips' Form 10-K for 2025
```

Last, a mine. Bear Co. digs copper, and it uses up its mine a ton at a time. [m1] The mine costs [m1b] $5 million. [m2] Bear spends [m2b] $500,000 to get it ready. [m3] And the law makes it restore the land one day, which adds [m3b] $300,000, at present value. [m4] Together, that's [m4c] $5.8 million. [m5] Divide by two million tons, and [ti1] one ton costs [m4b] $2.90. That's called [dep] depletion, and it's just units of production again. [jr] In Year 1, Bear digs up 250,000 tons. [g0] At $2.90 a ton, that's [g0b] $725,000. [g1] The debit isn't an expense. It's [ti4] inventory, because the ore is something to sell. [g2] And the credit goes to accumulated depletion. [dig] It becomes an expense [ti2] when the ore is sold. [sold] If Bear sells 200,000 tons, then [sold2] $580,000 is cost of goods sold, [left] and [left2] $145,000 stays in inventory. [cp] Oil and gas [ti3] work the same way. ConocoPhillips has [cp1] one line for [cp2] depreciation, depletion and amortization. [cp3] In 2025, that was [cp3b] $11.5 billion.

## The whole thing on one screen (recap)

```screen
# One cost, and __@ti1 the ways to spread it__
recap
- @r1 :equal: Straight-line | @r1b __@z1* The same__ every year
- @r2 :list-ordered: Sum-of-the-years'-digits | @r2b Years left, __@z2* counting down__
- @r3 :trending-down: Double-declining-balance | @r3b Double rate × __@z3* book value__
- @r4 :book-open: Units of production | @r4b Cost per unit × __@z4* units used__
- @r5 :boxes: Group | @r5b One rate, and __@z5* no gain or loss__
- @r6 :pickaxe: Depletion | @r6b __@z6* Inventory first__, then expense
```

Here they are on one screen, [ti1] the ways to spread one cost. [r1] Straight-line gives [r1b] every year [z1] the same. [r2] Sum-of-the-years'-digits uses [r2b] the years that are left, [z2] counting down. [r3] Double-declining takes [r3b] twice the straight-line rate, times [z3] book value, and stops at salvage value. [r4] Units of production multiplies [r4b] a cost per unit by [z4] the units used. [r5] A group has one rate, [r5b] and [z5] no gain or loss when one asset goes. [r6] And depletion goes into [r6b] [z6] inventory first.

## Where to go next (outro)

[links] Whichever method you use, ask two things: what base does it start from, and where does it have to stop? [next] In the next video, an asset loses its value faster than its depreciation, and we'll see when a company has to write it down. [date] That's one more video behind you.
