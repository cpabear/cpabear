---
number: 11.2
title: Measuring the lease liability // and the right-of-use asset
subtitle: Which years, which payments, and which rate
bear: calculator
voice: Rob
spoken: shine
links: Lease Accounting: the chapter, practice questions, and simulations
---

## One calculation, two lines (hook)

```screen
# The lease liability is __@h1 what you still have to pay__
[left 38]
image contract 1:1 w=480
[right]
big @h2 At what it is __@h2b worth today__
list plain
- @h3 The right-of-use asset // starts from __@h3b the same number__
--- @c0
# Chipotle expected to pay __@c1 $7.5 billion of rent__
logo chipotle
[left 38]
image burrito 1:1 w=460
[right]
table At the end of 2025 | Amount
- @c1 Rent still to pay | $7.5 billion
- @c2 Less: interest | $2.4 billion
- @c3 (total) Lease liability | ((@c3+0.4 $5.1 billion))
small @c1 Rounded, from Chipotle's Form 10-K for 2025
--- @o0
# It counts years that it __@o1 may never use__
logo chipotle
stack max=7.5 The $7.5 billion of rent
- @o2 gray 4.5 $4.5 billion ;; The other years
- @o3 green 3 $3.0 billion ;; Options to stay
text @o4 Chipotle is __@o5* reasonably certain to stay__
small @o2 Rounded, from Chipotle's Form 10-K for 2025
```

A lease liability is [h1] what a company still has to pay under a lease, [h2] measured at what that's [h2b] worth today. [h3] The right-of-use asset beside it starts from [h3b] the same number. So one calculation gives you both lines of the balance sheet. [c0] Here's a real one. At the end of 2025, Chipotle expected to pay [c1] $7.5 billion of rent under its leases. [c2] Take out $2.4 billion of interest, [c3] and its lease liability was $5.1 billion. [o0] And look at which years it counted. Some of them, it [o1] may never use. [o2] Out of that $7.5 billion of rent, [o3] about $3 billion is for years when Chipotle only has an option to stay. [o4] It counts them, because it's [o5] reasonably certain to stay. [title] In this video, we'll [interest] take out the interest, [years] count the years, [pay guar] sort the payments, [rate] and choose the rate. Then we'll look at [due] rent that's due on the first day, [idc] and the cost of getting a lease, [asset] and build the asset.

## Taking out the interest (interest)

```screen
# Panda Industries will pay __@a1 $100,000 for truck 7__
[left 38]
image delivery-truck 1:1 w=500
[right]
big @a2 A five-year lease from Kodiak Corp.
list plain
- @a3 __@a3b $20,000__ at the end of each year
- @a4 The rate is 6%
- @a5 Today, it owes __@a5b* less than $100,000__
--- @b0
# The later a payment comes, __@b1 the less it is worth today__
columns h=400 $
- (legend) green Each $20,000, brought back to today at 6%
- @b2 Year 1 | 18868
- @b3 Year 2 | 17800
- @b3+0.6 Year 3 | 16792
- @b3+1.2 Year 4 | 15842
- @b4 Year 5 | 14945
text @b5 All five together are worth __@b6 $84,247__
--- @f0
# One factor __@f1 does it in one step__
eq @f2 $20,000 × 4.212364 = | @f3 ((@f3+0.4 $84,247))
stack max=100000 Five payments of $20,000
- @f4 green 84247 $84,247 ;; The liability
- @f5 (hatch) 15753 $15,753 ;; Interest
text @f6 The interest is __@f7=yellow not owed yet__
--- @d0
# At commencement, __@d1 both sides start together__
journal January 1, Year 1
- @d2 Dr __@d2+0.2 Right-of-use asset__ | 84,247
- @d3 Cr __@d3+0.2 Lease liability__ | 84,247
text @d4 The same for __@d5* a finance and an operating lease__
```

