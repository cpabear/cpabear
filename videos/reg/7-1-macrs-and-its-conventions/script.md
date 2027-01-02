---
number: 7.1
title: MACRS and // its conventions
subtitle: How long, how fast, and when the first year starts
bear: hourglass
voice: Tegan
spoken: shine
---

## A deduction spread over years (hook)

```screen
# __@ti1 MACRS__ spreads a cost over the years
[left 38]
image factory-machine 1:1 w=480
[right]
big @name Modified Accelerated // Cost Recovery System
list plain
- @paid Start with __@paid+0.5 what a business paid__
- @yrs Deduct it over __@yrs+0.3* a set number of years__
- @acr For equipment, __@acr+0.4* more comes early__
--- @amz
# __@ti2 Amazon__ gave its servers more time
logo amazon
[left 38]
image servers 1:1 w=480
[right]
big In its books
list plain
- @five 2023: __@five+0.5 five years__
- @six 2024: __@six+0.4* six years__
- @less __@less+0.8 $3.2 billion less__ depreciation // in 2024
small Amazon's annual reports // (Form 10-K), 2024 and 2025
--- @back
# Then some of them went __@back+1.2 back to five__
logo amazon
columns h=260
- (legend) green Expected life, in years
- @back-0.4 2023 | 5
- @back-0.4 2024 | 6
- @back+0.8 2025, for some | ((@back+2 5))
text @more __@more+0.3 $1.4 billion more__ depreciation in 2025
text @q The reason: "the __@q1=line increased pace of technology development__"
--- @who
# So who decides how long it lasts?
buckets h=220
- @bks ![ledger] __@bks+0.2 In the books__
  - @est The company __@est+0.3* estimates__ it
- @tax ![tax-return] __@tax+0.4 On the tax return__
  - @law __@law+0.3* The law__ gives the years
  - @srv A computer: __@srv+0.7 5 years__, // for every company
```

[ti1] MACRS is the tax law's system for depreciation. [name] The long name is Modified Accelerated Cost Recovery System. [paid] It takes what a business paid for a machine or a building, [yrs] and spreads the deduction over a set number of years. [acr] For equipment, more of it comes in the early years. [amz] In its books, a company has to estimate how long something will last. Take [ti2] Amazon's servers. [five] In 2023, it gave them five years. [six] In 2024, it made that six, [less] and that took $3.2 billion off the year's depreciation. [back] Then, in 2025, some of them went back to five, [more] and that added $1.4 billion. [q] Amazon said that [q1] technology was moving faster. The servers were the same. Only the estimate changed. [who] So who decides? [bks] In the books, [est] the company estimates it. [tax] But on the tax return, nobody estimates. [law] The law gives the years. [srv] For a computer, that's five, for Amazon and for a small shop. [title] In this video, we'll find [class] the years, [rate] the speed, and [half test quarter] when the first year starts. Then we'll [sale] sell something, [month] buy a building, and [mixed] see what happens when a building has both a shop and apartments.

## How many years? (class)

```screen
# __@ti1 The class__ tells you the years
cards h=165
- @c1 ![laptops] __@y5* 5 years__ ;; Computers, // copiers, cars
- @c2 ![desk] __@y7* 7 years__ ;; Office furniture
- @c3 ![parking-lot] __@y15* 15 years__ ;; Parking lots, // sidewalks
- @c4 ![apartments] __@y27* 27.5 years__ ;; Residential rental
- @c5 ![office] __@y39* 39 years__ ;; Stores, offices, // warehouses
- @c6 ![farmland] __@c6+0.4=yellow* Never__ ;; Land
--- @two
# Two rules that are easy to miss
buckets h=230
- @none ![factory-machine] Equipment with __@none+0.8 no class of its own__
  - @seven It is __@seven+0.3* 7-year property__
- @both ![shop] A building __@bl bought with its land__
  - @first Take the land out __@first+0.5* first__
```

