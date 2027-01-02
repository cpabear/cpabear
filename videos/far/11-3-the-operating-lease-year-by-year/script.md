---
number: 11.3
title: The operating lease, // year by year
subtitle: One flat cost, whatever the rent does
bear: bicycle
voice: Wren
spoken: shine
links: Lease Accounting: the chapter, practice questions, and simulations
---

## The cost that stays flat (hook)

```screen
# An operating lease has __@h1 one flat cost__
[left 38]
image office 1:1 w=480
[right]
big @h2 The same amount __@h2b every year__
list plain
- @h3 Even when __@h3b the rent goes up__
- @h4 Even when a year is __@h4b rent-free__
--- @k0
# Knicks and Rangers rent __@k1 goes up 3% every year__
logo new-york-knicks
[left 38]
image stadium-seats 1:1 w=500
[right]
big @k2 Home games at Madison Square Garden
list plain
- @k3 A lease __@k3b through June 30, 2055__
- @k1 The rent: 3% more every year
--- @m0
# Combined Knicks and Rangers cost __@m1 did not move__
logo new-york-knicks
[left 56]
columns h=400
- (legend) green Lease cost, in millions of dollars
- @m2 Fiscal // 2024 | ((@m2+0.6 67.6))
- @m3 Fiscal // 2025 | ((@m3+0.6 67.6))
- @m4 Fiscal // 2026 | ((@m4+0.6 67.6))
[right]
text @m5 All of the rent, // __@m6* spread over all of the years__
small @m2 From Madison Square Garden // Sports Corp.'s Form 10-K // for fiscal 2026
```

An operating lease puts [h1] one flat cost on the income statement. [h2] It's the same amount [h2b] every year, [h3] even when [h3b] the rent goes up, [h4] and even in a year with [h4b] no rent at all. [k0] Take the company that owned the Knicks and the Rangers. [k2] For their home games, it rented Madison Square Garden, [k3] under a lease [k3b] through June 2055. The rent [k1] goes up 3% every year. [m0] But the cost on its income statement [m1] didn't move. [m2] In fiscal 2024, it was $67.6 million. [m3] In 2025, it was $67.6 million again. [m4] And in 2026, the same. [m5] That's because the cost takes all of the rent, [m6] and spreads it evenly over all of the years. [title] In this video, we'll [flat] find that flat cost, [year1 plug] follow one truck through five years, [extra] and add what else goes in. Then we'll [rise] raise the rent, [sheet] read the statements, [impair] and see what happens when the asset loses its value.

## One truck, five years (flat)

```screen
# Panda Industries rents __@a1 truck 8__
[left 38]
image delivery-truck 1:1 w=500
[right]
big @a2 A five-year lease from Kodiak Corp.
list plain
- @a3 __@a3b $20,000__ at the end of each year
- @a4 At 6%, that is worth __@a4b $84,247 today__
- @a6 The liability and the asset // __@a6b* both start there__
--- @c0
# Why is it __@c1 an operating lease__?
stack max=100000 Truck 8 is worth $100,000
- @c2 gray 84247 $84,247 ;; The payments, in today's money: __@c2b 84%__
- (mark) @c3 90000 90%
text @c4 Panda Industries guarantees nothing, // so it meets __@c5* none of the five tests__
--- @b0
# Spread __@b1 the whole rent over the whole lease__
blocks 5 ;; Year 1 | Year 5
- @b2 green 5
eq @b3 $100,000 ÷ 5 years = | @b4 ((@b4+0.4 $20,000))
text @b5 The exam calls it __@b6* a straight-line cost__
text @b7 For truck 8, it is __@b8 the same as the rent__
```

Panda Industries makes bamboo chairs, and it rents [a1] truck 8 [a2] from Kodiak Corporation for five years. [a3] The rent is [a3b] $20,000 at the end of each year. [a4] At 6%, those payments are worth [a4b] $84,247 today. [a6] The lease liability and the right-of-use asset [a6b] both start there. [c0] Why is this [c1] an operating lease? [c2] The payments are worth [c2b] 84% of the truck, [c3] and the line is at 90%. It was a guarantee that took truck 7 over that line. [c4] For truck 8, Panda guarantees nothing. So the lease meets [c5] none of the five tests. [b0] Now find the cost. Take [b1] the whole rent, and spread it over the whole lease. [b3] That's $100,000, over [b2] five years, [b4] or $20,000 a year. [b5] The exam calls that [b6] a straight-line cost. [b7] For truck 8, it's [b8] the same as the rent, because the rent never changes.

## The first year, in two entries (year1)