Panda Industries makes bamboo chairs, and on January 1, Year 1, [a2] it leases truck 7 from Kodiak Corporation. In all, it'll pay [a1] $100,000. That's over five years, [a3] with [a3b] $20,000 at the end of each one. [a4] The rate is 6%. [a5] So what it owes today is [a5b] less than $100,000, because money that's paid later is worth less now. [b0] Bring each payment back to today. [b2] The first $20,000 is worth $18,868. [b3] The next ones are worth less and less, [b4] and the last is worth $14,945. [b1] The later it comes, the less it's worth. [b5] Together, they're worth [b6] $84,247. [f0] On the exam, a factor [f1] does all of that in one step. [f2] Multiply $20,000 by the factor for five payments, [f3] and it's $84,247. [f4] That's the liability. [f5] The other $15,753 is interest. [f6] Panda [f7] doesn't owe that yet. It builds up as time goes by. [d0] So on day one, which the exam calls commencement, [d1] both sides start together. [d2] Debit the right-of-use asset, because Panda has the use of the truck. [d3] Credit the lease liability, because it's promised to pay. [d4] And that entry is the same for [d5] a finance lease and an operating lease.

## Which years count? (years)

```screen
# An option can __@y1 change the number of years__
[left 38]
image weigh-dates 1:1 w=500
[right]
big @y2 Noncancelable years __@y2b always count__
list plain
- @y3 An option to stay: if it is // __@y3b* reasonably certain to use it__
- @y4 An option to leave: if it is // __@y4b* reasonably certain not to__
--- @z0
# Two more years __@z1 make a bigger liability__
timeline 0..7 pad=0
- @z2 span green 0..5 Five years it has to pay for
- @z3 span gray 5..7 Two it may add
- @z2 5 w=300 Year 5
- @z3 7 w=300 Year 7
eq @z4 $20,000 × 5.582381 = | @z5 ((@z5+0.4 $111,648))
--- @t0
# What Panda Industries expects __@t1 decides the years__
table The option | It expects to | Years that count
- @t2 Stay 2 more years | Use it | __@t2+0.5 7__
- @t3 | Not use it | __@t3+0.5 5__
- @t4 Leave after Year 3 | Use it | __@t4+0.5 3__, plus __@t4b the penalty__
- @t5 | Not use it | __@t5+0.5 5__
```

That lease had no options. When there is one, it can [y1] change the number of years. [y2] The noncancelable years, the ones that Panda has to pay for, [y2b] always count. [y3] An option to stay longer counts if Panda is [y3b] reasonably certain to use it. [y4] And if it could leave early, the later years still count when it's reasonably certain [y4b] not to leave. [z0] Say that the contract offers [z2] five years, [z3] and an option for two more, at the same rent. Panda's reasonably certain to use it. [z4] Then seven payments go in, and that [z1] makes a bigger liability: [z5] $111,648. [t0] The contract gives the option, but what Panda expects [t1] decides the years. [t2] If it expects to stay, seven years count. [t3] If it doesn't, five. [t4] Now give it an option to leave after Year 3. If it expects to leave, that's three years, and [t4b] the penalty for leaving goes in, too. [t5] If it expects to stay, it's all five, with no penalty.

## Which payments go in? (pay)

```screen
# Five kinds of payment __@p1* go in__
cards h=165
- @p2 ![calendar] __@p2+0.4 Fixed rent__ ;; Less incentives // receivable later
- @p3 ![grocery-aisle] __@p3+0.4 Index rent__ ;; At the index // on day one
- @p4 ![keys] __@p4+0.4 A price to buy__ ;; If you are // sure to buy
- @p5 ![leaving] __@p5+0.4 A penalty__ ;; If you expect // to leave
- @p6 ![truck-return] __@p6+0.4 A guarantee__ ;; What you // expect to owe
--- @i0
# When the index goes up later, __@i1 that is an expense__
stack max=21000 Rent in Year 2, after the index goes up 5%
- @i2 gray 20000 $20,000 ;; Already in the liability
- @i3 green 1000 $1,000
text @i4 The extra $1,000 is __@i5 an expense of Year 2__
text @i6 The liability __@i7* does not change for it__
--- @u0
# Rent that depends on use __@u1=yellow* stays out__
[left 38]
image logbook 1:1 w=480
[right]
big @u2 10 cents for every mile
list plain
- @u3 Not in the liability
- @u4 An expense, __@u5 as the miles are driven__
--- @s0
# Chipotle leaves out __@s1 rent based on sales__
logo chipotle
[left 38]
image burrito 1:1 w=460
[right]
big @s2 Some of its rent is
text @s3 __@s3+0.2=line "a percentage of gross sales"__
text @s4 Nobody owes it // __@s5* until the sales are made__
small @s3 From Chipotle's Form 10-K for 2025
```