First, how many years? The tax law puts everything in [ti1] a class, and the class tells you the years. [c1] Computers, copiers, and cars are [y5] 5-year property. [c2] Office furniture is [y7] 7-year. [c3] A parking lot or a sidewalk is [y15] 15. [c4] A building that people rent to live in is [y27] 27 and a half. [c5] And a store, an office, or a warehouse is [y39] 39. [c6] Land never gets a deduction, because it doesn't wear out. [two] Two rules are easy to miss. [none] What if a machine has no class of its own? [seven] Then it's 7-year property. [both] And when one price covers a building and [bl] the land under it, [first] take the land out before you do anything else.

## How fast? (rate)

```screen
# The class also tells you __@ti1 the speed__
table Property | Method
- @m1 3, 5, 7, and 10 years | __@m1+0.6* 200% declining balance__
- @m2 Most 15 and 20 years | __@m2+0.6* 150% declining balance__
- @m3 Buildings | __@m3+0.5* Straight-line__
text @twice 200% means __@twice+0.4 twice as fast__ as straight-line
--- @qip
# One exception: __@ti5 work on the inside__
[left 38]
image inside-walls 1:1 w=480
[right]
big @qn Qualified improvement property
list plain
- @qw New walls or lights __@qw+0.8 inside a store or an office__
- @qy It is __@qy+0.2* 15-year property__
- @qs But the method is __@qs+0.5* straight-line__
--- @koa
# Koala Inc. buys __@ti2 its first copier__
[left 38]
image copy-shop 1:1 w=500
[right]
big @cp $60,000, in March 2026
list plain
- @run Koala Inc. runs __@run+0.3 a copy shop__
- @no It says no to __@s179 Section 179__ // and to __@bon bonus depreciation__
- @nxt Those are in the next video
--- @r0
# How fast does the copier go?
eq @r1 Straight-line: 100% ÷ 5 years = 20% a year
eq @r2 Twice as fast: 20% × 2 = ((@r2b 40%)) a year
stack @r3 max=100 What the copier cost
- @r4 green 40 __@pc 40%__ ;; The first full year
- @r5 gray 60 60% ;; Left for later years
text @r6 Always 40% of __@r6b* what is not deducted yet__
```

Second, how fast? The class tells you [ti1] that, too. [m1] Most equipment uses the 200% declining balance method. [twice] That's twice as fast as straight-line. [m2] Most 15-year property uses 150%. [m3] And a building is straight-line, the same amount every year. [qip] There's one exception. A business improves [ti5] the inside of a store or an office that's already in use, [qw] with new walls or new lights. [qn] That's called qualified improvement property. [qy] It's 15-year property, [qs] but it's straight-line. [koa] Let's try it. Koala runs [run] a copy shop, and [ti2] it buys a copier [cp] for $60,000 in March 2026. [no] There are two ways to deduct much more of it at once, [s179] Section 179 and [bon] bonus depreciation. [nxt] They're in the next video, so in this one, Koala turns them both down. [r0] A copier is 5-year property. [r1] Straight-line would be 20% a year. [r2] Double that, and you get [r2b] 40%. [r3] So in a full year, [r4] 40% [pc] of the cost is gone, [r5] and 60% is left. [r6] The next year takes 40% again, but only of [r6b] what isn't deducted yet. That balance declines every year, and that's where the name comes from.

## When does the first year start? (half)

