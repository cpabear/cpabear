---
number: 3.6
title: A loss that meets // every limit
subtitle: One loss, four hurdles, and an NOL carryforward
bear: chart
voice: Boyd
spoken: shine
strip: Basis | At risk | Passive | Excess loss
links: At-risk and passive losses: the chapter, practice questions, and simulations
---

## One loss, from start to finish (hook)

```screen
# How much of her __@ti1 $440,000 loss__ can Maya deduct?
[left 42]
image gear-shop 1:1 w=480
[right]
text @h1 In 2026, she lost money in // __@h1b Timberline Outfitters__
text @h2 She also earns __@h2b $400,000 of wages__
text @h3 And __@h3b $30,000 of dividends__
big @h4 The whole loss // would leave her __@h4b=yellow nothing to tax__
--- @four
# It has to get past __@ti2 four limits__
[left 40]
image hurdles 1:1 w=450
[right]
list numbers
- @q1 __@q1b Basis__ ;; How much does she have in it?
- @q2 __@q2b At risk__ ;; How much could she really lose?
- @q3 __@q3b Passive__ ;; Does she work in the business?
- @q4 __@q4b Excess business loss__ ;; Is it too large for one year?
```

Maya's business lost money in 2026, and [ti1] her share of the loss is $440,000. How much of it can she deduct? [h1] The business is called [h1b] Timberline Outfitters, and it sells camping gear. [h2] She also has a job, where she earns [h2b] $400,000 of wages, [h3] and she gets [h3b] $30,000 of dividends. [h4] If she could take off the whole loss, there'd be [h4b] nothing left to tax. But she can't. [four] A loss like hers has to get past [ti2] four limits, and always in the same order. [q1] [q1b] Basis asks how much she has in the business. [q2] [q2b] At risk asks how much she could really lose. [q3] [q3b] Passive asks if she works there. [q4] And [q4b] excess business loss asks if it's just too large for one year. [title] In this video, we'll take her loss through all four: [basis] basis, [atrisk] at risk, [passive] passive, and [ebl] excess business loss. Then we'll see [total] what she pays tax on, and [carry] what comes back to her the year after.

## First, basis (basis)

```screen
strip 1
# What does Maya __@ti1 have in the business__?
[left 42]
image camp-gear 1:1 w=430
[right]
big @b1 She put in __@b1b $160,000__ of cash
big @b2 And her equipment, for __@b2b $100,000__
text @b2a It was worth $150,000, // but __@b2c=yellow her own basis__ is what counts
--- @debt
# In a partnership, __@ti4 her share of the loans__ counts, too
table Her basis in Timberline Outfitters | Amount
- Cash and equipment | $260,000
- @b3 Her share of a bank loan, which she'd have to pay | __@b3b 80,000__
- @b4 Her share of an equipment loan, with nobody liable | __@b4b 60,000__
- (total) @b5 Her basis | ((@b5b $400,000))
--- @cut
strip done 1 @s2 $40,000 waits
# Basis stops __@ti2 $40,000__
stack max=440000 Her loss of $440,000
- @s1 green 400000 __@s1b $400,000__ ;; Goes on to at risk
- @s2 (hatch) 40000 __@s2b=yellow $40,000__ ;; Waits
text @s3 It waits until she has __@s3b more basis__: // __@s4 more money in__, __@s5 more income__, or __@s6 more debt__
--- @sc
# What if it were __@ti3 an S corporation__?
table Her basis | Partnership | S corporation
- @x1 Cash and equipment | $260,000 | __@x1b $260,000__
- @x2 The company's loans | 140,000 | __@x2b=yellow 0__
- (total) @x3 Her basis | $400,000 | __@x3b $260,000__
- @x4 Her loss | 440,000 | 440,000
- (total) @x5 Basis stops | $40,000 | __@x5b=yellow* $180,000__
```

