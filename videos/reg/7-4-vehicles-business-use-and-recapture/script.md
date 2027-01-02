---
number: 7.4
title: A car used for // work and for home
subtitle: The 50% line, and what happens when you cross it
bear: biplane
voice: Gillian
spoken: shine
---

## Two uses, and a line at 50% (hook)

```screen
# A car can be for work, and __@ti1 for home__
[left 38]
image smallcar 1:1 w=500
[right]
big @lp The tax law calls it __@lp2* listed property__
list plain
- @hm How much of it __@hm2 is for business__?
- @yr How much can you deduct __@yr2 each year__?
--- @co
# A rule that was meant __@ti2 for working trucks__
[left 38]
image farmtruck 1:1 w=500
[right]
big @lim A passenger car: __@li2 a yearly limit__ // on its depreciation
list plain
- @ovr More than 6,000 pounds: __@ov2* no limit__
- @frm Meant for __@fr2 farms and construction__
- @bgs But a big SUV __@bg2=yellow weighs that much__, too
small SUV: sport utility vehicle
--- @now
# So for a while, a big SUV was __@ti3* a big deduction__
columns h=330 $ max=100000 lines=2
- @b03 gray Before the 2003 law | ((@b0x=black 25000))
- @y03 green The 2003 law | ((@y0x 100000))
- @y04 gray From October 2004, // for heavy SUVs | ((@y4x=black 25000))
text @crs Critics called it a __@cr2=line "SUV tax loophole"__
small The most that Section 179 could deduct at once. Congressional Research Service, 2005
```

You can drive a car to work, and [ti1] drive the same car on vacation. So [lp] the tax law has a name for things like that, [lp2] listed property, and it asks two questions about them. [hm] How much of it [hm2] is for business? [yr] And how much can you deduct [yr2] each year? The second answer depends on what you drive. [co] [lim] A passenger car has [li2] a yearly limit on its depreciation. [ovr] But over 6,000 pounds, there's [ov2] no limit. [ti2] That was meant for working trucks, [frm] on [fr2] farms and in construction. [bgs] But a big {SUV|S U V} can [bg2] weigh that much, too. [now] In 2003, Congress raised another deduction, Section 179, [b03] from [b0x] $25,000 [y03] to [y0x] $100,000. So if you bought a heavy {SUV|S U V} mainly for business, [ti3] you could deduct a lot at once. [crs] Critics called it [cr2] a tax loophole. [y04] The next year, for those {SUVs|S U V's}, Congress went back to [y4x] $25,000. [title] In this video, we'll see how to read [log line] a mileage log, and the line at 50%. Then [car suv] what a car and a big {SUV|S U V} get, [years back ads] what happens when you drive less for work, and [nico] one more driver, at exactly 50%.

## Rosa's mileage log (log)

```screen
# __@ti1 Rosa__ has a flower shop, and __@ti5 a big SUV__
[left 38]
image rosa 1:1 w=500 | @ros Rosa
[right]
list plain
- @cst The SUV cost __@cs2 $50,000__
- @shw She uses it __@sh2 for the shop__, // and __@sh3 for herself__
--- @gss
# A guess in December __@gs2=yellow is not a record__
[left 38]
image logbook 1:1 w=480
[right]
list plain
- @wr She writes down __@wr2* every trip__
- @wha The date, the miles, and __@wr3* the reason__
- @wen On that day, or __@we2 close to it__
--- @t0
# How much of it __@ti2 was for business__?
stack max=10000 10,000 miles in one year
- @m8 green 8000 __@m8x* 8,000 miles__ ;; Flowers and suppliers
- @m5 gray 2000 2,000 ;; 500 errands, __@m15x* 1,500 home to shop__
eq @b1 8,000 ÷ 10,000 = ((@b1x 80%))
text @com Going to work is __@co2=yellow* commuting__, and that is __@co3=yellow personal__
--- @trp
# Do not count __@ti3=yellow the drive to work__
table What counts as business | Miles | Business use
- @r80 Only the business trips | 8,000 | ((@r80x 80%))
- @trp With the commute | 9,500 | __@t95=yellow* 95%__
```