```screen
# MACRS does not count from __@ti1 the day you buy__
[left 38]
image calendar 1:1 w=480
[right]
big @buy Bought in March 2026
list plain
- @ten Ten months of depreciation? __@ti1+0.9=yellow No__
- @con A __@con+0.2* convention__ picks // the starting date for you
--- @hyc
# The __@hyc2* half-year convention__
timeline pad=0 0..12
- @hyc+0.2 2.5 ^ March ;; Koala Inc. buys it
- @mid 6 __@mid+0.4 July 1__ ;; MACRS starts
- @six span green 6..12 __@six+0.4* Six months__
- @hyc year gray 0..12 2026
text @any Bought in __@jan January__, or in __@dcm December__? The same six months
eq @e1 $60,000 × 40% × 1/2 | @e2 = ((@e2+0.5 $12,000))
--- @life
# Each year, 40% of __@ti2 what is left__
table Year | Not deducted yet | Rate | Deduction
- @y1 2026 | $60,000 | 40% × 1/2 | $12,000
- @y2 2027 | ((@y2a=black $48,000)) | @y2r __@y2r+0.1 40%__ | @y2b ((@y2b+0.2 19,200))
- @y3 2028 | ((@y3a=black 28,800)) | @y3r __@y3r+0.1 40%__ | @y3b ((@y3b+0.2 11,520))
--- @whole
# Then MACRS __@sw switches to straight-line__
eq @s1 $17,280 left | @s2 ÷ 2.5 years | @s3 = ((@s3+0.3 $6,912))
columns h=290 $ bare lines=2
- @whole gray 2026 // $12,000 | 12000
- @whole gray 2027 // $19,200 | 19200
- @whole gray 2028 // $11,520 | 11520
- @y4 green 2029 // $6,912 | 6912
- @y5 green 2030 // __@y5+0.3 $6,912__ | 6912
- @y6 green 2031 // __@y6+0.5 $3,456__ | 3456
text @stx 5-year property takes __@stx2* six tax years__
--- @tbl
# On the exam, you may get __@ti3 a table of rates__
table Year | 1 | 2 | 3 | 4 | 5 | 6
- @rt Rate | 20% | ((@rt2 32%)) | 19.20% | 11.52% | 11.52% | 5.76%
small 5-year property, half-year convention
text @rt3 But Koala Inc. just used __@rt4=yellow 40%__ for the second year
--- @w0
# Both work, on __@ti4 different amounts__
table For 2027 | Rate | Goes on | Deduction
- @w1 Step by step | 40% | __@w1b $48,000 left__ | $19,200
- @w2 With the table | 32% | __@w2b* $60,000 cost__ | ((@w2c $19,200))
- @w3 Mixed up | 32% | __@w3b=yellow $48,000 left__ | @w3c __@w3c+0.3=yellow* $15,360__
text @shr The table goes on __@shr2* the full cost__, // less any Section 179 and bonus depreciation
```

Third, when does the first year start? [buy] Koala bought the copier in March, [ten] so you might expect ten months of depreciation. But MACRS doesn't count from [ti1] the day you buy. [con] It uses a convention, a rule that picks the starting date for you. [hyc] For equipment, it's usually [hyc2] the half-year convention. [mid] Everything starts in the middle of the year, [six] so everything gets six months, [any] whether you bought it in [jan] January or in [dcm] December. [e1] Take $60,000, times 40%, times a half, [e2] and the first year is $12,000. [life] Now follow the copier through [ti2] the next two years. [y1] After that $12,000, [y2] there's [y2a] $48,000 left. [y2r] 40% of it is [y2b] $19,200, for 2027. [y3] That leaves [y3a] $28,800, [y3r] and 40% of it is [y3b] $11,520, for 2028. [whole] Then something changes. [s1] There's $17,280 left, [s2] and two and a half years to go. [s3] Divide it evenly, and that's $6,912 a year. [y4] The declining balance would give the same, so this is when MACRS [sw] switches to straight-line. [y5] The next year stays at $6,912, [y6] and the last half-year gets $3,456. [stx] So 5-year property takes [stx2] six tax years, because it started in the middle of the first one. [tbl] On the exam, you may get [ti3] a table with each year's rate in it. [rt] The second year says [rt2] 32%, [rt3] and we just used [rt4] 40%. Is one of them wrong? No. [w0] They go on [ti4] different amounts. [w1] Step by step, it's 40% of [w1b] the $48,000 that's left. [w2] The table's rate goes on [w2b] the full $60,000, and that's [w2c] the same $19,200. [w3] The mistake is to mix them up. Take 32% of [w3b] the $48,000, [w3c] and you get only $15,360. [shr] So always use the table on [shr2] the full cost, less any Section 179 and bonus.

