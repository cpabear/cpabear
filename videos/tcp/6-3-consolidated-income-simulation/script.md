---
number: 6.3
title: Consolidated taxable income, // step by step
subtitle: Three companies, and one tax of $177,030
bear: laptop
voice: Tegan
spoken: shine
links: Intercompany Transactions in Consolidated Returns: the chapter, its practice questions, and a simulation
---

## One number for three companies (hook)

```screen
# Three companies pay tax on __@a0* one number__
[left 38]
image one-return-many-companies 1:1 w=480
[right]
big @a1 They file __@a1b one tax return__
list plain
- @a2 So they need one income, // for __@a2b the whole group__
- @a3 It is __@a3b* consolidated taxable income__
--- @how
# We'll get there in __@h0 three steps__
list numbers
- @h1 __@h1b* Add__ up what each company earned
- @h2 __@h2b* Fix__ the sales between them
- @h3 __@h3b* Finish__ with what the group figures once
```

Say that three companies file one tax return. [a1] They don't each work out a tax. [a1b] There's one return, [a0] so they need one number to pay tax on. [a2] It's the income of [a2b] the whole group, [a3] and it's called [a3b] consolidated taxable income. It's a long calculation, but none of the steps is hard. [how] There are [h0] three of them. [h1] You [h1b] add up what each company earned. [h2] You [h2b] fix the sales between them. [h3] And then you [h3b] finish with a few things that the group only figures once. [title] In this video, we'll do a whole year, one step at a time. [who] We'll see who's on the return, and [add] add up their income. Then there's [canoes] a shipment of canoes, [truck] an old truck, and [pay] some interest and a dividend. After that, [land] we'll sell a lot, [gifts] take the gifts to charity, and [total] work out the tax. And we'll check [waits] what's still waiting for another year.

## Who is on the return (who)

```screen
# Grizzly Inc. owns __@b0 part of three companies__
cards h=210
- @b1 ![canoe-machine] Grizzly Inc. ;; Makes canoes. // The parent
- @b2 ![canoe-shop] Cub Shops Inc. ;; Sells canoes
- @b3 ![delivery-truck] Den Delivery Inc. ;; Moves canoes
- @b4 ![kayak-shop] Salmon Paddles Inc. ;; Makes paddles
--- @cut
# A member has to be __@c0* at least 80%__ owned
table What Grizzly Inc. owns | Share | On the return?
- @c1 Cub Shops Inc. | @c1a 90% | @c1b __@c1b+0.2* Yes__
- @c2 Den Delivery Inc. | @c2a 100% | @c2b __@c2b+0.2* Yes__
- @c3 Salmon Paddles Inc. | @c3a 60% | @c3b __@c3b+0.2=yellow* No__
text @c4 A member brings __@c4b all of its income__, not just 90% of it
```

[b1] Grizzly Inc. makes canoes, and it's the parent. It has [b0] shares in three other companies. [b2] Cub Shops sells the canoes. [b3] Den Delivery moves them around. [b4] And Salmon Paddles makes the paddles. Who's on the return? [cut] [c0] A member has to be at least 80% owned. [c1] [c1a] Grizzly owns 90% of the shops, [c1b] so they're in. [c2] [c2a] It owns all of the delivery company, [c2b] so that's in, too. [c3] [c3a] But it only owns 60% of the paddle company. That's enough to control it, [c3b] but it isn't enough for the return. So the paddle company is an outsider. [c4] And remember that a member brings [c4b] all of its income. The shops don't bring 90% of it. They bring everything.

## Add up what they earned (add)

```screen
# Start with each company's __@d0 own income__
table 2026 | Ordinary income
- @d1 Grizzly Inc. | @d1b $720,000
- @d2 Cub Shops Inc. | @d2b 260,000
- @d3 Den Delivery Inc. | @d3b __@d3b+0.2=yellow (110,000)__
- (total) @d4 Together | ((@d4+0.3 $870,000))
--- @help
# One company's loss __@e0* helps right away__
[left 38]
image loss-helps-profit 1:1 w=460
[right]
big @e1 Den Delivery Inc. lost $110,000
list plain
- @e2 By itself, it would have to // __@e2b save that loss for later__
- @e3 In the group, it comes off // __@e3b* the others' income now__
--- @set
# Three things are __@f0* set aside for now__
[left 38]
image sorting 1:1 w=440
[right]
list numbers
- @f1 Capital gains and losses
- @f2 Gifts to charity
- @f3 Dividends
text @f4 The group figures each of them __@f4b* once, together__
```