Next, the payments. Five kinds [p1] go in. [p2] Fixed rent, less any lease incentives receivable after commencement, which reduce both the liability and the asset. [p3] Rent that's tied to an index, such as consumer prices, at what the index is on day one. [p4] The price of an option to buy, if you're reasonably certain to use it. [p5] The penalty for leaving, if you expect to leave. [p6] And what you expect to owe on a guarantee. [i0] The index is worth a closer look. Say it goes up 5% in the second year. [i2] $20,000 of the rent was already in the liability. [i3] There's $1,000 more, [i1] [i4] and it's [i5] an expense of that year. [i6] The liability [i7] doesn't change for it. [u0] And one kind of variable rent [u1] stays out: rent that depends on use or sales. [u2] If Panda also pays 10 cents a mile, [u3] none of that is in the liability. [u4] It's an expense [u5] as the miles are driven. [s0] Chipotle does the same with [s1] rent based on sales. [s2] At some restaurants, it pays [s3] a percentage of gross sales above a certain level. [s4] Nothing's owed [s5] until the sales are made, so it isn't in the $5.1 billion.

## The guarantee, once more (guar)

```screen
# The truck may be worth __@g1 less than promised__
[left 38]
image truck-return 1:1 w=500
[right]
big @g2 The residual value guarantee: __@g2b $10,000__
list plain
- @g3 Panda Industries expects $7,000
- @g4 It would owe the __@g4b missing $3,000__
--- @k0
# One guarantee, __@k1* two different amounts__
table | The 90% test | The liability
- @k2 What counts | __@k2+0.4 The full $10,000__ | @k3 __@k3+0.4 The $3,000 it expects to owe__
- @k4 Worth today, at 6% | $7,473 | @k5 ((@k5+0.4 $2,242))
text @k6 The liability becomes __@k7 $86,489__
```

The last of those five is easy to get wrong. Panda gave Kodiak [g2] a residual value guarantee: truck 7 will be worth at least [g2b] $10,000 at the end. We assumed that it would be. But say that Panda now expects [g1] less than that, [g3] only $7,000. [g4] Then it'll owe Kodiak [g4b] the missing $3,000. [k0] So one guarantee gives you [k1] two different amounts. [k2] The test for a finance lease uses the full $10,000. [k3] The liability only uses the $3,000 that Panda expects to owe. [k4] And it's paid at the end of Year 5, [k5] so today, it's worth $2,242. [k6] Add that to the $84,247, and the liability becomes [k7] $86,489.

## Which rate? (rate)

```screen
# Which rate? __@r1 Go down the list__
table The rate | When to use it
- @r2 __@r2+0.4 The rate implicit in the lease__ | @r2b If you can easily find it out
- @r3 __@r3+0.4 Your borrowing rate__ | @r3b If you cannot
- @r4 __@r4+0.4 A risk-free rate__ | @r4b By choice, if you are not public
--- @bk
# Your rate is __@bk1 what a loan would cost you__
[left 38]
image bank 1:1 w=480
[right]
big @bk2 __@bk2+0.4* Incremental borrowing rate__
text @bk3 For Panda Industries, that is 6%
--- @w0
# The higher the rate, __@w1 the smaller the liability__
columns h=420 $
- @w4 Risk-free // rate, 4% | 89036
- @w3 green Borrowing // rate, 6% | ((@w3+0.6 84247))
- @w2 Implicit // rate, 8% | ((@w2b=black 79854))
--- @x0
# The question may give you a rate __@x1=yellow you cannot use__
[left 38]
image shrug 1:1 w=500
[right]
big @x2 "The implicit rate, 8%, // is __@x2b not known to Panda Industries"__
text @x3 Or it is __@x3b* "not readily determinable"__
text @x4 Then use __@x5* its own rate, 6%__
```