[ti1] [ros] Rosa has a flower shop, and she drives [ti5] a big {SUV|S U V}. [cst] It cost [cs2] $50,000. [shw] She uses it [sh2] for the shop, and [sh3] for herself, so she needs a log. [gss] Some people wait until December, and then guess. For a car, a guess [gs2] doesn't count. The law wants records. [wr] So Rosa writes down [wr2] every trip, [wha] with the date, the miles, and [wr3] the reason, [wen] on the same day, or [we2] close to it. [t0] So how much of last year's driving [ti2] was for business? [m8] She drove [m8x] 8,000 miles to deliver flowers, and to see her suppliers. That's business. [m5] She drove 500 miles on errands of her own, and that's personal. And 1,500 miles were [m15x] between her home and her shop. She was going to work. Is that business? [com] No. It's called [co2] commuting, and it's [co3] personal. [b1] So 8,000 of her 10,000 miles were for business, and that's [b1x] 80%. [trp] On the exam, look for [ti3] the drive to work, because a question will often give it to you. [r80] Leave it out, and you get [r80x] 80%. Count it, and you get [t95] 95%, and then every number after that is wrong.

## The line at 50% (line)

```screen
# It has to be __@ti1* more than 50%__
buckets h=210
- @hi ![check] __@hi2 More than 50%__
  - @mac __@ma2 MACRS__
  - @bon __@bo2 Bonus depreciation__
  - @sec __@se2 Section 179__
- @lo ![hourglass] __@lo2=yellow 50% or less__
  - @ads Only __@ad2* ADS__: // __@ad3 straight-line__
  - @ad4 Over __@ad5 5 years__, for a car
small @anm ADS: __@an2 Alternative Depreciation System__
--- @fif
# What about __@ti2 exactly 50%__?
[left 38]
image scale 1:1 w=470
[right]
list ticks
- (v@f51) __@f5x 51%__ is more than half
- (x@f50) __@f0x=yellow* 50%__ is not
--- @bpt
# Only __@ti3* the business part__ of the cost counts
stack max=50000 Rosa's SUV
- @bp1 green 40000 ((@bp1x $40,000)) ;; 80%, for the shop
- @bp2 gray 10000 $10,000 ;; __@bp2x=yellow No deduction__, ever
```

Now that 80% has to pass one test. Is it [ti1] more than 50%? [hi] If it's [hi2] more, you can have everything: [mac] [ma2] MACRS, [bon] [bo2] bonus depreciation, [sec] and [se2] Section 179. [lo] At [lo2] 50% or less, you can't have any of those. [ads] All you get is [ad2] {ADS|A D S}, [anm] [an2] the Alternative Depreciation System. That's [ad3] straight-line, [ad4] and for a car, it's over [ad5] five years. [fif] What if it's [ti2] exactly 50%? [f51] [f5x] 51% is more than half, so it passes. [f50] [f0x] 50% isn't, so it fails. [bpt] Rosa has 80%, and she passes. But that doesn't give her the whole cost. You only depreciate [ti3] the business part. [bp1] 80% of $50,000 is [bp1x] $40,000. [bp2] The other 10 is personal, and she [bp2x] never gets to deduct that.

## What if it were a passenger car? (car)

```screen
# A passenger car has __@ti1* a yearly limit__
[left 38]
image smallcar 1:1 w=480
[right]
list plain
- @sam The same price: __@sa0 $50,000__
- @ind The limits __@in2 change every year__, // so a question will give them
- @say Say the first is __@sa2* $20,000__ with bonus, // and __@lo2=yellow* lower without it__
- @ful It is for a car used __@fu2* 100%__ for business
--- @cut
# So __@ti2 the limit shrinks__, too
columns h=360 $ max=40000 lines=2
- @bns gray Bonus on the // business part | ((@bnx=black 40000))
- @lim gray The full limit | ((@lim+0.5=black 20000))
- @cu2 green 80% of the limit | ((@cu3 16000))
text @sml Take __@sm2* the smaller one__
--- @rst
# Is the other $24,000 __@ti3 lost__?
[left 38]
image calendar 1:1 w=470
[right]
list plain
- @no1 No. She deducts it __@no2* in later years__
- @ech Each year has __@ec2 its own limit__
- @shr And each limit __@sh2 shrinks to her // business part__, too
```