Step one. [d0] Write down what each company earned by itself. [d1] [d1b] Grizzly made $720,000. [d2] [d2b] The shops made $260,000. [d3] The delivery company had a bad year, [d3b] and it lost $110,000. [d4] Add them up, and you get $870,000. [help] Look at what just happened to that loss. [e1] If the delivery company filed by itself, [e2] it'd have to [e2b] save the loss for a better year. [e3] Here, it comes off [e3b] the others' income now. [e0] That's the biggest reason to file together. [set] There are three things that we didn't count yet. [f1] One is capital gains and losses. [f2] Another is gifts to charity. [f3] And the last is dividends. [f0] You set them aside, [f4] because the group figures each of them [f4b] once, for everybody together.

## The canoes (canoes)

```screen
# Grizzly Inc. sells canoes __@g0 to the shops__
[left 38]
image canoe-rack 1:1 w=460
[right]
table Sales to Cub Shops Inc. | Amount
- @g1 What the shops paid | $250,000
- @g2 What the canoes cost | (175,000)
- (total) @g3 Grizzly Inc.'s profit | ((@g3+0.3=black $75,000))
text @g4 It counts when __@g4b* a customer buys__ the canoe
--- @sold
# The shops still have __@i0=yellow* one in five__
stack max=75 Grizzly Inc.'s $75,000 profit
- @i1 green 60 __@i3b $60,000__ ;; 80%: sold to customers, // so it counts this year
- @i2 (hatch) 15 __@i4b* $15,000__ ;; 20%: still on the rack, // so it waits
eq @i3 $75,000 × 80% | @i3c = $60,000
eq @i4 $75,000 × 20% | @i4c = $15,000
--- @run1
# So __@j0 take out the part__ that waits
table Step two: the sales between members | Amount
- @j1 What they earned | $870,000
- @j2 Profit on the canoes that are left | __@j2b* (15,000)__
- (total) @j3 So far | ((@j3+0.3 $855,000))
```

Step two is the sales between members. During the year, Grizzly sold canoes [g0] to the shops. [g1] The shops paid $250,000, [g2] and the canoes had cost $175,000, [g3] so Grizzly made $75,000. But the shops are in the same group. [g4] So a sale to them only counts [g4b] when the canoe goes to a customer. [sold] On the last day of the year, [i1] the shops had sold 80% of them, [i2] [i0] and 20% were still on the rack. [i3] So 80% of the profit counts, [i3c] [i3b] and that's $60,000. [i4] The other 20% [i4c] [i4b] is $15,000, and it has to wait. [run1] Now be careful. The whole profit is already inside Grizzly's income. [j1] So you start with the $870,000, [j0] and you take out [j2] [j2b] the $15,000 that waits. [j3] That leaves $855,000.

## The old truck (truck)

```screen
# Grizzly Inc. also sold them __@k0 a truck__
[left 38]
image truck-key 1:1 w=460
[right]
table Sold to Den Delivery Inc. // on January 1 | Amount
- @k1 Price | $86,000
- @k2 Grizzly Inc.'s basis | (36,000)
- (total) @k3 Gain | ((@k3+0.3=black $50,000))
text @k4 The truck will be __@k4b* used up__, // and never resold
--- @dep
# The gain follows __@l0* the extra depreciation__
table What Den Delivery Inc. depreciates | Years | Each year
- @l1 The old basis: $36,000 | @l1b 4 | @l1c $9,000
- @l2 The extra that it paid: $50,000 | @l2b 5 | @l2c ((@l2c+0.2* $10,000))
stack @l3! max=50 Grizzly Inc.'s $50,000 gain
- @l3 green 10 __@l3b $10,000__ ;; Counts now
- @l4 (hatch) 40 __@l4b* $40,000__ ;; Waits
--- @run2
# __@m0 The same fix__ as the canoes
table Step two: the sales between members | Amount
- @m1 After the canoes | $855,000
- @m2 Gain on the truck that waits | __@m2b* (40,000)__
- (total) @m3 So far | ((@m3+0.3 $815,000))
```

