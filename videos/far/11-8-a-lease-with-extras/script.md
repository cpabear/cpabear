---
number: 11.8
title: A lease with extras
subtitle: Maintenance, a broker, and money from the landlord
bear: watering-can
voice: Boyd
spoken: shine
links: Lease Accounting: the chapter, practice questions, and simulations
---

## Money that goes back and forth (hook)

```screen
# A lease often __@a0 comes with extras__
[left 38]
image handshake 1:1 w=500
[right]
list plain
- @a1 The rent pays for __@a1b maintenance__, too
- @a2 You pay __@a2b a broker__ to find the place
- @a3 The landlord __@a3b gives you money__
big @a4 Each one has __@a4b* its own place in the books__
--- @st
# Stein Mart put one __@st0=yellow in the wrong place__
[left 38]
image sale-coat 1:1 w=480
[right]
big @b1 Landlords helped pay for // the insides of its stores
list plain
- @b2 It took their money __@b2b=yellow off what it had built__
- @b3 In 2013, it __@b3b* corrected that__
small Stein Mart's Form 10-K for fiscal 2012
```

A lease often [a0] comes with extras. [a1] The rent may pay for [a1b] maintenance, too. [a2] You may pay [a2b] a broker to find the place. [a3] And sometimes the landlord [a3b] gives money to you. [a4] Each of these extras has [a4b] its own place in the books, and it's easy to pick the wrong one. [st] It happened to Stein Mart, a chain of clothing stores. [b1] It built the insides of its stores, and its landlords paid for part of that. [b2] Stein Mart took their money [b2b] off the cost of what it had built. [st0] But that's the wrong place, [b3] and in 2013, [b3b] it corrected its books. So where does that money go? [title] In this video, we'll put every extra where it belongs. We'll look at [deal] one lease that has all of them. We'll [split] split the rent, and see [combine] what happens if you don't. Then come [broker] the costs of signing, [walls] the walls, and [money] the landlord's money. And at the end, we'll put together [asset] the right-of-use asset, [year] the cost of Year 1, and [check] a quick check.

## One lease, with everything (deal)

```screen
# Kodiak Warehousing Co. __@c0 rents a warehouse__
[left 38]
image warehouse 1:1 w=500
[right]
list plain
- @c1 Five years, from January 1, Year 1
- @c2 __@c2b $60,000__ every December 31
- @c3 It can borrow at __@c3b 6%__
text @c4 It is __@c4b an operating lease__
--- @ex
# And this lease has __@ex0 four extras__
table The extra | What happens
- @d1 Maintenance | __@d1b Paid with the rent__
- @d2 The costs of signing | __@d2b $16,500__
- @d3 New walls | __@d3b $75,000__
- @d4 Money from the landlord | __@d4b $25,000 comes in__
```

Kodiak Warehousing stores goods for other companies, and it [c0] rents a warehouse. [c1] The lease begins on January 1, Year 1, and it runs for five years. [c2] The rent is [c2b] $60,000, every December 31. [c3] Kodiak would pay [c3b] 6% to borrow. [c4] And this is [c4b] an operating lease. [ex] Now look at [ex0] the extras. [d1] The landlord does the maintenance, and [d1b] the rent pays for it. [d2] Signing the lease cost Kodiak some money, too, [d2b] $16,500 in all. [d3] It needs new walls inside, [d3b] and it builds them for $75,000. [d4] And on day one, the landlord [d4b] gives it $25,000 to help.

## First, split the rent (split)

