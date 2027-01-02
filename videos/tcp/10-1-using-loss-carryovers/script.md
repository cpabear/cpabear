---
number: 10.1
title: What a loss carryover is worth, // and when to use it
subtitle: One loss can wait, and one can't
bear: hourglass
voice: Wren
spoken: shine
links: Tax Planning for C Corporations: the chapter, its practice questions, and a simulation
---

## Two old losses in December (hook)

```screen
# A __@a0* loss carryover__ is an old loss, not used yet
[left 38]
image three-folders 1:1 w=460
[right]
big @a1 It moves __@a1b to another year__
list plain
- @a2 There, it takes income or a gain // __@a2b off the return__
- @a3 What is it __@a3b worth__?
- @a4 And __@a4b when__ should you use it?
--- @ko
# In December 2026, Koala Inc. finds __@k0 two of them__
[left 38]
image sewing-tent 1:1 w=460
[right]
table The old loss | Left over
- @n From __@n1 the business__, in 2024 | ((@n2=black $600,000))
- @c From __@c1 stock__, sold in 2021 | ((@c2=black $120,000))
text @gone The small one ends on __@gone1=yellow* December 31__
```

[a0] A loss carryover is a loss from an earlier year that a company hasn't used yet. [a1] It moves [a1b] to another year, [a2] and there, it takes some income or a gain [a2b] off the tax return. So there are two things to ask. [a3] What is it [a3b] worth? [a4] And [a4b] when should you use it? [ko] It's the middle of December, 2026. Mira runs the finances at Koala Inc., which makes tents, and she's just found [k0] two of them. [n] One is [n1] from the business. It's [n2] $600,000, from a bad year in 2024. [c] The other is from [c1] some stock that Koala sold in 2021, and there's [c2] $120,000 of that one left. Which one should she worry about first? It isn't the big one. [gone] In two weeks, [gone1] the small one is gone for good. [title] In this video, we'll find [worth] what the business loss is worth, [machine] what a new machine does to it, and [later] what's left for later. We'll see how [rates] next year's tax rate changes the plan. Then we'll take the loss [clock] with a deadline, [gain] find a gain for it, and see [else] what else would work.

## What the business loss is worth (worth)

```screen
# First, __@w0* a net operating loss__, or NOL
[left 38]
image trend 1:1 w=440
[right]
big @b1 In 2024, deductions were __@b1b more than income__
list plain
- @b2 From after 2017, it __@b2b never runs out__
- @b3 But it can erase only // __@b3b=yellow* 80% of a year's income__
--- @st
# In 2026, it can erase __@s0 80% of the income__
stack @inc max=500000 Koala Inc.'s income in 2026: $500,000
- @er green 400000 __@er1* $400,000__ ;; Erased by the old loss
- @tx gray 100000 __@tx1 $100,000__ ;; Still taxed
--- @pr
# A loss is worth __@p0* the tax that it saves__
[left 38]
image three-tax-jars 1:1 w=440
[right]
eq @e1 $400,000 | @e2 × 21% | @e3 = ((@e4 $84,000))
text @e5 That is the tax saved __@e6 in 2026__
--- @ho
# Can the company __@h0 hold some of it back__?
[left 38]
image piggybank 1:1 w=440
[right]
big @h1 __@h1b=yellow* No.__ Each year uses all that 80% allows
list plain
- @h2 Only the last $200,000 __@h2b goes on to 2027__
- @h3 What it can change is __@h3b* this year's income__
```

Start with the loss from the business. It's called [w0] a net operating loss, or NOL. [b1] In 2024, Koala's deductions [b1b] were more than its income. [b2] If a loss like that is from after 2017, it [b2b] never runs out. [b3] But it can erase only [b3b] 80% of a year's income. [st] So say that [inc] Koala makes $500,000 this year, before the old loss. [er] [s0] 80% of that is [er1] $400,000, and that's how much the loss can erase. [tx] Koala still pays tax on the other [tx1] $100,000. [pr] So what's the loss worth? It's worth [p0] the tax that it saves. [e1] Take $400,000, [e2] times the 21% rate, [e3] and that's [e4] $84,000. [e5] That's the tax it saves [e6] this year. [ho] Could Koala [h0] hold some of it back, and save it for a better year? [h1] [h1b] No. An old loss goes to the first year that has income, and that year uses as much as the 80% allows. [h2] Only what's left, $200,000, [h2b] goes on to 2027. [h3] But there is something that Koala can change, and that's [h3b] this year's income.

## A machine gets in the way (machine)