The business is a partnership. So first, what does Maya [ti1] have in it? [b1] She put in [b1b] $160,000 of cash. [b2] She put in some equipment, too, and that counts for [b2b] $100,000. [b2a] It was worth $150,000, but [b2c] her own basis in it is what counts. [debt] Then there's debt. In a partnership, [ti4] her share of the loans counts, too. [b3] There's a bank loan, and her share of that is [b3b] $80,000. She'd have to pay it herself if the business couldn't. [b4] And there's an equipment loan, where the lender can only take the equipment. Her share of that one is [b4b] $60,000, and it still counts. [b5] So her basis is [b5b] $400,000. [cut] Now bring in the loss. [s1] [s1b] $400,000 of it goes on to the next limit, [s2] and [s2b] [ti2] $40,000 stops here. [s3] It isn't lost. It waits until she has [s3b] more basis. She could [s4] put in more money, or the business could [s5] make some, or her share of [s6] its debt could go up. [sc] But what if this were [ti3] an S corporation? [x1] The cash and the equipment would count [x1b] in the same way. [x2] The company's loans [x2b] wouldn't count at all. [x3] So she'd have only [x3b] $260,000 of basis, [x4] for the same loss, [x5] and [x5b] $180,000 would stop right here.

## Second, at risk (atrisk)

```screen
strip 2
# Of the $400,000, how much could she __@ti1 really lose__?
table What she has at risk | Amount
- @a1 Cash that she put in | __@a1b $160,000__
- @a2 Equipment, at her own basis | __@a2b 100,000__
- @a3 The bank loan: __@a3c she'd have to pay it__ | __@a3b 80,000__
- @a4 The equipment loan: __@a4c=yellow nobody would__ | __@a4b=yellow 0__
- (total) @a5 At risk | ((@a5b $340,000))
--- @cut
strip done 2 @s2 $60,000 waits
# At risk stops __@ti2 $60,000__
stack max=400000 The $400,000 that got past basis
- @s1 green 340000 __@s1b $340,000__ ;; Goes on to passive
- @s2 (hatch) 60000 __@s2b=yellow $60,000__ ;; Waits
text @s3 That is __@s3b the equipment loan__ again: // it gave her basis, but it isn't her risk
--- @low
# Now both of them __@ti3 go down to zero__
table At the end of 2026 | Basis | At risk
- @z1 Before the loss | $400,000 | $340,000
- @z2 The loss that got past it | __@z2a (400,000)__ | __@z2b (340,000)__
- (total) @z3 Left | $0 | $0
text @z4 This is so __@z4b even if a later limit stops the loss__
```

Only $400,000 goes on. Now ask how much Maya could [ti1] really lose. [a1] She could lose [a1b] her cash, [a2] and [a2b] her equipment. [a3] She could lose the $80,000 of the bank loan, because [a3c] she'd have to pay it. [a3b] So that counts. [a4] But what about the equipment loan? [a4c] Nobody could make her pay that one, so here, it counts for [a4b] nothing. [a5] She has [a5b] $340,000 at risk. [cut] So [s1] [s1b] $340,000 of the loss goes on, [s2] and [s2b] [ti2] $60,000 stops. [s3] Do you see where the $60,000 comes from? It's [s3b] the equipment loan again. It gave her basis, but it was never her own risk. [low] Before you go on, update both numbers. [z1] She started with $400,000 of basis, and $340,000 at risk. [z2] Each one goes down by the loss that got past it, [z2a] $400,000 here, [z2b] and $340,000 there. [z3] So [ti3] both of them are at zero. [z4] And that's true [z4b] even if one of the next two limits stops the loss.

## Third, passive (passive)