```screen
# One payment __@e0 buys two things__
[left 38]
image mop-bucket 1:1 w=460
[right]
list plain
- @e1 The warehouse: __@e1b a lease component__
- @e2 The maintenance: __@e2b a non-lease component__
big @e3 What about the landlord's insurance?
text @e4 It is not a part of its own. // It is __@e4b* spread over the two__
--- @sh
# Split it by __@sh0 what each costs alone__
table One year | Price alone | Share | Of the $60,000
- @f1 The warehouse | $54,000 | @f1b 75% | @f1c __@f1c+0.2 $45,000__
- @f2 The maintenance | 18,000 | @f2b 25% | @f2c __@f2c+0.2 15,000__
- @f3 (total) Total | $72,000 | 100% | $60,000
text @f4 The price alone is __@f4b the standalone price__
--- @me
# Only __@me0 the lease part__ is in the liability
eq @g1 $45,000 | @g2 × 4.212364 | @g3 = ((@g3+0.4 $189,556))
small @g2 Five payments, one at the end of each year, at 6%
text @g4 The $15,000 is __@g4b* an expense__ as the maintenance is done
```

Start with the rent. One payment [e0] buys two things here. [e1] One is the warehouse, and that's [e1b] a lease component. [e2] The other is the maintenance, and that's a service, so it's [e2b] a non-lease component. [e3] The rent also covers the landlord's insurance. Is that a third part? [e4] No. You get nothing from it yourself, so it's simply [e4b] spread over the other two. [sh] How do you split the $60,000? By [sh0] what each thing would cost alone. [f1] On its own, the warehouse would be $54,000 a year, [f2] and the maintenance, $18,000. [f3] Together, that's $72,000. [f1b] So the warehouse is 75% of it, [f2b] and the maintenance, 25%. [f1c] That puts $45,000 of the rent on the warehouse, [f2c] and $15,000 on the maintenance. [f4] The exam calls a price like that [f4b] the standalone price. [me] And only [me0] the lease part goes in the liability. [g1] So take $45,000, [g2] times the 6% factor for five payments, [g3] and the lease liability is $189,556. [g4] The $15,000 for maintenance is [g4b] simply an expense each year, as the work is done.

## What if you do not split? (combine)

```screen
# A company __@h0 may skip the split__
columns h=330 $
- (legend) green The lease liability on day one
- @h1 Split: // $45,000 a year | 189556
- @h2 Combined: // __@h2b $60,000 a year__ | ((@h2c 252742))
text @h3 This is __@h3b a practical expedient__, // and it counts __@h3c* for a whole class__ of assets
--- @ki
# It can change __@ki0 the kind of lease__
stack max=270000 Split: 70% of the warehouse's $270,000
- @i1 gray 189556 __@i1b $189,556__
- (mark) @i2 243000 90%
stack @i3 max=270000 Combined: 94%
- @i3 green 252742 __@i3b $252,742__
- (mark) @i4 243000 90%
text @i5 At 90% or more, it is __@i4b=yellow a finance lease__
--- @so
# So why would anyone __@so0 combine them?__
[left 38]
image receipts 1:1 w=460
[right]
list plain
- @j1 It is __@j1b less work__, for every lease
- @j2 But it makes __@j2b=yellow a bigger liability__
big @j3 Kodiak Warehousing Co. __@j3b splits__
text @j4 So its liability is __@j4b* $189,556__
```

A company [h0] may also skip the split. [h3] That's called [h3b] a practical expedient, which means an easier way that the rules allow. [h3c] You choose it for a whole class of assets, such as all of your buildings. [h1] With the split, Kodiak's liability is $189,556. [h2] Without it, [h2b] all $60,000 counts, and the liability is [h2c] $252,742. [ki] And that can change [ki0] the kind of lease. Remember the 90% test. The warehouse is worth $270,000. [i1] With the split, [i1b] the payments are worth 70% of that. [i2] That's under the 90% line, so it's an operating lease. [i3] Combined, [i3b] they're worth 94%. [i4] That's over the line, [i5] and now it's [i4b] a finance lease. [so] So why would anyone [so0] combine them? [j1] Because it's [j1b] less work, for every single lease. [j2] The price of that is [j2b] a bigger liability. [j3] Kodiak [j3b] splits, [j4] so its liability is [j4b] $189,556.