Say that Rosa had bought a passenger car, [sam] for the same [sa0] $50,000. A passenger car has [ti1] a limit on its depreciation, every year. [ind] The amounts [in2] change from year to year, so a question will give them to you. [say] Let's say that the first year's limit is [sa2] $20,000 with bonus depreciation. Without bonus, there's [lo2] a lower one, so check which one you need. [ful] That's for a car that's used [fu2] 100% for business. [cut] Rosa's at 80%, so [ti2] her limit shrinks. [bns] Bonus depreciation would be [bnx] $40,000, her whole business part. [lim] The full limit is $20,000, [cu2] and 80% of that is [cu3] $16,000. [sml] She takes [sm2] the smaller one. [rst] So has she [ti3] lost the other $24,000? [no1] No. She gets it [no2] in later years. [ech] Each year has [ec2] its own limit, [shr] and you multiply each one by [sh2] that year's business use.

## Why a heavy SUV is different (suv)

```screen
# It comes down to __@ti1 6,000 pounds__
buckets h=230
- @lgt ![smallcar] __@lg2 6,000 pounds or less__
  - @lgt A passenger car, with __@lg3 yearly limits__
- @hvy ![bigsuv] __@hv2 More than 6,000__
  - @hvy __@hv3* No yearly limits__
  - @r7 Rosa's SUV: __@r7x* 7,000__
small @gvw Gross vehicle weight rating: the most it may weigh, full
--- @all
# Bought in May 2025, __@al2 all $40,000__ at once
[left 38]
image bigsuv 1:1 w=500
[right]
list ticks
- (v@al3) __@al0 100% bonus__ on // __@al4* the whole business part__
- (x@al5) __@al6 No limit__ of $16,000
- (v@stl) Still listed property, // so __@st2=yellow* the 50% test__ still counts
--- @two
# The same price, and __@tw2 the same 80%__
columns h=380 $ max=40000 lines=1
- @two gray The passenger car, first year | ((@tw3=black 16000))
- @hv4 green The heavy SUV, first year | ((@tw4 40000))
--- @lph
# Section 179 has __@ti3* a limit of its own__
table A heavy SUV, bought in 2026 | The limit
- @q1 The yearly limits for cars | None
- @q2 Bonus depreciation | ((@q2x None))
- @q3 Section 179 | __@q3x=yellow* $32,000__
text @q4 A question will give you __@q5 the amount__
```

But Rosa didn't buy a passenger car. Hers is heavier, and the number to look for is [ti1] 6,000 pounds. [gvw] It's the weight rating, which is the most that a car may weigh with everything in it. [lgt] At [lg2] 6,000 or less, it's a passenger car, with [lg3] those yearly limits. [hvy] An {SUV|S U V} rated at [hv2] more than that [hv3] doesn't have them. [r7] Rosa's is rated at [r7x] 7,000. [all] She bought it in May 2025, so [al3] her bonus depreciation is [al0] 100%. It covers [al4] her whole business part, [al2] all $40,000, [al5] and [al6] no limit cuts it down. [stl] It's still listed property, though, so [st2] the 50% test still counts. [two] Look at the two next to each other. They have the same price, and [tw2] the same 80% for business. In the first year, the car gets [tw3] $16,000, [hv4] and the {SUV|S U V} gets [tw4] $40,000. [lph] Just be careful with Section 179. [q1] The yearly limits for cars don't apply to a heavy {SUV|S U V}, [q2] and bonus depreciation has [q2x] no limit for it, either. [q3] But Section 179 [ti3] still does. In 2026, it's [q3x] $32,000. [q4] It changes every year, so a question will give you [q5] the amount.

## The test comes back every year (years)

```screen
# You have to pass it __@ti1* every year__
chart h=440 x=0..4 y=0..100:25 % xt="0.6 2025, 2 2026, 3.4 2027"
- @hln hline gray 50 ;; 50%
- @y25 line green 0.6,80 2,70
- @y27 line gray 2,70 3.4,40
- @y25 dot green 0.6,80 at=0.72,90 ;; 80%
- @y26 dot green 2,70 at=2.1,80 ;; 70%
- @y27 dot dark 3.4,40 at=3.5,31 ;; 40%
--- @why
# In 2027, it is mostly __@ti2 a family car__
[left 38]
image familytrip 1:1 w=500
[right]
big @und Her SUV is at 40%, __@un2=yellow* under the line__
list numbers
- @bk __@bk2* Look back__, and pay some back
- @fw __@fw2* Look forward__, and change the method
```