```screen
strip 3
# Does Maya __@ti1 work in the business__?
[left 42]
image store 1:1 w=470
[right]
text @w1 She works there __@w1b 600 hours__ a year
text @w2 More than 500 hours is enough: // she __@w2b materially participates__
big @w3 Her loss __@w3b* isn't passive__
text @w4 So all __@w4b $340,000__ goes on
--- @money
# What if she __@ti2=yellow only put money in__?
buckets h=170
- @y1 ![rental] __@y1b* Passive income__ helps
  - @y2 A rental house
  - @y2a It made __@y2b $25,000__
- @y3 ![wallet] __@y3b=yellow* This doesn't__
  - @y4 Her __@y4b wages__
  - @y5 Her dividends: // __@y5b investment income__
--- @both
strip done 3 @y9 Nothing waits
# The same loss would __@ti3=yellow nearly all stop__
stack max=340000 She only put money in
- @y6 (hatch) 315000 __@y6b=yellow $315,000__ ;; Waits for __@y6c passive income__, or __@y6d a full sale__
- @y7 green 25000 $25,000
stack max=340000 She works there
- @y8 green 340000 __@y8b* $340,000__ ;; Goes on
```

The third limit asks about her time. Does Maya [ti1] work in the business? [w1] She does, for [w1b] 600 hours a year. [w2] And more than 500 hours is enough. She [w2b] materially participates, which means that she really helps to run it. [w3] So her loss [w3b] isn't passive, [w4] and all [w4b] $340,000 goes on. [money] But what if she [ti2] only put money in, and never worked there? Then the loss is passive, [y1] and it can cover only [y1b] passive income. [y2] Say that she also has a rental house, [y2a] and it made [y2b] $25,000. That's passive, so it helps. [y3] But her other income [y3b] doesn't. [y4] She works for [y4b] her wages, so they aren't passive. [y5] And her dividends are [y5b] investment income, so they aren't, either. [both] So look at what happens [ti3] to the same loss. [y7] $25,000 gets through, [y6] and [y6b] $315,000 waits. It waits until she has more [y6c] passive income, or [y6d] sells her whole share to an outsider. But our Maya does work there. [y8] So all [y8b] $340,000 goes on, [y9] and nothing waits at this limit.

## Fourth, excess business loss (ebl)

```screen
strip 4
# Is it __@ti1 too large for one year__?
table Maya, who is single, in 2026 | Amount
- @e1 The loss that got this far | __@e1b $340,000__
- @e2 Income from any other business | __@e2b 0__
- (total) @e3 Net business loss | __@e3b $340,000__
- @e4 The most that a single person can use | __@e4b (256,000)__
- (total) @e5 Excess business loss | ((@e5b $84,000))
--- @wage
strip done 4 @g3 $84,000 waits
# Why don't her __@ti2=yellow wages__ count?
[left 42]
image w2 1:1 w=430
[right]
text @g0 The limit stops a large loss // from wiping out __@g0b a large salary__
text @g1 A job __@g1b=yellow isn't a business__
text @g2 Dividends are __@g2b=yellow investment income__
text @g3 So the __@g3b $340,000__ stays as it is
--- @change
# Change __@ti3 one thing__ at a time
table Maya's business loss | Net loss | The most | Excess
- As it was, in 2026 | $340,000 | $256,000 | $84,000
- @v1 Another business made $40,000 | __@v1a 300,000__ | 256,000 | __@v1b 44,000__
--- @who
# It matters __@ti4 who files__, and when
[left 64]
table A net loss of $340,000 | The most | Excess
- @v2 A couple, filing together | __@v2a $512,000__ | __@v2b None__
- @v3 One person, in 2027 | __@v3a 264,000__ | __@v3b 76,000__
[right]
image couple 1:1 w=340
```

So $340,000 has got past three limits, and there's still one more. Is it just [ti1] too large for one year? [e1] Start with [e1b] the loss that got this far. [e2] Take off any income from other businesses, and she has [e2b] none. [e3] So her net business loss is [e3b] $340,000. [e4] In 2026, a single person can use [e4b] $256,000 of a loss like that. [e5] The rest is called the excess business loss, and it's [e5b] $84,000. [wage] But she also earns wages. [ti2] Why don't they count? [g0] Because of what this limit is for. It stops a large business loss from wiping out [g0b] a large salary in one year. [g1] So here, a job [g1b] isn't a business. [g2] Her dividends are [g2b] investment income, so they don't count, either. [g3] And [g3b] the $340,000 stays as it is. [change] Now change [ti3] one thing at a time. [v1] Say that she also has another business, and it made $40,000. That does count. Her net loss goes down to [v1a] $300,000, and the excess to [v1b] $44,000. [who] It matters [ti4] who files, too. [v2] Say that she's married, and they file together. Then you count the businesses of both of them, and the most is [v2a] $512,000. So there's [v2b] no excess at all. [v3] And the amount goes up with prices. For a single person in 2027, it's [v3a] $264,000, so the excess would be [v3b] $76,000.