```screen
# The liability still __@c1 grows like a loan__
[left 38]
image coins 1:1 w=460
[right]
table The liability in Year 1 | Amount
- @c2 At the start | $84,247
- @c3 Interest, at 6% | __@c3+0.4 5,055__
- @c4 The payment | (20,000)
- @c5 (total) At the end | ((@c5+0.5 $69,302))
--- @d0
# The first entry is __@d1 the cost__
journal December 31, Year 1
- @d2 Dr __@d2+0.2 Lease expense__ | 20,000
- @d3 Cr __@d3+0.2 Cash__ | 20,000
text @d4 The interest is __@d5* inside the $20,000__
--- @e0
# The second one takes __@e1 both balances down__
journal December 31, Year 1
- @e2 Dr __@e2+0.2 Lease liability__ | 14,945
- @e3 Cr __@e3+0.2 Right-of-use asset__ | 14,945
eq @e4 $20,000 - $5,055 = | @e5 ((@e5+0.4 $14,945))
```

Behind that one cost, the liability still [c1] grows like a loan. [c2] It starts Year 1 at $84,247. [c3] A year of interest at 6% adds $5,055. [c4] Then Panda pays $20,000, [c5] and it ends the year at $69,302. [d0] There are two entries for that. The first is [d1] the cost. [d2] Debit lease expense, because the truck was used for a year, [d3] and credit cash for the payment. There's no interest expense here. [d4] The interest is [d5] inside the $20,000. [e0] The second entry takes [e1] both balances down. [e2] Debit the lease liability, because Panda owes less, [e3] and credit the right-of-use asset, because a year of the truck is gone. [e4] How much? The payment was $20,000, and $5,055 of it was interest. [e5] So $14,945 comes off each one.

## The asset takes whatever is left (plug)

```screen
# The cost is fixed first, and __@f1 the rest follows__
stack max=20000 The $20,000 cost of Year 1
- @f2 gray 5055 $5,055 ;; Interest
- @f3 green 14945 $14,945 ;; Off the asset
text @f4 The asset takes __@f5* whatever the interest leaves__
--- @fx
# The mistake: __@fx1=yellow dividing the asset by five__
[left 38]
image calculator-tape 1:1 w=480
[right]
eq @fx2 $84,247 ÷ 5 = | @fx3 $16,849
text @fx4 That is for __@fx5* a finance lease__
text @fx6 Here, start with the cost: // __@fx7* $20,000 less the interest__
--- @g0
# One part shrinks, the other grows: __@g1* always $20,000__
columns h=430 $ stacked
- (legend) green Off the asset
- (legend) gray Interest
- @g2 Year 1 | 14945 | 5055
- @g3 Year 2 | 15842 | 4158
- @g3+0.6 Year 3 | 16792 | 3208
- @g3+1.2 Year 4 | 17800 | 2200
- @g4 Year 5 | 18868 | 1132
--- @s0
# After five years, __@s1 both balances are zero__
table tight At year-end | Interest | Off the asset | Cost | Liability and asset
- @s2 Year 1 | __@s2a $5,055__ | __@s2c $14,945__ | __@s2d $20,000__ | __@s2b $69,302__
- @s3 Year 2 | 4,158 | 15,842 | 20,000 | 53,460
- @s3+0.6 Year 3 | 3,208 | 16,792 | 20,000 | 36,668
- @s3+1.2 Year 4 | 2,200 | 17,800 | 20,000 | 18,868
- @s4 Year 5 | 1,132 | 18,868 | 20,000 | __@s5 0__
```

Look at the order of that. In an operating lease, you fix the cost first, and [f1] the rest follows. [f2] The cost is $20,000, and the interest takes $5,055 of it. [f3] The other $14,945 comes off the asset. [f4] So the asset takes [f5] whatever the interest leaves. [fx] A common mistake is [fx1] dividing the asset by five. [fx2] $84,247, over five years, [fx3] is $16,849 a year. [fx4] That's right for [fx5] a finance lease. [fx6] For an operating lease, always start with the cost, [fx7] and take away the interest. [g0] Here are all five years. [g2] In Year 1, the interest is at its highest. [g3] Then Panda owes less each year, so the interest shrinks, and more comes off the asset. [g4] By Year 5, almost all of it does. [g1] But the total is $20,000 every time. [s0] Here's the same thing as a schedule. [s2] In Year 1, [s2a] $5,055 of interest [s2c] and $14,945 off the asset [s2d] make $20,000, and both balances end at [s2b] $69,302. [s3] They go down together, since the rent is level, [s4] and at the end of Year 5, [s5] nothing is left, so [s1] both are zero.

## What else goes in the cost? (extra)