Now, the rate. There are three, so [r1] go down the list. [r2] First, the rate implicit in the lease. That's the one that Kodiak built into the rent, and you use it [r2b] if you can easily find it out. [r3] Usually you can't, [r3b] so use your own borrowing rate. [r4] And a company that isn't public [r4b] may choose a risk-free rate instead, for a whole class of assets. [bk] So what's your own rate? It's [bk1] what a loan would cost you. The exam calls it [bk2] your incremental borrowing rate. [bk3] For Panda, it's 6%. [w0] The choice matters, because the higher the rate, [w1] the smaller the liability. [w4] A risk-free rate of 4% would give $89,036. [w3] Panda's own 6% gives $84,247. [w2] And the 8% that Kodiak built into the rent would give only [w2b] $79,854. [x0] So watch for a question that gives you a rate [x1] you can't use. [x2] It'll say that the implicit rate is 8%, [x2b] and that Panda doesn't know it. [x3] Or it'll say that the rate is [x3b] not readily determinable, which means the same. [x4] Then the answer uses [x5] Panda's own 6%.

## When rent is due on day one (due)

```screen
# What if each payment __@d1 comes a year earlier__?
timeline 0..4
- @d2 0 w=260 Day one ;; __@d2+0.4 $20,000__
- @d3 1 w=260 Year 1 ends ;; $20,000
- @d3+0.4 2 w=260 Year 2 ends ;; $20,000
- @d3+0.8 3 w=260 Year 3 ends ;; $20,000
- @d3+1.2 4 w=260 Year 4 ends ;; $20,000
text @d4 The first payment is made __@d5* as the lease begins__
--- @g0
# So the factor __@g1 changes, too__
table Five payments of $20,000 | Factor at 6% | Worth today
- @g2 At the end of each year | 4.212364 | $84,247
- @g3 At the start of each year | __@g3+0.4 4.465106__ | @g4 ((@g4+0.4 $89,302))
text @g5 The exam's name for the second one: __@g6* an annuity due__
--- @e0
# What is already paid __@e1* is not a liability__
stack max=89302 All five payments, worth $89,302
- @e4 gray 20000 $20,000 ;; Paid on day one
- @e5 green 69302 $69,302 ;; The liability
text @e6 The mistake: __@e7=yellow a liability of $89,302__
```

So far, Panda has paid at the end of each year. But [d1] what if each payment comes a year earlier? [d2] Then the first $20,000 is due on day one, [d3] and only four are left. [d4] And the first is paid [d5] as the lease begins. [g0] So the factor [g1] changes, too. [g2] The one that we used is for payments at the end of each year. [g3] For payments at the start, it's a little higher, because the money comes sooner. [g4] All five are worth $89,302. [g5] The exam calls that [g6] an annuity due. [e0] But you're not done yet. [e4] $20,000 of it is already paid, and what's already paid [e1] isn't a liability. [e5] Only $69,302 is still to come, so that's the lease liability. [e6] The common mistake is to stop too early, with [e7] $89,302.

## The cost of getting the lease (idc)

```screen
# A broker helps Panda Industries __@m1 get the truck__
[left 38]
image truck-broker 1:1 w=500
[right]
big @m2 Initial direct costs
list plain
- @m3 What it pays __@m4* only because // it got the lease__
- @m5 They __@m5b go in the asset__
--- @n0
# Only one of these __@n1 goes in the asset__
table What it paid | In the asset?
- @n2 $3,000 to the broker, due only if it signs | __@n3 Yes__
- @n4 $2,000 to a lawyer who worked on the terms | __@n5=yellow No__
- @n6 $1,000 of its own manager's pay | __@n7=yellow No__
text @n8 The other $3,000 is __@n9 an expense now__
--- @v0
# Money that __@v1 gets another tenant out__ counts, too
[left 38]
image cafe 1:1 w=480
[right]
big @v2 Panda Industries wants this corner, // and a cafe has the lease
text @v3 What it pays the cafe to leave // __@v4* goes in the asset__
```

There's one more number before we build the asset. Panda used a broker [m1] to get the truck. [m2] That's an initial direct cost: [m3] a cost that Panda pays [m4] only because it got the lease. [m5] Those [m5b] go in the asset. [n0] But look at what Panda paid. [n2] The broker gets $3,000, and only if the lease is signed. [n3] So yes, that goes in. [n4] A lawyer who worked on the terms gets $2,000, signed or not. [n5] No. [n6] And $1,000 is the pay of Panda's own manager, for the time spent on the deal. Panda would've paid that anyway. [n7] So no. [n1] Only one of the three goes in, [n8] and the other $3,000 is [n9] an expense right away. [v0] There's one more kind to know: money that [v1] gets another tenant out. [v2] Say Panda wants to rent a shop on a good corner, but a cafe still has the lease. [v3] If Panda pays the cafe to give it up, that payment [v4] goes in the asset.