You don't take that test once. You take it [ti1] every year of the recovery period. [hln] Here's the line. [y25] In 2025, Rosa was at 80%. [y26] In 2026, she's at 70. That's lower, but it's over the line, so nothing happens. [y27] In 2027, it's 40. What changed? [why] She hired somebody who delivers the flowers in his own van, so now her {SUV|S U V} is mostly for [ti2] family trips. [und] She's [un2] under the line, and two things happen. [bk] One [bk2] looks back at the years before, [fw] and the other [fw2] looks forward.

## Looking back: recapture (back)

```screen
# What would __@ti1* ADS__ have given her?
table The years before | Business part | ADS rate | ADS
- @a25 2025, at 80% | $40,000 | ((@a25r=black 10%)) | ((@a25x $4,000))
- @a26 2026, at 70% | ((@a26b $35,000)) | ((@a26r=black 20%)) | ((@a26x 7,000))
- (total) @asm Two years of ADS | | | ((@asx $11,000))
text @hlf 5 years is 20% a year. The first year counts as __@hl2 half__.
--- @rec
# The extra comes __@ti2 back into her income__
bridge h=400 $
- @tk (start) She deducted | ((@tkx=black 40000))
- @sb ADS for // two years | ((@sbx -11000))
- @rc (total) Recapture | ((@rcx 29000))
text @ord It is __@or2* ordinary income__, in __@or3* 2027__
small @s79 Section 179 counts the same way
--- @mis
# Two easy mistakes
[left 38]
image clear 1:1 w=460
[right]
list ticks
- (x@m1) Waiting for a sale. // She __@m1x=yellow sold nothing__
- (x@m2) Using __@m2x=yellow* regular MACRS__ rates // for the years before
- (v@m3) It is always __@m3x* against ADS__
```

The first one is called recapture. [ti1] Ask what {ADS|A D S} would have given her from the beginning. [hlf] Over five years, straight-line is 20% a year, but the first year counts as [hl2] half, so it's 10. [a25] For 2025, [a25r] 10% of $40,000 is [a25x] $4,000. [a26] For 2026, use that year's business part. She was at 70%, so it's [a26b] $35,000, [a26r] and 20% of that is [a26x] $7,000. [asm] Together, it's [asx] $11,000. [rec] [tk] But she'd already deducted [tkx] $40,000. It was all bonus depreciation, [s79] but Section 179 would count, too. [sb] Take away [sbx] the $11,000, [rc] and [rcx] $29,000 [ti2] goes back into her income. [ord] It's [or2] ordinary income, all of it [or3] in 2027. [mis] There are two easy mistakes here. [m1] One is to wait for a sale. She [m1x] sold nothing, and it's still income. [m2] The other is to use [m2x] the regular MACRS rates for the years before. [m3] You always compare [m3x] with {ADS|A D S}.

## Looking forward: straight-line (ads)

```screen
# From 2027 on, it is __@ti1* ADS__
timeline pad=0 0..6
- @t1 year gray 0..1 2025
- @t1 year gray 1..2 2026
- @t1 year gray 2..3 2027
- @t1 year gray 3..4 2028
- @t1 year gray 4..5 2029
- @t1 year gray 5..6 2030
- @p1 0.5 10%
- @p1+0.3 1.5 20%
- @p3 2.5 __@p3x* 20%__
- @p3+0.8 3.5 20%
- @p3+1.1 4.5 20%
- @p6 5.5 10%
eq @e1 40% of $50,000 = ((@e1x=black $20,000))
eq @e2 20% of $20,000 = ((@e2x $4,000))
--- @bth
# So 2027 has __@ti2 two amounts__
table Rosa's SUV, 2027 | Amount
- @n1 __@n1x Recapture__, as income | $29,000
- @n2 __@n2x Depreciation__, under ADS | (4,000)
- (total) @n3 Added to her income | ((@n3x $25,000))
text @bck Back to 90% in 2028? __@bc2=yellow* It is still ADS__.
```

The second one looks forward. From 2027 on, her depreciation is [ti1] {ADS|A D S}. [t1] Here are its rates, [p1] with a half year at the start. [p3] 2027 is the third year, so it's [p3x] 20%, [p6] and the last half year comes in 2030. [e1] Her business part is now 40% of $50,000, which is [e1x] $20,000, [e2] and 20% of that is [e2x] $4,000. [bth] So her 2027 return has [ti2] two amounts from the same {SUV|S U V}. [n1] There's $29,000 of [n1x] recapture, [n2] and a $4,000 deduction for [n2x] depreciation. [n3] Together, they add [n3x] $25,000 to her income. [bck] And what if she's back at 90% in 2028? It doesn't matter. [bc2] She stays on {ADS|A D S}.