## What if you buy late in the year? (test)

```screen
# In November, Koala Inc. buys __@ti1 a bigger one__
[left 38]
image big-copier 1:1 w=500
[right]
big @hun $100,000
list plain
- @ord Ordered __@ord+0.3 in September__
- @rdy __@rdy+0.2 Ready to use__ in November
- @pis So November is when it is // __@pis+0.4* placed in service__
--- @why
# Why the law looks at __@ti2 the last three months__
[left 38]
image last-minute 1:1 w=500
[right]
big @eve Bought on __@eve+0.4 December 31__
list plain
- @still Half-year would still give it __@still+0.4 six months__
- @tst So there is a test: how much // of the year's cost __@tst2* came late__?
--- @n0
# Koala Inc. is __@ovr over the limit__
stack max=160000 Bought in 2026: $160,000
- @n green 100000 __@n+0.4 $100,000__ ;; November
- @m gray 60000 $60,000 ;; March
- (mark) @line 64000 40%
eq @pct $100,000 ÷ $160,000 = ((@pct+0.4 62.5%))
text @lose Over 40%? __@lose2=yellow* Everything__ loses the half-year convention
--- @what
# What goes into __@what+0.4 the test__?
buckets h=190
- @in ![big-copier] It counts
  - Equipment __@i1 placed in service__ // this year
  - @i2 Even if __@i2+0.3* bonus depreciation__ // takes all of its cost
- @out ![shop] __@out+0.2=yellow It does not__
  - @o1 __@o1+0.2* Buildings__, 27.5 or 39 years
  - @o2 Cost deducted under __@o2+0.6* Section 179__
  - @o3 Anything __@o3+0.4 bought and sold__ this year
```

In November, Koala buys [ti1] a second copier, a bigger one, [hun] for $100,000. [ord] It ordered it in September, but the date that counts is [rdy] when it's ready to use. [pis] The tax term is placed in service. [why] Now look at the weak spot in the half-year convention. [eve] You could buy everything on December 31, [still] and still get six months. [tst] So the law has a test. How much of the year's equipment [tst2] came in [ti2] the last three months? [n0] For Koala, [n] it's $100,000 [m] out of $160,000. [pct] That's 62.5%. [line] The limit is 40%, and Koala is [ovr] over it. [lose] So it loses the half-year convention, and not only for the late copier. It loses it [lose2] for everything in the test. [what] And what's in the test? [in] The equipment that you [i1] placed in service this year, [i2] even if bonus depreciation takes its whole cost. [out] What stays out? [o1] Buildings, [o2] any cost that you deduct under Section 179, because that comes off first, [o3] and anything you bought and sold in the same year. That gets no depreciation at all.

## The mid-quarter convention (quarter)