## Building the asset (asset)

```screen
# The asset __@s1 starts from the liability__
bridge h=420 $
- @s2 (start) The // liability | 69302
- @s3 Paid on // day one | +20000
- @s4 The // broker | +3000
- @s5 Incentive // received | -5000
- @s6 (total) The // asset | ((@s6+0.6 87302))
--- @j0
# The entry has __@j1 three lines__
journal January 1, Year 1
- @j2 Dr __@j2+0.2 Right-of-use asset__ | 87,302
- @j3 Cr __@j3+0.2 Lease liability__ | 69,302
- @j4 Cr __@j4+0.2 Cash__ | 18,000
text @j5 The cash: __@j6 $20,000 + $3,000 - $5,000__
--- @b0
# So the two lines __@b1* may not match__
statement Panda Industries ;; Balance sheet, January 1, Year 1 | Year 1
- (label) Assets
- @b2 > __@b2+0.3 Right-of-use asset__ | $87,302
- (label) Liabilities
- @b3 > __@b3+0.3 Lease liability__ | $69,302
text @b4 The gap is __@b5 cash that changed hands__
--- @q0
# Check __@q1 which one the question wants__
table | The liability | The asset
- @q2 Payments still to come | __@q2+0.4 Yes__ | Yes
- @q3 The payment on day one | __@q3b=yellow No__ | @q4 Yes
- @q3+0.4 The broker | No | @q4+0.4 Yes
- @q3+0.8 Incentive received day one | No | @q5 __@q5+0.3 Taken off__
```

Now build the asset. [s1] It starts from the liability, [s2] $69,302. [s3] Add the $20,000 that Panda paid on day one, [s4] and the $3,000 for the broker. [s5] Then take off a lease incentive received on day one: Kodiak paid Panda $5,000 to sign. [s6] The right-of-use asset is $87,302. [j0] So the entry has [j1] three lines. [j2] Debit the asset for all of it. [j3] Credit the liability for what's still to pay. [j4] And credit cash for $18,000. [j5] That's [j6] the rent and the broker, less the cash that came in. [b0] Now the two lines on the balance sheet [b1] don't match. [b2] The asset is $87,302, [b3] and the liability is $69,302. [b4] The gap is the [b5] $18,000 of cash. [q0] So on the exam, check [q1] which one the question wants. [q2] The payments still to come are in both, net of any incentive receivable after commencement. [q3] The other three [q3b] never touch the liability. [q4] In the asset, you add the first payment and the broker, [q5] and take off an incentive received at or before commencement.

## The whole thing on one screen (recap)

```screen
# From the contract to the balance sheet
recap
- @r1 :calendar: Years | @r1b What you have to pay for, __@z1* and options you will use__
- @r2 :banknote: Payments | @r2b Fixed and index rent, __@z2=yellow* never use or sales__
- @r3 :shield-check: A guarantee | @r3b __@z3* What you expect to owe__
- @r4 :percent: The rate | @r4b The one in the lease, __@z4* or your own__
- @r5 :scale: The liability | @r5b __@z5* Only what is still to pay__
- @r6 :truck: The asset | @r6b Plus paid and direct costs, __@z6* less incentives__
```

Here's the whole thing. [r1] Count the years [r1b] that you have to pay for, [z1] and the options that you're reasonably certain to use. [r2] Put in [r2b] fixed rent, and rent tied to an index, [z2] but never rent that depends on use or sales. [r3] For a guarantee, [r3b] put in [z3] what you expect to owe. [r4] Discount it at [r4b] the rate in the lease, [z4] or at your own. [r5] The liability is [r5b] [z5] only what's still to pay. [r6] And the asset [r6b] adds what you've paid and your direct costs, [z6] less any incentives.

## Where to go next (outro)

So when you see a lease liability, remember that it isn't the rent. It's the rent with the interest taken out. [links] The full chapter is free on cpabear.com, along with practice questions and simulations on this topic. [next] In the next video, we'll take an operating lease through all five years, and see why its cost stays flat. [date] See you there.