On January 1, Grizzly also sold [k0] a used truck to the delivery company. [k1] The price was $86,000. [k2] Grizzly's basis was $36,000, [k3] so it had a $50,000 gain, and that's inside its income, too. [k4] Nobody is going to resell this truck. The delivery company will just [k4b] use it up. So how does the gain come in? [dep] It comes in [l0] as fast as the extra depreciation. [l1] Part of the cost is Grizzly's old basis, and it had 4 years left. [l1b] [l1c] That's $9,000 a year. [l2] The rest is the extra that the delivery company paid. [l2b] It's treated as a new truck, over 5 years, [l2c] so that's $10,000 a year. [l3] So Grizzly counts [l3b] $10,000 of its gain this year, [l4] and the other [l4b] $40,000 waits. [run2] [m0] The fix is the same as before. The whole gain is already in there, [m1] so you start with the $855,000, [m2] [m2b] take out $40,000, [m3] and you're at $815,000.

## The interest and the dividend (pay)

```screen
# The interest __@n0* needs no fix__
table A loan to Cub Shops Inc. | Amount
- @n1 Grizzly Inc. counts interest income | $15,000
- @n2 Cub Shops Inc. deducts it | (15,000)
- (total) @n3 What it does to the total | ((@n3+0.3 $0))
--- @div
# The dividend __@o0* is left out__
[left 38]
image pocket-to-pocket 1:1 w=460
[right]
big @o1 Cub Shops Inc. paid Grizzly Inc. // __@o1b=black a $45,000 dividend__
list plain
- @o2 The money stayed // __@o2b inside the group__
- @o3 So it __@o3b* never goes back in__
```

Two more payments went on inside the group. The shops borrowed some money from Grizzly. [n1] They paid $15,000 of interest, and Grizzly counted it as income. [n2] The shops deducted the same $15,000. [n3] So both sides are already in the total, and they cancel. [n0] You don't need to fix anything. [div] The shops also paid Grizzly [o1] [o1b] a $45,000 dividend. Remember that we set dividends aside. [o2] This one came from a member, and the money stayed [o2b] inside the group. [o0] [o3] So you leave it out, and it [o3b] never goes back in. The total doesn't change.

## The lot, and some stock (land)

```screen
# A gain from 2024 is __@p0 still waiting__
timeline 0..12 pad=150
- @p1 1.5 w=440 2024 ;; Den Delivery Inc. sells // a lot to Grizzly Inc.
- @p2 span gray 1.5..10.5 A $40,000 gain waits
- @p3 10.5 w=440 2026 ;; Grizzly Inc. sells it // to an outsider
text @p4 Now it's __@p4b* outside the group__, so both gains count
--- @two
# Now the lot has __@q0* two gains__
[left 24]
image empty-lot 1:1 w=330
[right]
table The lot | Sold for | Paid | Gain
- @q1 Den Delivery Inc. | $120,000 | $80,000 | @q1b __@q1b+0.2=black $40,000__
- @q2 Grizzly Inc. | 150,000 | 120,000 | @q2b __@q2b+0.2=black 30,000__
- (total) @q3 Together | | | ((@q3+0.3 $70,000))
--- @cap
# The shops' loss __@r0* comes off those gains__
table Step three: capital gains | Amount
- @r1 The lot | $70,000
- @r2 Stock that Cub Shops Inc. sold | @r2b (25,000)
- (total) @r3 Net capital gain | ((@r3+0.2=black $45,000))
- @r4 After the sales between members | 815,000
- (total) @r5 So far | ((@r5+0.3 $860,000))
```