```screen
# One machine, and __@m0 two ways to deduct it__
[left 38]
image factory-machine 1:1 w=460
[right]
big @m1 In March, it cost __@m1b $300,000__
list plain
- @m2 Bonus depreciation: __@m2b* all of it in 2026__
- @m3 Or elect out: __@m3b* over several years__
- @m4 The company decides __@m4b on its tax return__
--- @al
# All at once: __@p0 only $40,000__ is taxed
table Koala Inc. in 2026 | All at once
- @p1 Income before the machine | __@p1b $500,000__
- @p2 The machine | __@p2b (300,000)__
- @p3 (total) What is left | __@p3b $200,000__
- @p4 Old loss: 80% of that | __@p4b (160,000)__
- @p5 (double) Taxed | ((@p6 $40,000))
--- @sp
# Spread out: __@q0 more income__ for the old loss
table Koala Inc. in 2026 | All at once | Spread out
- Income before the machine | $500,000 | $500,000
- @q1 The machine | (300,000) | @q1 __@q1b (60,000)__
- @q2 (total) What is left | $200,000 | @q2 __@q2b $440,000__
- @q3 Old loss: 80% of that | (160,000) | @q3 __@q3b (352,000)__
- @q4 (double) Taxed | $40,000 | @q4 ((@q4b $88,000))
--- @tt
# Spreading it out costs __@t0=yellow $10,080 more__ this year
columns h=330 $
- (legend) gray Tax for 2026, at 21%
- @t1 gray All at once | ((@t1b=black 8400))
- @t2 green Spread out | ((@t2b 18480))
```

Now let's make it harder. [m1] In March, Koala bought a machine for [m1b] $300,000. There are [m0] two ways to deduct it. [m2] With bonus depreciation, it can write off [m2b] the whole thing in 2026. [m3] Or it can elect out. That means it says no to the bonus, and spreads the cost [m3b] over several years. [m4] It makes that choice [m4b] on its tax return, so there's still time. [al] Say that it takes it all at once. [p1] Start with the [p1b] $500,000 of income. [p2] Take off [p2b] the machine, [p3] and [p3b] $200,000 is left. [p4] The old loss can erase 80% of that, [p4b] or $160,000. [p5] So only [p6] [p0] $40,000 gets taxed. [sp] Now say that it spreads the cost. [q1] The first year's deduction is just [q1b] $60,000. [q2] That leaves [q2b] $440,000, so there's [q0] a lot more income for the old loss to work on. [q3] It erases 80% again, and this time, that's [q3b] $352,000. [q4] But [q4b] $88,000 gets taxed. [tt] What does that cost, at 21%? [t1] All at once, the tax is [t1b] $8,400. [t2] Spread out, it's [t2b] $18,480. That's [t0] $10,080 more this year. Why would anybody do that?

## What is left for later (later)

```screen
# Look at __@l0 what is left__ for later years
stack max=488000 All at once
- @a gray 440000 __@a1 $440,000__ ;; Of the old loss
stack max=488000 Spread out
- @b gray 248000 __@b1 $248,000__ ;; Of the old loss
- @c green 240000 __@c1* $240,000__ ;; Of the machine
--- @mo
# The second way leaves __@l1 more to deduct later__
eq @d1 $488,000 | @d2 - $440,000 | @d3 = ((@d3b $48,000))
list plain
- @d4 An old loss stops at __@d4b=yellow* 80% of income__
- @d5 The machine's deductions __@d5b* have no such limit__
text @d6 So it pays __@d6b more tax now__, and __@d6c less later__
```

Because of [l0] what's left for later. [a] If Koala takes it all at once, it goes into 2027 with [a1] $440,000 of the old loss, and nothing left on the machine. [b] If it spreads the cost, there's less of the old loss, only [b1] $248,000. [c] But there's also [c1] $240,000 of the machine that it hasn't deducted yet. [mo] [d1] That's $488,000 in all. [d2] Take off the $440,000, [d3] and it has [d3b] $48,000 [l1] more to deduct later. And part of it is a better kind of deduction. [d4] The old loss stops at [d4b] 80% of a year's income. [d5] The deductions for the machine [d5b] don't. [d6] So that's the trade. Koala pays [d6b] more tax now, [d6c] and less later.

## It depends on next year's rate (rates)