## What Maya pays tax on (total)

```screen
strip off
# She can deduct __@ti1 $256,000__ this year
bridge h=400 $
- @c0 (start) Her loss | 440000
- @c1 Basis | -40000
- @c2 At risk | -60000
- @c4 Excess // business | -84000
- @c5 (total) green Deducted | 256000
text @c3 Passive stops __@c3b nothing__, because she works there
--- @tax
# So what is left __@ti2 to tax__?
[left 60]
table Maya's income in 2026 | Amount
- @t1 Wages | __@t1b $400,000__
- @t2 Dividends | __@t2b 30,000__
- @t3 The part of the loss that she can use | __@t3b (256,000)__
- (total) @t4 Left | ((@t4b $174,000))
text @t5 Without the limits: __@t5b=yellow nothing__
[right]
image tax-return 1:1 w=390
--- @more
# What if she puts in __@ti3 $40,000 more__ in December?
table What stops | As it was | With $40,000 more
- @o1 Basis | $40,000 | __@o1b $0__
- @o2 At risk | 60,000 | __@o2b 60,000__
- @o3 Excess business loss | 84,000 | __@o3b=yellow 124,000__
- (total) @o4 She deducts | $256,000 | ((@o4b $256,000))
text @o5 More money gets her past basis, // but __@o5b the last limit__ still stops it
```

Let's put the whole year together. [c0] She started with $440,000. [c1] Basis stopped $40,000. [c2] At risk stopped $60,000. [c3] Passive stopped [c3b] nothing, because she works there. [c4] And excess business loss stopped $84,000. [c5] So this year, she can deduct [ti1] $256,000. [tax] Then what's left [ti2] to tax? [t1] She has [t1b] $400,000 of wages, [t2] and [t2b] $30,000 of dividends. [t3] Take off [t3b] $256,000, [t4] and she still has [t4b] $174,000 of income. [t5] Without the limits, she'd have had [t5b] nothing. [more] Could she have done better? Say that she puts [ti3] $40,000 more cash into the business in December. [o1] Then her basis covers the whole loss, and [o1b] nothing stops there. [o2] She has $40,000 more at risk, too, so $380,000 gets past that limit, and [o2b] $60,000 still stops. [o3] But now the excess is bigger. It's [o3b] $124,000. [o4] And she deducts [o4b] the same $256,000. [o5] So before anybody puts in more money, check [o5b] the last limit first.

## The year after (carry)