```screen
# Each copier starts in the middle of __@ti1 its quarter__
svg h=560
<g><text class="ax" x="530" y="36" text-anchor="middle" hl="fq">Jan to Mar</text><text class="ax" x="830" y="36" text-anchor="middle">Apr to Jun</text><text class="ax" x="1130" y="36" text-anchor="middle">Jul to Sep</text><text class="ax" x="1430" y="36" text-anchor="middle" hl="lq">Oct to Dec</text></g>
<g data-at="q1"><text x="0" y="126" font-weight="500">March copier</text></g>
<g data-at="q1" data-fx="fade"><bar x="380" y="86" width="132" class="hatch" /></g>
<g data-at="g1" data-fx="sweep"><bar x="530" y="86" width="1050" class="green" /></g>
<g data-at="g1+0.4"><text x="530" y="222" hl="m10">10.5 months</text><text class="ax" x="530" y="270">From the middle of February</text></g>
<g data-at="q4"><text x="0" y="386" font-weight="500">November copier</text></g>
<g data-at="q4" data-fx="fade"><bar x="380" y="346" width="1032" class="hatch" /></g>
<g data-at="g4" data-fx="sweep"><bar x="1430" y="346" width="150" class="green" /></g>
<g data-at="g4+0.4"><text x="1580" y="482" text-anchor="end" hl="m1">1.5 months</text><text class="ax" x="1580" y="530" text-anchor="end">From the middle of November</text></g>
--- @calc
# The same 40%, for __@ti2 different months__
buckets h=230
- @mar ![copy-shop] March copier
  - @mar+0.3 $60,000 × 40% × 10.5/12
  - @mq1 ((@mq1+0.3 $21,000))
- @nov ![big-copier] November copier
  - @nov+0.3 $100,000 × 40% × 1.5/12
  - @mq2 ((@mq2+0.3 $5,000))
--- @math
# One copier gains, and __@ti3 the year loses__
table First-year depreciation | Half-year | Mid-quarter
- @c1 March copier | ((@c1+0.5=black $12,000)) | ((@c1b $21,000))
- @c2 November copier | ((@c2+0.5=black 20,000)) | ((@c2b 5,000))
- (total) @tot Total for 2026 | ((@th=black $32,000)) | ((@tot+0.5 $26,000))
--- @late
# The $6,000 is __@ti4 late__, not lost
stack max=160000 The two copiers cost $160,000
- @l1 green 26000 __@l1+0.5 $26,000__ ;; 2026
- @l2 gray 134000 __@l2+0.5 $134,000__ ;; 2027 to 2031
text @l3 In the end, __@l3+0.4* all of it__ is deducted
```

Now Koala has to use the mid-quarter convention. Each copier starts [ti1] in the middle of the quarter it came in. [q1] March is in [fq] the first quarter, [g1] so that copier starts in the middle of February. It gets [m10] 10 and a half months. [q4] November is in [lq] the last quarter, [g4] so that one starts in the middle of November. It gets [m1] a month and a half. [calc] It's the same 40%, for [ti2] a different number of months. [mar] For the March copier, that comes to [mq1] $21,000. [nov] For the November copier, it's only [mq2] $5,000. [math] Now compare that with half-year. [c1] The first one goes up, from $12,000 [c1b] to $21,000. [c2] The second one drops, from $20,000 [c2b] to $5,000. [tot] Together, that's $26,000, where half-year would have given [th] $32,000. One copier did better, but [ti3] the company did worse. [late] Did Koala lose that $6,000? No. It just comes [ti4] later. [l1] It gets $26,000 now, [l2] and the other $134,000 over the next five years. [l3] In the end, it deducts all of it.

## A way back to half-year (escape)

```screen
# What if Koala Inc. uses __@ti1 Section 179__?
stack max=160000 Placed in service in 2026: $160,000
- @el (hatch) 60000 __@el+0.5 $60,000__ ;; Section 179, on the // November copier
- @lf green 40000 __@lf+0.4 $40,000__ ;; The rest of it
- @mr gray 60000 $60,000 ;; March copier
eq @p1 $40,000 ÷ $100,000 = ((@p1+0.6 40%))
text @p2 The rule says __@p3* more than 40%__, so half-year stays
--- @cmp
# One choice changes __@ti2 the whole year__
table Koala Inc.'s 2026 | Without it | With it
- @t1 Section 179 | $0 | ((@t1+0.7 $60,000))
- @t2 MACRS | 26,000 | @t2b ((@t2b+0.4 20,000))
- (total) @t3 __@t3+0.1=arrow Total deduction__ | $26,000 | ((@t3b $80,000))
small @t2b 20% of the $100,000 that is left
```