```screen
# A broker's fee __@i1 is spread, too__
[left 38]
image contract 1:1 w=480
[right]
big @i2 $5,000 to get the lease
eq @i3 ($100,000 + $5,000) ÷ 5 = | @i4 ((@i4+0.4 $21,000))
text @i5 A lease incentive __@i6 comes off the same way__
--- @t0
# The rest of the fee __@t1 waits in the asset__
table After Year 1 | Liability | Asset
- @t2 Payments still to come | $69,302 | $69,302
- @t3 The fee, less the first $1,000 | | __@t3+0.5 4,000__
- @t4 (total) Total | $69,302 | ((@t4+0.6 $73,302))
--- @n0
# Rent by the mile __@n1 is added as it comes__
[left 38]
image logbook 1:1 w=480
[right]
big @n2 10 cents for every mile
eq @n3 12,000 miles × $0.10 = | @n4 ((@n4+0.4 $1,200))
--- @o0
# The cost is __@o1=yellow* not the cash you paid__
table Truck 8 in Year 1 | The cost | The cash
- @o2 Rent | $20,000 | @o5 $20,000
- @o3 The broker | 1,000 | @o6 5,000
- @o4 Miles | 1,200 | @o6+0.6 1,200
- @o7 (total) Total | ((@o7+0.5 $22,200)) | @o8 ((@o8+0.4=black $26,200))
```

Rent isn't always the whole cost. Say that Panda paid a broker [i2] $5,000 to get the lease. That fee [i1] is spread, too. [i3] Add it to the rent, divide by five, [i4] and the cost is $21,000 a year. [i5] A lease incentive from Kodiak would [i6] come off the same way. [t0] And until it's used up, the rest of the fee [t1] waits in the asset. [t2] After Year 1, the liability is still $69,302. [t3] The asset has $4,000 more, the part of the fee that isn't an expense yet. [t4] So it's $73,302. [n0] Now say that Panda also pays rent [n1] by the mile, [n2] at 10 cents each. That was never in the liability, so it's added as it comes. [n3] In Year 1, truck 8 goes 12,000 miles, [n4] and that's $1,200. [o0] So what's the cost for Year 1? [o2] $20,000 of rent, [o3] $1,000 of the broker's fee, [o4] and $1,200 for the miles. [o7] That's $22,200. It's [o1] not the cash that went out. [o5] That was $20,000 of rent, [o6] plus the whole fee and the miles, [o8] or $26,200.

## When the rent goes up (rise)

```screen
# Truck 9 costs __@p1 more to rent each year__
[left 38]
image truck-steps 1:1 w=500
[right]
big @p2 From $10,000 in Year 1 // __@p3 to $30,000 in Year 5__
list plain
- @p4 In all, it is __@p4b* still $100,000__
--- @s0
# The rent climbs, and __@s1* the cost stays flat__
chart h=500 x=0.7..5 y=0..40000:10000 $ xt="1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- @s2 line dark 1,10000 5,30000 at=3.6,35500 to=4.5 dur=1.5 ;; Rent paid
- @s3 line green 1,20000 5,20000 at=4.1,9000 to=4.4 dur=1.5 ;; Cost
- @s4! ring 1,20000
- @s5! ring 3,20000
--- @q0
# In Year 1, the cost __@q1 is more than the rent__
table Truck 9 in Year 1 | Liability | Asset
- @q2 At the start | $81,796 | @q2+0.4 $81,796
- @q3 Interest, at 6% | 4,908 |
- @q4 The payment | (10,000) |
- @q5 $20,000 less the interest | | (15,092)
- @q6 (total) At the end | $76,704 | @q7 ((@q7+0.4 $66,704))
--- @r0
# The gap between them is __@r1* accrued rent__
chart h=500 x=0..5 y=0..90000:30000 $ xt="0 Start, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5"
- @r2 line dark 0,81796 1,76704 2,66306 3,50285 4,28302 5,0 at=3.5,72000 ;; Lease liability
- @r3 line green 0,81796 1,66704 2,51306 3,35285 4,18302 5,0 at=0.9,30000 ;; Right-of-use asset
- @r4! arrow 1.5,90000 1,73500 ;; $10,000 apart
- @r5! ring 5,0
--- @u0
# Rent that goes down __@u1 does the opposite__
buckets h=200
- @u2 ![coins] The rent goes up
  - @u3 The cost runs ahead: __@u3b accrued rent__
  - @u4 The asset is __@u4b* below__ the liability
- @u5 ![coins-down] The rent goes down
  - @u6 The cash runs ahead: __@u6b prepaid rent__
  - @u7 The asset is __@u7b* above__ the liability
--- @w10
# So you can find the asset __@w11 from the liability__
[left 38]
image one-van 1:1 w=500
[right]
big @w12 A van: $30,000 paid in Year 1, // at a cost of $20,000 a year
table At the end of Year 1 | Amount
- @w13 Lease liability | $61,900
- @w14 Prepaid rent | __@w14+0.4 10,000__
- @w15 (total) Right-of-use asset | ((@w15+0.5 $71,900))
```