```screen
# __@ti1 $184,000__ waits, in three places
cards h=230
- @k1 ![locked-files] Basis: __@k1b $40,000__ ;; Needs more basis
- @k2 ![waiting-suitcase] At risk: __@k2b $60,000__ ;; Needs more at risk
- @k3 ![tax-return] Excess: __@k3b $84,000__ ;; A __@k3d net operating loss__ // that __@k3c never runs out__
--- @make
# In 2027, the business __@ti2 makes $50,000 for her__
[left 42]
image three-gates 1:1 w=460
[right]
text @m1 Income comes __@m1b before losses__
table The start of 2027 | Basis | At risk
- @m2 Income | __@m2b $50,000__ | __@m2c $50,000__
text @m3 The $40,000 __@m3b gets past basis__ now
text @m4 But it only goes on // to __@m4b=yellow the next limit__
--- @wait
# At risk, __@ti3 $100,000__ is in line
table Waiting at the second limit | Amount
- @n1 From 2026 | __@n1b $60,000__
- @n2 Just got past basis | __@n2b 40,000__
- @n4 What she has at risk now | __@n4b (50,000)__
- (total) @n5 Still waits | __@n5b=yellow* $50,000__
text @n6 So the year's __@n6b $50,000 of income__ is covered
--- @nol
# The $84,000 can come off __@ti4 any income__
stack max=90000 __@u0 Her other taxable income in 2027: $90,000__
- @u1 green 72000 __@u1b $72,000__ ;; Taken away, 80%
- @u2 gray 18000 __@u2b $18,000__ ;; Still taxed
text @u5 It is 80% of __@u5b her income__, not of __@u6=yellow the loss__
--- @left
# So __@ti5 $12,000__ goes on to 2028
[left 64]
stack max=84000 The net operating loss from 2026: $84,000
- @u3 green 72000 __@u3b $72,000__ ;; Used in 2027
- @u4 (hatch) 12000 __@u4b=yellow $12,000__ ;; Goes on
text @u7 There, it meets // __@u7b the 80% limit__ again
[right]
image calendar 1:1 w=380
```

So [ti1] $184,000 of her loss is still waiting, in three places. [k1] [k1b] $40,000 needs more basis. [k2] [k2b] $60,000 needs more at risk. [k3] And the [k3b] $84,000 isn't a business loss anymore. It's now a [k3d] net operating loss. She can't carry it back to 2025, but it [k3c] never runs out. [make] Say that in 2027, the business does better, and [ti2] her share is $50,000 of income. [m1] Income comes [m1b] before losses. [m2] So her basis goes up to [m2b] $50,000, and so does [m2c] what she has at risk. [m3] The $40,000 [m3b] gets past basis now. Is it free? [m4] No. It only goes on to [m4b] the next limit. [wait] And at risk already has a line. [n1] There's [n1b] $60,000 from 2026, [n2] and the [n2b] $40,000 joins it. So [ti3] $100,000 is in line. [n4] She has [n4b] $50,000 at risk, [n5] so [n5b] $50,000 still waits. [n6] And what gets through covers [n6b] the $50,000 of income from the business. [nol] Now the $84,000. A net operating loss can come off [ti4] any income, even wages. But it can take away only 80% of her taxable income. Say that the rest of her taxable income is [u0] $90,000. [u1] 80% of that is [u1b] $72,000, [u2] and she's still taxed on [u2b] $18,000. [u5] Be careful here. It's 80% of [u5b] her income, never 80% of [u6] the loss. [left] So what's left of the loss itself? [u3] She uses [u3b] $72,000 of it, [u4] and [u4b] [ti5] $12,000 goes on to 2028. [u7] And there, it meets [u7b] the same 80% limit again.

## Four limits, one order (recap)

```screen
# __@ti1 Four limits__, always in this order
recap
- @r1 :wallet: Basis | @r1b What she has in it, __@r1c* with the partnership's loans__
- @r2 :life-buoy: At risk | @r2b Only what she __@r2c* could really lose__
- @r3 :armchair: Passive | @r3b Does she __@r3c* work there__?
- @r4 :ruler: Excess business loss | @r4b __@r4c* $256,000__ for one person in 2026
- @r5 :calendar: The year after | @r5b Past one limit, it __@r5c* meets the next__
```

So a loss has to get past [ti1] four limits, in this order. [r1] Basis [r1b] is what she has in the business, [r1c] with her share of the partnership's loans. [r2] At risk [r2b] is only what she [r2c] could really lose. [r3] Passive [r3b] asks if she [r3c] works there. [r4] And excess business loss [r4b] stops what's over [r4c] $256,000, for one person in 2026. [r5] The year after, [r5b] a loss that gets past one limit still [r5c] meets the next one.

## Where to go next (outro)

[links] If you take a loss through one limit at a time, you'll always know where every dollar is. [next] That's the last of the loss limits. In the next video, we'll turn to gifts, and see which ones count for the gift tax, and which ones never do. [date] Have a pencil and some paper ready.