Now change one fact. Koala does use [ti1] Section 179, but only [el] for $60,000 of the November copier. That part comes off before the test. [lf] So November has $40,000 left, [mr] and March still has $60,000. [p1] That's exactly 40%. Is it over the limit? [p2] No. The rule says [p3] more than 40%, so Koala is back on the half-year convention. [cmp] Look what that does to [ti2] the whole year. [t1] It deducts $60,000 under Section 179. [t2] Then MACRS takes 20% [t2b] of the $100,000 that's left. [t3] In total, that's [t3b] $80,000, not $26,000.

## Selling before the end (sale)

```screen
# Koala Inc. __@ti1 sells the March copier__
[left 38]
image sold-copier 1:1 w=500
[right]
big @when In August 2028
list plain
- @back No Section 179, // so it is __@back+0.3 on mid-quarter__
- @keep It __@keep+0.2* keeps that convention__ // until the end
--- @s0
# The year of the sale is __@ti2 a short year, too__
timeline pad=0 0..12
- @mon span green 0..7.5 __@mon+0.4* 7.5 months__
- @aug 7.5 __@aug+0.2 Mid-August__ ;; The middle of // the third quarter
- @s0 year gray 0..12 2028
text @sm The __@sm+0.3 same middle__ as when you buy
--- @f0
# How much for the last year?
table The copier in 2028 | Months | Deduction
- @f0 A full year: 40% of $23,400 left | 12 | ((@f1=black $9,360))
- @f2 Mid-quarter, __@f2b* its convention__ | 7.5 | ((@f3 $5,850))
- @f4 If it were on half-year: half of __@f4c $11,520__ | 6 | ((@f4b=black $5,760))
```

The convention comes back when you sell. Take the first story again, [back] where Koala is on mid-quarter. [when] In August 2028, it [ti1] sells the March copier. [keep] The copier keeps the convention that it started with. [s0] So the year of the sale is [ti2] a short year, too. [aug] August is in the third quarter, so the copier stops in the middle of that quarter. [mon] That's seven and a half months. [sm] It's the same middle, whether you buy or sell. [f0] For the third year, a full deduction would be 40% of what's left, or [f1] $9,360. [f2] Koala gets 7 and a half months of it, for [f2b] mid-quarter, [f3] and that's $5,850. [f4] On the half-year convention, a sale in any month gets half of that year's amount. Half of [f4c] $11,520 [f4b] is $5,760.

## Buildings go by the month (month)

```screen
# Koala Inc. buys __@ti1 its building__ in May 2027
[left 38]
image shop 1:1 w=460
[right]
table What it paid | Amount
- @p Price | ((@p+0.7=black $900,000))
- @lnd Land | __@lnd+0.3=yellow (120,000)__
- (total) @b Building | ((@b+0.5 $780,000))
--- @mm
# The __@ti2 mid-month__ convention
timeline pad=0 0..12
- @mid 4.5 __@mid+0.3* Mid-May__ ;; Any day in May
- @sev span green 4.5..12 __@sev+0.4 7.5 months__
- @mm year gray 0..12 2027
eq @y1 $780,000 ÷ 39 = ((@y1+1 $20,000)) a year
eq @y2 $20,000 × 7.5/12 | @y3 = ((@y3+0.3 $12,500)) for 2027
text @slm The month of a sale is __@slm+0.8 half a month__, too
--- @only
# Only __@only+0.3 the building__ goes by the month
cards h=240
- @o1 ![shop] The building ;; __@o1+0.4* Mid-month__
- @o2 ![parking-lot] Its parking lot ;; __@o4* Half-year__ // or mid-quarter
- @o3 ![inside-walls] New inside walls ;; __@o4* Half-year__ // or mid-quarter
```