## What it cost to sign (broker)

```screen
# Which costs of signing __@k1 go in the asset?__
[left 38]
image commission-win 1:1 w=500
[right]
text @k0 Signing cost __@k0b $16,500__
big @k1 Ask one question
text @k2 Would you have paid it // __@k2b* if nobody had signed?__
list plain
- @k3 No: __@k3b in the asset__
- @k4 Yes: __@k4b=yellow an expense__
--- @th
# Only __@th0 the broker__ passes
table What it paid | Without the lease? | Where it goes
- @l1 The broker, __@l1b $10,000__ | @l2 Nothing to pay | @l2b __@l2b+0.2* The asset__
- @l3 The lawyers, __@l3b $4,000__ | @l4 Paid by the hour anyway | @l4b __@l4b+0.2=yellow An expense__
- @l5 Its own staff, __@l5b $2,500__ | @l6 On a salary anyway | @l6b __@l6b+0.2=yellow An expense__
text @l7 The broker is __@l7b* an initial direct cost__
```

[k0] Next, the [k0b] $16,500 that it cost to sign. Which of these costs go in the asset? [k1] Ask one question. [k2] Would you have paid it [k2b] if nobody had signed? [k3] If not, it's there only because of the lease, so it goes [k3b] in the asset. [k4] If you'd have paid it anyway, it's [k4b] an expense. [th] Try it on all three. [l1] The broker got [l1b] $10,000. [l2] With no lease, there's nothing to pay, [l2b] so that goes in the asset. [l3] The lawyers got [l3b] $4,000 to look over the contract. [l4] They charge by the hour, whether you sign or not. [l4b] So that's an expense. [l5] And Kodiak's own staff spent time on it, worth [l5b] $2,500. [l6] They get their salaries anyway, [l6b] so that's an expense, too. [th0] Only the broker passes. [l7] And the exam has a name for it: [l7b] an initial direct cost.

## The walls (walls)

```screen
# Kodiak Warehousing Co. __@m0 builds walls__
[left 38]
image inside-walls 1:1 w=500
[right]
list plain
- @m1 They cost __@m1b $75,000__
- @m2 It __@m2b owns them__
- @m3 They would last __@m3b 10 years__
text @m4 The exam calls them // __@m4b* leasehold improvements__
--- @ho
# For how long can it __@ho0 use them?__
timeline pad=0 0..10
- @n1 span gray row=2 0..10 The walls would last 10 years
- @n2 span green row=1 0..5 The lease: 5 years
- @n3 5 w=340 The lease ends
eq @n4 $75,000 | @n5 ÷ 5 years | @n6 = ((@n6+0.4 $15,000))
text @n7 Use __@n7b* the shorter one__: their life, or the lease
```

Now the walls. Kodiak [m0] builds them inside the warehouse. [m1] They cost [m1b] $75,000, [m2] and Kodiak [m2b] owns them. [m3] They would last [m3b] ten years. [m4] The exam calls things like this [m4b] leasehold improvements. [ho] So [ho0] how long can Kodiak use them? [n1] The walls could stand for ten years, [n2] but the lease is only five. [n3] When it ends, Kodiak leaves, and the walls stay behind. [n7] So you use [n7b] the shorter one. [n4] Take $75,000, [n5] over five years, [n6] and that's $15,000 a year.

## The landlord's money (money)