Now meet truck 9. Its rent [p1] goes up each year, [p2] from $10,000 in Year 1 [p3] to $30,000 in Year 5. [p4] In all, it's [p4b] still $100,000. [s0] So the rent [s2] climbs, [s3] and the cost [s1] stays flat, at $20,000 a year. [s4] At first, that's more than the rent. [s5] In Year 3, the two are equal, and after that, the cost is less. [q0] Take Year 1, when the cost [q1] is more than the rent. [q2] Both balances start at $81,796. [q3] On the liability, interest adds $4,908, [q4] and Panda pays only $10,000. [q5] The asset loses $20,000 less the interest. [q6] So the liability ends at $76,704, [q7] and the asset at $66,704. [r0] The gap is $10,000, and it's called [r1] accrued rent: a cost that Panda has recorded, and hasn't paid yet. [r2] Here's the liability over five years, [r3] and here's the asset below it. [r4] After Year 1, they're $10,000 apart. At the end, [r5] they meet at zero. [u0] If the rent goes down, it's [u1] the opposite. [u2] When it goes up, [u3] the cost runs ahead of the cash, so there's [u3b] accrued rent, [u4] and the asset is [u4b] below the liability. [u5] When it goes down, [u6] the cash runs ahead, so there's [u6b] prepaid rent, [u7] and the asset is [u7b] above. [w10] That gives you a shortcut on the exam: find the asset [w11] from the liability. [w12] Say the rent on a van starts at $30,000, and the cost is $20,000 a year. [w13] After Year 1, Panda still owes $61,900. [w14] It's paid $10,000 ahead of the cost. [w15] So the asset is $71,900.

## Where it all lands (sheet)

```screen
# One lease, __@v1 three statements__
statement Panda Industries ;; Truck 8 in its statements | Year 1
- (label) Balance sheet, December 31
- @v2 > __@v2+0.3 Operating lease right-of-use asset__ | $69,302
- @v3 > __@v3+0.3 Operating lease liability__ | $69,302
- (label) Income statement
- @v4 > __@v4+0.3 Lease expense__ | $20,000
- (label) Statement of cash flows
- @v5 > __@v5+0.3 Operating activities: cash paid__ | $(20,000)
--- @w0
# Three things that __@w1=yellow are not there__
list ticks
- (x@w2) @w2 Interest expense ;; It is inside the lease expense
- (x@w3) @w3 Amortization expense ;; So is that
- (x@w4) @w4 A financing cash flow ;; All of the rent is in operating activities
--- @y0
# Two costs? __@y1=yellow That is a finance lease__
table The cost of truck 8 in Year 1 | Right?
- @y2 $20,000 of lease expense | __@y2+0.8 Yes__
- @y3 $5,055 of interest, // and $14,945 of amortization | __@y3+2=yellow No__
text @y4 One time, it really has two parts: // __@y5* after a write-down__
```

So where does truck 8 land at the end of Year 1? Leave out the broker and the miles. It's on [v1] all three statements. [v2] The asset [v3] and the liability are on the balance sheet, at $69,302. [v4] The income statement has one line, $20,000 of lease expense. [v5] And the statement of cash flows shows all $20,000 in operating activities. [w0] Now notice three things that [w1] aren't there. [w2] There's no interest expense, because it's inside the lease expense. [w3] There's no amortization expense, for the same reason. [w4] And nothing is in financing activities, because all of the rent is in operating. [y0] So if you ever split this cost in two, stop. [y1] Those are the rules for a finance lease. [y2] Truck 8 has $20,000 of lease expense, [y3] and not two smaller costs. [y4] There's one time when the cost really is made of two parts, [y5] after a write-down, and that's next.

## When the asset loses its value (impair)