Next, Koala buys [ti1] the building that its shop is in. [p] It pays $900,000, [lnd] and $120,000 of that is for the land. [b] So the building is $780,000. [mm] Buildings have a convention of their own, [ti2] mid-month. [mid] Whatever day in May Koala bought it, it starts in the middle of May. [sev] Half of May, then June through December, is seven and a half months. [y1] Over 39 years, a full year is $20,000, [y2] and the first year [y3] is $12,500. [slm] When Koala sells it, the month of the sale counts as half a month, too. [only] But only the building [o1] goes by the month. [o2] The parking lot next to it, [o3] or new walls on the inside, have classes of their own. So they [o4] go with the copiers, on half-year or mid-quarter.

## A shop below, apartments above (mixed)

```screen
# One building, __@ti1 two kinds of tenants__
[left 38]
image shop-flats 1:1 w=500
[right]
big @pan Panda Industries owns it
list plain
- @sh A shop on __@sh+0.4 the first floor__
- @ap Apartments __@ap+0.4 above it__
- @qq Is it __@qq+0.5 27.5 years__, or __@qq2 39__?
--- @rent
# Follow __@ti2 the rent__, not the floors
stack max=200000 Rent for the year: $200,000
- @a1 green 170000 __@a1+0.8 $170,000__ ;; Apartments
- @a0 gray 30000 __@a0+0.8 $30,000__ ;; Shop
- (mark) @e80 160000 80%
eq @a85 $170,000 ÷ $200,000 = ((@a85+0.4 85%))
text @a3 The whole building is __@a3+0.7* 27.5-year property__
--- @b0
# Now the shop pays __@b0+0.8 $50,000__
stack max=220000 Rent for the year: $220,000
- @b1 gray 170000 __@b1+0.6 $170,000__ ;; Apartments
- @b0 green 50000 $50,000 ;; Shop
- (mark) @b1 176000 80%
eq @b77 $170,000 ÷ $220,000 = ((@b77+0.4 77%))
text @b3 The whole building is __@b3+0.6* 39-year property__
```

One more building. [pan] Panda Industries rents out this one. It has [ti1] two kinds of tenants, [sh] a shop on the first floor, [ap] and apartments above it. [qq] So is it 27 and a half years, or [qq2] 39? [rent] Don't measure the floors. Follow [ti2] the rent. [e80] It's residential only if at least 80% of the rent comes from the apartments. [a0] Say the shop pays $30,000 a year, [a1] and the apartments pay $170,000. That's [a85] 85%, [a3] so the whole building is 27 and a half, and that includes the shop. [b0] Now say the shop pays $50,000. [b1] The apartments still pay $170,000, but that's only [b77] 77% of the rent. [b3] So the whole building takes 39 years.

## Six questions for any purchase (recap)

```screen
# __@ti1 Six questions__, in order
recap
- @r1 :tag: How many years? | @r1b By __@r1c* its class__, and never for land
- @r2 :gauge: How fast? | @r2b __@r2c 200%, 150%__, or __@r2d* straight-line__
- @r3 :building-2: Is it a building? | @r3b __@r3b+0.2* Mid-month__
- @r4 :calendar-clock: Over 40% in the last quarter? | @r4b __@r4c* Mid-quarter__, for all but buildings
- @r5 :calendar-range: None of these? | @r5b __@r5b+0.2* Half-year__
- @r6 :hand-coins: Sold it? | @r6b __@r6b+0.4 The same convention__ again
```

Here it is on one screen, [ti1] in order. [r1] How many years? [r1b] That's [r1c] the class. [r2] How fast? [r2b] That's the class, too: [r2c] a declining balance for equipment, [r2d] and straight-line for buildings. Then the convention. [r3] If it's a building, [r3b] it's mid-month. [r4] For everything else, run the test. If more than 40% came in the last quarter, [r4b] it's [r4c] mid-quarter, for all of it. [r5] If not, [r5b] it's half-year. [r6] And in the year you sell it, [r6b] use the same convention again.

## Where to go next (outro)

[links] So when a first-year deduction looks wrong, check what else the company bought that year. [next] In the next video, we'll see how a business can deduct a whole machine in its first year, and when it can't. [date] Come back when you're ready.