## Nico, at exactly 50% (nico)

```screen
# __@ti1 Nico__ trains dogs, and drives a heavy SUV
[left 38]
image theo 1:1 w=500 | @nic Nico
[right]
list plain
- @c40 Bought in 2026, for __@c4x $40,000__
- @b60 Used __@b6x 60%__ for business, // so his bonus was __@b24 $24,000__
- @e50 In 2027, it is __@e5x=yellow* exactly 50%__
--- @wrk
# Exactly 50% __@ti2=yellow does not pass__
table Nico, in 2027 | Amount
- @w1 He deducted | $24,000
- @w2 ADS for 2026, 10% | ((@w2x (2,400)))
- (total) @w3 Back into his income | ((@w3x $21,600))
text @w4 His deduction for 2027: // 20% of $20,000, or __@w4x* $4,000__
--- @day
# What if it had been __@ti3 40% from the start__?
stairs
- @s1 Is it rated over // __@s1x 6,000 pounds__? | @s1+1.4 No > Yearly limits
- @s2 (no) Is business use // __@s2x over 50%__? | @s2+1.4 No > __@s2y ADS__
- (end) Bonus depreciation
--- @dy1
# Under the line __@ti4 from the first day__
[left 38]
image theo 1:1 w=480
[right]
eq @dy1 40% of $40,000 = ((@dy1x=black $16,000))
eq @dy5 10% of $16,000 = ((@dy2 $1,600))
list ticks
- (x@nob) __@no3=yellow No bonus__, and no Section 179
- (v@dy3) Later, __@dy4* nothing to recapture__
```

Now [ti1] [nic] here's Nico, who trains dogs. [c40] In 2026, he buys a heavy {SUV|S U V} for [c4x] $40,000, [b60] and uses it [b6x] 60% for business. So he takes bonus depreciation on 60% of the cost, [b24] $24,000. [e50] In 2027, his business use is [e5x] exactly 50%. Is he safe? [wrk] No. He needs more than half, so he [ti2] doesn't pass. [w1] He deducted $24,000. [w2] {ADS|A D S} would have given him 10% of that, [w2x] $2,400, [w3] so [w3x] $21,600 goes back into his income. [w4] For 2027, he gets 20% of half the cost, [w4x] $4,000. [day] And what if he'd been at [ti3] 40% from the very first day? [s1] It's still [s1x] over 6,000 pounds, so there's no yearly limit. [s2] But he isn't [s2x] over 50%, so it's [s2y] {ADS|A D S} from the start. [dy1] His business part is 40% of $40,000, which is [dy1x] $16,000, [dy5] and 10% of that is [dy2] $1,600. [nob] He gets [no3] no bonus [ti4] in the first year, or in any other. [dy3] But he never got ahead, so later, there's [dy4] nothing to give back.

## The whole thing on one screen (recap)

```screen
# From the miles to the deduction
recap
- @r1 :book-open: The mileage log | Leave out __@z1* the drive to work__
- @r2 :circle-check: More than 50% | __@z2* All the fast methods__, // on the business part
- @r3 :car: A passenger car | __@z3* The limit__, times business use
- @r4 :weight: SUV over 6,000 pounds | __@z4* No yearly limit__, same 50% test
- @r5 :circle-minus: 50% or less | __@z5* ADS__, straight-line
- @r6 :undo-2: It drops later | __@z6* Recapture__, then ADS
```

Here's the whole thing. [r1] Start with the log, and leave out [z1] the drive to work. [r2] Over 50%, you can use [z2] all the fast methods, on the business part of the cost. [r3] For a passenger car, multiply [z3] the limit by the business use, and take the smaller number. [r4] A heavy {SUV|S U V} has [z4] no yearly limit, but it takes the same test. [r5] At 50% or less, it's [z5] {ADS|A D S}. [r6] And if it drops there later, you [z6] give back the extra, and stay on {ADS|A D S}.

## Where to go next (outro)

[links] So when a question has a car in it, look at the miles before you look at the rates. [next] In the next video, we'll look at things you can't touch, like goodwill, a license, and software, and see how many years each one takes. [date] Before you go, write down the one thing you want to remember.