Now step three, and the things that we set aside. Start with capital gains. Something is [p0] still waiting from an older return. [p1] In 2024, the delivery company sold an empty lot to Grizzly. [p2] It had a $40,000 gain, and that gain has been waiting ever since. [p3] This year, Grizzly finally sells the lot to an outsider. [p4] So it's gone [p4b] outside the group. [two] And now [q0] there are two gains. [q1] The delivery company paid $80,000 for the lot, and sold it for $120,000. [q1b] That's the $40,000, and it counts now. [q2] Grizzly sold it for $150,000, [q2b] so it has $30,000 of its own. [q3] Together, that's $70,000. [cap] [r1] They held the lot as an investment, so that's $70,000 of capital gain. [r2] The shops sold some stock this year, too, [r2b] and they lost $25,000 on it. By themselves, they'd have no gain to use that loss against. [r0] In a group, it comes off the gain on the lot. [r3] That leaves $45,000. [r4] Add it to the $815,000, [r5] and you're at $860,000.

## The gifts (gifts)

```screen
# First, one __@s0 dividend from outside__
table Step three: income from outside | Amount
- @s1 So far | $860,000
- @s2 Dividend from Salmon Paddles Inc. | __@s2b* 40,000__
- (total) @s3 Income before the gifts | ((@s3+0.3 $900,000))
--- @give
# The three of them gave __@t0 $40,000__
[left 38]
image charity-soup-table 1:1 w=450
[right]
table Gifts to charity | Amount
- @t1 Grizzly Inc. | $20,000
- @t2 Cub Shops Inc. | 15,000
- @t3 Den Delivery Inc. | 5,000
- (total) @t4 Together | $40,000
--- @floor
# The gifts have __@u0* a floor and a cap__
table Measured on $900,000, in 2026 | Limit
- @u1 The floor: the first 1% | @u1b $9,000
- @u2 The cap: 10% | @u2b $90,000
stack @u3! max=40 The group's gifts: $40,000
- @u3 (hatch) 9 __@u3b=yellow* $9,000__ ;; Lost
- @u4 green 31 __@u4b* $31,000__ ;; Deducted
```

Before the gifts, there's one more piece of income. [s0] The paddle company paid Grizzly a dividend, too. It's an outsider, so this one counts. [s1] You had $860,000. [s2] [s2b] Add the $40,000 dividend, [s3] and the group has $900,000 of income before its gifts. [give] Now the gifts. [t1] Grizzly gave $20,000 to a soup kitchen. [t2] The shops gave $15,000, [t3] and the delivery company gave $5,000. [t4] [t0] That's $40,000. [floor] How much of it can they deduct? [u0] There are two limits, and both are measured on the group's $900,000. [u1] Starting in 2026, the first 1% doesn't count. [u1b] That's $9,000. [u2] And the most that a group can deduct is 10%, [u2b] or $90,000. They're nowhere near that. [u3] So [u3b] $9,000 is lost, [u4] and they deduct [u4b] $31,000. It's one floor for the whole group, not one for each company.

## The last deduction, and the tax (total)

```screen
# Part of that dividend __@v0* comes back off__
big @vz Salmon Paddles Inc. __@vz1=black already paid tax__ on that money
text @va So Grizzly Inc. gets __@vb* the dividends received deduction__
table Salmon Paddles Inc.'s dividend: $40,000 | Deduct | Amount
- @v1 If you own less than 20% | @v1b 50% |
- @v2 If you own 20% or more: 60% here | @v2b __@v2b+0.2* 65%__ | @v2c ((@v2c+0.2* $26,000))
--- @all
# The whole group, in __@w0* one number__
table Grizzly Inc. and its two members, 2026 | Amount
- @w1 Income before the gifts | $900,000
- @w2 Gifts to charity | (31,000)
- @w3 Dividends received deduction | (26,000)
- (total) @w4 Consolidated taxable income | ((@w4+0.3* $843,000))
--- @tax
# One number, and __@x0 one tax__
[left 38]
image calculator-tape 1:1 w=430
[right]
eq @x1 $843,000 × 21% | @x2 = ((@x2+0.3* $177,030))
text @x3 The flat rate for __@x3b every corporation__
--- @nol
# An old loss would __@aa0* come off last__
[left 38]
image waiting-suitcase 1:1 w=440
[right]
big @aa1 This group doesn't have one
list plain
- @aa2 It could take off // __@aa2b=yellow* up to 80%__ of the income
- @aa3 $843,000 × 80% = __@aa3b* $674,400__
```