```screen
# Where do __@o0 the $25,000__ go?
buckets h=200
- @o1 ![inside-walls] The walls
  - @o2 Still $75,000: __@o2b=yellow not here__
- @o3 ![warehouse] The lease
  - @o4 The asset goes down: __@o4b* here__
text @o5 It is __@o5b a lease incentive__, and it makes the rent cheaper
--- @en
# The entry __@en0 on day one__
journal January 1, Year 1
- @p1 Dr __@p1+0.3 Leasehold improvements__ | 75,000
- @p2 Cr __@p2+0.3 Cash__ | 75,000
- @p3 Dr __@p3+0.3 Cash__ | 25,000
- @p4 Cr __@p4+0.3* Right-of-use asset__ | 25,000
--- @wh
# What if the landlord __@wh0 pays a year later?__
eq @q1 $25,000 | @q2 × 0.943396 | @q3 = $23,585
small @q2 One amount, at the end of Year 1, at 6%
table Day one | It pays now | It pays later
- @q4 The liability | $189,556 | __@q4b $165,971__
- @q5 The asset | 174,556 | __@q5b 175,971__
text @q6 Now it lowers __@q6b* the liability__, and the asset with it
--- @ow
# What if the landlord __@ow0 owns the walls?__
[left 38]
image landlord-keeps-building 1:1 w=500
[right]
list plain
- @y1 Then they are __@y1b=yellow not the tenant's asset__
- @y2 And the $25,000 is __@y2b not an incentive__
text @y3 It only __@y3b* pays the tenant back__ // for part of the work
```

And the landlord's money? Where do [o0] the $25,000 go? [o1] It's tempting to take it off the walls, and that's what Stein Mart did. [o2] But the walls still cost $75,000, [o2b] so it doesn't go here. [o5] The landlord gave this money to get Kodiak to sign. That's [o5b] a lease incentive, and it makes the rent cheaper. [o3] So it belongs with the lease, [o4] and the right-of-use asset [o4b] goes down. [en] Here's the entry [en0] on day one. [p1] Debit leasehold improvements for the full $75,000, [p2] and credit cash. [p3] Then debit cash for the $25,000 that came in, [p4] and credit the right-of-use asset. [wh] What if the landlord [wh0] only pays a year later? Then it's money that's still to come, so take it off the payments in the liability. [q1] $25,000, [q2] times the factor for one year, [q3] is worth $23,585 today. [q4] So the liability would be [q4b] $165,971 instead. [q5] Add the broker to that, and the asset is [q5b] $175,971. [q6] This time, the landlord's money lowers [q6b] the liability, and the asset follows. [ow] And what if the landlord [ow0] owns the walls? [y1] Then they're [y1b] not Kodiak's asset at all. [y2] The $25,000 is [y2b] not an incentive, either. [y3] It simply [y3b] pays Kodiak back for part of the work.

## Put the asset together (asset)

```screen
# The asset __@r0 starts from the liability__
bridge h=400 $
- @r1 (start) The // liability | 189556
- @r2 The // broker | +10000
- @r3 The landlord's // money | -25000
- @r4 (total) The // asset | ((@r4+0.5 174556))
text @r5 The liability __@r5b* stays at $189,556__
```

Now you can put the right-of-use asset together. [r0] [r1] It starts from the liability, $189,556. [r2] Add the $10,000 for the broker. [r3] Take off the landlord's $25,000. [r4] And the asset is $174,556. [r5] The liability [r5b] stays where it was, because Kodiak still owes all of its rent.

## What Year 1 costs (year)

```screen
# The lease costs __@s0 $42,000 a year__
table Over the five years | Amount
- @s1 Five payments of $45,000 | $225,000
- @s2 The broker | 10,000
- @s3 The landlord's money | (25,000)
- @s4 (total) Total lease cost | __@s4b $210,000__
eq @s5 $210,000 ÷ 5 years = | @s6 ((@s6+0.3 $42,000))
--- @al
# Year 1 __@al0 has four costs__
table Year 1 | Expense
- @t1 The lease | $42,000
- @t2 The maintenance | 15,000
- @t3 The walls | 15,000
- @t4 The lawyers and the staff | 6,500
- @t5 (double) Total | ((@t5+0.3 $78,500))
--- @ba
# At the end of Year 1, __@ba0 both are lower__
table Year 1 | Liability | Asset
- @u1 At the start | $189,556 | $174,556
- @u2 Interest, at 6% | __@u2b 11,373__ |
- @u3 Payment | __@u3b (45,000)__ |
- @u4 $42,000 less the interest | | __@u4b (30,627)__
- @u5 (total) At the end | ((@u5b $155,929)) | ((@u5c $143,929))
```