```screen
# In 2020, Dropbox __@x1 needed less office space__
logo dropbox
[left 38]
image home-office 1:1 w=500
[right]
big @x2 Working from home became the main way
list plain
- @x3 It planned to rent out // __@x3b part of its offices__
- @x4 So its lease assets __@x4b* were worth less__
--- @y0
# It wrote down __@y1 $398 million__
logo dropbox
stack max=398 What the write-down was for
- @y2 green 216 $216 million ;; Right-of-use assets
- @y3 gray 182 $182 million ;; Other lease assets, such as furniture
text @y4 It still owed __@y5* $848 million__ on its operating leases
small @y1 Rounded, from Dropbox's Form 10-K for 2020
--- @e10
# Truck 8 __@e11 mostly stands still now__
[left 38]
image idle-truck 1:1 w=500
[right]
big @e12 At the end of Year 2
list plain
- @e13 On the books: $53,460
- @e14 The cash it will still bring in: __@e14b=yellow $40,000__
- @e15 Its fair value: __@e15b* $30,000__
--- @z0
# A write-down __@z1* leaves the liability alone__
table Truck 8 at the end of Year 2 | Asset | Liability
- @z2 Before | $53,460 | $53,460
- @z3 Impairment loss | ((@z3+0.5 (23,460))) | @z4 __@z4+0.2 0__
- @z5 (total) After | $30,000 | $53,460
--- @j0
# The loss is __@j1 recorded at once__
journal December 31, Year 2
- @j2 Dr __@j2+0.2 Impairment loss__ | 23,460
- @j3 Cr __@j3+0.2 Right-of-use asset__ | 23,460
text @j4 The asset is now at __@j5 its fair value, $30,000__
--- @l0
# From then on, __@l1=yellow* the cost is not flat__
columns h=400 $
- (legend) green Lease expense, apart from the loss
- @l2 Year 1 | 20000
- @l2+0.4 Year 2 | 20000
- @l5 Year 3 | ((@l5+0.4 13208))
- @l6 Year 4 | 12200
- @l6+0.5 Year 5 | 11132
eq @l3 $30,000 ÷ 3 years | @l4 + $3,208 of interest | @l5 = $13,208
```

A right-of-use asset can lose its value, like any other long-lived asset. Late in 2020, Dropbox [x1] needed less office space, [x2] because working from home became the main way to work there. [x3] It planned to rent out [x3b] part of its offices, [x4] and its lease assets [x4b] were worth less. [y0] So it wrote down [y1] $398 million. [y2] $216 million of that was right-of-use assets, [y3] and the rest was things like furniture in those offices. [y4] But at the end of the year, it still owed [y5] $848 million on its operating leases. [e10] Now say Panda loses some big customers, and truck 8 [e11] mostly stands still. [e12] At the end of Year 2, [e13] the asset is on the books at $53,460. [e14] But the truck will only bring in [e14b] $40,000 more, before any discounting. That's less, so the asset is impaired. [e15] Then it goes down to its fair value, [e15b] $30,000. [z0] And the write-down [z1] leaves the liability alone. [z2] Before it, both balances were $53,460. [z3] The loss takes $23,460 off the asset, [z4] and nothing off the liability, [z5] since the rent is still owed. [j0] The loss is [j1] recorded at once. [j2] Debit an impairment loss, because Panda won't get that value back. [j3] Credit the asset for the same $23,460. [j4] It's now at [j5] its fair value. [l0] And from then on, the cost [l1] isn't flat. [l2] It was $20,000 a year. [l3] In Year 3, it's the $30,000 over the three years left, [l4] plus $3,208 of interest on the liability. [l5] That's $13,208, still in one line. [l6] It falls each year, as the interest does.

## The whole thing on one screen (recap)

```screen
# Five years of an operating lease
recap
- @r1 :equal: The cost | @r1b All of the rent, __@z1r* spread evenly__
- @r2 :trending-down: The liability | @r2b Plus interest, __@z2r* less the payment__
- @r3 :truck: The asset | @r3b Loses the cost, __@z3r* less the interest__
- @r4 :gauge: Rent by the mile | @r4b __@z4r* Added as it comes__
- @r5 :trending-up: Rent that goes up | @r5b __@z5r* Accrued rent__, and a lower asset
- @r6 :triangle-alert: Impairment | @r6b The asset only, __@z6r* and the cost is not flat__
```

Here's the whole thing. [r1] The cost is [r1b] all of the rent, [z1r] spread evenly over the lease. [r2] The liability [r2b] grows with interest, [z2r] and each payment takes it down. [r3] The asset [r3b] goes down by the cost, [z3r] less the interest. [r4] Rent by the mile [r4b] is [z4r] added as it comes. [r5] When rent goes up over time, [r5b] there's [z5r] accrued rent, and the asset is lower than the liability. [r6] And an impairment [r6b] hits the asset only. After that, [z6r] the cost isn't flat.

## Where to go next (outro)

[links] So the next time a landlord offers you a low first year, remember that an operating lease would record the same cost in every one of them. [next] In the next video, we'll take truck 7, which has the same rent but is a finance lease, and put the two side by side.