```screen
# A good trade? Ask about __@r0 next year's rate__
[left 38]
image rewritten-rate-table 1:1 w=460
[right]
cap @f1 If the rate __@f1b stays at 21%__
eq @f2 $48,000 | @f2b × 21% | @f3 = ((@f3b $10,080))
text @f4 That is __@f4b* exactly what it cost__
--- @nr
# A new rate __@nr0 changes the answer__
table Next year's rate | $48,000 saves | The company is
- Stays at 21% | $10,080 | Even
- @u1 Goes up to 28% | @u2 ((@u2b $13,440)) | @u3 __@u3b* $3,360 ahead__
- @v1 Goes down to 15% | @v2 ((@v2b=black $7,200)) | @v3 __@v3b=yellow* $2,880 behind__
small 28% and 15% are made up for this example. The rate is 21%.
--- @ru
# Put income __@g0 where the rate is low__
buckets h=210
- @g1 ![share-price] The rate goes up
  - @g2 Income: __@g2b* now__
  - @g3 Deductions: __@g3b* later__
- @g4 ![share-drop] The rate goes down
  - @g5 Income: __@g5b* later__
  - @g6 Deductions: __@g6b* now__
--- @ex
# Each dollar that moves saves __@i0 7 cents__
table If the rate goes from 21% to 28% | Amount | 7%
- @i1 Ship an order in December, not January | @i1b $80,000 | @i1c ((@i1d $5,600))
- @i2 Do the repairs in January, not December | @i2b 50,000 | @i2c ((@i2d 3,500))
- @i3 (double) Tax saved | | ((@i3b $9,100))
--- @re
# Move __@j0* what happens__, not just the date
[left 38]
image order-before-year-end 1:1 w=460
[right]
big @j1 The order has to __@j1b really ship__ // in December
list plain
- @j2 An earlier date on the invoice // __@j2b=yellow* is not enough__
```

Is that a good trade? [r0] It depends on next year's tax rate. [f1] Say that it [f1b] stays at 21%. [f2] Then that extra $48,000, [f2b] at 21%, [f3] saves [f3b] $10,080. [f4] And that's [f4b] exactly what it cost. So Koala is even. It just paid some of its tax early, for nothing. [nr] But [nr0] a new rate changes the answer. [u1] Say that Congress has passed a rate of 28%, starting next year. [u2] The same $48,000 saves [u2b] $13,440, [u3] and Koala comes out [u3b] $3,360 ahead. [v1] And if the rate drops to 15%, [v2] it saves only [v2b] $7,200. [v3] Then Koala is [v3b] $2,880 behind. It should take the bonus. [ru] So here's the rule. Put income [g0] where the rate is low. [g1] When the rate is going up, [g2] you want income [g2b] now, [g3] and deductions [g3b] later, when they're worth more. [g4] When it's going down, do the opposite. [g5] Income [g5b] later, [g6] and deductions [g6b] now. [ex] It's not only machines. From 21% to 28% is 7 points, so each dollar that moves [i0] saves 7 cents. [i1] Koala could ship [i1b] an $80,000 order in December and not in January. [i1c] That saves [i1d] $5,600. [i2] It could do [i2b] $50,000 of repairs in January and not in December. [i2c] That saves [i2d] $3,500. [i3] Together, that's [i3b] $9,100. [re] But it has to move [j0] what really happens. [j1] The order has to [j1b] leave the building in December. [j2] Putting an earlier date on the invoice [j2b] isn't enough.

## The loss with a deadline (clock)

```screen
# The other one is __@c0* a capital loss__
[left 38]
image share-drop 1:1 w=440
[right]
big @c1 In 2021, stock sold at a loss of __@c1b $160,000__
list plain
- @c2 It works only against __@c2b* capital gains__
- @c3 A person can also use $3,000 a year // against other income
- @c4 A corporation __@c4b=yellow* can't__
--- @ba
# It goes __@d0* back 3 years__ first
timeline 2018..2021 w=420
- @d1 span gray 2018..2021 Back 3 years, the oldest first
- @d4 2021 2021 ;; A loss of __@d4b $160,000__
- @d2 2019 2019 ;; A gain of __@d2b $40,000__
eq @d3 $40,000 | @d3 × 21% | @d3b = ((@d3c $8,400 back))
--- @fo
# Then it goes __@e0* forward 5 years__
timeline 2021..2026 pad=130 w=230
- @y0 2021 2021 ;; The loss
- @y1 2022 2022 ;; 1
- @y2 2023 2023 ;; 2
- @y3 2024 2024 ;; 3
- @y4 2025 2025 ;; 4
- @y5 2026 __@y5b=yellow* 2026__ ;; 5, the last
list plain
- @y6 In those years, it counts as __@y6b* a short-term loss__
- @y7 It still works against __@y7b* any capital gain__
--- @wh
# There is __@v0 $120,000__ of it left
eq @v1 $160,000 | @v2 - $40,000 | @v3 = ((@v3b $120,000))
table A capital gain by December 31? | What the loss saves
- @v4 Yes, $120,000 or more | @v5 ((@v5b $25,200))
- @v6 No | @v7 __@v7b=yellow* Nothing, ever__
```