What does all this cost in Year 1? An operating lease spreads its whole cost evenly. [s1] The five payments come to $225,000. [s2] Add the broker, [s3] and take off the landlord's money. [s4] That makes [s4b] $210,000. [s5] Over five years, [s6] the lease [s0] costs $42,000 a year. [al] But that's only the first of [al0] four costs. [t1] Next to the lease, [t2] there's $15,000 for the maintenance, [t3] $15,000 for the walls, [t4] and $6,500 for the lawyers and the staff, all of it in Year 1. [t5] The total for Year 1 is $78,500. [ba] And what's on the balance sheet when the year ends? [u1] You know where they start. [u2] The liability grows by its interest, [u2b] $11,373. [u3] The payment takes off [u3b] $45,000, because the rest was never in there. [u5] So [u5b] $155,929 is left. [u4] The asset goes down by the $42,000 less that interest, [u4b] $30,627. [ba0] [u5c] And it ends at $143,929.

## Does it all add up? (check)

```screen
# Over five years, __@v0 cost__ __@w6 equals cash__
[left 50]
table Cash, in five years | Amount
- @v1 The rent | $300,000
- @v2 Signing | 16,500
- @v3 The walls | 75,000
- @v4 From the landlord | (25,000)
- @v5 (total) Paid | __@v5b $366,500__
[right]
table Expense, in five years | Amount
- @w1 The lease | $210,000
- @w2 The maintenance | @w2b 75,000
- @w3 The walls | 75,000
- @w4 Lawyers and staff | 6,500
- @w5 (total) Expense | __@w5b* $366,500__
```

Here's a quick way to check all of it. Over the five years, [v0] the cost should equal the cash. [v1] Kodiak pays $300,000 of rent, [v2] $16,500 to sign, [v3] and $75,000 for the walls. [v4] It gets $25,000 back. [v5] So [v5b] $366,500 goes out. [w1] Now the expenses. The lease is $210,000. [w2] The maintenance is five times $15,000, [w2b] so $75,000, [w3] and the walls are $75,000, too. [w4] Add $6,500 for the lawyers and the staff. [w5] And it's [w5b] $366,500 again. [w6] So nothing got lost, and nothing was counted twice.

## Every extra has its place (recap)

```screen
# Every extra __@rr has its place__
recap
- @r1 :split: Maintenance | @r1b Split it off, __@z1* by standalone prices__
- @r2 :combine: If you combine | @r2b A bigger liability, __@z2=yellow* maybe a finance lease__
- @r3 :handshake: The broker | @r3b An initial direct cost, __@z3* in the asset__
- @r4 :scale: Lawyers and staff | @r4b You pay them anyway: __@z4=yellow* an expense__
- @r5 :hammer: The walls | @r5b Full cost, __@z5* over the shorter time__
- @r6 :hand-coins: The landlord's money | @r6b Off the lease asset, __@z6=yellow* not off the walls__
```

So [rr] every extra has its place. [r1] Maintenance is a service, so [r1b] split it off [z1] by standalone prices. [r2] You may combine it with the lease, but [r2b] the liability gets bigger, [z2] and it may turn into a finance lease. [r3] The broker is [r3b] an initial direct cost, [z3] so it goes in the asset. [r4] The lawyers and the staff [r4b] get paid anyway, [z4] so they're an expense. [r5] The walls stay at [r5b] their full cost, [z5] over their life or the lease, whichever is shorter. [r6] And the landlord's money [r6b] comes off the lease asset, [z6] and not off the walls.

## What comes next (outro)

[links] When a question has a lot of amounts like this, take them one at a time, and ask what each one pays for. [next] In the next video, the rent changes every year, and then a gym loses its customers.