There's one deduction left, and it's on the paddle company's dividend. [vz] The paddle company [vz1] already paid tax on that money, [v0] so part of the dividend comes back off. [va] It's called [vb] the dividends received deduction. [v1] If you own less than 20%, [v1b] you deduct half. [v2] Grizzly owns 60%, and that's in the next group, [v2b] so it's 65%. [v2c] 65% of $40,000 is $26,000. [all] Now put it all on one page. [w1] You had $900,000 before the gifts. [w2] Take off $31,000 for the gifts, [w3] and $26,000 for the dividend. [w4] And there it is, $843,000. [w0] That's the group's consolidated taxable income. [tax] The corporate rate is [x3] [x3b] 21% for everybody, [x1] so you multiply, [x2] [x0] and the tax is $177,030. [nol] What if the group had an old loss, from a year that it filed together? [aa1] This group doesn't have one. [aa0] But if it did, the loss would come off last. [aa2] And it could only take off [aa2b] up to 80% of the income. [aa3] Here, [aa3b] that's $674,400. So they'd still pay some tax.

## What is still waiting (waits)

```screen
# __@y0* $55,000__ is for a later year
table Gains that the group hasn't counted | Amount
- @y1 The canoes on the rack | @y1b $15,000
- @y2 The truck | @y2b 40,000
- @y3 The lot | @y3b 0
- (total) @y4 Still waiting | ((@y4+0.3 $55,000))
--- @slip
# Three places where __@z0=yellow people slip__
table If you | You're off by
- @z1 Put Cub Shops Inc.'s dividend back in | @z1b __@z1b+0.2=yellow $45,000__
- @z2 Bring in only 90% of Cub Shops Inc.'s income | @z2b __@z2b+0.2=yellow $26,000__
- @z3 Forget the canoes that are left | @z3b __@z3b+0.2=yellow $15,000__
```

Before you put the pencil down, make a note for next year. [y0] Some gains are still waiting. [y1] [y1b] There's $15,000 on the canoes, and it comes in when the shops sell them. [y2] [y2b] There's $40,000 on the truck, and it comes in over the next 4 years. [y3] [y3b] The lot is finished. [y4] So $55,000 is for later. [slip] And here's [z0] where people slip. [z1] They put the shops' dividend back in, [z1b] and they're off by $45,000. [z2] They only bring in 90% of the shops' income, because Grizzly owns 90% of the shops. [z2b] That's off by $26,000. [z3] Or they forget that some canoes never left the group, [z3b] and that's $15,000.

## The order, one more time (recap)

```screen
# The same order works __@rq for any group__
recap
- @r1 :users: Who is in | @r1b __@r1c* 80% or more__, with all of their income
- @r2 :plus: Add | @r2b Everybody's __@r2c* ordinary income__, losses too
- @r3 :repeat: Fix | @r3b Take out __@r3c* gains that wait__
- @r4 :wallet: Leave out | @r4b __@r4c* Dividends__ between members
- @r5 :layers: Once for the group | @r5b Capital gains, then __@r5c* gifts__
- @r6 :percent: Last | @r6b The __@r6c* dividends received__ deduction, then 21%
```

[rq] The same order works for any group. [r1] See who's in, [r1b] [r1c] at 80% or more, and bring all of their income. [r2] Add up [r2b] everybody's [r2c] ordinary income, and the losses, too. [r3] Fix the sales between them, [r3b] by taking out [r3c] the gains that have to wait. [r4] Leave out [r4b] [r4c] dividends between members. [r5] Then, once for the whole group, [r5b] figure the capital gains, and [r5c] the gifts. [r6] And last, [r6b] take [r6c] the dividends received deduction, and multiply by 21%.

## Where to go next (outro)

[links] So when a problem gives you a page full of companies, don't start with the tax. Start with who's in. [next] In the next video, we'll leave the group behind, and look at a company that does business across a border. We'll see which country its income comes from. [date] That was a long one, so take a rest first.