Now for the other loss, the one with a deadline. It's [c0] a capital loss. [c1] In 2021, Koala sold some stock and lost [c1b] $160,000. [c2] That works only against [c2b] capital gains. [c3] A person can also use $3,000 a year against other income. [c4] A corporation [c4b] can't. [ba] First, the loss goes [d0] back three years, [d1] starting with the oldest. [d4] Koala lost [d4b] $160,000 in 2021. [d2] And it had [d2b] a $40,000 gain in 2019, so it got that year's tax back. [d3] At 21%, [d3b] that's [d3c] $8,400. [fo] Then the loss goes [e0] forward, for five years. [y0] Count them, starting after the loss. [y1] 2022, [y2] 2023, [y3] 2024, [y4] 2025, [y5] and [y5b] 2026 is the fifth. [y6] In all of those years, it counts as [y6b] a short-term loss, even if it was long-term in 2021. [y7] It still works against [y7b] any capital gain. [wh] So how much is left? [v1] It was $160,000. [v2] $40,000 went back to 2019. [v3] There were no gains after that, so [v3b] [v0] $120,000 is still sitting there. [v4] If Koala has enough gain by December 31, [v5] at 21%, the loss saves [v5b] $25,200. [v6] If it doesn't, [v7] the loss saves [v7b] nothing, ever.

## Go find a gain (gain)

```screen
# The company has __@g0 a gain on paper__
[left 62]
doc Koala Inc.'s brokerage account ;; December 2026
- @pc Polar Inc. stock, what it cost | __@pc1 $80,000__
- @pw What it is worth today | __@pw1 $200,000__
- (hl@pg1) @pg Gain, if it is sold | $120,000
text @le Leo wants to __@le1=yellow* keep it for years__
[right]
image shares 1:1 w=380
--- @idea
# Sell it, and __@i0 buy it back the next day__
[left 38]
image sell-and-buy-back-gain 1:1 w=480
[right]
list plain
- @s1 December 15: __@s1b sell__ it for $200,000
- @s2 December 16: __@s2b buy__ it back for $200,000
- @s3 The company __@s3b* still owns the stock__
- @s4 And it has __@s4b* a $120,000 gain in 2026__
--- @tab
# The old loss __@o0 covers the whole gain__
table Koala Inc. in 2026 | Keep it | Sell and buy back
- @o1 Gain | $0 | @o1b __@o1c $120,000__
- @o2 Old capital loss | 0 | @o2b __@o2c (120,000)__
- @o3 (double) Taxed | $0 | @o3b ((@o3c $0))
--- @ws
# The __@w0 wash sale rule__ stops only losses
buckets h=200
- @w1 ![share-price] Sell at a gain, and buy it back
  - @w2 __@w2b* The gain counts__ right away
- @w3 ![share-drop] Sell at a loss, and buy it back
  - @w4 Within 30 days: __@w4b=yellow* no loss now__
  - @w5 It goes into the new basis
  - @w6 So wait __@w6b* more than 30 days__
--- @bs
# And the new shares have __@b0 a higher basis__
table If it sells later, for $200,000 | Keep it | Sell and buy back
- @b1 Basis | @b2 __@b2b $80,000__ | @b1 __@b1b* $200,000__
- @b3 Gain | @b3b 120,000 | @b4 0
- @b3 (double) Tax at 21% | @b3b ((@b3c=black $25,200)) | @b4 ((@b4b $0))
```

So Mira goes looking for a gain, and she finds one, [g0] on paper. [pc] Koala owns some stock in Polar that cost [pc1] $80,000, [pw] and today, it's worth [pw1] $200,000. [pg] If it's sold, [pg1] that's a gain of $120,000. [le] But Leo, who runs the company, wants to [le1] keep that stock for years. [idea] So here's her idea. [s1] On December 15, [s1b] sell it. [s2] On December 16, [s2b] [i0] buy it right back. [s3] Koala [s3b] still owns the stock, [s4] and now it has [s4b] a $120,000 gain in 2026. [tab] So what happens on the tax return? [o1] If Koala had kept the stock, there'd be nothing to report. Now there's [o1b] a gain [o1c] of $120,000. [o2] Then it takes off [o2b] the old loss, and that [o2c] [o0] covers all of it. [o3] [o3b] So [o3c] nothing is taxed, and the loss is used up, two weeks before it was going to end. [ws] You may be thinking of [w0] the wash sale rule. But that rule only stops losses. [w1] If you sell at a gain, and buy it back, [w2] [w2b] the gain counts right away. [w3] If you sell at a loss, it's different. [w4] Buy the same stock within 30 days, before or after, and there's [w4b] no loss now. [w5] It goes into the basis of the new shares. [w6] So to use a loss this year, wait [w6b] more than 30 days to buy it back. [bs] Now look at [b0] the basis. [b1] It's [b1b] $200,000, because that's what Koala just paid. [b2] If it had kept the old shares, it would still be [b2b] $80,000. [b3] Then a later sale for $200,000 [b3b] would cost [b3c] $25,200 of tax. [b4] Now it costs [b4b] nothing.

## What else would work? (else)

```screen
# What else can __@k0 use up a capital loss__?
cards h=200
- @a ![shares] A gain on stock ;; @a1 __@a1b* Yes__
- @b ![empty-lot] A gain on business land ;; @b1 __@b1b* Yes, but look back__
- @c ![tagged-tents] Profit from sales ;; @c1 __@c1b=yellow* No__
--- @lo
# For business land, __@l0 look back 5 years__
stack @l1 max=50000 A $50,000 gain on land, under Section 1231
- @l2 gray 10000 __@l2b=yellow* $10,000__ ;; Ordinary income
- @l3 green 40000 __@l3b* $40,000__ ;; Capital gain
text @l4 It had deducted __@l4b $10,000 of losses__ on such property
--- @nt
# What if the buyer __@n0 pays over several years__?
[left 38]
image land-deal 1:1 w=460
[right]
big @n1 The gain usually comes in __@n1b with each payment__
list plain
- @n2 For this loss, that is __@n2b=yellow* too late__
- @n3 So __@n3b* elect out__, and count // the whole gain in 2026
```

[k0] What else can use up a capital loss? [a] A gain on stock works, [a1] [a1b] as you saw. [b] Koala could also sell some land that it uses in the business. [b1] A net gain on that kind of property can be a capital gain, but [b1b] look back first. [c] And the profit from selling tents? [c1] [c1b] No. It doesn't help, no matter how much there is. [lo] About that land. [l1] Say that there's a $50,000 gain on it. Property like that comes under Section 1231, and you [l0] look back five years. [l4] Say that Koala had deducted [l4b] $10,000 of losses on property like that. [l2] Then the first [l2b] $10,000 of the gain is ordinary income, and the old loss can't touch it. [l3] Only the other [l3b] $40,000 counts as a capital gain. [nt] And what if the buyer [n0] pays over several years? [n1] Then the gain usually comes in [n1b] with each payment. [n2] For a loss that ends in two weeks, that's [n2b] too late. [n3] So Koala would [n3b] elect out of that method, and count the whole gain in 2026.

## The two side by side (recap)

```screen
# One loss can wait, and one can't
recap
- @r1 :receipt-text: What a loss is worth | @r1b What it erases, __@r1c* times the tax rate__
- @r2 :factory: The business loss | @r2b Up to __@r2c* 80% of income__, and no end date
- @r3 :trending-up: The rate goes up | @r3b __@r3c* Income now__, deductions later
- @r4 :calendar-x: The capital loss | @r4b __@r4c* Back 3, then forward 5__
- @r5 :search: Its last year | @r5b __@r5c* Find a capital gain__ in time
- @r6 :repeat: Sell, and buy back | @r6b Fine __@r6c* for a gain__, not for a loss
```

Here they are on one screen. [r1] Any old loss is worth [r1b] what it erases, [r1c] times the tax rate. [r2] The business loss [r2b] erases up to [r2c] 80% of a year's income, and it never runs out. [r3] So think about the rate. If it's going up, [r3b] you want [r3c] income now, and deductions later. [r4] The capital loss goes [r4b] [r4c] back three years, and then forward five. [r5] In its last year, [r5b] [r5c] find a capital gain. [r6] And you can sell stock and buy it right back [r6b] [r6c] for a gain, but not for a loss.

## Where to go next (outro)

[links] So when you find an old loss in the file, write two things next to it: what it's worth, and the last day that you can use it. [next] In the next video, a company wants to move a team to another state. We'll find out what that does to its state taxes, and what its customers' addresses have to do with it.
